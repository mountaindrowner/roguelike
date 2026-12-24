// ================= One more passenger: Chapter One opens on the cart (STORY.md, C01.2 and the ride of C01.3) =================
// Stone, then a finger moves. A cart on its side. A thief whose brass fist takes the turn you spend, so the way past him is to
// give yours away. A chip of Turn-Stone, a missing dog, a trunk nobody came for, and the ride to Tumbledown.
// flags.cart marks a game that opened this way; flags.tut is how far along it is (the lines are TUT, in 75_tutor.js):
// 0 stone · 1 walk to the cart · 2 the brass fist · 3 pick up the glass · 4 try it · 5 find the dog · 6 talk · 7 the ride.
// The people here are NPCs like any other (scene:1), there only while this lasts. No map row is touched.
const CART_AT=[15,24],CART_LEAN=11,CART_PX=['carter','cartgirl','cartdog','cartpony','brassfist'];
const CSC={live:0,fight:null,hold:0,black:0,rain:0,n:0,wa:0,wt:0,wv:-1,d:0,path:null,over:null,wheel:null,wagon:null,z:0,bark:{}};
const cartOn=()=>!!flags&&flags.cart!=null&&!flags.tut_done;
const cartRiding=()=>cartOn()&&flags.tut===7&&CSC.live;
const cartTouch=()=>typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches,cartWaitKey=()=>cartTouch()?'tap ⏳':'press Space';
const cnpc=id=>npcs.find(n=>n.id===id&&!n.gone);
const cartBark=(who,t,life)=>{const n=NPCS.find(q=>q.id===who),nm=who==='tock'?WISP:n?n.name:'';toast(nm.toUpperCase(),t,'',life||6)};

// ---- the pictures that are only here ----
const TSTONE=mk(11,11,({R,P,L})=>{R(3,1,4,9,'#c8842a');R(2,3,7,5,'#e0a03a');R(3,2,4,6,'#ffd070');R(4,3,2,3,'#fff4c8');P(8,2,'#c8842a');P(7,2,'#e0a03a');P(6,8,'#9a5a1a');P(3,8,'#9a5a1a');P(7,5,'#7ad0f0');P(6,6,'#aee8ff')});
const RECEIPT=mk(26,30,({R,P,L})=>{R(2,1,22,28,'#d8ccac');R(3,2,20,26,'#ece2c6');R(2,24,6,5,'#c4b690');R(18,1,6,4,'#cdc09c');
  const T='#5a4a68';R(5,5,1,5,T);R(8,5,1,5,T);R(6,7,2,1,T);R(10,5,3,5,T);R(11,6,1,3,'#ece2c6');R(14,5,1,5,T);R(18,5,1,5,T);P(15,6,T);P(16,7,T);P(17,6,T);R(20,5,1,5,T);R(20,5,3,1,T);R(20,7,2,1,T);R(20,9,3,1,T);
  R(5,12,18,1,T);R(5,14,17,1,T);for(const x of[4,11,18]){R(x,18,5,5,T);R(x+1,19,3,3,'#ece2c6')}});
const BLANK1=mk(1,1,()=>{});
SPEAK.wisp0={name:'Somebody, very close',img:()=>TOCKP,tint:'#9cf'};SPEAK.receipt={name:'',img:()=>RECEIPT};
Object.assign(PX_NPC,{driver:'carter',girl:'cartgirl',cdog:'cartdog',pony:'cartpony',thief:'brassfist',thief2:'bandit',thief3:'slinger',rider1:'villager1',rider2:'villager2',cvale:'vale'});

