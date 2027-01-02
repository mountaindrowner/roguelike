# THE CURSE OF THE TURN — Decisions log

The major decisions made so far, in one place, so nothing is lost between sessions.
Details live in `STORY.md` (the master story), `STORY_GUIDE.md` (how to build from it), `WORLD.md`, `SYSTEMS.md` and `PIXELLAB.md`; this file only records what was decided.
Last updated: 2026-12-25.

## What comes next (agreed order)

1. **Finish the soundtrack**, one track at a time, each confirmed by ear before the next.
2. **Then build the systems from `SYSTEMS.md`**, starting with the rat cellar Winding, so it can be played and felt.
3. Change what isn't fun before building more.

## Story and world

- **The story is `STORY.md`**, the complete game from the white tower to the epilogue, delivered by the user on 2026-12-24. It is kept exactly as written and overrides every older document. `STORY_GUIDE.md` maps it to the game and lists the gaps. The first proposal and the primer are in `archive/`.
- The game opens with the prologue: the party at the end of their Last Journey, against ???. They lose; the curse takes hold; Chapter One starts with the hero waking from stone.
- **The prologue party wears legendary gear** (separate `_legend` sprites, used only in that scene).
- ??? is voiced. The voice is the **dry version**: deeper pitch, half-strength glitch and fuzz, no reverb.

## Game systems (from SYSTEMS.md)

