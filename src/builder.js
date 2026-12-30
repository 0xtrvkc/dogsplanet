import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import toneSheet from './scan/tone.webp';
import bumpSheet from './scan/bump.webp';

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const fract = v => v - Math.floor(v), clamp01 = v => Math.max(0, Math.min(1, v));

// ---------- finishes: what a thing is made of. The scans and the idea come from spacemarun. ----------
const GRAINS = ['paint', 'steel', 'iron', 'rust', 'worn', 'concrete', 'tread', 'wood', 'cloth', 'leather', 'marble', 'brick', 'mud', 'asphalt', 'skin', 'crust', 'forest', 'grass', 'pavers', 'stucco', 'rock', 'redmud'];
const TIMES = { paint: .8, steel: 1.1, iron: .7, rust: .7, worn: .4, concrete: .4, tread: .45, wood: .7, cloth: 2.6, leather: 1.2, marble: .45, brick: .42, mud: .35, asphalt: .8, skin: 1.4, crust: .5, forest: .3, grass: .3, pavers: .4, stucco: .4, rock: .4, redmud: .35 };
const F = (grain, rough, metal = 0, wear = 0, soft = 0, dirt = 1) => ({ grain, rough, metal, wear, soft, dirt });
export const FINISH = {
  wood: F('wood', .75, 0, .2), stone: F('concrete', .6, 0, .5), marble: F('marble', .3, 0, .3), brick: F('brick', .7), gold: F('steel', .27, 1, .1, 0, .5), steel: F('steel', .25, 1, .3, 0, .5), iron: F('iron', .45, .85, .8), rust: F('rust', .7, .35, .6),
  brass: F('steel', .34, .95, .4, 0, .8), paint: F('paint', .36, .1, 1), plaster: F('worn', .6, 0, .6, 0, .5), cloth: F('cloth', .85, 0, 0, .25, .7), skin: F('skin', .42, 0, 0, .6, .45), clay: F('leather', .42, 0, .4), leather: F('leather', .5), mud: F('mud', .9), bark: F('asphalt', .9), palm: F('asphalt', .9), leaf: F('leather', .42, 0, 0, .55, .5), thatch: F('tread', .95, 0, 0, .1), daub: F('worn', .92), stucco: F('stucco', .85), plank: F('wood', .8), earth: F('redmud', .9), pavers: F('pavers', .85), rock: F('rock', .8, 0, .2), wet: F('skin', .2, 0, 0, .7, .3), glaze: F('paint', .16, 0, .3), hair: F('leather', .34, 0, 0, 0, .3), hide: F('skin', .5, 0, 0, .35, .45), robe: F('cloth', .7, 0, 0, .4, .4),
  snow: F('stucco', .85, 0, 0, .75, .3), ice: F('marble', .1, 0, 0, 1, .35), candy: F('paint', .14, 0, 0, .35, .12), foil: F('paint', .3, .35, 0, .1, .2), cookie: F('stucco', .85, 0, 0, .3, .9), icing: F('skin', .3, 0, 0, .6, .2), knit: F('cloth', .95, 0, 0, .4, .8), felt: F('cloth', .9, 0, 0, .25, .5), bauble: F('paint', .1, .75, 0, 0, .15), cloud: F('stucco', 1, 0, 0, 1, .12),
};
const _h = {};
function guess(c) {
  _c.set(c).getHSL(_h, THREE.SRGBColorSpace); const h = _h.h * 360, { s, l } = _h;
  if (c === 0xffb81f) return FINISH.gold; if (h > 70 && h < 165 && s > .15) return FINISH.leaf; if (s < .14 && l < .4) return FINISH.iron; if (h > 8 && h < 48 && l < .42 && s < .75) return FINISH.wood; if (s > .6) return FINISH.paint; if (l > .55) return FINISH.plaster; return FINISH.stone;
}

