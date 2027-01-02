const H=require('./H.js'),{AFTER}=require('./c06_post.js');const part=process.argv[2]||'class';
const B=AFTER+"flags.win=flags.winDoor=1;qs.north=2;flags.rimeSeen=flags.rimeWon=flags.yard=1;flags.framesSeen=3;flags.sled='left';clock+=14000;P.lv=7;P.max=P.hp=58;";
H.run('c06s_'+part,async h=>{
 if(part==='class'){await h.start(B,'rimeschool','start');await h.wait(()=>!!dlg,60);h.log(await h.say());await h.sleep(400);await h.shot('in');
  for(const k of['schboard','schbook','schfire','schdoor'])await h.press(k);
  await h.press('schhers','Dry');await h.say();await h.shot('dry');h.log(await h.ev(()=>JSON.stringify([P.x,P.y])));await h.press('schwin','Fit');h.log(await h.ev(()=>JSON.stringify([P.x,P.y,flags.felt,[[16,2],[18,2],[16,3],[18,3],[17,2]].map(([x,y])=>[solid(x,y),!!npcAt(x,y),bfs(P.x,P.y)[y][x]])])));await h.sleep(800);await h.say();await h.sleep(500);await h.shot('felt');h.log(await h.ev(()=>JSON.stringify([flags.felt,flags.dried,decorAudit()])));
 }else if(part==='night'){await h.start(B+"flags.felt=flags.dried=flags.schoolSeen=1;",'rimedry','start');await h.sleep(900);await h.shot('in');for(const k of['schnote','schboots','schpegs'])await h.press(k);await h.press('schbed','Stay');await h.sleep(600);
  const up=()=>h.wait(()=>!!dlg,60),nx=async n=>{await up();await h.ev(()=>{if(!dlgDone)finishType()});await h.sleep(n?2600:120);if(n)await h.shot(n);h.log(await h.ev(()=>dlgTxt+'  ['+(dlg.opts||[]).map(o=>o[0]).join('|')+']'));await h.ev(()=>choose(0));await h.sleep(120)};
  await nx('l0');await nx();await nx();await nx('l1');await nx();await nx('l2');await h.wait(()=>flags.rimeNight&&!cutscene&&fadeT<=0,60);await h.sleep(1200);await h.shot('morn');h.log(await h.ev(()=>JSON.stringify([hhmm(),P.x,P.y,Q('north'),qs.letter,flags.sockIn,$('quest').innerText,decorAudit()])));
  await h.go('rimeschool','dry');await h.sleep(600);h.log(await h.say());
 }else{await h.start(B+"flags.rimeNight=flags.letter=flags.sockIn=1;qs.letter=0;qs.north=3;",'sorting','start');await h.sleep(700);await h.press('pstdraw','Open');await h.sleep(900);await h.shot('s0');h.log(await h.say());await h.sleep(900);await h.shot('s1');h.log(await h.ev(()=>JSON.stringify([flags.sock,qs.letter,$('toasts').innerText])));
  await h.go('town','well');await h.sleep(600);h.log(await h.talk('lwnell',[]))}
},{max:62000});
