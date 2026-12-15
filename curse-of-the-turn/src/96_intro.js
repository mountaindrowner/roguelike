// ================= THE STOPPED HOUR: a title screen lit live =================
// The whole title is a carved relief built with SKULL DEPTH: a stone wall, the broken Sun-Clock with its gold rays,
// the hands, the title letters and the menu words are all forms in one height field. Instead of baking the light,
// every frame is lit again from that field: the wisp is a point light that casts real shadows across the carving,
// the crack in the clock glows and lights the stone warm, and a low moon fills in once the intro is over.
// Pixel art that is relit every frame, with shadows, by a light that follows the mouse, is the point of it:
// a hand-painted title cannot do that.
const INTRO={on:false,t:0,built:false,sel:0,items:[],mouse:null,mouseT:-9,kbT:-9,shake:0,flare:0,parts:[],strain:{next:5.5,ph:-1,t:0},minA:0,lastMin:-1,seen:false};
const IN_RAMP={
  wall:[['#050509','#0b0c14','#13151f','#1d212e','#2a303f','#3b4354','#525c6e','#6e7a8c'],['#070505','#140d0a','#22160f','#331f14','#4a2c1b','#653d22','#83532c','#a66e3a']],
  stone:[['#08080b','#121218','#1e1e26','#2c2d37','#3e404a','#555762','#70737c','#9396a0'],['#0a0705','#18100a','#2a1c10','#402a18','#5c3e22','#7c562e','#a0743e','#c89856']],
  gold:[['#0a0806','#1c160e','#33281a','#504024','#76602e','#a0843c','#ccac54','#f4e09a'],['#0a0603','#22150a','#3e260e','#643c12','#905818','#bc7c22','#e2a834','#fff0a0']],
  ground:[['#040605','#0a0f0b','#111a13','#1a281c','#253826','#324a32','#425e40','#587a52'],['#060503','#120d07','#1e160b','#2c2110','#3e2f16','#52401c','#6a5424','#886c30']],
  word:[['#0a0a0e','#16161c','#24242c','#36363f','#4c4c56','#666670','#868690','#b0b0b8'],['#0c0806','#1c130b','#302012','#4a321c','#6a4a28','#8e6636','#b88a4a','#e4b670']],
  cav:[['#020203','#040406','#07070a','#0b0b10','#101016','#16161e','#1e1e28','#282834'],['#030202','#070404','#0c0706','#120b08','#1a100a','#24160c','#301e10','#3e2814']],
  crack:['#2a0e04','#5a2006','#923a0a','#c86414','#ec9628','#ffc850','#ffeaa0','#fffbe8']};
const IN_MATS=['wall','stone','gold','crack','cav','ground','word'];
const inPack=h=>{const v=SKD.hex(h);return(255<<24|v[2]<<16|v[1]<<8|v[0])>>>0};
const IN_PK=IN_MATS.map(m=>m==='crack'?[IN_RAMP.crack.map(inPack),IN_RAMP.crack.map(inPack)]:[IN_RAMP[m][0].map(inPack),IN_RAMP[m][1].map(inPack)]);
const IN_LM=(()=>{const v=[-.55,-.62,.56],l=Math.hypot(...v);return v.map(x=>x/l)})();
const inSS=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};

// a word as a pixel mask, drawn large and averaged down so serif letters keep their shape at low resolution
function inText(str,px,sp){const ss=4,c=document.createElement('canvas'),g=c.getContext('2d'),font='bold '+px*ss+'px "Iowan Old Style","Palatino Linotype","Book Antiqua",Palatino,Georgia,"DejaVu Serif",serif';
  g.font=font;let w=0;for(const ch of str)w+=g.measureText(ch).width+sp*ss;w=Math.ceil(w/ss)+4;const h=Math.ceil(px*1.1)+4;c.width=w*ss;c.height=h*ss;g.font=font;g.fillStyle='#fff';g.textBaseline='middle';
  let x=2*ss;for(const ch of str){g.fillText(ch,x,h*ss/2+px*ss*.04);x+=g.measureText(ch).width+sp*ss}
  const d=g.getImageData(0,0,c.width,c.height).data,m=new Uint8Array(w*h);let x0=w,x1=0,y0=h,y1=0;
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){let a=0;for(let j=0;j<ss;j++)for(let k=0;k<ss;k++)a+=d[((y*ss+j)*c.width+xx*ss+k)*4+3];if(a/(ss*ss*255)>.45){m[y*w+xx]=1;x0=Math.min(x0,xx);x1=Math.max(x1,xx);y0=Math.min(y0,y);y1=Math.max(y1,y)}}
  return{w,h,m,x0,x1,y0,y1}}
