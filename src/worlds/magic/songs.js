// The songs of Magic World, all written for this game. Letter, octave, then how many beats; "/" is a silence. chords: one per bar.
export const SONGS = {
  // the menu: candles in a tower window
  candles: { bpm: 88, bar: 4, cosy: true, notes: `D5:1.5 A5:.5 F5:1 E5:1 G5:2 E5:1 C5:1 F5:1 A5:1 C6:1.5 A5:.5 G5:3 /:1 Bb5:1.5 A5:.5 G5:1 F5:1 A5:2 F5:1 D5:1 E5:1 G5:1 F5:.5 E5:.5 C5:1 D5:3 /:1
    A5:1 D6:2 C6:1 Bb5:1 G5:2 A5:.5 Bb5:.5 C6:1.5 Bb5:.5 A5:1 G5:1 A5:3 /:1 Bb5:1 A5:.5 G5:.5 F5:1 G5:1 A5:1 F5:1 D5:2 E5:1 F5:.5 G5:.5 E5:1 C#5:1 D5:3 /:1`, chords: 'Dm C F C Gm Dm C Dm Dm Gm F Am Bb Dm A Dm' },
  // Tortoise Gate: a march for somebody very large who is in no hurry
  gate: { bpm: 118, bar: 4, notes: `G5:1 D5:.5 E5:.5 G5:1 B5:1 A5:1.5 G5:.5 F5:2 E5:1 F5:.5 G5:.5 A5:1 C6:1 B5:3 /:1 D6:1 C6:.5 B5:.5 C6:1 A5:1 B5:1.5 A5:.5 G5:2 F5:1 A5:1 G5:.5 F5:.5 E5:.5 D5:.5 G5:3 /:1
    C6:1 C6:.5 D6:.5 E6:1 C6:1 D6:1.5 B5:.5 G5:2 A5:1 C6:1 F5:1 A5:1 G5:1 E5:1 C5:2 D5:1 G5:1 B5:1 D6:1 C6:1.5 B5:.5 A5:2 B5:.5 A5:.5 F5:1 A5:1 F5:1 G5:3 /:1`, chords: 'G F C G F G F G C G F C G F F G' },
  // Kettlebury: a jig with the lid rattling
  kettle: { bpm: 164, bar: 3, notes: `C5:1 F5:1 A5:1 G5:1.5 F5:.5 G5:1 A5:1 C6:1 A5:1 F5:2 C5:1 D5:1 G5:1 Bb5:1 A5:1.5 G5:.5 F5:1 E5:1 G5:1 E5:1 C5:3 F5:1 A5:1 C6:1 D6:1.5 C6:.5 Bb5:1 A5:1 G5:1 F5:1 G5:2 D5:1 Bb5:1 A5:.5 G5:.5 F5:1 E5:1 F5:1 G5:1 F5:3 F5:2 /:1
    D6:1 Bb5:1 D6:1 C6:1.5 A5:.5 F5:1 Bb5:1 G5:1 E5:1 F5:1 A5:1 C6:1 D6:1 C6:.5 Bb5:.5 A5:1 G5:1 A5:1 Bb5:1 A5:1 G5:1 E5:1 F5:3`, chords: 'F C F F Gm F C C F Bb F Gm Bb C F F Bb F C F Dm Gm C F' },
  // Hushbark: the trees hum it when they think nobody is listening
  whisper: { bpm: 100, bar: 4, notes: `A4:1 C5:1 E5:2 D5:1.5 C5:.5 D5:1 G5:1 E5:3 /:1 D5:1 B4:1 G4:2 A4:1 C5:.5 D5:.5 F#5:2 E5:1 D5:1 C5:1 A4:1 B4:1 D5:1 G5:1.5 F#5:.5 E5:4
    A5:2 G5:1 E5:1 F#5:1 A5:1 D5:2 C5:1 E5:1 G5:1 E5:1 B4:3 /:1 C5:1 D5:1 E5:1 G5:1 F#5:1.5 E5:.5 D5:2 C5:1 B4:1 G4:1 B4:1 A4:4`, chords: 'Am G Am G D Am G Em Am D C Em C D G Am' },
  // Truffle House: somebody is humming in the pantry with a full mouth
  truffle: { bpm: 112, bar: 4, notes: `C5:.5 D5:.5 E5:1 G5:1 E5:1 F5:1 D5:1 G4:2 C5:.5 D5:.5 E5:1 A5:1 G5:1 F5:1 E5:1 D5:2 E5:1 G5:.5 A5:.5 C6:1 A5:1 G5:1 E5:1 A4:2 D5:1 F5:1 E5:1 D5:1 C5:3 /:1
    A5:1 A5:.5 G5:.5 F5:1 A5:1 G5:1.5 F5:.5 E5:2 F5:1 F5:.5 E5:.5 D5:1 F5:1 E5:1.5 D5:.5 C5:2 A5:1 C6:1 B5:.5 A5:.5 G5:1 E5:1 G5:1 C5:2 F5:1 D5:1 B4:1 D5:1 C5:3 /:1`, chords: 'C G C G C Am G C F C Dm C F C G C' },
  // Echo House: every phrase is answered from a little further away
  echo: { bpm: 126, bar: 4, notes: `E5:.5 F#5:.5 G#5:1 B5:2 E5:.5 F#5:.5 G#5:1 B4:2 C#5:.5 D#5:.5 E5:1 G#5:2 F#5:3 /:1 A5:.5 G#5:.5 F#5:1 E5:2 A4:.5 B4:.5 C#5:1 E5:2 D#5:1 F#5:1 B5:1 A5:1 G#5:3 /:1
    C#6:1 B5:.5 G#5:.5 E5:2 C#5:1 B4:.5 G#4:.5 E5:2 A5:1 G#5:.5 F#5:.5 C#5:2 F#5:1 E5:.5 D#5:.5 B4:2 E5:.5 G#5:.5 B5:1 E6:2 C#6:1 A5:1 F#5:2 B5:1 A5:1 F#5:1 D#5:1 E5:3 /:1`, chords: 'E E C#m B A A B E C#m E F#m B E A B E' },
  // Boulder House: a drum, a flag and far too much courage
  boulder: { bpm: 138, bar: 4, notes: `D5:1 D5:.5 D5:.5 F5:1 D5:1 A5:2 F5:1 D5:1 C5:1 C5:.5 C5:.5 E5:1 C5:1 G5:2 E5:1 C5:1 D5:1 F5:1 A5:1 D6:1 C6:1.5 A5:.5 F5:2 G5:1 A5:.5 G5:.5 F5:1 E5:1 D5:3 /:1
    F5:1 F5:.5 G5:.5 A5:2 C6:1 A5:1 F5:2 G5:1 G5:.5 A5:.5 Bb5:2 D6:1 Bb5:1 G5:2 A5:1 C6:1 F6:2 E6:1 D6:1 C6:2 Bb5:1 A5:.5 G5:.5 E5:1 C#5:1 D5:3 /:1`, chords: 'Dm Dm C C Dm F C Dm F F Gm Gm F C A Dm' },
  // Comet House: ribbons, roofs and one more somersault
  comet: { bpm: 150, bar: 3, notes: `B4:1 E5:1 G5:1 B5:2 A5:.5 G5:.5 F#5:1 D5:1 F#5:1 A5:3 G5:1 B5:1 E6:1 D6:1.5 C6:.5 B5:1 A5:1 F#5:1 D#5:1 E5:3 C5:1 E5:1 A5:1 C6:2 B5:.5 A5:.5 B5:1 G5:1 E5:1 G5:3 A5:1 C6:1 E6:1 D#6:1 B5:1 F#5:1 E5:1 G5:.5 F#5:.5 D#5:1 E5:3
    G5:1 G5:.5 A5:.5 B5:1 D6:2 B5:1 C6:1 A5:1 F#5:1 D5:3 E5:1 G5:1 C6:1 B5:1.5 A5:.5 G5:1 F#5:1 A5:1 D#5:1 E5:3`, chords: 'Em Em D D Em G B Em Am Am Em Em Am B Em Em G G D D C G B Em' },
  // Hall of Four Hearths: four short tunes round one table
  hearths: { bpm: 104, bar: 4, notes: `F5:1 A5:.5 G5:.5 F5:1 C5:1 D5:1 F5:1 C5:2 Bb4:1 D5:1 F5:1 D5:1 C5:1.5 D5:.5 E5:2 F5:1 A5:.5 G5:.5 F5:1 A5:1 C6:1.5 Bb5:.5 A5:2 G5:1 Bb5:1 E5:1 G5:1 F5:3 /:1
    A5:1 C6:1 A5:1 F5:1 G5:1 Bb5:1 G5:1 E5:1 F5:1 A5:1 F5:1 D5:1 E5:1 G5:1 C5:2 D5:.5 E5:.5 F5:1 G5:1 A5:1 Bb5:1.5 A5:.5 G5:2 A5:1 F5:1 G5:.5 F5:.5 E5:1 F5:3 /:1`, chords: 'F F Bb C F F C F F C Dm C Dm Gm F F' },
  // Upside-Down Library: the tune goes down where others go up
  library: { bpm: 94, bar: 3, notes: `E6:1 C6:1 A5:1 B5:1.5 A5:.5 G#5:1 A5:1 E5:1 C5:1 D5:3 F5:1 D5:1 B4:1 E5:1.5 D5:.5 C5:1 B4:1 D5:1 G#4:1 A4:3 C6:1 A5:1 F5:1 G5:1.5 F5:.5 E5:1 D5:1 F5:1 A5:1 G5:3 F5:1 A5:1 D5:1 E5:1 G#5:1 B5:1 C6:1 B5:1 G#5:1 A5:3
    E5:1 A5:1 B5:1 C6:2 B5:1 A5:1 F5:1 D5:1 G5:3 E5:1 G5:1 C6:1 B5:2 G#5:1 A5:1 C6:.5 B5:.5 G#5:1 A5:3`, chords: 'Am E Am Dm Dm Am E Am F C Dm C Dm E E Am Am Am Dm G C E Am Am' },
  // Bubbling Cellar: blub, hic, blub
  cellar: { bpm: 122, bar: 4, notes: `G4:.5 /:.5 G5:.5 F#5:.5 F5:1 D5:1 C5:.5 /:.5 C5:.5 D5:.5 Bb4:2 G4:.5 /:.5 G5:.5 F#5:.5 F5:1 Bb5:1 A5:1 F5:1 D5:2 Eb5:1 G5:.5 Eb5:.5 D5:1 G5:1 C5:1 Eb5:.5 C5:.5 Bb4:1 D5:1 A4:1 C5:1 F#5:1 A5:1 G5:.5 /:.5 G4:1 G5:.5 /:1.5
    Bb5:1 A5:.5 Bb5:.5 G5:1 D5:1 F5:1 Eb5:.5 F5:.5 D5:2 G5:1 F5:.5 G5:.5 Eb5:1 C5:1 D5:.5 F#5:.5 A5:1 D5:2 Bb5:.5 /:.5 Bb5:.5 A5:.5 G5:1 D5:1 C6:.5 /:.5 C6:.5 Bb5:.5 A5:1 F5:1 Eb5:1 D5:1 C5:1 F#5:1 G5:3 /:1`, chords: 'Gm Bb Gm Dm Eb Cm D Gm Gm Bb Cm D Gm F Cm Gm' },
  // Star Loft: slow wheels, small bells
  starloft: { bpm: 84, bar: 3, notes: `D5:2 A5:1 F#5:2 E5:1 B4:1 D5:1 F#5:1 E5:3 G5:2 B5:1 A5:2 F#5:1 E5:1 F#5:1 G5:1 A5:3 D6:2 C#6:1 B5:2 F#5:1 G5:1 A5:1 B5:1 A5:3 G5:1 F#5:1 E5:1 F#5:2 D5:1 E5:1 C#5:1 A4:1 D5:3
    F#5:1 A5:1 D6:1 E6:2 D6:1 B5:1 D6:1 F#5:1 G5:3 E5:1 G5:1 B5:1 D6:2 A5:1 G5:1 E5:1 C#5:1 D5:3`, chords: 'D D Bm A G D Em A D Bm G D Em D A D D D Bm G Em D A D' },
  // Moonhowler Station: wheels over the rails, and a whistle on top
  station: { bpm: 138, bar: 4, notes: `G5:.5 G5:.5 B5:1 D6:1 B5:1 A5:.5 A5:.5 C6:1 E6:2 D6:.5 C6:.5 B5:1 G5:1 A5:1 D5:3 /:1 G5:.5 G5:.5 B5:1 D6:1 E6:1 C6:1 B5:.5 A5:.5 G5:2 F#5:1 A5:1 C6:.5 B5:.5 A5:1 G5:3 /:1
    E5:1 G5:1 B5:1.5 A5:.5 G5:1 E5:1 C5:2 D5:1 F#5:1 A5:1.5 G5:.5 B5:3 /:1 E6:1 D6:.5 C6:.5 A5:2 D6:1 C6:.5 B5:.5 G5:2 A5:.5 B5:.5 C6:1 F#5:1 A5:1 G5:3 /:1`, chords: 'G Am G D G C D G Em C D G Am G D G' },
  // Weather Mill: seven colours, one turn
  mill: { bpm: 144, bar: 4, notes: `G5:1 E5:.5 G5:.5 C6:1 G5:1 A5:1 F5:.5 A5:.5 C6:2 B5:1 G5:.5 B5:.5 D6:1 B5:1 C6:3 /:1 E6:1 D6:.5 C6:.5 A5:1 C6:1 G5:1 E5:.5 G5:.5 C5:2 D5:1 F5:.5 A5:.5 G5:1 B4:1 C5:3 /:1
    A5:1 C6:1 E6:1 C6:1 B5:1 G5:1 E5:2 F5:1 A5:1 C6:1 A5:1 G5:3 E5:1 F5:1 E5:.5 F5:.5 A5:1 D5:1 G5:1 F5:.5 E5:.5 D5:1 B4:1 C5:1 E5:1 G5:1 B5:1 C6:3 /:1`, chords: 'C F G C Am C G C Am Em F C Dm G C C' },
  // Moonpool Glade: so quiet that you can hear the water think
  moonpool: { bpm: 80, bar: 4, cosy: true, notes: `C5:1 G5:1 Eb5:2 D5:1 F5:1 Bb4:2 Ab4:1 C5:1 F5:1.5 Eb5:.5 D5:3 /:1 Eb5:1 Bb5:1 G5:2 F5:1 Ab5:1 C5:2 D5:1 F5:1 Ab5:1 G5:.5 F5:.5 G5:3 /:1
    C6:1.5 Bb5:.5 G5:2 Ab5:1.5 G5:.5 F5:2 Eb5:1 F5:.5 G5:.5 Bb4:1 Eb5:1 D5:3 /:1 F5:1 Ab5:1 C6:1 Ab5:1 G5:1.5 F5:.5 Eb5:2 D5:1 B4:1 G4:1 D5:1 C5:3 /:1`, chords: 'Cm Bb Fm G Eb Fm Bb G Cm Fm Eb G Fm Cm G Cm' },
  // Dragon Terraces: a drum in the hill, a flute on top
  terraces: { bpm: 132, bar: 4, notes: `E5:1.5 E5:.5 G5:1 B5:1 A5:.5 G5:.5 A5:1 E5:2 D5:1.5 D5:.5 G5:1 A5:1 B5:3 /:1 E6:1.5 D6:.5 B5:1 A5:1 G5:.5 A5:.5 B5:1 E5:2 D5:1 E5:.5 G5:.5 A5:1 D5:1 E5:3 /:1
    B5:1 D6:1 E6:1.5 D6:.5 B5:1 A5:1 G5:2 A5:1 B5:.5 A5:.5 G5:1 E5:1 D5:1 G5:1 A5:2 C6:1.5 B5:.5 A5:1 E5:1 G5:1 B5:1 D6:2 B5:1 A5:.5 G5:.5 F#5:1 D#5:1 E5:3 /:1`, chords: 'Em Am G G Em Em D Em Em G Em D Am G B Em' },
  // Whispering Glasshouses: a waltz for somebody with roots instead of feet
  glasshouse: { bpm: 126, bar: 3, notes: `F5:1 A5:1 C6:1 Bb5:2 G5:1 A5:1 G5:1 E5:1 F5:2 C5:1 D5:1 F5:1 Bb5:1 A5:2 F5:1 G5:1 A5:.5 G5:.5 E5:1 F5:3 A5:1 C6:1 D6:1 C6:1.5 Bb5:.5 A5:1 Bb5:1 D6:1 G5:1 C6:3
    D6:1 Bb5:1 F5:1 C6:1 A5:1 F5:1 G5:1 Bb5:1 E5:1 F5:2 /:1 D5:1 E5:1 F5:1 A5:1.5 G5:.5 F5:1 G5:1 Bb5:1 D6:1 C6:2 Bb5:1 A5:1 F5:1 D5:1 G5:1.5 A5:.5 Bb5:1 A5:1 G5:1 E5:1 F5:2 /:1`, chords: 'F Gm C F Bb F C F Dm F Gm C Bb F C F Dm F Gm C Dm Gm C F' },
};
