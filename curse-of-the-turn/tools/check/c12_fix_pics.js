const H=require('./H.js'),{B,AT,kit}=require('./c12_lib.js');const w=(process.argv[2]||'line,plate,well').split(',');
const PT=process.env.PARTY?"for(const c of ['ashlow','grell'])if(!party.some(h=>h.cid===c))joinParty(c);":'';
H.run('c12fp',async h=>{const crop=async n=>{const r=await h.ev(()=>{const e=C6.img;if(!e)return null;const b=e.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height}});if(r)await h.p.screenshot({path:'cam/c12fp_'+n+'.png',clip:r});else h.log('no pic',n)};
 if(w.includes('line')){await h.start(B+AT.govern+PT,'bellows',[37,12]);await h.sleep(1500);await h.ev(()=>jncLine(1));await h.sleep(4200);await crop('line');}
 if(w.includes('plate')){await h.start(B+AT.names,'heartfall','start');await h.sleep(900);await h.ev(()=>{CSE.pan=CSE.panTo=0;c6Show(csePlateP,{w:200,h:116,s:3.6,top:'6%'})});await h.sleep(900);await crop('plate0');await h.ev(()=>{CSE.pan=CSE.panTo=1});await h.sleep(900);await crop('plate1')}
 if(w.includes('well'))for(const m of[1164,1340]){await h.start(B+AT.mark+PT,'town',[21,12]);await h.ev(m=>{sppTo(m)},m);await h.sleep(900);await h.shot('rim'+m);await h.ev(()=>{SPP.m=0;sppSee(sppWellP,SPWO)});await h.sleep(900);await crop('well'+m)}
 if(w.includes('climb')){await h.start(B+AT.lifted+PT,'sorting','start');await h.sleep(900);await h.ev(()=>{JNC.rk=1e-6;JNC.r0=T;c6Show(jncWellP,{w:150,h:150,s:3,top:'8%',dark:.9,round:'50%'})});await h.sleep(1800);await crop('climb')}
 if(w.includes('sit')){await h.start(B,'heartfall',[28,12]);await h.sleep(900);await h.ev(()=>{C6.cam=[28.6,12];HRT.zoom=.3;c6Hide()});await h.sleep(1200);await h.shot('stand');await h.ev(()=>{turnTo(P,-1,1);P.sat=1});await h.sleep(500);await h.shot('sit')}
},{max:100000});
