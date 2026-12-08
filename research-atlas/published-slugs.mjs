#!/usr/bin/env node
/**
 * Adds every address in the live site's sitemap to research-atlas/published-slugs.json,
 * the record of slugs this site has published. `test/redirects.test.ts` fails when a slug
 * in that record is neither a page in content/ nor an entry in redirects.json, so a rename
 * that forgot its redirect is caught before it ships.
 *
 *   node research-atlas/published-slugs.mjs            # after a deploy
 *   node research-atlas/published-slugs.mjs <sitemap>  # another sitemap URL or a local file
 *
 * Slugs are only ever added. Tag listings are left out: they follow the notes' tags.
 */
import fs from "node:fs"
import path from "node:path"

const SITE = "https://lunamoth7533.github.io/quartz/"
const FILE = path.join(import.meta.dirname, "published-slugs.json")
const source = process.argv[2] ?? `${SITE}sitemap.xml`

const xml = /^https?:/.test(source)
  ? await (await fetch(source)).text()
  : fs.readFileSync(source, "utf-8")
const known = new Set(fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf-8")) : [])
const before = known.size
for (const [, loc] of xml.matchAll(/<loc>([^<]*)<\/loc>/g)) {
  if (!loc.startsWith(SITE)) continue
  let slug = decodeURIComponent(loc.slice(SITE.length))
  if (slug === "" || slug.endsWith("/")) slug += "index"
  if (slug === "tags" || slug.startsWith("tags/")) continue
  known.add(slug)
}
fs.writeFileSync(FILE, JSON.stringify([...known].sort(), null, 2) + "\n")
console.log(`${FILE}: ${known.size} slugs (${known.size - before} added)`)
