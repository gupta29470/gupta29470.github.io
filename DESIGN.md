# DESIGN.md — Aakash Gupta portfolio

A dossier: one home page and three case-study pages. The reader is a recruiter, a founder, or a technical
peer; the page has to answer "can this person do the work?" before it answers
"what is this person like?".

Structure: **Hero → 01 Systems → 02 Capabilities → 03 Experience → 04 Contact.**
The hero leads with a thesis and three AI proof points. Project sheets carry the
same order every time: outcome, context, the decision, the flow, evidence, demo,
limits, stack.

Routes: `/` and `/systems/<slug>/` for each of the three systems (static export,
`generateStaticParams`). The home bottom sheet is the quick view; the case-study
page is the canonical, shareable URL with its own metadata and `public/og/<slug>.png`
card. Both render the same `CaseStudyContent`.

## Two themes, one layout

The theme is a set of CSS custom properties on `<html data-theme="...">`. There is
one component tree and one content source. The visible masthead switch stores
`portfolio-theme` in `localStorage`; an inline script in `layout.tsx` sets the
attribute before first paint.

| Role | Dossier (default) | Specimen |
|---|---|---|
| Canvas `--color-paper` | `#F6F7F3` | `#EFE7D5` |
| Deeper surface `--color-paper-deep` | `#ECEFE8` | `#E5DBC4` |
| Body ink `--color-ink` | `#10213B` | `#1C3A2C` |
| Heading / rule ink `--color-brand` | `#173B93` | `#1C3A2C` |
| Accent-text `--color-signal` | `#3D5C00` | `#5B21B6` |
| Loud accent `--color-accent` | `#C8FF2F` | `#7C3AED` |
| Text on accent `--color-on-accent` | `#132100` | `#FFFFFF` |
| Muted `--color-cool` | `#57697A` | `#5B6B58` |
| Hairline `--color-rule` | `#CBD5D1` | `#BDC9B3` |
| Plate fill | `#FDFEFB` | `#FBF5E6` |
| Plate wash | `#EEF1E9` | `#F1E7D1` |
| Plate rule | `#9AA8A4` | `#A6B29F` |

The 60/30/10 idea is a hierarchy, not a pixel quota: paper is the ground, ink is the
structure, the accent is the attention. The accent is a fill, never small text. Use
`--color-signal` when an accent needs to be readable text, hover or a focus ring.
One accent per theme. Never add a second loud colour.

| Display | Dossier | Specimen |
|---|---|---|
| Family | Archivo 900 | Instrument Serif 400 |
| Casing | uppercase | as written |
| Leading / tracking | 0.86 / -0.03em | 0.94 / -0.015em |
| Tag radius | 0 | 999px |
| Card radius | 0 | 0.45rem |
| Extra | flat rules | graph-paper grid, centred hero, double section rule |

## Type

- **Display:** `.display` — the name, footer mark, metric values.
- **Section titles:** `.section-title` — always uppercase in both themes.
- **Reading:** Source Serif 4. Intro 17–19px; project context 18–20px.
- **Meta:** IBM Plex Mono, 10px, uppercase, `letter-spacing: 0.14em`.
- **Stack index:** Source Serif 4 15px, one row per group, hairline rules.

Fonts are loaded through `next/font/google` in `src/app/layout.tsx`:
Archivo (400–900), Source Serif 4 (400/600), IBM Plex Mono (400/500/600),
Instrument Serif (400, Specimen display only).

## Layout and spacing

- Content max width: `1600px`, centred; outer padding `1rem` / `2rem` from `md`.
- Sections: `py-12 md:py-16`, separated by a 1px ink border.
- Hero: `pt-8 pb-10 md:pt-12 md:pb-14`.
- 12-column grid at `lg`; proof cards 1 → 3 columns from `md`.
- Rules do the structural work. No drop shadows, no decorative cards, no gradients
  except the Specimen graph-paper grid.

## Components and their rules

- **`.accent-tag`** — the one loud mark: role, proof label, small labels. Fill only.
- **`.metric-card`** — plate fill, 1px ink border, card radius, 1.25rem padding.
- **`.section-head`** — section number in `[01]` mono + title; bottom rule. Specimen
  uses a 3px double rule.
- **`.hero-actions`** — one primary CTA (filled Email me), one bordered secondary
  (Résumé), one small tertiary link (PDF). Do not make three equal buttons.
- **Theme switch** — visible `Dossier | Specimen` group in the masthead. Persist in
  `localStorage`; honour the stored value on first paint.
- **Mobile nav** — below `sm`, section links move into a Menu panel; the masthead
  keeps the brand, theme switch and menu.
- **Project sheet** — bottom sheet with vertical scroll; same section order for
  every project; the architecture plate gets the full sheet width.
- **Plates** — read `--color-plate*`, `--color-ink`, `--color-signal`; do not hard
  code a fill that is not a token.

## Motion

- State changes: `300ms` with the `--ease-opslag` curve. The sheet uses a 260ms
  translate/fade keyframe.
- **Reveal** — `components/reveal.tsx`: IntersectionObserver triggers a small
  fade/translate per section once. Adapted from React Bits' AnimatedContent, kept
  dependency-free with the Web Animations API.
- **CountUp** — `components/count-up.tsx`: the three hero metrics count once on
  first view. Final value is the server-rendered text, so no-JS and reduced-motion
  readers see the real number.
- **Plate draw** — `plates.tsx` measures every `.ln` and `.lnr` connector when the
  plate enters view and draws it with WAAPI (620ms, staggered). Reduced motion
  leaves the diagram fully drawn from the start.
- `prefers-reduced-motion: reduce` disables transitions globally, plus the two
  components check `matchMedia` themselves. No scroll-jacking, no pinning, no 3D,
  no cursor effects.
- Motion must support the idea of a precise instrument: brief, mechanical, once.

## Accessibility

- Focus ring: 2px `--color-signal`, 3px offset.
- Accent is a fill with `--color-on-accent` text; readable accent text uses
  `--color-signal`.
- Theme switch buttons set `aria-pressed`; the mobile menu sets `aria-expanded`
  and closes on Escape, outside click and link selection.
- Each project dialog has `role="dialog"`, `aria-modal`, a label; Escape closes it.
- Motion is never the only carrier of meaning.

## Voice and content rules

- No em dash in rendered copy.
- The phone number is deliberately absent.
- Every number needs its qualifier: value + what was measured + against what.
- Do not claim a tool unless it appears in the work: the skills list is the
  resume's, the project `tech` lists are the evidence. Current unverified terms
  to avoid: MCP, Kotlin, SwiftUI, CI/CD (see the audit).
- Project sheets must carry a real limit, not only positives.
- Headings stay plain: Systems, Capabilities, Experience, Contact.

## Files

- `src/app/globals.css` — both token sets and the component classes above.
- `src/app/page.tsx` — hero, proof cards, section order.
- `src/components/masthead.tsx`, `mobile-nav.tsx`, `theme-toggle.tsx` — navigation.
- `src/components/work-index.tsx` — project index and sheet template.
- `src/components/plates.tsx` and the three `*-architecture.tsx` drawings.
- `src/content/work.ts` — every word, number, outcome, decision, evidence, limit.
