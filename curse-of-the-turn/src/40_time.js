// ================= heroes =================
function mkHero(hid,name,cid,job){const h=hid==='hero'?{...HERO_BASE,ab:JOBS[job||'fighter'].ab}:HD(hid),hp=h.hp+(hid==='firbolg'?8:0);
  return{hero:1,hid,cid:cid||null,startJob:hid==='hero'?job||'fighter':null,name,x:0,y:0,rx:0,ry:0,lx:0,ly:0,flash:0,face:1,step:0,hp,max:hp,atk:h.atk,def:h.def,crit:.08,critMult:2,dodge:hid==='rogue'?.12:0,
    vamp:0,cleave:0,thorns:0,lust:0,magnet:0,fury:0,bomb:0,double:0,zap:0,phoenix:0,midas:0,slam:0,force:0,hazard:0,echo:0,
    move:h.move,atkc:h.atkc,abTime:1,cdRate:hid==='gnome'?1.25:1,goldMult:1,xpMult:hid==='fighter'?1.2:1,potMult:hid==='fighter'?.8:hid==='tiefling'?.7:1,
    lv:1,xp:0,next:12,perks:{},sight:h.sight,combo:0,comboT:0,abs:h.ab.map(id=>({id,cd:0})),relent:hid==='orc'?1:0,still:0,riposte:0,borrow:0,kc:0,rage:0,bear:0,temp:0,burn:0,poison:0,blind:0,hist:[],
    buffAtk:0,buffDef:0,buffDodge:0,flameHand:0,gear:{weapon:null,armor:null,charm:null},nt:0,down:false,trail:[]}}
const hidOf=e=>e&&e.hero?e.hid:null;
function equip(h,id){const g=GEAR[id];if(!g)return false;if(!gearOk(h,id)){log(JOBS[myJob(h)].n+'s cannot use '+gearKind(id).toLowerCase()+'. '+GEAR[id].n+' suits: '+gearWho(id)+'.','#c8b090');return false}const old=h.gear[g.slot];if(old)unequip(h,g.slot);h.gear[g.slot]=id;inv.gear.splice(inv.gear.indexOf(id),1);modGear(h,g.mod,1)}
function unequip(h,slot){const id=h.gear[slot];if(!id)return;modGear(h,GEAR[id].mod,-1);h.gear[slot]=null;inv.gear.push(id)}
function modGear(h,m,s){for(const k in m){if(k==='max'){h.max+=m[k]*s;h.hp=Math.max(1,Math.min(h.max,h.hp+m[k]*s))}else h[k]=+(h[k]+m[k]*s).toFixed(3)}}
function joinParty(cid){const c=COMP[cid];if(party.some(h=>h.cid===cid))return;const h=mkHero(c.hid,c.name,cid);const lv=Math.max(1,leader().lv-1);for(let i=1;i<lv;i++){h.lv++;h.max+=3;h.hp+=3;if(i%2===0)h.atk++}
  h.nt=clock;const L=leader();h.x=h.rx=L.x;h.y=h.ry=L.y;const s=freeNear(L.x,L.y);if(s){h.x=h.rx=s[0];h.y=h.ry=s[1]}
  flags['joined_'+cid]=1;if(party.length>=4){inv.bench.push(h);bigText(c.name.toUpperCase()+' WAITS AT THE INN','#9cf','Your party is full (4). Swap at the inn.');return}
  party.push(h);bigText(c.name.toUpperCase()+' JOINS!','#9aff9a',HD(c.hid).race+' '+HD(c.hid).cls);SFX.level();burst(wx(h),wy(h),'#9aff9a',30,120,-30)}
function freeNear(x,y){for(let r=1;r<5;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const a=x+dx,b=y+dy;if(inb(a,b)&&!solid(a,b)&&!entAt(a,b)&&!hazard(a,b))return[a,b]}return null}

