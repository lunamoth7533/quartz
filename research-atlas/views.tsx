/**
 * Keyed dashboard views: build-time renderers for the vault's `dataviewjs`
 * blocks.
 *
 * The site never executes vault JavaScript. A `dataviewjs` block whose first
 * line is a key comment (`// atlas-view: evidence-age`) is instead drawn here by
 * a typed renderer that computes the same quantities as the authored code, from
 * the same note metadata and links the `dataview` tables read, and draws them
 * with the site's own chart components and palette. Every chart carries its
 * numbers as a table. A block with no key, or with a key that has no renderer,
 * keeps the "not executed" panel.
 *
 * To add a view: write a renderer below, register it in `ATLAS_VIEWS` under the
 * key the block names, and add a fixture case to `test/views.test.ts`.
 *
 * Domains are the folders under `Research/Domains`. The authored blocks name an
 * order (`const order = [...]`); that list is read as data (never run), domains
 * it names keep its order, and any other domain folder follows alphabetically.
 */

import { render } from "preact-render-to-string"
import { resolveRelative } from "../quartz/util/path"
import type { FullSlug } from "../quartz/util/path"
import { selectRows, type QueryRow } from "./dql"
import { Bars, Columns, DataTable, Heatmap } from "./insights"
import { escapeHtml } from "./render"

export interface AtlasViewInput {
  /** Every note the dashboards can query (templates and unlisted pages excluded). */
  rows: QueryRow[]
  currentSlug: FullSlug
  /** The authored block, read only for its key and its named domain order. */
  source: string
}

export interface AtlasViewOutput {
  html: string
  rowCount: number
}

export type AtlasView = (input: AtlasViewInput) => AtlasViewOutput

const KEY_COMMENT = /^\s*\/\/\s*atlas-view:\s*([a-z0-9-]+)\s*$/i

/** The key named on the block's first non-empty line, or null. */
export function atlasViewKey(source: string): string | null {
  const first = source.split("\n").find((line) => line.trim().length > 0) ?? ""
  return KEY_COMMENT.exec(first)?.[1]?.toLowerCase() ?? null
}

// --- reading the authored block as data ----------------------------------------

function stringLiterals(body: string): string[] {
  return [...body.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((match) => {
    try {
      return JSON.parse(`"${match[1]}"`) as string
    } catch {
      return match[1]!
    }
  })
}

/** The domain names in the block's `const order = [...]`, or none. */
export function authoredDomainOrder(source: string): string[] {
  const list = /const\s+order\s*=\s*\[([^\]]*)\]/.exec(source)
  return list ? stringLiterals(list[1]!) : []
}

/** The block's `const short = {"Long name": "Short", ...}` labels, or none. */
function authoredShortNames(source: string): Map<string, string> {
  const object = /const\s+short\s*=\s*\{([^}]*)\}/.exec(source)
  const names = new Map<string, string>()
  if (!object) return names
  const literals = stringLiterals(object[1]!)
  for (let i = 0; i + 1 < literals.length; i += 2) names.set(literals[i]!, literals[i + 1]!)
  return names
}

// --- shared selectors ------------------------------------------------------------

const DOMAINS_ROOT = "Research/Domains/"

/** The domain folder a note is filed under, or null outside `Research/Domains`. */
function domainOf(row: QueryRow): string | null {
  if (!row.file.path.startsWith(DOMAINS_ROOT)) return null
  const segments = row.file.path.split("/")
  return segments.length > 3 ? segments[2]! : null
}

/** Domain folders that hold notes, in the authored order and then alphabetically. */
export function domainsIn(rows: QueryRow[], source: string): string[] {
  const present = new Set<string>()
  for (const row of rows) {
    const domain = domainOf(row)
    if (domain) present.add(domain)
  }
  const named = authoredDomainOrder(source).filter((domain) => present.has(domain))
  const others = [...present].filter((domain) => !named.includes(domain)).sort()
  return [...named, ...others]
}

const isType = (row: QueryRow, type: string) => row.note_type === type
const inDomains = (row: QueryRow) => domainOf(row) !== null
const inFolder = (row: QueryRow, name: string) => row.file.folder.endsWith(`/${name}`)

function byPath(rows: QueryRow[]): Map<string, QueryRow> {
  return new Map(rows.map((row) => [row.file.path, row]))
}

