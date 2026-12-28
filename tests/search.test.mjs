import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('search-index.json stays internally consistent across all 3 public pillars and excludes private data', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'search-index.json'), 'utf8');
  const data = JSON.parse(raw);

  assert.equal(data.schema_version, 1);
  // Lower-bound floors + exact internal match so daily cloud sync self-heals as Baba adds concepts/stories
  assert.ok(data.counts.concepts >= 214, `Expected >=214 concepts, got ${data.counts.concepts}`);
  assert.equal(data.counts.jatakas, 550);
  assert.ok(data.counts.verified_jatakas >= 30, `Expected >=30 verified Jātakas, got ${data.counts.verified_jatakas}`);
  assert.ok(data.counts.places >= 30, `Expected >=30 historical sites, got ${data.counts.places}`);

  assert.equal(data.concepts.length, data.counts.concepts);
  assert.equal(data.jatakas.length, data.counts.jatakas);
  assert.equal(data.jatakas.filter((j) => j.id !== null).length, data.counts.verified_jatakas);
  assert.equal(data.places.length, data.counts.places);
  assert.doesNotMatch(raw, /raw-sermons|waharaka-deshana-cosmos|cd_track/i);
});

test('key Tipiṭaka concepts, Jātaka stories, and Historical Atlas sites are present with multilingual fields', () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'search-index.json'), 'utf8'));

  const nibbana = data.concepts.find((c) => c.id === 'nibbana');
  assert.ok(nibbana);
  assert.equal(nibbana.en, 'Nibbāna');
  assert.ok(nibbana.si.length > 0 && nibbana.pi.length > 0);

  const ja28 = data.jatakas.find((j) => j.id === 'ja28');
  assert.ok(ja28);
  assert.ok(ja28.en.length > 0 && ja28.si.length > 0 && ja28.pi.length > 0);

  const uruvela = data.places.find((p) => p.id === 'uruvela');
  assert.ok(uruvela);
  assert.equal(uruvela.r, 'majjhimadesa');

  const kapila = data.places.find((p) => p.id === 'kapilavatthu');
  assert.ok(kapila);
  assert.equal(kapila.as, 'debated');
});

test('misattributions ledger, llms.txt, and thematic pathways cross-reference verified IDs only', () => {
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'search-index.json'), 'utf8'));
  const conceptIds = new Set(index.concepts.map((c) => c.id));
  const jatakaIds = new Set(index.jatakas.filter((j) => j.id).map((j) => j.id));
  const placeIds = new Set(index.places.map((p) => p.id));

  const ledger = JSON.parse(fs.readFileSync(path.join(ROOT, 'verify/misattributions.json'), 'utf8'));
  assert.equal(ledger.schema_version, 1);
  assert.ok(ledger.entries.length >= 40, `Expected >=40 ledger entries, got ${ledger.entries.length}`);
  const seenLedgerIds = new Set();
  for (const e of ledger.entries) {
    assert.ok(!seenLedgerIds.has(e.id), `Duplicate ledger id: ${e.id}`);
    seenLedgerIds.add(e.id);
    assert.ok(['fake_unattested', 'distorted_paraphrase'].includes(e.status), e.id);
    assert.ok(e.patterns.length >= 1, e.id);
    assert.ok(e.actual_origin_en.length > 10 && e.actual_origin_si.length > 10, e.id);
    assert.ok(e.closest_canonical.url.startsWith('https://'), e.id);
    assert.ok(conceptIds.has(e.closest_canonical.concept_id), `Unknown ledger concept_id: ${e.closest_canonical.concept_id}`);
  }

  const pwDoc = JSON.parse(fs.readFileSync(path.join(ROOT, 'pathways/pathways.json'), 'utf8'));
  assert.ok(pwDoc.pathways.length >= 6);
  for (const pw of pwDoc.pathways) {
    assert.ok(pw.title_en && pw.title_si && pw.summary_en && pw.summary_si, pw.id);
    for (const cid of pw.concepts) assert.ok(conceptIds.has(cid), `Unknown pathway concept: ${cid}`);
    for (const jid of pw.jatakas) assert.ok(jatakaIds.has(jid), `Unverified pathway Jātaka: ${jid}`);
    for (const pid of pw.places) assert.ok(placeIds.has(pid), `Unknown pathway place: ${pid}`);
    assert.ok(pw.sutta_ref.url.startsWith('https://suttacentral.net/'), pw.id);
  }

  const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
  assert.match(llms, /dhamma:concept\//);
  assert.match(llms, /\/verify\//);
  assert.match(llms, /\/daily\//);
  assert.match(llms, /\/pathways\//);
  assert.match(llms, /\/developers\//);
});

test('PWA manifest, SVG/PNG social previews, print styles, and client scripts are valid', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some((i) => i.src === './icon.svg'));

  assert.match(fs.readFileSync(path.join(ROOT, 'icon.svg'), 'utf8'), /<svg/);
  const pngBuf = fs.readFileSync(path.join(ROOT, 'og-card.png'));
  assert.equal(pngBuf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'og-card.png must be a valid PNG');
  assert.ok(pngBuf.length > 20000);

  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.match(sw, /search-index\.json/);
  assert.match(sw, /pathways\.json/);
  assert.match(sw, /legacy-reader/);

  assert.match(fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8'), /@media print/);
  assert.match(fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8'), /Sitemap:/);
  assert.match(fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'), /\/pathways\//);
  assert.match(fs.readFileSync(path.join(ROOT, 'og-card.svg'), 'utf8'), /DhammaAtlas/);

  assert.match(fs.readFileSync(path.join(ROOT, 'portal.js'), 'utf8'), /parsePaliSuttaRef/);
  assert.match(fs.readFileSync(path.join(ROOT, 'verify/verify.js'), 'utf8'), /dhammaatlas_lang/);
  assert.match(fs.readFileSync(path.join(ROOT, 'daily/daily.js'), 'utf8'), /dhammaatlas_theme/);
  assert.match(fs.readFileSync(path.join(ROOT, 'developers/developers.js'), 'utf8'), /buildCitationBundle/);
  assert.match(fs.readFileSync(path.join(ROOT, 'pathways/pathways.js'), 'utf8'), /pathways\.json/);
});