// ================= time: the Curse of the Turn =================
// Nothing moves until a hero acts. Every action costs time. In battle every hero and every awake monster
// has a next-turn time (nt) on one shared clock: whoever is earliest acts next. Exploring, only the leader acts
// and the others follow in step.
const spdOf=m=>(MD[m.k].spd||100)*(m.slow>0?.5:1)*(m.elite?1.1:1);
const ivl=m=>10000/spdOf(m);
function snap(){undoSnap=JSON.stringify({party,pi:party.indexOf(P),mons,items,ter,fireG,smoke,thorn,traps,turn,clock,nextTick,stats,inv,combat,np:npcs.map(n=>[n.x,n.y,n.def&&n.def.id]),used:props.map(p=>p.used?1:0),fused:fprops.map(p=>p.used?1:0),flags})}
function undo(){if(state!=='play'||modal||dlg||!undoSnap||inv.stones<1){SFX.deny();log(inv.stones<1?'Your Turn-Stone is dim. It drinks from your rest: sleep to refill it.':'Nothing to take back.','#ff8a7a');return}
  const s=JSON.parse(undoSnap),u=inv.stones-1;party=s.party;mons=s.mons;items=s.items;ter=s.ter;fireG=s.fireG;smoke=s.smoke;thorn=s.thorn;traps=s.traps;turn=s.turn;clock=s.clock;nextTick=s.nextTick;stats=s.stats;inv=s.inv;inv.stones=u;combat=s.combat;flags=s.flags;
  npcs.forEach((n,i)=>{const w=n.def&&s.np.find(q=>q[2]===n.def.id)||null;if(w){n.x=n.rx=w[0];n.y=n.ry=w[1]}});props.forEach((p,i)=>p.used=!!s.used[i]);fprops.forEach((p,i)=>p.used=!!s.fused[i]);
  setActor(party[s.pi]||leader());undoSnap=null;fxq=[];dying=[];arrows=[];lobs=[];perkQ=[];later(.1,tutUndo);
  for(const e of [...party,...mons]){e.rx=e.x;e.ry=e.y;e.lx=e.ly=0}
  SFX.undo();flash('#8af',.35);ring(wx(P),wy(P),'#8af',40,3);for(let i=0;i<3;i++)later(i*.08,()=>ring(wx(P),wy(P),'#cdf',20+i*14,2));if(cur.sync)cur.sync();bigText('UNDONE','#9cf','The Turn-Stone bends the hour back... '+inv.stones+' charge'+(inv.stones===1?'':'s')+' left');fov();hud()}
// a hero just acted: cost is the time it took
function spend(cost){if(state!=='play')return;if(btRoam()){btStep(cost);return}
  if(H.id==='gnome'&&cost>0){P.borrow=(P.borrow+1)%4;if(P.borrow===0){cost=0;ftext(wx(P),wy(P)-30,'BORROWED TIME','#9cf',.8);SFX.tick()}}
  for(const a of P.abs)if(a.cd>0)a.cd=Math.max(0,a.cd-cost/100*P.cdRate);
  if(P.comboT>0&&--P.comboT===0)P.combo=0;
  turn++;stats.turns++;P.nt=clock+cost;
  if(!combat)for(const h of party)if(h!==P)h.nt=P.nt;
  wake();advance()}
function advance(){
  for(let g=0;g<500;g++){if(state!=='play')return;
    let best=null;const consider=e=>{if(!best||e.nt<best.nt-1e-6||(Math.abs(e.nt-best.nt)<1e-6&&e.hero&&!best.hero))best=e};
    if(combat){for(const h of alive())consider(h)}else consider(P.down?leader():P);
    for(const m of mons)if(!m.dead&&m.awake&&!m.obj)consider(m);
    if(!best)return;
    while(nextTick<=best.nt&&state==='play'){clock=nextTick;nextTick+=100;roundTick()}
    if(state!=='play')return;
    clock=Math.max(clock,best.nt);
    if(best.hero){if(best.down)continue;if(!combat&&best!==leader()){setActor(leader());continue}setActor(best);break}
    const m=best;m.nt=clock+ivl(m);if(m.frozen>0)continue;
    monTurn(m);checkCombat()}
  checkCombat();fov();magnet();hud()}
function wake(){let woke=false;
  for(const m of mons){if(m.awake||m.obj||m.dead||!vis[m.y][m.x])continue;const near=alive().some(h=>cheb(h.x,h.y,m.x,m.y)<=(m.aggro||(isNight()?6:8)));if(!near)continue;
    m.awake=true;m.nt=clock+rr(10,70);woke=true;
    if(m.boss||m.k==='snag')bossIntro(m);else ftext(wx(m),wy(m)-22,'!','#ffd23a',1.2,.5);
    if(m.pack)for(const o of mons)if(o.pack===m.pack&&!o.awake&&!o.dead){o.awake=true;o.nt=clock+rr(20,90)}}
  if(woke&&!combat)startCombat()}
function startCombat(){combat=true;tutWind('fight');stats.battles++;battleKills=0;
  for(const h of alive())if(h!==P)h.nt=clock+rr(5,45);
  if(!ostBattleSting())SFX.warn();bigText('BATTLE','#ff5a3a','Every hero takes their own turn. Watch the red tiles.');
  if(!flags.tut_battle){flags.tut_battle=1;later(1.4,()=>tockSay('Red tiles: that is where they strike next. Step off. Or shove THEM onto one.'))}
  $('order').style.display='flex'}
