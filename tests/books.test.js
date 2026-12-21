// The Library's promise: a child at the end of CKLA K Unit 5 can read every word of every book alone.
//   - every word is a 2-3 letter decodable word or a tricky word she knows; 4-letter blend words only in "stretch" books,
//     and only about one word in ten there; every longer word is a picture
//   - each book is about 25 pages and 150+ words (10-15 minutes sounding out); every picture has a name (and a recorded clip), all text is lowercase, every page has a picture and text
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BOOKS } from '../src/books/books.js';
import { PICS } from '../src/books/pics.js';
import { kind, tokens, wordsOf, picsOf, sounds } from '../src/books/decode.js';
import { LINES } from '../src/engine/lines.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const problems = [];
const CSS = fs.readFileSync(path.join(ROOT, 'src/books/books.css'), 'utf8');
const ids = new Set();
let firstStretch = -1;
BOOKS.forEach((b, i) => {
  if (ids.has(b.id)) problems.push(`${b.id}: id used twice`); ids.add(b.id);
  if (!CSS.includes(`.scene-${b.scene}`)) problems.push(`${b.id}: no colours for scene "${b.scene}" in books.css`);
  if (b.stretch && firstStretch < 0) firstStretch = i;
  if (!b.stretch && !b.game && firstStretch >= 0) problems.push(`${b.id}: a book without stretch words comes after the stretch books`);
  if (!b.pages?.length || b.pages.length < 22) problems.push(`${b.id}: too few pages (${b.pages.length}; aim for about 25)`);
  const ws = wordsOf(b), stretch = ws.filter((w) => w.kind === 'stretch');
  for (const w of ws) if (!w.kind) problems.push(`${b.id}: "${w.word}" cannot be sounded out at this level (make it a picture or change it)`);
  if (stretch.length && !b.stretch) problems.push(`${b.id}: stretch words in an early book: ${stretch.map((w) => w.word).join(', ')}`);
  if (b.stretch && stretch.length / ws.length > 0.12) problems.push(`${b.id}: ${stretch.length} of ${ws.length} words are stretch words (keep it near one in ten)`);
  if (b.stretch && !stretch.length) problems.push(`${b.id}: marked stretch but has no stretch words`);
  for (const p of [b.title, b.cover, ...b.pages.flatMap((x) => [x.text, x.art])]) {
    if (/[A-Z]/.test(p)) problems.push(`${b.id}: capital letter in "${p}"`);
    for (const [, k] of String(p).matchAll(/\{([a-z_]+)\}/g)) if (!PICS[k]) problems.push(`${b.id}: no picture "${k}"`);
  }
  b.pages.forEach((p, n) => { if (!p.text || !p.art) problems.push(`${b.id} page ${n + 1}: needs text and art`); });
  // a story, not a draft: no "..." half-sentences
  b.pages.forEach((p, n) => { if (p.text.includes('..')) problems.push(`${b.id} page ${n + 1}: '...' in "${p.text}" (say it plainly)`); });
  for (const k of picsOf(b)) if (!LINES[`bk_${k}`]) problems.push(`${b.id}: picture "${k}" has no voice line`);
  if (ws.length < 150) problems.push(`${b.id}: only ${ws.length} words (aim for 150-230, 10-15 minutes)`);
  b.words = ws; b.stretchCount = stretch.length;
});
// every sound a word can be sounded out with has a recorded clip
const clips = new Set(fs.readdirSync(path.join(ROOT, 'public/voice')).map((f) => f.replace(/\.mp3$/, '')));
const need = new Set(BOOKS.flatMap((b) => b.words.filter((w) => w.kind !== 'tricky').flatMap((w) => sounds(w.word))));
for (const s of need) if (!clips.has(s)) problems.push(`no clip for ${s}`);

// the rules themselves
assert.equal(kind('cat'), 'easy'); assert.equal(kind('is'), 'easy'); assert.equal(kind('look'), 'tricky');
assert.equal(kind('go'), null); assert.equal(kind('ship'), null); assert.equal(kind('bell'), null); assert.equal(kind('car'), null);
assert.equal(kind('stop'), 'stretch'); assert.equal(kind('Cat'), null);
assert.deepEqual(sounds('dogs'), ['snd_d', 'snd_o', 'snd_g', 'snd_z']); assert.deepEqual(sounds('bus'), ['snd_b', 'snd_u', 'snd_s']);
assert.deepEqual(tokens('a {unicorn}!').map((t) => Object.keys(t)[0]), ['word', 'space', 'pic', 'punct']);

if (problems.length) { console.error(`books: ${problems.length} problem(s)\n  ` + problems.join('\n  ')); process.exit(1); }
const all = BOOKS.flatMap((b) => b.words);
console.log(`books: ${BOOKS.length} books, ${BOOKS.reduce((s, b) => s + b.pages.length, 0)} pages, ${all.length} words (${new Set(all.map((w) => w.word)).size} different), ` +
  `stretch words ${BOOKS.filter((b) => b.stretch).map((b) => `${b.id} ${b.stretchCount}/${b.words.length}`).join(', ')} — every word readable`);
