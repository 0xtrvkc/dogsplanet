// The dogs: Choky, Cony, Brown, Esper, Tco, Jinny, Jasmine, Murphy, Penny and Sunny, and the ten dogs of Gluta Story, sculpted from their photos, with real fur in thin layers, their fleece vests, and how they move.
import * as THREE from 'three';
import { Builder, bodyMat, charMat, canvasTex, world, flameT, PHONE } from './builder.js';
import { unpack, inflate } from './unpack.js';
import { joined, hung } from './fuse.js';
import { wear as SEASON } from './worlds/wear.js';
import chokyBin from './pack/choky.bin';
import vestBin from './pack/vest.bin';
import conyBin from './pack/cony.bin';
import conyVestBin from './pack/conyvest.bin';
import brownBin from './pack/brown.bin';
import esperBin from './pack/esper.bin';
import tcoBin from './pack/tco.bin';
import tcoScarfBin from './pack/tcoscarf.bin';
import jinnyBin from './pack/jinny.bin';
import jasmineBin from './pack/jasmine.bin';
import murphyBin from './pack/murphy.bin';
import pennyBin from './pack/penny.bin';
import pennyShirtBin from './pack/pennyshirt.bin';
import sunnyBin from './pack/sunny.bin';

const P = Math.PI;
/** Each dog's body, and what he wears. They stay packed until somebody chooses him, so any number of dogs costs nothing at the start. */
const BODIES = { choky: [chokyBin, vestBin], cony: [conyBin, conyVestBin], brown: [brownBin], esper: [esperBin], tco: [tcoBin, tcoScarfBin], jinny: [jinnyBin], jasmine: [jasmineBin], murphy: [murphyBin], penny: [pennyBin, pennyShirtBin], sunny: [sunnyBin] }, loaded = {};
/** The bodies of the other section are not even part of the program. On the website they are files of their own (build.mjs lists them in DOGS_AT); in the single page they stand at its end as text. */
async function fromAfar(id) { const at = window.DOGS_AT?.[id]; if (!at) return document.getElementById('body-' + id).textContent; const r = await fetch(at); if (!r.ok) throw new Error('no dog: ' + r.status); return new Uint8Array(await r.arrayBuffer()); }
/** Unpacks a dog. Has to be done before makeDog. */
export function loadDog(id) {
  return loaded[id] ||= Promise.all((BODIES[id] || [fromAfar(id)]).map(async b => unpack(await inflate(await b)))).then(([body, coat]) => { const d = DOGS[id]; d.geo = body.mesh[id]; d.sk = body.sk[id]; d.vest = coat && Object.values(coat.mesh)[0]; }).catch(e => { delete loaded[id]; throw e; });
}
/** Gives back everything a dog takes up in memory. He can be loaded again. */
export function freeDog(h) {
  const { dog } = h, s = shared[dog.id]; h.root.removeFromParent(); h.root.traverse(o => { if (o.geometry && o.geometry !== BALL && !o.geometry.userData.alike) o.geometry.dispose(); if (o.isSkinnedMesh) o.skeleton.dispose(); }); for (const m of [s.skin, s.hair, ...h.irises.map(e => e.material)]) m.dispose(); delete shared[dog.id]; delete loaded[dog.id]; dog.geo = dog.sk = dog.vest = null;
}
/** What makes each dog himself. photo: where his face is in his sitting picture (src/story/sit-*.webp), from 0 to 1, and how much to enlarge it. col: where his collar sits in the pose he was sculpted in, and coln the way his neck runs. up: how far hats and antlers move to fit his head. face: how far things in his mouth move. nose: the height and depth of its tip. eyes: where they sit, how round, how far they turn outwards, and the sizes eyeMat needs. fine: how thin his hair is. soft: how much its colour varies. smile: how wide he opens it. short: a short nose, like Cony's. snout: the colour of the nose, and whisk colours the whiskers. at: how far the nose, tongue and teeth move for a longer head, noseSize how large it is, and lick the line of his tongue (height, depth) and its width. loose: how far his collar stands off for thick hair. hang: his ears hang. strap: a flat collar with a steel ring and a loose end instead of a bell. thick: nothing further than this from the collar is neck. mid: the height he turns over at. tail: from where on hair counts as tail and grows longest. pose: what is different in one pose, added to it. pack: which section of the menu he is in, if not the first. */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const DOGS = {
  choky: { id: 'choky', name: 'Choky', photo: [.48, .3, 2.5], size: 1.3, col: V3(0, .83, .405), coln: V3(0, .86, .5).normalize(), collar: 0xf0541c, cloth: ['#c3141d', 'giraffe'], up: [0, 0, 0], face: [0, 0, 0], nose: [.988, .9], eyes: { at: [.0865, 1.04, .682], r: [.0385, .036, .0345], out: .42, tilt: .1, iris: .84, pupil: .44, lid: [.54, .6], brown: 0x6b3a1a }, smile: 1, side: 0, voice: 1, fine: 150, soft: 1 },
  cony: { id: 'cony', name: 'Cony', photo: [.51, .36, 2.5], size: 1.16, col: V3(0, .835, .378), coln: V3(0, .86, .5).normalize(), collar: 0xd01f2c, cloth: ['#14764a', 'pig'], up: [-.02, .045, -.045], face: [0, .028, -.115], nose: [.986, .765], short: 1, eyes: { at: [.09, 1.032, .609], r: [.0475, .0465, .0445], out: .4, tilt: .04, iris: .92, pupil: .5, lid: [.7, .74], brown: 0x5a2d16 }, smile: .5, side: .5, rides: true, voice: 1.42, fine: 175, soft: .6 },
  brown: { id: 'brown', name: 'Brown', photo: [.49, .37, 2.5], size: 1.2, col: V3(0, .82, .37), coln: V3(0, .86, .5).normalize(), collar: 0x1c7a4a, up: [-.02, .04, -.045], face: [0, .028, -.115], short: 1, snout: 0x120c0c, whisk: 0x2a1c18, nose: [.986, .765], eyes: { at: [.0865, 1.034, .612], r: [.0435, .0425, .041], out: .4, tilt: .04, iris: .9, pupil: .46, lid: [.76, .74], brown: 0x6a3518 }, smile: .55, side: 0, rides: true, loose: .037, voice: 1.22, fine: 160, soft: .72 },
  esper: { id: 'esper', name: 'Esper', photo: [.43, .31, 2.5], size: 1.36, col: V3(0, .635, .485), coln: V3(0, .74, .67).normalize(), collar: 0xc8202c, up: [-.03, -.226, .115], face: [0, -.2, .2], at: [0, -.2, .2], nose: [.788, 1.082], eyes: { at: [.08, .846, .801], r: [.0325, .031, .029], out: .62, tilt: .12, iris: .9, pupil: .5, lid: [.58, .62], brown: 0x5a3018 }, smile: 1.2, side: 0, rides: true, hang: 1, noseSize: .8, lick: [[[.878, .59], [.878, .66], [.888, .73], [.892, .782], [.877, .816], [.845, .829], [.816, .83], [.798, .826]], .033], whisk: 0x9a7a58, thick: .19, mid: .43, tail: [-.6, .3], pose: { sit: { _: [0, .1, 0, .14], t1: [.75, 0, 0], t2: [.35, 0, 0] }, ride: { _: [0, .1, 0, .14], t1: [.75, 0, 0], t2: [.35, 0, 0] }, slide: { _: [0, .165] }, belly: { _: [0, .165] }, crawl: { _: [0, .15] } }, voice: 1.1, fine: 165, soft: .3 },
  tco: { id: 'tco', name: 'Tco', photo: [.49, .36, 2.5], size: 1.2, col: V3(0, .82, .37), coln: V3(0, .86, .5).normalize(), collar: 0x1f9a3c, cloth: ['#fbf7ee', 'season'], up: [-.02, .04, -.045], face: [0, .028, -.115], short: 1, snout: 0x120c0c, whisk: 0x2a1c18, nose: [.986, .765], eyes: { at: [.0875, 1.034, .612], r: [.045, .044, .042], out: .4, tilt: .04, iris: .92, pupil: .5, lid: [.74, .74], brown: 0x4e2814 }, smile: .8, side: 0, rides: true, loose: .03, tail: [-.44, .6], voice: 1.16, fine: 165, soft: .7 },
  jinny: { id: 'jinny', name: 'Jinny', photo: [.49, .33, 2.5], size: 1.36, col: V3(0, .665, .435), coln: V3(0, .74, .67).normalize(), collar: 0xb3262e, strap: 1, up: [-.03, -.17, .055], face: [0, -.15, .09], at: [0, -.15, .09], snout: 0x4a2c2c, nose: [.838, .972], eyes: { at: [.086, .887, .752], r: [.0345, .0315, .031], out: .48, tilt: .1, iris: .88, pupil: .46, lid: [.56, .6], brown: 0x5e3418 }, smile: 1.35, side: 0, rides: true, whisk: 0xf2e8d8, thick: .23, mid: .43, tail: [-.52, .4], pose: { sit: { _: [0, .1, 0, .14], t1: [.6, 0, 0], t2: [.3, 0, 0] }, ride: { _: [0, .1, 0, .14], t1: [.6, 0, 0], t2: [.3, 0, 0] }, slide: { _: [0, .165] }, belly: { _: [0, .165] }, crawl: { _: [0, .15] } }, voice: 1.05, fine: 195, soft: .26 },
  jasmine: { id: 'jasmine', name: 'Jasmine', photo: [.49, .3, 2.4], size: 1.4, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0xa81f2e, strap: 1, up: [-.02, .005, -.005], face: [0, 0, .045], at: [0, 0, .045], snout: 0x0e0a0a, nose: [.988, .945], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: .42, tilt: .12, iris: .86, pupil: .44, lid: [.56, .6], brown: 0x6e3f1c }, smile: 1.25, side: 0, rides: true, tail: [-.52, .6], whisk: 0x1c1412, voice: .88, fine: 170, soft: .6 },
  murphy: { id: 'murphy', name: 'Murphy', photo: [.5, .36, 2.5], size: 1.18, col: V3(0, .835, .378), coln: V3(0, .86, .5).normalize(), collar: 0xc8283a, strap: 1, up: [-.02, .04, -.045], face: [0, .028, -.115], short: 1, snout: 0x141012, whisk: 0x1c1618, nose: [.986, .765], eyes: { at: [.09, 1.032, .609], r: [.047, .046, .044], out: .4, tilt: .04, iris: .92, pupil: .56, lid: [.74, .74], brown: 0x2e2430 }, smile: .85, side: 0, rides: true, voice: 1.3, fine: 180, soft: .7 },
  penny: { id: 'penny', name: 'Penny', photo: [.5, .38, 2.5], size: 1.18, col: V3(0, .835, .378), coln: V3(0, .86, .5).normalize(), collar: 0xe8508c, strap: 1, cloth: ['#e02a7c', 'plain'], up: [-.02, .04, -.045], face: [0, .028, -.115], short: 1, snout: 0x120d0d, whisk: 0xf0e8e0, nose: [.986, .765], eyes: { at: [.09, 1.032, .609], r: [.044, .042, .041], out: .4, tilt: .04, iris: .92, pupil: .4, lid: [.72, .72], brown: 0x7a3c18 }, smile: 1, side: 0, rides: true, loose: .02, voice: 1.12, fine: 170, soft: .6 },
  sunny: { id: 'sunny', name: 'Sunny', photo: [.5, .36, 2.5], size: 1.14, col: V3(0, .835, .378), coln: V3(0, .86, .5).normalize(), collar: 0x2f8f9a, strap: 1, up: [-.02, .04, -.045], face: [0, .028, -.115], short: 1, snout: 0x5a3a34, whisk: 0xf4eadc, nose: [.986, .765], eyes: { at: [.09, 1.032, .609], r: [.0455, .0445, .043], out: .4, tilt: .04, iris: .92, pupil: .56, lid: [.74, .74], brown: 0x2c1a14 }, smile: .6, side: 0, rides: true, voice: 1.38, fine: 195, soft: .3 },
  // the dogs of Gluta Story: they have a section of their own on the menu
  gluta: { id: 'gluta', name: 'Gluta', pack: 'gluta', photo: [.49, .3, 2.4], size: 1.38, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0x6e4326, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.045], at: [0, 0, 0.045], snout: 0x140e0e, nose: [.988, 0.945], eyes: { at: [.0855, 1.041, .69], r: [.0385, .021, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.36, .5], brown: 0x3a2012 }, smile: 1.5, side: 0, rides: true, tail: [-.5, .66], whisk: 0xf2e8da, voice: 0.95, fine: 175, soft: 0.3 },
  gollum: { id: 'gollum', name: 'Gollum', pack: 'gluta', photo: [.49, .3, 2.4], size: 1.38, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0xc2362c, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.045], at: [0, 0, 0.045], snout: 0x8d5f58, nose: [.988, 0.945], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.36, .6], brown: 0x5a3018 }, smile: 0.55, side: 0, rides: true, tail: [-.5, .66], whisk: 0xe8dccc, voice: 0.84, fine: 180, soft: 0.36 },
  jumbo: { id: 'jumbo', name: 'Jumbo', pack: 'gluta', photo: [.49, .31, 2.4], size: 1.5, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0x2f5f9a, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.05], at: [0, 0, 0.05], snout: 0x2a1a18, nose: [.988, 0.95], eyes: { at: [.084, 1.043, .694], r: [.038, .034, .03], out: 0.36, tilt: 0.1, iris: 0.88, pupil: 0.5, lid: [.4, .56], brown: 0x643618 }, smile: 1, side: 0, rides: true, tail: [-.52, .6], whisk: 0xf0e6da, voice: 0.76, fine: 150, soft: 0.7, hang: 1, loose: .03 },
  nuan: { id: 'nuan', name: 'Nuan', pack: 'gluta', photo: [.49, .3, 2.4], size: 1.3, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0x2fa7a0, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.045], at: [0, 0, 0.045], snout: 0x5a3a38, nose: [.988, 0.945], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.5, .56], brown: 0x2c1810 }, smile: 0.8, side: 0, rides: true, tail: [-.5, .66], whisk: 0xf4eadb, voice: 1.12, fine: 195, soft: 0.22, pose: { run: { neck: [-.07, 0, 0], head: [-.05, 0, 0] }, sit: { neck: [-.06, 0, 0], head: [-.05, 0, 0] } } },
  lukchin: { id: 'lukchin', name: 'Lukchin', pack: 'gluta', photo: [.5, .385, 2.9], size: 1.14, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0xc8283a, strap: 1, up: [-.02, .005, -.005], face: [0, 0, -0.01], at: [0, 0, -0.01], snout: 0x120e10, nose: [.988, 0.89], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.5, .6], brown: 0x2e1a12 }, smile: 0.9, side: 0, rides: true, tail: [-.5, .66], whisk: 0xf2eee8, voice: 1.2, fine: 140, soft: 0.6, hang: 1, loose: .037 },
  garden: { id: 'garden', name: 'Garden', pack: 'gluta', photo: [.49, .31, 2.4], size: 1.34, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0x2a66a8, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.05], at: [0, 0, 0.05], snout: 0x4a302c, nose: [.988, 0.95], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.56, .62], brown: 0x5a3418 }, smile: 1.2, side: 0, rides: true, tail: [-.52, .6], whisk: 0xe8d8c0, voice: 1.02, fine: 155, soft: 0.62, loose: .024, pose: { run: { chest: [.05, 0, 0], neck: [-.06, 0, 0] } } },
  sanim: { id: 'sanim', name: 'Sanim', pack: 'gluta', photo: [.49, .3, 2.4], size: 1.34, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0xe8a020, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.045], at: [0, 0, 0.045], snout: 0x120c0b, nose: [.988, 0.945], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.5, .56], brown: 0x6a3a18 }, smile: 1.45, side: 0, rides: true, tail: [-.5, .66], whisk: 0x2a1a14, voice: 1.05, fine: 185, soft: 0.4 },
  merle: { id: 'merle', name: 'Merle', pack: 'gluta', photo: [.49, .3, 2.4], size: 1.4, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0x35506e, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.05], at: [0, 0, 0.05], snout: 0x0e0b0c, nose: [.988, 0.95], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.54, .6], brown: 0x7a4a20 }, smile: 1.2, side: 0, rides: true, tail: [-.52, .6], whisk: 0x1c1618, voice: 0.93, fine: 165, soft: 0.62, loose: .02 },
  beta: { id: 'beta', name: 'Beta', pack: 'gluta', photo: [.49, .31, 2.4], size: 1.44, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0x3f7fc0, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.045], at: [0, 0, 0.045], snout: 0x241816, nose: [.988, 0.945], eyes: { at: [.0855, 1.041, .69], r: [.0385, .0195, .033], out: 0.42, tilt: 0.2, iris: 0.88, pupil: 0.5, lid: [.4, .5], brown: 0x4a2814 }, smile: 1.5, side: 0, rides: true, tail: [-.52, .6], whisk: 0xe6cfa8, voice: 0.9, fine: 155, soft: 0.55, hang: 1, loose: .028 },
  nomklong: { id: 'nomklong', name: 'Nom Klong', pack: 'gluta', photo: [.49, .3, 2.4], size: 1.36, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(), collar: 0x2f6fd0, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0.05], at: [0, 0, 0.05], snout: 0x100c0c, nose: [.988, 0.95], eyes: { at: [.0855, 1.041, .69], r: [.0375, .035, .034], out: 0.42, tilt: 0.12, iris: 0.88, pupil: 0.5, lid: [.6, .62], brown: 0x7a4a24 }, smile: 1.1, side: 0, rides: true, tail: [-.5, .66], whisk: 0xeee8e0, voice: 0.97, fine: 185, soft: 0.36 }
};
/** The sections of the menu, in order, with the dogs in each. */
export const PACKS = Object.values(DOGS).reduce((m, d) => { (m[d.pack || 'choky'] ||= []).push(d.id); return m; }, {});

