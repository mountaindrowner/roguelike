// ================= lived in: weathered buildings and trees, yards worn by feet, clutter, smoke, hens and moths =================
// Everything here is made once per image or per place and cached; nothing is redrawn per frame but the living bits.

// ---------- little things people leave lying about ----------
const LVS={
  barrel:mk(9,11,({R,P})=>{R(1,0,7,11,K.w2);R(0,2,9,7,K.w2);R(1,0,7,1,K.w3);R(2,1,5,1,K.w1);R(0,3,9,1,K.s1);R(0,8,9,1,K.s1);R(1,4,1,4,K.w3);R(7,4,1,4,K.w1);R(4,2,1,8,K.w1)}),
  keg:mk(11,7,({R,P})=>{R(0,1,11,5,K.w2);R(1,0,9,7,K.w2);R(2,0,1,7,K.s1);R(8,0,1,7,K.s1);R(1,1,9,1,K.w3);R(0,5,11,1,K.w1);P(5,3,K.w0)}),
  wood:mk(16,9,({R,P})=>{const log=(x,y)=>{R(x,y+1,4,2,K.w1);R(x+1,y,2,4,K.w1);P(x+1,y+1,K.w4);P(x+2,y+1,K.w3);P(x+1,y+2,K.w3);P(x+2,y+2,K.w2)};R(0,8,16,1,K.w0);for(const x of[0,4,8,12])log(x,5);for(const x of[2,6,10])log(x,2);log(6,0)}),
  bucket:mk(6,6,({R,P})=>{R(0,1,6,5,K.w2);R(1,0,4,1,K.w3);R(1,1,4,1,'#3a6a8e');P(2,1,'#8ac8f8');R(0,3,6,1,K.s1);R(1,5,4,1,K.w1);P(0,1,K.w3)}),
  sacks:mk(12,9,({R,P})=>{R(0,3,6,6,K.b0);R(1,2,4,1,K.b0);R(2,0,2,2,K.b0);P(2,1,K.w1);P(3,1,K.w1);R(0,7,6,2,'#9a8e74');P(1,4,K.b1);
    R(5,4,7,5,'#c8bc9c');R(6,3,5,1,'#c8bc9c');R(7,1,2,2,'#c8bc9c');P(7,2,K.w1);R(5,7,7,2,'#a89c80');P(9,5,'#8a7e64');P(10,6,'#8a7e64')}),
  broom:mk(5,15,({R,P,L})=>{L(4,0,2,9,K.w3);L(3,0,1,9,K.w1);R(0,9,4,6,K.t1);R(1,9,2,1,K.w1);P(0,14,K.t0);P(2,13,K.t0);P(1,11,K.t2);P(3,12,K.t2)}),
  fork:mk(6,16,({R,P,L})=>{L(5,15,2,3,K.w3);L(4,15,1,3,K.w1);R(0,2,4,1,K.s2);P(0,0,K.s2);P(0,1,K.s2);P(2,0,K.s2);P(2,1,K.s2);P(4,0,K.s3);P(4,1,K.s2)}),
  basket:mk(9,6,({R,P})=>{R(0,2,9,4,K.t1);R(0,2,9,1,K.t2);for(let x=1;x<9;x+=2)R(x,3,1,3,K.t0);R(1,0,3,2,K.r2);R(4,0,3,2,K.r1);P(1,0,K.r3);P(4,0,K.r3);R(6,1,2,1,K.g2)}),
  crate:mk(10,9,({R,P,L})=>{R(0,0,10,9,K.w2);R(0,0,10,1,K.w3);R(0,8,10,1,K.w1);R(0,0,1,9,K.w1);R(9,0,1,9,K.w1);L(1,1,8,7,K.w1);R(2,3,6,1,'#c8302a')}),
  stump:mk(9,6,({R,P})=>{R(0,2,9,4,K.w1);R(1,1,7,2,K.w3);R(2,1,5,1,K.w4);P(4,2,K.w2);P(3,1,K.w2);R(0,5,2,1,K.w0);R(7,5,2,1,K.w0);P(1,3,K.g1);P(1,4,K.g0)}),
  block:mk(10,9,({R,P,L})=>{R(1,4,8,5,K.w1);R(1,3,8,2,K.w3);R(2,3,6,1,K.w4);P(4,4,K.w2);R(5,0,1,4,K.w2);R(3,0,3,2,K.s2);P(3,0,K.s3);R(0,8,2,1,K.w0)}),
  log:mk(16,6,({R,P})=>{R(0,1,14,5,K.w1);R(0,1,14,1,K.w2);R(13,0,3,6,K.w3);R(14,1,1,4,K.w4);P(14,2,K.w2);R(2,4,3,1,K.g1);R(6,1,2,1,K.g2);P(9,3,K.w0);P(4,2,K.w0)}),
  rock:mk(8,5,({R,P})=>{R(0,1,8,4,K.s1);R(1,0,6,2,K.s2);R(2,0,3,1,K.s3);R(1,1,3,1,K.g1);P(2,0,K.g2);R(0,4,8,1,K.s0)}),
  pots:[['#e85a6a','#ffd0a0'],['#f0c848','#fff'],['#8a9af8','#e8eaff']].map(c=>mk(5,7,({R,P})=>{R(0,4,5,3,K.r1);R(0,4,5,1,K.r2);P(1,5,K.r2);P(2,3,K.g0);P(1,2,K.g1);P(3,2,K.g1);P(2,2,K.g2);P(1,1,c[0]);P(3,0,c[0]);P(0,0,c[0]);P(2,1,c[1])})),
  scare:mk(14,22,({R,P,L})=>{R(6,6,2,16,K.w1);R(0,8,14,2,K.w2);R(4,7,6,7,'#6a5a8e');R(4,7,6,1,'#8a7ab0');P(6,10,'#c8a060');P(5,12,'#c8a060');
    R(0,10,2,2,K.t2);R(12,10,2,2,K.t2);R(5,1,4,5,K.b1);P(6,3,K.o);P(8,3,K.o);R(6,5,3,1,K.w1);R(3,1,8,1,K.t1);R(5,0,4,1,K.t1);R(5,14,1,2,K.t2);R(8,14,1,2,K.t2)}),
  post:mk(2,17,({R})=>{R(0,0,2,17,K.w1);R(0,0,1,17,K.w2)}),
  cat:[0,1].map(f=>mk(9,5,({R,P})=>{const c='#3a3038';R(1,2,6,3,c);R(5,1,3,3,c);P(5,0,c);P(7,0,c);P(6,2,'#d8c040');R(2,2,3,1,'#5a4e58');if(f){P(0,1,c);P(0,0,c)}else{R(0,4,2,1,c);P(0,3,c)}}))
};
// hens: stand, peck, run
const HENS=['#ece4d0','#b8763e','#3a3038'].map(c=>[0,1,2].map(f=>mk(8,7,({R,P})=>{const sh=c==='#ece4d0'?'#c8bca0':c==='#b8763e'?'#8a5428':'#1e1a20',hy=f===1?3:0;
  R(0,1,2,3,c);R(1,3,5,2,c);R(2,2,3,1,c);R(2,3,3,1,sh);R(4,1+hy,3,2,c);P(5,0+hy,'#d8302a');P(6,0+hy,'#d8302a');P(6,1+hy,K.o);P(7,2+hy,'#f0c040');if(!f||f===1){P(2,5,'#e0a030');P(4,5,'#e0a030');P(2,6,'#e0a030');P(4,6,'#e0a030')}else{P(1,5,'#e0a030');P(5,5,'#e0a030');P(3,6,'#e0a030')}
  if(f===2){R(1,1,3,1,sh);P(0,0,c)}},true)));

