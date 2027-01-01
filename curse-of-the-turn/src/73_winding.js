// ================= Windings: roguelike runs inside the world (SYSTEMS.md sections 6 to 8) =================
// A Winding is a place where the stopped Hour is wound tight. A run is three floors and a Keeper.
//  - Layouts are pre-made and pre-checked by tools/windings.py (72a_wrows.js); the game never builds a map while you play.
//  - The same layout never comes up within three runs.
//  - Boons: draft one of three after the first fight, then one more each floor you go down. They last until you leave.
//  - The first run is gentle; later runs are tougher (windHeat), and a little more with each clear.
//  - Between floors there is a landing: heal a little, then go deeper or walk out.
//  - Falling costs time, not progress: you wake at the entrance, unhurt, with your experience and gold.
//  - Clearing it offers three Echoes: weaker, permanent versions of the boons you ended with. Keep one.
// First Winding: the rat cellar under Old Dunnet's mill. Its Keeper is the Rat King.


// ---------- the cellar vermin ----------
Object.assign(MD,{
 spitrat:{n:'Spitting Rat',hp:6,atk:3,def:0,xp:3,spd:110,tele:'shot',col:'#8aa860',d:'Hangs back and spits down a line. The spit hits the first thing in its way.'},
 spider:{n:'Cellar Spider',hp:8,atk:3,def:0,xp:4,spd:130,col:'#6a5a7a',weak:['fire'],d:'Fast. Its bite poisons.',
  ai(m,adj){if(!adj)return false;monHit(m);if(!P.down)P.poison=Math.max(P.poison,2);return true}},
 roach:{n:'Iron Roach',hp:14,atk:3,def:2,xp:5,spd:80,col:'#7a5a3a',res:['slash'],weak:['blunt'],d:'A walking shell. Slow, and hard to cut.'},
 ratpiper:{n:'Rat Piper',hp:10,atk:2,def:0,xp:7,spd:90,col:'#b89a5a',d:'Plays the swarm in. Every few turns it pipes two more rats out of the walls. Kill it first.',
  ai(m,adj){if(--m.summonT<=0){m.summonT=5;if(mons.filter(o=>o.temp&&!o.dead).length<5){summon(m,['rat']);return true}}
   if(adj)return false;return cheb(m.x,m.y,P.x,P.y)<=4}},
 nest:{n:'Rat Nest',hp:8,atk:0,def:0,xp:0,spd:0,obj:1,col:'#a08050',d:'While a fight goes on, a rat crawls out every few turns, up to three. Smash it first.'},
 ratking:{n:'The Rat King',lv:5,hp:84,atk:6,def:1,xp:50,spd:95,boss:1,col:'#c8a040',tele:'pound',d:'Keeper of the mill cellar. Every nest still standing hardens his hide. Too big to push.',
  ai(m,adj){if(--m.summonT<=0){m.summonT=m.hp<m.max/2?4:6;if(mons.filter(o=>o.temp&&!o.dead).length<6){summon(m,['rat','rat','spitrat']);return true}}
   if(!adj&&cheb(m.x,m.y,P.x,P.y)<=2&&chance(.5)){setTele(m,'bigburst');return true}return false}}});
for(const k of['spitrat','spider','roach','ratpiper','ratking'])MS[k]=MS.rat;
Object.assign(FL,{
 sacks:{n:'Grain Sacks',d:'Dunnet\'s flour, gnawed open. The rats have been eating well.',acts:[]},
 millstone:{n:'Old Millstone',d:'Cracked through the middle. It stopped turning the day the Hour did.',acts:[]},
 gears:{n:'Rusted Gears',d:'The mill\'s workings, fallen through the floor above.',acts:[]},
 wbones:{n:'Bone Pile',d:'Small bones, picked clean and stacked neatly. Something here keeps count.',acts:[]},
 wthrone:{n:'The Junk Throne',d:'Chairs, cartwheels, a clock face and a goblin\'s lost hat, all bound together with rat tails.',acts:[]}});

