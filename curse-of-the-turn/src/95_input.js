// ================= input: keyboard, mouse and touch all drive the same turn =================
for(const k in AB)AB[k].id=k;
const KM={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],' ':[0,0],'.':[0,0],z:[0,0],q:['q',0]};
function toggleMute(){muted=!muted;$('mute').textContent='sound: '+(muted?'off':'on');if(typeof dockSync==='function')dockSync()}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();audio();if(state==='prologue'){ltKey(k,e);return}
  if(e.target&&e.target.tagName==='INPUT'){if(k==='enter'){pthGo();e.preventDefault()}else if(k==='escape')e.target.blur();return}
  if($('create').classList.contains('on')){pthKey(k,e);return}
  if(state==='title'){if(!$('create').classList.contains('on')){introKey(k,e);return}if(k==='enter'){if(localStorage.getItem(SAVE_KEY))loadGame();else showCreate();e.preventDefault()}return}
  const nUp=k==='arrowup'||k==='w',nDn=k==='arrowdown'||k==='s',nLf=k==='arrowleft'||k==='a',nRt=k==='arrowright'||k==='d',nGo=k==='enter'||k===' ';
  if($('end').classList.contains('on')){if(nUp||nLf)navMove(-1);else if(nDn||nRt)navMove(1);else if(nGo)navPick();e.preventDefault();return}
  if(dlg){e.preventDefault();if(dlgDone&&(nUp||nDn)){navMove(nUp?-1:1);return}if(k===' '||k==='enter'){if(!dlgDone)finishType();else if(dlg.opts&&dlg.opts.length===1)choose(0);else if(performance.now()-NAV.t>250)navPick()}else if(/^[1-9]$/.test(k))choose(+k-1);else if(k==='escape'&&dlgDone&&(!dlg.opts||dlg.opts.length===1))choose(0);return}
  if($('perks').classList.contains('on')){if(k&&'1234'.includes(k))pickPerk(+k-1);else if(nLf||nUp)navMove(-1);else if(nRt||nDn)navMove(1);else if(nGo&&performance.now()-NAV.t>250)navPick();e.preventDefault();return}
  if(panelTab){if(panelTab==='menu'&&(nUp||nDn)){navMove(nUp?-1:1);e.preventDefault();return}if(panelTab==='menu'&&(nLf||nRt)&&navSlide(nRt?1:-1)){e.preventDefault();return}
    if(panelTab==='menu'&&nGo){navPick();e.preventDefault();return}
    if(nLf||nRt||k==='q'||k==='e'||k==='tab'){panelStep(nRt||k==='e'||(k==='tab'&&!e.shiftKey)?1:-1);e.preventDefault();return}
    if(nUp||nDn){const b=$('pbox').querySelector('.pbody');if(b)b.scrollBy(0,nUp?-60:60);e.preventDefault();return}
    if(k==='escape'||(k==='j'&&panelTab==='journal')||(k==='i'&&panelTab==='party')||(k==='m'&&panelTab==='map')||(k==='k'&&panelTab==='jobs'))closePanel();else if(k==='k'){panelTab='jobs';drawPanel()}else if(k==='j'){panelTab='journal';drawPanel()}else if(k==='i'){panelTab='party';drawPanel()}else if(k==='m'){panelTab='map';drawPanel()}e.preventDefault();return}
  if(state!=='play'||modal)return;
  if(k==='escape'){if(targeting)cancelTarget();else if(pinned||travel){hideInfo();travel=null}else openPanel('menu');return}
  if(k==='j'){openPanel('journal');return}if(k==='i'){openPanel('party');return}if(k==='m'){openPanel('map');return}if(k==='k'){openPanel('jobs');return}
  if(k==='tab'){e.preventDefault();if(targeting){const f=targeting.valid.filter(v=>foe(v[0],v[1]));if(f.length){const i=(f.findIndex(v=>v[0]===targeting.cx&&v[1]===targeting.cy)+1)%f.length;targeting.cx=f[i][0];targeting.cy=f[i][1];SFX.tick()}return}
    if(!combat&&canAct()&&alive().length>1){const a=alive();const nx=a[1];party=[nx,...party.filter(h=>h!==nx)];setActor(nx);SFX.sel();log(nx.name+' leads the way.','#9cf');partySig='';hud()}return}
  if(targeting&&(k==='enter'||k===' ')){e.preventDefault();confirmTarget();return}
  if(k==='1'||k==='2'||k==='3'){e.preventDefault();useSlot(+k-1);return}
  if(k==='4'||k==='5'||k==='6'){const s=['flask','blink','thunder'][+k-4];if(inv[s]>0)useSlot('c:'+s);else say('You have no '+STRAT[s].n+'.');return}
  if(k==='u'){undo();return}
  if(k==='f'){e.preventDefault();wpnAuto();return}
  if(KM[k]){e.preventDefault();if(e.repeat&&btRoam())return;travel=null;if(pinned)hideInfo();act(...trnDir(...KM[k]))}});
