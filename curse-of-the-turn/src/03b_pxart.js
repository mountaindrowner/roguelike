// ================= painted characters: PixelLab sprites, animated =================
// Every character is cut from its atlas into frames that share one canvas size per character, with the feet at
// the canvas's bottom-centre plus `fp` pixels of room below (for a lunging foot or a swung axe), so frames never
// jitter. Each has idle, walk and attack for the front (se) and back (ne) views, the game flipping them for left;
// a character with straight north and south (n, s) clips shows those after moving up or down, and one with side
// (e) clips shows those after moving left or right.
const PX={};
// which painted character plays each game sprite, monster kind and named person
const PX_MON={slinger:'slinger',snag:'snag',knight:'knight'};
const PX_NPC={pip:'dwarf',tin:'gnome',grub:'grub',nettle:'nettle',bramble:'bramble',fennel:'fennel',snout:'snout',pebble:'pebble',wick:'wick',dimble:'dimble',marigold:'marigold',dunnet:'dunnet',lark:'lark',quill:'quill',tess:'tess',thorne:'thorne',vale:'vale',sorrel:'sorrel'};
// ---------- only who is needed here ----------
// Each character is a picture of its own (px/<id>.png), fetched when a place needs it. Going somewhere asks for everyone who
// can turn up there and holds the black of the fade until they are in; once there, the files of the places next door are
// fetched ahead, but not opened. Those who belong neither here nor in the place before are let go.
// PXB: files fetched · PXP: loads under way · PXX: failed, and when to try again · PXR: the last two places
const PXB={},PXP={},PXX={};let PXR=[],PXH=null,pxLateT=0,pxAheadT=0;
const pxWait=ms=>new Promise(r=>setTimeout(r,ms));
function pxFile(id){return PXB[id]||(PXB[id]=fetch('px/'+id+'.png').then(r=>{if(!r.ok)throw r.status;return r.blob()}).catch(e=>{delete PXB[id];throw e}))}
async function pxLoadOne(id){for(let n=0;;n++){try{const u=URL.createObjectURL(await pxFile(id)),im=new Image();try{im.src=u;await im.decode()}finally{URL.revokeObjectURL(u)}pxBuild(id,PXD[id],im);pxLate();break}
  catch(e){if(n>=2){console.warn('px',id,e);PXX[id]=performance.now()+15000;break}await pxWait(300*(n+1))}}delete PXP[id]}
// ask for characters; the promise is kept when all are in (or given up on: then the old drawn sprites stand in)
function pxWant(ids){return Promise.all([...ids].filter(id=>PXD[id]&&!PX[id]&&!(PXX[id]>performance.now())).map(id=>PXP[id]||(PXP[id]=pxLoadOne(id))))}
// a character if it is in; if not, it is asked for and there is nothing yet
function pxGet(id){const C=PX[id];if(C)return C;if(PXD[id]&&!PXP[id]&&!(PXX[id]>performance.now()))pxWant([id]);return null}
// who some creatures call in or split into
const PX_BROOD={slime:['mslime'],baron:['bandit','slinger'],rotmother:['slime','spore'],ratpiper:['rat'],ratking:['rat','spitrat']};
// who leaps out of bushes, graves and chests anywhere
const PX_SURPRISE=['rat','bat','skel','imp','bandit','mimic'];
// the party: what they wear, what they wear with no armour, the bear, and the legend the hero wakes as
function pxCrew(){const s=new Set();if(typeof party==='undefined'||!party)return s;for(const h of party){if(!h)continue;const k=hdOf(h).spr;s.add(k);if(h.rags)s.add(k+'_rags');if(isMe(h)&&(h.rags||!h.gear||!h.gear.armor))s.add('fighter_rags');if(h.wake>=0&&T-h.wake<8)s.add(k+'_legend');if((h.abs||[]).some(a=>a.id==='bear'))s.add('bear')}return s}
function pxNeeds(id){const s=new Set(),def=MAPS[id];if(!def)return s;for(const n of NPCS)if(n.map===id&&PX_NPC[n.id]&&!(n.scene&&!cartOn()))s.add(PX_NPC[n.id]);
  const seenC=new Set(def.rows.join(''));for(const c of seenC){const g=def.legend&&def.legend[c]||GLYPH[c];if(g&&g.mon)for(const k of[g.mon,...(PX_BROOD[g.mon]||[])])s.add(pxMon({k}))}return s}