/** Dataview's `file.tags` holds each tag and its parents, so a nested tag counts too. */
function hasTag(row: QueryRow, tag: string): boolean {
  return row.file.tags.some((value) => {
    const own = value.replace(/^#/, "").toLowerCase()
    return own === tag || own.startsWith(`${tag}/`)
  })
}

interface Matrix {
  columns: string[]
  rows: { label: string; values: number[] }[]
}

// --- the quantities ---------------------------------------------------------------

/** `library-shape`: topics, and sources filed in Articles/ and Pages/, per domain. */
export function libraryShape(rows: QueryRow[], source: string): Matrix {
  const count = (domain: string, keep: (row: QueryRow) => boolean) =>
    rows.filter((row) => domainOf(row) === domain && keep(row)).length
  return {
    columns: ["Topics", "Articles filed here", "Pages filed here"],
    rows: domainsIn(rows, source).map((domain) => ({
      label: domain,
      values: [
        count(domain, (row) => isType(row, "topic")),
        count(domain, (row) => isType(row, "source") && inFolder(row, "Articles")),
        count(domain, (row) => isType(row, "source") && inFolder(row, "Pages")),
      ],
    })),
  }
}

const CHECK_KINDS = [
  "Full text",
  "Abstract or article page",
  "Educational page",
  "Official page or document",
] as const

function checkKind(verification: unknown): (typeof CHECK_KINDS)[number] {
  if (verification === "full_text_checked") return "Full text"
  if (verification === "abstract_checked" || verification === "article_page_checked")
    return "Abstract or article page"
  if (verification === "educational_checked") return "Educational page"
  return "Official page or document"
}

/** `evidence-checking`: distinct sources each domain's topics cite, by how they were checked. */
export function evidenceChecking(rows: QueryRow[], source: string): Matrix {
  const domains = domainsIn(rows, source)
  const pages = byPath(rows)
  const seen = new Map(domains.map((d) => [d, CHECK_KINDS.map(() => new Set<string>())]))
  for (const topic of rows.filter((row) => isType(row, "topic") && inDomains(row))) {
    const sets = seen.get(domainOf(topic)!)
    if (!sets) continue
    for (const link of topic.file.outlinks) {
      const cited = pages.get(link.path)
      if (!cited || !isType(cited, "source")) continue
      sets[CHECK_KINDS.indexOf(checkKind(cited.verification))]!.add(cited.file.path)
    }
  }
  return {
    columns: [...CHECK_KINDS],
    rows: domains.map((domain) => ({
      label: domain,
      values: seen.get(domain)!.map((set) => set.size),
    })),
  }
}

export interface AgeBin {
  label: string
  articles: number
  pages: number
}

/** `evidence-age`: dated sources (after 1900) per five-year span, articles and pages. */
export function evidenceAge(rows: QueryRow[]): { bins: AgeBin[] } {
  const sources = rows.filter(
    (row) => inDomains(row) && isType(row, "source") && Number(row.year) > 1900,
  )
  if (sources.length === 0) return { bins: [] }
  const years = sources.map((row) => Number(row.year))
  const lo = Math.floor(Math.min(...years) / 5) * 5
  const hi = Math.floor(Math.max(...years) / 5) * 5
  const bins: AgeBin[] = []
  for (let start = lo; start <= hi; start += 5) {
    const within = sources.filter(
      (row) => Number(row.year) >= start && Number(row.year) < start + 5,
    )
    bins.push({
      label: `${start}-${String(start + 4).slice(2)}`,
      articles: within.filter((row) => inFolder(row, "Articles")).length,
      pages: within.filter((row) => inFolder(row, "Pages")).length,
    })
  }
  return { bins }
}

const CONCEPT_KINDS = [
  "structure",
  "process",
  "mechanism",
  "theory",
  "method",
  "condition",
  "framework",
] as const

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

/** `concept-kinds`: topics per domain and authored `concept_kind`. */
export function conceptKinds(rows: QueryRow[], source: string): Matrix {
  const topics = rows.filter((row) => isType(row, "topic") && inDomains(row))
  return {
    columns: CONCEPT_KINDS.map(capitalize),
    rows: domainsIn(rows, source).map((domain) => ({
      label: domain,
      values: CONCEPT_KINDS.map(
        (kind) =>
          topics.filter((row) => domainOf(row) === domain && row.concept_kind === kind).length,
      ),
    })),
  }
}

export interface ReachEntry {
  name: string
  slug: string
  count: number
}

/** `evidence-reach`: the fifteen sources linked from the most topics. */
export function evidenceReach(rows: QueryRow[], limit = 15): ReachEntry[] {
  const pages = byPath(rows)
  return rows
    .filter((row) => inDomains(row) && isType(row, "source"))
    .map((row) => ({
      name: row.file.name,
      slug: row.file.slug,
      count: row.file.inlinks.filter((link) => {
        const from = pages.get(link.path)
        return from !== undefined && isType(from, "topic")
      }).length,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit)
}

export interface DomainPair {
  a: string
  b: string
  count: number
}

/** `domain-connections`: topic-to-topic links between two domains, the strongest 28 pairs. */
export function domainConnections(rows: QueryRow[], source: string, limit = 28): DomainPair[] {
  const pages = byPath(rows)
  const known = new Set(domainsIn(rows, source))
  const pairs = new Map<string, number>()
  for (const topic of rows.filter((row) => isType(row, "topic") && inDomains(row))) {
    const from = domainOf(topic)!
    for (const link of topic.file.outlinks) {
      const other = pages.get(link.path)
      if (!other || !isType(other, "topic")) continue
      const to = domainOf(other)
      if (!to || to === from || !known.has(to)) continue
      const key = [from, to].sort().join("|")
      pairs.set(key, (pairs.get(key) ?? 0) + 1)
    }
  }
  return [...pairs.entries()]
    .sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]))
    .slice(0, limit)
    .map(([key, count]) => {
      const [a, b] = key.split("|") as [string, string]
      return { a, b, count }
    })
}

