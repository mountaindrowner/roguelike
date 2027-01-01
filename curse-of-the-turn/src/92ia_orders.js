// ================= the new battles: Wait, and the Turn-Stone =================
// WAIT gives his place in the line to somebody else. The next friend acts at once. Alone, it is the foe who is drawn in early; he answers straight after, and the answer lands harder.
// THE TURN-STONE takes back the last order he gave, and everything that came of it. It fills again when he sleeps.
// An order here is {t:(h,c)=>how long it takes, go:async(h,c)}. 92b hands over anything it does not know by name.
const BTORD={};
BTORD.wait={t:()=>0,async go(h){const S=BTL.st,q=alive().filter(x=>x!==h&&x.nt>clock).sort((a,b)=>a.nt-b.nt)[0],f=btFoes().sort((a,b)=>a.nt-b.nt)[0];SFX.tick();btLook('cmd',h);vfFx(.5,k=>vfHoop(...vfE(h),16,10+22*vfEo3(k),2.4*(1-k)+.3,VFC.cold,1-k));
 if(q){ftext(wx(h),wy(h)-36,'AFTER YOU','#bcd8ff',1,.9);q.nt=clock-.01;S.yield=clock+18;btFace12(1,'Waited',q)}else if(f){ftext(wx(h),wy(h)-36,'WAITS','#bcd8ff',1,.9);f.nt=Math.min(f.nt,clock);S.yield=clock+.5;h.bt.edge=1;btFace12(1,'Waited',h)}await btWait(.35)}};
{const f=calcDmg;calcDmg=function(m,b,tag){return f(m,BTL.st&&P.bt&&P.bt.edge?b*1.35:b,tag)}}
// ---------- the stone ----------
const BTSKEEP=['face','pips','calt','smoke','snare','turns','xp','breaks','rocks','smoker','trade','killed','dead','res','boss','pods','gate','spot','fled'],BTBAG=['pot','flask','thunder','blink','gold'];
const btDup=v=>v&&typeof v==='object'?Array.isArray(v)?v.slice():Object.assign({},v):v;
function btTake(){const S=BTL.st,E=new Map();for(const e of new Set([...party,...mons,...S.res,...S.killed])){const o=Object.assign({},e);for(const k of['bt','wind','next'])if(e[k])o[k]=Object.assign({},e[k]);if(e.bt&&e.bt.hist)o.bt.hist=e.bt.hist.slice();if(e.abs)o.abs=e.abs.map(a=>Object.assign({},a));E.set(e,o)}
 const s={};for(const k of BTSKEEP)s[k]=k==='pods'&&S.pods?S.pods.map(p=>Object.assign({},p)):btDup(S[k]);s.boss=S.boss;s.smoker=S.smoker;s.trade=null;return{E,s,mons:mons.slice(),items:items.slice(),traps:traps.slice(),smoke:smoke.map(r=>r.slice()),bag:BTBAG.map(k=>inv[k]),clock,bk:battleKills,act:P}}
function btUnwind(N,why){const S=BTL.st;if(!S||!N)return;inv.stones--;BTL.gen++;S.mv=[];S.press=null;S.cue=null;S.hour=null;S.who=null;S.phase='cue';state='play';combat=true;cutscene='bt';
 for(const[e,o]of N.E){for(const k in e)if(!(k in o))delete e[k];Object.assign(e,o);for(const k of['bt','wind','next'])if(o[k])e[k]=Object.assign({},o[k]);if(o.bt&&o.bt.hist)e.bt.hist=o.bt.hist.slice();if(o.abs)e.abs=o.abs.map(a=>Object.assign({},a));e.lift=0;e.tele=null}
 for(const k in N.s)S[k]=k==='pods'&&N.s.pods?N.s.pods.map(p=>Object.assign({},p)):btDup(N.s[k]);S.boss=N.s.boss;S.smoker=N.s.smoker;mons=N.mons.slice();items=N.items.slice();traps=N.traps.slice();smoke=N.smoke.map(r=>r.slice());BTBAG.forEach((k,i)=>inv[k]=N.bag[i]);clock=N.clock;nextTick=clock+100;battleKills=N.bk;dying=[];setActor(N.act);
 if(S.rocks!=null&&S.boss&&S.boss.k==='snag')btGrille();for(const p of S.pods||[])if(p.p)rwLook(p.p,p.on?p.t<=1?1:0:2);for(const e of party.concat(mons))if(e.bt){e.bt.x=e.bt.hx;e.bt.y=e.bt.hy;btTurn(e)}
 S.prev=S.now=null;SFX.undo();flash('#9fd0ff',.5);shake(5);vfDim&&vfDim(.15,.8);const[x,y]=vfT(15,15);for(let i=0;i<4;i++)vfFx(.8,k=>vfRing(x,y,.5,(230-i*30)*(1-vfEo3(k))+6,7*(1-k)+.5,[150,210,255],k),{delay:i*.05});btSay('TAKEN BACK','#9fd0ff',why||'The turn is yours again');hud();btLook('cmd',P);
 const go=()=>btLoop().catch(e=>{console.error(e);window.__err=e});later(.9,()=>{if(BTL.st===S)go()})}
// the last friend falls with the stone still full: it is asked once, before anything else is
{const f=gameOver;gameOver=function(){const S=BTL.st;if(!S||BTL.bot||!S.now||!(inv.stones>0))return f.apply(this,arguments);const N=S.now,no=()=>f.call(this);S.phase='ask';cutscene=null;state='play';document.body.classList.add('btask');
  ask('The Turn-Stone',inv.stones>1?'It is warm in your hand. It holds '+inv.stones+' turns.':'It is warm in your hand. It holds one turn.',[['Take it back',()=>{document.body.classList.remove('btask');cutscene='bt';later(.1,()=>btUnwind(N,'You were never hit'))}],['Let it go',()=>{document.body.classList.remove('btask');later(.2,no)}]])}}
{const st=document.createElement('style');st.textContent='body.btask #dlg{z-index:80!important;display:block}body.btask #btM,body.btask #btG{display:none}';document.head.appendChild(st)}
