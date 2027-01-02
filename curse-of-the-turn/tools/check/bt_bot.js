// plays whole Knots by itself, without pictures: node bt_bot.js <job> <alone|friends> <think 0|1> <press 0..1> [runs] [heat clears]
// says how every fight went: health left, his turns, seconds; and how far each run got
const[,,JOB='fighter',WHO='alone',TH='1',PR='0.5',N='6',CL='1']=process.argv;
require('./H.js').run('bot',async h=>{await h.ev(x=>{window.XX=x;window.render=()=>{};render=()=>{};BTL.on=true},JSON.parse(process.env.X||'{}'));
 await h.start("",'road');await h.ev(a=>{window.requestAnimationFrame=()=>0;/* nobody draws here, so nothing may wait for a picture */{const f=loadMap;loadMap=function(){const r=f.apply(this,arguments);LDG.g=LDG.quiet=null;fadeA=fadeT=0;return r}}const[JOB,WHO,TH,PR,N,CL]=a;window.BOTOUT=[];
  window.go=(async()=>{for(let run=0;run<+N;run++){btParty(JOB,WHO==='friends');
    for(const p of party){p.hp=p.max;p.down=false}state='play';inv.pot=2;inv.gold=0;btDown();WND=btKnot('cellar');btKeep();let LOST=0;btFall=()=>{LOST=1;BTL.st&&btClose()};flags.wind_cellar={runs:1,clears:+CL,hist:[]};if(!+CL){WND.floors=2;WND.easy=1}
    Object.assign(BTX,window.XX||{});BTL.bot={think:+TH,press:()=>Math.random()<+PR?(Math.random()<.4?2:1):0};const w=WINDINGS.cellar,log=[];let dead=0;
    for(let fl=1;fl<=wFl(w)+1&&!dead;fl++){WND.fl=fl;dlg=null;cutscene=null;modal=false;perkQ=[];const id=fl>wFl(w)?windKeeper(w):windFloor(w,fl);loadMap(id,'start');cutscene=null;const G={};for(const m of mons){if(m.k==='barrel')continue;(G[m.pack||('_'+m.x+m.y)]=G[m.pack||('_'+m.x+m.y)]||[]).push(m)}
     for(const g in G){const foes=G[g].filter(m=>!m.obj||m.k==='nest');if(!foes.length)continue;const hp0=party.map(p=>p.hp),n=foes.map(m=>m.k);let res=null;const S=btStage({arena:foes.some(m=>m.boss)?'court':'cellar',foes,first:null,done:o=>res=o});btFight().catch(e=>{window.__err=e;res={r:'ERR '+e.message}});let ht=0,last=null;
      for(let i=0;i<40000&&!res&&!LOST&&state==='play';i++){update(.05);if(S.cur!==last){last=S.cur}for(let k=0;k<6;k++)await 0;if(i>39990)res={r:'STUCK '+S.phase+' '+(S.cur&&(S.cur.k||S.cur.name))}}
      log.push(fl+':'+n.map(k=>k.slice(0,4)).join('+')+' '+(res?res.r:'LOST')+' hp '+party.map(p=>Math.max(0,p.hp)+'/'+p.max).join(' ')+' t'+S.turns+' '+S.t.toFixed(0)+'s br'+S.breaks+' f'+S.face);
      if(!res||res.r!=='won'){dead=1;state='play';if(BTL.st)btClose();fxq.length=0;break}WND.fl=fl;windXP(S.xp);log.push('   xp'+S.xp+' lv'+leader().lv+' next'+leader().next+' perk'+perkQ.length);fxq.length=0}}
    BOTOUT.push((dead?'DIED ':'CLEAR ')+'lvl'+leader().lv+' pots'+inv.pot+'\n   '+log.join('\n   '));WND=null}
   BOTOUT.push('END')})().catch(e=>BOTOUT.push('ERR '+(e.stack||e)+'','END'))},[JOB,WHO,TH,PR,N,CL]);
 for(let i=0;i<300;i++){await h.sleep(200);if(await h.ev(()=>BOTOUT[BOTOUT.length-1]==='END'))break}
 const O=await h.ev(()=>BOTOUT);const c=O.filter(x=>x.startsWith('CLEAR')).length;console.log(JOB,WHO,'think',TH,'press',PR,'cleared',c+'/'+N);console.log(process.env.V?O.join('\n'):O.map(x=>x.split('\n')).filter(x=>x.length>1).map(x=>x[0]+' | '+(x.length-1)+' fights | last'+x[x.length-1]).join('\n'))},{max:75000});
