// node c11_look.js map spawn "flags js" [x,y ...]: stand here and there, and look (TURN=1|2|3 for the other sides)
const H=require('./H.js'),{B}=require('./c11_lib.js');const[,,m,at,js,...pts]=process.argv;
H.run('c11l'+(process.env.TURN||'')+'_'+m,async h=>{await h.start(B+(js||''),m,at);await h.sleep(900);await h.ev(()=>{if(dlg)closeDlg();c6Hide();cutscene=null;C6.cam=null});await h.clean();
 if(!pts.length)await h.shot('0');for(const q of pts){const[x,y]=q.split(',').map(Number);await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov()},[x,y]);await h.sleep(1300);await h.shot(q.replace(',','_'))}
 h.log(await h.ev(()=>JSON.stringify([ostReq,OST_PLACE[cur.id],decorAudit().unruled,decorAudit().violations.length])),'fps',await h.ev(()=>new Promise(r=>{let n=0;const t=performance.now();const f=()=>{n++;performance.now()-t>1500?r(Math.round(n/1.5)):requestAnimationFrame(f)};f()})))},{max:60000});
