# THE CURSE OF THE TURN — Game Systems

> **Partly out of date (1 Jan 2027).** The game is no longer a roguelike, and fights happen in arenas. `TURN_PLAN.md` overrides sections 1, 2, 6, 7, 8 and 12 here.

A design proposal, not yet built. It sits beside `STORY.md` and `WORLD.md`.
Names marked *(working name)* are placeholders.

## 1. The idea in one page

An open-world, turn-based RPG with roguelike runs inside it.

- **The overworld gives options.** Towns, trainers, shops, recruits, story, puzzles and small set-piece fights. Time passes with every step.
- **Knots give power.** A Knot is a place where the stopped Hour is pulled tight. Each visit is a 20 to 40 minute roguelike run on a map that is different every time. Clearing it is where levels, gear and permanent upgrades mostly come from.
- **The hero has two layers.** A permanent build you grow for the whole game, and a temporary run build that burns bright inside a Knot and is gone when you leave.
- **Tags are the glue.** Every ability, piece of gear, boon and permanent upgrade speaks the same small vocabulary of tags (`area`, `push`, `ranged`, `fire`, `time` and so on). That is what lets your permanent build steer what you draft in a run.

The two loops feed each other: what you unlock in the world changes what can appear in your runs, and what you win in runs changes what you can do in the world.

### Why "Knots"

The curse is a clock problem, so the instances use clock words:

- A Knot **winds tighter** each day it is left alone.
- Left too long it **strikes** and spills into the world around it.
- Its boss is the **Keeper**. Beat the Keeper and the Knot **comes untied**: calm, contained, and replayable at harder settings called **turns of the key**.

