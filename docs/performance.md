# Performance: rule number one

**The game must run smoothly on a phone, with one theme or with fifty. When a picture and the speed want different things, the speed wins.** An iPhone 15 should hold 60 frames a second with a sharp picture, and a computer should show everything at its best.

Everything here was measured on this game on 28 December 2026, except where a source is named. Work and memory were counted in Chromium on a cloud computer without a graphics card, in the shape of a phone (393 × 852) and of a computer. A phone in the hand has the last word.

**On a real iPhone 15**, the owner of the game played Christmas on 28 December 2026 up to about 100,000 points and felt no lag. That is how it felt, not a measurement: the frames a second were not written down, and no older phone was tried. So the limits below, taken from Christmas, are known to feel smooth on that phone.

## The one command

```
npm run build
node tools/dev/budget.mjs phone christmas
node tools/dev/budget.mjs desk christmas
```

It weighs a world, plays through all its places, and prints `OVER` with the place or obstacle that is too heavy. It takes about one minute for a phone and three for a computer. A theme isn't finished while anything is over. **Don't raise a limit to make it pass.** Make the thing lighter.

## The limits

They sit a little above the heaviest that Christmas has. So no theme can be heavier than the first one.

| For one theme | Christmas, phone | Limit, phone | Christmas, computer | Limit, computer |
|---|---|---|---|---|
| Heaviest place, its three stretches together | 9.2 MB (ginger) | 9.5 MB | 20.6 MB | 21 MB |
| Average place | 4.2 MB | 4.5 MB | 8 MB | 8.5 MB |
| Triangles in one stretch of 30 metres | 54,000 | 56,000 | 132,000 | 135,000 |
| Triangles in one obstacle | 6,900 | 7,000 | 9,200 | 9,500 |
| All obstacles together | 12.8 MB | 14 MB | 13.6 MB | 15 MB |
| Drawings in one frame | 136 | 145 | 165 | 190 |
| Triangles in one frame, with shadows and fur | 616,000 | 650,000 | 1,450,000 | 1,600,000 |
| Kinds of material (shaders) | 48 | 52 | 55 | 62 |
| Pictures on the graphics card | 97 MB | 105 MB | 140 MB | 160 MB |
| Shapes on the graphics card | 32 MB | 45 MB | 51 MB | 80 MB |
| What stays behind after many places | nothing that grows | 3 MB pictures, 10 MB shapes | the same | the same |

The runs are shuffled, so the numbers for one frame differ a little each time. If one is just over, run it again before searching.

Aim for the average, not for the limit. Ginger is the heaviest place by far, so it is the first one to try on an older phone.

