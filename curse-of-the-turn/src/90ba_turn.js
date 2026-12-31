// ================= turning the view: a quarter at a time =================
// The lens swings round the hero. Nothing in the world moves: everyone still faces the way they were facing, so from a new side
// you see a new side of them; buildings and walls are models, and show their own flanks and backs.
//   world  -> x (px), y (px, a tile is TH deep). View -> the same units, turned about the middle of the picture by C3.a.
//   At C3.a = 0 the two are the same, and every path below is skipped, so the straight view is drawn exactly as it always was.
// A thing that stands is set down at its ANCHOR (where its feet are) and drawn upright from there. In the world's own flat layers
// (light, darkness) and in the air, trnAt(anchor) turns the pen back so that what is drawn round that anchor stands upright too.
const TRN={q:0,from:0,to:0,t:1,map:'',n:0,W:null};
const TRNT=.42;
Object.assign(C3,{a:0,co:1,si:0});
function trnSet(a){a=((a%6.283185307)+6.283185307)%6.283185307;if(a<1e-4||a>6.28308)a=0;C3.a=a;C3.co=Math.cos(a);C3.si=Math.sin(a);if(a){for(const k of['co','si'])if(Math.abs(C3[k])<1e-6)C3[k]=0}}
const trnV=(x,y)=>{if(!C3.a)return[x,y];const dx=x-C3.tx,dz=(y-C3.ty)*2;return[C3.tx+dx*C3.co-dz*C3.si,C3.ty+(dx*C3.si+dz*C3.co)/2]};
const trnW=(x,y)=>{if(!C3.a)return[x,y];const dx=x-C3.tx,dz=(y-C3.ty)*2;return[C3.tx+dx*C3.co+dz*C3.si,C3.ty+(dz*C3.co-dx*C3.si)/2]};
// which quarter the picture is nearest to, now
const trnQ=()=>Math.round(C3.a/1.570796327)&3;
// a step on the screen -> the step in the world, and back
function trnDir(dx,dy){if(typeof dx!=='number')return[dx,dy];for(let i=trnQ();i>0;i--)[dx,dy]=[dy,-dx];return[dx||0,dy||0]}
function trnSee(dx,dy){for(let i=trnQ();i>0;i--)[dx,dy]=[-dy,dx];return[dx||0,dy||0]}
// the pen, turned back about an anchor
// (on the screen's own pen, once the layers are down, it simply stands: C3.up is the pen for it, see c3Air)
function trnAt(x,y,fn){if(!C3.a||!C3.active){fn();return}
  if(C3.air){const v=trnV(x,y),h=cur.rise?riseAt(x,y):0,k=c3S(v[1],h),o=C3.up;if(k<=0)return;C3.up=[k,0,0,k,c3X(v[0],v[1],h)-x*k,c3Y(v[1],h)-y*k];try{fn()}finally{C3.up=o}return}
  ctx.save();ctx.translate(x,y);ctx.transform(C3.co,-C3.si/2,2*C3.si,C3.co,0,0);ctx.translate(-x,-y);fn();ctx.restore()}
// a point h above the ground at (x,y): where it has to be drawn in a flat world layer to show up there
const trnUp=(x,y,h)=>{if(!C3.a)return[x,y-h];return[x-2*h*C3.si,y-h*C3.co]};
// whose feet something in the air belongs to: the nearest body it could have come from, or the ground just under it
function trnBase(x,y){let b=null,bd=1e9;for(const L of[party,mons,npcs])for(const e of L){const fx=e.rx*TW+12,fy=e.ry*TH+TH-2,d=Math.abs(x-fx)+Math.abs(y+10-fy);if(Math.abs(x-fx)<14&&y<fy+5&&y>fy-52&&d<bd){bd=d;b=[fx,fy]}}return b||[x,y+6]}
// the end of a flight (arrow, bolt, lob) as seen from its start: it leaves and lands at the height it was given
function trnEnd(b,x,y,h){const v=trnV(x,y+h),a=trnV(b[0],b[1]);return[b[0]+v[0]-a[0],b[1]+v[1]-a[1]-h]}

