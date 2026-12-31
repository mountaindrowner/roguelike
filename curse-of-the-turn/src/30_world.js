// ================= how each kind of place looks =================
// top/face: wall caps and wall faces. amb: what drifts in the air. tree: what grows on a T tile.
const BIO={
 village:{biome:'village',top:['#2a3a20','#34482a','#425a34'],dots:['#d88aa8','#f0d070'],face:['#4a3a2a','#5e4a34','#76603e'],amb:'petal',tree:()=>pick([blossom(5,50,52),blossom(9,46,48),blossom(12,56,56)]),sway:2},
 blossom:{biome:'blossom',top:['#1e2e1a','#283c22','#34502c'],dots:['#e8a4b8','#f8cad6'],face:['#3a2a1c','#52402c','#6a5236'],amb:'petal',tree:()=>pick([blossom(3,64,62),blossom(8,44,46),blossom(14,60,58),blossom(21,52,54)]),sway:2.4},
 shroom:{biome:'shroom',top:['#120e18','#1a1522','#251e30'],dots:['#8a5aa8','#c070a0'],face:['#221a28','#322636','#433446'],amb:'spore',tree:()=>pick([shadowTree,shadowTree,bigShroom('#d86a9a','#a84a78','#f8b8d0',36),bigShroom('#3e8a9a','#2a6a7a','#9adae0',30)]),sway:1.4},
 cave:{biome:'cave',top:['#6a4c30','#7c5a3a','#8e6c48'],dots:['#c8a070','#5a7a3a'],face:['#4a3420','#5e4428','#765834'],amb:'dust',tree:()=>stalagmite,sway:0},
 fort:{biome:'cave',top:['#4a3a2a','#5a4632','#6a5440'],dots:['#a08060','#5a7a3a'],face:['#3e2a1c','#52381f','#6a4a2a'],amb:'dust',tree:()=>pick([redTree(3),redTree(7)]),sway:1},
 snow:{biome:'snow',top:['#b8c6d4','#ccd8e4','#e4eef6'],dots:['#ffffff','#9aa8b8'],face:['#5e6e86','#7888a0','#96a6bc'],amb:'snow',tree:()=>pick([pine(2,46),softPine(6,62)]),sway:1.8},
 inside:{biome:'cave',top:['#2a1c12','#342216','#3e2a1a'],dots:['#5a3e28','#4a3020'],face:['#5c3e28','#6e4a30','#7c5636'],amb:'dust',tree:()=>null,sway:0,floor:'planks'},
 temple:{biome:'temple',top:['#1a3a3a','#224444','#2a5050'],dots:['#3a7a5a','#8adad0'],face:['#163030','#1e3c3c','#264848'],amb:'dust',tree:()=>null,sway:0}};
const SWAMP={blossom:2.4,shadowtree:1.6,pine:1.8,deadtree:1,bush:1.2,shroomP:.9,shroomT:.9,minishroom:.6,ember:.8,tree:2,reeds:1.2};
// base tile glyphs shared by every map. Map-specific letters live in that map's legend.
const GLYPH={'#':{m:1},'T':{m:2},'~':{m:3},'f':{m:5,spr:'fence'},'x':{m:5,spr:'crate'},'.':{},',':{t:'grass'},'=':{path:1},'b':{t:'bridge'},'r':{t:'rubble'},'^':{t:'spikes'},'o':{t:'pod'},'i':{t:'ice'},'L':{t:'lava'},'B':{mon:'barrel'},'_':{path:1,t:'plank'}};

// ================= remembering what changed in each place =================
// dead: monster ids (cleared on rest unless unique), open: chests taken, used: props used, took: pickups taken
function ms(id){return mstates[id]||(mstates[id]={dead:{},open:{},used:{},took:{},seen:0})}

