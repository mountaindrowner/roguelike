// the end of the prologue, from "Now..." on: node blast.js [w h] [lean]   -> cam/blast<w>_NN.png
const w=+(process.argv[2]||1280),h=+(process.argv[3]||720),lean=process.argv[4];const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8771/index.html?turn');await p.waitForTimeout(1500);
await p.evaluate(()=>{window.__ev=[];const say=ltSay;ltSay=t=>{__ev.push([LST.t.toFixed(1),t]);return ltWait(.7)};ltChoose=()=>ltWait(.3).then(()=>0);ltScript=async()=>{LST.battle=LST.t;LST.battleT=LST.t;await ltWait(.8);await ltRevoke(LST.party.find(q=>q.hero));__ev.push([LST.t.toFixed(1),'over']);window.__done=1};ltStart('Wren','fighter',()=>{})});
let n=0,t0=null;const S=Date.now();while(Date.now()-S<55000){const q=await p.evaluate(()=>({c:!!LST.charge,ch:LST.charge,b:LST.beam,t:LST.t,sh:LST.grab&&LST.grab.t0,fl:LST.party&&LST.party[0].fly&&1,d:window.__done,r:!!LST.reach}));if(q.d)break;if(!q.c&&!q.b){await p.waitForTimeout(60);continue}
 if(lean&&q.r&&q.t-q.ch>1){await p.keyboard.press(lean);}
 await p.screenshot({path:'cam/blast'+w+'_'+String(n++).padStart(2,'0')+'.png'});await p.waitForTimeout(330)}
console.log(n,'shots',await p.evaluate(()=>JSON.stringify([__ev,LST.hand])),'errors',JSON.stringify(errs));await b.close()})();
