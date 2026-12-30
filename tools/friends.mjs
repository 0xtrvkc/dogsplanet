// Murphy, Penny and Sunny: three short-haired chihuahuas, sculpted from their photos. They share chihuahua(), and each says what is different: how round, which ears, which colours and which marks.
import { Clay, lin, fbm, clamp, step, mix } from './clay.mjs'; import { norm } from './solid.mjs';
const two = { two: 1 }, PAW = [0, -.5, .8], DOWN = (p, n) => [n[0] * .5, -1, -.1], PLUME = (p, n) => [n[0] * 1.3, .6 + n[1] * .4, n[2] * .7 - .3], BACK = (p, n) => [n[0] * .3, -.3, -1], CHEEK = (p, n) => [n[0], -.6, -.8], RIM = 0x120b0a;
const FACE = p => norm([p[0] * 1.2, (p[1] - .97) * 1.1 - .06, p[2] - .84]);
/** A soft patch with a ragged edge: 1 in the middle, 0 outside. */
const spot = (p, at, r, rag = .1) => 1 - step(r * .8, r * 1.1, Math.hypot(p[0] - at[0], p[1] - at[1], p[2] - at[2]) + (fbm(p[0] * 13, p[1] * 13, p[2] * 13) - .47) * rag);
/** His trunk alone, because Penny's shirt is cut from the same shape. w: how wide, deep: how far the tummy hangs. */
const trunk = (c, { w = 1, deep = 0, fur = .2, back, chest, belly = chest }) => { c.egg('chest', back, [0, .6, .2], [.178 * w, .2 * (w + 1) / 2, .225], { f: fur, comb: BACK }).egg('hips', back, [0, .605 - deep * .4, -.08], [.162 * w, .17 * (w + 1) / 2 + deep, .3], { k: .18, f: fur, comb: BACK }).egg('hips', back, [0, .61, -.33], [.158 * w, .175 * (w + 1) / 2, .175], { k: .14, f: fur * 1.15, comb: BACK }); c.egg('hips', belly, [0, .47 - deep, -.05], [.11 * w, .07, .28], { paint: .05 }); return c.egg('chest', chest, [0, .56, .33], [.138 * w, .175, .125], { k: .1, f: fur * 1.7, comb: DOWN }); };
const PENNY = { w: 1.44, deep: .045, fur: .24, back: 0x7c664d, chest: 0x94846f, belly: 0xaca094 };

