// ================= monsters =================
// spd: how much time they gain per 100 of yours. tele: the attack they wind up a turn ahead (and it hits ANYONE standing there).
const MD={
 rat:{n:'Hollow Rat',hp:5,atk:2,def:0,xp:2,spd:140,col:'#9a8a7a',d:'Quick and hungry. They have learned to move when you move.'},
 bat:{n:'Cave Bat',hp:4,atk:2,def:0,xp:2,spd:120,erratic:1,col:'#7a62a0',fly:1,weak:['pierce'],d:'Flutters at random. Flies over hazards and water.'},
 slime:{n:'Bog Slime',hp:9,atk:3,def:0,xp:3,spd:90,split:1,col:'#4ac0a8',weak:['fire'],res:['blunt'],d:'Splits in two when it dies.'},
 mslime:{n:'Slimelet',hp:3,atk:2,def:0,xp:1,spd:110,col:'#4ac0a8',weak:['fire'],d:'A small angry piece of slime.'},
 spore:{n:'Sporeling',hp:11,atk:3,def:1,xp:4,spd:80,tele:'burst',col:'#d86a9a',weak:['fire'],d:'Puffs poison over every tile around it. Hurts its friends too.'},
 bandit:{n:'Mudgrin Cutthroat',hp:10,atk:4,def:1,xp:5,spd:100,tele:'lunge',col:'#6ea842',d:'One of Knuckles\' bandits. Lunges two tiles in a straight line.'},
 slinger:{n:'Mudgrin Slinger',hp:8,atk:4,def:0,xp:5,spd:100,tele:'shot',col:'#8ab842',spr:'bandit',d:'Aims a sling stone down a line. It hits the first thing in its way.'},
 archer:{n:'Bone Archer',hp:8,atk:5,def:0,xp:6,spd:100,tele:'shot',col:'#e8e0c8',weak:['blunt'],res:['pierce'],d:'Aims down a line. The arrow hits the first thing in its way.'},
 skel:{n:'Skeleton',hp:15,atk:6,def:2,xp:8,spd:100,col:'#e8e0c8',weak:['blunt'],res:['pierce'],d:'Slow to die. Smash it.'},
 knight:{n:'Stilled Knight',hp:18,atk:5,def:3,xp:9,spd:80,col:'#aeadb8',spr:'skel',stone:1,weak:['blunt'],res:['slash','pierce'],tele:'pound',d:'A soldier who stopped taking turns long ago. The Stillness still moves him.'},
 wolf:{n:'Grey Wolf',hp:11,atk:5,def:1,xp:7,spd:130,col:'#b8c0cc',weak:['fire'],d:'Fast. It will close the gap.'},
 brute:{n:'Ogre Brute',hp:28,atk:7,def:3,xp:14,spd:75,tele:'pound',col:'#7a9a5e',res:['slash'],d:'Slow. Winds up a ground pound that hits and shoves all four sides.'},
 imp:{n:'Ember Imp',hp:9,atk:5,def:0,xp:6,spd:130,erratic:1,col:'#ff7a20',fly:1,imm:['fire'],d:'Fast and erratic. Fire does nothing to it.'},
 mimic:{n:'Mimic',hp:22,atk:7,def:2,xp:20,spd:100,col:'#a07446',d:'It was never a chest.'},
 snag:{n:'Lieutenant Snag',hp:34,atk:6,def:2,xp:30,spd:110,tele:'lunge',col:'#c8d842',spr:'bandit',d:'Knuckles\' second. Lunges, and hates his boss more than he hates you.'},
 rotmother:{n:'The Rot Mother',hp:90,atk:6,def:2,xp:60,spd:80,boss:1,col:'#9a9a7a',spr:'rotmother',tele:'burst',res:['nature'],weak:['fire'],d:'The grey heart of the rot. Puffs spores all around her and calls slimes. Too big to push.'},
 baron:{n:'Knuckles Mudgrin',hp:130,atk:8,def:2,xp:0,spd:100,boss:1,col:'#7ae8ff',spr:'baron',tele:'pound',d:'The Bandit Baron. His gauntlet holds the stolen Hour-Stone: once, he can take back a turn. Too big to push.'},
 barrel:{n:'Powder Barrel',hp:1,atk:0,def:0,xp:0,spd:0,obj:1,col:'#a07446',d:'Explodes in a 3x3 blast when hit, pushed into something, or burned. Chains into other barrels.'},
 turret:{n:'Clockwork Turret',hp:10,atk:3,def:1,xp:0,spd:0,obj:1,ally:1,col:'#c49c42',d:'Pip\'s turret. Shoots the nearest enemy in sight each turn.'}};
