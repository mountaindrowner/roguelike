// ================= The shrine road (C03.1, STORY.md) =================
// A wolf backs out of a hedge and a goat comes after it with a strip of official blue cloth. If he had Pebble's notice, the goat
// runs and he may follow; she stops a few times to let him. Beyond the orchard Sister Ashlow is cleaning moss off a man in stone.
// flags.hedgeSeen: the hedge has played. flags.goatNotice: he had the notice when it did. flags.goatAt: how far along SRWAY she is.
// flags.met_ashlow: he has held the mirror. flags.basket: he has picked up her basket, which is what opens her door.
const SRS={rain:0,sc:null,go:null,sulk:0};
const SRWAY=[[41,12],[35,14],[27,14],[18,13],[13,12]],SRHOME=[6,28],SRHEDGE=[[39,12],[40,12],[41,12],[42,12],[43,12]];
const srGoatAt=()=>flags.goatNotice?SRWAY[Math.min(SRWAY.length-1,flags.goatAt||0)]:SRHOME;
const srN=id=>npcs.find(n=>n.id===id&&!n.gone);
const srCam=()=>SRS.sc&&cur&&cur.id==='grove'?{rx:41.6,ry:13.6}:null;
const srWolf=()=>mons.find(m=>m.k==='wolf'&&m.pack==='gw'&&!m.dead&&m.hx0===41);

{const t0=p3Textures;p3Textures=function(){t0();b3Tex('sr_linen',b3Paint(16,16,877,({F,R})=>{F(0,0,16,16,'#e6dcc8');for(let i=0;i<30;i++)F(R()*16|0,R()*16|0,2,1,R()<.5?'#d8ccb4':'#f2ead8')}),1)}}
Object.assign(B3MAT,{sr_linen:8});
ktMore({srbasket:{n:'Ashlow\'s basket',g:'Sacred',f(M,{x,z}){const c=z-5;p3Drum(M,'p_wicker','sr_linen',x,c,4.2,5.6,0,6.5);
  // the handle, a brush, and the hand mirror on top
  p3Beam(M,'p_wicker',[x-5,6.5,c],[x-3,12,c],1.2);p3Beam(M,'p_wicker',[x-3,12,c],[x+3,12,c],1.2);p3Beam(M,'p_wicker',[x+3,12,c],[x+5,6.5,c],1.2);
  kbx(M,'wood',x-2,c+2,1.2,5,6.5,7.6);kbx(M,'winS',x+2,c-1,3.4,3.4,6.6,7.4,{sh:1.6});kbx(M,'k_copper',x+2,c+2,1,2.6,6.6,7.2)}}});

// ---------- the grove: the hedge, the basket, and who is where ----------
{const M=MAPS.grove,ol=M.onLoad;M.firstVisit=function(){};
 M.onLoad=function(){ol&&ol.call(this);if(state==='title')return;SRS.sc=SRS.go=null;
  // the hedge is five bushes by the road. Plants are pictures, not models
  const pl=ktPlant(['shrub','holly','shrub'],{solid:1}).prop;for(const[x,y]of SRHEDGE){if(map[y][x])continue;props.push({img:pl.pick(x,y),kind:'srhedge',x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:x,pid:'p'+x+'_'+y,solid:1});map[y][x]=5}
  for(const m of mons)if(m.k==='wolf'&&m.pack==='gw'&&m.x===41&&m.y===13)m.hx0=41;
  if(!flags.met_ashlow&&!flags.joined_ashlow||!flags.basket&&!flags.joined_ashlow)mwPlace('srbasket',14,11,{as:'srbasket'});
  if(!flags.hedgeSeen){const w=srWolf();if(w&&!flags.met_ashlow&&!flags.joined_ashlow&&Math.hypot(P.x-41,P.y-13)<9)srHedge(w);else{flags.hedgeSeen=1;if(Q('goat')>=0&&!flags.goat_found&&!flags.joined_ashlow){flags.goatNotice=1;flags.goatAt=SRWAY.length-1}}}
  else{const w=srWolf();if(w&&!w.awake&&flags.wolfSulk)srSulk(w)}}}
{const f=loadMap;loadMap=function(...a){if(cutscene==='hedge')cutscene=null;SRS.sc=SRS.go=null;return f.apply(this,a)}}

