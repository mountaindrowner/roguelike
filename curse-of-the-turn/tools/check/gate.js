// the load gate on a phone. node gate.js slow|dead|models|chip|ok     (PEN=1: without the graphics chip)
const how=process.argv[2]||'ok';if(!process.env.PEN)process.env.GX='1';
require('./H.js').run('gate_'+how,async h=>{const p=h.p;let cut=how==='dead';const st=()=>h.ev(()=>JSON.stringify({state,map:cur&&cur.id,card:$('pxw').className,ask:!!LDG.ask,last:LDG.last,log:LDG.log,gx:GX.on,b3:B3.ok,err:GX.errs,bad:cur&&state==='play'?ldgLook(pxNeeds2()):''}));
 await h.ev(()=>{window.pxNeeds2=()=>[...pxNeeds(cur.id)].filter(k=>PXD[k])});
 if(how==='slow')await p.route('**/px/*.png',async r=>{await new Promise(f=>setTimeout(f,1500+Math.random()*2500));await r.continue()});
 if(how==='dead')await p.route('**/px/*.png',r=>cut?r.abort():r.continue());
 await h.ev(()=>{for(const k in PXB)delete PXB[k];showCreate();newGame()});
 if(how==='dead'){await h.sleep(500);await h.wait(()=>!!LDG.ask,80);await h.shot('ask');h.log('asked',await st());cut=false;await p.click('#pxw [data-l="1"]')}
 if(how==='slow'){await h.sleep(1900);await h.shot('start')}
 await h.wait(()=>state==='prologue',200);h.log('prologue',await st());await h.sleep(300);
 await h.ev(()=>{LST.on=false;if(LST.cv)LST.cv.style.display='none';startChapter('Wren','grell');flags.tut=9;flags.cart=1;cutscene=null;HLW.on=false;CSC.black=0;CSC.hold=0;CSC.live=false;$('dlg').classList.remove('on');dlg=null});
 await h.wait(()=>!LDG.g&&fadeA<.05,160);h.log('hollow',await st());
 await h.ev(()=>{goMap('road',[24,18])});await h.sleep(520);await h.shot('mid');if(how==='models'||how==='chip')await h.wait(()=>cur.id==='road',90);
 if(how==='models'){await h.ev(()=>{const f=b3Up;let n=0;for(const M of B3.mesh.values()){B3.gl.deleteBuffer(M.vb);B3.gl.deleteBuffer(M.ib)}B3.key='';loadMap('road',[24,18]);for(const M of B3.mesh.values()){M.vb=B3.gl.createBuffer();M.ib=B3.gl.createBuffer();B3.gl.bindBuffer(B3.gl.ARRAY_BUFFER,M.vb);B3.gl.bufferData(B3.gl.ARRAY_BUFFER,M.keep.V.byteLength,B3.gl.STATIC_DRAW);B3.gl.bindBuffer(B3.gl.ELEMENT_ARRAY_BUFFER,M.ib);B3.gl.bufferData(B3.gl.ELEMENT_ARRAY_BUFFER,M.keep.I.byteLength,B3.gl.STATIC_DRAW)}})}
 if(how==='chip')await h.ev(()=>B3.gl.getExtension('WEBGL_lose_context').loseContext());
 await h.wait(()=>!LDG.g&&fadeT<=0&&fadeA<.05&&cur.id==='road',250);await h.sleep(300);h.log('road',await st());await h.shot('road');
},{max:88000,ctx:{viewport:{width:390,height:736},deviceScaleFactor:2,isMobile:true,hasTouch:true}});
