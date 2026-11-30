import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import test from "node:test"
import { AtlasRedirects, planRedirects, readRedirectMap, redirectHtml } from "../redirects"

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

test("the emitter writes one stub per valid entry", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "atlas-redirects-"))
  const mapFile = path.join(dir, "redirects.json")
  fs.writeFileSync(mapFile, JSON.stringify({ "research/library": "research/hubs/library" }))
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
  assert.deepEqual(written, [path.join(output, "research/library.html")])
  assert.match(fs.readFileSync(written[0]!, "utf-8"), /url=\.\.\/research\/hubs\/library/)
  fs.rmSync(dir, { recursive: true, force: true })
})
