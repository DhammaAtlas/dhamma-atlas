#!/usr/bin/env node
/**
 * Sync verified public release stats for the DhammaAtlas portal.
 * Reads Tipiṭaka INGESTION_QUEUE.json, Jātaka QUALITY_METRICS.json,
 * and Buddhist Historical Atlas manifest.json from local sibling checkouts
 * (when --local is passed) or GitHub raw URLs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const useLocal = process.argv.includes('--local');

const TIPITAKA_URL =
  'https://raw.githubusercontent.com/DhammaAtlas/tipitaka-knowledge-graph/main/docs/INGESTION_QUEUE.json';
const TIPITAKA_README_URL =
  'https://raw.githubusercontent.com/DhammaAtlas/tipitaka-knowledge-graph/main/README.md';
const JATAKA_URL =
  'https://raw.githubusercontent.com/DhammaAtlas/jataka-knowledge-graph/main/docs/QUALITY_METRICS.json';
const HISTORICAL_MANIFEST_URL =
  'https://raw.githubusercontent.com/DhammaAtlas/buddhist-historical-atlas/main/data/manifest.json';

async function readJson(localRel, remoteUrl) {
  if (useLocal) {
    const abs = path.resolve(root, localRel);
    if (fs.existsSync(abs)) {
      return JSON.parse(fs.readFileSync(abs, 'utf8'));
    }
  }
  const res = await fetch(remoteUrl);
  if (!res.ok) throw new Error(`Failed to fetch ${remoteUrl}: HTTP ${res.status}`);
  return res.json();
}

async function readText(localRel, remoteUrl) {
  if (useLocal) {
    const abs = path.resolve(root, localRel);
    if (fs.existsSync(abs)) {
      return fs.readFileSync(abs, 'utf8');
    }
  }
  const res = await fetch(remoteUrl);
  if (!res.ok) throw new Error(`Failed to fetch ${remoteUrl}: HTTP ${res.status}`);
  return res.text();
}

function highestNumberField(obj, key) {
  let max = null;
  for (const val of Object.values(obj)) {
    if (val && typeof val === 'object' && Number.isInteger(val[key])) {
      if (max === null || val[key] > max) max = val[key];
    }
  }
  return max;
}

async function main() {
  const [queue, tipReadme, jatakaMetrics, histManifest] = await Promise.all([
    readJson('../tipitaka-knowledge-graph/docs/INGESTION_QUEUE.json', TIPITAKA_URL),
    readText('../tipitaka-knowledge-graph/README.md', TIPITAKA_README_URL),
    readJson('../jataka-knowledge-graph/docs/QUALITY_METRICS.json', JATAKA_URL),
    readJson('../buddhist-historical-atlas/data/manifest.json', HISTORICAL_MANIFEST_URL),
  ]);

  const rel = queue.latest_release ?? {};
  const cand = queue.current_candidate ?? {};
  const tipSiteMatch = tipReadme.match(/\*\*Latest verified live release:\*\*\s*Site v(\d+)/i);
  const tipitakaRelease = tipSiteMatch ? `v${tipSiteMatch[1]}` : 'verified';

  const jatakaSiteNum = highestNumberField(jatakaMetrics, 'site_version');
  const jatakaRelease = jatakaSiteNum ? `v${jatakaSiteNum}` : 'verified';
  const fba = jatakaMetrics.full_book_audit ?? {};

  const canonicalConcepts = rel.canonical_lexical_targets ?? cand.canonical_entities ?? 214;
  const historicalPlaces = histManifest.counts?.total_places ?? 24;
  const historicalStops = histManifest.counts?.total_route_stops ?? 7;

  const stats = {
    schema_version: 2,
    tipitaka: {
      release: tipitakaRelease,
      canonical_books: rel.canonical_books ?? cand.canonical_books ?? 13,
      physical_shards: rel.physical_shards ?? cand.physical_collections ?? 98,
      exact_receipts: rel.exact_receipts ?? cand.exact_receipts ?? 16159,
      verified_edges: rel.verified_edges ?? cand.verified_edges ?? 29619,
      semantic_claims: rel.semantic_claims ?? cand.semantic_claim_receipts ?? 1189,
      cross_text_hubs: rel.cross_text_hubs ?? cand.cross_text_hubs ?? 198,
      canonical_concepts: canonicalConcepts,
      completed_at: rel.completed_at ?? null,
    },
    jataka: {
      release: jatakaRelease,
      catalogue_titles: 550,
      verified_stories: jatakaMetrics.source_verified_pilot_stories ?? 30,
      complete_english_readers: fba.full_english_edition ?? 16,
      modern_sinhala_drafts: fba.modern_sinhala_draft_complete ?? 15,
    },
    historical_atlas: {
      release: `v${histManifest.package_version ?? '0.2.0'}`,
      total_places: historicalPlaces,
      transmission_stops: historicalStops,
    },
  };

  const outPath = path.join(root, 'stats.json');
  const nextJson = JSON.stringify(stats, null, 2) + '\n';
  const prevJson = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';

  if (nextJson === prevJson) {
    console.log('stats.json is already up to date.');
    return;
  }

  fs.writeFileSync(outPath, nextJson, 'utf8');
  console.log('Updated stats.json:', JSON.stringify(stats));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
