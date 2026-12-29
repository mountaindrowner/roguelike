// ================= The Sunken Dial (C03.3, "The garden below") =================
// Under the garden one hour is caught and repeating: the last hour of a gardener trying to save a nursery from a summer storm.
// Three rooms, each a turn of the same idea. Nothing here moves until he does.
//  1 The Wet Stair: the cistern goes and the water comes down a row at a time. The low walls hold it a while. Get below it.
//    If it catches him the hour starts over.
//  2 The Seedling Tank: the same water is what he needs. Turn the wheel, then WAIT while the tank fills and the tray floats up.
//    A full tank lifts the grate over the last stair.
//  3 The Nursery: the gardener's iron scarecrow. Every third beat its hook takes whoever moved last. The straw decoy moves
//    with the wind on the second beat. Hold still on the third and the hook takes the decoy, and the chain lifts the slats.
//    Or get dragged in and break the pulley housing. Either way the sun gets in, and two of the seedlings open.
// It is left by the opened slats. Leave any other way and the hour is waiting where it began. No saving inside.
const SKS={w:0,hook:null,gust:-9,strike:-9,wash:0,fill:0,open:-99,bolt:4,bloomT:-99,slide:0,arm:0};
const SKROW=(()=>{const w={},hold={7:12,11:8,15:8};let t=0;for(let y=3;y<=18;y++){t+=y===3?4:hold[y]||3;w[y]=t}return w})();
const SKSTART={1:[8,4],2:[3,4],3:[8,12]};
const skS=()=>flags.sk||(flags.sk={r1:-1,again:0,lvl:-1,tray:0,b:0,dx:12,dd:-1,last:'d',open:0,bloom:0,hits:0});
const skRoom=()=>cur&&cur.sunk||0;
const skWet=y=>{const s=skS();return s.r1>=0&&SKROW[y]!=null&&s.r1>=SKROW[y]};
const skProp=k=>props.find(p=>p.kind===k);
function skReset(){flags.sk=null;skS();if(mstates['sunk#3'])mstates['sunk#3'].dead={};SKS.open=-99;SKS.bloomT=-99}

// ---------- beats: one for every thing he does ----------
{const f=spend;spend=function(cost){const r=skRoom();f(cost);if(r&&cost>0&&cur&&cur.sunk===r&&state==='play'){const moved=!SKS.w;SKS.w=0;if(r===1)skBeat1();else if(r===2)skBeat2();else skBeat3(moved)}}}
{const f=follow;follow=function(ox,oy){if(skRoom()===3&&!skS().open)return;f(ox,oy)}}
{const f=autoSave;autoSave=function(l){if(skRoom())return;f(l)}}

// ---------- 1: the water comes down ----------
function skBeat1(){const s=skS();if(s.r1<0){if(P.y>=5){s.r1=0;skCrack()}return}
  s.r1++;for(const y in SKROW)if(SKROW[y]===s.r1){const wall=+y===7||+y===11||+y===15;noiseF(wall?1.1:.5,wall?.16:.07,'lowpass',wall?520:900,.7);if(wall){shake(3);tone(70,.7,'sine',.09,48)}}
  if(skWet(P.y))skAgain()}
function skCrack(){const c=skProp('skcistern');if(c)rwLook(c,1);shake(7);flash('#dfeaff',.5);noise(.5,.3,300);tone(60,1.2,'sawtooth',.1,34);noiseF(1.6,.16,'lowpass',700,.7,.25);SKS.bolt=T+9;
  if(!skS().again)later(.5,()=>tockTip('Down. Now.',5))}
function skAgain(){const s=skS();s.again++;s.r1=-1;cutscene='skwash';SKS.wash=T;flash('#bfe4ff',.85);shake(8);noiseF(1.3,.3,'lowpass',600,.7);tone(90,.9,'sine',.1,40);
  later(.7,()=>{let i=0;for(const h of party){const at=i++?freeNear(8,3):SKSTART[1];h.x=h.rx=at[0];h.y=h.ry=at[1]}const c=skProp('skcistern');if(c)rwLook(c,0);cutscene=null;fov();hud();
    bigText('THE HOUR STARTS OVER','#9cd8ff');if(s.again===2)later(1.6,()=>tockTip('The low walls hold it a while. Use that.',8))})}

// ---------- 2: the same water ----------
function skBeat2(){const s=skS();if(s.lvl<0||s.lvl>=5)return;s.lvl++;SKS.fill=T;skSync();noiseF(.5,.08,'bandpass',1300,.8);tone(180+s.lvl*26,.25,'sine',.03);
  if(s.lvl===5){later(.3,()=>{tone(130,.3,'square',.05,90);noise(.2,.12,900);tockTip('The grate. The float has lifted it.',6)})}}
function skWheel(){const s=skS();if(s.lvl>=0)return'It is open as far as it goes.';s.lvl=0;SKS.fill=T;skSync();noise(.3,.14,500);tone(95,.6,'sawtooth',.05,70);
  later(.6,()=>story([['tock','We ran from that.'],['tock','Give it time. Wait.']]));return'The wheel gives. Somewhere behind the wall the stair lets go of its water.'}
function skLift(){const s=skS();if(s.tray)return'';s.tray=1;skSync();SFX.coin(2);ftext(wx(P),wy(P)-26,'SEEDLING TRAY','#b8e89a',.9,1.2);return'It comes out dripping. Forty seedlings, none of them torn.'}

// ---------- 3: whoever moved last ----------
const skReach=()=>P.y<=8;
function skBeat3(moved){const s=skS();if(s.open)return;if(moved)s.last='h';s.b++;const ph=s.b%3;
  if(ph===1){tone(520,.05,'square',.035);SKS.arm=1}
  else if(ph===2){s.dx+=s.dd;if(s.dx>=13||s.dx<=8)s.dd=-s.dd;s.last='d';SKS.gust=T;SKS.slide=-s.dd;SKS.arm=2;noiseF(.9,.12,'bandpass',700,.6);tone(640,.05,'square',.04);skDecoyAt()}
  else{SKS.arm=0;if(!skReach()){tone(240,.12,'square',.04,150);return}if(s.last==='h')skHookHero();else skHookDecoy()}}
function skDecoyAt(){let p=skProp('skdecoy');const s=skS();if(!p){const q=ktProp('skdecoy',{solid:0}).prop;props.push(p={img:q.img,kind:q.kind,x:TX(s.dx),y:FY(6)+1,tx:s.dx,ty:6,ph:0,pid:'skdecoy',big:1,m3o:q.m3o,m3k:q.m3k})}p.tx=s.dx;p.x=TX(s.dx);p.m3M=undefined;p._id=0}
const SKC=[5,4];// where the scarecrow stands
function skClank(){tone(150,.18,'square',.1,70);noise(.16,.22,2600);noise(.3,.1,500,.05);shake(5)}
function skHookHero(){const s=skS();s.hits++;SKS.strike=T;SKS.hook={t:T,to:[P.x,P.y],who:'h'};skClank();
  const adj=[[5,5],[4,4],[6,4],[4,5],[6,5]].filter(([x,y])=>!solid(x,y)&&!(x===P.x&&y===P.y)).sort((a,b)=>cheb(a[0],a[1],P.x,P.y)-cheb(b[0],b[1],P.x,P.y))[0],near=cheb(P.x,P.y,SKC[0],SKC[1])<=1;
  later(.16,()=>{if(P.hp<=4){P.x=SKSTART[3][0];P.y=SKSTART[3][1];ftext(wx(P),wy(P)-24,'THROWN CLEAR','#c8d0d8',.9,1.2)}
    else{if(!near&&adj){P.x=adj[0];P.y=adj[1]}hurtP(4,null,{raw:1,src:'The hook'})}fov();hud();
    if(s.hits===2)later(.9,()=>tockTip('It takes whoever moved last. The straw one moves with the wind.',9))})}
