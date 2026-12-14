// ================= the places of Chapter One =================
// rows come from tools/maps.py (src/70_rows.js). Each map's legend says what its letters mean.
const pr=(img,kind,o)=>({prop:Object.assign({img,kind,solid:1},o||{})});
const fl=(img,kind,o)=>({prop:Object.assign({img,kind,flat:1},o||{})});
const mon=(k,o)=>Object.assign({mon:k},o||{});
const exitTo=(to,at,o)=>({exit:Object.assign({to,at},o||{}),path:1});
const LAMP=(img,o)=>pr(img,'lamp',Object.assign({lamp:'w',lh:20,r:4},o||{}));
const FARM=S.farm[2],HAY=S.pile,SIGN=S.sign,TOWER=S.tower;
const ROTCAP=stoneOf(bigShroom('#d86a9a','#a84a78','#f8b8d0',26)),ROSECAP_BIG=bigShroom('#d86a9a','#a84a78','#f8b8d0',30);

const MAPS={
// ---------------- Tumbledown: the hub ----------------
town:{id:'town',name:'Tumbledown',sub:'A goblin town, stuck at the Hour',bio:'village',tier:1,key:0,rows:ROWS.town,
 legend:{A:exitTo('grove','east'),E:exitTo('capwood','west'),R:exitTo('road','north'),
  W:pr(()=>flags.portal?portal:WELL,'well',{big:1}),N:pr(BOARD,'board'),K:pr(TOWER,'clocktower',{big:1}),l:LAMP(S.lantern),w:pr(BENCHW,'bench'),c:pr(S.cauldron,'cauldron',{anim:1,lamp:'f',lh:10,r:2}),
  k:pr(S.totem,'totem'),S:pr(stall,'stall'),r:fl(REEDS,'reeds'),y:fl(LILY,'lily'),F:fl(FARM,'farm'),h:pr(HAY,'hay'),g:pr(SIGN,'sign'),m:fl(miniShrooms,'minishroom')},
 bld:[{s:'hall',x:22,y:6,w:3,dep:3,lit:1,n:'The King\'s Hall',door:{to:'hall',at:'start'}},
  {s:'long',x:10,y:12,w:2,dep:2,lit:1,n:'The Sleeping Turn (inn)',door:{to:'inn',at:'start'}},
  {s:S.smelter,x:35,y:11,w:2,dep:2,n:'Pip\'s Workshop',door:{say:'Pip\'s workshop. It smells of burnt sugar and lightning. Pip is usually out front, swearing at something.'}},
  {s:'cottage',x:31,y:18,w:2,dep:2,n:'Bramble\'s Kitchen',door:{say:'A sign on the door: COOK IS OUTSIDE. STEW IS NOT READY. DO NOT ASK ABOUT THE STEW.'}},
  {s:'thatch',x:7,y:20,w:2,dep:2,n:'The Mudfoot House',door:{say:'Locked. Through the window you see a family of goblins at dinner, every one of them grey and Still, forks halfway to their mouths.'}},
  {s:'cottage',x:15,y:24,w:2,dep:2,n:'Pebble\'s House',door:{say:'"MUM SAYS NO HEROES INDOORS," says a note pinned at goblin height.'}},
  {s:'tentg',x:38,y:24,w:2,dep:2,n:'Fennel\'s Tent',door:{say:'Fennel\'s tent. Crates of things from far away, all labelled FRAGILE in five languages.'}}],
 spawns:{start:[22,16],south:[22,29],west:[2,13],east:[43,13],hall:[22,7],inn:[10,13]},
 decor:[],wisps:5,
 firstVisit(){later(1.2,()=>tockSay('Tumbledown! Goblins built it. Goblins are very good at building things that lean. Look at the plaza: everyone is standing so still... no. Some of them ARE still. Grey. Oh no.'))},
 onLoad(){if(flags.feast_done&&!flags.portal_seen){}}},

// ---------------- The Petal Road: where the story starts ----------------
road:{id:'road',name:'The Petal Road',sub:'South of Tumbledown',bio:'blossom',tier:1,key:1,rows:ROWS.road,
 legend:{N:exitTo('town','south'),Q:exitTo('keep','west'),M:pr(MILLB,'mill',{big:1}),H:{hole:{to:'cellar'}},C:pr(CART,'cart'),s:{item:{k:'mat',m:'scrap'}},
  '1':mon('bandit',{unique:1,pack:'amb'}),'2':mon('bandit',{unique:1,pack:'amb'}),'3':mon('snag',{unique:1,pack:'toll'}),'4':mon('bandit',{unique:1,pack:'toll'}),'5':mon('slinger',{unique:1,pack:'toll'}),
  '6':mon('bandit',{elite:1,unique:1}),'7':mon('wolf',{pack:'rw'}),'8':mon('wolf',{pack:'rw'}),'9':mon('wolf',{pack:'rw'}),
  c:{chest:{small:1}},p:{item:{k:'mat',m:'petal'}},o:{},r:fl(REEDS,'reeds'),g:pr(SIGN,'sign'),v:pr(paleBush,'bush'),
  Z:pr(BARRI,'barricade'),X:pr(GATE[0],'tollgate')},
 spawns:{start:[12,30],north:[22,2],east:[47,12]},wisps:4,
 sync(){const g=props.find(p=>p.kind==='tollgate');if(g&&flags.snag_down){g.img=GATE[1];map[g.ty][g.tx]=0}},
 onLoad(){this.sync()},
 firstVisit(){prologue()},
 onBattleEnd(){if(flags.prologue===1&&!mons.some(m=>m.pack==='amb')){flags.prologue=2;later(1.2,afterAmbush)}}},

// ---------------- Petalfall Grove ----------------
grove:{id:'grove',name:'Petalfall Grove',sub:'West of Tumbledown',bio:'blossom',tier:2,key:2,rows:ROWS.grove,
 legend:{E:exitTo('town','west'),Y:pr(shrine,'shrine',{anim:1,lamp:'p',lh:18,r:4,big:1}),l:LAMP(blueLamp,{lamp:'p'}),y:fl(LILY,'lily'),r:fl(REEDS,'reeds'),O:fl(FRING,'ring'),
  P:fl(PLATE,'plate'),D:pr(runeDoor,'sealdoor'),H:{hole:{to:'dial'}},U:pr(PEDESTAL[0],'bell'),j:pr(standStone,'stone'),u:{},s:{item:{k:'gold',v:14}},
  '1':mon('wolf',{pack:'gw'}),'2':mon('wolf',{pack:'gw'}),'3':mon('wolf',{pack:'gw'}),'4':mon('wolf',{elite:1,unique:1}),'5':mon('rat'),'6':mon('bat'),
  p:{item:{k:'mat',m:'petal'}},v:pr(paleBush,'bush')},
 spawns:{start:[43,16],east:[43,16]},wisps:6,
 sync(){const d=props.find(p=>p.kind==='sealdoor');if(d&&flags.stones_done){props=props.filter(p=>p!==d);map[d.ty][d.tx]=0}
  for(const p of fprops)if(p.kind==='plate')p.img=npcs.some(n=>n.def.puzzle&&n.x===p.tx&&n.y===p.ty)?PLATE_ON:PLATE},
 onLoad(){this.sync()},
 onWait(){stonesStep()},
 firstVisit(){later(1,()=>tockSay('Petalfall Grove. The petals here never finish falling. Sister Ashlow keeps a shrine somewhere to the north-west. Mind the wolves: they hunt in packs, and packs wake together.'))}},

// ---------------- The Capwood ----------------
capwood:{id:'capwood',name:'The Capwood',sub:'East of Tumbledown',bio:'shroom',tier:3,key:3,dim:.42,rows:ROWS.capwood,
 legend:{W:exitTo('town','east'),S:exitTo('keep','north'),R:pr(THORN[0],'roots'),Y:fl(FRING,'ring'),l:LAMP(blueLamp,{lamp:'p',r:4}),H:{hole:{to:'rot'}},
  Z:pr(ROTCAP,'rotcap'),m:fl(miniShrooms,'minishroom'),q:pr(ROSECAP_BIG,'shroomP'),y:fl(LILY,'lily'),
  '1':mon('slime'),'2':mon('spore'),'3':mon('bat',{pack:'cb'}),'4':mon('spore',{elite:1,unique:1})},
 spawns:{start:[2,16],east:[2,16],south:[23,30]},wisps:7,
 sync(){if(flags.rot_done){props=props.filter(p=>{if(p.kind==='roots'){map[p.ty][p.tx]=0;return false}return true})}},
 onLoad(){this.sync()},
 firstVisit(){later(1,()=>tockSay('The Capwood. Mushrooms grow so big here they make their own night. See the grey patch to the south-east? That\'s the rot. It is the Stillness, eating the forest.'))}},

// ---------------- Knuckle's Keep ----------------
keep:{id:'keep',name:'Knuckle\'s Keep',sub:'Stronghold of the Mudgrin bandits',bio:'fort',tier:4,key:4,rows:ROWS.keep,
 legend:{W:exitTo('road','east'),N:exitTo('capwood','south'),K:mon('baron',{unique:1}),t:pr(brazier,'torch',{anim:1,lamp:'f',lh:16,r:3}),n:mon('knight'),
  C:{chest:{}},c:{chest:{loot:'armory'}},J:{},'1':mon('bandit'),'2':mon('slinger'),G:pr(GATE[0],'tollinggate')},
 spawns:{start:[2,32],west:[2,32],north:[22,33]},wisps:2,
 sync(){const open=gateOpen();for(const p of props)if(p.kind==='tollinggate'){p.img=GATE[open?1:0];map[p.ty][p.tx]=open?0:5}},
 onLoad(){this.sync();flags.keep_seen=1},
 onTick(){tollingTick();baronTick()},
 firstVisit(){later(1,()=>tockSay('Knuckle\'s Keep. Listen... a bell. That inner gate opens on the toll and slams shut again. Count the bells. Two turns open, two turns shut.'))}},

// ---------------- inside ----------------
hall:{id:'hall',name:'The King\'s Hall',sub:'',bio:'inside',indoor:1,tier:1,key:5,rows:ROWS.hall,wisps:0,
 legend:{b:pr(S.banner,'banner',{anim:1}),T:pr(THRONE,'throne'),h:pr(HEARTH,'hearth',{anim:1,lamp:'f',lh:8,r:4}),t:pr(TABLE,'table'),l:LAMP(S.lantern),d:exitTo('town','hall')},
 spawns:{start:[7,9]}},
inn:{id:'inn',name:'The Sleeping Turn',sub:'Rooms, stew, and somewhere to wait',bio:'inside',indoor:1,tier:1,key:5,rows:ROWS.inn,wisps:0,
 legend:{e:pr(BED,'bed'),s:pr(SHELF,'shelf'),h:pr(HEARTH,'hearth',{anim:1,lamp:'f',lh:8,r:4}),t:pr(TABLE,'table'),l:LAMP(S.lantern),c:{},d:exitTo('town','inn')},
 spawns:{start:[9,9]}}};

