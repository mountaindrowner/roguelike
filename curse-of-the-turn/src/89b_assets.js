// ================= lived in, part two: trees with character, props that belong where they stand, caves and keeps people use, rooms people sit in =================

// ---------- small sprites ----------
const WEB='rgba(226,226,236,.5)';
const LVA={
  fungus:mk(6,4,({R,P})=>{R(0,0,5,1,'#e0bc7a');R(0,1,5,1,'#8a6a3a');R(2,2,4,1,'#d0a868');R(2,3,4,1,'#7a5a30');P(0,0,'#f0d8a0')}),
  glowcap:mk(6,5,({R,P})=>{R(4,2,1,3,'#d8ccb8');R(1,3,1,2,'#d8ccb8');R(3,1,3,1,'#7ae0e8');R(0,2,3,1,'#c070ff');P(4,1,'#e8ffff');P(1,2,'#f0d8ff')}),
  ivyT:mk(7,15,({P})=>{const L=['#2e5a22','#4a7a30','#6ea842','#3a6a2a'];let x=3;for(let y=14;y>=0;y--){P(x,y,'#2a4a1e');if(y%2){P(x-1,y,L[y%4]);P(x+1,y-1,L[(y+1)%4])}if(y%5===0){P(x-2,y,L[2]);P(x+2,y+1,L[0])}if(y%4===0)x+=y%8?1:-1}},false),
  knot:mk(4,5,({R,P})=>{R(0,0,4,5,'#4a3020');R(1,1,2,3,'#120c08');P(1,0,'#7c5636');P(2,0,'#7c5636')},false),
  stub:mk(6,3,({R,P})=>{R(0,1,5,1,K.w1);R(0,0,3,1,K.w1);P(5,0,K.w1);P(0,2,K.w0);P(2,1,K.w2)}),
  nest:mk(9,4,({R,P})=>{R(0,1,9,3,'#7c5636');R(1,0,7,1,'#a07446');for(let x=0;x<9;x+=2)P(x,2,'#5c3e28');P(3,0,'#8ac8f8');P(5,0,'#b8dcf8');P(1,3,'#c49a64');P(7,1,'#c49a64')}),
  birdbox:mk(6,8,({R,P})=>{R(0,2,6,6,K.w3);R(0,2,6,1,K.w4);R(0,0,6,2,K.r1);R(1,0,4,1,K.r2);P(2,4,K.o);P(3,4,K.o);P(2,5,K.o);P(3,5,K.o);R(2,7,2,1,K.w1)}),
  flowers:mk(7,6,({R,P})=>{R(3,2,1,4,K.g0);P(2,3,K.g1);P(4,3,K.g1);P(1,4,K.g1);P(5,4,K.g1);P(1,1,'#e85a6a');P(3,0,'#f0c848');P(5,1,'#f0a0d0');P(2,1,'#fff4f8');P(4,2,'#8a9af8');P(3,4,K.r2)}),
  candles:[0,1].map(f=>mk(8,7,({R,P})=>{R(0,3,2,4,K.b1);R(3,1,2,6,K.b1);R(6,4,2,3,K.b1);P(0,3,'#fff8e8');P(3,1,'#fff8e8');P(6,4,'#fff8e8');R(0,6,8,1,K.b0);
    P(f,2,K.f2);P(3+(1-f),0,K.f2);P(6+f,3,K.f3)})),
  bowl:mk(6,3,({R,P})=>{R(0,1,6,2,K.w2);R(1,0,4,1,K.y1);P(2,0,K.y2);P(4,0,K.y0);R(0,2,6,1,K.w1)}),
  cairn:mk(7,8,({R,P})=>{R(0,6,7,2,K.s1);R(1,4,5,2,K.s2);R(2,2,3,2,K.s1);R(2,0,3,2,K.s3);P(1,6,K.s2);P(2,4,K.s3);P(3,2,K.s2);P(0,7,K.g1);P(5,5,K.g1)}),
  rubble:mk(10,4,({R,P})=>{R(0,2,4,2,K.s1);R(5,1,4,3,K.s2);R(3,3,2,1,K.s0);P(6,1,K.s3);P(1,2,K.s2);P(9,3,K.s1)}),
  sackw:mk(6,8,({R,P})=>{R(0,2,6,6,'#e8e0d0');R(1,1,4,1,'#e8e0d0');R(2,0,2,1,'#d8ccb0');P(2,1,K.w1);R(0,6,6,2,'#c8bca8');P(2,4,'#b8ac98');P(3,4,'#b8ac98')}),
  glowcaps:mk(8,5,({R,P})=>{R(1,3,1,2,'#d8ccb8');R(4,2,1,3,'#d8ccb8');R(6,3,1,2,'#d8ccb8');R(0,2,3,1,'#7ae0e8');R(3,1,3,1,'#c070ff');R(5,2,3,1,'#7ae0e8');P(1,2,'#e8ffff');P(4,1,'#f0d8ff')}),
  logbasket:mk(10,8,({R,P})=>{R(0,3,10,5,K.t1);R(0,3,10,1,K.t2);for(let x=1;x<10;x+=2)R(x,4,1,4,K.t0);const lg=(x,y)=>{R(x,y,3,3,K.w1);P(x+1,y+1,K.w4)};lg(1,1);lg(4,0);lg(6,1)}),
  stool:mk(6,5,({R})=>{R(0,0,6,2,K.w3);R(0,0,6,1,K.w4);R(1,2,1,3,K.w1);R(4,2,1,3,K.w1)}),
  boots:mk(7,5,({R,P})=>{R(0,0,2,4,K.w1);R(0,3,3,2,K.w1);R(4,0,2,4,K.w0);R(4,3,3,2,K.w0);P(0,0,K.w2);P(4,0,K.w1)}),
  rack:mk(12,14,({R,P})=>{R(0,4,1,10,K.w1);R(11,4,1,10,K.w1);R(0,6,12,1,K.w2);R(0,11,12,1,K.w2);for(const x of[3,6,9]){R(x,2,1,12,K.w3);R(x,0,1,2,K.s3)}R(1,7,3,4,K.r1);P(2,8,K.t2)}),
  bones:mk(8,4,({R,P})=>{R(1,1,5,1,K.b1);P(0,0,K.b1);P(0,2,K.b1);P(6,0,K.b1);P(6,2,K.b1);R(3,3,4,1,K.b0);P(2,3,K.b0)}),
  straw:mk(12,3,({R,P})=>{R(1,1,10,2,K.t1);R(3,0,6,1,K.t2);P(0,2,K.t2);P(11,2,K.t0);P(5,1,K.t3);P(8,2,K.t0)},false),
  urn:mk(6,8,({R,P})=>{R(1,2,4,6,K.r1);R(0,3,6,4,K.r1);R(2,0,2,2,K.r1);R(1,0,4,1,K.r2);R(1,3,1,3,K.r2);R(1,5,4,1,K.t1);P(4,6,K.r0)}),
  bedroll:mk(14,5,({R,P})=>{R(0,1,12,4,'#6a5a8e');R(0,1,12,1,'#8a7ab0');R(11,0,3,5,'#5a4a78');P(12,2,'#3a2e52');R(4,1,1,4,K.w1);R(8,1,1,4,K.w1)}),
  spit:mk(12,10,({R,P})=>{R(1,2,1,8,K.w1);R(10,2,1,8,K.w1);P(0,1,K.w1);P(2,1,K.w1);P(9,1,K.w1);P(11,1,K.w1);R(0,2,12,1,K.w2);R(5,3,1,1,K.s1);R(4,4,4,3,K.s0);R(4,4,4,1,K.s1);P(5,5,K.s1)}),
  cobweb:mk(9,9,({P,L})=>{L(0,0,8,8,WEB);L(0,0,8,3,WEB);L(0,0,3,8,WEB);for(const r of[3,6])for(let a=0;a<=8;a++){const t=a/8*Math.PI/2;P(Math.round(Math.cos(t)*r),Math.round(Math.sin(t)*r),WEB)}},false),
  window:[0,1].map(n=>mk(12,10,({R,P})=>{R(0,0,12,10,K.w1);R(1,1,10,7,n?'#1e2840':'#8ab8d8');if(!n){P(2,2,'#e8f8ff');P(3,2,'#e8f8ff');P(2,3,'#e8f8ff');P(8,5,'#c8e8ff')}else{P(3,3,'#c8d8ff');P(8,2,'#8a98c8')}R(5,1,2,7,K.w1);R(1,4,10,1,K.w1);R(0,8,12,2,K.w3);R(0,8,12,1,K.w4)})),
  dog:[0,1].map(f=>mk(13,7,({R,P})=>{const c='#a07446',d='#7c5636';R(1,3,10,4,c);R(2,2-f,7,1+f,c);R(9,2,4,4,c);R(10,1,2,2,d);P(11,4,K.o);P(12,5,K.o);R(0,4,2,2,'#c49a64');R(2,6,8,1,d);R(4,3,3,1,'#c49a64')})),
  mouse:mk(5,3,({R,P})=>{R(1,0,3,2,'#8a8490');P(4,1,'#8a8490');P(3,0,'#e8a4b8');P(4,0,K.o);R(0,2,2,1,'#c8a0a0')},false),
  mousehole:mk(5,4,({R})=>{R(1,0,3,1,'#120c08');R(0,1,5,3,'#120c08')},false),
  keg2:mk(11,12,({R,P})=>{const k=(x,y)=>{R(x,y+1,9,4,K.w2);R(x+1,y,7,6,K.w2);R(x+2,y,1,6,K.s1);R(x+6,y,1,6,K.s1);R(x+1,y+1,7,1,K.w3);P(x+4,y+3,K.w0)};k(0,6);k(1,0)})
};

