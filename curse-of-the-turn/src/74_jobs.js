// ================= jobs: the hero's permanent build (SYSTEMS.md section 3) =================
// Shape borrowed from the job games people love (FF5, FF Tactics, Bravely Default, Crystal Project):
//  - a MAIN job and one SUB job; the ability bar is filled from those two jobs only
//  - three typed passive slots: support, reaction, movement. Passives from any job learned can go in them
//  - every job level gives something; anything learned is kept; mastering a job leaves a permanent bonus
//  - Job Points are never wasted: the sub job always earns a share, and all of it once the main job is mastered
// Only the player's own hero has jobs. Companions keep fixed kits. Changes are made at the inn.
const JOB_COST=40,JOB_MAX=7,JOB_NEED=[30,70,130,220,320,440],JOB_SUBSHARE=.5;
const PTYPE={support:['Support','Always on'],reaction:['Reaction','Fires when an enemy hits you, once a turn'],movement:['Movement','How you get around']};
const PASV={
 bulwark:{n:'Bulwark',i:'🛡',t:'support',d:'+1 defense and +6 max HP',mod:{def:1,max:6}},
 counter:{n:'Counter',i:'⚔',t:'reaction',d:'When an enemy next to you hits you, hit it back for 60%'},
 surefoot:{n:'Sure Footing',i:'🥿',t:'movement',d:'Immune to spikes, spore pods and ice. Lava hurts half as much',mod:{hazard:1}},
 breaker:{n:'Bone Breaker',i:'🦴',t:'support',d:'Slams into walls and crashes deal +4 damage',mod:{slam:4}},
 warmaster:{n:'Warmaster',i:'↗',t:'support',d:'Everything you push flies 1 tile further, and bump attacks splash 50% around you',mod:{force:1,cleave:.5}},
 keeneye:{n:'Keen Eye',i:'🎯',t:'support',d:'+10% crit chance',mod:{crit:.1}},
 returnfire:{n:'Return Fire',i:'🏹',t:'reaction',d:'When an enemy within 6 tiles hits you, shoot it for 60%'},
 lightfoot:{n:'Light Foot',i:'🥾',t:'movement',d:'Moving costs 15 less time',mod:{move:-15}},
 steady:{n:'Steady Hands',i:'✋',t:'support',d:'Abilities cost 15% less time',mod:{abTime:-.15}},
 deadeye:{n:'Deadeye',i:'💥',t:'support',d:'Crits deal +100% damage, and 20% chance to strike twice',mod:{critMult:1,double:.2}},
 slippery:{n:'Slippery',i:'💨',t:'support',d:'+10% chance to dodge',mod:{dodge:.1}},
 smokereflex:{n:'Smoke Reflex',i:'🌫',t:'reaction',d:'When an enemy hits you, smoke fills your tile for 2 turns: enemies outside lose sight of you and you dodge 50% more'},
 shadowfoot:{n:'Shadow Foot',i:'👤',t:'movement',d:'Moving costs 10 less time and +5% dodge',mod:{move:-10,dodge:.05}},
 quickhands:{n:'Quick Hands',i:'✋',t:'support',d:'Abilities cost 20% less time',mod:{abTime:-.2}},
 cutthroat:{n:'Cutthroat',i:'🩸',t:'support',d:'Heal 1 HP on every hit and +10% crit chance',mod:{vamp:1,crit:.1}},
 attuned:{n:'Attuned',i:'🧿',t:'support',d:'Cooldowns tick 20% faster',mod:{cdRate:.2}},
 hexback:{n:'Hex Back',i:'🔮',t:'reaction',d:'When an enemy hits you, it is hexed: it takes 50% more damage from everything'},
 farsight:{n:'Far Sight',i:'✨',t:'movement',d:'+1 sight and moving costs 10 less time',mod:{sight:1,move:-10}},
 surge:{n:'Surge',i:'⚡',t:'support',d:'20% chance on hit: lightning jumps to 3 enemies',mod:{zap:.2}},
 resonance:{n:'Resonance',i:'🔁',t:'support',d:'30% chance an ability skips its cooldown',mod:{echo:.3}}};
