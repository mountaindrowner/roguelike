// ================= THE HALL OF PATHS: choosing how he starts =================
// Behind the title's stone wall is a hall. Four stained-glass windows, one for each path, and at the foot of each a hero, in stone.
// Choose one: its window lights, the colour runs over the carving and the floor, and the statue wakes.
// Nothing here scrolls. The hall takes whatever height the tablet of words leaves it; where four windows do not fit side by side
// (a phone held upright) the view stands in front of one and slides along the hall to the next.
// The stone is a height field, lit once when the size changes; each frame only lays pictures over each other.
const PTH={on:false,t:0,sel:-1,built:false,a:[0,0,0,0],w:[0,0,0,0],atk:[-9,-9,-9,-9],idle:[0,0,0,0],hover:-1,parts:[],go:0,cam:0,drag:0,hand:0,hv:0};
// what the glass is made of: field, rays, border, the light it throws; and the few words each path needs
const PTHJ={
  fighter:{fld:[[168,26,38],[204,46,42],[138,18,46]],ray:[[246,176,58],[255,214,104],[226,128,38]],brd:[[44,78,168],[246,186,64]],lit:[255,128,72],mark:embCh('counter'),
    ab:{bash:'Shove a foe two tiles. A wall makes it worse.',whirl:'Hits all eight tiles around you, and throws them back.',charge:'Rush five tiles into the first foe.'},pas:'When a slow blow misses you, your next hit is a crit.',arm:'any armour'},
  ranger:{fld:[[18,112,66],[38,148,76],[12,86,72]],ray:[[162,214,92],[214,232,124],[108,180,84]],brd:[[232,160,54],[30,120,130]],lit:[140,238,128],mark:embCh('keeneye'),
    ab:{shoot:'One slow, careful arrow. Seven tiles.',pierce:'Goes through everything in the line.',vault:'Leap over anything. Leave a snare behind.'},pas:'Stand still, and your arrows hit harder.',arm:'light or medium armour'},
  rogue:{fld:[[80,38,138],[112,58,176],[58,26,108]],ray:[[176,120,228],[214,170,248],[136,84,200]],brd:[[206,58,116],[84,74,188]],lit:[198,134,255],mark:embCh('cutthroat'),
    ab:{step:'Vanish. Appear behind them. Stab.',smoke:'Nobody outside the smoke can see you in it.',caltrops:'Five tiles nobody wants to walk on.'},pas:'Double damage to the stunned, the blind and the alone.',arm:'light armour'},
  tiefling:{fld:[[22,58,158],[36,92,204],[18,40,124]],ray:[[92,200,244],[164,232,255],[58,146,228]],brd:[[240,186,72],[118,58,182]],lit:[112,182,255],mark:embCh('farsight'),
    ab:{blast:'A bolt that knocks them back.',hex:'A cursed foe takes half as much again, from everything.',swap:'Trade places with anything. It arrives burning.'},pas:'Every kill heals you a little.',arm:'robes or light armour'}};
const PTHN=['Wren','Tamsin','Rook','Ash','Briar','Sable','Fen','Corin'];
const pthMix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),pthCv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c};

// ---------- the glass ----------
// how far inside a pointed arch a point is: half width w, springing at y=sp, foot at y=ft. Negative outside.
const pthArch=(x,y,w,sp,ft)=>{const r=w*1.4,ax=Math.abs(x),d=y>=sp?w-ax:r-Math.hypot(ax+r-w,sp-y);return Math.min(d,ft-y)};
// the sign in the middle of each window. u,v: from its centre, -1..1. Returns [pane, colour] or nothing.
function pthSign(j,u,v){const au=Math.abs(u),W=[238,240,250],W2=[186,198,220],G=[255,206,84],G2=[222,150,44];
  if(j==='fighter'){// a sword, point up, on a quartered shield
    if(au<.085&&v>-.86&&v<.3&&(v>-.7||au<(v+.86)*.55))return[u<0?1:2,u<0?W:W2];if(Math.abs(v-.36)<.075&&au<.34)return[3,G];if(au<.07&&v>.4&&v<.68)return[4,[120,52,36]];if(Math.hypot(u,v-.74)<.11)return[5,G];
    const sw=v<.05?.62:.62*Math.sqrt(Math.max(0,1-Math.pow((v-.05)/.82,2)));if(v>-.56&&au<sw){const q=(u<0)!==(v<.02);if(au>sw-.1||v<-.47)return[6,G2];return[q?7:8,q?[196,34,44]:[44,84,184]]}}
  if(j==='ranger'){// a bow drawn at the sky, and an arrow
    if(au<.05&&v>-.62&&v<.62)return[1,[214,168,104]];if(v>-.92&&v<=-.6&&au<(v+.92)*.62)return[2,W];if(v>.5&&v<.84&&au<.2&&au>Math.abs(v-.66)*.4-.02)return[u<0?3:4,[236,84,60]];
    const r=Math.hypot(u,v-.32);if(r>.72&&r<.87&&v<.2)return[u<0?5:6,[196,120,48]];if(v>=.1&&v<.6&&Math.abs(au-(.76-(v-.14)*1.7))<.05)return[7,W2];
    if(Math.hypot(au-.36,(v+.18)*1.5)<.17)return[u<0?8:9,[84,196,92]]}
  if(j==='rogue'){// two knives crossed under a thin moon
    for(const s of[1,-1]){const c=Math.cos(.62),n=Math.sin(.62)*s,p=u*c-(v-.18)*n,q=u*n+(v-.18)*c,ap=Math.abs(p);if(ap<.085&&q>-.86&&q<.26&&(q>-.66||ap<(q+.86)*.45))return[s>0?1:2,s>0?W:W2];if(Math.abs(q-.31)<.06&&ap<.22)return[s>0?3:4,G];if(ap<.065&&q>.36&&q<.66)return[s>0?5:6,[150,40,70]]}
    if(Math.hypot(u,v+.5)<.34&&Math.hypot(u-.13,v+.58)>.3)return[7,[250,240,206]]}
  if(j==='tiefling'){// a staff, and the star it holds
    const y=v+.34,r=Math.hypot(u,y);if(r<.15)return[1,[255,250,226]];if(au<.055&&v>-.1&&v<.92)return[2,[176,112,58]];if(v>-.12&&v<.06&&Math.abs(au-.2-(v+.12)*-.9)<.06)return[3,G2];
    const a=Math.atan2(u,-y),k=Math.round(a/(Math.PI/4)),da=Math.abs(a-k*Math.PI/4),L=k%2?.4:.62;if(r<L&&da*r<.13*(1-r/L)+.012)return[10+((k+8)%8),k%2?[255,196,84]:[255,232,150]]}
  return null}
