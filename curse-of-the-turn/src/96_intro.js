// ================= THE STOPPED HOUR: a title screen lit live =================
// The whole title is a carved relief built with SKULL DEPTH: a stone wall, the broken Sun-Clock with its gold rays,
// the hands, the title letters and the menu words are all forms in one height field. Instead of baking the light,
// every frame is lit again from that field: the wisp is a point light that casts real shadows across the carving,
// the crack in the clock glows and lights the stone warm, and a low moon fills in once the intro is over.
// Pixel art that is relit every frame, with shadows, by a light that follows the mouse, is the point of it:
// a hand-painted title cannot do that.
const INTRO={on:false,t:0,built:false,sel:0,items:[],layers:[],info:[],page:'main',mouse:null,mouseT:-9,kbT:-9,shake:0,flare:0,parts:[],strain:{next:5.5,ph:-1,t:0},minA:0,lastMin:-1,seen:false};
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
function inText(str,px,sp,th){const ss=4,c=document.createElement('canvas'),g=c.getContext('2d'),font='bold '+px*ss+'px "Iowan Old Style","Palatino Linotype","Book Antiqua",Palatino,Georgia,"DejaVu Serif",serif';
  g.font=font;let w=0;for(const ch of str)w+=g.measureText(ch).width+sp*ss;w=Math.ceil(w/ss)+4;const h=Math.ceil(px*1.1)+4;c.width=w*ss;c.height=h*ss;g.font=font;g.fillStyle='#fff';g.textBaseline='middle';
  let x=2*ss;for(const ch of str){g.fillText(ch,x,h*ss/2+px*ss*.04);x+=g.measureText(ch).width+sp*ss}
  const d=g.getImageData(0,0,c.width,c.height).data,m=new Uint8Array(w*h);let x0=w,x1=0,y0=h,y1=0;
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){let a=0;for(let j=0;j<ss;j++)for(let k=0;k<ss;k++)a+=d[((y*ss+j)*c.width+xx*ss+k)*4+3];if(a/(ss*ss*255)>(th||.45)){m[y*w+xx]=1;x0=Math.min(x0,xx);x1=Math.max(x1,xx);y0=Math.min(y0,y);y1=Math.max(y1,y)}}
  return{w,h,m,x0,x1,y0,y1}}
// distance in from the edge of a mask, up to n: the bevel of a carved letter
function inBevel(m,w,h,n){const d=new Uint8Array(w*h);for(let i=0;i<w*h;i++)d[i]=m[i]?n:0;
  for(let k=1;k<n;k++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(d[i]<=k)continue;const nb=[x>0?d[i-1]:0,x<w-1?d[i+1]:0,y>0?d[i-w]:0,y<h-1?d[i+w]:0];if(Math.min(...nb)<k)d[i]=k}return d}

