// the waking in the Hollow, played as it comes. node wake_now.js [pen] [phone]: pictures at fixed moments in cam/wake*_*.png
const H=require('./H.js'),A=process.argv.slice(2),pen=A.includes('pen'),ph=A.includes('phone'),N='wake'+(pen?'pen':'')+(ph?'phone':'');
H.run(N,async h=>{const p=h.p;await h.ev(g=>{localStorage.cott_gx=g},pen?'0':'1');await p.reload();await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title');
 await h.ev(()=>{hideTitle();startChapter('Wren','grell')});
 const at=async(s,n)=>{await h.wait(s=>HLW.t>=s||!HLW.on,300,s);await h.shot(n)};
 for(const[s,n]of[[3,'a'],[6,'b'],[8.2,'c'],[10.9,'d'],[12.6,'e'],[14.4,'f'],[17.2,'g'],[18.6,'h']])await at(s,n);
 await h.wait(()=>!!dlg);await h.sleep(900);await h.shot('i');h.log('tut',await h.ev(()=>flags.tut+' '+cutscene+' '+Math.round(1000/PFT.a)+'fps '+SC));
 for(let i=0;i<8;i++){const d=await h.ev(()=>{if(!dlg)return 0;finishType();const b=document.querySelector('#dlgO .dopt');if(b){const t=b.textContent;b.click();return t}return 1});if(/finger/.test(d))break;await h.sleep(150)}
 await h.wait(()=>HLW.st===2);for(const[s,n]of[[.9,'j'],[1.35,'k'],[1.6,'l'],[2.2,'m'],[2.9,'n'],[4.5,'o']]){await h.wait(s=>HLW.w>=s,60,s);await h.shot(n)}
 await h.say();await h.sleep(900);await h.shot('p');h.log('after',await h.ev(()=>JSON.stringify([cur.id,flags.tut,cutscene,HLW.on,P.x,P.y,P.lift,decorAudit().unruled,decorAudit().violations.length,B3.miss?[...B3.miss]:0])));
},Object.assign({max:85000},ph?{ctx:{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}}:{}));