function pthGlass(j,w,h,sp,ey,e){const J=PTHJ[j],h1=SKD.h1,W=w*2+1,id=new Int32Array(W*h).fill(-1),col=new Array(W*h),BW=Math.max(3,Math.round(w*.13));
  for(let y=0;y<h;y++)for(let x=0;x<W;x++){const X=x-w,d=pthArch(X,y,w,sp,h),i=y*W+x;if(d<=0)continue;let n,c;
    if(d<BW){const k=y>=sp?Math.floor((y-sp)/8):-1-Math.floor(Math.atan2(sp-y,Math.abs(X)+w*.4)/(8/(w*1.4)));n=200+(k+60)*2+(X<0?0:1);c=J.brd[(k+400+(X<0?0:1))%2]}
    else if(d<BW+1)n=-2;
    else{const u=X/e,v=(y-ey)/e,s=pthSign(j,u,v),r=Math.hypot(u,v);
      if(s){n=s[0];c=s[1]}
      else if(r<1){const few=e<30,a=(Math.atan2(u,-v)/Math.PI+1)*(few?4:8)+.5;if(r>.88&&!few){const k=Math.floor(a*1.5);n=160+k;c=k%2?J.brd[1]:J.ray[1]}else{const k=Math.floor(a)%(few?8:16);n=100+k+(r<.52&&!few?20:0);c=J.ray[(k+(r<.52&&!few?1:0))%3];if(few)c=pthMix(c,J.fld[2],.45);if(k%2)c=pthMix(c,J.fld[1],.35)}}
      else{const q=9,a=Math.floor((X+y*.72)/q),b=Math.floor((X-y*.72+900)/q);n=1000+(a+300)*400+b;c=J.fld[Math.floor(h1(a,b)*3)];if(h1(a*3,b*5)<.1)c=J.ray[0]}}
    id[i]=n;col[i]=c}
  // lead runs wherever one pane meets another
  const on=pthCv(W,h),off=pthCv(W,h),G=on.getContext('2d'),F=off.getContext('2d'),A=G.createImageData(W,h),B=F.createImageData(W,h);let R=new Float32Array(W*h*3);
  for(let y=0;y<h;y++)for(let x=0;x<W;x++){const i=y*W+x,n=id[i];if(n===-1)continue;const lead=n===-2||(x<W-1&&id[i+1]!==n&&id[i+1]!==-1)||(y<h-1&&id[i+W]!==n&&id[i+W]!==-1);let c=[14,12,18],o=[8,8,12];
    if(!lead){const k=.82+.3*h1(n,7)+(SKD.fbm(x*.22,y*.22)-.5)*.42,hi=(y>0&&id[i-W]!==n)||(x>0&&id[i-1]!==n)?1.16:1;c=col[i].map(v=>Math.min(255,v*k*hi*(1.12-.25*y/h)));o=col[i].map((v,q)=>v*k*.2+[5,7,15][q]);R[i*3]=c[0];R[i*3+1]=c[1];R[i*3+2]=c[2]}
    A.data.set([...c,255],i*4);B.data.set([...o,255],i*4)}
  G.putImageData(A,0,0);F.putImageData(B,0,0);
  // its glow: the same picture, melted
  const gl=pthCv(W+48,h+48),q=gl.getContext('2d'),sm=pthCv((W+48)/6,(h+48)/6),z=sm.getContext('2d');z.imageSmoothingEnabled=true;z.drawImage(on,4,4,W/6,h/6);q.imageSmoothingEnabled=true;q.filter='blur(5px)';q.drawImage(sm,0,0,gl.width,gl.height);q.filter='none';
  return{on,off,gl,W,h,R}}

// ---------- the carving ----------
const PTHM=[[IN_RAMP.wall[0],IN_RAMP.wall[1],[.5,.52,.6]],[IN_RAMP.stone[0],IN_RAMP.stone[1],[.82,.8,.8]],[IN_RAMP.gold[1],IN_RAMP.gold[1],[1.25,1,.6]],[IN_RAMP.cav[0],IN_RAMP.cav[1],[.2,.2,.25]],
  [['#08070d','#0e0c16','#151220','#1d192b','#272238','#332d48','#443d5c','#5a5276'],['#0a0608','#160c0c','#241410','#341e16','#4a2c1c','#643e26','#805432','#a07044'],[.6,.55,.66]],// tablet
  [['#0a0a10','#12121b','#1b1b27','#262633','#333342','#444454','#5a5a6c','#747488'],['#0c0807','#1a110d','#2a1c14','#3e2a1c','#563c28','#705036','#8e6a48','#b08a60'],[.9,.88,.92]],// pale floor
  [['#040408','#08080e','#0d0d15','#13131d','#1b1b27','#262634','#343444','#48485a'],['#060404','#0e0908','#18100c','#241812','#34231a','#483224','#5e4430','#7a5a40'],[.5,.5,.56]]].map(([a,b,c])=>[a.map(SKD.hex),b.map(SKD.hex),c]);// dark floor
function pthField(W,H){return{W,H,HT:new Float32Array(W*H),MT:new Int8Array(W*H).fill(-1)}}
const pthPut=(f,x,y,h,m,max)=>{x|=0;y|=0;if(x<0||y<0||x>=f.W||y>=f.H)return;const i=y*f.W+x;if(max&&f.MT[i]>=0&&f.HT[i]>h)return;f.HT[i]=h;f.MT[i]=m};
// slope, hollows, and what a low light from the upper left does with them. lamps: [x,y,z,reach,strength] warm
function pthLight(f,lamps,amb,moon){const{W,H,HT,MT}=f,N=W*H,NX=f.NX=new Float32Array(N),NY=f.NY=new Float32Array(N),NZ=f.NZ=new Float32Array(N),AO=f.AO=new Float32Array(N),c=pthCv(W,H),g=c.getContext('2d'),I=g.createImageData(W,H),D=I.data,L=IN_LM,ll=Math.hypot(L[0],L[1]),B=SKD.BAY;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,h=HT[i],m=MT[i];const hl=x>0?HT[i-1]:h,hr=x<W-1?HT[i+1]:h,hu=y>0?HT[i-W]:h,hd=y<H-1?HT[i+W]:h,nx=Math.max(-2.5,Math.min(2.5,(hl-hr)*.5)),ny=Math.max(-2.5,Math.min(2.5,(hu-hd)*.5)),l=Math.hypot(nx,ny,1);NX[i]=nx/l;NY[i]=ny/l;NZ[i]=1/l;
    let oc=0;for(const[a,b]of[[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]]){const xx=x+a,yy=y+b;if(xx>=0&&yy>=0&&xx<W&&yy<H)oc+=Math.max(0,HT[yy*W+xx]-h)}const ao=AO[i]=1-Math.min(.78,oc/32);if(m<0)continue;
    let s=1;for(let k=1;k<16;k++){const xx=Math.round(x+L[0]/ll*k),yy=Math.round(y+L[1]/ll*k);if(xx<0||yy<0||xx>=W||yy>=H)break;if(HT[yy*W+xx]>h+L[2]/ll*k+.4){s=.2;break}}
    let v=amb*ao*(1-.3*NY[i])+moon*Math.max(0,NX[i]*L[0]+NY[i]*L[1]+NZ[i]*L[2])*s*(.5+.5*ao),wm=0;
    for(const[lx,ly,lz,rd,st]of lamps){const dx=lx-x,dy=ly-y,d2=Math.hypot(dx,dy);if(d2>rd)continue;const dz=lz-h,d=Math.hypot(d2,dz),df=(NX[i]*dx+NY[i]*dy+NZ[i]*dz)/d,a=1-d2/rd;if(df>0)wm+=df*a*a*st*(.5+.5*ao)}
    if(m===2)v*=1.25;const k=Math.max(0,Math.min(7,Math.round((v+wm)*7+(B[y&3][x&3]/16-.5)*.8))),q=PTHM[m][wm>v*.8&&wm>.05?1:0][k];D[i*4]=q[0];D[i*4+1]=q[1];D[i*4+2]=q[2];D[i*4+3]=255}
  g.putImageData(I,0,0);f.im=c;return c}
