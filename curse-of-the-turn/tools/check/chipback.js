// a fight on a phone with the graphics chip drawing, the floor seen from close by, then home to the road: is everything there?
// node chipback.js [fail]   fail: fast drawing gives up on the way home, and the plain pen has to manage
process.env.GX='1';const H=require('./H.js'),fail=process.argv[2]==='fail';H.run('cb'+(fail?'f':''),async h=>{const st=()=>h.ev(()=>JSON.stringify({map:cur.id,gx:GX.on,ok:B3.ok,err:GX.errs,why:window.__err?String(window.__err.message||window.__err):''}));
 await h.ev(()=>{BTL.on=true});await h.start('','road');
 await h.ev(()=>{party.length>1||btParty('fighter',true);for(const q of party)q.hp=q.max;btStage({arena:'meadow',foes:[spawn('wolf',18,13,false),spawn('wolf',18,17,false)],first:'hero',done:()=>{}});btFight().catch(e=>{window.__err=e})});
 await h.wait(()=>!!btU.ask,160);await h.sleep(700);h.log('fight',await st());await h.shot('fight');
 // low and close, so the near edge of the floor is behind the lens
 await h.ev(()=>{const f=window.__c=c3Set;c3Set=function(z,x,y){C3.pit=.33;f(z*1.9,x,y)}});await h.sleep(600);await h.shot('close');
 await h.ev(f=>{c3Set=__c;if(f)gxOff('made to fail');for(const e of['btU','btP','btQ','btC','btV'])$(e)&&($(e).style.visibility='hidden');BTL.st=null;cutscene=null;combat=false;flags.tut=9;loadMap('road',[24,18]);dlg=null;$('dlg').classList.remove('on')},fail);await h.sleep(2500);h.log('road',await st());await h.shot('road');
},{max:80000,ctx:{viewport:{width:390,height:736},deviceScaleFactor:2,isMobile:true,hasTouch:true}});
