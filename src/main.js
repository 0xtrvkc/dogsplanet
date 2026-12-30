import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Builder, solidMat, charMat, canvasTex, world, tinted, ready, flameT, PHONE, BEND } from './builder.js';
import { DOGS, PACKS, loadDog, freeDog, makeDog, dogSteps, wearScarf, poseDog, STYLES, thinner } from './choky.js';
import { obstacleMesh, KIND, SHAPES, SHARDS, info } from './thing.js';
import { PLACES, CHUNK, makeChunk, makeHalf, makeBank, paint, dropMap, giantOf } from './place.js';
import { makeGiant } from './giant.js';
import { WORLD, WORLDS, SOON } from './worlds/index.js';
import { cast } from './worlds/cast.js';
import { makeStar, makeCar, thing } from './props.js';
import { makeSheets, gapMesh, LONG } from './gaps.js';
import { makeFork, IN, WALL, CELLS } from './fork.js';
import { built, askPlace, forgetPlace } from './work.js';
import { audio } from './audio.js';
import { PACE, ABILITY, ABLE } from './pace.js';
import { makeEndings, endShapes, ease, FACE } from './ends.js';
import { board } from './board.js';
import { makeShows } from './gluta.js';

let T = WORLD.words; const POWERS = WORLD.powers, $ = id => document.getElementById(id), { damp, clamp, lerp } = THREE.MathUtils;
const LANE = 2.35, PLACELEN = 420, AHEAD = PHONE ? 5 : 6, rnd = window.__rnd || Math.random, /* a test can bring dice that always fall the same way (tools/dev/seed.mjs) */ pick = a => a[Math.floor(rnd() * a.length)];
const store = { get(k) { try { return JSON.parse(localStorage.getItem('choky.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('choky.' + k, JSON.stringify(v)); } catch { /* private mode */ } } };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- renderer ----------
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); }
catch { $('intro').textContent = 'This browser can’t show 3D, so the game can’t start here. Try Chrome, Edge, Safari or Firefox.'; $('run').hidden = true; window.tale?.end(); throw new Error('no webgl'); }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = PHONE ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, .1, 420);
scene.fog = new THREE.Fog(0xffffff, 40, 150);
const composer = PHONE ? null : new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
if (composer) { composer.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .42, .55, 1.0); bloom.materialHighPassFilter.fragmentShader = bloom.materialHighPassFilter.fragmentShader.replace(/vec4 texel = (.*);/, 'vec4 texel = $1; texel = texel.r + texel.g + texel.b < 1e4 ? clamp(texel, 0., 12.) : vec4(0.);'); composer.addPass(bloom); composer.addPass(new OutputPass()); }
let quality = PHONE ? 0 : 2, sharp = PHONE ? Math.min(1.75, (store.get('sharp') || 1.75) + .25) : 1, tall = 900;
const lens = () => { world.uPx.value = tall / (2 * Math.tan(cam.fov * Math.PI / 360)); };
function resize() { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, PHONE ? sharp : [1, 1.35, 2][quality]); renderer.setPixelRatio(pr); renderer.setSize(w, h, false); composer?.setPixelRatio(pr); composer?.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); tall = h * pr; lens(); }
addEventListener('resize', resize);

const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1), sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true; sun.shadow.mapSize.setScalar(PHONE ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: PHONE ? -10 : -16, right: PHONE ? 10 : 16, top: PHONE ? 20 : 30, bottom: -(WORLD.air.shade ?? (PHONE ? 10 : 16)), near: 1, far: 70 }); if (WORLD.air.shade) sun.shadow.camera.up.set(0, 0, -1); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
scene.add(hemi, sun, sun.target); sun.target.position.set(0, 0, -12);
const aura = new THREE.PointLight(0xffd27a, 9, 13, 1.7); scene.add(aura); // the star lights the road it flies over

const skyU = Object.fromEntries(Object.entries({ top: new THREE.Color(), mid: new THREE.Color(), low: new THREE.Color(), t: 0, disc: new THREE.Color(), dd: new THREE.Vector3(0, .3, -1), ds: .06, clouds: 1, night: 0, aurora: 0, bow: 0, show: new THREE.Vector2() }).map(([k, v]) => [k, { value: v }]));
const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), new THREE.ShaderMaterial({ side: 1, depthWrite: false, fog: false, uniforms: skyU, defines: { OCT: PHONE ? 4 : 5 },
  vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;uniform vec3 top,mid,low,disc,dd;uniform float t,ds,clouds,night,aurora,bow;uniform vec2 show;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<OCT;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
  vec3 stars(vec3 e){vec3 c=vec3(0.);vec2 q=e.xz/(1.+e.y);for(int i=0;i<2;i++){vec2 g=q*(i==0?34.:62.),k=floor(g),f=fract(g)-.5;float r=h(k+float(i)*17.);vec2 o=(vec2(h(k+3.1),h(k+7.7))-.5)*.6;float l=length(f-o),tw=.6+.4*sin(t*(1.+r*3.)+r*40.);if(r>.62){float b=(r-.62)*2.6;c+=mix(vec3(.75,.85,1.2),vec3(1.2,1.,.75),h(k+9.))*b*tw*(smoothstep(.09,.0,l)+(r>.95&&i==0?.16*smoothstep(.4,0.,l)+.7*smoothstep(.035,0.,min(abs(f.x-o.x),abs(f.y-o.y)))*smoothstep(.38,0.,l):0.));}}return c;}
${WORLD.skyShow}
  void main(){vec3 e=normalize(d),S=normalize(dd);float y=max(e.y,0.),g=max(dot(e,S),0.);vec3 c=mix(low,mid,smoothstep(0.,.24,y));c=mix(c,top,smoothstep(.1,.75,y));
  float face=ds>.004?smoothstep(cos(ds),cos(ds*.9),dot(e,S)):0.; // below that both edges are the same number, and some graphics cards then paint the whole sky as if it were the sun
  c+=disc*(pow(g,6.)*.1+pow(g,40.)*.16+pow(g,420.)*.5)+disc*face*mix(4.,1.5-.5*fbm(e.xy*26.),night); // haze round the sun or moon, then the disc itself
  if(e.y>0.&&night>.01)c+=stars(e)*night*smoothstep(.02,.3,e.y)*(1.-face);
  if(aurora>.01&&e.y>.04){float a=atan(e.x,-e.z);for(int i=0;i<3;i++){float fi=float(i),b=.2+fi*.13+.09*sin(a*2.3+t*.13+fi*2.)+.05*sin(a*5.1-t*.21+fi),q=e.y-b,ray=.55+.45*n(vec2(a*16.+fi*9.,t*.5));float k=smoothstep(-.012,.012,q)*exp(-max(q,0.)*(6.5+fi))*ray*n(vec2(a*2.+t*.06,fi*5.));c+=mix(vec3(.1,1.,.55),vec3(.62,.25,1.),smoothstep(0.,.24,q))*k*1.25*aurora;}}
  if(e.y>.015){vec2 q=e.xz/(e.y+.13)*.95+vec2(t*.006,0.);float k=fbm(q),l=fbm(q+S.xz*.22);float cover=smoothstep(.47,.78,k)*smoothstep(.015,.2,e.y);vec3 lit=mix(mix(low,mid,.35)*.72,disc*.55+low*.5,clamp((k-l)*2.6+.55,0.,1.));c=mix(c,lit,cover*clouds);}
  if(bow>.01){float r=length(vec2(e.x,e.y+.2)/max(.05,-e.z)),k=(r-.86)/.17;if(k>0.&&k<1.&&e.z<0.){vec3 w=clamp(abs(fract(vec3(.98-k*.8)+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);c=mix(c,c*.6+w*.75,bow*.6*smoothstep(0.,.2,k)*smoothstep(1.,.8,k)*smoothstep(-.02,.1,e.y));}}
  if(show.y>0.&&e.z<-.2&&e.y>0.)c=skyShow(c,e.xy/-e.z,show.x,show.y); // straight ahead is 0, 0
  gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); sky.frustumCulled = false; sky.renderOrder = 1; /* last, so that clouds are only worked out where nothing stands in front of them */ scene.add(sky);
// What shiny things reflect: this place's sky, with its lamps hanging in it.
const pmrem = new THREE.PMREMGenerator(renderer), envs = {};
let dome; // the little room that is photographed for it
function envFor(M) {
  if (envs[M.id]) return envs[M.id].texture; const C = (h, k = 1) => new THREE.Color(h).multiplyScalar(k), v = { top: C(M.sky[0], 1.3), mid: C(M.sky[1], 1.3), low: C(M.sky[2], 1.15), disc: C(M.disc[0], .6), dd: new THREE.Vector3(...M.disc[1]), ds: M.disc[2] * 1.5, clouds: .6, night: 0, aurora: M.aurora || 0, bow: 0, t: 3 };
  if (!dome) {
    const s = new THREE.Scene(), m = sky.material.clone(), g = new THREE.Mesh(new THREE.CircleGeometry(49, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial()), lamp = new THREE.MeshBasicMaterial(); m.uniforms = Object.fromEntries(Object.entries(v).map(([k, value]) => [k, { value }])); m.toneMapped = false; s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), m)); g.position.y = -2; s.add(g);
    for (let i = -3; i < 4; i++) for (const x of [-3, 0, 3]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.2, .4, .4), lamp); l.position.set(x, 6, i * 7 + 2); s.add(l); } dome = { s, m, g, lamp };
  }
  for (const k in v) dome.m.uniforms[k].value = v[k]; dome.g.material.color.copy(C(M.ground, .6)); dome.lamp.color.copy(C(M.lamp[0], 6));
  return (envs[M.id] = pmrem.fromScene(dome.s, .02)).texture;
}

// ---------- actors ----------
/** Every dog there is, in the order they stand on the menu. Only a few of them are made at a time (heroes): the one who runs (hero), the one who just left, and his neighbours in the row. */
const order = Object.keys(DOGS), heroes = {}, made = () => Object.values(heroes), tags = {}, homes = {}, homeOf = id => homes[id] ||= cast.makeHome(DOGS[id].name);
/** Makes a dog whose body is loaded. long: from nose to tail, in metres. here: 1 on the planet, 0 out of sight, between them while he jumps. from: which side he comes from. */
function birth(id, h = makeDog(id)) { const g = h.dog.geo; g.computeBoundingBox(); h.long = (g.boundingBox.max.z - g.boundingBox.min.z) * h.dog.size; h.here = 0; h.from = 1; h.root.visible = false; scene.add(h.root); return heroes[id] = h; }
const saved = DOGS[store.get('dog')] ? store.get('dog') : order[0], lead = await loadDog(saved).then(() => saved, () => loadDog(order[0]).then(() => order[0])); // without a connection a dog who is a file of his own can't come
let hero = birth(lead); hero.here = 1; hero.root.visible = true; const star = makeStar(), sleigh = cast.makeRide(), puller = cast.makePuller(), santa = cast.makeVisitor(PHONE ? 2 : 4), planet = cast.makePlanet(WORLD);
puller.root.rotation.y = Math.PI; sleigh.visible = puller.root.visible = santa.root.visible = false; scene.add(star.root, sleigh, puller.root, santa.root, planet);
const car = makeCar(); car.root.visible = false; scene.add(car.root); let home = homeOf(hero.dog.id); const balloons = cast.makeBalloons(), chasers = [0, 1, 2].map(() => cast.makeChaser()), backstage = [balloons, ...chasers.map(c => c.root)]; for (const c of chasers) c.root.rotation.y = Math.PI; for (const o of [home, ...backstage]) o.visible = false; scene.add(home, ...backstage);
// ---------- instanced things: treats, paw prints, sparks ----------
const dummy = new THREE.Object3D(), FN = 260;
/** What lies on the road. A world may give it a name, a picture for the counter and colours of its own (`treat` in its index.js): each one on the road then has one of them, and all are still one drawing. */
const TREAT = { name: 'treats', loose: 0xd98a3c, glow: [0xffb060, .16], ...WORLD.treat }, HUES = TREAT.hues?.map(h => new THREE.Color(h).multiplyScalar(TREAT.bright || 1)), PUFFS = TREAT.hues?.map(h => [h, h, 0xffffff]), PAINT = TREAT.hues?.map(h => '#' + h.toString(16).padStart(6, '0')); let hue = 0;
if (WORLD.treat) { $('treatIcon').innerHTML = TREAT.icon; $('treats').ariaLabel = TREAT.name; for (const e of document.querySelectorAll('.treatName')) e.textContent = TREAT.name; }
const [treatMesh, treatFar] = [0, 1].map(far => { const b = new Builder(2); WORLD.treatShape(b, far); const mat = tinted({ emissive: TREAT.glow[0], emissiveIntensity: TREAT.glow[1] }), m = new THREE.InstancedMesh(b.mesh(mat).geometry, mat, FN); if (HUES) m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(FN * 3).fill(1), 3); m.frustumCulled = false; m.castShadow = !far; scene.add(m); return m; });
const pawPic = canvasTex(128, 128, c => { c.clearRect(0, 0, 128, 128); c.shadowColor = '#ffd060'; c.shadowBlur = 12; c.fillStyle = '#fff4c8'; for (let k = 0; k < 2; k++) { c.beginPath(); c.ellipse(64, 84, 25, 21, 0, 0, 7); c.fill(); for (const [x, y, a] of [[28, 58, -.5], [49, 34, -.15], [79, 34, .15], [100, 58, .5]]) { c.beginPath(); c.ellipse(x, y, 11, 15, a, 0, 7); c.fill(); } } });
// Brown's jet: one bent tube, shaped on the graphics card. It is solid, so nothing behind it is drawn twice.
const PEE = [0xffd21f, 0xffe25a, 0xf5b80a], jet = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 9, 30, true), new THREE.ShaderMaterial({ fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), t: { value: 0 }, flow: { value: 0 }, pee: { value: 0 }, from: { value: new THREE.Vector3() }, far: { value: new THREE.Vector3() } }, vertexShader: `uniform float t, pee; uniform vec3 from, far; varying vec3 q;
  #include <common>
  #include <fog_pars_vertex>
  void main(){ float k = 1. - uv.y, r = mix(.1, .42, k) * (1. + .17 * sin(k * 34. - t * 24.) + .1 * sin(k * 71. - t * 31.)); q = vec3(uv.x, k, normal.y * 0. + normal.z);
  vec3 transformed = vec3(mix(from.x + sin(pee) * .26, sin(pee - k) * far.x, k), from.y * (1. - k) + 4. * far.y * k * (1. - k) + .05, from.z - far.z * k) + vec3(position.x, position.z, 0.) * r;
  #include <project_vertex>
  #include <fog_vertex>
  }`, fragmentShader: `uniform float t, flow; varying vec3 q;
  #include <common>
  #include <fog_pars_fragment>
  void main(){ if (q.y > flow) discard; float s = sin(q.x * 25. + sin(q.y * 9. - t * 9.) * 1.6) * .5 + .5, w = smoothstep(.72, 1., s) * .75 + smoothstep(.8, 1., q.y) * .35; vec3 c = mix(vec3(.93, .5, .015), vec3(1., .74, .06), smoothstep(-.7, .6, q.z)); gl_FragColor = vec4(mix(c, vec3(1., .96, .66), min(1., w)), 1.);
  #include <colorspace_fragment>
  #include <fog_fragment>
  }` })); jet.frustumCulled = false; jet.visible = false; scene.add(jet);
// and what it leaves in the snow
const puddles = [], puddleMesh = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf7c81e, transparent: true, opacity: .8, depthWrite: false }), 60); puddleMesh.frustumCulled = false; puddleMesh.count = 0; scene.add(puddleMesh);
// the marks the tyres of Tco's car leave
const skids = [], skidMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .56).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1c2440, transparent: true, opacity: .5, depthWrite: false }), 60); skidMesh.frustumCulled = false; skidMesh.count = 0; scene.add(skidMesh);
// Jasmine under the snow: the heap that moves along with him, and the row of small ones he leaves behind
const heapShape = (n, m, rough) => { const g = new THREE.SphereGeometry(1, n, m, 0, 2 * Math.PI, 0, Math.PI * .56), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + rough * (Math.sin(x * 7 + z * 3) * Math.sin(z * 6 - x * 2 + 1) + .5 * Math.sin(x * 13 + y * 9 - z * 11)); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; }, heapMat = new THREE.MeshStandardMaterial({ color: WORLD.air.heap[0], roughness: .85, emissive: WORLD.air.heap[1], emissiveIntensity: .1 });
const heap = new THREE.Mesh(heapShape(30, 12, .07), heapMat); heap.castShadow = heap.receiveShadow = true; heap.visible = false; scene.add(heap);
/** A world can give him a hiding place of its own instead of the heap: makeDen in its cast. Made with the other things of his ability. */
let den = null; const denOf = id => id === 'jasmine' && cast.makeDen ? (den ||= (d => { scene.add(d.root); return d; })(cast.makeDen(DOGS[id]))).root : null;
const heaps = [], heapMesh = new THREE.InstancedMesh(heapShape(10, 5, .1), heapMat, 24); heapMesh.frustumCulled = false; heapMesh.receiveShadow = true; heapMesh.count = 0; scene.add(heapMesh);
// Jinny's quick feet: every dash to the side leaves see-through copies of him behind, of glowing blue glass and in the pose he was in, and streaks of speed. Each copy is his bare body in one drawing, without the layers of hair.
const COPIES = 8, STEP = .78, LAST = .42, DASHES = calm ? 0 : 6, copies = [], dash = { t: 9, from: 0, x: 0, lane: 0 };
// The light is added to what is behind it, which also gets a little darker, or the blue would be lost on snow.
const glass = o => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, toneMapped: false, ...o });
const copyMat = () => glass({ uniforms: { a: { value: 0 } }, vertexShader: `varying vec3 n, v;
  #include <common>
  #include <skinning_pars_vertex>
  void main(){
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 p = modelViewMatrix * vec4(transformed, 1.); n = normalMatrix * objectNormal; v = -p.xyz; gl_Position = projectionMatrix * p; }`, fragmentShader: `uniform float a; varying vec3 n, v;
  void main(){ float rim = 1. - abs(dot(normalize(n), normalize(v))); gl_FragColor = vec4(mix(vec3(.08, .3, 1.), vec3(.6, .85, 1.), smoothstep(.3, .9, rim)) * (.62 + 1.1 * rim * rim), .5 + rim * .3) * a; }` });
const dashMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), glass({ side: THREE.DoubleSide, uniforms: { a: { value: 0 }, side: { value: 1 } }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float a, side; varying vec2 q; void main(){ float l = side > 0. ? q.x : 1. - q.x, k = a * l * l * (1. - abs(q.y * 2. - 1.)); gl_FragColor = vec4(vec3(.5, .74, 1.) * k, k * .55); }' }), Math.max(1, DASHES)); dashMesh.frustumCulled = false; dashMesh.visible = false; dashMesh.renderOrder = 3; scene.add(dashMesh);
function copyStep(dt, k) {
  if (k < .02 || S.dead || hero.dog.id !== 'jinny') { for (const g of copies) g.visible = false; dashMesh.visible = false; dash.t = 9; dash.x = dash.from = S.x; dash.lane = S.lane; return; } const sk = hero.skin.skeleton;
  if (copies.of !== hero.skin) { for (const g of copies.splice(0)) { scene.remove(g); g.material.dispose(); g.skeleton.dispose(); } copies.of = hero.skin; for (let i = 0; i < COPIES; i++) { const m = new THREE.SkinnedMesh(hero.skin.geometry, copyMat()), own = new THREE.Skeleton(sk.bones, sk.boneInverses); own.update = () => {}; own.computeBoneTexture(); m.bindMode = THREE.DetachedBindMode; m.bind(own, new THREE.Matrix4()); m.frustumCulled = false; m.renderOrder = 3; m.visible = false; m.userData.age = 9; scene.add(m); copies.push(m); } }
  dash.t += dt; for (const g of copies) g.userData.age += dt; if (S.lane !== dash.lane) { dash.lane = S.lane; dash.t = 0; dash.from = dash.x = S.x; }
  // One at every STEP of the way to the side, however many frames that took.
  const side = Math.sign(S.x - dash.x); if (Math.abs(S.x - dash.x) >= STEP) { hero.root.updateMatrixWorld(true); sk.update(); while (Math.abs(S.x - dash.x) >= STEP) { const g = copies.pop(); copies.unshift(g); g.skeleton.boneMatrices.set(sk.boneMatrices); g.skeleton.boneTexture.needsUpdate = true; g.position.x = dash.x - S.x; g.userData.age = 0; dash.x += side * STEP; } }
  for (const g of copies) { const f = g.userData.age / LAST; g.visible = f < 1; if (g.visible) { g.position.z = f * .9; g.material.uniforms.a.value = (1 - f) ** 1.4 * k; } }
  dashMesh.visible = DASHES > 0 && dash.t < LAST; if (!dashMesh.visible) return; const to = Math.sign(S.x - dash.from) || 1, long = Math.max(0, Math.abs(S.x - dash.from) - .3), u = dashMesh.material.uniforms; u.a.value = (1 - dash.t / LAST) * k; u.side.value = to;
  for (let i = 0; i < DASHES; i++) { const l = Math.max(.01, long * (.75 + (i * .37) % .5)); dummy.position.set(S.x - to * (.3 + l / 2), S.y + .2 + i * .2, i % 2 ? -.25 : .3); dummy.rotation.set(0, 0, 0); dummy.scale.set(l, .05 + (i % 3) * .03, 1); dummy.updateMatrix(); dashMesh.setMatrixAt(i, dummy.matrix); } dashMesh.instanceMatrix.needsUpdate = true;
}
const pawMesh = (() => { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(.62, .62).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: pawPic, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(1.5, 1.15, .5) }), 60); m.frustumCulled = false; scene.add(m); return m; })();
const SPN = 260, sparks = Array.from({ length: SPN }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), c: new THREE.Color(), s: 1, g: 9 })); let spI = 0;
const sparkMesh = (() => { const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.05, 1), new THREE.MeshStandardMaterial({ roughness: .5, emissive: 0xffffff, emissiveIntensity: .12 }), SPN); m.frustumCulled = false; m.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(m); return m; })();
const _col = new THREE.Color(), tmpC = new THREE.Color(), tmpV = new THREE.Vector3();
function burst(x, y, z, n, color, sp = 4, size = 1, grav = 9) { for (let i = 0; i < n; i++) { const k = spI = (spI + 1) % SPN, s = sparks[k]; s.life = .5 + rnd() * .5; s.p.set(x, y, z); s.v.set((rnd() - .5) * sp * 2, rnd() * sp, (rnd() - .5) * sp * 2); s.s = size * (.6 + rnd() * .8); s.g = grav; s.c.set(Array.isArray(color) ? pick(color) : color); } }
const SNOWY = WORLD.air.puff, SMOKE = [0xf4f6ff, 0xdfe4f2, 0xeef0fa], GOLDEN = [0xffd24a, 0xfff0b0, 0xffb030], CONFETTI = [0xff4a4a, 0xffd24a, 0x4ad47a, 0x5ab0ff, 0xffffff];
// falling snow, moved entirely by the graphics card
const flakes = (() => {
  const n = PHONE ? 420 : 1300, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a.set([rnd() * 34, rnd() * 14, rnd() * 56], i * 3); s.set([.03 + rnd() ** 3 * .07, rnd()], i * 2); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('k', new THREE.BufferAttribute(s, 2));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: flameT, run: world.uRun, px: world.uPx, c: { value: new THREE.Color(1, 1, 1) }, fall: { value: 0 }, amt: { value: 1 }, blow: { value: 0 }, x: { value: 0 } },
    vertexShader: 'attribute vec2 k;uniform float run,px,fall,amt,t,blow,x;varying float a;void main(){vec3 p=position;p.x=mod(p.x+sin(t*(.6+k.y)+k.y*30.)*.5+blow-x,34.)-17.+x;p.y=mod(p.y-fall*(.7+k.y*.6),14.)-.3;p.z=mod(p.z+run*.94,56.)-50.;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;float d=-v.z;gl_PointSize=min(px*k.x*(.8+amt*.25)/max(d,.6),26.);a=step(k.y,amt)*smoothstep(.6,2.4,d)*smoothstep(50.,24.,d)*.85;}',
    fragmentShader: 'uniform vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5);float k=smoothstep(.5,.12,r)*a;if(k<.02)discard;gl_FragColor=vec4(c,k);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false; m.renderOrder = 4; scene.add(m); return m;
})();
// solid pieces of whatever just burst
const DBN = 200, bits = Array.from({ length: DBN }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Vector3(), s: new THREE.Vector3(), c: new THREE.Color() })); let dbI = 0;
const bitMesh = (() => { const b = new Builder(8); b.box(0xffffff, [0, 0, 0], [.26, .26, .26], [0, 0, 0], { m: 'snow', jitter: 0 }); const m = new THREE.InstancedMesh(b.mesh(solidMat).geometry, solidMat, DBN); m.frustumCulled = false; m.castShadow = true; m.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(m); return m; })();
function shatter(x, y, z, cols, n = 26, sp = 6) { for (let i = 0; i < n; i++) { const k = dbI = (dbI + 1) % DBN, q = bits[k]; q.life = 1.5 + rnd() * .6; q.p.set(x + (rnd() - .5) * 1.7, y + (rnd() - .4) * 1.2, z + (rnd() - .5) * .8); q.v.set((rnd() - .5) * sp * 1.7, 2.5 + rnd() * sp, -rnd() * sp * 1.6 - 2); q.r.set(rnd() * 14 - 7, rnd() * 14 - 7, rnd() * 14 - 7); q.s.set(.5 + rnd() * 1.1, .35 + rnd() * .8, .4 + rnd() * 1); q.c.set(pick(cols)); } }
function bitStep(dt, dz) { let n = 0; for (let i = 0; i < DBN; i++) { const q = bits[i]; if (q.life > 0) { q.life -= dt; q.v.y -= 21 * dt; q.p.addScaledVector(q.v, dt); q.p.z += dz; if (q.p.y < .12 && q.v.y < 0) { q.p.y = .12; q.v.y *= -.42; q.v.x *= .7; q.v.z *= .7; q.r.multiplyScalar(.6); } dummy.position.copy(q.p); dummy.rotation.set(q.r.x * q.life, q.r.y * q.life, q.r.z * q.life); dummy.scale.copy(q.s).multiplyScalar(Math.min(1, q.life * 3)); dummy.updateMatrix(); bitMesh.setColorAt(n, q.c); bitMesh.setMatrixAt(n++, dummy.matrix); } } packUp(bitMesh, n); }
/** Draws only the pieces that are alive, packed together. One always stays, so the graphics card has met them before the first bang. */
function packUp(m, n) { if (!n) { dummy.scale.setScalar(0); dummy.updateMatrix(); m.setMatrixAt(0, dummy.matrix); } if (n || m.count > 1) m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; m.count = Math.max(1, n); }
function sparksStep(dt, dz) { let n = 0; for (let i = 0; i < SPN; i++) { const s = sparks[i]; if (s.life > 0) { s.life -= dt * (s.g < 2 ? .4 : 1); s.v.y -= s.g * dt; if (s.g < 2) s.v.y = Math.max(s.v.y, -.9); s.p.addScaledVector(s.v, dt); s.p.z += dz * .6; dummy.position.copy(s.p); const w = s.v.length(), k = s.s * Math.min(1, s.life * 3); dummy.lookAt(tmpV.copy(s.p).add(s.v)); dummy.scale.set(k * .85, k * .85, k * (.85 + w * .1)); dummy.updateMatrix(); sparkMesh.setColorAt(n, s.c); sparkMesh.setMatrixAt(n++, dummy.matrix); } } packUp(sparkMesh, n); }

// ---------- something in the sky at round scores ----------
/** Every world has its own (sky.js in its folder). It is painted into the sky that is drawn anyway, and only worked out while it is on. */
const ROUND = [1e3, 5e3, 1e4, 25e3], SHOW = 8, party = { t: 0, on: false }, roundAt = n => ROUND[n] ?? (n - ROUND.length + 1) * 5e4;
function showStep(dt) {
  if (mode === 'run' && S.open <= 0 && !S.dead && S.score >= roundAt(S.round)) { while (S.score >= roundAt(S.round + 1)) S.round++; pop(roundAt(S.round++).toLocaleString('en') + '!', '#ffe08a', true); audio.cheer(); note('something in the sky'); if (!party.on) { party.on = true; party.t = 0; } }
  if (party.on && (party.t += dt) > SHOW) party.on = false; skyU.show.value.set(party.t, party.on ? Math.min(1, party.t * 2, (SHOW - party.t) / 1.5) * (1 - S.storm) * (calm ? .5 : 1) : 0);
}
/** Something enormous on the horizon of every place. */
const giant = makeGiant(scene);
// ---------- the rainbow wave ----------
/** A ring of light that rolls out from him over the whole world: for his ability, a present and a new place. It is worked out in the colours of what is drawn anyway (WAVE in src/builder.js), so it adds no drawing. A second one waits until the first has gone, so that it never flickers. */
const WAVEFAR = 64, wave = { r: -1, x: 0, to: null }, was = { l: new THREE.Color(), fog: new THREE.Color() }, L1 = new THREE.Color(), L2 = new THREE.Color();
/** About how bright and what colour the light is, for comparing two places. */
const lightOf = (out, sun, si, sky, hi) => { out.set(sky).multiplyScalar(hi * .9 + .3); return out.add(tmpC.set(sun).multiplyScalar(si * .3)); };
/** M: the place that begins. Then the ring brings its light and its air along: inside it is the new place already, outside still the old one. */
function makeWave(x, M) { if (wave.r >= 0) return; wave.r = 0; wave.x = x; wave.to = M; if (M) { lightOf(was.l, look.sun, look.si, look.hs, look.hi); was.fog.copy(look.fog); } }
const ratio = (out, a, b, k) => { const f = (p, q) => lerp(1, clamp((p / Math.max(q, .01)) ** (quality > 0 ? 1 : .55), .4, 2.5), k); /* on a phone the colours are already those of the screen here */ out.value.set(f(a.r, b.r), f(a.g, b.g), f(a.b, b.b)); };
function airStep() {
  const M = wave.r >= 0 && wave.to, F = scene.fog.color, as = quality > 0 ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace, k = M ? 1 - Math.min(1, Math.max(0, wave.r / WAVEFAR - .55) / .4) : 0, { uInK, uOutK, uInC, uOutC } = world;
  if (M) { lightOf(L1, look.sun, look.si, look.hs, look.hi); ratio(uOutK, was.l, L1, k); ratio(uInK, lightOf(L2, M.sun[0], M.sun[1], M.hemi[0], M.hemi[2]), L1, k); } else { uInK.value.set(1, 1, 1); uOutK.value.set(1, 1, 1); }
  for (const [u, c] of [[uInC, M && tmpC.set(M.fog)], [uOutC, M && was.fog]]) { L2.copy(F); if (c) L2.lerp(c, k); L2.getRGB(u.value, as); }
}
function waveStep(dt) { if (wave.r >= 0 && (wave.r += dt * 34) > WAVEFAR) wave.r = -1; world.uWave.value.set(wave.r, wave.r < 0 ? 0 : (calm ? .5 : 1) * Math.min(1, wave.r / 3) * (1 - wave.r / WAVEFAR), wave.x); airStep(); }

// ---------- light on the road: red means dodge, gold means a bark will do ----------
const patchTex = (a, b) => canvasTex(64, 64, c => { const r = c.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, `rgba(${a},.95)`); r.addColorStop(.55, `rgba(${a},.6)`); r.addColorStop(1, `rgba(${b},0)`); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
const redMat = new THREE.MeshBasicMaterial({ map: patchTex('255,60,50', '255,40,40'), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, color: new THREE.Color(.95, .3, .28), opacity: .5 }), goldMat = redMat.clone(), patchGeo = new THREE.PlaneGeometry(3, 3.4).rotateX(-Math.PI / 2); goldMat.map = patchTex('255,214,90', '255,180,30'); goldMat.color.setRGB(1, .95, .8); goldMat.opacity = .8; goldMat.toneMapped = false;
// All red patches are one drawing and all golden ones another, however many obstacles stand on the road. They lie under everything else that is see-through.
const patches = [redMat, goldMat].map(m => { const o = new THREE.InstancedMesh(patchGeo, m, 64); o.frustumCulled = false; o.renderOrder = -1; o.count = 0; o.visible = false; scene.add(o); return o; });
function layPatches() {
  const n = [0, 0]; dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); for (const e of ents) { const k = +e.woof; if (!e.patch.visible || n[k] >= 64) continue; dummy.rotation.y = lie(e.lane * LANE, .03, e.d); dummy.updateMatrix(); patches[k].setMatrixAt(n[k]++, dummy.matrix); }
  for (const g of S?.gaps || []) for (const l of g.miss) if (n[0] < 64) { dummy.rotation.y = lie(l * LANE, .03, g.a - 1.5); dummy.updateMatrix(); patches[0].setMatrixAt(n[0]++, dummy.matrix); }
  patches.forEach((o, k) => { o.count = n[k]; o.visible = n[k] > 0; if (n[k]) o.instanceMatrix.needsUpdate = true; });
}
// "WOOF!" in a comic burst: what to say to things that a bark clears away
const barkPic = canvasTex(256, 176, c => {
  const burst = (k, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 28; i++) { const t = i / 28 * 2 * Math.PI, r = i % 2 ? .77 : 1 - (i % 4 ? .07 : 0); c[i ? 'lineTo' : 'moveTo'](128 + Math.cos(t) * (122 * r * k), 88 + Math.sin(t) * (84 * r * k)); } c.closePath(); c.fill(); };
  const draw = () => { c.clearRect(0, 0, 256, 176); c.lineJoin = 'round'; burst(1, '#7a1420'); burst(.92, '#ffffff'); burst(.84, '#ffd02e'); c.save(); c.translate(128, 92); c.rotate(-.1); c.font = '800 62px Grandstander, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 13; c.strokeStyle = '#ffffff'; c.strokeText('WOOF!', 0, 0, 186); c.fillStyle = '#c0151f'; c.fillText('WOOF!', 0, 0, 186); c.restore(); };
  draw(); document.fonts?.load('800 62px Grandstander').then(() => { draw(); barkPic.needsUpdate = true; }).catch(() => 0);
});
const marks9 = Array.from({ length: 9 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: barkPic, transparent: true, depthWrite: false, fog: false, toneMapped: false })); s.visible = false; s.renderOrder = 5; scene.add(s); return s; }), REACH = () => 9 + S.v * .1;
const waves = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.25, .6), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.visible = false; scene.add(m); return m; });
const shieldFx = new THREE.Mesh(new THREE.SphereGeometry(1.15, 28, 18), new THREE.ShaderMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { k: { value: 1 } }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float k;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);gl_FragColor=vec4(vec3(.35,1.3,.6)*f*k,1.);}' })); shieldFx.visible = false; scene.add(shieldFx);
// Rainbow light means a present, and nothing else in the game has it: a soft violet glow behind it, a thin beam up into the sky and a ring on the road.
const rainbow = (part, more) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, side: THREE.DoubleSide, toneMapped: false, defines: { [part]: 1 }, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), t: flameT, k: { value: 1 } }, vertexShader: `varying vec2 q; varying float rim;
  #include <common>
  #include <fog_pars_vertex>
  void main(){ q = uv; vec3 transformed = position;
  #include <project_vertex>
  rim = 1. - abs(dot(normalize(normalMatrix * normal), normalize(-(modelViewMatrix * vec4(position, 1.)).xyz)));
  #include <fog_vertex>
  }`, fragmentShader: `varying vec2 q; varying float rim; uniform float t, k;
  #include <common>
  #include <fog_pars_fragment>
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float a; vec3 c;
  #ifdef BEAM
    c = mix(hue(q.y * 1.6 - t * .5), vec3(1.), .25); a = pow(max(0., 1. - q.y), 1.) * .68 * smoothstep(1., .2, rim) * smoothstep(.2, .4, q.y);
  #endif
  #ifdef RING
    float r = length(q - .5) * 2., w = fract(t * .9); c = mix(hue(atan(q.y - .5, q.x - .5) / 6.2832 + t * .4), vec3(1.), .2); a = smoothstep(.1, 0., abs(r - .78)) + smoothstep(.09, 0., abs(r - w)) * (1. - w); a = min(1., a) * step(r, 1.) * .55 * k;
  #endif
  #ifdef TRAIL
    c = mix(hue(q.x * .82), vec3(1.), .1 * pow(1. - q.y, 6.)); c *= c * 1.05; a = smoothstep(0., .1, q.x) * smoothstep(1., .9, q.x) * smoothstep(0., .07, q.y) * pow(1. - q.y, 1.1) * .94 * k;
  #endif
    gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
  }` }), auraParts = [[new THREE.CylinderGeometry(.42, .42, 8, 16, 1, true).translate(0, 4, 0), rainbow('BEAM'), -1.4], [new THREE.PlaneGeometry(2.3, 2.3).rotateX(-Math.PI / 2), rainbow('RING'), -1.34]];
// Nearly every ability pulls a rainbow behind him that follows every step to the side and every jump, and fades away. It is one flat strip, so it costs next to nothing.
const TRAIL = { rows: 30, long: 4.6, wide: .62 }, trail = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 1, TRAIL.rows - 1), rainbow('TRAIL')), boost = new THREE.Mesh(auraParts[1][0], rainbow('RING')), steps = []; trail.frustumCulled = false; trail.renderOrder = 3; boost.renderOrder = 4; trail.visible = boost.visible = false; scene.add(trail, boost); { const u = trail.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i)); }
function rainbowTrail(dt) {
  const on = S.zoom > .7 && !S.dead && hero.dog.id !== 'brown' && hero.dog.id !== 'jasmine' && hero.dog.id !== 'jinny' && !shows.of(hero.dog.id)?.still, wide = TRAIL.wide, k = trail.material.uniforms.k, y = S.y + (S.power.sleigh > 0 ? .5 : .42); k.value = on ? Math.min(1, k.value + dt * 5) : Math.max(0, k.value - dt * 1.5); if (!trail.visible && !on) { k.value = 0; steps.length = 0; return; }
  if (!steps.length || S.D - steps[0].d > .1) { steps.unshift({ d: S.D, x: S.x + Math.sin(S.drift), y }); if (steps.length > 70) steps.pop(); } trail.visible = k.value > 0; const p = trail.geometry.attributes.position; let j = 0, w = wide;
  for (let i = 0; i < TRAIL.rows; i++) { const back = i / (TRAIL.rows - 1) * TRAIL.long, d = S.D - back; while (j < steps.length - 1 && steps[j].d > d) j++; const a = steps[j], b = j ? steps[j - 1] : { d: S.D + 1e-4, x: S.x, y }, f = clamp((d - a.d) / Math.max(1e-4, b.d - a.d), 0, 1), x = a.x + (b.x - a.x) * f, h = Math.max(.07, a.y + (b.y - a.y) * f - back * .06 + Math.sin(time * 7 - back * 2.2) * .035 * Math.min(1, back)); w = wide * (.62 + .38 * Math.min(1, back)); p.setXYZ(i * 2, x - w, h, back + .15); p.setXYZ(i * 2 + 1, x + w, h, back + .15); }
  p.needsUpdate = true; const b = (ABLE - S.zoom) / .55; boost.visible = on && b < 1; if (boost.visible) { boost.position.set(S.x, S.y + .08, .2); boost.scale.setScalar(.6 + b * 2.6); boost.material.uniforms.k.value = 1 - b; }
}
const TWINKLE = [0xffffff, 0xd8b0ff, 0xffe9a0];
const badge = new THREE.SpriteMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, map: canvasTex(256, 256, c => {
  const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(96,30,220,.95)'); g.addColorStop(.4, 'rgba(120,50,240,.72)'); g.addColorStop(1, 'rgba(190,130,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
}) });
function powerMesh(id) { const g = new THREE.Group(), b = new Builder(id.length); WORLD.powerShape(id, b); const m = b.mesh(charMat); m.scale.setScalar(1.95); g.add(m); const s = new THREE.Sprite(badge); s.scale.set(3, 3, 1); s.position.z = -.75; s.renderOrder = 5; g.add(s); for (const [geo, mat, y] of auraParts) { const o = new THREE.Mesh(geo, mat); o.position.set(0, y, y < -1.35 ? -.9 : 0); o.renderOrder = 4; g.add(o); } return g; }

