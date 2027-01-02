# The script of what is built: everything said

> Written by `python3 tools/script.py`. Do not edit by hand: change the game or `script/people.json`, then run it again.

Every line the game can say, in the order it is played. Read from the code by `tools/lines.js`.

- **Name**: a spoken line. *Italics alone*: narration. ▸ *He says*: a choice on screen; the courier has no voice.
- *or*: another wording of the same line; the game picks one, by what has happened or by chance.
- `{name}` and the like are filled in by the game. The grey line gives the file and line in `src/`.


## Prologue

### The Last Turn: the white tower (C01.1)

*11 spoken, 9 narration. To voice: 9 lines, 314 characters.*

`97b_lastturn.js:57 ltScript`

- **??? (the man in the hood)**: You have mistaken motion for progress.
  - or: Every kingdom you crossed. Every life you spared. Every power you acquired.
  - or: And still, you arrive here.
  - or: Tell me...
  - or: What is freedom, when every road is permitted to end in the same place?
  - or: I have heard the prayers of dying gods. I have watched eternity consume itself.
  - or: Time is not your birthright. It is my permission.
  - or: And I have permitted you enough.
- *A cut across the old scar on your palm. A taste of hot pennies.*

`97b_lastturn.js:68 ltSovWaits`

- *??? waits.*

`97b_lastturn.js:73 ltAct`

- *The hero's turn comes sooner.*
- *The party's strength surges.*
- *You duck before her staff comes down again.*

`97b_lastturn.js:92 ltRevoke`

- *Your turn has been revoked.*
- *There will be no next turn.*
- **??? (the man in the hood)**: Now...
- **??? (the man in the hood)**: Your turn is over.
- **??? (the man in the hood)**: Let the whole world wait its turn.

`97b_lastturn.js:116 ltEnding`

- *Stone, scattered to the far corners of the world.*
- *Time passed. How much, no one can say.*

## C01

### The Hollow: he wakes (C01.2)

*9 spoken, 2 narration, 1 things he can say. To voice: 10 lines, 370 characters.*

`90zo_hollow.js:281 hlwAsk`

- **Inch**: There. Very handsome.
- **Inch**: I can go, if you like.
- **Inch**: Or I could stay.
- ▸ *He says:* Move a finger

`90zo_hollow.js:297 hlwEnd`

- *Stone. Then a crack of light. Then breath.*
- **Inch**: You MOVED!
- **Inch**: You've been in there all this TIME? I put a crown on you!
- **Inch**: You're the first I've ever seen come BACK.
- ▸ *He says:* Where are the others?
- **Inch**: Who?
- *There were three. It was too bright to see. You reach for your own name, and that has gone too.*
- **Inch**: I'm Inch. I ask people things, and wait. Nobody ever ANSWERS!
### One more passenger: the cart (C01.2 and the ride of C01.3)

*41 spoken, 13 narration, 3 things he can say. To voice: 39 lines, 2141 characters.*

`75b_cart.js:28`

- **The driver**: Walk with us. We only roll when you do.
  - or: You can put a hand on the rail. She won't mind.
- **The driver**: He rides up front with me. Under me, mostly.
- **The driver**: They left the silver. They took the vegetables, and a box of brass tags. You tell me.
- **The girl on the cart**: We're nearly there. We've been nearly there for a week.
- **The girl on the cart**: He was looking at you. So I went round.
- **A passenger**: I was hiding. I'm very good at it.
- **A passenger**: Somebody has trodden on an onion. I'm not saying it was me.
- *The pony has been eating the whole time.*
- *He would like you to know he was here the entire time.*
- **Vale**: I was hired to guard it. It has been guarded.

`75b_cart.js:75 cartTick`

- **Inch** *(in passing)*: Mostly it all just goes. It's when somebody means you harm that it takes turns.
  - or: You step, and it all steps. You stop, and it stops. Except the rain.

`75b_cart.js:100 cartTurn`

- *You watch your own boot plant itself in the mud. That step was his.*
- *On the cart behind him, a girl is leaning out with the butt of a whip.*
- **The girl on the cart**: Psst. Me first.

`75b_cart.js:107 cartYield`

- *She hooks the clasp from behind. The brass fist opens.*
- **The bandit with the brass fist**: My HAND! Leave it! Leave it, GO!

`75b_cart.js:121 cartGlass`

- **Inch**: Turn-Stone. A chip of the old sundial.
- *The last thing you did is moving in the glass.*
- **Inch**: Tip it back, and you can take that one thing back. Then it goes dark until you sleep.

`75b_cart.js:123 cartUndone`

- *You look for the hand you lost in the light. The glass shows you your boot.*
- *You count the people by the cart. Then you count them again.*
- ▸ *He says:* We're missing one.
- **The driver**: That's a dog.
- ▸ *He says:* Did he get on with you?
- **The driver**: Yes.
- ▸ *He says:* Then we're missing one.

`75b_cart.js:127 cartDog`

- *He is asleep under the driver's seat. He has missed the whole thing.*
- **The girl on the cart**: There you are.

`75b_cart.js:129 cartHand`

- *The girl puts the end of the whip into your shaking hand. She keeps hold of hers.*
- ▸ *He says:* Hold on a while
- ▸ *He says:* Let go
- *You can let go whenever you like. Nobody says anything about it.*
- ▸ *He says:* Let go
- **The driver**: There's a trunk here nobody came back for. Take what fits. Can't have you walking into town like that.
- **The driver**: So. Where do you want dropping?
- *You start to give an address. You can feel the shape of the first word.*
- ▸ *He says:* Wherever you're taking the others.

`75b_cart.js:150 cartOff`

- *When they set the cart back on its wheels, a guard falls out.*
- **The driver**: What were you doing in there with the luggage?
- **Vale**: Protecting it.
- **The driver**: From what?
- *The guard looks into the ditch.*
- **Vale**: Damp.

`75b_cart.js:160`

- *Your hand keeps going to your hip, where a leather case ought to be.*
- **The narrator**: There is a damp receipt in your coat. An order for four breakfasts.
- *One of them will want the heel of the loaf. You are quite certain of it.*
- **The narrator**: On the back you draw three empty squares, one for each person in the light. Over them you write HOME. You underline it twice.
- *You fold it into your glove.*
- **The driver** *(in passing)*: That shouting is Dunnet, at the mill. He says it's rats. It's always rats.
- **The girl on the cart** *(in passing)*: They left the silver. They took the onions and a box of brass tags.
- *Something is stuck in the wheel: a stray brass tag, with a pear on it.*
- **Inch**: The little holes say which house has the watch.

`75b_cart.js:166 cartRoll`

- **The driver** *(in passing)*: No hurry. We'll wait.

`75b_cart.js:171 cartArrive`

- **The driver**: Tumbledown. Mind the king.

`75b_cart.js:174 cartBump`

- **The driver** *(in passing)*: After you.
### First steps: what he is told to do, the gear, the first Knot

*13 spoken, 2 narration, 2 things he can say. To voice: 15 lines, 1142 characters.*

`75_tutor.js:28 tutCrack`

- *Under the hatch, the cellar floor is split open. The air above the crack does not move at all.*
- **Inch**: That is a Knot. The stopped Hour, pulled tight in one place.
- **Inch**: Things grow fast and strange in there. So will you: every fight you win, it offers you a boon.
- **Inch**: Boons fade when you climb out. Beat its Keeper, and one piece stays with you for good.
- **Inch**: And if you fall, the Hour just lets you go. You wake up here. Nothing lost but time.
- ▸ *He says:* Go in
- ▸ *He says:* Not yet

`75_tutor.js:35 enter`

- **Inch**: Pulled tight. Feel it? Find the way down. Whatever is breathing at the bottom keeps this place.

`75_tutor.js:36 fight`

- **Inch** *(a note on screen)*: You act, then they act. Walk into an enemy to hit it. 1, 2, 3 are your abilities.

`75_tutor.js:37 nest`

- **Inch** *(a note on screen)*: That nest breeds a rat every few turns. Break it first.

`75_tutor.js:38 land`

- **Inch** *(a note on screen)*: A landing. Go deeper for more boons, or walk out and keep what you have.

`75_tutor.js:42 tutAfterWind`

- **Inch**: The Hour let you go, and you kept what you learned. It has rearranged itself in there. Go again when you are ready.
- *Overhead, the great wheel beats. The next beat comes a little sooner.*
- **Inch**: You untied it! Feel that? Out here, the hour just moved. A little.
- **Inch**: There are more. They pull tighter every day they are left.

`75_tutor.js:54 firstVisit`

- **Inch**: Warm. Tidy. And somebody who is still moving.

`75_tutor.js:62 I.firstVisit`

- **Inch** *(a note on screen)*: Marigold can train you here: jobs and loadout. Press K to see yours.
### The Watch (C01.3)

*31 spoken, 7 narration, 6 things he can say. To voice: 31 lines, 1315 characters.*

`90n_watch.js:36`

- **The watchman** *(in passing)*: You're new. Are you my relief?
- **The watchman** *(in passing)*: She burns the one side. I like that side.
- **The watchman** *(in passing)*: Nineteen, after this. I only signed for the one.
- **The watchman** *(in passing)*: There used to be two of us on this stretch.
- **The watchman** *(in passing)*: I can see my house from everywhere on this hill.

`90n_watch.js:43 talk`

- **The watchman**: That was good bread.
  - or: She's getting tall. I see her every time round.
  - or: Evening. I would stop.
  - or: Eighteen times round. Mind the lantern, it pulls.
- **The girl on the step**: He's asleep. Don't knock.
- **The girl on the step**: He ate all of it? Even the burnt side?
  - or: These are my boots. They nearly fit.
- **The girl on the step**: He's going round. Keep the plate level.
- *She is oiling a very small pair of boots. She measures you with a look.*
- **The girl on the step**: That's my dad, with the lantern. Can you walk at his speed?
- ▸ *He says:* I could take over from him.
- ▸ *He says:* I think so.
- ▸ *He says:* Not now
- **The girl on the step**: It won't let go of him. Not instead. Next to.
- *She hands you a plate of fried bread.*
- **The girl on the step**: He can't stop to eat. So you carry it.

`90n_watch.js:55 n.talk`

- ▸ *He says:* I found this glove.
- ▸ *He says:* I found this tag.
- *Snout looks at the brass tag for a very long time.*
- **Snout**: Was it attached to a man?
- ▸ *He says:* No.
- **Snout**: Good. That's the house with the pear over the door. East, past Bramble's. He's halfway round the watch. For the eighteenth time.
- **Snout**: Brown stripes. That's toll guard. Snag's lot, down the Petal Road. What does a toll want with a lantern?

`90n_watch.js:94 wkWalk`

- **The watchman** *(in passing)*: I'll go slow.
- *He lifts a hand to knock.*
- *The lantern pulls him gently on.*
- **The watchman** *(in passing)*: Mind the lantern.

`90n_watch.js:117 wkAt`

- **The watchman** *(in passing)*: Evening, Dimble.

`90n_watch.js:121 wkDone`

- *Nell takes the empty plate out of your hand.*
- **Nell**: You did the whole thing.
- **The watchman**: He kept up.
- *The lantern pulls him on.*
- **Nell**: Come up the hill.
- **Nell**: So that's where you were. He ate?
- *Two fine buildings on a green hill. The clock tower leans left. The hall leans right.*
- **Nell**: The king was advised not to mend either one on its own.

`90n_watch.js:144 wkAfter`

- **Inch** *(in passing)*: He has left something behind.

`90n_watch.js:145 wkCaught`

- *You get him by the hand. He leaves without it.*
- *It is a glove, striped with brown. A good deal of lantern falls out of his coat.*

## C02

### Tobin's pump (C02.1)

*30 spoken, 3 narration, 7 things he can say. To voice: 24 lines, 1238 characters.*

`90q_tobin.js:89 talk`

- **Tobin**: Mind the grate. The water came out of the wrong end last time. I'd like to see it happen again.
- ▸ *He says:* What do I do?
- ▸ *He says:* Goodbye
- **Tobin**: Pull the handle. Four clicks. Tell me which one's wet.
- **Tobin**: Four clicks to a pull. Water comes on one of them.
  - or: That loose tooth on the delivery wheel. It makes the water late.
  - or: There are four gaps on the return wheel. One of them wants that tooth.
  - or: Blue flag's the water. Copper flag's the tooth. I'd like them to meet.
- **The apprentice**: I'm ready for it wherever it comes.
  - or: It came up last time. So I'm holding it upside down.
- **A cook**: You sent us the first bucket. These are for you.

`90q_tobin.js:97 n.talk`

- **The girl on the step**: There was water, so I washed Dad's lantern. Look what was under the soot.
- *A mark, stamped in the brass: a fist over a gate.*

`90q_tobin.js:128 tbBark`

- **Tobin** *(in passing)*: Wrong end!
  - or: Too soon. It came back down.
- **The apprentice** *(in passing)*: Boot!
  - or: It's coming out of your good boot!
- **The apprentice** *(in passing)*: It's in the trough!

`90q_tobin.js:130 tbAfter`

- **Tobin**: Click {TBS.w}. Did you count?
- **Tobin**: There's a loose tooth on the delivery wheel. It makes the water late. The return wheel could use one.
- **Tobin**: Those cost more than the pump.
- **Tobin**: Look at the blue flag. It isn't late any more.
- **Tobin** *(in passing)*: Water on click {TBS.w}. Put the tooth there.

`90q_tobin.js:134 tbDone`

- *Clean water, right up to the mark. Upstairs, the boot gives back one last cupful.*
- *A hand comes out from under the grate. You pass it a tool.*
- **Tobin**: That's the exact one I wanted.
- *He turns your wrist over and looks at it for a while.*
- **Tobin**: Do you remember me?
- ▸ *He says:* No.
- **Tobin**: Good. I owe somebody an awful lot of money.
- *The first clean bucket is full. Who gets it?*
- ▸ *He says:* The kitchen
- ▸ *He says:* The families on the lower lane
- **The apprentice**: Kitchen! Right way up!
- **The apprentice**: Lower lane! Right way up!
- **Tobin**: I always know what's wrong with a machine. I don't know who taught me. Want company?
- ▸ *He says:* Come along
- ▸ *He says:* Stay with the pump
- **Tobin**: I'll bring something that explodes.
- **Tobin**: I'll be out front. Use the bench whenever you like.
### The missing hand: Tess's clock (C02.1)

*8 spoken, 1 narration, 3 things he can say. To voice: 9 lines, 437 characters.*

`90u_clock.js:52 talk`

- **Tess Ratchet**: Two of them now. Look at him go.
- **Tess Ratchet**: Only the king can say if he signed it. At present he is holding a vegetable.
  - or: That stretch takes two. He waits every time.
  - or: The cupboard. Go on, have a look.

`90u_clock.js:55 n.talk`

- ▸ *He says:* Show me the clock again
- ▸ *He says:* What's wrong with the clock?
- ▸ *He says:* Goodbye
- **Tess Ratchet**: Mind your head on the dial.
  - or: Nothing. Come and look.

`90u_clock.js:58 ckShow`

- *Tess lifts a panel off the side of the clock. Under the dial, a little model of the town is turning.*
- **Tess Ratchet**: He goes all the way round. Then he stops there.
- **Tess Ratchet**: That stretch takes two. He's waiting for the other one.
### Bramble's stew (C02.2)

*50 spoken, 6 narration, 12 things he can say. To voice: 33 lines, 1481 characters.*

`90r_stew.js:61 talk`

- *Bramble takes the empty bowl, looks inside, and passes it back.*
- **Bramble**: There IS no stew.
- ▸ *He says:* What happened?
- ▸ *He says:* Goodbye
- **Bramble**: Our share was on that cart. The toll store has it now. They call it a levy.
- **Bramble**: It backs on to my yard. Go through the kitchen.

`90r_stew.js:63`

- **A customer**: It's empty. I've looked twice.
- **A customer**: I'm holding it for the man in front.
- **A customer**: Is there anything in it yet?

`90r_stew.js:65 talk`

- **Bramble**: One ladle, two lines. Ready?
- ▸ *He says:* Ready
- ▸ *He says:* Not yet
- **Bramble**: Go.
- **Bramble**: On the counter. I've got the onions crying already.
- **Bramble**: I have one pot, and children eat first. Knock on that door.

`90r_stew.js:68`

- **A girl with onions**: We're practising.
  - or: He came out by the door!

`90r_stew.js:69 talk`

- **A girl with onions**: We're practising.
  - or: He came out by the DOOR.
- **A girl with onions**: My brother's in there. He rolls them out to me.
- ▸ *He says:* How did he get in?
- ▸ *He says:* Goodbye
- **A girl with onions**: Under the door. He can't get back. He's eaten.

`90r_stew.js:71`

- **Her brother**: I did forty.
  - or: I did forty before you knocked.
- **A man with a bowl**: It's heavier than I remember.
- **A customer**: I'll hold it for the man behind.
- **A customer**: So that's what's in it.
- **A conscript**: Child high. Look for the rag.
  - or: I'm going home. I think it's that way.
  - or: Do we still stand here?
- **A conscript**: I had two bowls. Nobody stopped me.
  - or: I can lift. Nobody has asked me to.

`90r_stew.js:78 talk`

- *Nothing in there now but a broom.*
- *Something small and purple rolls out under the door.*
- **The sergeant**: Toll store. Shut.
- ▸ *He says:* Who's in there?
- ▸ *He says:* Goodbye
- **The sergeant**: A dozen of us. We guard three sacks. Wages when the captain's back.
- **The sergeant**: Nobody's eaten since he left.
- ▸ *He says:* The sacks go back to the kitchen
- ▸ *He says:* The pot comes over here. Everyone eats
- ▸ *He says:* Let me think
- **The sergeant**: ...Then there'd be nothing to guard.
- **The sergeant**: Everyone? We're the toll.
- ▸ *He says:* Everyone.
- **The sergeant**: I'll get the door.

`90r_stew.js:99 swChoose`

- **The sergeant** *(in passing)*: Three sacks. Nobody ever signed for them.
- *The big conscript takes one handle of the pot. You take the other.*
- **Bramble**: One ladle at a time. The number is how many ladles they can wait.
- **Bramble**: After that they go grey. So look down the line.

`90r_stew.js:107 swFirst`

- *When you turn round, they have made a line.*
- **Conscripts**: Go on, then.

`90r_stew.js:109 swFinish`

- *Two bowls come up over the edge of the counter. There are two children somewhere under them.*
- **Bramble**: Children first.
- **The sergeant**: No sacks, no store. You heard. Go home, the lot of you.
- *The relief cook hangs up her apron and takes down a lantern. The watch has her back.*
- **The girl with onions and her brother**: This one's yours. It's the best one.

`90r_stew.js:124 swLadle`

- **Bramble**: Stop. Everyone gets a turn, or nobody does.
- **Bramble**: Not just the front one. Look who's behind them.
- **Bramble**: The little girl first. Whoever's in front of her, be quick.
- *They hand the bowls back, and the colour returns.*

`90r_stew.js:126 swFed`

- **The sergeant**: That's the first wages we've had.
- **Conscripts**: There's a drain under the keep. Child high. It comes out in the old laundry.
- **Conscripts**: I'll hang a rag out, so you can find it.
- *The relief cook hangs up her apron and takes down a lantern. The watch has her back.*

`90r_stew.js:135 swFrame`

- **Bramble** *(in passing)*: There IS no stew.

`90r_stew.js:149 swNext`

- **The sergeant** *(in passing)*: I'll do the last one.
### Dunnet's mill (C02.2 and the way home in C02.3)

*24 spoken, 2 narration, 8 things he can say. To voice: 26 lines, 1285 characters.*

`90s_mill.js:81 firstVisit`

- **Old Dunnet** *(in passing)*: Next one. No. That one isn't here yet.

`90s_mill.js:96 M.firstVisit`

- **Inch**: Nobody has slept in that bed for a week.

`90s_mill.js:138 talk`

- *His eyelids are propped open with floury fingers. One thumb has gone grey round the nail.*
- **Old Dunnet**: Is that sack up? I've started another.
  - or: Is it up yet? I've started two more.
- ▸ *He says:* What's wrong?
- ▸ *He says:* I'll go down
- ▸ *He says:* Goodbye
- **Old Dunnet**: Rats. They go between the beats of the wheel. You can't hit a thing that's between.
- **Old Dunnet**: I daren't sit down.
- ▸ *He says:* I'll go down
- ▸ *He says:* Goodbye
- **Old Dunnet**: The hatch. Follow the grain. It hasn't landed yet.
- *Dunnet has one eye to a gap in the boards.*
- **Old Dunnet**: There's daylight down there. That's been underground all my life.
- *He sits down and eats three spoonfuls of raw flour before he notices the bowl is wrong.*
- **Old Dunnet**: I'm on watch tonight.
- ▸ *He says:* Somebody else can cover it
- **Old Dunnet**: Can they?
- **Old Dunnet**: Then have this. It was my father's.
- **Old Dunnet**: One sack at a time. It's much quicker.
  - or: Nine hours. NINE.
  - or: I keep looking at that daylight. It doesn't go dark at night.
- *Gone.*
- **Nell**: They're only allowed on it when it's empty. Look at the wall while you're here.
- ▸ *He says:* I will
- ▸ *He says:* Home first
- **Nell**: Suit yourself. It has been there longer than me.