// ---------- weathering ----------
// per building kind: eave = the row where roof ends and wall begins; chim = a chimney (x,y on the sprite; third value: already drawn)
const WKIND={hall:{eave:30,ivy:1,box:1,chim:[9,9]},long:{eave:23,box:1,chim:[28,7,1]},cottage:{eave:26,ivy:1,box:1,chim:[36,7]},
  thatch:{eave:31,thatch:1,box:1,chim:[45,1]},tentg:{eave:99,cloth:1,hole:[17,4]},smelter:{eave:18,soot:1,roof:0,chim:[11,2,1],sparks:1}};
const PKIND={well:{eave:20,str:.9},board:{eave:0,str:.6},clocktower:{eave:14,str:.8,ivy:1},bench:{eave:0,str:.5},stall:{eave:9,str:.6},sign:{eave:0,str:.7},
  fence:{eave:0,str:.9},crate:{eave:0,str:.5},mill:{eave:22,str:.8,ivy:1},cart:{eave:0,str:.6},totem:{eave:0,str:.6},barricade:{eave:0,str:.8}};
const WTH=new WeakMap();
function weathered(img,seed,o){if(!img||!o)return img;let m=WTH.get(img);if(!m){m=new Map();WTH.set(img,m)}let c=m.get(seed);if(!c){c=weatherNow(img,seed,o);m.set(seed,c)}return c}
function chimneyOn(g,x,y){const h=8;g.fillStyle=K.o;g.fillRect(x-1,y-1,6,h+1);g.fillStyle=K.s2;g.fillRect(x,y,4,h);g.fillStyle=K.s3;g.fillRect(x,y,1,h);
  g.fillStyle=K.s1;for(let r=2;r<h;r+=3)g.fillRect(x+(r%2),r+y,3,1);g.fillRect(x+3,y,1,h);g.fillStyle=K.s0;g.fillRect(x-1,y,6,1);g.fillStyle='#241c1a';g.fillRect(x+1,y,2,1)}