// main is the trait you have only while the job is your MAIN job.
// lad[i] is what reaching job level i+2 gives. mast is the permanent bonus for reaching the top, kept in every job.
const JOBS={
 fighter:{n:'Warrior',i:'🛡',d:'Front line. Shoves, slams and holds ground.',ab:['bash','whirl','charge'],lad:[{pas:'bulwark'},{pas:'counter'},{ab:'quake'},{pas:'surefoot'},{pas:'breaker'},{pas:'warmaster'}],mast:['+8 max HP',{max:8}],main:['+1 defense',{def:1}]},
 ranger:{n:'Archer',i:'🏹',d:'Fights from range and keeps moving.',ab:['shoot','pierce','vault'],lad:[{pas:'keeneye'},{pas:'returnfire'},{ab:'volley'},{pas:'lightfoot'},{pas:'steady'},{pas:'deadeye'}],mast:['+5% crit chance',{crit:.05}],main:['+1 sight',{sight:1}]},
 rogue:{n:'Thief',i:'🗡',d:'Quick, hard to hit, strikes from behind.',ab:['step','smoke','caltrops'],lad:[{pas:'slippery'},{pas:'smokereflex'},{ab:'knives'},{pas:'shadowfoot'},{pas:'quickhands'},{pas:'cutthroat'}],mast:['+5% chance to dodge',{dodge:.05}],main:['+6% chance to dodge',{dodge:.06}]},
 tiefling:{n:'Mage',i:'🔮',d:'Bolts, curses and swapped places.',ab:['blast','hex','swap'],lad:[{pas:'attuned'},{pas:'hexback'},{ab:'spark'},{pas:'farsight'},{pas:'surge'},{pas:'resonance'}],mast:['Cooldowns tick 10% faster',{cdRate:.1}],main:['Abilities cost 10% less time',{abTime:-.1}]}};
// build tags: what each ability is about. Boon offers lean toward the tags in your loadout.
const AB_TG={bash:['push','melee'],whirl:['area','push','melee'],charge:['push','melee','speed'],quake:['area','melee'],shoot:['crit'],pierce:['area','push'],vault:['speed'],volley:['area','crit'],
 step:['melee','crit'],smoke:['dodge'],caltrops:['area'],knives:['area','melee'],blast:['push'],hex:['sustain'],swap:['time'],spark:['area'],
 bomb:['area','push'],turret:['guard'],hook:['push'],leap:['area','melee'],rage:['melee'],cleave:['area','sustain'],thornwall:['guard'],entangle:['area'],bear:['guard','melee'],tbolt:['time'],stasis:['time','area'],rewind:['time']};


// ---- the four new job abilities (job level 4) ----
AB.quake={n:'Ground Slam',ic:'🦴',cd:5,t:100,tgt:'dir',tag:'blunt',mult:.9,d:'Crack the ground 3 tiles in a line: 90% blunt damage to everything on it, and each is stunned.',
 area:(x,y,d)=>lineTiles(d,3),run(x,y,d){const L=lineTiles(d,3),hs=L.map(([a,b])=>foe(a,b)).filter(Boolean);if(!hs.length)return say('Nothing in the line.');P.lx=d[0]*.5;P.ly=d[1]*.5;SFX.slam();shake(7);
  L.forEach(([a,b],i)=>later(i*.05,()=>burst(TX(a),TY(b)+4,'#b8a888',8,60,110)));hs.forEach((m,i)=>{strike(m,.9,'blunt',{delay:i*.05,splash:i>0});if(!m.dead&&!m.obj&&!m.boss)m.stun=Math.max(m.stun,1)});return true}};
