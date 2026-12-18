// ================= jobs: the hero's permanent build (SYSTEMS.md section 3) =================
// The player's own hero has a main job that earns Job Points. Each job level unlocks an ability or a
// passive, kept for good. A loadout of 3 abilities and 1 passive is chosen at the inn. Companions keep fixed kits.
const JOB_COST=40,JOB_MAX=5,JOB_NEED=[30,70,130,220];
const PASV={
 bulwark:{n:'Bulwark',i:'🛡',d:'+1 defense and +6 max HP',mod:{def:1,max:6}},
 breaker:{n:'Bone Breaker',i:'🦴',d:'Slams into walls and crashes deal +4 damage',mod:{slam:4}},
 warmaster:{n:'Warmaster',i:'↗',d:'Everything you push flies 1 tile further, and bump attacks splash 50% around you',mod:{force:1,cleave:.5}},
 keeneye:{n:'Keen Eye',i:'🎯',d:'+10% crit chance',mod:{crit:.1}},
 lightfoot:{n:'Light Foot',i:'🥾',d:'Moving costs 15 less time',mod:{move:-15}},
 deadeye:{n:'Deadeye',i:'⚔',d:'Crits deal +100% damage, and 20% chance to strike twice',mod:{critMult:1,double:.2}},
 slippery:{n:'Slippery',i:'💨',d:'+10% chance to dodge',mod:{dodge:.1}},
 quickhands:{n:'Quick Hands',i:'✋',d:'Abilities cost 20% less time',mod:{abTime:-.2}},
 cutthroat:{n:'Cutthroat',i:'🩸',d:'Heal 1 HP on every hit and +10% crit chance',mod:{vamp:1,crit:.1}},
 attuned:{n:'Attuned',i:'🧿',d:'Cooldowns tick 20% faster',mod:{cdRate:.2}},
 surge:{n:'Surge',i:'⚡',d:'20% chance on hit: lightning jumps to 3 enemies',mod:{zap:.2}},
 resonance:{n:'Resonance',i:'🔁',d:'30% chance an ability skips its cooldown',mod:{echo:.3}}};
const JOBS={
 fighter:{n:'Warrior',i:'🛡',d:'Front line. Shoves, slams and holds ground.',ab:['bash','whirl','charge'],lad:[{pas:'bulwark'},{pas:'breaker'},{ab:'quake'},{pas:'warmaster'}]},
 ranger:{n:'Archer',i:'🏹',d:'Fights from range and keeps moving.',ab:['shoot','pierce','vault'],lad:[{pas:'keeneye'},{pas:'lightfoot'},{ab:'volley'},{pas:'deadeye'}]},
 rogue:{n:'Thief',i:'🗡',d:'Quick, hard to hit, strikes from behind.',ab:['step','smoke','caltrops'],lad:[{pas:'slippery'},{pas:'quickhands'},{ab:'knives'},{pas:'cutthroat'}]},
 tiefling:{n:'Mage',i:'🔮',d:'Bolts, curses and swapped places.',ab:['blast','hex','swap'],lad:[{pas:'attuned'},{pas:'surge'},{ab:'spark'},{pas:'resonance'}]}};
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

// ---- state on the hero: job (main), jobs {id:{lv,jp}}, known (abilities), kpas (passives), pas (equipped) ----
function jobInit(h){if(!h||h.cid||h.jobs)return;const id=JOBS[h.hid]?h.hid:'fighter';h.job=id;h.jobs={[id]:{lv:1,jp:0}};h.known=h.abs.map(a=>a.id);h.kpas=[];h.pas=null}
const jobHero=()=>{const h=[...party,...inv.bench].find(q=>!q.cid);jobInit(h);return h};
const jobAtInn=()=>cur&&cur.id==='inn'&&!combat;
const jobMod=(h,mod,s)=>{for(const k in mod){if(k==='max'){h.max+=mod[k]*s;h.hp=Math.max(1,Math.min(h.max,h.hp+(s>0?mod[k]:0)))}else h[k]=+((h[k]||0)+mod[k]*s).toFixed(3)}};
function jobSetPas(h,id){if(h.pas)jobMod(h,PASV[h.pas].mod,-1);h.pas=id;if(id)jobMod(h,PASV[id].mod,1);partySig=''}
const jobUnlockTxt=u=>u.pas?'passive '+PASV[u.pas].i+' '+PASV[u.pas].n+': '+PASV[u.pas].d:'ability '+AB[u.ab].ic+' '+AB[u.ab].n;
function jobXP(x){const h=party.find(q=>!q.cid);if(!h||h.down||!x)return;jobInit(h);const k=h.jobs[h.job],J=JOBS[h.job];k.jp+=x;
  while(k.lv<JOB_MAX&&k.jp>=JOB_NEED[k.lv-1]){k.jp-=JOB_NEED[k.lv-1];const u=J.lad[k.lv-1];k.lv++;
    if(u.pas){if(!h.kpas.includes(u.pas))h.kpas.push(u.pas);if(!h.pas)jobSetPas(h,u.pas)}else if(!h.known.includes(u.ab))h.known.push(u.ab);
    const lv=k.lv,t=u.pas?'Passive learned: '+PASV[u.pas].n:'Ability learned: '+AB[u.ab].n+'. Slot it at the inn.';
    log(J.n+' reaches job level '+lv+'. '+t,'#9cf');later(1.4,()=>{SFX.quest&&SFX.quest();bigText(J.n.toUpperCase()+' · JOB LEVEL '+lv,'#9cf',t)})}
  if(k.lv>=JOB_MAX)k.jp=0}
