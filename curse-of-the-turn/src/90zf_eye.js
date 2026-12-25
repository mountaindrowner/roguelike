// ================= Something enormous (C05.2): the well, the eye, Frostbell =================
// Bringing the lantern to Tess, by the tower, starts it. Nothing in the town's rows is changed.
//   flags.hour_taken  the claw has the Hour-Stone · flags.feast_done the night is over (the end of Act I's first chapter)
//   flags.gcake       a ginger cake from Nell, in two halves · flags.brass he has written down the watchman's favour ("bring the brass")
const LW={well:[19,11],hero:[19,12],tess:[18,11],nell:[20,12],watch:[21,12],relief:[22,12],girl:[22,13],walk:[[21,13],[20,14],[20,16],[21,19],[22,21],[22,27]],
  trough:[30,23],car:[[24,23],[29,23]],carEnd:[[28,23],[29,24]],baker:[27,20],dough:[26,20],bucket:[25,22],street:[26,20.5]};
const LWS={inset:null,iv:0,mode:'',t:0,lamp:null,loop:0,cam:null,car:null,knead:0,pupil:1};
const lwAfter=()=>!!flags&&!!flags.hour_taken&&!!flags.feast_done;

// ---------- what you see when you look down the well ----------
function lwInset(mode){LWS.mode=mode||'';if(!mode){if(LWS.inset){LWS.inset.remove();LWS.inset=null}if(LWS.iv){clearInterval(LWS.iv);LWS.iv=0}return}
  if(!LWS.inset){const c=document.createElement('canvas');c.width=c.height=96;c.id='lwinset';c.style.cssText='position:fixed;left:50%;top:13%;transform:translateX(-50%);z-index:40;width:min(264px,56vw);height:min(264px,56vw);image-rendering:pixelated;border-radius:50%;box-shadow:0 0 0 5px #4a4238,0 0 0 9px #2a2622,0 0 0 11px #6a6052,0 14px 40px rgba(0,0,0,.7);pointer-events:none;opacity:0;transition:opacity .4s';
    document.body.appendChild(c);LWS.inset=c;requestAnimationFrame(()=>c.style.opacity=1);LWS.t=0;LWS.iv=setInterval(lwInsetDraw,90)}
  LWS.mt=0;lwInsetDraw()}
function lwInsetDraw(){const c=LWS.inset;if(!c)return;const g=c.getContext('2d'),m=LWS.mode,R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x|0,y|0,w,h)};LWS.t+=.09;LWS.mt=(LWS.mt||0)+.09;const t=LWS.t,mt=LWS.mt;
  if(m==='claw'){// through the bottom of the cradle: a furnace, and a claw closing
    for(let y=0;y<96;y++)for(let x=0;x<96;x+=2){const d=Math.hypot(x-48,y-50),f=Math.sin(x*.21+t*5)+Math.sin(y*.17-t*6);R(x,y,2,1,d<14+f*2?'#fff4c8':d<26+f*3?'#ffc040':d<40+f*4?'#f07818':d<52?'#a83008':'#4a1004')}
    const k=Math.min(1,mt/.9);for(const a of[-1.9,-.6,.6,1.9]){const bx=48+Math.cos(a-1.57)*52,by=50+Math.sin(a-1.57)*52;for(let i=0;i<22;i++){const u=i/21,px=bx+(48-bx)*u*(.55+.33*k)+Math.sin(u*3)*6*(a>0?1:-1),py=by+(50-by)*u*(.55+.33*k),w=7-u*5;R(px-w/2,py-w/2,Math.ceil(w),Math.ceil(w),'#160806')}}
    R(45,47,6,6,'#fffbe0');R(46,46,4,8,'#fffbe0');R(44,48,8,4,'#ffe890');return}
  // black water, and the lanterns the wrong way up
  for(let y=0;y<96;y++)R(0,y,96,1,y%7===((t*3|0)%7)?'#0c1820':'#081018');
  for(let i=0;i<5;i++){const y=14+i*17+Math.sin(t+i)*1.5;R(8+i*3,y,80-i*6,1,'#122430')}
  const L=[];for(let r=0;r<3;r++)for(let i=0;i<4+(r%2);i++)L.push([16+i*(r%2?15:19)+(r%2?0:4),22+r*24,r]);
  const one=L[7];
  for(const l of L){const out=(m==='row'&&l[2]===1&&mt>.3)||((m==='one'||m==='eye')&&l!==one);const x=l[0]+Math.sin(t*1.3+l[1])*1.2,y=l[1];
    if(out){if(mt<1.2&&l!==one)R(x+2,y-3-mt*6,1,2,'#4a4a50');continue}
    if(m==='eye'&&l===one){const k=Math.min(1,mt/1.4),w=Math.max(1,Math.round(5-4*k));for(let yy=-7;yy<=7;yy++)for(let xx=-9;xx<=9;xx++){const d=Math.hypot(xx/9,yy/7);if(d<1)R(x+2+xx,y+yy,1,1,d>.85?'#5a1204':d>.55?'#e8600c':'#ffb030')}R(x+2-(w>>1),y-6,w,13,'#120402');R(x-1,y-3,1,1,'#fff0c0');continue}
    const f=Math.sin(t*9+l[0])>.6?1:0;R(x,y,5,1,'#5a3a14');R(x,y+1,5,6,'#f0a030');R(x+1,y+2,3,4,f?'#fff0a8':'#ffd860');R(x,y+7,5,1,'#5a3a14');R(x+2,y+8,1,3,'#3a2a14');
    for(let k=1;k<5;k++)R(x+1+Math.sin(t*4+k)*1.5,y-k*2,3,1,k<3?'#7a5418':'#3a2a10')}}