AB.volley={n:'Volley',ic:'🎯',cd:5,t:100,tgt:'tile',rng:5,vis:1,tag:'pierce',mult:.7,d:'Rain arrows on a 3x3 area up to 5 tiles away: 70% pierce damage to every enemy in it.',
 area:(x,y)=>sq(x,y),run(x,y){const hs=sq(x,y).map(([a,b])=>foe(a,b)).filter(Boolean);if(!hs.length)return say('No one there to hit.');SFX.shoot();SFX.whoosh();
  for(const[a,b]of sq(x,y))arrows.push({x1:TX(a)-30,y1:TY(b)-90,x2:TX(a),y2:TY(b),t:0,col:'#e8d8b0'});hs.forEach((m,i)=>strike(m,.7,'pierce',{delay:.1+i*.03,splash:i>0}));return true}};
AB.knives={n:'Fan of Knives',ic:'🗡',cd:5,t:100,tgt:'self',tag:'pierce',mult:.7,d:'Throw knives at every enemy within 2 tiles for 70% pierce damage.',
 area:()=>{const o=[];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if((dx||dy)&&inb(P.x+dx,P.y+dy)&&!solid(P.x+dx,P.y+dy))o.push([P.x+dx,P.y+dy]);return o},
 run(){const hs=mons.filter(o=>!o.dead&&!o.ally&&cheb(o.x,o.y,P.x,P.y)<=2);if(!hs.length)return say('Nobody within two tiles.');SFX.whoosh();
  hs.forEach((m,i)=>{arrows.push({x1:wx(P),y1:wy(P)-4,x2:wx(m),y2:wy(m),t:0,col:'#c8c8d0'});strike(m,.7,'pierce',{delay:.06+i*.02,splash:i>0})});return true}};
AB.spark={n:'Chain Spark',ic:'⚡',cd:4,t:100,tgt:'tile',rng:5,los:1,need:'foe',tag:'arcane',mult:.9,d:'A spark hits an enemy up to 5 tiles away for 90% arcane damage, then jumps to the 2 nearest enemies within 3 tiles for 60%.',
 run(x,y){const m=foe(x,y);SFX.zap();bolts.push({x1:wx(P),y1:wy(P)-4,x2:TX(x),y2:TY(y),t:0,c:'#ffe060'});
  const nx=mons.filter(o=>o!==m&&!o.dead&&!o.ally&&!o.obj&&cheb(o.x,o.y,x,y)<=3).sort((a,b)=>cheb(a.x,a.y,x,y)-cheb(b.x,b.y,x,y)).slice(0,2);
  strike(m,.9,'arcane',{delay:.05});nx.forEach((o,i)=>{bolts.push({x1:TX(x),y1:TY(y)-4,x2:wx(o),y2:wy(o)-4,t:0,c:'#ffe060'});strike(o,.6,'arcane',{delay:.12+i*.05,splash:1})});return true}};

// ---- state on the hero: job (main), sub, jobs {id:{lv,jp,m}}, ps {support,reaction,movement} ----
const jobMod=(h,mod,s)=>{for(const k in mod||{}){if(k==='max'){h.max+=mod[k]*s;h.hp=Math.max(1,Math.min(h.max,h.hp+(s>0?mod[k]:0)))}else h[k]=+((h[k]||0)+mod[k]*s).toFixed(3)}};
const jobAbs=(h,id)=>{const k=h.jobs[id];return k?JOBS[id].ab.concat(JOBS[id].lad.slice(0,k.lv-1).filter(u=>u.ab).map(u=>u.ab)):[]};
const jobPas=h=>Object.keys(h.jobs).flatMap(id=>JOBS[id].lad.slice(0,h.jobs[id].lv-1).filter(u=>u.pas).map(u=>u.pas));
const jobPool=h=>jobAbs(h,h.job).concat(h.sub?jobAbs(h,h.sub):[]);
function jobInit(h){if(!h||h.cid)return;
  if(!h.jobs){const id=h.startJob||(JOBS[h.hid]?h.hid:'fighter');h.job=id;h.jobs={[id]:{lv:1,jp:0}}}
  if(!h.ps){if(h.pas&&PASV[h.pas])jobMod(h,PASV[h.pas].mod,-1);delete h.pas;delete h.kpas;delete h.known;h.ps={support:null,reaction:null,movement:null};h.sub=h.sub||null;
    for(const p of jobPas(h))if(!h.ps[PASV[p].t])jobSetPas(h,p)}
  jobFix(h)}
