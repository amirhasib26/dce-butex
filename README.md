# Department of Dyes and Chemical Engineering (DCE), BUTEX — Independent Academic Portal

A modern, bilingual (English / বাংলা), multi-page academic, research, laboratory, and interactive textile-chemistry web portal built for the **Department of Dyes and Chemical Engineering (DCE), Bangladesh University of Textiles (BUTEX)**, Dhaka, Bangladesh.

> **Important Attribution Notice:** This is an **independent academic / student-developed initiative** compiled from publicly available BUTEX sources (`butex.edu.bd/ddce/`, `newsite.butex.edu.bd/academics/academic_details/10`, `butex.edu.bd/butex-a-short-history/`) and authoritative scientific resources (IARC Monograph No. 99, ZDHC, OEKO-TEX, IFC). It is **not** an officially authorized BUTEX website unless formally adopted.

## Live Website (GitHub Pages)

`https://amirhasib26.github.io/dce-butex/`

Every push to `main` automatically builds the static export via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) and deploys to GitHub Pages.

A scheduled workflow ([`.github/workflows/sync-verified-sources.yml`](.github/workflows/sync-verified-sources.yml)) runs every **Sunday at 04:00 UTC (10:00 AM BST)** via [`scripts/sync-sources.mjs`](scripts/sync-sources.mjs) to check allowlisted official sources (`butex.edu.bd`, `oeko-tex.com`) and update `src/data/verified-feed.json`, automatically triggering a fresh GitHub Pages deployment when new verified items appear.

## Key Features

- **Editorial Design System**: Deep charcoal green (`#172A31`), dark teal (`#29464A`), warm ivory (`#F4F1E9`), light grey (`#D9E0D8`), copper accent (`#C77A46`), refined serif/sans/mono/Bengali typography.
- **Full Multi-Page Architecture**: Home, About DCE, Academics, Research & Innovation (with individual DOI detail pages), Laboratories (Synthesis, Analytical, Testing, Application), Knowledge Centre (7 categories + article pages + glossary), Industry & Sustainability, Students & Community, News & Notices, Gallery, Contact, and Editorial CMS Studio (`/admin`).
- **Interactive Chemistry & Engineering Tools**:
  - Textile Wet-Processing Flowchart (`Desizing → Scouring → Bleaching → Mercerization → Dyeing → Printing → Finishing`)
  - Dye Classification Explorer & Fibre–Dye Compatibility Matrix
  - Live CIELAB `L*a*b*` & `ΔE*ab` colour difference visualizer
  - Validated Molarity, Dilution (`C₁V₁ = C₂V₂`), and Lab Dye-Bath (`% owf`) calculators
  - Photon energy (`E = hc/λ`), temperature, and pressure converters
- **Bilingual & Searchable**: English/Bangla UI toggle and `⌘K` / `Ctrl+K` live global search.
- **Editorial Transparency**: Clearly flags unverified fields (such as the `160` vs. `165` credit variance across two official BUTEX pages) and uses clearly captioned illustrative material studies instead of fake institutional photos.

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
# Native Next.js build (Vercel)
npm run build

# Static export build to ./out (Netlify / Cloudflare Pages)
npm run build:static

# GitHub Pages subpath static export
STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/dce-butex npm run build
```

Output is generated in `./out`.
