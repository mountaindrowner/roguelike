// ================= the new battles, on trial: how they are fought =================
// Everyone has a place on the clock and acts when it comes round; quick things bring you round sooner, heavy ones later.
//  1 SEEN       Every foe shows what it will do next, and to whom.
//  2 BREAK      Its big blows take a turn to gather. Hit it hard enough before it lets go (a weakness counts double) and it BREAKS:
//               the blow is lost, it reels, and its turn is yours to spend whenever you like.
//  3 PLACES     A front line and a back line on both sides (92o). Blades reach the front one. Shove somebody back and it must spend a turn walking up again; into another, CRASH; into the wall, SLAM.
//  4 TIMING     A ring closes on every blow, given or taken. Press as it shuts.
//  5 TWELVE     Clever play moves the hand on. At twelve the Hour itself can be called down.
//  6 SPECIALS   A bar that fills slowly, from fight to fight; full, one great blow with a small game to play (92p).
// Nothing here heals for nothing, and nobody waits politely: the clock is the fight.
const BTX={up:[1.15,1.14],pit:45,big:2.2,atk:[1,1.25,1.5],def:[1,.6,.35],off:[1.15,.8],hold:[2,3,4],open:1.6,pips:3,ring:.8,good:.15,perfect:.065,late:.07,crowd:[1.35,1,2.3],foe:[1.18,1.1],job:{ranger:1.45,tiefling:1.3}};
// what each is weak to here, so that every job has something to find
const BTK={rat:{w:['slash','fire']},spitrat:{w:['pierce','fire']},spider:{w:['fire','slash']},roach:{w:['blunt','arcane'],r:['slash']},ratpiper:{w:['arcane','pierce']},nest:{w:['fire','blunt']},ratking:{w:['blunt','fire']}};
const BTBACK=new Set(['spitrat','ratpiper','nest']);
const btFoes=()=>mons.filter(m=>!m.dead&&!m.ally&&m.bt);
const btAt=(r,c)=>btFoes().find(m=>m.bt.r===r&&m.bt.c===c);
const btFront=()=>btFoes().filter(m=>m.bt.r===0);
const btWait=s=>new Promise(r=>{const g=BTL.gen;later(s,()=>{if(BTL.st&&BTL.gen===g)r()})});
const btPace=h=>.7+.3*(h.move||100)/100;
// ---------- the old rules, bent where a battle needs it ----------
{const f=tagMult;tagMult=function(m,tag){const k=BTL.st&&BTK[m.k];if(!k)return f(m,tag);return k.w.includes(tag)?1.5:(k.r||[]).includes(tag)?.5:1}}
{const f=assassin;assassin=function(m){if(!BTL.st)return f(m);return H.id==='rogue'&&(m.open>0||m.stun>0||m.frozen>0||m.blind>0||m.root>0||BTL.lead&&m.hp>=m.max)}}
{const f=strike;strike=function(m,mult,tag,o){if(!BTL.st||!m||m.dead)return f.apply(this,arguments);const w=BTL.weak,g=BTL.tag;BTL.weak=tagMult(m,tag)>1;BTL.tag=tag;try{return f.apply(this,arguments)}finally{BTL.weak=w;BTL.tag=g}}}
{const f=calcDmg;calcDmg=function(m,b,tag){return f(m,BTL.st&&P.hero&&!P.cid?b*(BTX.job[P.job]||1):b,tag)}}
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){const S=BTL.st;if(!S||!m||m.dead||m.ally)return f.apply(this,arguments);const own=/burn|poison|thorns/.test((o&&o.src)||'');
  if(m.bt&&m.bt.curl&&!own)d=Math.max(1,Math.round(d*(BTL.weak?1:.5)));
  const weak=BTL.weak&&!own;const r=f.call(this,m,d,crit,delay,o);S.dealt=(S.dealt||0)+d;if(!own&&weak&&S.wk<2){S.wk++;btFace12(1,'Weak spot',m)}if(!own&&!m.dead)btStruck(m,weak?2:1,BTL.tag);return r}}
{const f=killMon;killMon=function(m,dl,o){const S=BTL.st;if(!S||!m||m.dead||m.ally)return f.apply(this,arguments);const b=P.bomb,at=m.bt&&[m.bt.r,m.bt.c],wind=m.wind;P.bomb=0;
  try{f.call(this,m,dl,o)}finally{P.bomb=b}
  S.killed.push(m);if(m._mid)S.dead[m._mid]=m.unique?2:1;btFace12(1,'Down',m);if(wind){m.wind=null;btPip(m)}
  if(b&&at){const dmg=Math.max(2,Math.ceil(m.max/3))*b;later((dl||0)+.1,()=>{SFX.boom();shake(6);vfx.boom(m.x,m.y)});for(const q of btFoes())if(Math.abs(q.bt.r-at[0])+Math.abs(q.bt.c-at[1])===1)btBlast(q,dmg)}}}
function btBlast(q,d){if(!q.dead)hurtMon(q,d,false,.1,{src:'boom'})}
{const f=windXP;windXP=function(x){if(BTL.st){BTL.st.xp+=x;return}return f(x)};const g=jobXP;jobXP=function(x){if(BTL.st)return;return g(x)};
 const j=jobReact;jobReact=function(h,m){if(BTL.st&&h.ps&&h.ps.reaction==='counter'&&m.bt&&Math.abs(m.bt.x-h.bt.x)>2.5)return;return j(h,m)}}
{const f=gameOver;gameOver=function(){if(BTL.st)btClose();return f.apply(this,arguments)}}

// ---------- the twelve, and turns taken from them ----------
function btFace12(n,why,e){const S=BTL.st;if(!S||S.hour)return;const b=S.face;S.face=Math.max(0,Math.min(12,S.face+n));if(S.face===b)return;S.faceT=T;if(n>0)SFX.tick();btWhy(n,why,e);if(S.face===12&&b<12)later(.35,()=>{SFX.level&&SFX.level();btSay('TWELVE','#ffe08a','Strike Twelve is ready: it stops time and hits them all')})}
function btSay(t,c,sub,big){const S=BTL.st;if(S)S.say={t,c,sub,at:T,big}}
function btPip(m){const S=BTL.st;S.pips=Math.min(BTX.pips,S.pips+1);S.pipT=T;const h=P;later(.18,()=>{SFX.tick();later(.07,()=>SFX.tick());ftext(wx(m),wy(m)-46,'TURN TAKEN','#ffe08a',1.1,1.1);vfFx(.5,k=>{const a=vfE(m),b=vfE(h),u=vfEo3(k);vfGlow(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,20+46*Math.sin(Math.PI*u),12*(1-k*.4),VFC.gold,1-k*k,1)})})}
let btStruck=(m,n)=>{if(!m.wind)return;m.wind.hold-=n;m.wind.t=T;if(m.wind.hold<=0)btBreak(m)};// by kind: 92u
function btBreak(m){if(m.dead||!m.wind)return;const S=BTL.st;m.wind=null;m.open=2;m.nt=Math.max(m.nt,clock)+ivl(m)*.9;m.next=null;btFace12(1,'Break',m);btPip(m);S.breaks++;S.broke=T;
 later(.05,()=>{const[x,y]=vfE(m),c=VFC.gold;SFX.crash&&SFX.crash();SFX.crit&&SFX.crit();shake(9);hitstop(.16);flash('#fff2c0',.3);btSay('BREAK','#ffd23a',null,1);
  // the face of a clock, and it shatters
  vfFx(.5,k=>{vfHoop(x,y,20,14+40*vfEo3(k),5*(1-k)+.4,c,(1-k));vfStar(x,y,20,30+30*k,VFC.white,(1-k)*(1-k),.3,6,.05)});vfSpray('spark',vfN(34),x,y,20,{v0:120,v:320,up0:0,up:190,g:300,l0:.3,l:.7,c:[c,VFC.white,VFC.amber],s0:1.2,s:2.6,hot:1});vfSpray('chip',vfN(16),x,y,20,{v0:60,v:180,up0:60,up:200,g:520,l0:.6,l:1.1,c:[[232,196,122],[176,138,76]],s0:1.6,s:3.4,bn:.35})})}
