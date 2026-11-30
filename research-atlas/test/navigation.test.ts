import assert from "node:assert/strict"
import test from "node:test"
import { h } from "preact"
import { render } from "preact-render-to-string"
import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzPluginData,
} from "@quartz-community/types"
import fs from "node:fs"
import path from "node:path"
import {
  ATLAS_NAV_ITEMS,
  AtlasHomeComponent,
  AtlasNavComponent,
  HOME_ENTRY_POINTS,
  HOME_QUICK_LINKS,
  countContent,
  sectionForSlug,
} from "../components"
import { resolveAuthoredHref, resolveAuthoredSlug, type KnownPage } from "../notes"
import { slugifyFilePath } from "../../quartz/util/path"
import type { FilePath } from "../../quartz/util/path"
import { AtlasHomePages } from "../page-types"

/**
 * The site's own navigation targets are authored the way the vault is authored:
 * original case, spaces and file extension. These tests render the real
 * components and check the hrefs that come out, rather than re-stating the
 * expected URLs by hand, so an unresolved authored path fails here.
 */

function file(slug: string, relativePath: string, frontmatter: Record<string, unknown> = {}) {
  return {
    slug,
    relativePath,
    filePath: relativePath,
    frontmatter: { title: slug, ...frontmatter },
  } as unknown as QuartzPluginData
}

/**
 * Mirrors the real vault: markdown notes keep their authored path and get a
 * lower-cased, space-free slug, while canvas pages are virtual pages whose slug
 * keeps the `.canvas` extension and whose relative path ends in `.md`.
 */
const allFiles = [
  file("index", "index.md", { note_type: "hub", title: "Research Atlas" }),
  file("readme", "README.md", { title: "README" }),
  file("research/home", "Research/Home.md", { title: "Research Home" }),
  file("research/hubs/library", "Research/Hubs/Library.md", { title: "Library" }),
  file("research/hubs/how-to-use-this-vault", "Research/Hubs/How to use this vault.md", {
    title: "How to use this vault",
  }),
  file("research/visualizations/index", "Research/Visualizations/Visualizations.md", {
    title: "Visualizations",
  }),
  file("research/learning/learning-path", "Research/Learning/Learning Path.md", {
    note_type: "hub",
    title: "Learning Path",
  }),
  file("research/learning/glossary", "Research/Learning/Glossary.md", { title: "Glossary" }),
  file("research/learning/lessons/m01-research-methods", "Research/Learning/Lessons/M01.md", {
    note_type: "lesson",
    module: "m01",
    module_title: "Module 01",
    lesson_order: 1,
    prerequisites: ["Nothing to read first"],
    title: "Research methods",
  }),
  file(
    "research/learning/lessons/m01-research-methods/lesson---bias-and-confounding",
    "Research/Learning/Lessons/M01/Lesson - Bias and Confounding.md",
    {
      note_type: "lesson",
      module: "m01",
      module_title: "Module 01",
      lesson_order: 2,
      prerequisites: ["Research methods"],
      title: "Bias and confounding",
    },
  ),
  file(
    "research/learning/modules/module-01---research-methods",
    "Research/Learning/Modules/Module 01 - Research Methods.md",
    {
      note_type: "module",
      module: "m01",
      module_order: 1,
      lesson_count: 2,
      source_count: 3,
      title: "Module 01 - Research Methods",
    },
  ),
  file(
    "research/domains/adhd/articles/f01-example-source",
    "Research/Domains/ADHD/Articles/F01 Example Source.md",
    {
      note_type: "source",
      title: "Example source",
    },
  ),
  file(
    "research/visualizations/research-synthesis-map.canvas",
    "research/visualizations/research-synthesis-map.canvas.md",
    { title: "Research Synthesis Map" },
  ),
  file("research/domains/adhd/adhd-map", "Research/Domains/ADHD/ADHD Map.md", {
    title: "ADHD map",
  }),
  file("research/learning/learning-library.base", "research/learning/learning-library.base.md", {
    title: "Learning Library",
  }),
]

const slugSet = new Set(allFiles.map((entry) => String(entry.slug)))

/** Pages the navigation is rendered on, as `[slug, kind]`. */
const renderedPages: string[] = [
  "readme",
  "research/hubs/library",
  "research/learning/learning-path",
  "research/learning/lessons/m01-research-methods/lesson---bias-and-confounding",
  "research/visualizations/research-synthesis-map.canvas",
  "research/learning/learning-library.base",
]

function renderWith(component: QuartzComponent, slug: string): string {
  const props = {
    ctx: {},
    fileData: { slug, relativePath: `${slug}.md`, frontmatter: {} },
    externalResources: { css: [], js: [] },
    cfg: {},
    children: [],
    tree: {},
    allFiles,
  } as unknown as QuartzComponentProps
  return render(h(component as never, props as never))
}

function hrefsIn(html: string): string[] {
  return [...html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)].map((match) => match[1]!)
}

/**
 * Resolve a rendered href back to the slug it points at, the way a browser
 * would. The site root is Quartz's `index` slug, exactly as it is emitted.
 */