// ---------- fur ----------
/** A small block of noise, looked up once instead of worked out many times for every dot of every layer of hair. */
const NOISE = 32, fuzz = (() => { const d = new Uint8Array(NOISE ** 3 * 2); let s = 9; for (let i = 0; i < d.length; i++) d[i] = (s = s * 16807 % 2147483647) >> 7; const t = new THREE.Data3DTexture(d, NOISE, NOISE, NOISE); t.format = THREE.RGFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true; return { value: t }; })();
/** shells: how many layers of hair float over the skin; 0 is the skin itself. */
function furMat(shells, dog) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, alphaToCoverage: shells > 0, ...(shells ? { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor } : {}) }); m.defines = { ...m.defines, ...(shells ? { SHELL: 1 } : {}) };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uShells: dog.shells, uFuzz: fuzz, uT: flameT, uWind: dog.wind, uLamp: world.uLamp, uRimC: world.uRimC, uFine: { value: dog.fine }, uSoft: { value: dog.soft }, uTail: { value: new THREE.Vector2(...(dog.tail || [-.44, .62])) }, uCol: { value: dog.col }, uColN: { value: dog.coln } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      uniform float uShells, uT, uWind; uniform vec2 uTail; uniform vec3 uCol, uColN; attribute vec4 comb; varying float vSh, vLen; varying vec3 vRest, vWN, vComb;`)
      .replace('#include <begin_vertex>', `
      vec3 nn = normalize(normal); float tail = smoothstep(uTail.x, uTail.x - .1, position.z) * smoothstep(uTail.y, uTail.y + .18, position.y); if (position.z < 0.) tail = max(tail, smoothstep(.92, 1., position.y));
      float band = position.z > .1 && position.y > .55 ? smoothstep(.02, .075, abs(dot(position - uCol, uColN))) : 1.; vLen = uv.x * band; vRest = position; vComb = comb.xyz; vSh = 0.; vec3 transformed = position;
      #ifdef SHELL
        vSh = (float(gl_InstanceID) + 1.) / uShells;
        vec3 dir = normalize(nn + comb.xyz * (.35 + 1.15 * vSh)); dir.x += sin(uT * 7. + position.z * 9. + position.y * 7.) * .1 * vSh * uWind; dir.z -= uWind * .25 * vSh;
        transformed += dir * vLen * vSh * (.088 + tail * .062);
      #endif`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>
      vWN = inverseTransformDirection(transformedNormal, viewMatrix);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform vec3 uLamp, uRimC; uniform float uFine, uSoft; uniform mediump sampler3D uFuzz; varying float vSh, vLen; varying vec3 vRest, vWN, vComb;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float clump = texture(uFuzz, vRest * .8).g;
      #ifdef SHELL
        if (vLen < .02 || vSh > .1 + 1.02 * (.72 + .5 * clump)) discard; // no hair reaches this far, so stop before the costly part
      #endif
      // noise smeared along the way the hair lies looks like combed hair
      vec3 q = vRest * uFine / 32., d = vComb * (1.25 / 32.); float strand = ${PHONE ? '(texture(uFuzz, q - d * 1.2).r + texture(uFuzz, q).r + texture(uFuzz, q + d * 1.2).r) / 3.' : '(texture(uFuzz, q - d * 1.5).r + texture(uFuzz, q - d * .5).r + texture(uFuzz, q + d * .5).r + texture(uFuzz, q + d * 1.5).r) * .25'}, w = length(fwidth(q)) * 32.;
      strand = clamp((strand - .5) * 3.4 + .5, 0., 1.);
      #ifdef SHELL
        float tall = (.3 + .8 * strand) * (.72 + .5 * clump); diffuseColor.a = mix(clamp((tall - vSh) / max(fwidth(strand) * .9, .1) + .5, 0., 1.), clamp(1.15 - vSh * 1.2, 0., 1.), smoothstep(1., 2.6, w)); if (diffuseColor.a < .12) discard;
      #endif
      strand = mix(strand, .5, smoothstep(1., 2.6, w));
      diffuseColor.rgb *= mix(mix(.92, .7, uSoft), 1.08, smoothstep(0., .7, vLen < .02 ? .7 : vSh)) * mix(1., .74 + .5 * strand, mix(.45, 1., uSoft)) * mix(1., .84 + .32 * clump, uSoft);`)
      .replace('#include <aomap_fragment>', `{ float ao = vColor.a; ao = mix(ao, 1., vSh * .5); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao * .35; reflectedLight.directSpecular *= ao * .5; reflectedLight.directDiffuse *= .4 + .6 * ao;
        vec3 N2 = normalize(vWN), V2 = normalize(vViewPosition);
        #if NUM_DIR_LIGHTS > 0
          float nl = dot(normal, directionalLights[0].direction); reflectedLight.directDiffuse += material.diffuseColor * directionalLights[0].color * .14 * smoothstep(-.7, .1, nl) * smoothstep(.7, .0, nl) * ao; // light passes through loose hair
        #endif
        float rk = pow(1. - clamp(dot(normal, V2), 0., 1.), 2.2); totalEmissiveRadiance += material.diffuseColor * (uLamp * .2 * (.4 + .6 * max(0., N2.y)) + .14) * ao + (material.diffuseColor * .8 + .1) * uRimC * rk * (.45 + .55 * N2.y) * (.25 + .75 * vSh) * ao * .9; }`)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n#ifndef SHELL\ngl_FragColor.a = 1.;\n#endif');
  };
  m.customProgramCacheKey = () => 'fur' + (shells ? 1 : 0); return m;
}
export function skeleton(list, root) { const bone = {}, at = {}; const bones = list.map(([n, par, h]) => { const b = new THREE.Bone(); b.name = n; bone[n] = b; at[n] = h; const p = par ? at[par] : [0, 0, 0]; b.position.set(h[0] - p[0], h[1] - p[1], h[2] - p[2]); (par ? bone[par] : root).add(b); return b; }); root.updateMatrixWorld(true); return { bone, at, sk: new THREE.Skeleton(bones) }; }
export function skinned(g, m, sk, root, shadow = true) { const o = new THREE.SkinnedMesh(g, m); o.bind(sk, new THREE.Matrix4()); o.frustumCulled = false; o.castShadow = shadow; o.receiveShadow = true; root.add(o); return o; }

// ---------- the vest: red fleece with yellow giraffes, little trees and stars ----------
function vestCloth([ground, beast]) {
  return canvasTex(1024, 1024, (c, W, H) => {
    c.fillStyle = ground; c.fillRect(0, 0, W, H); const R = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    const nap = document.createElement('canvas'), full = c; nap.width = W / 2; nap.height = H / 2; c = nap.getContext('2d'); for (let i = 0; i < 6500; i++) { const x = R() * W / 2, y = R() * H / 2, a = R() * 6.28, l = 3 + R() * 7; c.strokeStyle = R() < .5 ? (beast === 'pig' ? 'rgba(120,255,170,.12)' : 'rgba(255,90,80,.13)') : beast === 'pig' ? 'rgba(0,40,20,.18)' : 'rgba(80,0,8,.16)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 1) * l, y + Math.sin(a + 1) * l); c.stroke(); } c = full; for (const x of [0, W / 2]) for (const y of [0, H / 2]) c.drawImage(nap, x, y); for (let i = 0; i < 19500 * 6; i++) R(); // the same bit of fleece four times: a quarter of the time to draw
    const giraffe = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s * f, s); c.fillStyle = c.strokeStyle = '#ffc62e'; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.ellipse(0, 0, 25, 14, -.12, 0, 7); c.fill(); c.lineWidth = 8; for (const k of [-17, -8, 11, 19]) { c.beginPath(); c.moveTo(k, 6); c.lineTo(k + (k < 0 ? -2 : 2), 40); c.stroke(); } c.lineWidth = 12; c.beginPath(); c.moveTo(18, -5); c.lineTo(34, -48); c.stroke(); c.lineWidth = 11; c.beginPath(); c.moveTo(34, -50); c.lineTo(48, -45); c.stroke(); c.lineWidth = 3.5; for (const k of [30, 37]) { c.beginPath(); c.moveTo(k, -54); c.lineTo(k - 1, -65); c.stroke(); } c.beginPath(); c.moveTo(-24, -3); c.quadraticCurveTo(-36, 4, -33, 18); c.stroke(); c.fillStyle = '#b8661a'; for (const [a, b, r] of [[-12, -3, 5], [1, 4, 5.5], [12, -4, 5], [-3, -8, 4], [24, -20, 4], [29, -34, 3.6]]) { c.beginPath(); c.ellipse(a, b, r, r * .8, .4, 0, 7); c.fill(); } c.fillStyle = '#3a1408'; c.beginPath(); c.arc(41, -50, 2.4, 0, 7); c.fill(); c.restore(); };
    const pig = (x, y, s, f) => { c.save(); c.translate(x, y - 6); c.scale(s * f, s); const el = (a, b, r, q, t = 0) => { c.beginPath(); c.ellipse(a, b, r, q, t, 0, 7); c.fill(); }; c.fillStyle = '#f08aa6'; for (const k of [-18, -8, 10, 19]) { c.beginPath(); c.roundRect(k - 5, 10, 10, 22, 4); c.fill(); } c.lineCap = 'round'; c.strokeStyle = '#f08aa6'; c.lineWidth = 4; c.beginPath(); c.arc(-36, -4, 6, .5, 5.6); c.stroke(); c.fillStyle = '#ffb3c4'; el(0, 0, 31, 21); el(27, -9, 17, 16); c.fillStyle = '#f08aa6'; el(18, -25, 6, 10, -.5); el(33, -25, 6, 10, .4); el(40, -6, 7, 8.500); c.fillStyle = '#8a2c48'; el(39, -7, 1.6, 2.6); el(43, -7, 1.6, 2.6); el(27, -13, 2.6, 3); c.restore(); };
    const tree = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = beast === 'pig' ? '#8fd66a' : '#3f9a45'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, -34 + i * 14); c.lineTo(12 + i * 4, -10 + i * 14); c.lineTo(-12 - i * 4, -10 + i * 14); c.fill(); } c.fillStyle = '#8a4a1c'; c.fillRect(-3, 18, 6, 9); c.fillStyle = '#ffe07a'; c.beginPath(); c.arc(0, -35, 4.5, 0, 7); c.fill(); c.restore(); };
    const star = (x, y, r) => { c.fillStyle = '#fff1cf'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .6283 - 1.57, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); };
    if (beast === 'season') return SEASON.bandana(c); if (beast === 'plain') return;
    // across: half way round his body. up: along his back. Giraffes stand with their feet towards his belly.
    c.translate(W / 2, H / 2); c.rotate(-P / 2); c.translate(-W / 2, -H / 2);
    for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const x = 60 + i * 178 + (r % 2) * 89, y = 110 + r * 205; (i + r) % 3 === 2 ? tree(x, y, 2.1) : (beast === 'pig' ? pig : giraffe)(x, y, 1.45, (i + r) % 2 ? 1 : -1); star(x + 88, y - 62, 13); star(x + 62, y + 66, 8); }
  });
}
/** What every dog wears alike, such as the hat, is built once. The others get the same shape. */
const alike = {}, same = (name, make) => { if (!name) return make(); const m = alike[name] ||= make(); m.traverse(o => { if (o.geometry) o.geometry.userData.alike = true; }); return m.clone(); };
const shared = {}; let LAYERS = PHONE ? 7 : 14;
/** Fewer layers of hair for everybody, those who are here and those who come later: for a computer that can't keep up. */
export function thinner(n) { LAYERS = n; for (const id in shared) { const d = shared[id]; if (d.fur && d.fur.instanceCount > n) { d.fur.instanceCount = n; DOGS[id].shells.value = n; } } }
function parts(dog) {
  if (shared[dog.id]) return shared[dog.id]; const n = LAYERS; dog.wind = { value: 0 }; dog.shells = { value: n }; const g = dog.geo, fur = new THREE.InstancedBufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) fur.setAttribute(k, a); fur.setIndex(g.index); fur.instanceCount = n; fur.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .7, 0), 1.2);
  return shared[dog.id] = { g, fur, skin: furMat(0, dog), hair: furMat(n, dog), cloth: dog.vest && (dog.woven ||= bodyMat('crowd', { map: vestCloth(dog.cloth), roughness: .95, side: 2 }, { grain: 'cloth', times: [5, 4], bump: .7, rim: .6 })) };
}
/** The outline of his neck where a collar goes round it, a little outside the skin. */
function around({ geo, col: at, coln: n, thick = .34 }, out, count = 28) {
  const pos = geo.attributes.position, v = new THREE.Vector3(), ux = new THREE.Vector3(1, 0, 0), uy = new THREE.Vector3().crossVectors(n, ux), r = new Float32Array(count); for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).sub(at); if (Math.abs(v.dot(n)) > .03 || v.length() > thick) continue; const x = v.dot(ux), y = v.dot(uy), k = Math.floor((Math.atan2(y, x) / (2 * P) + 1) * count) % count; r[k] = Math.max(r[k], Math.hypot(x, y)); }
  for (let i = 0; i < count; i++) if (!r[i]) r[i] = r[(i + count - 1) % count] || .17; const s = r.map((_, i) => (r[(i + count - 1) % count] + r[i] * 2 + r[(i + 1) % count]) / 4 + out); return [...s].map((q, i) => { const a = (i + .5) / count * 2 * P; return new THREE.Vector3().copy(at).addScaledVector(ux, Math.cos(a) * q).addScaledVector(uy, Math.sin(a) * q); });
}
const loop = (b, c, pts, r, o) => b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 56, r, 8, true), c, undefined, undefined, 1, o);
const LICK = [[[.88, .66], [.896, .735], [.893, .79], [.872, .828], [.838, .845], [.802, .846]], .036]; // for a dog without one of his own
/** A tongue: a thin, soft leaf along pts ([y, z]) with a groove down the middle and a round tip. */
function lick(pts, wide, thick = .011, N = 18, M = 16) {
  const cu = new THREE.CatmullRomCurve3(pts.map(([y, z]) => new THREE.Vector3(0, y, z))), g = new THREE.PlaneGeometry(1, 1, M, N), p = g.attributes.position; for (let i = 0; i <= N; i++) { const t = i / N, q = cu.getPointAt(t), d = cu.getTangentAt(t), end = Math.sqrt(Math.max(0, 1 - Math.max(0, (t - .72) / .28) ** 2)), w = wide * (.8 + .2 * Math.min(1, t * 3)) * end; for (let j = 0; j <= M; j++) { const a = j / M * 2 * P, x = Math.cos(a) * w, up = (Math.sin(a) * (Math.sin(a) > 0 ? 1 - .55 * Math.exp(-((Math.cos(a) / .22) ** 2)) : 1) + .35 * Math.cos(a) ** 2) * thick * (.3 + .7 * end); p.setXYZ(i * (M + 1) + j, x, q.y + d.z * up, q.z - d.y * up); } }
  g.computeVertexNormals(); const n = g.attributes.normal, mid = (N >> 2) * (M + 1) + (M >> 2) - 2; if (n.getY(mid) < 0) { const x = g.index.array; for (let i = 0; i < x.length; i += 3) [x[i], x[i + 1]] = [x[i + 1], x[i]]; g.computeVertexNormals(); } return g;
}
const BALL = new THREE.SphereGeometry(1, 20, 14);
/** iris, pupil: how large they are (1 is the whole ball). lid: how far the lids are open, above and below. */
function eyeMat(E, side) {
  const m = new THREE.MeshStandardMaterial({ roughness: .1 }); m.userData = { gaze: { value: new THREE.Vector3(0, 0, 1) }, shut: { value: 0 }, fold: { value: new THREE.Vector4(0, 0, 0, 0) } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uGaze: m.userData.gaze, uShut: m.userData.shut, uFold: m.userData.fold, uIris: { value: new THREE.Vector4(E.iris, E.pupil, ...E.lid) }, uBrown: { value: new THREE.Color(E.brown) }, uSpot: { value: new THREE.Vector3(.26 - Math.sin(E.out * side) * .8, .4, .85).normalize() } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vE;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvE = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vE; uniform vec3 uGaze, uBrown, uSpot; uniform vec4 uIris, uFold; uniform float uShut;')
      .replace('#include <color_fragment>', `vec3 e = normalize(vE); float r = distance(e, uGaze), wide = 1. - e.x * e.x * 1.05, low = -uIris.w * wide, high = mix(uIris.z * wide, low, uShut), lid = 1. - smoothstep(-.05, .05, e.y - low) * smoothstep(-.05, .05, high - e.y);
      vec3 iris = uBrown * (.55 + .9 * smoothstep(.35, -.6, e.y - uGaze.y)) * (1. - .75 * smoothstep(uIris.x * .72, uIris.x, r)); // lighter below, where light comes out again, and dark at the edge
      diffuseColor.rgb = mix(mix(mix(vec3(.004, .002, .002), iris, smoothstep(uIris.y - .05, uIris.y + .06, r)), vec3(.5, .43, .39) * (.35 + .6 * smoothstep(1.5, .6, r)), smoothstep(uIris.x - .04, uIris.x + .04, r)), mix(vec3(.014, .008, .007), uFold.rgb, uFold.a * smoothstep(.1, .24, e.y - high)), lid); // heavy lids are furry down to the lashes
      diffuseColor.rgb *= mix(1., .45, smoothstep(.45, 0., high - e.y) * (1. - lid)); // the shadow of the upper lid`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.12, .6, lid);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += (vec3(1.5) * smoothstep(.15, .1, distance(e, uSpot)) + vec3(.22) * smoothstep(.13, .05, distance(e, normalize(vec3(-uSpot.x, -.42, .8))))) * (1. - lid);');
  };
  m.customProgramCacheKey = () => 'eye'; return m;
}
/** Fine hairs on both sides of the nose. z, y, x: where they start. */
function whiskers(b, col, z, y, x) { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const u = (i % 3 - 1) * .016, w = i > 2 ? .02 : 0, l = .13 + (i * 37 % 5) * .011; b.limb(col, [[s * x, y + u * .8, z - w], [s * (x + l * .55), y + u * 2.2 + .006, z - w - l * .2], [s * (x + l), y + u * 3.4 - .014, z - w - l * .5]], [.0013, .001, .0004], { m: 'cloth', n: 5, seg: 3, jitter: 0, dirt: 0 }); } }
/** Makes a dog in one go. */
export function makeDog(id) { const s = dogSteps(id); for (;;) { const r = s.next(); if (r.done) return r.value; } }
/** The same in small steps, so that a frame can be drawn between them. */
export function* dogSteps(id = 'choky') {
  const dog = DOGS[id] || DOGS.choky, COLN = dog.coln, cony = dog.short, S = parts(dog), root = new THREE.Group(), turn = new THREE.Group(), body = new THREE.Group(); root.add(turn); turn.add(body); turn.rotation.y = P; body.scale.setScalar(dog.size); const inner = new THREE.Group(), { bone, at, sk } = skeleton(dog.sk, inner); body.add(inner);
  const skin = skinned(S.g, S.skin, sk, inner), fur = skinned(S.fur, S.hair, sk, inner, false), vest = dog.vest ? skinned(dog.vest, S.cloth, sk, inner) : new THREE.Group();
  yield;
  /** Builds something in the space he was sculpted in and fixes it to a bone. */
  const wear = (on, make, mat = charMat, name) => { const m = same(name, () => { const b = new Builder(3); make(b); return b.mesh(mat); }), h = at[on], g = new THREE.Group(); g.position.set(-h[0], -h[1], -h[2]); g.add(m); m.traverse(x => { x.receiveShadow = false; }); bone[on].add(g); return g; };
  const fit = (g, o, k = 1, c = o) => { g.scale.setScalar(k); g.position.x += o[0] + c[0] * (1 - k); g.position.y += o[1] + c[1] * (1 - k); g.position.z += o[2] + c[2] * (1 - k); return g; }, irises = [], at0 = dog.at || [0, 0, 0];
  // one ball for each eye; the white, the iris, the pupil and the lids are painted on it, so he can look around and blink
  const eyes = new THREE.Group(); eyes.position.set(...at.head).negate(); bone.head.add(eyes); for (const x of [-1, 1]) { const E = dog.eyes, m = new THREE.Mesh(BALL, eyeMat(E, x)); m.position.set(E.at[0] * x, E.at[1], E.at[2]); m.rotation.set(0, E.out * x, E.tilt * x); m.scale.set(...E.r); m.userData.side = x; eyes.add(m); irises.push(m); }
  if (cony) wear('head', b => { b.sph(dog.snout || 0x2c1a19, [0, .984, .75], [.035, .027, .023], [.2, 0, 0], { m: 'leather', rough: .34, dirt: .4, jitter: 0 }); for (const x of [-1, 1]) b.sph(0x000000, [.0145 * x, .981, .7665], [.0085, .0062, .005], [0, .5 * x, .4 * x], { lo: 1, m: 'cloth' }); whiskers(b, dog.whisk || 0xf6efe4, .72, .955, .035); });
  else fit(wear('head', b => { b.sph(dog.snout || 0x0c0808, [0, .989, .882], [.043, .029, .029], [.2, 0, 0], { m: 'leather', rough: .34, dirt: .4, jitter: 0 }).sph(dog.snout || 0x0c0808, [0, .974, .884], [.026, .025, .024], [.1, 0, 0], { m: 'leather', rough: .36, dirt: .4, jitter: 0 }); for (const x of [-1, 1]) b.sph(0x000000, [.0195 * x, .982, .9035], [.0105, .0072, .006], [0, .5 * x, .4 * x], { lo: 1, m: 'cloth' }); for (const x of [-1, 1]) b.cone(0xfffaf0, [.034 * x, .905, .8], .008, .028, [P, 0, 0], { m: 'marble', seg: 6 }); whiskers(b, dog.whisk || 0x1c1412, .815, .955, .045); }), at0, dog.noseSize, [0, .985, .87]);
  yield;
  const tongue = cony ? wear('jaw', b => b.add(lick([[.918, .57], [.932, .64], [.935, .69], [.919, .722], [.888, .732], [.868, .729]], .0265, .009), 0xf0798c, undefined, undefined, 1, { m: 'skin', rough: .58, dirt: .2, jitter: 0 })) : wear('jaw', b => { const [pts, wide] = dog.lick || LICK; b.add(lick(pts, wide, .015), 0xf0798c, undefined, undefined, 1, { m: 'skin', rough: .58, dirt: .2, jitter: 0 }); }); fit(tongue, at0);
  yield;
  const ring = around(dog, dog.loose || .012), front = ring.reduce((a, p) => p.z - p.y > a.z - a.y ? p : a);
  const collar = wear('neck', b => { for (const k of [-1, 0, 1]) loop(b, dog.collar, ring.map(p => p.clone().addScaledVector(COLN, k * .011)), .0125, { m: 'leather', rough: .55 }); if (!dog.strap) { b.sph(0xffb81f, [front.x, front.y - .032, front.z + .026], .034).box(0x3a2406, [front.x, front.y - .042, front.z + .052], [.036, .007, .012]); return; }
    const q = ring.reduce((a, p) => p.z - p.x * 1.6 > a.z - a.x * 1.6 ? p : a); b.tor(0xc9ced6, [front.x, front.y - .045, front.z + .016], .036, .0065, [.25, 0, 0], { m: 'steel' }).box(0xc9ced6, [q.x, q.y, q.z + .012], [.034, .05, .02], [0, -.7, 0], { m: 'steel' }); for (let i = 0; i < 4; i++) b.box(dog.collar, [q.x - .02 - i * .031, q.y + .002 + i * .004 - i * i * .003, q.z + .012 - i * .004], [.038, .043, .009], [0, .1, .1 + i * .09], { m: 'leather', rough: .55 }); });
  yield;
  const hat = wear('head', SEASON.hat, undefined, 'hat'); hat.rotation.z = -.02; fit(hat, dog.up);
  yield;
  const flower = wear('head', b => { for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const a = i * .698 + r * .35, k = r ? .03 : .05; b.sph(r ? 0xffd64a : 0xffc21c, [.02 + Math.cos(a) * k, 1.215 + r * .016, .575 + Math.sin(a) * k], [.034, .008, .017], [0, -a, r ? .7 : .35], { m: 'leaf', dirt: .2 }); } b.sph(0xc07810, [.02, 1.235, .575], [.018, .014, .018]); }, undefined, 'flower'); fit(flower, dog.up).visible = false;
  yield;
  const antlers = wear('head', b => SEASON.flight(b, dog)); fit(antlers, dog.up).visible = false;
  yield;
  const scarf = wear('neck', b => { SEASON.guard?.(b, front); const n2 = COLN, out = (dog.loose || .012) + .006; for (let i = -2; i < 3; i++) loop(b, i % 2 ? SEASON.scarf[1] : SEASON.scarf[0], around({ ...dog, col: dog.col.clone().addScaledVector(n2, i * .021) }, out), .0185, { m: 'cloth', fine: 2 }); }); scarf.visible = false;
  yield;
  // the loose end of the scarf streams behind him
  const tail = new THREE.Group(), knot = around(dog, (dog.loose || .012) + .02).reduce((a, p) => p.y + p.x * .35 > a.y + a.x * .35 ? p : a), links = tail.userData.links = [], ends = []; tail.position.copy(knot).sub(new THREE.Vector3(...at.neck)); { let on = tail; for (let i = 0; i < 5; i++) { const g = new THREE.Group(); g.position.z = i ? -.092 : -.01; ends.push([same('end' + i, () => { const b = new Builder(5 + i), o = { m: 'cloth', fine: 2, jitter: 0 }; if (!i) b.sph(SEASON.scarf[0], [0, .004, 0], [.046, .03, .036], [0, 0, 0], o); for (let j = 0; j < 2; j++) b.sph(j ? SEASON.scarf[1] : SEASON.scarf[0], [0, 0, -.023 - j * .046], [.056 + i * .003, .0135, .034], [0, 0, 0], o); if (i === 4) for (let j = -2; j < 3; j++) b.sph(j % 2 ? SEASON.scarf[1] : SEASON.scarf[0], [j * .024, 0, -.112], [.0085, .007, .032], [0, -j * .08, 0], o); return b.mesh(charMat); }).geometry, i]); on.add(g); on = g; links.push(g); } } tail.add(hung(same('ends', () => new THREE.Mesh(joined(ends))).geometry, charMat, links)); scarf.userData.tail = tail; bone.neck.add(tail); tail.visible = false;
  yield;
  // Choky's doll: a teddy that has been loved for years. One button eye is left, and an ear is nearly off. It hangs from his mouth by one leg, and points along z.
  let doll = null; if (dog.id === 'choky') { const b = new Builder(8), o = { m: 'knit', jitter: .06, snow: 0 }, C = 0x9c6a42, L = 0xd9b48a; b.limb(C, [[0, 0, -.02], [.03, 0, .1], [.06, 0, .2]], [.05, .055, .07], { ...o, n: 8, seg: 9 }).sph(C, [0, 0, .33], [.15, .12, .18], [0, 0, 0], o).sph(L, [0, .07, .33], [.1, .07, .12], [0, 0, 0], o).limb(C, [[-.07, 0, .2], [-.16, .02, .08]], [.07, .055], { ...o, n: 5, seg: 9 }).sph(L, [-.17, .02, .06], [.05, .05, .03], [0, 0, 0], o); for (const x of [-1, 1]) b.limb(C, [[.12 * x, 0, .43], [.25 * x, .02, .5 + .05 * x]], [.055, .05], { ...o, n: 5, seg: 9 }); b.sph(C, [0, .01, .6], [.145, .125, .135], [0, 0, 0], o).sph(L, [0, .11, .57], [.07, .05, .055], [0, 0, 0], o).sph(0x1a100c, [0, .155, .585], [.024, .016, .018], [0, 0, 0], { m: 'leather', lo: 1 }).sph(C, [-.11, .01, .7], [.055, .03, .055], [0, 0, 0], o).sph(C, [.15, -.02, .69], [.055, .03, .055], [.5, .6, .4], o); b.sph(0x14100e, [-.055, .115, .635], [.021, .012, .021], [0, 0, 0], { m: 'leather', lo: 1 }); for (const a of [-1, 1]) b.box(0x2a1c14, [.055, .122, .635], [.05, .008, .009], [0, a * .78, 0], { m: 'cloth', snow: 0 }); b.box(0x4a86c0, [.06, .09, .4], [.08, .012, .08], [.1, .3, -.5], { m: 'cloth', snow: 0 }).tor(0xd23a30, [0, .01, .485], .1, .024, [0, 0, 0], { m: 'cloth', snow: 0 }); const m = b.mesh(charMat); m.scale.setScalar(1.6); doll = new THREE.Group(); doll.add(m); doll.position.set(0, .885 - at.jaw[1], .8 - at.jaw[2]); bone.jaw.add(doll); doll.visible = false; }
  const names = dog.sk.map(x => x[0]), w = { run: 0, air: 0, slide: 0, belly: 0, crawl: 0, fly: 0, ride: 0, sit: 1, pee: 0, tumble: 0, nap: 0, surf: 0, tank: 0 };
  yield;
  const biscuit = wear('jaw', b => { const o = { m: 'cookie', snow: 0 }; b.limb(0xe0a050, [[-.2, .885, .8], [0, .885, .81], [.2, .885, .8]], [.055, .048, .055], { ...o, n: 8, seg: 10 }); for (const s of [-1, 1]) for (const v of [-1, 1]) b.sph(0xe0a050, [s * .235, .885 + v * .045, .8], [.07, .065, .058], [0, 0, 0], o); }, undefined, 'biscuit'); fit(biscuit, dog.face).visible = false;
  return { dog, irises, biscuit, root, turn, body, inner, bone, names, skin, fur, vest, eyes, tongue, hat, flower, antlers, scarf, collar, doll, w, cur: {}, t: 0, bark: 0, shake: 0, blink: 2, look: 0, eye: 0, eyeSide: 1, eyeYaw: 0, turned: 0, trick: null };
}
export const wearScarf = (h, on) => { h.collar.visible = !on; h.scarf.visible = h.scarf.userData.tail.visible = on; };

