// the lens: 30 out of doors, 45 in a dungeon, its own in a fight, and 45 again after. node bt_lens.js
require('./H.js').run('lens',async h=>{await h.ev(()=>{BTL.on=true});await h.start('','road');const L=()=>h.ev(()=>[cur.id,C3.pit==null?'own':Math.round(C3.pit*57.2958),!!btHere()].join(' '));await h.sleep(800);h.log(await L());
 await h.ev(()=>{btParty('fighter',true);flags.bt_line=flags.bt_sp=1;const w=btDown();WND=btKnot('cellar',1);btKeep();loadMap(windFloor(w,1),'start');BTW.calm=1e9;dlg&&closeDlg();mons=[]});await h.sleep(1500);h.log(await L());
 await h.ev(()=>{const f=['rat'].map(k=>spawn(k,9,9,false));btStage({arena:'cellar',foes:f,first:'hero',done(){}});btFight()});await h.wait(()=>btU.mode==='menu'&&!!btU.ask,120);h.log(await L());
 await h.ev(()=>btClose());await h.sleep(1500);h.log(await L());const t=await h.ev(async()=>{let n=0;const a=performance.now();await new Promise(r=>{const f=()=>{n++;performance.now()-a>6000?r():requestAnimationFrame(f)};f()});return(6000/n).toFixed(1)});h.log('ms a frame',t);
 await h.ev(()=>loadMap('road','start'));await h.sleep(900);h.log(await L())},{max:80000});