MS.rotmother=bigShroom('#8a8a76','#5e5e4e','#b8b8a4',34);
MS.baron=BARON;
const TAGS={slash:'Slash',pierce:'Pierce',blunt:'Blunt',fire:'Fire',arcane:'Arcane',nature:'Nature'};
const RAR=[['COMMON','#cfc6b0'],['RARE','#5aa8ff'],['EPIC','#d070ff']];
const PERKS=[
 {id:'tough',n:'Tough',i:'❤',r:0,d:'+8 max HP',f:()=>{P.max+=8;P.hp+=8}},
 {id:'sharp',n:'Sharpen',i:'🗡',r:0,d:'+1 attack',f:()=>P.atk++},
 {id:'plate',n:'Plating',i:'🛡',r:0,d:'+1 defense',f:()=>P.def++,max:4},
 {id:'keen',n:'Keen Eye',i:'🎯',r:0,d:'+8% crit chance',f:()=>P.crit+=.08},
 {id:'greed',n:'Greed',i:'💰',r:0,d:'+30% gold',f:()=>P.goldMult+=.3},
 {id:'brew',n:'Brewer',i:'⚗',r:0,d:'+1 potion now, potions heal 30% more',f:()=>{inv.pot++;P.potMult+=.3}},
 {id:'scholar',n:'Scholar',i:'📜',r:0,d:'+25% XP',f:()=>P.xpMult+=.25},
 {id:'focus',n:'Focus',i:'🧿',r:0,d:'Cooldowns tick 15% faster',f:()=>P.cdRate+=.15,max:3},
 {id:'fleet',n:'Fleet Foot',i:'🥾',r:1,d:'Moving costs 15 less time',f:()=>P.move-=15,max:2},
 {id:'quick',n:'Quick Hands',i:'✋',r:1,d:'Abilities cost 25% less time',f:()=>P.abTime-=.25,max:2},
 {id:'bone',n:'Bone Breaker',i:'🦴',r:1,d:'Slams into walls and crashes into creatures deal +4 damage',f:()=>P.slam+=4,max:2},
 {id:'force',n:'Momentum Shift',i:'↗',r:1,d:'Everything you push flies 1 tile further',f:()=>P.force++,max:1},
 {id:'haz',n:'Hazard Master',i:'🥿',r:1,d:'Immune to spikes, spore pods and ice. Lava hurts half as much',f:()=>P.hazard=1,max:1},
 {id:'vamp',n:'Vampiric',i:'🩸',r:1,d:'Heal 1 HP on every hit',f:()=>P.vamp++},
 {id:'cleave',n:'Cleave',i:'🌀',r:1,d:'Bump attacks splash 50% damage to all enemies around you',f:()=>P.cleave+=.5,max:2},
 {id:'thorns',n:'Thorns',i:'🌵',r:1,d:'Enemies that hit you take 3 damage',f:()=>P.thorns+=3},
 {id:'dodge',n:'Nimble',i:'💨',r:1,d:'+12% chance to dodge',f:()=>P.dodge+=.12,max:3},
 {id:'exec',n:'Executioner',i:'🪓',r:1,d:'Crits deal +100% damage',f:()=>P.critMult+=1,max:3},
 {id:'lust',n:'Bloodlust',i:'🍷',r:1,d:'Every kill heals 3 HP',f:()=>P.lust+=3},
 {id:'magnet',n:'Magnet',i:'🧲',r:1,d:'Loot within 3 tiles flies to you',f:()=>P.magnet=3,max:1},
 {id:'fury',n:'Momentum',i:'🔥',r:1,d:'+1 attack for each step of your combo',f:()=>P.fury++,max:2},
 {id:'echo',n:'Arcane Echo',i:'🔁',r:2,d:'30% chance an ability skips its cooldown',f:()=>P.echo+=.3,max:2},
 {id:'hour',n:'Bent Hourglass',i:'⌛',r:2,d:'+1 Turn-Stone charge, refilled every rest (and one right now)',f:()=>{inv.stoneMax++;inv.stones++},max:1},
 {id:'bomb',n:'Volatile Corpses',i:'💥',r:2,d:'Kills explode and hurt everything nearby. Chain reactions!',f:()=>P.bomb++,max:2},
 {id:'double',n:'Twin Strike',i:'⚔',r:2,d:'35% chance to strike twice',f:()=>P.double+=.35,max:2},
 {id:'zap',n:'Storm Antlers',i:'⚡',r:2,d:'25% chance on hit: lightning jumps to 3 enemies',f:()=>P.zap+=.25,max:2},
 {id:'phoenix',n:'Phoenix Feather',i:'🪶',r:2,d:'The first time you die, revive at full HP',f:()=>P.phoenix++,max:1},
 {id:'giant',n:'Giant Blood',i:'🗿',r:2,d:'+20 max HP and +2 attack',f:()=>{P.max+=20;P.hp+=20;P.atk+=2}},
 {id:'midas',n:'Midas Touch',i:'👑',r:2,d:'Every kill drops gold, +50% gold',f:()=>{P.midas=1;P.goldMult+=.5},max:1}];
