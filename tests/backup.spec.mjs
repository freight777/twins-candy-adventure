// The grown-ups page's backup: save a file, lose everything, put the file back, and every game's progress is there again.
// Another site's data on the same address is never saved or touched. Run: npm run test:backup   (needs: cd tools && npm install)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '..');
const { chromium } = createRequire(path.join(ROOT, 'tools/package.json'))('playwright');
const { createServer } = await import('vite');
async function launch() { for (const t of [{ channel: 'msedge' }, { channel: 'chrome' }, {}]) { try { return await chromium.launch(t); } catch { /* next */ } } throw new Error('no browser'); }
const server = await createServer({ root: ROOT, configFile: path.join(ROOT, 'vite.config.js'), server: { port: 5192, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: 'block', acceptDownloads: true }), page = await ctx.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)));
let checks = 0;
const OURS = { 'ae:players:v1': JSON.stringify({ v: 1, players: [{ id: 'p1', name: 'Mia', avatar: '🦄' }], active: 'p1' }), 'sm.v1': '{"v":1}', 'ps.v1:p2': '{"v":1}', 'clawShelf:p1': '[{"k":"star"}]', 'derbyScores': '[]', 'candyVoices': 'on', 'ae:sound': 'off' };
const store = () => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])));

await page.goto(`${base}/index.html`);
await page.evaluate((o) => { localStorage.clear(); for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); localStorage.setItem('otherSite', 'keep me'); }, OURS);
await page.goto(`${base}/progress.html`); await page.waitForSelector('#backup-save');
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#backup-save')]);
const file = path.join(await fs.promises.mkdtemp(path.join(ROOT, 'node_modules/.backup-test-')), dl.suggestedFilename());
await dl.saveAs(file);
const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
assert.match(dl.suggestedFilename(), /^games-backup-\d{4}-\d\d-\d\d\.json$/, 'the file has a dated name'); checks++;
assert.deepEqual(Object.keys(saved.data).sort(), Object.keys(OURS).sort(), "the backup holds this site's things and nothing else"); checks++;

// everything lost, and something new played since; the other site's data is there
await page.evaluate(() => { for (const k of Object.keys(localStorage)) if (k !== 'otherSite') localStorage.removeItem(k); localStorage.setItem('sm.v1', '{"v":1,"new":true}'); });
await page.reload(); await page.waitForSelector('#backup-load');
page.once('dialog', (d) => d.accept());
const nav = page.waitForEvent('load');
await page.setInputFiles('#backup-file', file); await nav;
const after = await store();
for (const [k, v] of Object.entries(OURS)) assert.equal(after[k], v, `${k} is back`); checks++;
assert.equal(after.otherSite, 'keep me', "another site's data is untouched"); checks++;

// a file that isn't a backup changes nothing and says so
const junk = path.join(path.dirname(file), 'junk.json'); fs.writeFileSync(junk, '{"hello":1}');
await page.setInputFiles('#backup-file', junk); await page.waitForTimeout(300);
assert.match(await page.locator('#backup-status').innerText(), /isn't a games backup/, 'a wrong file is turned away'); checks++;
assert.deepEqual(await store(), after, 'and nothing changed'); checks++;
assert.deepEqual(errors, [], 'no script errors'); checks++;
fs.rmSync(path.dirname(file), { recursive: true, force: true });
await browser.close(); await server.close();
console.log(`backup ok (${checks} checks: save, lose everything, put back; other sites untouched; wrong files turned away)`);
