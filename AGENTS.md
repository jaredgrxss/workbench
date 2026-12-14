# AGENTS.md — workbench (Jared Gross)

Static Astro + Canvas 2D + MDX/KaTeX portfolio for **Jared Gross** (`jaredgrxss.com`, `github.com/jaredgrxss`, `linkedin.com/in/jaredgrxss`, `jaredblogs.substack.com`).

## Commands

- `npm run dev` — local dev server (`http://localhost:4321`)
- `npm run check` — Astro + TypeScript diagnostics
- `npm run build` — production static build to `dist/`
- `npm run preview` — preview built `dist/`

## Where real content lives

1. **Profile, projects, experience, certifications, stats, other builds:** `src/data/jared.ts`
2. **GitHub contribution calendar (last 12 months + yearly totals):** `src/data/contributions.json` (from GitHub GraphQL, verified Dec 14, 2026)
3. **Published Substack archive (`jaredblogs.substack.com`):** `src/data/writing.ts`
4. **Self-hosted interactive MDX + KaTeX essays:** `src/content/writing/*.mdx` (schema in `src/content.config.ts`)
5. **Components & interactive exhibits:**
   - Hero with live isometric request-lifecycle schematic: `src/components/Hero.astro` + `src/scripts/stack-scene.ts`
   - Profile, stats & GitHub contribution heatmap: `src/components/ProfileSection.astro` + `src/components/ContributionGraph.astro`
   - Selected work wrapper: `src/components/WorkSection.astro`
     - Atom strategy simulator (mean reversion / SMA crossover): `src/components/AtomExhibit.astro`
     - Mockfish 64-bit bitboard & α-β prune lab: `src/components/MockfishExhibit.astro`
     - Torrential 64-piece swarm & Orion CLI tabs: `src/components/SwarmAndOrion.astro`
     - Searchable "Also on the bench" index: `src/components/OtherBuilds.astro`
   - Experience ledger: `src/components/ExperienceSection.astro`
   - Writing: `src/components/WritingSection.astro`, `src/pages/writing/index.astro`, `src/pages/writing/[slug].astro`
   - Contact footer (cobalt): `src/components/Footer.astro`
   - `⌘K` Command Palette: `src/components/CommandPalette.astro`
   - Shared client behaviors (clock, reveal, counters, copy, menu, magnetic): `src/scripts/delight.ts`

## Design System (`src/styles/global.css`)

- **Identity:** Drafting-paper editorial — warm paper (`--paper: #efebe1`), ink (`--ink: #14130f`), electric ultramarine (`--cobalt: #2438ff`), signal orange (`--orange: #ff4d1f`), dark exhibit panels (`--dark: #12110e`), hairline rules, print-offset shadows, and a subtle multiply paper grain.
- **Fonts (self-hosted `@fontsource`):** `Archivo Variable` (expanded black display type), `Instrument Serif` (editorial headlines & italic accents), `Instrument Sans Variable` (body/UI), `IBM Plex Mono` (labels, telemetry, code).
- Always keep real, verified data from Jared's GitHub/resume/Substack — keep title as `Software Engineer` (no level numbers).