// keep the bar legal: every slotted ability must come from the main or the sub job
function jobFix(h){if(h.mainOn!==h.job){if(h.mainOn)jobMod(h,JOBS[h.mainOn].main[1],-1);jobMod(h,JOBS[h.job].main[1],1);h.mainOn=h.job;partySig=''}const pool=jobPool(h);for(let i=0;i<h.abs.length;i++)if(!pool.includes(h.abs[i].id)){const n=pool.find(id=>!h.abs.some(a=>a.id===id));if(n)h.abs[i]={id:n,cd:0}}}
const jobHero=()=>{const h=[...party,...inv.bench].find(q=>!q.cid);jobInit(h);return h};
const jobAtInn=()=>cur&&cur.id==='inn'&&!combat;
const jobSubOpen=h=>!!flags.cellar_done||Object.values(h.jobs).some(k=>k.lv>=2);
function jobSetPas(h,id){const t=PASV[id].t,old=h.ps[t];if(old)jobMod(h,PASV[old].mod,-1);h.ps[t]=id;jobMod(h,PASV[id].mod,1);partySig=''}
function jobClearPas(h,t){const old=h.ps[t];if(old)jobMod(h,PASV[old].mod,-1);h.ps[t]=null;partySig=''}
const jobUnlockTxt=u=>u.pas?PTYPE[PASV[u.pas].t][0].toLowerCase()+' '+PASV[u.pas].i+' '+PASV[u.pas].n+': '+PASV[u.pas].d:'ability '+AB[u.ab].ic+' '+AB[u.ab].n;
function jobGain(h,id,x){const k=h.jobs[id],J=JOBS[id];if(!k||k.lv>=JOB_MAX||x<=0)return;k.jp+=x;
  while(k.lv<JOB_MAX&&k.jp>=JOB_NEED[k.lv-1]){k.jp-=JOB_NEED[k.lv-1];const u=J.lad[k.lv-1];k.lv++;
    if(u.pas&&!h.ps[PASV[u.pas].t])jobSetPas(h,u.pas);
    let t=u.pas?PTYPE[PASV[u.pas].t][0]+' learned: '+PASV[u.pas].n:'Ability learned: '+AB[u.ab].n+'. Slot it at the inn.';
    if(k.lv>=JOB_MAX&&!k.m){k.m=1;k.jp=0;jobMod(h,J.mast[1],1);t+=' · MASTERED: '+J.mast[0]+' for good'}
    const lv=k.lv,tt=t;log(J.n+' reaches job level '+lv+'. '+tt,'#9cf');later(1.4,()=>{SFX.quest&&SFX.quest();bigText(J.n.toUpperCase()+' · JOB LEVEL '+lv,'#9cf',tt)})}}
// Job Points: the main job takes all of it; the sub job also earns a share; a mastered main passes everything down
function jobXP(x){const h=party.find(q=>!q.cid);if(!h||h.down||!x)return;jobInit(h);const mainDone=h.jobs[h.job].lv>=JOB_MAX;
  jobGain(h,h.job,x);if(h.sub)jobGain(h,h.sub,mainDone?x:Math.ceil(x*JOB_SUBSHARE))}
