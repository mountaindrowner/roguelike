// ================= pictures kept instead of redrawn =================
// A frame should ask the canvas for hundreds of things, not thousands. Anything made of many small strokes that barely
// changes (tall grass, foam, the shadows of what stands still, the corner map) is drawn once into a picture and reused.

// ---------- tall grass: 16 tufts, each at 12 steps of the wind and 3 strengths of it ----------
const GRS={},GRSW=40,GRSH=18;
function grassAtlas(){const k=B.biome==='shroom'?'s':'g';if(GRS[k])return GRS[k];const c=document.createElement('canvas');c.width=GRSW*36;c.height=GRSH*16;const g=c.getContext('2d');
  for(let v=0;v<16;v++)for(let f=0;f<36;f++){const ox=f*GRSW+8,oy=v*GRSH+16,ph=(f%12)/12*6.2832,amp=[.35,.95,1.6][f/12|0];
    for(let i=0;i<6;i++)grassBlade(g,ox,oy,i,hash(v*11+i,v*7+3),Math.round(Math.sin(ph+i)*amp),k)}
  return GRS[k]=c}
function grassBlade(g,X,Y,i,h,s,k){const gx=X+2+((h*20)|0),gy=Y-((i%3)*4);g.fillStyle=i%2?(k==='s'?'#4a3a6a':'#3a6a2a'):(k==='s'?'#6a5a9a':'#5e9a3e');
  g.fillRect(gx,gy-5,1,5);g.fillRect(gx+s,gy-8,1,3);g.fillRect(gx+2,gy-4,1,4);g.fillRect(gx+2+s,gy-6,1,2)}
function grassRow(y,xs){const im=grassAtlas(),w=wind()*1.4,lv=w<.65?0:w<1.27?1:2,Y=FY(y)+1,k=B.biome==='shroom'?'s':'g';
  for(const x of xs){if(C3.active&&(x*TW+36<C3.vx0||x*TW-10>C3.vx1))continue;const v=(hash(x*11,y*7)*16)|0,pr=grassPress(x,y);
    // grass somebody is standing in, or has just left, still bends blade by blade
    if(pr>0){for(let i=0;i<6;i++){const h=hash(v*11+i,v*7+3),gx=2+((h*20)|0);grassBlade(ctx,x*TW,Y,i,h,Math.round(Math.sin(T*1.6+x*.7+y*.3+i)*w+(gx-12)/9*pr*2.4),k)}continue}
    const f=lv*12+(((Math.round((T*1.6+x*.7+y*.3)/6.2832*12))%12+12)%12);ctx.drawImage(im,f*GRSW,v*GRSH,GRSW,GRSH,x*TW-8,Y-16,GRSW,GRSH)}}

// ---------- foam along the shore: its two alternating halves, for the whole place ----------
let FOAMP=null;
function foamPic(sh){if(!FOAMP||FOAMP.src!==waterFoam){const cs=[0,1].map(q=>{const c=document.createElement('canvas');c.width=MW*TW;c.height=MH*TH;const g=c.getContext('2d');g.fillStyle='rgb(225,245,255)';
    for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const fm=waterFoam[y]&&waterFoam[y][x];if(fm)for(let i=q;i<fm.length;i+=2)g.fillRect(x*TW+(fm[i]&31),y*TH+(fm[i]>>5),1,1)}return c});FOAMP={src:waterFoam,cs}}return FOAMP.cs[sh]}

// ---------- the shadows of everything that stands still, and the soft shade under models: redone when the sun has moved ----------
const SBK={key:'',c:null,q:1,ao:null,aoKey:''};
function sbSeen(){let n=0;for(const p of props)if(seen[p.ty][p.tx])n++;return n}
function sunBake(sun){const q=C3.active?.5:1,key=[cur.id,q,sun.k,trees.length,bldgs.length,props.length,sbSeen()].join('|');if(SBK.key===key&&SBK.of===trees)return SBK;
  SBK.key=key;SBK.of=trees;SBK.q=q;const W=Math.ceil(MW*TW*q),H=Math.ceil(MH*TH*q);let c=SBK.c;if(!c||c.width!==W||c.height!==H){c=SBK.c=document.createElement('canvas');c.width=W;c.height=H}
  const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;
  const cast=(img,cx,by,k)=>{if(!img)return;g.setTransform(q,0,-sun.sx*k*q,-sun.sy*k*q,Math.round(cx)*q,Math.round(by)*q);g.drawImage(sil(img,'#000'),-Math.round(img.width/2),-img.height)};
  for(const t of trees)cast(t.img,t.x,t.y-2,1);for(const b of bldgs)cast(frameOf(b.img,b.x),b.px,b.py-3,.9);for(const p of props)if(!p.flat&&!p.nocast&&seen[p.ty][p.tx])cast(frameOf(p.img,p.tx),p.x,p.y-1,1);
  return SBK}
function aoBake(){const n=clutter.reduce((s,c)=>s+(c.m3M?1:0),0),m=props.reduce((s,p)=>s+(p.m3M?1:0),0),key=[cur.id,n,m,sbSeen(),clutter.length].join('|');if(SBK.aoKey===key&&SBK.aoOf===props)return SBK.ao;SBK.aoKey=key;SBK.aoOf=props;
  const W=MW*TW,H=MH*TH;let c=SBK.ao;if(!c||c.width!==W||c.height!==H){c=SBK.ao=document.createElement('canvas');c.width=W;c.height=H}const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);p3AO(g);return c}

// ---------- the corner map: one dot to a tile ----------
const MMC={key:'',c:null};
function miniMap(){const key=[cur.id,clock,P.x,P.y,Math.floor(T*2)].join();if(MMC.key===key)return MMC.c;MMC.key=key;let c=MMC.c;if(!c||c.width!==MW||c.height!==MH){c=MMC.c=document.createElement('canvas');c.width=MW;c.height=MH;MMC.d=null}
  const g=c.getContext('2d'),im=MMC.d||(MMC.d=g.createImageData(MW,MH)),d=new Uint32Array(im.data.buffer);
  for(let y=0,k=0;y<MH;y++)for(let x=0;x<MW;x++,k++){const m=map[y][x];d[k]=!seen[y][x]||m===1||m===2||m===4&&ter[y][x]==='deep'?0:ter[y][x]==='rock'?0xff6a7078:m===3?0xff8a5a2a:m===4?0xff3a5a8a:vis[y][x]?0xff5a6a7a:0xff2c343e}
  g.putImageData(im,0,0);return c}

// ---------- where the interface is: asked of the page a few times a second, not several times a frame ----------
const PFR={};
function pfRect(id){const t=performance.now(),o=PFR[id];if(o&&t-o.t<250)return o.r;const e=$(id),r=e?e.getBoundingClientRect():{left:0,top:0,right:0,bottom:0,width:0,height:0};PFR[id]={t,r};return r}

// ---------- a row of the place with no wall in it or beside it has an empty picture: not worth laying down ----------
let WNR=null;
function wallNone(y){if(!WNR||WNR.of!==wallRows){const has=map.map(r=>r.includes(1));WNR={of:wallRows,a:has.map((h,i)=>!(h||has[i-1]||has[i+1]))}}return WNR.a[y]}