// ---------- trees: each one gets a little character, hung on it so it sways with it ----------
const TINFO=new WeakMap();
function treeInfo(img){if(TINFO.has(img))return TINFO.get(img);const w=img.width,h=img.height,d=img.getContext('2d').getImageData(0,0,w,h).data;
  const bark=(x,y)=>{const i=(y*w+x)*4;if(d[i+3]<=20)return false;const s=d[i]+d[i+1]+d[i+2];return s>110&&(s>520||d[i]>d[i+1]&&d[i]>d[i+2]+10)};
  const y=h-4;let best=null;for(let x=0;x<w;x++){if(!bark(x,y))continue;let x1=x;while(x1+1<w&&bark(x1+1,y))x1++;const c=(x+x1)/2;if(!best||Math.abs(c-w/2)<Math.abs(best[0]-w/2))best=[c,(x1-x+1)/2];x=x1}
  let o=null;if(best){const tc=Math.round(best[0]);let yy=y;while(yy>2&&bark(tc,yy-1))yy--;o={w,h,tc,hw:Math.max(1,Math.round(best[1])),tt:yy}}
  TINFO.set(img,o);return o}
let owls=[];
function treeCharacter(){const shroom=B.biome==='shroom',village=B.biome==='village'||cur.id==='town';
  for(const t of trees){t.acc=null;const ti=treeInfo(t.raw||t.img);if(!ti)continue;const h=hash(t.tx*13+5,t.ty*17+9),open=inb(t.tx,t.ty+1)&&map[t.ty+1][t.tx]!==2,R=rng(((t.tx*73856093)^(t.ty*19349663))>>>0),side=R()<.5?-1:1,L=ti.h-ti.tt,a=[];
    if(open&&L>=6){
      if(h<.1)a.push({k:shroom?'glowcap':'fungus',x:ti.tc+side*(ti.hw+3),y:ti.h-2-((R()*L*.5)|0),f:side>0,glow:shroom});
      else if(h<.17&&!shroom)a.push({k:'ivyT',x:ti.tc,y:ti.h-1});
      else if(h<.21&&!shroom)a.push({k:'knot',x:ti.tc+side,y:ti.tt+Math.max(5,(L*.5)|0),owl:hash(t.tx,t.ty*3)<.6});
      else if(h<.27&&!shroom)a.push({k:'stub',x:ti.tc+side*(ti.hw+3),y:ti.tt+((L*.35)|0)+3,f:side<0});
      else if(h<.31&&village)a.push({k:'birdbox',x:ti.tc,y:ti.tt+((L*.55)|0)+4});
      if(shroom&&hash(t.tx*3,t.ty*5)<.3)a.push({k:'glowcap',x:ti.tc-side*(ti.hw+3),y:ti.h-1,f:side<0,glow:1})}
    if(!shroom&&hash(t.tx*5,t.ty*11)<.05)a.push({k:'nest',x:ti.tc+side*4,y:ti.tt+3});
    if(a.length)t.acc=a}
  // one rope swing in town, on the tree nearest the houses with open ground under it
  if(cur.id==='town'){let best=null,bd=1e9;for(const t of trees){if(t.tx<2||t.tx>MW-3||t.ty<4||t.ty>MH-5||!inb(t.tx+1,t.ty+1)||map[t.ty+1][t.tx]!==0||map[t.ty+2][t.tx]!==0||map[t.ty+1][t.tx+1]!==0||map[t.ty+2][t.tx+1]!==0||map[t.ty][t.tx+1]===4)continue;const d=Math.hypot(t.tx-12,t.ty-18);if(d<bd){bd=d;best=t}}
    if(best){const ti=treeInfo(best.raw||best.img);if(ti)(best.acc=best.acc||[]).push({k:'swing',x:ti.tc+7,y:ti.tt+1,len:Math.max(10,ti.h-ti.tt+3)})}}}