function jobLearn(id){const h=jobHero();if(h.jobs[id]||inv.gold<JOB_COST||!jobAtInn())return;inv.gold-=JOB_COST;h.jobs[id]={lv:1,jp:0};for(const a of JOBS[id].ab)if(!h.known.includes(a))h.known.push(a);SFX.buy();log('You learn the ways of the '+JOBS[id].n+'.','#9cf')}
let jobSlot=0;
function jobPlace(id){const h=jobHero();if(!jobAtInn())return;const at=h.abs.findIndex(a=>a.id===id);if(at===jobSlot)return;if(at>=0)h.abs[at]={id:h.abs[jobSlot].id,cd:0};h.abs[jobSlot]={id,cd:0};abSig='';SFX.click()}
const jobTags=()=>{const c={};for(const a of jobHero().abs)for(const t of AB_TG[a.id]||[])c[t]=(c[t]||0)+1;return c};
const jobLean=b=>{const c=jobTags();return b.tags.some(t=>c[t])};

// ---- the Jobs tab ----
function jobsHtml(){const h=jobHero(),inn=jobAtInn();jobSlot=Math.min(jobSlot,h.abs.length-1);
  let o='<div class="dim" style="margin-bottom:8px">'+(inn?'You are at the inn. Learn a job, change your main job and set your loadout here.':'Fighting earns Job Points for your main job. Jobs and loadout can only be changed at the inn.')+'</div><div class="jobg">';
  o+=Object.keys(JOBS).map(id=>{const J=JOBS[id],k=h.jobs[id];
    if(!k)return'<div class="jobc unk"><h3>'+J.i+' '+J.n+'</h3><div class="dim">'+J.d+'</div><div class="dim">Starts with '+J.ab.map(a=>AB[a].n).join(', ')+'.</div>'+(inn?'<button class="mini" data-jl="'+id+'"'+(inv.gold<JOB_COST?' disabled':'')+'>Learn · '+JOB_COST+' gold</button>':'<div class="dim">Taught at the inn for '+JOB_COST+' gold.</div>')+'</div>';
    const mx=k.lv>=JOB_MAX,need=mx?1:JOB_NEED[k.lv-1];
    return'<div class="jobc'+(h.job===id?' main':'')+'"><h3>'+J.i+' '+J.n+' <small>level '+k.lv+'</small></h3><div class="jpips">'+Array.from({length:JOB_MAX},(_,i)=>'<i class="'+(i<k.lv?'on':'')+'"></i>').join('')+'</div>'+
      '<div class="jbar"><i style="width:'+(mx?100:Math.round(100*k.jp/need))+'%"></i></div><div class="dim">'+(mx?'Level '+JOB_MAX+' reached. Higher levels are still to come.':'Job Points '+k.jp+'/'+need+' · next: '+jobUnlockTxt(J.lad[k.lv-1]))+'</div>'+
      (h.job===id?'<b class="jmain">MAIN JOB</b>':inn?'<button class="mini" data-jm="'+id+'">Make main job</button>':'')+'</div>'}).join('')+'</div>';
  o+='<h3>Loadout: abilities</h3><div class="dim">'+(inn?'Pick a slot, then pick what goes in it.':'What you carry into a fight.')+'</div><div class="lslots">'+h.abs.map((a,i)=>'<button class="lslot'+(inn&&jobSlot===i?' on':'')+'" data-ls="'+i+'"><small>SLOT '+(i+1)+'</small><span class="i">'+AB[a.id].ic+'</span><b>'+AB[a.id].n+'</b></button>').join('')+'</div>';
  o+='<div class="jkn">'+h.known.map(id=>{const ab=AB[id],eq=h.abs.some(a=>a.id===id);return'<button class="jka'+(eq?' eq':'')+'" data-ka="'+id+'"'+(inn?'':' disabled')+'><span class="i">'+ab.ic+'</span><span><b>'+ab.n+'</b>'+(eq?' <small>in loadout</small>':'')+'<br><small>'+ab.d+'</small></span></button>'}).join('')+'</div>';
  o+='<h3>Loadout: passive <small>(1 slot)</small></h3>'+(h.kpas.length?'<div class="jkn">'+h.kpas.map(id=>{const p=PASV[id],eq=h.pas===id;return'<button class="jka'+(eq?' eq':'')+'" data-kp="'+id+'"'+(inn&&!eq?'':' disabled')+'><span class="i">'+p.i+'</span><span><b>'+p.n+'</b>'+(eq?' <small>equipped</small>':'')+'<br><small>'+p.d+'</small></span></button>'}).join('')+'</div>':'<div class="dim">Reach job level 2 to learn your first passive.</div>');
  const tg=Object.entries(jobTags()).sort((a,b)=>b[1]-a[1]);
  o+='<h3>Your build leans toward</h3><div class="dim">'+(tg.length?tg.map(([t,n])=>'<span class="jtag">'+t+(n>1?' ×'+n:'')+'</span>').join(' ')+'<br>Boons with these tags turn up more often in a Winding.':'Nothing in particular yet.')+'</div>';
  return o}