function targetSlug(currentSlug: string, href: string): string {
  const base = new URL(`https://atlas.test/${currentSlug}`)
  const resolved = new URL(href, base)
  const path = decodeURI(resolved.pathname).replace(/^\//, "")
  // A folder URL (`.../visualizations/`) is served by that folder's index page.
  if (path.length === 0) return "index"
  return path.endsWith("/") ? `${path}index` : path
}

test("rendered nav and homepage targets resolve to real pages", () => {
  const nav = AtlasNavComponent()
  const home = AtlasHomeComponent()
  let checked = 0

  for (const slug of renderedPages) {
    for (const [name, component] of [
      ["AtlasNav", nav],
      ["AtlasHome", home],
    ] as const) {
      const html = renderWith(component, slug)
      const hrefs = hrefsIn(html)
      if (name === "AtlasHome" && hrefs.length === 0) continue
      assert.ok(hrefs.length > 0, `${name} rendered no links on ${slug}`)
      for (const href of hrefs) {
        const target = targetSlug(slug, href)
        assert.ok(
          slugSet.has(target),
          `${name} on ${slug} links to "${href}" (slug "${target}"), which this build never emits`,
        )
        checked += 1
      }
    }
  }

  assert.ok(checked >= 12, `expected the nav and homepage links to be exercised, saw ${checked}`)
})

test("rendered navigation hrefs carry no authored-path artifacts", () => {
  const nav = AtlasNavComponent()
  const home = AtlasHomeComponent()

  for (const slug of renderedPages) {
    for (const component of [nav, home]) {
      for (const href of hrefsIn(renderWith(component, slug))) {
        const path = decodeURI(href.split("#")[0]!)
        assert.ok(!path.includes(" "), `href "${href}" still contains a space`)
        assert.ok(path === path.toLowerCase(), `href "${href}" still contains capitals`)
        assert.ok(
          !/\.[a-z]+\.(md|canvas|base)$/i.test(path),
          `href "${href}" keeps a source extension`,
        )
      }
    }
  }
})

test("no rendered navigation link is marked unresolved", () => {
  const nav = AtlasNavComponent()
  const home = AtlasHomeComponent()
  const html = [renderWith(nav, "research/hubs/library"), renderWith(home, "index")].join("")
  assert.ok(
    !html.includes("data-atlas-unresolved"),
    "every authored target must resolve in a real build",
  )
})

test("authored vault paths resolve to the slugs the build generates", () => {
  const cases: [string, string][] = [
    ["Research/Learning/Learning Path", "research/learning/learning-path"],
    ["/Research/Hubs/Library", "research/hubs/library"],
    ["Research/Learning/Learning Path.md", "research/learning/learning-path"],
    [
      "Research/Visualizations/Research Synthesis Map.canvas",
      "research/visualizations/research-synthesis-map.canvas",
    ],
    ["Research/Domains/ADHD/ADHD Map.md", "research/domains/adhd/adhd-map"],
    ["Research/Learning/Learning Library.base", "research/learning/learning-library.base"],
    ["Research/Visualizations/Visualizations", "research/visualizations/index"],
    ["index", "index"],
  ]

  for (const [authored, expected] of cases) {
    const resolved = resolveAuthoredHref("index", allFiles, authored)
    assert.equal(resolved.resolved, true, `"${authored}" should match a file in the build`)
    assert.equal(
      targetSlug("index", resolved.href),
      expected,
      `"${authored}" should link to ${expected}, got "${resolved.href}"`,
    )
  }
})

test("anchors survive resolution and unknown paths are reported", () => {
  const anchored = resolveAuthoredHref(
    "research/learning/learning-path",
    allFiles,
    "Research/Hubs/Library#recent-research",
  )
  assert.equal(anchored.resolved, true)
  assert.equal(anchored.href, "../../research/hubs/library#recent-research")

  const missing = resolveAuthoredHref("index", allFiles, "Research/Does Not Exist")
  assert.equal(missing.resolved, false, "a path with no page behind it must not report success")
})

test("a refiled target still resolves by its unique name, like an Obsidian link", () => {
  const refiled = [
    file("research/hubs/library", "Research/Hubs/Library.md", { title: "Library" }),
    file("research/visualizations/map.canvas", "Research/Visualizations/Map.canvas.md", {}),
    file("research/a/overview", "Research/A/Overview.md", {}),
    file("research/b/overview", "Research/B/Overview.md", {}),
  ]
  const moved = resolveAuthoredHref("index", refiled, "Research/Library")
  assert.equal(moved.resolved, true)
  assert.equal(moved.href, "./research/hubs/library")
  assert.equal(resolveAuthoredHref("index", refiled, "Research/Maps/Map.canvas").resolved, true)
  assert.equal(
    resolveAuthoredHref("index", refiled, "Research/Overview").resolved,
    false,
    "two notes share the name, so the link stays unresolved instead of guessing",
  )
})

test("the site root is generated only while the vault has no root note", () => {
  const home = AtlasHomePages()
  const generate = (slugs: string[]) =>
    home.generate!({
      content: slugs.map((slug) => [{}, { data: { slug } }]),
    } as never)
  assert.deepEqual(
    generate(["research/home"]).map((page) => page.slug),
    ["index"],
    "no index.md: publish the home surface at the root",
  )
  assert.deepEqual(generate(["index", "research/home"]), [], "an authored index.md wins")
  assert.equal(
    home.match!({ slug: "index" } as never),
    false,
    "real notes stay with the content page type",
  )
})

test("a canvas counts once although it arrives as a file and as its virtual page", () => {
  const counts = countContent([
    file("research/maps/a.canvas", "Research/Maps/a.canvas", {}),
    file("research/maps/a.canvas", "Research/Maps/a.canvas.md", {}),
    file("research/maps/b.canvas", "Research/Maps/b.canvas.md", {}),
    file("research/templates/t.canvas", "research/templates/t.canvas.md", {}),
  ])
  assert.equal(counts.canvases, 2, "templates are not library canvases")
})

test("a refiled target resolves by name whatever the case of the emitted slug", () => {
  const pages = [file("Research/Hubs/Library", "Research/Hubs/Library.md", { title: "Library" })]
  assert.equal(resolveAuthoredSlug(pages, "Research/Library"), "Research/Hubs/Library")
})

test("a note named after its folder resolves by its file name, as in Obsidian", () => {
  assert.equal(
    resolveAuthoredSlug(allFiles, "Research/Visualizations"),
    "research/visualizations/index",
  )
  assert.equal(resolveAuthoredSlug(allFiles, "Visualizations"), "research/visualizations/index")
})

test("each section owns its pages in the nav", () => {
  assert.equal(sectionForSlug("index"), "home")
  assert.equal(sectionForSlug("research/learning/learning-path"), "learn")
  assert.equal(sectionForSlug("research/visualizations/research-synthesis-map.canvas"), "maps")
  assert.equal(sectionForSlug("research/visualizations/index"), "maps")
  assert.equal(sectionForSlug("research/visualizations/knowledge-explorer.base"), "maps")
  assert.equal(sectionForSlug("research/hubs/library"), "evidence")
  assert.equal(sectionForSlug("research/domains/adhd/adhd-map"), "evidence")
})

test("the home page carries the scope notice and the quick links", () => {
  const html = renderWith(AtlasHomeComponent(), "index")
  assert.match(html, /educational/i)
  assert.match(html, /not a diagnosis/i)
  assert.match(html, /treatment plan/i)
  for (const target of [
    "research/home",
    "research/hubs/how-to-use-this-vault",
    "research/visualizations/index",
  ]) {
    assert.ok(
      hrefsIn(html).some((href) => targetSlug("index", href) === target),
      `home links to ${target}`,
    )
  }
})

test("navigation copy carries no hard-coded counts", () => {
  const copy = [
    ...ATLAS_NAV_ITEMS.map((item) => item.description),
    ...HOME_ENTRY_POINTS.map((entry) => entry.detail),
    renderWith(AtlasHomeComponent(), "index"),
  ].join(" ")
  assert.doesNotMatch(copy, /\b(ten|eleven|twelve|fifteen)[- ]module/i)
  assert.doesNotMatch(copy, /\b(ten|eleven|twelve|fifteen) modules/i)
})

/** Every page the real vault would emit: notes by slug, canvases and Bases keep their extension. */
function liveVaultPages(): KnownPage[] {
  const root = path.join(process.cwd(), "content")
  const pages: KnownPage[] = [{ slug: "index", relativePath: "index.md" }]
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!/\.(md|canvas|base)$/.test(entry.name)) continue
      const relativePath = path.relative(root, full).split(path.sep).join("/")
      pages.push({ slug: slugifyFilePath(relativePath as FilePath), relativePath })
    }
  }
  walk(root)
  return pages
}

test("every authored nav and home target exists in the live vault", () => {
  const pages = liveVaultPages()
  assert.ok(pages.length > 100, "the vault is checked out under content/")
  const targets = [
    ...ATLAS_NAV_ITEMS.map((item) => item.authoredPath),
    ...HOME_ENTRY_POINTS.map((entry) => entry.authoredPath),
    ...HOME_QUICK_LINKS.map((entry) => entry.authoredPath),
  ]
  for (const target of targets) {
    assert.ok(
      resolveAuthoredSlug(pages, target),
      `"${target}" names no file in content/: update the site navigation after a refile`,
    )
  }
})

test("the generated root gives search and crawlers the tagline and the notice", () => {
  const [page] = AtlasHomePages().generate!({
    content: [[{}, { data: { slug: "research/home" } }]],
  } as never)
  const text = String(page?.data.text ?? "")
  assert.ok(text.includes("source-backed library"), "tagline in the content index")
  assert.ok(text.includes("not a diagnosis"), "notice in the content index")
  assert.ok(String(page?.data.description ?? "").length > 0)
})
