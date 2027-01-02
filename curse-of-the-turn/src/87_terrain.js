// ================= terrain: nothing in nature is drawn with a ruler =================
// Paths fray into the grass and the grass creeps back over them. Walls crumble at the edges, cliffs show
// broken faces with rubble at their feet, and the ground darkens where the rock leans over it.
// Collision never changes: every edge moves only inside its own tile, so what you see is still where you can walk.
const BAYER4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
const hex2=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const mulc=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
// a tile test smoothed across pixels: 1 at a matching tile's centre, .5 on its shared edge, 0 at a non-matching centre
function tileField(test){const gw=MW+2,gh=MH+2,v=new Float32Array(gw*gh);for(let y=-1;y<=MH;y++)for(let x=-1;x<=MW;x++)v[(y+1)*gw+x+1]=test(x,y)?1:0;
  return(px,py)=>{const fx=(px+.5)/TW+.5,fy=(py+.5)/TH+.5;let ix=Math.floor(fx),iy=Math.floor(fy);if(ix<0)ix=0;if(iy<0)iy=0;if(ix>gw-2)ix=gw-2;if(iy>gh-2)iy=gh-2;
    const tx=fx-ix,ty=fy-iy,i=iy*gw+ix,a=v[i],b=v[i+1],c=v[i+gw],d=v[i+gw+1];return a+(b-a)*tx+(c-a)*ty+(a-b-c+d)*tx*ty}}
const put=(d,i,c,k)=>{d[i]=c[0]*k;d[i+1]=c[1]*k;d[i+2]=c[2]*k;d[i+3]=255};

// ---------- paths: worn dirt with a frayed, dithered edge; grass leans over it and grows back through it ----------
function bakePaths(img,W,H){const d=img.data,seed=hashStr(cur.id),BI=BIOME[B.biome],pc=BI.path||BI.c,gc=BI.c,P=grid(0);
  for(const[x,y]of pathTiles)P[y][x]=1;
  const F=tileField((x,y)=>inb(x,y)&&P[y][x]===1),N1=gnoise(rng(seed+21),11,W,H),N2=gnoise(rng(seed+22),3,W,H),NG=gnoise(rng(seed+23),6,W,H);
  const done=new Uint8Array(MW*MH),edges=[];
  for(const[x0,y0]of pathTiles)for(let y=y0-1;y<=y0+1;y++)for(let x=x0-1;x<=x0+1;x++){if(!inb(x,y)||done[y*MW+x])continue;done[y*MW+x]=1;if(map[y][x]===3||map[y][x]===1)continue;
    for(let py=y*TH;py<y*TH+TH;py++)for(let px=x*TW;px<x*TW+TW;px++){const f=F(px,py);if(f<.1)continue;
      const n=N1(px,py)*.72+N2(px,py)*.28,v=f+(n-.5)*.72,th=.5+BAYER4[(py&3)*4+(px&3)]*.18,i=(py*W+px)*4;
      if(v<th){if(v>th-.1){d[i]*=.88;d[i+1]*=.9;d[i+2]*=.86}continue} // trodden grass just off the path
      const dep=v-.5,g=NG(px,py),h=hash(px*3+1,py*5+2);
      if(g>.6&&dep<(g-.6)*1.5&&h<.7||h<.012){put(d,i,gc[2+((hash(py,px)*2.99)|0)],1);continue} // grass reclaiming the little-used parts
      const k=dep<.045?.74:dep<.1?.86:dep>.34?1.05:1;
      put(d,i,pc[clamp(Math.floor(n*2.4+h*1.6+(dep>.3?.5:0)),0,3)],k);
      if(dep<.05&&h>.86)edges.push(px,py)}}
  return edges}
// tufts that lean out over a path's edge, drawn after the pixels go down
function pathTufts(g,edges){const BI=BIOME[B.biome],lt=BI.t[0],dk=BI.t[1];
  for(let i=0;i<edges.length;i+=2){const px=edges[i],py=edges[i+1],n=2+((hash(px,py*3)*3)|0);
    for(let b=0;b<n;b++){const bx=px+b-1,hgt=2+((hash(bx*7,py+b)*3)|0),lean=hash(bx,py*9+b)<.5?-1:1;g.fillStyle=b%2?dk:lt;g.fillRect(bx,py-hgt+1,1,hgt);g.fillRect(bx+lean,py-hgt,1,1)}}}