function introBuild(){const S=Math.max(2,Math.round(Math.min(innerHeight,innerWidth)/270)),W=Math.ceil(innerWidth/S),H=Math.ceil(innerHeight/S),N=W*H,h1=SKD.h1,fbm=SKD.fbm;
  const I=Object.assign(INTRO,{S,W,H,N,HT:new Float32Array(N),MT:new Uint8Array(N),MI:new Int8Array(N).fill(-1),NX:new Float32Array(N),NY:new Float32Array(N),NZ:new Float32Array(N),AO:new Float32Array(N),MS:new Uint8Array(N),BA:new Float32Array(N),BM:new Float32Array(N),VG:new Float32Array(N),vgOK:0,layers:[],page:'main',pending:null,dirty:null,info:[],infoK:-1,lastMin:-1});
  const{HT,MT}=I;
  // layout: the clock, two title lines and the choices packed into as few rows as fit
  const GR=16,MF=11;I.has=!!localStorage.getItem(SAVE_KEY);const labels=I.has?['CONTINUE','NEW GAME','OPTIONS']:['NEW GAME','OPTIONS'];
  const mw=labels.map(s=>{const T=inText(s,MF,1.5);return T.x1-T.x0+1}),rows=[];{let cur=[],cw=0;labels.forEach((s,k)=>{if(cur.length&&cw+16+mw[k]>W*.9){rows.push(cur);cur=[];cw=0}cw+=(cur.length?16:0)+mw[k];cur.push(k)});rows.push(cur)}
  const menuH=rows.length*(MF+8);let R=74,TF,ccy,t1y,t2y,my;
  for(;R>30;R--){TF=Math.max(15,Math.min(26,Math.round(R*.36)));ccy=Math.round(Math.max(10,H*.04)+R+18);t1y=ccy+R*.66;t2y=t1y+TF*1.02;my=t2y+TF*.62+14;
    if(my+menuH<=H-GR-4&&(R+18)*2<W*.92&&inText('OF THE TURN',TF,1).w<W*.94)break}
  {const slack=H-GR-4-(my+menuH)-Math.max(10,H*.04);if(slack>8){const d=Math.round(slack*.42);ccy+=d;t1y+=d;t2y+=d;my+=d}}
  const ccx=Math.round(W/2);Object.assign(I,{R,ccx,ccy,TF,MF,t1y,t2y,my,GR,labels,mw,rows,cTop:Math.round(t1y-TF*.65),cBot:H-GR-4});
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
  I.base={HT:HT.slice(),MT:MT.slice()};
  inPageMain();
  // framing trees, from the same pool as the game's blossoms, kept clear of the words
  I.mist=null;I.trees=[];I.safeW=W*.94;{const boxes=[I.t1,I.t2,...I.items.map(it=>it.box)];
    for(const[v,side,ph]of[[3,-1,1],[10,1,4]]){const img=treeAged(BIO.blossom.tree(v)),tw=img.width,th=img.height,y0=H-GR+4-th;
      for(const x of side<0?[Math.max(14,W*.07),tw*.3]:[Math.min(W-14,W*.93),W-tw*.3]){const a=x-tw*.42,b=x+tw*.42;if(!boxes.some(q=>q.x1>a&&q.x0<b&&q.y1>y0+4)){I.trees.push({img,x,ph});I.safeW=Math.min(I.safeW,2*(side<0?ccx-b:a-ccx)-8);break}}}}
  inCompose(0,0,W,H);
  I.img=I.ctx.createImageData(W,H);I.buf=new Uint32Array(I.img.data.buffer);I.cv.width=W;I.cv.height=H;
  if(!I.parts.length)for(let k=0;k<46;k++)I.parts.push(inPart(k<30?'dust':'petal',true));
  inLayoutHTML();I.built=true}

// ---------- carved layers: words and reliefs that rise out of the wall and sink back into it ----------
function inLayer(T,d,ox,oy,mat,base,mi,o){const{w,h,m}=T,hv=new Float32Array(w*h),ch=new Uint8Array(w*h),fbm=SKD.fbm,hol=o&&o.hollow;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=y*w+x;if(m[j])hv[j]=(typeof base==='function'?base(j):base)+(d?d[j]*(mat===2?1.3:1):0)+fbm((x+ox)*.5,(y+oy)*.5)*.4;
    else if(!hol&&((x>0&&m[j-1])||(x<w-1&&m[j+1])||(y>0&&m[j-w])||(y<h-1&&m[j+w])))ch[j]=1}
  return Object.assign({w,h,m,hv,ch,ox,oy,mat,mi:mi==null?-1:mi,rise:0,tgt:1,start:0,spd:3.5,box:{x0:ox+T.x0,x1:ox+T.x1,y0:oy+T.y0,y1:oy+T.y1}},o||{})}
function inWord(str,x,cy,px,sp,mat,base,bev,mi,al,o){const T=inText(str,px,sp),d=inBevel(T.m,T.w,T.h,bev);
  return inLayer(T,d,Math.round(al==='l'?x-T.x0:al==='r'?x-T.x1:x-(T.x0+T.x1)/2),Math.round(cy-(T.y0+T.y1)/2),mat,base,mi,o)}
