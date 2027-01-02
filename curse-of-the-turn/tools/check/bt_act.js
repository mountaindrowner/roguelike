// plays the whole first act by itself, no pictures: every pack and every named foe of every place, in story order, growing as he would.
// node bt_act.js <job> <alone|friends> <think 0|1> <press 0..1> [runs]   Rested before each place (he can sleep), nothing healed inside one but by potions. A lost fight is counted and fought again.
// A={"road":[1.1,.9],...} tries other numbers; V=1 prints every fight
const[,,JOB='fighter',WHO='alone',TH='1',PR='0.5',N='2']=process.argv;
require('./H.js').run('act',async h=>{await h.ev(a=>{window.render=()=>{};render=()=>{};Object.assign(BTAREA,a.A||{});Object.assign(BTX,a.X||{})},{A:JSON.parse(process.env.A||'null'),X:JSON.parse(process.env.X||'null')});
 await h.start("",'road');await h.ev(a=>{window.requestAnimationFrame=()=>0;/* nobody draws here, so nothing may wait for a picture */{const f=loadMap;loadMap=function(){const r=f.apply(this,arguments);LDG.g=LDG.quiet=null;fadeA=fadeT=0;return r}}const[JOB,WHO,TH,PR,N]=a;window.BOTOUT=[];window.UNH='';addEventListener('unhandledrejection',e=>UNH=e.reason&&e.reason.stack||e.reason+'');{const f=btLoop;btLoop=function(){return f().catch(e=>{UNH=e.stack;throw e})}};
  window.ACTS={};{const f=btBotAsk;const g=async h=>{const c=await f(h),n=c.k==='ab'?h.abs[c.i].id:c.k;ACTS[n]=(ACTS[n]||0)+1;return c};btBotAsk=async function(h){const S=BTL.st;if(BTL.bot.think){const L=btSpots(),i=L.findIndex(q=>btSpotOk(q)&&(S.foes.some(m=>m.k==='snag'&&!m.dead)||S.pods&&S.pods.some(p=>p.on&&p.t<=2&&p.t>0)));if(i>=0){await btWait(.01);return{k:'spot',i}}}return g(h)}}
  const ACT=[['cellar',1],['cellar',2],['cellar',3],['cellar',4],['road',0,70],['grove',0,60],['capwood',0],['rot',1],['rot',2],['toll',0,40],['keep',0,30]];
  const gear=(o,t)=>{const G=JOB_GEAR[JOB];for(const id of[G.w[Math.min(t,G.w.length-1)],G.a[Math.min(t,G.a.length-1)]]){inv.gear.push(id);equip(o,id)}};
  {const f=vfFx;vfFx=function(d,fn){later(d,()=>{try{fn(1)}catch(e){}})}}
  window.go=(async()=>{for(let run=0;run<+N;run++){const o=btParty(JOB,WHO==='friends');inv.stones=0;BTL.bot={think:+TH,press:()=>Math.random()<+PR?(Math.random()<.4?2:1):0};const rows=[];let tier=0;
    for(const[pl,fl,gift]of ACT){if(a[6]&&!a[6].split(',').includes(pl))continue;dlg=null;cutscene=null;modal=false;perkQ=[];state='play';WND=null;BTH.back=0;
     if(pl!=='cellar'||fl===1){for(const p of party){p.hp=p.max;p.down=false;p.poison=p.burn=0}inv.pot=pl==='cellar'?2:pl==='rot'&&fl===2?inv.pot:4}if(pl==='capwood'&&!tier){tier=1;gear(party[0],1)}
     if(pl==='cellar'){WND=WND||btKnot('cellar');WND.fl=fl;flags.wind_cellar={runs:1,clears:1,hist:[]};const w=WINDINGS.cellar;loadMap(fl>wFl(w)?windKeeper(w):windFloor(w,fl),'start');BTH.area='cellar#'+fl}else{flags.hedge=1;flags.tut=9;flags.tut_done=1;mstates={};const id=pl==='rot'?genHole(HOLES.rot,fl):pl;loadMap(id,'start');BTH.area=id}
     cutscene=null;dlg=null;const G={};for(const m of mons){if(!btIsFoe(m)||m.obj&&m.k!=='nest')continue;(G[m.pack||m.k+m.x+m.y]=G[m.pack||m.k+m.x+m.y]||[]).push(m)}const L=Object.values(G).sort((a,b)=>(a.some(m=>m.boss||m.k==='snag')?1:0)-(b.some(m=>m.boss||m.k==='snag')?1:0));
     const CU=cur,ar=BTH.area,lv=party[0].lv;let lost=0,low=1,br=0,tn=0;const det=[];
     for(let foes of L){const bs=foes.find(m=>m.boss||m.k==='snag');if(bs&&!WND){bs.boss=1;if(bs.k==='baron')foes=[bs,...mons.filter(m=>m.k==='knight'&&!m.dead&&!m._done&&m.y<13).slice(0,2)];BTH.rocks=bs.k==='snag'?3:0;BTH.snag=bs.k==='snag'?1:0}
      if(foes.some(m=>m._done))continue;foes=foes.slice(0,5);const keep=foes.map(m=>({m,hp:m.max,atk:m.atk,def:m.def,x:m.x,y:m.y}));
      for(let tr=0;tr<4;tr++){BTH.area=ar;cur=CU;const hs=party.map(p=>p.hp),ps=inv.pot;let res=null,LOST=0;const go_=gameOver;gameOver=()=>{LOST=1};btFall=()=>{LOST=1};const bak={map,ter,mons,items,cur,seen,MW,MH,props};
       const S=btStage({arena:btArenaFor(foes),foes,first:null,done:o=>res=o});btFight().catch(e=>{res={r:'ERR '+(e.stack||e)}});
       for(let i=0;i<30000&&!res&&!LOST;i++){update(.05);for(let k=0;k<6;k++)await 0;if(i>29990)res={r:UNH+'STUCK '+S.phase+' '+(S.cur&&(S.cur.k||S.cur.name))}}
       gameOver=go_;if(BTL.st)btClose();state='play';cutscene=null;dlg=null;fxq.length=0;const ok=res&&res.r==='won',r=party.reduce((s,p)=>s+Math.max(0,p.hp)/p.max,0)/party.length;tn+=S.turns||0;br+=S.breaks||0;
       det.push((ok?'':'LOST ')+foes.map(m=>m.k.slice(0,5)).join('+')+' '+party.map(p=>Math.max(0,p.hp)+'/'+p.max).join(' ')+' t'+S.turns+(res&&res.r!=='won'&&res.r?' '+res.r:''));
       if(ok){low=Math.min(low,r);foes.forEach(m=>m._done=1);btLevel(S.xp);for(const p of party)if(p.down){p.down=false;p.hp=Math.max(1,Math.round(p.max*.25))}break}
       lost++;low=0;for(const p of party){p.down=false;p.hp=p.max;p.poison=p.burn=p.blind=0}inv.pot=Math.max(ps,1);for(const k of keep)Object.assign(k.m,{hp:k.hp,max:k.hp,atk:k.atk,def:k.def,dead:false,x:k.x,y:k.y,rx:k.x,ry:k.y,open:0,stun:0,burn:0,poison:0,frozen:0,root:0,_tn:0});
       if(tr===3)det.push('GAVE UP')}}
     if(gift)btLevel(gift);if(pl==='rot'&&fl===2)party[0].max+=6;
     rows.push([ar,'lv'+lv,L.length+' fights','lost '+lost,'low '+Math.round(low*100)+'%','turns '+(tn/Math.max(1,L.length+lost)).toFixed(1),'pots '+inv.pot].join('  ')+(a[5]?'\n      '+det.join('\n      '):''))}
    BOTOUT.push('run '+(run+1)+' ends lv'+party[0].lv+' hp '+party[0].max+' atk '+party[0].atk+'\n   '+rows.join('\n   '))}
   BOTOUT.push('did '+JSON.stringify(ACTS));BOTOUT.push('END')})().catch(e=>BOTOUT.push('ERR '+(e.stack||e),'END'))},[JOB,WHO,TH,PR,N,process.env.V,process.env.ONLY]);
 for(let i=0;i<340;i++){await h.sleep(200);if(await h.ev(()=>BOTOUT[BOTOUT.length-1]==='END'))break}
 console.log(JOB,WHO,'think',TH,'press',PR);console.log((await h.ev(()=>BOTOUT)).join('\n'))},{max:85000});
