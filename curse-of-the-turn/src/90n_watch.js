// ================= The Watch: the rest of C01.3 (STORY.md) =================
// A brass tag from the cart, a thief in the orchard, and a watchman who cannot stop walking. You carry his supper beside him.
// Everything new in Tumbledown is laid over bare grass here (WKNEW); the rows in 69_rows.js are as they were.
// flags.watch: 1 Snout has said where the tag goes · 2 you have the plate · 3 he has eaten. flags.wi: where he is on his round.
// flags.thief: 1 he got away · 2 you had him by the hand. flags.baskets: the gap in the orchard wall is blocked. flags.penny: Nell's register.

// ---- the pictures: a pear over a door, a lantern half taken to pieces, apple baskets ----
{const t0=p3Textures;p3Textures=function(){t0();b3Tex('cr_pear',b3Paint(26,26,401,({g,F,P:p})=>{g.clearRect(0,0,26,26);const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,6.3);g.fill()};
  C(13,13,13,'#4a2e1a');C(13,13,11.8,'#ffe2a0');C(13,13,10.4,'#fff6dc');C(13,16.4,6.6,'#6a7a1e');C(13,16,5.8,'#c8d83c');C(13,10.4,3.8,'#b8ca34');C(11.2,14.8,2.2,'#f4f8a0');F(12,4,2,4,'#5a3a20');F(14,5,4,2,'#5a9a3a');p(18,5,'#7ac050');F(12,9,1,2,'#dce27a')}))}}
Object.assign(B3MAT,{cr_pear:6});
ktMore({
 orchlamp:{n:'Broken lantern',g:'Light',f(M,{x,z}){const c=z-5;kbx(M,'stoneD',x,c,6,6,0,3);p3Post(M,'wood',x,c,2.4,3,30);kbx(M,'p_iron',x,c,7,7,30,31.4);for(const[a,b]of[[-2.8,-2.8],[2.8,-2.8],[-2.8,2.8]])kbx(M,'p_iron',x+a,c+b,1,1,31.4,38);p3Beam(M,'k_gold',[x+3,31,c+3],[x+8,25,c+4],1.2);kbx(M,'k_gold',x-9,c+4,3,3,0,1.4);kbx(M,'k_gold',x+8,c+5,4,2,0,1);kbx(M,'p_iron',x+11,c,5,5,0,1.2)}},
 baskets:{n:'Apple baskets',g:'Stores',f(M,{x,z,v}){const c=z-7,B=(a,b,h)=>{p3Drum(M,'p_wicker',null,x+a,c+b,4.6,6,h,h+6.4);b3OctLid(M,'p_fruit',x+a,c+b,5.4,h+5.4);kbx(M,'p_fruit',x+a-1.6,c+b,3.4,3.2,h+5,h+8);kbx(M,'p_fruit',x+a+2,c+b+1,3.2,3,h+5,h+7.4)};
  if(v){B(0,-9,0);B(0,3,0);B(-1,-3,8);B(1,-10,8);B(0,-5,16)}else{B(-6,-4,0);B(6,-5,0);B(0,3,0)}},vs:2}});

// ---- laid over bare grass, and nowhere else ----
const WKNEW=(()=>{const L=[],add=(x,y,c)=>L.push([x,y,c]);
  for(const[x,y]of[[4,4],[7,4],[12,4],[3,6],[7,6],[11,6],[35,17]])add(x,y,'O');add(9,4,'j');add(15,3,'q');
  for(let x=3;x<15;x++)if(x!==5)add(x,8,'|');for(const y of[2,3,5,6,7])add(14,y,'|');
  for(let y=8;y<13;y++)add(5,y,'=');for(let y=14;y<21;y++)add(37,y,'=');for(let x=33;x<41;x++)if(x!==37)add(x,20,'=');
  for(const p of[[40,19],[32,21],[33,21],[11,22],[12,22],[14,27]])add(p[0],p[1],'=');for(let y=22;y<28;y++)add(13,y,'=');return L})();
{const M=MAPS.town,R=M.rows.map(r=>[...r]);for(const[x,y,c]of WKNEW){if(R[y][x]!==','&&R[y][x]!=='.')throw new Error('something already stands at '+x+','+y+': '+R[y][x]);R[y][x]=c}M.rows=R.map(r=>r.join(''));
 Object.assign(M.legend,{O:ktTree('apple','pear'),'|':ktProp('stonewall'),j:ktProp('orchlamp'),q:ktProp('baskets')});
 M.bld.push(ktHouse('cottage',40,18,{n:'The Pear House',lit:1,r:{roof:'front',gwin:0,crest:'pear',cover:'shingle',dye:{shingle:'#7a8a4a',doorA:'#6a7a34',plaster:'#e8dcb8'}},door:{talk:'bootgirl'}}));
 const ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);wkLoad()};M.onTick=wkTick;M.onWait=()=>{WK.follow=1}}

