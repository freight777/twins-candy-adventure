// Uni and Mermaid keep a run in progress: one tap on the house, come back, press Play, and the hero is where she was, with her
// friends and stars. Run: npm run test:resume   (needs: cd tools && npm install). Uses installed Edge or Chrome if there is one.
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '..');
const { chromium } = createRequire(path.join(ROOT, 'tools/package.json'))('playwright');
const { createServer } = await import('vite');

async function launch() { for (const t of [{ channel: 'msedge' }, { channel: 'chrome' }, {}]) { try { return await chromium.launch(t); } catch { /* next */ } } throw new Error('no browser'); }
const server = await createServer({ root: ROOT, configFile: path.join(ROOT, 'vite.config.js'), server: { port: 5195, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launch();
let checks = 0;
const ready = (p, name) => p.waitForFunction((n) => window[n]?.S?.mode === 'title', name, { timeout: 120_000 });
const state = (p, name) => p.evaluate((n) => { const g = window[n]; return { idx: g.S.idx, stars: g.S.stars, met: g.friends.filter((f) => f.met).map((f) => f.i), houses: [...g.S.housesDone] }; }, name);
const runKeys = (p) => p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('ae:run:')));

for (const [page, name] of [['uni.html', 'uniGame'], ['mermaid.html', 'mermaidGame']]) {
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', (e) => errors.push(String(e).slice(0, 160)));
  // 1. a real turn saves the run
  await p.goto(`${base}/${page}`, { waitUntil: 'domcontentloaded', timeout: 60_000 }); await ready(p, name);
  await p.evaluate(() => document.getElementById('play').click());
  await p.waitForFunction(() => !document.getElementById('deck').classList.contains('hidden'), null, { timeout: 60_000 });
  await p.evaluate((n) => window[n].force('red'), name);
  await p.evaluate(() => document.getElementById('deck').click());
  await p.waitForFunction(() => !document.getElementById('pick').classList.contains('hidden'), null, { timeout: 30_000 });
  await p.evaluate(() => document.querySelector('#pick .pc').click());          // pick a card from the fan
  await p.waitForFunction((n) => window[n].S.idx > 0 && Object.keys(localStorage).some((k) => k.startsWith('ae:run:')), name, { timeout: 90_000 });
  const keys = await runKeys(p);
  assert.equal(keys.length, 1, `${page}: one turn keeps the run`); checks++;
  // 2. a saved run comes back on Play: hero square, friends who joined, stars, houses done
  const N = await p.evaluate((n) => window[n].W.tiles.length, name);
  const saved = { at: Date.now(), idx: Math.floor(N / 2), stars: 7, met: [0, 1], houses: ['h0'] };
  await p.evaluate(([k, v]) => localStorage.setItem(k, v), [keys[0], JSON.stringify(saved)]);
  await p.goto(`${base}/${page}`, { waitUntil: 'domcontentloaded', timeout: 60_000 }); await ready(p, name);
  await p.evaluate(() => document.getElementById('play').click());
  await p.waitForFunction((n) => window[n].S.idx > 0, name, { timeout: 30_000 });
  const back = await state(p, name);
  assert.equal(back.idx, saved.idx, `${page}: the hero is back on her square`);
  assert.deepEqual(back.met, saved.met, `${page}: the friends who joined are back`);
  assert.ok(back.stars >= saved.stars, `${page}: the stars are back`);
  assert.deepEqual(back.houses, saved.houses, `${page}: finished houses stay finished`);
  assert.equal(await p.locator('.fr.met').count(), 2, `${page}: the top bar shows who joined`); checks += 5;
  // 3. an old run (over 6 hours) is not resumed
  await p.evaluate(([k, v]) => localStorage.setItem(k, v), [keys[0], JSON.stringify({ ...saved, at: Date.now() - 7 * 3600e3 })]);
  await p.goto(`${base}/${page}`, { waitUntil: 'domcontentloaded', timeout: 60_000 }); await ready(p, name);
  await p.evaluate(() => document.getElementById('play').click()); await p.waitForTimeout(1500);
  assert.equal((await state(p, name)).idx, 0, `${page}: a run from yesterday starts fresh`); checks++;
  assert.deepEqual(errors, [], `${page}: no script errors`); checks++;
  await ctx.close();
}
await browser.close(); await server.close();
console.log(`resume ok (${checks} checks: Uni and Mermaid keep a run after Home and start fresh after 6 hours)`);
