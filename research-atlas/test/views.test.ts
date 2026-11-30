import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import type { FullSlug } from "../../quartz/util/path"
import { buildDashboardIndex, renderBlock } from "../dashboards"
import { toQueryRow, type QueryLink, type QueryRow } from "../dql"
import {
  ATLAS_VIEWS,
  atlasViewKey,
  authoredDomainOrder,
  domainsIn,
  libraryShape,
  evidenceChecking,
  evidenceAge,
  conceptKinds,
  evidenceReach,
  domainConnections,
  coverageGlance,
} from "../views"

const HERE = "research/visualizations/index" as FullSlug

const link = (row: QueryRow): QueryLink => ({
  slug: row.file.slug,
  title: row.file.title,
  path: row.file.path,
})

function note(relativePath: string, frontmatter: Record<string, unknown>): QueryRow {
  return toQueryRow({
    slug: relativePath.replace(/\.md$/, "").toLowerCase().replace(/ /g, "-"),
    relativePath,
    title: relativePath.split("/").pop()!.replace(/\.md$/, ""),
    frontmatter,
  })
}

/** Wires outlinks and the matching inlinks, the way the dashboard index does. */
function connect(from: QueryRow, ...targets: QueryRow[]) {
  for (const target of targets) {
    from.file.outlinks.push(link(target))
    target.file.inlinks.push(link(from))
  }
}

const D = "Research/Domains"
const src = (domain: string, folder: string, name: string, fm: Record<string, unknown>) =>
  note(`${D}/${domain}/${folder}/${name}.md`, {
    note_type: "source",
    tags: ["research/source"],
    ...fm,
  })
const topic = (domain: string, name: string, fm: Record<string, unknown> = {}) =>
  note(`${D}/${domain}/Theme/${name}.md`, { note_type: "topic", tags: ["research/topic"], ...fm })

const p1 = src("Neurobiology", "Articles", "P1 Synapse study", {
  year: 2021,
  verification: "full_text_checked",
  tags: ["research/source", "research/recent"],
})
const p2 = src("Neurobiology", "Articles", "P2 Older study", {
  year: 1998,
  verification: "abstract_checked",
})
const f1 = src("ADHD", "Pages", "F01 Official page", {
  year: 2024,
  verification: "official_page_checked",
})
const p3 = src("Zoology", "Articles", "P3 Animal study", {
  year: 2023,
  verification: "article_page_checked",
  tags: ["research/source", "research/recent/zoology"],
})
const t1 = topic("Neurobiology", "Synapse", { concept_kind: "structure" })
const t2 = topic("Neurobiology", "Plasticity", { concept_kind: "process" })
const t3 = topic("ADHD", "Attention", { concept_kind: "condition" })
const t4 = topic("Zoology", "Animal models", { concept_kind: "method" })
const t5 = topic("Anatomy", "Brainstem", { concept_kind: "structure" })
const lesson = note("Research/Learning/Lessons/M02/Lesson - Synapse.md", {
  note_type: "lesson",
  tags: ["research/lesson"],
  word_count: 900,
  question_count: 4,
})
const lesson2 = note("Research/Learning/Lessons/M02/Lesson - Plasticity.md", {
  note_type: "lesson",
  tags: ["research/lesson"],
  word_count: 1200,
  question_count: 3,
})
const lesson3 = note("Research/Learning/Lessons/M08/Lesson - Attention.md", {
  note_type: "lesson",
  tags: ["research/lesson"],
  word_count: 700,
})
const moduleNote = note("Research/Learning/Modules/Module 02.md", {
  note_type: "module",
  tags: ["research/module"],
})
connect(t1, p1, p2, t2, t3, lesson)
connect(t2, p1, t3)
connect(t3, f1, p1, t1)
connect(t4, p3, t1)
connect(t5, p2)

const rows = [p1, p2, f1, p3, t1, t2, t3, t4, t5, lesson, lesson2, lesson3, moduleNote]

const ORDER = `// atlas-view: library-shape
const order = ["Neurobiology","ADHD","Missing Domain"];
const pages = dv.pages('"Research/Domains"');`

test("the view key is read from the leading comment", () => {
  assert.equal(atlasViewKey("// atlas-view: evidence-age\nconst x = 1"), "evidence-age")
  assert.equal(atlasViewKey("\n  //   atlas-view:   coverage-glance  \n"), "coverage-glance")
  assert.equal(atlasViewKey("const x = 1\n// atlas-view: evidence-age"), null)
  assert.equal(atlasViewKey("dv.table([], [])"), null)
  assert.deepEqual(Object.keys(ATLAS_VIEWS).sort(), [
    "concept-kinds",
    "coverage-glance",
    "domain-connections",
    "evidence-age",
    "evidence-checking",
    "evidence-reach",
    "library-shape",
  ])
})

test("domains come from the folders, in the authored order and then alphabetically", () => {
  assert.deepEqual(authoredDomainOrder(ORDER), ["Neurobiology", "ADHD", "Missing Domain"])
  assert.deepEqual(domainsIn(rows, ORDER), ["Neurobiology", "ADHD", "Anatomy", "Zoology"])
  assert.deepEqual(domainsIn(rows, "// atlas-view: x"), [
    "ADHD",
    "Anatomy",
    "Neurobiology",
    "Zoology",
  ])
})

