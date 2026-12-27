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
  assert.equal(data.counts.concepts, 203);
  assert.equal(data.counts.jatakas, 550);
  assert.equal(data.counts.verified_jatakas, 30);
  assert.equal(data.counts.places, 12);
  assert.equal(data.concepts.length, 203);
  assert.equal(data.jatakas.length, 550);
  assert.equal(data.places.length, 12);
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
