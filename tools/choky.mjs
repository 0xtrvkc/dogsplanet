// Sculpts Choky and Cony from photos, and the animals they meet. Usage: node tools/choky.mjs [choky] [vest] [cony] [conyvest] [reindeer] [penguin]   (each has its own file in src/pack, so they can be made side by side)
import { Clay, lin, fbm, clamp, step, mix } from './clay.mjs'; import { Pack } from './pack.mjs'; import { norm } from './solid.mjs';
const two = { two: 1 };
// the colours in the photos
const GINGER = 0x96603c, DEEP = 0x68402a, TAWNY = 0xa97c52, SAND = 0xc49a6c, CREAM = 0xe2ccac, WHITE = 0xeee6dc, BLUSH = 0xcfae9e;

/** His back and belly, on their own: the vest is cut from the same shape. */
function torso(c) {
  return c.egg('chest', GINGER, [0, .6, .2], [.205, .225, .26], { f: .5 }).egg('hips', GINGER, [0, .585, -.08], [.2, .205, .32], { k: .2, f: .5 }).egg('hips', GINGER, [0, .6, -.34], [.195, .21, .21], { k: .16, f: .62 });
}
const skeleton = c => {
  c.bone('hips', 'root', [0, .6, -.3]).bone('chest', 'hips', [0, .62, .05]).bone('neck', 'chest', [0, .74, .36]).bone('head', 'neck', [0, .97, .5]).bone('jaw', 'head', [0, .915, .62]).bone('t1', 'hips', [0, .72, -.5]).bone('t2', 't1', [0, .92, -.63]).bone('t3', 't2', [0, 1.1, -.6]);
  for (const [s, x] of [['L', 1], ['R', -1]]) c.bone('ear' + s, 'head', [.12 * x, 1.12, .5]).bone('f' + s, 'chest', [.12 * x, .55, .24]).bone('g' + s, 'f' + s, [.125 * x, .33, .22]).bone('p' + s, 'g' + s, [.125 * x, .1, .235]).bone('h' + s, 'hips', [.13 * x, .56, -.36]).bone('k' + s, 'h' + s, [.135 * x, .35, -.27]).bone('a' + s, 'k' + s, [.135 * x, .2, -.43]).bone('q' + s, 'a' + s, [.135 * x, .07, -.41]);
  return c;
};
const VEST = [-.25, .25]; // from here to here along his back
const covered = p => p[2] > VEST[0] + .012 && p[2] < VEST[1] + (p[1] - .6) * .22 - .012;
const L = {};
/** The way hair lies: back from the nose over the whole head, and down the front of the chest. */
const FACE = p => norm([p[0] * 1.1, (p[1] - .98) * .9 - .1, p[2] - 1.02]), DOWN = (p, n) => [n[0] * .5, -1, -.1], PAW = [0, -.5, .8], PLUME = (p, n) => [n[0] * 1.3, .6 + n[1] * .4, n[2] * .7 - .3];
/** A pair of pointed ears, hollow in front. at: the middle of the base. lean: how far they tip outwards. yaw: how far they face sideways. tall, wide (half), tip (half): their size. */
function ears(c, { at, lean, yaw = .3, tall, wide, tip, thick = .02, back, edge = back, inside, fluff, f = .16 }) {
  const u = [Math.sin(lean), Math.cos(lean), -.05], turn = [-.06, yaw, -lean], on = (t, z = 0) => [at[0] + u[0] * tall * t + z * Math.sin(yaw), at[1] + u[1] * tall * t, at[2] + u[2] * tall * t + z * Math.cos(yaw)], w = t => wide + (tip - wide) * t, up = p => [u[0] * Math.sign(p[0]), u[1], -.1];
  for (const [t, h, col] of [[.08, .3, back], [.36, .3, back], [.62, .26, edge], [.86, .17, edge]]) c.egg('ear*', col, on(t), [w(t), tall * h, thick * (1.5 - t * .7)], { two: 1, k: .03, f: f * (1.2 - t * .7), turn, comb: up });
  c.egg('ear*', inside, on(.42, thick * 1.1), [wide * .68, tall * .44, thick * 1.3], { two: 1, paint: .012, turn }).dent(on(.42, thick * 1.75), [wide * .7, tall * .42, thick * 1.35], { two: 1, k: .016, turn });
  c.egg('ear*', fluff, [on(.02)[0] - wide * .55, on(.02)[1] - .005, on(.02, thick)[2]], [wide * .45, tall * .24, thick * 1.2], { two: 1, k: .025, f: f * 3, turn, comb: up }); // the tuft at the inner corner
}
L.choky = () => {
  const c = torso(skeleton(new Clay())); c.combed = true; c.care = { head: 5, jaw: 3, earL: 3, earR: 3 }; c.tone = .004;
  c.egg('chest', CREAM, [0, .55, .37], [.17, .2, .135], { k: .1, f: .95, comb: DOWN }).egg('chest', CREAM, [0, .46, .1], [.12, .1, .26], { k: .1, f: .45 });
  // the ruff: wider than his head, pale in front and golden at the sides
  c.rope('neck', GINGER, [[0, .74, .3, .185], [0, .92, .45, .165]], { k: .1, f: .8, comb: [0, -.6, -.7] }).egg('neck', CREAM, [0, .78, .46], [.2, .17, .145], { k: .08, f: 1, comb: DOWN }).egg('neck', SAND, [.125, .84, .43], [.115, .17, .125], { ...two, k: .08, f: 1, comb: (p, n) => [n[0] * .9, -.9, -.45] });
  // head: broad, a gentle step down to a short, tapering muzzle, full cheeks
  c.egg('head', GINGER, [0, 1.035, .535], [.188, .16, .17], { k: .06, f: .24, comb: FACE }).egg('head', GINGER, [.06, 1.085, .615], [.085, .06, .075], { ...two, k: .05, f: .16, comb: FACE }).egg('head', CREAM, [.125, .925, .51], [.096, .108, .1], { ...two, k: .06, f: .85, comb: (p, n) => [n[0], -.6, -.8] }).egg('head', WHITE, [.09, .93, .6], [.088, .085, .095], { ...two, k: .06, f: .46, comb: FACE });
  c.rope('head', WHITE, [[0, .972, .66, .09], [0, .962, .765, .07], [0, .962, .832, .053]], { k: .055, f: .1, comb: FACE }).egg('head', WHITE, [.034, .942, .812], [.043, .037, .05], { ...two, k: .03, f: .08, comb: FACE });
  c.rope('jaw', WHITE, [[0, .88, .64, .066], [0, .825, .735, .052], [0, .815, .78, .036]], { k: .018, f: .14, comb: FACE }).egg('head', 0x14080a, [0, .88, .755], [.075, .034, .105], { paint: .016 }).egg('head', 0x1a0e0c, [.07, .9, .7], [.02, .018, .075], { ...two, paint: .01 });
  // his mask: ginger round the eyes with a soft tan patch under them, white eyebrows standing up, a thin blaze between them, and a little brown on top of the nose
  c.egg('head', GINGER, [.115, 1.04, .655], [.07, .058, .08], { ...two, paint: .018 }).egg('head', GINGER, [.2, .985, .45], [.07, .11, .1], { ...two, paint: .045 }).egg('head', TAWNY, [.098, 1.005, .695], [.045, .034, .05], { ...two, paint: .018 }).egg('head', WHITE, [.064, 1.12, .69], [.024, .034, .05], { ...two, paint: .014, turn: [0, 0, -.35] }).egg('head', WHITE, [0, 1.015, .745], [.024, .04, .05], { paint: .02 }).egg('head', TAWNY, [0, 1.022, .8], [.028, .02, .05], { paint: .03 });
  c.egg('head', DEEP, [.09, 1.042, .7], [.047, .034, .05], { ...two, paint: .012 }).egg('head', 0x140b08, [.088, 1.04, .7], [.038, .027, .05], { ...two, paint: .006 }); // dark rims round the eyes
  ears(c, { at: [.128, 1.135, .49], lean: .5, yaw: .34, tall: .215, wide: .099, tip: .043, back: GINGER, edge: DEEP, inside: BLUSH, fluff: SAND, f: .22 });
  // legs
  c.rope('f*', GINGER, [[.115, .56, .24, .1], [.125, .42, .225, .072], [.125, .33, .22, .058]], { ...two, k: .07, f: .36 }).rope('g*', SAND, [[.125, .33, .22, .057], [.125, .22, .225, .049], [.125, .12, .235, .046]], { ...two, k: .04, f: .24 }).egg('p*', WHITE, [.125, .05, .268], [.058, .05, .074], { ...two, k: .035, f: .13, comb: PAW });
  c.egg('h*', GINGER, [.125, .5, -.35], [.102, .17, .145], { ...two, k: .08, f: .7, comb: [0, -.9, -.4] }).rope('h*', GINGER, [[.13, .44, -.32, .1], [.135, .35, -.275, .068]], { ...two, k: .06, f: .4 }).rope('k*', SAND, [[.135, .35, -.275, .065], [.135, .2, -.425, .045]], { ...two, k: .04, f: .35 }).rope('a*', CREAM, [[.135, .2, -.43, .044], [.135, .08, -.41, .041]], { ...two, k: .03, f: .18 }).egg('q*', WHITE, [.135, .048, -.37], [.054, .047, .074], { ...two, k: .035, f: .13, comb: PAW });
  for (let i = -1; i < 2; i++) c.egg('p*', WHITE, [.125 + i * .034, .035, .328], [.02, .026, .024], { ...two, k: .014, f: .06, comb: PAW }).egg('q*', WHITE, [.135 + i * .032, .034, -.31], [.019, .025, .024], { ...two, k: .014, f: .06, comb: PAW });
  // tail: a plume
  c.rope('t1', GINGER, [[0, .7, -.48, .055], [0, .92, -.63, .07]], { k: .06, f: .9, comb: PLUME }).rope('t2', GINGER, [[0, .92, -.63, .072], [0, 1.1, -.6, .078]], { k: .06, f: 1, comb: PLUME }).rope('t3', TAWNY, [[0, 1.1, -.6, .076], [0, 1.18, -.47, .045]], { k: .05, f: 1, comb: (p, n) => [n[0], .2 + n[1] * .5, .9] });
  c.uv = (p, f) => [covered(p) && p[1] < .845 && p[1] > .36 && Math.abs(p[0]) < .25 && !(p[1] < .5 && Math.hypot(Math.abs(p[0]) - .125, p[2] - .225) < .085) ? 0 : f, clamp((p[1] - .9) * 4)];
  const cr = lin(CREAM), dp = lin(DEEP), sd = lin(SAND);
  return [c, .0115, 7600, (k, p) => { const n = fbm(p[0] * 9, p[1] * 9, p[2] * 9), g = k[0] > .22 && k[2] < .12; if (g && p[1] < .47 && p[1] > .3 && Math.abs(p[2]) < .3) k = mix(k, cr, .7); if (g && p[1] > .72 && p[2] < .3 && p[2] > -.45) k = mix(k, dp, .3); if (g && p[2] < .4) k = mix(k, sd, .45 * step(.72, .56, p[1])); if (p[2] < -.5 && p[1] > .8) k = mix(k, cr, step(-.62, -.5, p[2]) * .3); return k.map(v => v * (.86 + .28 * n)); }, .22];
};
/** Cony: tiny and slim, white with a little cream, an apple of a head, very big eyes, tall ears and a tail that curls over his back. */
const SNOW = 0xf3ebdf, IVORY = 0xe6cda8, TAN = 0xc08a55, ROSE = 0xd9a79a, RIM = 0x2c1814;
const slim = c => c.egg('chest', SNOW, [0, .6, .2], [.178, .2, .225], { f: .34 }).egg('hips', SNOW, [0, .605, -.08], [.16, .17, .3], { k: .18, f: .28 }).egg('hips', SNOW, [0, .61, -.33], [.158, .175, .175], { k: .14, f: .32 });
const slimBones = c => { skeleton(c); const at = { neck: [0, .74, .33], jaw: [0, .925, .58], t2: [0, .93, -.6], t3: [0, 1.12, -.55] }; for (const b of c.bones) if (at[b[0]]) b[2] = at[b[0]]; else if (b[0].startsWith('ear')) b[2] = [.125 * Math.sign(b[2][0]), 1.17, .47]; else if (/^[fgphkaq][LR]$/.test(b[0])) b[2] = [b[2][0] * .87, b[2][1], b[2][2]]; return c; };
L.cony = () => {
  const c = slim(slimBones(new Clay())); c.combed = true; c.care = { head: 5, jaw: 3, earL: 3, earR: 3 }; c.tone = .004; const FACE1 = p => norm([p[0] * 1.2, (p[1] - .97) * 1.1 - .06, p[2] - .84]);
  // a thick neck, nearly as wide as his head, and a full chest
  c.egg('chest', SNOW, [0, .56, .33], [.138, .175, .125], { k: .1, f: .7, comb: DOWN }).rope('neck', SNOW, [[0, .72, .29, .162], [0, .93, .44, .15]], { k: .1, f: .6, comb: [0, -.7, -.6] }).egg('neck', SNOW, [0, .79, .41], [.163, .16, .115], { k: .08, f: .72, comb: DOWN });
  // head: a round apple, a sharp step down to a tiny muzzle, soft cheeks
  c.egg('head', SNOW, [0, 1.07, .49], [.194, .17, .17], { k: .05, f: .18, comb: FACE1 }).egg('head', SNOW, [.112, .965, .49], [.094, .096, .1], { ...two, k: .07, f: .55, comb: (p, n) => [n[0], -.6, -.8] }).rope('head', SNOW, [[0, .975, .58, .092], [0, .962, .66, .067], [0, .964, .71, .05]], { k: .04, f: .07, comb: FACE1 }).egg('head', SNOW, [.034, .947, .69], [.039, .034, .042], { ...two, k: .025, f: .05, comb: FACE1 });
  c.rope('jaw', SNOW, [[0, .905, .57, .06], [0, .893, .645, .045], [0, .892, .682, .032]], { k: .02, f: .1, comb: FACE1 }).egg('head', 0x1c0f0e, [0, .912, .662], [.066, .014, .08], { paint: .009 }).egg('head', 0x2a1816, [.062, .926, .625], [.012, .009, .04], { ...two, paint: .009, turn: [.45, 0, 0] }).egg('head', 0x6d504a, [0, .934, .722], [.044, .026, .024], { paint: .022 }); // dark lips, and grey-brown under the nose
  c.egg('head', 0xb8968a, [.09, 1.018, .635], [.05, .046, .05], { ...two, paint: .026 }).egg('head', RIM, [.09, 1.032, .645], [.045, .041, .05], { ...two, paint: .007 }); // the dark rims, and the soft brown under his eyes
  ears(c, { at: [.118, 1.165, .465], lean: .38, yaw: .34, tall: .212, wide: .082, tip: .02, thick: .017, back: SNOW, edge: IVORY, inside: ROSE, fluff: SNOW, f: .12 });
  // slim legs, small paws
  c.rope('f*', SNOW, [[.1, .56, .22, .086], [.108, .43, .222, .058], [.108, .33, .22, .046]], { ...two, k: .06, f: .2 }).rope('g*', SNOW, [[.108, .33, .22, .045], [.108, .2, .226, .04], [.108, .1, .235, .037]], { ...two, k: .03, f: .13 }).egg('p*', SNOW, [.108, .042, .262], [.046, .041, .062], { ...two, k: .03, f: .08, comb: PAW });
  c.egg('h*', SNOW, [.104, .52, -.34], [.08, .155, .122], { ...two, k: .07, f: .32, comb: [0, -.9, -.4] }).rope('h*', SNOW, [[.112, .44, -.32, .082], [.117, .35, -.275, .052]], { ...two, k: .05, f: .2 }).rope('k*', SNOW, [[.117, .35, -.275, .05], [.117, .2, -.425, .037]], { ...two, k: .03, f: .16 }).rope('a*', SNOW, [[.117, .2, -.43, .037], [.117, .08, -.41, .034]], { ...two, k: .025, f: .1 }).egg('q*', SNOW, [.117, .04, -.375], [.044, .039, .06], { ...two, k: .03, f: .08, comb: PAW });
  for (let i = -1; i < 2; i++) c.egg('p*', SNOW, [.108 + i * .027, .029, .313], [.016, .022, .021], { ...two, k: .01, f: .04, comb: PAW }).egg('q*', SNOW, [.117 + i * .026, .028, -.324], [.016, .021, .021], { ...two, k: .01, f: .04, comb: PAW });
  // the tail goes up and round, like a question mark, and gets fluffier on the way
  c.rope('t1', SNOW, [[0, .7, -.45, .038], [0, .93, -.6, .046]], { k: .05, f: .65, comb: PLUME }).rope('t2', SNOW, [[0, .93, -.6, .046], [0, 1.05, -.61, .053], [0, 1.12, -.55, .056]], { k: .05, f: .9, comb: PLUME }).rope('t3', IVORY, [[0, 1.12, -.55, .056], [0, 1.15, -.45, .047], [0, 1.09, -.36, .03]], { k: .05, f: .95, comb: (p, n) => [n[0], n[1] * .6 - .3, .8] });
  c.uv = (p, f) => [covered(p) && p[1] < .82 && p[1] > .38 && Math.abs(p[0]) < .22 && !(p[1] < .5 && Math.hypot(Math.abs(p[0]) - .106, p[2] - .222) < .07) ? 0 : f, clamp((p[1] - .9) * 4)];
  const cr = lin(IVORY), tan = lin(TAN), spot = (p, at, r) => 1 - step(r * .8, r * 1.1, Math.hypot(p[0] - at[0], (p[1] - at[1]) * .8, p[2] - at[2]) + (fbm(p[0] * 13, p[1] * 13, p[2] * 13) - .47) * .13);
  return [c, .0115, 7600, (k, p) => { const n = fbm(p[0] * 9, p[1] * 9, p[2] * 9), pale = k[0] > .7 && k[2] > .45; if (pale) { const top = step(1.02, 1.18, p[1]) * step(.6, .44, p[2]) * .55, side = p[1] > .9 && p[1] < 1.12 ? step(.12, .2, Math.abs(p[0])) * step(.56, .44, p[2]) * .5 : 0; k = mix(k, cr, Math.max(top, side, step(.5, .7, n) * .22)); k = mix(k, tan, Math.max(spot(p, [.165, .68, -.36], .13), spot(p, [.14, .45, -.38], .075) * .75) * .9); } return k.map(v => Math.min(1, v * (.88 + .14 * n))); }, .2];
};
const cut = body => { const c = body(); c.at0 = c.at.bind(c); return c; };
L.conyvest = () => {
  const c = cut(() => slim(slimBones(new Clay())).egg('chest', SNOW, [0, .56, .33], [.138, .175, .125], { k: .1 })), hole = p => Math.hypot((Math.abs(p[0]) - .106) * .9, p[2] - .225) - .07 + Math.max(0, p[1] - .5) * 1.4, ends = p => Math.max(VEST[0] - p[2], p[2] - VEST[1] - (p[1] - .6) * .22);
  c.at = p => Math.max(Math.abs(c.at0(p) - .024) - .0125, ends(p), -hole(p)); c.floor = false; c.uv = p => [Math.abs(Math.atan2(p[0], p[1] - .58)) / Math.PI, clamp((p[2] + .35) / .7)];
  return [c, .0125, 2600, (k, p) => { const e = Math.max(ends(p), -hole(p)); return e > -.02 ? lin(0xfff3df) : [1, 1, 1]; }, .1];
};
/** The red fleece vest: his own back, a little larger, hollow, and cut straight at both ends. */
L.vest = () => {
  const c = torso(skeleton(new Clay())); c.egg('chest', GINGER, [0, .55, .37], [.17, .2, .135], { k: .1 }).egg('chest', GINGER, [0, .46, .1], [.12, .1, .26], { k: .1 }); const body = c.at.bind(c);
  const hole = p => Math.hypot((Math.abs(p[0]) - .125) * .9, p[2] - .235) - .082 + Math.max(0, p[1] - .47) * 1.4, ends = p => Math.max(VEST[0] - p[2], p[2] - VEST[1] - (p[1] - .6) * .22);
  c.at = p => Math.max(Math.abs(body(p) - .03) - .0125, ends(p), -hole(p)); c.floor = false;
  c.uv = p => [Math.abs(Math.atan2(p[0], p[1] - .56)) / Math.PI, clamp((p[2] + .35) / .7)];
  return [c, .0125, 3000, (k, p) => { const e = Math.max(ends(p), -hole(p)); return e > -.022 ? lin(0xfff3df) : [1, 1, 1]; }, .1]; // white where the cloth's own picture shows
};

