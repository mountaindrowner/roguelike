// ================= SKULL DEPTH: layered relief to pixel art =================
// The method that turned the flat giant skull into the stone fossil, made into a tool for any sprite.
// The rule (see .claude/skills/skull-depth/SKILL.md):
//  1  Build forms, not fills. Every part is a raised form (dome, tube, plane) with its own height and normal,
//     in one height field facing the viewer. Bigger height = nearer the viewer.
//  2  Three ways to combine: raise (the higher surface wins), add (a bevel, ridge or lump on what is there),
//     cut (a hollow with sloping walls, given a dark cavity material).
//  3  Detail lives in the height, not in paint: pits, cracks (grooves with a lit lip), crusts (raised).
//  4  One light, from the upper left. The normal is the form's own, blended with the height field's slope,
//     so every layer edge and groove reads.
//  5  Higher layers cast shadows onto lower ones; hollows and seams are darkened by what rises around them.
//  6  A dark crease where a form tucks under a higher one, a lit lip on an edge that drops away.
//  7  Warm bounce light along the lower right edge of each form, from the ground.
//  8  Quantise to a material ramp of 7 to 10 tones with a light Bayer dither; outline only the silhouette.
//  9  Optional: turn the solid (yaw), and sink it into a heap of earth.
const SKD={L:[-.62,-.58,.53],BAY:[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]};
SKD.h1=(x,y)=>{let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
SKD.vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,s=t=>t*t*(3-2*t);const h1=SKD.h1,a=h1(xi,yi),b=h1(xi+1,yi),c=h1(xi,yi+1),d=h1(xi+1,yi+1);return a+(b-a)*s(xf)+(c-a)*s(yf)+(a-b-c+d)*s(xf)*s(yf)};
SKD.fbm=(x,y)=>SKD.vn(x,y)*.5+SKD.vn(x*2.1,y*2.1)*.3+SKD.vn(x*4.7,y*4.7)*.2;
SKD.hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
SKD.toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
SKD.darken=(c,k)=>c&&c[0]==='#'?SKD.toHex(SKD.hex(c).map(v=>v*k)):c;
// a ramp of n tones through the given key colours, dark to light
SKD.ramp=(keys,n)=>{const K=keys.map(SKD.hex),o=[];for(let i=0;i<n;i++){const t=i/(n-1)*(K.length-1),a=Math.floor(t),b=Math.min(K.length-1,a+1),f=t-a;o.push(SKD.toHex(K[a].map((v,k)=>v+(K[b][k]-v)*f)))}return o};

// ---------- the field ----------
// HT height (toward the viewer), MT material (-1 empty), NX/NY the form's normal, FL a free flag per pixel (crust, snow...)
function sdField(W,H){const N=W*H;return{W,H,N,HT:new Float32Array(N).fill(-1e9),MT:new Int8Array(N).fill(-1),NX:new Float32Array(N),NY:new Float32Array(N),FL:new Uint8Array(N)}}
function sdCopy(F){return{W:F.W,H:F.H,N:F.N,HT:F.HT.slice(),MT:F.MT.slice(),NX:F.NX.slice(),NY:F.NY.slice(),FL:F.FL.slice()}}
// put a form: f(x,y) returns [height,nx,ny] or null. mode: raise (default), 'add', 'cut'. mat<0 on add keeps the material.
function sdPut(F,x0,y0,x1,y1,f,mat,mode){const{W,H,HT,MT,NX,NY}=F;for(let y=Math.max(0,y0|0);y<Math.min(H,y1);y++)for(let x=Math.max(0,x0|0);x<Math.min(W,x1);x++){const r=f(x+.5,y+.5);if(!r)continue;const i=y*W+x;
    if(mode==='cut'){if(HT[i]>-1e8&&r[0]<HT[i]){HT[i]=r[0];NX[i]=r[1];NY[i]=r[2];MT[i]=mat}continue}
    if(mode==='add'){if(HT[i]>-1e8){HT[i]+=r[0];NX[i]+=r[1];NY[i]+=r[2];if(mat>=0)MT[i]=mat}continue}
    if(r[0]>HT[i]){HT[i]=r[0];NX[i]=r[1];NY[i]=r[2];MT[i]=mat}}}
