// What every dog wears in Salty Paws. Built once for all of them, in the pose the dogs were sculpted in.
import { P, SIDES, few, orb, limb, sheet, TIDE, SAIL, CORAL, BRASS } from './kit.js';
const { sin, cos } = Math, X = .035, Y = 1.185, Z = .53;
export const wear = {
  /** A sailor's knitted hat with a rolled edge, a little to one side, and a shell on it. */
  hat: b => { const K = { m: 'knit', jitter: 0 }, seg = few(16, 26); b.lathe(TIDE, [[.142, 0], [.152, .05], [.14, .11], [.1, .158], [.045, .182], [.001, .187]], [X, Y - .02, Z - .02], [-.12, 0, -.07], 1, { seg, ...K }); b.tor(SAIL, [X, Y - .005, Z - .02], .15, .03, [P / 2 - .12, .07, 0], { seg, ...K }); for (let i = 0; i < 5; i++) { const a = (i - 2) * .36; limb(b, i % 2 ? 0xf0b8a0 : CORAL, [[X - .05, Y + .035, Z + .135], [X - .05 + sin(a) * .035, Y + .07 + cos(a) * .012, Z + .148], [X - .05 + sin(a) * .056, Y + .04 + cos(a) * .058, Z + .13]], [.008, .014, .009], { n: 4, seg: 5, m: 'clay', jitter: 0 }); } orb(b, BRASS, [X - .05, Y + .03, Z + .146], .014, undefined, { m: 'brass', jitter: 0 }); },
  /** The two wings of a flying fish, on a band. */
  flight: b => { b.tor(0x3a78b0, [X, Y - .03, Z - .02], .152, .024, [P / 2 - .1, 0, 0], { seg: 22, m: 'cloth', jitter: 0 }); for (const e of SIDES) for (let i = 0; i < 4; i++) { const q = (u, v, w) => [X + e * (.14 + u), Y - .02 + v, Z - .04 - w]; sheet(b, i % 2 ? 0x8fd0e4 : 0x5aa8d0, [q(0, 0, i * .02), q(.3 - i * .05, .24 - i * .075, .04 + i * .05), q(.25 - i * .05, .13 - i * .06, .09 + i * .05)], { m: 'candy', jitter: 0 }); } },
  /** Tco's bandana, 1024 dots wide: his own map of the sea, with a dotted line to a very large paw. */
  bandana(c) {
    const S = 1024, T = 2 * P, paw = (x, y, r, a, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.ellipse(0, r * .3, r * .56, r * .46, 0, 0, T); c.fill(); for (let i = 0; i < 4; i++) { const q = (i - 1.5) * .52; c.beginPath(); c.ellipse(sin(q) * r * .84, -cos(q) * r * .56, r * .19, r * .27, q, 0, T); c.fill(); } c.restore(); };
    c.fillStyle = '#26707c'; c.fillRect(0, 0, S, S); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = 'rgba(220,244,236,.22)'; c.lineWidth = 6; for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const x = i * 118 + (j % 2) * 59 - 20, y = j * 88 + 36; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20, y - 18, x + 40, y); c.quadraticCurveTo(x + 60, y - 18, x + 80, y); c.stroke(); }
    for (const [x, y, r] of [[290, 330, 86], [742, 290, 70], [270, 730, 74], [748, 742, 90]]) { for (const [k, col] of [[1.3, 'rgba(160,226,214,.5)'], [1, '#ecd8a4'], [.66, '#88a860']]) { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * T, q = r * k * (1 + .12 * sin(a * 3 + x) + .07 * sin(a * 5)); c.lineTo(x + cos(a) * q, y + sin(a) * q * .8); } c.fill(); } }
    c.strokeStyle = '#fbf0dc'; c.lineWidth = 13; c.setLineDash([26, 26]); c.beginPath(); c.moveTo(300, 420); c.bezierCurveTo(380, 520, 180, 560, 290, 650); c.bezierCurveTo(400, 820, 600, 840, 680, 720); c.bezierCurveTo(820, 560, 700, 470, 740, 370); c.bezierCurveTo(700, 220, 560, 260, 520, 400); c.stroke(); c.setLineDash([]); paw(512, 520, 104, 0, '#f0865e');
    c.strokeStyle = '#ecd8a4'; c.lineWidth = 16; c.strokeRect(74, 74, S - 148, S - 148); for (let i = 0; i < 9; i++) { const u = 70 + i * 110; for (const [x, y, a] of [[u, 36, 0], [S - u, S - 36, P], [36, S - u, -P / 2], [S - 36, u, P / 2]]) paw(x, y, 21, a, i % 2 ? '#f0865e' : '#ecd8a4'); }
  },
  /** The two colours of the ribbon that takes the next bump, and what is on it. */
  scarf: [0xe8785a, 0xfff4e0],
  guard: (b, at) => { for (let i = 0; i < 8; i++) { const a0 = i / 8 * 2 * P, p = [0, .5, 1].map(k => { const a = a0 + k * P / 4; return [at.x + cos(a) * .13, at.y - .1 + sin(a) * .13, at.z + .06]; }); b.limb(i % 2 ? 0xe8785a : 0xfff4e0, p, [.042, .042, .042], { n: 4, seg: 7, m: 'candy', jitter: 0 }); } },
};
