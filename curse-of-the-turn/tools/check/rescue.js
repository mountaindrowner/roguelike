// the picture is taken away for good, in five ways: does the game come back by itself, where he was, with what he had?
// node rescue.js blank|full|build|frame|knot|twice|lie
const{chromium}=require('playwright');const how=process.argv[2]||'blank';(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});const kill=setTimeout(()=>{console.log(how,'HARD STOP');process.exit(2)},70000);const p=await(await b.newContext({viewport:{width:900,height:520}})).newPage();let loads=0;
 p.on('load',()=>loads++);p.on('pageerror',e=>console.log(how,'ERR',e.message));p.on('console',m=>{if(/starting afresh/.test(m.text()))console.log(how,m.text())});
 await p.addInitScript(()=>{localStorage.setItem('cott_gx','1');const C=window.__c=[];const o=document.createElement.bind(document);document.createElement=function(t){const e=o(...arguments);if(/^canvas$/i.test(t))C.push(new WeakRef(e));return e}});
 if(how==='lie')await p.addInitScript(()=>{const f=CanvasRenderingContext2D.prototype.getImageData;CanvasRenderingContext2D.prototype.getImageData=function(...a){const d=f.apply(this,a);if(a[2]===1&&a[3]===1)d.data[3]=Math.random()*256;return d}});
 await p.goto('http://localhost:8771/'+(process.env.PAGE||'index.html'));await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title');const wait=ms=>p.waitForTimeout(ms),clear=()=>p.evaluate(()=>{for(let i=0;i<12&&dlg;i++){finishType();choose(0)}cutscene=null});
 await p.evaluate(()=>{hideTitle();startChapter('Wren','grell');flags.tut=7;flags.tut_done=1;cutscene=null;flags.met_nettle=1;clock=60000;nextTick=60100;qs.main=2;qs.mill=1;loadMap('millhouse','start')});await wait(1500);await clear();
 if(how==='knot'){await p.evaluate(()=>{const w=WINDINGS[Object.keys(WINDINGS)[0]];flags['wind_'+w.id]={runs:1,clears:0,hist:[]};windStart(w,{x:P.x,y:P.y-1,to:w.id})});await wait(3000);await clear()}
 await p.evaluate(()=>{inv.gold=777;inv.gear.push('mail')});
 const say=async n=>console.log(how,n,'loads',loads,await p.evaluate(()=>JSON.stringify({state,map:cur&&cur.id,at:P&&[P.x,P.y],gold:inv&&inv.gold,mail:inv&&inv.gear.includes('mail'),card:!!document.getElementById('rsc')&&document.getElementById('rsc').textContent,wnd:!!WND})));await say('before');
 const blank=()=>p.evaluate(()=>{for(const r of __c){const c=r.deref();if(!c)continue;try{const g=c.getContext('2d');if(g){g.save();g.setTransform(1,0,0,1,0,0);CanvasRenderingContext2D.prototype.clearRect.call(g,0,0,c.width,c.height);g.restore()}}catch(e){}}const x=B3.gl.getExtension('WEBGL_lose_context');x&&x.loseContext()});
 if(how==='blank'||how==='knot'||how==='twice')await blank();
 if(how==='full')await p.evaluate(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(){return this._k?g.apply(this,arguments):null};for(const r of __c){const c=r.deref();if(c)c._k=1}goMap('road','start')});
 if(how==='build')await p.evaluate(()=>{MAPS.road.onLoad=()=>{throw new Error('made to fail')};goMap('road','start')});
 if(how==='frame')await p.evaluate(()=>{paintWorld=()=>{throw new Error('made to fail')}});
 await wait(how==='lie'?14000:/blank|knot|twice/.test(how)?9500:1500);await p.waitForFunction(()=>typeof state!=='undefined'&&state==='play'&&!document.getElementById('rsc'),null,{timeout:20000}).catch(()=>console.log(how,'!! did not come back'));await wait(3000);await say('after');await p.screenshot({path:'cam/rsc_'+(process.env.PAGE?'old_':'')+how+'.png'});
 if(how==='twice'){await blank();await wait(8000);await say('again');await p.screenshot({path:'cam/rsc_twice2.png'})}
 clearTimeout(kill);await b.close()})();