function weatherNow(img,seed,o){const w=img.width,h=img.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0);
  if(o.chim&&!o.chim[2])chimneyOn(g,o.chim[0]-2,o.chim[1]);
  const id=g.getImageData(0,0,w,h),d=id.data,R=rng(seed*7919+13),nb=gnoise(R,5,w,h),nf=gnoise(R,2,w,h),str=o.str==null?1:o.str,eave=o.eave==null?h*.5:o.eave;
  const top=new Int16Array(w).fill(-1),bot=new Int16Array(w).fill(-1);
  for(let x=0;x<w;x++)for(let y=0;y<h;y++)if(d[(y*w+x)*4+3]>20){if(top[x]<0)top[x]=y;bot[x]=y}
  const op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>20,ol=i=>d[i]+d[i+1]+d[i+2]<110;
  const mix=(i,col,k)=>{d[i]+=(col[0]-d[i])*k;d[i+1]+=(col[1]-d[i+1])*k;d[i+2]+=(col[2]-d[i+2])*k},mul=(i,k)=>{d[i]*=k;d[i+1]*=k;d[i+2]*=k};
  const win=i=>d[i]>200&&d[i+1]>140&&d[i+2]<150&&d[i]-d[i+2]>90;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<=20||ol(i)||win(i))continue;const bd=bot[x]-y,B=(BAYER4[(y&3)*4+(x&3)]+.5);
    if(o.cloth){if(nb(x,y)>.68)mul(i,.86);if(bd<2+nf(x,y)*4)mix(i,[86,62,40],.4);continue}
    if(y<eave&&o.roof!==0){// roofs: moss gathering low down and in hollows, lichen specks, old thatch going grey
      const low=(y-top[x])/Math.max(4,eave-top[x]),m=nb(x,y)*.72+nf(x,y)*.28+low*.2;
      if(m>.67+B*.08){const l=(d[i]+d[i+1]+d[i+2])/420+.25;mix(i,[78*l+8,106*l+10,44*l+4],.62*str)}
      else if(o.thatch&&m<.38)mix(i,[128,116,90],.4);
      if(R()<.013*str)mix(i,R()<.5?[204,200,146]:[160,172,108],.85)}
    else{// walls: rising damp at the foot, the odd paler chip
      if(bd<2+nb(x,y*.5)*6*str){mul(i,.8);mix(i,[52,72,38],.2*str)}else if(bd<5+nb(x,y)*7*str&&B<.5)mul(i,.9);
      if(R()<.005*str)mul(i,1.16)}}
  if(o.soot){for(let y=0;y<10;y++)for(let x=0;x<23;x++){const i=(y*w+x)*4;if(d[i+3]>20&&!ol(i)&&nb(x,y)+(1-y/10)*.5>.75)mix(i,[34,30,28],.45)}}
  // streaks running down from the eaves
  if(!o.cloth){const ns=Math.round(w/6*str);for(let s=0;s<ns;s++){const x=1+((R()*(w-2))|0);let y=Math.max(Math.ceil(eave),top[x]+1);while(y<h&&!op(x,y))y++;const len=3+((R()*8)|0);
    for(let k=0;k<len;k++){if(!op(x,y+k))break;const i=((y+k)*w+x)*4;if(ol(i)||win(i))continue;if(k%3!==2)mul(i,.84+k/len*.13)}}}
  // flower boxes under lit windows
  if(o.box){const seenW=new Uint8Array(w*h);for(let y=Math.ceil(eave)-4;y<h-3;y++)for(let x=0;x<w;x++){const j=y*w+x;if(y<0||seenW[j]||!win(j*4))continue;
    let x0=x,x1=x,y1=y;const st=[j];seenW[j]=1;while(st.length){const q=st.pop(),qx=q%w,qy=(q/w)|0;x0=Math.min(x0,qx);x1=Math.max(x1,qx);y1=Math.max(y1,qy);
      for(const n of[q-1,q+1,q-w,q+w])if(n>=0&&n<w*h&&!seenW[n]&&win(n*4)){seenW[n]=1;st.push(n)}}
    if(x1-x0<2||R()>.8||y1+2>=h)continue;const fc=FLOWER_COLS[(R()*FLOWER_COLS.length)|0];
    for(let xx=x0-1;xx<=x1+1;xx++){if(!op(xx,y1+1))continue;const i=((y1+1)*w+xx)*4,i2=((y1+2)*w+xx)*4;d[i]=92;d[i+1]=62;d[i+2]=40;if(op(xx,y1+2)){d[i2]=62;d[i2+1]=42;d[i2+3]=255;d[i2+2]=28}
      const k=(y1*w+xx)*4,r=R();if(r<.42){d[k]=74;d[k+1]=122;d[k+2]=48}else if(r<.72){const cc=hex2(fc[0]);d[k]=cc[0];d[k+1]=cc[1];d[k+2]=cc[2]}
      if(R()<.3&&op(xx,y1-1)){const u=((y1-1)*w+xx)*4;d[u]=46;d[u+1]=90;d[u+2]=34}}}}
  // ivy climbing one corner
  if(o.ivy&&R()<.85){const left=R()<.5;let x=left?2+((R()*4)|0):w-3-((R()*4)|0),y=bot[x]-1;const len=10+((R()*16)|0),LC=[[46,90,34],[74,122,48],[110,168,66],[34,64,28]];
    for(let k=0;k<len&&y>1;k++){if(op(x,y)){const i=(y*w+x)*4;if(!ol(i)){d[i]=40;d[i+1]=64;d[i+2]=30}}
      for(let t=0;t<3;t++)if(R()<.55){const lx=x+((R()*5)|0)-2,ly=y+((R()*3)|0)-1;if(op(lx,ly)){const i=(ly*w+lx)*4;if(!ol(i)&&!win(i)){const cc=LC[(R()*4)|0];d[i]=cc[0];d[i+1]=cc[1];d[i+2]=cc[2]}}}
      y--;if(R()<.35)x+=left?(R()<.7?1:-1):(R()<.7?-1:1);x=clamp(x,1,w-2)}}
  // leaves and petals fallen from nearby trees, caught on the roof
  if(o.leaf&&o.leaf.length){const n=Math.round(w*h/90);for(let k=0;k<n;k++){const x=(R()*w)|0,y=(R()*Math.min(h,eave))|0;if(!op(x,y))continue;const i=(y*w+x)*4;if(ol(i)||win(i))continue;const cc=o.leaf[(R()*o.leaf.length)|0];d[i]=cc[0];d[i+1]=cc[1];d[i+2]=cc[2]}}
  g.putImageData(id,0,0);return c}
