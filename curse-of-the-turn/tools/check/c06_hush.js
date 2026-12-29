const H=require('./H.js'),{AFTER}=require('./c06_post.js');
H.run('c06h',async h=>{await h.start(AFTER+"flags.win=flags.winDoor=1;qs.north=1;",'hushpine','start');await h.sleep(1200);await h.say();await h.shot('0');
 const at=async(x,y,n)=>{await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;travel=null;fov()},[x,y]);await h.sleep(800);await h.shot(n);await h.say()};
 h.log(await h.ev(()=>$('toasts').innerText));
 await at(14,26,'1');await at(22,24,'2');await at(35,21,'3');h.log(await h.ev(()=>flags.mitt));await at(24,13,'4');await at(20,10,'5');await at(14,8,'6');await at(23,4,'7');
 h.log(await h.ev(()=>JSON.stringify([flags.mitt,flags.hpDen,Q('north'),decorAudit()])));
 // can he walk it?
 h.log('reach',await h.ev(()=>{const d=bfs(28,1);return d[25][9]}));
},{max:60000});