// a small patch of ground as the screen sees it: [a,b,c,d,e,f] of the affine map that fits it there
function trnJ(x,y){const h=cur.rise?riseAt(x,y):0,Q=(a,b)=>{const v=trnV(a,b);return[c3X(v[0],v[1],h),c3Y(v[1],h)]},p=Q(x,y),u0=Q(x-1,y),u1=Q(x+1,y),w0=Q(x,y-1),w1=Q(x,y+1),a=(u1[0]-u0[0])/2,b=(u1[1]-u0[1])/2,c=(w1[0]-w0[0])/2,d=(w1[1]-w0[1])/2;return[a,b,c,d,p[0]-a*x-c*y,p[1]-b*x-d*y]}
// the plain pen lays a turned layer on the ground a few rows of the screen at a time
function trnLay(src,smooth){const st=3,lim=C3.ty+C3.D*.97/(C3.k*C3.cp);ctx.save();ctx.imageSmoothingEnabled=!!smooth;for(let Y=0;Y<ch;Y+=st){const v=c3InvV(cw/2,Y+st/2);if(v[1]>lim)break;const s=c3S(v[1]),k=(c3Y(v[1]+1)-c3Y(v[1]-1))/2,c=C3.co,n=C3.si;
    // view = turn(world - target): X = cx + s(dx c - 2 dy n), Y = Y0 + k((dx n + 2 dy c)/2 - (v - ty))
    const a=s*c,b=k*n/2,q=-2*s*n,d=k*c,e=C3.cx-a*C3.tx-q*C3.ty,f=c3Y(v[1])-k*(v[1]-C3.ty)-b*C3.tx-d*C3.ty;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.beginPath();ctx.rect(0,Y,cw,st);ctx.clip();ctx.setTransform(a,b,q,d,e+a*C3.bx+q*C3.by,f+b*C3.bx+d*C3.by);ctx.drawImage(src,0,0);ctx.restore()}ctx.restore();ctx.imageSmoothingEnabled=false}
// and the chip: the box of world, cut off where it passes under the lens, and laid down as a fan of true-perspective triangles
function trnGround(l,smooth){const lim=C3.ty+C3.D*.97/(C3.k*C3.cp),bx=C3.bx,by=C3.by,x1=bx+C3.bw,y1=by+C3.bh,al=Math.round(ctx.globalAlpha*255),col=(al<<24|al<<16|al<<8|al)>>>0;let Q=[[bx,by],[x1,by],[x1,y1],[bx,y1]].map(p=>[...trnV(p[0],p[1]),p[0],p[1]]);
  const R=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],da=lim-a[1],db=lim-b[1];if(da>=0)R.push(a);if(da>=0!==db>=0){const t=da/(da-db);R.push(a.map((v,k)=>v+(b[k]-v)*t))}}if(R.length<3)return;gxBatch(l.tex,ctx.globalCompositeOperation,!!smooth);
  const V=(o,p)=>gxV(o,c3X(p[0],p[1]),c3Y(p[1]),(C3.D-c3Rel(p[1])*C3.cp)/C3.D,(p[2]-bx)/l.w,1-(p[3]-by)/l.h,col);for(let i=1;i+1<R.length;i++){if(gxI>=GXN)gxFlush();const o=gxI*4*GXST;V(o,R[0]);V(o+GXST,R[i]);V(o+GXST*2,R[i+1]);V(o+GXST*3,R[i+1]);gxI++}}

// ---------- which side of somebody we see ----------
function trnFace(e){const o=TRN.f||(TRN.f={});if(!C3.a){o.face=e.face;o._ax=e._ax;o._fy=e._fy;return o}
  let x,z;if(e._ax==='v'){x=0;z=e._fy<0?-1:1}else if(e._ax==='h'){x=e.face<0?-1:1;z=0}else{x=e.face<0?-1:1;z=e._fy<0?-1:1}
  const vx=x*C3.co-z*C3.si,vz=x*C3.si+z*C3.co,ax=Math.abs(vx),az=Math.abs(vz);
  o._ax=ax>az*2.4?'h':az>ax*2.4?'v':undefined;o.face=ax<.05?(e.face||1):vx<0?-1:1;o._fy=az<.05?1:vz<0?-1:1;return o}

