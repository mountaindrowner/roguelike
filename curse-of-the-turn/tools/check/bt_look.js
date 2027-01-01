// what a ground looks like with a fight on it: node bt_look.js <arena> <foe,foe,...> [hour] [friends] ; pictures in cam/btl_<arena>_*
const[,,A='meadow',F='rat,rat,spitrat',HR='12',FR='']=process.argv;
require('./H.js').run('btl_'+A,async h=>{await h.ev(()=>{BTL.on=true});await h.start("",'road');
 const t=await h.ev(([A,F,HR,FR])=>{btParty('fighter',FR==='friends');clock=(HR*60-360+1440)%1440*100;nextTick=clock+100;const L=F.split(',').map((k,i)=>{const m=spawn(k.replace('!',''),20+i%3,5+i,/!/.test(k));return m});const t0=performance.now();btStage({arena:A,foes:L,first:null,done:()=>{}});const t1=performance.now();BTL.noring=1;btFight();return Math.round(t1-t0)},[A,F,+HR,FR]);h.log('staged in',t,'ms');
 await h.sleep(process.env.W||3600);await h.shot('cmd');
 if(!process.env.ONE){await h.ev(()=>{btShot({a:-40,p:10,w:250,d:270,at:[17,15],k:.72,s:9})});await h.sleep(1300);await h.shot('low');await h.ev(()=>btShot({a:30,p:12,w:280,d:300,at:[10.8,15],k:.69,s:9}));await h.sleep(1500);await h.shot('party')}
 h.log(JSON.stringify(await h.ev(()=>({miss:[...(B3.miss||[])],foes:btFoes().map(m=>m.k+':'+(m.next&&m.next.k)),trees:trees.length,gone:trees.filter(t=>t.gone).length,gx:GX.on}))))},{max:78000});
