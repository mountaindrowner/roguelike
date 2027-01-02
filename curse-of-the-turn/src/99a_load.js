// ================= nothing is shown until it is there, and it is looked at before the curtain goes up =================
// Going somewhere used to wait for the people only. The paints, the far view and the first picture of a place were made in front
// of the player, a slow line was given up on after eight seconds, and nobody looked whether it had all come out.
// Now every place passes the same gate, in this order: its people, its paints, the far view its fights will need, three whole
// pictures painted behind the card, and then a look: are they all in, is there ground, can the models be seen? What is missing
// is fetched or sent to the chip again. If it still will not come, he is asked. The card's clock fills as it goes, mark by mark.
const LDG={g:null,to:null,pre:0,up:0,ms:{},quiet:null,log:[],first:0};
const LDGNOTE='A slow line. Still coming.';
{const st=document.createElement('style');st.textContent='#pxw{z-index:60;gap:6px;background:radial-gradient(ellipse at 50% 46%,#1c1226 0,#0d0814 58%,#060409 100%);transition:opacity .18s}#pxw.on{pointer-events:auto}'+
 '#pxw::before{content:"";position:absolute;inset:14px;border:1px solid rgba(200,160,64,.5);outline:1px solid rgba(200,160,64,.18);outline-offset:-6px;pointer-events:none}'+
 '#pxw canvas{width:132px;height:132px;margin-bottom:12px}#pxw .t{text-align:center;padding:0 30px}#pxw .s{min-height:20px}#pxw .b{display:none;gap:10px;margin-top:12px}#pxw.ask .b{display:flex}#pxw .b button{margin:0;min-width:120px}';document.head.appendChild(st);
 const e=$('pxw'),b=document.createElement('div');b.className='b';b.innerHTML='<button class="btn" data-l="1">Try again</button><button class="btn alt" data-l="0">Go on</button>';e.appendChild(b);b.onclick=v=>{const q=v.target.dataset&&v.target.dataset.l;if(q==null||!LDG.ask)return;const f=LDG.ask;LDG.ask=null;e.classList.remove('ask');f(q==='1')}}
// how far along, 0 to 1: the twelve marks of the clock light up, and a thread of gold runs round the rim
function ldgDial(p){const c=$('pxwc');if(!c)return;const g=c.getContext('2d'),C=21.5,P=(x,y,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),1,1)};LDG.p=Math.max(LDG.p||0,p);p=LDG.p;
 for(let a=0;a<p*6.283;a+=.02){const x=Math.sin(a),y=-Math.cos(a);P(C+x*20.5,C+y*20.5,'#ffd877')}
 for(let i=0;i<12;i++)if((i||12)<=p*12+.01){const a=i/12*6.283,x=Math.sin(a),y=-Math.cos(a);for(const r of[14,15,16,17])P(C+x*r,C+y*r,r>15?'#fff2c8':'#ffd877')}}
function ldgCard(id,name,sub){const e=$('pxw');if(!LDG.up){LDG.up=performance.now();LDG.p=0;if(id)pxCard(e,id);else{e.querySelector('.t').textContent=name;e.querySelector('.s').textContent=sub||''}LDG.sub=e.querySelector('.s').textContent;e.classList.add('on');const b=$('big');if(b)b.style.visibility='hidden'}}
function ldgDown(){if(!LDG.up)return;LDG.up=0;const e=$('pxw');e.classList.remove('on','ask');const b=$('big');if(b)b.style.visibility=''}
function ldgAsk(fn){LDG.ask=fn;const e=$('pxw');e.querySelector('.s').textContent='Some of it did not arrive.';e.classList.add('ask')}
const ldgSub=s=>{const e=$('pxw').querySelector('.s');if(e.textContent!==s)e.textContent=s};

// ---------- what a place needs ----------
const ldgModels=()=>{const s=new Set();for(const b of[...bldgs,...props,...fprops])if(b.m3M&&b.m3M.mesh)s.add(b);return[...s]};
function ldgPaints(){const s=new Set();if(B3.ok)for(const b of ldgModels())for(const r of b.m3M.mesh.runs||[])if(B3.tex[r.t]&&!B3.tex[r.t].t)s.add(r.t);return[...s]}
function ldgFar(){try{if(!BTL.on||!btNew()||cur.indoor||cur.dark||!mons.some(btIsFoe))return null;const k=BGAT[BTA[btArenaFor(mons.filter(btIsFoe))].map];return k&&!BGC[k]?k:null}catch(e){return null}}
function ldgOpen(id){const need=[...new Set([...pxNeeds(id),...mons.map(pxMon),...pxCrew()])].filter(k=>PXD[k]),g=LDG.g={id,t:performance.now(),need,miss0:need.filter(k=>!PX[k]).length,paints:ldgPaints(),far:ldgFar(),n:0,tries:0,errs:GX.errs};g.np=g.paints.length;return g}

