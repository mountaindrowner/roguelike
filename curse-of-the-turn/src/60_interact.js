
// ================= the world: click anything. Some things are just stories, some can be used, and who you are changes what you can do =================
// act: n = button, h = heroes who get this option (none = everyone), r = 'safe' | 'risky', f = what happens
const outcome=(list)=>{let v=rnd(),i=0;for(;i<list.length-1;i++){v-=list[i][0];if(v<=0)break}return list[i][1]()};
const near1=(o)=>{const c=D8.map(([a,b])=>[o.tx+a,o.ty+b]).filter(([a,b])=>inb(a,b)&&!solid(a,b)&&!entAt(a,b));return c.length?pick(c):null};
const rise=(k,o,n=1)=>{let made=0;for(let i=0;i<n;i++){const s=near1(o);if(!s)break;const m=spawn(k,s[0],s[1],false);m.awake=true;m.nt=clock+40;m.temp=1;made++;burst(TX(s[0]),TY(s[1]),m.col,16,90,-20)}if(made){SFX.warn();shake(3);if(!combat)startCombat()}return made};
const goldO=(o,v)=>{dropGold(o.tx,Math.min(MH-2,o.ty+1),v);return'Gold!'};
const reveal=(r,what)=>{for(let y=P.y-r;y<=P.y+r;y++)for(let x=P.x-r;x<=P.x+r;x++)if(inb(x,y))seen[y][x]=1;SFX.perk(1);return what||'You can see the lay of the land.'};
const wakeAll=(o,r)=>{let n=0;for(const m of mons)if(!m.obj&&!m.awake&&cheb(m.x,m.y,o.tx,o.ty)<=r){m.awake=true;m.nt=clock+40;n++}if(n&&!combat)startCombat();return n};
const FL={
 blossom:{n:'Blossom Tree',d:'Pink petals fall on their own clock. Trees are not alive the way we are, so the Curse never caught them: they sway whether you move or not.',acts:[
  {n:'Shake the branches',r:'risky',f:o=>outcome([[.45,()=>{heal(6+floor*2);return'Ripe fruit falls. Delicious.'}],[.3,()=>goldO(o,rr(4,9)*floor)],[.25,()=>{rise('bat',o);return'Something was roosting up there!'}]])},
  {n:'Climb and scout',h:['ranger','rogue'],r:'safe',f:o=>reveal(11,'From the branches you map the grove.')},
  {n:'Gather petals',r:'safe',f:o=>{gainMat('petal',rr(1,2),TX(o.tx),TY(o.ty)-20);return'You fill a pocket with petals.'}}]},
 bush:{n:'Thicket',d:'Brambles and old leaves. Things hide in here.',acts:[
  {n:'Search it',r:'risky',f:o=>outcome([[.4,()=>goldO(o,rr(2,6)*floor)],[.3,()=>'Nothing but thorns.'],[.3,()=>{rise('rat',o);return'A rat bursts out!'}]])},
  {n:'Gather herbs',h:['firbolg'],r:'safe',f:o=>{heal(8+floor);return'The bush shares its healing herbs with you.'}}]},
 totem:{n:'Goblin Totem',d:'Carved by the goblins of Tumbledown, back before the Curse. The paint still looks wet.',acts:[
  {n:'Pray to it',r:'risky',f:o=>outcome([[.55,()=>{P.buffAtk++;return'Blessed: +1 attack until you next rest.'}],[.45,()=>{P.buffDef--;return'Cursed: -1 defense until you next rest.'}]])},
  {n:'Siphon its power',h:['tiefling'],r:'safe',f:o=>{for(const a of P.abs)a.cd=0;return'You drink the totem dry. All cooldowns reset.'}}]},
 lamp:{n:'Lantern',d:'It flickers in real time. The flame does not care whose turn it is.',acts:[
  {n:'Drink the flame',h:['tiefling'],r:'safe',f:o=>{heal(4);P.flameHand=3;return'Fire in your hand: your next 3 hits set enemies burning.'}}]},
 candle:{n:'Candle Pillar',d:'Wax drips upward here. Someone lights these, but nobody has ever seen who.',acts:[
  {n:'Drink the flame',h:['tiefling'],r:'safe',f:o=>{heal(4);P.flameHand=3;return'Fire in your hand: your next 3 hits set enemies burning.'}}]},
 torch:{n:'Skull Torch',d:'The Baron\'s lamps. The skulls watch you while you decide.',acts:[
  {n:'Drink the flame',h:['tiefling'],r:'safe',f:o=>{heal(4);P.flameHand=3;return'Fire in your hand: your next 3 hits set enemies burning.'}}]},
 shadowtree:{n:'Shadow Tree',d:'Its branches move when you do not. Look away and it is a little closer.',acts:[
  {n:'Speak with the tree',h:['firbolg'],r:'safe',f:o=>{P.sense=cur.id;return'The roots whisper where every monster nearby is hiding.'}},
  {n:'Climb and scout',h:['ranger'],r:'safe',f:o=>reveal(10,'From the branches you map the wood.')}]},
 shroomP:{n:'Rosecap Mushroom',d:'Huge, pink and humming faintly. Goblins say one bite fixes anything, or ends you.',acts:[
  {n:'Eat a cap',r:'risky',f:o=>outcome([[.4,()=>{heal(10+floor*2);return'Sweet! You feel restored.'}],[.25,()=>{P.poison=5;return'Bitter. You are poisoned.'}],[.2,()=>reveal(30,'Visions! You see far and wide.')],[.15,()=>{P.buffDodge+=.2;return'You feel light as a spore: +20% dodge until you next rest.'}]])},
  {n:'Commune',h:['firbolg'],r:'safe',f:o=>{heal(12+floor*2);return'The mushroom recognises a friend.'}}]},
 shroomT:{n:'Tidecap Mushroom',d:'Blue-green and cold to the touch. It smells like tomorrow.',acts:[
  {n:'Eat a cap',r:'risky',f:o=>outcome([[.4,()=>{for(const a of P.abs)a.cd=0;return'Time rushes: all cooldowns reset.'}],[.3,()=>{P.blind=5;return'Your vision swims. You see less for a while.'}],[.3,()=>{shareXP(8*floor);return'Strange wisdom: +'+8*floor+' XP.'}]])},
  {n:'Sip the dew',h:['gnome'],r:'safe',f:o=>{for(const a of P.abs)a.cd=0;return'Chronodew. All cooldowns reset.'}}]},
 minishroom:{n:'Little Mushrooms',d:'A ring of tiny caps. Some are tasty.',acts:[
  {n:'Pick and eat',r:'risky',f:o=>outcome([[.6,()=>{heal(4);return'Tasty.'}],[.4,()=>{P.poison=3;return'Not that one.'}]])},
  {n:'Forage carefully',h:['rogue','firbolg'],r:'safe',f:o=>{heal(5);gainMat('capcap',1,TX(o.tx),TY(o.ty)-20);return'You know which ones are good, and pocket one.'}},
  {n:'Pick capcaps',r:'safe',f:o=>{gainMat('capcap',rr(1,2),TX(o.tx),TY(o.ty)-20);return'Capcaps! Bramble will be pleased.'}}]},
 stall:{n:'Abandoned Stall',d:'A goblin trader\'s stall. The trader left mid-sentence when the Curse fell. Coins still go in the box.',shop:1,acts:[
  {n:'Pilfer',h:['rogue'],r:'risky',f:o=>outcome([[.6,()=>{inv.pot++;return'A free potion. Nobody saw.'}],[.4,()=>{rise('bandit',o);return'The trader\'s guard was watching!'}]])}]},
 bones:{n:'Bone Pile',d:'Old adventurers. Some of them are not finished yet.',acts:[
  {n:'Search the bones',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(3,8)*floor)],[.5,()=>{rise('skel',o);return'The bones pull themselves together!'}]])},
  {n:'Lay them to rest',h:['tiefling','gnome'],r:'safe',f:o=>{shareXP(5*floor);return'The dead thank you. +'+5*floor+' XP.'}}]},
 pine:{n:'Mist Pine',d:'It creaks in a wind you cannot feel. Snow slides off it even when nothing moves.',acts:[
  {n:'Climb and scout',h:['ranger'],r:'safe',f:o=>reveal(11,'From the treetop you map the Mistlands.')}]},
 icespike:{n:'Ice Spike',d:'Frozen mid-fall. Inside you can see a snowflake that is still slowly turning.',acts:[]},
 grave:{n:'Gravestone',d:'The name has worn away. Fresh flowers, though.',acts:[
  {n:'Dig it up',r:'risky',f:o=>outcome([[.35,()=>goldO(o,rr(8,14)*floor)],[.3,()=>{inv.pot++;return'A potion, buried with its owner.'}],[.35,()=>{rise('skel',o);return'The owner wants it back!'}]])},
  {n:'Speak with the dead',h:['tiefling'],r:'safe',f:o=>{for(const it of items)if(['chest','hole'].includes(it.k))seen[it.y][it.x]=1;SFX.perk(1);return'The dead whisper where the treasure lies.'}}]},
 stone:{n:'Standing Stone',d:'It hums on a note that is just below hearing. Everything near it feels a little out of place.',acts:[
  {n:'Touch it',r:'risky',f:o=>{for(let t=0;t<60;t++){const x=P.x+rr(-8,8),y=P.y+rr(-8,8);if(!inb(x,y))continue;if(!solid(x,y)&&!entAt(x,y)&&!hazard(x,y)){burst(wx(P),wy(P),'#c8a0ff',20,90);P.x=x;P.y=y;P.rx=x;P.ry=y;camX=TX(x);camY=TY(y);return'The world folds. You are somewhere else.'}}return'Nothing happens.'}},
  {n:'Attune',h:['gnome'],r:'safe',f:o=>{inv.stones=Math.min(inv.stoneMax+1,inv.stones+1);return'The stone lends you time: +1 Turn-Stone charge.'}}]},
 cage:{n:'Iron Cage',d:'A goblin is locked inside, frozen mid-shout by the Curse. Their eyes follow you.',acts:[
  {n:'Pick the lock',h:['rogue'],r:'safe',f:o=>freeGob(o)},
  {n:'Bash it open',r:'risky',f:o=>chance(.6)?freeGob(o):(wakeAll(o,9),'CLANG! Everything nearby heard that.')}]},
 skull:{n:'Giant Skull',d:'Whatever this was, it was bigger than any dragon. Something glitters in the eye socket.',acts:[
  {n:'Search the eye socket',r:'risky',f:o=>outcome([[.5,()=>{queuePerk('THE SKULL\'S EYE',BTL.on?'Something old, and warm':'A rare talent or better',1,P);return'Treasure!'}],[.5,()=>{rise('bat',o,3);return'A swarm of bats pours out!'}]])}]},
 stalag:{n:'Stalagmite',d:'Drip by drip, it grows. The drips keep falling even while you think.',acts:[
  {n:'Mine it',h:['dwarf'],r:'safe',f:o=>goldO(o,rr(3,6)*floor)}]},
 ore:{n:'Ore Boulder',d:'Veins of copper and something clock-blue that hums.',acts:[
  {n:'Mine it',h:['dwarf'],r:'safe',f:o=>{P.abs[0].cd=0;goldO(o,rr(7,12)*floor);return'Good ore! Gold, and your bombs are ready.'}},
  {n:'Chip off blue ore',r:'safe',f:o=>{gainMat('ore',rr(1,2),TX(o.tx),TY(o.ty)-20);return'A chunk of humming blue ore.'}},
  {n:'Chip at it for gold',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(2,5)*floor)],[.5,()=>{hurtP(2,null,{raw:1,src:'a stubborn rock'});return'Ow. Your hand.'}]])}]},
 pike:{n:'Skull Pike',d:'A warning, from someone who wanted you to turn back.',acts:[
  {n:'Take a trophy',h:['orc'],r:'safe',f:o=>{P.buffAtk++;wakeAll(o,5);return'+1 attack until you next rest. The noise woke the neighbours.'}}]},
 pillar:{n:'Broken Pillar',d:'Part of a hall that is no longer here.',acts:[]},
 bunk:{n:'Old Bunk',d:'A miner\'s bed. It still looks comfortable.',acts:[
  {n:'Take a nap',r:'risky',f:o=>{heal(Math.ceil(P.max*.3));wakeAll(o,12);spendLater=300;return'You sleep... and the cave gets three turns while you do.'}},
  {n:'Rest with one eye open',h:['fighter','dwarf'],r:'safe',f:o=>{heal(Math.ceil(P.max*.2));return'A soldier\'s rest.'}}]},
 rug:{n:'Dusty Rug',d:'There is a lump under it.',acts:[
  {n:'Lift it',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(6,12)*floor)],[.5,()=>{hurtP(4,null,{raw:1,src:'a hidden spike trap'});return'A spike trap!'}]])}]},
 deadtree:{n:'Burnt Tree',d:'They say a dragon\'s breath did this. The embers in the bark have glowed for two hundred and forty years.',acts:[]},
 arch:{n:'Horn Arch',d:'Dragon horns, set like a gate. The lair begins here.',acts:[]},
 fence:{n:'Rusted Fence',d:'Built to keep something in.',acts:[]},
 crates:{n:'Lair Crates',d:'Stolen goods, stamped with the mark of Tumbledown.',acts:[
  {n:'Smash them',r:'risky',f:o=>outcome([[.4,()=>goldO(o,rr(6,12)*floor)],[.3,()=>{inv.pot++;return'A potion!'}],[.3,()=>{rise('imp',o);return'An imp was napping inside!'}]])},
  {n:'Salvage parts',h:['dwarf'],r:'safe',f:o=>{for(const a of P.abs)a.cd=Math.max(0,a.cd-3);goldO(o,rr(4,8)*floor);return'Useful bits: cooldowns -3.'}}]},
 runedoor:{n:'Rune Door',d:'It does not open. The runes rearrange themselves when you are not reading them.',acts:[
  {n:'Read the runes',h:['gnome','tiefling'],r:'safe',f:o=>{shareXP(12*floor);return'You understand a little of the Curse. +'+12*floor+' XP.'}}]},
 ember:{n:'Ember Grass',d:'Grass that grew back as fire.',acts:[
  {n:'Breathe it in',h:['tiefling'],r:'safe',f:o=>{heal(3);return'Warm.'}}]},
 wisp:{n:'Wisp',d:'A will-o\'-wisp drifting in real time, untouched by the Curse of the Turn. Goblins say each one is a hero who refused to wait.',acts:[]}};