// a sprite turned into stone: its light and dark become height, its outline a groove; hollow ones are empty niches
function inRelief(img,cx,by,mi,hollow,o){const w=img.width,h=img.height,px=img.getContext('2d').getImageData(0,0,w,h).data,m=new Uint8Array(w*h),L=new Float32Array(w*h);let x0=w,x1=0,y0=h,y1=0;
  for(let j=0;j<w*h;j++)if(px[j*4+3]>60){m[j]=1;L[j]=(px[j*4]*.3+px[j*4+1]*.59+px[j*4+2]*.11)/255;const x=j%w,y=(j/w)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const T={w,h,m,x0,x1,y0,y1};
  return inLayer(T,hollow?null:inBevel(m,w,h,2),Math.round(cx-(x0+x1)/2),Math.round(by-y1),6,hollow?j=>-2.6-(w>30?1.2:0)+L[j]*.6:j=>3+L[j]*(w>30?6:4.5),mi,Object.assign({hollow},o))}
function inDirty(b){const I=INTRO,d=I.dirty;I.dirty=d?{x0:Math.min(d.x0,b.x0),x1:Math.max(d.x1,b.x1),y0:Math.min(d.y0,b.y0),y1:Math.max(d.y1,b.y1)}:{...b}}
function inDrop(L){const I=INTRO,k=I.layers.indexOf(L);if(k>=0){I.layers.splice(k,1);inDirty(L.box)}}
// rebuild part of the field: the bare wall and clock, then the hands, then every layer at its current rise; then relight it
function inCompose(x0,y0,x1,y1){const I=INTRO,{W,H,HT,MT,MI,R,ccx,ccy}=I,B=I.base;x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(W,Math.ceil(x1));y1=Math.min(H,Math.ceil(y1));if(x1<=x0||y1<=y0)return;
  for(let y=y0;y<y1;y++){const r=y*W;HT.set(B.HT.subarray(r+x0,r+x1),r+x0);MT.set(B.MT.subarray(r+x0,r+x1),r+x0);MI.fill(-1,r+x0,r+x1)}
  if(x1>ccx-R&&x0<ccx+R&&y1>ccy-R&&y0<ccy+R)inDrawHands(Math.max(x0,ccx-R),Math.max(y0,ccy-R),Math.min(x1,ccx+R),Math.min(y1,ccy+R));
  for(const L of I.layers){const r=inSS(0,1,L.rise);if(r<=0)continue;if(L.ox+L.w<=x0||L.ox>=x1||L.oy+L.h<=y0||L.oy>=y1)continue;
    const X0=Math.max(x0,L.ox),X1=Math.min(x1,L.ox+L.w),Y0=Math.max(y0,L.oy),Y1=Math.min(y1,L.oy+L.h);
    for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const j=(y-L.oy)*L.w+x-L.ox,i=y*W+x;
      if(L.m[j]){HT[i]+=(L.hv[j]-HT[i])*r;if(r>.35){MT[i]=L.mat;MI[i]=L.mi}}else if(L.ch[j]&&MT[i]!==3)HT[i]-=1.2*r}}
  inNormals(x0-3,y0-3,x1+20,y1+20)}

// ---------- the pages ----------
function inPageMain(){const I=INTRO,{ccx,TF,MF,t1y,t2y,my,rows,mw,labels}=I,t0=I.t<2?2.1:I.t;
  const a=inWord('THE CURSE',ccx,t1y,TF,1,2,10,3,null,'c',{start:t0,spd:1.6}),b=inWord('OF THE TURN',ccx,t2y,TF,1,2,10,3,null,'c',{start:t0+.3,spd:1.6});I.t1=a.box;I.t2=b.box;
  const ms=I.t<4?4:t0+.25;I.layers.push(a,b);I.items=[];
  rows.forEach((row,r)=>{const tw=row.reduce((s,k,j)=>s+mw[k]+(j?16:0),0);let x=ccx-tw/2;row.forEach(k=>{const l=inWord(labels[k],x,my+r*(MF+8)+MF/2,MF,1.5,6,5,2,k,'l',{start:ms+k*.07});I.layers.push(l);I.items[k]={k:labels[k],box:l.box};x+=mw[k]+16})})}
const IN_OPTS=[['mus','MUSIC'],['amb','AMBIENCE'],['sfx','EFFECTS'],['vox','VOICES'],['tilt','TILT-SHIFT'],['shake','SCREEN SHAKE'],['nums','COMBAT TEXT'],['log','MESSAGES'],['back','BACK']];
const inOptVal=k=>k==='back'?'':k==='mus'||k==='amb'||k==='sfx'||k==='vox'?String(Math.round(SND[k]*100)):k==='tilt'?(tiltOn?'ON':'OFF'):(GOPT[k]?'ON':'OFF');
function inPageOptions(){const I=INTRO,t0=I.t,n=IN_OPTS.length,top=Math.max(I.cTop,I.ccy+I.R+6),avail=I.cBot-top,wd=(s,F,sp)=>{const T=inText(s,F,sp);return T.x1-T.x0+1};let F=I.MF,colW,rowH,cols,nr;
  for(;F>=8;F--){colW=Math.max(...IN_OPTS.map(o=>wd(o[1],F,1.5)))+14+wd('100',F,1);rowH=F+(F>9?6:5);cols=Math.ceil(n/Math.max(1,Math.floor(avail/rowH)));if(cols*colW+(cols-1)*24<=I.safeW)break}
  nr=Math.ceil(n/cols);cols=Math.ceil(n/nr);const tw=cols*colW+(cols-1)*24,x0=Math.round(I.ccx-tw/2),y0=Math.round(top+(avail-nr*rowH)/2+rowH/2);I.optF=F;
  I.items=IN_OPTS.map(([k,lab],q)=>{const x=x0+Math.floor(q/nr)*(colW+24),y=y0+(q%nr)*rowH,l=inWord(lab,x,y,F,1.5,6,5,2,q,'l',{start:t0+q*.04});I.layers.push(l);
    const it={k,lab:l,box:{...l.box},vx:x+colW,vy:y};inOptValLayer(it,q,t0+q*.04+.1);return it})}
