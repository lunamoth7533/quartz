/**
 * Draws simple Mermaid flowcharts at build time.
 *
 * A vault note can hold a small diagram in a ```mermaid fence. The stock Mermaid
 * option stays off (with it on, every page reaches for a CDN), so such a fence
 * would ship as a code block. This module reads the small part of the flowchart
 * syntax those diagrams use and draws it as inline SVG in the site's own
 * colours, with the same links as a text list underneath. The vault note is not
 * changed, and nothing is loaded in the browser.
 *
 * Supported: `flowchart` or `graph` with direction LR, TD or TB; nodes written
 * `id`, `id[Label]` or `id(Label)`; links `-->`, `---` and `<-->`, each with an
 * optional `|label|`; chains (`A --> B --> C`); a link from a node to itself;
 * `%%` comments. Anything else (subgraphs, styles, other shapes or arrows,
 * other diagram types) is left as the code block it was, and
 * `test/flowchart.test.ts` fails for a vault diagram that cannot be drawn.
 */

import { fromHtml } from "hast-util-from-html"
import type { Element, Root } from "hast"
import type { QuartzTransformerPlugin } from "@quartz-community/types"
import { escapeHtml } from "./render"

export interface FlowNode {
  id: string
  label: string
  shape: "rect" | "round"
}

export interface FlowEdge {
  from: string
  to: string
  label: string
  arrowStart: boolean
  arrowEnd: boolean
}

export interface Flowchart {
  direction: "LR" | "TD"
  nodes: FlowNode[]
  edges: FlowEdge[]
}

const HEADER = /^(?:flowchart|graph)\s+(LR|TD|TB)$/
// id, then optionally [Label] or (Label); the lookaheads leave the other
// bracket shapes ([[..]], [(..)], [/../], ((..)), ([..])) unmatched.
const NODE =
  /^([A-Za-z_][A-Za-z0-9_]*)(?:\[(?![\[(\/\\])(?:"([^"]*)"|([^\]"]*))\]|\((?![(\[])(?:"([^"]*)"|([^)"]*))\))?/
const LINK = /^\s*(<-->|-->|---)\s*(?:\|\s*"?([^|"]*)"?\s*\|)?\s*/
const RESERVED = new Set([
  "end",
  "subgraph",
  "classdef",
  "class",
  "style",
  "linkstyle",
  "click",
  "direction",
])

/** Reads the supported subset; returns null for anything outside it. */
export function parseFlowchart(source: string): Flowchart | null {
  const lines = source
    .split(/\r?\n/)
    .map((line) => line.replace(/%%.*$/, "").trim().replace(/;$/, "").trim())
    .filter((line) => line.length > 0)
  const header = HEADER.exec(lines.shift() ?? "")
  if (!header) return null

  const nodes = new Map<string, FlowNode>()
  const edges: FlowEdge[] = []

  const readNode = (text: string): { id: string; rest: string } | null => {
    const match = NODE.exec(text) as (string | undefined)[] | null
    if (!match) return null
    const [whole, id, squareQuoted, square, roundQuoted, roundPlain] = match as [
      string,
      string,
      ...(string | undefined)[],
    ]
    if (RESERVED.has(id.toLowerCase())) return null
    const label = squareQuoted ?? square ?? roundQuoted ?? roundPlain
    if (label !== undefined) {
      // Labels are drawn as plain text; markup such as <br> is not supported.
      if (label.trim() === "" || label.includes("<")) return null
      const shape = squareQuoted !== undefined || square !== undefined ? "rect" : "round"
      nodes.set(id, { id, label: label.trim(), shape })
    } else if (!nodes.has(id)) {
      nodes.set(id, { id, label: id, shape: "rect" })
    }
    return { id, rest: text.slice(whole.length) }
  }

  for (const line of lines) {
    let current = readNode(line)
    if (!current) return null
    let rest = current.rest
    while (rest.trim().length > 0) {
      const link = LINK.exec(rest) as (string | undefined)[] | null
      if (!link) return null
      const next = readNode(rest.slice(link[0]!.length))
      if (!next) return null
      const label = (link[2] ?? "").trim()
      if (label.includes("<")) return null
      edges.push({
        from: current.id,
        to: next.id,
        label,
        arrowStart: link[1] === "<-->",
        arrowEnd: link[1] !== "---",
      })
      current = next
      rest = next.rest
    }
  }
  if (nodes.size === 0) return null
  return { direction: header[1] === "LR" ? "LR" : "TD", nodes: [...nodes.values()], edges }
}

