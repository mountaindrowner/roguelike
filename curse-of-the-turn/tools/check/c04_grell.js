const H=require('./H.js');const WAY=process.argv[2]||'join';
H.run('kp3'+WAY,async h=>{await h.start("flags.tollSeen=1;flags.snag_down=1;flags.tut_battle=1;P.xp=-9000;flags.hand='grell'",'keep','west');await h.sleep(1500);await h.say();
 await h.ev(()=>{for(const m of mons)if(!m.obj){m.dead=1}mons=mons.filter(m=>m.obj);P.x=P.rx=8;P.y=P.ry=22;fov();$('toasts').innerHTML=''});await h.sleep(800);
 h.log('voice',await h.ev(()=>dlg?document.querySelector('#dlg').innerText.slice(0,80):'none'));await h.shot('a');await h.say();
 await h.ev(()=>{P.x=P.rx=8;P.y=P.ry=24;fov()});await h.sleep(300);
 await h.press('kpgrille','Speak through the bars');await h.sleep(400);await h.say(['One sheet.']);await h.sleep(600);await h.shot('b');await h.say();await h.sleep(500);
 h.log('after letter',await h.ev(()=>JSON.stringify({l:flags.grellLetter,q:Q('grell'),dlg:!!dlg})));
 if(WAY==='later'){h.log('END later');return}
 await h.press('kpgrille','Break the lock');await h.sleep(2600);await h.shot('c');
 h.log('freed',await h.ev(()=>JSON.stringify({f:flags.grellFreed,g:npcs.filter(n=>n.id==='grell').map(n=>[n.x,n.y]),cs:cutscene,open:map[25][8]})));
 await h.talk('grell',[WAY==='join'?'Walk with us':'Go home, to the ferry']);await h.sleep(WAY==='join'?900:9000);
 h.log('END',await h.ev(()=>JSON.stringify({party:party.length,home:flags.grellHome,q:Q('grell'),g:npcs.filter(n=>n.id==='grell'&&!n.gone).map(n=>[n.x,n.y]),a:(a=>({u:a.unruled,v:a.violations&&a.violations.length}))(decorAudit())})));await h.shot('d');
},{max:80000});
