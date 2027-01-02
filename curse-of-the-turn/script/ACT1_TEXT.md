# The script of what is built: everything read

> Written by `python3 tools/script.py`. Do not edit by hand: change the game or `script/people.json`, then run it again.

Words on screen that nobody says: what he sees when he looks at a thing, the journal, the cards, the small notes, and the descriptions in the menus.
None of this is voiced.


## What he sees when he looks at things (1522)


### `55_act.js`

- The door is barred.
- A crack in the hour. Cold air pours out of it, and somewhere below, something is waiting for its turn. (You have already found its treasure. The caves inside change every time.)
- A crack in the hour. Cold air pours out of it, and somewhere below, something is waiting for its turn.

### `60_interact.js`

- **Blossom Tree**: Pink petals fall on their own clock. Trees are not alive the way we are, so the Curse never caught them: they sway whether you move or not.
- Ripe fruit falls. Delicious.
- Gold!
- Something was roosting up there!
- From the branches you map the grove.
- You can see the lay of the land.
- You fill a pocket with petals.
- **Thicket**: Brambles and old leaves. Things hide in here.
- Gold!
- Nothing but thorns.
- A rat bursts out!
- The bush shares its healing herbs with you.
- **Goblin Totem**: Carved by the goblins of Tumbledown, back before the Curse. The paint still looks wet.
- Blessed: +1 attack until you next rest.
- Cursed: -1 defense until you next rest.
- You drink the totem dry. All cooldowns reset.
- **Lantern**: It flickers in real time. The flame does not care whose turn it is.
- Fire in your hand: your next 3 hits set enemies burning.
- **Candle Pillar**: Wax drips upward here. Someone lights these, but nobody has ever seen who.
- Fire in your hand: your next 3 hits set enemies burning.
- **Skull Torch**: The Baron's lamps. The skulls watch you while you decide.
- Fire in your hand: your next 3 hits set enemies burning.
- **Shadow Tree**: Its branches move when you do not. Look away and it is a little closer.
- The roots whisper where every monster nearby is hiding.
- From the branches you map the wood.
- You can see the lay of the land.
- **Rosecap Mushroom**: Huge, pink and humming faintly. Goblins say one bite fixes anything, or ends you.
- Visions! You see far and wide.
- Sweet! You feel restored.
- Bitter. You are poisoned.
- You can see the lay of the land.
- You feel light as a spore: +20% dodge until you next rest.
- The mushroom recognises a friend.
- **Tidecap Mushroom**: Blue-green and cold to the touch. It smells like tomorrow.
- Time rushes: all cooldowns reset.
- Your vision swims. You see less for a while.
- Strange wisdom: +{8*floor} XP.
- Chronodew. All cooldowns reset.
- **Little Mushrooms**: A ring of tiny caps. Some are tasty.
- Tasty.
- Not that one.
- You know which ones are good, and pocket one.
- Capcaps! Bramble will be pleased.
- **Abandoned Stall**: A goblin trader's stall. The trader left mid-sentence when the Curse fell. Coins still go in the box.
- A free potion. Nobody saw.
- The trader's guard was watching!
- **Bone Pile**: Old adventurers. Some of them are not finished yet.
- Gold!
- The bones pull themselves together!
- The dead thank you. +{5*floor} XP.
- **Mist Pine**: It creaks in a wind you cannot feel. Snow slides off it even when nothing moves.
- From the treetop you map the Mistlands.
- You can see the lay of the land.
- **Ice Spike**: Frozen mid-fall. Inside you can see a snowflake that is still slowly turning.
- **Gravestone**: The name has worn away. Fresh flowers, though.
- Gold!
- A potion, buried with its owner.
- The owner wants it back!
- The dead whisper where the treasure lies.
- **Standing Stone**: It hums on a note that is just below hearing. Everything near it feels a little out of place.
- The world folds. You are somewhere else.
- Nothing happens.
- The stone lends you time: +1 Turn-Stone charge.
- **Iron Cage**: A goblin is locked inside, frozen mid-shout by the Curse. Their eyes follow you.
- The goblin is free! "Thank you, Boss!" They hand you a potion and their savings.
- The goblin is free! "Thank you, Boss!" They hand you a potion and their savings.
- CLANG! Everything nearby heard that.
- **Giant Skull**: Whatever this was, it was bigger than any dragon. Something glitters in the eye socket.
- Treasure!
- A swarm of bats pours out!
- **Stalagmite**: Drip by drip, it grows. The drips keep falling even while you think.
- Gold!
- **Ore Boulder**: Veins of copper and something clock-blue that hums.
- Good ore! Gold, and your bombs are ready.
- A chunk of humming blue ore.
- Gold!
- Ow. Your hand.
- **Skull Pike**: A warning, from someone who wanted you to turn back.
- +1 attack until you next rest. The noise woke the neighbours.
- **Broken Pillar**: Part of a hall that is no longer here.
- **Old Bunk**: A miner's bed. It still looks comfortable.
- You sleep... and the cave gets three turns while you do.
- A soldier's rest.
- **Dusty Rug**: There is a lump under it.
- Gold!
- A spike trap!
- **Burnt Tree**: They say a dragon's breath did this. The embers in the bark have glowed for two hundred and forty years.
- **Horn Arch**: Dragon horns, set like a gate. The lair begins here.
- **Rusted Fence**: Built to keep something in.
- **Lair Crates**: Stolen goods, stamped with the mark of Tumbledown.
- Gold!
- A potion!
- An imp was napping inside!
- Useful bits: cooldowns -3.
- **Rune Door**: It does not open. The runes rearrange themselves when you are not reading them.
- You understand a little of the Curse. +{12*floor} XP.
- **Ember Grass**: Grass that grew back as fire.
- Warm.
- **Wisp**: A will-o'-wisp drifting in real time, untouched by the Curse of the Turn. Goblins say each one is a hero who refused to wait.

### `65_dialog.js`: Shops, the inn, the bench and the notice board

- {d.name} has gone Still. Stone creeps over them, caught in the middle of a turn they never finished.
- You cannot sleep with enemies this close.
- You lie down...
- **Bed**: A real bed. The Turn-Stone in your pocket hums when you look at it: it wants you to sleep.

### `70_maps.js`: Places: first visits and the old dungeons

- **door**: A sign on the door: COOK IS OUTSIDE. STEW IS NOT READY. DO NOT ASK ABOUT THE STEW.
- **door**: Locked. Through the window you see a family of goblins at dinner, every one of them grey and Still, forks halfway to their mouths.
- **door**: "MUM SAYS NO HEROES INDOORS," says a note pinned at goblin height.
- **door**: Fennel's tent. Crates of things from far away, all labelled FRAGILE in five languages.
- **The Mill Cellar**: A crack in the hour has opened under the mill. Rats pour out of it at night, and the miller has stopped sleeping.
- **The Sunken Dial**: Under the garden, the old Sun-Clock's twin lies drowned in the dark. Something down there still keeps time.
- **The Sunken Dial**: A rune door seals the way down.
- **The Rot Below**: The rot breathes out of this hole. Grey spores. Grey roots. At the bottom, something big is turning everything it touches to stone.
- **The Old Well**: The water has gone. The well opens onto mist, and the mist opens onto somewhere else. The Mistlands are waiting (Chapter Two).
- **The Old Well**: The pump runs. People keep trying it, to make sure.
- **The Old Well**: Plenty of water, and nothing to lift it. The pump is in Tobin's workshop. Buckets are holding places in the queue.
- Cold mist pours up. Far below, pine trees, and snow falling upward.
- Your face looks back at you. It blinks a moment after you do.
- **Notice Board**: Bounties, lost goats, and a rota for who stands guard. The rota stops at the day of the Hour.
- **The Clock Tower**: Its hands stopped at the Hour, when the curse first fell. Every goblin in Tumbledown sets their day by a clock that does not move.
- **Bramble's Cauldron**: Something bubbles. It is definitely stew.
- **Bramble's Cauldron**: Hot water. Very clean hot water.
- Surprisingly good.
- Bramble yells "NOT YET!"
- **Have a taste**: It is water.
- **Tobin's Workbench**: Tools, gears, and a jar labelled DO NOT LICK.
- **Craft**: Tobin's bench. Tobin is inside, under the pump.
- **Turnip Field**: The turnips have been almost ripe for two hundred and forty years.
- **Haystack**: Warm, dry, and full of mice who do not care about curses.
- Gold!
- Not mice. Rats.
- **Signpost**: TUMBLEDOWN. Population: everyone who stayed.
- **Signpost**: NORTH: Tumbledown. EAST: Toll (by order of K. Mudgrin). SOUTH: nowhere you want to go.
- **Dunnet's Windmill**: The sails turn on their own. Wind is Unbound: it never learned to wait.
- **Broken Cart**: A trader's cart, wheel smashed. The bandits took the horse and left the shopping list.
- Nails, a hinge, half a gear.
- **Bandit Barricade**: Sharpened logs and a painted sign: TOLL. 50 GOLD. OR ELSE.
- **The Toll Gate**: Open. Snag's toll-box lies smashed in the road.
- **The Toll Gate**: Barred from the far side. Lieutenant Snag takes the toll here, and nobody has ever had enough.
- **The Petal Shrine**: A shrine to the Morning, the last true hour before the curse. The petals that fall here are always fresh.
- Warmth like sunrise. The whole party is healed.
- **Waking Plate**: A stone plate set in the moss. Something heavy is meant to sit here.
- **The Waking Bell**: Ringing it sends the Sleeping Stones back to where they dream.
- Bonnng. The Sleeping Stones shuffle home.
- **Fairy Ring**: Mushrooms in a perfect circle. Wisps dance here when nobody is looking.
- The ring hums. Everyone feels better.
- **Stilled Mushroom**: A rosecap turned to grey stone, mid-sway. The rot did this.
- **Throne**: Carved from one enormous turnip-root and polished by generations of goblin bottoms.
- **Table**: Scratched with games of noughts and crosses. Nobody ever wins.
- **Hearth**: The fire moves in real time. Folk sit close to it just to watch something move.
- Lovely.
- **Banner of Tumbledown**: A turnip, rampant, on a field of mud.
- **Shelf**: Jars of pickled things. One of them winks.
- **Grey Roots**: Thick grey roots knot across the path south. They feel like cold stone. Mother Rosecap could ask them to move, if the rot let her.
- **Rune Door**: Three empty sockets, shaped like sleeping faces. Wake the stones, and the door will wake too.
- **The Tolling Gate**: OPEN: {2-k} more turns before it slams.
- **The Tolling Gate**: OPEN: {2-k} more turn before it slams.
- **The Tolling Gate**: SHUT: opens in {4-k} turns. Anything standing in it when it slams gets crushed.
- **The Tolling Gate**: SHUT: opens in {4-k} turn. Anything standing in it when it slams gets crushed.
- **Reeds**: They rustle in the wind. Wind is Unbound.
- **Lily Pad**: A frog sits on it, perfectly Still. Then it blinks. Just a frog.
- **Crate**: Stamped TUMBLEDOWN. FRAGILE. THIS WAY UP. It is upside down.
- Scrap!
- Gold!
- Empty.
- **Market Stall**: Fennel's stall. Fennel sells to anyone, cursed or not.

### `71_npcs.js`: People of the Vale: what they say when he talks to them

- **Old Wick**: Old Wick, Still, broom in hand. He was sweeping the same patch of road when the grey took him. The patch is very clean.
- **Dimble**: Dimble, Still. A small goblin caught mid-laugh. Whatever the joke was, nobody remembers it.

### `73_winding.js`: Knots

- **Grain Sacks**: Dunnet's flour, gnawed open. The rats have been eating well.
- **Old Millstone**: Cracked through the middle. It stopped turning the day the Hour did.
- **Rusted Gears**: The mill's workings, fallen through the floor above.
- **Bone Pile**: Small bones, picked clean and stacked neatly. Something here keeps count.
- **The Junk Throne**: Chairs, cartwheels, a clock face and a goblin's lost hat, all bound together with rat tails.
- **The Mill Cellar**: A crack in the hour has opened under the mill, and the cellar below it is pulled into a knot. It is never the same twice.
- Three floors, then its Keeper. It has rearranged itself. The rule down there: {w.rule} (Runs: {st.runs}, cleared: {st.clears}.)
- Three floors, then its Keeper. It has rearranged itself. The rule down there: {w.rule}
- Two floors, then its Keeper. It has rearranged itself. The rule down there: {w.rule} (Runs: {st.runs}, cleared: {st.clears}.)
- Two floors, then its Keeper. It has rearranged itself. The rule down there: {w.rule}
- **The Landing**: A dry ledge above the deepest room. Below, something large is breathing. No rest here: your wounds come down with you. Go on, or walk out with what you have?
- **The Landing**: A dry ledge between floors. No rest here: your wounds come down with you. Go on, or walk out with what you have?
- **Two Echoes at once**: You can carry two Echoes at a time. Which one should {b.n} replace? (The others stay in your collection.)
- **Climb out?**: What you have and what you have learned go with you.
- **Climb out?**: Your boons end when you leave, and the cellar will have rearranged itself when you come back. Everything else you keep.

### `75_tutor.js`: First steps: what he is told to do, the gear, the first Knot

- Out here nothing will move until you come back. Go down?
- **door**: The mill door is barred from inside. The sails turn anyway: the wind keeps no turns at all.

### `75b_cart.js`: One more passenger: the cart (C01.2 and the ride of C01.3)

- **Overturned Cart**: Something under the driver's seat is snoring.
- **Overturned Cart**: On its side, one wheel in the air. It turns when you do.
- Splinters, straw, and somebody's good hat.
- Nails, a hinge, half a gear.
- **What the Thieves Left**: A trunk, a split sack, and a lot of little purple onions.

### `80_ui.js`

- **Quit to the title?**: Anything since your last save is lost. The game saves itself when you rest and when you change places.
- **Quit to the title?**: Anything since your last save is lost.

### `90l_grove.js`: Places: first visits and the old dungeons

- **door**: Eleven brooms lean by the door, in order of how worn they are.
- **door**: Three sleeping faces are cut into the door. None of them stirs.
- **The Great Sundial**: The shadow on the paving does not match the blade. It has pointed at the same hour for two hundred and forty years.

### `90n_watch.js`: The Watch (C01.3)

- **Orchard Lantern**: Half its brass is gone. The other half is all over the grass.
- **Orchard Lantern**: Somebody is unscrewing it.
- **Orchard Wall**: Dry stone, about as high as a goblin.
- **Apple Baskets**: Five baskets of apples, exactly where the way out used to be.
- **Apple Baskets**: Full, and heavy. There is a gap in the orchard wall right next to them.
- They are as high as they go.
- Too late for that.
- Something is in the way.
- Nobody is getting out that way.

### `90p_rowcross.js`: Rowcross and the washing green (C02.3)

- **door**: Cots, blankets and a stove. The sheets go out on the line.
- **door**: A wood, painted on a door. It is locked.
- Nell meant the other end.
- Off it goes.
- **Put the note on the line**: You have nothing to send.
- **The line**: The far end. The knot is older than the post.
- **The line**: Letters, socks and gossip. It goes over by itself.
- **Keeper's Handle**: It only works if somebody pulls the other one.
- **Flood Gate**: Two handles, two banks, one gate.
- **Flood Gate**: It has not moved since the race.
- **The line**: A loop, so nothing is ever only going one way.
- **The Gauge Room**: A little room with a red door. The inspector's mark is a hand's width below last summer's stain.
- Both keepers reach for their handles.
- **The Race Boat**: The finish line. It has a flag on it, and it is on the far side now.
- There is writing under the last one.
- **Look under the paint**: She has turned that one to the wall.
- **Cupboard Doors**: A whole wood, painted across the backs of four cupboard doors.
- **A Sun**: The size of a cartwheel, with a bite out of its edge.
- It seats eight.
- **Measure it with your forearm**: It is covered in wet sea.
- **The Long Table**: Two chairs. It seats eight.
- **The Long Table**: There is room for two chairs in here. The table is a good deal longer than that.
- **Paint**: Four kinds of green, and one red that has hardly been opened.

### `90q_tobin.js`: Tobin's pump (C02.1)

- It comes away in your hand.
- **Take out the loose tooth**: Tobin would like to be asked first.
- **Delivery Wheel**: One tooth is loose. It wobbles a click behind the others.
- **Delivery Wheel**: Every tooth that is left is tight.
- It clicks into the gap with .
- It clicks into the gap with one dot.
- It clicks into the gap with two dots.
- It clicks into the gap with three dots.
- It clicks into the gap with four dots.
- Wait for the water.
- **Return Wheel**: Four gaps, marked with dots. All four are empty.
- **Return Wheel**: Four gaps, marked with dots. The tooth would fit any of them.
- **Return Wheel**: The tooth is in the gap with .
- **Return Wheel**: The tooth is in the gap with one dot.
- **Return Wheel**: The tooth is in the gap with two dots.
- **Return Wheel**: The tooth is in the gap with three dots.
- **Return Wheel**: The tooth is in the gap with four dots.
- Click.
- **Pull it**: Wait for the water.
- **Pump Handle**: Four clicks to a pull. The water came on click {TBS.w}.
- **Pump Handle**: Four clicks to a pull. A flag goes up on each.
- **The Trough**: Clean water, all the way up to the mark.
- **The Trough**: Dry as a biscuit.
- **Baking Tins**: There is a small stamp in the bottom of each: a bite, with the teeth marks drawn in.
- It runs.

### `90r_stew.js`: Bramble's stew (C02.2)

- COOK IS OUTSIDE. DO NOT ASK ABOUT THE STEW.
- Heavier than it looks.
- **Lift a sack**: One at a time.
- **Lift a sack**: "Oi," says the door.
- **The Levy**: An empty pallet.
- **The Levy**: Onions, mostly. The tags have a pear on them.
- **The Levy**: One sack is in the pot already.
- **The Levy**: Three sacks, tagged with a pear. The kitchen's share.
- Thump.
- **The Counter**: Every bowl has been used, and washed.
- **The Counter**: Bowls, very clean. They have had nothing to do.
- **The Yard Fire**: Her only pot.
- **The Yard Fire**: Cold stones. They used to eat out here together.
- **The Gutter**: A good straight run.
- **The Gutter**: Little purple onions, one at a time, from under the toll store's door.