// ---------- when it may turn ----------
// Houses are stage sets with the front cut away, and a scene is played to the front: both are always seen straight.
const trnCan=()=>c3On()&&!cur.indoor&&cur.id!=='hollow'&&!rmHouse()&&!cur.noTurn;
const trnScene=()=>!!cutscene||!!CSC.live||!!CSC.fight||!!(hlwCam()||c6Cam()||lnCam()||lwCam()||tlCam()||hmCam()||rwCam()||tbCam()||swCam()||srCam());
function trnGo(d){if(state!=='play'||modal||dlg||THR.cross||fadeT>0)return;if(!trnCan()||trnScene()){SFX.deny();return}
  TRN.q=(TRN.q+d+4)&3;TRN.n++;if(typeof sfxf==='function'&&!sfxf('whoosh',.35))SFX.tick();if(typeof hideInfo==='function')hideInfo();hover=null;$('order').dataset.sig=''}
function trnAim(a){let d=a-C3.a;d=((d+Math.PI)%6.283185307+6.283185307)%6.283185307-Math.PI;TRN.from=C3.a;TRN.d=d;TRN.to=a;TRN.t=0}
function trnTick(dt){if(!cur)return;const want=trnCan()&&!trnScene()?TRN.q*1.570796327:0;
  if(TRN.map!==cur.id){TRN.map=cur.id;B3.aw=B3.ah=0;B3.key='';TRN.to=want;TRN.t=1;trnSet(want)}
  if(Math.abs(want-TRN.to)>1e-6)trnAim(want);
  if(TRN.t<1){TRN.t=Math.min(1,TRN.t+dt/TRNT);const k=TRN.t,e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;trnSet(TRN.t>=1?TRN.to:TRN.from+TRN.d*e)}
  if(RM.L.length&&rmKnot()&&RM.q!==trnQ())rmBuild();
  const b=document.body,on=trnCan()&&!trnScene();if(b.classList.contains('canturn')!==on)b.classList.toggle('canturn',on);
  // said once, the first time he is free to walk about after the lessons
  if(on&&flags.tut>=7&&!flags.trnTip&&!TRN.n&&state==='play'&&!dlg&&!modal&&!combat&&playT>45){flags.trnTip=1;toast('Look around',matchMedia('(pointer:coarse)').matches?'↺ and ↻ turn the view.':'E and R turn the view.','',6)}}
// the camera's bounds, seen from the side we are looking from: world camera -> view frame about the middle of the map, and back
function trnClamp(fn){const W=MW*TW,H=MH*TH,c=Math.abs(C3.co),s=Math.abs(C3.si),VW=c*W+s*H*2,VH=(s*W+c*H*2)/2;let dx=camX-W/2,dz=(camY-H/2)*2;
  camX=dx*C3.co-dz*C3.si+VW/2;camY=(dx*C3.si+dz*C3.co)/2+VH/2;fn(VW,VH);dx=camX-VW/2;dz=(camY-VH/2)*2;camX=W/2+dx*C3.co+dz*C3.si;camY=H/2+(dz*C3.co-dx*C3.si)/2}

// ---------- the order things are drawn in, from this side ----------
// Each entry may carry [x, y, bias]: its feet, and how far before or after others at that spot it is drawn.
function trnAnchor(d){if(d[6])return d[6];const b=d[3],fy=d[2]!=null?d[2]:d[0];if(b&&b.m3M){const o=b.m3M;return d[6]=[b.px!=null?b.px:b.x!=null?b.x:o.at[0],b.py!=null?b.py:b.y!=null&&b.p3!=='room'?b.y:o.at[1]/2,0]}return d[6]=[MW*TW/2,fy,d[0]-fy]}
// how near its nearest foot is: a wall runs along the ground, so its middle is not enough
function trnFoot(M){let F=M.ft;if(!F){F=[1e9,-1e9,1e9,-1e9];const p=M.pt;for(let k=0;k<p.length;k+=3)if(p[k+1]/B3Q<7){const x=p[k]/B3Q,z=p[k+2]/B3Q;if(x<F[0])F[0]=x;if(x>F[1])F[1]=x;if(z<F[2])F[2]=z;if(z>F[3])F[3]=z}M.ft=F}return F}
function trnNear(o){const F=trnFoot(o.mesh);if(F[0]>F[1])return null;
  const[X,Z,c,s]=o.at;let m=-1e9;for(const a of[F[0],F[1]])for(const b of[F[2],F[3]])m=Math.max(m,trnV(X+a*c+b*s,(Z-a*s+b*c)/2)[1]);return m}