// ---------- the look ----------
const ldgVary=(d)=>{for(let i=4;i<d.length;i+=4)if(Math.abs(d[i]-d[0])+Math.abs(d[i+1]-d[1])+Math.abs(d[i+2]-d[2])>9)return true;return false};
function ldgPix(l,x,y,w,h,vary){// is there anything in this piece of a layer (vary: more than one flat colour)? null: cannot tell
 if(w<1||h<1)return null;if(GX.ok&&!GX.rest&&GX.L[l]){const gl=GX.gl,L=GX.L[l];if(x<0||y<0||x+w>L.w||y+h>L.h)return null;const d=new Uint8Array(w*h*4);gl.bindFramebuffer(gl.FRAMEBUFFER,L.fb);gl.readPixels(x,L.h-y-h,w,h,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.bindFramebuffer(gl.FRAMEBUFFER,null);GX.set=false;if(vary)return ldgVary(d);for(let i=3;i<d.length;i+=4)if(d[i]>20)return true;return false}
 const c=C3.cv&&C3.cv[l];if(!c||!RSC.sees)return null;const o=document.createElement('canvas');o.width=o.height=16;const g=o.getContext('2d');if(!g)return null;g.drawImage(c,x,y,w,h,0,0,16,16);const d=g.getImageData(0,0,16,16).data;if(vary)return ldgVary(d);for(let i=3;i<d.length;i+=4)if(d[i]>4)return true;return false}
function ldgLook(need){const bad=[];if(need&&need.some(k=>!PX[k]))bad.push('people');
 if(B3.lost||B3.gl&&B3.gl.isContextLost())bad.push('chip');
 else if(B3.ok&&C3.active){const L=ldgModels().filter(b=>b._r&&b._a&&!(b._one>1)&&!b.m3M.dyn).sort((a,b)=>b._a[2]*b._a[3]-a._a[2]*a._a[3]).slice(0,4),R=L.map(b=>ldgPix('B',...b._a.map(Math.round)));if(R.length&&R.filter(v=>v===false).length>R.length/2)bad.push('models')}
 if(C3.active&&P&&!cur.indoor&&!cur.dark){const R=[];for(const[dx,dy]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])if(inb(P.x+dx,P.y+dy))R.push(ldgPix('G',Math.round(TX(P.x+dx)-C3.bx)-4,Math.round(TY(P.y+dy)-C3.by)-4,8,8,1));const S=R.filter(v=>v!==null);if(S.length&&S.every(v=>v===false))bad.push('ground')}
 return bad}
// put right what the look found. Again and harder the second time
function ldgMend(bad,n){console.warn('not all there:',cur&&cur.id,bad.join());LDG.log.push([cur&&cur.id,bad.join(),n]);
 if(bad.includes('people'))for(const k of LDG.g?LDG.g.need:[])delete PXX[k];
 if(bad.includes('chip')){if(B3.lost)b3Revive();else b3Lost()}
 else if(bad.includes('models')){if(n>1)b3Lost();else{if(GX.gl)gxLend(null);for(const M of B3.mesh.values())b3Up(M);for(const k in B3.tex)B3.tex[k].t=null;B3.key=''}}
 if(bad.includes('ground')){C3.main=null;if(n>1&&GX.ok)gxOff('no ground')}}

// ---------- the gate: called every frame while the screen is black (90_render.js). True: stay black ----------
function ldgGate(){const g=LDG.g,now=performance.now();if(!g)return false;const w=now-g.t;if(LDG.ask)return true;
 const miss=g.need.filter(k=>!PX[k]),live=miss.filter(k=>PXP[k]);
 const part=(g.miss0?.6*(1-miss.length/g.miss0):.6)+(g.np?.2*(1-g.paints.length/g.np):.2)+.05*(g.far?0:1)+.15*Math.min(1,g.n/3);
 if(w>300)ldgCard(g.id);if(LDG.up){pxDial(w/1000);ldgDial(part);if(w>7000&&miss.length)ldgSub(LDGNOTE);else if(LDG.sub!=null)ldgSub(LDG.sub)}
 if(miss.length&&!g.gave){const ask=miss.filter(k=>!PXP[k]&&!(PXX[k]>now));if(ask.length)pxWant(ask);if((live.length||ask.length)&&w<30000)return true;
  if(!g.gave){ldgAsk(again=>{if(again){for(const k of miss){delete PXX[k];if(w>=30000)delete PXP[k]}g.t=performance.now()}else g.gave=1});return true}}
 if(g.paints.length){const t=performance.now();try{while(g.paints.length&&performance.now()-t<12)b3T(g.paints.pop());gxFree()}catch(e){g.paints=[]}return true}
 if(g.far){const k=g.far;g.far=null;try{BGC[k]=BGP[k].f()}catch(e){}return true}
 if(g.n++<3)return true;
 const bad=ldgLook(g.gave?null:g.need);if(bad.length&&g.tries<2){ldgMend(bad,++g.tries);g.n=0;g.paints=ldgPaints();return true}
 if(bad.length&&!g.said){g.said=1;ldgCard(g.id);ldgAsk(again=>{if(again){g.tries=0;g.said=0;g.n=0}});return true}
 if(LDG.up&&now-LDG.up<650){ldgDial(1);return true}
 LDG.ms[g.id]=Math.round(w);LDG.last={id:g.id,ms:Math.round(w),bad,tries:g.tries};LDG.g=null;PXH=null;ldgDown();return false}