let battleKills=0;
function checkCombat(){if(!combat||state!=='play')return;
  for(const m of mons)if(m.awake&&!m.obj&&!m.dead&&!alive().some(h=>cheb(h.x,h.y,m.x,m.y)<=16)){m.awake=false;m.tele=null}
  if(mons.some(m=>m.awake&&!m.obj&&!m.dead&&!m.ally))return;endCombat()}
function endCombat(){combat=false;$('order').style.display='none';
  for(const h of party){if(h.down){h.down=false;h.hp=Math.max(1,Math.ceil(h.max*.15));const s=freeNear(leader().x,leader().y);if(s){h.x=h.rx=s[0];h.y=h.ry=s[1]}ftext(wx(h),wy(h)-20,'back up','#9aff9a',.8)}
    if(h.hid==='orc')h.relent=1;h.riposte=0;h.nt=clock}
  setActor(leader());if(battleKills){const n=battleKills,big=ostVictory(n),show=()=>{bigText('VICTORY','#9aff9a',n+' foe'+(n>1?'s':'')+' beaten');if(!big||!ostSting('sting_win'))SFX.win()};
    if(big)later(.9,show);else show()}
  if(cur.onBattleEnd)cur.onBattleEnd();questTick()}
function roundTick(){
  for(const h of alive())withP(h,()=>{
    P.hist.push({x:P.x,y:P.y,hp:P.hp});if(P.hist.length>4)P.hist.shift();
    if(P.rage>0&&--P.rage===0)log(P.name+'\'s rage fades.','#ffb090');
    if(P.bear>0&&--P.bear===0){P.temp=0;log(P.name+' returns to their own shape.','#9aff9a');burst(wx(P),wy(P),'#8a5a34',20,90)}
    if(P.blind>0)P.blind--;
    if(P.burn>0){P.burn--;if(H.race!=='Tiefling')hurtP(2,null,{raw:1,src:'Burning'})}
    if(P.poison>0){P.poison--;hurtP(1,null,{raw:1,src:'Poison'})}
    if(H.id==='firbolg'&&ter[P.y][P.x]==='grass')heal(1,true);
    if(!combat&&P.hp<P.max&&minuteOf()%6===0)heal(1,true)});
  if(!combat)for(const h of party)if(h.down){h.down=false;h.hp=1;const s=freeNear(leader().x,leader().y);if(s){h.x=h.rx=s[0];h.y=h.ry=s[1]}}
  for(const m of mons.slice()){if(m.dead)continue;
    if(m.burn>0){m.burn--;if(!(MD[m.k].imm||[]).includes('fire'))hurtMon(m,m.obj?1:2,false,0,{src:'burn'})}
    if(m.dead)continue;if(m.poison>0){m.poison--;if(!m.obj)hurtMon(m,1,false,0,{src:'poison'})}
    if(m.dead)continue;for(const k of ['root','slow','frozen','blind'])if(m[k]>0)m[k]--;
    if(m.k==='turret'){if(--m.life<=0){killMon(m,0);continue}turretShot(m)}
    if(!m.obj&&!m.ally&&!m.dead)for(const[dx,dy]of D4)if(inb(m.x+dx,m.y+dy)&&thorn[m.y+dy][m.x+dx]>0){hurtMon(m,2,false,0,{src:'thorns'});break}}
  const nf=[];for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(fireG[y][x]>0){fireG[y][x]--;const e=heroAt(x,y)||monAt(x,y);if(e)setBurn(e,2);if(fireG[y][x]===0&&ter[y][x]==='grass')ter[y][x]=0;
      for(const[dx,dy]of D4)if(ter[y+dy][x+dx]==='grass'&&!fireG[y+dy][x+dx]&&chance(.35))nf.push([x+dx,y+dy]);const b=monAt(x,y);if(b&&b.k==='barrel')hurtMon(b,1,false,.1)}
    if(smoke[y][x]>0)smoke[y][x]--;if(thorn[y][x]>0)thorn[y][x]--}
  for(const[x,y]of nf)ignite(x,y,3);
  traps=traps.filter(t=>--t.life>0);
  npcTurns();if(cur.onTick)cur.onTick()}
