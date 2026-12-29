// The box of parts for Time Travel, where the dog has eaten the cookie that said Now. So there is only long ago and far ahead, and never today.
// Its rule: every place is one age that everybody knows from a single picture, and in each of them something has turned up that belongs to another one. A brass ring, a sign with the year and small cogs beside the road are in every place: that is how the journey is one journey.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { P, SIDES, V3, rnd, pick, GLYPH, HANG } from '../../parts.js';
export { P, SIDES, V3, rnd, pick, HANG };
const { sin, cos, abs, max, min, hypot, sqrt } = Math;
export const BRASS = 0xc9963c, SAND = 0xc9ac78, CHALK = 0xe2d8bf, CLAY = 0xb0603c, OCHRE = 0xc98a34, RUST = 0x9a4a30, SOOT = 0x2b2a33, MOSS = 0x5f8a3e, FERN = 0x3f8148, LAPIS = 0x2f5fae, TURQ = 0x2fa79b, BONE = 0xe6dcc2, HULL = 0xc8ccd6, PLATE = 0x7f8a9c, CYAN = 0x54e6ff, ROSE = 0xff5fae, LIME = 0xb4f04c, AMBER = 0xffc14a, VIOLET = 0x8a62e8, SLATEY = 0x6f7684;
export const O = [0, 0, 0];
/** Fewer on a phone. */
export const few = (phone, desk) => PHONE ? phone : desk;
/** Both sides of the road: f(-1 or 1, 0 or 1). */
export const twice = f => SIDES.forEach((s, k) => f(s, k));
/** Gives points that turn with something standing at o and looking along a: across, up, ahead. */
export const spot = (o, a = 0) => (u, v, w = 0) => [o[0] + u * cos(a) + w * sin(a), o[1] + v, o[2] + w * cos(a) - u * sin(a)];
const q0 = new THREE.Quaternion(), e0 = new THREE.Euler(), UP = new THREE.Vector3(0, 1, 0), d0 = new THREE.Vector3();
/** How to turn something upright so that it points along d. */
export const aim = d => { e0.setFromQuaternion(q0.setFromUnitVectors(UP, d0.set(d[0], d[1], d[2]).normalize())); return [e0.x, e0.y, e0.z]; };

