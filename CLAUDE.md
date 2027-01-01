# The Curse of the Turn

The game is in `curse-of-the-turn/`. Before any work on story, dialogue, characters, quests, places or cutscenes, read:

1. `curse-of-the-turn/STORY.md`: the master story, all of it. Do not edit it. It overrides every other document and the game's current text.
2. `curse-of-the-turn/STORY_GUIDE.md`: the truth in order, the rules, who was renamed, what each chapter needs, what the game must remember, the gaps, and the build order.
3. `curse-of-the-turn/DECISIONS.md`: what has been decided, and how things are built. Add to it with each major decision.

For anything about fights, levels, gear, money or walking, read `curse-of-the-turn/TURN_PLAN.md` first.

Then, as needed: `WORLD.md` (geography), `SYSTEMS.md` (game systems), `PIXELLAB.md` (sprites), `VOICES.md` (voices), `SCRIPT.md` (every line: what the game says, what the story gives, who says it, what is still to write). `archive/` holds superseded story drafts.

- Build with `python3 build.py` from `curse-of-the-turn/`. Do not edit `goblin-town/`; the build reads from it.
- Trees and plants stay 2D. Man-made things are 3D models.
- Do not change the user's maps without asking.
- Keep on-screen text short.
- The world goes on without you: people finish what they are doing and leave by themselves, clocks keep running in places he is not in, and nobody waits for him to arrive. See DECISIONS.md.
- At the end of each story chapter, run the chapter check (`curse-of-the-turn/CHAPTER_CHECK.md`) before starting the next.