// ---- who is there, and what they say if you ask ----
const cartSay=(...a)=>({start:'a',a:{t:pick(a)}}),cartStep=()=>flags.tut;
const cartNpc=(id,name,at,face,talk,o)=>Object.assign({id,name,map:'road',scene:1,still:1,face,when:()=>cartOn(),at:()=>at,x:at[0],y:at[1],spr:()=>BLANK1,talk:()=>talk()},o||{});
NPCS.push(
 cartNpc('driver','The driver',[17,26],-1,()=>cartStep()===7?cartSay('Walk with us. We only roll when you do.','You can put a hand on the rail. She won\'t mind.'):cartStep()===5?cartSay('He rides up front with me. Under me, mostly.'):cartSay('They left the silver. They took the vegetables, and a box of brass tags. You tell me.')),
 cartNpc('girl','The girl',[15,24],-1,()=>cartStep()===7?cartSay('We\'re nearly there. We\'ve been nearly there for a week.'):cartSay('He was looking at you. So I went round.')),
 cartNpc('rider1','A passenger',[19,22],-1,()=>cartSay('I was hiding. I\'m very good at it.')),
 cartNpc('rider2','A passenger',[21,24],-1,()=>cartSay('Somebody has trodden on an onion. I\'m not saying it was me.')),
 cartNpc('pony','The pony',[20,26],1,()=>({start:'a',a:{who:'narr',t:'The pony has been eating the whole time.'}})),
 cartNpc('thief','The brass fist',[14,24],-1,()=>cartSay('...')),
 cartNpc('thief2','A thief',[17,22],-1,()=>cartSay('...')),
 cartNpc('thief3','A thief',[18,24],-1,()=>cartSay('...')),
 cartNpc('cdog','The dog',CART_AT,1,()=>({start:'a',a:{who:'narr',t:'He would like you to know he was here the entire time.'}})),
 cartNpc('cvale','Vale',CART_AT,1,()=>cartSay('I was hired to guard it. It has been guarded.')));
// Vale is in the cart until the cart gets there
{const v=NPCS.find(n=>n.id==='vale'),w=v.when;v.when=()=>!cartOn()&&(!w||w())}

// ---- what clicking says ----
Object.assign(FL,{
 cartover:{n:'Overturned Cart',d:()=>flags.tut===5?'Something under the driver\'s seat is snoring.':'On its side, one wheel in the air. It turns when you do.',renew:1,
  acts:[{n:'Look under the seat',r:'safe',f:()=>{if(flags.tut===5){later(.05,cartDog);return'...'}return'Splinters, straw, and somebody\'s good hat.'}}]},
 cartspill:{n:'What the Thieves Left',d:'A trunk, a split sack, and a lot of little purple onions.',acts:[{n:'Pick out the useful bits',r:'safe',f:o=>{gainMat('scrap',2,TX(o.tx),TY(o.ty)-20);return'Nails, a hinge, half a gear.'}}]}});

// ---- setting the scene, on arriving or on loading a save in the middle of it ----
function cartProp(kind,tx,ty,o){const p=Object.assign({kind,m3k:kind,tx,ty,x:TX(tx),y:FY(ty)+1,ph:0,pid:'p'+kind,solid:1,m3o:{v:0}},o||{});if(!p.img)p.img=()=>CART;if(ms('road').used[p.pid])p.used=1;props.push(p);return p}
const cartDrop=(...L)=>{props=props.filter(p=>!L.includes(p))};
function cartStage(){Object.assign(CSC,{live:0,fight:null,n:0,path:null,over:null,wheel:null,wagon:null,wv:-1,bark:{}});
  if(!flags||flags.cart==null||state==='title')return;// games from before this keep the old wreck
  const old=props.find(p=>p.kind==='cart');if(old)cartDrop(old);
  CSC.spill=cartProp('cartspill',CART_AT[0],CART_AT[1],{y:FY(CART_AT[1])+3,img:()=>S.pile||CART});if(!cartOn())return;
  CSC.live=1;CSC.rain=1;if(flags.tut===2||flags.tut===0&&flags.prologue)flags.tut=1;if(flags.tut===6)flags.tut=5;
  const gone=(...a)=>{for(const id of a){const n=npcs.find(q=>q.id===id);if(n)n.gone=1}},c=n=>npcs.find(q=>q.id===n);
  if(flags.tut>=3)gone('thief','thief2','thief3');
  if(flags.tut===7){cartBoard();return}
  CSC.spill.kind='spill';CSC.spill.x+=40;CSC.spill.y+=6;gone('cdog','cvale');
  CSC.over=cartProp('cartover',CART_AT[0],CART_AT[1],{m3k:'wagonover',x:TX(CART_AT[0])+CART_LEAN});CSC.wheel=cartProp('cartover',CART_AT[0],CART_AT[1],{m3k:'wagonwheel',x:TX(CART_AT[0])+CART_LEAN,img:()=>BLANK1,pid:'pcartw',fy:CART_AT[1]+.02});
  const g=c('girl');g.zk=FY(CART_AT[1])-.31;g.lift=24;g.nudge=20;if(flags.tut>=3)cartGirlDown();
  for(const id of['driver','rider1','rider2']){const n=c(id);turnTo(n,-1,1)}turnTo(c('pony'),1,1);
  if(flags.tut===3&&!flags.turnstone)cartChip()}
