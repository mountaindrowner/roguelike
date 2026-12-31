// ================= rock banks, for a map with a lie of the land (90bc_land.js) =================
// ---------- rock where it is steep ----------
// Any tile with an edge steeper than LANDSTEEP is too steep to walk: it becomes rock (landRock, once, when the map is
// put together), and models of rock stand over it, a short run at a time, from the low side to the high.
const LANDSTEEP=19,LANDROCK='¤';
function landRock(id){const M=MAPS[id],f=M.land,bad=[];M.rows=M.rows.map((r,y)=>[...r].map((c,x)=>{const q=[f(x,y),f(x+1,y),f(x,y+1),f(x+1,y+1)],d=Math.max(Math.abs(q[0]-q[1]),Math.abs(q[2]-q[3]),Math.abs(q[0]-q[2]),Math.abs(q[1]-q[3]));if(d<LANDSTEEP||c===' ')return c;if(!'.,T'.includes(c)){bad.push([x,y,c,Math.round(d)]);return c}return LANDROCK}).join(''));M.legend[LANDROCK]={m:5,t:'rock'};LND.bad=(LND.bad||[]).concat(bad.map(b=>[id,...b]))}
{const t0=p3Textures;p3Textures=function(){t0();
 b3Tex('ld_rock',b3Paint(64,64,1941,({g,F,P,R})=>{F(0,0,64,64,'#857d70');for(let y=0;y<64;y++)F(0,y,64,1,R()<.5?'rgba(40,36,40,'+R()*.2+')':'rgba(190,180,158,'+R()*.16+')');
   for(let i=0;i<5;i++){const y=(i*13+R()*5)|0;let x=0;while(x<64){const w=6+R()*18|0;F(x,y+(R()*2|0),w,1,'rgba(28,24,30,.55)');F(x,y+2,w,1,'rgba(206,196,172,.24)');x+=w+(R()*5|0)}}
   for(let i=0;i<7;i++){const x=R()*64|0,y=R()*60|0,h=4+R()*10|0;for(let k=0;k<h;k++)P((x+(R()*2|0))&63,(y+k)&63,'rgba(26,22,28,.6)')}
   for(let i=0;i<150;i++)P(R()*64|0,R()*64|0,R()<.5?'#a29a88':'#625c56');for(let i=0;i<34;i++){const x=R()*60|0,y=R()*62|0;F(x,y,1+R()*4|0,1,['#5a7034','#48602c','#6e8440'][R()*3|0])}}),1);
 b3Tex('ld_turf',b3Paint(32,32,1942,({F,P,R})=>{F(0,0,32,32,'#4a6630');for(let i=0;i<260;i++)P(R()*32|0,R()*32|0,['#3c5628','#58763a','#698a44','#42602c'][R()*4|0]);for(let i=0;i<5;i++)P(R()*32|0,R()*32|0,['#e8d8a0','#f0c0d0'][R()*2|0])}),1)}}
// the ground's shape in the models' own measure: x across, z toward us (24 to a tile)
const landZ=(x,z)=>landAt(x/24,z/24),LANDQ=4,landRk=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&ter[y][x]==='rock';
// One face of rock for the whole map, cut into short runs. Its points stand on a net four to a tile. A point's place comes from where
// it is and nothing else, so runs meet without a seam. Height goes up in ledges; where a facet lies flat there is turf on it.
function landNet(i,j,flat){const x=i*24/LANDQ,z=j*24/LANDQ,X=x/24,Z=z/24,a=Math.floor(X-.01),b=Math.floor(Z-.01),c=Math.floor(X+.01),d=Math.floor(Z+.01),inn=landRk(a,b)&&landRk(c,b)&&landRk(a,d)&&landRk(c,d);let h=landZ(x,z);
 const r1=hash(i*7+3,j*13+1),r2=hash(i*11+5,j*5+9),r3=hash(i*3+8,j*17+2);
 if(flat){return[x+(inn?(r1-.5)*4:0),inn?7+r3*13:0,z+(inn?(r2-.5)*4:0)]}
 if(!inn)return[x,h-1.2,z];
 const wv=7*Math.sin(x*.031+z*.017)+4*Math.sin(x*.083-z*.05),q=17,k=(h+wv)/q,f=Math.floor(k),t=k-f;h=(f+landEase((t-.28)/.44))*q-wv;h+=(r3-.5)*4.5+1.5;
 return[x+(r1-.5)*4.4,h,z+(r2-.5)*4.4]}
function landFacet(M,A,B,C){const e=b3sub(B,A),f=b3sub(C,A),n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],l=Math.hypot(...n)||1,ny=Math.abs(n[1])/l,P=[A,B,C],o=M.c0,turf=ny>.76,side=Math.abs(n[0])>Math.abs(n[2]);
 const w=P.map(p=>turf?[p[0]+o[0]+4096,p[2]+o[1]]:[(side?p[2]+o[1]:p[0]+o[0])+4096,p[1]+512]),s=n[1]<0?-1:1,ref=P[0].map((v,i)=>v-n[i]/l*s*30);b3Face(M,turf?'ld_turf':'ld_rock',P,w,64,64,{ref,ol:false})}
