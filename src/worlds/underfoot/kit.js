// The box of parts for Underfoot, where he is as small as a beetle and everybody's ordinary things are as big as houses. Everything else in this world is made from these.
// Its rule: real things that lie about in any home, never a brand, and always ten times too big. Somebody small has been here before him: ants on errands and flags on toothpicks show the way.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { P, SIDES, V3, rnd, pick, GLYPH } from '../../parts.js';
export { P, SIDES, V3, rnd, pick };
const { sin, cos, max, min, hypot } = Math;
export const TOMATO = 0xe0452f, MUSTARD = 0xeab02c, MINT = 0x7fc9ae, TEAL = 0x2f8f94, NAVY = 0x2c3e6b, CREAM = 0xf3e6c8, OAK = 0xb98552, WALNUT = 0x7a4f35, STEEL = 0xb9c2cc, PINKISH = 0xf09aa6, GRAPE = 0x8454a8, LEAFY = 0x6fae48, COAL = 0x2b2b33, POPPED = 0xfff1c4, SKYISH = 0x6fb4e0;
/** Fewer on a phone. */
export const few = (a, b) => PHONE ? (Number.isInteger(a) && Number.isInteger(b) ? Math.round(a * .7 + b * .3) : a) : b, N = [0, 0, 0];
/** Places given as across, up, forward around o, for something that looks along a. */
export const from = (o, a = 0) => { const s = sin(a), c = cos(a); return (u, v, w = 0) => [o[0] + u * c + w * s, o[1] + v, o[2] - u * s + w * c]; };
export const both = f => SIDES.forEach((s, k) => f(s, k));
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _u = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
/** The turn that makes something upright point along d. */
export const lean = d => { _e.setFromQuaternion(_q.setFromUnitVectors(_u, _d.set(...d).normalize())); return [_e.x, _e.y, _e.z]; };

