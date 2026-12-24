# Voices for Chapter 1: a plan

Nothing here has been recorded. This is what voicing C01 (the white tower to Nell's candle) would look like, for a yes or no.

## Who speaks

Everyone but the hero. His lines stay as text the player picks.

| Voice | Lines in C01 | How they sound |
|---|---|---|
| **Inch** (the wisp) | 11, and every later chapter | Small, light, unhurried. Asks, then leaves a long silence. Only raises his voice once: "You MOVED!" |
| **Nell** | 11 | Brisk, dry, overworked. Says the funniest lines flat. |
| **The driver** | 8 | Middle-aged, rural, unbothered. "That's a dog." |
| **The watchman** | 7, all while walking | Gentle, tired, a little out of breath, talking round a mouthful. |
| **Snout** | 4 | A slow gate guard. Long pauses before the obvious. |
| **The girl on the step** | 3 | A child doing an adult's job. Practical. |
| **The cart girl** | 3 | A child's whisper. "Psst. Me first." |
| **Vale** | 2 | Two words each. Gloom. |
| **The brass fist** | 1 | A bandit losing his nerve. |
| **Bramble** | 1 shout | "There IS no stew." |
| *The hooded man* | 11 | Already recorded (`voice/q01` to `q11`). |

About 50 new lines and 2,200 characters in one playthrough; about 3,500 characters with every branch and repeat line.

**Narration** ("You pull up a chair...") is 32 lines and 2,000 characters. My advice is to leave it as text. Read aloud it turns scenes into an audiobook, it talks over Inch, and its silence is what makes the two black cards work. If you want a narrator, it is one more voice and about the same cost again.

## How it plays

- The clip starts with the line. The text types at the speed of the voice. Pressing on cuts the clip with a short fade. Nothing waits for a clip to end.
- Lines said in passing (the watchman on his round, the driver on the road) play quieter and never stop the game. This is where voices add most, because the player does not have to stop and read.
- Subtitles stay on always. Options get a voice volume and an off switch.
- Choices are never read out. Only the answer is.
- Inch gets his own treatment: a faint bell under the voice, so he sounds like a light and not like a person in the room.

## How it is built

- One small file per line, `voice/c01/<who>_<nn>.mp3`, mono. About 4 to 5 minutes of speech for the chapter, roughly 2.5 MB. Loaded with the place it belongs to, as sprites are, so the start of the game is no slower.
- Lines are matched by their text. If a line is rewritten, it falls silent until it is recorded again, and the build lists every line with no clip.
- The prologue's player (`voxPlay`) already does the fading and the timing. It is widened to serve dialog and passing lines.

## What it costs

ElevenLabs credits, one per character. The account has 56,300 left this month (resets 8 January 2027) and 28 free voice slots.

| | Characters | With 2 to 3 takes each |
|---|---|---|
| Ten voices designed | | about 2,000 |
| C01, every branch | 3,500 | about 9,000 |
| Narration, if wanted | 2,000 | about 5,000 |

So Chapter 1 fits in what is left this month, with or without a narrator.

## Order of work

1. **A sample first:** Inch and Nell only, 22 lines, about 2,500 credits. You hear the two voices that matter most before anything else is spent.
2. The player and the options, built against that sample.
3. The rest of the chapter.
4. Each later chapter gets its voices at its chapter check.

## For you to decide

1. Narration: text only (my advice), or voiced.
2. Goblins (Snout, Nell, Bramble, the watchman): ordinary voices played small and quick (my advice), or a put-on goblin voice.
3. Whether the hero makes sounds in a fight (a breath, an effort) though he never speaks a line.
