# Deployment

The Research Atlas is published to GitHub Pages at
<https://lunamoth7533.github.io/quartz/> from the `v5` branch.

## Automatic publishing

Every push to `v5` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm ci` installs pinned dependencies.
2. `npx quartz plugin install` resolves the configured Quartz plugins.
3. `npx tsc --noEmit` and `npm test` run; a failure stops the deploy before
   anything is published.
4. `npx quartz build` renders the site into `public/`.
5. The `public/` artifact is deployed via `actions/deploy-pages`.

The production base URL is `lunamoth7533.github.io/quartz`
(`baseUrl` in `quartz.config.yaml`), which drives social URLs, the
sitemap, RSS, and generated metadata. Changes take effect on the next
deployment.

Pull requests into `v5` and pushes to `v5` also run
[`.github/workflows/checks.yml`](.github/workflows/checks.yml): `npm run check`,
`npm test` and the redirect audit (against the base branch on a pull request,
against the commit before the push on `v5`). It reports and does not gate;
the deploy runs the type check and tests itself, but not formatting or the
redirect audit, so a failed run on `v5` means the published site needs a look.

## Manual publishing

Use **Actions → Deploy Quartz site to GitHub Pages → Run workflow** to
redeploy without a push.

## Local verification

```sh
npm ci
npx quartz plugin install
npm run check # type check and formatting
npm test
npx quartz build
```

`npm run check` is `tsc --noEmit` followed by `prettier --check`; both pass. The
research notes under `content/` are left out of the formatting check
(`.prettierignore`): they are written in Obsidian and copied here, and
reformatting them would be undone by the next sync.

For a local preview that matches the production URL shape, serve under the
project prefix with `npx quartz build --serve --baseDir quartz`
(<http://localhost:8080/quartz>). `--baseDir` only sets the dev-server
mount path; it does not override the configured production `baseUrl`, so
Social metadata, sitemap, and RSS URLs still point at the production site during
a local preview.

`ci.yaml` and `deploy-v5.yaml` are upstream Quartz workflows gated on
`jackyzha0/quartz`; they are skipped on this repository.

## Local preview

`npx quartz build --serve --baseDir quartz` serves <http://localhost:8080/quartz>.
Preview builds skip the ~800 social-card images, which are most of the build
time; deploys still render them. Let a rebuild finish before saving the next
source change: a hard rebuild that starts mid-build can stall the watcher.

## Configuration notes

`npx quartz plugin …` and `npx quartz tui` rewrite `quartz.config.yaml` and drop
its comments, so the reasons for the non-default choices live here.

Off on purpose (installed; one line to turn back on):

| Plugin                                                            | Why it is off                                                                                                                 |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `latex`                                                           | No note uses math. On, every page loads KaTeX's stylesheet and script from cdn.jsdelivr.net.                                  |
| `mermaid` (option of `obsidian-flavored-markdown`)                | Simple flowcharts are drawn at build time instead (see Flowcharts below). On, every page preconnects to cdnjs.cloudflare.com. |
| `citations`                                                       | Needs a bibliography file. Without one every build fails.                                                                     |
| `canvas-page`, `bases-page`                                       | Canvas and Base pages come from `research-atlas/page-types.ts`, which adds the site navigation.                               |
| `@quartz-themes/core`                                             | Replaces the Research Atlas palette the graph and charts are checked against.                                                 |
| `obsidian-plugin-leaflet`                                         | No note has a map; on, its template code adds a script and stylesheet to every page.                                          |
| `tui`                                                             | The terminal plugin manager (`npx quartz tui`), not a site plugin.                                                            |
| `explicit-publish`, `ox-hugo`, `roam`, `comments`, `recent-notes` | Would hide unmarked notes, re-parse Obsidian syntax, need a comments service, or list notes by sync date.                     |

`research-atlas/test/config.test.ts` holds the same list and checks it against
`quartz.config.yaml` and this table, so a rewrite of the configuration that turns
one of these back on fails `npm test`. One did: `comments` was on with no
comments service configured, and every page asked giscus.app for a script. To
turn a plugin on deliberately, remove it from the test's list and from the table
in the same change.

Site layer (`research-atlas/`):

- **Graph.** The `@quartz-community/graph` entry keeps deciding where the graph
  sits and its options; `quartz.ts` points that slot at `research-atlas/graph`,
  which colours notes by family, clusters the global view, filters by legend,
  condition, domain and search, and bundles `d3-force` instead of loading d3 and
  pixi.js from a CDN. Ctrl/Cmd+G opens the global view.
- **Families.** One taxonomy (`research-atlas/categories.ts`, from `note_type`
  or the structural tags, never folders) drives the graph, the charts and the
  marks beside links in the explorer, backlinks, listings and search.
- **Insights.** The note tagged `research/visualizations` gets build-time charts:
  layer links, most-linked notes, domain and condition coverage, publication
  years, study designs, depth of checking, reading state, topic support and
  loose ends.
- **Home.** When the vault has no root `index.md`, the site root is generated
  (the Atlas home) so GitHub Pages does not fall back to the RSS feed. It shows
  the scope notice (educational material, not a diagnosis, dosing guidance or an
  individual treatment plan), the three entry cards and quick links to
  `Research/Home`, `How to use this vault` and `Visualizations`; the tagline and
  notice are also its content-index text, so search and crawlers see them.
- **Navigation targets.** The nav, the home cards and the quick links name vault
  paths (`ATLAS_NAV_ITEMS`, `HOME_ENTRY_POINTS`, `HOME_QUICK_LINKS` in
  `components.tsx`) and resolve them against the pages the build emits; a path
  that moved still resolves by its unique file name, compared case-insensitively.
  `test/navigation.test.ts` walks `content/` and fails when a target no longer
  names a file, so a refile shows up in `npm test` before it 404s on the site.
- **Dashboards.** Authored `dataview` blocks render at build time, including
  `FROM #tag AND -"folder"` sources, `!` negation, `FLATTEN field`, `join()`,
  `date()`, `LIMIT n`, `file.outlinks` / `file.inlinks` (link values with
  `.path`, from the links the build recorded) and `filter(list, (x) => predicate)`.
  The lambda is a narrow typed form: one parameter, only as `filter()`'s
  predicate, with a body from the same subset.
