# Turning the whole game over to the new fights

1 January 2027. The user played the battle trial twice and said: "I think that's going to be our move in our direction… much better, much funner." This is what that changes, from a count of everything built (`tools/check/bt_census.js` prints it again). **Decided:** the direction, and no roguelike parts. **Proposed, not yet agreed:** everything marked *(proposed)*.

> **Where it stands (2 Jan 2027):** the groundwork and chapters 1 to 7 are done, behind the switch `BTL.on`. Next: C08 and C09. What was decided on the way is in `DECISIONS.md`, "Chapters 1 to 5 turned over".

## 1. In one page

- The fights are the easy half. All 28 abilities, the turn strip, the camera, the menu, the clock and the packs are made and work.
- **The bosses are the hard half.** Nine of them are puzzles about where he stands on the map. They need one new thing, *places* (section 3), and the same thing builds the last fight of the story.
- **The game was short of ordinary fights.** C06 to C12 have about eleven fights in seven chapters, nearly all bosses. A turn-based RPG needs roads with something on them.
- **Levels and money do not add up yet.** Experience is ten times too fast in the trial, and after C05 there is nothing to buy and almost nothing to find.
- **The story fits this better than the old fights did.** It is written with a line of portraits and an order called Wait.

## 2. What there is to turn over

| | Now | To do |
|---|---|---|
| Abilities | 28, all working in the new fights | None. Retune as the numbers move |
| Ordinary creatures | 5 of 24 done | 19: bat, slimes, sporeling, cutthroat, slinger, archer, skeleton, stone knight, wolf, winter wolf, brute, imp, mimic, stone attendant, gearmite, windup soldier, pendulum, cuckoo. Each needs a weakness, two or three moves, a tell |
| Bosses | Rat King done | 9, in 10 fights: Snag, Verek, the Rot Mother, the Bell Prior, the reed stalker, the bell golem, the Master of Seconds, the scarred drake, Rauth twice |
| Arenas | 2 | About 15, one for each kind of place: meadow, grove, Capwood, the rot, the weighing platform, the keep's yard, Verek's hall, snow street, Frostbell's aisle, roofs in the water, the air station, the seam, the foundry, the ash, Heartfall. Each its own shape |
| Maps with free walking | The cellar | 57 |

## 3. Bosses: places *(proposed)*

Each of these fights has an idea worth keeping, and each idea is a spot on the floor. So: an arena may have up to five **places**, drawn on the ground and named. A turn can be spent going to one, or doing what is done there. Warnings that were red tiles become a lit part of the room, and whoever is in it when it lands is hit.

| Fight | What it keeps | As places |
|---|---|---|
| Snag | His shield is up while rocks weigh down the pan | The pan: knock the rocks off and the shield drops |
| Verek | He takes back the first hit, and the old gate swings | Spend a cheap blow first; the gate's side of the hall is hit in turn |
| Rot Mother | Spores, and things that grow | Pods to burst before they open |
| Winter wolves | They will not cross into lantern light | The sled: turn it and one row is safe |
| Bell Prior | Hold the shutters open, then Wait beside Linn | The shutters, and the rope |
| Reed stalker | Only open when its hook is caught | Between the chimney pots |
| Bell golem | Shuts whatever is open; its arms come off | The valves at either end, the reset arm |
| Master of Seconds | Beds move under everybody; blows land one bed on | The beds; his two drive pins |
| Scarred drake | One attack in two parts; cold air makes it cough | The rock, the vent |
| Rauth, first | Breath over most of the floor; four hauls on the hook | The ribs, the cold vents, the grate |
| Rauth, second | Four things hold the Heart in; he strikes the busy one | Two pins, the hinge, the chain |
| **Vigil** (C24) | Levers, a floor catch, a line to hold taut | The same again |

Every one must still be winnable alone, with only Inch (a story rule). Losing to a boss starts that fight again; losing to a pack puts him back at the last stairs or door.

## 4. Two orders the story needs

- **Wait** *(proposed)*. The story's first fight and its last are both won by choosing Wait, which gives your place in the line to somebody else. The trial has Guard and no Wait. Add it: the next friend acts at once; alone, the foe's blow comes early and he answers straight after it.
- **The Turn-Stone** *(proposed)*. Once until he sleeps, take back the last order he gave. The old undo of any step goes, because steps are no longer turns.

## 5. Walking