/** `coverage-glance`: the Learning Coverage Matrix's Measure / Count table. */
export function coverageGlance(rows: QueryRow[]): [string, number][] {
  const tagged = (tag: string, type: string) =>
    selectRows(rows, { kind: "tag", tag }).filter((row) => isType(row, type))
  const topics = tagged("research/topic", "topic")
  const lessons = tagged("research/lesson", "lesson")
  const sources = tagged("research/source", "source")
  const modules = tagged("research/module", "module")
  const words = lessons.map((row) => Number(row.word_count) || 0).sort((a, b) => a - b)
  const verified = (value: string) => sources.filter((row) => row.verification === value).length
  return [
    ["Concepts", topics.length],
    [
      "Concepts with a lesson",
      topics.filter((row) => row.file.outlinks.some((link) => link.path.includes("/Lessons/")))
        .length,
    ],
    ["Lessons", lessons.length],
    ["Modules", modules.length],
    [
      "Practice questions",
      lessons.reduce((total, row) => total + (Number(row.question_count) || 0), 0),
    ],
    ["Median lesson length (words)", words.length ? words[Math.floor(words.length / 2)]! : 0],
    ["Source records", sources.length],
    ["Sources checked in full text", verified("full_text_checked")],
    ["Sources checked at abstract level", verified("abstract_checked")],
    [
      "Recent research (2023 onward)",
      sources.filter((row) => hasTag(row, "research/recent")).length,
    ],
  ]
}

// --- drawing -----------------------------------------------------------------------

const fmt = (value: number) => value.toLocaleString("en-US")
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

function figure(key: string, summary: string, takeaway: string, body: string): string {
  return `<figure class="atlas-chart atlas-view" data-atlas-view="${escapeHtml(key)}" aria-label="${escapeHtml(
    summary,
  )}"><figcaption><p>${escapeHtml(takeaway)}</p></figcaption>${body}</figure>`
}

function matrixView(
  key: string,
  matrix: Matrix,
  caption: string,
  lead: string,
  most: (label: string, total: string) => string,
) {
  const totals = matrix.rows.map((row) => ({ label: row.label, total: sum(row.values) }))
  const top = [...totals].sort((a, b) => b.total - a.total)[0]
  const takeaway =
    top && top.total > 0 ? `${lead} ${most(top.label, fmt(top.total))}` : "No notes to count yet."
  // The heatmap is a table with a caption: shading shows size and every number is printed.
  const body = render(
    <Heatmap corner="Domain" caption={caption} columns={matrix.columns} rows={matrix.rows} />,
  )
  return { html: figure(key, caption, takeaway, body), rowCount: matrix.rows.length }
}

const libraryShapeView: AtlasView = ({ rows, source }) => {
  const shape = libraryShape(rows, source)
  const topics = sum(shape.rows.map((row) => row.values[0]!))
  const filed = sum(shape.rows.map((row) => row.values[1]! + row.values[2]!))
  return matrixView(
    "library-shape",
    shape,
    "Topics and filed sources per domain",
    `${fmt(topics)} topics and ${fmt(filed)} filed sources across ${fmt(shape.rows.length)} domains.`,
    (label, total) => `${label} holds the most (${total} notes).`,
  )
}

