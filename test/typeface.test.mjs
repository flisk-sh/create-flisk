import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const LINK = '<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=1" />';

// GitHub Pages sets no headers and the page has no CSP meta tag, so there is no CSP to update.
test('index.html links the shared Flisk Sans stylesheet and sets no CSP', () => {
  const html = read('index.html');
  assert.equal(html.split(LINK).length - 1, 1);
  assert.doesNotMatch(html, /Content-Security-Policy/i);
});

test('styles use Flisk Sans, headlines 450 with -0.016em, and no Geist or Fontshare', () => {
  const css = read('src/styles.css');
  assert.match(css, /font-family: 'Flisk Sans', ui-sans-serif/);
  assert.match(css, /h1, h2, h3 \{ font-weight: 450; letter-spacing: -0\.016em; \}/);
  assert.doesNotMatch(css, /geist|fontshare|@import/i);
});

test('the README privacy section says GitHub receives the IP address', () => {
  assert.match(read('README.md'), /## Privacy[\s\S]*raw\.githubusercontent\.com[\s\S]*IP address/);
});

test('the built page keeps the link and carries no old font', { skip: !existsSync(new URL('../dist/index.html', import.meta.url)) }, () => {
  const html = read('dist/index.html');
  assert.equal(html.split(LINK).length - 1, 1);
  assert.ok(html.indexOf(LINK) < html.indexOf('rel="stylesheet" crossorigin href="/create-flisk/assets/'));
  const dist = new URL('../dist/assets/', import.meta.url);
  for (const file of readdirSync(dist).filter((name) => name.endsWith('.css'))) {
    assert.doesNotMatch(readFileSync(new URL(file, dist), 'utf8'), /geist|fontshare/i);
  }
});
