// ================= detail: baked ground life, real water, soft light, small creatures, quest marks and the way forward =================
let waterFoam=null,waterD=null,darkC=null,darkX=null,darkD=null,life=[],birdT=8,hoverPath=null,hoverKey='',mapGraph=null;
const isWet=(x,y)=>!inb(x,y)||map[y][x]===3||ter[y][x]==='bridge'||ter[y][x]==='cut';
const isLand=(x,y)=>!isWet(x,y);

// ---------- water, baked once per map: shore-rounded, shallow to deep, with a dirt bank under grass ----------
function bakeWater(g){
  const deepPal=cur.water||(B.biome==='shroom'?['#16223e','#1c2c4c','#24385c','#30486c','#4a6888']:B.biome==='temple'?['#123a40','#18484c','#20585a','#2c6c6a','#4a8c84']:['#1a3e62','#204c74','#285e88','#36749c','#5a9ab8']);
  waterD=grid(0);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!isWet(x,y))continue;let d=4;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(inb(x+dx,y+dy)&&isLand(x+dx,y+dy))d=Math.min(d,Math.max(Math.abs(dx),Math.abs(dy)));waterD[y][x]=d}
  // the water's outline is a smoothed field of the wet tiles, so a staircase of tiles becomes a slanting bank;
  // it may lap a little into a land tile's corner but never reaches the middle, where people stand
  const WW=MW*TW,HH=MH*TH,WN=gnoise(rng(hashStr(cur.id)+5),5,WW,HH),WN2=gnoise(rng(hashStr(cur.id)+6),2,WW,HH),WK=new Uint8Array(WW*HH),FW=tileField(isWet);
  const landPx=(gx,gy)=>{const tx=Math.floor(gx/TW),ty=Math.floor(gy/TH);return inb(tx,ty)&&isLand(tx,ty)};
  const wv=(gx,gy)=>FW(gx,gy)+(WN(gx,gy)*.8+WN2(gx,gy)*.2-.5)*.46-.05-(landPx(gx,gy)?.13:0);
  const IMG=g.getImageData(0,0,WW,HH),ID=IMG.data,HC={},hx=c=>HC[c]||(HC[c]=c[0]==='#'?hex2(c):c.slice(4,-1).split(',').map(Number)),pads=[];
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const wet=isWet(x,y);let near=wet;if(!wet)for(let dy=-1;dy<=1&&!near;dy++)for(let dx=-1;dx<=1;dx++)if(inb(x+dx,y+dy)&&isWet(x+dx,y+dy)&&(dx||dy)){near=true;break}
    if(!near||map[y][x]===1)continue;const X=x*TW,Y=y*TH,wd=Math.max(1,waterD[y][x]);
    for(let py=0;py<TH;py++)for(let px=0;px<TW;px++){const gx=X+px,gy=Y+py,v=wv(gx,gy);if(v<.5)continue;
      const d=(v-.5)*22;let bk=0;for(let k=1;k<=3;k++)if(gy-k<0||wv(gx,gy-k)<.5){bk=gy-k<0?0:k;break}
      const h=hash(gx,gy);let col;
      if(bk){col=bk===1?'#5e4a32':bk===2?'#4a3a28':'#2c2218';WK[gy*WW+gx]=1}
      else{WK[gy*WW+gx]=2;
        if(d<1.1)col='#2a3a3a';
        else{const dv=d+(wd-1)*TH*.9+(h-.5)*3.2;col=dv<3.5?deepPal[4]:dv<8?deepPal[3]:dv<15?deepPal[2]:dv<26?deepPal[1]:deepPal[0];
          if(gy>=6&&wv(gx,gy-6)<.5)col=shade(col,.72)}}
      put(ID,(gy*WW+gx)*4,hx(col),1)}
    if(wet)pads.push(x,y)}
  g.putImageData(IMG,0,0);
  for(let q=0;q<pads.length;q+=2){const x=pads[q],y=pads[q+1],X=x*TW,Y=y*TH;
    // lily pads and weed in the shallows
    const hh=hash(x*41+7,y*23+3);if(waterD[y][x]<=1&&hh<.12&&ter[y][x]!=='bridge'){const lx=X+6+((hh*90)|0)%12,ly=Y+6+((hh*300)|0)%6;g.fillStyle='#2e6a2e';g.fillRect(lx-2,ly,5,2);g.fillRect(lx-1,ly-1,3,1);g.fillStyle='#4a8a3a';g.fillRect(lx-1,ly,2,1);if(hh<.04){g.fillStyle='#f0b8d0';g.fillRect(lx,ly-2,2,1);g.fillStyle='#fff';g.fillRect(lx,ly-2,1,1)}}}
  // foam: the water pixels that touch the bank, found once so the lapping can follow a crooked shore
  waterFoam=grid(null);const green=B.biome==='village'||B.biome==='blossom';
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]===1||ter[y][x]==='bridge')continue;const X=x*TW,Y=y*TH,arr=[];
    for(let py=0;py<TH;py++)for(let px=0;px<TW;px++){const gx=X+px,gy=Y+py,i=gy*WW+gx;if(WK[i]!==2)continue;
      const k=(xx,yy)=>xx<0||yy<0||xx>=WW||yy>=HH?2:WK[yy*WW+xx];
      if(k(gx-1,gy)!==2||k(gx+1,gy)!==2||k(gx,gy-1)!==2||k(gx,gy+1)!==2){arr.push(px|py<<5);
        // reeds and cattails where the bank is green
        if(green&&hash(gx*3+1,gy*7)<.035&&k(gx,gy-1)!==2){for(let b=0;b<3;b++){const bx=gx+b*2-2,hh=4+((hash(bx,gy)*4)|0);g.fillStyle=b%2?'#2e5a26':'#3e7030';g.fillRect(bx,gy-hh,1,hh);if(b===1&&hash(gx,gy)<.5){g.fillStyle='#5a3a22';g.fillRect(bx,gy-hh-1,1,3)}}}}}
    waterFoam[y][x]=arr.length?arr:null}
  // bridges: planks, rails, posts, and their shadow on the water
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(ter[y][x]!=='bridge')continue;const X=x*TW,Y=y*TH,horiz=!(map[y-1]&&map[y-1][x]===3&&map[y+1]&&map[y+1][x]===3)?false:true;
    g.fillStyle='rgba(0,0,0,.3)';horiz?g.fillRect(X,Y+TH-2,TW,3):g.fillRect(X+TW-2,Y,3,TH);
    if(horiz){g.fillStyle='#5c3e28';g.fillRect(X,Y+2,TW,TH-5);for(let i=0;i<TW;i+=4){const hv=hash(x*9+i,y);g.fillStyle=hv<.33?'#7c5636':hv<.66?'#86603c':'#6e4a30';g.fillRect(X+i,Y+3,3,TH-7);g.fillStyle='rgba(255,230,180,.12)';g.fillRect(X+i,Y+3,3,1)}
      g.fillStyle='#3e2a1c';g.fillRect(X,Y+1,TW,2);g.fillRect(X,Y+TH-4,TW,2);g.fillStyle='#8a6440';g.fillRect(X,Y+1,TW,1);
      if(x%2===0){g.fillStyle='#3e2a1c';g.fillRect(X+1,Y-3,3,5);g.fillRect(X+1,Y+TH-6,3,5);g.fillStyle='#8a6440';g.fillRect(X+1,Y-3,3,1)}}
    else{g.fillStyle='#5c3e28';g.fillRect(X+2,Y,TW-4,TH);for(let i=0;i<TH;i+=3){const hv=hash(x,y*9+i);g.fillStyle=hv<.33?'#7c5636':hv<.66?'#86603c':'#6e4a30';g.fillRect(X+3,Y+i,TW-6,2);g.fillStyle='rgba(255,230,180,.12)';g.fillRect(X+3,Y+i,TW-6,1)}
      g.fillStyle='#3e2a1c';g.fillRect(X+1,Y,2,TH);g.fillRect(X+TW-3,Y,2,TH);g.fillStyle='#8a6440';g.fillRect(X+1,Y,1,TH);
      if(y%2===0){g.fillStyle='#3e2a1c';g.fillRect(X,Y+1,3,4);g.fillRect(X+TW-3,Y+1,3,4)}}}}