// ================= loading a handmade map =================
let pathTiles=[];
function loadMap(id,at,keepParty){travel=null;
  const def=MAPS[id];if(!def){console.error('no map',id);return}
  // behind the title only the plan of the place is needed (its sounds, who is where): nothing of it is seen, so none of it is painted
  const plan=state==='title';if(!plan){if(B3.lost)b3Revive();b3Sweep();B3.owed=null}
  cur=def;B=BIO[def.bio];floor=def.tier||1;const rows=def.rows;MH=rows.length;MW=Math.max(...rows.map(r=>r.length));
  map=grid(0);ter=grid(0);fireG=grid(0);smoke=grid(0);thorn=grid(0);traps=[];seen=grid(def.dark?0:1);lamps=[];props=[];fprops=[];mons=[];items=[];npcs=[];bldgs=[];exits=[];trees=[];pathTiles=[];rooms=[];
  const st=ms(id),r0=rng(hashStr(id));let mi=0;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const ch=rows[y][x]||'#';const g=def.legend&&def.legend[ch]||GLYPH[ch]||{};
    if(g.m)map[y][x]=g.m;if(g.t)ter[y][x]=g.t;if(g.path)pathTiles.push([x,y]);if(g.under)ter[y][x]=g.under;if(g.upath)pathTiles.push([x,y]);
    if(g.m===2&&!plan){const t=treeOf(g.tree||B.tree,x,y);if(t)trees.push({img:t,x:TX(x)+((r0()*6)|0)-3,y:FY(y)+2,tx:x,ty:y,ph:r0()*6})}
    if(g.spr==='fence')props.push({img:FENCE,kind:'fence',x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:0,flat:1});
    if(g.spr==='crate')props.push({img:CRATE,kind:'crate',x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:0});
    if(g.mon){const mid='m'+(mi++);if(!st.dead[mid]){const m=spawn(g.mon,x,y,g.elite);m.mid=mid;m.pack=g.pack||null;m.unique=g.unique}}
    if(g.prop){const p={img:g.prop.pick&&!plan?g.prop.pick(x,y):g.prop.img,kind:g.prop.kind,x:TX(x)+(g.prop.dx||0),y:FY(y)+1+(g.prop.dy||0),tx:x,ty:y,ph:r0()*6,pid:'p'+x+'_'+y,solid:g.prop.solid,big:g.prop.big,anim:g.prop.anim};if(g.prop.m3o){p.m3o=g.prop.m3o;p.m3k=g.prop.m3k}
      if(st.used[p.pid])p.used=1;(g.prop.flat?fprops:props).push(p);if(g.prop.solid)map[y][x]=5;if(g.prop.lamp)lamps.push({x:TX(x),y:FY(y)-(g.prop.lh||20),k:g.prop.lamp,tx:x,ty:y,r:g.prop.r||4})}
    if(g.exit)exits.push(Object.assign({x,y},g.exit));
    if(g.chest){const cid='c'+x+'_'+y;if(!st.open[cid])items.push(Object.assign({k:'chest',x,y,cid},g.chest))}
    if(g.item){const tid='t'+x+'_'+y;if(!st.took[tid])items.push(Object.assign({x,y,tid},g.item))}
    if(g.hole)items.push(Object.assign({k:'hole',x,y},g.hole));
    if(g.lamp)lamps.push({x:TX(x),y:TY(y)-10,k:g.lamp,tx:x,ty:y,r:g.r||4})}
  if(!plan)for(const p of props.concat(fprops))if(p.m3o&&P3RUN.has(p.m3k||p.kind)){const q=Object.assign({},p.m3o,{run:p3Run(p)});p.img=()=>ktPic('p',p.m3k||p.kind,q)||S.pile}
  for(const b of def.bld||[]){const img=typeof b.s==='string'?S[b.s]:b.s,im=Array.isArray(img)?img[0]:img,wt=b.w||Math.max(1,Math.round((im.width-6)/TW)),dep=b.dep||2,x0=b.x-Math.floor((wt-1)/2);
    const o=Object.assign({img,x0,y0:b.y-dep+1,wt,dep,px:TX(b.x)+(wt%2?0:12)+(b.dx||0),py:FY(b.y)+3+(b.dy||0)},b);if(b.m3&&!plan&&typeof bld3Sprite==='function'){const sp=bld3Sprite(o);if(sp)o.img=sp}o.doorX=o.m3M?TX(o.x):o.px;bldgs.push(o);
    for(let y=o.y0;y<=b.y;y++)for(let x=x0;x<x0+wt;x++)if(inb(x,y))map[y][x]=4;
    if(b.door)for(const y of[b.y+1,b.y+2])if(inb(b.x,y)&&ter[y][b.x]==='grass')ter[y][b.x]=0;// a doorstep is trodden bare
    if(b.lit)lamps.push({x:o.px,y:o.py-20,k:'w',tx:b.x,ty:b.y+1,r:3})}
  for(const n of NPCS)if(n.map===id&&(!n.when||n.when()))placeNpc(n);
  if(def.decor&&!plan)decorate(def.decor,r0);
  // where to stand
  let sp=(def.spawns||{})[at]||def.spawns&&def.spawns.start||[1,1];
  if(Array.isArray(at))sp=at;
  placeParty(sp[0],sp[1]);
  wisps=[];const wn=def.wisps!=null?def.wisps:4;for(let i=0;i<wn;i++){let x,y,t=0;do{x=rr(1,MW-2);y=rr(1,MH-2);t++}while(map[y][x]&&t<50);wisps.push({x:TX(x),y:TY(y),tx:TX(x),ty:TY(y),ph:fr()*6,home:[x,y]})}
  if(!plan){landProps();livedInit();assetsInit();buildLayer()}amb=[];life=[];placeReverb();
  if(def.onLoad)def.onLoad();
  combat=false;for(const h of party)h.nt=clock;fov();if(!plan)pxEnter(id);
  if(state==='title'){}else if(!st.seen){st.seen=1;if(CSC.black>0){}else if(THR.cross===2)THR.sub=def.sub||'';else later(.35,()=>bigText(def.name,'#ffd877',def.sub||'','A NEW PLACE'));if(def.firstVisit)later(.8,def.firstVisit)}
  else later(.2,()=>bigText(def.name,'#ffd877',def.sub||''));
  camX=TX(leader().x);camY=TY(leader().y);later(.1,()=>{questTick();hud()})}
