# AGENTS.md — workbench (Jared Gross)

Static Astro + Canvas 2D + MDX/KaTeX portfolio for **Jared Gross** (`jaredgrxss.com`, `github.com/jaredgrxss`, `linkedin.com/in/jaredgrxss`, `jaredblogs.substack.com`).

## Commands

- `npm run dev` — local dev server (`http://localhost:4321`)
- `npm run check` — Astro + TypeScript diagnostics
- `npm run build` — production static build to `dist/`
- `npm run preview` — preview built `dist/`

## Where real content lives

1. **Profile, production metrics, experience, certifications, toolkit, more builds:** `src/data/jared.ts`
2. **GitHub contribution calendar (2023–2026 daily counts + totals):** `src/data/contributions.json` (GitHub GraphQL, verified Dec 15, 2026). Includes private-repository contributions as aggregates only — never expose private repo details beyond approved portfolio copy.
3. **Published Substack archive (13 essays):** `src/data/writing.ts`
4. **Atlas interactive demo scenarios:** `src/data/atlas-demo.ts` (sample content — not real customers).
5. **Self-hosted interactive MDX + KaTeX notes:** `src/content/writing/*.mdx` (schema in `src/content.config.ts`).

## Components & interactive exhibits

- **Cover / hero:** `Hero.astro` + inline Canvas 2D script — a fine-line "contribution horizon" from real weekly GitHub totals (2023–2026), drawn in ink/pine/copper on paper. Hover/tap reveals a week; plays once on load and respects reduced motion.
- **Chapters:**
  - `WorkSection.astro` → `AtlasCaseStudy.astro` (interactive sample call inside a paper app window on a deep-green plate) and `MetricsCaseStudy.astro` (interactive Week/Month/Year dashboard mockup on a stone plate), plus an "Also built" ledger.
  - `SystemsSection.astro` (dark plate) → `MockfishStudy.astro` (paper-inset chess bitboard lab + Elo line chart), `OrionStudy.astro` (filterable SVG dependency graph + audit output), `TorrentialStudy.astro` (64-piece live bitfield).
  - `ExperienceSection.astro` — production metrics ledger, role history, toolkit, certifications, education.
  - `ActivitySection.astro` — four-year pine-scale contribution heatmap, year ledger (selectable), hover/tap readout.
  - `WritingSection.astro` — two interactive notes with custom inline diagrams + curated Substack list.
  - `SiteFooter.astro` — deep pine contact chapter with copy-email.
- **Chrome & pages:** `SiteHeader.astro` (sticky header that switches light/dark over sections, scroll spy, mobile sheet), `SectionIntro.astro`, `src/pages/writing/index.astro`, `src/pages/writing/[slug].astro`, `QueueDemo.astro` (embedded in the Little's Law note), `src/scripts/site.ts`, `src/scripts/clipboard.ts`, `src/layouts/BaseLayout.astro`.
- **Assets:** `public/og.png` (1200×630 cover), `public/favicon.svg`.

## Design system (`src/styles/global.css`)

- **Identity:** restrained editorial monograph — paper (`--paper: #f3f0e8`), ink (`--ink: #151611`), deep pine (`--pine: #1e4639`), sage (`--sage: #a9bbae`), copper (`--copper: #b9653b`), near-black green plates (`--dark: #101713`). No neon, no multi-color chapter blocks, no pill-tag/mono-label noise.
- **Fonts (self-hosted `@fontsource`):** `Newsreader Variable` (display serif + italic accents), `Instrument Sans Variable` (body/UI), `IBM Plex Mono` (code/uint64 readout only). Archivo and Instrument Serif were removed.
- **Surfaces:** default tokens on paper; `.surface-dark` for the Systems chapter and footer (flips `--fg`, `--rule`, `--accent`, etc.). Header uses `data-surface="dark"` + scroll position to switch themes.
- **Rhythm:** hairlines, generous whitespace, 2–5px corners on plates/windows, serif numerals, italic serif captions/role lines, minimal uppercase sans eyebrows.
- **Motion:** quiet reveals, one-time hero draw, subtle hovers; reduced motion handled globally and in each interactive script.

## Content rules

- Always keep real, verified data from Jared's GitHub / résumé / Substack. Keep title as **Software Engineer** (no level numbers).
- Leave out the trading projects (Atom / Euler / backtest) and Aurora. Flagships are **Atlas** and **Metrics**; systems studies are **Mockfish**, **Orion**, **Torrential**.
- Atlas is pre-launch: no fabricated customers, testimonials, or performance claims. Metrics is public on GitHub; link the repo, not an unverified live domain. Ratings/metrics must match `src/data/jared.ts` and the verified sources.
- Keep GitHub interactions read-only; contribution metrics come from the user's own profile data.
