# Aakash Gupta — portfolio

An applied-AI portfolio, built as an engineering dossier rather than a landing page. Work is
numbered like issues of a publication: a register you can scan, and a spread you can read.
The same content renders in two switchable themes, Dossier and Specimen.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run typecheck
npm run lint
```

## The resume

Both resume files are committed in `public/resume/`:

- `Aakash_Gupta_Resume_AI.html` — the source
- `Aakash_Gupta_Resume_AI.pdf` — the locally rendered A4 upload

The local copies in `~/Downloads/Professional/resume/` are the source of truth for an upload: copy
both into `public/resume/` and deploy. GitHub Pages serves them at
`https://gupta29470.github.io/resume/Aakash_Gupta_Resume_AI.{html,pdf}` — byte-for-byte what was
committed. The deploy workflow no longer regenerates the PDF in CI; the uploaded local PDF is
canonical.

If the HTML changes, rebuild the PDF locally and commit both files together:

```bash
npm run resume:pdf      # scripts/html-to-pdf.sh public/resume/Aakash_Gupta_Resume_AI.html
```

To bring the published copy into the local `~/Downloads/Professional/resume` folder:

```bash
./scripts/sync-resume.sh          # pulls from gupta29470.github.io
BASE=... DEST=... ./scripts/sync-resume.sh   # override either end
```

It reports a sha for each file and warns if the published HTML no longer matches
`public/resume/`, which means the deploy is behind.

## Deployment

Published to GitHub Pages at **https://gupta29470.github.io/** as a personal project, so the
remote uses the personal SSH host alias, not the default company one:

```bash
git remote -v
# origin  git@github.com-personal:gupta29470/gupta29470.github.io.git
```

`npm run build` produces a static export in `out/` (Next's `output: "export"`, images
unoptimized, trailing slashes). `.github/workflows/deploy-pages.yml` runs the typecheck and the
build on every push to `main`, then publishes `out/` through GitHub Pages.

The repository holds the **source**; Pages must be set to source **"GitHub Actions"** in
Settings → Pages. If it is ever switched to "Deploy from a branch", the site becomes the
repository file listing rather than the portfolio — only `out/` should ever be served.

There is no `CNAME` file. Adding a custom domain means adding it to `public/` and updating
`metadataBase` in `src/app/layout.tsx`.

## The two themes

The site is one layout with two token sets, switched from the visible control in the masthead.
The choice is stored in `localStorage` as `portfolio-theme`; an inline script in
`src/app/layout.tsx` sets `data-theme` before first paint so a reload in Specimen does not
flash Dossier.

- **Dossier** (default): 60% snow `#F6F7F3`, 30% cobalt `#173B93` / ink `#10213B`, 10% acid
  lime `#C8FF2F`. Archivo display, Source Serif 4 reading, IBM Plex Mono metadata. Flat rules,
  square corners.
- **Specimen**: 60% beige `#EFE7D5`, 30% forest `#1C3A2C`, 10% electric purple `#7C3AED`.
  Instrument Serif display, graph-paper grid, centred hero, rounded tags and cards, double
  rules.

Tokens live in `src/app/globals.css`; the switch is `src/components/theme-toggle.tsx`. The
plates read the same tokens (`--color-plate*`, `--color-ink`, `--color-signal`), so a theme
change re-colours all three diagrams without touching their geometry.

The working design rules — tokens, type, spacing, components, motion, accessibility — are in
[`DESIGN.md`](./DESIGN.md). Read that before changing a token or adding a component.

The register is still print-derived: numbered entries, context / approach / outcome, a
colophon on every project, hairline rules and a 12-column grid. The accent is only ever used
for the one thing that matters on a given surface: a hovered index number, an interrupted
voice turn, a full stop.

## Where the content lives

`src/content/work.ts` is the only place text and figures are written. It carries its own
provenance rules at the top, and a "deliberately not claimed" list at the bottom:

- Every number was read out of the repository or the resume, not remembered.
- **The phone number is deliberately absent**, although it is on the resume file.
- **The two native iOS projects are deliberately absent**, by request.
- Three claims from the AI resume are **left off rather than softened**, because they do not
  survive checking against `codewalk-prod`: the MCP server and its 39 tools (no MCP module
  exists in `codewalk-platform/app/modules/`), "15+ languages" (`parsing/parser.py` registers
  14), and "7 providers" (`llm_gateway/providers.py` lists 13).

