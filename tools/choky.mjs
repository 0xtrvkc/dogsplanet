// Sculpts Choky and Cony from photos, and the animals they meet. Usage: node tools/choky.mjs [choky] [vest] [cony] [conyvest] [reindeer] [penguin]   (each has its own file in src/pack, so they can be made side by side)
import { Clay, lin, fbm, clamp, step, mix } from './clay.mjs'; import { Pack } from './pack.mjs';
const two = { two: 1 };
// the colours in the photos
const GINGER = 0xb4602a, DEEP = 0x8a431c, SAND = 0xd9a466, CREAM = 0xefd6ae, WHITE = 0xf3e8da, PINK = 0xe2b3a4;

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
L.choky = () => {
  const c = torso(skeleton(new Clay()));
  c.egg('chest', CREAM, [0, .55, .37], [.15, .19, .13], { k: .1, f: .85 }).egg('chest', CREAM, [0, .46, .1], [.12, .1, .26], { k: .1, f: .45 });
  c.rope('neck', GINGER, [[0, .74, .32, .175], [0, .92, .47, .155]], { k: .1, f: .7 }).egg('neck', CREAM, [0, .76, .48], [.185, .18, .13], { k: .08, f: 1 }).egg('neck', SAND, [.12, .82, .44], [.11, .17, .12], { ...two, k: .08, f: .95 });
  // head
  c.egg('head', GINGER, [0, 1.035, .55], [.186, .168, .175], { k: .06, f: .24 }).egg('head', CREAM, [.135, .925, .52], [.095, .115, .1], { ...two, k: .06, f: .85 }).egg('head', WHITE, [.092, .92, .605], [.088, .085, .095], { ...two, k: .06, f: .42 }).rope('head', WHITE, [[0, .968, .67, .092], [0, .96, .765, .074], [0, .962, .835, .058]], { k: .06, f: .1 }).egg('head', WHITE, [.036, .942, .818], [.044, .038, .05], { ...two, k: .03, f: .07 });
  c.rope('jaw', WHITE, [[0, .88, .64, .066], [0, .825, .735, .052], [0, .815, .78, .036]], { k: .018, f: .14 }).egg('head', 0x14080a, [0, .88, .755], [.075, .034, .105], { paint: .016 }).egg('head', 0x1a0e0c, [.07, .9, .7], [.02, .018, .075], { ...two, paint: .01 });
  c.egg('head', GINGER, [.11, 1.05, .67], [.075, .05, .08], { ...two, paint: .02 }).egg('head', WHITE, [.066, 1.118, .69], [.036, .024, .05], { ...two, paint: .016, turn: [0, 0, .35] }).egg('head', WHITE, [0, 1.03, .745], [.022, .06, .05], { paint: .024 }); // the eyebrows, and the blaze up his nose
  c.egg('head', DEEP, [.092, 1.045, .7], [.056, .042, .05], { ...two, paint: .014 }).egg('head', 0x140b08, [.09, 1.042, .7], [.043, .034, .05], { ...two, paint: .007 }); // dark rims round the eyes
  // ears: big, upright, pale inside
  c.egg('ear*', GINGER, [.145, 1.165, .49], [.09, .085, .045], { ...two, k: .05, f: .34, turn: [-.12, .3, -.5] }).egg('ear*', DEEP, [.205, 1.255, .478], [.076, .108, .026], { ...two, k: .05, f: .16, turn: [-.12, .3, -.5] }).egg('ear*', PINK, [.192, 1.232, .522], [.058, .092, .034], { ...two, paint: .012, turn: [-.12, .3, -.5] });
  // legs
  c.rope('f*', GINGER, [[.115, .56, .24, .1], [.125, .42, .225, .07], [.125, .33, .22, .056]], { ...two, k: .07, f: .3 }).rope('g*', SAND, [[.125, .33, .22, .055], [.125, .22, .225, .046], [.125, .12, .235, .043]], { ...two, k: .04, f: .2 }).egg('p*', WHITE, [.125, .05, .268], [.056, .05, .074], { ...two, k: .035, f: .13 });
  c.egg('h*', GINGER, [.125, .5, -.35], [.098, .17, .14], { ...two, k: .08, f: .6 }).rope('h*', GINGER, [[.13, .44, -.32, .1], [.135, .35, -.275, .066]], { ...two, k: .06, f: .4 }).rope('k*', SAND, [[.135, .35, -.275, .064], [.135, .2, -.425, .043]], { ...two, k: .04, f: .35 }).rope('a*', CREAM, [[.135, .2, -.43, .042], [.135, .08, -.41, .039]], { ...two, k: .03, f: .16 }).egg('q*', WHITE, [.135, .048, -.37], [.053, .047, .074], { ...two, k: .035, f: .13 });
  for (let i = -1; i < 2; i++) c.egg('p*', WHITE, [.125 + i * .034, .035, .328], [.02, .026, .024], { ...two, k: .014, f: .06 }).egg('q*', WHITE, [.135 + i * .032, .034, -.31], [.019, .025, .024], { ...two, k: .014, f: .06 });
  // tail: a plume
  c.rope('t1', GINGER, [[0, .7, -.48, .055], [0, .92, -.63, .07]], { k: .06, f: .9 }).rope('t2', GINGER, [[0, .92, -.63, .072], [0, 1.1, -.6, .074]], { k: .06, f: 1 }).rope('t3', SAND, [[0, 1.1, -.6, .072], [0, 1.18, -.47, .04]], { k: .05, f: 1 });
  c.uv = (p, f) => [covered(p) && p[1] < .845 && p[1] > .36 && Math.abs(p[0]) < .25 && !(p[1] < .5 && Math.hypot(Math.abs(p[0]) - .125, p[2] - .225) < .085) ? 0 : f, clamp((p[1] - .9) * 4)];
  const cr = lin(CREAM), dp = lin(DEEP);
  return [c, .0125, 7600, (k, p) => { const n = fbm(p[0] * 9, p[1] * 9, p[2] * 9), g = k[0] > .3 && k[2] < .12; if (g && p[1] < .47 && p[1] > .3 && Math.abs(p[2]) < .3) k = mix(k, cr, .7); if (g && p[1] > .72 && p[2] < .3 && p[2] > -.45) k = mix(k, dp, .3); if (p[2] < -.5 && p[1] > .8) k = mix(k, cr, step(-.62, -.5, p[2]) * .5); return k.map(v => v * (.84 + .32 * n)); }, .22];
};
/** Cony: tiny and slim, white with a little cream, an apple of a head, very big eyes, tall ears and a tail that curls over his back. */
const SNOW = 0xfdf6ea, IVORY = 0xf3dfc0, TAN = 0xcb935a, ROSE = 0xe6aaa0, RIM = 0x3a221c;
const slim = c => c.egg('chest', SNOW, [0, .6, .2], [.158, .188, .215], { f: .3 }).egg('hips', SNOW, [0, .61, -.08], [.14, .155, .3], { k: .18, f: .26 }).egg('hips', SNOW, [0, .615, -.33], [.146, .165, .17], { k: .14, f: .3 });
const slimBones = c => { skeleton(c); const at = { neck: [0, .74, .33], jaw: [0, .925, .58], t2: [0, .93, -.6], t3: [0, 1.12, -.55] }; for (const b of c.bones) if (at[b[0]]) b[2] = at[b[0]]; else if (b[0].startsWith('ear')) b[2] = [.13 * Math.sign(b[2][0]), 1.17, .47]; else if (/^[fgphkaq][LR]$/.test(b[0])) b[2] = [b[2][0] * .82, b[2][1], b[2][2]]; return c; };
L.cony = () => {
  const c = slim(slimBones(new Clay()));
  c.egg('chest', SNOW, [0, .57, .33], [.115, .165, .11], { k: .1, f: .6 }).rope('neck', SNOW, [[0, .72, .3, .135], [0, .93, .45, .122]], { k: .1, f: .55 }).egg('neck', SNOW, [0, .77, .41], [.135, .15, .1], { k: .08, f: .75 });
  // head
  c.egg('head', SNOW, [0, 1.075, .495], [.188, .178, .176], { k: .06, f: .2 }).egg('head', SNOW, [.1, .975, .5], [.09, .092, .1], { ...two, k: .07, f: .5 }).rope('head', SNOW, [[0, .98, .59, .088], [0, .966, .665, .066], [0, .968, .712, .05]], { k: .045, f: .07 }).egg('head', SNOW, [.034, .95, .69], [.038, .034, .042], { ...two, k: .025, f: .05 });
  c.rope('jaw', SNOW, [[0, .905, .57, .06], [0, .893, .645, .045], [0, .892, .682, .032]], { k: .02, f: .1 }).egg('head', 0x1c0f0e, [0, .912, .662], [.064, .015, .08], { paint: .009 }).egg('head', 0x8a6a62, [0, .938, .715], [.05, .024, .03], { paint: .026 });
  c.egg('head', 0xb08a78, [.1, 1.03, .645], [.066, .062, .05], { ...two, paint: .024 }).egg('head', RIM, [.1, 1.035, .65], [.055, .052, .05], { ...two, paint: .008 }); // the dark rims, and the soft brown under his eyes
  // ears: tall and pointed, pink inside
  c.egg('ear*', SNOW, [.146, 1.2, .468], [.082, .085, .04], { ...two, k: .05, f: .2, turn: [-.05, .3, -.34] }).egg('ear*', IVORY, [.186, 1.31, .458], [.066, .115, .023], { ...two, k: .04, f: .09, turn: [-.05, .3, -.3] }).egg('ear*', IVORY, [.213, 1.405, .454], [.031, .085, .016], { ...two, k: .04, f: .06, turn: [-.05, .3, -.26] }).egg('ear*', ROSE, [.18, 1.29, .492], [.047, .118, .034], { ...two, paint: .012, turn: [-.05, .3, -.3] });
  // long thin legs, small paws
  c.rope('f*', SNOW, [[.094, .56, .22, .078], [.102, .43, .222, .05], [.102, .33, .22, .04]], { ...two, k: .06, f: .16 }).rope('g*', SNOW, [[.102, .33, .22, .039], [.102, .2, .226, .035], [.102, .1, .235, .033]], { ...two, k: .03, f: .1 }).egg('p*', SNOW, [.102, .04, .262], [.041, .038, .06], { ...two, k: .03, f: .07 });
  c.egg('h*', SNOW, [.098, .52, -.34], [.07, .15, .115], { ...two, k: .07, f: .26 }).rope('h*', SNOW, [[.105, .44, -.32, .074], [.11, .35, -.275, .046]], { ...two, k: .05, f: .16 }).rope('k*', SNOW, [[.11, .35, -.275, .044], [.11, .2, -.425, .033]], { ...two, k: .03, f: .13 }).rope('a*', SNOW, [[.11, .2, -.43, .033], [.11, .08, -.41, .031]], { ...two, k: .025, f: .08 }).egg('q*', SNOW, [.11, .038, -.375], [.04, .037, .058], { ...two, k: .03, f: .07 });
  for (let i = -1; i < 2; i++) c.egg('p*', SNOW, [.102 + i * .025, .028, .312], [.015, .021, .02], { ...two, k: .01, f: .04 }).egg('q*', SNOW, [.11 + i * .024, .027, -.325], [.015, .02, .02], { ...two, k: .01, f: .04 });
  // the tail goes up and round, like a question mark
  c.rope('t1', SNOW, [[0, .7, -.45, .036], [0, .93, -.6, .042]], { k: .05, f: .6 }).rope('t2', SNOW, [[0, .93, -.6, .043], [0, 1.05, -.61, .048], [0, 1.12, -.55, .05]], { k: .05, f: .85 }).rope('t3', IVORY, [[0, 1.12, -.55, .05], [0, 1.15, -.45, .042], [0, 1.09, -.36, .026]], { k: .05, f: .8 });
  c.uv = (p, f) => [covered(p) && p[1] < .8 && p[1] > .4 && Math.abs(p[0]) < .2 && !(p[1] < .5 && Math.hypot(Math.abs(p[0]) - .1, p[2] - .222) < .065) ? 0 : f, clamp((p[1] - .9) * 4)];
  const cr = lin(IVORY), tan = lin(TAN), spot = (p, at, r) => 1 - step(r * .8, r * 1.1, Math.hypot(p[0] - at[0], (p[1] - at[1]) * .8, p[2] - at[2]) + (fbm(p[0] * 13, p[1] * 13, p[2] * 13) - .47) * .13);
  return [c, .0115, 7600, (k, p) => { const n = fbm(p[0] * 9, p[1] * 9, p[2] * 9), pale = k[0] > .7 && k[2] > .45; if (pale) { const top = step(1.08, 1.25, p[1]) * step(.6, .42, p[2]) * .75; k = mix(k, cr, Math.max(top, step(.5, .7, n) * .3)); k = mix(k, tan, Math.max(spot(p, [.15, .68, -.36], .13), spot(p, [.13, .45, -.38], .075) * .75) * .9); } return k.map(v => Math.min(1, v * (.97 + .08 * n))); }, .2];
};
const cut = body => { const c = body(); c.at0 = c.at.bind(c); return c; };
L.conyvest = () => {
  const c = cut(() => slim(slimBones(new Clay())).egg('chest', SNOW, [0, .57, .33], [.115, .165, .11], { k: .1 })), hole = p => Math.hypot((Math.abs(p[0]) - .1) * .9, p[2] - .225) - .064 + Math.max(0, p[1] - .5) * 1.4, ends = p => Math.max(VEST[0] - p[2], p[2] - VEST[1] - (p[1] - .6) * .22);
  c.at = p => Math.max(Math.abs(c.at0(p) - .024) - .0125, ends(p), -hole(p)); c.floor = false; c.uv = p => [Math.abs(Math.atan2(p[0], p[1] - .58)) / Math.PI, clamp((p[2] + .35) / .7)];
  return [c, .0125, 2600, (k, p) => { const e = Math.max(ends(p), -hole(p)); return e > -.02 ? lin(0xfff3df) : [1, 1, 1]; }, .1];
};
/** The red fleece vest: his own back, a little larger, hollow, and cut straight at both ends. */
L.vest = () => {
  const c = torso(skeleton(new Clay())); c.egg('chest', GINGER, [0, .55, .37], [.15, .19, .13], { k: .1 }).egg('chest', GINGER, [0, .46, .1], [.12, .1, .26], { k: .1 }); const body = c.at.bind(c);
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
