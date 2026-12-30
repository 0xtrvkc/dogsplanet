# How to add a dog

Everything learned while making the dogs look like themselves without making the game slower. Follow it in order; most of the likeness comes from steps 1 and 2.

**Never put photos of a dog, or of anybody, in this repository.** It is public. Photos are for looking at.

## The quick way

This makes a dog without a vest that looks right in the menu, the story and a run. It was tried from start to end with a made-up dog called Mochi. Sculpting everything yourself, from section 2 on, gives more control and takes more rounds.

**1. Shape him** in `tools/choky.mjs`. `stray()` from `tools/gluta.mjs` is one sitting street dog whose numbers you change:

```js
import gluta, { stray } from './gluta.mjs';
// … before "const GLUTA = gluta(":
L.mochi = () => { const W = 0xf1e8da, B = 0x5a3a28, b = lin(B); return stray({ skeleton, ears })({
  w: 1.05, legs: .95, head: 1.05, long: 0, fur: [.3, .45, .15, .7], tail: 'plume',
  col: { back: W, chest: W, thigh: W, leg: W, toe: W, neck: W, bib: W, skull: B, cheek: B, muzzle: W, chin: W, tails: [W, B, B] },
  ears: { at: [.144, 1.105, .5], hang: .2, back: 0x4a2e20, edge: B, f: .4 },
  // a thin white line down the forehead
  marks: c => c.rope('head', W, [[0, 1.19, .6, .016], [0, 1.1, .7, .018], [0, 1.02, .78, .03]], { paint: .014 }),
  // a brown patch on one side of the back
  coat: (k, p) => Math.hypot(p[0] - .15, p[1] - .7, p[2] + .2) < .16 ? b : k }); };
```

| Number | Meaning |
|---|---|
| `w`, `deep` | how wide the body is, how deep the chest |
| `legs`, `head` | length of the legs, size of the head; 1 is normal |
| `long` | how much longer the muzzle is than Choky's; below 0 is shorter |
| `fur` | hair length on body, neck, legs and tail |
| `tail` | `'sickle'` curls up, `'brush'`, `'plume'` is fluffy |
| `ears` | `at` the place, `lean`, `yaw`, `tall`, `wide`, `tip`; `fold` for a folded tip, `hang` for hanging ears; `back`, `edge`, `inside` colours |
| `beard`, `cheeks`, `belly`, `squint` | what the names say |
| `gone: 'L'` or `'R'` | one short front leg |
| `even` | less variation in the colour |
| `marks`, `coat` | markings painted on, and a function that recolours any point |

Then `node tools/choky.mjs mochi` writes `src/pack/mochi.bin`, in about 20 seconds.

**2. Put him in the game** in `src/choky.js`: import the file, add him to `BODIES`, and to `DOGS`.

```js
import mochiBin from './pack/mochi.bin';
// BODIES: { …, mochi: [mochiBin] }
mochi: { id: 'mochi', name: 'Mochi', photo: [.49, .3, 2.4], size: 1.3, col: V3(0, .83, .395), coln: V3(0, .86, .5).normalize(),
  collar: 0x2a7ab8, strap: 1, up: [-.02, .005, -.005], face: [0, 0, 0], at: [0, 0, 0], snout: 0x140e0e, nose: [.988, .9],
  eyes: { at: [.0855, 1.041, .69], r: [.0385, .036, .034], out: .42, tilt: .1, iris: .88, pupil: .48, lid: [.6, .6], brown: 0x4a2a16 },
  smile: 1.2, side: 0, rides: true, hang: 1, tail: [-.5, .66], whisk: 0xf2e8da, voice: 1.1, fine: 170, soft: .4 },
```

`rides: true` means that he comes back down at the end of a run. Only Choky flies away for good.

**3. Give him an ability** in `src/pace.js`: `mochi: { speed: 1.3, ahead: 8, points: 80 }`. Without any more code he runs very fast with a rainbow behind him and clears what is near his lane. [abilities.md](abilities.md) has the next step.

**4. Give him words** in `ONLY` in `src/worlds/christmas/words.js`. This is the least he needs; every line he doesn't have is borrowed from Choky, with his name filled in:

```js
mochi: { ABILITY: { name: 'Zoomies!', how: 'Mochi runs flat out and everything in front of him jumps aside.', talk: [['C', 'ZOOM!']] },
  ABOUT: 'Brown ears, white paws', HOWEND: 'and takes him for a ride.' },
```

**5. Take his pictures.** Add `['mochi', 1]` to the list `all` in `tools/story.mjs`, then:

```
npm run build && node tools/story.mjs --cast mochi && npm run build
node tools/dev/photos.mjs mochi mochi.png
```

