// ================= the new battles and the wide world: what a fight hands back, where he wakes, who is out there =================
// While a fight is on, the map he came from is put away. Whatever would have happened on it waits until he is standing there again.
const BTH={last:null,ret:null,wake:null};
const btHold=f=>{const S=BTL.st;if(!S)return false;(S.after||(S.after=[])).push(f);return true};
{const f=bossDown;bossDown=function(m){const a=arguments;if(BTL.st){const b=m._was||[m.x,m.y];btHold(()=>{m.x=b[0];m.y=b[1];if(m.k==='baron')mons=mons.filter(q=>q.obj);if(m.k==='snag'&&tlOn())btTollAfter(BTH.rocks);f.apply(this,a)});return}return f.apply(this,a)}}
{const f=questTick;questTick=function(){if(BTL.st)return;return f.apply(this,arguments)}}
{const f=shareXP;shareXP=function(x){if(BTL.st){BTL.st.xp+=x;return}return f.apply(this,arguments)}}
{const f=undo;undo=function(){if(btNew()){if(btRoam())SFX.deny();return}return f.apply(this,arguments)}}
// ---------- where he came in, and waking there ----------
{const f=loadMap;loadMap=function(id,at){const r=f.apply(this,arguments);if(BTL.on&&state==='play'&&cur&&!btHere()&&!(WND&&cur.wind)&&!BTH.back)BTH.last={id,at:Array.isArray(at)?at.slice():at};return r}}
{const f=btBack2;btBack2=function(o,keep,at,foes){BTH.back=1;const A=o.S&&o.S.after||[];f.call(this,o,keep,at,foes);BTH.ret=null;later(.5,()=>{BTH.back=0;for(const q of A)q()})}}
{const f=btMeet;btMeet=function(m,how,all){const at=[P.x,P.y];f.apply(this,arguments);if(BTW.meet)BTH.ret={m,at,id:cur.id,boss:!!m.boss,mons,items,seen,ter}}}
// Falling. In a Knot, the last stairs (btFall). To something he chose to fight: just before it, and he may choose again. To a pack: the last door he came through, an hour gone.
{const f=gameOver;gameOver=function(){if(!btNew()&&!BTL.st||WND&&!WND.over)return f.apply(this,arguments);const S=BTL.st,R=BTH.ret;if(S)btClose();state='play';combat=false;targeting=null;travel=null;BTW.meet=0;BTW.held=[];const up=()=>{for(const h of party){h.down=false;h.hp=h.max;h.poison=h.burn=h.blind=0;h.tele=null}setActor(party[0])};
  const boss=S&&R&&S.foes.find(m=>m.boss);fadeT=1;fadeFn=()=>{up();cutscene=null;BTH.back=0;
   if(boss){loadMap(R.id,R.at);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(R.seen[y]&&R.seen[y][x])seen[y][x]=1;for(const m of S.foes.concat(S.killed)){if(m.temp)continue;const b=m._was||[m.x,m.y];m.dead=false;m.hp=m.max;m.x=m.rx=b[0];m.y=m.ry=b[1];m.obj=m._ob||0;m._g=null;m.awake=false;m.burn=m.poison=m.open=m.stun=m.root=m.frozen=0}mons=R.mons.filter(m=>!m.temp&&(!m.dead));for(const m of S.foes)if(!m.temp&&!mons.includes(m))mons.push(m);items=R.items;BTW.map=null;BTW.packs={};BTW.calm=T+2;BTH.last=BTH.last||{id:R.id,at:R.at};const b=mons.find(m=>m===boss);if(b)b._in=T;fov();hud();
    later(.9,()=>ask(boss.n,'The hour lets you go. It is just before.',[['Fight again',()=>later(.15,()=>btBossGo(b||boss))],['Not yet',()=>{BTW.calm=T+3;if(b)b._off=1}]]));return}
   clock+=6000;nextTick=clock+100;const L=BTH.last||{id:'town',at:'start'};loadMap(L.id,L.at);later(.9,()=>bigText('THE HOUR LETS YOU GO','#b8b8c8','An hour gone. What you learned, you keep.'))}}}
// the last friend falls with the stone still full: it is asked once, before anything else is
{const f=gameOver;gameOver=function(){const S=BTL.st;if(!S||BTL.bot||!S.now||!(inv.stones>0))return f.apply(this,arguments);const N=S.now,no=()=>f.call(this);S.phase='ask';cutscene=null;state='play';document.body.classList.add('btask');
  ask('The Turn-Stone',inv.stones>1?'It is warm in your hand. It holds '+inv.stones+' turns.':'It is warm in your hand. It holds one turn.',[['Take it back',()=>{document.body.classList.remove('btask');cutscene='bt';later(.1,()=>btUnwind(N,'You were never hit'))}],['Let it go',()=>{document.body.classList.remove('btask');later(.2,no)}]])}}
