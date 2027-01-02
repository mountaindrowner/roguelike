// ================= the new battles: Frostbell's aisle, and a bell that is not his to ring =================
// The Bell Prior cannot be beaten in this minute: put him on his knees and the minute stands him up again. What ends it is the alarm.
//   OPEN A SHUTTER   four of them. At the first his brothers get up off their knees, at the third one more. They will bar a shutter again if they are let.
//   STAND BY LINN    once all four are open and the rope is whole: he gives her his turn. Three pulls, and it is over.
//   RING IT YOURSELF a door with the sill of nine people under it: the minute goes back to its start.
// THE KNIFE gathers first. Broken, the rope stays whole. Let it come, and she needs a new rope before she can pull; the pulls she has made are kept.
const AIS={B:[6,10,18,22],bell:14,L:[14,10],mk:[[8,10],[20,10],[25,12]]};
const aisHere=()=>!!cur&&cur.id==='btaisle',aisN=S=>AIS.B.filter((_,i)=>S.fbSh>>i&1).length,aisP=k=>props.find(p=>p.kind===k),aisNext=S=>AIS.B.findIndex((_,i)=>!(S.fbSh>>i&1));
BTSKEEP.push('fbSh','fbRope','fbPull','fbRise','fbRang');
Object.assign(BTK,{bprior:{w:[]},stmonk:{w:['blunt']}});
BTBHP.bprior=[170,21];BTBOSS.bprior='One minute, two hundred and forty years';BTWALK.stmonk=[1,1];
Object.assign(BTI,{knife:{n:'The knife',ic:'knife',big:1},staff:{n:'Staff',ic:'ram',m:1},count:{n:'He counts the gate',ic:'all',big:1,m:.8},bar:{n:'The bar',ic:'ram',big:1},press:{n:'Staff',ic:'ram',m:.8}});
Object.assign(BTPLAN,{bprior:n=>{const S=BTL.st;return S.fbRope===1&&n%2===0?'knife':n%5===3?'count':'staff'},stmonk:(n,m)=>BTL.st.fbSh&&n%2?'bar':'press'});
{const f=btPlan;btPlan=function(m){f(m);if(m.next&&/^(knife|count|bar)$/.test(m.next.k))m.next.h=null}}
Object.assign(BTDO,{
 staff:(m,I)=>btBlow(m,m.next.h,I),press:(m,I)=>btBlow(m,m.next.h,I),
 count:(m,I)=>btSweep(m,I,{snd:()=>aisToll(1,.6),sh:8,go:()=>{const[x,y]=vfE(m);vfFx(.9,k=>vfRing(x,y,.5,30+220*vfEo3(k),6*(1-k)+.6,[216,208,240],1-k))},land:h=>btLate(h,18,'COUNTED','#d8d0f0')}),
 knife:async m=>{const S=BTL.st;btShot({a:-34,p:13,w:230,d:240,at:[14.6,11.6],k:.62,s:3});await btGo(m,[AIS.L[0]+1.3,AIS.L[1]+.3],.42);swing(m,-1,0,.3,5);await btWait(.26);S.fbRope=0;S.fbRopeT=2;aisSync();tone(1700,.08,'square',.06,600);noise(.12,.22,3000);const[x,y]=[TX(AIS.L[0])-8,FY(AIS.L[1])];vfSpray('chip',vfN(14),x,y,50,{v0:30,v:90,up0:20,up:90,g:380,l0:.4,l:.9,c:[[216,184,136],[170,136,92]],s0:1.2,s:2.6});ftext(x,y-60,'CUT','#ff9a7a',1.3,1.1);await btWait(.6);if(!m.dead)await btHome(m,0);btOnce2('cut','He cut it. She will find another. Break the knife while he gathers.')},
 bar:async m=>{const S=BTL.st;let i=-1;for(let k=0;k<4;k++)if(S.fbSh>>k&1&&(i<0||Math.abs(AIS.B[k]-m.bt.x)<Math.abs(AIS.B[i]-m.bt.x)))i=k;if(i<0)return;btLook('wide',null);await btGo(m,[AIS.B[i],9.3],.5);swing(m,0,-1,.2,4);await btWait(.2);S.fbSh&=~(1<<i);aisSync();c6Snd.iron();shake(4);ftext(TX(AIS.B[i]),TY(9)-40,'BARRED','#ff9a7a',1.2,1.1);await btWait(.4);if(!m.dead)await btHome(m,0);if(!S.barS){S.barS=1;c6Bark('The Bell Prior','Leave the shutters. The snow gets in.',4)}}});
