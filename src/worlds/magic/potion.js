// The big green potion that Jasmine turns into in Magic World, instead of hiding under a heap of snow. It stands on y = 0 and is as tall as two dogs. Only what is seen lives here: when he hides, when he jumps out and what he clears are the same in every world.
import * as THREE from 'three';
import { PHONE, flameT } from '../../builder.js';
import { thing } from '../../props.js';
import { P, SIDES, GOLD, CREAM, star5 } from './kit.js';
const N = [0, 0, 0], few = (a, b) => PHONE ? a : b, sin = Math.sin;
/** From the middle of the foot up to the lip: how wide the bottle is, and how high. */
const SHAPE = [[.001, .05], [.4, .05], [.62, .16], [.8, .42], [.87, .74], [.83, 1.04], [.68, 1.32], [.46, 1.52], [.31, 1.66], [.27, 1.82], [.28, 2.02], [.33, 2.1]], FULL = 1.5;

/** Glass and potion in one drawing, so that nothing see-through lies on top of anything else see-through: thick bright green up to a line that sloshes, clear glass above it. Swirls and bubbles are worked out for each point, no picture is loaded. */
const brew = () => new THREE.ShaderMaterial({
  transparent: true, uniforms: { t: flameT, tilt: { value: new THREE.Vector2() } },
  vertexShader: `varying vec3 q, n, v;
  void main(){ q = position; n = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); v = -p.xyz; gl_Position = projectionMatrix * p; }`,
  fragmentShader: `uniform float t; uniform vec2 tilt; varying vec3 q, n, v;
  float bubble(vec2 p, float size, float speed){ p.y -= t * speed; vec2 c = floor(p), f = fract(p) - .5; float h = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5); f += .24 * vec2(sin(h * 40. + t * 2.), cos(h * 70.)); float d = length(f), r = size * (.5 + h * .5); return step(.45, h) * (smoothstep(r, r * .7, d) * .45 + smoothstep(r * .35, 0., length(f + r * vec2(.35, -.35))) * 1.2); }
  void main(){
    vec3 N = normalize(n), V = normalize(v); float face = abs(dot(N, V)), rim = 1. - face, a = atan(q.x, q.z);
    float top = ${FULL.toFixed(2)} + dot(q.xz, tilt) + .018 * sin(q.x * 9. + t * 5.) + .014 * sin(q.z * 11. - t * 6.), in_ = smoothstep(.012, -.012, q.y - top), foam = in_ * smoothstep(.13, .02, top - q.y);
    float swirl = .5 + .5 * sin(a * 2. + q.y * 5. - t * 1.6 + 1.5 * sin(q.y * 3.5 + t * .9 + a));
    vec3 c = mix(vec3(.001, .035, .008), vec3(.006, .2, .02), smoothstep(.05, 1.35, q.y)); c = mix(c, vec3(.12, .62, .02), swirl * swirl * .55 * face); c += vec3(.35, 1., .3) * pow(face, 3.) * .035;
    c += vec3(.4, .85, .25) * (bubble(vec2(a * 3.2, q.y * 4.5), .3, .8) + .7 * bubble(vec2(a * 5.7 + 3., q.y * 8.), .28, 1.5)) * smoothstep(.1, .4, q.y); c = mix(c, vec3(.5, .95, .3), foam * .75);
    c *= 1. - .45 * smoothstep(.45, .85, rim); vec3 glass = vec3(.5, .9, .72);
    float edge = smoothstep(.62, 1., rim); c = mix(glass * .7, c, in_) + vec3(.5, 1., .7) * edge * .22; float o = mix(.16 + edge * .6, .97, in_);
    float shine = smoothstep(.955, .98, dot(N, normalize(vec3(-.5, .62, .6)))) + .5 * smoothstep(.975, .985, dot(N, normalize(vec3(.62, .1, .78)))); c += shine * .6; o = max(o, min(1., shine));
    gl_FragColor = vec4(c, o);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` });

