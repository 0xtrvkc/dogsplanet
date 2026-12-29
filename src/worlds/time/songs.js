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
  // Circus Maximus: once round, and once more, and a trumpet that is late
  circus: song(138, 'C C F G C Am D G F C G Am F G C C', `C5:.5 E5:.5 G5:1 G5:.5 E5:.5 G5:1 | C6:1.5 B5:.5 A5:.5 G5:.5 E5:1 | F5:.5 A5:.5 C6:1 A5:.5 F5:.5 A5:1 | G5:1 D5:.5 G5:.5 B5:1 /:1 | E6:1 D6:.5 C6:.5 G5:1 E5:1 | A5:.5 C6:.5 E6:1 D6:.5 C6:.5 A5:1 | F#5:.5 A5:.5 D6:1 C6:.5 A5:.5 F#5:1 | G5:2 B5:1 /:1 |
    A5:.5 A5:.5 C6:1 F6:1 C6:1 | G5:.5 G5:.5 C6:1 E6:1 C6:1 | B5:.5 D6:.5 G6:1 F6:.5 D6:.5 B5:1 | C6:1.5 B5:.5 A5:2 | F5:.5 A5:.5 C6:.5 A5:.5 F6:1 C6:1 | D6:.5 B5:.5 G5:.5 B5:.5 D6:.5 F6:.5 D6:1 | E6:.5 D6:.5 C6:.5 G5:.5 E5:1 G5:1 | C6:1 /:.5 G5:.5 C6:1 /:1`),
  // Dragon Boat Jetty: twelve oars and one song for all of them
  fjord: song(104, 'Dm C Dm Am F C Bb A Dm F C Dm Gm Dm Am Dm', `D5:1 A5:1 A5:.5 G5:.5 F5:1 | E5:1 G5:1 C5:2 | D5:1 F5:1 A5:1.5 C6:.5 | A5:1 E5:1 C5:1 /:1 | F5:1 A5:.5 C6:.5 A5:1 F5:1 | G5:1.5 E5:.5 C5:1 G5:1 | F5:1 D5:1 Bb5:1 F5:1 | E5:2 C#5:1 /:1 |
    D6:1.5 C6:.5 A5:1 D5:1 | C6:1.5 A5:.5 F5:2 | G5:1 E5:.5 G5:.5 C6:1 E5:1 | D5:1 F5:1 A5:2 | Bb5:1 A5:.5 G5:.5 D5:1 G5:1 | F5:1 A5:1 D6:1 A5:1 | G5:.5 E5:.5 C5:1 A4:1 E5:1 | D5:2 /:2`),
  // Mammoth Pass: large feet, soft snow
  iceage: song(84, 'Em D C Em G D Am B Em G C D Am Em B Em', `B4:1 E5:1 G5:2 | F#5:1 A5:1 D5:2 | E5:1 G5:1 C6:1 G5:1 | B5:3 /:1 | D6:1 B5:.5 G5:.5 D5:2 | A5:1.5 F#5:.5 D5:1 A5:1 | C6:1 A5:1 E5:1 A5:1 | F#5:2 D#5:1 /:1 |
    E6:1.5 D6:.5 B5:1 G5:1 | D6:1 B5:1 G5:2 | C6:1 E6:.5 C6:.5 G5:1 E5:1 | F#5:1 A5:1 D6:1 /:1 | C6:1 A5:.5 E5:.5 C5:1 E5:1 | G5:1 B5:1 E5:2 | D#5:1 F#5:1 B5:1 F#5:1 | E5:3 /:1`, { cosy: true }),
  // The First Gallery: a drop, a step, an echo of the step
  cave: song(88, 'Cm Cm Ab G Cm Fm Db G Ab Eb Fm Cm Ab Fm G Cm', `C5:.5 /:.5 G5:.5 /:.5 Eb5:1 C5:1 | C5:.5 /:.5 G5:.5 /:.5 C6:2 | Ab5:.5 /:.5 Eb5:.5 /:.5 C5:1 Eb5:1 | D5:2 B4:1 /:1 | G5:1 Eb5:.5 G5:.5 C6:1 G5:1 | Ab5:1.5 F5:.5 C5:2 | Db5:1 F5:1 Ab5:1 F5:1 | G5:2 D5:1 /:1 |
    C6:1 Ab5:.5 C6:.5 Eb6:2 | Bb5:1 G5:.5 Bb5:.5 Eb5:2 | F5:.5 /:.5 Ab5:.5 /:.5 C6:1 Ab5:1 | G5:.5 /:.5 Eb5:.5 /:.5 C5:1 /:1 | Eb5:1 Ab5:1 C6:1 Ab5:1 | F5:1 C6:1 Ab5:.5 F5:.5 C5:1 | D5:1 F5:1 G5:1 B4:1 | C5:2 /:2`, { cosy: true }),
  // The Stone Clock: three steps to the left round something very heavy
  stones: song(110, 'Bm A Bm G D A Em F# Bm D A G Em Bm F# Bm', `B4:.5 C#5:.5 D5:.5 F#5:.5 B5:1 F#5:1 | E5:.5 F#5:.5 A5:1 C#6:1 A5:1 | B5:.5 A5:.5 F#5:.5 D5:.5 F#5:1 B4:1 | G5:1 B5:1 D6:1 /:1 | F#5:.5 A5:.5 D6:1 A5:.5 F#5:.5 D5:1 | C#5:.5 E5:.5 A5:1 E5:.5 C#5:.5 E5:1 | G5:1 B5:.5 G5:.5 E5:1 B4:1 | F#5:2 A#5:1 /:1 |
    D6:1 C#6:.5 B5:.5 F#5:1 B5:1 | A5:1 F#5:.5 A5:.5 D6:2 | C#6:1 B5:.5 A5:.5 E5:1 A5:1 | B5:1.5 A5:.5 G5:2 | E5:.5 G5:.5 B5:1 E6:1 B5:1 | D6:.5 C#6:.5 B5:1 F#5:1 D5:1 | C#5:.5 F#5:.5 A#5:1 C#6:1 A#5:1 | B5:2 /:2`),
  // Star City: a clay flute on top of a hundred steps
  maya: song(96, 'Am F G Am Dm Am E Am C G F C Dm Am E Am', `A5:1.5 G5:.5 E5:1 A5:1 | C6:1.5 A5:.5 F5:2 | B5:1 A5:.5 G5:.5 D5:1 G5:1 | A5:3 /:1 | D6:1 C6:.5 A5:.5 F5:1 A5:1 | E5:1 A5:.5 C6:.5 E6:2 | D6:.5 B5:.5 G#5:1 E5:1 G#5:1 | A5:2 E5:1 /:1 |
    G5:1 C6:1 E6:1.5 D6:.5 | D6:1 B5:1 G5:2 | A5:1 C6:1 F6:1.5 E6:.5 | E6:1 C6:1 G5:1 /:1 | F6:.5 E6:.5 D6:1 A5:1 F5:1 | E6:.5 D6:.5 C6:1 A5:1 E5:1 | B5:1 E5:1 G#5:1 B5:1 | A5:2 /:2`, { cosy: true }),
  // Upstairs: washing in the wind
  sky: song(120, 'D A Bm G D A G A Bm F#m G D Em D A D', `F#5:.5 A5:.5 D6:1 F#6:1 D6:1 | E6:1 C#6:.5 A5:.5 E5:2 | D6:.5 C#6:.5 B5:1 F#5:1 B5:1 | D6:2 B5:1 /:1 | A5:.5 D6:.5 F#6:1 E6:.5 D6:.5 A5:1 | C#6:.5 E6:.5 A6:1 E6:1 C#6:1 | B5:1 D6:1 G6:1 D6:1 | E6:2 C#6:1 /:1 |
    F#6:1.5 E6:.5 D6:1 B5:1 | C#6:1.5 B5:.5 A5:1 F#5:1 | G5:.5 B5:.5 D6:1 B5:1 G5:1 | A5:1 F#5:1 D5:2 | E5:.5 G5:.5 B5:1 E6:1 G5:1 | F#5:.5 A5:.5 D6:1 F#6:1 A5:1 | G5:.5 A5:.5 C#6:1 E6:1 C#6:1 | D6:2 /:2`),
  // Red Garden: somebody hums while watering
  mars: song(94, 'G Em C D G Bm C D Em Bm C G Am Em D G', `B5:1 D5:.5 G5:.5 B5:1.5 A5:.5 | G5:1 E5:1 B4:1 /:1 | C5:.5 E5:.5 G5:1 E5:1 C6:1 | A5:2 F#5:1 /:1 | D6:1 B5:.5 G5:.5 D5:1 G5:1 | F#5:1 B5:1 D6:2 | E6:1 C6:.5 G5:.5 E5:1 G5:1 | F#5:1 A5:1 D5:1 /:1 |
    G5:.5 B5:.5 E6:1 B5:1 G5:1 | F#5:.5 B5:.5 D6:1 B5:1 F#5:1 | E5:.5 G5:.5 C6:1 E6:1 C6:1 | B5:2 G5:1 /:1 | A5:1 C6:.5 A5:.5 E5:1 C5:1 | B4:1 E5:1 G5:1 E5:1 | D5:.5 F#5:.5 A5:1 C6:1 A5:1 | G5:3 /:1`, { cosy: true }),
  // The Green Again: the birds have had ten thousand years to practise
  wild: song(114, 'F C Dm Bb F Gm Bb C Dm Am Bb F Gm Dm C F', `C6:.5 A5:.5 F5:1 A5:.5 C6:.5 F6:1 | E6:.5 C6:.5 G5:1 E5:1 G5:1 | F5:.5 A5:.5 D6:1 A5:1 F5:1 | D5:1 F5:1 Bb5:1 /:1 | A5:.5 C6:.5 F6:.5 C6:.5 A5:1 C6:1 | Bb5:.5 D6:.5 G6:1 D6:1 Bb5:1 | D6:1 Bb5:.5 F5:.5 D5:1 F5:1 | G5:2 E5:1 /:1 |
    F6:.5 E6:.5 D6:1 A5:1 D6:1 | E6:.5 D6:.5 C6:1 A5:1 E5:1 | D6:.5 C6:.5 Bb5:1 F5:1 Bb5:1 | C6:2 A5:1 /:1 | G5:.5 Bb5:.5 D6:1 Bb5:.5 G5:.5 D5:1 | F5:.5 A5:.5 D6:1 A5:.5 F5:.5 D5:1 | E5:.5 G5:.5 C6:1 E6:1 C6:1 | F6:1 C6:.5 A5:.5 F5:1 /:1`),
  // Whale Street: the big voice below answers the small one above
  sea: song(86, 'Eb Cm Ab Bb Eb Gm Ab Bb Cm Gm Ab Eb Fm Cm Bb Eb', `G5:2 Bb5:1 Eb6:1 | C6:2 G5:1 Eb5:1 | Ab5:1.5 C6:.5 Eb6:2 | D6:1 Bb5:1 F5:1 /:1 | Eb5:1 G5:1 Bb5:2 | D6:1.5 Bb5:.5 G5:2 | C6:1 Eb6:1 Ab5:1 C6:1 | Bb5:3 /:1 |
    Eb6:1.5 D6:.5 C6:2 | D6:1.5 C6:.5 Bb5:1 G5:1 | C6:1 Ab5:1 Eb5:2 | G5:1 Bb5:1 Eb5:1 /:1 | F5:1 Ab5:1 C6:1 Ab5:1 | G5:1 C6:1 Eb6:1 C6:1 | D6:1 Bb5:.5 Ab5:.5 F5:1 D5:1 | Eb5:3 /:1`, { cosy: true }),
  // Moonbase Woof: long jumps, and a lot of nothing between them
  moon: song(100, 'E B C#m A E G#m A B C#m G#m A E F#m C#m B E', `E5:.5 /:.5 B5:1 /:.5 G#5:.5 E6:1 | D#6:2 /:.5 B5:.5 F#5:1 | E5:.5 /:.5 C#6:1 /:.5 G#5:.5 E5:1 | C#6:2 A5:1 /:1 | B5:.5 /:.5 E6:1 /:.5 B5:.5 G#6:1 | F#6:1 D#6:1 B5:1 /:1 | E6:1 C#6:.5 A5:.5 E5:1 A5:1 | F#5:2 B5:1 /:1 |
    G#6:1.5 E6:.5 C#6:2 | D#6:1.5 B5:.5 G#5:2 | C#6:.5 /:.5 E6:.5 /:.5 A5:1 C#6:1 | B5:2 G#5:1 /:1 | A5:1 C#6:1 F#5:1 A5:1 | G#5:1 C#6:1 E5:1 G#5:1 | F#5:.5 /:.5 B5:.5 /:.5 D#6:1 F#5:1 | E5:1 /:3`, { cosy: true }),
  // Ring Station: it goes round, and comes back to where it was
  station: song(126, 'Am Em F C Am Em F G Dm Am F C Dm Am E Am', `A5:.5 E5:.5 C6:.5 E5:.5 A5:.5 E5:.5 C6:1 | B5:.5 E5:.5 G5:.5 E5:.5 B5:.5 E5:.5 G5:1 | A5:.5 F5:.5 C6:.5 F5:.5 A5:.5 F5:.5 C6:1 | G5:1 E5:1 C6:1 /:1 | C6:.5 A5:.5 E6:.5 A5:.5 C6:.5 A5:.5 E6:1 | B5:.5 G5:.5 E6:.5 G5:.5 B5:.5 G5:.5 E6:1 | C6:.5 A5:.5 F6:.5 A5:.5 C6:1 F6:1 | D6:1.5 B5:.5 G5:1 /:1 |
    F6:1 D6:.5 A5:.5 F5:1 A5:1 | E6:1 C6:.5 A5:.5 E5:1 A5:1 | F5:.5 A5:.5 C6:.5 A5:.5 F6:1 C6:1 | E6:1 C6:1 G5:1 /:1 | D6:.5 F6:.5 D6:.5 A5:.5 F5:.5 A5:.5 D5:1 | C6:.5 E6:.5 C6:.5 A5:.5 E5:.5 A5:.5 C5:1 | B4:.5 E5:.5 G#5:.5 B5:.5 E6:.5 B5:.5 G#5:1 | A5:1 /:.5 E5:.5 A5:1 /:1`),
  // The End of Time: the song from the menu, seen from behind
  end: song(80, 'Dm Gm Bb A Dm F Gm A Bb F Gm Dm Bb C A Dm', `D6:1 F5:1 A5:2 | Bb5:1 G5:1 D5:2 | F5:1 Bb5:1 D6:1 F6:1 | E6:2 C#6:1 /:1 | A5:.5 /:.5 F5:.5 /:.5 D5:1 A5:1 | C6:1.5 A5:.5 F5:2 | G5:1 Bb5:1 D6:1 Bb5:1 | A5:3 /:1 |
    F6:1.5 D6:.5 Bb5:2 | C6:1.5 A5:.5 F5:2 | D6:1 Bb5:.5 G5:.5 D5:1 G5:1 | F5:1 A5:1 D5:1 /:1 | Bb5:.5 /:.5 D6:.5 /:.5 F6:1 D6:1 | E6:1 C6:1 G5:1 C6:1 | C#6:1 A5:1 E5:1 G5:1 | D5:2 /:2`, { cosy: true }),
};