// ---------- the Windings ----------
const WINDINGS={
 cellar:{id:'cellar',name:'The Mill Cellar',bio:'cave',floors:3 ,keeper:'ratking',keeperName:'The Rat King\'s Court',
  rule:'Nests breed. While a fight goes on, every nest in the room lets out a rat every few turns, up to three. Smash the nests.',
  desc:'A crack in the hour has opened under the mill, and the cellar below it is pulled into a knot. It is never the same twice.',
  // what a fight may spend its points on, and from which floor
  mobs:[['rat',1,1,5],['spitrat',2,1,3],['spider',2,1,3],['roach',2,2,3],['ratpiper',3,3,2]]}};
const wFl=w=>(WND&&WND.floors)||w.floors;
// how hard a run is: the first (teaching) run is gentle; after that, tougher, and a little more with every clear
function windHeat(){if(BTL.on)return{pts:1.2,hp:1.4,atk:1,lv:1};if(!WND||WND.easy)return{pts:.85,hp:1,atk:0,lv:0};const c=Math.min(5,(flags['wind_'+WND.id]||{}).clears||0);
  return{pts:1.15+.05*c,hp:1.3+.1*c,atk:1+Math.floor(c/2),lv:1+Math.floor(c/2)}}
function windToughen(){const k=windHeat();for(const m of mons){if(m.obj||m.ally||m._wh)continue;m._wh=1;m.hp=m.max=Math.round(m.max*(m.boss&&WND.easy?.85:k.hp));m.atk+=k.atk;m.lv=(m.lv||1)+k.lv}}
let WND=null;   // the run in progress: {id,layout,fl,boons:[ids],fights,cleared}

// ---------- boons: they change how the run plays, and end when you leave. Each has a fainter, permanent Echo ----------
// mod: what every hero in the party gains. tags tie boons to the rest of the game's vocabulary.
const BOONS=[
 {id:'ratcatcher',n:'Rat-Catcher',i:'🍷',r:0,tags:['sustain'],d:'Every kill heals 2 HP',mod:{lust:2},ed:'Every kill heals 1 HP',echo:{lust:1}},
 {id:'whetstone',n:'Miller\'s Whetstone',i:'🗡',r:0,tags:['melee'],d:'+2 attack',mod:{atk:2},ed:'+1 attack',echo:{atk:1}},
 {id:'hide',n:'Cellar Hide',i:'🛡',r:0,tags:['guard'],d:'+1 defense and +6 max HP',mod:{def:1,max:6},ed:'+4 max HP',echo:{max:4}},
 {id:'whisker',n:'Lucky Whisker',i:'💨',r:0,tags:['dodge'],d:'+10% chance to dodge',mod:{dodge:.1},ed:'+5% chance to dodge',echo:{dodge:.05}},
 {id:'keen',n:'Keen Whiskers',i:'🎯',r:0,tags:['crit'],d:'+12% crit chance',mod:{crit:.12},ed:'+5% crit chance',echo:{crit:.05}},
 {id:'quickwind',n:'Quick Wind',i:'🥾',r:1,tags:['speed'],d:'Moving costs 15 less time',mod:{move:-15},ed:'Moving costs 8 less time',echo:{move:-8}},
 {id:'woundtight',n:'Tied Tight',i:'✋',r:1,tags:['time'],d:'Abilities cost 20% less time',mod:{abTime:-.2},ed:'Abilities cost 10% less time',echo:{abTime:-.1}},
 {id:'mainspring',n:'Mainspring',i:'🧿',r:1,tags:['time'],d:'Cooldowns tick 30% faster',mod:{cdRate:.3},ed:'Cooldowns tick 15% faster',echo:{cdRate:.15}},
 {id:'swarmbreaker',n:'Swarm Breaker',i:'🌀',r:1,tags:['area'],d:'Bump attacks splash 35% damage to every enemy around you',mod:{cleave:.35},ed:'Bump attacks splash 20% damage around you',echo:{cleave:.2}},
 {id:'millarms',n:'Millstone Arms',i:'🦴',r:1,tags:['push'],d:'Pushes fly 1 tile further; slams and crashes deal +3',mod:{force:1,slam:3},ed:'Slams and crashes deal +2',echo:{slam:2}},
 {id:'bristle',n:'Bristle',i:'🌵',r:1,tags:['guard'],d:'Enemies that hit you take 2 damage',mod:{thorns:2},ed:'Enemies that hit you take 1 damage',echo:{thorns:1}},
 {id:'bloodprice',n:'Blood Price',i:'🩸',r:1,tags:['sustain'],d:'Heal 1 HP on every hit',mod:{vamp:1},ed:'+3 max HP',echo:{max:3}},
 {id:'twinbite',n:'Twin Bite',i:'⚔',r:2,tags:['melee'],d:'25% chance to strike twice',mod:{double:.25},ed:'10% chance to strike twice',echo:{double:.1}},
 {id:'gearstorm',n:'Storm in the Gears',i:'⚡',r:2,tags:['area'],d:'15% chance on hit: lightning jumps to 2 enemies',mod:{zap:.15},ed:'8% chance on hit: lightning jumps',echo:{zap:.08}},
 {id:'plagueblood',n:'Plague Blood',i:'💥',r:2,tags:['area'],d:'Kills explode for a third of the victim\'s max HP',mod:{bomb:1},ed:'Crits deal +40% damage',echo:{critMult:.4},max:1},
 {id:'secondwind',n:'Second Wind',i:'🔁',r:2,tags:['time'],d:'20% chance an ability skips its cooldown',mod:{echo:.2},ed:'10% chance an ability skips its cooldown',echo:{echo:.1}},
 {id:'opening',n:'Opening Move',i:'⌛',r:2,tags:['time'],d:'Each hero\'s first ability in every fight costs no time',mod:{wFirst:1},ed:'Cooldowns tick 10% faster',echo:{cdRate:.1},max:1},
 {id:'borrowed',n:'Borrowed Turn',i:'👑',r:2,tags:['time'],d:'The first kill of every fight refills one Turn-Stone charge',mod:{wStone:1},ed:'+25% gold',echo:{goldMult:.25},max:1}];
