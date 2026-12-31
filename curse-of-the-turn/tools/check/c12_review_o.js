// saves from before this chapter existed, opened in the new game
const R=require('./c12_review_lib.js'),w=process.argv[2];const c10=require('./c11_lib.js').B,c9=require('./c10_lib.js').B;
const wander=async h=>{for(let i=0;i<9;i++){const g=await h.ev(()=>{const g=goalPoint();return g&&[g.x,g.y,g.label]});h.L('arrow',g&&g.join());if(g)await h.walk(g[0],g[1],5,1);await h.zz(400);if(await h.ev(()=>!!dlg))await h.read([],{ms:60,end:1});if(await h.ev(()=>!!combat))h.L('fight');await h.key(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'][i%4])}h.L(await h.S(),await h.look())};
const M={
 c1:["qs.main=0;qs.pip=0;qs.stew=0;qs.mill=0;",'town'],c9:[c9+"flags.chairs=3;flags.wires=7;",'hemmer'],c11:[R.C11+"flags.chairs=3;flags.wires=7;",'bellows'],c11town:[R.C11+"flags.chairs=3;flags.wires=7;",'town'],c11frost:[R.C11,'frostbell']};
R.go('rvo_'+w,{js:M[w][0],map:M[w][1],max:110},async h=>{await h.save('o_'+w);await h.reload();h.L('loaded',await h.S(),await h.look());await h.shot('in');for(const n of (await h.ev(()=>npcs.filter(n=>!n.gone&&cheb(n.x,n.y,P.x,P.y)<9).slice(0,4).map(n=>n.id))))await h.person(n,['Goodbye'],{ms:60});await wander(h);await h.shot('later')});
