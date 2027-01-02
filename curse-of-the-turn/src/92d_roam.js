// ================= the new battles, on trial: down in the Knot, everything moves at once =================
// Nobody takes turns here any more. He walks as long as the key is held; packs wander about on business of their own, and run at him if they see him.
// Walk into one from behind and he goes first; let one catch his back and it does. Then the clock strikes, the picture breaks, and the fight is on (92b).
const BTW={held:[],q:null,packs:{},map:null,calm:0,v:5.4,meet:0,still:0,rt:0,rate:80,round:.9};
// places whose own fight is still the old kind. They keep the old rules, steps and all, until each is turned over
const BTOLD=new Set(['hhair','seam','anvil','bellows','heartfall']);
const btNew=()=>!!(BTL.on&&cur&&!BTOLD.has(cur.id));
const btRoam=()=>!!(btNew()&&!(WND&&WND.over)&&!BTL.st&&state==='play'&&!btHere()&&!combat&&!CSC.fight);
// rooms that run on his steps: one step is one beat, and standing still stops them
const btStepRoom=()=>!!(cartOn()&&flags.tut<7||cur.sunk||cur.id==='grove'&&sgIn()||/^(wolfgate|reedcuts|hhrooms|anvilr|crpath|crslide)$/.test(cur.id));
const btGap=e=>e._g?Math.max(Math.abs(e.x-e._g[0]),Math.abs(e.y-e._g[1])):0;
const btIsFoe=m=>m&&!m.dead&&!m.ally&&(!m.obj||m.k==='nest');
// ---------- his feet ----------
{const f=act;act=function(dx,dy){if(!btRoam()||typeof dx!=='number'||!dx&&!dy)return f.apply(this,arguments);if(!canAct()||BTW.meet||BTW.mute)return false;
  if(btGap(P)>.16){BTW.q=[dx,dy];return true}P._d=[dx,dy];const m=monAt(P.x+dx,P.y+dy);if(btIsFoe(m)){turnTo(P,dx,dy);btMeet(m,'step');return true}lastAct=0;const c0=confirmT&&confirmT[2],r=f.apply(this,arguments);if(confirmT&&confirmT[2]!==c0){BTW.mute=1;BTW.held=[]}return r}}
// a step costs nobody a turn. It is still a beat for whatever in the room listens for one (40_time.js calls this from the bottom of spend)
function btStep(c){if(c<=0)return;turn++;stats.turns++;BTW.still=0;P.nt=clock;if(cur.onTick)cur.onTick();if(state!=='play')return;fov();magnet();hud()}
// and with nobody stepping the world goes on: people stroll, hurts close slowly out of doors, and the place keeps its own time
function btRound(){npcTurns();for(const h of party){if(h.down){h.down=false;h.hp=Math.max(1,h.hp)}for(const k of['burn','poison'])if(h[k]>0){h[k]--;withP(h,()=>hurtP(k==='burn'?2:1,null,{raw:1,src:k==='burn'?'Burning':'Poison'}));if(state!=='play')return}if(!cur.wind&&!cur.hole&&h.hp<h.max&&minuteOf()%6===0)withP(h,()=>heal(1,true))}
 for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(fireG[y][x]>0)fireG[y][x]--;if(smoke[y][x]>0)smoke[y][x]--;if(thorn[y][x]>0)thorn[y][x]--}
 if(BTW.still>1.1&&!btStepRoom()&&cur.onTick)cur.onTick()}
// anything that used to start a fight where he stood now makes them come for him: whoever is awake, all at once (the frame loop below waits until he can answer)
{const f=startCombat;startCombat=function(){if(BTL.st)return;if(!btNew()||CSC.fight)return f.apply(this,arguments);BTW.rouse=BTW.rouse||T;travel=null}}
{const f=wake;wake=function(){if(btNew())return;return f.apply(this,arguments)}}
{const f=snap;snap=function(){if(btNew())return;return f.apply(this,arguments)}}
{const f=wpnShoot;wpnShoot=function(m){if(btRoam()){btHunt(m);return true}return f.apply(this,arguments)};const g=showInfo;showInfo=function(r,pin){if(btRoam()&&pin&&r&&r.t==='mon'&&btIsFoe(r.m)){btHunt(r.m);return}return g.apply(this,arguments)};
 const c=castSlot;castSlot=function(){if(btRoam()){targeting=null;SFX.deny();return}return c.apply(this,arguments)};const s=useSlot;useSlot=function(){if(btRoam()){SFX.deny();return}return s.apply(this,arguments)}}
