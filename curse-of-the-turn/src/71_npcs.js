// ================= the people of Chapter One =================
// talk(obj) returns a conversation: {start, nodeId:{who, t, o:[[label, next|fn, cond]], go, do}}
const look=hid=>HSPR[HD(hid).spr];
const GOAT=[0,1].map(f=>mk(18,16,({R,P})=>{R(3,5,11,6,'#e8e0d0');R(2,6,1,3,'#e8e0d0');R(13,2,4,5,'#e8e0d0');R(16,4,1,2,'#c8b8a0');P(14,1,'#8a7a6a');P(16,1,'#8a7a6a');P(15,3,'#1a120d');R(4,11,2,4-f,'#c8b8a0');R(11,11,2,3+f,'#c8b8a0');R(4,5,9,1,'#fff');P(13,7,'#c8b8a0')}));
const story=(lines,done)=>{const conv={start:'s0'};lines.forEach((l,i)=>conv['s'+i]={who:l[0],t:l[1],go:i<lines.length-1?'s'+(i+1):null,do:l[2]});openDlg({id:'narr',name:'',talk:()=>conv},null,done)};
function npcSpeak(id){const n=NPCS.find(q=>q.id===id);if(!n)return null;return{name:n.name,img:()=>{const pk=PX_NPC[id];if(pk&&pxGet(pk))return n.stone&&n.stone()&&!n.puzzle?stoneOf(PX[pk].port):PX[pk].port;const s=n.spr();return n.stone&&n.stone()&&!n.puzzle?stoneOf(Array.isArray(s)?s[0]:s):s}}}
const has=(k,n)=>(inv.mat[k]||0)>=n;
const Q=id=>qs[id]==null?-1:qs[id];
function qset(id,n){if(Q(id)>=n)return;const fresh=qs[id]==null;qs[id]=n;const q=QUESTS[id];if(!q)return;
  if(fresh&&!q.main){log('New quest: '+q.n,'#ffd23a');SFX.perk(1);toast('NEW QUEST · '+q.n,stepText(q.st[n]||q.st[0]),'gold',4.5)}else if(n>=q.st.length-1&&!q.main){log('Quest complete: '+q.n,'#9aff9a');SFX.level();toast('QUEST COMPLETE',q.n+'. '+stepText(q.st[n]),'green',4.5)}else{log('Journal updated: '+q.n,'#ffd080');toast('JOURNAL · '+q.n,stepText(q.st[n]))}questTick()}

