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
 *
 * The old address may be written in the vault's letter case
 * (`Research/Learning/Learning-Hub`). The stock alias plugin answers at every
 * page's capitalised address as well as its lower-case one, so such an entry
 * gets a stub at both, and a link to the old capitalised address keeps working.
 * `preserveCaseSlug` gives that address for a file path. (On a disk that
 * ignores letter case the two stubs are one file with the same content; the
 * deploy builds on Linux, where they are two.)
 *
 * `missingRedirects` is the other half: given the pages that were published
 * before, it names the ones that are now neither a page nor redirected.
 * `redirect-audit.ts` runs it against a git revision.
 */

import fs from "node:fs"
import fsp from "node:fs/promises"
import path from "node:path"
import type { FilePath, QuartzEmitterPlugin } from "@quartz-community/types"
import { resolveRelative, simplifySlug, slugifyFilePath } from "../quartz/util/path"
import type { FilePath as SourcePath, FullSlug } from "../quartz/util/path"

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
    const written = clean(rawFrom)
    const from = written.toLowerCase()
    const target = pageFor(clean(rawTo), pages)
    if (from.length === 0) {
      warnings.push(`redirect "${rawFrom}" has an empty old slug; skipped`)
    } else if (pageFor(from, pages)) {
      warnings.push(`redirect "${from}" skipped: a page of this build still lives there`)
    } else if (!target) {
      warnings.push(`redirect "${from}" skipped: "${rawTo}" is not a page of this build`)
    } else {
      const url = resolveRelative(from as FullSlug, target)
      const html = redirectHtml(simplifySlug(target), url)
      stubs.push({ from, to: target, url, html })
      // Same depth, so the same relative URL serves the capitalised address.
      if (written !== from) stubs.push({ from: written, to: target, url, html })
    }
  }
  return { stubs, warnings }
}

/** Notes, canvases and Bases are pages; attachments are not. */
const PAGE_FILE = /\.(md|canvas|base)$/

/**
 * Slugs for content-relative paths, as the build publishes them: one per page
 * file, plus the listing page the build writes for every folder that holds a
 * page at any depth (`<folder>/index`). Dot-files and dot-folders are not
 * published. The site's `ignorePatterns` are not applied; the one file they
 * hide today is `README.md`.
 */
export function slugsOfPaths(paths: Iterable<string>): Set<string> {
  const slugs = new Set<string>()
  for (const relative of paths) {
    const parts = relative.split("/")
    if (parts.some((part) => part.startsWith(".")) || !PAGE_FILE.test(relative)) continue
    slugs.add(slugifyFilePath(relative as SourcePath))
    for (let depth = 1; depth < parts.length; depth++) {
      slugs.add(slugifyFilePath(`${parts.slice(0, depth).join("/")}/index.md` as SourcePath))
    }
  }
  return slugs
}

/** Slugs of everything checked out under a content folder (see `slugsOfPaths`). */
export function contentSlugs(root: string): Set<string> {
  const files: string[] = []
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else files.push(path.relative(root, full).split(path.sep).join("/"))
    }
  }
  if (fs.existsSync(root)) walk(root)
  return slugsOfPaths(files)
}

/**
 * A content-relative path as the address the stock alias plugin answers at in
 * the vault's letter case (its `slugifyFilePathPreserveCase`). Lower-cased, it
 * is the page's slug. Use it for the old address of a renamed note; the plugin
 * writes no capitalised address for canvases and Bases, so their old address is
 * the lower-case slug alone.
 */
export function preserveCaseSlug(relative: string): string {
  const extension = /\.[A-Za-z0-9]+$/.exec(relative)?.[0] ?? ""
  const segments = relative
    .slice(0, relative.length - extension.length)
    .split("/")
    .map((segment) =>
      segment
        .replace(/\s/g, "-")
        .replace(/&/g, "-and-")
        .replace(/%/g, "-percent")
        .replace(/\?/g, "")
        .replace(/#/g, ""),
    )
  const last = segments.length - 1
  if (segments[last].endsWith("_index")) segments[last] = segments[last].replace(/_index$/, "index")
  if (last >= 1 && segments[last] === segments[last - 1]) segments[last] = "index"
  return segments.join("/") + (extension === ".md" || extension === ".html" ? "" : extension)
}

/** Slugs that were published before and are now neither a page nor an old address in the map. */
export function missingRedirects(
  before: ReadonlySet<string>,
  live: ReadonlySet<string>,
  map: RedirectMap,
): string[] {
  const redirected = new Set(Object.keys(map).map((from) => clean(from).toLowerCase()))
  return [...before].filter((slug) => !live.has(slug) && !redirected.has(slug)).sort()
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
