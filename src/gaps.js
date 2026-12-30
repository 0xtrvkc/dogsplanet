// Holes in the road: for some metres a lane is simply not there, and whoever runs into it falls. The road is not cut: a flat sheet, drawn right after the ground, wipes the ground's distance away where the hole is (not its colour), and then the inside of the hole can be drawn there like anything else. So the ground keeps its shaders, and a hole costs one more drawing for its inside and one for all sheets.
import * as THREE from 'three';
import { WORLD } from './worlds/index.js';
import { thing, PIT } from './props.js';
/** The two lengths there are, in metres. SEEN: how far ahead the sheets reach. Further away the planet curves off and the ground in front would be wiped too. */
export const LONG = [26, 44], SEEN = 47;
const MOST = 6, made = {};
/** The inside of a hole, long metres long. The first one is built, the others share its shapes. */
export const gapMesh = long => { const g = made[long] ||= thing(11 + long, (b, G) => WORLD.gapShape(b, G, long), 0); g.traverse(m => { m.castShadow = false; }); return g.clone(); };
export function makeSheets(scene, lane, lie, dummy) {
  const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthFunc: THREE.AlwaysDepth }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n gl_Position.z = gl_Position.w * .99999;'); };
  const o = new THREE.InstancedMesh(new THREE.PlaneGeometry(PIT.wide, 1, 1, 12).rotateX(-Math.PI / 2), m, MOST); o.frustumCulled = false; o.renderOrder = -1; o.count = 0; o.visible = false; scene.add(o);
  return { mesh: o, step(gaps, D) { let n = 0; for (const g of gaps) for (const l of g.miss) { const a = Math.max(g.a, D - 9), b = Math.min(g.b, D + SEEN); if (b - a < .2 || n === MOST) continue; dummy.rotation.set(0, lie(l * lane, .012, (a + b) / 2), 0); dummy.scale.set(1, 1, b - a); dummy.updateMatrix(); o.setMatrixAt(n++, dummy.matrix); } o.count = n; o.visible = n > 0; if (n) o.instanceMatrix.needsUpdate = true; } };
}
