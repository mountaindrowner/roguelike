# How similar games handle their soundtracks

Research for the Curse of the Turn soundtrack, December 2026.

The question: how do games like ours decide which music plays, how many layers they have, when they switch, and how they switch. Sources are at the end. Where a claim comes from fan analysis, not the developer, it says so.

## Game by game

| Game | What music it has | When it switches | How it switches |
|---|---|---|---|
| **Fire Emblem (Awakening, Fates)** | Every map piece comes in pairs: a calm map version and an "Ablaze" battle version of the same tune. | When the screen cuts to a fight between two units, and back. | Same melody and rhythm, different instruments, so it crossfades without breaking the tune. |
| **Fire Emblem: Three Houses** | One adaptive track per map, with "Rain" (calm) and "Thunder" (intense) versions of a piece. Boss music stays on outside fights. | By how the battle is going (fans' description; the exact trigger isn't documented). | Layered versions of one piece. |
| **Hades** | One piece per region, played in sections: a build-up intro, an acoustic version for ordinary rooms, a full rock version for mini-boss and boss rooms. Split into stems (drums, bass, the rest). | Drums come in when a fight starts and drop out when the room is cleared, which leaves stretches of near silence. After a few rooms it moves to another piece from the region's playlist. | Stems faded in and out in real time (FMOD). The composer says the aim was to keep the music fresh over hundreds of hours. |
| **Into the Breach** | Three fight tracks per island, plus one for the final mission. | Music only starts once you have placed your mechs. The composer argued that constant music tires the player and weakens its impact. | Cut in at the start of the mission. |
| **Darkest Dungeon** | Paired explore and combat tracks per region ("Explore the Ruins", "Combat in the Ruins"), and separate boss music. | Into and out of a fight. | Not documented. |
| **Unicorn Overlord** | Six pieces per kingdom: main theme, day and night overworld, stage theme, battle theme, and a named final battle. | By kingdom, by time of day, by stage. | Not documented. |
| **Sea of Stars** | About 200 tracks, many of them day and night versions of each place. Only two ordinary battle themes (one for day, one for night), plus boss themes. | Time of day, location, fights. | Not documented. |
| **Xenoblade Chronicles** | A day and a night version of every area theme, the night one usually a quieter remix. | At dusk and dawn. | Both versions play at the same time with matching bars, chords and tempo, and the game crossfades between them (composer's note; the game isn't named). In Xenoblade X a 2025 update made the area theme **pause during a fight and pick up where it left off**, instead of restarting. |
| **Octopath Traveler** | Each hero has an intro phrase that runs straight into the boss theme. There is a victory fanfare. | Story scene into boss fight. | Written transitions: the intro runs into the boss piece, with a key change where needed. |
| **Divinity: Original Sin 2** | Character themes with several instrument versions. You choose your lead instrument at character creation. | Fight music shifts heroic or grim depending on how the fight goes (press description). | Layered arrangements. |
| **XCOM 2** | During fights, two pieces of music play at once (the composer). | By what happens in the fight. | Layers. |
| **Breath of the Wild** | Hardly any field music, mostly sound and scattered piano phrases. Battle music when enemies close in. | Into a fight, and back to quiet. | Cue to cue. Silence is part of the design. |

## What they have in common

**How many layers.** Most games have 3 to 5 musical states, not one per room:
1. **The place:** where you are, often with a day and a night version.
2. **Tension:** an enemy has noticed you, or you're in a dangerous place. Often the place track with more instruments, not a new piece.
3. **Battle:** often an arrangement of the place's own tune (Fire Emblem, Hades), or one shared battle theme (Sea of Stars has only two).
4. **Boss:** almost always its own piece, sometimes with an intro that leads into it.
5. **Stingers:** short cues for events: battle start, victory fanfare, level up, a room cleared.

On top of that, a few **set pieces**: title, prologue, the final battle, story moments.

**When they switch.**
- On a clear change of state: entering a place, a fight starting or ending, a boss appearing, time of day changing.
- **Not on every little thing.** Good systems delay leaving a fight. They wait a moment, or a couple of bars, after the last enemy before going back to calm, so a rat that ducks out of sight doesn't flip the music back and forth.
- **Not all the time.** Into the Breach starts music only when the mission does. Breath of the Wild leaves most of the world silent. Hades lets the music thin out between fights. Constant music wears out, especially with only a few tracks.

