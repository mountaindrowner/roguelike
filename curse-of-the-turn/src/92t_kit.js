// ================= the new battles: what each power and each trait is for, now that there are two lines =================
// Written after going through all 28 powers and 20 traits one by one (tools/check/bt_kit.js says what each does, from either line).
//  1 No two powers do the same thing. Whole front: Whirlwind (and they come round later), Bloody Cleave (and it feeds him). One line, either one: Volley. A burst: Bomb. One behind another: Ground Slam, Piercing Arrow.
//  2 A power that moves, moves him. A charge ends in front. A vault ends at the back. A bear stands in front.
//  3 Whatever says where a power lands is a picture, not words: two rows of three, theirs as they stand (btDots).
//  4 No number stays small for ever: what does not come from his attack grows with his level (btGrow).
const btGrow=(n,per)=>Math.round(n+Math.max(0,((leader()||P).lv||1)-1)*per);
// the one who takes what is meant for the others: a guarding Warrior, or a bear, and only from in front
const btCover=()=>alive().find(h=>h.bt&&(h.bt.guard&&h.job==='fighter'||h.bear>0)&&(h.bt.r===0||!btHFront().length));
// ---------- smoke goes where he goes ----------
function btVeils(){if(!BTL.st)return;for(const r of smoke)r.fill(0);for(const h of alive())if(h.bt&&(BTL.st.smoke>0||h.bt.veil>0))smoke[Math.round(h.bt.hy)][Math.round(h.bt.hx)]=9;
 // what hurts him asks the square he is counted on
 for(const h of alive())if(h.bt&&Math.hypot(h.bt.x-h.bt.hx,h.bt.y-h.bt.hy)<.2){h.x=Math.round(h.bt.hx);h.y=Math.round(h.bt.hy)}}
{const f=hurtP;hurtP=function(d,m,o){if(!BTL.st||!P.bt)return f.apply(this,arguments);const w=BTL.rng,x=P.x,y=P.y;BTL.rng=!!(o&&o.ranged);P.x=Math.round(P.bt.hx);P.y=Math.round(P.bt.hy);try{return f.apply(this,arguments)}finally{BTL.rng=w;P.x=x;P.y=y}}}
// ---------- the hedge ----------
function btHedge(){const n=BTL.st.hedge;[15,14,16,13,17].forEach((y,i)=>{thorn[y][14]=i<(n?n+1:0)?99:0})}
// ---------- what he does when something hurts him: once a turn ----------
// Counter answers a blade (a King's as well). Return Fire answers whatever came from far off. Smoke Reflex hides him until his next turn is done.
{const f=jobReact;jobReact=function(h,m){if(!BTL.st)return f(h,m);if(!h||h.cid||!h.ps||!h.ps.reaction||!h.bt||!m||m.dead||m.obj||h.down)return;if(h.rxT!=null&&clock-h.rxT<100&&clock>=h.rxT)return;const r=h.ps.reaction,say=(t,c,e)=>ftext(wx(e||h),wy(e||h)-30,t,c,.9);
 if(r==='counter'){if(BTL.rng)return;h.rxT=clock;say('COUNTER','#ffd23a');later(.1,()=>swing(h,1,0,.2,5));withP(h,()=>strike(m,.8,'slash',{delay:.15}))}
 else if(r==='returnfire'){if(!BTL.rng)return;h.rxT=clock;say('RETURN FIRE','#ffd23a');const A=vfE(h),B=vfE(m);later(.08,()=>{SFX.shoot();vfShaft([A[0]+7,A[1],19],[B[0],B[1],15],{c:[232,216,176],big:1,dur:.13})});withP(h,()=>strike(m,.8,'pierce',{delay:.2}))}
 else if(r==='smokereflex'){if(h.bt.veil>0)return;h.rxT=clock;h.bt.veil=2;say('SMOKE','#c8c8d0');later(.1,()=>{SFX.whiff&&SFX.whiff();vfx.smoke(h.x,h.y)});btVeils()}
 else if(r==='hexback'){if(m.hex)return;h.rxT=clock;m.hex=1;say('HEXED','#c070ff',m);ring(wx(m),wy(m),'#c070ff',22,2)}}}
