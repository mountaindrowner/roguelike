// node c12_supper_misc.js : the held key, companions present, frame rate here against Heartfall, clutter rules in the clock room
const H=require('./H.js'),{B,AT,at,kit}=require('./c12_supper_lib.js');
H.run('c12smisc',async h=>{const K=kit(h),{ev}=h;await h.start(B+AT.homed+'flags.sppIn=1;'+at(9),'clockroom','start');await h.sleep(500);await ev(()=>{c6Hide();dlg=null;cutscene='c6';sppShow()});await h.say([],6);await h.wait(()=>!!SPP.file,40);
 h.log('space held right down',await ev(()=>{const F=SPP.file;F.key=1;let n=0;while(!F.rough&&n<300){sppFileF(1/60);n++}F.key=0;return[n/60+'s',F.rough,SPP.L.sc.length].join()}));
 h.log('decor clockroom',await ev(()=>{const d=decorAudit();return JSON.stringify([d.placed,d.unruled,d.violations])}));
 const fps=()=>ev(()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;if(performance.now()-t>4000)r((n/4).toFixed(1));else requestAnimationFrame(f)};requestAnimationFrame(f)}));
 for(const[nm,s,hr,m,p]of[['heartfall','',12,'heartfall','start'],['town before the hour',AT.homed,12,'town','well'],['town after',AT.reset,12,'town','well'],['town, supper',AT.mark,19.6,'town','well'],['the inn table',AT.stew,20.5,'inn','start'],['town in chapter one, by this build','X',12,'town','well']]){await h.start((s==='X'?'flags.tut_battle=1;':B+s+'flags.sppIn=1;')+at(hr),m,p);await h.sleep(1500);await ev(()=>{if(dlg)closeDlg()});h.log('fps',nm,await ev(()=>cur.id),await fps())}
},{max:90000});