function inOptValLayer(it,q,start){const I=INTRO,v=inOptVal(it.k);if(it.vl)inDrop(it.vl);it.vl=null;if(!v)return;
  const l=inWord(v,it.vx,it.vy,I.optF,1,2,6,2,q,'r',{start:start==null?I.t:start,rise:start==null?.3:0,spd:6});I.layers.push(l);it.vl=l;const b=it.lab.box;
  it.box={x0:Math.min(b.x0,l.box.x0),x1:Math.max(b.x1,l.box.x1),y0:Math.min(b.y0,l.box.y0),y1:Math.max(b.y1,l.box.y1)};inDirty(l.box)}
function inOptSet(q,dir){const I=INTRO,it=I.items[q];if(!it)return;const k=it.k;if(k==='back'){if(!dir)inPage('main');return}
  if(k==='mus'||k==='amb'||k==='sfx'||k==='vox'){let v=Math.round(SND[k]*10);v=dir?Math.max(0,Math.min(10,v+dir)):(v>=10?0:v+1);SND[k]=v/10;try{applyVol();localStorage.setItem('cott_vol',JSON.stringify(SND))}catch(e){}}
  else if(k==='tilt')toggleTilt();else{GOPT[k]=GOPT[k]?0:1;try{localStorage.setItem('cott_opt',JSON.stringify(GOPT))}catch(e){}if(k==='shake'&&GOPT.shake)I.shake=.15}
  audio();try{SFX.tick()}catch(e){}inOptValLayer(it,q)}
const inTrim=img=>{const w=img.width,h=img.height,d=img.getContext?img.getContext('2d').getImageData(0,0,w,h).data:null;if(!d)return img;let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return img;const c=document.createElement('canvas');c.width=x1-x0+1;c.height=y1-y0+1;c.getContext('2d').drawImage(img,-x0,-y0);return c};
const inUp=(img,k)=>{if(k===1)return img;const c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,0,0,c.width,c.height);return c};
// heroes carved either side of the clock, large; on narrow screens, a small row beneath it
// one hero, carved four times: the paths he can start on
const inPaths=()=>STARTERS.map(j=>({id:j,race:'The',cls:JOBS[j].n,spr:JOB_LOOK[j],hp:HERO_BASE.hp,atk:HERO_BASE.atk,def:HERO_BASE.def,job:1}));
function inPageHeroes(){const I=INTRO,t0=I.t,HL=inPaths(),n=HL.length,raw=HL.map(h=>inTrim((HSPR[h.spr]||HSPR.fighter)[0])),{ccx,ccy,R,MF}=I;
  let nameF=Math.max(9,Math.round(I.TF*.5));const longest=HL.map(h=>(h.race+' '+h.cls).toUpperCase()).sort((a,b)=>b.length-a.length)[0];while(nameF>8&&inText(longest,nameF,1.2).w>I.safeW)nameF--;
  const side=ccx-R-24,mw=Math.max(...raw.map(c=>c.width)),mh=Math.max(...raw.map(c=>c.height)),half=Math.ceil(n/2),fit=k=>side>=2*(mw*k+10)&&Math.ceil(half/2)*(mh*k+12)<I.H-I.GR-120&&ccy+mh*k+8<I.H-I.GR-60,sc=fit(3)?3:fit(2)?2:side>=2*(mw+8)?1:0;
  let pos;if(sc){const cw=mw*sc+10,rh=mh*sc+12,rows=Math.ceil(half/2),y0=Math.round(ccy-rows*rh/2+mh*sc);
      pos=k=>{const s=k<half?-1:1,q=k<half?k:k-half,c=q%2,r=Math.floor(q/2),bx=s<0?Math.round(side/2):Math.round(I.W-side/2);return[Math.round(bx+(c-.5)*cw),y0+r*rh]};
      I.infoY=Math.min(I.H-I.GR-4-(nameF+MF+6)-MF-12,ccy+R+8)}
  else{const cw=mw+8,ch=mh,cols0=Math.min(n,Math.max(1,Math.floor(I.safeW/cw))),rows=Math.ceil(n/cols0),cols=Math.ceil(n/rows),y0=Math.max(I.cTop,ccy+R+4);
      pos=k=>{const r=Math.floor(k/cols),c=k%cols,rowN=Math.min(cols,n-r*cols);return[Math.round(ccx-rowN*cw/2+cw*(c+.5)),y0+r*(ch+6)+ch]};I.infoY=y0+rows*(ch+6)+3}
  I.items=HL.map((h,k)=>{const[cx,by]=pos(k),starter=STARTERS.includes(h.id),l=inRelief(inUp(raw[k],sc||1),cx,by,k,!starter,{start:t0+k*.05});I.layers.push(l);return{k:'hero',h,starter,box:l.box,relief:1}});
  I.nameF=nameF;const bk=inWord('BACK',ccx,I.infoY+nameF+MF+10+MF/2,MF,1.5,6,5,2,n,'c',{start:t0+.4});I.layers.push(bk);I.items.push({k:'back',box:bk.box})}