### `90s_mill.js`: Dunnet's mill (C02.2 and the way home in C02.3)

- The mill door is barred from inside.
- Two marks, a fingernail apart.
- A very old scratch follows the shadow of the peg. It doesn't quite fit.
- A very old scratch, under an iron peg. The shadow has gone for the night.
- Chalk.
- **Mark where the shadow is**: There is no shadow to mark.
- **The Mill Sling**: It takes sacks up. It brings children down.
- **The Mill Sling**: It takes sacks up. It is empty.
- **The Mill Works**: It beats like a slow heart. Something runs in between.
- **The Mill Works**: An even beat, with nothing in between.
- **The Sack Hoist**: It gets to the top. There is nobody there.
- **The Sack Hoist**: One sack at a time.
- **Sacks**: All of them started.
- **The Meal Bin**: There are three scoops in it. He keeps losing them.
- **A Bowl**: Raw flour. Three spoonfuls gone.
- **A Bowl**: Raw flour, and a spoon.
- **Old Dunnet**: Asleep. He still has the spoon.

### `90t_shift.js`: A shift changes (C02.2)

- **A Slate**: "{sfWho[k][1]}. We have your watch. Mend the pump." Under it, in another hand: "{s[1]}"
- **A Slate**: "{sfWho[k][1]}. We have your watch. Mend the pump."
- **A Slate**: "{sfWho[k][1]}. Took it back. It works. T." Under it, in another hand: "{s[1]}"
- **A Slate**: "{sfWho[k][1]}. Took it back. It works. T."
- **A Slate**: "{sfWho[k][1]}. We have your watch. Feed them first." Under it, in another hand: "{s[1]}"
- **A Slate**: "{sfWho[k][1]}. We have your watch. Feed them first."
- **A Slate**: "{sfWho[k][1]}. Took it back. Come and eat." Under it, in another hand: "{s[1]}"
- **A Slate**: "{sfWho[k][1]}. Took it back. Come and eat."
- **A Slate**: "{sfWho[k][1]}. We have your watch. Sit down." Under it, in another hand: "{s[1]}"
- **A Slate**: "{sfWho[k][1]}. We have your watch. Sit down."
- **A Slate**: "{sfWho[k][1]}. Slept. Mine again tonight." Under it, in another hand: "{s[1]}"
- **A Slate**: "{sfWho[k][1]}. Slept. Mine again tonight."

### `90u_clock.js`: The missing hand: Tess's clock (C02.1)

- **The Clock's Logbooks**: Forty years of them. The last entry is three days old: "Stone out on permit. One circuit."
- **Grindstone**: For truing gear teeth. There is nothing left to true.
- **The Model**: Two brass watchmen walk the short stretch together. The stone is back in its socket.
- **The Model**: A brass watchman no bigger than a thumb. In the socket in the middle, where the Hour-Stone goes, another lies on his side.
- Too far down. He rattles. Tess says her fingers don't fit either.
- **Reach for the one in the socket**: He is standing up.
- **Tess's Cupboard**: The permit, back on its nail.
- **Tess's Cupboard**: Oil, rags, and one sheet of paper on a nail.
- A copy of a permit. It let the toll guard into the tower, three days ago. One circuit, it says.
- At the bottom is a thumbprint in royal purple.

### `90v_shrine.js`: The shrine road (C03.1)

- **A Hedge**: Something has eaten a goat-sized door in it.
- **A Hedge**: It is moving more than the wind is.
- Heavier than feathers ought to be.
- **Carry it in**: It is hers.
- **Her Basket**: Feathers, soft brushes, a hand mirror.
- "Basket," says the house.
- Eleven brooms lean by the door, in order of wear.

### `90w_ashlow.js`: The house with the second cup (C03.1, C03.2)

- One slip, kept apart. Blank, but for a blue stamp: ANSWERED.
- Three have a date, from when a brass pointer beside a name began to twitch.
- **Look at the forms**: They are hers.
- **Letter Drawers**: Letters, by the drawer. One label is a little sketch of a bell in the snow.
- **The Stove**: Wet stockings on a line. In the corner of the pane, a horned woman is carrying a parcel.
- **The Stove**: Wet stockings on a line. Above it, a broken pane of shrine glass, black with soot.
- **The Window**: The sill is bare, but for the plant. There is a ring where a cup stood.
- **The Window**: A second cup stands upright in the window. Among her people that means someone is expected.
- It is spotless. She is watching you. You put it back.
- She gets there first.
- **Reach for the cup**: It is on the table.
- **The Table**: Two cups. The heel is off the loaf.
- **The Table**: A loaf, still hot. A pair of spectacles in the sugar bowl.
- **A Clean Square of Wall**: Something hung here for a long time.
- **A Broom**: The twelfth. The good one.
- **Eleven Brooms**: In order of wear.
- **The Order's Books**: Who is Still, where, and who comes to talk to them. The Wednesdays are marked.
- **Her Bed**: Made. A second blanket, folded, never used.
- **The Rack**: Dry cloths. One has soot on it.

### `90x_garden.js`: The stone garden (C03.3)

- It does not move.
- **Turn it by hand**: It is looking where it should.
- It is looking where it should. Its eyes are open.
- **A Stone Plate**: Set in the moss, under a face.
- **The Garden Door**: Three faces are cut into it. Each one lights when a face in the garden finds the next.
- Bonnng. They look away again.
- **Ring the bell**: They are where they should be.
- **The Gardener's Bell**: It sends the faces back to how the last royal gardener left them.

### `90y_sunk.js`: The Sunken Dial (C03.3)

- The wheel gives. Somewhere behind the wall the stair lets go of its water.
- It comes out dripping. Forty seedlings, none of them torn.
- The light is on it. Nothing is in it. Everything that grew here has been torn up.
- You set the tray down in the light.
- They come away whole.
- Quiet down there. The storm has finally finished.
- **The Sunken Dial**: Rain is falling under the garden. It has been the same hour of rain since the last gardener left.
- **b.door**: Three faces are cut into the door. None of them is lit.
- An iron grate lies over the stair. A float chain runs from it up to the tank.
- **exit**: The slats are shut over it.
- **The Storm Cistern**: The seam has gone.
- **The Storm Cistern**: Every drop off the garden ends up in this. It is very full, and weeping at the seam.
- **A Raised Bed**: Lettuce, labelled in a careful hand. "Do not let these get wet feet."
- **A Sill**: Worn low in the middle by one pair of boots. Water has to climb the wall beside it.
- **Steps Down**: Wet, and going somewhere wetter.
- **The Seedling Tank**: Full. Something small is swimming in it.
- **The Seedling Tank**: Full. The tray has floated up to the rim.
- **The Seedling Tank**: The tray is coming up with the water.
- **The Seedling Tank**: Deep, dry, and glass on this side. A tray of seedlings sits at the bottom, a long arm out of reach.
- **Lift the tray out**: You have it.
- **Lift the tray out**: It is at the bottom. Your arm is not that long.
- **Turn the wheel**: It is open as far as it goes.
- **The Sluice Wheel**: A brass tag: STAIR WATER. Underneath, scratched with a nail: "only when you MEAN it".
- **The Grate**: Lifted. The float did it.
- **The Grate**: Iron, over the stair down. A chain runs from it to a float in the tank.
- **The Iron Scarecrow**: Its hook is in the straw man, and the straw man is up by the roof. It seems content.
- **The Iron Scarecrow**: Its chain has gone slack. It hangs its head.
- **The Iron Scarecrow**: The gardener built it to keep birds off the beds. It has kept everything off the beds. Its head turns to whatever moved last.
- **The Straw Man**: An old coat on a wire. It only moves when the wind does.
- **The Pulley Housing**: Split. The wheel is on the floor.
- **The Pulley Housing**: Old oak round a wheel. The chain from the hook runs through it and up to the slats.
- **The Slats**: Open. It is morning up there, and has been all along.
- **The Slats**: Shut against the storm, an hour ago and ever since.
- **Seedlings**: Out of its reach, and they seem to know it.
- **The Nursery Bed**: Thirty-eight seedlings in the sun, and two cut stems.
- **The Nursery Bed**: Two of them have opened.
- **The Nursery Bed**: A patch of sun on bare soil.
- **The Nursery Bed**: Dark soil under shut slats. Everything in it has been torn up.
- **Set the tray in the light**: It is done.
- **Set the tray in the light**: It is dark here. Nothing would open.
- **Pick the two flowers**: You have them.
- **Pick the two flowers**: Nothing has opened.

### `90z_king.js`: His Majesty resumes (C03.3)

- **Nell's Desk**: The relief lantern is lit, with the pear tag on its ring. Nobody can carry it yet. His sash is over the corner.
- **Nell's Desk**: The register, and everything Tumbledown has asked for in three days.

### `90zb_toll.js`: The toll road (C04.1)

- **The Clay Cut**: Red clay. The road was dug through it, and it has been trying to come back ever since.
- **A Root**: The first of the Capwood. Thicker than the cart.
- **The Cart**: One wheel is sunk to the hub. A young tree has come up through the axle.
- **The Toll Board**: 5. 10. 20. Each one struck out. Then, in red: FIFTY.
- **The Queue's Fire**: Still warm. Nobody stayed to put it out.
- **The Queue's Fire**: Nine days of ash.
- **The Toll Scale**: Nobody is being weighed.
- **The Toll Scale**: The platform he stands on hangs from the same rope as the pay pan. While he outweighs the pan, the gate is shut.
- **The Pay Pan**: Rocks on one end. Travellers paid in them when the gold ran out. There is room for one more on the other end.
- **The Pay Pan**: Empty. It weighs nothing now.
- **The Clerk's Desk**: A release, sealed in red. The date is scratched in beside it.
- **The Clerk's Desk**: A ledger, an ink pot and a wax press.
- **A Stump Lantern**: Blue glass. Somebody from the Lantern Stumps keeps it lit, where the quiet way leaves the road.
- **The Gang Chain**: Five rings. The sixth walked off.
- **The Gang Chain**: Six rings, six ankles.
- **The Outer Bar**: Up, and rusted that way. The toll is taken further on now.

### `90zc_roots.js`: Under the roots (C04.1)

- **A Lantern Stump**: Cut before the wood went dark. Somebody has kept a lantern on it ever since.
- **A Stump Lantern**: The glass is clean. The stump under it is black with a hundred years of drips.
- **Sorrel's Bowls**: One gap in the row.
- **Sorrel's Bowls**: Clay bowls of glowcaps, each with a lid tied down. One is open.
- **The Salve Stall**: Salves for burns, for bites, and for whatever the Capwood does to feet.
- **Wicks and Oil**: The barrow has taken root. So has the trade.
- **The Keep Wall**: The stream used to leave here. One bar is left of the grate.
- **The Keep Wall**: Mudgrin's Keep, from underneath. Green to the height of a flood.
- **A Root**: It crosses the bed like a bridge nobody asked for.
- **FL.sign**: LANTERN STUMPS. Light sold. Dark is free.
- **FL.sign**: TOLL AHEAD. Stumps, east.
- **A Fallen Root**: Set down on the bank, where it can do no harm.
- **A Fallen Root**: As thick as a man. There are glowcaps under it, pressed flat.
- It is heavier than it looks.
- **Take the other end**: It will not move for one.
- **Glowcaps**: Pressed flat. Still lit, a little.
- **Glowcaps**: Standing again.
- **Glowcaps**: Coming up. They will stand by tomorrow.
- **The Back Wall**: A drain, child high. It smells of old soap.
- **The Back Wall**: A drain, at the height of a child's shoulders. Stopped with a clump of cloth. A striped rag is tied under it.
- **The Back Wall**: A drain, at the height of a child's shoulders. Stopped with a clump of cloth.
- **The Back Wall**: It is all one wall in the dark.
- A sheet, a sock, and eleven years of soap.
- **Pull out the cloth**: Too dark to tell wall from hole.
- Elbows first.
- **Crawl through**: It is stopped up.
- Feet first.
- **Go back down**: It is stopped up, on the far side.
- **The Stone Sink**: The waste goes out through the wall. So, lately, do people.
- **The Soap Shelf**: Small handprints in the old soap, at the height of the drain. Children were sent down it, to clear it.
- **The Copper**: Cold. Green round the rim. The fire door has a bird's nest in it.
- **A Line of Sheets**: Hung out the day the stream stopped. Nobody took them in.
- **A Laundry Basket**: Wicker. The Baron's mark is on every sheet.
- **The Mangle**: A sheet is still in it. Somebody stopped turning, half way.
- **Wash Tubs**: One has a board across it, and a blanket. Somebody sleeps here.
- **The Laundry Hatch**: Steps down to the old laundry.
- **The Laundry Hatch**: Barred, from underneath.
- **Fallen Stone**: Out of the roof. The keep has been settling since the water left.
- It grows where the big trees leave it room.

### `90zd_keep.js`: Mudgrin's Keep (C04.1, C04.2)

- **The Cell**: The lock is on the ground. It was never much.
- **The Cell**: Empty.
- **The Cell**: Iron bars in an oak frame. Somebody is standing well back from them.
- **Speak through the bars**: Nobody is in there.
- It was never much.
- **Break the lock**: He is asking you something.
- **A Pallet**: Sacking on boards, and a bucket. The sacking is folded.
- **The Old Gate**: Swinging. It comes down after every move you make.
- **The Old Gate**: An oak gate on two chains. Two sets of fingermarks are worn into the bottom rail, from underneath.
- It goes. It will come back.
- **Push it**: Push it from the front or the back. Not while it swings.
- **Verek's Seat**: He is on the top step. He has not sat down.
- **Verek's Seat**: A chair on three steps. The arms are worn pale where a fist rests.
- **The Tag Board**: Three tags left. The hooks are all bent the same way.
- **The Tag Board**: Watch tags, one to a hook. Half were lifted on the Petal Road, by men he paid. Every name is a night somebody else stands.
- **A Breakfast Tray**: Still warm. Still within reach.
- **A Breakfast Tray**: Covered, and cold. It has gone back to the kitchen before.
- **kpmark**: The gate comes down here next.
- **Verek Mudgrin**: Verek Mudgrin, on the top step. His fist is shut on a handful of names.
- **Watch Tags**: Loose on the floor. HOB. PENNY. TWO-FINGERS. Nobody has picked them up.
- A Weapon Rack
- Everything on it has been cleaned. Nothing on it has been used.
- **The Night Table**: Twelve places. Six bowls in use. The other six are clean, and turned over.
- **A Stool**: Pushed in. Nobody has sat here today.
- **A Child's Drawing**: The Baron, lifting a gate off two men. The smaller of the two has drawn him as tall as the gatehouse.
- **The Kitchen Hatch**: One tray is missing from the stack.
- **The Kitchen Hatch**: A stack of trays. The top one has been out and back.
- **A Door**: Bread, and porridge kept too long. Somebody is eating in there.
- **The Watch Roster**: Turned over. Nobody is written on this side.
- **The Watch Roster**: Names, and nights. The same names, further and further down.

### `90ze_lantern.js`: Lantern Night (C05.1)

- **The washing post**: The forest starts here. The sheet is off her own bed.
- **A cupboard door**: Face down in the grass, with a boot print on the back.
- **A cupboard door**: One wood, painted across every door she owns. It runs from the washing post to the pear tree.
- **A bedsheet**: The sea rises and falls. Somebody small is getting tired.
- **A bedsheet**: Pegged along the washing line. Something behind it is whispering.
- **The far end**: The far end of the scenery, in the grass. Nobody held it.
- **The far end**: The far end of the scenery. It will not stay up by itself.
- **The far end**: The sea. Tobin has put it on a hinge. It has a slightly alarming swell.
- **The far end**: A tree. You held it. It has stayed up since.
- **The far end**: The sea, held up.
- **Paper lanterns**: Every house has made two.
- **Yesterday's bread**: Sliced thin enough to shine a lantern through.

### `90zf_eye.js`: Something enormous (C05.2)

- **A water trough**: Full to the brim, and the lane is wet for six doors down.
- **A water trough**: For the carriers' round.
- **A bread board**: Kneaded flat. The loaf it was for is already baked.
- **A bread board**: Tomorrow's dough, under a cloth.
- Pine trees, a long way down, and snow.
- Not yet.
- **FL.well**: The water has gone. Cold pine air comes up the shaft. A letter is stuck to the wet rim: FROSTBELL.
- The Hour-Stone has gone north. He said he would have it back by supper.

### `90zg_post.js`

- **exit**: Not yet. Mark it first, or you will never find it again.
- An iron door, three rungs down. Chalk on the jamb.
- Pine trees, a long way down, and snow.
- Over the edge.
- **FL.well**: Dry, and warm for three rungs. There is a chalk mark on the door.
- **The Marked Door**: Chalk on the jamb, on both sides. Home.
- **The Marked Door**: Iron, with a brass letter slot. It opens inward.
- **The Other Door**: Punched inward by a landslide. The landslide is still standing in it.
- **Brass Lines**: Two brass lines. They disappear through a crack in the hour. A fresh gouge runs up the copper tube, the width of the missing cradle.
- **The Sorting Rack**: Every hole has a place written under it. Most of the letters are for one place.
- **The Return Drawers**: Little brass drawers for post sent back. Yours is empty.
- **The Return Drawers**: Little brass drawers for post sent back. One still opens on the well side of the crack.
- **Odd Mittens**: Yellow, all of them. None of them a pair.
- **A Lantern**: Still burning. Nobody has filled it.

### `90zh_hush.js`

- **A Yellow Mitten**: The last porters at this station kept an emergency trail. Yellow mittens, hung in the branches.
- **A Yellow Mitten**: Yellow. It would fit you.
- **A Yellow Mitten**: Yellow. A child's.
- **A Yellow Mitten**: Yellow. You could not get two fingers in it.
- **A Den**: A white fox has been stealing them. There are five in its den, and a sleeping litter on top.
- **A Drift**: Up to the knee, and no footprints in it but yours.
- **A Signpost**: POST, back the way you came. RIMEHOLLOW, ahead. Somebody has knitted it a sleeve.
- It is holding up more snow than it looks.
- A Snowy Bush
- A Bare Bush

