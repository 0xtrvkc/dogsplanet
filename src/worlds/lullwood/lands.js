// The forest itself: the ground, the trail, the trunks, the roof of leaves and what grows below. Every place of Lullwood is another kind of forest made of these.
// What makes it read as a forest, on a phone at running speed (docs/worlds.md): tall trunks close to the trail on both sides, leaves that close above it, haze between the trunks, plants that grow over the edge of the trail, and a trail of earth and not of tiles.
import * as THREE from 'three';
import { fill, blot, both } from './ground.js';
import { BARK, MOSS, P, dot, few, petal, rnd, toadstool } from './kit.js';
export { over, strewn } from './ground.js';
const { sin, cos, abs, min, max, floor } = Math;

// ---------- land ----------
/** 0 at a, 1 at b, soft in between. */
export const soft = (a, b, v) => { const t = min(1, max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Waves that meet themselves at both ends of a stretch. n: how many in 30 metres. */
export const wave = (z, n = 1, o = 0) => sin(z / 30 * 2 * P * n + o);
/** The ground of a forest: a trail that many feet have worn, a bank on both sides, and hills behind. bank: how high, l and r: how much the land rises on the left and on the right (less than 0: it falls). */
export const glade = (bank = .4, l = 3, r = l) => (x, z) => { const a = abs(x); return a < 3.9 ? -.06 : -.06 + bank * soft(3.9, 6.2, a) * (1 + .3 * wave(z, 2, x)) + (x < 0 ? l : r) * soft(8, 30, a) * (1 + .35 * wave(z, 1, x * .2)); };
/** A long piece of land, wall or roof that goes through a whole stretch. pts: its outline as [across, up]. From left to right it looks up, from right to left it looks down. o.wob(i, z): how far a point of the outline moves; it has to be the same at z = -15 and 15. At least 10 joints along the road, because the road bends over the horizon. */
export function strip(b, c, pts, o = {}) {
  const n = o.n ?? few(10, 16), w = pts.length, pos = [], ix = []; for (let j = 0; j <= n; j++) { const z = -15 + j / n * 30; pts.forEach(([x, y], i) => { const d = o.wob ? o.wob(i, z) : [0, 0]; pos.push(x + d[0], y + d[1], z); }); }
  for (let j = 0; j < n; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; ix.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return b.add(g, c, undefined, undefined, 1, { m: 'rock', jitter: .02, ...o });
}

// ---------- the trail: 512 dots across are 7.9 metres, and the picture repeats along the road. The lanes meet at 180 and 332 ----------
const S = 512, R = (i, k = 1) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - floor(v); }, LINES = [180, 332];
/** Draws f so that nothing breaks where the picture begins again. */
const loop = (c, f) => { for (const d of [-S, 0, S]) { c.save(); c.translate(0, d); f(); c.restore(); } };
const puff = (c, x, y, rx, ry, col, a, turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, col); g.addColorStop(.55, col); g.addColorStop(1, col + '00'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); };
const bit = (c, kind, x, y, r, a, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = c.strokeStyle = col; c.beginPath(); if (kind === 'needle') { c.lineWidth = max(1.4, r * .16); c.moveTo(-r * 1.4, 0); c.lineTo(r * 1.4, r * .2); c.stroke(); } else if (kind === 'leaf') { c.moveTo(-r, 0); c.quadraticCurveTo(0, -r * .8, r * 1.1, 0); c.quadraticCurveTo(0, r * .8, -r, 0); c.fill(); c.strokeStyle = 'rgba(30,24,20,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.stroke(); } else if (kind === 'maple') { for (let i = 0; i < 5; i++) { const q = (i - 2) * .85; c.moveTo(0, 0); c.lineTo(cos(q - .22) * r * .6, sin(q - .22) * r * .6); c.lineTo(cos(q) * r * 1.15, sin(q) * r * 1.15); c.lineTo(cos(q + .22) * r * .6, sin(q + .22) * r * .6); } c.fill(); } else { c.ellipse(0, 0, r, r * (kind === 'stone' ? .78 : .6), 0, 0, 7); c.fill(); } c.restore(); };
/** Three tracks that paws have worn into the earth, with what the trees have dropped between them.
 *  base, spots: the earth. worn: the tracks. ridge: what grows or lies between the tracks. edge: what comes in from the sides. litter: [kind, colours, how many, size]; kind is petal, leaf, needle, maple or stone. sun: the colour of the light that falls through the leaves, sunny: how much of it. roots: a colour, if roots cross the trail. */
export const trail = o => c => {
  fill(c, S, S, o.base); blot(c, S, S, o.spots, 46, 20, 100, .6);
  loop(c, () => {
    for (const x of [92, 256, 420]) for (let i = 0; i < 9; i++) puff(c, x + (R(i, x) - .5) * 30, i * S / 9, 52 + R(i, 7) * 18, 46, o.worn, .3);
    if (o.roots) for (let i = 0; i < 5; i++) { const y = i * S / 5 + 20, s = i % 2 ? 1 : -1; for (const [w, col, d] of [[13, 'rgba(20,16,14,.4)', 4], [9, o.roots, 0]]) { c.strokeStyle = col; c.lineCap = 'round'; for (let k = 0; k < 6; k++) { c.lineWidth = w * (1 - k * .13); c.beginPath(); const x0 = s > 0 ? k * 46 - 8 : S + 8 - k * 46, f = x => y + d + 26 * sin(k * .9 + i * 2); c.moveTo(x0, f(0)); c.lineTo(x0 + s * 46, y + d + 26 * sin((k + 1) * .9 + i * 2)); c.stroke(); } } }
    for (const l of LINES) for (let i = 0; i < 17; i++) puff(c, l + (R(i, l) - .5) * 16, i * S / 17, 13 + R(i, l + 1) * 9, 21, o.ridge[i % o.ridge.length], .8, (R(i, l + 2) - .5) * .5);
    for (let i = 0; i < 60; i++) { const s = i % 2, u = R(i, 31) ** 1.7 * 58; puff(c, s ? S - u : u, R(i, 32) * S, 16 + R(i, 33) * 26, 15 + R(i, 34) * 26, o.edge[i % o.edge.length], .8); }
    if (o.litter) { const [kind, cols, n, s] = o.litter; for (let i = 0; i < n; i++) { const q = i % 5, x = q < 2 ? LINES[q] + (R(i, 41) + R(i, 42) - 1) * 40 : q < 4 ? (q === 2 ? R(i, 43) ** 2 * 120 : S - R(i, 43) ** 2 * 120) : R(i, 44) * S; c.globalAlpha = .9; bit(c, kind, x, R(i, 45) * S, s * (.65 + R(i, 46) * .7), R(i, 47) * 6.3, cols[i % cols.length]); } }
    c.globalAlpha = 1; for (let i = 0; i < (o.sunny ?? 9); i++) { const x = R(i, 51) * S, y = R(i, 52) * S; for (let k = 0; k < 5; k++) puff(c, x + (R(i * 5 + k, 53) - .5) * 100, y + (R(i * 5 + k, 54) - .5) * 80, 14 + R(i * 5 + k, 55) * 20, 10 + R(i * 5 + k, 56) * 13, o.sun, .2, .5); }
  });
};
/** The ground between the trees, in the colours of the edge of the trail. */
export const soil = (o, more = 150) => c => { fill(c, S, S, o.edge[0]); blot(c, S, S, [...o.edge, o.spots[0]], 60, 24, 100, .7); if (o.litter) { const [kind, cols, , s] = o.litter; for (let i = 0; i < more; i++) { const x = R(i, 61) * S, y = R(i, 62) * S, a = R(i, 63) * 6.3; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) if (abs(x + dx - 256) < 280 && abs(y + dy - 256) < 280) bit(c, kind, x + dx, y + dy, s * .8, a, cols[i % cols.length]); } } };

// ---------- trees ----------
/** One tall trunk, with the feet of its roots. bend(t): how far it moves as [across, along], t from 0 at the ground to 1. */
export function trunk(b, x, y, z, h, r, o = {}) {
  const c = o.c ?? BARK, m = o.m ?? 'bark', f = o.bend ?? (() => [0, 0]), k = o.k ?? 5, at = t => { const [u, w] = f(t); return [x + u, y - .4 + (h + .4) * t, z + w]; }, pts = [], rad = []; for (let i = 0; i <= k; i++) { const t = (i / k) ** 1.35; pts.push(at(t)); rad.push(r * (i ? 1.04 - t * .5 : o.foot ?? 1.75)); }
  b.limb(c, pts, rad, { n: o.n ?? few(8, 16), seg: o.seg ?? few(6, 11), m, ...(o.paint ? { paint: o.paint } : {}) });
  const n = o.roots ?? few(3, 5), q = x * 3 + z; for (let i = 0; i < n; i++) { const a = q + i * 2 * P / n, l = r * (2.6 + (i % 3) * .7) * (o.long ?? 1); b.limb(o.root ?? c, [[x + cos(a) * r * .5, y + r * 1.5, z + sin(a) * r * .5], [x + cos(a) * l * .55, y + r * .42, z + sin(a) * l * .55], [x + cos(a + .3) * l, y - r * .35, z + sin(a + .3) * l]], [r * .62, r * .42, r * .14], { n: few(4, 6), seg: few(5, 6), m }); }
  if (o.moss) for (let i = 0; i < few(1, 2); i++) { const a = q + i * 2.1; dot(b, o.moss, [x + cos(a) * r * .75, y + r * .5, z + sin(a) * r * .75], [r * .8, r * .7, r * .8], [0, a, 0], { m: 'felt' }); } return at;
}
/** Leaves in a loose cloud round p. s: one bunch, w: how wide the cloud is. */
export function spray(G, p, n, w, s, tint, pic = 'holly', flat = .5) { const T = [].concat(tint); for (let i = 0; i < n; i++) { const a = i * 2.39996 + p[0], q = w * Math.sqrt((i + .5) / n), h = sin(i * 1.9 + p[2]); G.card(pic, [p[0] + cos(a) * q, p[1] + h * w * flat, p[2] + sin(a) * q], s * (.8 + (i % 3) * .2), [-.7 + h * .5, P / 2 - a, i], T[i % T.length], .72 + (h + 1) * .17); } }
/** Foliage: sprigs of leaves in a loose, flat cloud, darker underneath, so that light falls through. */
export function bunch(b, G, p, r, tint, k = few(9, 15)) { for (let i = 0; i < k; i++) { const a = i * 2.39996 + p[2], h = 1 - (i + .5) / k * 2, w = Math.sqrt(max(.15, 1 - h * h)); const q = .8 + ((i * 7 + floor(abs(p[2]) * 3)) % 5) * .17; G.card('holly', [p[0] + cos(a) * w * r * 1.25 * q, p[1] + h * r * .62, p[2] + sin(a) * w * r * q], r * (1.45 - (i % 4) * .17), [-h * 1.15, P / 2 - a, i * 1.3], new THREE.Color(tint).multiplyScalar(.8 + ((i * 3) % 5) * .1).getHex(), .72 + h * .28); } }
/** The branches of a conifer: they leave the trunk in rings, and hang. at: from trunk(). s: which side of the trail he sees them from. */
export function boughs(G, at, T, n, l, from = .42) { for (let i = 0; i < n; i++) { const t = from + (1 - from) * (i + .5) / n, p = at(t), a = i * 2.39996 + p[2]; G.frond('bough', p, a, l * (1.12 - t * .55) * (.8 + (i % 3) * .2), l * .6, .16, .8, T[i % T.length], [.5, 1]); } }
/** A forest on both sides of the trail. Trunks: near ones with roots, more behind them, and many plain ones that fade into the haze. Then the roof.
 *  c: colours of the trunks, haze: colour of the ones far away, r: how thick, land, near/mid/far: how many on each side, from: where the first row stands, bend(s, i): makes the bend of one trunk, m, paint, moss, h.
 *  leaf: colours of the leaves, pic, size, roof: how many bunches, low: how low the leaves hang above the trail, gap: 0 for a closed roof, up to 1 for a wide slit of sky. */
export function wood(b, G, o) {
  const C = [].concat(o.c), L = o.land, h = o.h ?? 27, r = o.r ?? .4, from = o.from ?? 5.7, H = [].concat(o.haze ?? C[0]), T = [].concat(o.leaf ?? []), s0 = o.size ?? 3, low = o.low ?? 10.4, gap = o.gap ?? 0, near = o.near ?? few(3, 4), mid = o.mid ?? few(5, 9), far = o.far ?? few(9, 20), spots = [];
  both((s, k) => {
    for (let i = 0; i < near; i++) { const z = -15 + (i + .25 + b.r() * .5) * 30 / near, x = s * (from + b.r() * 1.5), R = r * (.85 + b.r() * .4), y = L(x, z); const at = trunk(b, x, y, z, h, R, { c: C[(i + k) % C.length], m: o.m, moss: o.moss, bend: o.bend?.(s, i, z), paint: o.paint?.(x, z), roots: o.roots, long: o.long, root: o.root, foot: o.foot, n: o.n }); spots.push([s, z, at, R]); if (o.pic === 'bough') boughs(G, at, T, few(30, 54), s0, .34);
      if (o.arms !== 0) for (let j = 0; j < few(1, 2); j++) { const t = .42 + j * .16, p = at(t), l = 2.6 + b.r() * 2, d = (b.r() - .5) * 3, e = [p[0] - s * l, p[1] + 1.5 + b.r(), p[2] + d]; b.limb(C[(i + k) % C.length], [p, [p[0] - s * l * .5, p[1] + .5, p[2] + d * .4], e], [R * .45, R * .3, R * .1], { n: few(4, 7), seg: 5, m: o.m ?? 'bark' }); if (T.length) bunch(b, G, e, s0 * .46, T[(i + j) % T.length]); } }
    for (let i = 0; i < mid; i++) { const z = -15 + (i + b.r()) * 30 / mid, x = s * (from + 2.6 + b.r() * 8), R = r * (.6 + b.r() * .5), at = trunk(b, x, L(x, z), z, h, R, { c: C[(i + 1) % C.length], m: o.m, bend: o.bend?.(s, i + 7, z), paint: o.paint?.(x, z), roots: 0, n: few(5, 9), seg: few(5, 7), foot: 1.5 }); if (o.pic === 'bough') boughs(G, at, T, few(20, 38), s0, .34); }
    for (let i = 0; i < far; i++) { const z = -15 + (i + b.r()) * 30 / far, x = s * (from + 9 + b.r() * 22), R = r * (.5 + b.r() * .5), y = L(x, z), [u] = o.bend?.(s, i + 3, z)?.(1) ?? [0]; b.cyl(H[i % H.length], [x + u * .2, y + h * .5 - .5, z], R * .7, R * 1.2, h + 1, [0, 0, -u * .01], { seg: 5, m: o.m ?? 'bark' }); }
  });
  // the roof: high in the middle, lower and thicker towards the sides
  if (T.length && o.pic !== 'bough') { const n = o.roof ?? few(30, 60); for (let i = 0; i < n; i++) { const e = i % 2 ? 1 : -1, u = (i * .618) % 1, x = e * (gap * 3 + u * u * 20 + u * 3), z = -15 + (i + .5) * 30 / n, a = abs(x), y = max(o.min ?? 10, low + (a < 5 ? (5 - a) * .35 : 0) - (a > 7 ? min(3.4, (a - 7) * .3) : 0)) + ((i * 7) % 5) * 1.05; bunch(b, G, [x, y, z], s0 * (.42 + a * .02 + (i % 3) * .05), T[i % T.length]); } }
  return spots;
}
/** What grows below: over the edge of the trail, and between the trunks. fern, grass: colours (0: none). flower: how many wild flowers. tint: their colour. bush, stone, moss: colours. caps: toadstools of these colours. logs: how many fallen trunks. */
export function under(b, G, o) {
  const L = o.land; both((s, k) => {
    // plants that lean over the edge, so that nobody sees where the trail ends
    const n = o.fringe ?? few(13, 24); for (let i = 0; i < n; i++) { const z = -15 + (i + b.r()) * 30 / n, x = s * (3.95 + b.r() * .75), y = L(x, z) - .03, q = i % 4; if (o.fern && (q === 0 || !o.grass)) fan(G, x, z, y, .75 + b.r() * .6, o.fern); else if (o.grass) G.tuft(o.pic ?? 'grass', x, z, .55 + b.r() * .5, .95, o.grass, y, few(1, 2)); if (q === 2 && o.flower) G.tuft('twigs', x + s * .4, z + .4, .75, .85, o.tint ?? 0xffffff, L(x + s * .4, z), few(1, 2)); }
    for (let i = 0; i < (o.ferns ?? few(6, 13)); i++) { const z = rnd(b, -14.6, 14.6), x = s * rnd(b, 5, 13); if (o.fern) fan(G, x, z, L(x, z) - .05, 1.3 + b.r() * 1.1, o.fern); }
    for (let i = 0; i < (o.flower ?? 0); i++) { const z = rnd(b, -14.8, 14.8), x = s * (4.6 + b.r() ** 1.4 * 9); G.tuft(o.bloom ?? 'twigs', x, z, .8 + b.r() * .4, 1.2, o.tint ?? 0xffffff, L(x, z) - .05, few(1, 2)); }
    if (o.bush) for (let i = 0; i < few(3, 6); i++) { const z = -14 + (i + b.r()) * 28 / few(3, 6), x = s * rnd(b, 7, 15), r = .8 + b.r() * .8, y = L(x, z); dot(b, o.bush, [x, y + r * .35, z], [r, r * .8, r], [0, i, 0], { dirt: .6 }); spray(G, [x, y + r * .55, z], few(4, 8), r * .85, r * 1.1, o.leaf ?? o.fern ?? 0xffffff); }
    for (let i = 0; i < (o.stones ?? few(3, 6)); i++) { const z = rnd(b, -14, 14), x = s * (4.7 + b.r() ** 2 * 7), r = .3 + b.r() * .55, y = L(x, z); dot(b, o.stone ?? 0x7c7a74, [x, y + r * .2, z], [r * 1.2, r * .8, r], [0, i, 0], { m: 'rock' }); if (o.moss) dot(b, o.moss, [x, y + r * .5, z], [r * 1.02, r * .55, r * .86], [0, i, 0], { m: 'felt' }); }
    if (o.caps) for (let i = 0; i < few(2, 4); i++) { const z = rnd(b, -13, 13), x = s * rnd(b, 4.5, 6), y = L(x, z); toadstool(b, x, y, z, .35 + b.r() * .35, o.caps[(i + k) % o.caps.length]); toadstool(b, x + .35 * s, y, z + .3, .25, o.caps[(i + k) % o.caps.length]); }
  });
  for (let i = 0; i < (o.logs ?? 0); i++) { const s = i % 2 ? 1 : -1, x = s * (7.2 + i), z = rnd(b, -9, 9), y = L(x, z) + .45, a = .5 + b.r(); b.limb(o.log ?? BARK, [[x - cos(a) * 3, y + .1, z - sin(a) * 3], [x, y, z], [x + cos(a) * 3, y + .25, z + sin(a) * 3]], [.5, .46, .4], { n: 5, seg: few(7, 10), m: 'bark' }); dot(b, o.moss ?? MOSS, [x, y + .3, z], [1.7, .3, .42], [0, -a, 0], { m: 'felt' }); for (let j = 0; j < 3; j++) toadstool(b, x - .8 + j * .8, y + .42, z, .22 + j * .05, 0xd8b48a, { spots: 0 }); }
}
/** A fern: fronds that rise and fall back on all sides. */
function fan(G, x, z, y, s, tint) { const n = few(5, 8), a = x * 7 + z; for (let i = 0; i < n; i++) G.frond('bough', [x, y, z], a + i * 2 * P / n, s * (.85 + (i % 3) * .12), s * .4, 1.1, 1.6, tint, [.45, 1]); }
/** Lianas or moss that hang from above, on both sides of the trail and high over it. */
export function hang(G, n, tint, o = {}) { const T = [].concat(tint); for (let i = 0; i < n; i++) { const e = i % 2 ? 1 : -1, x = e * (.6 + ((i * .618) % 1) * (o.wide ?? 11)), z = -15 + (i + .5) * 30 / n, a = abs(x), l = (o.l ?? 2.6) * (.6 + ((i * 7) % 5) * .18), y = (o.y ?? 11.6) + (a < 4.6 ? .6 : 0), d = a < 4.6 ? min(l, y - 8.7) : l * 1.6; G.frond(o.pic ?? 'tip', [x, y, z], i * 2.4, d, d * (o.w ?? .34), -1.45, .14, T[i % T.length], [.72, 1]); } }
