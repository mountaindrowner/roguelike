// ================= the lie of the land: hills, banks and hollows out of doors =================
// A map may say how high its ground stands: def.land=(vx,vy)=>px, asked once for every corner between tiles. The painted ground
// is then not one flat sheet: it is laid down tile by tile over those corners, and people, trees, models, marks and lights ride on
// it through cur.rise (90bb_rise.js). Where nobody can walk it may be steep, and rocks are stood over it (landRocks).
// It needs the graphics chip. Without it, or with the 3D camera off, the same map is flat and plays exactly the same: height here
// never decides where anybody can go.
const LND={id:'',H:null,W:0,h:0,lo:0,hi:0,on:false,sh:null,x:0,y:0,f:-1};
const landReady=()=>!!cur&&!!cur.land&&C3.on&&!GX.rest&&(GX.ok===null?gxInit():GX.ok);
function landBuild(){const W=MW+1,h=MH+1,H=new Float32Array(W*h);let lo=0,hi=0;for(let y=0;y<h;y++)for(let x=0;x<W;x++){const v=Math.round(cur.land(x,y)*2)/2||0;H[y*W+x]=v;if(v<lo)lo=v;if(v>hi)hi=v}Object.assign(LND,{id:cur.id,H,W,h,lo,hi,f:-1})}
// the height at a place given in tiles (0,0 is the corner of the map)
function landAt(x,y){if(LND.id!==cur.id||LND.W!==MW+1||LND.h!==MH+1)landBuild();const H=LND.H,W=LND.W;x=x<0?0:x>W-1.001?W-1.001:x;y=y<0?0:y>LND.h-1.001?LND.h-1.001:y;const a=x|0,b=y|0,u=x-a,v=y-b,i=b*W+a;return(H[i]*(1-u)+H[i+1]*u)*(1-v)+(H[i+W]*(1-u)+H[i+W+1]*u)*v}
const landRise=(rx,ry)=>landAt(rx+.5,ry+.8333);
// put a shape on a map. (`rise` is what the rest of the game asks: it is there only while the ground really is drawn that way)
function landOn(id,fn){const M=MAPS[id];M.land=fn;Object.defineProperty(M,'rise',{enumerable:false,configurable:true,get(){return landReady()?landRise:undefined}})}
// soft shapes to make one from: 1 inside, 0 outside, an ease between. (x,y in tiles; a tile is as deep as it is wide on the ground)
const landEase=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const landBox=(x,y,x0,y0,x1,y1,s)=>{const dx=Math.max(x0-x,0,x-x1),dy=Math.max(y0-y,0,y-y1);return landEase(1-Math.hypot(dx,dy)/s)};
const landOval=(x,y,cx,cy,rx,ry,s)=>{const d=Math.hypot((x-cx)/rx,(y-cy)/ry);return landEase(1-(d-1)*Math.min(rx,ry)/s)};
// along a line of points: how near (1 on it, 0 at `s` tiles away, flat for the first `w`)
function landLine(x,y,P,w,s){let m=1e9;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],dx=c-a,dy=d-b,t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1),0,1);m=Math.min(m,Math.hypot(x-a-dx*t,y-b-dy*t))}return landEase(1-(m-w)/s)}

// ---------- the painted ground, over the corners ----------
// Where each corner lands on the screen is worked out once a frame and used by all three layers.
// (only on a map with hills)
function landPts(){const key=[GX.frame,C3.tx,C3.ty,C3.F,C3.D,C3.a].join();if(LND.f===key)return LND;LND.f=key;if(LND.id!==cur.id)landBuild();const m=2,e=16,x0=Math.max(-e,Math.floor(C3.bx/TW)-m),y0=Math.max(-e,Math.floor(C3.by/TH)-m),x1=Math.min(MW+e,Math.ceil((C3.bx+C3.bw)/TW)+m),y1=Math.min(MH+e,Math.ceil((C3.by+C3.bh)/TH)+m),n=(x1-x0+1)*(y1-y0+1);
  if(!LND.X||LND.X.length<n){LND.X=new Float32Array(n);LND.Y=new Float32Array(n);LND.Z=new Float32Array(n)}
  const{X,Y,Z,H,W}=LND,{F,D,cp,sp,k,tn,tx,ty,cx,cy,a,co,si}=C3;for(let y=y0,i=0;y<=y1;y++)for(let x=x0;x<=x1;x++,i++){let dx=x*TW-tx,dz=(y*TH-ty)*k;if(a){const u=dx*co-dz*si;dz=dx*si+dz*co;dx=u}const h=x<0||y<0||x>MW||y>MH?0:H[y*W+x],d=D-dz*cp-h*tn,s=F/d;X[i]=cx+dx*s;Y[i]=cy+s*(dz*sp-h);Z[i]=d/D}
  return Object.assign(LND,{x0,y0,x1,y1})}