// pushed back a row: a turn lost walking up again. Into another: CRASH. Into the wall: SLAM. A king only rocks on his feet.
function btShove(m,by){if(!m||m.dead)return;const S=BTL.st,E=(t,q)=>later(.08,()=>{ftext(wx(q),wy(q)-22,t,'#ffb040',1.25);SFX[t==='CRASH!'?'crash':'slam']();shake(7);hitstop(.07);vfDust(...vfE(q),6,46)});
 m.nt+=(m.boss?12:30)+(P.force||0)*20;if(m.boss){btStruck(m,1);return}const d=btGrow(2,.3)+(P.slam?btGrow(P.slam,.4):0);
 if(m.bt.r===0){const o=btAt(1,m.bt.c);if(o){btGo(m,[o.bt.x-1.1,o.bt.y],.12).then(()=>btGo(m,btSlot(m),.3));E('CRASH!',o);btFace12(1,'Crash',o);hurtMon(m,d,false,.08,{src:'crash'});if(!o.dead)hurtMon(o,d,false,.08,{src:'crash'});btStruck(m,1);btStruck(o,1);o.nt+=20;return}
  m.bt.r=1;const s=btSlot(m);[m.bt.hx,m.bt.hy]=s;m.next=m.wind?m.next:BTBACK.has(m.k)?m.next:{k:'step'};btGo(m,s,.24,{slide:1});return}
 const s=btSlot(m);btGo(m,[s[0]+1.4,s[1]],.12,{slide:1}).then(()=>btGo(m,s,.3,{slide:1}));E('SLAM!',m);btFace12(1,'Slam',m);hurtMon(m,d+1,false,.08,{src:'slam'});btStruck(m,1)}
const btSlot=m=>m.boss?BTL.st.A.boss:BTL.st.A.foe[m.bt.r][m.bt.c];

// ---------- getting about ----------
// e runs (or flies: arc, in px) to a place and back. slide: pushed there, not walking
function btGo(e,to,dur,o){o=o||{};const S=BTL.st;S.mv=S.mv.filter(m=>m.e!==e||(m.res(),0));if(!o.slide&&!o.keep)turnTo(e,to[0]-e.bt.x,(to[1]-e.bt.y)*.5);return new Promise(r=>S.mv.push({e,x0:e.bt.x,y0:e.bt.y,x1:to[0],y1:to[1],t:0,dur:dur||.3,arc:o.arc||0,slide:o.slide||o.keep,res:r}))}
const btHome=(e,arc)=>btGo(e,[e.bt.hx,e.bt.hy],.3,{keep:1,arc:arc==null?16:arc}).then(()=>btTurn(e));
const btTurn=e=>{if(!e.dead)turnTo(e,e.hero?1:-1,0)};
function btFrame(dt){const S=BTL.st;if(!S)return;S.t+=dt;
 for(let i=S.mv.length-1;i>=0;i--){const m=S.mv[i];m.t+=dt;const u=Math.min(1,m.t/m.dur),k=m.arc?u:u*u*(3-2*u);m.e.bt.x=m.x0+(m.x1-m.x0)*k;m.e.bt.y=m.y0+(m.y1-m.y0)*k;m.e.lift=m.arc?Math.sin(Math.PI*u)*m.arc:0;if(m.slide)slid(m.e);if(u>=1){S.mv.splice(i,1);m.e.lift=0;m.res()}}
 for(const e of party.concat(mons)){const b=e.bt;if(!b)continue;e.rx=b.x;e.ry=b.y;e.x=Math.round(b.x);e.y=Math.round(b.y)}
 const p=S.press;if(p){p.t+=dt;if(p.t>=p.at+BTX.late){S.press=null;S.lastPress={g:p.g,at:T,e:p.e,mode:p.mode};if(p.g===2)btFace12(1,'Perfect',p.e);p.res(p.g)}}}
C6.fr.push(btFrame);
// ---------- the ring: it shuts on whoever is about to be hit. Resolves with 0, 1 (good) or 2 (perfect) a breath after it does ----------
function btPress(at,mode,e){const S=BTL.st;return new Promise(r=>{S.press={t:0,at,mode,e,g:BTL.bot?BTL.bot.press(mode):0,used:!!BTL.bot||BTL.noring,res:r}})}
// a press of the key or a tap while a ring is closing; true if the ring took it
function btTap(){const S=BTL.st,p=S&&S.press;if(!p||BTL.noring)return false;if(p.used)return true;if(p.t<Math.max(.1,p.at-.34))return true;const d=Math.abs(p.t-p.at);p.used=1;p.g=d<=BTX.perfect?2:d<=BTX.good?1:0;p.hit=p.t;
 if(p.g){(p.g===2?SFX.combo:SFX.sel)(4);const E=p.e;ftext(wx(E),wy(E)-40,p.g===2?'PERFECT':'GOOD',p.g===2?'#fff0b0':'#c8e8ff',p.g===2?1.25:.95,.7)}else ftext(wx(p.e),wy(p.e)-40,'EARLY','#b0a8a0',.8,.5);return true}
const btK=(g,mode)=>BTL.noring?BTX.off[mode==='atk'?0:1]:BTX[mode][g];

// ---------- the lens in a fight ----------
// cmd is home: everyone in the picture, nothing moving. aim changes nothing. side/over/foe/faces all mean "lean toward these two", a little.
// Only a shot that says big may turn the room round: the Hour, the roof coming down, the King's entrance, a victory.
function btLook(k,e,o){o=o||{};if(k==='aim')return BTC.to;const b=e&&e.bt,hx=b?b.x:15,hy=b?b.y:15,three=party.length>2,land=cw>ch,act=/side|over|foe|faces/.test(k)&&!o.big;
 const s=k==='cmd'?{a:-46,p:22,w:three?480:465,d:480,at:[14.1,15],k:.6,s:2.6}:act?{a:-43,p:20,w:three?430:410,d:440,at:[14.4+(hx-14.4)*.34,15+(hy-15)*.3],k:.62,s:2.4}:
  {faces:{a:50,p:14,w:280,d:300,at:[hx+1,hy],k:.67,s:3},wide:{a:-43,p:25,w:450,d:450,at:[15.6,15],k:.59,s:2.4},back:{a:-43,p:25,w:450,d:450,at:[15.6,15],k:.59,s:2.4},party:{a:58,p:12,w:280,d:300,at:[10.8,15],k:.69,s:1.8},high:{a:-40,p:58,w:640,d:600,at:[15,15],k:.47,s:2.6}}[k];
 if(land&&(k==='cmd'||act)){const a=s.a*btDeg,n=three?1.7:1.3;s.at=[s.at[0]-Math.cos(a)*n,s.at[1]+Math.sin(a)*n]}return btShot(o.big||!act&&k!=='wide'&&k!=='back'?Object.assign({},s,o):s)}

// ---------- who is next ----------
const btAll=()=>alive().concat(mons.filter(m=>!m.dead&&(m.bt||m.ally&&m.k==='turret')));
function btNext(){let b=null;for(const e of btAll())if(!b||e.nt<b.nt-1e-6||(Math.abs(e.nt-b.nt)<1e-6&&e.hero&&!b.hero))b=e;return b}
// the next n turns, as things stand: [{e,at,wind}]
function btOrder(n){const L=btAll().map(e=>({e,nt:e.nt,i:0})),out=[];while(out.length<n&&L.length){let b=L[0];for(const q of L)if(q.nt<b.nt-1e-6||(Math.abs(q.nt-b.nt)<1e-6&&q.e.hero&&!b.e.hero))b=q;out.push({e:b.e,at:b.nt,first:!b.i});b.i++;b.nt+=b.e.hero?btAtkT(b.e):ivl(b.e)}return out}
const btAtkT=h=>h.atkc*wpnTime(h)*btPace(h)*(h.rage>0?.6:1);

// ---------- what they mean to do ----------
// big: it gathers for a turn first. ic is drawn over its head and on the clock
const BTI={bite:{n:'Bite',ic:'claw'},spit:{n:'Spit',ic:'spit',far:1},gob:{n:'Blinding spit',ic:'spit',far:1,big:1,m:1.6},web:{n:'Web',ic:'web',far:1,big:1,m:.6},ram:{n:'Ram',ic:'ram',big:1,m:2.2},curl:{n:'Curl up',ic:'curl'},
 pipe:{n:'Pipe up the swarm',ic:'call',big:1},breed:{n:'Breed',ic:'call',big:1},throb:{n:'Stirring',ic:'wait'},step:{n:'Step up',ic:'step'},wait:{n:'Waiting its turn',ic:'wait'},
 pound:{n:'Pound',ic:'ram',m:1.25},quake:{n:'Bring the roof down',ic:'all',big:1,m:1.7},court:{n:'Call the court',ic:'call',big:1},rob:{n:'Rob the clock',ic:'clock'},reel:{n:'Reeling',ic:'dizzy'}};