// ---- the round he walks: to his own door, round by the pond, past the inn, and back along the road ----
const WKPATH=(()=>{const C=[[37,13],[37,20],[40,20],[40,19],[40,20],[33,20],[33,21],[28,21],[28,22],[26,22],[26,21],[22,21],[22,27],[13,27],[13,22],[10,22],[10,13],[37,13]],L=[];
  for(let i=1;i<C.length;i++){let[x,y]=C[i-1];const[a,b]=C[i];while(x!==a||y!==b){L.push([x,y]);x+=Math.sign(a-x);y+=Math.sign(b-y)}}return L})();
const WKDOOR=WKPATH.findIndex(p=>p[0]===40&&p[1]===19),WKEND=WKPATH.findIndex((p,i)=>i>WKDOOR&&p[0]===22&&p[1]===13);
const WK={lamp:null,th:null,follow:0,k:0,wait:0,knock:0,far:0};
const wkWith=()=>!!flags&&flags.watch===2;
function wkInWay(n){return!!n&&n.id==='watchman'&&wkWith()}
function wkBump(dx,dy){turnTo(P,dx,dy);P.still=1;WK.follow=1;spend(100);return true}
// what he says as he eats: five pieces between his door and the far end of the round
const WKBITES=[[10,'You\'re new. Are you my relief?'],[22,'She burns the one side. I like that side.'],[34,'Nineteen, after this. I only signed for the one.'],[46,'There used to be two of us on this stretch.'],[57,'I can see my house from everywhere on this hill.']];
const wkLeft=()=>WKBITES.filter(b=>(flags.wi||0)<WKDOOR+b[0]).length;

// ---- who is here ----
Object.assign(PX_NPC,{watchman:'watchman',bootgirl:'bootgirl',nellout:'nettle',orthief:'bandit'});
NPCS.push(
{id:'watchman',name:'The watchman',map:'town',still:1,x:37,y:13,at:()=>WKPATH[(flags.wi||0)%WKPATH.length],when:()=>!cartOn()&&!flags.hour_home,spr:()=>S.gob[2],talk(){
  return{start:'a',a:{t:flags.watch>=3?pick(['That was good bread.','She\'s getting tall. I see her every time round.']):pick(['Evening. I would stop.','Eighteen times round. Mind the lantern, it pulls.'])}}}},
{id:'bootgirl',name:'The girl on the step',map:'town',still:1,x:41,y:19,when:()=>!cartOn(),spr:()=>S.gob[1],talk(){
  if(flags.hour_home)return{start:'a',a:{t:'He\'s asleep. Don\'t knock.'}};
  if(flags.watch>=3)return{start:'a',a:{t:pick(['He ate all of it? Even the burnt side?','These are my boots. They nearly fit.'])}};
  if(flags.watch===2)return{start:'a',a:{t:'He\'s going round. Keep the plate level.'}};
  return{start:'a',a:{who:'narr',t:'She is oiling a very small pair of boots. She measures you with a look.',go:'b'},
   b:{t:'That\'s my dad, with the lantern. Can you walk at his speed?',o:[['I could take over from him.','c'],['I think so.','d'],['Not now',null]]},
   c:{t:'It won\'t let go of him. Not instead. Next to.',go:'d'},
   d:{who:'narr',t:'She hands you a plate of fried bread.',go:'e'},e:{t:'He can\'t stop to eat. So you carry it.',do:wkStart}}}},
{id:'nellout',name:'Nell',map:'town',still:1,x:23,y:12,when:()=>false,spr:()=>S.gob[3],talk(){return{start:'a',a:{t:'...'}}}},
{id:'orthief',name:'A thief',map:'town',still:1,x:9,y:5,when:()=>!cartOn()&&!flags.thief&&!flags.snag_down&&!flags.hour_home,spr:()=>MS.bandit[0],talk(){return{start:'a',a:{t:'...'}}}});
{const n=NPCS.find(q=>q.id==='snout'),t0=n.talk;n.talk=function(o){const c=t0.call(this,o),a=c.a;
  if(flags.glove&&Q('orchard')===1)a.o.unshift(['I found this glove.','gl']);if(flags.tag&&!flags.watch&&!flags.hour_home)a.o.unshift(['I found this tag.','tag']);
  return Object.assign(c,{tag:{who:'narr',t:'Snout looks at the brass tag for a very long time.',go:'t2'},t2:{t:'Was it attached to a man?',o:[['No.','t3']]},
   t3:{t:'Good. That\'s the house with the pear over the door. East, past Bramble\'s. He\'s halfway round the watch. For the eighteenth time.',do:()=>{flags.watch=Math.max(flags.watch||0,1);SFX.perk(1);renderQuestHud()}},
   gl:{t:'Brown stripes. That\'s toll guard. Snag\'s lot, down the Petal Road. What does a toll want with a lantern?',do:()=>{qset('orchard',2);dropGold(P.x,P.y,15)}}})}}