const TER_INFO={grass:['Tall Grass','★ Cover: +1 DEF to whoever stands in it. Burns.'],rubble:['Rubble','★ Cover: +1 DEF to whoever stands in it.'],ice:['Ice','Slippery! Anything that walks or is pushed onto it slides until it hits something.'],
 spikes:['Spike Trap','4 damage to anything that steps on it or is pushed onto it.'],lava:['Lava','6 damage and burning. Push enemies into it! Flying monsters ignore it.'],pod:['Spore Pod','Bursts when stepped on: poisons everything around it. Monsters avoid them.']};
let spendLater=0;
function freeGob(o){inv.pot++;goldO(o,rr(10,16)*floor);o.freed=1;SFX.chest();return'The goblin is free! "Thank you, Boss!" They hand you a potion and their savings.'}
function doAct(ref,k){if(!canAct())return;const o=ref.o,f=FL[o.kind],a=f.acts[k];if(!a||o.used)return;
  if(a.cond&&!a.cond(o))return say(a.no||'Not now.');if(cheb(P.x,P.y,o.tx,o.ty)>1){goNear(o);return}
  snap();if(!(f.renew||a.renew)){o.used=1;if(o.pid)ms(cur.id).used[o.pid]=1}SFX.click();const msg=a.f(o)||'';if(msg)log(f.n+': '+msg,a.r==='safe'?'#9aff9a':'#ffd080');ftext(TX(o.tx),TY(o.ty)-10,a.n.toUpperCase(),'#ffe8b0',.75,1);
  hideInfo();const extra=spendLater;spendLater=0;spend(100+extra);renderAbil()}