const NPCS=[
// ---------------- Tumbledown ----------------
// Nell in the story; the code keeps her first id so that saves still know her
{id:'nettle',name:'Nell',map:'hall',x:7,y:4,spr:()=>S.gob[3],wander:1,talk(){const m=Q('main');
  // the candle: hours into the register (wkRegister, 90n_watch.js)
  if(!flags.met_nettle&&flags.penny)return{start:'a',
   a:{who:'narr',t:'Much later she comes back with a candle. You are on the second page, reading the names aloud to see if you know how to say them.',go:'b'},
   b:{t:'Any of them yours?',o:[['Not yet.','d']]},
   d:{t:'They\'ll keep. The pump is dry, Bramble can\'t feed anyone, and there are rats under Dunnet\'s mill. Sort out two of those, and we\'ll talk about waking the king.',
    do:()=>{flags.met_nettle=1;qset('pip',0);qset('stew',0);qset('mill',0);questTick();if(flags.watch>=3)shareXP(14)}}};
  if(!flags.met_nettle)return{start:'a',
   a:{t:'I\'m Nell. I paint scenery. I\'ve been running the kingdom for three days.',o:[['Three days? But the hour never changes.','c'],['What happened to the king?','b']]},
   b:{t:'He was announcing the longest turnip. He\'s in the plaza, grey to the tip of his tongue.',o:[['Three days? But the hour never changes.','c']]},
   c:{t:'Good. You\'re caught up. Can you cook?',o:[['I\'m looking for some people. Is there a register?','r']]},
   r:{t:'Relation?',o:[['I don\'t know.','r2']]},
   r2:{who:'narr',t:'She turns the book round.',go:'r3'},r3:{t:'Then you\'ll have to read the whole thing.',go:'r4'},
   r4:{who:'narr',t:'You pull up a chair. She gives you a brass penny to run down the columns. The little hand stamped on it is missing two fingers.',go:'r5'},
   r5:{t:'Keep it. You\'ll lose your place.',o:[['Read',()=>{wkRegister();return null}]]}};
  if(!flags.nettle_ok)return{start:'a',a:{t:()=>'Two of the three: Pip\'s pump, Bramble\'s stew, the Mill Cellar. You\'ve done '+townDone()+'. '+(townDone()>=2?'...Wait. Two? Already?':'Then come back.'),o:[['That\'s two. Now tell me about the king.','ok',()=>townDone()>=2],['Where do I find them?','w'],['Goodbye',null]]},
   w:{t:'Pip\'s workshop is east of the plaza. Bramble\'s kitchen is south-east, follow the smell of panic. Dunnet\'s mill is down the Petal Road, south of town.',go:'a'},
   ok:{t:'The pump runs, there\'s food... fine. You\'re the real thing. There\'s a shrine in Petalfall Grove, west of town. Sister Ashlow keeps it. She\'s a tiefling, she\'s odd, and she\'s the only one who\'s ever talked about WAKING the Stilled. Find her. Here, for the road.',
    do:()=>{flags.nettle_ok=1;dropGold(P.x,P.y,40);inv.pot+=2;log('Nell gives you 40 gold and 2 potions.','#ffd23a');questTick()}}};
  if(!flags.grub_awake)return{start:'a',a:{t:flags.wakepetal?'You have a WAKE-PETAL? Don\'t stand here telling me! The plaza! Go!':'Ashlow\'s shrine is north-west, in the Grove. Past the wolves. If anyone knows how to wake the king, it\'s her.'}};
  if(!flags.baron_down)return{start:'a',a:{t:'Knuckles Mudgrin. I should have guessed. The Toll Gate on the Petal Road is his front door, and Lieutenant Snag sits on it. Mother Rosecap in the Capwood knows a back way, if you can get her talking. Either way: come back alive.',o:[['Any advice?','adv'],['Goodbye',null]]},
   adv:{t:'Bandits fight in packs, and they love a powder barrel. So do you, if you\'re clever. Push them into each other. And sleep before you go: you\'ll want that Turn-Stone full.',go:null}};
  if(!flags.hour_home)return{start:'a',a:{t:'Is that... the Hour-Stone? Don\'t show ME. Show the king!'}};
  if(!flags.feast_done)return{start:'a',a:{t:'Tonight is Lantern Night. The first in two hundred and forty years. Come to the plaza after dark. I\'ve even combed my ears.'}};
  return{start:'a',a:{t:pick(['Tumbledown owes you everything. Even my bad temper is grateful.','The clock is ticking again. Do you know how LOUD it is? I love it.','If you\'re going through that well, take Bramble\'s stew. And a coat.'])}}}},

{id:'grub',name:'King Grubnose',map:'town',x:21,y:9,spr:()=>S.king,still:1,stone:()=>!flags.grub_awake,talkStone:1,talk(){
  if(!flags.grub_awake){if(!flags.wakepetal)return{start:'a',a:{who:'narr',t:'King Grubnose, Still. Mouth open mid-word, a turnip raised like a sceptre. Stone has crept over him like frost. His eyes are grey, but they seem to follow you.',go:'b'},b:{who:'tock',t:'The Still ones can hear, you know. Ashlow says so. Probably. Hello, your Majesty! We\'re working on it!'}};
   return{start:'a',a:{who:'narr',t:'King Grubnose, Still. The Wake-Petal in your pocket has started to glow.',o:[['Use the Wake-Petal','w'],['Not yet',null]]},
    w:{who:'narr',t:'You lay the petal on the king\'s stone hand. It melts like snow on a warm stove. A crack runs through the grey. Then another.',do:()=>{flags.grub_awake=1;const n=npcs.find(q=>q.id==='grub');if(n){burst(wx(n),wy(n)-10,'#f8cad6',50,140,-20);burst(wx(n),wy(n)-10,'#ccc',30,100);ring(wx(n),wy(n),'#f8cad6',40,3)}SFX.level();shake(5);flash('#fff',.4)},go:'x'},
    x:{t:'—AND THAT is why the turnip is the NOBLEST of all the vegetables! ...Oh. Oh my. Why is everyone staring? How long were We Still?',o:[['Three days, your Majesty.','y']]},
    y:{t:'Three DAYS? Then We remember it as if it were a moment ago. Which, for Us, it was. A goblin in a great iron glove stood right there, by the well. And Our Hour-Stone, the heart of Our clock tower, flew down into his fist.',go:'z'},
    z:{t:'Knuckles Mudgrin. Every time he uses that stone, he takes back a turn. But a turn must come from SOMEWHERE, traveller. It comes from Us. From Tumbledown. That is why We go Still.',go:'z2'},
    z2:{t:'His keep is east, past the Toll Gate on the Petal Road. Bring Our Hour-Stone home, and We shall throw a Lantern Night such as Tumbledown has not seen in two hundred and forty years! Here: the royal blade. We were never any good with it.',
     do:()=>{const g=gearPick('w',2);inv.gear.push(g);log('King Grubnose gives you the '+GEAR[g].n+'.','#9cf');shareXP(30);questTick()}}}}
  if(!flags.hourstone)return{start:'a',a:{t:pick(['Knuckles is east. Mind that glove: when it glows, he can take back the next blow. Make him waste it!','We have been Still for three days and We are STARVING. Has anyone seen Our turnip?','Our people are still going grey. Hurry, traveller. But not TOO much. Sleep. Eat. Hurry after.'])}};
  if(!flags.hour_home)return{start:'a',a:{t:'Is that... THE HOUR-STONE? Oh, you magnificent walker. Come. Come! It belongs at the top of Our tower.',o:[['Give him the Hour-Stone','g']]},
   g:{who:'narr',t:'Grubnose climbs the clock tower with the stone held over his head like a turnip at harvest. There is a click, very small. Then a TOCK, very large.',do:()=>{flags.hour_home=1;SFX.level();shake(10);flash('#ffd23a',.5);bigText('THE CLOCK STRIKES','#ffd23a','For the first time in two hundred and forty years');for(const n of npcs)if(n.def.villager){burst(wx(n),wy(n)-8,'#ccc',24,90)}},go:'h'},
   h:{t:'The Still ones are waking! Wick! Dimble! The Mudfoots will be furious they missed dinner. Traveller... tonight. Tonight is LANTERN NIGHT! Come to the plaza when the sun goes down.',do:()=>{shareXP(60);questTick()}}};
  return{start:'a',a:{t:flags.feast_done?pick(['The well has become a door. We do not like doors We did not build.','Tick. Tock. Ahh. Listen to it.','Whatever is beyond that well, Tumbledown will be here when you get back. Probably at a feast.']):'Tonight! Lantern Night! The plaza, after dark! We have written a speech. It is forty minutes long.'}}}},

{id:'pip',name:'Pip Wickfuse',map:'town',x:37,y:12,when:()=>!flags.joined_pip,spr:()=>look('dwarf'),wander:1,talk(){
  if(Q('pip')<0)return{start:'a',a:{t:'Oh! A customer! No, wait, a HERO. Even better. Pip Wickfuse: artificer, demolitions, light baking. The town pump\'s jammed with a clock-fault and I\'m out of Scrap.',o:[['What do you need?','b'],['Clock-fault?','cf']]},
   cf:{t:'Gears that want to turn but think it isn\'t their turn yet. Very polite gears. Very annoying.',go:'b'},
   b:{t:'Three bits of Scrap. Nails, hinges, half a gear. Carts, crates, bandit pockets. The Petal Road is full of broken carts since Knuckles started his toll.',do:()=>qset('pip',0)}};
  if(!flags.pip_done)return{start:'a',a:{t:()=>'Three Scrap and the pump lives! You\'ve got '+(inv.mat.scrap||0)+'.',o:[['Give Pip 3 Scrap','g',()=>has('scrap',3)],['Later',null]]},
   g:{t:'Hold this. Don\'t drop it. Don\'t LICK it. Aaand... there! Hear that? WATER! The pump\'s turning! I fixed a clock-fault! Do you know how many people can say that? Me. That\'s how many.',
    do:()=>{inv.mat.scrap-=3;flags.pip_done=1;qset('pip',1);SFX.grow()},go:'j'},
   j:{t:'You know what? You\'re more interesting than this pump. I\'m coming with you. Somebody needs to blow things up for you. And my workbench is yours: bring me materials and I\'ll craft whatever you need.',
    do:()=>{later(.3,()=>{const n=npcs.find(q=>q.id==='pip');if(n)n.gone=1;joinParty('pip')})}}};
  return{start:'a',a:{t:'...'}}}},

{id:'bramble',name:'Bramble',map:'town',x:32,y:20,spr:()=>S.gob[0],wander:1,talk(){
  if(!flags.stew_done){if(Q('stew')<0)return{start:'a',a:{t:'Don\'t. Don\'t ask about the stew.',o:[['...What stew?','b'],['Goodbye',null]]},
    b:{t:'EXACTLY. There IS no stew. I need capcaps, four of them, and two blossom petals for sweetness. Capcaps grow everywhere east, in the Capwood. Petals fall all over the Petal Road and the Grove. Bring them and the whole town eats tonight.',do:()=>qset('stew',0)}};
   return{start:'a',a:{t:()=>'Four capcaps, two petals. You have '+(inv.mat.capcap||0)+' and '+(inv.mat.petal||0)+'.',o:[['Hand them over','g',()=>has('capcap',4)&&has('petal',2)],['Where do capcaps grow?','w'],['Later',null]]},
    w:{t:'In the Capwood, east of town, and anywhere it\'s damp and gloomy. Click the little mushrooms. Pick the ones that aren\'t looking at you.',go:'a'},
    g:{t:'Oh. Oh, these are GOOD. Give me a moment... There. Smell that? That\'s hope, that is. And a bit of turnip. Here, take these: potions, my own recipe. And come back whenever you\'re hungry.',do:()=>{inv.mat.capcap-=4;inv.mat.petal-=2;flags.stew_done=1;inv.pot+=3;qset('stew',1);log('Bramble gives you 3 potions.','#9aff9a')}}}}
  return{start:'a',a:{t:'Hungry? Course you are.',o:[['A bowl of stew for everyone (5 gold): heals the party','s',()=>inv.gold>=5],['Potions?','shop'],['Goodbye',null]]},
   s:{t:'Eat. EAT. You look like a ghost. A ghost who fights things.',do:()=>{inv.gold-=5;for(const h of party){h.down=false;h.hp=h.max}SFX.heal();log('The party eats. Everyone is healed.','#9aff9a')}},
   shop:shopNode('a',[['pot',15],['capcap',4]],'My potions. Capcap base, petal finish. Better than Fennel\'s. Don\'t tell Fennel.')}}},

{id:'fennel',name:'Fennel the Trader',map:'town',x:19,y:18,spr:()=>S.gob[4],still:1,talk(){
  const wares=[['pot',20],['flask',25],['blink',30],['thunder',30],[gearPick('w',1),18],['padded',22],['luckycap',35]];if(Q('main')>=4)wares.push([gearPick('w',2),65]);if(flags.baron_met||flags.grub_awake)wares.push([gearPick('a',2),70]);
  return{start:'a',a:{t:pick(['Fennel\'s Far-Flung Goods! Cursed or not, coin is coin.','Ah, a walker! Walkers buy things. Statues never do.','Everything is fragile. Everything is a bargain.']),o:[['Buy','shop'],['Sell materials','sell'],['Heard any rumours?','r'],['Goodbye',null]]},
   shop:shopNode('a',wares,'Take a look. Equip gear from the party screen (press I).'),
   sell:{t:'Petals, scrap, ore, capcaps. I buy it all, at a fair price for me.',o:[...Object.keys(MAT).map(k=>[()=>'Sell 1 '+MAT[k][0]+' (have '+(inv.mat[k]||0)+') · '+(k==='wisp'?8:k==='ore'?5:3)+' gold',()=>{if(!has(k,1)){SFX.deny();return'sell'}inv.mat[k]--;const g=k==='wisp'?8:k==='ore'?5:3;inv.gold+=g;SFX.coin(1);return'sell'},()=>has(k,1)]),['Done','a']]},
   r:{t:()=>pick(['They say Knuckles Mudgrin can take back a punch. Hit him with something small first, I say.','The Capwood rot is spreading. Grey mushrooms, grey frogs. Grey ME, if it gets to my tent.','Wolves in the Grove travel in packs. Wake one, wake them all.','Dunnet the miller hasn\'t slept in a week. Rats, he says. I say he drinks too much tea.','There\'s a Champion bandit on the Petal Road. Glowing gold, can\'t miss him. The notice board has a bounty on him.']),go:'a'}}}},

{id:'snout',name:'Snout',map:'town',x:24,y:29,spr:()=>S.gob[5],wander:1,talk(){
  return{start:'a',a:{t:isNight()?'Lanterns are lit. Wolves come closer at night. Things see you from less far away... no, wait, they see you from FURTHER away. One of those.':pick(['Halt! Who goes... oh, it\'s you. Carry on, hero.','I\'m on guard. I\'ve been on guard for three days. Nobody remembered to change the rota.','South is the Petal Road. East is the Capwood. West is the Grove. North is the king, but he\'s a statue right now.']),
   o:[['Any advice for a newcomer?','adv'],['Goodbye',null]]},
   adv:{t:()=>pick(['In a fight, the red tiles are where they\'ll hit next. Don\'t stand on red. Push THEM onto red.','Walls stop arrows. So do your friends, unfortunately.','Barrels go boom. Barrels go boom on bandits. Good barrels.','Waiting is a move too. The Sleeping Stones in the Grove only move when you wait. Spooky.','If you\'re hurt, sleep at the inn. The Turn-Stone fills back up too.']),go:'a'}}}},

{id:'pebble',name:'Pebble',map:'town',x:12,y:24,spr:()=>S.gob[1],wander:2,talk(){
  if(Q('goat')<0)return{start:'a',a:{t:'Are you a HERO? Turnip ran away! She\'s a goat. She\'s my goat. She ran into the Grove after the petals and Mum says goats aren\'t allowed to have adventures.',o:[['I\'ll find her.','y'],['Goats can look after themselves.','n']]},
   y:{t:'She\'s white and she eats everything and she bites. Not me. Other people.',do:()=>qset('goat',0)},n:{t:'Not in the Grove! There are WOLVES.',do:()=>qset('goat',0)}};
  if(!flags.goat_found)return{start:'a',a:{t:'Did you find Turnip? She likes petals. And sleeves.'}};
  if(Q('goat')<2)return{start:'a',a:{t:'TURNIP! You found her! She\'s eating the fence! She\'s PERFECT. Here. This is my best treasure. It was in Mum\'s drawer.',do:()=>{inv.blink++;dropGold(P.x,P.y,25);qset('goat',2);log('Pebble gives you a Blink Scroll and 25 gold.','#c8a0ff')}}};
  return{start:'a',a:{t:pick(['Turnip says thank you. She said it with her teeth.','When I grow up I\'m going to move EVERY turn.','Is it true you can take back a move? Can you take back bedtime?'])}}}},

{id:'wick',name:'Old Wick',map:'town',x:12,y:15,spr:()=>S.gob[2],still:1,villager:1,stone:()=>!flags.hour_home,stoneTxt:'Old Wick, Still, broom in hand. He was sweeping the same patch of road when the grey took him. The patch is very clean.',talk(){return{start:'a',a:{t:'I was sweeping. Then I was grey. Then I was sweeping again. You know what? The road is FILTHY. Thank you, hero.'}}}},
{id:'dimble',name:'Dimble',map:'town',x:27,y:21,spr:()=>S.gob[1],still:1,villager:1,stone:()=>!flags.hour_home,stoneTxt:'Dimble, Still. A small goblin caught mid-laugh. Whatever the joke was, nobody remembers it.',talk(){return{start:'a',a:{t:'—and then the TURNIP said... wait. Where did everyone go? Why is it Tuesday?'}}}},

// ---------------- the inn ----------------
{id:'marigold',name:'Marigold',map:'inn',x:13,y:4,spr:()=>S.gob[4],wander:1,talk(){
  return{start:'a',a:{t:pick(['Welcome to the Sleeping Turn! Beds are free for whoever is fixing this town.','Sit by the fire, love. Watch it move. It\'s good for you.','Stew\'s Bramble\'s. Complaints are also Bramble\'s.']),
   o:[['Sleep until morning','sl'],['Rest until evening','ev',()=>{const h=(minuteOf()%1440)/60;return h>=6&&h<19}],['Change who travels with you','sw',()=>inv.bench.length||party.length>2],['Train: jobs and loadout','jb'],['Any news?','n'],['Goodbye',null]]},
   sl:{t:'Sleep well. The Turn-Stone drinks from your rest, they say. Mine\'s just a pebble, but it\'s a very well-rested pebble.',do:()=>{dlg.after=()=>sleep()}},
   ev:{t:'Put your feet up. I\'ll wake you when the lanterns are lit.',do:()=>{dlg.after=()=>restUntil(20)}},
   n:{t:()=>newsLine(),go:'a'},
   jb:{t:'Half the guests here used to be somebody. Pull up a chair and learn a thing or two. Forty gold buys you a new trade.',do:()=>{dlg.after=()=>openPanel('jobs')}},
   sw:swapNode('a')}}},
{id:'tin',name:'Professor Tinwhistle',map:'inn',x:4,y:6,when:()=>!flags.joined_tin,spr:()=>look('gnome'),still:1,talk(){
  const lore=[['What is the Turn?','t1'],['Who are the Unbound?','t2'],['Why do people go Still?','t3']];
  const base={t1:{t:'When Cindermaw broke the Sun-Clock, time stopped flowing and started TAKING TURNS. You act, the world answers. Every heartbeat is a move on a board nobody can see. Fascinating. Terrible. Mostly fascinating.',go:'a'},
   t2:{t:'Wind. Water. Fire. Wisps. Things that were never really alive never learned to wait. They still move in real time. Look at a lantern flame: it doesn\'t care whose turn it is.',go:'a'},
   t3:{t:'A turn is a kind of... will. Wanting the next thing. Stop wanting, and you stop taking turns, and the stone comes. Or somebody can steal your turns. That\'s worse. That\'s what\'s happening here, I think.',go:'a'}};
  if(Q('tin')<0)return Object.assign({start:'a',a:{t:'You MOVE! Of course you do. Turnbearers always do. Professor Tinwhistle, chronologist. I study time. Well. What\'s left of it.',o:[...lore,['Can I help with your studies?','q'],['Goodbye',null]]},
   q:{t:'Yes! I need Wisp-lights. Three of them. Wisps are Unbound: they drift in real time, even between turns. When one floats close, click it to catch it. Take this jar. Don\'t open it indoors.',do:()=>{flags.jar=1;qset('tin',0)}}},base);
  if(Q('tin')<2)return Object.assign({start:'a',a:{t:()=>'Wisp-lights! Three, if you please. You have '+(inv.mat.wisp||0)+'.',o:[['Hand over 3 Wisp-lights','g',()=>has('wisp',3)],...lore,['Goodbye',null]]},
   g:{t:'Look at them go! Time, in a jar, moving the old way. Do you know what this means? Neither do I. YET. I\'m coming with you. Someone has to take notes. And here: a lantern with a wisp inside. It will light your way.',do:()=>{inv.mat.wisp-=3;qset('tin',2);inv.gear.push('lantern');later(.3,()=>joinParty('tin'))}}},base);
  return{start:'a',a:{t:'...'}}}},

// ---------------- the Petal Road ----------------
{id:'dunnet',name:'Old Dunnet',map:'millhouse',x:6,y:4,spr:()=>S.gob[2],wander:1,talk(){
  flags.met_dunnet=1;if(Q('mill')<0)qset('mill',0);tutStone();const rg=tutHero().rags;
  if(!flags.cellar_done)return{start:'a',a:{t:'You MOVE! Then listen. Rats, from under my floor. They come out wrong. And my turns are getting... heavy.',o:[['I\'ll go down.','y'],['Heavy?','h'],['Goodbye',null]]},
   h:{t:'Slow. Grey round the edges. That\'s how it starts, they say. You stop wanting the next thing. You stop.',go:'a'},
   y:rg?{t:'Not in rags and bare hands, you won\'t. My boy\'s things. He went Still on the road. Take them.',do:()=>{dlg.after=tutDress}}:{t:'The hatch is in the corner. Mind yourself. It is never the same twice.'}};
  if(Q('mill')<2)return{start:'a',a:{t:'It\'s QUIET. Do you hear that? Nothing! I could kiss you. I won\'t. Take this, it was my father\'s, and this, it was my gold.',do:()=>{inv.gear.push('padded');dropGold(P.x,P.y,40);qset('mill',2);log('Dunnet gives you a Padded Jacket and 40 gold.','#9cf')}}};
  return{start:'a',a:{t:pick(['The sails turn on their own, you know. Wind never had to wait.','Slept nine hours last night. NINE.','Watch the toll road. Snag\'s lot have been getting bolder.'])}}}},

// ---------------- Petalfall Grove ----------------
{id:'ashlow',name:'Sister Ashlow',map:'grove',x:12,y:9,when:()=>!flags.joined_ashlow,spr:()=>look('tiefling'),still:1,talk(){
  return{start:'a',a:{t:'You walked here. Through the wolves. On purpose. How interesting.',o:[['Nell sent me. I need to wake the king.','b'],['Who are you?','who']]},
   who:{t:'Sister Ashlow. I keep the Petal Shrine. The petals here fall from the last true morning, before the curse. I sweep them up. They fall again. It is very calming and I am going slightly mad.',go:'b'},
   b:{t:'Wake one of the Stilled? You\'d need a Wake-Petal: a petal that still REMEMBERS the morning. The old dial-keepers kept one, down in the Sunken Dial, beneath the stone garden to the south.',go:'c'},
   c:{t:'But the garden\'s door is sealed until its Sleeping Stones wake. They only move when the world is still. When YOU are still. Stand where you want them to come, and wait. Each stone that finds a plate will lock. Three plates, three stones.',go:'d'},
   d:{t:'I\'m coming with you. I\'ve tended this shrine for eleven years, and nothing interesting has happened in ten of them. Also, I set things on fire. You\'ll like that.',do:()=>{flags.met_ashlow=1;later(.3,()=>{const n=npcs.find(q=>q.id==='ashlow');if(n)n.gone=1;joinParty('ashlow')});questTick()}}}}},
{id:'turnip',name:'Turnip the Goat',map:'grove',x:6,y:28,when:()=>!flags.goat_found,spr:()=>GOAT,wander:2,talk(){
  return{start:'a',a:{who:'narr',t:'A white goat chews a petal and stares at you, deeply unbothered by the curse, the wolves, or you.',o:[['"Pebble misses you. Go home, Turnip."','h',()=>Q('goat')>=0],['Pat the goat','p']]},
   p:{who:'narr',t:'Turnip eats your sleeve. It was a good sleeve.',go:'a'},
   h:{who:'narr',t:'Turnip considers this. Then she trots off east, towards Tumbledown, eating a bush on the way.',do:()=>{flags.goat_found=1;qset('goat',1);const n=npcs.find(q=>q.id==='turnip');if(n){n.gone=1;burst(wx(n),wy(n),'#fff',16,60)}}}}}},
{id:'turnip2',name:'Turnip the Goat',map:'town',x:13,y:25,when:()=>flags.goat_found,spr:()=>GOAT,wander:2,talk(){return{start:'a',a:{who:'narr',t:'Turnip is home, eating Pebble\'s fence. Everyone seems happy about this, even the fence.'}}}},
...STONES.map((s,i)=>({id:s.id,name:'Sleeping Stone',map:'grove',at:()=>stoneAt(s),puzzle:1,still:1,spr:()=>ktPic('p','sleeper',{v:flags[s.id]?1:0})||SSTONE[flags[s.id]?1:0],talk(){return{start:'a',a:{who:'narr',t:flags[s.id]?'This stone has found its plate. It snores, very faintly.':'A sleeping stone face. When you stand still and WAIT (Space), it shuffles one step toward you. It only moves while the world is still.'}}}})),

// ---------------- the Capwood ----------------
{id:'rosecap',name:'Mother Rosecap',map:'capwood',x:23,y:5,spr:()=>ROSECAP_BIG,still:1,talk(){
  if(!flags.rot_done)return{start:'a',a:{t:'Hmmmmm. A walker. Slow down, little walker. Everything you do... the forest has to do too.',o:[['What is the grey rot?','r'],['I need a way into Knuckle\'s Keep.','k'],['Goodbye',null]]},
   r:{t:'Stillness... with roots. It comes from below. From a crack in the hour, south-east of here. A mother of grey spores lives at the bottom. Everything she breathes on stops. Even me, a little. Even me.',go:'q'},
   k:{t:'The roots south of my ring lead to the bandit keep. A back door. But the rot has made my roots grey and deaf. They will not hear me ask.',go:'q'},
   q:{t:'End the Rot Mother, little walker. Then I will ask the roots to part.',do:()=>qset('rot',0)}};
  if(Q('rot')<2)return{start:'a',a:{t:'The forest... breathes. I can hear my roots again. They have parted for you, south of here. And you... you smell of spores and courage. Take my blessing.',do:()=>{qset('rot',2);shareXP(50);for(const h of party){h.max+=4;h.hp+=4}log('Mother Rosecap\'s blessing: +4 max HP for everyone in the party.','#9aff9a')}}};
  return{start:'a',a:{t:pick(['Hmmm. Still here? Good. Still is good, in small amounts.','The roots tell me the keep is noisy. Bandits, and a bell that never stops.','Come back when you are old. We will talk properly then.'])}}}},
{id:'moss',name:'Moss',map:'capwood',x:25,y:7,when:()=>!flags.joined_moss,spr:()=>look('firbolg'),still:1,talk(){
  return{start:'a',a:{t:'Mm. You smell like road.',o:[['Who are you?','w'],['Will you help me heal the forest?','j']]},
   w:{t:'Moss. Moss listens to the forest. The forest has been saying "ow" for a long time.',go:'a'},
   j:{t:'Mm. Yes. The rot hurt Moss\'s friends. Moss will walk with you. Moss is slow. Moss is also a bear, sometimes.',do:()=>{later(.3,()=>{const n=npcs.find(q=>q.id==='moss');if(n)n.gone=1;joinParty('moss')});qset('rot',0)}}}}},

// ---------------- Knuckle's Keep ----------------
{id:'grell',name:'Grell',map:'keep',x:9,y:27,when:()=>!flags.joined_grell,spr:()=>look('orc'),still:1,talk(){
  return{start:'a',a:{t:'You\'re not a bandit. Bandits don\'t look scared AND determined. Get me out of here, and I\'ll break whatever you point at.',o:[['Why are you locked up?','w'],['Break the lock','b']]},
   w:{t:'Knuckles told me to take the toll off a family of goblins. Kids. I took his toll-box and threw it in the river instead. He wanted me to go Still in here. I\'m too angry to go Still.',go:'a'},
   b:{t:'CLANG. Ha! Right. Where\'s Knuckles? I want to have a WORD. Several words. Mostly with my fists.',do:()=>{SFX.crash();shake(4);qset('grell',1);later(.3,()=>{const n=npcs.find(q=>q.id==='grell');if(n)n.gone=1;joinParty('grell')})}}}}},

// ---------------- travellers: folk from beyond the valley, stranded when the Hour stopped ----------------
{id:'lark',name:'Lark',map:'inn',x:9,y:8,spr:()=>look('ranger'),wander:1,talk(){
  return{start:'a',a:{t:pick(['Same song, nine hundred verses. The last note won\'t come. It\'s waiting for the hour.','Every tavern from here to the sea knows my songs. This one knows one, and it\'s stuck.']),o:[['Play something.','p'],['Goodbye',null]]},
   p:{who:'narr',t:'Lark plays. It is lovely, right up until the end, which never comes.'}}}},
{id:'quill',name:'Quill',map:'inn',x:14,y:7,spr:()=>look('ranger'),still:1,talk(){
  return{start:'a',a:{t:pick(['I\'ve mapped the Petal Road nine times. Every map is right. They just don\'t agree.','Mark anything odd you find. Odd is how maps start.','Somebody hid something in this valley long before the Hour stopped. I\'d stake my compass on it.'])}}}},
{id:'tess',name:'Tess Ratchet',map:'town',x:26,y:8,spr:()=>look('ranger'),wander:1,talk(){
  return{start:'a',a:{t:flags.hour_home?'Tick. Tock. Tick. I could listen to that all day. I might.':pick(['Every gear in that tower is perfect. Oiled, true, fine. It\'s the HOUR that\'s stuck, not the clock.','Hear that? Neither do I. Worst sound a clock can make.'])}}}},
{id:'thorne',name:'Ser Thorne',map:'road',x:27,y:21,spr:()=>look('ranger'),still:1,talk(){
  return{start:'a',a:{t:pick(['I swore to reach the Sun-Clock by dawn. Dawn has been... uncooperative.','Forty years a knight. Never once had a morning refuse me.','Rest your feet. The road isn\'t going anywhere. Nor is anything else.'])}}}},
{id:'vale',name:'Vale',map:'road',x:24,y:5,spr:()=>look('ranger'),wander:1,talk(){
  return{start:'a',a:{t:pick(['I guarded that cart all the way to Tumbledown. Nobody has said thank you. I have been counting.','Mudgrins on the toll road. I\'d charge you to come along, but you can\'t afford me.'])}}}},
{id:'sorrel',name:'Sorrel',map:'grove',x:8,y:28,spr:()=>look('ranger'),wander:1,talk(){
  return{start:'a',a:{t:pick(['The petals don\'t wilt anymore. Lovely. Also terrifying.','If you find capcaps, leave the small ones. They\'re still deciding what to be.'])}}}}];