// Layout ---------------------------------------------------------------------

/**
 * Text is not measured at build time. These are the widest average advances
 * seen for Inter at the two sizes the stylesheet sets: 13px in boxes, 12px on links.
 */
const CHAR = 7.3
const TAG_CHAR = 6.5
const PAD = 10
const NODE_HEIGHT = 36
const MIN_WIDTH = 48
/** Space between two layers, and between neighbours inside a layer. */
const LAYER_GAP = 32
const ROW_GAP = 22
const COLUMN_GAP = 28
/** How far a self-link's arc reaches out of its box. */
const LOOP = 34
const ARROW = 8
const MARGIN = 6

const textWidth = (text: string) => Math.ceil(text.length * CHAR)
const tagWidth = (text: string) => Math.ceil(text.length * TAG_CHAR)
const round = (value: number) => Math.round(value * 10) / 10

export interface FlowBox extends FlowNode {
  x: number
  y: number
  width: number
  height: number
  layer: number
}

export interface FlowTag {
  text: string
  x: number
  y: number
  width: number
  anchor: "middle" | "end"
  /** Tags on a link between two boxes get a backing so the line does not run through the text. */
  boxed: boolean
}

export interface FlowPath {
  d: string
  /** One `points` string per arrowhead. */
  arrows: string[]
  tag?: FlowTag
}

export interface FlowLayout {
  width: number
  height: number
  boxes: FlowBox[]
  paths: FlowPath[]
}

/**
 * A small layered layout: every box goes one layer after its furthest
 * predecessor, a link that skips layers is routed through an empty slot in each
 * layer it passes, and the slots in a layer are ordered by where their
 * neighbours sit. It is worked out along a main axis (the direction of flow)
 * and a cross axis, and turned into x and y at the end, so LR and TD share it.
 */