function sdAll(F,f,mat,mode){sdPut(F,0,0,F.W,F.H,f,mat,mode)}
// forms
const sdDome=(cx,cy,rx,ry,hgt,base)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1)return null;const z=Math.sqrt(1-d);return[base+hgt*z,u*.9,v*.9]};
// a bump to add on top of what is there (cheekbone, knot, leaf clump)
const sdBump=(cx,cy,rx,ry,hgt,k=.6)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;return d<1?[hgt*Math.sqrt(1-d),u*k,v*k]:null};
// a hollow cut into the field with sloping walls (eye socket, knot hole)
const sdSocket=(F,cx,cy,rx,ry,depth)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=Math.sqrt(u*u+v*v);if(d>1)return null;const wall=Math.min(1,(1-d)*4.5),base=F.HT[Math.floor(y)*F.W+Math.floor(x)];return[base-depth*wall,-u*1.4*(1-wall*.6),-v*1.4*(1-wall*.6)]};
// a tube along a path p(t)->[x,y] for t in 0..1, width w(t), standing at base; ridge(t) adds rings. Raises.
function sdTube(F,p,w,base,mat,ridge,step){const{W,H,HT,MT,NX,NY}=F;step=step||.004;for(let t=0;t<=1;t+=step){const[px,py]=p(t),[qx,qy]=p(Math.min(1,t+.01)),[ox,oy]=p(Math.max(0,t-.01));
    let tx=qx-ox,ty=qy-oy;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;const nx=-ty,ny=tx,th=w(t),rg=ridge?ridge(t):0;
    for(let k=-th/2;k<=th/2;k+=.5){const x=Math.round(px+nx*k),y=Math.round(py+ny*k);if(x<0||y<0||x>=W||y>=H)continue;const s=k/(th/2),z=Math.sqrt(Math.max(0,1-s*s)),i=y*W+x,hh=base+th*.5*z+rg;
      if(hh>HT[i]){HT[i]=hh;NX[i]=nx*s*.9;NY[i]=ny*s*.9;MT[i]=mat}}}}
// a lumpy dome: a cloud, a canopy, a boulder. Bumps on the top edge, a flattened belly (fl)
function sdLump(F,o,mode){const{cx,cy,rx,ry,fl=.65,nb=4,amp=.08,seed=1,base=0,hgt=8,mat=0}=o,ryb=ry*fl,ph1=seed*1.7,ph2=seed*2.9;
  sdPut(F,cx-rx*1.3-1,cy-ry*1.3-1,cx+rx*1.3+2,cy+ryb*1.3+2,(x,y)=>{const dx=x-cx,dy=y-cy,a=Math.atan2(dy,dx),top=dy<ry*.15;
    const k=1+(top?amp*Math.sin(nb*a+ph1)+amp*.55*Math.sin((2*nb+1)*a+ph2):amp*.35*Math.sin((nb+1)*a+ph1)),u=dx/rx/k,v=dy/(dy>0?ryb:ry)/k,d=u*u+v*v;
    return d>1?null:[base+hgt*Math.sqrt(1-d),u*.9,v*.9]},mat,mode)}
// a polygon cut (nose holes)
const sdPoly=(F,pts,depth,ny)=>(x,y)=>{let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside}return inside?[F.HT[Math.floor(y)*F.W+Math.floor(x)]-depth,0,ny==null?-.3:ny]:null};
// surface detail, in the height: a carved groove with a dark side and a lit lip; weathered pits; a raised crust
function sdCrack(F,pts,depth,mat,ox,oy){ox=ox||0;oy=oy||0;const{W,HT,MT,NX,NY}=F;for(let k=0;k<pts.length-1;k++){const[ax,ay]=pts[k],[bx,by]=pts[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay));
  for(let s=0;s<=n;s++){const x=Math.round(ax+(bx-ax)*s/n)+ox,y=Math.round(ay+(by-ay)*s/n)+oy,i=y*W+x;if(MT[i]===mat){HT[i]-=depth;NX[i]=.7;NY[i]=.5;const j=i+1;if(MT[j]===mat){NX[j]=-.5;NY[j]=-.6}}}}}
function sdPits(F,n,mat,seed,hfrac){const{W,H,HT,MT}=F,h1=SKD.h1;for(let k=0;k<n;k++){const x=Math.floor(h1(k+seed,1)*W),y=Math.floor(h1(k+seed,2)*H*(hfrac||.8)),i=y*W+x;if(MT[i]!==mat)continue;HT[i]-=2.5;if(h1(k+seed,3)<.4&&x+1<W&&MT[i+1]===mat)HT[i+1]-=2}}
// a crust where something settles on the up-facing surfaces (calcite, snow, moss): noise above thr; raised a little
function sdCrust(F,mat,ny,thr,scale,ox,lift){const{W,H,HT,MT,NY,FL}=F;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]!==mat||NY[i]>ny)continue;const cn=SKD.fbm(x*scale+ox,y*scale);if(cn>thr){FL[i]=1;HT[i]+=lift[0]+(cn-thr)*lift[1]}}}