const boonOf=id=>BOONS.find(b=>b.id===id);
function windMod(h,mod,s){for(const k in mod){if(k==='max'){h.max+=mod[k]*s;h.hp=Math.max(1,Math.min(h.max,h.hp))}else h[k]=+((h[k]||0)+mod[k]*s).toFixed(3)}}
const windHeroes=()=>party.concat((inv&&inv.bench)||[]);
// ---------- the Winding's own level: starts at 1 every run, grows from kills in here, and is gone when you leave ----------
function windXP(x){if(!WND||!x)return;if(BTL.on){btLevel(x);return}WND.wxp+=x;while(WND.wxp>=WND.wnext){WND.wxp-=WND.wnext;WND.wl++;WND.wnext=Math.round(WND.wnext*1.45+3);
    const atk=WND.wl%2===1?1:0;WND.wg.max+=3;WND.wg.atk+=atk;for(const h of windHeroes()){h.max+=3;h.hp=Math.min(h.max,h.hp+3);h.atk+=atk}
    const lv=WND.wl,h=leader();later(.25,()=>{bigText('KNOT LEVEL '+lv,'#c8a8ff','+3 max HP'+(atk?', +1 attack':'')+' · gone when you leave');SFX.level();flash('#b088ff',.2);
      for(let i=0;i<3;i++)later(i*.12,()=>ring(wx(h),wy(h),'#c8a8ff',30+i*14,2));burst(wx(h),wy(h),'#c8a8ff',44,200,80,2.2,.9)})}hud()}