- Free walking everywhere. In the wild, packs you can see: they roam, notice and chase. None in towns or houses. They return after a night's sleep, as now.
- **More packs** *(proposed)*: the pinewoods, Rimehollow, the seam, the crater, and a second kind on each Act I map.
- **Some places run on his steps and should go on doing so:** the Sunken Dial's three rooms, the stone garden, the Wolfgate, the reed cuts, the lower lift, the two wires, the pilgrims' path, the waste slide. There, one step is one beat and standing still stops it. They are good puzzles and the story asks for them.
- **The day** has been one minute for each step. It becomes a clock: a day in about half an hour of walking *(proposed)*, stopped while anything is being read.
- Abilities outside fights are switched off while walking. Golden Sun's best trick is powers that also work on the world: pull a pillar, freeze a pool. Shove, Hook, Bomb and Vault could do that *(later, and only where a place is built for it)*.

## 6. What is roguelike, and goes

| Goes | Instead |
|---|---|
| Boons (18), Echoes, the Knot level, the Landing's "walk out with what you have" | Gone in the trial already; take out of the game |
| Random talents at each level (29) | Plain gains. Choices come from jobs, where they already live |
| Eight shuffled cellar layouts | Three fixed floors (done) |
| **The Rot Below**, still a random cave each visit | Two floors made by hand |
| "It is never the same twice", runs, clears, unlocks by kills | Rewritten or cut |
| The old fights' rules (repeated blows read, red tiles, surrounded) | Retired with the old fights |

A saved game keeps its jobs, gear, gold and story. Talents and Echoes are taken off and paid back in health and attack *(proposed)*.

## 7. Growth

- **Now:** all the experience in the game up to supper in C12, each creature beaten once, makes about level 11. The trial's cellar alone makes level 10.
- **Aim** *(proposed)*: 3 leaving the cellar, 7 at Verek, 10 entering the snow, 18 at Rauth, about 30 at the end. That needs a gentler curve (each level now costs 38% more than the last) and every boss's numbers set again.
- **Jobs carry the choices.** Seven levels each, and everything learned is kept. All 20 passives and all 28 powers were measured and refitted for two lines on 2 January 2027: see DECISIONS.md, "Abilities for two lines".
- Friends keep fixed kits, but learn one thing at set levels, so they do not fall behind him.

## 8. Money and gear

- **Now:** 31 pieces, +1 or +2 attack at most. The last shop with gear is in Tumbledown. From C06 to C12 there is one charm to find, and three gold's worth of things to pay for.
- **Needed** *(proposed)*: a set for each of three regions (the snow and coast, the stair and mines, the ash), sold at Ferrymoor, Hollowhearth and Emberstead: about 24 pieces. One from each boss.
- **Gear should change a fight, not only a number:** a break comes one blow sooner; the ring closes slower; the clock starts at two; the first shove each fight is free.
- **Every won fight pays** a little gold, always. Now it is one in three.
- **Potions are the pressure in a Knot**, because nothing heals in there. So they are sold everywhere, and he can carry only so many *(proposed: six)*.
- Tobin's bench stays: potions, flasks, scrolls, thunder stones all work in the new fights.

## 9. Animation

- **Nothing stops.** Every figure already has standing, walking and striking from the four corners, which is what the arenas use.
- **Missing everywhere:** being hit, casting, bracing, winding up, winning. The trial fakes them with flashes, leans and squashes.
- To make them properly: about 100 PixelLab generations for the heroes, the friends and every foe. There are 6 left, so this waits for the month to renew. Nothing else waits for it.
- Rauth is built in seven pieces that already move. He needs an arena that fits him, not new art.

## 10. Order of work

1. **The ground:** free walking on every map, places that keep to his steps, the day's clock, packs, Wait, the Turn-Stone, saves, the curve, pay. Roguelike parts out.
2. **Act I, C01 to C05:** road, grove, Capwood, the Rot made by hand, Snag, the keep, Verek. *Places* is built here, on Snag and Verek. Then the user plays Act I from the start.
3. **C06 and C07:** wolves, the Prior, the stalker; the first new gear. *Done.*
4. **C08 and C09:** the golem, the seam, the Master.
5. **C10 to C12:** the drake, Rauth.
6. Then C13, built for the new fights from the first day.

The public page keeps the old game until the user says otherwise: half old and half new would be worse than either. Each step ends with the bot's balance trips, the chapter check and pictures on a computer and a phone.

## Added after chapters 1 to 5 (1 Jan 2027)

Front and back lines for both sides, and specials with slow bars and small games: see DECISIONS.md, "Lines and specials". Every new arena, creature and job from here on has to use them: a foe's big blow names a line, and each new friend has a special of their own.

## Added after the sweep (2 Jan 2027)

Seals, loose seconds and Together moves are in: see DECISIONS.md, "Borrowed from the genre". When a new foe gets a gathering move it needs nothing extra: seals are dealt by `btSeals`. A new friend needs one entry in `BTTG`. `sh bt_acts.sh "fighter alone 1" …` in `tools/check` plays the act several times side by side.
