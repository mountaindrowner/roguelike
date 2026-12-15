---
name: skull-depth
description: Skull Depth, the layered-relief method that turned the flat giant skull into the 2.5D stone fossil, as a reusable tool for The Curse of the Turn (src/89a_depth.js). Use when a sprite looks flat, painted or lackluster and should read as carved, dimensional, layered pixel art (props, rocks, bones, statues, trees, ruins), or when the user asks for "skull depth", depth, relief or a 2.5D pass on an asset.
---

# Skull Depth

The giant fossil skull went from a flat drawing to a 2.5D carving by one change of method: stop painting
colours, start **building forms in a height field and lighting them**. That method is now a tool,
`curse-of-the-turn/src/89a_depth.js`, used by the fossil (`89e_fossil.js`) and the trees (`89f_trees.js`).

The fossil was rebuilt on the tool and matches the hand-written original pixel for pixel at yaw 0, 20 and -15.
If you change the tool, re-run that check (see "Verify").

## The rule

1. **Build forms, not fills.** Every part of the sprite is a raised form with its own height and normal:
   dome, lumpy dome, tube, plane or bump. They all go in one height field facing the viewer. Bigger height
   means nearer the viewer. Order the forms by nearness, not by draw order. Example: a tree's front domes are
   higher than its back domes, and a pine's upper tiers are higher than the skirt they overhang.
2. **Combine forms in three ways.**
   - **Raise:** the higher surface wins.
   - **Add:** a bevel, ridge, lump or cheekbone on top of what is already there.
   - **Cut:** a hollow with sloping walls, which gets a dark *cavity* material (sockets, nostrils, knot holes,
     the hollow under a crown).
3. **Put detail in the height, not in paint.**
   - Cracks are grooves with a dark side and a lit lip.
   - Pits are dents.
   - Crusts are raised and settle on up-facing surfaces: calcite on bone, snow on pine tiers, moss.
   - Leaf clumps are small bumps added onto a dome.
4. **Use one light, from the upper left** (`SKD.L = [-.62,-.58,.53]`). The shading normal is the form's own
   normal blended 55/45 with the height field's slope, so every layer edge and groove catches light.
5. **Shadow and occlusion come from the heights.** Higher layers cast shadows onto lower ones: march toward
   the light, and anything higher by more than the climb shades the pixel. Hollows and seams darken by how
   much the surroundings rise above them.
6. **Creases and lips mark the steps.** A form tucked under a higher one gets a dark crease (ramp tone 0).
   An edge that drops away gets a lit lip (a high ramp tone). A second-derivative guard stops curved slopes
   from making false creases.
7. **Add bounce light.** A mid ramp tone runs along the lower right silhouette of each form, from the ground.
8. **Quantise to the material ramps.** Each material gets 7 to 10 tones, dark to light (`SKD.ramp(keys, n)`
   makes one), with a light 4×4 Bayer dither (.45). Outline only the silhouette, in a dark that suits the
   material, not pure black.
9. **Optional finishing steps:**
   - **Turn** the solid with `sdTurn`: each column becomes a solid from its back surface to its face, yawed
     and redrawn nearest first, so side walls and inner socket walls show.
   - **Sink** it with `sdSink`: a heap of earth with damp staining, grass blades and half-buried stones.

## The tool (`src/89a_depth.js`)

| Call | What it does |
|---|---|
| `sdField(W,H)` | A field: `HT` height, `MT` material (-1 is empty), `NX/NY` normals, `FL` a free flag per pixel |
| `sdPut(F,x0,y0,x1,y1,f,mat,mode)` / `sdAll(F,f,mat,mode)` | Put a form. `f(x,y)` returns `[height,nx,ny]` or `null`. `mode` is raise (default), `'add'` or `'cut'` |
| `sdDome(cx,cy,rx,ry,hgt,base)` | A dome form for sdPut |
| `sdLump(F,{cx,cy,rx,ry,fl,nb,amp,seed,base,hgt,mat})` | A lumpy dome with a bumpy top and a flattened belly: clouds, canopies, boulders |
| `sdBump(cx,cy,rx,ry,hgt)` | A bump to `'add'`: cheekbone, knot, leaf clump |
| `sdSocket(F,cx,cy,rx,ry,depth)` | A hollow to `'cut'`, with sloping walls |
| `sdPoly(F,pts,depth)` | A polygon to `'cut'`: nostrils, notches |
| `sdTube(F,p,w,base,mat,ridge)` | A tube along a path `p(t)` with width `w(t)`: trunks, limbs, horns, ropes, pipes |
| `sdCrack(F,pts,depth,mat)` / `sdPits(F,n,mat,seed)` / `sdCrust(F,mat,ny,thr,scale,ox,[lift,k])` | Carved, weathered and settled detail |
| `sdTurn(F,yaw,zb,CX)` | Turns the solid. Returns texture coords `{TU,TV}` that stay stuck to the surface |
| `sdShade(F,o)` | Lights the field: shadow, occlusion, creases and lips, bounce, ramps, outline. Returns `{px,lv}` |
| `sdSink(px,F,{cy,exclude})` | Buries the base in earth |
| `sdCanvas(px,W,H)` | Turns the result into a canvas |

