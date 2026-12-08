import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import vm from "node:vm"
import { EXPLORER_LIST_SELECTOR, explorerRevealScript } from "../explorer-reveal"

interface Box {
  top: number
  bottom: number
}

/** Runs the shipped script against a stand-in for the browser's `Element`. */
function browser() {
  const calls: unknown[][] = []
  class Element {
    scrollIntoView(options?: unknown) {
      // What the browser does: scroll every scrollable ancestor, the window included.
      calls.push(["window", options])
    }
  }
  vm.runInNewContext(explorerRevealScript, { Element, Math })
  const list = (box: Box, scrollTop: number) => ({
    scrollTop,
    getBoundingClientRect: () => box,
    scrollTo: (to: object) => calls.push(["list", { ...to }]),
  })
  const element = (box: Box, inside: ReturnType<typeof list> | null) =>
    Object.assign(new Element(), {
      getBoundingClientRect: () => box,
      closest: (selector: string) => (selector === EXPLORER_LIST_SELECTOR ? inside : null),
    })
  return { calls, list, element }
}

test("an entry below the visible part of the list scrolls the list, not the window", () => {
  const { calls, list, element } = browser()
  const sidebar = list({ top: 200, bottom: 800 }, 0)
  element({ top: 900, bottom: 924 }, sidebar).scrollIntoView({ behavior: "smooth" })
  // 700px below the top of the list, shown a third (200px) of the way down it.
  assert.deepEqual(calls, [["list", { top: 500, behavior: "smooth" }]])
})

test("an entry above the visible part scrolls the list back, and never past its start", () => {
  const { calls, list, element } = browser()
  element({ top: 100, bottom: 124 }, list({ top: 200, bottom: 800 }, 400)).scrollIntoView()
  element({ top: 180, bottom: 204 }, list({ top: 200, bottom: 800 }, 50)).scrollIntoView()
  assert.deepEqual(calls, [
    ["list", { top: 100, behavior: "auto" }],
    ["list", { top: 0, behavior: "auto" }],
  ])
})

test("an entry already in view, or a closed sidebar, moves nothing", () => {
  const { calls, list, element } = browser()
  element({ top: 300, bottom: 324 }, list({ top: 200, bottom: 800 }, 120)).scrollIntoView({
    behavior: "smooth",
  })
  // Hidden on a phone: every box is empty.
  element({ top: 0, bottom: 0 }, list({ top: 0, bottom: 0 }, 0)).scrollIntoView({
    behavior: "smooth",
  })
  assert.deepEqual(calls, [])
})

test("anything outside the explorer keeps the browser's behaviour", () => {
  const { calls, element } = browser()
  element({ top: 900, bottom: 924 }, null).scrollIntoView({ behavior: "smooth" })
  assert.deepEqual(calls, [["window", { behavior: "smooth" }]])
})

test("the installed explorer still reveals the current page the way the script expects", () => {
  // If this fails the plugin changed: open a page in a new browser tab, check that it
  // starts at the top and that a link to an anchor reaches it, then update explorer-reveal.ts.
  const bundle = fs.readFileSync(
    path.join(process.cwd(), "node_modules", "@quartz-community", "explorer", "dist", "index.js"),
    "utf8",
  )
  assert.ok(
    bundle.includes(EXPLORER_LIST_SELECTOR),
    "the explorer's list is no longer .explorer-ul",
  )
  assert.ok(bundle.includes(".scrollIntoView("), "the explorer no longer calls scrollIntoView")
})
