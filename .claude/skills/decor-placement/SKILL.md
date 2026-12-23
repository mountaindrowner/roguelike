---
name: decor-placement
description: Rules for where decorations and clutter go in The Curse of the Turn (barrels, sacks, stumps, cobwebs, kits by props, tree accessories, room furnishings). Use when adding, moving or reviewing any decoration, clutter sprite or tree accessory in curse-of-the-turn, or when a scene looks cluttered, random or obstructed.
---

# Decoration placement

Every decoration in `curse-of-the-turn` is put down by a **rule** that names what it leans on or serves.
There is no free scatter. The code is `src/89c_decor.js`. All clutter goes through `dput()` or `dcluster()`,
and `decorAudit()` checks the result.

## The global checks (every placement, in `dput`)

| | Rule | Why |
|---|---|---|
| G1 | Never on reserved tiles: paths and bridges, exits and their four neighbours, spawns, a door and the two tiles in front of it, items and chests and the tile in front, NPC homes, crops and puzzle plates, water. | Anything you walk to or use stays readable. |
| G2 | Never in a **walking lane**: the shortest routes from each point of interest (exits, doors, NPCs, chests, used props, spawns) to its three nearest neighbours, plus the paths. | Clutter never sits where people would walk. |
| G3 | Footprints never overlap each other or another thing's base. The only exception is a thing's own anchor (kits, leaning stock). | Nothing clips into anything. |
| G4 | The same sprite stays two tiles from itself unless it is in the same cluster. Clusters are 1–3 pieces. | Variety, and no stamped look. |
| G5 | Each 8×8-tile region holds at most `2 + 7×(1−tidiness)` groups. | Tidy places look tidy. |
| G6 | A one-tile clear ring around focal props (well, board, stall, shrine, bell, sealed door, sign, clock tower, cauldron, toll gates, mill, cart, throne). The prop's own kit is the only exception. | Interactive things stand clear. |
| G7 | It has to suit the place: hay only where animals live, glowcaps only in the Capwood, cobwebs only where nobody sweeps. | Context makes it believable. |
| G8 | Tall pieces go against the wall or corner and small ones in front, a pixel or two forward. Mirror for variety (not text or faces). | Composition reads as stacked by hand. |

**Tidiness** (`TONE`): hall .95, inn .7, town .6, grove .5, road .45, Capwood .3, keep .2, clockholes .1.
It scales the density caps, the wood-edge budget, cobweb odds and loose wall clutter.

## The placement rules (each placement is tagged with its rule)

- **R1 building corner**: each house kind has a themed set (`BSET`) for its trade. The tallest piece goes in the corner and the rest step toward the door.
  - The door strip (`BDOOR`) is never crossed.
  - Features painted on the sprite (`BRES`, such as the long house's pumpkins) are stepped over.
  - If the front is full, the set goes out along the side wall. Tents and the forge always go there (`BOUT`).
  - A pet (`BPET`) sits just beside the door, never in it.
- **R2 kit**: what a prop is used for leaves traces at its foot (`KIT2`), for example offerings at a shrine, sacks at a mill, or stools at a table. A kit is one cluster, may stand in its prop's G6 ring, and is exempt from G4 and G5.
- **R3 camp**: the fire sits two to five tiles off a toll gate, off the lanes, and in sight of what it guards. The bedroll and stores go behind it; the bones and skull go to one side.
- **R4 wall run**: only in stone places (keep, caves, clockholes). Stores go into corners and the ends of wall runs, and only where the room is at least three tiles deep with room to walk past. One cluster per five tiles of wall. The sets come from `WKIT` and depend on the biome.
- **R5 corner web**: a cobweb goes in an upper inner corner with chance `1 − tidiness`. Never over a door or an exit.
- **R6 wood edge**: these go where trees meet open ground, off lanes. They are Poisson-spaced at least seven tiles apart, with a budget of about candidates ÷ 12 × (1.25 − tidiness).
  - Near a lane, a stump: someone cut it.
  - Near water, a mossy rock.
  - Otherwise, a fallen log.
- **R7 authored**: things placed by hand (`LIVED`, `INDOOR`): washing lines, the chopping block, the scarecrow, room furnishings. They are still checked. If they fail, they may shift up to 12 px sideways (`dnudge`). Otherwise they are dropped and logged.
- **R8 trees**: at most one trunk accessory per tree, plus a nest in the canopy.
  - Bird boxes go within six tiles of a home, and no more than three.
  - Nests need lane distance of at least 3, with at most four.
  - Knot holes go in dense, quiet wood, with an owl only if lane distance is at least 4.
  - Ivy and fungus go where it is damp (water within three tiles) or deep.
  - A sawn stub goes beside a lane.
  - In the Capwood, glowcaps only grow on damp or deep trees.
  - One rope swing per village, near a home, over open ground.
- **R9 growth**: only where a place asks for it, with `grow:[[mix, x, y, w, h, thickness]]`. The mixes are in `KTGROW` (`src/90j_green.js`).
  - Plants seed in drifts of one kind, thick in the middle. A drift is one cluster.
  - It runs last, so it fills in round everything else.
  - G1–G3 apply in full: paths, doorways, lanes and other things stay clear. G4 and G5 do not, because the mix sets its own thickness.
  - Trees marked `plain` (palm, bamboo, weeping, crooked) get no R8 accessories.

## Adding a decoration

1. Draw the sprite: add it to `LVA` in `src/89b_assets.js`, or put it in its own file the way `89d_skull.js` does.
2. Give it a footprint in `DFOOT`: `[width, depth, height]` in px. The height sets the order within a cluster.
3. Decide which rule places it, and add it to that rule's table (`BSET`, `KIT2`, `WKIT`, `LIVED`/`INDOOR`). Write a new `ruleX()` only if none fits, and say in a comment what it leans on and why.
4. Never `clutter.push` directly. Use `dput(name, x, y, {rule, ...})` for a single piece and `dcluster(names, x, y, dir, opts)` for a group.
   - `own`: the anchor whose base it may touch.
   - `kit`: an R2 kit piece.
   - `lean`: may stand against a building or prop.
   - `lane`: may stand in a lane.
   - `allow`: a list of reserved codes it may sit on.
   - `wall`: a wall decoration, which skips the ground checks.
   - `ghost`: reserve the space but draw nothing.

## QA

- `decorAudit()` in the console gives:
  - `placed`;
  - `unruled`, which must be 0;
  - `violations`, which must be empty;
  - rejections, grouped by reason.

  `DECO.log` lists each rejection with its rule and position. `DECO.trees` counts the tree accessories by reason.
- Open the game with `?decor`, or set `DECOR_DEBUG=true`, to show the overlay:
  - lanes in blue;
  - reserved tiles in red;
  - footprints in green, and prop and building bases in white;
  - refusals as red crosses.
- Before shipping, screenshot every outdoor map, the hall, the inn and one clockhole, by day and at night. Look for three things: a doorway or path that clutter crowds, a repeated sprite, and a corner where the scene looks empty.
