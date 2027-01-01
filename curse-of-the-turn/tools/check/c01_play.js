// Chapter 1, end to end, by real play, with everything that is said written down.
// node c01_play.js [phone] [name]   -> <name>.log (transcript, default ch1.log), cam/<name>_*.png
const fs=require('fs');const phone=process.argv[2]==='phone';const OUT=process.argv[3]||'ch1';
require('./cl.js')(async t=>{const p=t.p,L=[];const say=s=>{L.push(s);fs.writeFileSync(OUT+'.log',L.join('\n')+'\n')};
 const hook=()=>p.evaluate(()=>{window.REC=[];if(typeof VC!=='undefined'&&!VC.rec)VC.rec=[];const R=(k,...a)=>REC.push(k+' | '+a.filter(x=>typeof x==='string'&&x).join(' | '));
   for(const n of['toast','bigText','ftext','log']){const f=window[n];if(typeof f==='function'&&!f._r){const g=function(...a){R(n,...a);return f.apply(this,a)};g._r=1;window[n]=g}}});
 const drain=async()=>{for(const s of await p.evaluate(()=>REC.splice(0)))if(!/^ftext \| \d+$|^log \| \s*$/.test(s))say('    '+s)};
 // every dialog, read then answered (first choice unless a pick matches)
 const talk=async(pick=[],max=60)=>{for(let i=0;i<max;i++){const r=await p.evaluate(()=>{if(!dlg)return null;finishType();return[$('dlgN').textContent,dlgTxt,dlg.opts.map(o=>typeof o[0]==='function'?o[0]():o[0])]});if(!r){await p.waitForTimeout(140);if(!await p.evaluate(()=>!!dlg))break;continue}
   let k=pick.length?r[2].findIndex(o=>pick.some(q=>o.includes(q))):0;if(k<0)k=0;say((r[0]||'·')+': '+r[1]+(r[2].length>1||!/Continue|^$/.test(r[2][0]||'')?'   ['+r[2].join(' | ')+'] -> '+r[2][k]:''));await p.evaluate(k=>choose(k),k);await p.waitForTimeout(70)}await drain()};
 const st=()=>p.evaluate(()=>JSON.stringify({map:cur.id,at:[P.x,P.y],tut:flags.tut,q:Q('main'),quest:$('quest').innerText.replace(/\n/g,' / '),time:hhmm(),day:dayNum(),hp:P.hp,rags:P.rags,stones:inv.stones+'/'+inv.stoneMax,flags:Object.keys(flags).filter(k=>flags[k]).join(',')}));
 const wd=(ms=9000)=>p.waitForFunction(()=>dlg,null,{timeout:ms}).catch(()=>{});
 const shot=n=>p.screenshot({path:t.S+OUT+'_'+n+'.png'});
 const go=async(x,y,ms=14000)=>{await p.evaluate(([x,y])=>startTravel(x,y),[x,y]);await p.waitForFunction(()=>!travel||dlg,null,{timeout:ms}).catch(()=>{});await p.waitForTimeout(250)};
 const act=(dx,dy)=>p.evaluate(([dx,dy])=>{lastAct=0;act(dx,dy)},[dx,dy]);
 await t.open();await hook();await p.evaluate(()=>{hideTitle();startChapter('Wren','ashlow')});
 say('== WAKING '+await st());await t.quick();await shot('00_stone');await wd();await talk();await p.waitForTimeout(600);await wd(5000);await talk();await shot('01_awake');say('  '+await st());
 // walk toward the cart
 say('== UP TO THE ROAD');await t.upTo();await drain();await shot('01_road');say('  '+await st());
 say('== THE CART');await p.evaluate(()=>startTravel(14,26));for(let i=0;i<40;i++){await p.waitForTimeout(300);await drain();if(await p.evaluate(()=>!!CSC.fight||!!dlg))break}await talk();await shot('02_fist');
 if(await p.evaluate(()=>BTL.on)){// the new fights: attack once (taken), then wait, and the girl does the rest
  const turn=async k=>{for(let i=0;i<200;i++){const r=await p.evaluate(()=>[!!btU.ask,!!dlg,!!BTL.st]);if(r[1]){await talk();continue}if(r[0]||!r[2]&&i>40)break;await p.waitForTimeout(90)}await p.waitForTimeout(300);await p.evaluate(k=>{btPickCmd(btU.cmds.findIndex(c=>c.k===k));if(btU.mode==='aim')btFire()},k);await p.waitForTimeout(900);await drain()};
  await turn('atk');await shot('03_taken');await turn('wait');await shot('04_wait');for(let i=0;i<160;i++){if(await p.evaluate(()=>!!dlg))await talk();if(await p.evaluate(()=>flags.tut===3&&!cutscene&&canAct()))break;await p.waitForTimeout(100)}await drain();say('  '+await st())
 }else{
 // try to move: taken
 await act(1,0);await p.waitForTimeout(900);await drain();await talk();await shot('03_taken');await act(0,-1);await p.waitForTimeout(900);await drain();await talk();
 // wait
 await act(0,0);await p.waitForTimeout(500);await shot('04_wait');await wd();await talk();await p.waitForFunction(()=>flags.tut===3&&!cutscene,null,{timeout:8000}).catch(()=>say('!! tut never reached 3'));await drain();say('  '+await st());
 }
 say('== THE TURN-STONE');await p.evaluate(()=>startTravel(...CSC.chip));await wd();await talk();await shot('05_glass');await p.waitForTimeout(200);
 await p.evaluate(()=>{for(const[dx,dy]of D4){if(!solid(P.x+dx,P.y+dy)&&!npcAt(P.x+dx,P.y+dy)){lastAct=0;act(dx,dy);return}}});await p.waitForTimeout(300);await p.keyboard.press('u');await p.waitForTimeout(600);await shot('06_undone');await wd();await talk();await p.waitForFunction(()=>flags.tut===5,null,{timeout:5000}).catch(()=>say('!! tut never reached 5'));say('  '+await st());
 // a second try: the glass is dark
 await act(0,0);await p.waitForTimeout(300);await p.keyboard.press('u');await p.waitForTimeout(600);await drain();
 say('== THE DOG');await go(14,24);await act(1,0);await wd();await talk();await p.waitForFunction(()=>flags.tut===7&&dlg,null,{timeout:9000}).catch(()=>say('!! tut never reached 7'));await shot('07_whip');await talk();say('  '+await st());
 say('== THE RIDE');let k=0;for(let i=0;i<70;i++){await talk();const r=await p.evaluate(()=>{if(cur.id!=='road')return 1;if(!travel&&canAct())startTravel(22,2);return 0});if(r)break;if(i%5===2&&k<8)await shot('1'+(k++)+'_ride');await p.waitForTimeout(400);await drain()}
 await p.waitForFunction(()=>cur.id==='town',null,{timeout:12000}).catch(()=>say('!! never reached town'));await p.waitForTimeout(2500);await talk();await shot('20_town');say('  '+await st());
 // does the cart leave by itself?
 const c0=await p.evaluate(()=>JSON.stringify(npcs.filter(n=>n.def&&n.def.scene).map(n=>[n.id,n.x,n.y,!!n.gone])));await p.waitForTimeout(5000);await talk();const c1=await p.evaluate(()=>JSON.stringify(npcs.filter(n=>n.def&&n.def.scene).map(n=>[n.id,n.x,n.y,!!n.gone])));say('  cart people on arrival '+c0+'\n  five seconds on       '+c1);await shot('21_town_after');
 say('== SNOUT');await p.evaluate(()=>talkTo(npcs.find(n=>n.id==='snout')));await talk(['tag']);say('  '+await st());
 say('== THE ORCHARD');const th=await p.evaluate(()=>{const o=props.find(q=>q.kind==='baskets'),n=NPCS.find(n=>n.id==='orthief');return JSON.stringify({baskets:o&&[o.tx,o.ty],thief:flags.thief,q:qs.orchard})});say('  '+th);
 await go(15,5);await p.waitForTimeout(700);await talk();await shot('30_orchard');const bk=await p.evaluate(()=>{const o=props.find(q=>q.kind==='baskets');return o?FL.baskets.d()+' :: '+FL.baskets.acts.map(a=>typeof a.t==='function'?a.t(o):a.t).join(','):'no baskets'});say('  baskets card: '+bk);
 for(let i=0;i<40;i++){const r=await p.evaluate(()=>{const t=npcs.find(n=>n.id==='orthief'&&!n.gone);if(dlg||!t)return null;lastAct=0;const D=bfs(t.x,t.y,true);let b=[0,0],v=D[P.y][P.x];for(const[dx,dy]of D4){const x=P.x+dx,y=P.y+dy;if(inb(x,y)&&D[y][x]<v&&!solid(x,y)&&!npcAt(x,y)){v=D[y][x];b=[dx,dy]}}act(...b);return 1});if(!r)break;if(i===4)await shot('31_chase');await p.waitForTimeout(170)}await p.waitForTimeout(700);await talk();await shot('32_glove');say('  '+await p.evaluate(()=>JSON.stringify({thief:flags.thief,glove:flags.glove,orchard:qs.orchard,items:items.map(i=>i.id+'@'+i.x+','+i.y)})));
 // pick the glove up if it lies on the ground
 const gl=await p.evaluate(()=>{const i=items.find(i=>/glove/.test(i.id));return i?[i.x,i.y]:null});if(gl){await go(gl[0],gl[1]);await talk();say('  after pickup '+await p.evaluate(()=>JSON.stringify({glove:flags.glove,orchard:qs.orchard})))}
 say('== THE PEAR HOUSE');await go(38,21);await p.waitForTimeout(900);await talk();await shot('40_pearhouse');await p.evaluate(()=>talkTo(npcs.find(n=>n.id==='bootgirl')));await talk(['take over','speed','Yes']);await p.waitForTimeout(900);say('  '+await st());
 say('== THE WALK');let n=0,kn=0;for(;n<240;n++){const r=await p.evaluate(()=>{lastAct=0;const w=npcs.find(n=>n.id==='watchman');if(!dlg&&flags.watch===2)act(0,0);return[flags.watch,flags.wi-WKDOOR,!!dlg,w?cheb(P.x,P.y,w.x,w.y):-1]});if(r[2]){if(kn<2)await shot('41_walk_dlg'+(kn++));await talk()}if(r[0]===3)break;if(n===20)await shot('42_walk');await p.waitForTimeout(60);if(n%10===0)await drain()}say('  turns '+n+' '+await st());await p.waitForTimeout(900);await shot('43_walk_end');await talk();
 await p.waitForTimeout(3500);await talk();say('== THE HALL '+await st());await shot('50_hall');await wd(4000);await talk(['whole','register','Relation','chair']);await p.waitForTimeout(3500);await shot('51_candle');await talk();say('  '+await st());
 await p.waitForTimeout(2500);await talk();await shot('52_after');say('== AFTER '+await st());
 fs.writeFileSync(OUT+'.vc.json',JSON.stringify(await p.evaluate(()=>typeof VC!=='undefined'&&VC.rec||[]),null,1)); // every line said, with who said it, for tools/voice.py
 say('  keepsakes: '+await p.evaluate(()=>JSON.stringify({receipt:flags.receipt,tag:flags.tag,penny:flags.penny,glove:flags.glove,heldOn:flags.heldOn,hand:flags.hand,name:flags.name,hero:P.name})));
},{n:OUT,phone})
