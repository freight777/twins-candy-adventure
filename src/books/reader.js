// The Little Library: books a child reads alone (src/books/books.js). Tap a word and it is SOUNDED OUT, letter by letter, with
// each letter lighting up; the whole word is never said (that is the reader's job). Tap a picture and it says its name: the
// pictures stand in for the words too long to sound out yet. Tricky words just wiggle. Works offline: the page and code are
// installed by the service worker, the pictures are the device's own emoji, and the letter sounds are kept on first open.
import '../engine/shell.css';
import './books.css';
import confetti from 'canvas-confetti';
import { BOOKS } from './books.js';
import { PICS } from './pics.js';
import { tokens, kind, sounds } from './decode.js';
import { DRAWINGS } from './drawings.js';
import { unlock, voice, preloadVoice, stopSpeech, sfx } from '../audio.js';
import { soundSay } from '../learn/reading.js';
import { keyFor, activeId } from '../engine/players.js';
import { earn } from '../engine/sticker.js';
import { tapHome } from '../engine/gate.js';
import { keepGame } from '../engine/offline.js';

const $ = (s) => document.querySelector(s);
const KEY = keyFor('ae:books');
const done = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const MARKS = keyFor('ae:books:at');                    // the bookmark: the page each unfinished book was left on
const marks = (() => { try { return JSON.parse(localStorage.getItem(MARKS)) || {}; } catch { return {}; } })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); localStorage.setItem(MARKS, JSON.stringify(marks)); } catch { /* private mode */ } };
keepGame('books');                                        // letter sounds and picture names, kept for the plane
tapHome($('#home'));

/** a picture as HTML: the emoji, or one of the little drawings ({axolotl}) */
const picHTML = (k) => (DRAWINGS[k] ? `<span class="draw">${DRAWINGS[k]}</span>` : PICS[k][0]);
/** an art string: emoji and {drawings} side by side */
const artHTML = (s) => String(s).split(/(\{[a-z_]+\})/).filter(Boolean).map((p) => {
  const m = p.match(/^\{([a-z_]+)\}$/);
  if (m) return `<i>${picHTML(m[1])}</i>`;
  return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(p)].map((g) => `<i>${g.segment}</i>`).join('');
}).join('');
/** a line of text: every word a button made of letters, every picture a button */
const tokenHTML = (x) => {
  if (x.word) return `<b class="w ${kind(x.word)}" data-w="${x.word}">${[...x.word].map((c) => `<u>${c}</u>`).join('')}</b>`;
  if (x.pic) return `<b class="pic" data-pic="${x.pic}" aria-label="${PICS[x.pic][1]}">${picHTML(x.pic)}</b>`;
  return `<span class="p">${x.punct}</span>`;
};
/** dialogue in curly quotes; a word and the punctuation touching it ("bop!", “yes) never split across lines */
const textHTML = (t) => {
  const groups = [[]];
  for (const x of tokens(String(t).replace(/"([^"]*)"/g, '“$1”'))) { if (x.space) groups.push([]); else groups.at(-1).push(tokenHTML(x)); }
  return groups.filter((g) => g.length).map((g) => (g.length > 1 ? `<span class="nb">${g.join('')}</span>` : g[0])).join(' ');
};

// ---------------------------------------------------------------- the shelf
function shelf() {
  const card = (b) => `<button class="cover scene-${b.scene}" data-id="${b.id}">
      <span class="c-art">${artHTML(b.cover)}</span>
      <span class="c-title readable" data-nofluent>${textHTML(b.title)}</span>
      ${done[b.id] ? '<span class="c-star">⭐</span>' : ''}${marks[b.id] ? `<span class="c-mark" aria-label="bookmark">🔖</span><span class="c-prog"><b style="width:${Math.round((100 * marks[b.id]) / b.pages.length)}%"></b></span>` : ''}</button>`;
  $('#set0').innerHTML = BOOKS.filter((b) => b.game).map(card).join('');                 // stories from their own games
  $('#set1').innerHTML = BOOKS.filter((b) => !b.game && !b.stretch).map(card).join('');
  $('#set2').innerHTML = BOOKS.filter((b) => !b.game && b.stretch).map(card).join('');
}
$('#shelf').addEventListener('click', (e) => {
  const c = e.target.closest('.cover'); if (!c) return;
  unlock(); sfx.pop(); open(c.dataset.id, marks[c.dataset.id] || 0);   // a long book opens where it was left
});

// ---------------------------------------------------------------- reading
let book = null, page = 0;
function open(id, at = 0) {
  book = BOOKS.find((b) => b.id === id); if (!book) return;
  $('#shelf').hidden = true; $('#reader').hidden = false;
  $('#reader').className = `scene-${book.scene}`;
  history.replaceState(null, '', `#${id}`);
  show(at);
}
function closeBook() {
  stopSpeech(); book = null; $('#reader').hidden = true; $('#shelf').hidden = false;
  history.replaceState(null, '', location.pathname); shelf();
}
/** page n of the book; n === pages.length is "the end" */
function show(n) {
  stopSpeech();
  const pages = book.pages; page = Math.max(0, Math.min(pages.length, n));
  const end = page === pages.length;
  $('#dots').innerHTML = `<b style="width:${(100 * page) / pages.length}%"></b>`;   // how far through the book
  if (end) delete marks[book.id]; else if (page > 0) marks[book.id] = page; else delete marks[book.id];
  save();
  $('#prev').style.visibility = page > 0 ? 'visible' : 'hidden';
  $('#next').style.visibility = end ? 'hidden' : 'visible';
  const card = $('#card'); card.classList.toggle('end', end);
  card.dataset.turn = page % 2 ? 'b' : 'a';                   // two readers take turns: orange page, pink page
  $('#turn').textContent = end ? '' : page % 2 ? '🧜‍♀️' : '🦄';
  if (end) {
    $('#art').innerHTML = `<i class="big">⭐</i>`;
    $('#text').innerHTML = `${textHTML('the end!')}<span class="again"><button id="again" aria-label="Read it again">🔁</button><button id="more" aria-label="More books">📚</button></span>`;
    done[book.id] = (done[book.id] || 0) + 1; save();
    sfx.tada(); voice('bk_you_read_it', { priority: 2 });
    const who = activeId();                                      // stickers: the first whole book, then every book
    setTimeout(() => { earn(who, 'book-first'); if (BOOKS.every((b) => done[b.id])) earn(who, 'book-all'); }, 2200);
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.45 }, colors: ['#ff9ad5', '#ffb347', '#8fe3ff', '#ffe066', '#c9a8ff'] });
  } else {
    $('#art').innerHTML = artHTML(pages[page].art);
    $('#text').innerHTML = textHTML(pages[page].text);
    const ids = [...new Set(tokens(pages[page].text).flatMap((x) => (x.word && kind(x.word) !== 'tricky' ? sounds(x.word) : x.pic ? [`bk_${x.pic}`] : [])))];
    preloadVoice(ids);                                          // the page's sounds ready before the first tap
  }
  $('#art').classList.remove('in'); void $('#art').offsetWidth; $('#art').classList.add('in');
}
const turn = (d) => { if (!book) return; const n = page + d; if (n < 0 || n > book.pages.length) return; unlock(); sfx.whoosh(0.35); show(n); };
$('#next').addEventListener('click', () => turn(1));
$('#prev').addEventListener('click', () => turn(-1));
$('#close').addEventListener('click', () => { unlock(); sfx.soft(); closeBook(); });
addEventListener('keydown', (e) => { if (!book) return; if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'Escape') closeBook(); });
// a swipe turns the page too
let sx = null, sy = 0;
$('#reader').addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
$('#reader').addEventListener('pointerup', (e) => {
  if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1);
});

