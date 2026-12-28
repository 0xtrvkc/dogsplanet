// What every dog wears in this world. Built once for all of them, in the pose the dogs were sculpted in.
const P = Math.PI;
export const wear = {
  /** The red hat. */
  hat: b => { const X = .035, Y = 1.19, Z = .53; b.limb(0xc8151f, [[X, Y, Z], [X + .012, Y + .1, Z - .012], [X + .06, Y + .18, Z - .035], [X + .135, Y + .19, Z - .05], [X + .175, Y + .135, Z - .05]], [.092, .078, .052, .03, .014], { m: 'cloth', n: 20, seg: 16, jitter: 0 }); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * P; b.sph(0xfff8ee, [X + Math.cos(a) * .092, Y + .005 + Math.cos(a) * .01, Z + Math.sin(a) * .09], [.03, .026, .03], [i, i, 0], { m: 'cloth', lo: 1, fine: 2, jitter: .04 }); } b.sph(0xfff8ee, [X + .178, Y + .105, Z - .05], .036, [0, 0, 0], { m: 'cloth', jitter: 0 }); },
  /** On his head while he flies. */
  flight: (b, dog) => { for (const x of [-1, 1]) { b.limb(0x9a6a3c, [[.07 * x, 1.19, .5], [.1 * x, 1.32, .47], [.17 * x, 1.42, .45], [.19 * x, 1.54, .47]], [.017, .015, .012, .005], { m: 'cloth', n: 12, seg: 8 }).limb(0x9a6a3c, [[.105 * x, 1.33, .47], [.09 * x, 1.4, .53]], [.012, .005], { m: 'cloth', n: 6, seg: 7 }).limb(0x9a6a3c, [[.17 * x, 1.42, .45], [.25 * x, 1.46, .47]], [.011, .005], { m: 'cloth', n: 6, seg: 7 }); } const [ny, nz] = [dog.nose[0] - dog.up[1], dog.nose[1] - dog.up[2]]; b.sph(0xff2016, [-dog.up[0], ny, nz], .036, [0, 0, 0], { glow: 1, boost: 2.6 }); b.lights.push([-dog.up[0], ny, nz + .05, 0xff3020, .5, 0]); },
  /** The two colours of the scarf that takes the next bump. */
  scarf: [0x2a8a4a, 0xf6efe0],
};