// is the wall this window or door is in turned toward us?
function trnShows(o,x,z){const F=trnFoot(o.mesh),[X,Z,c,s]=o.at;if(F[0]>F[1])return true;const dx=x-X,dz=z-Z,a=dx*c-dz*s,b=dx*s+dz*c,u=(a-(F[0]+F[1])/2)/Math.max(1,F[1]-F[0]),v=(b-(F[2]+F[3])/2)/Math.max(1,F[3]-F[2]),n0=Math.abs(u)>Math.abs(v)?Math.sign(u):0,n2=n0?0:Math.sign(v)||1;return(n0*c+n2*s)*C3.si+(n2*c-n0*s)*C3.co>.05}
// half way round, the long walls of a Knot lie across the whole picture, every one of them: they are drawn as one piece then,
// behind everybody, and go back to standing in line when the view comes to rest
const trnSwing=()=>TRN.t<1;
function trnOne(todo){const R=todo.filter(b=>b.p3==='room'&&b.see||b.row!=null);if(R.length<2)return;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const b of R){const r=b._r;x0=Math.min(x0,r.sx);y0=Math.min(y0,r.sy);x1=Math.max(x1,r.sx+r.sw);y1=Math.max(y1,r.sy+r.sh)}
  const U={sx:x0,sy:y0,sw:x1-x0,sh:y1-y0};R.forEach((b,i)=>{b._r=U;b._one=i?2:1;b._lead=R[0]})}
function trnSort(L){const sw=trnSwing()&&rmReady();for(const d of L){const A=trnAnchor(d),v=trnV(A[0],A[1]),b=d[3];let k=v[1]+(A[2]||0);if(b&&b.m3M&&B3.ok&&b.row==null){const n=trnNear(b.m3M);if(n!=null)k=n+(b.p3==='room'?A[2]||0:-.25)}if(sw&&b&&b.row!=null&&b.m3M)k=-1e6;if(b&&b.bt!=null)k=-1e6+v[1];if(b&&b.all)k=-2e6+trnV(b.x,b.y+(b.fy||0)*40)[1];d[7]=k;d[8]=v}L.sort((a,b)=>a[7]-b[7])}

// ---------- walls of rock out of doors (the keep, the ridge) ----------
// They are painted a row at a time, facing us. For each side we look from, the map is turned and the same painter paints it again.
function trnTile(q,x,y){return q===1?[y,MH-1-x]:q===2?[MW-1-x,MH-1-y]:q===3?[MW-1-y,x]:[x,y]}
function trnWalls(){const q=trnQ();if(!q)return null;let S=TRN.W;if(!S||S.of!==wallRows)S=TRN.W={of:wallRows,q:{}};if(S.q[q])return S.q[q];
  const w=q&1?MH:MW,h=q&1?MW:MH,m=[],t=[];for(let y=0;y<h;y++){m.push([]);t.push([]);for(let x=0;x<w;x++){const[a,b]=trnTile(q,x,y);m[y].push(map[b][a]);t[y].push(ter[b][a])}}
  const K=[map,ter,MW,MH,waterFoam,waterD];let R;try{map=m;ter=t;MW=w;MH=h;const c=document.createElement('canvas');c.width=w*TW;c.height=h*TH;const g=c.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,c.width,c.height);R=bakeWalls(g.getImageData(0,0,c.width,c.height),c.width,c.height)}finally{[map,ter,MW,MH,waterFoam,waterD]=K}
  const has=m.map(r=>r.includes(1));return S.q[q]={rows:R,w,h,none:has.map((v,i)=>!(v||has[i-1]||has[i+1]))}}
