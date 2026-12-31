// what the cellar and its Keeper's room look like now
const H=require('./H.js');H.run('btsee',async h=>{await h.start('qs.mill=1','millhouse');await h.sleep(500);
 await h.ev(()=>{for(let i=0;i<9&&dlg;i++)closeDlg();const w=WINDINGS.cellar;flags.wind_cellar={runs:1,clears:1,hist:[]};windStart(w,{x:P.x,y:P.y-1,to:'cellar'})});await h.sleep(5000);await h.ev(()=>{for(const r of seen)r.fill(1);fov()});await h.sleep(400);await h.shot('f1');
 h.log(JSON.stringify(await h.ev(()=>[MW,MH,C3.active,!!(cur.rise),rmReady(),mons.map(m=>m.k+m.pack+'@'+m.x+','+m.y).join(' '),(()=>{const t=performance.now();const m=mons;loadMap(cur.id,'start');return Math.round(performance.now()-t)})()])));
 await h.ev(()=>{WND.fl=4;goMap(windKeeper(WINDINGS.cellar),'start','stairs')});await h.sleep(3500);await h.ev(()=>{for(const r of seen)r.fill(1);fov()});await h.sleep(300);await h.shot('k');h.log(await h.ev(()=>[MW,MH]+' '+cur.rows.join('\n')))},{max:60000});