// a stone that came down: six sides, no two the same
function landStone(M,x,h,z,r,t,R){const g=[[1,0],[1.08,.42],[.68,.9]].map(([k,y])=>[...Array(6)].map((_,i)=>{const a=(i+.5*R()*.8)*Math.PI/3,q=r*k*(.8+R()*.4);return[x+Math.cos(a)*q,h+t*y*(.9+R()*.2),z+Math.sin(a)*q]})),top=[x+(R()-.5)*r*.4,h+t*1.04,z+(R()-.5)*r*.4];
 for(let i=0;i<6;i++){const j=(i+1)%6;for(let k=0;k<2;k++){landFacet(M,g[k][i],g[k][j],g[k+1][j]);landFacet(M,g[k][i],g[k+1][j],g[k+1][i])}landFacet(M,g[2][i],g[2][j],top)}}
ktMore({crag:{n:'Rock',g:'Stone & old',flat:1,f(M,{v}){const C=LND.C&&LND.C[parseInt(v)];if(!C)return;const flat=/^\d+f/.test(v),R=rng(C.x*131+C.y*17+5),ox=C.ox,oz=C.oy*2,Q=LANDQ;M.ref=[0,0,0];M.c0=[ox,oz];M.foot=-60;
 const at=(i,j)=>{const p=landNet(i,j,flat);return[p[0]-ox,p[1],p[2]-oz]};
 for(let j=C.y*Q;j<C.y*Q+Q;j++)for(let i=C.x*Q;i<(C.x+C.n)*Q;i++){const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);if((i+j)&1){landFacet(M,a,b,c);landFacet(M,a,c,d)}else{landFacet(M,a,b,d);landFacet(M,b,c,d)}}
 if(!flat)for(let t=0;t<C.n;t++){if(R()>.34)continue;const X=(C.x+t)*24+5+R()*14,Zz=C.y*24+20+R()*7;if(landRk(C.x+t,C.y+1))continue;const r=3+R()*5;landStone(M,X-ox,landZ(X,Zz)-1.5,Zz-oz,r,r*(1+R()*.6),R)}}}});
function landProps(){LND.C=null;if(!cur.land)return;const C=LND.C=[],on=landReady()?'':'f';for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(ter[y][x]==='rock'){let n=1;while(n<4&&x+n<MW&&ter[y][x+n]==='rock')n++;const i=C.length,ox=x*TW+n*12,oy=y*TH+TH-1;C.push({x,y,n,ox,oy});
   props.push({img:()=>C3.active?S.pile:ktPic('p','crag',{v:i+'f'})||S.pile,kind:'crag',x:ox,y:oy,tx:x+(n>>1),ty:y,fy:y+.3,ph:0,pid:'crag'+i,solid:0,big:1,up:0,m3o:{v:i+(on||'h')+'|'+cur.id},m3k:'crag'});x+=n-1}}
// ---------- high ground covers what stands behind it ----------
// The ground goes down before anything stands on it. Where a bank falls away from the lens, the top of it has to be laid again in
// front of whoever is at its foot. Which tiles those are is worked out once for each of the four sides.
function landHides(){const q=trnQ(),key=cur.id+q;if(LND.hk===key&&LND.hh)return LND.hh;const[dx,dy]=[[0,-1],[-1,0],[0,1],[1,0]][q],R=[];
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]===4&&!bldgs.length)continue;const h=landAt(x+.5,y+.5);let hit=false;for(let d=1;d<5&&!hit;d++){const a=x+dx*d,b=y+dy*d;if(!inb(a,b))break;const g=landAt(a+.5,b+.5);if(h-g>d*13.9+3)hit=true}if(hit)R.push([x,y])}LND.hk=key;return LND.hh=R}
function landPatch(x,y){const l=GX.L.G,P=landPts();if(!l||x<P.x0||x>=P.x1||y<P.y0||y>=P.y1)return;const w=P.x1-P.x0+1,i=(y-P.y0)*w+x-P.x0,j=i+w,{X,Y,Z}=P;if(Z[i]<.03||Z[i+1]<.03||Z[j]<.03||Z[j+1]<.03)return;gxBatch(l.tex,'source-over',false);if(gxI>=GXN)gxFlush();
  const V=(o,i,x,y)=>gxV(o,X[i],Y[i],Z[i],(x*TW-C3.bx)/l.w,1-(y*TH-C3.by)/l.h,0xffffffff),o=gxI*4*GXST;V(o,i,x,y);V(o+GXST,i+1,x+1,y);V(o+GXST*2,j+1,x+1,y+1);V(o+GXST*3,j,x,y+1);gxI++}
function landCover(L,x0,y0,x1,y1){for(const[x,y]of landHides()){if(x<x0||x>x1||y<y0||y>y1)continue;L.push([y*TH+1,()=>landPatch(x,y),undefined,undefined,()=>{const P=landPts();if(x<P.x0||x>=P.x1||y<P.y0||y>=P.y1)return null;const w=P.x1-P.x0+1,i=(y-P.y0)*w+x-P.x0,j=i+w,X=[P.X[i],P.X[i+1],P.X[j],P.X[j+1]],Y=[P.Y[i],P.Y[i+1],P.Y[j],P.Y[j+1]],a=Math.min(...X),b=Math.min(...Y);return[a,b,Math.max(...X)-a,Math.max(...Y)-b]},,[TX(x),y*TH+TH/2,-TH/2+1]])}}