export function layoutFlowchart(chart: Flowchart): FlowLayout {
  const horizontal = chart.direction === "LR"
  const links = chart.edges.filter((edge) => edge.from !== edge.to)
  const loops = chart.edges.filter((edge) => edge.from === edge.to)
  const loopLabelWidth = new Map<string, number>()
  for (const loop of loops) {
    loopLabelWidth.set(
      loop.from,
      Math.max(loopLabelWidth.get(loop.from) ?? 0, tagWidth(loop.label)),
    )
  }

  const size = new Map<string, { width: number; height: number }>()
  for (const node of chart.nodes) {
    let width = Math.max(MIN_WIDTH, textWidth(node.label) + 2 * PAD)
    // In a left-to-right chart a self-link sits above its box; keeping its label
    // within the box's width keeps it clear of links arriving from the side.
    const loopWidth = loopLabelWidth.get(node.id)
    if (horizontal && loopWidth !== undefined) width = Math.max(width, loopWidth + 8)
    size.set(node.id, { width, height: NODE_HEIGHT })
  }

  // Break cycles: a link that points back at a box still being walked is
  // treated as running the other way for layering, and drawn as written.
  const outgoing = new Map<string, number[]>(chart.nodes.map((node) => [node.id, []]))
  links.forEach((edge, index) => outgoing.get(edge.from)!.push(index))
  const backward = new Set<number>()
  const state = new Map<string, "open" | "done">()
  const visit = (id: string) => {
    state.set(id, "open")
    for (const index of outgoing.get(id)!) {
      const target = links[index].to
      if (state.get(target) === "open") backward.add(index)
      else if (!state.has(target)) visit(target)
    }
    state.set(id, "done")
  }
  for (const node of chart.nodes) if (!state.has(node.id)) visit(node.id)
  const directed = links.map((edge, index) =>
    backward.has(index) ? { from: edge.to, to: edge.from } : { from: edge.from, to: edge.to },
  )

  // Layers: one after the furthest predecessor.
  const before = new Map<string, string[]>(chart.nodes.map((node) => [node.id, []]))
  directed.forEach(({ from, to }) => before.get(to)!.push(from))
  const layerOf = new Map<string, number>()
  const layer = (id: string): number => {
    const known = layerOf.get(id)
    if (known !== undefined) return known
    const value = Math.max(-1, ...before.get(id)!.map(layer)) + 1
    layerOf.set(id, value)
    return value
  }
  chart.nodes.forEach((node) => layer(node.id))
  const layerCount = Math.max(...layerOf.values()) + 1

  // Slots: the boxes of each layer, plus a pass-through slot for every layer a
  // long link crosses. A pass-through id starts with a space, which no node id can.
  const slots: string[][] = Array.from({ length: layerCount }, () => [])
  chart.nodes.forEach((node) => slots[layerOf.get(node.id)!].push(node.id))
  const routes = directed.map(({ from, to }, index) => {
    const route = [from]
    for (let l = layerOf.get(from)! + 1; l < layerOf.get(to)!; l++) {
      const id = ` ${index}:${l}`
      layerOf.set(id, l)
      slots[l].push(id)
      route.push(id)
    }
    route.push(to)
    return route
  })

  // Order each layer by the average position of its neighbours in the layer
  // before (forward passes) or after (backward passes).
  const earlier = new Map<string, string[]>()
  const later = new Map<string, string[]>()
  const note = (map: Map<string, string[]>, key: string, value: string) =>
    map.set(key, [...(map.get(key) ?? []), value])
  for (const route of routes) {
    for (let i = 1; i < route.length; i++) {
      note(earlier, route[i], route[i - 1])
      note(later, route[i - 1], route[i])
    }
  }
  const offset = (id: string) => {
    const column = slots[layerOf.get(id)!]
    return column.indexOf(id) - (column.length - 1) / 2
  }
  for (let pass = 0; pass < 4; pass++) {
    const forward = pass % 2 === 0
    for (let step = 1; step < layerCount; step++) {
      const l = forward ? step : layerCount - 1 - step
      const neighbours = forward ? earlier : later
      const scored = slots[l].map((id, index) => {
        const ids = neighbours.get(id) ?? []
        const centre =
          ids.length > 0
            ? ids.reduce((sum, other) => sum + offset(other), 0) / ids.length
            : offset(id)
        return { id, centre, index }
      })
      scored.sort((a, b) => a.centre - b.centre || a.index - b.index)
      slots[l] = scored.map((entry) => entry.id)
    }
  }

  // Sizes along the two axes. A pass-through slot has no size of its own.
  const mainSize = (id: string) => {
    const box = size.get(id)
    return box ? (horizontal ? box.width : box.height) : 0
  }
  const crossSize = (id: string) => {
    const box = size.get(id)
    return box ? (horizontal ? box.height : box.width) : 0
  }
  /** Room a box's self-link and its label need on the side they are drawn (above, or to the left). */
  const loopReach = (id: string) => {
    const width = loopLabelWidth.get(id)
    if (width === undefined) return 0
    return horizontal ? LOOP + 12 : LOOP + width + 8
  }

  const widest = Math.max(...chart.nodes.map((node) => crossSize(node.id)))
  let pitch = widest + (horizontal ? ROW_GAP : COLUMN_GAP)
  for (const column of slots) {
    column.forEach((id, index) => {
      if (index > 0 && loopReach(id) > 0) pitch = Math.max(pitch, widest + loopReach(id) + 8)
    })
  }
  const cross = (id: string) => offset(id) * pitch

  const thickness = slots.map((column) => Math.max(...column.map(mainSize)))
  const gaps = thickness.map(() => LAYER_GAP)
  if (horizontal) {
    routes.forEach((route, index) => {
      const label = links[index].label
      const l = layerOf.get(route[0])!
      if (label) gaps[l] = Math.max(gaps[l], tagWidth(label) + 28)
    })
  }
  const start: number[] = []
  thickness.reduce((position, value, l) => {
    start[l] = position
    return position + value + gaps[l]
  }, 0)
  const enter = (id: string) => {
    const l = layerOf.get(id)!
    return size.has(id) ? start[l] + (thickness[l] - mainSize(id)) / 2 : start[l]
  }
  const leave = (id: string) => {
    const l = layerOf.get(id)!
    return size.has(id) ? enter(id) + mainSize(id) : start[l] + thickness[l]
  }

  // Tags on links between boxes sit at the middle of the link's first curve.
  const tags = routes.map((route, index) => {
    const label = links[index].label
    if (!label) return null
    const main = (leave(route[0]) + enter(route[1])) / 2
    return { text: label, main, cross: (cross(route[0]) + cross(route[1])) / 2 }
  })

  // Bounds, so everything can be shifted into the viewBox.
  let minCross = Infinity
  let maxCross = -Infinity
  for (const node of chart.nodes) {
    minCross = Math.min(minCross, cross(node.id) - crossSize(node.id) / 2 - loopReach(node.id))
    maxCross = Math.max(maxCross, cross(node.id) + crossSize(node.id) / 2)
  }
  for (const tag of tags) {
    if (!tag) continue
    const half = horizontal ? 9 : tagWidth(tag.text) / 2 + 5
    minCross = Math.min(minCross, tag.cross - half)
    maxCross = Math.max(maxCross, tag.cross + half)
  }
  const mainLength = start[layerCount - 1] + thickness[layerCount - 1]
  const xy = (main: number, crossAt: number): [number, number] => {
    const m = round(main + MARGIN)
    const c = round(crossAt - minCross + MARGIN)
    return horizontal ? [m, c] : [c, m]
  }
  const at = (main: number, crossAt: number) => xy(main, crossAt).join(" ")
  /** An arrowhead whose tip is at (main, cross), pointing along +main, -main or +cross. */
  const head = (main: number, crossAt: number, toward: "main+" | "main-" | "cross+") => {
    const half = ARROW / 2
    const corners =
      toward === "cross+"
        ? [xy(main, crossAt), xy(main - half, crossAt - ARROW), xy(main + half, crossAt - ARROW)]
        : [
            xy(main, crossAt),
            xy(main + (toward === "main+" ? -ARROW : ARROW), crossAt - half),
            xy(main + (toward === "main+" ? -ARROW : ARROW), crossAt + half),
          ]
    return corners.map((corner) => corner.join(",")).join(" ")
  }
  // A line stops a little short of an arrowhead's tip so its square end stays inside the head.
  const INSET = ARROW - 2

  const paths: FlowPath[] = routes.map((route, index) => {
    const edge = links[index]
    const headAtEnd = backward.has(index) ? edge.arrowStart : edge.arrowEnd
    const headAtStart = backward.has(index) ? edge.arrowEnd : edge.arrowStart
    const first = route[0]
    const last = route[route.length - 1]
    const arrows: string[] = []
    if (headAtStart) arrows.push(head(leave(first), cross(first), "main-"))
    if (headAtEnd) arrows.push(head(enter(last), cross(last), "main+"))

    let from = leave(first) + (headAtStart ? INSET : 0)
    let d = `M ${at(from, cross(first))}`
    for (let i = 1; i < route.length; i++) {
      const id = route[i]
      const to = enter(id) - (i === route.length - 1 && headAtEnd ? INSET : 0)
      const half = (to - from) / 2
      d += ` C ${at(from + half, cross(route[i - 1]))}, ${at(to - half, cross(id))}, ${at(to, cross(id))}`
      if (i < route.length - 1) {
        from = leave(id)
        d += ` L ${at(from, cross(id))}`
      }
    }

    const tag = tags[index]
    if (!tag) return { d, arrows }
    const [x, y] = xy(tag.main, tag.cross)
    return {
      d,
      arrows,
      tag: { text: tag.text, x, y, width: tagWidth(tag.text), anchor: "middle", boxed: true },
    }
  })

  // Self-links: an arc out of the box's top (LR) or left side (TD) and back in.
  for (const loop of loops) {
    const id = loop.from
    const middle = (enter(id) + leave(id)) / 2
    const edgeAt = cross(id) - crossSize(id) / 2
    const arrows: string[] = []
    if (loop.arrowStart) arrows.push(head(middle - 16, edgeAt, "cross+"))
    if (loop.arrowEnd) arrows.push(head(middle + 16, edgeAt, "cross+"))
    const d =
      `M ${at(middle - 16, edgeAt - (loop.arrowStart ? INSET : 0))}` +
      ` C ${at(middle - 16, edgeAt - LOOP)}, ${at(middle + 16, edgeAt - LOOP)},` +
      ` ${at(middle + 16, edgeAt - (loop.arrowEnd ? INSET : 0))}`
    if (!loop.label) {
      paths.push({ d, arrows })
      continue
    }
    const [x, y] = horizontal ? xy(middle, edgeAt - LOOP - 2) : xy(middle, edgeAt - LOOP + 4)
    paths.push({
      d,
      arrows,
      tag: {
        text: loop.label,
        x,
        y,
        width: tagWidth(loop.label),
        anchor: horizontal ? "middle" : "end",
        boxed: false,
      },
    })
  }

  const boxes: FlowBox[] = chart.nodes.map((node) => {
    const [x, y] = xy(enter(node.id), cross(node.id) - crossSize(node.id) / 2)
    return { ...node, x, y, ...size.get(node.id)!, layer: layerOf.get(node.id)! }
  })

  const along = round(mainLength + 2 * MARGIN)
  const across = round(maxCross - minCross + 2 * MARGIN)
  return {
    width: horizontal ? along : across,
    height: horizontal ? across : along,
    boxes,
    paths,
  }
}

