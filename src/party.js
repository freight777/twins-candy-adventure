import * as THREE from 'three';
import { createTwin } from './characters.js';
import { players, activeId, playerById, label } from './engine/players.js';

/** Who plays each hero ('orange' and 'pink', their outfits): the device's first two players, so a twin is always the same child;
 *  if whoever is playing now is not one of those two, they play the pink hero. One player plays both. Stickers and questions go
 *  to that player. */
export function playerFor(hero) {
  const two = players().slice(0, 2).map((p) => p.id), now = activeId();
  if (!two.includes(now)) two[Math.min(1, two.length)] = now;
  return hero === 'pink' ? two[1] ?? two[0] : two[0];
}
/** the players in this party (one or two) */
export const partyPlayers = () => [...new Set(['orange', 'pink'].map(playerFor))];
/** a hero's name on screen: the typed name of the player who plays her, only when two different players play the two heroes */
export const heroName = (hero) => (partyPlayers().length > 1 ? label(playerById(playerFor(hero))) : '');
/** both heroes' names for a heading ('A & B'), or '' */
export const heroNames = (and = '&') => { const a = heroName('orange'), b = heroName('pink'); return a && b ? `${a} ${and} ${b}` : ''; };

/** Both girls. One is "active" (you tap to move her), the other follows along. */
export class Party {
  constructor() {
    this.orange = createTwin('orange');
    this.pink = createTwin('pink');
    this.group = new THREE.Group();
    this.group.add(this.orange.root, this.pink.root);
    this.active = 'orange';
    this.target = null;
    this.speed = 4.6;
    this.frozen = false;                 // when true they don't move on their own (cutscenes)
    this.ground = () => ({ y: 0, swim: 0 });
    this.bounds = { xmin: -22, xmax: 22, zmin: -14, zmax: 18 };
    this.moving = { orange: false, pink: false };
  }
  get leader() { return this.active === 'orange' ? this.orange : this.pink; }
  get follower() { return this.active === 'orange' ? this.pink : this.orange; }
  both() { return this._both || (this._both = [this.orange, this.pink]); }    // the same array every call (it runs every frame)

  /** Stand them back up, normal size, no leftover spin/squash from the previous scene. */
  resetPose() {
    this.both().forEach((t) => {
      t.root.rotation.set(0, 0, 0); t.face = 0; t.root.scale.setScalar(t.form === 'girl' ? 1 : 1.12); t.body.rotation.set(0, 0, 0);
      t.fx.lift = 0; t.fx.spin = 0; t.fx.squash = 1; t.mode = 'idle';
    });
    this.target = null;
  }

  place(lx, lz, fx, fz) {
    this.leader.root.position.set(lx, 0, lz);
    this.follower.root.position.set(fx ?? lx + 1.5, 0, fz ?? lz);
    this.target = null;
  }
  setForm(f) { this.both().forEach((t) => t.setForm(f)); }
  setMode(m) { this.both().forEach((t) => (t.mode = m)); }

  walkTo(x, z) {
    const b = this.bounds;
    this.target = { x: Math.min(b.xmax, Math.max(b.xmin, x)), z: Math.min(b.zmax, Math.max(b.zmin, z)) };
  }

  _step(twin, tx, tz, dt, speedMul = 1) {
    const p = twin.root.position;
    const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
    const g = this.ground(p.x, p.z);
    const sp = this.speed * speedMul * (1 - g.swim * 0.3);
    if (d > 0.12) {
      const s = Math.min(d, sp * dt);
      p.x += (dx / d) * s; p.z += (dz / d) * s;
      twin.lookToward(dx, dz, dt);
      return true;
    }
    return false;
  }

  update(dt, t) {
    const L = this.leader, F = this.follower;
    let lm = false, fm = false;
    if (!this.frozen) {
      if (this.target) {
        lm = this._step(L, this.target.x, this.target.z, dt);
        if (!lm) this.target = null;
      }
      const side = this.active === 'orange' ? 1 : -1;
      const fx = L.root.position.x + side * 1.5, fz = L.root.position.z + 0.5;
      const fd = Math.hypot(fx - F.root.position.x, fz - F.root.position.z);
      if (fd > 0.35 && (lm || fd > 1.2)) fm = this._step(F, fx, fz, dt, 1.12);
    }
    this.moving.orange = this.active === 'orange' ? lm : fm;
    this.moving.pink = this.active === 'pink' ? lm : fm;
    for (const tw of this.both()) {
      const p = tw.root.position, g = this.ground(p.x, p.z);
      p.y = g.y;
      tw.update(dt, t, this.moving[tw.name], g.swim, this.camera);
    }
  }
}
