import '../board/board.css';
import './mermaid.css';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { skyEnv } from '../env.js';
import { ease, clamp, rand, pick, RAINBOW, stripedGeo, setCaustic } from '../util.js';
import { playMusic, sfx, voice, playScore, stopScore, clipAt, preloadVoice } from '../audio.js';
import { PIC } from '../learn/words.js';
import { levelOf } from '../learn/profile.js';
import { unitForLevel } from '../learn/code.js';
import { emojiSprite } from '../util.js';
import { ask } from '../engine/quiz.js';
import { makeReadingQuestion } from '../learn/reading.js';
import { settings as learn } from '../learn/profile.js';
import { earn } from '../engine/sticker.js';
import { createBoardGame } from '../board/deck.js';
import { buildOcean, FRIEND_TILES } from './ocean.js';
import { createMermaid, createSeahorse, heartGeo, LOOKS } from './mermaid.js';
import { ANTHEM, singWords } from './anthem.js';
import { createHouse, HOUSES } from './houses.js';
import { keepGame } from '../engine/offline.js';
import { activeId, playerById, label, named } from '../engine/players.js';

// the heroine is whoever is playing: her typed name on screen (or none), and recorded lines that never carry a name
const ME = label(playerById(activeId()));
if (ME) document.getElementById('names').textContent = `\u{1F496} ${ME}'s \u{1F496}`;
const esc = (t) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
keepGame('mermaid');                                                  // its own files, quietly, for next time offline (U1)

const HOVER = 2.3;                                   // swimming height above the path line
const SCALE = 1.15;
const FRIENDS = [
  { key: 'sparkle', name: 'Sparkle', emoji: '✨', css: '#ff7ab8', voice: 'sparkle', line: named(ME, (n) => `Hi ${n}! I'm Sparkle! Let's shine together!`, "Hi! I'm Sparkle! Let's shine together!"), burst: [0xffd0f0, 0xff7ab8, 0xffffff],
    need: { emoji: '\u{1F380}', what: 'her hair clip', lost: 'Oh no! I lost my hair clip! Can you help me find it?' } },
  { key: 'rainbow', name: 'Rainbow', emoji: '\u{1F308}', css: '#5bc0ff', voice: 'rainbow', line: named(ME, (n) => `Hello ${n}! I'm Rainbow! I love every color!`, "Hello! I'm Rainbow! I love every color!"), burst: RAINBOW,
    need: { emoji: '\u{1F41A}', what: 'her pretty shell', lost: 'Oh no! I lost my pretty shell! Can you help me find it?' } },
  { key: 'kitty', name: 'Kitty', emoji: '\u{1F431}', css: '#ff6a6a', voice: 'cat', line: named(ME, (n) => `Hi ${n}! I'm Kitty! Let's swim and play!`, "Hi! I'm Kitty! Let's swim and play!"), burst: [0xff6a6a, 0xffb0b0, 0xffffff],
    need: { emoji: '\u{1F41F}', what: 'her toy fish', lost: 'Oh no! I lost my toy fish! Can you help me find it?' } },
];
const upBy = (y) => new THREE.Vector3(0, y, 0);
const _q = new THREE.Vector3(), _r = new THREE.Vector3();
let W, hero, lucy, king, queen;
const bubblesAt = (p, count = 6) => G.fx.burst(p, { count, colors: [0xffffff, 0xcff6ff, 0xa8e8ff], speed: .9, gravity: 2.4, life: 2, size: .9 });