// ---------------------------------------------------------------- tapping words and pictures
let lit = [];
const clearLit = () => { lit.forEach(clearTimeout); lit = []; document.querySelectorAll('#text u.on, #text .w.sounding').forEach((x) => x.classList.remove('on', 'sounding')); };
async function soundOut(el) {
  const w = el.dataset.w, ids = sounds(w), letters = [...el.querySelectorAll('u')];
  clearLit(); stopSpeech(); el.classList.add('sounding');
  const GAP = 0.3, bufs = await preloadVoice(ids);
  voice(ids, { priority: 2, gap: GAP, tag: 'soundout', fallback: [...w].map(soundSay).join(', ') });
  let t = 40;
  letters.forEach((u, i) => {
    lit.push(setTimeout(() => { letters.forEach((x) => x.classList.remove('on')); u.classList.add('on'); }, t));
    t += ((bufs[i]?.duration ?? 0.45) + GAP) * 1000;
  });
  lit.push(setTimeout(() => { letters.forEach((x) => x.classList.remove('on')); el.classList.remove('sounding'); }, t + 150));
}
$('#card').addEventListener('click', (e) => {
  if (e.target.closest('#again')) { unlock(); sfx.pop(); show(0); return; }
  if (e.target.closest('#more')) { unlock(); sfx.soft(); closeBook(); return; }
  const w = e.target.closest('.w'), p = e.target.closest('.pic');
  unlock();
  if (w && (w.classList.contains('tricky'))) { bounce(w); sfx.ting(); return; }   // known by heart: no help needed, just a twinkle
  if (w) { soundOut(w); return; }
  if (p) { bounce(p); clearLit(); stopSpeech(); voice(`bk_${p.dataset.pic}`, { priority: 2, fallback: PICS[p.dataset.pic][1] }); }
});
$('#art').addEventListener('click', (e) => { const i = e.target.closest('i'); if (!i) return; unlock(); bounce(i); sfx.boing(); });
function bounce(el) { el.classList.remove('bounce'); void el.offsetWidth; el.classList.add('bounce'); }

// ---------------------------------------------------------------- start
shelf();
const start = location.hash.slice(1);
if (start && BOOKS.some((b) => b.id === start)) open(start, marks[start] || 0);
if (import.meta.env.DEV) window.books = { open, show, closeBook, BOOKS, get page() { return page; } };
