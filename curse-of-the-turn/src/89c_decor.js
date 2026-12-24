// ================= where things go: the decoration rulebook =================
// Nothing is scattered. Every decoration is put down by a rule that says what it leans on or serves,
// and every placement passes the same global checks (G1-G8 below). decorAudit() re-checks a map;
// the written version of these rules lives in .claude/skills/decor-placement/SKILL.md.
//
//  G1  Never on: paths and bridges, exits and their approach, a door and the two tiles before it,
//      items and chests and the tile before them, NPC homes, spawn points, crops and puzzle plates, water.
//  G2  Never in a walking lane: the routes people take between doors, exits, NPCs and the things they use.
//  G3  No overlap: ground footprints never cross each other or another thing's base (a thing may lean on its own anchor).
//  G4  Spacing and variety: the same sprite keeps its distance unless it is part of the same cluster; clusters are 1-3.
//  G5  Density: a cap per 8x8-tile region, lower the tidier a place is.
//  G6  Readability: a clear ring round anything you use (wells, boards, shrines, stalls...), except its own kit.
//  G7  Context: things belong where they are (no hay in caves, no glowcaps in town, no cobwebs in the King's Hall).
//  G8  Composition: tall things against the wall or corner, small things in front, staggered, mirrored for variety.

const TONE={town:.6,road:.45,grove:.5,capwood:.3,keep:.2,hall:.95,inn:.7,millhouse:.95,rowcross:.7,nellhouse:.95};// tidiness 0..1
const tidy=()=>TONE[cur.id]!=null?TONE[cur.id]:cur.id.includes('#')?.1:.5;
// ground footprint [width, depth] and height in px
const DFOOT={barrel:[9,4,11],keg:[11,4,7],wood:[16,4,9],bucket:[6,3,6],sacks:[12,4,9],sackw:[6,3,8],broom:[4,2,15],fork:[4,2,16],basket:[9,3,6],crate:[10,4,9],
  pot0:[5,2,7],pot1:[5,2,7],pot2:[5,2,7],block:[10,4,9],stump:[9,4,6],log:[16,4,6],rock:[8,3,5],cairn:[7,3,8],rubble:[10,3,4],bones:[8,3,4],skull:[8,3,6],straw:[12,3,3],urn:[6,3,8],
  rack:[12,3,14],bedroll:[14,4,5],glowcaps:[8,3,5],candles:[8,2,7],flowers:[7,2,6],bowl:[6,2,3],stool:[6,3,5],boots:[7,3,5],logbasket:[10,4,8],scare:[8,3,22],spit:[12,6,10],
  dog:[13,5,7],cat:[9,4,5],post:[3,2,17],cobweb:[9,1,9],mousehole:[5,1,4]};
const DALLOW={scare:[8]};
const NOFLIP=new Set(['flowers','candles','scare','cat','dog']);
const FOCAL=new Set(['well','board','stall','shrine','bell','sealdoor','sign','clocktower','cauldron','tollgate','tollinggate','mill','cart','throne']);
const RES_WHY=['','on a path','at an exit or spawn','in a doorway','on an item','on an NPC','on a prop','too close to something you use','on crops or a plate','on water'];
function decorImg(n){return n.startsWith('pot')?LVS.pots[+n[3]]:n==='cat'?LVS.cat:n==='dog'?LVA.dog:LVA[n]||LVS[n]}

const DECO={occ:[],log:[],res:null,lane:null,laneD:null,waterD:null,homeD:null,reg:null};
function gridBFS(src,pass){const D=grid(99),q=[];for(const[x,y]of src)if(inb(x,y)&&D[y][x]>0){D[y][x]=0;q.push([x,y])}
  for(let i=0;i<q.length;i++){const[x,y]=q[i];for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(!inb(nx,ny)||D[ny][nx]<=D[y][x]+1||(pass&&!pass(nx,ny)))continue;D[ny][nx]=D[y][x]+1;q.push([nx,ny])}}return D}