// ---- the journal ----
QUESTS.orchard={n:'The Orchard Lantern',st:[{t:()=>flags.thief?'Somebody took a lantern to pieces in the orchard, north-west of the inn. Look by the gap in the far wall.':'Someone is taking a lantern to pieces in the orchard, north-west of the inn. There is a gap in the far wall.',auto:()=>flags.glove},{t:'Show the striped glove to Snout, at the south gate.'},{t:'The thief was a toll guard.'}]};
{const s=QUESTS.main.st[1],t0=s.t;s.t=()=>flags.watch===2?'Walk the watch beside him, so he can eat. Wait (Space) to keep in step. Bread: '+('●'.repeat(wkLeft())+'○'.repeat(5-wkLeft())):flags.watch===1?'Find the house with a pear over its door, in the east of town.':flags.tag&&!flags.watch?'Show the brass tag to Snout, at the south gate.':t0}
function wkGoal(){return flags.watch===2?{map:'town',npc:'watchman',label:'The watchman'}:flags.watch===1?{map:'town',npc:'bootgirl',label:'The Pear House'}:flags.tag&&!flags.watch?{map:'town',npc:'snout',label:'Snout'}:null}
function wkMark(id){if(id==='snout')return flags.tag&&!flags.watch&&Q('main')<=1?['ex','#ffd23a',1]:Q('orchard')===1?['q','#ffd23a',1]:null;
  if(id==='bootgirl')return(flags.watch||0)<2&&!flags.hour_home?flags.watch===1&&Q('main')<=1?['ex','#ffd23a',1]:['ex','#f0e6c8',0]:null;return null}
function wkTag(){if(flags.tag)return;flags.tag=1;toast('KEPT','A brass tag','gold',4);renderQuestHud()}
Object.assign(FL,{
 orchlamp:{n:'Orchard Lantern',d:()=>flags.thief?'Half its brass is gone. The other half is all over the grass.':'Somebody is unscrewing it.',acts:[]},
 stonewall:{n:'Orchard Wall',d:'Dry stone, about as high as a goblin.',acts:[]},
 baskets:{n:'Apple Baskets',d:()=>flags.baskets?'Five baskets of apples, exactly where the way out used to be.':'Full, and heavy. There is a gap in the orchard wall right next to them.',renew:1,
  acts:[{n:'Stack them across the gap',r:'safe',f:o=>{if(flags.baskets)return'They are as high as they go.';if(WK.th)return'Too late for that.';if(npcAt(...WKGAP))return'Something is in the way.';if(heroAt(...WKGAP)){// he is standing in the gap himself: he steps back into the orchard to do it
    const L=leader(),t=[[0,1],[-1,0],[-1,1],[1,1]].map(([dx,dy])=>[WKGAP[0]+dx,WKGAP[1]+dy]).find(([x,y])=>inb(x,y)&&!solid(x,y)&&!entAt(x,y));if(!t)return'Something is in the way.';turnTo(L,WKGAP[0]-t[0],WKGAP[1]-t[1]);L.x=t[0];L.y=t[1];L.step^=1;fov()}flags.baskets=1;map[o.ty][o.tx]=0;wkBaskets(o);SFX.crash&&noise(.12,.12,300);shake(1.5);return'Nobody is getting out that way.'}}]}});