test("library shape counts topics and filed sources per domain", () => {
  const shape = libraryShape(rows, ORDER)
  assert.deepEqual(shape.columns, ["Topics", "Articles filed here", "Pages filed here"])
  assert.deepEqual(
    shape.rows.map((row) => [row.label, ...row.values]),
    [
      ["Neurobiology", 2, 2, 0],
      ["ADHD", 1, 0, 1],
      ["Anatomy", 1, 0, 0],
      ["Zoology", 1, 1, 0],
    ],
  )
})

test("evidence checking counts distinct cited sources by how they were checked", () => {
  const checking = evidenceChecking(rows, ORDER)
  assert.deepEqual(checking.columns, [
    "Full text",
    "Abstract or article page",
    "Educational page",
    "Official page or document",
  ])
  const byDomain = Object.fromEntries(checking.rows.map((row) => [row.label, row.values]))
  // Neurobiology's two topics cite P1 (full text) twice and P2 (abstract) once.
  assert.deepEqual(byDomain.Neurobiology, [1, 1, 0, 0])
  assert.deepEqual(byDomain.ADHD, [1, 0, 0, 1])
  assert.deepEqual(byDomain.Zoology, [0, 1, 0, 0])
  assert.deepEqual(byDomain.Anatomy, [0, 1, 0, 0])
})

test("evidence age bins dated sources into five-year spans", () => {
  const age = evidenceAge(rows)
  assert.deepEqual(age.bins[0], { label: "1995-99", articles: 1, pages: 0 })
  assert.deepEqual(age.bins.at(-1), { label: "2020-24", articles: 2, pages: 1 })
  assert.equal(age.bins.length, 6)
})

test("concept kinds count topics per domain and authored kind", () => {
  const kinds = conceptKinds(rows, ORDER)
  assert.deepEqual(kinds.columns.slice(0, 3), ["Structure", "Process", "Mechanism"])
  const neuro = kinds.rows.find((row) => row.label === "Neurobiology")!
  assert.deepEqual(neuro.values, [1, 1, 0, 0, 0, 0, 0])
})

test("evidence reach ranks sources by the topics citing them", () => {
  const reach = evidenceReach(rows)
  assert.deepEqual(
    reach.slice(0, 3).map((entry) => [entry.name, entry.count]),
    [
      ["P1 Synapse study", 3],
      ["P2 Older study", 2],
      ["F01 Official page", 1],
    ],
  )
})

test("domain connections count topic links across domains", () => {
  const pairs = domainConnections(rows, ORDER)
  assert.deepEqual(
    pairs.map((pair) => [pair.a, pair.b, pair.count]),
    [
      ["ADHD", "Neurobiology", 3],
      ["Neurobiology", "Zoology", 1],
    ],
  )
})

test("coverage at a glance matches the authored measures", () => {
  const glance = Object.fromEntries(coverageGlance(rows))
  assert.equal(glance["Concepts"], 5)
  assert.equal(glance["Concepts with a lesson"], 1)
  assert.equal(glance["Lessons"], 3)
  assert.equal(glance["Modules"], 1)
  assert.equal(glance["Practice questions"], 7)
  assert.equal(glance["Median lesson length (words)"], 900)
  assert.equal(glance["Source records"], 4)
  assert.equal(glance["Sources checked in full text"], 1)
  assert.equal(glance["Sources checked at abstract level"], 1)
  assert.equal(glance["Recent research (2023 onward)"], 2)
})

test("every keyed view renders a chart with a text alternative and no script", () => {
  for (const key of Object.keys(ATLAS_VIEWS)) {
    const source = `// atlas-view: ${key}\nconst order = ["Neurobiology"];`
    const rendered = ATLAS_VIEWS[key]!({ rows, currentSlug: HERE, source })
    assert.ok(rendered.html.length > 0, key)
    assert.ok(!rendered.html.includes("<script"), key)
    assert.ok(rendered.html.includes("<table"), `${key} carries its data as a table`)
    if (key !== "coverage-glance") assert.match(rendered.html, /<figure[^>]*aria-label="/, key)
  }
})

test("keyed blocks render; unknown keys and unkeyed blocks keep the not-executed panel", () => {
  const index = buildDashboardIndex([])
  index.rows.push(...rows)
  const block = (source: string) => renderBlock({ language: "dataviewjs", source }, index, HERE)
  const shown = block(`// atlas-view: evidence-reach\nconst top = 1`)
  assert.equal(shown.status, "rendered")
  assert.ok(shown.html.includes("P1 Synapse study"))
  const unknown = block(`// atlas-view: not-a-view\nconst x = 1`)
  assert.equal(unknown.status, "unsupported")
  assert.match(unknown.html, /not-a-view/)
  const plain = block(`dv.table(["a"], [])`)
  assert.equal(plain.status, "unsupported")
  assert.match(plain.html, /does not execute vault JavaScript/)
})

test("every keyed block in the vault has a renderer", () => {
  const root = path.join(process.cwd(), "content")
  const keys: string[] = []
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.name.endsWith(".md")) {
        const raw = fs.readFileSync(full, "utf-8")
        for (const match of raw.matchAll(/```dataviewjs\s*\n([\s\S]*?)```/g)) {
          const key = atlasViewKey(match[1]!)
          if (key) keys.push(key)
        }
      }
    }
  }
  walk(root)
  assert.ok(keys.length >= 7, "the vault's keyed views are found")
  for (const key of keys) assert.ok(ATLAS_VIEWS[key], `no site renderer for atlas-view "${key}"`)
})