// ---------- the shader: three's own lighting, with scans, dirt in corners, worn edges and lamps that shine in the floor ----------
/** True in the background worker, which shapes things but never draws them. */
const WORKER = typeof document === 'undefined';
const waits = []; export const ready = () => Promise.all(waits);
function sheet(uri) {
  const n = GRAINS.length, t = new THREE.DataArrayTexture(new Uint8Array(4 * n).fill(128), 1, 1, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; if (WORKER) return t;
  waits.push((async () => { const i = new Image(); i.src = uri; await i.decode(); const c = document.createElement('canvas'), w = c.width = i.width; c.height = i.height; const p = c.getContext('2d', { willReadFrequently: true }); p.drawImage(i, 0, 0); const d = p.getImageData(0, 0, w, i.height).data; t.dispose(); t.image = { data: new Uint8Array(d.buffer), width: w, height: w, depth: n }; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; })());
  return t;
}
/** Shared by every surface. Lamps hang over the road in rows, 10 m apart. */
/** Phones get lighter shading and a drawing size that follows the frame rate. ?phone tries it on a computer. */
export const PHONE = WORKER ? self.PHONE : /[?&]phone/.test(location.search) || matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 820;
/** The planet is small: everything sinks with the square of its distance. Shadows are drawn without fog, so they stay straight and still match. */
export const BEND = .00105;
THREE.ShaderChunk.project_vertex += '\n#ifdef USE_FOG\n{ float far2 = dot(mvPosition.xyz, mvPosition.xyz); mvPosition.xyz -= viewMatrix[1].xyz * far2 * ' + BEND.toFixed(6) + '; gl_Position = projectionMatrix * mvPosition; }\n#endif\n';
// Light is only worked out where it can land: the star's lamp reaches 13 m, and a side that faces away from the sun needs no shadow. The picture stays the same; most dots just get there sooner.
const swap = (chunk, from, to) => { const s = THREE.ShaderChunk[chunk], t = s.replace(from, to); if (s === t) throw new Error('three has changed: ' + chunk); THREE.ShaderChunk[chunk] = t; }, STAR = /(getPointLightInfo\(.*?\);)([\s\S]*?RE_Direct\(.*?\);)/, SUN = /(getDirectionalLightInfo\(.*?\);)([\s\S]*?RE_Direct\(.*?\);)/;
swap('lights_fragment_begin', STAR, '$1 if ( directLight.visible ) {$2 }'); swap('lights_fragment_begin', SUN, '$1 if ( dot( geometryNormal, directLight.direction ) > 0.0 ) {$2 }');
// Soft shadow edges look the shadow up 16 or 17 times. Away from an edge every look says the same, so the middle and the four corners are asked first, and the rest only when they disagree.
const PEEK = (a, b, c, d) => `{ float s5 = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z )${[[a, c], [b, c], [a, d], [b, d]].map(([x, y]) => ` + texture2DCompare( shadowMap, ${x[0]} + vec2( ${x[1]}, ${y} ), shadowCoord.z )`).join('')}; if ( s5 < 0.5 || s5 > 4.5 ) return mix( 1.0, s5 * 0.2, shadowIntensity ); }\n`;
swap('shadowmap_pars_fragment', /(float dy3 = dy1 \/ 2\.0;)/, '$1\n' + PEEK(['shadowCoord.xy', 'dx0'], ['shadowCoord.xy', 'dx1'], 'dy0', 'dy1'));
swap('shadowmap_pars_fragment', /(uv -= f \* texelSize;)/, '$1\n' + PEEK(['uv', '-dx'], ['uv', '2.0 * dx'], '-dy', '2.0 * dy'));
// A little more colour in everything, for nothing: the last step of the film look multiplies by nine numbers anyway, and these are the same nine with the colours pulled 20% further from grey.
swap('tonemapping_pars_fragment', /const mat3 ACESOutputMat = mat3\([\s\S]*?\)\s*\);/, (() => { const K = 1.2, W = [.2126, .7152, .0722], O = [[1.60475, -.53108, -.07367], [-.10208, 1.10813, -.00605], [-.00327, -.07276, 1.07602]], grey = c => W.reduce((a, w, r) => a + w * O[r][c], 0); return `const mat3 ACESOutputMat = mat3( ${[0, 1, 2].map(c => `vec3( ${O.map(row => (K * row[c] + (1 - K) * grey(c)).toFixed(5)).join(', ')} )`).join(', ')} );`; })());
// haze that builds up the way real air does: slowly at first, never quite solid
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  float fk = clamp((vFogDepth - fogNear) / (fogFar - fogNear), 0., 1.); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1. - (1. - fk) * (1. - fk * .55));
#endif`;
/** The ring of rainbow light that rolls out over the world (makeWave in src/main.js). uWave: how far it has come, how strong it is (0 most of the time, and then nothing here is worked out), and where on the road it began. It begins with gold, and has pink where a rainbow has red, because red light on the road means dodge. */
const WAVE = `vec3 airC = fogColor; if (uWave.y > 0.) { float wq = uWave.x - length(vec2(vWP.x - uWave.z, vWP.z)), wi = smoothstep(-1.5, 1., wq), wb = smoothstep(-1., 0., wq) * exp(-max(wq, 0.) * .16) * uWave.y; if (wb > .01) {
  vec3 wc = max(.5 + .5 * cos(6.283 * (wq * .085 + vec3(.17, .84, .5))), vec3(0., .3, .42)), wa = wc * .2 * wb + smoothstep(.9, 0., abs(wq)) * .3 * uWave.y;
  #ifndef TONE_MAPPING
    wa *= .4; // on a computer the picture is still in the brightness of real light here
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * (.45 + wc * 1.1), wb) + wa; }
  gl_FragColor.rgb *= mix(uOutK, uInK, wi); airC = mix(uOutC, uInC, wi); } // a new place: its light and its air come with the ring (waveStep)
${THREE.ShaderChunk.fog_fragment.replace('fogColor', 'airC')}`;
export const world = { uWave: { value: new THREE.Vector3() }, uInK: { value: new THREE.Vector3(1, 1, 1) }, uOutK: { value: new THREE.Vector3(1, 1, 1) }, uInC: { value: new THREE.Color() }, uOutC: { value: new THREE.Color() }, uTone: { value: sheet(toneSheet) }, uBump: { value: sheet(bumpSheet) }, uRib: { value: 0 }, uRoof: { value: 7.3 }, uLamp: { value: new THREE.Color() }, uRimC: { value: new THREE.Color() }, uWet: { value: .5 }, uSpark: { value: 1 }, uRun: { value: 0 }, uPx: { value: 900 }, uBed: { value: new THREE.Vector2(12, .4) } };
function surface(o = {}, defs = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: !defs.ROAD, roughness: 1, metalness: 0, ...o }); m.defines = { ...m.defines, ...defs, ...(PHONE ? { LITE: 1 } : {}) };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, world); if (m.userData.bed) { s.uniforms.uBed = { value: new THREE.Vector2(...m.userData.bed) }; s.uniforms.uWet = { value: m.userData.wet }; s.uniforms.uSpark = { value: m.userData.spark ?? 1 }; }
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      #ifndef ROAD
      attribute vec4 aSurf; attribute vec4 aWear; attribute vec3 aUvg; varying vec4 vSurf; varying vec4 vWear; varying vec3 vTg; flat varying float vGrain;
      #endif
      varying vec3 vWP; varying vec2 vScan;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wp4 = vec4(position, 1.);
      #ifdef USE_INSTANCING
        wp4 = instanceMatrix * wp4;
      #endif
      vWP = (modelMatrix * wp4).xyz;
      #ifdef ROAD
        vScan = position.xz;
      #else
        vSurf = aSurf; vWear = aWear; vScan = aUvg.xy; vGrain = floor(aUvg.z + .5); vTg = normalMatrix * (aWear.z < .25 ? vec3(0., 0., 1.) : vec3(1., 0., 0.));
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray uTone, uBump; uniform vec3 uLamp, uRimC; uniform float uRib, uRoof, uWet, uSpark; uniform vec2 uBed; uniform float uRun; uniform vec3 uWave, uInK, uOutK, uInC, uOutC;
      #ifndef ROAD
      varying vec4 vSurf; varying vec4 vWear; varying vec3 vTg; flat varying float vGrain;
      #endif
      varying vec3 vWP; varying vec2 vScan;
      float h3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      /** Tiny crystals that flash as you move past them. */
      float glint(vec3 p, vec3 v){ vec3 c = floor(p * 34.); float a = h3(c); return step(.93, a) * smoothstep(.93, 1., fract(a * 57. + dot(v, vec3(3.1, 5.3, 4.7)) * 2.2)) * smoothstep(24., 5., distance(p, cameraPosition)); }
      float snowy = 0.;
      float lampRow(float z){ return abs(fract((z - uRib) * .1 + .5) - .5) * 10.; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      #ifdef ROAD
        vec3 spot = vec3(vScan * uBed.y, uBed.x), tone = texture(uTone, spot).rgb; tone *= tone * 4.;
        float far = texture(uTone, vec3(vScan.yx * .071 + .3, 5.)).g, side = abs(vWP.x);
        float wet = uWet * smoothstep(.34, .62, far + (dot(tone, vec3(.333)) - 1.) * -.12) * smoothstep(9., 3., side); tone = mix(tone, vec3(dot(tone, vec3(.333))), .15);
        diffuseColor.rgb *= tone * (.72 + 1.1 * far * far) * (1. - wet * .5); snowy = (1. - wet) * uSpark; float sRough = mix(.88, .06, wet), sMetal = 0., sSoft = 0., sAO = 1.; vec3 bmp = texture(uBump, spot).rgb - .5; bmp.xy *= 1. - wet * .93; sRough = clamp(sRough + bmp.z * .8, .05, 1.);
      #else
        vec3 spot = vec3(vScan, vGrain), tone = texture(uTone, spot).rgb; tone *= tone * 4.; float dirty = vWear.w, dull = dot(mix(vec3(1.), tone, dirty), vec3(.333)); tone = mix(vec3(1.), tone, dirty * (vGrain < .5 ? .55 : .85));
        float sRough = vSurf.x, sMetal = vSurf.y, sSoft = vSurf.w, sAO = vWear.x; vec3 bmp = (texture(uBump, spot).rgb - .5) * dirty;
        float muck = (1. - smoothstep(.2, .8, sAO + (dull - 1.) * .25)) * dirty; diffuseColor.rgb *= tone; sRough = clamp(sRough + bmp.z * .9 + (1. - dull) * .12, .05, 1.);
        float bare = smoothstep(.36, .56, vWear.y * .5 + (dull - 1.) * .55 + bmp.z * .8) * step(.02, vWear.y); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .35 + vec3(.12, .1, .075) * tone, bare); sRough = mix(sRough, .4, bare);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.035, .024, .02) * tone, muck * .7); sMetal *= 1. - muck * .8; sRough = mix(sRough, .9, muck * .8);
        { vec3 up3 = inverseTransformDirection(normalize(vNormal), viewMatrix); snowy = vSurf.z * smoothstep(.42, .74, up3.y + bmp.z * .7 + (dull - 1.) * .3); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .86, .95), snowy); sRough = mix(sRough, .85, snowy); sMetal *= 1. - snowy; sSoft = mix(sSoft, .6, snowy); bmp *= 1. - snowy * .6; }
      #endif`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = sRough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = sMetal;')
      .replace('#include <normal_fragment_maps>', `
      #ifdef ROAD
        normal = normalize((viewMatrix * vec4(normalize(vec3(bmp.x * 1.8, 1., bmp.y * 1.8)), 0.)).xyz);
      #else
        { vec3 tg = normalize(vTg); normal = normalize(normal + (tg * bmp.x + cross(normal, tg) * bmp.y) * (1.6 + sSoft)); }
      #endif`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
      { float ao2 = sAO * sAO; reflectedLight.indirectDiffuse *= ao2; reflectedLight.indirectSpecular *= ao2; reflectedLight.directDiffuse *= .3 + .7 * sAO; reflectedLight.directSpecular *= sAO;
        vec3 wN = inverseTransformDirection(normal, viewMatrix), wV = normalize(cameraPosition - vWP); float dz = lampRow(vWP.z), high = vWP.y; vec2 up = vec2(-vWP.x * .55, max(.3, uRoof - high)); float d2 = dot(up, up);
        float amt = (clamp(dot(wN.xy, up) * inversesqrt(d2), 0., 1.) + .14 + sSoft * .22) * 30. / (d2 + 7.) / (1. + dz * dz * .16);
        totalEmissiveRadiance += material.diffuseColor * uLamp * amt * sAO * .34;
        if (snowy > .3 && distance(vWP, cameraPosition) < 25.) totalEmissiveRadiance += vec3(.95, 1., 1.15) * glint(vWP + vec3(0., 0., uRun), wV) * snowy * 1.6;
        #if !defined(LITE) || defined(ROAD)
        vec3 R = reflect(-wV, wN); if (R.y > .02 && high < uRoof) { float t = (uRoof - high) / R.y, w = .3 + sRough * min(t, 30.) * .4, bar = smoothstep(w, 0., lampRow(vWP.z + R.z * t) - .12) * smoothstep(3.2 + w, 3.2 - w, abs(vWP.x + R.x * t)) / (.35 + w * 1.1);
          float fr = pow(1. - clamp(dot(wN, wV), 0., 1.), 4.); totalEmissiveRadiance += uLamp * bar * mix(material.specularColor, vec3(1.), fr * (1. - sRough) * .8) * (1. - sRough * .6) * sAO * 1.5; }
        #endif
        #ifdef HERO
          float rimk = pow(1. - clamp(dot(wN, wV), 0., 1.), 2.6); totalEmissiveRadiance += uRimC * rimk * (.5 + .5 * wN.y) * sAO * .8 + material.diffuseColor * (.1 + .16 * (1. - rimk)) * sAO;
        #endif
      }`).replace('#include <fog_fragment>', WAVE);
  };
  m.customProgramCacheKey = () => 'surf' + JSON.stringify(defs); return m;
}
export const solidMat = surface(), charMat = surface({}, { HERO: 1 });
export const roadMat = o => surface(o, { ROAD: 1 });
export const metalMat = charMat;
export const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: true });
export const flameT = { value: 0 };
glowMat.onBeforeCompile = s => { s.uniforms.uT = flameT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aFl; uniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat fk = aFl * aFl; transformed.x += sin(uT * 9. + position.z * 3. + aFl * 4.) * .16 * fk; transformed.z += cos(uT * 11. + position.x * 4. + aFl * 3.) * .12 * fk; transformed.y += sin(uT * 13. + position.x * 7. + position.z * 5.) * .14 * fk;'); };
// Fire: a card that turns to face you, with flames drawn by rising noise.
const fireMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, side: 2, defines: PHONE ? { LITE: 1 } : {}, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uT: flameT },
  vertexShader: `attribute vec4 aFire; attribute float aSeed; uniform float uT; varying vec2 q; varying float sd;
  #include <fog_pars_vertex>
  void main(){ q = aFire.xy; sd = aSeed; vec4 w = modelMatrix * vec4(position, 1.); vec3 d = cameraPosition - w.xyz; vec2 r = normalize(vec2(d.z, -d.x) + 1e-5); w.xz += r * q.x * aFire.z; w.y += (q.y * 1.12 - .1) * aFire.w; w.x += sin(uT * 2.3 + aSeed) * .07 * q.y * aFire.w; vec4 mvPosition = viewMatrix * w; mvPosition.xyz -= viewMatrix[1].xyz * dot(mvPosition.xyz, mvPosition.xyz) * ${BEND.toFixed(6)}; gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
  }`, fragmentShader: `varying vec2 q; varying float sd; uniform float uT;
  #include <common>
  #include <fog_pars_fragment>
  float h2(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main(){ vec2 p = vec2(q.x * 2.1 + sd, q.y * 2.4 - uT * 1.9); float a = n2(p) * .62 + n2(p * 2.2 + vec2(3., -uT * 1.5)) * .38;
  #ifndef LITE
    a = a * .84 + n2(p * 4.7 + vec2(7., -uT * 2.6)) * .16;
  #endif
    float x = q.x + (a - .5) * .85 * q.y, body = 1. - abs(x) / (.8 * pow(max(1. - q.y, 0.), .62) * smoothstep(-.05, .16, q.y) + .02); float k = body * .85 + (a - .5) * 1.5 - q.y * .5 + .16; float f = smoothstep(.0, .55, k); if (f < .01) discard;
    vec3 c = mix(vec3(.55, .035, .002), vec3(1.05, .2, .012), smoothstep(.05, .5, k)); c = mix(c, vec3(1.5, .68, .12), smoothstep(.45, 1.05, k)); f *= smoothstep(1., .75, q.y); gl_FragColor = vec4(c * f, f * .8);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #ifdef USE_FOG
    float fk = clamp((vFogDepth - fogNear) / (fogFar - fogNear), 0., 1.); gl_FragColor *= 1. - fk * fk * .85;
  #endif
  }` });
// The glow round every fairy light: one soft dot each, all drawn together. It is gone before you run past it, so it never flashes in your eyes.
const haloMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, blending: THREE.AdditiveBlending, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uT: flameT, uPx: world.uPx },
  vertexShader: `attribute vec3 tint; attribute vec2 glowy; uniform float uT, uPx; varying vec3 vC;
  #include <fog_pars_vertex>
  void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
  #include <project_vertex>
  float tw = .62 + .38 * sin(uT * (1.4 + glowy.y * 2.6) + glowy.y * 40.); vC = tint * tw * smoothstep(5., 15., -mvPosition.z); gl_PointSize = min(uPx * glowy.x / max(.5, -mvPosition.z), 420.);
  #include <fog_vertex>
  }`.replace('vec4 mvPosition = modelViewMatrix * vec4(position, 1.);', 'vec3 transformed = position;'), fragmentShader: `varying vec3 vC;
  #include <common>
  #include <fog_pars_fragment>
  void main(){ float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; float g = pow(1. - d, ${PHONE ? '3.0) * .2' : '2.6) * .62'}; gl_FragColor = vec4(vC * g, 1.);
  #ifdef USE_FOG
    float fk = clamp((vFogDepth - fogNear) / (fogFar - fogNear), 0., 1.); gl_FragColor.rgb *= 1. - fk * .9;
  #endif
  #include <colorspace_fragment>
  }` });
function halos(l) { const n = l.length, P = new Float32Array(n * 3), C = new Float32Array(n * 3), G = new Float32Array(n * 2); l.forEach(([x, y, z, c, s, r], i) => { P.set([x, y, z], i * 3); _c.set(c); C.set([_c.r, _c.g, _c.b], i * 3); G.set([s, r], i * 2); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('tint', new THREE.BufferAttribute(C, 3)); g.setAttribute('glowy', new THREE.BufferAttribute(G, 2)); g.computeBoundingSphere(); const m = new THREE.Points(g, haloMat); m.renderOrder = 3; return m; }
function fireMesh(l) { const n = l.length, P = new Float32Array(n * 12), F = new Float32Array(n * 16), S = new Float32Array(n * 4), I = []; l.forEach(([p, w, h, s], i) => { [[-1, 0], [1, 0], [1, 1], [-1, 1]].forEach(([x, y], k) => { P.set(p, (i * 4 + k) * 3); F.set([x, y, w, h], (i * 4 + k) * 4); S[i * 4 + k] = s; }); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aFire', new THREE.BufferAttribute(F, 4)); g.setAttribute('aSeed', new THREE.BufferAttribute(S, 1)); g.setIndex(I); g.computeBoundingSphere(); g.boundingSphere.radius += 2; const m = new THREE.Mesh(g, fireMat); m.renderOrder = 2; return m; }
export const tinted = o => surface(o, { HERO: 1 });

// ---------- people: a photographed skin or woven cloth, lit like everything else ----------
const pics = new THREE.TextureLoader();
export const photo = (uri, o = {}) => { if (WORKER) return null; const t = pics.load(uri); waits.push(new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = uri; })); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = PHONE ? 2 : 8; return Object.assign(t, o); };
/** kind: skin, cloth, hair, crowd or plain. a, b: the two dyes of a piece of clothing. grain: which scan gives it a weave. */
export function bodyMat(kind, o = {}, { a = 0xffffff, b = 0xffffff, grain = kind === 'cloth' ? 'cloth' : 'skin', times = [1, 1], bump = .5, rim = 1 } = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: .6, ...o }), K = kind.toUpperCase(), ca = new THREE.Color(a), cb = new THREE.Color(b); m.defines = { ...m.defines, [K]: 1, ...(PHONE ? { LITE: 1 } : {}) };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, world, { uA: { value: ca }, uB: { value: cb }, uTimes: { value: new THREE.Vector4(...times, GRAINS.indexOf(grain), bump) }, uRimK: { value: rim } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 color; varying vec4 vK; varying vec3 vWP; varying vec2 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = color; vS = uv;').replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 w = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        w = instanceMatrix * w;
      #endif
      vWP = (modelMatrix * w).xyz; }`);
    if (kind === 'leaf') { s.uniforms.uT = flameT; s.vertexShader = s.vertexShader.replace('varying vec2 vS;', 'varying vec2 vS; uniform float uT; attribute float sway;').replace('vS = uv;', 'vS = uv; { float w = uT * 1.7 + position.x * .7 + position.z * .5; transformed.xz += sway * vec2(sin(w) + .4 * sin(w * 2.7), cos(w * .8)) * .05; }'); }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray uTone, uBump; uniform vec3 uLamp, uRimC, uA, uB, uWave, uInK, uOutK, uInC, uOutC; uniform float uRib, uRoof, uRimK; uniform vec4 uTimes; varying vec4 vK; varying vec3 vWP; varying vec2 vS;`)
      .replace('#include <color_fragment>', `
      vec3 grit = vec3(0.);
      #ifndef LITE
        grit = texture(uBump, vec3(vS * uTimes.xy, uTimes.z)).rgb - .5;
      #endif
      #ifdef CLOTH
        vec3 weave = texture(uTone, vec3(vS * uTimes.xy, uTimes.z)).rgb; diffuseColor.rgb *= mix(uA, uB, vK.g) * weave * weave * 4.;
      #endif
      #if defined(CROWD) || defined(LEAF)
        diffuseColor.rgb *= vK.rgb;
      #endif`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      #ifndef LITE
        { vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 st0 = dFdx(vS), st1 = dFdy(vS); vec3 T = normalize(q0 * st1.y - q1 * st0.y + vec3(1e-7)), B = normalize(q1 * st0.x - q0 * st1.x + vec3(1e-7)); normal = normalize(normal + (T * grit.x + B * grit.y) * uTimes.w); }
      #endif`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + grit.z * .5, .08, 1.);')
      .replace('#include <aomap_fragment>', `{ float ao = vK.a;
        #ifdef CLOTH
          ao = .52 + .48 * ao;
        #endif
        reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao * ao; reflectedLight.directDiffuse *= .35 + .65 * ao; reflectedLight.directSpecular *= ao;
        #if NUM_DIR_LIGHTS > 0
          float nl = dot(normal, directionalLights[0].direction);
          #ifdef SKIN
            reflectedLight.directDiffuse += material.diffuseColor * directionalLights[0].color * vec3(.16, .045, .02) * smoothstep(-.4, .05, nl) * smoothstep(.6, .0, nl) * ao; // light that travels a little way through skin
          #endif
          #ifdef LEAF
            reflectedLight.directDiffuse += material.diffuseColor * directionalLights[0].color * vec3(.2, .24, .07) * smoothstep(.25, -.7, nl) * ao; // sun shining through leaves
          #endif
          #if defined(CLOTH) || defined(CROWD)
            reflectedLight.directDiffuse += material.diffuseColor * directionalLights[0].color * .07 * smoothstep(.2, -.8, nl) * ao;
          #endif
        #endif
        vec3 wN = inverseTransformDirection(normal, viewMatrix), wV = normalize(cameraPosition - vWP); float dz = abs(fract((vWP.z - uRib) * .1 + .5) - .5) * 10.; vec2 up = vec2(-vWP.x * .55, max(.3, uRoof - vWP.y)); float d2 = dot(up, up);
        totalEmissiveRadiance += material.diffuseColor * uLamp * (clamp(dot(wN.xy, up) * inversesqrt(d2), 0., 1.) + .2) * 10. / (d2 + 7.) / (1. + dz * dz * .16) * ao;
        float rk = pow(1. - min(abs(dot(wN, wV)), 1.), 3.); vec3 rim = uRimC * rk * (.5 + .5 * wN.y) * ao * .5 * uRimK;
        #ifdef CLOTH
          rim *= material.diffuseColor * 1.6; // woven cloth glows in its own colour
        #endif
        totalEmissiveRadiance += rim; }`).replace('#include <fog_fragment>', WAVE);
  };
  m.customProgramCacheKey = () => 'body' + K + (o.map ? 1 : 0); return m;
}