// distance in from the edge of a mask, up to n: the bevel of a carved letter
function inBevel(m,w,h,n){const d=new Uint8Array(w*h);for(let i=0;i<w*h;i++)d[i]=m[i]?n:0;
  for(let k=1;k<n;k++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(d[i]<=k)continue;const nb=[x>0?d[i-1]:0,x<w-1?d[i+1]:0,y>0?d[i-w]:0,y<h-1?d[i+w]:0];if(Math.min(...nb)<k)d[i]=k}return d}

function introBuild(){const S=Math.max(2,Math.round(Math.min(innerHeight,innerWidth)/270)),W=Math.ceil(innerWidth/S),H=Math.ceil(innerHeight/S),N=W*H,h1=SKD.h1,fbm=SKD.fbm;
  const I=Object.assign(INTRO,{S,W,H,N,HT:new Float32Array(N),MT:new Uint8Array(N),MI:new Int8Array(N).fill(-1),NX:new Float32Array(N),NY:new Float32Array(N),NZ:new Float32Array(N),AO:new Float32Array(N),MS:new Uint8Array(N),BA:new Float32Array(N),BM:new Float32Array(N),VG:new Float32Array(N),vgOK:0});
  const{HT,MT,MI}=I;
  // layout: fit the clock, two title lines, a tagline and the menu between the top and the ground
  const GR=16,has=!!localStorage.getItem(SAVE_KEY);I.items=has?['CONTINUE','NEW ADVENTURE']:['NEW ADVENTURE'];
  let R=74,TF,MF=11,ccy,t1y,t2y,tgy,my;
  for(;R>30;R--){TF=Math.max(15,Math.min(26,Math.round(R*.36)));ccy=Math.round(Math.max(10,H*.04)+R+18);t1y=ccy+R*.66;t2y=t1y+TF*1.02;tgy=t2y+TF*.62+4;my=tgy+12;
    if(my+I.items.length*(MF+7)+6<=H-GR&&(R+18)*2<W*.92&&inText('OF THE TURN',TF,1).w<W*.94)break}
  {const slack=H-GR-(my+I.items.length*(MF+7)+6)-Math.max(10,H*.04);if(slack>8){const d=Math.round(slack*.42);ccy+=d;t1y+=d;t2y+=d;tgy+=d;my+=d}}
  const ccx=Math.round(W/2);Object.assign(I,{R,ccx,ccy,TF,MF,t1y,t2y,tgy,my,GR});
  // the wall: courses of dressed stone with sunk mortar joints and chamfered edges, a few blocks proud or cracked
  const CH=13;for(let y=0;y<H;y++){const row=Math.floor(y/CH),ry=y-row*CH,off=(row%2)*11+h1(row,7)*8;
    for(let x=0;x<W;x++){const i=y*W+x,u=x+off,bw=22+Math.floor(h1(Math.floor(u/26),row*3)*8),bx=Math.floor(u/26),lx=u-bx*26,dEdge=Math.min(lx,25-lx,ry,CH-1-ry);
      let hh=dEdge<1?-1.6:1.2*fbm(x*.13,y*.13)+(h1(bx,row)<.15?.9:0)-(dEdge<2?.7*(2-dEdge):0);if(h1(x*3,y*5)<.04)hh-=.8;HT[i]=hh;MT[i]=0}}
  // the ground in front of the wall: earth and dark grass
  for(let y=H-GR;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;HT[i]=3+(y-(H-GR))*.4+fbm(x*.2,y*.3)*1.5;MT[i]=5}
  for(let x=0;x<W;x++)if(h1(x,3)<.6){const bh=3+Math.floor(h1(x,5)*7);for(let k=0;k<bh;k++){const y=H-GR+2-k,i=y*W+x+(k>bh*.6&&h1(x,9)<.5?1:0);if(y>=0&&i<N){HT[i]=6+k*.5;MT[i]=5}}}
  // the Sun-Clock: gold rays, a rounded stone rim, a recessed face with rings, hour bars and minute studs
  for(let y=Math.max(0,ccy-R-22);y<Math.min(H,ccy+R+22);y++)for(let x=Math.max(0,ccx-R-22);x<Math.min(W,ccx+R+22);x++){const i=y*W+x,dx=x+.5-ccx,dy=y+.5-ccy,r=Math.hypot(dx,dy),a=Math.atan2(dx,-dy);
    if(r>R-2&&r<R+20){for(let k=0;k<16;k++){const ak=k*Math.PI/8,L=k%2?12:19,da=Math.atan2(Math.sin(a-ak),Math.cos(a-ak)),tt=(r-R)/L,wd=(k%2?3.2:4.6)*(1-Math.max(0,tt));
      if(tt<1&&Math.abs(da)*r<wd){const hh=2+6*(1-Math.max(0,tt))-Math.abs(da)*r/wd*1.5;if(hh>HT[i]){HT[i]=hh;MT[i]=2}}}}
    if(r<=R&&r>R-7){const s=(r-(R-3.5))/3.5;HT[i]=6+3*Math.sqrt(Math.max(0,1-s*s))+fbm(x*.3,y*.3)*.6;MT[i]=1}
    else if(r<=R-7){let hh=2+fbm(x*.18,y*.18)*.7;if(Math.abs(r-(R-16))<.8||Math.abs(r-R*.42)<.7)hh=1.1;MT[i]=1;
      for(let k=0;k<60;k++){const ak=k*Math.PI/30,da=Math.atan2(Math.sin(a-ak),Math.cos(a-ak));if(Math.abs(da)*r<.75&&r>R-11.5&&r<R-8.5){if(k%5){hh=3.4}else{hh=5.6;MT[i]=2}}if(k%5===0&&Math.abs(da)*r<(k%15?1.1:1.7)&&r>R-15&&r<R-7.5){hh=5.6;MT[i]=2}}
      HT[i]=hh}}
  // the crack: from the hub out through the face and the rim, gold light behind it
  const R0=rng(77),cp=[];{let x=ccx+2,y=ccy+2,ang=2.25;cp.push([x,y]);for(let k=0;k<Math.round(R+10);k++){ang+=(R0()-.5)*.7;ang=Math.max(1.7,Math.min(2.8,ang));x+=Math.sin(ang);y-=Math.cos(ang);cp.push([x,y])}}
  const br=[];{let x=cp[Math.floor(cp.length*.45)][0],y=cp[Math.floor(cp.length*.45)][1],ang=1.2;for(let k=0;k<R*.45;k++){ang+=(R0()-.5)*.8;x+=Math.sin(ang);y-=Math.cos(ang);br.push([x,y])}}
  I.crack=[];for(const[pts,wd]of[[cp,1],[br,0]])pts.forEach(([x,y],k)=>{const X=Math.round(x),Y=Math.round(y);for(let o=0;o<=wd;o++){const i=Y*W+X+o;if(X+o<0||X+o>=W||Y<0||Y>=H)continue;HT[i]=.3;MT[i]=3;I.crack.push(i)}
    for(const j of[Y*W+X-1,Y*W+X+wd+1,(Y-1)*W+X,(Y+1)*W+X])if(j>=0&&j<N&&MT[j]!==3)HT[j]-=.9});
  I.cx2=cp[Math.floor(cp.length*.35)][0];I.cy2=cp[Math.floor(cp.length*.35)][1];
  // a chunk knocked out of the rim where the crack leaves it
  {const[ex,ey]=cp[cp.length-8];for(let y=Math.floor(ey-4);y<ey+4;y++)for(let x=Math.floor(ex-4);x<ex+4;x++){const i=y*W+x;if(Math.hypot(x-ex,y-ey)<3.6&&MT[i]===1){HT[i]=-.8;MT[i]=4}}}
  // the title: gold letters standing proud of everything, bevelled; a sunk channel around them
  const word=(str,cy,px,sp,mat,base,bev,mi)=>{const T=inText(str,px,sp),d=inBevel(T.m,T.w,T.h,bev),ox=Math.round(ccx-(T.x0+T.x1)/2),oy=Math.round(cy-(T.y0+T.y1)/2);
    for(let y=0;y<T.h;y++)for(let x=0;x<T.w;x++){const X=x+ox,Y=y+oy;if(X<1||Y<1||X>=W-1||Y>=H-1)continue;const i=Y*W+X;
      if(T.m[y*T.w+x]){HT[i]=base+d[y*T.w+x]*(mat===2?1.3:1)+fbm(X*.5,Y*.5)*.4;MT[i]=mat;if(mi!=null)MI[i]=mi}
      else{let nb=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+a,yy=y+b;if(xx>=0&&yy>=0&&xx<T.w&&yy<T.h&&T.m[yy*T.w+xx])nb=1}if(nb&&MT[i]!==3){HT[i]=Math.min(HT[i],HT[i]-1.2)}}}
    return{x0:ox+T.x0,x1:ox+T.x1,y0:oy+T.y0,y1:oy+T.y1}};
  I.t1=word('THE CURSE',t1y,TF,1,2,10,3);I.t2=word('OF THE TURN',t2y,TF,1,2,10,3);
  I.mb=I.items.map((s,k)=>word(s,my+k*(MF+7),MF,1.5,6,5,2,k));
  I.base={HT:HT.slice(),MT:MT.slice()};
  // the hands live in their own pass; light needs normals, occlusion and the moon's shadow
  inHands(true);
  // framing trees, from the same pool as the game's blossoms
  I.mist=null;I.trees=[];{const boxes=[I.t1,I.t2,...I.mb,{x0:ccx-90,x1:ccx+90,y0:tgy-6,y1:tgy+6}];
    for(const[v,side,ph]of[[3,-1,1],[10,1,4]]){const img=treeAged(BIO.blossom.tree(v)),tw=img.width,th=img.height,y0=H-GR+4-th;
      for(const x of side<0?[Math.max(14,W*.07),tw*.3]:[Math.min(W-14,W*.93),W-tw*.3]){const a=x-tw*.42,b=x+tw*.42;if(!boxes.some(q=>q.x1>a&&q.x0<b&&q.y1>y0+4)){I.trees.push({img,x,ph});break}}}}
  I.img=I.ctx.createImageData(W,H);I.buf=new Uint32Array(I.img.data.buffer);I.cv.width=W;I.cv.height=H;
  if(!I.parts.length)for(let k=0;k<46;k++)I.parts.push(inPart(k<30?'dust':'petal',true));
  inLayoutHTML();I.built=true}