const btOnce2=(k,t)=>{const S=BTL.st;if(!S||BTL.bot)return;const q=S.said2||(S.said2={});if(q[k])return;q[k]=1;later(.4,()=>BTL.st===S&&tockTip(t,6))};
// what the aisle looks like, from what is true
function aisSync(){const S=BTL.st;if(!aisHere()||!S)return;AIS.B.forEach((_,i)=>{const p=props.find(q=>q.kind==='btfs'+i),v=S.fbSh>>i&1;if(p&&p.m3o.v!==v)rwLook(p,v)});const r=aisP('btrope'),v=S.fbRope?1:0;if(r&&r.m3o.v!==v)rwLook(r,v);
 AIS.mk.forEach((p,i)=>{const on=i>=S.fbRise,id='btmk'+i,n=npcs.find(q=>q.def.id===id);if(on&&!n){const d=NPCS.find(q=>q.id===id);if(d)placeNpc(d)}else if(!on&&n){n.gone=1;npcs=npcs.filter(q=>q!==n)}})}
function aisToll(n,vol){const S=BTL.st,p=aisP('btbell'),X=TX(AIS.bell),Y=FY(9);for(let i=0;i<(n||1);i++)later(i*.9,()=>{if(!aisHere())return;const k=vol||1;tone(196,2.6,'sine',.12*k,194);tone(392,2,'sine',.07*k,390);tone(523,1.5,'sine',.045*k,520);tone(831,.9,'triangle',.03*k,826);noise(.05,.16*k,2400);shake(3);flash('#ffe6b0',.14);vfFx(1.1,q=>vfHoop(X,Y,86,20+110*vfEo3(q),5*(1-q)+.4,VFC.gold,1-q));if(p)for(let j=0;j<5;j++)later(j*.18,()=>rwLook(p,j===4?0:j%2?2:1))})}
// one or two of them get up
async function aisRise(k){const S=BTL.st;btLook('wide',null);if(!BTL.bot)c6Bark('The Bell Prior','Brothers. The aisle.',3.6);c6Snd.iron();shake(4);for(let i=0;i<k&&S.fbRise<AIS.mk.length;i++){const a=AIS.mk[S.fbRise];S.fbRise++;aisSync();const m=btCall('stmonk');if(!m)continue;burst(TX(a[0]),TY(a[1])-6,'#c8c4b8',22,80,70,1.8,.8);noise(.3,.2,300);S.mv=S.mv.filter(q=>q.e!==m);m.bt.x=a[0];m.bt.y=a[1];btGo(m,[m.bt.hx,m.bt.hy],.7).then(()=>btTurn(m));await btWait(.3)}await btWait(.5)}
Object.defineProperty(BTSPOT,'aisle',{enumerable:true,get(){const S=BTL.st;if(!S)return[];const n=aisN(S),all=n===4;return[
 all?{k:'linn',b:'bprior',n:'Stand by Linn · '+(S.fbPull||0)+' of 3',ic:'bell',d:S.fbRope?'Give her your turn. It is her pull, and her count.':'The rope is cut. She is finding another.',t:60,ok:()=>S.fbRope===1,at:[AIS.L[0]-1.3,AIS.L[1]+.5],go:aisPull}
  :{k:'shut',b:'bprior',n:'Open a shutter · '+n+' of 4',d:'Snow comes in, and air. It is a way out for whoever is downstairs.',t:55,at:[AIS.B[aisNext(S)],9.4],go:aisOpen},
 ...(all||S.fbRang||!S.fbRope?[]:[{k:'ring',b:'bprior',n:'Ring it yourself',ic:'bell',d:'It only takes one pull.',t:60,at:[AIS.L[0]-1,AIS.L[1]+.6],go:aisRing}])]}});
