// Old carols everybody knows and nobody owns, written down as notes. Letter, octave, then how many beats; "/" is a silence. chords: one per bar.
// The menu has a song of its own, written for this game: a quiet evening at home, with the dogs by the fire. It goes A A B A.
const HOME = 'A4:1.5 C5:.5 F5:2 E5:.5 F5:.5 E5:.5 D5:.5 A4:2 Bb4:1.5 D5:.5 F5:2 E5:.5 D5:.5 C5:.5 D5:.5 G4:2 A4:1.5 C5:.5 A5:2 G5:.5 A5:.5 G5:.5 F5:.5 D5:2 ', REST = HOME + 'G5:1 F5:1 E5:1 G5:1 F5:3 /:1 ';
const CAROL = 'Bb5:1 A5:.5 Bb5:.5 G5:1 ', UP = 'D6:1 C6:.5 D6:.5 Bb5:1 ';
export const TUNES = {
  hearth: { bpm: 90, bar: 4, cosy: true, notes: HOME + 'Bb4:1 D5:1 G5:1 F5:1 E5:3 /:1 ' + REST + 'D5:1 F5:1 Bb5:1.5 A5:.5 A5:1 G5:.5 F5:.5 C5:2 Bb4:1 D5:1 G5:1.5 F5:.5 E5:1 D5:.5 E5:.5 G5:2 Bb5:1 A5:1 G5:1 F5:1 E5:1 C5:1 A5:2 G5:1.5 F5:.5 D5:1 Bb4:1 C5:1 D5:1 E5:1 G5:1 ' + REST,
    chords: 'F Dm Bb C F Dm Gm C F Dm Bb C F Dm C F Bb F Gm C Bb Am Gm C F Dm Bb C F Dm C F' },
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
  // ten more, for the places that came later
  godrest: { bpm: 132, bar: 4, lead: 1, notes: `E5:1 E5:1 B5:1 B5:1 A5:1 G5:1 F#5:1 E5:1 D5:1 E5:1 F#5:1 G5:1 A5:1 B5:3 E5:1 E5:1 B5:1 B5:1 A5:1 G5:1 F#5:1 E5:1 D5:1 E5:1 F#5:1 G5:1 A5:1 B5:3 B5:1
    C6:1 A5:1 B5:1 C6:1 D6:1 E6:1 B5:1 A5:1 G5:1 E5:1 F#5:1 G5:1 A5:2 G5:1 A5:1 B5:2 C6:1 B5:1 B5:1 A5:1 G5:1 F#5:1 E5:2 G5:.5 F#5:.5 E5:1 A5:2 G5:1 A5:1 B5:1 C6:1 D6:1 E6:1 B5:1 A5:1 G5:1 F#5:1 E5:3`,
    chords: 'Em G Am B Em G Am B Am G Em D G B Em D G B Em' },
  adeste: { bpm: 116, bar: 4, lead: 1, notes: `G5:1 G5:2 D5:1 G5:1 A5:2 D5:2 B5:1 A5:1 B5:1 C6:1 B5:2 A5:1 G5:1 G5:2 F#5:1 E5:1 F#5:1 G5:1 A5:1 B5:1 F#5:2 E5:1.5 D5:.5 D5:3 /:1 D6:2 C6:1 B5:1 C6:2 B5:2 A5:1 B5:1 G5:1 A5:1 F#5:1.5 E5:.5 D5:1 G5:1
    G5:1 F#5:1 G5:1 A5:1 G5:2 D5:1 B5:1 B5:1 A5:1 B5:1 C6:1 B5:2 A5:1 B5:1 C6:1 B5:1 A5:1 G5:1 F#5:2 G5:1 C6:1 B5:2 A5:1.5 G5:.5 G5:3`, chords: 'G D G G C D A D G C D D G G G D Am D D G' },
  jolly: { bpm: 138, bar: 4, notes: `B5:1 B5:1 B5:1 B5:1 A5:1 A5:1 A5:2 G5:1 G5:1 G5:1 G5:1 B5:4 E5:1 E5:1 E5:1 E5:1 D5:1 D5:1 G5:2 A5:1 G5:1 A5:1 B5:1 A5:4 B5:1 B5:1 B5:1 B5:1 A5:1 A5:1 A5:2 G5:1 G5:1 G5:1 G5:1 B5:4 E5:1 E5:1 E5:1 E5:1 D5:1 D5:1 G5:2 A5:1 G5:1 A5:1 B5:1 G5:4`, chords: 'G D Em Bm C G A D G D Em Bm C G D G' },
  auld: { bpm: 112, bar: 4, lead: 1, notes: `C5:1 F5:1.5 F5:.5 F5:1 A5:1 G5:1.5 F5:.5 G5:1 A5:1 F5:1.5 F5:.5 A5:1 C6:1 D6:3 D6:1 C6:1.5 A5:.5 A5:1 F5:1 G5:1.5 F5:.5 G5:1 A5:1 F5:1.5 D5:.5 D5:1 C5:1 F5:3 D6:1
    C6:1.5 A5:.5 A5:1 F5:1 G5:1.5 F5:.5 G5:1 D6:1 C6:1.5 A5:.5 A5:1 C6:1 D6:3 D6:1 C6:1.5 A5:.5 A5:1 F5:1 G5:1.5 F5:.5 G5:1 A5:1 F5:1.5 D5:.5 D5:1 C5:1 F5:3`, chords: 'F C F Bb F C Bb F F C F Bb F C Bb F' },
  hark: { bpm: 126, bar: 4, notes: `C5:1 F5:1 F5:1.5 E5:.5 F5:1 A5:1 A5:1 G5:1 C6:1 C6:1 C6:1.5 Bb5:.5 A5:1 G5:1 A5:2 C5:1 F5:1 F5:1.5 E5:.5 F5:1 A5:1 A5:1 G5:1 C6:1 G5:1 G5:1.5 E5:.5 E5:1 D5:1 C5:2 C6:1 C6:1 C6:1 F5:1 Bb5:1 A5:1 A5:1 G5:1 C6:1 C6:1 C6:1 F5:1 Bb5:1 A5:1 A5:1 G5:1
    D6:1 D6:1 D6:1 C6:1 Bb5:1 A5:1 Bb5:2 G5:1 A5:.5 Bb5:.5 C6:1.5 F5:.5 F5:1 G5:1 A5:2 D6:1.5 D6:.5 D6:1 C6:1 Bb5:1 A5:1 Bb5:2 G5:1 A5:.5 Bb5:.5 C6:1.5 F5:.5 F5:1 G5:1 F5:2`, chords: 'F C F F F C G C F C F C Bb Gm C F Bb Gm C F' },
  kings: { bpm: 144, bar: 3, notes: `B5:2 A5:1 G5:2 E5:1 F#5:1 G5:1 F#5:1 E5:3 B5:2 A5:1 G5:2 E5:1 F#5:1 G5:1 F#5:1 E5:3 G5:2 G5:1 A5:2 A5:1 B5:2 B5:1 D6:1 C6:1 B5:1 A5:1 B5:1 A5:1 G5:2 F#5:1 E5:3 F#5:3
    G5:2 G5:1 G5:2 D5:1 G5:2 E5:1 G5:3 G5:2 G5:1 G5:2 D5:1 G5:2 E5:1 G5:3`, chords: 'Em Em B Em Em Em B Em G D Em G Am B Em D G G C G G G C G' },
  away: { bpm: 104, bar: 3, lead: 1, notes: `C6:1 C6:1.5 Bb5:.5 A5:1 A5:1.5 G5:.5 F5:1 F5:1 E5:1 D5:1 C5:2 C5:1 C5:1.5 D5:.5 C5:1 C5:1 G5:1 E5:1 D5:1 C5:1 F5:1 A5:2 C6:1 C6:1.5 Bb5:.5 A5:1 A5:1.5 G5:.5 F5:1 F5:1 E5:1 D5:1 C5:2 C5:1 Bb5:1.5 A5:.5 G5:1 A5:1 G5:1 F5:1 G5:1 D5:1 E5:1 F5:2`, chords: 'F F Bb F C C F F F F Bb F C F C F' },
  wenceslas: { bpm: 132, bar: 4, notes: `G5:1 G5:1 G5:1 A5:1 G5:1 G5:1 D5:2 E5:1 D5:1 E5:1 F#5:1 G5:2 G5:2 G5:1 G5:1 G5:1 A5:1 G5:1 G5:1 D5:2 E5:1 D5:1 E5:1 F#5:1 G5:2 G5:2 D6:1 C6:1 B5:1 A5:1 B5:1 A5:1 G5:2 E5:1 D5:1 E5:1 F#5:1 G5:2 G5:2 D5:1 D5:1 E5:1 F#5:1 G5:1 G5:1 A5:2 D6:1 C6:1 B5:1 A5:1 G5:2 C6:2 G5:4 /:4`, chords: 'G G C G G G C G G G C G G D G C G G' },
  housetop: { bpm: 132, bar: 4, notes: `G5:1 G5:.5 A5:.5 G5:1 E5:1 C5:1 E5:1 G5:2 A5:1 A5:1 G5:1 E5:1 D5:1 G5:1 E5:2 G5:1 G5:.5 A5:.5 G5:1 E5:1 C5:1 E5:1 G5:2 A5:1 A5:.5 A5:.5 G5:1 E5:1 D5:1 G5:1 C5:2 F5:1 F5:1 A5:2 G5:1 G5:.5 G5:.5 E5:2 D5:1 D5:1 F5:2 E5:1 E5:.5 E5:.5 G5:2 G5:1 G5:.5 A5:.5 G5:1 E5:1 F5:1 F#5:1 G5:2 A5:1 A5:.5 A5:.5 G5:1 E5:1 D5:1 G5:1 C5:2`, chords: 'C C F G C C F C F C G C C G F C' },
  joy: { bpm: 126, bar: 4, notes: `D6:2 C#6:1.5 B5:.5 A5:3 G5:1 F#5:2 E5:2 D5:3 A5:1 B5:3 B5:1 C#6:3 C#6:1 D6:3 D6:1 D6:1 C#6:1 B5:1 A5:1 A5:1.5 G5:.5 F#5:1 D6:1 D6:1 C#6:1 B5:1 A5:1 A5:1.5 G5:.5 F#5:1 F#5:1 F#5:1 F#5:1 F#5:1 F#5:.5 G5:.5 A5:3 G5:.5 F#5:.5 E5:1 E5:1 E5:1 E5:.5 F#5:.5 G5:3 F#5:.5 E5:.5 D5:1 D6:2 B5:1 A5:1.5 G5:.5 F#5:1 G5:1 F#5:2 E5:2 D5:4`, chords: 'D D D D G A D D D D D D D A A D D A D' },
};
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const midi = n => { const [, l, a, o] = /^([A-G])([b#]?)(\d)$/.exec(n); return 12 * (+o + 1) + STEP[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0); };
/** Turns a carol into a list of moments: [beat, note, length], its chords as roots and kinds, and how long it is. */
export function read(id) {
  const t = TUNES[id]; let at = 0; const notes = []; for (const w of t.notes.trim().split(/\s+/)) { const [n, d] = w.split(':'); if (n !== '/') notes.push([at, midi(n), +d]); at += +d; }
  return { ...t, notes, beats: at, chords: t.chords.split(' ').map(c => { const [, l, a, m] = /^([A-G])([b#]?)(m?)$/.exec(c); return [36 + ((STEP[l] + (a === 'b' ? -1 : a === '#' ? 1 : 0) + 12) % 12), m ? 3 : 4]; }) };
}
