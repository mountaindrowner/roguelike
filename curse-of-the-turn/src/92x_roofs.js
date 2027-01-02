// ================= the new battles: roofs in the water, and the thing that wades =================
// He fights it from the skiff, with Sella at the stern. Front and back are the prow and the thwart behind it.
// From here there is nothing to hit but reeds: a third of any blow gets through. So:
//   THE HOOK        it draws back first, and no blow stops it. In open water it has the boat, and him in it.
//   POLE BETWEEN THE POTS   the prow goes in between two chimneys. Now the hook holds and nothing moves, and it has to come alongside: two turns, all of it.
// Each pair takes that twice before the chimneys go. When it pulls free the boat swings out into the middle again.
const RFB={lanes:[12.4,17.6],x:11.2,pot:11.7,half:.92},rfHere=()=>!!cur&&cur.id==='btroofs';
BTSKEEP.push('rfLane','rfPots');
Object.assign(BTK,{rstalker:{w:['fire'],r:['slash']}});BTBHP.rstalker=[200,21];BTBOSS.rstalker='It wades where the boats go';
Object.assign(BTI,{hook:{n:'The hook',ic:'claw',big:1,far:1,m:1.35},beak:{n:'Beak',ic:'claw',m:1},wing:{n:'Both wings',ic:'all',big:1,m:1.1}});
BTPLAN.rstalker=n=>['hook','beak','wing','hook','beak'][n%5];
{const f=btPlan;btPlan=function(m){f(m);if(m.next&&/^wing$/.test(m.next.k))m.next.h=null}}
// the hook cannot be broken: it has no seals on it, only a line to the boat
{const f=btFoeTurn;btFoeTurn=async function(m){const S=BTL.st;if(m.k!=='rstalker')return f(m);
 if(m.along&&m.open<=1){m.along=0;m.open=0;[m.bt.hx,m.bt.hy]=S.A.boss;btLook('wide',null);noiseF(.5,.14,'bandpass',700,.6);rfMove(0);ftext(wx(m),wy(m)-60,'IT PULLS FREE','#d8d48a',1,1);await btGo(m,[m.bt.hx,m.bt.hy],.6);btTurn(m);btPlan(m);m.nt=clock+ivl(m)*.5;await btWait(.3);return}
 const w=m.wind;await f(m);if(BTL.st===S&&m.wind&&!w&&m.wind.k==='hook'){m.wind.hold=m.wind.max=99;m.wind.s=[]}}}
const rfHeld=S=>S.rfLane>0&&S.rfPots[S.rfLane-1]>0;
Object.assign(BTDO,{
 beak:(m,I)=>btBlow(m,m.next.h,I),
 wing:(m,I)=>btSweep(m,I,{snd:()=>noiseF(.7,.3,'bandpass',500,.5),sh:9,go:()=>{const[x,y]=vfE(m);for(let i=0;i<5;i++)vfFx(.7,k=>vfGlow(x-210*vfEo3(k),y+(i-2)*20,8+10*Math.sin(3.14*k),14+18*k,[190,226,214],.4*(1-k)),{delay:i*.04})},land:h=>btLate(h,15,'SOAKED','#a8e0d0')}),
 hook:async(m,I)=>{const S=BTL.st,h=m.next.h&&!m.next.h.down?m.next.h:leader(),held=rfHeld(S);btShot({a:-30,p:16,w:330,d:330,at:[14.2,(S.rfY+15)/2],k:.6,s:3});swing(m,-1,0,.3,5);await btWait(.3);
  if(held){const i=S.rfLane-1,y=RFB.lanes[i],at=[14.9,y+(i?-1.7:1.7)];SFX.slam();shake(8);hitstop(.12);ftext(wx(h),wy(h)-44,'IT HOLDS','#ffe08a',1.5,1.2);btFace12(1,'It holds',h);for(const s of[-1,1])vfSpray('chip',vfN(12),TX(RFB.pot),FY(y+s*RFB.half),22,{v0:40,v:130,up0:20,up:110,g:420,l0:.4,l:.9,c:[[176,100,60],[120,70,44]],s0:1.4,s:3,bn:.3});
   S.rfPots=S.rfPots.slice();S.rfPots[i]--;m.along=1;m.open=2;m.wind=null;[m.bt.hx,m.bt.hy]=at;m.nt=clock+ivl(m)*1.25;await btGo(m,at,.5,{slide:1});turnTo(m,-1,i?1:-1);if(!BTL.bot&&!S.rfS1){S.rfS1=1;c6Bark('Sella','It\'s stuck! It has to come round! Now!',3.4)}
   if(!S.rfPots[i]){await btWait(.4);SFX.crash&&SFX.crash();for(const s of[-1,1])vfSpray('chip',vfN(18),TX(RFB.pot),FY(y+s*RFB.half),14,{v0:60,v:190,up0:60,up:170,g:460,l0:.5,l:1.1,c:[[138,82,56],[176,120,90]],s0:1.8,s:4,bn:.2});ftext(TX(RFB.pot),TY(y)-40,'THE POTS GO','#ff9a6a',1.2,1.1);rfSync()}
   await btWait(.5);return}
  // it has the boat
  noiseF(.6,.2,'bandpass',600,.6);shake(6);S.rfDrag=T;const g=await btPress(.42,'def',h);withP(h,()=>hurtP(m.atk*I.m*btK(g,'def')*(h.bt.guard?.5:1),m,{heavy:g<2}));if(!h.down){ftext(wx(h),wy(h)-40,'DRAGGED','#ff8a6a',1.2,1);h.nt+=g===2?0:22}if(!BTL.bot&&!S.rfS2){S.rfS2=1;later(.3,()=>BTL.st===S&&c6Bark('Sella','Not from the stern! Put the nose between something!',4))}await btWait(.5)}});
