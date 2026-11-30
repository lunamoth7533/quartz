/**
 * Corrections to authored wikilinks that the stock link resolver gets wrong for
 * this vault. They run as the first step of the installed `CrawlLinks`
 * transformer, so the stock resolver still computes every final href, records
 * the outgoing links and marks broken ones; this step only rewrites the two
 * link shapes below into a form it resolves the way Obsidian does.
 *
 * 1. **Notes named after their folder.** Quartz emits `Visualizations/
 *    Visualizations.md` at `visualizations/index`. The shortest-path resolver
 *    compares a link's name with the last segment of each slug (`index`), so
 *    `[[Visualizations]]` matched nothing and fell back to a path that 404s. A
 *    single-name link that matches no slug but exactly one folder note is
 *    rewritten to that note's full path.
 * 2. **PDF page anchors.** The wikilink step slugs every heading anchor, which
 *    turns `file.pdf#page=6` into `file.pdf#page6`; a PDF viewer reads only the
 *    `page=N` form. For a PDF target, `#pageN` is turned back into `#page=N`.
 *
 * Nothing here reads or writes a vault file.
 */

import type { Element, Root } from "hast"
import { slugifyFilePath } from "../quartz/util/path"
import type { FilePath } from "../quartz/util/path"
import type { QuartzTransformerPluginInstance } from "../quartz/plugins/types"

function safeDecode(value: string): string {
  try {
    return decodeURI(value)
  } catch {
    return value
  }
}

const EXTERNAL = /^[a-z][a-z0-9+.-]*:/i

/** The folder note a single-name link means, or null when the stock resolver should decide. */
function folderNoteFor(name: string, allSlugs: readonly string[]): string | null {
  if (name.length === 0 || name.includes("/") || name.startsWith(".")) return null
  const wanted = slugifyFilePath(name as FilePath)
  if (wanted.length === 0 || wanted === "index") return null
  // A note with this file name exists: the stock resolver already finds it (or
  // reports the ambiguity), so leave the link alone.
  if (allSlugs.some((slug) => slug.split("/").pop() === wanted)) return null
  const folderNotes = allSlugs.filter(
    (slug) => slug === `${wanted}/index` || slug.endsWith(`/${wanted}/index`),
  )
  return folderNotes.length === 1 ? folderNotes[0]! : null
}

/** Returns the corrected href, or the input unchanged. */
export function rewriteAuthoredHref(href: string, allSlugs: readonly string[]): string {
  if (href.length === 0 || href.startsWith("#") || EXTERNAL.test(href)) return href
  const hash = href.indexOf("#")
  const path = hash < 0 ? href : href.slice(0, hash)
  const anchor = hash < 0 ? "" : href.slice(hash)

  if (/\.pdf$/i.test(safeDecode(path))) {
    const page = /^#page(\d+)$/.exec(anchor)
    return page ? `${path}#page=${page[1]}` : href
  }

  const folderNote = folderNoteFor(safeDecode(path).trim(), allSlugs)
  return folderNote ? `${folderNote}${anchor}` : href
}

/** Rewrites every `a[href]` in a note. Exported for tests. */
export function rewriteAuthoredLinks(root: Root, allSlugs: readonly string[]) {
  const walk = (parent: Root | Element) => {
    for (const child of parent.children ?? []) {
      if (child.type !== "element") continue
      const href = child.properties?.href
      if (child.tagName === "a" && typeof href === "string") {
        child.properties.href = rewriteAuthoredHref(href, allSlugs)
      }
      walk(child)
    }
  }
  walk(root)
}

/** Wraps the installed `CrawlLinks` transformer so the corrections run just before it. */
export function AtlasLinkResolution(
  crawlLinks: QuartzTransformerPluginInstance,
): QuartzTransformerPluginInstance {
  return {
    ...crawlLinks,
    htmlPlugins(ctx) {
      const allSlugs = ctx.allSlugs as readonly string[]
      const correct = () => (tree: Root) => rewriteAuthoredLinks(tree, allSlugs)
      return [correct, ...(crawlLinks.htmlPlugins?.(ctx) ?? [])]
    },
  }
}