$('mute').onclick=e=>{e.stopPropagation();audio();toggleMute()};
const PADK={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0],z:[0,0],w:['q',0]};let padIv=null;
document.querySelectorAll('#pad button').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();if(dlg){if(!dlgDone)finishType();else if(dlg.opts&&dlg.opts.length===1)choose(0);return}if(b.dataset.k==='j'){openPanel('journal');return}const k=PADK[b.dataset.k];lastAct=0;travel=null;if(targeting&&b.dataset.k==='z'){confirmTarget();return}act(...trnDir(...k));clearInterval(padIv);if(b.dataset.k!=='w'&&!targeting)padIv=setInterval(()=>act(...k),190)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearInterval(padIv)))});
$('dlg').addEventListener('pointerdown',e=>{if(e.target.closest('.dopt'))return;e.stopPropagation();if(!dlg)return;if(!dlgDone)finishType();else if(dlg.opts&&dlg.opts.length===1)choose(0)});
// screen pixel -> world tile. Wall caps stand up, so a click on a cap belongs to the wall below it.
function screenTile(cx,cy){if(C3.active&&cur.rise){const q=riseTile(cx*dpr,cy*dpr);if(q)return q}const[wxp,wyp]=C3.active?c3Inv(cx*dpr,cy*dpr):[(cx*dpr-offX)/SC,(cy*dpr-offY)/SC];let tx=Math.floor(wxp/TW),ty=Math.floor(wyp/TH);if(!(C3.active&&rmReady())&&!(C3.active&&C3.a)&&ty+1<MH&&tx>=0&&tx<MW&&ty>=0&&map[ty+1][tx]===1&&wyp>(ty+1)*TH-WH)ty++;return[tx,ty,wxp,wyp]}
// a hit box: in the 3D view boxes are kept in screen pixels, since each thing has its own scale
function hitIn(h,wxp,wyp,mx,my){return h.sx!=null&&C3.active?mx>=h.sx&&mx<=h.sx+h.sw&&my>=h.sy&&my<=h.sy+h.sh:wxp>=h.x&&wxp<=h.x+h.w&&wyp>=h.y&&wyp<=h.y+h.h}
function pickRef(cx,cy){const[tx,ty,wxp,wyp]=screenTile(cx,cy),mx=cx*dpr,my=cy*dpr;
  for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(hitIn(h,wxp,wyp,mx,my)&&h.ref.t==='wisp')return h.ref}
  if(!inb(tx,ty))return null;
  const m=monAt(tx,ty);if(m&&vis[ty][tx])return{t:'mon',m};const hh=heroAt(tx,ty);if(hh)return{t:'hero',h:hh};const n=npcAt(tx,ty);if(n)return{t:'npc',n};
  // topmost first; a building counts where its walls or roof really are, and its door is a thing of its own
  for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(!hitIn(h,wxp,wyp,mx,my))continue;const b=h.ref.t==='bld'&&h.ref.b;
    if(b){if(b.m3M){if(b3DoorHit(b,wxp,wyp,mx,my))return{t:'bld',b,on:1,door:1};if(C3.active&&b3Over(b,mx,my))return{t:'bld',b,on:1}}continue}
    if(h.ref.t!=='prop'||FL[h.ref.o.kind])return h.ref}
  return thingAt(tx,ty)}
function catchWisp(w){const tx=Math.floor(w.x/TW),ty=Math.floor((w.y+6)/TH);if(cheb(tx,ty,P.x,P.y)>2){log('Too far. Wait for it to drift within 2 tiles.','#ffd080');SFX.deny();return}
  wisps=wisps.filter(q=>q!==w);gainMat('wisp',1,w.x,w.y);burst(w.x,w.y,'#fff8c0',24,80,-30);ring(w.x,w.y,'#fff8c0',20);SFX.perk(1);if(!flags.tut_wisp){flags.tut_wisp=1;tockSay('Got one! Poor thing. It\'s fine, Tinwhistle will let it go after. Probably.')}}
