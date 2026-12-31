// first player, reads everything: Heartfall, from the end of C11 until the names are written
const R=require('./c12_review_lib.js');const w=process.argv[2];
const M={
 async wake(h){await h.shot('start');h.L(await h.S());h.L(await h.look());await h.prop('hfthird','Wake');await h.read(['Or I could'],{shots:1,ms:900,end:9,until:()=>flags.csePetal&&!cutscene&&!dlg});await h.free();h.L(await h.S());await h.shot('petal');
  for(let i=0;i<60;i++){if(await h.ev(()=>!!cutscene))break;await h.key('Space',1300);if(i%3===1)await h.shot('w'+i);if(await h.ev(()=>!!dlg)){await h.read([],{shots:1,ms:600})}await h.drain()}
  h.L('waits',await h.S());for(let i=0;i<8;i++){await h.zz(1100);await h.shot('b')}await h.read([],{shots:1,ms:900,end:4});await h.free(20);h.L(await h.S());await h.shot('up');await h.save('r1_case')}};
Object.assign(M,{
 async plate(h){h.L(await h.S());await h.free(8);h.L(await h.look());await h.read([],{shots:1,ms:700,end:6,until:()=>flags.case&&!cutscene&&!dlg});await h.free();h.L(await h.S());await h.shot('after');await h.zz(4500);await h.drain();await h.shot('tell');await h.read([],{shots:1,ms:600,end:3});h.L(await h.S());h.L(await h.look());await h.save('r1_plate')},
 async names(h){h.L(await h.S());await h.person('orris',[],{shots:1,ms:500});for(let i=0;i<20;i++){if(await h.ev(()=>flags.chairs||!!cutscene))break;const ok=await h.ev(i=>{window.RVP=null;const a=props.filter(p=>/^hf(seat|loose)/.test(p.kind)&&cseWho(p)&&!cseRead().some(q=>q[0]===cseWho(p).k)).sort((a,b)=>cheb(a.tx,a.ty,P.x,P.y)-cheb(b.tx,b.ty,P.x,P.y));RVP=a[(i*5)%Math.min(a.length,14)];return RVP&&[RVP.tx,RVP.ty]},i);if(!ok)break;await h.prop(o=>o===window.RVP,'Read');await h.zz(500);await h.shot('n');await h.read([],{ms:200,end:2.2});}
  await h.zz(500);await h.read([],{shots:1,ms:700,end:5,until:()=>flags.chairs&&!cutscene&&!dlg});await h.free();h.L(await h.S());await h.shot('end');for(let i=0;i<5;i++){await h.zz(1300);await h.shot('go')}await h.drain();h.L(await h.look());await h.save('r1_names')}});
R.go('rva_'+w,w==='wake'?{js:R.C11,max:170}:{from:{plate:'r1_case',names:'r1_case'}[w],max:115},M[w]);