// ---------- what is always with him ----------
// an Archer standing at the back has the time to aim; what feeds him feeds him more as he grows
{const f=strike;strike=function(){if(!BTL.st||!P.bt)return f.apply(this,arguments);const h=P,c=h.crit,v=h.vamp;if(h.job==='ranger'&&!h.cid&&h.bt.r===1)h.crit=c+.1;if(v)h.vamp=Math.max(v,Math.round(h.max*.03));try{return f.apply(this,arguments)}finally{h.crit=c;if(v)h.vamp=v}}}
// rage and claws were a flat three; they stay worth a third of what he has
{const f=calcDmg;calcDmg=function(m,b,tag){if(BTL.st&&P.bt&&(P.rage>0||P.bear>0)){const n=(P.rage>0?1:0)+(P.bear>0?1:0),w=Math.max(3,P.atk*.35);b*=(P.atk+n*w)/(P.atk+n*3)}return f(m,b,tag)}}
// what they are born with. Riposte: a great blow that did not find the Warrior leaves him an opening, and his next one is critical
function btRiposte(h){if(h.job!=='fighter'||h.cid||h.riposte)return;h.riposte=1;later(.35,()=>{if(!BTL.st||h.down)return;ftext(wx(h),wy(h)-44,'RIPOSTE','#ffd23a',1.05,1.1);SFX.sel()})}
// Overgrowth: while something is caught in what he grew, it feeds him
function btRooted(h){if(h.hid!=='firbolg'||h.hp>=h.max)return;if(BTL.st.hedge>0||btFoes().some(m=>m.root>0))withP(h,()=>heal(Math.max(2,Math.round(h.max*.05))))}
// Far Sight: he saw them coming
{const f=btStage;btStage=function(){const S=f.apply(this,arguments);S.face=Math.min(12,S.face+(party.some(h=>h.ps&&h.ps.movement==='farsight')?1:0)+(party.some(h=>h.gear&&h.gear.charm==='lantern')?1:0));return S}}
// Steady Hands was Quick Hands again, only slower. It is about aim now: it gives back the time it used to save, once
const btSteady=h=>{if(!h||h.cid||h._st)return;h._st=1;if(h.ps&&h.ps.support==='steady')h.abTime=+(h.abTime+.15).toFixed(3)};
if(BTL.on){PASV.steady.mod={};const f=loadGame;loadGame=function(){const r=f.apply(this,arguments);if(r)for(const h of[...party,...(inv.bench||[])])btSteady(h);return r};const g=jobInit;jobInit=function(h){if(h&&!h.cid&&!h.ps)h._st=1;return g(h)}}
// ---------- what it says about them, wherever he reads it ----------
// where the fights are still the old ones, the old words are the right ones
const BTPD={bulwark:'+1 defence and +6 health',counter:'Struck by a blade, he strikes back, for most of a blow',surefoot:'Nothing throws him out of the front, and blows that set him back do it half as much',breaker:'Crashes and slams hurt far more',
 warmaster:'His plain blow also catches everyone beside it, for half. What he shoves comes round later still',keeneye:'+10% chance of a critical blow',returnfire:'Hurt from far off, he shoots back, for most of a blow',lightfoot:'Once a turn, stepping up or back takes no time',
 steady:'What he looses lands as hard on those behind as on those in front',deadeye:'Critical blows hurt far more, and 1 blow in 5 lands twice',slippery:'+10% chance to dodge',smokereflex:'When he is hurt, smoke hides him until his next turn is done: half of it misses',
 shadowfoot:'When he changes line, half of what comes at him misses until his next turn. +5% dodge',quickhands:'Powers take 20% less time',cutthroat:'Every hit feeds him a little, and +10% chance of a critical blow',attuned:'Powers are ready again 20% sooner',
 hexback:'Whatever hurts him is hexed: it takes half as much again from everything',farsight:'His first turn comes sooner, and the clock starts an hour on',surge:'1 hit in 5 jumps on, as lightning, to two more',resonance:'3 times in 10 a power needs no rest'};
const BTMAIN={ranger:'+10% critical chance at the back'};
if(BTL.on){const two=(o,k,f)=>{const was=o[k];Object.defineProperty(o,k,{get:()=>btNew()?f(was):was,enumerable:true,configurable:true})};
 for(const k in BTV)if(AB[k]){two(AB[k],'d',()=>BTV[k].d);if(BTV[k].cd)two(AB[k],'cd',()=>BTV[k].cd);if(BTV[k].t!=null)two(AB[k],'t',()=>BTV[k].t)}
 for(const k in BTPD)two(PASV[k],'d',()=>BTPD[k]);for(const k in BTMAIN)two(JOBS[k].main,0,()=>BTMAIN[k]);
 two(JOBS.fighter,'d',()=>'Stands in front. Shoves, slams and holds.');two(JOBS.ranger,'d',()=>'Stands behind. Reaches anyone.');two(JOBS.rogue,'d',()=>'Quick, hard to hit, and behind them before they know.');two(JOBS.tiefling,'d',()=>'Bolts, curses and stolen places.');
 two(PTYPE.reaction,1,()=>'When he is hurt, once a turn');two(PTYPE.movement,1,()=>'How he holds his place, or changes it')}
