// Every sound is made by the game itself: songs on a music box, a rhythm that follows his running, paws on the ground, and Choky's bark. The songs, the rhythm and the visitor's sound belong to the world.
import { read, TUNES } from './tunes.js';
import { WORLD } from './worlds/index.js';
let ac, master, music, room, noiseBuf, on = true, tune = null, want = WORLD.tune, beat = 0, nextT = 0, ni = 0, tempo = 0, playing = false;
const songs = {}, hz = m => 440 * 2 ** ((m - 69) / 12), LIFT = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
export const audio = {
  init() {
    if (ac) { ac.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC(); master = ac.createGain(); master.gain.value = on ? .75 : 0; const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination); music = ac.createGain(); music.gain.value = playing ? .5 : .32; music.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // a small snowy hall for the bells to ring in
    const len = Math.floor(ac.sampleRate * 1.7), ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < len; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; } room = ac.createConvolver(); room.buffer = ir; const wet = ac.createGain(); wet.gain.value = .3; room.connect(wet); wet.connect(master); music.connect(room); setInterval(tick, 40);
  },
  get on() { return on; }, toggle() { on = !on; if (master) master.gain.setTargetAtTime(on ? .75 : 0, ac.currentTime, .05); return on; },
  /** A run begins or ends. The next song starts at once instead of at the end of the bar. */
  run(v) { if (v !== playing) tune = null; playing = v; if (music) music.gain.setTargetAtTime(v ? .5 : .32, ac.currentTime, .5); }, tempo(v) { tempo = v; }, theme(id) { want = TUNES[id] ? id : WORLD.tune; }, suspend(v) { if (ac) v ? ac.suspend() : ac.resume(); },
  treat(n) { const f = hz(84 + LIFT[n % 10]); tone('triangle', f, .1, .2); tone('sine', f * 2, .05, .14, .03); },
  power() { [0, 4, 7, 12, 16].forEach((s, i) => box(76 + s, .13, .9, i * .055)); },
  cheer() { [0, 4, 7, 12, 7, 12, 16].forEach((s, i) => box(72 + s, .14, .8, i * .075)); jingle(.12, 0); jingle(.12, .15); jingle(.12, .3); },
  /** A small dog's woof: a throat that drops quickly, with breath in it. */
  /** How high the dog's own voice is: a small dog has a higher one. */
  pitch: 1,
  bark(p = 1) { p *= audio.pitch; if (!ac) return; const t = ac.currentTime; [0, .13].forEach((dl, i) => { const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(), f2 = ac.createBiquadFilter(), k = p * (i ? .92 : 1), at = t + dl; o.type = 'sawtooth'; o.frequency.setValueAtTime(330 * k, at); o.frequency.exponentialRampToValueAtTime(620 * k, at + .025); o.frequency.exponentialRampToValueAtTime(210 * k, at + .12); f.type = 'bandpass'; f.Q.value = 1.6; f.frequency.setValueAtTime(700, at); f.frequency.linearRampToValueAtTime(1500, at + .03); f.frequency.linearRampToValueAtTime(600, at + .12); f2.type = 'lowpass'; f2.frequency.value = 3600; env(g, i ? .34 : .62, .13, at); o.connect(f); f.connect(f2); f2.connect(g); g.connect(master); g.connect(room); o.start(at); o.stop(at + .2); noise(i ? .1 : .2, .07, 1700, 'bandpass', at); }); },
  yip() { const k = audio.pitch; tone('sawtooth', 700 * k, .1, .14, .02, voiceBox(), 1250 * k); tone('sawtooth', 1100 * k, .07, .16, .15, voiceBox(), 620 * k); },
  voice(w) { if (!ac) return; if (w === 'S') { [0, 5, 9].forEach((s, i) => box(86 + s, .05, .4, i * .07)); return; } const f = w === 'C' ? 420 * audio.pitch : 190; for (let i = 0; i < 3; i++) tone('sawtooth', f * (1 + ((i * 37) % 7 - 3) * .06), .05, .08, i * .1, voiceBox(), f * 1.25); },
  crash(kind) { noise(.32, .2, kind === 'burst' ? 2600 : 900); if (kind === 'burst') [12, 16, 19].forEach((s, i) => box(72 + s, .08, .4, i * .04)); }, bonk() { tone('sine', 190, .7, .22, 0, master, 70); noise(.3, .22, 500); },
  nap() { [12, 9, 5, 4, 0].forEach((s, i) => box(65 + s, .16, 1.6, i * .24)); }, jump() { tone('sine', 380, .12, .16, 0, master, 820); noise(.07, .12, 1200); }, land() { noise(.16, .1, 420); }, slide() { noise(.16, .5, 1500, 'bandpass'); }, whoosh() { noise(.05, .12, 1800, 'bandpass'); }, paw(n) { noise(.045 + (n % 2) * .015, .05, 700 + (n % 3) * 120); }, near() { noise(.25, .22, 2400, 'bandpass'); tone('sine', 900, .1, .18, 0, master, 1900); },
  gust() { if (!ac) return; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.Q.value = 2.2; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(900, t + 1.2); f.frequency.linearRampToValueAtTime(400, t + 3); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + 1); g.gain.linearRampToValueAtTime(0, t + 3.4); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 3.5); },
  /** What a dog's ability sounds like when it starts. */
  ability(id) {
    if (id === 'choky') for (let i = 0; i < 9; i++) tone('sawtooth', 105 + (i % 3) * 9, .3, .1, i * .055, voiceBox(), 150);
    else if (id === 'cony') { audio.yip(); audio.boing(); } else if (id === 'brown') { tone('sine', 300, .3, .35, 0, master, 620); audio.pss(); }
    else if (id === 'esper') { tone('triangle', 240, .3, .9, 0, master, 1500); tone('sine', 480, .12, .9, 0, master, 3000); } else if (id === 'tco') { for (const at of [0, .2]) for (const f of [440, 554]) tone('square', f, .1, .15, at); audio.putt(1); } else if (id === 'jinny') { tone('sawtooth', 160, .22, .5, 0, voiceBox(), 1900); tone('triangle', 520, .2, .4, .12, master, 2600); noise(.3, .45, 2600, 'bandpass'); } else if (id === 'jasmine') { [0, 2, 4].forEach((s, i) => box(79 + s, .12, .25, i * .11)); noise(.3, .4, 900); }
    else if (id === 'gluta') [0, 4, 7, 11, 14].forEach((s, i) => box(72 + s, .16, .9, i * .09)); else if (id === 'gollum') { tone('triangle', 420, .3, .5, 0, master, 90); audio.slide(); } else if (id === 'jumbo') { [7, 4, 0].forEach((s, i) => box(65 + s, .18, 1, i * .16)); }
    else if (id === 'nuan') [0, 0, 0, 5, 9, 12].forEach((s, i) => tone('square', hz(67 + s), .09, i === 5 ? .4 : .11, i * .1)); else if (id === 'lukchin') { audio.bark(.9); audio.bowl(); } else if (id === 'garden') { for (let i = 0; i < 3; i++) tone('sawtooth', (760 - i * 70) * audio.pitch, .11, .22, i * .24, voiceBox(), (1050 - i * 60) * audio.pitch); [0, 4, 7, 12].forEach((s, i) => box(72 + s, .14, .9, i * .1)); } else if (id === 'sanim') for (let i = 0; i < 7; i++) tone('sawtooth', (620 - (i % 2) * 130) * audio.pitch, .16, .08, i * .085, voiceBox(), (760 - (i % 2) * 130) * audio.pitch);
    else if (id === 'merle') { audio.meow(); setTimeout(() => audio.meow(), 190); } else if (id === 'beta') { audio.wave(); tone('triangle', 200, .25, .5, 0, master, 900); } else if (id === 'nomklong') [0, 3, 0, 5, 3, 7].forEach((s, i) => tone('triangle', hz(55 + s), .24, .12, i * .13)); // on tiptoe
  },
  /** What the Gluta Story dogs need. */
  squeak(n) { const f = 880 * [1, 1.12, 1.26, 1.5, 1.68][n % 5]; tone('triangle', f, .16, .09, 0, master, f * 1.7); tone('triangle', f * 1.5, .12, .1, .09, master, f * .95); },
  /** Somebody says it to her, a little higher each time. */ love(n) { const s = [0, 2, 4, 7, 9, 12][n % 6]; box(76 + s, .13, .6); box(83 + s, .09, .7, .09); },
  snore() { for (let i = 0; i < 7; i++) tone('sawtooth', 66 + (i % 2) * 9, .3, .09, i * .05, voiceBox(), 84); tone('sine', 520, .1, .4, .36, master, 900); }, clang() { tone('sine', 150, .5, .22, 0, master, 88); for (const [f, v, d] of [[412, .1, .7], [663, .07, .5], [1130, .045, .35]]) tone('triangle', f, d, v, 0, master); noise(.09, .16, 900); }, bowl() { tone('sine', 120, .3, .22, 0, master, 62); noise(.12, .2, 380); }, bloom(n) { [0, 4].forEach((s, i) => box(72 + [0, 4, 7, 11, 14, 11, 7, 4][n % 8] + s, .09, .9, i * .07)); }, mango() { tone('sine', 520, .3, .1, 0, master, 170); noise(.2, .1, 900); }, meow() { const f = 620 + Math.random() * 260; tone('sawtooth', f, .13, .16, 0, voiceBox(), f * 1.5); tone('sawtooth', f * 1.5, .13, .24, .13, voiceBox(), f * .9); }, wave() { noise(.2, .6, 900, 'bandpass'); noise(.1, .5, 3000, 'bandpass'); }, fizz() { noise(.15, .24, 2300, 'bandpass'); tone('triangle', 130, .16, .2, 0, master, 190); },
  /** Jasmine jumps out of the snow. */
  boo() { tone('sawtooth', 300 * audio.pitch, .3, .3, 0, voiceBox(), 720 * audio.pitch); tone('triangle', 260, .28, .35, 0, master, 1040); noise(.26, .2, 1300); },
  boing() { tone('triangle', 170, .34, .4, 0, master, 620); tone('sine', 340, .12, .3, .02, master, 1240); }, snap() { tone('triangle', 1300, .26, .35, 0, master, 180); noise(.3, .12, 700); }, swish() { noise(.13, .2, 1100, 'bandpass'); }, putt(k) { tone('sawtooth', 62 + 34 * k, .16, .09, 0, voiceBox(), 48 + 26 * k); }, screech() { tone('sawtooth', 1150, .42, .035, 0, voiceBox(), 780); tone('triangle', 1720, .36, .06, .03, master, 1180); noise(.42, .13, 2100, 'bandpass'); }, pss() { noise(.17, .1, 3400, 'bandpass'); }, /** Whoever drops the treats from the sky is here. */
  visitor() { if (ac) WORLD.sound.visitor({ noise, tone, box, jingle, voiceBox, music, master, now: ac.currentTime }); },
};
let vb; function voiceBox() { if (!vb && ac) { vb = ac.createBiquadFilter(); vb.type = 'bandpass'; vb.frequency.value = 850; vb.Q.value = .8; const g = ac.createGain(); g.gain.value = 2; vb.connect(g); g.connect(master); } return vb; }
function env(g, v, d, t) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0008, t + d); }
/** at: seconds from now. */
function tone(type, f, v, d, at = 0, out = master, f2) { if (!ac) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d * .6); env(g, v, d, t); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05); }
function swell(f, v, d, at) { const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .3); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g); g.connect(music); o.start(t); o.stop(t + d + .05); }
/** One tooth of a music box. */
function box(m, v, d, at = 0, out = music) { const f = hz(m); tone('sine', f, v, d, at, out); tone('sine', f * 3.01, v * .22, d * .4, at, out); tone('triangle', f * 2, v * .14, d * .6, at, out); }
function noise(v, d, fr, type = 'lowpass', at = 0, out = master) { if (!ac) return; const t = Math.max(ac.currentTime, at || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; f.type = type; f.frequency.value = fr; env(g, v, d, t); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .5); s.stop(t + d + .05); }
/** The small thing that keeps the beat: v how loud, at when. Sleigh bells at Christmas. */
const jingle = (v, at) => { if (ac) WORLD.sound.beat({ noise, tone, box, jingle, voiceBox, music, master, now: ac.currentTime }, v, at); };
function tick() {
  if (!ac || ac.state !== 'running') return; if (!tune || (tune.id !== want && beat % tune.bar === 0)) { tune = songs[want] ||= { id: want, ...read(want) }; beat = 0; ni = 0; nextT = Math.max(nextT, ac.currentTime + .15); }
  const len = 60 / (tune.bpm * (playing ? 1 + tempo * .22 : .82)); if (nextT < ac.currentTime - .3) nextT = ac.currentTime + .05;
  while (nextT < ac.currentTime + .14) { // half a beat at a time
    const at = nextT - ac.currentTime, lead = tune.lead || 0; while (ni < tune.notes.length && tune.notes[ni][0] < beat + .5 - 1e-6) { const [b, m, d] = tune.notes[ni++], o = at + (b - beat) * len; box(m, .2, .5 + d * len * 1.3, o); if (playing && tempo > .25) box(m + 12, .05, .4, o); if (playing && d >= 1) box(m - (d >= 2 ? 5 : 12), .05, .6, o + .01); }
    const bb = beat - lead, bar = Math.floor(bb / tune.bar), inBar = bb - bar * tune.bar, whole = Math.abs(bb % 1) < .01, C = bb >= 0 && tune.chords[bar % tune.chords.length];
    if (C && tune.cosy) { // a long low note, a warm chord that swells underneath, and a harp going up and down
      const [r, third] = C; if (inBar === 0) { tone('triangle', hz(r), .3, len * 3.6, at, music); for (const k of [12, 12 + third, 19]) swell(hz(r + k), .05, len * 4.3, at); } if (inBar > 0) tone('triangle', hz(r + [0, 24, 24 + third, 31, 36, 31, 24 + third, 24][inBar * 2]), .045, .7, at, music); if (inBar === 2) jingle(.018, at);
    } else if (C) { const [r, third] = C; if (inBar === 0) { tone('triangle', hz(r), .34, len * 1.6, at, music); if (tune.bar === 6) for (const k of [12, 12 + third, 19]) tone('sine', hz(r + k), .07, len * 5.6, at, music); } else if (inBar === tune.bar / 2 && tune.bar !== 3) tone('triangle', hz(r + 7), .24, len * 1.3, at, music); if (tune.bar === 6 ? whole && inBar % 3 > 0 : whole && (tune.bar === 3 ? inBar > 0 : inBar % 2 === 1)) for (const k of [24, 24 + third, 31]) tone('triangle', hz(r + k), .055, .22, at, music); }
    if (playing) { if (whole || tempo > .35 || tune.bar === 6 && whole) jingle(whole ? .07 : .04, at); if (tune.bar !== 6 && inBar === 0) tone('sine', 120, .34, .16, at, music, 52); if (tempo > .5 && whole && inBar === Math.floor(tune.bar / 2)) noise(.1, .08, 2200, 'bandpass', nextT, music); }
    beat += .5; nextT += len / 2; if (beat >= tune.beats - 1e-6) { beat = 0; ni = 0; }
  }
}