function jobLearn(id){const h=jobHero();if(h.jobs[id]||inv.gold<JOB_COST||!jobAtInn())return;inv.gold-=JOB_COST;h.jobs[id]={lv:1,jp:0};if(!h.sub&&jobSubOpen(h))h.sub=id;SFX.buy();log('You learn the ways of the '+JOBS[id].n+'.','#9cf')}
function jobSetMain(id){const h=jobHero();if(!jobAtInn()||!h.jobs[id]||h.job===id)return;if(h.sub===id)h.sub=h.job;h.job=id;jobFix(h);gearFit(h);if(P===h)setActor(h);partySig='';abSig='';SFX.sel();log('Main job: '+JOBS[id].n+'.','#9cf');
  // his outfit changes with the job: a little flash where he stands
  if(cur&&!h.bench){flash('#fff',.18);burst(wx(h),wy(h)-8,'#9cf',20,80,-30)}}
function jobSetSub(id){const h=jobHero();if(!jobAtInn()||!jobSubOpen(h)||h.job===id)return;h.sub=h.sub===id?null:id;jobFix(h);abSig='';SFX.sel()}
let jobSlot=0;
function jobPlace(id){const h=jobHero();if(!jobAtInn()||!jobPool(h).includes(id))return;const at=h.abs.findIndex(a=>a.id===id);if(at===jobSlot)return;if(at>=0)h.abs[at]={id:h.abs[jobSlot].id,cd:0};h.abs[jobSlot]={id,cd:0};abSig='';SFX.click()}
const jobTags=()=>{const c={};for(const a of jobHero().abs)for(const t of AB_TG[a.id]||[])c[t]=(c[t]||0)+1;return c};
const jobLean=b=>{const c=jobTags();return b.tags.some(t=>c[t])};
// ---- reactions: called when a monster's hit lands on a hero. Once per 100 time (one turn) ----
function jobReact(h,m){if(!h||h.cid||!h.ps||!h.ps.reaction||!m||m.dead||m.obj||h.down)return;if(h.rxT!=null&&clock-h.rxT<100&&clock>=h.rxT)return;
  const r=h.ps.reaction,dist=cheb(h.x,h.y,m.x,m.y);
  if(r==='counter'){if(dist>1)return;h.rxT=clock;ftext(wx(h),wy(h)-30,'COUNTER','#ffd23a',.8);withP(h,()=>strike(m,.6,'slash',{delay:.15}))}
  else if(r==='returnfire'){if(dist>6)return;h.rxT=clock;ftext(wx(h),wy(h)-30,'RETURN FIRE','#ffd23a',.8);arrows.push({x1:wx(h),y1:wy(h)-4,x2:wx(m),y2:wy(m),t:0,col:'#e8d8b0'});withP(h,()=>strike(m,.6,'pierce',{delay:.18}))}
  else if(r==='smokereflex'){if(smoke[h.y][h.x]>0)return;h.rxT=clock;smoke[h.y][h.x]=2;ftext(wx(h),wy(h)-30,'SMOKE','#aaa',.8);burst(wx(h),wy(h),'#aaa',18,60,-30,4,1.2)}
  else if(r==='hexback'){if(m.hex)return;h.rxT=clock;m.hex=1;ftext(wx(m),wy(m)-22,'HEXED','#c070ff',.9);ring(wx(m),wy(m),'#c070ff',22,2)}}