// ---------- plain shapes ----------
const round = {};
/** Something round, with as many corners as its size deserves. */
export const orb = (b, c, p, s, r = O, o = {}) => { const big = max(...[].concat(s)), k = big > few(2.4, .9) ? 3 : big > few(.42, .14) ? 1 : 0; return b.add(round[k] ||= k === 3 ? new THREE.IcosahedronGeometry(1, few(2, 3)) : new THREE.IcosahedronGeometry(1, k), c, p, r, s, { m: 'clay', ...o }); };
/** A smooth ball, for faces and domes. */
export const ball = (b, c, p, s, r = O, o = {}) => b.add(round.b ||= new THREE.SphereGeometry(1, few(12, 20), few(8, 14)), c, p, r, s, { m: 'glaze', ...o });
export const half = (b, c, p, s, r = O, o = {}) => b.add(round.h ||= new THREE.SphereGeometry(1, few(14, 24), few(5, 9), 0, 2 * P, 0, P / 2), c, p, r, s, { m: 'glaze', ...o });
/** A straight pole between two points; o.end: how thick it is at the second one. */
export const pole = (b, c, p, q, r, o = {}) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; return b.cyl(c, [p[0] + d[0] / 2, p[1] + d[1] / 2, p[2] + d[2] / 2], o.end ?? r, r, hypot(...d), aim(d), { seg: few(6, 9), m: 'wood', ...o }); };
export const cord = (b, c, pts, r, o = {}) => b.tube(c, pts, r, { n: few(8, 16), seg: few(4, 6), m: 'cloth', ...o });
/** Turned on a wheel: the outline as [out, up], k times as large. */
export const thrown = (b, c, p, k, line, o = {}) => b.lathe(c, line.map(([x, y]) => [max(.001, x) * k, y * k]), p, o.r ?? O, 1, { seg: few(12, 22), m: 'clay', ...o });
/** A limb with round ends. radii: how thick it is along the way. */
export function flesh(b, c, pts, radii, o = {}) {
  const N = o.n ?? few(9, 17), S = o.seg ?? few(8, 13), cu = new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), F = cu.computeFrenetFrames(N), at = [], ix = [], rings = [];
  const ringAt = (i, r, off) => { const q = cu.getPointAt(i / N), t = F.tangents[i], n = F.normals[i], m = F.binormals[i], d = off * r; for (let s = 0; s <= S; s++) { const a = s / S * 2 * P, u = -cos(a) * r, v = sin(a) * r; at.push(q.x + n.x * u + m.x * v, q.y + n.y * u + m.y * v, q.z + n.z * u + m.z * v); } rings.push([t, d]); if (off) for (let s = 1; s <= S + 1; s++) { const k = at.length - s * 3; at[k] += t.x * d; at[k + 1] += t.y * d; at[k + 2] += t.z * d; } };
  const size = i => { const k = i / N * (radii.length - 1), a = Math.floor(k), f = k - a, e = f * f * (3 - 2 * f); return radii[a] + ((radii[a + 1] ?? radii[a]) - radii[a]) * e; }, tip = (i, g) => { const r = size(i); if (r > .035) for (const [k, l] of g > 0 ? [[.8, .55], [.02, 36]] : [[.02, 36], [.8, .55]]) ringAt(i, r * k, g * l); };
  tip(0, -1); for (let i = 0; i <= N; i++) ringAt(i, size(i), 0); tip(N, 1);
  for (let j = 0; j < rings.length - 1; j++) for (let s = 0; s < S; s++) { const a = j * (S + 1) + s, d = a + S + 1; ix.push(a, d, a + 1, d, d + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(ix); g.computeVertexNormals(); return b.add(g, c, O, O, 1, { m: 'hide', ...o });
}
/** Something that goes through a whole stretch of road, with joints for the bend of the planet. line: [across, up] from left to right. */
export function along(b, c, line, o = {}) {
  const n = o.n ?? few(8, 12), w = line.length, at = [], ix = []; for (let f = 0; f < 2; f++) for (let j = 0; j <= n; j++) for (let i = 0; i < w; i++) { const z = 15 - j * 30 / n, m = o.wave ? o.wave(i, z) : O; at.push(line[i][0] + m[0], line[i][1] + m[1], z); }
  const S = w * (n + 1); for (let j = 0; j < n; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i, c = a + 1, d = a + w, e = d + 1; ix.push(a, c, d, c, e, d, S + a, S + d, S + c, S + c, S + d, S + e); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(ix); g.computeVertexNormals(); return b.add(g, c, O, O, 1, { m: 'stone', jitter: .02, dirt: .6, ...o });
}
/** A long straight thing beside or above the road: a kerb, a rail, a strip of light. */
export const beam = (b, c, x, y, w, h, o = {}) => b.add(new THREE.BoxGeometry(w, h, 30, 1, 1, few(8, 10)), c, [x, y, 0], O, 1, { m: 'stone', jitter: .02, ...o });
const sheets = {};
/** Cut from a plate, d thick. name: under which the outline is remembered. It stands and looks to z. */
export function plate(b, c, name, line, d, p, r = O, s = 1, o = {}) { const g = sheets[name] ||= (() => { const v = line.map(q => new THREE.Vector2(q[0], q[1])), S = new THREE.Shape(o.soft ? new THREE.SplineCurve([...v, v[0]]).getPoints(v.length * few(2, 4)) : v); for (const h of o.holes || []) { const q = new THREE.Path(); q.absarc(h[0], h[1], h[2], 0, 2 * P, true); S.holes.push(q); } return new THREE.ExtrudeGeometry(S, { depth: d, bevelEnabled: false, curveSegments: few(6, 10) }).translate(0, 0, -d / 2); })(); return b.add(g, c, p, r, s, { m: 'paint', ...o }); }
/** One flat piece seen from both sides: a sail, a wing. */
export function sheet(b, c, pts, o = {}) { const v = pts.flat(), n = pts.length, ix = []; for (let i = 1; i < n - 1; i++) ix.push(0, i, i + 1, n, n + i + 1, n + i); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...v, ...v], 3)); g.setIndex(ix); g.computeVertexNormals(); return b.add(g, c, O, O, 1, { m: 'cloth', jitter: .02, ...o }); }

