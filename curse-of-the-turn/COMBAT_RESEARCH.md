# What our combat is missing

Research, December 2026. The user: "I feel like combat is still missing some sort of addictive property. Investigate the genre and find what we're missing." **Nothing here is built or decided yet.**

## The answer

**A good turn ends the same way as a poor one: you do one thing, then you wait.** The games people can't put down let a clever turn keep going. Ours has the feel of a hit (blood, slow motion, camera kicks) but not the feel of a *roll*.

## What our fights do now (measured)

A recorder on the balance bot, one part-run or full run per job through the mill cellar on the harder setting: 945 actions, 50 fights, 383 kills.

| | |
|---|---|
| A fight | 5 enemies, 13 actions (middle value) |
| Actions that did no damage | 36% |
| Actions that hit two or more enemies | 7% |
| Actions that killed two or more | 1% |
| Actions that slammed or crashed an enemy | 0.2% |
| Kills that gave the hero anything on the spot, beyond XP, gold and the odd heart | none, by rule |

The bot fights plainly: it does not plan shoves or line enemies up, so a person will do better on the clever rows. It shows what the game gives for ordinary play. Small sample; treat the figures as rough.

From the code:
- **There is already a combo, and nobody can see it.** Kills close together count up, but the count is never drawn. It raises XP (up to double) and the pitch of a beep. One talent uses it.
- **No job of the four has a free action**, and nothing you do shortens the wait.
- **Boons are mostly plain numbers** (+2 attack, +12% crit), so two boons rarely make a third thing. `SYSTEMS.md` asked for the opposite: "Boons should change rules, not add five percent."
- **Most fights pay no choice.** A boon comes after the first fight and at each floor below it. The bot's one full clear had 13 fights.

## What the genre does

| Game | The hook | Source |
|---|---|---|
| Gears Tactics | Finishing a downed enemy gives the rest of the squad an extra action. The designer called it "a big breakthrough". A designer's blog says every kill opens more actions | PC Gamer, Radiator blog |
| Shogun Showdown | Several kills in one turn is a named thing, with its own effects and upgrades | PC Gamer, Boiling Steam |
| Persona 5 | Hit a weakness, act again. Knock everyone down, the whole party attacks | Mechanical analysis PDF, Megaten Wiki |
| Octopath Traveler | Save points up, break the enemy's guard, spend it all at once. Critics: long bosses can become a chore | Destructoid, TechRadar |
| DOOM (2016) | What you need to survive comes out of enemies, so you go forward | GDC Vault, Bethesda |
| Balatro | The total is hidden until you play the hand, for suspense | GMTK |
| Hades | Some boons only appear when you hold two others, and join them | Fan guides |
| Slay the Spire | A choice of three after a fight; rare odds rise the longer you go without | Fan wiki |
| Into the Breach, Tactical Breach Wizards | You see what is coming, and shoving is the best weapon | Game Developer, PC Gamer |

We already have the last row. We have none of the first four.

**How far to trust this:** the articles could not be opened from here, only the extracts a search returned. The mechanics are well attested. "Why it is addictive" is mostly critics and my own reading, not studies.

## What to build, in order

### 1. Steal the turn (built 29 Dec 2026, `src/46_wits.js`)
Kill an enemy that is **winding up, stunned, slammed or off balance** and you take its turn: act again at once. The clock hand jumps back, and a count climbs on screen.
- It is the game's own idea. He is cursed out of taking turns; he takes theirs.
- Only a *set-up* kill counts. Plain kills are common (39% of the bot's actions), so rewarding every one would be too much.
- **The same move can't steal twice in one chain.** That asks for shove, then stab, then arrow, and stops one attack doing everything.
- It gives time, never health, so fights stay dangerous.
- Red tiles become targets as well as threats.

### 2. Strike twelve
Each different clever thing (steal, slam, weakness, making an attack miss) moves a hand on a clock face. At twelve, the next ability is its huge version: Whirlwind clears the room, Piercing Arrow crosses the map. He chooses when to spend it.

### 3. Boons that join up
Replace the plain-number boons with rule-changers that feed 1 and 2, and add a few that only appear when you hold two others. "Slams throw sparks." "A stolen turn leaves a copy of you behind." "Weakness hits spread to whoever stands next to them."

### 4. Every fight pays, and a chain pays more
The haul is counted out at the end, one ring at a time, and a long chain adds a better chest. Some small choice after every fight.

### Not recommended
- **Timed button presses** (Expedition 33). Well liked, but it works against reading the board, and against playing on a phone.
- **More screen shake or blood.** That part is done. More would tire people.
- **Pure luck, streak timers or daily rewards.** The pull should come from playing well.

## How we will know it worked
Run the same recorder again. Aim for a chain of two or more in most fights, five or more about once a run, and clears no easier than now (raise enemy numbers if they are). Then the real test: the user plays it.

## Sources
- https://www.pcgamer.com/au/gears-tactics-is-a-shockingly-good-strategy-game
- https://www.blog.radiator.debacle.us/2020/05/tactics-games-in-2020-game-design-notes.html
- https://www.pcgamer.com/games/roguelike/shogun-showdown-review/
- https://boilingsteam.com/shogun-showdown-review/
- https://maimichael.github.io/files/Persona 5 Turn Based Combat System - Mechanical Analysis.pdf
- https://megatenwiki.com/wiki/All-Out_Attack
- https://www.destructoid.com/break-and-boost-system-guide-octopath-traveler-2/
- https://techradar.com/reviews/octopath-traveller-2-review-less-than-the-sum-of-its-parts
- https://gdcvault.com/play/1024940/Embracing-Push-Forward-Combat-in
- https://bethesda.net/en-AU/news/the-guts-and-gore-of-doom-glory-kills
- https://gmtk.substack.com/p/balatros-cursed-design-problem
- https://saschb2b.github.io/game-mechanics/games/hades/boons-and-gods
- https://slay-the-spire.fandom.com/wiki/Card_Rewards
- https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-
- https://www.pcgamer.com/au/tactical-breach-wizards-interview
- https://store.epicgames.com/news/clair-obscur-expedition-33-turn-based-combat-pays-homage-jrpgs
