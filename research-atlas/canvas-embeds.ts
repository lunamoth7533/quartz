/**
 * Links inside a folder note that a canvas embeds.
 *
 * A canvas card that shows a note embeds that note's rendered HTML, and the
 * stock canvas page re-bases the note's relative links onto the canvas with
 * `<path to the note>/../<link>`. For a folder note (`Visualizations/
 * Visualizations.md`, published at `visualizations/index`) the path to the note
 * is shortened to its folder, so the `..` drops the folder instead of the file
 * name and every link in the card resolves one level too high. At the site root
 * that goes unnoticed, because a browser cannot climb above `/`; under the
 * `/quartz/` prefix on GitHub Pages the links left the site and returned 404.
 *
 * Before the canvas body renders, each folder note is handed over as a copy
 * whose links are written relative to the folder's parent, which is what the
 * stock re-basing then assumes. The note's own page is untouched.
 */

import type { Element, ElementContent, Root } from "hast"

/** A relative link of a folder note, rewritten to be relative to the folder's parent. */
export function rebaseFolderNoteLink(href: string, folder: string): string {
  if (!/^\.{1,2}(?:\/|$|[#?])/.test(href)) return href
  const cut = href.search(/[#?]/)
  const path = cut < 0 ? href : href.slice(0, cut)
  const tail = cut < 0 ? "" : href.slice(cut)
  const parts: string[] = [folder]
  for (const segment of path.split("/")) {
    if (segment === "." || segment === "") continue
    if (segment === ".." && parts.length > 0 && parts[parts.length - 1] !== "..") parts.pop()
    else parts.push(segment)
  }
  const joined = parts.join("/")
  const trailing = path.endsWith("/") && joined.length > 0 ? "/" : ""
  const rebased = joined.startsWith("..") ? joined : `./${joined}`
  return `${rebased}${trailing}${tail}`
}

function rebaseTree(node: Root | Element, folder: string) {
  for (const child of node.children as ElementContent[]) {
    if (child.type !== "element") continue
    for (const attribute of ["href", "src"] as const) {
      const value = child.properties?.[attribute]
      if (typeof value === "string")
        child.properties[attribute] = rebaseFolderNoteLink(value, folder)
    }
    rebaseTree(child, folder)
  }
}

interface PageData {
  slug?: string
  htmlAst?: Root
}

const copies = new WeakMap<object, PageData>()

/** `allFiles` for the canvas body: folder notes replaced by copies whose links the stock re-basing gets right. */
export function withFolderNoteEmbeds<T extends PageData>(allFiles: readonly T[]): T[] {
  return allFiles.map((page) => {
    const slug = page.slug ?? ""
    if (!slug.endsWith("/index") || !page.htmlAst) return page
    const cached = copies.get(page)
    if (cached) return cached as T
    const folder = slug.split("/").slice(-2, -1)[0]!
    const htmlAst = structuredClone(page.htmlAst)
    rebaseTree(htmlAst, folder)
    const copy = { ...page, htmlAst }
    copies.set(page, copy)
    return copy
  })
}