// ---------- the eye over the tower ----------
const lwIris=(()=>{let c;return()=>{if(c)return c;c=document.createElement('canvas');c.width=c.height=80;const g=c.getContext('2d'),R=rng(4242);
  for(let y=0;y<80;y++)for(let x=0;x<80;x++){const dx=x-39.5,dy=y-39.5,d=Math.hypot(dx,dy)/39.5;if(d>1)continue;const a=Math.atan2(dy,dx),st=Math.sin(a*23+Math.sin(a*7)*2)*.5+.5,st2=Math.sin(a*61)*.5+.5;
    let col=d>.93?'#2a0602':d>.82?'#7a1c04':d>.55?(st>.6?'#e85a0c':st2>.7?'#c8440a':'#a83408'):d>.3?(st>.5?'#ffa020':'#f07c10'):(st2>.5?'#ffd048':'#ffb828');if(R()<.04)col='#ffe070';g.fillStyle=col;g.fillRect(x,y,1,1)}return c}})();
drawEye=function(){const k=Math.min(1,eyeT/1.6),e=k*k*(3-2*k),op=Math.min(1,eyeT*.9),W=Math.min(cw*.62,ch*1.1),cx=cw/2,cy=ch*.2;if(eyeT<60)eyeT+=1/60;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=op*.9;const g=ctx.createRadialGradient(cx,cy,W*.05,cx,cy,W*.95);g.addColorStop(0,'rgba(255,96,20,.55)');g.addColorStop(.5,'rgba(150,20,0,.28)');g.addColorStop(1,'rgba(60,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
  const o=document.createElement('canvas');o.width=220;o.height=96;const q=o.getContext('2d');q.imageSmoothingEnabled=false;const hh=Math.max(1,44*e);
  // the lids: an almond that opens
  q.beginPath();q.moveTo(4,48);q.quadraticCurveTo(110,48-hh*2.1,216,48);q.quadraticCurveTo(110,48+hh*1.9,4,48);q.closePath();q.save();q.clip();
  q.fillStyle='#3a0a04';q.fillRect(0,0,220,96);const sg=q.createRadialGradient(110,48,20,110,48,110);sg.addColorStop(0,'#8a2408');sg.addColorStop(1,'#1c0402');q.fillStyle=sg;q.fillRect(0,0,220,96);
  for(let i=0;i<9;i++){q.strokeStyle=i%2?'#a8300c':'#5a1404';q.lineWidth=1;q.beginPath();const y0=14+i*9;q.moveTo(i%2?6:214,y0);q.quadraticCurveTo(i%2?40:180,y0+Math.sin(i*2)*9,i%2?74:146,44+Math.sin(i)*8);q.stroke()}
  const ix=110+Math.sin(T*.6)*7,iy=48+Math.sin(T*.43)*2;q.drawImage(lwIris(),ix-40,iy-40);
  const pw=Math.max(2,(LWS.pupil!=null?LWS.pupil:1)*11+Math.sin(T*2.1)*1);q.fillStyle='#0a0200';q.beginPath();q.ellipse(ix,iy,pw/2,37,0,0,6.283);q.fill();q.fillStyle='#fff2c8';q.fillRect(ix-14,iy-16,4,3);q.fillRect(ix-11,iy-19,2,2);
  const lg=q.createLinearGradient(0,0,0,96);lg.addColorStop(0,'rgba(10,0,0,.85)');lg.addColorStop(.42,'rgba(10,0,0,0)');lg.addColorStop(.8,'rgba(10,0,0,0)');lg.addColorStop(1,'rgba(10,0,0,.6)');q.fillStyle=lg;q.fillRect(0,0,220,96);q.restore();
  q.strokeStyle='#1a0402';q.lineWidth=3;q.beginPath();q.moveTo(4,48);q.quadraticCurveTo(110,48-hh*2.1,216,48);q.quadraticCurveTo(110,48+hh*1.9,4,48);q.stroke();
  q.strokeStyle='#ff8a28';q.lineWidth=1;q.beginPath();q.moveTo(8,49);q.quadraticCurveTo(110,49+hh*1.8,212,49);q.stroke();
  ctx.globalAlpha=op;ctx.imageSmoothingEnabled=false;const S=W/220;ctx.drawImage(o,Math.round(cx-W/2),Math.round(cy-48*S),Math.round(W),Math.round(96*S));ctx.restore()};

// ---------- things, and who is here ----------
ktMore({lwdough:{n:'A bread board',g:'Lantern Night',big:1,f(M,{x,z}){const c=z-12;for(const[a,b]of[[-8,-4],[8,-4],[-8,4],[8,4]])kbx(M,'wood',x+a,c+b,2,2,0,11);kbx(M,'woodL',x,c,21,12,11,13);kbx(M,'ln_crumb',x-2,c,9,7,13,15.4);kbx(M,'ln_crumb',x-2,c,6,5,15.4,16.6);kbx(M,'sr_linen',x+7,c-2,4,4,13,13.4)}}});
SPEAK.lwvoid={name:'',img:()=>BLANK1,tint:'#f40'};
SPEAK.lwletter={name:'',img:()=>lwLetterImg()};
const lwLetterImg=(()=>{let c;return()=>{if(c)return c;c=document.createElement('canvas');c.width=28;c.height=20;const g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  R(1,2,26,16,'#b8ae94');R(2,3,24,14,'#e6dcc2');for(let i=0;i<12;i++){R(2+i,3+i*.55,1,1,'#c8bea2');R(25-i,3+i*.55,1,1,'#c8bea2')}R(5,11,9,1,'#5a4a38');R(5,13,6,1,'#5a4a38');
  R(18,5,6,6,'#3a6ac8');R(19,6,4,4,'#6a94e0');R(20,7,2,2,'#eef2ff');R(3,15,8,2,'#a8c0c8');R(14,14,5,2,'#a8c0c8');return c}})();
Object.assign(PX_NPC,{lnwatch:'watchman',lnrelief:'queuer',lncar1:'bucketgirl',lncar2:'bucketman',lnbaker:'cook',lwnell:'nettle'});
NPCS.push({id:'lnwatch',name:'The watchman',map:'town',x:21,y:12,still:1,nolane:1,when:()=>false,spr:()=>S.gob[2],talk:()=>({start:'a',a:{who:'narr',t:'Asleep, with his eyes open.'}})},
 {id:'lnrelief',name:'His relief',map:'town',x:22,y:12,still:1,nolane:1,face:-1,when:()=>false,spr:()=>S.gob[1],talk:()=>({start:'a',a:{t:'He took it back. I had it. He took it back.'}})},
 {id:'lncar1',name:'A water carrier',map:'town',x:28,y:23,still:1,nolane:1,when:()=>lwAfter(),spr:()=>S.gob[1],talk:()=>({start:'a',a:{who:'narr',t:'She is sitting on an upturned bucket, looking at her hands.'}})},
 {id:'lncar2',name:'A water carrier',map:'town',x:29,y:24,still:1,nolane:1,face:-1,when:()=>lwAfter(),spr:()=>S.gob[2],talk:()=>({start:'a',a:{who:'narr',t:'He is wringing out his sleeves.'}})},
 {id:'lnbaker',name:'A baker',map:'town',x:27,y:20,still:1,nolane:1,face:-1,when:()=>lwAfter(),spr:()=>S.gob[0],talk:()=>({start:'a',a:{who:'narr',t:'He is scraping dough off the oven door.'}})},
 {id:'lwnell',name:'Nell',map:'town',x:26,y:12,still:1,nolane:1,face:1,when:()=>lwAfter(),spr:()=>S.gob[3],talk:()=>({start:'a',a:{t:pick(['Out from the knee, Your Majesty. You are wearing most of it.','Pear House walks with the Mudfoots. Then the inn. Go north.','We can manage. Mind the cake.'])}})},
 // the watchman who fell asleep standing up, awake, with a favour to ask
 {id:'lwwatch',name:'The watchman',map:'town',x:20,y:12,still:1,nolane:1,face:-1,when:()=>lwAfter(),spr:()=>S.gob[2],talk(){
   if(flags.brass)return{start:'a',a:{t:pick(['She did the whole route. Twice. I slept through both.','If the glass breaks, bring the brass.'])}};
   return{start:'a',a:{t:'Before you go over. A favour.',go:'b'},
    b:{t:'There is a brass collar round the stone. Under the lip, where the polish never gets, a row of little marks. Every watchman adds one, the night he first walks the town alone.',go:'c'},
    c:{t:'My daughter is to make hers this year. If the glass breaks, bring the brass.',go:'d'},
    d:{who:'narr',t:'You have packed a hook, a coat and a change of socks. In the toe of one boot is a spare Wake-Petal in a folded paper. You write it on the paper and put it back.',do:()=>{flags.brass=1;toast('WRITTEN DOWN','If the glass breaks, bring the brass.');questTick();autoSave()}}}}},
 // a queue of volunteers, from the well down to the washing green, and somebody selling them breakfast
 ...[['queuer',21,12,'Is this the queue for the watch or the water?'],['villager2',21,14,'Both. It is the one queue.'],['bucketman',20,15,'I brought my own bucket. It has a hole. I am told that is fine.'],['villager1',20,16,'I have never carried anything in my life. I am quite excited.']].map(([sh,x,y,t],i)=>(PX_NPC['lwv'+i]=sh,{id:'lwv'+i,name:'A volunteer',map:'town',x,y,still:1,nolane:1,face:i<2?-1:1,when:()=>lwAfter(),spr:()=>S.gob[i%3],talk:()=>({start:'a',a:{t}})})),
 {id:'lwbfast',name:'A girl selling breakfast',map:'town',x:20,y:17,still:1,nolane:1,face:1,when:()=>lwAfter(),spr:()=>S.gob[1],talk:()=>({start:'a',a:{t:pick(['Breakfast. For when it is breakfast.','Volunteers eat free. So everybody is a volunteer.'])}})});
PX_NPC.lwbfast='onionsis';
// the king is across the square, learning to carry a bucket
{const g=NPCS.find(q=>q.id==='grub'),a=g.at;g.at=function(){return lwAfter()?[27,12]:a?a.call(this):[g.x,g.y]}}
// while the night is not over, Nell is the one by the sheet; after it she is by the well
{const f=nellAt;nellAt=function(){return lwAfter()?'well':f()}}
{const n=NPCS.find(q=>q.id==='nettle'),w=n.when;n.when=function(){return!lwAfter()&&(!w||w.call(this))}}
// Tess, by the tower, is waiting on a light
{const n=NPCS.find(q=>q.id==='tess'),t0=n.talk;n.talk=function(o){if(cur.id==='town'&&lnSet()&&flags.lnLamp&&!flags.hour_taken)return{start:'a',a:{t:'There it is. Bring the light to the well. The stone goes in its cradle tonight.',o:[['Go with her',()=>{lwStart();return null}],['Not yet',null]]}};
  if(lwAfter()&&cur.id==='town')return{start:'a',a:{t:pick(['The lower circuit is cut. It will hold a while.','The cradle is empty. I looked twice.']),o:[['Show me the clock','ck'],['Goodbye',null]]},ck:{t:'Mind your head on the dial.',do:()=>{later(.15,()=>goMap('clockroom','start'))}}};return t0.call(this,o)}}
{const n=NPCS.find(q=>q.id==='grub'),t0=n.talk;n.talk=function(o){return lwAfter()?{start:'a',a:{t:pick(['We are carrying a bucket. We are told We are wearing it.','We sat up with him. We peeled him an apple. The sword is not good at apples.','The well has become a door. We do not like doors We did not build.'])}}:t0.call(this,o)}}
{const n=NPCS.find(q=>q.id==='tessin'),t0=n.talk;n.talk=function(o){return lwAfter()?{start:'a',a:{t:'One of them again. He stops, and he waits.'}}:lnSet()&&flags.lnLamp?{start:'a',a:{t:'Not in here. The well.'}}:t0.call(this,o)}}
{const f=npcMark;npcMark=function(n){if(n.id==='tess'&&cur.id==='town'&&lnSet()&&flags.lnLamp&&!flags.hour_taken)return['ex','#ffd23a',1];if(n.id==='lwwatch'&&!flags.brass)return['ex','#ffd23a',1];return f(n)}}

// ---------- the scene ----------
function lwCam(){return cutscene==='lw'&&LWS.cam?{rx:LWS.cam[0],ry:LWS.cam[1]}:null}
function lwLampTo(n){if(!LWS.lamp)return;LWS.who=n}
function lwStart(){if(cutscene||flags.hour_taken||!cur||cur.id!=='town')return;cutscene='lw';travel=null;hideInfo();fadeT=1;fadeFn=()=>{
  const m=minuteOf()%1440;if(m<19*60+25&&m>=5*60){clock+=(19*60+25-m)*100;nextTick=Math.ceil(clock/100)*100+100}
  const put=(n,p,dx,dy)=>{if(!n)return;n.x=n.rx=p[0];n.y=n.ry=p[1];turnTo(n,dx,dy)};
  put(P,LW.hero,0,-1);put(lnN('tess'),LW.tess,1,0);put(lnN('lnnell'),LW.nell,1,0);
  const w=placeNpc(NPCS.find(n=>n.id==='lnwatch')),r=placeNpc(NPCS.find(n=>n.id==='lnrelief'));turnTo(w,1,0);turnTo(r,-1,0);
  LNS.girlHold=1;const g=lnN('bootgirl');put(g,LW.girl,-1,-1);if(LNS.lamp&&g){LNS.lamp.x=TX(g.x);LNS.lamp.y=FY(g.y)-10}
  LWS.lamp={x:TX(w.x),y:FY(w.y)-14,k:'w',tx:w.x,ty:w.y,r:3};lamps.push(LWS.lamp);LWS.who=w;LWS.cam=[19.5,11];LWS.pupil=1;fov();lnThen(.7,lwPlay)}}
function lwPlay(){const w=lnN('lnwatch'),r=lnN('lnrelief'),nell=lnN('lnnell'),girl=lnN('bootgirl'),well=props.find(p=>p.kind==='well'),seen=typeof ms==='function'&&ms('ashhouse').seen;
  const fall=()=>{const p=props.find(q=>q.kind==='lnflat'&&q.tx===LN.down[0]&&q.ty===LN.down[1]);if(p&&p.m3o.v!==4){rwLook(p,4);if(p.m0!=null)map[p.ty][p.tx]=p.m0;SFX.crash&&SFX.crash();burst(p.x,p.y-10,'#c8b890',10,60,40)}};
  const done=()=>{lwInset(null);eyeT=0;LWS.cam=null;LWS.loop=0;cutscene=null;flags.feast_done=1;flags.gcake=2;for(const id of['lnwatch','lnrelief']){const n=lnN(id);if(n)n.gone=true}if(LWS.lamp){LWS.lamp.x=LWS.lamp.y=-999}LNS.girlHold=0;
    fadeT=1;fadeFn=()=>{loadMap('town',LW.hero);turnTo(P,0,-1);toast('A GINGER CAKE','From Nell, in two halves. For the road north.');questTick();autoSave();later(1.8,endCard)}};
  story([['narr','Tess fits the Hour-Stone into its cradle, down the well beneath Lantern Square.',()=>{lwInset('lit');SFX.pick&&SFX.pick()}],
   ['narr','A watchman passes his lantern to his relief. He looks down in delight at his empty fingers.',()=>{lwInset(null);if(w&&r){swing(w,1,0,3);LWS.who=r}}],
   ['narr','Nell takes his cap off for him. He has fallen asleep standing up.',()=>{if(nell&&w)swing(nell,1,0,3)}],
   ['narr','In the well, the lanterns burn upside down. A gust blows out a row of them. One stays lit.',()=>{lwInset('lit');later(.9,()=>{if(LWS.mode==='lit')lwInset('row')});later(2.4,()=>{if(LWS.mode==='row')lwInset('one')})}],
   ['narr','Its pupil narrows.',()=>{lwInset('eye')}],
   ['narr','Over the tower, an eye the size of the moon opens in the sky.',()=>{lwInset(null);eyeT=.01;SFX.roar();shake(6);LNS.pm=0}],
   ['narr','Far away, in the ashes of the broken Sun-Clock, something enormous has noticed.',()=>{LWS.pupil=.35}],
   ['lwvoid','...TICK.',()=>{flash('#ff5010',.5);shake(12)}],
   ['narr','A counterweight shoots upward. For an instant you can see through the bottom of the cradle, into a furnace a continent away. A claw closes over the stone.',()=>{lwInset('claw');flags.hour_taken=1;flash('#ffd080',.6);shake(8);SFX.crash&&SFX.crash();if(well)burst(well.x,well.y-26,'#ffb040',40,160,-60,2,1)}],
   ['narr','The watchman stands up in his sleep. He takes the lantern back.',()=>{lwInset(null);eyeT=0;if(w&&r){swing(w,1,0,3);LWS.who=w}}],
   ['narr','His daughter has been practising the words for weeks.'],
   ['bootgirl','I relieve you.',()=>{if(girl&&w)turnTo(girl,w.x-girl.x,w.y-girl.y)}],
   ['narr','He walks straight through the little forest.',()=>{LWS.cam=[20,14];sfGo('lnwatch',LW.walk,1.7,()=>{if(w)w.gone=true;if(LWS.lamp)LWS.lamp.x=LWS.lamp.y=-999});later(1.5,fall)}],
   ['narr','On the lower street a baker goes back to kneading dough that is already in the oven. Two carriers bring water to a trough that is overflowing into the lane.',()=>{fall();lwLoop(1);LWS.cam=LW.street}],
   ['narr','You run to take a bucket from one of them. Her hands keep going.',()=>{sfGo('hero',[[22,13],[22,21],LW.bucket],9,()=>{turnTo(P,0,1)})}],
   ['narr','The well drains. Cold pine air pours out. A letter comes up the shaft the wrong way, and sticks to the wet rim.',()=>{LWS.cam=[19.5,11];P.x=LW.hero[0];P.y=LW.hero[1];sfGo('hero',[[22,21],[22,13],LW.hero],11,()=>{P.x=LW.hero[0];P.y=LW.hero[1];turnTo(P,0,-1)});flags.portal=1;if(well){burst(well.x,well.y-20,'#cdf',60,120,-40,2.4,1.4);ring(well.x,well.y-10,'#cdf',50,3)}}],
   ['lwletter',seen?'You know the stamp from Ashlow\'s drawer. A whole bundle came home with it. On this one, the place of posting can be read.':'A blue stamp. On this one, the place of posting can be read.'],
   ['lwletter','Frostbell.',()=>{bigText('FROSTBELL','#bfe0ff','The place of posting')}],
   ['narr','Tess cuts the lower circuit. Nell pairs every household with another, to finish the watch by hand.',()=>{lwLoop(0)}],
   ['narr','The first watchman wakes in his own bed. The king is in a chair beside him, peeling an apple with the ceremonial sword.',()=>{const k=lnN('grub');if(k)k.gone=true}],
   ['nettle','We can manage. It costs us the night market, three workshops and most of the next planting. Unless we get the stone back.'],
   ['narr','Nell sends you north with half a ginger cake. You tell her you will have it back by supper.'],
   ['nettle','Which supper?'],
   ['narr','You open your mouth, then shut it. She gives you the other half.']],done)}
// the lower street, stuck: two carriers and a baker, round and round
function lwLoop(on){if(on){LWS.loop=1;LWS.car=['lncar1','lncar2'].map((id,i)=>{let n=lnN(id);if(!n)n=placeNpc(NPCS.find(q=>q.id===id));n.x=n.rx=LW.car[i][0];n.y=n.ry=LW.car[i][1];lwCarGo(n,i?0:1);return n});if(!lnN('lnbaker'))placeNpc(NPCS.find(q=>q.id==='lnbaker'));const b=lnN('lnbaker');if(b)turnTo(b,-1,0);return}
  LWS.loop=0;if(LWS.car)LWS.car.forEach((n,i)=>{n._sf=null;n.x=LW.carEnd[i][0];n.y=LW.carEnd[i][1];n.rx=n.x;n.ry=n.y;turnTo(n,i?-1:1,0)})}
function lwCarGo(n,to){if(!LWS.loop||n.gone)return;const p=LW.car[to];turnTo(n,p[0]-n.x,0);sfGo(n.def.id,[p],2.3,()=>{n.x=p[0];n.y=p[1];later(.7,()=>lwCarGo(n,to?0:1))})}
function lwFrame(dt){if(!cur||cur.id!=='town'||state==='title')return;
  if(LWS.lamp&&LWS.who&&!LWS.who.gone){const n=LWS.who;LWS.lamp.x=TX(0)+n.rx*TW+(n.face||1)*7;LWS.lamp.y=FY(0)+n.ry*TH-15;LWS.lamp.tx=n.x;LWS.lamp.ty=n.y}
  if(LWS.loop&&LWS.car){LWS.knead+=dt;if(LWS.knead>.7){LWS.knead=0;const b=lnN('lnbaker');if(b)swing(b,-1,0,2)}
    if(Math.random()<dt*14)burst(TX(LW.trough[0])+(Math.random()-.5)*20,FY(LW.trough[1])-6,'#9cd0e8',2,30,40,.8,.5)}}
// what is left of the night, and what the lower street looks like after
{const M=MAPS.town,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);lwInset(null);LWS.lamp=null;LWS.loop=0;LWS.car=null;LWS.cam=null;if(state==='title'||!flags||!(lnSet()||lwAfter()))return;
  rtPut('trough',LW.trough[0],LW.trough[1],{as:'lwtrough'});rtPut('lnpole',27,22,{v:1,lamp:'w',lh:30,r:3});if(map[22])map[22][27]=5;if(map[LW.trough[1]])map[LW.trough[1]][LW.trough[0]]=5;
  rtPut('lwdough',LW.dough[0],LW.dough[1],{});if(map[LW.dough[1]])map[LW.dough[1]][LW.dough[0]]=5}}