// the wolf has been seen off by a goat, and would rather not discuss it
function srSulk(w){w.aggro=1.5;w._fy=-1;w.face=1}
function srRustle(k){const[x,y]=SRHEDGE[k==null?2:k];burst(TX(x),FY(y)-10,pick(['#4a7a3a','#6a9a4a','#2e5a2a']),7,50,160,2,.6);noise(.12,.05,3200+Math.random()*1800);SRS.shake=T}
function srBleat(){tone(520,.22,'sawtooth',.03,470);tone(540,.18,'sawtooth',.02,500,.08)}

// ---------- the hedge ----------
function srHedge(w){cutscene='hedge';travel=null;const notice=Q('goat')>=0&&!flags.goat_found;
  for(const m of mons)if(m.pack==='gw'){m._ag=m.aggro;m.aggro=.2}
  w.x=41;w.y=13;SRS.sc={t:-1,w,wy:11.7,notice,k:0};w.rx=41;w.ry=11.7;w._fy=-1;
  const g=npcs.find(n=>n.id==='turnip');if(g)g.gone=1}
function srHedgeEnd(){const S=SRS.sc;if(!S)return;SRS.sc=null;if(cutscene==='hedge')cutscene=null;flags.hedgeSeen=1;flags.wolfSulk=1;
  for(const m of mons)if(m.pack==='gw'){m.aggro=m._ag;delete m._ag}srSulk(S.w);
  if(S.notice){flags.goatNotice=1;flags.goatAt=0;srHop()}else{const g=npcs.find(n=>n.id==='turnip');if(g){g.gone=0;g.x=g.rx=SRHOME[0];g.y=g.ry=SRHOME[1]}}
  later(1.6,()=>{if(cur.id==='grove'&&!dlg)tockTip('Wolves wake as a pack.',6)})}
// she trots to the next place and looks back
function srHop(){const g=npcs.find(n=>n.id==='turnip');if(!g||SRS.go)return;const i=Math.min(SRWAY.length-1,(flags.goatAt||0)+1),to=SRWAY[i],pts=gnPath([g.x,g.y],to);flags.goatAt=i;g.gone=0;srBleat();
  SRS.go={n:g,pts:pts&&pts.length?pts:[to],px:g.rx,py:g.ry}}