const evidenceCheckingView: AtlasView = ({ rows, source }) => {
  const checking = evidenceChecking(rows, source)
  const full = sum(checking.rows.map((row) => row.values[0]!))
  const all = sum(checking.rows.map((row) => sum(row.values)))
  return matrixView(
    "evidence-checking",
    checking,
    "Distinct sources cited by each domain's topics, by how they were checked",
    `${fmt(full)} of ${fmt(all)} domain citations rest on a full-text check.`,
    (label, total) => `${label}'s topics cite the most sources (${total}).`,
  )
}

const conceptKindsView: AtlasView = ({ rows, source }) =>
  matrixView(
    "concept-kinds",
    conceptKinds(rows, source),
    "Topics per domain and concept kind",
    "Topics by the kind of knowledge their notes record.",
    (label, total) => `${label} has the most typed topics (${total}).`,
  )

const evidenceAgeView: AtlasView = ({ rows }) => {
  const { bins } = evidenceAge(rows)
  const columns = bins.map((bin) => ({ label: bin.label, value: bin.articles + bin.pages }))
  const peak = [...columns].sort((a, b) => b.value - a.value)[0]
  const total = sum(columns.map((column) => column.value))
  const takeaway =
    peak && peak.value > 0
      ? `${fmt(total)} dated sources; the busiest span is ${peak.label} (${fmt(peak.value)}).`
      : "No source records a year."
  const body = render(
    <>
      <Columns
        columns={columns}
        tickEvery={2}
        unit="sources"
        axisLabel="Sources per five-year span (articles and pages)"
        category="source"
      />
      <DataTable
        head={["Years", "Articles", "Pages", "Total"]}
        rows={bins.map((bin) => [bin.label, bin.articles, bin.pages, bin.articles + bin.pages])}
      />
    </>,
  )
  return {
    html: figure("evidence-age", "Sources by five-year publication span", takeaway, body),
    rowCount: bins.length,
  }
}

const evidenceReachView: AtlasView = ({ rows, currentSlug }) => {
  const top = evidenceReach(rows)
  const takeaway =
    top.length > 0 && top[0]!.count > 0
      ? `${top[0]!.name} is cited by ${fmt(top[0]!.count)} topics, more than any other source.`
      : "No source is cited by a topic yet."
  const body = render(
    <>
      <Bars
        unit="topics citing it"
        rows={top.map((entry) => ({
          label: entry.name,
          value: entry.count,
          href: resolveRelative(currentSlug, entry.slug as FullSlug),
          category: "source",
        }))}
      />
      <DataTable
        head={["Source", "Topics citing it"]}
        rows={top.map((entry) => [entry.name, entry.count])}
      />
    </>,
  )
  return {
    html: figure("evidence-reach", "The sources cited by the most topics", takeaway, body),
    rowCount: top.length,
  }
}

const domainConnectionsView: AtlasView = ({ rows, source }) => {
  const pairs = domainConnections(rows, source)
  const short = authoredShortNames(source)
  const name = (domain: string) => short.get(domain) ?? domain
  const takeaway =
    pairs.length > 0
      ? `The strongest link joins ${name(pairs[0]!.a)} and ${name(pairs[0]!.b)} (${fmt(pairs[0]!.count)} topic links).`
      : "No topic links cross a domain yet."
  const body = render(
    <>
      <Bars
        unit="topic links"
        rows={pairs.map((pair) => ({
          label: `${name(pair.a)} – ${name(pair.b)}`,
          value: pair.count,
          category: "topic",
        }))}
      />
      <DataTable
        head={["Domain", "Domain", "Topic links"]}
        rows={pairs.map((pair) => [pair.a, pair.b, pair.count])}
      />
    </>,
  )
  return {
    html: figure(
      "domain-connections",
      "Topic-to-topic links between domains, strongest pairs",
      takeaway,
      body,
    ),
    rowCount: pairs.length,
  }
}

const coverageGlanceView: AtlasView = ({ rows }) => {
  const measures = coverageGlance(rows)
  const body = measures
    .map(
      ([label, value]) =>
        `<tr><td>${escapeHtml(label)}</td><td class="atlas-num">${escapeHtml(fmt(value))}</td></tr>`,
    )
    .join("")
  return {
    html: `<div class="table-container"><table><thead><tr><th scope="col">Measure</th><th scope="col">Count</th></tr></thead><tbody>${body}</tbody></table></div>`,
    rowCount: measures.length,
  }
}

export const ATLAS_VIEWS: Readonly<Record<string, AtlasView>> = {
  "coverage-glance": coverageGlanceView,
  "library-shape": libraryShapeView,
  "evidence-checking": evidenceCheckingView,
  "evidence-age": evidenceAgeView,
  "concept-kinds": conceptKindsView,
  "evidence-reach": evidenceReachView,
  "domain-connections": domainConnectionsView,
}