// Rendering ------------------------------------------------------------------

const linkSign = (edge: FlowEdge) =>
  edge.arrowStart && edge.arrowEnd ? "↔" : edge.arrowEnd ? "→" : "–"

/** The figure for one fence, or null when the fence is outside the supported subset. */
export function renderFlowchart(source: string): string | null {
  const chart = parseFlowchart(source)
  if (!chart) return null
  const layout = layoutFlowchart(chart)
  const labels = new Map(chart.nodes.map((node) => [node.id, node.label]))

  const lines = layout.paths
    .map(
      (path) =>
        `<path class="atlas-flow-edge" d="${path.d}"/>` +
        path.arrows
          .map((points) => `<polygon class="atlas-flow-arrow" points="${points}"/>`)
          .join(""),
    )
    .join("")
  const tags = layout.paths
    .flatMap((path) => (path.tag ? [path.tag] : []))
    .map(
      (tag) =>
        (tag.boxed
          ? `<rect class="atlas-flow-tag-back" x="${round(tag.x - tag.width / 2 - 5)}" y="${round(tag.y - 9)}" width="${tag.width + 10}" height="18" rx="4"/>`
          : "") +
        `<text class="atlas-flow-tag" x="${tag.x}" y="${tag.y}" dy="0.35em" text-anchor="${tag.anchor}">${escapeHtml(tag.text)}</text>`,
    )
    .join("")
  const boxes = layout.boxes
    .map(
      (box) =>
        `<rect class="atlas-flow-box" x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" rx="${box.shape === "round" ? box.height / 2 : 6}"/>` +
        `<text x="${round(box.x + box.width / 2)}" y="${round(box.y + box.height / 2)}" dy="0.35em" text-anchor="middle">${escapeHtml(box.label)}</text>`,
    )
    .join("")
  const asText = chart.edges
    .map(
      (edge) =>
        `<li>${escapeHtml(labels.get(edge.from)!)} ${linkSign(edge)} ${escapeHtml(labels.get(edge.to)!)}` +
        `${edge.label ? ` (${escapeHtml(edge.label)})` : ""}</li>`,
    )
    .join("")

  // Shrinks with the column until its 13px labels would fall below about 8px
  // (62% of the drawn size), then scrolls sideways instead of shrinking further.
  const minWidth = Math.round(Math.min(layout.width, Math.max(320, layout.width * 0.62)))
  const summary = `Flowchart with ${chart.nodes.length} boxes and ${chart.edges.length} links. The links are listed under "Diagram as text".`
  return (
    `<figure class="atlas-flow">` +
    `<div class="atlas-flow-scroll">` +
    `<svg class="atlas-flow-svg" viewBox="0 0 ${layout.width} ${layout.height}" width="${layout.width}" height="${layout.height}" style="min-width:${minWidth}px" role="img" aria-label="${escapeHtml(summary)}">` +
    `<g>${lines}</g><g>${tags}</g><g>${boxes}</g>` +
    `</svg></div>` +
    `<details class="atlas-chart-data"><summary>Diagram as text</summary><ul>${asText}</ul></details>` +
    `</figure>`
  )
}