function jobsBind(){const B=$('pbox'),re=()=>{drawPanel();partySig='';abSig='';hud()};
  B.querySelectorAll('[data-jl]').forEach(b=>b.onclick=()=>{jobLearn(b.dataset.jl);re()});
  B.querySelectorAll('[data-jm]').forEach(b=>b.onclick=()=>{if(!jobAtInn())return;const h=jobHero();h.job=b.dataset.jm;SFX.sel();log('Main job: '+JOBS[h.job].n+'.','#9cf');re()});
  B.querySelectorAll('[data-ls]').forEach(b=>b.onclick=()=>{if(!jobAtInn())return;jobSlot=+b.dataset.ls;SFX.tick();re()});
  B.querySelectorAll('[data-ka]').forEach(b=>b.onclick=()=>{jobPlace(b.dataset.ka);re()});
  B.querySelectorAll('[data-kp]').forEach(b=>b.onclick=()=>{if(!jobAtInn())return;jobSetPas(jobHero(),b.dataset.kp);SFX.click();re()})}
(function(){const st=document.createElement('style');st.textContent=
 '.jobg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.jobc{border:2px solid #3a2a1e;border-radius:8px;padding:8px 10px;background:#1c130c}.jobc.main{border-color:var(--gold)}.jobc.unk{opacity:.8}'+
 '.jobc h3{margin:0 0 4px}.jobc h3 small{color:var(--dim);font-weight:400}.jpips{display:flex;gap:4px;margin:4px 0}.jpips i{width:14px;height:8px;border-radius:2px;background:#3a2a1e}.jpips i.on{background:#9cf}'+
 '.jbar{height:6px;background:#2a1c12;border-radius:3px;overflow:hidden;margin:4px 0}.jbar i{display:block;height:100%;background:#9cf}.jmain{color:var(--gold);font-size:11px;letter-spacing:1px}'+
 '.lslots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:6px 0}.lslot{font:inherit;color:var(--ink);background:#2a1c12;border:2px solid #3a2a1e;border-radius:8px;padding:6px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}'+
 '.lslot.on{border-color:var(--gold);background:#3a2814}.lslot small{color:var(--dim);font-size:10px;letter-spacing:1px}.lslot .i .ico{--s:32px}'+
 '.jkn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.jka{font:inherit;text-align:left;color:var(--ink);background:#1c130c;border:2px solid #3a2a1e;border-radius:8px;padding:6px 8px;cursor:pointer;display:flex;gap:8px;align-items:flex-start}'+
 '.jka.eq{border-color:#6a8ab0}.jka:disabled{cursor:default}.jka small{color:var(--dim)}.jka .i .ico{--s:32px}.jtag{display:inline-block;border:1px solid #6a8ab0;border-radius:10px;padding:1px 8px;margin:2px 0;color:#9cf}'+
 '@media (max-width:700px){.jobg,.jkn{grid-template-columns:1fr}}';document.head.appendChild(st)})();
