import assert from "node:assert/strict"
import test from "node:test"
import type { Element, Root } from "hast"
import { CrawlLinks } from "@quartz-community/crawl-links"
import { AtlasLinkResolution, rewriteAuthoredLinks } from "../links"

const allSlugs = [
  "index",
  "research/home",
  "research/hubs/library",
  "research/visualizations/index",
  "research/visualizations/reference-atlas.canvas",
  "research/domains/psychology/pages/f20-nimh-autism-spectrum-disorder",
  "research/support/nimh---autism-spectrum-disorder.pdf",
  "research/a/overview/index",
  "research/b/overview/index",
  "research/glossary",
  "research/learning/glossary/index",
]

function anchor(href: string): Element {
  return {
    type: "element",
    tagName: "a",
    properties: { href },
    children: [{ type: "text", value: href }],
  }
}

function tree(...hrefs: string[]): Root {
  return {
    type: "root",
    children: [{ type: "element", tagName: "p", properties: {}, children: hrefs.map(anchor) }],
  }
}

function hrefs(root: Root): string[] {
  const paragraph = root.children[0] as Element
  return paragraph.children.map((child) => String((child as Element).properties?.href))
}

/** Runs the wrapped link transformer exactly as the build does: the site step, then CrawlLinks. */
function build(slug: string, root: Root): Root {
  const wrapped = AtlasLinkResolution(CrawlLinks({ markdownLinkResolution: "shortest" }) as never)
  const ctx = { allSlugs } as never
  const file = { data: { slug } } as never
  for (const plugin of wrapped.htmlPlugins!(ctx)) {
    const transform = (plugin as () => (tree: Root, file: unknown) => void)()
    transform(root, file)
  }
  return root
}

test("a shortest-path link to a note named after its folder resolves to that folder note", () => {
  const out = hrefs(build("research/home", tree("Visualizations", "Visualizations#charts")))
  assert.deepEqual(out, ["../research/visualizations/", "../research/visualizations/#charts"])
  const deeper = hrefs(build("research/hubs/library", tree("Visualizations")))
  assert.deepEqual(deeper, ["../../research/visualizations/"])
})

test("ordinary, ambiguous and already-unique links are left to the stock resolver", () => {
  const root = tree("Library", "Overview", "Glossary")
  rewriteAuthoredLinks(root, allSlugs)
  // `Overview` names two folder notes and `Glossary` already names a note, so neither is guessed.
  assert.deepEqual(hrefs(root), ["Library", "Overview", "Glossary"])
})

test("a PDF page anchor keeps its page=N form", () => {
  const root = tree(
    "Research/Support/NIMH%20-%20Autism%20Spectrum%20Disorder.pdf#page6",
    "Notes.md#page6",
  )
  rewriteAuthoredLinks(root, allSlugs)
  assert.deepEqual(hrefs(root), [
    "Research/Support/NIMH%20-%20Autism%20Spectrum%20Disorder.pdf#page=6",
    "Notes.md#page6",
  ])
  const built = hrefs(
    build(
      "research/domains/psychology/pages/f20-nimh-autism-spectrum-disorder",
      tree("NIMH%20-%20Autism%20Spectrum%20Disorder.pdf#page6"),
    ),
  )
  assert.deepEqual(built, [
    "../../../../research/support/nimh---autism-spectrum-disorder.pdf#page=6",
  ])
})
