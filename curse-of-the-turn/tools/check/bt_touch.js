// a fight by touch or mouse alone: node bt_touch.js [mouse]
const M=process.argv[2]==='mouse';require('./H.js').run('bt_touch',async h=>{await h.wait(()=>$('btS0')&&$('btS0').classList.contains('on'));await h.sleep(900);
 const hit=async(x,y)=>M?h.p.mouse.click(x,y):h.p.touchscreen.tap(x,y),el=async s=>{const r=await h.ev(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},s);if(r)await hit(...r);return!!r};
 await el('#btS0 .go');await h.wait(()=>canAct()&&btRoam());await h.sleep(400);await h.ev(()=>{btMeet(mons.find(btIsFoe),'step')});
 const st=()=>h.ev(()=>({ph:BTL.st&&BTL.st.phase,mode:btU.mode,ask:!!btU.ask,foes:BTL.st?btFoes().map(m=>m.hp).join():'',hp:party.map(p=>p.hp).join()}));let taps=0,t0=Date.now(),last='';
 while(Date.now()-t0<46000){const s=await st(),k=JSON.stringify(s);if(k!==last){last=k;h.log(((Date.now()-t0)/1000).toFixed(0),k)}if(!s.ph&&taps)break;
  if(s.mode==='menu'){const ok=await el('#btM .btC')||await el('#btM button')||await el('#btM [data-i]');taps++;if(!ok)h.log('no menu button',await h.ev(()=>(document.querySelector('[id^=btM]')||{}).outerHTML||'none').then(x=>x.slice(0,500)));await h.sleep(350)}
  else if(s.mode==='aim'){const p=await h.ev(()=>{const m=btU.tg||btFoes()[0],q=btHead(m,.5);return[q[0],q[1]]}).catch(e=>null);if(p)await hit(...p);taps++;await h.sleep(350)}
  else{if(s.ph==='won')await hit(200,300);else await hit(190,420);await h.sleep(260)}}
 h.log('taps',taps,JSON.stringify(await st()))},{page:'index.html?battle',max:70000,ctx:M?undefined:{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}});