// the model of a place: what is reserved, where people walk, how far things are from lanes, water and homes
function decorModel(){DECO.occ=[];DECO.log=[];const res=grid(0),lane=grid(0),setR=(x,y,c)=>{if(inb(x,y)&&(!res[y][x]||c<res[y][x]))res[y][x]=c};
  for(const[x,y]of pathTiles)setR(x,y,1);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(ter[y][x]==='bridge')setR(x,y,1);if(map[y][x]===3)setR(x,y,9)}
  for(const e of exits){setR(e.x,e.y,2);for(const[dx,dy]of D4)setR(e.x+dx,e.y+dy,2)}
  for(const k in cur.spawns||{}){const s=cur.spawns[k];if(Array.isArray(s))setR(s[0],s[1],2)}
  for(const b of bldgs){setR(b.x,b.y+1,3);setR(b.x,b.y+2,3)}
  for(const it of items){setR(it.x,it.y,4);setR(it.x,it.y+1,4)}
  for(const n of npcs){setR(n.x,n.y,5);if(n.hx!=null)setR(n.hx,n.hy,5)}
  for(const p of props){if(FOCAL.has(p.kind))for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(dx||dy)setR(p.tx+dx,p.ty+dy,7)}
  for(const f of fprops.concat(props))if(f.kind==='farm'||f.kind==='plate'||f.kind==='ring')setR(f.tx,f.ty,8);
  // walking lanes: from each point of interest, the shortest walk to its three nearest neighbours
  const pass=(x,y)=>map[y][x]===0||map[y][x]===3&&ter[y][x]==='bridge'||exits.some(e=>e.x===x&&e.y===y);
  const poi=[];const add=(x,y)=>{if(inb(x,y)&&pass(x,y)&&!poi.some(p=>p[0]===x&&p[1]===y))poi.push([x,y])};
  for(const e of exits)add(e.x,e.y);for(const b of bldgs)if(!b.nolane)add(b.x,b.y+1);for(const n of npcs)if(!n.def.nolane)add(n.x,n.y);for(const it of items)add(it.x,it.y+1);
  for(const p of props)if(FOCAL.has(p.kind))add(p.tx,p.ty+1);for(const k in cur.spawns||{}){const s=cur.spawns[k];if(Array.isArray(s)&&!(cur.nolane||[]).includes(k))add(s[0],s[1])}
  const fields=poi.map(p=>gridBFS([p],pass));
  for(let i=0;i<poi.length;i++){const near=poi.map((p,j)=>[j,fields[i][p[1]][p[0]]]).filter(a=>a[0]!==i&&a[1]<99).sort((a,b)=>a[1]-b[1]).slice(0,3);
    for(const[j]of near){let[x,y]=poi[j],last=null,guard=0;const F=fields[i];while(F[y][x]>0&&guard++<400){lane[y][x]=1;let best=null;
      for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(inb(nx,ny)&&F[ny][nx]===F[y][x]-1){if(!best||last&&dx===last[0]&&dy===last[1])best=[dx,dy]}}if(!best)break;last=best;x+=best[0];y+=best[1]}lane[y][x]=1}}
  for(const[x,y]of pathTiles)lane[y][x]=1;
  const L=[],Wt=[],Hm=[];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(lane[y][x])L.push([x,y]);if(map[y][x]===3)Wt.push([x,y])}for(const b of bldgs)Hm.push([b.x,b.y+1]);
  DECO.res=res;DECO.lane=lane;DECO.laneD=gridBFS(L);DECO.waterD=gridBFS(Wt);DECO.homeD=gridBFS(Hm);DECO.reg={};DECO.regC=new Set();
  for(const b of bldgs){const im=Array.isArray(b.img)?b.img[0]:b.img;DECO.occ.push({k:'building',x0:b.px-im.width/2,x1:b.px+im.width/2,y0:b.py-b.dep*TH,y1:b.py,own:b,base:1})}
  for(const p of props){const im=frameOf(p.img,0);if(!im)continue;const w=Math.min(im.width-2,p.big?30:22);DECO.occ.push({k:p.kind,x0:p.x-w/2,x1:p.x+w/2,y0:p.y-7,y1:p.y+1,own:p,base:1})}}