**How they switch.** From smoothest to plainest:
1. **Stems:** the same piece, with instruments faded in and out (Hades drums, XCOM). The smoothest, but it needs the music recorded as separate synced parts.
2. **Parallel versions:** two arrangements with the same bars, chords and tempo, crossfaded at any moment (Fire Emblem map and battle, Xenoblade day and night). Also needs music written to match.
3. **Musical crossfade:** wait for the end of a bar or phrase, then crossfade, or play a short transition piece (Wwise and FMOD both work this way). Avoids cutting a phrase in half.
4. **Stinger plus cut:** a short hit (the battle swirl, a drum hit, a fanfare) hides the cut from one piece to another. The classic JRPG way.
5. **Plain crossfade** over a second or two. Works fine between places.

**Resume or restart.** Older RPGs restart the area music after every fight, so players never hear a track past its opening. Newer games pause it and resume where it stopped (the Xenoblade X update; a common RPG Maker workaround).

## Where we are now

- **Pieces:** title, prologue, Knot, battle and boss are recorded. Field, town, Capwood, keep and night fall back to the harpsichord.
- **States:** place, night, Knot, battle, boss. That's the usual set, without a tension layer or stingers.
- **Switching:** a plain crossfade, about 1.5 s between places and 0.3–0.6 s into a fight. VICTORY plays a synth chime.
- **After a fight the place track restarts from 0.** That's the old JRPG habit that newer games have moved away from.
- **Leaving a fight:** combat ends once no awake foe is within 16 tiles, so the music doesn't flip-flop. But the battle music cuts away the moment the last rat dies.
- **The music never stops:** every track loops straight back with a crossfade.
- **Stems or matching arrangements aren't possible here.** ElevenLabs gives us finished mixes with no stems, and two takes won't share bars and chords. So the smooth Fire Emblem and Hades methods are out. Stingers, musical crossfades and resuming are all open.

## What I'd do for us

In order of value for the cost:

1. **Resume the place music after a fight** instead of restarting it. Code only.
2. **Stingers to mark the switches**, a short ElevenLabs cue each, about 30–60 credits:
   - A **battle-start hit** (a drum hit and a clock chime) under the BATTLE banner. The battle music comes in on it.
   - A **victory fanfare** of 2–4 s on VICTORY. Then the place music fades back in where it left off.
3. **Hang on after the last kill:** about 1.5 s of battle music, then the fanfare. The fight lands instead of cutting off.
4. **Small fights don't switch the music.** One or two weak rats keep the place track (maybe a bit louder), and the battle music is saved for real fights: three or more foes, an elite, a nest. Fire Emblem and Into the Breach both save their intense music for what matters. This also stops the music changing every few seconds.
5. **Room to breathe:** in towns and on the field, after a track ends, wait 20–60 s of ambience (birds, wind, the smith) before it starts again. Breath of the Wild and Into the Breach both do this, and it makes five tracks go much further.
6. **Night:** keep one shared night track for now. Most games make day and night versions of every place (Xenoblade, Sea of Stars, Unicorn Overlord), which would double the overworld cost. Worth it later, maybe for the town first.
7. **Boss intros:** the Rat King's track already opens with 15 s of bells. Starting it right when he's revealed, Octopath-style, would make the reveal land.

**Chapter One would then have:** title, prologue, field, town, Capwood, keep, night, Knot, battle and boss, plus 2–3 stingers (battle start, victory, Knot untied).
- **Already made:** 5 pieces (title, prologue, Knot, battle, boss), plus the field take waiting for your OK.
- **Still to make:** 4 pieces (town, Capwood, keep, night) and the stingers.

## Sources

