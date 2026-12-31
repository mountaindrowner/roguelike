// node c12_core.js : every step of the chapter's quest, one after another, and where it points
const H=require('./H.js'),{B,AT}=require('./c12_lib.js');
H.run('c12_core',async h=>{for(const[k,m]of[['','heartfall'],['case','heartfall'],['reset','town'],['stew','inn']]){await h.start(B+(k?AT[k]:''),m,'start');await h.sleep(900);h.log(k||'start',await h.ev(()=>JSON.stringify([cur.id,qs.crown,qs.home,mainGoal(),$('quest').textContent,homKeep(),nthKeep().map(k=>k[0]),npcs.length])));}},{max:60000});
