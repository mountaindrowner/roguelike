// node c10_play.js g|n press|lift [ash]: C10 from the cage at Hemmer's Rest to the end, by talking and walking
const H=require('./H.js'),{B,kit}=require('./c10_lib.js');const[,,who,way,ash]=process.argv;
H.run('c10p_'+who+way+(ash?'a':''),async h=>{const K=kit(h);
 await h.start(B+(who==='g'?"flags.sella='with';flags.beren='with';":"flags.sella='stays';flags.beren='home';")+(ash?'':''),'hemmer','cage');
 if(who==='g')await h.ev(()=>joinParty('grell'));if(ash)await h.ev(()=>joinParty('ashlow'));await h.ev(()=>{questTick();renderQuestHud()});h.log(await K.S());
 await K.prop('hycage',1);await h.wait(()=>cur.id==='ember'&&cutscene==='c6',90);await h.wait(()=>dlg||flags.emb,60);await K.play(()=>flags.emb&&!cutscene);h.log(await K.S());h.log(await K.audit());
 await K.go('embaths',17,9);await K.talk('bathk','bed');h.log(await K.S());await K.go('ember',5,13);
 await K.walk(17,19);await K.prop('ebbarn',0);await h.wait(()=>!!cutscene,30);await K.play(()=>flags.coats&&!cutscene&&fadeT<=0);h.log(await K.S());h.log(await K.audit());
 if(ash)await K.talk('ebmin','see');else{await K.walk(33,18);await h.ev(()=>{EB.lot=40;EB.lt=11})}await h.wait(()=>!!cutscene,60);await K.play(()=>flags.badge&&!cutscene);h.log(await K.S());
 await h.ev(()=>{P.x=P.rx=18;P.y=P.ry=11;fov()});await h.wait(()=>flags.feather||flags.beren!=='home'||dlg,25);await K.play(()=>!cutscene&&!dlg);await K.go('embaths',17,9);await K.talk('ebwc','see');await h.wait(()=>!!cutscene,20);await K.play(()=>flags.dupe&&!cutscene);h.log(await K.S());
 await K.walk(20,6);await K.prop('tubtub',0);await h.wait(()=>!!cutscene,30);let q=0;await K.play(()=>flags.c10end&&!cutscene,way==='press'?'Press':'Lift',900,5);h.log(await K.S());await h.sleep(500);await h.shot('zz')},{max:175000});
