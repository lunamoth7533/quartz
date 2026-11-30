/**
 * Redirect stubs for notes that were renamed or refiled in the vault.
 *
 * `research-atlas/redirects.json` maps an old slug to the slug that replaced it
 * (`{"research/learning/learning-hub": "research/learning/learning-path"}`).
 * Each entry becomes a small page at the old slug in the same shape as the
 * stock alias redirects: a `noindex` page with a canonical link and an instant
 * meta refresh, so old bookmarks and inbound links keep working.
 *
 * An old slug that a page of this build still occupies is never overwritten,
 * and an entry whose new slug this build does not emit is skipped; both are
 * logged so a stale entry is noticed.
 */

import fs from "node:fs"
import fsp from "node:fs/promises"
import path from "node:path"
import type { FilePath, QuartzEmitterPlugin } from "@quartz-community/types"
import { resolveRelative, simplifySlug } from "../quartz/util/path"
import type { FullSlug } from "../quartz/util/path"

export const REDIRECTS_FILE = path.join("research-atlas", "redirects.json")

export type RedirectMap = Record<string, string>

/** Reads the map; a missing file is an empty map, a malformed one fails the build loudly. */
export function readRedirectMap(file: string): RedirectMap {
  if (!fs.existsSync(file)) return {}
  const parsed: unknown = JSON.parse(fs.readFileSync(file, "utf-8"))
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`${file} must hold a JSON object mapping old slug to new slug`)
  }
  const map: RedirectMap = {}
  for (const [from, to] of Object.entries(parsed as Record<string, unknown>)) {
    if (typeof to !== "string") throw new Error(`${file}: the target of "${from}" is not a string`)
    map[from] = to
  }
  return map
}

/** The same page the stock alias redirects write. */
export function redirectHtml(title: string, url: string): string {
  return `<!DOCTYPE html>
<html lang="en-us">
<head>
<title>${title}</title>
<link rel="canonical" href="${url}">
<meta name="robots" content="noindex">
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${url}">
</head>
</html>
`
}

export interface RedirectStub {
  from: string
  to: FullSlug
  url: string
  html: string
}

const clean = (slug: string) => slug.trim().replace(/^\/+|\/+$/g, "")

/** The page a slug names in this build: itself, or the folder note behind a folder slug. */
function pageFor(slug: string, pages: ReadonlySet<string>): FullSlug | null {
  if (pages.has(slug)) return slug as FullSlug
  const folderNote = slug.length > 0 ? `${slug}/index` : "index"
  return pages.has(folderNote) ? (folderNote as FullSlug) : null
}

export function planRedirects(
  map: RedirectMap,
  pages: ReadonlySet<string>,
): { stubs: RedirectStub[]; warnings: string[] } {
  const stubs: RedirectStub[] = []
  const warnings: string[] = []
  for (const [rawFrom, rawTo] of Object.entries(map)) {
    const from = clean(rawFrom)
    const target = pageFor(clean(rawTo), pages)
    if (from.length === 0) {
      warnings.push(`redirect "${rawFrom}" has an empty old slug; skipped`)
    } else if (pageFor(from, pages)) {
      warnings.push(`redirect "${from}" skipped: a page of this build still lives there`)
    } else if (!target) {
      warnings.push(`redirect "${from}" skipped: "${rawTo}" is not a page of this build`)
    } else {
      const url = resolveRelative(from as FullSlug, target)
      stubs.push({ from, to: target, url, html: redirectHtml(simplifySlug(target), url) })
    }
  }
  return { stubs, warnings }
}

export const AtlasRedirects: QuartzEmitterPlugin<{ mapFile?: string }> = (opts) => ({
  name: "AtlasRedirects",
  async *emit(ctx, content) {
    const map = readRedirectMap(opts?.mapFile ?? path.join(process.cwd(), REDIRECTS_FILE))
    if (Object.keys(map).length === 0) return
    const pages = new Set<string>()
    for (const [, file] of content) if (file.data?.slug) pages.add(String(file.data.slug))
    const { stubs, warnings } = planRedirects(map, pages)
    for (const warning of warnings) console.warn(`[AtlasRedirects] ${warning}`)
    for (const stub of stubs) {
      const output = path.join(ctx.argv.output, `${stub.from}.html`)
      await fsp.mkdir(path.dirname(output), { recursive: true })
      await fsp.writeFile(output, stub.html)
      yield output as FilePath
    }
  },
})
