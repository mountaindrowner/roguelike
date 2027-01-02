// the phone's graphics chip, in four states, on the opening road and in its first fight. node chipgone.js ok|pen|gone|back|late
// gone: taken away for good on the road; back: taken away, and a new one is given; late: taken away in the fight
const how=process.argv[2]||'ok';if(how!=='pen')process.env.GX='1';
require('./H.js').run('chip_'+how,async h=>{const st=()=>h.ev(()=>JSON.stringify({map:cur.id,gx:GX.on,b3:B3.ok,lost:B3.lost|0,tries:B3.tries|0,owed:B3.owed||0,mesh:B3.mesh.size,ready:typeof b3Ready==='function'?b3Ready():'',err:GX.errs}));
 await h.ev(()=>{hideTitle();startChapter('Wren','grell');flags.cart=1;flags.tut=1;flags.prologue=0;flags.hollow_done=1;cutscene=null;loadMap('road',[10,25])});await h.sleep(1500);await h.say([]);h.log('road',await st());await h.shot('a');
 const lose=no=>h.ev(no=>{if(no){const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k){return/webgl/.test(k)?null:g.apply(this,arguments)}}B3.gl.getExtension('WEBGL_lose_context').loseContext()},no);
 if(how==='gone'||how==='back'){await lose(how==='gone');await h.sleep(2500);h.log('lost',await st());await h.shot('b')}
 await h.ev(()=>{travel=null});await h.p.keyboard.down('ArrowRight');await h.wait(()=>BTF.on||!canAct(),60);await h.p.keyboard.up('ArrowRight');await h.wait(()=>!!BTL.st&&!!btU.ask,300);await h.sleep(600);h.log('fight',await st());await h.shot('c');
 if(how==='late'){await lose(0);await h.sleep(2500);h.log('lost in the fight',await st());await h.shot('d')}
},{max:100000,ctx:{viewport:{width:390,height:736},deviceScaleFactor:3,isMobile:true,hasTouch:true}});