const BTPLAN={rat:()=>'bite',spitrat:n=>n%3===1?'gob':'spit',spider:n=>n%3===1?'web':'bite',roach:n=>['bite','ram','curl'][n%3],ratpiper:(n,m)=>n%3===0&&btFoes().length<6?'pipe':'bite',nest:(n,m)=>btFoes().length<6&&n%2?'breed':'throb',
 ratking:(n,m)=>{const h=m.hp<m.max/2,L=h?['quake','pound','court','rob','pound']:['pound','court','pound','quake','rob'];const k=L[n%5];return k==='court'&&btFoes().length>4?'pound':k==='rob'&&BTL.st.face<2&&!BTL.st.pips?'pound':k}};
function btPick(){const L=alive(),g=btCover();return g||L[Math.floor(Math.random()*L.length)]}
function btPlan(m){if(m.dead)return;if(m.bt.r===1&&!BTBACK.has(m.k)&&!m.boss){m.next={k:btFree(0)>=0?'step':'wait'};return}
 const k=BTPLAN[m.k]?BTPLAN[m.k](m.bt.n,m):'bite';m.next={k,h:/curl|pipe|breed|throb|court|rob|quake/.test(k)?null:btPick(m,BTI[k])}}
// what it would do to him if it landed, for the marker over its head
const btWill=m=>{const i=m.next&&BTI[m.next.k];return i&&(i.m||/bite|spit/.test(m.next.k))?Math.max(1,Math.round(m.atk*btSoft(m)*(i.m||1)*DIFF.mon)):0};
const btFree=r=>{for(const c of[1,0,2])if(!btAt(r,c)&&!(BTL.st.boss&&!BTL.st.boss.dead&&r===0&&c===1))return c;return-1};
function btSeat(m,r){let c=btFree(r);if(c<0){r=1-r;c=btFree(r)}if(c<0)return false;m.bt={r,c,n:Math.floor(Math.random()*3),x:0,y:0};[m.bt.hx,m.bt.hy]=btSlot(m);return true}
// somebody comes in out of the dark to fill a gap
function btEnter(m,delay){if(!btSeat(m,BTBACK.has(m.k)?1:0))return false;m.obj=0;m.awake=true;m.bt.x=m.bt.hx+5+m.bt.r;m.bt.y=m.bt.hy;m.rx=m.x=Math.round(m.bt.x);m.ry=m.y=m.bt.hy;m.nt=clock+(delay||70)+Math.random()*30;if(!mons.includes(m))mons.push(m);btGo(m,[m.bt.hx,m.bt.hy],.5).then(()=>btTurn(m));btPlan(m);return true}
function btCall(k){if(btFree(0)<0&&btFree(1)<0)return null;const m=spawn(k,20,15,false);if(WND){const w=windHeat();m._wh=1;m.hp=m.max=Math.round(m.max*w.hp);m.atk+=w.atk}m.temp=1;m.xp=Math.ceil(m.xp/2);btEnter(m);return m}

// ---------- a foe's turn ----------
async function btFoeTurn(m){const S=BTL.st,iv=ivl(m);m.bt.curl=0;
 for(const k of['burn','poison'])if(m[k]>0){m[k]--;hurtMon(m,k==='burn'?btGrow(2,.3):btGrow(1,.2),false,0,{src:k});await btWait(.3);if(m.dead)return}
 m.nt=clock+iv;if(m.slow>0)m.slow--;
 for(const k of['frozen','stun','root'])if(m[k]>0){m[k]--;await btCue(m);ftext(wx(m),wy(m)-26,{frozen:'STOPPED',stun:'STUNNED',root:'HELD'}[k],'#bcd8ff',.85,.8);if(!m.next)btPlan(m);await btWait(.35);return}
 if(m.open>0){m.open--;if(m.open>0){await btCue(m);ftext(wx(m),wy(m)-26,'REELING','#ffe08a',.85,.8);await btWait(.35);return}}
 if(!m.next||(m.next.k==='wait'||m.next.k==='step'))btPlan(m);
 if(m.next.h&&(m.next.h.down||!btOpenTo(m.next.h)&&!btOver(m,BTI[m.next.k])))m.next.h=btPick(m,BTI[m.next.k]);const g=btCover();if(g&&m.next.h)m.next.h=g;
 const k=m.next.k,I=BTI[k];
 if(k==='wait')return;btLook('foe',m);await btCue(m,I,I.big&&!m.wind?null:m.next.h);if(I.big&&!m.wind)S.cue.gather=1;
 if(k==='step'){const c=btFree(0);if(c<0)return;m.bt.r=0;m.bt.c=c;[m.bt.hx,m.bt.hy]=btSlot(m);m.nt=clock+iv*.7;await btGo(m,[m.bt.hx,m.bt.hy],.34);btTurn(m);btPlan(m);return}
 if(I.big&&!m.wind){const H_=BTX.hold[m.boss?2:m.elite?1:0]+(alive().length>1&&!m.boss?1:0)-(coAny('brk')?1:0);m.wind={k,hold:H_,max:H_,t:-9,s:btSeals(H_)};btGather(m);await btWait(.95);return}
 const soft=btSoft(m),A0=m.atk;m.bt.n++;m.wind=null;m.atk=A0*soft;await BTDO[k](m,I);m.atk=A0;if(!m.dead)btPlan(m)}
// it gathers itself: red light crawls in, and the ground under it starts counting
function btGather(m){const[x,y]=vfE(m);SFX.warn();vfGather(x,y,18,[255,70,40],[255,170,60],.8,vfN(18));vfRunes(x,y,m.boss?46:26,[255,80,44],1,5,12);vfLight(x,y,m.boss?120:80,[255,70,30],.8,.9);ftext(x,y-(m.boss?70:40),BTI[m.wind.k].n.toUpperCase(),'#ff7a5a',m.boss?1.25:1,1.1);if(m.boss)shake(5)}
// one blow at one hero: up to him (or from where it stands), the ring, the hit
async function btBlow(m,h,I,o){o=o||{};const S=BTL.st,far=I.far;if(!h||h.down){h=btPick(m,I);if(!h)return 0}if(S.cue)S.cue.to=h;
 btLook('faces',h,far?{a:58,w:280,at:[h.bt.x+1.6,h.bt.y]}:m.boss?{w:300,at:[h.bt.x+1.6,h.bt.y]}:{});
 if(!far){const st=m.boss?2.3:1.25,shut=S.hedge>0&&h.bt.r===1&&!btOver(m,I);await btGo(m,shut?[15.9+(m.boss?.8:0),h.bt.y+.02]:[h.bt.x+st,h.bt.y+.02],.3+(m.boss?.12:0));
  if(S.hedge>0){S.hedge=m.boss&&shut?0:S.hedge-1;btHedge();m.slow=Math.max(m.slow,1);m.nt+=20;hurtMon(m,S.hedgeD||4,false,0,{src:'thorns'});SFX.hit();if(m.dead)return 0;await btWait(.14);if(shut&&!m.boss){ftext(wx(m),wy(m)-28,'CAUGHT IN THE THORNS','#9aff6a',1);await btWait(.3);await btHome(m);return 0}if(shut)await btGo(m,[h.bt.x+st,h.bt.y+.02],.25)}
  if(S.calt>0){S.calt--;m.slow=Math.max(m.slow,1);m.nt+=20;hurtMon(m,S.caltD||3,false,0,{src:'thorns'});SFX.coin&&SFX.coin(3);if(!S.calt)traps=traps.filter(t=>t.k!=='cal');if(m.dead)return 0;await btWait(.12)}
  if(S.snare){S.snare=0;traps=traps.filter(t=>t.k!=='snare');m.root=1;ftext(wx(m),wy(m)-28,'SNARED','#9aff6a',1);SFX.hit();await btHome(m);return 0}}
 else await btWait(.12);
 const L=BTX.ring,pr=btPress(L,'def',h);later(L-.31,()=>{if(!m.dead)swing(m,h.bt.x-m.bt.x,h.bt.y-m.bt.y,far?0:.3,5)});if(far)later(L-.17,()=>{const A=vfE(m),B=vfE(h);vfOrb([A[0],A[1],16],[B[0],B[1],16],{c:o.c||[150,220,80],c2:o.c2||[220,255,150],dur:.17,r:o.r||5,arc:14,pop:.6})});
 const g=await pr;if(m.dead||h.down)return 0;
 if(h.bt.dodge>0){if(I.big)btRiposte(h);h.bt.dodge--;ftext(wx(h),wy(h)-24,'GONE','#8affff',1.1);SFX.dodge();h.ly=.5;await btWait(.1)}
 else withP(h,()=>{const hp=h.hp,gd=h.bt.guard?.5:1;if(!far)jAttack(m,h,-1,0,'claw');if(g===2){if(I.big)btRiposte(h);vfFx(.3,k=>vfHoop(...vfE(h),16,12+22*vfEo3(k),4*(1-k)+.3,VFC.cold,1-k));SFX.crash&&SFX.crash()}hurtP(m.atk*(I.m||1)*btK(g,'def')*gd*(h.bt.r===1&&btOver(m,I)?BTSOFT:1),m,{heavy:(I.m||1)>1.5&&g<2,ranged:far});const lost=hp-h.hp;if(lost>0&&g<2&&!h.down&&o.land)o.land(h)});
 await btWait(far?.4:.34);if(!far&&!m.dead)await btHome(m,m.boss?6:14);return 1}