export default ({ slimBones, ears, cut, VEST }) => {
  /** o: body for trunk(), head how wide the skull is, legs how thick, colours in col, ears, marks painted on the head, coat: recolours any point. */
  const chihuahua = o => {
    const c = slimBones(new Clay()), { body, head = 1, legs: L = 1, col: C, muzzle: M = 1, fur: [fn, fl, ft] = [.36, .12, .4], pate = .1 } = o; c.combed = true; c.care = { head: 5, jaw: 3, earL: 3, earR: 3 }; c.tone = .004; for (const b of c.bones) if (b[0].startsWith('ear')) b[2] = [o.ears.at[0] * Math.sign(b[2][0]), o.ears.at[1] + .005, o.ears.at[2] + .005];
    trunk(c, body); const N = (body.w || 1) * .4 + .6;
    c.rope('neck', C.neck, [[0, .72, .29, .158 * N], [0, .93, .44, .146 * N]], { k: .1, f: fn, comb: [0, -.7, -.6] }).egg('neck', C.bib, [0, .79, .41], [.158 * N, .16, .113], { k: .08, f: fn * 1.2, comb: DOWN });
    // head: a round apple, a sharp step down to a short muzzle
    c.egg('head', C.skull, [0, 1.07, .49], [.192 * head, .166, .17], { k: .05, f: pate, comb: FACE }).egg('head', C.cheek, [.112, .965, .49], [.092 * head, .095, .1], { ...two, k: .07, f: pate * 2.6, comb: CHEEK });
    c.rope('head', C.muzzle, [[0, .975, .58, .093 * M], [0, .962, .66, .069 * M], [0, .964, .71, .051 * M]], { k: .04, f: .05, comb: FACE }).egg('head', C.muzzle, [.035 * M, .947, .69], [.04 * M, .034 * M, .042], { ...two, k: .025, f: .04, comb: FACE });
    c.rope('jaw', C.chin, [[0, .905, .57, .061 * M], [0, .893, .645, .046 * M], [0, .892, .682, .033 * M]], { k: .02, f: .08, comb: FACE }).egg('head', 0x1c0f0e, [0, .912, .662], [.067 * M, .013, .08], { paint: .008 }).egg('head', 0x241512, [.062 * M, .926, .625], [.012, .009, .04], { ...two, paint: .008, turn: [.45, 0, 0] });
    o.marks(c); c.egg('head', RIM, [.09, 1.032, .645], [.046, .042, .05], { ...two, paint: .007 }); // dark rims
    ears(c, { yaw: .34, thick: .018, f: .1, ...o.ears });
    // slim legs, small paws
    c.rope('f*', C.thigh, [[.103, .56, .22, .086 * L], [.108, .43, .222, .058 * L]], { ...two, k: .06, f: fl * 1.6 }).rope('f*', C.leg, [[.108, .42, .222, .056 * L], [.108, .33, .22, .046 * L]], { ...two, k: .05, f: fl * 1.2 }).rope('g*', C.leg, [[.108, .33, .22, .045 * L], [.108, .2, .226, .04 * L], [.108, .1, .235, .037 * L]], { ...two, k: .03, f: fl }).egg('p*', C.toe, [.108, .042, .262], [.047, .041, .063], { ...two, k: .03, f: .06, comb: PAW });
    c.egg('h*', C.thigh, [.106 * N, .52, -.34], [.083 * L, .155, .124], { ...two, k: .07, f: fl * 2, comb: [0, -.9, -.4] }).rope('h*', C.thigh, [[.113, .44, -.32, .083 * L], [.117, .35, -.275, .053 * L]], { ...two, k: .05, f: fl * 1.6 }).rope('k*', C.leg, [[.117, .35, -.275, .051 * L], [.117, .2, -.425, .037 * L]], { ...two, k: .03, f: fl * 1.2 }).rope('a*', C.leg, [[.117, .2, -.43, .037 * L], [.117, .08, -.41, .034 * L]], { ...two, k: .025, f: fl }).egg('q*', C.toe, [.117, .04, -.375], [.045, .039, .061], { ...two, k: .03, f: .06, comb: PAW });
    for (let i = -1; i < 2; i++) c.egg('p*', C.tip || C.toe, [.108 + i * .027, .029, .313], [.016, .022, .021], { ...two, k: .01, f: .03, comb: PAW }).egg('q*', C.tip || C.toe, [.117 + i * .026, .028, -.324], [.016, .021, .021], { ...two, k: .01, f: .03, comb: PAW });
    const [a, b, d] = C.tails; c.rope('t1', a, [[0, .7, -.45, .038], [0, .93, -.6, .037]], { k: .05, f: ft, comb: PLUME }).rope('t2', b, [[0, .93, -.6, .037], [0, 1.05, -.61, .036], [0, 1.12, -.55, .035]], { k: .05, f: ft * 1.1, comb: PLUME }).rope('t3', d, [[0, 1.12, -.55, .035], [0, 1.15, -.45, .029], [0, 1.09, -.36, .016]], { k: .04, f: ft * 1.1, comb: (p, n) => [n[0], n[1] * .6 - .2, .8] });
    c.uv = (p, f) => [o.under?.(p) ? 0 : f, clamp((p[1] - .9) * 4)]; const [dark, light] = o.even || [.86, .2];
    return [c, .0115, 7600, (k, p) => { const n = fbm(p[0] * 9, p[1] * 9, p[2] * 9); k = o.coat(k, p, n) || k; return k.map(v => Math.min(1, v * (dark + light * n))); }, .2];
  };
  return {
    /** Murphy: blue merle. Silver-grey with black splashes and one big black patch behind the shoulder, two gold dots over the eyes, gold cheeks and legs, a white line on the forehead, a white chest, and very tall ears. */
    murphy: () => {
      const G = 0x7d7970, K = 0x1b191b, T = 0x94744e, W = 0xe6e0d6, ink = lin(K), pale = lin(0xa8a59a), tan = lin(T);
      return chihuahua({ body: { w: .98, fur: .22, back: G, chest: W, belly: 0xc4b49c }, head: 1, legs: .98, fur: [.34, .12, .5], col: { neck: G, bib: 0x989489, skull: G, cheek: 0x8c7c64, muzzle: 0xb7aea2, chin: 0xd6cdc0, thigh: G, leg: T, toe: 0xcfc4b2, tip: W, tails: [G, 0x55514f, G] },
        ears: { at: [.128, 1.15, .465], lean: .5, tall: .262, wide: .098, tip: .022, back: 0x6f6a66, edge: 0x2a2728, inside: 0xb58f84, fluff: 0xa89a88, f: .14 },
        marks: c => c.egg('head', 0xcfc8bd, [0, 1.13, .62], [.01, .07, .07], { paint: .012 }).egg('head', T, [.15, .965, .57], [.045, .055, .07], { ...two, paint: .03 }).egg('head', 0x3a3535, [.098, 1.0, .63], [.05, .026, .05], { ...two, paint: .016 }).egg('head', K, [.115, 1.078, .615], [.05, .016, .05], { ...two, paint: .012, turn: [0, 0, -.35] }).egg('head', 0xa98352, [.066, 1.108, .625], [.03, .024, .05], { ...two, paint: .012, turn: [0, 0, -.35] }).egg('head', 0xc9c0b4, [0, 1.0, .68], [.03, .03, .05], { paint: .02 }),
        coat: (k, p, n) => {
          const grey = Math.abs(k[0] - k[2]) < .05 && k[0] > .1 && k[0] < .34; if (!grey) return k; const m = fbm(p[0] * 11 + 4, p[1] * 11, p[2] * 11 + 9), h = p[1] > .98 && p[2] > .3;
          k = mix(k, pale, step(.42, .62, n) * .5); k = mix(k, ink, step(h ? .485 : .51, h ? .53 : .56, m) * .9);
          k = mix(k, ink, Math.max(spot(p, [-.16, .64, .06], .15), spot(p, [-.1, .76, .02], .12), spot(p, [.15, .7, -.02], .13), spot(p, [.15, .7, -.33], .07), h ? spot(p, [.05, 1.18, .6], .035, .05) : 0) * .94);
          return p[1] < .5 && p[2] < .3 ? mix(k, tan, step(.5, .42, p[1]) * .75) : k;
        } });
    },
    /** Penny: round, brown with dark tiger stripes, a face gone white with a dark peak on the forehead, amber eyes, big ears that stick out, white paws, and a pink shirt. */
    penny: () => {
      const B = 0x7c664d, S = 0x2c2622, W = 0xe7e0d6, stripe = lin(S), gold = lin(0x917554), ash = lin(0x8a7f74);
      return chihuahua({ body: PENNY, head: 1.03, legs: 1.1, muzzle: 1.06, fur: [.4, .13, .34], col: { neck: B, bib: 0x968a78, skull: B, cheek: 0xcfc2b0, muzzle: W, chin: W, thigh: B, leg: 0x97805f, toe: 0xd9cebf, tip: W, tails: [B, 0x86694a, B] },
        ears: { at: [.136, 1.14, .465], lean: .78, tall: .238, wide: .098, tip: .03, back: 0x716150, edge: 0x51443a, inside: 0x9a7470, fluff: 0xb09a80, f: .13 },
        marks: c => c.egg('head', W, [.088, 1.03, .63], [.07, .062, .06], { ...two, paint: .022 }).egg('head', W, [.07, 1.105, .6], [.045, .022, .06], { ...two, paint: .018, turn: [0, 0, -.35] }).egg('head', W, [.12, .95, .57], [.06, .05, .07], { ...two, paint: .03 }).egg('head', 0x5d4a38, [0, 1.14, .6], [.036, .062, .07], { paint: .024 }).egg('head', W, [0, 1.015, .66], [.045, .03, .05], { paint: .02 }).egg('head', 0x8b8078, [0, .935, .72], [.05, .022, .026], { paint: .016 }),
        under: p => p[2] > VEST[0] + .012 && p[2] < VEST[1] + (p[1] - .6) * .22 - .012 && p[1] < .85 && p[1] > .3 && Math.abs(p[0]) < .27 && !(p[1] < .5 && Math.hypot(Math.abs(p[0]) - .11, p[2] - .222) < .075), even: [.84, .24],
        coat: (k, p, n) => {
          const brown = k[0] > k[2] * 2.2 && k[0] < .45; if (!brown) return p[2] < .5 && p[1] < .95 && p[1] > .6 ? mix(k, stripe, step(.52, .6, fbm(p[0] * 10, p[1] * 10, p[2] * 10)) * .5) : k; const top = p[1] > .98 && p[2] > .3, wob = fbm(p[0] * 7 + 2, p[1] * 7, p[2] * 7 + 5);
          k = mix(k, gold, step(.42, .64, n) * .5); const s = top ? Math.sin(p[0] * 60 + wob * 14) : Math.sin(p[2] * 46 + p[1] * 13 + wob * 17); k = mix(k, stripe, step(.25, .85, s) * step(.34, .5, wob) * (p[1] < .4 ? .45 : top ? .5 : .86)); return p[1] < .47 && p[1] > .3 && Math.abs(p[2]) < .3 ? mix(k, ash, .5) : k;
        } });
    },
    /** Penny's pink shirt, cut from her own trunk, a little larger and hollow. */
    pennyshirt: () => {
      const c = cut(() => trunk(slimBones(new Clay()), PENNY)), hole = p => Math.hypot((Math.abs(p[0]) - .11) * .9, p[2] - .225) - .078 + Math.max(0, p[1] - .5) * 1.3, ends = p => Math.max(VEST[0] - p[2], p[2] - VEST[1] - (p[1] - .6) * .22);
      c.at = p => Math.max(Math.abs(c.at0(p) - .024) - .0125, ends(p), -hole(p)); c.floor = false; c.uv = p => [Math.abs(Math.atan2(p[0], p[1] - .58)) / Math.PI, clamp((p[2] + .35) / .7)];
      return [c, .0125, 2600, (k, p) => Math.max(ends(p), -hole(p)) > -.02 ? lin(0xffa08c) : [1, 1, 1], .1];
    },
    /** Sunny: the colour of a biscuit from nose to tail, smooth and slim, with a cream chest, white over the eyes, a grey-brown muzzle, a brown nose, and ears that are pink inside. */
    sunny: () => {
      const F = 0xb99b74, C = 0xe6dac6, D = 0xa2835f, cream = lin(C), deep = lin(D);
      return chihuahua({ body: { w: 1, fur: .15, back: F, chest: C, belly: 0xdac8ac }, head: 1, legs: .96, muzzle: .98, fur: [.24, .08, .26], pate: .07, col: { neck: F, bib: 0xdac6a8, skull: F, cheek: 0xc8ad88, muzzle: 0xc3a78c, chin: 0xe8ddd0, thigh: F, leg: F, toe: 0xd6c2a2, tip: 0xeee6da, tails: [F, D, 0xc9ab82] },
        ears: { at: [.126, 1.15, .465], lean: .46, tall: .238, wide: .088, tip: .02, back: 0xa88a66, edge: 0x89694c, inside: 0xd48f8e, fluff: 0xd3b796, f: .08 },
        marks: c => c.egg('head', 0xe6dccd, [.078, 1.09, .625], [.036, .016, .05], { ...two, paint: .015, turn: [0, 0, -.35] }).egg('head', 0xe0d3c2, [0, 1.01, .665], [.034, .026, .05], { paint: .02 }).egg('head', 0xd9c3a6, [.098, .99, .625], [.05, .03, .05], { ...two, paint: .022 }).egg('head', 0x8d6d5f, [0, .932, .715], [.054, .024, .03], { paint: .02 }),
        coat: (k, p, n) => p[1] > .66 && p[2] < .34 && k[0] < .6 ? mix(k, deep, step(.64, .8, p[1]) * step(.4, .64, n) * .45) : p[1] < .5 && Math.abs(p[2]) < .3 && Math.abs(p[0]) < .1 ? mix(k, cream, .5) : k });
    },
  };
};