function skHookDecoy(){const s=skS();SKS.strike=T;SKS.hook={t:T,to:[s.dx,6],who:'d'};skClank();cutscene='skopen';
  later(.5,()=>{for(let i=0;i<7;i++){noise(.06,.1,2200,i*.11);tone(300+i*40,.05,'square',.03,0,i*.11)}});
  later(1.3,()=>skOpen(1))}
function skOpen(how){const s=skS();s.open=how;SKS.open=T;skSync();cutscene=null;SRS.rain=Math.min(SRS.rain,.1);flash('#ffe9b0',.45);tone(392,1.6,'sine',.05);tone(494,1.6,'sine',.04,0,.2);tone(587,2,'sine',.04,0,.4);
  fov();later(1.4,()=>tockTip('There. An instant of morning.',6))}
function skBreak(){if(skS().open)return;SFX.crash();noise(.5,.24,400);shake(8);later(.5,()=>skOpen(2))}
{const f=killMon;killMon=function(m,dl,o){const k=m.k;f(m,dl,o);if(k==='skhouse')skBreak()}}

// ---------- the end of the hour ----------
function skPlant(){const s=skS();if(!s.open)return'';if(!s.tray)return'The light is on it. Nothing is in it. Everything that grew here has been torn up.';if(s.bloom)return'';
  s.bloom=1;SKS.bloomT=T;cutscene='skbloom';tone(660,.8,'sine',.04,0,1.1);tone(880,1.2,'sine',.035,0,1.7);later(2.9,()=>{cutscene=null;s.bloom=2;skSync()});return'You set the tray down in the light.'}
function skPick(){const s=skS();if(s.bloom!==2)return'';s.bloom=3;skSync();flags.wakepetal=1;flags.sparePetal=1;flags.loot_dial=1;if(!inv.gear.includes('petalcharm'))inv.gear.push('petalcharm');
  bigText('TWO WAKE-PETALS','#f8cad6','Each still holds an instant of true morning');SFX.level();questTick();
  later(1.9,()=>story(party.some(h=>h.cid==='ashlow')?[['ashlow','One for the king.'],['narr','She folds it into the royal packet.'],['ashlow','The other stays in your boot until I say. For someone a long way from help.']]
    :[['narr','One for the king. One for the toe of your boot.'],['tock','Ashlow will want to fold the first one herself.']]));return'They come away whole.'}

// ---------- the look of each room follows what has happened ----------
function skSync(){const s=skS(),r=skRoom(),set=(k,v)=>{const p=skProp(k);if(p&&p.m3o.v!==v)rwLook(p,v)};
  if(r===1)set('skcistern',s.r1>=0?1:0);
  if(r===2){set('sktank',Math.max(0,s.lvl)+(s.tray?8:0));set('skgrate',s.lvl>=5?1:0);set('skvalve',s.lvl>=0?1:0)}
  if(r===3){set('skcrow',s.open);set('skhouse3',s.open===2?1:0);set('skslats',s.open);set('skbed',s.bloom>=3?3:s.bloom?2:s.open?1:0);if(s.open===1)props=props.filter(p=>p.kind!=='skdecoy');else skDecoyAt()}}
function skLight(){const r=skRoom(),s=skS();return r===3?(s.open?.95:.7):r===2?.76:.72}
{const f=fov;fov=function(){f();if(!skRoom())return;const k=skLight();for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){vis[y][x]=true;seen[y][x]=1;if(light[y][x]<k)light[y][x]=k}}}

// ---------- the way in, and out ----------
{const f=enterHolePrompt;enterHolePrompt=function(it){if(it.to!=='dial')return f(it);
  if(flags.wakepetal){showLine('Quiet down there. The storm has finally finished.');return}
  ask('The Sunken Dial','Rain is falling under the garden. It has been the same hour of rain since the last gardener left.',[['Go down',()=>{holeRet={map:cur.id,x:it.x,y:it.y+1};skReset();goMap('sunk#1','start','ladder')}],['Not yet',null]])}}
{const b=MAPS.grove.bld.find(b=>b.m3==='dialhouse');if(b&&b.door)b.door.no='Three faces are cut into the door. None of them is lit.'}

const skOut={exit:{to:'@back',label:'Climb back out'}};
const skDown=(to,lock)=>({exit:Object.assign({to,at:'start',label:'Go down'},lock?{lock}:{}),prop:Object.assign(ktProp('rmstairs',{solid:0}).prop,{kind:'skstairs'})});
const skBase=(n,o)=>Object.assign({bio:'temple',tier:2,dark:1,key:38,wisps:0,decor:[],firstVisit(){},sync:skSync},o,{sunk:n,id:'sunk#'+n});
const skGreen=(L,o)=>Object.assign({},ktPlant(L,{solid:0}),o||{});
MAPS['sunk#1']=skBase(1,{name:'The Sunken Dial',sub:'The last hour of a summer storm',
 rows:["#################","#################","######.....######","######.C.<.######","#...............#","#..BBB.....BBB..#","#...............#","##############s##","#...............#","#.BB.BBBB..BBB..#","#...............#","##s##############","#.......k.......#","#..BBBB...BBBB..#","#...............#","##############s##","#...............#","#c.BB.......BB..#","#.......>.......#","#################","#################"],
 legend:{C:ktProp('skcistern',{big:1}),'<':skOut,B:ktProp('skbedk'),s:ktProp('skstile',{solid:0}),k:ktProp('crates'),c:{chest:{small:1}},'>':skDown('sunk#2')},
 spawns:{start:SKSTART[1]},
 onLoad(){const s=skS();s.r1=-1;SKS.bolt=T+3;skSync();for(const p of props.slice())if(p.kind==='skbedk'){const q=skGreen(['lettuce','cabbage','herbs','tomato','carrot']).prop;props.push({img:q.pick(p.tx,p.ty),kind:'skgrow',x:p.x+((p.tx*7)%5)-2,y:p.y-3,tx:p.tx,ty:p.ty,ph:p.tx,pid:'g'+p.tx+'_'+p.ty})}
   if(state!=='title')later(1.2,()=>tockTip('That tank is weeping at the seam.',6))}});
MAPS['sunk#2']=skBase(2,{name:'The Seedling Tank',sub:'',
 rows:["#############","#############","#..<.T%.a.V.#","#q..........#","#...........#","#.b.......p.#","#.........k.#","#.....>.....#","#############","#############"],
 legend:{'<':skOut,T:ktProp('sktank',{big:1,dx:12}),'%':{m:5},V:ktProp('skvalve'),b:ktProp('barrow'),p:ktProp('pot2'),a:ktProp('stand',{v:2}),q:ktProp('sackpile'),k:ktProp('crates'),'>':skDown('sunk#3',()=>skS().lvl<5?'An iron grate lies over the stair. A float chain runs from it up to the tank.':null)},
 spawns:{start:SKSTART[2]},
 onLoad(){const st=props.find(p=>p.kind==='skstairs'),q=ktProp('skgrate',{solid:0}).prop;if(st)props.push({img:q.img,kind:'skgrate',x:st.x,y:st.y+.5,tx:st.tx,ty:st.ty,ph:0,pid:'grate',m3o:q.m3o,m3k:q.m3k});skSync()}});
