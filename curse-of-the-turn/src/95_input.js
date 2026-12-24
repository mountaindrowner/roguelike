// ================= input: keyboard, mouse and touch all drive the same turn =================
for(const k in AB)AB[k].id=k;
const KM={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],' ':[0,0],'.':[0,0],z:[0,0],q:['q',0]};
function toggleMute(){muted=!muted;$('mute').textContent='sound: '+(muted?'off':'on');if(typeof dockSync==='function')dockSync()}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();audio();if(state==='prologue'){ltKey(k,e);return}
  if(e.target&&e.target.tagName==='INPUT'){if(k==='enter'){newGame();e.preventDefault()}return}
  if($('create').classList.contains('on')){if(k==='escape'){$('backB').click();e.preventDefault();return}if(k==='arrowdown'||k==='s'||k==='arrowup'||k==='w'){selH=(selH+2)%STARTERS.length;SFX.tick();renderCreate();e.preventDefault()}if(k==='arrowright'||k==='d'){selH=(selH+1)%STARTERS.length;SFX.tick();renderCreate()}if(k==='arrowleft'||k==='a'){selH=(selH+STARTERS.length-1)%STARTERS.length;SFX.tick();renderCreate()}if(k==='enter'){newGame();e.preventDefault()}return}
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
  if(KM[k]){e.preventDefault();travel=null;if(pinned)hideInfo();act(...KM[k])}});
$('mute').onclick=e=>{e.stopPropagation();audio();toggleMute()};
const PADK={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0],z:[0,0],w:['q',0]};let padIv=null;
document.querySelectorAll('#pad button').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();if(dlg){if(!dlgDone)finishType();else if(dlg.opts&&dlg.opts.length===1)choose(0);return}if(b.dataset.k==='j'){openPanel('journal');return}const k=PADK[b.dataset.k];lastAct=0;travel=null;if(targeting&&b.dataset.k==='z'){confirmTarget();return}act(...k);clearInterval(padIv);if(b.dataset.k!=='w'&&!targeting)padIv=setInterval(()=>act(...k),190)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearInterval(padIv)))});
$('dlg').addEventListener('pointerdown',e=>{if(e.target.closest('.dopt'))return;e.stopPropagation();if(!dlg)return;if(!dlgDone)finishType();else if(dlg.opts&&dlg.opts.length===1)choose(0)});
// screen pixel -> world tile. Wall caps stand up, so a click on a cap belongs to the wall below it.
function screenTile(cx,cy){const[wxp,wyp]=C3.active?c3Inv(cx*dpr,cy*dpr):[(cx*dpr-offX)/SC,(cy*dpr-offY)/SC];let tx=Math.floor(wxp/TW),ty=Math.floor(wyp/TH);if(!(C3.active&&rmReady())&&ty+1<MH&&tx>=0&&tx<MW&&ty>=0&&map[ty+1][tx]===1&&wyp>(ty+1)*TH-WH)ty++;return[tx,ty,wxp,wyp]}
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
  if(e.pointerType==='mouse'&&!pinned&&!dlg&&!modal){const r=pickRef(e.clientX,e.clientY);if(r)showInfo(r,false,e.clientX,e.clientY);else hideInfo()}});
cv.addEventListener('pointerleave',()=>{hover=null;if(!pinned)hideInfo()});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(targeting)cancelTarget();else{hideInfo();travel=null}});
cv.addEventListener('pointerdown',e=>{downAt=[e.clientX,e.clientY,e.button]});
cv.addEventListener('pointerup',e=>{if(!downAt)return;const dx=e.clientX-downAt[0],dy=e.clientY-downAt[1],btn=downAt[2];downAt=null;audio();if(btn===2)return;
  if(dlg){if(!dlgDone)finishType();else if(dlg.opts&&dlg.opts.length===1)choose(0);return}
  if(state!=='play'||modal)return;
  if(Math.max(Math.abs(dx),Math.abs(dy))>=26&&e.pointerType!=='mouse'){lastAct=0;travel=null;if(targeting&&targeting.ab.tgt!=='dir'){moveCursor(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0,Math.abs(dx)>Math.abs(dy)?0:Math.sign(dy));return}Math.abs(dx)>Math.abs(dy)?act(Math.sign(dx),0):act(0,Math.sign(dy));return}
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
  if(ref&&(ref.t==='prop'||ref.t==='mon'||ref.t==='wisp'||ref.t==='npc'||ref.t==='tock'||ref.t==='hero'&&ref.h===P||ref.t==='bld'&&(ref.on||manh(tx,ty,P.x,P.y)>1)||(ref.t==='item'&&!vis[ref.it.y][ref.it.x])||ref.t==='ter'&&!(inb(tx,ty)&&!solid(tx,ty)))){
    if(ref.t==='hero'&&ref.h===P){hideInfo();showInfo(ref,true,e.clientX,e.clientY);return}
    if(pinned&&pinned.t===ref.t&&pinned.o===ref.o&&pinned.m===ref.m&&pinned.n===ref.n){hideInfo();return}showInfo(ref,true,e.clientX,e.clientY);return}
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