// only reeds: what the guess over its head says has to say so too
{const f=btGuess;btGuess=function(h,V,m,i){const g=f(h,V,m,i);if(g&&m.k==='rstalker'&&g.d){g.d=Math.max(1,Math.round(g.d*(m.open>0?1:.3)));g.kill=g.d>=m.hp;if(!(m.open>0))g.res=1}return g}}
{const f=btBreak;btBreak=function(m){const r=f.apply(this,arguments);if(m.k==='rstalker'&&m.open)m.open=1;return r}}
Object.defineProperty(BTSPOT,'roofs',{enumerable:true,get(){const S=BTL.st;if(!S||!S.rfPots)return[];const i=rfPick(S);return i<0?[{k:'next',b:'rstalker',n:'Pole for the next roof',d:'These chimneys are gone. There are others a little further on.',t:110,ok:()=>!S.rfLane&&!S.boss.along,at:()=>[P.bt.hx,P.bt.hy],go:async()=>{btLook('wide',null);rfMove(0);noiseF(1.2,.12,'lowpass',500,.6);S.rfPots=[1,1];await btWait(.5);rfSync();for(const p of props)if(/^btpot/.test(p.kind))vfFx(.6,k=>vfRing(p.x,p.y,1,8+18*k,3*(1-k)+.4,[200,236,222],1-k));await btWait(.6)}}]:[{k:'pots',b:'rstalker',n:'Pole between the pots',d:'The prow goes in between two chimneys. What hooks the boat then is stuck to it.',t:60,ok:()=>!S.rfLane&&!S.boss.along,at:()=>S.phase==='choose'?[RFB.pot,RFB.lanes[i]]:[P.bt.hx,P.bt.hy],go:async()=>{btLook('wide',null);SFX.step();rfMove(i+1);await btWait(1.7)}}]}});
const rfPick=S=>S.rfPots[0]>=S.rfPots[1]?S.rfPots[0]>0?0:-1:1;
// ---------- the boat ----------
// Everybody in it is carried by what it does. 0: the middle. 1, 2: between a pair
const RFH=[[[12.6,15],[12.6,15],[12.6,15]],[[11,15],[11,15],[11,15]]],RFK=BTHL.map(r=>r.map(c=>c.slice()));
const rfSeat=L=>BTHL.forEach((r,i)=>r.forEach((c,j)=>{c[0]=L[i][j][0];c[1]=L[i][j][1]}));
function rfMove(l){const S=BTL.st;S.rfLane=l;S.rfTo=[l?RFB.x+.75:RFB.x,l?RFB.lanes[l-1]:15];noiseF(.9,.1,'lowpass',500,.5)}
{const f=btStage;btStage=function(o){if(o.arena==='roofs')rfSeat(RFH);const S=f.apply(this,arguments);if(S.arena==='roofs'){Object.assign(S,{rfLane:0,rfPots:[2,2],rfX:RFB.x,rfY:15,rfTo:[RFB.x,15],rfDrag:-9});if(S.boss)S.boss.along=0;rfSync()}return S}}
{const f=btClose;btClose=function(){const r=BTL.st&&BTL.st.arena==='roofs';const q=f.apply(this,arguments);if(r)rfSeat(RFK);return q}}
{const f=btUnwind;btUnwind=function(N){const r=f.apply(this,arguments),S=BTL.st;if(S&&S.arena==='roofs'&&S.rfPots){S.rfTo=[S.rfLane?RFB.x+.75:RFB.x,S.rfLane?RFB.lanes[S.rfLane-1]:15];rfSync()}return r}}
function rfSync(){const S=BTL.st;if(!S||!rfHere())return;for(const p of props)if(/^btpot/.test(p.kind)){const i=+p.kind[5];p.gone=!(S.rfPots[i>>1]>0)}}
// he jumps to what he hits, and back: nobody runs on water
{const f=btGo;btGo=function(e,to,dur,o){const S=BTL.st;if(S&&S.arena==='roofs'&&e.hero&&e.bt){const d=Math.hypot(to[0]-e.bt.x,to[1]-e.bt.y);if(d>1.3)o=Object.assign({},o,{arc:Math.max(o&&o.arc||0,16+d*6)})}return f(e,to,dur,o)}}
C6.fr.push(dt=>{const S=BTL.st;if(!S||S.arena!=='roofs'||!S.rfTo)return;const k=Math.min(1,dt*4.4),far=Math.abs(S.rfTo[1]-S.rfY)>.5,tx=far?RFB.x-3.9:S.rfTo[0];let dx=(tx-S.rfX)*k,dy=(S.rfTo[1]-S.rfY)*(Math.abs(S.rfX-tx)<.45||!far?k:k*.15);S.rfX+=dx;S.rfY+=dy;
 for(const r of BTHL)for(const c of r){c[0]+=dx;c[1]+=dy}for(const h of party)if(h.bt){h.bt.hx+=dx;h.bt.hy+=dy;if(!S.mv.some(m=>m.e===h)){h.bt.x+=dx;h.bt.y+=dy}h._sl=T}
 const jerk=T-S.rfDrag<.5?Math.sin((T-S.rfDrag)*6.3)*.5:0,X=TX(S.rfX+jerk),Y=FY(S.rfY)-3+Math.sin(T*1.6)*.4,p=props.find(q=>q.kind==='btskiff');if(p){p.x=X;p.y=Y;if(p.m3M){const A=p.m3M.at;A[0]=X;A[1]=Y*B3.k;p._id=0}p.fy=S.rfY-.2}
 for(const h of party)if(h.bt&&!S.mv.some(m=>m.e===h))h.lift=5+Math.sin(T*1.7)*.5;const n=npcs.find(q=>q.def.id==='btsella');if(n){n.rx=S.rfX-1.55+jerk;n.ry=S.rfY;n.lift=6+Math.sin(T*1.7+1)*.5;n._sl=T;n.face=1}
 const B=S.boss;if(B&&!B.dead&&B.bt){const on=Math.max(0,1-Math.abs(B.bt.x-18.4)/3.4);B.lift=Math.max(B.lift||0,0);if(!S.mv.some(m=>m.e===B&&m.arc))B.lift=11*Math.min(1,on*1.6)}
 if(S.boss&&!S.boss.dead&&fr()<dt*1.4)ring(wx(S.boss),FY(S.boss.ry)-2,'#c8f0e0',22,1)});