function buy(ref,what){if(!canAct())return;const o=ref.o;if(cheb(P.x,P.y,o.tx,o.ty)>1){goNear(o);return}const c=what==='pot'?20+10*floor:30+10*floor;
  if(inv.gold<c)return say('Not enough gold ('+c+').');inv.gold-=c;dispGold=inv.gold;
  if(what==='pot'){inv.pot++}else{inv[pick(Object.keys(STRAT))]++;renderAbil()}SFX.buy();log('You drop '+c+' gold in the box.','#ffd23a');showInfo(ref,true)}
function goNear(o){const c=D8.map(([a,b])=>[o.tx+a,o.ty+b]).filter(([a,b])=>inb(a,b)&&!solid(a,b)&&!monAt(a,b)&&!npcAt(a,b));if(!c.length)return say('You cannot reach it.');const D=bfs(P.x,P.y),q=p=>p[0]===P.x&&p[1]===P.y?0:D[p[1]][p[0]];/* the nearest he can get to, and not the nearest there is */c.sort((a,b)=>q(a)-q(b)||manh(a[0],a[1],P.x,P.y)-manh(b[0],b[1],P.x,P.y));if(c[0][0]===P.x&&c[0][1]===P.y){showInfo({t:'prop',o},true,innerWidth/2,innerHeight*.6);return}startTravel(c[0][0],c[0][1],o)}
