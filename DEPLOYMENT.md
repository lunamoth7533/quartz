# Deployment

The Research Atlas is published to GitHub Pages at
<https://lunamoth7533.github.io/quartz/> from the `v5` branch.

## Automatic publishing

Every push to `v5` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm ci` installs pinned dependencies.
2. `npx quartz plugin install` resolves the configured Quartz plugins.
3. `npx quartz build` renders the site into `public/`.
4. The `public/` artifact is deployed via `actions/deploy-pages`.

The production base URL is `lunamoth7533.github.io/quartz`
(`baseUrl` in `quartz.config.yaml`), which drives social URLs, the
sitemap, RSS, and generated metadata. Changes take effect on the next
deployment.

## Manual publishing

Use **Actions → Deploy Quartz site to GitHub Pages → Run workflow** to
redeploy without a push.

## Local verification

```sh
npm ci
npx quartz plugin install
npx tsc --noEmit # type check (passes)
npm test
npx quartz build
```

`npm run check` combines the type check with a repo-wide `prettier --check`,
which currently fails on ~151 pre-existing files (including authored research
notes and workflow files). That formatting debt predates hosting work; the
type check, tests, and build above pass.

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

| Plugin                                                            | Why it is off                                                                                             |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `latex`                                                           | No note uses math. On, every page loads KaTeX's stylesheet and script from cdn.jsdelivr.net.              |
| `mermaid` (option of `obsidian-flavored-markdown`)                | One note has a mermaid block (the flowchart in *How to use this vault*), which the site shows as code. On, every page preconnects to cdnjs.cloudflare.com. |
| `citations`                                                       | Needs a bibliography file. Without one every build fails.                                                 |
| `canvas-page`, `bases-page`                                       | Canvas and Base pages come from `research-atlas/page-types.ts`, which adds the site navigation.           |
| `@quartz-themes/core`                                             | Replaces the Research Atlas palette the graph and charts are checked against.                             |
| `obsidian-plugin-leaflet`                                         | No note has a map; on, its template code adds a script and stylesheet to every page.                      |
| `tui`                                                             | The terminal plugin manager (`npx quartz tui`), not a site plugin.                                        |
| `explicit-publish`, `ox-hugo`, `roam`, `comments`, `recent-notes` | Would hide unmarked notes, re-parse Obsidian syntax, need a comments service, or list notes by sync date. |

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
- **Lesson pages.** The `**Path:**` blockquote directly under a lesson's H1
  (Path, Prerequisites, Navigation) is removed at render time, since the lesson
  navigation above the article shows the same information. Other notes and other
  quotes are untouched.
- **Redirects.** `research-atlas/redirects.json` maps an old slug to a new slug
  (`{"research/learning/learning-hub": "research/learning/learning-path"}`).
  Each entry becomes a redirect stub in the same shape as the alias redirects.
  An old slug a page still occupies, or a new slug the build does not emit, is
  skipped with a warning in the build log. Slugs are the lower-case paths pages
  are published under (spaces become hyphens), not the vault's letter case: an
  entry written as `Research/Learning/...` matches nothing. A test checks each
  checked-in entry against `content/`: the old slug must be lower-case and no
  longer a page, and the new slug must be a page or a folder listing
  (`<folder>/index`). It cannot tell whether the target is the right page, or
  that an entry is missing. When notes are renamed or modules renumbered in the
  vault, add one entry per page that moved, and one per folder that was renamed.

One core file differs from upstream Quartz: `quartz/components/Head.tsx` only
preconnects to cdnjs.cloudflare.com when `theme.cdnCaching` is on (it is off
here, and nothing on this site loads from cdnjs). Keep that line when running
`npx quartz upgrade`.

`npm test` passes (246 tests). `research-atlas/test/dql.test.ts`,
`views.test.ts` and `navigation.test.ts` read the live vault: a new query shape
the site cannot render, a keyed view with no renderer, or a navigation target
that was refiled fails there before it reaches the site.
