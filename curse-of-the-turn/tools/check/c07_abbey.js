// the Sunk Abbey, and what follows. node c07_abbey.js look | up|abbey|share [look]
const H=require('./H.js'),{R}=require('./c07_reeds.js');const g=process.argv[2]||'look';
const A=R+"flags.stalk=1;";exports.A=A;
if(require.main===module)H.run('c07a'+g,async h=>{const S=()=>h.ev(()=>JSON.stringify({map:cur.id,P:[P.x,P.y],cs:cutscene,q:Q('south'),r:flags.reeds,d:flags.reedsDone,s:flags.sella,g:flags.girl,t:flags.tooth,c:flags.canvas,day:dayNum()}));
 await h.start(A+(g==='look'?'flags.abSeen=1;':''),'abbey','start');await h.sleep(1400);h.log(await S(),await h.ev(()=>JSON.stringify([...(B3.miss||[])])),await h.ev(()=>JSON.stringify(decorAudit())));
 if(g==='look'){await h.shot('a');for(const[n,x,y]of[['b',5,8],['c',21,8],['d',13,5]]){await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov()},[x,y]);await h.sleep(900);await h.shot(n)}await h.ev(()=>{abRead(0)});await h.sleep(1900);await h.shot('l0');await h.say([],2);await h.ev(()=>{abRead(1)});await h.sleep(1900);await h.shot('l1');await h.say([],2);await h.ev(()=>{P.x=P.rx=7;P.y=P.ry=10;abScrap()});await h.sleep(2200);await h.shot('s');await h.say([],6);h.log(await S());return}
 await h.wait(()=>!!dlg,40);await h.shot('1');await h.say([],12);
 let n=0;const W={up:'Carry',abbey:'Leave',share:'Share'}[g];await h.ev(()=>{const d=c7N('abdema');talkTo(d)});let last='';
 for(let k=0;k<330;k++){const s=await h.ev(()=>{if(!dlg)return null;finishType();return[$('dlgT').innerText,[...document.querySelectorAll('#dlgO .dopt')].map(b=>b.textContent)]});if(s&&s[0]!==last){last=s[0];h.log('  ',s[0],s[1].join(' | '));if(/dry\.|white tooth|N in Hal|window\.|columns|Nine here/.test(s[0])){await h.sleep(1700);await h.shot('p'+n++)}}
  if(s)await h.ev(W=>{const b=[...document.querySelectorAll('#dlgO .dopt')];(b.find(q=>q.textContent.includes(W))||b.find(q=>/decided|Yes/.test(q.textContent))||b[0]).click()},W);await h.sleep(220);if(!s&&await h.ev(()=>flags.reedsDone&&!cutscene&&fadeT<=0))break}
 await h.sleep(1500);await h.shot('z');h.log(await S());for(const id of['sellaw','c7pilot','c7pub','winboy','dispenser'])await h.talk(id);
 await h.ev(()=>loadMap('abbey','start'));await h.sleep(1300);await h.shot('back');for(const id of['abdema','abman','abcarer','abgirl'])await h.talk(id);
},{max:112000});