// ---------- plain shapes ----------
let CRUMB, PEBBLE;
/** A lump: crumbs, berries, knobs. Simpler when it is small. */
export const lump = (b, c, p, s, r = N, o = {}) => b.add(max(...[].concat(s)) < few(.5, .16) ? CRUMB ||= new THREE.IcosahedronGeometry(1, 0) : max(...[].concat(s)) < few(3, .7) ? PEBBLE ||= new THREE.IcosahedronGeometry(1, 1) : BALL ||= new THREE.IcosahedronGeometry(1, few(2, 3)), c, p, r, s, { m: 'glaze', ...o });
let BALL;
/** A straight rod from one point to another. */
export const rod = (b, c, p, q, r, o = {}) => { const d = q.map((v, i) => v - p[i]); return b.cyl(c, p.map((v, i) => v + d[i] / 2), o.r2 ?? r, r, hypot(...d), lean(d), { seg: few(5, 8), ...o }); };
/** A bent wire, cord or cable. */
export const wire = (b, c, pts, r, o = {}) => b.tube(c, pts, r, { n: few(9, 18), seg: few(4, 6), m: 'glaze', ...o });
/** A round thing turned on a lathe, with its outline as [out, up]. */
export const turned = (b, c, p, k, pts, o = {}) => b.lathe(c, pts.map(([x, y]) => [max(.001, x * k), y * k]), p, o.r ?? N, 1, { seg: few(11, 20), m: 'glaze', ...o });
/** An outline that goes through a whole stretch of road, with joints so that it follows the planet. pts: [across, up]. Both sides can be seen. */
export function sweep(b, c, pts, o = {}) {
  const n = o.n ?? few(10, 12), w = pts.length, H = w * (n + 1), pos = [], ix = []; for (const _ of SIDES) for (let j = 0; j <= n; j++) for (const [i, [x, y]] of pts.entries()) { const z = j / n * 30 - 15, d = o.move ? o.move(i, z) : N; pos.push(x + d[0], y + d[1], z); }
  for (let j = 0; j < n; j++) for (let i = 0; i + 1 < w; i++) { const k = j * w + i; ix.push(k, k + w, k + 1, k + 1, k + w, k + w + 1, H + k, H + k + 1, H + k + w, H + k + 1, H + k + w + 1, H + k + w); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return b.add(g, c, N, N, 1, { m: 'paint', jitter: .02, dirt: .6, ...o });
}
/** A long bar beside or above the road. */
export const bar = (b, c, x, y, w, h, o = {}) => b.add(new THREE.BoxGeometry(w, h, 30, 1, 1, 10), c, [x, y, 0], N, 1, { m: 'wood', jitter: .03, ...o });
const outlines = {};
/** A flat thing cut from a sheet: cardboard, a biscuit, a leaf. id: a name for the outline, pts: the outline, d: how thick. It stands upright and looks to z. */
export function cut(b, c, id, pts, d, p, r = N, s = 1, o = {}) { const g = outlines[id] ||= (() => { const S = new THREE.Shape(); const v = pts.map(q => new THREE.Vector2(...q)); S.setFromPoints(o.sharp ? v : new THREE.SplineCurve([...v, v[0]]).getPoints(pts.length * few(2, 4))); return new THREE.ExtrudeGeometry(S, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2); })(); return b.add(g, c, p, r, s, { m: 'paint', ...o }); }

// ---------- letters ----------
/** Words made of square dots, for labels and signs. p: the middle, h: how high the letters are, a: where they look. */
export function words(b, text, p, h, a, c, o = {}) {
  const L = [...text.toUpperCase()].map(k => k === ' ' ? ['..', '..', '..', '..', '..'] : DIGIT[k] || GLYPH[k]).filter(Boolean), W = L.reduce((n, l) => n + l[0].length + 1, -1), k = min(h / 5, (o.w ?? 99) / W), g = from(p, a); let x = -W / 2;
  for (const l of L) { l.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') { let e = i; while (row[e + 1] === '#') e++; b.box(c, g((x + (i + e + 1) / 2) * k, (2 - j) * k), [(e - i + 1) * k, k, o.d ?? .03], [0, a, 0], { m: 'paint', jitter: 0, ...o }); i = e; } }); x += l[0].length + 1; } return b;
}
const DIGIT = Object.fromEntries('0###/#.#/#.#/#.#/### 1.#./##./.#./.#./### 2###/..#/###/#../### 3###/..#/.##/..#/### 4#.#/#.#/###/..#/..# 5###/#../###/..#/### 6###/#../###/#.#/### 7###/..#/.#./.#./.#. 8###/#.#/###/#.#/### 9###/#.#/###/..#/### !.#./.#./.#./.../.#. %#.#/..#/.#./#../#.# ?###/..#/.##/.../.#.'.split(' ').map(g => [g[0], g.slice(1).split('/')]));

// ---------- who lives here ----------
/** An ant on an errand. s: half its length; load: the colour of what it carries. */
export function ant(b, p, a, s, load, c = 0x6b3226) {
  const g = from(p, a), R = [0, a, 0], m = { m: 'glaze', jitter: .03 }; lump(b, c, g(0, s * .52, -s * .62), [s * .3, s * .28, s * .42], R, m); lump(b, c, g(0, s * .46, 0), [s * .17, s * .17, s * .27], R, m); lump(b, c, g(0, s * .56, s * .48), [s * .25, s * .23, s * .24], R, m);
  for (const e of SIDES) { for (const w of [-.2, .02, .22]) b.limb(c, [g(e * s * .1, s * .42, w * s), g(e * s * .42, s * .6, w * s * 2), g(e * s * .62, 0, w * s * 3)], [s * .035, s * .035, s * .02], { n: few(3, 5), seg: 3, m: 'glaze' }); wire(b, c, [g(e * s * .09, s * .72, s * .58), g(e * s * .22, s * 1.0, s * .72), g(e * s * .3, s * .92, s * 1.0)], s * .025, { n: 4, seg: 3 }); lump(b, 0xffffff, g(e * s * .14, s * .62, s * .64), s * .075, N, m); lump(b, COAL, g(e * s * .145, s * .62, s * .7), s * .042, N, m); }
  if (load) lump(b, load, g(0, s * 1.12, s * .1), [s * .52, s * .34, s * .44], [.2, a, .15], { m: 'cookie' });
}
/** A few of them in a row at the edge of the road. */
export const errand = (b, s, y, z, n, load = 0xd9a45a, x = 4.75) => { for (let i = 0; i < n; i++) ant(b, [s * (x + sin(i * 2.1) * .22), y, z - i * 1.5], s > 0 ? P : 0, .5, i % 3 === 2 ? 0 : [load, 0xf1d9a0, load][i % 3]); };
/** A toothpick in half a cork, with a paper flag and a paw on it. */
export function flag(b, x, y, z, s, c = TOMATO, a = 0) { b.cyl(0xc59a68, [x, y + s * .11, z], s * .2, s * .24, s * .24, N, { seg: 9, m: 'cookie' }).cyl(0xe6cf9c, [x, y + s * .85, z], s * .025, s * .032, s * 1.5, N, { seg: 5, m: 'wood' }); const g = from([x, y + s * 1.34, z], a), q = [[0, -.22], [.68, -.2], [.55, 0], [.68, .2], [0, .24]]; cut(b, c, 'pennant', q, .03, g(0, 0), [0, a, 0], s, { sharp: 1, jitter: .02 }); for (const e of SIDES) { b.sph(CREAM, g(.24 * s, -.03 * s, e * .02 * s), [.085 * s, .065 * s, .012 * s], [0, a, 0], { m: 'paint', lo: 1 }); for (let i = 0; i < 3; i++) b.sph(CREAM, g((.15 + i * .09) * s, (.07 + (i === 1 ? .025 : 0)) * s, e * .02 * s), [.032 * s, .038 * s, .012 * s], [0, a, 0], { m: 'paint', lo: 1 }); } }
/** Crumbs that somebody has dropped. */
export const crumbs = (b, x, y, z, n, w, c = [0xd9a45a, 0xe8c07a, 0xb97f42]) => { for (let i = 0; i < n; i++) { const s = .07 + b.r() * .17; lump(b, c[i % c.length], [x + rnd(b, -w, w), y + s * .4, z + rnd(b, -w, w)], [s, s * .7, s * .9], [i, i * 2, 0], { m: 'cookie' }); } };
/** One popped corn: a hull with white clouds on it. */
export function popped(b, p, s, a = 0, o = {}) { const e = new THREE.Euler(a, a * 1.7, a * .6), put = (c, x, y, z, r) => lump(b, c, V3([x, y, z]).multiplyScalar(s).applyEuler(e).add(V3(p)).toArray(), r * s, [x * 9, a, y * 9], { m: 'cookie', jitter: .04, ...o }); put(POPPED, .02, .28, 0, .42); put(0xffe6a4, -.34, .02, .1, .36); put(POPPED, .33, -.04, .13, .37); put(0xfff8e2, .02, .02, .34, .34); put(0xffe6a4, 0, 0, -.32, .35); put(0xc87d2c, 0, -.32, .02, .2); }

// ---------- the kitchen ----------
/** A glass jar with a lid and something in it. fillc: the colour, h: how high, r: half its width. */
export function jar(b, p, r, h, fillc, lid = TOMATO, o = {}) { const [x, y, z] = p; b.cyl(fillc, [x, y + h * .42, z], r * .93, r * .93, h * .78, N, { seg: few(12, 20), m: o.m ?? 'glaze' }); b.lathe(o.glass ?? 0xcfe6e2, [[r * .97, .02], [r, h * .1], [r, h * .8], [r * .84, h * .9], [r * .84, h * .93]], p, N, 1, { seg: few(12, 20), m: 'glaze' }); b.cyl(lid, [x, y + h * .96, z], r * .92, r * .92, h * .13, N, { seg: few(12, 20), m: 'paint' }); if (o.label) { b.cyl(CREAM, [x, y + h * .45, z], r * 1.015, r * 1.015, h * .36, N, { seg: few(12, 20), m: 'paint' }); lump(b, o.label, [x - Math.sign(x) * r * 1.0, y + h * .45, z], [r * .1, h * .11, h * .11], N); } }
/** A bottle: shoulders, neck and cap. */
export function bottle(b, p, r, h, c, cap = CREAM, o = {}) { const w = r / h; turned(b, c, p, h, [[0, 0], [w, .015], [w, .55], [w * .8, .68], [w * .36, .78], [w * .32, .92]], { m: o.m ?? 'glaze' }); b.cyl(cap, [p[0], p[1] + h * .95, p[2]], r * .42, r * .42, h * .1, N, { seg: few(9, 14), m: 'paint' }); if (o.label) { b.cyl(o.label, [p[0], p[1] + h * .32, p[2]], r * 1.02, r * 1.02, h * .3, N, { seg: few(11, 20), m: 'paint' }); if (o.mark) lump(b, o.mark, [p[0] - Math.sign(p[0]) * r, p[1] + h * .32, p[2]], [r * .12, h * .08, h * .08]); } }
/** A tin with a paper label. */
export function tin(b, p, r, h, c, o = {}) { const [x, y, z] = p, S = { seg: few(12, 20) }; b.cyl(STEEL, [x, y + h / 2, z], r * .97, r * .97, h, N, { ...S, m: 'steel' }).cyl(c, [x, y + h * .5, z], r, r, h * .82, N, { ...S, m: 'paint' }); for (const v of [.02, .98]) b.tor(STEEL, [x, y + h * v, z], r * .97, r * .045, [P / 2, 0, 0], { seg: few(12, 20), m: 'steel' }); if (o.stripe) b.cyl(o.stripe, [x, y + h * .36, z], r * 1.012, r * 1.012, h * .22, N, { ...S, m: 'paint' }); }
/** Spoon, fork or knife. p: the middle, a: where the end points, k: how long. */
export function cutlery(b, kind, p, a, k, o = {}) {
  const e = new THREE.Euler(o.up ?? 0, a, o.roll ?? 0, 'YXZ'), g = (x, y, z) => V3([x, y, z]).multiplyScalar(k).applyEuler(e).add(V3(p)).toArray(), c = o.c ?? STEEL, m = { m: 'steel', jitter: .02 };
  b.limb(c, [g(0, .01, -.5), g(0, .02, -.3), g(0, .035, 0), g(0, .02, .2)], [.032 * k, .026 * k, .014 * k, .017 * k], { n: few(7, 12), seg: few(5, 8), ...m });
  if (kind === 'spoon') { const t = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromEuler(e)); b.lathe(c, [[.001, -.03], [.05, -.024], [.078, 0], [.074, .003], [.045, -.017], [.001, -.022]].map(q => q.map(v => v * k)), g(0, .02, .32), [t.x, t.y, t.z], [1, 1, 1.55], { seg: few(12, 18), ...m }); }
  else if (kind === 'fork') { b.limb(c, [g(0, .02, .18), g(0, 0, .25), g(0, .005, .31)], [.018 * k, .05 * k, .045 * k], { n: 5, seg: 6, ...m }); for (let i = 0; i < 4; i++) b.limb(c, [g((i - 1.5) * .029, .004, .29), g((i - 1.5) * .03, -.012, .4), g((i - 1.5) * .028, .02, .5)], [.012 * k, .011 * k, .004 * k], { n: 4, seg: 4, ...m }); }
  else { const q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromEuler(e)); b.add(new THREE.BoxGeometry(.012 * k, .065 * k, .34 * k), c, g(0, .02, .33), [q.x, q.y, q.z], 1, m); }
}
/** A box from the shop, with a face, a stripe and a round picture. a: where its front looks. */
export function packet(b, p, s, a, c, d, o = {}) { const [w, h, t] = s, g = from(p, a), R = [0, a, 0]; b.box(c, g(0, h / 2, 0), s, R, { m: 'paint', jitter: .02 }).box(d, g(0, h * .16, 0), [w * 1.008, h * .17, t * 1.012], R, { m: 'paint' }); for (const e of SIDES) { lump(b, o.dot ?? CREAM, g(0, h * .46, e * t * .5), [w * .36, w * .36, .05], R, { m: 'paint' }); if (o.say) words(b, o.say, g(0, h * .82, e * (t * .5 + .02)), h * .13, a + (e < 0 ? P : 0), o.ink ?? CREAM, { w: w * .86 }); } if (o.open) for (const e of SIDES) b.box(c, g(0, h * 1.04, e * t * .62), [w * .98, .06, t * .45], [e * -.7, a, 0], { m: 'paint' }); }
/** A carton with a pointed roof. */
export function carton(b, p, w, h, a, c, d = CREAM) { const g = from(p, a), R = [0, a, 0]; b.box(d, g(0, h * .39, 0), [w, h * .78, w], R, { m: 'paint', jitter: .02 }).box(c, g(0, h * .2, 0), [w * 1.012, h * .3, w * 1.012], R, { m: 'paint' }); const G = ROOF ||= (() => { const t = new THREE.CylinderGeometry(.5, .5, 1, 3, 1).rotateX(P / 2).rotateZ(P); t.computeBoundingBox(); const q = t.boundingBox; t.translate(0, -q.min.y, 0).scale(1 / (q.max.x - q.min.x), 1 / (q.max.y - q.min.y), 1); return t; })(); b.add(G, c, g(0, h * .775, 0), R, [w, h * .17, w], { m: 'paint', flat: 1 }).box(d, g(0, h * .96, 0), [.1 * w, h * .09, w], R, { m: 'paint' }); b.cyl(TOMATO, g(w * .26, h * .87, 0), w * .13, w * .13, w * .1, [0, a, -.9], { seg: 10, m: 'paint' }); }
let ROOF;
/** A slice of bread that stands or lies. */
export const LOAF = [[-.44, -.5], [.44, -.5], [.45, .1], [.54, .28], [.42, .47], [0, .53], [-.42, .47], [-.54, .28], [-.45, .1]];
export const bread = (b, p, r, k, crumb = 0xe9c98e, crust = 0xa8672e) => { cut(b, crust, 'loaf', LOAF, .14, p, r, k, { m: 'cookie' }); cut(b, crumb, 'crumb', LOAF.map(q => q.map(v => v * .88)), .16, p, r, k, { m: 'cookie' }); };