function srFrame(dt){SRS.rain=Math.max(0,SRS.rain-dt/26);if(!cur||state!=='play')return;
  if(SRS.rain>.02&&!cur.indoor&&parts.length<260){const vw=cw/SC,vh=ch/SC,k=Math.min(1,SRS.rain*3);for(let n=k*dt*150;n>0;n--){if(n<1&&fr()>n)break;parts.push({x:camX+(fr()-.5)*vw,y:camY+(fr()-.55)*vh,vx:0,vy:-9,g:60,c:'rgba(205,225,245,.7)',s:1,t:0,life:.16})}}
  if(cur.id!=='grove')return;
  for(const p of props)if(p.kind==='srhedge')p.x=TX(p.tx)+(T-SRS.shake<.35?Math.sin(T*46+p.tx)*1.3:0);
  const S=SRS.sc,g=npcs.find(n=>n.id==='turnip');
  if(S){const w=S.w,t=S.t+=dt,at=(k,fn)=>{if(S.k===k){S.k++;fn()}};
    if(t>.3)at(0,()=>srRustle(2));if(t>1.2)at(1,()=>srRustle(2));if(t>2.3)at(2,()=>srRustle(3));
    // the wolf, backwards, very slowly
    if(t>.5&&t<4.4){S.wy=Math.min(13.3,S.wy+dt*.46);w._fy=-1}
    if(t>3.6)at(3,()=>{srRustle(2);if(S.notice&&g){g.gone=0;g.x=41;g.y=12;S.gy=11.8;g._fy=1;g.face=1;srBleat()}else{later(.35,()=>srRustle(1));later(.8,()=>srRustle(0))}});
    if(S.gy&&g){S.gy=Math.min(12.6,S.gy+dt*1.1);g.rx=41;g.ry=S.gy}
    // and then it has somewhere else to be
    if(t>4.7)at(4,()=>{tone(620,.3,'sine',.035,330);tone(480,.25,'sine',.025,260,.22);ftext(TX(41),FY(13)-34,'…','#d8d8e8',1,1)});
    if(t>5.1){S.wx=Math.min(42,(S.wx||41)+dt*2.2);S.wy=Math.min(14,S.wy+dt*1.6);w._fy=1;w.face=1}
    w.rx=S.wx||41;w.ry=S.wy;w.x=Math.round(w.rx);w.y=Math.round(w.ry);
    if(t>6.3)srHedgeEnd();return}
  // the goat on her way
  const G=SRS.go;if(G){const n=G.n,q=G.pts[0];if(!q||n.gone){SRS.go=null;if(n&&!n.gone)turnTo(n,P.x-n.x,P.y-n.y)}else{const dx=q[0]-G.px,dy=q[1]-G.py,d=Math.hypot(dx,dy),m=5.2*dt;
      if(d<=m){G.px=n.rx=n.x=q[0];G.py=n.ry=n.y=q[1];G.pts.shift();if(n.leave&&!G.pts.length){n.gone=1;SRS.go=null}}else{if(Math.abs(dx)>.01)n.face=Math.sign(dx);n._fy=dy<-.01?-1:1;n.rx=G.px+=dx/d*m;n.ry=G.py+=dy/d*m;n.x=Math.round(n.rx);n.y=Math.round(n.ry)}}}
  else if(g&&!g.gone&&flags.goatNotice&&!flags.goat_found&&(flags.goatAt||0)<SRWAY.length-1&&!cutscene&&!combat&&!dlg&&cheb(P.x,P.y,g.x,g.y)<=3)srHop();
  // Ashlow at her work
  const a=srN('ashlow');if(a&&!cutscene&&!dlg&&!a._sr&&(SRS.scr=(SRS.scr||0)-dt)<0){SRS.scr=1.1+Math.random()*1.6;swing(a,-1,-1,0,3);if(Math.hypot(P.x-a.x,P.y-a.y)<7)noise(.07,.018,5200,.12)}
  if(a&&a._sr){const A=a._sr,q=A.pts[0];if(!q){a.gone=1;a._sr=null;tone(180,.08,'square',.04,120)}else{const dx=q[0]-A.px,dy=q[1]-A.py,d=Math.hypot(dx,dy),m=3.4*dt;if(d<=m){A.px=a.rx=a.x=q[0];A.py=a.ry=a.y=q[1];A.pts.shift()}else{if(Math.abs(dx)>.01)a.face=Math.sign(dx);a._fy=dy<-.01?-1:1;a.rx=A.px+=dx/d*m;a.ry=A.py+=dy/d*m;a.x=Math.round(a.rx);a.y=Math.round(a.ry)}}}}

// the shower she said was coming
{const f=cartScreen;cartScreen=function(){if(!CSC.live&&SRS.rain>.02&&cur&&!cur.indoor&&state==='play'){const b=CSC.black,r=CSC.rain;CSC.live=1;CSC.black=0;CSC.rain=Math.min(1,SRS.rain*3)*.85;f();CSC.live=0;CSC.black=b;CSC.rain=r}else f()}}

// ---------- who is here ----------
Object.assign(PX_NPC,{turnip:'turnip',turnip2:'turnip',mossman:'bucketman'});
{const i=NPCS.findIndex(n=>n.id==='turnip');NPCS[i]={id:'turnip',name:'Turnip the Goat',map:'grove',still:1,x:6,y:28,at:srGoatAt,when:()=>!flags.goat_found,spr:()=>GOAT,talk(){
  return{start:'a',a:{who:'narr',t:'A white goat, chewing. The cloth in her mouth is very official.',o:[['"Pebble misses you. Go home."','h',()=>Q('goat')>=0],['Pat the goat','p'],['Leave her',null]]},
   p:{who:'narr',t:'She eats your sleeve. She keeps the cloth as well.'},
   h:{who:'narr',t:'She thinks about it. She goes, and takes the cloth.',do:()=>{flags.goat_found=1;qset('goat',1);const n=srN('turnip');if(n){n.leave=1;const to=[Math.min(MW-2,n.x+9),n.y],p=gnPath([n.x,n.y],to);SRS.go={n,pts:p&&p.length?p:[to],px:n.rx,py:n.ry};srBleat()}}}}}};
 const h=NPCS.find(n=>n.id==='turnip2');h.talk=()=>({start:'a',a:{who:'narr',t:'Turnip is home, eating the fence. The cloth is shorter.'}})}
{const i=NPCS.findIndex(n=>n.id==='ashlow');NPCS[i]={id:'ashlow',name:'Sister Ashlow',map:'grove',x:14,y:10,face:-1,still:1,when:()=>!flags.met_ashlow&&!flags.joined_ashlow,spr:()=>look('tiefling'),talk(){
  return{start:'a',a:{who:'narr',t:'She is cleaning moss off a man in stone with the soft end of a feather. The eyebrows are done.',go:'b'},
   b:{t:'Hold the mirror, would you?',o:[['Hold it up for her','c'],['Hold it up for him','d']]},
   c:{t:'Not for me.',o:[['Hold it up for him','d']]},
   d:{t:'He likes to see how it\'s going.',do:()=>{swing(P,-1,-1,0,3)},o:[['What if he can\'t see it?','e']]},
   e:{t:'Then I\'ve wasted five minutes. Hold it higher.',do:()=>{swing(P,-1,-1,0,3);const m=srN('mossman');if(m){burst(TX(m.x)+3,FY(m.y)-34,'#fff8d8',6,26,20,1.5,.7);tone(1760,.5,'sine',.02,1740)}},o:[['Hold it higher','f']]},
   f:{t:'Bring the basket in. Before the shower.',o:[['What shower?',()=>{later(.2,srShower);return null}]]}}}}}
