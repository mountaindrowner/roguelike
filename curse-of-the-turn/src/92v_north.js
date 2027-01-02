// ================= the new battles: the north, and where the light ends =================
// Three grounds in the snow: a hollow in the pines, the street at Rimehollow's gate, and a shelf on the ridge with nothing in front of it.
// WINTER WOLVES know how far a lantern reaches. Turn the sled and the guard's light falls across their front line: none of them will stand in it.
// They go back and circle, and the only thing that comes out of the dark is a leap, which shows before it lands. Then the sled slips round and has to be turned again.
// Two small things besides: a bat with ice on its wings, and a heap of snow that gets up (drawn by tools/winter.py from our own bat and slime).
Object.assign(MD,{frostbat:Object.assign({},MD.bat,{n:'Frost Bat',spr:'frostbat',hp:9,atk:5,xp:7,col:'#b8d0e6',d:'The ice on its wings is older than the town.'}),
 drift:Object.assign({},MD.slime,{n:'A Drift',spr:'drift',hp:17,atk:5,xp:9,split:0,col:'#dce8f6',d:'It was part of the hill until you walked past.'})});
MS.frostbat=MS.bat;MS.drift=MS.slime;
Object.assign(PX_HIT,{frostbat:PX_HIT.bat,drift:PX_HIT.slime});
Object.assign(BTWALK,{rwolf:[1.7,3.9],frostbat:[2,3.6],drift:[.7,1.6],wolf:[1.7,3.9]});
Object.assign(BTK,{rwolf:{w:['fire','blunt']},frostbat:{w:['pierce','fire']},drift:{w:['fire','blunt'],r:['pierce']}});
Object.assign(BTI,{rush:{n:'Down the street',ic:'all',big:1,m:1.15,row:1},circle:{n:'Keeping out of the light',ic:'wait'},cold:{n:'Cold breath',ic:'spit',far:1,m:.8},thump:{n:'Thump',ic:'ram',m:1},bury:{n:'Bury him',ic:'web',big:1,m:1.7}});
const btLit=()=>{const S=BTL.st;return!!(S&&S.litT&&S.litT>clock)};BTSKEEP.push('litT');
const btWolves=()=>btFoes().filter(m=>m.k==='rwolf');
Object.assign(BTPLAN,{rwolf:(n,m)=>btLit()?n%2?'pounce':'circle':n%5===0&&btWolves().length>1?'howl':['bite','pounce','bite','rush'][n%4],frostbat:n=>['bite','cold','bite','shriek'][n%4],drift:n=>n%3===1?'bury':'thump'});
{const f=btPlan;btPlan=function(m){if(m.k==='rwolf'&&!m.dead&&btLit()&&m.bt.r===1){const k=BTPLAN.rwolf(m.bt.n,m);m.next={k,h:k==='pounce'?btCover()||alive().slice().sort((a,b)=>a.hp-b.hp)[0]:null};return}f(m);if(m.next&&/^(rush|circle)$/.test(m.next.k))m.next.h=null}}
{const f=btSeat;btSeat=function(m,r){return f(m,m.k==='rwolf'&&btLit()?1:r)}}
Object.assign(BTDO,{
 rush:(m,I)=>btSweep(m,I,{snd:SFX.slam,sh:9,go:()=>{const[x,y]=vfE(m);SFX.whoosh();for(let i=0;i<4;i++)vfFx(.6,k=>vfGlow(x-150*vfEo3(k),y+(i-1.5)*18,10,16+20*k,[226,238,252],.45*(1-k)),{delay:i*.05});vfSpray('chip',vfN(18),x-20,y,6,{v0:60,v:210,up0:20,up:120,g:360,l0:.3,l:.8,c:[[240,246,255],[190,208,230]],s0:1.4,s:3.4})},land:h=>btPushed(h,15)}),
 circle:async m=>{btLook('foe',m);const y=m.bt.hy,to=y>15?-.9:.9;ftext(wx(m),wy(m)-26,'KEEPS TO THE DARK','#a8bcd8',.8,.8);await btGo(m,[m.bt.hx+.5,y+to],.34);await btGo(m,[m.bt.hx,m.bt.hy],.34);btTurn(m)},
 cold:(m,I)=>btBlow(m,m.next.h,I,{c:[170,214,244],c2:[240,250,255],r:7,land:h=>btLate(h,16,'CHILLED','#a8e0ff')}),
 thump:(m,I)=>btBlow(m,m.next.h,I),bury:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btLate(h,45,'BURIED','#e8f2ff')})});
{const f=BTDO.howl;BTDO.howl=async function(m,I){await f(m,I);if(m.k==='rwolf')for(const q of btWolves())if(q!==m){q.nt=Math.max(clock+1,q.nt-25);ftext(wx(q),wy(q)-26,'QUICKENED','#c8e0ff',.9,.9)}}}