// ---------- state ----------
// ---------- the way he takes ----------
/** The places in shuffled order, like a pack of cards that is remembered between runs: none comes back until all have been. */
const ids = PLACES.map(p => p.id), deck = (store.get('road') || []).filter(id => ids.includes(id)), byId = id => PLACES.find(p => p.id === id);
function draw(not) { let id = deck.find(id => !not.includes(id)); if (!id) { const l = ids.slice(); for (let i = l.length; --i > 0;) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } l.sort((a, b) => not.includes(a) - not.includes(b)); deck.push(...l); id = l[0]; } return byId(id); }
/** first: where this run begins. coming: the place after the last one that is laid out. */
let first = draw([]), coming = null, other = null; // other: what the second arm leads to where the road splits next
const way = makeFork(scene), bank = makeBank(), wayPost = thing(5, WORLD.wayShape, WORLD.id === 'christmas' ? .9 : 0), lie = (x, y, d) => way.at(dummy.position, x, y, d), sheets = makeSheets(scene, LANE, lie, dummy);
const opening = askPlace(PLACES.indexOf(first));
let mode = 'menu', S, chunks = [], ents = [], treats = [], paws = [], powers = [], pool = {}, last = 0, time = 0, shake = 0, cur = null;
const taught = new Set(store.get('taught') || []), HEARTS = 3;
function fresh() {
  return { D: 0, v: 12, lane: 0, x: 0, y: 0, vy: 0, slide: 0, jump: 0, duck: 0, inv: 0, hearts: HEARTS, treats: 0, chain: 0, best: 0, score: 0, phase: 0, jumpBuf: 0, slideBuf: 0, tum: 0,
    nextRow: 70, row: 0, safe: 0, pend: null, rows: [], power: {}, scarf: false, nextPower: 5, event: null, eventT: 0, nextEvent: 640, nextChunk: -CHUNK, nextFork: 700, gaps: [], nextGap: PACE.gaps.first, noMove: 0, warned: false, sunk: 0,
    gap: 20, bx: 0, by: 1.5, bt: 0, pawD: 20, pawS: 1, dead: null, open: 0, zoom: 0, charge: 0, legs: [{ M: first, from: 0 }], seen: new Set(), tellT: 0, idleT: 9, talkI: 0, laneT: 9, laneFrom: 0, counts: 0, lastMult: 1, woof: 0, woofCd: 0, woofHit: 0, lastStep: 0, sx: 0, drop: 0, blow: 0, fall: 0, storm: 0, zooms: 0, spin: 0, swing: 0, long: 0, front: 0, boom: 0, putt: 0, turn: 1, vx: 0, skidD: 0, drift: 0, pee: 0, flow: 0, puddleD: 0, blur: 0, round: 0, dig: 0, zag: 0, hide: 0, heapD: 0, dinners: 0, noDinner: 0, mend: 0, mended: 0, calm: 0, mile: 1000, face: 0, faceTo: 1 };
}
const placeAt = d => { const l = S.legs; let i = l.length - 1; while (i > 0 && l[i].from > d) i--; return l[i].M; };
// Only the place he is in and the next one are kept. The rest are shaped again when their turn comes, so any number of places costs the same.
function bring(M) {
  if (M.here) return; M.here = 'coming'; const k = PLACES.indexOf(M), still = () => M.here === 'coming';
  askPlace(k).then(async () => {
    if (!still()) return; const jobs = [() => paint(M, 'road'), () => paint(M, 'verge'), () => { roomFor(2); envFor(M); }];
    const ready = (make, key) => { let g; jobs.push(() => { g = make(); const l = []; g.traverse(m => { if (m.isMesh || m.isPoints) l.push(m); }); chores.unshift(...l.map(m => () => still() && prime(g, m)), () => still() && (pool['c' + M.id + key] ||= []).push(g)); }); };
    for (let v = 0; v < 3; v++) ready(() => makeChunk(M, v), v); if (splits() && (M === coming || M === other)) { const arm = M === coming ? 1 : -1; ready(() => makeHalf(M, arm), 'half' + arm); }
    jobs.push(() => { if (giantOf(M)) prime(new THREE.Mesh(giantOf(M), giant.mesh.material)); }); chores.unshift(...jobs.map(f => () => still() && f()), () => { if (still()) M.here = 'ready'; });
  });
}
/** A new run begins in the next place of the pack. If that is not here yet, in one that is. */
function moveOn() { if (deck.includes(first.id) && first.here) return; const l = [S.legs.at(-1).M, coming, cur, first].filter(M => M?.here === 'ready'); first = l.find(M => deck.includes(M.id)) || l[0] || first; if (first === coming) coming = null; }
function letGo(M) { if (!M.here) return; M.here = null; forgetPlace(PLACES.indexOf(M)); for (const v of [0, 1, 2, 'half1', 'half-1']) delete pool['c' + M.id + v]; dropMap(M); envs[M.id]?.dispose(); delete envs[M.id]; }
/** Does the road split at the end of the last place that is laid out? */
const splits = () => S.legs.at(-1).from + PLACELEN >= S.nextFork;
/** Lets go of places that are behind him, and sends for the next one, or for two where the road will split. Never for the one he is still in: he would see it again at once, and its pictures would be kept twice as long. */
function travel() {
  const last = S.legs.at(-1).M; if (!cur || cur === last) coming ||= draw([last.id, cur?.id, other?.id]); if (coming && splits()) other ||= draw([last.id, cur?.id, coming.id]); const keep = new Set([coming, other, cur, last, ...chunks.map(c => c.M)]);
  for (const M of PLACES) if (M.here && !keep.has(M) && look.env !== M.id) letGo(M); if (!S.dead || mode !== 'run') for (const M of [coming, other]) if (M) bring(M);
}
function clearWorld() { dropGaps(); way.reset(); wayPost.removeFromParent(); bank.mesh.removeFromParent(); sky.rotation.y = 0; skids.length = puddles.length = heaps.length = 0; for (const c of chunks) free(c.g, 'c' + c.g.userData.key); for (const e of ents) freeEnt(e); for (const p of powers) free(p.o, 'p' + p.id); chunks = []; ents = []; treats = []; paws = []; powers = []; }
function take(key, make, to = way.road) { const l = pool[key], o = l?.length ? l.pop() : make(); to.add(o.root || o); return o; }
function free(o, key) { (o.root || o).removeFromParent(); (pool[key] ||= []).push(o); }
function freeEnt(e) { free(e.o, e.key); }
const addChunk = (M, v, d, k) => { const c = { M, d: d + CHUNK / 2, k, g: take('c' + M.id + v, () => typeof v === 'number' ? makeChunk(M, v) : makeHalf(M, k), k ? way.arms[k] : way.group(d + 1)) }; chunks.push(c); under(c); return c; }, turnOf = d => Math.floor(((d / CHUNK) % 3 + 3) % 3);
/** While there are holes the ground is drawn before everything else (src/gaps.js). */
function under(c) { const [road, land] = c.g.children, o = S?.gaps.length ? -2 : 0; road.renderOrder = (land.isMesh ? land : land.children[0]).renderOrder = o; }
function dropGaps() { if (!S) return; for (const g of S.gaps) for (const o of g.pits) free(o, 'gap' + g.long); S.gaps = []; chunks.forEach(under); }
/** Free road before a corner, in metres: about two and a half seconds to look and choose. */
const room4 = F => Math.max(42, PACE.speed(F) * 2.4);
/** No row stands closer to the next corner than this. */
const rowsEnd = () => { if (way.f) return way.f.side ? Infinity : way.f.F - room4(way.f.F); const F = S.legs.at(-1).from + PLACELEN; return splits() && S.nextChunk <= F ? F - room4(F) : Infinity; };
/** A string of treats from metre a to b. There are no rows near a corner, so these make up for the treats of the rows that are missing. */
const string = (lane, a, b, step = 2.2) => { for (let d = a; d < b; d += step) treats.push({ x: lane * LANE, y: .75, d, w: d * .2 }); };
/** The road splits at metre F: the first stretch of each arm at once, and the ones behind it when he is closer (forkStep), or a computer would have too much to draw. The sign stands across, straight ahead. */
function split(F) { const f = way.open(F, pick([-1, 1])); f.M = { 1: coming, '-1': other }; for (const k of [-1, 1]) addChunk(f.M[k], 'half' + k, F, k); f.cells = 1; bank.set(placeAt(F - 1)); way.road.add(wayPost, bank.mesh); string(0, F - room4(F) + 16, F - 36); for (const k of [-1, 1]) string(k, F - 32, F - 8); S.nextFork = F + 700; }
/** Now it counts: he turns. */
function takeTurn(f) {
  f.side = f.pick || f.star; f.from = S.D; if (f.late) for (const l of [paws, skids, puddles, heaps]) for (let i = l.length; i--;) if (l[i].d > f.F - IN) l.splice(i, 1); /* they lie where he won't come by any more */ hide($('way')); audio.whoosh(); S.legs.push({ M: f.M[f.side], from: f.F }); const not = f.M[-f.side], i = deck.indexOf(not.id); if (i >= 0) deck.push(...deck.splice(i, 1)); /* the other place waits at the end of the pack */ coming = other = null;
  for (const c of chunks) if (!c.k) c.keep = f.F + CHUNK + 6; S.nextChunk = f.F + CHUNK * (CELLS + !PHONE); S.nextRow = f.end + Math.max(28, S.v * 1.4); string(0, f.late ? f.end : f.F - 1, f.end + 20); S.safe = 0; S.pend = null; S.calm = Math.max(S.calm, 1); S.lane = 0; S.laneT = 9; S.bt = 0; // the first row behind the corner is an easy one
}
SHARDS.way = SHARDS.gap = SNOWY;
/** Nobody chose: the end of the road is an obstacle like any other, so it costs a heart, or the scarf, or it starts a full ring. After that he goes where the star goes. While something carries him he follows the star at once, because then nothing can hurt him. */
function hitWall(f) { hurt({ id: 'way', lane: S.x / LANE, z: S.D - f.F - 9.4, I: {} }); f.hit = true; if (S.dead) { S.v = -20; hide($('way')); } /* he bounces back, so that the ending has room */ else takeTurn(f); }
function chooseWay(k) { const f = way.f; if (f.pick !== k) audio.near(); f.pick = k; $('way').dataset.pick = k; if (!doing()) { S.lane = k; S.laneT = 9; } }
function forkStep() {
  const f = way.f; if (!f) return; if (!f.side && !S.dead) {
    const near = S.D > f.F - room4(f.F) + 1 && !S.rows.some(r => r.d > S.D - 1);
    if (near && !f.ask) { f.ask = true; const w = $('way'), name = k => (T.PLACENAMES?.[f.M[k].id] || [f.M[k].name])[0]; w.dataset.pick = 0; w.children[0].textContent = name(-1); w.children[2].textContent = name(1); w.children[1].textContent = touch ? 'Swipe!' : '← or →'; for (const i of ['toast', 'place', 'teach']) hide($(i)); show(w); S.tellT = 0; tell(pick(T.WAYTALK)); }
    if (S.D > f.F - 120 && f.cells < CELLS + !PHONE) { for (const k of [-1, 1]) addChunk(f.M[k], turnOf(f.F + f.cells * CHUNK), f.F + f.cells * CHUNK, k); f.cells++; }
    if (S.D >= f.F - IN && (f.pick || doing() || S.power.flight > 0 || S.power.sleigh > 0)) takeTurn(f); else if (S.D >= f.F + WALL) hitWall(f);
  }
  if (S.dead) hide($('way')); if (f.side && !f.over && S.D > f.end) { f.over = true; wayPost.removeFromParent(); for (let i = chunks.length; i--;) if (chunks[i].k === -f.side) { free(chunks[i].g, 'c' + chunks[i].g.userData.key); chunks.splice(i, 1); } travel(); }
  if (f.side && S.D > f.F + CHUNK + 8 && !chunks.some(c => c.keep)) { way.close(); bank.mesh.removeFromParent(); for (const c of chunks) c.k = 0; }
}
function fillChunks() { while (S.nextChunk < S.D + CHUNK * AHEAD && !(way.f && !way.f.side)) { if (S.nextChunk >= S.legs.at(-1).from + PLACELEN && splits() && coming && other && (window.__manual || coming.here === 'ready' && other.here === 'ready') && !way.f && !S.dead && !(S.rows.at(-1)?.d > S.nextChunk - room4(S.nextChunk) + 1)) { coming.here = other.here = 'ready'; split(S.nextChunk); break; } if (S.nextChunk >= S.legs.at(-1).from + PLACELEN && coming && (coming.here === 'ready' || window.__manual)) { coming.here = 'ready'; S.legs.push({ M: coming, from: S.nextChunk }); coming = null; } /* if the next place is not here yet, this one goes on a little longer */ addChunk(placeAt(S.nextChunk + 1), turnOf(S.nextChunk), S.nextChunk, 0); S.nextChunk += CHUNK; } }

const ANIMALS = cast.animals;
/** Draws from a list like cards from a shuffled pack: everything turns up, in no fixed order, and never the same thing twice running. */
const packs = {}; function deal(key, list) { const p = packs[key] ||= { left: [], last: null }; if (!p.left.length) { p.left = list.slice(); for (let i = p.left.length; --i > 0;) { const j = Math.floor(rnd() * (i + 1)); [p.left[i], p.left[j]] = [p.left[j], p.left[i]]; } if (list.length > 1 && p.left.at(-1) === p.last) p.left.unshift(p.left.pop()); } return p.last = p.left.pop(); }
const choose = (M, kind) => deal(M.id + kind, M[kind]), shapeOf = id => deal(id, Array.from({ length: SHAPES[id] }, (_, i) => i));
/** Does he touch what he is passing? Over something low, a jump counts as soon as he comes down behind the middle of it. */
const bumps = e => e.kind === 'low' ? S.y < .55 && !(S.y > 0 && S.vy < 0 && e.z > .3) : e.kind === 'high' ? S.slide <= 0 : true;
function spawn(id, lane, d, shape) {
  const I = info(id), animal = !!I.animal, v = animal ? '' : shape ?? shapeOf(id), key = 'e' + id + v, woof = !!I.bark, o = take(key, () => animal ? ANIMALS[id][0]() : obstacleMesh(id, v), way.group(d));
  const e = { key, woof, id, I, mover: I.mover, animal, kind: I.kind, lane, d, o, patch: { visible: true }, t: 0, depth: I.depth ?? (I.mover ? 1 : .5) }, r = o.root || o, [w, h = w, l = w] = [I.size?.[v || 0] ?? 1].flat(); r.position.set(lane * LANE, 0, S.D - d); r.rotation.set(0, 0, 0); r.scale.set(w, h, l); ents.push(e); return e;
}
const JUMP = 9.8, GRAV = 27, AIR = 2 * JUMP / GRAV;
/** A line of treats. low: along the arc of a jump over something. high: close to the ground, for sliding. */
function lay(lane, d, type) { const n = 6, v = S.v; for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) / n; let y = .75, dd = d + (i - 2.5) * 1.75; if (type === 'low') { const t = (k + .5) * AIR; dd = d + (t - AIR / 2) * v; y = .75 + JUMP * t - GRAV * t * t / 2; } else if (type === 'high') y = .5; treats.push({ x: lane * LANE, y, d: dd, w: i * .4 }); } }
/** One hole, or two side by side, from metre a on. */
function dig(a, long, miss, safe) { S.gaps.push({ a, b: a + long, long, miss, safe, pits: miss.map(l => { const o = take('gap' + long, () => gapMesh(long), way.group(a + 1)); o.position.set(l * LANE, 0, S.D - a); return o; }) }); chunks.forEach(under); }
/** A stretch where lanes are missing: one hole after the other, with whole road between them. The star's lane is always there, and the next one is never more than one lane away. False if there is no room for it now. */
function addGaps() {
  const G = PACE.gaps, d = S.nextRow, all = [-1, 0, 1], long = LONG[S.v > 23 ? 1 : 0], n = Math.max(1, Math.round(G.parts(d) + rnd() - .5)), corner = splits() ? S.legs.at(-1).from + PLACELEN : 1e9, end = corner - room4(corner) - 12; if (S.event || S.nextEvent < d + 60 || S.pend || d + long > end) return false;
  let a = d; for (let i = 0; i < n && a + long <= end; i++) {
    const lone = rnd() < G.two(a), sets = lone ? all.map(l => all.filter(q => q !== l)) : all.map(l => [l]), fit = sets.filter(m => all.some(l => !m.includes(l) && Math.abs(l - S.safe) <= 1)), mid = !lone && rnd() < G.middle(a), miss = pick(mid ? [[0]] : fit.filter(m => lone || m[0]).concat(fit).slice(0, fit.length)), left = all.filter(l => !miss.includes(l)), near = left.filter(l => Math.abs(l - S.safe) <= 1);
    S.safe = pick(near.length ? near : left); dig(a, long, miss, S.safe); S.rows.push({ d: a - 1, safe: S.safe, full: false }, { d: a + long, safe: S.safe, full: false, hold: true });
    string(S.safe, a - 6, a + long - 2, 2.6); const M = placeAt(a), other = left.find(l => l !== S.safe), at = a + long * (.45 + rnd() * .2);
    if (rnd() < G.things(a)) { if (other !== undefined) { const kind = pick(['tall', 'tall', 'low', 'high']); spawn(choose(M, kind), other, at); } else if (rnd() < .6) { const how = rnd() < .5 ? 'low' : 'high'; spawn(choose(M, how), S.safe, at); S.rows.splice(-1, 0, { d: at, safe: S.safe, full: true, how }); } }
    a += long + S.v * G.breath(a) * (S.calm > 0 ? PACE.calm : 1);
  }
  S.row++; S.nextRow = a; S.noMove = a + 22; S.nextGap = a + G.rest(a) + rnd() * 120; return true;
}
/** The hole that is under a lane at metre d, if there is one. */
const holeAt = (lane, d) => S.gaps.find(g => d > g.a + .4 && d < g.b - .3 && g.miss.includes(lane));
/** Something that carried him lets go: he comes down in a lane that is there. */
function comeDown() { const g = holeAt(S.lane, S.D) || holeAt(S.lane, S.D + S.v * .8); if (g) { S.lane = g.safe; S.laneT = 9; } }
function gapStep(dt) {
  const G = S.gaps; if (!G.length) return sheets.step(G, S.D); for (const g of G) for (const o of g.pits) o.position.z = S.D - g.a; sheets.step(G, S.D);
  if (G[0].b < S.D - 9) { const g = G.shift(); for (const o of g.pits) free(o, 'gap' + g.long); if (!G.length) chunks.forEach(under); return; } if (S.dead) return;
  if (!S.warned && G[0].a - S.D < S.v * 2.6 && S.open <= 0) { S.warned = true; toast(...T.GAPS.warn); S.tellT = 0; tell(pick(T.GAPS.talk)); }
  if (S.sunk) { S.sunk += dt; S.y = -15 * S.sunk * S.sunk; if (S.sunk > .72) { S.sunk = 0; lose({ id: 'gap', lane: S.lane, z: 0, I: {} }); } return; }
  // the lane he is heading for counts, so that he can cross a missing one from one side to the other
  const g = S.y <= .001 && Math.abs(S.x - S.lane * LANE) < 1 && holeAt(S.lane, S.D); if (!g || S.zoom > 0 || S.power.flight > 0 || S.power.sleigh > 0) return; if (S.inv > 0 && !S.tum) return comeDown();
  if (ability()) { burst(S.x, .6, 0, 26, CONFETTI, 5); toast(T.ABILITY.name, 'Just in time. Back on the road!'); return; } // a full ring saves him by itself
  S.sunk = .001; S.vy = 0; S.slide = 0; S.tum = 1.1; S.inv = 2; S.chain = 0; S.jumpBuf = S.slideBuf = 0; audio.yip(); audio.whoosh(); burst(S.x, .2, 0, 20, SNOWY, 4, 1.4, 5); hero.shake = 0;
}
const LESSONS = ['tall', 'low', 'high', 'bark'], MOVE = WORLD.move;
function addRow() {
  if (S.nextRow > S.nextGap && !(way.f && !way.f.over) && (pool.gaps || window.__manual) && addGaps()) return;
  const M = placeAt(S.nextRow), d = S.nextRow, gap = Math.max(15, S.v * PACE.gap(d) * (S.calm > 0 ? PACE.calm : 1)), after = S.rows.at(-1)?.full, lanes = [-1, 0, 1]; S.row++; const easy = S.calm > 0; if (easy) S.calm--;
  let mover = S.pend; S.pend = null; if (S.row > 7 && !mover && S.nextRow > S.noMove && rnd() < PACE.mover(d)) S.pend = { lane: pick(lanes) };
  // the star's lane is always clear, and never more than one lane from where it was
  let opts = lanes.filter(l => Math.abs(l - S.safe) <= 1 && (!mover || l !== mover.lane) && (!S.pend || l !== S.pend.lane)); if (!opts.length) { S.pend = null; opts = lanes.filter(l => Math.abs(l - S.safe) <= 1 && (!mover || l !== mover.lane)); }
  const turn = opts.filter(l => l !== S.safe); if (turn.length && rnd() < PACE.turn(d)) opts = turn; S.safe = pick(opts.length ? opts : [S.safe]);
  const row = { d, safe: S.safe, full: false }, open = []; let lure = null;
  if (S.row <= 4 && LESSONS.some(k => !taught.has(k))) {
    const k = LESSONS[S.row - 1]; row.teach = k; S.pend = null; if (k === 'tall') { S.safe = row.safe = 1; const id = choose(M, 'tall'); for (const l of lanes) if (l !== row.safe) spawn(id, l, d); lure = [row.safe, 'line']; }
    else { row.full = true; S.safe = row.safe = 0; const id = k === 'bark' ? WORLD.barkRow : pick(M[k]); for (const l of lanes) spawn(id, l, d); lure = [0, k === 'high' ? 'high' : 'low']; }
  } else if (!mover && !S.pend && !after && !easy && rnd() < PACE.act(d)) { // no clear lane: jump or slide. Never twice running, so there is always time to land
    row.full = true; if (rnd() < 1 - PACE.turn(d)) { const id = choose(M, 'low'); for (const l of lanes) spawn(id, l, d); lure = [pick(lanes), 'low']; }
    else { row.how = rnd() < .5 ? 'low' : 'high'; for (const l of lanes) spawn(choose(M, l === row.safe ? row.how : rnd() < .5 ? 'tall' : row.how), l, d); lure = [row.safe, row.how]; }
  }
  else for (const l of lanes) {
    if (mover?.lane === l) { spawn(choose(M, 'movers'), l, d); continue; } if (l === row.safe || S.pend?.lane === l) continue; if (rnd() > PACE.fill(d)) { open.push(l); continue; }
    const q = rnd(), id = choose(M, q < .38 ? 'low' : q < .66 ? 'high' : 'tall'); spawn(id, l, d); if (KIND[id] !== 'tall' && (!lure || rnd() < .5)) lure = [l, KIND[id]];
  }
  if (!lure || rnd() < .12) lure = [open.length && rnd() < .6 ? pick(open) : row.safe, 'line'];
  lay(lure[0], d, lure[1]); if (rnd() < .35 && lure[1] === 'line') lay(lure[0], d + gap * .5, 'line'); S.rows.push(row);
  if (S.row >= S.nextPower) { S.nextPower = S.row + Math.round(PACE.presents(d)) + Math.floor(rnd() * 4); const id = S.hearts < HEARTS && d > S.noDinner && rnd() < PACE.dinner(d) ? 'dinner' : deal('power', Object.keys(POWERS).filter(p => p !== 'dinner')); if (id === 'dinner') S.noDinner = d + PACE.rest(++S.dinners); if (id !== 'scarf' || !S.scarf) powers.push({ id, o: take('p' + id, () => powerMesh(id), way.group(d)), d: d + gap * .5, x: pick(lanes) * LANE }); }
  S.nextRow += gap;
}

