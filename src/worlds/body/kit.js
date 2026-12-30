// The box of parts for Head to Toe, where the road runs over, round and through somebody he loves: you.
// Its rule: a body is a town, and everything people say about bodies is true here. There are butterflies in the tummy, a frog in the throat and strings on the heart. Nothing hurts, nothing bleeds, and nobody has a face, because it is your body and he only sees the part he is on.
// In every place: a map with a golden dot that says where on the body he is, the two pipes that go everywhere, one rose and one blue, and white cells at work, who keep the place tidy.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { P, SIDES, V3, rnd, pick, GLYPH, HANG } from '../../parts.js';
export { P, SIDES, V3, rnd, pick, HANG };
const { sin, cos, abs, max, min, hypot, sqrt } = Math;
export const TAN = 0xb98a6c, HONEY = 0xc99a70, COCOA = 0x7d5440, UMBER = 0x5c3d30, PEACH = 0xdcae90, SKINS = [TAN, COCOA, PEACH, 0x98694c, HONEY, UMBER], ROSY = 0xd8808c, GUM = 0xc8707c, PLUM = 0x7a3f62, ENAMEL = 0xf2ecdc, MINT = 0x7fd0b8, SKY = 0x6aa6d8, VEIN = 0x5a86c8, ARTERY = 0xcc7488, GOLD = 0xe2b04a, LINT = 0x7f92b4, INKY = 0x2c2838, CREAM = 0xf4e6cc, BUTTER = 0xf2cf6a, BONE = 0xe4dcc6, LILAC = 0xa58ad0, TEAL = 0x3f9a9a, MUSTARD = 0xd0a03c, DENIM = 0x46648c;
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

