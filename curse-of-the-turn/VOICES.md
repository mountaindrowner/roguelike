# Voices

How the game's voices are made, so that the hundredth line sounds like the first.
The records are `script/people.json` (who each speaker is and whether they are voiced), `voice/cast.json` (how each voice was made) and `voice/script.json` (every line, and the take that was kept).
The tool is `tools/voice.py`. The player is `src/98_voice.js`.

## Who is voiced

- **Voiced:** the narration, main characters, vendors, quest givers.
- **Not voiced:** people who are only background and colour. They stay as text with the old blips.
- **The hero never speaks a line.** His own lines stay as text. In a fight he makes wordless sounds (below).
- Goblins are played as ordinary voices, not put-on goblin voices. The joke is that they are ordinary people.
- A child's voice cannot be made: ElevenLabs refuses it. The girl on the step stays as text.
- **The narrator reads the story's narration and nothing else.** What he reads off a sign, a door or a thing he looks at is text. So is a question the game puts to him.
- **Who has which voice comes from the roster.** `script/people.json` gives each person a part, says whether they are voiced, and names their voice. `tools/voice.py build` turns that into the table the game uses. To give someone a voice, write it there; `cast.json` needs no list of ids.

## Accents

English regional, so a place can be heard.

| Who | Accent |
|---|---|
| Narrator, Inch | soft, placeless |
| Tumbledown (Nell, the watchman, Snout, Bramble) | Northern English: Yorkshire and Lancashire |
| Road people (the driver) | West Country |

New places get their own region when they are first voiced. Write it here.

## The rules (from ElevenLabs' own guides, checked 25 Dec 2026)

1. **One voice per character, made once.** Design it, pick one of the three previews, save it, and write its `voice_id` in `cast.json`. Never redesign a voice in the middle of the project.
2. **A design prompt** leads with age, gender and tone, then accent, pace and character, and ends with "Clean studio recording, close microphone, no reverb." The preview text is that character's own lines, 100 characters or more.
3. **Model `eleven_v4`** for every line. Settings are the model's own (stability 0.5), the same for every line of the game.
4. **One line per run.** The prompt is the words as they appear in the game. A chapter's lines for one voice go in a text list on the flow, wired to one speech node with that voice: it runs once for each line. (The reply to adding such a node looks like an error; the node is there. Look before adding it again.)
5. **Direction is in the words first.** Punctuate for delivery: commas, full stops, an ellipsis for a trailing thought, CAPITALS for one stressed word (the game's text already does this: "You MOVED!").
6. **Tags are rare.** A tag in square brackets, right before the words it colours: `[softly]`, `[tired]`, `[whispers]`, `[shouting]`, `[pause]`. Plain words, how it is said and not what he is doing. Most lines have none. Each voice's own few tags are in `cast.json` under `direction`.
7. v4 has no speed setting and no break tag. Pace with `[slowly]`, `[pause]` and punctuation.
8. A name it says wrong is fixed with IPA between slashes in `say` (the text sent), never in `text` (the text shown).
9. **One take of each line, then measure.** Pace, pitch, a cut-off end, a long gap. Only a line that is far from the rest of its voice is made again, two more takes, and the nearest is kept. (Two takes of everything cost double and the second was hardly ever different.)
10. **Never call a generation twice to retry.** It is charged twice.
11. Everything goes on one flow: `Curse of the Turn: voices`.

## Finishing a take

`python3 tools/voice.py take <key> <file>` does all of it, the same way each time:
silence trimmed from both ends, brought to one level (mean −21 dB, peaks under −1.5 dB), 6 ms fade in and 40 ms out, mono, 44.1 kHz, 80 kbps mp3.
The record keeps the generation id, the voice id, the model, the settings and the date.

## How lines are found

A clip is `voice/<voice>/<key>.mp3`. The key is made from the voice and the exact words.
So the game needs no list of lines by hand: it says a line, looks for a clip with that key, and plays it if there is one.
**If a line is rewritten it falls silent** until it is recorded again. `python3 tools/voice.py build` lists every line with no clip and every clip with no line.

To collect a chapter's lines, play it with the chapter check: it writes `tools/check/<name>.vc.json`, every line said and every branch of each conversation opened. Then:

```
python3 tools/voice.py who  tools/check/ch1.vc.json     # who speaks, and how much
python3 tools/voice.py add  tools/check/ch1.vc.json --ch C01
python3 tools/voice.py todo                             # what is still to record
python3 tools/voice.py take <key> <file.mp3> --gen <generation id> --take 1
python3 tools/voice.py build                            # writes src/03v_vcdata.js
python3 build.py
```

Lines with the hero's name in them are left as text (the name is the player's).