// trees are painted procedurally and each painting is slow (~20ms), so every kind keeps a pool of variations
const TREEPOOL=new Map(),TREE_VARS=16;
function treeOf(gen,x,y){if(!gen)return null;let pool=TREEPOOL.get(gen);if(!pool){pool=[];TREEPOOL.set(gen,pool)}const i=(hash(x*7+3,y*13+5)*TREE_VARS|0)%TREE_VARS;if(!pool[i])pool[i]=gen(i);return pool[i]}
// a tree's bent poses are quick to make again: those of the place left behind are let go
function treeRest(){const here=new Set(trees.map(t=>t.img));for(const pool of TREEPOOL.values())for(const t of pool)if(t&&t.rig&&!here.has(t))t.rig.poses.clear()}
function warmTrees(){const gens=[];for(const id of['road','town']){const t=MAPS[id]&&BIO[MAPS[id].bio].tree;if(typeof t==='function'&&!gens.includes(t))gens.push(t)}// the first places anyone sees come first
  for(const k in BIO)if(typeof BIO[k].tree==='function'&&!gens.includes(BIO[k].tree))gens.push(BIO[k].tree);for(const id in MAPS){const L=MAPS[id].legend||{};for(const c in L)if(L[c]&&typeof L[c].tree==='function')gens.push(L[c].tree)}
  const jobs=[];for(const g of gens)for(let i=0;i<TREE_VARS;i++)jobs.push([g,i]);const idle=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>8}),30));
  // only behind the title: each one is long enough to be felt as a stutter in play, and a place paints what it lacks as it loads
  const step=dl=>{if(state!=='title')return;while(jobs.length&&dl.timeRemaining()>4){const[g,i]=jobs.shift();let pool=TREEPOOL.get(g);if(!pool){pool=[];TREEPOOL.set(g,pool)}if(!pool[i])pool[i]=g(i)}if(jobs.length)idle(step)};idle(step)}