// put one thing down, if every rule allows it. o: rule, own (its anchor), z, kit, lean, lane, wall, allow:[res codes], door:{x,half}, cluster, img, extra clutter fields
function dput(n,x,y,o){o=o||{};const f=DFOOT[n]||[8,3,6],x0=x-f[0]/2,x1=x+f[0]/2,y0=y-f[1],y1=y;x=Math.round(x);y=Math.round(y);
  const fail=why=>{DECO.log.push({k:n,x,y,why,rule:o.rule||'?'});return false};
  if(o.door&&Math.abs(x-o.door.x)<o.door.half+f[0]/2)return fail('in front of the door');
  if(!o.wall){for(const[px,py]of[[x0+1,y0+.5],[x1-1,y0+.5],[x0+1,y1-.5],[x1-1,y1-.5],[x,y-.5]]){const tx=Math.floor(px/TW),ty=Math.floor(py/TH);if(!inb(tx,ty))return fail('outside the map');const m=map[ty][tx];
      if(m===1||m===2)return fail(m===1?'inside a wall':'inside a tree');if(m===3&&ter[ty][tx]!=='bridge')return fail('on water');if((m===4||m===5)&&!o.lean&&!o.kit)return fail('on a building or prop');
      const r=DECO.res[ty][tx];if(r&&!(o.allow&&o.allow.includes(r))&&!(DALLOW[n]&&DALLOW[n].includes(r)))return fail(RES_WHY[r]);if(DECO.lane[ty][tx]&&!o.lane)return fail('in a walking lane')}
    const gap=o.kit?0:1;for(const q of DECO.occ){if(q.base&&(q.own===o.own||o.room&&q.k!=='building'))continue;if(o.cluster&&q.cluster===o.cluster)continue;if(x0<q.x1+gap&&x1>q.x0-gap&&y0<q.y1+gap&&y1>q.y0-gap)return fail('overlaps '+q.k)}
    if(!o.kit&&!o.grow)for(const q of DECO.occ)if(q.k===n&&q.cluster!==o.cluster&&!q.base&&Math.hypot((q.x0+q.x1)/2-x,q.y1-y)<TW*2)return fail('same thing too close');
    const rk=Math.floor(x/TW/8)+','+Math.floor(y/TH/8),cap=Math.round(2+7*(1-tidy()));if(o.grow);else if(!o.kit&&(DECO.reg[rk]||0)>=cap)return fail('region is full');if(!o.grow&&!o.kit&&!(o.cluster&&DECO.regC.has(o.cluster))){DECO.reg[rk]=(DECO.reg[rk]||0)+1;if(o.cluster)DECO.regC.add(o.cluster)}}
  DECO.occ.push({k:n,x0,x1,y0,y1,own:o.own,cluster:o.cluster});
  if(o.ghost)return true;const img=o.img||decorImg(n);if(!img)return true;
  clutter.push(Object.assign({img,n,x,y,z:o.z!=null?o.z:y-.5,flip:o.flip!=null?o.flip:!NOFLIP.has(n)&&hash(x,y)<.5,dp:o.rule||1,cat:n==='cat',fps:n==='candles'?3:n==='dog'?.5:0,glow:n==='glowcaps'?'140,230,255':null},o.extra||{}));return true}