function drawTreeAcc(t){const im=t.img,w=im.width,h=im.height,x0=Math.round(t.x-w/2),y0=Math.round(t.y-h);let q=0;if(B.sway){const s=Math.sin(T*1.4+t.ph)*B.sway*wind();q=Math.max(-14,Math.min(14,Math.round(s*2)))}
  for(const a of t.acc){const off=Math.round(q/2*Math.pow(Math.max(0,h-a.y)/h,1.6)),X=x0+a.x+off,Y=y0+a.y;
    if(a.k==='swing'){const sw=Math.sin(T*1.3+t.ph)*2.2*wind(),bx=X+Math.round(sw),by=Y+a.len;ctx.fillStyle='#c8b890';for(let k=0;k<a.len;k++){const xx=X+Math.round(sw*k/a.len);ctx.fillRect(xx,Y+k,1,1);ctx.fillRect(xx+6,Y+k,1,1)}
      ctx.fillStyle=K.o;ctx.fillRect(bx-1,by,9,3);ctx.fillStyle=K.w3;ctx.fillRect(bx,by,7,1);ctx.fillStyle=K.w1;ctx.fillRect(bx,by+1,7,1);continue}
    blit(LVA[a.k],X,Y,a.f);if(a.owl&&1-ambient()>.45&&((T*.6+t.ph)%5)>.15)owls.push([X,Y-3]);if(a.glow)glowAt.push([X,Y-3,'140,230,255',.5])}}

