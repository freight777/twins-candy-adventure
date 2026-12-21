// The games menu. Offline support (the service worker) is added to every page by vite-plugin-pwa at build time.
import './engine/fonts.css';
import { holdGate } from './engine/gate.js';
import { allKids } from './learn/profile.js';
import { STICKERS } from './learn/stickers.js';
import { sfx, unlock } from './audio.js';
import { AVATARS, MAX_PLAYERS, active, activeId, addPlayer, isNewDevice, label, players, setActive, start, joinNames } from './engine/players.js';

// the heading: the typed names on this device ("Mia & Leo's Games"), or "Fun & Games". The last "&" is the easter egg below.
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
function heading() {
  const n = joinNames(), i = n.lastIndexOf(' & ');
  document.querySelector('h1').innerHTML = !n ? 'Fun <span id="amp">&amp;</span><br>Games'
    : i < 0 ? `${esc(n)}'s<br>Games` : `${esc(n.slice(0, i))} <span id="amp">&amp;</span> ${esc(n.slice(i + 3))}'s<br>Games`;
}
heading();

// (an easter egg) the "&" in the title: confetti, and all five heroes run across the screen
document.querySelector('h1').addEventListener('click', (e) => {
  if (e.target.id !== 'amp') return;
  unlock(); sfx.fanfare();
  ['\u{1F984}', '\u{1F9DC}‍♀️', '\u26BE', '\u{1F478}', '\u{1F36C}'].forEach((h, i) => setTimeout(() => {
    const p = document.createElement('div'); p.className = 'parade'; p.textContent = h; document.body.appendChild(p); setTimeout(() => p.remove(), 4400);
  }, i * 380));
  import('./engine/sticker.js').then(({ earn }) => earn(activeId(), 'egg-parade'));             // the parade sticker goes to whoever is playing
});

// ------------------------------------------------------------------------------------------------ who is playing (P2)
// A new device opens on "Who is playing?": a row of pictures, one tap and the child is in (nothing to read, nothing to type).
// After that the player's picture sits in the corner; tapping it shows every player on this device and a "+" to add one.
const me = document.getElementById('me');
const showMe = () => { const p = active(); me.textContent = p.avatar; me.setAttribute('aria-label', label(p) ? `Playing: ${label(p)}` : 'Who is playing'); };
function picker(first) {
  const box = document.createElement('div'); box.id = 'who'; box.setAttribute('role', 'dialog');
  const list = first ? AVATARS.map((a) => `<button data-a="${a}" aria-label="${a}">${a}</button>`).join('')
    : players().map((p) => `<button data-id="${p.id}" class="${p.id === activeId() ? 'on' : ''}" aria-label="${esc(label(p)) || 'Player'}">${p.avatar}${label(p) ? `<small>${esc(label(p))}</small>` : ''}</button>`).join('')
      + (players().length < MAX_PLAYERS ? '<button data-add="1" class="add" aria-label="Add a player">+</button>' : '');
  box.innerHTML = `<div class="who-card"><div class="who-q" aria-label="Who is playing?">${first ? '&#128075;' : ''}&#10067;</div><div class="who-list">${list}</div></div>`;
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b && !first && e.target === box) { box.remove(); return; } if (!b) return;
    unlock(); sfx.pop();
    if (b.dataset.a) start(b.dataset.a);
    else if (b.dataset.add) { const id = addPlayer(); if (id) setActive(id); }
    else setActive(b.dataset.id);
    box.remove(); showMe(); badges(); heading();
  });
  document.body.appendChild(box);
}
me.addEventListener('click', () => { unlock(); sfx.pop(); picker(false); });
showMe();
// a note for grown-ups in Safari when the games are not on the Home Screen (U5); ✕ hides it for good
{
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  let gone = false; try { gone = localStorage.getItem('ae:a2hs') === 'no'; } catch { /* private mode */ }
  const note = document.getElementById('a2hs');
  if (note && ios && !installed && !gone) {
    note.hidden = false; document.body.classList.add('a2hs-on');
    note.querySelector('button').addEventListener('click', () => { note.hidden = true; document.body.classList.remove('a2hs-on'); try { localStorage.setItem('ae:a2hs', 'no'); } catch { /* private mode */ } });
  }
}
if (isNewDevice()) picker(true);

// each game card wears a gold dot for every sticker found in that game (by any player on this device)
function badges() {
  document.querySelectorAll('.game .badge').forEach((b) => b.remove());
  const got = new Set(allKids().flatMap(([, k]) => k.stickers.map((id) => id)));
  ['candy', 'uni', 'mermaid', 'derby', 'princess', 'plinko', 'match', 'shelf', 'claw', 'books'].forEach((g) => {
    const n = STICKERS.filter((s) => s.game === g && got.has(s.id)).length, card = document.querySelector(`.game.${g}`);
    if (n && card) card.insertAdjacentHTML('beforeend', `<span class="badge" aria-label="${n} stickers">${'<i></i>'.repeat(n)}</span>`);
  });
}
badges();
// the grown-ups progress page: hold the gear for 2 seconds (kids mash; they don't hold still)
holdGate(document.getElementById('grownups'), () => { location.href = './progress.html'; });