function btHunt(m){let b=null,bd=99;for(const[dx,dy]of D4){const x=m.x+dx,y=m.y+dy,d=manh(x,y,P.x,P.y);if(inb(x,y)&&!solid(x,y)&&d<bd){bd=d;b=[x,y]}}if(!b)return;if(manh(m.x,m.y,P.x,P.y)===1){act(m.x-P.x,m.y-P.y);return}startTravel(b[0],b[1],null);if(travel)travel.foe=m}
addEventListener('keydown',e=>{const k=KM[e.key.toLowerCase()];if(e.repeat||!k||typeof k[0]!=='number'||!k[0]&&!k[1])return;BTW.mute=0;BTW.stuck=null;if(!BTW.held.some(h=>h[2]===e.key.toLowerCase()))BTW.held.unshift([k[0],k[1],e.key.toLowerCase()])});
addEventListener('keyup',e=>{BTW.mute=0;BTW.held=BTW.held.filter(h=>h[2]!==e.key.toLowerCase())});addEventListener('blur',()=>{BTW.held=[]});
// ---------- theirs ----------
const BTWALK={rat:[2.1,4.1],spitrat:[1.6,2.9],spider:[1.5,3.7],roach:[1.1,2.7],ratpiper:[1.2,2.3]};
const btPackOf=m=>m.pack||(m._pk||(m._pk='solo'+m.x+'_'+m.y));
function btPacks(){const G={};for(const m of mons)if(btIsFoe(m)){const k=btPackOf(m);(G[k]=G[k]||[]).push(m)}for(const k in G){const p=BTW.packs[k]||(BTW.packs[k]={mode:'roam',t:Math.random()*2,home:null});p.L=G[k];p.lead=G[k].find(m=>!m.obj&&!m.boss)||G[k][0];if(!p.home)p.home=[p.lead.x,p.lead.y]}for(const k in BTW.packs)if(!G[k])delete BTW.packs[k]}
// wolves do not put a foot where the lantern reaches (90zi_rime.js)
const btShyOf=(m,x,y)=>!!(m&&m.shy&&rhLit(x,y));
const btOpen=(x,y,m)=>inb(x,y)&&!solid(x,y)&&!mons.some(q=>q!==m&&!q.dead&&q.x===x&&q.y===y)&&!itemAt(x,y)&&!exits.some(e=>e.x===x&&e.y===y)&&!hazard(x,y)&&!npcAt(x,y)&&!btShyOf(m,x,y);
function btToward(m,tx,ty){const dx=Math.sign(tx-m.x),dy=Math.sign(ty-m.y),T_=Math.abs(tx-m.x)>=Math.abs(ty-m.y)?[[dx,0],[0,dy]]:[[0,dy],[dx,0]];for(const[a,b]of T_)if((a||b)&&(btOpen(m.x+a,m.y+b,m)||m.x+a===P.x&&m.y+b===P.y&&!btShyOf(m,P.x,P.y)))return btWalk(m,a,b);return false}
function btWalk(m,a,b){m._d=[a,b];turnTo(m,a,b);if(m.x+a===P.x&&m.y+b===P.y){btMeet(m,'touch');return true}m.x+=a;m.y+=b;m.step^=1;return true}
function btThink(k,p,dt){const L=p.lead;if(L.boss||L.obj){if(L.boss&&cur.wind&&cheb(L.x,L.y,P.x,P.y)<=4&&T>BTW.calm)btMeet(L,'step');return}p.t-=dt;const near=p.L.filter(m=>!m.obj).map(m=>[m,Math.hypot(m._g?m._g[0]-P.rx:m.x-P.x,m._g?m._g[1]-P.ry:m.y-P.y)]).sort((a,b)=>a[1]-b[1])[0];
 if(p.mode==='daze'){if(p.t<=0){p.mode='roam';p.t=.5}return}
 if(p.mode==='roam'&&T>BTW.calm&&near){const[m,d]=near,D=m._d||[1,0],b=(P.x-m.x)*D[0]+(P.y-m.y)*D[1]<0;// it hears less behind it
  if(d<(b?2.2:5.6)&&vis[m.y]&&vis[m.y][m.x]){p.mode='see';p.t=.5;for(const q of p.L)if(!q.obj){turnTo(q,P.x-q.x,P.y-q.y);q._d=[Math.sign(P.x-q.x),Math.sign(P.y-q.y)];jSq(q,-.25)}ftext(wx(m),wy(m)-26,'!','#ff6a4a',1.9,.8);SFX.warn();return}}
 if(p.mode==='see'){if(p.t<=0){p.mode='chase';p.t=5.5}return}
 if(p.mode==='chase'&&(p.t<=0||near[1]>9)){p.mode='roam';p.t=1.6;ftext(wx(L),wy(L)-24,'?','#c8c0b0',1.2,.7)}
 for(const m of p.L){if(m.obj||m.dead||BTW.meet||btGap(m)>.12||m._w>T)continue;
  if(p.mode==='chase'){if(!btToward(m,P.x,P.y))m._w=T+.2;continue}
  if(m===L){if(p.t>0)continue;p.t=.2+Math.random()*(Math.random()<.4?1.8:.1);const D=m._d&&Math.random()<.7?m._d:pick(D4),far=cheb(m.x,m.y,p.home[0],p.home[1])>5;if(far)btToward(m,...p.home);else if(btOpen(m.x+D[0],m.y+D[1],m))btWalk(m,D[0],D[1]);else m._d=pick(D4)}
  else if(manh(m.x,m.y,L.x,L.y)>2)btToward(m,L.x,L.y);else if(Math.random()<dt*.3){const D=pick(D4);if(btOpen(m.x+D[0],m.y+D[1],m))btWalk(m,...D)}}}
