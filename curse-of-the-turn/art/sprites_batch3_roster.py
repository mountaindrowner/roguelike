# id: (size, template, use_style_ref, description, attack, custom idle/walk or None)
H="the same young human hero with short brown hair and a determined face, deep blue tabard with gold trim, brown leather boots and gloves"
R={
 # the hero's other starting classes (the warrior is the existing 'fighter')
 'hero_archer':(48,'mannequin',1,f"{H}: archer outfit, light leather chest guard, a blue half-cloak, longbow in hand, quiver of arrows on the back","draws the longbow back to the cheek and looses an arrow",None),
 'hero_mage':(48,'mannequin',1,f"{H}: mage outfit, long blue robe-coat with gold trim over the tabard, a short wooden staff topped with a glowing blue crystal, a small satchel of scrolls","raises the crystal staff and hurls a bolt of blue light forward",None),
 'hero_thief':(48,'mannequin',1,f"{H}: thief outfit, dark blue hooded short cloak with the hood down, light leather armour, a dagger in each hand, pouches on the belt","darts forward and stabs quickly twice with both daggers, then hops back",None),
 # cellar vermin
 'spitrat':(32,'cat',0,"plague rat: bloated sickly green-grey rat with boils, dripping mouth, long naked tail","rears back and spits a glob of green bile forward",None),
 'ratpiper':(40,'mannequin',1,"ratfolk piper: hunched rat-man in a ragged brown hood, long snout and whiskers, playing a bone flute, small rats peeking from the cloak","plays a shrill note on the bone flute, leaning forward",None),
 'spider':(40,'custom',0,"cellar spider: fat dusty-grey spider with eight long legs, pale stripes on the abdomen, many small red eyes","rears up and shoots a strand of white web forward",{'idle':'crouched, legs twitching slightly','walk':'scuttling forward on eight legs'}),
 'roach':(36,'custom',0,"iron roach: large armoured brown cockroach beetle with a shiny rust-coloured shell and long feelers","lowers its head and rams forward",{'idle':'feelers waving, shell shifting slightly','walk':'scuttling forward quickly'}),
 'ratking':(64,'custom',0,"the Rat King: a heaving knot of many grey rats tangled together by their tails, wearing a tiny bent gold crown, many red eyes","the whole mass surges forward, rats snapping",{'idle':'the mass of rats writhing and squeaking in place','walk':'the knot of rats rolling and scrambling forward'}),
 # clockwork of the Sunken Dial
 'gearmite':(32,'custom',0,"gear-mite: tiny brass clockwork beetle made of cogs, a wind-up key on its back, one glowing blue lens eye","springs forward and bites with brass pincers",{'idle':'ticking in place, the wind-up key slowly turning','walk':'skittering forward on little brass legs, key spinning'}),
 'windup':(44,'mannequin',1,"wind-up soldier: tarnished brass clockwork toy soldier with a big key in its back, tall shako hat, a tower shield and a short halberd, blank painted face","shoves forward hard with the tower shield",None),
 'pendulum':(48,'mannequin',1,"pendulum automaton: tall thin clockwork figure of dark iron and brass, a clock face for a head, one arm ending in a long curved pendulum blade","swings the long pendulum blade in a wide arc",None),
 'cuckoo':(40,'custom',0,"cuckoo turret: a small wooden cuckoo clock on three brass spider legs, little doors open with a brass bird head poking out","the brass bird shoots out on a spring and fires a bolt",{'idle':'standing still, pendulum swinging underneath','walk':'tottering forward on three brass legs'}),
 'bellgolem':(56,'mannequin',1,"bell golem: hulking clockwork golem whose torso is a huge cracked bronze bell, thick iron arms, blue light glowing through the crack","strikes its own bell chest with a fist, a ring of sound bursting out",None),
 'escapement':(80,'custom',0,"the Escapement: a towering clockwork guardian built from a huge toothed escape wheel and anchor, brass arms with hammer hands, a cracked glowing blue clock face at its heart","slams both hammer hands down, gears spinning",{'idle':'ticking, the great wheel turning one tooth at a time','walk':'lurching forward one tick at a time'}),
 # Capwood fungal
 'shambler':(52,'mannequin',1,"capcap shambler: hulking mushroom brute with a broad orange-brown cap, thick pale stalk body, heavy fists of knotted mycelium, tiny dark eyes","raises both fists and pounds forward",None),
 'puffball':(36,'custom',0,"puffball floater: round pale-yellow puffball fungus drifting in the air, swollen and cracking, tiny angry eyes, trailing spores","swells up and bursts in a cloud of yellow spores",{'idle':'bobbing gently in the air, leaking spores','walk':'drifting forward through the air'}),
 'creeper':(40,'custom',0,"mycelium creeper: low crawling tangle of white fungal threads and small red caps, reaching root tendrils","lashes a long root tendril forward",{'idle':'tendrils slowly curling and uncurling','walk':'creeping forward along the ground on its tendrils'}),
 'fungalstag':(56,'dog',0,"fungal stag: gaunt stag overgrown with shelf mushrooms and moss, antlers sprouting glowing teal caps, milky eyes","lowers its glowing antlers and charges",None),
 # the Unbound, creatures of night
 'wisp':(32,'custom',0,"unbound wisp: small floating ball of pale blue-white light with a trailing tail and two dark eye spots","flares brightly and shoots a spark forward",{'idle':'hovering and flickering','walk':'gliding forward leaving a trail of light'}),
 'lanternmoth':(40,'custom',0,"lantern moth: large dusky moth with glowing amber eye-spots on its wings, fuzzy grey body","beats its wings hard, sending out glowing dust",{'idle':'hovering, wings beating slowly','walk':'fluttering forward'}),
 'shade':(44,'mannequin',1,"hour-shade: thin shadow figure of dark violet smoke in a torn hooded robe, two pale glowing eyes, long clawed hands, no feet, fading to mist below the knees","reaches forward and rakes with long shadow claws",None),
 'wraith':(52,'mannequin',1,"hour-hand wraith: tall spectral knight of midnight blue mist carrying a huge black clock hand as a spear, a pale clock dial glowing inside its hood","thrusts the giant clock-hand spear forward",None),
 # the Stilled, stone things
 'statue':(44,'mannequin',1,"stilled soldier: a soldier turned to grey stone, cracked and mossy, moving stiffly, stone spear and stone shield, one eye glowing faint cyan","thrusts the stone spear forward stiffly",None),
 'gargoyle':(44,'custom',0,"stone gargoyle: squat winged gargoyle of dark granite with horns, a snarling beaked face and chipped wings","swoops forward and slashes with stone claws",{'idle':'crouched, stone wings flexing slightly','walk':'flying forward with heavy wingbeats'}),
 'mossgolem':(60,'mannequin',1,"moss golem: big lumbering golem of stacked boulders bound with roots and thick green moss, small flowers on its shoulders, glowing amber eyes","raises one boulder fist and smashes it down",None),
 'cherub':(36,'custom',0,"cracked cherub: small flying stone cherub statue with a broken wing and a cracked blank face, holding a tiny stone bow","draws the little stone bow and shoots",{'idle':'hovering unevenly, one wing fluttering','walk':'flying forward lopsidedly'}),
 # the high wind
 'harpy':(48,'mannequin',1,"mountain harpy: wild woman with grey-white feathered wings for arms, taloned bird legs, tangled pale hair, sharp face","beats her wings and screeches, sending a gust forward",None),
 'galesprite':(36,'custom',0,"gale sprite: small swirling wind spirit, a little whirlwind of pale teal air with leaves caught in it and two bright eyes","spins fast and throws a blast of wind forward",{'idle':'spinning gently in place','walk':'whirling forward'}),
 'ram':(48,'dog',0,"crag ram: burly mountain ram with thick curled horns of grey stone, shaggy white wool, fierce eyes","lowers its horns and charges",None),
 'cloudeel':(48,'custom',0,"cloud eel: long ribbon-like sky eel of pale storm-grey with a white underside, small fins, crackling with tiny sparks","coils and snaps forward with a crackle of lightning",{'idle':'undulating slowly in the air','walk':'swimming forward through the air'}),
 # the bog
 'bogfrog':(48,'custom',0,"bog bruiser: huge fat warty olive-green toad with a pale belly and bulging yellow eyes","shoots out its long pink tongue forward",{'idle':'sitting, throat pouch swelling and shrinking','walk':'hopping forward heavily'}),
 'leech':(32,'custom',0,"marsh leech: fat glistening black leech with a round toothed mouth and dull red stripes","lunges forward and latches on with its round mouth",{'idle':'swaying upright, mouth pulsing','walk':'inching forward along the ground'}),
 'bogwitch':(44,'mannequin',1,"bog witch: stooped goblin hag draped in reeds and wet moss, a necklace of frog skulls, gnarled staff hung with a green lantern","raises the lantern staff and flings green swamp fire forward",None),
 'reedstalker':(48,'mannequin',1,"reed stalker: tall thin heron-like bird creature on long legs, grey-blue feathers, a long spear beak, cloak of reeds","stabs forward fast with its long beak",None),
 # more bandits
 'bomber':(40,'mannequin',1,"goblin bandit bomber: grinning green goblin with singed eyebrows, leather apron, bandolier of round black bombs, holding a lit bomb","lobs a lit round bomb forward overhand",None),
 'shieldgob':(44,'mannequin',1,"goblin bandit shieldbearer: stocky green goblin behind a big door-shaped wooden shield reinforced with iron, pot helmet, short club","shoves forward hard with the big shield",None),
 'houndmaster':(44,'mannequin',1,"goblin bandit houndmaster: lean green goblin in a fur-collared coat, a coiled whip in one hand, a bone whistle around the neck","cracks the whip forward",None),
 'hexer':(40,'mannequin',1,"goblin bandit hexer: thin green goblin in a ragged dark shawl painted with white symbols, bone charms, holding a doll stuck with pins","holds up the pin doll and jabs a pin into it, purple light flashing",None),
 'hound':(40,'dog',0,"bandit hound: scarred brown mongrel dog with a spiked collar, one torn ear, snarling","lunges forward and bites",None),
}