// ---------- turn: each column of relief becomes a solid from its back surface zb(i) to its face, yawed and redrawn nearest first ----------
function sdTurn(F,yawDeg,zb,CX){const{W,H,N,HT,MT,NX,NY,FL}=F,yaw=yawDeg*Math.PI/180;
  if(!yaw)return{TU:new Float32Array(N).map((_,i)=>i%W),TV:new Float32Array(N).map((_,i)=>(i/W)|0)};
  const cs=Math.cos(yaw),sn=Math.sin(yaw),ZB=new Float32Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]>=0)ZB[i]=zb(i,x,y)}
  let lo=1e9,hi=-1e9;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]<0)continue;for(const z of[ZB[i],HT[i]]){const X=(x+.5-CX)*cs+z*sn;lo=Math.min(lo,X);hi=Math.max(hi,X)}}
  const shift=W/2-(lo+hi)/2;const H2=new Float32Array(N).fill(-1e9),M2=new Int8Array(N).fill(-1),X2=new Float32Array(N),Y2=new Float32Array(N),C2=new Uint8Array(N),TU=new Float32Array(N),TV=new Float32Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]<0)continue;const zf=HT[i],zbb=Math.min(ZB[i],zf-.5),left=x>0&&MT[i-1]>=0?HT[i-1]:-1e9;
    for(let z=zf;z>=zbb;z-=.5){const X=Math.floor((x+.5-CX)*cs+z*sn+shift),D=-(x+.5-CX)*sn+z*cs;if(X<0||X>=W)continue;const j=y*W+X;if(D<=H2[j])continue;
      let nx,ny,nz;if(z>zf-.75){nx=NX[i];ny=NY[i];nz=Math.sqrt(Math.max(.05,1-nx*nx-ny*ny))}else if(z<zbb+.75){nx=NX[i];ny=NY[i];nz=-Math.sqrt(Math.max(.05,1-nx*nx-ny*ny))}else if(z>left){nx=-1;ny=0;nz=0}else{nx=1;ny=0;nz=0}
      H2[j]=D;M2[j]=MT[i];X2[j]=nx*cs+nz*sn;Y2[j]=ny;C2[j]=z>zf-.75?FL[i]:0;TU[j]=x-(z-8)*.55;TV[j]=y}}
  HT.set(H2);MT.set(M2);NX.set(X2);NY.set(Y2);FL.set(C2);return{TU,TV}}

