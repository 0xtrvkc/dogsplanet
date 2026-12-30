# What went wrong, and what was decided

Short, so that nobody has to find it out twice.

## What the game is

- **A happy place for real dogs.** They run because they love it. Nothing hurts them, no animal is harmed, and every ending is a good one.
- **Free, for fun, never for sale.**
- **One difficulty.** Everybody plays the same game, so the scores mean something.
- **Performance is rule number one.** When a picture and the speed want different things, the speed wins. [performance.md](performance.md)
- **Never an old model in a new theme.** With many themes, one gong too many makes them all feel the same. [worlds.md](worlds.md#never-use-an-old-model-in-a-new-theme)
- **From 29 December 2026 a new theme is calm, has sixteen really different places, and half of them are at night.** Older worlds stay as they are. `tools/dev/looks.mjs` was tried on all of them: the first Lullwood, which looked like one place sixteen times, is 0.46 alike in grey, its first rebuild 0.14, Christmas 0.19, Magic World 0.23 and Land of Smiles 0.30. So the limit is 0.30. The limits for brightness lie round the Lullwood that was calm enough. They are taste and one person's eyes, not a law of nature. [worlds.md](worlds.md#calm-to-look-at-all-different-half-night-and-half-day)
- **Many themes, one planet.** Christmas is only the first. A new theme changes everything around the dogs, never the dogs or the rules. [worlds.md](worlds.md#a-new-theme-changes-everything)
- **One file that works without internet**, and a website made from the same source.

## Mistakes worth remembering

| What happened | What to do |
|---|---|
| Dogs looked like toys: ears too thin, eyes like beads, colours too bright | Measure in photos. Colours darker and greyer than in the photo. [dogs.md](dogs.md) |
| Runs never ended, because the danger stopped growing | Speed and spacing keep changing until far out. [difficulty.md](difficulty.md) |
| A change to the dogs broke the menu while runs were fine | Always open the menu too, and read the console |
| Some obstacles looked low enough to jump, but were not | What counts must match what people see. [worlds.md](worlds.md) |
| Power-ups looked like obstacles | Rainbow light and their own shapes, only for good things |
| A close-up of a dog's face made the game slow | Fur costs per dot on the screen. Keep the camera back |
| Speed tests gave a different winner each time | Let the old and the new version take turns: `tools/dev/race.mjs` |
| 32 simulated runs said nothing about balance | At least 100 for each dog |
| Work started from an old copy lost newer changes | Start from the newest `main`, and build again after merging, before testing |

## Why it is built this way

- **No pictures of dogs in the game.** Bodies are sculpted by code, about 170 KB each, so nobody's photos are in a public repository, and the dogs can move.
- **No framework.** One page, one canvas, and a few panels in HTML.
- **Only the chosen dog is loaded at the start**, so twenty dogs start as quickly as one.
- **Scores are a file on GitHub** and not a database. That is enough for friends and costs nothing.
- **Gluta Story is a gift from a fan.** It says so everywhere it appears: the section is called Fanmade Gluta Story, and a note from the fan opens the first time somebody goes there (`#fanNote`, with an address for Gluta Story to write to). It uses none of their photos, logos or recordings, and it comes out if they object.

- **One page for each world**, and not one page with all of them. A new world can't make an old one slower, and the single files still work offline.
- **The worlds stand on the menu itself, as pictures.** They were behind a small button that looked like all the others, and there as little planets that looked alike. A postcard of a real place shows at once what each world is, and costs nothing to draw.
- **Magic World is an original wizard school for dogs** and takes nothing from a known book or film, because the game is public.
- **The four houses use classic school colours** (red and gold, green and silver, blue and bronze, yellow and black) because the owner wanted them to be recognised, but the names and signs are our own: a nose, ears, paws and a tail.
- **Land of Smiles is made of what Thai people really have at the corner**: neon in Thai and Chinese, red soda for the spirits, zebra statues, lottery tickets, a yadom. The jokes come from there and not from a travel brochure. Religion and the royal family stay out of it.
- **Lullwood is calm on purpose.** It was asked for as peaceful and surreal, with forest, flowers and animals. So its strangeness is in size, place and weather and never in anything scary, its songs are lullabies that keep walking, and nothing in it chases him except hedgehogs. Whales in the sky came before foxes with hats: one impossible thing in each place reads better at running speed than ten.
- **Lullwood's road and sky were turned down on 29 December 2026.** On a phone its road measured 75 of 100 on average and 29% of the picture was nearly white; the three older worlds have 58 to 66 and 12 to 17%. Now it is 55 and 2%. What was read: pictures with more light and dark in them are [more comfortable](https://www.macs.hw.ac.uk/texturelab/files/publications/perceptions/The_Effect_of_Luminance_and_Contrast_on_Visual_Discomfort_and_Clarity_in_Display_Screen.pdf) and [more beautiful](https://pmc.ncbi.nlm.nih.gov/articles/PMC11339329), while [strong contrast between colours](https://pmc.ncbi.nlm.nih.gov/articles/PMC2941908) and [patterns of middling size](https://repository.essex.ac.uk/16128/1/2015-229.pdf) are tiring. So light and dark do the work, colours on the road are dull, and the blotchy road surface (15) is gone from this world. Things that matter should stand out [at least 3 to 1](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102) where they are large; this was not measured for each obstacle, so the light under them stays.
- **Lullwood is sixteen real forests, each with one impossible thing, since 29 December 2026.** It took three versions. In the first, all places shared a path and a flat ground and looked alike. In the second, each had another road (a whale's back, a quilt, the moon), and it looked weird and not like a forest. Names, songs, lines and obstacles stayed the same. What was read for the third:
  - A forest is recognised by [an enclosed space with upright lines behind it](https://people.csail.mit.edu/torralba/courses/6.870/papers/IJCV01-Oliva-Torralba.pdf), before anybody sees a single tree. Max Ernst painted his forests as [a wall of trees, a disk of sun and a bird](https://www.guggenheim-venice.it/en/art/works/the-forest/).
  - Dreams are believed when [the details are real](https://theartstory.org/amp/movement/surrealism/). Magritte changed one thing in an ordinary view, such as [day above and night below](https://www.artgallery.nsw.gov.au/learn/learning-resources/magritte/the-invisible-world).
  - Forests in games need [trunks in clusters, a grown-over floor and detail at the feet of the trees](https://www.gamedeveloper.com/art/art-tips-for-building-forests), and [few kinds of tree with layers of coloured haze](https://www.pcgamer.com/uk/why-less-is-more-when-it-comes-to-firewatchs-beautiful-trees/). Light belongs [in spots on a plain ground](https://www.creativebloq.com/digital-art/how-depict-forest-light-31619667).
  - Several of the forests exist: [bent pines, drowned trunks and bark in all colours](https://www.discoverwildlife.com/plant-facts/trees/weirdest-forests-worldwide), and [a wood of bluebells](https://www.brusselstimes.com/art-culture/217614/belgiums-blue-forest/).
- **Underfoot is made of ordinary things and nothing else.** It was asked for as a small dog in a big world, running through a table, a garage, a kitchen and a crowded street like a bug. A thing at the wrong size is only funny when it is right in every other way, so nothing here is magic, and the dogs keep their size on the screen: the world grows round them.
- **Time Travel has long ago and far ahead, and nothing in between.** That was the wish: far future or far past, but not right now. The story says why: he ate the cookie that said NOW. So nothing in it is near the present, and the only things from today are the ones that got lost (a deckchair, an exit sign, a garden gnome), because a thing in the wrong age is the joke of every place. The long ago is the one from picture books and not from lessons.
- **Head to Toe is one body, and it is yours.** It was asked for as dogs that run in, on and at the parts of a human body, inside and outside. A tour of organs would be a school book, so the places come from what people say (butterflies in the tummy, a frog in the throat, second thoughts), and nothing hurts, bleeds or has a face. A giant nose for a “sneeze” ending was drawn and left out: from the side it looked like something else.
- **Salty Paws is an adventure of our own, and copies nobody.** A theme from a famous comic about a sea journey was asked for. Its characters, names, places, ships, flags and plot belong to the people who made it, and this game is public, so none of that is in here, also not in disguise. What people love about such stories belongs to nobody: friends, a big dream, freedom, an old riddle, somebody who stands up to a bully, and above all the arrival at one island after another that is nothing like the last. So the sea has a plug, a dog has pulled it, and every island has its own road, its own horizon and its own light.
- **A bump the shield takes names the shield of the world** (“Yadom took the bump.”). It said scarf in every world.
- **The dogs of Magic World wear a crooked star cap.** A starry neckerchief was planned, but from behind it would be hidden under the fur.
- **The home screen icon is a planet that is a dog, since 29 December 2026.** Choky's face is the planet, his collar is its ring, and Cony is the moon. Three small furry dogs were tried first and turned to noise at 60 points. What was read:
  - Players click and download more when a game icon looks [unique, realistic and stimulating](https://webpages.tuni.fi/gamification/2019/07/18/an-icon-that-everyone-wants-to-click-how-perceived-aesthetic-qualities-predict-app-icon-successfulness/) (569 people, 68 icons). One picture that is both a dog and a planet is the unique part.
  - Apple asks for [one core idea in few shapes on a plain background, and illustration instead of photos](https://developer.apple.com/design/human-interface-guidelines/app-icons).
  - Makers of pet games saw [a face turned three quarters, and strong contrast, win their tests](https://peakseldev.medium.com/how-to-design-top-converting-app-or-game-icons-for-android-6a6fa5b17937), and another studio [an open mouth](https://splitmetrics.com/customers/mytona-app-icons-halloween-update/). These are reports by companies, without sample sizes.
  - [A round face, a high forehead and big eyes](https://pmc.ncbi.nlm.nih.gov/articles/PMC4019884/) make dogs look cuter to children and adults.

- **Lanes can be missing, since 30 December 2026.** The owner asked for it, also from Temple Run: a cliff or a hole that fits the place, and a fall ends the run. It is the only thing that does so with hearts left. A full ring still saves him, because the owner wants it to work like that at the end of the road too. The scarf doesn't. He is fetched up again before the ending, because every ending is a happy one.
- **The road splits, since 30 December 2026.** The owner knew it from Temple Run. There a missed corner ends the run. Here it is a bump like any other, as the owner asked: it costs a heart, and a full ring saves him by itself. At first the star chose for him, and then there was no reason to choose. A corner is worth stopping for because each side is a place the player can read the name of. It is a real corner and not a bend, because two roads side by side would stand in each other's houses.

- **GitHub checks every change, since 29 December 2026.** It counts and plays, and only reports. The first thing it looks for is a name that doesn't exist: over all 56 versions of the game that found one mistake, the menu that stopped after Jinny's change, and no false alarm. The shuffle can be fixed for tests, because the same world gave between 288,000 and 361,000 triangles. Frames a second are not measured there, because those computers have no graphics card and their speed changes. [checks.md](checks.md)

- **The finished pages are downloads and no longer files in the repository, since 29 December 2026.** Every change in `src/` rewrote five pages of 8 to 10 MB. They were two thirds of the history, and people working at the same time clashed over them. Now GitHub builds them and publishes a release. A release costs nothing and has no limit on downloads; the website's host has one. The old pages stay in the history, because taking them out would break every link and copy. [checks.md](checks.md#the-downloads)

- **Six things for the eye that cost almost nothing, since 30 December 2026.** The owner asked for more wow without losing speed, and wanted all six ideas of the research: a rainbow wave (for an ability, a present and a new place), slightly richer colours, a camera that leans up to 1.5 degrees into a change of lane, a giant on the horizon of every place, something in the sky at round scores, and a new place whose light arrives with the wave.
  - Tried and left out: a glow over the whole picture on phones (23% slower), haze in the colour of the sun (it turned Whale Weather white), and shadows of clouds (the road only got darker).
  - The wave has pink where a rainbow has red, because red light on the road means dodge.
  - Who asked their device for less motion gets half of the wave and of the sky, no leaning, and giants that stand still.
  - While looking at it an old mistake turned up: four places without a sun in the sky had such a small one that some graphics cards painted the whole sky white. `ds>.004` in the shader of the sky ends that.

## Never checked

- The wave, the giants and the sky at round scores on a real iPhone.
- Frames a second on a real iPhone. A run to 100,000 points on an iPhone 15 felt smooth, but all numbers are from a computer that pretends to be a phone. Older phones were never tried.
- Safari's own habits with sound, and the address bar while playing.