function windStrip(){if(!WND)return;if(WND.wg){for(const h of windHeroes()){h.max-=WND.wg.max;h.hp=Math.max(1,Math.min(h.max,h.hp));h.atk-=WND.wg.atk}WND.wg={max:0,atk:0}}for(const id of WND.boons){const b=boonOf(id);for(const h of windHeroes())windMod(h,b.mod,-1)}WND.boons=[]}
// rule-changing boons hook in here
function windAbCost(t){if(WND&&combat&&P.wFirst>0&&!P._wUsed&&t>0){P._wUsed=1;ftext(wx(P),wy(P)-34,'OPENING MOVE','#ffd23a',.9,1);return 0}return t}
function windKill(){if(WND&&P.wStone>0&&!WND.stoneUsed&&inv.stones<inv.stoneMax){WND.stoneUsed=1;inv.stones++;ftext(wx(P),wy(P)-38,'BORROWED TURN','#9cf',.9,1.1)}}

// ---------- entering ----------
function windPrompt(it){const w=WINDINGS[it.to];if(it.fl&&it.fl>1){windLanding(w,it.fl);return}
  const st=flags['wind_'+w.id]||{runs:0,clears:0};if(!st.runs){tutCrack(w,it);return}
  ask(w.name,(st.clears?'Three floors, then its Keeper. ':'Two floors, then its Keeper. ')+'It has rearranged itself. The rule down there: '+w.rule+(st.runs?' (Runs: '+st.runs+', cleared: '+st.clears+'.)':''),
   [['Go in',()=>windStart(w,it)],['Not yet',null]])}
function windStart(w,it){holeRet={map:cur.id,x:it.x,y:it.y+1};
  const st=flags['wind_'+w.id]=flags['wind_'+w.id]||{runs:0,clears:0,hist:[]},n=WROWS[w.id].normal.length;
  // never a layout from the last two runs
  const ok=[];for(let i=0;i<n;i++)if(!st.hist.slice(-2).includes(i))ok.push(i);const layout=ok[Math.floor(Math.random()*ok.length)];st.hist.push(layout);st.hist=st.hist.slice(-2);st.runs++;
  WND={id:w.id,layout,fl:1,boons:[],fights:0,cleared:0,wl:1,wxp:0,wnext:8,wg:{max:0,atk:0}};if(!st.clears){WND.floors=2;WND.easy=1}
  thCross(()=>goMap(windFloor(w,1),'start','ladder',.2),{t:w.name})}
function windLanding(w,fl){if(BTL.on){btLanding(w,fl);return}const last=fl>wFl(w);
  tutWind('land');ask('The Landing',(last?'A dry ledge above the deepest room. Below, something large is breathing. ':'A dry ledge between floors. ')+'No rest here: your wounds come down with you. Go on, or walk out with what you have?',
   [[last?'Go down to the Rat King':'Go deeper (floor '+fl+' of '+wFl(w)+')',()=>{for(const h of party)if(h.down){h.down=false;h.hp=1}WND.fl=fl;thCross(()=>{goMap(last?windKeeper(w):windFloor(w,fl),'start','stairs',.15);later(1.4,()=>windDraft(1))},last?{t:w.keeperName,col:'#ffb8a8'}:{t:'Floor '+fl})}],
    ['Walk out',()=>windEnd('left')]])}

