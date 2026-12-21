// The Library's word rules: what a child at the end of CKLA Kindergarten Unit 5 can read alone, and how a word is sounded out.
// Pure functions (no DOM), shared by the reader (src/books/reader.js) and the checker (tests/books.test.js).
//   - every letter but q has been taught (Units 3-5), each with its one short sound; tricky words are known by heart
//   - a word is decodable when it has ONE short vowel, no digraph (sh, ch, th, ck, ng, qu, wh, ph), no double letter,
//     no vowel+r / vowel+w / vowel+y team, and does not end in its vowel (go, he, so say the vowel's NAME)
//   - 2-3 letters is the comfort zone; a 4-letter word with a consonant blend (stop, jump, dogs) is a "stretch" word, allowed
//     only in books marked stretch, and only about one word in ten
import { UNITS } from '../learn/code.js';

export const UNIT = 5;
export const TRICKY = new Set(UNITS.filter((u) => u.u <= UNIT).flatMap((u) => u.tricky));   // one two three a the blue yellow look
const VOWELS = 'aeiou';
const isV = (c) => VOWELS.includes(c);
const BANNED_PAIRS = ['sh', 'ch', 'th', 'ck', 'ng', 'qu', 'wh', 'ph', 'gh', 'kn', 'wr'];
/** short-vowel spellings that still do not say the short sound (put, son, was ...) and soft g (gem) */
const NOT_SHORT = new Set(['put', 'son', 'won', 'ton', 'of', 'was', 'wad', 'wan', 'wat', 'kind', 'find', 'mind', 'wild', 'mild', 'cold', 'gold', 'hold', 'bold', 'fold', 'told', 'sold', 'most', 'post', 'host', 'pint', 'both', 'what', 'gem', 'gin', 'gel', 'gist']);
/** 's' says /z/ after a voiced sound at the end of a word (is, has, dogs); "bus", "yes", "us", "this" stay /s/ */
const S_AS_S = new Set(['us', 'yes', 'bus', 'gas', 'sis', 'plus', 'pus']);
const VOICED = new Set([...'bdglmnrvaeiou']);

/** words and pictures of one line of text. Pictures are written {name}; everything else is words and punctuation. */
export function tokens(text) {
  const out = [];
  for (const m of String(text).matchAll(/\{([a-z_]+)\}|([a-z]+)|([^a-z{}\s]+)|(\s+)/gi)) {
    if (m[1]) out.push({ pic: m[1] });
    else if (m[2]) out.push({ word: m[2] });
    else if (m[3]) out.push({ punct: m[3] });
    else out.push({ space: true });
  }
  return out;
}

/** 'easy' (2-3 letters, decodable), 'stretch' (4 letters with a blend), 'tricky', or null (a child at this level cannot read it) */
export function kind(word) {
  if (TRICKY.has(word)) return 'tricky';
  if (word !== word.toLowerCase() || !/^[a-z]+$/.test(word)) return null;
  if (word.includes('q') || NOT_SHORT.has(word)) return null;
  const vowelAt = [...word].map((c, i) => (isV(c) ? i : -1)).filter((i) => i >= 0);
  if (vowelAt.length !== 1) return null;                                // one vowel only: no teams, no magic e
  const v = vowelAt[0];
  if (v === word.length - 1) return null;                              // ends in its vowel: go, he, me, ha
  const after = word[v + 1];
  if ('rwyh'.includes(after)) return null;                             // car, her, cow, saw, day, toy, oh
  for (let i = 0; i < word.length - 1; i++) {
    const two = word.slice(i, i + 2);
    if (two[0] === two[1]) return null;                                // double letters: Unit 8
    if (BANNED_PAIRS.includes(two)) return null;                       // digraphs: Units 7-8
  }
  if (/c[ei]/.test(word)) return null;                                  // soft c (cent); soft g words are listed in NOT_SHORT
  if (word.length === 1) return null;                                  // single letters: only "a", a tricky word
  if (word.length <= 3) return 'easy';
  if (word.length === 4) return 'stretch';
  return null;
}

/** the sound clips a word is sounded out with: one per letter (snd_c, snd_a, snd_t); final s after a voiced sound is /z/ */
export function sounds(word) {
  const w = word.toLowerCase();
  return [...w].map((c, i) => {
    if (c === 's' && i === w.length - 1 && i > 0 && VOICED.has(w[i - 1]) && !S_AS_S.has(w)) return 'snd_z';
    return `snd_${c}`;
  });
}

/** every word of a book (titles included) with its kind, for the checker and the grown-ups' word list */
export function wordsOf(book) {
  const lines = [book.title, ...book.pages.map((p) => p.text)];
  return lines.flatMap((t) => tokens(t).filter((x) => x.word).map((x) => ({ word: x.word, kind: kind(x.word) })));
}
export function picsOf(book) {
  const lines = [book.title, ...book.pages.map((p) => p.text)];
  return lines.flatMap((t) => tokens(t).filter((x) => x.pic).map((x) => x.pic));
}
