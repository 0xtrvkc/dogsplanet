// Where the road splits: a real corner to the left and one to the right, and each side leads to another place.
// Everything in the game is counted in metres along his way, and stands in front of him at z = S.D - d. That stays true at a corner. Only the three groups here are turned: the road he comes from and the two arms.
import * as THREE from 'three';
/** R: how wide he takes the corner. LONG: how much of the way that is. The road ends at metre F; the corner begins IN metres before that and ends R metres behind it. */
export const R = 9, LONG = R * Math.PI / 2, IN = LONG - R, CELLS = 2;
/** Someone who doesn't choose runs straight on, and into what stands at the end of the road: WALL metres behind F. From there, or from wherever he chose too late for the corner, he needs LATE metres to get onto the arm. */
export const WALL = 8, LATE = 12;
const J = R - IN, Q = Math.PI / 2, { min, max, sin, cos } = Math; // J: from F to the middle of the crossing, straight on
export function makeFork(scene) {
  const road = new THREE.Group(), arms = { '-1': new THREE.Group(), 1: new THREE.Group() }, all = [road, arms[-1], arms[1]], v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0); scene.add(...all);
  let f = null, D = 0, a = 0, o = 0, turn = 0; // a: how far he has come on the old road. o: how far to the side. turn: how far the world has turned round him
  /** Turns a point of the old road (metres along it, seen from him) with the world. */
  const seen = p => { p.x -= o; return p.applyAxisAngle(up, turn); };
  const way = { road, arms, get f() { return f; },
    /** A new corner at metre F. star: the side the star picks if the player doesn't. */
    open(F, star) { return f = { F, star, pick: 0, side: 0, from: 0, over: false, ask: false, get late() { return this.from > F - IN + 1.5; }, get end() { return this.late ? this.from + LATE : F + R; } }; },
    /** The group for something at metre d. */
    group: d => f?.side && d > f.F ? arms[f.side] : road,
    /** The corner is behind him: the arm he took is simply the road now. */
    close() { if (f?.side) for (const c of [...arms[f.side].children]) road.add(c); f = null; way.step(0); },
    reset() { f = null; way.step(0); },
    /** Once a frame: turns the world round him. */
    step(d) {
      D = d; a = d; o = turn = 0; for (const g of all) { g.position.set(0, 0, 0); g.rotation.y = 0; } if (!f) return; const s = f.side, k = s ? min(Q, max(0, (d - f.F + IN) / R)) : 0, on = max(0, d - f.F - R);
      if (f.late) { const q = min(1, max(0, (d - f.from) / LATE)), e = q * q * (3 - 2 * q); a = f.from + (f.F + J - f.from) * e; o = s * (d - f.F) * e; turn = s * Q * e; } // not round the corner, but across from where he is
      else if (k) { a = f.F - IN + R * sin(k); o = s * (R * (1 - cos(k)) + on); turn = s * k; } road.rotation.y = turn; seen(road.position.set(0, 0, a - d));
      for (const e of [-1, 1]) { const g = arms[e]; g.rotation.y = turn - e * Q; seen(g.position.set(e * (d - f.F), 0, a - f.F - J)); }
    },
    /** Where something at metre d of his way is on the screen: puts it into out and gives back how far it is turned. x: to the side of the way, y: its height. */
    at(out, x, y, d) {
      if (!f || d <= f.F - IN || !f.side) { out.set(x, y, a - (f ? min(d, f.F + J) : d)); if (f) seen(out); return turn; } const s = f.side, k = (d - f.F + IN) / R;
      if (k < Q) { out.set(s * R * (1 - cos(k)) + x * cos(k), y, a - (f.F - IN + R * sin(k)) + x * s * sin(k)); seen(out); return turn - s * k; }
      out.set(s * (d - f.F), y, a - f.F - J + x * s); seen(out); return turn - s * Q;
    },
    /** How far the sky has turned. In the middle of the corner the sky of the new place takes over. */
    get sky() { return f?.side ? turn - (Math.abs(turn) > Q / 2 ? f.side * Q : 0) : 0; },
  }; return way;
}
