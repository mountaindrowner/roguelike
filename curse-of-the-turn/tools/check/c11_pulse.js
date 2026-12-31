// node c11_pulse.js pins|chain|mash|end [job]: the second fight by one method or another; or just the ending
const H=require('./H.js'),{B,kit}=require('./c11_lib.js');const[,,w,job]=process.argv;
const F="flags.bw=1;flags.bwEat=1;flags.drake='off';flags.hook=1;qs.ember=6;qs.crown=6;flags.lookdown=1;flags.lip=1;flags.fork=1;flags.hf=1;flags.dupe=1;flags.bathPress='press';flags.hftalk=1;flags.cradle=1;flags.glass=1;";
const clk=()=>{if(dlg){finishType();const b=document.querySelector('#dlgO .dopt');b?b.click():$('dlg').click()}};
H.run('c11k_'+w+(job||''),async h=>{const K=kit(h);await h.start(B+F+(job?`setJob&&setJob('${job}');`:''),'heartfall','start');
 for(let i=0;i<90&&!(await h.ev(()=>HRT.on));i++){await h.ev(clk);await h.sleep(250);if(i===24||i===34)await h.shot('in'+i)}
 h.log('boss',await h.ev(()=>JSON.stringify([HRT.ph,hrtMon()&&hrtMon().hp,P.hp,P.atk,P.x,P.y])));if(w==='end')await h.ev(()=>{HRT.notch=7;hrtWork(0,1)});let turns=0,seen={};
 for(;turns<100;turns++){const r=await h.ev(w=>{if(state!=='play')return null;if(!HRT.on)return null;if(dlg){finishType();const b=document.querySelector('#dlgO .dopt');b?b.click():$('dlg').click();return'wait'}if(cutscene||!canAct())return'wait';const m=hrtMon();if(!m)return'wait';
   const T0=m.tele?teleTiles(m):[],hot=(x,y)=>T0.some(q=>q[0]===x&&q[1]===y),n=m.tele?m.tele.n:9,key=[m.tele&&m.tele.k,m.tele&&m.tele.w,n,'notch'+HRT.notch,'ps'+HRT.ps,'ch'+(HRT.ch||0),'gap'+HRT.gap,'hp',m.hp,P.hp,'@',P.x,P.y].join(' ');
   const dm0=bfs(P.x,P.y);const step=(goal,av)=>{const dm=bfs(goal[0],goal[1]);let b=[0,0],v=1e9;for(const[a,c]of D4){const x=P.x+a,y=P.y+c;if(solid(x,y)||entAt(x,y))continue;const s=dm[y][x]+(av&&hot(x,y)?50:0);if(s<v){v=s;b=[a,c]}}return b},go=q=>act(q[0],q[1]);
   if(w==='mash'){if(P.y===13&&P.x>=17&&P.x<=23)act(0,-1);else go(step([18,13]));return key}
   if(P.hp<28&&inv.pot>0){act('q');return'POT '+key}
   if(hot(P.x,P.y)||m.tele&&m.tele.k==='hfall'){let b=null,v=1e9;for(let y=12;y<=20;y++)for(let x=9;x<=31;x++)if((hrtIn(x,y))&&!solid(x,y)&&!hot(x,y)&&dm0[y][x]<v){v=dm0[y][x];b=[x,y]}if(v>=n-1||w==='chain'||m.tele.k==='hfall'){if(v===0){act(0,0);return'SHADE '+key}go(b?step(b):[0,0]);return'RUN'+v+' '+key}}
   const bad=i=>m.tele&&m.tele.k==='hfplate'&&m.tele.w===i;
   if(w==='chain'){if(cheb(P.x,P.y,...HRWN)<=1&&manh(P.x,P.y,...HRWN)>0){if(bad(3)){act(0,0);return'HOLD '+key}doAct({t:'prop',o:HRT.wn},0);return'WIND '+key}if(bad(3)){act(0,0);return'HOLD '+key}go(step([HRWN[0]-1,HRWN[1]]));return key}
   // pins and hinge, whichever is not marked
   const o=[0,1,2].filter(i=>!hrtDone(i)&&!bad(i)).map(i=>[i,i===0?[18,13]:i===1?[22,13]:[16,12]]).sort((a,b)=>dm0[a[1][1]][a[1][0]]-dm0[b[1][1]][b[1][0]])[0];if(!o){const j=[0,1,2].find(i=>!hrtDone(i));if(bad(j)&&n>1&&dm0[13][18]<n);act(0,0);return'HOLD '+key}
   const[i,g]=o;if(i===2&&P.y===12){doAct({t:'prop',o:HRT.hg},0);return'HINGE '+key}if(i<2&&P.y===13&&hrtAtF(i,P.x,P.y)){act(0,-1);return'PIN '+key}go(step(g,n<=1));return key},w);
  if(r===null)break;if(r==='wait'){await h.sleep(110);turns--;if((seen.w=(seen.w||0)+1)>260)break;continue}if(!/RUN|SHADE|HOLD/.test(r))h.log(turns,r);const k=r.split(' ')[0].replace(/\d/g,'')+(r.split(' ')[1]||'').replace(/\d/g,'');if((seen[k]=(seen[k]||0)+1)<=1)await h.shot('f_'+k);await h.sleep(20)}
 h.log('END',turns,await K.S(),await h.ev(()=>[state,P.hp,HRT.ph].join()));if(await h.ev(()=>state!=='play'))return;await h.sleep(1200);await h.shot('y0');for(let i=0;i<150&&!(await h.ev(()=>flags.c11end));i++){const t=await h.ev(()=>{const t=$('dlgT')&&dlg?$('dlgT').textContent:'';return t});if(t&&t!==seen.t){seen.t=t;await h.ev(()=>finishType&&finishType());await h.sleep(350);h.log('  ',await h.ev(()=>$('dlgT').textContent+' | '+[...document.querySelectorAll('#dlgO .dopt')].map(b=>b.textContent).join(' / ')));if(w!=='mash')await h.shot('z'+String(i).padStart(3,'0'))}await h.ev(clk);await h.sleep(200)}
 await h.sleep(2500);await h.shot('zz');h.log(await h.ev(()=>JSON.stringify([JX.zoom,JX.hold,HRT.zoom,C3.th,SC,camX,camY,cur.camBox,cutscene,window.__err&&window.__err.stack.slice(0,500)])));h.log(await K.S())},{max:118000});
