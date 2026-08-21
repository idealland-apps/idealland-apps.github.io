import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const root = new URL('..', import.meta.url).pathname;
const products = [
  { slug: 'pikalink', name: 'PikaLink', repo: 'idealland-apps/PikaLink' },
  { slug: 'pikaanalytics', name: 'PikaAnalytics', repo: 'idealland-apps/PikaAnalytics' },
  { slug: 'valenote', name: 'ValeNote', repo: 'idealland-apps/ValeNote' },
  { slug: 'whileblink', name: 'WhileBlink', repo: 'idealland-apps/WhileBlink' },
  { slug: 'blankoblog', name: 'BlankoBlog', repo: 'idealland-apps/BlankoBlog' },
  { slug: 'ataraxia', name: 'Ataraxia New Tab', repo: 'bytetopia/Ataraxia_New_Tab_browser_extension' },
];

test('products directory links every Idealland product to a local page', () => {
  const html = readFileSync(join(root, 'products.html'), 'utf8');
  for (const product of products) {
    assert.match(html, new RegExp(`href="${product.slug}/"`), `${product.name} should have a local product link`);
  }
});

test('every product has an English landing page with navigation and a source link', () => {
  for (const product of products.filter(({ slug }) => slug !== 'ataraxia')) {
    const file = join(root, product.slug, 'index.html');
    assert.ok(existsSync(file), `${product.name} landing page should exist`);
    const html = readFileSync(file, 'utf8');
    assert.match(html, /<html lang="en">/, `${product.name} page should declare English`);
    assert.match(html, /href="\.\.\/products\.html"/, `${product.name} page should link back to products`);
    assert.match(html, new RegExp(`https://github.com/${product.repo}`), `${product.name} page should link to its repository`);
  }
});

test('Ataraxia is linked to its existing local product site and install guide', () => {
  const html = readFileSync(join(root, 'products.html'), 'utf8');
  assert.match(html, /href="ataraxia\/"/, 'Ataraxia should stay within the existing subdirectory');
  assert.match(html, /href="ataraxia\/install\.html"/, 'Ataraxia should expose its installation guide');
});