// ---------- the ones with names ----------
// They do not wander or hunt. He comes near, they say their piece, and then it is up to him to walk the last of it
const BTNEAR={baron:7,rotmother:6};
const btSide=b=>b.k==='baron'?mons.filter(m=>m.k==='knight'&&!m.dead&&m.y<13).sort((p,q)=>manh(p.x,p.y,b.x,b.y)-manh(q.x,q.y,b.x,b.y)).slice(0,2):[];// whoever of the watch is still on their feet stands with him
function btBossGo(b){if(!b||b.dead||!btRoam()||BTW.meet)return;if(b.k==='snag'){BTH.rocks=tlRocks();b.boss=1}BTH.snag=b.k==='snag'?1:0;btMeet(b,'step',[b,...btSide(b)])}
C6.fr.push(()=>{if(!btRoam()||!canAct()||BTW.meet||cur.wind||T<BTW.calm)return;const b=mons.find(m=>m.boss&&!m.dead&&!m.ally&&m.k!=='snag');if(!b)return;const d=Math.hypot(b.x-P.rx,b.y-P.ry);if(b._off){if(d>5)b._off=0;return}
 if(!b._in&&d<=(BTNEAR[b.k]||5)&&vis[b.y]&&vis[b.y][b.x]){b._in=T;BTW.held=[];travel=null;bossIntro(b);BTW.calm=T+1.2;return}if(b._in&&d<=2.6)btBossGo(b)});
// Snag keeps to his platform until somebody touches his rocks. Then he comes off it after them; while he is off it, it is anybody's
{const f=hurtMon;hurtMon=function(m){const r=f.apply(this,arguments);if(btRoam()&&m&&m.k==='tlstack'){const s=tlSnag();if(s&&tlRocks()>0){s._run=T+7;s._st=T+.5}}return r}}
C6.fr.push(dt=>{if(!btRoam()||!tlOn()||BTW.meet||!canAct())return;const s=tlSnag();if(!s)return;const G=TL.gate,home=s.x===G[0]&&s.y===G[1],run=s._run>T;if(!run&&home&&!s._g)return;
 if(T>(s._st||0)&&btGap(s)<.14){const px=s.x,py=s.y,to=run?[P.x,P.y]:G;if(run||!home){stepToward(s,bfs(to[0],to[1]));if(s.x!==px||s.y!==py){turnTo(s,s.x-px,s.y-py);s.step^=1;s._d=[Math.sign(s.x-px),Math.sign(s.y-py)]}else s._st=T+.15}}
 btGlide(s,run?3.1:2.4,dt);if(!run&&home&&btGap(s)<.05)s._g=null;if(run&&T>BTW.calm&&Math.hypot(s.rx-P.rx,s.ry-P.ry)<1.05)btBossGo(s)});
// what is left on the pan when it is over
function btTollAfter(n){if(n==null)return;flags.tollN=n;const r=tlStackM();if(r){if(n>0)r.hp=n;else{r.dead=true;mons=mons.filter(m=>m!==r);map[TL.stack[1]][TL.stack[0]]=0}}}
// the shove that starts it: a boss touched on the map goes through its own door
{const f=btMeet;btMeet=function(m,how,all){if(m&&!all&&(m.boss||m.k==='snag')&&!cur.wind&&btRoam()&&!BTW.meet){btBossGo(m);return}return f.apply(this,arguments)}}
// ---------- who is out there ----------
// More than the maps were first drawn with: a second kind in every wild place of the first act. They come back after a night's sleep like the rest
const BTMORE={road:[['bat',43,13,2],['bandit',44,38,2]],grove:[['spore',5,34,1],['bat',27,36,3]],capwood:[['wolf',36,22,2],['spore',12,20,2]],toll:[['bandit',27,16,2]]};
// those who were put down one by one but stand together fight together
function btPeople(){if(!btNew()||btHere()||cur.wind||!cur.rows)return;const st=ms(cur.id);(cur.id==='toll'&&flags.snag_down?[]:BTMORE[cur.id]||[]).forEach(([k,x,y,n],i)=>{for(let j=0;j<n;j++){const id='x'+i+'_'+j;if(st.dead[id])continue;const s=freeNear(x+j,y);if(!s||cheb(s[0],s[1],P.x,P.y)<6)continue;const m=spawn(k,s[0],s[1],false);m.mid=id;m.pack='x'+i}});
 const L=mons.filter(m=>btIsFoe(m)&&!m.obj&&!m.boss&&!m.pack&&m.k!=='snag');let g=0;for(const m of L){if(m.pack)continue;const Q=[m];m.pack='n'+(++g);for(const q of L)if(!q.pack&&Q.length<4&&Q.some(a=>cheb(a.x,a.y,q.x,q.y)<=5)){q.pack=m.pack;Q.push(q)}}}
{const f=loadMap;loadMap=function(){const r=f.apply(this,arguments);if(BTL.on&&state==='play'&&cur&&!BTH.back)btPeople();return r}}