// ---------- every frame ----------
function btGlide(e,v,dt){let g=e._g;if(!g)g=e._g=Math.hypot(e.rx-e.x,e.ry-e.y)<2?[e.rx,e.ry]:[e.x,e.y];if(Math.hypot(g[0]-e.x,g[1]-e.y)>3){g[0]=e.x;g[1]=e.y}const dx=e.x-g[0],dy=e.y-g[1],d=Math.hypot(dx,dy),s=v*dt;if(d<=s){g[0]=e.x;g[1]=e.y}else{g[0]+=dx/d*s;g[1]+=dy/d*s}e.rx=g[0];e.ry=g[1]}
C6.fr.push(dt=>{const on=btRoam();document.body.classList.toggle('btroam',on);if(on&&!(BTW.hf=(BTW.hf||0)+1&3)){const e=$('windHud'),r=$('party').getBoundingClientRect();if(e&&r.height)e.style.top=Math.round(r.bottom+8)+'px'}if(!on){BTW.map=null;return}if(BTW.map!==cur){BTW.map=cur;BTW.packs={};BTW.q=null;BTW.calm=Math.max(BTW.calm,T+1);for(const e of party.concat(mons))e._g=null}
 const live=canAct()&&!BTW.meet;if(live){nextTick=(clock+=dt*BTW.rate)+100;btPacks();BTW.still+=dt;if((BTW.rt+=dt)>=BTW.round){BTW.rt=0;btRound();if(state!=='play'||!canAct())return}
  if(BTW.rouse){const L=mons.filter(m=>btIsFoe(m)&&!m.obj&&m.awake&&cheb(m.x,m.y,P.x,P.y)<=12).sort((a,b)=>manh(a.x,a.y,P.x,P.y)-manh(b.x,b.y,P.x,P.y));if(!L.length)BTW.rouse=0;else if(T-BTW.rouse>.55){BTW.rouse=0;btMeet(L[0],'rise',L);return}}}
 let run=1;if(live&&btGap(P)<=.16){const h=BTW.held[0];const q=h?trnDir(h[0],h[1]):BTW.q;BTW.q=null;const K=BTW.stuck;
  // pushing at something that will not give: once is enough, until it moves or he does
  if(q&&!(h&&K&&K[0]===P.x&&K[1]===P.y&&K[2]===q[0]&&K[3]===q[1]&&(solid(P.x+q[0],P.y+q[1])||npcAt(P.x+q[0],P.y+q[1])||T<K[4]))){if(h){travel=null;if(pinned)hideInfo()}const x=P.x,y=P.y;act(...q);BTW.stuck=h&&P.x===x&&P.y===y?[x,y,q[0],q[1],T+.4]:null}}
 if(!canAct()&&!BTW.meet)BTW.held.length=0;if(cutscene&&!BTW.meet){for(const e of party.concat(mons))e._g=null;return}for(const h of party)btGlide(h,BTW.v,dt);
 if(live){for(const k in BTW.packs)btThink(k,BTW.packs[k],dt);if(travel&&travel.foe&&!travel.foe.dead&&T-(BTW.ht||0)>.4){BTW.ht=T;const m=travel.foe;btHunt(m)}}
 for(const m of mons){if(m.obj&&m.k!=='nest'||m.boss)continue;const s=BTWALK[m.k]||[1.5,3],p=BTW.packs[btPackOf(m)];if(!BTW.meet)btGlide(m,s[p&&p.mode==='chase'?1:0],dt);if(live&&!BTW.meet&&btIsFoe(m)&&T>BTW.calm&&m._g&&Math.hypot(m._g[0]-P.rx,m._g[1]-P.ry)<.86&&!btShyOf(m,P.x,P.y))btMeet(m,'touch')}});
{const st=document.createElement('style');st.textContent='body.btroam #abil,body.btroam #order{display:none!important}#btZ{position:fixed;inset:0;width:100%;height:100%;z-index:70;pointer-events:none;display:none}';document.head.appendChild(st)}