// ---------- shapes ----------
/** A box whose edges catch the light and wear first. */
const bevels = {};
/** While scenery is built for a phone, small parts are made simpler. */
export const thrift = { on: false };
function bevelled(w, h, d) {
  if (thrift.on && Math.min(w, h, d) < .12) return new THREE.BoxGeometry(w, h, d);
  const key = [w, h, d].map(v => v.toFixed(3)).join(); if (bevels[key]) return bevels[key];
  const small = Math.min(w, h, d), b = small < .06 ? 0 : Math.min(.05, small * .2), pos = [], nor = [], edge = [], half = [w / 2, h / 2, d / 2];
  const corner = (s, axis) => ({ p: [0, 1, 2].map(i => s[i] * (i === axis ? half[i] : half[i] - b)), n: [0, 1, 2].map(i => i === axis ? s[i] : 0) });
  const tri = (a, c, e, k) => { const u = [0, 1, 2].map(i => c.p[i] - a.p[i]), v = [0, 1, 2].map(i => e.p[i] - a.p[i]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], out = [0, 1, 2].reduce((t, i) => t + x[i] * (a.n[i] + c.n[i] + e.n[i]), 0); for (const q of out > 0 ? [a, c, e] : [a, e, c]) { pos.push(...q.p); nor.push(...q.n); edge.push(k); } };
  for (let ax = 0; ax < 3; ax++) { const [i, j] = [0, 1, 2].filter(k => k !== ax); for (const s of [-1, 1]) { const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, c]) => { const v = [0, 0, 0]; v[ax] = s; v[i] = a; v[j] = c; return corner(v, ax); }); tri(q[0], q[1], q[2], 0); tri(q[0], q[2], q[3], 0); } }
  if (b > .004) {
    for (let run = 0; run < 3; run++) { const [i, j] = [0, 1, 2].filter(k => k !== run); for (const a of [-1, 1]) for (const c of [-1, 1]) { const v = r => { const o = [0, 0, 0]; o[run] = r; o[i] = a; o[j] = c; return o; }, q = [corner(v(-1), i), corner(v(1), i), corner(v(1), j), corner(v(-1), j)]; tri(q[0], q[1], q[2], 1); tri(q[0], q[2], q[3], 1); } }
    for (const a of [-1, 1]) for (const c of [-1, 1]) for (const e of [-1, 1]) tri(corner([a, c, e], 0), corner([a, c, e], 1), corner([a, c, e], 2), 1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('edge', new THREE.Float32BufferAttribute(edge, 1)); return bevels[key] = g;
}
const RAYS = Array.from({ length: 12 }, (_, i) => { const y = 1 - (i + .5) / 6, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
/** Dark corners: fills a coarse grid with the shape, then looks around from every point. */
function corners(pos, P, N, out) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < pos.length; i++) { lo[i % 3] = Math.min(lo[i % 3], pos[i]); hi[i % 3] = Math.max(hi[i % 3], pos[i]); }
  const big = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), cell = Math.max(.035, big > 20 ? .3 : big / 44), n = [0, 1, 2].map(k => Math.ceil((hi[k] - lo[k]) / cell) + 1), grid = new Uint8Array(n[0] * n[1] * n[2]), stands = lo[1] > -.12 && lo[1] < .2 || big > 20;
  const id = (x, y, z) => { const a = Math.floor((x - lo[0]) / cell), b = Math.floor((y - lo[1]) / cell), c = Math.floor((z - lo[2]) / cell); return a < 0 || b < 0 || c < 0 || a >= n[0] || b >= n[1] || c >= n[2] ? -1 : a + n[0] * (b + n[1] * c); };
  for (let t = 0; t < pos.length; t += 9) {
    const u = Math.hypot(pos[t + 3] - pos[t], pos[t + 4] - pos[t + 1], pos[t + 5] - pos[t + 2]), v = Math.hypot(pos[t + 6] - pos[t], pos[t + 7] - pos[t + 1], pos[t + 8] - pos[t + 2]), k = Math.min(40, Math.ceil(Math.max(u, v) / cell) + 1);
    for (let a = 0; a <= k; a++) for (let b = 0; b <= k - a; b++) { const p = a / k, q = b / k, r = 1 - p - q, i = id(pos[t] * r + pos[t + 3] * p + pos[t + 6] * q, pos[t + 1] * r + pos[t + 4] * p + pos[t + 7] * q, pos[t + 2] * r + pos[t + 5] * p + pos[t + 8] * q); if (i >= 0) grid[i] = 1; }
  }
  for (let i = 0, j = 0; i < P.length; i += 3, j += 4) {
    let open = 0, all = 0; const nx = N[j] / 127, ny = N[j + 1] / 127, nz = N[j + 2] / 127, x = P[i] + nx * cell * 1.5, y = P[i + 1] + ny * cell * 1.5, z = P[i + 2] + nz * cell * 1.5;
    for (const [a, b, c] of RAYS) { const f = a * nx + b * ny + c * nz; if (f < .12) continue; all += f; let free = 1; for (let s = 0; s < 5; s++) { const d = cell * (.4 + s * 1.3), yy = y + b * d, g = id(x + a * d, yy, z + c * d); if ((g >= 0 && grid[g]) || (stands && yy < 0)) { free = s / 6; break; } } open += f * free; }
    out[(i / 3) * 4] = Math.round(255 * Math.min(1, big > 20 ? .5 + .62 * (all ? open / all : 1) : .16 + (all ? open / all : 1)));
  }
}