const G = createBoardGame({
  hero: { name: ME, called: 'the mermaid', voice: 'hero', emoji: '\u{1F9DC}‍♀️' }, friends: FRIENDS, twin: { name: 'Lucy', emoji: '\u{1F496}', css: '#ff9ed8' },
  deckIcon: '&#128026;', banner: ME ? `You did it, ${esc(ME)}!` : 'You did it!', music: 'ocean', debugName: 'mermaidGame', reader: activeId(), scoreFrame: '\u{1F496}',
  pipeline: { exposure: 0.85, bloom: { strength: 0.22, radius: 0.6, threshold: 0.95 }, grade: { sat: 1.12, con: 1.05 }, shadows: false },
  shadows: false,                                                              // hard sun shadows under the sea looked wrong (and cost the most)
  lift: HOVER, cardTime: 1.8, leg: { perStep: .34, min: .7 },
  intro: ['\u{1F9DC}‍♀️ \u{1F42C} \u{1F496}', named(ME, (n) => `Let's go on a mermaid adventure, ${n}!`, "Let's go on a mermaid adventure!"), 3.6],
  slide: ['\u{1F42C} \u{1F30A}', 'A dolphin ride!'],
  pickupColors: [0xff9ed8, 0xffffff, 0xff5fa4], joinColors: [0xff9ed8, 0xffffff, 0xff5fa4],
  sparkle: { gravity: 1.2, life: 1.4 }, tapUp: 1.8,
  meet: { side: 4.2, ahead: 1.2, dur: 1.5, hop: .55, up: [1.4, 1.5] }, parade: { side: 2, bob: .3 },
  cam: { back: 9.5, side: 3.6, up: 6.8, ahead: 3, lookUp: .2, ride: 5, bob: .4, floor: 2.5, greet: { back: 6, side: 10, up: 5.5, lookUp: 0 } },
  party: { center: () => W.terrace, r: 14, y: [4, 16], colors: RAINBOW.concat([0xffffff, 0xff9ed8]) },
  houses: { keys: ['sparkle', 'rainbow', 'kitty', 'lucy'], info: HOUSES, create: createHouse, lockedTwin: 'Meet Lucy at the palace first!', sticker: 'sea-houses' },
  build,
  hooks: {
    ready() {
      const S = G.S; S.dirS.copy(G.pathTan(0)).setY(0).normalize();
      G.camera.position.copy(hero.root.position).addScaledVector(S.dirS, -11.5).addScaledVector(G.side(S.dirS), 6.5).add(upBy(8.6)); G.camTarget.copy(hero.root.position);
    },
    puff: bubblesAt,
    trail: (p, t) => { if (Math.random() < .6) bubblesAt(_q.set(p.x - t.x * 1.6, p.y - .4 + Math.random(), p.z - t.z * 1.6), 1); },
    wake: (p, dt) => { if (Math.random() < dt * 25) bubblesAt(_q.copy(p).add(_r.set(rand(-.5, .5), rand(-1.5, .5), rand(-.5, .5))), 1); },
    stop: async (i) => { const pearl = W.pearls.find((p) => p.tile === i); if (pearl) await treat(pearl); },
    onFriend: kindness,
    resume(r) { G.S.kind = r.met.length; },                                       // every friend who joined was helped first
    tapWorld(ray) {                                                               // (an easter egg: a crab in a clam)
      const pr = W.pearls.find((p) => ray.intersectObject(p.group, true).length); if (!pr || pr.crab) return;
      const c = pr.crab = emojiSprite('\u{1F980}', 1.6); c.position.set(0, 1.2, .6); pr.group.add(c); sfx.giggle(); earn(activeId(), 'egg-crab');
      G.anim(2.4, (k) => { c.position.y = 1.2 + Math.sin(Math.min(1, k * 4) * Math.PI / 2) * 1.6 - (k > .8 ? (k - .8) * 8 : 0); c.material.rotation = Math.sin(k * 30) * .35; }).then(() => { pr.group.remove(c); c.material.dispose(); pr.crab = null; });
    },
    onTap(hit) {                                                                   // (an easter egg: the sleepy king)
      if (hit.u !== king || S.napping) return;
      S.kingTaps = (S.kingTaps || 0) + 1; if (S.kingTaps < 3) return;
      S.kingTaps = 0; S.napping = true; earn(activeId(), 'egg-nap');
      const z = emojiSprite('\u{1F4A4}', 2.2); z.position.set(.6, 4.2, 0); king.root.add(z); king.upright = false;
      G.anim(6, (k) => { z.position.y = 4.2 + Math.sin(k * 12) * .25; z.material.opacity = k > .85 ? (1 - k) / .15 : 1; }).then(() => { king.root.remove(z); z.material.dispose(); king.upright = true; S.napping = false; });
    },
    // hearts are counted out loud up to ten; every full ten-frame is "a full frame of love"
    onScore(n, added, before) {
      if (Math.floor(n / 10) > Math.floor(before / 10)) { voice('full_frame_love', { priority: 1 }); earn(activeId(), 'frame-of-love'); return; }
      if (added === 1 && n <= 10) voice(`n_${n}`, { priority: 1, tag: 'count' });
    },
    ride: dolphinRide,
    finale,
    cheer: anthem,
    reset() {
      S.pearls = 0; S.kind = 0; document.querySelectorAll('#pearls i').forEach((e) => e.classList.remove('got')); W.pearls.forEach((p) => (p.pearl.visible = true));
      if (S.song) S.song.stop(); S.song = null; karaoke(null); stopScore(); S.giftOn = false; S.giftKinds.forEach((k) => (k.m.visible = false)); S.gifts = [];
      S.petsSnap = true; playMusic('ocean');                                     // (the seahorse pets stay: they come along this time)
    },
    resetTwin() {
      lucy.root.position.copy(W.terrace).add(new THREE.Vector3(W.endT.x * 3, 2.8, W.endT.z * 3)).addScaledVector(G.side(W.endT), 6);
      lucy.root.rotation.set(0, Math.atan2(-W.endT.x, -W.endT.z), 0); lucy.root.visible = true;
    },
    update(dt, t) { king.update(dt, t, 0); queen.update(dt, t, 0); updateGifts(dt, t); updatePets(dt, t); },
    camera(mode, desired, look, t) {
      if (mode === 'title') {                                                    // a slow swim around the heroine, so the title shows her
        const up = hero.root.position, a = t * .22 + .5;
        desired.set(up.x + Math.sin(a) * 8.5, up.y + 2.8, up.z + Math.cos(a) * 8.5); look.copy(up); look.y += 1.3; return true;
      }
      if (mode === 'finale') {                                                   // swing gently in front of the palace
        const f = W.endT, ang = Math.sin(t * .3) * .7, ca = Math.cos(ang), sa = Math.sin(ang), tc = W.terrace;
        desired.copy(tc).addScaledVector(_q.set(-f.x * ca + f.z * sa, 0, -f.z * ca - f.x * sa), 25); desired.y += 10.5;
        look.copy(tc).addScaledVector(f, 5); look.y += 3.5; return true;
      }
      return false;
    },
  },
});
const { ui, S, sleep, anim, sparkleAt } = G;
Object.assign(S, { gifts: [], giftKinds: [], pets: [], pearls: 0 });

