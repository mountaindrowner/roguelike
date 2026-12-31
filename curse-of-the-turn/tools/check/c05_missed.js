const H=require('./H.js');
// the show starts without him: he takes the bath and then stays away
const PRE="P.xp=-9000;flags.tollSeen=1;flags.snag_down=1;flags.baron_down=1;flags.hourstone=1;flags.hour_home=1;flags.grub_awake=1;flags.hm=2;qs.line=4;flags.watch=3;flags.pip_done=1;flags.met_ashlow=1;flags.lnBath=1;clock=(19*60+30-360)*100;nextTick=clock+100;";
H.run('ln5',async h=>{await h.start(PRE,'town','start');await h.sleep(1200);await h.say();await h.ev(()=>{qs.main=12;questTick()});
 h.log('before',await h.ev(()=>JSON.stringify({m:hhmm(),show:flags.lnShow,q:(s=>typeof s.t==='function'?s.t():s.t)(QUESTS.main.st[qs.main])})));
 // in Nell's house: the cupboards have no doors
 await h.go('nellhouse','start');await h.sleep(900);await h.clean();await h.shot('cupboards');
 h.log('doors',await h.ev(()=>props.filter(p=>p.kind==='pdoor').length));
 await h.ev(()=>{clock=(19*60+50-360)*100;nextTick=clock+100});
 await h.go('town','nell');await h.sleep(1800);await h.say();await h.clean();
 await h.ev(()=>{P.x=P.rx=18;P.y=P.ry=16;fov()});await h.sleep(1500);await h.shot('going');
 h.log('found',await h.ev(()=>JSON.stringify({m:hhmm(),show:flags.lnShow,miss:flags.lnMissed,sc:flags.scenery,pm:LNS.pm,pups:npcs.filter(n=>/^lnp/.test(n.id)).length,hold:!!npcs.find(n=>n.id==='lnhold'),q:[qs.main,(s=>typeof s.t==='function'?s.t():s.t)(QUESTS.main.st[qs.main])]})));
 const a=await h.talk('lnnell');h.log('nell',JSON.stringify(a));
 h.log('lamp',await h.ev(()=>JSON.stringify({lamp:flags.lnLamp,sea:(p=>p&&p.m3o.v)(props.find(p=>p.kind==='lnsea')),a:(a=>({u:a.unruled,v:a.violations&&a.violations.length}))(decorAudit())})));
 // and on the spot, at 19:40, when he is standing in the town
 await h.ev(()=>{flags.lnShow=0;flags.lnMissed=0;flags.lnLamp=0;flags.scenery=0;clock=(19*60+38-360)*100;nextTick=clock+100;loadMap('town','start')});await h.sleep(800);await h.say();
 await h.clean();for(let i=0;i<6&&!await h.ev(()=>flags.lnShow);i++){await h.key(' ',1,500);await h.sleep(300)}await h.wait(()=>flags.lnShow,60);h.log('onspot',await h.ev(()=>JSON.stringify({m:hhmm(),miss:flags.lnMissed,pm:LNS.pm})));
},{max:100000});