MAPS['sunk#3']=skBase(3,{name:'The Nursery',sub:'',
 rows:["#################","#################","#####..FFF.<#####","#####.......#####","#....S.H........#","#...............#","#.w.....W.....w.#","#...............#","#...............#","#...............#","#...............#","#...............#","#...............#","#################","#################"],
 legend:{'<':{exit:{to:'@back',label:'Climb out through the slats',lock:()=>skS().open?null:'The slats are shut over it.'}},F:{m:5},S:ktProp('skcrow',{big:1}),H:{mon:'skhouse',unique:1},W:ktProp('skwire',{big:1,solid:0}),w:{m:5}},
 spawns:{start:SKSTART[3]},
 onLoad(){const s=skS(),add=(k,tx,ty,o)=>{const q=ktProp(k,Object.assign({solid:0},o)).prop;props.push({img:q.img,kind:q.kind,x:TX(tx),y:FY(ty)+1,tx,ty,ph:0,pid:k,big:1,m3o:q.m3o,m3k:q.m3k})};
   add('skslats',8,2,{});props[props.length-1].fy=1.8;add('skbed',8,2);props[props.length-1].fy=2.3;add('skhouse3',7,4);
   for(const y of[9,10])for(let x=1;x<16;x++){const q=skGreen(['lettuce','cabbage','lettuce','herbs','carrot']).prop;props.push({img:q.pick(x,y),kind:'skgrow',x:TX(x)+((x*5+y)%5)-2,y:FY(y)-1,tx:x,ty:y,ph:x,pid:'g'+x+'_'+y})}
   let i=0;for(const h of party)if(i++){const at=[[7,12],[9,12],[6,12]][i-2]||[7,12];h.x=h.rx=at[0];h.y=h.ry=at[1]}
   skSync();if(state!=='title'&&party.some(h=>h.cid==='ashlow'))later(1.3,()=>story([['ashlow','I\'ll mind the door. Iron has never listened to me.']]))},
 onWait(){SKS.w=1}});
MAPS['sunk#1'].onWait=MAPS['sunk#2'].onWait=function(){SKS.w=1};
for(const n of[1,2,3]){TONE['sunk#'+n]=.5;OST_PLACE['sunk#'+n]='knot'}

// ---------- the pulley housing can be hit ----------
Object.assign(MD,{skhouse:{n:'The Pulley Housing',hp:14,atk:0,def:0,xp:0,spd:0,obj:1,col:'#a8875a',d:'A box of old oak round a wheel. The chain from the hook runs through it and up to the slats.'}});
const SKBLANK=(()=>{const c=document.createElement('canvas');c.width=20;c.height=30;return c})();MS.skhouse=SKBLANK;
{const f=monImg;monImg=function(m){return m.k==='skhouse'?SKBLANK:f(m)}}

// ---------- things to look at ----------
Object.assign(FL,{
 skcistern:{n:'The Storm Cistern',d:()=>skS().r1>=0?'The seam has gone.':'Every drop off the garden ends up in this. It is very full, and weeping at the seam.',acts:[]},
 skbedk:{n:'A Raised Bed',d:'Lettuce, labelled in a careful hand. "Do not let these get wet feet."',acts:[]},
 skstile:{n:'A Sill',d:'Worn low in the middle by one pair of boots. Water has to climb the wall beside it.',acts:[]},
 skstairs:{n:'Steps Down',d:'Wet, and going somewhere wetter.',acts:[]},
 sktank:{n:'The Seedling Tank',d:()=>{const s=skS();return s.tray?'Full. Something small is swimming in it.':s.lvl>=5?'Full. The tray has floated up to the rim.':s.lvl>=0?'The tray is coming up with the water.':'Deep, dry, and glass on this side. A tray of seedlings sits at the bottom, a long arm out of reach.'},
  acts:[{n:'Lift the tray out',r:'safe',renew:1,cond:()=>skS().lvl>=5&&!skS().tray,get no(){return skS().tray?'You have it.':'It is at the bottom. Your arm is not that long.'},f:skLift}]},
 skvalve:{n:'The Sluice Wheel',d:'A brass tag: STAIR WATER. Underneath, scratched with a nail: "only when you MEAN it".',acts:[{n:'Turn the wheel',r:'safe',renew:1,cond:()=>skS().lvl<0,no:'It is open as far as it goes.',f:skWheel}]},
 skgrate:{n:'The Grate',d:()=>skS().lvl>=5?'Lifted. The float did it.':'Iron, over the stair down. A chain runs from it to a float in the tank.',acts:[]},
 skcrow:{n:'The Iron Scarecrow',d:()=>{const o=skS().open;return o===1?'Its hook is in the straw man, and the straw man is up by the roof. It seems content.':o===2?'Its chain has gone slack. It hangs its head.':'The gardener built it to keep birds off the beds. It has kept everything off the beds. Its head turns to whatever moved last.'},acts:[]},
 skdecoy:{n:'The Straw Man',d:'An old coat on a wire. It only moves when the wind does.',acts:[]},
 skhouse3:{n:'The Pulley Housing',d:()=>skS().open===2?'Split. The wheel is on the floor.':'Old oak round a wheel. The chain from the hook runs through it and up to the slats.',acts:[]},
 skslats:{n:'The Slats',d:()=>skS().open?'Open. It is morning up there, and has been all along.':'Shut against the storm, an hour ago and ever since.',acts:[]},
 skgrow:{n:'Seedlings',d:'Out of its reach, and they seem to know it.',acts:[]},
 skbed:{n:'The Nursery Bed',d:()=>{const s=skS();return s.bloom>=3?'Thirty-eight seedlings in the sun, and two cut stems.':s.bloom===2?'Two of them have opened.':s.open?'A patch of sun on bare soil.':'Dark soil under shut slats. Everything in it has been torn up.'},
  acts:[{n:'Set the tray in the light',r:'safe',renew:1,cond:()=>skS().open&&!skS().bloom,get no(){return skS().bloom?'It is done.':'It is dark here. Nothing would open.'},f:skPlant},
        {n:'Pick the two flowers',r:'safe',renew:1,cond:()=>skS().bloom===2,get no(){return skS().bloom>=3?'You have them.':'Nothing has opened.'},f:skPick}]}});