function hashStr(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function placeParty(x,y){const L=alive();if(!L.length)return;const taken=new Set();const free=(a,b)=>inb(a,b)&&!solid(a,b)&&!monAt(a,b)&&!npcAt(a,b)&&!taken.has(a+','+b);
  const spots=[[x,y]];const d=bfs(x,y,true);const cand=[];for(let yy=0;yy<MH;yy++)for(let xx=0;xx<MW;xx++)if(d[yy][xx]<6&&(xx!==x||yy!==y))cand.push([xx,yy,d[yy][xx]]);cand.sort((a,b)=>a[2]-b[2]);
  for(const h of party){let s=null;if(!taken.size&&free(x,y))s=[x,y];else s=cand.find(c=>free(c[0],c[1]));if(!s)s=[x,y];taken.add(s[0]+','+s[1]);h.x=h.rx=s[0];h.y=h.ry=s[1];h.trail=[];h.lx=h.ly=0;h._prx=undefined;faceIn(h,x,y)}}
// arriving: he looks the way he was going. In from the west edge he faces east, and so on; out of a door, or waking, he faces us
function faceIn(h,x,y){const o=[[x,1,0],[MW-1-x,-1,0],[y,0,1],[MH-1-y,0,-1]].sort((a,b)=>a[0]-b[0])[0];if(o[0]<=3)turnTo(h,o[1],o[2]);else turnTo(h,0,1)}
function decorate(list,r0){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]||ter[y][x]||itemAt(x,y)||pathTiles.some(p=>p[0]===x&&p[1]===y))continue;for(const d of list)if(r0()<d[1]){fprops.push({img:d[0],kind:d[2],x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:r0()*6});break}}}
function placeNpc(n){const s=n.at?n.at():[n.x,n.y];const o={id:n.id,def:n,x:s[0],y:s[1],rx:s[0],ry:s[1],hx:s[0],hy:s[1],lx:0,ly:0,flash:0,face:n.face||1,ph:fr()*6,step:0,npc:1};npcs.push(o);return o}

// ================= the ground: one textured canvas, paths and plank floors baked in; walls pre-drawn per row =================
// baked ground is kept for the last few places visited, so walking back and forth through town costs nothing
const LAYERS=new Map();
function buildLayer(){let hsh=pathTiles.length;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)hsh=(Math.imul(hsh,31)+map[y][x]*7+(ter[y][x]?ter[y][x].length:0))|0;
  const key=cur.id.includes('#')?null:cur.id+'|'+MW+'x'+MH+'|'+hsh+'|'+bldgs.length+'|'+props.length;
  if(key&&LAYERS.has(key)){const c=LAYERS.get(key);LAYERS.delete(key);LAYERS.set(key,c);layer=c.layer;wallRows=c.wallRows;waterFoam=c.waterFoam;waterD=c.waterD;return}
  buildLayerNow();
  if(key){LAYERS.set(key,{layer,wallRows,waterFoam,waterD});while(LAYERS.size>3)LAYERS.delete(LAYERS.keys().next().value)}}