- **Keyed dataviewjs views.** `dataviewjs` blocks are never executed. A block
  whose first line is `// atlas-view: <key>` is drawn at build time by the typed
  renderer registered for that key in `research-atlas/views.tsx`, which computes
  the same quantities as the authored code and draws them with the insight
  charts (`Bars`, `Columns`, `Heatmap`, `DataTable`), each with its numbers as a
  table. Keys today: `coverage-glance` (Learning Coverage Matrix) and
  `library-shape`, `evidence-checking`, `evidence-age`, `concept-kinds`,
  `evidence-reach`, `domain-connections` (Visualizations). Domains are the
  folders under `Research/Domains`, in the order the block's `const order` names
  them and then alphabetically. To add a view, write a renderer in `views.tsx`,
  add it to `ATLAS_VIEWS` and add a fixture case to `test/views.test.ts`. An
  unknown key or an unkeyed block keeps the "not executed" panel.
- **Link corrections** (`research-atlas/links.ts`, wrapped around the stock
  `CrawlLinks` transformer in `quartz.ts`). A wikilink to a note named after its
  folder (`[[Visualizations]]` for `Visualizations/Visualizations.md`, emitted at
  `visualizations/index`) resolves to that note; the stock shortest-path
  matcher only compared file names with `index`. A link to a PDF keeps its
  `#page=N` anchor, which the wikilink step had slugged to `#pageN`.
- **Block anchors** (`research-atlas/blocks.ts`, wrapped around the stock
  `ObsidianFlavoredMarkdown` transformer in `quartz.ts`). The vault writes a
  block id on its own line under a paragraph. With `hard-line-breaks` on, the
  stock step took that line for a separate paragraph and gave the id to the
  block before it, so every citation link opened the previous finding or the
  section heading, and the heading lost the id the table of contents links to.
  The id is now placed on its own paragraph before the stock step runs.
  `test/blocks.test.ts` runs the real transformers on a sample note.
- **Flowcharts** (`research-atlas/flowchart.ts`). A `mermaid` code block that
  holds a simple flowchart is drawn at build time as an inline SVG, with every
  link listed as text underneath; nothing runs in the browser. The supported
  subset is `flowchart` or `graph` with `LR`, `TD` or `TB`; boxes written
  `id[Label]` or `id(Label)`; links `-->`, `---` and `<-->` with an optional
  `|label|`; chains and links from a box to itself. Anything else (subgraphs,
  styling, other shapes or arrows, other diagram types) is left as a code block,
  and `test/flowchart.test.ts` fails when a note in `content/` holds a diagram
  the site cannot draw.
