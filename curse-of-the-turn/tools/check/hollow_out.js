// out of the Hollow: walks up the way to the road and on to the cart; comes back later; loads a save made in the middle. node hollow_out.js
const H=require('./H.js');H.run('hout',async h=>{const{p,ev}=h;const st=()=>ev(()=>JSON.stringify([cur.id,P.x,P.y,flags.tut,cutscene,HLW.on,JX.hold||0,+CSC.rain.toFixed(1),(tutText()||'').slice(0,30),goalPoint()&&goalPoint().label]));
 await ev(()=>{localStorage.cott_gx='1'});await p.reload();await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title');
 await ev(()=>{hideTitle();startChapter('Wren','grell')});await p.waitForFunction(()=>HLW.on&&HLW.t>2.2,null,{timeout:20000});await p.mouse.click(300,300);h.log('hurried on: asking',await p.waitForFunction(()=>!!dlg,null,{timeout:3000}).then(()=>true,()=>false));
 await h.say(['finger']);await h.wait(()=>!!dlg);await h.say();h.log('awake',await st());await h.sleep(1500);await h.shot('up');
 await ev(()=>startTravel(23,4));await h.wait(()=>P.y<8,150);await h.shot('way');await ev(()=>startTravel(17,0));await h.wait(()=>cur.id==='road',150);await h.sleep(1800);h.log('road',await st());await h.shot('road');
 await ev(()=>startTravel(14,26));await h.wait(()=>flags.tut===2,120);h.log('cart',await st());
 // a save made in the Hollow before he had walked out, and one made after everything
 await ev(()=>{combat=false;CSC.fight=null;flags.tut=1;loadMap('hollow','start');autoSave()});await h.sleep(500);await ev(()=>loadGame());await h.sleep(1200);h.log('saved in the hollow',await st());
 await ev(()=>{flags.tut=7;flags.tut_done=1;loadMap('road','south')});await h.sleep(900);h.log('later',await st());await ev(()=>{lastAct=0;act(0,1)});await h.sleep(300);await ev(()=>{lastAct=0;act(0,1)});await h.wait(()=>cur.id==='hollow',40);await h.sleep(900);await ev(()=>{P.x=P.rx=19;P.y=P.ry=16;fov()});await h.sleep(1200);h.log('back',await st());await h.shot('back');
 const s=await ev(()=>{const a=[];for(let Y=60;Y<700;Y+=3)for(let X=10;X<1270;X+=3){const r=pickRef(X,Y);if(r&&r.t==='prop'){const k=r.o.kind;(FL[k]||FL[k.replace(/^g_/,'')])||a.push(k)}}return[...new Set(a)]});h.log('things with nothing to say',JSON.stringify(s));
 h.log('decor',await ev(()=>{const d=decorAudit();return JSON.stringify([d.placed,d.unruled,d.violations])}));
},{max:80000,quiet:1});
