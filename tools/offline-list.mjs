// tools/offline-list.mjs — after `vite build`: writes dist/offline.json, the files the service worker does NOT install up front,
// in groups a game can ask for (src/engine/offline.js). A group is a folder under assets/ ("derby", "match", "hdr" …), the
// Puzzle Shelf art ("shelf-art", "shelf-stickers"), or the voice clips by speaker ("voice:announcer" …).
//   node tools/offline-list.mjs            writes the file and prints the groups with their sizes
import fs from 'node:fs';
import path from 'node:path';
const DIST = path.resolve(import.meta.dirname, '../dist');
const INSTALLED = ['assets', 'emoji', 'vehicles'];   // folders the service worker installs itself (vite.config.js globPatterns); assets/<folder>/ is handled above
const groups = {};
const add = (g, rel, bytes) => { (groups[g] ||= { bytes: 0, files: [] }); groups[g].bytes += bytes; groups[g].files.push(rel); };
const walk = (rel) => { for (const e of fs.readdirSync(path.join(DIST, rel), { withFileTypes: true })) { const p = rel ? `${rel}/${e.name}` : e.name; if (e.isDirectory()) walk(p); else file(p); } };
function file(p) {
  const bytes = fs.statSync(path.join(DIST, p)).size, parts = p.split('/');
  if (parts[0] === 'voice') return add(`voice:${parts[1].includes('_') ? parts[1].split('_')[0] : 'misc'}`, p, bytes);
  if (parts[0] === 'assets' && parts.length > 2) return add(parts[1], p, bytes);
  if (parts[0] === 'art') return add('shelf-art', p, bytes);
  if (parts[0] === 'stickers') return add('shelf-stickers', p, bytes);
  if (parts.length > 1 && !INSTALLED.includes(parts[0])) return add(parts[0], p, bytes);   // any other folder, under its own name
  // everything else (pages, code, fonts, the menu's pictures) is installed by the service worker itself
}
walk('');
// a speaker with only a handful of clips is not worth a group of its own: those go in voice:shared
for (const [k, g] of Object.entries(groups)) if (k.startsWith('voice:') && g.files.length < 8) { for (const f of g.files) add('voice:shared', f, 0); groups['voice:shared'].bytes += g.bytes; delete groups[k]; }
for (const g of Object.values(groups)) g.files.sort();
fs.writeFileSync(path.join(DIST, 'offline.json'), JSON.stringify({ v: 1, groups }));
const rows = Object.entries(groups).sort((a, b) => b[1].bytes - a[1].bytes);
const total = rows.reduce((s, [, g]) => s + g.bytes, 0), n = rows.reduce((s, [, g]) => s + g.files.length, 0);
console.log(rows.map(([k, g]) => `${(g.bytes / 1e6).toFixed(2).padStart(6)} MB ${String(g.files.length).padStart(5)} files  ${k}`).join('\n'));
console.log(`offline.json: ${rows.length} groups, ${n} files, ${(total / 1e6).toFixed(1)} MB kept on demand`);
