// node c10_look.js map spawn "flags js" [x,y ...]: stand here and there, and look
const H=require('./H.js');const[,,m,at,js,...pts]=process.argv;
H.run('c10l'+(process.env.TURN||'')+'_'+m,async h=>{await h.start('flags.c7end=1;flags.c8end=1;flags.west=1;flags.berenIn=1;flags.outT=-1e9;qs.west=8;qs.hours=0;flags.c9end=1;flags.emb=1;qs.ember=0;'+(js||''),m,at);await h.sleep(900);await h.say([]);await h.clean();
 if(!pts.length)await h.shot('0');for(const q of pts){const[x,y]=q.split(',').map(Number);await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov()},[x,y]);await h.sleep(1300);await h.shot(q.replace(',','_'))}
 h.log('fps',await h.ev(()=>new Promise(r=>{let n=0;const t=performance.now();const f=()=>{n++;performance.now()-t>1500?r(Math.round(n/1.5)):requestAnimationFrame(f)};f()})))},{max:60000});
