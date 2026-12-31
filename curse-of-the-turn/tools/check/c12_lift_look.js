// node c12_lift_look.js map spawn "flags js" [x,y ...]: stand here and there from the end of C12.1, and look (TURN=1|2|3 for the other sides)
const H=require('./H.js'),{B,AT}=require('./c12_lib.js');const[,,m,at,js,...pts]=process.argv;
const o={max:70000};if(process.env.VP){const[w,h]=process.env.VP.split('x').map(Number);o.ctx={viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2}}
H.run('c12ll'+(process.env.TURN||'')+(process.env.VP||'')+'_'+m,async h=>{await h.start(B+AT[process.env.AT||'names']+(js||''),m,at);await h.sleep(900);await h.ev(()=>{for(let i=0;i<9&&dlg;i++)closeDlg();c6Hide();cutscene=null;C6.cam=null});await h.clean();
 if(!pts.length)await h.shot('0');for(const q of pts){const[x,y]=q.split(',').map(Number);await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov()},[x,y]);await h.sleep(1300);await h.clean();await h.shot(q.replace(',','_'))}
 h.log(await h.ev(()=>JSON.stringify([cur.id,P.x,P.y,ostReq,OST_PLACE[cur.id],decorAudit().unruled,decorAudit().violations])),'fps',await h.ev(()=>new Promise(r=>{let n=0;const t=performance.now();const f=()=>{n++;performance.now()-t>1500?r(Math.round(n/1.5)):requestAnimationFrame(f)};f()})))},o);
