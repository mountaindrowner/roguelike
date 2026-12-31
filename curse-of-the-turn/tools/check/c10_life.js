// node c10_life.js: the town goes on by itself (queue, pilgrims, lots, gate), and what is left if he was not there; then frame times
const H=require('./H.js'),{B,kit}=require('./c10_lib.js');
H.run('c10life',async h=>{const K=kit(h);await h.start(B+"flags.emb=1;flags.barn=1;flags.coats='lost';flags.sella='stays';qs.ember=2;",'ember','cage');
 const at=()=>h.ev(()=>JSON.stringify({q:EB.ql.join(''),lot:EB.lot,gate:EB.gv,p:['ebp0','ebp1'].map(i=>{const n=c7N(i);return n&&[+n.rx.toFixed(1),n.ry]}),qp:[0,1,2,3,4].map(i=>{const n=c7N('ebq'+i);return n&&+n.rx.toFixed(1)}),gone:flags.lotsGone,parts:parts.length,ft:0}));
 h.log(await at());await h.ev(()=>{EB.lot=39;EB.qt=1;EB.t=56});for(let i=0;i<5;i++){await h.sleep(5000);h.log(await at())}
 const ft=()=>h.ev(()=>new Promise(r=>{const a=[];let p=performance.now();const f=()=>{const n=performance.now();a.push(n-p);p=n;a.length>50?r(a.slice(5).sort((x,y)=>x-y)[22].toFixed(1)):requestAnimationFrame(f)};requestAnimationFrame(f)}));
 for(const[x,y]of[[7,12],[18,12],[32,18]]){await K.at(x,y);await h.sleep(700);h.log('frame',x,y,await ft())}await K.talk('ebmin','What was in it');await h.wait(()=>cutscene==='c6',20);await K.play(()=>flags.badge&&!cutscene);h.log(await K.S());await h.shot('end')},{max:110000});