- [Kotaku: Fire Emblem Awakening's musical milieu](https://kotaku.com/fire-emblem-awakenings-amazing-musical-milieu-5983555)
- [SSBWiki: Fire Emblem music in Smash, Conquest and Conquest (Ablaze)](https://www.ssbwiki.com/List_of_SSBU_Music_(Fire_Emblem_series))
- [GameSkinny: Fire Emblem music in an ever-changing series](https://www.gameskinny.com/opinion/fire-emblem-music-and-its-place-in-an-ever-changing-series/)
- [FE Universe: Map music preferences](https://feuniverse.us/t/map-music-preferences/24966)
- [Fire Emblem Wiki: Three Houses music library](https://www.fireemblemwiki.org/wiki/Music_Library_of_Fire_Emblem:_Three_Houses)
- [The Sound of Hades: Darren Korb interview](https://gameplay.co/hades-game-music-sound-design-darren-korb-supergiant-games/)
- [Hades audio design (fan analysis)](https://teemo.dev/game-design/hades/systems/audio-design/)
- [Hades Wiki: Soundtrack](https://hades.fandom.com/wiki/Soundtrack)
- [Hades II modding wiki: dynamic music](https://sgg-modding.github.io/Hades2ModWiki/docs/creating-mods/audio/adding-dynamic-music)
- [PC Gamer: How I made Into the Breach's soundtrack](https://www.pcgamer.com/how-i-made-into-the-breachs-soundtrack/)
- [Wikipedia: Into the Breach](https://en.wikipedia.org/wiki/Into_the_Breach)
- [Into the Breach soundtrack review](https://www.celjaded.com/review-into-the-breach-soundtrack/)
- [Darkest Dungeon: composer interview](https://www.darkestdungeon.com/news/new-interview-with-darkest-dungeon-composer-stuart-chatwood)
- [Darkest Dungeon soundtrack (track names)](https://store.steampowered.com/app/345800)
- [RPGFan: Unicorn Overlord soundtrack](https://www.rpgfan.com/music-review/unicorn-overlord-original-soundtrack/)
- [Game Informer: Sea of Stars soundtrack](https://www.gameinformer.com/exclusive/2023/03/24/diving-deep-into-sea-of-stars-nostalgic-soundtrack)
- [Sea of Stars soundtrack overview](https://a2zsoundtrack.com/next-sea-of-stars-soundtrack-2023)
- [Xeno Series Wiki: Music of Xenoblade Chronicles X](https://www.xenoserieswiki.org/wiki/Music_of_Xenoblade_Chronicles_X)
- [Xeno Series Wiki: Music of Xenoblade Chronicles](https://www.xenoserieswiki.org/wiki/Music_of_Xenoblade_Chronicles)
- [Xeno Series Wiki: Music of Xenoblade Chronicles 2](https://www.xenoserieswiki.org/wiki/Music_of_Xenoblade_Chronicles_2)
- [Composer's note on day/night versions (Yasunori Nishiki)](https://note.com/yasunori_nishiki/n/n7ee05a97a922)
- [Kotaku: the Octopath Traveler musical cue](https://kotaku.com/the-octopath-traveler-musical-cue-i-cant-stop-thinking-1827924426)
- [Octopath Traveler II music notes (Bilibili)](https://www.bilibili.com/opus/820377240745279492)
- [Xbox Wire: Divinity Original Sin 2 Definitive Edition](https://news.xbox.com/en-us/2018/07/20/how-divinity-original-sin-2-definitive-edition-is-better-than-divinity-original-sin/)
- [GameMusic.net: Divinity Original Sin 2](https://gamemusic.net/?p=10967)
- [WSHU: Borislav Slavov's customizable music](https://www.wshu.org/culture/2018-05-10/borislav-slavovs-uniquely-customizable-music-for-divinity-original-sin-2)
- [SKNR: Tim Wynn on XCOM 2: War of the Chosen](https://www.sknr.net/2017/09/25/talking-music-xcom-2-war-chosen-composer-tim-wyann)
- [Nintendo Everything: Breath of the Wild composers](https://nintendoeverything.com/breath-of-the-wild-composers-on-changing-up-zeldas-music-formula-and-more)
- [The Crimson: Breath of the Wild turns five](https://thecrimson.com/article/2022/9/22/legend-of-zelda-breath-of-the-wild-turns-five-sequel)
- [Zelda Dungeon: Breath of the Wild's piano and environmental sound](https://www.zeldadungeon.net/breath-of-the-wilds-soundtrack-makes-heavy-use-of-piano-and-environmental-s/)
- [Winifred Phillips: Pure vertical layering (GDC 2021)](https://www.gamedeveloper.com/game-platforms/pure-vertical-layering-for-game-music-composers-from-spyder-to-sackboy-gdc-2021-)
- [Winifred Phillips: Horizontal resequencing and dynamic transitions (GDC 2021)](https://www.gamedeveloper.com/audio/horizontal-resequencing-and-dynamic-transitions-for-game-music-composers-from-spyder-to-sackboy-gdc-2021-)
- [Audiokinetic: Using interactive music to score gameplay](https://audiokinetic.com/en/blog/how-to-use-interactive-music-to-score-gameplay)
- [Audiokinetic: Syncing music and gameplay in BPM](https://audiokinetic.com/en/blog/syncing-music-and-gameplay-in-bpm)
- [GameDev.net: Wwise horizontal music transitions](https://gamedev.net/tutorials/audio/music-and-sound-fx/wwise-horizontal-music-transitions-unlock-audio-r5301)
- [Kinda Technical: Adaptive music systems](https://kindatechnical.com/game-development/music-systems-adaptive-interactive-and-dynamic-soundtracks)
- [RPG Maker forum: restoring music after battle](https://rpgmaker.net/forums/topics/20845)
