# workbench

Personal portfolio and technical workbench for **Jared Gross** ([jaredgrxss.com](https://jaredgrxss.com)).

Built with **Astro** (100% static output) in an editorial drafting-paper style — warm paper, ink, ultramarine, and signal orange. The page ships a live Canvas 2D isometric request-lifecycle schematic in the hero, a real GitHub contribution heatmap, interactive exhibits for **Atom** (strategy simulator), **Mockfish** (64-bit bitboard lab), **Torrential** (BitTorrent swarm bitfield), and **Orion** (CLI), a searchable workbench index, an experience ledger, a Substack archive, a `⌘K` command palette, and self-hosted **MDX + KaTeX** lab notes.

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

## Production deployment (`jaredgrxss.com`)

Pushes to `main` (or manual `workflow_dispatch`) run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Checks types (`npm run check`) and builds static assets into `dist/`.
2. Streams `dist/` over SSH into `/var/www/jaredgrxss.com/releases/<release>`, atomically swaps `/var/www/jaredgrxss.com/current`, and retains the last 5 releases for instant rollback.

### GitHub `production` environment secrets

Configure these in **Settings → Environments → `production`**:

| Name | Required | Description |
| --- | --- | --- |
| `VPS_HOST` | Yes | Droplet IP or hostname |
| `VPS_USER` | Yes | SSH user (e.g. `root` or `deploy`) |
| `VPS_SSH_KEY` | Yes | Private SSH key authorized on the box |
| `VPS_PORT` | No | SSH port (defaults to `22`) |
| `VPS_HOST_KEY` | No | Optional pinned SSH host key line (falls back to `ssh-keyscan`) |

Optional environment variable: `VPS_DEPLOY_PATH` (defaults to `/var/www/jaredgrxss.com`).

### Caddy on the VPS

Point DNS `A` records for `jaredgrxss.com` and `www.jaredgrxss.com` at your droplet IP, include [`deploy/Caddyfile`](deploy/Caddyfile) in `/etc/caddy/Caddyfile`, and reload Caddy (`sudo systemctl reload caddy`). Pure static hosting uses ~15 MB RAM and ~0% CPU alongside co-located workloads.