async function aisOpen(){const S=BTL.st,i=aisNext(S);if(i<0)return;S.fbSh|=1<<i;aisSync();noiseF(1.2,.16,'bandpass',700,.6);c6Snd.latch();shake(2);const x=TX(AIS.B[i]),y=TY(9);for(let j=0;j<3;j++)vfFx(1.2,k=>vfGlow(x+(j-1)*14,y+30*k,40-26*k,16+24*k,[236,244,255],.45*(1-k)),{delay:j*.08});vfSpray('chip',vfN(26),x,y,44,{v0:20,v:110,up0:0,up:60,g:150,l0:.6,l:1.4,c:[[246,250,255],[206,222,242]],s0:1.2,s:2.8});await btWait(.45);
 const n=aisN(S);if(n===1&&!S.fbRise)await aisRise(alive().length>1?2:1);else if(n===3&&S.fbRise<AIS.mk.length)await aisRise(1);if(n===4)btOnce2('open','All four. Now the bell, and it isn\'t yours.')}
async function aisPull(){const S=BTL.st,n=npcs.find(q=>q.def.id==='btlinn'),r=aisP('btrope');btShot({a:-20,p:9,w:210,d:230,at:[13.8,10.6],k:.66,s:2.8});if(!S.fbPull&&!BTL.bot)c6Bark('The novice','Now.',2.4);await btWait(.45);S.fbPull=(S.fbPull||0)+1;if(n){turnTo(n,-1,0);swing(n,0,1,3)}if(r){rwLook(r,2);later(.4,()=>BTL.st===S&&aisSync())}aisToll(1,.8+S.fbPull*.15);ftext(TX(AIS.L[0]),TY(AIS.L[1])-58,['','ONE','TWO','THREE'][S.fbPull],'#ffe2a0',1.7,1.3);for(const m of btFoes())if(m.boss){m.nt+=25;if(m.wind)btStruck(m,1)}await btWait(.9);if(S.fbPull>=3)S.rung=1}
// it only takes one pull
async function aisRing(){const S=BTL.st,r=aisP('btrope');S.fbRang=1;if(r)rwLook(r,2);aisToll(2);await btWait(1.3);if(!BTL.bot)await new Promise(ok=>{C6.m=1;c6Show(fbCrush,{w:160,h:104,s:3,top:'11%'});C6.t=2.6;const cs=cutscene;story([['prior','Nine. Now you have counted them too.']],()=>{cutscene=cs;C6.m=2;C6.t=0;later(1.1,()=>{c6Hide();ok()})})});
 if(BTL.st!==S)return;noiseF(1.2,.18,'highpass',900,.5);tone(120,1.1,'sawtooth',.05,900);flash('#ffffff',.6);shake(6);S.fbSh=0;S.fbPull=0;S.fbRope=1;S.fbRise=0;mons=mons.filter(m=>m.k!=='stmonk');S.res=S.res.filter(m=>m.k!=='stmonk');const b=S.boss;if(b){b.hp=b.max;b.knee=0;b.wind=null;b.open=0;btPlan(b)}aisSync();await btWait(.5);if(!BTL.bot)later(.5,()=>BTL.st===S&&tockTip('It went back. Ringing it first is the part he is right about.',7))}
{const f=btWon;btWon=function(){const S=BTL.st;return!!(S&&S.rung)||f()}}
{const f=btStage;btStage=function(o){const S=f.apply(this,arguments);if(S.arena==='aisle'){Object.assign(S,{fbSh:0,fbRope:1,fbRopeT:0,fbPull:0,fbRise:0,fbRang:flags.bellRang?1:0});aisSync()}return S}}
{const f=btUnwind;btUnwind=function(){const r=f.apply(this,arguments);aisSync();return r}}
// on his knees he is out of it. Then the minute stands him up. And a new rope, after two turns of his
{const f=btFoeTurn;btFoeTurn=async function(m){const S=BTL.st;if(m.k!=='bprior')return f(m);if(!S.fbRope&&!(--S.fbRopeT>0)){S.fbRope=1;aisSync();const x=TX(AIS.L[0]),y=FY(AIS.L[1]);ring(x,y,'#e8d0a0',26,2);tone(520,.3,'sine',.04,780);ftext(x,y-62,'A NEW ROPE','#ffe2a8',1.1,1.1);if(!(m.knee>0))btPlan(m);await btWait(.5)}
  if(m.knee>0){m.nt=clock+ivl(m);btLook('foe',m);await btCue(m);m.knee--;if(!m.knee){m.hp=Math.ceil(m.max*.55);ftext(wx(m),wy(m)-44,'THE MINUTE STANDS HIM UP','#d8d0f0',1.1,1.3);SFX.undo();btRingOut(m,[216,208,240],60);flash('#d8d0f0',.25);btPlan(m);await btWait(.9)}else{ftext(wx(m),wy(m)-40,'KNEELING','#c8c4d8',.9,.9);await btWait(.4)}return}
  return f(m)}}
{const f=hurtMon;hurtMon=function(m,d){const S=BTL.st,k=S&&m&&m.k==='bprior'&&!m.dead&&!(m.knee>0),r=f.apply(this,arguments);if(k&&m.knee>0){m.knee=3;m.wind=null;m.next=null;m.open=0;btFace12(1,'On his knees',m);swing(m,-1,0,0,6)}return r}}
// how the thinking one plays it, so that it can be measured
{const f=btBotAsk;btBotAsk=async function(h){const S=BTL.st;if(BTL.bot.think&&S.arena==='aisle'&&S.boss){const L=btSpots(),q=L[0],low=h.hp<h.max*.38&&inv.pot>0,w=btFoes().find(m=>m.wind);if(!low&&q&&btSpotOk(q)&&!(w&&Math.random()<.7)&&(q.k==='linn'||S.boss.knee>0||Math.random()<.6))return{k:'spot',i:0,V:{}}}return f(h)}}