// the hands: minute strains toward the hour and is pulled back; drawn into the field over the face
function inHands(full){const I=INTRO,{W,H,R,ccx,ccy,HT,MT}=I,B=I.base,deg=Math.round(I.minA*2)/2;if(!full&&deg===I.lastMin)return;I.lastMin=deg;
  const x0=Math.max(0,ccx-R),x1=Math.min(W,ccx+R),y0=Math.max(0,ccy-R),y1=Math.min(H,ccy+R);
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*W+x;if(Math.hypot(x+.5-ccx,y+.5-ccy)<R-7.5){HT[i]=B.HT[i];MT[i]=B.MT[i]}}
  const hand=(ang,len,tail,wf,base)=>{const dx=Math.sin(ang),dy=-Math.cos(ang);for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const px=x+.5-ccx,py=y+.5-ccy,al=px*dx+py*dy,pp=Math.abs(px*dy-py*dx);
      if(al<-tail-3||al>len)continue;let w2=wf(al)/2,hh=-1;if(pp<w2)hh=base+1.6*Math.sqrt(1-(pp/w2)*(pp/w2));
      const cw=Math.hypot(al+tail,pp);if(tail&&cw<2.7)hh=Math.max(hh,base+1.4*Math.sqrt(1-cw*cw/7.3));if(hh<0)continue;const i=y*W+x;if(hh>HT[i]){HT[i]=hh;MT[i]=2}}};
  hand((9+59/60)/12*Math.PI*2,R*.52,0,al=>al<0?3.4:al<R*.34?3.4+al/(R*.34)*1.8:Math.max(.9,5.2*(1-(al-R*.34)/(R*.18))),8);
  hand(I.minA*Math.PI/180,R-11,8,al=>al<0?2:Math.max(.9,3.2*(1-al/(R-11))+.6),10);
  for(let y=ccy-6;y<ccy+6;y++)for(let x=ccx-6;x<ccx+6;x++){const d=Math.hypot(x+.5-ccx,y+.5-ccy);if(d<4.6){const i=y*W+x;HT[i]=12+2.2*Math.sqrt(1-d*d/21.2);MT[i]=2}}
  inNormals(full?0:x0-2,full?0:y0-2,full?W:x1+2,full?H:y1+2)}
