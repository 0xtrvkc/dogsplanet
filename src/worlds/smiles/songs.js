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
};