// called as a place is entered
function pxEnter(id){const need=pxNeeds(id);for(const m of mons)need.add(pxMon(m));for(const k of pxCrew())need.add(k);
  if(!PXR.length||PXR[PXR.length-1].id!==id){PXR.push({id,need});if(PXR.length>2)PXR.shift();GX.fresh=true;treeRest()}else PXR[PXR.length-1].need=need;
  for(const k in PX)if(!PXR.some(r=>r.need.has(k)))delete PX[k];
  const miss=[...need].filter(k=>PXD[k]&&!PX[k]&&!(PXX[k]>performance.now()));
  if(miss.length){const H=PXH={t:performance.now(),id};pxWant(miss).then(()=>{if(PXH===H)PXH=null});fadeA=1;fadeT=1}
  clearTimeout(pxAheadT);pxAheadT=setTimeout(()=>pxAhead(id),1500)}
// is the place still waiting for its people? Eight seconds at most, then it opens with the old drawn sprites
function pxHold(){const w=PXH?performance.now()-PXH.t:0;if(w>8000)PXH=null;const e=$('pxw'),on=!!PXH&&w>350;if(e){if(on&&!e.classList.contains('on'))pxCard(e,PXH.id);e.classList.toggle('on',on);const b=$('big');if(b)b.style.visibility=on?'hidden':'';if(on)pxDial(w/1000)}return!!PXH}
// the card shown while a place loads: its name, the day and hour, and a clock whose hand tries the next minute and falls back
function pxCard(e,id){const m=MAPS[id]||{};e.querySelector('.t').textContent=m.name||'';let s='';try{s='Day '+dayNum()+' \u00b7 '+hhmm()}catch(_){}e.querySelector('.s').textContent=s}
function pxDial(t){const c=$('pxwc');if(!c)return;const g=c.getContext('2d'),P=(x,y,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),1,1)},C=21.5;g.clearRect(0,0,44,44);
  for(let a=0;a<6.283;a+=.025){const x=Math.cos(a),y=Math.sin(a);P(C+x*20.5,C+y*20.5,'#3a2a1e');P(C+x*19.5,C+y*19.5,y<-.3?'#ffd877':'#b08a4c');P(C+x*18.5,C+y*18.5,'#6b5236')}
  for(let r=0;r<18;r+=.7)for(let a=0;a<6.283;a+=.04)P(C+Math.cos(a)*r,C+Math.sin(a)*r,'#1a1220');
  for(let i=0;i<12;i++){const a=i/12*6.283,x=Math.sin(a),y=-Math.cos(a);P(C+x*16,C+y*16,'#e8c47a');if(i%3===0)P(C+x*15,C+y*15,'#e8c47a')}
  let mn=0;try{mn=minuteOf()}catch(_){}const hand=(a,L,k)=>{for(let r=0;r<=L;r+=.5)P(C+Math.sin(a)*r,C-Math.cos(a)*r,k)};
  // the minute hand lifts toward the next mark, shivers, and drops back
  const u=t%1.6,lift=u<.25?u/.25:u<.5?1+Math.sin((u-.25)*50)*.12:u<.7?1-(u-.5)/.2:0;
  hand((mn%720)/720*6.283,9,'#b08a4c');hand(((mn%60)+lift*.9)/60*6.283,14,'#ffd877');P(C,C,'#fff2c8');P(C-1,C,'#e8c47a');P(C,C-1,'#e8c47a')}
// fetch the files of the places next door, one after another
async function pxAhead(id){const s=new Set();for(const e of exits)if(MAPS[e.to])for(const k of pxNeeds(e.to))s.add(k);for(const k of PX_SURPRISE)s.add(k);
  for(const k of s){if(!cur||cur.id!==id)return;if(PXD[k]&&!PX[k]&&!PXB[k])try{await pxFile(k)}catch(e){}}}