// ---------- building a floor from its pre-made layout ----------
function windFloor(w,fl){if(BTL.on&&w.id==='cellar')return btFloorMap(w,fl);const id=w.id+'#'+fl,L=WROWS[w.id].normal[WND.layout][fl-1],tiles=L.rows.map(r=>r.split(''));mstates[id]=null;
  const legend={'<':{exit:{to:'@back',label:'Climb back out'}},'>':{hole:{to:w.id,fl:fl+1,look:'stairs',label:fl>=wFl(w)?'Down to the Keeper':'Go deeper'}},
   k:pr(WP.sacks,'sacks'),M:pr(WP.millstone,'millstone',{big:1}),g:pr(WP.gears,'gears'),b:fl_(WP.bones,'wbones'),l:{prop:{img:candlePillar,kind:'candle',lamp:'w',lh:28,solid:1,r:4}}};
  let gi=0;const put=(x,y,def)=>{const ch=String.fromCharCode(0x2500+gi++);legend[ch]=def;tiles[y][x]=ch};
  tiles[L.start[1]][L.start[0]]='<';tiles[L.stairs[1]][L.stairs[0]]='>';
  const size=1+.35*(alive().length-1),pool=w.mobs.filter(m=>m[2]<=fl);
  L.rooms.forEach((r,ri)=>{const pack='r'+ri,slots=r.slots.slice().sort(()=>Math.random()-.5);
    let pts=Math.round(({fight:3+2*fl,trap:2+fl,stairs:4+2*fl,loop:1+fl,start:0}[r.kind])*size*windHeat().pts);
    if(r.elite){put(r.elite[0],r.elite[1],{mon:fl>=2?'roach':'spider',elite:1,pack})}
    if(r.chest)put(r.chest[0],r.chest[1],{chest:{small:1}});
    for(const s of slots){const can=pool.filter(m=>m[1]<=pts);if(!can.length)break;const m=wpick(can.map(m=>[m,m[3]]))[0];pts-=m[1];put(s[0],s[1],{mon:m[0],pack})}
    if(r.kind!=='start')for(const nst of r.nests)put(nst[0],nst[1],{mon:'nest',pack})});
  MAPS[id]={id,name:w.name+' · '+fl+'/'+wFl(w),sub:fl===1?'A Knot. '+w.rule:'',bio:w.bio,tier:fl,dark:1,key:38,rows:tiles.map(r=>r.join('')),legend,spawns:{start:L.start.slice()},wisps:1,hole:HOLES[w.id]||w,wind:w,fl,decor:[],
   onLoad(){for(const m of mons)if(!m.obj)m.aggro=5;windToughen();windHud();tutWind('enter')},onBattleEnd:windBattleEnd,onTick:windTick};
  return id}
const fl_=(img,kind)=>({prop:{img,kind,flat:1}});
function windKeeper(w){const id=w.id+'#K',rows=WROWS[w.id].keeper;mstates[id]=null;let sx=1,sy=1;rows.forEach((r,y)=>{const x=r.indexOf('<');if(x>=0){sx=x;sy=y}});
  MAPS[id]={id,name:w.keeperName,sub:'The Keeper of this Knot',bio:w.bio,tier:wFl(w),dark:1,key:38,rows,spawns:{start:[sx,sy]},wisps:0,hole:HOLES[w.id]||w,wind:w,fl:wFl(w)+1,decor:[],
   legend:{'<':{exit:{to:'@back',label:'Climb back out'}},K:{mon:w.keeper,unique:1,pack:'court'},N:{mon:'nest',pack:'court'},T:pr(WP.throne,'wthrone',{big:1}),b:fl_(WP.bones,'wbones'),
    l:{prop:{img:candlePillar,kind:'candle',lamp:'w',lh:28,solid:1,r:5}}},
   onLoad(){for(const m of mons){if(!m.obj)m.aggro=6}windToughen();windHud()},onBattleEnd:windBattleEnd,onTick:windTick};
  return id}

// ---------- the standing rule: nests breed while a fight goes on. The Keeper's hide hardens with every nest standing ----------
function windTick(){if(!WND)return;const nests=mons.filter(m=>m.k==='nest'&&!m.dead);
  const king=mons.find(m=>m.k==='ratking'&&!m.dead);if(king){const d=1+nests.length;if(king.def!==d){if(d<king.def)ftext(wx(king),wy(king)-40,'HIS HIDE SOFTENS','#ffd23a',.9,1.2);king.def=d}}
  if(!combat)return;
  for(const n of nests){if(!n.awake||n.brood===0)continue;n.breed=(n.breed==null?3:n.breed)-1;if(n.breed>0)continue;n.breed=4;
    if(mons.filter(o=>o.temp&&!o.dead).length>=(king?6:4))continue;const s=freeNear(n.x,n.y);if(!s||cheb(s[0],s[1],n.x,n.y)>1)continue;
    const r=spawn('rat',s[0],s[1],false);r.awake=true;r.nt=clock+70;r.temp=1;r.pack=n.pack;r.aggro=5;r.lv=n.lv||1;n.brood=(n.brood==null?3:n.brood)-1;if(!n.brood)later(.5,()=>ftext(wx(n),wy(n)-22,'empty','#b8a888',.8,1));burst(TX(s[0]),TY(s[1]),'#a08050',14,80,-20);ftext(wx(n),wy(n)-22,'squeak!','#e8d0a0',.8,.8);SFX.tick();tutWind('nest')}}