// ---------- shade ----------
// o.ramps {mat:[dark..light]} (o.ramps[0] is the fallback); o.cavity: the hollow material; o.tex(c) may change c.R and c.v
// per pixel (c = {i,x,y,mat,v,sh,nx,ny,R}); o.post(c,colour) may swap the final colour; o.mask: shade only these pixels
// (the rest of the field still shades, occludes and casts); returns {px: colours or null, lv: light per pixel}
function sdShade(F,o){const{W,H,N,HT,MT,NX,NY}=F,L=o.light||SKD.L,cav=o.cavity!=null?o.cavity:4,rp=m=>o.ramps[m]||o.ramps[0],mask=o.mask;
  const shN=o.shadow!=null?o.shadow:16,occR=o.occK||40,dith=o.dither!=null?o.dither:.45;
  const out=new Array(N).fill(null),lv=new Float32Array(N);
  // with a mask, only its box (and a 2 px ring for the outline) is visited
  let X0=0,Y0=0,X1=W,Y1=H;if(mask){X0=W;Y0=H;X1=0;Y1=0;for(let i=0;i<N;i++)if(mask[i]){const x=i%W,y=(i/W)|0;if(x<X0)X0=x;if(x>X1)X1=x;if(y<Y0)Y0=y;if(y>Y1)Y1=y}X0=Math.max(0,X0-2);Y0=Math.max(0,Y0-2);X1=Math.min(W,X1+3);Y1=Math.min(H,Y1+3)}
  for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(MT[i]<0||mask&&!mask[i])continue;let nx=NX[i],ny=NY[i];
    const hL=x>0&&MT[i-1]>=0?HT[i-1]:HT[i]-2,hR=x<W-1&&MT[i+1]>=0?HT[i+1]:HT[i]-2,hU=y>0&&MT[i-W]>=0?HT[i-W]:HT[i]-2,hD=y<H-1&&MT[i+W]>=0?HT[i+W]:HT[i]-2;
    nx=nx*.55+Math.max(-1.2,Math.min(1.2,(hL-hR)*.22))*.45;ny=ny*.55+Math.max(-1.2,Math.min(1.2,(hU-hD)*.22))*.45;
    const nz=Math.sqrt(Math.max(.05,1-nx*nx-ny*ny)),l=Math.hypot(nx,ny,nz);let dl=(nx/l*L[0]+ny/l*L[1]+nz/l*L[2]);
    let sh=0;for(let k=1;k<shN;k++){const sx=Math.round(x+L[0]*k*1.2),sy=Math.round(y+L[1]*k*1.2);if(sx<0||sy<0||sx>=W||sy>=H)break;const j=sy*W+sx;if(MT[j]>=0&&HT[j]>HT[i]+k*1.15+.5){sh=1;break}}
    let occ=0;for(const[dx,dy]of[[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(MT[j]>=0)occ+=Math.max(0,HT[j]-HT[i])}occ=Math.min(1,occ/occR);
    let v=(.22+.78*Math.max(0,dl))*(1-.55*sh)*(1-(MT[i]===cav?.25:.6)*occ);if(MT[i]===cav)v*=.45+.55*Math.max(0,dl);lv[i]=v;
    const c={i,x,y,mat:MT[i],v,sh,nx,ny,fl:F.FL[i],R:rp(MT[i])};if(o.tex)o.tex(c);const R=c.R;v=c.v;
    const bay=SKD.BAY[y&3][x&3]/16-.5;let k=Math.round(Math.max(0,Math.min(1,v))*(R.length-1)+bay*dith);k=Math.max(0,Math.min(R.length-1,k));let col=R[k];
    if(o.post)col=o.post(c,col)||col;out[i]=col}
  // crease where a form tucks under a higher one; lit lip where an edge drops away
  const lipI=o.lip!=null?o.lip:8,fin=out.slice();
  if(o.lips!==false)for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(MT[i]<0||!out[i])continue;const R=rp(MT[i]);
    const up=y>0?i-W:-1,lf=x>0?i-1:-1,jump=(a,b)=>a>=0&&b>=0&&MT[a]>=0&&MT[b]>=0&&HT[a]-HT[i]>4&&HT[a]-HT[i]>2*Math.abs(HT[i]-HT[b])+2;if(jump(up,y<H-1?i+W:-1)||jump(lf,x<W-1?i+1:-1))fin[i]=R[0];
    else if((y<H-1&&MT[i+W]>=0&&HT[i+W]<HT[i]-4&&HT[i]-HT[i+W]>2*Math.abs((up>=0&&MT[up]>=0?HT[up]:HT[i])-HT[i])+2)&&lv[i]>.35&&MT[i]!==cav)fin[i]=R[Math.min(lipI,R.length-2)]}
  // bounce light from the ground along the lower right of each form
  const bw=o.bounceWhere||((x,y)=>x>W*.45||y>H*.6),bI=o.bounce!=null?o.bounce:3;
  if(bI>=0)for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(MT[i]<0||!out[i]||MT[i]===cav||lv[i]>.42)continue;const edge=(x<W-1&&MT[i+1]<0)||(y<H-1&&MT[i+W]<0)||(x<W-2&&MT[i+2]<0)||(y<H-2&&MT[i+2*W]<0);
    if(edge&&bw(x,y)){const R=rp(MT[i]);fin[i]=R[Math.min(R.length-1,bI)]}}
  // outline the silhouette (of the mask, if shading a part)
  const OUT=o.outline||'#1a100c',res=fin.slice(),on=i=>mask?!!mask[i]&&!!fin[i]:!!fin[i];
  if(o.outline!==false)for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(on(i))continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&on(yy*W+xx)){res[i]=OUT;break}}}
  return{px:res,lv}}