### `90zi_rime.js`

- Nobody has lived here for a long time.
- **exit**: Not yet. Find a room first.
- **exit**: It is getting dark. Find a room first.
- Two cups on the table. The snow has got as far as the stairs.
- **The Six Bells**: The chairs are up on the tables. One is not.
- The bed is stripped. The kettle is packed. The coats are still here.
- **The Mail Shed**: Shut, and frozen shut.
- The light goes down the road.
- **A Polished Sled**: It throws the lantern down the road as far as the woodpile.
- **A Polished Sled**: A polished sled. You can see the lantern in it.
- **Turn it to the guard**: It is already turned.
- Left.
- **Leave it where it is**: Not while they are still here.
- Taken.
- **Take it**: Not while they are still here.
- **A Signpost**: SCHOOL, left. MAIL RAIL, right. Under it somebody has added: IF LOST, RING.
- **A Woodpile**: Split pine, stacked for one winter.
- **An Open Door**: Snow has built up against the outer face of it.
- **A Cart**: Half packed. Somebody meant to come back for the other half.
- **In The Water**: Willow strips and wool, coming apart.
- **In The Water**: A winter frame. Willow strips and old wool, the size of a child.
- Turn the next one over

### `90zj_school.js`

- the house with
- A few crumbs.
- Empty, and very clean.
- It slides.
- There is a right sock in the drawer. The heel is full of biscuit crumbs.
- Crumbs in the heel. She read it over a biscuit.
- You keep the wrapper. It is addressed to you at the same house.
- **The Board**: {SCH.names.join('. ')}. Beside the names a child has drawn the teacher holding hands with a very tall man in a hat. Somebody has added a much shorter man in a much better hat.
- **A Door**: A card on it: A ROOM TO SPEND THE NIGHT
- **A Desk**: One desk has boot marks on the lid.
- **A Desk**: A name is cut into the lid, very small, where she would not see.
- Page by page.
- **Dry the book**: It is dry.
- **Her Desk**: The book is dry. No new snow.
- **Her Desk**: No new snow. The book is still wet.
- **Her Desk**: The book is dry. There is snow on the blotter.
- **Her Desk**: Snow on the blotter, and on the book.
- **The Last Evacuation Book**: Southern landing, last day. Crossed: Brin, Juna, Marit, Odo, Sannet, Teal. Schoolmistress: gone back for the class register. Landing closed.
- The draught stops.
- **Fit a strip of felt in the crack**: It holds.
- **The Seventh Window**: A strip of felt in the crack. It holds.
- **The Seventh Window**: The catch is a hand's width past her fingers. Snow comes in at the crack.
- **Chalk Footprints**: Seven rows. Six in small feet. The seventh is a bigger shoe.
- **The Last Row**: A bigger shoe. Beside it: IN A FIRE YOU MAY STAND ON THE DESKS.
- **The Stove**: Iron. The kindling in the box is cut small and dry.
- **The Kindling Box**: Cut small and dry. Enough for one more morning.
- **The Boot Shelf**: A long shelf for boots. The smallest pair is stuffed with paper to keep its shape.
- **The Pegs**: Numbered pegs. Six have a second hook, lower down.
- **A Drying Rack**: Six pairs of stockings. Dry.
- **A Notice**: THE VEY CHILDREN HAVE SHED THEIR WINTER FRAMES. WOULD THE PARENTS WHO BORROWED THE DRYING ROOM PLEASE COME AND COLLECT THEM.
- **A Table**: The ink has not quite dried.
- **A Table**: Paper, a pen and a candle.
- Not yet.
- **A Cot**: Made, because somebody would have minded.
- **A Cot**: Somebody has left it made.

### `90zk_gate.js`

- The ice has closed. You are back where you started.
- It is a good one.
- **Throw a pinecone**: Three pieces is enough.
- **The Wolfgate**: Two stone wolves. A wall of loose snow hangs over the Wolfgate.
- **The Snow**: A wall of loose snow hangs over the Wolfgate. It has been about to land for two hundred and forty years.
- **The Orange Seam**: Thin and orange, low in the sky. It only looks close.
- **Throw a pinecone**: Three pieces is enough.
- **The Gap**: A little less of it than there was.
- **A Tunnel**: Somebody has already tried to dig a tunnel. The last six feet contain a shovel, beautifully preserved.
- **The Freight Tube**: Empty brass. It knocks on its brackets, and something knocks back.
- **The Freight Tube**: The hatch for sending. Empty brass, and it knocks, and something knocks back.
- Somebody's lunch, once. And two potions.
- **Look under the sacks**: Nothing else.
- **A Mail Truck**: The upper trail follows the old iron mail rail. This is as far as the last truck got.
- **A Signpost**: FROSTBELL MONASTERY, down. Follow the tube.

### `90zl_bell.js`

- **exit**: Locked. A brass plate says POST, and to ring.
- **exit**: The minute is not over.
- **The novice**: A novice, one hand up for a rope that is not there.
- A voice in the crowd
- The gate! It only opens a finger!
- Don't push. Don't push.
- Leave the shutters. The snow gets in.
- Brothers. The aisle.
- She does not pull.
- She takes it.
- A woman on the roof
- One at a time. It's a shed, not a road.
- A man on the roof
- Pass her up. I have her.
- Snow comes in, and air.
- **Prop the shutter open**: Not now.
- **A Shutter**: Open. Snow is coming in.
- **A Shutter**: Barred on the inside. It opens onto the roof of the postal shed.
- **The Bell Rope**: Whole, and in her hand.
- **The Bell Rope**: Cut. The loose end leads down through a hole in the choir floor.
- You hold it out to her.
- **Give her the rope**: There is no rope yet.
- You take it out of her hand.
- **Ring it yourself**: There is no rope yet.
- **The Bell**: Green in the folds and bright where the clapper lands.
- **The Gate, Below**: It opens a finger's width a turn. Nobody made it for a crowd.
- **The Lower Dormitory**: Dark down there. Nobody has woken them.
- **The Lower Dormitory**: Forty beds, and the blankets thrown back.
- **A Stone**: LOST AT THE GATE. Annet Hale. Brother Ossel. Corwen Dray. Dalla Marsh. Emmet Marsh. Garrow Tull. Isa Fell. Old Mabry. Sister Wend.
- **A Door**: DISPATCH. The brass tube goes in over it.
- **A Candle Stand**: Lit. All of them, for once.
- **A Candle Stand**: Burned down to the iron.
- **The Knife**: On the sill, handle outward.

### `90zm_dispatch.js`

- On the wall a hooded keeper holds the sun in both hands. Someone has gone to considerable trouble to remove his name.
- He's had no name since before my time. We dust round where it was.
- The circle behind his head is a dial. It takes you longer than it should.
- A parcel lies in the tray for a travelling witness. A little brass seal hangs on a cord around it.
- The glass keeps the last hand that used a seal. It's how we check a signature.
- Linn fits the seal to the frame. The mirror shows the hand that last used it. Across the palm runs a scar like yours.
- The old glass repeats the hand's last action. You angle your palm to meet it.
- The mirror hand lowers first. It has gone on to sign something.
- Across the top of the frame are the words REPLACEMENT SEAL. The seal was waiting here for its owner when the dial broke.
- She points to the print left on the waybill. Twelve fine strokes make a circle round your thumb.
- You sign before it occurs to you to look.
- On the front, in an impatient hand, is your name.
- **A Picture**: A hooded keeper, holding the sun in both hands. Where his name was, the plaster is a newer white.
- **The Dispatch Mirror**: REPLACEMENT SEAL. Cut in the last autumn of the old calendar.
- **A Tray**: TRAVELLING WITNESS. Empty now.
- **Pigeonholes**: Letters, squared off and sorted. The last collection was two hundred and forty years ago.
- **A Desk**: The waybill. Received by: .
- **A Desk**: Frostbell dispatch. One parcel, with seal. For a travelling witness, to be called for. Received by:

### `90zn_north.js`

- **FL.fbrope**: New rope. Two pairs of small hands have been at it.
- **d**: Propped shut with a chair. Its hinges have gone south.
- **d**: DISPATCH. The brass tube goes in over it.
- Addressed to you, at the house with the painted doors. Nell's hand.
- A little brass seal on a cord
- A replacement. It waited here for you.
- Your name on the front. Still wrapped.
- "...I am going to sew them to your cuffs. A."
- Two hard beads
- A god's tears, or a dragon's spit. Two for a gold.
- A dragon's offer
- Your seal, in the bridge, and it goes on for ever. He thinks you are thinking about it.
- Seven feet of ash wood, and an iron end. Lent.
- Still in its little brass jaws. Still running.
- A row of scratches, under the lip.

### `90zo_hollow.js`: The Hollow: he wakes (C01.2)

- **Where You Stood**: Two bare places in the moss, side by side.
- **A Crown**: Briar and small flowers, grown round a ring of dull gold. There are hours marked on the inside.
- **A Piece of a Dial**: An arc of something much bigger, with the hours let into it. The moss is thickest on the broken edge.
- Hm?
- Waaah!

### `90zp_south.js`

- Half a letter
- Eight square inches. The lower half is torn away.
- A freight sheet
- HEARTFALL. Consignee, a dragon. On the back,
- seven more of him.
- nothing yet.
- Ferrymoor tow roster. It was hot.
- For a father at the upper landing. There is a tooth in it.
- Inch has it. It is lit.
- **door**: One lamp, one window, and a list of signals. The top one has a new tick by it.
- **exit**: A stair goes down under the snow. Not yet.
- If you lose
- these I am
- the sheep.
- From: the Vale
- You could always open that.
- And what were they wrapped in?
- Six children went out by those windows. I'd like to know what became of them.
- I'll be at the old landing. Down the stair, below the Wolfgate.
- We had a signal from Frostbell. First one in two hundred and forty years.
- That was me.
- It says here a passenger from Frostbell is two geese. Or a candle.
- Which?
- It doesn't say. We don't carry geese.
- Would you take a hinge?
- Ferrymoor. That'll do.
- **The Tariff Book**: FROSTBELL, one passenger: two geese, or a candle. Below it, in new ink: or a hinge.
- **The Tariff Book**: It has been open at the wrong page for some time.
- **A Signpost**: FROSTBELL, up. EVERYWHERE ELSE, down.
- **The Mail Boat**: Blue, narrow and in a hurry.
- **The Salt Packet**: Broad, tarred and in no hurry.
- **Salt**: For fish that have not been caught yet.

### `90zq_packet.js`

- It is made fast.
- Your heels slide. It gives an arm's length.
- It gives two.
- The whole coast starts to move.
- **The Great Line**: It is thicker than your wrist. The sail is on the other end of it.
- **The Great Line**: Made fast.
- It sucks air. She is dry.
- It coughs, and gives you the sea back.
- And again.
- The boards are showing.
- She lifts.
- **Pump**: She is dry.
- **The Pump**: The handle is wet and the deck is wetter.
- **The Pump**: It has a crack in it, bound with somebody's belt.
- **The Deckhouse**: Six bunks and a stove. You have the one under the leak.
- **The Mast**: One tree, a long time ago.
- **The Hold**: Salt, and things that wish they were not packed in salt.
- **The Tiller**: You are not asked.
- **The Capstan**: For the anchor. It takes four, or one and a lot of swearing.

### `90zr_ferry.js`

- **exit**: The tide is in. There is nothing that way but water.
- **exit**: Fog, and reeds, and somebody else's boats.
- Mind the boom. She's meant to be tied.
- My shoulder's gone blue. Good throw, though.
- I had hold of that rope. Then I was on the floor, and I didn't.
- You'll want Sella. She knows the cuts.
- Still blue. Still a good throw.
- I've tied it twice now.
- A tow master
- Wire's down again. Nine a coil. I remember eleven.
- Left knee. Yours?
- We don't talk about it. We've all agreed.
- Forty-one of us, up and down the coast. Same second.
- A tow hand
- Took the tally at six. We're out on the tide.
- Left. I thought it was only me.
- I put mine in a bucket. The bucket's warm.
- I took it again. It's work.
- Copper tally. It means they pay me if I drown.
- I gave it back. I'll carry pies.
- I gave it back. I carry pies.
- He likes to see the boats go out.
- I took the tally so he could see the boats. I had him. I had him by the feet.
- He wants to know if he can do it again.
- He's been told. He's been told by everyone.
- A wet boy
- I wasn't scared. I was cross.
- She's got a fish on her coat. She did it herself.
- I can swim now. Nearly.
- The pie seller
- A retired pilot
- I'm retired. I just come down to disapprove.
- I never spilled a drop. I handed my tally in nine years ago.
- The cuts move. The flowers don't lie, though. Watch which way they're looking.
- That's a tide with something on its mind.
- First day on the roster!
- I was on this boat. Him over there was on that one. We went down together.
- First day off the roster.
- They've given me a broom.
- Mine's the better boat.
- Same second. I saw his head go.
- He's waving. Is he waving?
- Mine's still the better boat.
- The packet's master
- A boy at the window
- A girl reading lights
- A boy reading lights
- **A Tow Boat**: The maker's plate says J. OAREN, FERRYMOOR. That is one of Linn's six. He built it to last.
- **A Tow Boat**: The maker's plate says J. OAREN, FERRYMOOR. The brass is two hundred years older than the boat.
- **The Exchange Board**: Her advertisement, turned over. Nineteen families, in a small, careful hand. Three are crossed out.
- **The Exchange Board**: PILOTS WANTED. PILOTS AVAILABLE. A TOOTH, FOUND. And, on good card: SELLA. HER FIRST VOYAGE. ENQUIRE.
- **The Coat**: She took the coat with her. The owner is still looking.
- **The Coat**: Half a name. "...AIN OF THE GOOD INTENT."
- **The Pie Stall**: FISH. A smaller sign: ONLY FISH.
- **The Cargo Boom**: Tied. Twice.
- **The Cargo Boom**: It moves a little when nobody is touching it.
- **The Harbour Bell**: For tides, fog and weddings.
- **The Reading Lights**: Two greens and a white: come in.
- **The Steps**: Worn in the middle, by people sitting down.
- **Nets**: More holes than net, but well tied holes.
- **A Garden, Floating**: Onions. If it comes loose you follow it.
- **A Reed Hut**: Somebody is asleep in it, on purpose.
- **The Dispensary Scale**: It is weighing nothing, very exactly.
- **A Tow Boat**: Most of her is under the water, pulling.
- **A Green Skiff**: Low and quick. There is no name on her yet.
- **An Ore Tender**: Going up empty. Nobody minds passengers when it is empty.
- **A Relief Punt**: Canvas over, straw under, a light at the front.

### `90zs_reeds.js`

- **exit**: Not with that in the water behind you.
- She knows the way now.
- Sella holds the punt still for you.
- **A Light**: Three jam jars, two bits of green glass. "Come in."
- **A Bell Tower**: The bell is just above the water. Something has been standing on the roof for a long time.
- **Chimney Pots**: Somebody's kitchen is under there.
- **A Roof**: Good tiles. The fish have it.

### `90zt_abbey.js`

- **exit**: Sella is not getting into a boat until somebody decides.
- A girl with a spoon
- A man with water
- An old man
- How many can sleep dry under the sail?
- I've decided.
- That one's breathing better. That's the one I opened.
- Tide's in an hour. Somebody say something.
- The boats go whether we're ready or not.
- **Two Lists**: Side by side, held down with a spoon.
- **The Reeds**: A pallet, swept.
- **The Reeds**: Fewer than there were.
- **The Reeds**: Nineteen, sealed. Each one has a family's name on the tag.
- **The Altar**: A kettle, some cups, and one bundle, opened very carefully.
- **Candles**: Lit for whoever, and also to see by.
- **A Pew**: "In memory of a dry summer," says the plate.
- **The Green Skiff**: Her boat. It has her name in it, on a scrap.
- **The Green Skiff**: Her boat. Something is tucked under the seat.
- The boy's mother
- My boy's still telling people. It gets deeper every time.
- Mind the ore. It minds nobody.
- A public pilot
- She said you'd want somebody else, and you'd complain about it.
- I go by the marks. I don't do conversation.

### `90zu_glimmer.js`

- **exit**: It is a very small door. Inch would like to do this part.
- **exit**: Inch has not finished being brave.
- **exit**: Inch has stopped at the book on the stand. It says FERRYMOOR.
- Crews bowed.
- Same second.
- **Read it**: Not while he is explaining himself.
- **Public Pilot Register**: One line is redder than the others.
- **Public Pilot Register**: Every boat, and every turn sold on the coast.
- **The Clerk's Desk**: Two piles. One of them has its corners cut.
- **The Clerk's Desk**: One pile. Every stamp is blue.
- **Letters**: "Is it still snowing where you are?" ANSWERED.
- **Letters**: "Did you get the socks?" ANSWERED. In another hand: no.
- **Letters**: "Is the dog all right?" ANSWERED.
- **Letters**: "Come home." ANSWERED.
- **A Square of Wall**: You, more or less. The tear goes through your shoulder.
- **A Square of Wall**: Nothing. A nail.
- **An Anchor**: It held. Everything else went.
- **A Tide Stake**: Weed, up to about your neck.

### `90zv_stair.js`

- **exit**: Beren has stopped, halfway up. He is listening to a wall.
- **exit**: The queue would like you to know it is a queue.
- I am never doing that backwards.
- Mind the edge. It's wet, and then it isn't there.
- The weighbridge man
- I'm going to the coast. I'm going to see a whale.
- Is that a real sword?
- He won't let me take the big hammer.
- Beren says it's only till the hearing.
- I left my other gloves.
- Forty sacks. The rope looked at me, and went.
- It went down three hundred steps. It was beautiful, for about a second.
- She's been at it since yesterday. She does a proper job.
- A slate-backed grazer
- A lady with an umbrella
- A laundry girl
- I go down when I'm full. Don't rush them. They're children.
- High water's at nine. There's no moon. Ask me how.
- Take me back down to Ferrymoor.
- Twice?
- My tongs!
- My OTHER tongs!
- The HAMMER.
- Bye, Beren! I'm going to see a WHALE!
- **The Weighbridge**: Nothing goes up the mountain or down it without being written in that man's hand.
- **Split Flour**: What was saved. It is not much.
- **A Tool Chest**: Six names burned into the lid. None of them can shut it.
- **The Towboard**: One plank, wet.