`90s_mill.js:148 n.talk`

- **Nell**: You marked the mill wall? My grandfather cut the old one. The shadow used to fit it.

`90s_mill.js:152 mwMark`

- *You chalk a line where the shadow ends. It is a fingernail from the old one.*
- *You chalk a line where the shadow ends. It is a fingernail from the old one.*
- **Nell**: My grandfather cut that. The shadow used to fit it.
- **Nell**: Come on. These sheets won't hang themselves.

`90s_mill.js:155 mwWalk`

- **Nell**: Home by the mill. The children like to see the basket.
### A shift changes (C02.2)

*17 spoken, 2 narration. To voice: 13 lines, 583 characters.*

`90t_shift.js:55 talk`

- *Fast asleep. She still has hold of the lantern.*

`90t_shift.js:56`

- **A girl with a bucket**: A girl with a bucket
- **A girl with a bucket**: I turned it over. In case.
- **A man with a bucket**: A man with a bucket
- **A man with a bucket**: It was this empty yesterday.
- **A customer**: I haven't got a bucket. I saw a queue.

`90t_shift.js:58 n.talk`

- **Nell**: All three? Hold on.
  - or: That's two. Hold on.
- *She chalks the third mark slowly, so that it will last.*
- **Nell**: I only asked for two.

`90t_shift.js:75 sfShift`

- *A woman comes in off the shrine road. She knocks on the door from the inside.*
- **A tired woman**: Is somebody taking the road?
- **Nell**: Three houses. Sit down.
- **Nell**: Two houses. Sit down.
- **A tired woman**: I left a slate at {w[0]}. So they know.
- **A tired woman**: You want the shrine? West gate, up through the Grove. She'll ask you to hold something. Hold it higher than you think.
- *She is asleep before the lantern touches the floor.*
- **Nell**: Sister Ashlow. If anybody can wake the king. Here, for the road.

`90t_shift.js:86 sfFrame`

- **A girl with a bucket** *(in passing)*: Nothing. Still nothing.
### Rowcross and the washing green (C02.3)

*33 spoken, 6 narration, 13 things he can say. To voice: 37 lines, 1318 characters.*

`90p_rowcross.js:124 firstVisit`

- **Inch**: Two rows of houses, and a clothesline between them. They post letters on it.

`90p_rowcross.js:150 n.talk`

- **Nell**: The new watch beds have no sheets. Rowcross has some, across the river. You carry the basket.
- **Nell**: Steps go down past the workshop, in the far meadow. I'll be by the line.
- ▸ *He says:* Anything to do here first?
- ▸ *He says:* I'll find her.
- ▸ *He says:* Anything to do here?
- ▸ *He says:* Goodbye

`90p_rowcross.js:156 talk`

- **The near keeper**: He was late again. You saw him.
  - or: Works first time, every time. It's him that doesn't.
- **The near keeper**: We won the footrace. Ask anyone on this side.
- ▸ *He says:* Where was the finish?
- ▸ *He says:* Goodbye
- **The near keeper**: In a boat.
- **The far keeper**: I pull when I'm ready.
  - or: I answered, didn't I?
- **The far keeper**: The boat was on our side when they started.
- ▸ *He says:* And at the end?
- ▸ *He says:* Goodbye
- **The far keeper**: Boats move.
- **An old man at Rowcross**: The top peg calls out both sides of the bridge.
- ▸ *He says:* And the bottom one?
- **An old man at Rowcross**: That's my lunch.
- **Nell**: They're arguing about the footrace. The finish was in a boat. The boat changed banks.
- **Nell**: Put this on the line, would you?
- **Nell**: On the line. It goes over by itself.
- **Nell**: You tie the ends. I'll hang.
- ▸ *He says:* Tie them
- ▸ *He says:* Not yet
- *You tie both ends of the line.*
- *She has cut the cake into eight little squares and set them well apart.*
- ▸ *He says:* What's the table for?
- **Nell**: Painting seas.
- **Nell**: I made scenery. Before he went Still.
- **Nell**: Mind the wet ones.
  - or: Trees are easy. It's the gaps.

`90p_rowcross.js:185 f`

- **The near keeper** *(in passing)*: Is it up?
- **The far keeper** *(in passing)*: Is it up?

`90p_rowcross.js:188`

- ▸ *He says:* Goat?

`90p_rowcross.js:188 f`

- **Nell**: King. He wanted a moon as well.

`90p_rowcross.js:198`

- **The near keeper** *(in passing)*: Sheets. Nine.
- *Nine sheets. "Why don't they pull together?"*
- **Nell**: Because he's still angry about the boat.

`90p_rowcross.js:205 rwKnots`

- *You tie them so well that Nell has to fetch a knife.*
- *She pays you with the corner of a broken ginger cake.*
- *"What did you do, before the king went Still?"*
- **Nell**: I made scenery. Come and see.

`90p_rowcross.js:206 rwDoor`

- *The price of a room, in a town called Wickstrand.*
- *Nell turns that one to the wall.*

`90p_rowcross.js:219 rwFrame`

- **The near keeper**: We won.
- **The far keeper**: You did not.
- **The near keeper**: It was our boat!
- **The far keeper**: It was on OUR side.

## C03

### The shrine road (C03.1)

*13 spoken, 9 things he can say. To voice: 13 lines, 585 characters.*

`90v_shrine.js:44 srHedgeEnd`

- **Inch** *(a note on screen)*: Wolves wake as a pack.

`90v_shrine.js:79 talk`

- *A white goat, chewing. The cloth in her mouth is very official.*
- ▸ *He says:* "Pebble misses you. Go home."
- ▸ *He says:* Pat the goat
- ▸ *He says:* Leave her
- *She eats your sleeve. She keeps the cloth as well.*
- *She thinks about it. She goes, and takes the cloth.*

`90v_shrine.js:82 h.talk`

- *Turnip is home, eating the fence. The cloth is shorter.*

`90v_shrine.js:84 talk`

- *She is cleaning moss off a man in stone with the soft end of a feather. The eyebrows are done.*
- **Sister Ashlow**: Hold the mirror, would you?
- ▸ *He says:* Hold it up for her
- ▸ *He says:* Hold it up for him
- **Sister Ashlow**: Not for me.
- ▸ *He says:* Hold it up for him
- **Sister Ashlow**: He likes to see how it's going.
- ▸ *He says:* What if he can't see it?
- **Sister Ashlow**: Then I've wasted five minutes. Hold it higher.
- ▸ *He says:* Hold it higher
- **Sister Ashlow**: Bring the basket in. Before the shower.
- ▸ *He says:* What shower?
- *His eyebrows are clean. He has seen them, or he hasn't.*
  - or: Moss to the collar. A bucket in one hand.
### The house with the second cup (C03.1, C03.2)

*25 spoken, 6 narration, 7 things he can say. To voice: 30 lines, 1823 characters.*

`90w_ashlow.js:68 talk`

- **Sister Ashlow**: By the stove. Thank you.
- **Sister Ashlow**: Some come twice a day to talk to someone who's gone Still. Some pay us to come instead.
- **Sister Ashlow**: One man pays us to leave the room empty on Wednesdays. His wife liked a quiet house.
- ▸ *He says:* Has anyone ever come back?
- *She takes a dry cloth off the rack and rubs a corner of the broken pane over the stove.*
- **Sister Ashlow**: That one did.
- *She taps her broom on the boards, twice. You have ducked before the second.*
- **Sister Ashlow**: A caravan carried me out of the Godsbones, in stone. I woke knowing nobody.
- **Sister Ashlow**: That pane had me in it, handing a parcel to a man with most of his face missing.
- **Sister Ashlow**: So I paid drivers to bring me stone travellers nobody had claimed.
- **Sister Ashlow**: Tobin, out of the Ebb. Grell, off a ferry. And a fourth, washed down from Rimeglass.
- *Four claim forms. Three have a name and a date. The fourth has no place for a name.*
- ▸ *He says:* Who called me back?
- **Inch**: I asked. You moved.
- *She holds an old drawing sideways against your face. "Gloves off." There is a small crescent cut at the edge of your palm.*
- **Sister Ashlow**: I had a speech.
- ▸ *He says:* Wait
- **Sister Ashlow**: Eleven years. You'd think I'd have written it down.
- **Sister Ashlow**: The cup's in the window.
  - or: Sit down. It's hot.
- **Sister Ashlow**: The faces in the garden. Wait, and watch what they do.
  - or: Your king needs what you were given on the road. A petal with one moment of true morning in it.
- ▸ *He says:* Come with me after all
- ▸ *He says:* Goodbye
- **Sister Ashlow**: They grow under the old dial. The light gets down through three stone faces, and they are not speaking to each other.
- ▸ *He says:* Come with me
- ▸ *He says:* Stay. Send word
- **Sister Ashlow**: Then the Order will find you. Take these.
- **Sister Ashlow**: I'll get my other broom.

`90w_ashlow.js:92 ahTea`

- *She takes the cup out of the window.*
- *It is very thoroughly stewed. You have to ask if it was tea.*
- *You bring out the three squares. She puts her finger in the first.*
- **Sister Ashlow**: Where was home?
- ▸ *He says:* I thought you'd know.
- *She looks round the room. Wet stockings over the stove. A patient's spectacles in the sugar bowl. A square of clean wall.*
- **Sister Ashlow**: I know where it is now.
- *She peels the heel off the loaf while it is hot. Your plate is halfway across the table before she asks.*
- *You reach again. This time she works her sleeve free first.*
### The stone garden (C03.3)

*3 spoken, 1 narration. To voice: 4 lines, 211 characters.*

`90x_garden.js:60 sgStep`

- **Inch** *(a note on screen)*: The second one can only copy what it sees.
- **Inch** *(a note on screen)*: The third has one good eye. Stand on that side of it.

`90x_garden.js:64 sgStare`

- *All three are looking at you. It is a long, rather personal silence.*

`90x_garden.js:75 sgFrame`

- **Inch** *(a note on screen)*: Three faces. None of them is looking at another.
### The Sunken Dial (C03.3)

*12 spoken, 2 narration, 2 things he can say. To voice: 14 lines, 517 characters.*

`90y_sunk.js:31 skCrack`

- **Inch** *(a note on screen)*: Down. Now.

`90y_sunk.js:34 skAgain`

- **Inch** *(a note on screen)*: The low walls hold it a while. Use that.

`90y_sunk.js:38 skBeat2`

- **Inch** *(a note on screen)*: The grate. The float has lifted it.

`90y_sunk.js:40 skWheel`

- **Inch**: We ran from that.
- **Inch**: Give it time. Wait.

`90y_sunk.js:56 skHookHero`

- **Inch** *(a note on screen)*: It takes whoever moved last. The straw one moves with the wind.

`90y_sunk.js:61 skOpen`

- **Inch** *(a note on screen)*: There. An instant of morning.

`90y_sunk.js:70 skPick`

- **Sister Ashlow**: One for the king.
- *She folds it into the royal packet.*
- **Sister Ashlow**: The other stays in your boot until I say. For someone a long way from help.
- *One for the king. One for the toe of your boot.*
- **Inch**: Ashlow will want to fold the first one herself.

`90y_sunk.js:84 enterHolePrompt`

- ▸ *He says:* Go down
- ▸ *He says:* Not yet

`90y_sunk.js:96 onLoad`

- **Inch** *(a note on screen)*: That tank is weeping at the seam.
- **Sister Ashlow**: I'll mind the door. Iron has never listened to me.
### His Majesty resumes (C03.3)

*16 spoken, 10 narration, 4 things he can say. To voice: 26 lines, 1279 characters.*

`90z_king.js:19 hmWake`

- **King Grubnose**: ...ip.
- *The whole plaza is waiting for the rest of the word.*
- *He reaches into his coat for the other thirty-nine minutes.*
- *Nell takes him gently by the elbow.*

`90z_king.js:33 hmHall`

- *The permit. Tess kept a copy.*
- **King Grubnose**: That is Our thumb. We signed it.
- **King Grubnose**: Verek asked to borrow the stone for one circuit. To relieve the night patrol at the keep.
- **King Grubnose**: There was a patrol. We know several of their children.
- *He turns the page over. He wrote their names on the back.*
- *Nell puts a lantern on the desk. The king fits the pear tag to it.*

`90z_king.js:47 hmDoor`

- *Down the hill, a man takes one step toward his own front door.*
- *The lantern drags him back.*

`90z_king.js:59 hmBack`

- *The king takes off his sash.*
- *He starts down the hill on foot.*
- **Nell**: The stone is at Mudgrin's keep. East, past the toll gate.
- **Nell**: Take this. He never could use it.

`90z_king.js:81 g.talk`

- *King Grubnose, Still. The Wake-Petal in your pocket has started to glow.*
- ▸ *He says:* Use the Wake-Petal
- ▸ *He says:* Not yet
- *You lay the petal on his stone hand. It melts like snow on a warm stove.*
- ▸ *He says:* Continue
- *Nell has him by the elbow.*
- ▸ *He says:* Continue
- **King Grubnose**: We signed for one circuit. We can walk one.
  - or: He goes round. We go round. It is company.
  - or: Bring Our stone home, and this man can knock on his own door.
  - or: Nineteen. He counts them aloud. We have stopped correcting him.
  - or: Verek is east, at the keep. Mind that glove.
  - or: We have been Still for three days and We are STARVING. Has anyone seen Our turnip?
  - or: Our people are still going grey. Hurry. But sleep first.

## C04

### The toll road (C04.1)

*14 spoken, 9 narration. To voice: 18 lines, 863 characters.*

`90zb_toll.js:147`

- **The clerk**: Six out. The book balances. It has never done that.
  - or: One moment.
- **A pedlar**: Nine days. There is the root way, past the Stumps. It is black under the keep.
- **A traveller**: I turned my ankle on the clay. He still wanted fifty.
- **A traveller**: The cart was here when I came. So was the tree.
- **A traveller**: We tried paying in rocks. The scale took them. He did not.
- **A traveller**: Fifty gold, or your teeth. I have counted my teeth.
- **Lieutenant Snag**: The toll was MY idea. He never thought of anything.

`90zb_toll.js:191 tlRelease`

- *On the verge, a clerk is unchaining six debt labourers.*
- **The clerk**: The man carrying your release died on the road.
- **The clerk**: A sealed release takes effect when its bearer dies. A king killed his couriers once. That is the law he got.
- *One is so glad he leaves with the chain still on his ankle.*
- *Red wax goes into the press. You see your own hand reaching for it.*
- *When the paper comes out, six people are already on the bridge.*
- *Your glass holds the shape of one hand. It has no place to put six people.*

`90zb_toll.js:226 hurtMon`

- **Inch**: He never steps off that platform. What is it holding down?

`90zb_toll.js:245 tlOpen`

- *Lieutenant Snag sits down heavily in the road.*
- **Lieutenant Snag**: Tell... Verek... I quit.
- **Lieutenant Snag**: Put me DOWN. You can't all just WALK in.
- **Lieutenant Snag**: That is MY gate.
- *Nobody is standing on the scale.*

`90zb_toll.js:257 tlPour`

- *They walk in. Nobody pays.*
- *The queue does not wait to be told.*
### Under the roots (C04.1)

*26 spoken, 3 narration, 6 things he can say. To voice: 22 lines, 842 characters.*

`90zc_roots.js:155 firstVisit`

- **Inch**: The Lantern Stumps. They sell light here. The Capwood buys it.

`90zc_roots.js:186 talk`

- ▸ *He says:* Goodbye
- **Sorrel**: Keep it. They glow better for a walk.
- **Sorrel**: Lid on, till it's black.
  - or: Leave the small caps. They're still deciding what to be.
- **Sorrel**: Gate, or under?
- ▸ *He says:* Under
- ▸ *He says:* Gate
- **Sorrel**: Then you want a bowl. Lid on, till it's black.
- **Sorrel**: Bring it back.
- **Sorrel**: Fifty gold, or your teeth. I'd go under.
- ▸ *He says:* Under, then
- **The salve woman**: Burns, bites, feet. In that order.
  - or: The white jar is for roots. Not yours. The wood's.
- **The wick man**: The barrow took root. So I stayed.
  - or: It was day here once. My father said.
- **A customer at the Lantern Stumps**: For my mother's knees. She's Still. I do them anyway.
- *It has not noticed you.*
- **Moss**: Mm. The other end. Moss has this one.
- **Moss**: Moss listens to the wood. The wood has been saying "ow" for a long time.
- ▸ *He says:* Walk with us
- ▸ *He says:* Go well
- **Moss**: Mm. Yes. Moss is slow. Moss is also a bear, sometimes.
- **Moss**: Mm.

`90zc_roots.js:223 rtStand`

- *The bear stands up, and is somebody.*
- **Moss**: Mm. Could you take the other end?

`90zc_roots.js:230 rtLift`

- *The caps under it are flat. They are still lit, only just.*
- **Moss**: Mm. They will stand up by tomorrow.

`90zc_roots.js:260 onLoad`

- **Inch**: Something pale, on the back wall.
  - or: Black as a boot. Sorrel sells light.
- *You come up out of a stone sink, into a room that smells of soap.*

`90zc_roots.js:280 talk`

- **A conscript**: Mm? Laundry's shut. Has been for years.
  - or: Gate's left, out of the door. I didn't see you.

`90zc_roots.js:299 rtInside`

- **Lieutenant Snag**: Fifty gold, or your... You are behind me.
- **Lieutenant Snag**: How are you BEHIND me?
### Mudgrin's Keep (C04.1, C04.2)

*49 spoken, 10 narration, 9 things he can say. To voice: 46 lines, 2708 characters.*

`90zd_keep.js:39 kpGrellTalk`

- **Grell**: How much paper have you got?
- ▸ *He says:* One sheet.
- ▸ *He says:* Why are you in there?
- **Grell**: He said to charge the goblin children. I threw the toll box in the river.
- **Grell**: My family is holding the ferry for me. They should stop.
- ▸ *He says:* One sheet.
- *He has charcoal for one message.*
- **Grell**: I know your hand. I do not know from where.
  - or: It will get there. Letters do.
- ▸ *He says:* Break the lock
- ▸ *He says:* Goodbye
- *It is a bandit's lock. It was never much.*
- **Grell**: Out. Good. Where are you going?
- ▸ *He says:* Walk with us
- ▸ *He says:* Go home, to the ferry
- **Grell**: Then the letter goes by cart, and I go with you.
- **Grell**: I will give it to them myself. I will still knock.

`90zd_keep.js:48 kpLetter`

- **The narrator**: He writes: TAKE THE BOAT OUT.
- **The narrator**: The rest of the sheet he spends on a loop of rope, drawn large. It is the knot that asks the far bank for a boat.
- **Grell**: The new deckhand is learning.
- *The charcoal has left a crescent on his thumb. You hold out the back of the receipt. He looks at the three boxes.*
- **Grell**: Can I put two addresses?
- **The narrator**: You have to turn it sideways.
- *He passes it back, and hooks two fingers through the grille. He looks at them as if somebody else had.*

`90zd_keep.js:54 kpHome`

- **Grell**: Mm. Mind the bell.

`90zd_keep.js:69 kpFrame`

- **Grell**: How much paper have you got?

`90zd_keep.js:112 baronUndo`

- **Inch**: The wound closed. The cuff stayed torn. The brass hand is back a notch, until he moves. Like the model at the tower: two hands, one moment.
  - or: The wound closed. The cuff stayed torn. The brass hand is back a notch, until he moves.

`90zd_keep.js:124 bossIntro`

- **Baron Verek Mudgrin**: An HOUR. A whole hour, in my fist. And every hour I take back, I keep.
- **Inch**: Watch the brass hand on his fist.

`90zd_keep.js:129 talk`

- *He does not look up.*
- **A soldier, with a tray**: He liked it hot. I will bring another at noon.
  - or: He has not eaten since the day patrol came in early.

`90zd_keep.js:137 kpEnd`

- *The clasp breaks. The Hour-Stone rolls one way and the watch tags the other. Verek dives for the tags.*
- *His fingers are shut on a handful of names. He goes slowly up the steps.*
- **Baron Verek Mudgrin**: Do you know what happens when you take your name off the top?
- *The man with the tray waits.*
- **Baron Verek Mudgrin**: Somebody puts it at the bottom.
- *He tries to open his fist. One tag drops. He closes it again.*
- *He looks at the stairs. For the first time he can think of nothing he wants to do next. Grey climbs his boots.*
- *A soldier bends to take the breakfast tray away. After a moment he puts it back within reach.*

`90zd_keep.js:172`

- **Night patrol**: We asked to be let off. He let us off.
- **Night patrol**: Then he had the day patrol in two hours early. Every morning since.
- **Night patrol**: Those are the day patrol's places. They are on the wall already.
- **Night patrol**: He lifted a gate off my brother once. With his hands.
- **Night patrol**: Eat, if you like. Nobody is coming for that one.

`90zd_keep.js:174 talk`

- *He is asleep on his fist.*
- **A soldier, with a tray**: Untouched. Again.
  - or: That drawing? I was six. He was taller then.

`90zd_keep.js:183`