// a cluster leaning on something: tallest first at the anchor, the rest stepping away from it, smaller ones a pixel or two in front
let DCL=0;
function dcluster(names,ax,ay,dir,o){const id=++DCL,list=[...names].sort((a,b)=>(DFOOT[b]||[0,0,0])[2]-(DFOOT[a]||[0,0,0])[2]);let x=ax,n=0;
  for(let k=0;k<list.length;k++){const nm=list[k],f=DFOOT[nm]||[8,3,6];for(const[a,c]of o.skip||[]){const lo=Math.min(x,x+dir*f[0]),hi=Math.max(x,x+dir*f[0]);if(lo<c&&hi>a)x=dir>0?c+1:a-1}const cx=x+dir*f[0]/2,cy=ay+Math.min(2,k);if(dput(nm,cx,cy,Object.assign({},o,{cluster:id,flip:NOFLIP.has(nm)?false:dir<0}))){n++;x=cx+dir*(f[0]/2+1)}else if(k===0)return 0}return n}

// ---------- the rules, one per kind of anchor ----------
// R1 building corners: clutter gathers at the corners of a house, never across its door; each house has its own trade
const BSET={hall:[['barrel','keg'],['sacks','barrel']],long:[['wood'],['barrel','keg','bucket']],cottage:[['pot0','pot2'],['broom','bucket']],thatch:[['sacks','pot1'],['fork','basket']],
  tentg:[['crate','sacks'],['bucket']],smelter:[['wood'],['bucket','block']]};
const BRES={long:[[-20,-9],[10,18]],cottage:[[-25,-18]]};// px ranges along the front already painted on the sprite
const BPET={long:'cat'};
const BDOOR={tentg:5,smelter:6,hall:12};const BOUT={tentg:1,smelter:1};
function ruleBuildings(){for(const b of bldgs){const im=Array.isArray(b.img)?b.img[0]:b.img,hw=im.width/2,set=BSET[b.kind];if(!set)continue;
    const skip=(b.m3M?[]:BRES[b.kind]||[]).map(r=>[b.px+r[0],b.px+r[1]]),o={rule:'R1 building corner',own:b,lean:1,lane:1,allow:[1,3],door:{x:b.doorX,half:b.m3M?b.kind==='hall'?38:18:BDOOR[b.kind]||9},skip,z:FY(b.y)-.1},out=BOUT[b.kind];
    // tallest thing tucked into the corner, smaller ones stepping toward the door; if the front is taken (door, painted pumpkins), out along the side instead
    for(const[k,side]of[[0,-1],[1,1]]){if(!set[k])continue;const edge=b.px+side*(hw-1),inw=-side;
      if(out||!dcluster(set[k],edge,b.py+1,inw,o))dcluster(set[k],edge+side,b.py+1,side,o)}
    const pet=BPET[b.kind];if(pet)for(const dx of b.m3M?[22,-22,26,-26,30]:[13,-13,17,-17,22]){if(dput(pet,b.doorX+dx,b.py+4,Object.assign({},o,{rule:'R1 pet by the door',door:null,z:null})))break}}}
// R2 prop kits: what a thing is used for leaves its traces at its foot (offerings at a shrine, sacks at a mill, stools at a table)
const KIT2={shrine:[[-12,1,'flowers'],[11,1,'candles'],[0,3,'bowl']],bell:[[-8,1,'flowers']],sealdoor:[[-12,1,'rubble'],[11,1,'rubble']],mill:[[-15,1,'sacks'],[14,1,'sackw'],[19,1,'sackw']],
  cart:[[19,1,'sacks']],shroomP:[[-11,1,'glowcaps'],[10,1,'glowcaps']],hearth:[[-16,1,'logbasket']],table:[[-7,6,'stool'],[7,6,'stool']],bed:[[8,4,'boots']],shelf:[[14,1,'broom']],
  well:[[-21,3,'bucket',()=>!flags.pip_done],[-31,3,'bucket',()=>!flags.pip_done],[-41,3,'bucket',()=>!flags.pip_done]],
  stone:[[13,0,'cairn',.5]],torch:[[14,1,'wood',.5]]};