// normals from the field's slope, occlusion from what rises around, and where the moon is blocked
function inNormals(x0,y0,x1,y1){const I=INTRO,{W,H,HT,NX,NY,NZ,AO,MS}=I;x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(W,x1);y1=Math.min(H,y1);const Lm=IN_LM,ll=Math.hypot(Lm[0],Lm[1]),sx=Lm[0]/ll,sy=Lm[1]/ll,sz=Lm[2]/ll;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*W+x,h=HT[i],hl=x>0?HT[i-1]:h,hr=x<W-1?HT[i+1]:h,hu=y>0?HT[i-W]:h,hd=y<H-1?HT[i+W]:h;
    let nx=Math.max(-2.5,Math.min(2.5,(hl-hr)*.5)),ny=Math.max(-2.5,Math.min(2.5,(hu-hd)*.5)),l=Math.hypot(nx,ny,1);NX[i]=nx/l;NY[i]=ny/l;NZ[i]=1/l;
    let oc=0;for(const[a,b]of[[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]]){const xx=x+a,yy=y+b;if(xx>=0&&yy>=0&&xx<W&&yy<H)oc+=Math.max(0,HT[yy*W+xx]-h)}AO[i]=1-Math.min(.75,oc/34);
    let s=0;for(let k=1;k<18;k++){const xx=Math.round(x+sx*k),yy=Math.round(y+sy*k);if(xx<0||yy<0||xx>=W||yy>=H)break;if(HT[yy*W+xx]>h+sz*k+.4){s=1;break}}MS[i]=s;const ao=AO[i],nn=NX[i],nyy=NY[i],nzz=NZ[i];I.BA[i]=ao*(1-.3*nyy);I.BM[i]=Math.max(0,nn*Lm[0]+nyy*Lm[1]+nzz*Lm[2])*(s?.2:1)*(.55+.45*ao)}}