// ---------- sink: a heap of earth swallows the base, piled highest against the form ----------
function sdSink(res,F,o){const{W,H,N,MT}=F,h1=SKD.h1,fbm=SKD.fbm,ex=o.exclude||[];let sx0=W,sx1=0;for(let i=0;i<N;i++)if(MT[i]>=0&&!ex.includes(MT[i])){const x=i%W;sx0=Math.min(sx0,x);sx1=Math.max(sx1,x)}
  const mcx=(sx0+sx1)/2+2,mcy=o.cy,mrx=(sx1-sx0)/2+8,mry=o.ry||8,bul=o.bulge!=null?o.bulge:12;
  const top=x=>{const u=(x+.5-mcx)/mrx;if(Math.abs(u)>=1)return 1e9;return mcy-mry*Math.sqrt(1-u*u)-bul*Math.exp(-Math.pow((x-mcx)/38,2))-2.5*fbm(x*.13,3)},
    bot=x=>{const u=(x+.5-mcx)/mrx;return Math.abs(u)>=1?-1e9:mcy+mry*.62*Math.sqrt(1-u*u)};
  const EARTH=o.earth||['#1c140c','#2c2014','#3e2e1c','#524026','#685232','#7e6640','#94784e'],GRASS=o.grass||['#1a3216','#24441c','#2e5424','#3a6a2a','#4a7c32','#5e9a3e'],id=(x,y)=>y*W+x;
  for(let x=0;x<W;x++){const ty=top(x),by=bot(x);if(ty>H)continue;
    for(let k=1;k<=3;k++){const y=Math.floor(ty)-k;if(y>=0&&res[id(x,y)]&&MT[id(x,y)]>=0)res[id(x,y)]=SKD.darken(res[id(x,y)],.62+k*.1)}
    for(let y=Math.max(0,Math.floor(ty));y<H;y++){const i=id(x,y),t=(y-ty)/Math.max(1,by-ty),u=(x+.5-mcx)/mrx;
      if(y>by+2){res[i]=null;continue}
      const edge=Math.min(1,(by+2-y)/4,(1-Math.abs(u))*10),bay=SKD.BAY[y&3][x&3]/16;
      if(edge<bay){res[i]=null;continue}
      let v=.6-.34*t-.22*u+.18*(fbm(x*.3,y*.3)-.5);if(y-ty<1.2)v+=.12;
      const grassy=fbm(x*.11+9,y*.16)>.55||t>.7&&h1(x,y)<.6;let R=grassy?GRASS:EARTH;
      if(!grassy&&h1(x*7,y*3)<.06)R=['#2a2a2c','#44444a','#66666a','#8a8a88','#a8a8a4','#c0beb8','#d6d4ce'];
      let k=Math.round(Math.max(0,Math.min(1,v))*(R.length-1)+(bay-.5)*.5);res[i]=R[Math.max(0,Math.min(R.length-1,k))];MT[i]=5}
    if(h1(x,17)<.55){const hgt=2+Math.floor(h1(x,23)*5),lean=h1(x,29)<.5?0:(h1(x,31)<.5?-1:1);for(let k=0;k<hgt;k++){const y=Math.floor(ty)-1-k,xx=x+(k>hgt*.6?lean:0);if(y>=0&&xx>=0&&xx<W)res[id(xx,y)]=GRASS[Math.min(GRASS.length-1,1+((k+(h1(x,37)*3|0))%4))]}}}
  for(const[rx,ry,r]of[[mcx-mrx*.72,0,4.5],[mcx-mrx*.55,0,2.8],[mcx+mrx*.62,0,4],[mcx+mrx*.78,0,2.6],[mcx+mrx*.08,0,2.4]]){const cy=top(Math.round(rx))+4+r*.3;
    for(let y=Math.floor(cy-r);y<=cy+1;y++)for(let x=Math.floor(rx-r-1);x<=rx+r+1;x++){if(x<0||y<0||x>=W||y>=H)continue;const u=(x+.5-rx)/(r+1),w=(y+.5-cy)/r;if(u*u+w*w>1)continue;
      const R=['#1e1e20','#34343a','#4e4e54','#6a6a6c','#88888a','#a6a6a2'],v=.65-u*.35-w*.45;res[id(x,y)]=(u*u+w*w>.72)?'#1a1614':R[Math.max(0,Math.min(5,Math.round(v*5)))]}}
  return res}
function sdCanvas(px,W,H,x0,y0,w,h){x0=x0||0;y0=y0||0;w=w||W;h=h||H;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),id=g.createImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const col=px[(y+y0)*W+x+x0];if(!col)continue;const k=(y*w+x)*4,v=SKD.hex(col);id.data[k]=v[0];id.data[k+1]=v[1];id.data[k+2]=v[2];id.data[k+3]=255}
  g.putImageData(id,0,0);return c}
