import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { fromHtml } from "hast-util-from-html"
import type { Element, Root } from "hast"
import {
  layoutFlowchart,
  parseFlowchart,
  renderFlowchart,
  replaceFlowchartBlocks,
  type FlowBox,
} from "../flowchart"

/** The diagram in the vault's user guide, as authored. */
const GUIDE = `flowchart LR
  H[Home] --> M[23 domain maps]
  M --> C[Concept notes]
  C <-->|explained connections| C
  C --> S[Source notes]
  H --> L[Learning Path]
  L --> Mo[Modules] --> Le[Lessons] --> C
  H --> Q[Open questions] --> C
`

const overlap = (a: FlowBox, b: FlowBox) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height

test("parses nodes, chains, labels and arrow kinds", () => {
  const chart = parseFlowchart(GUIDE)
  assert.ok(chart)
  assert.equal(chart.direction, "LR")
  assert.deepEqual(
    chart.nodes.map((node) => [node.id, node.label]),
    [
      ["H", "Home"],
      ["M", "23 domain maps"],
      ["C", "Concept notes"],
      ["S", "Source notes"],
      ["L", "Learning Path"],
      ["Mo", "Modules"],
      ["Le", "Lessons"],
      ["Q", "Open questions"],
    ],
  )
  assert.equal(chart.edges.length, 10)
  const self = chart.edges.find((edge) => edge.from === "C" && edge.to === "C")
  assert.deepEqual(self, {
    from: "C",
    to: "C",
    label: "explained connections",
    arrowStart: true,
    arrowEnd: true,
  })
  // A chain is one link per arrow.
  assert.ok(chart.edges.some((edge) => edge.from === "Mo" && edge.to === "Le"))
  assert.ok(chart.edges.some((edge) => edge.from === "Le" && edge.to === "C"))
})

test("reads round nodes, quoted labels, plain lines, comments and TB", () => {
  const chart = parseFlowchart(
    `graph TB\n  %% a comment\n  A("Start here") --- B;\n  B -->|"then"| A2(Done) %% trailing\n`,
  )
  assert.ok(chart)
  assert.equal(chart.direction, "TD")
  assert.deepEqual(chart.nodes, [
    { id: "A", label: "Start here", shape: "round" },
    { id: "B", label: "B", shape: "rect" },
    { id: "A2", label: "Done", shape: "round" },
  ])
  assert.deepEqual(chart.edges, [
    { from: "A", to: "B", label: "", arrowStart: false, arrowEnd: false },
    { from: "B", to: "A2", label: "then", arrowStart: false, arrowEnd: true },
  ])
})

test("anything outside the subset is refused rather than half-drawn", () => {
  const refused = [
    "sequenceDiagram\n  A->>B: hi",
    "flowchart RL\n  A --> B",
    "flowchart LR\n  A -.-> B",
    "flowchart LR\n  A ==> B",
    "flowchart LR\n  A -- text --> B",
    "flowchart LR\n  A --> B & C",
    "flowchart LR\n  A((Circle)) --> B",
    "flowchart LR\n  A{Choice} --> B",
    "flowchart LR\n  A[[Sub]] --> B",
    "flowchart LR\n  subgraph one\n  A --> B\n  end",
    "flowchart LR\n  A --> B\n  classDef found fill:#4F9BF0",
    "flowchart LR\n  A --> B:::found",
    "flowchart LR\n  A[one<br>two] --> B",
    "flowchart LR\n  end",
    "flowchart LR",
    "",
  ]
  for (const source of refused) {
    assert.equal(parseFlowchart(source), null, source)
    assert.equal(renderFlowchart(source), null, source)
  }
})

test("lays the guide's diagram out in layers, with no box on top of another", () => {
  const chart = parseFlowchart(GUIDE)!
  const layout = layoutFlowchart(chart)
  const layer = Object.fromEntries(layout.boxes.map((box) => [box.id, box.layer]))
  assert.deepEqual(layer, { H: 0, M: 1, L: 1, Q: 1, Mo: 2, Le: 3, C: 4, S: 5 })

  for (const box of layout.boxes) {
    assert.ok(box.x >= 0 && box.y >= 0, `${box.id} starts inside the drawing`)
    assert.ok(box.x + box.width <= layout.width, `${box.id} ends inside the drawing`)
    assert.ok(box.y + box.height <= layout.height, `${box.id} ends inside the drawing`)
  }
  for (const a of layout.boxes) {
    for (const b of layout.boxes) {
      if (a.id < b.id) assert.ok(!overlap(a, b), `${a.id} and ${b.id} overlap`)
    }
  }
  // Left to right: each layer starts to the right of the one before.
  const byLayer = [...layout.boxes].sort((a, b) => a.layer - b.layer)
  for (let i = 1; i < byLayer.length; i++) {
    if (byLayer[i].layer > byLayer[i - 1].layer) {
      assert.ok(byLayer[i].x >= byLayer[i - 1].x + byLayer[i - 1].width)
    }
  }
  // One path per link; the two-headed self-link has two arrowheads and room above its box.
  assert.equal(layout.paths.length, chart.edges.length)
  const loop = layout.paths.find((p) => p.tag?.text === "explained connections")!
  assert.equal(loop.arrows.length, 2)
  const concept = layout.boxes.find((box) => box.id === "C")!
  assert.ok(loop.tag!.y < concept.y && loop.tag!.y > 0)
  assert.ok(loop.tag!.width <= concept.width, "the self-link's label fits within its box")
})

