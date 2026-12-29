// The songs of Time Travel, all written for this game. Long ago has few notes and big steps; far ahead runs in small quick ones. Letter, octave, then how many beats; "/" is a silence. "|" only shows where a bar ends. chords: one per bar.
const song = (bpm, chords, bars, more) => ({ bpm, bar: 4, chords, notes: bars.split('|').join(' '), ...more });
export const SONGS = {
  // the menu: tick, tock, and a tune that keeps looking over its shoulder
  tock: song(112, 'Dm Bb F C Dm Gm A A Bb C F Dm Gm A Dm Dm', `D5:.5 /:.5 A5:.5 /:.5 F5:.5 E5:.5 D5:1 | F5:.5 /:.5 D6:.5 /:.5 Bb5:1 F5:1 | C6:1.5 A5:.5 F5:.5 G5:.5 A5:1 | G5:2 E5:1 /:1 | A5:.5 /:.5 D6:.5 /:.5 C6:.5 A5:.5 F5:1 | Bb5:.5 A5:.5 G5:1 D5:1 G5:1 | E5:.5 A5:.5 C#6:1 E6:1 C#6:1 | A5:3 /:1 |
    D6:1 D6:.5 C6:.5 Bb5:1 F5:1 | E6:1 E6:.5 D6:.5 C6:1 G5:1 | F6:1 C6:.5 A5:.5 C6:2 | A5:.5 /:.5 F5:.5 /:.5 D5:1 /:1 | G5:.5 Bb5:.5 D6:1 Bb5:.5 G5:.5 D5:1 | C#5:.5 E5:.5 A5:1 G5:.5 E5:.5 C#5:1 | D5:.5 /:.5 F5:.5 /:.5 A5:.5 /:.5 D6:.5 /:.5 | D6:1 /:3`),
  // Fern Valley: the ground shakes on one, and everybody else is careful on two
  dino: song(92, 'Gm Gm Eb F Gm Cm D Gm Bb F Cm Gm Eb Cm D Gm', `G4:1 /:.5 D5:.5 G5:1 D5:1 | Bb5:1.5 A5:.5 G5:2 | Eb5:1 /:.5 G5:.5 Bb5:1 G5:1 | A5:1.5 G5:.5 F5:1 C5:1 | D5:1 /:.5 G5:.5 Bb5:1 D6:1 | C6:1.5 Bb5:.5 G5:1 Eb5:1 | F#5:1 A5:1 D6:1 A5:1 | G5:3 /:1 |
    D6:1.5 F6:.5 D6:1 Bb5:1 | C6:1.5 A5:.5 F5:2 | Eb5:1 G5:1 C6:1 Eb6:1 | D6:2 Bb5:1 /:1 | G5:.5 /:.5 G5:.5 /:.5 Bb5:1 Eb6:1 | C6:1 G5:1 Eb5:1 C5:1 | D5:.5 F#5:.5 A5:.5 C6:.5 A5:1 F#5:1 | G5:1 G4:1 /:2`),
  // Half a Pyramid: heave, and wait, and heave
  pyramid: song(116, 'Am Bb Am G Am F Bb E Dm Am Bb Am F G E Am', `E5:.5 F5:.5 E5:.5 D5:.5 E5:1 A5:1 | Bb5:.5 A5:.5 F5:1 D5:1 F5:1 | E5:.5 C5:.5 E5:.5 A5:.5 C6:1 A5:1 | B5:1 G5:1 D5:1 /:1 | A5:.5 B5:.5 C6:.5 B5:.5 A5:1 E5:1 | F5:.5 G5:.5 A5:.5 G5:.5 F5:1 C5:1 | D5:.5 F5:.5 Bb5:1 A5:.5 F5:.5 D5:1 | E5:2 G#5:1 /:1 |
    D6:1 C6:.5 D6:.5 F6:1 D6:1 | C6:1 B5:.5 C6:.5 E6:1 C6:1 | Bb5:.5 C6:.5 D6:.5 C6:.5 Bb5:1 F5:1 | A5:2 E5:1 /:1 | C6:.5 A5:.5 F5:.5 A5:.5 C6:1 F6:1 | D6:.5 B5:.5 G5:.5 B5:.5 D6:1 G5:1 | G#5:.5 B5:.5 E6:.5 D6:.5 B5:.5 G#5:.5 E5:1 | A5:1 /:.5 E5:.5 A5:1 /:1`),
  // Neon Avenue: windows switching on, one after another
  neon: song(134, 'F#m D A E F#m Bm D E A C#m D F#m Bm D E F#m', `F#5:.5 C#6:.5 A5:.5 F#5:.5 C#6:.5 A5:.5 E6:1 | D6:.5 A5:.5 F#5:.5 A5:.5 D6:.5 F#6:.5 E6:1 | C#6:.5 A5:.5 E5:.5 A5:.5 C#6:.5 E6:.5 C#6:1 | B5:1.5 G#5:.5 E5:1 /:1 | A5:.5 C#6:.5 F#6:.5 C#6:.5 A5:.5 C#6:.5 F#5:1 | B5:.5 D6:.5 F#6:.5 D6:.5 B5:.5 F#5:.5 D5:1 | F#5:.5 A5:.5 D6:1 C#6:.5 A5:.5 F#5:1 | G#5:.5 B5:.5 E6:2 /:1 |
    E6:1.5 C#6:.5 A5:1 C#6:1 | G#6:1.5 E6:.5 C#6:2 | F#6:.5 E6:.5 D6:.5 A5:.5 D6:1 F#5:1 | A5:1 C#6:1 F#5:1 /:1 | D6:.5 B5:.5 F#5:.5 B5:.5 D6:.5 F#6:.5 D6:1 | A5:.5 D6:.5 F#6:.5 D6:.5 A5:.5 F#5:.5 A5:1 | B5:.5 G#5:.5 E5:.5 G#5:.5 B5:.5 E6:.5 G#5:1 | F#5:1 /:.5 C#6:.5 F#6:1 /:1`),
};
