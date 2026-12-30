// What every dog wears in Head to Toe. Built once for all of them, in the pose the dogs were sculpted in.
import { P, SIDES, few, ball, half, thrown, heart, lips, orb } from './kit.js';
import { plume } from './powers.js';
const { sin, cos } = Math, X = .035, Y = 1.185, Z = .53;
export const wear = {
  /** A doctor's band with the round mirror on it, a little to one side. */
  hat: b => { const M = { m: 'cloth', jitter: 0 }; b.tor(0xf0ece4, [X, Y - .02, Z - .02], .157, .028, [P / 2 - .12, .09, 0], { seg: few(18, 28), ...M }); const p = [X - .035, Y + .075, Z + .125]; b.cyl(0xd4dae4, p, .1, .1, .022, [P / 2 - .3, 0, 0], { seg: few(18, 28), m: 'steel', jitter: 0 }).tor(0xf4f6fa, [p[0], p[1] + .004, p[2] + .012], .098, .014, [-.3, 0, 0], { seg: few(18, 28), m: 'steel', jitter: 0 }).cyl(0x2c3444, [p[0], p[1] + .004, p[2] + .012], .02, .02, .014, [P / 2 - .3, 0, 0], { seg: 10, m: 'glaze', jitter: 0 }); b.sph(0xffffff, [p[0] - .045, p[1] + .05, p[2] + .03], [.022, .013, .006], [-.3, 0, .6], { glow: 1, lo: 1 }); heart(b, 0xe0506e, [X + .115, Y - .012, Z + .105], .03, [0, .8, 0], { jitter: 0 }); },
  /** A tickly feather in a band. */
  flight: b => { b.tor(0x3a7ac0, [X, Y - .03, Z - .02], .152, .024, [P / 2 - .1, 0, 0], { seg: 22, m: 'cloth', jitter: 0 }); plume(b, [X, Y - .03, Z - .13], .5, [-.22, 0, .1]); },
  /** Tco's bandana, 1024 dots wide: small hearts, crossed strips and a line that goes up and down for joy. */
  bandana(c) {
    const S = 1024, T = 2 * P, love = (x, y, r, a, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, r); c.bezierCurveTo(-r * 1.7, -r * .1, -r * .8, -r * 1.35, 0, -r * .45); c.bezierCurveTo(r * .8, -r * 1.35, r * 1.7, -r * .1, 0, r); c.fill(); c.restore(); }, strip = (x, y, a) => { c.save(); c.translate(x, y); for (const q of [a, a + P / 2]) { c.save(); c.rotate(q); c.fillStyle = '#f0c8a0'; c.beginPath(); c.roundRect(-46, -15, 92, 30, 15); c.fill(); c.fillStyle = '#d8a67c'; c.fillRect(-15, -15, 30, 30); c.restore(); } c.restore(); };
    c.fillStyle = '#2f8a94'; c.fillRect(0, 0, S, S); c.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 324; i++) { c.beginPath(); c.arc((i % 18) * 57 + 28, (i / 18 | 0) * 57 + 28, 6, 0, 7); c.fill(); }
    c.strokeStyle = '#fbf0dc'; c.lineWidth = 11; c.lineJoin = 'round'; for (let k = 0; k < 4; k++) { c.save(); c.translate(S / 2, S / 2); c.rotate(k * P / 2); c.beginPath(); for (let i = 0; i < 8; i++) { const x = -512 + i * 146; c.lineTo(x, -396); c.lineTo(x + 40, -396); c.lineTo(x + 58, -432); c.lineTo(x + 80, -346); c.lineTo(x + 98, -396); } c.stroke(); c.restore(); }
    for (let i = 0; i < 10; i++) { const u = 50 + i * 103; for (const [x, y, a] of [[u, 50, 0], [S - u, S - 50, P], [50, S - u, -P / 2], [S - 50, u, P / 2]]) i % 2 ? love(x, y, 25, a, '#f4748c') : (c.fillStyle = '#fbe08a', c.beginPath(), c.arc(x, y, 17, 0, 7), c.fill()); }
    for (const [x, y, r, a, col] of [[512, 520, 92, 0, '#f4748c'], [340, 360, 44, -.4, '#fbe08a'], [690, 350, 44, .4, '#fbf0dc'], [350, 690, 44, -.3, '#fbf0dc'], [690, 690, 44, .3, '#fbe08a']]) love(x, y, r, a, col); for (const [x, y, a] of [[512, 330, .5], [330, 530, .2], [700, 520, .7], [512, 716, .4]]) strip(x, y, a);
  },
  /** The two colours of the ribbon that takes the next bump, and what is on it. */
  scarf: [0xe8587e, 0xfff0ec],
  guard: (b, at) => lips(b, 0xd83464, [at.x, at.y - .08, at.z + .06], .2),
};