const btMark=(h,t,c)=>later(.2,()=>ftext(wx(h),wy(h)-30,t,c,.85,.8));
const BTDO={
 bite:(m,I)=>btBlow(m,m.next.h,I,{land:m.k==='spider'?h=>{h.poison=Math.max(h.poison,2);btMark(h,'POISON','#a8e05a')}:null}),
 pound:(m,I)=>btBlow(m,m.next.h,I),ram:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btPushed(h,30)}),
 spit:(m,I)=>btBlow(m,m.next.h,I),gob:(m,I)=>btBlow(m,m.next.h,I,{r:8,land:h=>{h.blind=2;btMark(h,'BLINDED','#c8c0a0')}}),
 web:(m,I)=>btBlow(m,m.next.h,I,{c:[230,232,240],c2:[255,255,255],r:7,land:h=>{h.nt+=70;btMark(h,'WEBBED','#e8e8f4')}}),
 curl:async m=>{m.bt.curl=1;btLook('foe',m);jSq(m,.4);SFX.slam&&SFX.slam();vfFx(.4,k=>vfHoop(...vfE(m),12,10+14*vfEo3(k),3*(1-k)+.3,VFC.steel,1-k));ftext(wx(m),wy(m)-24,'CURLS UP','#d8d8e0',.9,.8);await btWait(.5)},
 throb:async m=>{jSq(m,.3);await btWait(.2)},
 pipe:async m=>{btLook('back',m,{a:-48,w:360,at:[18.5,15]});SFX.sel();for(let i=0;i<5;i++)later(i*.09,()=>{const[x,y]=vfE(m);vfFx(.6,k=>vfHoop(x-10*k,y,22+16*k,5+22*k,1.6,VFC.gold,1-k));SFX.combo&&SFX.combo(i+1)});await btWait(.5);btCall('rat');btCall('rat');await btWait(.55)},
 breed:async m=>{btLook('foe',m);jSq(m,.6);shake(4);vfDust(...vfE(m),8,50,[120,90,60]);SFX.crash&&SFX.crash();await btWait(.3);btCall('rat');await btWait(.45)},
 court:async m=>{btLook('back',m,{a:-46,w:400,p:20,at:[18,15]});SFX.warn();shake(8);swing(m,-1,0,.2,3);const[x,y]=vfE(m);vfFx(.7,k=>vfRing(x,y,.5,20+130*vfEo3(k),8*(1-k)+1,[255,140,50],1-k));await btWait(.5);for(const k of m.hp<m.max/2?['rat','spitrat','roach']:['rat','rat'])btCall(k);await btWait(.6)},
 rob:async m=>{btLook('faces',m,{a:-6,w:300,at:[m.bt.x-1.5,m.bt.y]});swing(m,-1,0,.3,4);SFX.whoosh();await btWait(.35);const S=BTL.st,n=Math.min(3,S.face);S.hold=0;btFace12(-n);let t='-'+n+' HOURS';if(S.pips){S.pips--;t='A TURN ROBBED'}ftext(wx(m),wy(m)-60,t,'#ffb040',1.3,1.2);SFX.warn();flash('#a06020',.3);await btWait(.7)},
 quake:async(m,I)=>{btShot({a:-43,p:24,w:470,d:470,at:[14.8,15],k:.57,s:2.6});const Q=btInRow(m),h=Q[0];await btWait(.35);btGo(m,[m.bt.x,m.bt.y],.5,{arc:46,keep:1});const g=h?await btPress(.56,'def',h):(await btWait(.6),0);if(m.dead)return;SFX.boom();shake(14);hitstop(.12);const[x,y]=vfE(m);for(let i=0;i<4;i++)vfFx(.7,k=>vfRing(x,y,.5,14+(60+60*i)*vfEo3(k),9*(1-k)+.5,i%2?VFC.dust:VFC.hot,1-k),{delay:i*.05});
  btClear(m);for(const q of Q){if(q.down)continue;const[a,b]=vfE(q);vfSpray('chip',vfN(12),a,b,90,{v0:6,v:50,up0:-160,up:-60,g:300,l0:.3,l:.8,c:[VFC.stone,VFC.dust],s0:1.6,s:4,bn:.3});vfDust(a,b,6,60);withP(q,()=>hurtP(m.atk*I.m*btK(g,'def')*(q.bt.guard?.5:1),m,{heavy:g<2,ranged:1}))}await btWait(.6)}};