function inPart(kind,anywhere){const I=INTRO,W=I.W||400,H=I.H||250;return{k:kind,x:Math.random()*W,y:anywhere?Math.random()*H:(kind==='petal'?-4:H),vx:(Math.random()-.5)*4,vy:kind==='petal'?6+Math.random()*6:-(2+Math.random()*3),ph:Math.random()*6,life:kind==='ember'?1.2+Math.random():1e9}}

// ---------- every frame ----------
function introFrame(dt){const I=INTRO;if(!I.built)introBuild();I.t+=dt;const t=I.t,{W,H,N,HT,MT,MI,NX,NY,NZ,AO,MS,buf,R,ccx,ccy}=I;
  const reveal=inSS(2.6,4.4,t),moon=.52*reveal,amb=.035+.05*reveal,crackOn=inSS(.9,1.8,t);
  // the hand strains toward the hour, trembling, and is pulled back
  const st=I.strain;let minA=354;if(t>st.next&&st.ph<0){st.ph=0;st.t=t}
  if(st.ph===0){const k=(t-st.t)/1.1;minA=354+5.4*inSS(0,1,k)+Math.sin(t*55)*.5*k;if(k>=1){st.ph=1;st.t=t;I.shake=.18;I.flare=1;if(typeof AC!=='undefined'&&AC)try{SFX.tick()}catch(e){}
      for(let k2=0;k2<10;k2++){const p=inPart('ember');p.x=ccx+(Math.random()-.5)*8;p.y=ccy-R*.6+(Math.random()-.5)*10;p.vy=-6-Math.random()*8;p.vx=(Math.random()-.5)*14;p.dust=1;I.parts.push(p)}}}
  else if(st.ph===1){const k=t-st.t;minA=354-3.2*Math.exp(-5*k)*Math.cos(k*26);if(k>1.2){st.ph=-1;st.next=t+5+Math.random()*3}}
  I.minA=minA;inHands(false);I.flare=Math.max(0,I.flare-dt*1.4);I.shake=Math.max(0,I.shake-dt);
  // where the wisp is: on its path through the intro, then following the mouse, the menu, or idling round the clock
  const w=I.wisp||(I.wisp={x:-12,y:ccy+R*.6,vx:0,vy:0});let tx,ty;
  if(t<4.9){const K=[[0,-14,ccy+R*.7],[1.2,ccx-R*.95,ccy+R*.25],[2,ccx-R*.1,ccy-R*.4],[2.6,I.t1.x0-8,I.t1y0||t1c(I.t1)],[3.25,I.t1.x1+6,t1c(I.t1)],[3.6,I.t2.x1+6,t1c(I.t2)],[4.3,I.t2.x0-6,t1c(I.t2)],[4.9,ccx-R-12,ccy-R*.15]];
    let j=0;while(j<K.length-2&&t>K[j+1][0])j++;const a=K[Math.max(0,j-1)],b=K[j],c=K[j+1],d=K[Math.min(K.length-1,j+2)],u=Math.max(0,Math.min(1,(t-b[0])/(c[0]-b[0])));
    const cr=(p0,p1,p2,p3)=>.5*(2*p1+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u*u+(-p0+3*p1-3*p2+p3)*u*u*u);w.x=cr(a[1],b[1],c[1],d[1]);w.y=cr(a[2],b[2],c[2],d[2]);w.vx=w.vy=0}
  else{const now=t,hov=I.hover!=null?I.hover:null;let tg=null;
    if(hov!=null||now-I.kbT<4){const b=I.mb[hov!=null?hov:I.sel];if(b)tg=[b.x0-7,(b.y0+b.y1)/2]}
    if(!tg&&I.mouse&&now-I.mouseT<3)tg=I.mouse;if(!tg)tg=[ccx+Math.cos(now*.37)*R*1.18,ccy+Math.sin(now*.51)*R*.72];
    w.vx+=(tg[0]-w.x)*dt*9;w.vy+=(tg[1]-w.y)*dt*9;const damp=Math.pow(.02,dt);w.vx*=damp;w.vy*=damp;w.x+=w.vx*dt;w.y+=w.vy*dt}
  const lx=w.x,ly=w.y,lz=19+2.5*Math.sin(t*2.2),rad=Math.max(90,R*1.6),rad2=rad*rad;
  // the crack's own light, warm and breathing, with a flare when the hand is pulled back
  const pulse=crackOn*(.72+.18*Math.sin(t*2.1)+.08*Math.sin(t*7.3)+.6*I.flare),cx2=I.cx2,cy2=I.cy2,crad=R*1.25;
  const bay=SKD.BAY,BA=I.BA,BM=I.BM,VG=I.VG;
  if(!I.vgOK){const vgx=W/2,vgy=H*.46,vgr=Math.hypot(W,H)*.5;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const vr=Math.hypot(x-vgx,(y-vgy)*1.25)/vgr;VG[y*W+x]=1-.75*Math.max(0,vr-.5)}I.vgOK=1}
  const wy0=ly-rad,wy1=ly+rad,cy0=cy2-crad,cy1=cy2+crad,selOn=t>4.6,sel=I.sel;
  for(let y=0;y<H;y++){const inW=y>wy0&&y<wy1,inC=pulse>.01&&y>cy0&&y<cy1,by=bay[y&3];
  for(let x=0;x<W;x++){const i=y*W+x,m=MT[i],B=(by[x&3]/16-.5);
    if(m===3){const e=Math.max(0,Math.min(1,pulse*(.75+.25*SKD.h1(x+Math.floor(t*9),y))));buf[i]=IN_PK[3][0][Math.max(0,Math.min(7,Math.round(e*7+B*.8)))];continue}
    let v=amb*BA[i]+moon*BM[i],wv=0,cv=0;const isSel=m===6&&selOn&&MI[i]===sel;
    if(inW||inC){const h=HT[i],nx=NX[i],ny=NY[i],nz=NZ[i];
    // the wisp
    if(inW){const dx=lx-x,dy=ly-y,d2=dx*dx+dy*dy;if(d2<rad2){const dz=lz-h,d=Math.sqrt(d2+dz*dz),df=(nx*dx+ny*dy+nz*dz)/d;
      if(df>0){const a=1-Math.sqrt(d2)/rad,att=a*a;let li=df*att;
        if(li>.04){const dl=Math.sqrt(d2),n=Math.min(36,dl);for(let s=2;s<n;s+=s<8?1:2){const f=s/dl,sx=(x+dx*f)|0,sy=(y+dy*f)|0;if(HT[sy*W+sx]>h+dz*f+.6){li*=.12;break}}}
        wv=li*1.55*(.6+.4*AO[i]);if(m===2||isSel){const hx=dx/d,hy=dy/d,hz=dz/d+1,hl=Math.hypot(hx,hy,hz),sp=Math.max(0,(nx*hx+ny*hy+nz*hz)/hl);wv+=Math.pow(sp,22)*att*1.4}}}}
    // the crack's warm light
    if(inC){const ex=cx2-x,ey=cy2-y,e2=ex*ex+ey*ey;if(e2<crad*crad){const ez=8-h,ed=Math.sqrt(e2+ez*ez),edf=(nx*ex+ny*ey+nz*ez)/ed;if(edf>0){const a=1-Math.sqrt(e2)/crad;cv=edf*a*a*pulse*.95}}}}
    v+=wv+cv;if(isSel)v+=.22+.06*Math.sin(t*3);if(m===2)v*=1.12;v*=VG[i];
    const mm=isSel?2:m;
    buf[i]=IN_PK[mm][cv>wv*.8&&cv>.05?1:0][Math.max(0,Math.min(7,Math.round(v*7+B*.9)))]}}
  const g=I.ctx;g.putImageData(I.img,0,0);
  // framing trees: drawn from their rigs so they rustle, dimmed by how far the light is
  for(const tr of I.trees){const s=rigSL(2.4,tr.ph),c=rigPose(tr.img,s[0],Math.max(1,s[1]))||tr.img,x=Math.round(tr.x-c.width/2),y=H-I.GR+4-c.height;
    const tc=I.tc||(I.tc=document.createElement('canvas'));tc.width=c.width;tc.height=c.height;const q=tc.getContext('2d');q.drawImage(c,0,0);
    const dd=Math.hypot(lx-tr.x,ly-(y+c.height*.4));q.globalCompositeOperation='source-atop';q.fillStyle='rgba(8,6,18,'+Math.max(.15,Math.min(.92,.92-1.4*Math.max(0,1-dd/rad)*(t>.5?1:0)-reveal*.42)).toFixed(2)+')';q.fillRect(0,0,c.width,c.height);g.drawImage(tc,x,y)}
  // motes, petals and embers, lit by the wisp
  for(let k=I.parts.length-1;k>=0;k--){const p=I.parts[k];p.x+=(p.vx+(p.k==='petal'?Math.sin(t*1.7+p.ph)*8:Math.sin(t*.7+p.ph)*2))*dt;p.y+=p.vy*dt*(p.k==='dust'?.25:1);p.life-=dt;
    if(p.k==='ember'){p.vy+=4*dt;if(p.life<=0){I.parts.splice(k,1);continue}}
    if(p.y>H+4||p.y<-6||p.x<-6||p.x>W+6){if(p.k==='ember'){I.parts.splice(k,1);continue}Object.assign(p,inPart(p.k,false));if(p.k==='dust'){p.y=Math.random()*H}}
    const lit=Math.max(0,1-Math.hypot(p.x-lx,p.y-ly)/(rad*.7));if(p.k==='dust'&&lit<.05)continue;
    g.fillStyle=p.k==='ember'?(p.dust?'rgba(200,190,170,'+Math.min(1,p.life).toFixed(2)+')':'#ffc850'):p.k==='petal'?(lit>.25?'#f4b4c8':reveal>.5?'#7a4a5c':'#3a2430'):'rgba(255,240,210,'+(lit*.8).toFixed(2)+')';
    g.fillRect(Math.round(p.x),Math.round(p.y),p.k==='petal'&&Math.sin(t*3+p.ph)>0?2:1,1)}
  if(pulse>.3&&Math.random()<dt*3*pulse&&I.crack.length){const i=I.crack[(Math.random()*I.crack.length)|0],p=inPart('ember');p.x=i%W;p.y=(i/W)|0;p.vy=-5-Math.random()*5;I.parts.push(p)}
  // mist along the ground
  if(!I.mist){const MW=W*2,MH=I.GR+6;I.mist={w:MW,h:MH,v:new Float32Array(MW*MH)};for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const a=SKD.fbm(x*.05,y*.2),b=SKD.fbm((x-MW)*.05,y*.2),f=x/MW;I.mist.v[y*MW+x]=a*(1-f)+b*f}}
  {const M=I.mist,o=Math.floor(t*3)%M.w,y0=H-I.GR-6;g.fillStyle='#96a0be';for(let y=0;y<M.h;y++){const fall=1-Math.abs(y-6)/16;for(let x=(y+(t*6|0))&1;x<W;x+=2){const m=M.v[y*M.w+(x+o)%M.w];if(m>.58){g.globalAlpha=Math.min(1,(m-.58)*.9*fall);g.fillRect(x,y0+y,1,1)}}}g.globalAlpha=1}
  // the wisp itself, with a soft halo and a short trail
  const wx=Math.round(lx),wy=Math.round(ly);g.globalCompositeOperation='lighter';const hg=g.createRadialGradient(wx,wy,0,wx,wy,14);hg.addColorStop(0,'rgba(180,230,255,.45)');hg.addColorStop(1,'rgba(180,230,255,0)');g.fillStyle=hg;g.fillRect(wx-14,wy-14,28,28);g.globalCompositeOperation='source-over';
  (I.trail=I.trail||[]).push([lx,ly,t]);while(I.trail.length&&t-I.trail[0][2]>.5)I.trail.shift();for(const[a,b,tt]of I.trail){if(Math.random()<.3){g.fillStyle='rgba(200,240,255,'+(.6*(1-(t-tt)/.5)).toFixed(2)+')';g.fillRect(Math.round(a+(Math.random()-.5)*3),Math.round(b+(Math.random()-.5)*3),1,1)}}
  g.fillStyle='#d8f4ff';g.fillRect(wx-1,wy-1,2,2);g.fillStyle='#ffffff';g.fillRect(wx-1,wy-1,1,1);g.fillStyle='rgba(160,220,255,.55)';g.fillRect(wx-2,wy-1,1,2);g.fillRect(wx+1,wy-1,1,2);g.fillRect(wx-1,wy-2,2,1);g.fillRect(wx-1,wy+1,2,1);
  // selection marks either side of the chosen word, once the menu is up
  if(t>4.6&&I.mb[I.sel]){const b=I.mb[I.sel],yy=Math.round((b.y0+b.y1)/2),bob=Math.round(Math.sin(t*4));g.fillStyle='#ffd870';for(const[xx,s]of[[b.x0-6+bob,1],[b.x1+5-bob,-1]]){g.fillRect(xx,yy,1,1);g.fillRect(xx-s,yy-1,1,3)}}
  // fade in from black, and the shake when the hand snaps back
  if(t<.8){g.fillStyle='rgba(0,0,0,'+(1-t/.8).toFixed(2)+')';g.fillRect(0,0,W,H)}
  const sh=I.shake>0?Math.round((Math.random()-.5)*2):0;I.cv.style.transform=sh?'translate('+sh*I.S+'px,'+(Math.random()<.5?I.S:0)+'px)':'';
  I.root.classList.toggle('up',t>4.4)}
