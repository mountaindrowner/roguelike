// the whole way: toll -> stumps -> bowl -> bear -> lift -> culvert -> drain -> laundry -> keep -> the gate from inside
const H=require('./H.js');const WAY=process.argv[2]||'bowl';
H.run('rt2'+WAY,async h=>{const S=(o)=>h.ev(()=>JSON.stringify({map:cur.id,P:[P.x,P.y],cs:cutscene,dlg:!!dlg,fl:{bowl:flags.bowl,mm:flags.mossMet,mr:flags.mossRoot,dr:flags.drainOpen,out:flags.rtOut,kr:flags.keepRoute,sd:flags.snag_down,tw:flags.tollWay,jm:flags.joined_moss},q:Q('roots'),party:party.length}));
 const walk=async(x,y,n=60)=>{await h.ev(([x,y])=>{travel={x,y}},[x,y]);await h.wait(([x,y])=>(P.x===x&&P.y===y&&!P._sf)||!!dlg||!!cutscene,n,[x,y]);};
 await h.start("flags.tollSeen=1;flags.tut_battle=1;P.xp=-9000;"+(WAY==='rag'?'flags.drain=1;':''),'toll','roots');await h.sleep(800);await h.say();
 h.log('toll',await S());await h.shot('toll');
 await h.ev(()=>{const e=exits.find(e=>e.to==='roots');useExit(e)});await h.sleep(2200);await h.say();h.log('roots',await S());
 if(WAY==='bowl'){await h.ev(()=>{P.x=P.rx=12;P.y=P.ry=10;fov()});await h.talk('sorrelm',['Under']);h.log('bowl',await S());await h.sleep(600);await h.shot('bowl')}
 // the bear
 await h.ev(()=>{P.x=P.rx=26;P.y=P.ry=13;fov()});await h.sleep(500);await h.shot('bear');
 await h.ev(()=>{P.x=P.rx=28;P.y=P.ry=13;fov()});await h.sleep(2600);await h.shot('stand');await h.say();h.log('met',await S());
 if(WAY!=='alone'){await h.press('rtlimb','Take the other end');await h.sleep(1500);await h.shot('lift1');await h.sleep(1500);await h.shot('lift2');await h.sleep(2500);await h.say();h.log('lifted',await S());await h.shot('lift3');
   await h.talk('mossroot',[WAY==='rag'?'Go well':'Walk with us']);await h.sleep(900);h.log('moss',await S())}
 else{await h.ev(()=>{flags.rtT=clock-9100;rtTick()});await h.sleep(2500);await h.shot('alone1');await h.sleep(5000);await h.shot('alone2');h.log('alone',await S(),await h.ev(()=>npcs.filter(n=>!n.gone).map(n=>n.id).join()))}
 await h.ev(()=>{P.x=P.rx=37;P.y=P.ry=6;fov()});await h.sleep(600);await h.shot('wall');
 await h.ev(()=>{const e=exits.find(e=>e.to==='culvert');useExit(e)});await h.sleep(2200);await h.say();h.log('culvert',await S());await h.shot('culv');
 await h.ev(()=>{P.x=P.rx=10;P.y=P.ry=3;fov()});await h.sleep(600);await h.shot('drain0');
 const c=await h.press('rtdrain','Pull out the cloth');await h.sleep(900);await h.shot('drain1');h.log('pulled',await S());
 if(WAY!=='alone'){await h.press('rtdrain','Crawl through');await h.sleep(2600);await h.say();h.log('laundry',await S());await h.shot('laundry');
  await h.talk('rtsleep');await h.talk('rtsleep');
  await h.ev(()=>{const e=exits.find(e=>e.to==='keep');useExit(e)});await h.sleep(2300);await h.say();h.log('keep',await S(),await h.ev(()=>exits.map(e=>e.to+'@'+e.x+','+e.y).join(' ')));await h.shot('keep');
  await h.ev(()=>{const e=exits.find(e=>e.to==='toll');useExit(e)});await h.sleep(3200);await h.shot('in1');await h.say();await h.sleep(2500);await h.shot('in2');await h.say();await h.sleep(6000);await h.say();await h.sleep(3000);await h.say();h.log('inside',await S());await h.shot('in3')}
 h.log('END',await h.ev(()=>JSON.stringify((a=>({unruled:a.unruled,viol:a.violations&&a.violations.length}))(decorAudit()))));
},{max:110000});
