import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import test from "node:test"
import {
  AtlasRedirects,
  contentSlugs,
  missingRedirects,
  planRedirects,
  preserveCaseSlug,
  readRedirectMap,
  redirectHtml,
  slugsOfPaths,
} from "../redirects"

const pages = new Set([
  "index",
  "research/learning/learning-path",
  "research/hubs/library",
  "research/visualizations/index",
])

test("the checked-in redirect map is a valid, empty-or-filled object", () => {
  const map = readRedirectMap(path.join(process.cwd(), "research-atlas", "redirects.json"))
  for (const [from, to] of Object.entries(map)) {
    assert.equal(typeof from, "string")
    assert.equal(typeof to, "string")
  }
})

test("every checked-in redirect leaves a vacated slug for a page that exists", () => {
  const map = readRedirectMap(path.join(process.cwd(), "research-atlas", "redirects.json"))
  const live = contentSlugs(path.join(process.cwd(), "content"))
  if (Object.keys(map).length === 0 || live.size === 0) return
  const seen = new Set<string>()
  for (const [written, to] of Object.entries(map)) {
    // An old address is a slug, in lower case or in the vault's letter case
    // (which adds a stub at the capitalised address). A file path, with its
    // spaces or `&`, matches no address that was ever published.
    assert.ok(!/[\s<>:"|*?#&%]/.test(written), `"${written}" is a file path, not a slug`)
    assert.ok(!/\.(md|html)$/.test(written), `"${written}" keeps its file extension`)
    const from = written.toLowerCase()
    assert.ok(!seen.has(from), `"${written}" is listed twice (in two letter cases)`)
    seen.add(from)
    assert.ok(!live.has(from), `"${written}" is still a page; its redirect would be skipped`)
    assert.equal(to, to.toLowerCase(), `the target "${to}" is not a lower-case slug`)
    assert.ok(live.has(to), `"${to}" is not a page in content/; its redirect would be skipped`)
  }
})

test("every address the live site has listed is still a page or has a redirect", () => {
  // published-slugs.json records what the live sitemap has listed (see
  // research-atlas/published-slugs.mjs). Unlike the audit against one git
  // revision, it keeps guarding an address after v5 has moved on.
  const file = path.join(process.cwd(), "research-atlas", "published-slugs.json")
  const live = contentSlugs(path.join(process.cwd(), "content"))
  if (!fs.existsSync(file) || live.size === 0) return
  const published = new Set<string>(JSON.parse(fs.readFileSync(file, "utf-8")))
  published.delete("index") // the generated home page, not a note
  const map = readRedirectMap(path.join(process.cwd(), "research-atlas", "redirects.json"))
  const lost = missingRedirects(published, live, map)
  assert.deepEqual(lost, [], `${lost.length} published addresses are neither pages nor redirected`)
})

test("no redirect points at another redirect or at itself", () => {
  const map = readRedirectMap(path.join(process.cwd(), "research-atlas", "redirects.json"))
  const old = new Set(Object.keys(map).map((from) => from.toLowerCase()))
  for (const [from, to] of Object.entries(map)) {
    assert.notEqual(from.toLowerCase(), to, `"${from}" redirects to itself`)
    assert.ok(!old.has(to), `"${from}" points at "${to}", which is itself redirected`)
  }
})

test("an old address in the vault's letter case gets a stub at both spellings", () => {
  const plan = planRedirects(
    {
      "Research/Learning/Learning-Hub": "research/learning/learning-path",
      "research/library": "research/hubs/library",
    },
    pages,
  )
  assert.deepEqual(plan.warnings, [])
  assert.deepEqual(
    plan.stubs.map((stub) => [stub.from, stub.url]),
    [
      ["research/learning/learning-hub", "../../research/learning/learning-path"],
      ["Research/Learning/Learning-Hub", "../../research/learning/learning-path"],
      ["research/library", "../research/hubs/library"],
    ],
  )
  assert.equal(plan.stubs[0]!.html, plan.stubs[1]!.html)

  // The live-page check is made on the lower-case slug, whatever case the entry is written in.
  const blocked = planRedirects(
    { "Research/Hubs/Library": "research/learning/learning-path" },
    pages,
  )
  assert.deepEqual(blocked.stubs, [])
  assert.equal(blocked.warnings.length, 1)
})

test("the capitalised address of a file matches the one the alias plugin writes", () => {
  const cases: Array<[string, string]> = [
    ["Research/Learning/Learning Hub.md", "Research/Learning/Learning-Hub"],
    [
      "Research/Domains/Genetics and Neurodevelopment/Genetics/Genes, environment and polygenic risk.md",
      "Research/Domains/Genetics-and-Neurodevelopment/Genetics/Genes,-environment-and-polygenic-risk",
    ],
    ["Research/Visualizations/Visualizations.md", "Research/Visualizations/index"],
    ["Research/Hubs/Library.base", "Research/Hubs/Library.base"],
    [
      "Research/Arguments/Is ADHD one thing? - map.canvas",
      "Research/Arguments/Is-ADHD-one-thing---map.canvas",
    ],
    ["Notes/R&D at 50%.md", "Notes/R-and-D-at-50-percent"],
    ["Notes/Topic #1.md", "Notes/Topic-1"],
    ["Notes/_index.md", "Notes/index"],
    ["Top level.md", "Top-level"],
  ]
  for (const [file, address] of cases) assert.equal(preserveCaseSlug(file), address, file)
  // Lower-cased, the capitalised address is the page's slug.
  for (const [file] of cases) {
    assert.deepEqual(
      [...slugsOfPaths([file])].includes(preserveCaseSlug(file).toLowerCase()),
      true,
      file,
    )
  }
})

test("published addresses are the pages and the listings of folders that hold pages", () => {
  const slugs = slugsOfPaths([
    "Research/Home.md",
    "Research/Hubs/Library.base",
    "Research/Domains/ADHD/ADHD Map.md",
    "Research/Domains/ADHD/ADHD Canvas.canvas",
    "Research/Visualizations/Visualizations.md",
    "Research/Support/attachments/figure.png",
    "Research/Support/Web Clipper/template.json",
    ".codex/hooks/vault_lint.py",
    ".obsidian/notes.md",
  ])
  assert.deepEqual([...slugs].sort(), [
    "research/domains/adhd/adhd-canvas.canvas",
    "research/domains/adhd/adhd-map",
    "research/domains/adhd/index",
    "research/domains/index",
    "research/home",
    "research/hubs/index",
    "research/hubs/library.base",
    "research/index",
    "research/visualizations/index",
  ])
})

test("a page that vanished without a redirect is named; a redirected or surviving one is not", () => {
  const before = slugsOfPaths([
    "Research/Learning/Learning Hub.md",
    "Research/Learning/Workflow.md",
    "Research/Learning/Glossary.md",
    "Research/Old/Note.md",
  ])
  const live = slugsOfPaths(["Research/Learning/Learning Path.md", "Research/Learning/Glossary.md"])
  const map = { "Research/Learning/Learning-Hub": "research/learning/learning-path" }
  assert.deepEqual(missingRedirects(before, live, map), [
    "research/learning/workflow",
    "research/old/index",
    "research/old/note",
  ])
  assert.deepEqual(
    missingRedirects(before, live, {
      ...map,
      "research/learning/workflow": "research/learning/learning-path",
      "research/old/note": "research/learning/glossary",
      "research/old/index": "research/learning/index",
    }),
    [],
  )
})

test("each renamed slug gets a stub that points at its new page", () => {
  const plan = planRedirects(
    {
      "research/learning/learning-hub": "research/learning/learning-path",
      "research/library": "research/hubs/library",
      "research/visualizations-old": "research/visualizations",
    },
    pages,
  )
  assert.deepEqual(plan.warnings, [])
  assert.deepEqual(
    plan.stubs.map((stub) => [stub.from, stub.url]),
    [
      ["research/learning/learning-hub", "../../research/learning/learning-path"],
      ["research/library", "../research/hubs/library"],
      ["research/visualizations-old", "../research/visualizations/"],
    ],
  )
  const html = plan.stubs[0]!.html
  assert.ok(
    html.includes(
      '<meta http-equiv="refresh" content="0; url=../../research/learning/learning-path">',
    ),
  )
  assert.ok(html.includes('<link rel="canonical" href="../../research/learning/learning-path">'))
  assert.match(html, /<meta name="robots" content="noindex">/)
  assert.equal(
    html,
    redirectHtml("research/learning/learning-path", "../../research/learning/learning-path"),
  )
})

test("a live page is never overwritten and a missing target is reported", () => {
  const plan = planRedirects(
    {
      "research/hubs/library": "research/learning/learning-path",
      "research/visualizations": "research/hubs/library",
      "research/old-note": "research/does-not-exist",
    },
    pages,
  )
  assert.deepEqual(plan.stubs, [])
  assert.equal(plan.warnings.length, 3)
  assert.ok(plan.warnings.some((w) => w.includes("research/does-not-exist")))
})

test("the emitter writes a stub per address", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "atlas-redirects-"))
  const mapFile = path.join(dir, "redirects.json")
  fs.writeFileSync(
    mapFile,
    JSON.stringify({
      "research/library": "research/hubs/library",
      "Research/Learning/Learning-Hub": "research/learning/learning-path",
    }),
  )
  const output = path.join(dir, "public")
  const emitter = AtlasRedirects({ mapFile })
  const content = [...pages].map((slug) => [{}, { data: { slug } }])
  const written: string[] = []
  for await (const file of emitter.emit(
    { argv: { output }, allSlugs: [...pages] } as never,
    content as never,
    {} as never,
  ) as AsyncGenerator<string>) {
    written.push(file)
  }
  assert.deepEqual(written, [
    path.join(output, "research/library.html"),
    path.join(output, "research/learning/learning-hub.html"),
    path.join(output, "Research/Learning/Learning-Hub.html"),
  ])
  assert.match(fs.readFileSync(written[0]!, "utf-8"), /url=\.\.\/research\/hubs\/library/)
  for (const stub of written.slice(1)) {
    assert.match(
      fs.readFileSync(stub, "utf-8"),
      /url=\.\.\/\.\.\/research\/learning\/learning-path"/,
    )
  }
  fs.rmSync(dir, { recursive: true, force: true })
})
