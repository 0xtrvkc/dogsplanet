// The songs of Salty Paws, all written for this game. By day somebody is always pulling a rope, at night everybody is on tiptoe. Letter, octave, then how many beats; "/" is a silence. "|" only shows where a bar ends. chords: one per bar.
const song = (bpm, chords, bars, more) => ({ bpm, bar: 4, chords, notes: bars.split('|').join(' '), ...more });
import { MORE } from './songs-more.js';
export const SONGS = { ...MORE,
  // the menu: the tide is out, the road is open, and somebody has pulled something
  plug: song(112, 'G C G D Em C Am D G Bm C G Am D G G', `D5:.5 G5:.5 A5:.5 B5:.5 D6:1 B5:1 | E6:1 D6:.5 C6:.5 G5:2 | B5:.5 A5:.5 G5:.5 A5:.5 B5:1 G5:1 | A5:2 F#5:1 /:1 | E5:.5 G5:.5 B5:.5 G5:.5 E6:1.5 D6:.5 | C6:1 E6:.5 C6:.5 G5:2 | A5:.5 C6:.5 B5:.5 A5:.5 E5:1 A5:1 | D5:1 F#5:1 A5:1 /:1 |
    G6:1.5 F#6:.5 D6:1 B5:1 | D6:1 B5:.5 F#5:.5 B5:2 | C6:.5 D6:.5 E6:1 C6:.5 A5:.5 G5:1 | B5:1.5 D6:.5 G5:1 /:1 | E6:1 C6:.5 A5:.5 C6:1 A5:1 | F#6:1 D6:.5 A5:.5 C6:1 A5:1 | B5:.5 D6:.5 G5:.5 B5:.5 D5:1 B5:1 | G5:2 /:2`),
  // Nine Ships Long: nine crews on one rope, and one of them pulls the other way
  deck: song(126, 'Am G Am Em Am C G Am F C G Am F G Am Am', `A4:.5 /:.5 E5:.5 D5:.5 E5:.5 /:.5 A5:1 | G5:.5 E5:.5 D5:.5 B4:.5 G4:1 /:1 | A4:.5 /:.5 E5:.5 D5:.5 E5:1 C5:1 | B4:1.5 G4:.5 E4:1 /:1 | A5:.5 /:.5 A5:.5 G5:.5 E5:1 C5:1 | G5:.5 E5:.5 C5:.5 E5:.5 G5:1 E5:1 | D5:.5 E5:.5 D5:.5 B4:.5 G4:1 B4:1 | A4:2 /:2 |
    C6:1 A5:.5 F5:.5 A5:1 C5:1 | G5:1 E5:.5 G5:.5 C6:1 G5:1 | B5:.5 A5:.5 G5:.5 D5:.5 B4:1 D5:1 | E5:1.5 C5:.5 A4:1 /:1 | F5:.5 A5:.5 C6:.5 A5:.5 F5:1 C5:1 | D5:.5 G5:.5 B5:.5 G5:.5 D5:1 B4:1 | C5:.5 /:.5 B4:.5 C5:.5 E5:1 C5:1 | A4:1 E5:1 A5:1 /:1`),
  // Old Mossback: a lullaby for somebody very large, sung very low
  turtle: song(84, 'D A Bm G D F#m G A Bm F#m G D Em A D D', `F#5:1.5 E5:.5 D5:2 | E5:1 C#5:.5 E5:.5 A4:2 | D5:1 F#5:1 B5:1.5 A5:.5 | G5:3 /:1 | A5:1 F#5:.5 A5:.5 D6:2 | C#6:1 A5:1 F#5:2 | B5:1 G5:.5 A5:.5 B5:1 D6:1 | A5:2 E5:1 /:1 |
    D6:1.5 C#6:.5 B5:1 F#5:1 | A5:1 F#5:.5 C#5:.5 F#5:2 | G5:1 B4:1 D5:1 G5:1 | F#5:2 D5:1 /:1 | E5:.5 G5:.5 B5:1 A5:.5 G5:.5 E5:1 | C#5:1 E5:1 A5:1 G5:1 | F#5:1.5 E5:.5 D5:1 A4:1 | D5:3 /:1`, { cosy: true }),
  // The Kraken's Library: eight arms on tiptoe
  ink: song(96, 'Fm Db Ab Eb Fm Bbm C Fm Db Ab Bbm C Fm Db C Fm', `F4:.5 /:.5 Ab4:.5 /:.5 C5:.5 Ab4:.5 F4:1 | Db5:.5 /:.5 Ab4:.5 /:.5 F4:1 Ab4:1 | Eb5:.5 C5:.5 Ab4:.5 C5:.5 Eb5:1 Ab5:1 | G5:1.5 Eb5:.5 Bb4:1 /:1 | F5:.5 /:.5 C5:.5 /:.5 Ab4:.5 C5:.5 F5:1 | Db5:.5 F5:.5 Bb5:1 F5:1 Db5:1 | E5:1 G5:1 C5:.5 E5:.5 G4:1 | F4:1 Ab4:1 C5:1 /:1 |
    Ab5:1 F5:.5 Db5:.5 F5:1 Ab4:1 | Eb5:.5 /:.5 Eb5:.5 C5:.5 Ab4:1 C5:1 | Db5:.5 C5:.5 Bb4:.5 C5:.5 Db5:1 F5:1 | E5:1 C5:1 G4:1 /:1 | C5:.5 /:.5 Ab4:.5 /:.5 F4:.5 Ab4:.5 C5:1 | Db5:.5 Ab4:.5 F4:.5 Ab4:.5 Db5:1 F5:1 | G5:.5 E5:.5 C5:.5 Bb4:.5 G4:1 C5:1 | F4:2 /:2`, { cosy: true }),
};