// ---------- how he moves ----------
const max0 = v => Math.max(0, v), { sin, cos } = Math, damp = THREE.MathUtils.damp;
/** Each pose writes turns per bone: name -> [x, y, z]; _ is where his body goes: [x, y, z, pitch, yaw, roll]. */
const POSE = {
  run(o, st, h) {
    const p = st.phase, v = st.pace ?? 1, fl = sin(p), A = .55 + .5 * v; o._ = [0, .02 + .085 * v * max0(cos(p + .6)) - .03, 0, .06 * cos(p) * v, 0, 0];
    o.hips = [.13 * fl * v, 0, 0]; o.chest = [-.26 * fl * v, 0, 0]; o.neck = [.12 * fl * v + .1, 0, 0]; o.head = [-.06 * fl - .08, 0, .05 * sin(p * .5)]; o.jaw = [.3 + .06 * sin(p * 2), 0, 0];
    for (const [s, d] of [['L', .28], ['R', -.28]]) { const a = p + d, c = p + d * .8 + .15; o['f' + s] = [-.12 - A * sin(a), 0, 0]; o['g' + s] = [.12 + 1.45 * v * max0(cos(a + .35)), 0, 0]; o['p' + s] = [.75 * max0(cos(a + .1)) - .25 * max0(sin(a)), 0, 0]; o['h' + s] = [-.18 + A * .95 * sin(c), 0, 0]; o['k' + s] = [.12 + .75 * v * max0(-cos(c + .3)), 0, 0]; o['a' + s] = [-.05 - 1.05 * v * max0(-cos(c + .2)) + .25 * max0(sin(c)), 0, 0]; o['q' + s] = [.5 * max0(sin(c)) + .5 * max0(-cos(c)), 0, 0]; o['ear' + s] = [-.32 - .2 * sin(p + .9) * v, 0, (s === 'L' ? -1 : 1) * (.1 + .1 * cos(p))]; }
    o.t1 = [.12 + .12 * sin(p + 1), .22 * sin(p * .5), 0]; o.t2 = [.1 + .14 * sin(p + .3), .3 * sin(p * .5 - .6), 0]; o.t3 = [.15 * sin(p - .3), .3 * sin(p * .5 - 1.2), 0];
  },
  air(o, st, h) {
    const u = Math.max(-1, Math.min(1, st.vy / 9)); o._ = [0, 0, 0, -.32 * u, 0, 0]; o.hips = [.08, 0, 0]; o.chest = [-.12, 0, 0]; o.neck = [.12 * u + .05, 0, 0]; o.head = [-.05, 0, 0]; o.jaw = [.42, 0, 0];
    for (const s of ['L', 'R']) { const k = s === 'L' ? .1 : -.1; o['f' + s] = [-1.15 + .35 * max0(-u) + k, 0, 0]; o['g' + s] = [.95 * max0(u) + .15, 0, 0]; o['p' + s] = [.5 * max0(u), 0, 0]; o['h' + s] = [.95 - .5 * max0(-u) - k, 0, 0]; o['k' + s] = [.3, 0, 0]; o['a' + s] = [.2, 0, 0]; o['q' + s] = [.6, 0, 0]; o['ear' + s] = [-.2 - .5 * u, 0, (s === 'L' ? -1 : 1) * (.1 + .35 * max0(-u))]; }
    o.t1 = [-.35 * u, 0, 0]; o.t2 = [-.2 * u, 0, 0]; o.t3 = [-.2 * u, 0, 0];
    const q = Math.min(1, sin(h.turned * P) * 1.5), legs = (k, F) => { for (const s of ['L', 'R']) { const t = F(s === 'L' ? 1 : -1); for (const n in t) o[n + s] = o[n + s].map((v, i) => v + (t[n][i] - v) * k); } };
    if (st.jump === 1) { legs(q, () => ({ f: [-.75, 0, 0], g: [1.6, 0, 0], h: [-.8, 0, 0], k: [1.1, 0, 0], a: [-.8, 0, 0] })); o.neck[0] += .5 * q; o.head[0] += .25 * q; } // a ball that turns head over tail
    if (st.jump === 3) { const w = sin(h.t * 26) * .08; o._[3] -= .22; legs(1, e => ({ f: [-.55, 0, e * (.95 + w)], g: [.1, 0, 0], h: [.4, 0, e * (.85 - w)], k: [.15, 0, 0], ear: [-.35, 0, -e * .95] })); o.jaw = [.6, 0, 0]; o.t1 = [-.3, sin(h.t * 22) * .5, 0]; } // a star with fur
    if (st.jump === 4) legs(q, e => ({ f: [-.5, 0, e * .15], g: [1.25, 0, 0], h: [.1, 0, e * .2], k: [.8, 0, 0], ear: [-.3, 0, -e * .8] })); // a twirl
  },
  slide(o, st, h) { const w = sin(h.t * 22) * .05; o._ = [0, -.365, 0, 0, w * .6, 0]; o.hips = [.05, 0, 0]; o.chest = [-.1, 0, 0]; o.neck = [.5, 0, 0]; o.head = [-.5, 0, w]; o.jaw = [.45, 0, 0]; for (const s of ['L', 'R']) { const q = s === 'L' ? 1 : -1; o['f' + s] = [-1.42, 0, q * .22]; o['g' + s] = [-.12, 0, 0]; o['p' + s] = [.35, 0, 0]; o['h' + s] = [1.45, 0, q * .35]; o['k' + s] = [.0, 0, 0]; o['a' + s] = [.5, 0, 0]; o['q' + s] = [.9, 0, 0]; o['ear' + s] = [-.95, 0, -q * .25]; } o.t1 = [-.65, w * 3, 0]; o.t2 = [-.5, w * 4, 0]; o.t3 = [-.3, 0, 0]; },
  /** On his back with all four paws up. */
  belly(o, st, h) { POSE.slide(o, st, h); const q = sin(h.turned * P) ** 2, p = h.t * 17; for (const s of ['L', 'R']) { const e = s === 'L' ? 1 : -1, t = { f: [-.35 + .3 * sin(p + e), 0, e * .3], g: [1.1 + .3 * sin(p + e), 0, 0], h: [-.1 + .3 * sin(p - e), 0, e * .4], k: [.8, 0, 0], a: [-.7, 0, 0] }; for (const n in t) o[n + s] = o[n + s].map((v, i) => v + (t[n][i] - v) * q); } o.jaw = [.6, 0, 0]; o.hips[2] = .16 * sin(p) * q; },
  /** Flat on the ground, paddling along like a small soldier. */
  crawl(o, st, h) { POSE.slide(o, st, h); const p = h.t * 24; o._ = [0, -.335 + .02 * sin(p * 2), 0, .05, .16 * sin(p), 0]; o.hips = [.05, .16 * sin(p), .14 * sin(p)]; for (const s of ['L', 'R']) { const e = s === 'L' ? 1 : -1, w = sin(p) * e; o['f' + s] = [-1.12 + .42 * w, 0, e * .42]; o['g' + s] = [.35 + .4 * max0(w), 0, 0]; o['h' + s] = [1.0 - .5 * w, 0, e * .75]; o['k' + s] = [.35 + .4 * max0(-w), 0, 0]; o['ear' + s] = [-.3, 0, -e * .6]; } o.t1 = [-.5, .6 * sin(p), 0]; o.t2 = [-.3, .5 * sin(p - .6), 0]; },
  fly(o, st, h) { const p = h.t * 5; o._ = [0, .06 * sin(p * .5), 0, -.1 + .05 * sin(p * .5), 0, .08 * sin(p * .37)]; o.hips = [.05, 0, 0]; o.chest = [-.12, 0, 0]; o.neck = [.1, 0, 0]; o.head = [-.1, 0, 0]; o.jaw = [.4, 0, 0]; for (const [s, d] of [['L', 0], ['R', P]]) { o['f' + s] = [-1 + .5 * sin(p + d), 0, 0]; o['g' + s] = [.5 + .5 * cos(p + d), 0, 0]; o['p' + s] = [.3, 0, 0]; o['h' + s] = [.6 - .5 * sin(p + d), 0, 0]; o['k' + s] = [.35 + .35 * cos(p + d), 0, 0]; o['a' + s] = [-.2, 0, 0]; o['q' + s] = [.6, 0, 0]; o['ear' + s] = [-.6 + .12 * sin(p * 2 + d), 0, 0]; } o.t1 = [-.2, .3 * sin(p * 1.4), 0]; o.t2 = [-.1, .4 * sin(p * 1.4 - .7), 0]; o.t3 = [0, .4 * sin(p * 1.4 - 1.4), 0]; },
  sit(o, st, h) { const b = sin(h.t * 2.1), g = h.t * 9, L = h.look; o._ = [0, -.255, .06, -.62, 0, 0]; o.hips = [0, 0, 0]; o.chest = [-.02 + .012 * b, 0, 0]; o.neck = [.3 - .015 * b, L * .3, 0]; o.head = [.24, L * .45, L * .18]; o.jaw = [.3 + .05 * sin(h.t * 7.5), 0, 0]; for (const s of ['L', 'R']) { const q = s === 'L' ? 1 : -1; o['f' + s] = [.55, 0, q * .03]; o['g' + s] = [.12, 0, 0]; o['p' + s] = [-.05, 0, 0]; o['h' + s] = [-.72, 0, q * .22]; o['k' + s] = [1.05, 0, 0]; o['a' + s] = [-1.05, 0, 0]; o['q' + s] = [1.35, 0, 0]; o['ear' + s] = [.02 * b, 0, 0]; } o.t1 = [.35, .35 * sin(g), 0]; o.t2 = [.1, .4 * sin(g - .6), 0]; o.t3 = [0, .4 * sin(g - 1.2), 0]; },
  ride(o, st, h) { POSE.sit(o, st, h); o._ = [0, .16, .05, -.62, 0, 0]; o.jaw = [.5, 0, 0]; for (const s of ['L', 'R']) o['ear' + s] = [-.6 + .1 * sin(h.t * 19), 0, 0]; },
  /** Hops along on three legs, with a back leg up on the side st.leg says: -1 to 1. */
  pee(o, st, h) { POSE.run(o, { ...st, pace: .5 }, h); const g = st.leg || 0; o.jaw = [0, 0, 0]; o._[5] = -.14 * g; for (const [s, e] of [['L', 1], ['R', -1]]) { const k = Math.min(1, max0(g * -e * 2.2)); for (const [n, v] of [['h', [-.35, 0, e * 1.35]], ['k', [.95, 0, 0]], ['a', [-.7, 0, 0]], ['q', [.4, 0, 0]]]) o[n + s] = o[n + s].map((x, i) => x + (v[i] - x) * k); } },
  /** Stands on a surfboard with bent legs and keeps his balance. */
  surf(o, st, h) { const w = sin(h.t * 3.1), v = sin(h.t * 5.3); o._ = [0, -.09 + .02 * v, 0, .05 * v, 0, .1 * w]; o.hips = [.04, 0, 0]; o.chest = [-.06, 0, .05 * w]; o.neck = [.1, 0, -.08 * w]; o.head = [-.05, 0, .08 * w]; o.jaw = [.5 + .05 * sin(h.t * 8), 0, 0]; for (const [s, e] of [['L', 1], ['R', -1]]) { o['f' + s] = [-.42, 0, e * .16]; o['g' + s] = [.62 + .08 * w * e, 0, 0]; o['p' + s] = [-.2, 0, 0]; o['h' + s] = [-.3, 0, e * .14]; o['k' + s] = [.5 - .08 * w * e, 0, 0]; o['a' + s] = [-.42, 0, 0]; o['q' + s] = [.22, 0, 0]; o['ear' + s] = [-.45 + .08 * sin(h.t * 13 + e), 0, 0]; } o.t1 = [.1, .4 * sin(h.t * 6), 0]; o.t2 = [0, .4 * sin(h.t * 6 - .7), 0]; o.t3 = [0, .3 * sin(h.t * 6 - 1.4), 0]; },
  tumble(o, st, h) { POSE.slide(o, st, h); const k = st.tumbleT ?? 0; o._ = [0, .1 * sin(k * P), 0, k * 2 * P, 0, 0]; for (const s of ['L', 'R']) { o['f' + s] = [-.7, 0, 0]; o['g' + s] = [1.4, 0, 0]; o['h' + s] = [-.9, 0, 0]; o['k' + s] = [.9, 0, 0]; } o.neck = [.7, 0, 0]; o.head = [.3, 0, 0]; },
  /** Only his head and neck, which come out of something at the side. */
  tank(o, st, h) { POSE.sit(o, st, h); o._ = [0, 0, 0, 0, 0, 0]; o.chest = [0, 0, 0]; o.neck = [0, 0, -.95]; o.jaw = [.35 + .1 * sin(h.t * 7.5), 0, 0]; },
  nap(o, st, h) { POSE.slide(o, st, h); const b = sin(h.t * 3.7); o._ = [0, -.35 + .012 * b, 0, 0, 0, 0]; o.chest = [-.1 + .03 * b, 0, 0]; o.neck = [.62, 0, 0]; o.head = [-.4 + .04 * b, 0, .16]; o.jaw = [-.3 + .1 * max0(b), 0, 0]; for (const s of ['L', 'R']) { const q = s === 'L' ? 1 : -1; o['f' + s] = [-1.3, 0, q * .34]; o['ear' + s] = [.12, 0, 0]; } o.t1 = [-.3, .25 * sin(h.t * 3), 0]; },
};
/** Turns his neck and head until he looks straight at a point (st.eyeAt), as far as h.eye says: 0 not at all, 1 right into your eyes. */
const eV = new THREE.Vector3(), eQ = new THREE.Quaternion(), eP = new THREE.Quaternion(), eE = new THREE.Euler(0, 0, 0, 'YXZ');
function lockEyes(h, st, dt) {
  h.eye = damp(h.eye, st.eye ? 1 : 0, st.eye ? 9 : 7, dt); if (h.eye < .01 || !st.eyeAt) { h.eye = Math.max(0, h.eye); return; } const w = h.eye * h.eye * (3 - 2 * h.eye), { chest, neck, head } = h.bone;
  h.root.updateWorldMatrix(true, true); head.getWorldPosition(eV); eV.subVectors(st.eyeAt, eV).applyQuaternion(h.turn.getWorldQuaternion(eQ).invert()); let yaw = Math.atan2(eV.x, eV.z); const up = Math.atan2(eV.y, Math.hypot(eV.x, eV.z)); if (Math.abs(yaw) < 2.2) h.eyeSide = Math.sign(yaw) || 1; else if (yaw * h.eyeSide < 0) yaw += h.eyeSide * 2 * P; yaw = Math.max(-3, Math.min(3, yaw)); yaw -= h.eyeSide * (st.side ?? h.dog.side);
  h.eyeYaw = yaw; chest.rotation.y += yaw * .16 * w; neck.rotation.y += yaw * .4 * w; neck.rotation.x -= Math.abs(yaw) * .1 * w; h.root.updateWorldMatrix(false, true);
  head.parent.getWorldQuaternion(eP).invert(); h.turn.getWorldQuaternion(eQ); eE.set(-up * (st.chin ?? 1), yaw, .1 * sin(h.t * 1.7) * h.eyeSide); eQ.multiply(eP.identity().setFromEuler(eE)); head.parent.getWorldQuaternion(eP).invert(); eQ.premultiply(eP); head.quaternion.slerp(eQ, w);
}
/** Five ways to jump and five to get down low. They only change how he looks: how high, how long and what he fits under stay the same.
    jump: 0 a long leap, 1 a somersault, 2 a barrel roll, 3 a star, 4 a twirl. duck: 0 on his tummy, 1 on his back, 2 a crawl, 3 a log roll, 4 a spin on his tummy. */
