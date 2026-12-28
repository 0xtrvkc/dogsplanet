// Small helpers that every world builds with. Nothing here belongs to a theme.
import * as THREE from 'three';
export const P = Math.PI, SIDES = [-1, 1], V3 = a => new THREE.Vector3(...a);
export const rnd = (b, a, z) => a + b.r() * (z - a), pick = (b, l) => l[Math.floor(b.r() * l.length)];
/** How high things hang over the road: above the camera, also on a tall phone and while he flies. */
export const HANG = 8.4;
/** Soft spots of colour that go on over the edge, so that a ground picture repeats without a seam. */
export const blot = (c, w, h, cols, n, s0, s1, a = .5) => { for (let i = 0; i < n; i++) { const x = Math.random() * w, y = Math.random() * h, s = s0 + Math.random() * (s1 - s0), al = a * Math.random(); for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { if (x + dx < -s || x + dx > w + s || y + dy < -s || y + dy > h + s) continue; const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, s); g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, cols[i % cols.length] + '00'); c.globalAlpha = al; c.fillStyle = g; c.fillRect(x + dx - s, y + dy - s, s * 2, s * 2); } } c.globalAlpha = 1; };
export const fill = (c, w, h, col) => { c.fillStyle = col; c.fillRect(0, 0, w, h); };
/** Letters made of small squares: every one, because any dog's name may be on his house. */
export const GLYPH = Object.fromEntries('A###/#.#/###/#.#/#.# B##./#.#/##./#.#/##. C###/#../#../#../### D##./#.#/#.#/#.#/##. E###/#../##./#../### F###/#../##./#../#.. G####/#.../#.##/#..#/#### H#.#/#.#/###/#.#/#.# I###/.#./.#./.#./### J..#/..#/..#/#.#/### K#.#/##./#../##./#.# L#../#../#../#../### M#...#/##.##/#.#.#/#...#/#...# N#...#/##..#/#.#.#/#..##/#...# O###/#.#/#.#/#.#/### P###/#.#/###/#../#.. Q####/#..#/#..#/#.##/#### R###/#.#/##./#.#/#.# S###/#../###/..#/### T###/.#./.#./.#./.#. U#.#/#.#/#.#/#.#/### V#.#/#.#/#.#/#.#/.#. W#...#/#...#/#.#.#/##.##/#...# X#.#/#.#/.#./#.#/#.# Y#.#/#.#/.#./.#./.#. Z###/..#/.#./#../###'.split(' ').map(g => [g[0], g.slice(1).split('/')]));
