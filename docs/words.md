# Words, story, endings and sound

Christmas is the first of many themes. A new one needs its own version of all of this: [worlds.md](worlds.md#a-new-theme-changes-everything).

## Lines

Everything anybody says is in `words.js` in the folder of the world, such as `src/worlds/christmas/words.js`. The top of the file is what Choky says. `ONLY` holds what belongs to one other dog; a list there takes the place of the one with the same name above, and every list that is missing is borrowed from Choky with the name filled in.

| List | When |
|---|---|
| `INTRO` | on the menu |
| `OPENING`, `GULP` | the penguins find out, and he eats the biscuit |
| `IDLE`, `LOOKTALK` | now and then, and when he looks round at you |
| `PLACETALK`, `SIGHT` | in a place, and at the first sight of an obstacle |
| `POWERTALK`, `EVENTS` | a present, and weather or Santa |
| `HURTTALK`, `NEARTALK`, `BARKTALK` | a bump, a near miss, a bark |
| `COUNTS` | at 50, 100, 200 treats and so on |
| `ENDS`, `FLIGHTS`, `CLOSERS` | endings and what the result says |
| `ABILITY`, `ABOUT`, `HOWEND` | his ability, the line under his name, and the end of "How to play" |

A line is `['C', 'My legs are small. My heart is big.']`. `C` is the dog, `S` the star, `H` Santa, `P` the penguins.

How they are written:

- Short: read in one glance while running. Two tiny sentences are better than one long one.
- Every dog has one way of being funny. Choky loves everybody. Cony is tiny and certain of being the biggest dog here. Write down that one sentence about a new dog before the first line.
- The star is calm and warm. The jokes belong to the dogs.
- Kind, always. A bump is "Oopsie!", never a failure, and every ending is a happy one.
- Use a curly apostrophe (`’`) inside lines, so it doesn't end the text.
- The letters in the game (Grandstander) have no Thai. For Thai lines a Thai font has to be added in `src/style.css`, and it makes the file bigger.

## The opening story

`src/tale.html` is five moving pictures: a planet, the village, a biscuit, the penguins, and the run. The dogs are pictures, taken from the game by `tools/story.mjs`: `sit`, `look` and `run` for each. `--x` is the place on a wide screen and `--x2` on a phone, 0 is the middle, `--h` the height.

After changing how a dog looks, take his pictures again, because the menu uses them too:

```
npm run build && node tools/story.mjs --cast mochi && npm run build
```

### A story for another world

Each world can have its own, and a page holds only the pictures of its own world:

1. Write `src/worlds/<id>/tale.html` with the same classes as `src/tale.html`. The script that plays both is `src/tale.js`.
2. Name it in the world's `page.js`: `tale`, and a `taleKey` that no other story has.
3. Add the world to `STORY` in `tools/story.mjs`: the things that are cut out and the places behind them.
4. `npm run build && WORLD=<id> node tools/story.mjs && npm run build`. The pictures land in `src/worlds/<id>/story/`. `--places` and `--things` take only a part of them again.

## The ten endings

Balloons, golden sleigh, penguin taxi, the star, a reindeer, a giant snowball, his house, a biscuit party, a big present, a cloud. They are functions of time in `src/ends.js`, and they only use things that are already loaded. All ten turn up before any comes twice.

`node tools/dev/ends.mjs out.png mochi phone` shows all ten on one picture.

## Music and sounds

There are no sound files. `src/tunes.js` and `songs.js` of each world write melodies as notes: `E5:1.5` is the note E in the fifth octave for one and a half beats, `/` is a rest, and `chords` has one for each bar. `src/audio.js` plays them as a music box and makes every bark, step and splash.

- Only use melodies nobody owns. The carols here are old enough; most songs you know are not.
- `voice` in `DOGS` is how high a dog barks: above 1 for a small dog, below 1 for a big one.
- Never record or copy the sound of somebody else's video.