const _m = new THREE.Matrix4(), _n = new THREE.Matrix3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color(), _v = new THREE.Vector3();
/** Shares corners between triangles and packs the numbers small: about a third of the memory, and far less work per frame. */
function weld(g) {
  const n = g.attributes.position.count, A = g.attributes, P = A.position.array, N = new Int8Array(n * 4), C = new Uint16Array(n * 4), names = Object.keys(A).filter(k => k !== 'normal' && k !== 'color');
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { N[i * 4 + k] = Math.round(A.normal.array[i * 3 + k] * 127); C[i * 4 + k] = Math.round(clamp01(A.color.array[i * 3 + k]) * 65535); } C[i * 4 + 3] = 65535; }
  const hot = A.color.array.some(v => v > 1), src = { ...Object.fromEntries(names.map(k => [k, A[k]])), normal: new THREE.BufferAttribute(N, 4, true), color: hot ? A.color : new THREE.BufferAttribute(C, 4, true) };
  const cols = Object.values(src).map(a => [a.array, a.itemSize]), size = 1 << Math.ceil(Math.log2(n * 2)), table = new Int32Array(size).fill(-1), idx = new Uint32Array(n), keep = []; const fb = new Float32Array(1), ib = new Int32Array(fb.buffer);
  for (let i = 0; i < n; i++) {
    let h = 17; for (const [a, w] of cols) for (let k = 0; k < w; k++) { fb[0] = a[i * w + k]; h = Math.imul(h ^ ib[0], 0x9e3779b1); h ^= h >>> 15; } h &= size - 1;
    for (;;) { const j = table[h]; if (j < 0) { table[h] = keep.length; idx[i] = keep.length; keep.push(i); break; } const m = keep[j]; let same = true; for (const [a, w] of cols) { for (let k = 0; k < w; k++) if (a[i * w + k] !== a[m * w + k]) { same = false; break; } if (!same) break; } if (same) { idx[i] = j; break; } h = (h + 1) & (size - 1); }
  }
  const o = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(src)) { const w = a.itemSize, d = new a.array.constructor(keep.length * w); keep.forEach((m, j) => { for (let q = 0; q < w; q++) d[j * w + q] = a.array[m * w + q]; }); o.setAttribute(k, new THREE.BufferAttribute(d, w, a.normalized)); }
  o.setIndex(new THREE.BufferAttribute(keep.length < 65536 ? new Uint16Array(idx) : idx, 1)); return o;
}
/** Collects shapes and merges them into one geometry with everything the shader wants, so a whole street costs one draw call. */
export class Builder {
  constructor(seed = 1, def) { this.def = def; this.snow = 0; this.lights = []; this.parts = []; this.glow = []; this.r = rng(seed); }
  add(geo, color, p = [0, 0, 0], r = [0, 0, 0], s = 1, o = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone(); const edge = g.attributes.edge;
    const sv = Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s);
    _q.setFromEuler(_e.set(...r)); _m.compose(new THREE.Vector3(...p), _q, sv); g.applyMatrix4(_m); if (o.flat) g.computeVertexNormals();
    const pos = g.attributes.position, n = pos.count, col = new Float32Array(n * 3), f = o.glow ? null : o.m ? FINISH[o.m] : this.def && color !== 0xffb81f ? FINISH[this.def] : guess(color); _c.set(color); if (o.glow) _c.multiplyScalar((o.boost || 1) * .62);
    const j = o.glow ? 1 : 1 + (this.r() - .5) * (o.jitter ?? .16);
    for (let i = 0; i < n; i++) { col[i * 3] = _c.r * j; col[i * 3 + 1] = _c.g * j; col[i * 3 + 2] = _c.b * j; }
    if (o.paint) for (let i = 0; i < n; i++) { const c = o.paint(pos.getX(i), pos.getY(i), pos.getZ(i)); if (c != null) { _c.set(c); col.set([_c.r, _c.g, _c.b], i * 3); } }
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (!f) { const a = new Float32Array(n); if (o.fl) { g.computeBoundingBox(); const y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0; for (let i = 0; i < n; i++) a[i] = (pos.getY(i) - y0) / h * Math.min(1.4, h); } g.setAttribute('aFl', new THREE.BufferAttribute(a, 1)); }
    if (f) {
      const surf = new Uint8Array(n * 4), wear = new Uint8Array(n * 4), uvg = new Float32Array(n * 3), nor = g.attributes.normal.array, P = pos.array, T = TIMES[f.grain] * (o.fine ?? 1), L = GRAINS.indexOf(f.grain), B = v => Math.round(clamp01(v) * 255), ox = this.r() * 7, oy = this.r() * 7;
      for (let i = 0; i < n; i++) { surf.set([B(o.rough ?? f.rough), B(o.metal ?? f.metal), B(o.snow ?? this.snow), B(f.soft)], i * 4); wear.set([255, B((edge ? edge.getX(i) : .0) * f.wear), 0, B(o.dirt ?? f.dirt)], i * 4); }
      for (let t = 0; t < n; t += 3) { const a = [0, 1, 2].map(k => Math.abs(nor[t * 3 + k] + nor[t * 3 + 3 + k] + nor[t * 3 + 6 + k])), ax = a[0] > a[1] && a[0] > a[2] ? 0 : a[1] > a[2] ? 1 : 2; for (let i = t; i < t + 3 && i < n; i++) { uvg[i * 3] = P[i * 3 + (ax === 0 ? 2 : 0)] * T + ox; uvg[i * 3 + 1] = P[i * 3 + (ax === 1 ? 2 : 1)] * T + oy; uvg[i * 3 + 2] = L; wear[i * 4 + 2] = ax === 0 ? 0 : 255; } }
      g.setAttribute('aSurf', new THREE.BufferAttribute(surf, 4, true)); g.setAttribute('aWear', new THREE.BufferAttribute(wear, 4, true)); g.setAttribute('aUvg', new THREE.BufferAttribute(uvg, 3));
    }
    (o.glow ? this.glow : this.parts).push(g); return this;
  }
  box(c, p, s, r, o = {}) { return o.glow ? this.add(BOX, c, p, r, s, o) : this.add(bevelled(...s), c, p, r, 1, o); }
  cyl(c, p, rt, rb, h, r, o = {}) { return this.add(new THREE.CylinderGeometry(rt, rb, h, thrift.on ? Math.min(o.seg ?? 12, Math.max(rt, rb) < .1 ? 5 : 10) : o.seg ?? 12), c, p, r, 1, o); }
  sph(c, p, s, r, o = {}) { return this.add(thrift.on ? (o.lo ? TINY : FEW) : o.lo ? ICO : SPH, c, p, r, s, o); }
  cone(c, p, r0, h, r, o = {}) { return this.add(new THREE.ConeGeometry(r0, h, o.seg ?? 9), c, p, r, 1, o); }
  cap(c, p, r0, l, r, o) { return this.add(new THREE.CapsuleGeometry(r0, l, 4, 12), c, p, r, 1, o); }
  tor(c, p, R, t, r, o = {}) { return this.add(new THREE.TorusGeometry(R, t, 8, o.seg ?? 24, o.arc), c, p, r, 1, o); }
  lathe(c, pts, p, r, s, o) { return this.add(new THREE.LatheGeometry(pts.map(a => new THREE.Vector2(...a)), o?.seg ?? 16), c, p, r, s, o); }
  tube(c, pts, rad, o = {}) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), o.n ?? 16, rad, o.seg ?? 7), c, undefined, undefined, 1, o); }
  /** A small bulb with a soft glow round it that twinkles. size: how wide the glow is, in metres. */
  bulb(c, p, r = .05, size = .55, o = {}) { if (r) this.sph(c, p, [r, r * 1.35, r], [0, 0, 0], { glow: 1, boost: 2.6, lo: 1, ...o }); this.lights.push([...p, new THREE.Color(c).getHex(), size, this.r()]); return this; }
  /** A fire that moves: a red skin, an orange body and a yellow heart. */
  flame(p, s = 1, h = 1) { (this.fires ||= []).push([p, .62 * s, 1.55 * h * s, this.r() * 40]); return this; }
  /** Like tube, but as thick as you say at every point: fingers, trunks, limbs. */
  limb(c, pts, radii, o = {}) { if (!radii.length) radii = [radii, radii];
    const cu = new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), N = o.n ?? 26, S = o.seg ?? 14, g = new THREE.TubeGeometry(cu, N, 1, S), p = g.attributes.position;
    for (let i = 0; i <= N; i++) { const k = i / N * (radii.length - 1), a = Math.floor(k), f = k - a, e = f * f * (3 - 2 * f), r = radii[a] + ((radii[a + 1] ?? radii[a]) - radii[a]) * e, q = cu.getPointAt(i / N); for (let s = 0; s <= S; s++) { const j = i * (S + 1) + s; p.setXYZ(j, q.x + (p.getX(j) - q.x) * r, q.y + (p.getY(j) - q.y) * r, q.z + (p.getZ(j) - q.z) * r); } }
    g.computeVertexNormals(); return this.add(g, c, undefined, undefined, 1, o);
  }
  mesh(mat = solidMat, shadow = true) {
    return raise(this.data(), mat, shadow);
  }
  /** Everything as one simple shape for src/giant.js: only corners, colours, dark corners and which parts shine by themselves. */
  giant(lift = 0, size = 1) {
    const bare = (g, shine) => { const n = g.attributes.position.count, a = new Uint8Array(n * 4); if (shine) for (let i = 1; i < n * 4; i += 4) a[i] = 255; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); g.setAttribute('aG', new THREE.BufferAttribute(a, 4, true)); return g; };
    const m = mergeGeometries([...this.parts.map(g => bare(g, 0)), ...this.glow.map(g => bare(g, 1))]).scale(size, size, size).translate(0, lift, 0), g = weld(m); corners(m.attributes.position.array, g.attributes.position.array, g.attributes.normal.array, g.attributes.aG.array); this.parts = []; this.glow = []; return packed(g);
  }
  /** Everything collected so far as plain arrays, which a worker can hand over. */
  /** sliced: near things first, with a note of where every few metres begin, so that only the metres that count are drawn (see slices). */
  data(sliced) {
    const cut = []; if (sliced) { for (const g of this.parts) { g.computeBoundingBox(); g.mid = g.boundingBox.min.z + g.boundingBox.max.z; } this.parts.sort((a, b) => b.mid - a.mid); let at = 0, last = null; for (const g of this.parts) { const n = g.attributes.position.count, { min: a, max: b } = g.boundingBox; if (!last || last.z - g.mid / 2 > 2) cut.push(last = { z: g.mid / 2, from: at, n: 0, lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9] }); last.n += n; at += n; ['x', 'y', 'z'].forEach((k, i) => { last.lo[i] = Math.min(last.lo[i], a[k]); last.hi[i] = Math.max(last.hi[i], b[k]); }); } }
    const cook = (l, solid) => { if (!l.length) return null; const m = mergeGeometries(l), g = weld(m); if (solid) corners(m.attributes.position.array, g.attributes.position.array, g.attributes.normal.array, g.attributes.aWear.array); return packed(g); };
    const d = { a: cook(this.parts, true), b: cook(this.glow), fires: this.fires || [], lights: this.lights }; if (d.a) d.a.cut = cut; this.parts = []; this.glow = []; this.fires = []; this.lights = []; return d;
  }
}
/** A geometry as plain arrays, and back again. */
export function packed(g) { g.computeBoundingSphere(); const s = g.boundingSphere; return { at: Object.entries(g.attributes).map(([k, a]) => [k, a.array, a.itemSize, a.normalized]), ix: g.index.array, s: [...s.center.toArray(), s.radius] }; }
export function opened(d) { const g = new THREE.BufferGeometry(); for (const [k, a, n, z] of d.at) g.setAttribute(k, new THREE.BufferAttribute(a, n, z)); g.setIndex(new THREE.BufferAttribute(d.ix, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(...d.s), d.s[3]); if (d.cut?.length) g.userData.cut = d.cut; return g; }
const _s = new THREE.Matrix4(), _p = new THREE.Vector4();
/** A stretch of road is one big drawing. Of that the sun only draws the metres whose shadow can be seen, and the camera skips the metres behind it. */
export function slices(m) {
  const g = m.geometry, cut = g.userData.cut; if (!cut) return; const all = () => g.setDrawRange(0, Infinity);
  const only = (cam, sides) => { _s.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(m.matrixWorld); let from = -1, to = 0; for (const c of cut) { let out = sides ? 15 : 1; for (let i = 0; i < 8 && out; i++) { _p.set(i & 1 ? c.hi[0] : c.lo[0], i & 2 ? c.hi[1] : c.lo[1], i & 4 ? c.hi[2] : c.lo[2], 1).applyMatrix4(_s); out &= sides ? (_p.x < -1 && 1) | (_p.x > 1 && 2) | (_p.y < -1 && 4) | (_p.y > 1 && 8) : _p.w < 0 && 1; } if (!out) { if (from < 0) from = c.from; to = c.from + c.n; } } g.setDrawRange(Math.max(0, from), from < 0 ? 0 : to - from); };
  m.onBeforeShadow = (r, o, c, sun) => only(sun, true); m.onBeforeRender = (r, sc, cam) => only(cam, false); m.onAfterShadow = m.onAfterRender = all;
}
export function raise(d, mat = solidMat, shadow = true) {
  const mk = (p, m) => { const me = new THREE.Mesh(opened(p), m); me.castShadow = m !== glowMat && shadow; me.receiveShadow = m !== glowMat; return me; };
  const a = d.a && mk(d.a, mat), b = d.b && mk(d.b, glowMat), fire = d.fires.length && fireMesh(d.fires), bulbs = d.lights?.length && halos(d.lights), out = a || b || fire || bulbs; for (const m of [b, fire, bulbs]) if (m && m !== out) out.add(m); return out;
}
const BOX = new THREE.BoxGeometry(1, 1, 1), SPH = new THREE.SphereGeometry(1, 14, 10), ICO = new THREE.IcosahedronGeometry(1, 1), TINY = new THREE.SphereGeometry(1, 6, 4), FEW = new THREE.SphereGeometry(1, 9, 6);

export function canvasTex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