### `90zw_hearth.js`

- **exit**: Rope across it, and a card: WASHING. NOT TODAY.

### `90zx_behind.js`

- **exit**: Painted shut. Somebody has written STORAGE on it, and somebody has wiped it off.
- Shut it! You're letting the soup out!
- **exit**: A plate, and no handle on this side. Nothing on it says what it is.
- Blues on the low line. Whites where the drip isn't.
- If you drop a sock off here it's the lake's. That's the rule.
- Habit, dear. It only rains underneath.
- Look up. The little ones' floor. Somebody was very patient with a brush.
- A kitchen hand
- Burned ends, two a penny. The good ones are spoken for.
- He counts them back in. Not the bread. The plates.
- The gauge hand
- She sleeps through anything. She was born under a forge.
- You came in by a wall. You can sit down.
- An old man with a bird
- She sings when the air's bad. I wish she'd learn another one.
- I'm number two. My sister's number six. We don't speak. We tap.
- You snore in time with the pipes.
- **The Nursery**: Over your head, on four chains. There is something on the bottom of it.
- Somebody has painted the underside of the nursery floor to look like a night sky.
- They ran out of white near the edge, and went on without it.
- The pipes tick. Somebody puts a coat over you.
- **Sleep an hour**: It is somebody's place.
- **A Settle by the Pipes**: Warm right through.
- **A Settle by the Pipes**: There is a coat on it, saving it for somebody.
- **The Flour Hatch**: Open. It is just wide enough, if you were nine.
- **The Flour Hatch**: Painted shut, more than once.
- **The Range**: Six pots. It has not been out in forty years.
- **Hot Pipes**: AIR, says one. It is hotter than the soup.
- **The Long Table**: Set for the shift. And seven plates, set apart.
- **Flour**: Handled with great respect, since yesterday.
- **The Old Oven**: Swept out. Two children sleep in it.
- **The Speaking Tube**: Brass, worn bright at the height of a small mouth.
- **A Painted Door**: EMPTY STORAGE, on the other side. On this side somebody has drawn a family.
- **Receipts**: Air, seven households, paid. Air, seven households, paid.
- **A Blanket on a Line**: A front door, with a number on it.
- **A Cot**: Made. Tight enough to bounce a coin.
- **A Crib**: Asleep. Still.
- **The Pressure Gauge**: Seven over, and written down as seven.
- **The Pressure Gauge**: It reads seven more than it ought to.
- **The Lower Lift**: A cage, and a great deal of nothing.
- **A Bread Barrow**: Still warm.
- **A Basket of Washing**: Socks. None of them know each other.
- **A Vent Bell**: It breathes out, one step in four. It glows first.

### `90zy_golem.js`

- The boy, in the pipe
- The air clerk
- It does that. It puts things back.
- Air, for a moment.
- I'm on my break!
- I'm on the pipe! Open one and I'll shout!
- It shut it! It stays where it shut the last one, look!
- It HEARD us! It's stopping by them!
- Hold it! Dad's got the bypass! It's stiff!
- No arms! It can't shut anything! Quick, OUR one!
- **The Public Shaft Map**: Every shaft in the upper city, with its number.
- **The Station Board**: Harrow, Pell, Vane, Dunmore, Ottery, Pell, Marlow. New brass.
- **The Station Board**: 1 2 3 4 5 6 7, in chalk. PENDING THE HEARING.
- **The Station Board**: Two columns of names. The third has seven empty places, and somebody has polished them.
- **Hold it down**: Hold it for whom?
- **The Reset Arm**: Stand by it and Wait. {GM.hold} of {GMHOLD}. It keeps what you have done.
- **The Reset Arm**: Down, and wired there.
- **The Reset Arm**: HOLD FOR MANUAL. Nobody has, for years.
- **The Counter**: NUMBERS ONLY. A pen on a chain, and no ink.
- **A Bench**: For people waiting to be told.
- **The Manifold**: Seven bells, for seven lines that are not on the board.
- **The Attendant**: It is standing in front of the bells with its arms up. Nobody is getting past it.
- **The Attendant**: It is still trying the arm, now and then.
- **The Attendant**: Stone, on a rail, with a bell for a head. It is looking at the valves.
- **Open it**: It is open.
- Open, and it will stay open.
- Open. It is answering.
- Shut. The setting is stamped on it: 0.
- Lines One and Two
- Lines Three, Four and Five
- Lines Six and Seven
- Harrow.
- Pell.
- Vane.
- Dunmore.
- Ottery.
- Marlow.
- It has not rung in years. Somebody has been dusting it.
- Number seven's gran
- Somebody from number five
- Somebody from number three
- Mind your backs.
- I've got my own chair, thank you.
- She's still asleep. Can you believe it?
- We're going to be upstairs. UPSTAIRS.
- She's stopped singing. That's good. That's very good.
- Which way is up?
- I left the kettle.
- The air station
- The shaft map
- The pipe kitchen, or the lower lift
- Up, behind the wall

### `90zz_a_seam.js`

- before you eat
- **exit**: Not with those behind you.
- Mind the wall. It's been hit before, and it hasn't finished.
- There. It'll be happy now.
- Told you. Leave it alone and it gets on with it.
- One tap. Then look at something else.
- **Tap it**: It doesn't need you.
- **A Timber, and a Nail**: Flush.
- **A Timber, and a Nail**: It is further in than you left it.
- **A Timber, and a Nail**: Somebody has started a nail and gone to dinner.
- It goes in an inch.
- **Tap the wedge, once**: Once was enough. Turn your back.
- **A Propped Heading**: All of it, on the floor.
- **A Propped Heading**: The wedge is moving. Not while you look at it.
- **A Propped Heading**: Boards, and one wedge holding the lot. Four good blows would do it.
- **The Crib Table**: Bread, a can of tea, and three picks. Every pick has string round it.
- **A Notice**: BIND YOUR PICK before you eat. Under it, in pencil: we mean it, Dov.
- **The Tip**: Clocks. Toys. Anything with a spring in it finds its way down here.
- **An Ore Truck**: It has a brake, and a second brake.
- **A Plank**: Worn to the shape of four people.
- There's always a big one!
- Quiet again. That's the first quiet since breakfast.
- An old miner

### `90zz_b_forge.js`

- **exit**: Not with him behind you.
- **exit**: A grate. Something behind it is ticking, not quite in time.
- **exit**: It isn't stopping at this floor. Somebody has seen to that.
- **exit**: NO PASSENGERS. It says so three times.
- **exit**: A cage, with its shutter down. NO PASSENGERS.
- You again. With my paper.
- Mind the beds! They don't mind you!
- Who put that THERE!
- Do you know what that PIN costs?
- That's forty shoes you're standing on!
- Somebody. SOMEBODY hold the—
- They run.
- They stop, and everything on them does not.
- The beds move on by one.
- **Pull it**: It needs a moment.
- **The Bed Lever**: The beds are running. This stops them.
- **The Bed Lever**: Stopped. This lets them go.
- **The Bed Lever**: One pull, one bed along.
- They come off the beds like washing.
- Off the beds, and quickly.
- **Haul on it**: It is still running back, or there is nobody on the beds.
- **The Overhead Chain**: It runs the length of the beds. Pull it, and it takes whoever is on them off them.
- Somebody is in the way.
- **Shove it**: It is where it is.
- **A Carriage**: Right under the head.
- **A Carriage**: Condemned, by the label. Five baulks of timber, on wheels.
- Through the apron strings. Now haul.
- **Hook him**: There is nothing on the end of it.
- **The Hoist Hook**: Through the back of his apron.
- **The Hoist Hook**: For lifting castings. He is about that size.
- What are you— don't— I'll DROP it—
- **Read it**: It is inside your coat.
- **Pull it down**: You have it.
- **The Roster Board**: A clip, and nothing in it.
- **The Roster Board**: PORT CREWS, NEXT DRAW. Every line has a copper tag pinned beside it.
- PORT CREWS. NEXT DRAW.
- Every apprentice on the barge is on it. The boy you pulled off the board is third.
- **The Brake**: Off. Nobody has touched it since.
- **The Brake**: Worn to the shape of one hand.
- **The Wages Desk**: Eleven weeks of envelopes, sealed, named, and empty.
- **The Wages Desk**: Envelopes. All of them are sealed.
- **A Grate**: Open. There are steps.
- **A Grate**: Something behind it is ticking, not quite in time.
- **A Dent**: It is exactly the shape of a workbench. You can see where the vice was.
- **The Great Hammer**: Resting on a condemned carriage.
- **The Great Hammer**: Down.
- **A Row of Tools**: Taken down, oiled, and hung up with their owners' names on. The ore came in short. Somebody here has been careful about it.
- **A Drive Pin**: Sheared.
- **A Drive Pin**: It drives the hammers. It is brass, so that it breaks before they do.

### `90zz_c_crew.js`

- Every stroke comes down twice. The second one's not on the drawing.
- You don't stand on a bed. If you're standing on a bed, you're stock.
- See the brass pins? They shear if a head comes down on one. He docks us for pins.
- There's a chain by the middle. Pull it, and it pulls you.
- The wages clerk
- A man in a dressing gown
- appr.
- They were already on the stairs. I only had to hold the door.
- Turn your back on it
- The Anvil Deeps
- The roster board
- The freight cage
- The lower lift

### `90zz_d_wire.js`

- Lift it with a nail
- Two work lights go dark. One click.
- Hold off the right wire. Try the left
- Click. Clean, and square, and a very long way up.
- Hold off the left wire. Try the right
- ...Click. You did not hear that one. It was in the nail.
- Two wires. Two answers, on their own. One answer, together.
- That is one of them, on its own.
- Two lights. Two wires go into it. One answer came out.
- A brass tongue, as long as your arm. One end is held. The other is free.
- It finds nobody, and goes back to the start. The anvil is still there.
- Too soon. The weight is still in the wire.
- Too late. It has already gone looking.
- **Look at the tongue**: Not now!
- **Look underneath it**: A loaf, with a bite missing.
- **The Receiver**: Two wires, one answer. The left one is the tower's. The right one was dug.
- **The Receiver**: Two wires go into it, and one brass tongue does the talking.
- They come off, and the wire twitches, and they go straight back on.
- Three tallies, into your coat.
- Six.
- Nine. The plate under the last one is hot.
- **Take the names down**: There are none left on it.
- **Lever the plate loose**: It is still carrying something.
- **The Tally Board**: A square of brick where a plate was. The plate is face down.
- **The Tally Board**: Empty. The iron under the last name is still hot.
- **The Tally Board**: Nine copper tallies. One of them is a boy who wanted to see the boats.
- Off the board, and on to the anvil.
- **Clip the lead to it**: The lead is on it.
- **An Empty Anvil**: Dented. It will always be dented.
- **An Empty Anvil**: The lead is on it. It is the only thing in the room that will not mind.
- **An Empty Anvil**: Nobody's name is on it.
- Something starts down the wire.
- **Let it come**: Not with the lead where it is.
- **The Inspection Lever**: SETTLE. It has been pulled a great many times.
- then get to the switch
- There is nothing coming down it.
- **Cut it**: It is cut.
- **The Return**: Open.
- **The Return**: A knife switch. It is how the answer gets back up.
- on the beat
- The hot plate
- The empty anvil

### `90zz_e_rest.js`

- for the gull
- I'll be at the cage. I'm not being early. I'm just going to stand there.
- You'll want to sit down. That's all. That's the whole of it.
- A woman on a step
- A man with a ladle
- A man mending a wheel
- That chute goes all the way down. Things come up it. Mostly slag.
- The north cage goes when it's loaded. It isn't in a hurry. Neither am I.
- A child in a blue hat
- I can do our door with my eyes shut. I can do EVERYBODY'S door with my eyes shut.
- You have to practise. We do it Tuesdays. Then there's cake.
- There's one more tooth.
- I always put it. I don't know why.
- It is very quiet, and everybody
- keeps thanking me.
- Any one. I have the page ready.
- Bag wet. One letter, come
- Half: north, with the inspector,
- Parcel: held at the station.
- To be called for.
- It's gone red. Is outside usually red?
- **Get in with the scrap**: Not yet.
- **The Freight Cage**: Open. It is a very large quantity of scrap.
- **The Freight Cage**: NO PASSENGERS. It says so three times.
- **The Freight Cage**: It goes again at midnight. NO PASSENGERS.
- **The Freight Cage**: Loaded. It goes north when somebody shuts the gate.
- Nobody comes to ask how long you will be.
- **The Middle House**: The door is not locked. None of them are.
- We didn't wake you. There wasn't anything.
- **A House**: Two handles. The lower one is the one that shines.
- **A House**: Two handles. There is a small hand-print by the lower one, in jam.
- **The Repair Shed**: The chute is quiet.
- **The Repair Shed**: A furnace, and a chute that comes from a very long way away.
- **A Long Table**: Six bowls, and there are four of them. They always put out more.
- **Soup**: It is only soup.
- **Washing**: It froze on Monday. They are leaving it to think.
- I went down and took a rubbing. Of the loaf. It's gone to your baker. URGENT.
- Hello? It's stopped shaking. Has it stopped for everybody?

### `90zz_f_ember.js`

- of the queue.
- **exit**: Up there, he is expecting you. (The next chapter is still being written.)
- **exit**: It goes up to Heartfall. Not yet. Not without knowing what he wants.
- I came for a wash. In the spring.
- I'm only in it to see what it's for.
- It moves. You have to not look at it.
- Somebody let me in front once. I've never got over it.
- Is this the queue for the queue?
- Somebody in the queue
- Up to Heartfall by morning. He's said to be in. He's always in.
- A boy with tongs
- I've got one with a bubble in. I'm not selling that.
- Got a hinge. Got a hinge and a BIT of hinge.
- Don't stand there, you're in front of the fish.
- A boy in a coat
- She put me a pocket in. It goes all the way down.
- There's eleven pins. I've got to give back eleven.
- His brother, in a coat
- It USED to be the biggest coat in the world.
- I sat on one.
- I bid on a door last week. It turned out to be a tooth.
- A dealer in pipe
- It's all pipe, if you look at it long enough.
- I dug this up. I'm buying it back. It's complicated.
- It'll want letting out by spring. Boys do that.
- I've looked at the sluice gate. I don't like who tied it.
- Is that it? Is that the sky? ...It just keeps going, doesn't it.
- A pipe.
- Half a hinge. The good half.
- Eleven yards of chain. It says it's twelve.
- A door, no handle.
- A handle.
- A very large spoon.
- One boot, brass.
- Forty to forty-three. One owner. Sold, to the ledger.
- WATER! ...That's me shouting.
- **o**: EMPTIES. It goes back when it is full of them.
- **o**: North again, whenever somebody shuts the gate.
- **Ride to Emberstead**: Not yet.
- **A Painted Notice**: WE ARE SORRY about the length of the queue. Somebody has repainted it often.
- **The Jeweller**: Small lights in the window. Every one of them was hot this morning.
- **The Archive**: It has burned down twice. A card on the door: SEE THE BATHS.
- **The Dial**: It came down whole. It took nine years to stop being too hot to stand on.
- **The Sluice**: Open. The water comes down like a lot of people leaving a theatre.
- **The Sluice**: Shut. It ticks as it cools.
- **A Wheel**: Too big to sell. They have named it, and moved on.
- **Beads, Cooling**: Brass, spat hot, dropped in water. They go round by themselves.
- **Lots**: Ticketed. Everything here has been refused once already.
- **A Bench**: It says REJECT on the underneath, where you put your hand.
- **Lie down**: Ask at the baths first.
- It is warm the whole way up.
- **Lie down for a bit**: Not yet.
- **The Barn**: Straw. A tent. The tent is indoors.
- **The Barn**: Straw, and a stove pipe that goes through it on the way to somewhere else.

### `90zz_g_lots.js`

- Lot thirty-seven! It's pipe!
- Went for four gold, the lot. I'd have liked the cup.
- If you're after the badge, it's been written down. Twice.

### `90zz_h_baths.js`

- The bath attendant
- The weighing clerk
- I came in for ten minutes. What year is it? ...Don't tell me.
- They hang the books over the deep end. I read the 1st to the 9th while I soak.
- Mind the end one. The water's been going round the wrong way.
- It says private baths cost extra. It doesn't say extra what.
- Across the street, by the warm water. It's a barn. You can't miss it, it's got straw in.
- Eleven pins. I'm counting.
- Whoever sewed that pocket has done it before.
- Duplicate sales. Everything twice. Is it wet? Good. It's meant to be.
- Somebody's written in tonight's page. I don't remember a lot four hundred.
- I've had to find something else to keep my place. It's a biscuit.
- Badge. See drawing
- It is mine. I don't remember it.
- Send me the rest of my
- stationery.
- the next name
- You. The copper one on the end's been paid for. Tonight. I didn't see who.
- It's only a knee. It bends.
- **Wait for the evening**: It is not yours.
- **The End Bath**: Cold. Somebody has put the plug in, and a brick on the plug.
- **The End Bath**: Paid for. The water is going round.
- **The End Bath**: Copper. PRIVATE BATHS EXTRA.
- **A Copper Bath**: Somebody's towel. Somebody's bath.
- **Look up lot forty-two**: You do not know which lot.
- **The Duplicate Book**: Every sale in Emberstead, for the second time. The pages are wavy.
- **Towels**: Warm. Counted.
- **A Bench**: Damp, in the shape of somebody.
- **A Screen**: PRIVATE BATHS EXTRA.

### `90zz_i_bellow.js`