- **Canvas embeds** (`research-atlas/canvas-embeds.ts`). A canvas card that
  shows a folder note (`Visualizations/Visualizations.md`) had every link in it
  resolve one level above the site root, which works on a preview served at `/`
  and returns 404 under `/quartz/`. The canvas body now receives such notes
  with their links re-based. A link check has to resolve addresses under the
  `/quartz/` prefix to see this class of fault; a note that embeds a folder note
  with `![[...]]` would meet the same stock behaviour, and no note does today.
- **First visit and anchors** (`research-atlas/explorer-reveal.ts`). On the
  first page opened in a tab, the stock explorer shows the current page in the
  sidebar with `scrollIntoView`, which scrolls the window as well: the page
  opened 200 to 600px down, and a link to a finding or heading opened in a new
  tab stopped short of it. A short script that loads before the explorer keeps
  that scroll inside the sidebar's list. `test/explorer-reveal.test.ts` runs the
  script and fails if the installed explorer stops working the way it expects.
- **Folders that hold only canvases** (`research-atlas/canvas-folders.ts`). The
  stock folder page type writes a page only for a folder with a listed note, so
  the sidebar linked `Learning/Maps` to a page that did not exist. Such a folder
  now gets a folder page listing its canvases. Canvases under `Templates/` are
  published unlisted, like the template notes.
- **Lesson pages.** The `**Path:**` blockquote directly under a lesson's H1
  (Path, Prerequisites, Navigation) is removed at render time, since the lesson
  navigation above the article shows the same information. Other notes and other
  quotes are untouched.
- **Redirects.** `research-atlas/redirects.json` maps an old address to the slug
  that replaced it
  (`{"Research/Learning/Learning-Hub": "research/learning/learning-path"}`).
  Each entry becomes a redirect stub in the same shape as the alias redirects.
  Slugs are the lower-case paths pages are published under (spaces become
  hyphens). The old address of a note is written in the vault's letter case,
  because the alias plugin also answers at every note's capitalised address:
  such an entry gets a stub at both spellings. Folder listings
  (`<folder>/index`), canvases and Bases only ever had the lower-case address.
  An old address a page still occupies, or a new slug the build does not emit,
  is skipped with a warning in the build log. A test checks each checked-in
  entry against `content/`: the old address must be a slug rather than a file
  path, listed once and no longer a page, and the new slug must be a page or a
  folder listing. It cannot tell whether the target is the right page.
- **Redirect audit.** After notes are renamed, moved or deleted in the vault,
  run `npx tsx research-atlas/redirect-audit.ts <revision>`, where `<revision>`
  is the commit the site was last published from (the commit before the sync).
  It lists every address that was published then and is now neither a page nor
  redirected, and exits 1 if there is one. Add an entry per page that moved and
  one per folder that was renamed; a page removed on purpose needs none.
- **Published addresses.** `research-atlas/published-slugs.json` records every
  address the live sitemap has listed (tag listings left out), and
  `test/redirects.test.ts` fails when one of them is neither a page nor
  redirected. Unlike the audit, it keeps guarding an address after `v5` has
  moved on and needs no git history. After a deploy,
  `node research-atlas/published-slugs.mjs` adds the new addresses; it only ever
  adds. A page removed on purpose is taken out of the file by hand.

Differences from upstream Quartz to keep when running `npx quartz upgrade`:

- `quartz/components/Head.tsx` only preconnects to cdnjs.cloudflare.com when
  `theme.cdnCaching` is on (it is off here, and nothing on this site loads from
  cdnjs).
- `tsconfig.json` sets `moduleResolution` to `bundler`. TypeScript 7 (in
  `package.json` since a Dependabot update on 2026-12-07) no longer accepts the
  `node` setting upstream ships, and the type check failed on it.
  `research-atlas/types/ts7-shims.d.ts` declares the types of two imports
  (`micromorph` and `remark-parse/lib`) that `bundler` resolution cannot reach
  through those packages' `exports`. Once upstream supports TypeScript 7, take
  its `tsconfig.json` and delete the shims if `npx tsc --noEmit` passes without
  them.
- `.prettierignore` leaves out `content` (see Local verification), and
  `.gitignore` leaves out the vault tooling that `quartz sync` copies in beside
  the notes.

`npm test` passes (279 tests). `research-atlas/test/dql.test.ts`,
`views.test.ts`, `navigation.test.ts`, `flowchart.test.ts` and
`redirects.test.ts` read the live vault: a new query shape the site cannot
render, a keyed view with no renderer, a navigation target that was refiled, a
diagram the site cannot draw or a redirect whose target is gone fails there
before it reaches the site.
