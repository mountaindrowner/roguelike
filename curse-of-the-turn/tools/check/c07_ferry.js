// Ferrymoor. node c07_ferry.js line|boom|walk|turn
const H=require('./H.js'),{C7S}=require('./c07_open.js');const g=process.argv[2]||'line';
const F=C7S+"flags.south=flags.linnGone=flags.packet=flags.linnBack=1;flags.rauths=7;inv.gold=9;clock=(8*60-360+1440*15)*100;";exports.F=F;
if(require.main===module)H.run('c07f'+g,async h=>{const S=()=>h.ev(()=>JSON.stringify({map:cur.id,P:[P.x,P.y],cs:cutscene,q:Q('south'),bow:flags.bow,ask:flags.fmask,tally:flags.tally,hud:$('quest').innerText.split('\n')[1]}));
 if(g==='walk'||g==='turn'){await h.start(F+"flags.sellaMet=1;flags.bow='line';flags.tally=1;",'ferrymoor','quay');await h.sleep(1500);h.log(await S(),await h.ev(()=>JSON.stringify(decorAudit())),await h.ev(()=>JSON.stringify([...(B3.miss||[])])));
  if(g==='turn'){for(const q of[1,2,3]){await h.ev(q=>{TRN.q=q},q);await h.sleep(900);await h.shot('q'+q)}return}
  await h.shot('a');for(const[n,x,y]of[['b',12,17],['c',47,18],['d',26,6],['e',45,6],['f',17,22]]){await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov()},[x,y]);await h.sleep(900);await h.shot(n)}return}
 await h.start(F,'ferrymoor','quay');await h.sleep(900);await h.shot('0');await h.ev(()=>startTravel(18,17));await h.wait(()=>cutscene==='c6'&&!!dlg,120);await h.sleep(700);await h.shot('1');let n=2;
 for(let k=0;k<400;k++){const s=await h.ev(()=>{if(!dlg)return null;finishType();return[$('dlgT').innerText,[...document.querySelectorAll('#dlgO .dopt')].map(b=>b.textContent)]});if(s){h.log('  ',s[0],s[1].join('|'));if(s[1].length>1){await h.shot('pick');}await h.ev(g=>{const b=[...document.querySelectorAll('#dlgO .dopt')];(b.find(q=>q.textContent.includes(g==='line'?'line':'Stop'))||b[0]).click()},g);if(/shoulder|before you do/.test(s[0])){for(let i=0;i<5;i++){await h.sleep(480);await h.shot('g'+i)}}}
  else{const t=await h.ev(()=>FM.on?FM.t:-1);if(t>3.6&&n<9){await h.shot(''+n++);await h.sleep(120);continue}if(t<0&&await h.ev(()=>!!flags.bow&&!cutscene))break}await h.sleep(150)}
 await h.sleep(1500);await h.shot('after');h.log(await S());for(const id of['pieseller','oldpilot','appra'])await h.talk(id,['Did you','Goodbye']);await h.talk('sailorc');await h.wait(()=>!!dlg,40);await h.sleep(600);await h.shot('tally');await h.say([],14);await h.sleep(800);h.log(await S());
},{max:112000,quiet:0});