// a plane that stands on the ground along the view's own left-to-right (at a quarter) and leans with the swing between
function trnPlane(ax,ay,bx,by,len,fn){const A=trnV(ax,ay),B=trnV(bx,by),s=c3S(A[1]),X0=c3X(A[0],A[1]),Y0=c3Y(A[1]),X1=c3X(B[0],B[1]),Y1=c3Y(B[1]);ctx.setTransform((X1-X0)/len,(Y1-Y0)/len,0,(s+c3S(B[1]))/2,X0,Y0);fn();ctx.setTransform(1,0,0,1,0,0)}
function trnWallRows(L){const S=trnWalls();if(!S)return;const q=trnQ(),W=MW*TW,H=MH*TH,n=3,ca=[1,0,-1,0][q],sa=[0,1,0,-1][q],at=(x,y)=>{const dx=x-S.w*TW/2,dz=(y-S.h*TH/2)*2;return[W/2+dx*ca+dz*sa,H/2+(dz*ca-dx*sa)/2]};
  for(let y=0;y<S.h;y++){if(S.none[y])continue;for(let x=0;x<S.w;x+=n){const x1=Math.min(S.w,x+n),a=at(x*TW,(y+1)*TH),b=at(x1*TW,(y+1)*TH),len=(x1-x)*TW,m=at((x+x1)/2*TW,(y+1)*TH),v=trnV(m[0],m[1]),X=c3X(v[0],v[1]),s=c3S(v[1]);if(s<=0||X+len*s<0||X-len*s>cw||c3Y(v[1])<-60*s||c3Y(v[1])-WRH*s>ch)continue;
    L.push([0,()=>trnPlane(a[0],a[1],b[0],b[1],len,()=>ctx.drawImage(S.rows[y],x*TW,0,len,WRH,0,-WH-TH,len+.4,WRH)),m[1],,,,[m[0],m[1],-TH-1.5]])}}}
// a washing line is hung between two posts: the cloth is a plane, the posts are not
function trnLine(l){const w=l.x1-l.x0;trnPlane(l.x0,l.y,l.x1,l.y,w,()=>{ctx.translate(-l.x0,-l.y);drawLine(l)});for(const x of[l.x0,l.x1]){const v=trnV(x,l.y),s=c3S(v[1]);ctx.setTransform(s,0,0,s,c3X(v[0],v[1]),c3Y(v[1]));blit(LVS.post,0,0)}}

// someone's feet, leaning into a blow and all
const trnEnt=(e,b)=>C3.a||cur.rise?[(e.rx+(e.lx||0)*.45)*TW+12+(e.nudge||0),(e.ry+(e.ly||0)*.45)*TH+TH-2,b]:null;
// something measured from a body's feet, on the screen
function trnFrom(b,x,y){if(!C3.active)return w2s(x,y);const v=trnV(b[0],b[1]),s=c3S(v[1]);return[c3X(v[0],v[1])+(x-b[0])*s,c3Y(v[1])+(y-b[1])*s]}
// what is hung on a wall in a Knot is on the wall's south face: gone once we stand behind it
// the grass or snow along the foot of a front wall lies along that wall: only seen when we face it
const trnFootOn=f=>!C3.a||C3.co>.95||f.width<26;
const trnHid=c=>c.n==='cobweb'?C3.co<.7:C3.co<-.3&&rmHang(c)>0;
// arrows, thrown things and bolts, seen from the side: each is drawn from the feet it left, to where its end now shows
function trnFly(){const go=(a,fn)=>{const b=a.b||(a.b=trnBase(a.x1,a.y1)),h=Math.max(0,b[1]-a.y1),e=trnEnd(b,a.x2,a.y2,Math.min(14,h)||8);trnAt(b[0],b[1],()=>fn(a.x1,a.y1,e[0],e[1]))};
  for(const a of arrows){const k=Math.min(1,a.t/.14);if(!a.img&&a._v)continue;go(a,(x1,y1,x2,y2)=>{const x=x1+(x2-x1)*k,y=y1+(y2-y1)*k;if(a.img){blit(a.img,x,y+4);return}ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y2-y1,x2-x1));ctx.fillStyle=a.col;ctx.fillRect(-4,-1,a.big?10:7,a.big?2:1);ctx.fillStyle='#fff';ctx.fillRect(a.big?5:2,-1,2,2);ctx.restore()})}
  for(const l of lobs){const k=Math.min(1,l.t/.26);go(l,(x1,y1,x2,y2)=>blit(l.img,x1+(x2-x1)*k,y1+(y2-y1)*k-Math.sin(k*3.14)*26+4))}
  for(const b of bolts){if(b._v)continue;go(b,(x1,y1,x2,y2)=>{ctx.strokeStyle=b.c?b.c:b.t<.08?'#fff':'#8af';ctx.lineWidth=b.rope?1:2;ctx.beginPath();ctx.moveTo(x1,y1);if(!b.rope)for(let i=1;i<6;i++)ctx.lineTo(x1+(x2-x1)*i/6+(fr()-.5)*10,y1+(y2-y1)*i/6+(fr()-.5)*10);ctx.lineTo(x2,y2);ctx.stroke();if(b.rope)blit(HOOKI,x2,y2+3)})}}