function ruleKits(){for(const p of props){const kc=++DCL;for(const[dx,dy,n,chance]of KIT2[p.kind]||[]){if(typeof chance==='function'?!chance():chance&&hash(p.tx*3+dx,p.ty)>chance)continue;
    dput(n,p.x+dx,p.y+dy,{rule:'R2 kit of '+p.kind,own:p,kit:1,cluster:kc,allow:[7],lane:dy<=3||cur.indoor,z:FY(p.ty)+(dy>3?dy-2:-.25),flip:NOFLIP.has(n)?false:dx<0})}}}
// R3 camps: a fire off the road, within sight of what is guarded; bedroll and stores on its far side
function ruleCamp(){camp=null;const tg=props.find(p=>p.kind==='tollgate');if(!tg)return;const ok=(x,y)=>inb(x,y)&&map[y][x]===0&&!DECO.res[y][x]&&!DECO.lane[y][x];
  let f=null;for(let r=2;r<=5&&!f;r++)for(let dy=-3;dy<=3&&!f;dy++){const x=tg.tx-r,y=tg.ty+dy;if(ok(x,y)&&ok(x-1,y)&&ok(x,y-1))f=[x,y]}if(!f)return;
  const fx=TX(f[0]),fy=TY(f[1])+3;if(!dput('spit',fx,fy+3,{rule:'R3 camp fire'}))return;camp={x:fx,y:fy};smokers.push({x:fx,y:fy-2,st:0,thin:1});lamps.push({x:fx,y:fy-2,k:'f',tx:f[0],ty:f[1],r:2});
  dput('bedroll',TX(f[0]-1),FY(f[1])-4,{rule:'R3 camp'});dput('barrel',TX(f[0])+3,FY(f[1]-1)-4,{rule:'R3 camp'});const bc=++DCL;if(dput('bones',fx+13,fy+8,{rule:'R3 camp',cluster:bc}))dput('skull',fx+20,fy+7,{rule:'R3 camp',cluster:bc,flip:false})}
// R4 wall runs (keeps, caves, cellars): stores pushed into the corners of rooms deep enough to walk past them, one cluster per stretch of wall
const WKIT={fort:[['barrel','keg'],['rack'],['crate','sacks'],['straw','bucket'],['bones','skull']],cave:[['barrel','sacks'],['crate','keg'],['straw','bucket']],temple:[['urn','rubble'],['bones','skull'],['candles','urn'],['rubble']],shroom:[['glowcaps'],['bones','skull'],['rubble','glowcaps']]};
function ruleWalls(){const cave=B.biome==='cave'||B.biome==='temple'||cur.dark||cur.id.includes('#');if(!cave||cur.indoor)return;const kit=WKIT[cur.bio]||WKIT.cave,t=tidy();let last=-99,lastY=-1,used=0;
  for(let y=1;y<MH-2;y++){for(let x=1;x<MW-1;x++){if(map[y][x]!==0||map[y-1][x]!==1)continue;
      const corner=map[y][x-1]===1||map[y][x+1]===1,deep=map[y+1][x]===0&&map[y+2]&&map[y+2][x]===0&&map[y+1][x-1]!==1&&map[y+1][x+1]!==1;if(!deep)continue;
      const runEnd=corner||map[y-1][x-1]!==1||map[y-1][x+1]!==1;if(!runEnd&&hash(x*5,y*9)>.18*(1-t))continue;if(y===lastY&&x-last<5)continue;
      const set=kit[(hash(x*7,y*13)*kit.length)|0],dir=map[y][x-1]===1?1:map[y][x+1]===1?-1:hash(x,y)<.5?1:-1,ax=dir>0?x*TW+1:x*TW+TW-1;
      if(dcluster(set,ax,y*TH+10,dir,{rule:'R4 wall run',lean:1,z:y*TH+9})){last=x;lastY=y;used++}}}}
