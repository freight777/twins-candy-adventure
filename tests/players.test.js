// The players on a device: a fresh device, a device with old saves, adding, naming and removing. Run: node tests/players.test.js
import assert from 'node:assert/strict';
const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), _m: m }; };
let n = 0;
const boot = async (seed = {}) => { const s = mem(); for (const [k, v] of Object.entries(seed)) s.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); globalThis.localStorage = s; return { P: await import(`../src/engine/players.js?run=${++n}`), s }; };
const profile = (extra = {}) => ({ reading: { level: 0, hist: [] }, math: { level: 0, hist: [] }, items: {}, stickers: [], sessions: 0, lastPlayed: 0, ...extra });

// 1. a new device: one player, a picture, no name, and nothing written until somebody picks
{
  const { P, s } = await boot();
  assert.equal(P.isNewDevice(), true);
  assert.equal(P.players().length, 1); assert.equal(P.players()[0].name, ''); assert.equal(P.activeId(), 'p1');
  assert.equal(s.getItem('ae:players:v1'), null);
  P.start(P.AVATARS[3]);
  assert.equal(P.isNewDevice(), false); assert.equal(P.active().avatar, P.AVATARS[3]);
  assert.equal(JSON.parse(s.getItem('ae:players:v1')).players.length, 1);
}
// 2. a device with old saves: the profiles that were played become players under their old ids, named by those ids; unused ones go
{
  const old = { kidone: profile({ sessions: 4, stickers: ['castle-crown'] }), kidtwo: profile({ items: { 'snd:m': { box: 1 } } }), kidthree: profile(), settings: { on: true } };
  const { P, s } = await boot({ 'ae:learn:v2': old, 'ae:stickerKid': 'kidtwo' });
  assert.equal(P.isNewDevice(), false);
  assert.deepEqual(P.players().map((p) => p.id), ['kidone', 'kidtwo']);
  assert.deepEqual(P.players().map((p) => p.name), ['Kidone', 'Kidtwo'], 'a migrated player is named by the id its saves used on this device');
  assert.equal(new Set(P.players().map((p) => p.avatar)).size, 2);
  assert.equal(P.activeId(), 'kidtwo');
  assert.deepEqual(JSON.parse(s.getItem('ae:learn:v2')), old, 'the old saves are not touched');
  assert.ok(s.getItem('ae:players:v1'), 'written once on migration');
  // player one keeps the games' old keys; the others get their own
  assert.equal(P.keyFor('sm.v1', 'kidone'), 'sm.v1'); assert.equal(P.keyFor('sm.v1', 'kidtwo'), 'sm.v1:kidtwo');
}
// 3. old saves that nobody ever played are not a reason to make players
{
  const { P } = await boot({ 'ae:learn:v2': { a: profile(), b: profile(), settings: {} } });
  assert.equal(P.isNewDevice(), true); assert.deepEqual(P.players().map((p) => p.id), ['p1']);
}
// 4. adding, naming, switching, removing
{
  const { P, s } = await boot(); P.start(P.AVATARS[0]);
  const ids = [P.activeId()]; for (let i = 0; i < 10; i++) { const id = P.addPlayer(); if (id) ids.push(id); }
  assert.equal(P.players().length, P.MAX_PLAYERS); assert.equal(new Set(ids).size, P.MAX_PLAYERS);
  assert.equal(new Set(P.players().map((p) => p.avatar)).size, P.MAX_PLAYERS, 'each new player gets a picture nobody has');
  assert.equal(P.rename('p2', '   A   very long name that will not fit at all  '), true);
  assert.equal(P.playerById('p2').name.length <= P.NAME_MAX, true); assert.equal(P.label(P.playerById('p3')), '');
  assert.equal(P.setActive('nope'), false); assert.equal(P.setActive('p3'), true); assert.equal(P.activeId(), 'p3');
  assert.equal(P.removePlayer('p3'), true); assert.equal(P.activeId(), 'p1');
  for (const id of ids.slice(1)) P.removePlayer(id);
  assert.equal(P.players().length, 1); assert.equal(P.removePlayer(P.players()[0].id), false, 'never the last player');
  const again = (await import(`../src/engine/players.js?run=${++n}`));                 // the same storage, read again
  assert.deepEqual(again.players(), P.players());
  assert.ok(s.getItem('ae:players:v1'));
}
// 5. damaged or blocked storage: play on with one player
{
  globalThis.localStorage = { getItem: () => '{not json', setItem: () => { throw new Error('full'); }, removeItem() {} };
  const P = await import(`../src/engine/players.js?run=${++n}`);
  assert.equal(P.players().length, 1); P.start(P.AVATARS[1]); assert.equal(P.addPlayer() !== null, true);
}
// 6. a line that names a player: shown with the name, said plain; headings join the typed names
{
  const { P } = await boot(); P.start(P.AVATARS[0]);
  assert.deepEqual(P.named('Mia', (x) => `${x}'s turn!`, 'Your turn!'), ["Mia's turn!", 'Your turn!']);
  assert.deepEqual(P.named('', (x) => `${x}'s turn!`, 'Your turn!'), ['Your turn!', 'Your turn!']);
  assert.equal(P.joinNames(), '');
  P.rename('p1', 'Mia'); assert.equal(P.joinNames(), 'Mia');
  P.rename(P.addPlayer(), 'Leo'); P.addPlayer(); P.rename(P.addPlayer(), 'Ava'); assert.equal(P.joinNames(), 'Mia, Leo & Ava');
}
console.log('players ok');