function inHeroInfo(){const I=INTRO;if(I.page!=='heroes'||I.pending)return;const it=I.items[I.sel],key=it&&it.k==='hero'?I.sel:-1;if(key===I.infoK)return;I.infoK=key;
  for(const l of I.info)inDrop(l);I.info=[];if(key<0)return;const h=it.h;
  const a=inWord((h.race+' '+h.cls).toUpperCase(),I.ccx,I.infoY+I.nameF/2,I.nameF,1.2,2,6,2,null,'c',{start:I.t,spd:7});
  let st=h.job?('AS MAIN JOB: '+JOBS[h.id].main[0]).toUpperCase():'HP '+h.hp+'   ATK '+h.atk+'   DEF '+h.def+(it.starter?'':'   · ON THE ROAD');let sf=I.MF-2;while(sf>8&&inText(st,sf,1.4).w>I.W*.94)sf--;if(!h.job&&inText(st,sf,1.4).w>I.W*.94)st='HP '+h.hp+'  ATK '+h.atk+'  DEF '+h.def;
  const b=inWord(st,I.ccx,I.infoY+I.nameF+3+I.MF/2,sf,1.4,6,4,1,null,'c',{start:I.t+.04,spd:7});
  I.info=[a,b];I.layers.push(a,b)}
function inPage(name){const I=INTRO;if(I.pending)return;if(I.page==='main')I.lastMainSel=I.sel;for(const L of I.layers){L.tgt=0;L.start=I.t;L.spd=5}I.pending=name;I.pageT=I.t+.22;I.items=[];I.hover=null;try{SFX.sel()}catch(e){}inLayoutHTML()}
function inPageSwap(){const I=INTRO;for(const L of I.layers)inDirty(L.box);I.layers=[];I.info=[];I.infoK=-1;I.page=I.pending;I.pending=null;
  if(I.page==='main'){inPageMain();I.sel=Math.min(I.lastMainSel||0,I.items.length-1)}else{I.sel=0;if(I.page==='options')inPageOptions();else inPageHeroes()}I.kbT=I.t;inLayoutHTML()}
