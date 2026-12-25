const H=require('./H.js');
H.run('kp4',async h=>{await h.start("flags.tollSeen=1;flags.snag_down=1;flags.tut_battle=1;P.xp=-9000",'keep','west');await h.sleep(1500);await h.say();
 await h.ev(()=>{for(const m of mons.slice())if(!m.obj&&m.k!=='baron'){m.dead=1}mons=mons.filter(m=>m.obj||m.k==='baron');P.max=P.hp=400;P.x=P.rx=22;P.y=P.ry=11;fov();$('toasts').innerHTML=''});await h.sleep(900);await h.shot('hall');
 await h.ev(()=>{P.x=P.rx=18;P.y=P.ry=11;fov();wake()});await h.sleep(900);await h.say();await h.sleep(300);
 const st=()=>h.ev(()=>{const b=mons.find(m=>m.k==='baron');return JSON.stringify({b:b&&[b.x,b.y,b.hp,b.wound,b.awake],P:[P.x,P.y,P.hp],g:KPS.gate,cl:clock,dlg:!!dlg,combat})});
 h.log('start',await st());
 // push the gate from the south: it swings north at once
 await h.press('kpgate','Push it');await h.sleep(900);h.log('pushed',await st());await h.shot('swing');
 // put him on the north tile, and wait a turn: the gate comes back south, then north
 await h.ev(()=>{const b=mons.find(m=>m.k==='baron');b.x=b.rx=18;b.y=b.ry=9;b.tele=null;b.nt=clock+1000;P.x=P.rx=17;P.y=P.ry=9;P.nt=clock;fov()});
 for(let i=0;i<4;i++){await h.ev(()=>{const b=mons.find(m=>m.k==='baron');spend(100)});await h.sleep(500);await h.say();h.log('beat',i,await st())}
},{max:80000});