## In the game

- The words appear at the speed they are spoken. The blips are off while a voice speaks.
- Music steps back to about six tenths under a voice.
- Skipping the line cuts the voice.
- A line said in passing (a small note with a name on it) is quieter and never talks over a conversation.
- A place's clips are fetched when he gets there. Each is a few kilobytes.
- Options have a **Voices** volume, on the title screen and in the pause menu.
- A line is spoken once in a conversation. If the same line comes up again (a shop's first line, after buying), it is shown and not said again.
- Words on a card that nobody says, such as how much gold he has, are shown after the line and never spoken (`tail`). A card nobody speaks at all is marked `mute`.

## The hero in a fight

He does not speak, but he is a body. Compare Link, and Byleth in Fire Emblem: Three Houses: silent in talk, heard in a fight.

| Sound | When | Takes |
|---|---|---|
| `atk` | a basic attack, 6 in 10 | 5 + 4 |
| `heavy` | a big ability, always | 3 + 2 |
| `hurt` | hit, 8 in 10 | 5 + 4 |
| `hurtbig` | a heavy blow or a quarter of his health; always | 3 + 2 |
| `dodge` | a dodge, 6 in 10 | 3 + 4 |
| `low` | once, on dropping under three tenths | 3 + 2 |
| `down` | he falls; always | 3 + 2 |
| `relief` | a real heal | 3 + 2 |
| `win` | a second after a fight is won | 3 + 2 |

The second number is the takes with more character, asked for by the user on 29 Dec 2026: a yelp that cracks, an offended "ow", a tiny "eep", a very dramatic end. Each set is named under `sets` in `cast.json`.
A take the user does not want goes in that kind's `out` list, and `voice.py build` leaves it out of the game.

Never the same take twice running. Pitch moves 3% either way. They sit under the weapon's sound. Only the hero: the people with him keep quiet.
They are made with the sound effects model, every prompt ending in the same speaker words (in `cast.json` under `hero`), four takes a call, the best kept by `tools/voice.py fx`.

## The cast

See `voice/cast.json` for each voice's design prompt, preview text, the three previews made, which was kept, and its tags.
`voice/audition/` holds the previews.

## Hearing them

`voice/index.html` plays every voice. First the voices still to be chosen: three takes each, a Keep button, "None of these", and a note. Then every voice already in the game, with the take that was kept and each line as it is recorded. Then the hero's fight sounds.

`python3 tools/voice.py page` writes it from `tools/voice_page.html` and the records. Do not edit `voice/index.html` by hand. The same command writes `dist/voices_page_files.json`, the list of every file the page needs.

- The user hears it as a private artifact, "Curse of the Turn voices". After `voice.py page`, send that artifact the files in the list again.
- A pick is saved by the page in its own store, as `picks/<slot>` = `{take, note, at}`. `take` is the take's id (`narr_b_2`), or `none` for "None of these". Read the picks from the store; the user does not type them out. If saving fails the page says so, and "Copy picks" gives the same picks as text.
- The hero's sounds are one document, `picks/hero` = `{note, at, out}`: `out` lists the takes to leave out (`hero_atk_7`).
- A part that is being made again has a `round` in `cast.json`; a pick made before that round no longer counts. `show` under `design` limits which old takes are shown again.
- A voice can carry a `treat` (pitch, buzz, flutter): `voice.py take` puts it on every line.
- Two candidates for one part share a slot. A voice in `cast.json` with a `slot` joins that slot, and `candidate` is what each is called on the page ("a woman", "a man").
- A voice leaves "To choose" when it has a `voice_id`.
- The pictures of each take are its measured loudness, five bars a second, so a shorter take has a shorter picture. "Deepest" and "highest" are measured too, and shown only where the takes differ by 8% or more.
- To see the page here, serve the folder: `python3 -m http.server --directory voice`.