function buildLayerNow(){const W=MW*TW,Hh=MH*TH;layer=document.createElement('canvas');layer.width=W;layer.height=Hh;const g=layer.getContext('2d');
  g.drawImage(swatch(W,Hh,B.biome,hashStr(cur.id),[],null),0,0);
  const BI=BIOME[B.biome],pc=BI.path||BI.c;
  if(B.floor==='planks'){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]===1)continue;const X=x*TW,Y=y*TH;for(let r=0;r<TH;r+=6){const h=hash(x,y*7+r);g.fillStyle=['#5c3e28','#6e4a30','#7c5636'][(h*3)|0];g.fillRect(X,Y+r,TW,6);g.fillStyle='#3e2a1c';g.fillRect(X,Y+r+5,TW,1);if(h<.5){g.fillRect(X+((h*40)|0)%TW,Y+r,1,5)}}}}
  const nat=!cur.indoor&&B.floor!=='planks';let edges=[];
  if(nat){// paths, walls and their shade are worked pixel by pixel (87_terrain.js)
    const img=g.getImageData(0,0,W,Hh);edges=bakePaths(img,W,Hh);wallRows=bakeWalls(img,W,Hh);g.putImageData(img,0,0);pathTufts(g,edges)}
  else{const isPath=new Set(pathTiles.map(p=>p[0]+','+p[1]));
    for(const[x,y]of pathTiles){const X=x*TW,Y=y*TH;for(let yy=0;yy<TH;yy++)for(let xx=0;xx<TW;xx++){const open=[[-1,0,xx],[1,0,TW-1-xx],[0,-1,yy],[0,1,TH-1-yy]];let edge=99;
      for(const[dx,dy,dd]of open)if(!isPath.has((x+dx)+','+(y+dy)))edge=Math.min(edge,dd);const h=hash(X+xx,Y+yy);if(edge<3&&h*3>edge+.4)continue;
      const c=pc[clamp(Math.floor(hash(X+xx>>2,Y+yy>>2)*2+h*2),0,3)];g.fillStyle='rgb('+c.map(v=>v*(edge<2?.85:1)|0).join(',')+')';g.fillRect(X+xx,Y+yy,1,1)}}}
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]===1||map[y][x]===3)continue;const X=x*TW,Y=y*TH;
    if(!nat){if(y>0&&map[y-1][x]===1){g.fillStyle='rgba(0,0,0,.38)';g.fillRect(X,Y,TW,4);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(X,Y+4,TW,4)}
      if(x>0&&map[y][x-1]===1){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X,Y,3,TH)}if(x<MW-1&&map[y][x+1]===1){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X+TW-3,Y,3,TH)}}
    if(map[y][x]===2){g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(X+12,Y+14,13,6,0,0,6.283);g.fill()}}
  rmFloor(g);if(cur.ground)cur.ground(g);
  bakeDetail(g);
  if(!nat)wallRows=bakeWallsBuilt(W)}

// ================= creatures =================
function spawn(k,x,y,elite,o){const d=MD[k],tm=d.obj||d.boss?1:1+.12*(floor-1);
  const hp=Math.round(d.hp*tm*(elite?2.2:1)*(d.obj||d.boss?1:DIFF.hp));
  const m={k,n:(elite?'Champion ':'')+d.n,hp,max:hp,atk:d.atk+(d.obj||d.boss?0:Math.floor((floor-1)*.5))+(elite?2:0),def:d.def+(elite?1:0),xp:d.xp*(elite?3:1),lv:d.obj?0:(d.lv||(d.boss?Math.ceil(d.xp/10)+1:Math.max(1,Math.ceil(d.xp/2.5))))+(d.obj||d.boss?0:floor-1)+(elite?2:0),col:d.col,
    erratic:d.erratic,split:d.split,boss:d.boss,fly:d.fly,obj:d.obj,ally:d.ally,elite,x,y,rx:x,ry:y,lx:0,ly:0,flash:0,ph:fr()*6,awake:false,nt:0,tele:null,summonT:5,face:1,moved:0,
    stun:0,root:0,slow:0,burn:0,poison:0,frozen:0,blind:0,hex:0};
  if(o)Object.assign(m,o);mons.push(m);return m}