function shade(hex,k){const n=parseInt(hex.slice(1),16);return'rgb('+[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.round(v*k)).join(',')+')'}
// ripples, glints and lapping foam: the only part of water drawn every frame
function drawWaterFx(x,y,X,Y){const L=isLand(x-1,y),R=isLand(x+1,y),U=isLand(x,y-1),D=isLand(x,y+1),wd=waterD?waterD[y][x]:2;
  const t0=U?5:2,t1=D?TH-3:TH-1,m0=L?4:1,m1=R?4:1;
  for(let i=0;i<2;i++){const h=hash(x*7+i*3,y*11+i),sp=3+h*4,len=3+((h*5)|0),pos=((T*sp+h*80)%(TW+len*2))-len,yy=Y+4+i*7+((h*3)|0)+Math.round(Math.sin(T*1.3+h*6+x*.6));
    const a=Math.max(X+m0,X+pos),b=Math.min(X+TW-m1,X+pos+len);if(b>a&&yy>=Y+t0&&yy<Y+t1){ctx.fillStyle='rgba(200,235,255,'+(.18+.16*Math.sin(T*1.7+h*9)+(wd>1?0:.08)).toFixed(2)+')';ctx.fillRect(a,yy,b-a,1)}}
  const gh=hash(x*13+1,y*17+2),ph=(T*.45+gh*9)%1;if(ph<.08){const gx=X+5+((gh*97)|0)%14,gy=Y+t0+((gh*311)|0)%Math.max(1,t1-t0-2);ctx.fillStyle='rgba(255,255,255,'+(1-ph/.08).toFixed(2)+')';ctx.fillRect(gx,gy,1,1);if(ph<.04){ctx.fillRect(gx-1,gy,3,1);ctx.fillRect(gx,gy-1,1,3)}}
  drawFoam(x,y,X,Y)}
function drawFoam(x,y,X,Y){const fm=waterFoam&&waterFoam[y]&&waterFoam[y][x];if(fm){const w=Math.sin(T*2+x*.9+y*.7);
    const sh=((T*1.6+x*3+y*5)|0)&1,al=ctx.globalAlpha;FOAMQ.push(sh,X,Y,al*(.24+.18*w))}}
// foam goes down after all the water, so that the chip is not made to swap pictures at every tile
const FOAMQ=[];
function foamFlush(){if(!FOAMQ.length)return;const al=ctx.globalAlpha;for(let q=0;q<2;q++)for(let i=0;i<FOAMQ.length;i+=4)if(FOAMQ[i]===q){ctx.globalAlpha=FOAMQ[i+3];ctx.drawImage(foamPic(q),FOAMQ[i+1],FOAMQ[i+2],TW,TH,FOAMQ[i+1],FOAMQ[i+2],TW,TH)}ctx.globalAlpha=al;FOAMQ.length=0}

// ---------- the ground, baked: flowers, pebbles, clover, petals, moss and soft tone, plus contact shadows ----------
const FLOWER_COLS=[['#f8f4e8','#f0c040'],['#e85a6a','#ffd0a0'],['#8a9af8','#e8eaff'],['#f0c848','#b07020'],['#f0a0d0','#fff4f8'],['#c890f0','#fff']];
function bakeDetail(g){
  bakeWater(g);
  if(cur.indoor||B.floor==='planks'){bakeIndoor(g);return}
  const bio=B.biome,isP=new Set(pathTiles.map(p=>p[0]+','+p[1])),green=bio==='village'||bio==='blossom';
  // soft tone: big pale and shadowed patches so a field reads as a field
  for(let by=0;by<MH;by+=3)for(let bx=0;bx<MW;bx+=3){const h=hash(bx*5+1,by*9+2);if(h>.35&&h<.7)continue;g.globalAlpha=.06+.04*hash(bx,by);g.fillStyle=h<.35?(bio==='shroom'?'#b080ff':'#fff2b0'):'#001400';g.beginPath();g.ellipse(bx*TW+36+(hash(bx,by*3)-.5)*30,by*TH+27+(hash(bx*3,by)-.5)*20,40+h*30,22+h*16,0,0,6.283);g.fill()}g.globalAlpha=1;
  const peb=(px,py,s)=>{g.fillStyle='rgba(0,0,0,.25)';g.fillRect(px,py+(s?1:2),s?3:4,1);g.fillStyle=s?'#7a7468':'#8a8478';g.fillRect(px,py,s?2:4,s?1:2);g.fillStyle='#bab2a2';g.fillRect(px+(s?0:1),py,s?1:2,1)};
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]!==0||ter[y][x]==='bridge'||itemAt(x,y))continue;const X=x*TW,Y=y*TH,h=hash(x*17+3,y*29+1),h2=hash(x*5+11,y*7+5);
    if(isP.has(x+','+y)){if(h<.28)peb(X+3+((h2*16)|0),Y+3+((h*40)|0)%11,h<.14);if(h2<.12){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(X+((h*9)|0)+4,Y+((h2*90)|0)%14+2,6,1)}continue}
    if(green){
      if(h<.1){const c=FLOWER_COLS[(h2*FLOWER_COLS.length)|0],n=3+((h2*7)|0)%4;for(let i=0;i<n;i++){const fx=X+4+((hash(i*7+x,y*3+i)*16)|0),fy=Y+4+((hash(i*3+y,x*5+i)*10)|0);g.fillStyle='#2e5a22';g.fillRect(fx,fy+1,1,2);g.fillStyle=c[0];g.fillRect(fx-1,fy,3,1);g.fillRect(fx,fy-1,1,3);g.fillStyle=c[1];g.fillRect(fx,fy,1,1)}}
      else if(h<.16){peb(X+4+((h2*14)|0),Y+5+((h2*70)|0)%8);if(h2<.5)peb(X+12+((h2*8)|0),Y+10,1)}
      else if(h<.26){for(let i=0;i<9;i++){const a=hash(i,x*y+i)*6.28,rr=hash(i*5,x+y)*5;g.fillStyle=i%3?'#2c5424':'#3e7a2e';g.fillRect(X+12+Math.round(Math.cos(a)*rr*1.4),Y+9+Math.round(Math.sin(a)*rr),2,1)}}
      if(bio==='blossom'&&h2<.32||bio==='village'&&h2<.06){const n=2+((h*5)|0);for(let i=0;i<n;i++){g.fillStyle=i%2?'#f8cad6':'#e8a4b8';g.fillRect(X+((hash(i*9,x+y*3)*22)|0),Y+((hash(x*3,i*7+y)*16)|0),i%3?1:2,1)}}}
    else if(bio==='shroom'){
      if(h<.08){const n=1+((h2*3)|0);for(let i=0;i<n;i++){const fx=X+5+((hash(i,x*7+y)*14)|0),fy=Y+6+((hash(y,i*5+x)*8)|0),c=hash(i,x+y)<.5?'#7ae0e8':'#c070ff';g.fillStyle='#d8ccb8';g.fillRect(fx,fy,1,2);g.fillStyle=c;g.fillRect(fx-1,fy-1,3,1);g.fillStyle='#fff';g.fillRect(fx,fy-1,1,1)}}
      else if(h<.16){for(let i=0;i<10;i++){g.fillStyle=i%2?'#2e4430':'#3e5a3a';g.fillRect(X+6+((hash(i,x*3)*12)|0),Y+4+((hash(y*3,i)*10)|0),2,1)}}
      else if(h<.2)peb(X+6+((h2*12)|0),Y+8)}
    else{if(h<.1)peb(X+4+((h2*14)|0),Y+5+((h2*70)|0)%9,h<.05);else if(h<.15){g.fillStyle='rgba(0,0,0,.22)';let cx=X+4+((h2*10)|0),cy=Y+4;for(let i=0;i<7;i++){g.fillRect(cx,cy,1,1);cx+=hash(i,x)<.5?1:0;cy+=1}}}}
  for(const b of bldgs){const im=Array.isArray(b.img)?b.img[0]:b.img;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(b.px,b.py-3,Math.min(im.width*.5,b.wt*TW*.62),7,0,0,6.283);g.fill()}
  for(const p of props){if(p.flat)continue;g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(p.x,p.y-1,p.big?16:8,p.big?5:3,0,0,6.283);g.fill()}
  bakeLived(g);bakeAssets(g)}

