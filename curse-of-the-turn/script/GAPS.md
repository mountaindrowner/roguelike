# Gaps

> Written by `python3 tools/script.py`. Do not edit by hand: change the game or `script/people.json`, then run it again.

What the two readings turn up when they are laid side by side. Counted, not judged: `SCRIPT.md` says what to do about each.

## 1. Act I: the story's lines against the game

Of the 65 lines `STORY.md` writes out for Act I: 65 are in the game word for word, 0 nearly, 0 not at all.


## 2. Old names still on screen

0 places. `STORY_GUIDE.md` section 3 has the names that changed.


## 3. Lines in the code that are never said

None. The first keep fight and the first Lantern Night (31 entries in `src/72_quests.js`) were taken out on 25 Dec 2026.

## 4. Speakers

Speaker ids in the code with no entry in `script/people.json`: `?`, `crbt*`, `ferrymoor`, `fighter`, `hero`, `ranger`, `rogue`, `spporw`, `tiefling`.

Speaker ids the game would not find a voice for, though the roster gives them one: none. (The game's list of who has which voice is made from the roster by `tools/voice.py build`.)

## 5. Voiced by the rule, no voice yet

| Who | Part | Lines | Characters |
|---|---|---:|---:|
| Sister Ashlow | Companion | 41 | 2655 |
| Sella | Companion | 41 | 1782 |
| King Grubnose | Quest giver | 26 | 1743 |
| Marigold | Vendor | 25 | 1634 |
| Tobin | Companion | 30 | 1385 |
| Beren | Companion | 24 | 1302 |
| Professor Tinwhistle | Companion | 8 | 1228 |
| Grell | Companion | 23 | 1137 |
| Tess Ratchet | Quest giver | 22 | 1000 |
| Linn | Main | 20 | 898 |
| The eye over the tower | Antagonist | 25 | 853 |
| Mother Rosecap | Quest giver | 8 | 831 |
| Fennel the Trader | Vendor | 15 | 793 |
| The Master of Seconds | Main | 14 | 591 |
| Dema | Main | 13 | 547 |
| Moss | Companion | 10 | 520 |
| Old Dunnet | Quest giver | 13 | 510 |
| The packet's master | Quest giver | 12 | 429 |
| Sorrel | Vendor | 11 | 405 |
| Orris | Main | 12 | 372 |
| Quill | Quest giver | 8 | 361 |
| The sergeant | Quest giver | 10 | 342 |
| The relieved captain | Quest giver | 5 | 330 |
| The Bell Prior | Boss | 9 | 319 |
| The girl's father | Quest giver | 5 | 297 |
| Lieutenant Snag | Boss | 7 | 283 |
| The Keeper of Replies | Quest giver | 7 | 277 |
| A young clerk | Quest giver | 6 | 265 |
| The father | Quest giver | 3 | 228 |
| The clerk | Quest giver | 4 | 217 |
| A tired woman | Quest giver | 3 | 185 |
| The near keeper | Quest giver | 8 | 183 |
| The forewoman of the Bellows | Quest giver | 3 | 177 |
| The mother of the boy | Quest giver | 4 | 165 |
| Baron Verek Mudgrin | Boss | 3 | 162 |
| The bath attendant | Quest giver | 4 | 161 |
| The freight clerk | Quest giver | 3 | 151 |
| The ash miner | Quest giver | 2 | 151 |
| The far keeper | Quest giver | 7 | 137 |
| The auctioneer | Quest giver | 2 | 137 |
| The air clerk | Quest giver | 2 | 107 |
| The dispenser | Quest giver | 2 | 88 |
| The mother | Quest giver | 1 | 52 |
| The man at the forge | Antagonist | 3 | 48 |
| The weighing clerk | Quest giver | 1 | 37 |
| A woman with a spoon | Quest giver | 1 | 5 |
| The cook of the pipe kitchen | Quest giver | 0 | 0 |
| The jeweller | Vendor | 0 | 0 |
| The chandler | Vendor | 0 | 0 |

## 6. To decide: voiced or text

| Who | Lines | Characters | Why it is a question |
|---|---:|---:|---|
| nobody | | | Settled 25 Dec 2026: see the notes in `CAST.md`. |

## 7. Vendors: what each one says around a sale

| Vendor | Lines | Sells | Coming back | After a sale | Not enough gold | Called after him |
|---|---:|---|---|---|---|---|
| Bramble | 23 | yes | Back again. I kept your bowl. | There. Don't waste it. | Count again. I'll wait. | Go on. Eat something. |
| Fennel the Trader | 15 | yes | The walker returns! With coin, I trust. | Sold. Don't look too closely. | You're short. The price isn't. | Come back richer! |
| Marigold | 25 | no | Your bed's as you left it, love. Everything is. | Morning, love. Kettle's on.; There. Told you I'd wake you. | — | Door sticks, love. Shove it. |
| Sorrel | 11 | no | Still got the bowl? Good. | — | — | Mind your teeth. |
| The salve woman | 2 | no | — | — | — | — |
| The wick man | 2 | no | — | — | — | — |
| A girl selling breakfast | 2 | no | — | — | — | — |
| The jeweller | 0 | no | — | — | — | — |
| The chandler | 0 | no | — | — | — | — |

Marigold's beds are free, so in place of a sale she has what she says when he wakes. Sorrel lends her bowl and sells nothing. The salve woman and the wick man sell nothing yet and stay text.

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
