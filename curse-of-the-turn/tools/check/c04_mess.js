const H=require('./H.js');
H.run('kp8',async h=>{await h.start("flags.tollSeen=1;flags.snag_down=1;flags.tut_battle=1;P.xp=-9000",'keep','west');await h.sleep(1500);await h.say();
 await h.ev(()=>{for(const m of mons.slice())if(!m.obj){m.dead=1}mons=mons.filter(m=>m.obj);P.x=P.rx=5;P.y=P.ry=17;fov();$('toasts').innerHTML=''});await h.sleep(800);await h.shot('door');
 await h.ev(()=>{travel={x:4,y:15}});await h.sleep(3500);h.log('in',await h.ev(()=>cur.id+' '+P.x+','+P.y));await h.say();await h.sleep(600);await h.shot('mess');
 await h.sleep(7000);await h.shot('tray');h.log('tray',await h.ev(()=>JSON.stringify({tp:KPS.tp,n:npcs.filter(n=>n.id==='kptray2').map(n=>[n.x,n.y])})));
 await h.talk('kpm4');await h.talk('kpm6');
 h.log('no words:',await h.ev(()=>[...new Set(props.concat(fprops).map(p=>p.kind).filter(k=>k&&!FL[k]))].join(',')),await h.ev(()=>JSON.stringify((a=>({u:a.unruled,v:a.violations&&a.violations.length}))(decorAudit()))));
 await h.ev(()=>{travel={x:9,y:7}});await h.sleep(3000);h.log('out',await h.ev(()=>cur.id+' '+P.x+','+P.y));
},{max:80000});