- **?**: Somebody likes to sit here.
- **?**: Full, by the sound of them.
- **?**: Tied by somebody who meant it.
- **?**: Still a little warm.

`90zd_keep.js:196 talk`

- **The relieved captain**: Relieved. I had forgotten the word. Is there anything standing?
- ▸ *He says:* There is a man in your cell.
- ▸ *He says:* Goodbye
- **The relieved captain**: Grell. Yes. I will see to the lock. His letter went out with the bread cart.
  - or: Grell. Yes. He asks everyone for paper. I will find him some, and see to the lock.
- **The relieved captain**: The lock is on my list. It is a short list, today.
  - or: First morning I have not counted heads. I keep starting to.
- *He turns the watch roster over, for the first time in days. The other side is blank.*
- *Grell has dug the toll box out of the shallows. There is a small fish living in it.*
- *He takes the money out, and puts the box back.*
- **Grell**: The children's is on top. I counted it in, I can count it out.
- **Grell**: The boat is out. They read the loop before the words.

`90zd_keep.js:213 M.onLoad`

- *Grell wades in and digs the toll box out of the shallows. There is a small fish living in it.*
- *He takes the money out, and puts the box back.*
- **Grell**: The children's is on top. I counted it in, I can count it out.

## C05

### Lantern Night (C05.1)

*44 spoken, 4 narration, 9 things he can say. To voice: 33 lines, 1980 characters.*

`90ze_lantern.js:90 talk`

- **Tobin**: It is a hinge. Hinges are meant to move.
- **Sister Ashlow**: Eleven gods I can do. The youngest one, no. Listen to him.
- **Grell**: I am a mountain. Mountains do not mind.
- **Whoever holds the scenery**: It is a hinge. Hinges are meant to move.
  - or: Eleven gods I can do. The youngest one, no. Listen to him.
  - or: I am a mountain. Mountains do not mind.
- **A sticky child**: My arm is tired. Do not tell.
  - or: Is the sea one coming?
  - or: She still had her shoes on!
  - or: The sea got tired again.
  - or: I had five fried doughs.
  - or: Shh. It is starting.
  - or: I had four fried doughs.
  - or: Which one is the sea?
- *One front tooth is chipped. Every old picture has it.*
  - or: It goes round evenly, as long as somebody minds the washers.
  - or: A brass washer for a face.
  - or: In bed, to the chin.

`90ze_lantern.js:104 b.talk`

- **Bramble**: Yesterday's bread. Cut it thin enough and a lantern shines through.
- **The girl on the step**: I said the words. Somebody has to walk it.
  - or: Past the pear door, down by the kitchen, round.
- **The girl on the step**: Shh. I am counting doors.
  - or: It is only a candle stub. It still counts.
  - or: Past the pear door, down by the kitchen, round. I have it.

`90ze_lantern.js:110 g.talk`

- **King Grubnose**: A reward! Anything in Our treasury. Nell, show him.
- *You are shown the treasury. It is a short visit.*
- ▸ *He says:* A bath.

`90ze_lantern.js:143 lnNellTalk`

- ▸ *He says:* Tobin
- ▸ *He says:* Ashlow
- ▸ *He says:* Grell
- ▸ *He says:* I will.
- ▸ *He says:* Not yet
- **Nell**: The far end will not stay up. Who holds it?
- *Tobin builds a hinge. The sea gets a slightly alarming swell.*
- *Ashlow does every voice in the show but the youngest god's. That one makes her laugh.*
- *Grell plays a mountain. Then the children find out they can climb him.*
- *You hold a tree. Inch goes from lantern to lantern, being a very undecided star.*
- **Nell**: Sit. It is starting.
- ▸ *He says:* Sit down
- ▸ *He says:* The puppet's tooth?
- ▸ *He says:* Not yet
- **The narrator**: The sea goddess has a tiny chipped front tooth.
- **Nell**: Every old picture has it. I spent the morning breaking it on purpose.
- **Nell**: Stay as long as you like. The tower will keep.
  - or: You missed the gods. The far end fell over twice. Take a lantern up to the tower.
  - or: Take a lantern up to the tower. Tess is waiting on one.

`90ze_lantern.js:163 lnShow`

- **Sister Ashlow / The voice behind the sheet**: Long ago, twelve gods fought over the sun.
- **Sister Ashlow / The voice behind the sheet**: Where it lingered, the rivers shrank into their beds. Where it never came, whole forests stood upright under ice.
- **Sister Ashlow / The voice behind the sheet**: For nine winters there were people who could see summer from their front doors, and could never walk far enough to reach it.
- *The gods give the sun to a clock. The puppeteer puts all twelve to bed.*
- **Children at the puppet show**: The sea goddess still has her shoes on.
- *The girl takes off a shoe. Twelve tiny brass washers inside. The puppet lists sideways.*
- *Nell puts one back. It takes three on the other side before the sun moves evenly again.*
- **Children at the puppet show**: How often does somebody have to stand behind the sheet and do that?
- **Nell**: All through the show.
- *The girl puts a hand under the hem. For the rest of the show, the sea rises and falls whenever she gets tired.*
- **Nell**: Take a lantern up to the tower when you like. Tess is waiting on one.
### Something enormous (C05.2)

*36 spoken, 18 narration, 4 things he can say. To voice: 46 lines, 3116 characters.*

`90zf_eye.js:57 talk`

- *Asleep, with his eyes open.*
- **His relief**: He took it back. I had it. He took it back.
- *She is sitting on an upturned bucket, looking at her hands.*
- *He is wringing out his sleeves.*
- *He is scraping dough off the oven door.*
- **Nell**: Out from the knee, Your Majesty. You are wearing most of it.
  - or: Pear House walks with the Mudfoots. Then the inn. Go north.
  - or: We can manage. Mind the cake.
- **The watchman**: She did the whole route. Twice. I slept through both.
  - or: If the glass breaks, bring the brass.
- **The watchman**: Before you go over. A favour.
- **The watchman**: There is a brass collar round the stone. Under the lip, where the polish never gets, a row of little marks. Every watchman adds one, the night he first walks the town alone.
- **The watchman**: My daughter is to make hers this year. If the glass breaks, bring the brass.
- *You have packed a hook, a coat and a change of socks. In the toe of one boot is a spare Wake-Petal in a folded paper. You write it on the paper and put it back.*

`90zf_eye.js:71`

- **A volunteer**: Is this the queue for the watch or the water?
- **A volunteer**: Both. It is the one queue.
- **A volunteer**: I brought my own bucket. It has a hole. I am told that is fine.
- **A volunteer**: I have never carried anything in my life. I am quite excited.

`90zf_eye.js:72 talk`

- **A girl selling breakfast**: Breakfast. For when it is breakfast.
  - or: Volunteers eat free. So everybody is a volunteer.

`90zf_eye.js:80 n.talk`

- **Tess Ratchet**: There it is. Bring the light to the well. The stone goes in its cradle tonight.
- ▸ *He says:* Go with her
- ▸ *He says:* Not yet
- **Tess Ratchet**: The lower circuit is cut. It will hold a while.
  - or: The cradle is empty. I looked twice.
- ▸ *He says:* Show me the clock
- ▸ *He says:* Goodbye
- **Tess Ratchet**: Mind your head on the dial.
- **King Grubnose**: We are carrying a bucket. We are told We are wearing it.
  - or: We sat up with him. We peeled him an apple. The sword is not good at apples.
  - or: The well has become a door. We do not like doors We did not build.
- **Tess Ratchet**: One of them again. He stops, and he waits.
- **Tess Ratchet**: Not in here. The well.

`90zf_eye.js:100 lwPlay`

- *Tess fits the Hour-Stone into its cradle, down the well beneath Lantern Square.*
- *A watchman passes his lantern to his relief. He looks down in delight at his empty fingers.*
- *Nell takes his cap off for him. He has fallen asleep standing up.*
- *In the well, the lanterns burn upside down. A gust blows out a row of them. One stays lit.*
- *Its pupil narrows.*
- *Over the tower, an eye the size of the moon opens in the sky.*
- *Far away, in the ashes of the broken Sun-Clock, something enormous has noticed.*
- **The eye over the tower**: ...TICK.
- *A counterweight shoots upward. For an instant you can see through the bottom of the cradle, into a furnace a continent away. A claw closes over the stone.*
- *The watchman stands up in his sleep. He takes the lantern back.*
- *His daughter has been practising the words for weeks.*
- **The girl on the step**: I relieve you.
- *He walks straight through the little forest.*
- *On the lower street a baker goes back to kneading dough that is already in the oven. Two carriers bring water to a trough that is overflowing into the lane.*
- *You run to take a bucket from one of them. Her hands keep going.*
- *The well drains. Cold pine air pours out. A letter comes up the shaft the wrong way, and sticks to the wet rim.*
- **The narrator**: You know the stamp from Ashlow's drawer. A whole bundle came home with it. On this one, the place of posting can be read.
- **The narrator**: A blue stamp. On this one, the place of posting can be read.
- **The narrator**: Frostbell.
- *Tess cuts the lower circuit. Nell pairs every household with another, to finish the watch by hand.*
- *The first watchman wakes in his own bed. The king is in a chair beside him, peeling an apple with the ceremonial sword.*
- **Nell**: We can manage. It costs us the night market, three workshops and most of the next planting. Unless we get the stone back.
- *Nell sends you north with half a ginger cake. You tell her you will have it back by supper.*
- **Nell**: Which supper?
- *You open your mouth, then shut it. She gives you the other half.*

## Any time: not tied to one chapter

### People of the Vale: what they say when he talks to them

*141 spoken, 57 things he can say. To voice: 124 lines, 10994 characters.*

#### Narration

`71_npcs.js:18 talk`

- *Much later she comes back with a candle. You are on the second page, reading the names aloud to see if you know how to say them.*

#### Nell

`71_npcs.js:19 talk`

- **Nell**: Any of them yours?
- ▸ *He says:* Not yet.
- **Nell**: They'll keep. The pump is dry, Bramble can't feed anyone, and there are rats under Dunnet's mill. Sort out two of those, and we'll talk about waking the king.
- ▸ *He says:* Which two?
- **Nell**: I've had this argument with myself all morning. Enjoy.
- **Nell**: I'm Nell. I paint scenery. I've been running the kingdom for three days.
- ▸ *He says:* Three days? But the hour never changes.
- ▸ *He says:* What happened to the king?
- **Nell**: He was announcing the longest turnip. He's in the plaza, grey to the tip of his tongue.
- ▸ *He says:* Three days? But the hour never changes.
- **Nell**: Good. You're caught up. Can you cook?
- ▸ *He says:* I'm looking for some people. Is there a register?
- **Nell**: Relation?
- ▸ *He says:* I don't know.
- *She turns the book round.*
- **Nell**: Then you'll have to read the whole thing.
- *You pull up a chair. She gives you a brass penny to run down the columns. The little hand stamped on it is missing two fingers.*
- **Nell**: Keep it. You'll lose your place.
- ▸ *He says:* Read
- **Nell**: Any two. I'm not fussy.
- ▸ *He says:* Where are they?
- ▸ *He says:* Goodbye
- **Nell**: Tobin's workshop, east of the plaza. Bramble's kitchen, south-east. Dunnet's mill, down the Petal Road.
- **Nell**: You have a WAKE-PETAL? Don't stand here telling me! The plaza! Go!
  - or: Ashlow's shrine is north-west, in the Grove. Past the wolves. If anyone knows how to wake the king, it's her.
- **Nell**: Verek Mudgrin. I should have guessed. The Toll Gate on the Petal Road is his front door, and Lieutenant Snag sits on it. Mother Rosecap in the Capwood knows a back way, if you can get her talking. Either way: come back alive.
- ▸ *He says:* Any advice?
- ▸ *He says:* Goodbye
- **Nell**: Bandits fight in packs, and they love a powder barrel. So do you, if you're clever. Push them into each other. And sleep before you go: you'll want that Turn-Stone full.
- **Nell**: Is that... the Hour-Stone? Don't show ME. Show the king!
- **Nell**: Tonight is Lantern Night. The first in two hundred and forty years. Come to the plaza after dark. I've even combed my ears.
- **Nell**: Tumbledown owes you everything. Even my bad temper is grateful.
  - or: The clock is ticking again. Do you know how LOUD it is? I love it.
  - or: If you're going through that well, take Bramble's stew. And a coat.
- *King Grubnose, Still. Mouth open mid-word, a turnip raised like a sceptre. Stone has crept over him like frost. His eyes are grey, but they seem to follow you.*

#### Inch

`71_npcs.js:41 talk`

- **Inch**: The Still ones can hear, you know. Ashlow says so. Probably. Hello, your Majesty! We're working on it!

#### King Grubnose

`71_npcs.js:43 talk`

- **King Grubnose**: Verek is east. Mind that glove: when it glows, he can take back the next blow. Make him waste it!
  - or: We have been Still for three days and We are STARVING. Has anyone seen Our turnip?
  - or: Our people are still going grey. Hurry, traveller. But not TOO much. Sleep. Eat. Hurry after.
- **King Grubnose**: Is that... THE HOUR-STONE? Oh, you magnificent walker. Come. Come! It belongs at the top of Our tower.
- ▸ *He says:* Give him the Hour-Stone
- *Grubnose climbs the clock tower with the stone held over his head like a turnip at harvest. There is a click, very small. Then a TOCK, very large.*
- **King Grubnose**: The Still ones are waking! Wick! Dimble! The Mudfoots will be furious they missed dinner. Traveller... tonight. Tonight is LANTERN NIGHT! Come to the plaza when the sun goes down.
- **King Grubnose**: The well has become a door. We do not like doors We did not build.
  - or: Tick. Tock. Ahh. Listen to it.
  - or: Whatever is beyond that well, Tumbledown will be here when you get back. Probably at a feast.
  - or: Tonight! Lantern Night! The plaza, after dark! We have written a speech. It is forty minutes long.

#### Tobin

`71_npcs.js:51 talk`

- **Tobin**: It's still going in the trough. I checked.
  - or: I made rolls. They're a bit tight.
- ▸ *He says:* Want to come along?
- ▸ *He says:* Goodbye
- **Tobin**: I'll get my coat. And something that explodes.
- ▸ *He says:* A bowl of stew for everyone (5 gold): heals the party
- ▸ *He says:* Potions?
- ▸ *He says:* Goodbye

#### Bramble

`71_npcs.js:55 talk`

- **Bramble**: Hungry? Course you are.
- **Bramble**: Eat. EAT. You look like a ghost. A ghost who fights things.
- **Bramble**: My potions. Capcap base, petal finish. Better than Fennel's. Don't tell Fennel.

#### Fennel the Trader

`71_npcs.js:62 talk`

- **Fennel the Trader**: Ah, a walker! Walkers buy things. Statues never do.
  - or: Everything is fragile. Everything is a bargain.
  - or: Fennel's Far-Flung Goods! Cursed or not, coin is coin.
- ▸ *He says:* Buy
- ▸ *He says:* Sell materials
- ▸ *He says:* Heard any rumours?
- ▸ *He says:* Goodbye
- **Fennel the Trader**: Take a look.
- **Fennel the Trader**: Petals, scrap, ore, capcaps. I buy it all, at a fair price for me.
- ▸ *He says:* Sell 1 {MAT[k][0]} (have {inv.mat[k]\|\|0}) · {k==='wisp'?8:k==='ore'?5:3} gold
- ▸ *He says:* Done
- **Fennel the Trader**: They say Verek Mudgrin can take back a punch. Hit him with something small first, I say.
  - or: The Capwood rot is spreading. Grey mushrooms, grey frogs. Grey ME, if it gets to my tent.
  - or: Wolves in the Grove travel in packs. Wake one, wake them all.
  - or: Dunnet the miller hasn't slept in a week. Rats, he says. I say he drinks too much tea.
  - or: There's a Champion bandit on the Petal Road. Glowing gold, can't miss him. The notice board has a bounty on him.

#### Snout

`71_npcs.js:68 talk`

- **Snout**: Lanterns are lit. Wolves come closer at night. Things see you from less far away... no, wait, they see you from FURTHER away. One of those.
  - or: Halt! Who goes... oh, it's you. Carry on.
  - or: Halt! Who goes... oh. You came in on the cart.
  - or: I'm on guard. I've been on guard for three days. Nobody remembered to change the rota.
  - or: South is the Petal Road. East is the Capwood. West is the Grove. North is the king, but he's a statue right now.
- ▸ *He says:* Any advice for a newcomer?
- ▸ *He says:* Goodbye
- **Snout**: If it starts to gather, hit what it hates. Falls right over. Free turn for you!
  - or: Something in the way? Use it! Cart, gate, mushroom. I love carts.
  - or: Waiting is a move too. Your friend goes first.
  - or: If you're hurt, sleep at the inn. The Turn-Stone fills back up too.
  - or: In a fight, the red tiles are where they'll hit next. Don't stand on red. Push THEM onto red.
  - or: Walls stop arrows. So do your friends, unfortunately.
  - or: Barrels go boom. Barrels go boom on bandits. Good barrels.
  - or: Waiting is a move too. The stone faces in the Grove only turn when you wait. Spooky.

#### Pebble

`71_npcs.js:73 talk`

- **Pebble**: Are you a HERO? Turnip ran away! She's a goat. She's my goat. She ran into the Grove after the petals and Mum says goats aren't allowed to have adventures.
- ▸ *He says:* I'll find her.
- ▸ *He says:* Goats can look after themselves.
- **Pebble**: She's white and she eats everything and she bites. Not me. Other people.
- **Pebble**: Not in the Grove! There are WOLVES.
- **Pebble**: Did you find Turnip? She likes petals. And sleeves.
- **Pebble**: TURNIP! You found her! She's eating the fence! She's PERFECT. Here. This is my best treasure. It was in Mum's drawer.
- **Pebble**: Turnip says thank you. She said it with her teeth.
  - or: When I grow up I'm going to move EVERY turn.
  - or: Is it true you can take back a move? Can you take back bedtime?

#### Old Wick

`71_npcs.js:79 talk`

- **Old Wick**: I was sweeping. Then I was grey. Then I was sweeping again. You know what? The road is FILTHY. Thank you, hero.

#### Dimble

`71_npcs.js:80 talk`

- **Dimble**: —and then the TURNIP said... wait. Where did everyone go? Why is it Tuesday?

#### Marigold

`71_npcs.js:84 talk`

- **Marigold**: Sit by the fire, love. Watch it move. It's good for you.
  - or: Stew's Bramble's. Complaints are also Bramble's.
  - or: Welcome to the Sleeping Turn! Beds are free for whoever is fixing this town.
- ▸ *He says:* Sleep until morning
- ▸ *He says:* Rest until evening
- ▸ *He says:* Change who travels with you
- ▸ *He says:* Train: jobs and loadout
- ▸ *He says:* Any news?
- ▸ *He says:* Goodbye
- **Marigold**: Sleep well. The Turn-Stone drinks from your rest, they say. Mine's just a pebble, but it's a very well-rested pebble.
- **Marigold**: Put your feet up. I'll wake you when the lanterns are lit.
- **Marigold**: Tobin went down to look at the pump. That was yesterday. You can hear him humming.
  - or: Bramble has nothing to cook. The toll store has the onions.
  - or: There's grain all over the lane, and nobody's dropped it. Dunnet hasn't slept in a week.
  - or: Little Pebble's been crying about a goat. She's by the pond.
  - or: The gnome by the window. Professor Something. He wants help with his "research." Bring a jar.
  - or: Sister Ashlow keeps the shrine in the Grove. Clever. A bit frightening.
  - or: The Capwood's going grey. Mother Rosecap is fretting, they say, and mushrooms don't fret.
  - or: Snag's toll gate is the only road east. Fifty gold, or your teeth.
  - or: Feels different round here lately. Like the air's holding its breath.
  - or: There's a bounty board in the plaza. Champions are worth good coin.
  - or: My pebble is still very well rested.
- **Marigold**: Half the guests here used to be somebody. Pull up a chair and learn a thing or two. Forty gold buys you a new trade.
- ▸ *He says:* What is the Turn?
- ▸ *He says:* Who are the Unbound?
- ▸ *He says:* Why do people go Still?

`71_npcs.js:165 swapNode`

- **Marigold**: Your party: {party.map(h=>h.name).join(', ')}. Waiting here: {inv.bench.map(h=>h.name).join(', ')}.
  - or: Your party: {party.map(h=>h.name).join(', ')}.
- ▸ *He says:* Send {h.name} to rest here
- ▸ *He says:* Bring {h.name} along
- ▸ *He says:* Done

#### Professor Tinwhistle

`71_npcs.js:93 talk`