// ---- setting out: placed on arriving, or on loading a save anywhere in it ----
function wkBaskets(p){p=p||props.find(q=>q.kind==='baskets');if(!p||!flags.baskets)return;map[p.ty][p.tx]=0;p.tx=WKGAP[0];p.ty=WKGAP[1];p.x=TX(p.tx);p.y=FY(p.ty)+1;map[p.ty][p.tx]=5;p.m3o=Object.assign({},p.m3o,{v:1});p.m3M=undefined;p._id=0;p.img=()=>ktPic('p','baskets',{v:1})||S.pile}
const wkNpc=id=>npcs.find(n=>n.id===id&&!n.gone);
function wkLoad(){WK.lamp=null;WK.th=null;WK.follow=0;if(!flags||state==='title')return;wkBaskets();
  // the world goes on without you: he does not wait to be chased. By the time the register has been read he has finished and gone, and the wall has kept his glove
  if(!flags.thief&&flags.met_nettle&&!cartOn()&&!flags.snag_down&&!flags.hour_home){flags.thief=1;if(Q('orchard')<0)qs.orchard=0;const t=npcs.find(n=>n.id==='orthief');if(t)t.gone=1}
  const w=wkNpc('watchman');if(w){WK.lamp={x:TX(w.x),y:FY(w.y)-14,k:'w',tx:w.x,ty:w.y,r:3};lamps.push(WK.lamp)}
  const g=wkNpc('bootgirl');if(g)turnTo(g,-1,1);const t=wkNpc('orthief');if(t)turnTo(t,0,-1);
  if(flags.thief&&!flags.glove)wkGlove()}
function wkGlove(){const[x,y]=flags.baskets?WKCLIMB:WKGAP;items.push({k:'key',id:'glove',n:'A glove, striped with brown',x,y})}
function watchFrame(){const l=WK.lamp;if(!l||!cur||cur.id!=='town')return;const w=wkNpc('watchman');if(!w){l.k='w';l.x=l.y=-999;return}l.x=TX(0)+w.rx*TW+(w.face||1)*7;l.y=FY(0)+w.ry*TH-15;l.tx=w.x;l.ty=w.y}

// ---- walking with him ----
function wkStart(){flags.watch=2;const w=wkNpc('watchman'),i=((flags.wi||0)%WKPATH.length+WKPATH.length)%WKPATH.length;
  // he is just coming round to his own door
  if(w){const near=i>=WKDOOR-6&&i<WKDOOR;flags.wi=near?i:WKDOOR-4;if(!near){const[x,y]=WKPATH[flags.wi];if(!entAt(x,y)){w.x=w.rx=x;w.y=w.ry=y;w._prx=x;w._pry=y}}}
  WK.knock=0;renderQuestHud();later(.4,()=>{SFX.level();toast('CARRYING','A plate of fried bread','gold',4);renderQuestHud()})}