// ---------- the light ----------
const btSledP=()=>props.find(p=>p.kind==='rhsled');
const BTLITN=270;// how long it holds, on the clock: two turns and a half
function btSledOn(quiet){const S=BTL.st;S.litT=clock+BTLITN;if(!quiet){flash('#ffeab0',.35);shake(2);c6Snd.latch();tone(660,.9,'sine',.05,990);tone(1320,.7,'sine',.03,0,.08)}
 for(const m of btWolves()){if(m.bt.r===0){if(!quiet)later(.15,()=>ftext(wx(m),wy(m)-26,'DAZZLED','#ffe9a0',1,.9));const c=btFree(1);if(c>=0){m.bt.r=1;m.bt.c=c;[m.bt.hx,m.bt.hy]=btSlot(m);if(quiet){m.bt.x=m.bt.hx;m.bt.y=m.bt.hy}else{m.nt+=25;btGo(m,[m.bt.hx,m.bt.hy],.4).then(()=>btTurn(m))}}else m.nt+=70;if(m.wind&&!quiet)btStruck(m,2)}if(!m.wind)btPlan(m)}}
{const f=btStage;btStage=function(o){const S=f.apply(this,arguments);S.litT=0;if(S.arena==='street'){if(flags.sled==='taken'){const p=btSledP();if(p)p.gone=1,p.bt=null,p.off=1}if(rhTurned()&&btWolves().length)btSledOn(1)}BTH.kinds=o.foes.map(m=>m.k);return S}}
// it holds for a while; then the ice lets go of it
C6.fr.push(()=>{const S=BTL.st;if(!S||S.arena!=='street')return;const on=btLit()||!S.litT&&0,p=btSledP();if(!p||p.off)return;if(S.litT&&!on){S.litT=0;if(S.phase!=='won'){SFX.whoosh();later(.2,()=>BTL.st===S&&ftext(TX(BTSLED[0]),TY(BTSLED[1])-20,'IT SLIPS ROUND','#ffe9a0',1,1))}for(const m of btWolves())if(!m.wind)btPlan(m)}if(p._on!==on){p._on=on;rwLook(p,on?1:0)}});
const BTGUARD=[10,10],BTSLED=[13,10];
function btSnowFall(row,why){const S=BTL.st;SFX.slam();shake(8);for(const m of btFoes().filter(m=>row==null||m.bt.r===row)){const[x,y]=vfE(m);for(let i=0;i<3;i++)vfFx(.5,k=>vfGlow(x+(i-1)*9,y,100*(1-k*k)+6,15,[238,245,255],.75),{delay:i*.05});later(.42,()=>vfSpray('chip',vfN(20),x,y,8,{v0:40,v:150,up0:30,up:150,g:380,l0:.4,l:1,c:[[246,250,255],[196,212,234]],s0:1.6,s:4,bn:.2}))}}
{const SLED={k:'sled',n:'Turn the sled',d:'The guard\'s light falls across their front line. No wolf will stand in it.',t:60,ok:()=>!btLit(),at:[12.6,11.2],go:async()=>{btLook('wide',null);flags.sled='on';btSledOn();await btWait(.7)}},
 EAVES={k:'eaves',n:'Shake the eaves',d:'The snow on the roof comes down on their back line. Once.',one:1,t:60,at:[15,10.5],go:async h=>{btLook('wide',null);btSnowFall(1);await btWait(.42);btAllHit(h,btPow()*.9,'snow',{row:btFoes().some(m=>m.bt.r===1)?1:0,each:m=>{m.nt+=35;btStruck(m,1)}})}};
 Object.defineProperty(BTSPOT,'street',{enumerable:true,get:()=>[flags.sled==='taken'||!btWolves().length?EAVES:SLED]});
 BTSPOT.ridge=[{k:'hang',n:'Shout at the snow',d:'Everything hanging over the ridge comes down on them. Once.',one:1,at:[14,12.6],go:async h=>{btLook('wide',null);SFX.warn();btRingOut(h,[226,238,255],80);await btWait(.45);btSnowFall(null);const p=props.find(q=>q.kind==='bthang');if(p)rwLook(p,1);await btWait(.42);shake(12);btAllHit(h,btPow()*1.2,'snow',{each:m=>{m.nt+=30;btStruck(m,1)}})}}];
 BTSPOT.pines=[{k:'powder',n:'Kick up the powder',d:'For two of his turns, half of what is aimed at us misses. Once.',one:1,t:50,at:[14,13.2],go:async h=>{const S=BTL.st;S.smoke=2;S.smoker=h;btVeils();SFX.whoosh();for(const q of alive())for(let i=0;i<4;i++){const[x,y]=vfE(q);vfFx(1,k=>vfGlow(x+(i-1.5)*14,y-4,10+26*k,16+16*k,[236,244,255],.5*(1-k)),{delay:i*.06})}await btWait(.5)}}]}

