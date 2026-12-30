// The Western Stair, played. node c08_stair.js up|tooth|breath|slow [with|stays|later]
const H=require('./H.js');const g=process.argv[2]||'up',w=process.argv[3]||'with';
const R={with:'up',stays:'abbey',later:'share'}[w];
const F=`flags.reeds="${R}";flags.reedsDone=1;flags.sella="${w}";flags.girl="${w==='stays'?'abbey':'coast'}";flags.tooth=2;flags.south=flags.linnGone=flags.packet=flags.linnBack=flags.sellaMet=flags.fmask=flags.tally=flags.sunk=flags.glAns=flags.glReg=flags.replied=1;flags.bow='line';qs.south=10;inv.gold=9;clock=(8*60-360+1440*15)*100;`;exports.F=F;
if(require.main===module)H.run('c08s'+g+(process.argv[3]||''),async h=>{const S=()=>h.ev(()=>JSON.stringify({map:cur.id,P:[P.x,P.y],cs:cutscene,q:Q('west'),clock:hhmm(),tg:flags.toothGiven,tag:flags.tag,pul:flags.pulled,bm:flags.berenMet,tb:flags.tubed,hud:$('quest').innerText.split('\n')[1]}));
 let n=0;const play=async(end,pick,max=420,every=9)=>{let last='',q=0;for(let k=0;k<max;k++){const s=await h.ev(()=>{if(!dlg)return null;finishType();return[$('dlgT').innerText,[...document.querySelectorAll('#dlgO .dopt')].map(b=>b.textContent)]});
   if(s&&s[0]!==last){last=s[0];h.log('  ',s[0],'|',s[1].join('|'));await h.sleep(250);await h.shot(String(n++).padStart(2,'0'))}
   if(s)await h.ev(p=>{const b=[...document.querySelectorAll('#dlgO .dopt')];if(b.length)(b.find(q=>q.textContent.includes(p))||b[0]).click();else if(typeof dlgNext==='function')dlgNext();else $('dlg').click()},pick);
   else if(++q%every===0)await h.shot(String(n++).padStart(2,'0'));
   if(!s&&await h.ev(end))return 1;await h.sleep(170)}h.log('STUCK',await S());return 0};
 if(g==='up'){await h.start(F,'ferrymoor','quay');await h.sleep(1200);h.log(await S());await h.ev(id=>{talkTo(npcs.find(n=>n.id===id))},{with:'sellaw',stays:'c7pilot',later:'c7pub'}[w]);await play(()=>cur.id==='stair'&&!cutscene&&fadeT<=0,w==='with'?'go up':'Take us',420,14);await h.sleep(2500);await h.shot('land');h.log(await S());return}
 await h.start(F+'flags.c7end=1;flags.west=1;','stair','start');await h.sleep(900);h.log(await S());
 if(g==='tooth'){await h.ev(()=>startTravel(10,33));await h.sleep(3500);await h.ev(()=>talkTo(npcs.find(n=>n.id==='avfather')));await play(()=>!!flags.toothGiven&&!cutscene,'Hold out');h.log(await S());await h.talk('avfather');for(const id of['avgraz','avflour','avq0','avq2','avap1','beren',w==='with'?'avsella':w==='stays'?'avmum':'avpub'])h.log(id,JSON.stringify(await h.talk(id,['Scratch','Goodbye'])));return}
 await h.ev(()=>{flags.toothGiven=1;flags.tooth=3;AV.gave=AV.t;questTick()});
 if(g==='slow'){// he does nothing: it comes anyway
  await h.ev(()=>{AV.gave=AV.t-66});const ok=await h.wait(()=>!!flags.tag,90);h.log('comes by itself:',ok);await play(()=>!!flags.berenMet&&!cutscene,'Look at',520,7);h.log(await S());return}
 await h.ev(()=>startTravel(22,33));await play(()=>!!flags.berenMet&&!cutscene,'Pull',520,6);h.log(await S());await h.sleep(3500);await h.shot('go1');await h.sleep(3000);await h.shot('go2');
 await h.ev(()=>startTravel(12,21));await h.sleep(5500);await h.shot('wall');await h.ev(()=>talkTo(npcs.find(n=>n.id==='beren')));await play(()=>!!flags.tubed&&!cutscene,'Take the tube');await h.sleep(1200);await h.shot('end');h.log(await S(),await h.ev(()=>JSON.stringify([props.some(p=>p.kind==='avchest'),npcs.filter(n=>!n.gone).map(n=>n.id+n.x+','+n.y)])));
},{max:112000,quiet:0});
