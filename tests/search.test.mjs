import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('search-index.json contains exact verified counts across all 3 public pillars and excludes private data', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'search-index.json'), 'utf8');
  const data = JSON.parse(raw);

  assert.equal(data.schema_version, 1);
  assert.equal(data.counts.concepts, 214);
  assert.equal(data.counts.jatakas, 550);
  assert.equal(data.counts.verified_jatakas, 30);
  assert.equal(data.counts.places, 30);
  assert.equal(data.concepts.length, 214);
  assert.equal(data.jatakas.length, 550);
  assert.equal(data.places.length, 30);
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

test('misattributions ledger and llms.txt are valid and well-structured', () => {
  const ledger = JSON.parse(fs.readFileSync(path.join(ROOT, 'verify/misattributions.json'), 'utf8'));
  assert.equal(ledger.schema_version, 1);
  assert.ok(ledger.entries.length >= 18);
  for (const e of ledger.entries) {
    assert.ok(['fake_unattested', 'distorted_paraphrase'].includes(e.status), e.id);
    assert.ok(e.patterns.length >= 1, e.id);
    assert.ok(e.actual_origin_en.length > 10 && e.actual_origin_si.length > 10, e.id);
    assert.ok(e.closest_canonical.url.startsWith('https://'), e.id);
  }

  const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
  assert.match(llms, /dhamma:concept\//);
  assert.match(llms, /\/verify\//);
  assert.match(llms, /\/daily\//);
  assert.match(llms, /\/developers\//);
});

test('PWA manifest, SVG icon, and offline service worker are valid', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some((i) => i.src === './icon.svg'));

  const icon = fs.readFileSync(path.join(ROOT, 'icon.svg'), 'utf8');
  assert.match(icon, /<svg/);

  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.match(sw, /search-index\.json/);
  assert.match(sw, /legacy-reader/);

  assert.match(fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8'), /Sitemap:/);
  assert.match(fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'), /\/verify\//);
  assert.match(fs.readFileSync(path.join(ROOT, 'og-card.svg'), 'utf8'), /DhammaAtlas/);

  const portalJs = fs.readFileSync(path.join(ROOT, 'portal.js'), 'utf8');
  assert.match(portalJs, /parsePaliSuttaRef/);
  assert.match(portalJs, /syncDynamicSearchCounts/);

  const verifyJs = fs.readFileSync(path.join(ROOT, 'verify/verify.js'), 'utf8');
  assert.match(verifyJs, /parsePaliSuttaRef/);
  assert.match(verifyJs, /dhammaatlas_lang/);

  const dailyJs = fs.readFileSync(path.join(ROOT, 'daily/daily.js'), 'utf8');
  assert.match(dailyJs, /dhammaatlas_lang/);
  assert.match(dailyJs, /dhammaatlas_theme/);

  const devJs = fs.readFileSync(path.join(ROOT, 'developers/developers.js'), 'utf8');
  assert.match(devJs, /buildCitationBundle/);
  assert.match(devJs, /dhammaatlas_theme/);
});
