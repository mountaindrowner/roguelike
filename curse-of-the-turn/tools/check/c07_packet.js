// a fortnight on the salt packet. node c07_packet.js <leg 0..3> [idle]: idle = he does nothing and it all goes on without him
const H=require('./H.js'),{C7S}=require('./c07_open.js');const g=+process.argv[2]||0,idle=process.argv[3];
H.run('c07k'+g+(idle||''),async h=>{const S=()=>h.ev(()=>JSON.stringify({map:cur.id,leg:pkLeg(),P:[P.x,P.y],cs:cutscene,q:Q('south'),r:flags.rauths,day:dayNum(),h:minuteOf()%1440/60,hud:$('quest').innerText}));
 await h.start(C7S+"flags.south=flags.linnGone=1;flags.rauths="+[0,2,4,6][g]+";flags.c7leg="+g+";inv.gold=9;clock="+([10,17,22,19][g]*60-360)*100+";",'packet',g===1?'rail':'start');await h.sleep(700);await h.shot('a');h.log(await S(),await h.ev(()=>JSON.stringify(decorAudit())));
 if(idle){await h.ev(()=>{C6.fr=C6.fr.map(f=>dt=>{for(let i=0;i<4;i++)f(dt)})});// four times as fast
  await h.wait(n=>(!!dlg||cur.id!=='packet'||pkLeg()!==n),500,g);await h.say([],30);h.log(await S());return}
 if(g===0){for(let i=0;i<3;i++){await h.press('pkpin','Haul');await h.sleep(500)}await h.sleep(900);await h.shot('b');await h.wait(()=>!!dlg,80);await h.sleep(300);await h.say([],3);await h.sleep(1500);await h.shot('c')}
 if(g===1){await h.talk('potgirl',['Buy']);await h.talk('pilotb',['How big']);await h.sleep(300);await h.talk('potboy');await h.shot('b');await h.wait(()=>PKT.t>53,600);await h.shot('c')}
 if(g===2){for(let i=0;i<4;i++){await h.press('pkpump','Pump');if(i===1)await h.shot('b')}await h.wait(()=>!!dlg,80);await h.say([],3);await h.shot('c')}
 if(g===3){await h.wait(()=>!!dlg,200);await h.sleep(300);let n=0;for(let k=0;k<80;k++){const t=await h.ev(()=>{if(!dlg)return'';finishType();return $('dlgT').innerText});if(/smallest/.test(t)){await h.sleep(500);await h.shot('b')}if(t)h.log(t);await h.ev(()=>{const b=document.querySelector('#dlgO .dopt');b&&b.click()});await h.sleep(260);if(!t&&++n>8)break}}
 await h.sleep(2500);await h.say([],12);h.log(await S());
},{max:112000});