const HEROES=[
 {id:'fighter',race:'Human',cls:'Fighter',spr:'fighter',rar:0,hp:36,atk:6,def:2,move:100,atkc:100,sight:6,
  pro:'Ambitious: +20% XP, and 4 boons to choose from',con:'Mortal: potions heal 20% less',pas:['Riposte','When a winding-up attack misses you, your next hit is a guaranteed crit.'],ab:['bash','whirl','charge']},
 {id:'ranger',race:'Wood Elf',cls:'Ranger',spr:'ranger',rar:0,hp:30,atk:5,def:1,move:75,atkc:100,sight:7,
  pro:'Fleet: moving costs 75 time, +1 sight',con:'Frail: melee bumps deal 70% damage',pas:['Steady Aim','If you did not move last action, arrows deal +2 damage.'],ab:['shoot','pierce','vault']},
 {id:'rogue',race:'Halfling',cls:'Rogue',spr:'rogue',rar:0,hp:26,atk:5,def:1,move:100,atkc:70,sight:6,
  pro:'Lucky: +12% dodge, quick blades (attacks cost 70 time)',con:'Small: lower max HP',pas:['Assassinate','Double damage to targets that are asleep, stunned, rooted, blinded or alone.'],ab:['step','smoke','caltrops']},
 {id:'dwarf',race:'Mountain Dwarf',cls:'Artificer',spr:'dwarf',rar:1,hp:32,atk:5,def:3,move:125,atkc:100,sight:6,unlock:['bestFloor',3,'Reach floor 3'],
  pro:'Stout: +2 DEF, can never be pushed',con:'Stubby legs: moving costs 125 time',pas:['Overclock','Every 6 kills, all your cooldowns reset.'],ab:['bomb','turret','hook']},
 {id:'tiefling',race:'Tiefling',cls:'Warlock',spr:'tiefling',rar:1,hp:30,atk:5,def:1,move:100,atkc:100,sight:6,unlock:['kills',60,'Slay 60 monsters (all runs)'],
  pro:'Hellborn: immune to fire, burning and lava',con:'Cursed blood: potions heal 30% less',pas:['Soul Siphon','Every kill heals 2 HP.'],ab:['blast','hex','swap']},
 {id:'orc',race:'Half-Orc',cls:'Berserker',spr:'orc',rar:1,hp:42,atk:6,def:0,move:100,atkc:100,sight:5,unlock:['maxCombo',8,'Reach an x8 combo'],
  pro:'Relentless: once per battle, survive a killing blow at 1 HP',con:'Reckless: no armour, -1 sight',pas:['Blood Frenzy','+1 attack for every 20% of HP you are missing.'],ab:['leap','rage','cleave']},
 {id:'firbolg',race:'Firbolg',cls:'Druid',spr:'firbolg',rar:2,hp:40,atk:4,def:1,move:110,atkc:100,sight:6,unlock:['chests',8,'Open 8 chests (all runs)'],
  pro:'Hearty: +8 max HP',con:'Lumbering: moving costs 110 time',pas:['Overgrowth','Your spells grow tall grass. Standing in grass heals 1 HP a turn.'],ab:['thornwall','entangle','bear']},
 {id:'gnome',race:'Gnome',cls:'Chronomancer',spr:'gnome',rar:2,hp:24,atk:4,def:1,move:100,atkc:100,sight:6,unlock:['wins',1,'Win a run'],
  pro:'Clockwork mind: cooldowns tick 25% faster',con:'Tiny: the lowest HP of all',pas:['Borrowed Time','Every 4th action costs no time at all.'],ab:['tbolt','stasis','rewind']}];
