// shared test harness: const H=require('./H.js'); H.run('name',async h=>{...})
const{chromium}=require('playwright');
exports.run=async(name,fn,o={})=>{const b=await chromium.launch(process.env.GX?{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{});const kill=setTimeout(()=>{console.log(name,'HARD STOP');process.exit(2)},o.max||80000);
 try{const c=await b.newContext(o.ctx||{viewport:{width:1280,height:720}});const p=await c.newPage();if(process.env.GX)await p.addInitScript(()=>localStorage.setItem('cott_gx','1'));if(process.env.CONS)p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log(name,'CONSOLE',m.text().slice(0,400))});p.on('pageerror',e=>console.log(name,'ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')));
 await p.goto('http://localhost:'+(process.env.PORT||8771)+'/'+(o.page||'index.html'));await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title',null,{timeout:20000});
 if(process.env.TURN)await p.evaluate(q=>{if(typeof TRN!=='undefined')TRN.q=q},+process.env.TURN);// TURN=1..3: play it from another side
 const h={p,name,log:(...a)=>console.log(name,...a),ev:(f,a)=>p.evaluate(f,a),sleep:ms=>p.waitForTimeout(ms)};
 h.shot=n=>p.screenshot({path:'cam/'+name+'_'+n+'.png'});
 // answer every dialog: picks = texts to prefer; returns what was said
 h.say=async(picks=[],q=7)=>{let quiet=0;const out=[];for(let i=0;i<200&&quiet<q;i++){await p.waitForTimeout(90);const t=await h.ev(picks=>{if(!dlg)return null;const btn=[...document.querySelectorAll('#dlgO .dopt')];if(!btn.length){finishType();return['',null]}const k=Math.max(0,btn.findIndex(x=>picks.some(q=>x.textContent.includes(q))));const r=[$('dlgN').textContent+': '+$('dlgT').innerText,btn.map(x=>x.textContent.replace(/^\d/,'')).join(' | ')];btn[k].click();return r},picks);if(!t){quiet++;continue}quiet=0;if(t[1]!=null){out.push(t[0]);if(!o.quiet)h.log('  ',t[0].slice(0,150),' [',t[1].slice(0,90),']')}}return out};
 h.perk=()=>h.ev(()=>{const c=[...document.querySelectorAll('#perks.on .perk,#perks.on [data-p],#perks.on button')][0];if(c)c.click()});
 h.wait=async(f,n=120,a)=>{for(let i=0;i<n;i++){if(await h.ev(f,a))return 1;await h.perk();await p.waitForTimeout(100)}h.log('TIMED OUT',String(f).slice(0,80));return 0};
 h.talk=async(id,picks)=>{await h.wait(()=>canAct()&&fadeT<=0&&!dlg);const ok=await h.ev(id=>{const n=npcs.find(n=>n.id===id&&!n.gone);if(!n)return 0;talkTo(n);return 1},id);if(!ok)h.log('NO NPC',id);return h.say(picks)};
 // click a prop by kind (real mouse), then press its option if named
 h.press=async(kind,opt)=>{await h.wait(()=>canAct()&&fadeT<=0&&!dlg);await h.ev(()=>hideInfo());const s=await h.ev(k=>{const a=[];for(let Y=60;Y<640;Y+=4)for(let X=10;X<1270;X+=4){const r=pickRef(X,Y);if(r&&r.t==='prop'&&r.o.kind===k)a.push([X,Y])}return a[a.length>>1]},kind);if(!s){h.log('CANNOT CLICK',kind);return 0}
  await p.mouse.click(s[0],s[1]);await p.waitForTimeout(450);const card=await h.ev(()=>{const e=document.querySelector('#info');return e?e.innerText.replace(/\n+/g,' | ').slice(0,260):''});if(!o.quiet)h.log('  card',kind,':',card);
  if(opt)for(let k=0;k<3;k++){const hit=await h.ev(opt=>{const e=document.querySelector('#info');if(!e||e.style.display==='none')return 0;const b=[...e.querySelectorAll('button,.act')].find(b=>b.textContent.includes(opt));if(b){b.click();return 1}return 0},opt);if(!hit){if(!k)h.log('NO OPTION',opt);break}await p.waitForTimeout(1300);await h.wait(()=>(canAct()&&!travel)||!!dlg,40);await p.waitForTimeout(250)}
  return card};
 h.key=async(k,n=1,ms=260)=>{for(let i=0;i<n;i++){await p.keyboard.press(k);await p.waitForTimeout(ms)}};
 h.start=async(js,map,at)=>{await h.ev(([js,map,at])=>{hideTitle();startChapter('Wren','grell');flags.tut=7;flags.tut_done=1;cutscene=null;flags.met_nettle=1;clock=60000;nextTick=60100;ms('town').seen=ms('road').seen=ms('grove').seen=1;if(js)eval(js);loadMap(map,at||'start')},[js||'',map||'town',at]);await p.waitForTimeout(1700);await h.ev(js=>{qs.pip=qs.pip??0;qs.stew=qs.stew??0;qs.mill=qs.mill??0;if(qs.main<2)qs.main=2;if(js)eval(js);renderQuestHud()},o.after||'')};
 h.go=async(map,at,ms=1500)=>{await h.ev(([m,a])=>{for(let i=0;i<9&&dlg;i++)closeDlg();loadMap(m,a||'start')},[map,at]);await p.waitForTimeout(ms)};
 h.clean=()=>h.ev(()=>{$('toasts').innerHTML=''});
 await fn(h);const er=await p.evaluate(()=>window.__err&&String(window.__err.stack||window.__err).slice(0,600)).catch(()=>null);if(er)console.log(name,'THREW',er)}catch(e){console.log(name,'FAIL',e.message.split('\n')[0])}clearTimeout(kill);await b.close()};
