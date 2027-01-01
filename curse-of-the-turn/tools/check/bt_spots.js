// each marked place, used once in a real fight, before and after: node bt_spots.js grove|capwood|toll|hall|yard|meadow
const A=process.argv[2]||'grove',F={grove:'spore,bat',capwood:'wolf,spore',toll:'bandit,bandit',hall:'knight,knight',yard:'bandit,knight',meadow:'rat,rat'}[A];
require('./H.js').run('spot_'+A,async h=>{await h.start("",'road');await h.ev(([A,F])=>{btParty('fighter',false);const L=F.split(',').map((k,i)=>spawn(k,20+i,5+i));btStage({arena:A,foes:L,first:'hero',done:()=>{}});btFight()},[A,F]);
 const s=()=>h.ev(()=>JSON.stringify({hp:P.hp,foes:btFoes().map(m=>[m.k,m.hp+'/'+m.max,'row'+m.bt.r,'nt'+Math.round(m.nt-clock),'poi'+(m.poison||0),'burn'+(m.burn||0)].join(' ')),used:BTL.st&&BTL.st.spot}));
 if(!await h.wait(()=>!!btU.ask,140)){h.log('NO MENU');return}h.log('menu',await h.ev(()=>btU.cmds.map(c=>c.k+(c.off||c.no?'(off)':'')).join()),await s());
 const k=await h.ev(()=>{const i=btU.cmds.findIndex(c=>c.k==='spot'||c.sp);if(i<0)return'none';btPickCmd(i);if(btU.mode==='aim')btFire();return btU.cmds[i].n});h.log('picked',k);await h.sleep(900);await h.shot('mid');await h.sleep(900);await h.shot('mid2');
 h.log('next menu',!!await h.wait(()=>!!btU.ask,140),await s(),await h.ev(()=>btU.cmds.map(c=>c.k).join()))},{max:55000});
