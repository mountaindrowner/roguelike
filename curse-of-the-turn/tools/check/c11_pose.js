// node c11_pose.js "name:js" ... : Rauth, held in one pose after another
const H=require('./H.js'),{B}=require('./c11_lib.js');
H.run('c11p',async h=>{await h.start(B+"flags.bw=1;flags.bwEat=1;flags.drake='off';flags.hook=1;qs.ember=6;qs.crown=6;flags.lookdown=1;flags.lip=1;flags.fork=1;flags.hf=1;flags.hftalk=1;flags.c11end=1;",'heartfall','bowl');await h.sleep(900);await h.ev(()=>{if(dlg)closeDlg();c6Hide();cutscene=null;C6.cam=null});await h.clean();
 for(const a of process.argv.slice(2)){const i=a.indexOf(':');await h.ev(j=>{hrtPose0();(0,eval)(j)},a.slice(i+1));await h.sleep(1500);await h.shot(a.slice(0,i))}},{max:60000});
