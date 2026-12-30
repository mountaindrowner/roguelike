// a C08 place from all four sides: node c08_turn.js hhearth "19,20"
const H=require('./H.js');const[,,map,at,js]=process.argv;
H.run('c08turn',async h=>{await h.start('flags.c7end=1;flags.reeds="up";flags.reedsDone=1;flags.sella="with";flags.west=1;flags.toothGiven=flags.tag=flags.berenMet=flags.tubed=1;'+(js||''),map);await h.sleep(700);const[x,y]=at.split(',').map(Number);
 for(const q of[0,1,2,3]){await h.ev(([q,x,y])=>{TRN.q=q;P.x=P.rx=x;P.y=P.ry=y;fov();hideInfo();$('toasts').innerHTML=''},[q,x,y]);await h.sleep(1300);await h.shot('q'+q)}},{max:60000});
