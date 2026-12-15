# Status

Last updated: 2026-12-15

## Where things stand

- Neo-brutalist redesign is on `main`, following `portfolio_design_spec.md` (Archivo Black / Space Grotesk / JetBrains Mono / Instrument Serif, Clash / Acid / Noir palettes, Restrained / Springy / Chaotic motion).
- The site is split into separate pages: `/`, `/about`, `/experience`, `/projects`, `/education`, `/skills`, `/contact`, plus a styled 404.
- The home page features SecretSentinel. The Projects page lists it first, followed by Recallio, Chess Engine, the Blockchain Innovation Club website and VoicePath. Each case study has a dedicated page and share image.
- GitHub Actions runs lint, the build, the type check and 85 Playwright tests on pull requests and pushes to `main`.
- Every icon, font and image is served by the site itself; the tests fail on any request to another site.
- `CLAUDE.md` holds the working rules for Claude: push straight to `main`, the checks to run, where things live and how to add a project.
- Experience lists Technology Executive, Blockchain Innovation Club (Jul 2026 – Present). The role links to `/projects/bic-rec`.
- Skills are grouped (Languages, Frontend, Backend and data, Testing, CI and hosting, Security and systems), and each skill links to the projects that use it.
- Spec motion (reveals, parallax, magnets, cursor, scramble, page wipe) is native CSS/JS; library animations from Motion, Kokonut UI and Bklit UI sit on top.

## Recallio and public project links

- [x] Check Recallio at `9dbcbd2` against its public demo, source files and GitHub language breakdown. Add the case study at `/projects/recallio` and link it from ten skills.
- [x] Link the club case study to its live website. Omit the GitHub button when the source repository is private.
- [x] Add browser coverage for the route from Supabase to Recallio, its code and demo links, and the club website link.
- [x] Lint, production build, TypeScript and all 85 Chromium tests passed locally.

## Bundle the portfolio fonts

- [x] Check in the four Latin WOFF2 faces and their licenses from Fontsource 5.3.0. Keep the variable weight ranges for Space Grotesk and JetBrains Mono and the italic face for Instrument Serif.
- [x] Lint, production build, TypeScript and all 77 browser tests passed. Chromium loaded all four fonts from the production server.

## Done: rebuild the Skills page around the projects (on `main`)

Sai asked for the Skills page to follow the projects. It was one flat grid of 20 logos, with no link to any project; FastAPI, PostgreSQL, GitHub Actions and Playwright, among others, were missing, while Django, MySQL and MongoDB are used in none of the four projects.

- [x] Map each skill to the projects that use it, from the repos: SecretSentinel at `cfee50a`, the chess engine at `76e66eb`, VoicePath at `12fd4ef` (pulled the newest commits first), and the Blockchain Innovation Club site from its case study (the repo is private and was read for that page). Points worth knowing:
  - [x] JavaScript is the chess engine, the club site and SecretSentinel's dashboard; VoicePath's 1,232 bytes of `.mjs` build scripts don't count. TypeScript is VoicePath only (the chess engine lists `typescript` as a dependency but its code is JavaScript).
  - [x] Docker is VoicePath's `backend/Dockerfile`, which exists for hosts that take an image; Render itself builds VoicePath from Python commands, so the tile doesn't claim a Docker deploy.
  - [x] React includes VoicePath (Next.js runs on React 19).
  - [x] Gitleaks has no icon in devicon or Simple Icons, and its repo has none (the README logo is ASCII art), so it isn't a tile; the SecretSentinel page covers it.
