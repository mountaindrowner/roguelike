// node c12_supper_play.js [gentle|rough] : from the well to the end of the chapter, with a mouse and nothing else
const H=require('./H.js'),{B,AT,at,kit}=require('./c12_supper_lib.js'),how=process.argv[2]||'gentle';
H.run('c12sp_'+how,async h=>{const K=kit(h);await h.start(B+AT.homed+at(9),'town','well');if(process.env.PARTY)await h.ev(()=>{for(const c of ['ashlow','moss','pip'])joinParty(c)});await h.sleep(1500);h.log('arrived',await K.st());await h.shot('01_home');
 for(const id of['sppnell','grub'])if(await K.go(id))await h.say();
 await K.go('tess');await h.say(['Give her']);await h.wait(()=>cur.id==='clockroom'&&!!C6.img,80);await h.sleep(1500);await h.shot('02_stone');
 await h.say(['Give','Yes','Show me']);await h.wait(()=>!!SPP.file,120);h.log('filing',await K.st());await h.shot('03_file');
 if(how==='rough')await K.file(3,120,0);await K.file(12,1300,0);await h.wait(()=>!SPP.file,30);h.log('filed',await h.ev(()=>flags.file));await h.shot('04_filed');
 for(let i=0;i<3;i++){await h.say();await h.sleep(500)}await h.wait(()=>cur.id==='town'&&!cutscene,160);await h.sleep(1200);h.log('the clock runs',await K.st());await h.shot('05_runs');
 await K.go('sppgirl');await h.say(['Sit with her']);await h.wait(()=>!!C6.img,120);await h.sleep(2500);await h.shot('06_mark');for(let i=0;i<4;i++){await h.say([],12);await h.sleep(300);await h.shot('07_square'+i)}
 await h.wait(()=>!cutscene,150);h.log('her watch',await K.st());await h.shot('08_well');
 await K.go('sppnell');await h.say(['Sit down'],4);await h.wait(()=>!!C6.img,60);await h.sleep(900);await h.shot('09_said');await h.say(['I did']);await h.sleep(1500);await h.shot('10_bowls');await h.wait(()=>!!dlg,100);await h.say();await h.wait(()=>!cutscene,80);h.log('eaten',await K.st());
 await K.walk(10,13);await h.sleep(300);if(await h.ev(()=>cur.id==='town'))await h.ev(()=>{lastAct=0;act(0,-1)});await h.wait(()=>cur.id==='inn'&&fadeT<=0,60);await h.sleep(900);h.log('inn',await K.st());await h.shot('11_inn');
 await K.go('spporris');await h.say(['Sit down'],4);await h.wait(()=>!!C6.img,60);await h.sleep(1500);await h.shot('12_map');await h.say([],8);await h.sleep(1500);await h.say([],8);await h.wait(()=>flags.c12end,150);await h.sleep(1200);h.log('the end',await K.st());await h.shot('14_end');
},{max:178000});