function cartGirlDown(){const g=cnpc('girl');if(!g)return;g.lift=g.nudge=0;g.zk=null;g.x=g.rx=15;g.y=g.ry=25;turnTo(g,-1,1)}
function cartChip(){const s=[[14,25],[13,24],[14,24],[13,26]].find(([x,y])=>!solid(x,y)&&!entAt(x,y)&&!itemAt(x,y))||freeNear(14,25);if(!s)return;items.push({k:'key',id:'turnstone',n:'A chip of sun-fired glass',x:s[0],y:s[1]});CSC.chip=s;
  burst(TX(s[0]),TY(s[1]),'#ffd070',18,70);ring(TX(s[0]),TY(s[1]),'#ffd070',26);SFX.chest&&SFX.coin(4)}

// ---- waking: he asks, and leaves a silence, and this time somebody answers ----
function cartWake(){later(1.4,()=>{if(cartOn()&&flags.tut===0)openDlg({id:'wisp0',name:'',talk:()=>({start:'a',a:{who:'wisp0',t:'I can go, if you like.',go:'b'},b:{who:'wisp0',t:'Or I could stay.',go:'c'},c:{who:'narr',t:'. . .',o:[['Move a finger',()=>{later(.25,cartFinger);return null}]]}})},null)})}
function cartFinger(){const h=leader();CSC.hold=0;h.wake=T-1.25;delete h.wk1;delete h.wk2;SFX.bump();shake(1.5);
  later(2.6,()=>{cutscene=null;showHud(true);hud();story([['narr','Stone. Then a crack of light. Then breath.'],['tock','You MOVED!'],['tock','You\'re the first I\'ve ever seen come BACK.'],['you','Where are the others?'],['tock','Who?'],
   ['narr','There were three. It was too bright to see. You reach for your own name, and that has gone too.'],['tock','I\'m '+WISP+'. Mostly I ask people things, and wait.']],
   ()=>{bigText('The Petal Road','#ffd877','South of Tumbledown');tutSet(1)})})}

// ---- the world takes its turn when you take yours ----
function cartTick(){if(!CSC.live||!cartOn()||dlg)return;const L=leader(),s=flags.tut,k=++CSC.n;
  if(s<6){CSC.wt+=Math.PI/2;cartCreak()}
  if(s===1){for(const id of['thief','thief2','thief3']){const n=cnpc(id);if(n){if(k===1||id==='thief')turnTo(n,L.x-n.x,L.y-n.y)}}
    // the other two go on emptying the cart, a step for each of yours
    const b=cnpc('thief3');if(b&&k>1){const x=k%2?18:19;if(!entAt(x,24)){turnTo(b,x-b.x,0);b.x=x}}
    if(k===1)later(.35,()=>cartBark('tock','You step, and it all steps. You stop, and it stops. Except the rain.',8));
    if(cheb(L.x,L.y,14,24)<=2||cheb(L.x,L.y,15,24)<=2){travel=null;later(.15,cartFight)}}
  else if(s===3&&flags.turnstone)cartGlass();
  else if(s===5&&k%3===0)cartSnore();
  else if(s===7)cartRoll()}
function cartSnore(){ftext(TX(15)+6,TY(24)-16,'z','#dfe8ff',1.1,1.4);later(.35,()=>ftext(TX(15)+11,TY(24)-22,'Z','#dfe8ff',1.3,1.4));tone(90,.5,'sine',.03,70)}
function cartCreak(){noise(.07,.05,700,.01);tone(210+fr()*40,.11,'triangle',.025,150);later(.09,()=>tone(170,.08,'triangle',.02,120))}

// ================= the brass fist: whatever you spend, he takes. So give it away =================
// The first fight and the last one in the story are won the same way. Nobody can be hurt in this one.
function cartFight(){if(CSC.fight||flags.tut!==1||!cartOn())return;$('toasts').innerHTML='';const th=cnpc('thief'),g=cnpc('girl');if(!th||!g)return;turnTo(th,P.x-th.x,P.y-th.y);turnTo(g,-1,1);
  CSC.fight={n:0,busy:0,ord:cartTurns(['you','thief','girl','you','thief','girl'])};combat=true;targeting=null;travel=null;flags.tut=2;$('order').dataset.sig='';hideInfo();
  SFX.warn();shake(3);bigText('THE BRASS FIST','#ffb040','It closes when you move');renderQuestHud();hud()}