export const STYLES = 5; const JUMPS = [null, 'x', 'z', null, 'y'], DUCKS = [null, 'z', null, 'z', 'y'], LOW = ['slide', 'belly', 'crawl', 'slide', 'slide'];
/** Turns his whole body once round in the course of a jump or duck, and always finishes the turn, whatever comes in between. */
function trick(h, st, dt) {
  const up = st.mode === 'air', down = st.mode === 'slide', a = up ? JUMPS[st.jump] : down ? DUCKS[st.duck] : null, k = st.along ?? 0, now = up ? 'j' + st.jump : down ? 'd' + st.duck : null;
  if (now && now !== h.now) { h.turned = 0; h.trick = a; } h.now = now; if (!h.trick) return; const smooth = k * k * (3 - 2 * k);
  const goal = !now ? (h.turned > .3 ? 1 : 0) : down && st.duck === 1 ? .5 * Math.min(1, k / .28) + .5 * max0((k - .74) / .26) : smooth, d = Math.max(now ? 0 : -1, goal - h.turned);
  h.turned += Math.sign(d) * Math.min(Math.abs(d), 4.5 * dt); if (!now && Math.abs(h.turned - goal) < 1e-4) { h.turned = 0; h.trick = null; }
  const r = h.turned * 2 * P, p = h.inner.position, e = h.inner.rotation, y = h.dog.mid || .6; if (h.trick === 'x') { e.x += r; p.y += y * (1 - cos(r)); p.z -= y * sin(r); } else if (h.trick === 'z') { e.z += r; p.y += y * (1 - cos(r)); p.x += y * sin(r); } else if (h.trick === 'y') e.y += r;
}
/** Moves his front half far ahead of his back half, in metres, and front to the side; the skin between them stretches. */
const lV = new THREE.Vector3(), lQ = new THREE.Quaternion();
function lengthen(h, long, front) {
  const { root, hips, chest } = h.bone; h.chestAt ||= chest.position.clone(); chest.position.copy(h.chestAt); if (long < .01) return;
  lQ.setFromEuler(h.turn.rotation).multiply(h.inner.quaternion).multiply(root.quaternion).multiply(hips.quaternion).invert(); chest.position.add(lV.set(front, 0, -long).applyQuaternion(lQ).divideScalar(h.dog.size));
}
/** st: { mode, phase, pace, vy, lean, tumbleT, jump, duck, along }. mode is the name of a pose; poses melt into each other. */
export function poseDog(h, st, dt) {
  h.t += dt; const W = h.w, way = st.mode === 'slide' ? LOW[st.duck || 0] : st.mode, fast = st.snap ? 999 : st.mode === 'tumble' || st.mode === 'slide' ? 22 : 12; let sum = 0; for (const k in W) { W[k] = st.snap ? +(k === way) : damp(W[k], k === way ? 1 : 0, fast, dt); if (W[k] < .004) W[k] = 0; sum += W[k]; }
  h.look = damp(h.look, st.look ?? 0, 3, dt); const acc = h.cur; for (const n of h.names) (acc[n] ||= [0, 0, 0]).fill(0); (acc._ ||= [0, 0, 0, 0, 0, 0]).fill(0);
  for (const k in W) { if (!W[k]) continue; const o = {}; POSE[k](o, st, h); const own = h.dog.pose?.[k === 'pee' ? 'run' : k]; for (const n in own) o[n] = o[n].map((v, i) => v + (own[n][i] || 0)); for (const n in o) { const a = acc[n], b = o[n], q = W[k] / sum; for (let i = 0; i < b.length; i++) a[i] += b[i] * q; } }
  h.bark = max0(h.bark - dt * 3.4); h.shake = max0(h.shake - dt * 1.3); if (h.bark > 0) { const k = sin(Math.min(1, (1 - h.bark) * 1.6) * P); acc.head[0] -= .35 * k; acc.jaw[0] += .55 * k; acc.neck[0] -= .12 * k; } if (h.shake > 0) { const k = sin(h.t * 34) * Math.min(1, h.shake * 3); acc.head[2] += k * .4; acc.neck[2] += k * .2; acc.hips[2] -= k * .22; acc.chest[2] += k * .2; }
  if (st.munch) acc.jaw[0] = st.munch; else acc.jaw[0] *= h.dog.smile; if (h.dog.hang) for (const n of ['earL', 'earR']) { acc[n][0] *= -1.1; acc[n][2] *= -1.2; } for (const n of h.names) if (n !== 'root') h.bone[n].rotation.set(...acc[n]); const b = acc._; h.inner.position.set(b[0], b[1], b[2]); h.inner.rotation.set(b[3], b[4], 0);
  // turning over happens round the middle of his body, not round his feet
  { const y = h.dog.mid || .6, a = b[3], r = b[5]; if (W.tumble > 0) { const k = W.tumble / sum; h.inner.position.y += (y - y * cos(a)) * k; h.inner.position.z -= y * sin(a) * k; } if (r) { h.inner.rotation.z = r; } }
  { const t = st.tuck || 0; if (t || h.tucked) { h.tucked = t; h.bone.hips.scale.setScalar(1 - t * .97); h.bone.neck.scale.setScalar(1 / (1 - t * .97)); (h.neckAt ||= h.bone.neck.position.clone()); h.bone.neck.position.copy(h.neckAt); if (t > .01) h.bone.neck.position.x += (st.reach || 0) / (1 - t * .97) / h.dog.size / h.root.scale.x; } } // the body disappears into something, and only the head and neck stay as large as they were
  { const q = st.plump || 0; if (q || h.plumped) { h.plumped = q; const x = 1 + q * .62, y = 1 + q * .5, z = 1 + q * .12; h.bone.hips.scale.set(x, y, z); h.bone.neck.scale.set(1 / x, 1 / y, 1 / z); } } // rounder, but with the same head
  trick(h, st, dt); lengthen(h, st.long || 0, st.front || 0);
  h.turn.rotation.z = damp(h.turn.rotation.z, -(st.lean || 0), 12, dt); h.turn.rotation.y = P + (st.lean || 0) * -.9 + (st.yaw || 0) + (st.mode === 'run' && Math.abs(h.eyeYaw) > 1.8 ? h.eyeSide * .32 * h.eye : 0);
  if (h.doll) { const k = st.swing || 0; h.doll.visible = k > .02; if (h.doll.visible) { h.doll.scale.setScalar(Math.min(1, k * 3)); h.doll.rotation.set(1.5 * (1 - k) + .16 * sin(h.t * 15), -.55 * k, .3 * sin(h.t * 11)); } }
  lockEyes(h, st, dt); if (h.eye > .4) h.blink = Math.max(h.blink, .4);
  h.blink -= dt; if (h.blink < 0) h.blink = 1.8 + Math.random() * 3; const shut = Math.max(st.shut || 0, h.blink < .13 ? 1 : 0); for (const g of h.irises) { const u = g.material.userData, y = h.eyeSide * h.dog.side * .95 * h.eye + sin(h.t * .9) * .14 * (1 - h.eye) - h.dog.eyes.out * g.userData.side * .25; u.shut.value = shut; if (st.fold) u.fold.value.set(st.fold.r, st.fold.g, st.fold.b, 1); else u.fold.value.w = 0; u.gaze.value.set(sin(y), .04, cos(y)).normalize(); }
  const wind = h.dog.wind; wind.value = damp(wind.value, st.mode === 'sit' || st.mode === 'nap' ? .15 : 1, 3, dt); const tl = h.scarf.userData.tail; if (tl.visible) { const calm = st.mode === 'sit' || st.mode === 'nap', q = calm ? .15 : 1; tl.userData.links.forEach((g, i) => g.rotation.set((i ? (calm ? -.03 : .03) : calm ? -.95 : -.16) + sin(h.t * 10 - i * 1.1) * (i ? .17 : .1) * q, sin(h.t * 7 - i * .9) * .13 * q + (i ? 0 : .12), sin(h.t * 8 - i) * .06 * q)); }
}

