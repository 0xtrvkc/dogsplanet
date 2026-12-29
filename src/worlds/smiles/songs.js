// The songs of Land of Smiles, all written for this game. They walk on the five notes that old Thai tunes walk on, but none of them is an old tune. Letter, octave, then how many beats; "/" is a silence. chords: one per bar.
export const SONGS = {
  // the menu: everybody in the shade, nobody in a hurry
  sabai: { bpm: 96, bar: 4, cosy: true, notes: `G5:1 A5:.5 G5:.5 E5:1 D5:1 C5:1 D5:.5 E5:.5 G5:2 A5:1 C6:.5 A5:.5 G5:1 E5:1 D5:3 /:1 E5:1 G5:.5 E5:.5 D5:1 C5:1 A4:1 C5:.5 D5:.5 E5:2 G5:1 E5:.5 D5:.5 C5:1 D5:1 C5:3 /:1
    C6:1 D6:.5 C6:.5 A5:1 G5:1 A5:1 G5:.5 E5:.5 G5:2 C6:1 A5:.5 G5:.5 E5:1 G5:1 D5:3 /:1 E5:.5 G5:.5 A5:1 C6:1 A5:1 G5:1 E5:.5 D5:.5 E5:2 G5:1 E5:.5 D5:.5 C5:1 D5:1 C5:3 /:1`, chords: 'C Am F G C Am G C F C Am G Am C G C' },
  // Yaowarat Nights: woks, scooters and one more table on the pavement
  yaowarat: { bpm: 144, bar: 4, notes: `A5:.5 C6:.5 A5:.5 G5:.5 E5:1 G5:1 A5:.5 G5:.5 E5:.5 D5:.5 E5:2 D5:.5 E5:.5 G5:.5 A5:.5 C6:1 A5:1 G5:1 E5:1 A5:2 C6:.5 D6:.5 C6:.5 A5:.5 G5:1 A5:1 G5:.5 E5:.5 D5:.5 E5:.5 G5:2 E5:.5 G5:.5 A5:.5 G5:.5 E5:1 D5:1 A4:3 /:1
    E6:1 D6:.5 C6:.5 D6:1 A5:1 C6:1 A5:.5 G5:.5 A5:2 G5:.5 A5:.5 C6:.5 D6:.5 E6:1 D6:1 C6:.5 D6:.5 A5:1 G5:2 A5:.5 A5:.5 C6:1 A5:.5 G5:.5 E5:1 G5:.5 G5:.5 A5:1 G5:.5 E5:.5 D5:1 E5:.5 G5:.5 A5:.5 C6:.5 G5:1 E5:1 A5:3 /:1`, chords: 'Am Em G Am F C Em Am Am F C G F G Em Am' },
  // Ban Phi: the ghosts hum it while they do the washing. Slow, a little crooked, never unkind
  banphi: { bpm: 92, bar: 4, cosy: true, notes: `D5:1.5 F5:.5 G5:1 A5:1 C6:1 A5:.5 G5:.5 F5:2 G5:1 F5:.5 D5:.5 C5:1 F5:1 D5:3 /:1 A5:1.5 C6:.5 D6:1 C6:1 A5:1 G5:.5 F5:.5 G5:2 F5:1 G5:.5 A5:.5 F5:1 D5:1 C5:3 /:1
    D6:1 C6:.5 A5:.5 G5:2 F5:1 A5:.5 G5:.5 D5:2 C5:.5 D5:.5 F5:1 G5:1 A5:1 G5:3 /:1 A5:1 C6:1 A5:.5 G5:.5 F5:1 G5:1 F5:.5 D5:.5 F5:2 C5:1 D5:.5 F5:.5 G5:1 F5:1 D5:3 /:1`, chords: 'Dm F C Dm Dm C F C Dm Gm F C F Dm C Dm' },
  // Zebra Bend: a parade of stripes in the sun
  zebra: { bpm: 126, bar: 4, notes: `D5:1 G5:.5 A5:.5 B5:1 G5:1 A5:.5 B5:.5 D6:1 B5:2 A5:1 B5:.5 A5:.5 G5:1 E5:1 D5:3 /:1 E5:1 G5:.5 E5:.5 D5:1 G5:1 A5:1 G5:.5 A5:.5 B5:2 D6:1 B5:.5 A5:.5 G5:1 A5:1 G5:3 /:1
    B5:1 D6:.5 B5:.5 E6:1 D6:1 B5:.5 A5:.5 G5:1 A5:2 G5:.5 A5:.5 B5:1 D6:1 B5:1 A5:3 /:1 E6:1 D6:.5 B5:.5 A5:1 B5:1 G5:1 E5:.5 G5:.5 D5:2 E5:.5 G5:.5 A5:1 B5:.5 A5:.5 E5:1 G5:3 /:1`, chords: 'G G Em D C D D G Em G G D C G D G' },
  // Temple Fair: a barrel organ, a loudspeaker and somebody winning a goldfish
  fair: { bpm: 138, bar: 4, notes: `C5:.5 E5:.5 G5:.5 E5:.5 A5:1 G5:1 E5:.5 G5:.5 A5:.5 G5:.5 E5:1 C5:1 D5:.5 E5:.5 G5:.5 A5:.5 C6:1 A5:1 G5:2 D5:1 /:1 C5:.5 E5:.5 G5:.5 E5:.5 A5:1 C6:1 D6:.5 C6:.5 A5:.5 G5:.5 E5:1 G5:1 A5:.5 G5:.5 E5:.5 D5:.5 E5:1 D5:1 D5:3 /:1
    C6:1 C6:.5 A5:.5 C6:.5 D6:.5 C6:1 G5:1 G5:.5 E5:.5 G5:.5 A5:.5 G5:1 A5:.5 C6:.5 A5:.5 G5:.5 E5:1 A5:1 G5:1 E5:1 D5:2 C6:1 A5:.5 C6:.5 D6:1 C6:1 D6:.5 E6:.5 D6:.5 C6:.5 A5:1 G5:1 E5:.5 G5:.5 A5:.5 G5:.5 D5:1 E5:1 C5:3 /:1`, chords: 'C Am F G C Am Dm G F C Am Em F G C C' },
  // Splash Street: up the scale with a bucket, and down again as water
  splash: { bpm: 150, bar: 4, notes: `D5:.5 E5:.5 F#5:.5 A5:.5 B5:1 A5:1 D6:.5 B5:.5 A5:.5 F#5:.5 A5:2 B5:.5 D6:.5 B5:.5 A5:.5 F#5:1 E5:1 A5:3 /:1 D5:.5 E5:.5 F#5:.5 A5:.5 D6:1 B5:1 A5:.5 F#5:.5 E5:.5 D5:.5 F#5:2 E5:.5 F#5:.5 A5:.5 B5:.5 A5:1 F#5:1 E5:3 /:1
    D6:1 B5:1 D6:.5 B5:.5 A5:1 F#5:.5 A5:.5 A5:1 D5:2 D6:1 E6:.5 D6:.5 B5:1 A5:1 B5:.5 A5:.5 F#5:.5 E5:.5 E5:2 B5:.5 B5:.5 D6:1 A5:.5 A5:.5 B5:1 A5:.5 F#5:.5 E5:1 A5:1 E5:1 F#5:.5 A5:.5 D6:.5 A5:.5 B5:.5 A5:.5 E5:1 D5:3 /:1`, chords: 'D D G A D Bm G A G D Bm A G A D D' },
  // Umbrella Rail Market: the wheels keep the beat, and everybody folds up in time
  rail: { bpm: 156, bar: 4, notes: `G5:.5 G5:.5 B5:.5 G5:.5 D5:.5 D5:.5 G5:1 A5:.5 A5:.5 B5:.5 A5:.5 G5:1 D5:1 E5:.5 E5:.5 G5:.5 E5:.5 G5:.5 A5:.5 G5:1 B5:2 D6:1 /:1 E6:.5 D6:.5 B5:.5 D6:.5 E6:1 B5:1 G5:.5 A5:.5 B5:.5 A5:.5 G5:1 E5:1 D5:.5 E5:.5 G5:.5 A5:.5 B5:1 A5:1 A5:3 /:1
    D6:1 D6:.5 B5:.5 D6:1 G5:1 B5:1 B5:.5 A5:.5 B5:1 D5:1 E5:.5 G5:.5 A5:.5 G5:.5 E5:1 G5:1 A5:2 D5:2 G5:.5 G5:.5 E5:.5 G5:.5 A5:.5 A5:.5 C6:1 D6:.5 D6:.5 A5:.5 B5:.5 A5:1 D5:1 G5:.5 G5:.5 B5:.5 G5:.5 A5:.5 G5:.5 D5:1 G5:3 /:1`, chords: 'G G C G Em Em D D G Bm C D C D G G' },
  // Floating Market Morning: a paddle, a ripple, a paddle
  floating: { bpm: 104, bar: 4, cosy: true, notes: `D5:1 F5:1 G5:1.5 F5:.5 D5:1 G5:.5 A5:.5 Bb5:2 C6:.5 Bb5:.5 G5:1 Eb5:1 G5:1 F5:3 /:1 D5:1 F5:1 Bb5:1.5 C6:.5 D6:1 C6:.5 Bb5:.5 G5:2 Eb5:1 G5:.5 F5:.5 Eb5:1 C5:1 F5:2 C5:1 /:1
    G5:1 Bb5:1 C6:1.5 Bb5:.5 F5:1 D5:1 F5:2 G5:.5 F5:.5 G5:.5 Bb5:.5 D6:1 Bb5:1 C6:3 /:1 Eb6:1 D6:.5 C6:.5 Bb5:1 G5:1 F5:1 G5:.5 A5:.5 C6:1 A5:1 Bb5:1 G5:.5 F5:.5 D5:1 F5:1 Bb5:3 /:1`, chords: 'Bb Gm Eb F Bb Gm Cm F Eb Bb Gm F Eb F Bb Bb' },
  // Naga River: something large is humming under the boats
  naga: { bpm: 98, bar: 4, notes: `E5:2 G5:1 F#5:1 E5:1 D5:.5 B4:.5 E5:2 G5:1.5 A5:.5 B5:1 G5:1 A5:3 /:1 B5:2 E6:1 D6:1 B5:1 A5:.5 G5:.5 D5:2 C6:1.5 B5:.5 A5:1 E5:1 F#5:3 /:1
    E6:1 D6:.5 B5:.5 G5:1 B5:1 C6:1 B5:.5 A5:.5 G5:2 D6:1 B5:.5 G5:.5 B5:1 D5:1 F#5:1 A5:1 A5:2 E5:1 G5:1 C6:1.5 B5:.5 A5:1 F#5:1 D5:1 A5:1 G5:1 F#5:.5 E5:.5 D5:1 B4:1 E5:3 /:1`, chords: 'Em Em C D Em G Am B Em C G D C D Em Em' },
  // Ghost Mask Parade: cowbells on hips, and hips that know it
  mask: { bpm: 132, bar: 4, notes: `D5:1 /:.5 D5:.5 F5:1 G5:1 A5:.5 G5:.5 F5:.5 G5:.5 D5:2 F5:1 /:.5 F5:.5 A5:1 C6:1 G5:3 /:1 D6:1 /:.5 D6:.5 C6:1 A5:1 G5:.5 A5:.5 G5:.5 F5:.5 D5:2 E5:1 G5:.5 E5:.5 A5:1 E5:1 D5:3 /:1
    D6:.5 D6:.5 F6:.5 D6:.5 Bb5:1 D6:1 C6:.5 C6:.5 A5:.5 F5:.5 A5:2 G5:.5 G5:.5 C6:.5 G5:.5 E5:1 G5:1 A5:1 F5:1 D5:2 Bb5:1 /:.5 Bb5:.5 A5:1 G5:1 A5:.5 G5:.5 E5:.5 G5:.5 A5:1 C6:1 A5:.5 F5:.5 D5:.5 F5:.5 G5:.5 F5:.5 C5:1 D5:3 /:1`, chords: 'Dm Dm F C Dm Gm Am Dm Bb F C Dm Gm Am Dm Dm' },
  // Sea of Mist: the first light, the first coffee, nobody says a word
  mist: { bpm: 84, bar: 4, cosy: true, notes: `D5:2 G5:1 A5:1 B5:2 A5:.5 G5:.5 E5:1 G5:1.5 A5:.5 G5:1 E5:1 D5:3 /:1 G5:1 B5:1 D6:2 D6:1 B5:.5 A5:.5 F#5:2 E5:1 G5:1 C6:1 B5:1 A5:3 /:1
    E6:2 D6:1 B5:1 C6:1 B5:.5 A5:.5 G5:2 B5:1.5 A5:.5 G5:1 D5:1 A5:3 /:1 E5:1 G5:.5 A5:.5 C6:1 A5:1 B5:1 A5:1 F#5:1 D5:1 G5:1.5 A5:.5 B5:1 A5:1 G5:3 /:1`, chords: 'G Em C D G Bm C D Em C G D C D G G' },
  // Longtail Bay: sand between the toes and no plan at all
  bay: { bpm: 118, bar: 4, notes: `E5:.5 F#5:.5 A5:1 /:.5 C#6:.5 B5:1 A5:.5 F#5:.5 E5:1 F#5:2 /:.5 F#5:.5 A5:.5 B5:.5 A5:1 F#5:1 E5:3 /:1 E5:.5 F#5:.5 A5:1 /:.5 C#6:.5 E6:1 C#6:.5 B5:.5 A5:1 F#5:2 /:.5 B5:.5 B5:.5 C#6:.5 B5:1 F#5:1 E5:2 B4:1 /:1
    A5:1 B5:.5 A5:.5 F#5:1 A5:1 C#6:1 B5:.5 A5:.5 E5:2 F#5:.5 A5:.5 C#6:.5 A5:.5 F#5:1 A5:1 B5:3 /:1 D6:1 C#6:.5 B5:.5 A5:1 F#5:1 E5:.5 F#5:.5 B5:1 G#5:1 E5:1 A5:.5 C#6:.5 B5:.5 A5:.5 F#5:1 E5:1 A5:3 /:1`, chords: 'A F#m D E A F#m Bm E D A F#m E D E A A' },
  // Muay Thai Ring: the pipe that winds and winds, and gets faster when it gets good
  ring: { bpm: 164, bar: 4, notes: `E5:1 G5:.5 A5:.5 B5:.5 A5:.5 G5:1 B5:.5 A5:.5 G5:.5 E5:.5 G5:2 E5:1 G5:.5 A5:.5 B5:.5 D6:.5 B5:1 A5:3 /:1 E6:1 D6:.5 B5:.5 D6:.5 B5:.5 A5:1 G5:.5 A5:.5 B5:.5 A5:.5 E5:2 D5:.5 E5:.5 F#5:.5 A5:.5 F#5:1 D5:1 E5:3 /:1
    C6:.5 B5:.5 A5:.5 C6:.5 B5:.5 A5:.5 E5:1 A5:.5 B5:.5 C6:.5 A5:.5 E6:2 B5:.5 A5:.5 G5:.5 B5:.5 A5:.5 G5:.5 E5:1 F#5:.5 A5:.5 D6:1 A5:2 G5:.5 E5:.5 G5:.5 C6:.5 B5:1 G5:1 A5:.5 F#5:.5 A5:.5 D6:.5 A5:1 F#5:1 G5:.5 F#5:.5 E5:.5 D5:.5 B4:.5 D5:.5 B4:1 E5:3 /:1`, chords: 'Em Em Em D Em Em D Em Am Am Em D C D Em Em' },
  // Durian Orchard: tiptoe, tiptoe, look up, tiptoe
  durian: { bpm: 112, bar: 4, notes: `G5:.5 /:.5 G5:.5 /:.5 A5:.5 G5:.5 E5:1 C6:.5 /:.5 A5:.5 /:.5 F5:2 G5:.5 /:.5 E5:.5 /:.5 C5:.5 D5:.5 E5:1 D5:3 /:1 G5:.5 /:.5 G5:.5 /:.5 C6:.5 D6:.5 E6:1 D6:.5 /:.5 C6:.5 /:.5 A5:2 F5:.5 A5:.5 G5:.5 F5:.5 D5:1 A5:1 G5:3 /:1
    E6:1 C6:.5 A5:.5 E5:1 A5:1 G5:1 E5:.5 G5:.5 B5:2 C6:1 A5:.5 C6:.5 F5:1 A5:1 G5:1 E5:1 C5:2 A5:.5 /:.5 A5:.5 /:.5 C6:.5 A5:.5 F5:1 G5:.5 /:.5 G5:.5 /:.5 B5:.5 A5:.5 D5:1 E5:.5 G5:.5 A5:.5 G5:.5 E5:.5 D5:.5 E5:1 C5:3 /:1`, chords: 'C F C G C F Dm G Am Em F C F G C C' },
  // Court of the Giants: ranks of gongs in a circle, and two very big feet keeping time
  giants: { bpm: 108, bar: 4, notes: `C5:1 G5:1 E5:.5 G5:.5 A5:1 G5:2 E5:1 D5:1 F5:1 A5:1 C6:.5 A5:.5 G5:1 E5:3 /:1 A5:1 C6:1 A5:.5 G5:.5 E5:1 D5:1 E5:.5 G5:.5 A5:2 F5:.5 G5:.5 A5:1 D5:1 F5:1 G5:3 /:1
    E6:1 C6:.5 D6:.5 E6:1 G5:1 A5:1 C6:1 A5:2 D6:1 C6:.5 A5:.5 F5:1 A5:1 B5:1 D6:1 G5:2 C6:.5 D6:.5 C6:.5 A5:.5 G5:1 E5:1 A5:1 G5:.5 E5:.5 C5:1 A4:1 D5:1 F5:1 G5:1 D5:1 C5:3 /:1`, chords: 'C C F C Am Am F G C Am F G C Am G C' },
  // Lotus Library: drops from an oar, and someone turning pages
  library: { bpm: 80, bar: 4, cosy: true, notes: `F5:1 A5:.5 C6:.5 D6:2 C6:1 A5:.5 G5:.5 F5:2 G5:1 A5:.5 G5:.5 D5:1 F5:1 G5:3 /:1 A5:1 C6:.5 D6:.5 F6:2 D6:1 C6:.5 A5:.5 D5:1 A5:1 Bb5:1 A5:.5 G5:.5 F5:1 D5:1 C5:3 /:1
    F6:1.5 D6:.5 C6:1 A5:1 D6:1.5 C6:.5 A5:2 Bb5:1 D6:1 C6:.5 Bb5:.5 F5:1 G5:1 A5:1 C6:2 A5:1 F5:.5 A5:.5 C6:2 F5:1 G5:.5 A5:.5 D5:2 G5:1 A5:.5 G5:.5 E5:1 C5:1 F5:3 /:1`, chords: 'F F Gm C F Dm Bb C F Dm Bb C F Dm C F' },
  // Hill of Bells: every bell has one word, and the wind puts them in order
  bells: { bpm: 116, bar: 4, notes: `E6:.5 /:.5 B5:.5 /:.5 G5:1 B5:1 A5:.5 B5:.5 D6:1 B5:2 E6:.5 /:.5 D6:.5 /:.5 B5:1 A5:1 G5:.5 A5:.5 E5:1 G5:2 C6:.5 /:.5 B5:.5 /:.5 A5:1 E5:1 G5:.5 A5:.5 B5:1 D5:2 E5:1 G5:.5 A5:.5 C6:1 A5:1 B5:3 /:1
    G6:1 E6:.5 D6:.5 B5:1 D6:1 E6:1 D6:.5 B5:.5 G5:2 A5:1 C6:.5 A5:.5 E5:1 A5:1 D6:1 A5:.5 B5:.5 F#5:2 E6:.5 /:.5 E6:.5 /:.5 D6:.5 B5:.5 G5:1 C6:1 B5:.5 A5:.5 G5:1 E5:1 F#5:1 A5:1 D6:.5 A5:.5 F#5:1 E5:3 /:1`, chords: 'Em G Em C Am G Am Em G Em Am D Em C D Em' },
};