// ---------- what the party can do ----------
// to: who is hit: one | front (the row before you) | col (it and whoever is behind it) | plus (it and those beside it) | all | chain | self
// reach: 'near' = only what a blade can get at. vl: how long the effect takes from its first frame to the blow
const btD=[1,0],BTV={
 // claws, and a master of war, catch everybody beside it as well
 atk:{get to(){return P&&P.bt&&(P.bear>0||P.cleave>0)?'front':'one'},get m2(){return(P.bear>0?.7:P.cleave||1)*(P.bt&&P.bt.r===1&&!wpnRanged(P)?BTHALF:1)},mult:1,d:'What his weapon does.'},
 bash:{to:'one',near:1,mult:1,tag:'blunt',shove:1,brk:1,d:'Shoves it to the back. Hard on anything gathering.',fx:(h,M)=>vfx.bash(h,M[0],btD)},
 whirl:{to:'front',near:1,mult:.8,tag:'slash',d:'Everyone in front. Each of them comes round later.',fx:h=>vfx.whirl(h),land:(h,m)=>{m.nt+=m.boss?8:18}},
 charge:{to:'one',near:1,mult:1.35,run:1.8,tag:'slash',shove:1,dash:1,d:'Shoves it back. From behind he gets a run at it: far harder, and he ends up in front.'},
 quake:{to:'col',near:1,mult:.9,tag:'blunt',brk:2,d:'It, and whoever is behind it. Breaks what is gathering.',fx:(h,M)=>{SFX.slam();shake(7);vfx.quake(h,[1,2,3,4].map(i=>[h.x+i,h.y]),btD)}},
 shoot:{to:'one',mult:1.6,tag:'pierce',vl:.25,d:'One slow, careful arrow.',fx:(h,M)=>{later(.15,()=>SFX.shoot());vfx.shoot(h,M[0])}},
 pierce:{to:'col',mult:1.1,full:1,tag:'pierce',vl:.2,d:'Through it and whoever is behind it, and it loses nothing on the way.',fx:(h,M)=>{SFX.shoot();vfx.pierce(h,[[M[0].x+4,M[0].y]],M,btD)}},
 vault:{to:'self',t:50,d:'Over to the back. The next blow at him misses, and the next to come close is snared.',self:async h=>{const o=[h.x,h.y];if(h.bt.r===0&&btHFree(1,h.bt.c)>=0)btTakeLine(h,1);h.bt.dodge=1;BTL.st.snare=1;traps.push({k:'snare',x:h.x+2,y:h.y,life:99});SFX.whoosh();vfx.vault(h,o,[h.x,h.y]);await btGo(h,[h.bt.hx,h.bt.hy],.4,{keep:1,arc:40})}},
 volley:{to:'front',mult:.75,tag:'fire',burn:1,vl:.26,d:'Burning arrows on all of one line, whichever he likes.',fx:(h,M)=>{SFX.shoot();SFX.whoosh();M.forEach((m,i)=>{vfx.volley(m.x,m.y);vfFlame(...vfE(m),.6,.6,.24+i*.04)})}},
 step:{to:'one',mult:1,tag:'slash',t:50,brk:1,behind:1,d:'Behind anyone at all. Quick.'},
 smoke:{to:'self',d:'For three of his turns, half of what is aimed at the party misses.',self:async h=>{BTL.st.smoke=3;btVeils();for(const q of alive())vfx.smoke(q.x,q.y);await btWait(.5)}},
 caltrops:{to:'self',t:50,d:'The next three to come close are hurt and slowed.',self:async h=>{const L=[[15,14],[15,16],[14,15],[15,15],[14,14]];BTL.st.calt=3;BTL.st.caltD=btGrow(3,.5);for(const[a,b]of L)traps.push({k:'cal',x:a,y:b,life:99});SFX.coin(3);vfx.caltrops(h,L);await btWait(.5)}},
 knives:{to:'all',mult:.7,tag:'pierce',vl:.16,d:'A knife for every one of them.',fx:(h,M)=>{SFX.whoosh();vfx.knives(h,M)}},
 blast:{to:'one',mult:1,tag:'blunt',shove:1,cd:3,vl:.2,d:'Knocks it back, wherever it stands.',fx:(h,M)=>{SFX.zap();return vfx.blast(h,M[0],M[0].x,M[0].y)}},
 hex:{to:'one',mult:0,t:50,vl:.2,d:'It takes half as much again from everything. Quick.',fx:(h,M)=>vfx.hex(h,M[0]),land:(h,m)=>{m.hex=1;ftext(wx(m),wy(m)-24,'HEXED','#c070ff',1)}},
 swap:{to:'one',mult:0,vl:.15,d:'Trade places with it on the clock, and it burns.',fx:(h,M)=>{SFX.zap();vfx.swap(h,[h.x,h.y],[M[0].x,M[0].y])},land:(h,m)=>{setBurn(m,3);BTL.st.trade=m;ftext(wx(m),wy(m)-24,'PLACES TRADED','#ff9a5a',1)}},
 spark:{to:'chain',mult:.9,m2:.6,tag:'arcane',vl:.1,d:'Leaps from it to two more.',fx:(h,M)=>{SFX.zap();vfx.spark(h,M[0],M[0].x,M[0].y,M.slice(1))}},
 bomb:{to:'plus',mult:1,add:3,tag:'fire',vl:.28,burn:2,d:'It and everyone beside it. They burn.',fx:(h,M)=>{const m=M[0];lobs.push({x1:wx(h),y1:wy(h),x2:wx(m),y2:wy(m),t:0,img:BOMBI});later(.27,()=>{SFX.boom();shake(8);vfx.boom(m.x,m.y)})}},
 turret:{to:'self',d:'A clockwork gun. It takes turns of its own.',self:async h=>{for(const q of mons)if(q.k==='turret')q.dead=true;mons=mons.filter(q=>!q.dead);const t=spawn('turret',12,17,false,{ally:1,life:5});t.nt=clock+60;t.awake=true;t.pow=Math.max(4,Math.round(h.atk*.55));SFX.tick();burst(wx(t),wy(t),'#6ac8e8',18,90);await btWait(.5)}},
 hook:{to:'one',mult:.6,tag:'blunt',vl:.15,brk:1,d:'Drags it out to the front. One already there is only tripped.',fx:(h,M)=>{SFX.whoosh();bolts.push({x1:wx(h),y1:wy(h)-4,x2:wx(M[0]),y2:wy(M[0]),t:0,rope:1})},land:(h,m)=>{if(m.boss)return;if(m.bt.r===0){m.nt+=25;ftext(wx(m),wy(m)-24,'TRIPPED','#ffb040',.9);return}const o=btAt(0,m.bt.c);if(o){o.bt.r=1;[o.bt.hx,o.bt.hy]=btSlot(o);btGo(o,btSlot(o),.3,{slide:1})}m.bt.r=0;[m.bt.hx,m.bt.hy]=btSlot(m);m.nt+=25;btGo(m,btSlot(m),.26,{slide:1,arc:14})}},
 leap:{to:'plus',mult:.7,tag:'blunt',brk:2,leap:1,d:'Down on top of it and everyone beside it. Breaks what is gathering.',fx:(h,M)=>{SFX.slam();shake(9);const[x,y]=vfE(h);vfFx(.5,k=>vfRing(x,y,.5,10+60*vfEo3(k),8*(1-k)+.5,VFC.dust,1-k));vfDust(x,y,10,70)}},
 rage:{to:'self',t:0,d:'Four turns of hitting harder and quicker, and being hit harder. Free.',self:async h=>{h.rage=4;SFX.rage();flash('#a00',.25);const[x,y]=vfE(h);vfFlame(x,y,.8,.6);btSay('RAGE','#ff5a3a');await btWait(.45)}},
 cleave:{to:'front',near:1,mult:1,tag:'slash',heal:2,d:'Everyone in front. He gets a little back for each.',fx:(h,M)=>{SFX.whoosh();vfx.whirl(h)}},
 thornwall:{to:'self',d:'Four that come close are hurt. While it stands, none of them can get at the back.',self:async h=>{const S=BTL.st;S.hedge=4;S.hedgeD=btGrow(4,.6);SFX.slam();btHedge();for(let y=13;y<18;y++){const[a,b]=vfT(15,y);vfSpray('chip',vfN(7),a,b,2,{v0:10,v:50,up0:60,up:150,g:420,l0:.4,l:.8,c:[[74,122,48],[110,90,60]],s0:1.6,s:3.4,bn:.3})}btShot({a:-46,p:20,w:420,d:420,at:[14.6,15],k:.6,s:4});await btWait(.6)}},
 entangle:{to:'plus',mult:.4,tag:'nature',vl:.1,d:'Holds it and everyone beside it for a turn.',fx:(h,M)=>{SFX.slam();for(const m of M)vfDust(...vfE(m),5,40,[90,130,60])},land:(h,m)=>{m.root=Math.max(m.root,1);ftext(wx(m),wy(m)-24,'HELD','#9aff6a',.9)}},
 bear:{to:'self',d:'For five turns he stands in front and they all come at him. A thick hide, and claws for everyone in front.',self:async h=>{h.temp=Math.max(15,Math.round(h.max*.35));h.bear=5;SFX.rage();if(h.bt.r===1)btTakeLine(h,0);await btGo(h,[h.bt.hx,h.bt.hy],.35,{keep:1,arc:12});btAimAgain();await btWait(.3)}},
 tbolt:{to:'one',mult:.8,tag:'arcane',cd:2,vl:.1,d:'Hits it half a turn into the past.',fx:(h,M)=>{SFX.zap();bolts.push({x1:wx(h),y1:wy(h)-4,x2:wx(M[0]),y2:wy(M[0]),t:0,c:'#8ad8ff'})},land:(h,m)=>{m.nt+=50}},
 stasis:{to:'all',mult:0,vl:.1,d:'All of them stop for a turn.',fx:()=>{SFX.tick();flash('#9cf',.3)},land:(h,m)=>{m.frozen=1}},
 rewind:{to:'ally',t:50,d:'One of them goes back to the health they had three turns ago. Quick.',self:async(h,m)=>{const q=m&&m.hero?m:h,L=q.bt.hist||[],b=Math.max(q.hp,...L.slice(-3));SFX.undo?SFX.undo():SFX.tick();flash('#9cf',.3);for(let i=0;i<3;i++)vfFx(.6,k=>vfHoop(...vfE(q),6+i*12,30*(1-vfEo3(k))+6,3*(1-k)+.3,VFC.cold,k),{delay:i*.06});withP(q,()=>{if(b>q.hp)heal(b-q.hp)});await btWait(.5)}}};
const BTITEM={pot:{n:'Potion',to:'ally',d:'Gives back some health.'},flask:{n:'Fire flask',to:'plus',d:'It and everyone beside it burn.'},thunder:{n:'Thunderclap',to:'front',d:'Shoves all of one line back.'},blink:{n:'Blink',to:'self',d:'The next blow at him misses, and he comes round sooner.'}};
const btHasItem=k=>(inv[k]||0)>0;
// can he get at it from here?
const btReach=(h,m,V)=>{if(!m||m.dead)return false;const near=V===BTV.atk?!wpnRanged(h):V.near;return!near||m.bt.r===0||!btFront().length};
function btHits(m,to){const F=btFoes();if(!m)return F;if(to==='one')return[m];if(to==='all')return[m,...F.filter(q=>q!==m)];if(to==='front')return[m,...F.filter(q=>q!==m&&q.bt.r===m.bt.r)];if(to==='col')return[m,...F.filter(q=>q!==m&&q.bt.c===m.bt.c)];
 if(to==='plus')return[m,...F.filter(q=>q!==m&&Math.abs(q.bt.r-m.bt.r)+Math.abs(q.bt.c-m.bt.c)===1)];if(to==='chain')return[m,...F.filter(q=>q!==m).sort((a,b)=>Math.hypot(a.bt.x-m.bt.x,a.bt.y-m.bt.y)-Math.hypot(b.bt.x-m.bt.x,b.bt.y-m.bt.y)).slice(0,2)];return[m]}
