// The sticker book covers every game: each game on the menu has at least one sticker, and every sticker a game awards with
// a fixed id is in the catalogue (so it shows, has a spoken name and counts on the menu). Run: node tests/stickers.test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { STICKERS } from '../src/learn/stickers.js';
const ROOT = path.resolve(import.meta.dirname, '..');
const ids = new Set(STICKERS.map((s) => s.id));
assert.equal(ids.size, STICKERS.length, 'sticker ids are unique');

// the games on the menu (not the little vehicles page, which keeps no progress, nor a game that lives elsewhere)
const menu = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<a class="game ([a-z]+)( away)?"/g)].filter((m) => !m[2]).map((m) => m[1]).filter((g) => g !== 'vehicles');
assert.ok(menu.length >= 9, `the menu lists the games (${menu.join(', ')})`);
for (const g of menu) assert.ok(STICKERS.some((s) => s.game === g), `${g} has a sticker`);
const hub = fs.readFileSync(path.join(ROOT, 'src/hub.js'), 'utf8');
for (const g of menu) assert.ok(hub.includes(`'${g}'`), `the menu shows ${g}'s sticker dots`);

// every earn(…, 'id') and earn(…, `prefix-${door}-suffix`) names a real sticker
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.js') ? [path.join(d, e.name)] : []));
let calls = 0;
for (const f of walk(path.join(ROOT, 'src'))) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/\bearn\([^,]+,\s*'([a-z0-9-]+)'\)/g)) { assert.ok(ids.has(m[1]), `${path.relative(ROOT, f)}: '${m[1]}' is a sticker`); calls++; }
  for (const m of src.matchAll(/\bearn\([^,]+,\s*`match-\$\{id\}-([a-z]+)`\)/g)) for (const door of ['unicorn', 'mermaid']) { assert.ok(ids.has(`match-${door}-${m[1]}`), `match-${door}-${m[1]} is a sticker`); calls++; }
}
assert.ok(calls >= 10, 'found the games\' sticker awards');
console.log(`stickers ok (${STICKERS.length} stickers, ${menu.length} games on the menu each with one or more, ${calls} awards checked)`);
