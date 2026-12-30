// What Murphy, Penny and Sunny can do when the ring is full. The fields mean the same as in src/gluta.js, and everything is made there: the first time the dog is chosen, never during a run.
import * as THREE from 'three';
import { canvasTex, PHONE, charMat } from './builder.js';
const { damp, clamp, lerp } = THREE.MathUtils, P = Math.PI, two = [-1, 1], rnd = Math.random, N0 = [0, 0, 0];
/** A word that floats in the air and always faces us. */
const word = (text, fill, edge, w = 256) => { const map = canvasTex(w, 128, c => { c.clearRect(0, 0, w, 128); c.font = '800 74px Grandstander, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 14; c.strokeStyle = edge; c.strokeText(text, w / 2, 70); c.fillStyle = fill; c.fillText(text, w / 2, 70); }), s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false, toneMapped: false })); s.renderOrder = 5; s.visible = false; s.userData.wide = w / 128; return s; };
const put = (s, x, y, z, h, a = 1) => { s.visible = h > .02 && a > .02; s.position.set(x, y, z); s.scale.set(h * s.userData.wide, h, 1); s.material.opacity = a; };

export function friendShows(G, { crowd, lump, dummy }) {
  const { LANE, scene, burst, audio, SNOWY } = G, PUFF = [0x7b8196, 0xa9afc2, 0x626880], RAIN = [0x7fd0ff, 0xd8f2ff, 0xffffff], SPARK = [0xfff2a0, 0xffffff, 0xffd24a], FOOD = [0xb8763a, 0xd89a54, 0x8a5228], v = new THREE.Vector3(), eye = new THREE.Vector3();
  let inside = false, peek = false; // Murphy has gone indoors; Sunny looks back at us
  const HOPS = [-1, 1, -1, 1, 0], HOP = .58, WAIT = .42, hop = { up: 0, side: 0, u: 0 }; // Murphy's jumps at the cloud: to which side, seconds for each, seconds before the first
  return {
    // barks at a thundercloud and then jumps to bite it, left, right, left, right. It always slips away to the other side and answers, and lightning hits everything in all three lanes. In the end Murphy goes indoors and cries, because it still won't stop
    murphy: { bare: 1, round: P * .97, get face() { return inside ? 1 : 0; }, get mode() { return inside ? 'sit' : hop.up > .06 ? 'air' : undefined; }, place(p) { p.x += hop.side * hop.up * 1.25; p.y += hop.up * 2.7; p.z -= hop.up * 2.7; }, vy: () => hop.up > 0 ? Math.cos(hop.u * P) * 9 : 0, yaw: () => hop.side * hop.up * -.6, munch: () => !hop.up ? 0 : hop.u < .5 ? Math.max(.04, Math.sin(hop.u * P) * 1.05) : .04, get still() { return inside; }, get hush() { return inside; }, shut: m => inside ? .42 + Math.sin(m.t * 11) * .16 : 0, hit: (x, z) => z > -3, view: () => inside ? [0, -.75, -1.5] : [.25, .35, .55],
      make() {
        const root = new THREE.Group(), o = { m: 'cloth', snow: 0, jitter: .03 };
        const cloud = lump(b => {
          for (const [x, y, z, r] of [[0, 0, 0, .95], [-1, -.12, 0, .74], [1.02, -.1, .05, .78], [-.5, .52, -.1, .74], [.52, .58, -.1, .8], [-1.62, -.3, 0, .46], [1.68, -.28, 0, .5], [0, -.3, .2, .8]]) b.sph(y > .3 ? 0x7b8196 : 0x626880, [x, y, z], [r, r * .8, r * .8], N0, o);
          for (const s of two) b.sph(0xffffff, [s * .36, .06, .82], [.19, .2, .1], N0, { m: 'glaze', snow: 0 }).sph(0x15161c, [s * .33, 0, .9], [.09, .1, .06], N0, { m: 'glaze', snow: 0, lo: 1 }).limb(0x2b2e3a, [[s * .62, .36, .8], [s * .36, .3, .92], [s * .14, .18, .94]], [.05, .06, .045], { ...o, n: 6, seg: 6 }); // it looks down at him, and it isn't sorry
          b.limb(0x2b2e3a, [[-.24, -.3, .94], [0, -.38, .98], [.26, -.27, .94]], [.03, .045, .03], { ...o, n: 7, seg: 6 });
        });
        const bolt = crowd(b => { const s = new THREE.Shape(); [[.1, 1], [-.32, .44], [-.04, .47], [-.24, 0], [.34, .58], [.05, .55], [.36, 1]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); b.add(new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }), 0xffe680, N0, N0, 1, { snow: 0, jitter: 0 }); }, 8, new THREE.MeshBasicMaterial({ color: 0xfff08a, fog: false, toneMapped: false })); bolt.castShadow = false;
        // a kennel, open towards us
        const home = lump(b => {
          const W = { m: 'wood', snow: 0, jitter: .06 }; b.box(0x8a5a34, [0, .06, 0], [1.9, .12, 1.7], N0, W).box(0xf0c98a, [0, .85, -.78], [1.8, 1.5, .1], N0, { m: 'cloth', snow: 0, jitter: .03 }); for (const s of two) { b.box(0xb5713c, [s * .88, .8, -.05], [.1, 1.45, 1.55], N0, W).box(0xc8283a, [s * .55, 1.86, .02], [1.42, .1, 1.95], [0, 0, s * -.72], { m: 'paint', snow: 0, jitter: .02 }).box(0xf0e2c8, [s * .88, .8, .74], [.16, 1.5, .1], N0, W); }
          b.sph(0xf3ead8, [0, .14, .15], [.74, .09, .66], N0, o);
        });
        const water = new THREE.MeshStandardMaterial({ color: 0x8fdcff, emissive: 0x2f9be8, emissiveIntensity: .5, roughness: .08 }), n = 26, drops = crowd(b => b.sph(0xffffff, N0, [.05, .062, .05], N0, { m: 'glaze', snow: 0, lo: 1, jitter: 0 }), n, water); drops.castShadow = false; const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 26).rotateX(-P / 2), water);
        // every bark is three curved waves that fly up at the cloud and grow; every answer is a jagged burst behind it
        const waves = crowd(b => b.tor(0xffffff, N0, 1, .085, [0, 0, P / 4], { arc: P / 2, seg: 18, snow: 0, jitter: 0 }), 9, new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false })); waves.castShadow = false;
        const spikes = new THREE.Shape(); for (let i = 0; i < 26; i++) { const a = i / 26 * P * 2, q = i % 2 ? .66 : 1 + (i % 4 ? .16 : 0); spikes[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q * 2.3, Math.sin(a) * q * 1.45); } const boom = new THREE.Mesh(new THREE.ShapeGeometry(spikes), new THREE.MeshBasicMaterial({ color: 0xffe066, fog: false, toneMapped: false }));
        root.add(cloud, bolt, home, drops, pool, waves, boom); return { root, cloud, bolt, home, drops, pool, waves, boom, bolts: [], tears: Array.from({ length: n }, (_, i) => i), t: 0, in: 0, says: [9, 9, 9], puffs: [0, 1, 2, 3, 4, 5, 6, 7, 8] };
      },
      begin(m) { inside = false; hop.up = 0; m.hop = -1; m.snap = -1; m.near = 0; m.t = 0; m.in = 0; m.next = .1; m.n = 0; m.rumble = 9; m.jolt = 0; m.idle = .9; m.bolts.length = 0; m.says.fill(9); m.cx = G.hero.root.position.x; },
      step(m, S, dt, k, on) {
        m.t += dt; inside = on && S.zoom < 2.6; if (inside && !m.in) audio.sob(); m.in = damp(m.in, inside ? 1 : 0, inside ? 11 : 16, dt); if (m.in < .01) m.in = inside ? .01 : 0; m.jolt = damp(m.jolt, 0, 6, dt); // he jumps, his jaws snap shut at the top, and the cloud is already on the other side
        const h1 = (m.t - WAIT) / HOP, n1 = Math.floor(h1), jumps = on && !inside && h1 >= 0 && n1 < HOPS.length; hop.u = jumps ? h1 - n1 : 0; hop.up = jumps ? Math.sin(hop.u * P) : damp(hop.up, 0, 20, dt); if (hop.up < .01) hop.up = 0; if (jumps) hop.side = HOPS[n1]; G.hero.root.rotation.x = hop.up * .5;
        if (jumps && n1 !== m.hop) { m.hop = n1; G.hero.bark = 0; audio.bark(1); burst(S.x, .1, .2, 6, SNOWY, 2, .9, 5); }
        if (jumps && hop.u > .5 && n1 !== m.snap) { m.snap = n1; audio.munch(); burst(S.x + hop.side * 1.5, 4.2, -3.9, 9, PUFF, 1.6, 1.1, 3); m.rumble = .06; }
        m.near = damp(m.near, on && !inside ? 1 : 0, 6, dt); const to = !jumps ? (on && !inside ? HOPS[0] : 0) : hop.u < .5 ? hop.side : HOPS[n1 + 1] || -(hop.side || 1); m.cx = damp(m.cx, inside || !on ? S.x * .75 : S.x + to * 1.75, on && !inside ? 11 : 5, dt);
        const cy = lerp(5.3, 4.75, m.near) + Math.sin(m.t * 2.3) * .12, cz = lerp(-6.5, -5, m.near); m.cloud.position.set(m.cx, lerp(9, cy, k) - m.jolt * .3, cz); m.cloud.scale.setScalar(Math.max(.01, k * (1.12 + m.jolt * .18))); m.cloud.rotation.z = Math.sin(m.t * 31) * .05 * m.jolt;
        // one bark first, and a moment later the cloud: boom!
        if (on && !inside && (m.next -= dt) <= 0) { m.next = 9; G.hero.bark = 1; audio.bark(1); m.says[m.n++ % 3] = 0; m.rumble = .3; }
        if (on && inside && (m.next = Math.min(m.next, .8) - dt) <= 0) { m.next = .8; m.rumble = .05; audio.sob(); }
        if (on && (m.rumble -= dt) <= 0) { m.rumble = 9; m.jolt = 1; m.said = 0; audio.thunder(); G.shake(.12); }
        for (let i = 0; i < 3; i++) m.says[i] += dt;
        m.waves.put(m.puffs, i => { const u = (m.says[i / 3 | 0] - i % 3 * .085) / .5; if (u <= 0 || u >= 1) return false; dummy.position.set(lerp(S.x, m.cx, u), lerp(1.75, cy - 1.75, u), lerp(-.7, cz + .9, u)); dummy.rotation.set(-.35, 0, 0); dummy.scale.setScalar(k * (.3 + u * .85) * Math.min(1, (1 - u) * 5)); });
        m.said = (m.said ?? 9) + dt; const flare = m.said < .42 ? k * Math.min(1, m.said * 16) * Math.min(1, (.42 - m.said) * 9) : 0; m.boom.visible = flare > .02; m.boom.position.set(m.cx, cy, cz - .8); m.boom.rotation.z = m.n * .7; m.boom.scale.setScalar(Math.max(.01, flare));
        const strike = (x, z) => { if (m.bolts.length < 8) m.bolts.push({ x, z, t: 0 }); burst(x, .3, z, 7, SPARK, 3.4, 1.3, 6); };
        if (on) { for (const e of G.ents) { if (e.gone || e.off || e.toss || e.z > 1.4 || e.z < -G.able.ahead) continue; strike(e.lane * LANE, e.z); G.clear(e, true); G.points(); m.jolt = 1; audio.zap(); } if ((m.idle -= dt) <= 0) { m.idle = .75; strike((rnd() < .5 ? -1 : 1) * (LANE * 1.5 + 1.2 + rnd()), -8 - rnd() * 5); } }
        for (let i = m.bolts.length; i--;) { const q = m.bolts[i]; q.t += dt; q.z += S.v * dt; if (q.t > .3) m.bolts.splice(i, 1); }
        m.bolt.put(m.bolts, q => { const top = m.cloud.position.y - .5; dummy.position.set(q.x, 0, q.z); dummy.rotation.set(0, 0, Math.atan2(q.x - m.cx, top) * .8); dummy.scale.set(1.5 * (1 - q.t / .3 * .75), Math.hypot(top, q.x - m.cx), 1); });
        // indoors: the door is open, the tears come out of it
        const h = m.in; m.home.visible = m.pool.visible = h > .02; m.home.position.set(S.x, S.y - (1 - h) * .3, -.12); m.home.scale.set(h, h * (1 + Math.sin(m.t * 26) * .02 * h), h); m.pool.position.set(S.x, .05, 1.25); m.pool.scale.setScalar(Math.max(.01, h * Math.min(1.35, .4 + (2.6 - S.zoom) * .45)));
        m.drops.put(h > .5 ? m.tears : [], i => { const j = i % 2, u = ((i >> 1) / 13 + m.t * 1.25) % 1, s = j ? 1 : -1, t = u * .85; G.hero.irises[j].getWorldPosition(eye); const w = Math.sign(eye.x - S.x) || s; dummy.position.set(eye.x + w * t * 1.25, eye.y + 1.7 * t - 4.6 * t * t, eye.z + .12 + t * .75); if (dummy.position.y < .04) return false; dummy.scale.setScalar(h * Math.min(1, .4 + u * 3) * (1.1 + (i % 3) * .35)); });
        if (inside && rnd() < dt * 22) burst(S.x + (rnd() - .5) * 2, .1, 1.3, 1, RAIN, 1.6, 1, 6);
      },
      bye() { inside = false; hop.up = 0; G.hero.root.rotation.x = 0; } },
    // hasn't left the house for days, so the house comes along. Penny sleeps, and eats at the same time, and every third day there is more of Penny
    penny: { mode: 'nap', bare: 1, lift: .3, face: 1, round: 2.7, side: .25, chin: .45, still: 1, pull: 1, hush: 1, fold: new THREE.Color(0xd8cfc2), shut: () => 1, plump: m => m.fat, munch: m => m.t < .3 ? 0 : .3 + .3 * Math.sin(m.t * 17), view: () => [.35, -.5, .1], hit: (x, z, S, a, m) => m.boom > 0 ? z > -a : z > -2.4 && Math.abs(x - S.x) < 1.3 + m.fat * 1.5,
      make() {
        const root = new THREE.Group(), c = { m: 'cloth', snow: 0, jitter: .02 }, w = { m: 'plaster', snow: 0, jitter: .02 }, d = { m: 'wood', snow: 0, jitter: .05 };
        // one room without a roof, so that we can look in and over it: a rug, a cushion, low walls, and a gable at the far end
        const room = lump(b => {
          b.box(0x8f6a48, [0, .08, 0], [2.1, .16, 2.9], N0, d).box(0xb08a68, [0, .175, .25], [1.75, .05, 2.05], N0, { ...c, fine: 3 }); for (const s of two) b.box(0xf2dcc0, [s * 1.02, .44, 0], [.1, .62, 2.9], N0, w).box(0xc9566a, [s * 1.02, .77, 0], [.17, .07, 2.98], N0, d);
          const g = new THREE.Shape(); g.moveTo(-1.07, 0); g.lineTo(1.07, 0); g.lineTo(1.07, .95); g.lineTo(0, 1.62); g.lineTo(-1.07, .95); g.closePath(); b.add(new THREE.ExtrudeGeometry(g, { depth: .1, bevelEnabled: false }), 0xf7e6cc, [0, .1, -1.45], N0, 1, w); for (const s of two) b.box(0xc9566a, [s * .58, 1.44, -1.4], [1.42, .1, .26], [0, 0, s * -.56], d);
          b.box(0x8fd0f0, [-.55, .78, -1.33], [.46, .42, .03], N0, { m: 'glaze', snow: 0 }); for (const s of two) b.box(0xffffff, [-.55, .78 + s * .22, -1.32], [.54, .05, .05], N0, d).box(0xffffff, [-.55 + s * .25, .78, -1.32], [.05, .48, .05], N0, d); b.box(0xffffff, [-.55, .78, -1.31], [.035, .42, .04], N0, d);
          b.sph(0xec7fa8, [0, .27, .1], [.86, .14, .98], N0, c).tor(0xffb3cc, [0, .32, .1], .8, .085, [P / 2, 0, 0], c);
        });
        const bowl = lump(b => { b.lathe(0x3f8fd0, [[.001, .02], [.2, .02], [.27, .2], [.23, .2], [.18, .07], [.001, .07]], N0, N0, 1, { m: 'glaze', snow: 0, seg: 18 }); for (let i = 0; i < 9; i++) b.sph(FOOD[i % 3], [Math.cos(i * 2.4) * .13 * (i % 3) / 2, .17 + (i % 2) * .03, Math.sin(i * 2.4) * .13 * (i % 3) / 2], [.055, .045, .055], N0, { m: 'cookie', snow: 0, lo: 1 }); });
        const n = 9, bites = crowd(b => b.sph(0xb8763a, N0, [.065, .05, .065], N0, { m: 'cookie', snow: 0, lo: 1 }), n, charMat); bites.castShadow = false;
        const cal = canvasTex(384, 384, g => { for (let i = 0; i < 9; i++) { g.save(); g.translate(i % 3 * 128, (i / 3 | 0) * 128); g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#d8344a'; g.fillRect(0, 0, 128, 40); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '800 28px Grandstander, sans-serif'; g.fillText('DAY', 64, 23); g.fillStyle = i % 3 === 2 ? '#d8344a' : '#2a2430'; g.font = '800 82px Grandstander, sans-serif'; g.fillText(i + 1, 64, 91); g.restore(); } }); cal.repeat.set(1 / 3, 1 / 3);
        const day = new THREE.Mesh(new THREE.PlaneGeometry(.66, .66), new THREE.MeshBasicMaterial({ map: cal, toneMapped: false })), kilo = word('+1 kg', '#ffffff', '#c2306c', 320); day.position.set(.5, .92, -1.3); room.add(day); bowl.position.set(.68, .2, .95); room.add(bowl);
        const rings = [0, 1].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(1, .06, 8, 40, P), new THREE.MeshBasicMaterial({ color: 0xffc4dc, transparent: true, depthWrite: false, fog: false })); r.visible = false; root.add(r); return r; });
        root.add(room, bites, kilo); return { root, room, bowl, bites, cal, kilo, rings, list: Array.from({ length: n }, (_, i) => i), fat: 0, t: 0 };
      },
      begin(m) { m.t = 0; m.fat = 0; m.day = -1; m.boom = 0; m.up = 9; m.goal = 0; m.chew = 0; },
      step(m, S, dt, k, on) {
        m.t += dt; m.up += dt; m.boom = Math.max(0, m.boom - dt); const day = Math.min(8, Math.floor(m.t / .6)); // nine days in six seconds
        if (on && day !== m.day) { m.day = day; m.cal.offset.set(day % 3 / 3, (2 - (day / 3 | 0)) / 3); audio.page(); if (day % 3 === 2) { m.goal = (day + 1) / 9; m.up = 0; m.boom = .45; audio.plump(day / 3 | 0); G.shake(.16); for (let i = 0; i < 18; i++) burst(S.x + (rnd() - .5) * 3.4, .12, (rnd() - .5) * 2.6, 1, SNOWY, 3, 1.5, 6); } }
        m.fat = damp(m.fat, on ? m.goal : 0, on ? 13 : 16, dt); const hop = m.up < .5 ? Math.sin(m.up / .5 * P) : 0, wide = 1 + m.fat * .62;
        m.root.position.set(S.x, S.y, 0); m.room.scale.set(Math.max(.01, k * wide * (1 + hop * .1)), Math.max(.01, k * (1 - hop * .08)), Math.max(.01, k * (1 + m.fat * .12))); m.room.rotation.z = Math.sin(G.time * 7) * .014;
        // from the bowl into the mouth, all by itself
        G.hero.biscuit.localToWorld(v.set(0, .885, .8)); m.root.worldToLocal(v); eye.set(.68, .4, .95).multiply(m.room.scale); m.bites.put(on ? m.list : [], i => { const u = (i / 9 + m.t * 1.5) % 1; dummy.position.lerpVectors(eye, v, u); dummy.position.y += Math.sin(u * P) * .62; dummy.rotation.set(u * 9 + i, u * 7, 0); dummy.scale.setScalar(k * (u > .93 ? .4 : 1.15)); });
        if (on && (m.chew -= dt) <= 0) { m.chew = .37; audio.munch(); burst(S.x + v.x, S.y + v.y, v.z + .1, 2, FOOD, .9, .6, 5); }
        const u = m.up / .8; put(m.kilo, 0, 1.75 + u * .9, .4, u < 1 ? k * .72 * Math.min(1, u * 9) : 0, Math.min(1, (1 - u) * 3));
        m.rings.forEach((r, i) => { const t = clamp((.45 - m.boom) / .45 * 1.15 - i * .15, 0, 1); r.visible = m.boom > 0 && t > 0 && t < 1; r.position.set(-S.x * t, .1, -1.6 - t * 11); r.scale.setScalar(1.2 + t * 3); r.material.opacity = (1 - t) * .85; });
        if (rnd() < dt * 26) burst(S.x + (rnd() - .5) * 2 * wide, .1, 1.5, 1, SNOWY, 2, 1.3, 6);
      } },
    // a mouse. Definitely a mouse. Small, with round ears and a long tail, and the real mice in front haven't noticed anything. Everybody else jumps out of the way
    sunny: { get face() { return peek ? 1 : 0; }, big: .72, bare: 1, how: 'aside', hush: 1, view: () => [-.75, -1.05, -.2], hit(x, z, S, a, m) { if (z < -a - S.v * .05) return false; if (m.eeks.length < 5 && z < -1) m.eeks.push({ x, z, t: 0 }); return true; },
      make() {
        const root = new THREE.Group(), o = { m: 'cloth', fine: 2, snow: 0, jitter: .04 }, FUR = 0x8f8a94, PINK = 0xf0a0b0;
        // what Sunny wears: a headband with two very round ears, and a button for a nose
        const ears = lump(b => { b.tor(0x5a5560, [0, .02, 0], .2, .016, N0, { ...o, seg: 24, arc: P }).sph(0xff7f96, [0, -.19, .3], [.044, .038, .036], N0, { m: 'glaze', snow: 0 }); for (const s of two) { b.sph(FUR, [s * .235, .25, -.02], [.21, .21, .04], [0, s * -.2, 0], o).sph(PINK, [s * .235, .245, .012], [.15, .15, .026], [0, s * -.2, 0], o).box(0xffffff, [s * .017, -.268, .25], [.03, .055, .014], N0, { m: 'glaze', snow: 0, jitter: 0 }); for (let i = -1; i < 2; i++) b.limb(0x2a2430, [[s * .05, -.215 + i * .008, .25], [s * .19, -.2 + i * .035, .24], [s * .31, -.215 + i * .07, .2]], [.005, .005, .003], { m: 'glaze', snow: 0, n: 5, seg: 4 }); } });
        const tail = lump(b => b.limb(PINK, [[0, 0, 0], [0, .1, .34], [.1, .34, .62], [-.04, .56, .86], [.1, .74, 1.02]], [.045, .04, .034, .026, .014], { m: 'skin', snow: 0, n: 16, seg: 7 }));
        const mice = crowd(b => { // in full gallop, facing away from us
          b.sph(0xa59fa8, [0, .17, .03], [.13, .125, .21], N0, o).sph(0xa59fa8, [0, .23, -.2], [.1, .095, .125], N0, o).sph(PINK, [0, .22, -.325], [.022, .02, .018], N0, { ...o, lo: 1 }).limb(PINK, [[0, .16, .22], [.05, .22, .4], [-.03, .34, .56]], [.02, .016, .008], { m: 'skin', snow: 0, n: 8, seg: 5 });
          for (const s of two) { b.sph(0x8f8a94, [s * .095, .335, -.16], [.082, .082, .02], [0, s * -.2, 0], o).sph(0x111014, [s * .055, .26, -.29], [.018, .02, .014], N0, { m: 'glaze', lo: 1, snow: 0 }); for (const e of two) b.limb(PINK, [[s * .07, .09, .03 + e * .11], [s * .08, .03, .04 + e * .2]], [.026, .018], { m: 'skin', snow: 0, n: 3, seg: 5 }); }
        }, 9, charMat); const cheese = lump(b => { const w = new THREE.Shape(); w.moveTo(-.85, 0); w.lineTo(.85, -.62); w.lineTo(.85, .62); w.closePath(); b.add(new THREE.ExtrudeGeometry(w, { depth: .5, bevelEnabled: false }).rotateX(-P / 2), 0xffc62e, [0, 0, 0], [0, P / 2, 0], 1, { m: 'glaze', snow: 0, jitter: .02 }); for (const [x, y, z, r] of [[.3, .5, -.45, .13], [-.22, .5, -.3, .1], [.05, .5, .05, .11], [-.3, .5, -.68, .08], [.35, .26, -.86, .13], [-.15, .3, -.86, .1], [0, .27, .86, .06], [.34, .2, .1, .09], [-.34, .28, .1, .1]]) b.sph(0xd98a10, [x, y, z], [r, r * .5, r], N0, { m: 'glaze', snow: 0, lo: 1 }); }); const eek = [0, 1, 2, 3, 4].map(() => word('EEK!', '#ffffff', '#5a3fa0')); root.add(mice, tail, cheese, ...eek);
        return { root, own: ears, head: [0, .2, -.03], tail, cheese, mice, eek, eeks: [], herd: Array.from({ length: PHONE ? 7 : 9 }, (_, i) => i), t: 0 };
      },
      begin(m) { m.t = 0; m.pip = .3; m.n = 0; m.eeks.length = 0; m.cx = G.hero.root.position.x; peek = false; },
      step(m, S, dt, k, on) {
        m.t += dt; peek = on && (m.t > .5 && m.t < 2 || m.t > 3.5 && m.t < 5); if (on && (m.pip -= dt) <= 0) { m.pip = .34 + rnd() * .3; audio.squeak(m.n++); }
        const q = G.hero.root.scale.x, back = G.hero.bone.t1; back.getWorldPosition(v); m.tail.position.copy(v); m.tail.scale.setScalar(Math.max(.01, k * q * 1.25)); m.tail.rotation.set(Math.sin(m.t * 9) * .12, Math.sin(m.t * 11) * .4, 0);
        // the best part of the plan: they have got the cheese already
        m.cx = damp(m.cx, S.x, 4, dt); m.cheese.position.set(m.cx, .5 + Math.abs(Math.sin(m.t * 14)) * .1, -3.9 - (on ? 0 : (1 - k) * 9)); m.cheese.rotation.set(Math.sin(m.t * 14) * .05, Math.sin(m.t * 5) * .1, Math.sin(m.t * 9) * .06); m.cheese.scale.setScalar(Math.max(.01, k));
        m.mice.put(m.herd, i => { const lane = [0, -1, 1][i % 3], row = i / 3 | 0, away = on ? 0 : (1 - k) * 9, z = (i < 4 ? -3.5 - (i >> 1) * .75 : -2.3 - row * 1.5 - (i % 3 ? .6 : 0) + Math.sin(m.t * 3 + i) * .3) - away - (1 - Math.min(1, m.t * 2.5)) * -6; dummy.position.set(i < 4 ? m.cx + (i % 2 - .5) * .75 : lane * LANE + Math.sin(m.t * 5 + i * 2.1) * .42, Math.abs(Math.sin(m.t * 15 + i * 1.7)) * .13, z); dummy.rotation.set(Math.cos(m.t * 15 + i * 1.7) * .16, Math.cos(m.t * 5 + i * 2.1) * -.25, 0); dummy.scale.setScalar(Math.max(.01, k * 1.45)); if (on && rnd() < dt * 4) burst(dummy.position.x, .06, z + .3, 1, SNOWY, 1.2, .9, 5); });
        for (let i = m.eeks.length; i--;) { const e = m.eeks[i]; e.t += dt; e.z += S.v * dt * .45; if (e.t > .7) m.eeks.splice(i, 1); }
        m.eek.forEach((s, i) => { const e = m.eeks[i]; if (!e) { s.visible = false; return; } put(s, e.x, 2.2 + e.t * 1.4, e.z, k * .95 * Math.min(1, e.t * 10), Math.min(1, (.7 - e.t) * 5)); });
      },
      bye() { peek = false; } },
  };
}
