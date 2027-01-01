// what he sees while he chooses, in every ground: node bt_cmd.js <arena,arena> [friends] ; W=seconds
const[,,AS='meadow',FR='']=process.argv;require('./H.js').run('btc',async h=>{await h.ev(()=>{BTL.on=true});await h.start("",'road');
 for(const a of AS.split(',')){await h.ev(([A,F])=>{if(BTL.st)btClose();state='play';dlg=null;btParty('fighter',F==='friends');flags.bt_line=flags.bt_twelve=1;clock=60000;const L=['rat','spider','spitrat','roach'].map(k=>spawn(k,9,9,false));btStage({arena:A,foes:L,first:'hero',done(){}});btFight()},[a,FR]);await h.wait(()=>btU.mode==='menu'&&!!btU.ask,90);await h.sleep(1800);await h.shot(a+(process.env.PHONE||''));}
},{max:85000,ctx:process.env.PHONE?{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true}:undefined});