// trees: a darker, mossy foot on the trunk, picked from the bark itself
const TAGED=new WeakMap();
function treeAged(img){if(!img)return img;let c=TAGED.get(img);if(c)return c;const w=img.width,h=img.height;c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0);
  const id=g.getImageData(0,0,w,h),d=id.data,R=rng(w*31+h),nb=gnoise(R,3,w,h);
  for(let y=Math.floor(h*.55);y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<=20||d[i]+d[i+1]+d[i+2]<110)continue;const r=d[i],gg=d[i+1],b=d[i+2];if(!(r>gg&&r>b+12))continue;// bark only
    const up=(h-y)/(h*.45);if(nb(x,y)>.45+up*.5){mix3(d,i,[58,90,40],.45)}if(h-y<5&&nb(x*2,y)>.4){d[i]*=.82;d[i+1]*=.82;d[i+2]*=.82}}
  g.putImageData(id,0,0);TAGED.set(img,c);return c}
function mix3(d,i,col,k){d[i]+=(col[0]-d[i])*k;d[i+1]+=(col[1]-d[i+1])*k;d[i+2]+=(col[2]-d[i+2])*k}
// colours a tree drops: sampled from its own crown
const TCOLS=new WeakMap();
function treeCols(img){let o=TCOLS.get(img);if(o)return o;const w=img.width,h=img.height,d=img.getContext('2d').getImageData(0,0,w,h).data,cs=[];let trunk=[92,62,40];
  for(let y=0;y<h*.62;y+=2)for(let x=0;x<w;x+=2){const i=(y*w+x)*4;if(d[i+3]<=20)continue;const s=d[i]+d[i+1]+d[i+2];if(s>150&&s<680)cs.push([d[i],d[i+1],d[i+2]])}
  for(let y=h-4;y>h*.6;y--){const i=(y*w+(w>>1))*4;if(d[i+3]>20&&d[i]+d[i+1]+d[i+2]>110){trunk=[d[i],d[i+1],d[i+2]];break}}
  const pick=[];for(let k=0;k<8&&cs.length;k++)pick.push(cs[(hash(k*13+w,h)*cs.length)|0]);o={leaf:pick.length?pick:[[74,122,48]],trunk};TCOLS.set(img,o);return o}

// ---------- per place: where the clutter goes, washing lines, hens ----------
// slots per building kind: [dx from centre, dy from base, sprite]
const BSLOT={hall:[[-30,1,'barrel'],[-24,1,'keg'],[27,1,'sacks'],[33,0,'barrel']],
  long:[[-27,1,'wood'],[23,1,'barrel'],[28,1,'bucket'],[8,2,'cat']],
  cottage:[[-12,1,'pot0'],[-8,1,'pot2'],[12,1,'broom'],[16,1,'bucket']],
  thatch:[[-25,1,'sacks'],[-17,1,'pot1'],[21,1,'basket'],[27,1,'fork']],
  tentg:[[-13,1,'crate'],[-13,-8,'crate'],[13,1,'sacks']],
  smelter:[[-15,1,'wood'],[18,1,'bucket'],[-4,2,'block']]};
const LIVED={town:{lines:[[3,19,5],[17,24,20]],hens:[[9,22,3],[33,25,3],[27,20,2]],stuff:[[5,21,'block'],[32,27,'scare'],[4,21,'wood']]}};
let clutter=[],hens=[],puffs=[],lines=[];
function lvSpr(k){return k.startsWith('pot')?LVS.pots[+k[3]]:LVS[k]}
function livedInit(){clutter=[];hens=[];puffs=[];lines=[];const cfg=LIVED[cur.id]||{},nat=!cur.indoor&&B.floor!=='planks';
  for(const b of bldgs){b.kind=typeof b.s==='string'?b.s:(Object.keys(S).find(k=>S[k]===b.s)||'');const im=Array.isArray(b.img)?b.img[0]:b.img;
    b.seed=((hash(b.x*3+1,b.y*5+2)*997)|0)+1;b.wo=Object.assign({},WKIND[b.kind]||{eave:im.height*.5,str:.7});
    const near=[];for(const t of trees)if(Math.abs(t.tx-b.x)<=4&&Math.abs(t.ty-b.y)<=4)near.push(...treeCols(t.img).leaf.slice(0,3));if(near.length)b.wo.leaf=near;
    b.foot=footStrip(im.width,b.seed,b.kind);b.st=fr();
    for(const s of BSLOT[b.kind]||[]){const img=s[2]==='cat'?LVS.cat:lvSpr(s[2]);clutter.push({img,x:b.px+s[0],y:b.py+s[1],z:FY(b.y)-.1+(s[1]<0?-.01:0),cat:s[2]==='cat'})}}
  for(const t of trees){t.raw=t.img;t.img=treeAged(t.img)}
  if(!nat)return;
  for(const s of cfg.stuff||[])clutter.push({img:lvSpr(s[2]),x:TX(s[0]),y:FY(s[1])-3,z:FY(s[1])-5,sway:s[2]==='scare'?.4:0,ph:s[0]});
  for(const l of cfg.lines||[])lines.push({x0:TX(l[0])-4,x1:TX(l[2])+4,y:FY(l[1])-3,seed:l[0]*7+l[1],z:FY(l[1])-4});
  for(const[hx,hy,n]of cfg.hens||[])for(let k=0;k<n;k++){const x=TX(hx)+(fr()-.5)*30,y=FY(hy)-4+(fr()-.5)*14;hens.push({x,y,hx:TX(hx),hy:FY(hy)-4,tx:x,ty:y,st:'peck',t:fr()*2,f:1,c:[0,1,0,2,1][(k+hx)%5],face:fr()<.5?1:-1})}
  // the odd stump, fallen log or mossy rock where woods meet open ground
  if(B.biome==='village'||B.biome==='blossom'||B.biome==='shroom'){const isP=new Set(pathTiles.map(p=>p[0]+','+p[1]));
    for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(map[y][x]||isP.has(x+','+y)||ter[y][x]||itemAt(x,y)||exits.some(e=>e.x===x&&e.y===y)||props.some(p=>p.tx===x&&p.ty===y)||fprops.some(p=>p.tx===x&&p.ty===y))continue;
      const nt=(map[y-1][x]===2)+(map[y+1][x]===2)+(map[y][x-1]===2)+(map[y][x+1]===2);if(!nt)continue;const h=hash(x*19+7,y*23+3);if(h>.07)continue;
      const k=h<.025?'stump':h<.045?'log':'rock',hx=hash(x,y*3);clutter.push({img:LVS[k],x:TX(x)+((hx*10)|0)-5,y:FY(y)-4-((hx*5)|0),z:FY(y)-7,flip:hx<.5})}}}
