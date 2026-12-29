// ================= fights that have to be thought about =================
// The user: "I can basically just auto-attack my way through stuff, and it doesn't seem to affect me or kill me."
// Four rules, one idea. Everyone here is reading everyone else's turn, and he is the one who can take it.
//  1 READ       A plain attack made again on the same foe from the same spot is turned aside, and the foe hits back at once.
//               Moving, moving the foe, or any ability clears it. A shooter is read for standing still, wherever the foe goes.
//               A foe that is winding up, stunned, rooted, frozen, blinded or off balance cannot read anything.
//  2 WIND-UPS   Foes wind up next to him too: a red tile, twice the damage. Not there when it lands? The foe is OFF BALANCE:
//               it loses a turn, and hits on it land half as hard again.
//  3 SURROUNDED Each foe beside him past the first adds damage to every blow.
//  4 STEAL      Kill a foe that was winding up, stunned, rooted, frozen, blinded or off balance, or kill it with a shove, and
//               its turn is his: he acts again at once. The same move cannot steal twice in one chain. It gives time, never health.
const WIT={mv:null,by:null,slam:0,got:null,FX:[],n:0,nt:0};
// the numbers, all in one place (tuned with tools/fight_sim.js)
const WITN={crowd:1,read:.35,open:1.6,hp:1.4,atk:1.2,blow:2.2,lim:{sword:1,dagger:1,bow:1,staff:1}};
const witOff=m=>!!m.tele||m.stun>0||m.root>0||m.frozen>0||m.blind>0||m.open>0;
const witReads=m=>!!m&&!m.dead&&!m.obj&&!m.ally&&m.awake&&combat&&!MD[m.k].dull&&!witOff(m)&&!(P.riposte)&&!(P.bear>0);
const witLimit=()=>WITN.lim[wpnOf(P)]||1;
// how many plain attacks this foe has seen in a row from where he stands
const witSeen=m=>{const r=m&&m.rd;return r&&r.who===party.indexOf(P)&&r.px===P.x&&r.py===P.y&&(wpnRanged(P)||r.x===m.x&&r.y===m.y)?r.n:0};
const witRead=m=>witReads(m)&&witSeen(m)>=witLimit();
// slimes, spores and bats do not think; nor does the Rot Mother
for(const k of['slime','mslime','spore','bat','rotmother','imp'])if(MD[k])MD[k].dull=1;
// foes with no wind-up of their own that get one up close
const witBlow=m=>!MD[m.k].dull&&!MD[m.k].ai&&!MD[m.k].noblow&&m.k!=='rat';

// ---------- 1: the plain attack ----------
{const b0=bump;bump=function(m,dx,dy){witPlain(m,()=>b0(m,dx,dy))};
 const w0=wpnFire;wpnFire=function(m){witPlain(m,()=>w0(m))};
 const s0=strike;strike=function(m,mult,tag,o={}){if(!m||m.dead)return 0;
   if(WIT.plain===m&&WIT.read)mult*=WITN.read;else if(m.open>0)mult*=WITN.open;
   if(WIT.plain!==m)m.rd=null;
   return s0(m,mult,tag,o)};
 const r0=rallyHit;rallyHit=function(d){if(WIT.plain&&!WIT.good)d=d*.35;r0(d)}}
function witPlain(m,fn){WIT.mv='plain';WIT.by=P;const read=WIT.read=witRead(m),n=witSeen(m);WIT.plain=m;WIT.good=witOff(m);
  if(read){const M=m,h=P;later(.03,()=>{ftext(wx(M),wy(M)-30,'READ','#ffb0a0',1.15,.9);SFX.crash&&SFX.crash();ring(wx(M),wy(M)-6,'#ffd0c0',16,2)})}
  try{fn()}finally{WIT.plain=null;WIT.read=false;WIT.good=false}
  if(m.dead||m.obj)return;m.rd={who:party.indexOf(P),px:P.x,py:P.y,x:m.x,y:m.y,n:n+1};
  if(read){stats.reads=(stats.reads||0)+1;if(cheb(m.x,m.y,P.x,P.y)<=1){const was=m.tele;turnTo(m,P.x-m.x,P.y-m.y);monHit(m);m.tele=was}else if(!m.obj)m.nt=Math.min(m.nt,clock+1);
    if(!flags.tut_read){flags.tut_read=1;later(.7,()=>tockSay('It knew that one was coming. Step away, shove it, or try something else.'))}}}
{const c0=castSlot;castSlot=function(i,x,y,d){const s=targeting,ab=slotAb(i);WIT.mv=typeof i==='number'&&P.abs[i]?P.abs[i].id:'i:'+(ab&&ab.strat||i);WIT.by=P;try{return c0(i,x,y,d)}finally{WIT.mv=null}}}