// the hands: minute strains toward the hour and is pulled back; drawn into the field over the face
function inDrawHands(x0,y0,x1,y1){const I=INTRO,{W,R,ccx,ccy,HT,MT}=I;
  const hand=(ang,len,tail,wf,base)=>{const dx=Math.sin(ang),dy=-Math.cos(ang);for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const px=x+.5-ccx,py=y+.5-ccy,al=px*dx+py*dy,pp=Math.abs(px*dy-py*dx);
      if(al<-tail-3||al>len)continue;let w2=wf(al)/2,hh=-1;if(pp<w2)hh=base+1.6*Math.sqrt(1-(pp/w2)*(pp/w2));
      const cw=Math.hypot(al+tail,pp);if(tail&&cw<2.7)hh=Math.max(hh,base+1.4*Math.sqrt(1-cw*cw/7.3));if(hh<0)continue;const i=y*W+x;if(hh>HT[i]){HT[i]=hh;MT[i]=2}}};
  hand((9+59/60)/12*Math.PI*2,R*.52,0,al=>al<0?3.4:al<R*.34?3.4+al/(R*.34)*1.8:Math.max(.9,5.2*(1-(al-R*.34)/(R*.18))),8);
  hand(I.minA*Math.PI/180,R-11,8,al=>al<0?2:Math.max(.9,3.2*(1-al/(R-11))+.6),10);
  for(let y=Math.max(y0,ccy-6);y<Math.min(y1,ccy+6);y++)for(let x=Math.max(x0,ccx-6);x<Math.min(x1,ccx+6);x++){const d=Math.hypot(x+.5-ccx,y+.5-ccy);if(d<4.6){const i=y*W+x;HT[i]=12+2.2*Math.sqrt(1-d*d/21.2);MT[i]=2}}}
