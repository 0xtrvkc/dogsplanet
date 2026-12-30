// The songs of Head to Toe, all written for this game. Outside they skip, inside they are soft, and all of them have a heart. Letter, octave, then how many beats; "/" is a silence. "|" only shows where a bar ends. chords: one per bar.
const song = (bpm, chords, bars, more) => ({ bpm, bar: 4, chords, notes: bars.split('|').join(' '), ...more });
export const SONGS = {
  // the menu: up from the toes and down from the head, and they meet at the tummy
  toes: song(108, 'F Dm Bb C F Am Bb C Dm Bb Gm C F Bb C F', `C5:.5 F5:.5 G5:.5 A5:.5 C6:1 A5:1 | D6:1.5 C6:.5 A5:1 F5:1 | Bb5:.5 A5:.5 G5:.5 F5:.5 D5:1 F5:1 | G5:2 E5:1 /:1 | C5:.5 F5:.5 G5:.5 A5:.5 C6:1 F6:1 | E6:1.5 C6:.5 A5:1 E5:1 | D6:.5 C6:.5 Bb5:.5 A5:.5 Bb5:1 D6:1 | C6:3 /:1 |
    F6:1 E6:.5 D6:.5 A5:1 D6:1 | D6:1 C6:.5 Bb5:.5 F5:1 Bb5:1 | A5:.5 Bb5:.5 D6:1 Bb5:.5 G5:.5 D5:1 | E5:1 G5:1 C6:1 /:1 | A5:.5 C6:.5 F6:.5 C6:.5 A5:.5 C6:.5 F5:1 | D5:.5 F5:.5 Bb5:.5 F5:.5 D5:1 Bb5:1 | A5:.5 G5:.5 E5:.5 G5:.5 C5:1 E5:1 | F5:2 /:2`),
  // Palm Springs: five fingers on a table
  hand: song(118, 'D G D A Bm G Em A D F#m G D Em G A D', `D5:.5 E5:.5 F#5:.5 G5:.5 A5:1 D6:1 | B5:1 G5:.5 B5:.5 D6:1 B5:1 | F#5:.5 G5:.5 A5:.5 B5:.5 A5:1 F#5:1 | E5:2 C#5:1 /:1 | B4:.5 C#5:.5 D5:.5 E5:.5 F#5:1 B5:1 | G5:1 D5:.5 G5:.5 B5:1 G5:1 | E5:.5 F#5:.5 G5:.5 A5:.5 B5:1 E6:1 | C#6:2 A5:1 /:1 |
    D6:1 A5:.5 F#5:.5 A5:1 D6:1 | C#6:1 A5:.5 F#5:.5 C#5:1 F#5:1 | B5:.5 D6:.5 G6:1 D6:1 B5:1 | A5:1.5 F#5:.5 D5:1 /:1 | G5:.5 F#5:.5 E5:.5 G5:.5 B5:1 G5:1 | D6:.5 C#6:.5 B5:.5 D6:.5 G5:1 B5:1 | A5:.5 B5:.5 C#6:.5 E6:.5 A5:1 C#6:1 | D6:1 A5:1 D5:1 /:1`),
  // Tooth Row: brush left, brush right, rinse
  mouth: song(128, 'G C G D Em C Am D G Bm C G Am C D G', `B5:.5 /:.5 B5:.5 G5:.5 D5:.5 G5:.5 B5:1 | C6:.5 /:.5 C6:.5 G5:.5 E5:.5 G5:.5 C6:1 | D6:.5 B5:.5 G5:.5 B5:.5 D6:1 G5:1 | A5:1.5 F#5:.5 D5:1 /:1 | G5:.5 /:.5 G5:.5 E5:.5 B4:.5 E5:.5 G5:1 | E5:.5 /:.5 E6:.5 C6:.5 G5:.5 C6:.5 E6:1 | C6:.5 B5:.5 A5:.5 E5:.5 C5:1 E5:1 | F#5:1 A5:1 D6:1 /:1 |
    G6:1 D6:.5 B5:.5 G5:1 D6:1 | F#6:1 D6:.5 B5:.5 F#5:1 B5:1 | E6:.5 D6:.5 C6:.5 B5:.5 C6:1 G5:1 | B5:1 D6:1 G5:1 /:1 | A5:.5 C6:.5 E6:1 C6:.5 A5:.5 E5:1 | G5:.5 C6:.5 E6:1 C6:.5 G5:.5 E5:1 | D6:.5 C6:.5 A5:.5 F#5:.5 D5:1 F#5:1 | G5:1 B5:.5 D6:.5 G5:1 /:1`),
  // Heart House: a waltz that has forgotten it is one, for somebody in the kitchen
  heart: song(76, 'Bb Gm Eb F Dm Gm Cm F Bb D Eb Bb Gm Eb F Bb', `F5:1.5 G5:.5 Bb5:1 D6:1 | D6:1.5 C6:.5 Bb5:2 | G5:1 Bb5:.5 C6:.5 Eb6:1 Bb5:1 | A5:2 C6:1 /:1 | F6:1 D6:1 A5:1 F5:1 | Bb5:1.5 A5:.5 G5:1 D5:1 | Eb5:1 G5:1 C6:1 Eb6:1 | C6:2 A5:1 /:1 |
    D6:1.5 Eb6:.5 F6:1 Bb5:1 | F#5:1 A5:1 D6:2 | Eb6:1 D6:.5 C6:.5 Bb5:1 G5:1 | F5:1 Bb5:1 D6:1 /:1 | G5:1 Bb5:.5 D6:.5 G6:1 D6:1 | Eb6:1 Bb5:1 G5:1 Eb5:1 | F5:1 A5:1 C6:1.5 A5:.5 | Bb5:3 /:1`, { cosy: true }),
};