// the two places in the boat, and the two places it will fit
{const f=btPlaces;btPlaces=function(al){if(!rfHere())return f(al);const S=BTL.st;for(const r of[0,1]){const c=BTHL[r][1];btRingOn(TX(c[0]),FY(c[1])-7,10,r?'#a8b8ea':'#ffd060',1.4,al*(r?.4:.75))}const b=S.A.boss;if(S.boss&&!S.boss.along)btRingOn(TX(b[0]),FY(b[1])-2,26,'#ff6a4a',1.8,al*.5);
 if(!S.rfLane)RFB.lanes.forEach((y,i)=>{if(!(S.rfPots[i]>0))return;ctx.save();ctx.globalAlpha=al*(.35+.2*Math.sin(T*3));ctx.strokeStyle='#ffe08a';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(TX(RFB.pot),FY(y)-4,15,7,0,0,6.3);ctx.stroke();ctx.restore()})}}
// the line it has on him, while it draws back
C6.gr.push(()=>{const S=BTL.st;if(!S||!rfHere()||!S.boss)return;const X=TX(S.rfX),Y=FY(S.rfY)-3;ctx.save();ctx.fillStyle='rgba(8,26,22,.45)';ctx.beginPath();ctx.ellipse(X,Y+3,64,14,0,0,6.3);ctx.fill();ctx.strokeStyle='rgba(200,236,222,.28)';ctx.lineWidth=1;for(let i=0;i<2;i++){const q=(T*.4+i*.5)%1;ctx.globalAlpha=1-q;ctx.beginPath();ctx.ellipse(X,Y+3,60+q*16,13+q*6,0,0,6.3);ctx.stroke()}ctx.globalAlpha=1;
 const m=S.boss;if(m.wind&&m.wind.k==='hook'&&!m.dead){const a=.5+.35*Math.sin(T*7),x0=wx(m),y0=FY(m.ry)-3,x1=X+50,y1=Y;ctx.strokeStyle='rgba(255,70,40,'+a+')';ctx.lineWidth=3;ctx.setLineDash([8,5]);ctx.lineDashOffset=T*26;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x0,y0);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle=rfHeld(S)?'rgba(255,224,138,'+a+')':'rgba(255,70,40,'+a+')';ctx.beginPath();ctx.ellipse(X,Y+2,66,17,0,0,6.3);ctx.stroke()}ctx.restore()});