function setBurn(e,n){if(e.hero){if(e.hid==='tiefling')return;e.burn=Math.max(e.burn,n)}else if(!e.npc&&!(MD[e.k].imm||[]).includes('fire'))e.burn=Math.max(e.burn,n)}
function ignite(x,y,n){if(!inb(x,y)||map[y][x])return;fireG[y][x]=Math.max(fireG[y][x],n);const b=monAt(x,y);if(b&&b.k==='barrel')later(.15,()=>{if(!b.dead)hurtMon(b,1,false)})}
// townsfolk take their turns too: a step now and then, never far from home
function npcTurns(){for(const n of npcs){if(n.gone||n.def.still||n.def.stone&&n.def.stone())continue;const r=n.def.wander==null?2:n.def.wander;if(!r||!chance(.3))continue;
  const o=D4.filter(([dx,dy])=>{const x=n.x+dx,y=n.y+dy;return inb(x,y)&&!solid(x,y)&&!entAt(x,y)&&!hazard(x,y)&&!itemAt(x,y)&&cheb(x,y,n.hx,n.hy)<=r&&!exits.some(e=>e.x===x&&e.y===y)});
  if(o.length){const[dx,dy]=pick(o);n.x+=dx;n.y+=dy;turnTo(n,dx,dy);n.step^=1}}}

// ================= moving creatures around the grid =================
function enterTile(e){const x=e.x,y=e.y,t=ter[y][x],isP=e.hero,fly=!isP&&e.fly;if(fly||e.npc)return;
  if(t==='lava'){if(isP&&e.hid==='tiefling'){}else{const d=isP&&e.hazard?3:6;damageEnt(e,d,'Lava');setBurn(e,3);burst(TX(x),TY(y),'#ff7a20',14,90,-60);SFX.fire()}}
  if(t==='spikes'&&!(isP&&e.hazard)){damageEnt(e,4,'Spikes');burst(TX(x),TY(y),'#ccc',8,60);SFX.hit()}
  if(t==='pod'){ter[y][x]=0;sporeBurst(x,y)}
  if(fireG[y][x]>0)setBurn(e,3);
  if(!isP&&!e.obj)for(const tr of traps.slice())if(tr.x===x&&tr.y===y){
    if(tr.k==='cal'){hurtMon(e,3,false,0,{src:'caltrops'});e.slow=Math.max(e.slow,2);ftext(TX(x),TY(y)-12,'SLOWED','#aaa',.8)}
    if(tr.k==='snare'){traps=traps.filter(o=>o!==tr);e.root=Math.max(e.root,3);ftext(TX(x),TY(y)-12,'SNARED!','#c8a060',1);SFX.hook()}}}
function sporeBurst(x,y){SFX.whiff();ring(TX(x),TY(y),'#d86a9a',30,3);burst(TX(x),TY(y),'#d86a9a',30,90,-20,2.4,1.1);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const e=heroAt(x+dx,y+dy)||monAt(x+dx,y+dy);if(!e)continue;if(e.hero){if(!e.hazard){e.poison=Math.max(e.poison,3);ftext(wx(e),wy(e)-20,'POISONED','#c070ff',.9)}}else if(!e.obj){e.poison=Math.max(e.poison,3)}}}
function damageEnt(e,d,src){if(e.npc)return;if(e.hero)withP(e,()=>hurtP(d,null,{raw:1,src}));else hurtMon(e,d,false,0,{src})}
const pushable=e=>e.npc?false:e.hero?e.hid!=='dwarf':!MD[e.k].boss;
// shove e up to n tiles. Walls and trees SLAM it (damage + stun), creatures CRASH (both hurt), water DUNKS it, ice keeps it sliding.
function push(e,dx,dy,n,byP=true){if(!e||e.dead||e.down||!pushable(e)||(!dx&&!dy))return;if(byP)n+=P.force;
  for(let i=0;i<n&&i<12;i++){const nx=e.x+dx,ny=e.y+dy;
    if(isWater(nx,ny)&&!(e.fly)){later(.06,()=>{ftext(TX(nx),TY(ny)-14,'SPLASH!','#7ac8ff',1.1);SFX.whiff();burst(TX(nx),TY(ny),'#9ad8ff',22,110,160,2,.7);ring(TX(nx),TY(ny),'#9ad8ff',22,2)});
      damageEnt(e,3+P.slam,'deep water');e.burn=0;if(!e.hero&&!e.dead&&!e.obj){e.stun=Math.max(e.stun,1);e.slow=Math.max(e.slow,2)}if(e.k==='barrel'&&!e.dead){e.dead=true;mons=mons.filter(q=>q!==e);ftext(TX(nx),TY(ny)-24,'FIZZLE','#aaa',.8)}return}
    if(solid(nx,ny)){const d=3+P.slam+(inb(nx,ny)&&thorn[ny][nx]>0?2:0);stats.slams++;
      later(.06,()=>{ftext(TX(e.x),TY(e.y)-18,'SLAM!','#ffb040',1.1);SFX.slam();shake(5);burst(TX(e.x)+dx*10,TY(e.y)+dy*8,'#cbb',10,80)});damageEnt(e,d,inb(nx,ny)&&map[ny][nx]===2?'a tree':'a wall');if(!e.hero&&!e.dead&&!e.obj)e.stun=Math.max(e.stun,1);return}
    const o=entAt(nx,ny);
    if(o){if(o.npc){later(.06,()=>ftext(TX(nx),TY(ny)-18,'"Hey!"','#e8e0c8',.9));return}const d=2+P.slam;later(.06,()=>{ftext(TX(nx),TY(ny)-18,'CRASH!','#ffb040',1.1);SFX.crash();shake(5)});damageEnt(e,d,'a crash');damageEnt(o,d,'a crash');return}
    e.x=nx;e.y=ny;slid(e);if(!e.hero)e.moved=-1;enterTile(e);if(e.dead||e.down||state!=='play')return;
    if(ter[e.y][e.x]==='ice'&&!(e.fly)&&!(e.hero&&e.hazard)&&i===n-1)n++}}