async function build() {
  await new Promise((r) => setTimeout(r, 30));
  const { scene } = G;
  setCaustic(.45);                                                              // everything built under the sea shimmers with caustic light
  W = G.W = buildOcean(scene);
  scene.environment = skyEnv(G.renderer, 'ocean', { top: 0x8fe8ff, mid: 0x4ab8e8, bottom: 0x1a5a9a, sun: [10, 40, 5], sunColor: 0xe8fff8, sunPower: 5 }); scene.environmentIntensity = 0.5;
  scene.fog = new THREE.FogExp2(0x2a9fd0, 0.0105);
  scene.add(new THREE.HemisphereLight(0xcff8ff, 0x2a6aa0, 1.0));
  G.addSun(0xe8fff8, 1.6, [14, 40, 10], 36);
  G.linearize(); W.cam = G.camera;
  const mermaid = (look, s = SCALE) => { const m = createMermaid(look); m.root.scale.setScalar(s); scene.add(m.root); return m; };
  hero = G.hero = mermaid(LOOKS.hero); W.scare = hero.root.position;          // (the fish dart away from her)
  G.friends = FRIENDS.map((f, i) => {
    const t = W.tiles[FRIEND_TILES[i]], sd = i % 2 ? 1 : -1, spot = t.pos.clone().add(G.side(t.tan).multiplyScalar(sd * 7)).add(upBy(1.6 + i * .4));
    return { ...f, i, u: mermaid(LOOKS[f.key]), met: false, speed: 0, spot, tile: FRIEND_TILES[i], side: sd };
  });
  lucy = G.twin = mermaid(LOOKS.lucy);
  king = mermaid(LOOKS.king, 1); queen = mermaid(LOOKS.queen, 1);
  [king, queen].forEach((m) => { m.upright = true; m.root.rotation.y = Math.atan2(-W.endT.x, -W.endT.z); });
  king.root.position.copy(W.kingSpot); queen.root.position.copy(W.queenSpot);
  setCaustic(0);
  G.taps = [{ u: lucy, n: 'Lucy' }, { u: king, n: 'The King' }, { u: queen, n: 'The Queen' }];
  lucy.speaker = 'lucy'; king.speaker = 'king'; queen.speaker = 'queen'; G.talkers = [king, queen];
}

