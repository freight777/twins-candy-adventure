// Grown-ups progress page: a read-out of the on-device learning profile (src/learn/profile.js) plus the learning settings.
import './engine/fonts.css';
import './progress.css';
import { fluentPage } from './engine/fluent.js';
import { allKids, settings, saveSettings, resetKid, forgetKid, MAX } from './learn/profile.js';
import { players, playerById, addPlayer, removePlayer, rename, setAvatar, AVATARS, MAX_PLAYERS, NAME_MAX, label as playerLabel } from './engine/players.js';
import { UNITS, unitLabel } from './learn/code.js';
import { holdGate } from './engine/gate.js';
import { voice, unlock, setVoices, voicesEnabled, isMuted, setMuted } from './audio.js';
import { keep, status } from './engine/offline.js';
import { makeBackup, readBackup, restoreBackup, keepForGood, ourKeys } from './engine/backup.js';

const $ = (s) => document.querySelector(s);
fluentPage();
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** a player as a grown-up sees them: the typed name, or "Player 2" */
const nameOf = (who) => { const i = players().findIndex((p) => p.id === who); return playerLabel(playerById(who)) || `Player ${i + 1}`; };
const MATH = ['Unit 1: seeing and counting small groups (to 5)', 'Unit 2: counting and comparing to 10', 'Unit 4: adding within 5 with objects', 'Unit 4: adding and taking away within 10',
  'Unit 5: making 10 and breaking numbers apart', 'Unit 6: teen numbers as ten and some more', 'Fluency: adding within 5 by heart'];
