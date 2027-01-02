# The chapter check

A deep check, done at the end of every chapter before the next one is built. It asks three things of the chapter: is everything the story asks for built, is it fleshed out, and does it run without a fault.

"Chapter" here means a chapter of `STORY.md` (C01, C02, ...), not the title card in the game.

## The pass, in order

1. **List the beats.** Read the chapter in `STORY.md` line by line and write each thing it asks for as one line: a line of speech, an object, a choice, something the game must remember. C01 came to 40.
2. **Play it for real.** Run the chapter end to end with real keys and clicks, never by setting flags, and write down every line shown: dialog, toasts, titles, floating words. `sh tools/check/run.sh c01` does this and leaves the transcripts and pictures in `tools/check/`.
3. **Compare.** Go down the beat list against the transcript. A beat is one of: there, there but different (say why), or missing. Missing ones are built.
4. **Take the other ways through.** Every choice the chapter offers is played both ways. Also: skip what can be skipped, do things out of order, walk away in the middle and come back.
5. **The game's memory.** Save and load in the middle of each long scene. Undo in the middle. Open an old save from before the chapter existed.
6. **Look at it.** Read the pictures from the run, on a desktop screen and on a phone. Look for text over text, anything showing that should be hidden, anything cut off.
7. **The world goes on.** For each person in the chapter ask: what are they doing when he is not there, and what happens if he never comes? (See DECISIONS.md, "The world goes on without you".)
8. **Housekeeping.** `decorAudit()` gives 0 unruled and no violations on each place touched. No page errors in any run. The older checks still pass.
9. **The script.** `node tools/lines.js`, then `python3 tools/script.py`. In `script/GAPS.md`: every line the story gives for the chapter is in the game (section 1), no old name is on screen (2), and no speaker is without an entry in `script/people.json` (4).
10. **Write it down.** Add what was found and fixed to the table below, and any decision to `DECISIONS.md`.

## What a run gives