const t1c=b=>(b.y0+b.y1)/2;

// ---------- the page around it ----------
function introDom(){const I=INTRO;if(I.root)return;const st=document.createElement('style');st.textContent=`
#intro{position:fixed;inset:0;z-index:14;overflow:hidden;background:#000;display:none}#intro.on{display:block}
#introC{position:absolute;left:0;top:0;image-rendering:pixelated;image-rendering:crisp-edges}
#intro .il{position:absolute;left:0;right:0;text-align:center;color:#cbb88e;font:600 12px/1 var(--serif,serif);letter-spacing:.32em;text-transform:uppercase;text-shadow:0 1px 0 #000,0 0 8px #000;opacity:0;transition:opacity 1.2s;pointer-events:none}
#intro.up .il{opacity:.85}#intro .il.tg{font-style:italic;text-transform:none;letter-spacing:.12em;font-size:14px;color:#a9b4d8}
#intro .il.hint{font:12px/1.4 var(--serif,serif);letter-spacing:.05em;text-transform:none;color:#8a8070}
#intro .ib{position:absolute;background:none;border:0;color:transparent;cursor:pointer;padding:0;opacity:0;pointer-events:none}#intro.up .ib{pointer-events:auto}
#intro .ib:focus{outline:none}
#intro .skip{position:absolute;right:14px;bottom:10px;color:#6a6458;font:11px var(--serif,serif);letter-spacing:.2em;opacity:.7;transition:opacity .6s;pointer-events:none}#intro.up .skip{opacity:0}
body:has(#create.on) #intro .il,body:has(#create.on) #intro .ib{display:none}
#title{background:none!important;pointer-events:none}#title #titleBox{display:none}`;document.head.appendChild(st);
  const r=document.createElement('div');r.id='intro';r.innerHTML='<canvas id="introC"></canvas><div class="il kick">Chapter One · The Stopped Hour</div><div class="il tg">when you move, the world moves</div><div class="il hint">Arrows or WASD to choose · Enter to begin</div><div class="skip">press any key</div>';
  document.body.appendChild(r);I.root=r;I.cv=r.querySelector('canvas');I.ctx=I.cv.getContext('2d');
  const pos=e=>{const b=I.cv.getBoundingClientRect();return[(e.clientX-b.left)/I.S,(e.clientY-b.top)/I.S]};
  r.addEventListener('mousemove',e=>{if(!I.built)return;I.mouse=pos(e);I.mouseT=I.t;const[x,y]=I.mouse;I.hover=null;(I.mb||[]).forEach((b,k)=>{if(x>=b.x0-8&&x<=b.x1+8&&y>=b.y0-3&&y<=b.y1+3){I.hover=k;if(I.sel!==k){I.sel=k;try{SFX.tick()}catch(e){}}}});r.style.cursor=I.hover!=null&&I.t>4.4?'pointer':''});
  r.addEventListener('mousedown',()=>{if(I.t<4.4)introSkip()});
  r.addEventListener('click',()=>{if(I.t>4.4&&I.hover!=null)introGo(I.hover)});
  addEventListener('resize',()=>{if(I.on){clearTimeout(I.rz);I.rz=setTimeout(()=>{I.built=false},120)}})}