Anyone adding a project should add it there; the sections render from the data and hold no
copy of their own.

## Crawlers

`src/app/sitemap.ts` and `src/app/robots.ts` generate `sitemap.xml` and `robots.txt` at build time.
The home page and the three `/systems/<slug>/` case-study pages are listed; the resume files are
downloads, not pages, and are deliberately absent.
`lastModified` is the build time, which for a static export is the honest answer.

## The plates

`src/components/plates.tsx` holds three SVG schematics, one per project. They are diagrams of
real system components and real data paths, not fabricated screenshots.

- **Codewalk** is `codewalk-architecture.tsx`, the platform architecture drawn for the repo
  (frontend, edge, API routes, four flows, shared state). It was converted from a standalone
  HTML file so the fonts and tokens come from the site, the CSS is scoped under `.cw-arch`, and
  it renders in the document instead of in an iframe.
- **Local LLM Studio** is `local-llm-studio-architecture.tsx`: the browser UI, the FastAPI
  admission gate and model lock, the Base and Finetuned request paths, the six-tool agent
  loop, the MLX inference core, the state on disk, and the training and evaluation loop.
  Facts come from `local_llm_studio/studio`: the real modules, the six tool names and the
  defaults in `studio_server.py` and `agent.py`.
- **VoiceFlow** is `voiceflow-architecture.tsx`: the call path from the caller's phone through
  Twilio Media Streams into the four pipeline stages, with the barge-in path in the accent
  colour. The project
  ships its own `architecture.html`, but that file is a dark zinc-and-indigo Tailwind page that
  fights this site's paper register, so the system was redrawn here rather than copied. Facts
  come from that file and the repo README.

All three diagrams are dense, so they get `WideFrame` and the sheet scrolls them sideways rather
than shrinking them to a smudge. Plates that need that frame are excluded from the hover
preview by `hasThumbnail`: a dense drawing in a 19rem box is a grey smudge and says nothing.

**The pan surface has to reach the sheet's edges.** The sheet pads its content, and a wide plate
rendered inside that padding can only pan within the padded column, which clips the first
characters of every left-hand label. So the sheet is a padded block, then the plate, then the
padding resumes: the plate sits between two padded blocks rather than inside one. Each drawing
then carries its own gutter (`width: 1304px; padding: 0 32px` on `.cw-arch-pad` / `.lsa-arch-pad` /
`.vf-arch-pad`)
so the scroll runs edge to edge while the content still breathes at both ends. Measured: 1px gap
at each edge on desktop, which is the sheet border, and 0 on mobile.

## Structure

```
src/
├── app/
│   ├── layout.tsx        fonts, metadata, JSON-LD, pre-paint theme script
│   ├── page.tsx          all sections, in order
│   ├── systems/[slug]/   static case-study pages (generateStaticParams)
│   └── globals.css       the two theme token sets, .display, press grain, sheet keyframes
├── components/
│   ├── masthead.tsx      sticky nav + IST clock
│   ├── mobile-nav.tsx    small-screen section menu
│   ├── theme-toggle.tsx  visible Dossier / Specimen switch
│   ├── reveal.tsx        one-time in-view reveal (React Bits pattern, no extra dependency)
│   ├── count-up.tsx      proof-point count once on first view
│   ├── case-study.tsx    shared case-study body (sheet + page)
│   ├── site-footer.tsx   shared footer
│   ├── work-index.tsx    the register and the bottom sheet
│   ├── video-embed.tsx   click-to-play demo, loaded on demand
│   ├── plates.tsx        three schematic diagrams
│   ├── experience.tsx    work experience, behind <details>
│   ├── capacities.tsx    what I can take on, with the proof beside it
│   └── ist-clock.tsx     client clock, filled on mount
└── content/work.ts       every word and figure on the site
public/resume/            the AI resume, served as-is
public/og/                home + per-project 1200x630 OG cards
```

## Notes for whoever works on this next

- Each project has a canonical static page at `/systems/<slug>/`, generated from `work.ts`
  with `generateStaticParams()`. The bottom sheet is the quick view; both it and the page
  render `CaseStudyContent`, so the copy lives in one place. Each page has its own title,
  description, canonical URL and OG image; the home index row links to it with `Case study ↗`.