| File | What |
|---|---|
| `tools/check/c01_play.js [phone] [name]` | The chapter from waking to the candle, by real play. Transcript in `<name>.log`, pictures in `cam/`. |
| `tools/check/wake_now.js [pen] [phone]` | The waking in the Hollow, moment by moment, pictures a to p in `cam/`. |
| `tools/check/hollow_out.js` | Hurrying the waking on, the walk up to the road and the cart, saves made in the Hollow, and coming back later. |
| `tools/check/c01_ways.js a\|b\|c\|d` | The other ways: a) baskets and the caught thief, b) save and load in the middle of the walk, c) undo, leaving town, falling behind, d) never going to the orchard. |
| `tools/check/paths.js [size,size]` | The Hall of Paths (choosing how he starts): eight screen sizes, nothing scrolls, nothing is cut off, by key, mouse, tap and swipe, and Begin starts the prologue. Pictures in `cam/paths_*.png`. |
| `tools/check/c01_prologue.js [skip]` | The white tower, played through or skipped. Transcript in `pro1.log`. |
| `tools/check/fx_gallery.js <job>` | Every ability of a job, cast with the clock held, six moments of each in `cam/`. Jobs: `fighter`, `ranger`, `rogue`, `tiefling`, `extra` (bow, staff, bomb, flask, blink, thunder, healing). |
| `tools/check/fx_fight.js` | All sixteen abilities through the real cast path in a real fight. Damage must land and nothing may be left running. |
| `tools/check/c04_roots.js bowl\|rag\|alone` | The way under the roots, three ways: with the bowl, with only the conscript's rag, and with the bear left to it. Ends with the toll gate opened from inside. |
| `tools/check/c04_grell.js join\|home\|later` | Grell's letter, the lock, and both ways out of the cell. |
| `tools/check/c04_fist.js`, `c04_end.js` | Verek takes back the first hit and the gate lands the second; the ending on the steps, and the keep afterwards. |
| `tools/check/c04_mess.js`, `c04_outside.js home\|join\|locked` | The Night Table and the soldier's round; the roster, the captain, and the toll box. |
| `tools/check/c05_night.js tobin\|ashlow\|grell\|alone [phone]` | Lantern Night: the choice, the show, afterwards, save and load. |
| `tools/check/c05_eye.js [phone]` | The lantern to Tess, the whole scene at the well, the end card, the town afterwards, the watchman's favour. |
| `tools/check/c05_missed.js`, `c05_oldsave.js`, `c05_party.js [fast]` | The show starting without him; old saves and a late bath; friends in the party, and Fast graphics. |
| `tools/check/chap67.sh` | Every script of chapters 6 and 7 under the new fights, four at a time. |
| `tools/check/c06_turn.js gate\|sled\|hunt\|ridge\|win\|ring\|lose`, `c07_turn.js win\|lose`, `bt_gear.js` | The fights of the two chapters started as the story starts them, and the gear. |
| `tools/check/c06_post.js`, `c06_hush.js` | Down the well, the marked door both ways; Hushpine, the mittens and the fox. |
| `tools/check/c06_rime.js fight\|yard`, `c06_sled.js leave\|take` | The guard, the wolves and the sled; the flooded yard; what the sled does to the road afterwards. |
| `tools/check/c06_school.js class\|night\|sock`, `c06_gate.js cone\|steps\|wolves` | The classroom, the night, the letter and the sock; the ridge and the Wolfgate. |
| `tools/check/c06_bell.js minute\|win\|ring\|play [phone]` | Frostbell: the minute, winning, ringing it too early, and a simple player that has to win the fight by the rules. |
| `tools/check/c06_name.js name\|late [phone]` | The dispatch room and his name; Linn's later visit. |
| `tools/check/c06_walk.js home\|save`, `c06_undo.js bell\|sled` | On foot from the ridge to his name and back; saving and falling at the bell; taking back a turn. |
| `tools/check/c07_open.js`, `c07_packet.js` | His name, the gloves, the freight sheet, Linn's fare; the salt packet and the drawings of Rauth. |
| `tools/check/c07_ferry.js line\|boom\|turn` | Ferrymoor, the first bow both ways, who stayed standing, the hot tally; the town from four sides. |
| `tools/check/c07_reeds.js way\|turn\|fight [job] [mash]` | The reed cuts by boat, from four sides, and the stalker played with care and by attacking only (which has to lose). |
| `tools/check/c07_abbey.js look\|up\|abbey\|share` | The Sunk Abbey and the three ways to spend nineteen bundles, with what each leaves behind. |
| `tools/check/c07_glim.js play\|turn\|board [up\|abbey\|share]` | The ship on the sand, the Room of Replies, the light coming on, and the boat upriver. |
| `tools/check/c07_mem.js stalk\|abbey\|glim\|friends\|phone [names]` | Saving in the middle of each scene, taking back a turn, friends who cannot fit in the boat, and every place on a phone. |
| `tools/check/c08_stair.js up\|tooth\|breath\|slow [with\|stays\|later]` | Six days upriver, the landing, the tooth, the apprentice pulled clear, and doing nothing at all. |
| `tools/check/c08_city.js map\|kitchen\|ledge [rash]\|late\|bells [mash]\|force\|out` | Hollowhearth: the public map, both ways in, the gauge in time and too late, the attendant beaten both ways and lost by attacking only, and the families going up. |
| `tools/check/c08_mem.js fight\|rooms\|ledge\|fps\|phone\|side [names]`, `c08_turn.js` | Saving and taking back a turn, frame times, phones; the city from four sides. |
| `tools/check/c09_seam.js walk\|fight plan\|mash`, `c09_forge.js scene\|tobin\|fight plan\|mash [cart\|pull\|left] [1\|2\|3]` | The mine and the forge: walked, fought with care, and by attacking only (which has to lose). `c09_pins.js` runs the beds all the way round. `JOB=ranger\|rogue\|tiefling` plays another job; `LOG=1` writes each turn. |
| `tools/check/c09_wire.js play\|tobin\|miss`, `c09_rest.js down\|hem\|ride with\|home` | The receiver, cut on the beat and off it; the clerk, Beren both ways, Hemmer's Rest, the ice, the end card. |
| `tools/check/c09_mem.js seam\|forge\|wire\|hem\|fps\|phone\|side [names]`, `c09_dusk.js` | Saving and taking back a turn, frame times, phones; who goes in at nine. |
| `tools/check/c10_play.js g\|n press\|lift [ash]` | All of C10 from the cage to the end card: with Grell and Sella or without, pressing or lifting, with Ashlow or by post. |
| `tools/check/c10_life.js`, `c10_save.js`, `c10_door.js`, `c10_pics.js`, `c10_look.js`, `c10_mem.js save\|phone\|side`, `c10_undo.js` | The town left to itself and frame times; an old save and every stage; the bath door through the queue; every drawn picture; any place from any side (`TURN=1\|2\|3`); stopping in the middle of each scene and loading; phones; taking back a turn. |
| `tools/check/c11_camp.js eat\|off\|dead\|mash [ash]`, `c11_climb.js`, `c11_stop.js still\|fight\|climb\|flow` | Breakfast and the camp moving; the drake let go, killed, and only ever attacked (which has to lose); the climb; stopping anywhere and loading; on foot from Emberstead. |
| `tools/check/c11_heart.js talk\|play\|mash\|hide`, `c11_pulse.js pins\|chain\|mash\|end` | Heartfall: the talk, the first fight straight into the second, attack-only and standing still (both have to lose), each way of getting the works out, the ending. `JOB=ranger\|rogue\|tiefling`; `ALL=1` writes each turn. |
| `tools/check/c11_after.js door\|back\|with\|gx`, `c11_misc.js undo1\|undo2\|undod\|die\|phone\|pad`, `c11_look.js`, `c11_pose.js` | His door, the world afterwards, with friends, on the graphics chip (`GX=1`); taking back a turn, falling, phones; any place from any side; Rauth in any pose. |
| `tools/check/resize.js` | The picture keeps to the window: bigger, smaller, sideways, stepped down for speed, and after a frame that broke half way. |
| `tools/check/black.js [seconds] [name]` | Watches the picture during a fight for a black frame. |
| `tools/check/c07_fps.js` | How long a frame takes in each new place, beside Tumbledown. |
| `tools/check/knot_out.js gx\|pen [lose\|back\|gone\|net\|hang]`, `knot_real.js gx\|pen desk\|phone play\|wear\|save` | Out of the first Knot and round the places by it, drawn by the graphics chip (the other tests use the pen): with the chip taken away, pictures that never arrive, every armour and job, and from the save. |
| `tools/check/phone_side.js` | Phones held sideways and upright: no button on top of another, none cut off, walking and fighting. |
| `tools/check/rescue.js blank\|full\|build\|frame\|knot\|twice\|lie` | The picture lost for good: the game comes back by itself, where he was. |
| `tools/check/sound_mem.js`, `memory.js phone\|desk gx\|pen` | How much unpacked music and how many pictures are held. |
| `tools/check/vend.js` | Every seller: the first greeting, a sale, too little gold, coming back, the word called after him, and what the voice player was asked to say. |
| `tools/check/turn_view.js` | The view from four sides: taps, keys, facings, fights, houses and scenes straight. `TURN=1` (2, 3) in front of any other test plays it from that side. |
| `tools/check/fight_rules.js`, `tools/fight_sim.js [jobs] auto,mix [runs] [A-L]` | The four fight rules one by one, with the Turn-Stone; the balance: attack-only play should lose, careful play should win. |
| `tools/check/H.js`, `cl.js` | The harness the others use. |