// The darkness lies flat on the ground, but the trees at the far edge stand up past it. Whatever it was at each tile of that
// edge, it is carried on up the screen from there.
function trnTop(){const DA=drawDark.a,q=trnQ(),n=q&1?MH:MW,E=WH+TW*2;if(!DA||DA.length!==MW*MH||rmReady()||cur.dark&&!C3.a)return;const am=ambient(),
    at=i=>{const w=q===0?[i*TW,-E]:q===2?[i*TW,MH*TH+E]:q===1?[-2*E,i*TH]:[MW*TW+2*E,i*TH],v=trnV(w[0],w[1]),h=cur.land&&cur.rise?landAt(w[0]/TW,w[1]/TH):0;return[c3X(v[0],v[1],h),c3Y(v[1],h)]};
  let a=at(0);const back=at(n)[0]<a[0];for(let i=0;i<n;i++){const b=at(i+1),y=Math.round((a[1]+b[1])/2),k=q===0?i:q===2?(MH-1)*MW+i:q===1?i*MW:i*MW+MW-1;let l=Math.round(Math.min(a[0],b[0])),r=Math.round(Math.max(a[0],b[0]));a=b;if(i===0)back?r=cw:l=0;if(i===n-1)back?l=0:r=cw;
    l=Math.max(0,l);r=Math.min(cw,r);if(y<=0||r<=l)continue;gradePass(l,0,r-l,y,am);const d=1-DA[k]*.97,c=(v,o)=>Math.round(v*(1-d)+255*d);ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgb('+c(6)+','+c(4)+','+c(14)+')';ctx.fillRect(l,0,r-l,y)}}

// ---------- the small map turns with the view ----------
function trnMini(mx,my,mm){const q=trnQ(),w=(q&1?MH:MW)*mm,h=(q&1?MW:MH)*mm;return{w,h,at:(x,y)=>q===1?[mx+(MH-1-y)*mm,my+x*mm]:q===2?[mx+(MW-1-x)*mm,my+(MH-1-y)*mm]:q===3?[mx+y*mm,my+(MW-1-x)*mm]:[mx+x*mm,my+y*mm],
  pic(im){if(!q){ctx.drawImage(im,mx,my,w,h);return}ctx.save();ctx.translate(mx+w/2,my+h/2);ctx.rotate(q*Math.PI/2);ctx.drawImage(im,-MW*mm/2,-MH*mm/2,MW*mm,MH*mm);ctx.restore()}}}

// ---------- keys and buttons ----------
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k!=='e'&&k!=='r'||e.ctrlKey||e.metaKey||e.altKey||state!=='play'||modal||dlg||panelTab||e.target&&e.target.tagName==='INPUT')return;e.preventDefault();if(e.repeat)return;trnGo(k==='e'?1:-1)});
document.querySelectorAll('[data-turn]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopImmediatePropagation();audio();trnGo(+b.dataset.turn)}));