Now compare with the photos (section 4), and change one thing at a time.

## Only your own dogs

For a game of your own, once your dogs work. This was tried too, with one dog left.

1. `src/choky.js`: take the others out of `DOGS`, out of `BODIES`, and remove their imports.
2. Delete `src/gluta/`, and the `sit-`, `look-` and `run-` pictures of the others in `src/story/`.
3. `src/index.html`: remove the button with `data-pack="gluta"`, but keep the element `#fan`. Change the title, the names and the description.
4. `src/tale.html`: remove the other dogs' `<b>`s in scenes 2, 3 and 5, give the rest new places (`--x` on a wide screen, `--x2` on a phone; 0 is the middle), and write the names again. The first scene stays.
5. The name of the game is also in the web app description in `build.mjs`. The home screen icons are in `src/logo/`: `node tools/icons.mjs` draws them from `tools/icon-scene.js`, where the planet has the colours of Choky and the moon those of Cony.
6. Some toy blocks spell CHOKY: search for it in `places.js` and `places2.js`. Lines in `words.js` that say Choky are fine, because the name is filled in.
7. Build, then look at the menu, the opening story, a run and an ending.

## 1. Look before you sculpt

Collect a front view, a side view, a three-quarter view and one where he stands. Write down numbers, not impressions. Measure everything in head widths (skull only, without cheek fluff):

| What to measure | Choky | Cony |
|---|---|---|
| Ear height above the skull | about ½, wide, rounded tip, leaning out | about ½, pointed, a little more upright |
| Ear width at the base | about 0.4 | about 0.4 |
| Distance between the eyes | about ½ | about ½ |
| Eye width | about 0.16, almond | about 0.2, round |
| Nose width | about 0.22 | about 0.18 |
| Muzzle | medium, a gentle step down from the forehead | tiny, a sharp step down |
| Widest part of the head | the cheek fluff | the skull, a round apple |
| Neck | hidden in a ruff wider than the head | nearly as wide as the head |

Then list his **markings**, with edges: where does one colour stop, and is the edge soft or sharp? For Choky: white eyebrows that stand upright, a thin blaze between them, a tan patch under each eye, white cheeks with red behind them. Those five marks are most of why he looks like Choky.

What went wrong the first time, so you can skip it:

- Ears were too tall and too narrow. People remember ears as bigger than they are. Measure them.
- Eyes stuck out like beads. Real eyes sit in dark lids, and you see almost only iris, very little white.
- Colours were too bright. The game's light makes everything warmer and stronger, so choose colours **darker and greyer** than in the photo, then compare in the game.
- A white dog glows in the sun. Keep white around `0xf3ebdf`, never `0xffffff`.
- A little dog is not a thin dog. Look at the chest and the neck.

Short-nosed dogs have shallower eye sockets and eyes that face more to the front; long-nosed dogs have deeper ones that face more to the side ([Ichikawa and others, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10812588/)). In `eyes`, that is `out`: small for a pug, larger for a greyhound.

## 2. Sculpt him in `tools/choky.mjs`

A dog is a function in `L`, made of soft shapes that melt together. Copy `L.cony` or `L.choky`, whichever is closer.

- `c.egg(bone, colour, [x, y, z], [rx, ry, rz], options)`: a ball, stretched
- `c.rope(bone, colour, [[x, y, z, r], …], options)`: a tapering tube, for legs, tails and muzzles
- `ears(c, { at, lean, yaw, tall, wide, tip, … })`: a pair of hollow, pointed ears. Hanging ears need their own ropes
- `c.dent([x, y, z], [rx, ry, rz])`: presses a hollow

He faces +z, y is up, and the ground is y = 0. A bone name ending in `*` with `two: 1` makes the left and the right one.

| Option | Meaning |
|---|---|
| `k` | how softly it melts into the rest. Large for muscles, small for toes |
| `f` | how long the hair is there, 0 to 1 |
| `paint` | only colours what is already there; the number is how soft the edge is |
| `comb` | which way the hair lies: a direction, or a function of the point and the skin's direction |

**The comb matters as much as the shape.** Hair runs back from the nose over the head, down the chest, down the legs, up the ears and out along the tail. `FACE`, `DOWN`, `PAW` and `PLUME` do that. Ropes comb themselves from their first point to their last.

**Keep 7600 triangles.** `c.care = { head: 5, … }` moves triangles from the body, which the vest hides, to the face. `c.tone` keeps points where the colour changes, so markings stay sharp. Both cost nothing in the game.

**Keep the skeleton's bone names.** Every pose, jump and trick uses them. Bones may move a little, as `slimBones` does, but they must stay inside the body.