// ---------- interface ----------
const timers = {}; function show(el, ms) { el.classList.add('on'); clearTimeout(timers[el.id]); if (ms) timers[el.id] = setTimeout(() => el.classList.remove('on'), ms); }
const hide = el => { clearTimeout(timers[el.id]); el.classList.remove('on'); }, SAYS = ['toast', 'place', 'teach', 'cap', 'way'];
function toast(t, g, bad) { hide($('place')); const e = $('toast'); e.children[0].textContent = t; e.children[1].textContent = g; e.classList.toggle('bad', !!bad); show(e, 2600); }
function showPlace(M) { hide($('toast')); const s = document.createElement('small'); const [name, sub] = T.PLACENAMES?.[M.id] || [M.name, M.sub]; s.textContent = sub; $('place').replaceChildren(name, s); show($('place'), 2800); }
const touch = matchMedia('(pointer: coarse)').matches || PHONE; document.body.classList.toggle('touch', touch);
const HEART = '<svg viewBox="0 0 32 30"><path d="M16 28C6 20 2 15 2 9.500 2 5 5.400 2 9.300 2c2.800 0 5.200 1.500 6.700 4 1.500-2.500 3.900-4 6.700-4C26.600 2 30 5 30 9.500c0 5.500-4 10.500-14 18.500z"/></svg>', SCARF = `<svg viewBox="0 0 32 30" class="scarf"><title>${POWERS.scarf.name}</title><path d="M5 7c6 5 16 5 22 0l1 7c-3 2-6 3-9 3.500L21 28h-7l-1-10C10 17.500 6 16 4 14z"/></svg>`;
function heartsUI() { $('hearts').innerHTML = Array.from({ length: HEARTS }, (_, i) => HEART.replace('<svg', `<svg class="${i < S.hearts ? '' : 'lost'}"`)).join('') + (S.scarf ? SCARF : ''); $('hearts').setAttribute('aria-label', `${S.hearts} of ${HEARTS} hearts`); wearScarf(hero, S.scarf); }
const ui = {}, setText = (id, v) => { if (ui[id] !== v) { ui[id] = v; $(id).textContent = v; } };
/** The numbers of the dog who runs, from pace.js. S.zoom counts down the seconds of his ability. */
const able = () => ABILITY[hero.dog.id], mult = () => Math.min(5, 1 + Math.floor(S.chain / 25));
function hud() {
  setText('treats', S.treats.toLocaleString('en')); setText('scoreN', Math.floor(S.score).toLocaleString('en')); setText('mult', mult() > 1 ? `×${mult()}` : '');
  const on = Object.keys(S.power).filter(k => S.power[k] > 0), key = on.join(); if (ui.pk !== key) { ui.pk = key; $('powers').innerHTML = on.map(k => `<div class="pw" style="--c:#${POWERS[k].color.toString(16).padStart(6, '0')}">${POWERS[k].name}<i id="p_${k}"></i></div>`).join(''); } for (const k of on) $('p_' + k).style.transform = `scaleX(${S.power[k] / POWERS[k].time})`;
  const cv = Math.round((S.zoom > 0 ? S.zoom / ABLE : S.charge) * 100); if (ui.ch !== cv) { ui.ch = cv; $('zoom').style.setProperty('--k', cv + '%'); $('zoom').classList.toggle('ready', S.charge >= 1); } const m = mult(); if (m > S.lastMult) { pop('×' + m, '#ffe08a', true); audio.power(); } S.lastMult = m;
}
function tell(line, force) { if (!line || mode === 'menu' || (!force && S.tellT > 0)) return false; const [w, t] = line, c = $('cap'); c.children[0].textContent = T.WHO[w][0]; c.children[0].style.color = T.WHO[w][1]; c.children[1].textContent = t; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); const len = 1500 + t.length * 38; show(c, len); S.tellT = len / 1000 * .85; S.idleT = 5 + rnd() * 4; audio.voice(w); return true; }
function pop(t, color = '#ffe08a', big) { const p = $('pop'); p.textContent = t; p.style.color = color; p.className = ''; void p.offsetWidth; p.className = big ? 'go big' : 'go'; }
function talkStep(dt) {
  S.tellT -= dt; S.idleT -= dt; S.laneT += dt; if (S.dead) return; while (S.counts < T.COUNTS.length && S.treats >= T.COUNTS[S.counts][0]) { const [n, w, t] = T.COUNTS[S.counts++]; pop(n.toLocaleString('en') + ' ' + TREAT.name, '#ffe08a', true); audio.cheer(); burst(S.x, 2, -1, 30, CONFETTI, 5, 1.2, 3); tell([w, t], true); }
  const e = S.tellT <= 0 && ents.find(e => !S.seen.has(e.id) && !e.gone && e.d > S.D + 8 && e.d < S.D + 34); if (e) { S.seen.add(e.id); tell(pick(T.SIGHT[e.id] || T.IDLE)); } else if (S.idleT <= 0) { const L = T.PLACETALK[cur?.id] || T.IDLE; tell(S.talkI++ % 4 === 3 ? pick(T.IDLE) : L[(S.talkI - 1 + (S.seed || 0)) % L.length]); }
}
function screen(id) { for (const s of ['menu', 'board', 'howto', 'over', 'pause']) $(s).hidden = s !== id; document.body.dataset.screen = id || ''; }
let introI = 0; const introStep = () => { $('intro').textContent = T.INTRO[introI]; }; introStep(); setInterval(() => { if (mode !== 'menu') return; $('intro').style.opacity = 0; setTimeout(() => { introI = (introI + 1) % T.INTRO.length; introStep(); $('intro').style.opacity = 1; }, 500); }, 6500);
function bestLine() { const b = store.get('best'), l = b ? [['Best score', b.score], ['Most ' + TREAT.name, b.treats], ['Farthest', b.far && b.far.toLocaleString('en') + ' m']].filter(x => x[1]) : []; $('best').replaceChildren(...l.map(([t, n]) => { const s = document.createElement('span'), v = document.createElement('b'); v.textContent = n.toLocaleString('en'); s.append(v, t); return s; })); }
// the choice of worlds: every world in worlds/list.js gets a card with a picture of it, right on the menu. The pictures are in the page already (build.mjs), nothing of another world is loaded or drawn for them
function worldCards() {
  const el = (tag, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
  $('worlds').replaceChildren(...WORLDS.map(w => { const b = el('button', '', 'world'), here = w.id === WORLD.id; b.append(el('i', '', 'w-' + w.id), el('b', w.name), el('span', w.sub)); b.classList.toggle('chosen', here); b.setAttribute('aria-pressed', here); b.onclick = () => { audio.init(); audio.power(); here ? $('run').focus() : goToWorld(w); }; return b; }), el('p', `${SOON.name}: ${SOON.sub.toLowerCase()}`, 'soon'));
}
worldCards(); { const l = $('worlds'), c = l.querySelector('.chosen'), a = l.getBoundingClientRect(), b = c.getBoundingClientRect(); l.scrollTo(b.left - a.left - (a.width - b.width) / 2, b.top - a.top - (a.height - b.height) / 2); } // the chosen one is in view, also in a long list
/** Another world is another page. Until it has arrived its picture fills the screen, so a tap is answered at once. */
let leaving = false;
function goToWorld(w) { if (leaving) return; leaving = true; store.set('world', w.id); const g = $('going'); g.children[0].className = 'w-' + w.id; g.children[2].textContent = w.name; g.children[3].textContent = w.sub; g.hidden = false; setTimeout(() => { location.href = window.SITE ? w.path : w.file; }, 60); }
addEventListener('pageshow', e => { if (e.persisted) { leaving = false; $('going').hidden = true; store.set('world', WORLD.id); } }); // back again with the browser's own button
/** What everybody says changes with the dog: the same lines with his name in them, and some that are only his. */
function useDog(id) {
  if (up && hero.dog.id !== id) store.set('dog', id); hero = heroes[id];
  const d = hero.dog; T = { ...JSON.parse(JSON.stringify(WORLD.words).replaceAll('Choky', d.name)), ...WORLD.words.ONLY[id] }; audio.pitch = d.voice; introI = 0; introStep(); for (const e of document.querySelectorAll('.dogName')) e.textContent = d.name; $('howEnd').textContent = T.HOWEND; for (const e of document.querySelectorAll('.abilityName')) e.textContent = T.ABILITY.name; for (const e of document.querySelectorAll('.abilityHow')) e.textContent = T.ABILITY.how; $('zoom').setAttribute('aria-label', `${T.ABILITY.name} ${T.ABILITY.how}`);
  $('whoName').textContent = d.name; mark(id);
}
/** On the menu only the chosen dog is really there, running on the little planet. All the others are pictures in a row, which costs nothing to draw, so there can be any number of them. Tap one, swipe over the planet or use the arrow keys, and the two change places. */
for (const id of order) { const d = DOGS[id], b = tags[id] = document.createElement('button'), pic = document.createElement('i'), n = document.createElement('span'), [x, y, z] = d.photo, at = (c, k) => ((c * k - .5) / (k - 1) * 100).toFixed(1) + '%'; b.className = 'tag'; pic.className = 'p-sit-' + id; pic.style.backgroundSize = z * 100 + '% auto'; pic.style.backgroundPosition = at(x, z) + ' ' + at(y, z * 760 / 700); n.textContent = d.name; b.append(pic, n); b.title = WORLD.words.ONLY[id].ABOUT; b.onclick = () => chooseDog(id); }
/** The row shows one section of the dogs at a time. Its name is on a tab above it. */
let section = null;
function showPack(p) { if (p === section) return; section = p; for (const b of $('packs').children) { const on = b.dataset.pack === p; b.classList.toggle('chosen', on); b.setAttribute('aria-pressed', on); } $('pack').replaceChildren(...PACKS[p].map(id => tags[id])); $('pack').scrollLeft = 0; $('pack').classList.remove('new'); void $('pack').offsetWidth; $('pack').classList.add('new'); $('fan').hidden = p !== 'gluta'; if (up) { measure(); settle(); if (p === 'gluta') fanNote(); } }
/** What the fan who made these dogs wants to say: it opens by itself the first time somebody comes here, and later from the line under the sections. */
function fanNote(again) { if (!again && (store.get('fan') || window.__manual) || $('fanNote').open) return; store.set('fan', 1); $('fanNote').showModal(); $('fanNote').scrollTop = 0; }
$('fanMore').onclick = () => fanNote(true); $('fanClose').onclick = () => $('fanNote').close(); $('fanNote').onclick = e => { if (e.target === $('fanNote')) $('fanNote').close(); }; for (const k of ['keydown', 'keyup', 'pointerdown', 'pointerup']) $('fanNote').addEventListener(k, e => e.stopPropagation()); // the game underneath hears nothing of it
for (const b of $('packs').children) b.onclick = () => { audio.init(); showPack(b.dataset.pack); if (section === 'gluta') fanNote(); if (section === packOf(hero.dog.id)) inView(hero.dog.id); };
const packOf = id => DOGS[id].pack || 'choky';
/** Marks him as the chosen one in the row, and opens the section he is in. */
function mark(id) { for (const k of order) { tags[k].classList.toggle('chosen', k === id); tags[k].setAttribute('aria-pressed', k === id); } showPack(packOf(id)); inView(id); }
/** Brings his picture into view if the row is longer than the screen. */
function inView(id) { const row = $('pack'), b = tags[id]; row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); }
/** Does something between two frames, before all the other chores. late: only while the menu is open and after the others, for the dog with this name. */
let hurry = false; // somebody pressed Run and is waiting: from then on being ready soon matters more than a smooth menu
const job = (f, late) => !up ? Promise.resolve().then(f) : hurry && !late ? new Promise(r => setTimeout(r)).then(f) : new Promise((done, no) => { const c = () => { try { if (late && mode !== 'menu') throw new Error('later'); done(f()); } catch (e) { no(e); } }; c.dog = late; chores[late ? 'push' : 'unshift'](c); });
/** Other dogs who take part in what this one can do. */
const pals = id => shows.of(id)?.pals || [];
const calls = {}, wanted4 = id => id === wish || id === hero.dog.id || pals(hero.dog.id).includes(id) || stock(wish || hero.dog.id).includes(id), later = () => { throw new Error('later'); };
/** Fetches a dog, makes him and gets the graphics card ready for him, in small steps so that nothing stops moving meanwhile. If nobody wants him any more, it stops. */
function call(id, late) {
  if (!late) { const i = chores.findIndex(c => c.dog === id); if (i > 0) chores.unshift(...chores.splice(i, 1)); } // he was being made in advance, and now somebody wants him
  return calls[id] ||= (async () => {
    await loadDog(id); let h = heroes[id]; if (!h) { if (up && !window.__manual && !wanted4(id)) later(); for (const s = dogSteps(id); !h;) h = await job(() => { if (up && !window.__manual && !wanted4(id)) later(); const t = performance.now(); for (;;) { const r = s.next(); if (r.done) return birth(id, r.value); if (performance.now() - t > (hurry ? 60 : 4)) return; } }, late && id !== wish && id); }
    if (up) { await warm(h.root); await job(() => prime(h.root), late && id !== wish && id); } return h;
  })().then(h => { if (heroes[id] !== h) later(); if (calls[id]) calls[id].ready = true; return h; }).catch(e => { delete calls[id]; throw e; });
}
/** What only the runner needs: the things of his ability and his house. Made when somebody has stopped choosing, and before a run at the latest. */
const kits = {};
function equip(id) {
  return kits[id] ||= (async () => {
    const step = f => job(() => { if (hero.dog.id !== id) later(); return f(); }); for (const f of shows.steps(id)) await step(f); for (const p of pals(id)) await call(p).catch(() => 0); // without a connection he does it alone
   
    for (const o of await step(() => [...shows.ready(id), denOf(id)].filter(Boolean))) { await warm(o); await step(() => { if (o.parent === scene) prime(o); }); }
    await step(() => { const was = home; home = homeOf(id); if (home === was) return; scene.remove(was); scene.add(home); home.visible = false; if (up) prime(home); });
  })().then(() => { if (hero.dog.id !== id) later(); kits[id].ready = true; }).catch(e => { delete kits[id]; throw e; });
}
/** The dogs who are made in advance, nearest first, so that the next one comes at once: on a computer all of the open section, on a phone two on each side. */
const stock = id => { const l = PACKS[packOf(id)], i = l.indexOf(id), n = PHONE ? 2 : l.length >> 1; return packOf(id) === section ? [...new Set(Array.from({ length: n * 2 }, (_, k) => l[(i + (k % 2 ? -1 : 1) * ((k >> 1) + 1) + l.length * 9) % l.length]))].filter(k => k !== id) : []; };
/** Who was here last comes first. The ones nobody has looked at for longest make room again. */
const recent = [], KEEP = PHONE ? 7 : 99; let settling = 0, round = 0;
function near() {
  const me = wish || hero.dog.id, ahead = stock(me), stay = [me, hero.dog.id, ...pals(me), ...pals(hero.dog.id), ...ahead, ...recent].slice(0, Math.max(KEEP, 2)); for (const h of made()) { const id = h.dog.id; if (stay.includes(id) || h.here || !calls[id] && h !== hero) continue; if (homes[id] && homes[id] !== home) { homes[id].removeFromParent(); homes[id].traverse(o => o.geometry?.dispose()); delete homes[id]; } delete heroes[id]; delete calls[id]; delete kits[id]; for (const k in kits) if (pals(k).includes(id)) delete kits[k]; shows.free(id); freeDog(h); }
  const mine = ++round; if (up && mode === 'menu') (async () => { for (const id of ahead) { if (mine !== round || mode !== 'menu') return; if (!heroes[id]) await call(id, true).catch(() => 0); } })();
}
/** Once nobody has chosen another dog for a moment. */
function settle() { round++; clearTimeout(settling); settling = setTimeout(() => { equip(hero.dog.id).catch(() => 0).then(near); }, 450); }
/** The dog somebody chose who is still on his way, and the promise that he comes. */
let wish = null, onWay = null, lastPick = 0;
/** way: which side he comes from, 1 is the right. The dog who leaves goes to the other side. */
function chooseDog(id, way = Math.sign(order.indexOf(id) - order.indexOf(hero.dog.id)) || 1) {
  audio.init(); hurry = false; const t = performance.now(), fast = t - lastPick < 350; lastPick = t; if (heroes[id] && (!up || calls[id]?.ready || id === hero.dog.id)) { wish = null; return arrive(id, way); }
  round++; clearTimeout(settling); wish = id; mark(id); $('whoName').textContent = DOGS[id].name; // his picture and name answer at once; if somebody is tapping through the row, only the dog they stop at is made
  return onWay = new Promise(r => setTimeout(r, fast ? 170 : 0)).then(() => wish === id ? call(id) : null).then(h => { if (!h || wish !== id) return; wish = null; arrive(id, way); }, () => { if (wish !== id) return; wish = null; mark(hero.dog.id); $('whoName').textContent = hero.dog.name; $('intro').textContent = `${DOGS[id].name} can’t come right now. Check your connection and try again.`; $('intro').style.opacity = 1; });
}
function arrive(id, way) { const h = heroes[id]; if (h !== hero) { hero.from = -way; h.from = way; } useDog(id); audio.bark(); h.bark = h.hop = 1; glance.next = .5; $('intro').textContent = `${h.dog.name}: ${T.ABOUT}.`; $('intro').style.opacity = 1; introI = T.INTRO.length - 1; { const i = recent.indexOf(id); if (i >= 0) recent.splice(i, 1); recent.unshift(id); } settle(); }
const nextDog = way => chooseDog(order[(order.indexOf(wish || hero.dog.id) + way + order.length) % order.length], way);
{ let from = null; const menu = $('menu'); menu.addEventListener('pointerdown', e => { from = e.target.closest('button,#pack,#packs,#worlds') ? null : [e.clientX, e.clientY]; }); menu.addEventListener('pointercancel', () => { from = null; });
  menu.addEventListener('pointerup', e => { if (!from) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; from = null; if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) nextDog(dx < 0 ? 1 : -1); else if (Math.hypot(e.clientX - hero.sx, e.clientY - hero.sy) < room.run * .6) chooseDog(hero.dog.id); }); }
const chosenRing = new THREE.Mesh(new THREE.RingGeometry(.62, .74, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.15, .35), transparent: true, opacity: .8, depthWrite: false })); chosenRing.visible = false; scene.add(chosenRing);
const TALL = 1.7; // a dog with his hat on, in metres
/** Where the runner goes on the menu, in dots on the screen: between the title and what is below it, so no words are ever in front of him. */
const room = { foot: 400, run: 150, top: 0, wide: 100, high: 56, beside: false }; // top: where the title ends. wide and high: his name card. beside: there is no room for the card over his head
function measure() {
  const t = $('menu').querySelector('h1').getBoundingClientRect(); if (!t.height) return; const words = $('intro').getBoundingClientRect(), below = words.height && getComputedStyle($('intro')).visibility !== 'hidden' ? words : [$('packs'), $('pack')].map(e => e.getBoundingClientRect()).find(r => r.top > t.bottom) || $('pack').getBoundingClientRect(), foot = below.top - 14, h = Math.max(80, foot - t.bottom - 8), beside = h - 62 < innerHeight * .12, run = Math.min(beside ? h : h - 62, innerWidth * .56) * (Math.min(1, 2.1 / hero.long) + 1) / 2;
  Object.assign(room, { foot, run: Math.max(60, run), top: t.bottom, wide: $('who').offsetWidth, high: $('who').offsetHeight, beside });
}
addEventListener('resize', measure);
const headV = new THREE.Vector3(), upp = () => 2 * Math.tan(cam.fov * Math.PI / 360) / innerHeight; // how much one dot is, one metre away
/** Puts a dog on the planet, or on his way to it or from it. */
function stand(h, dt) {
  const goal = h === hero ? 1 : 0; h.hop = Math.max(0, (h.hop || 0) - dt * 2.6); h.here = calm ? goal : clamp(h.here + (goal ? dt : -dt) / .5, 0, 1); h.root.visible = h.here > 0; if (!h.here) return;
  const k = 1 - ease(h.here), wide = upp() * cam.position.length() * innerWidth / 2 + 1.6; headV.setFromMatrixColumn(cam.matrixWorld, 0); h.root.rotation.set(0, 0, 0); h.root.scale.setScalar(1); h.root.position.set(headV.x, 0, headV.z).multiplyScalar(wide * k * h.from); h.root.position.y = Math.sin(Math.PI * k) * .9 + (k ? 0 : Math.sin(Math.PI * h.hop) * .45);
}
/** Where he is on the screen, for taps, and where his name goes: over his head, or behind him in a low window. Never in front of the title, also not while the camera is still on its way. */
function nameTag(h) {
  const at = y => { headV.set(0, y, 0); headV.y -= BEND * headV.distanceToSquared(cam.position); headV.project(cam); return [(headV.x + 1) / 2 * innerWidth, (1 - headV.y) / 2 * innerHeight]; }; [h.sx, h.sy] = at(.65); const a = at(TALL); let x = a[0], y = a[1] - 28;
  if (room.beside) { const m = (h.sy - a[1]) / (TALL - .65); x = Math.min(x + m * (h.long * .35 + .3) + room.wide / 2 + 8, innerWidth - room.wide / 2 - 8); y = h.sy; }
  $('who').style.transform = `translate(${x.toFixed(1)}px,${Math.max(y, room.top + room.high / 2 + 8).toFixed(1)}px) translate(-50%,-50%)`;
}

