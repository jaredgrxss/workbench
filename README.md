# workbench

Personal portfolio and technical workbench for **Jared Gross** ([jaredgrxss.com](https://jaredgrxss.com)).

Built with **Astro** (100% static output) as a quiet editorial monograph — paper, ink, deep pine, and a single copper accent. Type is set in **Newsreader** and **Instrument Sans**.

## Local development

```bash
npm install
npm run dev
```

## Check & build

```bash
npm run check
npm run build
```

## What's here

- Hero cover with a live Canvas 2D **contribution horizon** drawn from real GitHub data (1,703 contributions since 2023, grouped by week).
- **Selected work:** Atlas (interactive sample call inside a realistic app window) and Metrics (working dashboard mockup with Week / Month / Year switching), plus a compact index of earlier builds.
- **Systems:** Mockfish (interactive bitboard attack-mask lab and Elo chart), Orion (filterable dependency graph and sample audit output), Torrential (live 64-piece bitfield simulation).
- **Experience:** production metrics ledger, AppFolio and Realtor.com roles, toolkit, certifications, and education.
- **Activity:** four-year contribution heatmap with selectable years and day-level inspection.
- **Writing:** two self-hosted interactive MDX + KaTeX notes with custom diagrams, plus a Substack archive; full index at `/writing`.
- **Contact:** deep pine footer with copy-email and profiles.
- Dynamic OG image (`public/og.png`), favicon, RSS feed.

## Content map

- `src/data/jared.ts` — profile, production metrics, experience, toolkit, certifications, side builds.
- `src/data/contributions.json` — GitHub contribution calendar (2023–2026, pulled Dec 15, 2026 via GitHub GraphQL). Includes private-repository contributions as aggregates only.
- `src/data/atlas-demo.ts` — sample Atlas call scenarios (illustrative sample content, not customers).
- `src/data/writing.ts` — published Substack archive.
- `src/content/writing/*.mdx` — self-hosted interactive essays.
- `src/components/` — cover, case studies, systems studies, chapters, footer, header.
- `src/scripts/site.ts` — header surface + scroll spy, mobile menu, clock, reveals, copy email.
- `src/styles/global.css` — design tokens, shared primitives, MDX prose styles.

## Production deployment (`jaredgrxss.com`)

Pushes to `main` (or manual `workflow_dispatch`) run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Checks types (`npm run check`) and builds static assets into `dist/`.
2. Streams `dist/` over SSH into `/var/www/jaredgrxss.com/releases/<release>`, atomically swaps `/var/www/jaredgrxss.com/current`, and retains the last 5 releases for instant rollback.

### GitHub `production` environment secrets

Configure these in **Settings → Environments → `production`**:

| Name | Required | Description |
| --- | --- | --- |
| `VPS_HOST` | Yes | Droplet IP or hostname |
| `VPS_USER` | Yes | SSH user (e.g., `root` or `deploy`) |
| `VPS_SSH_KEY` | Yes | Private SSH key authorized on the box |
| `VPS_PORT` | No | SSH port (defaults to `22`) |
| `VPS_HOST_KEY` | No | Optional pinned SSH host key line (falls back to `ssh-keyscan`) |

Optional environment variable: `VPS_DEPLOY_PATH` (defaults to `/var/www/jaredgrxss.com`).

### Caddy on the VPS

Point DNS `A` records for `jaredgrxss.com` and `www.jaredgrxss.com` at your droplet IP, include [`deploy/Caddyfile`](deploy/Caddyfile) in `/etc/caddy/Caddyfile`, and reload Caddy (`sudo systemctl reload caddy`). Pure static hosting uses ~15 MB RAM and ~0% CPU alongside co-located workloads.