/** dog: whose collar it wears round its neck. */
export function makePotion(dog) {
  const root = new THREE.Group(), body = new THREE.Group(), seg = few(30, 44), g = { m: 'gold', jitter: 0 }, collar = dog.collar;
  // the cork, with a star to pull it out. Its middle is at the origin, so that it can tumble
  const cork = thing(32, b => { b.cyl(0x9a6a3c, [0, -.12, 0], .3, .235, .4, N, { seg: 14, m: 'wood' }).cyl(GOLD, [0, .11, 0], .1, .2, .1, N, { seg: 12, ...g }); star5(b, [0, .36, 0], .27, .1, 0xffd040, N, { glow: 1, boost: 1.15 }); }, 0);
  const solid = thing(31, b => {
    b.tor(GOLD, [0, .07, 0], .47, .06, [P / 2, 0, 0], { seg, ...g }); b.tor(0x2f8a5c, [0, 2.09, 0], .335, .055, [P / 2, 0, 0], { seg, m: 'glaze', jitter: 0 }).tor(collar, [0, 1.63, 0], .35, .075, [P / 2, 0, 0], { seg, m: 'leather', jitter: 0 });
    for (const z of SIDES) { b.sph(GOLD, [0, 1.5, z * .46], [.12, .12, .05], N, { ...g, lo: 1 }); // his tag, and a cream label with a paw, in front and behind
      const at = (u, w, e) => { const a = u / .87; return [sin(a) * (.875 + e) * z, .78 + w, Math.cos(a) * (.875 + e - w * w * .22) * z]; }, ry = u => u / .87 + (z < 0 ? P : 0);
      b.sph(CREAM, at(0, 0, -.045), [.4, .36, .1], N, { m: 'icing', jitter: 0, dirt: 0, ao: 0 }).tor(GOLD, at(0, 0, .005), .385, .026, N, { seg: few(20, 28), ...g }); const pad = (u, w, r, h) => b.sph(0x1f6a3c, at(u, w, .035), [r, h, .03], [0, ry(u), 0], { m: 'felt', lo: 1, jitter: 0 }); pad(0, -.09, .15, .12); for (const e of [-1.5, -.5, .5, 1.5]) pad(e * .115, .12 - Math.abs(e) * .055, .05, .068); }
  }, 0), brewed = new THREE.Mesh(smooth(seg), brew());
  brewed.frustumCulled = false; brewed.castShadow = true; brewed.renderOrder = 1; body.add(solid, brewed); root.add(body, cork); root.visible = false; const tilt = brewed.material.uniforms.tilt.value, SIZE = 1.22;
  let k = 0, open = 0, lean = 0, was = 0;
  return { root, /** What flies when he goes in, runs and jumps out. */ /** How large the splashes are that stay behind on the road, next to the heaps of snow. */ spill: .55, drops: [0x3fd84a, 0x9cff6a, 0x1f9a3a],
    /** Every frame. x: where he is. y: how high he has jumped. in_: he is hiding, 0 to 1. on: his ability is running. Returns true while the potion is all there is to see of him. */
    step({ x, y, in_, on, t, dt }) {
      const { damp, clamp } = THREE.MathUtils, up = y > .001; k = clamp(k + (on && (in_ > 0 || k > 0) ? dt / .16 : -dt / .14), 0, 1); root.visible = k > .02; if (!root.visible) { open = lean = 0; was = x; return false; }
      open = damp(open, up && y > .1 ? 1 : 0, up ? 30 : 20, dt); lean = damp(lean, clamp((x - was) / Math.max(dt, .001) * .06, -1, 1), 12, dt); was = x; root.position.x = x;
      // it hops from foot to foot, leans into every change of lane, and is pressed flat like a spring when he jumps out
      const s = SIZE * k * (1 + .12 * sin(k * P)), hop = Math.abs(sin(t * 9)), low = (1 - open * .58) * (.965 + hop * .06), wide = 1 + open * .16 + (1 - hop) * .035, rz = -lean * .34 + .07 * sin(t * 4.5) * (1 - open), h = 2.26 * low * s;
      body.position.y = hop * .13 * (1 - open); body.rotation.set(.05 * sin(t * 9) * (1 - open), 0, rz); body.scale.set(s * wide, s * low, s * wide); tilt.set(lean * .3 + .07 * sin(t * 9), .06 * Math.cos(t * 7));
      cork.position.set(-sin(rz) * h, body.position.y + Math.cos(rz) * h + open * (y + 1.1), -open * .5); cork.rotation.set(open * t * 11 % (2 * P), 0, rz); cork.scale.setScalar(s); // the cork flies ahead of him and comes back
      return k > .5 && y < .75;
    } };
}
/** The same outline with rounder curves between its points. */
function smooth(seg) { const c = new THREE.SplineCurve(SHAPE.map(([r, y]) => new THREE.Vector2(r, y))); return new THREE.LatheGeometry(c.getPoints(few(24, 34)).map(p => p.setX(Math.max(.001, p.x))), seg); }