Object.assign(FL,{lwtrough:{n:'A water trough',d:()=>flags.hour_taken?'Full to the brim, and the lane is wet for six doors down.':'For the carriers\' round.',acts:[]},
 lwdough:{n:'A bread board',d:()=>flags.hour_taken?'Kneaded flat. The loaf it was for is already baked.':'Tomorrow\'s dough, under a cloth.',acts:[]}});
{const d=FL.well.d,a0=FL.well.acts,a1=[{n:'Look down',r:'safe',renew:1,f:()=>'Pine trees, a long way down, and snow.'},{n:'Go over the edge',r:'safe',renew:1,f:()=>{toast('NOT YET','The way north comes with Chapter Two.');return'Not yet.'}}];
 FL.well.d=function(o){return flags.hour_taken?'The water has gone. Cold pine air comes up the shaft. A letter is stuck to the wet rim: FROSTBELL.':d.call(this,o)};
 Object.defineProperty(FL.well,'acts',{get:()=>flags&&flags.hour_taken?a1:a0,configurable:true})}

// a save from before this night was built, with the old feast already had: the stone went the same way.
// (and a sitting that was shut in the middle of the scene at the well: the night is over all the same)
{const f=loadGame;loadGame=function(){const r=f.apply(this,arguments);if(r&&flags&&(!!flags.feast_done)!==(!!flags.hour_taken)){flags.hour_taken=flags.feast_done=flags.portal=1;flags.gcake=2;if(cur&&cur.id==='town')loadMap('town',[leader().x,leader().y])}return r}}
// ---------- the last card, and the last line of the quest ----------
{const f=endCard;endCard=function(){f();if(!flags.hour_taken)return;const b=$('endBox'),s=b.querySelectorAll('.sub');if(s[0])s[0].textContent='The Hour-Stone has gone north. He said he would have it back by supper.';
  if(s[1])s[1].innerHTML='Next: north, through the well, to <b>Frostbell</b>.<br>You can keep exploring: finish your errands, hunt champions, clear clockholes.'}}
{const st=QUESTS.main.st,l=st[st.length-1];l.t=()=>flags.hour_taken?(flags.brass?'The Hour-Stone has gone north, to Frostbell. If the glass breaks, bring the brass.':'The Hour-Stone has gone north, to Frostbell. The watchman by the well wants a word.'):'Chapter One is done. The well has opened. Finish your errands.'}