// ---------- props: weathered, rooted, and given the things people leave by them ----------
Object.assign(PKIND,{shrine:{eave:8,str:.8,ivy:1},stone:{eave:99,str:1.25},bell:{eave:99,str:.6},sealdoor:{eave:0,str:.9,ivy:1},tollgate:{eave:0,str:.7},tollinggate:{eave:0,str:.8},torch:{eave:0,str:.5},lamp:{eave:0,str:.45}});
const LV_PW={shrine:[0,6,15,6,.9],bell:[0,4,9,4,.75],stone:[0,2,12,5,.35],sealdoor:[0,5,13,6,.75],tollgate:[0,3,15,7,.9],tollinggate:[0,3,15,7,.85],barricade:[0,3,13,5,.6],torch:[0,2,11,5,.7],shroomP:[0,2,12,5,.4]};
const FOOTK=new Set(['stone','shrine','bell','sealdoor','tollgate','tollinggate','barricade','well','clocktower','mill','totem','sign','board','lamp','cart','stall','shroomP','rotcap']);
const KITS={shrine:[[-12,1,'flowers'],[11,1,'candles'],[0,3,'bowl',2]],bell:[[-8,1,'flowers']],sealdoor:[[-12,1,'rubble'],[11,1,'rubble']],mill:[[-15,1,'sacks'],[14,1,'sackw'],[18,1,'sackw']],
  cart:[[19,1,'sacks']],shroomP:[[-11,1,'glowcaps'],[10,1,'glowcaps']],hearth:[[-16,1,'logbasket'],[0,6,'rubble',3]],table:[[-7,6,'stool',4],[7,6,'stool',4]],bed:[[8,4,'boots',3]],shelf:[[14,1,'broom']]};