function pthWord(f,str,cx,cy,px,sp,base,m,out){const T=inText(str,px,sp,px>11?.42:.3),d=inBevel(T.m,T.w,T.h,px>11?3:1),ox=Math.round(cx-(T.x0+T.x1)/2),oy=Math.round(cy-(T.y0+T.y1)/2);
  for(let y=0;y<T.h;y++)for(let x=0;x<T.w;x++){const j=y*T.w+x;if(T.m[j]){pthPut(f,ox+x,oy+y,base+d[j]*1.2,m);if(out)out(ox+x,oy+y)}}return{x0:ox+T.x0,x1:ox+T.x1}}
// a small gold flower of n petals, or a boss
function pthBoss(f,cx,cy,r,h,n){for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y);if(d>r+.3)continue;const a=Math.atan2(y,x),p=n?.62+.38*Math.abs(Math.cos(a*n/2)):1;if(d>r*p+.2)continue;pthPut(f,cx+x,cy+y,h+(d<r*.3?2.2:1.8*Math.sqrt(Math.max(0,1-Math.pow(d/(r*p+.4),2)))),2,1)}}

function pthBuild(){const I=PTH,iw=innerWidth,ih=innerHeight,cv=I.cv,fit=top=>Math.max(2,Math.round(Math.min(top/158,iw/(iw>ih?370:iw<600?125:185)))),at=()=>$('createBox').getBoundingClientRect(),st=S=>$('create').style.setProperty('--s',S+'px');
  // the size of a pixel follows the room left over the tablet, and the tablet's frame follows the size of a pixel
  st(fit(ih*.78));const S=I.S=fit(at().top);st(S);const box=at(),W=I.W=Math.ceil(iw/S),H=I.H=Math.ceil(ih/S),hS=I.hS=Math.floor(box.top/S);
  cv.width=W;cv.height=H;cv.style.width=W*S+'px';cv.style.height=H*S+'px';const h1=SKD.h1,fbm=SKD.fbm;
  const pan=I.pan=W<270,FR=I.FR=hS<130?18:24,floorY=hS-Math.round(hS*.1),pedH=hS<130?11:13,feet=I.feet=floorY-pedH,wt=FR+8,wb=feet-6,winH=wb-wt;
  let P=pan?Math.min(Math.round(W*.64),Math.round(winH*.95)):Math.min(Math.floor((W-6)/4),Math.round(winH*1.02));const w=Math.round(Math.min(P-(pan?24:22),winH*.66)/2),sp=Math.round(w*Math.sqrt(1.96-.16)),e=w-Math.max(3,Math.round(w*.13))-2;I.P=P;I.hw=w;
  const x0=pan?Math.round(W/2):Math.round((W-4*P)/2),WW=pan?W+4*P:W,f=pthField(WW,H);I.cx=[0,1,2,3].map(k=>Math.round(x0+P*(k+.5)));
  const{HT,MT}=f;
  // dressed stone
  const CH=11;for(let y=0;y<H;y++){const row=Math.floor(y/CH),ry=y-row*CH,off=(row%2)*12+h1(row,7)*7;for(let x=0;x<WW;x++){const i=y*WW+x,u=x+off,bx=Math.floor(u/24),lx=u-bx*24,de=Math.min(lx,23-lx,ry,CH-1-ry);
    HT[i]=de<1?-1.4:1.1*fbm(x*.14,y*.14)+(h1(bx,row)<.16?.8:0)-(de<2?.6*(2-de):0);MT[i]=0}}
  // the string course the arches spring from, with a gold bead
  const spY=wt+sp;for(let x=0;x<WW;x++){for(let k=-3;k<=2;k++)pthPut(f,x,spY+k,k===-3||k===2?1.5:3.2,1);pthPut(f,x,spY,x%3?3.6:2.6,2)}
  // columns between the windows: fluted, ringed with gold, a carved leaf capital; from it a rib runs up to the cornice
  const cw=Math.max(5,Math.min(8,Math.round((P-w*2)*.26))),lamps=[];I.can=[];
  for(let k=pan?-1:0;k<=(pan?5:4);k++){const X=Math.round(x0+P*k);if(X<-12||X>WW+12)continue;
    for(let y=FR;y<floorY;y++)for(let x=-cw;x<=cw;x++){const a=x/(cw+.5),up=y<spY-7;if(up&&Math.abs(x)>cw*.55)continue;const q=up?x/(cw*.55+.5):a;pthPut(f,X+x,y,(up?3:4)+5*Math.sqrt(Math.max(0,1-q*q))-(!up&&(x+cw)%3===1?.9:0),1)}
    const cap=(y,ww,h,m)=>{for(let x=-ww;x<=ww;x++)pthPut(f,X+x,y,h-Math.pow(x/(ww+1),2)*3,m)};
    for(let j=0;j<9;j++)for(let x=-cw-3;x<=cw+3;x++){const wd=cw+(8-j)*.42,ax=Math.abs(x);if(ax<=wd)pthPut(f,X+x,spY-6+j,10-j*.2-(ax/wd)*(ax/wd)*2+1.6*Math.abs(Math.sin(x*1.05+(j>4?1.2:0)))-(j===4?1.5:0),j<8?1:2)}
    cap(spY-8,cw+4,12.5,1);cap(spY-7,cw+4,12,2);cap(spY-9,cw+3,11,1);
    for(const y of[spY+6,Math.round((spY+floorY)/2)+9]){cap(y-1,cw+1,10,2);cap(y,cw+2,11.5,2);cap(y+1,cw+1,10,2)}
    for(let j=0;j<8;j++)cap(floorY-1-j,cw+(j<3?4:j<5?3:j<7?2:1),j===3||j===6?9:12,j===4?2:1);
    // a candle on an iron bracket
    const ly=Math.round((spY+floorY)/2)-4;for(let x=-4;x<=4;x++)pthPut(f,X+x,ly+5,14-Math.abs(x)*.3,2);for(let y=0;y<4;y++)for(let x=-1;x<=1;x++)pthPut(f,X+x,ly+6+y,13-y,2);for(const s of[-3,0,3])for(let y=s?1:-2;y<5;y++)for(let x=0;x<2;x++)pthPut(f,X+s+x-(s>0?1:0),ly+y,15,1);
    for(const s of[-3,0,3])I.can.push([X+s+(s>0?0:.5),ly+(s?0:-3),k*3+s]);lamps.push([X,ly-3,19,P*.62,.95])}
  // each window: a deep reveal, a bead of gold, a hollow, a twisted gold rope, a roll of stone; leaves climbing the arch and a flower on the point
  I.glass=STARTERS.map(j=>pthGlass(j,w,winH,sp,Math.round(Math.min(winH-31-e*.55,Math.max(sp-1,winH-31-e*1.2))),e));
  I.cx.forEach((X,k)=>{const o=9;for(let y=wt-14;y<=wb+4;y++)for(let x=-w-o;x<=w+o;x++){const d=pthArch(x,y-wt,w,sp,winH+3);if(d<-o)continue;let h,m=1;const al=y-wt>=sp?y:Math.atan2(sp-(y-wt),Math.abs(x)+w*.4)*w*1.4;
      if(d>0){h=-3;m=3}else if(d>-1.2){h=5;m=2}else if(d>-3){h=1.5+(-d-1.2)*.8}else if(d>-5.2){h=5+1.3*Math.sin(al*1.25+d*1.2);m=2}else if(d>-6){h=2.4}else h=3+2.4*Math.sqrt(Math.max(0,1-Math.pow((d+7.5)/1.6,2)));
      pthPut(f,X+x,y,h,m)}
    const r=w*1.4;for(let q=1;q<6;q++){const a=q/6*Math.acos((r-w)/r),px=Math.cos(a)*(r+9.5)-(r-w),py=wt+sp-Math.sin(a)*(r+9.5);if(px>2&&py>FR+1)for(const s of[-1,1])pthBoss(f,Math.round(X+s*px),Math.round(py),2,5,0)}
    if(wt-9>FR-3)pthBoss(f,X,wt-8,4,7,4);
    // the sill and the pedestal, with the path's name cut in it
    for(let y=0;y<4;y++)for(let x=-w-8;x<=w+8;x++)pthPut(f,X+x,wb+y,6+y*1.2-(y===3?2:0),y===1?2:1)});
  // gold roundels over the columns; the middle one is a clock, and its hand turns to the path you choose
  I.rx=x0+P*2;I.ry=0;for(let k=pan?0:0;k<=4;k++){const X=Math.round(x0+P*k),ro=Math.min(k===2?11:8,Math.floor(P/2-w*.42)-3,Math.floor((spY-FR-10)/2)-1),Y=FR+ro+5;if(ro<5||X<-ro)continue;if(k===2){I.ry=Y;I.rr=ro}
    for(let y=-ro-2;y<=ro+2;y++)for(let x=-ro-2;x<=ro+2;x++){const d=Math.hypot(x,y),a=Math.atan2(y,x);if(d>ro+1.4)continue;let h=6,m=1;
      if(d>ro-1.6){h=11;m=2}else if(k===2){h=7;if(d>ro-4&&Math.abs(Math.sin(a*6))<.3){h=9;m=2}}else{h=7+2*Math.abs(Math.cos(a*(k%2?3:4)))*(1-d/ro);m=Math.abs(Math.cos(a*(k%2?3:4)))>.55&&d<ro-2?2:1;if(d<1.6){h=11;m=2}}pthPut(f,X+x,Y+y,h,m)}}
  // the floor: dark and pale marble, running away from you
  const vp=floorY-Math.max(26,hS*.2);for(let y=floorY;y<H;y++){const z=(H-vp)/(y-vp),row=Math.floor(z*5.2);for(let x=0;x<WW;x++){const i=y*WW+x,u=(x-(pan?I.cx[0]:WW/2))*z/22,c=Math.floor(u),fu=u-c,edge=fu<.05*z||z*5.2-row<.08;HT[i]=edge?-.5:fbm(x*.09,y*.2)*.7;MT[i]=(c+row)&1?5:6}}
  I.nm=[];I.cx.forEach((X,k)=>{const pw=Math.min(P/2-5,w+3);for(let y=0;y<pedH+3;y++){const lip=y<3||y>pedH-2,ww=pw+(lip?2:0);for(let x=-ww;x<=ww;x++)pthPut(f,X+x,feet+y,(lip?17:14)-(y===2||y===pedH-1?2.2:0)-(Math.abs(x)>ww-1?1.6:0)-(y===0?2:0)+fbm(x*.3+k*9,y*.3)*.5,y===1?2:1)}
    const n=pthCv(P,pedH+4),g=n.getContext('2d');g.fillStyle='#ffe49a';pthWord(f,JOBS[STARTERS[k]].n.toUpperCase(),X,feet+pedH/2+1.2,8,1,14.5,1,(x,y)=>g.fillRect(x-X+(P>>1),y-feet,1,1));I.nm.push(n)});
  pthLight(f,lamps,.13,.36);I.wall=f.im;
  // dark glass, set in
  {const g=f.im.getContext('2d');I.cx.forEach((X,k)=>g.drawImage(I.glass[k].off,X-w,wt))}I.wt=wt;
  // what each window does to the stone around it when it lights: its colour, by the slope of every pixel; and its picture thrown on the floor
  I.lit=I.cx.map((X,k)=>{const J=PTHJ[STARTERS[k]],G=I.glass[k],R=Math.round(P*1.15),wd=R*2,c=pthCv(wd,H),g=c.getContext('2d'),Q=g.createImageData(wd,H),D=Q.data,ly=wt+winH*.55,B=SKD.BAY,reach=Math.max(R,winH*.8);
    for(let y=FR;y<H;y++)for(let x=0;x<wd;x++){const xx=X-R+x;if(xx<0||xx>=WW)continue;const i=y*WW+xx,j=(y*wd+x)*4,m=MT[i],al=PTHM[m][2];let r=0,gg=0,b=0;
      if(m>=5){const t=(y-floorY)/Math.max(12,H-floorY),u=Math.round((xx-X)/(1+t*.9)+w),v=Math.round(winH*(1-t*1.05)-2);if(t<1&&u>=0&&u<G.W&&v>=0&&v<winH){const q=(v*G.W+u)*3,s=.62*(1-t)*al[0];r=G.R[q]*s;gg=G.R[q+1]*s;b=G.R[q+2]*s}const s2=.2*Math.max(0,1-Math.abs(xx-X)/R)*(1-t)*al[0];r+=J.lit[0]*s2;gg+=J.lit[1]*s2;b+=J.lit[2]*s2}
      else{const dx=X-xx,dy=ly-y,dz=30-HT[i],d2=Math.hypot(dx,dy*.8);if(d2<reach){const d=Math.hypot(dx,dy,dz),df=Math.max(0,(f.NX[i]*dx+f.NY[i]*dy+f.NZ[i]*dz)/d),a=1-d2/reach;let s=df*a*Math.sqrt(a)*1.25*(.4+.6*f.AO[i]);if(m===2)s+=Math.pow(df,6)*a*.7;s*=1.25;s=Math.max(0,Math.round(s*12+(B[y&3][x&3]/16-.5)*.9))/12;r=J.lit[0]*al[0]*s;gg=J.lit[1]*al[1]*s;b=J.lit[2]*al[2]*s}}
      D[j]=r;D[j+1]=gg;D[j+2]=b;D[j+3]=255}
    g.putImageData(Q,0,0);return{c,x:X-R}});
  // the beam: streaks falling from the glass towards you
  I.beam=I.cx.map((X,k)=>{const L=PTHJ[STARTERS[k]].lit,bw=w*2+44,bh=hS-wt+6,c=pthCv(bw,bh),g=c.getContext('2d'),Q=g.createImageData(bw,bh);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const t=y/bh,hw=w*.8+t*22,u=(x-bw/2-t*10)/hw;if(Math.abs(u)>1)continue;const s=(.35+.65*fbm(u*5+k*7,1.5))*(1-u*u)*Math.min(1,t*5)*(1-t*t*.7)*.5;const j=(y*bw+x)*4;Q.data[j]=L[0];Q.data[j+1]=L[1];Q.data[j+2]=L[2];Q.data[j+3]=s*120}g.putImageData(Q,0,0);return c});
  // the cornice and the words over the door: fixed to the view, not the wall
  {const c=pthField(W,FR+2),wide=q=>{const T=inText('CHOOSE YOUR PATH',q,q>10?2:1);return T.x1-T.x0};let tf=FR>20?12:9;while(tf>7&&wide(tf)>W-(pan?10:120))tf--;for(let y=0;y<FR+2;y++)for(let x=0;x<W;x++){let h=9,m=1;if(y<2)h=11;else if(y===2){h=10;m=2}else if(y>FR-6){const k=y-(FR-6);h=k<1?12:k<5?12-k*.9+(x%6<4?1.8*Math.sin((x%6+.5)/4*Math.PI):-2):7;if(k===0||k===5){m=2;h=k?8:12.5}}else h=8+fbm(x*.2,y*.3)*.7;pthPut(c,x,y,h,m)}
    const b=pthWord(c,'CHOOSE YOUR PATH',W/2,(FR-3)/2+1,tf,tf>10?2:1,9,2);for(const s of[-1,1]){const ex=s<0?b.x0:b.x1;for(let q=0;q<3;q++){const X=ex+s*(9+q*9);if(X>6&&X<W-6)pthBoss(c,X,Math.round((FR-3)/2)+1,q===0?3:2,8,q===0?4:0)}for(let x=ex+s*34;x>4&&x<W-4;x+=s){pthPut(c,x,(FR-3)/2,10,2);if(x%2)pthPut(c,x,(FR-3)/2+1,9,2)}}
    I.corn=pthLight(c,[[W*.5,FR+20,22,W*.6,.5]],.2,.62)}
  pthTablet(box);I.cam=I.camT=pan?I.cx[Math.max(0,I.sel)]-W/2:0;pthDom();I.key=iw+'x'+ih;$('create').style.setProperty('--k',ih>960&&iw>ih?Math.floor(ih/480):1);I.built=true}