// ---------- textures ----------
{const t0=p3Textures;p3Textures=function(){t0();const P=b3Paint;
 b3Tex('sk_iron',P(32,32,611,({F,P:p,R})=>{F(0,0,32,32,'#6a645a');for(let i=0;i<260;i++)p(R()*32|0,R()*32|0,R()<.5?'#5c564e':'#7a7468');
   for(let i=0;i<54;i++){const x=R()*32|0,y=R()*32|0;p(x,y,'#9a5a30');if(R()<.6)p(x,(y+1)%32,'#b06a34');if(R()<.3)p((x+1)%32,y,'#8a4a26')}
   for(const y of[0,16]){F(0,y,32,1,'#2a2824');F(0,y+1,32,1,'#6a645c');for(let x=3;x<32;x+=8){p(x,y+4,'#7c766e');p(x,y+5,'#2a2824')}}}),1);
 b3Tex('sk_face',P(16,16,612,({F,P:p,R})=>{F(0,0,16,16,'#7a7468');for(let i=0;i<50;i++)p(R()*16|0,R()*16|0,R()<.5?'#6a645a':'#8a8478');F(0,0,16,1,'#9a9488');F(0,15,16,1,'#2a2824');
   F(3,5,3,3,'#0e0c0a');F(10,5,3,3,'#0e0c0a');F(4,6,1,1,'#ff9a3a');F(11,6,1,1,'#ff9a3a');for(let x=3;x<13;x++){p(x,11,'#0e0c0a');if(x%2)p(x,10,'#0e0c0a');else p(x,12,'#0e0c0a')}
   for(const[x,y]of[[1,2],[14,2],[1,13],[14,13]])p(x,y,'#8a847a');for(let i=0;i<9;i++)p(R()*16|0,8+(R()*7|0),'#8a5630')}));
 b3Tex('sk_rag',P(16,16,613,({F,P:p,R})=>{F(0,0,16,16,'#5a4a3a');for(let i=0;i<70;i++)p(R()*16|0,R()*16|0,R()<.5?'#4c3e30':'#6a5846');for(let x=0;x<16;x+=4)F(x,0,1,16,'#46382c');for(let i=0;i<5;i++)F(R()*14|0,R()*14|0,2,2,'#7a5a3a')}),1);
 b3Tex('sk_soil',P(24,24,614,({F,P:p,R})=>{F(0,0,24,24,'#3a2c20');for(let i=0;i<200;i++)p(R()*24|0,R()*24|0,R()<.5?'#2e2218':R()<.6?'#463628':'#52402e');for(let i=0;i<7;i++)p(R()*24|0,R()*24|0,'#8a8474')}),1);
 b3Tex('sk_wat',P(16,16,615,({F,P:p,R})=>{F(0,0,16,16,'#3f7f96');for(let i=0;i<60;i++)p(R()*16|0,R()*16|0,R()<.5?'#356f86':'#4c90a6');for(let i=0;i<7;i++){const x=R()*13|0,y=R()*16|0;F(x,y,3,1,'#bfe4ee')}}),1);
 b3Tex('sk_fall',P(16,32,616,({F,P:p,R})=>{F(0,0,16,32,'#7fb8cc');for(let x=0;x<16;x++){const c=R()<.4?'#e6f6fb':R()<.5?'#5f9fb6':'#9fd0de';let y=R()*8|0;while(y<32){const l=3+(R()*9|0);F(x,y,1,l,c);y+=l+2+(R()*6|0)}}}),1);
 b3Tex('sk_slat',P(24,8,617,({F,P:p,R})=>{F(0,0,24,8,'#6a5a48');for(let i=0;i<40;i++)p(R()*24|0,R()*8|0,R()<.5?'#5a4c3c':'#7a6a56');F(0,0,24,1,'#8a7a64');F(0,7,24,1,'#2c241c');for(let i=0;i<5;i++)p(R()*24|0,2+(R()*4|0),'#5e7a4a')}),1);
 b3Tex('sk_seed',P(18,10,618,({F,P:p,R})=>{F(0,0,18,10,'#3a2c20');for(let y=1;y<10;y+=2)for(let x=1;x<18;x+=2){p(x,y,R()<.5?'#6cae4c':'#8cd060');if(R()<.5)p(x+(R()<.5?1:-1),y,'#4c8a3a')}}));
 b3Tex('sk_oak',P(24,24,619,({F,P:p,R})=>{F(0,0,24,24,'#6e5236');for(let y=0;y<24;y+=6){F(0,y,24,1,'#3e2c1c');for(let i=0;i<10;i++)F(R()*20|0,y+1+(R()*4|0),2+(R()*5|0),1,R()<.5?'#5e4428':'#7e6040')}for(const x of[3,20]){F(x,0,2,24,'#3a3632');for(let y=2;y<24;y+=6)p(x,y,'#8a847a')}}),1)}}
Object.assign(B3MAT,{sk_iron:1,sk_face:1,sk_rag:8,sk_soil:5,sk_wat:5,sk_fall:5,sk_slat:6,sk_seed:6,sk_oak:6});

