# Gaps

> Written by `python3 tools/script.py`. Do not edit by hand: change the game or `script/people.json`, then run it again.

What the two readings turn up when they are laid side by side. Counted, not judged: `SCRIPT.md` says what to do about each.

## 1. Act I: the story's lines against the game

Of the 65 lines `STORY.md` writes out for Act I: 65 are in the game word for word, 0 nearly, 0 not at all.


## 2. Old names still on screen

4 places. `STORY_GUIDE.md` section 3 has the names that changed.

- `60_interact.js:25` (look): Cindermaw's lamps. The skulls watch you while you decide.
- `60_interact.js:57` (look): Whatever this was, it was bigger than Cindermaw. Something glitters in the eye socket.
- `60_interact.js:73` (look): Cindermaw's breath did this. The embers in the bark have been glowing for two hundred and forty years.
- `71_npcs.js:91` (line): When Cindermaw broke the Sun-Clock, time stopped flowing and started TAKING TURNS. You act, the world answers. Every heartbeat is a move on a board nobody can see. Fascinating. Terrible. Mostly fascinating.

## 3. Lines in the code that are never said

31 entries in `src/72_quests.js`: the first keep fight and the first Lantern Night. `90zd_keep.js` and `90ze_lantern.js` replace them. They are listed at the end of `ACT1_SPOKEN.md`.

## 4. Speakers

Speaker ids in the code with no entry in `script/people.json`: none.

Ids a voice in `voice/cast.json` does not know yet, so those lines would be silent: none.

## 5. Voiced by the rule, no voice yet

| Who | Part | Lines | Characters |
|---|---|---:|---:|
| Sister Ashlow | Companion | 36 | 2461 |
| King Grubnose | Quest giver | 24 | 1661 |
| Marigold | Vendor | 19 | 1396 |
| Professor Tinwhistle | Companion | 7 | 1165 |
| Tobin | Companion | 23 | 1115 |
| Grell | Companion | 19 | 1063 |
| Mother Rosecap | Quest giver | 8 | 831 |
| Tess Ratchet | Quest giver | 17 | 800 |
| Fennel the Trader | Vendor | 11 | 748 |
| Old Dunnet | Quest giver | 13 | 510 |
| Moss | Companion | 9 | 448 |
| Sorrel | Vendor | 9 | 364 |
| The sergeant | Quest giver | 10 | 342 |
| The relieved captain | Quest giver | 5 | 330 |
| Lieutenant Snag | Boss | 7 | 283 |
| The clerk | Quest giver | 4 | 217 |
| A tired woman | Quest giver | 3 | 185 |
| The near keeper | Quest giver | 8 | 183 |
| Baron Verek Mudgrin | Boss | 3 | 162 |
| The far keeper | Quest giver | 7 | 137 |

## 6. To decide: voiced or text

| Who | Lines | Characters | Why it is a question |
|---|---:|---:|---|
| The eye over the tower | 1 | 8 | One word, "...TICK.". Unnamed and faceless in Act I by decision. Rauth talks from C07. |
| The salve woman | 2 | 84 | A stall at the Lantern Stumps. Two lines. She sells nothing yet. |
| The wick man | 2 | 71 | A stall at the Lantern Stumps. Two lines. He sells nothing yet. |
| Vale | 5 | 240 | Named, with two lines STORY.md gives word for word. Hired to guard the cart. |
| The apprentice | 7 | 192 | Tobin's. Comes back in C08 and C14. |
| Quill | 3 | 226 | Background now. STORY.md gives Quill work from C12. |
| The voice behind the sheet | 3 | 279 | Tells the puppet show when Ashlow does not. Her voice, or the narrator's. |

## 7. Vendors: what each one says

| Vendor | Lines | Sells | What is there |
|---|---:|---|---|
| Bramble | 19 | yes | Take a look. *You have {inv.gold} gold.*; Hungry? Course you are.; Eat. EAT. You look like a ghost. A ghost who fights things. |
| Fennel the Trader | 11 | yes | Take a look. *You have {inv.gold} gold.*; Fennel's Far-Flung Goods! Cursed or not, coin is coin.; Ah, a walker! Walkers buy things. Statues never do. |
| Marigold | 19 | yes | Welcome to the Sleeping Turn! Beds are free for whoever is f; Sit by the fire, love. Watch it move. It's good for you.; Stew's Bramble's. Complaints are also Bramble's. |
| Sorrel | 9 | yes | The petals don't wilt anymore. Lovely. Also terrifying.; If you find capcaps, leave the small ones. They're still dec; Keep it. They glow better for a walk. |
| The salve woman | 2 | no | Burns, bites, feet. In that order.; The white jar is for roots. Not yours. The wood's. |
| The wick man | 2 | no | The barrow took root. So I stayed.; It was day here once. My father said. |
| A girl selling breakfast | 2 | no | Breakfast. For when it is breakfast.; Volunteers eat free. So everybody is a volunteer. |

No vendor has a line for: thanks after a sale, not enough gold, nothing left, or goodbye. The game says those in small notes (`ACT1_TEXT.md`, notes and refusals).

## 8. Chapter by chapter: lines given, and kinds of line to write

C01 to C05 are built, so their last column is mostly written already; it is there to check the script against. From C06 on it is the work ahead.

| Chapter | Sections | People who speak | Lines given | Kinds of line still to write |
|---|---:|---:|---:|---:|
| C01 The last memory | 3 | 7 | 27 | 23 |
| C02 A place at the table | 3 | 4 | 12 | 30 |
| C03 Petalfall Grove | 3 | 4 | 12 | 23 |
| C04 Fifty gold or your teeth | 2 | 3 | 6 | 20 |
| C05 The little forest | 2 | 6 | 8 | 22 |
| C06 The wrong side of winter | 3 | 4 | 4 | 23 |
| C07 Downhill to the sea | 5 | 13 | 20 | 44 |
| C08 The Western Stair | 2 | 4 | 3 | 18 |
| C09 What a second sells for | 3 | 7 | 11 | 25 |
| C10 The town built from his rubbish | 2 | 7 | 11 | 21 |
| C11 The camp that moves | 3 | 3 | 18 | 19 |
| C12 The man with the leather case | 2 | 5 | 13 | 19 |
| C13 The girl who raised her hand | 2 | 9 | 5 | 19 |
| C14 Water | 2 | 2 | 0 | 22 |
| C15 Earth | 2 | 11 | 0 | 24 |
| C16 Labor | 2 | 11 | 0 | 28 |
| C17 The second shift | 3 | 8 | 7 | 29 |
| C18 Six minutes | 3 | 11 | 17 | 35 |
| C19 Half a country in the shade | 3 | 9 | 1 | 28 |
| C20 The last public crossing | 2 | 6 | 4 | 16 |
| C21 What the witness knew | 2 | 5 | 14 | 19 |
| C22 The last inspection | 2 | 3 | 3 | 22 |
| C23 Where he sleeps | 3 | 3 | 28 | 24 |
| C24 The last turn | 3 | 4 | 4 | 34 |
| END Epilogue | 2 | 12 | 9 | 26 |

All four acts: 237 lines given word for word, 613 kinds of line still to write (each is a person and a purpose, usually several lines).
