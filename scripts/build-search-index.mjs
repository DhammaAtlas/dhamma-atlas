#!/usr/bin/env node
/**
 * Builds a compact, quote-free universal search index (search-index.json)
 * covering all 203 canonical Tipiṭaka concepts and all 550 Jātaka catalogue slots
 * (including the 30 verified stories).
 *
 * Uses public GitHub raw URLs by default, or local sibling checkouts with --local.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const USE_LOCAL = process.argv.includes('--local');

const WIRE_ALPHABET = [
  ...Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).filter(
    (c) => c !== '"' && c !== '\\' && c !== '~'
  ),
  ...Array.from({ length: 36 }, (_, i) => String.fromCharCode(0x100 + i)),
];
const WIRE_INDEX = new Map(WIRE_ALPHABET.map((c, i) => [c, i]));

function restoreSinhala(value) {
  if (typeof value !== 'string' || !value.startsWith('~')) return value;
  if (value.startsWith('~~')) return value.slice(1);
  if (!value.startsWith('~:')) throw new Error('Invalid packed Sinhala string');
  const chars = Array.from(value.slice(2));
  let out = '';
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === '~') out += chars[++i];
    else if (WIRE_INDEX.has(c)) out += String.fromCharCode(0x0d80 + WIRE_INDEX.get(c));
    else out += c;
  }
  return out;
}

function decodeCoreCanonicalConcepts(rawCore) {
  let core = rawCore;
  if (Object.hasOwn(core, 'node_column_encoding')) {
    const [tails, [ids, types, en]] = core.nodes;
    core = {
      ...core,
      nodes: tails.map((row, i) => [ids[i], types[i], row[0], row[1], en[i], ...row.slice(2)]),
    };
  }
  if (Object.hasOwn(core, 'frontcode_encoding')) {
    const localLabels = core.frontcode_encoding === 'front-code-v2';
    const cols = [0, 2, 3, 4];
    const decoded = [];
    for (const raw of core.nodes) {
      const prev = decoded.at(-1);
      const row = [...raw];
      for (const col of cols) {
        const val = row[col];
        if (Array.isArray(val)) {
          const [len, suffix, local] = val;
          const base = localLabels && val.length === 3 && local === 1 && col === 3 ? row[2] : prev?.[col];
          row[col] = base.slice(0, len) + suffix;
        }
      }
      decoded.push(row);
    }
    core = { ...core, nodes: decoded };
  }
  if (Object.hasOwn(core, 'script_encoding')) {
    core = {
      ...core,
      nodes: core.nodes.map((r) => [r[0], r[1], restoreSinhala(r[2]), restoreSinhala(r[3]), ...r.slice(4)]),
    };
  }

  const typeDict = core.node_type_dictionary ?? [];
  const concepts = [];
  for (const row of core.nodes) {
    const [id, typeIdx, pi, si, en, , tier, aliases] = row;
    const type = typeof typeIdx === 'number' ? typeDict[typeIdx] : typeIdx;
    if (!['Concept', 'Person'].includes(type) || tier !== 'canonical') continue;
    concepts.push({
      id,
      t: type === 'Person' ? 'P' : 'C',
      en: String(en).normalize('NFC'),
      si: String(si).normalize('NFC'),
      pi: String(pi).normalize('NFC'),
      al: Array.isArray(aliases) ? aliases.map((a) => String(a).normalize('NFC')) : [],
    });
  }
  concepts.sort((a, b) => a.id.localeCompare(b.id));
  return concepts;
}

async function loadJson(localRel, remoteUrl) {
  if (USE_LOCAL) {
    const abs = path.resolve(ROOT, localRel);
    if (fs.existsSync(abs)) {
      return JSON.parse(fs.readFileSync(abs, 'utf8'));
    }
  }
  const res = await fetch(remoteUrl);
  if (!res.ok) throw new Error(`Failed to fetch ${remoteUrl}: HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const [coreGraph, storiesDoc, catalogueDoc, placesDoc] = await Promise.all([
    loadJson(
      '../dhamma-ontology/ontology/canonical-concepts.json',
      'https://raw.githubusercontent.com/DhammaAtlas/tipitaka-release-assets/main/data/core_graph.json'
    ),
    loadJson(
      '../jataka-knowledge-graph/web/stories.json',
      'https://raw.githubusercontent.com/DhammaAtlas/jataka-knowledge-graph/main/web/stories.json'
    ),
    loadJson(
      '../jataka-knowledge-graph/packs/catalogue/catalogue.json',
      'https://raw.githubusercontent.com/DhammaAtlas/jataka-knowledge-graph/main/packs/catalogue/catalogue.json'
    ),
    loadJson(
      '../buddhist-historical-atlas/data/places.json',
      'https://raw.githubusercontent.com/DhammaAtlas/buddhist-historical-atlas/main/data/places.json'
    ),
  ]);

  let concepts;
  if (coreGraph.concepts && coreGraph.tier === 'canonical') {
    concepts = Object.values(coreGraph.concepts)
      .map((c) => ({
        id: c.id,
        t: c.type === 'Person' ? 'P' : 'C',
        en: c.names.en,
        si: c.names.si,
        pi: c.names.pi,
        al: c.romanized_aliases ?? [],
      }))
      .sort((a, b) => a.id.localeCompare(b.id));
  } else {
    concepts = decodeCoreCanonicalConcepts(coreGraph);
  }

  const storiesByNum = new Map(storiesDoc.stories.map((s) => [s.sinhalaNumber, s]));
  const jatakas = catalogueDoc.sinhala_catalogue.map((row) => {
    const num = row.sinhala_number;
    const story = storiesByNum.get(num);
    if (story) {
      return {
        n: num,
        id: story.id,
        en: story.title.en,
        si: story.title.si,
        pi: story.title.pi,
        th: (story.themes ?? []).map((t) => t.en),
      };
    }
    return {
      n: num,
      id: null,
      en: (row.usj?.row?.label ?? '').replace(/^\d+\s+/, ''),
      si: row.sinhala_script_index?.title ?? '',
      pi: '',
      th: [],
    };
  });

  const places = (placesDoc.places ?? []).map((p) => ({
    id: p.id,
    en: p.names.en,
    si: p.names.si,
    pi: p.names.pi,
    pl: p.names.pi_latn,
    r: p.region,
    loc: p.modern_locality.en,
    as: p.archaeological_horizon.status,
  }));

  const payload = {
    schema_version: 1,
    counts: {
      concepts: concepts.length,
      jatakas: jatakas.length,
      verified_jatakas: jatakas.filter((j) => j.id !== null).length,
      places: places.length,
    },
    concepts,
    jatakas,
    places,
  };

  const outPath = path.join(ROOT, 'search-index.json');
  const nextJson = JSON.stringify(payload) + '\n';
  const prevJson = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';

  if (nextJson === prevJson) {
    console.log('search-index.json is already up to date.');
    return;
  }

  fs.writeFileSync(outPath, nextJson, 'utf8');
  const sha = crypto.createHash('sha256').update(nextJson, 'utf8').digest('hex').slice(0, 12);
  console.log(
    `Built search-index.json (${Buffer.byteLength(nextJson, 'utf8')} bytes, sha256=${sha}...): ` +
      `${payload.counts.concepts} concepts, ${payload.counts.jatakas} Jātakas (${payload.counts.verified_jatakas} verified), ${payload.counts.places} historical sites.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
