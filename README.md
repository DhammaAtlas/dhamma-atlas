# DhammaAtlas Portal

**Unified public landing portal for the DhammaAtlas ecosystem of citation-first Buddhist knowledge explorers.**

- **Live Portal (Firebase Hosting):** https://dhamma-atlas-nibbana.web.app/
- **Live Portal (GitHub Pages):** https://dhammaatlas.github.io/dhamma-atlas/
- **GitHub Organization:** https://github.com/DhammaAtlas

## What's included

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `portal.js` | Zero-dependency, bilingual (English / සිංහල), Day/Night public landing portal with lazy-loaded Universal Search across Tipiṭaka concepts and Jātaka stories, linking all public explorers and the read-only MCP endpoint. |
| `stats.json`, `search-index.json`, `scripts/` | Automatically synced verified release counts and compact 753-entry quote-free universal search index refreshed daily via `.github/workflows/sync-stats.yml`. |
| `legacy-reader/index.html` | Preserved verbatim archive of the original December 2026 single-file Sinhala book reader and 82-concept rotatable map, kept accessible at `/legacy-reader/`. |
| `firebase.json`, `.firebaserc` | Multi-site Firebase Hosting config targeting `dhamma-atlas-nibbana.web.app`. |

## Public Explorers Linked

- **[Tipiṭaka Cosmos](https://dhamma-atlas-tipitaka.web.app/)** ([`tipitaka-knowledge-graph`](https://github.com/DhammaAtlas/tipitaka-knowledge-graph)) — Buddha Jayanthi Tipiṭaka 3D/2D knowledge graph, bilingual receipts, and read-only MCP server.
- **[Jātaka Cosmos](https://dhamma-atlas-jataka.web.app/)** ([`jataka-knowledge-graph`](https://github.com/DhammaAtlas/jataka-knowledge-graph)) — Sinhala-first 550-title Jātaka catalogue, Puskola manuscript reader, and Saṃsāra Thread explorer.
- **[Tipiṭaka Release Assets](https://github.com/DhammaAtlas/tipitaka-release-assets)** — Versioned, quote-free, SHA-256-verified public graph datasets.

## Preview & sync locally

No build step or external dependencies are required:

```sh
node scripts/sync-stats.mjs --local
python -m http.server 4173
```

Open `http://127.0.0.1:4173/` (or `http://127.0.0.1:4173/?lang=si` for Sinhala).