- Motion is deliberately small: `reveal.tsx` lifts a section once when it enters view, and
  `count-up.tsx` counts a proof point once. Both are dependency-free (`IntersectionObserver` +
  WAAPI / `requestAnimationFrame`) and both call `matchMedia('(prefers-reduced-motion: reduce)')`
  themselves. Keep new motion at that scale: no scroll-jacking, pinning, 3D or cursor effects.
- The architecture plates draw their connector lines once when the plate enters view
  (`plates.tsx` measures each path and animates it with WAAPI). Link to the X profile is
  `profile.x` in `content/work.ts`.
- Below `sm`, the desktop section links are hidden. They live in `mobile-nav.tsx`, opened from
  the masthead `Menu` button; it closes on Escape, an outside pointer and after a link is chosen.
- The hero has one primary CTA (filled **Email me**), one bordered secondary (Résumé) and one
  text link (PDF). The contact section repeats the same hierarchy. Do not add a second filled
  button.
- A project opens as a **bottom sheet with vertical scroll**. An earlier version was a
  five-panel horizontal spread, which read badly on a phone and hid the fact that a project
  had more than one panel. The sheet is remounted per project (via `key`), which is what resets
  its scroll position to the top without a reset effect.
- Each project carries a `focus` list, shown as tags under the title: Codewalk is multi-agent
  review, RAG-based chat and indexing; VoiceFlow is real-time voice and streaming. It is the
  first thing a reader sees, so they know what the project is before the context paragraph.
- No copy mentions dismissed findings, by request. The feature is real (`/codewalk dismiss`,
  per-batch verdicts, `previous_findings` fed to the next run), so this is a product call about
  what to advertise, not a correction. If it goes back in, restore it in `content/work.ts` only.
- A project sheet is Context, The decision I'd defend, How it flows, Evidence, Demo, Limits,
  Tech stack and tools. Every project carries an `outcome` (shown in the index row and under the
  sheet title), plus a `decision`, `evidence` and `limits`. The limits are not decoration: they
  are what makes the claims beside them credible.
- The page order is hero → 01 Systems → 02 Capabilities → 03 Experience → 04 Contact. There is
  no separate Resume section: the resume is a primary link in the hero, beside the email CTA.
  The hero leads with three AI proof points; the 131 ms production result lives in Experience
  instead. The four capabilities are each one sentence with their proof beside them, and the
  "How I evaluate" note plus the Stack index sit under them.
- Each project row carries a Demo chip beside the row, and the row itself is a button. The row
  opens the sheet at the cover; the chip opens the same sheet already scrolled to the video. The
  sheet is keyed on `slug` plus the target, so choosing the chip on a project whose sheet was
  already open still lands on the demo.
- The demo player is a facade until clicked. Rendering the YouTube iframe immediately loads
  YouTube's player and cookies on every page view, which the colophon says we do not do. Clicking
  swaps in `youtube-nocookie.com` with autoplay.
- The register line is `item.summary`, written by hand. It was briefly derived by splitting
  `context` on its first full stop, which is the kind of parsing that breaks on the first edit.
- The capabilities section is four statements, not a keyword list. An earlier version was four
  rows of comma-separated nouns, which failed for a specific reason: a list answers "what does he
  know", while the reader is asking "what would I hand him in week one". Every statement now
  carries the project that proves it, and a statement with no proof does not belong in the list.
- Outcome notes can carry an `href`; when they do they render as links. The product URL was
  plain text in an outcome note for a while, which is exactly the kind of thing nobody notices
  until a reader cannot click it.
- Rows that open say so. The archive rows used to end in a bare `+` and nobody could tell they
  were interactive, so `experience.tsx` carries a labelled Expand control that flips to
  Collapse with `group-open:`.
- All registers switch to their multi-column layout at `lg`, not `md`. Between 768px and
  1024px the columns are too narrow for the display type, and headings run over body text.
  This was measured at 14 widths, not guessed.
- Prose tracks are `minmax(0,1fr)` with `min-w-0` on the item. A grid item's default automatic
  minimum size will happily widen the whole page instead of wrapping a long summary.
- One Tailwind v4 trap is worth knowing: `lg:inline` is emitted *after* `hidden`, so
  `hidden lg:inline` on the same element applies at every width. Put the breakpoint on the
  parent, or use a class whose utility is emitted after (as the index row does with
  `lg:hidden`).
- No em dash appears in any rendered string. The owner reads them as machine-written. The rule
  is not enforced by a test, so it is on you.
