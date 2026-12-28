// Reads the songs of the world being played. Each world writes its own in songs.js: letter, octave, then how many beats; "/" is a silence. chords: one per bar.
import { WORLD } from './worlds/index.js';
export const TUNES = WORLD.songs;
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const midi = n => { const [, l, a, o] = /^([A-G])([b#]?)(\d)$/.exec(n); return 12 * (+o + 1) + STEP[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0); };
/** Turns a song into a list of moments: [beat, note, length], its chords as roots and kinds, and how long it is. */
export function read(id) {
  const t = TUNES[id]; let at = 0; const notes = []; for (const w of t.notes.trim().split(/\s+/)) { const [n, d] = w.split(':'); if (n !== '/') notes.push([at, midi(n), +d]); at += +d; }
  return { ...t, notes, beats: at, chords: t.chords.split(' ').map(c => { const [, l, a, m] = /^([A-G])([b#]?)(m?)$/.exec(c); return [36 + ((STEP[l] + (a === 'b' ? -1 : a === '#' ? 1 : 0) + 12) % 12), m ? 3 : 4]; }) };
}
