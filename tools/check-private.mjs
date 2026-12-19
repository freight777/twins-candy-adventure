// tools/check-private.mjs — nothing private in what gets published.
// The words to keep out (names, nicknames, a street, a school) are NOT in this file or anywhere in the repository. They come from
//   .private-words   one word or phrase per line, next to package.json, git-ignored; or
//   PRIVATE_WORDS    the same list separated by commas (for CI: a repository secret).
// It reads every text file that is published or pushed (source, pages, tools, tests, docs, workers, and dist if it is there),
// and the NAME of every file (a recording called hello_<name>.mp3 is a leak too). A hit prints the file and line with the word
// masked, and the run fails. With no list it says so and passes, so a clone without the list still builds.
//   node tools/check-private.mjs            everything
//   node tools/check-private.mjs dist       only the built site
//   node tools/check-private.mjs --all      every hit (the default stops printing at 200)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2), ALL = args.includes('--all'), only = args.find((a) => !a.startsWith('--'));
const listFile = path.join(ROOT, '.private-words');
const raw = (process.env.PRIVATE_WORDS ? process.env.PRIVATE_WORDS.split(',') : fs.existsSync(listFile) ? fs.readFileSync(listFile, 'utf8').split(/\r?\n/) : []);
const words = [...new Set(raw.map((w) => w.trim().toLowerCase()).filter((w) => w && !w.startsWith('#')))];
if (!words.length) { console.log('check-private: no list (.private-words or PRIVATE_WORDS), nothing checked'); process.exit(0); }

const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// a word counts when it stands alone or is glued by _ - or camelCase (hello_name.mp3, nameScore); not inside a longer word
const re = new RegExp(`(?<![a-z])(?:${words.map(esc).join('|')})(?![a-z])`, 'gi');
const mask = (w) => w[0] + '*'.repeat(Math.max(2, w.length - 1));
const SKIP_DIR = new Set(['node_modules', '.git', '.cache', 'shots', 'coverage', 'raw-assets']);
const TEXT = /\.(js|mjs|cjs|ts|json|html|css|md|txt|svg|yml|yaml|toml|cmd|sh|webmanifest|xml)$/i;
const roots = only ? [only] : ['src', 'public', 'tools', 'tests', 'docs', 'workers', '.github', 'dist'];
const top = only ? [] : fs.readdirSync(ROOT).filter((f) => fs.statSync(path.join(ROOT, f)).isFile() && f !== '.private-words');

const hits = [];
const check = (rel) => {
  const base = path.basename(rel).replace(/([a-z])([A-Z])/g, '$1 $2');
  for (const m of base.matchAll(re)) hits.push(`${rel.replace(re, (w) => mask(w))}  (file name: ${mask(m[0])})`);
  if (!TEXT.test(rel)) return;
  const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (!re.test(text)) return; re.lastIndex = 0;
  text.split(/\r?\n/).forEach((line, i) => { const found = [...line.replace(/([a-z])([A-Z])/g, '$1 $2').matchAll(re)]; if (found.length) hits.push(`${rel.replace(re, (w) => mask(w))}:${i + 1}  ${[...new Set(found.map((m) => mask(m[0])))].join(', ')}`); });
};
const walk = (rel) => {
  const abs = path.join(ROOT, rel); if (!fs.existsSync(abs)) return;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIR.has(e.name)) { for (const m of e.name.matchAll(re)) hits.push(`${path.join(rel, e.name).replace(re, (w) => mask(w))}/  (folder name: ${mask(m[0])})`); walk(path.join(rel, e.name)); } }
    else check(path.join(rel, e.name));
  }
};
roots.forEach(walk); top.forEach(check);
if (hits.length) {
  const files = new Set(hits.map((h) => h.split(/:\d+ | {2}\(/)[0]));
  console.log((ALL ? hits : hits.slice(0, 200)).join('\n')); if (!ALL && hits.length > 200) console.log(`… and ${hits.length - 200} more (--all prints them)`);
  console.error(`\ncheck-private: ${hits.length} places in ${files.size} files still carry a private word`);
  process.exit(1);
}
console.log(`check-private ok (${words.length} words, nothing found)`);
