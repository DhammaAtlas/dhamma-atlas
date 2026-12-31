# DhammaAtlas Portal

**Unified public landing portal for the DhammaAtlas ecosystem of citation-first Buddhist knowledge explorers — part of [LankaAtlas.org](https://lankaatlas.org/).**

- **Live Portal:** https://dhamma.lankaatlas.org/
- **Quote & Passage Verifier:** https://dhamma.lankaatlas.org/verify/
- **LankaAtlas Main Portal:** https://lankaatlas.org/
- **Public Read-Only MCP Endpoint (No API Key):** https://mcp.lankaatlas.org/api/mcp
- **GitHub Organization:** https://github.com/DhammaAtlas

## What's Included

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `portal.js` | Zero-dependency, bilingual (English / සිංහල), Day/Night public landing portal with lazy-loaded Universal Search across Tipiṭaka concepts, Jātaka stories, and historical places, linking all public explorers and the read-only MCP endpoint. |
| `verify/` | Line-by-line Quote & Passage Verifier checking pasted passages against curated misattributed/paraphrased quotes and canonical concepts. |
| `stats.json`, `search-index.json`, `scripts/` | Automatically synced verified release counts and compact quote-free universal search index refreshed daily via `.github/workflows/sync-stats.yml`. |
| `legacy-reader/index.html` | Preserved verbatim archive of the original December 2026 single-file Sinhala book reader and 82-concept rotatable map, kept accessible at `/legacy-reader/`. |
| `firebase.json`, `.firebaserc` | Hosting configuration serving `dhamma.lankaatlas.org`. |

## Public Explorers Linked

- **[LankaAtlas Main Portal](https://lankaatlas.org/)** ([`LankaAtlas/lankaatlas-portal`](https://github.com/LankaAtlas/lankaatlas-portal)) — Unified Sri Lankan digital humanities gateway and AI discovery hub.
- **[Tipiṭaka Cosmos](https://tipitaka.lankaatlas.org/)** ([`tipitaka-knowledge-graph`](https://github.com/DhammaAtlas/tipitaka-knowledge-graph)) — Buddha Jayanthi Tipiṭaka 3D/2D knowledge graph, bilingual receipts, and read-only MCP server.
- **[Jātaka Cosmos](https://jataka.lankaatlas.org/)** ([`jataka-knowledge-graph`](https://github.com/DhammaAtlas/jataka-knowledge-graph)) — Sinhala-first 550-title Jātaka catalogue, Puskola manuscript reader, and Saṃsāra Thread explorer.
- **[Buddhist Historical Atlas](https://history.lankaatlas.org/)** ([`buddhist-historical-atlas`](https://github.com/DhammaAtlas/buddhist-historical-atlas)) — Evidence-tiered gazetteer of classical South & Southeast Asian Buddhist sites and Councils transmission overlay.
- **[Dhamma Research MCP](https://mcp.lankaatlas.org/api/mcp)** ([`dhamma-research-mcp`](https://github.com/DhammaAtlas/dhamma-research-mcp)) — Public read-only Streamable HTTP & stdio MCP gateway across all pillars.
- **[Tipiṭaka Release Assets](https://github.com/DhammaAtlas/tipitaka-release-assets)** — Versioned, quote-free, SHA-256-verified public graph datasets.

## Machine-Readable & AI Access

- **Subdomain Discovery:** [`https://dhamma.lankaatlas.org/llms.txt`](https://dhamma.lankaatlas.org/llms.txt) · [`https://dhamma.lankaatlas.org/sitemap.xml`](https://dhamma.lankaatlas.org/sitemap.xml)
- **Ecosystem Discovery:** [`https://lankaatlas.org/llms.txt`](https://lankaatlas.org/llms.txt) · [`https://lankaatlas.org/llms-full.txt`](https://lankaatlas.org/llms-full.txt) · [`https://lankaatlas.org/ecosystem.json`](https://lankaatlas.org/ecosystem.json)
- **Public Read-Only MCP Endpoint:** `https://mcp.lankaatlas.org/api/mcp` ([Health](https://mcp.lankaatlas.org/healthz))
- **Structured Endpoints:** [`/search-index.json`](https://dhamma.lankaatlas.org/search-index.json) · [`/verify/misattributions.json`](https://dhamma.lankaatlas.org/verify/misattributions.json)

## Preview & Sync Locally

No build step or external dependencies are required:

```sh
node scripts/sync-stats.mjs --local
python -m http.server 4173
```

Open `http://127.0.0.1:4173/` (or `http://127.0.0.1:4173/?lang=si` for Sinhala).