// ---------- the aisle ----------
// A nave, not a round: one long straight wall with the shutters in it and the bell over her head, a five-sided end, a porch, and the other long wall behind us.
const AISW=[['n',-90,[[-312,-189],[240,-189]]],['e',-12,[[240,-189],[318,-132],[352,-44],[352,44],[318,132]]],['w',180,[[-312,189],[-352,120],[-352,-120],[-312,-189]]],['s',90,[[318,132],[240,189],[-312,189]]]];
ktMore(Object.fromEntries([['btaisw',{n:'Frostbell: the aisle',g:'Battle stages',big:1,flat:1,vs:4,f(M,{x,z,v}){const o=[x,z],[w,,L]=AISW[v],H=216;M.ref=[x,40,z];
  for(let i=0;i<L.length-1;i++){const A=[x+L[i][0],z+L[i][1]],B=[x+L[i+1][0],z+L[i+1][1]],D=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(D/96));btWallQ(M,'fb_wall',A,B,30,H,o);btWallQ(M,'fb_dado',btOn(A,B,0,2,o),btOn(A,B,1,2,o),0,30,o);btWallQ(M,'stone',btOn(A,B,0,5,o),btOn(A,B,1,5,o),30,36,o);
   for(let k=0;k<=n;k++){if(w==='n'&&k&&k<n)continue;const q=btOn(A,B,k/n,5,o);aisPier(M,q,H,o)}
   if(w==='e'){const c=btOn(A,B,.5,4,o);btHang(M,'fb_shut',A,B,.5,30,62,120,5,o,.85);btArch(M,A,B,.5,38,120,o)}}
  if(w==='n')for(const X of[-312,-264,-168,-72,24,120,216,240])if(X>-300&&X<236)aisPier(M,[x+X,z-184],H,o);
  // beams over the top of it, going off into the dark
  if(w==='n')for(const X of[-264,-168,-72,24,120,216]){p3Beam(M,'wood',[x+X,188,z-186],[x+X,214,z-120],11);p3Beam(M,'wood',[x+X,214,z-120],[x+X,222,z+30],11)}
  if(w==='w'){const A=[x-352,z+120],B=[x-352,z-120];btHang(M,'soot',A,B,.5,64,0,104,3,o,.5);btArch(M,A,B,.5,66,92,o)}
  M.vx=L.map(q=>[x+q[0],H,z+q[1]]).concat(L.map(q=>[x+q[0],0,z+q[1]]))}}]]));