let downAt=null;
cv.addEventListener('pointermove',e=>{if(!map||state!=='play')return;const[tx,ty]=screenTile(e.clientX,e.clientY);hover=[tx,ty];
  if(targeting){const t=targeting;if(t.ab.tgt==='dir'){if(tx!==P.x||ty!==P.y){t.cx=tx;t.cy=ty}}else if(t.set.has(tx+','+ty)){t.cx=tx;t.cy=ty}return}
  if(e.pointerType==='mouse'&&!dlg&&!modal){const r=pickRef(e.clientX,e.clientY);cv.style.cursor=tapDoes(r)?'pointer':'';
    // in the old step-by-step fights what a foe is about to do is still told by pointing at it
    if(!pinned){if(r&&r.t==='mon'&&combat&&!btNew())showInfo(r,false,e.clientX,e.clientY);else hideInfo()}}});
// ---------- a tap does something; looking is a held finger, or the right button ----------
// A tap on a thing that can be used walks him to it. A tap on anything else is only a place to walk. Nothing opens by itself.
const tapUse=o=>{const f=o&&FL[o.kind];return!!f&&!o.used&&!o.freed&&(f.acts||[]).some(a=>!a.h||a.h.includes(H.id))};
const tapDoes=r=>!!r&&(r.t==='npc'||r.t==='mon'&&!r.m.ally||r.t==='prop'&&tapUse(r.o)||r.t==='item'||!!r.door||r.t==='wisp'&&!!flags.jar);
let lookT=0,lookAt=null;
function lookNow(x,y){if(state!=='play'||dlg||modal||targeting)return false;const r=pickRef(x,y);if(!r||r.t==='hero'&&r.h===P||r.t==='ter'&&/grass|path|dirt|sand|floor/.test(r.k))return false;travel=null;hideInfo();showInfo(r,true,x,y);return true}
cv.addEventListener('pointerdown',e=>{clearTimeout(lookT);if(e.pointerType==='mouse')return;const x=e.clientX,y=e.clientY;lookAt=[x,y];lookT=setTimeout(()=>{lookAt=null;if(downAt&&lookNow(x,y)){downAt=null;navigator.vibrate&&navigator.vibrate(12)}},430)});
addEventListener('pointermove',e=>{if(lookAt&&Math.hypot(e.clientX-lookAt[0],e.clientY-lookAt[1])>12){clearTimeout(lookT);lookAt=null}});
for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{clearTimeout(lookT);lookAt=null},true);
cv.addEventListener('pointerleave',()=>{hover=null;if(!pinned)hideInfo()});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(targeting)cancelTarget();else if(e.pointerType!=='touch'&&!lookNow(e.clientX,e.clientY)){hideInfo();travel=null}});
cv.addEventListener('pointerdown',e=>{downAt=[e.clientX,e.clientY,e.button]});
cv.addEventListener('pointerup',e=>{if(!downAt)return;const dx=e.clientX-downAt[0],dy=e.clientY-downAt[1],btn=downAt[2];downAt=null;audio();if(btn===2)return;
  if(dlg){if(!dlgDone)finishType();else if(dlg.opts&&dlg.opts.length===1)choose(0);return}
  if(state!=='play'||modal)return;
  if(Math.max(Math.abs(dx),Math.abs(dy))>=26&&e.pointerType!=='mouse'){lastAct=0;travel=null;if(targeting&&targeting.ab.tgt!=='dir'){moveCursor(...trnDir(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0,Math.abs(dx)>Math.abs(dy)?0:Math.sign(dy)));return}act(...(Math.abs(dx)>Math.abs(dy)?trnDir(Math.sign(dx),0):trnDir(0,Math.sign(dy))));return}
  const[tx,ty]=screenTile(e.clientX,e.clientY);
  if(targeting){const t=targeting;if(t.ab.tgt==='dir'){if(tx===P.x&&ty===P.y)return;t.cx=tx;t.cy=ty;confirmTarget();return}
    if(t.set.has(tx+','+ty)){if(e.pointerType!=='mouse'&&(t.cx!==tx||t.cy!==ty)){t.cx=tx;t.cy=ty;SFX.tick();return}t.cx=tx;t.cy=ty;confirmTarget()}else cancelTarget();return}
  const ref=pickRef(e.clientX,e.clientY);
  if(ref&&ref.t==='wisp'&&flags.jar){catchWisp(ref.w);return}
  if(ref&&ref.t==='mon'&&!ref.m.ally&&manh(ref.m.x,ref.m.y,P.x,P.y)===1){hideInfo();lastAct=0;act(ref.m.x-P.x,ref.m.y-P.y);return}
  // a bow or a staff: tapping a foe in reach is the attack
  if(ref&&ref.t==='mon'&&!ref.m.ally&&wpnRanged(P)&&wpnCan(ref.m)&&canAct()){lastAct=0;wpnShoot(ref.m);return}
  if(ref&&ref.t==='npc'&&cheb(ref.n.x,ref.n.y,P.x,P.y)<=1&&manh(ref.n.x,ref.n.y,P.x,P.y)<=2){hideInfo();if(canAct())talkTo(ref.n);return}
  if(ref&&ref.t==='hero'&&ref.h!==P&&ref.h.down&&manh(ref.h.x,ref.h.y,P.x,P.y)===1){lastAct=0;act(ref.h.x-P.x,ref.h.y-P.y);return}
  if(ref&&ref.door){hideInfo();const b=ref.b;if(P.x===b.x&&P.y===b.y+1){lastAct=0;act(0,-1);return}startTravel(b.x,b.y+1,null);travel.door=b;tStep=0;return}
  if(pinned){hideInfo();return}
  if(ref&&ref.t==='bld'&&ref.b.door&&(ref.on||solid(tx,ty))){const b=ref.b;if(P.x===b.x&&P.y===b.y+1)return;startTravel(b.x,b.y+1,null);tStep=0;return}
  if(ref&&ref.t==='hero'&&ref.h===P){travel=null;return}
  if(ref&&ref.t==='npc'){const n=ref.n,c=D4.map(([a,b])=>[n.x+a,n.y+b]).filter(([a,b])=>inb(a,b)&&!solid(a,b)&&!entAt(a,b));if(c.length){c.sort((a,b)=>manh(a[0],a[1],P.x,P.y)-manh(b[0],b[1],P.x,P.y));startTravel(c[0][0],c[0][1],null,n);tStep=0}return}
  if(ref&&ref.t==='mon'&&!ref.m.ally){if(btRoam()&&btIsFoe(ref.m))btHunt(ref.m);else if(!btNew())showInfo(ref,true,e.clientX,e.clientY);return}
  if(ref&&ref.t==='prop'&&tapUse(ref.o)){if(cheb(P.x,P.y,ref.o.tx,ref.o.ty)<=1){turnTo(P,ref.o.tx-P.x,ref.o.ty-P.y);showInfo(ref,true,e.clientX,e.clientY)}else goNear(ref.o);return}
  hideInfo();if(!inb(tx,ty)||!seen[ty][tx])return;
  const door=doorAt(tx,ty);if(door&&manh(tx,ty,P.x,P.y)===1){lastAct=0;act(tx-P.x,ty-P.y);return}
  if(door){startTravel(tx,ty+1,null);return}
  if(solid(tx,ty))return;
  if(manh(tx,ty,P.x,P.y)===1){lastAct=0;act(tx-P.x,ty-P.y);return}
  if(tx===P.x&&ty===P.y)return;startTravel(tx,ty,null);tStep=0});
addEventListener('pointerdown',e=>{if(pinned&&!$('info').contains(e.target)&&e.target!==cv)hideInfo()});
// boot
// one frame is let through first, so the loading line is on screen while the title is carved
requestAnimationFrame(()=>setTimeout(()=>{toTitle();music();requestAnimationFrame(t=>{loop(t);const b=$('bootMsg');if(b)b.remove()})},0));
window.__game={get state(){return state},get cur(){return cur},get P(){return P},get party(){return party},get inv(){return inv},get flags(){return flags},get qs(){return qs},get mons(){return mons},get npcs(){return npcs},get dlg(){return dlg},get clock(){return clock},get combat(){return combat},
  act,newGame,loadMap,goMap,choose,talkTo,undo,useSlot,confirmTarget,joinParty,spend,openPanel,closePanel,finishType,questTick,set:(k,v)=>{flags[k]=v},give:(k,n)=>{inv.mat[k]=(inv.mat[k]||0)+n},tp:(x,y)=>{P.x=P.rx=x;P.y=P.ry=y;fov()}};
