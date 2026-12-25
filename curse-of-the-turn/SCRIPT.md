# The script

Every line in the game, every line the story gives, who says each one, and what is still to write.
The full lists are in `script/`. This page says what is there, how to keep it true, and what is waiting for a decision.

Last counted: 2026-12-25.

## Where things are

| File | What it holds | Kept by |
|---|---|---|
| `script/ACT1_SPOKEN.md` | Everything said in the game as built, scene by scene in playing order: spoken lines, narration, passing remarks, Inch's notes, and the things the courier can choose to say. | `tools/script.py` |
| `script/ACT1_TEXT.md` | Everything read and not said: what he sees when he looks at a thing, the journal, the cards, the small notes, the menu descriptions. | `tools/script.py` |
| `script/CAST.md` | Everyone who speaks in the game (part, voiced or not, which voice, how much they say), then everyone in the story across all four acts. | `tools/script.py` |
| `script/STORY_LINES.md` | `STORY.md` section by section: where, who speaks, what happens, every line the story writes out word for word, and what is still to write. For Act I each line is checked against the game. | `tools/script.py` |
| `script/GAPS.md` | What comes up when the game and the story are laid side by side. | `tools/script.py` |
| `script/lines.json` | The game's text as data: 2,013 entries with file, line, kind and speaker. | `node tools/lines.js` |
| `script/story.json` | The story's 237 quoted lines as data, with speaker, cast, beats and needs for each section. | by hand, from `STORY.md` |
| `script/people.json` | Who each speaker id in the code is, the part they play, and whether they are voiced. | by hand |
| `voice/cast.json`, `voice/script.json` | The voices and the recording script. See `VOICES.md`. | `tools/voice.py` |

## Keeping it true

```
npm i --prefix tools acorn acorn-walk    # once; not kept in git
node tools/lines.js                      # reads src/*.js, writes script/lines.json
python3 tools/script.py                  # writes the five pages in script/
```

- `tools/lines.js` reads the code itself, so it also finds the branches one playthrough never reaches. `node tools/lines.js --left` lists text no rule placed.
- A new person who speaks needs an entry in `script/people.json`. `GAPS.md` section 4 names any speaker id that has none.
- If `STORY.md` changes, `script/story.json` is read again from it. Each line there must be in `STORY.md` word for word.
- Run both tools at the end of each chapter, as part of the chapter check.

## The rules

**Kinds of line**

| Kind | What it is | Voiced |
|---|---|---|
| Spoken line | A person talking in the dialogue box. | By the person's part, below. |
| Narration | The storyteller: what happens, what he notices. | Yes. |
| Passing remark | One line over someone's head as he goes by. | By the person's part. |
| Inch's note | A short note from Inch at the top of the screen. | Yes. |
| What he says | The courier's choices. He has no voice. | No. |
| Looking at things, journal, cards, notes, descriptions | Read, not heard. | No. |

**Who is voiced.** Narration, main people, companions, antagonists and bosses, vendors, quest givers. Background people, things, and the courier are text. A child stays text whatever the part: ElevenLabs will not make a child's voice.

**How lines are written.** `STORY_GUIDE.md`, "Voice": short lines, dry jokes, real objects. Nobody explains the theme. Only the man in the hood speaks grandly. The story's own lines go in word for word.

**Writing a new chapter's lines.** Take its sections from `STORY_LINES.md`. The lines the story gives are fixed. "Still to write" is the list of what to draft. Draft, have it read, then build.

## Where it stands

**In the game (Act I, C01 to C05, and the prologue)**

- 2,013 pieces of text.
- Said: 827. That is 642 spoken lines, 143 lines of narration, 28 passing remarks, 14 notes from Inch.
- The courier's choices: 179.
- Read: 1,007. That is 469 for looking at things, 81 journal, 94 cards, 205 small notes, 158 descriptions.
- 62 people and groups speak, under 110 ids in the code.

**To voice in Act I**

- 657 lines, 39,587 characters. The narrator alone is 215 lines and 14,162 characters.
- The seven voices being chosen now cover 25,049 characters.
- Twenty people are voiced by the rule and have no voice yet: 14,538 characters. The longest are Ashlow, King Grubnose, Marigold, Tinwhistle, Tobin and Grell. The list is in `GAPS.md` section 5.
- The recording script so far is Chapter 1 only: 77 lines, 4,075 characters, none recorded.
- The eleven prologue lines of the man in the hood are recorded.

**In the story**

- 237 lines written out word for word: Act I 65, Act II 80, Act III 30, Act IV and the epilogue 62.
- About 335 people and groups. 115 are voiced by the rule; 218 are background or crowds.
- 613 kinds of line still to write, counted as a person and a purpose (for example "Linn: explaining the diagram"). Most are several lines each. About 500 of them are in C06 onward.

## What the reading found

1. **All 65 of the story's Act I lines are in the game**, word for word. A few are split across two or three lines.
2. **Every line caught in the Chapter 1 playthrough is found by the code reader**, with the same speaker.
3. **"Cindermaw" is still on screen in four places**: three things he can look at and one line of Tinwhistle's. The story's name is Rauth, and nobody in the Vale knows it in Act I.
4. **31 lines in the code are never said.** They are the first version of the keep fight and of Lantern Night, in `src/72_quests.js`. Later files replace them.
5. **Seven speaker ids were unknown to their voices** and would have been silent: four for the narrator, one for Nell, two for Bramble. Fixed in `voice/cast.json`.
6. **No vendor says anything about a sale.** Thanks, not enough gold, and goodbye are small notes, not spoken lines.
7. **Three sellers sell nothing yet**: the salve woman, the wick man, the girl selling breakfast.
8. **Five people who matter are children**, so they stay text: the girl on the step, the girl on the cart, Pebble, the onion children, the girl selling breakfast.

## Waiting for a decision

1. **The seven voices.** One preview each for the narrator, Inch, Nell, the driver, the watchman, Snout and Bramble.
2. **Voiced or text**, for seven who sit on the line. They are in `GAPS.md` section 6: the eye over the tower (one word), Vale, Tobin's apprentice, Quill, the salve woman, the wick man, and the voice behind the puppet sheet.
3. **"Cindermaw".** Proposed: in the Vale he is "the dragon" until the name Rauth is found in C07.
4. **The 31 dead lines.** Proposed: delete them from the code.
5. **Vendor lines.** Proposed: four short lines each for Bramble, Fennel, Marigold and Sorrel (welcome back, thanks, not enough, goodbye).
6. **Is the narrator heard when he looks at things?** Proposed: no. It is 469 more entries, and silence there keeps the narrator for the story.
7. **Order of recording.** Proposed: Chapter 1 first, as planned, then the rest of Act I one chapter at a time, designing each new voice when its chapter comes up.