// the tablet the words are cut for: dark slate in a gilt frame, leaves at the corners, and at its crown a stone that takes the colour of the path
function pthTablet(b){const I=PTH,S=I.S,cr=9,x0=Math.floor(b.left/S),y0=Math.floor(b.top/S),w=Math.ceil(b.width/S),h=Math.ceil(b.height/S),f=pthField(w,h+cr),c=w>>1,fbm=SKD.fbm;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const cx=Math.min(x,w-1-x),cy=Math.min(y,h-1-y),d=cx<6&&cy<6?Math.hypot(6-cx,6-cy)<4?-1:Math.min(Math.hypot(6-cx,6-cy)-4,Math.min(cx,cy)+2):Math.min(cx,cy);if(d<0)continue;let q=3+fbm(x*.08,y*.12)*.9,m=4;
    if(d<1){q=6;m=1}else if(d<2.3){q=9;m=2}else if(d<3.4){q=5;m=1}else if(d<4.4){const t=(cy<cx?x:y)%4;q=t<3?7.4:5.6;m=2}else if(d<5){q=2;m=4}pthPut(f,x,y+cr,q,m)}
  // corner leaves
  for(const[sx,sy]of[[0,0],[1,0],[0,1],[1,1]]){const X=sx?w-6:5,Y=(sy?h-6:5)+cr;pthBoss(f,X,Y,4,9,4);const q0=w<170?1.4:1;for(let y=0;y<13;y++)for(let x=0;x<13;x++){const d=Math.hypot(x,y)*q0,a=Math.atan2(y,x)/(Math.PI/2);if(d>11.4)continue;pthPut(f,X+(sx?-x:x),Y+(sy?-y:y),d>10?8.5:d>9?4:d>4.5?5+2*Math.abs(Math.cos(a*Math.PI*2.5)):5,d>10||(d>4.5&&d<=9&&Math.abs(Math.cos(a*Math.PI*2.5))>.6)?2:4)}
    pthBoss(f,X,Y,4,9,4)}
  // the crown: a scroll either side of the stone
  for(const s of[-1,1])for(let k=0;k<30;k++){const X=c+s*(7+k*.95),Y=cr-1-Math.sin(Math.min(1,k/20)*Math.PI)*3.4+k*.06;for(const o of[0,1])pthPut(f,X,Y+o,11-k*.1,2);if(k%7===3){pthPut(f,X,Y-1,12,2);pthPut(f,X+s,Y-2,11,2);pthPut(f,X,Y-2,11,2)}}
  for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){const d=Math.abs(x)+Math.abs(y);if(d<=8)pthPut(f,c+x,cr+y,d>6?13:d>5?9:4,d>5?2:3)}
  I.tab=pthLight(f,[[c,-12,26,w*.6,.55]],.24,.62);I.tx=x0;I.ty=y0-cr;I.gx=x0+c;I.gy=y0}

