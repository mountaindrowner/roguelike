// taking back a turn in Emberstead: after a load, after a scene, after a second start. node c10_undo.js
const H=require('./H.js'),{B,kit}=require('./c10_lib.js');
H.run('c10undo',async h=>{const K=kit(h);
 const T=()=>h.ev(()=>JSON.stringify([P.x,P.y,clock,inv.stones,canAct(),cutscene,!!dlg,!!travel,modal,state,fadeT,busy=typeof busy==='undefined'?0:busy,document.activeElement&&document.activeElement.tagName]));
 const step=async n=>{const a=await T();await h.p.keyboard.press('ArrowDown');await h.sleep(700);const b=await T();await h.ev(()=>undo());await h.sleep(300);h.log(n,a,b,await T())};
 const C=B+"flags.emb=1;flags.barn=1;flags.coats='lost';qs.ember=2;inv.stoneMax=inv.stones=9;";
 await h.start(C,'ember','baths');await h.sleep(1500);await K.at(30,12);await h.ev(()=>autoSave());await h.p.reload();await h.p.waitForFunction(()=>typeof state!=='undefined'&&state==='title',null,{timeout:20000});await h.ev(()=>loadGame());await h.sleep(2600);await step('after load');
 await h.ev(()=>ebSale('saw'));await h.wait(()=>!!dlg,80);await K.play(()=>flags.badge&&!cutscene);await h.sleep(800);await step('after the sale');
 await h.start(C,'ember','baths');await h.sleep(1500);await h.ev(()=>{c6Hide();cutscene=null;if(dlg)closeDlg()});await K.at(30,12);await h.sleep(500);await step('second start')},{max:70000});
