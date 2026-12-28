// What every place in Land of Smiles starts from: pictures for the ground, kerbs and edges, and what stands far away.
import * as THREE from 'three';
import { land } from '../../land.js';
import { blot, fill, HANG } from '../../parts.js';
import { SIDES, rnd, few, bushTree, palm, N, bead } from './kit.js';
export { land, blot, fill, HANG };
export const each = f => SIDES.forEach((s, k) => f(s, k));

// ---------- ground pictures ----------
export const both = (...f) => c => f.forEach(g => g(c));
/** Tar that has been mended many times. */
export const tar = (a, cols, patch) => c => { fill(c, 512, 512, a); blot(c, 512, 512, cols, 60, 20, 100, .7); c.globalAlpha = .5; c.fillStyle = patch; for (let i = 0; i < 5; i++) c.fillRect(40 + Math.random() * 340, 20 + Math.random() * 340, 50 + Math.random() * 90, 60 + Math.random() * 110); c.globalAlpha = .55; c.strokeStyle = patch; c.lineWidth = 3; for (let i = 0; i < 6; i++) { let x = Math.random() * 512, y = 30 + Math.random() * 300; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 5; k++) c.lineTo(x += (Math.random() - .5) * 70, y += 28); c.stroke(); } c.globalAlpha = 1; };
/** Two worn lines between the lanes. They must meet themselves at both ends. */
export const lines = (col, dash = 1) => c => { c.fillStyle = col; for (const x of [173, 333]) for (let i = 0; i < (dash ? 2 : 1); i++) { c.globalAlpha = .8; c.fillRect(x, dash ? 40 + i * 256 : 0, 8, dash ? 130 : 512); } c.globalAlpha = 1; };
/** Earth that many feet have walked flat, with grass from both sides. */
export const earth = (a, cols, grass) => c => { fill(c, 512, 512, a); blot(c, 512, 512, cols, 80, 14, 90, .7); for (let i = 0; i < 60; i++) { const s = i % 2, x = (s ? 512 : 0) + (s ? -1 : 1) * Math.random() ** 2 * 90, y = Math.random() * 512, r = 10 + Math.random() * 30; for (const dy of [-512, 0, 512]) { const g = c.createRadialGradient(x, y + dy, 0, x, y + dy, r); g.addColorStop(0, grass); g.addColorStop(1, grass + '00'); c.fillStyle = g; c.fillRect(x - r, y + dy - r, r * 2, r * 2); } } };
export const meadow = (a, cols, n = 70) => c => { fill(c, 512, 512, a); blot(c, 512, 512, cols, n, 24, 110, .7); };
/** Pavement of small squares, each a little different. */
export const paving = (base, line, vary, n = 8) => c => { fill(c, 512, 512, line); const w = 512 / n, R = Math.random; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = '#' + new THREE.Color(base).offsetHSL((R() - .5) * .03, 0, (R() - .5) * vary).getHexString(); c.fillRect(x * w + 2, y * w + 2, w - 4, w - 4); } };

// ---------- beside the road ----------
/** A kerb painted in two colours. Red and white means: no stopping, not even for snacks. */
export function kerb(b, a = 0xd23a30, d = 0xf4f0e8) { const n = few(15, 20); each(s => { for (let i = 0; i < n; i++) b.box(i % 2 ? a : d, [s * 4.08, .1, -15 + (i + .5) * 30 / n], [.34, .3, 30 / n], N, { m: 'stone' }); }); }
/** Stones and grass all along both sides, so that the road has a clear end. */
export function verge(b, G, cols, tint, k = 1) { const n = few(14, 22); each(s => { for (let i = 0; i < n; i++) { const z = -15 + (i + b.r()) * 30 / n; bead(b, cols[i % cols.length], [s * (4.2 + b.r() * .3), 0, z], [.2 + b.r() * .16, (.13 + b.r() * .14) * k, .26 + b.r() * .2], [0, b.r() * 3, 0], { m: 'rock' }); if (i % 2) G.tuft('grass', s * (4.7 + b.r() * .6), z, .4 + b.r() * .5, .8 + b.r() * .4, tint[i % tint.length], land(s * 5, z), few(1, 2)); } }); }
/** Trees far away, with a coconut palm here and there. */
export function grove(b, G, x0, x1, n, o = {}) { each(s => { for (let i = 0; i < n; i++) { const x = s * rnd(b, x0, x1), z = -15 + (i + b.r()) * 30 / n, y = land(x, z) - .2; (i + (s > 0)) % 3 === 0 ? palm(b, G, x, z, rnd(b, 7, 10), { y, tint: o.palm }) : bushTree(b, G, x, z, rnd(b, 5, 9), { y, leaf: o.leaf, tint: o.tint, n: few(5, 14) }); } }); }