let cartTid=0;const cartTurns=L=>L.map(k=>({k,id:++cartTid}));
// everything the player can do in this fight comes through here
function cartTurn(dx,dy){const F=CSC.fight;if(!F||F.busy||dlg||modal)return false;lastAct=performance.now();travel=null;
  if(dx===0&&dy===0){cartYield();return false}
  F.busy=1;F.n++;if(typeof dx!=='number'||typeof dy!=='number'){dx=Math.sign(14-P.x);dy=dx?0:-1}
  const th=cnpc('thief'),me=P;turnTo(me,dx,dy);swing(th,me.x-th.x,me.y-th.y,.12,3);tone(520,.25,'sine',.05,130);
  later(.2,()=>{shake(4);flash('#7ae8ff',.22);SFX.slam();ring(wx(th),wy(th)-8,'#7ae8ff',46,3);burst(wx(th),wy(th)-10,'#7ae8ff',18,90,-20);me.lx=dx*.42;me.ly=dy*.42;
    // your place in the line turns into his
    F.ord[0].k='thief';F.ord[0].hot=1;renderOrder();ftext(wx(me),wy(me)-30,'TURN TAKEN','#7ae8ff',1,1.3)});
  later(.42,()=>{SFX.step('dirt',1);burst(wx(me),wy(me)+2,'#6a5038',9,45,160)});
  later(1.15,()=>{F.ord.shift();F.ord=[...cartTurns(['you']),...F.ord.filter(o=>o.k!=='you'),...cartTurns(['you'])].slice(0,6);renderOrder();F.busy=0;
    if(F.n===1)story([['narr','You watch your own boot plant itself in the mud. That step was his.'],['narr','On the cart behind him, a girl is leaning out with the butt of a whip.'],['girl','Psst. Me first.']],()=>{renderQuestHud();hud()});
    else if(F.n===2||F.n===5)toast('NEXT',tutText(),'gold',9)})}
// Wait: she goes up a place in the line, and you down one
function cartYield(){const F=CSC.fight;F.busy=1;P.still=1;SFX.tick();ftext(wx(P),wy(P)-22,'wait','#e8dcc0',.9,.9);const th=cnpc('thief'),g=cnpc('girl');
  const i=F.ord.findIndex(o=>o.k==='girl');if(i>0){const[o]=F.ord.splice(i,1);o.hot=1;F.ord.unshift(o)}renderOrder();
  later(.75,()=>{turnTo(g,-1,0);swing(g,-1,.4,.35,3);SFX.whiff()});
  later(1.02,()=>{SFX.crit();hitstop(.09);shake(6);flash('#ffe8b0',.3);ftext(wx(th),wy(th)-32,'CLICK','#ffd23a',1.2,1.2);th.flash=.2;th.lx=-.25;ring(wx(th),wy(th)-8,'#ffd23a',54,4);burst(wx(th),wy(th)-10,'#ffd070',34,150,120);burst(wx(th),wy(th)-10,'#7ae8ff',20,110,-30)});
  later(1.75,()=>story([['narr','She hooks the clasp from behind. The brass fist opens.'],['thief','My HAND! Leave it! Leave it, GO!']],cartRout))}
function cartRout(){combat=false;CSC.fight=null;$('order').style.display='none';document.body.classList.remove('fighting');cutscene='cart';hud();
  const D=bfs(30,26);['thief','thief2','thief3'].forEach((id,q)=>{const n=cnpc(id);if(!n)return;for(let i=0;i<17;i++)later(.12*i+q*.09,()=>{if(n.gone)return;
    let b=null,v=D[n.y][n.x];for(const[dx,dy]of D4){const x=n.x+dx,y=n.y+dy;if(inb(x,y)&&D[y][x]<v&&!npcAt(x,y)&&!heroAt(x,y)){v=D[y][x];b=[dx,dy]}}
    if(b){turnTo(n,b[0],b[1]);n.x+=b[0];n.y+=b[1];if(i%3===q)SFX.step('grass',i&1)}if(i===16){n.gone=1}})});
  SFX.win();$('toasts').innerHTML='';later(.7,()=>{cartGirlDown();cartChip()});later(1.5,()=>{cutscene=null;tutSet(3);hud()})}