// ---------- letters ----------
const FIGURE = Object.fromEntries(['0.#./#.#/#.#/#.#/.#.', '1##./.#./.#./.#./###', '2##./..#/.#./#../###', '3##./..#/##./..#/##.', '4#.#/#.#/###/..#/..#', '5###/#../##./..#/##.', '6.##/#../##./#.#/.#.', '7###/..#/..#/.#./.#.', '8.#./#.#/.#./#.#/.#.', '9.#./#.#/.##/..#/##.', '-.../.../###/.../...', '!#/#/#/./#', '+.../.#./###/.#./...', '?##./..#/.#./.../.#.', '../././././#'].map(t => [t[0], t.slice(1).split('/')]));
/** Writes with small square dots. p: the middle, h: how high, a: where it looks, o.wide: as wide as it may get. */
export function write(b, text, p, h, a, c, o = {}) {
  const row = [...text.toUpperCase()].map(l => l === ' ' ? ['.', '.', '.', '.', '.'] : FIGURE[l] || GLYPH[l]).filter(Boolean), W = row.reduce((n, l) => n + l[0].length + 1, -1), k = min(h / 5, (o.wide ?? 1e3) / W), g = spot(p, a); let x = -W / 2;
  for (const l of row) { for (let j = 0; j < 5; j++) for (let i = 0, e; i < l[j].length; i = e + 1) { e = i; if (l[j][i] !== '#') continue; while (l[j][e + 1] === '#') e++; b.box(c, g((x + (i + e + 1) / 2) * k, (2 - j) * k), [(e - i + 1) * k, k * 1.01, o.d ?? .03], [0, a, 0], { m: 'paint', jitter: 0, ...o }); } x += l[0].length + 1; } return b;
}

// ---------- what is in every place ----------
/** A cog with n teeth, r wide and d thick. It stands and looks to z. */
export const cog = (b, c, p, r, d, rot = O, n = 9, o = {}) => { const k = `cog${n}`, line = []; for (let i = 0; i < n; i++) for (const [t, q] of [[-.27, .8], [-.17, 1], [.17, 1], [.27, .8]]) { const a = (i + t) / n * 2 * P; line.push([cos(a) * q, sin(a) * q]); } return plate(b, c, k, line, 1, p, rot, [r, r, d], { m: 'brass', holes: [[0, 0, .3]], ...o }); };
/** A ring in time: he runs through it. It is the only thing that looks the same in every age. */
export function ring(b, z, glow = CYAN, R = 11.2, y = 1.2) {
  b.tor(BRASS, [0, y, z], R, .42, O, { seg: few(30, 54), m: 'brass' }); b.tor(glow, [0, y, z + .1], R - .52, .09, O, { seg: few(30, 54), glow: 1, boost: 1.1 });
  for (let i = 0; i < 12; i++) { const a = i * P / 6, s = i % 3 ? .55 : 1; if (sin(a) * R + y < .4) continue; b.box(i % 3 ? BRASS : 0xe8c066, [cos(a) * (R + .3), y + sin(a) * (R + .3), z], [.36 + s * .4, .5 * s, .9], [0, 0, a], { m: 'brass' }); } twice(s => b.box(0x7a5a30, [s * R, .1, z], [1.9, 1.3, 1.9], O, { m: 'stone' }));
}
/** The sign of the travel office, with the year. x is beside the road, and it looks at him. */
export function year(b, x, y, z, big, small, c = 0x24485a) { const a = -Math.sign(x) * .32, g = spot([x, y, z], a), M = { m: 'glaze', jitter: 0 }; pole(b, BRASS, g(0, 0), g(0, 3.1), .09, { m: 'brass' }); b.box(BRASS, g(0, 2.62), [2.7, 1.34, .12], [0, a, 0], { m: 'brass' }).box(c, g(0, 2.62, .05), [2.52, 1.16, .1], [0, a, 0], M); write(b, big, g(0, 2.86, .12), .44, a, 0xf4e6bc, { wide: 2.2 }); write(b, small, g(0, 2.32, .12), .27, a, 0x9fd8d0, { wide: 2.2 }); ball(b, BRASS, g(0, 3.36), .14, O, { m: 'brass' }); }
/** Small cogs that have fallen off something, at the edge of the road. */
export const litter = (b, s, y, z, n = 3) => { for (let i = 0; i < n; i++) cog(b, [BRASS, 0xa87838, 0xb9bec8][i % 3], [s * (4.5 + (i * .37 % 1) * .7), y + .07, z + i * .9 - n * .4], .2 + (i % 3) * .1, .09, [P / 2 + sin(i) * .15, 0, i], 7 + i % 3); };