// ================= clockholes: caves that are different every time you go down =================
const HOLES={
 cellar:{id:'cellar',name:'The Mill Cellar',bio:'cave',tier:1,floors:2,pool:['rat','rat','slime','bat','rat'],reward:'cellar',
  desc:'A crack in the hour has opened under the mill. Rats pour out of it at night, and the miller has stopped sleeping.'},
 dial:{id:'dial',name:'The Sunken Dial',bio:'temple',tier:2,floors:2,pool:['skel','bat','archer','rat','skel'],boss:'knight',reward:'dial',lamp:candlePillar,
  desc:'Under the garden, the old Sun-Clock\'s twin lies drowned in the dark. Something down there still keeps time.',lock:()=>flags.stones_done?null:'A rune door seals the way down.'},
 rot:{id:'rot',name:'The Rot Below',bio:'shroom',tier:3,floors:2,pool:['slime','spore','mslime','bat','spore'],boss:'rotmother',reward:'rot',ter:'o',
  desc:'The rot breathes out of this hole. Grey spores. Grey roots. At the bottom, something big is turning everything it touches to stone.'}};
const LOOT={
 cellar:(X,Y)=>{gainMat('scrap',3,X,Y);dropGold(P.x,P.y,30);flags.cellar_done=1;bigText('THE CELLAR IS QUIET','#ffd23a','3 Scrap and the miller\'s gratitude await');later(1.5,()=>tockSay('That\'s the nest. The rats will thin out now. Old Dunnet at the mill will want to hear!'))},
 dial:(X,Y)=>{flags.wakepetal=1;inv.gear.push('petalcharm');bigText('THE WAKE-PETAL','#f8cad6','A petal that still remembers the morning');SFX.level();later(1.5,()=>tockSay('That\'s it! A Wake-Petal. Ashlow said it wakes one Stilled soul. Back to Tumbledown: King Grubnose has been waiting a long time.'))},
 rot:(X,Y)=>{inv.gear.push('barkskin');gainMat('capcap',3,X,Y);bigText('BARKSKIN CLOAK','#9aff9a','A gift of the healed Capwood');flags.rot_done=1},
 armory:(X,Y)=>{inv.gear.push('emberfang','mail');bigText('THE BANDIT ARMORY','#ffd23a','Emberfang and Ring Mail');log('Found Emberfang and Ring Mail. Equip them from the party screen (I).','#9cf')}};