// ---------- 4: stealing a turn ----------
{const p0=push;push=function(e,dx,dy,n,byP=true){const w=WIT.slam;WIT.slam=1;try{return p0(e,dx,dy,n,byP)}finally{WIT.slam=w}};
 const k0=killMon;killMon=function(m,dl,o={}){const mine=WIT.mv&&WIT.by&&!m.obj&&!m.ally&&combat&&!m.dead&&!['mon','burn','poison','thorns','turret'].includes(o.src),set=mine&&(witOff(m)||WIT.slam||o.src==='boom');
   k0(m,dl,o);
   if(set&&!WIT.got){const h=WIT.by,C=h.chain||(h.chain=[]);if(!C.includes(WIT.mv))WIT.got={h,mv:WIT.mv,x:m.x,y:m.y,dl}}};
 const s0=spend;spend=function(cost){const g=WIT.got;WIT.got=null;WIT.mv=null;
   if(g&&g.h===P&&combat&&mons.some(m=>m.awake&&!m.dead&&!m.obj&&!m.ally)){P.chain.push(g.mv);stats.steals=(stats.steals||0)+1;stats.maxChain=Math.max(stats.maxChain||0,P.chain.length);witShow(g,P.chain.length);
     if(!flags.tut_steal){flags.tut_steal=1;later(1.1,()=>tockSay('You took its turn! Hit them while they are winding up, stunned or off balance. Different moves keep it going.'))}
     return s0(0)}
   if(P)P.chain=null;return s0(cost)}}
function witShow(g,n){const h=P,x=TX(g.x),y=TY(g.y);WIT.n=n;WIT.nt=T;later(g.dl||0,()=>{WIT.FX.push({x,y,h,t:0,n});ftext(wx(h),wy(h)-34,n>1?'TURN STOLEN ×'+n:'TURN STOLEN','#ffe08a',1.25,1.1);SFX.tick();later(.07,()=>SFX.tick());later(.14,()=>SFX.combo(Math.min(8,n+1)));ring(wx(h),wy(h),'#ffe08a',26+n*5,2);hitstop(.09)})}

// ---------- 2 and 3: what they do about it ----------
// called where a foe beside him would simply hit (45_ai.js): every other blow is a wind-up
function witMelee(m){if(!witBlow(m))return false;if(m.bl>0||m.bl==null&&chance(.4)){m.bl=0;setTele(m,'blow',[Math.sign(P.x-m.x),Math.sign(P.y-m.y)]);return true}m.bl=1;return false}
function witMiss(m,t){if(m.dead||m.obj)return;m.open=m.boss?1:2;later(.08,()=>{ftext(wx(m),wy(m)-30,'OFF BALANCE','#ffe08a',.95,1);SFX.sel()});
  if(!flags.tut_open){flags.tut_open=1;later(.9,()=>tockSay('It missed! Now, while it is off balance.'))}}
// its turn has come round: is it still finding its feet?
const witReel=m=>{if(!(m.open>0))return false;m.open--;return m.open>0};
{const h0=hurtP;hurtP=function(d,m,o={}){if(m&&!m.obj&&!o.raw&&!o.ranged&&P&&!P.down){const n=mons.filter(q=>q!==m&&!q.dead&&!q.obj&&!q.ally&&q.awake&&!(q.stun>0)&&!(q.frozen>0)&&cheb(q.x,q.y,P.x,P.y)<=1).length-(H.id==='fighter'?1:0);/* a shield covers one side */
   if(n>0){d+=n*WITN.crowd;if(!flags.tut_crowd&&n>0&&(n>1||H.id==='fighter')){flags.tut_crowd=1;later(.9,()=>tockSay('Too many round you. Every one makes the rest hit harder.'))}}}return h0(d,m,o)}}