const btTag=(h,V)=>V===BTV.atk?(h.hid==='dwarf'?'blunt':WPN[wpnOf(h)].tag||'slash'):V.tag;
let btMult=(h,V)=>V===BTV.atk?(wpnRanged(h)?WPN[wpnOf(h)].mult:1):V.mult;
// what it would do, near enough, before anybody presses anything: {d, weak, res, brk, kill}
function btGuess(h,V,m,i){BTL.lead=!i;return withP(h,()=>{const tag=btTag(h,V),mu=(i&&V.m2||btMult(h,V))*(h.blind>0?.6:1);if(!mu)return{d:0,op:[]};if(m.glow&&m.k==='baron'&&!i)return{d:0,back:1,op:[]};const d=calcDmg(m,atkNow()*mu*DIFF.hero*(m.open>0?BTX.open:1)+(V.add||0),tag)*(m.bt.curl&&tagMult(m,tag)<=1?.5:1),t=tagMult(m,tag),op=btOpens(m,tag,t>1?2:1,V,i);return{d:Math.max(1,Math.round(d)),weak:t>1,res:t<1,op,brk:m.wind&&op.length>=m.wind.hold,kill:d>=m.hp}})}

// strike everyone it hits, at the press that was given
function btLand(h,V,M,g){const S=BTL.st;withP(h,()=>{const k=btK(g,'atk')*(h.blind>0?.6:1),tag=btTag(h,V);S.wk=0;
 M.forEach((m,i)=>{if(m.dead)return;BTL.lead=!i;const mu=(i&&V.m2||btMult(h,V))*k;if(mu>0)strike(m,mu,tag,{delay:i*.05,splash:i>0,add:(V.add||0)*k});if(!m.dead){if(V.brk)btStruck(m,V.brk);if(V.burn)setBurn(m,V.burn);if(V.land)V.land(h,m)}if(V.heal)heal(Math.max(V.heal,Math.round(P.max*.04)),true)});BTL.lead=0;
 if(V.shove)btShove(M[0]);
 if(V===BTV.atk){const m=M[0];if(h.double&&!m.dead&&chance(h.double))later(.12,()=>{if(m.dead||!BTL.st)return;ftext(wx(h),wy(h)-24,'TWIN!','#ffd23a',.9);withP(h,()=>strike(m,k,tag,{}))})}})}
async function btUse(h,V,m){const S=BTL.st;if(V.self){btLook('faces',m&&m.hero?m:h,{a:36,w:240,s:6});await btWait(.18);h._atk=T;h._al=1;withP(h,()=>0);await V.self(h,m);return}
 const M=btHits(m,V.to),wide=M.length>2||V.to==='all',atk=V===BTV.atk,rng=atk?wpnRanged(h):!V.near&&!V.behind&&!V.leap,L=BTX.ring;
 const hit=async fx=>{const vl=V.vl||0,pr=btPress(L,'atk',m);later(L-.31,()=>swing(h,m.bt.x-h.bt.x,(m.bt.y-h.bt.y)*.5,rng?0:.22,5));later(L-vl,()=>withP(h,()=>fx&&fx(h,M)));const g=await pr;btLand(h,V,M,g);return g};
 if(rng){btLook('over',h);await btWait(.2);later(L-.24,()=>wide?btLook('wide',m,{w:340,p:22,at:[17.6,15]}):btLook('foe',m));
  await hit(atk?()=>{const W=WPN[wpnOf(h)];(SFX[W.sfx]||SFX.shoot)();const A=vfE(h),B=vfE(m);if(W.bolt)vfOrb([A[0]+8,A[1],20],[B[0],B[1],16],{c:vfRGB(W.col),c2:VFC.ember,dur:.13,r:5,pop:.7});else vfShaft([A[0]+7,A[1],19],[B[0],B[1],15],{c:vfRGB(W.col),big:1,dur:.13})}:V.fx);await btWait(wide?.5:.38);btTurn(h);return}
 if(V.behind){const o=[h.x,h.y];btLook('side',m,{a:14});await btWait(.12);SFX.whoosh();vfInk(...vfT(h.x,h.y));h.bt.x=m.bt.x+(m.boss?2:1.25);h.bt.y=m.bt.y+.05;h.x=Math.round(h.bt.x);h.y=Math.round(h.bt.y);turnTo(h,-1,0);later(.02,()=>vfx.step(h,o,[h.x,h.y],m));await hit(null);await btWait(.3);vfInk(...vfT(h.x,h.y));h.bt.x=h.bt.hx;h.bt.y=h.bt.hy;btTurn(h);vfInk(...vfT(Math.round(h.bt.hx),Math.round(h.bt.hy)));return}
 btLook('side',m,wide?{w:300,a:-26,p:18}:{});const st=m.boss?2.1:1.2,to=[m.bt.x-(V.leap?.9:st),m.bt.y+.04];
 if(V.leap){SFX.whoosh();const p=btGo(h,to,.6,{arc:74});await hit(V.fx);await p}
 else if(V.dash){const o=[h.x,h.y];later(L-.15,()=>{if(BTL.st!==S)return;SFX.whoosh();btGo(h,to,.14,{keep:1});withP(h,()=>vfx.charge(h,o,[Math.round(to[0]),Math.round(to[1])],btD,m))});await hit(null)}
 else{await btGo(h,to,.3);await hit(atk?()=>jAttack(h,m,1,0):V.fx)}
 await btWait(wide?.4:.26);if(!h.down){if(V.run&&h.bt.r===1){btTakeLine(h,0);btAimAgain()}await btHome(h)}}
async function btItem(h,k,m){const S=BTL.st;inv[k]--;if(k==='pot'){const q=m&&m.hero?m:h;btLook('faces',q,{a:40,w:230});await btWait(.2);withP(q,()=>{heal(Math.round((12+floor*3)*q.potMult))});SFX.heal?SFX.heal():SFX.sel();vfx.heal(q);await btWait(.5);return}
 if(k==='blink'){btLook('faces',h,{a:36});h.bt.dodge=1;h.bt.soon=1;SFX.zap();vfx.blink([h.x,h.y],[h.x,h.y]);await btWait(.45);return}
 const M=btHits(m,BTITEM[k].to);btLook('wide',m,{w:350,p:22,at:[17,15]});await btWait(.2);swing(h,1,0,.1,3);
 if(k==='flask'){lobs.push({x1:wx(h),y1:wy(h),x2:wx(m),y2:wy(m),t:0,img:FLASK});await btWait(.26);SFX.fire();S.wk=0;for(const q of M){vfx.flask(q.x,q.y);setBurn(q,3);withP(h,()=>{BTL.weak=tagMult(q,'fire')>1;hurtMon(q,Math.round(btGrow(4,.5)*tagMult(q,'fire')),false,0,{});BTL.weak=0})}}
 else{SFX.boom();shake(9);vfx.thunder(h);S.wk=0;withP(h,()=>{for(const q of M)btShove(q)})}
 await btWait(.55)}

// ---------- twelve: the Hour is called down ----------
// Everything stops but him. Twelve strokes, each a petal's worth of light on the face under their feet; then the hand comes down.
// This is the Petal Vale, and its Hour is the Sixth: late afternoon, and the Blossom Twins'.
async function btHour(h){const S=BTL.st;S.face=0;{const F=btFoes(),n=F.length||1;S.hour={t0:T,n:0,fall:0,dark:[],at:[F.reduce((a,m)=>a+m.bt.x,0)/n,F.reduce((a,m)=>a+m.bt.y,0)/n]}};btSay('THE SIXTH HOUR','#ffd8c0','Time stops, and lands on all of them');btLook('faces',h,{big:1,a:30,w:230,d:260,p:11,at:[h.bt.x+.6,h.bt.y],s:3});h._atk=T;h._al=1;SFX.warn();vfDim(.3,7.5);vfGather(...vfE(h),20,[255,190,150],[255,120,170],.9,vfN(26));await btWait(.95);
 btLook('high',null);await btWait(.7);const s=await btMini('twelve',{n:'Strike Twelve'}),G=btGrade(s);btSay(G[0],G[1]);
 await btWait(.16);btShot({a:-46,p:20,w:420,d:420,at:[16.4,15],k:.6,s:4});S.hour.fall=T;await btWait(.42);
 SFX.boom();SFX.crash&&SFX.crash();shake(18);hitstop(.2);flash('#ffe8c8',.8);S.hour.land=T;const[x,y]=vfT(...S.hour.at);for(let i=0;i<5;i++)vfFx(.9,k=>vfRing(x,y,.5,20+(70+50*i)*vfEo3(k),10*(1-k)+.5,i%2?[255,150,180]:[255,206,120],1-k),{delay:i*.05});
 S.wk=9;for(const m of btFoes()){const d=withP(h,()=>Math.max(3,Math.round(atkNow()*(2.5+2.3*s)*DIFF.hero*(m.hex?1.5:1)-m.def*.5)));if(m.wind){m.wind=null;m.next=null;m.open=2;S.breaks++}m.bt.curl=0;m.nt+=70;const[a,b]=vfE(m);vfSpray('spark',vfN(16),a,b,14,{v0:60,v:200,up0:40,up:220,g:180,l0:.4,l:1,c:[[255,170,190],[255,214,140],VFC.white],s0:1.4,s:3,hot:1});withP(h,()=>hurtMon(m,d,false,.02*Math.random(),{src:'hour'}))}
 await btWait(.9);S.hour=null;S.wk=0}

