// The sellers' lines: coming back, after a sale, not enough gold, and the word called after him.
//   node vend.js        (needs the game served on 8771)
const H=require('./H.js');
H.run('vend',async h=>{
 const toasts=()=>h.ev(()=>[...document.querySelectorAll('#toasts .toast')].map(e=>e.textContent));
 const open=async id=>{await h.wait(()=>canAct()&&fadeT<=0&&!dlg);await h.ev(id=>{const n=npcs.find(n=>n.id===id&&!n.gone);if(!n)throw new Error('no '+id);P.x=P.rx=n.x;P.y=P.ry=n.y+1;talkTo(n)},id);await h.sleep(120);return line()};
 const line=()=>h.ev(()=>{if(!dlg)return'(closed)';finishType();return $('dlgN').textContent+': '+$('dlgT').innerText+'   ['+[...document.querySelectorAll('#dlgO .dopt')].map(x=>x.textContent.replace(/^\d/,'').slice(0,26)).join(' | ')+']'});
 const pick=async t=>{const ok=await h.ev(t=>{finishType();const b=[...document.querySelectorAll('#dlgO .dopt')].find(x=>x.textContent.includes(t));if(!b)return 0;b.click();return 1},t);if(!ok)h.log('  NO OPTION',t);await h.sleep(150);const l=await line();h.log('   >',t,'=>',l.slice(0,170));return l};
 await h.start("flags.stew_done=1;inv.gold=34;",'town',[31,21]);await h.ev(()=>{VC.rec=[]});
 h.log('--- Bramble, first time, 34 gold');h.log('  ',await open('bramble'));await pick('Potions');await pick('Potion');await pick('Potion');await pick('Potion');await pick('That is all');await pick('Goodbye');await h.sleep(900);h.log('   called after him:',JSON.stringify(await toasts()),'gold',await h.ev(()=>inv.gold));
 await h.clean();
 h.log('--- Bramble again, 4 gold: the stew is refused');let seen=new Set();for(let i=0;i<6;i++){seen.add((await open('bramble')).split('   [')[0]);await h.ev(()=>closeDlg())}h.log('   greetings on coming back:',JSON.stringify([...seen]));
 await open('bramble');await pick('stew');await pick('Goodbye');await h.sleep(600);await h.clean();
 h.log('--- Fennel, 30 gold');h.log('  ',await open('fennel'));await h.ev(()=>{inv.gold=30});await pick('Buy');await pick('Potion');await pick('Potion');await pick('That is all');await pick('Goodbye');await h.sleep(900);h.log('   called after him:',JSON.stringify(await toasts()));await h.clean();
 seen=new Set();for(let i=0;i<8;i++){seen.add((await open('fennel')).split('   [')[0]);await h.ev(()=>closeDlg())}h.log('   greetings on coming back:',JSON.stringify([...seen]));
 h.log('--- Marigold');await h.go('inn');h.log('  ',await open('marigold'));await pick('Goodbye');await h.sleep(900);h.log('   called after him:',JSON.stringify(await toasts()));await h.clean();
 seen=new Set();for(let i=0;i<8;i++){seen.add((await open('marigold')).split('   [')[0]);await h.ev(()=>closeDlg())}h.log('   greetings on coming back:',JSON.stringify([...seen]));
 await open('marigold');await pick('Sleep until morning');await pick('Goodbye');await h.sleep(4300);h.log('   woke at',await h.ev(()=>hhmm()),JSON.stringify(await toasts()));await h.shot('morn');await h.clean();await h.sleep(1200);
 await open('marigold');await pick('Rest until evening');await pick('Goodbye');await h.sleep(4300);h.log('   rested till',await h.ev(()=>hhmm()),JSON.stringify(await toasts()));await h.clean();
 h.log('--- Sorrel at her stall, after the drain');await h.ev(()=>{flags.tollSeen=1;flags.bowl=1;flags.rtOut=1});await h.go('roots');
 h.log('  ',await open('sorrelm'));await pick('Goodbye');await h.sleep(900);h.log('   called after him:',JSON.stringify(await toasts()));await h.clean();h.log('  ',await open('sorrelm'));await pick('Goodbye');await h.sleep(900);h.log('   called after him:',JSON.stringify(await toasts()));
 h.log('--- what he sees is read, not said');await h.ev(()=>showLine('The door is barred.'));await h.sleep(200);await h.ev(()=>closeDlg());
 const rec=await h.ev(()=>VC.rec.filter(r=>r.kind!=='branch').map(r=>r.kind+' '+r.who+': '+r.text));h.log('SPOKEN ('+rec.length+')');for(const r of rec)h.log('   ',r);
 h.log('flags',await h.ev(()=>JSON.stringify(Object.keys(flags).filter(k=>/^met_|sorrelKept/.test(k)))));
});