// ---------- soft light: one pixel per tile, smoothed up to the screen ----------
let darkB=null,darkBX=null;
let darkV=null,darkSig=null,darkAny=false,darkO=-1;
function drawDark(x0,y0,x1,y1,outA){if(!darkC||darkC.width!==MW||darkC.height!==MH){const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};darkC=mkc(MW,MH);darkX=darkC.getContext('2d');darkD=darkX.createImageData(MW,MH);darkV=mkc(MW,MH);darkSig=null}
  const U=4,n=MW*MH;if(!darkB||darkB.width!==MW*U||darkB.height!==MH*U){darkB=document.createElement('canvas');darkB.width=MW*U;darkB.height=MH*U;darkBX=darkB.getContext('2d');darkSig=null}
  // what is dark only changes when somebody moves or the hour does, so the veil is kept until it does
  const d=darkD.data,dk=cur.dark;let same=!!darkSig&&darkSig.length===n;if(!same)darkSig=new Uint8Array(n).fill(0);
  const DA=drawDark.a&&drawDark.a.length===n?drawDark.a:drawDark.a=new Float32Array(n),SN=drawDark.s&&drawDark.s.length===n?drawDark.s:drawDark.s=new Uint8Array(n);
  for(let y=0,k=0;y<MH;y++)for(let x=0;x<MW;x++,k++){SN[k]=seen[y][x]?1:0;DA[k]=!seen[y][x]?1:vis[y][x]?1-(.22+.78*light[y][x])*(dk?.97:1):outA}
  if(C3.active)rmVeil(DA,SN);for(let k=0;k<n;k++){const v=Math.round(Math.max(0,Math.min(1,DA[k]))*254)+(SN[k]?0:1);if(darkSig[k]!==v){darkSig[k]=v;same=false}}
  if(!same){for(let k=0;k<n;k++){const i=k*4;d[i]=6;d[i+1]=4;d[i+2]=14;d[i+3]=darkSig[k]}darkX.putImageData(darkD,0,0);
    darkBX.clearRect(0,0,MW*U,MH*U);darkBX.imageSmoothingEnabled=true;darkBX.filter='blur(2.4px)';darkBX.drawImage(darkC,0,0,MW*U,MH*U);darkBX.filter='none';
    // the deep unknown: a second, softer veil where nothing near has been seen (no hard black squares)
    darkAny=false;const u=(xx,yy)=>!inb(xx,yy)||!SN[yy*MW+xx];
    for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=(y*MW+x)*4;d[i]=0;d[i+1]=0;d[i+2]=4;if(u(x,y)){darkAny=true;d[i+3]=u(x-1,y)&&u(x+1,y)&&u(x,y-1)&&u(x,y+1)?255:150}else d[i+3]=0}
    if(darkAny)darkV.getContext('2d').putImageData(darkD,0,0)}
  const ax=Math.max(0,x0-3),ay=Math.max(0,y0-3),w=Math.min(MW-1,x1+3)-ax+1,h=Math.min(MH-1,y1+3)-ay+1;ctx.imageSmoothingEnabled=true;
  if(C3.active)ctx.globalAlpha=.97;ctx.drawImage(darkB,ax*U+U,ay*U+U,(w-2)*U,(h-2)*U,(ax+1)*TW,(ay+1)*TH-4,(w-2)*TW,(h-2)*TH);ctx.globalAlpha=1;
  if(darkAny)ctx.drawImage(darkV,ax,ay,w,h,ax*TW,ay*TH-4,w*TW,h*TH);
  // and trees at the edge of an open place stand up past it, on whichever side is the far one
  if(C3.active&&(C3.a||!dk)){const E=240,X0=(ax+1)*TW,Y0=(ay+1)*TH-4,W=(w-2)*TW,H=(h-2)*TH,L=ax===0,R=ax+w===MW,U0=ay===0,D=ay+h===MH,out=(im,q,sx,sy,sw,sh,X,Y,W,H)=>{const one=(a,b,c,d,x,y,ww,hh)=>ctx.drawImage(im,a,b,c,d,x,y,ww,hh);
      if(U0)one(sx,sy,sw,q,X,Y-E,W,E);if(D)one(sx,sy+sh-q,sw,q,X,Y+H,W,E);if(L)one(sx,sy,q,sh,X-E,Y,E,H);if(R)one(sx+sw-q,sy,q,sh,X+W,Y,E,H);
      if(U0&&L)one(sx,sy,q,q,X-E,Y-E,E,E);if(U0&&R)one(sx+sw-q,sy,q,q,X+W,Y-E,E,E);if(D&&L)one(sx,sy+sh-q,q,q,X-E,Y+H,E,E);if(D&&R)one(sx+sw-q,sy+sh-q,q,q,X+W,Y+H,E,E)};
    ctx.imageSmoothingEnabled=false;ctx.globalAlpha=.97;out(darkB,1,ax*U+U,ay*U+U,(w-2)*U,(h-2)*U,X0,Y0,W,H);ctx.globalAlpha=1;if(darkAny)out(darkV,1,ax,ay,w,h,ax*TW,ay*TH-4,w*TW,h*TH);ctx.imageSmoothingEnabled=true}
  // the topmost walls stand up past the edge of the map: the veil goes on up behind them
  if(C3.active&&dk&&!C3.a&&y0<3){ctx.drawImage(darkB,0,0,MW*U,3,0,-96,MW*TW,104);if(darkAny)ctx.drawImage(darkV,0,0,MW,1,0,-96,MW*TW,96)}ctx.imageSmoothingEnabled=false}