// ---------- they meet ----------
function btMeet(m,how,all){if(BTW.meet||!btRoam()||BTL.st)return;BTW.meet=1;BTW.held=[];BTW.q=null;travel=null;const k=btPackOf(m),p=BTW.packs[k]||{L:[m],mode:'roam'},see=p.mode==='chase'||p.mode==='see',to=[m.x-P.x,m.y-P.y],D=m._d||[0,0],E=P._d||[0,0];
 const first=m.boss||how==='rise'?null:how==='step'?(!see||D[0]*to[0]+D[1]*to[1]>0?'hero':null):E[0]*to[0]+E[1]*to[1]<0?'foe':see?null:'hero';
 const foes=all&&m.k!=='rwolf'?all:mons.filter(q=>btIsFoe(q)&&(q===m||btPackOf(q)===k&&(m.boss||m.k==='rwolf'||cheb(q.x,q.y,P.x,P.y)<=9)));cutscene='bt';const at=[P.x,P.y],keep={id:cur.id,mons,items,seen,pk:k,ter};
 // the clash: everything stops, a white star where they touch
 const X=(wx(P)+wx(m))/2,Y=(wy(P)+wy(m))/2;(SFX.crit||SFX.hit)();shake(8);hitstop(.18);vfFx(.4,q=>{vfStar(X,Y,16,20+60*vfEo3(q),VFC.white,1-q,.4,6,.05);vfHoop(X,Y,16,8+50*vfEo3(q),4*(1-q)+.4,first==='foe'?[255,90,60]:VFC.gold,1-q)});jSq(P,.3);jSq(m,.3);
 later(.24,()=>btShatter(X,Y,first,()=>{BTW.meet=0;btStage({arena:btArenaFor(foes),foes,first,done:o=>btBack2(o,keep,at,foes)});btFight().catch(e=>{console.error(e);window.__err=e;if(BTL.st){const S=BTL.st;btClose();btBack2({r:'fled',S,items:[],kills:0},keep,at,foes)}})}))}