function pull(e,tx,ty){if(!pushable(e))return false;for(let g=0;g<10;g++){const dx=Math.sign(tx-e.x),dy=Math.sign(ty-e.y);if(cheb(e.x,e.y,tx,ty)<=1)break;const nx=e.x+(Math.abs(tx-e.x)>=Math.abs(ty-e.y)?dx:0),ny=e.y+(Math.abs(tx-e.x)>=Math.abs(ty-e.y)?0:dy);if(solid(nx,ny)||entAt(nx,ny))break;e.x=nx;e.y=ny;slid(e);e.moved=-1;enterTile(e);if(e.dead)break}return true}
function slide(dx,dy){for(let g=0;g<14;g++){if(ter[P.y][P.x]!=='ice'||P.hazard)return;const nx=P.x+dx,ny=P.y+dy;if(solid(nx,ny)||entAt(nx,ny))return;P.x=nx;P.y=ny;slid(P);enterTile(P);if(state!=='play'||P.down)return}}

// ================= damage =================
const terDef=(x,y)=>BTL.st?0:ter[y][x]==='grass'||ter[y][x]==='rubble'?1:0;
const atkNow=()=>P.atk+P.buffAtk+P.fury*P.combo+(P.rage>0?3:0)+(P.bear>0?3:0)+(H.id==='orc'?Math.floor((1-P.hp/P.max)*5):0);
function alone(m){return !mons.some(o=>o!==m&&!o.dead&&!o.obj&&cheb(o.x,o.y,m.x,m.y)<=1)}
function assassin(m){return H.id==='rogue'&&!m.obj&&(!m.awake||m.stun>0||m.root>0||m.blind>0||smoke[m.y][m.x]>0||m.frozen>0||alone(m))}
function tagMult(m,tag){const d=MD[m.k];if((d.imm||[]).includes(tag))return 0;return((d.weak||[]).includes(tag)?1.5:1)*((d.res||[]).includes(tag)?.5:1)}
function calcDmg(m,base,tag){if(m.obj)return m.hp;const tm=tagMult(m,tag);if(!tm)return 0;let d=Math.max(1,base-m.def-terDef(m.x,m.y));return Math.max(1,Math.round(d*tm*(m.hex?1.5:1)*(assassin(m)?2:1)))}
// difficulty knobs (playtest 2: "enemies don't hit hard enough, I hit too hard")
const DIFF={mon:1.15,hero:.85,hp:1.15,armor:.07,armorCap:.55,rally:.6,rallyTime:320,rallyBack:.6};
// rally (playtest 2, the Soulsborne idea): a hit leaves part of its damage on the bar; strike back before it fades to win it back
const rallyNow=h=>h&&h.rally>0&&clock<=(h.rallyT||0)?h.rally:0;
function rallyHit(d){const r=rallyNow(P);if(!r||d<=0||P.down)return;const g=Math.min(r,Math.max(1,Math.ceil(d*DIFF.rallyBack)),P.max-P.hp);if(g<=0)return;P.rally-=g;P.hp+=g;
  later(.12,()=>{ftext(wx(P),wy(P)-22,'+'+g+' RALLY','#ffd8b8',.95);burst(wx(P),wy(P)-6,'#ffd0a0',8,60,-40,1.4,.6)})}
