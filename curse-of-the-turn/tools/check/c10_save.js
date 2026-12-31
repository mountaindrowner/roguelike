// node c10_save.js: an old save from the end of C09 at Hemmer's Rest rides on; and each stage survives a reload
const H=require('./H.js'),{B,kit}=require('./c10_lib.js');
H.run('c10save',async h=>{const K=kit(h);await h.start(B+"flags.sella='stays';",'hemmer','cage');await K.prop('hycage',0);await h.sleep(300);h.log('cage',await h.ev(()=>JSON.stringify(FL.hycage.acts.map(a=>[a.n,!!a.cond()])).slice(0,200)),await h.ev(()=>FL.hycage.d()),await h.ev(()=>JSON.stringify(mainGoal())));
 for(const[f,m]of[["flags.emb=1;qs.ember=0",'embaths'],["flags.barn=1",'ember'],["flags.coats='lost'",'ember'],["flags.badge='saw'",'ember'],["flags.dupe=1",'embaths'],["flags.bathPress='lift';flags.bridge=1;flags.c10end=1",'embaths']]){
  await h.ev(([f,m])=>{eval(f);cutscene=null;loadMap(m,'start');for(let i=0;i<4;i++)questTick();autoSave()},[f,m]);await h.sleep(900);
  h.log(f,'|',await h.ev(()=>JSON.stringify({q:Q('ember'),hud:$('quest').innerText.split('\n')[1],goal:goalPoint(),main:mainGoal(),n:npcs.map(n=>n.id).join()})))}
 h.log('kept',await h.ev(()=>JSON.stringify(nthKeep().map(k=>k[0]))));await h.sleep(300);
 const s=await h.ev(()=>Object.keys(localStorage).join());h.log(s);await h.p.reload();await h.wait(()=>state==='title',80);await h.ev(()=>{const b=[...document.querySelectorAll('button')].find(b=>/continue/i.test(b.textContent)&&b.offsetParent);b&&b.click()});await h.sleep(3500);h.log('reloaded',await h.ev(()=>JSON.stringify([state,cur&&cur.id,flags&&flags.c10end,cutscene,dlg&&1])))},{max:70000});