// the line of turns at the top, for this fight: portraits slide to their new places
function cartOrder(e){const F=CSC.fight,sig='c'+F.ord.map(o=>o.k+o.id+(o.hot||'')).join('|');if(e.dataset.sig===sig)return;const was={};e.querySelectorAll('canvas').forEach(c=>was[c.dataset.t]=c.getBoundingClientRect().left);e.dataset.sig=sig;
  e.innerHTML='<small>NEXT</small>'+F.ord.map((o,i)=>'<canvas width="26" height="26" data-t="'+o.id+'" class="'+(o.k==='thief'?'m':'h')+(i===0?' now':'')+'"></canvas>').join('');
  e.querySelectorAll('canvas').forEach((c,i)=>{const o=F.ord[i],img=o.k==='you'?hsprOf(P):npcSpeak(o.k).img();drawPortrait(c,img,o.k==='thief'?'#a22':o.k==='girl'?'#c84':null);
    if(!c.animate)return;const w=was[c.dataset.t],x=c.getBoundingClientRect().left;if(w!=null&&Math.abs(w-x)>2)c.animate([{transform:'translateX('+(w-x)+'px) scale(1.15)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
    if(o.hot){c.animate([{filter:'brightness(3)'},{filter:'none'}],{duration:700});o.hot=0;e.dataset.sig='c'+F.ord.map(o=>o.k+o.id+(o.hot||'')).join('|')}})}

// ================= the glass, the count, the dog =================
function cartGlass(){flags.tut=4;story([['tock','Turn-Stone. A chip of the old sundial.'],['narr','The last thing you did is moving in the glass.'],['tock','Tip it back, and you can take that one thing back. Then it goes dark until you sleep.']],
  ()=>{tutStone();undoSnap=null;SFX.level();bigText('TURN-STONE','#9cf',(matchMedia('(pointer:coarse)').matches?'⌛ takes':'U takes')+' back your last action. One charge.');toast('NEXT',tutText(),'gold',4);renderQuestHud();hud()})}
function cartUndone(){flags.tut=6;for(const n of npcs)if(/^thief/.test(n.id))n.gone=1;later(.9,()=>story([['narr','You look for the hand you lost in the light. The glass shows you your boot.'],['narr','You count the people by the cart. Then you count them again.'],['you','We\'re missing one.'],['driver','That\'s a dog.'],
   ['you','Did he get on with you?'],['driver','Yes.'],['you','Then we\'re missing one.']],()=>{flags.tut=5;toast('NEXT',tutText(),'gold',4);renderQuestHud();later(.6,cartSnore)}))}
function cartDog(){if(flags.tut!==5||!cartOn()||dlg)return;flags.tut=6;hideInfo();const d=npcs.find(n=>n.id==='cdog'),s=[[14,24],[14,25],[16,24],[16,25],[15,25],[15,23]].find(([x,y])=>!solid(x,y)&&!entAt(x,y))||freeNear(P.x,P.y)||[P.x,P.y];
  d.gone=0;d.x=d.rx=s[0];d.y=d.ry=s[1];d.clip='wait1';d.face=-1;SFX.perk&&SFX.perk(1);
  story([['narr','He is asleep under the driver\'s seat. He has missed the whole thing.'],['girl','There you are.',()=>{d.clip=null;turnTo(d,P.x-d.x||-1,1);burst(wx(d),wy(d)-10,'#ffb0c0',8,40,-30);cartBeside()}]],cartHand)}
function cartBeside(){const g=cnpc('girl');if(!g||cheb(g.x,g.y,P.x,P.y)<=1){if(g)turnTo(g,P.x-g.x,P.y-g.y);return}const s=freeNear(P.x,P.y);if(s){g.x=s[0];g.y=s[1]}turnTo(g,P.x-g.x,P.y-g.y)}
function cartHand(){const def={id:'narr',name:'',talk:()=>({start:'a',a:{who:'narr',t:'The girl puts the end of the whip into your shaking hand. She keeps hold of hers.',o:[['Hold on a while','h'],['Let go','l']]},
   h:{who:'narr',t:'You can let go whenever you like. Nobody says anything about it.',do:()=>{flags.heldOn=1},o:[['Let go','l']]},
   l:{who:'driver',t:'There\'s a trunk here nobody came back for. Take what fits. Can\'t have you walking into town like that.',go:'m'},
   m:{who:'driver',t:'So. Where do you want dropping?',go:'n'},n:{who:'narr',t:'You start to give an address. You can feel the shape of the first word.',go:'p'},p:{who:'you',t:'Wherever you\'re taking the others.'}})};
  openDlg(def,null,()=>{cutscene='cart';tutDress();later(2.3,()=>{fadeT=1;fadeFn=cartOff})})}

// ================= the ride: the cart rolls when you walk =================
// The way is found once, along the road from the wreck to the north gate; its corners are rounded so the cart swings through them.
function cartWay(){const from=[15,23],to=[22,6],W=new Map(pathTiles.map(p=>[p[0]+','+p[1],1])),D=grid(1e9),Q=[[0,...from]],prev={};D[from[1]][from[0]]=0;
  while(Q.length){let b=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[b][0])b=i;const[d,x,y]=Q.splice(b,1)[0];if(x===to[0]&&y===to[1])break;if(d>D[y][x])continue;
    for(const[dx,dy]of D4){const a=x+dx,c=y+dy;if(!inb(a,c)||solid(a,c))continue;const e=d+(W.has(a+','+c)?1:3.5);if(e<D[c][a]){D[c][a]=e;prev[a+','+c]=[x,y];Q.push([e,a,c])}}}
  const R=[];let p=to;while(p){R.unshift(p);p=prev[p[0]+','+p[1]]}
  let L=[[12,28],[12,27],[13,26],[14,25],[14,24],...R,[22,5],[22,4],[22,3],[22,2],[22,1],[22,0]].map(q=>q.slice());
  for(let n=0;n<2;n++)L=L.map((q,i)=>i&&i<L.length-1?[(L[i-1][0]+q[0]*2+L[i+1][0])/4,(L[i-1][1]+q[1]*2+L[i+1][1])/4]:q);
  return{L,s0:5,end:4+R.length-1}}
const cartPos=d=>{const L=CSC.path.L,q=clamp(d+CSC.path.s0,0,L.length-1.001),i=Math.floor(q),f=q-i;return[L[i][0]+(L[i+1][0]-L[i][0])*f,L[i][1]+(L[i+1][1]-L[i][1])*f]};
const CART_RIDE={driver:[.74,0,21,9],rider1:[-.02,-.27,19,12],rider2:[-.14,.27,19,12],girl:[-.88,0,8,0]};// along, across, how high, how much the side hides. The girl sits on the tailboard, facing back
function cartBoard(){flags.tut=7;CSC.path=cartWay();if(flags.cartS==null)flags.cartS=0;CSC.d=flags.cartS;CSC.spill.kind='cartspill';CSC.spill.x=TX(CART_AT[0]);CSC.spill.y=FY(CART_AT[1])+1;
  CSC.wagon=cartProp('ccart',0,0,{m3k:'wagon',solid:0});for(const n of npcs){if(!n.def.scene||n.gone)continue;n.zk=null;n.lift=n.nudge=0;n.clip=null}cartPlace(1)}
function cartOff(){cartDrop(CSC.over,CSC.wheel);CSC.over=CSC.wheel=null;for(const id of['cdog','cvale']){const n=npcs.find(q=>q.id===id);if(n)n.gone=0}flags.cartS=0;cartBoard();
  const L=leader(),s=[[13,24],[14,26],[13,25],[13,26]].find(([x,y])=>!solid(x,y)&&!entAt(x,y));if(s){L.x=L.rx=s[0];L.y=L.ry=s[1]}turnTo(L,1,-1);cutscene=null;fov();hud();SFX.slam();
  later(.9,()=>story([['narr','When they set the cart back on its wheels, a guard falls out.'],['driver','What were you doing in there with the luggage?'],['cvale','Protecting it.'],['driver','From what?'],['narr','The guard looks into the ditch.'],['cvale','Damp.']],
    ()=>{toast('NEXT',tutText(),'gold',5);renderQuestHud();autoSave()}))}
// where everyone sits, every frame
function cartPlace(jump){const W=CSC.wagon;if(!W)return;const d=CSC.d,a=cartPos(d-.7),b=cartPos(d+.7),c=cartPos(d);let hx=b[0]-a[0],hy=b[1]-a[1];const l=Math.hypot(hx,hy)||1;hx/=l;hy/=l;CSC.hx=hx;CSC.hy=hy;
  W.tx=clamp(Math.round(c[0]),0,MW-1);W.ty=clamp(Math.round(c[1]),0,MH-1);W.fy=c[1];W.x=c[0]*TW+TW/2;W.y=c[1]*TH+TH/2;const v=((Math.floor(d*TW/WG.R*18/Math.PI)%6)+6)%6,rot=Math.atan2(-hy,hx);
  if(W.m3M===undefined||W.m3o.v!==v||Math.abs(W.m3o.rot-rot)>.004||Math.abs((W.ox||0)-W.x)+Math.abs((W.oy||0)-W.y)>.02){W.m3o={v,rot};W.m3M=undefined;W._id=0;W.ox=W.x;W.oy=W.y}
  const put=(n,x,y,fx,fy)=>{n.rx=x;n.ry=y;n.x=clamp(Math.round(x),0,MW-1);n.y=clamp(Math.round(y),0,MH-1);const o=Math.round(Math.atan2(fy,fx)*4/Math.PI);if(o!==n._oct||jump){n._oct=o;turnTo(n,Math.abs(fx)<.3?0:fx,Math.abs(fy)<.3?0:fy)}};
  let i=0;for(const id in CART_RIDE){const n=cnpc(id);if(!n)continue;const[f,s,h,cut]=CART_RIDE[id];put(n,c[0]+hx*f-hy*s,c[1]+hy*f+hx*s,id==='girl'?-hx:hx,id==='girl'?-hy:id==='driver'?hy:1);n.lift=h+(CSC.mov?Math.sin(T*13+i)*.6:0);n.cut=cut;n._prx=n.rx;n._pry=n.ry;n.zk=FY(c[1])-.1+(hy*f+hx*s)*.1;i++}
  const p=cnpc('pony');if(p){const q=cartPos(d+2.05),r=cartPos(d+2.6);put(p,q[0],q[1],r[0]-q[0],r[1]-q[1])}
  for(const[id,k]of[['cvale',3.4],['cdog',-1.9]]){const n=cnpc(id);if(!n)continue;const q=cartPos(d+k),r=cartPos(d+k+.6);put(n,q[0]+(id==='cdog'?.25:0),q[1],r[0]-q[0],r[1]-q[1])}}
const CART_BEATS=[[5,()=>story([['narr','Your hand keeps going to your hip, where a leather case ought to be.'],['receipt','There is a damp receipt in your coat. An order for four breakfasts.'],['narr','One of them will want the heel of the loaf. You are quite certain of it.'],['receipt','On the back you draw three empty squares, one for each person in the light. Over them you write HOME. You underline it twice.'],['narr','You fold it into your glove.']],()=>{flags.receipt=1;toast('KEPT','A damp receipt','gold',4)})],
  [12,()=>cartBark('driver','That shouting is Dunnet, at the mill. He says it\'s rats. It\'s always rats.',7)],
  [19,()=>cartBark('girl','They left the silver. They took the onions and a box of brass tags.',7)],
  [23,()=>story([['narr','Something is stuck in the wheel: a stray brass tag, with a pear on it.'],['tock','The little holes say which house has the watch.']],wkTag)]];
function cartRoll(){const L=leader(),c=cartPos(flags.cartS),q=cartPos(flags.cartS+3),q2=cartPos(flags.cartS+4.4),far=Math.max(Math.abs(L.x-c[0]),Math.abs(L.y-c[1])),ahead=L.y<c[1]-.5;
  if(flags.cartS>=CSC.path.end){if(far<=6)cartArrive();return}
  if(far>7&&!ahead){if(!CSC.bark.wait||CSC.n-CSC.bark.wait>12){CSC.bark.wait=CSC.n;cartBark('driver','No hurry. We\'ll wait.')}return}
  if([q,q2].some(v=>L.x===Math.round(v[0])&&L.y===Math.round(v[1])))return;// the pony will not walk over you
  flags.cartS++;if(flags.cartS%3===0){cartCreak();noise(.03,.03,300)}
  for(const[at,fn]of CART_BEATS)if(at===flags.cartS)later(.3,fn);if(flags.cartS>=CSC.path.end)later(.4,cartArrive)}
function cartArrive(){if(!cartRiding()||CSC.arr)return;if(dlg){later(.5,cartArrive);return}CSC.arr=1;travel=null;cutscene='cart';$('toasts').innerHTML='';
  story([['driver','Tumbledown. Mind the king.']],()=>{bigText('THE STOPPED HOUR','#ffd23a','','CHAPTER ONE');SFX.level();later(3,()=>{goMap('town','south');const go=fadeFn;fadeFn=()=>{flags.tut_done=1;if(qs.main==null)qs.main=0;cartClear();go();questTick()}})})}
// walking into anyone who rides or walks with the cart is only waiting for them to move on
const cartInWay=n=>!!n&&!!n.def.scene&&cartRiding()||wkInWay(n);
function cartBump(dx,dy){if(!cartRiding())return wkBump(dx,dy);turnTo(P,dx,dy);const s0=flags.cartS;P.still=1;spend(100);if(flags.cartS===s0&&!CSC.arr)cartBark('driver','After you.');return flags.cartS!==s0}
// saves from before the cart was the way in: whoever was still on the old rails is dressed and let go
function cartMigrate(){if(flags.cart!=null||flags.tut_done||flags.tut==null)return;tutDress(1);tutStone();flags.tut_done=1;if(flags.cellar_done)flags.knot_seen=2;else if(flags.tut>=6)flags.knot_seen=1}

// ================= every frame =================
function cartClear(){Object.assign(CSC,{live:0,fight:null,hold:0,black:0,rain:0,arr:0});const h=leader();if(h)delete h.wake;if(cutscene==='cart'||cutscene==='wake')cutscene=null;if(state==='play')showHud(true);
  if(cur&&cur.id==='road'){for(const n of npcs)if(n.def.scene)n.gone=1;cartDrop(CSC.over,CSC.wheel,CSC.wagon)}CSC.over=CSC.wheel=CSC.wagon=null}
function cartFrame(dt){if(!CSC.live)return;if(!cartOn()||state!=='play'||cur.id!=='road'){cartClear();return}
  const h=leader(),s=flags.tut;if(CSC.hold&&h)h.wake=T;
  if(CSC.black>0)CSC.black=Math.max(0,CSC.black-dt/(CSC.black>.7?7:3.2));
  const rt=s<7?1:clamp(1-(flags.cartS-4)/7,0,1);CSC.rain+=(rt-CSC.rain)*Math.min(1,dt*.8);
  if(CSC.wheel){CSC.wa+=(CSC.wt-CSC.wa)*Math.min(1,dt*9);const v=((Math.round(CSC.wa*12/Math.PI)%24)+24)%24;if(v!==CSC.wv){CSC.wv=v;const w=CSC.wheel;w.m3o={v};w.m3M=undefined;w._id=0}}
  if(CSC.wagon){const g=flags.cartS-CSC.d,m=Math.sign(g)*Math.min(Math.abs(g),dt*(2.2+Math.abs(g)*4.5));CSC.mov=Math.abs(g)>.02;CSC.d+=m;cartPlace()}
  if(CSC.chip&&s===3&&items.some(i=>i.id==='turnstone')&&(CSC.z-=dt)<0){CSC.z=.5;burst(TX(CSC.chip[0]),TY(CSC.chip[1])-4,'#ffe8a0',3,26,-40,1.4,.7)}
  // rain on the ground
  if(CSC.rain>.05&&parts.length<260){const vw=cw/SC,vh=ch/SC;for(let n=CSC.rain*dt*170;n>0;n--){if(n<1&&fr()>n)break;const x=camX+(fr()-.5)*vw,y=camY+(fr()-.55)*vh;parts.push({x,y,vx:0,vy:-9,g:60,c:'rgba(205,225,245,.75)',s:1,t:0,life:.16})}}}
// the cart's shadow on the road
function cartShade(){const W=CSC.wagon;if(!CSC.live||!W)return;ctx.save();ctx.translate(W.x,W.y+2);ctx.rotate(Math.atan2(CSC.hy*.6,CSC.hx));ctx.fillStyle='rgba(8,10,20,.34)';ctx.beginPath();ctx.ellipse(0,0,25,11,0,0,6.283);ctx.fill();ctx.restore()}
// rain falls whether you move or not: two sheets of streaks sliding over the view
let cartWet=null;
function cartScreen(){if(!CSC.live)return;const r=CSC.rain;
  if(r>.02){if(!cartWet){cartWet=[[26,7,.5],[40,4,.34]].map(([n,l,a],q)=>{const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),R=rng(77+q);g.fillStyle='rgba(206,224,246,'+a+')';for(let i=0;i<n;i++){const x=R()*160|0,y=R()*160|0,L=l+(R()*l|0);for(let k=0;k<L;k++)g.fillRect((x-(k>>2)+160)%160,(y+k)%160,1,1)}return c})}
    ctx.globalAlpha=r*.2;ctx.fillStyle='#1c2a44';ctx.fillRect(0,0,cw,ch);ctx.imageSmoothingEnabled=false;
    cartWet.forEach((im,q)=>{const k=Math.max(1,Math.round(SC*(q?.45:.7))),S=160*k,v=q?430:640,oy=Math.floor(T*v*k/2)%S,ox=-Math.floor(T*v*k/8)%S;ctx.globalAlpha=r*(q?.55:.8);for(let y=oy-S;y<ch;y+=S)for(let x=ox;x<cw;x+=S)ctx.drawImage(im,x,y,S,S)});ctx.globalAlpha=1}
  if(CSC.black>0){ctx.globalAlpha=Math.min(1,CSC.black*1.35);ctx.fillStyle='#000';ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1}}