// R5 corners: cobwebs only in the upper inner corners of rooms nobody sweeps, never over a door or exit
function ruleWebs(){if(!(cur.indoor||B.biome==='cave'||B.biome==='temple'||cur.dark||cur.id.includes('#')))return;const p=1-tidy();
  for(let y=1;y<MH;y++)for(let x=1;x<MW-1;x++){if(map[y][x]===1||map[y-1][x]!==1)continue;const L=map[y][x-1]===1,R=map[y][x+1]===1;if(!L&&!R)continue;if(DECO.res[y][x]===2||DECO.res[y][x]===3)continue;
    if(hash(x*3+1,y*3+1)>p)continue;dput('cobweb',L?x*TW+5:x*TW+TW-5,y*TH-3,{rule:'R5 corner web',wall:1,z:y*TH-1,flip:!L})}}
// R6 wood edges: stumps where people cut near their roads, fallen logs deeper along the woods, mossy rocks near water; spaced well apart
function ruleWoodEdge(){if(!(B.biome==='village'||B.biome==='blossom'||B.biome==='shroom')||cur.indoor)return;const c=[];
  for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(map[y][x]||DECO.res[y][x]||DECO.lane[y][x]||ter[y][x])continue;const nt=(map[y-1][x]===2)*2+(map[y][x-1]===2)+(map[y][x+1]===2);if(!nt)continue;if(fprops.some(p=>p.tx===x&&p.ty===y))continue;
    c.push([x,y,nt+hash(x*19+7,y*23+3)*1.5])}
  c.sort((a,b)=>b[2]-a[2]);const budget=Math.max(1,Math.round(c.length/12*(1.25-tidy()))),got=[];
  for(const[x,y]of c){if(got.length>=budget)break;if(got.some(g=>Math.hypot(g[0]-x,g[1]-y)<7))continue;
    const k=DECO.laneD[y][x]<=3?'stump':DECO.waterD[y][x]<=4?'rock':'log',hx=hash(x,y*3);if(got.length&&got[got.length-1][2]===k&&k!=='log'&&hx<.5)continue;
    if(dput(k,TX(x)+((hx*8)|0)-4,FY(y)-5,{rule:'R6 wood edge',z:FY(y)-7}))got.push([x,y,k])}}
// R7 authored places (washing lines, the chopping block, the scarecrow, rooms): written by hand, still checked
const NUDGE=[0,-4,4,-8,8,-12,12];
function dnudge(n,x,y,o){for(const d of NUDGE){const before=DECO.log.length;if(dput(n,x+d,y,o)){DECO.log.length=before;return d===0?true:d}}DECO.log.length=DECO.log.length-NUDGE.length+1;return false}
function ruleAuthored(){const cfg=LIVED[cur.id]||{};
  for(const l of cfg.lines||[]){let x0=TX(l[0])-4,x1=TX(l[2])+4;const y=FY(l[1])-3,o={rule:'R7 washing line',ghost:1};let a=dnudge('post',x0,y,o);if(!a)continue;if(a!==true)x0+=a;let c=dnudge('post',x1,y,o);if(!c){DECO.occ.pop();continue}if(c!==true)x1+=c;lines.push({x0,x1,y,seed:l[0]*7+l[1],z:FY(l[1])-4})}
  for(const s of cfg.stuff||[])dnudge(s[2],TX(s[0]),FY(s[1])-3,{rule:'R7 yard',z:FY(s[1])-5,extra:s[2]==='scare'?{sway:.4,ph:s[0]}:{}});
  const IN=INDOOR[cur.id];if(!IN)return;const anch={};for(const[x,y,k,dx,dy]of IN.stuff||[]){const id=anch[x+','+y]=anch[x+','+y]||++DCL;dnudge(k,TX(x)+(dx||0),FY(y)-8+(dy||0),{rule:'R7 room',lean:1,room:1,cluster:id,allow:[7],lane:k!=='dog',z:FY(y)-9+(dy||0)})}
  if(IN.mice){const[x,y]=IN.mice;if(dput('mousehole',TX(x),y*TH+6,{rule:'R7 mouse hole',wall:1,z:y*TH-1}))mice.push({hx:TX(x),y:y*TH+9,x:TX(x),t:4+fr()*6,vx:0,on:0})}}