// ---- the Jobs tab ----
function jobsHtml(){const h=jobHero(),inn=jobAtInn(),subOpen=jobSubOpen(h),pool=jobPool(h);jobSlot=Math.min(jobSlot,h.abs.length-1);
  const nm=JOBS[h.job].n+(h.sub?' / '+JOBS[h.sub].n:'');
  let o='<div class="jhead"><b>'+nm+'</b><span class="dim">'+(inn?'You are at the inn: you can change everything here.':'Changes are made at the inn. Fighting earns Job Points.')+'</span></div><div class="jobg">';
  o+=Object.keys(JOBS).map(id=>{const J=JOBS[id],k=h.jobs[id];
    if(!k)return'<div class="jobc unk"><h3>'+J.i+' '+J.n+'</h3><div class="dim">'+J.d+' As main: '+J.main[0]+'.</div><div class="dim">Starts with '+J.ab.map(a=>AB[a].n).join(', ')+'.</div>'+(inn?'<button class="mini" data-jl="'+id+'"'+(inv.gold<JOB_COST?' disabled':'')+'>Learn · '+JOB_COST+' gold</button>':'<div class="dim">Taught at the inn for '+JOB_COST+' gold.</div>')+'</div>';
    const mx=k.lv>=JOB_MAX,need=mx?1:JOB_NEED[k.lv-1],role=h.job===id?'main':h.sub===id?'sub':'';
    return'<div class="jobc '+role+'"><h3>'+J.i+' '+J.n+' <small>level '+k.lv+'</small>'+(role?'<b class="jrole">'+(role==='main'?'MAIN':'SUB')+'</b>':'')+'</h3><div class="jpips">'+Array.from({length:JOB_MAX},(_,i)=>'<i class="'+(i<k.lv?'on':'')+'"></i>').join('')+'</div>'+
      '<div class="dim">As main job: '+J.main[0]+(role==='main'?' (active)':'')+'</div><div class="jbar"><i style="width:'+(mx?100:Math.round(100*k.jp/need))+'%"></i></div><div class="dim">'+(mx?'Mastered: '+J.mast[0]+', kept in every job.':'Job Points '+k.jp+'/'+need+(role==='main'?'':role==='sub'?' · earns '+(h.jobs[h.job].lv>=JOB_MAX?'all':'half')+' as sub':' · not earning')+'<br>Next: '+jobUnlockTxt(J.lad[k.lv-1]))+'</div>'+
      (inn&&role!=='main'?'<button class="mini" data-jm="'+id+'">Make main</button> ':'')+(inn&&role!=='main'&&subOpen?'<button class="mini" data-js="'+id+'">'+(role==='sub'?'Remove as sub':'Make sub')+'</button>':'')+'</div>'}).join('')+'</div>';
  if(!subOpen)o+='<div class="dim" style="margin-top:6px">The sub job slot opens when a job reaches level 2.</div>';
  o+='<h3>Abilities <small>from '+nm+'</small></h3><div class="dim">'+(inn?'Pick a slot, then pick what goes in it.':'What you carry into a fight.')+'</div><div class="lslots">'+h.abs.map((a,i)=>'<button class="lslot'+(inn&&jobSlot===i?' on':'')+'" data-ls="'+i+'"><small>SLOT '+(i+1)+'</small><span class="i">'+AB[a.id].ic+'</span><b>'+AB[a.id].n+'</b></button>').join('')+'</div>';
  o+='<div class="jkn">'+pool.map(id=>{const ab=AB[id],eq=h.abs.some(a=>a.id===id),from=jobAbs(h,h.job).includes(id)?h.job:h.sub;return'<button class="jka'+(eq?' eq':'')+'" data-ka="'+id+'"'+(inn?'':' disabled')+'><span class="i">'+ab.ic+'</span><span><b>'+ab.n+'</b> <small>'+JOBS[from].n+(eq?' · in loadout':'')+'</small><br><small>'+ab.d+'</small></span></button>'}).join('')+'</div>';
  const kp=jobPas(h);
  o+='<h3>Passives <small>from every job you have learned</small></h3><div class="pslots">'+Object.keys(PTYPE).map(t=>{const cur_=h.ps[t],opts=kp.filter(p=>PASV[p].t===t);
    return'<div class="pslot"><small>'+PTYPE[t][0].toUpperCase()+'</small><div class="dim">'+PTYPE[t][1]+'</div>'+(opts.length?opts.map(p=>{const q=PASV[p],eq=cur_===p;return'<button class="jka'+(eq?' eq':'')+'" data-kp="'+p+'"'+(inn?'':' disabled')+'><span class="i">'+q.i+'</span><span><b>'+q.n+'</b>'+(eq?' <small>equipped</small>':'')+'<br><small>'+q.d+'</small></span></button>'}).join(''):'<div class="dim">None learned yet.</div>')+'</div>'}).join('')+'</div>';
  const tg=Object.entries(jobTags()).sort((a,b)=>b[1]-a[1]);
  o+='<h3>Your build leans toward</h3><div class="dim">'+(tg.length?tg.map(([t,n])=>'<span class="jtag">'+t+(n>1?' ×'+n:'')+'</span>').join(' ')+'<br>Boons with these tags turn up more often in a Winding.':'Nothing in particular yet.')+'</div>';
  return o}