function landLay(k,smooth){const l=GX.L[k];if(!l)return;const comp=ctx.globalCompositeOperation,main=GX.cur,mix=comp!=='source-over',q=mix?.5:1;
  // what darkens or lightens is put together on a sheet of its own first: a hill seen from behind covers ground, and that must not count twice
  if(mix){gxTo('W',Math.ceil(cw/2),Math.ceil(ch/2),true)}else landUnder(l,smooth);
  const P=landPts(),{X,Y,Z,x0,y0,x1,y1}=P,w=x1-x0+1,bx=C3.bx,by=C3.by;gxBatch(l.tex,'copy',!!smooth);
  const fx=C3.si<0,fy=C3.co<0,V=(o,i,x,y)=>gxV(o,X[i]*q,Y[i]*q,Z[i],(x*TW-bx)/l.w,1-(y*TH-by)/l.h,0xffffffff),U=cw+60,Vh=ch+60;
  // (the painted sheet ends with the map; light and dark go on past it, over the tops of the far trees)
  for(let b=y0;b<y1;b++){const y=fy?y1-1-(b-y0):b;if(!mix&&(y<0||y>=MH))continue;for(let a=x0;a<x1;a++){const x=fx?x1-1-(a-x0):a;if(!mix&&(x<0||x>=MW))continue;const i=(y-y0)*w+x-x0,j=i+w;if(Z[i]<.03||Z[i+1]<.03||Z[j]<.03||Z[j+1]<.03)continue;
    const A=X[i],B=X[i+1],C=X[j],D=X[j+1];if(A<-60&&B<-60&&C<-60&&D<-60||A>U&&B>U&&C>U&&D>U)continue;const E=Y[i],F=Y[i+1],G=Y[j],I=Y[j+1];if(E<-60&&F<-60&&G<-60&&I<-60||E>Vh&&F>Vh&&G>Vh&&I>Vh)continue;
    if(gxI>=GXN)gxFlush();const o=gxI*4*GXST;V(o,i,x,y);V(o+GXST,i+1,x+1,y);V(o+GXST*2,j+1,x+1,y+1);V(o+GXST*3,j,x,y+1);gxI++}}
  if(mix){gxFlush();gxTo(main.k,main.w,main.h,false);gxBatch(GX.L.W.tex,comp,true);gxQ(0,0,cw,0,cw,ch,0,ch,0,1,1,0,0xffffffff)}}
// the flat sheet under it all, for what lies past the edge of the map
function landUnder(l,smooth){LND.flat=1;try{gxGround(l.k,smooth)}finally{LND.flat=0}}

// ---------- the lens rides over it ----------
function landCam(ct,real){const h=landRise(ct.rx,ct.ry),k=LND.cm!==cur.id?1:Math.min(1,real*(cutscene?3.2:5));LND.cm=cur.id;C3.th+=(h-C3.th)*k;if(Math.abs(C3.th-h)<.05)C3.th=h;const r=C3.th*1.7320508;LND.sh=[r*C3.si,r*C3.co/2];camX-=LND.sh[0];camY-=LND.sh[1]}
function landUncam(){if(LND.sh){camX+=LND.sh[0];camY+=LND.sh[1];LND.sh=null}}
// the chip was put aside or taken up again while he is standing here: the models are stood on the ground as it now is
function landTick(){const on=!!(cur&&cur.land)&&landReady();if(LND.was===on||!cur||!cur.land){LND.was=on;return}const first=LND.at!==cur.id;LND.was=on;LND.at=cur.id;if(first||state==='title')return;for(const L of[props,fprops,clutter])for(const p of L)if(p.m3M)p.m3M=undefined;for(const p of props)if(p.kind==='crag')p.m3o.v=parseInt(p.m3o.v)+(on?'h':'f')+'|'+cur.id;for(const b of bldgs)if(b.m3){const s=bld3Sprite(b);if(s)b.img=s}B3.key=''}

