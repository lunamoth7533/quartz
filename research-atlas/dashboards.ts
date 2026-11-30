/**
 * Renders the vault's authored Dataview dashboard panels on the site.
 *
 * Authored notes (Home, the hubs, the learning dashboards, Visualizations)
 * contain ```dataview fences.
 *
 * Dataview is an Obsidian plugin and is not rendered by the
 * Obsidian-flavoured-Markdown transformer, so those fences would otherwise ship
 * as inert code blocks. This plugin keeps the authored source untouched and:
 *
 *   1. captures each `dataview` fence during Markdown -> HAST conversion and
 *      swaps it for a placeholder div (the transformer step), then
 *   2. resolves every placeholder at render time from the real note metadata
 *      (the page-type tree transform), where `allFiles` is available.
 *
 * `dataviewjs` fences are never executed. One keyed `// atlas-view: <key>` is
 * drawn by the typed renderer registered for that key in `views.tsx`; any other
 * is replaced by an explicit "not executed" panel. Nothing here evaluates
 * JavaScript from the vault.
 */

import { fromHtml } from "hast-util-from-html"
import type { Element, Root } from "hast"
import { AtlasContentBodyComponent } from "./components"
import type {
  QuartzPageTypePlugin,
  QuartzTransformerPlugin,
  QuartzPluginData,
  TreeTransform,
} from "@quartz-community/types"
import { ContentPage } from "@quartz-community/content-page"
import { simplifySlug } from "../quartz/util/path"
import type { FullSlug } from "../quartz/util/path"
import {
  evaluateQuery,
  parseQuery,
  selectRows,
  toQueryRow,
  UnsupportedQueryError,
  type QueryLink,
  type QueryRow,
} from "./dql"
import { escapeHtml, renderDashboard, renderUnsupported, type RenderContext } from "./render"
import { ATLAS_VIEWS, atlasViewKey } from "./views"
import { isTemplatePath } from "./notes"

export interface AtlasDashboardBlock {
  /** Raw fence content, kept verbatim so the authored query stays visible. */
  source: string
  /** `dataview` fences are rendered; `dataviewjs` fences are reported, never run. */
  language: "dataview" | "dataviewjs"
}

declare module "vfile" {
  interface DataMap {
    atlasDashboardBlocks?: AtlasDashboardBlock[]
  }
}

function classList(node: Element): string[] {
  const value = node.properties?.className
  if (Array.isArray(value)) return value.map((item) => String(item))
  return value == null ? [] : String(value).split(/\s+/)
}

function fenceLanguage(node: Element): string | null {
  const fromData = node.properties?.dataLanguage ?? node.properties?.dataLanguageName
  if (typeof fromData === "string") {
    const lowered = fromData.toLowerCase()
    if (lowered.includes("dataviewjs")) return "dataviewjs"
    if (lowered.includes("dataview")) return "dataview"
  }
  for (const cls of classList(node)) {
    const match = /^language-(.+)$/.exec(cls)
    if (!match) continue
    const lowered = match[1].toLowerCase()
    if (lowered.includes("dataviewjs")) return "dataviewjs"
    if (lowered.includes("dataview")) return "dataview"
  }
  return null
}

function elementChildren(node: Element): Element[] {
  return (node.children ?? []).filter((child): child is Element => child.type === "element")
}

/**
 * Returns the outermost element that should be replaced by a dashboard
 * placeholder, handling both plain `pre > code` and syntax-highlighted
 * `figure > pre > code` shapes.
 */
function matchDashboardContainer(node: Element): { codeElement: Element; language: string } | null {
  const direct = fenceLanguage(node)
  if (node.tagName === "code" && direct) return { codeElement: node, language: direct }
  if (node.tagName === "pre") {
    const [code] = elementChildren(node)
    if (code && code.tagName === "code") {
      const language = fenceLanguage(code)
      if (language) return { codeElement: code, language }
    }
    return null
  }
  if (node.tagName === "figure") {
    // Syntax highlighting wraps code in `figure > pre > code`; replace only that
    // container so surrounding prose (e.g. a callout's other content) survives.
    for (const child of elementChildren(node)) {
      const match = matchDashboardContainer(child)
      if (match) return match
    }
    return null
  }
  return null
}

function extractText(node: Element): string {
  let text = ""
  const walk = (current: Element | Root) => {
    for (const child of current.children ?? []) {
      if (child.type === "text") text += child.value
      else if (child.type === "element") walk(child)
    }
  }
  walk(node)
  return text
}

