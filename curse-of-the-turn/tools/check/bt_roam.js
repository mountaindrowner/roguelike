// down the mill cellar on foot: node bt_roam.js <job> [friends] : walks at the nearest pack, pictures of the meeting, plays the fight with the bot, and comes back
const[,,JOB='fighter',FR='']=process.argv;
require('./H.js').run('btr_'+JOB,async h=>{await h.ev(()=>{BTL.on=true});await h.start("",'road');await h.ev(([J,F])=>{btParty(J,F==='friends');const w=btDown();WND={id:'cellar',layout:0,fl:1,boons:[],fights:0,cleared:0,wl:1,wxp:0,wnext:8,wg:{max:0,atk:0}};inv.pot=2;loadMap(windFloor(w,1),'start');dlg&&closeDlg()},[JOB,FR]);
 await h.sleep(1500);let n=0;const shot=t=>h.shot((n++)+'_'+t);await shot('floor');h.log(JSON.stringify(await h.ev(()=>({map:cur.id,packs:Object.values(BTW.packs).map(p=>p.L.map(m=>m.k).join('+')+'@'+p.home),P:[P.x,P.y],roam:btRoam()}))));
 // hold a key: how far in one second?
 const a=await h.ev(()=>[P.x,P.y]);for(const k of['ArrowRight','ArrowDown','ArrowLeft']){await h.p.keyboard.down(k);await h.sleep(600);await h.p.keyboard.up(k)}h.log('walked',a,await h.ev(()=>[P.x,P.y]));
 await h.ev(()=>{const m=mons.filter(btIsFoe).filter(m=>!m.obj).sort((a,b)=>manh(a.x,a.y,P.x,P.y)-manh(b.x,b.y,P.x,P.y))[0];btHunt(m);window.HM=m});
 for(let i=0;i<100;i++){if(await h.ev(()=>BTZ.t>=0||!!BTL.st))break;if(i%20===19)await h.ev(()=>{if(canAct()&&!travel)btHunt(HM.dead?mons.find(btIsFoe):HM)});await h.sleep(60)}
 for(let i=0;i<7;i++){await shot('x'+i);await h.sleep(process.env.GX?20:110)}
 h.log(JSON.stringify(await h.ev(()=>({st:!!BTL.st,first:BTL.st&&BTL.st.first,foes:btFoes().map(m=>m.k),cut:cutscene}))));
 await h.ev(()=>{BTL.bot={think:1,press:()=>1};BTL.show=1;if(btU.ask){const r=btU.ask;btU.ask=null;btBotAsk(btU.h).then(r)}});
 for(let i=0;i<400;i++){if(!(await h.ev(()=>BTL.st||BTZ.t>=0)))break;if(i===30)await shot('mid');await h.sleep(100)}await h.sleep(700);await shot('back');
 h.log(JSON.stringify(await h.ev(()=>({map:cur.id,st:!!BTL.st,cut:cutscene,combat,can:canAct(),mons:mons.length,hp:party.map(p=>p.hp),wl:WND&&WND.wl,wxp:WND&&WND.wxp,roam:btRoam()}))));await h.sleep(1600);await shot('boon');h.log(await h.ev(()=>modal+' '+$('perks').className))},{max:78000});