const HRAR=[['COMMON','#cfc6b0'],['UNCOMMON','#5aa8ff'],['RARE','#d070ff']];

// who you can meet: five companions, each one of the uncommon or rare heroes above
const COMP={
 pip:{hid:'dwarf',name:'Pip Wickfuse',tag:'tinkerer of Tumbledown'},
 ashlow:{hid:'tiefling',name:'Sister Ashlow',tag:'keeper of the Petal Shrine'},
 moss:{hid:'firbolg',name:'Moss',tag:'druid of the Capwood'},
 grell:{hid:'orc',name:'Grell',tag:'prisoner of Knuckle\'s Keep'},
 tin:{hid:'gnome',name:'Professor Tinwhistle',tag:'scholar of the Sun-Clock'}};

// ================= things you carry =================
// consumables are shared by the whole party (keys Q, 4, 5, 6)
const STRAT={
 flask:{n:'Fire Flask',i:'🔥',img:FLASK,d:'Throw: sets a 3x3 area on fire for 3 turns. Burns grass, pops barrels.',rng:4,key:'4'},
 blink:{n:'Blink Scroll',i:'✨',img:SCROLL,d:'Teleport to any open tile you can see within 5.',rng:5,key:'5'},
 thunder:{n:'Thunder Stone',i:'🌩',img:STONE,d:'Shove every creature around you 2 tiles away.',rng:0,key:'6'}};
const MAT={petal:['Blossom Petal','Soft, pink, and it still smells of a morning that never ended.'],capcap:['Capcap','A fat little mushroom. Bramble swears it is edible.'],
 scrap:['Scrap','Bent nails, gears and hinges. Pip will want these.'],ore:['Blue Ore','Rock with a vein of clock-blue. It hums when you hold it.'],wisp:['Wisp-light','A pinch of Unbound light, still moving in your hand.']};
