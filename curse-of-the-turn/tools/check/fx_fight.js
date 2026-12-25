// every job ability through the real cast path, in a real fight, in real time
const H=require('./H.js');
H.run('vf_fight',async h=>{await h.start("flags.tut_battle=1;",'road');await h.say([]);
 await h.ev(()=>{P.xp=-9000;let best=null;for(let y=4;y<MH-5&&!best;y++)for(let x=8;x<MW-8&&!best;x++){let ok=1;for(let b=-3;b<=3&&ok;b++)for(let a=-6;a<=6&&ok;a++)if(solid(x+a,y+b)||isWater(x+a,y+b)||npcAt(x+a,y+b))ok=0;if(ok)best=[x,y]}window.HOME=best;$('big').style.visibility='hidden'});
 const out=[];
 for(const[job,list]of[['fighter',['bash','whirl','charge','quake']],['ranger',['shoot','pierce','vault','volley']],['rogue',['step','smoke','caltrops','knives']],['tiefling',['blast','hex','swap','spark']]])for(const id of list){
  const r=await h.ev(([job,id])=>{mons.length=0;traps.length=0;const[X,Y]=HOME;P.x=P.rx=X;P.y=P.ry=Y;P.hp=P.max;P.job=job;jobFix(P);gearFit(P);setActor(P);for(const a of P.abs){a.cd=0}P.mp=P.maxmp||99;P.en=999;
    const S=(dx,dy)=>{const m=spawn('rat',X+dx,Y+dy);m.hp=m.max=60;m.rx=m.x;m.ry=m.y;m.awake=true;return m};
    const T0={bash:[[1,0]],whirl:[[1,0],[-1,0]],charge:[[4,0]],quake:[[1,0],[3,0]],shoot:[[5,0]],pierce:[[2,0],[4,0]],vault:[[1,0]],volley:[[4,0],[5,1]],step:[[3,0]],smoke:[[3,0]],caltrops:[[4,0]],knives:[[2,0],[-1,1]],blast:[[4,0]],hex:[[3,0]],swap:[[4,1]],spark:[[3,0],[5,1]]}[id];
    const ms=T0.map(t=>S(t[0],t[1]));if(!combat)startCombat();
    let i=P.abs.findIndex(a=>a.id===id);if(i<0){P.abs[0]={id,cd:0};i=0;abSig=''}
    const tg={bash:[X+1,Y,[1,0]],whirl:[X,Y],charge:[X+1,Y,[1,0]],quake:[X+1,Y,[1,0]],shoot:[X+5,Y],pierce:[X+1,Y,[1,0]],vault:[X+3,Y],volley:[X+4,Y],step:[X+3,Y],smoke:[X+3,Y],caltrops:[X+2,Y],knives:[X,Y],blast:[X+4,Y],hex:[X+3,Y],swap:[X+4,Y+1],spark:[X+3,Y]}[id];
    window.VMS=ms;const ok=castSlot(i,tg[0],tg[1],tg[2]);return{ok,fx:VF.fx.length,p:VF.p.length}},[job,id]);
  await h.sleep(650);
  const a=await h.ev(()=>({hp:VMS.map(m=>m.dead?'dead':m.hp).join('/'),fx:VF.fx.length,p:VF.p.length,hold:VF.hold.length,err:window.__err?String(window.__err.stack||window.__err).slice(0,200):''}));
  out.push(id+' cast:'+r.ok+' fx:'+r.fx+'/'+r.p+' hp:'+a.hp+(a.err?' ERR '+a.err:''));
 }
 h.log('\n'+out.join('\n'));
 // take one back with the Turn-Stone, and make sure nothing hangs
 const u=await h.ev(()=>{try{inv.stones=3;const b=[P.x,P.y];undo&&undo();return{b,a:[P.x,P.y]}}catch(e){return String(e)}});h.log('undo',JSON.stringify(u));await h.sleep(1500);const t0=await h.ev(()=>T);await h.sleep(6000);h.log('game seconds passed',await h.ev(t0=>+(T-t0).toFixed(2),t0));
 h.log('left',JSON.stringify(await h.ev(()=>({fx:VF.fx.length,p:VF.p.length,lt:VF.lt.length,hold:VF.hold.length,err:window.__err?String(window.__err.stack||window.__err).slice(0,300):'none'}))))
},{quiet:1,max:80000,ctx:{viewport:{width:1280,height:720}}})