- **Professor Tinwhistle**: When the Sun-Clock broke, time stopped flowing and started TAKING TURNS. You act, the world answers. Every heartbeat is a move on a board nobody can see. Fascinating. Terrible. Mostly fascinating.
- **Professor Tinwhistle**: Wind. Water. Fire. Wisps. Things that were never really alive never learned to wait. They still move in real time. Look at a lantern flame: it doesn't care whose turn it is.
- **Professor Tinwhistle**: A turn is a kind of... will. Wanting the next thing. Stop wanting, and you stop taking turns, and the stone comes. Or somebody can steal your turns. That's worse. That's what's happening here, I think.
- **Professor Tinwhistle**: You MOVE! Of course you do. Turnbearers always do. Professor Tinwhistle, chronologist. I study time. Well. What's left of it.
- ▸ *He says:* Can I help with your studies?
- ▸ *He says:* Goodbye
- **Professor Tinwhistle**: Yes! I need Wisp-lights. Three of them. Wisps are Unbound: they drift in real time, even between turns. When one floats close, click it to catch it. Take this jar. Don't open it indoors.
- **Professor Tinwhistle**: Wisp-lights! Three, if you please. You have {inv.mat.wisp\|\|0}.
- ▸ *He says:* Hand over 3 Wisp-lights
- ▸ *He says:* Goodbye
- **Professor Tinwhistle**: Look at them go! Time, in a jar, moving the old way. Do you know what this means? Neither do I. YET. I'm coming with you. Someone has to take notes. And here: a lantern with a wisp inside. It will light your way.

#### Sister Ashlow

`71_npcs.js:107 talk`

- **Sister Ashlow**: You walked here. Through the wolves. On purpose. How interesting.
- ▸ *He says:* Nell sent me. I need to wake the king.
- ▸ *He says:* Who are you?
- **Sister Ashlow**: Sister Ashlow. I keep the Petal Shrine. The petals here fall from the last true morning, before the curse. I sweep them up. They fall again. It is very calming and I am going slightly mad.
- **Sister Ashlow**: Wake one of the Stilled? You'd need a Wake-Petal: a petal that still REMEMBERS the morning. The old dial-keepers kept one, down in the Sunken Dial, beneath the stone garden to the south.
- **Sister Ashlow**: But the garden's door is sealed until its Sleeping Stones wake. They only move when the world is still. When YOU are still. Stand where you want them to come, and wait. Each stone that finds a plate will lock. Three plates, three stones.
- **Sister Ashlow**: I'm coming with you. I've tended this shrine for eleven years, and nothing interesting has happened in ten of them. Also, I set things on fire. You'll like that.
- *A white goat chews a petal and stares at you, deeply unbothered by the curse, the wolves, or you.*
- ▸ *He says:* "Pebble misses you. Go home, Turnip."
- ▸ *He says:* Pat the goat
- *Turnip eats your sleeve. It was a good sleeve.*
- *Turnip considers this. Then she trots off east, towards Tumbledown, eating a bush on the way.*
- *Turnip is home, eating Pebble's fence. Everyone seems happy about this, even the fence.*
- *This stone has found its plate. It snores, very faintly.*
  - or: A sleeping stone face. When you stand still and WAIT (Space), it shuffles one step toward you. It only moves while the world is still.

#### Mother Rosecap

`71_npcs.js:121 talk`

- **Mother Rosecap**: Hmmmmm. A walker. Slow down, little walker. Everything you do... the forest has to do too.
- ▸ *He says:* What is the grey rot?
- ▸ *He says:* I need a way into Mudgrin's Keep.
- ▸ *He says:* Goodbye
- **Mother Rosecap**: Stillness... with roots. It comes from below. From a crack in the hour, south-east of here. A mother of grey spores lives at the bottom. Everything she breathes on stops. Even me, a little. Even me.
- **Mother Rosecap**: The roots south of my ring lead to the bandit keep. A back door. But the rot has made my roots grey and deaf. They will not hear me ask.
- **Mother Rosecap**: End the Rot Mother, little walker. Then I will ask the roots to part.
- **Mother Rosecap**: The forest... breathes. I can hear my roots again. They have parted for you, south of here. And you... you smell of spores and courage. Take my blessing.
- **Mother Rosecap**: Hmmm. Still here? Good. Still is good, in small amounts.
  - or: The roots tell me the keep is noisy. Bandits, and a bell that never stops.
  - or: Come back when you are old. We will talk properly then.

#### Moss

`71_npcs.js:128 talk`

- **Moss**: Mm. You smell like road.
- ▸ *He says:* Who are you?
- ▸ *He says:* Will you help me heal the forest?
- **Moss**: Moss. Moss listens to the forest. The forest has been saying "ow" for a long time.
- **Moss**: Mm. Yes. The rot hurt Moss's friends. Moss will walk with you. Moss is slow. Moss is also a bear, sometimes.

#### Grell

`71_npcs.js:134 talk`

- **Grell**: You're not a bandit. Bandits don't look scared AND determined. Get me out of here, and I'll break whatever you point at.
- ▸ *He says:* Why are you locked up?
- ▸ *He says:* Break the lock
- **Grell**: Verek told me to take the toll off a family of goblins. Kids. I took his toll-box and threw it in the river instead. He wanted me to go Still in here. I'm too angry to go Still.
- **Grell**: CLANG. Ha! Right. Where's Verek? I want to have a WORD. Several words. Mostly with my fists.

#### Lark

`71_npcs.js:140 talk`

- **Lark**: Same song, nine hundred verses. The last note won't come. It's waiting for the hour.
  - or: Every tavern from here to the sea knows my songs. This one knows one, and it's stuck.
- ▸ *He says:* Play something.
- ▸ *He says:* Goodbye
- *Lark plays. It is lovely, right up until the end, which never comes.*

#### Quill

`71_npcs.js:143 talk`

- **Quill**: I've mapped the Petal Road nine times. Every map is right. They just don't agree.
  - or: Mark anything odd you find. Odd is how maps start.
  - or: Somebody hid something in this valley long before the Hour stopped. I'd stake my compass on it.

#### Tess Ratchet

`71_npcs.js:145 talk`

- **Tess Ratchet**: Tick. Tock. Tick. I could listen to that all day. I might.
  - or: Every gear in that tower is perfect. Oiled, true, fine. It's the HOUR that's stuck, not the clock.
  - or: Hear that? Neither do I. Worst sound a clock can make.

#### Ser Thorne

`71_npcs.js:147 talk`

- **Ser Thorne**: I swore to reach the Sun-Clock by dawn. Dawn has been... uncooperative.
  - or: Forty years a knight. Never once had a morning refuse me.
  - or: Rest your feet. The road isn't going anywhere. Nor is anything else.

#### Vale

`71_npcs.js:149 talk`

- **Vale**: I guarded that cart all the way to Tumbledown. Nobody has said thank you. I have been counting.
  - or: Mudgrins on the toll road. I'd charge you to come along, but you can't afford me.

#### Sorrel

`71_npcs.js:151 talk`

- **Sorrel**: The petals don't wilt anymore. Lovely. Also terrifying.
  - or: If you find capcaps, leave the small ones. They're still deciding what to be.
### Shops, the inn, the bench and the notice board

*19 spoken, 9 things he can say. To voice: 15 lines, 394 characters.*

`65_dialog.js:44`

- **Bramble** *(when he comes back)*: Back again. I kept your bowl.
- **Bramble** *(after a sale)*: There. Don't waste it.
- **Bramble** *(not enough gold)*: Count again. I'll wait.
- **Bramble** *(called after him as he goes)*: Go on. Eat something.
- **Fennel the Trader** *(when he comes back)*: The walker returns! With coin, I trust.
- **Fennel the Trader** *(after a sale)*: Sold. Don't look too closely.
- **Fennel the Trader** *(not enough gold)*: You're short. The price isn't.
- **Fennel the Trader** *(called after him as he goes)*: Come back richer!
- **Marigold** *(when he comes back)*: Your bed's as you left it, love. Everything is.
- **Marigold** *(when he wakes in the morning)*: Morning, love. Kettle's on.
- **Marigold** *(when she wakes him at evening)*: There. Told you I'd wake you.
- **Marigold** *(called after him as he goes)*: Door sticks, love. Shove it.
- **Sorrel** *(when he comes back)*: Still got the bowl? Good.
- **Sorrel** *(called after him as he goes)*: Mind your teeth.

`65_dialog.js:56 shopNode`

- ▸ *He says:* {name} · {p} gold (you have {inv.gold})
- ▸ *He says:* {name} · {p} gold
- ▸ *He says:* That is all
- **Bramble / Fennel the Trader**: Take a look.

`65_dialog.js:62 craftNode`

- **Tobin's workbench**: Tobin's workbench. Tools hang in neat rows, except the ones that are on fire.
- ▸ *He says:* {r.n} ← {Object.entries(r.need).map(([k,n])=>n+' '+MAT[k][0]+' ('+(inv.mat[k]\|\|0)+')').join(', ')}
- ▸ *He says:* {r.n} ← {Object.entries(r.need).map(([k,n])=>n+' '+MAT[k][0]+' ('+(inv.mat[k]\|\|0)+')').join(', ')} ✗
- ▸ *He says:* Done

`65_dialog.js:78 boardNode`

- **The notice board**: Notices flap in a wind that keeps no turns. Most are about lost goats. Three are bounties:
  - or: The board is full of thank-you notes. Somebody has drawn you, badly, with a crown.
- **The notice board**: {b.t} Look for the golden glow. Beat it, then come back.
- ▸ *He says:* {b.n} · {b.gold} gold ✔ (claim)
- ▸ *He says:* {b.n} · {b.gold} gold
- ▸ *He says:* Walk away
### Bosses, and Inch's hints

*8 spoken, 1 narration. To voice: 9 lines, 567 characters.*

`72_quests.js:36 bossIntro`

- **Inch**: The Keeper! Every nest standing hardens his hide. Break the nests, then him.
- **Inch**: She's too big to push! Watch the grey burst: it hits everything two tiles around her. Burn her if you can.

`72_quests.js:41 bossDown`

- *Lieutenant Snag sits down heavily in the road.*
- **Lieutenant Snag**: Tell... Verek... I quit. And tell him the toll was MY idea. He never thought of anything.
- **Inch**: Did you feel that? The whole forest just... exhaled. Go and tell Mother Rosecap!

`72_quests.js:57 tockHint`

- **Inch**: Our big job: {stepText(s)}
- **Inch**: I don't know! Let's wander.
- **Inch**: Also on our list: {side.join(', ')}. Press J for the journal.
- **Inch**: Press J for the journal, I for the party, M for the map.
### Places: first visits and the old dungeons

*9 spoken. To voice: 9 lines, 939 characters.*

`70_maps.js:26 firstVisit`

- **Inch**: Goblins built it. They are very good at building things that lean.
- **Inch**: Everyone is standing so still. No. Some of them ARE still.
- **Inch**: The Capwood. Mushrooms grow so big here they make their own night. See the grey patch to the south-east? That's the rot. It is the Stillness, eating the forest.
- **Inch**: Mudgrin's Keep. Listen... a bell. That inner gate opens on the toll and slams shut again. Two bells open, two shut.
  - or: Mudgrin's Keep. Listen... a bell. That inner gate opens on the toll and slams shut again. Count the bells. Two turns open, two turns shut.

`70_maps.js:82 cellar`

- **Inch**: That's the nest. Dunnet will want to hear.

`70_maps.js:83 dial`

- **Inch**: That's it! A Wake-Petal. Ashlow said it wakes one Stilled soul. Back to Tumbledown: King Grubnose has been waiting a long time.

`70_maps.js:150 stonesStep`

- **Inch**: You did it! You waited, and the world came to YOU. The way down to the Sunken Dial is open.

`90l_grove.js:64 firstVisit`

- **Inch**: Petalfall Grove. The petals here never finish falling. The shrine is at the end of the path, north-west. Mind the wolves: packs wake together.
### Knots

*1 spoken, 11 things he can say. To voice: 1 lines, 89 characters.*

`73_winding.js:86 windPrompt`

- ▸ *He says:* Go in
- ▸ *He says:* Not yet

`73_winding.js:95 windLanding`

- ▸ *He says:* Go down to the Rat King
- ▸ *He says:* Go deeper (floor {fl} of {wFl(w)})
- ▸ *He says:* Walk out

`73_winding.js:148 windKeepEcho`

- **Inch**: An Echo. That one is yours for good, even out in the world. Climb out when you are ready.
- ▸ *He says:* Replace Echo of {boonOf(id).n} ({boonOf(id).ed})
- ▸ *He says:* Keep it in the collection for now

`73_winding.js:156 windExit`

- ▸ *He says:* Climb out
- ▸ *He says:* Stay
- ▸ *He says:* Climb out
- ▸ *He says:* Stay

## Elsewhere in the code


`40_time.js:61 startCombat`

- **Inch**: Red tiles: that is where they strike next. Step off. Or shove THEM onto one.

`46_wits.js:39 witPlain`

- **Inch**: It knew that one was coming. Step away, shove it, or try something else.

`46_wits.js:49 spend`

- **Inch**: You took its turn! Hit them while they are winding up, stunned or off balance. Different moves keep it going.

`46_wits.js:58 witMiss`

- **Inch**: It missed! Now, while it is off balance.

`46_wits.js:62 hurtP`

- **Inch**: Too many round you. Every one makes the rest hit harder.

`55_act.js:67 useExit`

- **Inch**: The cart is still coming. You said you would go where they go.
  - or: Not yet. There are people here.

`55_act.js:72 enterHolePrompt`

- ▸ *He says:* Go in
- ▸ *He says:* Not yet

`80_ui.js:144 drawPanel`

- ▸ *He says:* Quit to title
- ▸ *He says:* Keep playing

`90zg_post.js:48 tockHint`

- **Inch**: Our big job: {stepText(QUESTS.north.st[Q('north')])}
- **Inch**: Press J for the journal, I for the party, M for the map.

`90zg_post.js:137 pstDown`

- **?**: A king ought to have two buckets. One looks as if we're short.
- **?**: He spills the one. Two, and he spills on both sides.
- **?**: One is a bucket. Two is a procession.
- *Three rungs down the well it is still warm enough to hear the argument over whether a king ought to have two buckets.*
- *Four rungs down, snow falls up your sleeve.*
- **Inch**: It has a letter slot. In a well.

`90zg_post.js:147 pstArrive`

- *Through one of the iron doors you can see the sole of Nell's boot.*
- **Nell**: I was watching the well.
- **Tess Ratchet**: Chalk. Mark your side, I'll mark mine. Then we both know it's the same door.
- **Nell**: It opens. Wipe your feet when you use it.
- *You can get home.*

`90zg_post.js:162 loadMap`

- **Nell** *(in passing)*: Shut that. You're letting the north in.
- **Tess Ratchet** *(in passing)*: The marks match. I look when I wind.

`90zg_post.js:164 q.talk`

- **Nell**: Did it fit?
- ▸ *He says:* It had biscuit in it.
- **Nell**: That was packing.

`90zh_hush.js:59 talk`

- *It looks at your hands. No mittens. It loses interest.*

`90zh_hush.js:67`

- **Inch** *(a note on screen)*: A yellow mitten. There is the next one.
- *You follow them through several hundred yards of fog before you realise that the mittens are getting smaller.*
- **Inch** *(in passing)*: That one wouldn't fit a thumb.
- **Inch**: I'd ask for them back. They're asleep.

`90zi_rime.js:83 talk`

- *Still, with a lantern as high as his shoulder. The light ends at the same place every night.*
- *It is not looking at you.*

`90zi_rime.js:86 rhArrive`

- **Inch** *(a note on screen)*: They keep just outside his lantern. That sled is polished.
- *A wolf slips past the guard on his blind side. It knows exactly how far the light will ever reach.*

`90zi_rime.js:103 rhPack`

- **Inch** *(a note on screen)*: Three more, by the woodpile. They were waiting where the light stops.

`90zi_rime.js:123 f`

- **Inch**: It'll still be shining when we come back this way.
- **Inch**: It was doing a job there.

`90zi_rime.js:148 rhYard`

- *You are waist-deep before anyone can stop you.*
- *The first one comes apart in your arms. Willow strips. Old wool. A little tin whale sewn inside a collar.*
- *Willow and wool. Nobody is in it.*
- *There are five more.*
- **Inch**: Come out of the water. There's a stove.
- *You see the children first. Half a dozen little bodies drifting face down in the flooded schoolyard.*
- **Inch**: Wait.

`90zj_school.js:59 onLoad`

- **Inch**: Six names. Seven rows of feet.
- *In the morning there is no new snow on her desk.*

`90zj_school.js:72 talk`

- *Stone, on her toes. The class register is under her other arm.*

`90zj_school.js:80 schDone`

- *You dry the book. Where she had been trying to shut the window, you fit a strip of felt into the crack.*

`90zj_school.js:93 schStay`

- *Inch has never seen a person write a letter they have no intention of sending.*
- **Inch**: What do you put at the top if you don't know who it's for?
- ▸ *He says:* Usually I know that bit.
- *You look at your hand. It is the first ordinary fact about your old life you have remembered.*
- *You write to Nell instead. You describe the school, the fox and the fact that she has given you two left socks. You leave out the part about the water.*
- *On the outside you write the only address you know by heart.*
- *Nell, the house with the painted doors, Tumbledown.*

`90zk_gate.js:70`

- *Through a gap beneath the snow you can see a thin orange seam in the sky. It looks close enough to reach by supper.*
- *Below the gate the empty brass freight tube is knocking against its brackets. Every knock is answered under the floor of Frostbell Monastery.*

`90zk_gate.js:72 wgStepLine`

- **Inch**: It shuts a little for every step. Whoever dug kept on until it shut on the shovel.

`90zk_gate.js:78 wgCone`

- *It passes under the first shelf. At the second, it comes back out in three pieces.*
- **Inch**: It went in as one.

`90zl_bell.js:80 talk`

- *Still kneeling.*
- **The Bell Prior**: Nine, standing.
- *Not stopping.*

`90zl_bell.js:105 fbMinute`

- *People run toward a gate that can open only a finger's width in a single turn. The nine nearest the front go down.*
- *Everything draws back in a rush. The novice has her rope again.*

`90zl_bell.js:110 fbTalk`

- **The Bell Prior**: So I cut the rope. She gets another. I cut that.
- **The Bell Prior**: That bell killed nine people.
- **The Bell Prior**: So I cut the rope. She gets another. I cut that.
- *He thinks he has saved nine people. Without the alarm, the families in the lower dormitory never leave.*
- ▸ *He says:* And the lower dormitory?
- **The Bell Prior**: The dormitory is not at the gate. I count the gate. Nine, standing.

`90zl_bell.js:124 fbPriorAi`

- **Inch** *(a note on screen)*: He'll cut it next turn. Hit him, or shove him off it.

`90zl_bell.js:128 fbMonkAi`

- **Inch** *(a note on screen)*: He'll bar it next turn. Hit him first.

`90zl_bell.js:133 hurtMon`

- **Inch** *(a note on screen)*: He'll be up again in three turns. The minute sees to that. Go to her.
  - or: He'll be up again in five turns. The minute sees to that. Go to her.

`90zl_bell.js:140 fbProp`

- **Inch** *(a note on screen)*: All four. Now the bell, and it isn't yours.

`90zl_bell.js:145 fbBeat`

- **Inch** *(a note on screen)*: The school had seven windows. This aisle has shutters.
- **Inch** *(a note on screen)*: Wait beside her. Give her your turn.

`90zl_bell.js:153 fbRing`

- **The Bell Prior**: Nine. Now you have counted them too.
- **Inch** *(a note on screen)*: It went back. Ringing it first is the part he is right about.

`90zl_bell.js:163 fbGive`

- **Inch** *(a note on screen)*: Stay by her and Wait. Three pulls.

`90zl_bell.js:164 fbLinnTalk`

- *She is watching the rope.*
- **Linn**: Not you. You don't know the count.
- ▸ *He says:* Give her the rope
- ▸ *He says:* Ring it myself
- ▸ *He says:* Leave it
- **Inch** *(a note on screen)*: Stay by her and Wait. Three pulls.
- **Linn**: Now.
  - or: Not yet. Get them open.
- *You take it out of her hand.*

`90zl_bell.js:189 fbWin`

- **The Bell Prior**: Who are they?
- **Linn**: The lower dormitory.
- **The Bell Prior**: I never counted downstairs.
- *He puts the knife on the sill, handle outward.*
- *The last child puts a boot through a roof tile. You catch him by the belt.*
- **The last child**: My boot's gone in the shed.

`90zl_bell.js:195 fbAfter`

- *Outside the echo the nine names are still on the stone.*
- *But in the present, the novice finally takes her first breath in two hundred and forty years.*
- *Her name is Linn. She puts a hand to the cut rope.*
- **Linn**: I've been holding the other end.
- **Linn**: It jammed on my last pull. Everyone else stopped where they stood. I stopped where the rope was.
- **Linn**: They're still on the stone.
- *The stone by the stairs. Nine lines.*
- ▸ *He says:* The dormitory got out.
- **Linn**: I know. I heard them go.

`90zl_bell.js:207`

- *A young woman in a novice's coat has worn a bright place in the floor with the toe of her shoe.*
- **Inch**: Pulled tight, here. Listen for the pipe.

`90zm_dispatch.js:45 talk`

- *She is dusting round the place where his name was.*
  - or: She is waiting by the glass.

`90zm_dispatch.js:80 dspScene`

- **Sister Ashlow**: That isn't a halo behind him. It's a dial.
- *The glass is empty where it was.*
- ▸ *He says:* He was in a hurry.
- **Linn**: Witnesses always were.

`90zm_dispatch.js:94 dspNamed`

- **Inch**: I'm not going to say it first.

`90zn_north.js:6 talk`