The vest is cut from the same body: copy `L.conyvest` and use your new body in it.

```
node tools/choky.mjs rex rexvest     # writes src/pack/rex.bin and rexvest.bin, about 20 seconds
```

## 3. Tell the game about him in `src/choky.js`

Import the two files, unpack them beside the others, and add him to `DOGS`. The comment above `DOGS` says what each entry means. The ones to get right:

- `eyes`: `at` and `r` (place and size), `out` (how far they turn outwards), `iris` and `pupil` (how much of the ball they fill), `lid` (how far open, above and below), `brown` (the colour)
- `nose`, `up`, `face`: so the red nose, the hats and the biscuit fit
- `fine`: how thin the hair is. `soft`: how much its colour varies; less for white dogs
- `col`, `coln`: where the collar goes round his neck

`makeDog` gives every dog Choky's nose, tongue and teeth, or Cony's if he has `short`. These entries are optional and cover what the first two dogs didn't need:

- no `vest`: he wears only a collar. A vest can be any cloth cut from his own shape: Tco's bandana is `L.tcoscarf`, with its picture in `vestCloth`. `loose` keeps the collar outside thick hair
- `short`, `snout`, `whisk`: a short nose, its colour and the colour of the whiskers (Brown)
- `at`, `noseSize`: how far the nose, tongue and teeth move when the head sits elsewhere (Esper)
- `strap`: a flat collar with a steel ring and a loose end instead of a bell (Jinny)
- `cloth: ['#e02a7c', 'plain']`: a vest in one colour, without animals on it (Penny)
- `hang`: ears that hang, so they swing the other way
- `thick`, `mid`, `tail`, `pose`: for a long, low body. He needs his own skeleton in `tools/choky.mjs`, and `pose` corrects the few poses where short legs would float or sink

Then give him words: his own lines go in `ONLY` in `src/worlds/christmas/words.js`. The menu shows every dog in `DOGS`: the chosen one runs on the planet, and all of them have a round picture in a row that scrolls when it is longer than the screen. Nothing needs changing there for a new dog, and more dogs don't make the menu slower: the row is made of the sitting pictures from the opening story, and only the chosen dog is drawn. Give him `photo` in `DOGS`: where his face is in `src/story/sit-….webp`, and how much to enlarge it.

Then give him his own ability, the thing he does when the treat ring is full. Take it from a habit he really has.

- `ABILITY` in `src/pace.js`: how fast, how far ahead things are cleared, and the points for each. All abilities last six seconds (`ABLE`).
- `ABILITY` in his part of `ONLY` in `words.js`: `name`, `how` (one or two sentences for How to play) and `talk`.
- `reached` and `abilityStep` in `src/main.js`: what it clears and how it moves. `ability` in `src/audio.js`: how it starts.
- It must not draw slower than running does. A dog's face over the whole screen took three times as long, because of the layers of hair.
- Then run the simulated players with every dog and change the points until he scores like the others ([difficulty.md](difficulty.md)).

Then give him his place in the story and the endings:

- `tools/story.mjs`: add him to the list of dogs and run `node tools/story.mjs --cast`. It takes his sitting, looking and running pictures.
- `src/tale.html`: one more `<b>` in scenes 2, 3 and 5, and his name in the words.
- `ONLY` in `words.js`: his own `ENDS`. `node tools/dev/ends.mjs out.png <id> phone` shows all ten with him in them.

### Murphy, Penny and Sunny

Three short-haired chihuahuas, sculpted in `tools/friends.mjs` from one `chihuahua()` with other numbers, colours and marks for each. It is the quickest start for another dog of that kind. Their words for Christmas are in `src/worlds/christmas/friends.js`, their abilities in `src/friends.js`.

Their owner hasn't said `he` or `she` for any of them, so no line does. Sunny can pass for a mouse, and that mouse is our own: it must not look like one from a cartoon.

### The Gluta Story section

Players see it as **Fanmade Gluta Story**. A note opens the first time somebody goes there (`#fanNote` in `src/index.html`), and *Read more* opens it again. The address in it is the owner's: put your own there or take the section out if you publish your own game.

`PACKS` in `src/choky.js` lists the sections of the picker and who is in each. A dog with `pack: 'gluta'` is in the second one. These dogs are lighter than the first seven:

- `stray()` in `tools/gluta.mjs` sculpts them all from one street dog, with other numbers for each. `node tools/choky.mjs gluta` writes `src/gluta/gluta.bin`.
- They wear a flat collar and no vest, and they are not in the opening story, so they only need `src/gluta/sit-….webp`: `node tools/story.mjs --cast gluta`.
- Their words are in `src/worlds/christmas/gluta.js` and their abilities in `src/gluta.js`. What an ability needs is made the first time that dog is chosen, never during a run.