/** Exported for the transformer regression test. */
export function replaceDashboardBlocks(root: Root, blocks: AtlasDashboardBlock[]) {
  const walk = (parent: Root | Element) => {
    const children = parent.children ?? []
    for (let index = 0; index < children.length; index++) {
      const child = children[index]
      if (child.type !== "element") continue
      const match = matchDashboardContainer(child)
      if (match) {
        const blockIndex = blocks.length
        blocks.push({
          source: extractText(match.codeElement).replace(/\n+$/, ""),
          language: match.language as AtlasDashboardBlock["language"],
        })
        children[index] = {
          type: "element",
          tagName: "div",
          properties: { dataAtlasDashboard: String(blockIndex) },
          children: [],
        }
        continue
      }
      walk(child)
    }
  }
  walk(root)
}

/** Transformer step: capture the authored query and leave a placeholder. */
export const AtlasDashboards: QuartzTransformerPlugin = () => ({
  name: "AtlasDashboards",
  // Runs after the syntax highlighter so both `pre > code` and highlighted
  // `figure > pre > code` shapes are captured.
  htmlPlugins() {
    return [
      () => (tree, file) => {
        const blocks: AtlasDashboardBlock[] = []
        replaceDashboardBlocks(tree as Root, blocks)
        if (blocks.length > 0) {
          file.data.atlasDashboardBlocks = blocks
        }
      },
    ]
  },
})

interface DashboardIndex {
  rows: QueryRow[]
  slugs: Set<string>
}

let cachedIndex: { files: readonly QuartzPluginData[]; index: DashboardIndex } | null = null

/**
 * A page as a link value, labelled by its file name as Dataview labels links (a
 * lesson shares its concept's title but not its file name). Canvas and Base
 * pages keep their own file path, not the `.md` stand-in.
 */
function linkValue(file: QuartzPluginData): QueryLink {
  const slug = String(file.slug)
  const relativePath = String(file.relativePath ?? `${slug}.md`).replace(
    /\.(canvas|base)\.md$/,
    ".$1",
  )
  const name = (relativePath.split("/").pop() ?? slug).replace(/\.md$/, "")
  return { slug, title: name, path: relativePath }
}

/**
 * Outgoing and incoming links per page, from the links the build recorded for
 * each note (`file.links`, simple slugs). A link that resolves to no page in the
 * build is left out, and each target is listed once.
 */
function linkGraph(allFiles: readonly QuartzPluginData[]) {
  const bySimple = new Map<string, QuartzPluginData>()
  for (const file of allFiles) {
    if (!file.slug) continue
    const key = simplifySlug(file.slug as FullSlug)
    const existing = bySimple.get(key)
    // A canvas arrives as its file and as a virtual page; either names the same target.
    if (!existing || /\.(canvas|base)\.md$/.test(String(existing.relativePath ?? ""))) {
      bySimple.set(key, file)
    }
  }
  const outlinks = new Map<string, QueryLink[]>()
  const inlinks = new Map<string, QueryLink[]>()
  for (const file of allFiles) {
    if (!file.slug || !String(file.relativePath ?? "").endsWith(".md")) continue
    const links = (file as { links?: unknown }).links
    if (!Array.isArray(links) || links.length === 0) continue
    const from = String(file.slug)
    if (outlinks.has(from)) continue
    const seen = new Set<string>()
    const out: QueryLink[] = []
    for (const raw of links) {
      const target = bySimple.get(String(raw))
      if (!target || seen.has(String(target.slug))) continue
      seen.add(String(target.slug))
      out.push(linkValue(target))
      const list = inlinks.get(String(target.slug)) ?? []
      list.push(linkValue(file))
      inlinks.set(String(target.slug), list)
    }
    outlinks.set(from, out)
  }
  return { outlinks, inlinks }
}

export function buildDashboardIndex(allFiles: readonly QuartzPluginData[]): DashboardIndex {
  if (cachedIndex && cachedIndex.files === allFiles) return cachedIndex.index
  const rows: QueryRow[] = []
  const slugs = new Set<string>()
  const graph = linkGraph(allFiles)
  for (const file of allFiles) {
    const slug = file.slug
    const relativePath = file.relativePath
    if (!slug || !relativePath) continue
    slugs.add(slug)
    if (!relativePath.endsWith(".md")) continue
    if (isTemplatePath(relativePath)) continue
    // Utility pages are published but unlisted: the same native convention that
    // keeps them out of the content index keeps them out of these tables.
    if (file.unlisted === true) continue
    // Canvas and Base pages are virtual pages, not notes with metadata.
    if (slug.endsWith(".canvas") || slug.endsWith(".base")) continue
    const frontmatter = (file.frontmatter ?? {}) as Record<string, unknown>
    if (Object.keys(frontmatter).length === 0) continue
    rows.push(
      toQueryRow({
        slug,
        relativePath,
        title: String(frontmatter.title ?? slug.split("/").pop() ?? slug),
        frontmatter,
        outlinks: graph.outlinks.get(slug) ?? [],
        inlinks: graph.inlinks.get(slug) ?? [],
      }),
    )
  }
  const index: DashboardIndex = { rows, slugs }
  cachedIndex = { files: allFiles, index }
  return index
}