let glowAt=[],smokers=[],mice=[],shafts=[];
function kitSpr(k){return LVA[k]||LVS[k]||(k==='broom'?LVS.broom:null)}
function addC(img,x,y,z,o){if(img)clutter.push(Object.assign({img,x,y,z},o||{}))}
function assetsInit(){smokers=[];mice=[];shafts=[];glowAt=[];owls=[];treeCharacter();
  for(const p of props){const im=frameOf(p.img,0);if(FOOTK.has(p.kind)&&im&&!cur.indoor&&B.floor!=='planks')p.foot=footStrip(Math.max(8,im.width-4),((hash(p.tx,p.ty)*991)|0)+3,p.kind==='mill'||p.kind==='sealdoor'||p.kind==='shrine'?'door':'nogap');
    const kit=KITS[p.kind];if(kit)for(const[dx,dy,s,dz]of kit){if(p.kind==='hearth'&&s==='rubble')continue;const img=kitSpr(s);addC(Array.isArray(img)&&s!=='candles'?img[0]:img,p.x+dx,p.y+dy,FY(p.ty)+(dz!=null?dz:-.25),{flip:dx<0&&s==='stool'?false:hash(p.tx+dx,p.ty)<.5&&s!=='flowers',fps:s==='candles'?3:0})}
    if(p.kind==='stone'&&hash(p.tx*3,p.ty)<.5)addC(LVA.cairn,p.x+13,p.y,FY(p.ty)-.25);
    if(p.kind==='torch'&&hash(p.tx,p.ty*7)<.5)addC(LVS.wood,p.x+14,p.y+1,FY(p.ty)-.25);
    if(p.kind==='shroomP'||p.kind==='lamp'&&B.biome==='shroom')glowAt.push([p.x,p.y-2,'120,220,240',.35,1])}
  for(const c of clutter)if(c.img===LVA.glowcaps)c.glow='140,230,255';
  // a bandit fire by the toll gate, still smouldering
  const tg=props.find(p=>p.kind==='tollgate');if(tg){const free=(x,y)=>inb(x,y)&&map[y][x]===0&&!pathTiles.some(q=>q[0]===x&&q[1]===y)&&!itemAt(x,y)&&!mons.some(m=>m.x===x&&m.y===y)&&!exits.some(e=>e.x===x&&e.y===y);
    let f=null;for(let r=2;r<=4&&!f;r++)for(let dy=-3;dy<=3&&!f;dy++){const x=tg.tx-r,y=tg.ty+dy;if(free(x,y)&&free(x-1,y)&&free(x,y-1))f=[x,y]}
    if(f){const fx=TX(f[0]),fy=TY(f[1])+3;camp={x:fx,y:fy};addC(LVA.spit,fx,fy+3,FY(f[1])-3);smokers.push({x:fx,y:fy-2,st:0,thin:1});lamps.push({x:fx,y:fy-2,k:'f',tx:f[0],ty:f[1],r:2});
      addC(LVA.bedroll,TX(f[0]-1),FY(f[1])-5,FY(f[1])-6);addC(LVS.barrel,TX(f[0])+2,FY(f[1]-1)-4,FY(f[1]-1)-5);addC(LVA.bones,fx+12,fy+8,FY(f[1])-2)}}
  else camp=null;
  // stone places people have lived in: their walls gather barrels, racks, bones, straw and webs
  const cave=B.biome==='cave'||B.biome==='temple'||cur.dark||cur.id.includes('#');
  if(cave&&!cur.indoor){const KIT={fort:['barrel','crate','sacks','rack','bones','straw','keg','bucket','rack'],cave:['barrel','sacks','crate','keg','bones','straw','bucket'],temple:['rubble','bones','urn','candles','rubble'],shroom:['glowcaps','bones','rubble','glowcaps']}[cur.bio]||['rubble','bones','straw'];
    const isP=new Set(pathTiles.map(p=>p[0]+','+p[1]));
    for(let y=1;y<MH;y++)for(let x=1;x<MW-1;x++){if(map[y][x]!==0||map[y-1][x]!==1||isP.has(x+','+y)||itemAt(x,y)||exits.some(e=>e.x===x&&e.y===y)||props.some(p=>p.tx===x&&p.ty===y)||mons.some(m=>m.x===x&&m.y===y)||npcs.some(n=>n.x===x&&n.y===y))continue;
      const h=hash(x*29+3,y*31+7);if(h<(cur.bio==='fort'?.24:.12)){const k=KIT[(hash(x*7,y*13)*KIT.length)|0],img=kitSpr(k);addC(Array.isArray(img)?img:img,TX(x)+((hash(x,y*5)*12)|0)-6,y*TH+10,y*TH+9,{flip:hash(y,x)<.5,fps:k==='candles'?3:0,glow:k==='glowcaps'?'140,230,255':null})}
      if((map[y][x-1]===1||map[y][x+1]===1)&&hash(x*3+1,y*3+1)<.45)addC(LVA.cobweb,map[y][x-1]===1?x*TW+5:x*TW+TW-5,y*TH-3,y*TH-1,{flip:map[y][x-1]!==1})}}
  // rooms
  const IN=INDOOR[cur.id];if(IN){for(const[x,y]of IN.windows||[]){addC(LVA.window,TX(x),y*TH+1,y*TH-1,{win:1});shafts.push({x:TX(x),y:y*TH-3})}
    for(const[x,y,k,dx,dy]of IN.stuff||[]){const img=kitSpr(k);addC(img,TX(x)+(dx||0),FY(y)-8+(dy||0),FY(y)-9+(dy||0),{fps:k==='dog'?.5:0,dog:k==='dog'})}
    if(IN.mice){const[x,y]=IN.mice;addC(LVA.mousehole,TX(x),y*TH+6,y*TH-1);mice.push({hx:TX(x),y:y*TH+9,x:TX(x),t:4+fr()*6,vx:0,on:0})}
    for(let y=1;y<MH;y++)for(let x=1;x<MW-1;x++)if(map[y][x]!==1&&map[y-1][x]===1&&(map[y][x-1]===1||map[y][x+1]===1))addC(LVA.cobweb,map[y][x-1]===1?x*TW+5:x*TW+TW-5,y*TH-3,y*TH-1,{flip:map[y][x-1]!==1})}}
