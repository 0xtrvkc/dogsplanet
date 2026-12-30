// The roads of Salty Paws, painted dot by dot: 512 dots are 7.9 metres across, and the picture repeats every 7.5 metres. Quiet and a little worn, because he looks at them for a long time.
import { blot, fill } from '../../parts.js';
const D = 512, { sin, PI } = Math, TAU = PI * 2;
export const plain = (col, cols, n = 34, a = .45) => c => { fill(c, D, D, col); blot(c, D, D, cols, n, 30, 130, a); };
/** The deck of a ship: narrow boards with tar between them, wooden pegs, and a rope laid along the lanes. */
export const deck = (cols, tar, rope) => c => {
  const n = 14, w = D / n; for (let i = 0; i < n; i++) { c.fillStyle = cols[i * 5 % cols.length]; c.fillRect(i * w, 0, w, D); } blot(c, D, D, cols, 26, 20, 90, .35); c.fillStyle = tar; c.globalAlpha = .6;
  for (let i = 0; i < n; i++) { c.fillRect(i * w - 1.5, 0, 3, D); const y = i * 211 % D; c.fillRect(i * w, y, w, 3); for (const q of [-11, 13]) for (const x of [9, w - 9]) { c.beginPath(); c.arc(i * w + x, (y + q + D) % D, 2.4, 0, 7); c.fill(); } }
  c.globalAlpha = 1; for (const x of [178, 334]) { c.fillStyle = tar; c.globalAlpha = .3; c.fillRect(x - 8, 0, 18, D); c.globalAlpha = .85; c.strokeStyle = rope; c.lineWidth = 6; c.lineCap = 'round'; for (let y = -16; y < D + 16; y += 16) { c.beginPath(); c.moveTo(x - 5, y + 9); c.lineTo(x + 5, y); c.stroke(); } c.globalAlpha = 1; }
};
/** The shell of something very old: broad shields in three rows, each with rings of growth, and moss where they meet. */
export const shell = (cols, moss, ring) => c => {
  fill(c, D, D, moss[0]); blot(c, D, D, moss, 30, 20, 80, .6); const shield = (x, y, w, h, k) => { for (let r = 0; r < 4; r++) { const q = 1 - r * .22; c.fillStyle = r % 2 ? ring : cols[k % cols.length]; c.globalAlpha = r ? (r % 2 ? .32 : .5) : 1; c.beginPath(); for (const [u, v] of [[-.5, 0], [-.3, -.5], [.3, -.5], [.5, 0], [.3, .5], [-.3, .5]]) c.lineTo(x + u * w * q, y + v * h * q); c.closePath(); c.fill(); } c.globalAlpha = 1; };
  for (const o of [-D, 0, D]) for (let j = 0; j < 2; j++) { shield(256, 128 + j * 256 + o, 196, 240, j); for (const e of [-1, 1]) shield(256 + e * 170, j * 256 + o, 196, 240, j + 1 + (e > 0)); } blot(c, D, D, cols, 14, 30, 90, .25);
};
/** One endless sheet of old paper with a chart of the sea on it: depth lines, a course in dots and small crosses. */
export const chart = (col, cols, line, mark) => c => {
  plain(col, cols, 30, .5)(c); c.strokeStyle = line; c.lineWidth = 3; for (let i = 0; i < 7; i++) { const x = 34 + i * 74; c.globalAlpha = .32; c.beginPath(); for (let y = -16; y <= D + 16; y += 16) c.lineTo(x + 22 * sin(y / D * TAU + i * .8) + 8 * sin(y / D * TAU * 3 + i), y); c.stroke(); }
  c.globalAlpha = .7; c.fillStyle = mark; for (const x of [178, 334]) for (let y = 16; y < D; y += 32) { c.beginPath(); c.roundRect(x - 3, y - 8, 6, 16, 3); c.fill(); }
  c.strokeStyle = mark; c.globalAlpha = .34; c.lineWidth = 6; c.lineCap = 'round'; for (const [x, y] of [[256, 110], [90, 330], [424, 250]]) for (const e of [-1, 1]) { c.beginPath(); c.moveTo(x - 13, y - 13 * e); c.lineTo(x + 13, y + 13 * e); c.stroke(); } c.globalAlpha = 1;
  c.fillStyle = mark; c.globalAlpha = .5; for (const x of [10, D - 16]) c.fillRect(x, 0, 6, D); c.globalAlpha = 1;
};
/** Water from above: long slow wrinkles. */
export const waves = (col, cols, light) => c => { plain(col, cols, 40, .5)(c); c.strokeStyle = light; c.lineCap = 'round'; for (let i = 0; i < 34; i++) { const x = i * 187 % D, y = i * 83 % D, l = 40 + i * 29 % 70; c.globalAlpha = .16 + i % 3 * .06; c.lineWidth = 3 + i % 3; for (const u of [-D, 0, D]) for (const v of [-D, 0, D]) { c.beginPath(); c.moveTo(x + u, y + v); c.quadraticCurveTo(x + u + l / 2, y + v - 12, x + u + l, y + v); c.stroke(); } } c.globalAlpha = 1; };