// ================= what all the new things are =================
Object.assign(FL,{
 well:{n:'The Old Well',d:()=>flags.portal?'The water has gone. The well opens onto mist, and the mist opens onto somewhere else. The Mistlands are waiting (Chapter Two).':'The town well. Its pump is jammed with rust, and with something Pip calls "a clock-fault." The water at the bottom does not ripple.',acts:[
  {n:'Look down',r:'safe',renew:1,f:o=>flags.portal?'Cold mist pours up. Far below, pine trees, and snow falling upward.':'Your face looks back at you. It blinks a moment after you do.'}]},
 board:{n:'Notice Board',d:'Bounties, lost goats, and a rota for who stands guard. The rota stops at the day of the Hour.',acts:[
  {n:'Read the notices',r:'safe',renew:1,f:o=>{later(.05,()=>openDlg({id:'board',name:'Notice Board',talk:()=>({start:'b',b:boardNode()})},null));return''}}]},
 clocktower:{n:'The Clock Tower',d:'Its hands stopped at the Hour, when the curse first fell. Every goblin in Tumbledown sets their day by a clock that does not move.',acts:[]},
 cauldron:{n:'Bramble\'s Cauldron',d:'Something bubbles. It might be stew. It might be a mistake.',acts:[
  {n:'Have a taste',r:'risky',f:o=>outcome([[.6,()=>{heal(8);return'Surprisingly good.'}],[.4,()=>{P.poison=2;return'Bramble yells "NOT YET!"'}]])}]},
 bench:{n:'Pip\'s Workbench',d:'Tools, gears, and a jar labelled DO NOT LICK.',acts:[
  {n:'Craft',r:'safe',renew:1,cond:()=>flags.pip_done,no:'Pip guards the bench. "Ask first. Help first. Then craft."',f:o=>{later(.05,()=>openDlg({id:'bench',name:'Workbench',talk:()=>({start:'craft',craft:craftNode(null)})},null));return''}}]},
 farm:{n:'Turnip Field',d:'The turnips have been almost ripe for a hundred years.',acts:[]},
 hay:{n:'Haystack',d:'Warm, dry, and full of mice who do not care about curses.',acts:[
  {n:'Rummage',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(2,6))],[.5,()=>{rise('rat',o);return'Not mice. Rats.'}]])}]},
 sign:{n:'Signpost',d:()=>cur.id==='town'?'TUMBLEDOWN. Population: everyone who stayed.':'NORTH: Tumbledown. EAST: Toll (by order of K. Mudgrin). SOUTH: nowhere you want to go.',acts:[]},
 mill:{n:'Dunnet\'s Windmill',d:'The sails turn on their own. Wind is Unbound: it never learned to wait.',acts:[]},
 cart:{n:'Broken Cart',d:'A trader\'s cart, wheel smashed. The bandits took the horse and left the shopping list.',acts:[
  {n:'Salvage it',r:'safe',f:o=>{gainMat('scrap',2,TX(o.tx),TY(o.ty)-20);return'Nails, a hinge, half a gear.'}}]},
 barricade:{n:'Bandit Barricade',d:'Sharpened logs and a painted sign: TOLL. 50 GOLD. OR ELSE.',acts:[]},
 tollgate:{n:'The Toll Gate',d:()=>flags.snag_down?'Open. Snag\'s toll-box lies smashed in the road.':'Barred from the far side. Lieutenant Snag takes the toll here, and nobody has ever had enough.',acts:[]},
 shrine:{n:'The Petal Shrine',d:'A shrine to the Morning, the last true hour before the curse. The petals that fall here are always fresh.',acts:[
  {n:'Pray',r:'safe',f:o=>{for(const h of alive())withP(h,()=>heal(Math.ceil(P.max*.4)));return'Warmth like sunrise. The whole party is healed.'}}]},
 plate:{n:'Waking Plate',d:'A stone plate set in the moss. Something heavy is meant to sit here.',acts:[]},
 bell:{n:'The Waking Bell',d:'Ringing it sends the Sleeping Stones back to where they dream.',acts:[
  {n:'Ring the bell',r:'safe',renew:1,f:o=>{resetStones();return'Bonnng. The Sleeping Stones shuffle home.'}}]},
 ring:{n:'Fairy Ring',d:'Mushrooms in a perfect circle. Wisps dance here when nobody is looking.',acts:[
  {n:'Step inside and rest',r:'safe',f:o=>{for(const h of alive())withP(h,()=>heal(10));return'The ring hums. Everyone feels better.'}}]},
 rotcap:{n:'Stilled Mushroom',d:'A rosecap turned to grey stone, mid-sway. The rot did this.',acts:[]},
 throne:{n:'Throne',d:'Carved from one enormous turnip-root and polished by generations of goblin bottoms.',acts:[]},
 table:{n:'Table',d:'Scratched with games of noughts and crosses. Nobody ever wins.',acts:[]},
 hearth:{n:'Hearth',d:'The fire moves in real time. Folk sit close to it just to watch something move.',acts:[
  {n:'Warm your hands',r:'safe',f:o=>{heal(5);return'Lovely.'}}]},
 bed:bedFL,
 banner:{n:'Banner of Tumbledown',d:'A turnip, rampant, on a field of mud.',acts:[]},
 shelf:{n:'Shelf',d:'Jars of pickled things. One of them winks.',acts:[]},
 roots:{n:'Grey Roots',d:()=>flags.rot_done?'':'Thick grey roots knot across the path south. They feel like cold stone. Mother Rosecap could ask them to move, if the rot let her.',acts:[]},
 sealdoor:{n:'Rune Door',d:'Three empty sockets, shaped like sleeping faces. Wake the stones, and the door will wake too.',acts:[]},
 tollinggate:{n:'The Tolling Gate',d:()=>{const k=Math.floor(clock/100)%4;return gateOpen()?'OPEN: '+(2-k)+' more turn'+(2-k>1?'s':'')+' before it slams.':'SHUT: opens in '+(4-k)+' turn'+(4-k>1?'s':'')+'. Anything standing in it when it slams gets crushed.'},acts:[]},
 reeds:{n:'Reeds',d:'They rustle in the wind. Wind is Unbound.',acts:[]},
 lily:{n:'Lily Pad',d:'A frog sits on it, perfectly Still. Then it blinks. Just a frog.',acts:[]},
 crate:{n:'Crate',d:'Stamped TUMBLEDOWN. FRAGILE. THIS WAY UP. It is upside down.',acts:[
  {n:'Pry it open',r:'risky',f:o=>outcome([[.5,()=>{gainMat('scrap',1,TX(o.tx),TY(o.ty)-20);return'Scrap!'}],[.3,()=>goldO(o,rr(3,8)*floor)],[.2,()=>'Empty.']])}]}});