New chapters get their own `cNN_*.js` beside these.

## Record

### C01 · The last memory (24 December 2026)

40 beats. 35 were there. Found and fixed:

| Found | Fixed |
|---|---|
| **The watch could not be finished.** The watchman stopped for good behind Bramble's empty-bowl queue, which stands on his round. | He walks round anyone standing in the lane, and whoever is carrying his supper follows. |
| Stacking the baskets failed with "Something is in the way" when the hero stood in the gap, which is where clicking them sends him. | He steps back into the orchard and stacks them. |
| The receipt lacked the heel of the loaf, and folding it into the glove. | Both lines added. |
| Nell did not say the clock tower leans left and the hall leans right, and neither building leaned. | Two lines on the way up the hill. The clock tower and the King's Hall now lean. |
| The prologue lacked the cut across the old scar, the taste of hot pennies, and ducking the staff. | One line as the fight opens. He ducks, once, the first time Ashlow strikes. |
| Snout greeted a stranger with "oh, it's you. Carry on, hero." | "You came in on the cart." until the tag is shown. |
| Inch's first words in Tumbledown were long and loud, with a Goodbye button. | Two short lines. |
| In the black before waking, the map, the side buttons and the phone's direction pad still showed. | Hidden until he wakes. |
| On a phone the Turn-Stone title said "U takes back". | It names the hourglass button. |
| With the supper, if the hero fell behind, the watchman stopped dead and waited. | He cannot stop: he goes slow, one step in three, and marks time where the next bite is due. |
| The thief pried at the lantern for ever until the hero came. | If the register is read first, he has finished and gone, and his glove is caught on the wall. |