// ---------- after a fight: draft a boon. After the Keeper: the reward and the Echo ----------
function windBattleEnd(){if(!WND||WND.over)return;WND.stoneUsed=0;for(const h of party)h._wUsed=0;
  if(cur.fl>wFl(cur.wind)&&!mons.some(m=>m.k===cur.wind.keeper)&&!WND.cleared){windClear();return}
  if(battleKills>0&&!WND.cleared&&!BTL.on){WND.fights++;if(WND.fights===1)windDraft()}}
function windDraft(deeper){const have={};for(const id of WND.boons)have[id]=(have[id]||0)+1;const pool=BOONS.filter(b=>(have[b.id]||0)<(b.max||1)&&!(BTL.on&&b.id==='quickwind')),out=[];
  for(let i=0;i<3&&pool.length;i++){const r=chance(.14+.04*WND.fl)?2:chance(.45)?1:0;let c=pool.filter(b=>b.r===r&&!out.includes(b));if(!c.length)c=pool.filter(b=>!out.includes(b));if(!c.length)break;out.push(pick(c.flatMap(b=>jobLean(b)?[b,b]:[b])))}
  if(!out.length)return;
  perkQ.push({t:'A BOON OF THE KNOT',s:deeper?'Deeper, and the Knot gives a little more. For the whole party, until you leave.':'The Knot offers you power. It lasts only while you are in here. One now, and one more each floor you go down.',hero:leader(),cards:out,pick:b=>{if(!WND||WND.over)return;WND.boons.push(b.id);for(const h of windHeroes())windMod(h,b.mod,1);windHud()}});
  if(!modal)later(1.3,nextPerk)}
function windClear(){WND.cleared=1;const w=cur.wind,st=flags['wind_'+w.id];st.clears++;const X=wx(P),Y=wy(P);
  later(1.6,()=>{if(LOOT[w.id])LOOT[w.id](X,Y);if(BTL.on)return;// no Echoes in the new game
    // three Echoes: fainter, permanent versions of boons you ended the run with (filled from the rest if you hold fewer)
    inv.echoes=inv.echoes||[];inv.echoOn=inv.echoOn||[];
    const held=[...new Set(WND.boons)].map(boonOf).filter(b=>!inv.echoes.includes(b.id)).sort(()=>Math.random()-.5),rest=BOONS.filter(b=>!inv.echoes.includes(b.id)&&!held.includes(b)).sort(()=>Math.random()-.5);
    const cards=held.concat(rest).slice(0,3).map(b=>({id:'echo_'+b.id,b,n:'Echo of '+b.n,i:b.i,r:b.r,d:b.ed+'. Permanent.'}));
    if(cards.length){perkQ.push({t:'WHAT LINGERS',s:'The Knot leaves an Echo in you. Keep one, for good.',hero:leader(),cards,pick:c=>windKeepEcho(c.b)});later(2.6,nextPerk)}})}
const ECHO_SLOTS=2;
function windKeepEcho(b){inv.echoes.push(b.id);
  if(inv.echoOn.length<ECHO_SLOTS){windEquipEcho(b.id);later(.8,()=>tockSay('An Echo. That one is yours for good, even out in the world. Climb out when you are ready.'));return}
  later(.6,()=>ask('Two Echoes at once','You can carry two Echoes at a time. Which one should '+b.n+' replace? (The others stay in your collection.)',
   inv.echoOn.map(id=>['Replace Echo of '+boonOf(id).n+' ('+boonOf(id).ed+')',()=>{windEquipEcho(id,-1);windEquipEcho(b.id)}]).concat([['Keep it in the collection for now',null]])))}
