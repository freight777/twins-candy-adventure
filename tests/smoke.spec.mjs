// Every page of the site, in a real browser, at tablet and phone sizes. Run: npm run test:smoke   (needs: cd tools && npm install)
// One page only: node tests/smoke.spec.mjs shelf
// A page passes when it loads with no script error, asks nothing of any other website, and does not scroll sideways. If the
// private word list is there (.private-words or PRIVATE_WORDS, see tools/check-private.mjs), no page may show one of its words
// in its title or on its opening screen. At tablet size, one tap on a game's house must open the games menu.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '..');
const req = createRequire(path.join(ROOT, 'tools/package.json'));
const { chromium } = req('playwright');
const { createServer } = await import('vite');

async function launch() {                         // installed Edge or Chrome first (real GPU drawing, like an iPad), then Playwright's Chromium
  const dir = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), '.cache'), 'ms-playwright'), tries = [{ channel: 'msedge' }, { channel: 'chrome' }, {}];
  if (fs.existsSync(dir)) for (const d of fs.readdirSync(dir).sort().reverse()) for (const exe of ['chrome-headless-shell-win64/chrome-headless-shell.exe', 'chrome-win64/chrome.exe', 'chrome-linux/chrome'])
    if (/^chromium/.test(d) && fs.existsSync(path.join(dir, d, exe))) tries.push({ executablePath: path.join(dir, d, exe) });
  for (const t of tries) { try { return await chromium.launch(t); } catch { /* next */ } }
  throw new Error('no browser');
}
const listFile = path.join(ROOT, '.private-words');
const words = (process.env.PRIVATE_WORDS ? process.env.PRIVATE_WORDS.split(',') : fs.existsSync(listFile) ? fs.readFileSync(listFile, 'utf8').split(/\r?\n/) : []).map((w) => w.trim().toLowerCase()).filter((w) => w && !w.startsWith('#'));
const priv = words.length ? new RegExp(`(?<![a-z])(?:${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![a-z])`, 'i') : null;

// every page in the site's root, and any small game that is a folder under public/ with a page of its own
const inFolders = fs.readdirSync(path.join(ROOT, 'public'), { withFileTypes: true }).filter((e) => e.isDirectory() && fs.existsSync(path.join(ROOT, 'public', e.name, 'index.html'))).map((e) => `${e.name}/index.html`);
const only = process.argv[2];                                                // node tests/smoke.spec.mjs shelf   → only pages with "shelf" in the name
const PAGES = [...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')), ...inFolders].filter((f) => !only || f.includes(only)).sort();
const SIZES = { tablet: { width: 1180, height: 820 }, phone: { width: 844, height: 390 }, upright: { width: 390, height: 844 } };

const server = await createServer({ root: ROOT, configFile: path.join(ROOT, 'vite.config.js'), server: { port: 5194, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launch();
let checks = 0; const bad = [];
for (const [size, viewport] of Object.entries(SIZES)) {
  const ctx = await browser.newContext({ viewport, hasTouch: true, serviceWorkers: 'block' });
  for (const page of PAGES) {
    const p = await ctx.newPage(), errors = [], outside = [];
    p.on('pageerror', (e) => errors.push(String(e).slice(0, 120)));
    p.on('request', (r) => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob):/.test(u)) outside.push(u.slice(0, 80)); });
    const where = `${page} (${size})`;
    try { await p.goto(`${base}/${page}`, { waitUntil: 'domcontentloaded', timeout: 60_000 }); } catch { bad.push(`${where}: did not open in a minute`); await p.close(); continue; }
    await p.waitForTimeout(3500);
    const seen = await p.evaluate(() => ({ title: document.title, text: document.body.innerText.slice(0, 4000), labels: [...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).join(' | '), wide: document.documentElement.scrollWidth > innerWidth + 2 }));
    if (errors.length) bad.push(`${where}: script error: ${errors[0]}`);
    if (outside.length) bad.push(`${where}: asked another website: ${outside[0]}`);
    if (seen.wide) bad.push(`${where}: scrolls sideways`);
    if (priv && priv.test(`${seen.title}\n${seen.text}\n${seen.labels}`)) bad.push(`${where}: shows a private word`);
    checks += priv ? 4 : 3;
    const home = p.locator('button#home, button#leave').first();
    if (size === 'tablet' && await home.count()) {                       // one tap home, in every game (the owner's rule)
      try {
        const house = p.locator('button#home:visible, button#leave:visible, a.l-home:visible').first();   // the game's house, or the loading screen's
        await house.waitFor({ state: 'visible', timeout: 30_000 });
        // whatever is on top at the house's centre must be a house, and clicking it must open the menu (Playwright's own tap waits for
        // steady animation frames, which software-drawn 3D pages in a headless browser don't give)
        const onTop = await house.evaluate((h) => { const r = h.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); const top = t?.closest('#home, #leave, .l-home'); if (!top) return false; top.click(); return true; });   // (while loading, the loading screen's house is the one on top)
        if (!onTop) throw new Error('something covers the house');
        await p.waitForURL((u) => new URL(u).pathname === '/', { timeout: 15_000 }); checks++;
      } catch (e) { bad.push(`${where}: one tap on the house did not open the games menu (${String(e.message).split("\n")[0]}, now at ${new URL(p.url()).pathname})`); }
    }
    await p.close();
  }
  await ctx.close();
}
await browser.close(); await server.close();
assert.equal(bad.length, 0, `\n${bad.join('\n')}`);
console.log(`smoke ok (${PAGES.length} pages × ${Object.keys(SIZES).length} sizes, ${checks} checks${priv ? ', private words checked' : ''})`);