// ---------- fewer fights, and each one worth the trip: a floor keeps three of its packs, sized to who has come ----------
function btTrim(){const st=ms(cur.id);if(!BTL.on||!WND||st.btTrim||cur.fl>wFl(cur.wind))return;st.btTrim=1;const G={},n=party.length;for(const m of mons)if(!m.obj||m.k==='nest'){const g=m.pack||'_'+m.x+'_'+m.y;(G[g]=G[g]||[]).push(m)}
 const L=Object.values(G).filter(g=>g.some(m=>!m.obj)).sort((a,b)=>b.length-a.length),keep=new Set(),cap=n>1?5+Math.min(2,cur.fl):cur.fl>1?4:3;for(const g of L.slice(0,3))g.sort((a,b)=>(b.elite?9:0)+(b.k==='ratpiper'?3:0)-(a.elite?9:0)-(a.k==='ratpiper'?3:0)).slice(0,cap).forEach(m=>keep.add(m));
 for(const m of mons.slice())if((!m.obj||m.k==='nest')&&!keep.has(m)){if(m.mid)st.dead[m.mid]=1;mons.splice(mons.indexOf(m),1)}}
{const f=loadMap;loadMap=function(){const r=f.apply(this,arguments);if(BTL.on&&WND&&cur&&cur.wind&&state==='play'&&!btHere())btTrim();return r}}
// ---------- the fight ----------
// o:{arena, foes:[monsters as they stood on the map], first:'hero'|'foe'|null, done:result=>…}. The place is already under us (btStage).
let btCost=(h,c)=>{const q=btPace(h);if(c.k==='atk')return btAtkT(h);if(c.k==='ab'){const V=BTV[h.abs[c.i].id],A=AB[h.abs[c.i].id],t=V.t!=null?V.t:A.t;return t*(h.abTime||1)*q}if(BTORD[c.k])return BTORD[c.k].t(h,c)*q;return{item:60,guard:55,hour:100,run:100}[c.k]*q};
function btStage(o){const A=BTA[o.arena],S={A,arena:o.arena,first:o.first,done:o.done,foes:o.foes,face:Math.min(12,inv.face||0),faceT:-9,pips:Math.min(BTX.pips,inv.pips||0),sec:0,mv:[],t:0,killed:[],dead:{},xp:0,gold0:inv.gold,breaks:0,wk:0,calt:0,smoke:0,snare:0,phase:'in',res:o.foes.slice(),turns:0};
 BTL.gen=(BTL.gen||0)+1;ms(A.map).seen=1;loadMap(A.map,A.hero[0]);BTL.st=S;$('big').className='';$('big').innerHTML='';combat=true;battleKills=0;cutscene='bt';stats.battles++;targeting=null;travel=null;
 mons=[];items=[];alive().forEach((h,i)=>{const s=A.hero[party.length===1?0:i]||A.hero[3];h.bt={x:s[0],y:s[1],hx:s[0],hy:s[1],hist:[h.hp]};h.x=h.rx=s[0];h.y=h.ry=s[1];h.lx=h.ly=0;turnTo(h,1,0);h.tele=null;h.riposte=0;for(const a of h.abs)a.cd=0});for(const h of party)if(h.down){h.x=h.y=1;h.rx=h.ry=1}
 const crowd=alive().length-1;for(const m of o.foes)if(!m._pt){m._pt=1;const k=(m.boss?1:btTune()[0])*(1+crowd*BTX.crowd[m.boss?2:0]);m.hp=Math.round(m.hp*k*BTX.up[0]);m.max=Math.round(m.max*k*BTX.up[0]);m.atk=Math.max(1,Math.round(m.atk*BTX.up[1]*(m.boss?1:btTune()[1])*(1+crowd*BTX.crowd[1])))}
 S.boss=o.foes.find(m=>m.boss)||null;if(S.boss){const m=S.boss;S.res.splice(S.res.indexOf(m),1);m.bt={r:0,c:1,n:0};[m.bt.hx,m.bt.hy]=A.boss;btPut(m)}
 S.res.sort((a,b)=>(b.elite?1:0)-(a.elite?1:0));for(const m of S.res.slice())if(btSeat(m,BTBACK.has(m.k)?1:0)){S.res.splice(S.res.indexOf(m),1);btPut(m)}
 clock=clock||0;for(const h of alive())h.nt=clock+(o.first==='foe'?75:0)+Math.random()*18*(btPace(h));for(const m of btFoes()){m.nt=clock+(o.first==='hero'?95:o.first==='foe'?5:30)+Math.random()*60;btPlan(m)}
 setActor(alive()[0]);document.body.classList.add('btl');btShot({a:-150,p:34,w:560,d:520,at:[15,15],k:.55,s:2.6},1);if(BTL.ui)BTL.ui.open();return S}
function btPut(m){m._mid=m.mid;m.mid=null;m.obj=0;m.awake=true;m.tele=null;m.open=0;m.wind=null;m.next=null;m.stun=m.root=m.frozen=m.blind=0;if(!m.xp)m.xp=2;m.bt.x=m.bt.hx;m.bt.y=m.bt.hy;m.x=m.rx=Math.round(m.bt.x);m.y=m.ry=Math.round(m.bt.y);m.lx=m.ly=0;turnTo(m,-1,0);if(!mons.includes(m))mons.push(m)}
let btWon=()=>!btFoes().length&&!BTL.st.res.length;
async function btFight(){const S=BTL.st;await btWait(.05);btLook('cmd',P,{s:2.4});const n=btFoes();btSay(S.first==='foe'?'AMBUSH':S.first==='hero'?'FROM BEHIND':S.boss?S.boss.n.toUpperCase():n.length>1?n.length+' OF THEM':n[0].n.toUpperCase(),S.first==='foe'?'#ff7a5a':'#ffe08a',S.first==='foe'?'They go first':S.first==='hero'?'You go first':S.boss?BTBOSS[S.boss.k]:null);
 if(S.boss){btShot({a:-40,p:8,w:210,d:230,at:[17,15],k:.72,s:2.4});await btWait(1.3);btLook('cmd',P,{s:3});await btWait(.6)}else await btWait(.95);
 return btLoop()}
// turn after turn, until one side is down. The Turn-Stone comes back in here (92ia_orders.js)
async function btLoop(){const S=BTL.st;while(true){if(state!=='play')return;if(btWon())break;if(S.fled)break;const e=btNext();clock=Math.max(clock,e.nt);S.turns++;S.cur=e;S.wk=0;
  if(S.boss&&!S.boss.dead&&S.boss.k==='ratking'){const k=1+btFoes().filter(q=>q.k==='nest').length;if(k<S.boss.def)btMark(S.boss,'HIS HIDE SOFTENS','#ffd23a');S.boss.def=k}
  if(e.hero){S.phase='cue';setActor(e);btLook('cmd',e);await btCue(e);await btHeroTurn(e);await btRest(.4)}else if(e.k==='turret'){S.phase='cue';await btCue(e);await btGun(e)}else{S.phase='foe';setActor(leader());await btFoeTurn(e);await btRest(.4)}
  if(state!=='play'||!alive().length)return;
  for(const m of S.res.slice())if(btFree(0)>=0||btFree(1)>=0){S.res.splice(S.res.indexOf(m),1);m._mid=m.mid;m.mid=null;m.open=0;m.wind=null;m.stun=m.root=m.frozen=m.blind=0;btEnter(m)}
  if(S.mv.some(m=>m.e.bt.r!=null))await btWait(.12)}
 await btFinish(S.fled?'fled':'won')}
