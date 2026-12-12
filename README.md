# roguelike

## goblin-town/

`goblin-town/index.html` is a tiny, self-contained recreation of the goblin village from the trailer: one HTML file, no assets, every sprite drawn in code. Open it in a browser.

The layers, from bottom to top:

1. **Low-res buffer.** The game renders at about 250×165 px and is scaled up by a whole number with `image-rendering: pixelated`.
2. **Ground.** A pre-baked canvas: two octaves of value noise plus per-pixel dither over an olive grass ramp, and dirt paths built from distance-to-segment with noisy, darkened edges. Tufts, flowers and pebbles are baked into it, and the world edges are darkened.
3. **Shadows.** Pixel ellipses under every object and character.
4. **Y-sorted sprites.** Buildings, trees, props, goblins and the Boss are drawn in order of their feet. Every sprite gets an automatic 1-px dark outline pass. Fire, banners and the cauldron have 3 to 4 baked frames.
5. **Particles.** Chimney smoke, forge sparks, build dust and hammer sparks.
6. **Grade and light.** A warm `multiply` wash, then additive light sprites with stepped falloff (lanterns, forge, cauldron, crystal, windows) that flicker.
7. **Ambience.** Parallax dust motes and blinking fireflies.
8. **Vignette.**
9. **DOM UI.** A wood-framed resource HUD, world-anchored prompts ("E Talk to Glorzz", "hold E: go inside"), name and speech labels, the tabbed build menu, the "Who works where" jobs panel, and the King's dialogue.

What the systems do:

- **Building.** You pick a blueprint and place it. Its cost turns into a list of material pieces. Idle goblins walk to the stockpile, carry one piece at a time to the site, then hammer. The building rises from the bottom up in 3-px rows behind scaffolding.
- **Jobs.** Workers stand at their building and fill its progress bar, which pays out a resource. The Smelter uses up stone to make gold.
- **Growth.** Homes add capacity. A new goblin crawls out of the burrow every 18 s if there's a free bed and 2 food.
- **Roar (Q).** Shakes the camera, sends out rings, and makes nearby goblins answer and work faster for 6 s.
- **Hall interior.** Hold E at the Hall door to fade into a fire-lit room.

## goblin-town/gallery.html

This is an environment kit: every tree, building and prop from the trailer, grouped by area. The areas are the goblin village, blossom grove, Mistlands, mushroom wood, Cindermaw's lair, puzzle caves and hidden rooms, and the drowned temple. Each area opens with an animated scene, with its own lighting and particles, followed by a sheet of the individual sprites.

`gallery.src.html` is the source. A build step puts the sprite code shared with `index.html` in place of the `/*SPRITES*/` marker and writes the result to `gallery.html`.

## goblin-town/world.html: the 2.5D rebuild

The trailer turned out to be 2.5D: a tilted perspective camera over a textured ground plane, upright pixel sprites, walls built as real blocks, grass tufts that stand up, point lights and fog, all rendered at low resolution and scaled up. `world.html` rebuilds that with Three.js r128 (loaded from cdnjs). It has eight walkable areas and a procedural soundtrack with ambience for each area. Build it with `python3 goblin-town/build.py`, which assembles `world.html` and `gallery.html` from their `.src.html` templates plus the shared sprite code.

`goblin-town/compare/` is a page that puts trailer frames side by side with the flat and 2.5D versions. It also includes the skull and grass close-ups and the soundtrack analysis.
