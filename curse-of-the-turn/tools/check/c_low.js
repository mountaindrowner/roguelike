// the picture after the game has turned itself down for a slow machine: nothing may go missing
const H=require('./H.js'),{AFTER}=require('./c06_post.js');const maps=process.argv.slice(2);
H.run('low',async h=>{let n=0;for(const m of maps){if(!n++)await h.start(AFTER+"flags.win=flags.winDoor=flags.rimeSeen=flags.rimeWon=flags.bellSeen=flags.noviceSeen=flags.bellWon=flags.bellOnce=flags.named=1;",m,'start');else await h.ev(m=>{QSTEP=0;B3.low=0;resize();goMap(m,'start')},m);await h.sleep(1500);
 await h.ev(()=>{hideInfo();closeDlg&&dlg&&closeDlg();PFT.off=true;gxRest(true)});await h.sleep(700);await h.shot(m+'_pen');await h.ev(()=>{B3.low=1;QSTEP=2;resize()});await h.sleep(900);await h.shot(m);h.log(m,await h.ev(()=>JSON.stringify([SC,cw,ch,cutscene])))}},{max:60000});
