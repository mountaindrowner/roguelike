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
function pxLoad(){if(typeof PXD==='undefined')return;
  for(const id in PXD){const D=PXD[id],im=new Image();im.onload=()=>{if(PXQ)PXQ.push([id,D,im]);else pxDrain(0,[[id,D,im]])};im.src=D.src}}
// cutting a painted character into its frames takes a moment, and there are many: they wait until the title is up, then are
// done a few at a time behind it. Walking into a place finishes whatever is left at once (ms = 0: no limit).
let PXQ=[];
function pxDrain(ms,q){q=q||PXQ;if(!q)return;const t=performance.now();while(q.length&&(!ms||performance.now()-t<ms)){const[id,D,im]=q.shift();try{pxBuild(id,D,im)}catch(e){console.warn('px',id,e)}}
  if(ms){if(q.length)setTimeout(()=>pxDrain(ms),30);else PXQ=null}}
function pxBuild(id,D,im){let L=0,R=0,U=0,B=0;
  for(const k in D.fr)for(const[,,w,h,dx,dy]of D.fr[k]){L=Math.max(L,-dx);R=Math.max(R,dx+w);U=Math.max(U,-dy);B=Math.max(B,dy+h)}
  const half=Math.ceil(Math.max(L,R)),W=half*2,H=Math.ceil(U+B),fp=Math.ceil(B);
  const pc=document.createElement('canvas'),[px,py,pw,ph]=D.port;pc.width=pw;pc.height=ph;pc.getContext('2d').drawImage(im,px,py,pw,ph,0,0,pw,ph);
  const C={ok:1,W,H,fp,port:pc};
  for(const k in D.fr){const[an,dir]=k.split('|');(C[an]=C[an]||{})[dir]=D.fr[k].map(([sx,sy,w,h,dx,dy])=>{const c=document.createElement('canvas');c.width=W;c.height=H;
    c.getContext('2d').drawImage(im,sx,sy,w,h,Math.round(half+dx),Math.round(U+dy),w,h);c.fp=H-Math.round(U);c.port=pc;c.px=id;return c})}
  for(const an of['idle','walk'])if(!C[an])C[an]=C.rot;for(const an of['idle','walk','attack'])if(C[an]){const A=C[an];A.se=A.se||A.ne||A.s||A.n;A.ne=A.ne||A.se}
  C.waits=Object.keys(C).filter(k=>/^wait\d$/.test(k));for(const k of C.waits){if(!C[k].ne)C[k].ne=C[k].se;if(!C[k].se)C[k].se=C[k].ne}
  PX[id]=C;
  // the old tables now hand out the painted frames, so portraits, the party bar and the title gallery follow
  if(typeof HSPR!=='undefined'&&HSPR[id]){const f=C.idle.se[0];HSPR[id]=[f,f]}}
// the frame an entity shows now: attack when it lunges, walk while it moves, idle otherwise; back view after moving up
function pxFrame(e,id){const C=PX[id];if(!C)return null;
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
const pxHero=h=>{if(h.bear>0)return PX.bear?'bear':null;if(typeof HD!=='function')return null;const s=hdOf(h).spr;
  if(isMe(h)&&(h.rags||!h.gear||!h.gear.armor)&&PX.fighter_rags)return'fighter_rags';return h.rags&&PX[s+'_rags']?s+'_rags':s};
const pxMon=m=>PX_MON[m.k]||(typeof MD!=='undefined'&&MD[m.k]&&MD[m.k].spr)||m.k;
// the hero's job looks have no old drawn sprite: they borrow the Fighter's until their painted frames load
for(const k of['hero_archer','hero_thief','hero_mage'])if(typeof HSPR!=='undefined'&&!HSPR[k]&&HSPR.fighter)HSPR[k]=HSPR.fighter.slice();
pxLoad();
