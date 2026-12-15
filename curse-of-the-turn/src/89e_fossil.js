// ================= the giant skull, turned to stone =================
// Reworks the shared kit's flat giantSkull for this game, keeping its face-on design (round crown, two great
// sockets, the nose, hanging teeth, the curled horn and the trailing spine) but built as layered relief: every part is a raised form with its own height,
// lit from the upper left, with shadows cast from higher layers onto lower ones, occlusion in the hollows,
// a lit lip on every upper edge, and a fossil surface (mineral strata, calcite crust, carved cracks, pores, lichen).
function fossilFront(opt){opt=opt||{};const W=138,H=112,OX=1,OY=1;
  const h1=SKD.h1,fbm=SKD.fbm,F=sdField(W,H),{N,HT,MT,NX,NY}=F,id=(x,y)=>y*W+x,CA=F.FL;
  // SKULL DEPTH: every part a raised form (see 89a_depth.js); 0 bone, 1 tooth, 2 horn, 3 rock, 4 socket
  const layer=(x0,y0,x1,y1,f,mat,mode)=>sdPut(F,x0,y0,x1,y1,f,mat,mode),dome=sdDome;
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
  const socket=(cx,cy,rx,ry,depth)=>sdSocket(F,cx,cy,rx,ry,depth);
  layer(0,0,W,H,socket(42+OX,50+OY,14,15,26),4,'cut');layer(0,0,W,H,socket(84+OX,48+OY,13,14,26),4,'cut');
  const tri=(pts)=>sdPoly(F,pts,14);
  layer(0,0,W,H,tri([[57+OX,60+OY],[50+OX,76+OY],[58+OX,79+OY],[63+OX,63+OY]]),4,'cut');layer(0,0,W,H,tri([[68+OX,60+OY],[76+OX,76+OY],[69+OX,79+OY],[65+OX,63+OY]]),4,'cut');
  for(let y=87+OY;y<H;y++)for(let x=31+OX;x<96+OX;x++){const i=id(x,y);HT[i]=-1e9;MT[i]=-1}
  // 9 the upper teeth hanging in front, each a worn peg with its own roundness; some snapped
  const TEETH=[[34,8,20,1],[45,9,9,0],[57,8,14,2],[68,9,6,1],[80,9,18,0]];
  for(const[tx,tw,tl,jag]of TEETH)for(let y=82;y<84+tl;y++)for(let x=tx;x<tx+tw;x++){const taper=y>84+tl-5?(y-(84+tl-5))*.8:0,xa=tx+taper,xb=tx+tw-taper;if(x+.5<xa||x+.5>xb)continue;if(y===84+tl-1&&(x+jag)%3===0)continue;
    const s=((x+.5)-(xa+xb)/2)/((xb-xa)/2),z=Math.sqrt(Math.max(0,1-s*s)),i=id(x+OX,y+OY);const hh=26+4*z-(y>84+tl-4?2:0);if(hh>HT[i]){HT[i]=hh;NX[i]=s*.85;NY[i]=y<85?-.5:.1;MT[i]=1}}
  // chips knocked out of the silhouette, and pits weathered into the stone
  for(let a=0;a<6.283;a+=.05){if(h1(a*10,3)>.16)continue;const cx=62+OX+Math.cos(a)*52,cy=46+OY+Math.sin(a)*44,r=1.5+h1(a,7)*2.5;
    for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){if(x<0||y<0||x>=W||y>=H)continue;const i=id(x,y);if(MT[i]===0&&Math.hypot(x-cx,y-cy)<r&&y<84){HT[i]=-1e9;MT[i]=-1}}}
  sdPits(F,140,0,0,.8);
  // calcite: a raised crust built up where water stood on the upper surfaces
  sdCrust(F,0,-.28,.585,.11,20,[1.2,6]);
  // carved cracks: grooves with a dark side and a lit lip
  const crack=pts=>sdCrack(F,pts,3.5,0,OX,OY);
  crack([[40,8],[46,18],[43,26],[50,34],[47,38]]);crack([[20,40],[28,46],[26,54],[30,58]]);crack([[92,20],[98,30],[104,32],[108,38]]);crack([[30,76],[36,84]]);crack([[64,4],[61,12],[66,20]]);crack([[100,74],[106,80]]);
  // ---- turn it: every column of relief becomes solid (the crown mirrored into a full rounded skull, the
  // horn, teeth, spine and stones given their own thickness), then the whole is yawed to the right and
  // redrawn nearest-surface-first, so its left side, the inner socket walls and the sides of each layer show
  const CX=62+OX,tw=sdTurn(F,opt.yaw!=null?opt.yaw:20,(i,x,y)=>{const u=(x+.5-CX)/52,v=(y+.5-46-OY)/44,d=u*u+v*v,ju=(x+.5-CX)/36,jv=(y+.5-82-OY)/16,jd=ju*ju+jv*jv;
    const m=MT[i];return m===1?HT[i]-7:m===2?6-(HT[i]-6):m===3?6-(HT[i]-6)*.8:d<1?8-28*Math.sqrt(1-d):jd<1?10-15*Math.sqrt(1-jd):4-(HT[i]-4)},CX);opt.TU=tw.TU;opt.TV=tw.TV;
  const TU=opt.TU,TV=opt.TV,C2pit=i=>h1(i%W,(i/W)|0)<.02;
  // ---- shade ----
  const L=[-.62,-.58,.53],ramp={0:['#24160f','#3c2618','#583a24','#785234','#986c46','#b48a5e','#ccaa7c','#e2c89c','#f2e2c0','#fcf6e4'],
    st:['#20180f','#342a1e','#4c3e2e','#665642','#807058','#9a8a70','#b2a48a','#cabea6','#e0d6c2','#f2ecde'],
    calc:['#5c5448','#7c7262','#9c917e','#b8ae98','#d0c6ae','#e2dac4','#f0ead8','#fcf8ec'],
    1:['#140c08','#2a1a10','#44301e','#62482e','#846446','#a88660','#cdb084'],
    2:['#1e1410','#34241a','#4c3626','#664a34','#806048','#9c7a5e','#b89878','#d4b898'],
    3:['#1c1c1e','#2e2e30','#444446','#5c5c5c','#767674','#929088','#aeaaa0'],4:['#080504','#120b07','#1e130c','#2c1d12','#3e2a1a','#563c26','#70503a']};
  const res=sdShade(F,{ramps:ramp,cavity:4,outline:'#1a100c',
    tex:c=>{const i=c.i;if(c.mat===0){const band=Math.sin(TV[i]*.38+fbm(TU[i]*.05,TV[i]*.05)*6);if(band>.72)c.R=ramp.st;
        if(CA[i]){c.R=ramp.calc;c.v=c.v*.78+.24*fbm(TU[i]*.7,TV[i]*.7);if(!c.sh&&h1(Math.round(TU[i])*3,TV[i]*5)<.04)c.v=1.2}
        c.v*=.93+.14*fbm(TU[i]*.35,TV[i]*.35);if(C2pit(i))c.v*=.55}
      if(c.mat===2){if(Math.sin(TU[i]*.9+TV[i]*.9)>.6)c.v*=.82;c.v*=.9+.2*fbm(TU[i]*.4,TV[i]*.4)}},
    post:(c,col)=>{const i=c.i;if(c.mat===0&&c.ny<-.2&&!c.sh){const ln=fbm(TU[i]*.22+50,TV[i]*.22);if(ln>.76)return c.v>.5?'#b4ac48':'#767430';if(ln<.13)return c.v>.45?'#5e7a34':'#3e5426'}}}).px;
  // ---- sunk: a heap of earth swallows it past the teeth ----
  sdSink(res,F,{cy:opt.sink||96,exclude:[2]});
  return{W,H,px:res}}
let FOSSILIMG=null;
function fossilSkull(){if(FOSSILIMG)return FOSSILIMG;const r=fossilFront(),c=document.createElement('canvas');c.width=r.W;c.height=r.H;const g=c.getContext('2d');
  for(let i=0;i<r.px.length;i++)if(r.px[i]){g.fillStyle=r.px[i];g.fillRect(i%r.W,(i/r.W)|0,1,1)}return FOSSILIMG=c}
