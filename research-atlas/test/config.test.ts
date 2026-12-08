import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { parse } from "yaml"

/**
 * `npx quartz plugin …` and `npx quartz tui` rewrite quartz.config.yaml. One
 * rewrite turned the comments plugin back on with no service configured, and
 * every published page then fetched a script from giscus.app. DEPLOYMENT.md
 * ("Off on purpose") says what is meant to stay off and why; these tests keep
 * the configuration and that table in step.
 *
 * To turn one of these on deliberately, remove it from the list here and from
 * the table in DEPLOYMENT.md in the same change.
 */
const OFF_ON_PURPOSE = [
  "latex",
  "citations",
  "canvas-page",
  "bases-page",
  "@quartz-themes/core",
  "obsidian-plugin-leaflet",
  "tui",
  "explicit-publish",
  "ox-hugo",
  "roam",
  "comments",
  "recent-notes",
]

interface PluginEntry {
  source: string
  enabled?: boolean
  options?: Record<string, unknown>
}

const root = process.cwd()
const config = parse(fs.readFileSync(path.join(root, "quartz.config.yaml"), "utf8")) as {
  plugins: PluginEntry[]
}

/** The entry whose source is the name itself or ends in `/<name>`; scoped names match exactly. */
function entriesFor(name: string): PluginEntry[] {
  return config.plugins.filter((plugin) =>
    name.includes("/") ? plugin.source === name : plugin.source.split("/").pop() === name,
  )
}

test("every plugin DEPLOYMENT.md lists as off on purpose is off", () => {
  for (const name of OFF_ON_PURPOSE) {
    const entries = entriesFor(name)
    assert.equal(entries.length, 1, `expected one plugin entry for ${name}`)
    assert.equal(
      entries[0].enabled,
      false,
      `${entries[0].source} is enabled, but DEPLOYMENT.md lists it as off on purpose`,
    )
  }
})

test("the off-on-purpose list and the DEPLOYMENT.md table name the same plugins", () => {
  const deployment = fs.readFileSync(path.join(root, "DEPLOYMENT.md"), "utf8")
  const start = deployment.indexOf("Off on purpose")
  const table = deployment.slice(
    start,
    deployment.indexOf("\n\n", deployment.indexOf("| ---", start)),
  )
  const documented = new Set<string>()
  for (const row of table.split("\n").filter((line) => line.startsWith("| `"))) {
    for (const match of row.split("|")[1].matchAll(/`([^`]+)`/g)) {
      documented.add(match[1])
    }
  }
  // The mermaid row names an option of a plugin that stays on; it is checked below.
  documented.delete("mermaid")
  documented.delete("obsidian-flavored-markdown")
  assert.deepEqual([...documented].sort(), [...OFF_ON_PURPOSE].sort())
})

test("the stock mermaid option stays off: flowcharts are drawn at build time instead", () => {
  const [markdown] = entriesFor("obsidian-flavored-markdown")
  assert.equal(markdown.enabled, true)
  assert.equal(markdown.options?.mermaid, false)
})