function jobsBind(){const B=$('pbox'),re=()=>{drawPanel();partySig='';abSig='';hud()};
  B.querySelectorAll('[data-jl]').forEach(b=>b.onclick=()=>{jobLearn(b.dataset.jl);re()});
  B.querySelectorAll('[data-jm]').forEach(b=>b.onclick=()=>{jobSetMain(b.dataset.jm);re()});
  B.querySelectorAll('[data-js]').forEach(b=>b.onclick=()=>{jobSetSub(b.dataset.js);re()});
  B.querySelectorAll('[data-ls]').forEach(b=>b.onclick=()=>{if(!jobAtInn())return;jobSlot=+b.dataset.ls;SFX.tick();re()});
  B.querySelectorAll('[data-ka]').forEach(b=>b.onclick=()=>{jobPlace(b.dataset.ka);re()});
  B.querySelectorAll('[data-kp]').forEach(b=>b.onclick=()=>{if(!jobAtInn())return;const h=jobHero(),p=b.dataset.kp;if(h.ps[PASV[p].t]===p)jobClearPas(h,PASV[p].t);else jobSetPas(h,p);SFX.click();re()})}
(function(){const st=document.createElement('style');st.textContent=
 '.jhead{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap;margin-bottom:8px}.jhead b{font-size:18px;color:var(--gold)}'+
 '.jobg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.jobc{border:2px solid #3a2a1e;border-radius:8px;padding:8px 10px;background:#1c130c}.jobc.main{border-color:var(--gold)}.jobc.sub{border-color:#6a8ab0}.jobc.unk{opacity:.8}'+
 '.jobc h3{margin:0 0 4px}.jobc h3 small{color:var(--dim);font-weight:400}.jrole{float:right;font-size:11px;letter-spacing:1px;color:var(--gold)}.jobc.sub .jrole{color:#9cf}'+
 '.jpips{display:flex;gap:4px;margin:4px 0}.jpips i{width:14px;height:8px;border-radius:2px;background:#3a2a1e}.jpips i.on{background:#9cf}'+
 '.jbar{height:6px;background:#2a1c12;border-radius:3px;overflow:hidden;margin:4px 0}.jbar i{display:block;height:100%;background:#9cf}'+
 '.lslots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:6px 0}.lslot{font:inherit;color:var(--ink);background:#2a1c12;border:2px solid #3a2a1e;border-radius:8px;padding:6px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}'+
 '.lslot.on{border-color:var(--gold);background:#3a2814}.lslot small{color:var(--dim);font-size:10px;letter-spacing:1px}.lslot .i .ico{--s:32px}'+
 '.jkn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.jka{font:inherit;text-align:left;color:var(--ink);background:#1c130c;border:2px solid #3a2a1e;border-radius:8px;padding:6px 8px;cursor:pointer;display:flex;gap:8px;align-items:flex-start;width:100%;margin-top:4px}'+
 '.jka.eq{border-color:#6a8ab0}.jka:disabled{cursor:default}.jka small{color:var(--dim)}.jka .i .ico{--s:32px}.jtag{display:inline-block;border:1px solid #6a8ab0;border-radius:10px;padding:1px 8px;margin:2px 0;color:#9cf}'+
 '.pslots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pslot{border:2px solid #3a2a1e;border-radius:8px;padding:8px;background:#1c130c}.pslot>small{letter-spacing:1px;color:var(--gold)}'+
 '@media (max-width:700px){.jobg,.jkn,.pslots{grid-template-columns:1fr}}';document.head.appendChild(st)})();
