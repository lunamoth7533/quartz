import assert from "node:assert/strict"
import test from "node:test"
import type { Element, ElementContent, Root } from "hast"
import { ObsidianFlavoredMarkdown } from "@quartz-community/obsidian-flavored-markdown"
import { HardLineBreaks } from "@quartz-community/hard-line-breaks"
import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkRehype from "remark-rehype"
import { AtlasBlockIds, attachTrailingBlockIds } from "../blocks"

const text = (value: string): ElementContent => ({ type: "text", value })
const el = (tagName: string, children: ElementContent[] = [], id?: string): Element => ({
  type: "element",
  tagName,
  properties: id ? { id } : {},
  children,
})
const br = () => el("br")
const root = (...children: Element[]): Root => ({ type: "root", children })

test("an id on its own line under a paragraph names that paragraph", () => {
  const first = el("p", [text("First finding."), br(), text("\n^P1-First")])
  const second = el("p", [text("Second finding."), br(), text("\n^p1-second")])
  const tree = root(el("h2", [text("Reported findings")], "reported-findings"), first, second)
  const blocks: Record<string, Element> = {}

  assert.deepEqual(attachTrailingBlockIds(tree, blocks), ["p1-first", "p1-second"])
  assert.equal((tree.children[0] as Element).properties.id, "reported-findings")
  assert.equal(first.properties.id, "p1-first")
  assert.deepEqual(first.children, [text("First finding.")])
  assert.equal(second.properties.id, "p1-second")
  assert.equal(blocks["p1-first"], first)
  assert.equal(blocks["p1-second"], second)
})

test("the id follows inline markup and list items too", () => {
  const withLink = el("p", [text("See "), el("a", [text("the trial")]), br(), text("\n^p2-link")])
  const item = el("li", [text("A list item."), br(), text("\n^p2-item")])
  const tree = root(withLink, el("ul", [item]))

  attachTrailingBlockIds(tree)
  assert.equal(withLink.properties.id, "p2-link")
  assert.equal(withLink.children.length, 2)
  assert.equal(item.properties.id, "p2-item")
})

test("a paragraph that is only an id, and ordinary text, are left to the stock step", () => {
  const alone = el("p", [text("^p3-alone")])
  const inline = el("p", [text("Text with the id at its end ^p3-inline")])
  const plain = el("p", [text("x ^ y"), br(), text("\nnot an id line")])
  const tree = root(el("blockquote", [el("p", [text("Quoted.")])]), alone, inline, plain)

  assert.deepEqual(attachTrailingBlockIds(tree), [])
  assert.deepEqual(alone.children, [text("^p3-alone")])
  assert.equal(inline.properties.id, undefined)
  assert.equal(plain.children.length, 3)
})

test("through the real transformers, each anchor lands on its own finding", async () => {
  const ctx = { cfg: { configuration: {} }, allSlugs: [], argv: {} } as never
  const breaks = HardLineBreaks(undefined as never)
  const obsidian = AtlasBlockIds(ObsidianFlavoredMarkdown({ parseBlockReferences: true } as never))
  const source = [
    "## Reported findings",
    "",
    "First finding.",
    "^p9-first",
    "",
    "Second finding.",
    "^p9-second",
    "",
    "## Scope as reported",
    "",
    "The scope.",
    "^p9-limit",
    "",
  ].join("\n")

  const processor = unified()
    .use(remarkParse)
    .use((breaks.markdownPlugins?.(ctx) ?? []) as never)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use((obsidian.htmlPlugins?.(ctx) ?? []) as never)
  const file = { data: {} as Record<string, unknown>, value: source, path: "note.md" }
  const tree = (await processor.run(processor.parse(source), file as never)) as unknown as Root

  const found: [string, string, string][] = []
  const flat = (node: ElementContent): string =>
    node.type === "text"
      ? node.value
      : node.type === "element"
        ? node.children.map(flat).join("")
        : ""
  for (const node of tree.children) {
    if (node.type === "element" && node.properties.id) {
      found.push([node.tagName, String(node.properties.id), flat(node).trim()])
    }
  }
  assert.deepEqual(found, [
    ["p", "p9-first", "First finding."],
    ["p", "p9-second", "Second finding."],
    ["p", "p9-limit", "The scope."],
  ])
  assert.deepEqual(Object.keys(file.data.blocks as object).sort(), [
    "p9-first",
    "p9-limit",
    "p9-second",
  ])
})