// someone came in after their face was already wanted on a panel: draw those again
function pxLate(){if(pxLateT)return;pxLateT=setTimeout(()=>{pxLateT=0;partySig='';abSig='';$('order').dataset.sig='';if(state==='play')hud();if(dlg&&dlgNode)dlgPort()},30)}
// a clip: every frame is cut from the picture the first time it is shown
function pxClip(L,cut){const A=new Array(L.length);L.forEach((r,i)=>Object.defineProperty(A,i,{configurable:true,enumerable:true,get(){const value=cut(r);Object.defineProperty(A,i,{value,writable:true,configurable:true,enumerable:true});return value}}));return A}
function pxBuild(id,D,im){let L=0,R=0,U=0,B=0;
  for(const k in D.fr)for(const[,,w,h,dx,dy]of D.fr[k]){L=Math.max(L,-dx);R=Math.max(R,dx+w);U=Math.max(U,-dy);B=Math.max(B,dy+h)}
  const half=Math.ceil(Math.max(L,R)),W=half*2,H=Math.ceil(U+B),fp=Math.ceil(B);
  const pc=document.createElement('canvas'),[px,py,pw,ph]=D.port;pc.width=pw;pc.height=ph;pc.getContext('2d').drawImage(im,px,py,pw,ph,0,0,pw,ph);
  const C={ok:1,W,H,fp,port:pc};
  const cut=([sx,sy,w,h,dx,dy])=>{const c=document.createElement('canvas');c.width=W;c.height=H;
    c.getContext('2d').drawImage(im,sx,sy,w,h,Math.round(half+dx),Math.round(U+dy),w,h);c.fp=H-Math.round(U);c.port=pc;c.px=id;return c};
  for(const k in D.fr){const[an,dir]=k.split('|');(C[an]=C[an]||{})[dir]=pxClip(D.fr[k],r=>{const c=cut(r);c.k=k;return c})}
  for(const an of['idle','walk'])if(!C[an])C[an]=C.rot;for(const an of['idle','walk','attack'])if(C[an]){const A=C[an];A.se=A.se||A.ne||A.s||A.n;A.ne=A.ne||A.se}
  C.waits=Object.keys(C).filter(k=>/^wait\d$/.test(k));for(const k of C.waits){if(!C[k].ne)C[k].ne=C[k].se;if(!C[k].se)C[k].se=C[k].ne}
  PX[id]=C;
  // the old tables now hand out the painted frames, so portraits, the party bar and the title gallery follow
  if(typeof HSPR!=='undefined'&&HSPR[id]){const f=C.idle.se[0];HSPR[id]=[f,f]}}
// ---------- which way everyone faces ----------
// Whatever moves, strikes, casts or talks says so here; the drawing only reads it. face: left (-1) or right (1).
// _ax: 'v' when it last turned up or down, 'h' when sideways. _fy: -1 shows its back (up), 1 its front.
function turnTo(e,dx,dy){if(!e||(!dx&&!dy))return;const f=e.face,a=e._ax,y=e._fy;if(dx)e.face=dx<0?-1:1;
  if(Math.abs(dy)>Math.abs(dx)){e._ax='v';e._fy=dy<0?-1:1}else{e._ax='h';e._fy=dy<0?-1:1}
  e._tt=T;if(e.face!==f||e._ax!==a||e._fy!==y)e._wa=null}
// a blow: turn, lean into it by `amt` of a tile, and play the attack clip so that it lands `lead` frames from now
function swing(e,dx,dy,amt,lead){turnTo(e,dx,dy);const l=Math.max(Math.abs(dx),Math.abs(dy))||1;e.lx=dx/l*(amt||0);e.ly=dy/l*(amt||0);e._atk=T;e._al=lead==null?2:lead}
// moved by something else (a shove, a hook, ice): it slides as it stands, it does not walk
const slid=e=>{e._sl=T};
// side and three-quarter views are drawn facing right and mirrored for left; the straight front and back never are
const flipOf=e=>(C3.a?trnFace(e).face:e.face)<0&&!e._ns;
// the frame of each attack clip on which the blow lands, read off the art by eye
const PX_HIT={fighter:{s:3,n:7,e:1,se:3,ne:5},hero_archer:{s:7,n:6,e:6,se:5,ne:5},hero_thief:{s:3,n:4,e:3,se:2,ne:4},hero_mage:{s:3,n:4,e:3,se:3,ne:6},
  rat:{se:7,ne:6},bat:{se:2,ne:1},slime:{se:6,ne:6},mslime:{se:6,ne:6},spore:{se:3,ne:3},skel:{se:7,ne:7},wolf:{se:4,ne:6},bandit:{se:4,ne:4},slinger:{se:6,ne:7},snag:{se:5,ne:7},knight:{se:7,ne:7},baron:{se:5,ne:7},
  rotmother:{se:5,ne:5},spitrat:{s:6,n:7,se:5,ne:5},spider:{s:7,n:7,se:7,ne:6},roach:{s:5,n:5,se:5,ne:5},ratpiper:{s:5,n:6,se:5,ne:5},ratking:{s:7,n:7,se:7,ne:7},imp:{se:5,ne:6},mimic:{se:1,ne:1},archer:{se:7,ne:7},bear:{se:7,ne:7},cartgirl:{se:4,e:4},brassfist:{se:4,e:4},linn:{se:7,ne:7},prior:{se:7,ne:7},stonemonk:{se:6,ne:6}};