// ================= clockholes: cracks in the hour that open onto caves (made fresh each time you go in) =================
function genHole(h,fl){const id=h.id+'#'+fl;const W=34,H=24;
  const rows=[];const m=Array.from({length:H},()=>Array(W).fill(1));const rr0=rng((hashStr(id)+clock)|0),RR=(a,b)=>a+Math.floor(rr0()*(b-a+1));const rms=[];
  for(let t=0;t<300&&rms.length<8;t++){const w=RR(4,8),hh=RR(3,6),x=RR(1,W-w-2),y=RR(3,H-hh-2);if(rms.some(r=>x<r.x+r.w+1&&x+w+1>r.x&&y<r.y+r.h+2&&y+hh+2>r.y))continue;rms.push({x,y,w,h:hh,cx:x+(w>>1),cy:y+(hh>>1)})}
  for(const r of rms)for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)m[y][x]=0;rms.sort((a,b)=>a.cx-b.cx);
  const dig=(a,b)=>{let x=a.cx,y=a.cy;const hf=rr0()<.5;while(x!==b.cx||y!==b.cy){const hz=(hf&&x!==b.cx)||y===b.cy;if(hz)x+=Math.sign(b.cx-x);else y+=Math.sign(b.cy-y);m[y][x]=0}};
  for(let i=1;i<rms.length;i++)dig(rms[i-1],rms[i]);if(rms.length>4)dig(rms[0],rms[RR(2,rms.length-1)]);
  const a=rms[0],z=rms[rms.length-1],last=fl>=h.floors;
  const legend={'<':{exit:{to:'@back',label:'Climb back out'}},'>':{hole:{to:h.id,fl:fl+1,label:'Go deeper'}}};
  const tiles=m.map(r=>r.map(v=>v?'#':'.'));tiles[a.cy][a.cx]='<';
  if(!last)tiles[z.cy][z.cx]='>';
  const mon=[];for(const r of rms){if(r===a)continue;const n=RR(1,r===z&&last?1:3);for(let i=0;i<n;i++){const x=RR(r.x,r.x+r.w-1),y=RR(r.y,r.y+r.h-1);if(tiles[y][x]==='.')mon.push([x,y])}}
  let li=0;for(const[x,y]of mon){const ch=String.fromCharCode(97+(li++%26));const k=h.pool[Math.floor(rr0()*h.pool.length)];legend[ch]={mon:k,elite:rr0()<.08};if(tiles[y][x]==='.')tiles[y][x]=ch}
  for(const r of rms){if(rr0()<.35){const x=RR(r.x,r.x+r.w-1),y=RR(r.y,r.y+r.h-1);if(tiles[y][x]==='.')tiles[y][x]=rr0()<.5?'B':(h.ter||',')}}
  for(let i=0;i<RR(2,4);i++){const r=rms[RR(1,rms.length-1)],x=RR(r.x,r.x+r.w-1),y=RR(r.y,r.y+r.h-1);if(tiles[y][x]==='.'){tiles[y][x]='$';}}
  legend['$']={item:{k:'gold',v:RR(4,9)*h.tier}};
  if(last){const x=z.cx,y=z.cy;if(h.boss){legend['Z']={mon:h.boss,unique:1};tiles[y][x]='Z';let spot=null;for(let yy=z.y;yy<z.y+z.h&&!spot;yy++)for(let xx=z.x+z.w-1;xx>=z.x;xx--)if((xx!==x||yy!==y)&&manh(xx,yy,x,y)>=2&&tiles[yy][xx]!=='#'&&tiles[yy][xx]!=='<'){spot=[xx,yy];break}if(!spot)spot=[x+1,y];tiles[spot[1]][spot[0]]='C';legend['C']={chest:{loot:h.reward,id:h.id}}}
    else{tiles[y][x]='C';legend['C']={chest:{loot:h.reward,id:h.id}}}}
  else{const r=rms[Math.floor(rms.length/2)];if(rr0()<.6&&tiles[r.cy][r.cx]==='.'){tiles[r.cy][r.cx]='c';legend['c']={chest:{small:1}}}}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(tiles[y][x]==='#'&&y+1<H&&tiles[y+1][x]!=='#'&&rr0()<.07){legend['*']={prop:{img:h.lamp||candlePillar,kind:'candle',lamp:'w',lh:28,solid:1}};tiles[y][x]='*'}
  for(let y=0;y<H;y++)rows.push(tiles[y].join(''));
  MAPS[id]={id,name:h.name+(h.floors>1?' · '+fl+'/'+h.floors:''),bio:h.bio,tier:h.tier,dark:1,key:38,rows,legend,spawns:{start:[a.cx,a.cy]},wisps:2,hole:h,fl,
    decor:h.decor||[]};
  return id}
