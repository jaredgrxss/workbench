# AGENTS.md — workbench (Jared Gross)

Static Astro + WebGL2 + GSAP + MDX/KaTeX portfolio for **Jared Gross** (`jaredgrxss.com`, `github.com/jaredgrxss`, `linkedin.com/in/jaredgrxss`, `jaredblogs.substack.com`).

## Commands

- `npm run dev` — local dev server (`http://localhost:4321`)
- `npm run check` — Astro + TypeScript diagnostics
- `npm run build` — production static build to `dist/`
- `npm run preview` — preview built `dist/`

## Where real content lives

1. **Profile, roles, KPIs, GitHub yearly counts, experience accordions, other builds:** `src/data/jared.ts`
2. **Published Substack archive (`jaredblogs.substack.com`):** `src/data/writing.ts`
3. **Self-hosted interactive MDX + KaTeX essays:** `src/content/writing/*.mdx` (schema in `src/content.config.ts`)
4. **Interactive Showcase Widgets:**
   - Hero WebGL2 Bayer-dithered raymarched shader + live RK2 orbital particle launcher: `src/scripts/atom-shader.ts` + `src/components/AtomHero.astro`
   - About warm-stone monochrome dithered trefoil plate + career timeline: `src/components/AboutSection.astro`
   - Production KPIs, proportional GitHub bar chart & accordions: `src/components/EngineeringSection.astro`
   - Mockfish 64-bit chess bitboard & α-β pruning lab: `src/components/MockfishWidget.astro`
   - Atom Ornstein-Uhlenbeck mean-reversion simulator: `src/components/AtomWidget.astro`
   - Torrential 64-piece swarm & Orion CLI tabs: `src/components/TorrentialOrionRow.astro`
   - `⌘K` Command Palette: `src/components/CommandPalette.astro`

## Design System (`src/styles/global.css`)

- **Identity:** Restrained warm-stone monochrome (`--bg: #141413`, `--surface: #1b1b19`, `--ink: #f2efe9`, `--ink-2: #a4a199`) with surgical Anthropic-inspired dusty clay (`--accent: #cc6d4d`) reserved strictly for <5% visual accents.
- **Fonts (self-hosted `@fontsource`):** `Fraunces Variable` (`opsz 144, SOFT 12, WONK 1` optical display serif), `IBM Plex Sans` (readable body copy), `IBM Plex Mono` (code, `uint64` masks, telemetry, CLI blocks).
- Always keep real, verified data from Jared's GitHub/resume/Substack — keep title as `Software Engineer` (no level numbers).