// weeds, grass and stones along a building's foot (drawn just after it so they hide its hard bottom edge)
const FOOTC=new Map();
function footStrip(w,seed,kind){const key=w+'|'+seed+'|'+B.biome+'|'+kind;if(FOOTC.has(key))return FOOTC.get(key);const c=document.createElement('canvas');c.width=w;c.height=8;const g=c.getContext('2d'),R=rng(seed+5),bio=B.biome;
  const G=bio==='shroom'?['#4a3a6a','#6a5a9a','#2e2448']:bio==='snow'?['#e8eef8','#b8c4d8','#8a98b0']:['#3a6a2a','#5e9a3e','#2c5424','#7ab84a'];
  for(let x=1;x<w-1;x++){if(kind!=='nogap'&&kind!=='smelter'&&Math.abs(x-w/2)<8)continue;const r=R();if(r<.32){const bh=2+((R()*4)|0),lean=R()<.5?-1:1;g.fillStyle=G[(R()*G.length)|0];for(let k=0;k<bh;k++)g.fillRect(x+(k>bh*.6?lean:0),7-k,1,1)}
    else if(r<.36){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x,7,3,1);g.fillStyle=K.s2;g.fillRect(x,6,2,1);g.fillStyle=K.s3;g.fillRect(x,6,1,1)}
    else if(r<.38&&bio!=='snow'){const fc=FLOWER_COLS[(R()*FLOWER_COLS.length)|0];g.fillStyle='#2e5a22';g.fillRect(x,5,1,2);g.fillStyle=fc[0];g.fillRect(x,4,1,1)}}
  FOOTC.set(key,c);return c}