function decorPlace(){DCL=0;decorModel();ruleAuthored();ruleKits();ruleBuildings();ruleCamp();ruleWalls();ruleWoodEdge();ruleWebs();ruleGrowth()}
// R9 growth: a place may give ground over to plants (its `grow` list: [mix, x, y, w, h, how thick]). They seed themselves in drifts of one kind.
// They come last, so they fill in round everything else, and people's feet keep the lanes, doorways and paths bare (G1-G3).
// Drifts are meant to be many and alike, so G4 (spacing) and G5 (how many groups) do not count them: the mix's own thickness does.
function ruleGrowth(){if(cur.grow)kgGrow(cur.grow,hashStr(cur.id))}

// ---------- checking: everything placed must have come through a rule, and still pass them ----------
function decorAudit(){const out={map:cur.id,placed:clutter.length,unruled:clutter.filter(c=>!c.dp).length,rejected:{},violations:[]};
  for(const l of DECO.log)out.rejected[l.why]=(out.rejected[l.why]||0)+1;
  const items=DECO.occ.filter(q=>!q.base);for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],b=items[j];if(a.cluster&&a.cluster===b.cluster)continue;if(a.k==='cobweb'||b.k==='cobweb'||a.k==='mousehole'||b.k==='mousehole')continue;
    if(a.x0<b.x1&&a.x1>b.x0&&a.y0<b.y1&&a.y1>b.y0)out.violations.push('overlap '+a.k+'/'+b.k)}
  return out}
// ?decor in the address shows the model: lanes blue, reserved red, footprints green, refusals as red crosses
let DECOR_DEBUG=typeof location!=='undefined'&&/[?&]decor/.test(location.search);
function decorDebugDraw(){if(!DECOR_DEBUG||!DECO.res)return;ctx.globalAlpha=.22;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(DECO.lane[y][x]){ctx.fillStyle='#3a7aff';ctx.fillRect(x*TW,y*TH,TW,TH)}if(DECO.res[y][x]){ctx.fillStyle='#ff3a3a';ctx.fillRect(x*TW+2,y*TH+2,TW-4,TH-4)}}
  ctx.globalAlpha=1;ctx.lineWidth=1;for(const q of DECO.occ){ctx.strokeStyle=q.base?'rgba(255,255,255,.5)':'#4aff6a';ctx.strokeRect(Math.round(q.x0)+.5,Math.round(q.y0)+.5,Math.max(1,q.x1-q.x0),Math.max(1,q.y1-q.y0))}
  ctx.strokeStyle='#ff3030';for(const l of DECO.log){ctx.beginPath();ctx.moveTo(l.x-2,l.y-2);ctx.lineTo(l.x+2,l.y+2);ctx.moveTo(l.x+2,l.y-2);ctx.lineTo(l.x-2,l.y+2);ctx.stroke()}}