// ---------- every frame ----------
function pthFrame(dt){const I=PTH;if(I.key!==innerWidth+'x'+innerHeight&&document.activeElement!==$('heroName'))I.built=false;if(!I.built)pthBuild();I.t+=dt;const t=I.t,g=I.g,{W,H,hw:w,cx,feet,wt}=I,calm=pthCalm();
  const fl=I.go?Math.min(1,(t-I.go)/.75):0;
  // light and life: each window opens in turn as you come in, then the chosen one stays
  for(let k=0;k<4;k++){const on=k===I.sel&&t>.95,wave=t<1.5?Math.max(0,1-Math.abs(t-.3-k*.17)/.26)*.8:0,to=on?1:Math.max(wave,k===I.hover?.42:.1);I.a[k]+=(to-I.a[k])*Math.min(1,dt*(on?7:8));
    const was=I.w[k];I.w[k]=on?Math.min(1,was+dt/.42):Math.max(0,was-dt/.36);if(on&&was<1&&I.w[k]===1){I.atk[k]=t;I.idle[k]=t+3.5}}
  if(I.pan){const to=cx[I.sel]-W/2+I.drag;I.cam+=(to-I.cam)*Math.min(1,dt*(I.down?30:9))}else I.cam=0;const cam=Math.round(I.cam);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(I.wall,-cam,0);
  for(let k=0;k<4;k++){const X=cx[k]-cam,G=I.glass[k],a=Math.min(1,I.a[k]*(calm?1:1+.05*Math.sin(t*1.9+k)));if(X<-I.P*1.3||X>W+I.P*1.3)continue;
    g.globalAlpha=a;g.drawImage(G.on,X-w,wt);g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a*.95);g.drawImage(I.lit[k].c,I.lit[k].x-cam,0);g.globalAlpha=a*.34;g.drawImage(G.gl,X-w-24,wt-24);g.globalCompositeOperation='source-over';
    g.globalAlpha=Math.max(.38,a);g.drawImage(I.nm[k],X-(I.P>>1),feet)}
  g.globalAlpha=1;
  // candles
  g.globalCompositeOperation='lighter';for(const[x,y,p]of I.can){const X=Math.round(x-cam),fk=calm?.8:.72+.28*SKD.vn(t*7,p*3.1);if(X<-14||X>W+14)continue;const im=pthDot('255,170,80');g.globalAlpha=.36*fk;g.drawImage(im,X-12,y-13,24,24)}g.globalCompositeOperation='source-over';g.globalAlpha=1;
  for(const[x,y,p]of I.can){const X=Math.round(x-cam),h=!calm&&SKD.vn(t*9,p*5.3)>.5?3:2,s=!calm&&SKD.vn(t*6,p*2.7)>.62?1:0;g.fillStyle='#ffb648';g.fillRect(X,y-h+1,1,h);g.fillStyle='#fff2b8';g.fillRect(X,y,1,1);if(h>2){g.fillStyle='#ff8a30';g.fillRect(X+s,y-2,1,1)}}
  // the clock over the middle column: its hand swings round to the one you chose
  if(I.ry){const to=Math.atan2(cx[Math.max(0,I.sel)]-I.rx,feet-18-I.ry);let d=to-I.hand;I.hv+=d*dt*60;I.hv*=Math.pow(.012,dt);I.hand+=I.hv*dt;const X=I.rx-cam,L=I.rr-3;g.fillStyle='#ffe08a';for(let q=-2;q<=L;q++)g.fillRect(Math.round(X+Math.sin(I.hand)*q),Math.round(I.ry+Math.cos(I.hand)*q),1,1);g.fillStyle='#fff6d0';g.fillRect(X,I.ry,1,1)}
  for(let k=0;k<4;k++)pthHero(g,k,cx[k]-cam,feet,t);
  for(let k=0;k<4;k++){const a=I.a[k];if(a<.2)continue;const B=I.beam[k];g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,(a-.15)*(.8+(calm?0:.12*Math.sin(t*.8))));g.drawImage(B,cx[k]-cam-(B.width>>1),wt)}g.globalCompositeOperation='source-over';g.globalAlpha=1;
  // dust in the beam, chips off the stone
  const s=I.sel,L=PTHJ[STARTERS[s]].lit;if(I.parts.filter(p=>!p.v).length<(calm?0:26)&&t>1)I.parts.push({x:cx[s]+(Math.random()-.5)*(w*2+20),y:wt+Math.random()*(feet-wt+8),vx:1+Math.random()*2,vy:1+Math.random()*3,l:3+Math.random()*3,m:6,c:L});
  for(let i=I.parts.length-1;i>=0;i--){const p=I.parts[i];p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.v)p.vy+=150*dt;if(p.l<=0||p.v&&p.y>feet+14){I.parts.splice(i,1);continue}g.globalAlpha=p.v?Math.min(1,p.l*3):Math.min(1,p.l)*.75*(.5+.5*Math.sin(p.l*5));g.fillStyle='rgb('+p.c+')';g.fillRect(Math.round(p.x-cam),Math.round(p.y),1,1)}g.globalAlpha=1;
  // near things: the cornice, shade at the edges, the tablet
  g.drawImage(I.corn,0,0);if(!I.vg){I.vg=pthCv(W,H);const q=I.vg.getContext('2d'),r=q.createRadialGradient(W/2,I.hS*.5,Math.min(W,I.hS)*.45,W/2,I.hS*.5,Math.hypot(W,H)*.62);r.addColorStop(0,'rgba(4,2,10,0)');r.addColorStop(1,'rgba(4,2,10,.8)');q.fillStyle=r;q.fillRect(0,0,W,H)}g.drawImage(I.vg,0,0);
  g.drawImage(I.tab,I.tx,I.ty);
  {const c=I.gem||(I.gem=L.slice());for(let i=0;i<3;i++)c[i]+=(L[i]-c[i])*Math.min(1,dt*6);const pu=calm?.5:.5+.5*Math.sin(t*2.2);for(let y=-5;y<=5;y++){const r=5-Math.abs(y);for(let x=-r;x<=r;x++){const k=(x+y<-2?1.25:x+y>2?.5:.85)*(.85+.2*pu);g.fillStyle='rgb('+c.map(v=>Math.min(255,v*k)|0)+')';g.fillRect(I.gx+x,I.gy+y,1,1)}}g.fillStyle='#fff';g.fillRect(I.gx-2,I.gy-2,1,1);g.globalCompositeOperation='lighter';g.globalAlpha=.35+.2*pu;const im=pthDot(c.map(v=>v|0).join());g.drawImage(im,I.gx-14,I.gy-14,28,28);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  if(t<.5){g.globalAlpha=1-t/.5;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1}
  if(fl){const X=cx[s]-cam,r=8+fl*fl*Math.hypot(W,H),q=g.createRadialGradient(X,wt+30,0,X,wt+30,r);q.addColorStop(0,'rgba(255,255,255,'+Math.min(1,fl*1.6)+')');q.addColorStop(.5,'rgba('+L.map(v=>(v+255)>>1)+','+Math.min(1,fl*1.3)+')');q.addColorStop(1,'rgba('+L+',0)');g.fillStyle=q;g.fillRect(0,0,W,H);if(fl>=1&&!I.gone){I.gone=1;newGame();return}}
  if(I.pan&&I.dom)I.dom.style.transform='translateX('+-cam*I.S+'px)'}