// ---------- little lives: butterflies by day, fireflies by night, birds overhead, dust under feet ----------
const BFLY=[0,1].map(f=>mk(5,3,({P})=>{const c='#fff';if(f){P(0,0,c);P(1,1,c);P(3,1,c);P(4,0,c)}else{P(1,0,c);P(3,0,c);P(1,1,c);P(3,1,c)}P(2,1,'#2a1a10');P(2,2,'#2a1a10')},false));
const BFLY_COLS=['#f8e070','#f8f4e8','#f0a0d0','#8ac8f8','#f09040'];
const BIRD=[0,1,2].map(f=>mk(7,3,({P})=>{const c='#2a2420';P(3,1,c);if(f===0){P(0,0,c);P(1,0,c);P(2,1,c);P(4,1,c);P(5,0,c);P(6,0,c)}else if(f===1){P(1,1,c);P(2,1,c);P(4,1,c);P(5,1,c)}else{P(1,2,c);P(2,1,c);P(4,1,c);P(5,2,c)}},false));
const tintSpr=(()=>{const cache=new WeakMap();return(img,col)=>{const k=col;let m=cache.get(img);if(!m){m=new Map();cache.set(img,m)}if(!m.has(k)){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(img,0,0);m.set(k,c)}return m.get(k)}})();
function lifeUpdate(dt){if(!map||!cur)return;livedUpdate(dt);if(typeof mlUpdate==='function')mlUpdate(dt);assetsUpdate(dt);
  // footsteps: a hop is drawn from how far each body still has to travel; here we only kick up dust
  if(state==='play')for(const e of [...party,...mons,...npcs]){if(e._ox!=null&&(e._ox!==e.x||e._oy!==e.y)){const dd=Math.abs(e._ox-e.x)+Math.abs(e._oy-e.y);if(dd<=2&&!e.fly&&!e.obj&&!(e.def&&e.def.puzzle)){const X=TX(e._ox),Y=FY(e._oy);if(!cur.indoor&&!(map[e._oy]&&map[e._oy][e._ox]===3)){const c=cur.dark?'#8a7a6a':B.biome==='shroom'?'#6a5a7a':'#c8b890';for(let i=0;i<3;i++)parts.push({x:X+(fr()-.5)*8,y:Y-1,vx:(fr()-.5)*14-(e.x-e._ox)*10,vy:-6-fr()*8,g:22,t:0,life:.32+fr()*.2,c,s:1})}}}e._ox=e.x;e._oy=e.y}
  if(!pressT||pressT.length!==MH||pressT[0].length!==MW)pressT=grid(-9);
  if(state==='play')for(const e of [...party,...mons,...npcs]){if(e._qx!==e.x||e._qy!==e.y){if(e._qx!=null&&!e.fly&&!e.obj&&!(e.def&&e.def.puzzle)&&!e.down&&Math.abs(e._qx-e.x)+Math.abs(e._qy-e.y)<=2)qualStep(e);e._qx=e.x;e._qy=e.y}}
  const outdoor=!cur.indoor&&!cur.dark,a0=ambient(),vw=cw/SC,vh=ch/SC,lx=camX-vw/2,ly=camY-vh/2;
  const wantB=outdoor&&a0>.8&&(B.biome==='village'||B.biome==='blossom')?7:0,wantF=(outdoor&&a0<.62&&cur.bio!=='snow')||cur.id==='capwood'?16:0;
  let nb=0,nf=0;for(const l of life){if(l.k==='bf')nb++;else if(l.k==='ff')nf++}
  const spot=()=>{for(let t=0;t<8;t++){const x=lx+fr()*vw,y=ly+fr()*vh,tx=Math.floor(x/TW),ty=Math.floor(y/TH);if(inb(tx,ty)&&!map[ty][tx]&&seen[ty][tx])return[x,y]}return null};
  if(nb<wantB&&fr()<dt*2){const s=spot();if(s)life.push({k:'bf',x:s[0],y:s[1],z:8+fr()*8,tx:s[0],ty:s[1],t:0,life:25+fr()*20,ph:fr()*6,c:BFLY_COLS[(fr()*BFLY_COLS.length)|0]})}
  if(nf<wantF&&fr()<dt*4){const s=spot();if(s)life.push({k:'ff',x:s[0],y:s[1],z:4+fr()*14,vx:(fr()-.5)*6,vy:(fr()-.5)*4,t:0,life:10+fr()*10,ph:fr()*6,c:cur.id==='capwood'?(fr()<.5?'#9af0ff':'#d0a0ff'):'#d8ff80'})}
  if(!cur.indoor&&fr()<dt*.7){for(let t=0;t<6;t++){const x=lx+fr()*vw,y=ly+fr()*vh,tx=Math.floor(x/TW),ty=Math.floor(y/TH);if(inb(tx,ty)&&map[ty][tx]===3&&waterD&&waterD[ty][tx]>=2&&seen[ty][tx]){life.push({k:'ring',x:Math.round(x),y:Math.round(y),t:0,life:1.8});break}}}
  birdT-=dt;if(birdT<=0){birdT=18+fr()*25;if(outdoor&&a0>.7&&!combat){const dir=fr()<.5?1:-1,y0=ly+vh*(.15+fr()*.6),n=3+((fr()*3)|0);for(let i=0;i<n;i++)life.push({k:'bird',x:dir>0?lx-30-i*14:lx+vw+30+i*14,y:y0+(i%2?7:0)+i*3,z:70+fr()*8,vx:dir*(46+fr()*6),t:0,life:30,ph:fr()*6})}}
  for(let i=life.length-1;i>=0;i--){const l=life[i];l.t+=dt;
    if(l.k==='bf'){if(Math.hypot(l.tx-l.x,l.ty-l.y)<3||fr()<dt*.3){l.tx=l.x+(fr()-.5)*90;l.ty=l.y+(fr()-.5)*60}const a=Math.atan2(l.ty-l.y,l.tx-l.x);l.x+=Math.cos(a)*14*dt+Math.sin(T*3+l.ph)*8*dt;l.y+=Math.sin(a)*10*dt;l.z=10+Math.sin(T*2.3+l.ph)*5;
      for(const h of party)if(Math.hypot(wx(h)-l.x,wy(h)-l.y)<20){l.tx=l.x+(l.x-wx(h))*3;l.ty=l.y+(l.y-wy(h))*3;l.z+=dt*30}}
    else if(l.k==='ff'){l.vx+=(fr()-.5)*dt*20;l.vy+=(fr()-.5)*dt*14;l.vx*=1-dt;l.vy*=1-dt;l.x+=l.vx*dt;l.y+=l.vy*dt}
    else if(l.k==='bird')l.x+=l.vx*dt;
    else if(l.k==='bit'){l.x+=l.vx*dt;l.z+=l.vz*dt;l.vz-=110*dt;if(l.z<0)l.t=l.life}
    const far=l.x<lx-200||l.x>lx+vw+200||l.y<ly-200||l.y>ly+vh+200;if(l.t>l.life||far)life.splice(i,1)}}