function aisPier(M,q,H,o){b3Prism(M,'stoneD',q[0],q[1],15,13,0,10);b3Prism(M,'stone',q[0],q[1],9.5,8.5,10,150);b3Prism(M,'stoneD',q[0],q[1],10,16,150,168);b3Prism(M,'fb_wall',q[0],q[1],12,12,168,H)}
btInside('btaisle',{name:'Frostbell',bio:'inside',ost:'night',deep:{a:.3,l:1,c:'#eadcc8'},sea:'#10131e',legend:{},
 ground2(g){btFlags(g,1988,['#5c6880','#64708a','#566178','#6a7690','#5e6a84'],40,'#2c3446');const X=btCX(),Y=btCY(),R=rng(1989);
  // the long blue runner, worn grey down the middle, with a brass thread along each edge
  g.fillStyle='rgba(16,20,34,.35)';g.fillRect(X-352,Y-25,704,52);g.fillStyle='#2c4474';g.fillRect(X-352,Y-24,704,48);g.fillStyle='#c8a450';g.fillRect(X-352,Y-21,704,1);g.fillRect(X-352,Y+20,704,1);g.fillStyle='#24385f';for(let x=-352;x<352;x+=16){g.fillRect(X+x,Y-18,8,1);g.fillRect(X+x+8,Y+17,8,1)}for(let i=0;i<1500;i++){const y=(R()+R()+R()-1.5)*13;g.fillStyle=['rgba(120,140,176,.22)','rgba(74,100,150,.3)','rgba(24,36,62,.28)'][R()*3|0];g.fillRect(X-350+R()*696|0,Y+y|0,3+R()*12|0,1)}
  // what the toe of one shoe has done to one tile
  const x=TX(AIS.L[0])+4,y=FY(AIS.L[1])-1;for(const[r,c]of[[12,'rgba(226,224,214,.3)'],[8,'rgba(240,238,228,.5)'],[4,'#fbfaf2']]){g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,r*.5,.2,0,6.3);g.fill()}
  // snow that has come in under the shutters
  for(const b of AIS.B)for(let i=0;i<26;i++){g.fillStyle=R()<.7?'rgba(236,244,255,.7)':'rgba(180,200,228,.5)';g.fillRect(TX(b)-22+R()*44|0,TY(8)+6+R()*R()*16|0,2+R()*6|0,1)}
  btShade(g,300,380,'12,14,24')},
 onLoad(){AISW.forEach(([w,d],i)=>{const p=rtPut('btaisw',15,15,{as:'btaisw'+i,v:i,fy:w==='n'?8:15});p.up=0;p.see=1;p.all=1;p.bt=d*btDeg});AIS.B.forEach((x,i)=>{const p=rtPut('fbshut',x,8,{as:'btfs'+i,fy:8.1});p.up=0;p.bt=-90*btDeg});
  const b=rtPut('fbbell',AIS.bell,8,{as:'btbell',fy:8.1});b.up=0;b.bt=-90*btDeg;const r=rtPut('fbrope',AIS.L[0],AIS.L[1],{as:'btrope',v:1,fy:AIS.L[1]-.2});r.up=0;r.bt=null;
  const C=[[4,9],[20.5,9.6],[24,11],[27,18],[4,20]];for(const[X,Y]of C){const x=Math.floor(X),y=Math.floor(Y),p=rtPut("fbcand",x,y,{as:"btcd"+x+"_"+y,v:1,dx:(X-x)*24,dy:(Y-y)*12,fy:Y});p.bt=Math.atan2(y-15,x-15);p.up=0}for(const x of[8,20]){const p=rtPut('fbstall',x,9,{as:'btst'+x,fy:8.8,dy:-4});p.bt=-90*btDeg;p.up=0}
  c6Cold('btaisle',[[4,10,46,0,130,[.24,.16,.08]],[14,12.4,70,0,150,[.16,.11,.06]],[24,11,46,0,140,[.26,.17,.09]],[15,15,170,0,260,[.2,.19,.22]],[27,18,46,0,120,[.24,.16,.08]]])}},[[.33,.33,.42],[.42,.42,.5]]);
