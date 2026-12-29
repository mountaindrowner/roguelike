const H=require('./H.js'),{AFTER}=require('./c06_post.js');
const part=process.argv[2]||'fight';
H.run('c06r_'+part,async h=>{
 const st=()=>h.ev(()=>JSON.stringify({P:[P.x,P.y,P.hp,P.max,P.lv],cs:cutscene,combat,rime:[flags.rimeSeen,flags.rimeWon,flags.sled,flags.yard],w:mons.filter(m=>m.k==='rwolf').map(m=>[m.x,m.y,m.hp,m.stun,rhLit(m.x,m.y)]),q:Q('north'),t:hhmm()}));
 if(part==='fight'){await h.start(AFTER+"flags.win=flags.winDoor=1;qs.north=1;P.lv=7;P.max=P.hp=58;P.atk+=5;P.def+=2;",'rimehollow','start');await h.sleep(1600);await h.shot('gate');await h.sleep(1900);await h.shot('slip');await h.sleep(1500);h.log(await h.say());await h.sleep(500);h.log(await st());
  await h.ev(()=>{P.x=P.rx=25;P.y=P.ry=24;fov()});await h.sleep(900);await h.shot('sled');h.log(await st());
  h.log(await h.press('rhsled','Turn'));await h.sleep(1500);h.log(await st());await h.shot('beam');await h.sleep(1200);await h.shot('beam2');h.log(await h.ev(()=>$('toasts').innerText));
  // fight it out plainly: step to the nearest, strike
  for(let i=0;i<60;i++){const r=await h.ev(()=>{if(!combat)return 'done';if(P.down)return'down';if(P.hp<P.max*.35&&inv.pot>0){return'q'}const m=mons.filter(m=>!m.dead&&m.k==='rwolf').sort((a,b)=>manh(a.x,a.y,P.x,P.y)-manh(b.x,b.y,P.x,P.y))[0];if(!m)return'none';const D=manh(m.x,m.y,P.x,P.y);const d=bfs(m.x,m.y);let best=null,bv=1e9;for(const[a,b]of D4){const x=P.x+a,y=P.y+b;if(x===m.x&&y===m.y){best=[a,b];bv=-1;break}if(!solid(x,y)&&!entAt(x,y)&&d[y][x]<bv){bv=d[y][x];best=[a,b]}}window.__k=[best,bv,D];const k={'1,0':'ArrowRight','-1,0':'ArrowLeft','0,1':'ArrowDown','0,-1':'ArrowUp'}[best];return k});if(r==='q'){await h.key('q');continue}if(!String(r).startsWith('Arrow')){h.log('end',r);break}await h.key(r);await h.sleep(170);if(i===8)await h.shot('mid')}
  await h.sleep(1500);h.log(await st());await h.shot('after');h.log(await h.press('rhsled','Leave'));await h.sleep(500);h.log(await h.say(),await st());
 }else{await h.start(AFTER+"flags.win=flags.winDoor=1;qs.north=2;flags.rimeSeen=flags.rimeWon=1;flags.sled='left';clock+=60000;P.lv=7;P.max=P.hp=58;",'rimehollow','inside');await h.sleep(900);await h.shot('road');
  await h.ev(()=>{P.x=P.rx=31;P.y=P.ry=13;fov()});await h.sleep(700);await h.shot('street');h.log(await h.ev(()=>JSON.stringify(decorAudit())));
  await h.ev(()=>{P.x=P.rx=26;P.y=P.ry=12;fov()});await h.sleep(500);await h.ev(()=>{P.x=P.rx=25;fov()});await h.sleep(1700);await h.shot('yard0');
  const up=()=>h.wait(()=>!!dlg,60),nx=async(n)=>{await up();await h.ev(()=>{if(!dlgDone)finishType()});await h.sleep(120);if(n)await h.shot(n);h.log(await h.ev(()=>dlgTxt+'  ['+(dlg.opts||[]).map(o=>o[0]).join('|')+']'));await h.ev(()=>choose(0));await h.sleep(120)};
  await nx('yard1');await nx();await nx('yard2');await nx('yard3');await nx();await nx();await nx();await h.wait(()=>flags.yard&&!cutscene,60);await h.sleep(600);h.log(await st());await h.shot('yard4')}
},{max:62000});