- Open-world turn-based RPG with roguelike runs ("Windings") inside it. Overworld gives options; Windings give power.
- **Party:** the hero plus up to two fixed-kit companions. Companions stay.
- **Layouts are pre-made, never generated at run time.** 8 layouts for normal and 8 separate ones for hard, per Winding.
- **Never the same layout within 3 consecutive runs.**
- **Two difficulties for now:** normal and hard.
- Every layout is checked by a build tool (every room, the landing and the Keeper must be reachable).
- Falling in a Winding costs time, not progress (keep XP, gold, materials; lose the run's boons and un-carried gear).
- Clearing a Winding offers three Echoes; keep one. Slots limit how many are equipped.
- **First Winding: the rat cellar** under Old Dunnet's mill. Keeper: the Rat King. Monsters: the cellar vermin family.
- First build slice: sprites in, layout tool + 8 normal maps, floors + boon draft + landing + Rat King + falling, the Echo choice. Hard mode, the day-by-day tightening and jobs come later.
- Still open: names (Windings, Keepers, Echoes, turns of the key); whether overworld fights shatter into a separate grid.

## Built so far: the rat cellar Winding (first slice)

In the game now (`src/73_winding.js`, layouts from `tools/windings.py`):
- Entered from the crack under Dunnet's mill on the Petal Road. 3 floors, then the Rat King's court.
- 8 pre-made layouts; each floor is 6 hand-made rooms with a main path and one loop room (champion + chest). The last two layouts used are not picked again.
- New vermin: spit rat (ranged), spider (poison), roach (armoured), rat piper (calls rats), nests (breed rats during a fight). Rat King: armour rises with each nest standing.
- A boon draft (pick 1 of 3) after each fight; 18 boons; they apply to the whole party and are stripped on leaving.
- A landing between floors: heal a third, go deeper or walk out.
- Clearing offers three Echoes, keep one; 2 slots equipped.
- Falling returns the party to the road at full health with XP and gold kept, boons lost.

Left out on purpose, to do later: hard mode and its 8 layouts, jobs, the boon slot that leans toward how you played, losing found gear on a fall, an inn screen to swap Echoes, day-by-day tightening. Balance has only been checked by automated runs, not by a person.

## Built so far: jobs and loadout (first slice)

In the game now (`src/74_jobs.js`):
- Only the player's own hero has jobs. Companions keep fixed kits.
- Four jobs: Warrior, Archer, Thief, Mage. The hero starts in the job matching the class picked. Others cost 40 gold each at the inn (Marigold: "Train").
- Fighting earns Job Points for the main job. Job levels 1 to 5 for now: levels 2, 3 and 5 give a passive, level 4 gives a new ability (Ground Slam, Volley, Fan of Knives, Chain Spark). Anything learned is kept.
- Loadout: 3 abilities from everything known, 1 passive. Changed only at the inn. Jobs tab (K) shows it anywhere.
- Abilities carry build tags; boons that match the loadout's tags are offered twice as often in a Winding.

Left out on purpose: job levels 6 to 10, weapon limits (a Warrior can cast Mage spells with a sword in hand), stat growth by job, the look changing with the job, trainer characters, reaction slot, more slots later in the game.

## Jobs: restructured to match the well-loved job games (approved and built)

Modelled on Final Fantasy V and Tactics, Bravely Default, Octopath Traveler 2 and Crystal Project. In the game now (`src/74_jobs.js`):
1. **Main job + one sub job.** The 3-slot ability bar is filled from those two jobs only. Making the sub job the main swaps the two.
2. **The main job gives a trait only while it is main** (Warrior +1 defense, Archer +1 sight, Thief +6% dodge, Mage abilities cost 10% less time).
3. **Three typed passive slots:** support, reaction, movement. Passives from any job learned can be equipped. Reactions fire when an enemy hits the hero, once a turn (Counter, Return Fire, Smoke Reflex, Hex Back).
4. **Seven job levels.** 2 support, 3 reaction, 4 new ability, 5 movement, 6 and 7 support. Level 7 is mastery: a permanent bonus kept in every job.
5. **No wasted Job Points.** The sub job earns half; once the main is mastered it earns all.
6. **One idea at a time.** The sub slot opens when a job reaches level 2.
7. Changing anything is free, at the inn (Marigold: "Train"). Other jobs cost 40 gold there for now.
Still to do: jobs found in the world (trainers, Winding clears, jobs needing two others), weapon limits, stat growth by job, more than 3 ability slots later in the game. Not play-tested by a person.

## The opening is an on-rails tutorial that ends in the first Winding (built)

User's direction: the start must teach the situation and the non-combat systems first, with little text, hold off combat, then funnel the player into the underground place and explain there how Windings work and why they matter to the world. On rails, because otherwise it is too open-ended. Told to the hero and the player at once.

In the game now (`src/75_tutor.js`):
- Order: wake (4 short lines) > walk > wait (Space) > find the Turn-Stone in the cart > undo (U) > find Dunnet > the crack under the mill > the Mill Cellar > back outside.
- Rules: controls are taught by the objective line and a one-line toast; lore is one short spoken line at a time. No dialog longer than five lines.
- No fights on the Petal Road until the cellar is unwound (the old cart ambush is gone). The road north is shut until then.
- At the crack, Tock explains a Winding in five lines: wound-tight Hour, boons each fight, boons fade, the Keeper leaves one thing for good, falling only costs time.
- Inside, one line each the first time: arrival, first fight, first nest, first landing, first boon card, the Echo.
- Until the first clear the cellar is 2 floors with lighter fights and a weaker Rat King; after that it is the full 3.
- Outside after the clear: the mill wheel turns; Tock says Windings wind tighter and turn the land Still, and unwinding one gives the world time back. Then the main quest opens.
- Old saves load with the rails off.

## The hero wakes in rags; the cellar is under the miller's house (built)

- The statue on the road wears the legendary gear from the prologue. When it cracks, the armour falls away as dust and the hero steps out in rags, with no weapon. Ragged sprites for Warrior, Archer and Thief are in `art/px/<class>_rags` (PixelLab ids in `art/pixellab_batch6_rags/ids.json`; 54 generations, about 330 left).
- Old Dunnet arms the hero ("my boy's things") before the cellar. The hatch refuses a hero in rags. The user also suggested a branch as a first weapon; not done, since nothing is fought before the cellar.
- The miller's house is a building beside the mill on the Petal Road, with a furnished interior (`millhouse`): beds, shelves, hearth, tables, rug, stores. The cellar hatch is in its corner; Dunnet lives inside. The crack is no longer out on the road.
- Tutorial order is now: wake > walk > wait > Turn-Stone in the cart > undo > into the house > Dunnet arms you > the hatch > the Mill Cellar > back in the house.

## Characters and animation

- Sprites are made with PixelLab, 8 directions each.
- **Facing rule:** moving up or down shows the straight north or south view. A sideways move after that shows the diagonal. Straight views are never mirrored.
- **The warrior is the blue-tabard version** (he has the full set of wait animations). The scarf version is kept in `art/px_unused/`, not used.
- All characters have north and south animations as well as the diagonals.
- **Interchangeable armour and weapons:** yes, via PixelLab's equipment system. Adopted once the trousers problem is fixed (see `PIXELLAB.md`).

## PixelLab tools (see PIXELLAB.md for costs)

- **Adopted:** VFX, objects, sound effects, character states, edit animation, transfer outfit, interpolation.
- **Probably:** music extras. **Later:** skeleton posing. **Not discussed:** tilesets.
- Every emoji in the game was replaced by a PixelLab pixel-art icon (65 icons).
- The Cellar Kit (props, VFX, sounds, stone states) is made and waiting in `art/pixellab_batch4/`; it is not in the game yet.

## Music and sound

- **The soundtrack is made with ElevenLabs**, not PixelLab.
- **Title theme: intro take A.** It sets the style for everything else.
- **Prologue battle music: prologue take A** (read from "prologue 8"; confirm if B was meant).
- Every other track is generated with take A as its **audio style reference**, plus a prompt that carries A's ticking clock pulse with celesta and harp.
- Seven tracks to go: field, town, Capwood, keep, night, battle, boss. **Field v1 is made and waiting for approval.** One take each, about 900 credits ($0.16) per track.
- The boss track is fully orchestral (no electric guitar).
- Recorded clock tick and tock (from PixelLab) replace the synth clicks in the prologue, the title clock and menu cursors.
- Until a recorded track loads, the old harpsichord music plays as a fallback.
- ElevenLabs music tools worth using later: composition plans (exact loop sections), stem separation, video-to-music for cutscenes. Check the licence before selling the game.

## Working rules

- Work on branch `claude/new-session-0om00h`; commit and push after each change. No pull requests unless asked.
- The live game is the public artifact; it is updated after each verified change.
- Generations cost money or monthly allowance: estimate first, never retry a paid generation blindly.
- When the session is about 80% full, update this file before the conversation is compacted.

## Hand-drawn props over generated ones (feedback round)
- **Props and buildings are hand-drawn** (`mk`, palette `K`, flat front-on). The generated object sprites were dropped: wrong angle and pixel size next to everything else. `src/72b_wprops.js` now holds the hand-drawn `WP.*` set (sacks, crates, millstone, gears, bones, throne, nest, sconce, hatch, stairs), plus `MHOUSE` and `MILLBIG`.
- **PixelLab stays for characters and monsters only** (unless the user says otherwise).
- **Feet on shadows**: `tools/pack_px.py` stands every still, idle and walk frame on the feet line; the shadow sits under the feet; no bobbing in the prologue.
- **No lanterns on poles indoors**: rooms use wall candles (`INDOOR[map].sconces`) and the hearth.
- **Way down is a door or stairs, not a black hole**: hole items take `look:'hatch'` (cellar door that opens when the hero is near) or `look:'stairs'` (inside a Winding). Other clockholes keep the crack look.
- **Buildings to the hero's scale**: miller's house is 5 tiles wide (118x90 px), windmill 3 tiles wide and 134 px tall with 46 px sails; both are `bld` entries on the road (`ov` hook draws the sails).

## Playtest round 1 (with the user's brother): quick fixes
- Dunnet's gift is real gear now: a weapon and an armour per starting job (`TUT_KIT`, items `son*` in `GEAR`), equipped on the spot.
- Ranger and Rogue have straight south and north idle, walk and attack clips (the Warrior already had them).
- Every way out of a Winding is a ladder with daylight falling from above and a "Climb back out" label when near.
- Ser Thorne stands at (27,21) on the road, in view, not behind the windmill.
- Playtest priorities, in order: these fixes; rebalance the Windings (harder, fewer and weaker boons, enemy levels); one hero with many jobs; Winding audio; then plan a steeper 45-degree camera and a scale pass.

## Playtest round 1: Winding rebalance
- **Boons are rarer**: one draft after the first fight of a run, then one each time you go a floor deeper (about 3 a run, was about 8). Each boon at most once a run unless it says otherwise.
- **Boons are weaker**: roughly half strength. Explosions now deal a third of the victim's max HP; lightning jumps to 2 foes at 15%.
- **Later runs are harder** (`windHeat`): the first (teaching) run is gentle (85% of the enemies, Rat King at 85% HP). From the second run on: 15% more enemies, +30% HP, +1 attack, +1 level, and a little more with each clear (up to 5).
- **Nests run dry** after three rats.
- **Enemy levels** are shown over awake enemies and in the hover panel, coloured against your level (grey easy, white even, orange risky, red deadly).
- **Experience by level**: a foe below you gives 25% less per level (never under a tenth); one above gives up to 50% more. Windings give 60% experience, since boons and Echoes are their real reward.
- Bot check (melee only, no abilities or potions): levels 1 to 4 after the first run (was 1 to 7), 4 to 6 after the second (was 7 to 10); the second run took it to 22 of 54 HP (was 51 of 69).

## Combat feel pass (user: "more aggressive, life or death, visceral")
- New `src/91_juice.js`, purely visual and audio; the rules never read it.
- **Squash and stretch on springs** for every body: stretch along a swing, squash and lean away when hit, a little hop on every step, a coil and tremble while an enemy telegraphs; badly hurt enemies shake.
- **Blows you can see**: the hero's swing draws a fat crescent on the target; enemy hits rake three claw marks across the hero; a white impact star on every hit; a faint afterimage of the attacker.
- **Blood**: sprays away from the blow in the creature's own colour (green spiders, brown roaches, red rats and heroes) and stays on the floor until you leave the map.
- **Deaths**: the body is flung by the killing blow, spins, bounces once and bursts. The last kill of a fight plays in slow motion with a zoom punch and a white flash.
- **Camera**: kicks in the direction of each blow; crits and hits on the hero punch in a little. (Off when screen shake is off.)
- **Dread**: red screen edges on every wound; at 30% HP or less the edges pulse and a heartbeat plays in fights.
- **Sound**: a low thump under every hit, a heavier one under crits and hurts, a wet splat on kills, a deep boom on the last kill. Longer hitstops (hit .05 s, crit .11 s).
- Jobs (user, same message): one hero; **armour sets the look**, and **each job limits which armour and weapons can be worn**. To build after the combat pass.

## Combat sounds (recorded)
- Nine recorded sounds replace the thin synth blips in fights: sword slash, crit crunch, claw rake, body punch, gory squelch, rat death shriek, slow-motion boom, heartbeat, swing whoosh. Made with ElevenLabs sound effects, four takes each (36 clips, about 290 credits).
- Each clip is trimmed to its useful part with a short fade, levelled against the others, and saved as a small mono mp3 in `sfx/` (388 KB in all). They load in the background once sound starts, the same way the voice lines do.
- A random take plays each time, never the same take twice in a row, with a slight pitch spread, so repeated blows don't sound copied.
- A low synth thump still plays under each recorded hit, so blows land in the chest as well as the ears.
- Layering: a monster's attack is whoosh, then claw rake (only when it is next to you), then punch. A crit is the crunch plus a quieter slash. Rats shriek when they die; the Rat King's shriek is pitched down.
- The last kill of a fight plays its squelch and shriek slowed down, to match the slow-motion picture, and the boom rings out under it.
- The heartbeat is two thumps (lub-dub) from two different takes. An older duplicate heartbeat in the renderer was removed.
- If the files can't load (offline file:// play, or before they arrive), the old synth sounds play instead.

## Playtest round 2: mobile, difficulty, the Winding as its own space
- **Stuck card on phones fixed.** On touch, tapping an ability uses it and shows nothing; holding it for half a second shows its card until you let go, and that hold does not fire the ability. Any touch elsewhere puts the card away, and it also hides by itself after 4 seconds. (A tap used to count as the mouse "entering" the button with no "leave", so the card stayed over the board.)
- **Harder fights, everywhere.** Armour now takes off a percentage (7% per point, at most 55%) instead of a flat amount, so it can no longer shrink every hit to 1; that alone roughly doubles what you take. On top of that, enemies hit 1.15× harder, the hero's blows do 0.85×, and ordinary enemies have 1.15× HP (bosses and objects unchanged). The prologue has its own combat and is not affected. All knobs are in `DIFF` in `src/40_time.js`. (First tries at 1.5×/0.8×/1.3× and 1.4×/0.85×/1.15× made the bot die in the first fight of the easy first run.)
- **Rally (the Soulsborne idea), so fights are won by pushing back, not by resting.** When you're hit, 60% of the damage stays on your HP bar as a pale segment for about three turns. Each hit you land in that window wins back 60% of the damage you dealt, up to what's left of the segment ("+N RALLY"). Being aggressive heals you; backing off doesn't.
- **Bot check after all this** (a bot that never uses abilities and drinks a potion below 35%): it cleared the easy first run (Winding Lv 6, lowest HP 15, took 146 damage). On the two tougher repeat runs it reached the Rat King and died to him.
- **No free healing.**
  - Levelling up no longer heals; only the new +3 max HP arrives filled.
  - Boons that raise max HP no longer heal either.
  - Going down to the next floor no longer heals a third ("No rest here: your wounds come down with you"). Potions are the way to heal in there.
- **The Winding has its own level.** Every run starts at Winding Lv 1. Kills inside raise only the Winding level, never your world level. Each Winding level gives +3 max HP, and every other one +1 attack; all of it is gone when you leave. Inside, the party panel shows "Winding Lv N" with a violet XP bar, and enemy level colours and XP are measured against the Winding level. Job practice still counts inside. (The name "Winding" itself is still open.)
- **Entering is a moment, like walking through the fog in a Soulsborne.**
  - The way in now has a standing veil: a column of violet light with strands, rising motes and a turning ring of runes, brighter as you get close.
  - Going through, a recorded sound swells (ElevenLabs, 4 takes, about 33 credits), rings close in on the hero and the screen floods violet. On the boom the map changes.
  - Then only the place's name comes up ("THE MILL CELLAR"): each letter surfaces out of a blur in a wave, one soft ring spreads behind it like a drop in water, and it fades after about 3 seconds. No tagline and no rules text (playtest feedback: "definitely less text"; the rules are already in the prompt before you go in).
  - As you arrive, the whole picture ripples like disturbed water and settles within about 1.7 seconds. The same ripple plays when you walk back out into the world.
  - Going deeper shows just "Floor 2"; the Keeper's room shows "The Rat King's Court" in red.
  - While you are inside, the screen keeps a faint violet edge; it goes away when you leave, with the same sound pitched up.

## Side view for the heroes (east, mirrored for west)

The heroes only had diagonal (south-east, north-east) and straight (south, north) clips, so walking left or right
showed a three-quarter body sliding sideways. Each starter now has a true side view, generated from its PixelLab
character facing east and mirrored for west by the renderer (the same way the diagonals are mirrored):

- Fighter: idle, walk, attack and all four fidgets (wait1-4).
- Ranger and Rogue: idle, walk, attack (they had no fidgets before).
- The rags versions of all three: idle and walk (rags never had an attack clip).

The rule in `pxFrame`: after a step up or down the straight view, after a step sideways the side view, and a
lunge that is mostly sideways plays the side attack. The view is kept while standing, so a hero who walked left
keeps facing left. Characters without side clips fall back to the diagonal as before; the side still
(`rot|e`) is only packed for characters that have side clips, so nobody else grows. Cost: 22 PixelLab generations.

## One hero, many jobs (built)

The start screen no longer offers three different people. There is **one hero**, a young human, and you choose
the **path** he starts on: Warrior, Archer, Thief or Mage. The other three are learned at the inn, as before.

- **The look follows the main job.** Four outfits of the same person: the Fighter sprite is the Warrior, and three
  PixelLab character states of him (`hero_archer`, `hero_thief`, `hero_mage`) are the others, each with idle, walk and
  attack in five views. Changing main job at the inn changes his outfit on the spot. With no armour on he shows the
  plain shirt he woke in (`fighter_rags`). Cost: 30 for the three outfits + 45 for their clips.
- **Why outfits and not a paperdoll:** PixelLab's equipment system fits each item to each animation, direction by
  direction: about 160 generations per armour piece across our clips. An outfit per job costs about 25. A true
  paperdoll can come later for a few special pieces.
- **Jobs limit gear.** Weapons have a kind, armour a weight (`kind`, `wt` in GEAR). Warrior: swords; heavy, medium or
  light armour. Archer: bows; medium or light. Thief: daggers; light. Mage: staffs; robes or light. Charms: anyone.
  Equipping something the main job cannot use is refused with a note saying who can. Changing main job takes off
  what no longer fits and puts on the best fitting thing in the pack.
- **Rewards fit the hero.** Each job has the same four weapon tiers (the miller's son's, shop, King Grubnose's reward,
  the bandit armory) and armour tiers, so the loot drop, the shop, the king and the armory hand out the version for
  the hero's main job (`gearPick`). New items: 3 bows, 3 daggers, 4 staffs, a hide coat, night leathers, a winter
  robe and a warded robe. The Mage's starting kit from the miller is a walking staff and a winter robe.
- **Stats:** one baseline (HP 32, ATK 5, DEF 1, normal speed). What differs is the job: its trait as main job
  (JOBS[].main) and an innate passive kept from the old heroes (Riposte, Steady Aim, Assassinate, Soul Siphon). The
  Archer keeps Frail (melee bumps at 70%). Racial traits (the Tiefling's fire immunity) stay with companions.
- **Code:** `src/74b_hero.js`. The hero is `hid:'hero'` with `startJob`; `hdOf(h)` gives the HEROES-shaped entry the
  rest of the game reads (class, look, passive), `hsprOf(h)` his portrait. Old saves are converted on load
  (`heroMigrate`), keeping stats and first job. The title's HEROES page is now PATHS: the hero carved four times.
- **Still to do:** legendary-gear versions of the Archer, Thief and Mage outfits for the prologue (it shows his plain
  outfit for now), and weapon kinds changing the basic attack (SYSTEMS.md 5). Fidgets: done, see below.

## The Windings are now Knots

The user's pick from four names (Lost Hours, Hollows, Eddies, Knots). In the game's words: "That is a Knot. The
stopped Hour, pulled tight in one place." You **untie** a Knot by beating its Keeper ("THE KNOT IS UNTIED"), and the
level shown inside is "Knot Lv". The boon "Second Winding" became "Second Wind", "Wound Tight" became "Tied Tight".
Design docs say Knot throughout; this log keeps the old word where it records what was decided at the time. Code
names (`WND`, `windStart`, `73_winding.js`) are internal and unchanged.

## Weapons set the basic attack

Walking into a foe, tapping a foe, or pressing **F** (also a button at the head of the ability bar) is the basic
attack, and the weapon in hand decides what it is (`src/56_weapons.js`):

| Weapon | Basic attack |
|---|---|
| Sword | Adjacent, as before |
| Daggers | Adjacent, costs 30% less time |
| Bow | An arrow at a foe up to 6 tiles away in sight. 70% at point blank. Archer's Steady Aim +2 when standing still |
| Staff | An amber bolt at a foe up to 4 tiles away in sight, 90% arcane |

It goes by the weapon, not the job, so a companion given a bow shoots too. The attack clip turns toward the target
and the arrow leaves at the bow's release. F picks the last foe hit if it is still in reach, else the nearest.
Because a plain shot is now free, the Archer's **Shoot** became **Aimed Shot** (cooldown 3, range 7, 160%) and the
Mage's **Eldritch Blast** got a cooldown of 2. The Archer's drawback is now "Point blank" instead of "Frail".
Not tuned by a bot run yet: watch whether the Archer kiting from range is too safe.

## Knot audio: the Knot theme, stairs and ladder
- **Knot theme** (`music/knot.mp3`, about 113 s): recorded in the soundtrack flow with title take A as the style reference, like every track. It is slow and suspended, with a pizzicato clock tick that falters and holds its breath, celesta, harp, low strings and a contrabass drone. It is quieter than the overworld tracks so drips and footsteps read over it. The clip's fade-out tail is cut off, and the track crossfades back to its start.
- **When it plays:** anywhere below ground in a Knot or a cave (`cur.hole`, a `#` floor id, or an open Knot). Battle and boss music still take over in a fight, then the Knot theme comes back. Night music never plays underground.
- **Ambience:** unchanged. Knot floors already count as underground in `ambCtx`, so they get the room tone, drips, squeaks and rumble.
- **Stairs** (`sfx/stairs1-4`): boots on worn stone steps. They play when you go deeper (the Landing's "Go deeper", and cave floors), a moment after the threshold boom.
- **Ladder** (`sfx/ladder1-4`): hands and boots on wooden rungs. They play when you go into a Knot or cave and when you climb out. Falling (a wipe) keeps the old synth chime, because you don't climb anywhere.
- `goMap(id,at,snd,delay)` takes the clip name. Doors and ordinary exits pass none and keep the synth chime. If a clip isn't loaded (offline, or opened from disk), `moveSnd` plays the synth instead.

## Battle and boss music
- Both are recorded in the soundtrack flow from title take A, using the prompts written for them earlier. Battle is fast (about 160 BPM), with a string ostinato over the clock pulse, brass, taiko and celesta flashes. Boss adds choir, a church bell and low brass.
- **Battle** (`music/battle.mp3`, 80 s): the take opened with 18 s of near-silent ticking, too slow for fights that often last a few turns. It now starts about a second before the build and is at full strength by 6 s. When it repeats, it restarts at 6 s (`ls:6`).
- **Boss** (`music/boss.mp3`, 103 s): keeps 15 s of its bell-and-tick intro as a reveal for the Rat King, then repeats from the full section (`ls:16`).
- Both are 2 dB under the raw takes, so hits and shrieks stay on top. Both are preloaded once the first track is in, so a fight never waits on a download.

## Balance check: the four jobs in the cellar Knot
A bot (`tools/balance_bot.js`) played full cellar Knot runs from a fresh level-1 hero: 4 floors and the Rat King, with abilities used when ready and potions drunk under 35% HP. It ran about 90 runs over five batches. Runs where the bot's own pathing looped were thrown out.

| Job | Clears | Lowest HP in a clear | Potions |
|---|---|---|---|
| Warrior | 4 of 5 | 12-18 | 1-2 |
| Mage | 5 of 6 | 2-25 | 0-2 |
| Thief (smoke aimed at the pack) | 12 of 12 | 7-24 | 0-2 |
| Thief (smoke wasted on empty floor) | 2 of 11 | 6-11 | 2-3 |
| Archer, before | 10 of 10 | 14-32 | 0 (never) |
| Archer, after the change below | 3 of 3 | 15-24 | 0-1 |

- **The Archer was too safe.** It killed most rats before they arrived and never needed a potion. **Arrows now deal 85%** (was 100%), and **60% point blank** (was 70%). Aimed Shot and Piercing Arrow are unchanged. Afterwards it is still the safest path, but within range of the others. Stepping back when a rat reaches you ("kiting") made no real difference for the Archer or the Mage.
- **The Thief lives or dies by Smoke Bomb.** With smoke on the pack, the rats are blinded and Assassinate doubles every stab, and it is as safe as any job. Without that it dies on floor 2, worn down by Iron Roaches. Left as it is: it is the skill path. Worth a tutorial line later.
- **Daggers stab: pierce, not slash.** The basic attack and Shadowstep now deal pierce. Iron Roaches resist slash, so the Thief did about 2 damage a stab to them. Pierce gets through shells and bats but bounces off skeletons and Bone Archers, the same matchup as the Archer.
- The old per-hero modifiers keyed on hero ids (Thief 12% dodge, Warrior XP and potion modifiers, Mage potion modifier) stay off for the one hero, as the one-hero decision says. Only companions still use them.

## Fidgets for the Archer, Thief and Mage outfits
- Each outfit gets **two fidgets in all five directions** (west is east, mirrored), played the same way as the Warrior's: after a few quiet seconds, now and then.
  - Archer: tests the bowstring; shades his eyes and scans the distance.
  - Thief: flips a knife and catches it; glances back over his shoulder.
  - Mage: amber sparks swirl up from his open hand; leans on his staff and rolls his shoulders.
- **Cost:** 54 PixelLab generations (30 clips of 12 frames, about 2 each, plus a pilot). The Warrior has four fidgets. Doing four for each outfit would have cost about 110, so two each is the trade-off. More can be added later with the same script.
- Every clip starts exactly on the idle pose. Its last frame is replaced with the idle frame, so there is no pop when it hands back to breathing.

## The soundtrack plan, built
From the research in `MUSIC_RESEARCH.md`, recommendations 1 to 5, plus the missing place tracks.
- **New tracks:** field (the road, grove and mill), Capwood, keep and night, all in the same style as the title theme (each generated with the title as a style reference). Town failed twice on ElevenLabs' side with the first prompt and came through on a third try with a reworded one (flute, oboe and violin in place of tin whistle, lute and tambourine). If a track can't load, its place plays the harpsichord consort, as before.
- **Stingers:** a battle-start hit (timpani, brass and a bell, 2.8 s), a victory fanfare (horns and snare, 4.6 s) and a "Knot untied" cue (a clock that catches and starts ticking, then a warm swell, 7.4 s). They play on the music bus, so the music volume and mute apply to them.
- **Small fights keep the place music.** Battle music comes in only for a real fight: three or more foes (a foe with more than 8 HP counts twice), an elite, a boss, or a nest in sight. Once it comes in, it stays until the fight ends, so it doesn't flip back and forth as foes die. One or two rats on the road play over the road music, with the old warning blip.
- **Battle start:** the hit plays under the BATTLE banner, the place music drops out under it, and the battle music comes in 0.55 s later.
- **Victory:** after the last kill the battle music holds on 0.9 s, then VICTORY shows with the fanfare, and the battle music fades out under it. Small fights keep the old synth chime and show VICTORY right away.
- **The place music resumes where it stopped** after a fight (Knot, night and place tracks alike), fading back in over 2.5 s as the fanfare ends. If it was within 8 s of its end, it starts again from the top.
- **Room to breathe:** field, town, Capwood and night play to their end, then wait (20–60 s on the field and in town, 15–40 s in Capwood, 20–50 s at night) with only the ambience before playing again. The keep and the Knot loop without a gap, to keep the tension up.
- **Knot untied:** the cue plays as you climb out of a cleared Knot, and the outside music waits for it.
- **One shared night track** for now, as recommended. Day and night versions per place can come later, town first.
- **Levels:** place tracks sit at about −16.5 LUFS, night at −18.5, battle at −14, so fights stand out. Raw takes are in `/home/user/out/music3/`.

## Menus: logic and the 2D-HD pass

An audit of every menu with screenshots (desktop and phone) found these problems, now fixed:

**Logic**
- **One way to start.** The title had both NEW GAME and PATHS, which led to the same choice of path. PATHS is gone: the title reads CONTINUE / NEW GAME / OPTIONS (CONTINUE only with a save).
- **The Menu tab is a real menu**, in three sections. *Game*: Resume, Save, Load last save (shows how long ago, or "none yet"), Controls, Quit to title (asks first). *Sound*: on/off plus Music, Ambience and Effects sliders. *Display*: Tilt-shift, Screen shake, Combat text and Messages as ON/OFF switches.
- **Every menu works from the keyboard** with one gold cursor: dialogue options, talent cards, the game-over buttons and the Menu tab (arrows or WASD to move, Enter or Space to choose, left and right on a slider). Left/right, Q/E and Tab/Shift+Tab step through the panel tabs. Up and down scroll the other tabs. Esc backs out of the create screen. A short hint at the foot of the panel lists the keys (hidden on touch screens).
- **Dialogue:** Space finishes the typing first. Once the text is done, Space or Enter takes a lone option ("Continue") at once. With several options it chooses the one under the cursor, but only 250 ms after the cursor last moved, so mashing Space through text cannot buy something by accident.
- **Jobs on the dock** (K), next to Party.
- **Party tab:** the companion roster shows only when there is more than one hero. LEVEL was listed twice; it now appears once, with XP. "MOVE ⏱" is now STEP TIME.
- **One spelling:** armor and defense throughout the player-facing text.
- **The shop says how much gold you have.**
- **Game over** speaks to one hero as "you". With no save it says so and offers "Begin again" (straight to the create screen) instead of a dead Load button.
- **Map:** chests are cyan, so they no longer match the yellow people. "The world so far" is a small chart of how the places join: Grove, Tumbledown and Capwood on top, the Petal Road under Tumbledown, the Keep under Capwood. Places you haven't found show as "? ? ?", and the place you're in pulses.

**The 2D-HD look** (`/* menus:2dhd */` in `shell.html`, `src/81b_menus.js`)
- When a menu opens, the world behind goes soft (blur, a little more colour, darker), with a warm vignette. The title screen is excluded: it is its own lit scene.
- Light motes drift up through every open menu on their own canvas (grey on the game-over screen).
- A lamp glows inside each window where the pointer is, and a glint runs along the top of the frame as it opens.
- Headings are struck in gold relief. The game-over heading is red and pulses.
- Talent cards tilt toward the pointer and catch a glare.
- The gold cursor is a bobbing diamond plus a lit border; it follows the mouse too, so mouse and keys never disagree.
- The hero you're choosing stands in a pool of light and breathes; the others are dimmed.
- The map has per-tile texture, a water edge, light from the top left, and glowing markers.
- Everything that moves respects reduced motion.

**Phones:** the panel tabs stay on one line. The place name and clock at the top of the HUD are hidden on screens under 480 px: they were clipped to "Tu…", and the banner on entry and the Map tab carry the name.

## The Sunken Dial (C03.3)

*Code: `src/90y_sunk.js`. Three hand-made rooms under the stone garden, ids `sunk#1`, `sunk#2`, `sunk#3`.*

- **It is not a random Knot.** STORY.md gives it a fixed shape (a storm, a tank, a scarecrow), so the rooms are drawn by hand and use the Knot wall kit, camera and music. The old random `dial` Knot is no longer entered from the grove.
- **The hour repeats.** Each time he goes down, the rooms start again from the same minute of the storm (`skReset`). Nothing saves inside. The state is in `flags.sk`, so the Turn-Stone takes a step back like anywhere else.
- **Room 1, the Sunken Dial: outrun the water.** The cistern cracks when he first steps off the top terrace. Water takes one row every three actions. The three low walls each hold it for a while. Standing in a wet row puts everyone back at the top and the hour starts over. Nobody is hurt.
  - Fastest way down is 49 actions. The water reaches the stair at 68. The chest on the last terrace costs about 15 more and can still be had.
  - Waiting is wrong here on purpose. The garden above taught him to stand still; this room punishes it.
- **Room 2, the Seedling Tank: wait for the water.** The stair is under a grate on a float chain. The sluice wheel lets the same water in that he just ran from. Five waits fill the tank, the grate lifts, and the seed tray floats up where he can lift it out.
- **Room 3, the Nursery: the iron scarecrow.** It cannot be fought. Every third action it hooks whoever moved last inside the torn rows: him, or the straw man that slides along the wire on the gust before each strike.
  - Stand still for the gust and the strike and it hooks the straw man. The chain hauls the roof slats up with it. This is the clean way, and costs nothing.
  - Or break the oak pulley housing (14 HP) while being hooked for 4 each time. The slats fall. This always works. At 4 HP or less he is thrown clear to the door, not killed.
  - A red ring marks who it will take. After two hooks Inch says the rule aloud.
  - Companions wait by the door until the slats are open.
- **The Wake-Petal.** He sets the tray in the light, two flowers open in a few seconds, and he picks both: one for the king (`flags.wakepetal`), one for the boot (`flags.sparePetal`, for Act V). Ashlow speaks the boot line if she is with him.
- **After.** The grove door then reads "Quiet down there. The storm has finally finished."
- **Fixed in testing.** A model's bounds are also its click area, so the scarecrow and the straw man have tight bounds or they cover the bed behind them.

## His Majesty resumes (C03.3)

*Code: `src/90z_king.js`. `flags.hm`: 1 he is awake and the hall scene is still to play, 2 he has gone down the hill.*

- **The waking is a scene, not a speech.** The old king explained the plot for four boxes. Now he says "...ip.", looks round, reaches for the other thirty-nine minutes, and Nell takes his elbow. Sixteen short lines in all, across three places.
- **Nell has a desk.** A new prop in the hall, left of the thrones, opposite her list. It is placed on load; the hall's rows are untouched. The scene changes what is on it: the permit, the page turned over, the relief lantern, the pear tag, and his sash left over the corner afterwards.
- **The names are shown, not read out.** When he turns the permit over, the back of the page comes up on screen in his hand: five children's names, and "the small one (ask Bramble)". The names are ours; STORY.md only says he wrote them.
- **One cut down the hill.** The camera goes to the pear house. The watchman leans a step toward his own door and the lantern takes him on. This is the proof that the tag alone relieves nobody while the Hour-Stone is gone.
- **The king walks the watch.** After the scene he is one step behind the watchman, all the way round, until the Hour-Stone comes home. He can be talked to on the move. In old saves where he was already awake he stays in the plaza.
- **Nell hands over the blade** and points east. The reward and the next objective are unchanged.
- **If the game is closed mid-scene**, the hall part starts again on the next visit; from the plaza the king's square says "Nell has him by the elbow" and takes him there.
- **The baron's name.** Every "Knuckles" in the game's text is now Verek, and "Knuckle's Keep" is Mudgrin's Keep (STORY_GUIDE section 3).
- **Fixed on the way.** The watchman used to stop for good behind the stew queue. He now steps round anybody standing in his lane.
- **A rule for scenes.** Never send a walker to a part-tile with `sfGo`: it leaves him at a fraction, and the drawing fails on the next frame. A lean is done with `HMS.lean` instead, which moves only where he is drawn.

## The loading card

*Code: `pxHold`, `pxCard`, `pxDial` in `src/03b_pxart.js`; `#pxw` in `src/shell.html`.*

- When a place has to wait for its people's pictures, the black screen shows a card after a third of a second: a small clock, the place's name, and "Day 1 · 16:00". It replaces "A moment...".
- The clock shows the game's own hour. Its minute hand lifts toward the next mark, shivers and drops back, because the town's hour is stuck.
- The "a new place" banner is hidden while the card is up, so the name is not shown twice.

## The hero in the plain shirt

- He now has his own attack in five directions and four fidgets (looks about, rolls his shoulders, scratches his head, shifts his feet). Before, he stood in his idle pose while he hit things, for as long as he had no armour, which is most of the first two chapters.
- The attack is a swing of the arm with no weapon drawn in it, so it suits whatever he is holding. The game draws the weapon's arc over it as before.
- Three frames came back with a streak across them and were cleaned by hand. Cost: 41 PixelLab generations.

## Camera: lowered to 30°

- **The camera now sits about 30° above the ground, down from about 49°.** A ground tile is still 24 px wide but now 12 px deep instead of 18 (`TH` in `src/10_core.js`). That is the classic 2:1 low view.
- **Walls stand taller** (`WH` 12 → 16 px), because a lower camera sees more of their faces.
- **Sprites keep their size.** The PixelLab characters were made with the "low top-down" view, so they already suit the lower camera.
- **What changes in play:**
  - You see about half again as many rows north and south as before. East-west view is unchanged.
  - Furniture on neighbouring rows overlaps more, and small rooms read as wide, shallow strips.
  - On a phone, small maps leave dark space below them, behind the touch controls.
- **What it supersedes:** the playtest note to "plan a steeper 45-degree camera" (task #40). The direction is now lower, not steeper.
- **Possible next steps:**
  - Redraw the house and stall art for the lower view: less roof top, more front wall.
  - A true perspective pass, where far rows draw slightly smaller than near ones.

## The 3D camera (HD-2D), tried in Tumbledown

Why: at 30° the camera was lower, but the world was still a flat painting seen through a flat lens. We agreed on five reasons it felt wrong: things are the wrong size, objects are drawn from different angles, there was no perspective, the ground is flat with no foreground, and the ground detail was made for looking straight down. This pass fixes the lens (the third reason) and starts on the fourth. It follows the HD-2D method: characters and props stay flat pixel sprites, standing in a world seen through a real camera.

**How it works** (`src/90b_cam3d.js`)
- **A real pinhole camera.** It is pitched down at the same 30° the ground art is drawn for, so the middle of the screen matches the art exactly. A narrow lens (24° vertical field of view) keeps the perspective gentle.
- **Flat things** are drawn by the existing 2D code into world-space layers, then laid onto the ground plane one band of rows at a time, so the ground converges into the distance. There are five layers: ground, air (particles), darkness, light, and tactics (attack warnings, targeting, paths).
- **Standing things** are drawn straight to the screen, each set on the ground at its feet and scaled by its distance from the camera. That covers characters, trees, buildings, props, walls and clutter. Each upright carries its true foot point, so walls, fences and floor props sit where they stand.
- **Buildings get a side wall** that shows in perspective and turns as you walk past. It is built from the sprite's own wall colours, darkened. Only the low part of the wall shows: the roofs are painted from one fixed angle and cannot turn with it, and full-height walls stuck up past the roofline like fins.
- **A foreground:** dark green, out-of-focus foliage in front of the lens at the bottom of the screen. It is scaled as if it were closer than the nearest ground, so it slides past faster when the camera pans.
- **Past the map's edge** is dark forest floor, so the camera can look past the north edge and the hero stays near the middle.
- **Clicks** are traced back through the camera to the ground. In 3D, hit boxes are kept in screen pixels, since each thing has its own scale. Floating numbers, coins and the goal arrow are placed through the same projection.

**Scope and switch**
- Only Tumbledown uses it (`C3MAPS`). It is on by default there, and Menu > Display > "3D camera (Tumbledown)" turns it off. The rest of the game draws exactly as before.

**Checks**
- Ground clicks land on the right tile at the top, middle and bottom of the screen. Clicking an NPC's sprite opens their card.
- Fights work: attack warnings, level tags, the selection ring and damage numbers. Night works: lamps and darkness.
- The phone portrait layout works.
- In headless software rendering a 3D frame costs about 1.8× a flat one. On a real graphics card the banded drawing is cheap. Watch for slowdown on old phones.

**Not yet addressed** (the other agreed problems)
1. Size: houses barely taller than the hero.
2. Mixed drawing angles on props.
3. No rises or steps in the ground.
4. Ground detail drawn for a top-down view.

The lens makes these more visible, not less. Size is the next biggest win.

## 3D buildings, and bigger ones, in Tumbledown
The user asked for real 3D buildings and said the buildings were too small next to the hero.
- Each Tumbledown house is now a small model drawn with WebGL (`src/90c_bld3d.js`): boxes for walls, gable and hip roofs with overhangs and thickness, corner posts and beams, chimneys, porches, doors, windows with shutters and flower boxes, banners, a hanging inn sign, and a striped tent. No library; one tiny shader.
- Every material is painted in code as pixel art at one texel per world pixel (stone, dark stone, plaster, planks, wattle, red tile, slate, wood shingle, thatch, canvas), with nearest filtering, flat light per face and a dark line one texel in from every face edge, so the models read as pixel art beside the sprites.
- In the 3D camera the models go through the same lens as everything else, so their sides turn as you walk past. They are drawn into the stack of standing things at their front edge, so people still walk in front of and behind them. Every house in view is drawn first, in as few GL passes as possible (houses whose screen boxes overlap get separate passes), and each pass is read back once; reading back per house was too slow.
- The flat camera gets a picture of the same model, drawn once at load, straight on. So both cameras, the collision tiles, decoration rules, shadows, chimney smoke and the yard wear all use one size. Without WebGL the old sprites are blown up to the new footprints.
- Sizes: the King's Hall is 7 by 4 tiles with 66 px walls (about one and a half heroes) and a porch; the inn 6 by 3, two storeys; the workshop, both cottages and the Mudfoot house 4 by 3; Fennel's tent 3 by 3. The clock tower moved to (29,6) and Tess to (26,8) to make room. Doors stay on the same tiles.
- Lit windows add a small warm glow after dark. Fennel's skull now hangs on the front of the new tent.
- Cost: in software rendering a 3D frame takes about 2.1 times a flat one (it was 1.8 before the models). On a real GPU the extra work is small.

## The Petal Road in 3D: the Windmill and the Miller's House
The user asked for the buildings in the starting area to be full 3D too, "fully fleshed out, full 3D frames".
- The 3D camera now covers the Petal Road as well as Tumbledown (Menu > Display > 3D camera).
- The Windmill (`src/90d_road3d.js`) is a whole model: an eight-sided smock tower that narrows as it rises, on a stone foot, with a post down every edge, a wooden gallery all the way round (deck, railings, posts and struts under it), a wooden curb, a tiled cap that bends in to a finial, a door up two stone steps and windows on every side and storey. Its four sails turn in 3D: they are rebuilt every frame and drawn through the same lens. The flat camera still draws its sails as a sprite, scaled to match.
- The Miller's House is timber-framed on every side: corner posts, a beam at each floor, studs, diagonal braces in the panels on the front and both sides, and a king post and braces in each gable. It has a dormer that rises out of the front wall with its own little gable and window, a chimney, a lantern by the door, shutters and flower boxes, a back window, a lean-to woodshed full of logs on the right, and a rain barrel.
- Sizes: the mill is 4 by 3 tiles and about 160 px to the finial; the house body is 6 by 4 tiles, plus the woodshed. The house's door moved one tile right, to (37,20), so the woodshed fits.
- Two fixes the low lens needed here, where the road starts at the forest edge: trees right in front of the lens are drawn darker and softer, as foreground foliage; and anything big that stands in front of the hero and covers them gets a soft see-through window over the hero.

## Qualia at the mill and the Miller's House
The user asked to "give it qualia". The two buildings at the start should feel lived in and weathered, not just modelled (`src/90e_millife.js`).
- The sails run with the wind: faster in a gust, lazier in a lull, in both cameras. Their shadows go round on the grass with them.
- Swallows wheel round the cap by day and bats by night. In the sun, flour dust drifts out from the mill door.
- The house chimney smokes. In the 3D camera the smoke now rises from the chimney top (before, it was laid flat on the ground behind the house). This also fixes the smoke on Tumbledown's 3D buildings.
- Window light in the 3D camera now sits at the window itself, not on the ground (this also fixes it in Tumbledown). It flickers with the fire inside. In a house where someone lives, a window dims now and then as somebody walks past it. The mill's windows stay dark: its door is barred and nobody is inside.
- Three hens peck in the yard in front of the house.
- Sound, by distance and side:
  - The mill: a sail whooshes past each time one goes by the bottom, louder in a gust; gears knock softly inside; the timbers groan now and then.
  - The house: the fire crackles through the wall, a pot is set down, and something shifts in the hearth.
  - The hens cluck when you walk near them.

## Every made thing is a 3D model, and models get light that reads as 3D
The user: qualia means the visual qualities that make the 3D version stand out, and most man-made things (stalls, wells and so on) should have 3D models (`src/90f_props3d.js`).
- In the 3D camera these are now whole models, each with its own hand-painted pixel textures:
  - **Tumbledown:** the market stalls (striped awning with a scalloped edge, bottles on a back shelf and the counter, a basket of fruit), the well (stone drum, water, windlass, rope, bucket, little tiled roof), the clock tower (legs with cross-bracing and a ladder, a railed platform, a cabin with a stopped clock face, a hipped roof), the skull totem, the notice board, the smith's workbench with its vice and hammer, iron lamp posts with lanterns, crates, the cauldron (on a tripod over burning logs, green brew), the hay bales, the signpost, and every fence section.
  - **The Petal Road:** the barricades, the iron tollgate, the cart, and the signposts.
  - **Small clutter:** barrels, kegs on stands, buckets, fruit baskets, sacks, woodpiles with their log ends to the front, logs, the chopping block and axe, flowerpots, the scarecrow, and the camp spit.
  - The tollgate bars, the cart wheels' spokes and the fences have real gaps you see through.
- Left as sprites: animals, the pitchfork and broom, rocks and bedrolls. The flat camera keeps every hand-drawn sprite.
- New lighting on every model, buildings included: surfaces darken toward where they meet the ground; faces in the sun turn warm and faces in shade turn cool; and each model gets a soft contact shadow on the grass, so nothing floats. Lanterns on lamps and on the totem glow at night where they hang.
- Speed:
  - Reading the models back from WebGL was the slow part. Copying the WebGL canvas costs a whole-canvas snapshot every time, so each model's own box is now read with readPixels instead.
  - While the camera stands still, last frame's model pictures are kept and only the mill's sails are redrawn.
  - In the software-rendering test browser, a standing frame went from 104 ms (81 before props) down to 66 ms; a walking frame is about 95 ms.

## Light and material on the 3D models
I said qualia comes in three kinds: life (things that move on their own), form (shape and weight) and light and material. The first two were done; the user said "make it happen" to the third. Mostly in `src/90c_bld3d.js`; the sunbeams are in `src/90g_shafts.js`.
- **The sun moves.** Each vertex now carries its normal, and the GPU lights it each frame instead of using light baked in when the model was built.
  - The sun rises in the east, climbs, and sets in the west, so which side of a building is lit changes through the day.
  - At either end of the day the light is low, orange-gold and long, and the shade turns violet.
  - At night a dim blue moon takes over.
  - Overall brightness stays close to before, because the scene's own night darkness and colour grade already do the dimming.
  - The Petal Road holds its clock at 17:00 during the opening, so it always has warm late-afternoon light.
- **Lamps throw light.** After dark, the twelve light sources nearest the middle of the view (lamp posts, the totem lantern, lit windows, the cauldron fire and the camp spit) light the faces of nearby models, falling off with distance. Lamps and fires get first claim over windows.
- **Materials.** Each texture is tagged with what it is made of:
  - iron gets a tight sun glint; water a sharp one; tile and slate a soft sheen
  - window glass catches the sun and a little sky
  - stone and plaster go mossy-green at the foot and have faint rain streaks down from the top; wood less so
- **Sunbeams.** Soft slanted shafts of light hang in the air on the sun's side. They are faint at noon and strong and gold when the sun is low, drift slowly, and fade before the bottom of the screen where the player is.
- The still-camera cache now also redraws when the hour moves on (every three game minutes) or the number of lights changes.
- Frame time in the software test browser: 72 ms in 3D, up from 59 ms, against 30 ms flat.

## Wear and weathering on the 3D models
The user asked for an outer layer of finishing detail: moss, wear, weathering.
- **How it's done.** In the model shader (`src/90c_bld3d.js`), before the light, so wear takes the sun and lamplight like the paint under it. No texture was repainted, so every model gets it, including any made later.
  - It is placed per model pixel from where that pixel is in the world. The grid follows each face, slopes included, so the wear stays crisp pixel art and runs on across neighbouring faces.
  - A slow large-scale noise makes some stretches of town more worn than others.
- **What each surface is made of decides what happens to it.** More textures are now tagged: doors, shutters, signs, crates, barrels and logs are wood; thatch and straw; cloth (awnings, banners, canvas, sails, sacks); clay and bone.
  - **Everything:** mud splashed up the bottom few pixels, with a ragged top.
  - **Stone, tile, wood, clay:** corners and edges worn pale in places, and moss tufts with ragged pixel edges on what faces the sky (roofs, ledges, the well rim, the tops of walls, rails and crates).
  - **Walls and posts:** green creeping up from the foot.
  - **Stone, tile, clay:** pale yellow-green and rust-orange lichen freckles.
  - **Masonry and plaster:** hairline cracks in some stretches; rain streaks down from the top; ivy climbing some walls in ragged columns, thinning to a few leaves at its top.
  - **Wood:** greys toward silver where sun and rain reach it most, and rots darker at the foot.
  - **Iron:** rust blotches, specks and drips. The sun glint now skips the rusted parts.
  - **Thatch:** dark sodden clumps.
  - **Cloth:** faded by the sun on top and water-marked low down.
- The fragment shader now asks for high precision where the device has it, and uses a hash that does not rely on `sin`, so the patterns hold on phones.
- Frame time in the software test browser: 64 ms in 3D (39 ms flat), about the same as before.

## Buildings that make sense: scale, doors, fronts and what they hide
The user asked for a logic pass on the buildings: perspective, views, fronts, doors, and things being visible. I looked at every building from its door, from both sides and from behind, and found real errors.
- **One human scale.** People are 39 to 44 px tall. Doors were 36, and the inn's ground floor was 30. Now a door is 46 (the King's is 54, the tent flap 44), and windows, shutters and flower boxes match. The people did not change.
- **Eaves clear the doors.** Eaves hang nearer the lens than the wall, so they hide its top. What shows of a wall H tall is `H - ov*(sl+.5) - th` (overhang, slope, thickness), and it must be at least 51. Walls went from about 44 to 64-68 and roofs got shallower, so a house is now a front with a roof on it, not a roof with a strip of wall.
- **Doors stand on their own tile.** On an even-width house the middle of the wall is half a tile off the door tile, so the door was drawn beside the place you enter (seven of nine buildings). `f.dx` is now the tile. The windmill's footprint is 3 wide instead of 4, which is what its tower really covers. Worn ground, grass strips and the clutter rules follow the door (`b.doorX`). Doorsteps have no tall grass.
- **Fronts are built like fronts.** `b3Door` (frame, lintel, step) and `b3Front` (a sill rail that stops at the door, studs beside each window, a beam over all, braces in bare panels). Before, a beam ran straight across the cottage doors and windows.
  - The hall has a stone arch under a porch tall enough to show it. The inn's sign faces the square. The smithy's doorway shows the hearth inside.
  - Corner posts no longer poke through the roofs.
- **Behind a house, the house turns to glass** (`b3Fade`, 42%). The old soft hole made the hero look pasted on the front wall.
- **Pointing at a building asks the model** (`b3Over`, `b3DoorHit`), not the ground tile under the pointer. Clicking a door walks you to it and in; clicking a wall or roof describes the building. Before, clicking a door opened a description and clicking a roof sent you to the meadow behind it.
- **Nothing that matters is hidden.** Moved out from behind houses: the skull totem, Old Wick, four lamps, the three stalls, and one crate. Pebble's House is one row further south. `tools/maps.py` and `src/69_rows.js` were changed together.

## Speed: where the slowness came from, and what must stay true
The user reported slow loading and slow play after the 3D work. Measured build against build: a frame in Tumbledown had gone from 32 ms to over 80, and the Petal Road from 29 to about 81 (software rendering; the ratio is what matters). Loading had grown too.
- **Models were read back one at a time.** Every building and prop in view was drawn on the graphics chip and then read back to the CPU by itself, about 25 times a frame while walking, and the game waited each time. Now all of them are drawn into one shared picture, each in its own cell (`b3Cells`), and copied across once.
- **Models are drawn at half resolution on double-density screens** (`B3.q`), when an art pixel is 4 or more screen dots. That is a quarter of the work and looks the same. Other screens do this only if frames stay slow (`B3.low`).
- **Five whole-screen copies a frame are gone.** Each layer of the 3D camera is now drawn straight into its own canvas: `ctx` is pointed at it (`c3Pad`). So `ctx` is a `let`, and code that wants what has just been drawn must use `ctx.canvas`, not `cv`.
- **The title built the whole town and threw it away**: trees, ground, 3D models. Behind the title, `loadMap` now makes only the plan of the place (`plan`), which its sounds need.
- **Slow jobs wait until the title is up**: cutting out characters (`pxDrain`), painting trees (the first places first), and compiling the shader (`b3Warm`, then one unseen draw, `b3First`, because drivers finish the work at the first draw). A loading line shows before the title.
- **Rule:** no per-model readback in a frame, and nothing at boot that the title does not show. `getImageData` and `readPixels` belong in bakes, never in `render()`.

### Second pass: what a frame asks for
The lag was still there. This time I counted the canvas commands per frame, which are the same on every device. One frame in town was about 12,000 small rectangles and 1,800 pictures.
- **Tall grass was 10,000 of them**, blade by blade. It is now 16 tufts painted once at 12 steps and 3 strengths of wind (`grassRow`). Grass someone stands in still bends blade by blade.
- **Kept as pictures until they change** (`src/88b_bakes.js`): shadows of everything that stands still (redone every 6 game minutes, or when the place changes), soft shade under models, shore foam, the corner map. The darkness veil (`drawDark`) is kept until sight or the hour changes.
- **Not drawn at all:** wall rows with no wall in them (every row in town), and anything below the bottom edge of the 3D view, where trees come out 18 times their size.
- **Fewer whole-screen passes.** Standing things go straight onto the screen, with a separate sheet only when the hero is behind something (`C3.sheet`). The colour grade is laid into the darkness and both go down as one multiply. Sparks, smoke, butterflies, motes and tile marks are no longer layers: each stroke goes through the lens by itself (`c3Air`), so the code that draws them is unchanged.
- **The canvas is capped at about 2.1 million dots** (`resize`). `SC` stays a whole number and the view stays the same; only the dots per art pixel come down. A big Retina window was over 5 million.
- **It steps down by itself.** If frames in play stay over 27 ms for 60 frames in a row, `SC` drops by one, twice at most, for this session (`perfTick`). One stutter does not count, and a step that did not help is taken back. Menu > Display has Fast graphics (always the lowest) and Show speed (frames per second, canvas size, graphics chip).
- **Trees are only painted ahead behind the title.** They used to be painted in play, a stutter each.
- **Rule:** count before guessing. A frame should ask for hundreds of things. Anything made of many strokes that barely changes gets a picture.

### Third pass: the graphics chip draws the whole frame (`src/90a_gx.js`)
Fast graphics made no difference on a real device, so the cost could not be the number of pixels. My tests had been running on the browser's software drawing, which hides everything else. On the accelerated path (full Chromium, `--use-angle=vulkan --use-vulkan=swiftshader --enable-features=Vulkan`) about 68 of 89 ms did not depend on sharpness.
- **Where it was:** laying the ground, darkness and light into the 3D view strip by strip (about 400 orders a frame), passing the 3D models from the chip to the 2D pen, and the tilt-shift copying the screen onto itself. Not the sprites: putting them all on one sheet changed nothing by itself.
- **Now:** `GX.ctx` stands in for the 2D pen with the same words, and hands lists of corners to the chip. Drawing code is unchanged and works with both. Sprites are sent once, to a shared sheet; a canvas painted on again is sent again (`_v`). The ground is one picture in true perspective (`gxGround`). Models, layers, blur and see-through houses stay on the chip.
- **It is not always faster.** Without a graphics chip it is 2 to 3 times slower, so then the pen is used. With one, if frames stay slow the game times the pen for a second and keeps the faster (`perfTick`, `gxRest`). If the chip is lost mid-game, the pen takes over.
- `localStorage.cott_gx`: `0` never, `1` always. Show speed says `chip` or `pen`, the lists and pictures sent per frame, and the game's own milliseconds.
- **Rule:** anything that reads the screen back must use `gxGrab` when `GX.on`. Test speed on the accelerated path as well as the software one.

## Load only the place you are in
The page used to carry all 63 painted characters and open every one at the start, wherever you were.
- **Now each is a file, `px/<id>.png`** (made by `tools/pack_px.py`; `src/03a_pxdata.js` only says where the frames sit). The page went from 3.0 MB to 1.2 MB. **Any copy of the game, such as one for itch.io, must include the `px` folder.**
- **Entering a place** (`pxEnter`, end of `loadMap`): `pxNeeds` lists who lives there and what lurks there, with those they call in (`PX_BROOD`); `pxCrew` adds the hero's looks. The black of the fade holds until they are in, 8 seconds at most, with a small note after 0.6.
- **Then** the files of the places next door are fetched, not opened. Characters of neither this place nor the last are let go, with the bent tree poses, and the chip's sheets start empty.
- **Frames are cut when first shown** (`pxClip`), not all at once.
- If a file cannot be had, the old drawn sprite stands in, and it is tried again later. Use `pxGet(id)`, never `PX[id]`, when drawing: it asks for whoever is missing.
- A new creature that calls in others needs a line in `PX_BROOD`. A new person or creature in a map needs nothing.
- **What it helps:** start-up and memory. Not the frame rate: sprites nobody draws cost nothing per frame.

## Facing and swings: said, not guessed
Walking left showed the hero facing right: "never mirror the straight front and back" had also caught the side view. Under it was a bigger fault: the drawing guessed facing and attacks from how things moved.
- **One rule:** whatever moves, strikes, casts or talks calls `turnTo(e,dx,dy)`, or `swing(e,dx,dy,lean,lead)` for a blow. `pxFrame` only reads the result. `flipOf(e)` is the only place that decides mirroring: sprites, sun shadows, afterimages and thrown bodies all use it.
- He turns to what blocks him, to the target of an ability in any direction, and to whoever he talks to (and they to him). He arrives in a place looking the way he was going.
- A shove, a hook or ice slides a body as it stands: no turning, no walking (`slid`).
- **Swings land with the hit.** `PX_HIT` holds the frame on which each attack clip strikes, per direction, read off the art. The clip starts just before it, so up (frame 7) is as quick as right (frame 1). A new attack clip needs its line there.
- Abilities that are a blow, shot or spell play the attack clip (`AB_SWING`); leaps, throws and building only turn.
- Fields that begin with `_` are clocks and poses of this sitting. They are dropped on Continue: an old one froze the hero in an attack.
- **Not done:** the hero with no armour on has no attack clip. The story never lets him fight that way, but taking armour off by hand does.

## The library: many things from few parts
Houses, props and trees are now a kit. A new house is one line, not a new model. The parts are in `90h_kit.js` (houses) and `90i_kitprops.js` (props, trees); the page to browse and mix them is `library/`.
- **A shape is stored once.** `b3Mesh(key,...)` builds it round its own middle, 24 bytes a corner. `b3Place` stands it somewhere: position, turn, dye. Ten tables are one table placed ten times. Moss and wear come from where a thing stands, so copies do not look alike.
- **Paints are made when first used,** and shapes no recent place uses are let go (`b3Sweep`, on entering a place).
- **Colour is a dye, not a new paint:** `dye:{tile:'#4a6a9a'}`. Paints in `B3PART` (striped cloth, doors, shutters) change only their coloured part.
- **To add a house:** copy a line in `KTHOUSE` and change words: `body` (square, round, ruin), `roof`, `cover`, `wall`, `wall2`, `floors`, `base`, `frame`, `door`, `win`, `chim`, `add`, `dye`. In a place's `bld` list: `ktHouse('tavern',10,11,{r:{roof:'hip'}})`.
- **To add a prop:** one entry in `KTPROP` made of boxes, posts, drums and beams. In a legend: `ktProp('table',{v:1,rot:.4})`. `run:1` makes it join its neighbours into walls and corners.
- **Trees stay 2D.** `ktTree('oak','birch')` mixes kinds; a kind has a few individuals that a whole forest shares.
- Maps with the flat camera get their picture from the same model (`ktPic`), so one entry serves both cameras.
- Ivy grows on houses only, never on props (`bare`).
- The door must stay in sight: eaves draw in over tall doors, walls rise for them, and a grand arch gets no awning.
- **After changing the kit** run `python3 tools/build_library.py`, or the page shows the old one.
- Petalfall Grove is the first place in the story built from it (below); the older places look the same and only store less.

## Growth: everything green
`90j_green.js` holds 28 more trees and 81 plants (bushes, ferns, grass, flowers, garden, water, climbing, forest floor, strange). All 2D.
- **A plant is a few strokes** (mound, blade, frond, stalk, head), lit by the same relief as the trees. A new one is one line in `KTPLANT`; a new colour is one entry in its `c` list.
- **Three individuals per colour**, painted the first time one is seen and shared by all. Small plants have no rig: they lean in the wind from seven shared poses.
- **One plant in a legend:** `ktPlant('rose',{v:1})`; a mix: `ktPlant(['grass','daisy'])`. Bushes bar the way, flowers and grass do not, water plants make the tile water.
- **A whole patch:** `grow:[['meadow',x,y,w,h]]` on a place. Eleven mixes in `KTGROW`. Plants seed in drifts of one kind.
- **Patches go through the decoration rules** as R9, last of all, so paths, doorways and the ways people walk stay bare.
- **Glowing plants are lamps,** small and soft (keys `m v g n e` in `41_light.js`). A lamp key that is not in `LT` stops every frame half drawn.
- **`ktPlain`** marks trees that cannot carry a swing, bird box or nest: palms, bamboo, weeping and crooked ones.
- Petalfall Grove is the first place in the story to use it (below).

## Petalfall Grove in 3D, built from the library

- The Grove is the first place made out of the library. `src/90l_grove.js` says what each map letter is; `tools/maps.py` paints the plan. Run `python3 tools/maps.py grove`: the script now repaints only the places you name, because Tumbledown's map was changed by hand after it was painted.
- **The places in it:** the Petal Shrine (a round temple with the Morning's sun inside) on a paved court; Ashlow's house, yard and orchard; a pond with a jetty and boat; a brook under two bridges; the wolf wood with a ruined house and a fairy ring; Sorrel's camp by five standing stones; a flowery south path to the moon gate.
- **The stone garden is one great sundial.** The paving is its face, the shadow on it has not moved since the Hour, and everything growing round it has stopped. The puzzle is the same puzzle turned top to bottom, so it has the same solution. Turning it puts the sealed door on the north wall, where the camera sees its front. Each woken stone lights one face on the door.
- **Old saves:** a stone woken before the change is moved to the plate that took its old plate's place (`stoneAt`).
- **New library things** (`src/90k_sacred.js`): altar, stone lantern (four lights), shrine bell, floor plate, rune door, sundial blade, sleeping stone, fallen column, moon gate, garden wall (whole and two broken), the Petal Shrine, the Dial House. `ktMore({...})` adds more from any later file.
- **`as:`** in `ktProp('altar',{as:'shrine'})` keeps a thing's part in the game apart from how it looks. `ground(g)` in a place paints its paving into the ground. `door:{hole:'dial'}` makes a building's door the way into a cave.
- Each kind of tree has four individuals shared by every mixture. Trees are not put just below a path, where they would hide it, and the wood carries on past the map's edge.

## Chapter One opens on the cart

Decided 24 December 2026. `STORY.md` C01.2 and the ride of C01.3, in `src/75b_cart.js`; the 3D cart is in `src/90m_wagon.js`.

- **It replaces the rails to the mill.** Nobody has to do the mill first. Whoever goes down its hatch first hears what a Knot is (`flags.knot_seen`: 1 told, 2 the first one untied).
- **The steps** (`flags.tut`, only when `flags.cart` is set): 0 stone, 1 walk to the cart, 2 the brass fist, 3 pick up the glass, 4 try it, 5 find the dog, 6 talk, 7 the ride. `flags.tut_done` ends it. `cartStage()` sets the scene from the step, so a save made anywhere in it loads.
- **The brass fist cannot hurt anyone.** Anything but Wait is taken: the portrait turns into his and the hero is put back. Wait, and the girl moves to the front of the line. The last fight of the story is won the same way.
- **The Turn-Stone goes dark after its one use** and stays dark until he sleeps, as the story says.
- **The hero has no name yet.** The one typed at the start is kept in `flags.name` for Frostbell; until then he is "Stranger" (`HERO_UNNAMED`).
- **The wisp's name is one line**: `WISP` in `src/10_core.js`. Inside the code it is still `tock`.
- **His first clothes and weapon** come out of a trunk nobody came back for, not from Dunnet's son.
- **The cart rolls one tile for each of his turns** and waits if he falls far behind. Walking into the cart counts as waiting. Holding on to the whip a while sets `flags.heldOn`; the receipt is `flags.receipt`.
- **The people in it** are `NPCS` with `scene:1`: placed, and their pictures fetched, only while it lasts. No map row was changed.
- **Saves from the old opening** are dressed, given the stone and let go (`cartMigrate`).
- "A hundred years" is now two hundred and forty everywhere.

## Inch, Nell, and the sky

Decided 24 December 2026.

- **The wisp is Inch.** Ivalis was one letter from Ivalice. The new name had to start with I, because a clerk files him under it in C08. `STORY.md` is not edited, so it still says Ivalis.
- **Nettle is now Nell**, as the story has her: a goblin of about forty who paints scenery, not the king's niece. Her picture stays. Her id in the code is still `nettle`, so old saves work.
- **Day and night stay.** The sun goes round; the hour is what has stopped. `STORY_GUIDE.md` section 7 says which story lines change to fit.

## The prologue: whose hand

Decided 24 December 2026. `STORY.md` C01.1, in `src/97c_lasthand.js`, called from the script in `src/97b_lastturn.js`.

- **He reaches for one of the three**, and the player says which. It is kept in `flags.hand`: `grell`, `tobin`, `ashlow`, or `unknown` if the scene was skipped first. Nothing reads it yet; C02, C03, C04 and C22 will. The code still calls Tobin `pip`.
- **Each hand matches what the friend says about it later:** two of Grell's fingers, Tobin's glove, Ashlow's cuff.
- **No names in the scene.** The window shows a face and a smear of light.
- **His other hand is never shown.** It had already pulled the release (C21.1). What the scene does give away, to anyone who comes back to it: a small iron click as he strikes, the iron upright and blade behind the four of them, and the edge of the blade over the shaving. Keep these, and do not explain them.
- **The Keeper's recorded lines are unchanged.**
- **The hands** are in `art/px_hands/`, packed by `tools/pack_hands.py` into `px/lthands.png` (24 PixelLab generations). If the picture cannot load, the scene plays without its close-ups.

- **The itch.io zip:** `python3 tools/make_itch.py` builds it into `dist/` (not kept in git), with everything the game fetches. Settings on itch: HTML, "This file will be played in the browser", 1280 x 720, fullscreen button, mobile friendly.

## The Watch: the rest of C01.3

Decided 24 December 2026. All in `src/90n_watch.js`; Nell's lines are in `src/71_npcs.js`.

- **Tumbledown grew only over bare grass.** `WKNEW` lists every new tile, and the page refuses to start if one of them would cover something. The rows in `69_rows.js` are unchanged, and every building, prop, person and tree is where it was. One loose log moved.
- **New places:** a walled orchard north-west of the inn, the Pear House in the east with a pear in its gable, and a worn track that joins the roads into the watchman's round.
- **The order:** the tag (in the cart's wheel) → Snout → the girl on the step → the walk → Nell → the register. Nothing is locked: whoever goes straight to Nell can do the walk later.
- **The walk:** the watchman takes one step for each of yours, always, in the background. Carrying the plate, he waits if you fall behind. **Wait keeps you in step.** He knocks at his own door each time round and never manages it.
- **The orchard thief** runs for the gap in the wall. Stack the baskets across it first and he has to climb, which takes two turns, so you can catch his hand. You get the striped glove either way; catching him also gives 2 Scrap.
- **Planted for later, not explained:** "Are you my relief?" and "There used to be two of us on this stretch" (C02, the model in the clock); the penny with two fingers missing (Grell); the tag (`flags.tag`, C03, the lantern on Nell's desk); the glove (C04, the toll).
- **Flags:** `watch` 1 told, 2 carrying, 3 done; `wi` where he is on his round; `thief` 1 got away, 2 caught; `glove`, `tag`, `penny`, `baskets`.
- **After the Hour comes home** he is off the round and asleep. Lantern Night (C04) will need him to take the lantern back.
- **Reading the register takes five hours**, so you come out of the hall at night.
- **Sprites:** the watchman and his daughter, 29 PixelLab generations.

## Inside: rooms and Knots in 3D

The King's Hall, the Sleeping Turn, the Miller's House, and every Knot (the Mill Cellar, the Rat King's Court, the Sunken Dial, the Rot Below) now use the low 3D camera. Code: `src/90o_rooms.js`.

- **Plans are untouched.** Walls are built from the map's own tiles. What blocks, and what you can walk on, is the same.
- **A house is a stage set:** tall back and side walls, the front cut down to a sill, black outside. Each house is a row in `RMSET`: wall height, what the walls are made of, posts, windows, lamps, what hangs up.
- **A Knot's walls step down toward the back.** One tile of wall buys 12 px of height, so a wall in front never hides more than a person's shins. Skins are in `RMK` (cellar stone, temple stone, rot).
- **A wall one tile big is a broken pillar.**
- **Light:** by day through the windows, by night from the fires. In a Knot, only from what is burning or carried. Inside, nothing grows moss: walls go smoky at the top and scuffed at the foot. Knots keep their damp.
- **Darkness:** a wall is as dark as the floor in front of it (`rmVeil`).
- **Way out in a Keeper's room** is short rungs, so no ladder stands in front of the Keeper.
- **Speed:** models are repainted only when the camera has moved by a hundredth of a pixel. Before, a rounding wobble repainted them every frame.
- Rat nests stay 2D, like plants. The flat camera still works, with the new floors.

## Rowcross and Nell's house (C02.3)

Decided 24 December 2026. All in `src/90p_rowcross.js`. Only bare grass in Tumbledown was used; nothing already there moved.

- **Rowcross is its own place**, not part of the town map. The open meadow is 14 x 7 tiles and sits behind Tobin's workshop: too small for a river, a bridge and two rows of houses. A path and steps in that meadow lead down to it.
- **Nell's house is in Tumbledown**, by the washing line that was already there. `nolane` (on a building, a person or, by name, a map's spawn) keeps the walking-lane rule from clearing the yard.
- **The errand, `line`:** 0 basket, 1 note on the line, 2 the green, 3 the painted doors, 4 done. Nell offers it in the hall once two troubles are fixed. It is optional and shuts when the Hour comes home.
- **Nell is in one place at a time** (`nellAt`): hall, Rowcross, green or house.
- **The two-key bridge is taught here** for C17: both handles have to be pulled, one on each bank.
- **Flags for later:** `bridgeTested`, `floatseen`, `sawsun`, `sawdoor`, `cakeDay`, `table8`.
- **Houses can face sideways** (`rot` 1 east, -1 west). Water can have its own colour (`water` on the map).
- **Scenery with no words is not clickable.** A click goes to the ground under it, so clicking a bridge crosses it. This also fixed the Grove's bridge, dock and moon gate.
- **Speed:** the gate and the line are redrawn only while they move; each run of quay stones is one model.
- **Sprites:** two keepers and the man with the lunch, 36 PixelLab generations.

## Tobin's pump (C02.1)

- **The pump is inside the workshop** (`tobinshop`, `src/90q_tobin.js`). The town map is unchanged: the door that only said a line now opens. While the pump is dry, three buckets queue at the well; they come from the well's decor kit.
- **The puzzle is counting.** A pull is four clicks. The water comes on one of them, and the loose tooth has to sit in the return wheel's gap for that click. On the delivery wheel the tooth makes the water one click late (3); once it is out, the water comes on 2. So the natural first guess floods the boot and the second one is right, as in the story.
- **Too early falls back on Tobin, too late goes up to the boot.** The four flags over the handle keep the last try in view: blue is the water, copper is the tooth. Every sound has something to see with it. Nothing can be lost by a wrong try.
- **The fetch for 3 Scrap is gone.** Scrap is still used at the bench.
- **Pip Wickfuse is Tobin everywhere on screen.** The code id is still `pip` (`joinParty('pip')`, `flags.pip_done`), so old saves work. Under the grate he is `pipunder`.
- **Tobin is optional.** He can come along at once or be asked later, out front.
- **Kept for later chapters:** `flags.firstBucket` (`kitchen` or `lane`), `flags.rolls` (the cook's packet), `flags.keepmark` (the girl at the pear house has shown the mark of the keep). `flags.hand==='tobin'` is now read here: he checks the courier's wrist. The baking tins carry a bite-shaped stamp, for the bite marks elsewhere.
- **`sharpTop:1` on a map** keeps the top of the picture in focus. Use it where something upstairs matters.

## Bramble's stew (C02.2)

- **The toll store is in a back yard** (`tollyard`, `src/90r_stew.js`), reached through Bramble's kitchen. The town map is unchanged: the kitchen door that only had a sign now opens, once Bramble has sent him round (`flags.stewSeen`). Three customers pass one empty bowl outside until it is done.
- **The fetch for Capcaps and Petals is gone.** The kitchen's share of the levy is in the toll store, as in STORY.md.
- **The choice is made at the toll store's door** (`flags.stewWay`).
  - `sacks`: he carries the first sack across. When he turns round, both queues have made one line, so the second only has to be handed on, and the sergeant lifts the last herself. The people who passed an empty bowl now pass something. The children give him an onion (`flags.onion`).
  - `pot`: the pot comes over and he serves two lines, one ladle at a time. The number over each head is how many ladles they can wait. Serving whoever is lowest at the front fails, because the hungriest stand behind someone: you have to look down the line. Anyone left too long goes grey for a moment, the bowls come back, and it starts again. Nothing is lost. A conscript then tells him of the drain under the keep (`flags.drain`), for C04.
- **Serving controls:** two buttons, the left and right keys, or a tap on either side of the pot. `body.serving` hides the hotbar.
- **The relief cook goes back to the watch either way.** Bramble then stands outside selling stew and potions as before.
- **Kept for later chapters:** `flags.stewWay`, `flags.drain`, `flags.onion`. Code ids: `bramq` is Bramble in the queue, `bramyard` is Bramble in the yard, `bramble` is Bramble afterwards.

## Dunnet's mill (C02.2) and the marks on its wall (C02.3)

- **The mill's own door opens** (`millfloor`, `src/90s_mill.js`). The road map is unchanged. Dunnet works there. The hatch in the Miller's House stays: the cellar runs under both.
- **The grain that hangs in the air is the way.** In the Knot, showers hang along the shortest way from the ladder to the stairs, and fall as he passes. Off the grain are the side rooms. Until the cellar is quiet they also hang over the lane, into Tumbledown's south gate, and wherever a rat has run between two beats of the wheel.
- **The Rat King's armour breaks** when the last nest goes. When he is beaten the pieces drop between the boards, so his court has a board floor now, and daylight stands up through the gaps, there and on the mill floor from then on.
- **Dunnet sleeps the rest of that day** in his own bed (`flags.millDay`), then goes back to work, one sack at a time.
- **On the mill's wall, whether or not the mill is done:** the sling the children ride by day, and the old scratch. The peg's shadow moves with the clock and never fits it. The shadow can only be marked by daylight.
- **Nell walks home by the mill** after the sheets at Rowcross, if there is light. He can mark the wall with her, go straight home, or mark it alone and tell her later. `flags.shadowmark`: 1 when she has told him whose scratch it is, 2 until then. `flags.markX` is where his mark is.
- **A mill left alone goes on shedding grain** in the lane. That is the sign for later chapters.

## A shift changes (end of C02.2)

- **Nell's list is a slate in the hall** (`nllist`), by the throne, with a tick for each job. No map rows were changed.
- **Telling her about two jobs is a scene** (`src/90t_shift.js`). She chalks the second tick, a tired woman comes in off the shrine road, says how to get to the shrine, and falls asleep on the hall floor until the next day (`flags.sfDay`). Her "hold it higher than you think" is for Sister Ashlow's mirror in C03. The 40 gold and 2 potions are as before.
- **She has left a slate at the third house** (`nlnote`): Tobin's workshop, Bramble's kitchen or the mill. Its owner writes an answer under it when the job is done.
- **The job left behind shows from the market** until it is done, and can still be done: people with buckets at the well, the empty bowl going round outside the kitchen, or grain spilled along the lane to the crossroads with the hens at it.
- **The third job is thanked too.** Nell adds the last tick and gives a potion.
- **Kept for later chapters:** `flags.order` (the jobs in the order he did them), `flags.third` (`pump`, `stew`, `mill` or `none`: the one left when he told her; `sfDone(flags.third)` says if it was done since). Older saves work it out on loading.

## Tess's clock (C02.1, "The missing hand")

- **The model is a room** (`clockroom`, `src/90u_clock.js`), reached by asking Tess beside the tower. The town map is unchanged.
- **The model watchman waits** where the stretch takes two, then walks it alone. The relief man lies in the Hour-Stone's socket. When the stone is home (`flags.hour_home`) two of them walk the stretch and the socket is lit.
- **The permit is in her cupboard** (`flags.permit`). The king is asked about it when he wakes.

## The shrine road and Ashlow's house (C03.1, C03.2)

- **The hedge plays once, on the way in** (`src/90v_shrine.js`). A wolf backs out of a hedge by the road. With Pebble's notice taken (`flags.goatNotice`) the goat comes out after it and runs; she waits at four places and moves on when he is three tiles away, and ends beside Ashlow. Without the notice there is only the hedge moving, and the goat is at the old camp. The wolf sulks afterwards: it only notices him at arm's length, but still wakes with its pack.
- **The hedge is five bushes put down when the map loads.** The grove's rows are unchanged.
- **Ashlow is outdoors first**, cleaning moss off a man in stone by the shrine court. Holding the mirror (for him, not her) is the meeting (`flags.met_ashlow`). The shower she predicts then falls. Her door opens when he carries the basket in (`flags.basket`).
- **Her house is a room** (`ashhouse`, `src/90w_ashlow.js`). The objects carry the story: letter drawers, the slip stamped ANSWERED, the pane over the stove, the second cup, the clean square of wall.
- **She speaks in three short turns, and the cup is an action.** The order's work ends with the pane rubbed clean (`flags.ashPane`). Her own story ends with "I had a speech" (`flags.ashCup`). He then reaches for the cup in the window and she gets there first; they sit (`flags.ashTea`). Last, she tells him about the garden (`flags.ashTold`).
- **She travels or stays** (`flags.joined_ashlow` or `flags.ashStay`). If she stays she gives two potions and he can change his mind later.
- **If his hand was hers** (`flags.hand==='ashlow'`), she works her sleeve free when he reaches again.
- **Saves from before**: if she had already joined, the house is open and its scenes count as done.

## The stone garden (C03.3)

- **Three stone faces replace the walking Sleeping Stones** (`src/90x_garden.js`). They stand on the three plates and turn in eighths. Light is handed from face to face: the first must look at the second, the second at the third, the third down at the dial. Each link that is right shows as a ribbon on the ground and lights one face on the garden door.
- **The first** turns one step every time he Waits inside the garden walls. **The second** turns when it sees the first turn, and cannot see past him if he stands between them. **The third** has moss over one eye: it turns one step toward him (Inch is with him) only when he is on its good side, and rests when it faces him.
- **Where each looks is drawn on the ground** as a short dotted line, so a face seen from behind can still be read.
- **Turning one by hand** gets all three looking at him ("a long, rather personal silence"); he steps back and they return.
- **The bell** puts them back as the last gardener left them. Inch gives one hint after 12 Waits and one after 22.
- **The shortest way through is six Waits**, but any state can be solved, and nothing is lost by waiting more.
- **Saves from before** that had woken the old stones (`flags.stones_done`) find the faces already looking at one another.

## The Toll Road (C04.1)

- **A place of its own** (`toll`, `src/90zb_toll.js`), between the Petal Road and the keep. The Petal Road's rows are unchanged: its east exit now leads here, its old gate is an outer bar left up, and Snag no longer stands on it. The keep's west exit leads back here.
- **The lie of it:** bridge, clay cut along the north, the queue's camp on the verge, the first roots of the Capwood on the east. The road bends north into the gate, so the gate faces the camera with the keep behind it.
- **The release** plays the first time he reaches the verge (`flags.tollSeen`): six on a chain, the clerk, the one who leaves with the ring still on, the wax, his own hand reaching, and the six already on the bridge. Seven short lines.
- **Snag's scale.** His platform and the pay pan hang from one rope. Rocks on the pan hold a grille up in front of him: one rung a rock, and with all three a blow from the front does 1. Each round the platform rises a notch when the pan outweighs his side, and drops when it does not. Three notches open the gate.
  - **Break the stack** (three blows, one rock each): the grille falls, he comes out, and it is an ordinary fight.
  - **Stand on the empty end of the pan** for three rounds: he goes up with his platform.
  - **Draw him out:** hit him and he steps off after you. Keep him busy for two more rounds. Left alone, he hears the beam and goes back, and the platform drops.
- **Whichever way, the same reward**, and `flags.snag_down`, `flags.tollWay` (`stack`, `fight`, `stand`, `draw`) and `flags.keepRoute='gate'` are set. The queue walks in; one conscript slips out with it and the other goes for the lame traveller.
- **Undo and saves:** the rig is drawn from `flags.tollUp` and `flags.tollN` every frame, so taking a turn back or loading puts it right. Saves from before, with Snag already down, find the gate open and still see the release.
- **Models are built once and placed.** A model's shape must be written from its own `x,z`, never from map tiles. The clay bank was wrong until this was done.
- **Six new people** (clerk, three labourers, pedlar, lame traveller): 86 PixelLab generations.

## Under the roots (C04.1)

The quiet way into the keep. Code: `src/90zc_roots.js`. Check: `node tools/check/c04_roots.js bowl|rag|alone`.

- **Three new places, none of them the user's maps.** `roots` (the Lantern Stumps, the dry stream, the foot of the keep wall), `culvert` (under the keep, dark) and `laundry` (the old laundry). The Capwood is not touched. The keep gets one hatch on the west of the courtyard, put down when it loads; its rows are unchanged.
- **How he gets there.** The toll road's path now runs on east past the gate, under the first roots. A blue stump lantern stands where it leaves the road.
- **The Lantern Stumps** are stumps (painted, like the trees) with lanterns on them (models). Under the canopy it is always evening; out on the stream bed the sky is open (`fov` is dimmed by column on this map only).
- **Sorrel has moved** from the grove to her stall once the toll road has been seen. She lends the covered glow bowl (`flags.bowl`).
- **The bear is on a clock** (`flags.rtT`, `RT_WAIT`). It is lifting the root from the moment he first comes in. If he comes near, it stands up, is Moss, and asks him to take the other end (`flags.mossMet`). If he takes too long, or never comes, it gets the root off alone and goes (`flags.mossRoot` is `'helped'` or `'alone'`). The caps under it are flat that day and standing the next (`flags.rootDay`).
- **Moss may join, or not.** After the lift he stands a while (`RT_ASK`), then walks off down the bed. If he did not join here he is in the Capwood as before.
- **The stream came out of the keep.** The dry bed leads to the culvert it used to leave by; the laundry's drain empties into that culvert, and the laundry went quiet when the water did. That is why the cloth is laundry cloth and the drain is child high: children were sent down it.
- **Finding the drain.** With the bowl, he can see (blue light, full sight). With the conscript's rag (`flags.drain`, from the stew) he cannot see far, but the rag is on the wall to be found. With neither, the wall is one wall, and Inch sends him back for a bowl.
- **Coming up in the laundry** sets `flags.rtOut`, and `flags.keepRoute='roots'` if he has not been in the keep before. The hatch in the courtyard is barred from underneath until then.
- **The gate from inside.** If he walks out of the keep's west side while Snag is still on the scale, he comes up behind him. Snag steps off to argue, and the gate opens (`flags.tollWay='inside'`). The queue walks in as it does for the other ways.
- **No fight on this route.** It is the quiet way.
- For a dark room that still uses the stage-set walls: `indoor:1, dark:1`, a row in `RMSET`, and add it to `C3MAPS`. The front row of the plan must be more than half wall.

## The keep (C04.1-2): the letter, the night table, the fist

Code: `src/90zd_keep.js`. Checks: `tools/check/c04_grell.js join|home|later`, `c04_fist.js`, `c04_end.js`, `c04_mess.js`, `c04_outside.js home|join|locked`.

- **The keep's rows are unchanged.** It is now on the low camera. The cell grille, the throne and its steps, the tag board, the old gate, the roster and a door on the north wall are put down when it loads. The one new place is `mess` (the Night Table), a room of its own behind that door.
- **Grell is behind a real grille** at the mouth of the cell the map already had. He asks whoever comes near how much paper they have (`flags.grellV`). The letter scene sets `flags.grellLetter`. The lock can be broken then or at any later visit (`flags.grellFreed`). Out of the cell he either walks with the party (`flags.joined_grell`) or goes home to the ferry by himself, out of the west gate (`flags.grellHome`). If `flags.hand==='grell'`, he hooks two fingers through the grille.
- **The fist.** Verek takes back the first hit that reaches him, from anything: a blade, a burn, a barrel, the gate (`m.wound`). The hand then stays back a notch until his next move, which winds it. So two blows have to land between two of his moves. Nothing else about him changed: he still pounds, lunges and calls bandits. He no longer steals turns or steps back.
- **The old gate** is the one in the child's drawing, hung on chains in his hall. Pushed from the front or the back it swings five times, coming down on one side and then the other, once after each move the player makes; the tile it will hit next is marked. It hits heroes as well. It is there so a traveller alone has a second blow.
- **The ending is a scene, not a death.** When the clasp breaks he goes for the watch tags, climbs the steps, says his two lines, and goes Still on the top step (`flags.verekStill`). He stays there. The hired bandits leave the keep.
- **The Night Table.** Six men at a table laid for twelve: the other six places are the day patrol's, who are called in two hours early. The soldier with the tray brings the Baron's breakfast back to the hatch every half minute or so, whether anyone is in the room or not; he drew the drawing on the wall. After the fight he waits by the throne instead.
- **Outside.** After the fight the gate guard turns the roster over when spoken to (`flags.rosterT`), and a relieved captain stands in the courtyard. If Grell is still locked in, word can be left with the captain (`flags.grellWord`) and Grell can still be let out. If Grell is out, the toll box is back on the bank at the toll road, with the fish in it (`flags.grellBox`): Grell is there himself if he went home, and wades in for it on arrival if he is in the party.

## Lantern Night and the well (C05)

Code: `src/90ze_lantern.js` (the festival, prefix `LN`/`ln`) and `src/90zf_eye.js` (the well and after, prefix `LW`/`lw`). No row of the town map is changed: everything is put down when the town loads.

- **The old feast is gone.** One dialog in the plaza used to end the chapter. Now the king offers a reward, the stranger is shown the treasury and chooses a bath, and the green is dressed from then on (`flags.lnBath`).
- **The little forest** is Nell's cupboard doors: thirteen flats from the washing post to the pear tree, painted with one picture across four door shapes. Her cupboards at home have no doors that night.
- **Who holds the far end** is asked once (`flags.scenery`: tobin / ashlow / grell / alone, or `none` if nobody did). It is kept for later chapters. A friend who is travelling with him walks round to the far end for the show; one who is not is found there by himself.
- **The show does not wait.** It starts at 19:40, or fifty minutes after a late bath (`flags.lnAt`). If he has not sat down, it is found already going, the far end lies in the grass, and Nell says so (`flags.lnMissed`). He still gets the lantern.
- **The show is watched close.** The camera goes to the sheet and pushes in (`JX.hold`), and the house in front of the green thins while it does.
- **The puppets are drawn, not generated.** Fourteen small canvases; no PixelLab was used for C05.
- **The lantern starts the ending, and only when he brings it.** Tess stands by the tower; "Go with her" is the one step he has to choose. "Not yet" is always there.
- **What is seen down the well is a round picture over the scene** (a small canvas above the game, like the page in the hall): the lanterns upside down, the row going out, the pupil, and for one line the furnace and the claw.
- **The eye is not named.** The speaker of "...TICK." has no name and no portrait. Rauth is not said anywhere in C05.
- **The stamp is only known if he saw it.** The line about Ashlow's drawer is shown only if he has been inside her house.
- **Afterwards the town is left as the night left it** (`flags.hour_taken` with `flags.feast_done`): one flat trampled, the sheet up, the children gone, the trough full, the baker and two carriers stopped on the lower street, Nell teaching the king to carry a bucket, a queue from the well to the washing green, a girl selling breakfast, and the watchman's daughter still walking the route with the lantern. The stone's socket in the tower is empty again; nobody turns back to stone.
- **Remembered:** `flags.gcake` (2: both halves), `flags.brass` (he wrote down "If the glass breaks, bring the brass"), `flags.scenery`, `flags.lnMissed`.
- **The well is the door north, and it is shut for now.** "Go over the edge" answers "Not yet". C06 opens it.
- **Old saves.** A save with the old feast already had is carried over as if the stone had been taken. A sitting closed in the middle of the scene at the well loads with the night over.

## The world goes on without you

A rule for every scene and every person from now on. The user's words: "the carriage moves on its own and leaves... the function of something existing despite us being there... things happen even when we're not there."

- **After a scene, people leave by themselves.** They finish what they were doing, pick up what is theirs, and go, on foot, in view (`sfGo`, or the cart's own drive). Nobody vanishes on a fade, and nobody stays standing where the scene left them.
- **Anything on a clock keeps its clock.** A round is walked, a queue moves up, a shift changes, whether or not he is in the place. In the place, that is `onTick`. Out of it, `onLoad` works out from the flags and the hour what has happened by now and sets the place to match.
- **Nobody waits for him to arrive.** If a thing would be over by the time he gets there, it is over, and he finds what it left: a glove on a wall, a cold fire, an empty step. The quest still has a way through.
- **He can fall behind.** Someone walking with him slows down; they do not stop and stare.
- **The Still do not move.** That is the curse, and it only reads if everyone else does.
- Not covered: the tutorial steps on the cart (they hold for the player), and bosses standing at their posts.

First uses: the cart after the opening; the six released at the toll walking off down the road; the orchard thief, who finishes and goes if the register is read first (`wkLoad`); the watchman, who goes slow instead of stopping when his supper falls behind (`wkWalk`).

## The chapter check

At the end of each chapter of `STORY.md`, before the next is started, the chapter gets a deep check: every beat the story asks for is listed, the chapter is played for real with everything shown written down, and the two are compared. The steps, the tools and the record of what each check found are in `CHAPTER_CHECK.md`. The tests live in `tools/check/` (`sh tools/check/run.sh c01`).

C01 was the first (24 December 2026). It found one fault that stopped the story: the watch could not be finished once Bramble's queue stood on the watchman's round. The lesson: a later chapter can break an earlier one, so the check for a chapter is run again whenever a place it uses is built on.

Also decided in that check: the clock tower leans left and the King's Hall leans right, as C01.3 says. A model can lean now (`M.lean`, px sideways for each px up; `b3Lean` in `90c_bld3d.js`).

## Ability effects

Everything an ability shows is drawn by one layer, `src/91c_vfx.js` (`VF`, `vf*`, and one function per ability in `vfx`). The old layer (square bits, a thin ellipse, a two-pixel zig-zag) is kept only for plain debris such as dust underfoot and loot.

**How it is drawn.** On top of the finished picture, at the screen's own sharpness and not the world's big pixels, so an effect is the sharpest and brightest thing in the frame. Colour is laid down first and light is added over it, so a violet spell is still violet on bright grass. Points are a place on the ground plus a height, so effects sit right under the 3D camera. Each effect also throws light on the ground around it (drawn with the lamps), and the big ones dip the whole scene for a moment so the spell reads.

**The four beats.** Every ability has them, in this order:

1. Gather, at the caster: 0.1 to 0.25 s. A ring of runes, a sight closing on the mark, shadow pulling in.
2. Travel, with a trail. Never a teleporting hit.
3. Impact: a flash, a ring on the ground, sparks, debris that falls and bounces, light, and the camera kick.
4. Afterglow: 0.4 to 2 s. A scorch, a crack, arrows left standing, sparks crawling on the body.

The blow lands when the effect arrives. `strike(..., {delay})` is set to the travel time, and `vfHold(m, t)` keeps a shoved body where it was until the blow that shoves it has landed.

**One look per job.**

| Job | Idea | Shapes | Colours |
|---|---|---|---|
| Warrior | steel and dust | crescents, hoops of knocked air, cracks in the ground, flung stone | white-gold, amber |
| Archer | wind and feather | thin straight lines, a sight, rings punched through, arrows that stay stuck | gold, leaf green |
| Thief | shadow and glint | ink smoke, a line too fast to see, one white glint, a fan of blades | violet-black, cold steel |
| Mage | the arcane | rune circles, orbs wound with threads, forked lightning, standing flame | violet, magenta, storm yellow, ember |

Thrown things and potions use the same layer: bomb, fire flask, blink, thunder, healing.

**Rules for a new ability.**

- Write it as `vfx.<id>` and call it from the ability's `run`. Use the job's colours from `VFC`.
- All four beats. If it hits, set the strike delay to when the effect arrives.
- Anything any creature fires as a plain arrow or bolt (`arrows.push`, `bolts.push`) is turned into the new arrow or bolt by itself, so enemies get them too.
- Counts go through `vfN()`, which halves them under Fast graphics. There is a cap of 900 particles.
- The rules of the game never read the layer. Nothing in it is saved, and the Turn-Stone does not need to know about it.

**Checking.** `tools/check/fx_gallery.js <job>` casts every ability of a job with the clock held and saves six moments of each; `fx_fight.js` casts all sixteen through the real path in a real fight and confirms damage lands and nothing is left running. Measured with six abilities going at once: about 1.4 ms a frame.

## Camera

- **Drawn back 15% everywhere** (`VIEW=.85` in `src/90_render.js`), both cameras and the phone. 1 is the old distance.

## Voices

Full detail and the working rules are in `VOICES.md`. The records are `voice/cast.json` and `voice/script.json`.

- **Who is voiced** (the user, 25 Dec 2026): the narration, main characters, vendors and quest givers. People who are only background and colour are not. The hero never speaks a line.
- **The hero makes sounds in a fight** (the user, same day): wordless efforts, as Link and Byleth do. Nine kinds, 31 takes, `voice/hero/`. Only the hero; companions keep quiet.
- **Goblins are ordinary voices**, not put-on goblin voices. Accents are English regional: Tumbledown is Northern, the road is West Country, the narrator and Inch are placeless.
- **No child's voice.** ElevenLabs refuses to design one, and it was not worked around. The girl on the step stays as text.
- **One voice per character, designed once**, saved, and its id written in `cast.json`. Model `eleven_v4`, the same settings for every line, one line per call, two takes.
- **A clip is found by who speaks and the exact words** (`voice/<voice>/<key>.mp3`), so there is no list of lines to keep by hand, and a rewritten line falls silent until it is recorded again. `tools/voice.py build` lists both kinds of gap.
- **Lines are collected by playing the chapter** (`tools/check/c01_play.js` writes every line said and every branch opened), not by reading the source.
- In the game: words appear at the speed they are spoken, music steps back under a voice, a skipped line cuts the voice, and there is a Voices volume.
- **The roster says who has which voice** (25 Dec 2026). `script/people.json` is the one list of people. `tools/voice.py build` makes the game's speaker-to-voice table from it; `voice/cast.json` holds only the voices themselves (prompt, id, settings).
- **What is only read is never spoken.** The narrator reads the story's narration and nothing else. Text from looking at a thing goes to the card and the log. The two helpers that put such text in the speech box (`showLine`, `ask`) mark it `mute`, and the voice player skips a `mute` line and never asks for a recording of it.
- **A line is spoken once in a conversation.** Coming back to a shopkeeper's first line after buying does not say it again. Words on the card that nobody says (the gold count) go in a node's `tail`, which is shown and not spoken.
- **The seven that were in doubt** (settled by the user's rule, 25 Dec 2026): the eye over the tower is voiced, and its voice is designed when Rauth speaks in C07; Quill is a quest giver from C12 and is voiced then; the story the Vale tells at the puppet show is spoken by the narrator; Vale (the guard hired for the cart), the apprentice, the salve woman and the wick man stay text.
- **There is a page to hear the voices and choose them** (the user asked for a place to hear them, 25 Dec 2026). `python3 tools/voice.py page` writes `voice/index.html`, and the user opens it as a private artifact. The page saves each pick, and the picks are read from its store, not typed out. It is rebuilt when a voice is chosen and when lines are recorded, so it always shows the whole cast as it stands.

## The script

`SCRIPT.md` is the way in. The full lists are in `script/`.

- **Every line is written down in one place**, and the pages are made from the game and the story, not typed. `node tools/lines.js` reads all text out of `src/*.js` with its speaker; `python3 tools/script.py` writes the pages.
- **Two readings, kept apart.** What the game says (`script/lines.json`) and what `STORY.md` gives word for word (`script/story.json`, 237 lines). `STORY_LINES.md` lays the story out section by section with what is still to write.
- **`script/people.json` is the roster**: who each speaker id is, the part they play (narration, main, companion, antagonist, boss, vendor, quest giver, background, thing), and whether they are voiced. A new speaker gets an entry there.
- **Kinds of line**: spoken, narration, passing remark, Inch's note, what the courier says (a choice, never voiced), and text that is only read (looking at things, journal, cards, notes, descriptions).
- **A chapter's lines are drafted from its "Still to write" list and read before the chapter is built.** The story's own lines go in word for word.
- **The chapter check now ends with both tools**: every line the story gives for the chapter must be in the game, and no speaker may be without an entry in the roster.
- Found on the first run (25 Dec 2026): all 65 of the story's Act I lines are in the game; "Cindermaw" was still on screen in four places; 31 old lines in `72_quests.js` were never said; seven speaker ids were missing from their voices. All four are dealt with (the user said go, the same day): see the next two sections.
- **The first draft of a chapter is kept in `script/drafts/`.** `script/drafts/C06.md` is the first. A draft is for reading and changing; nothing in it is in the game until the chapter is built.
- **How a draft is written.** Every line says where it came from: `story N` (the story's words, never changed), `prose` (cut from the story's telling and turned to "you") or `new`. Narration is kept to what cannot be seen, as in Act I; what the picture has to carry is listed under each scene as "Shown, not told". The draft ends with what the story leaves open. `python3 tools/script.py` counts each draft and writes the numbers into it.

## Nobody in Act I names the dragon

`STORY.md` never says in Act I who broke the Sun-Clock, and the first dragon in it is a drawing on a freight sheet in C07 with RAUTH written under it. The game had "Cindermaw" on screen in four places from the first design. So:

- **Tinwhistle names nobody**: "When the Sun-Clock broke, time stopped flowing and started TAKING TURNS."
- **A dragon is hearsay.** The burnt tree: "They say a dragon's breath did this." The great skull is "bigger than any dragon". The keep's skull lamps are "The Baron's lamps."
- **The name Rauth is not on screen before C07.** In the code the eye's comment says whose it is; no text does.
- **The old keep fight and the old Lantern Night are deleted** from `src/72_quests.js` (31 lines nobody could reach). `baronCharge` and `baronUndo` now have one definition each, in `src/90zd_keep.js`.

### The voices are chosen (29 Dec 2026)

- **The user picked**: the narrator is the man (take 2 of his), Nell 2, the driver 3, the watchman 1, Snout 2, Bramble 1. They are saved, and all their lines in chapter one are recorded (77 with Inch).
- **Inch is take 2, made higher and given a buzz** (pitch up 1.27, the voice driven hard and fluttered at 58 a second underneath). The recipe is `treat` in `voice/cast.json`; `tools/voice.py take` puts it on every new Inch line. The 13 lines are recorded.
- **All the hero's sounds stay.** Nothing is left to choose on the voices page until new parts are cast.
- **The hero's fight sounds have two characters**: the plain efforts, and 23 funnier ones (a yelp that cracks, an offended "ow", an "eep", a very dramatic end). They are mixed, so the joke does not come every blow.
- **One take of each line, measured**, and only the odd ones made again.

## What a seller says

Code: the `VEND` table and `shopNode` in `src/65_dialog.js`. Checked by `tools/check/vend.js`.

- **Four moments, one short line each**: when he comes back, after a sale, when he is short of gold, and a word called after him as he goes. The first visit keeps the seller's own greeting.
- **The words are in one table** (`VEND`), one row per seller, so a line can be changed in one place. A seller with no row still works and says nothing extra.
- **The goodbye is a passing remark**, not a card to press through: it appears over the seller as he walks off, and it waits if someone else is talking.
- **Marigold's beds are free**, so in place of a sale she has what she says when he wakes: one line for morning, one for evening. She says it only if he is still in the inn.
- **Sorrel lends, she does not sell.** She has a line for his return and one called after him.
- **Bramble's stew is always offered.** With under five gold she says her "short" line; before, the choice was hidden and he could not tell why.
- **The gold count is not spoken.** It is the card's `tail`.
- Remembered in the save: `met_bramble`, `met_fennel`, `met_marigold`, `sorrelKept`.

## C06, The wrong side of winter (29 Dec 2026)

Code: `src/90zg_post.js` (the well, the sorting house, shared tools), `90zh_hush.js` (Hushpine), `90zi_rime.js` (Rimehollow), `90zj_school.js` (school, night, drawer), `90zk_gate.js` (ridge and Wolfgate), `90zl_bell.js` (Frostbell), `90zm_dispatch.js` (his name), `90zn_north.js` (afterwards). Checked by `tools/check/c06_*.js`.

- **The words are the draft's** (`script/drafts/C06.md`), changed only where the staging needed it. Linn wakes in the choir with her hand at the rope, so the line says "in the present" and not "at the back of the shed".
- **Snow is part of the light, not a coat of paint.** In a place with snow every man-made roof and ledge gets it from one switch in the 3D shader (`uSnow`), and rooms in the north are lit by the snow outside (`C6COLD`).
- **Light holds wolves.** Winter wolves will not step into a lamp's reach. The sled throws the guard's lamp round the woodpile for as long as it is left there. Take it (it is a good shield) and the wolves are back on the road within the hour.
- **The Wolfgate shuts by the step, not by the clock.** Each step into the pass slides one sheet of ice. The third step sends him back. It cannot be passed in C06.
- **The Frostbell fight is won by not fighting.** The Prior cannot be killed: at no health he kneels five turns and the minute stands him up again. Winning is four shutters open and three turns spent waiting beside Linn. Her count is three pulls, and each needs one of his turns.
- **Everything that can be lost there is told a turn ahead.** THE KNIFE! before the rope is cut, THE BAR! before a shutter is shut. A blow or a shove stays either. A cut rope is back in four turns.
- **Ring it first and nine people fall**, on screen, and the room goes back to the start. He keeps his wounds.
- **In a fight he will walk to a thing he is told to use** (click a shutter across the room) and stops when something hits him. This holds in every fight.
- **His name is the one typed before the first battle** (`flags.name`). Until `flags.named` the game calls him Stranger; after it, the name is on the health bar, in the messages and at the top of the journal.
- **Linn's students take a day to find**, wherever he is. The bell is rung for practice whether he is listening or not.
- **What he keeps cannot be sold.** The wrapper, the seal, the parcel and the six addresses are under "Kept" in the party page. The parcel stays wrapped until C07.
- **The map page has a second row** for the north, once he has been down the well.
- **The six addresses are the children's own** (the user, 30 Dec 2026): where the six of them went to live, two hundred and forty years ago. Linn goes to the coast ahead of him to find them, and is home with two students by the time he reaches Ferrymoor (`flags.linnBack`).

## When the device runs short (29 Dec 2026)

The user: "after completing the first knot, nothing would load in the house or outside." Code: `src/99_rescue.js`, `b3Lost`/`b3Revive` in `src/90c_bld3d.js`, `ostTidy` in `src/01_music.js`. Checked by `tools/check/knot_out.js`, `knot_real.js`, `rescue.js`, `sound_mem.js`, `memory.js`.

- **Likely cause, not proven on the user's device**: the game ran it out of memory. Every music track was unpacked at the start and never let go (some 44 MB each, 270 MB in play, 314 after the opening). A browser that cannot give another picture leaves the menus up and the world black, which is what was described.
- **Music files are kept, and only what plays or is about to play is unpacked**: the place's track, the fight's, the boss's where there is one, and one more. About 110 MB. Any new long sound follows this rule.
- **At each door the chip lets go of the pictures of the place before.**
- **A graphics chip taken away is asked for again**, and everything is sent to it anew. Until then the plain pen draws. This works in a Knot, in a talk, and with fast graphics off.
- **The world is never left empty.** If the pictures are gone, if none can be had, if a place fails to build, or if nothing has drawn for two seconds, the game saves where he is, starts afresh and goes straight back in. Out of a Knot he is put at its mouth with all he found. If it happens again within a minute it says so instead of trying forever.
- **A shape made in the middle of a frame draws what is waiting first** (`gxFree`). Before, the first shape made outdoors after a Knot was written over with sprites.

## He wakes in the Hollow (29 Dec 2026)

The user: the scene where he is found "should be more picturesque", in a clearing in the forest, lower than the road; "he should be all mossed up, and the whole area's covered up by growth"; Inch is busy with something and is "just as surprised too". Code: `src/90zo_hollow.js`. Checked by `tools/check/wake_now.js [pen] [phone]` and `hollow_out.js`.

- **The Hollow is its own small place**, joined to the south end of the Petal Road, not more rows on the road's map. Saves, the cart's distances and the cost of loading the road stay as they were. The user allowed the change to the road's south end: one gap in the trees.
- **He has stood there so long that the wood has used him**: moss, ivy and flowers over the stone, a robin on his head, and pieces of a broken dial sunk in the ferns.
- **Inch is not looking for him.** Inch is going somewhere under a leaf, out of the rain, and walks straight past. Then comes back, and gives him the leaf.
- **Both of them jump.** He moves a finger, the moss bursts off, Inch bolts behind a fern. The leaf stays where it fell.
- **The spoken lines are unchanged**, so the recordings still fit.
- **A tap or a key goes straight to Inch's question**, after two seconds.
- **He can go back.** His footprints are there. Nothing else is, so far.
- **A place can draw its own leaves against the lens** (`fore()` on a map), where the usual dark foliage would cover what matters.

## The Hall of Paths: choosing how he starts (29 December)

- NEW GAME opens a hall behind the title's stone wall: four stained-glass windows, one for each path, with a hero in stone at the foot of each. Choosing one lights its window, throws its colours over the carving and the floor, and wakes the statue from the feet up.
- It never scrolls. The hall takes the height the tablet of words leaves it. Where four windows do not fit side by side, the view stands in front of one and slides to the next, by swipe or arrow.
- Few words: one line for the path, one for its weapon and armour. An ability says what it does when it is pointed at, tapped or tabbed to. Health and attack are left out, because all four start the same.
- Built in `src/96b_paths.js` (`PTH`, `pth*`), with the title's relief method. The stone is lit once per screen size; a frame only lays pictures over each other.
- The menus' blur behind a panel is switched off on this screen: it cut the frame rate by half and nothing shows through.

## The Hollow, made readable (29 Dec 2026)

The user, on a phone: "so much clutter and not enough 2dhd dynamics in the scene, it's also hard to see what is walkable and what's not". This replaces what the section above says about how the clearing is planted and where the way out runs. The scene and its words are unchanged. (The scene has since changed: see "Inch has a friend who never answers".)

- **Bright floor means walkable.** The glade and the path are lit, short grass with nothing tall on them. Everything else is one dark wall of fern and trees, or water. Worn stones lead to the way out, where the light is. The same rule should hold in any new outdoor place.
- **Few things, each at an edge:** a mossy rock, bluebells and toadstools by him, a few lilies and reeds, one piece of the dial. No random undergrowth, stumps, swings or bird boxes: nobody has been here.
- **The pool is in front**, so an upright phone has still water in its lower half, not the tops of trees. It reflects the woods, the hero and Inch, and the rain makes rings on it.
- **Depth comes from tone and air.** The woods go darker and bluer in steps, the farthest into mist. Beams, drifting mist and dust move all the time; near specks are out of focus. The ground and the trees' tones are painted once per visit (about 0.15 s in the test browser).
- **On phones:** the tip box stays clear of the small map, the side buttons start below it, and tips say "tap" where there is no keyboard. In the prologue the skip label is at the top right, off the speech box.
- **The iron upright on the prologue's dais is gone.** It read as a drawing fault on a tall screen. The blade and its guide are still in the close-up, where they matter.

## Inch has a friend who never answers (29 Dec 2026)

The user: "It should be almost like [Inch] has been decorating this statue for a while... And then all of a sudden, he brings something that he found that wakes up our character." It opens on Inch looking, then the favourite spot, then the thing goes in; and every placement has a layered, whimsical "boop". A first version covered him in toys (a spoon, a sock, a paper windmill, a bell). The user: "All those random knickknacks on top does not look good whatsoever... a few less things. Maybe like a necklace, some flowers, and then the last thing he puts on, the hat or... a crown... That's what causes it to break. But make sure that they're all faded and a part of the creation, or part of the growth. Also have him a little bit more part of the growth." This replaces what "He wakes in the Hollow" says about Inch walking past under a leaf, and the robin. The place, the fright and the spoken lines are unchanged. Code: `src/90zo_hollow.js`.

- **He is part of the bank.** Head, shoulders and one held-out hand are still stone; from the chest down he is leaf and ivy, with ferns behind and grass at the foot, and no hard edge where he meets the ground. His face is clear and his eyes are shut.
- **Three kinds of thing, no more:** a string of snail shells and acorn cups (on him for years; the string has rooted), flowers (most have taken), and today's crown.
- **Everything uses one faded palette** (`HLWPAL`), and what is put on him is painted into him, not laid on top. Nothing on him has a black outline or a bright colour. Keep to this for anything found in old, overgrown places.
- **What Inch finds today:** a daisy, a bluebell from behind the rock, and a ring of dull gold under the pool, with briar grown round it. Inch carries it round the middle, like a hoop.
- **The crown breaks him.** Light starts under it, creeps down his face while Inch asks the usual question, and goes all the way when the finger moves. Inch has turned round and sees none of it until then.
- **Why the crown:** it is a piece of the Sun-Clock, the thing that stopped him. `STORY.md` later has a sliver of the old dial nudge a stopped guide along, so the same thing works on him. **Never explained**; the only hint is in what he sees if he looks at it: there are hours marked on the inside.
- **The sounds are a tune.** Each boop is five soft layers (a round note that dips and springs back, a wooden tap, a puff of air, a low bump, a twinkle): C, E, then G with a chord. They come back down when he wakes. All made in code.
- **Afterwards** there is a ring of torn moss where he stood, and the crown lying in it.

## Turning the view (29 Dec 2026)

The user: "the map can sometimes be complicated. Can we add a turn view... if my character's facing north and I turn everything right, he should still be facing north, but now I'm seeing the side of his face." Code: `src/90ba_turn.js`. Checked by `tools/check/turn_view.js`; any test can be played from another side with `TURN=1`, `2` or `3` in front.

- **Quarter turns**, left with R and right with E, or the two round arrows (beside the small map; in the corners of the pad on a phone). The view swings round in under half a second. It costs no time in a fight.
- **People face the way they face.** Turning shows another side of them, from the art they already have. Buildings, props and Knot walls are models and simply turn. Trees and plants stay flat pictures and always face us.
- **Up is up.** Keys, the pad and swipes go the way they point on the screen. The small map turns too.
- **Seen straight, always:** house interiors, the Hollow, and every scene. The view goes back by itself, and returns to the side he chose afterwards. New rooms with a painted front wall belong in this list.
- **Everything new is behind `if(C3.a)`**, so the straight view costs and looks what it did.
- **Anything drawn in the world must say where its feet are** when it is added: `trnAt(x, y, draw)`, or the seventh field of an entry in the draw list. Without that it lies on its side when the view turns.
- **The night reaches the treetops at the edge of a map**, from every side. (This was wrong before the view could turn, too.)

## Fights have to be thought about (29 Dec 2026)

The user: "I can basically just auto-attack my way through stuff, and it doesn't seem to affect me or kill me. There's not a lot of need for strategy." Code: `src/46_wits.js` (every number is in `WITN`). Measured with `tools/fight_sim.js`: `auto` only ever attacks, `mix` is an ordinary careful player.

- **They read him.** The same plain attack on the same foe from the same spot is turned aside (a third of the damage) and the foe hits back at once. Moving, shoving it, or any ability clears that. A shooter is read for standing still. Things that do not think (slimes, spores, bats, imps, the Rot Mother) never read.
- **Everyone winds up.** A foe beside him alternates a normal hit with a heavy one on a red tile, over twice the damage. If he is not there, it is off balance: it loses a turn and takes over half as much again.
- **Being surrounded hurts.** Each other foe beside him adds one damage to every blow. The Warrior's shield covers the first of them: he has to stand among them.
- **Steal the turn.** Kill a foe that is winding up, stunned, rooted, frozen, blind or off balance, or with a shove, and he acts again at once. The same move cannot steal twice in one chain. **It gives time, never health** (no free heals).
- **Foes that think have 40% more health, and all but rats and the hand-made bosses hit 20% harder.** Rats, bosses and everything inside a Knot keep their own numbers; Knots were already tuned to be hard.
- **Everything is on show before it happens.** An open eye over a foe: it has read him. Gold sparks: wide open. Pointing at a foe says what a plain attack would do (`-6`, `KILL`, `READ`, `STEAL`). No level label while one of these is up, so there is one thing to look at. Each rule is told once, in one line, the first time it happens.
- **A red line shows everywhere the shot could land.** It used to stop at his feet, so stepping straight back looked safe and was not. Use `teleReach` to draw or judge a warning; `teleTiles` is only where it lands now.
- **The test for any change to fights:** attack-only play should lose or limp home from level 3 on, with every job, and careful play should win. Run the sim before and after.

## C07, Downhill to the sea (30 Dec 2026)

Code: `src/90zp_south.js` (name, gloves, freight sheet, landing, packet), `90zr_ferry.js` (Ferrymoor, the first bow), `90zs_reeds.js` (the reed cuts, the stalker), `90zt_abbey.js` (the Sunk Abbey, the nineteen, afterwards), `90zu_glimmer.js` (the ship that went inland, the Room of Replies, up the river). Checked by `tools/check/c07_*.js`.

- **The packet is a real journey.** It leaves whether he has looked round or not, days pass, and the drawings of Rauth pile up. RAUTH is named here for the first time.
- **The bow takes everyone on the tow roster at once**, and only them. Who stayed standing is the clue, and he has to go and ask.
- **In the reed cuts he is a boat.** He stops rowing at a fork and the water shows the way: two rows of flowers. The lamps are lies. Moss stops the boat for him; Tinwhistle notices that a false lamp does not smoke. Either way the flowers are there for anybody.
- **The boat holds two and a wisp**, so friends wait on the quay (`inv.ashore`) and rejoin when he is back.
- **The stalker is fought with the boat.** From behind it hooks and drags. Between two standing chimney pots it has to come alongside, and that is when it can be hurt. It breaks the pots, so the place must be changed. Attack-only play loses.
- **Nineteen, and no right answer.** Both lists can be read first. `flags.reeds` is `up`, `abbey` or `share`; `flags.sella` is `with`, `stays` or `later`. No extra medicine ever appears. Later chapters read both.
- **The canvas helps exactly one person**, whichever he chose.
- **The ship is lit by Inch, not by a switch.** It is dark timber until he comes out with his answer. The camera draws back so that the whole hull is seen at once, and this is the only place it does.
- **Inch keeps the credit for the picture**: whatever he picks, Inch says no.
- **The tooth goes in a pocket** in the paper that held the gloves (`flags.tooth` 2). C08 has the father.
- **A place may set its own floor of light, sea colour and zoom**: `cur.lum`, `cur.sea`, `GLM.wide` or `JX.hold`. Drawn back, the ground layer may be larger than the screen.
- **One of Linn's six is on a maker's plate**, on the tow boat at Ferrymoor.

## C08, The Western Stair (30 Dec 2026)

- **Floors have real height.** A map may give `rise:(x,y)=>px` (`src/90bb_rise.js`). Models stand on it by themselves; `p.up` overrides. It holds in all four views.
- **A place inside a mountain** sets `cur.deep`: one light, no day and night, everything seen, no moss or snow on the stone.
- **A place built as one model** marks it `p.all` (never dropped, always drawn first) and big things in front of him `p.see` (they thin out).
- **The breath comes by itself.** If he does nothing on the landing it still comes, and the apprentice still goes down.
- **Two ways in, and the world keeps the time.** The gauge hand goes down 150 game minutes after he first reaches the city, wherever he is. By the ledge, in time, he catches them (`flags.gauge` `held`); otherwise `late`. By the kitchen there is a place to rest. `flags.behind` is `kitchen` or `lift`.
- **The vent bells breathe one step in four** and glow the step before. A mistake costs a little and throws him back; it cannot kill.
- **The attendant cannot be killed.** Its hit points are its arms. It stays where it last put something back, so the trick is to open the far end; the middle needs its arms off. Under its chest the weights go over him. Attack-only play loses.
- **Every bell is also seen**: it swings, the wall shivers, dust comes down in rings, and the number is written.
- **`flags.bellsWay`** is `bells` (seven names on the board) or `force` (seven chalk numbers, pending the hearing). The families are safe either way.
- **The seven households**: Harrow, Pell, Vane, Dunmore, Ottery, Pell, Marlow. The two Pells are brother and sister and do not speak. They tap.
- **They leave by themselves** (`flags.outT`). If he goes out into the square within an hour and a half he sees them go up; if not, they have gone.
- **When a slow machine is given a smaller picture it is painted again at once.** Before, it went black for one frame, everywhere in the game.

## The PixelLab library (30 December 2026)

- **One page holds everything PixelLab made for this game**, used or not: `library/pixellab/`, built by `tools/pixellab_library.py`. The sheets are lossless, so it is also the only copy in the repo of the unused monsters' full animations, the 64 drawings of each icon and the hand takes.
- Left out: art on the same PixelLab account that belongs to other projects, and 16 characters that failed there and have no picture.

## C09, What a second sells for (30 Dec 2026)

Code: `src/90zz_a_seam.js` (the mine), `90zz_b_forge.js` and `90zz_c_crew.js` (the forge and its people), `90zz_d_wire.js` (the receiver, the dragon's knee), `90zz_e_rest.js` (Beren, the clerk, Hemmer's Rest, the ice). Checked by `tools/check/c09_*.js`.

- **In the mine, things finish when nobody is looking.** The nail, the wedge and his own blows all wait until he turns away. An enemy's blow lands again a turn later on the same spot (orange), so he may not stand still.
- **The forge shows two outlines**: red is the stroke, the narrower one is the stroke that was sold, one bed on. The beds move, so the way to break the drive pins is to bring a pin under a hammer.
- **The hammer has three ends**: the carriage under it, the Master pulled clear, or neither (`flags.hammer` `cart`, `pull`, `left`). He lives in all three. C17 and C18 recall it.
- **The receiver is a lesson, not a lock.** Two wires, one tongue: one lamp out is one click. It comes back in C17 and C18, so every step can be seen and heard. The cut must fall on the beat; missing it costs only another go.
- **Tobin knows the loaf.** With him there, he sits down on the floor. Without him the wages clerk makes a rubbing (by himself, if he is not asked), and Tobin's answer is waiting at Hemmer's Rest with one more tooth drawn in (`flags.rubbing`, `flags.wrapBack`).
- **Beren comes, or does not** (`flags.beren` `with` or `home`). He never fights. If he was not spoken to he asks at the cage gate. If he stays, he writes on the inside cover of his bird book for a feather (`flags.feather`).
- **Hemmer's Rest has no quest.** Free soup, a bed, no thanks wanted. Every door has a second, brighter handle by the floor.
- **Looking up is a choice.** Three breaths under the shovel he saw from the other side in C06.
- **The mine uses four finished monsters** nobody had met yet: gear-mite, wind-up soldier, cuckoo turret, pendulum automaton. `escapement` is still unused.
- **A wrap-around texture has to be 64 or 128 on each side**; anything else is drawn black by the graphics chip.

## C10, The town built from his rubbish (31 Dec 2026)

Code: `src/90zz_f_ember.js` (the town), `90zz_g_lots.js` (the night in the barn, the auction), `90zz_h_baths.js` (the baths, the offer). Checked by `tools/check/c10_*.js`.

- **The people here are stand-ins.** PixelLab had 6 generations left, so all 19 were drawn by `tools/standins.py` from finished figures. When the generations renew, put the real export in `art/px/<id>/`, take the name out of `CAST` in that script, and pack again. Nothing else changes.
- **The town is what the dragon threw out**: cog walls, a street of slabs stamped REJECT, a sawn bell for the bathhouse porch, a clock face for the auction floor. It is always red midnight there.
- **C09 now rides straight in.** The end card is followed by Emberstead, not by a walk back to Hemmer's Rest. The cage goes both ways. An old save made at the end of C09 finds "Ride to Emberstead" on the cage.
- **The queue, the pilgrims, the lots and the sluice run on their own clocks.** If he does not come for lots forty to forty-three they are sold, and the miner lets him look before they are collected.
- **Who gives the coats** (`flags.coats`): `theirs` if Grell and Sella are both with him, otherwise `lost` (the attendant's lost property, with eleven pins). They come back in the ending either way.
- **The badge**: `flags.badge` `saw` or `asked`. **The knots**: `flags.knots` `here` (Ashlow ties one) or `post` (she writes back).
- **The offer is one scene in the end bath.** Every question can be asked. The red thread crosses the real floor to the attendant. Press or lift (`flags.bathPress`) changes what he almost did, not what follows.
- **He does not say no.** The seal comes out of the bridge again and Rauth is left to expect him (`flags.bridge`). C11, C12 and C22 use it.
- **Bathers stand about in robes.** Nobody is in the water.
- **Somebody walking across the only way through no longer cancels a click.** He waits up to two and a half seconds for them. Everywhere in the game.

## C11, The camp that moves (31 Dec 2026)

Code: `src/90zz_i_bellow.js` (the camp, the drake), `90zz_j_crown.js` (the climb, the fork, his door), `90zz_k_heart.js` (Heartfall and the first fight), `90zz_l_pulse.js` (the last inspection and the ending). Checked by `tools/check/c11_*.js`.

- **The camp moves by itself.** The kitchen, the bunks and the people shift on a clock of their own, and a new vent opens where the stove stood. Nobody waits for him to look.
- **The drake teaches the dragon.** One lunge at him, then one at the square he dodged into, warned by a white line on its ribs. Rauth uses the same white line. Cold vents and a damper stop both of them.
- **Rauth is drawn, not a sprite.** Seven layers, moved every frame (`hrtDraw`), in depth order with the ribs and the gallery (a prop may now have its own `draw`). He is as tall as the house under his wing.
- **The first fight is about where to stand.** Three fifths of the floor, then the other two fifths. Freeze the grate by opening a cold vent and standing so that he breathes across it, then haul. Four hauls. However far off the vent is, there is always time to get back and haul twice. Hitting his hide does next to nothing. Attack-only loses; standing still loses.
- **The second fight is not about him.** The marks turn on his own fastenings. Pins, hinge or chain, eight pieces of work, in any mixture. Now and then everything turns at once, and the ribs are the only shade.
- **Nothing is fought twice.** The glass (`flags.cradle`) and his lying still (`flags.still`) are both safe points. A second go starts with at least three fifths of his health.
- **Cold abilities:** no job has one yet, so the vents do it alone.
- **He keeps his word and his chair.** `flags.collar` is the town's brass collar, with scratches under the lip, for C12. The chair that faces the door is Orris's. Paper tags on the chairs, and Rauth's own chair, are C12's.
- **Heartfall sets its own camera distance** from the window, so that all of him fits.
- **Inch's tips are shown once**, on the card. They used to be repeated in the line at the bottom.
- **The people of the camp and the drake's scars are stand-ins** (see PIXELLAB.md).

## C12, The man with the leather case (31 Dec 2026)

Code: `src/90zz_m_home.js` (the quest, what the chapter's parts share, what he carries), `90zz_n_case.js` (Orris, the names, Heartfall afterwards), `90zz_o_lift.js` (the governor, the old junction, the brake, the way home), `90zz_p_supper.js` (Tumbledown and the inn). Checked by `tools/check/c12_*.js`.

- **Waking Orris is only waiting.** Eighteen waits, at most one a second or so, and no meter. Things happen meanwhile: the umbrellas open one by one, soot lands, Rauth asks whether it is meant to take this long. Walking away loses nothing, but nobody wakes for someone who leaves.
- **The dragon drew what he saw** on the back of the survey plate. The older engraving lies under it. Neither says what the hero meant to cut.
- **Six names end the list**; the rest of the hundred is implied. Ashlow gets one copy, Inch learns the other. `flags.cseN` holds which he read.
- **Heartfall afterwards** (`flags.homed`): tags on the chairs, porters measuring the slide, Rauth's own chair turned to the door.
- **Hands in pictures are painted by a tool**, `tools/check/c12_case_hand.js`, and kept as pixel runs. Change the tool, not the numbers.
- **The Heart goes into the ore cage on the crews' own clock.** If he is somewhere else, it goes in without him and they say so.
- **The brake is about letting teeth go by.** The lift climbs one tooth a beat; most are worn. It is timed on the clock, not on frames or sound. A miss costs only another go.
- **The lift stays.** From then on Frostbell, the old junction and the Bellows are one ride apart, both ways.
- **Three days home**, by three pictures or on foot.
- **Tumbledown got by without him.** A bucket line, a rota on a door, a baker with a candle. The people of the night the stone was taken are gone from `flags.homed` on. The king is third from the end, and goes in at half past six.
- **The town's clock runs from `flags.reset`**, four minutes slow, on the tower and on every model of it.
- **The filing cannot fail**, but it can be rough (`flags.file` `gentle` or `rough`), and the scratches stay.
- **The change of watch and the two bowls come round again** the next evening if he misses them. A bed, a rest, or sitting with the girl brings him there.
- **The testimony shows one line only**: Saltstair, first witness, age nine. The rest is C13's.
- **Anything carried in town is a small 2D piece.** One moving 3D prop makes the whole town redraw.
- **The goal arrow** used to flip when a goal was far behind the camera, and could hide under the buttons on a phone. Mended everywhere.

- **C12 after the playtest.** Before naming a flag, search for it in every earlier chapter; test start states must hold what those chapters really leave. `camBox` is for wide windows: `riseCam` lets go of it before he leaves the screen or goes behind the buttons. XP for a quiet ending is paid at the next door, not on the scene. Cards leave out what cannot be done from here.

## The map of everything built (31 Dec)

- `tools/check/worldmap_data.js` lists every map and its ways out; `worldmap_shots.js a,b,c` takes each one drawn back whole, with its fog and dark lifted; `tools/worldmap_page.py` puts them on the painted world map and on a plan of each region (`tools/worldpage/index.html`, written to `dist/worldpage/`). Run all three after each chapter.
- Places the painted map does not name (the Hollow, Rowcross, the Toll Road, the Old Landing, the Seam, Hemmer's Rest, the Old Junction) are put where the story and the game's own exits say, roughly.
- To fix with C13: the last objective says "Saltstair, by the freight line". C13 opens at the night market in Tumbledown, where Saltstair is told, and then goes to Plumstairs.

## Every room its own shape (31 Dec)

The user: every room should have its own look and shape, as long as it fits. A few templates may serve ordinary rooms, but a unique building must feel unique.

- **The rule: nothing is built as a plain box from now on**, indoors or out, unless the story needs one. A room's shape comes from what the room is for: the sorting house runs down to its door like a hopper, the baths are round where you come in and square where the tubs stand, the night watch eats at the foot of a corner tower.
- **How** (`RMSET` in `src/90o_rooms.js`). The walls follow the map's outline by themselves: tall where nothing lies behind them, cut low where they would hide the floor. Then: `cut` slices a wall tile diagonally, `lv` lifts parts of the floor (4 px steps, at most 16), `zone` lays another floor, windows and lamps can go on side and slanted walls, `half` is the wood of a half wall. A wall one tile thick with floor on both sides is a half wall by itself. The remarks beside `RMSET` say how each is written.
- **Changing an old room:** keep the places of furniture, people and scenes, because saves and scenes go by tile. Take away unused corners; add bays to the right and the front; move the door outward and its `start` with it.
- **Rooms with their own wall code:** `TUBO` is the baths' outline, corner by corner. The receiver, the Iron Lip and the Sunken Dial follow their map rows.
- **Check:** `node rm_look.js id,id tag` in `tools/check` takes a picture and lists floor nobody can reach, things out of reach and people in walls. `shape_data.js` then `tools/shape_review.py` measure every floor in the game.
- The Petal Road and Tumbledown: the user said yes on 31 Dec. See the next section.
- **Nobody stands on half a tile.** A walk may end between tiles for the eye (`rx`, `ry`), but `x` and `y` are always whole. Emberstead's bath queue broke this, and the world was not drawn while they stood there. `node npc_row.js map` looks for it.

## Hills, and the first two maps with a shape (31 Dec)

The user said yes to reshaping Tumbledown and the Petal Road, "those 2 first". The other outdoor maps and Chapter 13 wait for a look at these.

- **Nothing that stood there has moved.** Old places keep their tiles, because saves, scenes and walks go by tile. Maps only grow to the right and downward.
- **Tumbledown** (46×32 to 66×52): the hall and the clock stand on a hill. Three new ways: *the lower lane* (down past Pebble's: three houses, a brook, the stone bridge with the apple), *the turnip terraces* (through past Fennel's: numbered beds, dry walls, the judging tent), *the lookout* (above the Rowcross meadow: a fire you light once and it stays lit, `flags.beaconLit`).
- **The Petal Road** (50×34 to 74×52): the north-west meadow is *the bluff*, with rock all round and one ramp; the mill stands on a knoll. New: *the ford* (stepping stones to an island with a weeping cherry and a bench) and *the miller's rye* with its barn. Each side way ends in a chest or something to do.
- **The apple** (STORY C02.1) is built on the lane's bridge: it hangs over the dog's nose while the girl gets her hand under it, and again. They go in at dusk. In a later chapter she misses, and the dog gets it (STORY line 2336).
- **How:** `landOn(id,(x,y)=>px)` in `90bc_land.js` gives a map a lie; people, trees, models, lights and the camera ride on it. `landRock(id)` in `90j_rocks.js` turns ground too steep to walk into rock. `vlGrow(id,w,h,fn)` in `90zz_q_vale.js` adds ground and puts deep, dark wood behind the trees.
- **Height never decides where he can walk.** With Fast graphics, or no graphics chip, the same map is flat and plays the same; the rock is then a low ridge.
- Water stays on one level. Buildings stand on flat ground. Slopes people walk on are gentle.
- **Never let `tools/maps.py` repaint `town` or `road`.**
- **Check:** `GX=1 node land_look.js map out x,y,turn,clock` takes pictures and lists sloping water, things out of reach and rules broken for decorations.
- A place with no walls no longer keeps empty pictures of them, so the bigger maps use no more memory than the small ones did.
- **A tap on a hill** goes to the ground he can see: where a crest hides the tile behind it, the nearer tile wins. `GX=1 node land_tap.js map x,y …` checks it from all four sides.

## The battle test: a turn-based RPG fight in its own arena (31 Dec 2026)

Asked for: fights that pop, like a classic turn-based RPG with Golden Sun's effects and moments; roaming creatures, a big transition, an arena per dungeon, and free movement outside fights. On trial in the mill cellar only. It is off unless the page sets `window.COTT_BATTLE` or the address has `?battle`; the public game does not change until it is judged.

**The camera** (asked for: "how Golden Sun and similar do their camera work, so it's not just a flat plane"). What those two games do, from reviews and fan write-ups found by search (their pages could not be opened from here):
- While you choose, the lens stands behind the party and looks over their shoulders.
- Once you commit, it swings away and goes round to whoever is acting; the widest swings come round far enough to see the party's faces.
- The fighters are flat pictures. What moves is where they stand, how big they are, and the backdrop. A little chance in the angle keeps two swings from matching.

What we do with it:
- An arena is a whole round room, built on all sides (`src/92a_arena.js`), never a stage with one back wall. The wall between the lens and the fight is taken away as it passes (`btSee`).
- The grandest thing in the room stands where the party looks: -28 degrees.
- A shot is a few numbers (`btShot`): which way, how steep, how wide, how near, looking at what. (The drift and the chance in the angle were taken out on 1 Jan: see "After the first play" below.)
- The lens can now tilt (`C3.pit`). `null` is the 30 degrees everything else is drawn at.

### How the fights work (1 Jan 2027)

A trial only. It is off in the game (`BTL.on`), and the main game is unchanged until it is judged.

- **To play it:** open the game with `?battle`, or set `window.COTT_BATTLE=1` before the script (`tools/battle_page.py <folder>` makes that page, after `tools/make_itch.py`). A card picks the job and whether Tobin and Grell come. The trial never writes to a saved game.
- **In the cellar you walk freely.** Packs roam, notice and chase (`92d_roam.js`). Touch one and the clock hand breaks the picture into twelve. Catch a pack from behind and you go first; be caught and they do.
- **Turn order is the main mechanic** (`92b_battle.js`). The strip on top shows who goes next. Shoves and breaks push a foe down it, and a stolen turn moves a friend up.
- **Every foe shows its next move**, its strength and its target. A wind-up can be broken by hitting it enough.
- **Timing ring:** press as it closes for a better blow, or a softer one on you.
- **Clever blows climb the clock:** a weak spot, a break, a crash or slam, a kill, a perfect press. At twelve, Strike Twelve opens in the menu and hits every foe (`92f_btshow.js`).
- **Camera** (`92a_*`): see "After the first play".
- **Numbers** (`BTX` in `92b`): `crowd` scales foes per extra friend, `foe` scales all but bosses, `job` evens the jobs. With five bot trips each, a thinking player clears 3 to 5; a masher with friends cleared none. (Set again on 1 Jan without boons; the mage alone is the hardest, about half.)
- **Checks:** `bt_fight.js`, `bt_roam.js`, `bt_trial.js` (whole trip), `bt_bot.js` (balance), `bt_time.js` (frame time), `bt_film.js` (film). Each says how to run it at the top.
- **If it is kept:** one arena per Knot, bosses redesigned one at a time, normal walking everywhere else.

### After the first play (1 Jan 2027)

The user played the trial and asked for these. They hold for every Knot that is turned over to the new fights.

- **Nothing roguelike.** No boons, no Echoes, no level that is taken away at the door, no random floors, no "run". In the new system (`BTL.on`) a Knot has fixed floors with fixed creatures, and his own level is the only one. A level gives +3 health, and +1 attack on even levels; there are no cards to draw, so the old random talents are out as well. The public game keeps its old Knots until each is turned over.
- **Falling:** back to the top of the stairs he last came down, whole, with the bag he had there and the levels he has earned (`btFall`, `92g_cellar.js`).
- **The cellar's three floors** are made by hand in `tools/cellar.py`, which writes `72c_cellar.js`: the grain store, the gear pit, the old race. Every way through is at least three tiles wide; the tool refuses a floor that breaks this.
- **A near wall never hides his feet.** The first row of a wall stands 11 px, not 18 (`rmTall`, `90o_rooms.js`). This is for all Knots.
- **The lens in a dungeon** looks down at 45 degrees while he walks (`BTX.pit`; the places are `btDeepIn`, `92g_cellar.js`: every Knot and hole, the culvert, the Seam, the foundry, the junction). 30 elsewhere, and a fight has its own.
- **Nobody in the party is ever hidden in a dungeon.** Whatever stands in front of him or a friend (wall, truck, press, ladder) opens in a soft hole round that one body, and closes when he steps out (`phsSpots`, `90b_cam3d.js`). Check: `bt_phase.js` stands them on every part of a floor and lists who was covered.
- **The lens in a fight keeps still while anyone chooses.** It always looks from the same side, leans a little toward whoever acts, and comes back. Only four moments may swing it: a boss's entrance, Strike Twelve, the roof coming down, a victory. No random angles.
- **More tilt-shift in fights:** soft from the top 36% and the bottom 26%.
- **A breath between turns** (`btCue`, `92h_btread.js`): about a second when it passes to them, three quarters when it comes back, half that within a side. The plate under the turn strip says whose turn it is, or "Cellar Spider > Wren, Bite".
- **Who is hit is drawn on the floor:** a lit ring under the one, orange rings under the others the blow will also catch, an arrow from who to whom, and the rest of the room dimmed. Red when it is them. A first tap picks; a second strikes.
- **The clock says why it moves:** "+1 Weak spot" flies to it, it shows 7 / 12, and the first time a short note explains it.
- Things placed on the battle's own panel use `btHeadZ`, not `btHead`: the panel is drawn at 74% on a low screen, and on a phone held sideways every ring and tag used to sit off its target.
- A foe's planned move and a hero's experience to the next level are both called `next`. Never clear `next` on a hero.
- **More checks:** `bt_cellar.js` (the floors), `bt_fall.js` (falling), `sheet4.py` (pictures side by side).

## The whole game goes over to the new fights (1 Jan 2027)

The user, after the second trial: "I think that's going to be our move in our direction… much better, much funner." So the turn-based arena fights replace the old ones everywhere, and the roguelike parts go. What it touches, what is proposed and the order of work: `TURN_PLAN.md`. Where `SYSTEMS.md` says otherwise (runs, boons, Echoes, random layouts, fights on the map), it is out of date.

### Chapters 1 to 5 turned over (1 Jan 2027)

- **The switch:** `BTL.on` (`?turn`, or `window.COTT_TURN=1` on a page). Places still on the old fights are listed in `BTOLD` (`92d_roam.js`); take a place off the list when its chapter is turned over. The public game stays on the old fights until the user says to switch.
- **The opening is a real fight** (`92m_first.js`): his attack is taken, he waits, the girl opens the brass fist. Inch's line about steps became: "Mostly it all just goes. It's when somebody means you harm that it takes turns."
- **The Turn-Stone** takes back one turn in a fight, then sleeps until he does.
- **Losing:** to a pack, back to the last door or stairs; to one with a name, "Fight again" or "Not yet".
- **Every ground has one marked place** to use in a fight (`BTSPOT`, `92k_wild.js`): the cart, the old dial, the great cap, the coals, a pod, Snag's rock, the chain, the swinging gate.
- **Bosses:** Snag's shield hangs from the same rope as his rocks. The Rot Mother's pods go off in their faces if he is quick and open if he is not. Verek takes back the next blow, so he is given a small one first.
- **The Rot Below** is two floors made by hand (`tools/rot.py` writes `72d_rot.js`).
- **Places that still go a step at a time:** the stone garden, the Sunken Dial, and the cart (`btStepRoom`). Everywhere else he walks freely and the clock runs.
- **Numbers:** level 3 leaving the cellar, 6 or 7 at Verek, 8 after. Each place has its own strength (`BTAREA`, `92l_growth.js`). Played with thought, all four jobs finish alone; only ever attacking fails from the cellar's second floor.
- **Light in a fight** is one veil over the whole picture with a pool of moon in the middle (`btVeil`, `92i_fields.js`), not a shade painted on the map. Foes can be told apart at any hour, and a picture is about a quarter cheaper.
- **Old saves** keep jobs, gear, gold and story. Talents and Echoes go, health and attack are set to the level, and potions are cut to six.
- **Checks:** `chap.sh` (all chapter scripts under the new fights), `bt_act.sh` (balance), `bt_spots.js`, `bt_step.js`, `bt_save.js`, `bt_rot.js`, `bt_boss.js`, `bt_first.js`, `bt_prof.js`.
- **The private page to play it on:** artifact `35dfb277-a917-416c-a287-b5486b3b8cfb`, made with `python3 tools/make_itch.py && python3 tools/turn_page.py <folder>`. Its saved game is its own.

### Lines and specials (1 Jan 2027)

The user asked for an official front line and back line for both sides, and for special attacks with bars that fill slowly and a small game on use, "so you can maximize the damage".

- **Two lines each** (`92o_lines.js`). **Nothing is labelled** (the user: "just obvious design language"): the front is a broad lit band with a hard toothed edge toward the other side, ours gold, theirs red; the back is a slate strip in the shade with thin rings. With nobody left in front, the band moves to the back line. His portrait has a gold or a slate ring to match. Check: `bt_floor.js`. Blades reach only the front line while anyone stands in it. What does get to the back (arrows, spit, leaps, bats) lands a quarter softer. A blade swung from the back does half; arrows and spells lose nothing.
- **Step up / Step back** is an order, and a quick one. Warrior, Thief, Grell and Fennel start in front; Archer, Mage, Tobin and the gnome behind. He remembers where he last stood.
- **Some big blows fall on a whole line.** The line burns red while they gather, and stepping out of it is an answer. A shove throws a front man to the back.
- **The blue bar** (`92p_specials.js`) is kept between fights and fills from good play: weak spots, good timing, breaks, guarding, being hurt. Faster in front. It comes round about once in two or three fights. It empties when spent.
- **Everyone has one special**, and four small games between them: hold and let go (The Long Stroke, Overwound), tap on the marks (Six Away, Borrowed Minute), follow the arrows (Stolen Minute, Deep Roots), tap fast (Falling Star, All of It).
- **Strike Twelve is played on its own clock face:** a ring closes on every second numeral; the ones he misses stay dark and do not fall. The gold clock is now kept between fights too.
- **Nobody is shut out:** a bad game still does a fair blow, and with the timing ring turned off in the options the games are skipped for a good, not perfect, result.
- **Played by the bot:** with thought, all four jobs still finish chapters 1 to 5 alone (none to two fights lost). Only ever attacking loses dozens.
- **The far view in open-air fights is eight lengths** that step aside when the lens is outside them (`btfar`, `92i_fields.js`); the lens now stands further back.
- **Checks:** `bt_special.js` (each special, with pictures), `bt_hands.js` (the games by real keys and real fingers), `bt_cmd.js` (what he sees while he chooses, on every ground).

## The user's notes of 2 January 2027

- **Out of doors he is seen from 45 degrees too** (a trial). Same lens as in the dungeons (`btDeepIn`, `92g_cellar.js`); fights keep their own. Painted cliffs stretch with the lens (`wallRow`). Capwood has no 3D camera and is unchanged.
- **A tap walks or uses. It does not explain.** Press and hold, or right click, opens the small card. A tap on himself does nothing.
- **Whatever he can bump into has a faint pale edge** (`b3Edge`, `90c_bld3d.js`). Not fences, walls, rails or hedges, not buildings, and never in a fight.
- **Rain and the two lines on the battle floor are fainter.**
- **One sign language (`81a_emblem.js`).** A round dial with twelve notches is something he does; its enamel is the kind of harm. A plate with eight sides is a trait. Bare brass is a plain order. A gold rim is a special. Any new ability gets a sign here, never a loose picture.
- **The order menu has shelves:** specials, then his four powers two by two, then the one thing this place offers, then a tray of plain orders, then one line of words. Nothing else goes in it.
- **Faces come from the figure (`88a_faces.js`).** The ring shows the head of the sprite he is wearing. Inch is older: narrow eyes, a dark cape, a gold clasp; a startled face when his line has an exclamation mark. The narrator is a scroll and a pen.
- **Behind a fight out of doors there is a real distance (`92q_sky.js`).** The sky is the sky of that hour. Nothing far off slides when the lens moves; it only turns. Fights look up a little more than they did (22 degrees) so there is sky to see. Each place has its own: meadow, grove, Capwood, keep yard, toll. A new outdoor arena needs an entry in `BGP` and `BGAT`.
- **The picture breaks six ways when a fight begins (`92r_breaks.js`):** hours, wheels, pendulum anywhere; petals out of doors; sand under the ground; stone for the ones with names. The rush in before it is always the same. Never the same twice running; the very first is hours.
- **The prologue has its blast back.** No prompt to reach for a friend, no close-ups of hands. While the light gathers, left, right or a tap still leans him toward one of them and sets `flags.hand`; otherwise it is `unknown`. Then the great hand comes up behind and closes on the Sun-Clock, and that is what breaks it. This differs from `STORY.md` C01.1, where the hand reaches after him and misses: the user asked for it.
- **Inch is taken by surprise.** He was dressing a statue. "There. Very handsome." Then it moves: "Hm?", a scream, "You MOVED!", "You've been in there all this TIME? I put a crown on you!" Recorded in his own voice. The two questions from the story stay.

## Load screens and load checks (2 January 2027)

The user, with two pictures from their phone: "I'm noticing some stuff doesn't load. Should we start implementing load screens so that everything is loaded before we start? Load screens and load checks?"

**Why the two pictures were empty.** Both were mistakes of ours, not slow loading.
- The green floor in the first fight: the new far view was clipped by the floor's corners, and with the camera close some corners are behind the lens, so the clip turned inside out and painted over the floor. It is now cut at the lens and laid in row by row.
- No Turn-Stone and no buildings on the road: the same code used a word (`clip`) that the fast drawing of phones does not know. After three errors the game fell back to plain drawing, and the fallback left the chip aimed at a hidden layer, so every model was drawn where nobody could see it. The fallback now hands the chip over clean.

**The gate (`src/99a_load.js`).** Every place passes it before the curtain goes up: its people, the paints its models wear, the far view its fights will need, three whole pictures painted behind the card, then a look: is everyone in, is there ground, can the models be seen, is the chip still there. What is missing is fetched or sent to the chip again, twice. If it still will not come he is asked: Try again, or Go on.
- The card is the stopped clock; its twelve marks light up as things arrive. It shows only when there is something to wait for (after .3 s), so going back to a place stays quick.
- Only what the place needs is loaded, as before. Never the whole game.
- The prologue and Continue wait the same way.
- Nothing runs on behind the card: scenes start when it is gone.
- A fight is checked too, without black: its people are already in, and its transition covers the arena's building.

**Rules from this**
- Every new drawing is checked on the chip's pen (`GX=1`) on a phone, as well as the plain pen, and `python3 tools/check/penwords.py` must say 0.
- `tools/check/gate.js ok|slow|dead|models|chip` breaks loading on purpose in five ways; `cont.js` times Continue and seven places.

## Tilt-shift in fights, properly (2 January 2027)

The user: "Add some tilt shift to the combat scenery". This replaces the two fixed bands noted under the battle feedback ("soft from the top 36% and the bottom 26%"). Code: `src/92s_tilt.js`.

- **The sharp strip is wherever the fighters are**, from above the farthest head to under the nearest boots, and follows them slowly. Nobody who can be hit, and no plate over a head, is ever soft.
- **Outside it things soften by degrees**, the near ground most, then the walls or trees behind. The far view stops short of the softest, so the mountains and the sky still read as a real place far off.
- Lights out of focus spread a little. On a tall phone screen the softening comes quicker, because the scene is small there.
- Numbers to turn: `TSH` (near, far, sky, fall, glow). The switch is the old one in the menu, Tilt-shift.
- It costs about a tenth of a millisecond on the chip, and the same as the old one on the plain pen. Check: `tools/check/tilt.js`.
- **Also put right:** ferns and caps taller than a knee no longer stand between the lens and a fighter (the Capwood hid Tobin); the far treetops in the meadow and grove no longer end in a straight cut; the pale rim round the screen on phones is gone.

## Abilities for two lines (2 January 2027)

The user: "make sure that they fit into this kind of turn-based game with frontline, backline, and all that." Every power, passive and inborn trait was put through a real fight from both lines at both lines (`tools/check/bt_kit.js`). New code: `src/92t_kit.js`.

**The rules**
1. Each power has one job no other power of that person does better.
2. A power may move its owner between the lines, and then its worth depends on where he starts.
3. Nothing is worded in tiles, range or sight where the new fights are. The old words stay on maps not yet turned over (`BTOLD`).
4. Where it lands is a picture, never a tag: six dots, two columns, front on the left (`btDots`). It is on the fight menu, the party sheet and the jobs page.
5. Flat numbers grow with the leader's level (`btGrow`), so nothing fades away late.

**What changed**

| Who | Power | Now |
|---|---|---|
| Warrior | Whirlwind | everyone in front, and each comes round later |
| | Charge | from behind he gets a run at it: far harder, and he ends in front |
| Archer | Piercing Arrow | loses nothing on the way through |
| | Vault | over to the back, next blow misses, next to come close is snared |
| | Volley | one whole line, either one |
| Thief | Smoke Bomb | covers the party wherever they step, and ends by itself |
| | Caltrops | damage grows |
| Artificer | Turret | hits for about two thirds of a blow (was a tenth late on) |
| | Hook | drags out of the back; one already in front is tripped |
| Berserker | Cleave | less damage, no longer outclasses Whirlwind |
| Druid | Thorn Wall | while it stands, blades cannot reach the back. Bosses break through |
| | Wild Shape | steps to the front, draws the blows, claws everyone in front |
| Chronomancer | Time Bolt | has a rest now (it stole half a turn every turn) |
| | Rewind | on any friend, not only himself |

**Broken things mended:** Counter never answered a boss; Return Fire answered bites but not shots; smoke stayed behind when he changed line; ability smoke outlived a fallen thrower; Smoke Reflex never wore off; a Warrior guarding at the back covered those in front of him; painted grass gave hidden armour; Riposte, Overgrowth and Borrowed Time did nothing in the new fights; Warmaster, Light Foot, Steady Hands, Far Sight and the Wisp Lantern did little or nothing.

**Where friends stand:** Tobin starts in front (armoured, cannot be thrown out of his place, swings a hammer). Tinwhistle and Sister Ashlow cast their plain attack, so it reaches from behind at full strength.

**Proposed, not decided:** nearly every power is selfish. Each friend should learn one that helps someone else across the lines.

## Borrowed from the genre: seals, loose seconds, Together (2 January 2027)

The user asked for a sweep of games like Sea of Stars, and to take up their abilities, powers and systems. The sweep is in `COMBAT_RESEARCH.md`, "The sweep". We take how a system works. Names, art, effects and words are our own. Code: `src/92u_together.js`.

| Ours | How it works | Where the idea comes from |
|---|---|---|
| **Seals** | A gathering foe shows two to four discs. Each opens to one kind of hit (blade, point, blunt, fire, arcane, growth); a plain brass one opens to any. Each seal opened takes some of the blow away, up to half. All open: it falls, and a turn is taken from it. Weak spots, heavy blows and shoves open one extra. Cards that fit carry a small sign. | Sea of Stars' locks; Octopath's shields |
| **Loose seconds** | The hero's plain attack shakes a second loose, three at most, gone when the fight ends. The next power, special or Together move drinks them all: a fifth harder each. Three also open one more seal. | Sea of Stars' loose mana |
| **Together** | One gold diamond. One move per friend, and one with Inch when he is alone. Two rings to press. Diamonds are kept from fight to fight. | Chrono Trigger's double techs; Sea of Stars' combos |

| With | Move | Does |
|---|---|---|
| Tobin | Long Fuse | fire on one and those beside it; the next blow at everyone is halved |
| Ashlow | Lent Light | fire on all of them; mends the party |
| Grell | Up and Over | one huge blow; fills blue bars |
| Moss | Hold Still | roots a line for a turn; raises a hedge |
| Tinwhistle | Same Again | one blow struck three times; friends come round sooner |
| Inch | Look at Me | light on all of them; they come later and the next blow at him misses |

- This settles the note above that every power is selfish: each friend's shared move helps the party.
- The dealt seals always suit what the party can do, so no blow is impossible to undo.
- Diamonds are kept between fights because reviewers of Sea of Stars complain that its combo gauge empties each time and so goes unused.
- Foes are 15% tougher and hit 14% harder (`BTX.up`) to pay for it. Alone and with thought: 0 to 2 fights lost in the act. Plain attack only, same act: Warrior 45 lost, Archer 25 (37 and 21 before that rise).
- The Archer's Volley is fire, the Mage's Blast is blunt, the Thief's Shadow Step is a blade, so each job has two kinds.
- Left for later: turn debt (Bravely Default), swapping in the middle of a fight (Final Fantasy X), moves between two friends, powers used out in the world (Golden Sun).

## Chapters 6 and 7 turned over (2 January 2027)

Code: `src/92v_north.js` (snow), `92w_aisle.js` (the Bell Prior), `92x_roofs.js` (the boat), `92y_coast.js` (gear). Each place is its own ground, and each fight has one thing to work out.

| Fight | What it asks of him |
|---|---|
| **Winter wolves** (Rimehollow, twice; Wolfgate) | They never stand in lantern light. Turn the sled and all three are driven back and cannot bite for a while. If he turned it on the map, the fight starts lit. If he took it, he shakes snow off the eaves. |
| **Drifts and frost bats** (Hushpine, Rimehollow) | New ordinary packs. A drift buries whoever is in front; a frost bat circles and brings the cold. |
| **The ridge** | Shout, and the shelf comes down on their front line. |
| **The Bell Prior** | Won by not fighting. Open four shutters, then stand by Linn for three pulls. Each shutter stands a brother up. The Prior gathers to cut the rope. Beat him to his knees and he gets up in three turns. Ring it yourself, once, and it all goes back. |
| **The reed stalker** | He fights from the skiff, Sella at the stern. It is only reeds: a third of any blow lands. Pole the nose between two chimneys before the hook comes, and it is stuck alongside for two turns. A pair of chimneys takes that twice. When all are gone he poles on to another roof, which is slow. |

- The hook has no seals and cannot be stopped by hitting it. The boat is the answer, and it says so.
- "Fight again" works for every boss of the two chapters, also those the map makes only for the fight.
- **Gear that changes how a fight goes, and not only how hard.** Sold by a chandler at Ferrymoor: a weapon for each job (+3, what gathers comes undone one hit sooner), Cork Mail or an Oilskin (the first shove does not move him), a Pilot's Watch (the clock starts at two), a Boathook (things in a place take half the time). Won, not bought: the End of the Ninth Rope from Frostbell (the ring closes slower, its mark is wider) and a Stalker Plume (cold and wet set him back half as long).
- The chandler's few lines are mine, and are text only until the user picks a voice.
- Strength was set at level 8 to 11. With thought, nobody lost a fight alone or with friends, ending between about 55% and 100% health (two runs per job, so a rough reading). Plain attack only: the Prior is never beaten, and the stalker wins about one time in two.