function inLayoutHTML(){const I=INTRO,S=I.S,r=I.root;I.cv.style.width=I.W*S+'px';I.cv.style.height=I.H*S+'px';
  const k=r.querySelector('.kick'),tg=r.querySelector('.tg'),hi=r.querySelector('.hint'),top=I.ccy-I.R-22;
  k.style.top=Math.max(4,top*S-14)+'px';k.style.display=top*S-14>4?'':'none';tg.style.top=(I.tgy*S-7)+'px';hi.style.top=(innerHeight-24)+'px';
  r.querySelectorAll('.ib').forEach(b=>b.remove());I.mb.forEach((b,k)=>{const e=document.createElement('button');e.className='ib';e.textContent=I.items[k];e.setAttribute('aria-label',I.items[k]);
    Object.assign(e.style,{left:(b.x0-6)*S+'px',top:(b.y0-3)*S+'px',width:(b.x1-b.x0+13)*S+'px',height:(b.y1-b.y0+7)*S+'px'});e.onfocus=()=>{I.sel=k;I.kbT=I.t};e.onclick=ev=>{ev.stopPropagation();introGo(k)};r.appendChild(e)})}
function introSkip(){const I=INTRO;if(I.t<4.4){I.t=4.4;if(I.wisp){I.wisp.x=I.ccx-I.R-12;I.wisp.y=I.ccy-I.R*.15}}}
function introGo(k){const I=INTRO,it=I.items[k];audio();try{SFX.sel()}catch(e){}if(it==='CONTINUE')loadGame();else showCreate()}
function introKey(k,e){const I=INTRO;if(I.t<4.4){introSkip();e.preventDefault();return}
  if(k==='arrowup'||k==='w'){I.sel=(I.sel+I.items.length-1)%I.items.length;I.kbT=I.t;try{SFX.tick()}catch(er){}e.preventDefault()}
  else if(k==='arrowdown'||k==='s'){I.sel=(I.sel+1)%I.items.length;I.kbT=I.t;try{SFX.tick()}catch(er){}e.preventDefault()}
  else if(k==='enter'||k===' '){introGo(I.sel);e.preventDefault()}}
function introToggle(on){const I=INTRO;introDom();I.on=on;I.root.classList.toggle('on',on);if(on){if(I.seen&&I.t<4.4)I.t=4.4;I.built=false;I.sel=0;I.hover=null}else I.seen=true}