test("a top-down chart puts later layers lower, and a cycle still gets a layout", () => {
  const chart = parseFlowchart("flowchart TD\n  A[Plan] --> B[Do]\n  B --> C[Check]\n  C --> A\n")!
  const layout = layoutFlowchart(chart)
  const y = Object.fromEntries(layout.boxes.map((box) => [box.id, box.y]))
  assert.ok(y.A < y.B && y.B < y.C)
  assert.equal(layout.paths.length, 3)
  assert.ok(layout.paths.every((p) => p.arrows.length === 1 && !p.d.includes("NaN")))
  for (const a of layout.boxes) {
    for (const b of layout.boxes) {
      if (a.id < b.id) assert.ok(!overlap(a, b))
    }
  }
})

test("renders a figure with the drawing and every link as text, escaping labels", () => {
  const html = renderFlowchart(GUIDE)!
  assert.match(html, /^<figure class="atlas-flow">/)
  assert.match(html, /<svg class="atlas-flow-svg" viewBox="0 0 [\d.]+ [\d.]+"/)
  assert.ok(!html.includes("NaN") && !html.includes("undefined"))
  for (const line of [
    "<li>Home → 23 domain maps</li>",
    "<li>Concept notes ↔ Concept notes (explained connections)</li>",
    "<li>Lessons → Concept notes</li>",
    "<li>Open questions → Concept notes</li>",
  ]) {
    assert.ok(html.includes(line), line)
  }
  assert.equal(html.match(/<li>/g)!.length, 10)

  const escaped = renderFlowchart('flowchart LR\n  A["Risk & benefit"] -->|p > 0.05| B[Done]\n')!
  assert.ok(escaped.includes("Risk &amp; benefit"))
  assert.ok(escaped.includes("p &gt; 0.05"))
})

function fence(language: string, source: string, highlighted: boolean): Element {
  const code: Element = {
    type: "element",
    tagName: "code",
    properties: highlighted ? { dataLanguage: language } : { className: [`language-${language}`] },
    // The highlighter wraps each line in a span and keeps the newlines between them.
    children: source.split("\n").flatMap((line, index) => [
      ...(index > 0 ? [{ type: "text" as const, value: "\n" }] : []),
      {
        type: "element" as const,
        tagName: "span",
        properties: {},
        children: [{ type: "text" as const, value: line }],
      },
    ]),
  }
  const pre: Element = {
    type: "element",
    tagName: "pre",
    properties: highlighted ? { dataLanguage: language } : {},
    children: [code],
  }
  return highlighted ? { type: "element", tagName: "figure", properties: {}, children: [pre] } : pre
}

test("the transformer swaps drawable mermaid fences and leaves everything else alone", () => {
  const prose = fromHtml("<p>Before</p>", { fragment: true }).children[0] as Element
  const root: Root = {
    type: "root",
    children: [
      prose,
      fence("mermaid", GUIDE, true),
      fence("mermaid", "flowchart LR\n  A --> B", false),
      fence("mermaid", "sequenceDiagram\n  A->>B: hi", true),
      fence("python", "flowchart LR\n  A --> B", true),
    ],
  }
  assert.equal(replaceFlowchartBlocks(root), 2)
  const tags = root.children.map((child) => (child as Element).tagName)
  assert.deepEqual(tags, ["p", "figure", "figure", "figure", "figure"])
  const classes = root.children.map((child) =>
    String((child as Element).properties?.className ?? ""),
  )
  assert.deepEqual(classes, ["", "atlas-flow", "atlas-flow", "", ""])
})

test("every mermaid fence in the vault can be drawn", () => {
  const root = path.join(process.cwd(), "content")
  const fences: Array<{ file: string; source: string }> = []
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.name.endsWith(".md")) {
        const text = fs.readFileSync(full, "utf8")
        // A fence that opens a line; a "```mermaid" inside other code is not one.
        for (const match of text.matchAll(/^```mermaid[ \t]*\n([\s\S]*?)^```[ \t]*$/gm)) {
          fences.push({ file: path.relative(root, full), source: match[1] })
        }
      }
    }
  }
  walk(root)
  assert.ok(fences.length > 0, "the user guide's flowchart should be found")
  for (const { file, source } of fences) {
    assert.ok(
      renderFlowchart(source),
      `${file}: this mermaid diagram uses syntax the site cannot draw (see research-atlas/flowchart.ts); it would be published as a code block`,
    )
  }
})
