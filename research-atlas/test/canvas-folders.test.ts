import assert from "node:assert/strict"
import test from "node:test"
import { trieFromAllFiles } from "../../quartz/util/ctx"
import {
  AtlasCanvasFolderPages,
  foldersWithoutNotes,
  pageFiles,
  unlistUtilityCanvases,
} from "../canvas-folders"

const ADHD = "Research/Learning/Maps/Learning Map - ADHD.canvas"
const AUTISM = "Research/Learning/Maps/Learning Map - Autism.canvas"
const ARGUMENT_MAP = "Research/Arguments/Argument Map - Polygenic scores.canvas"
const TEMPLATE = "Research/Templates/Topic System Template.canvas"
const LIBRARY = "Research/Hubs/Library.base"

const NOTES = [
  "research/home",
  "research/hubs/library",
  "research/learning/learning-path",
  "research/arguments/argument---polygenic-scores",
]

test("canvases and Bases are found with the slug they are published at", () => {
  assert.deepEqual(pageFiles([ADHD, LIBRARY, "Research/Home.md", "Research/Support/figure.png"]), [
    {
      slug: "research/learning/maps/learning-map---adhd.canvas",
      title: "Learning Map - ADHD",
      path: ADHD,
    },
    { slug: "research/hubs/library.base", title: "Library", path: LIBRARY },
  ])
})

test("a folder that holds only canvases is named; a folder with a listed note is not", () => {
  const found = foldersWithoutNotes(
    NOTES,
    pageFiles([ADHD, AUTISM, ARGUMENT_MAP, TEMPLATE, LIBRARY]),
  )
  assert.deepEqual(found.folders, [{ slug: "research/learning/maps", name: "Maps" }])
  // Only the pages in that folder: the argument map and the Base sit beside notes,
  // and the template canvas belongs to the utility folder, which has its own page.
  assert.deepEqual(
    found.pages.map((page) => page.path),
    [ADHD, AUTISM],
  )
})

test("folders above it that hold nothing else are named too", () => {
  const found = foldersWithoutNotes(
    ["research/home"],
    pageFiles(["Research/Atlases/Brain Regions/Cortex.canvas"]),
  )
  assert.deepEqual(found.folders, [
    { slug: "research/atlases/brain-regions", name: "Brain Regions" },
    { slug: "research/atlases", name: "Atlases" },
  ])
})

test("a template canvas is published unlisted, like the template notes", () => {
  const template = {
    slug: "research/templates/topic-system-template.canvas",
    title: "Topic System Template",
    data: { canvasData: { nodes: [] } },
  }
  const map = { slug: "research/learning/maps/learning-map---adhd.canvas", title: "x", data: {} }
  const [unlisted, kept] = unlistUtilityCanvases([template, map], [TEMPLATE, ADHD])
  assert.deepEqual(unlisted, {
    ...template,
    data: { canvasData: { nodes: [] }, unlisted: true },
  })
  assert.equal(kept, map)
})

test("the page type writes the folder page and gives the folder tree its canvases", () => {
  const note = (slug: string, filePath: string, title: string, unlisted?: boolean) => ({
    slug,
    filePath,
    unlisted,
    frontmatter: { title, tags: [] },
  })
  const notes = [
    note("research/learning/learning-path", "content/Research/Learning/Learning Path.md", "Path"),
    note("research/arguments/argument---x", "content/Research/Arguments/Argument - X.md", "X"),
    note(
      "research/templates/topic-template",
      "content/Research/Templates/Topic template.md",
      "T",
      true,
    ),
  ]
  const ctx = {
    allFiles: [ADHD, AUTISM, ARGUMENT_MAP, TEMPLATE],
    trie: trieFromAllFiles(notes.filter((file) => !file.unlisted) as never),
  }
  const content = notes.map((data) => [{}, { data }])

  const generated = AtlasCanvasFolderPages(undefined).generate!({ content, cfg: {}, ctx } as never)
  assert.deepEqual(generated, [{ slug: "research/learning/maps/index", title: "Maps", data: {} }])

  const folder = ctx.trie.findNode(["research", "learning", "maps"])
  assert.equal(folder?.displayName, "Maps")
  assert.deepEqual(
    folder?.children.map((child) => [child.slug, child.data?.title]),
    [
      ["research/learning/maps/learning-map---adhd.canvas", "Learning Map - ADHD"],
      ["research/learning/maps/learning-map---autism.canvas", "Learning Map - Autism"],
    ],
  )
  // A folder that has notes keeps the listing it had.
  assert.deepEqual(
    ctx.trie.findNode(["research", "arguments"])?.children.map((child) => child.slug),
    ["research/arguments/argument---x"],
  )
  assert.equal(ctx.trie.findNode(["research", "templates"]), undefined)
})