// ---------- the distance: white tops, and pines with snow on them ----------
function bgPines(R,h,o){return bgMk(BGW,h,g=>{for(let r=0;r<o.rows;r++){const y0=h*(.62+.38*r/Math.max(1,o.rows-1));for(let x=0;x<BGW;x+=o.r*(.7+R()*.9)){const H_=o.h*(.6+R()*.7),W=H_*.34,C=o.c[R()*o.c.length|0];for(const X of[x,x-BGW,x+BGW]){if(X<-20||X>BGW+20)continue;for(let j=0;j<H_;j++){const t=j/H_,tier=(t*4)%1,w=W*(t*.55+tier*.5*(.4+t)+.04),y=Math.round(y0-H_+j);for(let i=-Math.ceil(w);i<=w;i++){const e=hash(Math.round(X+i)*3+r,y*5),sn=tier>.55-.25*(i<0)&&e>.35||tier>.82;g.fillStyle=sn?i<w*.3?C[0]:C[1]:i<0?C[2]:C[3];g.fillRect(Math.round(X+i),y,1,1)}}}}}g.fillStyle=o.foot;g.fillRect(0,h-1,BGW,1)})}
const BGSN={folds:[[14,7,['#f0f6fd','#cddaec','#a4b6d2','#8ca4c4','#6880a4','#4e6488'],5],[22,6,['#f6faff','#d4e0f0','#a8bad6','#7c96b4','#587494','#40587a'],6]]};
Object.assign(BGP,{
 snow:{ap:['#d4dfee','#8c9fc0'],cl:1,f:()=>{const R=rng(1982);return[[0,bgPeaks(R,96,{n:11,amp:66,base:14,snow:.5,fade:.5,c:['#5c6c98','#7686b0','#a4b4d4','#c6d4ea','#ffffff'],haze:'#d8e2f0'}),0],[.02,bgHills(R,36,{fade:.4,haze:'#d0dcec',folds:BGSN.folds,put(g,i,t){if(i===1)for(const x of[330,980,1290])for(let k=0;k<5;k++)BGROOF(g,x+k*8+(k&1)*3,t(x+k*8)+2+(k&1),1,'#d8b450','#e8f0fa')}}),-2],
  [.1,bgPines(R,34,{rows:3,r:9,h:19,foot:'#c4d2e6',c:[['#f4f9ff','#c8d8ec','#4c6c7c','#2c4458'],['#e8f0fa','#b4c8e0','#40606c','#243c4c'],['#ffffff','#d4e2f2','#587888','#345060']]}),-10]]}},
 ridge:{ap:['#c4d2e6','#8496b8'],cl:1,f:()=>{const R=rng(1983);return[[0,bgPeaks(R,92,{n:7,amp:42,base:14,snow:.8,fade:.5,c:['#64749f','#8292ba','#aab8d6','#c8d4ea','#ffffff'],haze:'#dfe8f4'}),0],[.02,bgPeaks(R,50,{n:11,amp:22,base:5,snow:.6,fade:.75,c:['#56688f','#7486aa','#98a8c8','#bccae2','#f8fbff'],haze:'#d4deec'}),-4],[.07,bgHills(R,40,{n:9,fade:.35,haze:'#ccd8ea',folds:[[16,9,['#eef4fc','#c4d2e6','#98aac8','#6c88a4','#4c6884','#38506c'],6]]}),-20]]}}});
