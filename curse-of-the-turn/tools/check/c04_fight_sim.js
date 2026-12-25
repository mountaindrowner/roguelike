const H=require('./H.js');
H.run('kp10',async h=>{await h.start("flags.tollSeen=1;flags.snag_down=1;flags.tut_battle=1;P.xp=-9000",'keep','west');await h.sleep(1500);await h.say();
 await h.ev(()=>{for(const m of mons.slice())if(!m.obj&&m.k!=='baron'){m.dead=1}mons=mons.filter(m=>m.k==='baron');P.max=P.hp=900;P.atk=20;P.x=P.rx=22;P.y=P.ry=8;fov();wake()});await h.sleep(900);await h.say();
 const log=[];
 for(let i=0;i<30;i++){await h.wait(()=>canAct()||dlg||state!=='play',80);await h.say();
  const r=await h.ev(i=>{const b=mons.find(m=>m.k==='baron');if(!b)return'dead';const d=Math.abs(b.x-P.x)+Math.abs(b.y-P.y),hp0=b.hp,w0=b.wound;
    if(i>8&&i%4===0&&!b.burn)setBurn(b,3);
    if(d===1)act(b.x-P.x,b.y-P.y);else spend(100);
    return[d,'w'+w0,hp0,'>','w'+b.wound,b.hp,'burn'+(b.burn||0),'n'+mons.length,'P'+P.hp].join(' ')},i);
  log.push(r);if(r==='dead')break;await h.sleep(250)}
 for(const l of log)h.log(l);
 await h.sleep(2500);await h.say();await h.sleep(5000);await h.say();
 h.log('END',await h.ev(()=>JSON.stringify({bd:flags.baron_down,vs:flags.verekStill,cs:cutscene,st:state})));
},{max:110000});
