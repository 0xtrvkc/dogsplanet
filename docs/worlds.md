# Themes, places, obstacles and presents

A world is one theme. Christmas is the first, and many more will come. Each world is a folder in `src/worlds/`, and `index.js` in it puts it together.

## A new theme changes everything

**Rule number one comes before all of this: it has to stay fast.** No theme may be heavier than Christmas, and the fiftieth theme may not slow down the start for somebody who plays the first. [performance.md](performance.md) has the limits, the reasons and one command that checks them. Read it before building the first place.

**The rule for the theme itself: when somebody plays a new world, nothing on the screen, in the words or in the sound may come from another theme.** A beach with one Santa hat is not finished. The dogs stay themselves, and the rules of the game stay the same.

| Stays the same in every world | Changes with the theme |
|---|---|
| the dogs, their bodies, characters and voices | everything around them, and what they say about it |
| clothes that are part of a dog, such as Choky's giraffe vest and Cony's piggy vest | clothes from the season: the red hat, Tco's gingerbread bandana |
| lanes, speed, hit rules, hearts, points | what the obstacles are and look like |
| how long a power-up lasts and what it does | what it is, how it looks and its name |
| what an ability clears and for how long | what it is made of, when that comes from the theme |
| rainbow light is good, red light means dodge | the colours of everything else |

This keeps the balance and the scores fair without measuring everything again. If a theme needs a new rule, measure as in [difficulty.md](difficulty.md).

### Never use an old model in a new theme

**Every model in a new theme is made new.** Nothing is taken from an older theme, and nothing is an older model in another colour, size or name. That goes for places and their scenery, plants, obstacles, power-ups, treats, creatures, rides, the visitor, what floats at the end, the dog's house, the endings, the little planet and the season's clothes.

| May stay the same | Why |
|---|---|
| the dogs, their own clothes, and what belongs to an ability, such as Tco's jeep | they are the same dogs everywhere |
| the star that guides him | it belongs to the game, not to a theme |
| the tools: `box`, `limb`, `star5`, the materials, the way a place, an obstacle or an ending is put together | they are how things are made, not what is made |

Three more rules belong to this one:

- **The same idea is not forbidden, but look for another one first.** Two themes may both have a gong if both really need one. Then the second has its own shape, so that somebody who knows the first sees at once that this is a different gong.
- **An ending never shows a model that is also a power-up.** Riding the same creature on the road and at the end makes the end feel small. Give the ending something he has never met.
- **Rides and creatures must look right from behind**, because that is where the camera is during a run. Model the back first: the tail, the wings, what the seat looks like. Then look at a picture from the running camera, not only from the front.

Check it while you build, not at the end:

```
node tools/dev/reuse.mjs <id>
```

It compares the world with all older ones: files taken from another folder, plants that still have the Christmas picture, shapes with the same parts in any colour or size, and drawing code with the same numbers. `REUSED` has to be made new. `look` means that both worlds have a thing of that name, so put both next to each other with `zoo(0, ['gong'])` in `/?bot` of each world. **It can't see a model that was built again with other numbers and still looks the same.** Go through the list of obstacles of the older worlds yourself.

Magic World and Land of Smiles were made before this rule, so the check still finds a few things in them. Danny decided on 28 December 2026 that those stay as they are. Don't remake them, and don't take them as an example: from now on it never happens again, also not in anything added to these two.

### Calm to look at, all different, half night and half day

Three rules for every theme made after 29 December 2026. The four worlds from before (Christmas, Magic World, Land of Smiles and Lullwood) don't have to keep them.

```
npm run build && node tools/dev/looks.mjs <id>
```

It photographs all sixteen places on a phone screen, prints `CHANGE` where a rule is broken, and saves a sheet with all of them in colour and in grey. It takes about a minute. Run it after the first three places, not after sixteen.

**1. Road and sky are calm, and light and dark do the work.** Road and sky fill most of a phone screen. If both are nearly white, a run is tiring to look at. Brightness goes from 0 (black) to 100 (white), as the check measures it:

| | By day | At night |
|---|---|---|
| Road | 40 to 65 | 28 to 50 |
| Sky, the top fifth of the picture | up to 78 | up to 50 |
| Nearly white, of the whole picture | up to 4% | up to 4% |

- The sky goes from deep above to light below. Only the horizon and the sun or moon are really bright.
- Colours on the road are dull, above all orange and brown, because several dogs are orange or brown. Strong colours belong to what matters: the dog, treats, power-ups and obstacles.
- No blotches and no busy pattern on the road. Quiet, large shapes are easier on the eyes.
- What he has to see stands out by light and dark, not only by colour. Look at the grey half of the sheet, then line up obstacles with `zoo()` and look at them in grey as well.

Where the numbers and the research come from: [decisions.md](decisions.md).

**2. No two places look alike, and all of them still look like the theme.** Another colour and another tree don't make another place. The first Lullwood had one path, one row of bushes, one flat ground and the same trees far away, sixteen times, and it looked like one place.

- Every place has its own **road** (what it is made of and its pattern), **land** (flat, a slope, a cliff, water, walls), **overhead** (open sky, leaves, a roof, a tunnel, things that hang), **sides** (close or wide, high or low) and **light**. Write these five down for all sixteen in a table before building. No two rows may share more than two.
- Also write down what makes the theme the theme, in three or four things that are **in every place**. For a forest: trunks close on both sides, leaves above, soft light between the trees, a path. When Lullwood was rebuilt with a moon, a street and a quilt, every place was different and none was a forest anymore.
- Ask somebody who hasn't seen it to name the theme from one picture, and to tell two places apart in grey.
- The check compares the places in grey. All together may be 0.30 alike at most, and no two more than 0.78. The first Lullwood had 0.46.

