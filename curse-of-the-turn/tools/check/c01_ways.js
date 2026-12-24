// Chapter 1, the other ways through: baskets and the caught thief, the glove at the gate, save and load in the middle of the walk, leaving town, undo
const H=require('./H.js');const W=process.argv[2]||'a';
const pre="flags.tut_battle=1;flags.met_nettle=0;flags.tag=1;flags.receipt=1;";
const st=h=>h.ev(()=>{const w=npcs.find(n=>n.id==='watchman');return JSON.stringify({P:[P.x,P.y],w:w&&[w.x,w.y],wi:flags.wi-WKDOOR,watch:flags.watch,left:wkLeft(),thief:flags.thief,glove:flags.glove,baskets:flags.baskets,orch:qs.orchard,main:qs.main,stones:inv.stones})});
const fix=h=>h.ev(()=>{flags.met_nettle=0;qs.main=1;delete qs.pip;delete qs.stew;delete qs.mill;P.xp=-900;renderQuestHud()});
const walk=async(h,max)=>{let n=0;for(;n<max;n++){const r=await h.ev(()=>{lastAct=0;if(!dlg&&flags.watch===2&&canAct())act(0,0);return[flags.watch,!!dlg]});if(r[1])await h.say([],3);if(r[0]===3)break;await h.sleep(55)}return n};
H.run('ch1b'+W,async h=>{
 if(W==='a'){await h.start(pre,'town',[13,6]);await fix(h);h.log('start',await st(h));
  await h.ev(()=>{P.x=P.rx=14;P.y=P.ry=4});await h.sleep(300);await h.press('baskets','Stack');h.log('stacked',await st(h));await h.shot('1');
  for(let i=0;i<40;i++){const r=await h.ev(()=>{const t=npcs.find(n=>n.id==='orthief'&&!n.gone);if(dlg||!t)return null;lastAct=0;const D=bfs(t.x,t.y,true);let b=[0,0],v=D[P.y][P.x];for(const[dx,dy]of D4){const x=P.x+dx,y=P.y+dy;if(inb(x,y)&&D[y][x]<v&&!solid(x,y)&&!npcAt(x,y)){v=D[y][x];b=[dx,dy]}}act(...b);return 1});if(!r)break;if(i===3)await h.shot('2');await h.sleep(170)}
  await h.sleep(600);const s=await h.say([]);h.log('caught lines',JSON.stringify(s));await h.sleep(800);h.log('after',await st(h));await h.shot('3');
  const gl=await h.ev(()=>{const i=items.find(i=>/glove/.test(i.id));return i?[i.x,i.y]:null});h.log('glove on ground',JSON.stringify(gl));
  await h.ev(()=>{P.x=P.rx=23;P.y=P.ry=29});h.log('snout',JSON.stringify(await h.talk('snout',['glove','tag','No.'])));h.log('snout again',JSON.stringify(await h.talk('snout',['glove','tag','No.'])));h.log('end',await st(h));
  h.log('journal',await h.ev(()=>JSON.stringify([stepText('orchard'),stepText('main')])))}
 if(W==='b'){await h.start(pre+"flags.watch=1;",'town',[38,21]);await fix(h);await h.sleep(500);await h.talk('bootgirl',['take over','speed']);await h.sleep(600);await walk(h,34);h.log('mid',await st(h));
  await h.ev(()=>autoSave());const raw=await h.ev(()=>localStorage.getItem(SAVE_KEY).length);h.log('saved',raw);
  await h.p.reload();await h.p.waitForFunction(()=>typeof state!=='undefined'&&state==='title');await h.ev(()=>{hideTitle();loadGame()});await h.sleep(2500);await h.say([],3);h.log('loaded',await st(h),await h.ev(()=>JSON.stringify({state,map:cur.id,carry:document.getElementById('quest').innerText.replace(/\n/g,' ').slice(0,150)})));await h.shot('load');
  const n=await walk(h,230);h.log('finished after',n,await st(h));await h.sleep(900);h.log('lines',JSON.stringify(await h.say(['Three days','register','know','Read'])));await h.sleep(3500);h.log(await h.ev(()=>JSON.stringify({map:cur.id,penny:flags.penny})))}
 if(W==='c'){await h.start(pre+"flags.watch=1;",'town',[38,21]);await fix(h);await h.sleep(500);await h.talk('bootgirl',['take over','speed']);await h.sleep(600);await walk(h,30);h.log('mid',await st(h));
  // undo in the middle of the walk
  await h.ev(()=>{inv.stones=1;inv.maxStones=Math.max(1,inv.maxStones||1)});await h.ev(()=>{lastAct=0;act(0,0)});await h.sleep(300);const b=await st(h);await h.ev(()=>undo());await h.sleep(600);h.log('before undo',b);h.log('after undo ',await st(h));
  await walk(h,6);h.log('six on    ',await st(h));
  // leave by the south gate and come back
  await h.go('road','town',1800);await h.say([],3);await h.go('town','south',1800);await h.say([],3);h.log('came back',await st(h));await h.shot('back');
  // go and stand far away for ten turns: he does not wait
  await walk(h,30);h.log('thirty turns, far away',await st(h));await h.ev(()=>{const w=npcs.find(n=>n.id==='watchman');const t=D4.map(([a,b])=>[w.x+a,w.y+b]).find(([x,y])=>!solid(x,y)&&!entAt(x,y));P.x=P.rx=t[0];P.y=P.ry=t[1]});const n=await walk(h,240);h.log('finished after',n,await st(h))} if(W==='d'){await h.start("flags.tut_battle=1;flags.tag=1;flags.watch=3;flags.penny=1;",'town',[22,14]);await h.sleep(600);h.log('he did not wait',await st(h),await h.ev(()=>JSON.stringify({thiefHere:!!npcs.find(n=>n.id==='orthief'&&!n.gone),glove:items.filter(i=>i.id==='glove').map(i=>[i.x,i.y]),lamp:FL.orchlamp.d(),q:stepText?1:0,jt:QUESTS.orchard.st[0].t()})));
  await h.ev(()=>{P.x=P.rx=14;P.y=P.ry=5});await h.ev(()=>{lastAct=0;act(0,-1)});await h.sleep(900);await h.say([]);h.log('picked up',await st(h));await h.shot('gap');
  await h.ev(()=>{P.x=P.rx=23;P.y=P.ry=29});h.log('snout',JSON.stringify(await h.talk('snout',['glove'])));
  h.log('audit',await h.ev(()=>{const a=decorAudit();return JSON.stringify([a.placed,a.unruled,(a.violations||[]).length])}))}
},{quiet:1,max:95000,ctx:{viewport:{width:1280,height:720}}})
