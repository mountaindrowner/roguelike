const H=require('./H.js');const PH=process.argv[2]==='phone';
const PRE="P.xp=-9000;flags.tollSeen=1;flags.snag_down=1;flags.baron_down=1;flags.hourstone=1;flags.hour_home=1;flags.grub_awake=1;flags.hm=2;qs.line=4;flags.watch=3;flags.pip_done=1;flags.met_ashlow=1;flags.lnBath=1;flags.scenery='tobin';flags.lnShow=1;flags.lnLamp=1;clock=(19*60+20-360)*100;nextTick=clock+100;";
H.run('ln4'+(PH?'p':''),async h=>{await h.start(PRE,'town','start');await h.sleep(1200);await h.say();await h.ev(()=>{qs.main=13;questTick();ms('ashhouse').seen=1});
 await h.ev(()=>{const t=npcs.find(n=>n.id==='tess');P.x=P.rx=t.x;P.y=P.ry=t.y+1;fov()});await h.sleep(600);await h.clean();await h.shot('tess');
 await h.ev(()=>{talkTo(npcs.find(n=>n.id==='tess'))});await h.sleep(400);
 h.log('tess',await h.ev(()=>document.querySelector('#dlg').innerText.replace(/\n+/g,' | ').slice(0,200)));
 await h.ev(()=>{const b=[...document.querySelectorAll('#dlgO .dopt')].find(b=>/Go with her/.test(b.textContent));b&&b.click()});
 await h.wait(()=>cutscene==='lw'&&dlg,100);
 for(let i=0;i<24;i++){await h.sleep([3,12,13,14,15].includes(i)?3200:1700);const t=await h.ev(()=>dlg?document.querySelector('#dlg').innerText.replace(/\n+/g,' | ').slice(0,110):null);if(!t)break;h.log(' ',i,t);if([0,1,3,4,5,7,8,9,12,13,14,15,17,19].includes(i))await h.shot('s'+i);await h.ev(()=>{finishType();const b=[...document.querySelectorAll('#dlgO .dopt')][0];b&&b.click()})}
 await h.sleep(2600);await h.shot('card');
 h.log('card',await h.ev(()=>document.querySelector('#endBox').innerText.replace(/\n+/g,' | ').slice(0,300)));
 await h.ev(()=>{const b=document.querySelector('#contB');b&&b.click()});await h.sleep(500);
 await h.ev(()=>{autoSave();loadGame()});await h.sleep(2500);await h.say();await h.clean();await h.ev(()=>{P.x=P.rx=19;P.y=P.ry=13;fov()});await h.sleep(900);await h.shot('after');
 await h.ev(()=>{P.x=P.rx=27;P.y=P.ry=22;fov()});await h.sleep(900);await h.shot('street');
 const a=await h.talk('lwnell');const b=await h.talk('lncar1');const c=await h.talk('bootgirl');h.log('talks',JSON.stringify([a,b,c]).slice(0,400));
 h.log('END',await h.ev(()=>JSON.stringify({fd:flags.feast_done,ht:flags.hour_taken,portal:flags.portal,q:[qs.main,(s=>typeof s.t==='function'?s.t():s.t)(QUESTS.main.st[qs.main])],n:npcs.filter(n=>/^l[nw]|bootgirl|tess|grub|nettle/.test(n.id)).map(n=>n.id+'@'+n.x+','+n.y).join(' '),a:(a=>({u:a.unruled,v:a.violations&&a.violations.length}))(decorAudit())})));
},{max:112000,ctx:PH?{viewport:{width:390,height:780},deviceScaleFactor:2,isMobile:true,hasTouch:true}:undefined});
