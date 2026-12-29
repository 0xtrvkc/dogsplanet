// The songs of Lullwood, all written for this game. Most of them are lullabies that forgot to stop: they rock, but they keep walking. Letter, octave, then how many beats; "/" is a silence. "|" only shows where a bar ends. chords: one per bar.
const bars = s => s.replace(/\|/g, ' ');
const song = (bpm, chords, notes, o = {}) => ({ bpm, bar: 4, ...o, notes: bars(notes), chords });
export const SONGS = {
  // the menu: the forest breathes in, the forest breathes out
  lull: song(88, 'F C Dm Am Bb F Gm C F C Dm Bb F C F F', `A4:1.5 C5:.5 F5:2 | E5:1.5 D5:.5 C5:2 | D5:1 F5:1 A5:1 F5:1 | E5:3 /:1 | D5:1.5 F5:.5 Bb5:2 | A5:1 G5:.5 F5:.5 C5:2 | D5:1 G5:1 F5:1 D5:1 | E5:3 /:1 |
    F5:1.5 A5:.5 C6:2 | Bb5:.5 A5:.5 G5:1 E5:2 | F5:1 A5:1 D6:1 C6:1 | Bb5:2 A5:1 G5:1 | A5:1.5 F5:.5 C5:2 | D5:1 E5:1 G5:1 E5:1 | F5:2 C5:1 A4:1 | F5:3 /:1`, { cosy: true }),
  // Wisteria Rain: drops that take the stairs
  wisteria: song(102, 'Em C G D Em Am B Em C G Am Em C D B Em', `B5:1 G5:.5 E5:.5 F#5:1 G5:1 | E5:1.5 D5:.5 C5:2 | B4:1 D5:.5 G5:.5 B5:1 A5:1 | F#5:3 /:1 | G5:.5 A5:.5 B5:1 E6:1 B5:1 | C6:1 A5:.5 G5:.5 A5:2 | F#5:1 D#5:.5 F#5:.5 B5:1 A5:1 | G5:3 /:1 |
    E6:1.5 D6:.5 C6:1 G5:1 | B5:1 A5:.5 G5:.5 D5:2 | E5:1 A5:1 C6:1 B5:.5 A5:.5 | B5:2 G5:1 E5:1 | C6:1 B5:.5 A5:.5 G5:1 E5:1 | F#5:1 A5:1 D6:1 A5:1 | B5:1.5 A5:.5 F#5:1 D#5:1 | E5:3 /:1`, { cosy: true }),
  // Whale Weather: long breaths, and something very large humming along
  whales: song(92, 'D A Bm F#m G D Em A D A G D G A D D', `F#5:2 A5:1 D6:1 | C#6:2 A5:1 E5:1 | F#5:1.5 D5:.5 B4:1 D5:1 | C#5:3 /:1 | B4:1 D5:1 G5:2 | F#5:1 E5:.5 D5:.5 A5:2 | G5:1 B5:1 E5:1 G5:1 | A5:3 /:1 |
    D6:2 F#6:1 D6:1 | E6:1 C#6:1 A5:2 | B5:1.5 A5:.5 G5:1 D5:1 | F#5:3 /:1 | G5:1 A5:1 B5:1 D6:1 | C#6:1.5 B5:.5 A5:1 E5:1 | F#5:1 G5:.5 F#5:.5 E5:1 C#5:1 | D5:3 /:1`),
  // Where the Flowers Are Tall: a beetle with somewhere to be
  tall: song(132, 'G C G D G Em Am D C G Am Em C D G G', `D5:.5 G5:.5 B5:.5 G5:.5 A5:.5 B5:.5 G5:1 | E5:.5 G5:.5 C6:1 B5:.5 A5:.5 G5:1 | B5:.5 B5:.5 D6:1 B5:.5 G5:.5 D5:1 | A5:2 F#5:1 /:1 | G5:.5 A5:.5 B5:.5 D6:.5 E6:1 D6:1 | B5:.5 G5:.5 E5:1 G5:.5 A5:.5 B5:1 | C6:.5 B5:.5 A5:1 E5:1 A5:1 | F#5:1 E5:1 D5:1 /:1 |
    E6:1 C6:.5 E6:.5 G6:1 E6:1 | D6:.5 B5:.5 G5:1 B5:1 D6:1 | C6:.5 D6:.5 C6:.5 A5:.5 E5:1 A5:1 | B5:2 G5:1 /:1 | C6:.5 C6:.5 B5:.5 A5:.5 G5:1 E5:1 | F#5:.5 G5:.5 A5:.5 C6:.5 B5:1 A5:1 | G5:.5 B5:.5 D6:1 B5:1 A5:1 | G5:3 /:1`),
  // The Bowing Pines: a very polite dance, three steps and a bow
  crooked: song(112, 'D G D A Bm G Em A D G F#m Bm G D A D', `F#5:1 A5:.5 F#5:.5 D5:1 F#5:1 | G5:1.5 F#5:.5 E5:1 D5:1 | F#5:.5 G5:.5 A5:1 D6:1 A5:1 | E5:3 /:1 | D5:.5 F#5:.5 B5:1 A5:1 F#5:1 | G5:1 B5:1 D6:1 B5:1 | G5:.5 F#5:.5 E5:1 G5:1 B5:1 | A5:2 C#5:1 /:1 |
    D6:1 A5:.5 B5:.5 A5:1 F#5:1 | B5:1.5 A5:.5 G5:1 D5:1 | A5:1 C#6:1 A5:1 F#5:1 | B5:2 F#5:1 /:1 | G5:.5 A5:.5 B5:1 G5:1 E5:1 | F#5:1 D5:.5 E5:.5 F#5:1 A5:1 | E5:1 G5:.5 F#5:.5 E5:1 C#5:1 | D5:3 /:1`),
  // The Lake Above: notes that sink upwards
  drowned: song(90, 'Eb Bb Cm Gm Ab Eb Fm Bb Eb Gm Ab Eb Fm Cm Bb Eb', `G5:2 Bb5:1 Eb6:1 | D6:1.5 C6:.5 Bb5:2 | Eb5:1 G5:1 C6:1 Bb5:1 | G5:3 /:1 | C6:1 Bb5:.5 Ab5:.5 Eb5:2 | G5:1 Bb5:1 G5:1 Eb5:1 | F5:1.5 G5:.5 Ab5:1 C6:1 | Bb5:3 /:1 |
    Eb6:2 D6:1 Bb5:1 | D6:1 Bb5:.5 A5:.5 G5:2 | C6:1.5 Eb6:.5 C6:1 Ab5:1 | Bb5:2 G5:1 /:1 | Ab5:1 G5:.5 F5:.5 C5:2 | Eb5:1 G5:1 C6:1 G5:1 | F5:1 Ab5:1 D5:1 F5:1 | Eb5:3 /:1`, { cosy: true }),
  // Umbrella Grove: a slow walk from one patch of shade to the next
  umbrella: song(108, 'Am G F C Dm Am E Am C G Dm Am F C E Am', `E5:1 A5:.5 B5:.5 C6:1 A5:1 | B5:1 G5:.5 A5:.5 G5:1 D5:1 | F5:.5 G5:.5 A5:1 C6:1 A5:1 | G5:3 /:1 | F5:1 A5:.5 F5:.5 D5:1 F5:1 | E5:1 C5:.5 E5:.5 A5:2 | G#5:1 B5:1 E6:1 D6:1 | C6:2 A5:1 /:1 |
    E6:1.5 D6:.5 C6:1 G5:1 | D6:1 B5:.5 C6:.5 D6:1 B5:1 | A5:1 F5:.5 G5:.5 A5:1 D6:1 | C6:2 E5:1 /:1 | C6:.5 A5:.5 F5:1 A5:1 C6:1 | G5:1 E5:.5 G5:.5 C6:1 G5:1 | B5:1 G#5:1 E5:1 G#5:1 | A5:3 /:1`),
  // Butterfly Autumn: up a little, down a little, never twice the same way
  monarch: song(126, 'F Bb F C Dm Bb Gm C F Am Bb F Gm Dm C F', `C5:.5 F5:.5 A5:.5 C6:.5 A5:1 F5:1 | D6:.5 C6:.5 Bb5:.5 A5:.5 Bb5:1 F5:1 | A5:.5 Bb5:.5 C6:1 A5:.5 G5:.5 F5:1 | G5:2 E5:1 /:1 | F5:.5 A5:.5 D6:1 A5:.5 F5:.5 D5:1 | Bb5:.5 C6:.5 D6:1 F6:1 D6:1 | Bb5:.5 A5:.5 G5:1 Bb5:1 D6:1 | C6:2 G5:1 /:1 |
    F6:1 C6:.5 A5:.5 C6:1 A5:1 | E6:.5 D6:.5 C6:1 A5:1 E5:1 | D6:.5 Bb5:.5 F5:.5 Bb5:.5 D6:1 C6:1 | A5:2 C6:1 /:1 | Bb5:.5 A5:.5 G5:1 D5:.5 G5:.5 Bb5:1 | A5:.5 F5:.5 D5:1 F5:1 A5:1 | G5:.5 A5:.5 Bb5:.5 G5:.5 E5:1 G5:1 | F5:3 /:1`),
  // Moth Moon: hardly louder than wings
  moths: song(86, 'Bm F#m G D Em Bm C#m F# Bm A G D Em G F# Bm', `B5:2 F#5:1 D5:1 | C#5:1 F#5:1 A5:2 | G5:1.5 F#5:.5 D5:1 G5:1 | F#5:3 /:1 | E5:1 G5:1 B5:1 G5:1 | F#5:2 D5:1 B4:1 | C#5:1 E5:1 G#5:1 E5:1 | F#5:3 /:1 |
    D6:2 C#6:1 B5:1 | A5:1 C#6:1 E6:2 | D6:1 B5:.5 A5:.5 G5:2 | A5:1 F#5:1 D5:1 /:1 | G5:1 B5:1 E5:1 G5:1 | B5:1 A5:.5 G5:.5 D5:2 | C#5:1 E5:1 A#5:1 F#5:1 | B5:3 /:1`, { cosy: true }),
  // Painted Bark: dip, dab, drip, and a long line down
  painted: song(134, 'C Am F G C Em Dm G Am F C G F Em G C', `G5:.5 /:.5 E5:.5 G5:.5 C6:1 G5:1 | A5:.5 /:.5 E5:.5 A5:.5 C6:1 A5:1 | F5:.5 A5:.5 C6:.5 A5:.5 F5:1 A5:1 | G5:2 D5:1 /:1 | E5:.5 /:.5 G5:.5 C6:.5 E6:1 C6:1 | B5:.5 /:.5 G5:.5 B5:.5 E6:1 B5:1 | A5:.5 F5:.5 D5:.5 F5:.5 A5:1 D6:1 | B5:2 G5:1 /:1 |
    C6:1 B5:.5 A5:.5 E5:1 A5:1 | C6:1 A5:.5 G5:.5 F5:1 C6:1 | G5:.5 A5:.5 G5:.5 E5:.5 C5:1 E5:1 | D5:2 G5:1 /:1 | A5:.5 C6:.5 F6:1 C6:.5 A5:.5 F5:1 | G5:.5 B5:.5 E6:1 B5:.5 G5:.5 E5:1 | F5:.5 D5:.5 B4:.5 D5:.5 G5:1 F5:1 | C5:3 /:1`),
  // Noon at Midnight: the same tune, once awake and once asleep
  twolight: song(100, 'A E F#m D A Bm E A Am F C G Dm Am E A', `C#6:1 A5:.5 B5:.5 C#6:1 E6:1 | B5:1.5 A5:.5 G#5:2 | A5:1 C#6:1 F#5:1 A5:1 | F#5:3 /:1 | E5:1 A5:.5 C#6:.5 E6:1 C#6:1 | D6:1 B5:.5 A5:.5 F#5:2 | G#5:1 B5:1 E5:1 G#5:1 | A5:3 /:1 |
    C6:1 A5:.5 B5:.5 C6:1 E6:1 | C6:1.5 A5:.5 F5:2 | G5:1 C6:1 E5:1 G5:1 | D5:3 /:1 | F5:1 A5:.5 D6:.5 F6:1 D6:1 | E6:1 C6:.5 B5:.5 A5:2 | G#5:1 B5:1 E6:1 D6:1 | C#6:3 /:1`),
  // The Antler Wood: slow breath, and a bird that lives up there
  antler: song(88, 'G Em C D G Bm C G Am Em C G Am C D G', `B5:1.5 A5:.5 G5:1 D5:1 | E5:1 G5:1 B5:2 | C6:1 B5:.5 A5:.5 G5:1 E5:1 | F#5:3 /:1 | D6:1 B5:.5 G5:.5 B5:2 | F#5:1 B5:1 D6:1 B5:1 | C6:1.5 B5:.5 A5:1 G5:1 | B5:3 /:1 |
    C6:1 E6:.5 C6:.5 A5:2 | B5:1 G5:.5 E5:.5 G5:2 | E5:1 G5:1 C6:1 E6:1 | D6:3 /:1 | C6:1 B5:.5 A5:.5 E5:1 A5:1 | G5:1 E5:1 C5:1 E5:1 | F#5:1 A5:1 D5:1 F#5:1 | G5:3 /:1`, { cosy: true }),
  // Foxfire Hollow: small lights that answer each other
  foxfire: song(104, 'Cm Ab Eb Bb Cm Fm G Cm Eb Bb Ab Cm Fm Cm G Cm', `C5:.5 Eb5:.5 G5:.5 C6:.5 /:1 G5:1 | Ab5:.5 C6:.5 Eb6:.5 C6:.5 /:1 Ab5:1 | G5:.5 Bb5:.5 Eb6:1 D6:.5 Bb5:.5 G5:1 | F5:2 D5:1 /:1 | Eb5:.5 G5:.5 C6:.5 Eb6:.5 /:1 C6:1 | Ab5:.5 G5:.5 F5:1 Ab5:1 C6:1 | B5:1 G5:1 D5:1 F5:1 | Eb5:2 C5:1 /:1 |
    Eb6:1 Bb5:.5 G5:.5 Bb5:2 | D6:1 Bb5:.5 F5:.5 Bb5:2 | C6:.5 Bb5:.5 Ab5:1 Eb5:1 Ab5:1 | G5:2 Eb5:1 /:1 | F5:.5 Ab5:.5 C6:.5 F6:.5 /:1 C6:1 | Eb6:.5 D6:.5 C6:1 G5:1 Eb5:1 | D5:1 G5:1 B5:1 G5:1 | C6:3 /:1`),
  // Doors Without Houses: knock, knock, and in a different key you are
  doors: song(120, 'F F Bb C D D G A Bb F Gm C Dm Bb C F', `F5:.5 F5:.5 /:.5 A5:.5 C6:1 A5:1 | F5:.5 F5:.5 /:.5 G5:.5 A5:2 | Bb5:.5 Bb5:.5 /:.5 D6:.5 F6:1 D6:1 | C6:2 G5:1 /:1 | F#5:.5 F#5:.5 /:.5 A5:.5 D6:1 A5:1 | F#5:.5 F#5:.5 /:.5 G5:.5 A5:2 | B5:.5 B5:.5 /:.5 D6:.5 G6:1 D6:1 | C#6:2 A5:1 /:1 |
    D6:1 Bb5:.5 C6:.5 D6:1 F6:1 | C6:1 A5:.5 Bb5:.5 C6:1 F5:1 | Bb5:.5 A5:.5 G5:1 D5:1 G5:1 | E5:2 G5:1 /:1 | A5:.5 A5:.5 /:.5 F5:.5 D5:1 F5:1 | Bb5:.5 Bb5:.5 /:.5 F5:.5 D5:1 F5:1 | E5:.5 G5:.5 Bb5:.5 G5:.5 E5:1 C5:1 | F5:3 /:1`),
  // The Orchid Court: ladies with fans, who gossip in time
  orchids: song(128, 'Gm D Gm F Bb F Cm D Gm Eb Bb F Cm Gm D Gm', `G5:.5 A5:.5 Bb5:.5 A5:.5 G5:1 D5:1 | F#5:.5 G5:.5 A5:.5 C6:.5 A5:1 F#5:1 | Bb5:.5 C6:.5 D6:.5 C6:.5 Bb5:1 G5:1 | A5:2 F5:1 /:1 | D6:.5 Bb5:.5 F5:.5 Bb5:.5 D6:1 F6:1 | C6:.5 A5:.5 F5:.5 A5:.5 C6:1 A5:1 | Eb6:.5 D6:.5 C6:.5 Bb5:.5 G5:1 C6:1 | A5:2 F#5:1 /:1 |
    D6:.5 D6:.5 Bb5:1 G5:1 Bb5:1 | Eb6:.5 Eb6:.5 Bb5:1 G5:1 Bb5:1 | D6:.5 C6:.5 Bb5:.5 F5:.5 D5:1 F5:1 | C6:2 A5:1 /:1 | G5:.5 Eb5:.5 C5:1 Eb5:.5 G5:.5 C6:1 | Bb5:.5 G5:.5 D5:1 G5:.5 Bb5:.5 D6:1 | C6:.5 A5:.5 F#5:1 D5:1 A5:1 | G5:3 /:1`),
  // The Wish Meadow: blow, and wait where it goes
  dandelion: song(94, 'C G Am F C Em F G C E Am F Dm C G C', `E5:.5 G5:.5 C6:3 | D6:1 B5:1 G5:2 | C6:1 A5:.5 B5:.5 C6:2 | A5:3 /:1 | G5:.5 C6:.5 E6:3 | B5:1 G5:1 E5:2 | F5:1 A5:1 C6:1 A5:1 | G5:3 /:1 |
    E6:1.5 D6:.5 C6:1 G5:1 | B5:1 G#5:.5 B5:.5 E6:2 | C6:1 E6:1 A5:1 C6:1 | F5:3 /:1 | D5:.5 F5:.5 A5:1 D6:1 C6:1 | G5:1 E5:.5 G5:.5 C6:2 | B5:1 D6:1 G5:1 F5:1 | E5:3 /:1`, { cosy: true }),
  // The Sleeping Hills: the oldest lullaby there is, sung by the ones who sleep
  sleeper: song(84, 'Db Ab Bbm Gb Db Ebm Ab Db Gb Db Bbm Fm Gb Db Ab Db', `F5:2 Ab5:1 Db6:1 | C6:1.5 Bb5:.5 Ab5:2 | F5:1 Bb5:1 Db6:1 Bb5:1 | Bb5:2 Gb5:1 /:1 | Ab5:1 F5:.5 Ab5:.5 Db6:2 | Bb5:1 Gb5:1 Eb5:1 Gb5:1 | Ab5:1.5 Gb5:.5 Eb5:1 C5:1 | Db5:3 /:1 |
    Db6:1 Bb5:1 Gb5:1 Bb5:1 | Ab5:2 F5:1 Ab5:1 | Db6:1.5 C6:.5 Bb5:1 F5:1 | Ab5:3 /:1 | Bb5:1 Db6:1 Gb6:1 Db6:1 | F6:1 Db6:1 Ab5:2 | C6:1 Bb5:.5 Ab5:.5 Gb5:1 Eb5:1 | Db5:3 /:1`, { cosy: true }),
};
