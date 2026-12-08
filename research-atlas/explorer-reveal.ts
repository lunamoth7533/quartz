/**
 * The sidebar's reveal of the current page, kept inside the sidebar.
 *
 * On the first page a visitor opens in a tab, the stock explorer brings the
 * current page's entry into view with `scrollIntoView`. That call scrolls every
 * scrollable ancestor, the window included, so on a desktop screen:
 *
 * - a first visit opened 200 to 600px down the page, with the title out of
 *   sight;
 * - a link to a finding (`...#p12345678-result`) or to a heading, opened in a
 *   new tab or from another site, stopped short of its target, because the
 *   reveal replaced the browser's own scroll to the anchor.
 *
 * Later pages in the same tab were not affected: the explorer then restores
 * the list position it saved instead.
 *
 * The script below runs before the explorer's and answers `scrollIntoView` for
 * anything inside the explorer's list by scrolling that list alone. Every other
 * element keeps the browser's behaviour.
 */

/** The explorer's scrolling list, as the installed `@quartz-community/explorer` names it. */
export const EXPLORER_LIST_SELECTOR = ".explorer-ul"

/** Runs in the browser before the page's other scripts. */
export const explorerRevealScript = `
(() => {
  const stock = Element.prototype.scrollIntoView
  Element.prototype.scrollIntoView = function (options) {
    const list = this.closest(${JSON.stringify(EXPLORER_LIST_SELECTOR)})
    if (!list) return stock.call(this, options)
    const item = this.getBoundingClientRect()
    const box = list.getBoundingClientRect()
    // Already in view, or the sidebar is closed (a phone): leave everything where it is.
    if (item.top >= box.top && item.bottom <= box.bottom) return
    // Otherwise show it a third of the way down the list, below the folders it sits in.
    const top = Math.max(0, list.scrollTop + item.top - box.top - (box.bottom - box.top) / 3)
    list.scrollTo({ top, behavior: options && options.behavior ? options.behavior : "auto" })
  }
})()
`
