// Keeping games for offline. The service worker installs the pages, the code, the fonts and the menu's pictures. Everything
// else is kept the first time it is used (vite.config.js runtimeCaching, cache "game-files"). keep() fetches whole groups ahead
// of time: a game calls it for its own groups when it is opened, and the grown-ups page calls it for everything.
const CACHE = 'game-files';
let listP = null;
const list = () => (listP ||= fetch(new URL('./offline.json', document.baseURI)).then((r) => (r.ok ? r.json() : { groups: {} })).catch(() => ({ groups: {} })));

/** names of groups: exact ("derby") or a prefix with a star ("voice:*") */
function pick(groups, names) {
  const out = [];
  for (const [g, v] of Object.entries(groups)) if (names.some((n) => (n.endsWith('*') ? g.startsWith(n.slice(0, -1)) : g === n))) out.push(...v.files);
  return [...new Set(out)];
}
/** what a set of groups weighs, and how much of it is already on the device */
export async function status(names = ['*']) {
  if (!('caches' in globalThis)) return { files: 0, kept: 0, bytes: 0 };
  const { groups } = await list(), cache = await caches.open(CACHE), files = pick(groups, names);
  let kept = 0; for (const f of files) if (await cache.match(new URL(f, document.baseURI))) kept++;
  const bytes = Object.entries(groups).filter(([g]) => names.some((n) => (n.endsWith('*') ? g.startsWith(n.slice(0, -1)) : g === n))).reduce((s, [, v]) => s + v.bytes, 0);
  return { files: files.length, kept, bytes };
}
/** fetch what is missing, a few at a time; never throws (a file that fails is simply tried again next time) */
export async function keep(names, { onProgress = null, parallel = 4, signal = null } = {}) {
  if (!('caches' in globalThis)) return { files: 0, kept: 0, failed: 0 };
  const { groups } = await list(), cache = await caches.open(CACHE), files = pick(groups, names);
  let done = 0, failed = 0, next = 0;
  const one = async () => {
    while (next < files.length && !signal?.aborted) {
      const url = new URL(files[next++], document.baseURI);
      try { if (!(await cache.match(url))) { const r = await fetch(url, { signal }); if (r.ok) await cache.put(url, r); else failed++; } } catch { failed++; }
      done++; onProgress?.(done, files.length);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, parallel) }, one));
  return { files: files.length, kept: done - failed, failed };
}
/** a game's own groups, quietly, when the device is idle and not on a data-saving connection */
export function keepWhenIdle(names) {
  if (navigator.connection?.saveData) return;
  const go = () => keep(names, { parallel: 2 });
  if ('requestIdleCallback' in globalThis) requestIdleCallback(go, { timeout: 8000 }); else setTimeout(go, 4000);
}

/** each game's groups (tools/offline-list.mjs names them: asset folders, Puzzle Shelf art, voice clips by speaker). A group that
 *  is not in offline.json is simply skipped. Checked by tests/offline.spec.mjs: after keep(), every game opens offline. */
const ALWAYS = ['voice:shared', 'voice:misc', 'voice:n', 'voice:stk'];
const QUIZ = ['voice:w', 'voice:snd', 'voice:name', 'voice:which', 'voice:counter'];          // the learning questions in the older games
export const GAMES = {
  candy: ['hdr', 'models', 'voice:narrator', 'voice:cat', 'voice:hero', ...QUIZ],
  uni: ['models', 'voice:uni', 'voice:narrator', ...QUIZ],
  mermaid: ['voice:narrator', ...QUIZ],
  derby: ['derby', 'mocap', 'voice:announcer', ...QUIZ],
  princess: ['voice:princess', 'voice:narrator', ...QUIZ],
  plinko: ['plinko', 'voice:narrator'],
  claw: ['voice:narrator'],
  match: ['match', 'voice:uni', 'voice:narrator'],
  shelf: ['shelf', 'shelf-art', 'shelf-stickers', 'voice:announcer'],
  books: ['voice:snd', 'voice:bk'],
};
export const groupsOf = (game) => [...(GAMES[game] || []), ...ALWAYS];
/** a game, when it opens: keep the rest of its own files quietly */
export const keepGame = (game) => { try { keepWhenIdle(groupsOf(game)); } catch { /* no caches here */ } };