NPCS.push({id:'mossman',name:'A man in stone',map:'grove',x:13,y:10,still:1,stone:()=>true,talkStone:1,spr:()=>S.pile,talk(){
  return{start:'a',a:{who:'narr',t:flags.met_ashlow?'His eyebrows are clean. He has seen them, or he hasn\'t.':'Moss to the collar. A bucket in one hand.'}}}});
function srShower(){if(cur.id!=='grove')return;flags.met_ashlow=1;questTick();SRS.rain=1;noise(.5,.03,2400);const a=srN('ashlow');
  if(a){const p=gnPath([a.x,a.y],[19,9]);a._sr={pts:p&&p.length?p:[[19,9]],px:a.rx,py:a.ry}}}
// moss to the collar: the stone picture, with the green left on below the face
{const f=npcImg0;let pic=null;npcImg0=function(n){if(n.def.id!=='mossman')return f(n);if(pic)return pic;const s=f(n);if(!s||!s.width||s===S.pile)return s;
  const c=document.createElement('canvas');c.width=s.width;c.height=s.height;if(s.fp)c.fp=s.fp;const g=c.getContext('2d');g.drawImage(s,0,0);const d=g.getImageData(0,0,c.width,c.height),D=d.data,W=c.width,H=c.height;let top=H;for(let i=3;i<D.length;i+=4)if(D[i]>40){top=(i>>2)/W|0;break}
  const face=top+(H-top)*.36;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(D[i+3]<40||y<face)continue;const up=y>0&&D[i-W*4+3]<40,k=hash(x*3+1,y*7+5),dp=(y-face)/(H-face);
    if(k<.16+dp*.42||up&&k<.8){const m=k<.3?[74,112,58]:k<.6?[92,132,66]:[58,92,50],l=(D[i]+D[i+1]+D[i+2])/480;D[i]=m[0]*l*1.25;D[i+1]=m[1]*l*1.25;D[i+2]=m[2]*l*1.25}}
  g.putImageData(d,0,0);return pic=c}}

// ---------- things to look at ----------
Object.assign(FL,{
 srhedge:{n:'A Hedge',d:()=>flags.goat_found||!flags.goatNotice&&flags.hedgeSeen?'Something has eaten a goat-sized door in it.':'It is moving more than the wind is.',acts:[]},
 srbasket:{n:'Her Basket',d:'Feathers, soft brushes, a hand mirror.',acts:[{n:'Carry it in',r:'safe',cond:()=>!!flags.met_ashlow,no:'It is hers.',f:()=>{flags.basket=1;props=props.filter(p=>p.kind!=='srbasket');return'Heavier than feathers ought to be.'}}]}});
// her door
{const b=MAPS.grove.bld.find(b=>/Ashlow/.test(b.n||''));b.door={to:'ashhouse',at:'start',when:()=>!!(flags.basket||flags.joined_ashlow)&&!!MAPS.ashhouse,get no(){return flags.met_ashlow&&!flags.joined_ashlow?'"Basket," says the house.':'Eleven brooms lean by the door, in order of wear.'}}}