// gear: one weapon, one armour and one charm per hero
const GEAR={
 rustblade:{n:'Rusty Blade',slot:'weapon',kind:'sword',ic:'🗡',mod:{atk:1},price:18,d:'+1 attack.'},
 goodsteel:{n:'Goodsteel Edge',slot:'weapon',kind:'sword',ic:'⚔',mod:{atk:2},price:65,d:'+2 attack.'},
 emberfang:{n:'Emberfang',slot:'weapon',kind:'sword',ic:'🔥',mod:{atk:2,crit:.06},price:0,d:'+2 attack, +6% crit. Still warm from the bandit forge.'},
 padded:{n:'Padded Jacket',slot:'armor',wt:'light',ic:'🧥',mod:{def:1},price:22,d:'+1 defense.'},
 mail:{n:'Ring Mail',slot:'armor',wt:'heavy',ic:'🛡',mod:{def:2,move:10},price:70,d:'+2 defense. Heavy: moving costs 10 more time.'},
 barkskin:{n:'Barkskin Cloak',slot:'armor',wt:'light',ic:'🌿',mod:{def:1,max:6},price:0,d:'+1 defense, +6 max HP. A gift of the Capwood.'},
 lantern:{n:'Wisp Lantern',slot:'charm',ic:'🏮',mod:{sight:1},price:0,d:'+1 sight. A wisp lives inside and chats at night.'},
 luckycap:{n:'Lucky Cap',slot:'charm',ic:'🍄',mod:{dodge:.06},price:35,d:'+6% dodge.'},
 petalcharm:{n:'Petal Charm',slot:'charm',ic:'🌸',mod:{max:6},price:0,d:'+6 max HP.'},
 tockbell:{n:'Tick-Tock Bell',slot:'charm',ic:'🔔',mod:{cdRate:.15},price:0,d:'Cooldowns tick 15% faster.'},
 // the miller's son's things, given by Dunnet in the opening (one set per starting job)
 sonsword:{n:'Miller\'s Son\'s Sword',slot:'weapon',kind:'sword',ic:'🗡',mod:{atk:1},price:10,d:'+1 attack. Notched, oiled, loved.'},
 sonmail:{n:'Patched Mail Coat',slot:'armor',wt:'heavy',ic:'🛡',mod:{def:1},price:10,d:'+1 defense. Mended at the elbows, twice.'},
 sonbow:{n:'Hunting Bow',slot:'weapon',kind:'bow',ic:'🏹',mod:{atk:1},price:10,d:'+1 attack. The string still smells of beeswax.'},
 soncloak:{n:'Green Cloak',slot:'armor',wt:'medium',ic:'🧥',mod:{def:1,dodge:.03},price:10,d:'+1 defense, +3% dodge.'},
 sonknives:{n:'Two Kitchen Knives',slot:'weapon',kind:'dagger',ic:'🔪',mod:{atk:1,crit:.04},price:10,d:'+1 attack, +4% crit. Very sharp. Very borrowed.'},
 sonhood:{n:'Dark Hood',slot:'armor',wt:'light',ic:'🧥',mod:{def:1,dodge:.03},price:10,d:'+1 defense, +3% dodge.'},
 sonstaff:{n:'Walking Staff',slot:'weapon',kind:'staff',ic:'🔮',mod:{atk:1},price:10,d:'+1 attack. Worn smooth where a hand goes, and it hums a little.'},
 sonrobe:{n:'Winter Robe',slot:'armor',wt:'robe',ic:'🧥',mod:{def:1,cdRate:.05},price:10,d:'+1 defense, cooldowns tick 5% faster. Heavy wool, patched at the hem.'},
 // the same three tiers for every job's weapon, so a reward always fits the hero who earned it (see gearFor)
 shortbow:{n:'Short Bow',slot:'weapon',kind:'bow',ic:'🏹',mod:{atk:1},price:18,d:'+1 attack. Light, and quick to string.'},
 yewbow:{n:'Yew Longbow',slot:'weapon',kind:'bow',ic:'🏹',mod:{atk:2},price:65,d:'+2 attack. Bends without a creak.'},
 cinderbow:{n:'Cinder Bow',slot:'weapon',kind:'bow',ic:'🔥',mod:{atk:2,crit:.06},price:0,d:'+2 attack, +6% crit. The string glows when drawn.'},
 shiv:{n:'Shiv',slot:'weapon',kind:'dagger',ic:'🗡',mod:{atk:1},price:18,d:'+1 attack. Ugly, and it works.'},
 nightneedle:{n:'Night Needle',slot:'weapon',kind:'dagger',ic:'🗡',mod:{atk:2},price:65,d:'+2 attack. So thin it hardly casts a shadow.'},
 emberkris:{n:'Ember Kris',slot:'weapon',kind:'dagger',ic:'🔥',mod:{atk:2,crit:.06},price:0,d:'+2 attack, +6% crit. A wavy blade, warm from the bandit forge.'},
 ashstaff:{n:'Ash Staff',slot:'weapon',kind:'staff',ic:'🔮',mod:{atk:1},price:18,d:'+1 attack. Straight, pale and light.'},
 oakstaff:{n:'Old Oak Staff',slot:'weapon',kind:'staff',ic:'🔮',mod:{atk:2},price:65,d:'+2 attack. Acorns still sprout from it in spring.'},
 emberstaff:{n:'Ember Staff',slot:'weapon',kind:'staff',ic:'🔥',mod:{atk:2,crit:.06},price:0,d:'+2 attack, +6% crit. A coal burns in its head and never goes out.'},
 hidecoat:{n:'Hide Coat',slot:'armor',wt:'medium',ic:'🧥',mod:{def:2,dodge:.02},price:70,d:'+2 defense, +2% dodge. Boar hide, oiled.'},
 nightleathers:{n:'Night Leathers',slot:'armor',wt:'light',ic:'🧥',mod:{def:1,dodge:.06},price:70,d:'+1 defense, +6% dodge. They do not creak.'},
 wardedrobe:{n:'Warded Robe',slot:'armor',wt:'robe',ic:'🧥',mod:{def:2,cdRate:.05},price:70,d:'+2 defense, cooldowns tick 5% faster. Runes stitched inside the hem.'},
 gauntlet:{n:'Hour Gauntlet',slot:'charm',ic:'🧤',mod:{crit:.1,atk:1},price:0,d:'+1 attack, +10% crit. Knuckles\' gauntlet, with its stone taken out.'}};
// Pip's workbench
const RECIPES=[
 {id:'pot',n:'Potion',out:['pot',1],need:{capcap:2,petal:1}},
 {id:'flask',n:'Fire Flask',out:['flask',1],need:{scrap:2,ore:1}},
 {id:'blink',n:'Blink Scroll',out:['blink',1],need:{petal:2,wisp:1}},
 {id:'thunder',n:'Thunder Stone',out:['thunder',1],need:{ore:2,wisp:1}}];