// ---------- the drawer with everything in it ----------
/** A pencil. p: where its tip is, d: where the other end is, k: how thick. */
export function pencil(b, p, d, k, c, o = {}) { const v = d.map((q, i) => q - p[i]), L = hypot(...v), e = lean(v), g = t => p.map((q, i) => q + v[i] * t / L), H = { seg: 6, flat: 1, jitter: .02 }; b.cone(c, g(k * .35), k * .28, k * .7, lean(v.map(q => -q)), { seg: 6, m: 'paint' }).cyl(0xe6c492, g(k * 1.35), k * .82, k * .24, k * 1.5, e, { ...H, m: 'wood' }).cyl(c, g((L + k * 1.9) / 2), k, k, L - k * 2.1, e, { ...H, m: 'paint' }); if (o.end !== 0) b.cyl(STEEL, g(L + k * .3), k * 1.02, k * 1.02, k * .8, e, { seg: 9, m: 'steel' }).cyl(PINKISH, g(L + k * 1.1), k * .95, k * .95, k * 1.1, e, { seg: 9, m: 'felt' }); }
/** A screw. p: its tip, d: where its head is. */
export function screw(b, p, d, r, c = STEEL) { const v = d.map((q, i) => q - p[i]), L = hypot(...v), e = lean(v), g = t => p.map((q, i) => q + v[i] * t), n = few(5, 9), S = { m: 'steel', jitter: .03 }; b.cyl(c, g(.5), r * .62, r * .2, L, e, { seg: few(6, 9), ...S }); for (let i = 0; i < n; i++) b.cyl(c, g(.1 + i / n * .72), r * (.5 + i / n * .52), r * (.3 + i / n * .4), L * .05, e, { seg: few(7, 11), ...S }); b.cyl(c, g(1), r * 2, r * 1.1, r * .9, e, { seg: few(9, 14), ...S }); const t = g(1 + r * .48 / L); for (const a of [0, P / 2]) { _q.setFromUnitVectors(_u, _d.set(...v).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(_u, a)); _e.setFromQuaternion(_q); b.box(COAL, t, [r * 2.5, r * .12, r * .4], [_e.x, _e.y, _e.z], { m: 'iron' }); } }
/** A six-sided nut with its hole. */
export const nut = (b, p, r, rot = N, c = STEEL) => b.add(NUT ||= (() => { const s = new THREE.Shape(); for (let i = 0; i < 6; i++) s[i ? 'lineTo' : 'moveTo'](cos(i * P / 3), sin(i * P / 3)); const h = new THREE.Path(); h.absarc(0, 0, .55, 0, 2 * P); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: .7, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 1, curveSegments: 8 }).translate(0, 0, -.35); })(), c, p, rot, r, { m: 'steel' });
let NUT;
/** A button with four holes and thread. r: half its width. It lies flat unless rot says so. */
export function button(b, p, r, c, rot = N, th = CREAM) { const e = new THREE.Euler(...rot), g = (x, y, z) => V3([x, y, z]).multiplyScalar(r).applyEuler(e).add(V3(p)).toArray(); b.lathe(c, [[.001, -.1], [.9, -.1], [1, 0], [.95, .12], [.8, .13], [.72, .05], [.001, .05]].map(q => q.map(v => v * r)), p, rot, 1, { seg: few(12, 22), m: 'candy', jitter: .03 }); for (const x of SIDES) for (const z of SIDES) b.cyl(COAL, g(x * .24, .055, z * .24), .11 * r, .11 * r, .02 * r, rot, { seg: 7, m: 'iron' }); for (const x of SIDES) b.box(th, g(x * .24, .08, 0), [.09 * r, .05 * r, .5 * r], rot, { m: 'cloth' }); }
/** A reel of thread. */
export function reel(b, p, r, h, c, rot = N) { const e = new THREE.Euler(...rot), g = v => V3([0, v * h, 0]).applyEuler(e).add(V3(p)).toArray(), S = { seg: few(12, 20) }; b.cyl(c, g(0), r * .82, r * .82, h * .74, rot, { ...S, m: 'knit' }); for (let i = 0; i < few(4, 8); i++) b.tor(c, g((i / few(3, 7) - .5) * .66), r * .82, h * .035, [rot[0] + P / 2, rot[1], rot[2]], { seg: few(12, 18), m: 'knit' }); for (const s of SIDES) b.cyl(0xd3a871, g(s * .435), s > 0 ? r : r * .86, s > 0 ? r * .86 : r, h * .13, rot, { ...S, m: 'wood' }).cyl(WALNUT, g(s * .505), r * .24, r * .24, .02, rot, { seg: 9, m: 'wood' }); }
/** A sock that nobody can find. g: from from(), s: how long its leg is. */
export function sock(b, g, s, c, d = CREAM, o = {}) { const at = o.at ?? ((u, v) => g(u, v)), F = { m: 'knit', jitter: .03 }; b.limb(c, [at(0, s), at(0, s * .55), at(.03 * s, s * .16), at(.32 * s, s * .02), at(.66 * s, s * .02)], [.19 * s, .175 * s, .2 * s, .175 * s, .13 * s], { n: few(9, 16), seg: few(6, 10), ...F }); b.limb(d, [at(0, s * 1.08), at(0, s * .9)], [.205 * s, .2 * s], { n: 3, seg: few(7, 11), ...F }); lump(b, d, at(.7 * s, s * .02), .145 * s, N, F); lump(b, d, at(-.03 * s, s * .06), .17 * s, N, F); for (const v of [.74, .6]) b.limb(d, [at(0, s * (v + .035)), at(0, s * (v - .035))], [.19 * s, .19 * s], { n: 2, seg: few(7, 11), ...F }); }
/** A plug with its pins, on the end of a cable. It looks along a. */
export function plug(b, p, a, s, c = CREAM) { const g = from(p, a); b.cyl(c, g(0, 0, 0), s * .5, s * .34, s * .9, lean([sin(a), 0, cos(a)]), { seg: few(9, 14), m: 'paint' }); for (const e of SIDES) rod(b, STEEL, g(e * s * .2, 0, s * .4), g(e * s * .2, 0, s * .95), s * .07, { m: 'steel' }); lump(b, c, g(0, 0, -s * .5), [s * .2, s * .2, s * .3], [0, a, 0], { m: 'paint' }); }
/** A light bulb of the old kind. p: its foot, k: its height. glow: its colour when it is on. */
export function bulb(b, p, k, glow, r = N) { const e = new THREE.Euler(...r), g = y => V3([0, y * k, 0]).applyEuler(e).add(V3(p)).toArray(); b.lathe(glow ?? 0xe4ecec, [[.09, .28], [.14, .36], [.3, .6], [.31, .76], [.2, .94], [.001, 1]].map(q => q.map(v => v * k)), p, r, 1, glow ? { seg: few(11, 18), glow: 1, boost: 1.1 } : { seg: few(11, 18), m: 'glaze' }); for (let i = 0; i < 4; i++) b.cyl(0xb9a27a, g(.06 + i * .06), k * .115, k * .105, k * .045, r, { seg: 9, m: 'brass' }); b.cyl(COAL, g(.015), k * .05, k * .03, k * .04, r, { seg: 7, m: 'iron' }); if (glow) b.lights.push([...g(.7), glow, k * 1.6, b.r()]); }