// ---------- the place ----------
ktMore({
 btskiff:{n:'The reed cuts: the skiff',g:'Battle stages',big:1,f(M,{x,z}){fmSkiff(M,x,z,{L:112});p3Post(M,'winS',x-44,z+8,3.4,12,18);p3Beam(M,'woodL',[x-50,12,z-8],[x-12,13,z-10],2.4)}},
 // the long roof it stands on, a hand's breadth under the water and a hand's breadth out of it
 btroofl:{n:'The reed cuts: the long roof',g:'Battle stages',big:1,flat:1,f(M,{x,z}){const c=z-12,o={ref:[x,-90,c],ol:false},R=rng(1991);M.ref=[x,10,c-60];for(const s of[-1,1])for(let i=0;i<6;i++){const a=x-72+i*26,h=8+R()*2,e=c+s*(78+R()*10);b3Q(M,'rc_tile',[a,-5,e],[a+26,-5,e],[a+26,h,c],[a,h,c],26,80,Object.assign({sh:s>0?1.1:.8},o))}p3Beam(M,'wood',[x-78,9.4,c],[x+90,9.4,c],3.4);for(const a of[-60,70])p3Beam(M,'wood',[x+a,9,c],[x+a+14,-3,c+60],2.6);kbx(M,'k_brick',x+84,c+44,17,16,-4,20);kbx(M,'stone',x+84,c+44,20,19,20,23)}}});
const rfReeds=()=>{const R=rng(1992);for(let i=0;i<120;i++){const a=R()*6.283,w=Math.cos(a),q=Math.sin(a),r=9.1+R()*3.6,tx=15+w*r,ty=15+q*r;if(w>.1&&Math.abs(q)<.16)continue;const h=[20,29,40,54,64][Math.min(4,(r-9.1)*1.5+R()|0)],v=i%5,W_=r>10.5?62:40;props.push({img:()=>rcReed(v,h,W_),kind:'rcreed',x:TX(tx),y:FY(ty)+3,tx:Math.round(tx),ty:Math.round(ty),fy:ty+.2,ph:R()*6,pid:'rf'+i,solid:0,bt:a})}};
btGround('btroofs',{name:'The Reed Cuts',bio:'village',ost:'capwood',sea:'#1c3a34',water:MAPS.reedcuts.water,legend:{},rows:Array.from({length:30},()=>'~'.repeat(30)),
 ground2(g){const R=rng(1993),X=btCX(),Y=btCY();for(let i=0;i<900;i++){const a=R()*6.283,r=(R()<.7?170+R()*140:R()*170)|0,h=R();g.fillStyle=['#5c8240','#6e9448','#4c7038','#82a856'][(h*4)|0];g.fillRect(X+Math.cos(a)*r|0,Y+Math.sin(a)*r/2|0,1+R()*3|0,1)}},
 onLoad(){map[15][15]=0;const P_=(k,x,y,o)=>{const p=rtPut(k,x,y,Object.assign({as:k+x+'_'+y},o));p.up=0;return p},far=(k,x,y,o)=>{const p=P_(k,x,y,o);p.bt=Math.atan2(y-15,x-15);return p};
  Object.assign(P_('btroofl',18,15,{fy:9}),{bt:null,all:1});const s=P_('btskiff',11,15,{as:'btskiff'});s.bt=null;RFB.lanes.forEach((y,i)=>[-1,1].forEach((q,j)=>{const Y=y+q*RFB.half,ty=Math.floor(Y),p=P_('rcpot',11,ty,{as:'btpot'+(i*2+j),dx:(RFB.pot-11)*24,dy:(Y-ty)*12,fy:Y});p.bt=null}));
  far('rcroof',9,8);far('rcroof',21,7);far('rcroof',24,11);far('rctower',15,5);far('rclamp',6,10,{lamp:'w',lh:52,r:5});far('rclamp',25,8,{lamp:'w',lh:52,r:5});far('rcroof',5,20);far('rcroof',22,23);rfReeds()}});
