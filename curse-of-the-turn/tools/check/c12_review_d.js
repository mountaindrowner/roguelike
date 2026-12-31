// old saves, as they really are: C09 leaves flags.names=3 behind it (the tally board in the receiver room)
const R=require('./c12_review_lib.js'),c10=require('./c11_lib.js').B,c9=require('./c10_lib.js').B;const w=process.argv[2];
const real="flags.names=3;flags.wires=7;flags.lead=1;flags.cutr=1;P.rags=0;P.gear.armor='mail';P.gear.weapon='goodsteel';";
const M={
 // the end of C10, into the camp, to the forewoman
 c10:[c10+real+"qs.crown=2;flags.bw=1;flags.bwEat=1;flags.drake='off';",'bellows',async h=>{h.L(await h.S());await h.zz(1500);await h.shot('camp');h.L(await h.look());await h.person('bwfore',[],{shots:1,ms:400});h.L('hook',await h.ev(()=>[flags.hook,qs.crown,flags.govern].join()));await h.zz(9000);await h.shot('later');await h.drain();h.L('hook',await h.ev(()=>[flags.hook,qs.crown,flags.govern].join()));await h.walk(37,12,5);await h.zz(1500);await h.shot('cage')}],
 c10clean:[c10+"P.rags=0;qs.crown=2;flags.bw=1;flags.bwEat=1;flags.drake='off';",'bellows',async h=>{await h.zz(1500);await h.person('bwfore',[],{shots:1,ms:400});h.L('hook',await h.ev(()=>[flags.hook,qs.crown,flags.govern].join()))}],
 c11:[R.C11+real,'heartfall',async h=>{h.L(await h.S());await h.prop('hfthird','Wake');await h.read(['Or I could'],{ms:80,end:9,until:()=>flags.csePetal&&!cutscene&&!dlg});for(let i=0;i<60&&!await h.ev(()=>!!cutscene);i++){await h.key('Space',900);if(await h.ev(()=>!!dlg))await h.read([],{ms:80})}await h.read([],{ms:80,end:14,until:()=>flags.orris&&!cutscene&&!dlg});await h.read([],{ms:80,end:6,until:()=>flags.case&&!cutscene&&!dlg});await h.free();await h.zz(2500);h.L(await h.S(),await h.look());await h.shot('after');await h.drain()}]};
R.go('rvd_'+w,{js:M[w][0],map:M[w][1],max:100},M[w][2]);