// ---------- people, as much of them as he can see ----------
/** A shoe with somebody in it, as far as the knee. p: the ground under the heel, a: where the toes point, s: half the shoe's length. kind: sneaker, boot, brogue, wellie, sandal. leg: the colour of the trousers. h: how high it goes. */
export function foot(b, p, a, s, kind, c, leg, h, o = {}) {
  const g = from(p, a), R = [0, a, 0], m = { m: kind === 'sneaker' ? 'cloth' : 'leather', jitter: .03 }, sole = kind === 'sneaker' ? CREAM : COAL, seg = few(8, 13);
  const base = [[-.3, -.22], [-.33, .1], [-.27, .5], [-.36, 1], [-.36, 1.45], [-.2, 1.76], [.08, 1.8], [.32, 1.5], [.36, 1.05], [.28, .5], [.32, .1], [.28, -.22], [0, -.34]]; cut(b, sole, 'sole', base, .2, g(0, s * .1, 0), [P / 2, 0, -a], s);
  if (kind === 'sandal') { b.limb(o.skin ?? 0xd9a078, [g(0, s * .5, -s * .05), g(0, s * .42, s * .5), g(0, s * .3, s * 1.1), g(0, s * .27, s * 1.5)], [s * .27, s * .27, s * .28, s * .22], { n: few(6, 11), seg, m: 'skin' }); for (let i = 0; i < 5; i++) lump(b, o.skin ?? 0xd9a078, g((i - 2) * s * .125, s * .27, s * (1.64 - Math.abs(i - 1.2) * .07)), [s * .08, s * .085, s * .14], R, { m: 'skin' }); for (const w of [.55, 1.15]) b.limb(c, [g(-s * .36, s * .2, w * s), g(0, s * .62 - (w > 1 ? s * .06 : 0), w * s), g(s * .36, s * .2, w * s)], [s * .05, s * .08, s * .05], { n: 7, seg: 5, m: 'leather' }); }
  else { b.limb(c, [g(0, s * .5, -s * .18), g(0, s * .5, s * .22), g(0, s * .44, s * .7), g(0, s * .36, s * 1.2), g(0, s * .32, s * 1.68)], [s * .27, s * .33, s * .34, s * .34, s * .19], { n: few(8, 14), seg, ...m }); lump(b, kind === 'sneaker' ? CREAM : c, g(0, s * .3, s * 1.5), [s * .33, s * .2, s * .32], R, m); if (kind === 'sneaker' || kind === 'brogue') { for (let i = 0; i < 4; i++) wire(b, o.lace ?? CREAM, [g(-s * .19, s * (.8 - i * .075), s * (.4 + i * .17)), g(0, s * (.89 - i * .075), s * (.44 + i * .17)), g(s * .19, s * (.8 - i * .075), s * (.4 + i * .17))], s * .035, { n: 5, seg: 4, m: 'cloth' }); if (kind === 'sneaker') for (const e of SIDES) b.box(o.lace ?? CREAM, g(e * s * .335, s * .46, s * .55), [s * .03, s * .1, s * .55], [.35, a, 0], { m: 'cloth' }); else b.box(sole, g(0, s * .1, -s * .02), [s * .56, s * .22, s * .5], R, { m: 'leather' }); } }
  const top = kind === 'boot' || kind === 'wellie' ? s * 1.75 : s * .8; if (top > s) { b.limb(c, [g(0, s * .5, 0), g(0, s * 1.1, s * .02), g(0, top, 0)], [s * .33, s * .31, s * .36], { n: 6, seg, ...m }); b.tor(kind === 'wellie' ? CREAM : c, g(0, top, 0), s * .36, s * .05, [P / 2, 0, 0], { seg: few(10, 16), ...m }); }
  if (h <= top) return; const T = v => top * .9 + (h - top * .9) * v, L = (r, m) => b.limb(leg, [0, .14, .3, .46, .62, 1].map((v, i) => g(s * [0, -.02, -.02, .03, 0, 0][i], T(v), s * [0, -.06, -.1, .06, -.02, -.25][i])), r.map(q => q * s), { n: few(8, 15), seg, m, jitter: .03 });
  if (o.bare) { L([.2, .27, .36, .27, .33, .46], 'skin'); b.limb(o.bare, [g(0, T(0) - s * .1, 0), g(0, T(.1), -s * .04), g(0, T(.17), -s * .07)], [s * .235, s * .27, s * .31], { n: 4, seg, m: 'knit' }); if (o.skirt) b.lathe(o.skirt, [[1.5, -2.4], [1.42, -1.2], [1.1, 1], [.7, 4]].map(q => q.map(v => v * s)), g(o.mid ?? 0, T(.66), 0), N, 1, { seg: few(12, 20), m: 'cloth' }); } else { L([.44, .42, .42, .42, .46, .56], 'cloth'); b.limb(leg, [g(0, T(0) - s * .04, 0), g(0, T(.045), 0)], [s * .5, s * .48], { n: 2, seg, m: 'cloth' }); }
}
/** A book that stands or lies. s: [thick, high, deep]. */
export function book(b, p, s, r, c, o = {}) { const e = new THREE.Euler(...r), g = (x, y, z) => V3([x, y, z]).applyEuler(e).add(V3(p)).toArray(), [t, h, d] = s; b.box(0xe9dfc4, g(0, 0, 0), [t * .8, h * .95, d * .95], r, { m: 'plank' }); for (const x of SIDES) b.box(c, g(x * t * .45, 0, 0), [t * .1, h, d], r, { m: 'leather' }); b.box(c, g(0, 0, d * .49), [t, h, d * .05], r, { m: 'leather' }); for (const y of [.34, -.34]) b.box(o.d ?? MUSTARD, g(0, y * h, d * .5), [t * .9, h * .05, d * .05], r, { m: 'gold' }); }