const round = {};
/** Something round, with as many corners as its size deserves. */
export const orb = (b, c, p, s, r = O, o = {}) => { const big = max(...[].concat(s)), k = big > few(2.4, .9) ? 3 : big > few(.42, .2) ? 1 : 0; return b.add(round[k] ||= k === 3 ? new THREE.IcosahedronGeometry(1, few(2, 3)) : new THREE.IcosahedronGeometry(1, k), c, p, r, s, { m: 'clay', ...o }); };
/** A smooth ball, for faces and domes. */
export const ball = (b, c, p, s, r = O, o = {}) => { const small = max(...[].concat(s)) < .34; return b.add(round[small ? 'b0' : 'b'] ||= small ? new THREE.SphereGeometry(1, few(10, 12), few(7, 8)) : new THREE.SphereGeometry(1, few(12, 18), few(8, 11)), c, p, r, s, { m: 'glaze', ...o }); };
export const half = (b, c, p, s, r = O, o = {}) => b.add(round.h ||= new THREE.SphereGeometry(1, few(14, 24), few(5, 9), 0, 2 * P, 0, P / 2), c, p, r, s, { m: 'glaze', ...o });
/** A straight pole between two points; o.end: how thick it is at the second one. */
export const pole = (b, c, p, q, r, o = {}) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; return b.cyl(c, [p[0] + d[0] / 2, p[1] + d[1] / 2, p[2] + d[2] / 2], o.end ?? r, r, hypot(...d), aim(d), { seg: few(6, 9), m: 'wood', ...o }); };
export const cord = (b, c, pts, r, o = {}) => b.tube(c, pts, r, { n: few(8, 16), seg: few(4, 6), m: 'cloth', ...o });
/** Turned on a wheel: the outline as [out, up], k times as large. */
export const thrown = (b, c, p, k, line, o = {}) => b.lathe(c, line.map(([x, y]) => [max(.001, x) * k, y * k]), p, o.r ?? O, 1, { seg: few(12, 22), m: 'clay', ...o });
/** The round end of a limb: how wide it still is, and how far out. */
const DOME = [[.76, .62], [.03, 25]];
/** A limb with round ends. radii: how thick it is along the way. */
export function flesh(b, c, pts, radii, o = {}) {
  const N = o.n ?? few(9, 17), S = o.seg ?? few(8, 13), cu = new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), F = cu.computeFrenetFrames(N), at = [], ix = [], rings = [];
  const ringAt = (i, r, off) => { const q = cu.getPointAt(i / N), t = F.tangents[i], n = F.normals[i], m = F.binormals[i], d = off * r; for (let s = 0; s <= S; s++) { const a = s / S * 2 * P, u = -cos(a) * r, v = sin(a) * r; at.push(q.x + n.x * u + m.x * v, q.y + n.y * u + m.y * v, q.z + n.z * u + m.z * v); } rings.push([t, d]); if (off) for (let s = 1; s <= S + 1; s++) { const k = at.length - s * 3; at[k] += t.x * d; at[k + 1] += t.y * d; at[k + 2] += t.z * d; } };
  const size = i => { const k = i / N * (radii.length - 1), a = Math.floor(k), f = k - a, e = f * f * (3 - 2 * f); return radii[a] + ((radii[a + 1] ?? radii[a]) - radii[a]) * e; }, tip = (i, g) => { const r = size(i); if (r > .035) for (const [k, l] of g > 0 ? DOME : [...DOME].reverse()) ringAt(i, r * k, g * l); };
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
const MORE = Object.fromEntries(['0.#./#.#/#.#/#.#/.#.', '1##./.#./.#./.#./###', '2##./..#/.#./#../###', '3##./..#/##./..#/##.', '4#.#/#.#/###/..#/..#', '5###/#../##./..#/##.', '!#/#/#/./#', '?##./..#/.#./.../.#.', '././././#', '-.../.../###/.../...'].map(t => [t[0], t.slice(1).split('/')]));
/** Writes with small square dots. p: the middle, h: how high, a: where it looks, o.wide: as wide as it may get. */
export function write(b, text, p, h, a, c, o = {}) {
  const row = [...text.toUpperCase()].map(l => l === ' ' ? ['..', '..', '..', '..', '..'] : MORE[l] || GLYPH[l]).filter(Boolean), all = row.reduce((n, l) => n + l[0].length + 1, -1), k = min(h / 5, (o.wide ?? 1e3) / all), g = spot(p, a); let x = -all / 2;
  for (const l of row) { l.forEach((line, j) => { for (const m of line.matchAll(/#+/g)) b.box(c, g((x + m.index + m[0].length / 2) * k, (2 - j) * k), [m[0].length * k, k * 1.01, o.d ?? .03], [0, a, 0], { m: 'paint', jitter: 0, ...o }); }); x += l[0].length + 1; } return b;
}

// ---------- parts of somebody ----------
/** A heart, round on both sides. s: half as wide as it is; o.fat: how thick. */
export function heart(b, c, p, s, r = O, o = {}) {
  const N = few(18, 28), M = few(4, 6), key = 'heart' + N; const g = round[key] ||= (() => { const at = [], ix = [], edge = a => [sin(a) ** 3, (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) / 16 + .12]; for (let j = 0; j <= M * 2; j++) { const f = (j / M - 1) * P / 2, w = cos(f) ** .8; for (let i = 0; i <= N; i++) { const [x, y] = edge(i / N * 2 * P); at.push(x * w, y * w, sin(f)); } } for (let j = 0; j < M * 2; j++) for (let i = 0; i < N; i++) { const q = j * (N + 1) + i; ix.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; })();
  return b.add(g, c, p, r, [s, s, s * (o.fat ?? .42)], { m: 'candy', jitter: .02, ...o });
}
/** One finger from its root to its tip, bent in two places, with a nail on the side it looks at. pts: root, two joints, tip. see: which way the nail looks. */
export function finger(b, c, pts, r, see = [0, 0, 1], nail = PEACH, o = {}) {
  flesh(b, c, pts, [r * 1.08, r, r * .96, r * .82], { n: few(9, 15), seg: few(8, 13), m: 'skin', jitter: .02, ...o }); const e = pts[pts.length - 1], q = pts[pts.length - 2], d = [e[0] - q[0], e[1] - q[1], e[2] - q[2]], l = hypot(...d), t = l ? r * .35 / l : 0, at = e.map((v, i) => v - d[i] * t + see[i] * r * .62);
  if (nail) ball(b, nail, at, [abs(see[0]) > .5 ? r * .3 : r * .56, r * .72, abs(see[0]) > .5 ? r * .56 : r * .3], O, { m: 'candy', jitter: 0 });
}
/** A hand with its fingers up, seen from the back or the palm. p: the wrist. k: size. spread: how far the fingers are apart. o.nail, o.curl: how far the fingers lean forward. o.light: fewer corners for the fingers, as { n, seg }. */
export function hand(b, c, p, a, k, o = {}) {
  const g0 = spot(p, a), g = (u, v, w = 0) => g0(u * k, v * k, w * k), sp = o.spread ?? .5, curl = o.curl ?? .1, side = o.side ?? 1, S = { m: 'skin', jitter: .02 }, see = [sin(a), 0, cos(a)];
  flesh(b, c, [g(0, -.2), g(0, .5), g(0, 1.2), g(0, 1.75)], [.52, .72, .92, .74].map(v => v * k), { n: few(6, 10), seg: few(9, 14), ...S });
  for (let i = 0; i < 4; i++) { const u = (i - 1.5) * .46, q = (i - 1.5) * sp * .42, l = [1.5, 1.85, 1.75, 1.3][side > 0 ? i : 3 - i], f = t => g(u + sin(q) * l * t, 1.6 + cos(q) * l * t - curl * t * t * .3, curl * t * t * l); finger(b, c, [f(0), f(.38), f(.72), f(1)], .235 * k, see, o.nail ?? PEACH, o.light); }
  finger(b, c, [g(side * .5, .5), g(side * 1.05, .95, .05), g(side * 1.42, 1.4, .1), g(side * 1.55, 1.85, .12)], .27 * k, see, o.nail ?? PEACH, o.light); return g;
}
/** A tooth that could be somebody's house. p: where its foot is; k: height; up: -1 lets it hang from above. */
export function tooth(b, c, p, k, a = 0, up = 1, o = {}) {
  const w = o.w ?? .46, line = [[.72, 0], [.86, .16], [1, .5], [1, .78], [.88, .95], [.6, .97], [.3, .9], [0, .88]].map(([x, y]) => [x * w * k, y * k * up]); b.lathe(c, up > 0 ? line : line.reverse(), p, [0, a, 0], [1, 1, .84], { seg: few(10, 16), m: 'glaze', jitter: .02, dirt: .3 });
  for (const [i, e] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const q = spot(p, a)(i * w * .52 * k, .9 * k * up, e * w * .42 * k); orb(b, c, q, [w * .46 * k, .13 * k, w * .4 * k], [0, a, 0], { m: 'glaze', jitter: .02, dirt: .3 }); }
}
/** Closed lips in a kiss. */
export const lips = (b, c, p, k, r = O, o = {}) => { for (const e of SIDES) { const M = { m: 'candy', jitter: 0, n: few(7, 11), seg: few(7, 10), ...o }, g = (x, y, z) => [p[0] + x * k, p[1] + y * k, p[2] + z * k]; flesh(b, c, [g(0, .2, .1), g(e * .3, .34, .06), g(e * .66, .16, 0), g(e * .92, 0, -.04)], [.17 * k, .2 * k, .13 * k, .03 * k], M); flesh(b, c, [g(0, -.2, .1), g(e * .34, -.24, .07), g(e * .66, -.12, 0), g(e * .92, 0, -.04)], [.22 * k, .2 * k, .12 * k, .03 * k], M); } };
/** Two eyes, a smile and rosy cheeks for whoever is small and friendly. g: a placer, k: size. */
export function smile(b, g, a, k, c = INKY, o = {}) { for (const e of SIDES) { orb(b, c, g(e * .34 * k, .1 * k, 0), [.085 * k, (o.sleepy ? .03 : .12) * k, .05 * k], [0, a, 0], { m: 'glaze', jitter: 0 }); if (o.cheek !== 0) orb(b, o.cheek ?? 0xf0a0a4, g(e * .56 * k, -.1 * k, -.03 * k), [.12 * k, .075 * k, .04 * k], [0, a, 0], { m: 'candy', jitter: 0 }); } b.limb(c, [g(-.17 * k, -.08 * k, 0), g(0, -.2 * k, .02 * k), g(.17 * k, -.08 * k, 0)], [.018 * k, .032 * k, .018 * k], { n: 5, seg: 4, m: 'glaze', jitter: 0 }); }
/** A pair of eyes with a light in them. */
export const eyes = (b, p, w, r, dir = 1, c = INKY) => { for (const e of SIDES) { ball(b, c, [p[0] + e * w, p[1], p[2]], r, O, { m: 'glaze', jitter: 0 }); b.sph(0xffffff, [p[0] + e * w - r * .2, p[1] + r * .4, p[2] + dir * r * .82], r * .28, O, { glow: 1, lo: 1 }); } };

// ---------- what is in every place ----------
const FIGURE = [[0, 1.62], [.2, 1.5], [.24, 1.3], [.12, 1.14], [.36, 1.06], [.5, .9], [.62, .42], [.52, .38], [.36, .78], [.31, .5], [.34, -.5], [.18, -.52], [0, .22]], GHOST = [...FIGURE, ...FIGURE.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
/** Where on the figure of the map each place lies. */
const DOT = { hand: [.57, .44], mouth: [0, 1.25], heart: [.08, .88], hair: [0, 1.58], nose: [0, 1.36], ear: [.22, 1.38], belly: [0, .56], sock: [.26, -.42], lungs: [-.15, .9], arm: [-.45, .72], stomach: [.1, .68], gut: [0, .42], brain: [0, 1.48], bones: [-.26, .05], blood: [.3, .2], eye: [-.09, 1.42] };
/** The map: a figure with a golden dot. x is beside the road, and it looks at him. */
export function here(b, x, y, z, id, label) {
  const a = -Math.sign(x) * .34, g = spot([x, y, z], a), B = 0x2f4a6a; for (const e of SIDES) pole(b, CREAM, g(e * .72, 0), g(e * .72, 1.2), .07, { m: 'paint' }); b.box(CREAM, g(0, 2.35), [1.86, 2.66, .12], [0, a, 0], { m: 'paint', jitter: 0 }).box(B, g(0, 2.35, .05), [1.7, 2.5, .1], [0, a, 0], { m: 'glaze', jitter: 0 });
  plate(b, 0xe8d4c0, 'ghost', GHOST, .05, g(0, 2.18, .11), [0, a, 0], .82, { m: 'paint', jitter: 0, soft: 1 }); const [u, v] = DOT[id]; ball(b, 0xffd24a, g(u * .82, 2.18 + v * .82, .17), .1, O, { glow: 1, boost: 1.4 }); b.tor(0xffd24a, g(u * .82, 2.18 + v * .82, .16), .19, .02, [0, a, 0], { seg: 16, glow: 1, boost: 1.1 }); b.lights.push([...g(u * .82, 2.18 + v * .82, .4), 0xffd24a, 1, .2]);
  write(b, label, g(0, 1.38, .11), .24, a, CREAM, { wide: 1.5 });
}
/** The two pipes that go everywhere. s: the side, x, y: where; the rose one goes out, the blue one comes home. */
export function pipes(b, s, x, y, r = .17) { for (const [i, c] of [[0, ARTERY], [1, VEIN]]) { const u = x + i * r * 2.3; along(b, c, Array.from({ length: few(6, 8) }, (_, k, n = few(5, 7)) => { const q = P - k / n * P; return [s * u + cos(q) * r, y + sin(q) * r]; }), { m: 'candy', jitter: .02, dirt: .2, n: 8 }); for (let k = 0; k < few(2, 4); k++) b.tor(i ? 0x8fb2e4 : 0xf0a0b8, [s * u, y, -11 + k * 28 / few(2, 4) + i * 2], r * 1.04, r * .24, O, { seg: few(9, 14), m: 'candy' }); } }
/** A white cell: round, soft and busy. p: where it stands, k: size, o.cap: the colour of its cap, o.job: broom, bucket, lamp or flag. */
export function cell(b, p, a, k, o = {}) {
  const g0 = spot(p, a), g = (u, v, w = 0) => g0(u * k, v * k, w * k), W = 0xeef0f2, M = { m: 'felt', jitter: .02 }; ball(b, W, g(0, .56), [.56 * k, .54 * k, .52 * k], [0, a, 0], M); for (let i = 0; i < 5; i++) orb(b, W, g(sin(i * 2.4) * .44, .5 + cos(i * 1.9) * .3, cos(i * 2.4) * .4 - .1), .2 * k, O, M); for (const e of SIDES) { orb(b, W, g(e * .22, .06, .08), [.17 * k, .1 * k, .22 * k], [0, a, 0], M); orb(b, W, g(e * .58, .52, .16), .13 * k, O, M); } smile(b, (u, v, w) => g(u, .64 + v, .5 + w), a, .62);
  half(b, o.cap ?? VEIN, g(0, .96, -.02), [.36 * k, .24 * k, .36 * k], [0, a, 0], { m: 'cloth' }); b.box(o.cap ?? VEIN, g(0, .98, .34), [.42 * k, .05 * k, .24 * k], [.1, a, 0], { m: 'cloth' });
  if (o.job === 'broom') { pole(b, 0xb08050, g(.66, .1, .3), g(.66, 1.4, .3), .035 * k); for (let i = -2; i < 3; i++) pole(b, BUTTER, g(.66 + i * .03, .26, .3), g(.66 + i * .09, 0, .32), .03 * k, { m: 'thatch' }); } else if (o.job === 'bucket') { b.cyl(o.cap ?? VEIN, g(.72, .28, .26), .2 * k, .15 * k, .32 * k, O, { seg: 10, m: 'paint' }); for (let i = 0; i < 4; i++) orb(b, 0xf8fcff, g(.66 + (i % 2) * .13, .47 + (i > 1 ? .08 : 0), .22 + (i % 3) * .06), .09 * k, O, { m: 'candy' }); } else if (o.job === 'lamp') { pole(b, INKY, g(.66, .4, .3), g(.66, .9, .3), .025 * k, { m: 'steel' }); orb(b, 0xffd890, g(.66, .3, .3), .13 * k, O, { glow: 1, boost: 1.2 }); b.lights.push([...g(.66, .3, .3), 0xffd890, 1.6 * k, .3]); } else if (o.job === 'flag') { pole(b, CREAM, g(.62, .3, .2), g(.62, 1.7, .2), .03 * k, { m: 'paint' }); heart(b, ARTERY, g(.86, 1.5, .2), .2 * k, [0, a, 0]); }
}
/** Hangs a loose string of things from p to q. f(point, i) puts something at each of n points. */
export function swag(b, c, p, q, sag, r, n, f) { const at = t => p.map((v, i) => v + (q[i] - v) * t - (i === 1 ? 4 * sag * t * (1 - t) : 0)); cord(b, c, [0, .25, .5, .75, 1].map(at), r); for (let i = 0; i < n; i++) f?.(at((i + .5) / n), i); }
/** A thick band that goes through a whole stretch of road, seen from the end as a line with round ends: the rim of an ear, a fold. line: [across, up] along its middle, radii: how thick it is on the way. */
export function ribbon(b, c, line, radii, o = {}) {
  const n = o.k ?? few(11, 18), cu = new THREE.CatmullRomCurve3(line.map(([x, y]) => new THREE.Vector3(x, y, 0))), a = [], z = []; for (let i = 0; i <= n; i++) { const t = i / n, p = cu.getPoint(t), d = cu.getTangent(t), k = t * (radii.length - 1), j = min(radii.length - 2, Math.floor(k)), r = (radii[j] + (radii[j + 1] - radii[j]) * (k - j)) * (i === 0 || i === n ? .5 : 1); a.push([p.x - d.y * r, p.y + d.x * r]); z.unshift([p.x + d.y * r, p.y - d.x * r]); }
  return along(b, c, [...a, ...z, a[0]], { m: 'skin', ...o });
}