btOutside('aisle','btaisle');BTWHERE.frostbell='aisle';BTAREA.frostbell=[1.45,1.3];
Object.assign(PX_NPC,{btlinn:'linn'});AIS.mk.forEach((_,i)=>{PX_NPC['btmk'+i]='rmonk'});
NPCS.push({id:'btlinn',name:'The novice',map:'btaisle',x:AIS.L[0],y:AIS.L[1],still:1,nolane:1,face:1,spr:()=>S.gob[2],talk:()=>null},...AIS.mk.map(([x,y],i)=>({id:'btmk'+i,name:'A monk',map:'btaisle',x,y,still:1,nolane:1,face:-1,spr:()=>S.gob[0],talk:()=>null})));
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='btaisle'||id==='frostbell')for(const k of['prior','stonemonk'])s.add(k);return s}}
C6.fr.push(dt=>{const S=BTL.st;if(!S||!aisHere()||S.fbSh==null)return;for(let i=0;i<4;i++)if(S.fbSh>>i&1&&fr()<dt*12)parts.push({x:TX(AIS.B[i])+fr()*26-13,y:TY(8)-30+fr()*14,vx:fr()*16-8,vy:16+fr()*18,t:0,life:1.4+fr(),c:'#eef5ff',s:fr()<.7?1:2,g:10})});
// the minute has a colour, here as it has there
C6.ov.push(()=>{if(!aisHere())return;ctx.save();ctx.setTransform(1,0,0,1,0,0);const w=cv.width,h=cv.height,g=ctx.createRadialGradient(w/2,h*.52,Math.min(w,h)*.3,w/2,h*.52,Math.max(w,h)*.62);g.addColorStop(0,'rgba(255,190,90,0)');g.addColorStop(.75,'rgba(180,110,50,.12)');g.addColorStop(1,'rgba(150,190,255,.26)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.restore()});

// ---------- in and out of it ----------
{const f=fbFight;fbFight=function(){if(!btNew())return f();const n=fbN('fbprior'),at=n?[n.x,n.y]:[14,4];fbDrop('fbprior');cutscene=null;C6.cam=null;Object.assign(FB,{on:0,busy:0,arm:0,off:1});const m=spawn('bprior',at[0],at[1],false,{unique:1,temp:1});m.awake=true;btFightGo(m)}}
// a fight that a scene begins: no walking up to it
function btFightGo(m,L){const go=()=>{if(BTL.st||!mons.includes(m))return;if(!canAct()||fadeT>0||BTW.meet){later(.1,go);return}BTW.calm=0;btMeet(m,'step',L||[m])};go()}
{const f=btBossGo;btBossGo=function(b){if(b&&b.k==='bprior'){if(fbOn()&&!flags.bellWon){Object.assign(FB,{off:0,arm:0,busy:1});cutscene='c6';fbTint(1);fbRope(1);const n=fbPut('fbprior',14,4);turnTo(n,-1,0);later(.5,()=>{cutscene=null;fbFight()})}return}return f.apply(this,arguments)}}
{const o=MAPS.frostbell,f=o.onLoad;o.onLoad=function(){f.call(this);if(BTH.rung){FB.echo=1;fbLight();fbRope(1);FBX.forEach((x,i)=>fbShut(i,1));FB.busy=1}else if(btNew()&&BTL.on)FB.off=1}}
{const f=btFinish;btFinish=function(r){const S=BTL.st;if(S&&S.arena==='aisle'){if(S.rung){BTH.rung=1;btHold(()=>{BTH.rung=0;FB.busy=0;mons=mons.filter(m=>m.k!=='stmonk');fbWin()})}}return f.apply(this,arguments)}}