`sdShade` options:
- `ramps` maps material to tones; `ramps[0]` is the fallback.
- `cavity` is the hollow material id (default 4).
- `tex(c)` is a per-pixel texture hook: change `c.R` (the ramp) or `c.v` (the light). `c` has
  `i,x,y,mat,v,sh,nx,ny,fl`.
- `post(c,col)` swaps the final colour (lichen, embers).
- `mask` shades only those pixels, while the whole field still casts shadows and occludes.
- `outline`, `lip`, `bounce`, `bounceWhere` and `dither` tune the finishing.

### Parts that move (rigs)

For anything whose pieces move (tree clumps, banners, a jaw), give each piece its own field. Then call
`depthRig(W,H,staticField,[{F,w,ph,gph}],shadeOpts,info)` in `89f_trees.js`. It works like this:

1. It lights all the fields together as one composite, so pieces still cast shadows on each other.
2. It cuts each piece out with its own outline.
3. Pieces move a whole pixel at a time in the wind (`rigOff`), so outlines never tear.

## Recipe for a new asset

1. Sketch the parts back to front. Give each part a height band. For example: hollow -3, trunk 2–5,
   back domes 6, mid domes 11, front domes 16.
2. Raise the big forms first, then add bevels and bumps, then cut hollows, then add detail in the height
   (cracks, pits, crust).
3. Choose 7–10 tone ramps per material, plus a near-black cavity ramp.
4. Call `sdShade` with a `tex` hook for surface pattern: strata bands, bark grooves, needle strokes, flower
   speckle.
5. If the sprite is a scene piece, optionally turn it (`sdTurn`) and sink it (`sdSink`).
6. Look at it at 4–5× and in the game at 2×. Common failures:
   - Pancakes: domes too flat. Raise `round` and `hgt`.
   - Mud: too much occlusion. Lower the heights of neighbouring forms.
   - Snow-white crust: warm the ramp and raise the noise threshold.
   - Clipped forms: keep forms 1–2 px inside the canvas.

## Verify

- **Fossil pixel check:** render `fossilFront({yaw})` for yaw 0, 20 and -15 before and after any change to
  the tool and diff the `px` arrays. They must match exactly.
- **Timing:** a tree costs 5–10 ms to light (all trees are made once into the pool of variants). The fossil
  costs about 75 ms. Keep new assets in that range, or cache them like `TREEPOOL`/`FOSSILIMG`.
- **Usual game checks:** the quest run, save and load, the decor audit and the render-time A/B.

## Already done

- **Giant fossil skull.**
- **Trees:** blossom, village leafy, Capwood shadow trees, burnt keep tree, snow pine.
- **Tree variants** (`89f_trees.js`): each pool holds 16 individuals (`TREE_VARS`), and the variant index picks
  from weighted families: shape (broad, round, tall, lopsided, twin trunk, sapling, old with a knot hole),
  palette, bark, and extras (apples, pears, berries, glowing pods). The same index gives the same tree every
  load. To add a family, add a weighted entry to `TV`, `TSHAPE`, `TV_BARK` or `FRUIT`.

**Good next candidates:** rocks and boulders (`sdLump` and `sdCrack`), standing stones and shrines (`sdTurn`
and `sdSink`), the tent skull's bone charms, stumps and logs (`sdTube` with end rings), mushroom caps
(`sdLump` with spots as `'add'` bumps), and bone piles.