btOutside('roofs','btroofs');BTWHERE.reedcuts='roofs';BTAREA.reedcuts=[1.5,1.35];SWAMP.rcreed=1.6;
Object.assign(PX_NPC,{btsella:'sella'});NPCS.push({id:'btsella',name:'Sella',map:'btroofs',x:10,y:15,still:1,nolane:1,face:1,spr:()=>S.gob[2],talk:()=>null});
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='btroofs'||id==='reedcuts')for(const k of['stalker','sella'])s.add(k);return s}}
Object.assign(BGP,{reeds:{ap:['#5c7a68','#2c4a42'],cl:1,f:()=>{const R=rng(1994);return[[0,bgHills(R,30,{n:6,fade:.6,haze:'#a8b8b0',folds:[[10,7,['#7c9488','#6c8478','#5c7468','#506858','#445a4c','#3a4c40'],3],[19,4,['#6c8468','#5c7458','#4c6448','#40563c','#364a34','#2c3e2c'],3]],put(g,i,t){if(i===0)for(const x of[260,720,1190]){const y=t(x);g.fillStyle='#50645c';g.fillRect(x,y-17,9,19);g.fillRect(x-1,y-18,11,2);g.fillRect(x+3,y-23,3,5);g.fillStyle='#64786e';g.fillRect(x,y-16,2,17);g.fillStyle='#384842';g.fillRect(x+3,y-13,3,6)}if(i===1)for(const x of[120,420,560,900,1040])BGROOF(g,x,t(x)+2,1,'#8a7a50','#50584e')}}),0],
 [.08,bgMk(BGW,26,g=>{for(let x=0;x<BGW;x++){const h=8+hash(x,3)*12*(.5+.5*Math.sin(x*.021)+.3);g.fillStyle=['#4a5630','#5a6234','#6e7440','#847f48'][hash(x,9)*4|0];g.fillRect(x,26-h|0,1,h+1|0);if(hash(x,5)<.08){g.fillStyle='#5a3a24';g.fillRect(x,(26-h|0)-3,2,4)}}}),-4]]}}});BGAT.btroofs='reeds';
// ---------- in and out of it ----------
function rfGo(){const m=spawn('rstalker',53,12,false,{unique:1,temp:1});m.awake=true;RC.on=0;RC.off=1;btFightGo(m)}
{const f=btBossGo;btBossGo=function(b){if(b&&b.k==='rstalker'){if(rcOn()&&!flags.stalk)rfGo();return}return f.apply(this,arguments)}}
{const f=btFinish;btFinish=function(r){const S=BTL.st;if(S&&S.arena==='roofs'&&r==='won')btHold(()=>rcWon());return f.apply(this,arguments)}}
{const f=btBotAsk;btBotAsk=async function(h){const S=BTL.st;if(BTL.bot.think&&S.arena==='roofs'&&S.boss){const w=S.boss.wind,q=btSpots()[0];if(q&&btSpotOk(q)&&(q.k==='next'||w&&w.k==='hook'||S.boss.next&&S.boss.next.k==='hook'))return{k:'spot',i:0,V:{}};if(!S.boss.along&&!w&&h.hp<h.max*.6&&inv.pot>0)return{k:'item',i:'pot',m:h};if(!S.boss.along&&w&&w.k==='hook')return{k:'guard'}}return f(h)}}