FL.stall={n:'Market Stall',d:'Fennel\'s stall. Fennel sells to anyone, cursed or not.',acts:[]};

// ================= the Toll and the Tolling Gate =================
function gateOpen(){return Math.floor(clock/100)%4<2}
function tollingTick(){const open=gateOpen();for(const p of props){if(p.kind!=='tollinggate')continue;const was=map[p.ty][p.tx]===0;
  if(open&&!was){map[p.ty][p.tx]=0;p.img=GATE[1];if(vis[p.ty][p.tx]){SFX.tick();tone(330,.5,'triangle',.08);ftext(TX(p.tx),TY(p.ty)-26,'TOLL! open','#ffd23a',.7,.8)}}
  if(!open&&was){const e=entAt(p.tx,p.ty);if(e){const X=TX(p.tx),Y=TY(p.ty);if(e.hero)withP(e,()=>hurtP(6,null,{raw:1,src:'the Tolling Gate'}));else if(!e.npc)hurtMon(e,8,false,0);burst(X,Y,'#aaa',16,110);shake(5);SFX.slam();
      for(const d of [1,-1]){const y=p.ty+d;if(!solid(p.tx,y)&&!entAt(p.tx,y)){e.x=p.tx;e.y=y;break}}}
    if(!entAt(p.tx,p.ty)){map[p.ty][p.tx]=5;p.img=GATE[0];if(vis[p.ty][p.tx]){SFX.slam();ftext(TX(p.tx),TY(p.ty)-26,'SLAM','#ff8a7a',.7,.8)}}}}}