// ---------- the made things ----------
const skRing=(M,t,x,h,z,r,a0,w,n)=>{n=n||8;for(let i=0;i<n;i++){const a=a0+i*6.283/n,b=a0+(i+1)*6.283/n;p3Beam(M,t,[x+Math.cos(a)*r,h+Math.sin(a)*r,z],[x+Math.cos(b)*r,h+Math.sin(b)*r,z],w)}};
ktMore({
 // an iron drum on stone legs, banded and riveted; when the seam goes the water stands out of it
 skcistern:{n:'Storm cistern',g:'Sunken Dial',big:1,vs:2,f(M,{x,z,v}){const c=z-15;M.ref=[x,30,c-30];
   for(const[a,b]of[[-13,-9],[13,-9],[-13,9],[13,9]])kbx(M,'stoneD',x+a,c+b,7,7,0,13,{top:'stone'});
   p3Drum(M,'sk_iron','sk_iron',x,c,20,20,13,60);for(const h of[15,35,56])p3Drum(M,'p_iron',null,x,c,20.8,20.8,h,h+2.6);
   p3Beam(M,'k_copper',[x+9,60,c-4],[x+9,80,c-4],3);p3Beam(M,'k_copper',[x+9,80,c-4],[x+9,80,c-16],3);
   kbx(M,'k_copper',x-10,c+19.6,6,2,38,45);kbx(M,'winS',x-10,c+20.2,3,1,40,43,{sh:1.6});
   for(let i=0;i<5;i++)kbx(M,'k_turf',x-16+i*8,c+16-(i%2)*30,5,4,12.4,14.4);
   if(v){p3Q(M,'soot',[x-1.5,15,c+20.6],[x+3.5,15,c+20.6],[x+2,54,c+20.6],[x,54,c+20.6],{ref:[x,30,c-30]});
     p3Q(M,'sk_fall',[x-9,0,c+31],[x+11,0,c+31],[x+4,46,c+21],[x-1,46,c+21],{ref:[x,20,c-30],sh:2});p3Q(M,'sk_fall',[x-15,0,c+25],[x-5,0,c+33],[x-1,30,c+21],[x-1,40,c+21],{ref:[x+10,20,c-30],sh:1.8})}
   else{kbx(M,'sk_fall',x+1,c+20.5,1.6,1,14,30,{sh:1.8});kbx(M,'sk_wat',x+1,c+21,9,7,0,.6,{sh:1.5})}}},
 // a sill worn low in the middle
 skstile:{n:'Worn sill',g:'Sunken Dial',f(M,{x,z}){const c=z-12;kbx(M,'stoneD',x-8.5,c,7,22,0,5,{top:'stone'});kbx(M,'stoneD',x+8.5,c,7,22,0,5,{top:'stone'});kbx(M,'stone',x,c,10,20,0,2.4)}},
 // a raised bed: a stone kerb and dark soil
 skbedk:{n:'Raised bed',g:'Sunken Dial',f(M,{x,z}){const c=z-12;kbx(M,'stoneD',x,c,24,19,0,5,{top:'sk_soil'});kbx(M,'stone',x,c+9.6,24,2,0,6);kbx(M,'k_turf',x-7,c+10.8,5,1.4,2,5.4)}},
 // the seedling tank: iron frame, glass on this side, water rising in it and the tray riding the water
 sktank:{n:'Seedling tank',g:'Sunken Dial',big:1,vs:16,f(M,{x,z,v}){const c=z-13,L=v&7,gone=v&8,W=23,D=9,top=8+L*7.4;M.ref=[x,30,c-30];
   kbx(M,'stoneD',x,c,W*2+6,D*2+6,0,7,{top:'stone'});kbx(M,'soot',x,c-D+1,W*2,2,7,52,{sh:.5});
   for(const a of[-W,W])for(const b of[-D,D])kbx(M,'sk_iron',x+a,c+b,3,3,7,54);
   for(const h of[7,51])for(const b of[-D,D])kbx(M,'sk_iron',x,c+b,W*2,2.4,h,h+3);for(const a of[-W,W])kbx(M,'sk_iron',x+a,c,2.4,D*2,51,54);
   for(const a of[-W+1,W-1])kbx(M,'sk_iron',x+a,c,1.4,D*2-2,10,51,{sh:.7});
   kbx(M,'p_iron',x,c+D,1.6,1.6,10,51);// the bar down the middle of the glass
   p3Beam(M,'winS',[x-W+4,44,c+D+.5],[x-W+12,24,c+D+.5],.8,{sh:1.8});p3Beam(M,'winS',[x+6,48,c+D+.5],[x+11,36,c+D+.5],.8,{sh:1.8});p3Beam(M,'soot',[x+14,10,c+D+.5],[x+19,24,c+D+.5],.6);p3Beam(M,'soot',[x+19,24,c+D+.5],[x+16,31,c+D+.5],.6);
   if(L>0){kbx(M,'sk_wat',x,c,W*2-3,D*2-3,10,top,{sh:1.25});if(L<5)kbx(M,'sk_fall',x+W-6,c-D+3,4,2,top,50,{sh:1.8})}
   if(!gone){const h=L>0?top-.6:10;kbx(M,'sk_oak',x-4,c+2,19,11,h,h+2.6,{top:'sk_seed',sh:1.2});for(let i=0;i<6;i++)kbx(M,'p_leaf',x-11+i*2.8,c+2+(i%2?2:-2),1.2,1.2,h+2.6,h+4.4+(i%3)*.5,{sh:1.4})}
   // the float chain over to the grate, and the inlet
   p3Beam(M,'k_copper',[x+W-6,50,c-D+3],[x+W-6,62,c-D+3],3);p3Beam(M,'k_copper',[x+W-6,62,c-D+3],[x+W+20,62,c-D+3],3);
   kbx(M,'k_copper',x-W+6,c,3,3,Math.min(49,top+1),Math.min(52,top+4));p3Beam(M,'p_iron',[x-W+6,Math.min(52,top+4),c],[x-W+6,58,c],.8);
   kbx(M,'k_turf',x-W-2,c+D+2,6,3,0,2);kbx(M,'k_turf',x+10,c+D+3,7,2,0,1.6)}},
 // the wheel that lets the stair water in
 skvalve:{n:'Sluice wheel',g:'Sunken Dial',vs:2,f(M,{x,z,v}){const b=z-21,f=b+9;M.ref=[x,30,b-30];p3Beam(M,'k_copper',[x,60,b+3],[x,8,b+3],5);p3Beam(M,'k_copper',[x,8,b+3],[x-30,8,b+3],5);kbx(M,'sk_iron',x,b+4,9,7,26,38);p3Beam(M,'p_iron',[x,32,b+6],[x,32,f],2);
   kbx(M,'k_gold',x+7,b+7.6,5,1,40,44,{sh:1.3});M.vx=[[x-12,44,f+1],[x+12,20,f+1]];
   M.dyn=D=>{D.ref=[x,32,b-30];const a=v?Math.min(1.6,(T-SKS.fill)*.0+1.6)+(skS().lvl>=0&&skS().lvl<5?T*2.2:0):0;skRing(D,'sk_iron',x,32,f,9,a,2.2,10);for(let i=0;i<3;i++){const q=a+i*1.047;p3Beam(D,'sk_iron',[x+Math.cos(q)*9,32+Math.sin(q)*9,f],[x-Math.cos(q)*9,32-Math.sin(q)*9,f],1.6)}kbx(D,'k_copper',x,f+.6,3.4,1.4,30.3,33.7)}}},
 // the grate over the last stair, and the chain that lifts it
 skgrate:{n:'Float grate',g:'Sunken Dial',vs:2,f(M,{x,z,v}){const b=z-24,f=z-1;M.ref=[x,10,z-12];const P=(t,h)=>v?[b+1+(f-b)*t*.34,5+(f-b)*t*.94]:[b+(f-b)*t,5.6];
   for(let i=0;i<6;i++){const a=x-11+i*4.4,[z0,h0]=P(0),[z1,h1]=P(1);p3Beam(M,'sk_iron',[a,h0,z0],[a,h1,z1],1.5)}for(const t of[0,.5,1]){const[zz,hh]=P(t);p3Beam(M,'sk_iron',[x-12.4,hh,zz],[x+12.4,hh,zz],2)}
   const[zt,ht]=P(1);p3Beam(M,'p_iron',[x+11,ht,zt],[x+11,ht+60,zt-(v?0:10)],.8)}},
 // the wire the straw man rides, post to post
 skwire:{n:'Decoy wire',g:'Sunken Dial',big:1,f(M,{x,z}){const c=z-12,L=144;M.ref=[x,30,c-30];for(const s of[-1,1]){kbx(M,'sk_iron',x+s*L,c,3.4,3.4,0,56);kbx(M,'stoneD',x+s*L,c,9,9,0,4);p3Beam(M,'sk_iron',[x+s*L,40,c],[x+s*(L-12),56,c],1.6);kbx(M,'k_turf',x+s*L,c+4,6,3,3.6,5.4)}
   p3Beam(M,'p_iron',[x-L,55,c],[x+L,55,c],.9);M.vx=[[x-L-6,58,c],[x+L+6,0,c]]}},
 // the straw man: a cross of sticks in the gardener's old coat. He hangs off a little wheel and swings when it gusts
 skdecoy:{n:'Straw man',g:'Sunken Dial',big:1,f(M,{x,z}){const c=z-12;M.ref=[x,30,c-30];kbx(M,'sk_iron',x,c,2,2,55.5,57);M.vx=[[x-9,46,c-4],[x+9,0,c+4]];
   M.dyn=D=>{D.ref=[x,30,c-30];const g=Math.max(0,1-(T-SKS.gust)/1.1),sl=SKS.slide*24*g*g,sw=Math.sin(T*1.3)*.05+Math.sin((T-SKS.gust)*9)*.5*g,X=x+sl,A=(d,h)=>[X+Math.sin(sw)*(55-h)+d*Math.cos(sw),h+d*Math.sin(sw)*.4,c];
     kbx(D,'sk_iron',X,c,4,2,53,57);p3Beam(D,'p_rope',[X,54,c],A(0,44),1);p3Beam(D,'wood',A(0,46),A(0,10),2.2);p3Beam(D,'wood',A(-11,36),A(11,36),2);
     const h0=A(0,40);kbx(D,'p_straw',h0[0],c,7,6,h0[1],h0[1]+8);kbx(D,'p_hay',h0[0],c,9,7,h0[1]+7,h0[1]+9.4);
     const b0=A(0,18),b1=A(0,35);p3Q(D,'sk_rag',[b0[0]-7,b0[1],c+2.4],[b0[0]+7,b0[1],c+2.4],[b1[0]+6,b1[1],c+2.4],[b1[0]-6,b1[1],c+2.4],{ref:[X,26,c-20]});
     for(const s of[-1,1]){const a=A(s*10,36),e=A(s*12,26);p3Q(D,'sk_rag',[e[0]-2.4,e[1],c+2],[e[0]+2.4,e[1],c+2],[a[0]+2.4,a[1]+1,c+2],[a[0]-2.4,a[1]+1,c+2],{ref:[X,26,c-20]});kbx(D,'p_straw',e[0],c+1,3,2,e[1]-3,e[1])}}}},
 // the housing: old oak round a wheel, on a post, with the chain going up
 skhouse3:{n:'Pulley housing',g:'Sunken Dial',big:1,vs:2,f(M,{x,z,v}){const c=z-12;M.ref=[x,30,c-30];kbx(M,'stoneD',x,c,12,12,0,4);kbx(M,'wood',x,c,4.4,4.4,4,34);
   if(!v){kbx(M,'sk_oak',x,c,15,11,30,47);for(const h of[31,44])kbx(M,'sk_iron',x,c,15.8,11.8,h,h+2);skRing(M,'sk_iron',x,38.5,c+6,5,0,1.6,8);kbx(M,'p_iron',x,c+6.4,2,1,37.5,39.5);p3Beam(M,'p_iron',[x,47,c],[x+3,66,c-10],.9);p3Beam(M,'p_iron',[x-7,42,c],[x-30,50,c],.9)}
   else{p3Q(M,'sk_oak',[x-9,30,c+5],[x-1,30,c+5],[x-4,45,c+3],[x-11,43,c+3],{ref:[x,36,c-20]});kbx(M,'sk_oak',x+9,c+7,13,6,0,3.4);skRing(M,'sk_iron',x-12,5,c+9,5,0,1.6,8);kbx(M,'sk_iron',x+2,c-2,9,3,29,31.4);p3Beam(M,'p_iron',[x+4,30,c],[x+12,2,c+10],.9)}}},
 // the slats over the nursery bed: shut, lifted on the chain, or fallen open
 skslats:{n:'Nursery slats',g:'Sunken Dial',big:1,vs:3,f(M,{x,z,v}){const b=z-24,W=62,H=60;M.ref=[x,20,b];M.vx=[[x-W-4,H+44,b],[x+W+4,H-4,b+46]];
   for(const s of[-1,1])kbx(M,'sk_iron',x+s*W,b+2,3,3,56,H+2);
   for(let i=0;i<9;i++){const a=x-W+7+i*(W*2-14)/8,w=5.4;
     if(v===0)p3Q(M,'sk_slat',[a-w,H,b+46],[a+w,H,b+46],[a+w,H+3,b],[a-w,H+3,b],{ref:[a,-30,b+20]});
     else if(v===1)p3Q(M,'sk_slat',[a-w,H+2,b+18],[a+w,H+2,b+18],[a+w,H+42,b+1],[a-w,H+42,b+1],{ref:[a,H,b-40]});
     else{const q=i%4;if(q===1)p3Q(M,'sk_slat',[a-w,H+2,b+16],[a+w,H+2,b+16],[a+w,H+30,b+1],[a-w,H+30,b+1],{ref:[a,H,b-40]});else if(q===3){const fz=b+52+i*3,fx=x-70+i*17;p3Q(M,'sk_slat',[fx-20,.7,fz+4],[fx+20,.7,fz-2],[fx+19,.7,fz-12],[fx-21,.7,fz-6],{ref:[fx,-20,fz]})}}}
   p3Beam(M,'sk_iron',[x-W,H+1,b+1],[x+W,H+1,b+1],2.4);if(v===0)p3Beam(M,'sk_iron',[x-W,H-1,b+46],[x+W,H-1,b+46],2);if(v===1)p3Beam(M,'p_iron',[x+30,H+40,b+2],[x+44,H+60,b+10],.9)}},
 // the nursery bed
 skbed:{n:'Nursery bed',g:'Sunken Dial',big:1,vs:4,f(M,{x,z,v}){const c=z-12,W=37;M.ref=[x,10,c];kbx(M,'stoneD',x,c,W*2,20,0,5,{top:'sk_soil',sh:v?1.5:.8});kbx(M,'stone',x,c+10,W*2,2.4,0,6.4);for(const s of[-1,1])kbx(M,'stone',x+s*W,c,2.4,20,0,6.4);
   kbx(M,'k_turf',x-22,c+11.6,9,1.4,1,5);kbx(M,'k_turf',x+17,c+11.6,6,1.4,2,6);
   if(v>=2){kbx(M,'sk_oak',x,c+1,20,12,5,7.4,{top:'sk_seed',sh:1.5})}}},
 // the iron scarecrow
 skcrow:{n:'Iron scarecrow',g:'Sunken Dial',big:1,vs:3,f(M,{x,z,v}){const c=z-12,Q=1.32;M.ref=[x,30,c-30];p3Drum(M,'stoneD','stone',x,c,13,12,0,6);kbx(M,'sk_iron',x,c,5,5,6,58);kbx(M,'sk_iron',x,c,9,8,6,11);
   kbx(M,'k_turf',x-7,c+9,7,3,5,7.4);kbx(M,'k_turf',x+8,c-6,5,4,5,7);M.vx=[[x-30,92,c-18],[x+30,0,c+30]];
   M.dyn=D=>{D.ref=[x,30,c-30];const s=flags&&flags.sk||{},o=s.open||0,hx=o?0:s.last==='h'&&P?(P.rx-SKC[0])*24:((s.dx||8)-SKC[0])*24,hz=o?40:s.last==='h'&&P?(P.ry-SKC[1])*24:48,th=o===2?0:Math.atan2(hx,hz),sag=o===2?1:0,
       f=[Math.sin(th),Math.cos(th)],t=[Math.cos(th),-Math.sin(th)],A=(a,b,h)=>[x+f[0]*a*Q+t[0]*b*Q,h*Q-sag*Math.abs(b)*.3,c+f[1]*a*Q+t[1]*b*Q],k=Math.max(0,1-(T-SKS.strike)*2.6);
     // shoulders, the coat in strips, and the bucket head with a grin cut in it
     p3Beam(D,'sk_iron',A(0,-17,38),A(0,17,38),3.8);for(let i=-3;i<=3;i++){if(!i)continue;const a=A(.6,i*5,37),e=A(.6+Math.sin(T*1.7+i)*.8,i*5+Math.sin(T*1.1+i*2)*.6,37-10-((i*7+9)%6));p3Beam(D,'sk_rag',a,e,4.6)}
     const hd=A(0,0,44-sag*5);p3Drum(D,'sk_iron','sk_iron',hd[0],hd[2],7.2,8.6,hd[1],hd[1]+13);p3Drum(D,'p_iron',null,hd[0],hd[2],9.8,9.8,hd[1]+11.6,hd[1]+13.8);
     p3Q(D,'sk_face',A(6.9,5,44-sag*5+.6),A(6.9,-5,44-sag*5+.6),A(6.9,-5,54-sag*5),A(6.9,5,54-sag*5),{ref:[x,48*Q,c],sh:1.5});
     // the hook arm: up a notch on each beat, down on the third
     const ph=o?0:SKS.arm,up=o===1?1.45:o===2?-1.1:[.1,.55,1.05][ph]-k*.9,sh=A(0,-17,38),el=[sh[0]+f[0]*Math.cos(up)*3+t[0]*-8,sh[1]+Math.sin(up)*21,sh[2]+f[1]*Math.cos(up)*3+t[1]*-8],tip=[el[0]+f[0]*Math.cos(up*.6)*26,el[1]+Math.sin(up*.6)*18-(o===2?13:0),el[2]+f[1]*Math.cos(up*.6)*26];
     p3Beam(D,'sk_iron',sh,el,3.8);p3Beam(D,'sk_iron',el,tip,3);const hk=[tip[0]+f[0]*5,tip[1]-8,tip[2]+f[1]*5];p3Beam(D,'p_iron',tip,hk,2);p3Beam(D,'p_iron',hk,[hk[0]-f[0]*6.5,hk[1]-4,hk[2]-f[1]*6.5],2);
     // the other arm ends in a rake head
     const sl=A(0,17,38),e2=[sl[0]+f[0]*8,sl[1]-16,sl[2]+f[1]*8];p3Beam(D,'sk_iron',sl,e2,3.2);for(let i=-1;i<=1;i++)p3Beam(D,'p_iron',[e2[0]+t[0]*i*4,e2[1],e2[2]+t[1]*i*4],[e2[0]+t[0]*i*4+f[0]*2.6,e2[1]-9,e2[2]+t[1]*i*4+f[1]*2.6],1.3);
     // his storm lantern still hangs off the shoulder, and still burns
     {const l=A(1.5,13,38);p3Beam(D,'p_iron',l,[l[0],l[1]-5,l[2]],.8);kbx(D,'sk_iron',l[0],l[2],5,5,l[1]-7,l[1]-5);kbx(D,'winS',l[0],l[2],4,4,l[1]-13,l[1]-7,{sh:o===2?.6:2.4});kbx(D,'sk_iron',l[0],l[2],5,5,l[1]-14.4,l[1]-13)}
     // with the straw man on the end of it
     if(o===1){p3Beam(D,'p_iron',tip,[tip[0]+4,90,tip[2]-4],.9);const X=hk[0],Hh=hk[1]-30,Z=hk[2];p3Beam(D,'wood',[X,Hh+26,Z],[X,Hh,Z],2);p3Beam(D,'wood',[X-10,Hh+20,Z],[X+10,Hh+20,Z],1.8);kbx(D,'p_straw',X,Z,7,6,Hh+24,Hh+31);p3Q(D,'sk_rag',[X-6,Hh+4,Z+2],[X+6,Hh+4,Z+2],[X+5,Hh+19,Z+2],[X-5,Hh+19,Z+2],{ref:[X,Hh,Z-20]})}}}}});

