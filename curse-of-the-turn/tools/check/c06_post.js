// over the edge of the well, the sorting house, the marked door both ways
const H=require('./H.js');
const AFTER="flags.hour_taken=flags.feast_done=flags.portal=1;flags.hm=9;flags.baron_down=flags.hour_home=flags.nettle_ok=flags.ashTold=flags.stones_done=flags.wakepetal=1;flags.gcake=2;qs.main=QUESTS.main.st.length-1;flags.tut_battle=1;P.xp=-9000;";
exports.AFTER=AFTER;
if(require.main===module)H.run('c06p',async h=>{const S=()=>h.ev(()=>JSON.stringify({map:cur.id,P:[P.x,P.y],cs:cutscene,dlg:!!dlg,win:flags.win,door:flags.winDoor,q:Q('north'),hud:$('quest').innerText}));
 await h.start(AFTER,'town','well');await h.say();h.log(await S());await h.shot('well');
 await h.press('well','Go over the edge');await h.sleep(900);await h.shot('shaft0');h.log(await S());
 const step=async()=>{await h.ev(()=>{finishType();const b=document.querySelector('#dlgO .dopt');b&&b.click()});await h.sleep(1100)};
 await step();await h.shot('shaft1');await step();await h.shot('shaft2');await step();await h.sleep(2300);await h.shot('arrive');h.log(await S());
 await h.wait(()=>!!dlg,60);await h.say();await h.sleep(900);await h.shot('mark');await h.wait(()=>!!dlg,60);await h.say();await h.sleep(500);h.log(await S());await h.shot('room');
 await h.ev(()=>{P.x=P.rx=11;P.y=P.ry=4;fov()});await h.sleep(500);await h.shot('slide');
 await h.ev(()=>{P.x=P.rx=3;P.y=P.ry=4;fov();startTravel(2,2)});await h.sleep(3500);h.log(await S());await h.sleep(500);await h.shot('home');h.log(await h.ev(()=>$('toasts').innerText));
 await h.press('well','Down to the marked');await h.sleep(1800);h.log(await S(),await h.ev(()=>JSON.stringify(decorAudit())));
},{max:100000});
