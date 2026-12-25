const H=require('./H.js');const WAY=process.argv[2]||'home';
H.run('kp9'+WAY,async h=>{await h.start("flags.tollSeen=1;flags.snag_down=1;flags.tut_battle=1;P.xp=-9000;flags.baron_met=1;flags.baron_down=1;flags.verekStill=1;flags.hourstone=1;"+(WAY==='home'?"flags.grellLetter=1;flags.grellFreed=1;flags.grellHome=1;":WAY==='join'?"flags.grellLetter=1;flags.grellFreed=1;joinParty('grell');":""),'keep','west');await h.sleep(1500);await h.say();
 h.log('keep',await h.ev(()=>JSON.stringify({npcs:npcs.map(n=>n.id+'@'+n.x+','+n.y),mons:mons.filter(m=>!m.obj).length})));
 await h.talk('kpguard');await h.sleep(300);await h.talk('kpguard');await h.shot('guard');
 await h.talk('kpcapt',['There is a man in your cell.']);await h.talk('kpcapt');
 h.log('word',await h.ev(()=>JSON.stringify({w:flags.grellWord,r:flags.rosterT})));
 await h.go('toll','inside');await h.sleep(1800);const a=await h.say();await h.sleep(400);
 if(WAY==='home'){await h.talk('grellbox');await h.talk('grellbox')}
 await h.ev(()=>{P.x=P.rx=11;P.y=P.ry=12;fov()});await h.sleep(700);await h.shot('box');
 h.log('END',await h.ev(()=>JSON.stringify({box:flags.grellBox,npcs:npcs.filter(n=>/grell/.test(n.id)).map(n=>n.id+'@'+n.x+','+n.y),a:(a=>({u:a.unruled,v:a.violations&&a.violations.length}))(decorAudit())})));
},{max:80000});