// ---------- the ground, settled around what stands on it (called from bakeDetail) ----------
function bakeLived(g){const W=MW*TW,H=MH*TH,bio=B.biome,BI=BIOME[bio],pc=BI.path||BI.c,id=g.getImageData(0,0,W,H),d=id.data,wear=new Float32Array(W*H),R=rng(hashStr(cur.id)+77),nz=gnoise(R,9,W,H),nzf=gnoise(R,3,W,H);
  const okT=(x,y)=>{const tx=(x/TW)|0,ty=(y/TH)|0;return x>=0&&y>=0&&x<W&&y<H&&map[ty][tx]!==1&&map[ty][tx]!==3};
  let bx0=W,by0=H,bx1=0,by1=0;
  const stamp=(cx,cy,rx,ry,k)=>{bx0=Math.min(bx0,Math.max(0,Math.floor(cx-rx-4)));by0=Math.min(by0,Math.max(0,Math.floor(cy-ry-4)));bx1=Math.max(bx1,Math.min(W-1,Math.ceil(cx+rx+4)));by1=Math.max(by1,Math.min(H-1,Math.ceil(cy+ry+4)));for(let y=Math.max(0,Math.floor(cy-ry-4));y<Math.min(H,cy+ry+4);y++)for(let x=Math.max(0,Math.floor(cx-rx-4));x<Math.min(W,cx+rx+4);x++){const e=((x-cx)/rx)**2+((y-cy)/ry)**2+(nz(x,y)-.5)*.9,v=k*Math.min(1,(1-e)*2.4),i=y*W+x;if(v>wear[i])wear[i]=v}};
  const isP=new Set(pathTiles.map(p=>p[0]+','+p[1])),walk=(x,y)=>inb(x,y)&&map[y][x]===0;
  const shade=(x,y,k)=>{if(!okT(x,y))return;const i=(y*W+x)*4;d[i]*=k;d[i+1]*=k;d[i+2]*=k};
  // yards before doors, and the track each door has worn to the nearest road
  for(const b of bldgs){const im=Array.isArray(b.img)?b.img[0]:b.img,hw=im.width/2;stamp(b.px,b.py+6,Math.min(im.width*.36,22),8,.95);
    for(let x=Math.round(b.px-hw+2);x<b.px+hw-2;x++){const n=nzf(x,b.py);shade(x,b.py,.7+n*.1);if(n>.35)shade(x,b.py+1,.82);if(n>.6)shade(x,b.py+2,.9)}
    const sx=b.x,sy=b.y+1;if(!inb(sx,sy)||isP.has(sx+','+sy))continue;const prev=new Map([[sx+','+sy,null]]);let q=[[sx,sy]],end=null;
    for(let step=0;step<10&&q.length&&!end;step++){const nq=[];for(const[x,y]of q){for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(prev.has(k)||!walk(nx,ny))continue;prev.set(k,[x,y]);if(isP.has(k)){end=[nx,ny];break}nq.push([nx,ny])}if(end)break}q=nq}
    if(!end)continue;const tiles=[];for(let c=end;c;c=prev.get(c[0]+','+c[1]))tiles.unshift(c);
    let pts=[[b.px,b.py+4],...tiles.slice(1).map(([x,y])=>[TX(x),y*TH+9])];for(let it=0;it<2;it++){const np=[pts[0]];for(let k=0;k<pts.length-1;k++){const a=pts[k],c=pts[k+1];np.push([a[0]*.75+c[0]*.25,a[1]*.75+c[1]*.25],[a[0]*.25+c[0]*.75,a[1]*.25+c[1]*.75])}np.push(pts[pts.length-1]);pts=np}
    for(let k=0;k<pts.length-1;k++){const a=pts[k],c=pts[k+1],L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let s=0;s<L;s+=1.5){const x=a[0]+(c[0]-a[0])*s/L,y=a[1]+(c[1]-a[1])*s/L,j=(nz(x*3,y*3)-.5)*3;stamp(x+j*(c[1]-a[1])/L,y-j*(c[0]-a[0])/L,2.4,1.7,.75)}}}
  // feet gather where people stop: before stalls, boards, benches, the well, the tower
  const PW={stall:[0,7,18,7,.9],board:[0,7,14,6,.9],bench:[0,5,12,5,.75],well:[2,5,20,9,.95],clocktower:[0,4,16,7,.75],sign:[0,3,7,4,.65],cauldron:[0,3,16,7,.95],totem:[0,3,9,4,.65],mill:[0,6,24,9,.85],cart:[0,4,18,6,.65],lamp:[0,2,6,3,.55],hay:[0,2,13,5,.6]};
  for(const p of props){const w=PW[p.kind]||LV_PW[p.kind];if(w)stamp(p.x+w[0],p.y+w[1],w[2],w[3],w[4])}
  const cfg=LIVED[cur.id]||{};for(const[hx,hy]of cfg.hens||[])stamp(TX(hx),FY(hy)-4,20,9,.6);for(const s of cfg.stuff||[])if(s[2]==='block')stamp(TX(s[0]),FY(s[1])-3,10,5,.6);
  for(const l of cfg.lines||[])stamp((TX(l[0])+TX(l[2]))/2,FY(l[1])-1,(TX(l[2])-TX(l[0]))/2+4,3,.5);
  for(let y=by0;y<=by1;y++)for(let x=bx0;x<=bx1;x++){const i=y*W+x,v=wear[i];if(v<=.03||!okT(x,y))continue;const B4=(BAYER4[(y&3)*4+(x&3)]+.5),j=i*4;
    if(v>B4*.85+.12){const c=pc[Math.min(3,(nzf(x,y)*2.2+hash(x,y)*1.6)|0)];d[j]+=(c[0]-d[j])*.86;d[j+1]+=(c[1]-d[j+1])*.86;d[j+2]+=(c[2]-d[j+2])*.86}
    else{d[j]=d[j]*.9+14*v;d[j+1]=d[j+1]*.9+11*v;d[j+2]=d[j+2]*.88}}
  // trees: a ring of bare dark soil, then whatever they drop
  for(const t of trees){const bx=t.x,by=t.y-3,tc=treeCols(t.img),cr=t.img.width*.42;
    for(let y=by-4;y<=by+4;y++)for(let x=bx-10;x<=bx+10;x++){if(!okT(x,y))continue;const e=((x-bx)/9)**2+((y-by)/3.6)**2+(nzf(x,y)-.5)*.8;if(e>1||e>.6&&(BAYER4[(y&3)*4+(x&3)]+.5)<(e-.6)*2.4)continue;const i=(y*W+x)*4;d[i]=d[i]*.78+pc[0][0]*.12;d[i+1]=d[i+1]*.78+pc[0][1]*.12;d[i+2]=d[i+2]*.78+pc[0][2]*.12}
    const n=(bio==='blossom'?22:bio==='snow'?5:12)+((hash(t.tx*3,t.ty*7)*10)|0);for(let k=0;k<n;k++){const a=R()*6.283,r=(.3+.7*Math.sqrt(R()))*cr,x=Math.round(bx+Math.cos(a)*r),y=Math.round(by+3+Math.sin(a)*r*.42);if(!okT(x,y))continue;
      const c=tc.leaf[(R()*tc.leaf.length)|0],dk=.72+R()*.2,i=(y*W+x)*4;d[i]=c[0]*dk;d[i+1]=c[1]*dk;d[i+2]=c[2]*dk;if(R()<.3&&okT(x+1,y)){d[i+4]=c[0]*dk*.85;d[i+5]=c[1]*dk*.85;d[i+6]=c[2]*dk*.85}}}
  g.putImageData(id,0,0);
  // roots and mushrooms
  for(const t of trees){const tc=treeCols(t.img).trunk,bx=t.x,by=t.y-3,nr=2+((hash(t.tx,t.ty*5)*3)|0);
    for(let k=0;k<nr;k++){const sd=k%2?1:-1;let x=bx+sd*(2+((R()*2)|0)),y=by+((R()*2)|0);const len=3+((R()*4)|0);for(let s=0;s<len;s++){if(!okT(x,y))break;g.fillStyle='rgba(20,12,8,.5)';g.fillRect(x,y+1,1,1);g.fillStyle=`rgb(${tc[0]*(.95-s*.06)|0},${tc[1]*(.95-s*.06)|0},${tc[2]*(.95-s*.06)|0})`;g.fillRect(x,y,1,1);x+=sd;if(R()<.4)y++}}
    if(bio!=='snow'&&hash(t.tx*7,t.ty*3)<.22){const m=1+((R()*3)|0);for(let k=0;k<m;k++){const x=bx+(R()<.5?-1:1)*(4+((R()*5)|0)),y=by+1+((R()*3)|0);if(!okT(x,y))continue;const cap=bio==='shroom'?(R()<.5?'#7ae0e8':'#c070ff'):R()<.6?'#c8402a':'#b08050';
      g.fillStyle='#e8dcc0';g.fillRect(x,y-1,1,2);g.fillStyle=cap;g.fillRect(x-1,y-2,3,1);g.fillStyle='#fff';if(cap==='#c8402a')g.fillRect(x,y-2,1,1);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-1,y+1,3,1)}}}
  // the well: wet ground and a puddle where buckets slop over
  for(const p of props){if(p.kind==='well'){const R2=rng(p.tx*31+p.ty);g.fillStyle='rgba(20,30,40,.22)';g.beginPath();g.ellipse(p.x+3,p.y+2,13,4,0,0,6.283);g.fill();
      const px=p.x+7+((R2()*4)|0),py=p.y+4;g.fillStyle='#3a5a6e';g.fillRect(px-3,py,7,2);g.fillRect(px-1,py-1,4,1);g.fillRect(px-2,py+2,4,1);g.fillStyle='#6a9ab8';g.fillRect(px-1,py,3,1);g.fillStyle='#cfeaff';g.fillRect(px,py,1,1)}
    if(p.kind==='hay'){for(let k=0;k<14;k++){const a=R()*6.283,r=5+R()*9;g.fillStyle=R()<.5?K.t2:K.t1;g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y-1+Math.sin(a)*r*.4),R()<.5?2:1,1)}}
    if(p.kind==='fence'){for(const ox of[-11,0,11]){const n=1+((R()*3)|0);for(let k=0;k<n;k++){const x=p.x+ox+((R()*5)|0)-2,h=2+((R()*3)|0);g.fillStyle=R()<.5?'#3a6a2a':'#5e9a3e';g.fillRect(x,p.y-h,1,h)}}}}
  for(const s of cfg.stuff||[])if(s[2]==='block'){for(let k=0;k<16;k++){const a=R()*6.283,r=4+R()*10;g.fillStyle=R()<.5?K.w4:K.w3;g.fillRect(Math.round(TX(s[0])+Math.cos(a)*r),Math.round(FY(s[1])-3+Math.sin(a)*r*.45),R()<.4?2:1,1)}}
  for(const[hx,hy]of cfg.hens||[])for(let k=0;k<10;k++){g.fillStyle=k%2?'#e8d070':'#c8a050';g.fillRect(Math.round(TX(hx)+(R()-.5)*28),Math.round(FY(hy)-4+(R()-.5)*10),1,1)}}

