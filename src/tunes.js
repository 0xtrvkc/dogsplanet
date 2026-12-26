// Old carols everybody knows and nobody owns, written down as notes. Letter, octave, then how many beats; "/" is a silence. chords: one per bar.
const CAROL = 'Bb5:1 A5:.5 Bb5:.5 G5:1 ', UP = 'D6:1 C6:.5 D6:.5 Bb5:1 ';
export const TUNES = {
  jingle: { bpm: 104, bar: 4, notes: `E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2
    E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1.5 E5:.5 G5:1 G5:1 F5:1 D5:1 C5:4
    G4:1 E5:1 D5:1 C5:1 G4:4 G4:1 E5:1 D5:1 C5:1 A4:4 A4:1 F5:1 E5:1 D5:1 B4:4 G5:1 G5:1 F5:1 D5:1 E5:4
    G4:1 E5:1 D5:1 C5:1 G4:4 G4:1 E5:1 D5:1 C5:1 A4:4 A4:1 F5:1 E5:1 D5:1 G5:1 G5:1 G5:1 G5:1 A5:1 G5:1 F5:1 D5:1 C5:2 G5:2`,
    chords: 'C C C C F C D G C C C C F C G C C C C F F G G C C C C F F G G C' },
  tannenbaum: { bpm: 96, bar: 3, notes: `F5:.75 F5:.25 F5:1 G5:1 A5:.75 A5:.25 A5:1.5 A5:.5 G5:.5 A5:.5 Bb5:1 E5:1 G5:1 F5:1 C5:1 F5:.75 F5:.25 F5:1 G5:1 A5:.75 A5:.25 A5:1.5 A5:.5 G5:.5 A5:.5 Bb5:1 E5:1 G5:1 F5:1 /:.5 C6:.5
    C6:.5 A5:.5 D6:1.5 C6:.5 C6:.5 Bb5:.5 Bb5:1.5 Bb5:.5 Bb5:.5 G5:.5 C6:1.5 Bb5:.5 Bb5:.5 A5:.5 A5:1 C5:1 F5:.75 F5:.25 F5:1 G5:1 A5:.75 A5:.25 A5:1.5 A5:.5 G5:.5 A5:.5 Bb5:1 E5:1 G5:1 F5:1 C5:1`,
    chords: 'F F C F F F C F F Gm C F F F C F' },
  carol: { bpm: 150, bar: 3, notes: CAROL.repeat(8) + UP.repeat(4) + CAROL.repeat(4) + 'D6:.5 D6:.5 D6:1 D6:1 C6:.5 C6:.5 C6:1 C6:1 Bb5:.5 Bb5:.5 Bb5:1 Bb5:1 A5:.5 A5:.5 A5:1 A5:1 ' + 'D5:.5 E5:.5 F#5:.5 G5:.5 A5:.5 Bb5:.5 A5:1 G5:2 '.repeat(2) + CAROL.repeat(4) + 'G5:3 /:3',
    chords: 'Gm Gm Eb D Gm Gm Eb D Gm F Eb D Gm Gm Eb D Gm F Eb D D Gm D Gm Gm F Eb D Gm Gm' },
  deck: { bpm: 126, bar: 4, notes: `C6:1.5 Bb5:.5 A5:1 G5:1 F5:1 G5:1 A5:1 F5:1 G5:.5 A5:.5 Bb5:.5 G5:.5 A5:1.5 G5:.5 F5:1 E5:1 F5:2 C6:1.5 Bb5:.5 A5:1 G5:1 F5:1 G5:1 A5:1 F5:1 G5:.5 A5:.5 Bb5:.5 G5:.5 A5:1.5 G5:.5 F5:1 E5:1 F5:2
    G5:1.5 A5:.5 Bb5:1 G5:1 A5:1.5 Bb5:.5 C6:1 G5:1 A5:.5 B5:.5 C6:1 D6:.5 E6:.5 F6:1 E6:1 D6:1 C6:2 C6:1.5 Bb5:.5 A5:1 G5:1 F5:1 G5:1 A5:1 F5:1 D6:.5 D6:.5 D6:.5 D6:.5 C6:1.5 Bb5:.5 A5:1 G5:1 F5:2`,
    chords: 'F F C F F F C F C F C C F F Bb F' },
  wewish: { bpm: 138, bar: 3, lead: 1, notes: `D5:1 G5:1 G5:.5 A5:.5 G5:.5 F#5:.5 E5:1 E5:1 E5:1 A5:1 A5:.5 B5:.5 A5:.5 G5:.5 F#5:1 D5:1 D5:1 B5:1 B5:.5 C6:.5 B5:.5 A5:.5 G5:1 E5:1 D5:.5 D5:.5 E5:1 A5:1 F#5:1 G5:2 D5:1
    G5:1 G5:1 G5:1 F#5:2 F#5:1 G5:1 F#5:1 E5:1 D5:2 A5:1 B5:1 A5:.5 A5:.5 G5:.5 G5:.5 D6:1 D5:1 D5:.5 D5:.5 E5:1 A5:1 F#5:1 G5:2`,
    chords: 'G C A D B Em C G G D Em D G D C G' },
  silent: { bpm: 112, bar: 6, notes: `G5:1.5 A5:.5 G5:1 E5:3 G5:1.5 A5:.5 G5:1 E5:3 D6:2 D6:1 B5:3 C6:2 C6:1 G5:3 A5:2 A5:1 C6:1.5 B5:.5 A5:1 G5:1.5 A5:.5 G5:1 E5:3 A5:2 A5:1 C6:1.5 B5:.5 A5:1 G5:1.5 A5:.5 G5:1 E5:3
    D6:2 D6:1 F6:1.5 D6:.5 B5:1 C6:3 E6:3 C6:1.5 G5:.5 E5:1 G5:1.5 F5:.5 D5:1 C5:6`,
    chords: 'C C G C F C F C G C G C' },
};
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const midi = n => { const [, l, a, o] = /^([A-G])([b#]?)(\d)$/.exec(n); return 12 * (+o + 1) + STEP[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0); };
/** Turns a carol into a list of moments: [beat, note, length], its chords as roots and kinds, and how long it is. */
export function read(id) {
  const t = TUNES[id]; let at = 0; const notes = []; for (const w of t.notes.trim().split(/\s+/)) { const [n, d] = w.split(':'); if (n !== '/') notes.push([at, midi(n), +d]); at += +d; }
  return { ...t, notes, beats: at, chords: t.chords.split(' ').map(c => { const [, l, a, m] = /^([A-G])([b#]?)(m?)$/.exec(c); return [36 + ((STEP[l] + (a === 'b' ? -1 : a === '#' ? 1 : 0) + 12) % 12), m ? 3 : 4]; }) };
}
