// the effects gallery: every ability cast once with the clock in our hands, six moments of each on one sheet.  node vg.js <job|all> [map] [night]
const H=require('./H.js');const JOB=process.argv[2]||'tiefling',MAP=process.argv[3]||'road',NIGHT=process.argv[4]==='night';
const SET={fighter:['bash','whirl','charge','quake'],ranger:['shoot','pierce','vault','volley'],rogue:['step','smoke','caltrops','knives'],tiefling:['blast','hex','swap','spark'],extra:['sword','dagger','bow','staff','boom','flask','blink','thunder','heal'],q:['boom','flask','swap','shoot']};
const ONLY=process.env.ONLY?process.env.ONLY.split(','):null,TIMES=process.env.FINE?Array.from({length:27},(_,i)=>(i+1)/30):JOB==='extra'||JOB==='q'?(ONLY&&ONLY[0]==='sword'?[.03,.07,.11,.16,.22,.3]:[.1,.22,.3,.4,.55,.8]):[.06,.14,.22,.32,.46,.7];
H.run((process.env.FINE?'vf_':'vg_')+JOB,async h=>{await h.start("flags.tut_battle=1;",MAP);await h.say([]);
 await h.ev(([job,night])=>{window.requestAnimationFrame=()=>0;P.xp=-9000;P.job=job;try{jobFix(P);gearFit(P);setActor(P)}catch(e){}if(night){clock=86000;nextTick=86100}
   // an open patch: 13 by 7 with nothing in it
   let best=null;for(let y=4;y<MH-5&&!best;y++)for(let x=8;x<MW-8&&!best;x++){let ok=1;for(let b=-3;b<=3&&ok;b++)for(let a=-6;a<=6&&ok;a++)if(solid(x+a,y+b)||isWater(x+a,y+b)||npcAt(x+a,y+b))ok=0;if(ok)best=[x,y]}
   window.HOME=best;mons.length=0;P.x=P.rx=best[0];P.y=P.ry=best[1];fov();$('toasts').innerHTML='';$('big').style.visibility='hidden';$('log').style.visibility='hidden';},[JOB,NIGHT]);
 const step=async n=>h.ev(n=>{for(let i=0;i<n;i++)update(1/60);render()},n);
 await step(40);
 for(const id of (ONLY||SET[JOB])){
  await h.ev(id=>{mons.length=0;traps.length=0;VF.fx.length=0;VF.p.length=0;parts.length=0;floats.length=0;const[X,Y]=HOME;P.x=P.rx=X;P.y=P.ry=Y;P.lx=P.ly=0;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)smoke[y][x]=0;
    const S=(dx,dy)=>{const m=spawn('rat',X+dx,Y+dy);m.hp=m.max=999;m.rx=m.x;m.ry=m.y;return m};turnTo(P,1,0);
    const A=AB[id];let r;
    const J=j=>{P.job=j;try{jobFix(P);gearFit(P);setActor(P)}catch(e){}};
    if(id==='swap')J('tiefling');if(id==='shoot')J('ranger');for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(typeof fire!=='undefined'&&fire[y])fire[y][x]=0;
    if(id==='sword'||id==='dagger'){const m=S(1,0);J(id==='sword'?'fighter':'rogue');P.gear.weapon=Object.keys(GEAR).find(k=>GEAR[k].kind===id);window.GO=()=>bump(m,1,0)}
    if(id==='bow'){const m=S(4,0);J('ranger');P.gear.weapon=Object.keys(GEAR).find(k=>GEAR[k].kind==='bow');window.GO=()=>wpnFire(m)}
    if(id==='staff'){const m=S(4,0);J('tiefling');P.gear.weapon=Object.keys(GEAR).find(k=>GEAR[k].kind==='staff');window.GO=()=>wpnFire(m)}
    if(id==='boom'){S(3,0);S(4,1);window.GO=()=>bombAt(X+3,Y,4,.02)}
    if(id==='flask'){S(3,0);window.GO=()=>{inv.flask=2;useStrat?0:0;lobs.push({x1:wx(P),y1:wy(P),x2:TX(X+3),y2:TY(Y),t:0,img:FLASK});vfx.flask(X+3,Y)}}
    if(id==='blink'){window.GO=()=>vfx.blink([X,Y],[X+4,Y])}
    if(id==='thunder'){S(1,0);S(-1,1);window.GO=()=>{SFX.boom();shake(8);vfx.thunder(P)}}
    if(id==='heal'){window.GO=()=>vfx.heal(P)}
    if(id==='bash'){S(1,0);window.GO=()=>A.run.call(A,X+1,Y,[1,0])}
    if(id==='whirl'){S(1,0);S(-1,0);S(0,1);S(1,-1);window.GO=()=>A.run.call(A)}
    if(id==='charge'){S(4,0);window.GO=()=>A.run.call(A,X+1,Y,[1,0])}
    if(id==='quake'){S(1,0);S(3,0);window.GO=()=>A.run.call(A,X+1,Y,[1,0])}
    if(id==='shoot'){S(5,-1);window.GO=()=>A.run.call(A,X+5,Y-1)}
    if(id==='pierce'){S(2,0);S(4,0);S(6,0);window.GO=()=>A.run.call(A,X+1,Y,[1,0])}
    if(id==='vault'){S(1,0);window.GO=()=>A.run.call(A,X+3,Y)}
    if(id==='volley'){S(4,0);S(5,1);S(3,-1);window.GO=()=>A.run.call(A,X+4,Y)}
    if(id==='step'){S(3,0);window.GO=()=>A.run.call(A,X+3,Y)}
    if(id==='smoke'){S(3,0);window.GO=()=>A.run.call(A,X+3,Y)}
    if(id==='caltrops'){S(4,0);window.GO=()=>A.run.call(A,X+2,Y)}
    if(id==='knives'){S(2,0);S(-1,1);S(0,-2);S(-2,-1);window.GO=()=>A.run.call(A)}
    if(id==='blast'){S(4,0);window.GO=()=>A.run.call(A,X+4,Y)}
    if(id==='hex'){S(3,0);window.GO=()=>A.run.call(A,X+3,Y)}
    if(id==='swap'){S(4,1);window.GO=()=>A.run.call(A,X+4,Y+1)}
    if(id==='spark'){S(3,0);S(5,1);S(4,-2);window.GO=()=>A.run.call(A,X+3,Y)}
  },id);
  await step(30);const c=await h.ev(()=>{const q=w2s(TX(HOME[0]+2),TY(HOME[1]));return[q[0]/dpr,q[1]/dpr]});require('fs').writeFileSync('cam/'+(process.env.FINE?'vf_':'vg_')+JOB+'_'+id+'.json',JSON.stringify(c));await h.ev(()=>{$('toasts').innerHTML='';const r=GO();P._atk=T;P._al=1;return r});
  let t=0,k=0;for(const tt of TIMES){const n=Math.round((tt-t)*60);await step(n);t+=n/60;await h.shot(id+'_'+(k++))}
 }
 h.log('errors',await h.ev(()=>window.__err?String(window.__err.stack||window.__err).slice(0,400):'none'))
},{quiet:1,max:175000,ctx:{viewport:{width:1280,height:720}}})