// ---------- the living bits: chimney smoke, sparks, hens, washing in the wind, moths at lamps ----------
function livedUpdate(dt){if(!cur||state==='title'&&!bldgs.length)return;const vw=cw/SC,vh=ch/SC,lx=camX-vw/2,ly=camY-vh/2,wd=wind();
  for(const b of bldgs){const o=b.wo;if(!o||!(o.chim||o.hole))continue;const im=Array.isArray(b.img)?b.img[0]:b.img,c=o.chim||o.hole,x=b.px-im.width/2+c[0],y=b.py-im.height+c[1];
    if(x<lx-40||x>lx+vw+40||y<ly-60||y>ly+vh+80)continue;b.st-=dt;if(b.st>0)continue;b.st=(o.hole?.7:o.soot?.16:.3)+fr()*.25;
    if(puffs.length<160)puffs.push({x:x+(fr()-.5)*2,y,vx:(fr()-.5)*2,vy:-(o.soot?9:6)-fr()*3,t:0,life:(o.hole?2.4:3.6)+fr()*1.4,r:o.hole?1:1.4,dark:!!o.soot,ph:fr()*6});
    if(o.sparks&&fr()<.5)amb.push({x:x+(fr()-.5)*3,y:y-1,t:0,ph:fr()*6,s:1,vx:(fr()-.5)*8+wd*3,vy:-18-fr()*16,life:.8+fr()*.7,c:fr()<.5?'#ffb040':'#ff6a20',glow:1})}
  for(let i=puffs.length-1;i>=0;i--){const p=puffs[i];p.t+=dt;const k=p.t/p.life;p.x+=(p.vx+wd*(4+k*10)+Math.sin(T*1.3+p.ph)*1.5)*dt;p.y+=p.vy*dt*(1-k*.5);p.r=1.6+k*6;if(p.t>p.life)puffs.splice(i,1)}
  const day=!cur.indoor&&!cur.dark&&ambient()>.5;
  for(const h of hens){h.t-=dt;let near=null;for(const e of alive())if(Math.hypot(wx(e)-h.x,wy(e)-h.y)<22)near=e;
    if(near){const a=Math.atan2(h.y-wy(near),h.x-wx(near));h.tx=h.x+Math.cos(a)*30;h.ty=h.y+Math.sin(a)*18;h.st='run';h.t=.8}
    else if(h.t<=0){if(h.st==='walk'||h.st==='run'){h.st='peck';h.t=1+fr()*2.5}else{h.st='walk';h.t=3;h.tx=h.hx+(fr()-.5)*56;h.ty=h.hy+(fr()-.5)*28}}
    if(h.st!=='peck'){const dx=h.tx-h.x,dy=h.ty-h.y,dd=Math.hypot(dx,dy),sp=h.st==='run'?42:13;if(dd<1.5){h.st='peck';h.t=1+fr()*2}else{const nx=h.x+dx/dd*sp*dt,ny=h.y+dy/dd*sp*dt,tx=Math.floor(nx/TW),ty=Math.floor((ny+2)/TH);
      if(inb(tx,ty)&&!map[ty][tx]){h.x=nx;h.y=ny;if(Math.abs(dx)>.5)h.face=dx>0?1:-1}else{h.tx=h.hx;h.ty=h.hy}}}
    h.f=h.st==='peck'?(Math.sin(T*7+h.hx)>.3?1:0):h.st==='run'?2:(Math.floor(T*8+h.hx)%2?0:2);h.vis=day}}