- **Linn**: Two students. One can keep a count. The other is keen.
- **Linn**: Where the six of them went to live. It cost me a hinge each.
- **Linn**: One of the names is on the maker's plate of a ferry. I had ridden on it.
- *She is counting. She holds up a finger.*
- *Keen.*

`90zn_north.js:13`

- **The bell students** *(in passing)*: Is it one pull for supper, or two?
- **The bell students** *(in passing)*: We're not to touch a rope till we can do it asleep.
- **Tobin** *(in passing)*: Polish. I always said polish was structural.
- **Tobin** *(in passing)*: A gate that opens a finger a turn. Somebody was proud of that.
- **Grell** *(in passing)*: I'd have gone in too.
- **Grell** *(in passing)*: Mm. Mind the bell.
- **Sister Ashlow** *(in passing)*: I'd put a stool under her heels, if it helped.

`90zp_south.js:33 tockHint`

- **Inch**: Our big job: {stepText(QUESTS.south.st[Q('south')])}
- **Inch**: Press J for the journal, I for the party, M for the map.

`90zp_south.js:142 c7Open`

- *A pair of very good gloves. Somebody has written: "If you lose these I am sending you the sheep."*
- *The lower half is torn away. You read the top half for longer than it takes.*
- *She spreads it on the stove. Twelve offices, sending their worn glass here to be recut.*
- *A later hand has crossed out the tower, and written HEARTFALL.*
- *Under CONSIGNEE somebody has drawn a dragon. In small letters: RAUTH.*
- **Inch**: So he has a name as well.
- *There is a fresh slip in the brass tube. One collection, from the Vale. Received there tonight.*
- **Linn**: That will be your stone.
- ▸ *He says:* How do I get there?
- **Linn**: The walk over the top ends at the avalanche. The ore came under it, in cages.
- **Linn**: It was landed by barge, inside the mountain. There's no road to it from here.
- ▸ *He says:* Whose barges?
- **Linn**: It's stamped in every hinge in the house. Ferrymoor.
- ▸ *He says:* Continue
- *Inch is waiting for you to say it.*
- ▸ *He says:* "{nm}."
- **Inch**: Do you want to try it again?
- ▸ *He says:* Continue
- *You do. More than once, when you think nobody can hear.*
- **Inch**: I don't think I like it.

`90zp_south.js:156`

- **hero** *(in passing)*: "{nm}, "
  - or: "{nm}."
  - or: "{nm}..."
  - or: "{nm}?"
- **Inch** *(in passing)*: I wasn't listening.

`90zp_south.js:160 talk`

- **Linn**: They came for the bell. They want to know what I weigh.
- *He is turning pages.*
- **The packet's master**: Salt. Slow. Ask me when they've gone.
- **The packet's master**: Ferrymoor again? You know where the rope is.
- ▸ *He says:* Go aboard
- ▸ *He says:* Not today
- **The packet's master**: Mind the salt.
- **The packet's master**: She's quick. We're salt. A fortnight to Ferrymoor, if you can haul.
- ▸ *He says:* I can haul.
- ▸ *He says:* Not yet
- **The packet's master**: Then you're not a passenger. Good. I hate passengers.

`90zp_south.js:166 c7Fare`

- *He turns it over. There is a name stamped in the leaf of it.*
- **Linn**: There's room for one. I'd go by the salt boat, if I were you. It stops everywhere.
- ▸ *He says:* Good luck with the six.
- **Linn**: I have the names. I only want the ends of them.
- ▸ *He says:* Continue

`90zp_south.js:172`

- **People of the coast** *(in passing)*: It isn't under F.
- **People of the coast** *(in passing)*: It isn't under M either.
- **Linn** *(in passing)*: Try B. For bell.

`90zq_packet.js:79`

- **?**: packetp
- **?**: Haul when I say! Now!
- **?**: Now again!
- **?**: pkmate
- **?**: He means the great line. By the mast.
- **?**: potgirl
- **?**: Hot potatoes!
- **?**: potboy
- **?**: They're not that hot.
- **?**: They're very hot!
- **?**: Bell in a minute!
- **?**: That's the bell. Cast off!
- **?**: She's taking it over the side!
- **?**: Pump!
- **?**: Never mind the hat! Pump!
- **?**: Lantern Bay. That's the last of the coast.
- **?**: They light one for every boat that's out.

`90zq_packet.js:83 talk`

- **The packet's master**: She likes to be asked twice.
- **The packet's master**: They cure everything here. Fish. Hats.
- **The packet's master**: If you can talk, you can pump.
- **The packet's master**: Ferrymoor by breakfast.
- **People of the coast**: The rope that's thicker than you are.
- **People of the coast**: I had one of theirs once. I can still taste it.
- **People of the coast**: That's not rain. That's the sea, coming the other way.
- **People of the coast**: I drew mine with a hat. It's how you'd know him.

`90zq_packet.js:85`

- **People of the coast**: He is counting the salt again.

`90zq_packet.js:86 talk`

- **People of the coast**: I take her round the bar from here. Are you the one asking about Rauth?
- ▸ *He says:* How big is he?
- **People of the coast**: He's all wing. There's hardly any dragon in it.
- **Children on the coast**: One coin. You can hold it till it's cool.
- ▸ *He says:* Buy one
- ▸ *He says:* No, thank you
- ▸ *He says:* I have no money.
- **Children on the coast**: Don't put it in your pocket.
- **Children on the coast**: Then hold it for me a minute.
- **Children on the coast**: Told you.
- **Children on the coast**: This one's mine. Is that a dragon? You've left out the spikes.
- **People of the coast**: There. She only wanted asking.
- **People of the coast**: Rauth? Pump first.

`90zq_packet.js:98 pkDraw`

- *"The size of this boat. I measured."*
- *"No, no. He's further off than he looks. So, bigger."*
- *"All wing."*
- *"And spikes. And he's on fire."*
- *"Small. It's why nobody's ever found him."*
- *"I've only seen the back of him."*
- *"With a hat."*

`90zq_packet.js:116 pkUp`

- **The packet's master** *(in passing)*: That'll do. You can stay.
  - or: Never mind. It's up.
- **The packet's master**: Is that a drawing of Rauth? Who did that? A child?
- **People of the coast**: Give me that.

`90zq_packet.js:118 pkPump`

- **People of the coast**: There. Now. Rauth.
- **People of the coast**: That's not him.

`90zq_packet.js:119 pkSeven`

- **Inch**: They can't all be right.
- **People of the coast**: One more. There's a bit of room by the edge.
- *Seven of him. The smallest one wears a hat.*
- **Inch**: I hope it's that one.

`90zr_ferry.js:19`

- **Ferrymoor**: The Pilot Exchange
- **Ferrymoor**: "FULL," says the door. It is full of pilots, all facing the stove.
- **Ferrymoor**: The Mountain Dispensary
- **Ferrymoor**: RECEIVING WINDOW. FOR THE WESTERN STAIR. The shutter is
- **Ferrymoor**: down.
- **Ferrymoor**: up.
- **Ferrymoor**: A Tall House
- **Ferrymoor**: Somebody is practising a horn. Somebody else is asking them not to.
- **Ferrymoor**: NO RAISINS. It has been painted twice.
- **Ferrymoor**: A Net Loft
- **Ferrymoor**: A net comes down past the door, slowly, and goes on coming.
- **Ferrymoor**: The Raised School
- **Ferrymoor**: "Before you write your name," says the wall, "read me the lights."
- **Ferrymoor**: All its shutters open together, and shut together.
- **Ferrymoor**: NAMES PAINTED. PAID ACCOUNTS ONLY.
- **Ferrymoor**: Rope by weight, lamp oil by smell.
- **Ferrymoor**: It leans on its neighbour. Its neighbour allows it.

`90zr_ferry.js:82 talk`

- *She does not look up. She has a stitch between her teeth.*
- **?**: East end, past the dispensary. I've borrowed the punt. Don't ask who from.
- ▸ *He says:* Let's go.
- ▸ *He says:* In a minute.
- **?**: If I say stop rowing, stop rowing.
- **?**: That was a good boot.
  - or: Tell him I'm sorry about his shoulder. No. I'll tell him.
- **?**: Raisins.
- **?**: You're the one asking who fell. Here. Is this meant to be hot?
  - or: Give me a minute. I've got something in my shirt.
- **?**: No, I stood. I was holding pies.
  - or: Fish. Plain fish. Whatever you've heard.
- ▸ *He says:* A pie. (2 gold)
- ▸ *He says:* Did you take a tally?
- ▸ *He says:* What have I heard?
- ▸ *He says:* Goodbye
- **?**: Eat it while it's shut.
- **?**: Me? I'm not on the boats. I don't have a hand on any roster.
  - or: Somebody put raisins in one. In a FISH PIE. In THIS town.
- **?**: You're not mine any more. You're going up, and I go along.
  - or: North again on the next tide. Do you want the bunk under the leak?
- ▸ *He says:* Back to the old landing
- ▸ *He says:* Not today
- **?**: Then mind the salt.
- **?**: Twenty bundles, for the Western Stair. Paid in advance. In wire. I have a boat waiting and nothing to put on it.
  - or: RECEIVING. Twenty bundles, due today.
  - or: Nineteen received. I have crossed out the reserve.
  - or: Is that them?
  - or: We'll treat who we can, and send the rest to the coast. So will they.
  - or: I've written to the Stair. They're putting people on the down barges.
- **?**: She said the date. I wrote it on my arm.
  - or: We're going to the hospital by the sea. I've never seen the sea. That isn't it, is it?
  - or: I'm only down here to carry. The rest of us are up the Stair.
- **?**: Two greens and a white. That's "Come in." We do that before our names.
- ▸ *He says:* And red?
- **?**: Go round. Three reds is go home. You can't get it wrong unless somebody's fibbing.
- **?**: Sella showed me how to do it with a jam jar. I'm not to tell.

`90zr_ferry.js:108 fmCoat`

- *A woman is taking a captain's name out of his coat with a seam ripper. She is halfway down the back.*
- *The door opens. "Is that done?" says the owner of the coat.*
- **Sella**: That was going to be the expensive part of my lesson.
- **Dema**: You'd have got to the collar and found my mother's name.
- **Sella**: She'd have charged me double.
- **Dema**: Wire's nine a coil.
- **Sella**: It was eleven when I ordered.
- **Dema**: And they're putting raisins in the fish pie.
- **Sella**: Who is?
- **Dema**: Nobody will say.

`90zr_ferry.js:120 fmBow`

- *The boom has come loose. The next timber on it is going to be where she is.*
- *She has the boy. She has not seen it.*
- ▸ *He says:* Throw her a line
- ▸ *He says:* Stop the boom
- *The dockhand has the other end of it before you do.*
- *You get your shoulder under it.*

`90zr_ferry.js:126 fmDo`

- **Children on the coast**: I was LOOKING at that!
- **Sella**: He's fine. He bit me.
- **People of the coast**: Whose arm was on the other end of that? Ow.
- **Sella**: Has anybody seen a boot?
- **People of the coast** *(in passing)*: Which knee?
- **People of the coast** *(in passing)*: Left.
- **People of the coast** *(in passing)*: Left.

`90zr_ferry.js:134 fmTally`

- *A thin red line runs round the rim, and round again.*
- **Inch**: That's the colour from the well.
- **People of the coast**: I took it this morning. We all did. Everyone who went down.
- *You turn it over.*
- **Sella**: That's the mountain foundry. They stamp everything that goes up on the ore boats.
- *The same mark is in every hinge at Frostbell.*
- **Sella**: I can show you. That's mine, the green one, just by the...
- ▸ *He says:* By the what?
- **Sella**: ...That was mine. The green one.
- ▸ *He says:* What was in it?
- **Sella**: Twenty bundles of fever reed. The Western Stair paid me in bright wire. I've spent it on a boat.
- ▸ *He says:* Where's Dema?
- **Sella**: I can show you where they go. First I'd like to find out where my boat went.

`90zr_ferry.js:143`

- **People of the coast** *(in passing)*: Green, green, white! Come in!
  - or: Red over white. Go round!
  - or: Green, dark, green. Wait for me!
  - or: Three reds. Go home!
- **People of the coast** *(in passing)*: Ow! Who wants to hold this?

`90zs_reeds.js:66 rcGo`

- **Sella**: She used to let me hang the lights. I was six. I thought it was a game.
- **Sella**: If I say stop rowing, stop.

`90zs_reeds.js:68 rcAdvice`

- **Professor Tinwhistle**: A real lamp smokes. If it isn't smoking, somebody wants you to follow it.
- ▸ *He says:* tin
- **Moss**: Moss knows slow water. Go where the weed is soft. Listen at the corners.
- ▸ *He says:* moss

`90zs_reeds.js:76 rcStop`

- **Sella** *(in passing)*: There. Loaded boats push it apart. She can't fake that.

`90zs_reeds.js:88 rcRise`

- *Something steps off the bell tower. It makes no splash at all.*
- **Sella**: Stalker. Don't let it get behind us.

`90zs_reeds.js:96 rcAi`

- **Sella** *(in passing)*: It's stuck! It has to come round! Now!
- **Inch** *(a note on screen)*: It's alongside. Two good hits, then get out from under the beak.
- **Inch** *(a note on screen)*: Those won't hold again. Find another pair.
- **Sella** *(in passing)*: Not from the stern! Put the nose between something!
- **Inch** *(a note on screen)*: Put the boat between two chimney pots. Then it can't drag you.

`90zs_reeds.js:104 hurtMon`

- **Inch** *(a note on screen)*: That's only reeds. It has to come alongside.

`90zs_reeds.js:106 rcWon`

- *It folds up slowly, one leg and then the other, until it is only reeds.*
- **Sella**: That's the abbey. That's... there are lights on.

`90zs_reeds.js:118`

- **Inch** *(a note on screen)*: That lamp isn't smoking.
- **Sella** *(in passing)*: Two greens and a white. That's "Come in." I taught her that one. Stop rowing.
  - or: There's another. Prettier than the last.
  - or: She's used the good glass. Don't.
- **Sella** *(in passing)*: Hold still. Look at the water.
- **Sella** *(in passing)*: A jam jar. She's kept my jam jar.
  - or: Nothing. It's only a light on a stick.
  - or: That's the wrong way round. I always did it the wrong way round.

`90zt_abbey.js:46`

- **?**: Oda Reck, lamps. Six days.
- **?**: Her sister. Nine days.
- **?**: Wick Tarrow, 71. Nets.
- **?**: Two Hallams. Cannot sit up.
- **?**: Bly, 7. Small spoon.
- **?**: Old Marrin. Cannot sit up.
- **?**: Dace, dredger. Cannot sit up.
- **?**: The Fenn boys, all three.
- **?**: Isk, who brought them in.
- **?**: ...and seven more.
- **?**: Cal Orrin, ore boats. Day 4.
- **?**: Pell, 9. Fell asleep standing.
- **?**: The night shift. Five.
- **?**: Nan Stroud. Cooks for ninety.
- **?**: Teck and his apprentice.
- **?**: Rell. Will not lie down.
- **?**: A. Haldane. Cannot sit up.
- **?**: Somebody from Heartfall.
- **?**: Joss, 12. Asks the date.
- **?**: ...and six more.

`90zt_abbey.js:48 abRead`

- *The Western Stair ordered twenty. One is a reserve.*
- *There are nineteen people on it who need one each.*

`90zt_abbey.js:50 abScrap`

- *A scrap of paper, tucked under the seat. All it says is "Sella".*
- **Sella**: You knew I'd jump in after the boy.
- *Dema nods.*
- **Sella**: Were you ever going to tell me?
- **Dema**: I was going to write you something good on the way back.

`90zt_abbey.js:56 talk`

- **?**: They got there. All of them. It rained the second night.
  - or: Nineteen. I've counted them out loud, so nobody can say.
  - or: Nine here. It goes slower. It goes.
- **?**: I can do two spoons at once now.
  - or: One more and I can stop. That's what I said last time.
- **?**: A pinch at a time, I told him. They're only little.
  - or: Mind the shirts. They're the only dry thing in the building.
- **?**: Boiled. Twice. She checks.
- **?**: She used to do this. The girl. I'm only doing it till she's back.
  - or: They like the crust. I like the crust. We're working it out.

`90zt_abbey.js:61 abAsk`

- **?**: You've read them both, then.
  - or: Both lists are on the stand. I'd want you to read them.
  - or: I sold that boat twice in my head on the way here.
- **Dema**: Eight if we're close.
- *Nineteen bundles.*
- ▸ *He says:* Carry the reeds up the river.
- ▸ *He says:* Leave them here.
- ▸ *He says:* Share them.
- ▸ *He says:* I'm not ready.
- *The Stair is treated. These people go to the coast hospital: two nights in an open boat.*
- ▸ *He says:* Yes.
- ▸ *He says:* No, wait.
- *The abbey is treated. The Stair sends its sick down on the barges and shuts the dormitory.*
- *Fewer are treated at each end. The rest go to the coast. There is no more of it than there was.*
- *Nobody says well done.*
- ▸ *He says:* Continue

`90zt_abbey.js:68 abCanvas`

- *There are nine on the first relief list who cannot sit up.*
- *You give up the canvas over your own bunk. The crew lace it to the end of the sail.*
- *Nine can lie dry. It helps exactly one person.*
- *It is the first thing you have done today that you feel sure about.*

`90zt_abbey.js:69 abDone`

- *Sella shoulders the first bundle herself. Dema steps aside.*
- **Dema**: The one at the window will ask you when. They always ask when.
- **Dema**: You'll owe every one of those families.
- **Sella**: I know. I've got their names.
- **Dema**: I'll cut it thin.
- **Sella**: I'll see them across. Both lots.

`90zt_abbey.js:72 abTooth`

- **A girl with a spoon**: My father's at the upper landing. Will you give him this?
- ▸ *He says:* Do you want a receipt?
- **A girl with a spoon**: I want him to know I've lost the bottom one.
- ▸ *He says:* Continue
- *Under the flap is a small white tooth.*
- *You wrap it in the piece of paper that held your gloves.*

`90zt_abbey.js:81 abCome`

- *The pews are beds. Somebody has hung clean shirts between the saints.*
- *A girl is trying to swallow water, a spoonful at a time.*
- *One of the twenty bundles is open.*
- **Dema**: Nineteen left. It takes nineteen to treat everybody here.
- **Sella**: The dispensary ordered twenty.
- **Dema**: And one's a reserve. I used to make the run.
- **Dema**: There are beds at the coast hospital for whoever gets left out. It's two nights in an open boat.
- **Sella**: I could sell the skiff.
- **Dema**: It would fetch four.
- *Neither of them laughs.*

`90zt_abbey.js:90 fmAfter`

- *The tide has gone a very long way out.*
- **Inch**: There's something on the sand. Past the end of the planks. ...I think it knows me.
- *Sella carries the first bundle to the window.*
- **Children on the coast**: You've got a fish on your coat.
- **Sella**: I did it myself. It was meant to be a boat.
- **Children on the coast**: When are you coming back with the rest?
- **Sella**: Next cutting's the tenth of spring. The tenth. I'll be stood right there.
- **The dispenser**: Twenty ordered. Nineteen received.
- *The dispenser crosses out the reserve. It takes one line.*
- **Sella**: That's my berth paid for. Somebody has to get you up that river.
- *Sella takes down the card for her first voyage, and turns it over.*
- **Sella**: Is that one N in Haldane, or two?
- *She writes down every family she owes. It takes both columns.*
- **Sella**: I'll work it off. Go on, before I ask you to stay.
- **The mother of the boy**: You're the one who was there when my boy went in.
- **The mother of the boy**: I run ore down and people up. There's room on the tender.
- **The dispenser**: Nine here. Ten there. And the rest of you, by the sea.
- *Both landings give up their cargo space. There is no extra medicine.*
- **Sella**: That's every boat on the quay gone to beds. I'll see them across.
- **Sella**: I'll catch you up. Don't let anybody else steer.

`90zt_abbey.js:96 talk`

- **?**: Four crossed off. I started with the ones who'd shout.
  - or: She's an ore tender. She steers like a wardrobe. Get in.
  - or: Tide's out till dinner. Go and see what he's looking at.
- ▸ *He says:* Let's go up.
- ▸ *He says:* Not yet.
- ▸ *He says:* Goodbye
- **?**: Up the river, then. Backwards, mostly.

`90zt_abbey.js:99 c7Up`

- **?**: We're loaded. She'll wait for you. The tide won't say so.
- ▸ *He says:* Take us up.
- ▸ *He says:* Not yet.
- ▸ *He says:* Goodbye

`90zu_glimmer.js:83`

- **Inch** *(a note on screen)*: It's coming in. It won't go without you. It's only doing it to be rude.

`90zu_glimmer.js:93 glCome`

- *A ship, lying a mile from the sea.*
- *A rib lights as each wisp goes through it. It looks like an animal learning to breathe.*
- **Inch**: That's the Court. I'm not late. I'm just very behind.

`90zu_glimmer.js:94 glOpen`

- **Inch**: There's a side door. It knows me.
- **Inch**: ...You can stop now.
- *It does not stop.*

`90zu_glimmer.js:105 talk`

