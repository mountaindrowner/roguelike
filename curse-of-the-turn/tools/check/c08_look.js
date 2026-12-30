// pictures of a C08 place: node c08_look.js stair "17,34 17,27 12,21 17,15 17,5"
const H=require('./H.js');const[,,map,at,js,zoom]=process.argv;
H.run('c08look',async h=>{await h.start('flags.c7end=1;flags.reeds="up";flags.reedsDone=1;flags.sella="with";flags.tooth=2;flags.west=1;flags.south=flags.linnGone=flags.packet=flags.bow=flags.tally=flags.sunk=flags.glAns=flags.glReg=flags.replied=1;qs.south=10;'+(js||''),map);await h.sleep(900);
 for(const s of at.split(' ')){const[x,y]=s.split(',').map(Number);await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov();hideInfo();$('toasts').innerHTML=''},[x,y]);await h.sleep(1100);await h.shot(map+'_'+x+'_'+y)}
 h.log(JSON.stringify(await h.ev(()=>{const a=decorAudit();return{un:a.unruled,vi:(a.violations||[]).length,L:B3.aw+'x'+B3.ah,mesh:B3.mesh.size}})))},{max:75000});