**3. Eight places at night and eight by day.** Exactly half of the sixteen.

- `night` in a place is .5 or more at night and less by day, and the picture has to agree: a night sky is really dark above. Many older places say night and have a pale sky.
- Dawn and sunset count as day, a cave counts as night. Use several kinds of each: early morning, noon, a storm, sunset; blue dusk, moonlight, lamps, northern lights.
- At night the road stays easy to see. The light comes from things in the place, such as lamps, windows, mushrooms or the moon.
- The menu, the opening story and the card count as well: don't make everything that people see first a night picture, or a day picture.

### "Add a new theme" means the same variety as Christmas

Whoever says only "add a new theme" gets all of this, without having to ask for it. The mixing is in the shared code and works by itself, but **only with what the theme brings**. A theme with three places repeats after three places.

| A theme brings | Christmas has | What the game then does by itself |
|---|---|---|
| **16 places**, 8 at night and 8 by day | 16 | deals them like a shuffled pack of cards, remembered between runs. None comes back until all have been |
| **A melody of its own for every place** | 16 melodies, none used twice on the road | changes the music with the place, so songs come in as mixed an order as the places. Two places with the same `tune` would repeat a song |
| **Obstacles for every place** in `USE` | in each place 3 or 4 `low`, 2 or 3 `high`, 3 or 4 `tall` and 2 `movers`, out of 48 kinds | deals them for each place and kind, never the same one twice running |
| **Several shapes of every obstacle** | 94 shapes for those 48 kinds, most often two each | deals the shapes in the same way |

