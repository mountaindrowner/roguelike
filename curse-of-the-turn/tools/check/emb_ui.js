// the emblems where they live outside a fight: the path screen and the jobs page. node emb_ui.js <w> <h>
const[,,W='1280',H='720']=process.argv;require('./H.js').run('embu'+W,async h=>{await h.ev(()=>{audio();showCreate()});await h.sleep(3500);await h.shot('path')},{max:40000,ctx:+W<1000?{viewport:{width:+W,height:+H},deviceScaleFactor:2,isMobile:true,hasTouch:true}:undefined});