function inHands(){const I=INTRO,deg=Math.round(I.minA*2)/2;if(deg===I.lastMin)return;I.lastMin=deg;inCompose(I.ccx-I.R,I.ccy-I.R,I.ccx+I.R,I.ccy+I.R)}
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
  I.minA=minA;inHands();
  // carved layers rising and sinking; a page swap once the old one has sunk
  if(I.pending&&t>=I.pageT)inPageSwap();inHeroInfo();
  for(const L of I.layers){if(t<L.start||L.rise===L.tgt)continue;L.rise=L.tgt>L.rise?Math.min(L.tgt,L.rise+dt*L.spd):Math.max(L.tgt,L.rise-dt*L.spd);inDirty(L.box)}
  if(I.dirty){const d=I.dirty;I.dirty=null;inCompose(d.x0-2,d.y0-2,d.x1+3,d.y1+3)}
  I.flare=Math.max(0,I.flare-dt*1.4);I.shake=Math.max(0,I.shake-dt);
  // where the wisp is: on its path through the intro, then following the mouse, the menu, or idling round the clock
  const w=I.wisp||(I.wisp={x:-12,y:ccy+R*.6,vx:0,vy:0});let tx,ty;
  if(t<4.9){const K=[[0,-14,ccy+R*.7],[1.2,ccx-R*.95,ccy+R*.25],[2,ccx-R*.1,ccy-R*.4],[2.6,I.t1.x0-8,I.t1y0||t1c(I.t1)],[3.25,I.t1.x1+6,t1c(I.t1)],[3.6,I.t2.x1+6,t1c(I.t2)],[4.3,I.t2.x0-6,t1c(I.t2)],[4.9,ccx-R-12,ccy-R*.15]];
    let j=0;while(j<K.length-2&&t>K[j+1][0])j++;const a=K[Math.max(0,j-1)],b=K[j],c=K[j+1],d=K[Math.min(K.length-1,j+2)],u=Math.max(0,Math.min(1,(t-b[0])/(c[0]-b[0])));
    const cr=(p0,p1,p2,p3)=>.5*(2*p1+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u*u+(-p0+3*p1-3*p2+p3)*u*u*u);w.x=cr(a[1],b[1],c[1],d[1]);w.y=cr(a[2],b[2],c[2],d[2]);w.vx=w.vy=0}
  else{const now=t,hov=I.hover!=null?I.hover:null;let tg=null;
    if(hov!=null||now-I.kbT<4||(I.page!=='main'&&now-I.mouseT>1.5)){const it=I.items[hov!=null?hov:I.sel];if(it){const b=it.box;tg=it.relief?[(b.x0+b.x1)/2+4,b.y0-6]:[b.x0-7,(b.y0+b.y1)/2]}}
    if(!tg&&I.mouse&&now-I.mouseT<3)tg=I.mouse;if(!tg)tg=[ccx+Math.cos(now*.37)*R*1.18,ccy+Math.sin(now*.51)*R*.72];
    w.vx+=(tg[0]-w.x)*dt*9;w.vy+=(tg[1]-w.y)*dt*9;const damp=Math.pow(.02,dt);w.vx*=damp;w.vy*=damp;w.x+=w.vx*dt;w.y+=w.vy*dt}
  const lx=w.x,ly=w.y,lz=19+2.5*Math.sin(t*2.2),rad=Math.max(90,R*1.6),rad2=rad*rad;
  // the crack's own light, warm and breathing, with a flare when the hand is pulled back
  const pulse=crackOn*(.72+.18*Math.sin(t*2.1)+.08*Math.sin(t*7.3)+.6*I.flare),cx2=I.cx2,cy2=I.cy2,crad=R*1.25;
  const bay=SKD.BAY,BA=I.BA,BM=I.BM,VG=I.VG;
  if(!I.vgOK){const vgx=W/2,vgy=H*.46,vgr=Math.hypot(W,H)*.5;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const vr=Math.hypot(x-vgx,(y-vgy)*1.25)/vgr;VG[y*W+x]=1-.75*Math.max(0,vr-.5)}I.vgOK=1}
  const selRel=I.items[I.sel]&&I.items[I.sel].relief,selB=selRel?.03:.22+.06*Math.sin(t*3),wy0=ly-rad,wy1=ly+rad,cy0=cy2-crad,cy1=cy2+crad,selOn=t>4.6&&!I.pending,sel=I.sel;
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
    v+=wv+cv;if(isSel)v+=selB;else if(m===6)v+=.09*reveal*AO[i];if(m===2)v*=1.12;v*=VG[i];
    const mm=isSel?2:m;
    buf[i]=IN_PK[mm][cv>wv*.8&&cv>.05?1:0][Math.max(0,Math.min(7,Math.round(v*7+B*.9)))]}}
  const g=I.ctx;g.putImageData(I.img,0,0);
  // framing trees: drawn from their rigs so they rustle, dimmed by how far the light is
  I.treeA=(I.treeA==null?1:I.treeA)+((I.page!=='main'&&W<H?0:1)-(I.treeA==null?1:I.treeA))*Math.min(1,dt*6);if(I.treeA>.02)for(const tr of I.trees){const s=rigSL(2.4,tr.ph),c=rigPose(tr.img,s[0],Math.max(1,s[1]))||tr.img,x=Math.round(tr.x-c.width/2),y=H-I.GR+4-c.height;
    const tc=I.tc||(I.tc=document.createElement('canvas'));tc.width=c.width;tc.height=c.height;const q=tc.getContext('2d');q.drawImage(c,0,0);
    const dd=Math.hypot(lx-tr.x,ly-(y+c.height*.4));q.globalCompositeOperation='source-atop';q.fillStyle='rgba(8,6,18,'+Math.max(.15,Math.min(.92,.92-1.4*Math.max(0,1-dd/rad)*(t>.5?1:0)-reveal*.42)).toFixed(2)+')';q.fillRect(0,0,c.width,c.height);g.globalAlpha=I.treeA;g.drawImage(tc,x,y);g.globalAlpha=1}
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
  if(t>4.6&&!I.pending&&I.items[I.sel]&&!I.items[I.sel].relief){const b=I.items[I.sel].box,yy=Math.round((b.y0+b.y1)/2),bob=Math.round(Math.sin(t*4));g.fillStyle='#ffd870';for(const[xx,s]of[[b.x0-6+bob,1],[b.x1+5-bob,-1]]){g.fillRect(xx,yy,1,1);g.fillRect(xx-s,yy-1,1,3)}}
  // fade in from black, and the shake when the hand snaps back
  if(t<.8){g.fillStyle='rgba(0,0,0,'+(1-t/.8).toFixed(2)+')';g.fillRect(0,0,W,H)}
  const sh=I.shake>0&&GOPT.shake?Math.round((Math.random()-.5)*2):0;I.cv.style.transform=sh?'translate('+sh*I.S+'px,'+(Math.random()<.5?I.S:0)+'px)':'';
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
  const r=document.createElement('div');r.id='intro';r.innerHTML='<canvas id="introC"></canvas><div class="il kick">Chapter One · The Stopped Hour</div><div class="il hint"></div><div class="skip">press any key</div>';
  document.body.appendChild(r);I.root=r;I.cv=r.querySelector('canvas');I.ctx=I.cv.getContext('2d');
  const pos=e=>{const b=I.cv.getBoundingClientRect();return[(e.clientX-b.left)/I.S,(e.clientY-b.top)/I.S]};
  r.addEventListener('mousemove',e=>{if(!I.built)return;I.mouse=pos(e);I.mouseT=I.t;const[x,y]=I.mouse;I.hover=null;(I.items||[]).forEach((it,k)=>{const b=it.box;if(x>=b.x0-(it.relief?3:8)&&x<=b.x1+(it.relief?3:8)&&y>=b.y0-3&&y<=b.y1+3){I.hover=k;if(I.sel!==k){I.sel=k;try{SFX.tick()}catch(e){}}}});r.style.cursor=I.hover!=null&&I.t>4.4?'pointer':''});
  r.addEventListener('wheel',e=>{if(I.page==='options'&&I.hover!=null){inOptSet(I.hover,e.deltaY<0?1:-1);e.preventDefault()}},{passive:false});
  r.addEventListener('mousedown',()=>{audio();if(I.t<4.4)introSkip()});
  r.addEventListener('click',()=>{if(I.t>4.4&&I.hover!=null)introGo(I.hover)});
  addEventListener('resize',()=>{if(I.on){clearTimeout(I.rz);I.rz=setTimeout(()=>{I.built=false},120)}})}