// back where he stood, with what is left of them
function btBack2(o,keep,at,foes){const land=()=>{ms(keep.id).btTrim=1;for(const id in o.S.dead)ms(keep.id).dead[id]=o.S.dead[id];const nw=cutscene;loadMap(keep.id,at);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(keep.seen[y]&&keep.seen[y][x])seen[y][x]=1;
  mons=keep.mons.filter(m=>!m.dead&&!m.temp);items=keep.items;for(const it of o.items){const s=freeNear(at[0],at[1])||at;let q=s;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[2,0],[-2,0]])if(inb(s[0]+a,s[1]+b)&&!solid(s[0]+a,s[1]+b)&&!itemAt(s[0]+a,s[1]+b)){q=[s[0]+a,s[1]+b];break}it.x=q[0];it.y=q[1];items.push(it)}
  for(const m of foes)if(!m.dead){const b=m._was;if(b){m.x=m.rx=b[0];m.y=m.ry=b[1]}m.awake=false;m.obj=m._ob||0;m._g=null;m.open=0;m.burn=m.poison=0}for(const h of party)h._g=null;BTW.map=cur;BTW.packs={};btPacks();if(o.r==='fled'){const p=BTW.packs[keep.pk];if(p){p.mode='daze';p.t=5}}BTW.calm=T+(o.r==='fled'?3:1.2);cutscene=null;combat=false;fov();hud();
  battleKills=o.kills;if(o.r==='won'){if(o.S.xp){btLevel(o.S.xp);jobXP(o.S.xp*2)}if(cur.onBattleEnd)cur.onBattleEnd();questTick()}};
 cutscene='bt';btWipe(land)}
{const f=btStage;btStage=function(o){BTH.area=WND&&!WND.over?WND.id+'#'+WND.fl:o.area||cur.id;for(const m of o.foes){m._was=[m.x,m.y];m._ob=m.obj}return f(o)}}

