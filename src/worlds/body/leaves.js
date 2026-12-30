// What is cut out of flat pictures in Head to Toe, drawn in place of the Christmas plants: mostly hair, because that is what grows here. Each gets the canvas c, the size S of its square and a random R. Pale, because they are tinted where they stand.
const T = Math.PI * 2, { sin, cos, sqrt } = Math, pale = (R, r, g, b, w = 24) => { const k = (R() - .5) * w; return `rgb(${r + k | 0},${g + k | 0},${b + k | 0})`; };
export const leaves = {
  /** A lock of hair, from its root (left) to the tip. */
  bough(c, S, R) { for (let i = 0; i < 46; i++) { const o = (i / 45 - .5), l = S * (.8 + R() * .16); c.strokeStyle = pale(R, 224, 214, 200, 60); c.lineWidth = S * .017; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, S * (.5 + o * .5)); c.bezierCurveTo(l * .3, S * (.5 + o * .86), l * .7, S * (.5 + o * .6), l, S * (.5 + o * .06)); c.stroke(); } },
  /** A loose curl that hangs. */
  frost(c, S, R) { for (let k = 0; k < 3; k++) { c.strokeStyle = pale(R, 226, 216, 204, 30); c.lineWidth = S * (.05 - k * .012); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * 5 * T, r = S * .13 * (1 - t * .5); c.lineTo(S * .06 + t * S * .84 + cos(a) * r * .55, S / 2 + sin(a) * r + k * S * .012); } c.stroke(); } },
  /** A feather, seen flat. */
  tip(c, S, R) { for (let i = 0; i < 40; i++) for (const e of [-1, 1]) { const t = i / 40, x = S * (.14 + t * .74), l = S * .32 * sqrt(sin(Math.min(1, t * 1.05 + .06) * 3)); c.strokeStyle = pale(R, 232, 232, 236, 20); c.lineWidth = S * .017; c.beginPath(); c.moveTo(x, S / 2); c.quadraticCurveTo(x + l * .3, S / 2 + e * l * .7, x + l * .62, S / 2 + e * l); c.stroke(); } c.strokeStyle = '#cfc6b4'; c.lineWidth = S * .02; c.beginPath(); c.moveTo(0, S / 2); c.lineTo(S * .92, S / 2); c.stroke(); },
  /** A soft fan of tiny fingers, such as line the way in here. */
  holly(c, S, R) { for (let i = 0; i < 13; i++) { const a = -T / 4 + (i - 6) * .2, l = S * (.62 + R() * .18), x = S / 2 + cos(a) * l, y = S * .95 + sin(a) * l; c.strokeStyle = pale(R, 230, 206, 206); c.lineWidth = S * .055; c.lineCap = 'round'; c.beginPath(); c.moveTo(S / 2, S * .95); c.quadraticCurveTo(S / 2 + cos(a) * l * .5, S * .95 + sin(a) * l * .7, x, y); c.stroke(); c.fillStyle = pale(R, 246, 226, 222, 10); c.beginPath(); c.arc(x, y, S * .042, 0, T); c.fill(); } },
  /** Short hairs, standing up because it is cold or because it is nice. */
  grass(c, S, R) { for (let i = 0; i < 17; i++) { const x = S * (.14 + i * .045), h = S * (.5 + R() * .42), d = S * (.1 + R() * .16); c.strokeStyle = pale(R, 212, 198, 184, 40); c.lineWidth = S * (.012 + R() * .007); c.lineCap = 'round'; c.beginPath(); c.moveTo(x, S); c.quadraticCurveTo(x - d * .1, S - h * .7, x + d, S - h); c.stroke(); } },
  /** Eyelashes in a row. */
  twigs(c, S, R) { for (let i = 0; i < 13; i++) { const t = i / 12 - .5, x = S * (.5 + t * .7), h = S * (.9 - t * t * 1.2); c.fillStyle = pale(R, 206, 198, 204, 16); c.beginPath(); c.moveTo(x - S * .02, S); c.quadraticCurveTo(x + t * S * .1 - S * .012, S - h * .6, x + t * S * .5, S - h); c.quadraticCurveTo(x + t * S * .1 + S * .03, S - h * .6, x + S * .02, S); c.fill(); } },
  /** A flat round cell with a darker middle. */
  fir(c, S, R) { const g = c.createRadialGradient(S / 2, S / 2, S * .04, S / 2, S / 2, S * .46); g.addColorStop(0, '#c8b4b8'); g.addColorStop(.42, '#d8c4c6'); g.addColorStop(.7, '#f4e6e4'); g.addColorStop(1, '#e2cfd0'); c.fillStyle = g; c.beginPath(); c.arc(S / 2, S / 2, S * .46, 0, T); c.fill(); },
  /** A small flower like the ones on a shower cap. */
  flower(c, S, R) { c.translate(S / 2, S / 2); for (let i = 0; i < 7; i++) { c.fillStyle = pale(R, 246, 238, 236, 12); c.beginPath(); c.ellipse(cos(i / 7 * T) * S * .25, sin(i / 7 * T) * S * .25, S * .18, S * .14, i / 7 * T, 0, T); c.fill(); } c.fillStyle = '#f2d27c'; c.beginPath(); c.arc(0, 0, S * .12, 0, T); c.fill(); },
};