// small proofs that things are here: tall grass pressed down and springing back, bits of it kicked up, footprints on dirt and snow, rings on water
let pressT=null;
function qualStep(e){const ox=e._qx,oy=e._qy,t=ter[e.y]&&ter[e.y][e.x];if(!vis[e.y]||!vis[e.y][e.x])return;let np=0;for(const l of life)if(l.k==='pr'||l.k==='bit')np++;if(np>140)return;
  if(t==='grass'){pressT[e.y][e.x]=T;const c=B.biome==='shroom'?['#6a5a9a','#4a3a6a']:['#5e9a3e','#3a6a2a'];for(let i=0;i<4;i++)life.push({k:'bit',x:TX(e.x)+(fr()-.5)*14,y:FY(e.y)-1,z:3+fr()*4,vx:(fr()-.5)*34,vz:22+fr()*26,t:0,life:1.2,c:c[i%2]})}
  if(inb(ox,oy)&&!map[oy][ox]&&!cur.indoor){const sf=surfAt(ox,oy);if(sf==='dirt'||sf==='snow'){const dx=e.x-ox,dy=e.y-oy,px=TX(ox),py=FY(oy)-3,c=sf==='snow'?'rgba(110,130,160,.5)':'rgba(40,24,12,.28)';
    life.push({k:'pr',x:px+(dy?-2:0),y:py+(dx?-1:0),t:0,life:16,c},{k:'pr',x:px+(dy?2:0)+dx*3,y:py+(dx?1:0)+dy*3,t:0,life:16,c})}}}
function grassPress(x,y){if(entAt(x,y))return 1;return pressT&&pressT[y]?Math.max(0,1-(T-pressT[y][x])/1.1):0}
function drawLifeShadows(){for(const l of life)if(l.k==='pr'){ctx.globalAlpha=Math.min(1,(l.life-l.t)/4);ctx.fillStyle=l.c;ctx.fillRect(Math.round(l.x),Math.round(l.y),2,1);ctx.globalAlpha=1}
  else if(l.k==='ring'){const p=l.t/l.life,r=2+p*9;ctx.globalAlpha=(1-p)*.5;ctx.strokeStyle='#cfeaff';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(l.x+.5,l.y+.5,r,r*.45,0,0,6.283);ctx.stroke();if(p<.5){ctx.beginPath();ctx.ellipse(l.x+.5,l.y+.5,r*.5,r*.22,0,0,6.283);ctx.stroke()}ctx.globalAlpha=1}
  else if(l.k==='bird'){ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(Math.round(l.x)-2,Math.round(l.y),5,1)}else if(l.k==='bf'){ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(Math.round(l.x)-1,Math.round(l.y),3,1)}}
function drawLife(){for(const l of life){const fade=Math.min(1,l.t,(l.life-l.t));if(fade<=0)continue;ctx.globalAlpha=fade;trnAt(l.x,l.y,()=>{
    if(l.k==='bf'){const f=Math.sin(T*16+l.ph)>0?1:0;blit(tintSpr(BFLY[f],l.c),l.x,l.y-l.z)}
    else if(l.k==='bit'){ctx.fillStyle=l.c;ctx.fillRect(Math.round(l.x),Math.round(l.y-l.z),1,1)}
    else if(l.k==='bird'){const f=Math.floor(T*8+l.ph)%4,im=BIRD[f===3?1:f];ctx.save();ctx.translate(Math.round(l.x),Math.round(l.y-l.z));if(l.vx<0)ctx.scale(-1,1);ctx.drawImage(im,-4,-2);ctx.restore()}})}ctx.globalAlpha=1}
