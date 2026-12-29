// fight simulator: the real rules, no pictures. Who wins, and what it costs him.
//   node tools/fight_sim.js [jobs 0123] [policies auto,back,smart] [runs] [encounter letters]
// auto  - only the plain attack: walk to the nearest foe and keep hitting it
// back  - the plain attack, but he steps off red tiles
// mix   - an ordinary careful player: off red tiles, abilities when ready, never the same plain attack once it is read
// smart - tries every action once and takes the one that leaves the board best (one action deep, so a thoughtful person does better)
// needs: python3 -m http.server 8771 in the game folder
const{chromium}=require('playwright');const JOBS=(process.argv[2]||'0123').split('').map(Number),PO=(process.argv[3]||'auto,mix,smart').split(','),N=+(process.argv[4]||12),ENC=process.argv[5]||'ABCDEFG';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:640,height:400}});if(process.env.TRACE)p.on('console',m=>m.text().startsWith('t ')&&console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));setTimeout(()=>{console.log('STOP');process.exit(1)},170000);
await p.goto('http://localhost:8771/'+(process.env.PAGE||'index.html'));await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title');
if(process.env.KN)await p.evaluate(k=>Object.assign(WITN,JSON.parse(k)),process.env.KN);if(process.env.JS)await p.evaluate(process.env.JS);
for(const j of JOBS){const out=await p.evaluate(([j,PO,N,ENC,TR])=>{
  muted=true;hideTitle();selH=j;startChapter('Sim');for(let i=0;i<12&&dlg;i++)closeDlg();cutscene=null;CSC.fight=null;CSC.live=null;flags.tut=7;flags.tut_done=1;flags.tut_battle=1;flags.simrun=1;if(typeof tutDress==='function')tutDress();
  loadMap(genHole(HOLES.cellar,2),'start');for(let i=0;i<12&&dlg;i++)closeDlg();cutscene=null;fadeT=0;
  // the room: 13 by 9, two pillars and a crate-sized stump to shove things into
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const inn=x>=4&&x<=16&&y>=4&&y<=12;map[y][x]=inn&&!((x===8||x===12)&&y===8)?0:1;ter[y][x]=0;fireG[y][x]=smoke[y][x]=thorn[y][x]=0}
  mons=[];items=[];props.length=0;fprops.length=0;npcs.length=0;exits.length=0;traps=[];
  const E={A:['Rats',1,1,['rat','rat','rat','rat']],B:['Grove',2,1,['slime','spore','bat']],C:['Wolves',3,1,['wolf','wolf','wolf']],D:['Bandits',4,1,['bandit','bandit','slinger']],E:['Bones',5,2,['skel','archer','bandit']],F:['Ogre',6,2,['brute','bandit','slinger']],G:['Knights',8,3,['knight','knight','imp']],H:['Snag',4,1,['snag','bandit']],I:['RatKing',4,1,['ratking','rat','rat']],J:['Verek',6,2,['baron']],K:['Prior',8,3,['bprior','wolf']],L:['Monks',8,3,['stmonk','stmonk']]};
  const base=JSON.stringify(P);
  const save=()=>JSON.stringify({party,mons,items,ter,fireG,smoke,thorn,traps,turn,clock,nextTick,combat,inv,stats,flags,state});
  const load=u=>{const s=JSON.parse(u);({party,mons,items,ter,fireG,smoke,thorn,traps,turn,clock,nextTick,combat,inv,stats,flags,state}=s);setActor(party[0]);fxq=[];dying=[];arrows=[];lobs=[];bolts=[];perkQ=[];modal=false;targeting=null;dlg=null;lastAct=-1e9;fov()};
  const foes=()=>mons.filter(m=>!m.dead&&!m.ally&&!m.obj);
  const red=(x,y)=>foes().some(m=>m.tele&&!(m.stun>0)&&teleReach(m).some(t=>t[0]===x&&t[1]===y));
  const val=()=>{if(!P||P.hp<=0||P.down||state==='dead')return-900+P.hp;let v=P.hp*1.6;const F=foes();let near=99;for(const m of F){v-=(m.hp+5)*(.6+m.atk/8);if(m.stun>0||m.frozen>0)v+=m.atk*.9;if(m.open>0)v+=m.atk*.8;if(m.tele)v+=m.atk*.5;if(m.root>0||m.slow>0)v+=m.atk*.3;near=Math.min(near,manh(m.x,m.y,P.x,P.y));if(m.tele&&!(m.stun>0)&&teleReach(m).some(t=>t[0]===P.x&&t[1]===P.y))v-=m.atk*2.6}
    if(F.length)v-=(wpnRanged(P)?Math.abs(near-3)*.4:near*1.1);for(const a of P.abs)v-=a.cd*.35;return v};
  const step=(t)=>{const d=bfs(t.x,t.y,false);let best=null,bd=1e9;for(const[dx,dy]of D4){const x=P.x+dx,y=P.y+dy;if(solid(x,y)||entAt(x,y))continue;const v=d[y]&&d[y][x];if(v!==undefined&&v<bd){bd=v;best=[dx,dy]}}lastAct=-1e9;if(best&&act(...best))return;lastAct=-1e9;act(0,0)};
  const auto=()=>{const F=foes().sort((a,b)=>manh(a.x,a.y,P.x,P.y)-manh(b.x,b.y,P.x,P.y)||a.hp-b.hp);const t=F[0];if(!t){act(0,0);return}if(wpnRanged(P)){const c=F.filter(wpnCan)[0];if(c&&wpnShoot(c))return;step(t);return}
    if(manh(t.x,t.y,P.x,P.y)===1){act(t.x-P.x,t.y-P.y);return}step(t)};
  const back=()=>{if(red(P.x,P.y)){for(const[dx,dy]of D4){const x=P.x+dx,y=P.y+dy;if(!solid(x,y)&&!entAt(x,y)&&!red(x,y)&&!hazard(x,y)){act(dx,dy);return}}}auto()};
  const free=(x,y)=>!solid(x,y)&&!entAt(x,y)&&!red(x,y)&&!hazard(x,y);
  const side=t=>{const O=D4.map(([dx,dy])=>[dx,dy,P.x+dx,P.y+dy]).filter(o=>free(o[2],o[3]));if(!O.length)return false;const c=o=>foes().filter(m=>cheb(m.x,m.y,o[2],o[3])<=1).length*2+(wpnRanged(P)?-Math.min(4,manh(o[2],o[3],t.x,t.y)):manh(o[2],o[3],t.x,t.y));O.sort((a,b)=>c(a)-c(b));lastAct=-1e9;return act(O[0][0],O[0][1])!==false};
  const mix=()=>{const F=foes().sort((a,b)=>manh(a.x,a.y,P.x,P.y)-manh(b.x,b.y,P.x,P.y)||a.hp-b.hp),t=F[0];if(!t){act(0,0);return}
    if(red(P.x,P.y)&&side(t))return;
    if(manh(t.x,t.y,P.x,P.y)<=3)for(let i=0;i<P.abs.length;i++){if(P.abs[i].cd>0)continue;const ab=slotAb(i);if(!ab||['smoke','swap','vault'].includes(P.abs[i].id))continue;const t0=turn,c0=P.abs[i].cd,n0=P.nt;if(ab.tgt==='self'){if(F.filter(m=>cheb(m.x,m.y,P.x,P.y)<=1).length<1)continue;castSlot(i,P.x,P.y)}
        else{const V=abValid(ab);let v=null;if(ab.tgt==='dir')v=V.find(v=>ab.area.call(ab,v[0],v[1],abDir(v[0],v[1])).some(a=>foe(a[0],a[1])));else v=V.find(v=>v[0]===t.x&&v[1]===t.y);if(!v)continue;useSlot(i);if(targeting){targeting.cx=v[0];targeting.cy=v[1];confirmTarget()}targeting=null}
        if(P.abs[i].cd>0||P.nt!==n0||turn!==t0)return}
    if(wpnRanged(P)){const c=F.filter(m=>wpnCan(m)&&!witRead(m))[0];if(c&&wpnShoot(c))return;if(F.some(wpnCan)&&side(t))return;step(t);return}
    const adj=F.filter(m=>manh(m.x,m.y,P.x,P.y)===1).sort((a,b)=>witRead(a)-witRead(b)||(witOff(b)-witOff(a))||a.hp-b.hp)[0];
    if(adj&&!witRead(adj)){act(adj.x-P.x,adj.y-P.y);return}if(adj&&side(adj))return;step(t)};
  const cands=()=>{const o=[[0,'w']];for(const[dx,dy]of D4){const x=P.x+dx,y=P.y+dy,m=monAt(x,y);if(m&&!m.ally||!solid(x,y)&&!entAt(x,y))o.push([1,dx,dy])}if(wpnRanged(P))for(const m of foes())if(wpnCan(m)&&manh(m.x,m.y,P.x,P.y)>1)o.push([2,m.x,m.y]);
    for(let i=0;i<P.abs.length;i++){if(P.abs[i].cd>0)continue;const ab=slotAb(i);if(!ab)continue;if(ab.tgt==='self'){o.push([3,i]);continue}const V=abValid(ab);if(ab.tgt==='dir'){for(const v of V)o.push([4,i,v[0],v[1]]);continue}
      let W=V;if(ab.need!=='foe')W=V.filter(v=>foes().some(m=>cheb(m.x,m.y,v[0],v[1])<=1)||cheb(v[0],v[1],P.x,P.y)<=1&&rnd()<.3).slice(0,14);for(const v of W)o.push([4,i,v[0],v[1]])}return o};
  const doit=c=>{lastAct=-1e9;if(c[0]===0)return act(0,0);if(c[0]===1)return act(c[1],c[2]);if(c[0]===2){const m=monAt(c[1],c[2]);return m&&wpnShoot(m)}if(c[0]===3){castSlot(c[1],P.x,P.y);return}
    useSlot(c[1]);if(targeting){targeting.cx=c[2];targeting.cy=c[3];confirmTarget()}targeting=null};
  const smart=()=>{const s=save();let best=null,bv=-1e9;for(const c of cands()){let v=0;const n=1;for(let k=0;k<n;k++){try{doit(c)}catch(e){}v+=val();if(turn===JSON.parse('0')+turn0)v-=50;load(s)}if(v>bv){bv=v;best=c}}doit(best)};
  let turn0=0;const res={};
  for(const l of ENC){const[nm,lv,fl,ks]=E[l];for(const po of PO){const r={win:0,lost:0,acts:0,steal:0,stall:0};
    for(let n=0;n<N;n++){floor=fl;party=[JSON.parse(base)];const h=party[0];setActor(h);const ids=['sharp','tough','plate','sharp','tough','keen','sharp'];withP(h,()=>{for(let i=1;i<lv;i++){P.lv++;P.max+=3;if(P.lv%2===0)P.atk++;const pk=PERKS.find(q=>q.id===ids[(i-1)%7]);pk.f()}});h.hp=h.max;h.x=h.rx=6;h.y=h.ry=8;h.xp=0;h.next=1e9;for(const a of h.abs)a.cd=0;h.chain=null;
      for(let y=4;y<=12;y++)for(let x=4;x<=16;x++)ter[y][x]=fireG[y][x]=smoke[y][x]=thorn[y][x]=0;traps=[];items=[];mons=[];combat=false;state='play';clock=60000;nextTick=60100;turn=0;h.nt=clock;let k=0;for(const kd of ks){const m=spawn(kd,12+(k%2)*2,6+k*(k>2?1:2)-(k>2?2:0));m.awake=true;m.nt=clock+20+rr(0,60);k++}combat=true;fov();
      const st0=stats.steals||0;let g=0;for(;g<160&&foes().length&&P.hp>0&&state==='play';g++){turn0=turn;lastAct=-1e9;modal=false;perkQ=[];fxq=[];dlg=null;if(TR)console.log(['t',g,'hp',P.hp,'at',P.x,P.y,red(P.x,P.y)?'RED':'','cd',P.abs.map(a=>a.cd|0).join('/'),foes().map(m=>m.k+m.hp+'@'+m.x+','+m.y+(m.tele?'!'+m.tele.k:'')+(m.open?'o'+m.open:'')+(m.stun?'s':'')).join(' ')].join(' '));(po==='auto'?auto:po==='back'?back:po==='mix'?mix:smart)()}
      if(P.hp>0&&!foes().length)r.win++;else if(g>=160)r.stall++;r.lost+=1-Math.max(0,P.hp)/P.max;r.acts+=g;r.steal+=(stats.steals||0)-st0}
    res[nm+' L'+lv+'|'+po]=[Math.round(100*r.win/N),Math.round(100*r.lost/N),(r.acts/N).toFixed(1),(r.steal/N).toFixed(1),r.stall].join(' ')}}
  return res},[j,PO,N,ENC,!!process.env.TRACE]).catch(e=>({err:e.message}));
  console.log(['Warrior','Archer','Thief','Mage'][j],'   (wins % / health lost % / actions / stolen turns / stalls)');const T={};for(const k in out){const[a,q]=k.split('|');(T[a]=T[a]||{})[q]=out[k]}for(const a in T)console.log('  '+a.padEnd(12),typeof T[a]==='string'?T[a]:PO.map(q=>q+': '+(T[a][q]||'').padEnd(18)).join(' '));if(out.err)console.log(out.err.slice(0,600))}
await b.close();process.exit(0)})();
