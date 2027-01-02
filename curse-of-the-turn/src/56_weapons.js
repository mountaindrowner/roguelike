// ================= weapons set the basic attack (SYSTEMS.md section 5) =================
// Walking into a foe, tapping a foe, or pressing F is the basic attack, and the weapon in hand decides what it is:
//  sword  - adjacent, as always
//  daggers- adjacent, the attack costs 30% less time, and they stab (pierce: iron shells can't turn them)
//  bow    - an arrow at a foe up to 6 tiles away in sight, 85%; 60% at point blank (+2 from Steady Aim when the Archer stood still)
//  staff  - an amber bolt at a foe up to 4 tiles away in sight
// It goes by the weapon, not the job, so a companion handed a bow shoots too.
const WPN={sword:{rng:1,time:1,tag:'slash'},dagger:{rng:1,time:.7,tag:'pierce'},
 bow:{rng:6,time:1,mult:.85,near:.6,tag:'pierce',col:'#e8d8b0',sfx:'shoot',verb:'Shoot',ic:'🏹'},
 staff:{rng:4,time:1,mult:.9,near:.9,tag:'arcane',col:'#ffb84a',sfx:'zap',verb:'Bolt',ic:'🔮',bolt:1}};
const wpnOf=h=>{const id=h&&h.gear&&h.gear.weapon,k=id&&GEAR[id]&&GEAR[id].kind;return WPN[k]?k:h&&h.cid&&(h.hid==='gnome'||h.hid==='tiefling')&&BTL.on&&btNew()?'staff':'sword'};/* those two cast, with nothing in their hands */
const wpnRanged=h=>h&&!(h.bear>0)&&WPN[wpnOf(h)].rng>1;
const wpnTime=h=>WPN[wpnOf(h)].time;
let wpnLast=null;
// can P hit this foe with the basic attack from where he stands?
function wpnCan(m){if(!m||m.dead||m.ally||!vis[m.y][m.x])return false;const d=cheb(m.x,m.y,P.x,P.y);if(d<=1)return true;
  return wpnRanged(P)&&d<=WPN[wpnOf(P)].rng&&los(P.x,P.y,m.x,m.y)}
// loose the shot: the attack clip turns toward the target, the arrow leaves at the bow's release
function wpnFire(m){const k=wpnOf(P),W=WPN[k],dx=m.x-P.x,dy=m.y-P.y,near=cheb(m.x,m.y,P.x,P.y)<=1,h=P;wpnLast=m;
  const ax=Math.abs(dx)>=Math.abs(dy);swing(P,dx,dy,0,3);if(near){P.lx=ax?Math.sign(dx)*.2:0;P.ly=ax?0:Math.sign(dy)*.2}
  const add=k==='bow'&&H.id==='ranger'&&P.still?2:0,mult=near?W.near:W.mult;
  later(.16,()=>{(SFX[W.sfx]||SFX.shoot)();const a={x1:wx(h),y1:wy(h)-6,x2:wx(m),y2:wy(m)-4,t:0};if(W.bolt){a.c=W.col;bolts.push(a)}else{a.col=W.col;arrows.push(a)}});
  strike(m,mult,W.tag,{add,delay:.26});
  if(P.double&&chance(P.double))later(.3,()=>{if(m.dead)return;ftext(wx(P),wy(P)-24,'TWIN!','#ffd23a',.8);arrows.push({x1:wx(h),y1:wy(h)-6,x2:wx(m),y2:wy(m)-4,t:0,col:W.col});withP(h,()=>strike(m,mult,W.tag,{delay:.1}))})}
// the basic attack at a chosen foe, as a turn
function wpnShoot(m){if(CSC.fight)return cartTurn('shot');if(!canAct()||!wpnCan(m))return false;const now=performance.now();if(now-lastAct<70)return false;lastAct=now;audio();
  travel=null;hideInfo();snap();wpnFire(m);P.still=1;spend(P.atkc*wpnTime(P)*(P.rage>0?.6:1));return true}
// F, or the bar button: the last foe shot if it is still in reach, else the nearest
function wpnAuto(){if(!canAct())return;if(CSC.fight){cartTurn('shot');return}if(!wpnRanged(P)){say('Walk into a foe to attack it.');return}
  const c=mons.filter(wpnCan).filter(m=>!m.obj||m.k==='barrel').sort((a,b)=>cheb(a.x,a.y,P.x,P.y)-cheb(b.x,b.y,P.x,P.y));
  const m=c.includes(wpnLast)?wpnLast:c.find(m=>!m.obj)||c[0];if(!m){say('No foe within '+WPN[wpnOf(P)].rng+' tiles in sight.');SFX.bump&&SFX.bump();return}wpnShoot(m)}
const wpnInfoK=k=>k==='bow'?'Basic attack: an arrow, up to 6 tiles (85%, 60% point blank)':k==='staff'?'Basic attack: a bolt, up to 4 tiles':k==='dagger'?'Basic attack: quick stabs, pierce (30% less time)':'Basic attack: a sword blow, next to you';
const wpnInfo=h=>wpnInfoK(wpnOf(h));
