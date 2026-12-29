// taking back a turn: the shutters, the rope and the brothers at Frostbell; the sled at Rimehollow
const H=require('./H.js'),{AFTER}=require('./c06_post.js');const part=process.argv[2]||'bell';
const B=AFTER+"flags.name='Rook';flags.win=flags.winDoor=1;qs.north=4;flags.rimeSeen=flags.letter=flags.sock=flags.yard=flags.gateSeen=flags.gateLine=flags.gateNear=flags.ridgeSeen=flags.ridgeWolves=flags.gateTube=flags.cone=1;P.lv=8;P.max=P.hp=66;inv.stoneMax=inv.stones=9;";
H.run('c06u_'+part,async h=>{
 if(part==='bell'){await h.start(B+"flags.rimeWon=flags.rimeNight=flags.bellSeen=flags.noviceSeen=flags.bellOnce=flags.priorMet=1;",'frostbell','start');await h.ev(()=>{P.x=P.rx=12;P.y=P.ry=7;fov()});await h.wait(()=>!!dlg,90);await h.say();await h.sleep(700);
  const st=()=>h.ev(()=>JSON.stringify([FB.sh,FB.rope,FB.pull,FB.rise,mons.filter(m=>!m.dead).map(m=>m.k+m.x+','+m.y),npcs.map(n=>n.def.id+n.x+','+n.y).join(' '),P.x,P.y,P.hp,inv.stones,combat]));
  await h.ev(()=>{P.x=P.rx=8;P.y=P.ry=3;fov()});h.log('0',await st());await h.ev(()=>{const p=props.find(p=>/^fbshut/.test(p.kind)&&p.tx===8);snap();fbProp(1);spend(100)});await h.sleep(1900);h.log('open',await st());await h.ev(()=>undo());await h.sleep(700);h.log('undone',await st());await h.shot('u');await h.ev(()=>undo());h.log('no more',await st())}
 else{await h.start(B+"qs.north=1;flags.gateSeen=0;",'rimehollow','start');await h.sleep(800);const st=()=>h.ev(()=>JSON.stringify([flags.sled,RIM.two,lamps.length,mons.filter(m=>!m.dead).length,(props.find(p=>p.kind==='rhsled')||{m3o:{}}).m3o.v]));h.log('0',await st());
  await h.ev(()=>{P.x=P.rx=RIM.sled[0];P.y=P.ry=RIM.sled[1]+1;fov();snap();rhTurn();spend(100)});await h.sleep(1500);h.log('on',await st());await h.ev(()=>undo());await h.sleep(300);h.log('undone',await st())}
},{max:45000});