async function btGun(t){const L=btFoes();t.nt=clock+100;if(!L.length)return;if(--t.life<0){t.dead=true;mons=mons.filter(q=>q!==t);return}const m=L.sort((a,b)=>a.hp-b.hp)[0];btLook('foe',m);await btWait(.2);SFX.shoot();vfShaft([...vfE(t),12],[...vfE(m),14],{c:VFC.zap,big:1,dur:.1});await btWait(.1);hurtMon(m,Math.max(1,(t.pow||4)-Math.min(2,m.def)),false,0,{src:'turret'});await btWait(.3)}
async function btHeroTurn(h){const S=BTL.st;setActor(h);h.bt.guard=0;h.bt.hist=(h.bt.hist||[]).slice(-3);h.bt.hist.push(h.hp);
 for(const k of['burn','poison'])if(h[k]>0){h[k]--;withP(h,()=>hurtP(Math.max(k==='burn'?2:1,Math.round(h.max*(k==='burn'?.035:.018))),null,{raw:1,src:k==='burn'?'Burning':'Poison'}));await btWait(.35);if(h.down)return}
 if(S.smoke>0&&(h===S.smoker||!S.smoker||S.smoker.down))S.smoke--;if(h.bt.veil>0)h.bt.veil--;btVeils();btRooted(h);
 while(true){if(btWon()||state!=='play')return;setActor(h);S.phase='choose';S.who=h;if(!BTC.to||BTC.to.w<400)btLook('cmd',h);if(!BTL.bot){S.prev=S.now;S.now=btTake()}const c=await(BTL.bot?btBotAsk(h):BTL.ui.ask(h));S.phase='act';S.who=null;S.wk=0;const cost=btCost(h,c),pip=c.pip&&S.pips>0&&cost>0;if(pip){S.pips--;S.pipT=T;ftext(wx(h),wy(h)-44,'STOLEN TURN','#ffe08a',1.1,1)}S.trade=null;
  if(c.k==='atk')await btUse(h,BTV.atk,c.m);
  else if(c.k==='ab'){const a=h.abs[c.i],V=BTV[a.id];btSay(AB[a.id].n,'#f4e6c4');if(typeof vcCast==='function')vcCast(a.id);if(a.id==='smoke')S.smoker=h;await btUse(h,V,c.m);a.cd=(V.cd||AB[a.id].cd)+cost/100;if(a.cd&&h.echo&&chance(h.echo)){a.cd=0;ftext(wx(h),wy(h)-34,'ECHO!','#d070ff',1)}}
  else if(c.k==='item'){btSay(BTITEM[c.i].n,'#f4e6c4');await btItem(h,c.i,c.m)}
  else if(c.k==='guard'){h.bt.guard=1;btFill(h,BTSPF.guard);btLook('faces',h,{a:34,w:230});SFX.slam&&SFX.slam();vfFx(.4,k=>vfHoop(...vfE(h),16,24-8*vfEo3(k),3,VFC.cold,1-k));for(const a of h.abs)a.cd=Math.max(0,a.cd-.45);await btWait(.35)}
  else if(c.k==='hour')await btHour(h);
  else if(c.k==='stone'){btUnwind(S.prev);return new Promise(()=>{})}
  else if(BTORD[c.k])await BTORD[c.k].go(h,c);
  else if(c.k==='run'){S.face=Math.floor(S.face/2);btShot({a:40,p:14,w:320,d:340,at:[9,15],k:.62,s:4});await Promise.all(alive().map((q,i)=>btGo(q,[q.bt.x-7,q.bt.y],.8+i*.05)));S.fled=1;return}
  if(h.down)return;let t=pip?0:cost;if(h.hid==='gnome'&&t>0){h.borrow=((h.borrow||0)+1)%4;if(!h.borrow){t=0;ftext(wx(h),wy(h)-40,'BORROWED TIME','#9cf',1,1);SFX.tick()}}if(h.bt.soon){t*=.35;h.bt.soon=0}
  for(const a of h.abs)if(a.cd>0)a.cd=Math.max(0,a.cd-cost/100*(h.cdRate||1));
  h.nt=clock+t;if(c.k!=='wait')h.bt.edge=0;if(S.yield!=null){h.nt=S.yield;S.yield=null;return}if(S.trade&&!S.trade.dead&&S.trade.nt<h.nt){const q=S.trade.nt;S.trade.nt=h.nt;h.nt=q}
  if(t>0){if(h.rage>0)h.rage--;if(h.blind>0)h.blind--;if(h.bear>0&&--h.bear===0)h.temp=0;return}
  await btWait(.1)}}
// ---------- the end of it ----------
async function btFinish(r){const S=BTL.st;S.phase=r;S.press=null;await btWait(r==='won'?(S.boss?1.6:.55):.1);
 for(const h of party){if(h.down&&r==='won'){h.down=false;h.hp=Math.max(1,Math.ceil(h.max*.15))}if(h.hid==='orc')h.relent=1;h.riposte=0;h.poison=h.burn=h.blind=0;h.rage=0;if(h.bear){h.bear=0;h.temp=0}}
 S.gold=inv.gold-S.gold0;if(r==='won'){setActor(leader());if(!ostVictory(S.killed.length)||!ostSting('sting_win'))SFX.win();btShot({a:20,p:10,w:300,d:320,at:[10.8,15],k:.7,s:3.2});later(.6,()=>BTL.st===S&&(BTC.orbit=5,btLook('party',null)));for(const h of alive())turnTo(h,1,1);if(BTL.ui&&!BTL.bot)await BTL.ui.won(S);else await btWait(.1)}
 inv.face=S.face;inv.pips=S.pips;const done=S.done,out={r,S,items:items.slice(),kills:battleKills};btClose();if(done)done(out)}
function btClose(){const S=BTL.st;if(!S)return;BTL.st=null;BTL.gen++;BTC.orbit=0;for(const e of party.concat(S.foes,S.killed,S.res)){delete e.bt;e.lift=0;e.wind=null;if(!e.hero)e.next=null;if(e._mid){e.mid=e._mid;delete e._mid}}for(const h of party)for(const a of h.abs)a.cd=0;combat=false;if(cutscene==='bt')cutscene=null;document.body.classList.remove('btl');if(BTL.ui)BTL.ui.close()}

// ---------- somebody to play it by itself (tools/check/bt_bot.js): skill 0 mashes attack, 1 thinks ----------
async function btBotAsk(h){const S=BTL.st,B=BTL.bot,F=btFoes(),near=F.filter(m=>btReach(h,m,BTV.atk));await btWait(.01);const low=(L,k)=>L.slice().sort((a,b)=>k(a)-k(b))[0];if(!B.think)return{k:'atk',m:low(near,m=>m.hp)};
 if(S.face>=12&&F.length)return{k:'hour'};
 if(h.hp<h.max*.35&&inv.pot>0)return{k:'item',i:'pot',m:h};
 let best=null;const see=(c,V,m)=>{const M=btHits(m,V.to);let v=m.glow&&m.k==='baron'&&V.mult!==0?7:0;M.forEach((q,i)=>{const g=btGuess(h,V,q,i);v+=Math.min(g.d,q.hp)*(1+(q.k==='ratpiper'||q.k==='nest'?.3:0))+(g.kill?6:0)+(g.brk?9+q.atk:0)+(g.weak?2:0)+(q.wind?g.op.length*2.5:0)});if(V.shove&&!m.boss)v+=3;const t=Math.max(30,btCost(h,c));v=v/Math.pow(t/100,.7);if(!best||v>best.v)best={v,c:Object.assign({},c,{m})}};
 for(const m of near)see({k:'atk'},BTV.atk,m);h.abs.forEach((a,i)=>{const V=BTV[a.id];if(!V||a.cd>0)return;if(V.to==='ally'){const q=alive().slice().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0],g=Math.max(q.hp,...(q.bt.hist||[]).slice(-3))-q.hp;if(g>q.max*.25)best={v:11,c:{k:'ab',i,m:q}};return}if(V.to==='self'){const v={smoke:S.smoke?0:9,caltrops:S.calt?0:7,vault:6,rage:h.rage?0:12,turret:mons.some(q=>q.k==='turret')?0:9,bear:h.bear?0:12,thornwall:S.hedge?0:9}[a.id]||0;if(F.length>1&&v>(best?best.v:0))best={v,c:{k:'ab',i}};return}for(const m of F)if(btReach(h,m,V))see({k:'ab',i},V,m)});
 if(h.abs.some(a=>a.id==='hex'&&!a.cd)){const m=F.find(q=>q.hp>14&&!q.hex);if(m)best={v:9,c:{k:'ab',i:h.abs.findIndex(a=>a.id==='hex'),m}}}
 {const t=F.find(m=>m.wind&&m.next&&m.next.row===h.bt.r&&btOrder(3).slice(1).some(o=>o.e===m));if(t&&(!best||best.v<14))return{k:'line'};const near=!wpnRanged(h);if(near&&h.bt.r===1&&!F.some(m=>m.wind&&m.next&&m.next.row===0))return{k:'line'}}
 const danger=F.filter(m=>m.wind&&m.next&&(!m.next.h||m.next.h===h)&&btOrder(4).some(o=>o.e===m)).length;if(danger&&(!best||best.v<9)&&h.hp<h.max*.6)return{k:'guard'};
 const c=best.c;if(S.pips>1||S.pips&&danger)c.pip=1;return c}