// ---------- walls: crumbling outlines, lit rock tops, broken faces, rubble and shade at their feet ----------
const WSTY={village:'earth',blossom:'earth',cave:'rock',fort:'rock',shroom:'shroom',snow:'snow',temple:'masonry'};
// From a higher lens the top of a wall is deeper: that part of the picture is drawn as deep as the ground under it, so no floor shows between two rows.
function wallRow(im,sx,w,x,y,dw){const k=C3.active&&C3.pit?Math.max(1,C3.sp*TW/TH):1;if(k<1.02){ctx.drawImage(im,sx,0,w,WRH,x,y,dw||w,WRH);return}const q=TH*(k-1);ctx.drawImage(im,sx,0,w,TH,x,y-q,dw||w,TH+q+.6);ctx.drawImage(im,sx,TH,w,WRH-TH,x,y+TH,dw||w,WRH-TH)}
const WRH=TH+WH+6; // a wall row's canvas: the tile's top, its face below, and room for rubble
function bakeWalls(img,W,H){
  // a place without one wall in it needs no pictures of walls: every row is the same empty dot
  if(!map.some(r=>r.includes(1))){const c=document.createElement('canvas');c.width=c.height=1;return map.map(()=>c)}
  const gd=img.data,sty=WSTY[cur.bio]||'rock',seed=hashStr(cur.id)+77,isW=(x,y)=>!inb(x,y)||map[y][x]===1,F=tileField(isW);
  const amp={rock:.66,shroom:.62,earth:.56,snow:.5,masonry:.34}[sty],bias={rock:.15,shroom:.15,earth:.12,snow:.12,masonry:.08}[sty];
  const N1=gnoise(rng(seed),8,W,H),N2=gnoise(rng(seed+1),2.5,W,H),NL=gnoise(rng(seed+2),sty==='earth'?3.5:sty==='snow'?9:5.5,W,H),NC=gnoise(rng(seed+3),16,W,H),NJ=gnoise(rng(seed+4),4,W,H+40);
  const M=new Uint8Array(W*H);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]!==1)continue;let inner=true;for(let dy=-1;dy<=1&&inner;dy++)for(let dx=-1;dx<=1;dx++)if(!isW(x+dx,y+dy)){inner=false;break}
    for(let py=y*TH;py<y*TH+TH;py++)for(let px=x*TW;px<x*TW+TW;px++){if(inner||F(px,py)+(N1(px,py)*.75+N2(px,py)*.25-.5)*amp-bias>.5)M[py*W+px]=1}}
  // tidy: no lone specks of rock or pinholes
  for(let py=1;py<H-1;py++)for(let px=1;px<W-1;px++){const i=py*W+px,n=M[i-1]+M[i+1]+M[i-W]+M[i+W];if(M[i]&&n<=1)M[i]=0;else if(!M[i]&&n>=3)M[i]=1}
  // distance in from the edge (the map's border counts as more wall)
  const D=new Uint8Array(W*H);for(let i=0;i<W*H;i++)D[i]=M[i]?9:0;
  for(let py=0;py<H;py++)for(let px=0;px<W;px++){const i=py*W+px;if(!D[i])continue;let m=D[i];if(px>0)m=Math.min(m,D[i-1]+1);if(py>0)m=Math.min(m,D[i-W]+1);D[i]=m}
  for(let py=H-1;py>=0;py--)for(let px=W-1;px>=0;px--){const i=py*W+px;if(!D[i])continue;let m=D[i];if(px<W-1)m=Math.min(m,D[i+1]+1);if(py<H-1)m=Math.min(m,D[i+W]+1);D[i]=m}
  const top=B.top.map(hex2),face=B.face.map(hex2),dots=B.dots.map(hex2);
  const rocky=sty==='rock'||sty==='shroom',TP=rocky?[mulc(top[0],.46),mulc(top[0],.7),mulc(top[1],.86),top[1],mixc(top[2],[255,240,210],.12)]:[mulc(top[0],.66),top[0],top[1],top[2],mixc(top[2],[255,255,255],sty==='snow'?.5:.16)],
    FP=rocky?[mulc(face[0],.42),mulc(face[0],.66),mulc(face[0],.86),face[1],mixc(face[2],[255,240,210],.1)]:[mulc(face[0],.62),face[0],face[1],face[2],mixc(face[2],[255,250,230],.2)];
  const moss=mixc(top[1],hex2(sty==='shroom'?'#2c4a3a':'#3a5a2c'),.5),mossL=mixc(top[2],hex2(sty==='shroom'?'#3e6a50':'#5a7a3a'),.45),grassF=[hex2(B.top[2]),mixc(hex2(B.top[2]),[160,200,110],.35),hex2(B.top[1])];
  const hgt=(px,py)=>{const i=py*W+px;return Math.min(D[i]||0,6)*(sty==='earth'?.35:.55)+NL(px,py)*(sty==='snow'?3:5)+N2(px,py)*(sty==='snow'?.4:1.3)};
  const HG=new Float32Array(W*H);for(let i=0;i<W*H;i++)if(M[i]){const px=i%W,py=(i/W)|0;HG[i]=hgt(px,py)}
  const rows=[];for(let y=0;y<MH;y++){const c=document.createElement('canvas');c.width=W;c.height=WRH;rows.push(c)}
  const RI=rows.map(c=>c.getContext('2d').createImageData(W,WRH));
  const V=new Uint8Array(W*H); // what the wall covers on screen, in ground space, for shade at its feet
  const setV=(px,wy)=>{if(wy>=0&&wy<H)V[wy*W+px]=1};
  // faces first, so the rock tops above can overlap them
  const lips=[];
  for(let px=0;px<W;px++)for(let py=0;py<H-1;py++){const i=py*W+px;if(!M[i]||M[i+W])continue;
    const r=(py/TH)|0,rT=r*TH;let j=Math.round((NJ(px,py+20)-.5)*8+(sty==='earth'?-1:0));j=clamp(j,-3,3);
    let k2=0;while(k2<j&&py+1+k2<H&&!M[(py+1+k2)*W+px])k2++;j=Math.min(j,k2);
    const L=WH+j,ri=RI[r].data,col=hash(px*13,r*7);
    for(let k=0;k<L;k++){const cy=py-rT+1+k;if(cy<0||cy>=WRH)continue;const wy=py-WH+1+k;let lv,c;
      if(sty==='earth'){const fr=1+((hash(px,py*3)*3.2)|0);
        if(k<fr){c=grassF[(hash(px*5,k+py)*2.99)|0];lv=-9}
        else{const s=Math.sin((wy+N1(px,wy+9)*10)*1.2);lv=2+(s>.55?1:s<-.6?-1:0);if(col<.1&&k<fr+2+((col*60)|0))lv=0;if(hash(px*3,wy)<.04)lv=3}}
      else if(sty==='masonry'){const row=Math.floor((k+1)/4),jt=(px+(row%2)*5)%10===0;lv=(k+1)%4===0||jt?1:2+(hash(px>>2,row+r*9)<.3?-1:0);if(hash(px,wy*3)<.05)lv=1}
      else{const s=NL(px*1.6,wy*.22+py*.5)*.75+N2(px,wy)*.25;lv=Math.round(1.6+(s-.45)*5+BAYER4[(wy&3)*4+(px&3)]*.8);if(lv!==lv)lv=2;if(k>1&&Math.abs(NC(px*2.5,wy*.1)-.5)<.012)lv=0}
      if(lv>-9){if(k===0)lv=sty==='snow'?4:Math.max(lv,3);else if(k===1&&sty!=='earth')lv=Math.max(lv,2);if(k>=L-2)lv=Math.max(0,lv-(k===L-1?2:1));c=FP[clamp(lv,0,4)]}
      if(sty==='snow'&&k<1+((hash(px,py)*3)|0))c=TP[4];
      if((sty==='masonry'||sty==='shroom')&&k>L-5&&NL(px,wy)>.6)c=k>L-3?moss:mossL;
      put(ri,(cy*W+px)*4,c,1);setV(px,wy)}
    lips.push(px,py,j,r)}
  // rock tops: lit from the upper left, with a bright front rim, cracks, specks and moss
  for(let py=0;py<H;py++){const r=(py/TH)|0,rT=r*TH,ri=RI[r].data;for(let px=0;px<W;px++){const i=py*W+px;if(!M[i])continue;
    const dd=D[i],up=py>0&&!M[i-W],dn=py<H-1&&!M[i+W],sd=(px>0&&!M[i-1])||(px<W-1&&!M[i+1]);let lv,c;
    if(dd<=1){lv=0}else if(dd===2&&py<H-2&&!M[i+2*W]){lv=4}
    else{const ia=Math.max(0,i-W-1),ib=Math.min(W*H-1,i+W+1),a=M[ia]?HG[ia]:HG[i]-.6,b=M[ib]?HG[ib]:HG[i]-.6;lv=Math.round(2+(a-b)*(sty==='earth'?1.6:1.15)+BAYER4[(py&3)*4+(px&3)]*.9);
      if(dd===3&&py<H-3&&!M[i+3*W])lv=Math.max(lv,3);if(rocky&&dd>5)lv-=1;
      if((rocky||sty==='masonry')&&dd>3&&Math.abs(NC(px,py)-.5)<.007){lv=0;}else if((rocky||sty==='masonry')&&dd>3&&Math.abs(NC(px-1,py-1)-.5)<.007)lv=Math.min(4,lv+1);
      if(sty==='masonry'&&dd>1&&((py%9===0)||((px+(((py/9)|0)%2)*6)%12===0))&&hash(px>>1,py>>1)>.25)lv=Math.min(lv,1)}
    c=TP[clamp(lv,0,4)];
    if(sty==='earth'&&dd>1&&hash(px*7,py*3)<.07)c=TP[clamp(lv+1,0,4)];
    if((sty==='shroom'||sty==='masonry')&&dd>1){const m=NL(px,py)+N2(px,py)*.12;if(m>.74)c=m>.8&&lv>=2?mossL:moss}
    if(dd>2&&hash(px*13+5,py*7+3)<.004)c=dots[(hash(px,py)*dots.length)|0];
    put(ri,((py-rT)*W+px)*4,c,1);setV(px,py-WH)}}
  // rubble at the feet of the faces: shaded little stones (moss tufts and glowcaps where they fit)
  const stone=(ri,cx,cy,rad,cs)=>{for(let yy=-rad;yy<=rad;yy++)for(let xx=-rad-1;xx<=rad+1;xx++){const e=(xx*xx)/((rad+1)*(rad+1))+(yy*yy)/(rad*rad||1);if(e>1.05)continue;const x=cx+xx,y=cy+yy;if(x<0||x>=W||y<0||y>=WRH)continue;
    const l=-xx*.5-yy*.8+(e>.7?-1:0);put(ri,(y*W+x)*4,cs[clamp(Math.round(2+l),0,4)],1)}};
  for(let i=0;i<lips.length;i+=4){const px=lips[i],py=lips[i+1],j=lips[i+2],r=lips[i+3],h=hash(px*3,py*11+1);
    const fy=py+j;for(let k=1;k<=6;k++){const wy=fy+k;if(wy>=H||V[wy*W+px]||M[wy*W+px])break;const gi=(wy*W+px)*4,f=[.52,.64,.75,.84,.91,.96][k-1];gd[gi]*=f;gd[gi+1]*=f;gd[gi+2]*=f*1.02;
      if(k<=3&&hash(px*5,wy*3)<.1){const c=FP[(hash(wy,px)*3.99)|0];put(gd,gi,c,.9)}}
    if(sty==='earth'){if(h<.05){const ri=RI[r].data,cy=py-r*TH+WH+j;for(let b=0;b<3;b++){const bx=px+b-1,hh=2+((hash(bx,py)*3)|0);for(let q=0;q<hh;q++)if(cy-q>=0&&cy-q<WRH&&bx>=0&&bx<W)put(ri,((cy-q)*W+bx)*4,grassF[(b+q)%3],q?1:.8)}}continue}
    if(h<.07){const rad=1+((hash(px,py*7)*2.2)|0);stone(RI[r].data,px+1,py-r*TH+WH+j+rad-1,rad,FP)}
    else if(sty==='shroom'&&h<.085){const ri=RI[r].data,cy=py-r*TH+WH+j+1,cc=hex2(hash(px,py)<.5?'#7ae0e8':'#c070ff');if(cy<WRH-1){put(ri,(cy*W+px)*4,[216,204,184],1);put(ri,((cy-1)*W+px)*4,cc,1);if(px>0)put(ri,((cy-1)*W+px-1)*4,cc,.8);if(px<W-1)put(ri,((cy-1)*W+px+1)*4,cc,.8)}}}
  // soft shade beside the rock on the open ground
  for(let py=0;py<H;py++)for(let px=1;px<W-1;px++){const i=py*W+px;if(V[i]||M[i])continue;const n=V[i-1]+V[i+1];if(!n)continue;const f=n>1?.7:.8,gi=i*4;gd[gi]*=f;gd[gi+1]*=f;gd[gi+2]*=f}
  for(let y=0;y<MH;y++)rows[y].getContext('2d').putImageData(RI[y],0,0);
  return rows}