const GLOWS={};function glowOf(rgb){if(!GLOWS[rgb]){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d'),gr=g.createRadialGradient(24,24,0,24,24,24);for(let i=0;i<=16;i++){const q=i/16,f=(.55*Math.exp(-q*q*10)+.45*Math.exp(-q*q*3.4))*Math.pow(1-q*q,1.5)*.82;gr.addColorStop(q,'rgba('+rgb+','+f.toFixed(3)+')')}g.fillStyle=gr;g.fillRect(0,0,48,48);GLOWS[rgb]=c}return GLOWS[rgb]}
function drawFireflies(){for(const l of life){if(l.k!=='ff')continue;const b=Math.max(0,Math.sin(T*1.6+l.ph)),a=Math.min(1,l.t,(l.life-l.t))*b*b;if(a<.03)continue;trnAt(l.x,l.y,()=>{ctx.globalAlpha=a*.7;const im=glowOf(l.c==='#d8ff80'?'200,255,120':l.c==='#9af0ff'?'140,230,255':'200,150,255');ctx.drawImage(im,l.x-12,l.y-l.z-12,24,24);ctx.globalAlpha=a;ctx.fillStyle=l.c;ctx.fillRect(Math.round(l.x),Math.round(l.y-l.z),1,1)})}ctx.globalAlpha=1}
// the Stilled: dust that hangs in the air around them and never falls
function drawStillMotes(n,cx,top){const h=n.ph||0;for(let i=0;i<5;i++){const a=h+i*1.26+T*.05,rr=7+((i*5)%4),x=cx+Math.cos(a)*rr,y=top+8+i*3+Math.sin(a*2)*2;ctx.fillStyle=i%2?'rgba(210,210,220,.55)':'rgba(160,165,180,.5)';ctx.fillRect(Math.round(x),Math.round(y),1,1)}}

// ---------- quest marks over heads ----------
const MARK={ex:mk(3,9,({R})=>{R(0,0,3,6,'#fff');R(0,7,3,2,'#fff')}),q:mk(5,9,({R,P})=>{R(0,1,1,2,'#fff');R(1,0,3,1,'#fff');R(4,1,1,3,'#fff');R(3,4,1,1,'#fff');R(2,5,1,2,'#fff');R(2,8,1,1,'#fff')}),dots:mk(9,6,({R,P})=>{R(1,0,7,5,'#f4ead8');R(0,1,9,3,'#f4ead8');P(2,5,'#f4ead8');P(2,2,'#5a4632');P(4,2,'#5a4632');P(6,2,'#5a4632')})};
function npcMark(n){const id=n.id,m=Q('main');if(n.def.puzzle)return null;
  const turn={dunnet:Q('mill')===1,pebble:Q('goat')===1,tin:Q('tin')===1,rosecap:Q('rot')===1,nettle:m===3};
  if(turn[id])return['q','#ffd23a',1];const wm=wkMark(id)||rwMark(id)||tbMark(id)||swMark(id)||sfMark(id)||ckMark(id)||ahMark(id);if(wm)return wm;
  const main={nettle:m===1,ashlow:m===4,grub:m===7||m===11};if(main[id])return['ex','#ffd23a',1];
  const side={dunnet:!flags.met_dunnet&&Q('mill')<1,pebble:Q('goat')<0,tin:Q('tin')<0,rosecap:Q('rot')<0,grell:!flags.joined_grell,moss:!flags.joined_moss};
  if(side[id])return['ex','#f0e6c8',0];return null}
function drawMarks(){if(state!=='play')return;const L=leader();
  for(const n of npcs){if(n.gone||!inb(n.x,n.y)||(cur.dark&&!vis[n.y][n.x]))continue;const img=npcImg(n),cx=Math.round(n.rx*TW+12),top=Math.round(n.ry*TH+TH-2-img.height);
    const mk0=npcMark(n),near=L&&!combat&&!dlg&&manh(L.x,L.y,n.x,n.y)===1;if(!mk0&&!near)continue;trnAt(cx,n.ry*TH+TH-2,()=>{
    if(mk0){const b=Math.round(Math.sin(T*3.2+n.ph)*1.6),im=MARK[mk0[0]],y=top-5+b;if(mk0[2]){ctx.globalAlpha=.35+.25*Math.sin(T*4);const s=sil(im,mk0[1]);for(const[ox,oy]of[[1,0],[-1,0],[0,1],[0,-1]])blit(s,cx+ox,y+oy);ctx.globalAlpha=1}blit(sil(im,'#1a1008'),cx+1,y+1);blit(tintSpr(im,mk0[1]),cx,y)}
    else if(near)blit(MARK.dots,cx,top-3+Math.round(Math.sin(T*4)*1))})}}

// ---------- the way forward: where the main quest wants you, routed across maps ----------
function buildGraph(){mapGraph={};for(const id in MAPS){const d=MAPS[id];if(!d.rows)continue;const e=[],seenTo=new Set();
  d.rows.forEach((row,y)=>{for(let x=0;x<row.length;x++){const g=d.legend&&d.legend[row[x]];if(g&&g.exit&&!seenTo.has(g.exit.to)){seenTo.add(g.exit.to);e.push({to:g.exit.to,x,y})}}});
  for(const b of d.bld||[])if(b.door&&b.door.to&&!seenTo.has(b.door.to)){seenTo.add(b.door.to);e.push({to:b.door.to,x:b.x,y:b.y+1})}mapGraph[id]=e}}
function mainGoal(){const tg=tutGoal();if(tg)return tg;if(tutOn())return null;const m=Q('main');if(m<0||!QUESTS.main.st[m])return null;{const r=rwGoal();if(r)return r}
  switch(m){case 0:return{map:'town',label:'Tumbledown'};case 1:{const w=wkGoal();if(w)return w}case 3:return{map:'hall',npc:'nettle',label:'Nell'};
    case 2:{const c=[];if(!flags.pip_done)c.push({map:'tobinshop',npc:'pipunder',label:'Tobin'});if(!flags.stew_done)c.push(swGoal());if(Q('mill')<2)c.push(mwGoal());return c.find(g=>g.map===cur.id)||c[0]||null}
    case 4:return ahGoal();case 5:return sgGoal();case 6:return{map:'grove',hole:'dial',label:'Sunken Dial'};
    case 7:if(flags.hm===1)return{map:'hall',npc:'nettle',label:'The King\'s Hall'};case 11:return{map:'town',npc:'grub',label:'King Grubnose'};case 8:return flags.snag_down||flags.keep_seen?{map:'keep',label:'Mudgrin\'s Keep'}:{map:'toll',label:'The Toll Road'};case 9:case 10:return{map:'keep',mon:'baron',label:'Verek'};
    case 12:return{map:'town',x:22,y:15,label:isNight()?'The plaza':'The plaza, after dark'}}return null}
function goalPoint(){if(!cur||cur.hole||String(cur.id).includes('#'))return null;const g=mainGoal();if(!g)return null;
  if(g.map===cur.id){if(g.npc){const n=npcs.find(q=>q.id===g.npc&&!q.gone);return n?{x:n.rx,y:n.ry,label:g.label,npc:1}:null}
    if(g.mon){const mo=mons.find(q=>q.k===g.mon&&!q.dead);return mo?{x:mo.rx,y:mo.ry,label:g.label}:null}
    if(g.hole){const it=items.find(i=>i.k==='hole'&&i.to===g.hole);return it?{x:it.x,y:it.y,label:g.label}:null}
    if(g.x!=null)return{x:g.x,y:g.y,label:g.label};return null}
  if(!mapGraph)buildGraph();const prev={[cur.id]:null},q=[cur.id];while(q.length){const a=q.shift();if(a===g.map)break;for(const e of mapGraph[a]||[])if(!(e.to in prev)&&MAPS[e.to]){prev[e.to]=a;q.push(e.to)}}
  if(!(g.map in prev))return null;let hop=g.map;while(prev[hop]!==cur.id&&prev[hop]!=null)hop=prev[hop];
  const ex=exits.find(e=>e.to===hop);if(ex)return{x:ex.x,y:ex.y,label:g.label,via:MAPS[hop].name};const b=bldgs.find(b=>b.door&&b.door.to===hop);if(b)return{x:b.x,y:b.y+1,label:g.label,via:MAPS[hop].name};return null}
let goalNow=null,goalT=0;
function drawGoal(){if(state!=='play'||modal||dlg||combat||cutscene==='pump'||cutscene==='serve'||SWS.chain){return}goalT-=1/60;if(goalT<=0){goalT=.25;goalNow=goalPoint()}const g=goalNow;if(!g)return;
  const ab=$('abil'),abw=ab&&ab.offsetWidth&&pfRect('abil').left>innerWidth/2?ab.offsetWidth+30:60,hx=P.rx*TW+12,hy=P.ry*TH+2,gx0=g.x*TW+12,gy0=g.y*TH+(g.npc?-22:2),gl=Math.hypot(gx0-hx,gy0-hy),far=gl>Math.max(320,cw/SC*.55),fk=far?130/gl:1,wxp=hx+(gx0-hx)*fk,wyp=hy+(gy0-hy)*fk,[sx,sy]=w2s(wxp,wyp,g.npc?30:8),m=70*dpr,mr=abw*dpr,pe=$('pad'),top=(Math.max(pfRect('party').bottom,pfRect('res').bottom)+22)*dpr,bot=Math.min(pe&&pe.offsetHeight?(pe.offsetHeight+40)*dpr:m,ch*.34),pr=pe&&pe.offsetHeight?pfRect('pad'):null,inside=!far&&sx>m&&sx<cw-mr&&sy>top&&sy<ch-bot;
  const pulse=.75+.25*Math.sin(T*4),sz=Math.max(7,SC*3.2);ctx.save();
  if(inside){if(g.npc){ctx.restore();return}const y=sy-sz*2-Math.abs(Math.sin(T*3))*sz;ctx.translate(sx,y);ctx.fillStyle='rgba(0,0,0,.6)';tri(0,2,sz*1.15);ctx.fillStyle='rgba(255,210,58,'+pulse+')';tri(0,0,sz);ctx.restore();return}
  const cx=cw/2,cy=ch/2,dx=sx-cx,dy=sy-cy,k=Math.min((dx>0?cw/2-mr:cw/2-m)/Math.abs(dx||1e-6),(dy>0?ch/2-bot:ch/2-m)/Math.abs(dy||1e-6),far?99:1),py=clamp(cy+dy*k,Math.min(top,ch/2),ch-bot),px0=cx+dx*k,px=pr&&py>(pr.top-20)*dpr&&px0>(pr.left-20)*dpr&&px0<(pr.right+20)*dpr?(pr.left>innerWidth*.5?pr.left-20:pr.right+20)*dpr:px0,ang=Math.atan2(dy,dx);
  ctx.translate(px,py);ctx.save();ctx.rotate(ang-Math.PI/2);ctx.translate(0,Math.sin(T*5)*3*dpr);ctx.fillStyle='rgba(0,0,0,.6)';tri(0,2*dpr,sz*1.25);ctx.fillStyle='rgba(255,210,58,'+pulse+')';tri(0,0,sz*1.05);ctx.restore();
  const label=g.via&&g.via.toLowerCase()!==g.label.toLowerCase()?g.label+' · via '+g.via:g.label;ctx.font='bold '+Math.round(11*dpr)+'px ui-monospace,Menlo,Consolas,monospace';ctx.textAlign='center';const tw=ctx.measureText(label).width,lx=clamp(-Math.cos(ang)*sz*3.2,-px+tw/2+8*dpr,cw-px-tw/2-(cw<620*dpr?56:8)*dpr),ly=-Math.sin(ang)*sz*3.2+4*dpr;
  ctx.lineWidth=3*dpr;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(label,lx,ly);ctx.fillStyle='#ffe28a';ctx.fillText(label,lx,ly);ctx.restore()}
function tri(x,y,s){ctx.beginPath();ctx.moveTo(x,y+s);ctx.lineTo(x-s*.9,y-s*.4);ctx.lineTo(x+s*.9,y-s*.4);ctx.closePath();ctx.fill()}

// ---------- click-to-walk preview: the dotted route to the hovered tile ----------
function drawHoverPath(){if(state!=='play'||combat||targeting||dlg||modal||!hover||travel){hoverPath=null;return}const[hx,hy]=hover;const L=leader();if(!L||!inb(hx,hy)||!seen[hy][hx]||solid(hx,hy)){hoverPath=null;return}
  const key=hx+','+hy+','+L.x+','+L.y;if(key!==hoverKey){hoverKey=key;hoverPath=null;if(manh(hx,hy,L.x,L.y)>1&&manh(hx,hy,L.x,L.y)<60){const d=bfs(hx,hy,true);if(d[L.y][L.x]<500){const p=[];let x=L.x,y=L.y;for(let i=0;i<80&&(x!==hx||y!==hy);i++){let best=null,bv=d[y][x];for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(inb(nx,ny)&&d[ny][nx]<bv){bv=d[ny][nx];best=[nx,ny]}}if(!best)break;x=best[0];y=best[1];p.push(best)}hoverPath=p}}}
  if(!hoverPath)return;ctx.fillStyle='rgba(255,236,170,.55)';hoverPath.forEach(([x,y],i)=>{if(i===hoverPath.length-1)return;const s=(Math.floor(T*6)-i)%4===0?3:2;ctx.fillRect(TX(x)-s/2,TY(y)+1-s/2,s,s)})}

// ---------- Tock, the little pocket-watch spirit: a face that blinks, and a proper portrait ----------
const TOCK2=[0,1].map(f=>mk(9,10,({R,P,C})=>{R(3,0,3,1,'#e8c860');P(4,1,'#c8a040');C(4,6,3,'#6a98c8');C(4,6,2,'#eaf8ff');P(4,3,'#5a7aa8');P(4,4,'#5a7aa8');if(f){P(3,6,'#8aa8c8');P(5,6,'#8aa8c8')}else{P(3,6,'#22304a');P(5,6,'#22304a')}P(4,8,'#e89aa8')}));
const TOCKP=mk(22,24,({R,P,C})=>{R(9,0,4,2,'#f0d070');R(10,2,2,2,'#b88a30');P(9,0,'#fff4c0');C(11,14,8,'#3e6aa0');C(11,14,7,'#9ccaf0');C(11,14,6,'#eef8ff');
  for(const[x,y]of[[11,8],[11,20],[5,14],[17,14]])P(x,y,'#6a8ab8');for(const[x,y]of[[8,9],[14,9],[6,11],[16,11],[6,17],[16,17],[8,19],[14,19]])P(x,y,'#c0d8f0');
  R(11,10,1,3,'#4a6a98');R(8,13,2,3,'#22304a');R(13,13,2,3,'#22304a');P(8,13,'#fff');P(13,13,'#fff');P(7,17,'#f4b0c0');P(16,17,'#f4b0c0');P(9,17,'#22304a');R(10,18,3,1,'#22304a');P(13,17,'#22304a')});

// ---------- toasts: quest news slides in under the tracker instead of shouting across the screen ----------
function toast(k,t,cls,life){const box=$('toasts');if(!box)return;const d=document.createElement('div');d.className='toast'+(cls?' '+cls:'');d.style.setProperty('--life',(life||3.6)+'s');d.innerHTML='<span class="k">'+esc(k)+'</span>'+esc(t);box.appendChild(d);while(box.children.length>3)box.removeChild(box.firstChild);setTimeout(()=>d.remove(),((life||3.6)+.6)*1000)}

// ---------- the sun: every standing thing throws a long shadow that turns with the hour ----------
// a shadow is the sprite's silhouette sheared onto the ground: height becomes a lean of sx and a length of sy
function sunNow(){if(!cur||cur.indoor||cur.dark)return null;const m=Math.floor(minuteOf()%1440/6)*6,f=(m-360)/840;
  if(f<0||f>1)return{sx:.35,sy:.22,a:.12,k:-1};const c=Math.cos(Math.PI*f),edge=Math.min(1,Math.min(f,1-f)*7);
  return{sx:-c*1.25,sy:.2+.22*Math.abs(c),a:.4*(.35+.65*edge),k:m}}
let shC=null,shX=null;
function drawSunShadows(x0,y0,x1,y1){const sun=sunNow();if(!sun)return;const SB=sunBake(sun);
  const fw=C3.active&&C3.a?C3.lw:cw,fh=C3.active&&C3.a?C3.lh:ch,sw=Math.max(1,fw>>1),sh=Math.max(1,fh>>1);if(!GX.on)if(!shC||shC.width!==sw||shC.height!==sh){shC=document.createElement('canvas');shC.width=sw;shC.height=sh;shX=shC.getContext('2d')}
  const back=GX.on&&GX.cur,g=GX.on?ctx:shX;if(back){ctx.save();gxTo('S',sw,sh,true)}else{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,sw,sh)}g.setTransform(SC/2,0,0,SC/2,offX/2,offY/2);g.imageSmoothingEnabled=false;
  const cast=(img,cx,by,k,fl)=>{if(!img)return;const s=sil(img,'#000');g.save();g.translate(Math.round(cx),Math.round(by));g.transform(1,0,-sun.sx*(k||1),-sun.sy*(k||1),0,0);if(fl)g.scale(-1,1);g.drawImage(s,-Math.round(img.width/2),-img.height);g.restore()};
  const iv=(tx,ty,m=6)=>tx>=x0-m&&tx<=x1+m&&ty>=y0-2&&ty<=y1+m;
  g.imageSmoothingEnabled=true;{const q=SB.q,wx=Math.max(0,-offX/SC|0),wy=Math.max(0,-offY/SC|0),ww=Math.min(MW*TW-wx,fw/SC+2|0),wh=Math.min(MH*TH-wy,fh/SC+2|0);if(ww>0&&wh>0)g.drawImage(SB.c,wx*q,wy*q,ww*q,wh*q,wx,wy,ww,wh)}g.imageSmoothingEnabled=false;
  if(typeof mlShadow==='function')mlShadow(g,sun);
  const ent=(e,img)=>cast(img,(e.rx+e.lx)*TW+12,(e.ry+e.ly)*TH+TH-2,1,flipOf(e));
  for(const n of npcs)if(!n.gone&&iv(n.x,n.y))ent(n,npcImg(n));
  for(const m of mons)if(vis[m.y][m.x]&&!m.fly)ent(m,monImg(m));
  if(state!=='title')for(const h of party)if(!h.down)ent(h,heroImg(h));
  if(back){ctx.restore();gxTo(back.k,back.w,back.h,false)}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=sun.a;ctx.imageSmoothingEnabled=true;ctx.drawImage(back?GX.L.S:shC,0,0,fw,fh);ctx.restore()}

