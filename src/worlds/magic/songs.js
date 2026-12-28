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
  // Whisperwood: the trees hum it when they think nobody is listening
  whisper: { bpm: 100, bar: 4, notes: `A4:1 C5:1 E5:2 D5:1.5 C5:.5 D5:1 G5:1 E5:3 /:1 D5:1 B4:1 G4:2 A4:1 C5:.5 D5:.5 F#5:2 E5:1 D5:1 C5:1 A4:1 B4:1 D5:1 G5:1.5 F#5:.5 E5:4
    A5:2 G5:1 E5:1 F#5:1 A5:1 D5:2 C5:1 E5:1 G5:1 E5:1 B4:3 /:1 C5:1 D5:1 E5:1 G5:1 F#5:1.5 E5:.5 D5:2 C5:1 B4:1 G4:1 B4:1 A4:4`, chords: 'Am G Am G D Am G Em Am D C Em C D G Am' },
};