They are real dogs with real people. Some have died, some are ill. Say `he` or `she` only where Gluta Story does, never joke about Sanim's epilepsy, and let Garden's short leg be just a leg.

## 4. Hold him next to his photos

```
npm run build
node tools/dev/photos.mjs rex rex.png     # eight portraits: front, three-quarter, side, from below, standing, sitting, running
```

It needs Playwright and a Chromium: `npm install --no-save playwright && npx playwright install chromium`. Compare the same angle with the same angle, change one thing, and repeat. Three or four rounds are normal. Then look at every jump and duck with `pose(0, 'u', .3, 2.4, 3.4, { style: 0 })` (`'d'` for ducks, styles 0 to 4), and at the hat, flower, antlers, biscuit and scarf.

## How the fur works, and why it is cheap

The skin is drawn once and then again as thin layers further and further out, 7 on a phone and 14 on a computer. Each layer keeps only the dots where a hair is still that long. This is the shell method from [Lengyel and others, 2001](https://hhoppe.com/fur.pdf), who used 16 layers and switched to 8 and 4 further away. A [2015 poster](https://history.siggraph.org/wp-content/uploads/2022/10/2015-Poster-34-Jiao_Dynamic-Fur-on-Mobile-using-Textured-Offset-Surfaces.pdf) ran 16 layers on animals of 6,000 to 10,000 triangles at 67 to 98 frames a second on an iPhone 5, by moving the layers outwards in the vertex shader from one shared mesh. The game does the same with instancing.

What made the difference here:

- **Combed noise.** Each dot looks up a small block of noise 3 times (phone) or 4 times (computer) along `comb` and averages it. That smears the dots into strands. Without it, fur looks like scales or knitting.
- **A noise block instead of arithmetic.** One 32×32×32 texture, 64 KB, shared by all dogs, replaced noise worked out from scratch for every dot of every layer.
- **Stop early.** Dots that no hair can reach are dropped before the strands are looked up.
- **Fewer layers.** Combed strands look full with fewer layers, so the phone went from 9 to 7 and the computer from 16 to 14. With 9 and 16, the new fur was 6 to 24% slower to draw than the old one.
- **Layers lean more the further out they are**, so long hair lies down instead of standing up like a brush.
- **Nothing under the vest.** Hair length is 0 there, so those dots are dropped at once.
- **Far away the strands fade to an even colour**, so they don't flicker.

The eyes are one ball each. White, iris, pupil, lids, the shadow of the upper lid and the bright spot are painted by `eyeMat`. Balls inside balls cut through each other and look broken up close. Two things make eyes look alive: a bright spot that is always there, and an iris that is lighter at the bottom.

## Keeping it fast

Limits for each dog:

- 7600 triangles for the body, about 3000 for the vest
- 7 layers on a phone, 14 on a computer. More layers cost more than anything else, because every layer is drawn over the last
- no pictures of his own except the vest cloth
- about 170 KB for the body file

Measure before and after. The graphics card changes its own speed from minute to minute, so testing one build and then the other gives false results. Keep a copy of the old `DogsPlanet.html` and let the two take turns:

```
node tools/dev/race.mjs old.html DogsPlanet.html
```

Measured on a desktop computer with an RTX 3060, not on a real iPhone. The number is the time to draw the dog, in milliseconds, middle of 7 rounds:

| | Phone view, before | Phone view, now | Computer, before | Computer, now |
|---|---|---|---|---|
| Choky, running, from behind | 1.27 | 1.31 | 0.66 | 0.60 |
| Cony, running, from behind | 1.06 | 1.02 | 0.53 | 0.52 |
| Choky, close up | 2.07 | 2.01 | 1.42 | 1.53 |
| Cony, close up | 2.31 | 2.14 | 1.38 | 1.28 |

Brown and Esper cost no more than Choky from behind (0.47 and 0.46 against 0.53) and close up (1.03 and 0.52 against 1.02), on the computer.

Differences this small are within what varies from round to round.

The game was also ready in the same 8 seconds, with the processor slowed down four times.

**Only the chosen dog is made at the start.** The two beside him in the row are made while the menu is open, in small steps between frames (`call` in `src/main.js`), and dogs further away are thrown out again (`near`). So the number of dogs changes neither the start nor the memory. During a run nothing is made at all. On the website the bodies of the Gluta Story dogs are files of their own in `public/dogs`, fetched as each dog is needed. In `DogsPlanet.html` they are inside, because it has to work offline.
