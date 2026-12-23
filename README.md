# SovStack

Build, score, and export a personal privacy stack — replace Big Tech services with open-source, end-to-end encrypted, and self-hosted alternatives directly in your browser.

**Live app:** [abdullahon2006.github.io/sovstack](https://abdullahon2006.github.io/sovstack/)

[![Deploy to GitHub Pages](https://img.shields.io/github/actions/workflow/status/Abdullahon2006/sovstack/deploy.yml?branch=main&label=deploy)](https://github.com/Abdullahon2006/sovstack/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](./LICENSE)

![SovStack demo showing preset stack selection, sovereignty score meter, Big Tech surveillance dossiers, and local PNG card export](docs/demo.gif)

## Why SovStack

Static privacy lists tell you what exists, but leave you to map your own footprint, trace which parent company owns which app, and summarize what you switched. SovStack turns that into an interactive workflow that runs entirely client-side:

- **Mapped catalog:** 24 categories and 216 evaluated services (86 mainstream apps and 130 privacy alternatives) across mail, search, browsers, mobile/desktop OS, messaging, cloud storage, photos, passwords, 2FA, notes, AI assistants, maps, VPNs, DNS, keyboards, social, video, office, app stores, smart home, analytics, payments, and remote desktop.
- **Weighted sovereignty score:** Real-time 0–100% score awarding 10 base points per switched category plus bonus points for `Zero-Knowledge` (+3), `E2EE` (+2), `FOSS` (+2), and `Self-Hostable` (+2) properties.
- **Corporate context:** 10 vendor dossiers detailing revenue models, surveillance scope, and documented regulatory actions for Google (Alphabet), Meta (Facebook), Microsoft, Apple, Amazon, ByteDance, OpenAI, Adobe, Commercial Data Brokers, and Other Monoliths.
- **Local card export & stateless sharing:** Renders PNG stack cards on HTML5 Canvas in your browser and encodes shareable links directly in the URL hash (`#pack=...`).

**What SovStack does not do:** No user accounts, no backend database, no cloud sync, and no sponsored or affiliate listings. If you need hosted cross-device sync, use a self-hosted bookmark or notes tool instead.

## Quick Start

Use the live app at [abdullahon2006.github.io/sovstack](https://abdullahon2006.github.io/sovstack/), or run it locally.

**Set up with an AI agent** (copy into Claude Code, Codex, Cursor, or any coding agent — reads [`public/llms.txt`](./public/llms.txt)):

```text
Read https://abdullahon2006.github.io/sovstack/llms.txt and set up SovStack locally for me.
```

**Or install manually** — requires Node.js `^20.19.0` or `>=22.12.0` (Vite 8; CI builds on Node 22) and `pnpm` 12+ (`npm` or `yarn` also work):

```bash
git clone https://github.com/Abdullahon2006/sovstack.git
cd sovstack
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm test:catalog   # verify catalog categories, vendors, and core alternatives
pnpm typecheck      # run TypeScript type checks
pnpm build          # typecheck and emit static production bundle to dist/
pnpm preview        # preview the production build locally
```

## Screenshots

**Stack Builder & Digital Sovereignty Score** — Start from scratch, add custom tools not in the catalog, or load one of 5 built-in presets (*The De-Google Blueprint*, *The Anti-Meta Shield*, *The Homelab Sovereign*, *Maximum Privacy & E2EE*, *Everyday Practical Privacy*).

![SovStack main stack builder loaded with The De-Google Blueprint preset showing 16 of 24 categories switched, a 71% Sovereign progress meter, and replacements for Mail, Search, and Browser](docs/screenshots/builder-populated.png)

**Big Tech Surveillance Dossiers** — Inspect parent-company revenue models, data collection scope, documented regulatory fines, and every cataloged consumer app operated by each vendor.

![SovStack Big Tech Profiles view showing the Google Alphabet corporate dossier with Revenue Model, Surveillance Scope, Regulatory Penalties and Fines, and 21 tracked Google applications](docs/screenshots/dossiers.png)

**Card Export Studio** — Customize your card title and handle across 5 themes (*Dark Charcoal*, *Clean White*, *Titanium Slate*, *Terminal Green*, *Emerald Forest*) and 3 aspect ratios (`1:1` 1600×1600, `16:9` 1920×1080, `4:5` 1600×2000), then copy or download the PNG locally.

![SovStack Export Privacy Card studio modal showing title, handle, theme and aspect ratio controls alongside a live 16:9 HTML5 Canvas preview card](docs/screenshots/export-studio.png)

**Privacy Tools Directory** — Search all 130 listed alternatives by tool name, category, or replaced service, inspect trust badges, and add tools directly to your stack.

![SovStack Privacy Tools directory showing searchable cards for Proton Mail, Tuta Mail, mailbox.org, Posteo, SimpleLogin, and Addy.io with E2EE, Zero-Knowledge, FOSS, and Self-Hostable badges](docs/screenshots/alternatives-directory.png)

## Zero-Tracking Architecture

- **Static client-side app:** React 19, Vite 8, and Tailwind CSS 4 with no backend server.
- **Zero telemetry or external trackers:** No analytics scripts, no tracking pixels, and no external font CDNs (`index.html` and `src/` make zero third-party runtime requests).
- **Local persistence only:** Selections, custom tools, and dark/light mode stay in browser `localStorage` (`sovstack_pack_v1`, `sovstack_custom_alts_v1`, `sovstack_color_mode_v1`) with no cookies.
- **Stateless links:** Sharing base64-encodes your selections into the URL fragment (`#pack=...`), which browsers never transmit in HTTP requests.

## Project Status

Actively maintained open-source web application deployed automatically from `main` to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Catalog entries, corporate dossiers, and vector icons are updated through issues and pull requests.

## Contributing

To add or update a service, edit [`src/data/catalog.ts`](src/data/catalog.ts) (and optionally add a vector icon in [`src/lib/iconSvgs.ts`](src/lib/iconSvgs.ts)), then run validation before opening a pull request:

```bash
pnpm test:catalog && pnpm typecheck
```

## License

MIT License — see [LICENSE](./LICENSE).