/** Render one authored panel; never throws — unsupported views become explicit panels. */
export function renderBlock(
  block: AtlasDashboardBlock,
  index: DashboardIndex,
  currentSlug: FullSlug,
): { html: string; status: string; rowCount: number } {
  if (block.language === "dataviewjs") {
    // Vault JavaScript is never run. A block keyed `// atlas-view: <key>` is drawn
    // by the typed renderer registered for that key (views.tsx).
    const key = atlasViewKey(block.source)
    const view = key ? ATLAS_VIEWS[key] : undefined
    if (view) {
      const shown = view({ rows: index.rows, currentSlug, source: block.source })
      const authored = `<details class="atlas-query"><summary>Authored view</summary><pre><code class="language-dataviewjs">${escapeHtml(
        block.source,
      )}</code></pre></details>`
      return { html: `${shown.html}${authored}`, status: "rendered", rowCount: shown.rowCount }
    }
    const rendered = renderUnsupported(
      block.source,
      key
        ? `This panel uses dataviewjs (JavaScript) and names the view "${key}", which has no site renderer. The site does not execute vault JavaScript.`
        : "This panel uses dataviewjs (JavaScript). The site does not execute vault JavaScript.",
    )
    return { html: rendered.html, status: rendered.status, rowCount: 0 }
  }
  const context: RenderContext = { currentSlug, knownSlugs: index.slugs }
  try {
    const query = parseQuery(block.source)
    const selected = selectRows(index.rows, query.source ?? query.from)
    const results = evaluateQuery(query, selected)
    const rendered = renderDashboard(query, results, context, block.source)
    return { html: rendered.html, status: rendered.status, rowCount: rendered.rowCount }
  } catch (error) {
    const message =
      error instanceof UnsupportedQueryError
        ? error.message
        : `Unexpected error while reading note metadata: ${(error as Error).message}`
    const rendered = renderUnsupported(block.source, message)
    return { html: rendered.html, status: rendered.status, rowCount: 0 }
  }
}

export function createDashboardTransform(): TreeTransform {
  return (root, slug, componentData) => {
    stripLessonPathBlock(root, componentData)
    dedupeBodyTitle(root, componentData)
    const blocks = componentData.fileData.atlasDashboardBlocks as AtlasDashboardBlock[] | undefined
    if (!blocks || blocks.length === 0) return
    const index = buildDashboardIndex(componentData.allFiles)
    const walk = (parent: Root | Element) => {
      for (const child of parent.children ?? []) {
        if (child.type !== "element") continue
        const rawIndex = child.properties?.dataAtlasDashboard
        if (rawIndex !== undefined) {
          const block = blocks[Number(rawIndex)]
          if (block) {
            const rendered = renderBlock(block, index, slug)
            const fragment = fromHtml(rendered.html, { fragment: true })
            child.tagName = "div"
            child.properties = {
              class: ["atlas-dashboard", `atlas-dashboard-${rendered.status}`],
            }
            child.children = fragment.children as Element["children"]
          }
          continue
        }
        walk(child)
      }
    }
    walk(root)
  }
}

/**
 * Lesson notes open with a blockquote under the H1 whose first line starts with
 * `**Path:**` (Path, Prerequisites, Navigation). The site shows the same
 * information in `LessonContext` above the article, so that one blockquote is
 * removed from lesson pages at render time. Only a lesson note, and only a
 * blockquote that is the first element after the H1 and whose first paragraph
 * begins with a strong `Path:`, is touched; the vault file keeps it.
 */
export function stripLessonPathBlock(root: Root, componentData: { fileData: QuartzPluginData }) {
  const frontmatter = (componentData.fileData.frontmatter ?? {}) as Record<string, unknown>
  if (frontmatter.note_type !== "lesson") return
  const children = root.children ?? []
  const h1 = children.findIndex((child) => child.type === "element" && child.tagName === "h1")
  if (h1 < 0) return
  const next = children.findIndex(
    (child, index) => index > h1 && !(child.type === "text" && child.value.trim().length === 0),
  )
  const quote = children[next]
  if (!quote || quote.type !== "element" || quote.tagName !== "blockquote") return
  if (startsWithPathLabel(quote)) children.splice(next, 1)
}