// they last long enough for all this to matter: anything that thinks is hardier than its table says (bosses are tuned by hand, and Knots were hard enough already)
{const s0=spawn;spawn=function(k,...a){const m=s0(k,...a),D=MD[k];if(m&&D&&!WND&&!m.obj&&!m.ally&&!m.boss&&!D.ai&&k!=='rat'&&k!=='turret'){if(!D.dull)m.hp=m.max=Math.round(m.max*WITN.hp);m.atk=Math.round(m.atk*WITN.atk)}return m}}

// ---------- what he can see of it ----------
// An open eye over a foe: it has his measure, the next plain attack from here is turned aside. Gold: this one is set up, now is the time.
const WIT_EYE=['...xxxxx...','.xxrrrrrxx.','xrwwooowwrx','xwwwokowwwx','xrwwooowwrx','.xxwwwwwxx.','...xxxxx...'],WIT_COL={x:'#1c080c',r:'#ff7a5c',w:'#ffeede',o:'#c8241c',k:'#2a0408'};
function witMark(m,cx,top){if(m.obj||m.ally||!m.awake)return;
  if(m.open>0||m.stun>0){for(let i=0;i<3;i++){const a=T*4.5+i*2.09,x=Math.round(cx+Math.cos(a)*9),y=Math.round(top+1+Math.sin(a)*2.5),f=Math.sin(a)>-.2;ctx.fillStyle='#3a2408';ctx.fillRect(x-2,y-1,5,3);ctx.fillRect(x-1,y-2,3,5);ctx.fillStyle=f?'#fff0b0':'#d8982c';ctx.fillRect(x-1,y,3,1);ctx.fillRect(x,y-1,1,3)}return}
  if(!witRead(m))return;const y0=Math.round(top-18+Math.sin(T*3)*.8),bl=(T*.4+(m.ph||0))%1>.94;
  WIT_EYE.forEach((r,j)=>{for(let i=0;i<11;i++){const c=r[i];if(c!=='.'){ctx.fillStyle=bl&&c!=='x'?'#d8806c':WIT_COL[c];ctx.fillRect(Math.round(cx)-5+i,y0+j,1,1)}}})}
// what the next plain attack would do to the foe under the pointer
function witPreview(m){if(!combat||!m||m.obj||m.ally||P.down)return null;const near=manh(m.x,m.y,P.x,P.y)===1;if(!near&&!(wpnRanged(P)&&wpnCan(m)))return null;
  if(witRead(m))return['READ','#ff9a8a'];const w=WPN[wpnOf(P)]||{},d=Math.max(1,calcDmg(m,atkNow()*(m.open>0?WITN.open:1)*DIFF.hero,w.tag));
  return d>=m.hp?[witOff(m)&&!(P.chain||[]).includes('plain')?'STEAL':'KILL','#ffd23a']:['-'+d,m.open>0?'#ffe08a':'#fff']}
// a stolen turn runs back to him along a thread of light
function witDraw(){for(let i=WIT.FX.length-1;i>=0;i--){const f=WIT.FX[i],k=(T-(f.t||(f.t=T)))/.5;if(k>=1){WIT.FX.splice(i,1);continue}
    const x2=wx(f.h),y2=wy(f.h)-8,mx=(f.x+x2)/2,my=Math.min(f.y,y2)-22;ctx.save();ctx.globalCompositeOperation='lighter';
    for(let j=0;j<18;j++){const u=k*1.35-j*.022;if(u<0||u>1)continue;const v=1-u,x=v*v*f.x+2*v*u*mx+u*u*x2,y=v*v*(f.y-6)+2*v*u*my+u*u*y2,r=j<3?2:1;ctx.globalAlpha=(1-j/18)*Math.min(1,(1-k)*3);ctx.fillStyle=j<4?'#fff6d0':'#ffc850';ctx.fillRect(Math.round(x-r/2),Math.round(y-r/2),r,r)}
    ctx.restore()}}