function wkMove(n,x,y){turnTo(n,x-n.x,y-n.y);n.x=x;n.y=y;n.step^=1}
function wkWalk(){const w=wkNpc('watchman');if(!w)return;const L=leader(),go=wkWith(),i=flags.wi||0,N=WKPATH.length;
  // you have fallen behind with his supper: he cannot stop, so he goes slow, one step in three, and marks time where the next bite is due
  if(go&&Math.max(Math.abs(L.x-w.x),Math.abs(L.y-w.y))>4){if(!WK.far||WK.k-WK.far>12){WK.far=WK.k;cartBark('watchman','I\'ll go slow.',4)}
    w.step^=1;if(WK.k%3)return;const j=(i+1)%N,[x,y]=WKPATH[j],hold=j===WKDOOR||j>=WKEND-7||WKBITES.some(q=>WKDOOR+q[0]===j)||(x===28&&y===22);
    if(!hold&&!entAt(x,y)&&!solid(x,y)){wkMove(w,x,y);flags.wi=j}return}
  // his own doorstep: he lifts a hand to knock, for one turn
  if(i%N===WKDOOR&&!WK.knock){WK.knock=1;swing(w,0,-1,0,3);w.face=1;
    if(go&&!flags.knockseen){flags.knockseen=1;travel=null;cutscene='watch';later(.9,()=>{cutscene=null;story([['narr','He lifts a hand to knock.'],['narr','The lantern pulls him gently on.']])})}return}
  const j=(i+1)%N,[x,y]=WKPATH[j];if(heroAt(x,y)&&go&&WK.follow){const ox=w.x,oy=w.y;wkMove(w,x,y);turnTo(L,ox-L.x,oy-L.y);L.x=ox;L.y=oy;L.step^=1;fov()}// stand still in his way and he goes round you
  else if(heroAt(x,y)){WK.wait=(WK.wait||0)+1;if(WK.wait===3)cartBark('watchman','Mind the lantern.',4);return}
  else{WK.wait=0;const o=npcAt(x,y);if(o&&o!==w){if(o.def.still){// somebody is standing in the lane (a queue): he walks round them, a step a turn, and whoever is with him follows
      let k=-1;for(let s=2;s<=9;s++){const q=(i+s)%N,[ax,ay]=WKPATH[q];if(!entAt(ax,ay)&&!solid(ax,ay)){k=q;break}}if(k<0)return;
      const[gx,gy]=WKPATH[k],D=bfs(gx,gy,true);let b=null,v=D[w.y][w.x];for(const[dx,dy]of D4){const a=w.x+dx,c=w.y+dy;if(inb(a,c)&&D[c][a]<v&&!solid(a,c)&&!entAt(a,c)){v=D[c][a];b=[a,c]}}
      if(!b){// boxed in: the hero is the only thing in his way
        for(const[dx,dy]of D4){const a=w.x+dx,c=w.y+dy;if(inb(a,c)&&D[c][a]<D[w.y][w.x]&&heroAt(a,c)&&go){const ox=w.x,oy=w.y;wkMove(w,a,c);turnTo(L,ox-L.x,oy-L.y);L.x=ox;L.y=oy;L.step^=1;fov();b=[a,c];break}}if(!b)return}
      else{const ox=w.x,oy=w.y;wkMove(w,b[0],b[1]);wkFollow(L,ox,oy,go)}
      if(w.x!==gx||w.y!==gy)return;for(let q=(i+1)%N;;q=(q+1)%N){wkAt(q,go,w);if(q===k||flags.watch===3)break}flags.wi=k;WK.knock=0;return}
      const ox=w.x,oy=w.y;wkMove(w,x,y);wkMove(o,ox,oy)}else{const ox=w.x,oy=w.y;wkMove(w,x,y);wkFollow(L,ox,oy,go)}}
  flags.wi=j;if(j!==WKDOOR)WK.knock=0;wkAt(j,go,w)}
// Wait, or walk into him, and you fall into step behind
function wkFollow(L,ox,oy,go){if(!(go&&WK.follow&&(L.x!==ox||L.y!==oy)))return;const D=bfs(ox,oy,true);let b=null,v=D[L.y][L.x];if(v<8)for(const[dx,dy]of D4){const a=L.x+dx,c=L.y+dy;if(inb(a,c)&&D[c][a]<v&&!solid(a,c)&&!entAt(a,c)){v=D[c][a];b=[dx,dy]}}
  if(b){L.lx=L.ly=0;turnTo(L,b[0],b[1]);L.x+=b[0];L.y+=b[1];L.step^=1;SFX.step(surfAt(L.x,L.y),L.step);fov()}}
// what happens at each place on the round
function wkAt(j,go,w){if(!go)return;const[x,y]=WKPATH[j];
  const b=WKBITES.find(q=>WKDOOR+q[0]===j);if(b){cartBark('watchman',b[1],6);ftext(wx(w),wy(w)-28,'munch','#ffe0a0',.9,1.1);renderQuestHud()}
  if(x===28&&y===22)cartBark('watchman','Evening, Dimble.',4);
  if(j===WKEND-7&&!wkNpc('nellout')){const n=placeNpc(NPCS.find(q=>q.id==='nellout'));if(solid(n.x,n.y)||heroAt(n.x,n.y)){n.x=n.rx=24}turnTo(n,-1,1)}
  if(j===WKEND)wkDone()}
function wkDone(){flags.watch=3;const first=!flags.met_nettle;travel=null;cutscene='watch';const n=wkNpc('nellout'),w=wkNpc('watchman');if(n)turnTo(n,P.x-n.x,P.y-n.y);
  later(.5,()=>{cutscene=null;story([['narr','Nell takes the empty plate out of your hand.'],['nellout','You did the whole thing.'],['watchman','He kept up.'],['narr','The lantern pulls him on.'],['nellout',first?'Come up the hill.':'So that\'s where you were. He ate?']].concat(first?[['narr','Two fine buildings on a green hill. The clock tower leans left. The hall leans right.'],['nellout','The king was advised not to mend either one on its own.']]:[]),
    ()=>{if(!first)shareXP(14);renderQuestHud();if(first){flags.uphill=1;goMap('hall','start')}else if(n)n.gone=1})})}
{const H=MAPS.hall,ol=H.onLoad;H.onLoad=function(){ol&&ol.call(this);if(!flags||state==='title'||!flags.uphill)return;wkNell(1)}}
// she speaks first, as soon as nothing else has the floor
function wkNell(d){later(d,()=>{if(cur.id!=='hall'||flags.met_nettle||state!=='play')return;const n=npcs.find(q=>q.id==='nettle');if(!n)return;if(!canAct()){wkNell(.4);return}flags.uphill=0;talkTo(n)})}
// hours with the register: called from what Nell says (71_npcs.js)
function wkRegister(){flags.penny=1;fadeT=1;fadeFn=()=>{clock+=30000;nextTick=Math.ceil(clock/100)*100+100;loadMap(cur.id,[leader().x,leader().y]);wkNell(.9)}}