// ---------- tilt-shift: the top and bottom of the view go soft, like a model village under a lens ----------
let tsB=null,tsD=null,tiltOn=true;try{tiltOn=localStorage.getItem('cott_tilt')!=='0'}catch(e){}
function tiltShift(){if(!tiltOn)return;const w=cw,h=ch,bw=Math.max(1,w>>2),bh=Math.max(1,h>>2),dw=Math.max(1,w>>3),dh=Math.max(1,h>>3);let tsB_;
  if(GX.on){ctx.save();ctx.imageSmoothingEnabled=true;const M=GX.L.M;gxTo('tb',bw,bh,true);ctx.drawImage(M,0,0,bw,bh);gxTo('td',dw,dh,true);ctx.drawImage(GX.L.tb,0,0,dw,dh);if(btHere()){const ew=Math.max(1,w>>4),eh=Math.max(1,h>>4);gxTo('te',ew,eh,true);ctx.drawImage(GX.L.td,0,0,ew,eh);gxTo('td',dw,dh,false);ctx.globalAlpha=.75;ctx.drawImage(GX.L.te,0,0,dw,dh);ctx.globalAlpha=1}gxTo('tb',bw,bh,false);ctx.drawImage(GX.L.td,0,0,bw,bh);gxTo('M',cw,ch,false);ctx.restore();ctx.imageSmoothingEnabled=true}
  else if(!tsB||tsB.width!==bw||tsB.height!==bh){tsB=document.createElement('canvas');tsB.width=bw;tsB.height=bh;tsD=document.createElement('canvas');tsD.width=Math.max(1,w>>3);tsD.height=Math.max(1,h>>3)}
  const ft=state!=='title'&&leader()?clamp(w2s(leader().rx*TW+12,leader().ry*TH+TH/2)[1]/h,.25,.85):.47,bt=btHere(),far_=bt&&BGAT[cur.id],t1=bt?far_?.26:.36:cur&&cur.sharpTop?.08:clamp(ft-.2,.08,.6),b0=bt?.74:clamp(ft+.17,.42,.92);
  if(!GX.on){const b=tsB.getContext('2d'),d=tsD.getContext('2d');b.imageSmoothingEnabled=d.imageSmoothingEnabled=ctx.imageSmoothingEnabled=true;
    // only the two bands that will be softened are read back: the top 30% and the bottom 36%
    b.drawImage(cv,0,0,w,h*t1,0,0,bw,bh*t1);b.drawImage(cv,0,h*b0,w,h*(1-b0),0,bh*b0,bw,bh*(1-b0));d.drawImage(tsB,0,0,tsD.width,tsD.height);b.drawImage(tsD,0,0,bw,bh)}
  tsB_=GX.on?GX.L.tb:tsB;
  // laid back in strips whose opacity falls toward the sharp middle
  const N=8;for(let i=0;i<N;i++){const k=(1-i/N)*(far_?.42:1),a0=t1*i/N,a1=t1*(i+1)/N;ctx.globalAlpha=Math.min(1,k*1.1);ctx.drawImage(tsB_,0,bh*a0,bw,bh*(a1-a0),0,h*a0,w,h*(a1-a0)+1)}
  for(let i=0;i<N;i++){const k=(i+1)/N,a0=b0+(1-b0)*i/N,a1=b0+(1-b0)*(i+1)/N;ctx.globalAlpha=Math.min(1,k*1.1);ctx.drawImage(tsB_,0,bh*a0,bw,bh*(a1-a0),0,h*a0,w,h*(a1-a0)+1)}
  ctx.globalAlpha=1;ctx.imageSmoothingEnabled=false;
  // a breath of distance haze at the far (top) edge, outdoors by day
  if(state==='title'||(!cur.indoor&&!cur.dark)){const am=ambient();if(am>.6){const hz=ctx.createLinearGradient(0,0,0,h*.4);hz.addColorStop(0,'rgba(220,230,255,'+(.1*(am-.6)/.4).toFixed(3)+')');hz.addColorStop(1,'rgba(220,230,255,0)');ctx.fillStyle=hz;ctx.fillRect(0,0,w,h*.4)}}}
function toggleTilt(){tiltOn=!tiltOn;try{localStorage.setItem('cott_tilt',tiltOn?'1':'0')}catch(e){}}