- **exit**: Not with it behind you.
- **exit**: Not with it behind you.
- **exit**: The forewoman wants a word before you go up.
- **exit**: The hooks are on that sled. Nobody goes up without one.
- **exit**: It goes up to Heartfall. Not yet. Not without knowing what he wants.
- A woman with a spoon
- Pull from the knees. The rest of you's only there to complain.
- If the pot's swinging, it isn't your bowl.
- It's turnip. When we're here, it's turnip. When we were over THERE, it was turnip.
- One of the six
- Sit. Eat. Then talk.
- Four hours and nobody's said a number. I don't like it. I've sat DOWN.
- Path's long and you can see. Slide's short and you can't. The beetles'll tell you when something's coming down.
- You! You're thin. Sit.
- HUP!
- Mind your back.
- Fourteen!
- Bowls UP!
- That's OURS, that is!
- You. Courier. Come here.
- It pulls the ash in from all round.
- **Open the damper**: It is open.
- **A Cold Vent**: Open. It pulls at your sleeve.
- **A Cold Vent**: They fit a lid when one dies. Put your hand near it: it breathes IN.
- **The Tool Sled**: Home. Two of the hooks are already out.
- **The Tool Sled**: Picks, rope, and five long hooks. There are tooth marks in the crate.
- **Breakfast**: Seven bowls. Nobody's is more than half full, and nobody has asked why.
- **A Bench**: It has runners. Everything has runners.
- **The Kitchen**: It has moved {flags.bwN\|\|9} times. The pans have been hung so that they all swing the same way.
- **A Row Of Bunks**: Two people are arguing about where to put the first hook.
- **A Row Of Bunks**: The far end is over the crack. Somebody has made the beds.
- **A Number On A Stick**: Where the stove was, that time.
- **Where The Path Starts**: Two rails, and a strip of cloth from everybody who has gone up. There are fewer from people who came down.
- **The Foot Of The Slide**: Everything he has ever thrown away came out of here. Most of it is a town now.
- **Where The Stove Was**: It knows exactly where the stove was.

### `90zz_j_crown.js`

- **exit**: It is all going to come out down there. Not this way.
- The next call will come out into an empty slide.
- **Open it**: It is wedged. Leave it.
- **A Maintenance Hatch**: Wedged. It hums a little.
- **A Maintenance Hatch**: INSPECTION. OPEN BEFORE CALLING. Nobody has opened it in a long time.
- **A Loose Rivet**: One of the beetles has put it down, and gone to look for where it was going.
- **One Pane Of Glass**: Chairs. A slope you take for the far wall, until it goes up, and down.
- **Something To Stand Behind**: Somebody has piled three stones at the foot of it, to say it worked.
- **His Door**: It is open.
- **His Door**: The bolt is the size of a fishing boat. There is one clean place on the iron, about as high as a hand.
- Wait! Wait. Whoever calls him calls everybody. It comes out in the BATHS.
- There was a hatch. Back along the wall.

### `90zz_k_heart.js`

- **exit**: Not past him.
- MIND THE CHAIRS.
- **Open the damper**: It has gone hot. Give it a while.
- **A Cold Vent**: Open, and pulling.
- **A Cold Vent**: It breathes in. He must have fitted the lid.
- Something is in the way.
- **Drag it clear**: It is all right where it is.
- **Somebody's Chair**: On its side.
- **Somebody's Chair**: A stone person, looking at where a dragon usually is.
- The grate is open. The hook only turns in it.
- **Haul on the hook**: Not now.
- **Rauth**: A very large animal, listening to his own chest.
- **Rauth**: The grate has shut on the hook.
- **Rauth**: The hook is in the grate. The grate is open.
- **A Chair**: The cushion has been patched. Then somebody patched the patch.
- **A House**: There is a light on. It has been swept.
- **The One Facing The Door**: A man with one hand over the lock of a leather case. His coat is buttoned wrong.
- **The One Facing The Door**: He was on his way out.
- **A Rack Of Umbrellas**: Forty or so. He has never once been rained on.
- **A Rib Of Brass**: Too hot to stand near.
- **A Rib Of Brass**: One of his. An old one. He has grown out of it.

### `90zz_l_pulse.js`

- Sit, if you like. There is one with nobody in it.
- It is doing it again. Listen.
- You may borrow an umbrella. ONE.
- I turned them every spring, so nobody would fade.
- Mind the small one. The spectacles are loose.
- **Wind it**: It will not turn.
- **A Floor Chain**: It runs across the glass, and in under him. Somebody used to use this on him.
- **Break it**: Not now.
- **A Brass Hinge**: Broken, and a good thing too.
- **A Brass Hinge**: It holds a plate the size of a door. There is a gallery, so that somebody could oil it.
- **A Cooling Cup**: The Heart of the works. It is about the size of a cabbage. It ticks as it cools.
- **A Cooling Cup**: For something hot, and round, and about the size of a cabbage.
- **A Sloping Rail**: From his chest to the cup. He has never let anybody use it.
- **An Inspection Gallery**: For looking at a dragon from the side.
- **Talk**: He is busy.

### `90zz_m_home.js`

- Off the backs of a hundred chairs. As many as could be read.
- A goblin town, four minutes slow
- A goblin town, getting by
- A goblin town, on time
- A goblin town, stuck at the Hour

### `90zz_n_case.js`

- "IM Fell English","Palatino Linotype",Palatino,Georgia,serif
- 07130f 7cbc98 479072 2d6a54 1d4a3c 12302a 2a2630 f4efe0 2a141a f2cea4 e0ac82 dcd4c4 c58763 b7aeac 8b8492 9c5f50 6e3f4c f0cdb2 dfb096 8a5550 f8e6d0 c08a74 2e1612 f4d4b8 fbe9d4 e4ba9a cc8e66 a86a4c c88e74 7c463c 94584a f6d4aa e6b288 24140e f6dc96 e6bc62 9a6428 c8923c 6a3f1c 120e12
- Record of the hearing. Witnesses, in order.
- We'll be at the umbrellas. We're not LEAVING.
- I'll be at the umbrellas. I'm not LEAVING.
- I tried asking. I was LOUD.
- This one is only the STICKS.
- Is it meant to take this long?
- Was that YOU?
- I'm taking a watchman his collar back. If you've got something going that way, I can take it.
- Read the back
- Write it down
- I did the letters with one claw.
- Is it spelled right?
- I'll be at the bottom. Don't sign anything.
- They are building a LIFT. People may come UP.
- I have been asked not to help.
- When they come in, do I look at them?
- I went through their pockets. For the NAMES.
- He was grey for so long. I had got used to it.
- **Read the back**: You have the names already.
- A paper tag.
- **F**: Tib. He is about six.
- **F**: Hesper. It was sewn into her mitten.
- **F**: Joss Tully. His lunch is still in his pocket. Somebody dusts it.
- **F**: Gran. It was on the parcel in her lap.
- **F**: B. Askew. Off the handle of a pick.
- **F**: Dear Sir. It was the only letter he had on him.
- **F**: A. Lowe. Two ferry tickets in his hat, and one of them is a child's.
- **F**: Sister Ade. She wore it on a pin, so that people would ask.
- **F**: Counter 3. That was on his badge.
- **F**: Edda. It was inside her ring, with half of another name.
- **F**: Captain. It was on the hat.
- **F**: The Patient Ann. That might be the boat.
- **F**: M. Hale. It was on the collar, for the laundry.
- **F**: Oaks. It was tattooed on, with a heart round it.
- **F**: Old Ned. Somebody called it out, and he heard.
- **F**: Finch. It was on the back of a playing card.
- **F**: H. Mossop. The rest was on his sandwiches.
- **F**: Ilse. It says so in the left boot. The right boot says Anna.
- **F**: Worn away. Somebody very large leans on this one.
- **F**: A question mark. He has gone over it twice.
- **F**: Two names, one on top of the other. You can't read either.
- **F**: That isn't a name. You write it down anyway.
- **F**: A paper tag. {CSENM[w.n][2]}
- **F**: A paper tag. There is a number on it, and room for a name.
- **F**: There is something cut into the back of it.
- **F**: Empty. It still faces the door.
- **F**: The petal is on his sleeve. Wait longer than you think.
- **Wake him**: He is awake.
- **Wait with him**: Not yet.
- **His Own Chair**: He has turned it round. It faces the door.
- **His Own Chair**: It faces him. He has never fitted in it. He keeps it dusted.
- **Your Boot**: It can stay there.
- **A Measuring Tape**: It goes all the way down.
- **An Umbrella**: Good as new. He has never been rained on.
- **An Umbrella**: It is for somebody about four.
- **An Umbrella**: Only the sticks.
- **An Umbrella**: There is a name in the handle. It is the maker's.
- A voice, down the slide
- Thirty-ONE?
- A porter with a pencil
- There's a BEETLE on it!
- Thirty-TWO!

### `90zz_o_lift.js`

- Mind the ice. It lives here.
- It is putting out more than it takes in. I checked.
- I counted the crew. They are all here.
- I missed a connection here once.
- There is a hook by the door. For coats.
- It was a road, when I drew it.
- Small boots. All in pairs.
- Somebody labelled a wood.
- I would have put a handrail.
- I have it. Go on.
- Let's follow the mittens home
- A little further on foot
- A hand from the Forge
- It went in without you.
- The machines agree. The owners don't.
- It's in!
- West line's clear. I can run you to the old junction.
- Down a hand!
- Straight! I said STRAIGHT!
- Most of the teeth are worn. Let them go by. One is not.
- Worn. It skates off.
- Not that one. Let it go by.
- The hook slides. The rack does not mind.
- The lamp on the hook lights when the gap is level.
- Watch the bright one come up. Let the others pass.
- One. You are hanging crooked.
- Now the other side.
- So THAT'S where the draught comes from.
- It is quicker than I remember. Nobody took my ticket.
- **Ride to the old junction**: Not from here.
- **Ride back to the Bellows**: This is the Bellows.
- **The Ore Cage**: The governor turns. Somebody has hung a coat on it already.
- **The Ore Cage**: The governor turns with the Heart. So does everything it is joined to.
- **The Ore Cage**: It is still coming down.
- **Work the brake**: It is set.
- **Ride up to Frostbell**: Not until the hooks hold.
- **The Inspection Basket**: Hooked on, both sides. There is room for four, and a case.
- **The Inspection Basket**: Wicker, and a brake with two hooks. The hooks are polished from missing.
- **The Inspection Basket**: Two boards by the dispatch room. Everybody had been walking round them.
- **The Sorting Wall**: Seventy-two holes. The bottom row is all one address: TO BE CALLED FOR.
- **Names in Chalk**: Everybody who has come down to look at the lift. Beside each one: NO. Crew Seven came twice.
- **A Station Sign**: Somebody used to polish it.
- **The Old Cage Line**: Swept. There are new sleepers as far as the lamp goes.
- **The Inspection Lift**: It goes up a tooth, and stands. You could set a watch by it.
- **The Inspection Lift**: It goes up a tooth, and stands. Most of the teeth are worn.
- **The Inspection Lift**: Two racks, going up. They have not stopped since it was built.

### `90zz_p_supper.js`

- For stone. For him.
- Bring the brass.
- Counted on foot. O.
- First witness, age 9
- It comes down from Tobin's. We used to run. Nobody runs now.
- Don't look at the bucket. Look at the next person.
- I got a new bucket. I miss the hole.
- Nine yards each. We measured it.
- It is still the one queue. We face the other way.
- I am end man. I pour.
- Four o'clock used to come and get me. Now I use a candle.
- I marked the candle. It says DOUGH, then it says PANIC.
- Four o'clock came this morning. I burnt one, from nerves.
- I gave the candle to my sister. She likes the PANIC part.
- Breakfast. We had a vote about when it is.
- You can have it twice. Most people do.
- Breakfast ENDS now. It's the best thing about it.
- It's at seven! It was at seven yesterday, too!
- A water carrier
- A girl selling breakfast
- Pair seven. We do from the bread to the singing.
- We don't stop. We don't have to, we just don't.
- I have carried things. I am unbearable about it.
- He counts. I do the lantern.
- Tess first. She has had her hand out since Tuesday.
- There's a rota. You're Thursdays.
- It isn't ready.
- Out of the way. You're standing in the smoke.
- It's still face down. I checked.
- You ate both bowls. I'm not cross. I'm counting.
- That's forty-one. Forty of them are spoons.
- You have to press, and not mean it.
- She sings now. Eleven volunteers, and they all sing.
- I had a sit down on Tuesday. I might have another.
- Mine's the big one.
- I did it again last night. By myself. A dog came.
- I slept. On purpose. Lying down.
- She walks it faster than me. She doesn't look at the moon.
- The girl on the step
- I'm to go to bed after. In the bed.
- We are third from the end. It is a position of trust.
- Out from the knee. We tell the others.
- A callus. We grew it Ourselves.
- Hark. It is ten past. It was not ten past for WEEKS.
- Four minutes slow. It's allowed.
- Tick. Then it does the other one. I'd forgotten the other one.
- Two bowls out, two bowls back. I count them.
- Beds are free. They have been since you left. I aired yours.
- height 1.4s ease-in-out,opacity .4s
- Along the bright edge. Slowly.
- That was the one beside it.
- He won't mind. Slowly.
- Slowly.
- That took you two all afternoon.
- I did.
- Bring that in. Orris has got two tables.
- It is nearly seven. You can hear somebody practising.
- They want you at the tower
- Somebody is sitting on the well, with two bowls.
- Something smells of onions
- He has measured every table in here. He measured Marigold's tray.
- I've got a freight map this size. We've been waiting for a table.
- I've walked that road. I had lunch on it.
- Every map is right. That's what's wrong with them.
- It needs a bigger table.
- Finish at the clock. I've been late before. I can wait for a table.
- I'm not leaving it on the table. I'm sitting here.
- Mind the gravy.
- Eat something. It's not going anywhere.
- I kept yours. It hasn't got any warmer.
- Put a hand around the bowl
- . It is four minutes slow, and nobody has mentioned it.
- It says five to twelve. It has said so for weeks. People still look up.
- Two brass watchmen walk the short stretch together. The hour is back in its socket.
- Forty years of them. Today's says: "Stone in. Collar in. One mark filed, visitor."
- The rim is still warm in two places. Cold pine air comes up the shaft.
- Cold pine air comes up the shaft. Somebody has swept the rim.
- **One of Nell's doors**: It has been wiped. It says THANK YOU, and BRING BACK THE BUCKETS.
- **One of Nell's doors**: The rota, chalked over a wood. Eleven pairs for the watch. Pair twelve is you, and a question mark.
- **The Pump**: A sign, in dark ink: PUSH DOWN. NOT YOU, MAJESTY.
- **A Half-barrel**: It is full. It came here hand to hand.
- **A Bucket**: On its way.
- **Two Bowls of Stew**: One is steaming.
- **Look at the maps**: Not tonight.
- **Two Tables**: The survey, the map, and one page face down.
- **Two Tables**: They are not quite the same height. Somebody has put a coaster under one leg.

### `90zz_q_vale.js`

- A clean bucket, upside down on the step. Somebody has polished it.
- Three buckets in a row by the step. All dry.
- **door**: Nine pairs of boots on the step. The smallest pair is on top.
- Wet footprints, going in. Small ones.
- A note on the door: GONE UP TO THE PUMP. BACK WHEN IT WORKS.
- **door**: Thirty places laid out for turnips. The winner's is empty. The king took it with him to announce it.
- **A Numbered Peg**: Number nine. Grown by Pebble. Measured by Pebble.
- **A Numbered Peg**: Number twelve. Measured four times. Somebody has oiled it.
- **A Numbered Peg**: Number three. A small sign: DO NOT SING TO IT.
- **A Numbered Peg**: Number twenty. It has a neighbour's ribbon on it. The ribbon has been cut.
- **A Numbered Peg**: Number one. It was number two until yesterday.
- **Turnips**: Entered for longest. They are still growing, very slowly.
- It is lit.
- It takes at once. Somebody down in the square looks up.
- **The Lookout Fire**: It is still going. You can see it from the square.
- **The Lookout Fire**: Laid, dry, and never lit. The whole vale is under it.
- **door**: Rye to the rafters, and a cat on top of it. The miller's mark is on the door.
- **Rye**: Up to your chest. It moves a little after the wind does.

### `92g_cellar.js`

- **The last stair**: Something large is breathing down there.
- **The last stair**: It goes on down.

### `92j_world.js`

- The hour lets you go. It is just before.
- **The Turn-Stone**: It is warm in your hand. It holds {inv.stones} turns.
- **The Turn-Stone**: It is warm in your hand. It holds one turn.

### `92n_below.js`

- Quieter now. Not empty.
- Three floors, and something large at the bottom.
- It has gone quiet. Things still live in it.
- Grey breath comes up out of the ground. Something down there is large, and growing.
- Go down?
- **PASV.surefoot**: Blows that knock him back on the clock knock him less than half as far
- **PASV.farsight**: Sees it coming: his first turn in a fight comes sooner
- **PASV.lightfoot**: A lighter step: a little quicker on the clock
- **PASV.shadowfoot**: A lighter step, and +5% dodge

### `92p_specials.js`

- Hold. Let go on the gold.
- Tap as the light crosses each mark.
- The way each arrow points. Quick.
- Swipe the way each arrow points. Quick.
- Tap, again and again!
- Tap as each ring closes.

### `92y_coast.js`

- That's short weight.

## The journal (162)


### `65_dialog.js`: Shops, the inn, the bench and the notice board

- A Champion bandit has been robbing carts on the Petal Road.
- Something big prowls the Grove at dusk. Pilgrims are scared to go.
- A Champion beast has made the Capwood its own.

### `72_quests.js`: Bosses, and Inch's hints