const pthCalm=()=>{try{return PTH.calm==null?(PTH.calm=matchMedia('(prefers-reduced-motion:reduce)').matches):PTH.calm}catch(e){return false}};
const PTHD={};function pthDot(c){if(PTHD[c])return PTHD[c];if(Object.keys(PTHD).length>60)for(const k in PTHD)delete PTHD[k];const o=pthCv(24,24),g=o.getContext('2d'),r=g.createRadialGradient(12,12,0,12,12,12);r.addColorStop(0,'rgba('+c+',.9)');r.addColorStop(.35,'rgba('+c+',.35)');r.addColorStop(1,'rgba('+c+',0)');g.fillStyle=r;g.fillRect(0,0,24,24);return PTHD[c]=o}
// him, four times over: stone until chosen, then alive from the feet up. He shows what he can do, and after that he stands about
function pthHero(g,k,X,Y,t){const I=PTH;if(X<-40||X>I.W+40)return;const C=pxGet(JOB_LOOK[STARTERS[k]]);if(!C)return;const A=C.idle.s?'s':'se',rest=C.idle[A][0],v=I.w[k];let f=rest;
  if(v===1){const ka=Math.floor((t-I.atk[k])*12),at=C.attack&&C.attack[A];if(at&&ka>=0&&ka<at.length)f=at[ka];
    else{const n=C.idle[A].length,q=C.waits.length?C[C.waits[(k+Math.floor(I.idle[k]))%C.waits.length]][A]:null,kw=Math.floor((t-I.idle[k])*8);if(q&&kw>=0&&kw<q.length)f=q[kw];else{if(q&&kw>=q.length)I.idle[k]=t+4+Math.random()*4;f=C.idle[A][Math.floor(t*6)%n]}}}
  const x=Math.round(X-f.width/2),y=Y-(f.height-(f.fp||0))+1,st=stoneOf(rest),cut=Math.round((f.height-(f.fp||0))*(1-v))+(v<1?0:-99),L=PTHJ[STARTERS[k]].lit;
  g.fillStyle='rgba(4,3,10,.5)';g.fillRect(X-9,Y,18,1);g.fillRect(X-7,Y+1,14,1);
  // the window behind draws a line of its colour round him
  if(I.a[k]>.3){const r=pthRim(f,L);g.globalAlpha=(I.a[k]-.3)*1.1;g.drawImage(r,x-1,y-1);g.globalAlpha=1}
  if(v<1){g.drawImage(st,0,0,f.width,cut,x,y,f.width,cut);g.globalAlpha=.3*(1-I.a[k]);g.drawImage(pthDark(st),0,0,f.width,cut,x,y,f.width,cut);g.globalAlpha=1}
  if(v>0){const c=Math.max(0,cut);g.drawImage(f,0,c,f.width,f.height-c,x,y+c,f.width,f.height-c);
    if(v<1){const d=pthRow(rest,cut);if(d){g.fillStyle='#fff3c0';g.fillRect(x+d[0],y+cut,d[1]-d[0]+1,1);if(k===I.sel&&!pthCalm())for(let q=0;q<2;q++)I.parts.push({v:1,x:X+I.cam+(Math.random()-.5)*20,y:y+cut,vx:(Math.random()-.5)*50,vy:-20-Math.random()*30,l:.7,c:Math.random()<.6?[150,148,160]:[255,220,140]})}}}}