- [x] Five groups, each with its own heading: Languages (12), Frontend (6), Backend and data (7), Testing, CI and hosting (8), Security and systems (4). 37 skills, 51 project links.
- [x] Each tile lists "Used in" and the projects, newest first, each linking to its page (with the page wipe). Skills no project uses (Java, C, C++, R, Django, MySQL, MongoDB, Linux, Nmap, Wireshark, Metasploit) stay, with no project line. A slug that names no project throws at build time.
- [x] 17 new icons in `public/skills`: from devicon 2.17.0, FastAPI, Vite, PostgreSQL, Supabase, SQLite, Docker, GitHub Actions, Playwright, pytest, Firebase, Vercel, PowerShell, Solidity and React Router; from Simple Icons 16.32.0, Render, PyPI and MapLibre. Taken from the npm packages, as before, and checked for scripts and external references (none).
- [x] Copy: the lede and the Skills blurb now read "What I build with, and the projects I used it in."; the metadata description names the groups.
- [x] Fixed a bug the old tests missed: at 320px, JavaScript, TypeScript, Wireshark and Metasploit already ran 12–17px past their tiles, and the new PowerShell, PostgreSQL and Playwright ran past at 320 and 360px. Below 460px the tile name is now `min(17px, 4vw)`. The browser tests now also fail when a skill's name ends outside its tile; checked that they caught all seven before the fix.
- [x] Also fixed: VoicePath's Normalization step said `multilingual-e5-base`; since Nov 10 it runs `multilingual-e5-small` as int8 ONNX on its own server. Its "ranking imports no LLM" rule still holds after the Nov 9 matching rework.
- [x] The home page's "Stack" line said "React / Next.js, Django, Python, C/C++, SQL, Tailwind CSS."; Django is in none of the projects. Asked Sai first, then changed it to "Python, FastAPI, React / Next.js, TypeScript, PostgreSQL, Tailwind CSS.", all used in the projects (Python, FastAPI and PostgreSQL in SecretSentinel and VoicePath; React in all four; Next.js and TypeScript in VoicePath; Tailwind CSS in three).
- [x] Verify:
  - [x] Lint clean, `next build` passes, `tsc --noEmit` clean
  - [x] All 77 browser tests pass, with the new tile check
  - [x] `/skills` checked in Chromium at 1440 and 320px after scrolling the whole page: all 37 icons load, no failed requests; hover still reads; names and project lists fit at 320px
- [x] Update CLAUDE.md and STATUS.md, commit, push to `main`

## Done: add SecretSentinel to Projects (on `main`)

Code at https://github.com/SaIdEeVaN/secretsentinel, package at https://pypi.org/project/secretsentinel-scanner/ (1.0.0, published 2026-11-13).

