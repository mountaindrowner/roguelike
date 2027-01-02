// every ability, trait and reaction through a real fight, no pictures: what it reaches from each line, what it does, and what it costs beside a plain blow
// node bt_kit.js ab|ps     Foes: two in front (a b), two behind (A B), each with 900 health and nothing it is weak to. Blows are given for a plain blow = 100.
const[,,W='ab']=process.argv;
require('./H.js').run('kit',async h=>{await h.ev(()=>{window.render=()=>{};render=()=>{};BTL.on=true});await h.start("",'road');
 const out=await h.ev(async([W,ONLY,PART])=>{window.requestAnimationFrame=()=>0;{const f=vfFx;vfFx=function(d,fn){later(d,()=>{try{fn(1)}catch(e){}})}}const O=[];BTK.rat={w:[]};MD.rat.weak=[];MD.rat.res=[];
  const JB={},FR={dwarf:['bomb','turret','hook'],orc:['leap','rage','cleave'],firbolg:['thornwall','entangle','bear'],gnome:['tbolt','stasis','rewind']};for(const j in JOBS)for(const a of[...JOBS[j].ab,...JOBS[j].lad.filter(u=>u.ab).map(u=>u.ab)])JB[a]=j;
  const pump=async(ok,n)=>{for(let i=0;i<(n||4000)&&!ok();i++){update(.05);for(let k=0;k<8;k++)await 0}return ok()};
  // one fight, one order. Returns what changed
  async function one(o){state='play';dlg=null;cutscene=null;modal=false;WND=null;btParty(o.job||'fighter',false);let p=party[0];if(o.hid){p=mkHero(o.hid,o.hid,'x_'+o.hid);p.nt=clock;party=[p];setActor(p)}
   if(o.pal){const q=mkHero('orc','pal','pal');party.push(q);q.hp=q.max=900;q.line=o.pal-1}
   p.hp=p.max=900;p.atk=40;p.crit=0;p.double=0;p.dodge=0;if(o.ab)p.abs=[{id:o.ab,cd:0}];if(o.ps){p.ps={support:null,reaction:null,movement:null};jobSetPas(p,o.ps)}p.line=o.line||0;o.pre&&o.pre(p);
   const F=(o.foes||['rat','rat','rat','rat']).map(k=>{const m=spawn(k,9,9,false);m.def=0;return m});clock=60000;let asked=0,rep=null;const hist=[];
   BTL.bot={think:1,press:()=>0};btBotAsk=async h=>{await btWait(.01);if(h!==p)return{k:'guard'};if(asked++){rep=1;return new Promise(()=>{})}snap();const c=o.cmd?o.cmd(p,F):null;if(c)return c;rep='NO';return new Promise(()=>{})};
   let A=null;const S=btStage({arena:'meadow',foes:F,first:'hero',done:()=>{}});LDG.g=null;fadeA=fadeT=0;p.nt=clock;F.forEach((m,i)=>{m.hp=m.max=900;m.bt.r=i<2?0:1;m.bt.c=i%2;[m.bt.hx,m.bt.hy]=btSlot(m);m.bt.x=m.bt.hx;m.bt.y=m.bt.hy;m.x=m.rx=Math.round(m.bt.x);m.y=m.ry=Math.round(m.bt.y);m.nt=clock+(o.soon&&i===o.soon-1?20:5000)});for(const q of party)if(q!==p)q.nt=clock+4000;
   const snap=()=>{A={t:clock,hp:F.map(m=>m.hp),nt:F.map(m=>m.nt),r:F.map(m=>m.bt.r),pr:p.bt.r,ph:p.hp,reach:null}};
   btFight().catch(e=>{rep='ERR '+e.message});await pump(()=>rep||state!=='play');if(!A)return{rep:'NO START '+rep+' '+state+' '+S.phase+' '+(S.cur&&(S.cur.k||S.cur.name))+' freeze '+freeze+' fade '+fadeA+' ldg '+!!LDG.g+' T '+T+' q '+fxq.length+' mini '+!!BTM.g+' err '+window.__err,d:[0,0,0,0]};const r={rep,pal:party[1]?party[1].hp:900,d:F.map((m,i)=>A.hp[i]-m.hp),nt:F.map((m,i)=>Math.round(m.nt-A.nt[i])),r:F.map(m=>m.bt.r),pr:p.bt.r,cost:Math.round(p.nt-A.t),cd:p.abs[0]&&+p.abs[0].cd.toFixed(1),ph:p.hp-A.ph,st:F.map(m=>['stun','root','frozen','burn','poison','hex','blind','slow'].filter(k=>m[k]>0).map(k=>k+m[k]).join('+')).join('/'),S:{calt:S.calt,smoke:S.smoke,snare:S.snare,hedge:S.hedge||0},p,F};o.post&&o.post(r,S,pump);await 0;btClose();mons=[];fxq.length=0;return r}
  const N=['a','b','A','B'];
  if(W==='ab'){const base=(await one({cmd:(p,F)=>({k:'atk',m:F[0]})})).d[0];O.push('a plain blow does '+base+' of 40 attack; hits below are in per cent of it');
   const list=(ONLY?[['bash',{job:'fighter'}]]:0)||[...Object.keys(JB).map(a=>[a,{job:JB[a]}]),...Object.keys(FR).flatMap(h=>FR[h].map(a=>[a,{hid:h}]))];
   for(const[a,q]of list){if(PART&&!PART.split(',').includes(q.job||q.hid))continue;const V=BTV[a],L=[];for(const line of[0,1])for(const tg of /self|ally/.test(V.to)?[0]:[0,2]){for(const pal of[1]){const r=await one(Object.assign({ab:a,line,pal,cmd:(p,F)=>V.to==='self'?{k:'ab',i:0}:V.to==='ally'?{k:'ab',i:0,m:p}:btReach(p,F[tg],V)?{k:'ab',i:0,m:F[tg]}:null},q));
      L.push('   '+(line?'from behind':'from front ')+(V.to==='self'?'':' at '+(tg?'their back ':'their front'))+': '+(r.rep==='NO'?'cannot reach':r.rep!==1?r.rep:r.d.map((d,i)=>d?N[i]+Math.round(d/base*100):'').filter(Boolean).join(' ')+(r.nt.some(x=>x)?'  later '+r.nt.map((d,i)=>d?N[i]+d:'').filter(Boolean).join(' '):'')+(r.r.join('')!=='0011'?'  lines '+r.r.join(''):'')+(r.pr!==line?'  HE MOVED':'')+(/\w/.test(r.st)?'  '+r.st:'')+(r.S.calt||r.S.smoke||r.S.snare||r.S.hedge?'  '+JSON.stringify(r.S):'')+'  time '+r.cost+' rest '+r.cd))}}
     O.push(a.toUpperCase()+'  ['+(q.job||q.hid)+']  '+V.d,...L)}}
  if(W==='ps'){const say=(t,r,i)=>O.push(t.padEnd(46)+' '+(r.rep!==1?r.rep:'he is hurt '+(-r.ph)+', it is hurt '+r.d[i]+(/\w/.test(r.st)?' '+r.st:'')));const was=btPlan;btPlan=function(m){was(m);if(m.next){m.next.k=m.k==='spitrat'?'spit':m.boss?'pound':'bite';m.next.h=party[0]}};
   for(const ps of['counter','returnfire','smokereflex','hexback'])for(const line of[0,1]){say(ps+(line?', he is behind':', he is in front')+', bitten',await one({ps,line,soon:1,cmd:()=>({k:'guard'})}),0);say(ps+(line?', he is behind':', he is in front')+', spat at',await one({ps,line,soon:3,foes:['rat','rat','spitrat','rat'],cmd:()=>({k:'guard'})}),2)}
   for(const ps of['counter','hexback'])say(ps+', struck by a King',await one({ps,soon:1,foes:['ratking','rat','rat','rat'],cmd:()=>({k:'guard'})}),0);
   // a sweep by someone who has learned it; and how long a plain blow and a step back take
   for(const ps of[null,...Object.keys(PASV)]){const a=await one({ps,cmd:(p,F)=>({k:'atk',m:F[0]})}),s=await one({ps,cmd:()=>({k:'line'})}),b=await one({ps,ab:'bash',cmd:(p,F)=>({k:'ab',i:0,m:F[0]})});O.push(String(ps).padEnd(12)+' blow '+a.d.join(' ')+' in '+a.cost+' | step in '+s.cost+' | bash '+b.d.join(' ')+' in '+b.cost+' rest '+b.cd+' lines '+b.r.join(''))}
   // smoke, and then he changes lines
   const k=await one({ab:'smoke',cmd:()=>({k:'ab',i:0}),post:(r,S)=>{const p=r.p,a=smoke[p.y][p.x];btLineUp(p,1-p.bt.r);r.sm=a+' then '+smoke[p.y][p.x]+' after a step'}});O.push('smoke where he stands '+k.sm);
   // thorns with nobody in front: a bite, a King, and a bear who stands in the way of a friend
   {const t=await one({hid:'firbolg',ab:'thornwall',line:1,soon:0,cmd:(p,F)=>{F[0].nt=clock+20;return{k:'ab',i:0}},post:0});say('thorns up, he stays behind, bitten',t,0);O.push('   hedge left '+t.S.hedge);
    const b=await one({hid:'firbolg',ab:'bear',line:1,pal:1,cmd:(p,F)=>{F[0].nt=clock+20;return{k:'ab',i:0}}});O.push('bear: now in line '+b.pr+', hide '+b.p.temp+', covers '+(b.p.hp<900||b.p.temp<315||b.p.relent===0?'yes':'no')+' (friend hurt '+(900-b.pal)+')')}
   {const v=await one({ps:'smokereflex',soon:1,cmd:()=>({k:'guard'}),post:(r)=>{r.v=r.p.bt.veil+' smoke '+smoke[Math.round(r.p.bt.hy)][Math.round(r.p.bt.hx)]}});O.push('smoke reflex after his next turn began: veil '+v.v)}
   // a great blow that misses: the next one is critical. And the fourth thing Tinwhistle does
   {const v=await one({soon:1,foes:['rat','rat','rat','rat'],pre:p=>{},cmd:(p,F)=>{BTI.ram.big=1;F[0].next={k:'ram',h:p};F[0].wind={k:'ram',hold:9,max:9,t:-9};p.bt.dodge=1;const w=btPlan;btPlan=m=>{w(m);if(m===F[0]&&!m._w){m._w=1}};return{k:'guard'}},post:r=>{r.v=r.p.riposte}});O.push('riposte after a great blow misses: '+v.v);
    const g=await one({hid:'gnome',pre:p=>{p.borrow=3},cmd:(p,F)=>({k:'atk',m:F[0]})});O.push('the gnome\'s fourth blow takes '+g.cost)}
   O.push('grass underfoot hides them? '+[...new Set(k.F.map(m=>String(ter[m.y][m.x])))].join())}
  return O},[W,process.env.ONLY,process.env.PART]);
 h.log('\n'+out.join('\n'))},{max:100000});
