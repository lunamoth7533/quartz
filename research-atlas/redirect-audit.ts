/**
 * Lists pages that were published at a git revision and are now neither pages
 * nor redirected. Run it after renaming, moving or deleting notes, before the
 * change is published:
 *
 *     npx tsx research-atlas/redirect-audit.ts <revision>
 *
 * `<revision>` is anything git understands: the commit the site was last
 * published from, `origin/v5`, a tag. For each address it prints, add an entry
 * to `research-atlas/redirects.json` (old address: new slug), or leave it out
 * if the page was removed on purpose. Exits 1 when it finds any.
 */

import { execFileSync } from "node:child_process"
import path from "node:path"
import {
  REDIRECTS_FILE,
  contentSlugs,
  missingRedirects,
  readRedirectMap,
  slugsOfPaths,
} from "./redirects"

const revision = process.argv[2]
if (!revision) {
  console.error("usage: npx tsx research-atlas/redirect-audit.ts <revision>")
  process.exit(2)
}

const root = process.cwd()
// -z keeps non-ASCII file names as they are instead of quoting them.
const listed = execFileSync(
  "git",
  ["ls-tree", "-r", "-z", "--name-only", revision, "--", "content"],
  {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  },
)
  .split("\0")
  .filter((file) => file.startsWith("content/"))
  .map((file) => file.slice("content/".length))

const before = slugsOfPaths(listed)
const live = contentSlugs(path.join(root, "content"))
const missing = missingRedirects(before, live, readRedirectMap(path.join(root, REDIRECTS_FILE)))

console.log(`${before.size} addresses at ${revision}; ${live.size} now.`)
if (missing.length === 0) {
  console.log("Every address published then is still a page or has a redirect.")
} else {
  console.log(`${missing.length} published then, and now neither a page nor redirected:`)
  for (const slug of missing) console.log(`  ${slug}`)
  process.exit(1)
}
