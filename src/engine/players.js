// Who plays on this device. Nothing here names anyone: a new device starts with one player who has a picture and no name;
// a grown-up may type a name on the grown-ups page, and it stays in this device's storage. Names are data on the device, never
// in the code or the recordings: a line that names a player shows the name and says a plain recorded version (named()). Every game asks this module who is
// playing instead of carrying its own list. Pure data in localStorage (no network).
const KEY = 'ae:players:v1', OLD_LEARN = 'ae:learn:v2', OLD_PICK = 'ae:stickerKid';
export const MAX_PLAYERS = 6;
export const NAME_MAX = 16;
/** pictures a player can wear (Fluent emoji, drawn by engine/fluent.js like every other emoji on the site; each one has a picture
 *  in fluent-list.json: the plan's dinosaur and fire engine had none, so a turtle and a truck stand in) */
export const AVATARS = ['\u{1F984}', '\u{1F9DC}‍♀️', '⚾', '\u{1F422}', '\u{1F69A}','\u{1F436}', '\u{1F431}', '\u{1F98A}', '\u{1F438}', '\u{1F680}'];

const ls = () => { try { return globalThis.localStorage || null; } catch { return null; } };   // private mode: play on, remember nothing
const read = (k) => { try { return JSON.parse(ls()?.getItem(k) ?? 'null'); } catch { return null; } };
const played = (k) => !!k && ((k.sessions | 0) > 0 || (k.stickers?.length | 0) > 0 || Object.keys(k.items || {}).length > 0);

/** A device that played before players existed: every old profile that was actually used becomes a player, under the id its
 *  saves already use (so nothing else has to move), with a picture. The old saves were stored under each child's name, so that
 *  stored id becomes the name (read from this device, not written here). Unused profiles are dropped. */
const nameFromId = (id) => (/^[a-z]{2,16}$/.test(id) ? id[0].toUpperCase() + id.slice(1) : '');
function fromOldSaves() {
  const old = read(OLD_LEARN); if (!old || typeof old !== 'object') return null;
  const ids = Object.keys(old).filter((id) => id !== 'settings' && played(old[id]));
  if (!ids.length) return null;
  let pick = null; try { pick = ls()?.getItem(OLD_PICK); } catch { /* ignore */ }
  return { v: 1, players: ids.slice(0, MAX_PLAYERS).map((id, i) => ({ id, name: nameFromId(id), avatar: AVATARS[i % AVATARS.length] })), active: ids.includes(pick) ? pick : ids[0] };
}

function load() {
  const s = read(KEY);
  if (s && s.v === 1 && Array.isArray(s.players) && s.players.length) {
    const players = s.players.filter((p) => p && typeof p.id === 'string').slice(0, MAX_PLAYERS).map((p) => ({ id: p.id, name: String(p.name || '').slice(0, NAME_MAX), avatar: p.avatar || AVATARS[0] }));
    if (players.length) return { v: 1, players, active: players.some((p) => p.id === s.active) ? s.active : players[0].id };
  }
  return fromOldSaves() || { v: 1, players: [{ id: 'p1', name: '', avatar: AVATARS[0] }], active: 'p1', fresh: true };
}
let state = load();
const commit = () => { const { fresh: _f, ...keep } = state; delete state.fresh; try { ls()?.setItem(KEY, JSON.stringify(keep)); } catch { /* storage full or blocked */ } };
if (!state.fresh && !read(KEY)) commit();                       // a migrated device is written once, straight away

/** true until somebody has picked a picture on this device: the menu shows "Who is playing?" first */
export const isNewDevice = () => !!state.fresh;
export const players = () => state.players.map((p) => ({ ...p }));
export const activeId = () => state.active;
export const active = () => ({ ...state.players.find((p) => p.id === state.active) });
export const playerById = (id) => { const p = state.players.find((x) => x.id === id); return p ? { ...p } : null; };
/** what to show under a picture: the typed name, or nothing (never a made-up name) */
export const label = (p) => p?.name || '';
/** a line that names a player: [what the bubble shows, what the voice says]. Recordings never carry a name, so the voice says
 *  the plain line, and with no typed name the bubble shows it too. named(name, (n) => `${n}'s turn!`, 'Your turn!') */
export const named = (name, withName, plain) => [name ? withName(name) : plain, plain];
/** the typed names of the device's players, joined for a heading: 'A', 'A & B', 'A, B & C' (empty when nobody has a name) */
export const joinNames = (list = players()) => { const n = list.map(label).filter(Boolean); return n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} & ${n.at(-1)}`; };

export function setActive(id) { if (!state.players.some((p) => p.id === id)) return false; state.active = id; commit(); return true; }
/** the first tap on a new device ("Who is playing?"): give player one a picture */
export function start(avatar) { state.players[0].avatar = AVATARS.includes(avatar) ? avatar : state.players[0].avatar; commit(); return state.players[0].id; }
export function addPlayer(avatar) {
  if (state.players.length >= MAX_PLAYERS) return null;
  let n = state.players.length + 1; while (state.players.some((p) => p.id === `p${n}`)) n++;
  const free = AVATARS.find((a) => !state.players.some((p) => p.avatar === a)) || AVATARS[0];
  state.players.push({ id: `p${n}`, name: '', avatar: AVATARS.includes(avatar) ? avatar : free }); commit();
  return `p${n}`;
}
export function rename(id, name) { const p = state.players.find((x) => x.id === id); if (!p) return false; p.name = String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX); commit(); return true; }
export function setAvatar(id, avatar) { const p = state.players.find((x) => x.id === id); if (!p || !AVATARS.includes(avatar)) return false; p.avatar = avatar; commit(); return true; }
/** never the last player; the caller also clears that player's saves (profile.resetKid and the games' own keys) */
export function removePlayer(id) {
  if (state.players.length <= 1 || !state.players.some((p) => p.id === id)) return false;
  state.players = state.players.filter((p) => p.id !== id);
  if (state.active === id) state.active = state.players[0].id;
  commit(); return true;
}
/** a storage key that belongs to one player: player one keeps the old key, so a device's existing saves stay where they are */
export const keyFor = (base, id = state.active) => (id === state.players[0].id ? base : `${base}:${id}`);