const pthRow=(im,y)=>{if(y<0||y>=im.height)return null;const M=im._row||(im._row=im.getContext('2d').getImageData(0,0,im.width,im.height).data);let a=-1,b=-1;for(let x=0;x<im.width;x++)if(M[(y*im.width+x)*4+3]>60){if(a<0)a=x;b=x}return a<0?null:[a,b]};
const PTHR=new WeakMap(),PTHK=new WeakMap();
function pthRim(im,L){let c=PTHR.get(im);if(c)return c;c=pthCv(im.width+2,im.height+2);const g=c.getContext('2d');for(const[a,b]of[[0,1],[2,1],[1,0]])g.drawImage(im,a,b);g.globalCompositeOperation='source-in';g.fillStyle='rgb('+L.map(v=>(v+255)>>1)+')';g.fillRect(0,0,c.width,c.height);PTHR.set(im,c);return c}
function pthDark(im){let c=PTHK.get(im);if(c)return c;c=pthCv(im.width,im.height);const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#0a0c1a';g.fillRect(0,0,c.width,c.height);PTHK.set(im,c);return c}

// ---------- the words ----------
function showCreate(){const I=PTH;pxWant(['fighter_rags',...STARTERS.map(j=>JOB_LOOK[j])]);$('title').classList.remove('on');$('create').classList.add('on');
  if(!I.cv)pthPage();Object.assign(I,{on:true,t:0,go:0,gone:0,built:false,sel:-1,hover:-1,drag:0,down:null,a:[0,0,0,0],w:[0,0,0,0],parts:[],hand:0,hv:0});if(!$('heroName').value)$('heroName').value=pick(PTHN);pthPick(selH,true)}
function hideCreate(){PTH.on=false;$('create').classList.remove('on')}
function pthPage(){const I=PTH;$('create').innerHTML='<canvas id="pthC"></canvas><div id="pthW"></div><button class="pthx" id="backB" aria-label="Back">‹ Back</button><button class="ptha l" aria-label="The path before">‹</button><button class="ptha r" aria-label="The next path">›</button>'+
   '<div id="createBox"><div class="pn"><h2 id="pthN"></h2><div id="pthS" aria-live="polite"></div></div><div class="pa" id="pthA"></div>'+
   '<div class="pg"><label><span>Name</span><input id="heroName" maxlength="14" autocomplete="off" spellcheck="false"></label><button class="btn" id="goB">Begin</button></div></div>';
  I.cv=$('pthC');I.g=I.cv.getContext('2d');I.dom=$('pthW');
  $('goB').onclick=()=>pthGo();$('backB').onclick=()=>{hideCreate();renderTitle();$('title').classList.add('on')};
  $('create').querySelector('.ptha.l').onclick=()=>pthPick(selH-1);$('create').querySelector('.ptha.r').onclick=()=>pthPick(selH+1);
  // along the hall with a finger
  const c=$('create');c.addEventListener('pointerdown',e=>{if(!I.pan||e.target.closest('#createBox,.ptha,.pthx'))return;I.down=[e.clientX,e.pointerId];I.moved=0});
  c.addEventListener('pointermove',e=>{if(!I.down)return;const d=e.clientX-I.down[0];if(Math.abs(d)>6)I.moved=1;I.drag=-d/I.S*((selH===0&&d>0)||(selH===3&&d<0)?.35:1)});
  const up=e=>{if(!I.down)return;const d=e.clientX-I.down[0];I.down=null;I.drag=0;if(Math.abs(d)>36&&e.type==='pointerup'){const n=selH+(d<0?1:-1);if(n>=0&&n<4)pthPick(n)}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
// a real button lies over each window, so a finger, a key and a screen reader all find it
function pthDom(){const I=PTH,S=I.S;I.vg=null;I.dom.style.transform='';I.dom.innerHTML='';STARTERS.forEach((j,k)=>{const b=document.createElement('button');b.className='pthb';b.setAttribute('aria-label',JOBS[j].n);b.setAttribute('aria-pressed',k===I.sel);const hw=Math.min(I.P/2,I.hw+9);
    Object.assign(b.style,{left:(I.cx[k]-hw)*S+'px',top:I.wt*S+'px',width:hw*2*S+'px',height:(I.hS-I.wt-4)*S+'px'});b.onclick=()=>{b.blur();if(!I.moved)pthPick(k)};b.onpointerenter=e=>{if(e.pointerType==='mouse')I.hover=k};b.onpointerleave=()=>{if(I.hover===k)I.hover=-1};I.dom.appendChild(b)});
  $('create').classList.toggle('pan',I.pan);for(const q of $('create').querySelectorAll('.ptha'))q.style.top=(I.wt+(I.feet-I.wt)*.5)*S+'px';$('backB').style.top=I.pan?(I.FR+3)*S+'px':'';pthEnds()}
function pthEnds(){const q=$('create');q.querySelector('.ptha.l').disabled=selH===0;q.querySelector('.ptha.r').disabled=selH===3}
const pthSay=(a,b)=>{const e=$('pthS');e.innerHTML=(a?'<b>'+esc(a)+'</b> ':'')+esc(b)};
function pthPick(k,quiet){const I=PTH;if(I.go)return;k=(k+4)%4;if(k===I.sel)return;I.sel=selH=k;const id=STARTERS[k],J=JOBS[id],T=PTHJ[id],h=HD(id),rest=()=>{pthSay('',J.d);$('pthS').innerHTML+='<br><i>'+JOB_GEAR[id].wpn.map(q=>WPN_KIND[q]).join(', ')+' · '+T.arm+'</i>'};
  if(!quiet){try{SFX.tick()}catch(e){}[0,4,7].forEach((n,i)=>tone([392,440,349,466][k]*Math.pow(2,n/12),.7,'sine',.035,0,.05+i*.07))}
  $('create').style.setProperty('--pc','rgb('+T.lit+')');$('pthN').textContent='The '+J.n;rest();
  $('pthA').innerHTML=J.ab.map(a=>[AB[a].ic,AB[a].n,T.ab[a]]).concat([[T.mark,h.pas[0],T.pas]]).map(([i,n,d],q)=>'<button class="pab'+(q>2?' ps':'')+'" title="'+esc(d)+'"><span class="i">'+i+'</span><small>'+esc(n)+'</small></button>').join('');
  [...$('pthA').children].forEach((b,q)=>{const a=J.ab[q],n=a?AB[a].n:h.pas[0],d=a?T.ab[a]:T.pas,on=()=>{for(const c of $('pthA').children)c.classList.toggle('on',c===b);pthSay(n+'.',d)},off=()=>{b.classList.remove('on');rest()};
    b.onpointerenter=e=>{if(e.pointerType==='mouse')on()};b.onpointerleave=e=>{if(e.pointerType==='mouse')off()};b.onfocus=on;b.onblur=off;b.onclick=on});
  if(I.built){[...I.dom.children].forEach((b,q)=>b.setAttribute('aria-pressed',q===k));pthEnds()}}
function pthGo(){const I=PTH;if(I.go||!I.on)return;audio();$('heroName').blur();if(!I.built)return newGame();I.t=Math.max(I.t,1);I.go=I.t;try{SFX.sel()}catch(e){}[0,7,12,16].forEach((n,i)=>tone(262*Math.pow(2,n/12),1.1,'sine',.05,0,i*.08))}
function pthKey(k,e){if(k==='escape')$('backB').click();else if(k==='arrowright'||k==='d'||k==='arrowdown'||k==='s')pthPick(selH+1);else if(k==='arrowleft'||k==='a'||k==='arrowup'||k==='w')pthPick(selH-1);else if(/^[1-4]$/.test(k))pthPick(+k-1);else if(k==='enter')pthGo();else return;e.preventDefault()}

{const s=document.createElement('style');s.textContent=`
body:has(#create.on) :is(#cv,#gv,#intro,#hdfx){display:none!important}
#create.on{display:block;overflow:hidden;overflow:clip;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none;contain:strict;padding:0;background:#05040a;touch-action:none}
#pthC{position:absolute;left:0;top:0;image-rendering:pixelated;image-rendering:crisp-edges}
#pthW{position:absolute;left:0;top:0;width:0;height:0}
.pthb{position:absolute;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.pthb:focus{outline:none}.pthb:focus-visible{outline:2px solid #ffe49a;outline-offset:-6px;border-radius:50% 50% 0 0/30% 30% 0 0}
.pthx{position:absolute;left:max(10px,env(safe-area-inset-left));top:clamp(4px,1.6vh,14px);font:600 clamp(14px,1.9vh,26px) var(--serif);letter-spacing:.06em;color:#e8c47a;background:rgba(8,5,14,.72);border:1px solid #8a6530;padding:6px 12px 6px 9px;cursor:pointer}
.pthx:hover{color:#fff2c8;border-color:#e8c47a}
.ptha{display:none;position:absolute;z-index:2;width:44px;height:56px;margin-top:-28px;font:700 34px/1 var(--serif);color:#ffe09a;background:none;border:0;text-shadow:0 0 8px #000,0 2px 0 #3a2008;cursor:pointer}.ptha.l{left:0}.ptha.r{right:0}.ptha[disabled]{opacity:.18}.pan .ptha{display:block}
#createBox{position:absolute;left:50%;transform:translateX(-50%);bottom:max(clamp(6px,1.8vh,20px),env(safe-area-inset-bottom));width:min(max(1120px,155vh),calc(100vw - 40px));box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.45fr) auto minmax(0,.8fr);gap:0 clamp(16px,2.4vw,34px);align-items:center;padding:calc(var(--s)*7 + 2px) calc(var(--s)*18) calc(var(--s)*6 + 2px);color:var(--ink);font-size:clamp(14px,1.95vh,30px)}
#createBox h2{margin:0;font-size:clamp(24px,4.2vh,60px);line-height:1.05;letter-spacing:.03em;white-space:nowrap}
#pthS{margin-top:6px;line-height:1.35;height:2.7em;color:#cdbfa6}#pthS i{font-style:normal;color:#c9a35e}#pthS b{color:#ffe09a;font-weight:700}
.pa{display:grid;grid-template-columns:repeat(4,clamp(66px,11vh,150px));gap:clamp(6px,.8vw,20px)}
.pab{position:relative;font:inherit;color:var(--ink);background:none;border:0;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;-webkit-tap-highlight-color:transparent}
.pab .i{display:grid;place-items:center;width:clamp(44px,7.4vh,104px);aspect-ratio:1;background:radial-gradient(circle at 50% 38%,#2c2142,#0c0814 72%);border:2px solid #c8943e;outline:1px solid #2a1808;box-shadow:inset 0 0 0 2px #1a0e08,inset 0 0 0 3px #6a4818,0 3px 0 #1a0e06;transition:transform .14s,box-shadow .2s}
.pab .i:has(.emb){background:none;border:0;outline:0;box-shadow:none}.pab .i .emb{width:100%;height:100%;filter:drop-shadow(0 3px 0 #0a0508)}.pab .i .ico{--s:32px;transform:scale(var(--k,1));vertical-align:middle}.pab.ps .i{border-radius:50%}
.pab small{font:600 clamp(11px,1.6vh,22px)/1.15 var(--sans);text-align:center;color:#d8c8a8;height:2.3em}
.pab:hover .i,.pab.on .i,.pab:focus-visible .i{transform:translateY(-3px);border-color:#ffe09a;box-shadow:inset 0 0 0 2px #1a0e08,inset 0 0 0 3px #a87828,0 0 16px var(--pc),0 5px 0 #1a0e06}.pab:focus{outline:none}.pab.on small{color:#ffe9b0}
.pg{display:flex;flex-direction:column;gap:9px}.pg label{display:flex;align-items:center;gap:10px;font:600 clamp(14px,2vh,26px) var(--serif);color:#e8c47a;letter-spacing:.05em}
#createBox #heroName{flex:1;min-width:0;width:auto;margin:0;padding:7px 8px;font:600 clamp(18px,2.5vh,34px) var(--serif);color:#fff2d0;background:rgba(5,3,10,.55);border:0;border-bottom:2px solid #a87828;box-shadow:inset 0 2px 5px rgba(0,0,0,.6);text-align:center;border-image:none}#createBox #heroName:focus{outline:none;border-bottom-color:#ffe09a;box-shadow:inset 0 2px 5px rgba(0,0,0,.6),0 6px 14px -8px var(--pc)}
#createBox #goB{margin:0;width:100%;font:700 clamp(17px,2.7vh,38px) var(--serif);letter-spacing:.08em;padding:9px 10px;box-shadow:0 0 22px -4px var(--pc),0 4px 10px rgba(0,0,0,.5)}#createBox #goB:hover{filter:brightness(1.12)}
@media (max-width:900px) and (orientation:landscape),(max-height:480px){#createBox{width:calc(100vw - 16px);padding:15px 34px 12px;gap:0 16px;font-size:13px;grid-template-columns:minmax(0,1.2fr) auto minmax(0,.75fr);bottom:max(4px,env(safe-area-inset-bottom))}#createBox h2{font-size:21px}#pthS{margin-top:3px;line-height:1.25;height:3.75em}
 .pa{grid-template-columns:repeat(4,56px);gap:4px}.pab{gap:3px}.pab .i{width:40px}.pab small{font-size:10.5px}.pg{gap:6px}.pg label span{display:none}#createBox #heroName{font-size:16px;padding:4px 6px}#createBox #goB{font-size:16px;padding:6px}.pthx{padding:3px 9px 3px 7px;font-size:12px}}
@media (max-width:820px) and (orientation:portrait){#createBox{width:calc(100vw - 14px);max-width:560px;grid-template-columns:minmax(0,1fr);gap:9px;padding:27px 24px 22px;text-align:center;font-size:14.5px}#createBox h2{font-size:27px;width:max-content;margin:0 auto}#pthS{margin-top:3px;height:2.7em}
 .pa{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.pab .i{width:46px}.pab small{font-size:11.5px}.pg{flex-direction:row;align-items:center;gap:10px;padding:0 10px}.pg label{flex:1.1;min-width:0}.pg label span{display:none}#createBox #goB{flex:1;font-size:18px;padding:8px}#createBox #heroName{font-size:17px}.pthx{top:4px;padding:4px 9px 4px 7px;font-size:12px}}
@media (min-width:600px) and (orientation:portrait){#createBox{max-width:660px;padding:40px 48px 34px;font-size:17px;gap:14px}#createBox h2{font-size:34px}.pab .i{width:58px}.pab small{font-size:13px}.pthx{font-size:15px;padding:7px 13px}}
@media (max-width:350px) and (orientation:portrait){#createBox{padding:19px 18px 16px;gap:6px;font-size:13px}#pthS{margin:3px -10px 0}#createBox h2{font-size:23px}.pab .i{width:42px}.pab small{font-size:10.5px}}`;document.head.appendChild(s)}