Alternatives if this does not land: *Complications* (the watchmaker's word for anything a clock does beyond telling time), *Snags*, *Knots*.

## 2. The two layers of the hero

| | Permanent (the hero) | Temporary (the run) |
|---|---|---|
| Where it grows | Everywhere, mostly from clearing Knots | Only inside one Knot |
| What it holds | Level and stats, jobs and learned abilities, loadout, gear, Echoes | Boons, found consumables, loot not yet carried out |
| How fast | Slowly, over 40 hours | From nothing to overpowered in 30 minutes |
| When it ends | Never | When you leave, win or fall |

You enter a Knot with your whole permanent hero: your abilities, your stats, your gear. Nothing is taken away at the door. The run adds a second layer on top.

Example, from the conversation that led here. A Warrior with Whirlwind, Shield Bash and Charge and high defence enters a mountain-top Knot. Defence is already covered, so the player drafts attack. The mountain's own boon pool offers *Swift of the Wind*: `area` abilities reach one tile further. Whirlwind now hits two rings. The permanent build decided which boon was worth taking; the run made it spectacular.

## 3. The hero and jobs

One hero, the player's own. At the start they pick one of four jobs: **Warrior, Archer, Mage, Thief**. The job is a starting point, not a cage. **Built:** the hero is one person whose outfit follows his main job, and each job limits weapon kinds and armour weights (DECISIONS.md, "One hero, many jobs").

### How jobs work

- **Main job.** Sets which weapons you can use, how your stats grow on level-up, and one innate passive.
- **Job levels 1 to 10.** Fighting with a job as your main earns Job Points. Each job level unlocks an ability or a passive. **Anything learned is kept for good**, whatever job you switch to.
- **Trainers teach new jobs.** The other three starting jobs can be learned early, in the first towns. Later jobs come from trainers hidden in the world, and some need levels in two jobs first.
- **Changing main job** is free, at any inn or camp. Never mid-Knot.

### The loadout

You do not carry everything you know into a fight. You choose:

| Slot | Start | End of game |
|---|---|---|
| Active abilities | 3 | 5 |
| Passives | 1 | 3 |
| Reaction (fires on the enemy's turn) | 0 | 1 |

Any learned ability can go in any slot. The only limit is the weapon: bow abilities need a bow in hand. So a Warrior who has studied as a Mage can carry Time Bolt next to Shield Bash, but must give up something to do it.

### The existing 24 abilities become the first jobs

Nothing already built is thrown away.

| Job | Comes from | Starting abilities already built |
|---|---|---|
| Warrior | Fighter | Shield Bash, Whirlwind, Charge |
| Archer | Ranger | Shoot, Piercing Arrow, Vault |
| Thief | Rogue | Shadowstep, Smoke Bomb, Caltrops |
| Mage | Warlock | Eldritch Blast, Hex, Infernal Swap |
| Berserker *(trainer)* | Berserker | Leap, Rage, Bloody Cleave |
| Artificer *(trainer: Tobin)* | Artificer | Bomb, Turret, Grappling Hook |
| Druid *(trainer)* | Druid | Thorn Wall, Entangle, Wild Shape |
| Chronomancer *(trainer)* | Chronomancer | Time Bolt, Stasis, Rewind |

Each job needs about seven more abilities and passives to fill ten levels. That is the main content cost of this system.

### Companions

The heroes already in the story (Tobin, Sister Ashlow and the rest) become **companions**: allies with a fixed kit of three abilities and simple levels. You bring up to two. The deep build system belongs to the hero alone. This keeps a party on the grid, which the push-and-position combat needs, without multiplying the build work by eight. **Decided: companions stay in.**

## 4. Stats

Few stats, and each one changes how the grid plays.

| Stat | What it does |
|---|---|
| Health | How much you can take |
| Attack | Damage of weapon abilities |
| Arcana | Damage and strength of spell abilities |
| Defence | Flat reduction of each hit |
| Tempo | How much time your actions cost. This game's own stat: more Tempo means more turns |
| Crit, Dodge, Sight | As now |

- **Level-up** is the big moment: the stat bars tick up according to the main job, and every fifth level you pick one Trait from three.
- **Level cap per chapter.** Each region raises the cap. This keeps Knots tunable and stops over-levelling from flattening the tactics.
- **Experience falls off** against enemies well below your level, so old content cannot be ground.

### Reading, winding up, stealing (built 29 Dec 2026)

A plain attack repeated on the same foe from the same spot is read: turned aside, and answered. Foes beside him wind up heavy blows on a red tile; one that misses is off balance. Kill a foe that is set up (winding up, stunned, rooted, frozen, blind, off balance) or kill with a shove, and its turn is his. Numbers: `WITN` in `src/46_wits.js`. Reasons: DECISIONS.md, "Fights have to be thought about". Balance: `node tools/fight_sim.js [jobs] auto,mix [runs] [encounters A-L]`.

## 5. Gear

Gear should change what you do on the grid, not only the numbers.

**Gear you can see.** Armour shows on the hero, in every direction and animation, using PixelLab's equipment system: a bare body plus one layer per item, stacked by the game. Armour swaps freely; weapon type stays tied to the job; tiers and rarity are free recolours. Status: to test. See PIXELLAB.md.

- **Slots:** weapon, armour, two charms.
- **Weapon type sets the basic attack.** Sword: adjacent. Spear: two tiles in a line. Bow: ranged. Staff: an Arcana bolt. Daggers: adjacent, at lower time cost. Hammer: adjacent with a push.
- **Rarity:** common, fine, rare, relic. Higher rarity adds affixes written in tags: "`push` abilities shove one tile further", "`fire` abilities leave burning ground".
- **Keeper relics.** Each Knot's Keeper has its own signature pieces. Wanting a specific relic is a reason to return to a specific Knot, and harder turns of the key drop better versions.

| Source | What it gives |
|---|---|
| Shops | Common and fine gear for the region; consumables |
| Tobin's bench | Crafting and upgrades (+1 to +3) from materials |
| Overworld fights and chests | Materials, gold, the odd fine piece |
| Knots | Rare gear along the way; relics from the Keeper |

## 6. Knots: the run

### Shape of a run

1. **Enter.** Choose the turn of the key (difficulty). Pack your belt: four consumable slots.
2. **Three to five floors.** Each floor is a generated layout of rooms: fights, a trap or puzzle room, a treasure room, sometimes an optional elite.
3. **After each fight, draft a boon:** pick one of three.
4. **Between floors, a landing.** Heal a little, then choose: go deeper, or walk out with what you have.
5. **The Keeper.** A hand-designed boss fight.
6. **Outside.** The Hour lets go of you. See section 7.

### Where boons come from

Each offer of three is drawn from four pools:

- **The common pool.** Always available.
- **Your job pools.** One pool per job you have learned. Learn Chronomancer from a trainer and `time` boons can start appearing. This is how exploring the world makes runs richer.
- **The Knot's own pool.** Its theme. The mountain offers wind and `area` boons; the Sunken Dial offers clockwork and `time`.
- **One slot leans toward how you have played this run.** Dodged a lot: a dodge boon is more likely. It is a lean, never a guarantee, so it cannot be farmed.

Boons should change rules, not add five percent. "Whirlwind pulls instead of pushes." "Your first ability each fight costs no time." "Kills refund a Turn-Stone."

### Knot rules and turns of the key

Each Knot has a standing rule that makes it play differently: "the floor floods one row each round", "everything acts twice at night", "healing is halved, kills heal".

Harder turns of the key add rules and enemy behaviours first, and only a little health:

**Two difficulties for now: normal and hard.**

| Difficulty | What changes |
|---|---|
| Normal | The base Knot and its 8 layouts |
| Hard | Its own 8 layouts; a second standing rule; elites gain a new move; the Keeper gains a phase; fewer Turn-Stones |

Further turns of the key, and opt-in curses for more reward, can come later.

### Falling

Falling in a Knot costs time, not progress.

- **Kept:** all experience and Job Points earned, all gold, all materials.
- **Lost:** the run's boons (they end anyway) and gear found but not yet carried out.
- **Not earned:** the Echo and the Keeper's reward, which only come from a clear.
- You wake at the entrance, unhurt. The Knot has rearranged itself.

Walking out at a landing keeps the found gear as well. So the choice at each landing is a real one, and nothing you walked in with is ever at risk.

*Why this cannot be abused:* dying deliberately earns nothing that playing on would not have earned, and experience falls off on floors below your level.

## 7. What lingers: Echoes *(working name)*

When you clear a Knot, some of its power stays in you.

- You are offered **three Echoes** and keep one. They are built from the run you just had: weaker, permanent versions of boons you ended with, plus one that reflects how you played.
- Every Echo you keep goes into your **collection**. You never lose one.
- You **equip** only a few: two slots at the start, eight by the end of the game. Swap them freely at any inn.
- Harder turns of the key offer stronger grades of Echo: faint, clear, resonant.

This gives the two things a long RPG needs at once. Collecting never stops, and total power stays bounded, because slots are the limit.

## 8. Building Knots that are never dead-ended or dull

How other developers solve this, and what fits here:

| Game | Method | Lesson |
|---|---|---|
| Spelunky | A 4×4 grid of hand-made room templates. The route from entrance to exit is laid first; side rooms are filled in after | Guarantee the path first, then decorate. Hand-made pieces, random arrangement |
| Unexplored | "Cyclic generation": levels are built around loops, not branching trees | Loops read as designed. Trees create dead ends and backtracking |
| Into the Breach | No generation of battle maps. About a hundred hand-made 8×8 maps with a few random elements | For small tactical grids, hand-making is cheaper and better than a generator. Avoid closed corners |

**Decided: layouts are made ahead of time, not generated while you play.** The game never builds a map at run time; it loads one of a fixed set.

- Each Knot ships with a set of finished layouts: **8 for normal and 8 of its own for hard** to begin with (the rat cellar is the first).
- A layout is hand-made rooms joined by paths. Rooms are interchangeable pieces, so the same room pool can be woven into many layouts.
- **No repeats within three runs:** the game never picks a layout you saw in your last two visits to that Knot.
- Every layout follows the same rules: the critical path from entrance to stairs comes first (Spelunky); one loop closes back onto it and holds the optional elite or the treasure (Unexplored); arenas are about 9×9 with no sealed corners and enemies starting away from the edges (Into the Breach).
- **Every layout is checked before it ships.** A build tool walks each one and fails it if any room, the landing or the Keeper cannot be reached.
- Layouts are assembled with the build tool and then adjusted by hand, so making 16 per Knot is practical.

What still varies inside a fixed layout:

- **Fights are filled from a budget**, not a fixed list: each mob family has roles (pusher, ranged, summoner, elite), and a fight spends points across them.
- Boon offers, treasure and which rooms hold the trap or the puzzle.
- **Pacing rules:** never two rooms of the same kind in a row; a landing before every Keeper.

A new Knot is then a recipe: biome + room pool + its layouts + mob family + standing rule + Keeper. Keepers and each region's landmark Knot are fully hand-made.

## 9. The overworld

Still turn-based. Every step costs time, so the day and night cycle matters.

- **Towns** are pockets the curse never caught: shops, trainers, inns, story, recruits.
- **Set-piece fights.** Enemies are visible on the map. Touch one and the screen shatters into a small hand-made battle grid cut from the terrain you are standing in. These are fixed tactical puzzles with no boon draft. They pay gold, materials and a little experience. Story ones happen once; roaming ones return after a few days.
- **Time of day.** Some enemies only walk at night. Some Knots only open at certain hours.
- **Puzzles and secrets** that use the clock: a door that opens at dusk, a statue's shadow that points somewhere at noon.

The opening changes to fit: the goblin ambush becomes the first deliberate set-piece fight, and the rat cellar under the inn becomes the first Knot.

### Days as a budget

- Time does not pass outside while you are inside a Knot. The Hour is stopped in there. Runs are never rushed by the world clock.
- On the overworld, each active Knot winds one notch tighter per day, shown on the map.
- At full wind it **strikes**: nearby roads get more dangerous and one town service is Stilled until you clear it. A struck Knot is harder and pays more.

So neglect is never a game over. It turns into a harder, richer run. Only one or two Knots per region wind at a time, so the map never becomes a list of fires.

*Held in reserve:* a whole-world reset on a cycle, in the manner of Majora's Mask or Outer Wilds. Not part of this plan, but the clock structure leaves room for it.

## 10. Screens

### On the overworld

- **Top left:** hero plate (name, job, level, health), companions under it.
- **Top centre:** place name, day dial, hour.
- **Top right:** gold, belt count, minimap.
- **Bottom:** ability bar. Abilities are usable outside fights where it makes sense (Vault over a gap, Grappling Hook).

### The menu, six tabs

| Tab | Shows |
|---|---|
| Hero | Level, experience bar, the six stats, main job, Traits |
| Loadout | Ability, passive and reaction slots; Echo slots; the tags your build is strong in |
| Jobs | Each known job as a ladder of ten levels, with what the next level unlocks |
| Gear | Four slots with comparison against what is in the pack |
| Pack | Belt (four slots), consumables, materials, key items |
| Journal and Map | Quests; the map marks each Knot with its wind level and best turn cleared |

Loadout, job and Echoes can only be changed at an inn or camp. That makes preparation a decision.

### Turning the view

E and R, or the round arrows, turn the view a quarter at a time, outdoors and in Knots, at any moment and free of charge. Movement follows the screen. Houses and scenes are always seen straight. See DECISIONS.md.

### Inside a Knot

The same HUD, plus a run strip:

- Floor pips: where you are, where the Keeper is.
- The boons you hold, as a row of icons.
- The loot bag: gear found but not yet carried out.
- The Knot's standing rule, always visible.

### The landing, between floors

Two buttons: **Go deeper** (shows what the next floor adds) and **Walk out** (shows exactly what you leave with).

### After a clear

In this order, so the best moment comes last:

1. Run summary: floors, time, kills, how you played.
2. Experience and Job Points fill; level-ups play out with the stat bars rising.
3. Loot is settled into the pack.
4. Choose your Echo.

## 11. By the numbers

Targets to tune against, for a game of about 40 hours.

| Quantity | Target |
|---|---|
| Length of one run | 20 to 40 minutes |
| Share of play time in Knots | About half |
| Runs in a full playthrough | About 45 to 50 |
| Distinct Knots | About 30, each with normal and hard |
| Hero level cap | 50, about one level per 45 minutes |
| Echo slots | 2 at the start, 8 at the end: a new slot roughly every 7 levels |
| Echoes to collect | About 60 |
| Jobs | 8 at first, 12 in the full game; a player masters 5 or 6 |
| Mob families | 8 to 12, four or five mobs each |

On "80 or more instances": 30 distinct Knots at two difficulties, each with 8 layouts, is 480 distinct maps, and is a more honest target than 80 distinct places. More can be added as recipes once the first ones are fun.

## 12. Pitfalls and answers

| Risk | Answer |
|---|---|
| Permanent power plus run power makes late runs trivial | Level cap per chapter; Echo slots are limited; boons change rules, not raw stats; Knots scale by turn of the key |
| The hero is already strong, so boons feel pointless | Boons must transform an ability, never add a few percent |
| One best build, used everywhere | Each Knot's rule and boon pool reward different tags; Keeper relics pull builds in new directions; changing loadout is free |
| Grinding | Experience falls off below your level; first-clear rewards carry most of the value; set-piece fights do not respawn fast |
| Generated floors feel the same | Hand-made rooms, standing rules and mob families do the varying; fewer, better Knots first |
| The overworld becomes a corridor between Knots | Jobs, recruits, gear shops and boon pools are only unlocked out there |
| The clock makes players anxious | Time stops inside Knots; striking is a harder run, not a loss |
| One hero alone is thin for push-and-position tactics | Companions with fixed kits; the Artificer's turret and Druid's forms add bodies |
| Too many systems at once for a new player | Chapter One teaches one layer at a time: a fight, a set-piece, a Knot, an Echo, a second job |
| Scope | The talent cards become the boon draft; the 24 abilities seed 8 jobs; gear, crafting and the generated-floor code already exist |

## 13. Open decisions

1. ~~Party~~ Decided: hero plus up to two fixed-kit companions.
2. **Names.** Knots, Keepers, Echoes, turns of the key.
3. **Falling.** Lose found gear on a fall (recommended, it makes the landing choice real), or keep everything?
4. **Where fights happen on the overworld.** Shatter into a separate battle grid (as described), or fight in place on the map as now?

## 14. Build order

### Short term: prove it in Chapter One

1. Tags on the existing abilities.
2. The hero with four jobs, job levels and the loadout screen.
3. **One Knot, end to end: the rat cellar.** Three floors, boon draft, landing, the Rat King, falling, the Echo choice, normal and hard, 8 layouts each.
4. One set-piece fight with the shatter transition.
5. Play it. Change what is not fun before building more.

### After that

6. The Sunken Dial as the second Knot, with the clockwork family.
7. Trainers and the four trainer jobs.
8. Gear rarity, affixes and Keeper relics.
9. Knot and striking on the world clock.
10. More Knots as recipes, region by region.

## Sources

- [Spelunky generator lessons (Darius Kazemi)](https://tinysubversions.com/spelunkyGen/)
- [Dungeon generation in Unexplored (Boris the Brave)](https://www.boristhebrave.com/2021/04/10/dungeon-generation-in-unexplored/)
- [Unexplored's secret: cyclic dungeon generation (Game Developer)](https://gamedeveloper.com/design/unexplored-s-secret-cyclic-dungeon-generation-)
- [How Subset Games made the jump from FTL to Into the Breach (Game Developer)](https://gamedeveloper.com/business/how-subset-games-made-the-jump-from-i-ftl-i-to-i-into-the-breach-i-)
- [Into the Breach on UI design and clarity (Game Developer)](https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-)
- [Shiren 1 DS: Level (Mystery Dungeon Wiki)](https://mobile.mysterydungeonwiki.com/wiki/Shiren_1_DS:Level)
- [How Darkest Dungeon builds characters out of mechanics (Dread Central)](https://www.dreadcentral.com/editorials/483362/darkest-dungeon-builds-exciting-characters-from-game-mechanics/)
- [Hades meta-progression analysis](https://saschb2b.github.io/game-mechanics/games/hades/meta-progression)
- [Final Fantasy Tactics jobs (Final Fantasy Wiki)](https://finalfantasy.fandom.com/wiki/Final_Fantasy_Tactics_jobs)
- [What's new in Tactics Ogre: Reborn (Square Enix)](https://www.square-enix-games.com/news/tactics-ogre-reborn-new-features)
- [Use-based systems (Raph Koster)](https://www.raphkoster.com/?p=592)