// Transformer ----------------------------------------------------------------

const elementChildren = (node: Element): Element[] =>
  (node.children ?? []).filter((child): child is Element => child.type === "element")

function isMermaid(node: Element): boolean {
  const language = node.properties?.dataLanguage
  if (typeof language === "string" && language.toLowerCase() === "mermaid") return true
  const classes = node.properties?.className
  const list = Array.isArray(classes) ? classes.map(String) : String(classes ?? "").split(/\s+/)
  return list.includes("language-mermaid") || list.includes("mermaid")
}

/** The `code` element of a mermaid fence, for `pre > code` and highlighted `figure > pre > code`. */
function mermaidCode(node: Element): Element | null {
  if (node.tagName === "figure") {
    for (const child of elementChildren(node)) {
      if (child.tagName === "pre") return mermaidCode(child)
    }
    return null
  }
  if (node.tagName !== "pre") return null
  const [code] = elementChildren(node)
  if (!code || code.tagName !== "code") return null
  return isMermaid(node) || isMermaid(code) ? code : null
}

function textOf(node: Element): string {
  let text = ""
  for (const child of node.children ?? []) {
    if (child.type === "text") text += child.value
    else if (child.type === "element") text += textOf(child)
  }
  return text
}

/** Swaps every drawable mermaid fence for its figure; returns how many were swapped. Exported for the tests. */
export function replaceFlowchartBlocks(root: Root): number {
  let replaced = 0
  const walk = (parent: Root | Element) => {
    const children = parent.children ?? []
    for (let index = 0; index < children.length; index++) {
      const child = children[index]
      if (child.type !== "element") continue
      const code = mermaidCode(child)
      if (!code) {
        walk(child)
        continue
      }
      const html = renderFlowchart(textOf(code))
      if (!html) continue
      const [figure] = fromHtml(html, { fragment: true }).children
      children[index] = figure as Element
      replaced++
    }
  }
  walk(root)
  return replaced
}

/** Runs after the syntax highlighter, like the dashboards transformer, so both fence shapes are seen. */
export const AtlasFlowcharts: QuartzTransformerPlugin = () => ({
  name: "AtlasFlowcharts",
  htmlPlugins() {
    return [
      () => (tree) => {
        replaceFlowchartBlocks(tree as Root)
      },
    ]
  },
})
