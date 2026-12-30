// The songs of the other thirteen islands of Salty Paws. How they are written: songs.js.
const song = (bpm, chords, bars, more) => ({ bpm, bar: 4, chords, notes: bars.split('|').join(' '), ...more });
export const MORE = {
  // Ribbon Harbour: a dance for people who came back
  harbour: song(116, 'F Bb F C Dm Bb C F Bb C Am Dm Gm C F F', `A5:.5 A5:.5 G5:.5 F5:.5 C5:1 F5:1 | D5:.5 F5:.5 Bb5:1 A5:.5 G5:.5 F5:1 | A5:1 C6:1 A5:.5 F5:.5 C5:1 | G5:2 E5:1 /:1 | F5:.5 A5:.5 D6:1 C6:.5 A5:.5 F5:1 | G5:.5 F5:.5 D5:1 Bb4:1 D5:1 | E5:.5 G5:.5 C6:.5 G5:.5 E5:1 C5:1 | F5:2 /:2 |
    D6:1 D6:.5 C6:.5 Bb5:1 F5:1 | E5:1 G5:1 C6:1.5 Bb5:.5 | A5:.5 C6:.5 E6:1 C6:1 A5:1 | F6:1.5 E6:.5 D6:1 A5:1 | Bb5:.5 D6:.5 G5:1 Bb5:1 D5:1 | C6:.5 Bb5:.5 G5:.5 E5:.5 C5:1 E5:1 | F5:.5 G5:.5 A5:.5 C6:.5 F6:1 C6:1 | A5:1 F5:1 /:2`),
  // Holdfast Cliffs: up, up, a bit to the left
  kites: song(122, 'E A E B C#m A F#m B A E B C#m A B E E', `E5:.5 B5:.5 G#5:.5 B5:.5 E6:2 | C#6:.5 E6:.5 A5:1 C#6:1 E5:1 | G#5:.5 E5:.5 B4:1 E5:.5 G#5:.5 B5:1 | F#5:1.5 D#5:.5 B4:1 /:1 | E5:.5 G#5:.5 C#6:.5 G#5:.5 E6:2 | C#6:1.5 B5:.5 A5:1 E5:1 | F#5:.5 A5:.5 C#6:1 A5:1 F#5:1 | B5:1 D#6:1 F#6:1 /:1 |
    E6:.5 C#6:.5 A5:.5 C#6:.5 E6:1 A5:1 | B5:1 G#5:1 E5:2 | D#6:.5 B5:.5 F#5:.5 B5:.5 D#6:1 F#5:1 | G#5:1 C#6:1 E6:1 /:1 | A5:.5 B5:.5 C#6:1 E6:1 C#6:1 | B5:.5 C#6:.5 D#6:1 F#6:1 D#6:1 | E6:1.5 B5:.5 G#5:1 E5:1 | E5:1 B5:1 E6:1 /:1`),
  // Cork & Sons: a machine that thinks it is a march
  cork: song(108, 'Cm Cm Fm G Cm Ab Fm G Eb Bb Ab Eb Fm G Cm Cm', `C5:.5 /:.5 C5:.5 /:.5 Eb5:.5 D5:.5 C5:1 | G5:.5 /:.5 G5:.5 /:.5 Eb5:.5 C5:.5 G4:1 | F5:.5 /:.5 Ab5:.5 /:.5 C6:.5 Ab5:.5 F5:1 | D5:.5 G5:.5 B5:1 G5:1 /:1 | C6:.5 /:.5 G5:.5 /:.5 Eb5:.5 G5:.5 C5:1 | Ab5:.5 /:.5 Eb5:.5 /:.5 C5:1 Eb5:1 | F5:.5 Ab5:.5 G5:.5 F5:.5 C5:1 F5:1 | G5:1 D5:1 B4:1 /:1 |
    G5:1.5 F5:.5 Eb5:1 Bb4:1 | F5:1 D5:.5 F5:.5 Bb5:1 F5:1 | Eb5:.5 Ab5:.5 C6:1 Ab5:1 Eb5:1 | G5:1 Eb5:1 Bb4:1 /:1 | Ab5:.5 /:.5 F5:.5 /:.5 C5:.5 F5:.5 Ab5:1 | B5:.5 /:.5 G5:.5 /:.5 D5:.5 G5:.5 B5:1 | C6:.5 G5:.5 Eb5:.5 G5:.5 C5:1 Eb5:1 | C5:1 /:3`),
  // The Pinch: a very wide, very pink afternoon
  salt: song(88, 'A F#m D E A C#m D E F#m D A E D E A A', `E5:2 C#5:1 A4:1 | F#5:2 C#5:1 /:1 | D5:1 F#5:1 A5:2 | G#5:2 E5:1 /:1 | A5:1.5 B5:.5 C#6:1 A5:1 | G#5:2 E5:1 C#5:1 | F#5:1 A5:1 D5:1 F#5:1 | E5:3 /:1 |
    C#6:1.5 B5:.5 A5:1 F#5:1 | D6:1 A5:1 F#5:2 | E5:1 A5:1 C#6:1 E5:1 | B5:2 G#5:1 /:1 | F#5:.5 G#5:.5 A5:1 D6:1 A5:1 | G#5:1 B5:1 E5:1 G#5:1 | A5:1.5 G#5:.5 E5:1 C#5:1 | A4:2 /:2`, { cosy: true }),
  // The Island That Plays: a scale of five, as the wind finds it
  flute: song(94, 'D Bm G A D F#m Em A Bm G D A G A D D', `D5:.5 E5:.5 F#5:1 A5:2 | B5:1 A5:.5 F#5:.5 D5:2 | G5:.5 B5:.5 D6:1 B5:1 G5:1 | A5:3 /:1 | D6:1 B5:.5 A5:.5 F#5:2 | C#6:1 A5:1 F#5:1 A5:1 | E5:.5 G5:.5 B5:1 G5:1 E5:1 | A5:1 E5:1 C#5:1 /:1 |
    B5:.5 D6:.5 F#6:1 D6:1 B5:1 | G5:1 B5:1 D6:2 | A5:.5 F#5:.5 D5:1 F#5:1 A5:1 | E6:2 C#6:1 /:1 | D6:.5 B5:.5 G5:1 B5:1 D5:1 | E5:1 A5:1 C#6:1 E5:1 | D5:.5 F#5:.5 A5:.5 D6:.5 A5:2 | D5:2 /:2`),
  // The Bottom of Everything: round and round, and out
  plughole: song(120, 'Bb Eb Bb F Gm Eb Cm F Eb Bb F Gm Eb F Bb Bb', `Bb5:.5 A5:.5 G5:.5 F5:.5 D5:1 F5:1 | G5:.5 F5:.5 Eb5:.5 D5:.5 Bb4:1 Eb5:1 | F5:.5 D5:.5 Bb4:.5 D5:.5 F5:1 Bb5:1 | A5:2 C6:1 /:1 | D6:.5 C6:.5 Bb5:.5 A5:.5 G5:1 D5:1 | Eb5:1 G5:1 Bb5:1 G5:1 | C5:.5 Eb5:.5 G5:.5 C6:.5 G5:1 Eb5:1 | F5:1 A5:1 C5:1 /:1 |
    Eb6:1 D6:.5 C6:.5 Bb5:1 G5:1 | F5:.5 Bb5:.5 D6:1 Bb5:1 F5:1 | A5:.5 C6:.5 F6:1 C6:1 A5:1 | G5:1.5 Bb5:.5 D6:1 /:1 | Eb5:.5 G5:.5 Bb5:.5 Eb6:.5 Bb5:1 G5:1 | C6:.5 A5:.5 F5:.5 A5:.5 C5:1 F5:1 | D5:.5 F5:.5 Bb5:.5 F5:.5 D6:1 Bb5:1 | Bb4:2 /:2`),
  // Moonswallow Bay: pan, pan, pot, and give it back
  moon: song(130, 'Em Em C D Em G Am B C G D Em Am B Em Em', `E5:.5 E5:.5 /:.5 E5:.5 G5:.5 E5:.5 B4:1 | E5:.5 E5:.5 /:.5 E5:.5 B5:.5 G5:.5 E5:1 | G5:.5 G5:.5 /:.5 G5:.5 E5:1 C5:1 | F#5:1 A5:1 D5:1 /:1 | B5:.5 B5:.5 /:.5 B5:.5 G5:.5 E5:.5 B4:1 | D5:.5 G5:.5 B5:1 G5:1 D5:1 | E5:.5 A5:.5 C6:1 A5:1 E5:1 | D#5:1 F#5:1 B5:1 /:1 |
    G5:1 E6:1 C6:1 G5:1 | B5:1 D6:1 G5:2 | A5:1 F#5:.5 A5:.5 D6:1 F#5:1 | G5:1 B5:1 E5:1 /:1 | C6:.5 C6:.5 /:.5 C6:.5 A5:1 E5:1 | B5:.5 B5:.5 /:.5 B5:.5 F#5:1 D#5:1 | E5:.5 G5:.5 B5:.5 E6:.5 B5:1 G5:1 | E5:1 E5:1 /:2`),
  // Hundred Lamps: I'm here, says one. I'm here, says the next
  fog: song(72, 'Dm Bb F C Dm Gm Bb A Bb F C Dm Gm A Dm Dm', `A5:2 /:1 D5:1 | F5:2 /:1 D5:1 | C5:1 F5:1 A5:2 | G5:2 E5:1 /:1 | D6:2 /:1 A5:1 | Bb5:2 /:1 G5:1 | F5:1 D5:1 Bb4:1 D5:1 | E5:2 C#5:1 /:1 |
    D5:1 F5:1 Bb5:2 | A5:1.5 G5:.5 F5:1 C5:1 | E5:1 G5:1 C6:2 | A5:2 F5:1 /:1 | G5:1 Bb5:1 D5:2 | E5:1 A5:1 C#5:2 | D5:1 A5:1 F5:1 A4:1 | D5:3 /:1`, { cosy: true }),
  // Lanternreef: everything here glows, and hums a little
  reef: song(90, 'Abm E B F# Abm C#m E F# B F# Abm E C#m F# B B', `Eb5:.5 Ab5:.5 B5:1 Bb5:.5 Ab5:.5 Eb5:1 | E5:.5 Ab5:.5 B5:1 Ab5:1 E5:1 | F#5:1 B5:1 Eb6:1 B5:1 | C#6:2 Bb5:1 /:1 | B5:.5 Ab5:.5 Eb5:1 Ab5:1 B4:1 | C#5:.5 E5:.5 Ab5:1 E5:1 C#5:1 | B4:.5 E5:.5 Ab5:.5 B5:.5 Ab5:1 E5:1 | F#5:2 C#5:1 /:1 |
    Eb6:1 B5:.5 F#5:.5 B5:2 | Bb5:1 C#6:1 F#5:1 Bb5:1 | B5:1 Ab5:1 Eb5:2 | E5:1 Ab5:1 B5:1 /:1 | E6:1 C#6:.5 Ab5:.5 E5:1 Ab5:1 | F#5:.5 Bb5:.5 C#6:1 Bb5:1 F#5:1 | B5:1.5 F#5:.5 Eb5:1 F#5:1 | B4:2 /:2`, { cosy: true }),
  // Supper Bay: stir, stir, taste. More, please
  ladle: song(98, 'Gm Cm Gm D Gm Eb Cm D Bb F Eb Bb Cm D Gm Gm', `G5:.5 /:.5 D5:.5 G5:.5 Bb5:1 G5:1 | Eb5:.5 /:.5 C5:.5 Eb5:.5 G5:1 C5:1 | D5:.5 /:.5 Bb4:.5 D5:.5 G5:1 Bb5:1 | A5:1 F#5:1 D5:1 /:1 | Bb5:.5 A5:.5 G5:1 D5:1 G5:1 | G5:.5 Bb5:.5 Eb6:1 Bb5:1 G5:1 | Eb5:.5 G5:.5 C6:1 G5:.5 Eb5:.5 C5:1 | F#5:1 A5:1 D5:1 /:1 |
    D6:1.5 C6:.5 Bb5:1 F5:1 | C6:1 A5:.5 F5:.5 A5:2 | G5:1 Bb5:1 Eb5:1 G5:1 | F5:1 D5:1 Bb4:1 /:1 | C5:.5 /:.5 Eb5:.5 G5:.5 C6:1 G5:1 | D5:.5 /:.5 F#5:.5 A5:.5 C6:1 A5:1 | Bb5:.5 G5:.5 D5:.5 G5:.5 Bb4:1 D5:1 | G4:2 /:2`),
  // Topmast Road: thunder a long way down, and singing up here
  elmo: song(114, 'Bm G D A Bm Em G F# G D A Bm Em F# Bm Bm', `F#5:1 B5:.5 C#6:.5 D6:1 B5:1 | G5:1 B5:1 D6:1.5 B5:.5 | A5:1 F#5:.5 A5:.5 D6:1 A5:1 | C#6:2 E5:1 /:1 | D6:.5 C#6:.5 B5:1 F#5:1 B5:1 | G5:.5 B5:.5 E6:1 B5:1 G5:1 | D5:.5 G5:.5 B5:1 G5:1 D5:1 | C#5:1 F#5:1 A#5:1 /:1 |
    D6:1.5 B5:.5 G5:1 D5:1 | F#5:1 A5:1 D6:1 F#6:1 | E6:1 C#6:.5 A5:.5 E5:1 A5:1 | B5:2 F#5:1 /:1 | E5:.5 G5:.5 B5:1 E6:1 G5:1 | F#5:.5 A#5:.5 C#6:1 F#5:1 A#5:1 | B5:.5 D6:.5 F#5:.5 B5:.5 D5:1 F#5:1 | B4:2 /:2`),
  // The Fleet That Waited: the longest card game in the world, and nobody wants it to end
  wreck: song(80, 'C Em F G Am Em F G F C Dm Am F G C C', `G5:1.5 E5:.5 C5:1 E5:1 | B5:1 G5:1 E5:2 | A5:1 C6:1 F5:1 A5:1 | G5:2 D5:1 /:1 | C6:1.5 B5:.5 A5:1 E5:1 | G5:1 B5:1 E5:2 | F5:.5 A5:.5 C6:1 A5:1 F5:1 | D5:1 G5:1 B5:1 /:1 |
    A5:1.5 G5:.5 F5:1 C5:1 | E5:1 G5:1 C6:2 | D6:1 A5:1 F5:1 D5:1 | E5:1 A5:1 C6:1 /:1 | F6:1 C6:1 A5:1 F5:1 | D6:1 B5:1 G5:1 D5:1 | E5:1 G5:.5 E5:.5 C5:1 G4:1 | C5:3 /:1`, { cosy: true }),
  // The First Drop: what everybody was humming when they poured
  drop: song(76, 'Db Ab Bbm Gb Db Fm Gb Ab Bbm Gb Db Ab Gb Ab Db Db', `F5:1 Ab5:1 Db6:2 | C6:1 Ab5:1 Eb5:2 | Db5:1 F5:1 Bb5:1.5 Ab5:.5 | Gb5:2 Db5:1 /:1 | Ab5:1 Db6:1 F6:2 | C6:1 Ab5:1 F5:2 | Bb5:1 Gb5:.5 Bb5:.5 Db6:1 Gb5:1 | Ab5:2 C5:1 /:1 |
    F6:1.5 Eb6:.5 Db6:1 Bb5:1 | Bb5:1 Db6:1 Gb5:2 | F5:.5 Ab5:.5 Db6:1 Ab5:1 F5:1 | Eb5:2 C5:1 /:1 | Gb5:1 Bb5:1 Db6:1 Bb5:1 | C6:1 Ab5:1 Eb5:1 Ab5:1 | F5:1 Ab5:1 Db5:2 | Db5:3 /:1`, { cosy: true }),
};