// ---------- rain, thunder, and what is drawn over the ground ----------
{const f=loadMap;loadMap=function(...a){if(cutscene==='skwash'||cutscene==='skopen'||cutscene==='skbloom')cutscene=null;const was=skRoom();const r=f.apply(this,a);if(was&&!skRoom())SRS.rain=flags.wakepetal?0:Math.min(SRS.rain,.5);return r}}
function skFrame(dt){const r=skRoom();if(!r||state!=='play')return;const s=skS(),sun=r===3&&s.open;
  if(!sun)SRS.rain=Math.max(SRS.rain,[.95,.5,.8][r-1]);
  if(T>SKS.bolt&&!sun){SKS.bolt=T+5+fr()*9;flash('#dfeaff',.16+fr()*.16);later(.4+fr()*.9,()=>{noiseF(1.9,.13,'lowpass',230,.6);tone(52,1.4,'sine',.06,30)})}}
function skPoly(pts,draw){const S=pts.map(p=>mlPt(p[0],p[1],p[2]));if(S.some(q=>!q))return;ctx.save();if(!S[0][3])ctx.setTransform(1,0,0,1,0,0);ctx.beginPath();S.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();draw(S);ctx.restore()}
const SKFLOW=(()=>{const a=[];for(let i=0;i<40;i++)a.push([hash(i*7+1,3),hash(i*3+2,9),hash(i*5+4,1)]);return a})();
{const f=mlLife;mlLife=function(L,on3){f(L,on3);const r=skRoom();if(!r||!P||state==='title')return;const s=skS(),X0=TW,X1=(MW-1)*TW;
  if(r===1&&s.r1>=0){const wash=Math.max(0,1-(T-SKS.wash)/.7);
    for(let y=3;y<=18;y++){const d=SKROW[y]-s.r1,wall=y===7||y===11||y===15,y0=y*TH,y1=(y+1)*TH;
      if(wall){const p0=SKROW[y-1],k=Math.max(0,Math.min(1,(s.r1-p0+1)/(SKROW[y]-p0+1)));if(s.r1<p0)continue;
        // the wall holds it: a line of water climbing its back, then a curtain down its face
        L.push([y1+.2,()=>{if(d<=0)skPoly([[X0,18,y1],[X1,18,y1],[X1,0,y1+3],[X0,0,y1+3]],()=>{ctx.fillStyle='rgba(150,205,225,.62)';ctx.fill()});
          for(let i=0;i<40;i++){const[a,b,c]=SKFLOW[i];if(d>0&&a>k*k)continue;const x=X0+b*(X1-X0),h=18-((T*(26+c*20)+a*40)%18);mlAt(x,h,y1+.5,()=>{ctx.fillStyle=d<=0?'rgba(235,248,252,.8)':'rgba(190,225,238,.7)';ctx.fillRect(-.5,0,1,3+c*3)})}},y1]);continue}
      if(d>2)continue;
      L.push([y0-2,()=>{if(d<=0){skPoly([[X0,0,y0],[X1,0,y0],[X1,0,y1],[X0,0,y1]],()=>{ctx.fillStyle='rgba(74,140,168,.58)';ctx.fill()});
          for(let i=0;i<30;i++){const[a,b,c]=SKFLOW[i],x=X0+((b*997+y*131)%1)*(X1-X0),yy=y0+((T*(10+c*8)+a*TH)%TH);mlAt(x,0,yy,()=>{ctx.fillStyle='rgba(215,240,248,.55)';ctx.fillRect(-2,0,3+c*4,1)})}
          if(SKROW[y+1]==null||SKROW[y+1]>s.r1)for(let i=0;i<40;i++){const[a,b,c]=SKFLOW[i],x=X0+b*(X1-X0);mlAt(x,0,y1-1+Math.sin(T*5+a*9),()=>{ctx.fillStyle='rgba(240,250,252,.85)';ctx.fillRect(-3,0,5+c*5,1.4)})}}
        else for(let i=0;i<(d===1?26:10);i++){const[a,b,c]=SKFLOW[i],x=X0+((b*613+y*71)%1)*(X1-X0),yy=y0+((T*(12+c*9)+a*TH)%TH);mlAt(x,0,yy,()=>{ctx.fillStyle='rgba(190,225,238,'+(d===1?.6:.35)+')';ctx.fillRect(0,0,1,3)})}},y0]);}}
  if(r===3){const sx=TX(SKC[0]),sy=FY(SKC[1]);
    if(!s.open&&skReach()&&!cutscene){const h=s.last==='h',tx=h?P.rx:s.dx,ty=h?P.ry:6,wx=tx*TW+12,wy=FY(ty)-2,p=.55+.45*Math.sin(T*7);
      L.push([wy-TH,()=>mlAt(wx,0,wy,()=>{ctx.strokeStyle='rgba(255,70,50,'+(.5+.4*p)+')';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(0,0,10+p*1.5,4+p*.6,0,0,6.3);ctx.stroke();ctx.fillStyle='rgba(255,60,40,.16)';ctx.fill()}),wy,,,,[wx,wy,-TH]])}
    const hk=SKS.hook;if(hk&&T-hk.t<.62){const k=T-hk.t,e=k<.14?k/.14:k<.34?1:Math.max(0,1-(k-.34)/.28),tx=hk.to[0]*TW+12,ty=FY(hk.to[1])-2;
      L.push([1e6,()=>{const a=mlPt(sx+10,62,sy),b=mlPt(sx+10+(tx-sx-10)*e,62+(14-62)*e,sy+(ty-sy)*e);if(!a||!b)return;ctx.save();if(!a[3])ctx.setTransform(1,0,0,1,0,0);const w=Math.max(1,a[2]*1.3);
        ctx.strokeStyle='#1c1a18';ctx.lineWidth=w*1.8;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.strokeStyle='#b8b2a6';ctx.lineWidth=w;ctx.setLineDash([w*2.4,w*1.6]);ctx.stroke();ctx.setLineDash([]);
        ctx.fillStyle='#e8e2d6';ctx.beginPath();ctx.arc(b[0],b[1],w*2,0,6.3);ctx.fill();ctx.restore()},sy])}
    if(s.open){const k=Math.min(1,(T-SKS.open)/1.6),bx=TX(8),by=FY(2);
      L.push([FY(2)-TH-3,()=>skPoly([[bx-56,0,by-12],[bx+56,0,by-12],[bx+74,0,by+44],[bx-74,0,by+44]],S=>{const g=ctx.createLinearGradient(0,S[0][1],0,S[2][1]);g.addColorStop(0,'rgba(255,214,120,'+(.34*k)+')');g.addColorStop(1,'rgba(255,214,120,0)');ctx.fillStyle=g;ctx.fill()}),FY(2)-TH]);
      L.push([FY(4)+6,()=>{skPoly([[bx-34,66,by-10],[bx+34,66,by-10],[bx+56,0,by+30],[bx-56,0,by+30]],S=>{const g=ctx.createLinearGradient(0,S[0][1],0,S[2][1]);g.addColorStop(0,'rgba(255,222,140,'+(.3*k)+')');g.addColorStop(1,'rgba(255,214,120,'+(.07*k)+')');ctx.fillStyle=g;ctx.fill()});
        for(let i=0;i<18;i++){const[a,b,c]=SKFLOW[i],x=bx-44+b*88,h=4+((T*(3+c*4)+a*60)%60);mlAt(x,h,by+4+a*18,()=>{ctx.fillStyle='rgba(255,246,210,'+(.7*k)+')';ctx.fillRect(0,0,1,1)})}},FY(4)])}
    if(s.bloom&&s.bloom<4){const g=s.bloom===1?Math.max(0,Math.min(1,(T-SKS.bloomT-.5)/2.1)):1,cut=s.bloom>=3,bx=TX(8),by=FY(2)-3;
      for(const[dx,ph]of[[-6,0],[7,.18]])L.push([by+1,()=>mlAt(bx+dx,8,by,()=>{const k=Math.max(0,Math.min(1,g*1.25-ph)),H=Math.round(4+k*12);ctx.fillStyle='#4c8a3a';ctx.fillRect(0,-H,1,H);ctx.fillStyle='#6cae4c';ctx.fillRect(-2,-Math.round(H*.45),2,1);ctx.fillRect(1,-Math.round(H*.7),2,1);
        if(cut){ctx.fillStyle='#d8e8c0';ctx.fillRect(0,-H,1,1);return}
        if(k<.55){ctx.fillStyle='#d8708e';ctx.fillRect(-1,-H-3,3,4);ctx.fillStyle='#f0a0b8';ctx.fillRect(0,-H-3,1,2)}else{const r=k<.8?2:4;if(k>=1){ctx.globalAlpha=.2+.1*Math.sin(T*3+dx);ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.ellipse(.5,-H-1,8,7,0,0,6.3);ctx.fill();ctx.globalAlpha=1}
          ctx.fillStyle='#e88aa6';ctx.fillRect(-r,-H-3,r*2+1,5);ctx.fillRect(-2,-H-1-r,5,r*2+1);ctx.fillStyle='#f8cad6';ctx.fillRect(-r+1,-H-2,r*2-1,3);ctx.fillRect(-1,-H-r,3,r*2-1);ctx.fillStyle='#fdeef2';ctx.fillRect(-1,-H-2,3,3);ctx.fillStyle='#ffd050';ctx.fillRect(0,-H-1,1,1)}}),by+1])}}}}

