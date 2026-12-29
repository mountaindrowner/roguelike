// the choice after the fight at the gate: leave the sled, or take it; and the road east
const H=require('./H.js'),{AFTER}=require('./c06_post.js');const part=process.argv[2]||'leave';
H.run('c06sl_'+part,async h=>{
 await h.start(AFTER+"flags.win=flags.winDoor=1;qs.north=2;flags.rimeSeen=flags.rimeWon=1;flags.sled='on';clock+=60000;P.lv=7;P.max=P.hp=58;",'rimehollow','start');
 await h.ev(()=>{P.x=P.rx=25;P.y=P.ry=24;fov()});await h.sleep(900);await h.shot('gate');
 const st=()=>h.ev(()=>JSON.stringify({sled:flags.sled,w:mons.filter(m=>m.k==='rwolf'&&!m.dead).length,combat,gear:inv.gear,here:props.some(p=>p.kind==='rhsled'),t:$('toasts').innerText}));
 h.log(await h.press('rhsled',part==='leave'?'Leave':'Take it'));await h.sleep(700);h.log(await h.say(),await st());await h.shot('after');
 await h.go('hushpine','north');await h.sleep(300);await h.ev(()=>{clock+=70000});await h.go('rimehollow','start');await h.sleep(900);h.log('back:',await st());await h.shot('back');
 if(part==='leave'){await h.ev(()=>{clock+=60*8*100;P.x=P.rx=48;P.y=P.ry=11;fov()});await h.sleep(500);await h.key('ArrowRight');await h.sleep(300);await h.key('ArrowRight');await h.sleep(300);await h.key('ArrowRight');await h.sleep(600);h.log('east:',await h.say(),await h.ev(()=>JSON.stringify([cur.id,P.x,P.y,hhmm(),$('toasts').innerText])));await h.shot('east')}
},{max:60000});
