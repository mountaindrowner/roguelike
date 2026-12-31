// node c10_door.js: the bath door by a click, every few seconds, while the queue shuffles
const H=require('./H.js'),{B,kit}=require('./c10_lib.js');
H.run('c10door',async h=>{const K=kit(h);await h.start(B+"flags.emb=1;flags.barn=1;flags.coats='theirs';flags.badge='saw';flags.sella='with';qs.ember=3;",'ember','baths');if(process.argv[2])await h.ev(()=>{joinParty('grell');joinParty('ashlow');loadMap('ember','baths')});await h.sleep(800);
 for(let i=0;i<9;i++){await h.ev(i=>{EB.qt=0;P.x=P.rx=18;P.y=P.ry=11;fov()},i);await h.sleep(250+i*260);await h.ev(()=>startTravel(17,9));const t=await h.wait(()=>cur.id==='embaths'&&fadeT<=0,40).then(()=>1,()=>0);
  h.log(i,await h.ev(()=>JSON.stringify({m:cur.id,P:[P.x,P.y],tr:!!travel,can:canAct(),fade:fadeT,cs:cutscene,dlg:!!dlg,q:npcs.filter(n=>/^ebq/.test(n.id)).map(n=>n.id+'@'+n.x+','+n.y),near:npcs.filter(n=>cheb(n.x,n.y,17,10)<2).map(n=>n.id+'@'+n.x+','+n.y)})));
  if(await h.ev(()=>cur.id==='embaths'))await h.ev(()=>loadMap('ember','baths'));await h.sleep(900)}},{max:75000});
