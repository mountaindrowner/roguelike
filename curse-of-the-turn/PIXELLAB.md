# PixelLab: what it can do for this game

Notes on PixelLab (the pixel-art generator behind our characters, icons and animations): every tool its API offers, what we've used, and what each one could do for *The Curse of the Turn*. Source: PixelLab's own API reference (`api.pixellab.ai/v2/openapi.json`), read December 2026.

Our plan is **Tier 3 (Pixel Architect)**: 10,000 generations a month. About 468 were left on 2026-12-18 after the test batch, before the monthly reset.

**Everything made so far is in `library/pixellab/`** (30 December 2026): a page with every character, monster, icon, prop, effect, hand and sound, used or not, with the words each was asked for with. It is on the web as the private artifact "PixelLab library" (https://claude.ai/artifact/VGBPwhAc21JLyuvr8mHFPR). After adding characters, put their names in `tools/pixellab_library.py`, run it, and send `dist/pixellab/` up. It replaces the old viewer in `art/viewer/`. Look there before making anything new: 32 finished monsters are waiting.

---

## Decisions (2026-12-18)

| Tool | Decision |
|---|---|
| VFX | **Adopt.** Ability effects, hits, the curse. |
| Objects (and object animations, states) | **Adopt**, for specific items and props. |
| Sound effects | **Adopt.** |
| Character states | **Adopt.** Still (stone) versions, variants. |
| Edit animation | **Adopt.** Status effects across whole animations. |
| Transfer outfit | **Adopt.** Reskins and elite variants. |
| Interpolation | **Adopt.** In-between frames for signature moves. |
| Music extras (loops, style helper) | **Probably**, with the soundtrack. |
| Equipment (paperdoll) | **Adopt, after the test.** |
| Skeleton posing | **Later.** Try it when a move can't be prompted right. |
| Tilesets | Not discussed yet. |

## Test batch results (2026-12-18)

All of it is in `art/pixellab_batch4/` (raw files and `ids.json` with the PixelLab ids), and on the viewer's **Cellar Kit** page (`art/viewer/gallery.html`). About 300 generations spent; **468 left** before the reset.

| What | Real cost | Verdict |
|---|---|---|
| Paperdoll base | 10 | Works. A clean bare version of the warrior in all 8 views. |
| Take the outfit apart | 26 | Works: 9 slots (trousers, boots, breastplate and tabard, belt, gloves, pauldrons, hair, sword and shield). The trousers are partial where the tabard covered them. |
| New equipment item | 6 each | Works. Leather jerkin and steel helm look right in every view. |
| Recolour an item | free | Works, but changes the item's **main** colour (the blue tabard went gold, not the steel). |
| **Fit items to an animation** | **about 4 per item, per direction, per animation** | Layers stay aligned through idle and walk. This is the expensive part: one new item on 10 animations × 4 facings ≈ 160. |
| Base animations | 1 per direction | The bare base needs its own animations before items go on. |
| Objects at 64px | 10 for 16 props | Excellent. Asking for 8 gave 16: the 8 plus 8 related extras. |
| Objects at 128px | 10 for 4 | Excellent (Rat King's throne, open chest, hoard, cheese wheel). |
| VFX, lite | 1–2 each; changes about 1 | Good for slashes, hits, rings, portals, clocks, auras. Poor for crowds (a rat swarm came out tiny twice). Ask for things that **fill the frame**. |
| Sound effects | 1–3 each (longer clips cost more) | 16 made, WAV. |
| Character state (stone) | 10 each, all 8 views | Excellent. Ready to replace the grey tint for Still townsfolk. |
| Edit animation | 10 per 8-frame clip | Excellent for status looks (frozen, poisoned) and elite variants. |
| Transfer outfit | 10 per 8-frame clip | Reskins armour and clothes, but keeps what's held (sword, shield). Good for variants; **can't turn one class into another**. |

**What this means for visible gear.** Visible armour is possible but costs about 160 per new item across a full set of animations, so roughly 60 items a month on our plan. Proposed: a small set of looks per slot (for example 3 chest pieces, 3 helms, 2 capes), each with free recolours for tiers, rather than a different look for every drop. Weapons stay tied to the job.

## Plan: equipment you can see (paperdoll) **[to test]**

PixelLab has an **experimental equipment system**, so the hero can wear different armour and weapons that actually show in every direction and animation.

**How it works**
1. **Paperdoll base.** From a finished character (our blue-tabard warrior), make a bare version of the same person: underwear, barefoot, bald. (`create-character-state` with `paperdoll_base`)
2. **Take the outfit apart.** The clothed character's outfit is split into separate items, each in its slot (breastplate, tabard, boots, sword, shield…). (`equipment/take-apart`)
3. **New items from a description.** For example "leather jerkin", "horned helm" or "blue cape". Each item is drawn on every view as its own transparent layer. Hair, hats and back items get room above the head. (`equipment/items`)
4. **Wear or take off.** Items go in slots; a dress takes off top and trousers. Free.
5. **Fit items to animations.** Each item is fitted to each animation, every direction and every frame, as its own layer. (`equipment/animations/{id}`)
6. **Recolour for free.** A copy of an item in new colours, carried across its rotations and every animation, with nothing redrawn. Good for tiers (iron, steel, gold) and rarity.
7. **Hair under hats.** Redraws the hair so it sits under a helmet's rim instead of poking through. (`equipment/fit-hair`)
8. **Export.** The dressed character, the bare body, and every item as its own layer, aligned pixel for pixel, plus `outfit.json` giving the stacking order. Free.

**In the game:** stack the layers for whatever the hero has equipped. Our frame cutter already puts every frame on one shared anchor point, so this is mostly packing more layers and drawing them in order.

**Design rule (proposed):** armour (body, head, cape, boots, gloves) swaps freely. **Weapon type stays tied to the job**, because a bow needs a different attack animation from a sword, not just a different layer. Weapon upgrades show as recolours, or as new items of the same type (a longer sword, a spiked shield).

**Unknowns the test must answer**
- What each item really costs. The cost is reported when an item is made, and grows with items × animations × directions.
- Whether the bare base needs all its animations made again before items can go on.
- Whether layers hold together through big motions (attack swings, the shield-tap fidget).

**The test:** the base, take the warrior's outfit apart, one new armour set and one recoloured variant, fitted to idle and walk in the four views we use (S, SE, NE, N). Review in the viewer before going further. Expected cost: a few dozen generations.

---

## Every tool, and what it could do for us

### Characters
| Tool | What it does | Used? | For us |
|---|---|---|---|
| Create character, Pro (`create-character-pro`) | A character from a description, in 8 directions, on a body template (human, cat, dog, bear, custom), styled after a reference character. | **Yes, all 39 new characters** | Main character tool. |
| Create character v3 (`create-character-v3`) | 8 directions from a description, or by rotating a south-facing sprite you give it. Can make a paperdoll base. | Not yet | Turn a hand-drawn or edited sprite into a full 8-direction character. |
| 4-direction character (`create-character-with-4-directions`) | South, west, east, north, and the only tool that draws an **oblique** view. | No | Only if we change camera angle. |
| Character state (`create-character-state`) | Apply a text edit to a character in every direction at once ("wounded", "wearing a hood", "turned to stone"), saved as a linked variant. | Not yet | **Still (stone) versions of NPCs**, night or corrupted versions, a hero after the curse. Can keep the original palette. |
| Rotations (`generate-8-rotations-v3`, `rotate`) | Make the other directions from one picture. | No | Fixing a single view. |

### Animation
| Tool | What it does | Used? | For us |
|---|---|---|---|
| Character animation (`characters/animations`) | Animate a stored character from a template ("walking", "idle breathing") or a description, one direction per job. About 1 generation per direction. | **Yes: every clip, every facing** | Main animation tool. |
| Edit animation (`edit-animation-v2`) | Apply one text edit to a whole animation and keep it consistent: "add a red cape", "make it glow blue". | No | Status effects as art: **frozen, burning, poisoned, stone creeping up**, a glowing Hour-Stone gauntlet. |
| Transfer outfit (`transfer-outfit-v2`) | Put the look of a reference image onto existing animation frames. | No | Reskins: the same walk on a new costume or monster variant (elite rat, golden rat). |
| Interpolation (`interpolation-v2`) | Draw the in-between frames between two key poses. | No | Smooth custom moves (Whirlwind, a boss's special) from two hand-picked poses. |
| Skeleton animation (`estimate-skeleton`, `animate-with-skeleton-v3`, beta) | Find a sprite's skeleton, then pose it frame by frame. | No | Exact control of a signature move when text prompts go wrong. |
| Animate with text (`animate-with-text-v3`, `animate-pixminimax`) | Animate a loose image (not a stored character) from a description. | No | Props and creatures we didn't make as characters. |

### Objects (props, items, buildings)
| Tool | What it does | Used? | For us |
|---|---|---|---|
| 1-direction / 8-direction object (`create-1-direction-object`, `create-8-direction-object`) | A prop from a description. 10–25 generations. | No | **The cellar Knot's props**: millstones, sacks, rat nests, the Rat King's junk throne. Chests, doors, levers, traps. |
| Object animation (`objects/{id}/animations`) | Animate a prop ("v3" mode is cheaper and usually better). | No | Chests opening, levers, torches, the clock tower's hands, a Knot's portal swirling. |
| Object state (`objects/{id}/states`) | A text edit of a prop, saved as a variant. | No | Broken, burnt, Still or overgrown versions of the same prop. |
| Expand rotations (`objects/{id}/expand-rotations`) | Draw the other 7 directions of a 1-direction object. | No | — |

### Images, editing and style
| Tool | What it does | Used? | For us |
|---|---|---|---|
| Generate image, Pro (`generate-image-v2`) | 64 variations of a small image from a description, with style and subject references. | **Yes: the 65 icons** | Icons, item art, portraits. |
| Generate with style (`generate-with-style-v2`) | New art matching the colours and shading of reference images. | No | Keeping every new asset in our house style. |
| Pixen, Pixflux, Bitforge (`create-image-*`) | Single images with style, palette, outline and detail controls; up to 512×512. | No | Larger pieces: title art, map vignettes, chapter cards. |
| Edit images (`edit-images-v2`), inpaint (`inpaint-v3`) | Edit a picture with text, or repaint one area. | No | Fixing a bad frame or detail without remaking the whole animation. |
| Image to pixel art (`image-to-pixelart-pro`) | Turn any picture into clean pixel art; finds the right size by itself. | No | Turning concept sketches into usable sprites. |
| Save to asset (`save-to-asset`) | Write an edited picture back into a character, object, tileset or equipment item. Free. | No | Hand-fixed frames go back into PixelLab, so later animations use them. |

### Worlds
| Tool | What it does | Used? | For us |
|---|---|---|---|
| Tilesets (`create-tileset`) | A full set of seamless top-down tiles joining two terrains (16 or 25 tiles), from descriptions. | No | **Knots' floors and walls**: damp brick to dirt for the cellar, moss to rot, ash to glass. Our current ground is painted in code. |

### Effects and sound
| Tool | What it does | Used? | For us |
|---|---|---|---|
| VFX (`vfx`) | Animated pixel effects from a description, built around a sprite if you give one: explosions, slashes, auras, spells, fire, lightning, hits, pickups. | No | **Ability effects** (Whirlwind, Time Bolt, Stasis, Rewind), hit flashes, Turn-Stone undo, the stone curse creeping. Our effects are drawn in code today. |
| Music (`music`, `music/{id}/loop`, `music/improve-style`) | Songs from a style description; looped versions with exact loop points (instrumental only); a helper that turns a short idea into a full style. | **Yes: intro takes A–F** | The soundtrack. Waiting on your pick of take. Looped versions suit area themes. |
| Sound effects (`sound-effects`) | One sound per request: hits, footsteps, creatures, UI clicks, ambience. | No | Replacing our synthesized sounds with real ones: rat squeaks, clock ticks, shield bashes, the bell. |

---

## Suggested uses, in order of value
1. **Equipment test** (above), because gear you can see is a big part of the RPG layer in SYSTEMS.md.
2. **Cellar Knot**: a tileset (damp brick and dirt), objects (millstones, sacks, nests, the Rat King's throne), and VFX for the Rat King's attacks.
3. **Still versions** of NPCs via character states, replacing the grey-tint filter.
4. **Ability VFX** for the 24 existing abilities.
5. **Sound effects** pass.
6. **Music**, once a style is picked.

## C06 batch (29 Dec 2026)

Twelve characters for the north: `linn`, `prior`, `stonemonk` (idle, walk, attack), the fox, the guard, the teacher, three townsfolk, a kneeling monk and two bell students. Buildings and furniture are our own 3D models. The account showed **952 of 10,000 generations left** on 29 Dec.

## C07 batch (30 Dec 2026)

Twenty-eight characters for the coast: Sella, Dema, the packet's crew, the potato village, the tow crews (their `attack` clip is the fall to one knee), the dockhand, the pie seller, the retired pilot, the wet boy and his father, the reed stalker, the abbey's sick, and the two clerks of the Lost Glimmer. **347 generations.** Boats, houses and props are our own 3D models.

## C08 batch (30 Dec 2026)

Twenty characters for the Western Stair and Hollowhearth: Beren, the girl's father, the grazer, three apprentices, four of the queue, the cook and a kitchen hand, the gauge hand (`attack` is the faint), the mother with the baby, the father, the boy at the tube (`attack` is the shout), the old man with the bird, the air clerk, the liftman and the laundry girl. **251 generations**, of 300 allowed. The stair, the city, every room and the attendant itself are our own 3D models.

## C09 batch (30 Dec 2026)

The Master of Seconds, made with the last of the month's generations, and three miners, two handlers, the wages clerk, the freight clerk, four of the crowd and four people of Hemmer's Rest. The mine's monsters are four of the finished ones that had not been used: gear-mite, wind-up soldier, pendulum automaton, cuckoo turret. **6 generations are left.** The mine, the forge, the receiver, the houses and the cage are our own 3D models.

## C10: stand-ins, not PixelLab (31 Dec 2026)

Nineteen people for Emberstead were made here by `tools/standins.py`, from the frames of finished figures: the bath attendant, the auctioneer, the miner, the weighing clerk, the jeweller, the stoker, the queue, two pilgrims, three bathers in robes, two bead children, and the two boys (wet, and in each kind of coat). **To make for real when the generations renew.** Their names are in `CAST` in that script. They are left out of the PixelLab library page.

## C11: stand-ins, not PixelLab (31 Dec 2026)

Made here, to be made for real when the generations renew: the people of the Bellows (the forewoman, the woman with the spoon, the towers, in `CAST` in `tools/standins.py`), and three from `tools/beasts.py`: the scarred drake (`drake`), the hundred seated stone people (`sitters`), and Rauth at his real size (`rauth`), which is cut into seven layers so that jaw, claws, wings and neck can move. A replacement for Rauth needs the same seven layers.

## C12: a stand-in, not PixelLab (31 Dec 2026)

**Orris** (`orris` in `tools/standins.py`): grey hair, a long bottle-green coat with every button one hole out, a leather case with a torn strap. To be made for real when the generations renew, seated and standing; the seated stone one in Heartfall is cut from the same figure by the game. Everybody else in the chapter had a figure already.