Object.assign(BGAT,{btpines:'snow',btstreet:'snow',btridge:'ridge'});

// ---------- a hollow in the pines: trodden flat by something that goes round and round it ----------
const btSnowBits=(g,seed,r0,n)=>{const R=rng(seed),X=btCX(),Y=btCY();for(let i=0;i<n;i++){const a=R()*6.283,r=Math.sqrt(R())*r0,x=X+Math.cos(a)*r,y=Y+Math.sin(a)*r/2,w=8+R()*26;g.fillStyle=R()<.5?'rgba(150,174,208,.2)':'rgba(255,255,255,.4)';g.beginPath();g.ellipse(x,y,w,w*.2,0,0,6.283);g.fill()}for(let i=0;i<n*3;i++){const a=R()*6.283,r=Math.sqrt(R())*r0;g.fillStyle=R()<.6?'#ffffff':'#a8bcd6';g.fillRect(X+Math.cos(a)*r|0,Y+Math.sin(a)*r/2|0,1+R()*2|0,1)}};
// paw prints round a ring, two by two
const btPaws=(g,cx,cy,rx,a0,a1,wob)=>{let k=0;for(let a=a0;a<a1;a+=9/rx){const r=rx+Math.sin(a*5)*wob,x=cx+Math.cos(a)*r+(k%2?2.4:-2.4),y=cy+Math.sin(a)*r/2;k++;g.fillStyle='rgba(84,106,146,.5)';g.fillRect(x|0,y|0,3,2);g.fillStyle='rgba(84,106,146,.38)';g.fillRect((x|0)+(k%2?3:-1),(y|0)-1,1,1);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(x|0,(y|0)+2,3,1)}};
btGround('btpines',{name:'Hushpine',bio:'snow',ost:'capwood',sea:'#b4c4da',legend:{',':{},T:ktTree('snowpine','bluespruce','snowpine','fir','snowpine'),D:ktTree('deadpine'),u:ktPlant(['snowbush','juniper','stillbush']),d:ktProp('c6drift',{solid:0}),r:ktProp('rackdry'),s:ktPlant(['snowdrop'],{solid:0})},
 rows:btSheet(83,{r:8.5,thick:.78,tuft:.03,edge:a=>Math.sin(a*2+1.2)*.7+Math.sin(a*5)*.35},A=>{for(const[d,r]of[[-66,8.2],[-12,8.6],[-132,8.3],[152,8.2]])A.pol(d,r,'d');for(const[d,r]of[[-86,8],[-40,8.4],[-112,7.9],[8,8.3],[24,8.2],[-150,7.8],[170,7.8]])A.pol(d,r,'u');A.pol(-52,8.6,'D').pol(-100,8.9,'D');for(const[d,r]of[[-72,7.2],[-30,7.4],[-120,7]])A.pol(d,r,'s')}),
 ground2(g){btSnowBits(g,1984,215,60);btPaws(g,btCX(),btCY(),168,-2.9,1.1,12)}});
btOutside('pines','btpines');