// indoor rooms keep straight walls: they were built, not grown
function bakeWallsBuilt(W){const rows=[];
  for(let y=0;y<MH;y++){const c=document.createElement('canvas');c.width=W;c.height=WRH;const w=c.getContext('2d');rows.push(c);
    for(let x=0;x<MW;x++){if(map[y][x]!==1)continue;const X=x*TW,south=y+1<MH&&map[y+1][x]!==1,north=y>0&&map[y-1][x]!==1;
      w.fillStyle=B.top[1];w.fillRect(X,0,TW,TH);
      for(let i=0;i<8;i++){const h1=hash(x*31+i,y*17-i),h2=hash(x*7-i,y*29+i*3);w.fillStyle=B.top[h1<.5?0:2];w.fillRect(X+(h1*TW|0)-3,(h2*TH|0)-2,6,4)}
      if(north){w.fillStyle=B.face[2];w.fillRect(X,0,TW,1);w.fillStyle='rgba(255,255,255,.08)';w.fillRect(X,1,TW,1)}
      if(x>0&&map[y][x-1]!==1){w.fillStyle='rgba(0,0,0,.28)';w.fillRect(X,0,2,TH)}
      if(x<MW-1&&map[y][x+1]!==1){w.fillStyle='rgba(0,0,0,.28)';w.fillRect(X+TW-2,0,2,TH)}
      if(south){const fy=TH;w.fillStyle=B.face[1];w.fillRect(X,fy,TW,WH);w.fillStyle=B.face[2];w.fillRect(X,fy,TW,2);w.fillStyle=B.face[0];
        for(let yy=fy+4;yy<fy+WH;yy+=3)for(let xx=X;xx<X+TW;xx++)if(hash(xx,yy+y*7)<.7)w.fillRect(xx,yy,1,1);
        for(let i=0;i<3;i++){const h=hash(x*5+i,y*3);w.fillRect(X+(h*TW|0),fy+2,1,WH-2)}
        w.fillStyle='rgba(0,0,0,.25)';w.fillRect(X,fy+WH-2,TW,2);
        if(x>0&&map[y][x-1]!==1){w.fillStyle='rgba(0,0,0,.3)';w.fillRect(X,fy,2,WH)}if(x<MW-1&&map[y][x+1]!==1){w.fillStyle='rgba(255,255,255,.06)';w.fillRect(X+TW-2,fy,2,WH)}}}}
  return rows}
