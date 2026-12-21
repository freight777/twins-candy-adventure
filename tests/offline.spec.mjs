// U1: the lighter install, in a real browser with the real service worker. Run after `npm run build`: npm run test:offline
// For each of the nine games, on a fresh browser: open the menu (the service worker installs the pages and the code), keep that
// game's groups (src/engine/offline.js GAMES, the same list the game asks for when it opens), go offline, and open the game's
// pages: no request to this site may fail. One game only: node tests/offline.spec.mjs derby
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { groupsOf, GAMES } from '../src/engine/offline.js';
const ROOT = path.resolve(import.meta.dirname, '..');
const req = createRequire(path.join(ROOT, 'tools/package.json'));
const { chromium } = req('playwright');
const { preview } = await import('vite');
assert.ok(fs.existsSync(path.join(ROOT, 'dist/offline.json')), 'build first: npm run build');

async function launch() {                                                    // Playwright's Chromium, or any installed one, or Edge
  const dir = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), '.cache'), 'ms-playwright'), tries = [{}];
  if (fs.existsSync(dir)) for (const d of fs.readdirSync(dir).sort().reverse()) for (const exe of ['chrome-headless-shell-win64/chrome-headless-shell.exe', 'chrome-win64/chrome.exe', 'chrome-linux/chrome'])
    if (/^chromium/.test(d) && fs.existsSync(path.join(dir, d, exe))) tries.push({ executablePath: path.join(dir, d, exe) });
  tries.push({ channel: 'msedge' }, { channel: 'chrome' });
  for (const t of tries) { try { return await chromium.launch(t); } catch { /* next */ } }
  throw new Error('no browser');
}
const PAGES = {
  candy: ['candy.html'], uni: ['uni.html'], mermaid: ['mermaid.html'], derby: ['derby.html'], princess: ['princess.html'], plinko: ['plinko.html'],
  claw: ['claw.html'], match: ['match.html', 'match.html?level=40&theme=mermaid&seed=3'],
  shelf: ['shelf.html', 'shelf.html?book=maze-ocean&n=3', 'shelf.html?book=ispy-cars&n=3', 'shelf.html?book=sticker-dinosaurs&n=3', 'shelf.html?book=score-gameday&n=3'],
  books: ['books.html', 'books.html#santa'],
  vehicles: ['vehicles/index.html'],
};
const only = process.argv[2];
const server = await preview({ root: ROOT, configFile: path.join(ROOT, 'vite.config.js'), preview: { port: 5195, strictPort: false }, logLevel: 'error' });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launch();
const bad = []; let checks = 0;
for (const game of Object.keys(PAGES).filter((g) => !only || g === only)) {
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 } }), menu = await ctx.newPage();
  await menu.goto(`${base}/index.html`);
  await menu.evaluate(async () => { await navigator.serviceWorker.ready; for (let i = 0; i < 100 && !navigator.serviceWorker.controller; i++) await new Promise((r) => setTimeout(r, 100)); });
  const kept = GAMES[game] ? await menu.evaluate(async (names) => {                   // what src/engine/offline.js keep() does
    const { groups } = await (await fetch('./offline.json')).json(), cache = await caches.open('game-files');
    const files = [...new Set(Object.entries(groups).filter(([g]) => names.includes(g)).flatMap(([, v]) => v.files))];
    let failed = 0; for (const f of files) { const r = await fetch(f); if (r.ok) await cache.put(new URL(f, document.baseURI), r); else failed++; }
    return { files: files.length, failed };
  }, groupsOf(game)) : { files: 0, failed: 0 };
  assert.equal(kept.failed, 0, `${game}: every kept file fetched`);
  await ctx.setOffline(true);
  for (const url of PAGES[game]) {
    const p = await ctx.newPage(), failed = [], errors = [];
    p.on('requestfailed', (r) => { if (r.url().startsWith(base)) failed.push(new URL(r.url()).pathname); });
    p.on('response', (r) => { if (r.url().startsWith(base) && r.status() >= 400) failed.push(`${r.status()} ${new URL(r.url()).pathname}`); });
    p.on('pageerror', (e) => errors.push(String(e).slice(0, 120)));
    try { await p.goto(`${base}/${url}`, { timeout: 30_000 }); } catch (e) { failed.push(`page: ${String(e).slice(0, 80)}`); }
    await p.waitForTimeout(game === 'claw' || game === 'candy' ? 9000 : 6000);
    if (failed.length) bad.push(`${url} offline: ${failed.length} failed, e.g. ${[...new Set(failed)].slice(0, 4).join(', ')}`);
    if (errors.length) bad.push(`${url} offline: script error: ${errors[0]}`);
    checks++; await p.close();
  }
  console.log(`${game}: kept ${kept.files} files, ${PAGES[game].length} pages opened offline`);
  await ctx.close();
}
await browser.close(); server.httpServer.close();
assert.equal(bad.length, 0, `\n${bad.join('\n')}`);
console.log(`offline ok (${checks} pages opened offline after keep, none with a failed request)`);