// ---------- the street at the gate: yellow plaster, shut shutters, and a man holding up a lantern ----------
btGround('btstreet',{name:'Rimehollow',bio:'snow',ost:'night',sea:'#b0c0d8',legend:{',':{},T:ktTree('snowpine','bluespruce','fir','snowpine'),u:ktPlant(['snowbush','juniper']),d:ktProp('c6drift',{solid:0}),w:ktProp('rhwood',{big:1}),c:ktProp('rhcart',{big:1}),k:ktProp('barrels'),n:ktProp('wellold'),F:ktProp('stonewall'),l:ktProp('lamppost')},
 rows:btSheet(89,{r:9.6,thick:.7,tuft:.03,edge:a=>Math.pow(Math.abs(Math.sin(a)),3)*1.3},A=>{A.path([[0,16],[7,15],[14,15.4],[22,14.6],[29,15]],'=',2);for(let y=3;y<10;y++)for(let x=3;x<28;x++)A.put(x,y,'.');for(let x=3;x<28;x+=2)A.put(x,1,'T').put(x+1,2,'T');for(let y=9;y<14;y++)for(let x=22;x<28;x++)A.put(x,y,'.');
  A.put(20,9,'w').put(6,11,'c').put(23,17,'n').put(17,8,'k').put(25,14,'l').put(11,8,'d').put(22,8,'d').put(5,13,'d').put(8,20,'u').put(22,21,'u').put(4,18,'u').put(26,19,'u');for(const x of[9,10,11,12,13])A.put(x,23,'F')}),
 bld:[rhHouse('cottage',7,7,{open:1}),rhHouse('townhouse',13,6,{r:{chim:'r'}}),rhHouse('tallhouse',19,6,{}),rhHouse('cottage',25,11,{r:{chim:'l'}})],
 ground2(g){btSnowBits(g,1985,230,50);const x=TX(BTGUARD[0]),y=FY(BTGUARD[1]);btPaws(g,x,y,118,-.5,2.3,6);btPaws(g,x,y,132,-.3,2,9);g.fillStyle='rgba(110,130,164,.35)';for(const o of[-7,7])for(let i=0;i<300;i+=1)g.fillRect(40+i*2,15.6*12+o+Math.sin(i*.05)*3|0,2,2)},
 onLoad(){const p=rtPut('rhsled',BTSLED[0],BTSLED[1],{v:0});p.bt=null;p.up=0;map[BTSLED[1]][BTSLED[0]]=0;lamps.push({x:TX(BTGUARD[0])+6,y:FY(BTGUARD[1])-34,k:'c',tx:BTGUARD[0],ty:BTGUARD[1],r:5})}});
btOutside('street','btstreet');
Object.assign(PX_NPC,{btguard:'rguard'});NPCS.push({id:'btguard',name:'The guard',map:'btstreet',x:BTGUARD[0],y:BTGUARD[1],still:1,nolane:1,face:1,spr:()=>S.gob[1],talk:()=>null});
// the pool he stands in, with an edge to it; and, when the sled is up, the long bar across the road
C6.gr.push(()=>{if(!cur||cur.id!=='btstreet')return;const dk=1.1-dayLight()*.66,fl=rhFl(),A=TX(BTGUARD[0]),B=FY(BTGUARD[1])-2,rx=84;ctx.save();ctx.globalCompositeOperation='lighter';
 ctx.save();ctx.translate(A,B);ctx.scale(1,.5);let G=ctx.createRadialGradient(0,0,4,0,0,rx);G.addColorStop(0,'rgba(255,168,60,'+(.62*dk*fl)+')');G.addColorStop(.7,'rgba(230,126,40,'+(.34*dk*fl)+')');G.addColorStop(1,'rgba(200,100,30,'+(.2*dk*fl)+')');ctx.fillStyle=G;ctx.beginPath();ctx.arc(0,0,rx,0,6.2832);ctx.fill();ctx.restore();ctx.globalAlpha=.5*dk;ctx.strokeStyle='#ffbe6e';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(A,B,rx,rx/2,0,0,6.2832);ctx.stroke();ctx.globalAlpha=1;
 const S=BTL.st,t=S&&S.litT?S.litT-clock:0;if(t>0){const k=Math.min(1,.45+t/120),x0=TX(13.2),y0=FY(9.7),R_=9.6*24;G=ctx.createRadialGradient(x0,y0*2,8,x0,y0*2,R_);G.addColorStop(0,'rgba(255,128,30,'+(.2*dk*fl*k)+')');G.addColorStop(.6,'rgba(236,112,24,'+(.115*dk*fl*k)+')');G.addColorStop(.94,'rgba(214,92,18,'+(.06*dk*fl*k)+')');G.addColorStop(1,'rgba(200,84,16,0)');ctx.save();ctx.scale(1,.5);ctx.fillStyle=G;for(let i=0;i<7;i++){const e=i*.085-.18;ctx.beginPath();ctx.moveTo(x0,y0*2);ctx.arc(x0,y0*2,R_,.1+e,1.34-e);ctx.closePath();ctx.fill()}ctx.restore()}
 ctx.restore()});

