// The three shapes that only the endings use (src/ends.js). Each stands on the ground; the snowball is round its own middle and one metre in radius.
import { gift, RED } from './kit.js';
import { cloudAt } from './places.js';
export function endShape(id, b) {
  if (id === 'present') gift(b, 0, 0, 0, 2.1, 1.9, 2.1, 0, 0);
  else if (id === 'cloud') { cloudAt(b, 0, .3, 0, 1.75); }
  else { b.sph(0xf1f5fd, [0, 0, 0], [1, 1, 1], [0, 0, 0], { m: 'snow', jitter: .05, snow: 0 }); for (let i = 0; i < 11; i++) { const y = 1 - 2 * (i + .5) / 11, r = Math.sqrt(1 - y * y), a = i * 2.4; b.sph(i % 4 ? 0xe2eaf7 : 0xffffff, [Math.cos(a) * r * .84, y * .84, Math.sin(a) * r * .84], [.3, .3, .3], [0, 0, 0], { m: 'snow', lo: 1, jitter: .04, snow: 0 }); } b.box(RED, [.2, .93, .2], [.5, .03, .14], [.2, .6, -.2], { m: 'knit', snow: 0 }); }
}
