// the grass at the foot of houses: does it stay on the house when he walks? node foot.js
require('./H.js').run('foot',async h=>{await h.ev(()=>{BTL.on=true});await h.start('','town');await h.say([]);
 const B=await h.ev(()=>bldgs.map(b=>[b.n,b.x,b.y]));h.log(JSON.stringify(B));
 for(const n of[1,3])for(const d of[-4,4]){await h.ev(([b,d])=>{const q=freeNear(b[1]+d,b[2]+3)||[b[1]+d,b[2]+3];P.x=P.rx=q[0];P.y=P.ry=q[1];fov();$('toasts').style.display='none'},[B[n],d]);await h.sleep(1300);await h.shot(n+'_'+(d<0?'l':'r'))}
},{max:80000});