let camp=null;
const INDOOR={hall:{rugs:[[7,3,2,7,'#8e2e2a','#d8a030']],windows:[[5,2],[10,2]],lanes:[[7.5,10,7.5,3],[7.5,6,2.5,5],[7.5,6,13,5]],
    stuff:[[2,5,'dog',4,-1],[13,9,'barrel',-4,2],[13,9,'keg',6,3],[1,9,'barrel',6,2]]},
  inn:{rugs:[[13,4,4,3,'#3a5a3a','#c8a060']],windows:[[3,2],[9,2]],lanes:[[8.5,10,8.5,6],[8.5,6,16,3],[8.5,6,3,4]],
    stuff:[[10,2,'keg',0,-7],[10,2,'keg',2,-12],[11,2,'barrel',0,-7],[11,2,'sacks',8,-6]],mice:[8,2]}};

// ---------- the ground under all of it (called after bakeLived) ----------
function bakeAssets(g){const W=MW*TW,H=MH*TH,R=rng(hashStr(cur.id)+313);
  const ring=(cx,cy,rx,ry,fn)=>{const id=g.getImageData(Math.max(0,cx-rx-3)|0,Math.max(0,cy-ry-3)|0,rx*2+6|0,ry*2+6|0),d=id.data,w=id.width,ox=Math.max(0,cx-rx-3)|0,oy=Math.max(0,cy-ry-3)|0;
    for(let y=0;y<id.height;y++)for(let x=0;x<w;x++){const X=ox+x,Y=oy+y,e=((X-cx)/rx)**2+((Y-cy)/ry)**2+(hash(X>>1,Y>>1)-.5)*.5;if(e<1)fn(d,(y*w+x)*4,e,X,Y)}g.putImageData(id,ox,oy)};
  for(const p of props){
    if(p.kind==='rotcap')ring(p.x,p.y-1,30,14,(d,i,e,X,Y)=>{if(e>.75&&BAYER4[(Y&3)*4+(X&3)]+.5<(e-.75)*4)return;const l=(d[i]+d[i+1]+d[i+2])/3;d[i]=d[i]*.25+l*.75;d[i+1]=d[i+1]*.25+l*.75;d[i+2]=d[i+2]*.25+l*.8+6});
    if(p.kind==='torch'){ring(p.x,p.y,12,5,(d,i,e)=>{const k=.55+e*.45;d[i]*=k;d[i+1]*=k;d[i+2]*=k});for(let k=0;k<14;k++){const a=R()*6.283,r=3+R()*10;g.fillStyle=R()<.2?K.f1:R()<.5?'#6a6460':'#2a2420';g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y+Math.sin(a)*r*.42),1,1)}}
    if(p.kind==='mill'){for(let k=0;k<60;k++){const a=R()*6.283,r=Math.sqrt(R())*16;g.fillStyle=R()<.6?'rgba(240,236,224,.8)':'rgba(220,214,200,.6)';g.fillRect(Math.round(p.x+Math.cos(a)*r*1.3),Math.round(p.y+5+Math.sin(a)*r*.4),1,1)}}
    if(p.kind==='shroomP'||p.kind==='lamp'&&B.biome==='shroom')for(let k=0;k<10;k++){const a=R()*6.283,r=6+R()*10;g.fillStyle=R()<.5?'#7ae0e8':'#c070ff';g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y+1+Math.sin(a)*r*.4),1,1)}
    if(p.kind==='shrine')for(let k=0;k<18;k++){g.fillStyle=k%2?'#f8cad6':'#e8a4b8';g.fillRect(Math.round(p.x+(R()-.5)*30),Math.round(p.y+2+R()*8),1,1)}}
  if(camp){ring(camp.x,camp.y+3,10,5,(d,i,e)=>{const k=.35+e*.5;d[i]=d[i]*k+20*(1-e);d[i+1]=d[i+1]*k+18*(1-e);d[i+2]=d[i+2]*k+16*(1-e)});
    for(let k=0;k<9;k++){const a=k/9*6.283,x=Math.round(camp.x+Math.cos(a)*8),y=Math.round(camp.y+3+Math.sin(a)*4);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-1,y+1,3,1);g.fillStyle=K.s2;g.fillRect(x-1,y,3,2);g.fillStyle=K.s3;g.fillRect(x-1,y,1,1)}
    g.fillStyle='#8a8480';for(let k=0;k<14;k++)g.fillRect(Math.round(camp.x+(R()-.5)*10),Math.round(camp.y+3+(R()-.5)*4),1,1);g.fillStyle='#1c1410';g.fillRect(camp.x-4,camp.y+2,8,2);g.fillStyle=K.f1;g.fillRect(camp.x-1,camp.y+2,2,1);g.fillStyle=K.f0;g.fillRect(camp.x+2,camp.y+3,1,1)}
  // puddles and spills where stone floors are walked: forts and caves
  if(B.biome==='cave'||B.biome==='temple'){const isP=new Set(pathTiles.map(p=>p[0]+','+p[1]));for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(map[y][x]!==0||isP.has(x+','+y))continue;const h=hash(x*41+5,y*43+9);
    if(h<.035){const cx=TX(x)+((hash(x,y)*8)|0)-4,cy=y*TH+10,rx=5+((h*100)|0)%4;ring(cx,cy,rx,2.5,(d,i,e)=>{d[i]=d[i]*.4+18;d[i+1]=d[i+1]*.4+26;d[i+2]=d[i+2]*.4+36});g.fillStyle='rgba(180,200,220,.45)';g.fillRect(cx-rx+2,cy-1,3,1)}
    else if(h<.07&&cur.bio==='fort'){for(let k=0;k<8;k++){g.fillStyle=k%2?K.t1:K.t2;g.fillRect(TX(x)+((hash(k,x*y)*20)|0)-10,y*TH+4+((hash(x,k*3+y)*12)|0),2,1)}}}}}