- Follow the Petal Road north to Tumbledown.
- Find whoever is in charge of Tumbledown. Try the King's Hall, north of the plaza.
- Help Tumbledown with two of its troubles: Tobin's pump, Bramble's stew, the Mill Cellar. ({townDone()}/2)
- Tell Nell that Tumbledown is back on its feet (King's Hall).
- Hear Sister Ashlow out, in her house by the shrine.
- Find Sister Ashlow in Petalfall Grove, west of town.
- In the walled garden, get the three stone faces to look at one another. They turn when you WAIT (Space).
- Find the Wake-Petal at the bottom of the Sunken Dial, under the garden.
- Go up to the King's Hall. Nell has the king by the elbow.
- Lay the Wake-Petal on King Grubnose's hand, in the plaza.
- Take the Petal Road east, to the toll.
- Go in at the gate, to Mudgrin's Keep.
- Get past Snag's gate. Or take the quiet way, under the roots.
- Get past the Tolling Gate and find Verek Mudgrin.
- Get past Verek Mudgrin. His gauntlet takes back the first blow: waste a small one on it.
- Defeat Verek Mudgrin. When his gauntlet glows, he will undo the next hit he takes: bait it.
- Bring the Hour-Stone home to King Grubnose.
- Lantern Night: be in the plaza after dark. (Marigold at the inn can let you rest until evening.)
- Chapter One is done. The well has opened onto the Mistlands. Finish your errands: Chapter Two waits below.
- Find Pebble's goat, Turnip, somewhere in Petalfall Grove.
- Turnip went home. Tell Pebble.
- Pebble and Turnip are together again.
- Catch 3 Wisp-lights for Professor Tinwhistle: click a wisp when it drifts within 2 tiles. ({inv.mat.wisp\|\|0}/3)
- Bring the Wisp-lights to Tinwhistle at the inn.
- Tinwhistle has his wisps, and you have a chronologist.
- End the Rot Mother at the bottom of the Rot Below (south-east Capwood).
- Tell Mother Rosecap the rot is gone.
- The Capwood is healing, and its roots have parted.
- Someone is locked in a cell in Mudgrin's Keep.
- Grell is free, and angry at the right people.

### `90n_watch.js`: The Watch (C01.3)

- Somebody took a lantern to pieces in the orchard, north-west of the inn. Look by the gap in the far wall.
- Someone is taking a lantern to pieces in the orchard, north-west of the inn. There is a gap in the far wall.
- Show the striped glove to Snout, at the south gate.
- The thief was a toll guard.
- Walk the watch beside him, so he can eat. Wait (Space) to keep in step. Bread: {'●'.repeat(wkLeft())+'○'.repeat(5-wkLeft())}
- Find the house with a pear over its door, in the east of town.
- Show the brass tag to Snout, at the south gate.

### `90p_rowcross.js`: Rowcross and the washing green (C02.3)

- Carry the basket to Rowcross. The steps down are in the meadow past Tobin's workshop.
- Put Nell's note on the line, by the near bank.
- Hang the sheets with Nell, on the green beside the Mudfoot House.
- Look round the house with the painted doors.
- Nell paints scenery.

### `90q_tobin.js`: Tobin's pump (C02.1)

- Pull the pump handle in Tobin's workshop. Count the clicks.
- Get the water into the trough.
- The pump runs. The lower lane had the first bucket.
- The pump runs. The kitchen had the first bucket.
- The pump runs again.

### `90r_stew.js`: Bramble's stew (C02.2)

- Three sacks. Nobody ever signed for them.
- Ask Bramble about the stew.
- Go through Bramble's kitchen. Knock at the toll store.
- Carry the sacks to Bramble's counter.
- Feed both lines in the yard.
- Both lines ate from one pot.
- The sacks are back in the kitchen.
- Tumbledown eats tonight.

### `90s_mill.js`: Dunnet's mill (C02.2 and the way home in C02.3)

- Go down the hatch in the mill. Follow the grain.
- Find Dunnet at the mill, on the Petal Road.
- Tell Dunnet his cellar is quiet.
- Dunnet can sleep.

### `90zc_roots.js`: Under the roots (C04.1)

- The conscript's drain is under the keep. The way is east off the toll road, past the Lantern Stumps.
- A quiet way round the toll gate, east off the road. Ask at the Lantern Stumps.
- Follow the dry stream to the foot of the keep.
- There is a drain under the keep, child high.
- It is black under the keep. The Lantern Stumps sell light.
- You came up in the old laundry.

### `90zd_keep.js`: Mudgrin's Keep (C04.1, C04.2)

- A voice in the keep's cell is asking for paper.
- Grell's letter is written. He is still behind the bars.
- Grell is out. He has not said where he is going.
- Grell has gone home to the ferry, with his own letter.
- Grell walks with you. His letter goes out by the next cart.
- Verek takes back the first hit. Land a second before he moves.
- Blank. I do not know who is on tonight. Nobody, I think.

### `90ze_lantern.js`: Lantern Night (C05.1)

- King Grubnose is offering a reward.
- Lantern Night. Nell is on the green, south of the well.
- Lantern Night. Sit down for the show.
- Take the lantern up to the clock tower. No hurry.

### `90zf_eye.js`: Something enormous (C05.2)

- The Hour-Stone has gone north, to Frostbell. If the glass breaks, bring the brass.
- The Hour-Stone has gone north, to Frostbell. The watchman by the well wants a word.
- Chapter One is done. The well has opened. Finish your errands.

### `90zg_post.js`

- Go over the edge of the well.
- Follow the yellow mittens.
- Rimehollow. Find a room for the night.
- Take the mail rail up to the Wolfgate.
- The Wolfgate shuts a little with every step. Something is knocking under Frostbell.
- Frostbell. Her rope is cut.
- Open the shutters. Hold the aisle. Let her ring it.
- Sign for it.
- The marked door home stays open.
- Chapter One is done. The Hour-Stone has gone north, and so have you.

### `90zj_school.js`

- One of the return drawers at the sorting house still opens on the well side. There may be an answer.
- A pair, and a spare left.

### `90zp_south.js`

- The parcel is still wrapped.
- Take the stair below the Wolfgate, down to the old landing.
- The salt packet is slower. Ask her master.
- Ferrymoor. Ask at the pilot exchange who made the barges.
- Not everyone fell. Find out who stayed standing.
- Go with Sella after her skiff. At a fork, stop rowing.
- Nineteen bundles, and two lists.
- Take the reeds to the dispensary window.
- Sella has something to do at the pilot exchange.
- See the first transfers ashore.
- Look at the register, then back over the sand.
- The tide is out. Go with Inch, over the sand.
- The tide will wait. Go aboard.
- The river goes up from here.

### `90zv_stair.js`

- Six days upriver. Go aboard at the quay.
- The folded paper is for the man at the weighbridge.
- The apprentices are loading for the coast. Look at their tags.
- Beren has found something to listen to, halfway up.
- Up the Stair, to Hollowhearth. Find the way behind that wall.
- Seven households. Find who is answering the tube.
- The public regulator shuts every valve it did not write down.
- See them up to the high level.
- Down, to the forge.

### `90zx_behind.js`

- Up to Hollowhearth. The public map will say who is behind that wall.
- In by the kitchen's flour hatch, or along the ledge under the vent bells.

### `90zy_golem.js`

- I read them out every hour. Harrow. Pell. Vane. It isn't policy. I just do it.
- Seven, in chalk. There'll be a hearing. I've hidden the sponge.
- If somebody opened a valve I'd have to write it down. I'm out of ink. I've checked twice.

### `90zz_a_seam.js`

- Hollowhearth's lower lift goes all the way down, to the ore.
- Through the mine. The rock down here finishes things.
- The next roster is already on the board.
- He has his fist around the brake.
- Under the grate. Find where the weight goes.
- There is somebody at the foot of the lift, in a dressing gown.
- Hemmer's Rest. Nobody wants anything.
- North, with the scrap.
- Out of the tunnel, at Emberstead. (The next chapter is still being written.)
- It's gone quiet through there. I tapped a nail in, and it stayed where I put it.
- My granddad cut that seam for the ore. HE never said anything about selling the hours.

### `90zz_f_ember.js`

- Emberstead. Ask at the baths about a bed.
- The barn, by the warm water.
- There is an auction, down on the dial.
- They keep a second set of books at the baths.
- The copper bath at the end. After dark.
- He is expecting you, up the pilgrims' road. (The next chapter is still being written.)
- Out of the tunnel, at Emberstead.

### `90zz_i_bellow.js`

- He is expecting you, up the pilgrims' road.
- He was expecting you.
- The Bellows. Sit down and eat something.
- A drake has the camp's tool sled. The hooks are on it.
- The forewoman has something to lend you.
- Up to Heartfall. The path is long. The slide is short.
- The next call must reach him alone. Turn the bath line, and wedge it.
- Put your hand on his door.
- He is in.
- The third one. Behind the umbrellas. (The next chapter is still being written.)

### `90zz_m_home.js`

- The third one. Behind the umbrellas.
- The chairs have names. Write down as many as you can read.
- The Bellows. They are putting the Heart to work.
- The old junction, under the Wolfgate. The brake needs the beat.
- Follow the mittens to the marked door.
- Tess has her hand out.
- The watch has changed. There is another tomorrow, at seven.
- Stay for the change of watch.
- Nell will be on the well after seven, with two bowls.
- Somebody is sitting on the well, with two bowls.
- The inn. Orris wants a bigger table.
- Saltstair, by the freight line. (The next chapter is still being written.)

## Cards: the big words across the screen (142)


### `30_world.js`

- A NEW PLACE

### `40_time.js`

- {c.name.toUpperCase()} WAITS AT THE INN
- Your party is full (4). Swap at the inn.
- {c.name.toUpperCase()} JOINS!
- {HD(c.hid).race} {HD(c.hid).cls}
- UNDONE
- The Turn-Stone bends the hour back... {inv.stones} charge left
- The Turn-Stone bends the hour back... {inv.stones} charges left
- BATTLE
- Every hero takes their own turn. Watch the red tiles.
- VICTORY
- {n} foes beaten
- {n} foe beaten
- CHAMPION BEATEN
- It dropped a chest
- RELENTLESS
- {P.name} refuses to fall
- REBORN
- The phoenix feather burns away
- LEVEL UP!
- {h.name} is now level {lv}

### `50_abilities.js`

- RAGE!
- +3 ATK, fast attacks
- WILD SHAPE
- +15 HP, +3 ATK, maul everything

### `55_act.js`

- IT'S A MIMIC!
- TREASURE!

### `65_dialog.js`: Shops, the inn, the bench and the notice board

- DAY {dayNum()}
- You wake rested. The Turn-Stone glows again ({inv.stones}).

### `70_maps.js`: Places: first visits and the old dungeons

- THE CELLAR IS QUIET
- 3 Scrap
- THE WAKE-PETAL
- A petal that still remembers the morning
- BARKSKIN CLOAK
- A gift of the healed Capwood
- THE BANDIT ARMORY
- {GEAR[w].n} and {GEAR[a].n}
- THE STONES ARE AWAKE
- The rune door grinds open

### `71_npcs.js`: People of the Vale: what they say when he talks to them

- THE CLOCK STRIKES
- For the first time in two hundred and forty years
- {String(Math.floor(m/60)).padStart(2,'0')}:{String(m%60).padStart(2,'0')}
- The lanterns are lit

### `72_quests.js`: Bosses, and Inch's hints

- THE RAT KING
- Keeper of the Mill Cellar
- THE ROT MOTHER
- Fire hurts her. Spores do not.
- THE TOLL GATE IS OPEN
- The road east leads to Mudgrin's Keep
- THE ROT IS ENDED
- The Capwood breathes again

### `73_winding.js`: Knots

- KNOT LEVEL {lv}
- +3 max HP, +1 attack · gone when you leave
- +3 max HP · gone when you leave
- THE KNOT IS UNTIED
- THE HOUR LETS YOU GO
- YOU WALK OUT
- {w.name} is quiet
- You wake at the entrance, unhurt. Experience and gold kept; {n} boon gone.
- You wake at the entrance, unhurt. Experience and gold kept; {n} boons gone.
- {w.name} cleared. {n} boon fade; the Echo stays.
- {w.name} cleared. {n} boons fade; the Echo stays.
- {'Reached floor '+Math.min(fl,wFl(w))}. {n} boon fade.
- {'Reached floor '+Math.min(fl,wFl(w))}. {n} boons fade.

### `74_jobs.js`

- {J.n.toUpperCase()} · JOB LEVEL {lv}

### `75_tutor.js`: First steps: what he is told to do, the gear, the first Knot

- BORROWED CLOTHES
- A sword and a mail coat. They nearly fit.
- A bow and a green cloak. They nearly fit.
- Two knives and a dark hood. They nearly fit.
- A walking staff and a winter robe. They nearly fit.
- Arms and armor. They nearly fit.

### `75b_cart.js`: One more passenger: the cart (C01.2 and the ride of C01.3)

- THE BRASS FIST
- It closes when you move
- TURN-STONE
- In a fight, it takes one turn back. Then it sleeps until you do.
- ⌛ takes back your last action. One charge.
- U takes back your last action. One charge.
- THE STOPPED HOUR
- CHAPTER ONE

### `90x_garden.js`: The stone garden (C03.3)

- A RIBBON OF MORNING
- It goes down through the soil

### `90y_sunk.js`: The Sunken Dial (C03.3)

- THE HOUR STARTS OVER
- TWO WAKE-PETALS
- Each still holds an instant of true morning

### `90zb_toll.js`: The toll road (C04.1)

- THE TOLL GATE IS OPEN
- Mudgrin's Keep is through it

### `90zd_keep.js`: Mudgrin's Keep (C04.1, C04.2)

- THE HOUR-STONE
- Bring it home to Tumbledown

### `90ze_lantern.js`: Lantern Night (C05.1)

- LANTERN NIGHT
- Nell has taken every door off her cupboards

### `90zf_eye.js`: Something enormous (C05.2)

- FROSTBELL
- The place of posting

### `90zg_post.js`

- THE WRONG SIDE OF WINTER

### `90zi_rime.js`

- RIMEHOLLOW

### `90zj_school.js`

- MORNING
- {String(Math.floor(m/60)).padStart(2,'0')}:{String(m%60).padStart(2,'0')}

### `90zk_gate.js`

- THE WOLFGATE

### `90zl_bell.js`

- THE BELL PRIOR
- One minute, two hundred and forty years

### `90zm_dispatch.js`

- THE WRONG SIDE OF WINTER
- The end of the chapter

### `90zo_hollow.js`: The Hollow: he wakes (C01.2)

- The Hollow
- South of the Petal Road

### `90zs_reeds.js`

- THE REED STALKER
- It wades where the boats go

### `90zy_golem.js`

- THE ATTENDANT
- It puts back whatever was written
- ONE AND TWO
- THREE, FOUR AND FIVE
- SIX AND SEVEN
- It has heard them. Now it protects them.

### `90zz_a_seam.js`

- THE SEAM OF HOURS

### `90zz_b_forge.js`

- THE ANVIL DEEPS
- THE MASTER OF SECONDS
- He has his fist around the brake
- THE BEDS ARE RUNNING
- With him on them
- NOBODY ELSE IS HOLDING IT

### `90zz_e_rest.js`

- HEMMER'S REST

### `90zz_f_ember.js`

- EMBERSTEAD

### `90zz_i_bellow.js`

- THE BELLOWS
- THE SCARRED DRAKE
- It has the tool sled

### `90zz_k_heart.js`

- HEARTFALL
- RAUTH
- The hook is in. It wants to come out

### `90zz_l_pulse.js`

- THE LAST INSPECTION
- The plates are turning inward
- A PULSE OF HIS OWN

### `90zz_p_supper.js`

- {String(Math.floor(m/60)).padStart(2,'0')}:{String(m%60).padStart(2,'0')}
- SUPPER, EVENTUALLY
- The road opens

### `92g_cellar.js`

- THE HOUR LETS YOU GO
- Back at the stairs. What you learned, you keep.

### `92j_world.js`

- THE HOUR LETS YOU GO
- An hour gone. What you learned, you keep.

### `92l_growth.js`

- LEVEL {lv}
- +{BTGR.hp} health, +{BTGR.atk} attack
- STRONGER
- +8 health, for good

### `92n_below.js`

- THE ROT MOTHER
- She hates fire

## Notes and refusals: the small words the game says (426)


### `40_time.js`

- {JOBS[myJob(h)].n}s cannot use {gearKind(id).toLowerCase()}. {GEAR[id].n} suits: {gearWho(id)}.
- Your Turn-Stone is dim. It drinks from your rest: sleep to refill it.
- Nothing to take back.
- BORROWED TIME
- back up
- {P.name}'s rage fades.
- {P.name} returns to their own shape.
- SLOWED
- SNARED!
- POISONED
- SPLASH!
- FIZZLE
- SLAM!
- "Hey!"
- CRASH!
- +{g} RALLY
- IMMUNE
- WEAK!
- FRIENDLY FIRE!
- +{xp} XP
- OVERCLOCK!
- HEX JUMPS
- DODGE
- DOWN!
- {P.name} is down! Beat the battle and they will get back up.

### `45_ai.js`

- INTERRUPTED
- stunned
- miss
- RIPOSTE READY
- BOYS! TO ME!
- ...rise...

### `46_wits.js`

- READ
- TURN STOLEN ×{n}
- TURN STOLEN
- OFF BALANCE

### `50_abilities.js`

- Nothing there to bash.
- Nobody close enough to spin at.
- No room to charge.
- No shadow to step into.
- LOST YOU
- GET OVER HERE
- Too big to pull, and too close to zip to.
- Nothing to hook within 6 tiles.
- Already hexed.
- HEXED
- {m.n} is too big to swap.
- Nothing to cleave.
- No room for thorns there.
- -½ TURN
- Not enough history yet.
- Something is standing where you were.
- {ab.n} is cooling down ({Math.ceil(a.cd)} turns).
- Bears cannot cast that.
- You have no {ab.n}.
- No enemy in sight.
- No enemy in range.
- No valid target.
- ECHO!
- None left.

### `55_act.js`

- No potions left! Tobin can brew more from capcaps and petals.
- {P.name} drinks a potion.
- wait
- ON YOUR FEET!
- Deep water. Nobody here can swim, but shove a foe in and the splash stuns them.
- You cannot leave in the middle of a battle!
- DANGER! again to step
- That tile will hurt. Press the same direction again to step on it anyway.
- TWIN!
- No time to climb down: you are in a battle!
- +1 POTION
- Found: {s.n}. {s.d}
- Found: {it.n}.
- +{n} Blossom Petal
- +{n} Soft, pink, and it still smells of a morning that never ended.
- +{n} Capcap
- +{n} A fat little mushroom. Bramble swears it is edible.
- +{n} Scrap
- +{n} Bent nails, gears and hinges. Tobin will want these.
- +{n} Blue Ore
- +{n} Rock with a vein of clock-blue. It hums when you hold it.
- +{n} Wisp-light
- +{n} A pinch of Unbound light, still moving in your hand.
- SEALED
- The chest is held shut by the hour. {MD[bk].n} still has a turn to take.
- +1 POTION

### `56_weapons.js`

- TWIN!
- Walk into a foe to attack it.
- No foe within {WPN[wpnOf(P)].rng} tiles in sight.

### `60_interact.js`

- Not now.
- Not enough gold ({c}).
- You drop {c} gold in the box.
- You cannot reach it.

### `65_dialog.js`: Shops, the inn, the bench and the notice board

- *You have {inv.gold} gold.*
- Not enough gold.
- Bought {GEAR[k].n}. Equip it from the party screen (I).
- Not enough materials.
- Crafted: {r.n}.
- Bounty claimed: +{b.gold} gold.

### `70_maps.js`: Places: first visits and the old dungeons

- Found {GEAR[w].n} and {GEAR[a].n}. Equip them from the party screen (I).
- TOLL! open
- SLAM
- CLUNK

### `71_npcs.js`: People of the Vale: what they say when he talks to them

- New quest: {q.n}
- Quest complete: {q.n}
- **QUEST COMPLETE**: {q.n}. {stepText(q.st[n])}
- Journal updated: {q.n}
- The party eats. Everyone is healed.
- Pebble gives you a Blink Scroll and 25 gold.
- Mother Rosecap's blessing: +4 max HP for everyone in the party.
- {h.name} will wait at the inn.
- Your party is full (4).

### `72_quests.js`: Bosses, and Inch's hints

- Quest complete: {q.n}
- Journal: {stepText(q.st[qs[id]])}
- TOLL'S FIFTY GOLD. OR YOUR TEETH.

### `73_winding.js`: Knots

- OPENING MOVE
- BORROWED TURN
- HIS HIDE SOFTENS
- empty
- squeak!
- No time to climb out: you are in a battle!

### `74_jobs.js`

- Nothing in the line.
- No one there to hit.
- Nobody within two tiles.
- {J.n} reaches job level {lv}. {tt}
- You learn the ways of the {JOBS[id].n}.
- Main job: {JOBS[id].n}.
- COUNTER
- RETURN FIRE
- SMOKE
- HEXED

### `74b_hero.js`

- {GEAR[id].n} goes back in your pack: an {w} cannot use Sword.
- {GEAR[id].n} goes back in your pack: an {w} cannot use Bow.
- {GEAR[id].n} goes back in your pack: an {w} cannot use Daggers.
- {GEAR[id].n} goes back in your pack: an {w} cannot use Staff.
- {GEAR[id].n} goes back in your pack: an {w} cannot use .
- {GEAR[id].n} goes back in your pack: an {w} cannot use {ARM_WT[g.wt]\|\|''} armor.
- {GEAR[id].n} goes back in your pack: an {w} cannot use Charm.
- {GEAR[id].n} goes back in your pack: a {w} cannot use Sword.
- {GEAR[id].n} goes back in your pack: a {w} cannot use Bow.
- {GEAR[id].n} goes back in your pack: a {w} cannot use Daggers.
- {GEAR[id].n} goes back in your pack: a {w} cannot use Staff.
- {GEAR[id].n} goes back in your pack: a {w} cannot use .
- You put on the {GEAR[c].n}.

### `75_tutor.js`: First steps: what he is told to do, the gear, the first Knot

- Move a finger.
- Walk to the cart. Tap the ground, or use the arrows.
- Walk to the cart. Arrow keys, WASD, or click the ground.
- He takes every turn you spend. Give yours away: tap ⏳.
- He takes every turn you spend. Give yours away: press Space.
- Get past the brass fist.
- Something fell from the cart. Pick it up.
- Take a step, then take it back: tap ⌛.
- Take a step, then take it back: press U.
- Someone is missing. Look under the cart.
- Stay a moment.
- Walk with the cart to Tumbledown.
- Equipped: {K.map(id=>GEAR[id].n).join(', ')}. See your gear in the party panel.

### `75b_cart.js`: One more passenger: the cart (C01.2 and the ride of C01.3)

- TURN TAKEN
- wait
- CLICK
- **KEPT**: A damp receipt

### `80_ui.js`

- The party gains {p.n} ({p.d})
- {h.name} learns {p.n} ({p.d})
- You stop: battle!
- Game saved.

### `90ba_turn.js`

- **Look around**: ↺ and ↻ turn the view.
- **Look around**: E and R turn the view.

### `90n_watch.js`: The Watch (C01.3)

- **KEPT**: A brass tag
- **CARRYING**: A plate of fried bread
- munch
- krrk
- Baskets?!
- rrrip
- hup
- **KEPT**: A striped glove

### `90p_rowcross.js`: Rowcross and the washing green (C02.3)

- **CARRYING**: A basket of sheets

### `90q_tobin.js`: Tobin's pump (C02.1)

- **A PACKET OF ROLLS**: Everyone eats. And 2 potions in the bottom.
- **A LOOSE TOOTH**: From the delivery wheel

### `90r_stew.js`: Bramble's stew (C02.2)

- **A LITTLE PURPLE ONION**: The best one
- Everyone eats. Bramble gives you 3 potions.

### `90s_mill.js`: Dunnet's mill (C02.2 and the way home in C02.3)

- HIS ARMOUR BREAKS
- **THE RAT KING**: His armour drops between the boards. There is daylight under them.
- Dunnet gives you a Padded Jacket and 40 gold.
- **A PADDED JACKET**: And 40 gold

### `90t_shift.js`: A shift changes (C02.2)

- Nell gives you a potion.
- Nell gives you 40 gold and 2 potions.

### `90w_ashlow.js`: The house with the second cup (C03.1, C03.2)

- Sister Ashlow gives you 2 potions.

### `90y_sunk.js`: The Sunken Dial (C03.3)

- SEEDLING TRAY
- THROWN CLEAR

### `90z_king.js`: His Majesty resumes (C03.3)

- Nell gives you the {GEAR[g].n}.

### `90zb_toll.js`: The toll road (C04.1)

- PUT. IT. DOWN.
- RIGHT.
- MY GATE!
- LEAVE THOSE!
- MY SHIELD!
- creak
- **THE TOLL GATE**: Shut. Snag is standing on the other side of it.

### `90zc_roots.js`: Under the roots (C04.1)

- **GLOW BOWL**: Lent by Sorrel. The lid is tied down.
- **THE DRAIN**: Open. It is a tight fit.

### `90zd_keep.js`: Mudgrin's Keep (C04.1, C04.2)

- **A LETTER**: For the ferry. Two addresses.
- he winds it
- TAKEN BACK

### `90ze_lantern.js`: Lantern Night (C05.1)

- **A LANTERN**: For the clock tower. No hurry.
- **LANTERN NIGHT**: The show has started.

### `90zf_eye.js`: Something enormous (C05.2)

- **WRITTEN DOWN**: If the glass breaks, bring the brass.
- **A GINGER CAKE**: From Nell, in two halves. For the road north.
- **NOT YET**: The way north comes with Chapter Two.

### `90zg_post.js`

- Not while someone is hurt.

### `90zi_rime.js`

- DAZZLED
- DAZZLED
- DAZZLED
- **THE ROAD BY THE GATE**: It stays lit.
- **TAKEN**: Polished Sled

### `90zj_school.js`

- **A RIGHT SOCK**: From Nell. You now have a pair, and a spare left.
- **KEPT**: A biscuit wrapper. Your address, in Nell's hand.

### `90zk_gate.js`

- **FOUND**: 2 potions, wrapped in a porter's scarf

### `90zl_bell.js`

- CUT
- the minute stands him up
- kneeling
- THE KNIFE!
- BARRED
- THE BAR!
- he is down
- STAYED
- ON HIS KNEES
- STAYED
- STAYED
- a new rope
- ONE
- TWO
- THREE

### `90zm_dispatch.js`

- **KEPT**: A little brass seal, and a parcel. Still wrapped.

### `90zp_south.js`

- **KEPT**: Very good gloves, half a letter, a freight sheet

### `90zr_ferry.js`

- his shoulder
- **KEPT**: A copper tally

### `90zs_reeds.js`

- TANGLED
- it goes under
- short
- IT HOLDS
- THE POTS GO
- DRAGGED
- HOOKED
- THE HOOK!
- under
- REEDS
- it only leans
- STAYED

### `90zt_abbey.js`

- **KEPT**: A folded paper

### `90zu_glimmer.js`

- **REMEMBERED**: One hammer stroke. A foundry, up the river.

### `90zv_stair.js`

- standing

### `90zx_behind.js`

- THE BELL!

### `90zy_golem.js`

- ONE!
- TWO!
- THREE!
- FOUR!
- FIVE!
- SIX!
- SEVEN!
- PUT BACK
- {GM.hold} OF {GMHOLD}
- THE COUNTERWEIGHTS!
- NEW ARMS
- IT REACHES!
- THE WEIGHT!
- miss
- only stone
- ARMS OFF

### `90zz_a_seam.js`

- AGAIN
- AGAIN
- tink
- AN INCH
- ANOTHER INCH
- DOWN

### `90zz_b_forge.js`

- HIS OWN ROLLERS
- AND AGAIN
- FLATTENED
- PIN SHEARED
- HERE
- WINDED
- NOW
- BOTH SPENT
- THE RAIL
- GAUNTLET
- IT SINKS
- FLATTENED
- CLEAR
- UNDER IT
- {3-(to-FOCART)} OF 3

### `90zz_c_crew.js`

- **A RUBBING**: A loaf, in soft pencil

### `90zz_d_wire.js`

- THE TOWER
- THE TONGUE
- THE LEAD
- THE ANVIL HAS IT
- IT WANTS AN ANSWER

### `90zz_e_rest.js`

- **A FREIGHT RECEIPT**: {party.length+1} items, condemned. To be collected

### `90zz_f_ember.js`

- **KEPT**: Two hard round beads

### `90zz_h_baths.js`

- **KEPT**: A second piece of the letter
- her knee

### `90zz_i_bellow.js`

- **KEPT**: An ore hook
- ACROSS THE COLD
- NO BREATH
- IT LOOKS AT THE GAP
- IT BREATHES IN
- NOW
- koff
- SHIELDED
- IT WHEELS
- BOTH SPENT
- IT WAS LEAVING
- HIDE
- IT HAS HAD ENOUGH

### `90zz_j_crown.js`

- WHOA
- **KEPT**: A rivet, still warm
- **KEPT**: A rivet

### `90zz_k_heart.js`

- HE LOSES IT
- THE WHITE LINE
- THE CLAW
- HE DRAWS BREATH
- {HRT.win}
- IT EASES
- NOW
- IN THE SHADE
- HIDE
- HE FELT THAT
- STUCK FAST
- IT'S COMING
- {Math.floor(HRT.pull)} OF 4
- HE WAITS FOR YOU

### `90zz_l_pulse.js`

- **KEPT**: Tumbledown's Hour-Stone
- THE LEFT PIN
- THE RIGHT PIN
- THE HINGE
- THE CHAIN
- THEY ALL TURN
- HE CAN'T HELP IT
- NOW
- NOW
- IN THE SHADE
- TIGHTER
- IT WINDS
- SHEARED
- THE HINGE GOES
- IT CRACKS
- IT BENDS
- {HRT.notch} OF 8
- IT WAITS A BEAT
- NOTHING LEFT TO SHEAR
- HIDE
- ONE MORE
- **KEPT**: The town's brass collar

### `90zz_n_case.js`

- **KEPT**: A list of names

### `90zz_o_lift.js`

- Not while someone is hurt.
- Not while someone is hurt.
- Not while someone is hurt.
- Not while someone is hurt.
- A day on the road.

### `90zz_p_supper.js`

- **SEVEN O'CLOCK**: The change of watch. At the tower.

### `92b_battle.js`

- TURN TAKEN
- PERFECT
- GOOD
- EARLY
- STOPPED
- STUNNED
- HELD
- REELING
- CAUGHT IN THE THORNS
- SNARED
- GONE
- CURLS UP
- HEXED
- PLACES TRADED
- TRIPPED
- HELD
- TWIN!
- STOLEN TURN
- ECHO!
- BORROWED TIME

### `92ia_orders.js`

- AFTER YOU
- WAITS

### `92k_wild.js`

- GONE
- QUICKENED
- AND THAT'S FIFTY
- ON YOUR FEET
- CLANG
- +{g} GOLD BACK
- LATER
- POISON
- MY SHIELD!
- LEAVE THOSE!
- IT OPENS

### `92l_growth.js`

- SIX IS ALL HE CAN CARRY
- Six potions is all you can carry.

### `92m_first.js`

- CLICK
- AFTER YOU
- TURN TAKEN
- Take a step first.

### `92o_lines.js`

- STEPPED CLEAR
- CLEAR

### `92p_specials.js`

- LATER
- HELD

### `92t_kit.js`

- COUNTER
- RETURN FIRE
- SMOKE
- HEXED
- RIPOSTE

### `92u_together.js`

- HELD
- SOONER
- DAZZLED

### `92v_north.js`

- KEEPS TO THE DARK
- QUICKENED
- DAZZLED
- IT SLIPS ROUND

### `92w_aisle.js`

- CUT
- BARRED
- ONE
- TWO
- THREE
- A NEW ROPE
- THE MINUTE STANDS HIM UP
- KNEELING

### `92x_roofs.js`

- IT PULLS FREE
- IT HOLDS
- THE POTS GO
- DRAGGED

### `95_input.js`

- {nx.name} leads the way.
- You have no {STRAT[s].n}.
- Too far. Wait for it to drift within 2 tiles.

## Descriptions: abilities, jobs, gear, monsters, Knot gifts (269)


### `20_data.js`

- **Hollow Rat**: Quick and hungry. They have learned to move when you move.
- **Cave Bat**: Flutters at random. Flies over hazards and water.
- **Bog Slime**: Splits in two when it dies.
- **Slimelet**: A small angry piece of slime.
- **Sporeling**: Puffs poison over every tile around it. Hurts its friends too.
- **Mudgrin Cutthroat**: One of Verek's bandits. Lunges two tiles in a straight line.
- **Mudgrin Slinger**: Aims a sling stone down a line. It hits the first thing in its way.
- **Bone Archer**: Aims down a line. The arrow hits the first thing in its way.
- **Skeleton**: Slow to die. Smash it.
- **Stilled Knight**: A soldier who stopped taking turns long ago. The Stillness still moves him.
- **Grey Wolf**: Fast. It will close the gap.
- **Ogre Brute**: Slow. Winds up a ground pound that hits and shoves all four sides.
- **Ember Imp**: Fast and erratic. Fire does nothing to it.
- **Mimic**: It was never a chest.
- **Lieutenant Snag**: Verek's second. Lunges, and hates his boss more than he hates you.
- **The Rot Mother**: The grey heart of the rot. Puffs spores all around her and calls slimes. Too big to push.
- **Baron Verek Mudgrin**: The Bandit Baron. His gauntlet holds the stolen Hour-Stone: once, he can take back a turn. Too big to push.
- **Powder Barrel**: Explodes in a 3x3 blast when hit, pushed into something, or burned. Chains into other barrels.
- **Clockwork Turret**: Tobin's turret. Shoots the nearest enemy in sight each turn.
- **Tough**: +8 max HP
- **Keen Eye**: +8% crit chance
- **Brewer**: +1 potion now, potions heal 30% more
- **Focus**: Cooldowns tick 15% faster
- **Fleet Foot**: Moving costs 15 less time
- **Quick Hands**: Abilities cost 25% less time
- **Bone Breaker**: Slams into walls and crashes into creatures deal +4 damage
- **Momentum Shift**: Everything you push flies 1 tile further
- **Hazard Master**: Immune to spikes, spore pods and ice. Lava hurts half as much
- **Vampiric**: Heal 1 HP on every hit
- **Cleave**: Bump attacks splash 50% damage to all enemies around you
- **Thorns**: Enemies that hit you take 3 damage
- **Nimble**: +12% chance to dodge
- **Executioner**: Crits deal +100% damage
- **Bloodlust**: Every kill heals 3 HP
- **Magnet**: Loot within 3 tiles flies to you
- **Momentum**: +1 attack for each step of your combo
- **Arcane Echo**: 30% chance an ability skips its cooldown
- **Bent Hourglass**: +1 Turn-Stone charge, refilled every rest (and one right now)
- **Volatile Corpses**: Kills explode and hurt everything nearby. Chain reactions!
- **Twin Strike**: 35% chance to strike twice
- **Storm Antlers**: 25% chance on hit: lightning jumps to 3 enemies
- **Phoenix Feather**: The first time you die, revive at full HP
- **Giant Blood**: +20 max HP and +2 attack
- **Midas Touch**: Every kill drops gold, +50% gold
- **Fire Flask**: Throw: sets a 3x3 area on fire for 3 turns. Burns grass, pops barrels.
- **Blink Scroll**: Teleport to any open tile you can see within 5.
- **Thunder Stone**: Shove every creature around you 2 tiles away.
- **Rusty Blade**: +1 attack.
- **Goodsteel Edge**: +2 attack.
- **Emberfang**: +2 attack, +6% crit. Still warm from the bandit forge.
- **Padded Jacket**: +1 defense.
- **Ring Mail**: +2 defense. Heavy: moving costs 10 more time.
- **Barkskin Cloak**: +1 defense, +6 max HP. A gift of the Capwood.
- **Wisp Lantern**: +1 sight. A wisp lives inside and chats at night.
- **Lucky Cap**: +6% dodge.
- **Petal Charm**: +6 max HP.
- **Tick-Tock Bell**: Cooldowns tick 15% faster.
- **Unclaimed Sword**: +1 attack. Notched, oiled, loved.
- **Patched Mail Coat**: +1 defense. Mended at the elbows, twice.
- **Hunting Bow**: +1 attack. The string still smells of beeswax.
- **Green Cloak**: +1 defense, +3% dodge.
- **Two Kitchen Knives**: +1 attack, +4% crit. Very sharp. Very borrowed.
- **Dark Hood**: +1 defense, +3% dodge.
- **Walking Staff**: +1 attack. Worn smooth where a hand goes, and it hums a little.
- **Winter Robe**: +1 defense, cooldowns tick 5% faster. Heavy wool, patched at the hem.
- **Short Bow**: +1 attack. Light, and quick to string.
- **Yew Longbow**: +2 attack. Bends without a creak.
- **Cinder Bow**: +2 attack, +6% crit. The string glows when drawn.
- **Shiv**: +1 attack. Ugly, and it works.
- **Night Needle**: +2 attack. So thin it hardly casts a shadow.
- **Ember Kris**: +2 attack, +6% crit. A wavy blade, warm from the bandit forge.
- **Ash Staff**: +1 attack. Straight, pale and light.
- **Old Oak Staff**: +2 attack. Acorns still sprout from it in spring.
- **Ember Staff**: +2 attack, +6% crit. A coal burns in its head and never goes out.
- **Hide Coat**: +2 defense, +2% dodge. Boar hide, oiled.
- **Night Leathers**: +1 defense, +6% dodge. They do not creak.
- **Warded Robe**: +2 defense, cooldowns tick 5% faster. Runes stitched inside the hem.
- **Hour Gauntlet**: +1 attack, +10% crit. Verek's gauntlet, with its stone taken out.

### `50_abilities.js`

- **Shield Bash**: Hit the tile in front for 100% blunt damage, shove the target 2 tiles and stun it. Shove it into a wall to SLAM it, or into another monster to CRASH them both.
- **Whirlwind**: Spin: 80% slash damage to all 8 tiles around you, and shove everything 1 tile outward.
- **Charge**: Rush up to 5 tiles in a line and hit the first enemy for 150%, shoving it 1 tile. Stops before hazards.
- **Aimed Shot**: A slow, careful arrow at an enemy up to 7 tiles away: 160% pierce damage (+2 if you did not move last action).
- **Piercing Arrow**: An arrow that flies 8 tiles and goes through everything in the line: 120% pierce damage to each, and the last one is knocked back.
- **Vault**: Leap up to 3 tiles, over anything. You leave a snare behind: the first enemy to step there is rooted for 3 turns. Costs half a turn.
- **Shadowstep**: Vanish and reappear BEHIND an enemy up to 4 tiles away, then stab it for 100%. Costs half a turn.
- **Smoke Bomb**: Fill a 3x3 area with smoke for 4 turns. Monsters inside are blinded and forget their attacks. Monsters outside cannot target you while you stand in it, and you dodge 50% more.
- **Caltrops**: Scatter caltrops on 5 tiles in a plus shape for 12 turns. Monsters that step on them take 3 damage and are slowed. Costs half a turn.
- **Bomb**: Lob a bomb up to 4 tiles: 3x3 blast for attack+3 fire damage, everything is blown 1 tile outward, grass catches fire and barrels go off. Hurts you (half) if you are inside.
- **Turret**: Build a clockwork turret on an empty tile within 2. For 12 turns it shoots the nearest enemy in sight within 5 tiles. You can push or swap with it.
- **Grappling Hook**: Fire a hook 6 tiles. It drags the first creature it hits to you (through whatever is in between: lava, spikes...). If it hits a wall instead, it zips YOU there.
- **Eldritch Blast**: A bolt of force at an enemy up to 5 tiles away: 100% arcane damage and it is knocked 1 tile away from you.
- **Hex**: Curse an enemy: it takes 50% more damage from everything. When it dies the hex jumps to the nearest enemy and you heal 4. Costs half a turn.
- **Infernal Swap**: Trade places with any creature or barrel up to 6 tiles away. It arrives burning. Swap a monster into lava, or into another monster's attack.
- **Leap**: Jump up to 4 tiles, over anything, and slam down: 70% blunt damage to all 8 tiles around where you land, stunning them.
- **Rage**: Free action. For 6 turns: +3 attack and bump attacks take 40% less time, but you take +1 damage from every hit.
- **Bloody Cleave**: Hack the 3 tiles in front of you (front and both front corners) for 120% slash. Heal 2 for every monster hit.
- **Thorn Wall**: Raise a 3-tile wall of thorns 2 tiles away, across the direction you pick. It blocks movement and arrows for 8 turns and pricks enemies next to it for 2 a turn. Monsters standing there are rooted instead.
- **Entangle**: Roots burst from a 3x3 area: enemies there take 2 damage and cannot move for 3 turns. The ground turns to tall grass.
- **Wild Shape**: Become a bear for 8 turns: +15 temporary HP, +3 attack, and your bump attacks maul every enemy around you. Your other two spells are locked while you are a bear.
- **Time Bolt**: 80% arcane damage to an enemy up to 6 tiles away, and knock it back in time: it loses half a turn.
- **Stasis**: Freeze time in a 3x3 area for 3 turns. Frozen monsters bank no time, so they cannot act, and their announced attacks hang in the air until it ends.
- **Rewind**: Free action. Snap back to where you stood 3 turns ago, keeping whichever HP is higher.

### `73_winding.js`: Knots

- **Spitting Rat**: Hangs back and spits down a line. The spit hits the first thing in its way.
- **Cellar Spider**: Fast. Its bite poisons.
- **Iron Roach**: A walking shell. Slow, and hard to cut.
- **Rat Piper**: Plays the swarm in. Every few turns it pipes two more rats out of the walls. Kill it first.
- **Rat Nest**: While a fight goes on, a rat crawls out every few turns, up to three. Smash it first.
- **The Rat King**: Keeper of the mill cellar. Every nest still standing hardens his hide. Too big to push.
- **Rat-Catcher**: Every kill heals 2 HP
- **Cellar Hide**: +1 defense and +6 max HP
- **Lucky Whisker**: +10% chance to dodge
- **Keen Whiskers**: +12% crit chance
- **Quick Wind**: Moving costs 15 less time
- **Tied Tight**: Abilities cost 20% less time
- **Mainspring**: Cooldowns tick 30% faster
- **Swarm Breaker**: Bump attacks splash 35% damage to every enemy around you
- **Bristle**: Enemies that hit you take 2 damage
- **Blood Price**: Heal 1 HP on every hit
- **Twin Bite**: 25% chance to strike twice
- **Storm in the Gears**: 15% chance on hit: lightning jumps to 2 enemies
- **Plague Blood**: Kills explode for a third of the victim's max HP
- **Second Wind**: 20% chance an ability skips its cooldown
- **Opening Move**: Each hero's first ability in every fight costs no time
- **Borrowed Turn**: The first kill of every fight refills one Turn-Stone charge
- {b.ed}. Permanent.

### `74_jobs.js`

- **Bulwark**: +1 defense and +6 max HP
- **Counter**: When an enemy next to you hits you, hit it back for 60%
- **Sure Footing**: Immune to spikes, spore pods and ice. Lava hurts half as much
- **Bone Breaker**: Slams into walls and crashes deal +4 damage
- **Warmaster**: Everything you push flies 1 tile further, and bump attacks splash 50% around you
- **Keen Eye**: +10% crit chance
- **Return Fire**: When an enemy within 6 tiles hits you, shoot it for 60%
- **Light Foot**: Moving costs 15 less time
- **Steady Hands**: Abilities cost 15% less time
- **Deadeye**: Crits deal +100% damage, and 20% chance to strike twice
- **Slippery**: +10% chance to dodge
- **Smoke Reflex**: When an enemy hits you, smoke fills your tile for 2 turns: enemies outside lose sight of you and you dodge 50% more
- **Shadow Foot**: Moving costs 10 less time and +5% dodge
- **Quick Hands**: Abilities cost 20% less time
- **Cutthroat**: Heal 1 HP on every hit and +10% crit chance
- **Attuned**: Cooldowns tick 20% faster
- **Hex Back**: When an enemy hits you, it is hexed: it takes 50% more damage from everything
- **Far Sight**: +1 sight and moving costs 10 less time
- **Surge**: 20% chance on hit: lightning jumps to 3 enemies
- **Resonance**: 30% chance an ability skips its cooldown
- **Warrior**: Front line. Shoves, slams and holds ground.
- **Archer**: Fights from range and keeps moving.
- **Thief**: Quick, hard to hit, strikes from behind.
- **Mage**: Bolts, curses and swapped places.
- **Ground Slam**: Crack the ground 3 tiles in a line: 90% blunt damage to everything on it, and each is stunned.
- **Volley**: Rain arrows on a 3x3 area up to 5 tiles away: 70% pierce damage to every enemy in it.
- **Fan of Knives**: Throw knives at every enemy within 2 tiles for 70% pierce damage.
- **Chain Spark**: A spark hits an enemy up to 5 tiles away for 90% arcane damage, then jumps to the 2 nearest enemies within 3 tiles for 60%.

### `90x_garden.js`: The stone garden (C03.3)

- **The First Face**: It turns a little whenever you wait. Never while you stand thinking.
- **The Second Face**: It watches the first. It turns when it sees the first turn.
- **The Third Face**: One eye is under moss. The other follows Inch.

### `90y_sunk.js`: The Sunken Dial (C03.3)

- **The Pulley Housing**: A box of old oak round a wheel. The chain from the hook runs through it and up to the slats.

### `90zb_toll.js`: The toll road (C04.1)

- **The rock stack**: Rocks, paid in place of gold. Their weight holds his shield up.

### `90zi_rime.js`

- **Winter Wolf**: It knows exactly how far the light will ever reach.
- **Polished Sled**: +1 defense on your back, and every step costs a little less time. It was doing a job.

### `90zl_bell.js`

- **The Bell Prior**: THE BELL PRIOR. Two hundred and forty years inside this broken piece of the evacuation, cutting each new rope before the alarm.
- **A Stone Attendant**: A brother who knelt too long. He gets up when the Prior calls.

### `90zs_reeds.js`

- **A Reed Stalker**: It stands so still that things nest in it. From behind it is all reeds. It has to come alongside before there is anything to hit.

### `90zy_golem.js`

- **The Attendant**: THE ATTENDANT. It puts back whatever was written. Nobody wrote seven households, so it puts back nobody.

### `90zz_a_seam.js`

- **Gearmite**: A brass beetle with somebody's mainspring in it. It never quite stops biting.
- **Windup Soldier**: A toy, once. The rock has kept winding it. Its halberd arrives twice.
- **Pendulum**: It swings, and then it swings back.
- **Cuckoo**: It keeps its distance, and it is always on the hour.

### `90zz_b_forge.js`

- **The Master of Seconds**: THE MASTER OF SECONDS. He does everything twice, and charges once.

### `90zz_i_bellow.js`

- **The Scarred Drake**: It lunges, and then it lunges at wherever you went. The scar is from somebody with a hook.

### `90zz_k_heart.js`

- **Rauth**: RAUTH. His hide does not care. Something he swallowed does.

### `92b_battle.js`

- **atk**: What his weapon does.
- **bash**: Shoves it to the back. Hard on anything gathering.
- **whirl**: Everyone in front. Each of them comes round later.
- **charge**: Shoves it back. From behind he gets a run at it: far harder, and he ends up in front.
- **quake**: It, and whoever is behind it. Breaks what is gathering.
- **shoot**: One slow, careful arrow.
- **pierce**: Through it and whoever is behind it, and it loses nothing on the way.
- **vault**: Over to the back. The next blow at him misses, and the next to come close is snared.
- **volley**: Burning arrows on all of one line, whichever he likes.
- **step**: Behind anyone at all. Quick.
- **smoke**: For three of his turns, half of what is aimed at the party misses.
- **caltrops**: The next three to come close are hurt and slowed.
- **knives**: A knife for every one of them.
- **blast**: Knocks it back, wherever it stands.
- **hex**: It takes half as much again from everything. Quick.
- **swap**: Trade places with it on the clock, and it burns.
- **spark**: Leaps from it to two more.
- **bomb**: It and everyone beside it. They burn.
- **turret**: A clockwork gun. It takes turns of its own.
- **hook**: Drags it out to the front. One already there is only tripped.
- **leap**: Down on top of it and everyone beside it. Breaks what is gathering.
- **rage**: Four turns of hitting harder and quicker, and being hit harder. Free.
- **cleave**: Everyone in front. He gets a little back for each.
- **thornwall**: Four that come close are hurt. While it stands, none of them can get at the back.
- **entangle**: Holds it and everyone beside it for a turn.
- **bear**: For five turns he stands in front and they all come at him. A thick hide, and claws for everyone in front.
- **tbolt**: Hits it half a turn into the past.
- **stasis**: All of them stop for a turn.
- **rewind**: One of them goes back to the health they had three turns ago. Quick.
- **Potion**: Gives back some health.
- **Fire flask**: It and everyone beside it burn.
- **Thunderclap**: Shoves all of one line back.
- **Blink**: The next blow at him misses, and he comes round sooner.

### `92c_btui.js`

- **Strike Twelve**: Stops time and brings twelve strokes down on every one of them. Breaks whatever they were about to do.
- **Attack**: Claws, for everyone in front.
- **Attack**: Anyone. Softer on those behind.
- **Attack**: From back here it does half.
- **Attack**: What his weapon does.
- **Items**: What is in the bag.
- **Guard**: Half the hurt, and he takes the blows meant for friends.
- **Guard**: Half the hurt. From in front he could cover the others too.
- **Guard**: Half the hurt until his next turn.
- Forward: full blows, and his bar fills faster.
- Back: no blade gets past a friend in front of him.
- Back, out from under whatever is coming down.
- **Wait**: Gives his place away: the next friend acts at once.
- **Wait**: Draws the next foe in early. He answers straight after, and harder.
- **Take back**: The Turn-Stone: his last order never happened. {inv.stones} left until he sleeps.
- **Take back**: Dim. It fills when he sleeps.
- **Steal turn**: Spend a turn you took: what he does next costs no time at all.
- **Run**: Out of here. Half the clock goes with it.

### `92k_wild.js`

- **Let the cart go**: It rolls over everyone in front. Once.
- **Turn the old dial**: All of them come round later. Once.
- **Shake the great cap**: Spores on every one of them: poison. Once.
- **Kick over the coals**: The front line burns. Once.
- **Burst a pod**: It goes off in their faces. Left alone, it opens.
- **Knock a rock off**: His shield hangs from the same rope. It drops a little.
- **Slip the chain**: The floor tips. The front line goes sliding back. Once.
- **Push the old gate**: Hits them, then us, then them.

### `92m_first.js`

- **The Brass Fist**: It closes when you move.
- Gives his place in the line to the girl.

### `92p_specials.js`

- **The Long Stroke**: One great blow at anyone. Breaks what it is gathering.
- **Six Away**: Six arrows, up and over, among all of them.
- **Stolen Minute**: Five cuts at anyone before it can blink. All five, and he takes a turn with him.
- **Falling Star**: Down on all of them. They burn.
- **All of It**: He comes down on one of them with all of it.
- **Overwound**: The spring goes. Everyone in front is hit, and comes round later.
- **Borrowed Minute**: Hurts all of them, and sends every one of them further down the line.
- **Deep Roots**: The floor takes hold of every one of them.

### `92u_together.js`

- **Long Fuse**: Tobin throws it up, and it is hit into the middle of them. Its smoke halves the next blow at everyone.
- **Lent Light**: Ashlow lights whatever he is holding, and he takes it through all of them. What is left of the light mends everyone.
- **Up and Over**: Grell throws him. Breaks whatever it is gathering, and everyone’s blue bar fills a little.
- **Hold Still**: Moss holds one line of them, and he goes down it. They lose a turn, and a low hedge grows in front of everyone.
- **Same Again**: He strikes, and Tinwhistle plays the same second over, twice. Everyone else comes round sooner.
- **Look at Me**: Inch goes off in all their faces. They lose their place, and the next blow at him misses.
- **Together**: Him and a friend at once. It costs a turn taken from them.

### `92v_north.js`

- **Frost Bat**: The ice on its wings is older than the town.
- **A Drift**: It was part of the hill until you walked past.
- **Turn the sled**: The guard's light falls across their front line. No wolf will stand in it.
- **Shake the eaves**: The snow on the roof comes down on their back line. Once.
- **Shout at the snow**: Everything hanging over the ridge comes down on them. Once.
- **Kick up the powder**: For two of his turns, half of what is aimed at us misses. Once.

### `92w_aisle.js`

- Give her your turn. It is her pull, and her count.
- The rope is cut. She is finding another.
- Snow comes in, and air. It is a way out for whoever is downstairs.
- **Ring it yourself**: It only takes one pull.

### `92x_roofs.js`

- **Pole for the next roof**: These chimneys are gone. There are others a little further on.
- **Pole between the pots**: The prow goes in between two chimneys. What hooks the boat then is stuck to it.

### `92y_coast.js`

- **Gaff Blade**: +3 attack. What gathers comes undone one hit sooner.
- **Driftwood Bow**: +3 attack. What gathers comes undone one hit sooner.
- **Oyster Knives**: +3 attack. What gathers comes undone one hit sooner.
- **Ferry Pole**: +3 attack. What gathers comes undone one hit sooner.
- **Cork Mail**: +3 defense. The first shove of a fight does not move him.
- **Oilskin**: +2 defense, +3% dodge. The first shove of a fight does not move him.
- **Pilot's Watch**: The clock starts each fight at two.
- **Boathook**: Using what is around him takes half the time.
- **End of the Ninth Rope**: The ring closes slower, and its mark is wider.
- **Stalker Plume**: +4 max HP. Cold, wet and webs set him back half as long.
