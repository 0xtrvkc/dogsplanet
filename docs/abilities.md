# Abilities

Treats fill a ring. When it is full, the player starts the ability of the dog who runs, or the next bump starts it and doesn't count. Not choosing a side where the road splits is a bump too. Every ability lasts six seconds (`ABLE` in `src/pace.js`). It is the most personal part of a dog, and the part people laugh at.

## Find the idea

Start from a true story about the dog, then make it far too big. Choky is told "no walk" and swings his teddy. Garden cries when somebody tells her she is loved, so everything on the road tells her. Brown lifts a leg. Esper is a long dog, so he gets as long as the road. "Runs fast and glows" says nothing about anybody.

A good one passes four tests:

- You understand it within a second, with the sound off, on a phone.
- It shows the dog. He is the star, not the effect.
- You can see what it clears: one lane, three lanes or only what is close.
- It ends cleanly. The dog is back on the road, and nothing hits him in the first moment.

## The simplest ability

One line in `ABILITY` in `src/pace.js`, and words in `ONLY` in `words.js`:

```js
mochi: { speed: 1.3, ahead: 8, points: 80 },
```

- `speed`: how many times his usual speed
- `ahead`: how many metres in front of him things are cleared
- `points`: for each thing cleared

Without more code he runs fast with a rainbow behind him, and everything near his lane flies aside.

To try an idea quickly, borrow the ability of another dog. In `src/gluta.js`, before `const show = {`:

```js
SHOWS.mochi = SHOWS.beta; // rides Beta's wave
```

## One with its own scene

Put it in `SHOWS` in `src/gluta.js`. In spite of the file's name any dog can have one there. The first seven dogs came earlier, and theirs are spread over `src/main.js` (`reached` and `abilityStep`), so don't copy those. Murphy, Penny and Sunny have theirs in `src/friends.js`, with the same fields.

```js
mochi: { hit: (x, z, S, a) => z > -a,                       // all three lanes, a metres ahead
  make() {                                                    // once, while the dog is chosen in the menu
    const root = new THREE.Group();
    root.add(lump(b => b.sph(0xc8323a, [0, .6, -2.4], [.8, .6, 1], N0, { m: 'glaze', snow: 0 })));
    return { root };
  },
  begin(m) { m.t = 0; },                                      // every time it starts
  step(m, S, dt, k, on) {                                     // every frame; k goes 0 to 1 and back
    m.root.position.set(S.x, 0, 0); m.root.scale.setScalar(Math.max(.01, k));
  } },
```

It clears all three lanes with a red ball in front of him. It only shows the parts. The ten that are there are the working examples.

| Field | Meaning |
|---|---|
| `make()` | builds everything, returns `{ root }`. `own` is a second part, and `head` puts it on his head. `later` is a list of functions for slow work, done in pieces |
| `begin(m)`, `step(m, S, dt, k, on)` | when it starts, and every frame |
| `hit(x, z, S, a)` | is this thing reached? Ahead of him is negative z, `a` is `ahead` |
| `how` | `'aside'`: things step out of the way. Without it they fly off |
| `over` | he is above everything |
| `pull` | treats come to him |
| `mode`, `lift`, `high` | his pose, and how high he is |
| `move`, `yaw` | where he runs when he leaves his lane, and which way he looks |
| `face`, `round`, `bare`, `shut` | he turns to the camera, how far, without his hat, eyes closed |
| `big`, `tuck`, `reach`, `place` | how much larger he gets, how far his body disappears so that only head and neck are left, how long his neck gets, and where he is put. Gollum's head comes out of the end of a gas cylinder this way |
| `get face()`, `get mode()`, `get view` … | any field may be a getter, so it can change halfway: Murphy runs, and then sits in a kennel |
| `vy(m)` | how fast he goes up (9) or comes down (-9) in a jump of the ability's own, for his legs. With `place` and `mode` `'air'` that is Murphy jumping at his cloud |
| `view()` | how the camera comes along: up, back, how high it looks |
| `pals`, `bye(m)` | other dogs who take part. They are loaded and made ready together with him, and have fewer layers of hair for that time. `G.pal(id)` gives such a dog, or nothing without a connection, and `bye` sends them home |
| `follow`, `level` | the camera stays right behind him in every lane, or in the middle of the road |
| `glow()` | how much the whole world lights up |
| `plump(m)`, `munch(m)` | how much rounder the body gets while the head stays the same (0 to 1), and how far the mouth is open (Penny) |

`S` is the run: `S.x` and `S.y` where he is, `S.lane` −1, 0 or 1, `S.v` metres a second, `S.zoom` seconds left. A lane is 2.35 m.

Helpers in the same file: `crowd()` draws many copies of one shape at the price of one, `lump()` makes one solid shape, `burst()` throws small pieces.

Its sound is one line in `ability(id)` in `src/audio.js`.

## Rules that came from mistakes

- **It may not draw slower than running.** The dog's fur is many layers, so a face that fills the screen cost three times as much. Keep the camera back.
- **Make nothing during a run.** Everything is built in `make`, before the run starts. Large see-through surfaces on top of each other are the other thing that costs time.
- **Never cover the road ahead.** The player still has to see what comes after it ends.
- **It must not depend on snow.** Jasmine hides under snow. In a world without snow she needs something else to hide under, so let each world choose it. [worlds.md](worlds.md#abilities-dog-by-dog) lists what every ability takes from the theme.
- **It waits** while the dog flies or rides a sleigh. `ability()` in `main.js` does that already.

## Balance

Points even the dogs out: one who clears three lanes gets fewer for each thing than one who clears a single lane. Run the simulated players and change `points` until he scores within about 5% of the others. [difficulty.md](difficulty.md) has the numbers so far and how to measure.

## Check it

`npm run build && node test/abilities.mjs magic mochi` runs walls into him and says whether the ability holds. If yours clears more than his own lane, draws in treats or steers by itself, add a line to `PROMISE` in that file, so that nobody breaks it later without noticing.

In `/?bot`, in the console:

```js
await __choky.useDog('mochi');
look(0, 2); __choky.S.charge = 1; __choky.act('e');
for (let i = 0; i < 90; i++) __choky.advance(1 / 60); __choky.render();   // a second and a half in
```

Look at it in a light place (`look(8, 2)`, Toy Town) and a dark one (`look(1, 2)`, the forest), in the shape of a phone and of a computer, and at its last half second.