Variety costs memory, because every obstacle shape is prepared at the start and kept. It has to fit under the limits in [performance.md](performance.md#the-limits). If it doesn't, make shapes lighter before leaving any out.

### What a world folder holds

Eight worlds exist: `christmas/`, `magic/` (Magic World, a wizard school for dogs), `smiles/` (Land of Smiles, Thailand), `lullwood/` (Lullwood, a forest that is asleep and dreaming), `underfoot/` (Underfoot, where the dogs are as small as beetles), `time/` (Time Travel, where it is long ago or far ahead and never now), `body/` (Head to Toe, where the road runs over, round and through you) and `salty/` (Salty Paws, where the sea has run out and he walks from island to island). To start a new one:

1. Copy a folder to get the files and what they export. Then empty every function that draws something, and build your own. An old model that stays in "for now" is the one that gets forgotten.
2. Add a line to `WORLDS` in `src/worlds/list.js`: `id`, `name`, `sub` (the line on the card), `file` (its built page) and `path` (its address on the website).
3. Add the id to `WORLDS` in `api/scores.js`.
4. After the first build, take the picture for its card on the menu: name a place and a camera in `card` in its `page.js`, run `WORLD=<id> node tools/story.mjs --card`, and build again. It becomes `card.webp` in the world's folder, and the build puts it on the menu by itself. The card is small on a phone, so choose one thing everybody recognises, close by, in colours no other card has, and keep the sun out of the picture.

Every world is **a page of its own**, so no world makes another one slower to load. The shared code imports `./christmas/...` in `src/worlds/index.js`, `cast.js`, `wear.js` and `leaves.js`, and `swap()` in `tools/worlds.mjs` puts the chosen world there while building. So each of these files has to exist, with the same exports:

| File | What it brings |
|---|---|
| `index.js` | puts it together. `air`: colours of puffs, heaps, falling flakes, storm and trail. `menu`: the light and sky of the menu. `sound`: bells or something else in the rhythm, and the visitor's sound. `move`, `barkRow`, `tune`: how its movers move, what a bark leaves, the menu's melody `treat`: what lies on the road, if it isn't dog treats: `name` for all the words round the game, `hues` (each one gets one of these colours, still in one drawing, so `treatShape` stays white), `loose`, `glow`, `rock`, and `icon` for the counter. Magic World has jelly beans there. |
| `places.js`, `kit.js` | places, road, sky, light, and the things to build them with |
| `obstacles.js` and `USE` | what stands in the way, and where |
| `giants.js` | something enormous on the horizon of every place, see [below](#the-giants-on-the-horizon) |
| `sky.js` | what happens in the sky at round scores, see [below](#the-sky-at-round-scores) |
| `powers.js` | presents and treats, with their names |
| `cast.js` | the living ones and big things: `makeRide` (sleigh, chariot), `makePuller` (reindeer, griffin) and `pullerY`, `makeVisitor` (Santa, the Moon Hare), `makeBalloons`, `makeHome` (where a run starts), `makeChaser` (penguins, teapots), `makePlanet`, and `animals` on the road |
| `wear.js` | the season's hat, what a dog wears in flight, Tco's bandana, the scarf |
| `leaves.js` | cut-out plants in place of the ones in `src/garden.js`: a function for each picture to replace, or `{}` |
| `ends.js` | the three shapes that only the endings use |
| `songs.js` | melodies |
| `words.js` | every line, for every dog |
| `page.js` | title, description, "How to play", colours of the buttons, the camera for its card on the menu (`card`), and the opening story (`tale`), with the name under which a browser remembers having seen it (`taleKey`). Without a `tale` there is no opening story |

The ten endings, the events and the start of a run are shared: they are the same movements with the cast of the world.

**Magic World is original.** It has no names, places, creatures, spells or designs from any book or film. Keep it so: old folklore belongs to everybody (griffins, a phoenix, a hare in the moon), other people's stories don't.

Its files are split, because it has 16 places too: `places.js` has the first three and joins the rest from `houses.js`, `castle.js`, `outside.js` and `grounds.js`. The obstacles are split the same way: `obstacles.js`, `blocks-houses.js`, `blocks-castle.js`, `blocks-outside.js` and `blocks-grounds.js`. `ground.js` and `frame.js` hold what several of them share. `endings.js` replaces the endings that would show the same things as the presents.

The four houses have a colour pair and a sign of their own, in `HOUSES` in `kit.js`: Truffle (nose, yellow and black), Echo (ears, blue and bronze), Boulder (paws, red and gold), Comet (tail, green and silver). Flags, shields and collars take them from there.

**Every place belongs to the wizard world.** Two early places came from Thailand, a canal market and the Himmapan forest. They were pretty, but they looked lost here, so a steam train station and glasshouses took their slots. A place from another world belongs in a theme of its own.

Still missing in Magic World: an opening story.

**Land of Smiles is a Thailand of night markets, ghosts and wishes.** Rules for everything added to it:

- No Buddha images, monks, temples as obstacles, or royal family, neither as things in the way nor in jokes. What people pray to (spirit houses, the tree with ribbons) stands beside the road or is jumped past without breaking a figure.
- Ghosts are neighbours: a little spooky, always kind. Krasue are aunties, the Pret is only tall, Mae Nak has dropped a lime.
- No real brands: the red soda, the yadom and the shop that never closes have no maker's name or colours.
- Thai must be spelled correctly. The letters are outlines in `letters.js`, cut from two open fonts by `tools/letters.py`, so no font is loaded. A new word needs a new run of that script.
- Its sixteen places: Yaowarat Nights, Ban Phi, Zebra Bend, Temple Fair, Splash Street, Court of the Giants, Umbrella Rail Market, Floating Market Morning, Naga River, Lotus Library, Ghost Mask Parade, Sea of Mist, Longtail Bay, Hill of Bells, Muay Thai Ring and Durian Orchard. The first three are in `places.js`; it joins the rest from `town.js`, `country.js` and `far.js`, and what several of them share is in `stands.js`. Obstacles are split the same way: `obstacles.js`, `blocks-town.js` and `blocks-out.js`.
- Three of its places are parts of one big temple: the court where the giants keep watch, the library in the lotus pond and the hill of golden towers. They are in `temple.js` and `blocks-temple.js`. There are no Buddha images and no monks, and what people pay respect to (towers, giants, shrines) stands beside the road and is never an obstacle. Keep it that way.
- Something as long as a whole stretch of road, such as a shore or a kerb, is made with `slab`: it gets joints, because the road bends over the horizon and a stiff box sinks into it.
- Its opening story is `tale.html`, with its own pictures in `story/`: the last skewer of grilled pork was the tuk-tuks' breakfast. A second story works the same way, see [words.md](words.md#the-opening-story).
- `bead` and `slab` in its `kit.js` are light balls and boxes for whatever there are hundreds of. Use them for garlands, fruit and shop fronts: the usual shapes put this world over the limit.
- Jasmine wears a costume of the Phi Ta Khon festival (`den.js`), and the mask flies up when he jumps out.

**Lullwood is a forest that fell asleep, and everything in it is what it dreams.** Rules for everything added to it:

- Real plants and real animals in the wrong size, the wrong place or the wrong weather. One idea in each place can't be, and everything in that place follows it. That is what makes it strange and still calm.
- Nobody here is loud, frightening or in pain. What is asleep has closed eyes and a small smile (`asleep` in `kit.js`).
- The ideas are old surrealist ones (scale, a thing in the wrong place, two things grown into one), but no painting is copied. Hats, doors, frames and apples belong to everybody; a known picture doesn't.
- Its sixteen places: Wisteria Rain, Whale Weather, Where the Flowers Are Tall, The Bowing Pines, The Lake Above, Umbrella Grove, Butterfly Autumn, Moth Moon, Painted Bark, Noon at Midnight, The Antler Wood, Foxfire Hollow, Doors Without Houses, The Orchid Court, The Wish Meadow and The Sleeping Hills. The first three are in `places.js`; it joins the rest from `dreams.js` and `depths.js`. Growing obstacles are in `obstacles.js`, impossible ones in `oddities.js`.
- **First a forest, then a dream.** Every place is one real kind of forest, and one thing in it can't be. All the rest stays as it is in nature, because that is what makes the one thing strange. A place without trees on both sides is not Lullwood: the second version had a whale's back, a quilt and the moon for roads, all different and none of them a forest.
  - Tall trunks stand close to the trail on both sides, more of them behind, and the last ones fade into the haze. Leaves close above. That wall is what people recognise as a forest.
  - The trail is earth: three tracks that paws have worn, with moss or fallen leaves between the lanes, plants that lean over its edge, and light that falls through the leaves. No tiles, no boards.
  - Two places may not be the same kind of forest. They differ in the trunks (thick, thin, bent, painted), in what is overhead, in the light, and in what lies on the ground.
  - `lands.js` has all of it: `trail` and `soil` draw the ground, `glade` shapes the land, `wood` plants the trunks and the roof, `under` what grows below, `hang` what hangs down, `bunch` and `boughs` are the leaves. `strip` makes things that go through a whole stretch, such as the water above the lake. `land(x, z)` of a place is just under 0 where the trail lies, and the same at z = -15 and 15.
  - Shadows need `shade` in `air` (`index.js`): under a roof of leaves everybody sees where they stop.
- The sixteen forests: wisteria with a roof of blossom, redwoods with whales, flowers as tall as trees, pines that bow, a drowned wood with a second one upside down above it, a rain wood with umbrellas, birches with butterflies for leaves, an orchard at night with moons for fruit, gum trees with painted bark, a night wood under a noon sky, beeches with antlers among them, an old wood with glowing mushrooms, maples with doors, a rainforest with orchids that look back, dandelions as tall as trees, and a wood of bluebells with sleeping animals.
  ![The sixteen places of Lullwood on a phone](pictures/lullwood.webp)
- Presents are a clover, berries, maple wings, cherries, a golden acorn, a bee and a bluebell. So no obstacle may be one of these: the chestnuts on the path were acorns first.
- `few(phone, computer)` in `kit.js` says how much of something there is. `dot` is the light ball for whatever there are hundreds of; `sph` is for few and large ones.
- **Keep the road and the sky calm.** The first version had both almost white, and it was too bright to look at. On a scale from 0 (black) to 100 (white), as the picture on a phone shows it, by day the road is now 45 to 63, the sky overhead 60 to 80, and only the horizon is brighter. At night and in deep forest the road is 30 to 48. Colours on the road stay dull, above all brown and orange ones, because several dogs are orange or brown. Why: [docs/decisions.md](decisions.md).
- Its cast: Mr. Heron in a flying watering can visits, a fox with a tail of autumn leaves pulls the walnut coach, and the hedgehogs with meadows on their backs want their honeycomb back.

**Underfoot is the ordinary world, seen by somebody as small as a beetle.** Rules for everything added to it:

- Only real things that lie about in any home, shop or street, and always about ten times too big. Nothing is enchanted. The joke is that a sponge is a wall and a fork is a bridge.
- **In every place**: ants on errands with crumbs, a flag on a toothpick with a paw on it, something so large that only a part of it can be seen, and something that somebody has lost.
- No brands. Labels say LOOPS, HOT, SHINE or FISH.
- People are shoes, legs and hands. Nobody ever has a face, and nobody ever means harm.
- Its sixteen places, by day and by night in turn: Breakfast Table, Under the Old Car, Kitchen Counter, Under the Bed, Crowded Street, Midnight Fridge, Edge of the Bath, Piano After Hours, Picnic Blanket, The Late Shift, Sewing Box, Spin Cycle, The Checkout, Pinball Alley, Paint Table and Cable Jungle. The eight by day are in `places-day.js`, the eight at night in `places-night.js`, and `places.js` puts them in order. `floors.js` draws every road.
  ![The sixteen places of Underfoot on a phone](pictures/underfoot.webp)
- What makes them different is **the room round the road**: open sky, a car for a ceiling, a wall on one side, a forest of legs, glass shelves, a drum that turns, cables overhead. Start a new place there, and choose its colour last.
- The road is a floor that somebody can clean: cloth, tiles, wood, a belt, a measuring tape. Marks for the three lanes are part of the thing itself (seams, grout, piano keys).
- `sweep` makes something that goes through a whole stretch, such as a ceiling or a wall, and `bar` something long and straight. Both have joints for the bend of the planet.
- Presents are plasters, a gummy bear, a paper plane, a coupon, a sunflower seed, a lollipop and a snooze button. So no obstacle may be one of these, and there is no bread, coin or shirt button among the presents, because those stand in the way.
- Its cast: The Hand drops popcorn, a hamster pulls the sardine tin, the ants want their popcorn back, and his house is a milk carton. Jasmine hides in a paper bag (`den.js`). `endings.js` has the toaster, the lost sock and the hand that lifts him up.
- The creatures (`animals.js`) are a wind-up robot, a spider in slippers, a woodlouse, a robot vacuum, a computer mouse and a racing car with a peanut in it.

**Time Travel is long ago and far ahead, and never now.** He ate the cog cookie that said NOW, so the great clock can't show today any more. Rules for everything added to it:

- Every place is an age that everybody knows from a single picture, and far away from the present. Nothing from the last few hundred years, and nothing from the next few hundred.
- **In every place**: the brass ring he runs through, the year sign of the travel office, **one thing that has turned up in the wrong age**, and small cogs at the edge of the road (`ring`, `year` and `litter` in `kit.js`). The wrong thing is the joke, so there is one and not five.
- The long ago is painted, carved and worn by weather. The far ahead has light in it: blue, green, yellow and pink, never red, because red light means dodge.
- No names or characters from films, books or games, and no real people. Nobody is a warrior: the fjord has washing-up and herring.
- Its sixteen places, eight long ago (`past.js`, `past-more.js`) and eight far ahead (`future.js`, `future-more.js`); `places.js` puts them in turn, and `ground.js` draws every road:

| Place | Road | Beside and over it | Light | In the wrong age |
|---|---|---|---|---|
| Fern Valley | trodden earth with big footprints | ferns, a volcano, a long-neck to run under | day, green | a wristwatch on a long-neck |
| Half a Pyramid | worn slabs | scaffolding, obelisks, palms | day, sand | a deckchair |
| Circus Maximus | wheel ruts | stands full of paper dogs, a gate | day, gold | glowing boards that count the laps |
| Dragon Boat Jetty | planks over water | longships, steep cliffs | day, pale | a parking ticket machine, and a ticket |
| Mammoth Pass | ruts in snow | ice, tents of hide, mammoths | night, green | headphones |
| The First Gallery | bare rock with paw prints | painted walls, dripping stone overhead | night, firelight | an exit sign |
| The Stone Clock | a trodden track | standing stones, a low moon | night, violet | a younger clock on top of the oldest one |
| Star City | carved slabs | stepped temples, torches, jungle | night, plum | a net on the stone hoop |
| Neon Avenue | dark tiles with light | towers, traffic in the air | night, pink and blue | a very old umbrella |
| Moonbase Woof | dust and craters | domes, a lander, the planet he came from | night, black sky | a beach towel |
| The Green Again | cracked concrete | ruins with woods on top, a broken bridge overhead | day, green | a longship in a tree |
| Ring Station | metal plates | a six-sided corridor, windows to the stars | night, white lamps | a fireplace |
| Upstairs | glass honeycomb | round houses and airships above the clouds | day, blue | a windmill |
| Whale Street | metal plates | a glass tunnel, whales, coral | day, teal | a temple and an anchor |
| Red Garden | wheel ruts | gardens under glass, a rocket | day, red | garden gnomes |
| The End of Time | clock faces | cogs, clocks and pieces of every other age, floating | night, sunset violet | everything |

  ![The sixteen places of Time Travel on a phone](pictures/time.webp)
- Presents are a knight’s shield, a dinner pill, a rocket hat, a scarab, a bunch of ferns, a black hole in a jar and a pocket watch, so no obstacle may be mistaken for one of these. Its obstacles are in four files (`blocks-past.js`, `blocks-past-more.js`, `blocks-future.js`, `blocks-future-more.js`), and `obstacles.js` says what stands in which age.
- Its cast: Aunt Tock, a flying grandmother clock, drops cog cookies, a baby triceratops pulls the cart, and the cuckoos of the great clock run after him on springs. `endings.js` has the beam of light, the cuckoo clock with a dog in it and the throne.
- `plate` in `kit.js` remembers an outline by its name. A second outline needs a second name, or it comes out as the first one.

**Head to Toe is somebody he loves: you.** The road runs over, round and through one body. He ate the last giggle of a long day, so giggles fall out everywhere. Rules for everything added to it:

- **What people say about bodies is true here**: butterflies in the tummy, a frog in the throat, strings on the heart, a goose for the goosebumps, and a calf that is a calf. A joke comes from a saying before it comes from a doctor.
- **Nothing hurts and nothing bleeds.** No wounds, needles, slime or skulls that frighten. The blood is a river with parcels on it, the bones are a hall with lamps, and what is inside is made of cloth, sweets and wood. A child of five should want to live there.
- **Nobody has a face**, because it is your body and he only sees the part he is on. Skin comes in all the colours of `SKINS` in `kit.js`, side by side. No part that a swimsuit covers, and no shape that could be taken for one: look at every new thing from the side and from behind.
- **In every place**: the map with a golden dot that says where on the body he is, the two pipes that go everywhere, one rose and one blue, and white cells at work (`here`, `pipes` and `cell` in `kit.js`).
- Red light still means dodge, so red things in here are muted and never glow.
- Its sixteen places, seven outside (`outside.js`, `outside-more.js`) and nine inside (`inside.js`, `inside-more.js`); `places.js` puts them in turn, and `ground.js` draws every road:

| Place | Where | Road | Beside and over it | Light |
|---|---|---|---|---|
| Palm Springs | hand | henna | arms that wave, hands that make a heart | day, sand |
| Bedhead Woods | hair | combed locks | locks, curls, a plait overhead | day, straw |
| The Bridge | nose | a beach towel | sunbathers, a pair of glasses to run through | day, sky blue |
| Earshot | ear | grooves | the rims of the ear, an earring to run through | day, apricot |
| Jersey Hills | belly | striped jersey | soft hills, buttons, fluff, the buckle of a belt | day, pale green |
| The Odd Sock | foot | knitting | a knitted tunnel with holes, lost things | day, green |
| Goosebump Moor | arm | skin with drawings on it | hairs on end, a watch and a sleeve to run through | night, moon |
| Tooth Row | mouth | a tongue | two rows of teeth that are houses | day, rose |
| Breathing Space | lungs | hoops | trees of balloons | day, pale |
| Soup of the Day | stomach | crispbread | a lake of pea soup with letters | night, green |
| The Long Way Round | gut | garden slabs | a tunnel with gardens and gardeners | night, amber |
| Heart House | heart | a carpet | a long room with pictures of dogs | night, red |
| Second Thoughts | brain | winding thoughts | nerves with lights, drawers full of names | night, violet |
| Rib Hall | bones | a spine | ribs with lamps, a xylophone | night, blue |
| Main Stream | blood | round cells like lily pads | cells that carry parcels, a lock, a post office | night, wine |
| Upside Down Cinema | eye | a strip of film | an audience, pictures that hang upside down | night, dark blue |

  ![The sixteen places of Head to Toe on a phone](pictures/body.webp)
- Its obstacles are in six files by where they belong (`blocks-skin.js`, `blocks-wear.js`, `blocks-mouth.js`, `blocks-chest.js`, `blocks-deep.js`, `blocks-hall.js`), and `obstacles.js` says what stands where.
- Its cast: Uncle Floss, a tooth fairy with a moustache, drops giggles from a flying toothbrush, a calf pulls, and the white cells run after him with a list he isn’t on. `endings.js` has the belly laugh, the picture of his bones and the hug.

**Salty Paws is the bottom of the sea on the day somebody pulled the plug.** Long ago everybody had a little sea in a bottle. Somebody poured them together, so that nobody would be alone, and put in a plug on a chain. He pulled it. Rules for everything added to it:

- **All of it is our own.** No characters, names, places, ships, flags, powers or plots from any book, film, comic or game, also not renamed or as a wink. Old legends (the kraken, a sea dragon that swallows the moon, an island that is a turtle, St. Elmo’s fire) belong to everybody.
- **Every place is an arrival.** Another road, another thing on the horizon, another light, and one idea that can be told in a sentence. Two islands that could be neighbours are one too many.
- **In every place**: the chain of the plug with one word on it, crabs at work, and a bottle of Baron Cork’s with a price (`LINKS` and `word` in `kit.js`). The sixteen words are one message, from whoever put the plug in. It is the answer to the riddle, so a new place can’t simply be added to it.
- Nobody is a villain. The crabs are polite and have guarded the plug for so long that nobody ever asked them how they are. Baron Cork sells the sea in bottles, because he thinks that somebody has to own it. He is wrong, and that is all that is wrong with him.
- Pirates are one island of sixteen. No skulls, no guns pointed at anybody, no treasure that matters more than the friends.
- Its sixteen places are in `ships.js` and `isles.js` (the first ones), `shores.js`, `wonders.js`, `nights.js`, `nights-more.js` and `nights-far.js`; `places.js` puts them in turn, and `ground.js` draws every road:

| Place | Road | Beside and over it | Light |
|---|---|---|---|
| Nine Ships Long | the decks of ships in a row | masts and sails | day, clear |
| The Kraken's Library | a sea chart | shelves full of books, a hull for a roof | night, violet |
| Old Mossback | the shell of a turtle | mossy shields, towns of barnacles | day, golden green |
| Moonswallow Bay | wet black sand with moonlight on it | houses on stilts, strings of pans | night, silver blue |
| Ribbon Harbour | the boards of painted boats | tall bows with ribbons, garlands | day, peach |
| Hundred Lamps | small paving stones | lighthouses, strings of lamps | night, grey fog |
| The Island That Plays | crystal | organ pipes, some of them an arch | day, lilac |
| Lanternreef | cups of coral | corals that glow | night, deep blue |
| The Bottom of Everything | combed sand | the sea, which stands on both sides like a wall | day, teal |
| Supper Bay | plates on a tablecloth | towers of bowls, noodles, a gate of chopsticks | night, orange |
| Holdfast Cliffs | clay with chalk drawings | a cliff on one side and nothing on the other, kites, a house that flies | day, blue |
| Topmast Road | sails sewn together | masts above the clouds with blue fire on them | night, storm green |
| Cork & Sons | a conveyor belt | bottles as large as houses | day, mustard |
| The Fleet That Waited | cracked ice | tilted ships, a wave that froze | night, teal, with northern lights |
| The Pinch | a crust of salt in six-cornered pieces | cones of salt, windmills, a lot of sky | day, pink |
| The First Drop | mother-of-pearl | everybody’s little seas on shelves, drops that fall upward | night, violet and gold |

  ![The sixteen places of Salty Paws on a phone](pictures/salty.webp)
- Its obstacles are in six files (`blocks-deck.js`, `blocks-ink.js`, `blocks-land.js`, `blocks-shore.js`, `blocks-wonder.js`, `blocks-night.js`), and `obstacles.js` says what stands where.
- Presents are a life ring, the captain’s pancakes, a flying fish, a treasure map, a string of sardines, a compass with a golden nose and an anchor. So no obstacle may be one of these.
- Its cast: Auntie Pouch, a pelican with the post, hangs from a kite, a walrus pulls the boat, and the crabs run after him because there is a form to fill in. Jasmine hides in a sandcastle (`den.js`). `endings.js` has the plug going back in, the chest and the cannon.
- `things.js` has shapes that only its opening story shows. `tools/story.mjs` takes them by their name.

### Abilities, dog by dog

Read from the code on 28 December 2026.

| Dog | What a new theme has to change |
|---|---|
| **Jasmine** | **The most.** He dives under the snow, a heap of snow moves along and small heaps stay behind (`heap`, `heaps` and `hideStep` in `src/main.js`, coloured by `air.heap` of the world), and the words say snow. Every world needs its own hiding place: sand on a beach, leaves in an autumn wood, a pile of blankets at home. How deep he is, when he leaps and what he clears stay the same. A world can also give him a hiding place with a shape of its own: `makeDen` in its `cast.js`. In Magic World he turns into a big green potion (`potion.js`), the cork pops and he jumps out. It is taller than what stands in the way, so things fly aside where the heap would go under them, for the same points |
| Brown | the joke about yellow snow, in his words |
| Gluta | "flowers open in the snow", in her words, and the ground they grow from |
| Jinny | nothing of his own. His blue copies and streaks fit everywhere; only look at them against the new ground |
| Garden | nothing. The hearts and her tears are the same everywhere, only what her words call the treats |
| Nom Klong | nothing. His bed and the toys are the same everywhere, and Beta and Sanim come as they are |
| Murphy | nothing. The cloud, the lightning and the kennel are the same everywhere |
| Penny | nothing. The room comes along, and only the words say what the treats are called |
| Sunny | nothing. The mice and the cheese are the same everywhere |
| all the others | only the snow-coloured puffs when things are cleared away (`SNOWY`), which every dog has |

Add a line here for every new ability. An ability that needs something from the theme asks the world for it and never assumes snow.

### Where the road splits

After every second place, from 840 metres on, the road ends at a corner and the player turns left or right. Each side leads to another place, and the one that wasn't chosen goes to the end of the pack. Someone who doesn't choose runs into the sign at the end of the road (`hitWall` in `src/main.js`), and that is a bump like any other: a full ring or the scarf saves him, otherwise it costs a heart. After it he goes the star's way. A swipe counts until he is at the sign. While an ability, a flight or the sleigh carries him, nothing can hurt him, so he follows the star. If the two places aren't both ready in time, there is no corner and the road goes on as usual.

Everything is counted in metres along the way he takes, so obstacles, treats and abilities know nothing about the corner: `src/fork.js` only turns the groups they stand in. What is laid on the road one by one (treats, paw prints, tracks) is put in its place with `lie`. Something new that lies on the road needs that too.

The near half of the first stretch behind a corner is left out (`makeHalf` in `src/place.js`), because the old road is there. So nothing in a place may need both sides of the road to look right. `corner(place, side, [metres])` in `/?bot` goes there: -1 is left, 1 right.

### Where a lane is missing

From about 420 metres on there are stretches where one or two lanes are gone. Whoever runs into a hole falls, and the run is over, however many hearts are left. Only a full ring saves him: it starts by itself. While an ability, a flight or the sleigh carries him he goes over it, and he comes down in a lane that is there.

The inside of a hole is `gapShape(b, G, long)` in the world's `gap.js`: `pit` (`src/props.js`) makes the walls and the floor, `edge` walks along both sides, and everything else belongs to the world. It goes from z = 0 to -long, is 2.3 m wide and 4.2 m deep, and is built for two lengths (`LONG` in `src/gaps.js`). Nothing at the edge may be higher than about 15 cm, or it looks as if one could jump over it. The words are `GAPS` in `words.js`. `hole(place, [-1, 0], 26, 9)` in `/?bot` stands in front of one, and `fall()` runs into one.

A place must not build anything on the road itself, because it would hang in the air over a hole.

### The giants on the horizon

Every place has one enormous thing at the end of its road, which he runs towards for the whole place: a teddy as large as a hill, a sphinx that is a dog. `GIANTS` in the world's `giants.js` has a function for each place id, `src/giant.js` shows them, and nothing else has to know about it.

- One step in the builder is about ten metres. The ground is at 0, the thing is about 4.5 high and at most 5 wide, and it looks towards +z. What is lower than 1.2 is hidden behind the hill of the road.
- It is seen through haze and between other things, so what counts is the outline. One idea that is recognised at once, few colours, eyes if it is alive. No small parts: use `lo: 1` for them.
- All parts become one shape with colours only, so `m` (what something is made of) does nothing here. `glow` parts shine through the haze.
- A function may give back `[higher, larger, metres away]`. In a wood or a tunnel (`far` under 100) the giant stands closer by itself, and there it has to be small enough to fit under the leaves: about `[.7, .6]`.
- It belongs to the road of the place, not to its obstacles: it never comes closer than about a hundred metres in an open place, and he can't bump into it.
- It counts for the weight of the first stretch of its place in `budget.mjs`.

### The sky at round scores

At 1,000, 5,000, 10,000, 25,000 and 50,000 points, and then after every 50,000, something happens in the sky for eight seconds: fireworks, a spell, paper lanterns, shooting stars, soap bubbles, a clock of light. `skyShow` in the world's `sky.js` is a piece of shader that gets the colour of the sky at one spot and gives back the new one. It is painted into the sky that is drawn anyway, so it adds no drawing, and it isn't worked out at any other time.

- It has to be seen on a bright sky too: use `mix`, not only `+`.
- Nothing red, and nothing that flashes. More than three flashes a second are dangerous for some people.
- Leave a spot as early as possible (`continue`, `return c`) where nothing is.
- To see it: in `/?bot`, set `__choky.S.score = 1000` during a run.

### Checklist for a new theme
- [ ] What it looks like where a lane is missing: `gapShape` in `gap.js` and `GAPS` in `words.js`

- [ ] **First: performance.** Read the limits in [performance.md](performance.md#the-limits), and run `node tools/dev/budget.mjs phone <id>` after every place, not only at the end

Then decide, in a few lines: what the place is, what the dogs love about it, who gives presents, who chases them at the start, what falls from the sky, and what replaces the red hat.

- [ ] **No old models**: `node tools/dev/reuse.mjs <id>` finds nothing `REUSED`, and everything it says to `look` at was compared in pictures
- [ ] Places: 16, every one new, none a repainted place of another world
- [ ] A table of all sixteen before building: road, land, overhead, sides, light, night or day, and the three or four things that are in every place
- [ ] **Calm, different, half night**: `node tools/dev/looks.mjs <id>` finds nothing to `CHANGE`, and you looked at its sheet, in colour and in grey. Every place still looks like the theme
- [ ] The sign where the road splits: `wayShape` in `way.js`, about 7.5 m wide, with a glowing `arrow` (`src/props.js`) to each side, and three lines `WAYTALK` in `words.js`. It must not look like something to jump over
- [ ] Obstacles: as many kinds and shapes as Christmas, low, high, tall and moving ones for every place, and `heights()` and `fairness(300)` find nothing
- [ ] Power-ups: all seven, as a thing and at work, and none made of something that is also an obstacle
- [ ] A giant for every place: `giants.js`, each recognised at first sight on a phone
- [ ] The sky at round scores: `sky.js`, by day and at night
- [ ] Treats
- [ ] Events: all four, with their own look, words and sound
- [ ] The start of a run: where he comes out, what he took and who runs after him
- [ ] All ten endings, none with a model that is also a power-up
- [ ] Rides and creatures seen from behind, from the running camera
- [ ] The opening story, and the picture on its card in the menu (`card.webp`)
- [ ] The little planet on the menu
- [ ] What the dogs wear for the season
- [ ] Jasmine's hiding place, and the other abilities in the table above
- [ ] Puffs, steps, trails and what lies on the ground
- [ ] Words: every list in `words.js` and `gluta.js`, for every dog
- [ ] Music nobody owns, a different melody for each of the 16 places, the instruments, and the sound of steps
- [ ] `src/index.html`: description and "How to play"
- [ ] Leaderboard id in `api/scores.js`
- [ ] Search the new folder for `snow`, `santa`, `christmas`, `penguin`, `reindeer`, `sleigh`. What is left must be there on purpose
- [ ] Look at it with every dog: menu, start, all places, all power-ups, all events, all endings. Then play Christmas once, which must look the same as before
- [ ] **Last: performance again**, now that everything is in. All six checks in [performance.md](performance.md#how-to-check-a-theme), one of them on a real phone

## How the road works

- The dog stands still at z = 0 and the world comes towards him. Ahead is negative z.
- Three lanes, −1, 0 and 1, each 2.35 m apart.
- A place lasts 420 metres. Only the place he is in and the next one are kept in memory, so more places don't make the game heavier.
- The order is shuffled. No place comes back until he has been in all of them, even over several runs.

| Number | Christmas place |
|---|---|
| 0 to 5 | village, forest, lake, workshop, ginger, rainbow |
| 6 to 10 | station, market, toys, bay, cocoa |
| 11 to 15 | pass, fireside, farm, roofs, garden |

Use these numbers with `look(8)` in `/?bot` to jump there.

## A place

An entry in `places.js` or `places2.js`:

- `id`, `name`, `sub`: the name and the line under it. `tune`: a melody from `src/tunes.js`
- `sky`, `disc`, `stars`, `night`, `aurora`, `fog`, `near`, `far`: the air
- `sun`, `hemi`, `lamp`, `rim`, `amb`: the light
- `road`, `ground`, `bed`, `vbed`, `wet`, `spark`: what he runs on and what lies beside it
- `build(b, G, v)`: the scenery, for three stretches of 30 metres (`v` is 0, 1 or 2), z from −15 to 15. `kit.js` has houses, trees, lamps, fences and sweets to build with

Then tell `USE` in `index.js` what stands on the road there: some `low`, some `high`, some `tall` and some `movers`. And give it three or more lines in `PLACETALK` in `words.js`.

What makes a place good:

- You know where you are within a second. One big idea, repeated in different sizes.
- One main colour of light, different from its neighbours. Compare it with `node tools/dev/play.mjs` pictures of others.
- Something high, something in the middle and something low on both sides, and an open view in the middle.
- The road stays quieter than the sides. Obstacles, treats and light on the ground must stand out against it.
- Things that hang over the road are at least 8.4 m high (`HANG`), or they hit the camera on a tall phone.

`node tools/dev/weigh.mjs phone` lists how heavy each place is. A new one should not be the heaviest. `node tools/dev/budget.mjs phone` says whether everything is within the limits.

## An obstacle

An entry in `obstacles.js` or `obstacles2.js`, with several `shapes` so that it doesn't look the same every time.

| `kind` | How to get past | How it must look |
|---|---|---|
| `low` | jump | lower than about 1.15 m, and clearly something to hop over |
| `high` | slide | hangs, with an open gap under it that you can see from far away |
| `tall` | go round | at least 2.5 m high, wide, no gap below |

**People judge by the height they see.** Something 1.8 m high that can't be jumped feels like a bug, and players said so. Check a new shape from the running camera, not from the side.

- `bark`: what a bark does. `'burst'` leaves treats, `'smash'` breaks it, `'run'` is for animals, which leave by themselves. **Give it to about four of every five obstacles**: points come from barking too. Underfoot had it on 9 of 47 at first, runs lasted as long as anywhere and still brought a quarter fewer points. Things that can be barked at show WOOF!
- `shards`: the colours of the pieces
- `mover`: it comes towards him, and this names the way: `reindeer`, `penguin`, `roll`, `train`, `hop` or `comet`. How fast each goes is in `src/main.js`
- `animal`: it steps aside and is never broken. Nothing in this game hurts an animal

An obstacle fills one lane, about 2.1 m. After adding one, run two checks in `/?bot`: `heights()` lists every shape whose height misleads, and `fairness(300)` finds rows where the star's lane is blocked. Both should find nothing. `zoo(0, ['gifts', 'snowman:1'])` lines obstacles up to look at them; `:1` picks the shape.

## Presents

`powers.js` has the seven presents: scarf (the next bump doesn't count), dinner (all hearts), flight (7 s), sack (treats count double, 12 s), sleigh (through everything, 6 s), magnet (11 s) and globe (slower world, 7 s).

They stand in rainbow light, float and turn. **A present may not be made of anything that is also an obstacle**, because a player who hesitates runs into the next thing. That is why the sleigh is a golden ticket on the road and not a sled.

## Between the obstacles

- **Events**: Santa flies over and drops treats, a snowstorm, wind, black ice. Getting through one gives 250 points.
- **Near miss**: passing close to something gives 25 points times the multiplier.
- **Multiplier**: grows by one for every 25 treats in a row without a bump, up to 5.