// R8 trees: what hangs on a tree says why it is there. Bird boxes are put up by people, so only near homes;
// nests and owls want quiet, so only away from the lanes; fungus and ivy want damp, so near water or deep in the wood;
// a sawn-off branch is where someone cleared the way, so beside a lane. One thing per trunk, so no tree is a catalogue.
function treeCharacter(){const shroom=B.biome==='shroom',village=B.biome==='village'||cur.id==='town',LD=DECO.laneD,WD=DECO.waterD,HD=DECO.homeD;
  const dens=t=>trees.filter(u=>Math.abs(u.tx-t.tx)<=2&&Math.abs(u.ty-t.ty)<=2).length-1,far=(list,t,d)=>list.every(u=>Math.hypot(u.tx-t.tx,u.ty-t.ty)>=d);
  const boxes=[],nests=[],owlsT=[];DECO.trees={};const note=k=>DECO.trees[k]=(DECO.trees[k]||0)+1;
  const order=[...trees].sort((a,b)=>hash(a.tx*13+5,a.ty*17+9)-hash(b.tx*13+5,b.ty*17+9));
  for(const t of order){t.acc=null;const ti=treeInfo(t.raw||t.img);if(!ti)continue;const h=hash(t.tx*13+5,t.ty*17+9),open=inb(t.tx,t.ty+1)&&map[t.ty+1][t.tx]!==2&&map[t.ty+1][t.tx]!==1,
      R=rng(((t.tx*73856093)^(t.ty*19349663))>>>0),side=R()<.5?-1:1,L=ti.h-ti.tt,a=[],ld=LD[t.ty][t.tx],wd=WD[t.ty][t.tx],hd=HD[t.ty][t.tx],dn=dens(t),damp=wd<=3,deep=dn>=5;
    if(open&&L>=6){
      if(shroom){if((damp||deep)&&h<.35){a.push({k:'glowcap',x:ti.tc+side*(ti.hw+3),y:ti.h-2-((R()*L*.5)|0),f:side>0,glow:1});note('glowcap: damp or deep')}}
      else if(village&&hd<=6&&ld>=1&&boxes.length<3&&far(boxes,t,5)&&h<.6){a.push({k:'birdbox',x:ti.tc,y:ti.tt+((L*.55)|0)+4});boxes.push(t);note('birdbox: near a home')}
      else if(ld>=3&&dn>=4&&h<.22&&far(owlsT,t,6)){a.push({k:'knot',x:ti.tc+side,y:ti.tt+Math.max(5,(L*.5)|0),owl:ld>=4});owlsT.push(t);note('knot: quiet dense wood')}
      else if((damp||deep)&&h<.3){a.push(damp&&R()<.6?{k:'ivyT',x:ti.tc,y:ti.h-1}:{k:'fungus',x:ti.tc+side*(ti.hw+3),y:ti.h-2-((R()*L*.5)|0),f:side>0});note('ivy/fungus: damp or deep')}
      else if(ld<=1&&h<.12){a.push({k:'stub',x:ti.tc+side*(ti.hw+3),y:ti.tt+((L*.35)|0)+3,f:side<0});note('stub: cut back from a lane')}}
    if(shroom&&open&&(damp||dn>=3)&&hash(t.tx*3,t.ty*5)<.35)a.push({k:'glowcap',x:ti.tc-side*(ti.hw+3),y:ti.h-1,f:side<0,glow:1});
    if(!shroom&&ld>=3&&nests.length<4&&far(nests,t,6)&&hash(t.tx*5,t.ty*11)<.12){a.push({k:'nest',x:ti.tc+side*4,y:ti.tt+3});nests.push(t);note('nest: away from lanes')}
    if(a.length)t.acc=a}
  // one rope swing in a village: the tree nearest a home with open, unreserved ground under its branch
  if(village){let best=null,bd=1e9;for(const t of trees){if((t.raw||t.img).plain||t.tx<2||t.tx>MW-3||t.ty<4||t.ty>MH-5)continue;let ok=true;for(const[dx,dy]of[[0,1],[0,2],[1,1],[1,2]]){const x=t.tx+dx,y=t.ty+dy;if(!inb(x,y)||map[y][x]!==0||DECO.res[y][x]||DECO.lane[y][x])ok=false}
      if(!ok||map[t.ty][t.tx+1]===4)continue;const d=HD[t.ty+1][t.tx];if(d<=6&&d<bd){bd=d;best=t}}
    if(best){const ti=treeInfo(best.raw||best.img);if(ti){(best.acc=best.acc||[]).push({k:'swing',x:ti.tc+7,y:ti.tt+1,len:Math.max(10,ti.h-ti.tt+3)});note('swing: by a home')}}}}
