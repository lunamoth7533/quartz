/**
 * Block ids written on their own line under a paragraph.
 *
 * The vault anchors a source finding like this:
 *
 *     The finding, in one sentence.
 *     ^p12345678-finding
 *
 * In Obsidian the id names that paragraph. On the site the `hard-line-breaks`
 * transformer turns the newline into `<br>`, so the paragraph arrives as
 * `text, <br>, "^p12345678-finding"`. The stock block-reference step looks only
 * at the last text node, finds nothing but an id in it, takes the id for a
 * paragraph of its own and gives it to the element *before* this one. Every
 * anchor then sat one block early: a citation link opened the previous finding,
 * or the section heading, and the heading lost the id the table of contents
 * links to.
 *
 * This step runs just before the stock one. A paragraph or list item whose last
 * line is only a block id, after other content, gets the id itself; the id line
 * and its line break are removed, and the block is recorded in
 * `file.data.blocks` as the stock step would. A paragraph that holds nothing
 * but an id is left alone: that form does name the previous block.
 */

import type { Element, ElementContent, Root } from "hast"
import type { QuartzTransformerPluginInstance } from "../quartz/plugins/types"

const BLOCK_ID_LINE = /^\s*\^([^\s^]+)\s*$/
const CARRIERS = new Set(["p", "li"])

const isLineBreak = (node: ElementContent) => node.type === "element" && node.tagName === "br"
const isBlank = (node: ElementContent) => node.type === "text" && node.value.trim() === ""

/** Moves each trailing id line onto its own block. Returns the ids it placed. */
export function attachTrailingBlockIds(root: Root, blocks?: Record<string, Element>): string[] {
  const placed: string[] = []
  const walk = (node: Root | Element) => {
    for (const child of node.children) {
      if (child.type !== "element") continue
      walk(child)
      if (!CARRIERS.has(child.tagName)) continue
      const children = child.children
      const last = children[children.length - 1]
      if (!last || last.type !== "text") continue
      const match = last.value.match(BLOCK_ID_LINE)
      if (!match) continue
      // What is left once the id line and the break before it are gone.
      let keep = children.length - 1
      while (keep > 0 && (isLineBreak(children[keep - 1]!) || isBlank(children[keep - 1]!))) {
        keep -= 1
      }
      if (keep === 0) continue // only an id: it names the block before, the stock step's case
      children.length = keep
      const id = match[1]!.toLowerCase()
      child.properties = { ...child.properties, id }
      if (blocks) blocks[id] = child
      placed.push(id)
    }
  }
  walk(root)
  return placed
}

type HtmlPlugins = ReturnType<NonNullable<QuartzTransformerPluginInstance["htmlPlugins"]>>

/** The stock step that assigns block ids; ours has to run before it and after raw HTML is parsed. */
function stockBlockStep(plugins: HtmlPlugins): number {
  return plugins.findIndex((entry) => {
    const plugin: unknown = Array.isArray(entry) ? entry[0] : entry
    return typeof plugin === "function" && plugin.name === "rehypeObsidian"
  })
}

/** Wraps the installed `ObsidianFlavoredMarkdown` transformer so trailing id lines are placed first. */
export function AtlasBlockIds(
  obsidian: QuartzTransformerPluginInstance,
): QuartzTransformerPluginInstance {
  return {
    ...obsidian,
    htmlPlugins(ctx) {
      const stock = obsidian.htmlPlugins?.(ctx) ?? []
      const place = () => (tree: Root, file: { data?: Record<string, unknown> }) => {
        const data = (file.data ??= {})
        const blocks = (data.blocks ??= {}) as Record<string, Element>
        attachTrailingBlockIds(tree, blocks)
      }
      const at = stockBlockStep(stock)
      return at < 0 ? [place, ...stock] : [...stock.slice(0, at), place, ...stock.slice(at)]
    },
  }
}