function reindeer() {
  const C = 0x7a5236, D = 0x3f281a, M = 0xe9dcc6, B = 0xa98a62, c = new Clay(); for (const [s, x] of [['L', 1], ['R', -1]]) c.bone('f' + s, 'root', [.15 * x, 1.0, .42]).bone('g' + s, 'f' + s, [.145 * x, .52, .42]).bone('h' + s, 'root', [.15 * x, 1.05, -.5]).bone('k' + s, 'h' + s, [.15 * x, .56, -.66]); c.bone('neck', 'root', [0, 1.2, .5]).bone('tail', 'root', [0, 1.25, -.75]);
  c.egg('root', C, [0, 1.06, .34], [.24, .32, .36]).egg('root', C, [0, 1.05, -.08], [.25, .29, .5], { k: .2 }).egg('root', C, [0, 1.12, -.5], [.235, .27, .31], { k: .16 }).egg('root', C, [0, 1.3, .26], [.09, .1, .26], { k: .14 });
  c.rope('neck', M, [[0, 1.12, .52, .23], [0, 1.4, .74, .17], [0, 1.62, .86, .12]], { sx: .78, k: .12 }).egg('neck', M, [0, 1.12, .7], [.12, .24, .13], { k: .1 }).rope('neck', C, [[0, 1.7, .88, .125], [0, 1.62, 1.05, .1], [0, 1.52, 1.22, .074], [0, 1.48, 1.29, .062]], { sx: .88, k: .06 }).egg('neck', M, [0, 1.455, 1.28], [.055, .04, .06], { k: .04 }).rope('neck', C, [[.09, 1.76, .84, .036], [.2, 1.8, .82, .034], [.27, 1.8, .84, .008]], { ...two, k: .03 }).egg('neck', 0x0e0806, [.093, 1.665, 1.0], [.02, .024, .026], { ...two, k: .006 });
  const A = (pts, r0, r1) => c.rope('neck', B, pts.map((p, i) => [...p, r0 + (r1 - r0) * i / (pts.length - 1)]), { ...two, k: .018 }); A([[.05, 1.8, .84], [.14, 1.98, .76], [.27, 2.16, .64], [.36, 2.4, .62], [.33, 2.62, .74]], .03, .012); A([[.14, 1.98, .76], [.17, 2.05, .92], [.14, 2.12, 1.05]], .02, .008); A([[.27, 2.16, .64], [.25, 2.3, .5], [.22, 2.46, .46]], .02, .008); A([[.35, 2.36, .62], [.44, 2.48, .56], [.47, 2.62, .6]], .018, .007); A([[.35, 2.5, .66], [.26, 2.56, .7]], .014, .007);
  c.rope('f*', C, [[.135, 1.06, .4, .15], [.15, .78, .42, .085], [.145, .52, .42, .056]], { ...two, k: .1 }).rope('g*', D, [[.145, .52, .42, .053], [.145, .2, .41, .035], [.145, .13, .42, .043]], { ...two, k: .04 }).rope('g*', 0x1c1310, [[.145, .07, .45, .046], [.145, .01, .47, .058]], { ...two, k: .012 }).rope('h*', C, [[.125, 1.1, -.48, .2], [.155, .8, -.42, .12], [.15, .58, -.66, .056]], { ...two, k: .12 }).rope('k*', D, [[.15, .6, -.68, .05], [.15, .2, -.64, .036], [.15, .13, -.62, .043]], { ...two, k: .04 }).rope('k*', 0x1c1310, [[.15, .07, -.58, .046], [.15, .01, -.56, .058]], { ...two, k: .012 }).egg('tail', M, [0, 1.24, -.79], [.07, .11, .08], { k: .04 });
  c.bump = (p, d) => Math.abs(d) > .1 ? 0 : (fbm(p[0] * 22, p[1] * 7, p[2] * 22, 3) - .43) * (p[1] > .9 && p[2] > .4 && p[1] < 1.6 ? .035 : .012); const m = lin(M);
  return [c, .02, 6500, (k, p) => { k = k.map(v => v * (.8 + .4 * fbm(p[0] * 6, p[1] * 6, p[2] * 6))); return p[2] < -.68 && p[1] > .8 ? mix(k, m, .75) : k; }];
}
/** Slides on his belly, so he is sculpted lying down, facing +z. */
function penguin() {
  const K = 0x1c222e, W = 0xf4f2ee, O = 0xf08a1c, c = new Clay(); c.floor = false;
  c.egg('root', K, [0, .3, -.05], [.27, .25, .52]).egg('root', W, [0, .2, 0], [.225, .2, .47], { k: .03 }).egg('root', K, [0, .42, .5], [.19, .19, .2], { k: .1 }).egg('root', W, [.075, .4, .64], [.085, .095, .08], { ...two, paint: .008 }).rope('root', O, [[0, .39, .67, .045], [0, .375, .81, .012]], { k: .012 }).egg('root', 0x050505, [.092, .435, .7], [.033, .04, .03], { ...two, k: .003, paint: .004 });
  c.rope('root', K, [[.22, .33, .2, .06], [.42, .36, -.02, .05], [.56, .42, -.2, .02]], { ...two, k: .04 }).egg('root', O, [.12, .2, -.62], [.07, .03, .13], { ...two, k: .02 }).rope('root', 0xd0202a, [[-.18, .36, .36, .055], [0, .5, .33, .06], [.18, .36, .36, .055], [0, .22, .4, .055], [-.18, .36, .36, .055]], { k: .012 }).rope('root', 0xd0202a, [[.12, .46, .3, .05], [.2, .56, .05, .05], [.24, .6, -.16, .045]], { k: .012 });
  c.bump = (p, d) => Math.abs(d) > .1 ? 0 : (fbm(p[0] * 30, p[1] * 30, p[2] * 12, 2) - .37) * .008; return [c, .0125, 5200, k => k];
}
Object.assign(L, { reindeer, penguin }); const only = process.argv.slice(2);
for (const [n, make] of Object.entries(L)) { if (only.length && !only.includes(n)) continue; const pack = new Pack(), t = Date.now(), [c, cell, keep, tint, reach] = make(), m = c.mesh(cell, keep, tint, reach), skin = c.bones.length > 1; pack.mesh(n, m, skin); if (skin) pack.head.sk[n] = c.bones; console.log(n, m.I.length / 3, 'triangles', m.P.length, 'points', Date.now() - t, 'ms', pack.save(`src/pack/${n}.bin`), 'bytes'); }