- [x] Read the repo at `cfee50a`: README, `CHANGELOG.md`, `backend/pyproject.toml`, the workflows (release, secret scan, daily fleet scan), `rules/web3_rules.toml`, the fixture manifest, the CLI, hook and canary tests, `scripts/check_package.sh`, `docs/VALIDATION.md`. PyPI's JSON API for the version, Python requirement and upload date.
- [x] New `secretsentinel` entry, first in the list (newest first), so it is now the home page's featured project
  - [x] Name "SecretSentinel", not the package name `secretsentinel-scanner`
  - [x] Tags: Python, Gitleaks, FastAPI, React, GitHub Actions, PyPI, Postgres
  - [x] Four facts: Year, Role, Package (secretsentinel-scanner 1.0.0, Python 3.11+), Scanner (Gitleaks 8.30.1 plus 20 rules of its own). Role was left out at first; Sai then confirmed it was a solo build, so "Role: Sole developer" replaced the Dashboard fact (FastAPI and React are still in the tags, and the description covers the dashboard). Sai also confirmed SecretSentinel stays the featured project.
  - [x] Rules counted in `web3_rules.toml`: 21 entries, which are 18 Web3 rules, the 2 gap rules the changelog names, and an allowlist added to Gitleaks' own `generic-api-key`
  - [x] Languages counted from the repo the way GitHub does (its API wasn't reachable for this repo; none of the large files are bundled or minified): Python 413,664, JavaScript 194,597, Shell 9,371, PowerShell 8,966, CSS 6,178. Solidity (4,497) is sixth.
  - [x] How it works: scan → Web3 rules → redact → policy → report
  - [x] Rules, each checked in the code: no secret in any output (canary tests over every output); it fails closed (exit codes 0–3, the hook refuses the commit); a release is checked before PyPI sees it (clean-venv install, ruleset digest, demo must exit 1)
  - [x] Left out: the detection rate and test counts in `docs/VALIDATION.md`, recorded on Nov 10 before the Nov 13 rule and fixture changes (the manifest now has 29 positives, not 30)
- [x] New optional `pypiUrl` field: a "View on PyPI" button in the project page header
- [x] Update the Projects blurb and the `/projects` description
- [x] "SecretSentinel" is one 14-letter word, and it ran off the screen in four places: the home feature (even at 1440px: 1,384px of text in a 1,122px box), the `/projects` cards, the page header and the next-project card. 16 browser tests failed. New `ProjectName` component puts a `<wbr>` between the parts of a joined-up name, used in those four places, so it breaks as SECRET / SENTINEL only when it must. `SwooshText` and `PageHeader` now take a React node as the title. Page titles, share tags and the preview image keep the plain name.
- [x] Verify:
  - [x] Lint clean, `next build` passes (26 static pages and images), `tsc --noEmit` clean
  - [x] All 77 browser tests pass (70 before, plus the new page at each width)
  - [x] Checked in Chromium: the new page at 1440 and 320px, the home feature at 1440 and 320px, `/projects` at 390px, the next-project card at 320px, and the share image
- [x] Update CLAUDE.md and STATUS.md, commit, push to `main`

## Done: bring the Chess Engine and VoicePath pages up to date (on `main`)

Sai changed both repos again: the chess engine on Nov 7 (`b61951e`), VoicePath through Nov 5 (`5ef4cb9`, 37 commits since the page was written on Sep 12).

Chess Engine, from its README, `REPORT.md` (new §6–9) and code:

- [x] Description: adds killer moves and the history heuristic, and Texel tuning (44 evaluation weights fitted by logistic regression on 257,691 positions from 3,941 self-play games; the piece-square tables are still hand-set). Rating now about 1900–2000 on Stockfish 19's scale at 1 s a move, about 200 above September. Teaching mode's alpha-beta count from the opening is now 131,362 (was 113,360: the new evaluation changes the cutoffs).
- [x] Facts: Engine is "Alpha-beta search, Texel-tuned evaluation, in a Web Worker"; Strength is "About 1900–2000".
- [x] Languages from GitHub: JavaScript 265,038, CSS 27,853, HTML 742.
- [x] How it works: Evaluation is now the tapered evaluation with its terms and the 44 learned weights; Ordering adds killers and history (42% fewer nodes to depth 7); Teaching mode mentions the evaluation breakdown beside the search.
- [x] Rules: "A move is always ready" says depth 1 always finishes (the report's §9.4 bug fix, checked in `search.js`); the deploy gate now runs 62 tests (ran `npm test`: 62 pass).

VoicePath, from its README, STATUS, SECURITY, `db/` and code:

- [x] Description adds the "Near you" map (openings, plus training centres, employment offices and banks from OpenStreetMap, around a town in every Tamil Nadu district), scheme Q&A that cites official documents, and emergency numbers for anyone in danger, checked before any model.
- [x] How-it-works note: recordings are never kept now (`db/012_no_voice_clips.sql`, commit `1111c49` removed the opt-in toggle). The page used to say audio was kept if the person opted in.
- [x] Tags add MapLibre. Facts, pipeline and the three rules still match the README and were left alone.
- [x] Languages: GitHub's API wasn't reachable (attaching the repo to this session was refused), so they were counted from the repo the way GitHub does, and `languagesSource` says so. The count was checked first: at the September commit it gave exactly GitHub's September numbers for Python, TypeScript, CSS and Dockerfile. PLpgSQL stays 17,606, because the `db/` files GitHub counted then are unchanged and the new ones (010–013) are plain SQL, which GitHub leaves out. Now: Python 873,514, TypeScript 379,625, CSS 22,402, PLpgSQL 17,606, Dockerfile 1,723.
- [ ] Not done: running VoicePath's own test suite here (the permission check refused it). The 894 figure was not put on the page.

- [x] Verify:
  - [x] Lint clean, `next build` passes, `tsc --noEmit` clean
  - [x] All 70 browser tests pass. The server logs `NoFallbackError` during the run; that is the deliberate 404 for `/projects/not-a-project`, not a failure
  - [x] Both pages checked in Chromium at 1440 and 320px: nothing past the edge, rings at 294K and 1M bytes
- [x] Update STATUS.md, commit, push to `main`

## Done: remove the lines-of-code section again (on `main`)

Sai didn't want a section that only one project had, so "What's in the repo" is gone.

- [x] Remove the `repo` field, the `RepoLines` component and its styles, and the CLAUDE.md note about the field
- [x] The "Code by language" note goes back to "All three languages by bytes of code, from GitHub, September 2026." (it pointed at the removed section)
- [x] Everything from the earlier Chess Engine update stays: description, facts, languages, pipeline and rules
- [x] Verify: lint, build, type check and all 70 browser tests pass
- [x] Update STATUS.md, commit, push to `main`

## Done, then removed: show the chess engine's full size, not only its code (`1255b1e`)

Sai pointed out that the page didn't reflect the lines added to the chess engine. It only showed GitHub's language bytes (235K), and GitHub leaves data files out of those, so the Sep 25 iteration's size didn't show at all.

- [x] Count the repo at `73d165d` with `wc -l` over the files git tracks: 95,622 lines, not counting `package-lock.json` or 183 lines of config. 91,978 lines were added on Sep 25 (diff from `d8aec27`, the commit the case study was first written from); 8 of them are config, so the page says 91,970.
- [x] Most of that is data, and the page says so: benchmark results 88,413 (JSON and PGN of every game and search behind the report, plus the tactical suite), interface 2,949, engine 1,461, docs 1,328, benchmark scripts 860, tests 611. Code is 5,881 lines. (The "25k" Sai remembered matches the bench commit, `05e7069`, at +25,724.)
- [x] New optional `repo` field on a project and a `RepoLines` component: a "What's in the repo" section after "Code by language", with the total, a bar split in proportion and a row per part. Only the chess engine has it for now.
- [x] The "Code by language" note now says GitHub leaves data files out, so the benchmark results aren't in the ring.
- [x] CLAUDE.md documents the `repo` field.
- [x] Verify:
  - [x] Lint clean, `next build` passes, `tsc --noEmit` clean
  - [x] All 70 browser tests pass
  - [x] The section checked in Chromium at 1440, 390 and 320px. At 320px the descriptions first ran down a narrow middle column, so each now sits under its name and count, full width.
- [x] Update STATUS.md, commit, push to `main`

## Done: bring the Chess Engine page up to date with the engine (on `main`)

The chess engine repo changed a lot on Sep 25, after its case study here was written: null-move pruning, a fixed-size transposition table, contempt, chess clocks, premoves, SAN and FEN, a 53-test suite that gates the deploy, and a benchmark against Stockfish (`REPORT.md`). The page still described the Sep 24 engine.

- [x] Read the repo's README, `REPORT.md`, `package.json`, deploy workflow and the engine code for every claim. Ran its `npm test`: 53 tests pass.
- [x] Description: adds null-move pruning and the fixed-size table, clocks from 1-minute bullet to 15+10 rapid, premoves, typed SAN moves, and the rating (about 1600–1700 at one second a move, from 128 games against Stockfish 19 at four calibrated strengths). The teaching-mode numbers are unchanged and still match the README.
- [x] Facts: Engine is now "Alpha-beta with null-move pruning, in a Web Worker". Frontend became Strength, "About 1600–1700 on Stockfish 19's UCI_Elo scale"; React and Vite are still in the tags.
- [x] Languages from GitHub's API (the repo was attached this time): JavaScript 206,207, CSS 27,853, HTML 742 bytes, up from 92,035 / 23,350 / 742 with the tests and benchmark scripts.
- [x] How it works: perft now names its seven standard positions; Search adds null-move pruning (about +130 Elo in self-play); Ordering and caching names the 10 MB table that never grows and lasts the whole game; Teaching mode takes any FEN and mentions the 60-second stop.
- [x] Rules: "A move is always ready" now covers timed games (2 seconds, or a slice of the engine's clock: remaining/30 + 0.8 × increment, between 50 ms and 2 s, still checked every 2,048 nodes). "Teaching searches can't hang" gave way to "A failing test stops a deploy", since CI runs the 53 tests before building and deploying. The 60-second stop moved into the Teaching mode step.
- [x] Summary, name, slug, tags and the copy naming the projects didn't need to change.
- [x] Verify:
  - [x] Lint clean, `next build` passes (23 static pages and images), `tsc --noEmit` clean
  - [x] All 70 browser tests pass (with `PLAYWRIGHT_CHROMIUM_PATH`, since this machine's Chromium doesn't match Playwright 1.63)
  - [x] `/projects/chess-engine` checked in Chromium at 1440, 390 and 320px: nothing past the edge, no fact value overflows, the ring reads 235K bytes of code
- [x] Update STATUS.md, commit, push to `main`

## Done: serve the skill and contact icons from the site (on `main`)

The Skills and Contact icons loaded from jsDelivr (`@latest`) and nmap.org, so a change or outage there could break them.

- [x] Copy every icon into `public/skills` (20) and `public/contact` (5), taken from the npm packages rather than the CDN (this session's network blocks jsDelivr and nmap.org, but not npm or GitHub)
  - [x] Language and framework logos: devicon 2.17.0 (MIT), the same files the CDN served
  - [x] Wireshark, Metasploit, Bash and the contact icons: Simple Icons 16.32.0 (CC0)
  - [x] LinkedIn: Simple Icons removed it after 13.21.0, so `simple-icons@latest/icons/linkedin.svg` no longer exists and the live Contact page was most likely showing a broken image. It now uses the 13.21.0 file, which matches the other contact icons
  - [x] Nmap: not in either set. Taken from Nmap's own eye logo, the 256px image in `zenmap/install_scripts/windows/nmap-eye.ico` in the nmap/nmap repository, converted to PNG
- [x] Point `SkillsLogoGrid.tsx` and the Contact page at the local files, with a note on where each set came from
- [x] Remove the `images.remotePatterns` allowlist from `next.config.ts`; nothing loads from another site now
- [x] Delete the unused Next.js starter SVGs in `public/` (`file`, `globe`, `next`, `vercel`, `window`)
- [x] Tests: drop the placeholder for third-party images, and fail on any request to another site instead. Checked that the guard works: pointing the Gmail icon back at jsDelivr fails the `/contact` test with "request to another site"
- [x] Verify:
  - [x] Lint clean, `next build` passes, `tsc --noEmit` clean
  - [x] All 70 browser tests pass, now with the real icons loading
  - [x] `/skills` and `/contact` in Chromium at 1280px: every icon loads (no failed requests, no broken images), screenshots checked
- [x] Update CLAUDE.md and STATUS.md, commit, push to `main`

## Done: a page for each project, and CI with browser tests (on `main`)

- [x] Each project gets its own page at `/projects/<slug>` (`src/app/projects/[slug]/`)
  - [x] Built ahead of time from `PROJECTS` (`generateStaticParams`); any other slug is a 404 (`dynamicParams = false`)
  - [x] Header: `~/projects/<slug>` (the `~/projects` part links back), the project name as the title, the summary as the lede, and the GitHub and live demo buttons. The body is the case study as before, moved into `ProjectCaseStudy.tsx`, with headings one level up (the page's h1 is the project name)
  - [x] "Next project" link at the bottom, wrapping from the last project to the first
  - [x] Own title, description and canonical URL. Own share images at `/projects/<slug>/opengraph-image` and `/twitter-image`: project name, year and three tags on the site card's frame. `pageMetadata()` takes an `imagePath` for this, because the page's metadata images win over the image files in this Next version
  - [x] Added to the sitemap
- [x] `/projects` is now a list of cards (year, four tags, name, summary, "Read the case study"), each linking to its page. Each card keeps `id=<slug>`, so old `/projects#slug` links still land on the right card
- [x] Links updated: the home page's featured project and the Experience role now go to the project page
- [x] Nav: Projects stays marked (and `aria-current="true"`) on project pages. The page wipe shows the project's name when a link passes `wipeLabel`, and otherwise its section's label
- [x] Playwright suite (`tests/site.spec.ts`, `npm run test:e2e`, 70 tests)
  - [x] Every page and project page at 320, 360, 390, 768 and 1440px, plus 390px with reduced motion: nothing past the right edge, no heading wider than its box, no console errors
  - [x] Titles differ on every page; project pages have their own share tags and preview images (both return a PNG); an unknown project is a 404; the sitemap lists every project
  - [x] Clicking a card, the next-project link and the Experience link each land on the right project page; an old `/projects#bic-rec` link shows that card
  - [x] Third-party images (jsDelivr and nmap.org icons) get a placeholder, so the tests don't depend on those CDNs. This session's network blocks both hosts, which is how this came up
- [x] GitHub Actions (`.github/workflows/ci.yml`): `npm ci`, lint, build, type check, install Chromium, browser tests; uploads traces when a test fails. Runs on pushes to `main`, pull requests and by hand
- [x] Fixed a bug the tests found: at 320px the "Next page" card's title ("EXPERIENCE" on About) ran 21px past the screen. Below 360px it now sizes at `11cqw`. Page header titles also switch to `12cqw` below 360px, so a long project name like "BLOCKCHAIN" fits
- [x] Verify:
  - [x] Lint clean, `next build` passes (23 static pages and images), `tsc --noEmit` clean
  - [x] All 70 browser tests pass locally
  - [x] Screenshots checked: `/projects` at 1440 and 390px, a project page at 1440 and 390px, the next-project card, the About next-page card at 320px, and all three preview images
  - [x] First GitHub Actions run on `main` (`7b36109`) passed: lint, build, type check and all 70 browser tests, in about 4 minutes
- [x] Update CLAUDE.md, README and STATUS.md, commit, push to `main`

## Done: add the chess engine to Projects, and write CLAUDE.md (on `main`)

Live at https://foai-chess-engine.web.app, code at https://github.com/SaIdEeVaN/FOAI-Project.

- [x] Gather facts from the repo: README, `PRD.md`, `status.md`, `package.json`, deploy workflow, and the engine code for each claim on the page (2s budget checked every 2,048 nodes, Web Worker, 60s teaching-mode limit)
- [x] Add a `chess-engine` entry to `src/app/lib/projects.ts`, first in the list
  - [x] Named "Chess Engine", not the Firebase project name `foai-chess-engine`
  - [x] Tags: JavaScript, React, Vite, Web Workers, GitHub Actions, Firebase Hosting
  - [x] Four facts: Year, Role, Engine, Frontend. Role was first "Course"; Sai confirmed it was a solo build, so it is now "Role: Sole developer" like the club website. The course is still named in the description.
  - [x] Languages from GitHub: JavaScript 92,035, CSS 23,350, HTML 742 bytes. The API was blocked at first because the repo wasn't attached to the session, so they were counted from the repo instead. Once it was attached, GitHub's API returned the same three numbers, and `languagesSource` now says "from GitHub" like the other projects.
  - [x] "How it works", five steps: move generation → evaluation → search → ordering and caching → teaching mode
  - [x] "Rules the code enforces", three rules, each checked in the code: search runs in a Web Worker; a move is always ready within the 2s budget; teaching-mode searches stop at 60s
- [x] Update the copy that names the projects: the Projects blurb in `src/app/lib/pages.ts` and the `/projects` metadata description
- [x] Replace the one-line `CLAUDE.md` with a real one. It still imports `AGENTS.md`, and adds: push directly to `main`, commands and checks, where things live, how to add a project, and design conventions.
- [x] Verify:
  - [x] Lint clean, `tsc --noEmit` clean, `next build` passes (14 static pages)
  - [x] Headless Chromium at 320, 360, 390, 768 and 1440px, plus 390px with reduced motion, on `/projects` and `/`. Nothing runs past the viewport. Case studies are in order (chess-engine, bic-rec, voicepath). The ring is 242px at 320, 282px at 360 and 300px from 390 up, with 3 languages, 5 steps and 3 rules. The home page features Chess Engine. No console errors or warnings.
  - [x] Screenshots checked at 360 and 1440px, plus the home page feature
  - [ ] Not checked from this session: the live chess site itself (the egress proxy blocks `*.web.app`)
- [x] Update STATUS.md, commit, push to `main`

## Done: fix the 360px overflow on Projects (on `main`)

At 360px wide, the "Code by language" box (300px ring plus padding) is 346px in a 328px column, so both case studies are clipped about 18px on the right. 390px and wider are fine.

- [x] Find how the Bklit ring chart sizes itself. With a fixed `size` it's rigid. Without one, it measures its parent (visx `ParentSize`) and scales rings and center together, capped at 1:1.
- [x] Make the ring shrink to fit narrow columns without changing it at 390px and up. `LanguageRing` drops `size={300}`; `.languages__chart` is `width: 300px; max-width: 100%; aspect-ratio: 1`; the narrow-screen grid column is `minmax(0, 1fr)` so the chart can't force it wider.
- [x] First check: 360px fixed. Both boxes are 328px in a 328px column, the ring is 282px, hover works, and there are no console errors. 390px and up are unchanged (ring 300×300).
- [x] 320px still overflowed, and the cause was the club title rather than the ring: "BLOCKCHAIN" is 306px at the title's 44px minimum, in a 288px column. Below 360px, the title now sizes at `12cqw` with no minimum (34.56px at 320px). Nothing changes at 360px and up.
- [x] At 320px, "TYPESCRIPT" ran into its percentage in VoicePath's legend (about 125px of text in a 116px column). Below 360px, legend names are now 15px.
- [x] Verify:
  - [x] Lint clean, `tsc --noEmit` clean, `next build` passes
  - [x] Headless Chrome at 320, 360, 390, 768 and 1440px, plus 360px with motion on. Nothing runs past the viewport at any width. Rings are 242px at 320, 282px at 360 and 300px from 390 up. No legend name or title overflows. Hovering a legend row still switches the center label. No console errors.
  - [x] Screenshots checked at 320, 360 and 1440px
- [x] Update STATUS.md, commit, push to `main`

## Done: rename the club project, link the role, push (on `main`)

- [x] Rename the project to "Blockchain Innovation Club, REC". The summary no longer repeats the club name, the "Club" fact became "Role: Sole developer", and the Projects blurb now reads "The Blockchain Innovation Club website and VoicePath."
- [x] Link the Technology Executive role on Experience to the case study. The row now has a "See the club website I built →" button that goes to `/projects#bic-rec`.
- [x] Fix the page wipe for links with a `#hash`. It used to wait for its 6s timeout and then scroll to the top. Now it shows the right page name, detects arrival by path, and scrolls to the anchor.
- [x] Check that the jump lands with the title visible. `.project` got a `scroll-margin-top`, so the title sits 33px below the nav on desktop and 17px below it on phones.
- [x] Verify:
  - [x] Lint clean, `tsc --noEmit` clean, `next build` passes
  - [x] Headless Chrome: the title's widest word ("Blockchain") fits at 1440, 1280, 1024, 768, 390 and 360px, wrapping to 3 lines
  - [x] The link lands on `/projects#bic-rec` with motion on (the wipe reads "Projects") and with reduced motion, at 1440px and 390px, with no console errors
- [x] Update STATUS.md, commit, push to `main`

## Done: add the BIC-REC club website to Projects (`82f5540`)

Live at https://bicrec.web.app, code at https://github.com/SaIdEeVaN/BIC-REC_Site.

- [x] Gather facts from the repo and live site. README, `package.json`, deploy workflow and GitHub languages all read. Findings are below.
- [x] Confirm with Sai: built it solo, year 2026, list it above VoicePath. (Name later changed to "Blockchain Innovation Club, REC", and the Experience link was added; see above.)
- [x] Add a `bic-rec` entry to `src/app/lib/projects.ts`
  - [x] Name, year, summary and description (official site of the Blockchain Innovation Club, REC: events, team, gallery, projects, resources, join, contact)
  - [x] Tags: React, Vite, Tailwind CSS, React Router, Motion, Playwright, Firebase Hosting
  - [x] `repoUrl` and `liveUrl`
  - [x] Four facts: Year, Club (now Role), Frontend, Hosting
  - [x] Languages from GitHub: JavaScript 159,339, CSS 11,223, HTML 6,993 bytes. `languagesSource` note updated.
  - [x] "How it works", five steps (the pipeline grid has five columns): design system → motion kit → share previews → Playwright tests → GitHub Actions + Firebase deploy
  - [x] "Rules the code enforces", three rules (the grid has three columns), each backed by the repo: no sideways scroll at 360/390/1280px; every route has its own title and share tags; reduced motion renders the final state. "Nothing fades or blurs" was dropped because it's a design convention, not something the code checks.
- [x] Check the layout. `LanguageRing` looks right with three languages. A new `.project + .project` rule (3px top rule plus spacing) separates the two case studies.
- [x] Project order: club website above VoicePath
- [x] Update the copy that names only VoicePath: the `/projects` metadata description and the Projects blurb in `src/app/lib/pages.ts`
- [x] Verify lint, types, build, and the page in Chrome at 1440px and 390px (console errors, overflow, reduced motion)
  - [x] `node_modules` was missing; reinstalled with `npm ci`
  - [x] Lint clean, `tsc --noEmit` clean, `next build` passes (14 static pages)
  - [x] Browser check in headless Chrome over DevTools, since the Chrome extension wasn't connected. Ran at 1440px, 390px, and 390px with reduced motion. No horizontal overflow and no console errors or warnings. The ring and legend show 3 languages, with 5 steps and 3 rules, and the separator appears only on the second case study. Screenshots of each section checked.
- [x] Update "Where things stand" and commit to `main`
- [x] Push to `main` (together with the rename and role link)

Repo facts: React 18.3, Vite 8, Tailwind 3.4, React Router 7, Motion 13.2, Playwright 1.63, ESLint 10. `npm run build` also writes an HTML file for each route with its own share tags. GitHub Actions deploys to the Firebase project `bicrec` on every push to `main`. The site has 14 pages and follows its own neo-brutalist `DESIGN_SYSTEM.md`.

## Done: UI animations from Motion, Bklit UI and Kokonut UI (on `main`)

- [x] Research what each library offers and pick animations that suit the design
- [x] Create STATUS.md
- [x] Install Motion and set up the shadcn registry (components.json, `cn` utility) — motion 13.3, Bklit gauge + ring charts in `src/components/charts`, Kokonut text in `src/components/kokonutui`
- [x] Motion: scroll progress bar, sliding current-page marker in the nav, animated mobile menu
- [x] Kokonut UI: Swoosh Text on page titles
- [x] Kokonut UI: Dynamic Text greeting (Hello / வணக்கம் / नमस्ते) in the hero
- [x] Bklit UI: gauges for CGPA 8.71 and 92.2% on Education
- [x] Bklit UI: VoicePath code-by-language ring chart on Projects
- [x] Verify lint, types, build and browser behavior — all pass; checked in Chrome at 1440px and 390px (no console errors or overflow, reduced motion respected).
- [x] Commit and push to `main`

Picked because they fit the neo-brutalist look or show real data. Bklit UI is a charts library, so it's only used where there are real numbers.

## Done

- [x] Neo-brutalist redesign — `d344b57`
- [x] Separate pages and Projects page (VoicePath) — `3ebc787`
- [x] Technology Executive role added to Experience

## Decisions

- Load the portfolio fonts from the checkout with `next/font/local` so builds can run without access to Google Fonts.

- Old single-page anchors (`/#about`) now open the home page.
- Tech Team Member end date set to Jun 2026 so it doesn't overlap the Technology Executive role.
- Registry components live in `src/components` (Bklit charts, Kokonut text); site code stays in `src/app`. Kokonut components were restyled to the palette tokens.
- Two React Compiler lint rules (`set-state-in-effect`, `refs`) are turned off for `src/components/charts/**` only, because the vendored Bklit chart code trips them by design.
- Chart animations play when the chart scrolls into view and are skipped for OS reduced motion. Restrained motion turns off Motion's transform and layout animations site-wide.
- Keep the featured project first on `/projects`, followed by the remaining case studies in reverse chronological order.
- A case study's "Rules the code enforces" lists only rules the project's build or tests actually check.
- `PageLink` accepts `/page#id` links: the page wipe runs as usual, then scrolls to that id instead of the top.
- Each project has its own page at `/projects/<slug>`; `/projects` is the list. Old `/projects#slug` links still work.
- Icons are copied into `public/` instead of loaded from a CDN, and the browser tests fail on any request to another site. (This replaced an earlier approach, where the tests served a placeholder for third-party images.)
- CI runs after each push to `main` rather than gating it, since work goes straight to `main`.
- Work is committed and pushed straight to `main`, with no feature branches or pull requests (written into `CLAUDE.md`).
- A project's display name is a readable title, not its repo or hosting slug ("Chess Engine", not "foai-chess-engine").
- The "Code by language" ring sizes to its box (at most 300px) rather than a fixed 300px, so it shrinks on narrow phones. Below 360px, case study titles and legend names also shrink; at 360px and up nothing changes.
- A case study follows its project's repo. When the project changes, the case study is updated from the repo (its README, report and code), not from memory.
- Every project page has the same sections. Nothing that only one project has (a lines-of-code breakdown was tried for the chess engine and removed).
- When GitHub's language API can't be reached, languages are counted from the repo by extension the way GitHub does, after checking that count against an earlier GitHub figure where there is one (SecretSentinel had none). SQL files only count as PLpgSQL where GitHub counted them; plain SQL is data and left out.
- A project name in a display title goes through `ProjectName`, which lets a joined-up name break between its words. Plain names everywhere else.
- A published package gets a "View on PyPI" button (`pypiUrl`), not the "Open live demo" one.
- A skill lists only projects whose repo shows it in use. Skills with no project stay on the page, with no project line.