/** item ids -> words a parent understands */
const LABEL = {
  snd: (x) => `first sound /${x}/`, blend: (x) => `blending "${x}"`, word: (x) => `finding the word "${x}"`, read: (x) => `reading "${x}"`, tricky: (x) => `Tricky Word "${x}"`, name: (x) => `letter name ${x}`,
  subit: (x) => `seeing ${x} at a glance`, count: (x) => `counting ${x}`, cmp: (x) => (x === 'close' ? 'comparing close amounts' : 'comparing amounts'), add: (x) => `adding to ${x}`, take: (x) => `taking away from ${x}`,
  m10: (x) => `${x} and how many make 10`, brk: (x) => `breaking ${x} apart`, teen: (x) => `${x} as ten and ${x - 10}`, flu: (x) => `${x} by heart`,
};
const label = (id) => { const [k, v] = id.split(':'); return (LABEL[k] || ((x) => id))(v); };
const ago = (t) => { if (!t) return 'not yet'; const m = Math.round((Date.now() - t) / 60000); return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`; };
const dots = (hist) => hist.map((h) => (h ? '●' : '○')).join(' ') || '–';

/** the Claw Machine's toy shelf for one child (kept on this device by src/claw/game.js) */
function clawLine(who) {
  let all = [], best = [];
  try { all = JSON.parse(localStorage.getItem(`clawShelf:${who}`) || '[]'); } catch { /* none */ }
  for (const th of ['unicorn', 'mermaid']) for (const lv of ['easy', 'medium', 'hard']) { const v = +(localStorage.getItem(`clawBest:${who}:${th}:${lv}`) || 0); if (v) best.push(`${th} ${lv} ${v}`); }
  if (!all.length && !best.length) return '';
  const kinds = new Set(all.map((r) => r.k)).size, gold = all.filter((r) => r.g).length;
  return `<p class="meta"><b>Claw Machine:</b> ${all.length} toys on the shelf &middot; ${kinds} of 14 kinds &middot; ${gold} golden${best.length ? ` &middot; best games: ${best.join(', ')}` : ''}</p>`;
}

function kidCard(who, k) {
  const items = Object.entries(k.items);
  const working = items.filter(([, it]) => it.seen > 0 && it.box < 3).sort((a, b) => a[1].box - b[1].box || b[1].seen - a[1].seen).slice(0, 10);
  const mastered = items.filter(([, it]) => it.box >= 3).sort((a, b) => b[1].last - a[1].last).slice(0, 10);
  const list = (rows, empty) => (rows.length ? `<ul>${rows.map(([id, it]) => `<li>${label(id)} <span class="box b${it.box}" title="box ${it.box} of 4">${'★'.repeat(it.box)}${'☆'.repeat(4 - it.box)}</span></li>`).join('')}</ul>` : `<p class="note">${empty}</p>`);
  const el = document.createElement('article'); el.className = 'kid';
  const p = playerById(who);
  el.innerHTML = `<h2><span class="av">${p.avatar}</span> ${esc(nameOf(who))}</h2>
    <div class="who-edit">
      <label>Name (stays on this device) <input class="name" maxlength="${NAME_MAX}" value="${esc(p.name)}" placeholder="no name" autocomplete="off"></label>
      <div class="avatars" role="radiogroup" aria-label="Picture">${AVATARS.map((a) => `<button type="button" class="${a === p.avatar ? 'on' : ''}" data-a="${a}">${a}</button>`).join('')}</div>
    </div>
    <p class="meta">${k.sessions} games played &middot; last played ${ago(k.lastPlayed)} &middot; ${k.stickers.length} stickers</p>
    <div class="levels">
      <div><b>Reading</b> level ${k.reading.level} of ${MAX.reading}<br><span>${unitLabel(k.reading.level)}</span><br><small>last answers: ${dots(k.reading.hist)}</small></div>
      <div><b>Math</b> level ${k.math.level} of ${MAX.math}<br><span>${MATH[k.math.level]}</span><br><small>last answers: ${dots(k.math.hist)}</small></div>
    </div>
    ${clawLine(who)}
    <div class="cols"><div><h3>Working on</h3>${list(working, 'Nothing yet.')}</div><div><h3>Recently mastered</h3>${list(mastered, 'Keep playing!')}</div></div>
    <button class="reset" type="button">Hold to reset ${esc(nameOf(who))}</button>${players().length > 1 ? `<button class="reset remove" type="button">Hold to remove ${esc(nameOf(who))}</button>` : ''}`;
  holdGate(el.querySelector('.reset'), () => { resetKid(who); render(); });
  const rm = el.querySelector('.remove'); if (rm) holdGate(rm, () => { forgetPlayer(who); render(); });
  el.querySelector('.name').addEventListener('change', (e) => { rename(who, e.target.value); render(); });
  el.querySelectorAll('.avatars button').forEach((b) => b.addEventListener('click', () => { setAvatar(who, b.dataset.a); render(); }));
  return el;
}

/** a player leaves the device: their profile, and every game's saves that are theirs alone */
function forgetPlayer(who) {
  const first = players()[0].id; if (!removePlayer(who)) return;
  forgetKid(who);
  try {
    for (const k of Object.keys(localStorage)) if (k === `clawShelf:${who}` || k.startsWith(`clawBest:${who}:`) || k === `sm.v1:${who}` || k === `ps.v1:${who}`) localStorage.removeItem(k);
    // player one's Match and Shelf saves live under the plain keys (engine/players.js keyFor): when player one goes, the new
    // player one's own saves move there, so nobody inherits somebody else's map
    if (who === first) { const next = players()[0].id; for (const base of ['sm.v1', 'ps.v1']) { const mine = localStorage.getItem(`${base}:${next}`); if (mine != null) localStorage.setItem(base, mine); else localStorage.removeItem(base); localStorage.removeItem(`${base}:${next}`); } }
  } catch { /* blocked */ }
}
function render() {
  const box = $('#kids'); box.innerHTML = '';
  for (const [who, k] of allKids()) box.appendChild(kidCard(who, k));
  if (players().length < MAX_PLAYERS) {
    const add = document.createElement('button'); add.type = 'button'; add.className = 'add-player'; add.textContent = '+ Add a player';
    add.onclick = () => { addPlayer(); render(); }; box.appendChild(add);
  }
}

/** a settings row: label + buttons that cycle through options */
function row(title, get, set, options) {
  const r = document.createElement('div'); r.className = 'row';
  const b = document.createElement('button'); b.type = 'button';
  const show = () => { const v = get(), o = options.find((x) => String(x[0]) === String(v)) || options[0]; b.textContent = o[1]; };
  b.onclick = () => { const i = options.findIndex((x) => String(x[0]) === String(get())); set(options[(i + 1) % options.length][0]); saveSettings(); show(); };
  r.append(Object.assign(document.createElement('span'), { textContent: title }), b); show();
  return r;
}
function settingsUI() {
  const s = $('#settings'), lv = [['auto', 'auto (follows her answers)'], ...[0, 1, 2, 3, 4, 5, 6].map((n) => [n, `pinned at level ${n}`])];
  s.append(
    row('Questions in the games', () => settings.on, (v) => (settings.on = v), [[true, 'on'], [false, 'off']]),
    row('Bedtime mode \u{1F319}', () => !!settings.bedtime, (v) => (settings.bedtime = v), [[false, 'off'], [true, 'on: softer, quieter, no questions']]),
    row('Ask a question', () => settings.every, (v) => (settings.every = v), [[1, 'every turn'], [2, 'every 2nd turn'], [3, 'every 3rd turn']]),
    row('Questions per game (most)', () => settings.maxPerSession, (v) => (settings.maxPerSession = v), [[6, '6'], [12, '12'], [20, '20']]),
    row('Reading level', () => settings.level, (v) => (settings.level = v), lv),
    row('Math level', () => settings.mathLevel, (v) => (settings.mathLevel = v), lv),
    row('Brand-new items', () => settings.scaffoldNew !== false, (v) => (settings.scaffoldNew = v), [[true, 'answer glows softly'], [false, 'no hint']]),
    row('Sound (every game)', () => !isMuted(), (v) => setMuted(!v), [[true, 'on'], [false, 'off']]),
    row('Voices (every game)', () => voicesEnabled(), (v) => setVoices(v), [[true, 'on'], [false, 'off']]),
  );
}
function soundsUI() {
  const box = $('#sounds');
  for (const u of UNITS) for (const snd of u.sounds) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'readable'; b.textContent = snd.replace('_e', '-e');
    b.title = `Unit ${u.u}`; b.onclick = () => { unlock(); voice(`snd_${snd}`, { priority: 2 }); };
    box.appendChild(b);
  }
}
/** U1: every game's files on this device ahead of time, with a bar */
async function offlineUI() {
  const st = $('#offline-status'), btn = $('#offline-keep'), bar = $('#offline-bar');
  const mb = (b) => `${Math.max(1, Math.round(b / 1e6))} MB`;
  const show = async () => {
    const s = await status(['*']);
    if (!s.files) { st.textContent = 'Not available here (open the installed app, or the website after it has loaded once).'; btn.hidden = true; return; }
    btn.textContent = `Keep every game for offline (${mb(s.bytes)})`;
    st.textContent = s.kept >= s.files ? 'Every game is kept on this device.' : `${Math.round((100 * s.kept) / s.files)} % kept on this device.`;
    btn.disabled = s.kept >= s.files;
  };
  btn.onclick = async () => {
    btn.disabled = true; bar.hidden = false;
    const r = await keep(['*'], { onProgress: (done, all) => { bar.max = all; bar.value = done; } });
    bar.hidden = true; await show();
    if (r.failed) st.textContent += ` ${r.failed} files could not be fetched; try again with a better connection.`;
  };
  show().catch(() => { st.textContent = 'Not available here.'; btn.hidden = true; });
}
/** U5: keep the data for good where the browser allows it, and a backup file to save and put back */
async function backupUI() {
  const st = $('#backup-status'), file = $('#backup-file');
  const kept = await keepForGood();
  st.textContent = kept ? 'This device keeps the progress for good.' : "Safari can clear a website's data after a few weeks unused: add the games to the Home Screen, and save a backup now and then.";
  $('#backup-save').onclick = () => {
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([makeBackup()], { type: 'application/json' }));
    a.href = url; a.download = `games-backup-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    st.textContent = `Backup saved (${ourKeys().length} things remembered).`;
  };
  $('#backup-load').onclick = () => file.click();
  file.onchange = async () => {
    const f = file.files[0]; file.value = ''; if (!f) return;
    try {
      const b = readBackup(await f.text()), when = b.at ? b.at.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : 'an unknown day';
      if (!confirm(`Replace the progress on this device with the backup from ${when}? What is here now will be gone.`)) return;
      restoreBackup(b); location.reload();
    } catch (e) { st.textContent = e.message; }
  };
}
render(); settingsUI(); soundsUI(); offlineUI(); backupUI();