// ---------- rooms: rugs, floors worn in lanes, ash, ale ----------
function bakeIndoor(g){const IN=INDOOR[cur.id];if(!IN)return;const W=MW*TW,H=MH*TH,R=rng(hashStr(cur.id)+7);
  // lanes: planks polished pale where feet go
  const id=g.getImageData(0,0,W,H),d=id.data,wear=new Float32Array(W*H);
  for(const[x0,y0,x1,y1]of IN.lanes||[]){const ax=x0*TW+12,ay=y0*TH+9,bx=x1*TW+12,by=y1*TH+9,L=Math.hypot(bx-ax,by-ay);for(let s=0;s<L;s+=2){const x=ax+(bx-ax)*s/L,y=ay+(by-ay)*s/L;
    for(let yy=-7;yy<=7;yy++)for(let xx=-11;xx<=11;xx++){const X=Math.round(x+xx),Y=Math.round(y+yy);if(X<0||Y<0||X>=W||Y>=H)continue;const e=(xx/11)**2+(yy/7)**2;if(e<1){const i=Y*W+X;wear[i]=Math.max(wear[i],1-e)}}}}
  for(let i=0;i<W*H;i++){const v=wear[i];if(v<.05)continue;const x=i%W,y=(i/W)|0;if(map[(y/TH)|0][(x/TW)|0]===1)continue;if(v*.8>BAYER4[(y&3)*4+(x&3)]+.5){const j=i*4;d[j]=Math.min(255,d[j]*1.1+8);d[j+1]=Math.min(255,d[j+1]*1.08+6);d[j+2]=d[j+2]*1.04+3}}
  g.putImageData(id,0,0);
  for(const[x,y,w,h,c,b]of IN.rugs||[]){const X=x*TW+3,Y=y*TH+3,Wd=w*TW-6,Hd=h*TH-6;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X+1,Y+2,Wd,Hd);g.fillStyle=c;g.fillRect(X,Y,Wd,Hd);
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X,Y,Wd,2);g.fillRect(X,Y+Hd-2,Wd,2);g.fillRect(X,Y,2,Hd);g.fillRect(X+Wd-2,Y,2,Hd);g.fillStyle=b;g.fillRect(X+3,Y+3,Wd-6,1);g.fillRect(X+3,Y+Hd-4,Wd-6,1);g.fillRect(X+3,Y+3,1,Hd-6);g.fillRect(X+Wd-4,Y+3,1,Hd-6);
    for(let yy=Y+7;yy<Y+Hd-6;yy+=8)for(let xx=X+7;xx<X+Wd-6;xx+=8){g.fillStyle=b;g.fillRect(xx+1,yy,1,1);g.fillRect(xx,yy+1,3,1);g.fillRect(xx+1,yy+2,1,1);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(xx+1,yy+1,1,1)}
    g.fillStyle='#d8ccb0';const fr2=w>=h;for(let k=0;k<(fr2?Hd:Wd);k+=2){if(fr2){g.fillRect(X-2,Y+k,2,1);g.fillRect(X+Wd,Y+k,2,1)}else{g.fillRect(X+k,Y-2,1,2);g.fillRect(X+k,Y+Hd,1,2)}}
    for(let k=0;k<Wd*Hd/30;k++){g.fillStyle='rgba(255,240,220,.07)';g.fillRect(X+4+((R()*(Wd-8))|0),Y+4+((R()*(Hd-8))|0),1,1)}}
  for(const p of props){if(p.kind==='hearth'){for(let k=0;k<30;k++){g.fillStyle=R()<.15?'#3a2a20':R()<.5?'#8a8480':'#5a5450';g.fillRect(Math.round(p.x+(R()-.5)*20),Math.round(p.y+1+R()*7),1,1)}}
    if(p.kind==='table'&&hash(p.tx,p.ty)<.6){g.fillStyle='rgba(40,20,8,.22)';g.beginPath();g.ellipse(p.x+((hash(p.tx*3,p.ty)*10)|0)-5,p.y+3,5,2,0,0,6.283);g.fill()}}
  for(let k=0;k<40;k++){const x=(R()*W)|0,y=(R()*H)|0;if(map[(y/TH)|0][(x/TW)|0]===1)continue;g.fillStyle=R()<.5?'rgba(0,0,0,.18)':'rgba(255,230,180,.1)';g.fillRect(x,y,2+((R()*3)|0),1)}}

