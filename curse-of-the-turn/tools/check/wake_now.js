// the waking in the Hollow, played as it comes. node wake_now.js [pen] [phone]: pictures at fixed moments in cam/wake*_*.png
const H=require('./H.js'),A=process.argv.slice(2),pen=A.includes('pen'),ph=A.includes('phone'),N='wake'+(pen?'pen':'')+(ph?'phone':'');
H.run(N,async h=>{const p=h.p;await h.ev(g=>{localStorage.cott_gx=g},pen?'0':'1');await p.reload();await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title');
 await h.ev(()=>{hideTitle();startChapter('Wren','grell')});
 const at=async(s,n)=>{await h.wait(s=>HLW.t>=s||!HLW.on,300,s);await h.shot(n)};
 for(const[s,n]of A.includes('quick')?[[14.95,'g'],[17.6,'h2'],[19.8,'h4']]:[[2.6,'a'],[4.9,'b'],[8.9,'d'],[11.9,'e'],[13.6,'f'],[14.95,'g'],[16.4,'h'],[17.5,'h2'],[18.9,'h3'],[19.8,'h4']])await at(s,n);
 await h.wait(()=>!!dlg);await h.sleep(900);await h.shot('i');h.log('tut',await h.ev(()=>flags.tut+' '+cutscene+' '+Math.round(1000/PFT.a)+'fps '+SC));
 for(let i=0;i<8;i++){const d=await h.ev(()=>{if(!dlg)return 0;finishType();const b=document.querySelector('#dlgO .dopt');if(b){const t=b.textContent;b.click();return t}return 1});if(/finger/.test(d))break;await h.sleep(150)}
 await h.wait(()=>HLW.st===2);for(const[s,n]of[[.5,'j'],[1.3,'k'],[2.05,'l'],[2.45,'m'],[3,'n'],[3.6,'n2'],[4.8,'o']]){await h.wait(s=>HLW.w>=s,60,s);await h.shot(n)}
 {const V=[];for(let i=0;i<60;i++){const q=await h.ev(()=>{const k=dlg?VC.key:0,f=dlg?document.getElementById('dlgT').textContent:'';return[!!dlg,k,dlg&&dlgTxt,cutscene]});if(q[0]&&q[2]&&!V.some(v=>v[1]===q[2])){V.push([q[1]?'said':'silent',q[2]]);await h.sleep(500);if(/crown/.test(q[2]))await h.shot('q')}if(!q[0]&&V.length>3)break;await h.p.keyboard.press('Enter');await h.sleep(200)}h.log('lines',JSON.stringify(V))}await h.sleep(900);await h.shot('p');h.log('after',await h.ev(()=>JSON.stringify([cur.id,flags.tut,cutscene,HLW.on,P.x,P.y,P.lift,decorAudit().unruled,decorAudit().violations.length,B3.miss?[...B3.miss]:0])));
},Object.assign({max:+process.env.MAX||110000},ph?{ctx:{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}}:{}));
