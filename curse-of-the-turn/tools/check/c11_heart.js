// node c11_heart.js talk|play|mash|hide [job]: the talk and the first exchange; the first fight, played, mashed, or only ever sheltered
const H=require('./H.js'),{B,kit}=require('./c11_lib.js');const[,,w,job]=process.argv;
const F="flags.bw=1;flags.bwEat=1;flags.drake='off';flags.hook=1;qs.ember=6;qs.crown=6;flags.lookdown=1;flags.lip=1;flags.fork=1;flags.hf=1;flags.bathPress='press';";
H.run('c11h_'+w+(job||''),async h=>{const K=kit(h);await h.start(B+F+(w==='talk'?'':'flags.hftalk=1;')+(job?`setJob&&setJob('${job}');`:''),'heartfall','start');
 if(w==='talk'){await h.wait(()=>cutscene==='c6',60);await h.sleep(1500);await h.shot('00');await h.wait(()=>dlg,80);await K.play(()=>HRT.on,'t',900,12);await h.sleep(1600);await h.shot('zz');h.log(await K.S());return}
 await h.wait(()=>dlg,60);for(let i=0;i<20&&!(await h.ev(()=>HRT.on));i++){await h.ev(()=>{if(dlg){finishType();const b=document.querySelector('#dlgO .dopt');b?b.click():$('dlg').click()}});await h.sleep(250)}
 h.log('boss',await h.ev(()=>JSON.stringify([hrtMon()&&hrtMon().hp,P.hp,P.atk,P.cls||P.job])));let turns=0,seen={};
 for(;turns<150;turns++){const r=await h.ev(w=>{if(!HRT.on||state!=='play')return null;if(dlg){finishType();const b=document.querySelector('#dlgO .dopt');b?b.click():$('dlg').click();return'wait'}if(cutscene||!canAct())return'wait';const m=hrtMon();if(!m)return'wait';if(HRT.ph===2)return null;
   const T0=m.tele?teleTiles(m):[],hot=(x,y)=>T0.some(q=>q[0]===x&&q[1]===y),key=[m.tele&&m.tele.k,m.tele&&m.tele.n,'st'+HRT.st,'win'+HRT.win,'pull'+HRT.pull,'rib'+HRT.rib,'d'+HRT.damp,'hp',m.hp,P.hp,'@',P.x,P.y].join(' ');
   const step=(goal)=>{const dm=bfs(goal[0],goal[1]);let b=null,v=1e9;for(const[a,c]of D4){const x=P.x+a,y=P.y+c;if(solid(x,y)||entAt(x,y))continue;const s=dm[y][x]+(m.tele&&m.tele.n<=1&&hot(x,y)?50:0);if(s<v){v=s;b=[a,c]}}return b||[0,0]},go=q=>act(q[0],q[1]);
   const safe=()=>{let b=null,v=1e9;const dm=bfs(P.x,P.y);for(let y=13;y<=20;y++)for(let x=9;x<=31;x++)if(hrtIn(x,y)&&!solid(x,y)&&!hot(x,y)&&dm[y][x]<v){v=dm[y][x];b=[x,y]}return[b,v]};
   if(w==='mash'){if(P.y===13&&P.x>=17&&P.x<=23)act(0,-1);else go(step([20,13]));return key}
   if(w==='play'){if(P.hp<28&&inv.pot>0){act('q');return'POT '+key}if(HRT.win>0){if(P.y===13&&P.x>=17&&P.x<=23){doAct({t:'prop',o:HRT.p},0);return'HAUL '+key}go(step([clamp(P.x,17,23),13]));return key}
     const i=HRV.findIndex(v=>cheb(v[0],v[1],P.x,P.y)<=1);if(i>=0&&!HRT.damp[i]&&!HRT.spent[i]&&(!m.tele||m.tele.k!=='hfsweep'||m.tele.n>1)){doAct({t:'prop',o:HRT.lid[i]},0);return'LID '+key}
     if(hot(P.x,P.y)){const[s,d]=safe();if(m.tele.n<=1||d>=m.tele.n){go(s?step(s):[0,0]);return'RUN'+d+' '+key}}
     if(!m.tele||!hot(P.x,P.y)&&m.tele.n>1){const V=HRV.map((v,i)=>[i,manh(P.x,P.y,...v)]).filter(q=>!HRT.damp[q[0]]&&!HRT.spent[q[0]]).sort((a,b)=>a[1]-b[1])[0];if(V&&!HRT.damp.some(x=>x>0)&&V[1]>1){go(step([HRV[V[0]][0],HRV[V[0]][1]+1]));return key}}
     act(0,0);return key}
   if(hot(P.x,P.y)){const[s]=safe();go(s?step(s):[0,0]);return key}act(0,0);return key},w);
  if(r===null)break;if(r==='wait'){await h.sleep(110);turns--;if((seen.w=(seen.w||0)+1)>260)break;continue}if(process.env.ALL||/HAUL|LID|POT/.test(r))h.log(turns,r);const k=(/^(HAUL|LID)/.test(r)?r.split(' ')[0]:r.split(' ')[0]+(r.split(' ')[1]||''));if((seen[k]=(seen[k]||0)+1)<=1)await h.shot('f_'+k);await h.sleep(20)}
 h.log('END',turns,await K.S(),await h.ev(()=>[state,flags.cradle,P.hp].join()));if(await h.ev(()=>flags.cradle)){for(let i=0;i<90&&!(await h.ev(()=>HRT.on&&HRT.ph===2));i++){await h.ev(()=>{if(dlg){finishType();const b=document.querySelector('#dlgO .dopt');b?b.click():$('dlg').click()}});await h.sleep(250);if(i===4||i===30)await h.shot('cr'+i)}h.log('second',await h.ev(()=>[HRT.ph,flags.glass,hrtMon()&&hrtMon().hp].join()))}await h.sleep(900);await h.shot('zz')},{max:115000});