function reset() { wave.r = -1; roll = 0; shows.hide(); clearWorld(); S = fresh(); party.on = false; cur = null; car.root.visible = false; hero.root.rotation.set(0, 0, 0); hero.root.scale.setScalar(1); hero.antlers.visible = false; hero.flower.visible = false; hero.hat.visible = true; for (const o of [home, ...backstage]) o.visible = false; endings.clear(); santa.rest(); home.rotation.set(0, 0, 0); sleigh.rotation.set(0, 0, 0); for (const a of [puller, ...chasers]) a.root.rotation.set(0, Math.PI, 0); hero.biscuit.visible = false; hero.tongue.visible = true; document.body.classList.remove('opening'); ui.ch = -1; for (const i of SAYS) hide($(i)); heartsUI(); }
function toMenu() { mode = 'menu'; reset(); S.v = 5.5; $('hud').hidden = $('zoom').hidden = true; document.body.classList.remove('running', 'opening'); planet.visible = chosenRing.visible = true; for (const h of made()) { h.here = +(h === hero); h.root.visible = h === hero; h.hat.visible = true; h.antlers.visible = h.flower.visible = h.biscuit.visible = false; h.tongue.visible = true; wearScarf(h, false); } sleigh.visible = puller.root.visible = santa.root.visible = false; screen('menu'); bestLine(); measure(); setLook(MENU, 1); audio.run(false); audio.theme(WORLD.tune || PLACES[0].tune); cp.set(4, 2, 9); }
let up = false, wanted = false;
function start() { audio.init(); if (blind) return; if (!up) { wanted = true; $('run').textContent = 'Loading…'; return; } if (wish) { hurry = true; $('run').textContent = 'Loading…'; onWay.then(() => { $('run').textContent = 'Run!'; if (mode === 'menu') start(); }); return; } if (!window.__manual && !kits[hero.dog.id]?.ready) { hurry = true; $('run').textContent = 'Loading…'; const id = hero.dog.id; clearTimeout(settling); equip(id).catch(() => 0).then(() => { $('run').textContent = 'Run!'; if (mode === 'menu') start(); }); return; } hurry = false; moveOn(); reset(); mode = 'run'; board.begin(); for (const o of [planet, chosenRing]) o.visible = false; S.drift = 0; for (const h of made()) h.root.visible = h === hero; $('hud').hidden = $('zoom').hidden = false; document.body.classList.add('running'); screen(null); document.activeElement?.blur(); travel(); fillChunks(); setLook(placeAt(0), 1); audio.theme(placeAt(0).tune); audio.run(true); S.seed = Math.floor(rnd() * 3); cp.set(0, 3.4, 5.6); cl.set(0, 1.1, -8); if (!calm && !window.__manual) { S.open = OPEN; S.v = 0; document.body.classList.add('opening'); burstOut(0); } else tell(pick(T.GULP), true); }
const OPEN = 5, PEEK = 1.25, SWING = 2.7; // the whole intro, how long he peeks out, and when the camera starts to go round
// The pause screen shows the same controls as How to play.
{ const keys = $('howKeys').cloneNode(true); keys.removeAttribute('id'); $('pauseHow').append(keys); }
// A phone that is short of memory can take the graphics card away from a page. The picture is gone then, so the run waits, and nobody can go on until it is back. three.js asks for it back and sends everything again by itself.
let blind = false, losses = 0, tellGone, gone = new Promise(r => { tellGone = r; }); const waiting = $('sit').textContent;
function lost(v) { blind = v; if (v) { losses++; tellGone(); gone = new Promise(r => { tellGone = r; }); } $('resume').disabled = $('run').disabled = $('again').disabled = v; $('sit').textContent = v ? 'The picture went away for a moment. Good dog, waiting right here until it’s back.' : waiting; if (v) pause(true); else if (mode === 'pause') $('resume').focus(); }
$('c').addEventListener('webglcontextlost', () => lost(true)); $('c').addEventListener('webglcontextrestored', () => { redraw(); lost(false); });
function pause(v) { if (v && mode === 'run') { mode = 'pause'; screen('pause'); $('pause').scrollTop = 0; if (PHONE && flow.fps) { $('fps').hidden = false; $('fps').textContent = `Speed ${flow.fps} frames a second, sharpness ${Math.round(sharp / 1.75 * 100)}%.` + (slowest.length ? ` Slowest moments: ${slowest.map(([ms, p, w, d]) => `${ms} ms at ${d} m (${p}, ${w})`).join('; ')}.` : ''); } audio.suspend(true); $('resume').focus(); } else if (!v && mode === 'pause' && !blind) { mode = 'run'; screen(null); document.activeElement?.blur(); audio.suspend(false); } }
function results(title, text) {
  audio.run(false); $('hud').hidden = $('zoom').hidden = true; for (const i of SAYS) hide($(i)); $('pop').className = ''; document.body.classList.remove('running'); $('overTitle').textContent = title; $('overText').textContent = text; $('oT').textContent = S.treats.toLocaleString('en'); $('oD').innerHTML = Math.floor(S.D).toLocaleString('en') + ' <small>m</small>'; $('oC').textContent = S.best; $('oS').textContent = Math.floor(S.score).toLocaleString('en');
  const b = store.get('best') || { score: 0, treats: 0, far: 0 }, nb = S.score > b.score; $('newBest').textContent = nb ? 'New best score!' : ''; if (nb) audio.cheer(); store.set('best', { score: Math.max(b.score, Math.floor(S.score)), treats: Math.max(b.treats, S.treats), far: Math.max(b.far, Math.floor(S.D)) }); hide($('saved')); rankRun(); screen('over'); mode = 'over'; travel(); $('again').focus();
}

// ---------- the leaderboard ----------
const nth = n => n.toLocaleString('en') + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th'), WHY = { name: 'Please pick another nickname.', offline: 'The leaderboard can’t be reached right now. Your run is saved on this device.', 'no database': 'The shared leaderboard isn’t switched on yet. Your run is saved on this device.' };
let lastRun = null, owed = null, saving = null, span = board.shared ? 'week' : 'here', back = 'menu', asked = 0;
/** After a run: keeps it here, and sends it to the shared board once the player has picked a name. */
function rankRun() {
  $('post').hidden = true; $('ranked').textContent = ''; lastRun = null; const run = lastRun = { score: Math.floor(S.score), far: Math.floor(S.D), treats: S.treats, dog: hero.dog.id }, at = board.keep(WORLD.id, run); run.ticket = board.claim();
  if (!board.shared) { if (at > 1 && at <= 20) $('ranked').textContent = `Your ${nth(at)} best run on this device.`; return; } $('nick').value = ''; if (board.name) send(); else $('post').hidden = false; nameTyped();
}
/** The big button says that it saves as well. */
function nameTyped() { $('again').textContent = !$('post').hidden && $('nick').value.trim() ? 'Save and run again!' : 'Run again!'; }
/** What became of a score: on the end screen, or as a small note when the player has already gone on. */
function tellSaved(run, text, bad) { if (run === lastRun) $('ranked').textContent = text; const at = document.body.dataset.screen; if (at === 'over' || at === 'board' && !bad) return; $('saved').textContent = text; show($('saved'), 4500); }
function send() { const mine = saving = sendRun(lastRun).finally(() => { if (saving === mine) saving = null; }); }
async function sendRun(run) {
  const name = board.name, old = owed; owed = null; $('post').hidden = true; nameTyped(); $('ranked').textContent = 'Saving your score…';
  if (old && old !== run) await board.post(WORLD.id, old).catch(e => keepOwed(old, e)); // an earlier one that didn’t get through
  try { const d = await board.post(WORLD.id, run), as = `Saved as ${name}! `; tellSaved(run, !d.week.rank ? 'The leaderboard keeps the best 200 runs. This one is saved on your device.' : d.week.best && !d.all.rank ? `${as}You’re ${nth(d.week.rank)} this week.` : d.week.best ? `${as}You’re ${nth(d.week.rank)} this week, ${nth(d.all.rank)} of all time.` : `Your best run this week is still ${nth(d.week.rank)}.`); }
  catch (e) {
    keepOwed(run, e); const bad = e.message === 'name'; if (bad && board.name === name) board.name = ''; if (bad && run === lastRun) { $('post').hidden = false; nameTyped(); }
    tellSaved(run, bad && (run !== lastRun || mode !== 'over') ? 'That nickname can’t be used. Pick another one after this run, and your last score is saved too.' : WHY[e.message] || WHY.offline, true);
  }
}
/** A score that can still be saved waits for the next time one is sent. The better one, because the board only keeps a player’s best. */
function keepOwed(run, e) { if (!/ticket|impossible/.test(e.message) && !(owed?.score > run.score)) owed = run; }
/** Whoever typed a name wants the score saved, whichever button comes next. */
function saveTyped() { const n = $('nick').value.trim(); if (mode !== 'over' || $('post').hidden || !n) return; board.name = n; $('nick').blur(); send(); }
$('post').onsubmit = e => { e.preventDefault(); if ($('nick').value.trim()) saveTyped(); else $('nick').focus(); }; $('nick').oninput = nameTyped;
function showBoard(from) { back = from; hide($('saved')); screen('board'); fillBoard(); $('boardBack').focus(); }
async function fillBoard() {
  const mine = ++asked, note = $('boardNote'), list = $('boardList'); $('spans').hidden = !board.shared; for (const b of $('spans').children) { b.classList.toggle('chosen', b.dataset.span === span); b.setAttribute('aria-pressed', b.dataset.span === span); }
  note.textContent = 'Loading…'; list.replaceChildren(); list.hidden = true; let d; if (saving) await saving; try { d = await board.list(WORLD.id, span); } catch (e) { if (mine === asked) note.textContent = e.message === 'no database' ? 'The shared leaderboard isn’t switched on yet.' : 'The leaderboard can’t be reached right now.'; return; } if (mine !== asked) return;
  const row = (rank, r, you) => { const li = document.createElement('li'), cell = (t, c) => { const s = document.createElement('span'); s.className = c; s.textContent = t; li.append(s); }; li.classList.toggle('you', !!you); cell(rank, 'n'); cell(r.name || DOGS[r.dog]?.name || '', 'who'); cell(r.far === undefined ? '' : `${r.name && DOGS[r.dog] ? DOGS[r.dog].name + ', ' : ''}${r.far.toLocaleString('en')} m`, 'far'); cell(r.score.toLocaleString('en'), 'pts'); return li; };
  list.replaceChildren(...d.top.map((r, i) => row(i + 1, r, r.you))); if (d.you && !d.top.some(r => r.you)) list.append(row(d.you.rank, { name: board.name || 'You', score: d.you.score }, true)); list.hidden = !d.top.length;
  note.textContent = !d.top.length ? (span === 'here' ? 'No runs yet. Yours could be the first!' : 'Nobody has run yet. Be the first!') : board.shared ? '' : 'Your best runs on this device.';
}
for (const b of $('spans').children) b.onclick = () => { span = b.dataset.span; fillBoard(); };
$('ranks').onclick = () => { audio.init(); showBoard('menu'); }; $('overRanks').onclick = () => { saveTyped(); showBoard('over'); }; $('boardBack').onclick = () => { screen(back); $(back === 'over' ? 'again' : 'ranks').focus(); };

// ---------- look of the current place ----------
const MENU = { ...PLACES.find(p => p.night >= 1) || PLACES[0], id: 'menu', ...WORLD.menu };
const look = { fog: new THREE.Color(), sun: new THREE.Color(), hs: new THREE.Color(), hg: new THREE.Color(), top: new THREE.Color(), mid: new THREE.Color(), low: new THREE.Color(), snow: new THREE.Color(), lamp: new THREE.Color(), rim: new THREE.Color(), disc: new THREE.Color(), sd: new THREE.Vector3(0, 10, 0), dd: new THREE.Vector3(0, .3, -1) }, NUM = { far: 150, near: 40, si: 3, hi: 1, ds: .06, clouds: 1, night: 0, aurora: 0, bow: 0 }; Object.assign(look, NUM);
/** All materials keep looking at one picture and the new place is copied into it: giving them another picture would make three.js set up every material again, all in one frame. */
let glow, worn;
function wearEnv(M) { worn = M; const t = envFor(M); if (losses) { scene.environment = t; return; } if (!glow) { glow = envs[M.id].clone(); renderer.initRenderTarget(glow); scene.environment = glow.texture; } renderer.state.activeTexture(renderer.getContext().TEXTURE0); /* three.js r180 copies into whatever slot was used last. Without this about one run in four kept the reflections of the menu */ renderer.copyTextureToTexture(t, glow.texture); roomFor(3); }
/** A third place has to fit in before a corner. What he wears is a copy, so the picture it was copied from can go as soon as there would be `most` of them, not counting the menu's. */
function roomFor(most) { if (losses || !worn || worn === MENU || !envs[worn.id] || Object.keys(envs).filter(k => k !== MENU.id).length < most) return; envs[worn.id].dispose(); delete envs[worn.id]; }
/** The graphics card drew these pictures itself, so when it forgets everything they have to be drawn again. Everything else is still in memory. From then on three.js can't copy pictures any more (it keeps the two frames it copies with from the first start), so each place wears its own. */
function redraw() { for (const k in envs) delete envs[k]; if (worn) wearEnv(worn); }
function setLook(M, k) {
  const C = { fog: M.fog, sun: M.sun[0], hs: M.hemi[0], hg: M.hemi[1], top: M.sky[0], mid: M.sky[1], low: M.sky[2], snow: M.amb[0], disc: M.disc[0] }, N = { far: M.far, near: M.near, si: M.sun[1], hi: M.hemi[2], ds: M.disc[2], clouds: M.clouds ?? M.stars ?? .8, night: M.night || 0, aurora: M.aurora || 0, bow: M.rainbow || 0 };
  for (const c in C) look[c].lerp(tmpC.set(C[c]), k); for (const n in N) look[n] = lerp(look[n], N[n], k); look.sd.lerp(tmpV.set(...M.sun[2]), k); look.dd.lerp(tmpV.set(...M.disc[1]), k); look.lamp.lerp(tmpC.set(M.lamp[0]).multiplyScalar(M.lamp[1]), k); look.rim.lerp(tmpC.set(M.rim[0]).multiplyScalar(M.rim[1]), k);
  if (look.env !== M.id) { look.env = M.id; wearEnv(M); scene.environmentIntensity = M.env ?? .9; }
}
const SMILE = Object.fromEntries(Object.entries({ top: 0x4a9af0, mid: 0xffb68a, low: 0xffd3a0, sun: 0xffdca0, sky: 0xffe6cc, petal: 0xff9ec0 }).map(([k, v]) => [k, new THREE.Color(v)]));
function applyLook(dt) {
  const w = S.storm = damp(S.storm, S.event === 'blizzard' ? 1 : 0, 1.6, dt); scene.fog.color.copy(look.fog).lerp(tmpC.set(WORLD.air.storm).multiplyScalar(lerp(1, .62, look.night)), w * .75); scene.fog.near = lerp(look.near, 7, w); scene.fog.far = lerp(look.far, 38, w); sun.color.copy(look.sun); sun.intensity = look.si * (1 - w * .45); hemi.color.copy(look.hs); hemi.groundColor.copy(look.hg); hemi.intensity = look.hi;
  sun.position.copy(look.sd).multiplyScalar(2).add(sun.target.position); skyU.top.value.copy(look.top).lerp(scene.fog.color, w * .8); skyU.mid.value.copy(look.mid).lerp(scene.fog.color, w * .9); skyU.low.value.copy(scene.fog.color).lerp(look.low, .62 * (1 - w)); skyU.disc.value.copy(look.disc).multiplyScalar(1 - w * .8); skyU.dd.value.copy(look.dd); skyU.ds.value = look.ds; skyU.clouds.value = look.clouds; skyU.night.value = look.night * (1 - w); skyU.aurora.value = look.aurora * (1 - w); skyU.bow.value = look.bow * (1 - w);
  const g = shows.glow; if (g) { // a smile that lights up the world
    const T = SMILE, q = g * .85; scene.fog.color.lerp(T.low, q * .9); sun.color.lerp(T.sun, q); sun.intensity = lerp(sun.intensity, Math.max(3.4, sun.intensity), q); hemi.color.lerp(T.sky, q * .8); hemi.groundColor.lerp(T.low, q * .5); hemi.intensity = lerp(hemi.intensity, Math.max(1.5, hemi.intensity), q); skyU.top.value.lerp(T.top, q); skyU.mid.value.lerp(T.mid, q); skyU.low.value.lerp(T.low, q); skyU.night.value *= 1 - g; skyU.aurora.value *= 1 - g; skyU.disc.value.multiplyScalar(1 - g); skyU.bow.value = Math.max(skyU.bow.value, g); }
  world.uLamp.value.copy(look.lamp); world.uRimC.value.copy(look.rim); world.uRib.value = ((S.D % 10) + 10) % 10 - 5; world.uRun.value = S.D; waveStep(dt); showStep(dt); giant.step(dt, mode !== 'menu' && cur, S.D - S.legs.at(-1).from, way.sky, look, w, calm);
  const F = flakes.material.uniforms; F.c.value.copy(look.snow).multiplyScalar(lerp(1, .85, look.night)); if (g) F.c.value.lerp(SMILE.petal, g); F.amt.value = lerp(cur?.flakes ?? WORLD.air.flakes, 2.2, w); S.fall += dt * lerp(...WORLD.air.fall, w); S.blow += dt * lerp(.4, 11, w); F.fall.value = S.fall; F.blow.value = S.blow; F.x.value = S.x;
}