function strike(m,mult,tag,o={}){if(!m||m.dead)return 0;const crit=P.riposte||chance(P.crit),base=atkNow()*mult*DIFF.hero+(o.add||0);let d=calcDmg(m,base,tag);if(d>0&&!m.obj)d=Math.max(1,d+rr(-1,1));if(crit&&d>0)d=Math.round(d*P.critMult);
  if(P.riposte&&!o.splash)P.riposte=0;
  if(m.k==='baron'&&baronUndo(m,d))return 0;
  if(d>0)hurtMon(m,d,crit,o.delay||0,o);else later(o.delay||0,()=>ftext(wx(m),wy(m)-16,'IMMUNE','#aaa',.8));
  if(d>0&&!m.obj)rallyHit(d);if(!o.splash&&d>0){if(P.vamp)heal(P.vamp,true);if(P.zap&&chance(P.zap))zapChain(m);if(P.flameHand>0&&!m.dead){P.flameHand--;setBurn(m,3)}}
  if(!o.quiet&&tagMult(m,tag)>1&&!m.obj&&!BTL.st)later((o.delay||0)+.05,()=>ftext(wx(m),wy(m)-28,'WEAK!','#ffd23a',.7));
  return d}
function zapChain(from){let cur0=from;const hitL=new Set([from]);for(let i=0;i<2;i++){let best=null,bd=99;for(const o of mons)if(!o.dead&&!o.obj&&!o.ally&&!hitL.has(o)){const d=manh(o.x,o.y,cur0.x,cur0.y);if(d<bd&&d<=5){bd=d;best=o}}
  if(!best)break;hitL.add(best);const a={x:cur0.x,y:cur0.y},b=best,dl=.08*(i+1);later(dl,()=>{bolts.push({x1:wx(a),y1:wy(a),x2:wx(b),y2:wy(b),t:0});SFX.zap();flash('#aef',.12)});hurtMon(best,Math.max(2,P.atk-best.def+1),false,dl);cur0=best}}
function hurtMon(m,d,crit,delay=0,o={}){if(m.dead)return;if(m.ally&&o.src==='mon'&&m.k!=='turret')return;m.hp-=d;if(!m.obj&&!m.awake){m.awake=true;m.nt=clock+20;if(!combat&&!m.ally)startCombat()}const dl=delay+chain*.11;
  later(dl,()=>{m.flash=.12;jHit(m,o.src==='mon'||o.src==='boom'?null:P,crit,d);ftext(wx(m),wy(m)-16,crit?d+'!':''+d,crit?'#ffd23a':o.src==='mon'?'#ff9a6a':'#fff',crit?1.7:1.05);burst(wx(m),wy(m),m.col,crit?18:8,crit?140:90);
    if(crit){SFX.crit();shake(5);hitstop(.11);flash('#fff',.16)}else{SFX.hit();shake(2);hitstop(.05)}});
  if(crit)stats.crits++;if(m.hp<=0)killMon(m,dl,o)}
function explode(x,y,dmg,dl=0){chain++;const d0=dl+chain*.11;
  later(d0,()=>{SFX.boom();shake(7);hitstop(.05);vfx.boom(x,y);burst(TX(x),TY(y),'#ffb040',10,190,120,2.6,.6)});
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const tx=x+dx,ty=y+dy;if(!inb(tx,ty)||map[ty][tx])continue;if(ter[ty][tx]==='grass')ignite(tx,ty,3);
    const h=heroAt(tx,ty);if(h)withP(h,()=>hurtP(dmg,null,{raw:1,src:'an explosion'}));
    const m=monAt(tx,ty);if(m){if(m.k==='barrel')hurtMon(m,1,false,.12);else{const tm=tagMult(m,'fire');hurtMon(m,Math.max(tm?1:0,Math.round(Math.max(1,dmg-m.def)*tm)),false,.05,{src:'boom'});if(!m.dead&&(dx||dy))push(m,dx,dy,1,false)}}}
  chain--}