// ---------- the shelf on the ridge: crags behind, the freight tube along their foot, and on the other side the weather ----------
const btRdg=g=>208+Math.sin(g*3*btDeg+1)*10+Math.sin(g*7*btDeg)*6;
btGround('btridge',{name:'The Ridge',bio:'snow',ost:'night',sea:'#8ca0c0',rise:()=>0,sharpTop:1,rows:Array.from({length:30},()=>'.'.repeat(30)),legend:{},
 ground2(g){const R=rng(1986),X=btCX(),Y=btCY();g.fillStyle='#8c9fc0';g.fillRect(0,0,MW*TW,MH*TH);for(let i=0;i<700;i++){const a=R()*6.283,r=190+R()*230,w=20+R()*70;g.fillStyle=['rgba(168,186,214,.3)','rgba(120,140,176,.28)','rgba(206,220,238,.25)'][R()*3|0];g.beginPath();g.ellipse(X+Math.cos(a)*r,Y+Math.sin(a)*r/2,w,w*.14,0,0,6.283);g.fill()}
  const path=k=>{g.beginPath();for(let a=0;a<=360;a+=5){const r=btRdg(a)+k;g[a?'lineTo':'moveTo'](X+Math.cos(a*btDeg)*r,Y+Math.sin(a*btDeg)*r/2)}g.closePath()};
  path(0);g.fillStyle='#5c6a86';g.fill();path(-5);g.fillStyle='#dbe6f2';g.fill();g.save();path(-5);g.clip();for(let y=0;y<MH*TH;y+=1)if(hash(y,3)<.3){g.fillStyle='rgba(255,255,255,.28)';g.fillRect(X-220+R()*200,y,60+R()*160,1)}btSnowBits(g,1987,215,64);
  // rock the wind has swept bare, and the mail rail's sleepers going across
  for(let i=0;i<9;i++){const a=R()*6.283,r=120+R()*70,x=X+Math.cos(a)*r,y=Y+Math.sin(a)*r/2,w=9+R()*17;g.fillStyle='#7888a4';g.beginPath();g.ellipse(x,y,w,w*.22,0,0,6.283);g.fill();for(let j=0;j<9;j++){g.fillStyle=j%2?'#f2f7fd':'#66768f';g.fillRect(x-w+R()*w*2|0,y-3+R()*6|0,3+R()*6|0,1)}g.fillStyle='#9aa8c0';g.beginPath();g.ellipse(x-1,y-1,w*.8,w*.2,0,0,6.283);g.fill()}
  btPaws(g,X,Y,150,-.6,3,9);g.restore();btShade(g,235,330,'110,128,164')},
 onLoad(){const c=rtPut('btshelf',15,15,{as:'btshelf'});c.up=0;c.all=1;const P_=(k,d,r,o)=>{const[tx,ty]=btTile(d,r),p=rtPut(k,tx,ty,Object.assign({as:k+d,fy:ty},o));p.bt=d*btDeg;p.up=0;return p};P_('wgcrag',-62,238,{v:3});P_('wgcrag',-95,232,{v:2});P_('wgcrag',-126,240,{v:3});P_('wgcrag',-22,252,{v:2});P_('wgcrag',-158,250,{v:1});P_('wgcrag',12,262,{v:0});P_('bthang',-80,214,{v:0});for(const[d,r]of[[-52,196],[-68,186],[-112,186],[-128,196]])P_('wgtube',d,r,{v:0})}});
