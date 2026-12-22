import test from 'node:test';
import assert from 'node:assert/strict';
import {
  JAKARTA_ZONES,
  NEWS_ARTICLES,
  PLAY_STORE_URL,
  SITE_SUBDOMAIN,
  TREATMENTS,
} from '../data/spaData';
import {
  filterTreatments,
  formatRupiah,
  getSelectedZone,
  isPlayStoreBacklink,
  splitFeaturedArticle,
  validateAllBacklinks,
} from './catalog';

test('formatRupiah formats Indonesian currency accurately with dot separators', () => {
  assert.equal(formatRupiah(185000), 'Rp 185.000');
  assert.equal(formatRupiah(275000), 'Rp 275.000');
  assert.equal(formatRupiah(1350000), 'Rp 1.350.000');
  assert.equal(formatRupiah(-5000), 'Rp 0');
});

test('filterTreatments returns all items for Semua and filters accurately by category', () => {
  const all = filterTreatments(TREATMENTS, 'Semua');
  assert.equal(all.length, TREATMENTS.length);

  const classic = filterTreatments(TREATMENTS, 'Pijat Klasik');
  assert.ok(classic.length > 0);
  assert.ok(classic.every((item) => item.category === 'Pijat Klasik'));

  const body = filterTreatments(TREATMENTS, 'Perawatan Tubuh');
  assert.ok(body.length > 0);
  assert.ok(body.every((item) => item.category === 'Perawatan Tubuh'));

  const reflex = filterTreatments(TREATMENTS, 'Refleksi & Wajah');
  assert.ok(reflex.length > 0);
  assert.ok(reflex.every((item) => item.category === 'Refleksi & Wajah'));
});

test('getSelectedZone returns matching zone or falls back to first zone', () => {
  const central = getSelectedZone(JAKARTA_ZONES, 'jakpus');
  assert.equal(central.name, 'Jakarta Pusat');

  const fallback = getSelectedZone(JAKARTA_ZONES, 'unknown-zone');
  assert.equal(fallback.id, JAKARTA_ZONES[0].id);
});

test('splitFeaturedArticle separates featured news article from secondary list', () => {
  const { featured, secondary } = splitFeaturedArticle(NEWS_ARTICLES);
  assert.ok(featured);
  assert.equal(featured?.featured, true);
  assert.equal(secondary.length, NEWS_ARTICLES.length - 1);
  assert.ok(secondary.every((article) => article.id !== featured?.id));

  const emptyResult = splitFeaturedArticle([]);
  assert.equal(emptyResult.featured, null);
  assert.equal(emptyResult.secondary.length, 0);
});

test('every treatment, zone, and news article backlink strictly matches Play Store URL', () => {
  assert.equal(SITE_SUBDOMAIN, 'classicmassage.gettlife.my.id');
  assert.equal(
    PLAY_STORE_URL,
    'https://play.google.com/store/apps/details?id=net.gettlife.app',
  );
  assert.equal(isPlayStoreBacklink('https://example.com'), false);

  const allUrls = [
    ...TREATMENTS.map((t) => t.backlinkUrl),
    ...JAKARTA_ZONES.map((z) => z.backlinkUrl),
    ...NEWS_ARTICLES.map((a) => a.backlinkUrl),
  ];

  const result = validateAllBacklinks(allUrls);
  assert.equal(result.valid, true);
  assert.deepEqual(result.invalidUrls, []);
  assert.ok(JAKARTA_ZONES.every((z) => z.coverageHours === 'Buka 24 Jam'));
});
