// What every place in Magic World starts from: pictures for the ground, stones along the road, woods and the castle far away.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { land } from '../../land.js';
import { blot, fill, HANG } from '../../parts.js';
import { P, SIDES, STONE, SLATE, TEAL, rnd, pane, tower, leafy } from './kit.js';
export { PHONE, land, blot, fill, HANG };
export const few = (a, b) => PHONE ? a : b, each = f => SIDES.forEach((s, k) => f(s, k));

// ---------- ground pictures ----------
/** Worn stones, no two the same. */
export const stones = (base, line, vary, w = 58, h = 40, round = 13) => c => { fill(c, 512, 512, line); const nx = Math.round(512 / w), ny = Math.round(512 / h); w = 512 / nx; h = 512 / ny; for (let y = 0; y < ny; y++) for (let x = -1; x <= nx; x++) { const R = Math.random; c.fillStyle = '#' + new THREE.Color(base).offsetHSL((R() - .5) * .04, 0, (R() - .5) * vary).getHexString(); c.beginPath(); c.roundRect(x * w + (y % 2) * w / 2 + 2.5, y * h + 2.5, w - 5, h - 5, round); c.fill(); } };
/** Moss creeping in from both edges. */
export const creep = (cols, k = 1) => c => { for (let i = 0; i < 46; i++) { const s = i % 2, x = (s ? 512 : 0) + (s ? -1 : 1) * Math.random() ** 2 * 120, y = Math.random() * 512, r = 14 + Math.random() * 34; for (const dy of [-512, 0, 512]) { const g = c.createRadialGradient(x, y + dy, 0, x, y + dy, r); g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, cols[i % cols.length] + '00'); c.globalAlpha = .85 * k; c.fillStyle = g; c.fillRect(x - r, y + dy - r, r * 2, r * 2); } } c.globalAlpha = 1; };
export const both = (...f) => c => f.forEach(g => g(c));
export const meadow = (a, cols, n = 70) => c => { fill(c, 512, 512, a); blot(c, 512, 512, cols, n, 24, 110, .7); };
/** The shell of the great tortoise: six-sided plates with rings in them. */
export const shell = (a, line, ring) => c => { fill(c, 512, 512, line); const W = 256, H = 256; for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) { const x = i * W + (j & 1) * W / 2, y = j * H * 1 + 40; for (let k = 0; k < 5; k++) { const r = 142 - k * 27; c.fillStyle = k % 2 ? ring : a; c.beginPath(); for (let q = 0; q < 6; q++) { const t = q * P / 3 + P / 6; c.lineTo(x + Math.cos(t) * r * 1.02, y + Math.sin(t) * r * 1.18); } c.fill(); } } blot(c, 512, 512, ['#7f9a5c', '#5d7a48', '#a8a078'], 34, 20, 80, .6); };

// ---------- things that stand beside the road ----------
/** Loose stones all along both sides, so that the road has a clear end, and moss between them. */
export function edge(b, cols, m, moss, k = 1) { const n = few(20, 34); each(s => { for (let i = 0; i < n; i++) { const w = b.r(); b.sph(cols[i % cols.length], [s * (4.15 + w * .35), -.02, -15 + (i + .2 + b.r() * .6) * 30 / n], [.26 + b.r() * .16, (.15 + w * .17) * k, .34 + b.r() * .22], [0, b.r() * 3, 0], { m, jitter: .2, lo: 1 }); if (i % 3 === 0) b.sph(moss, [s * (4.75 + b.r() * .4), -.05, -15 + (i + b.r()) * 30 / n], [.5, .13 + b.r() * .1, .7 + b.r() * .4], [0, b.r() * 3, 0], { m: 'leaf', jitter: .2, lo: 1 }); } }); }
/** Rounded green trees far away. */
export function woods(b, G, x0, x1, n, c, h0, h1) { each(s => { for (let i = 0; i < n; i++) { const x = s * rnd(b, x0, x1), z = -15 + (i + b.r()) * 30 / n, h = rnd(b, h0, h1), y = land(x, z) - .3; b.sph(c[i % c.length], [x, y + h * .5, z], [h * .42, h * .58, h * .42], [0, i, 0], { m: 'leaf', lo: 1, jitter: .25 }); leafy(b, G, [x, y + h * .5, z], [h * .42, h * .58, h * .42], few(8, 22), new THREE.Color(c[i % c.length]).multiplyScalar(1.7).getHex(), .8); } }); }
/** The castle far away on the hill, all towers. */
export function castle(b, x, z, k) { const y = land(x, z) - 1; for (const [u, w, r, h, t] of [[0, 0, 2.3, 15, 'hat'], [-4, 1.6, 1.7, 11, 'hat'], [4.2, -1, 1.8, 12.5, 'hat'], [-7.4, -.6, 1.4, 8, 'wall'], [7.6, 1.2, 1.4, 8.6, 'hat'], [1.8, 3, 1.2, 9.5, 'hat']].slice(0, few(5, 6))) tower(b, x + w * k, z + u * k, r * k, h * k, { y, top: t, win: few(2, 3), roof: [SLATE, TEAL, 0x5a4a80][Math.abs(Math.round(u)) % 3], s: Math.sign(x) }); b.box(STONE, [x, y + 3 * k, z], [2 * k, 6 * k, 14 * k], [0, 0, 0], { m: 'brick' }); for (let i = 0; i < 5; i++) pane(b, [x - Math.sign(x) * 1.03 * k, y + 3.6 * k, z + (i - 2) * 2.3 * k], .6 * k, 1.1 * k, -Math.sign(x) * P / 2); }