function killMon(m,dl,o={}){m.dead=true;mons=mons.filter(q=>q!==m);if(dl>0)dying.push({m,t:dl});
  if(m.mid&&!m.temp)ms(cur.id).dead[m.mid]=m.unique?2:1;
  if(m.obj){if(m.k==='barrel')explode(m.x,m.y,6+floor*2,dl);else later(dl,()=>{burst(wx(m),wy(m),K.t2,20,110);SFX.crash()});return}
  if(m.ally)return;
  jKill(m,dl);
  if(o.src==='mon')stats.ff++;
  stats.kills++;battleKills++;windKill();P.combo++;P.comboT=4;stats.maxCombo=Math.max(stats.maxCombo,P.combo);const c=P.combo;
  const xp=Math.round(m.xp*(BTL.st?1:Math.min(2,1+.15*(c-1)))*xpLvMult(m));
  later(dl,()=>{burst(wx(m),wy(m),m.col,26,140,240,2.2,.7);burst(wx(m),wy(m),'#fff',6,60);SFX.kill(c);shake(m.boss?12:m.elite?6:3);hitstop(m.boss?.7:m.elite?.14:.06);
    if(o.src==='mon')ftext(wx(m),wy(m)-36,'FRIENDLY FIRE!','#ff9a6a',.8,1);
    if(xp)ftext(wx(m),wy(m)-26,'+'+xp+' XP','#8ac8ff',.75,.9);if(c>=2)SFX.combo(c)});
  if(WND&&!WND.over){jobXP(xp);windXP(xp)}else shareXP(xp);
  if(H.id==='tiefling')heal(2,true);
  if(H.id==='dwarf'&&++P.kc>=6){P.kc=0;for(const a of P.abs)a.cd=0;later(dl+.1,()=>{ftext(wx(P),wy(P)-34,'OVERCLOCK!','#6ac8e8',1.1);SFX.tick();ring(wx(P),wy(P),'#6ac8e8',30,3)})}
  if(m.hex){let best=null,bd=99;for(const q of mons)if(!q.dead&&!q.obj&&!q.hex&&!q.ally){const d=cheb(q.x,q.y,m.x,m.y);if(d<=4&&d<bd){bd=d;best=q}}if(!BTL.st)heal(4,true);
    if(best){best.hex=1;const a={x:m.x,y:m.y};later(dl+.1,()=>{bolts.push({x1:wx(a),y1:wy(a),x2:wx(best),y2:wy(best),t:0,c:'#c070ff'});ftext(wx(best),wy(best)-24,'HEX JUMPS','#c070ff',.8)})}}
  if(BTL.st){if(m.xp>1)dropGold(m.x,m.y,Math.max(1,Math.round(m.xp*.4)),dl)}else if(P.midas||chance(.35))dropGold(m.x,m.y,rr(2,5)*floor*(m.elite?4:1)*(m.k==='mimic'?6:1),dl);
  if(chance(.12))later(dl,()=>{if(!itemAt(m.x,m.y))items.push({k:'heart',x:m.x,y:m.y})});
  if(MD[m.k].drop&&chance(MD[m.k].drop[1]))later(dl,()=>{if(!itemAt(m.x,m.y))items.push({k:'mat',m:MD[m.k].drop[0],x:m.x,y:m.y})});
  if(m.elite){stats.elites++;later(dl,()=>{if(!itemAt(m.x,m.y))items.push({k:'chest',x:m.x,y:m.y,small:1});bigText('CHAMPION BEATEN','#ffd23a','It dropped a chest');SFX.chest()});flags['champ_'+cur.id]=(flags['champ_'+cur.id]||0)+1}
  if(m.split){let made=0;for(const[dx,dy]of D4.slice().sort(()=>rnd()-.5)){const x=m.x+dx,y=m.y+dy;if(made<2&&!solid(x,y)&&!entAt(x,y)&&!itemAt(x,y)&&mons.filter(q=>q.k==='mslime').length<12){const s=spawn('mslime',x,y,false);s.awake=true;s.nt=clock+50;s.temp=1;s.rx=m.x;s.ry=m.y;made++}}}
  if(P.lust)heal(P.lust,true);
  if(P.bomb){const dmg=Math.max(2,Math.ceil(m.max/3))*P.bomb,x=m.x,y=m.y;chain++;
    later(dl+.1,()=>{SFX.boom();shake(6);vfx.boom(x,y);burst(TX(x),TY(y),'#ffb040',10,190,120,2.6,.6)});
    for(const q of mons.slice())if(!q.dead&&!q.ally&&cheb(q.x,q.y,x,y)<=1)hurtMon(q,q.k==='barrel'?1:dmg,false,.1);chain--}
  kills[m.k]=(kills[m.k]||0)+1;
  if(m.boss||m.k==='snag')later(dl+.3,()=>bossDown(m));
  questTick()}