// ---------------------------------------------------------------- the squares' surprises
async function dolphinRide(sc) {
  const dolphin = W.rideDolphin; dolphin.root.visible = true;
  await G.ride(sc, 2.6, (p, t) => {
    dolphin.root.position.copy(p); dolphin.root.position.y -= .2; dolphin.root.rotation.set(-Math.asin(clamp(t.y, -.8, .8)), Math.atan2(t.x, t.z), 0, 'YXZ'); dolphin.update(S.time, 1.8);
    hero.root.position.copy(p); hero.root.position.y += 1.5; hero.lookToward(t.x, t.z, 0.3); hero.root.rotation.x = -Math.asin(clamp(t.y, -.7, .7)) * 0.7;
    bubblesAt(p, 3);
    if (Math.random() < .4) sparkleAt(p, [0xffffff, 0xffe0f0, 0xcff6ff], 2, 1.4);
  });
  sparkleAt(G.above(hero, 1), RAINBOW, 50, 6);
  const end = dolphin.root.position.clone(), fwd = new THREE.Vector3(Math.sin(dolphin.root.rotation.y), .6, Math.cos(dolphin.root.rotation.y));
  await anim(1.4, (k) => { dolphin.root.position.copy(end).addScaledVector(fwd, k * 22); dolphin.update(S.time, 1.8); }, ease.in);
  dolphin.root.visible = false;
}
async function treat(pr) {
  ui.bubble('\u{1F9AA} \u{1F90D}', 'A shiny pearl!', 'hero'); sfx.yum();
  pr.group.userData.open = true; G.face(hero, pr.spot);
  await anim(.5, (k) => { hero.lift = Math.sin(k * Math.PI) * 1.2; }, ease.linear); hero.lift = 0;
  sparkleAt(pr.spot.clone().add(upBy(2.6)), [0xffffff, 0xffd8f0, 0xfff0a0], 50, 5); sfx.sparkle(); bubblesAt(pr.spot.clone().add(upBy(1.6)), 14);
  await flyPearl(pr);
  G.addStars(3); await sleep(1.2); ui.hideBubble(); pr.group.userData.open = false;
}
/** the pearl leaves the clam and lands in the pearl tray at the top of the screen: kids expect to GET things */
function flyPearl(pr) {
  const slot = document.querySelectorAll('#pearls i')[S.pearls || 0]; if (!slot) return Promise.resolve();
  const v = pr.pearl.getWorldPosition(new THREE.Vector3()).project(G.camera), r = slot.getBoundingClientRect();
  const x0 = (v.x + 1) / 2 * innerWidth, y0 = (1 - v.y) / 2 * innerHeight, x1 = r.left + r.width / 2, y1 = r.top + r.height / 2;
  const el = document.createElement('div'); el.className = 'fly-pearl'; document.body.appendChild(el); pr.pearl.visible = false;
  const a = el.animate([{ transform: `translate(${x0}px, ${y0}px) scale(1.7)` }, { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 60}px) scale(1.4)`, offset: .45 }, { transform: `translate(${x1}px, ${y1}px) scale(.9)` }], { duration: 950, easing: 'ease-in-out', fill: 'forwards' });
  return new Promise((res) => { a.onfinish = () => { el.remove(); slot.classList.add('got'); S.pearls = (S.pearls || 0) + 1; sfx.collect(S.pearls); res(); }; });
}

// ---------------------------------------------------------------- kindness: each friend has lost something, and finding it IS the reading question
async function kindness(f) {
  const n = f.need;
  await ui.bubble(`${f.emoji} ${n.emoji} \u2753`, n.lost, f.voice, true, { priority: 2, minMs: 1600 });
  if (learn.on && !learn.bedtime) { ui.hideBubble(); await ask(makeReadingQuestion(activeId()), activeId()); }
  // there it is, half buried in the sand right here! up it pops, and the heroine swims it over to her friend
  const item = emojiSprite(n.emoji, 1.8), hp = hero.root.position, start = hp.clone().addScaledVector(G.pathTan(S.u), 1.6), mid = hp.clone().add(upBy(2.4)), to = f.u.root.position.clone().add(upBy(1.6));
  start.y -= 2; item.position.copy(start); G.scene.add(item); sfx.magic(); bubblesAt(start.clone(), 16);
  await anim(.7, (k) => item.position.lerpVectors(start, mid, k), ease.outBack);
  sparkleAt(mid, [0xffffff, 0xffe0f0, 0xfff0a0], 30, 4); await sleep(.35);
  await anim(.85, (k) => { item.position.lerpVectors(mid, to, k); item.position.y += Math.sin(k * Math.PI) * 1.2; });
  G.scene.remove(item); item.material.dispose();
  sparkleAt(to, f.burst, 60, 6); sfx.tada(); G.hop(f.u, .55, 1.5);
  await ui.bubble(`${G.cfg.hero.emoji} ${n.emoji} ${f.emoji}`, named(ME, (me) => `${me} gave ${f.name} ${n.what}!`, `You gave ${f.name} ${n.what}!`), 'hero', true, { priority: 2, minMs: 1600 });
  await ui.bubble(`${f.emoji} \u{1F496}`, named(ME, (n) => `Thank you, ${n}! You're so kind!`, "Thank you! You're so kind!"), f.voice, true, { priority: 2, minMs: 1300 });
  S.kind = (S.kind || 0) + 1; if (S.kind >= FRIENDS.length) earn(activeId(), 'kind-heart');
}

// ---------------------------------------------------------------- the anthem, and a read-along: each bar lights up a word she can read
function anthem() {
  const words = singWords(unitForLevel(levelOf(activeId(), 'reading')));
  preloadVoice([...new Set(words)].map((w) => `w_${w}`));
  S.song = playScore(ANTHEM, {
    onBar: (b, when) => { karaoke(words[b]); clipAt(`w_${words[b]}`, when + .02); },
    onEnd: () => { karaoke(null); S.song = null; playMusic('ocean', { fadeIn: 3 }); },          // back into the sea music, no silence
  });
}
function karaoke(word) {
  let el = document.getElementById('karaoke');
  if (!el) { el = document.createElement('div'); el.id = 'karaoke'; el.innerHTML = '<span class="kp"></span><span class="kw readable"></span>'; document.getElementById('ui').appendChild(el); }
  el.classList.toggle('hidden', !word || !!S.house);
  if (!word) return;
  el.querySelector('.kp').textContent = PIC[word] || ''; el.querySelector('.kw').textContent = word;
  el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
}

// ---------------------------------------------------------------- the Mermaid Palace: Lucy, the King and Queen, a lifetime of gifts
async function finale() {
  ui.bubble('\u{1F3F0} \u{1F451}', 'The Mermaid Palace! We made it!', 'hero'); sfx.fanfare();
  const tc = W.terrace, f = W.endT, sd = G.side(f);
  const a = hero.root.position.clone(), dest = tc.clone().addScaledVector(f, -3).add(upBy(HOVER + .3));
  S.speed = 1.2;
  await anim(2.4, (k) => { hero.root.position.lerpVectors(a, dest, k); hero.lookToward(f.x, f.z, .2); if (Math.random() < .5) bubblesAt(hero.root.position.clone(), 1); }); S.speed = 0;
  hero.lookToward(f.x, f.z, 1);
  // Lucy, her twin
  const la = lucy.root.position.clone(), ld = dest.clone().addScaledVector(sd, 3.8).add(upBy(.1));
  const lucySaid = ui.bubble('\u{1F9DC}‍♀️\u{1F9DC}‍♀️', named(ME, (n) => `${n}! It's me, Lucy! We're twins!`, "It's me, Lucy! We're twins!"), 'lucy', true, { priority: 2, minMs: 2000 });
  S.twinSpeed = 1.3; lucy.lookToward(ld.x - la.x, ld.z - la.z, 1);
  await anim(1.6, (k) => { lucy.root.position.lerpVectors(la, ld, k); lucy.lookToward(f.x, f.z, .1); }); S.twinSpeed = 0;
  sparkleAt(G.above(lucy, 1.4), [0xff9ed8, 0xffffff, 0xff5fa4], 80, 7); sfx.tada(); sfx.giggle();
  G.markMet(3); G.addStars(5); S.twinMet = true;                              // (Lucy's house opens)
  earn(activeId(), 'mermaid-palace');
  await G.hop(lucy, .55, 1.5); await G.hop(hero, .55, 1.5); await lucySaid; await sleep(.4);
  // the king and queen
  await ui.bubble('\u{1F451}', named(ME, (n) => `Welcome to the Mermaid Palace, ${n} and Lucy! Thank you for spreading so much love.`, 'Welcome to the Mermaid Palace! Thank you for spreading so much love.'), 'king', true, { priority: 2, minMs: 3000 }); await sleep(.4);
  await ui.bubble('\u{1F451}', 'You and your friends are so kind. We have gifts for you!', 'queen', true, { priority: 2, minMs: 2500 }); await sleep(.3);
  const gift = ui.bubble('\u{1F381} \u{1F496}', 'A lifetime supply of hair clips, toys, mermaid pets, and candy!', 'king', true, { priority: 2, minMs: 2500 });
  makeGifts(); sfx.magic(); sfx.fanfare();
  [king, queen].forEach((m) => sparkleAt(G.above(m, 3), [0xffd84d, 0xffffff, 0xff9ed8], 60, 7));
  await gift; await sleep(2.2);
}
/** the royal gifts and seahorse pets: built the first time, shown again (re-scattered) on every replay */
function makeGifts() {
  if (!S.giftKinds.length) buildGifts();
  const c = new THREE.Color(), tc = W.terrace, items = [];
  S.giftKinds.forEach((k) => { k.m.visible = true; for (let i = 0; i < k.n; i++) { c.set(k.cols[i % k.cols.length]); k.m.setColorAt(i, c); items.push({ k, i, a: rand(0, 6.28), r: rand(5, 14), h: rand(1, 11), sp: rand(.2, .5) * (Math.random() < .5 ? -1 : 1), s: rand(.8, 1.3), at: rand(0, 3.5), ph: rand(0, 6) }); } if (k.m.instanceColor) k.m.instanceColor.needsUpdate = true; });
  S.gifts = items; S.giftT = 0; S.giftOn = true; S.giftCenter = tc.clone().addScaledVector(W.endT, 1);
  if (!S.petsOn) { S.pets.forEach((p, i) => { p.root.visible = true; p.root.position.copy(tc).add(upBy(3 + i * .4)); }); S.petsOn = true; }   // (on a replay they're already with her)
}
function buildGifts() {
  const mk1 = (geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.castShadow = false; G.scene.add(m); return m; };
  const std = (o = {}) => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4, metalness: .1, ...o });
  const lolly = mergeGeometries([new THREE.SphereGeometry(.55, 14, 10).scale(1, 1, .25).translate(0, .9, 0), new THREE.CylinderGeometry(.06, .06, 1.4, 6).translate(0, .1, 0)]);
  const bear = mergeGeometries([new THREE.SphereGeometry(.55, 12, 10), new THREE.SphereGeometry(.38, 12, 10).translate(0, .75, 0), new THREE.SphereGeometry(.14, 8, 6).translate(-.28, 1.05, 0), new THREE.SphereGeometry(.14, 8, 6).translate(.28, 1.05, 0)]);
  const kinds = [
    { m: mk1(heartGeo(.6, .22), 40, std({ emissive: 0xff3a8c, emissiveIntensity: .25 })), n: 40, cols: [0xff5fa4, 0xff8fc8, 0xff7ec0, 0xffb0d8] },     // hair clips
    { m: mk1(lolly, 34, std({ roughness: .3 })), n: 34, cols: [0xff6fb5, 0xffd84d, 0x62e0d0, 0xb07cff, 0xff9f4d] },                             // candy
    { m: mk1(stripedGeo(new THREE.SphereGeometry(.7, 16, 12), RAINBOW), 14, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .4 })), n: 14, cols: [0xffffff] },   // beach balls
    { m: mk1(bear, 12, std({ roughness: .7 })), n: 12, cols: [0xffc8a0, 0xffe0f0, 0xd8c0ff, 0xc0f0ff] },                                              // teddy toys
  ];
  S.giftKinds = kinds;
  for (let i = 0; i < 6; i++) { const p = createSeahorse(pick([0xffb04a, 0xff7ab8, 0x7be0d0, 0xb07cff, 0xffd84d])); p.root.scale.setScalar(1.1); G.scene.add(p.root); S.pets.push(p); }
}
const gdum = new THREE.Object3D();
function updateGifts(dt, t) {
  if (!S.giftOn || !S.giftKinds.length) return;
  S.giftT += dt; const c = S.giftCenter;
  S.gifts.forEach((g) => {
    const k = clamp((S.giftT - g.at) / 1.2, 0, 1), a = g.a + t * g.sp;
    gdum.position.set(c.x + Math.cos(a) * g.r, c.y + g.h * ease.out(k) + Math.sin(t * 1.2 + g.ph) * .5, c.z + Math.sin(a) * g.r);
    gdum.rotation.set(t * .6 + g.ph, t * .9 + g.ph, 0); gdum.scale.setScalar(g.s * k); gdum.updateMatrix(); g.k.m.setMatrixAt(g.i, gdum.matrix);
  });
  S.giftKinds.forEach((k) => (k.m.instanceMatrix.needsUpdate = true));
}
// the seahorse pets stay the heroine's: on the next adventure they swim along in a little flock just behind her, on the side
// away from the camera (so none ever swims into the shot), the later ones lagging a little so the flock trails her.
// At the palace they swim in a line that circles her, each one behind the one ahead.
const PET_GAP = 1.6, _orb = new THREE.Vector3(), _pt = new THREE.Vector3(), _away = new THREE.Vector3();
const turnTo = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
/** pet i's place in the travelling flock: two staggered columns behind her, on the far side from the camera */
function petSlot(i, t, out) {
  const hp = hero.root.position; G.side(S.dirS, _away).multiplyScalar(-1);
  return out.copy(hp).addScaledVector(S.dirS, -.6 - i * .55).addScaledVector(_away, 2.4 + (i % 2) * 1.1).add(upBy(1.3 + i * .28 + Math.sin(t * 1.6 + i) * .25));
}
function updatePets(dt, t) {
  if (!S.petsOn || !dt) return;
  const hp = hero.root.position;
  if (S.petsSnap) { S.petsSnap = false; S.pets.forEach((p, i) => { petSlot(i, t, p.root.position); p.prev = p.root.position.clone(); }); return; }   // a replay: there at once
  const circling = S.mode === 'finale';
  if (circling) _orb.set(hp.x + Math.cos(t * .55) * 4.4, hp.y + 2.2 + Math.sin(t * 1.3) * .3, hp.z + Math.sin(t * .55) * 4.4);
  S.pets.forEach((p, i) => {
    const pos = p.root.position, prev = p.prev || (p.prev = pos.clone());
    if (!circling) petSlot(i, t, _pt);
    else if (i === 0) _pt.copy(_orb);
    else { const ahead = S.pets[i - 1].root.position; _pt.subVectors(pos, ahead); const d = _pt.length() || 1; _pt.multiplyScalar(PET_GAP / d).add(ahead).add(upBy(Math.sin(t * 2 + i) * .12)); }
    pos.lerp(_pt, 1 - Math.exp(-(circling ? 5 : 6 - i * .5) * dt));
    const d = pos.distanceTo(_pt); if (!circling && d > 3) pos.lerp(_pt, 1 - 3 / d);   // never left far behind (a dolphin ride is fast)
    const mx = pos.x - prev.x, mz = pos.z - prev.z, face = Math.hypot(mx, mz) / dt > .5 ? Math.atan2(mx, mz) : circling ? Math.atan2(hp.x - pos.x, hp.z - pos.z) : Math.atan2(S.dirS.x, S.dirS.z);
    p.root.rotation.y = turnTo(p.root.rotation.y, face, 1 - Math.exp(-6 * dt)); prev.copy(pos);
    p.update(t);
  });
}

G.start();