function drawHen(h){const tx=Math.floor(h.x/TW),ty=Math.floor((h.y+2)/TH);if(!inb(tx,ty)||!seen[ty][tx])return;ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(Math.round(h.x)-3,Math.round(h.y),7,1);
  blit(HENS[h.c][h.f],Math.round(h.x),Math.round(h.y)+1-(h.st==='run'&&Math.sin(T*20+h.hx)>0?1:0),h.face<0)}
function drawClutter(c){if(c.win){blit(c.img[dayLight()>.35?0:1],c.x,c.y);return}if(Array.isArray(c.img)&&!c.cat){blit(c.img[Math.floor(T*(c.fps||2)+c.x*.37)%c.img.length],c.x,c.y,c.flip);return}if(c.cat){const f=(Math.floor(T*1.6+c.x)%9===0)?1:0;blit(LVS.cat[f],c.x,c.y);return}if(c.sway)blitSway(c.img,c.x,c.y,c.sway,c.ph);else blit(c.img,c.x,c.y,c.flip)}
const WASH=['#ece4d0','#8ac8f8','#e85a6a','#c8a060','#a0c060','#b894e6'];
function drawLine(l){blit(LVS.post,l.x0,l.y);blit(LVS.post,l.x1,l.y);const top=l.y-15,w=l.x1-l.x0,wd=wind();ctx.fillStyle='#d8ccb0';
  for(let x=0;x<=w;x++){const s=Math.sin(Math.PI*x/w)*3;ctx.fillRect(l.x0+x,Math.round(top+s),1,1)}
  const R=rng(l.seed),n=Math.max(2,Math.floor(w/10));for(let k=0;k<n;k++){const fx=(k+.6)/(n+.2),cx=Math.round(l.x0+fx*w-3),cy=Math.round(top+Math.sin(Math.PI*fx)*3)+1,cw2=4+((R()*3)|0),chh=5+((R()*4)|0),col=WASH[(R()*WASH.length)|0],sw=Math.sin(T*2.2+k*1.7)*wd*1.6+wd*1.2;
    for(let r=0;r<chh;r++){const o=Math.round(sw*r/chh);ctx.fillStyle=r===chh-1?'rgba(0,0,0,.25)':col;ctx.fillRect(cx+o,cy+r,cw2,1);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(cx+o+cw2-1,cy+r,1,1)}
    ctx.fillStyle='#8a7e64';ctx.fillRect(cx,cy-1,1,2);ctx.fillRect(cx+cw2-1,cy-1,1,2)}}
function drawPuffs(){for(const p of puffs){const k=p.t/p.life,a=Math.min(1,p.t*3)*(1-k)*(p.dark?.6:.42);if(a<.01)continue;const tx=Math.floor(p.x/TW),ty=Math.floor(p.y/TH);if(inb(tx,ty)&&!seen[ty][tx])continue;
    ctx.globalAlpha=a;ctx.fillStyle=p.dark?'#6e6864':'#d8d4cc';ctx.beginPath();ctx.ellipse(Math.round(p.x),Math.round(p.y),p.r,p.r*.8,0,0,6.283);ctx.fill()}ctx.globalAlpha=1}
function drawMoths(){if(cur.indoor||cur.dark||state==='title')return;const nk=1-ambient();if(nk<.3)return;ctx.fillStyle='#efe6cc';
  for(const l of lamps){const tx=l.tx,ty=l.ty;if(!inb(tx,ty)||!vis[ty][tx])continue;for(let i=0;i<3;i++){const a=T*(2.2+i*.9)+l.tx*1.7+i*2.1,r=4+3*Math.sin(T*1.3+i+l.ty),x=l.x+Math.cos(a)*r+Math.sin(T*9+i)*1,y=l.y-2+Math.sin(a*1.3)*r*.7;
    ctx.globalAlpha=Math.min(1,(nk-.3)*3)*.85;ctx.fillRect(Math.round(x),Math.round(y),Math.sin(T*30+i)>0?2:1,1)}}ctx.globalAlpha=1}