// ---------- the big one: the clock strikes, and the picture breaks into its twelve hours ----------
const BTZ={t:-1,c:null,p:null,x:0,y:0,k:null,dur:1.5};
function btGrab(){render();const s=GX.on?$('gv'):cv,c=BTZ.p||(BTZ.p=document.createElement('canvas')),k=Math.min(1,1600/cw);c.width=Math.round(cw*k);c.height=Math.round(ch*k);const g=c.getContext('2d');g.drawImage(s,0,0,c.width,c.height);return c}
function btOverlay(){let c=BTZ.c;if(!c){c=BTZ.c=document.createElement('canvas');c.id='btZ';document.body.appendChild(c)}c.width=BTZ.p.width;c.height=BTZ.p.height;c.style.display='block';return c}
function btShatter(X,Y,first,then){btGrab();btOverlay();const q=vfP(X,Y,14),k=BTZ.p.width/cw;Object.assign(BTZ,{t:0,x:q[0]*k,y:q[1]*k,k:'in',then,did:0,first,h:-1,dur:2.05});btZDraw();sfxf('thresh',.6,1.1);SFX.warn()}
function btWipe(then){btGrab();btOverlay();Object.assign(BTZ,{t:0,x:BTZ.p.width/2,y:BTZ.p.height*.5,k:'out',then,did:0,h:-1,dur:.95});btZDraw()}
const BTZA=.42;// how long the held picture rushes at him before it breaks
function btZDraw(){const c=BTZ.c,g=c.getContext('2d'),W=c.width,H=c.height,t=BTZ.t,p=BTZ.p,X=BTZ.x,Y=BTZ.y,big=Math.hypot(W,H)*1.1,out=BTZ.k==='out';g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
 if(!out&&t<BTZA){const u=t/BTZA,e=u*u;// it rushes in on the place where they met
  g.fillStyle='#000';g.fillRect(0,0,W,H);for(let i=0;i<5;i++){const s=1+e*.55+i*.05*u;g.globalAlpha=i?.42*(1-i/6):1;g.setTransform(s,0,0,s,X-X*s,Y-Y*s);g.drawImage(p,0,0)}g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const a=i*2.399,r0=H*(.16+.5*((i*37%10)/10))*(1.3-u*.6),r1=r0+H*(.1+.55*u);g.strokeStyle='rgba(255,232,180,'+(.5*u)+')';g.lineWidth=1+i%3;g.beginPath();g.moveTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0);g.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);g.stroke()}
  const r=H*.08+H*.9*e,q=g.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,'rgba(255,244,214,'+(.9*e)+')');q.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';return}
 const t1=out?t:t-BTZA,st=out?.022:.05,s0=out?1:1.55,col=BTZ.first==='foe'?[255,110,70]:[255,216,119];
 for(let i=0;i<12;i++){const a0=-Math.PI/2+i*Math.PI/6,a1=a0+Math.PI/6,am=(a0+a1)/2,u=Math.max(0,(t1-i*st-.02)/(out?.42:.62));if(u>=1)continue;const e=u*u,dx=Math.cos(am)*e*H*.75,dy=Math.sin(am)*e*H*.55+e*H*.35,rot=(i%2?1:-1)*e*.7,k=1+(out?-.35:.5)*e;
  g.save();g.globalAlpha=u>.65?1-(u-.65)/.35:1;const cx=X+Math.cos(am)*H*.3,cy=Y+Math.sin(am)*H*.3;g.translate(cx+dx,cy+dy);g.rotate(rot);g.scale(k,k);g.translate(-cx,-cy);g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a0)*big,Y+Math.sin(a0)*big);g.lineTo(X+Math.cos(a1)*big,Y+Math.sin(a1)*big);g.closePath();g.save();g.clip();g.setTransform(g.getTransform().multiply(new DOMMatrix([s0,0,0,s0,X-X*s0,Y-Y*s0])));g.drawImage(p,0,0);g.restore();
  if(u>0){g.strokeStyle='rgba('+col+','+(1-u)+')';g.lineWidth=H*.008;g.stroke();g.strokeStyle='rgba(255,255,255,'+(.8*(1-u))+')';g.lineWidth=H*.0025;g.stroke()}g.restore()}
 // the hand that breaks it, and the hours it passes
 if(t1<12*st+.25){const n=Math.min(12,t1/st),a=-Math.PI/2+n*Math.PI/6,L=H*.46,al=t1>12*st?1-(t1-12*st)/.25:1;g.globalAlpha=al;g.strokeStyle='rgba('+col+',.9)';g.lineWidth=H*.006;g.beginPath();g.arc(X,Y,H*.4,0,6.2832);g.stroke();for(let i=0;i<12;i++){const b=-Math.PI/2+i*Math.PI/6,on=n>=i;g.fillStyle=on?'#fff':'rgba('+col+',.7)';g.save();g.translate(X+Math.cos(b)*H*.4,Y+Math.sin(b)*H*.4);g.rotate(b+.785);const z=H*(i%3?.012:.022)*(on?1.25:1);g.fillRect(-z,-z,z*2,z*2);g.restore()}
  g.save();g.translate(X,Y);g.rotate(a);g.shadowColor='rgba('+col+',1)';g.shadowBlur=H*.03;g.fillStyle='#fff6da';g.beginPath();g.moveTo(-H*.07,-H*.008);g.lineTo(L*.7,-H*.014);g.lineTo(L,0);g.lineTo(L*.7,H*.014);g.lineTo(-H*.07,H*.008);g.closePath();g.fill();g.beginPath();g.arc(0,0,H*.022,0,6.2832);g.fill();g.restore();
  g.globalAlpha=1;const h=Math.floor(n);if(h!==BTZ.h){BTZ.h=h;SFX.tick();if(!out&&h===12){(SFX.crash||SFX.crit)();shake(7)}}}}
C6.fr.push(dt=>{if(BTZ.t<0)return;const d=Math.min(dt,.05);BTZ.t+=d;// the new place is built behind the last frame of the rush
 if(!BTZ.did&&BTZ.t>=(BTZ.k==='in'?BTZA-.03:.03)){BTZ.t=BTZ.k==='in'?BTZA-.001:.03;BTZ.did=1;btZDraw();const f=BTZ.then;BTZ.then=null;f()}btZDraw();if(BTZ.t>BTZ.dur){BTZ.t=-1;BTZ.c.style.display='none'}});
