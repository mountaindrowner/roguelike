// ---------- trees, rebuilt as rigs: a trunk that never moves and leaf clumps that do ----------
// The reference trees are built from big flat-bottomed domes stacked in tiers over a dark hollow full of limbs.
// Each tree is modelled with SKULL DEPTH (89a_depth.js): the trunk, roots, limbs and hollow, and every leaf dome with
// its leaf clumps, are raised forms in one height field and lit together, so the crown casts shadow on the trunk,
// front domes darken the seams of the ones behind, and every clump has a lit lip and a dark crease.
// Wind moves a clump at a time by a whole pixel, never a slice of rows, so outlines never tear.
// A rigged tree is a normal canvas (the tree at rest, for shadows, hit tests and colour sampling) with .rig on it.
function tlay(W,H){return{W,H,d:new Uint8ClampedArray(W*H*4)}}
// a layer cropped to what was painted, with a mask so the wind can ask which clump a point belongs to
function tpart(L){let x0=L.W,y0=L.H,x1=-1,y1=-1;for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++)if(L.d[(y*L.W+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1,c=document.createElement('canvas');c.width=w;c.height=h;const id=c.getContext('2d').createImageData(w,h),m=new Uint8Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const si=((y+y0)*L.W+x+x0)*4,di=(y*w+x)*4;for(let k=0;k<4;k++)id.data[di+k]=L.d[si+k];m[y*w+x]=L.d[si+3]?1:0}
  c.getContext('2d').putImageData(id,0,0);return{c,x:x0,y:y0,w,h,m}}
function tcanvas(L){const c=document.createElement('canvas');c.width=L.W;c.height=L.H;const id=c.getContext('2d').createImageData(L.W,L.H);id.data.set(L.d);c.getContext('2d').putImageData(id,0,0);return c}
function pxLayer(px,W,H){const L=tlay(W,H);for(let i=0;i<px.length;i++)if(px[i]){const v=SKD.hex(px[i]);L.d[i*4]=v[0];L.d[i*4+1]=v[1];L.d[i*4+2]=v[2];L.d[i*4+3]=255}return L}

// ---------- the rig ----------
const RIG_N=24;
function rigTree(W,H,tc,parts,info){const ps=[];for(const p of parts){const q=tpart(p.L);if(q)ps.push(Object.assign(q,{wt:p.w,ph:p.ph,gph:p.gph}))}
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(tc,0,0);for(const p of ps)g.drawImage(p.c,p.x,p.y);
  c.rig={W,H,trunk:tc,parts:ps,poses:new Map()};if(info&&typeof TINFO!=='undefined')TINFO.set(c,Object.assign({w:W,h:H},info));return c}
// SKULL DEPTH for a rig: the trunk field and every clump's field are lit as one, then each is cut out with its own outline
function depthRig(W,H,trunk,parts,o,info){const C=sdCopy(trunk);
  for(const p of parts){const F=p.F;for(let i=0;i<F.N;i++)if(F.MT[i]>=0&&F.HT[i]>C.HT[i]){C.HT[i]=F.HT[i];C.MT[i]=F.MT[i];C.NX[i]=F.NX[i];C.NY[i]=F.NY[i];C.FL[i]=F.FL[i]}}
  const X=sdCopy(C),own=(F,oo)=>{const m=new Uint8Array(F.N),ix=[];for(let i=0;i<F.N;i++)if(F.MT[i]>=0){m[i]=1;ix.push(i);X.HT[i]=F.HT[i];X.MT[i]=F.MT[i];X.NX[i]=F.NX[i];X.NY[i]=F.NY[i];X.FL[i]=F.FL[i]}
    const px=sdShade(X,Object.assign({},o,oo,{mask:m})).px;for(const i of ix){X.HT[i]=C.HT[i];X.MT[i]=C.MT[i];X.NX[i]=C.NX[i];X.NY[i]=C.NY[i];X.FL[i]=C.FL[i]}return pxLayer(px,W,H)};
  return rigTree(W,H,tcanvas(own(trunk,o.trunk||{})),parts.map(p=>({L:own(p.F,o.part||{}),w:p.w,ph:p.ph,gph:p.gph})),info)}
// where a clump is at this step of the wind: a gust envelope crosses the tree left to right, and inside it the clump
// flicks a pixel back and forth, lifting a pixel at the far end of a swing like a branch springing up
function rigOff(p,s,l){if(!l)return[0,0];const th=6.2832*s/RIG_N,env=.5+.5*Math.sin(th+p.gph),v=Math.sin(3*th+p.ph);
  const dx=Math.round(l*p.wt*env*v*1.2);return[dx,(l>=1&&p.wt>.55&&env>.65&&v>.82)?-1:0]}
function rigSL(amp,ph){const l=Math.max(0,Math.min(2,Math.round(amp*wind()*.55)));return[((Math.floor(T*5+ph*3.8)%RIG_N)+RIG_N)%RIG_N,l]}
function rigPose(img,s,l){const r=img.rig;if(!l)return null;const k=s*3+l;let c=r.poses.get(k);if(c)return c;
  c=document.createElement('canvas');c.width=r.W+4;c.height=r.H+1;const g=c.getContext('2d');g.drawImage(r.trunk,2,1);
  for(const p of r.parts){const o=rigOff(p,s,l);g.drawImage(p.c,2+p.x+o[0],1+p.y+o[1])}r.poses.set(k,c);return c}
function rigBlit(img,cx,by,amp,ph){const[s,l]=rigSL(amp,ph),c=rigPose(img,s,l);if(!c){blit(img,cx,by);return}ctx.drawImage(c,Math.round(cx-img.width/2)-2,Math.round(by-img.height)-1)}
// which clump (if any) a point on the tree hangs from, and where that clump is now
function rigAccOff(img,ax,ay,s,l){const r=img.rig;if(!r||!l)return 0;for(let i=r.parts.length-1;i>=0;i--){const p=r.parts[i],x=ax-p.x,y=ay-p.y;if(x>=0&&y>=0&&x<p.w&&y<p.h&&p.m[y*p.w+x])return rigOff(p,s,l)[0]}return 0}

// ---------- materials: 0 leaves, 1 bark, 2 snow, 4 the hollow ----------
const TPAL={
  blossom:{leaf:SKD.ramp(['#5a2238','#9a4a68','#cc7a94','#e898b0','#f6c0cc','#fde6ea'],9),ol:'#3a1c26'},
  leaf:{leaf:SKD.ramp(['#101c0c','#26401c','#44642e','#64843e','#88a656','#b8cc84'],9),ol:'#121a0c'},
  shade:{leaf:SKD.ramp(['#0a0810','#1a1622','#2a2434','#3c3448','#544a62','#706684'],9),ol:'#08060c'}};
const TBARK={blossom:SKD.ramp(['#1c1012','#3a2424','#5a3a34','#7c5446','#9a6e58'],8),leaf:SKD.ramp(['#1a120c','#382618','#5a3e26','#7a5634','#9a7448'],8),
  shade:SKD.ramp(['#140e12','#2c2026','#4a3634','#66504a','#80685e'],8),burnt:SKD.ramp(['#140404','#2e0c0a','#4e1812','#72261a','#963a24','#b4522e'],8),pine:SKD.ramp(['#160e0a','#2e1e14','#4c3220','#6a4a30','#886242'],8)};
const THOL=SKD.ramp(['#080406','#160c12','#24161c','#32202a'],6);
const treeTex=seed=>c=>{const{x,y}=c,h=SKD.h1;
  if(c.mat===1){if(h(x*3+seed,(y/3)|0)<.2)c.v*=.7;c.v*=.92+.16*SKD.fbm(x*.4,y*.15)}
  else if(c.mat===0){const r=h(x*7+seed,y*13);if(r<.13)c.v+=c.v>.45?.2:-.14;else if(r>.95&&c.v>.5)c.v=1.15;c.v*=.94+.12*SKD.fbm(x*.3+seed,y*.3)}};
const tshade=(kind,seed,extra)=>Object.assign({ramps:{0:TPAL[kind]?TPAL[kind].leaf:null,1:TBARK[kind]||TBARK.leaf,4:THOL},cavity:4,lip:7,tex:treeTex(seed),
  trunk:{outline:'#1a1010'},part:{outline:TPAL[kind]?TPAL[kind].ol:'#1a1010'}},extra||{});
// trunk, roots and limbs into a dark hollow; returns the field and where the crown sits
function trunkField(W,H,cx,cb,tw,lean,nl,w,R,o){o=o||{};const F=sdField(W,H),base=H-2;
  const hk=o.hollowK||1;sdAll(F,(x,y)=>{const u=(x-cx)/(w*.29*hk),v=(y-(cb-4))/(6*Math.min(1,hk+.2));return u*u+v*v<=1?[-3,0,-.3]:null},4);
  const tops=o.twin?[lean-w*.14,lean+w*.14]:[lean];
  for(const tl of tops){const tw2=o.twin?tw*.72:tw;sdTube(F,t=>[cx-tw*.15+(tl+tw*.15)*t*(o.twin?1:1)+(o.twin?Math.sin(t*2.4)*tl*.0:0),base-(base-(cb-2))*t],t=>tw2*(1-.2*t)+(t<.15?(.15-t)*14:0),2,1)}
  if(o.knot){const ky=base-(base-cb)*(.4+R()*.2),kx=cx+lean*.4+(R()-.5)*tw*.3;sdPut(F,kx-3,ky-4,kx+4,ky+5,sdSocket(F,kx,ky,Math.max(1.3,tw*.22),Math.max(1.8,tw*.32),4),4,'cut')}
  for(const sd of[-1,1])sdTube(F,t=>[cx+sd*(tw*.3+t*(tw*.25+3+R()*.01)),base-3+t*3],t=>2.6-1.4*t,1.5,1);
  sdTube(F,t=>[cx+.5+t*(R()-.5)*.1,base-2+t*2.5],t=>2-t,1.2,1);
  for(let i=0;i<nl;i++){const s=nl===1?0:i/(nl-1)-.5,mx=cx+tops[Math.min(tops.length-1,Math.floor((i/nl)*tops.length))],ex=mx+s*w*.4+(R()-.5)*4,ey=cb-6-R()*5;
    sdTube(F,t=>[mx+(ex-mx)*t,cb-(cb-ey)*t],t=>tw*.7*(1-t)+1.6*t,3.5,1);
    if(R()<.7){const bx=(mx+ex)/2,by=cb-3,fx=ex+(s<0?-4:4),fy=ey-3;sdTube(F,t=>[bx+(fx-bx)*t,by+(fy-by)*t],t=>1.6-.6*t,3.5,1)}}
  return F}
// a broad tree: three tiers of lumpy domes, each carrying a few leaf clumps; front tiers stand nearer the viewer
function domeTree(seed,w,h,kind,opt={}){const R=rng(seed*977+w*31+h),W=w+4,H=h+2,cx=W/2;
  const cb=Math.round(h*(opt.cb||.64)),tw=opt.tw||Math.max(4,Math.round(w/11)),lean=(R()-.5)*3;
  const trunk=trunkField(W,H,cx,cb,tw,lean+(opt.shift||0)*.35,opt.limbs||(w>50?3:2),w,R,opt);
  const parts=[],tiers=opt.tiers||[[.46,2+R(),.22],[.84,3.4+R()*1.4,.2],[.62,2.5+R()*1.4,.18]],top=opt.top||2,rnd=opt.round||.82;
  tiers.forEach(([span,nf,rr],ti)=>{const n=Math.max(1,Math.round(nf)),sp=w*span;
    for(let i=0;i<n;i++){const t=n===1?0:i/(n-1)-.5;let x=cx+t*sp+(R()-.5)*w*.08+(opt.shift||0)*(ti+1)/3,rx=w*rr*(.88+R()*.26);rx=Math.min(rx,(x-1.5)/1.18,(W-2.5-x)/1.18);if(rx<w*rr*.7){rx=w*rr*.7;x=Math.max(rx*1.18+1.5,Math.min(W-2.5-rx*1.18,x))}
      const ry=rx*rnd,fl=opt.fl||.7;let y=ti===0?top+ry*1.15+R()*2:ti===1?top+(cb-top)*.6+(R()-.5)*3:cb-ry*fl*.6+Math.abs(t)*3;y=Math.max(y,top+ry*1.15);
      const F=sdField(W,H),base=6+ti*5+(R()-.5)*1.5;sdLump(F,{cx:x,cy:y,rx,ry,fl,nb:3+((R()*3)|0),amp:opt.amp||.08,seed:(seed*13+ti*7+i)|0,base,hgt:ry*1.3,mat:0});
      // leaf clumps on the dome: each a small raised lump, mostly on the lit upper half
      const nc=3+((R()*3)|0);for(let k=0;k<nc;k++){const a=-Math.PI*(.1+.8*R()),d=R()*.7,bx=x+Math.cos(a)*rx*d,by=y+Math.sin(a)*ry*d*.9+ry*.15,br=rx*(.28+R()*.18);sdPut(F,bx-br-1,by-br-1,bx+br+2,by+br+2,sdBump(bx,by,br,br*.75,2.2+R()*1.6,.5),-1,'add')}
      // fruit or pods hang from the front of the lower domes
      if(opt.fruit&&ti>0){const nf2=Math.round(opt.fruit*(ti===2?1.3:.7)*(.6+R()*.8));for(let k=0;k<nf2;k++){const a=Math.PI*(.05+.9*R()),bx=x+Math.cos(a)*rx*.75*R(),by=y+Math.sin(a)*ry*.5*R()+1;sdPut(F,bx-3,by-3,bx+4,by+4,sdBump(bx,by,1.4,1.4,2.5,.7),3,'add')}}
      parts.push({F,w:[1,.8,.5,.4][ti]||.4,ph:x*.21+R()*1.2,gph:-x*.09})}});
  const sh=tshade(kind,seed);if(opt.pal){sh.ramps[0]=opt.pal.leaf;sh.part.outline=opt.pal.ol}if(opt.bark)sh.ramps[1]=opt.bark;if(opt.fruitRamp)sh.ramps[3]=opt.fruitRamp;
  return depthRig(W,H,trunk,parts,sh,{tc:Math.round(cx),hw:Math.round(tw/2),tt:cb})}
const blossomTree=(seed,w,h)=>domeTree(seed,w,h,'blossom');
const leafTree=(seed,w,h)=>domeTree(seed,w,h,'leaf',{round:.84,fl:.72,amp:.07,cb:.6,tiers:[[.4,2,.25],[.7,2+((seed*7)%2),.23],[.4,1+((seed*3)%2),.21]]});
const shadeTree=(seed,w,h)=>domeTree(seed,w,h,'shade',{round:.82,fl:.75,amp:.14,cb:.58,tiers:[[.46,2,.24],[.8,3,.21],[.55,2,.19]]});
// a snow pine: drooping ragged tiers, upper tiers nearer the viewer than the skirt they overhang; snow is a raised
// crust on each tier's upper surface, so it casts its own shadow onto the needles below
function snowPine(seed,w,h,po){po=po||{};const snowK=po.snow!=null?po.snow:1,lean=po.lean||0;const R=rng(seed*131+h),W=w+4,H=h+2,X=W/2,base=H-2,trunk=sdField(W,H);
  sdTube(trunk,t=>[X,base-10*t],t=>5-t+(t<.2?(.2-t)*10:0),1,1);for(const sd of[-1,1])sdTube(trunk,t=>[X+sd*(1.5+3*t),base-2+2*t],t=>2.2-1.2*t,.8,1);
  const n=Math.max(3,Math.floor((h-8)/(po.gap||8))),parts=[];
  for(let t=n-1;t>=0;t--){const F=sdField(W,H),top=2+t*((h-17)/n),th=10+t*1.6,hb=Math.min(w/2-1.5,4+t*(w/2-4)/Math.max(1,n-1)+(R()-.5)*1.5),bot=top+th,Xt=X+(R()-.5)*1.6+lean*(n-1-t)/Math.max(1,n-1)*-1+lean,bh=4+(n-1-t)*3;
    const hw=y=>Math.max(.5,hb*Math.pow(Math.max(0,(y-top)/th),1.25));
    sdAll(F,(x,y)=>{if(y<top||y>bot+3)return null;const half=hw(Math.min(y,bot)),u=(x-Xt)/Math.max(1,half);if(Math.abs(u)>1)return null;
      const tip=(Math.floor(x-.5+t*2+seed)%3===0)?1:0,hem=bot-2+2*u*u+tip;if(y-.5>hem)return null;const f=(y-top)/th;
      return[bh+(1-Math.abs(u))*hb*.35+f*2-(SKD.h1(Math.floor(x)*5,Math.floor(y))<.15?1:0),u*.75,-.5+.65*f]},0);
    // snow on the upper surface, thicker toward the middle
    for(let x=0;x<W;x++){let y0=-1;for(let y=0;y<H;y++)if(F.MT[y*W+x]>=0){y0=y;break}if(y0<0)continue;const u=Math.abs(x+.5-Xt)/hb;if(u>.92||snowK<=0||(po.patchy&&SKD.fbm(x*.25+t*3,seed)<.45))continue;
      const d=Math.max(1,Math.round((1.6+2.2*(1-u))*snowK+(SKD.h1(x*3+t,seed)-.5)*1.6));for(let k=0;k<d;k++){const i=(y0+k)*W+x;if(F.MT[i]<0)break;F.MT[i]=2;F.HT[i]+=2.2;F.NY[i]=-.75+k*.2}}
    parts.push({F,w:Math.max(.3,1-t/n*.75),ph:t*1.7+R(),gph:-t*.5})}
  const tex=c=>{if(c.mat===0){if(SKD.h1(c.x,c.y*3+seed)<.18)c.v*=.78}else if(c.mat===1)treeTex(seed)(c)};
  return depthRig(W,H,trunk,parts,{ramps:{0:po.needles||SKD.ramp(['#081614','#14302c','#22483f','#346454','#4e8270','#76a492'],8),1:TBARK.pine,2:SKD.ramp(['#4a5a74','#7a8aa8','#aebcd2','#dce6f0','#ffffff'],8),4:THOL},
    cavity:4,lip:6,tex,trunk:{outline:'#1a1010'},part:{outline:'#0c1a1a'}},{tc:Math.round(X),hw:2,tt:base-10})}
// a burnt, gnarled tree: a thick twisting trunk on roots, crooked limbs as tubes that thin to twigs, embers in the cracks
function gnarlTree(seed,w,h,go){go=go||{};const R=rng(seed*71+w),W=w+4,H=h+2,cx=W/2,base=H-2,trunk=sdField(W,H),parts=[];
  for(const sd of[-1,1])sdTube(trunk,t=>[cx+sd*(2+t*(4+R()*.01+2)),base-4+t*4],t=>3.2-2*t,1,1);
  const mid=[cx+(R()-.5)*4,base-h*.4];sdTube(trunk,t=>[cx+(mid[0]-cx)*t+Math.sin(t*3)*1.2,base-(base-mid[1])*t],t=>6.5-2*t,2,1);
  const br=(F,x,y,a,len,wd,d)=>{const kx=x+Math.cos(a)*len*.5+(R()-.5)*2.5,ky=y+Math.sin(a)*len*.5,a2=a+(R()-.5)*.6,ex=kx+Math.cos(a2)*len*.5,ey=ky+Math.sin(a2)*len*.5;
    sdTube(F,t=>t<.5?[x+(kx-x)*t*2,y+(ky-y)*t*2]:[kx+(ex-kx)*(t-.5)*2,ky+(ey-ky)*(t-.5)*2],t=>Math.max(1,wd*(1-.4*t)),3+d,1);
    if(d>0){br(F,ex,ey,a-.45-R()*.35,len*.7,Math.max(1,wd*.65),d-1);br(F,ex,ey,a+.45+R()*.35,len*.7,Math.max(1,wd*.65),d-1)}else{const i=Math.round(ey-1)*W+Math.round(ex);if(F.MT[i]>=0)F.FL[i]=1}};
  if(go.hollow)sdPut(trunk,mid[0]-4,base-h*.3-5,mid[0]+5,base-h*.3+5,sdSocket(trunk,cx+(mid[0]-cx)*.6,base-h*.25,1.6,2.6,4),4,'cut');
  const ang=go.limbs===2?[-Math.PI/2-.55,-Math.PI/2+.6]:go.limbs===4?[-Math.PI/2-.9,-Math.PI/2-.3,-Math.PI/2+.3,-Math.PI/2+.9]:[-Math.PI/2-.7,-Math.PI/2+.05,-Math.PI/2+.75];
  for(const a0 of ang){if(go.snap&&Math.abs(a0+Math.PI/2)<.4){sdTube(trunk,t=>[mid[0],mid[1]-h*.08*t],t=>4.5-t,3,1);continue}const a=a0+(R()-.5)*.5,len=h*.15,ex=mid[0]+Math.cos(a)*len,ey=mid[1]+Math.sin(a)*len;
    sdTube(trunk,t=>[mid[0]+(ex-mid[0])*t,mid[1]+(ey-mid[1])*t],t=>4-1*t,3,1);const F=sdField(W,H);br(F,ex,ey,a+(R()-.5)*.3,h*.17,2.4,2);parts.push({F,w:.5,ph:ex*.3,gph:-ex*.09})}
  const wood=go.bark||TBARK.burnt,edge=go.ol||'#140806',post=(c,col)=>{if(c.mat!==1||go.bark)return;if(c.fl)return'#f4a050';if(SKD.h1(c.x*11+seed,c.y*7)<.035&&c.v>.3)return'#e86a2a';};
  const o={ramps:{0:wood,1:wood,4:THOL},cavity:4,lip:6,tex:treeTex(seed),post,trunk:{outline:edge},part:{outline:edge}};
  return depthRig(W,H,trunk,parts,o,{tc:Math.round(cx),hw:3,tt:Math.round(mid[1])})}

// ---------- variants: every tree in a pool is a different individual ----------
// a variant index picks shape, size, palette, bark and extras from weighted families, the same every load
const TV={
  blossom:[[5,{leaf:TPAL.blossom.leaf,ol:'#3a1c26'}],[2,{leaf:SKD.ramp(['#6a4050','#a07484','#cca0ae','#e6c4cc','#f6e2e6','#fff8fa'],9),ol:'#3e2630'}],
    [2,{leaf:SKD.ramp(['#4a1028','#80264c','#b04470','#d46890','#ec98b4','#fcd0de'],9),ol:'#2e0a18'}],[1,{leaf:SKD.ramp(['#5a2a26','#94503e','#c87a5e','#e8a07c','#f6c4a4','#fee6d4'],9),ol:'#341814'}],
    [1,{leaf:SKD.ramp(['#2e2240','#5a4478','#8668a6','#a88cc6','#c8b4e0','#ece2f8'],9),ol:'#1c1428'}]],
  leaf:[[4,{leaf:TPAL.leaf.leaf,ol:'#121a0c'}],[3,{leaf:SKD.ramp(['#14240c','#2c4a18','#4c742c','#72983c','#a0c058','#d0e490'],9),ol:'#0e1808'}],
    [2,{leaf:SKD.ramp(['#0c1a0e','#1c3420','#2e5032','#466c44','#62885a','#8eaa7e'],9),ol:'#08120a'}],[2,{leaf:SKD.ramp(['#1a1c0a','#34381a','#545a2a','#76783a','#9c9a50','#c8c07a'],9),ol:'#121408'}],
    [1,{leaf:SKD.ramp(['#2a1006','#5a2410','#8c4018','#bc6a22','#e09a34','#f4cc6a'],9),ol:'#1e0a04'}],[1,{leaf:SKD.ramp(['#240a08','#4e1a12','#7a2e1c','#a4462a','#c86a3a','#e49a60'],9),ol:'#1a0604'}]],
  shade:[[4,{leaf:TPAL.shade.leaf,ol:'#08060c'}],[2,{leaf:SKD.ramp(['#06080e','#10162a','#1c2640','#2c3a58','#44547a','#64769c'],9),ol:'#04060c'}],
    [2,{leaf:SKD.ramp(['#0e0610','#22102a','#361a40','#4c2a58','#663e74','#865a94'],9),ol:'#08040a'}],[1,{leaf:SKD.ramp(['#080c0a','#121c16','#1e2c22','#2c3e30','#3e5442','#566e58'],9),ol:'#040806'}]]};
const TV_BARK=[[5,null],[2,SKD.ramp(['#16141a','#2c2a30','#46444a','#625e62','#827c7c'],8)],[2,SKD.ramp(['#120a08','#261810','#3e2a1c','#58402a','#74583a'],8)]];
const FRUIT={apple:SKD.ramp(['#2a0606','#6a1010','#a82420','#d8483a','#f4907a','#ffd0c4'],7),pear:SKD.ramp(['#2a2006','#5a4810','#927a20','#c4aa38','#e8d66a','#fff4b0'],7),
  pod:SKD.ramp(['#06222a','#0e4a58','#1e8494','#46c2d0','#96eef4','#e8ffff'],7),berry:SKD.ramp(['#1a0618','#4a1040','#7a2068','#aa3c94','#d470c0','#f4b8e8'],7)};
const tvPick=(R,list)=>{let tot=0;for(const[w]of list)tot+=w;let r=R()*tot;for(const[w,v]of list){if((r-=w)<0)return v}return list[0][1]};
// the shapes a crowned tree can take: tier layouts, as [span, domes, dome radius] from the back tier forward
const TSHAPE=[[5,'broad'],[3,'round'],[2,'tall'],[2,'lopsided'],[1,'twin'],[2,'sapling'],[1,'old']];
function crownedVariant(kind,i,big){const R=rng(i*7919+kind.length*131+(big?17:3)),shape=tvPick(R,TSHAPE),pal=tvPick(R,TV[kind]),bark=tvPick(R,TV_BARK);
  const o={pal,bark:bark||undefined},sd=i*37+kind.length*5+1;let w=Math.round((big?54:46)+R()*(big?16:10)),h=Math.round(w*(.86+R()*.12));
  if(kind==='leaf')Object.assign(o,{round:.84,fl:.72,amp:.07,cb:.6});if(kind==='shade')Object.assign(o,{round:.82,fl:.75,amp:.14,cb:.58});
  if(shape==='round'){o.tiers=[[.36,2,.27],[.62,2+(R()<.5?1:0),.25],[.3,1,.22]];w=Math.round(w*.88);o.hollowK=.75}
  if(shape==='tall'){o.tiers=[[.3,1,.26],[.46,2,.25],[.56,2,.23],[.5,2,.2]];o.cb=.7;h=Math.round(h*1.18);w=Math.round(w*.8)}
  if(shape==='lopsided'){o.shift=(R()<.5?-1:1)*w*.12}
  if(shape==='twin'){o.twin=1;o.tiers=[[.62,3,.2],[.9,4,.18],[.7,3,.16]];w=Math.round(w*1.12)}
  if(shape==='sapling'){w=Math.round(28+R()*8);h=Math.round(w*1.15);o.tiers=[[.3,1,.3],[.5,2,.27]];o.tw=3;o.limbs=1;o.cb=.62;o.hollowK=.45}
  if(shape==='old'){w=Math.round(w*1.15);h=Math.round(w*.82);o.tw=Math.round(w/8);o.knot=1;o.limbs=3}
  if(shape!=='sapling'&&R()<.3)o.knot=1;
  if(kind==='leaf'&&R()<.35){o.fruit=4+R()*4;o.fruitRamp=R()<.6?FRUIT.apple:R()<.5?FRUIT.pear:FRUIT.berry}
  if(kind==='shade'&&R()<.45){o.fruit=3+R()*4;o.fruitRamp=FRUIT.pod}
  return domeTree(sd,w,h,kind,o)}
function pineVariant(i){const R=rng(i*4271+9),k=R(),h=Math.round(k<.2?36+R()*8:k<.75?48+R()*10:60+R()*8),w=Math.round(h*(.62+R()*.2));
  const po={snow:tvPick(R,[[4,1],[2,1.4],[2,.6],[1,.3]]),lean:(R()-.5)*3,gap:R()<.25?10:8,patchy:R()<.25,
    needles:tvPick(R,[[4,null],[2,SKD.ramp(['#0a1410','#16281e','#24402e','#365a40','#4e7656','#709a76'],8)],[1,SKD.ramp(['#0c1418','#1a2a32','#28404a','#3a5862','#527680','#7a9ca4'],8)]])||undefined};
  return snowPine(i*13+2,w,h,po)}
function gnarlVariant(i){const R=rng(i*811+5),h=Math.round(34+R()*14),w=Math.round(h*(.8+R()*.25));
  return gnarlTree(i*11+3,w,h,{limbs:tvPick(R,[[3,3],[2,2],[2,4]]),snap:R()<.25,hollow:R()<.35})}
// the pools pass each variant its own index
BIO.village.tree=i=>{i=i|0;return(i%3===1)?crownedVariant('blossom',i,false):crownedVariant('leaf',i,false)};
BIO.blossom.tree=i=>crownedVariant('blossom',i|0,true);
BIO.shroom.tree=i=>{i=i|0;return i%4===3?(i%8===3?bigShroom('#d86a9a','#a84a78','#f8b8d0',36):bigShroom('#3e8a9a','#2a6a7a','#9adae0',30)):crownedVariant('shade',i,false)};
BIO.fort.tree=i=>gnarlVariant(i|0);
BIO.snow.tree=i=>pineVariant(i|0);
