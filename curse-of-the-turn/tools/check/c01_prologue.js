// the whole prologue by real keys: every line shown, then what the game remembers. arg: skip
const {chromium}=require('playwright');const skip=process.argv[2]==='skip';const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8771/index.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{try{localStorage.clear()}catch(e){};window.__L=[];window.__last='';setInterval(()=>{if(typeof LST==='undefined')return;const s=[LST.on?'':'(off)',LST.box&&LST.box.text,LST.sys&&LST.sys.t,LST.card&&LST.card.s,LST.menu&&('MENU '+LST.menu.p.id),LST.reach&&'REACH',LST.cut&&('CUT '+(LST.cut.k||JSON.stringify(Object.keys(LST.cut))))].filter(Boolean).join(' | ');if(s!==window.__last){window.__last=s;window.__L.push([LST.t.toFixed(1),s])}},60)});
await p.evaluate(()=>{showCreate()});await p.waitForTimeout(400);await p.evaluate(()=>{selH=0;const i=document.querySelector('#create input');if(i)i.value='Wren';newGame()});await p.waitForTimeout(800);
console.log('state',await p.evaluate(()=>state+' on:'+LST.on));
let shots=0;const t0=Date.now();
if(skip){await p.waitForTimeout(3000);await p.keyboard.press('Escape');await p.waitForTimeout(300);await p.keyboard.press('Escape')}
else for(;;){const st=await p.evaluate(()=>({on:LST.on,box:!!LST.box,menu:!!LST.menu,reach:!!LST.reach,t:LST.t,sys:LST.sys&&LST.sys.t,cut:!!LST.cut,stone:LST.party.filter(q=>q.stone).length}));if(!st.on)break;if(Date.now()-t0>260000){console.log('TIMEOUT',JSON.stringify(st));break}
  if(st.sys&&/scar|duck/.test(st.sys)&&shots<4){await p.screenshot({path:'cam/pro1_'+(shots++)+'.png'})}
  if(st.stone===4&&shots<5){shots=5;await p.waitForTimeout(700);await p.screenshot({path:'cam/pro1_still.png'})}
  if(st.box||st.menu||st.reach){await p.keyboard.press('Enter');await p.waitForTimeout(140)}else await p.waitForTimeout(160)}
await p.waitForTimeout(6000);
const L=await p.evaluate(()=>window.__L);fs.writeFileSync('pro1'+(skip?'s':'')+'.log',L.map(l=>l.join('  ')).join('\n'));
console.log('after',await p.evaluate(()=>JSON.stringify({state,map:cur&&cur.id,hand:flags.hand,name:flags.name,hero:leader().name,prologue:flags.prologue,tut:flags.tut,dlg:!!dlg,line:dlg?document.getElementById('dlgT').textContent:'',cut:cutscene})));
await p.screenshot({path:'cam/pro1_after'+(skip?'s':'')+'.png'});console.log('errors',JSON.stringify(errs));await b.close()})();