let kills={};
function hurtP(d,m,o={}){if(state!=='play'||P.down)return;
  if(!o.raw){if(chance(P.dodge+P.buffDodge+(smoke[P.y][P.x]>0?.5:0))){ftext(wx(P),wy(P)-20,'DODGE','#8affff',.9);SFX.dodge();return}
    const ar=P.def+P.buffDef+terDef(P.x,P.y)+(H.id==='dwarf'?2:0);d=Math.max(1,Math.round(d*DIFF.mon*(1-Math.min(DIFF.armorCap,ar*DIFF.armor)))+(P.rage>0?1:0)+rr(-1,1))}
  if(P.temp>0){const a=Math.min(P.temp,d);P.temp-=a;d-=a;ftext(wx(P),wy(P)-24,'-'+a,'#c8a070',.9);if(d<=0)return}
  P.hp-=d;P.rally=Math.min(Math.max(0,P.max-P.hp),(clock<=(P.rallyT||0)?P.rally||0:0)+Math.ceil(d*DIFF.rally));P.rallyT=clock+DIFF.rallyTime;P.flash=.15;jHurt(P,m,d,o.heavy);ftext(wx(P),wy(P)-14,'-'+d,'#ff4a3a',o.heavy?1.6:1.15);SFX.hurt();shake(o.heavy?8:3);flash('#f00',o.heavy?.3:.16);hitstop(o.heavy?.1:.05);burst(wx(P),wy(P),'#e0503a',o.heavy?18:9,100);
  if(m&&!m.dead)jobReact(P,m);
  if(m&&P.thorns&&!o.ranged&&!m.dead){const mm=m;later(.08,()=>burst(wx(mm),wy(mm),'#9aff6a',7,70));hurtMon(m,P.thorns,false,.08)}
  travel=null;
  if(P.hp<=0){if(P.relent>0){P.relent=0;P.hp=1;bigText('RELENTLESS','#ff5a3a',P.name+' refuses to fall');SFX.rage();flash('#a00',.5)}
    else if(P.phoenix){P.phoenix--;P.hp=P.max;bigText('REBORN','#ffb040','The phoenix feather burns away');SFX.level();flash('#ffb040',.6)}
    else{P.hp=0;P.down=true;P.tele=null;killer=m?m.n:(o.src||'the world');SFX.die();hitstop(.25);flash('#a00',.45);burst(wx(P),wy(P),'#e0503a',30,130);ftext(wx(P),wy(P)-26,'DOWN!','#ff5a3a',1.3,1.2);
      if(!alive().length){state='dead';later(1.8,gameOver)}else log(P.name+' is down! Beat the battle and they will get back up.','#ff8a7a')}}}
function heal(h,quiet){const a=Math.min(P.max-P.hp,h);if(a<=0)return;P.hp+=a;if(!quiet)ftext(wx(P),wy(P)-14,'+'+a,'#7aff8a',1.1);else if(fr()<.6)ftext(wx(P)+6,wy(P)-10,'+'+a,'#7aff8a',.7,.5)}
function dropGold(x,y,v,dl=0){v=Math.max(1,Math.round(v*P.goldMult));inv.gold+=v;stats.gold+=v;later(dl,()=>{ftext(TX(x),TY(y)-10,'+'+v,'#ffd23a',.9);coinBurst(TX(x),TY(y),v)})}
function coinBurst(x,y,v){const n=Math.min(14,3+Math.ceil(v/4));for(let i=0;i<n;i++){const a=fr()*6.283,s=50+fr()*80;flyers.push({x,y,vx:Math.cos(a)*s,vy:-70-fr()*90,t:0,v:v/n,c:i})}}
// experience by level: a foe below you is worth a quarter less per level (never under a tenth); one above, a little more
// the level enemies are measured against: the Winding level while inside one, else the leader's world level
const myLv=()=>WND&&!WND.over?WND.wl:((leader()||P).lv||1);
function xpLvMult(m){if(!m.lv)return 1;const d=myLv()-m.lv;if(BTL.st)return d>0?Math.max(.4,1-.1*d):1;return d>0?Math.max(.1,1-.25*d):Math.min(1.5,1-.1*d)}
function shareXP(x){if(!x)return;jobXP(x);for(const h of alive())withP(h,()=>gainXP(Math.round(x*P.xpMult)))}
function gainXP(x){P.xp+=x;while(P.xp>=P.next){P.xp-=P.next;P.lv++;P.next=Math.round(P.next*1.38+4);P.max+=3;P.hp=Math.min(P.max,P.hp+3);if(P.lv%2===0)P.atk++;const lv=P.lv,h=P;
  later(.25,()=>{bigText('LEVEL UP!','#ffd23a',h.name+' is now level '+lv);SFX.level();flash('#ffd23a',.2);for(let i=0;i<3;i++)later(i*.12,()=>ring(wx(h),wy(h),'#ffd23a',30+i*14,2));burst(wx(h),wy(h),'#ffd23a',44,200,80,2.2,.9)});
  queuePerk(P.name+' · LEVEL '+lv,'Choose a talent',0,P)}}
