// the two lines on the floor: choosing with friends, a blow gathering on one line, nobody in front, and a phone. node bt_floor.js
const PH=process.env.PHONE;require('./H.js').run('fl'+(PH?'p':''),async h=>{await h.ev(()=>{BTL.on=true});await h.start('','road');
 await h.ev(()=>{$('toasts').style.display='none';btParty('fighter',true);party.forEach(p=>{p.hp=p.max});flags.bt_line=1;flags.bt_sp=1;state='play';dlg=null;clock=60000;const L=['rat','rat','spitrat','roach'].map(k=>spawn(k,P.x+2,P.y));btStage({arena:'cellar',foes:L,first:'hero',done:()=>{}});btFight().catch(e=>{window.__err=e})});
 await h.wait(()=>BTL.st&&BTL.st.phase==='choose',30000);await h.sleep(1600);await h.shot('choose');
 await h.ev(()=>{const m=btFoes()[0];m.next={k:'quake',row:0};m.wind={k:'quake',max:2,hold:2}});await h.sleep(700);await h.shot('gather');
 await h.ev(()=>{const m=btFoes()[0];m.wind=null;m.next={k:'bite',h:party[0]};let c=0;for(const p of party){p.bt.r=1;p.bt.c=c++;[p.bt.hx,p.bt.hy]=BTHL[1][p.bt.c];btGo(p,[p.bt.hx,p.bt.hy],.2,{keep:1})}});await h.sleep(1200);await h.shot('empty');
},Object.assign({max:80000},PH?{ctx:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}:{}));
