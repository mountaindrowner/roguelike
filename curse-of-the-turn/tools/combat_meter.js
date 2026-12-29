// POL=mash: only the plain attack, no potions. POL=care: also off red tiles and never into a foe that has read him.
// combat meter: the balance bot with a recorder on it. OUT=file.json SECS=75 node tools/combat_meter.js <job 0-3> 0 full 1. See COMBAT_RESEARCH.md
const {chromium}=require('playwright');const [J,KITE,MODE,RUNS]=[+process.argv[2],+process.argv[3],process.argv[4],+process.argv[5]];
(async()=>{const b=await chromium.launch();const out=[];
for(let run=1;run<=RUNS;run++){const p=await b.newPage({viewport:{width:1100,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8771/'+(process.env.PAGE||'index.html'));await p.waitForTimeout(1500);
await p.evaluate(j=>{muted=true;hideTitle();selH=j;startChapter('Bot')},J);await p.waitForTimeout(5000);
await p.evaluate(([kite,mode,POL])=>{for(let i=0;i<12&&dlg;i++){finishType();choose(0)}cutscene=null;loadMap('millhouse','start');for(let i=0;i<12&&dlg;i++){finishType();choose(0)}
  tutDress();flags.tut=6;if(mode==='full')flags.wind_cellar={runs:1,clears:1,hist:[]};
  window.BOT={done:false};const R={job:myJob(P),wpn:wpnOf(P),hp0:P.max,lost:0,min:P.hp,dealt:0,shots:0,bumps:0,abils:0,kites:0,steps:0,pots:0,floors:[],t0:performance.now()};BOT.R=R;
  const os=strike;window.strike=function(m,...a){const h0=m.hp;const r=os.call(this,m,...a);if(!m.ally)R.dealt+=Math.max(0,h0-Math.max(0,m.hp));return r};
  
  const Q=BOT.Q={act:[],fights:[],cd:[0,0],combo:0};let cur0=null;const fresh=()=>({d:0,hit:new Set(),k:0,ko:0,push:0,slam:0,ff:0});let A=fresh();
  const oh=hurtMon;window.hurtMon=function(m,d,c,dl,o){const mine=!(o&&o.src==='mon');if(!m.ally&&!m.obj&&mine){A.d+=Math.min(d,Math.max(0,m.hp));A.hit.add(m)}return oh.apply(this,arguments)};
  const ok=killMon;window.killMon=function(m,dl,o){if(!m.ally&&!m.obj)A.k++;return ok.apply(this,arguments)};
  const op=push;window.push=function(e,dx,dy,n,b){const s0=stats.slams;if(e&&!e.hero)A.push++;const r=op.apply(this,arguments);if(stats.slams>s0)A.slam++;return r};
  const osp=spend;window.spend=function(cost){const inF=combat||cur0;if(combat){if(!cur0)cur0={t:0,k0:stats.kills,hp:P.hp,n:mons.filter(m=>m.awake&&!m.obj&&!m.ally&&!m.dead).length};cur0.t++;const near=mons.filter(m=>m.awake&&!m.obj&&!m.ally&&!m.dead).length;
     Q.act.push([A.hit.size,A.k,Math.round(A.d),A.push,A.slam,cost,P.abs.filter(a=>a.cd<=0).length,near]);}
    A=fresh();const r=osp.apply(this,arguments);if(cur0&&!combat){cur0.k=stats.kills-cur0.k0;Q.fights.push(cur0);cur0=null}A=fresh();return r};
windExit=()=>{};const of=windFall;windFall=function(){R.end='fell on floor '+WND.fl;return of.apply(this,arguments)};
  let last=P.hp,lastFl=0;windStart(WINDINGS.cellar,{x:12,y:4});
  const foesL=()=>mons.filter(m=>!m.dead&&!m.ally&&!m.obj);
  const step=(tx,ty)=>{const d=bfs(tx,ty,false);let best=null,bd=d[P.y][P.x];for(const[dx,dy]of D4){const v=d[P.y+dy]&&d[P.y+dy][P.x+dx];if(v!==undefined&&v<bd&&!monAt(P.x+dx,P.y+dy)){bd=v;best=[dx,dy]}}if(best){act(...best);return true}return false};
  BOT.iv=setInterval(()=>{try{R.steps++;if(R.steps>9000&&!R.stall){R.stall='step cap fl'+(WND&&WND.fl);R.end='stall';clearInterval(BOT.iv);BOT.done=true;return}const TR=(R.tr=R.tr||[]);const tr=x=>{TR.push(x);if(TR.length>40)TR.shift()};
   if(!WND){clearInterval(BOT.iv);R.end=R.end||'out';R.lv=P.lv;R.secs=Math.round((performance.now()-R.t0)/1000);BOT.done=true;return}
   if(WND.fl!==lastFl){lastFl=WND.fl;R.floors.push(WND.fl+':'+P.hp+'/'+P.max)}
   if(P.hp<last)R.lost+=last-P.hp;last=P.hp;R.min=Math.min(R.min,P.hp);R.boons=WND.boons.length;R.wl=WND.wl;
   if(modal&&typeof choices!=='undefined'&&choices&&choices.length){pickPerk(0);return}
   if(dlg){finishType();choose(0);return}
   if(WND.cleared&&!foesL().length&&!perkQ.length&&!modal){R.end='clear';windEnd('clear');return}
   if(!canAct())return;{const k=P.x+','+P.y+','+WND.fl;if(k===R.lp)R.same=(R.same||0)+1;else{R.lp=k;R.same=0}if(R.same>250&&!R.stall){const t=foesL().sort((a,c)=>manh(a.x,a.y,P.x,P.y)-manh(c.x,c.y,P.x,P.y))[0];R.stall=(t?t.k+' at '+t.x+','+t.y+' d'+manh(t.x,t.y,P.x,P.y)+' vis'+vis[t.y][t.x]+' tile'+map[t.y][t.x]:'none')+' me '+P.x+','+P.y+' fl'+WND.fl+' lay'+WND.layout+' combat'+combat;clearInterval(BOT.iv);R.end='stall';BOT.done=true;return}}
   if(POL!=='mash'&&combat&&P.hp<P.max*.35&&inv.pot>0){const p0=inv.pot;tr('POT');act('q',0);if(inv.pot<p0)R.pots++;return;act('q',0);return}
   const all=mons.filter(m=>!m.dead&&!m.ally&&(m.k!=='nest'||combat)),foes=all.filter(m=>!m.obj);
   if(combat){
    // abilities when ready and a foe is in sight
    const red=(x,y)=>foes.some(m=>m.tele&&!(m.stun>0)&&teleReach(m).some(t=>t[0]===x&&t[1]===y)),side=()=>{const O=D4.map(([dx,dy])=>[dx,dy,P.x+dx,P.y+dy]).filter(o=>!solid(o[2],o[3])&&!entAt(o[2],o[3])&&!itemAt(o[2],o[3])&&!hazard(o[2],o[3])&&!red(o[2],o[3])),n=o=>foes.filter(m=>cheb(m.x,m.y,o[2],o[3])<=1).length;O.sort((a,b)=>n(a)-n(b));if(!O.length)return false;act(O[0][0],O[0][1]);return true};
    if(POL==='care'&&red(P.x,P.y)&&side())return;
    if(POL!=='mash'&&foes.some(m=>vis[m.y][m.x]))for(let i=0;i<P.abs.length;i++){const a=P.abs[i];if(a.cd>0||locked(i))continue;const ab=slotAb(i);if(!ab||['vault','swap'].includes(a.id)||ab.tgt==='self'&&/heal|mend|potion/i.test(ab.n)&&P.hp>P.max*.6)continue;
      useSlot(i);if(targeting&&targeting.ab.tgt==='tile'){const nf=foes.filter(m=>vis[m.y][m.x]).sort((a,c)=>cheb(a.x,a.y,P.x,P.y)-cheb(c.x,c.y,P.x,P.y))[0];const want=[[nf&&nf.x,nf&&nf.y],[P.x,P.y]].find(([x,y])=>targeting.set.has(x+','+y))||(nf&&targeting.valid.slice().sort((a,c)=>cheb(a[0],a[1],nf.x,nf.y)-cheb(c[0],c[1],nf.x,nf.y))[0]);if(want){targeting.cx=want[0];targeting.cy=want[1]}}if(targeting)confirmTarget();if(targeting)cancelTarget();if(a.cd>0){R.abils++;tr('AB'+ab.n+' hp'+P.hp);return}}
    const ranged=wpnRanged(P),adj=all.filter(m=>cheb(m.x,m.y,P.x,P.y)<=1);
    if(ranged&&kite&&adj.some(m=>!m.obj)){ // step to a free tile next to no foe
      let best=null,bs=-1;for(const[dx,dy]of D4){const x=P.x+dx,y=P.y+dy;if(solid(x,y)||monAt(x,y)||itemAt(x,y)||hazard(x,y))continue;const near=foes.filter(m=>cheb(m.x,m.y,x,y)<=1).length;if(near)continue;const s=Math.min(...foes.map(m=>cheb(m.x,m.y,x,y)));if(s>bs){bs=s;best=[dx,dy]}}
      if(best){R.kites++;tr('K hp'+P.hp);act(...best);return}}
    const nests=all.filter(m=>m.k==='nest'&&m.brood!==0);
    if(POL==='care'&&!nests.length){const T=ranged?all.filter(wpnCan):all.filter(m=>manh(m.x,m.y,P.x,P.y)===1);if(T.length&&T.every(m=>witRead(m))&&side())return}
    if(ranged){const c=all.filter(wpnCan).sort((a,c)=>(c.k==='nest')-(a.k==='nest')||cheb(a.x,a.y,P.x,P.y)-cheb(c.x,c.y,P.x,P.y));if(POL==='care')c.sort((a,b)=>witRead(a)-witRead(b));if(c.length){if(wpnShoot(c[0])){R.shots++;tr('S'+c[0].k+' d'+cheb(c[0].x,c[0].y,P.x,P.y)+' hp'+P.hp);return}else tr('Sfail')}}
    const ad=adj.filter(m=>POL!=='care'||manh(m.x,m.y,P.x,P.y)===1).sort((a,c)=>(POL==='care'?witRead(a)-witRead(c):0)||(c.k==='nest')-(a.k==='nest')||a.hp-c.hp);if(ad.length){R.bumps++;tr('B'+ad[0].k+' hp'+P.hp);act(ad[0].x-P.x,ad[0].y-P.y);return}
    const pool=nests.length?nests:foes.length?foes:all;const dm=bfs(P.x,P.y,false),pd=m=>{let b=1e9;for(const[dx,dy]of D4){const r=dm[m.y+dy];const v=r&&r[m.x+dx];if(v!==undefined&&v<b)b=v}return b};
    const vp=pool.filter(m=>vis[m.y][m.x]),pp=(vp.length?vp:pool).slice().sort((a,c)=>pd(a)-pd(c));const t=pp[0];
    tr('M foes'+foes.length+' adj'+adj.length+' vis'+foes.filter(m=>vis[m.y][m.x]).length+' hp'+P.hp);if(t&&step(t.x,t.y))return;if(t){R.stuck=(R.stuck||0)+1;if(R.stuck%200===1)R.stuckOn=t.k+' at '+t.x+','+t.y+' me '+P.x+','+P.y+' tile '+map[t.y][t.x]+' ter '+ter[t.y][t.x]+' fl'+WND.fl+' lay'+WND.layout+' aw'+t.awake;}const n2=foes.sort((a,c)=>manh(a.x,a.y,P.x,P.y)-manh(c.x,c.y,P.x,P.y))[0];if(n2&&step(n2.x,n2.y))return;act(0,0);return}
   let t=foes.sort((a,c)=>manh(a.x,a.y,P.x,P.y)-manh(c.x,c.y,P.x,P.y))[0];if(!t)t=items.find(i=>i.k==='hole');if(!t){act(0,0);return}
   if(manh(t.x,t.y,P.x,P.y)===1){act(t.x-P.x,t.y-P.y);return}if(!step(t.x,t.y))act(0,0)}catch(e){BOT.err=String(e).slice(0,200)}},+(new URLSearchParams(location.search).get('ms')||40))},[KITE,MODE,process.env.POL||'']);
for(let t=0;t<+(process.env.SECS||70);t++){await p.waitForTimeout(1000);if(await p.evaluate(()=>BOT.done))break}
const r=await p.evaluate(()=>({job:BOT.R.job,reads:stats.reads|0,steals:stats.steals|0,floors:BOT.R.floors,lost:BOT.R.lost,pots:BOT.R.pots,lv:P&&P.lv,end:BOT.R.end||('fl'+(WND&&WND.fl)),err:BOT.err,Q:BOT.Q}));r.errs=errs.slice(0,2);out.push(r);await p.close()}
require('fs').writeFileSync(process.env.OUT,JSON.stringify(out));for(const r of out)console.log([r.job,process.env.POL||'full',r.end,'floors',r.floors.join(' '),'lost',r.lost,'pots',r.pots,'reads',r.reads,'steals',r.steals,r.err||'',r.errs].join(' '));await b.close()})();