// ---------- light on the slopes, painted into the ground itself ----------
function landShade(){if(!cur.land)return;if(LND.id!==cur.id||LND.W!==MW+1||LND.h!==MH+1)landBuild();if(LND.hi-LND.lo<2)return;const g=layer.getContext('2d'),W=layer.width,H=layer.height,im=g.getImageData(0,0,W,H),d=im.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],N=LND.W;
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){let f=true;const o=LND.H[ty*N+tx];for(let b=-1;b<3&&f;b++)for(let a=-1;a<3;a++){const X=clamp(tx+a,0,MW),Y=clamp(ty+b,0,MH);if(LND.H[Y*N+X]!==o){f=false;break}}if(f)continue;
    for(let y=ty*TH;y<ty*TH+TH;y++)for(let x=tx*TW;x<tx*TW+TW;x++){const u=x/TW,v=y/TH,h=landAt(u,v),sx=(landAt(u+.5,v)-landAt(u-.5,v))/24,sz=(landAt(u,v+.5)-landAt(u,v-.5))/24,cv=h-(landAt(u+.9,v)+landAt(u-.9,v)+landAt(u,v+.9)+landAt(u,v-.9))/4;
      let k=1+clamp(sz*.42-sx*.3,-.34,.2)+clamp(cv*.05,-.16,.2);k=1+Math.floor((k-1)*18+B[(y&3)*4+(x&3)]/16)/18;const i=(y*W+x)*4;d[i]=d[i]*k*(k>1?1.02:1);d[i+1]=d[i+1]*k;d[i+2]=d[i+2]*(k>1?k*.96:k*1.03)}}
  g.putImageData(im,0,0)}
// past the last trees there is no lawn, only the dark of the wood
function landDeep(){const D=(x,y)=>x<0||y<0||x>=MW||y>=MH||ter[y][x]==='deep'?1:0;let any=false;const N=new Float32Array((MW+1)*(MH+1));for(let y=0;y<=MH;y++)for(let x=0;x<=MW;x++){const e=x===0||y===0||x===MW||y===MH;let s=0;for(let b=-2;b<2;b++)for(let a=-2;a<2;a++){const v=D(x+a,y+b)||(inb(x+a,y+b)&&map[y+b][x+a]===2?.38:0);s+=v}N[y*(MW+1)+x]=e?1:s/16;if(s>14)any=true}
  if(!any)return;const g=layer.getContext('2d'),W=layer.width,H=layer.height,im=g.getImageData(0,0,W,H),d=im.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const i=ty*(MW+1)+tx,a=N[i],b=N[i+1],c=N[i+MW+1],e=N[i+MW+2];if(a+b+c+e<.6||map[ty][tx]===3)continue;for(let y=0;y<TH;y++)for(let x=0;x<TW;x++){const u=x/TW,v=y/TH,q=(a*(1-u)+b*u)*(1-v)+(c*(1-u)+e*u)*v;let k=clamp((q-.3)/.5,0,1);k=Math.floor(k*10+B[(y&3)*4+(x&3)]/16)/10;if(k<=0)continue;if(k>1)k=1;const j=((ty*TH+y)*W+tx*TW+x)*4;d[j]+=(17-d[j])*k;d[j+1]+=(24-d[j+1])*k;d[j+2]+=(27-d[j+2])*k}}
  g.putImageData(im,0,0)}
{const f=buildLayerNow;buildLayerNow=function(){f();if(cur.land){landShade();landDeep()}}}