const SP_EXTRA={};

// news from the innkeeper points at whatever you have not done
function newsLine(){if(!flags.pip_done)return'Pip\'s been swearing at that pump for three days. Scrap, he needs. Carts on the Petal Road are full of it.';
  if(!flags.stew_done)return'Bramble won\'t cook till someone brings capcaps. The Capwood is thick with them, east of town.';
  if(!flags.cellar_done)return'Dunnet the miller says rats are coming out of a crack under his mill. Down the Petal Road.';
  if(Q('goat')<0)return'Little Pebble\'s been crying about a goat. She\'s by the pond.';
  if(!flags.jar)return'The gnome by the window. Professor Something. He wants help with his "research." Bring a jar.';
  if(!flags.met_ashlow)return'Sister Ashlow keeps the shrine in the Grove. Clever. A bit frightening.';
  if(!flags.rot_done)return'The Capwood\'s going grey. Mother Rosecap is fretting, they say, and mushrooms don\'t fret.';
  if(!flags.snag_down)return'Snag\'s toll gate is the only road east. Fifty gold, or your teeth.';
  return pick(['Feels different round here lately. Like the air\'s holding its breath.','There\'s a bounty board in the plaza. Champions are worth good coin.','My pebble is still very well rested.'])}
function restUntil(h){if(combat)return;fadeT=1;fadeFn=()=>{const m=minuteOf()%1440,add=((h*60)-m+1440)%1440;clock+=add*100;nextTick=Math.ceil(clock/100)*100+100;for(const p of party){p.down=false;p.hp=p.max}loadMap(cur.id,[leader().x,leader().y]);questTick();bigText(hhmm(),'#ffd080','The lanterns are lit')}}
function swapNode(back){return{t:()=>'Your party: '+party.map(h=>h.name).join(', ')+'.'+(inv.bench.length?' Waiting here: '+inv.bench.map(h=>h.name).join(', ')+'.':''),
  o:[...party.slice(1).map(h=>['Send '+h.name+' to rest here',()=>{party=party.filter(q=>q!==h);inv.bench.push(h);log(h.name+' will wait at the inn.','#9cf');return'sw'}]),
   ...inv.bench.map(h=>['Bring '+h.name+' along',()=>{if(party.length>=4){SFX.deny();log('Your party is full (4).','#ff8a7a');return'sw'}inv.bench=inv.bench.filter(q=>q!==h);h.x=leader().x;h.y=leader().y;const s=freeNear(h.x,h.y);if(s){h.x=h.rx=s[0];h.y=h.ry=s[1]}h.nt=clock;party.push(h);SFX.level();return'sw'},()=>party.length<4]),['Done',back]]}}
