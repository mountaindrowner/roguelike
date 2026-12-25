const H=require('./H.js');const FAST=process.argv[2]==='fast';
// friends in the party: Grell holds the far end as a follower; then the well, with two followers standing by
const PRE=(FAST?"try{localStorage.setItem('cott_fast','1')}catch(e){};QFAST=true;":"")+"P.xp=-9000;flags.tollSeen=1;flags.snag_down=1;flags.baron_down=1;flags.hourstone=1;flags.hour_home=1;flags.grub_awake=1;flags.hm=2;qs.line=4;flags.watch=3;flags.pip_done=1;flags.met_ashlow=1;flags.grellFreed=1;flags.lnBath=1;clock=(18*60+20-360)*100;nextTick=clock+100;";
H.run('ln7'+(FAST?'f':''),async h=>{await h.start(PRE,'town','start');await h.sleep(1200);await h.say();
 await h.ev(()=>{qs.main=12;joinParty('grell');joinParty('pip');for(const q of party)q.xp=-9000;loadMap('town',[18,18]);questTick()});await h.sleep(1500);await h.say();await h.clean();
 h.log('party',await h.ev(()=>JSON.stringify(party.map(q=>[q.name,q.cid,q.x,q.y]))));
 await h.ev(()=>{talkTo(npcs.find(n=>n.id==='lnnell'))});await h.sleep(500);
 h.log('nell',await h.ev(()=>document.querySelector('#dlg').innerText.replace(/\n+/g,' | ').slice(0,300)));
 const pick=async re=>{await h.ev(r=>{finishType();const b=[...document.querySelectorAll('#dlgO .dopt')].find(b=>new RegExp(r).test(b.textContent));b&&b.click()},re);await h.sleep(900)};
 await pick('Grell');h.log(' ',await h.ev(()=>dlg?document.querySelector('#dlg').innerText.replace(/\n+/g,' | ').slice(0,200):null));
 await pick('Goodbye');await h.sleep(400);await h.ev(()=>{talkTo(npcs.find(n=>n.id==='lnnell'))});await h.sleep(600);h.log(' ',await h.ev(()=>dlg?document.querySelector('#dlg').innerText.replace(/\n+/g,' | ').slice(0,200):null));
 await pick('Sit down');await h.wait(()=>cutscene==='ln'&&dlg,80);
 for(let i=0;i<14;i++){await h.sleep(1500);const t=await h.ev(()=>dlg?document.querySelector('#dlg').innerText.replace(/\n+/g,' | ').slice(0,60):null);if(!t)break;if(i===3||i===6)await h.shot('show'+i);await h.ev(()=>{finishType();const b=[...document.querySelectorAll('#dlgO .dopt')][0];b&&b.click()})}
 await h.sleep(1500);h.log('show',await h.ev(()=>JSON.stringify({show:flags.lnShow,lamp:flags.lnLamp,cs:cutscene,sc:flags.scenery,hold:!!npcs.find(n=>n.id==='lnhold'),party:party.map(q=>[q.cid||'me',q.x,q.y])})));
 await h.clean();await h.shot('aftershow');
 await h.ev(()=>{const t=npcs.find(n=>n.id==='tess');P.x=P.rx=t.x;P.y=P.ry=t.y+1;fov();talkTo(t)});await h.sleep(500);await pick('Go with her');await h.wait(()=>cutscene==='lw'&&dlg,80);
 for(let i=0;i<27;i++){await h.sleep(i===13||i===14||i===15?2600:1100);const t=await h.ev(()=>dlg?document.querySelector('#dlg').innerText.replace(/\n+/g,' | ').slice(0,60):null);if(!t)break;if([1,6,13,16].includes(i))await h.shot('well'+i);await h.ev(()=>{finishType();const b=[...document.querySelectorAll('#dlgO .dopt')][0];b&&b.click()})}
 await h.sleep(4800);await h.shot('card');await h.ev(()=>{const b=document.querySelector('#contB');b&&b.click()});await h.sleep(600);await h.clean();await h.shot('end');
 h.log('END',await h.ev(()=>JSON.stringify({fd:flags.feast_done,ht:flags.hour_taken,party:party.map(q=>[q.cid||'me',q.x,q.y]),a:(a=>({u:a.unruled,v:a.violations&&a.violations.length}))(decorAudit())})));
},{max:112000});