- **The Keeper of Replies**: We used to count the letters. Now we read them.
- **The Keeper of Replies**: The square is full. I keep looking at it.
- **A young clerk**: A corner off means it got there. No corner means they answered.
- **A young clerk**: I've done forty. There are only thousands.
- **A young clerk**: The pilot register's on the stand. It's public. Nobody ever looks.

`90zu_glimmer.js:115 glRegP`

- **?**: Bar, inward. Clear.
- **?**: Oven, one batch
- **?**: Relief punts. Two.
- **?**: Lamp oil, a night
- **?**: Ferrymoor tow. Out.
- **?**: Ferry, one crossing
- **?**: Ferrymoor tow.
- **?**: One hammer stroke
- **?**: Bar, outward.
- **?**: Kiln, an hour
- **?**: Salt packet. In.
- **?**: Loom, one row

`90zu_glimmer.js:117 glScene`

- **The Keeper of Replies**: You took my picture.
- **Inch**: I've got it. It's only creased where it was torn anyway.
- **Inch**: You'd closed the search.
- **The Keeper of Replies**: We found a man with a scarred palm, at Rimeglass. We read him the question. We marked it delivered.
- *The family's copy went home stamped ANSWERED. Ashlow waited months for the next post.*
- *There are thousands of blue stamps.*
- **The Keeper of Replies**: Did the man receive the question?
- **Inch**: Yes.
- **The Keeper of Replies**: And did he answer?
- *The Keeper starts to smile.*
- **Inch**: On the road. When I asked him again.

`90zu_glimmer.js:119 glPouch`

- **The Keeper of Replies**: Your pouch, please.
- **Inch**: Can I have one thing out of it? It's the score of a school race.
- *A strip of blue glass.*
- **Inch**: I take it to the same bed every year. She died. Her little brother says he'll run next time.
- *The Keeper closes Inch's light around it, and says nothing about regulations.*
- *The clerk turns a stamp over. On the next envelope, she writes in pencil.*
- **A young clerk**: So we can tell the two sorts apart.
- **A young clerk**: And who do I put down for the picture?
- ▸ *He says:* Say you ordered it.
- ▸ *He says:* Look at Inch.
- **Inch**: No. I was very brave while you were asleep. I'd like to keep that.
- ▸ *He says:* Continue
- **Inch**: Me. I was very brave while he was asleep. I'd like to keep that.
- *Inch puts his own light against a blank slip, until there is a tiny brown hole in it.*
- **A young clerk**: I'll file it under I.
- **Inch** *(a note on screen)*: What's that one, on the stand? It says Ferrymoor.

`90zu_glimmer.js:122 glRegister`

- *The second Ferrymoor bowed, somebody's foundry bought one extra hammer stroke.*
- *The same buyer is on hundreds of earlier slips. Nobody on this coast had ever bowed before.*
- **Inch**: They didn't fall down. They were spent.

`90zu_glimmer.js:129 glOut`

- **Inch**: When I came back with the news about you, I was going to light this whole place up.
- *You did.*
- **Inch**: I had a much better entrance planned.

`90zu_glimmer.js:130 glTrust`

- **Inch**: What? You've got a face on.
- ▸ *He says:* Can I trust you with a tooth?
- *A little light goes on inside your breast pocket.*
- ▸ *He says:* Continue
- **Inch**: It's very small. I'll need both hands.

`90zu_glimmer.js:133`

- **Sella**: Hold the lamp where I can see it. No. Where I can see it.
- **Inch**: She steers like she's arguing.
- **The mother of the boy**: That's my boy, waving. He'll be at it till the bend.
- **Inch**: He's got a very good arm for somebody who drowned.
- **People of the coast**: Mind the ore.
- **Inch**: I miss her already. Don't tell her.

`90zv_stair.js:145 avUp`

- *The first day, people sell hot mussels over the rail.*
- *By the third, the banks are too high to see the houses.*
- *By the sixth, the river has a ceiling. The crew take the mast down without interrupting a game of cards.*
- *An ore barge comes out of the dark, loaded. It leaves a ridge of water along one wall.*
- *Sella follows the swell back, into a passage as wide as the boat.*
- *The pilot follows the swell back, into a passage as wide as the boat.*
- **Sella**: Breathe in.
- **The mother of the boy**: Elbows.
- **People of the coast**: Arms in.

`90zv_stair.js:155 talk`

- **?**: In. In. It leaves whether you've got your good tongs or not.
- *She finishes a step, thinks about it, and does the next.*
- ▸ *He says:* Scratch behind a slate
- ▸ *He says:* Leave her to it
- *A noise like a millstone, being pleased.*

`90zv_stair.js:161`

- **?**: Six hundred steps. They tell you six hundred at the top.
- **?**: I got in this line for bread.
- **?**: I brought it for the drips. It hasn't dripped yet. I live in hope.
- **?**: One does not sit on the stair. It goes up one's coat.
- **?**: I was behind a man with a goat. Then there was no man.
- **?**: It'll be a scarf by the top.
- **?**: Mam's got a line across Seventh and it's MY turn on the pegs.
- **?**: I'm not pushing in. I live here.
- **?**: Flour, up. Always up. Nobody's ever asked me to carry flour down.
- **?**: Is she still licking it?
- **?**: After you. No. After me, I think.
- **?**: They have a list at the top. They also have a list of the lists.
- **?**: I've tied it to something. I hope it was ours.
- **?**: Go up. I'll make friends with whoever does the tides in here.

`90zv_stair.js:165 talk`

- **?**: Six days. Bring a book.

`90zv_stair.js:174 avTooth`

- *He is weighing a truck of ore. He does not take his eyes off the needle.*
- ▸ *He says:* Hold out the folded paper.
- ▸ *He says:* Leave him to it.
- **?**: Scale's shut to... Is that from Bly?
- ▸ *He says:* Continue

`90zv_stair.js:175 avTooth2`

- **The girl's father**: That's the fourth. She's charging me one each.
- **The girl's father**: I've seen how many are in a grown person. I'm starting to worry.
- *He folds a tiny paper envelope around a coin.*
- **The girl's father**: Tell her the rate's the rate.
- **The girl's father**: They've sent her on? To the sea? She's never been in a bed that didn't move.
- *He calls across to the next shift, and the one after that. Two men hold up a thumb.*
- **The girl's father**: That's two shifts for a bunk on the hospital barge. I'll tell her you kept it dry.
- **Inch**: I've got it! I've had it the whole time. I've been very careful. It's only a bit warm.

`90zv_stair.js:178 avFatherLater`

- **?**: There's a penny in the post to her. There's always a penny in the post to her.
  - or: My barge is the one after the children's. I've packed. It took a minute.
  - or: Two shifts. I'd have given them ten.

`90zv_stair.js:184 avBreath`

- *That deep breath again. This time you are looking at the tags.*
- *One of them is turning red. He is standing on a plank.*
- ▸ *He says:* Pull him off it.
- ▸ *He says:* Look at the tag.
- *You have him by the apron before his knee goes.*
- *His knee goes down, and the plank goes with it. You get him by the apron.*

`90zv_stair.js:189 avBlow`

- **Beren**: Twice. It's only ever once.
- **Beren**: Right. In the boat. All of you. Now.

`90zv_stair.js:195 avChest`

- *They stay put.*
- **Beren**: They're mine till the coast. I finished a year ago. I never really left.
- *He has a small brass tube to his ear. He is not listening to you.*
- **Beren**: That's not the pipes.

`90zv_stair.js:202 avTube`

- **?**: Put your ear to that. Tell me I've got it wrong.
- ▸ *He says:* Take the tube.
- ▸ *He says:* In a moment.
- *It is warm from his ear.*
- ▸ *He says:* Continue

`90zv_stair.js:204 avEar`

- *A baby has been crying for several minutes, behind a wall marked EMPTY STORAGE.*
- **Beren**: It was a bakery. I used to put my hand through the flour hatch, for the burned ends.
- **Beren**: There's a map at the air station, up top. If anybody's in there, it'll have to say so.

`90zv_stair.js:217`

- **People of the Western Stair**: Is that somebody's baby?
- **People of the Western Stair**: Mind the flour. It's all I've got.
- **People of the Western Stair**: She's done another step.
- **People of the Western Stair**: They're MY tongs.
- **People of the Western Stair**: Which one of you is last?
- **People of the Western Stair**: She does a proper job.
- **People of the Western Stair**: I LIVE here.

`90zx_behind.js:91 lgBeat`

- **Inch** *(a note on screen)*: They glow first. Go under one the step after it breathes.

`90zx_behind.js:99 talk`

- **?**: They've just rung up. Somebody's sat down on the job, down there. All the way down.
  - or: Up, down. It's a living. It's about half a living.
  - or: Mind the bells on the ledge. They breathe out. You'll want to be somewhere else.
- **?**: I said. I said somebody ought to relieve them.
  - or: There's one body on the gauge, since six. Nobody's been down to relieve them.
- **?**: I wash seven plates that don't exist. Every night. Beautifully clean.
  - or: Storage. That's storage. We just feed it.
- **?**: After you. I don't fit like I did.
  - or: It was lower. I was lower.
- **?**: I can still hear them. Can you? Seven.
  - or: One's the Harrows. Two's the Pells. We're four. I know everybody.
- **?**: We're packing. It took seven minutes, for seven households. I'm not proud of that.
  - or: There's a stone thing up there minds the valves. It puts back whatever's written. We're not written.
- **?**: He'll shout them down the pipe. You send them where people can hear. Go on, I'll be behind you.
  - or: That was the oven. That was MY oven.

`90zx_behind.js:112 hhCook`

- **?**: Seven for the high level tonight. I've put it on the board. Out loud.
  - or: Sit by the pipes if you're tired. Everybody does. I pretend not to see.
- **?**: If it's about the smell, it's meant to.
- ▸ *He says:* What's behind that hatch?
- ▸ *He says:* Goodbye
- **?**: Storage. It's on the map.
- **?**: BEREN. Hands where I can see them.
- **Beren**: I'm twenty-two.
- **?**: And the tin's empty, before you look. The burned ends go through there now.
- ▸ *He says:* Through where?
- *She looks at the hatch, and then at seven plates, drying.*
- **?**: Nobody's ever sent one back dirty. Go on. Mind the paint.

`90zx_behind.js:118 lgHand`

- **?**: It's come down. Seven, exactly. I've written it in ink.
  - or: It reads seven too many. Every morning. They told me my gauge was broken.
- **?**: I'm all right. I only went for a minute. It was quite nice.
- *Their eyes are shut. They are still holding the wheel.*

`90zx_behind.js:122 lgHold`

- *You get a shoulder under them before their knees go.*
- **The gauge hand**: I'm not to leave it. It's been going up since six.
- **The gauge hand**: It reads seven too many. It always has. They told me my gauge was broken.

`90zx_behind.js:124`

- **Inch** *(a note on screen)*: There are stars on the bottom of that house.

`90zx_behind.js:140 hhMeet`

- *The baby is asleep. Her brother is crying for her, into a brass tube.*
- **The mother**: They're not from the air office. You can stop, love.
- **The boy at the tube**: It's the only thing that gets an answer.
- **Beren**: How long did you have to do that?
- *The boy points up.*
- **The boy at the tube**: That's where the end of the tube used to be. Dad keeps moving it up.
- **The father**: Seven households. We pay for our air. It goes to the forge.
- **The father**: The law says you can't shut a household's shaft. So they wrote down that there aren't any.
- **Beren**: There's a regulator upstairs. Anybody can open it.
- **The father**: And a thing made of stone that shuts it again. It puts back whatever's written.
- **The boy at the tube**: I could shout. I know everybody's number.
- **Beren**: Down the pipes. And we ring them on the public side, where they'll have to hear it.

`90zy_golem.js:53 gmSet`

- **Inch** *(a note on screen)*: Seven new names. Nobody has rubbed them out.
  - or: Seven chalk numbers. PENDING THE HEARING.

`90zy_golem.js:58 talk`

- **?**: Number, please.
- ▸ *He says:* Who is behind EMPTY STORAGE?
- ▸ *He says:* No number
- **?**: Storage. It's empty. It says so on the door, and the door says so on the map.
- **?**: It was between eighteen and nineteen. I'd know the smell. Go on, read it.
- **?**: Open one and it'll come and shut it. Then it stands there, very pleased.
- ▸ *He says:* And the big lever?
- ▸ *He says:* Right
- **?**: The reset arm. Hold that down and they can do the rest from their side. But they'd only be numbers.

`90zy_golem.js:66 gmRead`

- *Eighteen. A wall. Nineteen.*
- *Sixteen, seventeen, eighteen. Then a wall. Then nineteen.*
- *It is a very thick wall. Whoever drew it took a lot of trouble over the shading.*
- **Beren**: I've had my arm in that wall. Up to the shoulder.
- **Beren**: The hatch comes out in the pipe kitchen. Or there's the lower lift, if you don't mind the bells.

`90zy_golem.js:89 gmStart`

- **Inch** *(a note on screen)*: It's slow. Open one end, let it come, then run for the other.

`90zy_golem.js:101 gmAi`

- **Inch** *(a note on screen)*: It'll shut that next turn. Break its arms first, if you can.
- **Inch** *(a note on screen)*: That whole row. Step up or down.

`90zy_golem.js:116 gmWin`

- *Seven bells. The attendant lets go of the valves. It rolls to the middle, and stands in front of them with its arms up.*
- *On the board, seven brass strips click over, one after another.*
- **The air clerk**: They've got names. It's given them their names back.
- *The bypass opens with a sigh that everybody in the city can feel in their teeth.*
- **The air clerk**: I can't put names. It never heard any. I can put chalk.
- *One to seven. PENDING THE HEARING.*
- *Far below, the forge loses its draught. Every lamp in the room leans over.*
- **The man at the forge**: Who has my air?
- **The man beside him**: It's gone back to the rooms, sir.
- **The man at the forge**: Then open the emergency draw.
- **The man beside him**: That takes it from the nearest room with anyone in it.
- **The man at the forge**: Yes.
- *Beren is already putting his coat on.*
- **Beren**: He's done that before.
- **Beren**: I'll get them up top, all seven. Then I'm going down there.

`90zy_golem.js:129 hhOut`

- **Inch** *(a note on screen)*: All seven. And a birdcage.

`90zy_golem.js:131 MAPS.hhrooms.onLoad`

- **Inch** *(a note on screen)*: It's empty storage. It finally is.

`90zz_a_seam.js:95 smBeat`

- **Inch** *(a note on screen)*: It hits twice. Once from him, once from the rock. Don't go back to that spot.

`90zz_a_seam.js:98 hurtMon`

- **Inch** *(a note on screen)*: Your swing's still hanging there. Turn round. Go on, don't look at it.

`90zz_a_seam.js:106 smTurn`

- **Inch** *(a note on screen)*: You weren't even looking. IT wasn't even looking.

`90zz_a_seam.js:110 f`

- **Inch** *(a note on screen)*: Now walk away like you don't care.

`90zz_a_seam.js:121 smSpawn`

- **Inch** *(a note on screen)*: Something's ticking. Several somethings.

`90zz_a_seam.js:127 talk`

- **?**: Nail, there. Tap it once and look at me instead.
- ▸ *He says:* What happens?
- ▸ *He says:* Later
- **?**: What always happens. It finishes. Everything finishes, down here. You just have to stop watching it.
- **?**: Tie your pick before you eat. Dov didn't. It had his sandwich, and then it had the table.
- ▸ *He says:* How do I get through?
- ▸ *He says:* I will
- **?**: It was propped shut for a reason, and the reason ticks. One tap on that wedge. ONE. Then turn your back.
- **?**: Six shoes before supper. That's what a hammer's for. Twelve was never right.
  - or: He's got a brass line under that forge. Catches what comes loose here, and sells it by the stroke.
- **?**: Built half the lake with it. I've a nephew in that nursery. I never know what to say about it.

`90zz_a_seam.js:131 useExit`

- **People of Hollowhearth**: Bells, or the bottom?
  - or: He's gone down already, your friend. Took the ore cage. Didn't ask what floor.
- ▸ *He says:* All the way down
- ▸ *He says:* Under the bells
- ▸ *He says:* Stay up here
- **People of Hollowhearth**: Nobody's ever pleased when they get there.
- **People of Hollowhearth**: Mind them. They breathe out.

`90zz_b_forge.js:93 foMangle`

- **Inch** *(a note on screen)*: Get off before the end! It goes UNDER there!

`90zz_b_forge.js:115 foFight`

- **Inch** *(a note on screen)*: He's behind a rail. His drive pins aren't. The brass ones, on the beds!

`90zz_b_forge.js:121 foShear`

- **Inch** *(a note on screen)*: That was the one he PAID for!

`90zz_b_forge.js:126 foAi`

- **Inch** *(a note on screen)*: The whole red bed, in two beats. Then the thin one, one bed on.
- **Inch** *(a note on screen)*: Sideways! If you back off, the second one gets you!

`90zz_b_forge.js:137 resolveTele`

- **Inch** *(a note on screen)*: The beds move on after. The pins go with them.
- **Inch** *(a note on screen)*: He's bent double! NOW!

`90zz_b_forge.js:146 foLaneTip`

- **Inch** *(a note on screen)*: You're standing under it. YOU'RE STANDING UNDER IT.

`90zz_b_forge.js:148 foHalf`

- **The Master of Seconds**: You two. Stay where you are.
- **People of the Anvil Deeps**: My name's on Thursday's.
- **The Master of Seconds**: I'll have it taken OFF Thursday's. STAY WHERE YOU ARE.
- *They run.*
- **The Master of Seconds**: Fine.
- *He lets go of the brake, and climbs over his own rail.*
- **Inch** *(a note on screen)*: Nobody's got the brake! The lever stops them. Or lets them go.

`90zz_b_forge.js:153 foGrate`

- *His back hits the grate. Over his head, something that has been held up all day by a brake stops being held up.*
- *He puts up his fist, and catches it.*
- **The Master of Seconds**: I've got it. Get out from— I've GOT it.
- **Inch** *(a note on screen)*: Carriage, on the right! Shove it under! Or hook him out. Or RUN.

`90zz_b_forge.js:171 f`

- **Inch** *(a note on screen)*: It's under! Now make him let GO!

`90zz_c_crew.js:5 talk`

- **?**: Buying, or lost?
- ▸ *He says:* Whose air is that?
- ▸ *He says:* What is the brass line for?
- ▸ *He says:* Lost
- **?**: Mine. I paid for it. Ask anybody how bright that nursery is.
- **?**: Waste. The mountain drops a second and I pick it up. Six shoes before supper. Twelve, if you can afford me.
- ▸ *He says:* And the board?
- ▸ *He says:* I see
- **?**: A private customer. Good weight, old gold. Mind the paint.
- **?**: I've started filling them. It's very quiet, isn't it? I can hear myself add.
  - or: They'd like to be paid, and then they'd like him tried. I've drawn up a list.
- **?**: Eleven weeks. I seal them so that nobody has to look.
- ▸ *He says:* Who pays you?
- ▸ *He says:* Good luck
- **?**: Ha. Oh, you meant it.
- **?**: A loaf? With a bite out of it? I can take a rubbing. I've a very soft pencil.
- ▸ *He says:* Send it to a baker. Tumbledown.
- ▸ *He says:* Not now
- **?**: It'll be on the next cage. I'll mark it urgent. I've always wanted to.
- **?**: Go! I'll get the others!
  - or: My sister painted those stars. This is what paid for the paint.
- **?**: It's the board I came for. Over there. I can read it from here, and I wish I couldn't.

`90zz_c_crew.js:10`

- **People of the Anvil Deeps**: A man with an envelope
- **People of the Anvil Deeps**: A woman with a ledger
- **People of the Anvil Deeps**: A man in an apron
- **People of the Anvil Deeps**: A woman with a ladle
- **?**: Try him! In front of everybody!
- **?**: I've brought my own chair for it.
- **?**: He can make payroll first. THEN we'll try him.
- **?**: Eleven weeks, at four and six. I've got it written down.
- **?**: I forged his railings. He's upstairs behind MY railings.
- **?**: I'm for trying him. I'm also for being paid.
- **?**: There's seven families upstairs eating soup. It's their air he was burning.
- **?**: Somebody hold my place. I want to be at the front for the shouting.

`90zz_c_crew.js:21 foTake`

- *It comes off the clip with a noise like a small bone.*
- *Every apprentice on the barge is on it. The boy you pulled clear is third from the top.*
- *Every apprentice on the barge is on it.*
- *There is something else on the clip, behind it. Brass, and thin as a leaf.*
- *On the back, a price. In the old weights of gold.*
- **The Master of Seconds**: Put that back.
- **The Master of Seconds**: Do you have any idea what a furnace costs to start again?
- **Tobin**: Four hundred and twelve. With the lining.
- **The Master of Seconds**: Four hundred and sixty. Lining's gone up.
- *Tobin takes out his catalogue, and looks at the date on the front of it.*
- **Tobin**: Oh.
- **The Master of Seconds**: It was to be an instant each. ONE. They'd not have noticed it gone.
- ▸ *He says:* You've seen the injury reports
- ▸ *He says:* Who is the customer?
- **The Master of Seconds**: ...I've seen the reports.
- **The Master of Seconds**: Somebody who needed a place to send a thing. I lent him my line. I didn't ask what the thing was.
- **The Master of Seconds**: I've seen the reports. Since.
- **The Master of Seconds**: It's a CONTRACT. It's on the board. The board goes in the hammers at six.
- ▸ *He says:* Not today
- ▸ *He says:* Fold it, and put it in your coat
- **Beren**: There's a hundred people up there who'd like to hear this. Don't stand still!
- *The Master of Seconds locks his fist around the brake.*