pxHold=function(){if(LDG.g)return ldgGate();
 // a big place takes a moment to build, and nothing moves on the screen while it does: the card goes up first
 if(fadeFn&&LDG.to){const m=MAPS[LDG.to];if(m&&m.rows&&!(LDG.ms[LDG.to]<350)&&(m.rows.length*m.rows[0].length>700||[...pxNeeds(LDG.to)].some(k=>PXD[k]&&!PX[k]))){if(!LDG.up){ldgCard(LDG.to);LDG.pre=performance.now()}pxDial((performance.now()-LDG.pre)/1000);if(performance.now()-LDG.pre<220)return true}LDG.to=null}
 return false};
{const f=goMap;goMap=function(id){if(fadeT<=0)LDG.to=id;return f.apply(this,arguments)}}
{const f=loadMap;loadMap=function(id){const was=fadeA,t=LDG.up?performance.now():0,r=f.apply(this,arguments);LDG.to=null;LDG.quiet=null;LDG.g=null;if(state==='title'||!cur)return r;
  const g=ldgOpen(cur.id);if(g.miss0||was>.5||LDG.first||LDG.up){LDG.first=0;fadeA=1;fadeT=1;return r}
  // nothing to wait for, and the picture is up (a fight, a cut in a scene): no black, but it is looked at all the same
  LDG.g=null;PXH=null;try{for(const k of g.paints)b3T(k);gxFree()}catch(e){}LDG.quiet={id:cur.id,n:0,tries:0};return r}}
C6.fr.push(()=>{const q=LDG.quiet;if(!q)return;if(!cur||cur.id!==q.id||fadeT>0){LDG.quiet=null;return}if(++q.n<6)return;const bad=ldgLook(null);if(bad.length&&q.tries<2){ldgMend(bad,++q.tries);q.n=0;return}LDG.last={id:q.id,bad,tries:q.tries,quiet:1};LDG.quiet=null});
// while it is black nothing goes on without him seeing it: scenes start when the curtain is up
{const f=update;update=function(dt){return f.call(this,LDG.g&&fadeA>=1?1e-4:dt)}}

// ---------- before the very first step: from the title into the game ----------
async function ldgFirst(ids,name,fn){if(LDG.busy)return;LDG.busy=1;ids=[...new Set(ids)].filter(k=>PXD[k]);const t0=performance.now();let done=false,rest=3;
 const other=[(document.fonts&&document.fonts.ready||Promise.resolve()),new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=LTF.src}),new Promise(r=>{const go=()=>{if(B3.ok!==null||performance.now()-t0>6000){if(B3.ok===null)b3Init();r()}else setTimeout(go,80)};if(B3.ok===null&&!B3.pre)b3Warm();go()})];
 for(const p of other)Promise.resolve(p).catch(()=>{}).then(()=>rest--);
 const tick=()=>{if(done)return;const w=performance.now()-t0,miss=ids.filter(k=>!PX[k]).length;if(w>200)ldgCard(null,name);if(LDG.up){pxDial(w/1000);ldgDial(.85*(ids.length?1-miss/ids.length:1)+.15*(1-rest/3));if(!LDG.ask)ldgSub(w>7000&&miss?LDGNOTE:'')}requestAnimationFrame(tick)};tick();
 for(;;){await Promise.race([pxWant(ids),pxWait(30000)]);while(rest&&performance.now()-t0<9000)await pxWait(40);if(ids.every(k=>PX[k]))break;if(!LDG.up)ldgCard(null,name);if(!await new Promise(ldgAsk))break;for(const k of ids)delete PXX[k]}
 if(LDG.up){ldgDial(1);await pxWait(Math.max(160,650-(performance.now()-LDG.up)))}
 done=true;LDG.busy=0;LDG.first=1;try{fn()}finally{if(!LDG.g)ldgDown()}}
{const f=newGame;newGame=function(){audio();const S=STARTERS[selH];return ldgFirst([...ltCast(S),JOB_LOOK[S],'fighter_rags',...pxNeeds('hollow')],'The Curse of the Turn',()=>f())}}
{const f=renderTitle;renderTitle=function(){const r=f.apply(this,arguments),b=$('contT');if(b)b.onclick=()=>{audio();let s=null;try{s=JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){}ldgFirst(s&&s.cur?[...pxNeeds(s.cur)]:[],s&&MAPS[s.cur]&&MAPS[s.cur].name||'',()=>loadGame())};return r}}
