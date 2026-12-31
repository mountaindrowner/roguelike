// what holds the turn after the drake's lunge
const H=require('./H.js'),{B,kit}=require('./c11_lib.js');
H.run('c11st',async h=>{await h.start(B+"flags.bw=1;flags.bwEat=1;",'bellows','table');await h.ev(()=>{window.__e=[];addEventListener('error',e=>__e.push(e.message+' '+(e.error&&e.error.stack||'').slice(0,500)));P.x=P.rx=27;P.y=P.ry=11;fov()});await h.wait(()=>BW.on,40);
 for(let i=0;i<9;i++){await h.ev(()=>{if(canAct())act(0,0)});await h.sleep(900);h.log(i,await h.ev(()=>JSON.stringify({c:canAct(),clock,nt:P.nt,m:bwMon()&&[bwMon().nt,bwMon().tele,bwMon().stun],busy:typeof busy!=='undefined'&&busy,hs:typeof hitT!=='undefined'&&hitT,cs:cutscene,dlg:!!dlg,state,e:__e.slice(0,2)})))}},{max:50000});