// ================= the Sleeping Stones: they move only while you wait =================
const STONES=[{id:'st1',x:19,y:25},{id:'st2',x:27,y:25},{id:'st3',x:23,y:21}];
const PLATES=[[16,22],[30,22],[23,29]];
function stonesStep(){if(flags.stones_done)return;const L=P;let moved=0;
  for(const n of npcs){if(!n.def.puzzle||flags[n.id])continue;const dx=L.x-n.x,dy=L.y-n.y;if(!dx&&!dy)continue;
    const h=dx?[n.x+Math.sign(dx),n.y]:null,v=dy?[n.x,n.y+Math.sign(dy)]:null,opts=Math.abs(dx)>=Math.abs(dy)?[h,v]:[v,h];
    for(const o of opts){if(!o||solid(o[0],o[1]))continue;const e=entAt(o[0],o[1]);if(e&&!(e.hero&&e!==P))continue;if(e){e.x=n.x;e.y=n.y}n.x=o[0];n.y=o[1];n.step^=1;moved++;
      if(PLATES.some(p=>p[0]===o[0]&&p[1]===o[1])){flags[n.id]=[o[0],o[1]];SFX.slam();shake(4);burst(TX(o[0]),TY(o[1]),'#c8e0a0',24,100);ftext(TX(o[0]),TY(o[1])-26,'CLUNK','#c8e0a0',.9,1)}break}}
  if(moved)tone(90,.15,'triangle',.07);cur.sync();
  if(STONES.every(s=>flags[s.id])){flags.stones_done=1;later(.5,()=>{SFX.level();shake(8);flash('#c8e0a0',.3);bigText('THE STONES ARE AWAKE','#c8e0a0','The rune door grinds open');cur.sync();questTick();later(1.4,()=>tockSay('You did it! You waited, and the world came to YOU. The way down to the Sunken Dial is open.'))})}}
function resetStones(){for(const n of npcs)if(n.def.puzzle&&!flags[n.id]){const s=STONES.find(q=>q.id===n.id);n.x=n.rx=s.x;n.y=n.ry=s.y}cur.sync();SFX.info()}