// ---------- plants of any age ----------
/** A tree fern or a palm: a trunk with rings, and long fronds. G: the garden, pic: which picture its fronds have. */
export function palm(b, G, x, y, z, h, c = 0x7a5a3c, o = {}) {
  const l = o.lean ?? .1, top = [x + l * h, y + h, z + (o.back ?? 0)], n = few(7, 11), w = o.w ?? .34; flesh(b, c, [[x, y - .3, z], [x + l * h * .25, y + h * .5, z], top], [w * 1.35, w, w * .8], { n: few(6, 12), seg: few(6, 9), m: 'palm' }); for (let i = 1; i < few(4, 9); i++) { const t = i / few(4, 9); b.tor(c, [x + l * h * t * t, y + h * t, z], w * (1.22 - t * .3), .06, [P / 2, 0, 0], { seg: few(7, 11), m: 'palm' }); }
  for (let i = 0; i < n; i++) G.frond(o.pic ?? 'bough', top, i / n * 2 * P + h, (o.l ?? 3.6) * (.85 + b.r() * .3), o.wide ?? 1.7, o.up ?? .75, o.droop ?? 1.9, o.tint ?? 0x9ad07a, [.5, 1]); return top;
}
/** A low fern. */
export const fern = (b, G, x, y, z, l, tint = 0x8cc870, pic = 'bough') => { const n = few(5, 8); for (let i = 0; i < n; i++) G.frond(pic, [x, y, z], i / n * 2 * P + z, l * (.8 + b.r() * .35), l * .42, 1.05, 1.7, tint, [.4, 1]); };

// ---------- things made of stone ----------
/** A block that has been cut by hand. */
export const block = (b, c, p, s, r = O, o = {}) => b.box(c, p, s, r, { m: 'stone', jitter: .08, ...o });
/** A rock, never the same one. */
export const rock = (b, c, p, s, seed = 1, o = {}) => { const k = 'rock' + seed % 4, g = round[k] ||= (() => { const g = new THREE.IcosahedronGeometry(1, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), f = 1 + .17 * sin(x * 4.1 + seed * 2) + .13 * sin(y * 5.3 + seed) + .15 * cos(z * 3.7 + seed * 3); q.setXYZ(i, x * f, y * f, z * f); } return g; })(); return b.add(g, c, p, [seed * .7, seed * 1.9, seed * .4], s, { m: 'rock', flat: 1, ...o }); };

// ---------- things from far ahead ----------
/** A strip of light from p to q. */
export const tubelight = (b, c, p, q, r = .05, k = 1.1) => pole(b, c, p, q, r, { glow: 1, boost: k, seg: 5 });
/** A panel with rounded corners. */
export const panel = (b, c, p, w, h, d, r = O, o = {}) => plate(b, c, `panel${(w / h).toFixed(2)}`, (() => { const x = w / h / 2, y = .5, k = min(x, y) * .32; return [[-x + k, -y], [x - k, -y], [x, -y + k], [x, y - k], [x - k, y], [-x + k, y], [-x, y - k], [-x, -y + k]]; })(), 1, p, r, [h, h, d], { m: 'foil', ...o });
/** Two eyes and a smile that shine: how machines say hello. */
export function glee(b, g, a, k, c = CYAN) { for (const e of SIDES) b.box(c, g(e * k * .55, k * .25, 0), [k * .3, k * .5, .03], [0, a, 0], { glow: 1, boost: 1.1 }); for (let i = -2; i < 3; i++) b.box(c, g(i * k * .2, -k * (.62 - i * i * .055), 0), [k * .22, k * .13, .03], [0, a, 0], { glow: 1, boost: 1.1 }); }
/** Eyes with a light in them. g: a placer. */
export const eye = (b, p, r, dir = [0, 0, 1], c = SOOT) => { ball(b, c, p, r, O, { m: 'glaze' }); b.sph(0xffffff, p.map((v, i) => v + dir[i] * r * .82 + (i === 1 ? r * .4 : 0)), r * .27, O, { glow: 1, lo: 1 }); };
