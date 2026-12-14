// ================= the giant skull, turned to stone =================
// Reworks the shared kit's flat giantSkull for this game, keeping its face-on design (round crown, two great
// sockets, the nose, hanging teeth, the curled horn and the trailing spine) but built as layered relief: every part is a raised form with its own height,
// lit from the upper left, with shadows cast from higher layers onto lower ones, occlusion in the hollows,
// a lit lip on every upper edge, and a fossil surface (mineral strata, calcite crust, carved cracks, pores, lichen).
function fossilFront(opt){opt=opt||{};const W=138,H=112,OX=1,OY=1;
  const h1=(x,y)=>{let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
  const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,s=t=>t*t*(3-2*t);const a=h1(xi,yi),b=h1(xi+1,yi),c=h1(xi,yi+1),d=h1(xi+1,yi+1);return a+(b-a)*s(xf)+(c-a)*s(yf)+(a-b-c+d)*s(xf)*s(yf)};
  const fbm=(x,y)=>vn(x,y)*.5+vn(x*2.1,y*2.1)*.3+vn(x*4.7,y*4.7)*.2;
  const N=W*H,HT=new Float32Array(N).fill(-1e9),MT=new Int8Array(N).fill(-1),NX=new Float32Array(N),NY=new Float32Array(N);
  const id=(x,y)=>y*W+x;
  // put a raised form: f(x,y) returns [height,nx,ny] or null; mat: 0 bone, 1 tooth, 2 horn, 3 rock, 4 socket
  const layer=(x0,y0,x1,y1,f,mat,mode)=>{for(let y=Math.max(0,y0|0);y<Math.min(H,y1);y++)for(let x=Math.max(0,x0|0);x<Math.min(W,x1);x++){const r=f(x+.5,y+.5);if(!r)continue;const i=id(x,y);
      if(mode==='cut'){if(HT[i]>-1e8&&r[0]<HT[i]){HT[i]=r[0];NX[i]=r[1];NY[i]=r[2];MT[i]=mat}continue}
      if(mode==='add'){if(HT[i]>-1e8){HT[i]+=r[0];NX[i]+=r[1];NY[i]+=r[2];if(mat>=0)MT[i]=mat}continue}
      if(r[0]>HT[i]){HT[i]=r[0];NX[i]=r[1];NY[i]=r[2];MT[i]=mat}}};
  const dome=(cx,cy,rx,ry,hgt,base)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1)return null;const z=Math.sqrt(1-d);return[base+hgt*z,u*.9,v*.9]};
  // 1 behind: the curled horn, a tapering ridged tube wound round (117,28)
  for(let a=-2.7;a<=2.7;a+=.004){const t=(a+2.7)/5.4,rr=17-t*12,th=Math.max(1.6,9.5-t*7.8),cx=117+OX,cy=28+OY,ridge=Math.pow(Math.abs(Math.sin(t*38)),4)*.9;
    const px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr,nxr=Math.cos(a),nyr=Math.sin(a);
    for(let k=-th/2;k<=th/2;k+=.5){const x=Math.round(px+nxr*k),y=Math.round(py+nyr*k);if(x<0||y<0||x>=W||y>=H)continue;const s=k/(th/2),z=Math.sqrt(Math.max(0,1-s*s)),i=id(x,y),hh=6+th*.5*z+ridge;if(hh>HT[i]){HT[i]=hh;NX[i]=nxr*s*.9;NY[i]=nyr*s*.9;MT[i]=2}}}
  // 2 behind: the tail of spine trailing off to the lower right, in knuckled segments
  for(let t=0;t<=1;t+=.004){const x0=92+OX+t*34,y0=86+OY+Math.sin(t*2.6)*-6+t*16,w=5.4-t*4.2,knuck=1+.35*Math.pow(Math.abs(Math.sin(t*15)),6);
    for(let k=-w*knuck/2;k<=w*knuck/2;k+=.5){const x=Math.round(x0),y=Math.round(y0+k+w/2),i=id(x,y);if(x<0||y<0||x>=W||y>=H)continue;const s=k/(w*knuck/2),z=Math.sqrt(Math.max(0,1-s*s)),hh=4+w*.6*z;if(hh>HT[i]){HT[i]=hh;NX[i]=-.2;NY[i]=s*.9;MT[i]=0}}}
  // 3 the cranium dome and 4 the jaw mass
  layer(0,0,W,H,dome(62+OX,46+OY,52,44,30,8),0);
  layer(0,64,W,H,(x,y)=>{const r=dome(62+OX,82+OY,36,16,16,10)(x,y);return r&&y>64+OY?r:null},0);
  // the dark shadow-side wedge the old skull had on its left, now a true plane: the temple, set back
  layer(0,0,W,H,(x,y)=>{const u=(x-(20+OX))/12,v=(y-(44+OY))/22;return u*u+v*v<1?[-3*(1-u*u-v*v),.25,0]:null},-1,'add');
  // 5 brow ridges standing proud over each socket, 6 cheekbones, 7 the muzzle plate between them
  for(const[cx,cy,rx,ry]of[[42,50,14,15],[84,48,13,14]]){const X=cx+OX,Y=cy+OY;
    layer(X-rx-8,Y-ry-8,X+rx+8,Y+4,(x,y)=>{const u=(x-X)/(rx+5),v=(y-Y)/(ry+5),d=Math.sqrt(u*u+v*v);if(d>1.02||d<.66||y>Y+1)return null;const s=(d-.84)/.18;return[5*Math.sqrt(Math.max(0,1-s*s)),u*.5,-.6+s*.4]},-1,'add')}
  for(const[cx,cy]of[[24,70],[100,68]])layer(0,0,W,H,(x,y)=>{const u=(x-cx-OX)/11,v=(y-cy-OY)/8,d=u*u+v*v;return d<1?[4.5*Math.sqrt(1-d),u*.6,v*.6]:null},-1,'add');
  layer(0,0,W,H,(x,y)=>{const u=(x-63-OX)/15,v=(y-70-OY)/15,d=u*u+v*v;return d<1?[4*Math.sqrt(1-d),u*.5,v*.5]:null},-1,'add');
  // 8 the hollows: deep eye sockets with sloping inner walls; the nose; the space under the upper teeth
  const socket=(cx,cy,rx,ry,depth)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=Math.sqrt(u*u+v*v);if(d>1)return null;const wall=Math.min(1,(1-d)*4.5),base=HT[id(Math.floor(x),Math.floor(y))];return[base-depth*wall,-u*1.4*(1-wall*.6),-v*1.4*(1-wall*.6)]};
  layer(0,0,W,H,socket(42+OX,50+OY,14,15,26),4,'cut');layer(0,0,W,H,socket(84+OX,48+OY,13,14,26),4,'cut');
  const tri=(pts)=>(x,y)=>{let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside}return inside?[HT[id(Math.floor(x),Math.floor(y))]-14,0,-.3]:null};
  layer(0,0,W,H,tri([[57+OX,60+OY],[50+OX,76+OY],[58+OX,79+OY],[63+OX,63+OY]]),4,'cut');layer(0,0,W,H,tri([[68+OX,60+OY],[76+OX,76+OY],[69+OX,79+OY],[65+OX,63+OY]]),4,'cut');
  for(let y=87+OY;y<H;y++)for(let x=31+OX;x<96+OX;x++){const i=id(x,y);HT[i]=-1e9;MT[i]=-1}
  // 9 the upper teeth hanging in front, each a worn peg with its own roundness; some snapped
  const TEETH=[[34,8,20,1],[45,9,9,0],[57,8,14,2],[68,9,6,1],[80,9,18,0]];
  for(const[tx,tw,tl,jag]of TEETH)for(let y=82;y<84+tl;y++)for(let x=tx;x<tx+tw;x++){const taper=y>84+tl-5?(y-(84+tl-5))*.8:0,xa=tx+taper,xb=tx+tw-taper;if(x+.5<xa||x+.5>xb)continue;if(y===84+tl-1&&(x+jag)%3===0)continue;
    const s=((x+.5)-(xa+xb)/2)/((xb-xa)/2),z=Math.sqrt(Math.max(0,1-s*s)),i=id(x+OX,y+OY);const hh=26+4*z-(y>84+tl-4?2:0);if(hh>HT[i]){HT[i]=hh;NX[i]=s*.85;NY[i]=y<85?-.5:.1;MT[i]=1}}
  // chips knocked out of the silhouette, and pits weathered into the stone
  for(let a=0;a<6.283;a+=.05){if(h1(a*10,3)>.16)continue;const cx=62+OX+Math.cos(a)*52,cy=46+OY+Math.sin(a)*44,r=1.5+h1(a,7)*2.5;
    for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){if(x<0||y<0||x>=W||y>=H)continue;const i=id(x,y);if(MT[i]===0&&Math.hypot(x-cx,y-cy)<r&&y<84){HT[i]=-1e9;MT[i]=-1}}}
  for(let k=0;k<140;k++){const x=Math.floor(h1(k,1)*W),y=Math.floor(h1(k,2)*H*.8),i=id(x,y);if(MT[i]!==0)continue;HT[i]-=2.5;if(h1(k,3)<.4&&x+1<W&&MT[i+1]===0)HT[i+1]-=2}
  // calcite: a raised crust built up where water stood on the upper surfaces
  const CA=new Uint8Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(MT[i]!==0||NY[i]>-.28)continue;const cn=fbm(x*.11+20,y*.11);if(cn>.585){CA[i]=1;HT[i]+=1.2+(cn-.585)*6}}
  // carved cracks: grooves with a dark side and a lit lip
  const crack=(pts)=>{for(let k=0;k<pts.length-1;k++){const[ax,ay]=pts[k],[bx,by]=pts[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay));for(let s=0;s<=n;s++){const x=Math.round(ax+(bx-ax)*s/n)+OX,y=Math.round(ay+(by-ay)*s/n)+OY,i=id(x,y);if(MT[i]===0){HT[i]-=3.5;NX[i]=.7;NY[i]=.5;const j=id(x+1,y);if(MT[j]===0){NX[j]=-.5;NY[j]=-.6}}}}};
  crack([[40,8],[46,18],[43,26],[50,34],[47,38]]);crack([[20,40],[28,46],[26,54],[30,58]]);crack([[92,20],[98,30],[104,32],[108,38]]);crack([[30,76],[36,84]]);crack([[64,4],[61,12],[66,20]]);crack([[100,74],[106,80]]);
  // ---- turn it: every column of relief becomes solid (the crown mirrored into a full rounded skull, the
  // horn, teeth, spine and stones given their own thickness), then the whole is yawed to the right and
  // redrawn nearest-surface-first, so its left side, the inner socket walls and the sides of each layer show
  const yaw=(opt.yaw!=null?opt.yaw:20)*Math.PI/180,cs=Math.cos(yaw),sn=Math.sin(yaw),CX=62+OX;
  const ZB=new Float32Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(MT[i]<0)continue;const u=(x+.5-CX)/52,v=(y+.5-46-OY)/44,d=u*u+v*v,ju=(x+.5-CX)/36,jv=(y+.5-82-OY)/16,jd=ju*ju+jv*jv;
    const m=MT[i];ZB[i]=m===1?HT[i]-7:m===2?6-(HT[i]-6):m===3?6-(HT[i]-6)*.8:d<1?8-28*Math.sqrt(1-d):jd<1?10-15*Math.sqrt(1-jd):4-(HT[i]-4)}
  if(yaw){let lo=1e9,hi=-1e9;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(MT[i]<0)continue;for(const z of[ZB[i],HT[i]]){const X=(x+.5-CX)*cs+z*sn;lo=Math.min(lo,X);hi=Math.max(hi,X)}}
    const shift=W/2-(lo+hi)/2;
    const H2=new Float32Array(N).fill(-1e9),M2=new Int8Array(N).fill(-1),X2=new Float32Array(N),Y2=new Float32Array(N),C2=new Uint8Array(N),TU=new Float32Array(N),TV=new Float32Array(N);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(MT[i]<0)continue;const zf=HT[i],zb=Math.min(ZB[i],zf-.5),left=x>0&&MT[i-1]>=0?HT[i-1]:-1e9;
      for(let z=zf;z>=zb;z-=.5){const X=Math.floor((x+.5-CX)*cs+z*sn+shift),D=-(x+.5-CX)*sn+z*cs;if(X<0||X>=W)continue;const j=id(X,y);if(D<=H2[j])continue;
        let nx,ny,nz;if(z>zf-.75){nx=NX[i];ny=NY[i];nz=Math.sqrt(Math.max(.05,1-nx*nx-ny*ny))}else if(z<zb+.75){nx=NX[i];ny=NY[i];nz=-Math.sqrt(Math.max(.05,1-nx*nx-ny*ny))}else if(z>left){nx=-1;ny=0;nz=0}else{nx=1;ny=0;nz=0}
        H2[j]=D;M2[j]=MT[i];X2[j]=nx*cs+nz*sn;Y2[j]=ny;C2[j]=z>zf-.75?CA[i]:0;TU[j]=x-(z-8)*.55;TV[j]=y}}
    HT.set(H2);MT.set(M2);NX.set(X2);NY.set(Y2);CA.set(C2);opt.TU=TU;opt.TV=TV}
  else{opt.TU=new Float32Array(N).map((_,i)=>i%W);opt.TV=new Float32Array(N).map((_,i)=>(i/W)|0)}
  const TU=opt.TU,TV=opt.TV,C2pit=i=>h1(i%W,(i/W)|0)<.02;
  // ---- shade ----
  const L=[-.62,-.58,.53],ramp={0:['#24160f','#3c2618','#583a24','#785234','#986c46','#b48a5e','#ccaa7c','#e2c89c','#f2e2c0','#fcf6e4'],
    st:['#20180f','#342a1e','#4c3e2e','#665642','#807058','#9a8a70','#b2a48a','#cabea6','#e0d6c2','#f2ecde'],
    calc:['#5c5448','#7c7262','#9c917e','#b8ae98','#d0c6ae','#e2dac4','#f0ead8','#fcf8ec'],
    1:['#140c08','#2a1a10','#44301e','#62482e','#846446','#a88660','#cdb084'],
    2:['#1e1410','#34241a','#4c3626','#664a34','#806048','#9c7a5e','#b89878','#d4b898'],
    3:['#1c1c1e','#2e2e30','#444446','#5c5c5c','#767674','#929088','#aeaaa0'],4:['#080504','#120b07','#1e130c','#2c1d12','#3e2a1a','#563c26','#70503a']};
  const out=new Array(N).fill(null);const lv=new Float32Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(MT[i]<0)continue;let nx=NX[i],ny=NY[i];
    // normal from the height field too, so every layer edge and crack reads
    const hL=x>0&&MT[i-1]>=0?HT[i-1]:HT[i]-2,hR=x<W-1&&MT[i+1]>=0?HT[i+1]:HT[i]-2,hU=y>0&&MT[i-W]>=0?HT[i-W]:HT[i]-2,hD=y<H-1&&MT[i+W]>=0?HT[i+W]:HT[i]-2;
    nx=nx*.55+Math.max(-1.2,Math.min(1.2,(hL-hR)*.22))*.45;ny=ny*.55+Math.max(-1.2,Math.min(1.2,(hU-hD)*.22))*.45;
    const nz=Math.sqrt(Math.max(.05,1-nx*nx-ny*ny)),l=Math.hypot(nx,ny,nz);let dl=(nx/l*L[0]+ny/l*L[1]+nz/l*L[2]);
    // cast shadow: walk toward the light; a higher layer in the way shades this pixel
    let sh=0;for(let k=1;k<16;k++){const sx=Math.round(x+L[0]*k*1.2),sy=Math.round(y+L[1]*k*1.2);if(sx<0||sy<0||sx>=W||sy>=H)break;const j=id(sx,sy);if(MT[j]>=0&&HT[j]>HT[i]+k*1.15+.5){sh=1;break}}
    // occlusion: how far the surroundings rise above this pixel
    let occ=0;for(const[dx,dy]of[[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=id(xx,yy);if(MT[j]>=0)occ+=Math.max(0,HT[j]-HT[i])}occ=Math.min(1,occ/40);
    let v=(.22+.78*Math.max(0,dl))*(1-.55*sh)*(1-(MT[i]===4?.25:.6)*occ);if(MT[i]===4)v*=.45+.55*Math.max(0,dl);lv[i]=v;
    let mat=MT[i],R=ramp[mat];
    if(mat===0){const band=Math.sin(TV[i]*.38+fbm(TU[i]*.05,TV[i]*.05)*6);if(band>.72)R=ramp.st;
      if(CA[i]){R=ramp.calc;v=v*.78+.24*fbm(TU[i]*.7,TV[i]*.7);if(!sh&&h1(Math.round(TU[i])*3,TV[i]*5)<.04)v=1.2}
      v*=.93+.14*fbm(TU[i]*.35,TV[i]*.35);if(C2pit(i))v*=.55}
    if(mat===2){if(Math.sin(TU[i]*.9+TV[i]*.9)>.6)v*=.82;v*=.9+.2*fbm(TU[i]*.4,TV[i]*.4)}
    const bay=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]][y&3][x&3]/16-.5;let k=Math.round(Math.max(0,Math.min(1,v))*(R.length-1)+bay*.45);k=Math.max(0,Math.min(R.length-1,k));let c=R[k];
    if(mat===0&&ny<-.2&&!sh){const ln=fbm(TU[i]*.22+50,TV[i]*.22);if(ln>.76)c=v>.5?'#b4ac48':'#767430';else if(ln<.13)c=v>.45?'#5e7a34':'#3e5426'}
    out[i]=c}
  // lit lip on upper edges, dark crease on lower edges between layers
  const fin=out.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(MT[i]<0)continue;
    const up=y>0?i-W:-1,lf=x>0?i-1:-1,jump=(a,b)=>a>=0&&b>=0&&MT[a]>=0&&MT[b]>=0&&HT[a]-HT[i]>4&&HT[a]-HT[i]>2*Math.abs(HT[i]-HT[b])+2;if(jump(up,y<H-1?i+W:-1)||jump(lf,x<W-1?i+1:-1))fin[i]=(ramp[MT[i]]||ramp[0])[0];
    else if((y<H-1&&MT[i+W]>=0&&HT[i+W]<HT[i]-4&&HT[i]-HT[i+W]>2*Math.abs((up>=0&&MT[up]>=0?HT[up]:HT[i])-HT[i])+2)&&lv[i]>.35&&MT[i]!==4)fin[i]=(ramp[MT[i]]||ramp[0])[Math.min(8,(ramp[MT[i]]||ramp[0]).length-2)]}
  // bounce light: warm ground light caught along the lower right edge of each form
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(MT[i]<0||MT[i]===4||lv[i]>.42)continue;const edge=(x<W-1&&MT[i+1]<0)||(y<H-1&&MT[i+W]<0)||(x<W-2&&MT[i+2]<0)||(y<H-2&&MT[i+2*W]<0);
    if(edge&&(x>W*.45||y>H*.6)){const R=ramp[MT[i]]||ramp[0];fin[i]=R[Math.min(R.length-1,3)]}}
  // outline
  const OUT='#1a100c',res=fin.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=id(x,y);if(fin[i])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&fin[id(xx,yy)]){res[i]=OUT;break}}}
  // ---- sunk: a heap of earth swallows it past the teeth, piled highest against the stone ----
  const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)],toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
  const darken=(c,k)=>c&&c[0]==='#'?toHex(hex(c).map(v=>v*k)):c;
  let sx0=W,sx1=0;for(let i=0;i<N;i++)if(MT[i]>=0&&MT[i]!==2){const x=i%W;sx0=Math.min(sx0,x);sx1=Math.max(sx1,x)}
  const mcx=(sx0+sx1)/2+2,mcy=opt.sink||96,mrx=(sx1-sx0)/2+8,mry=8;
  const top=x=>{const u=(x+.5-mcx)/mrx;if(Math.abs(u)>=1)return 1e9;return mcy-mry*Math.sqrt(1-u*u)-12*Math.exp(-Math.pow((x-mcx)/38,2))-2.5*fbm(x*.13,3)},
    bot=x=>{const u=(x+.5-mcx)/mrx;return Math.abs(u)>=1?-1e9:mcy+mry*.62*Math.sqrt(1-u*u)};
  const EARTH=['#1c140c','#2c2014','#3e2e1c','#524026','#685232','#7e6640','#94784e'],GRASS=['#1a3216','#24441c','#2e5424','#3a6a2a','#4a7c32','#5e9a3e'];
  for(let x=0;x<W;x++){const ty=top(x),by=bot(x);if(ty>H)continue;
    // the stone just above the soil is stained dark and damp
    for(let k=1;k<=3;k++){const y=Math.floor(ty)-k;if(y>=0&&res[id(x,y)]&&MT[id(x,y)]>=0)res[id(x,y)]=darken(res[id(x,y)],.62+k*.1)}
    for(let y=Math.max(0,Math.floor(ty));y<H;y++){const i=id(x,y),t=(y-ty)/Math.max(1,by-ty),u=(x+.5-mcx)/mrx;
      if(y>by+2){res[i]=null;continue}
      // the far edge fades into the map's own grass instead of ending in a hard line
      const edge=Math.min(1,(by+2-y)/4,(1-Math.abs(u))*10),bay=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]][y&3][x&3]/16;
      if(edge<bay){res[i]=null;continue}
      let v=.6-.34*t-.22*u+.18*(fbm(x*.3,y*.3)-.5);if(y-ty<1.2)v+=.12;
      const grassy=fbm(x*.11+9,y*.16)>.55||t>.7&&h1(x,y)<.6;let R=grassy?GRASS:EARTH;
      if(!grassy&&h1(x*7,y*3)<.06)R=['#2a2a2c','#44444a','#66666a','#8a8a88','#a8a8a4','#c0beb8','#d6d4ce'];// pebbles in the turned earth
      let k=Math.round(Math.max(0,Math.min(1,v))*(R.length-1)+(bay-.5)*.5);res[i]=R[Math.max(0,Math.min(R.length-1,k))];MT[i]=5}
    // grass blades along the burial line, some reaching up over the stone
    if(h1(x,17)<.55){const hgt=2+Math.floor(h1(x,23)*5),lean=h1(x,29)<.5?0:(h1(x,31)<.5?-1:1);for(let k=0;k<hgt;k++){const y=Math.floor(ty)-1-k,xx=x+(k>hgt*.6?lean:0);if(y>=0&&xx>=0&&xx<W)res[id(xx,y)]=GRASS[Math.min(GRASS.length-1,1+((k+(h1(x,37)*3|0))%4))]}}}
  // stones half buried in the heap
  for(const[rx,ry,r]of[[mcx-mrx*.72,0,4.5],[mcx-mrx*.55,0,2.8],[mcx+mrx*.62,0,4],[mcx+mrx*.78,0,2.6],[mcx+mrx*.08,0,2.4]]){const cy=top(Math.round(rx))+4+r*.3;
    for(let y=Math.floor(cy-r);y<=cy+1;y++)for(let x=Math.floor(rx-r-1);x<=rx+r+1;x++){if(x<0||y<0||x>=W||y>=H)continue;const u=(x+.5-rx)/(r+1),w=(y+.5-cy)/r;if(u*u+w*w>1)continue;
      const R=['#1e1e20','#34343a','#4e4e54','#6a6a6c','#88888a','#a6a6a2'],v=.65-u*.35-w*.45;res[id(x,y)]=(u*u+w*w>.72)?'#1a1614':R[Math.max(0,Math.min(5,Math.round(v*5)))]}}
  return{W,H,px:res}}
let FOSSILIMG=null;
function fossilSkull(){if(FOSSILIMG)return FOSSILIMG;const r=fossilFront(),c=document.createElement('canvas');c.width=r.W;c.height=r.H;const g=c.getContext('2d');
  for(let i=0;i<r.px.length;i++)if(r.px[i]){g.fillStyle=r.px[i];g.fillRect(i%r.W,(i/r.W)|0,1,1)}return FOSSILIMG=c}
