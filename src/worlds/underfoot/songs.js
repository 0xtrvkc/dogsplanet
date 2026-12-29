// The songs of Underfoot, all written for this game. Small feet on large floors: most of them scurry, and each has the sound of its room in its rhythm. Letter, octave, then how many beats; "/" is a silence. "|" only shows where a bar ends. chords: one per bar.
const tune = (bpm, chords, bars, more) => ({ bpm, bar: 4, chords, notes: bars.split('|').join(' '), ...more });
export const SONGS = {
  // the menu: tiptoe over the tablecloth
  small: tune(118, 'C Am F G C Em F G Am F C G F G C C', `G5:.5 /:.5 E5:.5 /:.5 G5:.5 A5:.5 G5:1 | E5:.5 /:.5 C5:.5 /:.5 E5:.5 A5:.5 E5:1 | F5:.5 A5:.5 C6:.5 A5:.5 F5:1 A5:1 | G5:1.5 B5:.5 D6:1 /:1 | E6:.5 /:.5 C6:.5 /:.5 G5:.5 A5:.5 C6:1 | B5:.5 /:.5 G5:.5 /:.5 E5:1 G5:1 | A5:.5 B5:.5 C6:.5 A5:.5 F5:1 D5:1 | G5:2 D5:1 /:1 |
    C6:1 A5:.5 C6:.5 E6:1 C6:1 | A5:1 F5:.5 A5:.5 C6:2 | G5:.5 C6:.5 E6:.5 C6:.5 G5:1 E5:1 | D5:.5 G5:.5 B5:.5 G5:.5 D6:1 B5:1 | C6:.5 /:.5 A5:.5 /:.5 F5:1 A5:1 | B5:.5 /:.5 G5:.5 /:.5 D5:1 F5:1 | E5:.5 G5:.5 C6:1 G5:.5 E5:.5 C5:1 | C5:.5 E5:.5 G5:.5 C6:.5 C6:1 /:1`),
  // Breakfast Table: somebody whistles while the toast is in
  table: tune(138, 'G C D G Em Am D D G C Bm Em C D G G', `B5:.5 D6:.5 B5:.5 G5:.5 A5:1 B5:1 | C6:.5 E6:.5 C6:.5 G5:.5 E5:1 G5:1 | F#5:.5 A5:.5 D6:.5 A5:.5 C6:1 A5:1 | B5:2 G5:1 /:1 | G5:.5 B5:.5 E6:.5 B5:.5 G5:1 E5:1 | A5:.5 C6:.5 E6:.5 C6:.5 A5:1 E5:1 | F#5:.5 F#5:.5 A5:1 D6:.5 C6:.5 A5:1 | D6:2 /:2 |
    D6:.5 D6:.5 /:.5 B5:.5 G5:1 B5:1 | E6:.5 E6:.5 /:.5 C6:.5 G5:1 C6:1 | D6:.5 B5:.5 F#5:.5 B5:.5 D6:1 F#6:1 | E6:1.5 D6:.5 B5:2 | C6:.5 B5:.5 A5:.5 G5:.5 E5:1 C6:1 | A5:.5 B5:.5 C6:.5 A5:.5 F#5:1 D5:1 | G5:.5 B5:.5 D6:1 G6:1 D6:1 | G5:1 /:3`),
  // Under the Old Car: drip, clank, and something turns over in its sleep
  garage: tune(104, 'Em Em Am Em C D Em B Em G Am C Am Em B Em', `E5:.5 /:1.5 B4:.5 E5:.5 G5:1 | F#5:.5 E5:.5 /:1 B4:1 E5:1 | A5:.5 /:1.5 E5:.5 A5:.5 C6:1 | B5:1.5 A5:.5 G5:1 E5:1 | G5:.5 /:.5 E5:.5 /:.5 C5:1 G5:1 | F#5:.5 /:.5 D5:.5 /:.5 A5:2 | G5:.5 F#5:.5 E5:1 B4:1 E5:1 | D#5:2 F#5:1 /:1 |
    B5:1 E6:1.5 D6:.5 B5:1 | D6:1 B5:.5 A5:.5 G5:2 | C6:.5 B5:.5 A5:1 E5:1 A5:1 | G5:2 E5:1 /:1 | A5:.5 /:.5 C6:.5 /:.5 E6:1 C6:1 | B5:.5 /:.5 G5:.5 /:.5 E5:2 | F#5:1 D#5:.5 F#5:.5 B5:1 A5:1 | E5:1 /:3`),
  // Kitchen Counter: three pans, one lid, everybody hungry
  kitchen: tune(144, 'F Bb F C F Dm Gm C Bb F Gm Dm Bb C F F', `A5:.5 C6:.5 F6:.5 C6:.5 A5:.5 C6:.5 F5:1 | D6:.5 Bb5:.5 F5:.5 Bb5:.5 D6:1 F6:1 | C6:.5 A5:.5 F5:.5 A5:.5 C6:1 A5:1 | G5:1 E5:1 C5:1 /:1 | F5:.5 F5:.5 A5:.5 A5:.5 C6:1 F6:1 | D6:.5 D6:.5 A5:.5 A5:.5 F5:1 D5:1 | G5:.5 Bb5:.5 D6:.5 Bb5:.5 G5:1 Bb5:1 | C6:2 G5:1 /:1 |
    D6:1 F6:.5 D6:.5 Bb5:1 F5:1 | C6:1 F6:.5 C6:.5 A5:1 F5:1 | Bb5:.5 C6:.5 D6:.5 Bb5:.5 G5:1 D5:1 | F5:.5 A5:.5 D6:1 A5:1 /:1 | Bb5:.5 D6:.5 F6:.5 D6:.5 Bb5:1 D6:1 | E6:.5 C6:.5 G5:.5 C6:.5 E6:1 G6:1 | F6:.5 C6:.5 A5:.5 C6:.5 F5:1 A5:1 | F5:1 /:3`),
  // Under the Bed: the monster hums too, and it knows all the words
  bed: tune(82, 'Am Dm E Am F C Dm E Am G F C Dm Am E Am', `A5:1.5 E5:.5 C5:1 E5:1 | F5:1.5 E5:.5 D5:2 | G#5:1 B5:1 E5:1 G#5:1 | A5:3 /:1 | C6:1.5 A5:.5 F5:1 A5:1 | G5:1.5 E5:.5 C5:2 | D5:1 F5:1 A5:1 F5:1 | E5:3 /:1 |
    E6:1.5 C6:.5 A5:1 C6:1 | D6:1.5 B5:.5 G5:2 | C6:1 A5:.5 G5:.5 F5:1 A5:1 | G5:2 E5:1 /:1 | A5:1 F5:.5 A5:.5 D6:2 | C6:1 A5:.5 E5:.5 C5:2 | B4:1 E5:1 G#5:1 B5:1 | A5:3 /:1`, { cosy: true }),
  // Crowded Street: left, right, left, mind the dog
  street: tune(150, 'D D G A Bm G A D G D Em Bm G A D D', `D5:.5 F#5:.5 A5:.5 F#5:.5 D5:.5 F#5:.5 A5:1 | B5:.5 A5:.5 F#5:.5 A5:.5 D6:1 A5:1 | G5:.5 B5:.5 D6:.5 B5:.5 G5:.5 B5:.5 D6:1 | C#6:1 A5:1 E5:1 /:1 | F#5:.5 B5:.5 D6:.5 B5:.5 F#5:.5 B5:.5 D6:1 | E6:.5 D6:.5 B5:.5 G5:.5 D6:1 B5:1 | C#6:.5 A5:.5 E5:.5 A5:.5 C#6:1 E6:1 | D6:2 A5:1 /:1 |
    B5:.5 B5:.5 D6:1 G6:1 D6:1 | A5:.5 A5:.5 D6:1 F#6:1 D6:1 | G5:.5 G5:.5 B5:1 E6:1 B5:1 | F#5:.5 F#5:.5 B5:1 D6:1 /:1 | E6:.5 D6:.5 B5:.5 G5:.5 B5:1 D6:1 | E6:.5 C#6:.5 A5:.5 E5:.5 A5:1 C#6:1 | D6:.5 A5:.5 F#5:.5 A5:.5 D6:1 F#6:1 | D6:1 /:3`),
  // Midnight Fridge: it hums one note, and this is the rest of the song
  fridge: tune(96, 'Eb Eb Ab Bb Cm Ab Fm Bb Eb Gm Ab Eb Fm Bb Eb Eb', `Bb5:1 G5:.5 Bb5:.5 Eb6:2 | D6:.5 Eb6:.5 Bb5:1 G5:2 | C6:1 Ab5:.5 C6:.5 Eb6:1 C6:1 | Bb5:3 /:1 | G5:1 C6:.5 D6:.5 Eb6:1 C6:1 | C6:1 Bb5:.5 Ab5:.5 Eb5:2 | F5:.5 Ab5:.5 C6:1 Ab5:1 F5:1 | F5:1 D5:1 Bb4:1 /:1 |
    Eb6:1.5 D6:.5 Eb6:1 G6:1 | D6:1.5 Bb5:.5 G5:2 | C6:.5 Eb6:.5 C6:.5 Ab5:.5 Eb5:1 Ab5:1 | G5:2 Bb5:1 /:1 | Ab5:1 C6:.5 Ab5:.5 F5:2 | D6:1 Bb5:.5 F5:.5 D5:1 F5:1 | Eb5:.5 G5:.5 Bb5:.5 Eb6:.5 Bb5:1 G5:1 | Eb5:3 /:1`, { cosy: true }),
  // Edge of the Bath: three jumps and a splash
  bath: tune(126, 'A D A E F#m D Bm E A C#m D A Bm E A A', `C#6:.5 E6:.5 C#6:.5 A5:.5 E5:1 A5:1 | D6:.5 F#6:.5 D6:.5 A5:.5 F#5:1 A5:1 | C#6:1 B5:.5 A5:.5 E5:2 | B5:1 G#5:1 E5:1 /:1 | A5:.5 C#6:.5 F#6:1 C#6:1 A5:1 | F#5:.5 A5:.5 D6:1 A5:1 F#5:1 | B5:.5 C#6:.5 D6:.5 B5:.5 F#5:1 B5:1 | G#5:.5 B5:.5 E6:2 /:1 |
    E6:1 C#6:.5 A5:.5 C#6:1 E6:1 | E6:1 C#6:.5 G#5:.5 C#6:2 | D6:.5 C#6:.5 B5:.5 A5:.5 F#5:1 D5:1 | E5:1 A5:1 C#6:1 /:1 | D6:.5 B5:.5 F#5:.5 B5:.5 D6:1 F#6:1 | E6:.5 B5:.5 G#5:.5 B5:.5 E6:1 G#5:1 | A5:.5 E5:.5 C#5:.5 E5:.5 A5:1 C#6:1 | A5:1 /:3`),
  // Piano, After Hours: somebody walks up and down on it, in very small shoes
  piano: tune(112, 'Cm G Cm Fm Ab Eb G G Cm Bb Ab Eb Fm Cm G Cm', `C5:.5 D5:.5 Eb5:.5 F5:.5 G5:1 C6:1 | B5:.5 A5:.5 G5:.5 F5:.5 D5:1 G5:1 | Eb5:.5 F5:.5 G5:.5 Ab5:.5 G5:1 Eb5:1 | F5:1 Ab5:1 C6:1 /:1 | C6:.5 Bb5:.5 Ab5:.5 G5:.5 Ab5:1 Eb6:1 | Bb5:.5 Ab5:.5 G5:.5 F5:.5 G5:1 Bb5:1 | B5:1.5 D6:.5 F6:1 D6:1 | B5:2 G5:1 /:1 |
    Eb6:.5 D6:.5 C6:.5 G5:.5 Eb6:1 C6:1 | D6:.5 C6:.5 Bb5:.5 F5:.5 D6:1 Bb5:1 | C6:.5 Bb5:.5 Ab5:.5 Eb5:.5 C6:1 Ab5:1 | Bb5:2 G5:1 /:1 | Ab5:.5 C6:.5 F6:1 C6:1 Ab5:1 | G5:.5 C6:.5 Eb6:1 C6:1 G5:1 | F5:.5 Eb5:.5 D5:.5 B4:.5 D5:1 G5:1 | C5:1 /:1 C6:1 /:1`),
  // Picnic Blanket: a march for ants, with a lot of luggage
  picnic: tune(122, 'G G C D G Em Am D C G Am Em C D G G', `G5:1 G5:.5 A5:.5 B5:1 G5:1 | D5:1 G5:1 B5:1 D6:1 | E6:1 C6:.5 D6:.5 E6:1 C6:1 | D6:2 A5:1 /:1 | B5:1 B5:.5 C6:.5 D6:1 B5:1 | G5:1 B5:1 E6:1 B5:1 | C6:1 A5:.5 B5:.5 C6:1 E6:1 | D6:1 C6:.5 B5:.5 A5:1 /:1 |
    G5:.5 G5:.5 C6:1 E6:1 C6:1 | D6:.5 D6:.5 B5:1 G5:1 B5:1 | A5:.5 A5:.5 C6:1 E6:1 C6:1 | B5:2 G5:1 /:1 | E6:1 D6:.5 C6:.5 G5:1 C6:1 | A5:1 B5:.5 C6:.5 D6:1 F#5:1 | G5:1 B5:.5 A5:.5 G5:1 D5:1 | G5:1 /:3`),
  // The Late Shift: typing, typing, coffee
  keys: tune(128, 'Dm Dm Gm A Dm Bb Gm A F C Gm Dm Bb A Dm Dm', `D5:.5 D5:.5 F5:.5 D5:.5 A5:.5 D5:.5 F5:1 | D5:.5 D5:.5 F5:.5 D5:.5 C6:1 A5:1 | G5:.5 G5:.5 Bb5:.5 G5:.5 D6:1 Bb5:1 | A5:1 E5:1 C#5:1 /:1 | F5:.5 F5:.5 A5:.5 F5:.5 D6:.5 F5:.5 A5:1 | Bb5:.5 Bb5:.5 D6:.5 Bb5:.5 F6:1 D6:1 | G5:.5 Bb5:.5 D6:.5 Bb5:.5 G5:1 E5:1 | A5:2 /:2 |
    C6:1.5 A5:.5 F5:1 A5:1 | G5:1.5 E5:.5 C5:1 E5:1 | Bb5:1.5 G5:.5 D5:1 G5:1 | A5:1.5 F5:.5 D5:2 | D6:.5 D6:.5 Bb5:.5 D6:.5 F6:1 D6:1 | C#6:.5 C#6:.5 A5:.5 C#6:.5 E6:1 C#6:1 | D6:.5 A5:.5 F5:.5 A5:.5 D5:1 F5:1 | D5:1 /:3`),
  // Sewing Box: over, under, through, and a knot at the end
  sewing: tune(116, 'F Am Bb C F Dm Gm C Dm Am Bb F Gm C F F', `C6:1 A5:.5 C6:.5 F6:1 C6:1 | C6:1 A5:.5 C6:.5 E6:2 | D6:1 Bb5:.5 D6:.5 F6:1 D6:1 | E6:1 C6:1 G5:1 /:1 | A5:.5 Bb5:.5 C6:1 F5:1 A5:1 | F5:.5 G5:.5 A5:1 D5:1 F5:1 | G5:.5 A5:.5 Bb5:1 D6:1 Bb5:1 | C6:3 /:1 |
    F6:1 D6:.5 F6:.5 A5:2 | E6:1 C6:.5 E6:.5 A5:2 | D6:.5 C6:.5 Bb5:.5 A5:.5 Bb5:1 F5:1 | A5:1 C6:1 F5:1 /:1 | Bb5:1 G5:.5 Bb5:.5 D6:1 Bb5:1 | G5:1 E5:.5 G5:.5 Bb5:1 G5:1 | A5:.5 C6:.5 F6:1 C6:.5 A5:.5 F5:1 | F5:2 /:2`),
  // Spin Cycle: round and round and round and round
  spin: tune(132, 'Em G D A Em G D B C G Am Em C D Em Em', `E5:.5 G5:.5 B5:.5 E6:.5 B5:.5 G5:.5 E5:1 | D5:.5 G5:.5 B5:.5 D6:.5 B5:.5 G5:.5 D5:1 | F#5:.5 A5:.5 D6:.5 F#6:.5 D6:.5 A5:.5 F#5:1 | E5:.5 A5:.5 C#6:.5 E6:.5 C#6:.5 A5:.5 E5:1 | G5:.5 B5:.5 E6:.5 G6:.5 E6:.5 B5:.5 G5:1 | B5:.5 D6:.5 G6:.5 D6:.5 B5:.5 G5:.5 D5:1 | A5:.5 D6:.5 F#6:.5 D6:.5 A5:.5 F#5:.5 D5:1 | D#5:1 F#5:1 B5:1 /:1 |
    E6:1.5 C6:.5 G5:1 C6:1 | D6:1.5 B5:.5 G5:2 | C6:1.5 A5:.5 E5:1 A5:1 | B5:1.5 G5:.5 E5:2 | G5:.5 C6:.5 E6:.5 C6:.5 G5:1 E5:1 | F#5:.5 A5:.5 D6:.5 A5:.5 F#5:1 A5:1 | G5:.5 B5:.5 E6:1 B5:1 G5:1 | E5:2 /:2`),
  // The Checkout: beep
  checkout: tune(140, 'Bb Eb Bb F Bb Gm Cm F Eb Bb Cm Gm Eb F Bb Bb', `F6:.5 /:.5 D6:.5 Bb5:.5 F5:1 Bb5:1 | G6:.5 /:.5 Eb6:.5 Bb5:.5 G5:1 Bb5:1 | F6:.5 /:.5 D6:.5 Bb5:.5 D6:1 F6:1 | C6:1 A5:1 F5:1 /:1 | D6:.5 /:.5 Bb5:.5 D6:.5 F6:1 D6:1 | D6:.5 /:.5 Bb5:.5 G5:.5 D5:1 G5:1 | Eb6:.5 /:.5 C6:.5 G5:.5 Eb5:1 G5:1 | A5:1 C6:1 F6:1 /:1 |
    G5:.5 Bb5:.5 Eb6:1 G6:1 Eb6:1 | F5:.5 Bb5:.5 D6:1 F6:1 D6:1 | Eb5:.5 G5:.5 C6:1 Eb6:1 C6:1 | D5:.5 G5:.5 Bb5:1 D6:1 /:1 | Eb6:.5 D6:.5 C6:.5 Bb5:.5 G5:1 Bb5:1 | C6:.5 A5:.5 F5:.5 A5:.5 C6:1 Eb6:1 | D6:.5 Bb5:.5 F5:1 Bb5:1 D6:1 | Bb5:.5 /:.5 Bb5:.5 /:2.5`),
  // Pinball Alley: extra ball
  pinball: tune(156, 'Am F G Em Am F G E Dm Am F C Dm E Am Am', `A5:.5 C6:.5 E6:.5 A5:.5 C6:.5 E6:.5 A6:1 | F5:.5 A5:.5 C6:.5 F5:.5 A5:.5 C6:.5 F6:1 | G5:.5 B5:.5 D6:.5 G5:.5 B5:.5 D6:.5 G6:1 | E6:.5 D6:.5 B5:.5 G5:.5 E5:1 /:1 | C6:.5 A5:.5 E5:.5 C6:.5 A5:.5 E5:.5 A5:1 | A5:.5 F5:.5 C5:.5 A5:.5 F5:.5 C5:.5 F5:1 | B5:.5 G5:.5 D5:.5 B5:.5 G5:.5 D5:.5 G5:1 | G#5:.5 B5:.5 E6:2 /:1 |
    F6:1 D6:.5 A5:.5 D6:1 F6:1 | E6:1 C6:.5 A5:.5 C6:1 E6:1 | C6:1 A5:.5 F5:.5 A5:1 C6:1 | G5:.5 C6:.5 E6:.5 C6:.5 G6:1 /:1 | A5:.5 D6:.5 F6:.5 D6:.5 A5:.5 F5:.5 D5:1 | E5:.5 G#5:.5 B5:.5 E6:.5 G#5:.5 B5:.5 D6:1 | C6:.5 A5:.5 E5:.5 A5:.5 C6:1 E6:1 | A5:1 A6:1 /:2`),
  // Paint Table: one brush for every colour, and one for the cat
  paints: tune(108, 'D F#m G D Bm F#m G A D F#m G Em Bm G A D', `A5:1.5 F#5:.5 D5:1 F#5:1 | A5:1.5 C#6:.5 A5:2 | B5:1 D6:.5 B5:.5 G5:1 B5:1 | A5:3 /:1 | D6:1.5 C#6:.5 B5:1 F#5:1 | A5:1.5 F#5:.5 C#5:2 | D5:.5 G5:.5 B5:1 D6:1 B5:1 | C#6:2 E5:1 /:1 |
    F#6:1 D6:.5 A5:.5 D6:2 | E6:1 C#6:.5 A5:.5 C#6:2 | D6:.5 B5:.5 G5:.5 B5:.5 D6:1 G5:1 | B5:2 G5:1 /:1 | F#5:.5 B5:.5 D6:1 C#6:1 B5:1 | G5:.5 B5:.5 D6:1 B5:1 G5:1 | A5:1 C#6:.5 E6:.5 C#6:1 A5:1 | D6:3 /:1`),
  // Cable Jungle: something is still switched on
  wires: tune(100, 'Fm Db Ab Eb Fm Db Bbm C Fm Ab Db Eb Bbm Fm C Fm', `F5:.5 /:.5 C6:.5 Ab5:.5 /:.5 F5:.5 C6:1 | Db6:.5 /:.5 Ab5:.5 F5:.5 /:.5 Db5:.5 Ab5:1 | C6:.5 /:.5 Ab5:.5 Eb5:.5 /:.5 Ab5:.5 C6:1 | Bb5:2 G5:1 /:1 | Ab5:.5 /:.5 F5:.5 C6:.5 /:.5 Ab5:.5 F6:1 | F6:.5 /:.5 Db6:.5 Ab5:.5 /:.5 F5:.5 Db6:1 | Db6:.5 C6:.5 Bb5:1 F5:1 Bb5:1 | G5:2 E5:1 /:1 |
    F6:1 Eb6:.5 C6:.5 Ab5:2 | Eb6:1 C6:.5 Ab5:.5 Eb5:2 | F5:.5 Ab5:.5 Db6:1 F6:1 Db6:1 | Eb6:1 Bb5:1 G5:1 /:1 | Db6:.5 /:.5 Bb5:.5 F5:.5 Db5:1 F5:1 | C6:.5 /:.5 Ab5:.5 F5:.5 C5:1 F5:1 | E5:.5 G5:.5 C6:.5 G5:.5 E5:1 G5:1 | F5:2 /:2`, { cosy: true }),
};
