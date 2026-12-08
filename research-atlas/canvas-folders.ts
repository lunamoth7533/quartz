/**
 * Canvases in the sidebar and in folder pages.
 *
 * The stock folder page type writes a folder page for every folder above a
 * listed note and for nothing else, and the sidebar names and links a folder by
 * that page. Two folders fell outside it:
 *
 * - `Learning/Maps` holds canvases only, so the sidebar showed it as "maps" and
 *   linked it to a folder page that was never written (a 404 from every page).
 * - `Templates` showed as "templates" with its three template canvases, although
 *   the template notes are kept out of every listing (`utility-pages.ts`); the
 *   canvases were never given the same mark.
 *
 * Here a folder that holds canvases or Bases but no listed note gets a folder
 * page that lists them, and a canvas under a utility folder is published
 * unlisted like the notes beside it. Folders that already have a page keep the
 * listing they had.
 */

import { FolderPage } from "@quartz-community/folder-page"
import type { QuartzPageTypePlugin } from "@quartz-community/types"
import { slugifyFilePath } from "../quartz/util/path"
import type { FilePath, FullSlug } from "../quartz/util/path"
import { isUtilityPage } from "./utility-pages"

/** Canvases and Bases: pages the stock folder page type does not count. */
const PAGE_WITHOUT_NOTE = /\.(canvas|base)$/

export interface PageFile {
  /** The slug the page is published at. */
  slug: string
  /** Its file name without the extension, which is the title the page carries. */
  title: string
  /** Its path in the vault. */
  path: string
}

export interface FolderWithoutNotes {
  slug: string
  /** The folder's name as written in the vault. */
  name: string
}

/** Every canvas and Base among the vault's files. */
export function pageFiles(allFiles: readonly string[]): PageFile[] {
  return allFiles
    .filter((file) => PAGE_WITHOUT_NOTE.test(file))
    .map((file) => ({
      slug: slugifyFilePath(file as FilePath),
      title: (file.split("/").pop() ?? file).replace(PAGE_WITHOUT_NOTE, ""),
      path: file,
    }))
}

/** Slugs of the folders above a page, nearest first. */
function foldersAbove(slug: string): string[] {
  const parts = slug.split("/").slice(0, -1)
  return parts.map((_, index) => parts.slice(0, parts.length - index).join("/"))
}

/**
 * The folders that hold canvases or Bases but no listed note, with the pages
 * that sit directly in such a folder. `noteSlugs` are the listed notes.
 */
export function foldersWithoutNotes(
  noteSlugs: Iterable<string>,
  pages: readonly PageFile[],
): { folders: FolderWithoutNotes[]; pages: PageFile[] } {
  const withNotes = new Set<string>()
  for (const slug of noteSlugs) for (const folder of foldersAbove(slug)) withNotes.add(folder)

  const folders = new Map<string, string>()
  const inside: PageFile[] = []
  for (const page of pages) {
    if (isUtilityPage(page.path)) continue
    const above = foldersAbove(page.slug)
    if (above.length === 0 || withNotes.has(above[0]!)) continue
    inside.push(page)
    const names = page.path.split("/")
    for (const folder of above) {
      // A folder with a note has its page already, and so has every folder above it.
      if (withNotes.has(folder)) break
      folders.set(folder, names[folder.split("/").length - 1] ?? folder)
    }
  }
  return { folders: [...folders].map(([slug, name]) => ({ slug, name })), pages: inside }
}

/** Canvas pages under a utility folder, marked unlisted like the notes beside them. */
export function unlistUtilityCanvases<T extends { slug: string; data: object }>(
  pages: readonly T[],
  allFiles: readonly string[],
): T[] {
  const utility = new Set(
    pageFiles(allFiles)
      .filter((page) => isUtilityPage(page.path))
      .map((page) => page.slug),
  )
  return pages.map((page) =>
    utility.has(page.slug) ? { ...page, data: { ...page.data, unlisted: true } } : page,
  )
}

/**
 * Folder pages for the folders the stock type leaves out, with the installed
 * folder layout and body. The stock body lists what the build's folder tree
 * holds, and that tree is made from notes alone, so the pages in these folders
 * are added to it first.
 */
export const AtlasCanvasFolderPages: QuartzPageTypePlugin = () => {
  const base = FolderPage(undefined)
  return {
    ...base,
    name: "AtlasCanvasFolderPages",
    priority: (base.priority ?? 0) + 1,
    // Renders only the folder pages it generates; every note stays with its own page type.
    match: () => false,
    generate: ({ content, ctx }) => {
      const noteSlugs = content
        .filter(([, file]) => file.data?.unlisted !== true)
        .map(([, file]) => String(file.data?.slug ?? ""))
        .filter((slug) => slug.length > 0)
      const { folders, pages } = foldersWithoutNotes(noteSlugs, pageFiles(ctx.allFiles))
      // Quartz keeps the folder tree on the build context; the shared types do not declare it.
      const tree = (ctx as { trie?: { add(file: object): void } }).trie
      for (const page of pages) {
        tree?.add({
          slug: page.slug,
          title: page.title,
          filePath: page.path,
          frontmatter: { title: page.title, tags: [] },
        })
      }
      return folders.map(({ slug, name }) => ({
        slug: `${slug}/index` as FullSlug,
        title: name,
        data: {},
      }))
    },
  }
}
