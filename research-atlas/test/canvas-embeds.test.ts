import assert from "node:assert/strict"
import test from "node:test"
import type { Element, Root } from "hast"
import { normalizeHastElement } from "../../quartz/util/path"
import type { FullSlug } from "../../quartz/util/path"
import { rebaseFolderNoteLink, withFolderNoteEmbeds } from "../canvas-embeds"

const link = (href: string): Element => ({
  type: "element",
  tagName: "a",
  properties: { href },
  children: [{ type: "text", value: "link" }],
})

/** Where a relative link lands, as a browser resolves it for a page at `slug`. */
function land(slug: string, href: string): string {
  return new URL(href, `https://site.example/quartz/${slug}`).pathname
}

test("a folder note's links are rewritten relative to the folder's parent", () => {
  assert.equal(rebaseFolderNoteLink("../../research/home", "visualizations"), "../research/home")
  assert.equal(
    rebaseFolderNoteLink("../../research/home#domain-maps", "visualizations"),
    "../research/home#domain-maps",
  )
  assert.equal(
    rebaseFolderNoteLink("./knowledge-explorer.base", "visualizations"),
    "./visualizations/knowledge-explorer.base",
  )
  assert.equal(rebaseFolderNoteLink("../hubs/library", "visualizations"), "./hubs/library")
  assert.equal(rebaseFolderNoteLink("../../", "visualizations"), "../")
  // Not relative links: left as written.
  assert.equal(
    rebaseFolderNoteLink("https://example.org/a", "visualizations"),
    "https://example.org/a",
  )
  assert.equal(rebaseFolderNoteLink("#heading", "visualizations"), "#heading")
})

test("embedded in a canvas, a folder note's links stay inside the site", () => {
  const canvas = "research/visualizations/reading-queue-map.canvas"
  const note = "research/visualizations/index"
  const page = {
    slug: note,
    htmlAst: { type: "root", children: [link("../../research/home")] } as Root,
  }
  const other = { slug: "research/hubs/library", htmlAst: { type: "root", children: [] } as Root }

  // The stock re-basing alone climbs out of /quartz/.
  const stock = normalizeHastElement(
    page.htmlAst.children[0] as Element,
    canvas as FullSlug,
    note as FullSlug,
  )
  assert.equal(land(canvas, String(stock.properties.href)), "/research/home")

  const [fixed, untouched] = withFolderNoteEmbeds([page, other])
  assert.equal(untouched, other)
  assert.notEqual(fixed, page)
  assert.equal((page.htmlAst.children[0] as Element).properties.href, "../../research/home")
  const rebased = normalizeHastElement(
    fixed!.htmlAst!.children[0] as Element,
    canvas as FullSlug,
    note as FullSlug,
  )
  assert.equal(land(canvas, String(rebased.properties.href)), "/quartz/research/home")
  // The copy is made once per page.
  assert.equal(withFolderNoteEmbeds([page])[0], fixed)
})
