const H=require('./H.js');
const PRE="P.xp=-9000;flags.tollSeen=1;flags.snag_down=1;flags.baron_down=1;flags.hourstone=1;flags.hour_home=1;flags.grub_awake=1;flags.hm=2;qs.line=4;flags.watch=3;flags.pip_done=1;flags.met_ashlow=1;flags.lnBath=1;clock=(19*60+30-360)*100;nextTick=clock+100;";
H.run('ln6',async h=>{await h.start(PRE,'town','start');await h.sleep(1200);await h.say();await h.ev(()=>{qs.main=12;questTick();P.x=P.rx=18;P.y=P.ry=17;fov()});await h.sleep(500);
 await h.ev(()=>{clock=(19*60+41-360)*100;nextTick=clock+100});await h.wait(()=>flags.lnShow,40);await h.sleep(1500);await h.clean();await h.shot('onspot');
 h.log('onspot',await h.ev(()=>JSON.stringify({m:hhmm(),miss:flags.lnMissed,pm:LNS.pm,sc:flags.scenery,q:qs.main})));
 // old saves: the feast was already had under the old build
 await h.ev(()=>{flags.lnBath=0;flags.lnShow=0;flags.lnMissed=0;flags.scenery=0;flags.feast_done=1;flags.portal=1;qs.main=14;autoSave();loadGame()});await h.sleep(2500);await h.say();await h.clean();
 await h.ev(()=>{P.x=P.rx=19;P.y=P.ry=13;fov()});await h.sleep(800);await h.shot('oldsave');
 h.log('old',await h.ev(()=>JSON.stringify({q:(s=>typeof s.t==='function'?s.t():s.t)(QUESTS.main.st[qs.main]),ln:npcs.filter(n=>/^l[nw]/.test(n.id)).map(n=>n.id).join(' '),props:props.filter(p=>/^l[nw]/.test(p.kind)).length,well:FL.well.d().slice(0,80),a:(a=>({u:a.unruled,v:a.violations&&a.violations.length}))(decorAudit())})));
 const g=await h.talk('grub');const t=await h.talk('tess',['Goodbye']);const n=await h.talk('lwnell');h.log('talk',JSON.stringify([g,t,n]).slice(0,500));h.log('mig',await h.ev(()=>JSON.stringify({ht:flags.hour_taken,flats:props.filter(p=>p.kind==='lnflat').length})));
 // an old save with the stone home but no feast yet: the king offers the reward on the next talk
 await h.ev(()=>{flags.feast_done=0;flags.hour_taken=0;flags.gcake=0;flags.portal=0;qs.main=12;questTick();autoSave();loadGame()});await h.sleep(2500);await h.say();
 h.log('q12',await h.ev(()=>(s=>typeof s.t==='function'?s.t():s.t)(QUESTS.main.st[qs.main])));
 const g2=await h.talk('grub',['A bath']);h.log('grub2',JSON.stringify(g2).slice(0,300));await h.sleep(3000);
 h.log('bath',await h.ev(()=>JSON.stringify({b:flags.lnBath,m:hhmm(),map:cur.id,show:flags.lnShow,at:flags.lnAt%1440,pups:npcs.filter(n=>/^lnp/.test(n.id)).length})));
},{max:100000});