// what each of them is, in a fight like this one: [good, bad, the thing they are born with]
const BTBORN={fighter:['Quick to learn: +20% experience','Potions heal 20% less','When a great blow fails to find him, his next one is critical.'],ranger:['Reaches anyone from the back','Thin-skinned','At the back he has time to aim: +10% chance of a critical blow.'],
 rogue:['+12% dodge, and quick blades','Low health','Double to whatever is fresh, blind, held, stunned or reeling.'],dwarf:['+2 defence, and nothing throws him out of his place','Slow to come round','Every sixth one he fells, all his powers are ready again.'],tiefling:['Fire does nothing to her','Potions heal 30% less','Every one that falls heals 2.'],
 orc:['Once a fight, a killing blow leaves him standing','No armour','The more he is hurt, the harder he hits.'],firbolg:['+8 health','Slow to come round','While something is caught in what he grew, it feeds him.'],gnome:['Powers are ready again 25% sooner','The lowest health of all','Every fourth thing he does takes no time at all.']};
if(BTL.on)for(const h of HEROES){const b=BTBORN[h.id];if(!b)continue;['pro','con'].forEach((k,i)=>{const w=h[k];Object.defineProperty(h,k,{get:()=>btNew()?b[i]:w,enumerable:true,configurable:true})});if(b[2]){const w=h.pas[1];Object.defineProperty(h.pas,1,{get:()=>btNew()?b[2]:w,enumerable:true,configurable:true})}}
// gear and things thrown, where the old words were about tiles
if(BTL.on){const w=(o,k,t)=>{const was=o[k].d;Object.defineProperty(o[k],'d',{get:()=>btNew()?t:was,enumerable:true,configurable:true})};
 w(GEAR,'lantern','The clock starts each fight an hour on. A wisp lives inside and chats at night.');w(GEAR,'mail','+2 defense. Heavy: he comes round a little later.');
 for(const k of ['flask','blink','thunder'])w(STRAT,k,BTITEM[k].d);
 const cd=s=>s.replace(/cooldowns tick (\d+)% faster/i,(m,n)=>(m[0]==='C'?'P':'p')+'owers are ready again '+n+'% sooner');for(const k in GEAR)if(/cooldowns tick/i.test(GEAR[k].d))w(GEAR,k,cd(GEAR[k].d));
 for(const k in JOBS)for(const a of [JOBS[k].main,JOBS[k].mast])if(/cooldowns tick/i.test(a[0])){const was=a[0],t=cd(was);Object.defineProperty(a,0,{get:()=>btNew()?t:was,enumerable:true,configurable:true})}}
// ---------- where it lands, as a picture ----------
// Two rows of three, as they stand: the near one is their front. Gold lands. A ring could be chosen instead. A dark dot is out of reach.
const BTDOT={one:[[0,1,0],[0,0,0]],front:[[1,1,1],[0,0,0]],col:[[0,1,0],[0,1,0]],plus:[[1,1,1],[0,1,0]],all:[[1,1,1],[1,1,1]],chain:[[1,1,0],[0,0,1]]};
function btDots(V,h){const D=V&&BTDOT[V.to];if(!D)return'';const near=V.to==='col'&&V.near?0:h?btNear(h,V):V.near,far=!near&&(V.to==='one'||V.to==='front');let o='';
 for(const r of[0,1])for(const c of[0,1,2]){const x=4+r*8,y=4+c*7,on=D[r][c],alt=far&&D[0][c]&&r===1;o+=on?'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#ffd877" stroke="#3a1c08" stroke-width=".8"/>':alt?'<circle cx="'+x+'" cy="'+y+'" r="2.4" fill="none" stroke="#ffd877" stroke-width="1.3"/>':'<circle cx="'+x+'" cy="'+y+'" r="1.7" fill="#6a5a78"/>'}
 return'<svg class="bd" viewBox="0 0 16 22" aria-hidden="true">'+o+'</svg>'}
{const st=document.createElement('style');st.textContent='.bd{width:16px;height:22px;flex:none;display:inline-block;vertical-align:middle}#btM .c{gap:7px;padding-right:5px}#btM .c .bd{margin-left:auto}#btM .c .cn{min-width:0}#btM .c.no .bd{opacity:.35}.abd .i{width:40px;flex:none}@media(max-width:600px){#panel h3{width:auto}#panel h3 small{display:block}#panel h3::after{width:100%}}';document.head.appendChild(st)}