// the floor: drains under the stair walls; in the nursery, furrows (two rows out of its reach still neat, the rest torn up)
MAPS['sunk#1'].ground=function(g){const F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};for(const y of[6,10,14,18])for(const x of[4,8,12]){const X=x*TW+7,Y=y*TH+7;F(X,Y,10,4,'#0c1a1a');for(let i=0;i<5;i++)F(X+i*2,Y,1,4,'#4a4640');F(X-1,Y-1,12,1,'#3e6866')}
  const R=rng(77);for(let i=0;i<26;i++){const x=TW+R()*(MW-2)*TW,y=4*TH+R()*15*TH;g.globalAlpha=.3;F(x|0,y|0,2+(R()*5|0),1,'#5e8a5a')}g.globalAlpha=1};
// the tank's overflow has cut a runnel to the stair
MAPS['sunk#2'].ground=function(g){const F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},R=rng(57),X=6*TW+9;
  for(let y=3*TH+2;y<7*TH+2;y++){const w=4+(R()<.25?1:0),o=Math.round(Math.sin(y*.21)*1.6);F(X+o-1,y,w+2,1,'#3e6866');F(X+o,y,w,1,'#0e2224');if(R()<.3)F(X+o+1+(R()*2|0),y,1,1,'#5a9aa0')}
  for(let i=0;i<70;i++){const a=R()*6.3,d=R()*26;F(6*TW+Math.cos(a)*d*1.5|0,3*TH+4+Math.sin(a)*d*.4|0,1+(R()*2|0),1,R()<.5?'#2c5a44':'#3a6e50')}
  for(const[x,y]of[[2,4],[9,5],[4,6],[10,3]]){g.globalAlpha=.3;g.fillStyle='#0a1c20';g.beginPath();g.ellipse(x*TW+12,y*TH+6,13,4,0,0,6.3);g.fill();g.globalAlpha=1;F(x*TW+6,y*TH+5,6,1,'#5a8a90')}};