btOutside('ridge','btridge');
ktMore({
 btshelf:{n:'The ridge: the shelf',g:'Battle stages',big:1,flat:1,f(M,{x,z}){const o=[x,z],N=36;M.ref=[x,30,z];for(let i=0;i<N;i++){const a=btV(o,i*10,btRdg(i*10)-4),b=btV(o,i*10+10,btRdg(i*10+10)-4),c=btV(o,i*10,btRdg(i*10)-15),d=btV(o,i*10+10,btRdg(i*10+10)-15),h=3+((i*5)%4),m=btV(o,i*10+5,200);b3Q(M,'c6_snow',[a[0],1,a[1]],[b[0],1,b[1]],[d[0],h,d[1]],[c[0],h,c[1]],36,11,{ref:[m[0],-20,m[1]],ol:false,sh:1.05})}
   M.dyn=D=>{D.ref=[o[0],-90,o[1]];for(let i=0;i<N;i++){const g=(i*10+5)*btDeg;if(Math.cos(g)*C3.si+Math.sin(g)*C3.co<.02)continue;const a=btV(o,i*10,btRdg(i*10)-3),b=btV(o,i*10+10,btRdg(i*10+10)-3),k=1+.06*Math.sin(i*2.4),a2=btV(o,i*10,(btRdg(i*10)-20)*k),b2=btV(o,i*10+10,(btRdg(i*10+10)-20)*k);p3Q(D,'wg_rock',[a2[0],-70,a2[1]],[b2[0],-70,b2[1]],[b[0],1,b[1]],[a[0],1,a[1]],{ref:[o[0],0,o[1]],ol:false,sh:.95})}}}},
 // what is hanging over it. v1: it has come down
 bthang:{n:'The ridge: loose snow',g:'Battle stages',big:1,vs:2,f(M,{x,z,v}){const c=z-12,R=rng(91);M.ref=[x,60,c-60];if(!v){wgLip(M,x,c-22,110)}for(let i=0;i<(v?13:4);i++){const s=v?16+R()*16:8+R()*8;c6Dome(M,'c6_snow',x-100+(v?i*16:i*62)+R()*8,c+6+R()*(v?22:6),s,s*.6,s*(v?.7:.5))}}}});
Object.assign(BTWHERE,{hushpine:'pines',rimehollow:'street',wolfgate:'ridge'});
Object.assign(BTAREA,{hushpine:[1.5,1.35],rimehollow:[1.5,1.35],wolfgate:[1.6,1.4]});
Object.assign(BTMORE,{hushpine:[['drift',26,27,2],['frostbat',41,13,3]],rimehollow:[['drift',42,18,2],['frostbat',9,18,3]]});

// ---------- the gate at Rimehollow, by the new rules ----------
// Two fights: the three by the guard, then the three who were waiting by the woodpile. Standing in the lantern's light, nobody can touch him.
{const f=rhWolf;rhWolf=function(){const m=f.apply(this,arguments);if(m&&btNew())m.temp=0;return m}}
{const f=rhPack;rhPack=function(){if(!btNew())return f();if(!flags.rimePack||flags.rimeWon)return;return f()}}
{const o=MAPS.rimehollow,f=o.onBattleEnd,l=o.onLoad;
 o.onBattleEnd=function(){if(btNew()&&!flags.rimeWon&&!flags.rimePack){if((BTH.kinds||[]).includes('rwolf')&&!mons.some(m=>m.k==='rwolf'&&!m.dead)){flags.rimePack=1;RIM.two=0;autoSave()}return}return f.call(this)};
 o.onLoad=function(){l.call(this);if(btNew()&&flags.rimePack&&!flags.rimeWon)mons=mons.filter(m=>m.k!=='rwolf')}}
// the walk along the edge of the light is for when they have nothing better to do
C6.fr.push(()=>{if(cur&&cur.id==='rimehollow'&&btRoam()&&Object.values(BTW.packs).some(p=>p.mode!=='roam'))RIM.t=Math.max(RIM.t,.4)});
