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
function pxNeeds(id){const s=new Set(),def=MAPS[id];if(!def)return s;for(const n of NPCS)if(n.map===id&&PX_NPC[n.id])s.add(PX_NPC[n.id]);
  const seenC=new Set(def.rows.join(''));for(const c of seenC){const g=def.legend&&def.legend[c]||GLYPH[c];if(g&&g.mon)for(const k of[g.mon,...(PX_BROOD[g.mon]||[])])s.add(pxMon({k}))}return s}
// called as a place is entered
function pxEnter(id){const need=pxNeeds(id);for(const m of mons)need.add(pxMon(m));for(const k of pxCrew())need.add(k);
  if(!PXR.length||PXR[PXR.length-1].id!==id){PXR.push({id,need});if(PXR.length>2)PXR.shift();GX.fresh=true;treeRest()}else PXR[PXR.length-1].need=need;
  for(const k in PX)if(!PXR.some(r=>r.need.has(k)))delete PX[k];
  const miss=[...need].filter(k=>PXD[k]&&!PX[k]&&!(PXX[k]>performance.now()));
  if(miss.length){const H=PXH={t:performance.now()};pxWant(miss).then(()=>{if(PXH===H)PXH=null});fadeA=1;fadeT=1}
  clearTimeout(pxAheadT);pxAheadT=setTimeout(()=>pxAhead(id),1500)}
// is the place still waiting for its people? Eight seconds at most, then it opens with the old drawn sprites
function pxHold(){const w=PXH?performance.now()-PXH.t:0;if(w>8000)PXH=null;const e=$('pxw');if(e)e.classList.toggle('on',!!PXH&&w>600);return!!PXH}
// fetch the files of the places next door, one after another
async function pxAhead(id){const s=new Set();for(const e of exits)if(MAPS[e.to])for(const k of pxNeeds(e.to))s.add(k);for(const k of PX_SURPRISE)s.add(k);
  for(const k of s){if(!cur||cur.id!==id)return;if(PXD[k]&&!PX[k]&&!PXB[k])try{await pxFile(k)}catch(e){}}}
// someone came in after their face was already wanted on a panel: draw those again
function pxLate(){if(pxLateT)return;pxLateT=setTimeout(()=>{pxLateT=0;partySig='';abSig='';$('order').dataset.sig='';if(state==='play')hud();if(dlg&&dlgNode)dlgPort();if(state==='title'&&$('create').classList.contains('on'))createPorts()},30)}
// a clip: every frame is cut from the picture the first time it is shown
function pxClip(L,cut){const A=new Array(L.length);L.forEach((r,i)=>Object.defineProperty(A,i,{configurable:true,enumerable:true,get(){const value=cut(r);Object.defineProperty(A,i,{value,writable:true,configurable:true,enumerable:true});return value}}));return A}
function pxBuild(id,D,im){let L=0,R=0,U=0,B=0;
  for(const k in D.fr)for(const[,,w,h,dx,dy]of D.fr[k]){L=Math.max(L,-dx);R=Math.max(R,dx+w);U=Math.max(U,-dy);B=Math.max(B,dy+h)}
  const half=Math.ceil(Math.max(L,R)),W=half*2,H=Math.ceil(U+B),fp=Math.ceil(B);
  const pc=document.createElement('canvas'),[px,py,pw,ph]=D.port;pc.width=pw;pc.height=ph;pc.getContext('2d').drawImage(im,px,py,pw,ph,0,0,pw,ph);
  const C={ok:1,W,H,fp,port:pc};
  const cut=([sx,sy,w,h,dx,dy])=>{const c=document.createElement('canvas');c.width=W;c.height=H;
    c.getContext('2d').drawImage(im,sx,sy,w,h,Math.round(half+dx),Math.round(U+dy),w,h);c.fp=H-Math.round(U);c.port=pc;c.px=id;return c};
  for(const k in D.fr){const[an,dir]=k.split('|');(C[an]=C[an]||{})[dir]=pxClip(D.fr[k],cut)}
  for(const an of['idle','walk'])if(!C[an])C[an]=C.rot;for(const an of['idle','walk','attack'])if(C[an]){const A=C[an];A.se=A.se||A.ne||A.s||A.n;A.ne=A.ne||A.se}
  C.waits=Object.keys(C).filter(k=>/^wait\d$/.test(k));for(const k of C.waits){if(!C[k].ne)C[k].ne=C[k].se;if(!C[k].se)C[k].se=C[k].ne}
  PX[id]=C;
  // the old tables now hand out the painted frames, so portraits, the party bar and the title gallery follow
  if(typeof HSPR!=='undefined'&&HSPR[id]){const f=C.idle.se[0];HSPR[id]=[f,f]}}