The numbers of drawings fit general advice: [PlayCanvas](https://developer.playcanvas.com/user-manual/optimization/guidelines/) names 100 to 200 for weak phones.

### Time

- 60 frames a second leave 16.7 ms for each. [Unity](https://unity.com/how-to/best-practices-for-profiling-game-performance) advises using only about 65% of that on a phone, **about 11 ms**, so that it stays cool. A hot phone slows itself down, which is why a test has to last five minutes and not one.
- No single stop longer than 34 ms during a run. That is two frames, and people feel it.

## What happens with many themes

Copies of Christmas were added to the game to see what grows.

| Themes | Page | Sent over the network | Memory for code, after the start |
|---|---|---|---|
| 1 | 7.9 MB | 5.2 MB | 7 MB |
| 5 | 9.9 MB | 5.8 MB | 8.5 MB |
| 10 | 12.3 MB | 6.7 MB | |
| 20 | 17.3 MB | 8.4 MB | 13.5 MB |

**The run itself does not get slower.** Only the chosen world is built, only the place he is in and the next one are kept, and choosing another world loads the page again, which empties everything. In a run through 18 places the pictures stayed at 97 MB.

**The start does get slower**, because everybody downloads every theme, also those they never open. The code of a theme adds about 0.5 MB to the page (0.17 MB compressed), because it is in there twice: for the page and for the background worker. With 20 themes on a processor slowed down four times, the game's code was ready one to two seconds later.

The table has only the code. **A theme with its own opening story costs far more**: the pictures of the Christmas story are 1.24 MB. Ten themes with ten stories, all inside one page, would be about 18 MB to download before the first run (worked out, not measured). Vercel's free plan includes [100 GB a month](https://vercel.com/docs/plans/hobby): about 19,000 first visits at today's size, and 5,500 at 18 MB.

## How themes stay out of each other's way

- **Each world is a page of its own** (`DogsPlanet.html`, `MagicWorld.html`, `LandOfSmiles.html`, `Lullwood.html`, `Underfoot.html`, `TimeTravel.html`, `HeadToToe.html`, `SaltyPaws.html`; on the website `/`, `/magic/`, `/smiles/`, `/lullwood/`, `/underfoot/`, `/time/`, `/body/` and `/salty/`), with only its own code, worker code and story. Theme fifty costs nobody anything until they choose it. Choosing a world opens its page.
- **Each world brings its own cast** (`cast.js`), so nobody carries Santa in memory on a beach.
- **The menu shows a picture of each world, not the world**: a still WebP of 20 to 40 KB, never a second 3D scene. On the website each one is a file of its own (`/cards/`); the single files hold all of them.
- The website remembers the chosen world and goes there from the front page.

## Rules for a theme

**Loading**

- Choosing a theme must be the only thing that loads it. Nothing of a theme may be made just because the file was read: no shapes, canvases or materials at the top of a file, only plain numbers and functions.
- The start may not get slower with a new theme. Compare the time until the button says "Run!" before and after.
- Pictures as WebP, no larger than they are shown. No sound or video files.

**Building**

- Everything for a place is built in `build(b, G, v)` through the builder, which runs in the background worker and melts a stretch into very few drawings. A mesh of its own for a single thing is a drawing of its own.
- Something that moves and has many parts (a creature, a scarf that streams) is one drawing as well: `joined` and `hung` in `src/fuse.js` melt its parts into one shape, and each part still moves by itself. As loose parts each one costs a drawing, and a second one for its shadow. The griffin alone cost 18.
- **Use the materials that exist** (`m: 'wood'`, `'cloth'`, `'glaze'` and the others at the top of `src/builder.js`) and change colours. Every new kind of material is a shader that the phone has to prepare, and that causes a stop.
- The coloured patches under all obstacles are two drawings, one red and one golden (`layPatches` in `src/main.js`). Until 29 December 2026 each obstacle had one of its own: 16 in one frame that was looked at with [Spector.js](https://github.com/BabylonJS/Spector.js), which lists everything that is drawn.
- Repeat one shape as an instanced mesh, as `crowd()` in `src/gluta.js` does, rather than adding objects.
- On a phone use fewer: `PHONE ? 4 : 8`, as the Christmas places do. `lo: 1` makes a rounder thing cheaper when it is small or far away.
- Spend triangles beside the road and close to it. Nobody sees a detail 60 metres away.

**Drawing**

- See-through things are the most expensive for a phone, because each layer is drawn over the last. Rain, sand, mist, leaves and water must be one drawing with few layers, and may never fill the screen several times.
- One light with shadows, the sun. Everything else that shines is painted glow (`glow`, `b.bulb`).
- Moving weather belongs in a shader or in one instanced mesh, never in hundreds of objects moved one by one.
- Fur costs per dot on the screen. Keep the camera back.

- **Effects over the whole picture belong on a computer only.** A glow over everything (bloom) made a phone-shaped picture about 23% slower and added 14 drawings and 7 kinds of material (30 December 2026, measured without a graphics card). What costs next to nothing is another number in what is worked out anyway:
  - The richer colours are the nine numbers that end the film look (`ACESOutputMat` in `src/builder.js`).
  - The rainbow wave and the light of a new place that comes with it are a few lines in the two shaders that nearly everything uses (`WAVE` in `src/builder.js`). They are skipped while there is no wave.
  - What happens in the sky at round scores is painted into the sky (`skyShow`).
  - A giant on the horizon is one drawing with 600 to 8,000 triangles, no shadow and no pictures.

  Together they add one or two drawings and one or two kinds of material. In nine places the time for one picture stayed the same within what could be measured, about 10% (computer without a graphics card, 30 December 2026).

**During a run**

- Make nothing and throw nothing away while he runs. Prepare it in the menu or as a `chore`, and use it again from the `pool`.
- What a place holds must be given back when it is behind him (`dropMap`, `letGo`). iPhones end a page that takes too much memory, and [the game gets no warning](https://bugs.webkit.org/show_bug.cgi?id=300782). Apple publishes no number, so the only safe rule is that memory stays level.
- Events, power-ups and endings use what is already loaded.
- A hole in the road isn't cut out of it. A sheet without colour wipes the ground's distance away where the hole is, and its inside is drawn there (`src/gaps.js`). Cutting it out in the ground's shader would have made the whole road dearer all the time. While there is a hole, the ground is drawn first instead of from near to far.
- Before a corner three places are kept instead of two: the one he is in and both he can choose. To make room, the reflections of the place he is in are given back once they are copied (`bring` in `src/main.js`): 99.8 MB of pictures on a phone instead of 106.1.
- A phone short of memory can also take only the graphics card away. The run then waits on the pause screen until the picture is back (`lost` in `src/main.js`). three.js sends shapes and pictures again by itself, but **whatever the graphics card has drawn for itself has to be drawn again in `redraw`**. Today that is only the reflections (`envs`). `node test/touch.mjs` takes the card away and compares the pictures.

The game helps itself on a slow phone: it lowers the sharpness step by step (`flow` in `src/main.js`). That is for old phones. **A theme that needs it on an iPhone 15 is too heavy.**

## How to check a theme

1. `node tools/dev/budget.mjs phone <id>` and `desk <id>` say that everything is within the limits.
2. Christmas gives the same result as before.
3. On a computer with a real graphics card: `node tools/dev/hitch.mjs DogsPlanet.html phone 60` shows every slow frame and what the page was doing. It always plays the first world, unless the other one is put first in `WORLDS` for the test.
4. **On a real iPhone:** play the theme for five minutes and press pause. The pause screen shows the frames a second, the sharpness and the slowest moments. Wanted: 58 or more, 100%, and nothing above 34 ms. Do it with the heaviest place, with every ability of the furry dogs, and in the snowstorm or what takes its place.
5. Play Christmas, change to the new theme and back three times. The page must not reload by itself.
6. Write the results into this file, with the date and the phone.

If a check can't be done, say so. Numbers from a cloud computer are not a phone.

## Where to save when something is over

| Over | Look here first |
|---|---|
| a place or a stretch | many small round things (`sph`, `sweet`, `bauble`): `lo: 1`, fewer on a phone, or a flat shape |
| drawings | meshes added by hand, and plants with many different pictures |
| triangles in a frame | things that throw a shadow but stand far away |
| shaders | a new material, or one with a new option |
| pictures | a canvas larger than 512, or one that is never given back |
| something stays behind | geometry or textures made in a place and not disposed |
