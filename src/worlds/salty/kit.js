// The box of parts for Salty Paws, where the sea has a plug and somebody has pulled it.
// Its story: long ago everybody kept a little sea of their own in a bottle. Somebody poured them all together, so that it would belong to everyone, and put in a plug on a chain. Now a dog has pulled it. Baron Cork, a cormorant, bottles the water that runs out and wants to sell it back. The crabs have guarded the plug for a thousand years, and nobody ever asked them why.
// In every place: the chain of the plug with one link that has a word on it (sixteen places, sixteen words, one message), crabs at work, and one of Baron Cork's bottles with a price on it.
// All of it is our own. Old legends belong to everybody; other people's stories, characters, ships and flags don't, so nothing here comes from a book, a film or a series.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { P, SIDES, V3, rnd, pick, GLYPH, HANG } from '../../parts.js';
export { P, SIDES, V3, rnd, pick, HANG };
const { sin, cos, abs, max, min, hypot, sqrt } = Math;
export const TIDE = 0x2f8088, DEEP = 0x1f4a62, TEAK = 0x8a6248, TAR = 0x3a2c2c, SAIL = 0xe8dcc0, ROPE = 0xc8a878, CORAL = 0xd87860, BRINE = 0x8cc8c0, MOSS = 0x6f8a50, SHELL = 0xeed8c0, BRASS = 0xd8a848, INK = 0x282438, PLUM = 0x64466e, FOAM = 0xe4f0ea, KELP = 0x5a6a3c, AMBER = 0xf0b050;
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
export function ball(b, c, p, s, r = O, o = {}) { const k = max(...[].concat(s)) < .3 ? 'b0' : 'b', [w, h] = k === 'b' ? [few(13, 19), few(8, 12)] : [few(9, 13), few(6, 9)]; round[k] ||= new THREE.SphereGeometry(1, w, h); return b.add(round[k], c, p, r, s, { m: 'glaze', ...o }); }
export const half = (b, c, p, s, r = O, o = {}) => b.add(round.h ||= new THREE.SphereGeometry(1, few(14, 24), few(5, 9), 0, 2 * P, 0, P / 2), c, p, r, s, { m: 'glaze', ...o });
/** A straight pole between two points; o.end: how thick it is at the second one. */
export const pole = (b, c, p, q, r, o = {}) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; return b.cyl(c, [p[0] + d[0] / 2, p[1] + d[1] / 2, p[2] + d[2] / 2], o.end ?? r, r, hypot(...d), aim(d), { seg: few(6, 9), m: 'wood', ...o }); };
export const cord = (b, c, pts, r, o = {}) => b.tube(c, pts, r, { n: few(8, 16), seg: few(4, 6), m: 'cloth', ...o });
/** Turned on a wheel: the outline as [out, up], k times as large. */
export const thrown = (b, c, p, k, line, o = {}) => b.lathe(c, line.map(([x, y]) => [max(.001, x) * k, y * k]), p, o.r ?? O, 1, { seg: few(12, 22), m: 'clay', ...o });
/** The round end of a limb: how wide it still is, and how far out. */
const DOME = [[.76, .62], [.03, 25]];
/** A limb with round ends. radii: how thick it is along the way. */
export function limb(b, c, pts, radii, o = {}) {
  const N = o.n ?? few(9, 17), S = o.seg ?? few(8, 13), cu = new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), F = cu.computeFrenetFrames(N), at = [], ix = [], rings = [];
  const ringAt = (i, r, off) => { const q = cu.getPointAt(i / N), t = F.tangents[i], n = F.normals[i], m = F.binormals[i], d = off * r; for (let s = 0; s <= S; s++) { const a = s / S * 2 * P, u = -cos(a) * r, v = sin(a) * r; at.push(q.x + n.x * u + m.x * v, q.y + n.y * u + m.y * v, q.z + n.z * u + m.z * v); } rings.push([t, d]); if (off) for (let s = 1; s <= S + 1; s++) { const k = at.length - s * 3; at[k] += t.x * d; at[k + 1] += t.y * d; at[k + 2] += t.z * d; } };
  const size = i => { const k = i / N * (radii.length - 1), a = Math.floor(k), f = k - a, e = f * f * (3 - 2 * f); return radii[a] + ((radii[a + 1] ?? radii[a]) - radii[a]) * e; }, tip = (i, g) => { const r = size(i); if (r > .035) for (const [k, l] of g > 0 ? DOME : [...DOME].reverse()) ringAt(i, r * k, g * l); };
  tip(0, -1); for (let i = 0; i <= N; i++) ringAt(i, size(i), 0); tip(N, 1);
  for (let j = 0; j < rings.length - 1; j++) for (let s = 0; s < S; s++) { const a = j * (S + 1) + s, d = a + S + 1; ix.push(a, d, a + 1, d, d + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(ix); g.computeVertexNormals(); return b.add(g, c, O, O, 1, { m: 'leather', ...o });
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

/** A pair of eyes with a light in them. */
export const eyes = (b, p, w, r, dir = 1, c = INK) => { for (const e of SIDES) { ball(b, c, [p[0] + e * w, p[1], p[2]], r, O, { m: 'glaze', jitter: 0 }); b.sph(0xffffff, [p[0] + e * w - r * .2, p[1] + r * .4, p[2] + dir * r * .82], r * .28, O, { glow: 1, lo: 1 }); } };
/** Hangs a loose string of things from p to q. f(point, i) puts something at each of n points. */
export function swag(b, c, p, q, sag, r, n, f) { const at = t => p.map((v, i) => v + (q[i] - v) * t - (i === 1 ? 4 * sag * t * (1 - t) : 0)); cord(b, c, [0, .25, .5, .75, 1].map(at), r); for (let i = 0; i < n; i++) f?.(at((i + .5) / n), i); }

// ---------- what is in every place ----------
/** The words on the chain, one for each place. Read in this order they are the message of whoever made the sea. */
export const LINKS = { deck: 'WHOEVER', turtle: 'PULLED', ink: 'ME', moon: 'WAS', harbour: 'LONELY', flute: 'SO', plug: 'FILL', fog: 'THE', reef: 'SEA', ladle: 'WITH', elmo: 'FRIENDS', kites: 'AND', cork: 'LET', salt: 'NOBODY', wreck: 'OWN', drop: 'IT' };
/** One link of the chain, long along d (0 along the road, 1 upright). */
const link = (b, c, p, k, r) => b.add(round.link ||= (() => { const n = few(14, 22), pts = Array.from({ length: n }, (_, i) => { const a = i / n * 2 * P; return new THREE.Vector3(0, sin(a) * .42, cos(a) * .55 + Math.sign(cos(a)) * .3); }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), n, .15, few(5, 8), true); })(), c, p, r, k, { m: 'brass', jitter: .05 });
/** The chain of the plug. It lies along the whole stretch at x, y; every other link stands up. */
export function chain(b, x, y, k = .55) { const n = Math.round(30 / (1.3 * k)); for (let i = 0; i < n; i++) link(b, i % 2 ? 0x9a7a48 : 0x86683e, [x + .06 * sin(i * 1.9), y + (i % 2 ? .4 * k : .16 * k), -15 + (i + .5) * 30 / n], k, [0, 0, i % 2 ? .15 : P / 2 - .1]); }
/** The link with the word. It stands on its end beside the road and looks at him. */
export function word(b, x, y, z, id) { const a = -Math.sign(x) * .4, g = spot([x, y, z], a); for (const e of SIDES) { limb(b, 0xb08a4c, [g(e * .5, 0), g(e * 1.18, .5), g(e * 1.24, 1.5), g(e * .8, 2.5), g(0, 2.76)], [.24, .27, .27, .27, .26], { n: few(9, 14), seg: few(7, 11), m: 'brass' }); orb(b, BRINE, g(e * 1.2, .3, .1), [.24, .18, .22], O, { m: 'clay' }); } b.box(DEEP, g(0, 1.4), [2.1, .8, .16], [0, a, 0], { m: 'glaze', jitter: 0 }); write(b, LINKS[id], g(0, 1.4, .1), .46, a, 0xffe0a0, { wide: 1.8, glow: 1, boost: .9 }); b.lights.push([...g(0, 1.4, .5), 0xffd890, 2, .2]); }
/** A bottle of sea that Baron Cork has put a price on. */
export function bottle(b, p, k, a = 0) { const g0 = spot(p, a), g = (u, v, w = 0) => g0(u * k, v * k, w * k); thrown(b, 0x5fa8a8, p, k, [[.5, 0], [.56, .1], [.56, 1.0], [.4, 1.3], [.19, 1.5], [.18, 1.86], [.24, 1.9]], { m: 'ice', seg: few(10, 16) }); b.cyl(0xb88a58, g(0, 2.02), .17 * k, .15 * k, .3 * k, O, { seg: 9, m: 'bark' }); b.box(SAIL, g(0, .62, .54), [.72 * k, .5 * k, .06 * k], [0, a, 0], { m: 'paint' }); write(b, 'MINE', g(0, .62, .59), .2 * k, a, INK, { wide: .56 * k }); }
/** A crab on duty. It has guarded the plug for a thousand years, and it is still polite. o.job: mop, lamp, flag or book. */
export function crab(b, p, a, k, o = {}) {
  const g0 = spot(p, a), g = (u, v, w = 0) => g0(u * k, v * k, w * k), C = o.c ?? 0xc87850, M = { m: 'clay', jitter: .03 }; ball(b, C, g(0, .5), [.62 * k, .36 * k, .44 * k], [0, a, 0], M); half(b, 0xe8c8a0, g(0, .42, .05), [.52 * k, -.24 * k, .4 * k], [0, a, 0], M);
  for (const e of SIDES) { for (let i = 0; i < 3; i++) limb(b, C, [g(e * .45, .42, -.2 + i * .18), g(e * .86, .5, -.3 + i * .24), g(e * .98, .02, -.34 + i * .28)], [.07 * k, .065 * k, .03 * k], { n: 5, seg: 5, ...M }); limb(b, C, [g(e * .5, .5, .24), g(e * .86, .7, .4), g(e * .74, .98, .5)], [.09 * k, .1 * k, .1 * k], { n: 5, seg: 6, ...M }); orb(b, C, g(e * .72, 1.12, .52), [.2 * k, .24 * k, .13 * k], [0, a, e * .3], M); pole(b, C, g(e * .17, .74, .26), g(e * .19, 1.02, .32), .035 * k, M); orb(b, 0xfff8ec, g(e * .19, 1.08, .32), .11 * k, O, { m: 'glaze' }); orb(b, INK, g(e * .18, 1.08, .41), .055 * k, O, { m: 'glaze' }); }
  b.limb(INK, [g(-.14, .5, .47), g(0, .43, .49), g(.14, .5, .47)], [.02 * k, .03 * k, .02 * k], { n: 5, seg: 4 }); half(b, o.cap ?? TIDE, g(0, .8, -.04), [.3 * k, .2 * k, .28 * k], [0, a, 0], { m: 'cloth' }); b.tor(SAIL, g(0, .81, -.04), .29 * k, .045 * k, [P / 2, 0, 0], { seg: 14, m: 'cloth' });
  if (o.job === 'mop') { pole(b, TEAK, g(.78, 0, .62), g(.7, 1.9, .5), .04 * k); for (let i = 0; i < 5; i++) limb(b, SAIL, [g(.78, .2, .62), g(.78 + sin(i * 1.26) * .24, .03, .62 + cos(i * 1.26) * .24)], [.05 * k, .07 * k], { n: 3, seg: 5, m: 'knit' }); } else if (o.job === 'lamp') { b.box(BRASS, g(.74, 1.36, .54), [.24 * k, .05 * k, .24 * k], [0, a, 0], { m: 'brass' }); orb(b, 0xffd890, g(.74, 1.54, .54), .15 * k, O, { glow: 1, boost: 1.1 }); b.lights.push([...g(.74, 1.54, .54), 0xffc870, 1.8 * k, .3]); } else if (o.job === 'flag') { pole(b, TEAK, g(.74, .9, .54), g(.74, 2.3, .54), .035 * k); sheet(b, o.cap ?? TIDE, [g(.76, 2.28, .54), g(1.5, 2.04, .5), g(.76, 1.74, .54)]); } else if (o.job === 'book') { b.box(PLUM, g(0, 1.12, .62), [.72 * k, .5 * k, .1 * k], [-.5, a, 0], { m: 'leather' }); b.box(SAIL, g(0, 1.15, .66), [.62 * k, .42 * k, .08 * k], [-.5, a, 0], { m: 'paint' }); }
}