function startsWithPathLabel(quote: Element): boolean {
  const paragraph = elementChildren(quote)[0]
  if (!paragraph || paragraph.tagName !== "p") return false
  const first = (paragraph.children ?? []).find(
    (child) => !(child.type === "text" && child.value.trim().length === 0),
  )
  if (!first || first.type !== "element" || first.tagName !== "strong") return false
  const label = extractText(first).trim()
  if (/^path\s*:/i.test(label)) return true
  // `**Path**: ...` keeps the colon outside the strong text.
  const after = paragraph.children[paragraph.children.indexOf(first) + 1]
  return /^path$/i.test(label) && after?.type === "text" && after.value.trimStart().startsWith(":")
}

/**
 * Quartz renders the note title above the article, and these notes also start
 * with an `# H1`. When the two say the same thing the body heading is replaced
 * at render time by a zero-height anchor target that keeps the heading's `id`,
 * so `#slug` links (and existing inbound anchor links) still resolve while the
 * reader sees the title once. The matching entry is also dropped from the
 * table-of-contents data, which would otherwise list the title twice.
 *
 * The vault file keeps its heading, and a body heading that says something else
 * is left alone.
 */
export function dedupeBodyTitle(root: Root, componentData: { fileData: QuartzPluginData }) {
  const frontmatter = (componentData.fileData.frontmatter ?? {}) as Record<string, unknown>
  const candidates = new Set(
    [frontmatter.title, componentData.fileData.slug?.split("/").pop()]
      .filter((value): value is string => typeof value === "string")
      .map((value) => value.trim().toLowerCase().replace(/\s+/g, " ")),
  )
  let removed = false
  const walk = (parent: Root | Element) => {
    if (removed) return
    const children = parent.children ?? []
    for (let index = 0; index < children.length; index++) {
      const child = children[index]
      if (child.type !== "element") continue
      if (child.tagName === "h1") {
        const text = extractText(child).trim().toLowerCase().replace(/\s+/g, " ")
        if (candidates.has(text)) {
          const id = child.properties?.id
          const anchorId = typeof id === "string" && id.length > 0 ? id : null
          if (anchorId) {
            // Keep the anchor so `#heading` links still land on the title area.
            children[index] = {
              type: "element",
              tagName: "span",
              properties: {
                id: anchorId,
                class: ["atlas-title-anchor"],
                "aria-hidden": "true",
              },
              children: [],
            }
          } else {
            children.splice(index, 1)
          }
          removed = true
          dropDuplicateTocEntry(componentData, text, anchorId)
        }
        return
      }
      walk(child)
      if (removed) return
    }
  }
  walk(root)
}

/** Removes the table-of-contents row that pointed at the deduplicated title. */
function dropDuplicateTocEntry(
  componentData: { fileData: QuartzPluginData },
  normalizedTitle: string,
  anchorId: string | null,
) {
  const toc = componentData.fileData.toc as
    { depth: number; text: string; slug: string }[] | undefined
  if (!Array.isArray(toc) || toc.length === 0) return
  const first = toc[0]
  if (!first) return
  const firstText = String(first.text ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
  const pointsAtRemovedHeading =
    firstText === normalizedTitle || (anchorId !== null && first.slug === anchorId)
  if (pointsAtRemovedHeading) {
    // Idempotent for incremental rebuilds: the row is gone on the next pass.
    toc.shift()
  }
}

/**
 * Page type for content notes. It keeps the stock content-page matcher and
 * layout and swaps in the Atlas content body (which adds the reading surfaces)
 * plus the render-time dashboard transform.
 */
export const AtlasDashboardPages: QuartzPageTypePlugin = () => {
  const contentPage = ContentPage()
  return {
    name: "AtlasDashboardPages",
    priority: (contentPage.priority ?? 0) + 5,
    layout: contentPage.layout,
    frame: contentPage.frame,
    body: AtlasContentBodyComponent,
    match: (args) => {
      // Defer to the stock content-page matcher so every content note keeps the
      // same eligibility rules; the Atlas body and dashboard transform add the
      // site's reading surfaces on top.
      return contentPage.match(args as never)
    },
    treeTransforms: () => [createDashboardTransform()],
  }
}