Checked and sound: the skip (hand unknown, name kept, the invitation and the finger still happen), both orchard endings, the glove at the gate, save and load mid-walk, undo mid-walk, leaving town mid-walk, the phone layout, no page errors, decorAudit clean.

## C04 (24 December 2026)

Beats from `STORY.md`: 31. All there. Found and fixed during the check:

| Found | Fixed |
|---|---|
| A companion standing on a doorway blocked it: changing places with them did not go through the door. Every room had this. | Changing places onto an exit now uses it (`src/55_act.js`). |
| The soldier with the tray was not in the hall for the ending; he and the captain only appeared after leaving and coming back. | They are put in place as the scene runs. |
| Verek did not wind the fist on a move that finished a blow he had already begun. | Any move of his winds it. |
| The main quest still said to ask the Capwood for the root way. | It names the quiet way under the roots. |
| Old saves with Grell already in the party sat on the wrong stage of his quest. | The stages move on by what is true (`auto`). |
| The roster board showed the child's drawing. | Plain sheet, with tags. |

Not done by real keys this time: the walk from the toll gate into the keep and the fight itself were set up by placing the hero (the fight was run with the real enemy turn loop, `c04_fight_sim.js`). Phone pictures were read for the cell, the night table, the hall and the toll box.

## C05 (25 December 2026)

Beats from `STORY.md`: 55 (24 in C05.1, 31 in C05.2). 53 there, 2 there but different. Found and fixed during the check:

| Found | Fixed |
|---|---|
| The ending stopped at the ginger cake. "Which supper?", the other half, the watchman's favour, the packed boot, Nell teaching the king to carry a bucket, the queue of volunteers and the breakfast stall were missing. | All built. The favour is asked by the watchman at the well afterwards and is remembered (`flags.brass`). |
| The show waited for him for ever. | It starts at dusk without him, and is found going. |
| A bath taken late in the evening would have ended after the show's hour. | The show starts fifty minutes after a late bath. |
| A friend travelling in the party was named as holding the far end but stood with the audience. | He walks round to the far end for the show. |
| Nell's cupboards at home still had their doors on. | Off for the night. |
| After the claw, the tower's model still showed the stone in its socket, and the king still said "Tick. Tock." | Socket empty; the king and Tess have new lines. |
| The well still spoke of mist and the Mistlands. | Pine air, the letter, Frostbell. |
| A save with the old feast already had loaded into a town that knew nothing of the night. | Carried over as if the stone had been taken. |
| The scene at the well was too dark to see the watchman. | It is played at 19:25, and the lantern poles give a wider light. |