// ---------- living bits: campfire smoke, a mouse, light through the windows, glows, owls ----------
function assetsUpdate(dt){const wd=wind();
  for(const s of smokers){s.st-=dt;if(s.st>0)continue;s.st=.5+fr()*.4;if(puffs.length<160)puffs.push({x:s.x+(fr()-.5)*3,y:s.y,vx:(fr()-.5)*2,vy:-5-fr()*2,t:0,life:2.6+fr(),r:1,dark:false,ph:fr()*6});
    if(fr()<.3)amb.push({x:s.x+(fr()-.5)*4,y:s.y,t:0,ph:fr()*6,s:1,vx:(fr()-.5)*6+wd*2,vy:-12-fr()*10,life:.7+fr()*.5,c:fr()<.5?'#ffb040':'#ff6a20',glow:1})}
  for(const m of mice){if(!m.on){m.t-=dt;if(m.t<=0&&!combat){m.on=1;m.dir=fr()<.5?-1:1;m.x=m.hx;m.go=40+fr()*60;m.back=0}continue}
    const near=alive().some(h=>Math.abs(wx(h)-m.x)<26&&Math.abs(wy(h)-m.y)<20);if(near)m.back=1;
    const sp=m.back?70:(Math.sin(T*9)>-.3?34:0);if(!m.back){m.x+=m.dir*sp*dt;m.go-=sp*dt;if(m.go<=0)m.back=1}else{const dx=m.hx-m.x;m.x+=Math.sign(dx)*Math.min(Math.abs(dx),sp*dt);if(Math.abs(dx)<1){m.on=0;m.t=6+fr()*10}}
    const tx=Math.floor(m.x/TW),ty=Math.floor(m.y/TH);if(!inb(tx,ty)||map[ty][tx]===1){m.back=1}}}
function drawMice(){for(const m of mice)if(m.on){const dir=m.back?Math.sign(m.hx-m.x)||1:m.dir;blit(LVA.mouse,Math.round(m.x),Math.round(m.y)+1,dir<0)}}
function drawLightLV(){// additive pass: window light by day, glowing caps, campfire embers
  if(shafts.length){const dl=dayLight();if(dl>.35){const a=(dl-.35)*.28,warm=minuteOf()%1440>16*60;for(const s of shafts){const g=ctx.createLinearGradient(s.x,s.y,s.x+20,s.y+70);g.addColorStop(0,'rgba('+(warm?'255,200,130':'255,240,200')+','+a+')');g.addColorStop(1,'rgba(255,230,180,0)');ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(s.x-5,s.y);ctx.lineTo(s.x+5,s.y);ctx.lineTo(s.x+36,s.y+72);ctx.lineTo(s.x+14,s.y+72);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,240,210,'+(a*2.4)+')';for(let i=0;i<5;i++){const k=((T*.05+i*.21+s.x*.01)%1),x=s.x+k*24+Math.sin(T*.7+i*2)*4,y=s.y+k*62;ctx.fillRect(Math.round(x),Math.round(y),1,1)}}}}
  for(const[x,y,rgb,a,big]of glowAt){const tx=Math.floor(x/TW),ty=Math.floor(y/TH);if(!inb(tx,ty)||!seen[ty][tx])continue;ctx.globalAlpha=a*(.75+.25*Math.sin(T*2+x));const im=glowOf(rgb),s=big?28:14;ctx.drawImage(im,x-s/2,y-s/2,s,s)}
  for(const c of clutter)if(c.glow){const tx=Math.floor(c.x/TW),ty=Math.floor(c.y/TH);if(!inb(tx,ty)||!seen[ty][tx])continue;ctx.globalAlpha=.45+.15*Math.sin(T*2.2+c.x);const im=glowOf(c.glow);ctx.drawImage(im,c.x-8,c.y-12,16,16)}
  ctx.globalAlpha=1;glowAt=glowAt.filter(g=>g[4])}
function drawOwls(){for(const[x,y]of owls){ctx.fillStyle='#f8e070';ctx.fillRect(x-1,y,1,1);ctx.fillRect(x+1,y,1,1)}owls=[]}
