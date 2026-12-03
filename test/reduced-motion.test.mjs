import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from 'playwright';
import { preview } from 'vite';

test('reduced motion shows the full transcript and skips scroll effects', { timeout: 15_000 }, async () => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  let browser;
  try {
    browser = await chromium.launch(
      process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
    );
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.goto(server.resolvedUrls.local[0]);
    const terminal = page.locator('.console-body');
    await terminal.waitFor({ timeout: 5_000 });
    assert.equal(await terminal.locator('.terminal-line').count(), 9);
    assert.equal(await terminal.locator('.terminal-line').last().textContent(), 'ready - stack live in 4.6s');
    assert.equal(await page.locator('.pin-spacer').count(), 0);
    assert.ok(await page.locator('.reveal-word').evaluateAll((words) => (
      words.length > 0 && words.every((word) => getComputedStyle(word).opacity === '1')
    )));
  } finally {
    try {
      await browser?.close();
    } finally {
      await new Promise((resolve, reject) => server.httpServer.close((error) => (
        error ? reject(error) : resolve()
      )));
    }
  }
});