There but different: the story has thirty children at the show, the game has six and Pebble; the courier "goes over the edge" in the story, and in the game the well answers "Not yet" until C06 is built.

Played: Tobin and Grell holding the far end from the king's reward onward, Ashlow and alone from Nell's question onward; the show missed from another place and missed while standing in the town; friends in the party; the well scene on a desktop and a phone, and under Fast graphics; save and load after the show and after the ending; an old save from before the chapter, with the feast had and not had. `decorAudit()` 0 unruled and no violations in every run, no page errors.

Not done by real keys: the walk from the keep back to the king (the run starts with the Hour-Stone in hand at the king's feet).


### After the script was written down (25 Dec 2026)

Not a chapter, but the same check on what it touched in Act I.

| Found | Now |
|---|---|
| "Cindermaw" on screen in four places. Act I never names a dragon. | Tinwhistle names nobody; the burnt tree is hearsay; the keep's lamps are the Baron's. |
| 31 lines in `72_quests.js` that a later file replaced, so nobody could hear them. | Deleted. `baronCharge` and `baronUndo` have one definition each. |
| No seller said anything on a sale, a short purse, a return or a goodbye. | Bramble, Fennel, Marigold and Sorrel do. |
| Bramble's stew was hidden when he had under five gold. | Always offered; she says he is short. |
| A sign or a barred door read in the speech box would have been recorded as the narrator. | Shown, never spoken. |
| A shop's first line was said again every time he bought something. | Once in a conversation. |
| The game's list of who has which voice was kept by hand beside the roster. | Made from the roster. |

Played after the change: the keep fight and its ending, Lantern Night, the well and the end card, and Chapter 1 from waking to the candle. The Chapter 1 run says the same 435 lines as before. Every seller by `tools/check/vend.js`. No page errors.

## C06 (29 December 2026)

Every beat of C06.1, C06.2 and C06.3 in `STORY.md` was looked for in the build. There but different:

- Linn wakes in the choir with her hand at the rope, not at the back of the shed.
- "A century" is two hundred and forty years, as everywhere else in the game.
- He never speaks, so "Usually I know that bit" is told and not said.
- One name on a ferry's maker's plate is C07's to show. Linn's list is there for it.

| Found | Now |
|---|---|
| One character's picture still loading blanked the rest of the room for as long as it took. | That character is late by a moment, and nothing else is. Frostbell's cast is fetched on the way in. |
| Clicking a wide way out could stop him one step short of it. Everywhere in the game, not only here. | The next tile of the same way out counts as the way out. |
| Taking back a turn at the bell gave him his health back, but left the shutters, the rope and the risen brothers. | They go back too. So does the sled at Rimehollow. |
| Taking back a turn could move people to each other's places if somebody had left in between. | People are matched by who they are. |
| In a fight, clicking a thing across the room did nothing. | He walks to it, and stops if he is hit. |
| On a phone the light of the old minute was a hard circle. | It falls off softly at any shape of screen. |
| On a phone the northern row of the map hid Frostbell. | It wraps. |
| Tobin's remarks in the north never came. | They do. |
| The Prior's level showed as 1. | 9. |

Played: every script in the table for C06, plus C01 from waking to the candle, the end of C04, C05's well, old saves and friends, and every seller. Frostbell's fight and the dispatch room on a desktop and a phone. Tumbledown, the Petal Road, the Grove, the Capwood and the Keep were looked at again, because the 3D light changed for the snow.

Not done by real keys: the whole of C06 in one sitting. Each part starts where the last one ends.

## C07 (30 December 2026)

Every beat of C07.1 to C07.5 in `STORY.md` was looked for in the build. There but different:

- He never speaks, so his questions are choices on screen or told.
- "A century" is two hundred and forty years, as everywhere else.
- Days on the coast pass in black between scenes; the fishing villages are what comes aboard, not places to visit.
- The Western Stair itself is C08. The chapter ends on the river at night.

| Found | Now |
|---|---|
| "It is the first thing you have done today that you feel sure about" was missing after the canvas. | Said. |
| The maker's plate with one of Linn's six on it was talked of and was nowhere to see. | It is on a tow boat at Ferrymoor. |
| Tinwhistle and Moss had nothing to say about the false lights. | Each has one line on the quay, and helps at the forks. |
| Saving between the choice at the abbey and the girl's letter lost the letter. | It carries on from there. |
| The wall mortar and the sails' seams were black. | The colour helper turned an `rgb()` colour into black. Fixed for every model. |
| With the camera drawn back, the ground stopped short of the edge of the picture. | It reaches. |
| On a phone the reed cuts' fog hid the small map and most of the way. | Thinner. |
| The road sign at an exit said the same name twice ("The reed cuts, via The Reed Cuts"). | Once, everywhere. |
| The mother of the boy had no picture, which stopped the talk. | She has one. |

Played: every script in the table for C07; saving and loading in the middle of the stalker, the arrival at the abbey, the choice, the after-scene, the Room of Replies and the ship's door; taking back a turn in the boat fight gives back exactly the turn before; two friends in the party. Seen on a desktop, on a phone, and from four sides. Then at least one check from each earlier chapter that was touched, because the camera and the evening light were touched: the Hollow, C01's thief, the end of C04, Lantern Night, the well, Hushpine, Frostbell, his name, every seller, the turning view, the fight rules. `decorAudit()` 0 unruled and no violations. No page errors.

Not done by real keys: the whole of C07 in one sitting. Each part starts where the last one ends. Nobody in the chapter has a recorded voice yet.

### C08, The Western Stair (30 Dec 2026)

Every beat of C08.1 and C08.2 is there. Different on purpose: the three groups of bells are two, three and two.

| Found | Fixed |
|---|---|
| The picture went black for one frame when a slow machine was given a smaller one. In every place, not only here. | Painted again at once. |
| The city vanished from two of the four sides. | A place built as one model is never dropped and is drawn first. |
| The attendant could close a line in the instant it had heard it. | Heard is heard. |
| Its strikes left no turn free, so it could not be beaten by anybody careful. | Each strike has a rhythm, and close in under it the weights miss. |
| The meeting behind the wall did not start for somebody loaded back into the middle of it. | It starts whenever he is in the room and it has not been had. |
| A helpful word meant for the fight could turn up after it. | Only while it lasts. |

Played: every script in the table for C08. Seen on a desktop and on a phone held both ways; the city from four sides. Saving in the middle of the meeting, the ledge and the fight; taking back a turn in the fight gives back exactly the turn before. Frame time in every new place is level with Tumbledown or better. `decorAudit()` 0 unruled and no violations in the city and the air station. No page errors. Earlier checks run again: the turning view, the fight rules, the end of C04, Frostbell, Ferrymoor, the Lost Glimmer, and the picture lost for good.

Not done by real keys: the whole of C08 in one sitting. Nobody in the chapter has a recorded voice yet.

## C09, What a second sells for (30 December 2026)

| Found | Fixed |
|---|---|
| At Hemmer's Rest the two who go in at night stayed out until he left and came back. | At nine they walk to their doors and go in, wherever he is. At six they come out. |
| Beren could be left behind by never speaking to him. | He asks at the cage gate. |
| Without Tobin, and without asking the clerk, the loaf was never answered. | The clerk sends the rubbing himself. |
| The west gate of the forge was open in the middle of the fight. | Shut while the Master is fighting. |
| Green fireflies came out in the mine at night. | None underground. |
| When the beds carried a drive pin under the furnace, it could be seen through the floor as a black post. | It is taken right away until its bed comes round again. |
| C08's last line still said the next chapter was being written. | Changed. |

Played: every script in the table for C09. Both fights with all four jobs: careful play wins, attacking only loses. Saving and loading in the middle of the mine, the forge, the receiver, the slip and the ice; a fight begun again after loading starts from its beginning. Taking back a turn in either fight gives back exactly the turn before. Frame time in every new place is level with Tumbledown or better, except the forge, which is a little slower. `decorAudit()` 0 unruled and no violations. Seen on a desktop and on a phone held both ways. Earlier checks run again: C05 old saves, C06's bell, the Lost Glimmer, C08's landing, meeting and way out.

Not done by real keys: the whole of C09 in one sitting. Nobody in the chapter has a recorded voice yet.

## C10, The town built from his rubbish (31 December 2026)

| Found | Fixed |
|---|---|
| Somebody from the queue in the bathhouse doorway made a click on the door do nothing. | He waits for whoever is crossing. This was true of every narrow way in the game. |
| Beren's feather could arrive on top of the first sight of the town, and the first sight was then lost. | The note waits; the arrival tries again until it can play. |
| Some choices had an action but not their own words ("Goodbye" in place of "Press down"). Three were in C09. | All say what they do. |
| The wet boys had a goblin's portrait, and Rauth had none. | Theirs, and one eye. |
| The baths' upper walls were white with light, and the ledgers looked pinned to the wall. | Darker tile, lower lamps, ledgers on lines over the deep end. |
| The cup had no handle, his sleeve was a bare arm, the bucket was a heap. | Redrawn. |

Played: from the cage at Hemmer's Rest to the end card, both ways (Grell, Sella and Ashlow with him, pressing down; alone, lifting clear), and the auction seen, asked about and missed. The queue, pilgrims, lots and sluice run with him elsewhere. An old save from the end of C09 rides on. Each of the five scenes stopped in the middle, saved and loaded begins again. Taking back a turn gives back the same place and time. 60 frames a second in the street. `decorAudit()` 0 unruled and no violations. Seen from four sides and on a phone held both ways. Earlier checks run again: C05's night and missed show, C06's walk home, C07's ferry, C08's way out, C09's mine, forge fight and ride.

Not done by real keys: the whole of C10 in one sitting. Its 19 new people are stand-ins, and nobody in it has a recorded voice yet.

### C11, The camp that moves (31 Dec 2026)

Every beat of C11.1 to C11.3 is there, and all eighteen lines of talk are word for word. Different on purpose: no job has a cold ability yet, so only the vents freeze the grate.

- **Played through:** breakfast to the third chair. The first Rauth fight as all four jobs (about 40 turns, ending with 49 to 51 of 80 health), the second by pins, hinge and chain (about 66 to 96 turns). Attack-only loses all three fights; hiding behind a rib loses too.
- **Found and mended here:**
  - On the graphics chip Rauth was not drawn at all, nor anything after him. The chip's pen had no curves and no clipping. It has curves now, for every place in the game, and `GX=1` in front of a test looks for more.
  - A frame that broke half way left the camera at the wrong size for good. It puts itself right now. The first mend for that also undid every change of window size; that is mended too, and `resize.js` watches it.
  - The outer vents froze the grate for too short a time to walk back. The time now fits the distance.
  - Falling in the second fight brought him back with next to no health.
  - Stopping after the last blow meant fighting him again.
  - On a wide window his head was above the picture and his own feet below it.
- **Checked again, unchanged:** C07's bow, C08's bells, C09's receiver, C10 from cage to end card, the sellers, the turning view.
- **Note on C08's bells:** the plain test player, who uses no abilities, wins about one time in three. That was so before this chapter.

### C12, The man with the leather case (31 Dec 2026)

Every beat of C12.1 to C12.3 is there. 38 lines are word for word; a dozen are the same thought in fewer words, or said by somebody who is in the room (the table of maps is Quill and Orris talking, not a description). "He has spent a season" is "You have", as all the narration is.

Three parts were built side by side, then played from end to end by somebody who had built none of it, with a mouse and with a thumb.

- **Found and mended here:**
  - The flag that says the chairs are written down was called `names`, and C09 already counts its copper tallies in `flags.names`. Anybody who had really played C09 could not finish C11: the forewoman never lent the hook. It is `flags.chairs` now, and the shared start states of the tests carry what C09 really leaves behind.
  - On a narrow window he could walk off the side of the picture, or in behind the buttons, in every place with a `camBox` (thirteen, since C08). The lens follows him now, however narrow it is.
  - "We're ready" did nothing. The driver goes when he is told.
  - Level-ups landed on the last quiet beat at the table. They are paid outside, afterwards.
  - Six people spoke at once when he came up the well. Now it is Orris, then the king.
  - Missed, the change of watch and the bowls say when they come round again.
  - Nothing showed the way out of Heartfall.
  - An open journal did not stop the Heart going in behind it.
  - A chair had Pell's name on it, who belongs to C21.
  - `sat` was set in C09 and drawn nowhere. People who sit down now sit down.
  - Redrawn: the ore cage and the Heart on it, the hand on the survey, the well as it gets later.
- **Played:** desktop, from C11's last flag to C12's; and on an upright phone. Slow, impatient and clumsy players; pictures or on foot; saved and loaded in nine places; old saves from C01, C09 and C11.
- **Not done:** real phones; sound by ear; a single save carried from C09 to here (each join was checked by itself).
- **Known and left:** walking back up the mitten road after the chapter takes hours, where the first time it took days. The big map has no list of places.

## The new fights, C01 to C05 (1 Jan 2027)

The same five chapters, played again under the new fights (`sh chap.sh`).

- **Found and fixed:** the opening said everything waits for his steps, which is no longer so; leaving the sunk rooms on foot could stop the game; the "Take it back" button lay over the phone's arrows; fights by night were too dark to tell foes apart, with a strip of daylight at the edge; "Stranger" was cut short on his own plate; the phone's menu had Run on a row alone; the extra bandits on the toll road stayed after Snag was beaten.
- **Found in the checks, not in the game:** `c05_eye.js` chose before the words had finished; `c01_play.js` only ever opened the old fights.
- **Played:** all of C01 by real keys; every other way through C01 to C05; each marked place used in a real fight; old saves; desktop, an upright phone, the fast pen, noon and night.
- **Not done:** real phones; one unbroken save from the waking to Frostbell.
- **Known and left:** from C06 on the fights are still the old ones.

## The new fights, C06 and C07 (2 Jan 2027)

Run: `chap67.sh`, `chap.sh`, `bt_north.js`, `bt_act.js` with `NORTH=10`, `bt_gear.js`. Under the old rules, which the public page still uses: the road into Rimehollow, the Bell Prior (two parts), the reeds and the stalker.

| Found | Fixed |
|---|---|
| Told to use a thing, he sometimes never set off: he picked the nearest square beside it, even one behind a wall. True everywhere in the game. | He picks the nearest one he can walk to. |
| Only part of a wolf pack joined a fight. | The whole pack comes. |
| "Fight again" did nothing after losing to the stalker. | It starts again. |
| The stalker took the open bonus twice, and could lose most of its health to one blow. | Once; its strength measured again. |
| The roof and a chimney hid him when the boat was nosed in. | The roof lies under everybody, and the boat backs out before it crosses. |
| The bell corner was too bright. | Lamps lowered. It is still the brightest place in the room. |

The checks with the graphics path on are too slow without a graphics card for some older scripts' time limits, so `chap.sh` uses the plain pen.