MAPS['sunk#3'].ground=function(g){const F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},R=rng(91),W=(MW-2)*TW;
  for(let y=4;y<=10;y++){const Y=y*TH,torn=y<=8;F(TW,Y,W,TH,'#2a2018');F(TW,Y+2,W,8,'#3a2c20');F(TW,Y+2,W,1,'#52402e');F(TW,Y+9,W,1,'#1e1610');
    for(let i=0;i<150;i++)F(TW+(R()*W|0),Y+3+(R()*6|0),1,1,R()<.5?'#2e2218':'#4a3a2a');
    if(torn)for(let i=0;i<22;i++){const x=TW+(R()*(W-10)|0),yy=Y+2+(R()*7|0),l=4+(R()*9|0);for(let k=0;k<l;k++)F(x+k,yy+((k*(R()<.5?1:2)/3)|0)%3,1,1,'#140e0a');if(R()<.5){F(x+l,yy,2,1,'#c8c0a8');F(x+l+1,yy+1,1,1,'#a8a088')}if(R()<.3)F(x-1,yy+1,2,1,'#4c7438')}
    else{F(TW,Y+5,W,1,'#8a7a5a');for(let x=TW+6;x<TW+W;x+=24){F(x,Y+3,1,5,'#a89878')}}}
  for(const x of[2,14]){F(x*TW+8,6*TH+3,8,6,'#1e1610')}};

// storm light under the garden, and morning once the slats are open
{const ln0=b3LightNow;b3LightNow=function(){const L=ln0(),r=skRoom();if(!r||!rmReady())return L;const sun=r===3&&skS().open?Math.min(1,(T-SKS.open)/1.5):0,q=Math.round(sun*6)/6;
  return Object.assign({},L,{sun:b3n([-.2,.7,.7]),c:b3mix([.38,.42,.48],[.66,.56,.4],q),a:b3mix([.66,.7,.76],[.84,.8,.7],q),key:'sk'+r+q})}}
