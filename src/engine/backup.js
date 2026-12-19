// Everything the games remember on this device, as one file a grown-up can keep (Files, AirDrop, email to themselves) and
// put back later: on a new iPad, or after Safari cleared the website's data. Only this site's keys: other sites on the same
// address (all of one GitHub Pages account share it) are never read or touched.
const OURS = /^(ae:|sm\.v1|ps\.|claw|derby|plinko|candy|tier:)/;
const SITE = 'ae-games';

export const ourKeys = () => Object.keys(localStorage).filter((k) => OURS.test(k)).sort();

/** the backup as text: { site, v, at, data: { key: value } } */
export function makeBackup() {
  const data = {};
  for (const k of ourKeys()) data[k] = localStorage.getItem(k);
  return JSON.stringify({ site: SITE, v: 1, at: new Date().toISOString(), data }, null, 1);
}

/** read a backup file's text; throws a plain-English Error when it isn't one of ours */
export function readBackup(text) {
  let b; try { b = JSON.parse(text); } catch { throw new Error("That file isn't a games backup."); }
  if (!b || b.site !== SITE || typeof b.data !== 'object' || !b.data) throw new Error("That file isn't a games backup.");
  const keys = Object.keys(b.data).filter((k) => OURS.test(k) && typeof b.data[k] === 'string');
  if (!keys.length) throw new Error('That backup is empty.');
  return { at: b.at ? new Date(b.at) : null, keys, data: b.data };
}

/** replace this device's progress with the backup's (this site's keys only) */
export function restoreBackup(b) {
  for (const k of ourKeys()) localStorage.removeItem(k);
  for (const k of b.keys) localStorage.setItem(k, b.data[k]);
}

/** ask the browser to keep the website's data even when space runs low (Safari: granted for Home Screen apps) */
export async function keepForGood() {
  try { if (await navigator.storage?.persisted?.()) return true; return !!(await navigator.storage?.persist?.()); } catch { return false; }
}