// ---- the orchard ----
// He goes for the gap in the wall. Block it with the baskets first and he has to climb, and climbing takes two turns.
const WKGAP=[14,4],WKCLIMB=[13,6];
function wkThief(){const t=wkNpc('orthief');if(!t||wkWith())return;const L=leader(),d=cheb(L.x,L.y,t.x,t.y),H=WK.th;
  if(!H){if(d<=9){if(WK.k%2===0){ftext(TX(9)+4,TY(4)-20,'krrk','#ffd070',.8,.8);noise(.05,.05,2600);tone(880+fr()*200,.05,'square',.012,500)}
      if(Q('orchard')<0){qset('orchard',0);travel=null}}
    if(d<=3){WK.th={n:0,st:'gap',stuck:0};SFX.warn();ftext(wx(t),wy(t)-28,'!','#ffd23a',1.4,1);turnTo(t,L.x-t.x,L.y-t.y)}return}
  if(H.st==='held')return;
  H.n++;const to=(x,y)=>{const D=bfs(x,y,true);let b=null,v=D[t.y][t.x];for(const[dx,dy]of D4){const a=t.x+dx,c=t.y+dy;if(inb(a,c)&&D[c][a]<v&&!solid(a,c)&&!entAt(a,c)){v=D[c][a];b=[a,c]}}if(b){wkMove(t,b[0],b[1]);SFX.step('grass',H.n&1);H.stuck=0}else H.stuck++;return t.x===x&&t.y===y};
  if(H.stuck>=2&&d<=1){wkCaught(t);return}
  if(H.st==='gap'){if(flags.baskets){if(to(WKGAP[0]-1,WKGAP[1])){H.st='wall';ftext(wx(t),wy(t)-28,'Baskets?!','#ffd23a',.9,1.2)}}
    else if(to(WKGAP[0],WKGAP[1])){H.st='out';ftext(wx(t),wy(t)-24,'rrrip','#e8dcc0',.8,1);flags.thief=1;wkGlove()}}
  else if(H.st==='wall'){if(to(WKCLIMB[0],WKCLIMB[1])){H.st='climb';H.c=0;turnTo(t,1,0)}}
  else if(H.st==='climb'){if(d<=1){wkCaught(t);return}t.lx=.25;ftext(wx(t),wy(t)-26,'hup','#e8dcc0',.8,.8);if(++H.c>=2){t.gone=1;WK.th=null;flags.thief=1;SFX.whiff();burst(TX(14),TY(WKCLIMB[1]),'#6a8a4a',14,70);wkGlove();wkAfter()}}
  else if(H.st==='out'){to(17,3);H.out=(H.out||0)+1;if(H.out>=6||t.x===17&&t.y===3){t.gone=1;WK.th=null;burst(wx(t),wy(t),'#6a8a4a',14,70);wkAfter()}}}
function wkAfter(){later(.4,()=>cartBark('tock','He has left something behind.',5))}
function wkCaught(t){WK.th={st:'held'};flags.thief=2;travel=null;turnTo(P,t.x-P.x,t.y-P.y);SFX.crit();shake(4);later(.35,()=>story([['narr','You get him by the hand. He leaves without it.'],['narr','It is a glove, striped with brown. A good deal of lantern falls out of his coat.',()=>{t.gone=1;WK.th=null;burst(wx(t),wy(t),'#6a8a4a',14,70);flags.glove=1;gainMat('scrap',2,wx(P),wy(P)-20)}]],()=>{toast('KEPT','A striped glove','gold',4);questTick()}))}
function wkTick(){if(!flags||cartOn()||state!=='play'||cur.id!=='town'||dlg)return;WK.k++;const f=WK.follow;wkWalk();WK.follow=0;if(!dlg)wkThief();return f}