function windEquipEcho(id,s){const b=boonOf(id);if(s===-1){inv.echoOn=inv.echoOn.filter(q=>q!==id);for(const h of windHeroes())windMod(h,b.echo,-1)}else{inv.echoOn.push(id);for(const h of windHeroes())windMod(h,b.echo,1)}hud()}

// ---------- leaving: walking out, clearing, or falling ----------
function windExit(){if(combat){log('No time to climb out: you are in a battle!','#ff8a7a');return}
  if(WND.cleared){windEnd('clear');return}
  if(BTL.on){ask('Climb out?','What you have and what you have learned go with you.',[['Climb out',()=>windEnd('left')],['Stay',null]]);return}
  ask('Climb out?','Your boons end when you leave, and the cellar will have rearranged itself when you come back. Everything else you keep.',[['Climb out',()=>windEnd('left')],['Stay',null]])}
function windEnd(how){if(!WND||WND.over)return;WND.over=1;sfxf('thresh',.55,1.2);if(how==='clear')ostKnotUntied();const n=WND.boons.length,fl=WND.fl,w=WINDINGS[WND.id];windStrip();const r=holeRet||{map:'road',x:12,y:30};holeRet=null;
  fadeT=1;fadeFn=()=>{WND=null;windHud();loadMap(r.map,[r.x,r.y]);autoSave();THR.rip=performance.now()/1000+.3;
    later(.9,()=>bigText(how==='clear'?'THE KNOT IS UNTIED':how==='fall'?'THE HOUR LETS YOU GO':'YOU WALK OUT',how==='fall'?'#b8b8c8':'#ffd877',
     BTL.on?(how==='clear'?w.name+' is quiet':''):how==='fall'?'You wake at the entrance, unhurt. Experience and gold kept; '+n+' boon'+(n===1?'':'s')+' gone.':how==='clear'?w.name+' cleared. '+n+' boon'+(n===1?'':'s')+' fade; the Echo stays.':'Reached floor '+Math.min(fl,wFl(w))+'. '+n+' boon'+(n===1?'':'s')+' fade.'));later(4.2,()=>tutAfterWind(how))};moveSnd(how==='fall'?null:'ladder')}
function windFall(){if(BTL.on){btFall();return}state='play';combat=false;$('order').style.display='none';targeting=null;travel=null;perkQ=perkQ.filter(q=>!q.cards);
  for(const h of party){h.down=false;h.hp=h.max;h.poison=0;h.burn=0;h.blind=0;h.tele=null}setActor(party[0]);windEnd('fall')}

// ---------- the run on screen: floor and boons ----------
function windHud(){let e=$('windHud');if(!e){e=document.createElement('div');e.id='windHud';e.style.cssText='position:fixed;left:14px;top:84px;z-index:30;pointer-events:none;padding:3px 10px;background:rgba(18,14,24,.82);border:1px solid #6a5a8a;border-radius:4px;color:#e8dcc0;font:12px/1.4 inherit;white-space:nowrap;display:none';document.body.appendChild(e)}
  if(!WND||state!=='play'){e.style.display='none';return}const w=WINDINGS[WND.id];
  e.style.display='block';if(BTL.on){e.innerHTML='<b style="color:#c8a0ff">'+esc(w.name)+'</b> · '+(WND.fl>wFl(w)?'the Keeper':BTCEL[WND.fl-1].n);return}e.innerHTML='<b style="color:#c8a0ff">'+esc(w.name)+'</b> · '+(WND.fl>wFl(w)?'the Keeper':'floor '+WND.fl+' of '+wFl(w))+(WND.boons.length?' · '+WND.boons.map(id=>'<span title="'+esc(boonOf(id).n)+'">'+boonOf(id).i+'</span>').join(''):' · no boons yet');
  if(typeof icoSwap==='function')icoSwap(e)}