// the frame an entity shows now: its attack, its walk while it moves, a fidget, or standing
function pxFrame(e,id){const C=pxGet(id);if(!C)return null;
  const dd=e._prx===undefined?0:Math.abs(e.rx-e._prx)+Math.abs(e.ry-e._pry);e._prx=e.rx;e._pry=e.ry;
  // more than most of a tile in one frame is a jump (a door, a blink), not a walk
  if(dd>.001&&dd<.9&&!(T-e._sl<.45)){e._wd=(e._wd||0)+dd;e._wt=T}
  // straight north or south (n, s) after up or down, the side view (e) after sideways, if it has those; else the diagonals (ne, se)
  const V=C3.a?trnFace(e):e,d=V._fy<0?'ne':'se',w=V._ax==='v'?(V._fy<0?'n':'s'):V._ax==='h'?'e':null;
  const show=(A,i,once)=>{const k=w&&A[w]?w:A[d]?d:'se',s=A[k];if(once&&i>=s.length)return null;e._ns=k==='n'||k==='s';return s[((i%s.length)+s.length)%s.length]};
  if(e.hold!=null&&C.attack){const A=C.attack,k=w&&A[w]?w:A[d]?d:'se';return show(A,Math.min(A[k].length-1,Math.max(0,Math.floor((T-e.hold)*13))))}// a clip played once and kept on its last frame
  if(e.clip&&C[e.clip])return show(C[e.clip],Math.floor(T*4));
  const since=t=>t==null||T<t?1e9:T-t;// a time still to come is left over from another sitting
  if(C.attack&&since(e._atk)<1){const A=C.attack,k=w&&A[w]?w:A[d]?d:'se',hit=(PX_HIT[id]||{})[k]||3;let i=Math.max(0,hit-(e._al==null?2:e._al))+Math.floor(since(e._atk)*16);
    if(i>hit)i=Math.max(hit,i-1);// the blow holds for one frame more
    const f=show(A,i,true);if(f)return f}
  if(since(e._wt)<.14)return show(C.walk,Math.floor((e._wd||0)*4));
  // standing about: after a few quiet seconds, now and then a fidget that starts and ends on the rest pose
  const W=C.waits,last=Math.max(e._wt||0,e._atk||0,e._tt||0);
  if(W&&W.length&&T>=last&&(!w||!C.idle[w]||C[W[0]][w])){if(e._wa&&e._wa.t0<last)e._wa=null;
    if(!e._wa&&T-last>(e._wn||(e._wn=3+Math.random()*3))&&T>(e._wq||0))e._wa={k:W[Math.floor(Math.random()*W.length)],t0:T};
    if(e._wa){const f=C[e._wa.k]&&show(C[e._wa.k],Math.floor((T-e._wa.t0)*8),true);if(f)return f;e._wa=null;e._wq=T+4+Math.random()*5;e._ip=T}}
  const n=(C.idle[w]||C.idle[d]||C.idle.se).length;return show(C.idle,Math.floor((T-(e._ip||0))*(n>4?7:3)+(e._ip?0:(e.ph||0)*3)))}
// the player's hero wears his main job's outfit, and the plain shirt he woke in when he has no armour on
const pxHero=h=>{if(h.cid==='girl')return pxGet('cartgirl')?'cartgirl':null;if(h.bear>0)return pxGet('bear')?'bear':null;if(typeof HD!=='function')return null;const s=hdOf(h).spr;
  if(isMe(h)&&(h.rags||!h.gear||!h.gear.armor)&&pxGet('fighter_rags'))return'fighter_rags';return h.rags&&pxGet(s+'_rags')?s+'_rags':s};
const pxMon=m=>PX_MON[m.k]||(typeof MD!=='undefined'&&MD[m.k]&&MD[m.k].spr)||m.k;
// the hero's job looks have no old drawn sprite: they borrow the Fighter's until their painted frames load
for(const k of['hero_archer','hero_thief','hero_mage'])if(typeof HSPR!=='undefined'&&!HSPR[k]&&HSPR.fighter)HSPR[k]=HSPR.fighter.slice();
// the opening and the choice of path show the hero's four looks
pxWant(['fighter','hero_archer','hero_thief','hero_mage']);
