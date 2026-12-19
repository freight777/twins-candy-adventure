// Players on a device (P2, and the plan's "done means" checks 3 and 4), in a real browser. Run: npm run test:players
//   A fresh device: the menu asks who is playing; one tap and that player is in; every game opens for them with no script error;
//   a sticker earned goes in that player's book, and a second player's book is empty.
//   A device that played before players existed (old saves, made-up ids): no question, every sticker, charm, trophy, toy and
//   score is still there, under players with pictures and no names, and Match and the Shelf still read the old keys.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '..');
const req = createRequire(path.join(ROOT, 'tools/package.json'));
const { chromium } = req('playwright');
const { createServer } = await import('vite');

async function launch() {                                                    // Playwright's Chromium, or any installed one, or Edge
  const dir = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), '.cache'), 'ms-playwright'), tries = [{}];
  if (fs.existsSync(dir)) for (const d of fs.readdirSync(dir).sort().reverse()) for (const exe of ['chrome-headless-shell-win64/chrome-headless-shell.exe', 'chrome-win64/chrome.exe', 'chrome-linux/chrome'])
    if (/^chromium/.test(d) && fs.existsSync(path.join(dir, d, exe))) tries.push({ executablePath: path.join(dir, d, exe) });
  tries.push({ channel: 'msedge' }, { channel: 'chrome' });
  for (const t of tries) { try { return await chromium.launch(t); } catch { /* next */ } }
  throw new Error('no browser');
}
const server = await createServer({ root: ROOT, configFile: path.join(ROOT, 'vite.config.js'), server: { port: 5196, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launch();
const GAMES = ['candy.html', 'uni.html', 'mermaid.html', 'derby.html', 'plinko.html', 'claw.html', 'princess.html', 'match.html', 'shelf.html', 'stickers.html', 'progress.html'];
const store = (page) => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])));
const got = (page) => page.evaluate(() => document.querySelectorAll('#book .stk.got').length);
let checks = 0;
try {
  // ---------------------------------------------------------------------------------------------- a fresh device
  {
    const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
    await page.goto(`${base}/index.html`); await page.waitForSelector('#who .who-list button');
    assert.equal(await page.locator('#who .who-list button').count(), 10, 'fresh: ten pictures to pick from');
    await page.locator('#who .who-list button').nth(3).click();
    await page.waitForSelector('#who', { state: 'detached' });
    const p1 = JSON.parse((await store(page))['ae:players:v1']);
    assert.equal(p1.players.length, 1); assert.equal(p1.players[0].name, ''); checks += 2;
    assert.equal(await page.evaluate(() => { const m = document.querySelector('#me'); return m.querySelector('img')?.alt || m.textContent; }), p1.players[0].avatar, 'fresh: the picked picture sits in the corner'); checks++;
    for (const g of GAMES) { await page.goto(`${base}/${g}`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await page.waitForTimeout(2500); }
    assert.deepEqual(errors, [], 'fresh: every game opens with no script error'); checks++;
    // a sticker (the parade egg on the menu) goes to this player
    await page.goto(`${base}/index.html`); await page.waitForTimeout(500);
    assert.equal(await page.locator('#who').count(), 0, 'fresh: asked once only'); checks++;
    await page.click('#amp'); await page.waitForTimeout(800);
    await page.goto(`${base}/stickers.html`); await page.waitForSelector('#book .stk');
    assert.equal(await got(page), 1, "fresh: the sticker is in the player's book"); checks++;
    // a second player: added from the corner picture; their book is empty, the first player's is not
    await page.goto(`${base}/index.html`); await page.click('#me'); await page.click('#who .who-list button.add');
    await page.goto(`${base}/stickers.html`); await page.waitForSelector('#book .stk');
    assert.equal(await page.locator('#kids button').count(), 2, 'two players: two tabs');
    assert.equal(await got(page), 0, "a second player's book is empty");
    await page.locator('#kids button').first().click(); await page.waitForTimeout(200);
    assert.equal(await got(page), 1, "the first player's sticker is still theirs"); checks += 3;
    // Match and the Shelf: the second player saves under their own key
    const s = await store(page), act = JSON.parse(s['ae:players:v1']).active;
    await page.goto(`${base}/shelf.html?book=maze-ocean&n=1`); await page.waitForTimeout(2500);
    assert.ok((await store(page))[`ps.v1:${act}`], "the second player's shelf has its own key"); checks++;
    assert.deepEqual(errors, [], 'no script errors'); checks++;
    await ctx.close();
  }
  // ---------------------------------------------------------------------------------------------- a device with old saves (made-up ids)
  {
    const profile = (extra) => ({ reading: { level: 2, hist: [] }, math: { level: 1, hist: [] }, items: {}, stickers: [], sessions: 3, lastPlayed: 1, ...extra });
    const OLD = {
      'ae:learn:v2': JSON.stringify({ kidone: profile({ stickers: ['castle-crown', 'derby-hero'] }), kidtwo: profile({ stickers: ['kind-heart'] }), kidthree: { ...profile(), sessions: 0 }, settings: { on: true } }),
      'ae:stickerKid': 'kidtwo', 'sm.v1': JSON.stringify({ v: 1, charms: { unicorn: [1, 2, 3] } }), 'ps.v1': JSON.stringify({ v: 1, pages: {}, books: {}, trophies: { 'maze-ocean': true }, album: { crab: true }, settings: {} }),
      'clawShelf:kidone': JSON.stringify([{ k: 'star', s: 4, g: false }]), 'derbyScores': JSON.stringify([{ who: 'kidone', hr: 7, at: 5 }]),
    };
    const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
    await ctx.addInitScript((seed) => { if (!sessionStorage.getItem('seeded')) { for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, OLD);
    await page.goto(`${base}/index.html`); await page.waitForTimeout(800);
    assert.equal(await page.locator('#who').count(), 0, 'old saves: no "who is playing" question'); checks++;
    const ps = JSON.parse((await store(page))['ae:players:v1']);
    assert.deepEqual(ps.players.map((p) => p.id), ['kidone', 'kidtwo'], 'old saves: the played profiles became players under their old ids');
    assert.deepEqual(ps.players.map((p) => p.name), ['Kidone', 'Kidtwo'], 'old saves: each player is named by the id its saves used on this device');
    assert.ok(ps.players.every((p) => p.avatar), 'old saves: every player has a picture'); checks += 3;
    const after = await store(page);
    for (const k of Object.keys(OLD)) assert.equal(after[k], OLD[k], `old saves: ${k} untouched`); checks++;
    await page.goto(`${base}/stickers.html`); await page.waitForSelector('#book .stk');
    assert.equal(await got(page), 1, 'old saves: the active (second) player still has their sticker');
    await page.locator('#kids button').first().click(); await page.waitForTimeout(200);
    assert.equal(await got(page), 2, 'old saves: the first player still has both stickers'); checks += 2;
    await page.goto(`${base}/progress.html`); await page.waitForTimeout(800);
    assert.match(await page.locator('#kids').innerText(), /Claw Machine:.*1 toys/, 'old saves: the claw shelf is still there'); checks++;
    for (const g of GAMES) { await page.goto(`${base}/${g}`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await page.waitForTimeout(2000); }
    const end = await store(page);
    assert.ok(JSON.parse(end['ps.v1']).trophies['maze-ocean'], 'old saves: the trophy is still under ps.v1');
    assert.ok(end['sm.v1'].includes('unicorn'), 'old saves: the charms are still under sm.v1'); checks += 2;
    assert.deepEqual(errors, [], 'old saves: no script errors'); checks++;
    await ctx.close();
  }
} finally { await browser.close(); await server.close(); }
console.log(`players in the browser ok (${checks} checks: a fresh device and a device with old saves)`);
