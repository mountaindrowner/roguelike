// catches a person standing on no row at all, as Emberstead's evening goes by: node npc_row.js [map] [spawn]
const H=require('./H.js'),L=require('./c10_lib.js');
H.run('row',async h=>{await h.start(typeof L.B==='string'?L.B+(L.AT&&L.AT.ember||''):'flags.hour=1','town','start');await h.ev(m=>{loadMap(m,Object.keys(MAPS[m].spawns)[0]);cutscene=null;window._bad={};const f=()=>{for(const n of npcs)if(!vis[n.y])_bad[n.id+':'+cur.id]=[n.x,n.y,MH,npcs.length];requestAnimationFrame(f)};f()},process.argv[2]||'ember');
 for(let i=0;i<10;i++){await h.sleep(4000);await h.ev(()=>{clock+=9000;if(dlg)closeDlg();if(typeof EB!=='undefined'){EB.lot=(EB.lot||0)+5}})}h.log(await h.ev(()=>JSON.stringify([cur.id,_bad])))},{max:60000});
