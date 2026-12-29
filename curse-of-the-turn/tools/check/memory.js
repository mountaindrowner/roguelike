// How much picture memory the game holds as he goes back and forth, on a phone or a desk screen: what is in use, the most it
// reached before the browser tidied up, and what the graphics chip holds. [PAGE=other.html] node memory.js [phone|desk] [gx|pen] [rounds]
const{chromium,devices}=require('playwright');const phone=process.argv[2]!=='desk',gx=process.argv[3]!=='pen',N=+process.argv[4]||3;const tag=(process.env.PAGE||'index')+' '+(phone?'phone':'desk')+' '+(gx?'gx':'pen');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--expose-gc']});const kill=setTimeout(()=>{console.log(tag,'HARD STOP');process.exit(2)},110000);
 const c=await b.newContext(phone?{...devices['iPhone 13 landscape'],defaultBrowserType:undefined}:{viewport:{width:1440,height:800},deviceScaleFactor:2});const p=await c.newPage();p.on('pageerror',e=>console.log(tag,'ERR',e.message));
 await p.addInitScript(g=>{localStorage.setItem('cott_gx',g?'1':'0');
  const C=window.__c=new Map();let id=0;const o=document.createElement.bind(document);document.createElement=function(t){const e=o(...arguments);if(/^canvas$/i.test(t)){const at=(new Error().stack||'').split('\n').slice(2,5).map(s=>(/at (\S+)/.exec(s)||[])[1]).join('<');C.set(++id,[new WeakRef(e),at])}return e};
  window.CM=()=>{let by=0,n=0;const G={};for(const[k,[r,at]]of C){const c=r.deref();if(!c){C.delete(k);continue}const s=c.width*c.height*4;by+=s;n++;G[at]=(G[at]||0)+s}return{MB:by/1048576,n,G}};
  // what the chip holds
  const T=window.__t={MB:0};const P=WebGLRenderingContext.prototype,ti=P.texImage2D,dt=P.deleteTexture,bt=P.bindTexture;P.bindTexture=function(a,t){this._bt=t;return bt.call(this,a,t)};P.texImage2D=function(...a){const t=this._bt,s=a.length>6?a[3]*a[4]*4:a[5].width*a[5].height*4;if(t){T.MB+=(s-(t._s||0))/1048576;t._s=s}return ti.apply(this,a)};P.deleteTexture=function(t){if(t&&t._s){T.MB-=t._s/1048576;t._s=0}return dt.call(this,t)};
  window.PEAK=0;setInterval(()=>{PEAK=Math.max(PEAK,CM().MB)},120)},gx);
 await p.goto('http://localhost:8771/'+(process.env.PAGE||'index')+'.html');await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title');
 const wait=ms=>p.waitForTimeout(ms),clear=()=>p.evaluate(()=>{for(let i=0;i<12&&dlg;i++){finishType();choose(0)}if(typeof cutscene!=='undefined')cutscene=null});
 const look=async n=>{const r=await p.evaluate(()=>{const k=PEAK;gc();PEAK=0;return new Promise(r=>setTimeout(()=>{gc();const m=CM();r([k,m.MB,m.n,__t.MB,cw+'x'+ch,Object.entries(m.G).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([a,b])=>a+' '+(b/1048576).toFixed(0)).join(' | ')])},60))});console.log(tag,n.padEnd(12),'most',r[0].toFixed(0).padStart(4),'held',r[1].toFixed(0).padStart(4),'MB in',r[2],'chip',r[3].toFixed(0),r[4],n.endsWith('*')?r[5]:'')};
 await p.evaluate(()=>{hideTitle();startChapter('Wren','grell');flags.tut=7;flags.tut_done=1;cutscene=null;flags.met_nettle=1;clock=60000;nextTick=60100;qs.main=2;qs.mill=1;loadMap('millhouse','start')});await wait(1500);await clear();await look('house');
 const go=async(m,n)=>{await p.evaluate(m=>{travel=null;fadeT=0;goMap(m,'start')},m);await wait(700);await p.waitForFunction(()=>fadeT===0&&fadeA<.05,null,{timeout:9000}).catch(()=>{});await clear();
  await p.evaluate(()=>{const o=[[1,0],[1,0],[0,1],[-1,0]];o.forEach(([x,y],k)=>setTimeout(()=>{lastAct=0;if(!travel&&fadeT===0)act(x,y)},k*200))});await wait(1100);await look(n)};
 await p.evaluate(()=>{const w=WINDINGS[Object.keys(WINDINGS)[0]];window.W0=w;flags['wind_'+w.id]={runs:1,clears:0,hist:[]};windStart(w,{x:P.x,y:P.y-1,to:w.id})});await wait(3000);await clear();await look('knot 1');
 await p.evaluate(()=>{WND.fl=3;goMap(windKeeper(W0),'start','stairs')});await wait(2200);await look('keeper');await p.evaluate(()=>{WND.cleared=1;mons=[];combat=false;windEnd('clear')});await wait(3500);await clear();await look('house');
 for(let i=0;i<N;i++){for(const m of['road','town','inn','town','road','millhouse'])await go(m,m+(i===N-1?' *':''))}
 clearTimeout(kill);await b.close()})();