// ---------- input ----------
/** While three dogs are on the road at once, each has fewer layers of hair: so many on a phone, so many on a computer. Without numbers he gets all of them back. */
function thinCoat(h, phone, desk) { const g = h.fur.geometry, few = PHONE ? phone : desk; if (few) g.userData.full ||= g.instanceCount; else if (!g.userData.full) return; g.instanceCount = few ? Math.min(g.userData.full, few) : g.userData.full; h.dog.shells.value = g.instanceCount; if (!few) g.userData.full = 0; h.root.traverse(o => { if (o.isMesh && !o.isSkinnedMesh) { o.userData.casts ??= o.castShadow; o.castShadow = !few && o.userData.casts; } }); }
/** The abilities of the Gluta Story dogs, src/gluta.js. */
const shows = makeShows({ LANE, ABLE, scene, burst, audio, SNOWY, GOLDEN, CONFETTI, cam, get time() { return time; }, get hero() { return hero; }, get able() { return able(); }, get ents() { return ents; }, get treats() { return treats; }, clear: (e, t) => clearAway(e, t), pal: id => heroes[id], coat: thinCoat, points: () => { S.score += able().points * mult(); }, shake: v => { if (!calm) shake = Math.max(shake, v); } });
/** Starts what only this dog can do, if treats have filled the ring. True if it started. It waits while he flies or rides. */
function ability() {
  if (S.charge < 1 || S.zoom > 0 || S.power.flight > 0 || S.power.sleigh > 0) return false; const id = hero.dog.id; S.zoom = ABLE; S.charge = 0; S.zooms++; S.slide = S.jumpBuf = S.slideBuf = 0; S.front = S.x; S.vx = 0; S.skidD = S.D; S.turn = S.x > 0 ? -1 : 1; shake = calm ? 0 : .25;
  audio.ability(id); audio.cheer(); hero.bark = 1; if (id === 'tco') burst(S.x, .5, 0, 24, SNOWY, 4, 1.6, 4); pop(T.ABILITY.name, '#ffe08a', true); S.tellT = 0; tell(pick(T.ABILITY.talk), true); S.pee = 0; S.hide = .95; S.zag = .3; S.heapD = S.D; shows.begin(id); makeWave(S.x); return true;
}
/** Which ability is at work right now. None while something else carries him. */
const doing = () => S.zoom > 0 && !S.dead && !(S.power.flight > 0) && !(S.power.sleigh > 0) ? hero.dog.id : null;
/** Where Esper is at a distance in front of his back legs: his front goes first and the rest follows. */
const alongX = ahead => S.long > .5 ? lerp(S.x, S.front, clamp(ahead / S.long, 0, 1)) : S.x;
/** What an ability does from frame to frame, apart from clearing the way. */
function abilityStep(dt, id) {
  S.swing = damp(S.swing, id === 'choky' && S.zoom > .3 ? 1 : 0, 7, dt); if (S.swing < .01) S.swing = 0; const turns = S.spin / (2 * Math.PI), whole = Math.ceil(turns - .02) * 2 * Math.PI;
  if (id === 'choky' && S.zoom > .3) { S.spin += dt * 10.5 * S.swing; if (Math.floor(S.spin / Math.PI) !== Math.floor((S.spin - dt * 10.5) / Math.PI)) audio.swish(); if (rnd() < dt * 40) { const a = S.spin + Math.PI, q = 1.7; burst(S.x + Math.sin(a) * q, S.y + .9, Math.cos(a) * q, 1, SNOWY, .8, 1.1, 2); } } else if (S.spin) { S.spin = Math.min(whole, S.spin + dt * 9); if (S.spin >= whole - .001) S.spin = 0; }
  const goal = id === 'esper' && S.zoom > .45 ? able().ahead : 0, was = S.long; S.long = goal ? damp(S.long, goal, 6, dt) : damp(S.long, 0, 11, dt); if (!goal && was >= 1 && S.long < 1) { audio.snap(); burst(S.x, .8, -.6, 18, SNOWY, 4, 1.4, 5); } if (S.long < .02) S.long = 0; S.front = S.long ? damp(S.front, S.lane * LANE, 12, dt) : S.x;
  S.boom = Math.max(0, S.boom - dt); if (id === 'tco') { S.putt -= dt; if (S.putt <= 0) { S.putt = .085; audio.putt(clamp(S.v / 45, 0, 1)); } }
  peeStep(dt, id === 'brown'); S.blur = clamp(S.blur + (id === 'jinny' && S.zoom > .3 ? dt : -dt) * 5, 0, 1); hideStep(dt, id === 'jasmine'); shows.step(dt, id, S);
}
/** Tco never drives straight: his car slides sideways from one side of the road to the other and swings round before the edge, as in a drift race. A swipe swings it round sooner. Just before the end he straightens up in the nearest lane. */
function driftStep(dt) {
  if (S.zoom < .7) { S.lane = clamp(Math.round(S.x / LANE), -1, 1); S.x = damp(S.x, S.lane * LANE, 6, dt); S.vx = 0; return; }
  if (S.x * S.turn > LANE * .62) swing(-S.turn); S.vx = damp(S.vx, S.turn * 6.2, 4.2, dt); S.x = clamp(S.x + S.vx * dt, -LANE * 1.12, LANE * 1.12); S.lane = clamp(Math.round(S.x / LANE), -1, 1); S.laneT = 9;
  const long = .5, c = Math.cos(S.drift), n = Math.sin(S.drift); S.skidD = Math.max(S.skidD, S.D - 3); while (S.D - S.skidD > long) { S.skidD += long; const back = (S.D - S.skidD) / Math.max(S.v, 1); for (const e of [-1, 1]) skids.push({ x: S.x - S.vx * back + e * .84 * c + .92 * n, d: S.skidD + e * .84 * n - .92 * c, r: -Math.atan2(S.vx, S.v) }); }
}
/** The other way round, with a screech. */
function swing(way) { S.turn = way; audio.screech(); }
/** Cony chooses the next lane himself: where the most treats are, or any other one. */
function wander() {
  const n = [0, 0, 0]; for (const f of treats) { const far = f.d - S.D; if (far > 4 && far < S.v * 1.4 && f.y < 4) { const l = Math.round(f.x / LANE); if (Math.abs(l) < 2) n[l + 1]++; } }
  S.lane = [-1, 0, 1].filter(l => l !== S.lane).map(l => [n[l + 1] + rnd(), l]).sort((a, b) => b[0] - a[0])[0][1]; S.laneT = 9;
}
/** Jinny steers himself: into the lane that stays free longest, with a jump or a slide where every lane is blocked. He only crosses a lane when nothing is in it. And because he can't keep still, he zigzags for no reason at all whenever there is room for it. */
function dodge(dt) {
  const near = ents.filter(e => !e.gone && !e.off && !e.toss && e.z > -S.v - 6 && e.z < e.depth + .5), when = e => (e.d - S.D - e.depth - .4) / (S.v + (e.mover ? MOVE[e.mover] : 0)), inLane = l => near.filter(e => e.lane === l).sort((a, b) => when(a) - when(b)), shut = l => near.some(e => e.lane === l && when(e) < .13);
  const worth = l => { const e = inLane(l)[0], t = e ? Math.max(0, when(e)) : 1, way = [S.lane, l].sort((a, b) => a - b); if (l !== S.lane) for (let q = way[0]; q <= way[1]; q++) if (q !== S.lane && shut(q)) return -1; return Math.min(t, .9) * 10 + (e && e.kind !== 'tall' && t < .6 ? 3 : 0) - Math.abs(l - S.lane) * .4; };
  const all = [-1, 0, 1].map(l => [worth(l), l]), stay = all[S.lane + 1][0], best = all.reduce((a, b) => b[0] > a[0] ? b : a), ahead = inLane(S.lane)[0]; if (ahead && when(ahead) < .45 && best[0] > stay + .6) { S.lane = best[1]; audio.whoosh(); S.zag = .2; }
  else if ((S.zag -= dt) <= 0 && S.zoom > .8) { const free = l => { const e = inLane(l)[0]; return !e || when(e) > .42; }, to = [-1, 0, 1].filter(l => l !== S.lane && free(l) && (Math.abs(l - S.lane) < 2 || free(0))); if (to.length) { S.lane = to.length > 1 && rnd() < .6 ? to.reduce((a, b) => Math.abs(b - S.lane) > Math.abs(a - S.lane) ? b : a) : pick(to); S.zag = .1 + rnd() * .09; audio.whoosh(); } }
  S.laneT = 9; S.laneFrom = S.lane;
  const e = inLane(S.lane)[0], t = e ? when(e) : 9; if (e?.kind === 'low' && t < .17 && S.y <= .001) S.jumpBuf = .05; if (e?.kind === 'high' && t < .16) S.slideBuf = .05;
}
/** Jasmine plays hide and seek: he runs under the snow with only his ears out, and every now and then he leaps out, turned round to us, with treats he found down there. S.dig is how deep he is: 0 not at all, 1 all of him but his ears. */
const LEAP = 11.5, DEEP = .76;
let hidden = false; // he is inside, and only his hiding place shows
function hideStep(dt, on) {
  const DROPS = den?.drops || SNOWY;
  const down = on && S.y <= .001 && S.zoom > .3, was = S.dig; S.dig = clamp(S.dig + (down ? dt / .2 : -dt / .12), 0, 1); if (down && was < .5 && S.dig >= .5) { burst(S.x, .3, .2, 26, DROPS, 4.2, 1.7, 6); audio.crash(); }
  if (on && down && (S.hide -= dt) <= 0) {
    S.hide = .72; S.vy = LEAP; S.y = .002; S.jump = 3; S.boom = .22; S.dig = .5; shake = calm ? 0 : .16; audio.boo(); hero.bark = 1; pop('BOO!', '#fff'); burst(S.x, .4, 0, 34, DROPS, 5.5, 1.8, 6); burst(S.x, .8, 0, 12, CONFETTI, 5, 1.6, 4);
    for (let i = 0; i < 5; i++) { const t = .2 + i * .11; treats.push({ x: S.lane * LANE, y: .75 + LEAP * t - GRAV * t * t / 2, d: S.D + S.v * t, w: i * .4, his: true }); }
  }
  const k = S.dead ? 0 : S.dig; heap.visible = !den && k > .02; hidden = !!den?.step({ x: S.x, y: S.y, in_: k, on: on && S.zoom > .3, t: time, dt }); if (hidden && S.y <= .001) burst(S.x + (rnd() - .5) * 1.3, .2, .6, 1, DROPS, 2.2, 1.3, 6); if (heap.visible) { heap.position.set(S.x, -.06, -.28); heap.rotation.set(0, Math.sin(time * 9) * .06, 0); const q = 1 + Math.sin(time * 21) * .035; heap.scale.set(.86 * k * q, .66 * k / q, 1.3 * k); if (S.y <= .001 && k > .6) { burst(S.x + (rnd() - .5) * 1.3, .2, -1.2, 2, DROPS, 2.6, 1.5, 6); } }
  if (k > .6 && S.y <= .001) while (S.D - S.heapD > .85) { S.heapD += .85; heaps.push({ x: S.x + (rnd() - .5) * .2, d: S.heapD - .6, r: rnd() * 6, s: (.3 + rnd() * .16) * (den?.spill || 1) }); } else S.heapD = S.D;
}
/** Where Brown's jet is, k of the way from him (0) to where it lands (1). He swings it over all three lanes like a garden hose, and the far end comes after the near one. */
const jetX = k => lerp(S.x + Math.sin(S.pee) * .26, Math.sin(S.pee - k) * LANE * 1.1, k);
function peeStep(dt, on) {
  const u = jet.material.uniforms; S.flow = clamp(S.flow + (on && S.zoom > .35 ? dt / .35 : -dt / .3), 0, 1); jet.visible = S.flow > 0 && !S.dead; if (!jet.visible) return;
  const L = ABILITY.brown.ahead; S.pee += dt * 3.3; u.t.value = time; u.flow.value = S.flow; u.pee.value = S.pee; u.from.value.set(S.x, S.y + .5, -.1); u.far.value.set(LANE * 1.1, 1.7, L); if (S.flow < 1) { S.puddleD = S.D; return; }
  const x = jetX(1); burst(x, .25, -L, 3, PEE, 2.6, 2, 7); if (rnd() < dt * 40) { const k = .3 + rnd() * .6; burst(jetX(k), .5 * (1 - k) + 6.8 * k * (1 - k), -L * k, 1, PEE, .9, .9, 8); }
  while (S.D - S.puddleD > .55) { S.puddleD += .55; puddles.push({ x, d: S.puddleD + L, r: rnd() * 6, s: .55 + rnd() * .35 }); } S.putt -= dt; if (S.putt <= 0) { S.putt = .11; audio.pss(); }
}
/** Does the ability reach this one now? */
function reached(id, e) {
  const x = e.lane * LANE, z = e.z, a = able().ahead; if (z > 1.4) return false; const own = shows.of(id); if (own) return own.hit(x, z, S, a, shows.part);
  if (id === 'choky') return z > -a - S.v * .06 && S.swing > .3;
  if (id === 'cony') return S.boom > 0 ? z > -a : S.y < 1.9 && z > -1.8 && Math.abs(x - S.x) < 1.3;
  if (id === 'brown') return z > -3 && Math.abs(x - S.x) < 1.3 || z > -a * S.flow - 1 && Math.abs(x - jetX(clamp(-z / a, 0, 1))) < 1.5;
  if (id === 'jinny') return false; // he goes round
  if (id === 'jasmine') return S.boom > 0 ? z > -a : (S.dig < .5 || S.y > .001) && z > -1.8 && Math.abs(x - S.x) < 1.3;
  if (id === 'esper') return z > -S.long - 2.6 && Math.abs(x - alongX(-z)) < 1.35;
  return z > -a - S.v * .08 && Math.abs(x - S.x) < 1.9;
}
/** Knocks something out of the way in one piece. Animals only step aside. */
/** bare: it only flies away, without the treats that are in it. */
function fling(e, bare) {
  if (e.animal) return stepAside(e); const x = e.lane * LANE - S.x, side = Math.abs(x) > .8 ? Math.sign(x) : pick([-1, 1]); e.toss = { x: side * (5 + rnd() * 5), y: 8 + rnd() * 5, z: S.v * .9 + 5 + rnd() * 9, r: (rnd() - .5) * 13, q: (rnd() - .5) * 13, t: 0 }; e.patch.visible = false; burst(e.lane * LANE, 1, e.z, 10, e.I.bark === 'burst' ? CONFETTI : SNOWY, 4, 1.4, 5); if (!calm) shake = Math.max(shake, .1);
  if (e.I.bark === 'burst' && !bare) S.treats += 3 * (S.power.sack > 0 ? 2 : 1);
}
function act(a) {
  if (mode !== 'run' || S.sunk) return; if (S.dead) { if (S.dead.t > .8) S.dead.t = Math.max(S.dead.t, S.dead.end); return; } if (S.open > .5) return skipIntro();
  if (way.f?.ask && !way.f.side && (a === 'l' || a === 'r')) return chooseWay(a === 'l' ? -1 : 1);
  const id = doing(); if (id === 'jinny' && a !== 's' || shows.of(id) && (a === 'u' || a === 'd')) return; if (id && (a === 'd' || a === 'u' && (id === 'cony' || id === 'esper' || id === 'brown' || id === 'jasmine'))) return;
  if (id === 'tco' && (a === 'l' || a === 'r')) { const way = a === 'l' ? -1 : 1; if (way !== S.turn) swing(way); return; }
  if (a === 'l' || a === 'r') { const n = clamp(S.lane + (a === 'l' ? -1 : 1), -1, 1); if (n !== S.lane) { S.laneFrom = S.lane; S.laneT = 0; S.lane = n; audio.whoosh(); learned('tall'); } }
  if (a === 'e') ability();
  if (a === 'u') S.jumpBuf = .16; if (a === 'd') S.slideBuf = .16; if (a === 's' && S.woofCd <= 0) { S.woof = 1; S.woofCd = .5; S.woofHit = .28; hero.bark = 1; audio.bark(); }
}
function learned(k) { if (S.teach === k) { hide($('teach')); S.teach = null; taught.add(k); store.set('taught', [...taught]); } }
const KEYS = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', Space: 's', KeyF: 's', KeyE: 'e' };
addEventListener('keydown', e => { if (e.target.closest?.('input')) return; if (e.code === 'KeyM') return snd(); if ((e.code === 'KeyP' || e.code === 'Escape') && (mode === 'run' || mode === 'pause')) return pause(mode !== 'pause'); if (e.code === 'Escape' && mode === 'menu') return screen('menu'); const a = KEYS[e.code]; if (mode === 'menu' && document.body.dataset.screen === 'menu' && (a === 'l' || a === 'r')) return nextDog(a === 'l' ? -1 : 1); if (!a || mode !== 'run') return; e.preventDefault(); if (!e.repeat) act(a); });
let tp = null; const cv = $('c');
cv.addEventListener('pointerdown', e => { tp = { x: e.clientX, y: e.clientY, done: false }; });
cv.addEventListener('pointermove', e => { if (!tp || tp.done) return; const dx = e.clientX - tp.x, dy = e.clientY - tp.y; if (Math.hypot(dx, dy) > 26) { tp.done = true; act(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd')); } });
addEventListener('pointerup', () => { if (tp && !tp.done) act('s'); tp = null; }); addEventListener('pointercancel', () => { tp = null; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); if (mode !== 'pause') audio.suspend(document.hidden); });
// Browsers keep a page silent until the player does something: the first tap or key anywhere starts the music, and later ones wake it if the phone put it to sleep.
for (const what of ['pointerup', 'click', 'keydown']) addEventListener(what, () => { if (mode !== 'pause') audio.init(); }, true); if (window.tale) window.tale.tap = () => audio.init();
function snd() { const o = audio.toggle(); $('snd').setAttribute('aria-pressed', o); $('snd').lastChild.textContent = o ? 'Sound on' : 'Sound off'; store.set('mute', !o); }
$('snd').onclick = snd; $('stop').onclick = () => pause(true); $('zoom').onclick = () => { act('e'); $('zoom').blur(); }; if (store.get('mute')) snd();
$('run').onclick = start; $('again').onclick = () => { saveTyped(); start(); }; $('toMenu').onclick = $('quit').onclick = () => { saveTyped(); audio.suspend(false); toMenu(); }; $('resume').onclick = () => pause(false); $('how').onclick = () => { screen('howto'); $('howBack').focus(); }; $('howBack').onclick = () => screen('menu');

// ---------- things that happen ----------
function hurt(e) {
  if (S.inv > 0 || S.dead || S.zoom > 0) return; const x = e.lane * LANE;
  if (S.scarf) { S.scarf = false; S.inv = 1.3; heartsUI(); audio.power(); burst(S.x, 1.2, 0, 26, [0x4ad47a, 0xffffff], 5); clearAway(e); toast('Phew!', POWERS.scarf.saved || 'The scarf took the bump.'); return; }
  if (ability()) { burst(S.x, 1.2, 0, 26, CONFETTI, 5); clearAway(e, true); toast(T.ABILITY.name, 'Just in time. That bump doesn’t count.'); return; } // a full ring saves him by itself
  shake = calm ? 0 : .45; audio.bonk(); audio.yip(); note('a bump'); S.chain = 0; S.hearts--; heartsUI(); burst(S.x, 1, -.3, 30, SNOWY, 5, 1.6, 6);
  if (S.hearts <= 0) return lose(e);
  S.tum = 1; S.inv = 1.9; S.mend = 0; S.calm = PACE.calmRows; S.v *= .68; const lost = Math.min(10, S.treats); S.treats -= lost; for (let i = 0; i < lost; i++) burst(S.x, 1.2, 0, 1, TREAT.loose, 5, 2.4); S.tellT = 0; tell(pick(T.HURTTALK), true); toast(...T.HITS[HEARTS - 1 - S.hearts] || T.HITS[1], true); if (e.animal) stepAside(e); else clearAway(e); setTimeout(() => { hero.shake = 1; }, 620);
}
/** The run is over, and one of the ten endings begins. e: what it was. */
function lose(e) {
  const x = e.lane * LANE; S.hearts = 0; heartsUI(); dropGaps();
  { const way = dealEnding(); S.dead = { id: e.id, way, end: endings.end(way), fly: endings.fly(way), t: 0, side: S.x > 1 ? -1 : 1, x: 0, y: 0, z: 0, mode: 'tumble', yaw: 0 }; } home.visible = false; endings.clear(); S.slide = 0; S.y = 0; S.vy = 0; S.event = null; $('pop').className = ''; for (const i of SAYS) hide($(i)); document.body.classList.add('opening'); treats = []; for (const p of powers) p.gone = true; for (const n of ents) if (n !== e && !n.gone && n.z > -20) { n.gone = true; burst(n.lane * LANE, .8, n.z, 6, SNOWY, 3, 1.4, 5); } if (!e.animal) shatter(x, 1, e.z, SHARDS[e.id], 16, 5); e.gone = !e.animal; if (e.animal) stepAside(e);
}
const stepAside = e => { e.off = e.lane || pick([-1, 1]); e.patch.visible = false; };
/** Something breaks up: presents and cookies have treats inside. */
function clearAway(e, treat) { if (e.gone) return; note('bursting things'); if (e.I.bark === 'run' && e.animal) return stepAside(e); e.gone = true; const x = e.lane * LANE, c = SHARDS[e.id].length ? SHARDS[e.id] : SNOWY; shatter(x, 1, e.z, c, 26, 6); burst(x, 1, e.z, 16, e.I.bark === 'burst' ? CONFETTI : SNOWY, 5, 1.4, 5); if (!calm) shake = Math.max(shake, .14); if (treat && e.I.bark === 'burst') { const n = 3 * (S.power.sack > 0 ? 2 : 1); S.treats += n; for (let i = 0; i < 3; i++) burst(x, 1.2, e.z, 1, TREAT.loose, 4, 2.4); return n; } }
function woofAt(e) { const p = 50 * mult(); S.score += p; const n = e.animal || e.I.bark === 'run' ? stepAside(e) : clearAway(e, true); pop(n ? `+${n} ${TREAT.name}` : '+' + p, '#ffd24a'); audio.crash(e.I.bark); learned('bark'); if (rnd() < .3) tell(pick(T.BARKTALK)); }
function gainPower(id) { note('a present'); makeWave(S.x);
  const p = POWERS[id]; toast(p.name, p.gloss); S.tellT = 0; tell(T.POWERTALK[id]); audio.power(); burst(S.x, 1.2, 0, 24, [p.color, 0xffffff], 4); S.score += 100;
  if (id === 'scarf') { S.scarf = true; heartsUI(); } else if (id === 'dinner') { S.hearts = HEARTS; heartsUI(); } else S.power[id] = p.time;
  if (id === 'flight') { const n = 42, len = S.v * (p.time - 1.2); let l = S.lane; for (let i = 0; i < n; i++) { if (i % 7 === 6) l = clamp(l + pick([-1, 1]), -1, 1); treats.push({ x: l * LANE, y: 5.2, d: S.D + S.v * .75 + len * i / n, w: i * .3 }); } }
}
function collect(f) { f.gone = true; const n = S.power.sack > 0 ? 2 : 1; S.treats += n; S.chain++; S.best = Math.max(S.best, S.chain); S.score += (doing() && able().treat || 10) * n * mult(); audio.treat(S.chain); if (S.zoom <= 0) S.charge = Math.min(1, S.charge + n / PACE.ring(S.zooms)); burst(f.x, f.y, Math.min(-.1, S.D - f.d), 5, HUES ? PUFFS[f.hue ?? 0] : GOLDEN, 2.4, .9, 4); if (HUES) $('treatIcon').style.fill = PAINT[f.hue ?? 0]; const b = $('treats'); b.style.setProperty('--b', 1); clearTimeout(ui.ft); ui.ft = setTimeout(() => b.style.setProperty('--b', 0), 90); }
function eventStep(dt) {
  if (!S.event && S.D > S.nextEvent && !S.gaps.length && !(way.f && !way.f.over)) { S.event = deal('event', ['santa', 'blizzard', 'wind', 'ice']); S.eventT = S.event === 'santa' ? 8 : 9; const E = T.EVENTS[S.event]; S.tellT = 0; setTimeout(() => S.event && mode === 'run' && tell(E.talk, true), 900); toast(E.name, E.gloss); S.event === 'santa' ? audio.visitor() : audio.gust(); S.sx = -11; S.drop = 0; }
  else if (S.event) { S.eventT -= dt; if (S.eventT <= 0) { S.score += 250; toast(T.EVENTS[S.event].end, '+250'); S.event = null; S.nextEvent = S.D + 480 + rnd() * 260; } }
  const on = S.event === 'santa'; santa.root.visible = on; if (!on) return; const k = 1 - S.eventT / 8, z = -17, tx = k < .1 ? lerp(-13, 0, k / .1) : k > .88 ? lerp(0, 16, (k - .88) / .12) : Math.sin(k * 15) * LANE * 1.15;
  const was = S.sx; S.sx = damp(S.sx, tx, 4, dt); santa.root.position.set(S.sx, 6.9 + Math.sin(time * 1.7) * .3 + (k > .85 ? (k - .85) * 40 : 0), z); santa.root.rotation.set(.06 * Math.sin(time * 1.7), clamp((was - S.sx) / dt * .05, -.5, .5), clamp((was - S.sx) / dt * .03, -.3, .3)); santa.pose(time);
  S.drop -= dt; if (S.drop <= 0 && k > .1 && k < .86 && !(way.f && !way.f.side && S.D - z > way.f.F - room4(way.f.F))) { S.drop = .14; const l = clamp(Math.round(S.sx / LANE), -1, 1); treats.push({ x: l * LANE, y: 6.4, fall: .75, d: S.D - z, w: k * 40 }); burst(S.sx, 6.4, z, 1, GOLDEN, 1, 1, 2); }
}

// ---------- step ----------
function step(dt) {
  if (mode === 'menu') return menuStep(dt);
  const slow = S.power.globe > 0 ? .55 : 1, fly = S.power.flight > 0, ride = S.power.sleigh > 0 && !fly;
  let target = PACE.speed(S.D); const f = way.f, corner = f && !f.over && S.D > f.F - S.v * .9; if (S.event === 'wind') target *= 1.16; if (ride) target = Math.max(target * 1.3, 24); const id = doing(); if (id && !(id === 'jinny' && S.zoom < .8)) target *= able().speed; if (corner) target = Math.min(target, 24); /* nobody takes a corner at full speed */ if (S.sunk) target = 0; if (S.dead) { target = 0; S.dead.t += dt; }
  if (S.open > OPEN - PEEK) S.v = 0; else if (S.open > 0 && S.v < 9) S.v = 9; S.v = damp(S.v, S.open > OPEN - PEEK ? 0 : target, S.dead || S.sunk ? 5 : id === 'jinny' || corner ? 4 : 1.6, dt); const dz = S.v * slow * dt; S.D += dz; if (!S.dead) S.score += dz;
  S.phase += dt * clamp(8.500 + S.v * .42, 8, 19) * slow * (1 + S.blur * .5); audio.tempo(clamp((S.v - 14) / 15, 0, 1) * slow); if (S.open > 0) { S.open -= dt; burstOut(dt); if (S.open <= 0) endIntro(); }
  for (const k in S.power) if (S.power[k] > 0) { S.power[k] -= dt; if (S.power[k] <= 0) { S.power[k] = 0; if (k === 'flight' || k === 'sleigh') { S.inv = Math.max(S.inv, 1.4); comeDown(); } } }
  const zoomed = S.zoom > 0; S.zoom = Math.max(0, S.zoom - dt); if (zoomed && !S.zoom) { S.inv = Math.max(S.inv, 1); comeDown(); } S.inv = Math.max(0, S.inv - dt); S.tum = Math.max(0, S.tum - dt * 1.7); S.woofCd -= dt; S.woofHit -= dt; S.woof = Math.max(0, S.woof - dt * 2.2); abilityStep(dt, id);
  // Choky
  const px = S.x; if (id === 'tco') driftStep(dt); else if (id === 'jinny') dodge(dt); const runs = shows.of(id)?.move; if (runs) runs(shows.part, S, dt); else if (id !== 'tco') S.x = damp(S.x, S.lane * LANE, S.long > 1 ? 4 : id === 'cony' ? 5 : id === 'jinny' ? 15 : S.event === 'ice' ? 6.5 : 14, dt); S.jumpBuf -= dt; S.slideBuf -= dt;
  if (id === 'cony' && S.y <= .001 && S.zoom > .35) { S.vy = 12; S.y = .002; S.jump = style(S.jump); audio.boing(); if (S.zoom > 1.1) wander(); }
  if (fly) { S.y = damp(S.y, 4.2, 4, dt); S.vy = 0; S.slide = 0; } else if (shows.of(id)?.high) { S.y = Math.max(0, damp(S.y, shows.of(id).high(S, shows.part), 11, dt)); S.vy = 0; S.slide = 0; } else {
    if (S.jumpBuf > 0 && S.y <= .001 && !S.dead) { S.vy = JUMP; S.y = .002; S.jumpBuf = 0; S.slide = 0; S.jump = style(S.jump); audio.jump(); burst(S.x, .1, .2, 8, SNOWY, 2.4, 1.2, 6); learned('low'); }
    if (S.slideBuf > 0 && !S.dead) { if (S.y > .05) S.vy = -17; else { if (S.slide <= 0) S.duck = style(S.duck); S.slide = .7; S.slideBuf = 0; audio.slide(); learned('high'); } }
    if (S.y > 0 || S.vy > 0) { S.vy -= GRAV * dt; S.y += S.vy * dt; if (S.y <= 0) { S.y = 0; S.vy = 0; burst(S.x, .1, 0, 12, SNOWY, 2.6, 1.3, 6); audio.land(); if (id === 'cony') { S.boom = .14; shake = calm ? 0 : .16; for (let i = 0; i < 22; i++) burst(S.x + Math.sin(i * .286) * 1.3, .15, Math.cos(i * .286) * 1.3, 1, i % 3 ? SNOWY : CONFETTI, 3.2, 1.7, 4); } } }
  }
  S.slide = Math.max(0, S.slide - dt); const air = S.y > .05;
  // powder from his paws
  if (id === 'tco') { const c = Math.cos(S.drift), n = Math.sin(S.drift); for (const e of [-1, 1]) burst(S.x + e * .86 * c + .95 * n, .14, .95 * c - e * .86 * n, 2, SMOKE, 1.5, 2.7, -.6); }
  else if (!air && !S.dead && !fly && !ride && S.dig < .5 && !shows.of(id)?.still) { const st = Math.floor(S.phase / Math.PI); if (st !== S.lastStep) { S.lastStep = st; burst(S.x + (rnd() - .5) * .3, .06, .55, S.zoom > 0 ? 5 : 3, S.zoom > 0 ? GOLDEN : SNOWY, 1.5, 1.1, 5); audio.paw(st); } if (S.slide > 0) burst(S.x + (rnd() - .5) * .7, .08, .2, 2, SNOWY, 2.6, 1.3, 6); }
  if (S.zoom > 0 && id !== 'brown' && S.dig < .5) burst(S.x + (rnd() - .5) * .6, .4 + rnd(), .9, 1, id === 'jinny' ? GOLDEN : CONFETTI, 1.4, 1.2, 1.4);
  // the road
  forkStep(); fillChunks(); way.step(S.D); sky.rotation.y = way.sky; if (way.f) { wayPost.position.set(0, 0, S.D - way.f.F - 9.4); bank.mesh.position.z = S.D - way.f.F; }
  gapStep(dt);
  for (let i = chunks.length; i--;) { const c = chunks[i]; c.g.position.z = S.D - c.d; if (c.g.position.z > CHUNK / 2 + 12 && !(c.keep > S.D)) { free(c.g, 'c' + c.g.userData.key); chunks.splice(i, 1); if (c.M !== chunks[0]?.M || !coming) { if (!way.f || way.f.over) travel(); } } }
  const M = placeAt(S.D + 12); if (M !== cur) { if (cur && S.open <= 0 && !way.f?.hit) makeWave(S.x, M); cur = M; const i = deck.indexOf(M.id); if (i >= 0) { deck.splice(i, 1); store.set('road', deck); } note('new place'); audio.theme(M.tune); hero.flower.visible = !!M.flower; hero.hat.visible = !M.flower; if (way.f?.hit) setTimeout(() => cur === M && mode === 'run' && !S.dead && showPlace(M), 1800); /* first he reads how many hearts are left */ else if (S.open <= 0) showPlace(M); S.idleT = 3.2; S.talkI = 0; } setLook(M, 1 - Math.exp(-dt * (wave.r >= 0 && wave.to ? 2.6 : 1.3))); applyLook(dt);
  if (!S.dead && S.D >= S.mile) { pop(S.mile.toLocaleString('en') + ' m', '#9ff4ff', true); audio.cheer(); S.mile += 1000; }
  if (!S.dead && S.hearts < HEARTS && (S.mend += dt * (S.open > 0 ? 0 : 1)) >= PACE.mend(S.mended)) { S.mended++; S.mend = 0; S.hearts++; heartsUI(); audio.power(); pop('A heart grew back!', '#ff9a9a'); }
  if (!S.dead) { while (S.nextRow < Math.min(S.D + 135, rowsEnd())) addRow(); if (S.open <= 0) { eventStep(dt); talkStep(dt); } }
  if (S.teachRow && S.teachRow.d < S.D - 1) { hide($('teach')); S.teach = null; S.teachRow = null; }
  const tr = S.row < 16 && S.open <= 0 && S.rows.find(r => r.teach && r.d > S.D && r.d < S.D + 26); if (tr && S.teachRow !== tr) { S.teachRow = tr; S.teach = tr.teach; const L = T.TEACH[tr.teach]; $('teach').children[0].textContent = touch ? L[2] : L[0]; $('teach').children[1].textContent = L[1]; $('teach').classList.toggle('gold', tr.teach === 'bark'); show($('teach')); }
  // what stands or runs in the way
  let marks = 0; for (let i = ents.length; i--;) {
    const e = ents[i], r = e.o.root || e.o, far = e.d - S.D;
    if (e.toss) { const q = e.toss; q.t += dt; q.y -= 24 * dt; e.d += q.z * dt; e.z = S.D - e.d; r.position.set(r.position.x + q.x * dt, r.position.y + q.y * dt, e.z); r.rotation.x += q.r * dt; r.rotation.z += q.q * dt; if (q.t > 1.5 || e.z > 5 || S.dead) { freeEnt(e); ents.splice(i, 1); } continue; }
    if (e.mover) { if (far < 52 && !S.dead) { if (!e.off) e.d -= MOVE[e.mover] * dt * slow; e.t += dt * (e.off ? 8 : 11) * slow; } if (e.animal) ANIMALS[e.id][1](e.o, e.t); else if (e.mover === 'roll') { r.rotation.x = e.t * .75; r.position.y = r.scale.y; } else if (e.mover === 'hop') { r.position.y = Math.abs(Math.sin(e.t * .7)) * .45; r.rotation.z = Math.sin(e.t * .7) * .14; } else if (e.mover === 'comet') { r.position.y = 1.5 + Math.sin(e.t * .4) * .15; r.rotation.z = e.t * .22; if (far < 40 && rnd() < .5) burst(e.lane * LANE, 1.3, S.D - e.d - .8, 1, GOLDEN, 1.4, 1, 1.5); } else if (e.mover === 'train') r.position.y = Math.abs(Math.sin(e.t * 1.4)) * .03; }
    if (e.off) { e.out = (e.out || 0) + dt; r.rotation.y = damp(r.rotation.y, e.off * 1.5, 7, dt); r.position.x += e.off * dt * Math.min(9, e.out * 22); }
    e.z = S.D - e.d; r.position.z = e.z;
    if (e.woof && !e.gone && !e.off && !S.dead && e.z < -1 && e.z > -34 && marks < 9) { const m = marks9[marks++], hot = e.z > -REACH() - 2, k = clamp((34 + e.z) / 6, 0, 1); m.visible = true; lie(e.lane * LANE, (e.kind === 'low' ? 1.6 : e.kind === 'high' ? 1.95 : 3.1) + Math.sin(time * 5 + e.d) * .05, e.d - .6); m.position.copy(dummy.position); m.material.opacity = k; const s = (hot ? .72 + Math.sin(time * 22) * .05 : .6) * (.7 + k * .3); m.scale.set(s * 1.75, s * 1.2, 1); }
    if (e.gone || e.z > 5) { freeEnt(e); ents.splice(i, 1); continue; } if (S.dead || S.sunk || e.off) continue;
    if (id && reached(id, e)) { if (id === 'brown') burst(e.lane * LANE, 1, e.z + .5, 14, PEE, 4, 1.6, 8); S.score += able().points * mult(); if (shows.of(id)?.how === 'aside') { stepAside(e); audio.near(); continue; } id === 'cony' || id === 'esper' ? clearAway(e, true) : fling(e); audio.crash(e.I.bark); continue; }
    if (S.woofHit > 0 && e.woof && e.z < .8 && e.z > -REACH()) { woofAt(e); continue; }
    if (!e.past && e.z > e.depth + .4) { e.past = true; if (id === 'jinny' || shows.of(id)?.over) S.score += able().points * mult(); else if (!e.hit && !fly && !ride && S.inv <= 0 && ((S.laneT < .42 && S.laneFrom === e.lane) || (e.mover && Math.abs(S.lane - e.lane) === 1 && rnd() < .5))) { const p = 25 * mult(); S.score += p; pop('Close! +' + p, '#9ff4ff'); audio.near(); if (rnd() < .45) tell(pick(T.NEARTALK)); } }
    if (Math.abs(S.x - e.lane * LANE) < 1.2 && Math.abs(e.z) < e.depth + .32) { if (ride) { S.score += 50; clearAway(e, true); audio.crash(e.I.bark); continue; } if (fly || shows.of(id)?.over) continue; if (id === 'jasmine') { if (!e.under) { e.under = true; S.score += able().points * mult(); burst(e.lane * LANE, .5, e.z + .4, 8, den?.drops || SNOWY, 3.4, 1.5, 6); if (den && !e.animal) fling(e, true); /* a bottle is too tall to go under it */ } continue; } /* nobody looks under the snow */ if (id === 'jinny' && bumps(e)) { S.score += able().points * mult(); fling(e); continue; } /* no way round this one: the wind takes it */ if (bumps(e) && !e.hit) { if (S.inv <= 0) e.hit = true; hurt(e); } }
  }
  for (let k = marks; k < 9; k++) marks9[k].visible = false; S.rows = S.rows.filter(r => r.d > S.D - 4);
  // treats and presents
  const mag = S.power.magnet > 0 || id === 'cony' || id === 'jinny' || shows.of(id)?.pull, pull = id === 'jinny' ? 16 : 9; let n = 0, nf = 0;
  for (let i = treats.length; i--;) {
    const f = treats[i]; if (f.fall !== undefined && f.y > f.fall) f.y = Math.max(f.fall, f.y - dt * 5.5); let z = S.D - f.d; if (f.his) f.x = S.x; if (mag && !S.dead && z > (id === 'jinny' ? -9 - S.v * .2 : -17) && z < 3) { f.x = damp(f.x, S.x, pull, dt); f.y = damp(f.y, S.y + .9, pull, dt); f.d = damp(f.d, S.D, 5, dt); z = S.D - f.d; }
    if (!S.dead && !f.gone && Math.abs(z) < .75 + S.v * dt && Math.abs(f.x - S.x) < .95 && f.y > S.y - .5 && f.y < S.y + (S.slide > 0 ? 1.2 : 2.2)) collect(f); else if (id === 'jinny' && !f.gone && z > -.3) collect(f); else if (id === 'esper' && !f.gone && z < 0 && z > -S.long - 1 && f.y < 2.6 && Math.abs(f.x - alongX(-z)) < 1) collect(f); if (f.gone || z > 4) { treats.splice(i, 1); continue; }
    if (n < FN && nf < FN && z > -110 && !(way.f && !way.f.side && f.d > way.f.F - IN)) { lie(f.x, f.y + Math.sin(time * 4 + f.w) * .06, f.d); const spin = time * 2.4 + f.w; TREAT.rock ? dummy.rotation.set(.1, Math.sin(spin) * .7, .45 + Math.sin(spin * .8) * .5) : dummy.rotation.set(.1, spin, .5); dummy.scale.setScalar(1.55); dummy.updateMatrix(); const near = z > -15, m = near ? treatMesh : treatFar, at = near ? n++ : nf++; m.setMatrixAt(at, dummy.matrix); if (HUES) { f.hue ??= hue = (hue + 1) % HUES.length; m.setColorAt(at, HUES[f.hue]); } }
  } treatMesh.count = n; treatFar.count = nf; treatMesh.instanceMatrix.needsUpdate = treatFar.instanceMatrix.needsUpdate = true; if (HUES) treatMesh.instanceColor.needsUpdate = treatFar.instanceColor.needsUpdate = true;
  for (let i = powers.length; i--;) { const p = powers[i], z = S.D - p.d; p.o.position.set(p.x, 1.42, z); p.o.children[0].position.y = Math.sin(time * 3) * .1; p.o.scale.setScalar(1 + Math.sin(time * 5) * .04); if (z > -45 && z < 0 && rnd() < dt * 9) burst(p.x + (rnd() - .5) * 1.5, 1 + rnd() * 1.2, z + .4, 1, TWINKLE, .5, 1, .4); p.o.children[1].position.y = -.12 - BEND * ((cp.z - z) ** 2 + (cp.y - 1.4) ** 2); // sprites don't follow the curve of the planet by themselves
    p.o.children[0].rotation.y = time * 2.2; if (!S.dead && Math.abs(z) < .9 && Math.abs(p.x - S.x) < 1.1 && S.y < 2) { p.gone = true; gainPower(p.id); } if (p.gone || z > 3.4) { free(p.o, 'p' + p.id); powers.splice(i, 1); } }
  if (S.dead) endings.step(S.dead, dt); guideStep(dt); pose(dt, px, air, fly, ride); sparksStep(dt, dz); bitStep(dt, dz); cameraStep(dt); hud();
  if (S.dead && S.dead.t > S.dead.end) { document.body.classList.remove('opening'); const way = T.ENDS[S.dead.way]; if (S.dead.id === 'gap') results(...T.GAPS.fell); else if (way.title) results(way.title, way.text); else { const [t, x] = T.FLIGHTS[S.dead.id] || T.FLIGHTS.default; results(t, `${x} ${pick(T.CLOSERS)}`); } }
}
/** Before each run: he peeks out of his house with a stolen biscuit, bursts out, and three penguins come after him. */
function burstOut(dt) {
  const t = OPEN - S.open, out = t - PEEK, was = out - dt; home.visible = S.D < 24; home.position.set(0, 0, S.D + 1.05); hero.biscuit.visible = t < OPEN - .9; hero.tongue.visible = !hero.biscuit.visible;
  if (t >= .25 && t - dt < .25) audio.paw(0); if (t >= .7 && t - dt < .7) audio.yip(); const rattle = out < 0 ? Math.max(0, Math.sin(t * 7)) * .02 : Math.max(0, .5 - out) * .12; home.rotation.z = Math.sin(t * 46) * rattle; home.scale.set(1 + rattle * .6, 1 + Math.abs(Math.sin(t * 30)) * rattle, 1 + rattle * .6);
  if (out >= 0 && was < 0) { audio.crash('burst'); audio.cheer(); hero.bark = 0; burst(0, .7, -.3, 34, CONFETTI, 5, 1.5, 6); burst(0, .3, -.2, 26, SNOWY, 5, 1.8, 6); shake = calm ? 0 : .3; } if (out >= .75 && was < .75) tell(pick(T.OPENING), true);
  chasers.forEach((c, i) => { const go = out - .3 - i * .26, r = c.root; r.visible = go > 0 && t < SWING + 1.2; if (!r.visible) return; const k = clamp(go / .55, 0, 1), e = k * k * (3 - 2 * k), late = Math.max(0, t - SWING - i * .1), z = lerp(S.D + 1, 2 + i * .85, e) + late * late * 9; r.position.set([.95, 1.6, .25][i] * e, Math.abs(Math.sin(t * 9 + i * 2)) * .16, z); cast.poseChaser(c, t * 15 + i * 2); if (rnd() < dt * 20) burst(r.position.x, .1, z + .3, 2, SNOWY, 1.8, 1.2, 5); });
  if (t >= OPEN - .9 && t - dt < OPEN - .9) { audio.treat(4); burst(S.x, 1, -.6, 12, 0xe0a050, 2.4, 1, 6); }
}
function endIntro() { S.open = 0; document.body.classList.remove('opening'); for (const o of [home, ...backstage]) o.visible = false; hero.biscuit.visible = false; hero.tongue.visible = true; if (cur) showPlace(cur); tell(pick(T.GULP), true); }
function skipIntro() { endIntro(); S.v = Math.max(S.v, 13); const por = clamp(1.25 - cam.aspect, 0, .8); cp.set(S.x * .68, 3.35 + por * 1.5, 5.2 + por * 4.4); cl.set(S.x * .6, 1.05, -8); }
/** When the last heart is gone: one of the ten endings, dealt like cards, so all of them turn up before any comes twice. */
const shapes = endShapes(); for (const o of Object.values(shapes)) { backstage.push(o); scene.add(o); }
const endings = makeEndings({ get S() { return S; }, get hero() { return hero; }, get home() { return home; }, get time() { return time; }, santa, balloons, penguins: chasers, sleigh, deer: puller, shapes, burst, shatter, audio, SNOWY, GOLDEN, CONFETTI, tell: l => tell(l, true), lines: way => T.ENDS[way].say }); for (const o of endings.props) { backstage.push(o); scene.add(o); o.visible = false; }
function dealEnding() { packs.ending ||= { left: (store.get('endings') || []).filter(id => endings.ids.includes(id)), last: null }; const id = S.way || deal('ending', endings.ids); store.set('endings', packs.ending.left); return id; }
/** The star flies ahead over the safe lane and leaves paw prints of light. */
function guideStep(dt) {
  S.gap = damp(S.gap, S.dead ? 1.7 : S.storm > .3 ? 13 : 19, S.dead ? 1.3 : .8, dt); if (way.f && !way.f.side && !S.dead) { S.gap = Math.min(S.gap, Math.max(3, way.f.F + 2.5 - S.D)); if (way.f.ask) S.bt = (way.f.pick || way.f.star) * (way.f.pick ? 2.4 : 1.2 + Math.sin(time * 5) * .5); } const bd = S.D + S.gap, nr = S.rows.find(r => r.d > bd - 1.6); if (nr) S.bt = nr.safe * LANE; if (S.dead) S.bt = S.x + S.dead.x - S.dead.side * 1.15; const by = S.dead?.star; S.bx = damp(S.bx, S.bt, 3.4, dt);
  const over = S.rows.find(r => r.full && Math.abs(r.d - bd) < 5.5); S.by = damp(S.by, S.dead ? 1.5 + S.dead.y : over ? over.how === 'high' ? .8 : 2.8 : 1.7, 4, dt); const y = S.by + Math.sin(time * 2.6) * .16; star.root.visible = true; lie(S.bx, y, bd - (S.dead?.z || 0)); star.root.position.copy(dummy.position); if (by) star.root.position.lerp(tmpV.set(by[0], by[1], by[2]), by[3]); star.star.rotation.y = Math.sin(time * 1.4) * .6; star.star.rotation.z = Math.sin(time * 2) * .16; star.glow.material.opacity = .62 + Math.sin(time * 5) * .1; star.glow.scale.setScalar(3 + S.storm * 2.2); aura.position.copy(star.root.position); aura.position.y += .9; aura.position.z += .4; if (!by && rnd() < dt * 30) burst(star.root.position.x, y, star.root.position.z + .3, 1, GOLDEN, .7, .8, 1.2);
  if (bd > S.pawD && !S.dead && !(way.f && !way.f.side && bd > way.f.F - IN)) { S.pawD = Math.max(S.pawD + 1.9, bd - 2); S.pawS *= -1; if (!over) paws.push({ x: S.bx + S.pawS * .2, d: bd, b: 0, r: (S.bt - S.bx) * -.3 }); } let n = 0;
  for (let i = paws.length; i--;) { const l = paws[i], z = S.D - l.d; if (z > 5) { paws.splice(i, 1); continue; } l.b = Math.min(1, l.b + dt * 3); if (n < 60) { dummy.rotation.set(0, l.r + lie(l.x, .035, l.d), 0); dummy.scale.setScalar(l.b); dummy.updateMatrix(); pawMesh.setMatrixAt(n++, dummy.matrix); } } pawMesh.count = n; pawMesh.instanceMatrix.needsUpdate = true;
  while (puddles.length && (S.D - puddles[0].d > 5 || puddles.length > 60)) puddles.shift(); puddles.forEach((k, i) => { dummy.rotation.set(0, k.r + lie(k.x, .028, k.d), 0); dummy.scale.set(k.s, 1, k.s * .8); dummy.updateMatrix(); puddleMesh.setMatrixAt(i, dummy.matrix); }); puddleMesh.count = puddles.length; if (puddles.length) puddleMesh.instanceMatrix.needsUpdate = true;
  while (heaps.length && (S.D - heaps[0].d > 5 || heaps.length > 24)) heaps.shift(); heaps.forEach((k, i) => { dummy.rotation.set(0, k.r + lie(k.x, -.02, k.d), 0); dummy.scale.set(k.s, k.s * .42, k.s * 1.15); dummy.updateMatrix(); heapMesh.setMatrixAt(i, dummy.matrix); }); heapMesh.count = heaps.length; if (heaps.length) heapMesh.instanceMatrix.needsUpdate = true;
  if (!skids.length) { skidMesh.count = 0; return; } n = 0; while (skids.length && (S.D - skids[0].d > 5 || skids.length > 60)) skids.shift(); for (const k of skids) { dummy.rotation.set(0, k.r + lie(k.x, .03, k.d), 0); dummy.scale.setScalar(1); dummy.updateMatrix(); skidMesh.setMatrixAt(n++, dummy.matrix); } skidMesh.count = n; skidMesh.instanceMatrix.needsUpdate = true;
}
function pose(dt, px, air, fly, ride) {
  const id = doing(), own = shows.of(id), o = S.dead, wait = S.open > 0 ? Math.max(0, S.open - OPEN + PEEK) : 0; hero.root.scale.setScalar((1 + ((own?.big || 1) - 1) * shows.k) * (o?.size || 1)); hero.root.position.set(S.x + (o?.x || 0), S.y - (S.dead ? 0 : S.dig * DEEP * hero.dog.size) + (ride ? .42 : id === 'tco' ? .32 : own?.lift ? own.lift * shows.k : 0) + (o?.y || 0), (o?.z || 0) + (S.open > 0 ? .75 * ease(wait / .5) : 0)); own?.place?.(hero.root.position, shows.part, S); const m = wait > 0 ? 'sit' : S.dead ? S.dead.mode : fly ? 'fly' : ride || id === 'tco' ? 'ride' : id === 'brown' ? 'pee' : own?.mode && S.zoom > .12 ? own.mode : S.tum > 0 ? 'tumble' : S.slide > 0 ? 'slide' : air ? 'air' : 'run', lean = clamp((S.x - px) / Math.max(dt, .001) * .035, -.4, .4);
  // in the air and on the sleigh he turns round to us, and back again just before he lands
  S.face = o ? 0 : damp(S.face, (fly || ride) && Math.max(S.power.flight || 0, S.power.sleigh || 0) > .7 || id === 'tco' && S.zoom > .5 || id === 'jasmine' && S.y > .7 ? 1 : S.zoom > .5 && own?.face || 0, id === 'jasmine' ? 13 : 5, dt); if (S.face < .004) { S.face = 0; S.faceTo = S.lane > 0 ? 1 : -1; }
  poseDog(hero, { mode: m, phase: o?.phase ?? S.phase, pace: clamp(.55 + (S.v - 12) / 24 + (S.zoom > 0 ? .3 : 0), .5, 1.25), vy: own?.vy ? own.vy(shows.part) : S.vy, jump: own?.vy ? 0 : S.jump, duck: own ? 0 : S.duck, along: S.slide > 0 ? 1 - S.slide / .7 : clamp((JUMP - S.vy) / (2 * JUMP), 0, 1), lean: S.dead || S.spin || S.long || own?.move ? 0 : lean, swing: S.swing, leg: Math.sin(S.pee), long: S.long, front: S.front - S.x, tumbleT: S.dead ? clamp(S.dead.t / .45, 0, 1) : 1 - S.tum, yaw: o ? o.yaw : S.face * (shows.now?.round || FACE) * S.faceTo + S.spin + (own?.yaw?.(shows.part) || 0), shut: own?.shut?.(shows.part), fold: own?.fold, side: own?.side, chin: own?.chin, tuck: own?.tuck?.() || 0, reach: own?.reach?.() || 0, plump: own?.plump?.(shows.part) || 0, munch: own?.munch?.(shows.part) || 0, look: o?.look || 0, eye: eyes(dt), eyeAt: cam.position }, dt); hero.root.visible = !o?.hide && !hidden && !(S.inv > 0 && S.tum <= 0 && !S.dead && !ride && !fly && S.zoom <= 0 && Math.floor(S.inv * 12) % 2);
  car.root.visible = id === 'tco'; const drift = id === 'tco' && S.zoom > .7 ? -S.turn * 1.0 : 0; if (!o) { S.drift = damp(S.drift, drift, 6.5, dt); hero.root.rotation.y = S.drift * .35; } if (car.root.visible) { const k = Math.min(1, (ABLE - S.zoom) / .2 + .1, S.zoom / .15); car.root.position.set(S.x, S.y + Math.abs(Math.sin(time * 23)) * .018, 0); car.root.rotation.set(0, S.drift, S.drift * -.11); car.root.scale.setScalar(k); car.wheels.forEach((w, i) => { w.rotation.x -= Math.min(S.v * dt * 2.1, .2); w.rotation.y = i < 2 ? S.drift * -.75 : 0; }); }
  copyStep(dt, o ? 0 : S.blur); if (!o && S.open <= 0) hero.tongue.visible = id !== 'brown' && !shows.now?.hush;
  hero.antlers.visible = o ? !!o.antlers : fly; if (cur && !cur.flower) hero.hat.visible = !hero.antlers.visible && !shows.now?.bare; else if (shows.of(hero.dog.id)?.bare) hero.flower.visible = !shows.now; if (o) { hero.biscuit.visible = !!o.biscuit; hero.tongue.visible = !o.biscuit; }
  if (!o) sleigh.visible = puller.root.visible = ride; if (ride) { sleigh.position.set(S.x, Math.abs(Math.sin(time * 9)) * .04, 0); sleigh.rotation.z = -lean * .4; puller.root.position.set(S.x + lean, cast.pullerY || 0, -3); cast.posePuller(puller, time * 15, true); burst(S.x + (rnd() - .5) * 1.4, .1, .8, 1, SNOWY, 2.4, 1.4, 5); }
  rainbowTrail(dt); shieldFx.visible = S.scarf && !S.dead; shieldFx.position.set(S.x, S.y + .95, 0); shieldFx.material.uniforms.k.value = .5 + Math.sin(time * 5) * .15;
  waves.forEach((w, i) => { const k = clamp((1 - S.woof) * 1.9 - i * .17, 0, 1); w.visible = S.woof > 0 && k > 0 && k < 1; if (w.visible) { w.position.set(S.x, S.y + 1.25, -1.1 - k * 9.5); const s = .35 + k * 2.7; w.scale.set(s, s * .72, 1); w.material.opacity = (1 - k) * .85; } });
}
/** Which of his five ways to do it this time: any but the last one. */
const style = last => S.style ?? (last + 1 + Math.floor(rnd() * (STYLES - 1))) % STYLES;
/** Now and then he looks round, straight at you. Never in the middle of a jump or right before something in his lane. */
function eyes(dt) {
  const quiet = mode === 'menu' || mode === 'over', g = glance; if (mode === 'run' && S.dead) return !!S.dead.see; if (mode === 'run' && S.open > 0) { g.next = 4 + rnd() * 3; g.left = 0; return S.open < OPEN - .25 && S.open > OPEN - PEEK + .1; }
  if (doing() === 'brown') { g.left = 0; g.next = Math.max(g.next, 4); return true; }
  if (!quiet && S.face > .35) { g.left = 0; g.next = Math.max(g.next, 4); return true; }
  const busy = !quiet && (S.y > .05 || S.slide > 0 || S.tum > 0 || S.zoom > 0 || S.power.sleigh > 0 || ents.some(e => !e.gone && !e.off && e.lane === S.lane && e.z < 1 && e.z > -S.v * .55)); if (g.left > 0) { g.left -= dt; if (busy) g.left = 0; if (g.left <= 0) g.next = quiet ? 3 + rnd() * 4 : 6 + rnd() * 7; return g.left > 0; }
  if ((g.next -= dt) <= 0 && !busy) { g.left = quiet ? 2.4 : 1.5 + rnd() * .5; hero.eyeSide = rnd() < .5 ? -1 : 1; if (!quiet && rnd() < .4) tell(pick(T.LOOKTALK)); } return g.left > 0;
}
const glance = { next: 3, left: 0 };
useDog(hero.dog.id);
/** On the menu the chosen dog runs round and round the little planet. When another one is chosen the two change places. */
function menuStep(dt) {
  S.phase += dt * 10; S.D += dt * 1; planet.rotation.x += dt * .42; cur = null; setLook(MENU, 1 - Math.exp(-dt * 3)); applyLook(dt); if ((roomT -= dt) < 0) { roomT = .5; measure(); }
  cameraStep(dt); cam.updateMatrixWorld(); for (const h of made()) stand(h, dt);
  const down = hero.here === 1, a = time * .7, out = 1.35, high = 1.95 + Math.sin(time * 1.9) * .1; star.root.visible = true; star.root.position.set(.703 * out + Math.sin(a) * .12, high, -.711 * out + Math.cos(a) * .12); star.star.rotation.set(0, -2.35 + Math.sin(time) * .5, Math.sin(time * 1.7) * .2); star.glow.material.opacity = .5; star.glow.scale.setScalar(1.7); star.star.scale.setScalar(.6); aura.position.copy(star.root.position); if (rnd() < dt * 20) burst(star.root.position.x, high, star.root.position.z, 1, GOLDEN, .5, .6, 1.2);
  chosenRing.position.set(0, .03, 0); chosenRing.scale.setScalar((1 + Math.sin(time * 4) * .03) * ease(hero.here)); const look = eyes(dt);
  for (const h of made()) if (h.here) poseDog(h, { mode: h.here < .9 ? 'air' : 'run', phase: S.phase, pace: .7, vy: 6 * Math.cos(Math.PI * h.here), lean: 0, eye: h === hero && look, eyeAt: cam.position }, dt); const st = Math.floor(S.phase / Math.PI); if (st !== S.lastStep && down) { S.lastStep = st; burst((rnd() - .5) * .3, .06, .5, 2, SNOWY, 1.1, .9, 5); }
  shieldFx.visible = trail.visible = boost.visible = false; for (const m of [...waves, ...marks9]) m.visible = false; treatMesh.count = treatFar.count = pawMesh.count = skidMesh.count = puddleMesh.count = heapMesh.count = 0; jet.visible = heap.visible = dashMesh.visible = hidden = false; if (den) den.root.visible = false; for (const g of copies) g.visible = false; sparksStep(dt, dt * 1.2); bitStep(dt, 0); nameTag(hero);
}
let roomT = 0;
const cp = new THREE.Vector3(0, 3.4, 5.6), cl = new THREE.Vector3(0, 1.1, -8); let roll = 0;
function cameraStep(dt) {
  const por = clamp(1.25 - cam.aspect, 0, .8), menu = mode === 'menu'; shake = Math.max(0, shake - dt); star.star.scale.setScalar(menu ? .6 : 1);
  const calmer = 1 - S.blur * .8; let x = S.x * .68 * calmer, y = 3.35 + Math.max(0, S.y) * (S.zoom > 0 && /cony|jasmine/.test(hero.dog.id) ? .35 : .72) + por * 1.5 + S.long * .075, z = 5.2 + por * 4.4, lx = S.x * .6 * calmer, ly = 1.05 + S.y * .6, lz = -8;
  if (menu) { // so far away that the runner is as tall as the room for him, and tilted so that his feet are at the bottom of it
    const a = -2.35 + Math.sin(time * .16) * .3, r = clamp(TALL / (room.run * .7677 / innerHeight), 5.5, 16), w = document.body.dataset.screen !== 'menu' && por < .3 ? 1.4 : 0; x = Math.sin(a) * r + w; y = 1.1 + r * .09; z = Math.cos(a) * r; lx = w; lz = 0; ly = y - r * Math.tan(Math.atan((y + BEND * r * r) / r) + Math.atan((1 - 2 * room.foot / innerHeight) * .3839)); }
  if (S.dead && !menu) { const d = S.dead, k = ease(d.t / 1.3), f = Math.min(1, d.y / 3), res = mode === 'over'; x = lerp(x, S.x - d.side * 2.1, k); y = lerp(y, 1.8 + por * 1.1 + d.y * .74, k); z = lerp(z, 4.9 + por * (res && d.home ? 9.5 : 4.6) + d.y * .1, k); lx = lerp(lx, S.x + lerp(d.side * .95, d.x, f) - (res && por < .3 ? (d.home ? (d.fly ? 3 : d.z < -2 ? 4.1 : 3.2) : 5) : 0), k); ly = lerp(ly, 1.2 + d.y + .75 * f + (res ? por * (d.home ? d.fly ? 5.6 : 5 : 4.9) : 0), k); lz = lerp(lz, d.z - .2, k); }
  if (!S.dead && !menu) { const [up, back, look] = shows.view(); y += up; if (den && doing() === 'jasmine') y += .7; /* over the top of it, so that the road ahead stays in sight */ z += back; ly += look; if (shows.now?.follow) { x = lerp(x, S.x, shows.k); lx = lerp(lx, S.x, shows.k); } if (shows.now?.level) { const e = 1 - shows.k; x *= e; lx *= e; } }
  const s = menu || S.dead ? 2.5 : 10, q = Math.min(1, s / 5); cp.set(damp(cp.x, x, s, dt), damp(cp.y, y, 6 * q, dt), damp(cp.z, z, 5 * q, dt)); cl.set(damp(cl.x, lx, s, dt), damp(cl.y, ly, 6 * q, dt), damp(cl.z, lz, 5 * q, dt));
  if (S.open > 0 && mode === 'run') { const t = OPEN - S.open, q = ease((t - SWING) / (OPEN - SWING)), a = lerp(2.75, 0, q), near = lerp(5.6, 3.7, ease(t / 2.4)) + por * 2.6, rr = lerp(near, 5.2 + por * 4.4, q); cp.set(S.x * .68 * q + Math.min(3.9, Math.sin(a) * rr), lerp(1.25 + por * .3, 3.35 + por * 1.5, q), Math.cos(a) * rr); cl.set(S.x * .6 * q, lerp(lerp(1.35, 1.05, ease(t / 2)), 1.05, q), lerp(0, -8, q * q)); } // in front of his face, round his side, and back to the run
  cam.position.copy(cp); cam.position.x += (rnd() - .5) * shake * .6; cam.position.y += (rnd() - .5) * shake * .6; cam.lookAt(cl); roll = calm || menu || S.dead || S.sunk || S.open > 0 ? 0 : damp(roll, clamp(S.lane * LANE - S.x, -LANE, LANE) * .045, 7, dt); cam.rotateZ(-roll); /* it leans into a change of lane, unless he asked for less motion */ const fov = menu ? 42 : S.dead ? 48 : S.open > 2 && mode === 'run' ? 44 : 60 + clamp((S.v - 14) * .5, 0, 13) + (S.zoom > 0 ? 7 : 0); if (Math.abs(cam.fov - fov) > .05) { cam.fov = damp(cam.fov, fov, 3, dt); cam.updateProjectionMatrix(); lens(); } sky.position.copy(cam.position); skyU.t.value = time; flameT.value = time;
}

// ---------- loop, with quality that adapts to the machine ----------
let slowT = 0, frames = 0;
// On a phone the picture gets a little softer before the game ever gets slower. Low Power Mode holds every page at 30 frames a second however little it draws, so if softening does not help, sharpness comes back.
const flow = { all: [], low: 0, bad: 0, fps: 0 };
function phonePace(raw) {
  if (raw > .2) return; flow.all.push(raw); if (flow.all.length < 60) return; const l = flow.all.sort((a, b) => a - b), avg = l[30] * 1000, late = l[48] * 1000; flow.all = []; flow.fps = Math.round(1000 / avg); const old = sharp;
  if (flow.low === 1 && avg > 31 && avg < 35.5) { sharp = 1.5; flow.low = 3; } else if (late > 19.5 && flow.low !== 3) { if (++flow.bad >= 3) { flow.bad = 0; if (sharp > 1.26) sharp -= .25; else if (sharp > 1.01) sharp = 1; else if (!flow.low) flow.low = 1; } } else flow.bad = 0;
  if (sharp !== old) { note('sharpness'); store.set('sharp', sharp); /* next time it starts one step above this, not back at the top */ resize(); }
}
/** Remembers the slowest moments of a run and what was going on, for the pause screen. */
const slowest = []; let lastNote = ['', 0]; const note = t => { lastNote = [t, performance.now()]; };
function watch(raw) { if (raw < .034 || raw > 1.5) return; const what = performance.now() - lastNote[1] < 400 ? lastNote[0] : 'running'; slowest.push([Math.round(raw * 1000), cur?.name || '', what, Math.floor(S.D)]); slowest.sort((a, b) => b[0] - a[0]); slowest.length = Math.min(4, slowest.length); }
function render() { layPatches(); if (quality > 0) composer.render(); else renderer.render(scene, cam); }
/** Behind the result he keeps sleeping, wagging. */
function advance(dt) { time += dt; if (mode === 'over') { S.dead.t += dt; endings.step(S.dead, dt); pose(dt, S.x, false, false, false); guideStep(dt); applyLook(dt); sparksStep(dt, 0); bitStep(dt, 0); cameraStep(dt); } else if (mode !== 'pause') step(dt); }
function loop(t) {
  requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (chores.length && (mode !== 'run' || ++choreT % (splits() ? 5 : 8) === 0 /* two places have to be ready for a corner */)) chores.shift()(); if (window.__manual || window.tale?.on) return; const dt = Math.min(.05, raw); if (dt <= 0) return; advance(dt); render(); if (PHONE) { if (mode === 'run' && S.open <= 0) { phonePace(raw); watch(raw); } else if (mode === 'menu' && !chores.length) phonePace(raw); return; }
  if (mode === 'run' && raw < .2 && ++frames > 90) { slowT = raw > (quality === 2 ? 1 / 45 : 1 / 28) ? slowT + raw : Math.max(0, slowT - raw * .5); if (slowT > 2.2 && quality > 0) { quality--; slowT = 0; frames = 0; if (quality === 1) { thinner(9); sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } resize(); } } // first the things nobody misses while running; the glow of the lights goes only when it is really slow
}
// ---------- getting ready, in small steps so that taps always work ----------
const breathe = (ms = 0) => new Promise(r => setTimeout(r, ms));
/** Lets the graphics card prepare the materials of o on its own time, before anyone needs them. */
function warm(o) { if (blind) return breathe(200).then(() => warm(o)); const was = renderer.getRenderTarget(), n = losses; if (quality > 0) renderer.setRenderTarget(composer.renderTarget1); const p = renderer.compileAsync(o, cam, scene); renderer.setRenderTarget(was); return Promise.race([p, gone]).then(() => n === losses ? o : warm(o)); } // three.js never answers if the graphics card goes away meanwhile
const speck = composer && new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); // like the big picture, but next to nothing to fill
/** Draws one thing into a single dot, so its shapes and pictures are on the graphics card before the player gets to it. leaf: only that part of it. */
function prime(o, leaf) {
  const inside = o.parent === scene, kids = scene.children.map(c => [c, c.visible]), undo = []; for (const [c] of kids) if (!c.isLight) c.visible = false; if (!inside) scene.add(o); o.visible = true;
  o.traverse(m => { const was = [m.visible, m.frustumCulled, m.count]; undo.push(() => { [m.visible, m.frustumCulled] = was; if (m.isInstancedMesh) m.count = was[2]; }); m.frustumCulled = false; if (m.isInstancedMesh && !m.count) m.count = 1; m.visible = !leaf || !m.isMesh || m === leaf; });
  const rt = renderer.getRenderTarget(), size = renderer.getSize(new THREE.Vector2()); if (quality > 0) renderer.setRenderTarget(speck); else renderer.setViewport(0, 0, 1, 1);
  renderer.render(scene, cam); renderer.setRenderTarget(rt); renderer.setViewport(0, 0, size.x, size.y); undo.forEach(f => f()); if (!inside) scene.remove(o); for (const [c, v] of kids) c.visible = v;
}
// Small jobs done one at a time: every frame behind the opening story and the menu, now and then in a run.
const chores = []; let choreT = 0;
function plan() {
  for (const o of [...scene.children]) if (!o.isLight && o !== sun.target && !o.userData.key) chores.push(() => { if (o.parent === scene) prime(o); });
  chores.push(() => prime(wayPost), () => { bank.set(first); prime(bank.mesh); }, ...LONG.map(l => () => { const o = gapMesh(l); prime(o); (pool['gap' + l] ||= []).push(o, gapMesh(l), gapMesh(l), gapMesh(l)); if (l === LONG.at(-1)) pool.gaps = true; })); for (const id of Object.keys(POWERS)) chores.push(() => { const o = powerMesh(id); prime(o); (pool['p' + id] ||= []).push(o); });
  first.here = null; bring(first); // an animal can be out twice at once
  for (let i = 0; i < 2; i++) { for (const id in ANIMALS) chores.push(() => { const o = ANIMALS[id][0](); prime(o.root); (pool['e' + id] ||= []).push(o); }); }
}
async function boot() {
  resize(); await opening; toMenu(); shows.ready(hero.dog.id); denOf(hero.dog.id); await Promise.all([600, 800].map(w => document.fonts?.load(w + ' 20px Grandstander').catch(() => 0))); await ready(); for (const o of [sleigh, puller.root, santa.root]) o.visible = true; await breathe();
  const seen = new Set(Object.values(world).map(u => u.value).filter(v => v?.isTexture)); scene.traverse(o => { for (const m of [o.material].flat()) if (m) for (const v of Object.values(m)) if (v?.isTexture) seen.add(v); });
  for (const t of seen) { if (t.image) renderer.initTexture(t); await breathe(); }
  await warm(scene); { const g = makeChunk(first, 0); await warm(g); (pool['c' + first.id + 0] ||= []).push(g); } sleigh.visible = puller.root.visible = santa.root.visible = false; envFor(MENU); envFor(first); render(); await breathe(); renderer.debug.checkShaderErrors = false; /* asking about errors makes the page wait for the graphics card */
  up = true; $('run').textContent = 'Run!'; requestAnimationFrame(t => { last = t; requestAnimationFrame(loop); }); window.tale?.ready(); if (wanted) start();
  for (const id in ANIMALS) { const o = ANIMALS[id][0](); await warm(o.root); (pool['e' + id] ||= []).push(o); chores.push(() => { if (!o.root.parent) prime(o.root); }); await breathe(30); }
  { const M = PLACES.find(p => p.roadGlow); if (M) { const m = paint(M, 'road'); await warm(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m)); if (!M.here) dropMap(M); } } // a road that glows has a shader of its own
  plan(); calls[hero.dog.id] = Promise.resolve(hero); calls[hero.dog.id].ready = true; if (pals(hero.dog.id).length) equip(hero.dog.id).catch(() => 0); /* his friends are still missing */ else { kits[hero.dog.id] = Promise.resolve(); kits[hero.dog.id].ready = true; } recent.unshift(hero.dog.id); near(); travel(); await built; for (const id in SHAPES) for (let v = 0; v < SHAPES[id]; v++) { const o = obstacleMesh(id, v); await warm(o); (pool['e' + id + v] ||= []).push(o); chores.push(() => { if (!o.parent) prime(o); }); await breathe(15); }
}
boot();
// used by test/bot.js
window.__choky = { giant, PACE, dig, holeAt, ABILITY, ABLE, ability, glance, poseDog, drop: (id, l, d) => powers.push({ id, o: take("p" + id, () => powerMesh(id)), d, x: l * LANE }), chores, slowest, spawn, get S() { return S; }, get mode() { return mode; }, get ents() { return ents; }, get treats() { return treats; }, get paws() { return paws; }, act, start, toMenu, gainPower, advance, render, renderer, PLACES, SHAPES, cam, deck, room, get coming() { return coming; }, get other() { return other; }, way, /** For tests: the road goes on with place i at metre d. */ goTo(i, d) { coming = other = null; way.reset(); S.nextFork = 1e9; S.legs = [{ M: PLACES[i], from: d }]; cur = null; for (const c of chunks) free(c.g, 'c' + c.g.userData.key); chunks = []; }, get hero() { return hero; }, get pack() { return made(); }, order, chooseDog, /** For tests: loads him first. */ async useDog(id) { wish = id; await call(id); wish = null; useDog(id); await equip(id); }, star, planet, santa, sky, scene, setQuality(q) { quality = q; resize(); }, LANE };
