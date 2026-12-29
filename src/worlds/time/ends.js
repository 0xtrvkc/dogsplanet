// The shapes that only the endings use (src/ends.js). Each stands on the ground; the ball is round its own middle and one metre in radius.
import { O, P, SIDES, few, orb, cord, cog, plate, BRASS, CHALK, SOOT, HULL } from './kit.js';
const { sin, cos } = Math;
export function endShape(id, b) {
  if (id === 'cloud') { // a cloud of steam from the great clock, with a cog that came along
    const n = few(20, 34); for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / n); orb(b, [0xf0e4d4, 0xe6dce8, 0xf6ecdc][i % 3], [cos(a) * r * 1.5, .34 + (1 - r) * .42, sin(a) * r * 1.05], [.42, .36 + (i % 3) * .05, .4], [i, 0, 0], { m: 'cloud' }); }
    for (const [x, y, z, r] of [[-1.3, .5, .7, .24], [1.36, .62, .5, .3], [.4, .3, 1.14, .2]]) cog(b, BRASS, [x, y, z], r, .08, [.3, x * .4, x], 9);
  } else if (id === 'snowball') { // a ball of everything that was wound up: spring, chain and cogs
    orb(b, 0x6a4a34, O, .84, O, { m: 'wood' }); const n = few(130, 240); b.tube(BRASS, Array.from({ length: n }, (_, i) => { const t = i / (n - 1), y = 1 - 2 * t, r = Math.sqrt(Math.max(0, 1 - y * y)) * .93, a = t * 13 * 2 * P; return [cos(a) * r, y * .93, sin(a) * r]; }), .055, { n: n * 1, seg: 4, m: 'brass' });
    for (let i = 0; i < 12; i++) { const y = 1 - (i + .5) / 6, r = Math.sqrt(1 - y * y), a = i * 2.4; cog(b, [0xc8ccd6, 0xb06a3c, 0xe0b04a][i % 3], [cos(a) * r * .96, y * .96, sin(a) * r * .96], .24 + (i % 3) * .05, .09, [-Math.asin(y), Math.atan2(cos(a), sin(a)), 0], 7 + i % 3); }
  } else { b.box(0x7a5236, [0, .6, 0], [1.1, 1.2, .7], O, { m: 'wood' }); } // a crate, not used by any ending of this world
}
