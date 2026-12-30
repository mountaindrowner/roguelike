// the parcel, the freight sheet, the stair, what Linn costs, the mail boat
const H=require('./H.js'),{AFTER}=require('./c06_post.js');
const C7S=AFTER+"flags.win=2;flags.winDoor=1;flags.bellWon=1;flags.named=1;flags.namedAt=clock;flags.parcel=1;qs.north=QUESTS.north.st.length-1;ms('frostbell').seen=ms('dispatch').seen=ms('wolfgate').seen=1;";
exports.C7S=C7S;
if(require.main===module)H.run('c07o',async h=>{const S=()=>h.ev(()=>JSON.stringify({map:cur.id,P:[P.x,P.y],cs:cutscene,q:Q('south'),hud:$('quest').innerText,toast:$('toasts').innerText}));
 await h.start(C7S,'dispatch','start');await h.wait(()=>cutscene==='c6',120);
 // step by hand, a picture at each card
 let i=0,last='';for(let k=0;k<160;k++){const s=await h.ev(()=>{if(!dlg)return null;finishType();const b=document.querySelector('#dlgO .dopt');return[$('dlgT').innerText,b&&b.textContent]});if(!s){await h.sleep(200);if(await h.ev(()=>cutscene==null&&!dlg))break;continue}if(s[0]!==last){last=s[0];h.log('  ',s[0],'[',s[1],']');if(/gloves|HEARTFALL|RAUTH|fresh slip|waiting/.test(s[0])){await h.sleep(700);await h.shot('p'+i++)}}await h.ev(()=>{const b=document.querySelector('#dlgO .dopt');b&&b.click()});await h.sleep(160)}
 await h.sleep(900);h.log(await S());
 await h.go('wolfgate','south');await h.sleep(600);await h.shot('head');h.log(await h.ev(()=>JSON.stringify(decorAudit())));
 await h.go('landing','start',2200);await h.shot('top');h.log(await S());await h.ev(()=>startTravel(9,16));await h.sleep(5200);await h.wait(()=>!!dlg,60);await h.sleep(500);await h.shot('fare');await h.say();await h.sleep(2600);await h.shot('sail');await h.wait(()=>!cutscene,80);await h.sleep(1200);h.log(await S(),await h.ev(()=>JSON.stringify(decorAudit())));
 await h.ev(()=>startTravel(33,18));await h.sleep(4500);await h.shot('packet');for(const q of[1,2,3]){await h.ev(q=>{TRN.q=q},q);await h.sleep(900);await h.shot('t'+q)}
},{max:110000});
