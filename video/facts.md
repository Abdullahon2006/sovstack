# SovStack Launch Video Facts

Every string, number, command, and UI label that appears in the launch video is grounded in the repository below. Nothing appears on screen that is not verified in this file.

## Identity & Tagline
- Project name: `SovStack` (`package.json:2`, `README.md:1`, `src/components/Navbar.tsx:76`)
- Short description: `Open-source digital sovereignty stack builder` (`README.md:3`, `package.json:4`)
- Hero heading in app: `Your Privacy Wins, in One Card` (`src/components/SovereigntyHeader.tsx:22`)
- Hero subtitle in app: `Pick the services you're replacing, choose your alternatives, and export your stack.` (`src/components/SovereigntyHeader.tsx:25`)
- License: `MIT License` (`LICENSE:1`, `src/App.tsx:235`, `README.md:77`)

## Verified Catalog & Feature Numbers
- Categories: `24 categories` (`src/data/catalog.ts`, verified by `scripts/verify-catalog.mjs:69` and node AST/regex count = 24)
- Services evaluated: `216 services` — `86 mainstream apps` and `130 privacy alternatives` (`src/data/catalog.ts`, counted directly from source)
- Corporate profiles / dossiers: `10 profiles` (`src/data/dossiers.ts`: Google (Alphabet), Meta (Facebook), Microsoft, Apple, Amazon, ByteDance, OpenAI, Adobe, Commercial Data Brokers, Other Monoliths)
- Built-in presets: `5 presets` (`src/data/presets.ts`: The De-Google Blueprint, The Anti-Meta Shield, The Homelab Sovereign, Maximum Privacy & E2EE, Everyday Practical Privacy)
- Card export themes: `5 themes` (`src/components/ExportModal.tsx:27-33`: Dark Charcoal, Clean White, Titanium Slate, Terminal Green, Emerald Forest)
- Card export ratios: `1:1`, `16:9`, `4:5` (`src/components/ExportModal.tsx:35-39`; canvas resolutions `1600x1600`, `1920x1080`, `1600x2000` in `src/lib/cardRenderer.ts:446-454`)
- Sovereignty score: `0–100%` normalized meter (`src/store/packStore.ts:318-358`, `src/components/pages/FaqPage.tsx:13`)
- Zero tracking: `Zero telemetry · Zero cookies · Local Canvas PNG` (`index.html:91`, `src/components/pages/PrivacyPage.tsx:10,21`, `src/components/ExportModal.tsx:232`)
- Stateless sharing: URL hash `#pack=...` (`src/store/packStore.ts:368`, `src/components/pages/PrivacyPage.tsx:30`)

## Verified App Examples Shown Live
- Preset: `The De-Google Blueprint` (`src/data/presets.ts:6`): switches 16 of 24 categories (Gmail → Proton Mail & SimpleLogin, Google Search → Brave Search & DuckDuckGo, Chrome → Firefox & LibreWolf, Android → GrapheneOS, etc.)
- Big Tech Profiles: `Google (Alphabet)` (`NASDAQ: GOOGL`), `Meta (Facebook)` (`NASDAQ: META`), `Microsoft` (`NASDAQ: MSFT`), etc. (`src/data/dossiers.ts`)
- Card Export Studio: local HTML5 Canvas PNG export (`src/components/ExportModal.tsx`, `src/lib/cardRenderer.ts`)

## Verified Commands & URLs
- Live app URL: `abdullahon2006.github.io/sovstack` (`README.md:4`, `index.html:27`, `public/og-image.svg:63`)
- GitHub repo URL: `github.com/Abdullahon2006/sovstack` (`git remote -v`, `README.md:36`)
- AI agent setup file URL: `https://abdullahon2006.github.io/sovstack/llms.txt` (`public/llms.txt`, `README.md:29`)
- AI agent prompt: `Read https://abdullahon2006.github.io/sovstack/llms.txt and set up SovStack.` (`README.md:27-31`, `public/llms.txt`)
- Local dev commands: `pnpm install && pnpm dev` (`package.json:6`, `README.md:35-38`)
- Catalog check: `pnpm test:catalog` (`package.json:10`, `scripts/verify-catalog.mjs`)

## Visual Identity (from repo)
- Dark background: `#09090b` / `#090a0f` (`index.html:107`, `src/lib/cardRenderer.ts:63`, `public/og-image.svg:13`)
- Card surface: `#12141c` / `#0f1117`, border `#27272a` (`src/lib/cardRenderer.ts:64`, `public/og-image.svg:17`)
- Primary emerald accent: `#10B981` / `#22c55e` / `#34D399` (`public/favicon.svg`, `public/og-image.svg`)
- Fonts: `Inter` sans, `JetBrains Mono` mono (`src/index.css:6-7`)

## Facts Explicitly Omitted (Not in Repo)
- No GitHub star count, download count, or user count (not stated in repo).
- No speed/performance benchmarks (not in repo).
