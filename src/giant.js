// Something enormous at the end of the road: every place has its own (giants.js in the folder of each world), and he runs towards it.
// It is one drawing with a small shader of its own: light and haze are worked out for its corners only, it throws no shadow and wears no pictures. Its shape comes with the place, from the background worker.
import * as THREE from 'three';
import { giantOf } from './place.js';
import { PHONE } from './builder.js';
const { sin, cos, min, max, PI } = Math, SIZE = 10.5, SINK = .8, RISE = 1.5;
/** One step past the end and back, so that something that heavy still has a little bounce. */
const settle = k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
export function makeGiant(scene) {
  const col = () => ({ value: new THREE.Color() }), U = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), sunD: { value: new THREE.Vector3(0, 1, 0) }, sunC: col(), up: col(), down: col(), rim: col(), haze: { value: .5 }, size: { value: 1 } };
  const mat = new THREE.ShaderMaterial({ fog: true, vertexColors: true, uniforms: U,
    vertexShader: `attribute vec4 aG;uniform vec3 sunD,sunC,up,down,rim;uniform float haze,size;varying vec3 vC;varying float vH;
    void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal),v=normalize(cameraPosition-w.xyz);float ao=.35+.65*aG.x;
      vec3 l=mix(down,up,.5+.5*n.y)*ao+sunC*max(dot(n,sunD)*.8+.2,0.)*mix(ao,1.,.5);
      vC=aG.y>.5?color.rgb*2.2:color.rgb*l+rim*pow(1.-max(dot(n,v),0.),3.)*.35;
      float low=smoothstep(26.,-16.,w.y/size);vH=clamp(haze+low*low*(1.-haze)*.8-aG.y*.22,0.,1.);
      gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vC;varying float vH;uniform vec3 fogColor;
    void main(){gl_FragColor=vec4(vC,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,vH);}` });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = .5; scene.add(mesh); // after everything near, which hides most of it, and before the sky
  let at = null, k = 0, sky = 0, t = 0;
  return { mesh, get id() { return at?.id; },
    /** M: the place he is in, or nothing. along: how many metres of it are behind him. turn: how far the sky has turned. storm: 0 to 1. */
    step(dt, M, along, turn, look, storm, calm) {
      t += dt; if (Math.abs(turn - sky) > .8) k = 0; sky = turn; // the sky of the next place takes over in the middle of a corner
      if (M !== at) { k -= dt / SINK; if (k <= 0 || !M) { k = 0; at = M || null; } } else if (k < 1 && at && giantOf(at)) k = min(1, k + dt / RISE);
      const g = at && giantOf(at); mesh.visible = !!g && k > 0; if (!mesh.visible) return; mesh.geometry = g;
      const q = (g.userData.near || (at.far < 100 ? at.far : 140)) / 140, z = (-140 + 34 * min(1, max(0, along) / 420)) * q, h = -17.5 - 48 * (1 - (M === at ? settle(k) : k * k * (3 - 2 * k))), still = calm ? 0 : 1; mesh.scale.setScalar(SIZE * q * (PHONE || q < 1 ? 1 : 1.35)); /* a wide screen shows it smaller */ mesh.rotation.set(0, turn + sin(t * .31) * .1 * still, sin(t * .5) * .012 * still);
      mesh.position.set(z * sin(turn), h * q, z * cos(turn)); // in a wood or a tunnel it stands closer and is smaller, which looks the same, but nothing hides it
      U.size.value = q; U.sunD.value.copy(look.sd).normalize(); U.sunC.value.copy(look.sun).multiplyScalar(look.si / PI); U.up.value.copy(look.hs).multiplyScalar(look.hi * .5 + .16); U.down.value.copy(look.hg).multiplyScalar(look.hi * .5 + .16); U.rim.value.copy(look.rim);
      const f = min(.72, max(.3, .82 - look.far * .0022)) - (PHONE ? 0 : .14); U.haze.value = f + (.97 - f) * storm;
    } };
}