`90zz_c_crew.js:30 foAfter`

- *The carriage takes it. It says something, in timber, and goes on taking it.*
- *It comes down on nobody.*
- *It comes down the instant nobody is holding it up.*
- *Under the head there was a dent. It is exactly the shape of a workbench.*
- **The Master of Seconds**: I've had that up since six this morning.
- **The Master of Seconds**: You could have let it.
- *The public lift arrives. It has never held this many people.*
- **People of the Anvil Deeps**: TRY HIM!
- **People of the Anvil Deeps**: He can make payroll FIRST.
- **People of the Anvil Deeps**: ...And then try him.
- **People of the Anvil Deeps**: Come on, sir. Upstairs. Mind the step. You had it put in.
- *Behind the grate, something is still ticking. Not quite in time.*

`90zz_d_wire.js:32 rvLoad`

- **Inch** *(a note on screen)*: The plate. Under the last name. It's still hot.
- **Inch** *(a note on screen)*: It goes tick, and then it goes tick at the wrong time.

`90zz_d_wire.js:71 rvTry`

- **The narrator**: You leave it as it was.
- **Inch**: Two wires! One's the tower's. That one's asking him to sit. For the inspection.
- **Inch**: And the other one's been dug. With CLAWS. So when it says down, it isn't him that goes down.
- *It runs to the board. Nine tallies. Nine apprentices.*
- **Inch**: And our bell at home keeps telling them he sat. Oh, I hate it. It's CLEVER.
- **Inch** *(a note on screen)*: Names off. Then give it something else to push on.

`90zz_d_wire.js:74 rvUnder`

- *On the underside, almost worn away: a loaf, with a bite missing.*
- *Tobin sits down on the floor.*
- **Tobin**: That's mine.
- **Tobin**: I stamp it in the bottoms of my tins. I've always... it's just a silly mark.
- *This tongue is older than the town.*
- **Tobin**: I didn't know what to put there.
- **Inch**: That's off the bottom of Tobin's TINS.
- *It is older than Tobin. It is older than tins.*
- **Inch** *(a note on screen)*: The clerk upstairs has a pencil. Tobin should SEE this.

`90zz_d_wire.js:75 rvOffRow`

- **Inch** *(a note on screen)*: Nobody on it. Ha! Kneel THAT.

`90zz_d_wire.js:79 rvGo`

- **Inch** *(a note on screen)*: Get to the switch! Cut it when the anvil's got it. Not before!

`90zz_d_wire.js:85 rvCut`

- *The anvil has it. The wire back is open. Nobody answers.*
- *They ask the anvil again. It is an anvil.*
- *Then the whole weight turns round and goes home. Up the wire, up the tower, and out the other side.*
- **Inch** *(a note on screen)*: The plate! Under the last name. It's kept his NUMBER.

`90zz_d_wire.js:87 rvPlate`

- *The iron under the list is still hot. It has kept the shape of the last man's number.*
- *You lever it loose, and turn it face down.*
- *The number goes dark. The anvil stays dented.*
- *A long way away, something very old goes down on one knee.*
- *His jaw hits black glass. A tooth breaks.*
- *The metal is still cooling when a slit opens in it.*
- *It passes over the others.*
- *It passes over the board, and the wires, and the lights.*
- *It stops on your bare hand.*
- **Inch** *(a note on screen)*: Four what?
- **Inch** *(a note on screen)*: ...I don't think he likes you.

`90zz_d_wire.js:92 f`

- **Inch** *(a note on screen)*: What's it all DO, though? Try the tongue first.

`90zz_e_rest.js:10 berTalk`

- **Beren**: Go on. I'll keep them off the stairs.
- **Beren**: I've got a bag. Did you see? I've got a BAG.
- **Beren**: Any feather. I don't mind which.
- **Beren**: Listen. ...I've never heard it stopped.
- **Beren**: I finished my time a year ago. I've been looking for a respectable reason to tell Mum I'd like to go outside.
- ▸ *He says:* There's a cage going north
- ▸ *He says:* They'll need you here
- ▸ *He says:* Give me a minute
- **Beren**: She's packed. She packed in the SPRING.
- ▸ *He says:* What did she pack?
- **Beren**: They will. Seven families, and nobody who knows which pipe is which. ...They will, won't they?
- **Beren**: Then send me a feather. When you see one. I don't mind what it's off.

`90zz_e_rest.js:19 hyBag`

- *Shirts. A book of coastal birds. A drawing of a gull.*
- *At the very bottom, a piece of bread, carefully wrapped. It is addressed to the gull.*
- **Beren**: She thinks they'll be hungry.

`90zz_e_rest.js:25 frTalk`

- **?**: I put you down as pig iron. I hope that's all right.
  - or: It's all weighed. Mind the edges. You're the edges.
- **?**: It's stopped. The floor. Can I take these out of my ears?
- ▸ *He says:* You can
- **?**: Oh. ...Is that what I sound like?
- ▸ *He says:* We're trying to get north
- ▸ *He says:* Goodnight
- **?**: North. There's a cage. I've a diagram.
- ▸ *He says:* Show me

`90zz_e_rest.js:27 hyClerk`

- **The freight clerk**: The old cage line. It's been shuttered to passengers since the rockfall at Wolfgate.
- *You reach for your pack.*
- **The freight clerk**: Passengers.
- **The freight clerk**: You lot have just bought a very large quantity of scrap.
- **Inch** *(a note on screen)*: Beren's over there. Looking at us like a dog at a door.

`90zz_e_rest.js:74 talk`

- **?**: Something came up on the cage for you. It was round a loaf. We ate the loaf. I hope that's all right.
- ▸ *He says:* Thank you
- **?**: There's a bed in the middle house. You don't have to say anything about it.
- ▸ *He says:* Why are there two handles?
- ▸ *He says:* What do we owe you?
- **?**: Smoke. You go out on your belly, and it's where your hand is. You don't have to be clever.
- **?**: For what?
- **?**: Soup?
- ▸ *He says:* What do you need doing?
- ▸ *He says:* Please
- **?**: Nothing. We're all right.
- ▸ *He says:* Nothing at all?
- ▸ *He says:* Then soup, please
- **?**: ...You could sit down? If that's a help?
- **Inch** *(a note on screen)*: Nobody wants ANYTHING. Is it a trap?
- **?**: There. Mind, it's hot. That's the only thing wrong with it.
- **?**: That's your letter, isn't it? I've never had a letter. I've had a lot of notes.
  - or: Nobody's asked me to carry anything. I don't know what to do with my arms.
- ▸ *He says:* How is the bag?
- ▸ *He says:* Sit down, Beren
- **?**: I've looked in it eleven times. The bread's fine.

`90zz_e_rest.js:88 hyChute`

- **People of Hemmer's Rest**: That's not slag.
- *A slip of brass comes spinning out of the chute. A claw has pressed four dents into it.*
- *Under the fourth there is a strip of paper. You know the writing. It was on your parcel.*
- *"I have the rest of your letter."*
- **Inch**: He says FOUR like that. And then he writes THIS like that.

`90zz_e_rest.js:90 hyWrap`

- *It is a loaf wrapper. Tobin has drawn his mark, very large, and gone round part of it twice.*
- *Inside the bite he has put one tooth. The rubbing had missed it.*
- **Inch**: How does he KNOW that?

`90zz_e_rest.js:92 hyCover`

- *There is something on the cage for you. It is the inside cover of a book of coastal birds.*
- *"Could you bring me a feather?"*

`90zz_e_rest.js:121 hyBoard`

- *You turn the strip of paper over. It has a postal seal. The date is from the last week of the old calendar.*
- *The bag got wet, and the letter came apart at the fold. Half of it went north with an inspector. He was after the four.*
- *The parcel waited at the station. Nobody ever called for it.*
- *Inch reads the invitation again.*
- **Inch**: He could be lying.
- ▸ *He says:* Yes.
- **Inch**: Are we going anyway?
- ▸ *He says:* I'd quite like my sheep.
- **Inch**: It's gone red.
- *You are weighed. Beren is weighed. The bag is weighed separately.*
- *You are weighed, and labelled, and shut in.*
- *North, through blue ice. An emergency lamp goes by, and lights something just above the roof.*
- **The narrator**: It is over you now.
- ▸ *He says:* Look up
- ▸ *He says:* Keep your head down
- **The narrator**: A shovel. Beautifully preserved.
- ▸ *He says:* Breathe
- **The narrator**: You have seen it before. You were on the other side.
- **The narrator**: Six feet. Whoever it was had six feet to go.
- ▸ *He says:* It is behind you
- **The narrator**: It goes over. Whatever it was, it had a handle.
- ▸ *He says:* Go on

`90zz_f_ember.js:151 talk`

- **?**: Shh. Selling.
  - or: Everything here has been refused by a dragon. You won't find a better reference.
- ▸ *He says:* What's next?
- ▸ *He says:* Not today
- **?**: Pipe. Then more pipe. The good things come in the morning, when they've cooled.
  - or: Pipe.
  - or: Forty to forty-three. One owner.
- **?**: The tears of the last god. Set in silver. Forty gold.
- ▸ *He says:* They look like brass
- ▸ *He says:* What was he crying about?
- ▸ *He says:* No thank you
- **?**: They are brass. He was a very practical god.
- **?**: Nobody's ever asked. ...I'll say the prices.
- **?**: I felt it weep, in my hand. It was warm.
- ▸ *He says:* It was very recently on fire
- ▸ *He says:* I'm glad
- **?**: So is anybody, when they weep.
- **?**: He spits, it drops in the wet, it goes round. Two for a gold.
- ▸ *He says:* Two, please
- ▸ *He says:* And the silver ones?
- ▸ *He says:* No thanks
- **?**: Mind. That one's still cross.
- **?**: Same ones. He puts a hat on them.
- **?**: Somebody opened the sluice. I've narrowed it down to me.
  - or: Hot water's out at the top of the hour. All of it. I shout first.
- ▸ *He says:* Did you shout?
- ▸ *He says:* Good night
- **?**: I thought about shouting.
- **?**: I've put the tent up. Inside.
- ▸ *He says:* There's a sky out here
- ▸ *He says:* Very wise
- **?**: I've seen it. On the whole I think the span is excessive.

`90zz_f_ember.js:183 ebFirst`

- *You have spent the last mile imagining a wasteland.*
- *There is a queue.*
- *There is a notice, apologising for the length of the queue.*
- **Inch**: I like it here.

`90zz_g_lots.js:66 ebNight`

- *In the night, somebody opens the sluice.*
- *Two boys. They have lost the scraps, their shoes and most of their confidence.*
- **Grell**: Where's my coat?
- **Sella**: On the boy.
- **Grell**: He's got a brother.
- *Sella takes off her coat.*
- *In the morning Grell has a bucket of hot water. He is trying to shrink his coat to fit the smaller one.*
- *Sella watches for several minutes. Then she goes to get a needle.*
- **The bath attendant**: Lost property. That one's a lady's. Don't be difficult about it.
- **The two boys of the runoff**: It's got pins in.
- **The bath attendant**: Eleven pins. I want eleven back. Say it.
- **The two boys of the runoff**: ...Eleven.

`90zz_g_lots.js:72 ebMiner`

- **?**: You missed it. ...You've a face like you'd have wanted to see it.
  - or: I'm forty to forty-three. It's only a box.
- ▸ *He says:* What was in it?
- ▸ *He says:* Can I see?
- ▸ *He says:* Good luck
- **?**: He's not collected it yet. Quick.
  - or: Before he starts, then.

`90zz_g_lots.js:75 ebSale`

- **?**: Forty to forty-three. One owner.
- *He tips it out. Bent spectacles. A blue cup. A badge.*
- *A post inspector, named Orris. Two holes, clean through.*
- **Inch**: That's the same as the holes in your PARCEL.
- **The ash miner**: I know the vent. Every few years he clears the front of his shelf. Last time a whole dining room came down.
- **The ash miner**: This week it's one bag. One thing at a time.
- *One thing at a time, so that somebody would notice.*
- **Inch**: He's laying a trail. Is it for us?
- **Inch**: It is, isn't it.
- ▸ *He says:* I expect so.
- ▸ *He says:* It might be for somebody else
- **The auctioneer**: Sold! It goes in the book. The archive's burned down twice, so we keep another at the baths.
- **The auctioneer**: Nobody's managed to set fire to the deep end.

`90zz_h_baths.js:76 tubAtt`

- **?**: It bends. It's only a knee. ...You asked, this time. You did ask to come in.
  - or: I've burnt the towel. It kept trying to get up.
- ▸ *He says:* Did you get your pins?
- ▸ *He says:* Good night
- **?**: Ten. I'm not angry. I'm just going to keep saying it.
- **?**: You're not in the queue.
- ▸ *He says:* We need a bed
- ▸ *He says:* What is the queue for?
- **?**: It's for the baths. We've apologised about it.
- **?**: We've a barn. The hot pipe goes through it. Mind the two boys, they fish the runoff all night.
- **?**: The end one's yours tonight. Copper. It's paid for.
- ▸ *He says:* Who paid?
- ▸ *He says:* Thank you
- **?**: It was in the tin. It was still hot.

`90zz_h_baths.js:81 tubClerk`

- **?**: Lot forty-two. I drew it before he cleaned it. People will clean things.
- ▸ *He says:* Can I see?
- ▸ *He says:* In a minute

`90zz_h_baths.js:166 tubBook`

- **The weighing clerk**: Lot forty-two. That's how it came in.
- *Behind the pin, folded four times, there is some paper. She has been using it to keep her place.*
- *"...and if you go on shaking hands with every sick person we come across I am going to sew them to your cuffs. A."*
- *Sister Ashlow asks for his glove. She turns back the seam.*
- *She takes a needle out of her sleeve and ties one knot. It is the one in every finger.*
- **Sister Ashlow**: I don't remember any of it.
- **Sister Ashlow**: I was hoping it was somebody who was going to turn out to be rich.
- **Sister Ashlow**: Did you know?
- *You trace the seam of the glove, and post it to the shrine.*
- *The answer is a row of the same knots, and a demand for the rest of her stationery.*

`90zz_h_baths.js:174 tubOffer`

- *After dark. The water in the end bath is going round.*
- *Then it stops, and goes round the other way.*
- *A claw puts something down in the reflection. A brass collar. There is a row of scratches under the lip.*
- **Inch**: That's OURS. That's off the CLOCK.
- **The eye over the tower**: Leave the handprint on the glass. Take your town home.
- *A plate comes up through the water. It has a hollow for a palm, and a column of tiny marks.*
- *You have seen it before, at the forge. This is where the sailors' names ought to be. The brass is clean.*

`90zz_h_baths.js:177 tubAsk`

- **The eye over the tower**: It is a very good offer.
- ▸ *He says:* What happens after tonight?
- ▸ *He says:* Where are their names?
- ▸ *He says:* Show me the price.
- *A hooked nail draws a circle in the steam. Then it draws it again. And again.*
- ▸ *He says:* And after that?
- **The eye over the tower**: You would not notice. Nobody does.
- **The eye over the tower**: I took them off. I thought you would prefer it.

`90zz_h_baths.js:179 tubPrice`

- *You roll the edge of your seal along the rim.*
- *One bolt slides home. A second one stays out.*
- *You lay your wrist in the hollow. Beside it is a needle, marked ROLL OF TURNS. It does not move.*
- *Something else does.*
- *A red thread, feeling its way along the tiles. Toward the copper badge on the attendant's apron.*
- *It wants a little more weight than you have given it.*
- ▸ *He says:* Lift clear
- ▸ *He says:* Press down

`90zz_h_baths.js:190 tubTalk`

- **The bath attendant**: Private baths cost extra.
- **The bath attendant**: If you want to use my hand, ask.
- *You cannot look at her. You had been trying to work out whether it was small enough.*
- *She shows you where it went. All the way to where she would have been.*
- *She turns the plate over, with the tongs.*
- *Under the rim there is a groove. It runs round to a second name.*
- *Press a seal in there, and the order stays alive, even with the old line cut. It takes what is missing from the next name along.*
- **Inch**: So he needs somebody who goes everywhere. To sign for it.
- **Inch**: That's YOU. You go everywhere.
- **Inch**: Are you going to tell him no?
- ▸ *He says:* Not yet. Let him expect me.
- **Inch**: Oh. Oh, that's SNEAKY.
- *You take your seal out of the bridge, and put it in your pocket.*

`90zz_i_bellow.js:114 talk`

- **?**: Not now. {Math.ceil(BW.left)}.
  - or: It shivers before it goes. Rings, if it's far off. When it goes to LACE, I put my spoon down.
- ▸ *He says:* And the number?
- ▸ *He says:* Is it good soup?
- ▸ *He says:* I'll mind mine
- **?**: How long we've got. I've been wrong once. That's why the stove's new.
- **?**: I've never noticed.

`90zz_i_bellow.js:115`

- **?**: He used to make somebody else carry it. Whatever it is. Now he does it lying down, and we get the rest.
- **?**: I can do a guy rope in my sleep. I did, Tuesday.
- **?**: I sleep in the end bunk. I don't turn over.
- **?**: Nine moves. I've unpacked once.
- **?**: The drake's hungry, that's all. It isn't personal. It ate a shovel.
- **?**: You smell of baths.

`90zz_i_bellow.js:116 talk`

- **?**: I've been up. I sat outside his door a day and a night.
- ▸ *He says:* Did he come out?
- ▸ *He says:* Good
- **?**: I heard him mending something.
- **?**: They put the houses on SKATES.
- ▸ *He says:* Do you like it?
- ▸ *He says:* Mind the crack
- **?**: I'd want a wall behind me. But I'd want it to come along.

`90zz_i_bellow.js:118 bwFore`

- **?**: It's a lunge and then it's another lunge. Everybody dodges the first.
- ▸ *He says:* And the second?
- ▸ *He says:* Any weakness?
- ▸ *He says:* I'll be back
- **?**: It goes for where you dodged TO. White line down the ribs. When you see that, don't be where you are.
- **?**: Those vents with lids on have gone cold. They suck. Open one, fetch it over the top, and it can't get its breath.
- **?**: Well. That's a lot of stew.
  - or: It'll be back when it's hungry. So will we.
- **?**: Take a hook. A falling cage can tear a climber in half. This'll pull a hot brass fitting free, and nobody has to put a hand on it.
- ▸ *He says:* Which way up?
- ▸ *He says:* Thank you
- **?**: Path's long and you can see. Slide's short and you can't.

`90zz_i_bellow.js:141 bwEat`

- *The huts stand on runners.*
- *A woman lifts a spoonful of soup, and looks at the top of it.*
- **A woman with a spoon**: Nine.
- *Everybody has lifted their bowl. You are the only one who has spilled anything.*
- **The forewoman of the Bellows**: Nine times in thirteen days. He braces himself, up there, and it opens down here.
- **The forewoman of the Bellows**: That's my bunks, over that crack.
- **The forewoman of the Bellows**: And that's my hooks, that'd shift them. On the sled. With THAT.
- **Inch**: I've got a really good feeling about staying here.

`90zz_i_bellow.js:179 bwFight`

- **Inch** *(a note on screen)*: Wide and slow, first. Then it aims at where you went!

`90zz_i_bellow.js:187 bwCross`

- **Inch** *(a note on screen)*: It's swallowed the cold! Stand there and let it TRY!

`90zz_i_bellow.js:213 resolveTele`

- **Inch** *(a note on screen)*: White line! It's after the square you're ON. Move AGAIN!

`90zz_i_bellow.js:218 hurtMon`

- **Inch** *(a note on screen)*: It wants to go! Let it, if you like. Or don't.

`90zz_j_crown.js:70 cwnGust`

- **Inch** *(a note on screen)*: The rags are up! Get BEHIND something!

`90zz_j_crown.js:83 cwnLook`

- *The smoke blows apart.*
- *A great many chairs. Nobody down there is moving, and one of them is breathing.*

`90zz_j_crown.js:86 talk`

- **A furnace beetle**: It has gone back for another one.
- **A furnace beetle**: It has one rivet. It holds it up.
- ▸ *He says:* Take the rivet
- ▸ *He says:* Leave it
- **A furnace beetle**: It seems relieved.

`90zz_j_crown.js:89 cwnFall`

- **Inch** *(a note on screen)*: The beetles have all gone off to one side. I'd go where the BEETLES went!

`90zz_j_crown.js:114 cwnFork`

- *One pipe in, two out. The one to the baths is still wet.*
- ▸ *He says:* Turn it to the slide
- ▸ *He says:* Leave it
- *It creeps back the moment you let go.*
- ▸ *He says:* narr
- ▸ *He says:* Wedge it with the rivet
- ▸ *He says:* Hold it there and think
- ▸ *He says:* Let go of it
- *You can't stand here all day. Something small and iron would do it for you.*
- ▸ *He says:* Go and look

`90zz_j_crown.js:123 cwnKnock`