const IN_HINT={main:'⏎ select',options:'▴▾ choose · ◂▸ change · esc back',heroes:'⏎ play as · esc back'};
function inLayoutHTML(){const I=INTRO,S=I.S,r=I.root;I.cv.style.width=I.W*S+'px';I.cv.style.height=I.H*S+'px';
  const k=r.querySelector('.kick'),hi=r.querySelector('.hint'),top=I.ccy-I.R-22;
  k.style.top=Math.max(4,top*S-14)+'px';k.style.display=top*S-14>4?'':'none';hi.style.top=(innerHeight-24)+'px';hi.textContent=I.pending?'':IN_HINT[I.page]||'';
  r.querySelectorAll('.ib').forEach(b=>b.remove());I.items.forEach((it,k)=>{const b=it.box,e=document.createElement('button'),nm=it.h?it.h.race+' '+it.h.cls:it.lab?IN_OPTS[k][1]:it.k;e.className='ib';e.textContent=nm;e.setAttribute('aria-label',nm);
    Object.assign(e.style,{left:(b.x0-6)*S+'px',top:(b.y0-3)*S+'px',width:(b.x1-b.x0+13)*S+'px',height:(b.y1-b.y0+7)*S+'px'});e.onfocus=()=>{I.sel=k;I.kbT=I.t};e.onclick=ev=>{ev.stopPropagation();introGo(k)};r.appendChild(e)})}
function introSkip(){const I=INTRO;if(I.t<4.4){I.t=4.4;if(I.wisp){I.wisp.x=I.ccx-I.R-12;I.wisp.y=I.ccy-I.R*.15}}}
function introGo(k){const I=INTRO,it=I.items[k];if(!it||I.pending)return;audio();
  if(I.page==='main'){I.lastMainSel=k;if(it.k==='CONTINUE'||it.k==='NEW GAME'){try{SFX.sel()}catch(e){}if(it.k==='CONTINUE')loadGame();else showCreate()}else inPage(it.k==='PATHS'?'heroes':'options')}
  else if(I.page==='options')inOptSet(k,0);
  else if(it.k==='back')inPage('main');
  else if(it.starter){selH=STARTERS.indexOf(it.h.id);try{SFX.sel()}catch(e){}showCreate()}
  else{I.shake=.14;try{SFX.tick()}catch(e){}}}
function introKey(k,e){const I=INTRO;audio();if(I.t<4.4){introSkip();e.preventDefault();return}if(I.pending){e.preventDefault();return}
  const n=I.items.length,mv=d=>{I.sel=(I.sel+d+n)%n;I.kbT=I.t;try{SFX.tick()}catch(er){}},up=k==='arrowup'||k==='w',dn=k==='arrowdown'||k==='s',lf=k==='arrowleft'||k==='a',rt=k==='arrowright'||k==='d';
  if(I.page==='options'&&(lf||rt)){inOptSet(I.sel,rt?1:-1);I.kbT=I.t}
  else if(up||lf)mv(-1);else if(dn||rt)mv(1);
  else if(k==='enter'||k===' ')introGo(I.sel);
  else if((k==='escape'||k==='backspace')&&I.page!=='main')inPage('main');
  else return;e.preventDefault()}
function introToggle(on){const I=INTRO;introDom();I.on=on;I.root.classList.toggle('on',on);if(on){if(I.seen&&I.t<4.4)I.t=4.4;I.built=false;I.sel=0;I.hover=null}else I.seen=true}