// the frame an entity shows now: attack when it lunges, walk while it moves, idle otherwise; back view after moving up
function pxFrame(e,id){const C=pxGet(id);if(!C)return null;
  // which way it last went: up or down shows the straight view, a step sideways turns it to the diagonal
  if(e._py!==undefined&&e.y!==e._py){e._fy=e.y<e._py?-1:1;e._ax='v'}else if(e._px!==undefined&&e.x!==e._px)e._ax='h';e._py=e.y;e._px=e.x;
  const lz=Math.abs(e.lx||0)+Math.abs(e.ly||0);if(lz>.28&&!(e._lz>.28)){e._atk=T;const ly=e.ly||0,lx=e.lx||0;if(ly<-.2)e._fy=-1;else if(ly>.2)e._fy=1;e._ax=Math.abs(ly)>Math.abs(lx)?'v':'h'}e._lz=lz;
  const dd=e._prx===undefined?0:Math.abs(e.rx-e._prx)+Math.abs(e.ry-e._pry);e._prx=e.rx;e._pry=e.ry;if(dd>.001){e._wd=(e._wd||0)+dd;e._wt=T}
  // straight south or north (n, s) when it last moved up or down, the side view (e, flipped for west) when it last
  // moved sideways, if it has those clips; else the diagonal (se, ne)
  const d=e._fy<0?'ne':'se',w=e._ax==='v'?(e._fy<0?'n':'s'):e._ax==='h'&&C.idle.e?'e':null,V=A=>w&&A[w]||A[d]||A.se;let s,i;
  e._ns=!!(w&&C.idle[w]&&C.idle[w].length>1);
  if(C.attack&&e._atk!=null&&T-e._atk<V(C.attack).length/16){s=V(C.attack);i=Math.floor((T-e._atk)*16)}
  else if(e._wt!=null&&T-e._wt<.14){s=V(C.walk);i=Math.floor((e._wd||0)*4)}
  else{
    // standing about: after a few quiet seconds, now and then a fidget that starts and ends on the rest pose
    const W=C.waits,last=Math.max(e._wt||0,e._atk||0);
    if(W&&W.length&&!(e._ns&&!C[W[0]][w])){if(e._wa&&e._wa.t0<last)e._wa=null;
      if(!e._wa&&T-last>(e._wn||(e._wn=3+Math.random()*3))&&T>(e._wq||0))e._wa={k:W[Math.floor(Math.random()*W.length)],t0:T};
      if(e._wa){const wf=V(C[e._wa.k]),j=Math.floor((T-e._wa.t0)*8);if(j<wf.length)return wf[j];e._wa=null;e._wq=T+4+Math.random()*5;e._ip=T}}
    s=V(C.idle);i=Math.floor((T-(e._ip||0))*(s.length>4?7:3)+(e._ip?0:(e.ph||0)*3))}
  return s[((i%s.length)+s.length)%s.length]}
// the player's hero wears his main job's outfit, and the plain shirt he woke in when he has no armour on
const pxHero=h=>{if(h.bear>0)return pxGet('bear')?'bear':null;if(typeof HD!=='function')return null;const s=hdOf(h).spr;
  if(isMe(h)&&(h.rags||!h.gear||!h.gear.armor)&&pxGet('fighter_rags'))return'fighter_rags';return h.rags&&pxGet(s+'_rags')?s+'_rags':s};
const pxMon=m=>PX_MON[m.k]||(typeof MD!=='undefined'&&MD[m.k]&&MD[m.k].spr)||m.k;
// the hero's job looks have no old drawn sprite: they borrow the Fighter's until their painted frames load
for(const k of['hero_archer','hero_thief','hero_mage'])if(typeof HSPR!=='undefined'&&!HSPR[k]&&HSPR.fighter)HSPR[k]=HSPR.fighter.slice();
// the opening and the choice of path show the hero's four looks
pxWant(['fighter','hero_archer','hero_thief','hero_mage']);