- *The iron is as warm as a teapot.*

`90zz_k_heart.js:109 hrtCome`

- *A hundred chairs, round a bowl of black glass. There is somebody in all of them.*
- *Some have cushions. Someone has put spectacles on a child.*
- *It is hard to say how big he is.*
- *Then he moves a wing, and there is a house behind it.*
- *You know the broken tooth. You know the glass behind the grate, too. It belongs to a town.*
- ▸ *He says:* You said four.
- **The eye over the tower**: You were the fourth through the door.
- ▸ *He says:* Were you there?
- **The eye over the tower**: The other three looked up.
- ▸ *He says:* Why the chairs?
- **The eye over the tower**: They were standing when I found them.
- ▸ *He says:* Who does the mending?
- *He folds one claw out of sight.*
- ▸ *He says:* About your offer.
- **The eye over the tower**: You used a knee. I have provided a better surface.
  - or: You took your hand away. Have you reconsidered?
- ▸ *He says:* Put your hand in it
- ▸ *He says:* Put the hook in it
- **Inch**: NOT the HAND! You've got a HOOK! That is what the HOOK is FOR!
- ▸ *He says:* Put the hook in it
- *You put the iron end of the hook in the hollow.*
- ▸ *He says:* Hold on

`90zz_k_heart.js:119 hrtGrip`

- *He closes his fist on it. You pull.*
- *Something in his chest comes half an inch out of its socket.*
- *Every chair in the bowl rattles.*
- *Then the furnace goes white.*

`90zz_k_heart.js:123 hrtBack`

- **The eye over the tower**: Again? You could have sat down.

`90zz_k_heart.js:135 hrtFight`

- **Inch** *(a note on screen)*: The hook's stuck till that grate shuts! Make it SHUT!

`90zz_k_heart.js:137 hrtShut`

- **Inch** *(a note on screen)*: It's SHUTTING! Get up there and HAUL!

`90zz_k_heart.js:142 hrtAi`

- **Inch** *(a note on screen)*: AGAIN! The bit that was safe ISN'T! Go where he's just been!
- **Inch** *(a note on screen)*: Cold vents! Open one, and stand so he breathes ACROSS it! Or get behind a rib!

`90zz_k_heart.js:152 resolveTele`

- **Inch** *(a note on screen)*: That rib's GLOWING. It won't hide you now!

`90zz_k_heart.js:161 hurtMon`

- **Inch** *(a note on screen)*: That's just HIDE! There's plenty more HIDE! The HOOK!

`90zz_l_pulse.js:21 hrtFree`

- *The whole cradle comes out at once, jaws and all, and you sit down with it in your lap.*
- *Tumbledown's hour. It is still running.*

`90zz_l_pulse.js:24 hrtDown`

- *Then a breath, a very long way up. You have heard it before. On the quay. Under the mountain.*
- **The eye over the tower**: West.
- *He sends it west. Outside, an empty slide goes off like a cannon.*
- *So it comes down on him.*
- **The eye over the tower**: Oh, no. Not kneeling.

`90zz_l_pulse.js:26 hrtStart2`

- **Inch** *(a note on screen)*: It's not him doing that! Get that thing OUT of him! Pins, hinge, chain, ANYTHING!

`90zz_l_pulse.js:33 hrtAi2`

- **Inch** *(a note on screen)*: They hit where the RED is! Work on a different one! Keep MOVING!
- **Inch** *(a note on screen)*: ALL of it! Get behind a rib! The blue bits!

`90zz_l_pulse.js:52 hrtOut`

- **Inch** *(a note on screen)*: He's still going for the HOOK!

`90zz_l_pulse.js:66 hrtStill`

- *He lies still.*
- *You wait. You are counting, and nobody has told you to.*
- *Under the iron, something small knocks. Once, not very well.*
- *Then nothing, for a long time.*
- *Then two more.*
- **Inch**: Is that his? Has he got his OWN one?
- *He has. Nobody had needed it to do anything.*
- **The eye over the tower**: He used to make me kneel.
- ▸ *He says:* Is that why you swallowed the Heart?
- **The eye over the tower**: For the second turn.
- *He looks down at his chest.*
- **The eye over the tower**: I liked having two.
- ▸ *He says:* And the men on the quay?
- ▸ *He says:* Pick up the collar

`90zz_l_pulse.js:68 hrtCollar`

- *It is lighter than you expected. There is a row of scratches under the lip.*
- ▸ *He says:* You could have asked us for the stone.
- **The eye over the tower**: I could have eaten you, and kept it.

`90zz_l_pulse.js:73 hrtRoll`

- *He rolls onto his other side. There is a rack of umbrellas under him.*
- *You hold up the piece of letter. There is a drawing on the back.*
- **The eye over the tower**: Which one's me?
- ▸ *He says:* The one with the hat.
- *A curl of smoke climbs out of the broken tooth.*
- ▸ *He says:* Where is the man who wore the badge?
- **The eye over the tower**: Third one. Behind the umbrellas.

`90zz_l_pulse.js:75 hrtEnd`

- *His coat is buttoned wrong. One hand is over the lock of a leather case.*
- *His is the only chair that faces the door.*

`90zz_m_home.js:36`

- **Old Wick**: It's four minutes slow. So am I. It's never been a better clock.
- **Old Wick**: I did both sides of the road. Somebody had to.
- **Dimble**: —and the turnip said, "That's not my hat." There. All WINTER I waited to finish that.
- **Dimble**: Do you want to hear it again?
- **Snout**: There's a rota now. I'm on it. I'm OFF it at eight.
- **Snout**: She goes round eight times. I counted. I wasn't asked to.
- **Pebble**: Turnip ate a sleeve. A long one. It was somebody's from a mountain.
- **Pebble**: You're allowed to be up late if you're on the watch. I asked.

`90zz_m_home.js:38 n.talk`

- **?**: It's four minutes slow. So am I. It's never been a better clock.
- **?**: I did both sides of the road. Somebody had to.
- **?**: —and the turnip said, "That's not my hat." There. All WINTER I waited to finish that.
- **?**: Do you want to hear it again?
- **?**: There's a rota now. I'm on it. I'm OFF it at eight.
- **?**: She goes round eight times. I counted. I wasn't asked to.
- **?**: Turnip ate a sleeve. A long one. It was somebody's from a mountain.
- **?**: You're allowed to be up late if you're on the watch. I asked.

`90zz_n_case.js:179`

- **?**: Worn away. Somebody very large leans on this one.
- **?**: A question mark. He has gone over it twice.
- **?**: Two names, one on top of the other. You can't read either.
- **?**: That isn't a name. You write it down anyway.

`90zz_n_case.js:203 cseWakeHim`

- *You take off your boot.*
- *There is a folded paper in the toe of it. There is a petal in the paper.*
- *There is a folded paper in the toe of it. The watchman's request, in your own hand.*
- *Inside the fold, where the petal lay against it, somebody has written a line. It is Ashlow's hand.*
- *"Wait longer than you think."*
- *For a moment you have to sit down.*

`90zz_n_case.js:207 csePut`

- *You put the petal against his sleeve.*
- ▸ *He says:* I can go, if you like.
- **Inch**: That's mine! That's what I said to YOU.
- ▸ *He says:* It worked.

`90zz_n_case.js:227 cseSay`

- *A piece of soot settles on the tip of his nose, and stays there.*
- ▸ *He says:* I don't know if you can hear me.

`90zz_n_case.js:240 cseWake`

- *The first breath sends soot into both your faces.*
- **?**: Where are the four?
- ▸ *He says:* I think I was one of...
- *Orris looks at you.*
- ▸ *He says:* Continue
- **?**: Oh, hell.
- *He wipes the soot away with the heel of his hand.*
- **?**: You were supposed to wait for me.
- ▸ *He says:* I did. Just now.

`90zz_n_case.js:249 cseCase`

- **?**: It's a survey. It says what's standing on the Clock. It was for the four of you.
- ▸ *He says:* What happened?
- **?**: I missed you by one departure. Then the dial came apart, and I had my hand on the lock.
- ▸ *He says:* Continue
- **The eye over the tower**: I found him. I took the case. I was careful.
- ▸ *He says:* Continue
- *The strap has been torn off.*
- ▸ *He says:* Continue
- **The eye over the tower**: It had a blank side. I put down the last thing I saw up there.
- ▸ *He says:* Turn it over
- *Four people on the dais. A long blade, starting down behind them.*
- ▸ *He says:* Continue
- *A great bright hand, reaching after the fourth as the world broke apart.*
- ▸ *He says:* Continue
- **The eye over the tower**: I watched him stop you. I never saw what you meant to cut.
- ▸ *He says:* I don't remember.
- *Orris looks at the plate, and not at you.*
- ▸ *He says:* What's this underneath?
- *An older engraving. Worn brass goes back to the tower, under a sea no boat can cross.*
- ▸ *He says:* Continue
- **The eye over the tower**: I want somebody to walk into his house who has never once had to ask him for a turn.
- ▸ *He says:* Do you mean me?
- **The eye over the tower**: It is a short list.
- ▸ *He says:* Continue
- **?**: You'll have to sign for it.
- ▸ *He says:* Offer him the seal
- *Orris snaps the case shut.*
- ▸ *He says:* Continue
- **?**: You signed the last one from upstairs.
- ▸ *He says:* The last what?
- *A loose page has fallen out. The hearing was in Saltstair. The first witness was nine years old.*
- ▸ *He says:* Continue
- *The surname beside hers is the one on his badge.*
- ▸ *He says:* Hold it out to him
- *He puts it away without reading it.*
- ▸ *He says:* Continue
- **?**: I'll keep the plate. I'll deliver it myself, in front of a roomful of people.
- ▸ *He says:* All right.

`90zz_n_case.js:268 cseTell`

- **Inch** *(a note on screen)*: There's NAMES on them! On the BACKS! Any of them! I'll remember, you write!

`90zz_n_case.js:278 cseNames`

- *By the last ring you have sixty-one names. The rest have worn off, or were never known.*
- *Sister Ashlow takes the list. She knows people who can move the Still.*
- *The list goes to Sister Ashlow. She knows people who can move the Still.*
- **Inch**: I've got the other one. I LEARNED it.
- **Orris**: The chairs stay where they are until somebody comes. I've told him so.
- **The eye over the tower**: He has told me so.

`90zz_n_case.js:311 talk`

- **Orris**: Give me a moment.
- **Orris**: What day is it?
- ▸ *He says:* It has been two hundred and forty years.
- ▸ *He says:* Later than you think.
- *He looks at the lock of the case for a while.*
- ▸ *He says:* Continue
- **Orris**: Then I'm late.
- **Orris**: In front of a roomful of people. That's how it says to do it.
  - or: There ought to be a form for this.
  - or: My coat's done up wrong. Nobody said.
- **Porters and the woman with string**: Sister Ashlow sent us. Nobody gets lifted until everybody's got a tag.
  - or: He holds the string for me. He's ever so careful.
- **Porters and the woman with string**: It has to take a chair with somebody in it, and not tip them out.
- **Porters and the woman with string**: Thirty-one feet to the first bend. We're putting a lift in. He asked if he could HELP.

`90zz_n_case.js:330`

- **?**: Thirty-one!
- **?**: Go round him!

`90zz_o_lift.js:100 talk`

- **?**: It says noon. We all heard it say noon.
- ▸ *He says:* And is it?
- ▸ *He says:* Good
- **?**: Depends which of us you ask.
- **?**: Not now. It's got to go in straight.
- **?**: There's an old junction under the Wolfgate. I'll take you that far.
- ▸ *He says:* And then?
- ▸ *He says:* We're ready
- ▸ *He says:* Not yet
- **?**: It stops for people now. We had to make a rota.
  - or: There's a lift. Nobody's ever caught it.
- **?**: Sit on the ore. Not on the brass.
- **?**: Mind the chain.
- **?**: It's still going. I've stopped looking at it. That's how you know.
- **?**: That lift's never stood still. Not for anybody.
- ▸ *He says:* What have they tried?
- ▸ *He says:* We've brought it something
- **?**: Hooks. Longer hooks. Crew Seven tried shouting.

`90zz_o_lift.js:103 bwFore`

- **?**: It keeps time. Eleven pits have written to say it's the wrong time.
- ▸ *He says:* What did you say?
- ▸ *He says:* Good luck
- **?**: That they're all wrong together now. It's a start.
- **?**: Don't talk to me. Talk to me when it's in.

`90zz_o_lift.js:120 jncSeat`

- *It can keep distant machines in step. It cannot make their owners agree.*
- **People of the Bellows**: That's noon, then.
- **People of the Bellows**: That's YOUR noon.

`90zz_o_lift.js:186 jncLine`

- *They ship you with the ore. Nobody has ever asked the ore for a ticket.*
- *The rock goes by black. Then it goes by blue.*
- **Inch**: That's the Wolfgate. We're UNDER it.

`90zz_o_lift.js:237 jncBrake`

- *The lift has never stopped. The hooks scrape past it.*
- **People of the Bellows**: That's all anybody's ever seen it do.
- *The Heart beats. The lift goes up one tooth, and stands still.*

`90zz_o_lift.js:253 jncRise`

- *The hooks hold. The floor goes away.*
- *Old ice. The post is still in it.*
- **Inch**: That's the counterweight? That's PARCELS.
- **Orris**: I can hear feet.

`90zz_o_lift.js:260 o.onLoad`

- **Inch** *(a note on screen)*: A bell. An actual bell. We're up.

`90zz_o_lift.js:303 jncTrail`

- *The bell goes at six. You hear it from the ridge.*
- *There is a row of small boots outside the school. All of them are wet.*
- *Going this way, the mittens get bigger.*
- *You have spent a season taking the long way around a distance you can now cross in a few days.*

`90zz_o_lift.js:309 useExit`

- *Over the ridge, past the school, and then the mittens. You know it now.*
- ▸ *He says:* Follow the mittens home
- ▸ *He says:* Walk it
- ▸ *He says:* Not yet

`90zz_o_lift.js:320 jncClimb`

- *Orris will not put the case down to climb. It takes a while.*
- *Four rungs from the top, it stops being winter.*

`90zz_o_lift.js:324 loadMap`

- *You have spent a season taking the long way around a distance you can now cross in a few days.*

`90zz_p_supper.js:376`

- *She has two bowls of stew. There is room on the rim.*
- ▸ *He says:* Sit down
- ▸ *He says:* Not yet

`90zz_p_supper.js:380 wt`

- **?**: He slept right through it. Nobody liked to wake him. It's tonight.
  - or: It's at seven. I've got my nail.
- ▸ *He says:* Sit with her until seven
- ▸ *He says:* Not yet

`90zz_p_supper.js:381`

- **?**: You can hold the lamp.

`90zz_p_supper.js:384 n.talk`

- **King Grubnose**: We are resting Our knees. They were in all the lifting.
- *She has her hand out. She doesn't say what for.*
- ▸ *He says:* Give her the Hour-Stone
- ▸ *He says:* Not yet
- **Tess Ratchet**: Mind your head on the dial.
- **Tess Ratchet**: Well? Is it still going?
- **Marigold**: I heard it strike. I dropped a whole tray. Worth it.
  - or: You're back. Your bed's made. It's been made for weeks.

`90zz_p_supper.js:424 sppFrame`

- **Orris** *(in passing)*: I'll want a table. A long one.
- **King Grubnose** *(in passing)*: Hup. And out from the knee.
- **Inch** *(a note on screen)*: He's GOOD at it.

`90zz_p_supper.js:465 sppSeat`

- *Tess seats the Hour-Stone.*
- *She holds out her hand for the old collar.*
- ▸ *He says:* Give her the collar
- *The little slip from your boot comes out with it. The girl knows it.*
- **The girl on the step**: That's what my dad says.
  - or: That's how my dad folds things.
- *She points to the three boxes on the other paper in your hand.*
- **The girl on the step**: Did you get them too?
- ▸ *He says:* Yes
- *You start to say yes.*
- ▸ *He says:* Show me how to file the edge of a mark. Without scratching the one beside it.

`90zz_p_supper.js:474 sppShow`

- **The girl on the step**: That's my dad's. Something's bent it.
- **The girl on the step**: You go along it. Slow. You're not cross with it.
- **The girl on the step**: The one next to it's my great-grandad.

`90zz_p_supper.js:506 sppFiled`

- **The girl on the step**: You got my great-grandad.
- **The girl on the step**: He won't mind. He's dead.
- **The girl on the step**: You didn't touch my great-grandad.
- *She runs her thumb down it. It doesn't catch.*

`90zz_p_supper.js:510 sppCollar`

- *Tess turns the collar home.*
- *Under the dial, the second man gets up and walks with the first.*
- **Tess Ratchet**: It's four minutes slow. It's allowed.
- **The girl on the step**: I'm on at seven.

`90zz_p_supper.js:519 sppTurn`

- *The girl bends over the lip with a blunt nail.*
- *Her mark is considerably bigger than anybody else's.*
- **The girl on the step**: That's so they can find it.
- **The watchman**: Take the edge off. Or it'll have the next one's sleeve.
- *She looks at the scratches you made. She goes slower than you did.*
- *He does the first inch. She does the rest.*

`90zz_p_supper.js:523 sppHand2`

- **The watchman**: Eight times round. Not eighteen.
- **The girl on the step**: I KNOW, Dad.

`90zz_p_supper.js:532 sppStew`

- **Nell**: You said supper.
- *She gives you the colder bowl.*
- ▸ *He says:* Eat it
- **Nell**: It was hot at seven.

`90zz_p_supper.js:545 n.talk`

- **Quill**: Mine goes underneath.

`90zz_p_supper.js:548 talk`

- **Orris**: It is a good inn. You can hear the clock from it. You could.
- **Orris**: Two tables. It'll do.

`90zz_p_supper.js:555 sppTable`

- *Quill unrolls a freight map.*
- **Quill**: Every line there is. Some of them say TEMPORARY.
- *Orris lays the survey over it.*
- **Orris**: Look where it says TEMPORARY.
- **Quill**: That's a whole district.
- **Orris**: It was temporary when he wrote it.
- **Quill**: And that's a market.
- **Orris**: A hundred miles of road.
- **Quill**: I've WALKED that road.
- *You turn to the little girl's testimony.*
- *The spoon catches the edge of the bowl. Your hand is shaking too hard to eat.*
- *Nell takes the page away from you, and sets it face down.*
- **Nell**: Finish that while it's warm.
- *It is cold.*
- ▸ *He says:* Keep it there
- *She swaps it for hers.*
- ▸ *He says:* Eat

`90zz_q_vale.js:75 talk`

- **The boy with the apple, his sister and their dog**: She always gets it.
  - or: Watch this. No, wait. Now.
- **The boy with the apple, his sister and their dog**: I've got it. I've got ages.
  - or: Don't help.
- *He does not look at you. He is looking at the apple.*

`92e_btstart.js:8`

- **fighter**: Shoves, slams, stands in front
- **ranger**: Either line, from the back
- **rogue**: First strikes and stolen turns
- **tiefling**: Hexes, fire and swapped places

`92g_cellar.js:10 btLanding`

- ▸ *He says:* Go down to the Rat King
- ▸ *He says:* Go down
- ▸ *He says:* Not yet

`92j_world.js:17 gameOver`

- ▸ *He says:* Fight again
- ▸ *He says:* Not yet
- ▸ *He says:* Take it back
- ▸ *He says:* Let it go

`92m_first.js:20 btHeroTurn`

- *She hooks the clasp from behind. The brass fist opens.*
- **The bandit with the brass fist**: My HAND! Leave it! Leave it, GO!
- *You watch your own boot plant itself in the mud. That step was his.*
- *On the cart behind him, a girl is leaning out with the butt of a whip.*
- **The girl on the cart**: Psst. Me first.

`92n_below.js:4 windPrompt`

- ▸ *He says:* Go in
- ▸ *He says:* Not yet

`92n_below.js:14 enterHolePrompt`

- ▸ *He says:* Go in
- ▸ *He says:* Not yet

`92n_below.js:20 tutCrack`

- *Under the hatch, the cellar floor is split open. The air above the crack does not move at all.*
- **Inch**: That is a Knot. The stopped Hour, pulled tight in one place.
- **Inch**: Something at the bottom is holding it shut. Nothing heals in there, so go in rested.
- **Inch**: And if you fall, the Hour just lets you go. Nothing lost but time.
- ▸ *He says:* Go in
- ▸ *He says:* Not yet

`92n_below.js:22 fight`

- **Inch** *(a note on screen)*: You act, then they act. Walk into an enemy to hit it. 1, 2, 3 are your abilities.

`92n_below.js:23 tutAfterWind`

- **Inch**: It will still be there. Sleep first, if you are hurt.

`92w_aisle.js:35 aisRing`

- **The Bell Prior**: Nine. Now you have counted them too.
- **Inch** *(a note on screen)*: It went back. Ringing it first is the part he is right about.

`92y_coast.js:30 talk`

- **?**: Rope by weight. Oil by smell. The rest, ask.
- ▸ *He says:* What have you got?
- ▸ *He says:* Goodbye
- **?**: All of it has been in the sea once.

`95_input.js:48 catchWisp`

- **Inch**: Got one! Poor thing. It's fine, Tinwhistle will let it go after. Probably.
