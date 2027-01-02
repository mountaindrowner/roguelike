// ================= the 3D camera (HD-2D): a real perspective lens over the 2D world =================
// The world is still drawn by the 2D code, but the lens is a pinhole camera pitched down at the same angle the ground art
// was drawn for (sin = TH/TW, 30°). Flat things (terrain, shadows, darkness, light, markers) are drawn into world-space
// layers and laid onto the ground plane row by row, so it converges into the distance. Things that stand up stay flat
// pixel sprites, as in HD-2D: each is set on the ground at its feet and scaled by its distance from the lens.
// Tumbledown and the Petal Road use it for now, and it can be switched off (Menu > Display > 3D camera).
const C3={on:true,fov:24,cyK:.56,cv:{},bx:0,by:0,bw:1,bh:1,active:false};
try{C3.on=localStorage.getItem('cott_3d')!=='0'}catch(e){}
const C3MAPS=new Set(['town']);
function c3On(){return C3.on&&!!cur&&C3MAPS.has(cur.id)&&state!=='title'}
function toggle3d(){C3.on=!C3.on;try{localStorage.setItem('cott_3d',C3.on?'1':'0')}catch(e){}}
// lens set-up: the same 30° pitch as the art at the centre, and a narrow lens so the perspective is gentle
function c3Set(ZS,sx,sy){const fv=C3.fov*Math.PI/180;C3.ZS=ZS;C3.F=(ch/2)/Math.tan(fv/2);C3.D=C3.F/ZS+2*(C3.th||0);C3.sp=C3.pit==null?TH/TW:Math.sin(C3.pit);C3.cp=Math.sqrt(1-C3.sp*C3.sp);C3.tn=C3.pit==null?C3.sp/C3.cp:C3.sp/B3.cp;C3.hk=C3.pit==null?1:C3.cp/B3.cp;C3.k=TW/TH;
  C3.tx=camX+sx;C3.ty=camY+sy;C3.cx=cw/2;C3.cy=ch*C3.cyK}
// world point (x, y on the ground) -> how far it is toward the lens, its scale, and where it lands on screen
// (h: how high above the ground plane it stands, on a map with real height: see 90bb_rise.js)
const c3Rel=y=>(y-C3.ty)*C3.k,c3S=(y,h)=>C3.F/(C3.D-c3Rel(y)*C3.cp-(h?h*C3.tn:0));
function c3Y(y,h){const r=c3Rel(y);return h?C3.cy+C3.F*(r*C3.sp-h*C3.hk)/(C3.D-r*C3.cp-h*C3.tn):C3.cy+C3.F*r*C3.sp/(C3.D-r*C3.cp)}
const c3X=(x,y,h)=>C3.cx+(x-C3.tx)*c3S(y,h);
// screen -> the ground point under it
function c3Inv(X,Y){const v=c3InvV(X,Y);return C3.a?trnW(v[0],v[1]):v}
function c3InvV(X,Y){const d=Y-C3.cy,w=C3.F*C3.sp+d*C3.cp,r=C3.pit!=null&&w<C3.F*.06?-1600:d*C3.D/w,s=C3.F/(C3.D-r*C3.cp);return[C3.tx+(X-C3.cx)/s,C3.ty+r/C3.k]}
// world -> screen for anything (labels, numbers, coins): treated as lying on the ground where it is
// (h: how much of y is height above the ground rather than distance; only a turned view needs to be told)
function w2s(x,y,h){if(C3.active&&cur.rise)return riseS(x,y,h||0);if(C3.active&&C3.a){const v=trnV(x,y+(h||0));return[c3X(v[0],v[1]),c3Y(v[1])-(h||0)*c3S(v[1])]}return C3.active?[c3X(x,y),c3Y(y)]:[x*SC+offX,y*SC+offY]}
// how much world the lens sees around its target: the camera clamp and the layer size come from this
function c3Extent(){const[xl,yt]=c3InvV(0,0),[xb,yb]=c3InvV(0,ch);return{hwT:C3.tx-xl,hwB:C3.tx-xb,dyT:C3.ty-yt,dyB:yb-C3.ty}}

// ---- a frame: each world layer is drawn into its own canvas, then everything is composed onto the screen ----
let c3SC=0,c3OX=0,c3OY=0;
function c3Begin(ZS,sx,sy){c3Set(ZS,sx,sy);C3.active=true;
  const[xl,yt]=c3Inv(0,0),[xr]=c3Inv(cw,0),[,yb]=c3Inv(0,ch),m=TW*2+(cur.land&&cur.rise?Math.max(LND.hi,-LND.lo)*2:0);
  C3.bx=Math.floor(xl-m);C3.by=Math.floor(yt-WH-m);const far=JX.zoom<-.01||C3.th>1||cur.land&&cur.rise?4096:0;/* drawn back, the lens sees more ground than the screen has dots */C3.bw=Math.min(far||cw,Math.ceil(xr-xl+m*2));C3.bh=Math.min(far||ch,Math.ceil(yb-yt+WH+m*2));
  // turned, the piece of world in view is a tilted wedge: take the box round its four corners
  if(C3.a){const Q=[[0,0],[cw,0],[0,ch],[cw,ch]].map(q=>c3Inv(q[0],q[1])),X=Q.map(q=>q[0]),Y=Q.map(q=>q[1]),e=WH+m,x0=Math.max(-2*e,Math.min(...X)-m),y0=Math.max(-e,Math.min(...Y)-WH-m);C3.bx=Math.floor(x0);C3.by=Math.floor(y0);
    C3.bw=Math.max(8,Math.min(4096,Math.ceil(Math.min(MW*TW+2*e,Math.max(...X)+m)-x0)));C3.bh=Math.max(8,Math.min(4096,Math.ceil(Math.min(MH*TH+e,Math.max(...Y)+m)-y0)))}
  // world-space drawing happens at one pixel per world pixel, offset so the layer's corner is the canvas corner
  c3SC=SC;c3OX=offX;c3OY=offY;SC=1;C3.mid=1;offX=-C3.bx;offY=-C3.by;
  C3.main=ctx;c3Pad('G',true);ctx.fillStyle=cur.indoor||cur.dark?'#07050a':cur.sea||'#141c0e';ctx.fillRect(C3.bx,C3.by,C3.bw,C3.bh);
  if(cur.rise&&!cur.land)return[0,0,MW-1,MH-1];// what stands high up is over ground that is not in the picture
  const x0=Math.max(0,Math.floor(C3.bx/TW)-1),y0=Math.max(0,Math.floor(C3.by/TH)-1),x1=Math.min(MW-1,Math.ceil((C3.bx+C3.bw)/TW)+1),y1=Math.min(MH-1,Math.ceil((C3.by+C3.bh)/TH)+4);
  return[x0,y0,x1,y1]}
function c3Canvas(k,w,h){let c=C3.cv[k];if(!c){c=C3.cv[k]=document.createElement('canvas')}if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c}
// Every layer is drawn straight into its own canvas: `ctx` is pointed at the next one, carrying the pen's settings over.
// (They used to be drawn on the screen and copied off it, five whole-screen copies a frame.)
const c3Up=n=>Math.ceil(n/128)*128;
function c3Pad(k,world){if(GX.on){if(k){const w=world?C3.lw=Math.max(C3.lw||0,c3Up(C3.bw)):cw,h=world?C3.lh=Math.max(C3.lh||0,c3Up(C3.bh)):ch;gxTo(k,w,h,true)}else gxTo('M',cw,ch,false);if(world)ctx.setTransform(1,0,0,1,-C3.bx,-C3.by);return}
  const o=ctx,c=k?world?c3Canvas(k,Math.max(C3.lw||0,c3Up(C3.bw)),Math.max(C3.lh||0,c3Up(C3.bh))):c3Canvas(k,cw,ch):cv,g=k?c.getContext('2d'):C3.main;if(world){C3.lw=c.width;C3.lh=c.height}
  if(k){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height)}
  for(const p of['globalAlpha','globalCompositeOperation','fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','font','textAlign','textBaseline','imageSmoothingEnabled'])if(g[p]!==o[p])g[p]=o[p];
  if(world)g.setTransform(1,0,0,1,-C3.bx,-C3.by);ctx=g}
// this layer is done: on to the next.
// G ground -> laid on the screen at once, so what stands on it is drawn straight on top.
// A (sparks, smoke, butterflies) and A2 (motes, marks, targets) are a few small things each: they are drawn straight on the
// screen too, every stroke through the lens by itself (see c3Air), instead of as two more whole-screen layers.
// D darkness and L light are layers. The colour grade is laid into D, and both go down in one pass.
function c3Cut(k,gradeFn){const id=()=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'};C3.air=false;
  if(k==='G'){c3Pad(null);id();c3Proj('G');return}
  if(k==='A'){c3Pad('D',true);const c=ctx.canvas;id();ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);gradeFn(0,0,c.width,c.height);ctx.setTransform(1,0,0,1,-C3.bx,-C3.by);return}
  if(k==='D'){c3Pad('L',true);return}
  if(k==='L'){c3Pad(null);id();if(typeof c3Shafts==='function')c3Shafts();if(rmReady())rmBeams();
    ctx.globalCompositeOperation='multiply';c3Proj('D',true,4);trnTop();ctx.globalCompositeOperation='lighter';c3Proj('L',true,3);
    if(C3.sg&&C3.sg.length){const im=glowOf('255,190,110');for(const[X,Y,a,s]of C3.sg){const w=16*s;ctx.globalAlpha=a;ctx.drawImage(im,X-w/2,Y-w/2,w,w)}C3.sg.length=0}
    id();c3Air()}}
// ---- small things in the air or on the ground, drawn straight onto the screen ----
// While C3.air is on, whatever is drawn on the screen's own pen in world coordinates is put through the lens: a sprite or a
// box at its foot, a line or a shape point by point. The code that draws them need not know.
const c3At=(x,y)=>{if(cur.rise&&!C3.a){const h=riseAt(x,y),s=c3S(y,h),k=Math.max(.05,(c3Y(y+1,h)-c3Y(y-1,h))/2);return[s,k,c3X(x,y,h)-x*s,c3Y(y,h)-y*k]}if(C3.a)return C3.up||trnJ(x,y);const s=c3S(y),k=Math.max(.05,(c3Y(y+1)-c3Y(y-1))/2);return[s,k,c3X(x,y)-x*s,c3Y(y)-y*k]};
function c3Air(){C3.air=true;const g=ctx;if(g.airy)return;g.airy=1;let last=null;
  const thru=(o,a,x,y,f,flat)=>{const N=o.getTransform(),wx=N.a*x+N.c*y+N.e,wy=N.b*x+N.d*y+N.f,P=last=c3At(wx,wy);if(C3.a){o.setTransform(P[0]*N.a+P[2]*N.b,P[1]*N.a+P[3]*N.b,P[0]*N.c+P[2]*N.d,P[1]*N.c+P[3]*N.d,P[0]*N.e+P[2]*N.f+P[4],P[1]*N.e+P[3]*N.f+P[5]);const r=f.apply(o,a);o.setTransform(N);return r}
    // a box lying on the ground also leans, toward the middle of the view
    const q=flat?(wx-C3.tx)*(c3S(wy+1)-c3S(wy-1))/2:0;o.setTransform(P[0]*N.a+q*N.b,P[1]*N.b,P[0]*N.c+q*N.d,P[1]*N.d,P[0]*N.e+P[2]+q*(N.f-wy),P[1]*N.f+P[3]);const r=f.apply(o,a);o.setTransform(N);return r};
  const W=(k,at,flat)=>{const f=g[k];g[k]=function(...a){return C3.air?thru(this,a,...at(a),f,flat):f.apply(this,a)}};
  W('drawImage',a=>a.length>5?[a[5]+a[7]/2,a[6]+a[8]]:[a[1]+(a[3]||a[0].width)/2,a[2]+(a[4]||a[0].height)]);
  for(const k of['fillRect','strokeRect'])W(k,a=>[a[0]+a[2]/2,a[1]+a[3]/2],true);for(const k of['fillText','strokeText'])W(k,a=>[a[1],a[2]]);
  for(const k of['moveTo','lineTo','ellipse','arc'])W(k,a=>[a[0],a[1]]);
  for(const k of['fill','stroke']){const f=g[k];g[k]=function(...a){if(!C3.air||!last)return f.apply(this,a);const N=this.getTransform(),P=last;if(C3.a){this.setTransform(P[0]*N.a+P[2]*N.b,P[1]*N.a+P[3]*N.b,P[0]*N.c+P[2]*N.d,P[1]*N.c+P[3]*N.d,P[0]*N.e+P[2]*N.f+P[4],P[1]*N.e+P[3]*N.f+P[5]);f.apply(this,a);this.setTransform(N);return}this.setTransform(P[0]*N.a,P[1]*N.b,P[0]*N.c,P[1]*N.d,P[0]*N.e+P[2],P[1]*N.f+P[3]);f.apply(this,a);this.setTransform(N)}}}
// everything that stands: drawn straight to the screen, each at its feet, at its own scale
// Close to the lens, trees and houses are big enough to hide the hero. Anything big that stands in front of the hero and
// covers them is drawn as usual, then what was under the hero's spot is laid back over it, soft-edged, so you see through.
function c3HeroSpot(e){const h=e||state!=='title'&&typeof leader==='function'&&leader();if(!h)return null;const v=trnV(TX(h.rx),FY(h.ry)),fy=v[1],up=cur.rise?riseAt(TX(h.rx),FY(h.ry)):0,s=c3S(fy,up);if(s<=0)return null;
  const X=c3X(v[0],fy,up),Y=c3Y(fy,up),r=Math.round(34*s);return{fy,x:X-14*s,y:Y-46*s,w:28*s,h:46*s,cx:Math.round(X),cy:Math.round(Y-22*s),r}}
function c3Peek(H,rect,draw){const ov=rect&&rect[0]<H.x+H.w&&H.x<rect[0]+rect[2]&&rect[1]<H.y+H.h&&H.y<rect[1]+rect[3];if(!ov){draw();return}
  const x=Math.max(0,H.cx-H.r),y=Math.max(0,H.cy-H.r),w=Math.min(cw,H.cx+H.r)-x,h=Math.min(ch,H.cy+H.r)-y;if(w<=0||h<=0){draw();return}
  if(GX.on){const l=gxGrab('peek'+(H.n||''),x,y,w,h);draw();gxSpot(l,x,y,H.cx,H.cy,H.r,H.a);return}
  const k=c3Canvas('peek'+(H.n||''),H.r*2,H.r*2),g=k.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(ctx.canvas,x,y,w,h,0,0,w,h);
  g.globalCompositeOperation='destination-in';const gr=g.createRadialGradient(H.cx-x,H.cy-y,H.r*.25,H.cx-x,H.cy-y,H.r);gr.addColorStop(0,'rgba(0,0,0,'+(H.a||.78)+')');gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';draw();ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(k,0,0,w,h,x,y,w,h);ctx.restore()}
// In a dungeon the whole party is looked after, and it is a real hole: the wall or the thing in the way opens round whoever is
// behind it, floor and all, and closes again when they step out. Only for a body that is truly covered: a kerb at the feet is not.
const PHS={t:0};
const PHSP=[.25,.5,.75].flatMap(k=>[-.24,0,.24].map(q=>[q,k]));
const phsKey=d=>C3.a?d[7]:d[0];// what is in front is what is drawn later, whatever its foot says
const phsFy=d=>{const v=C3.a?d[8]:null;return v?v[1]:d[2]!=null?d[2]:d[0]};
function phsRect(d){const b=d[3];if(b&&b.m3M&&B3.ok){const r=b._r;return r&&!(b._one>1)?[r.sx,r.sy,r.sw,r.sh]:null}if(!d[4])return null;const v=C3.a?d[8]:null,A=v?d[6]:null,fy=phsFy(d),s=c3S(fy);if(s<=0)return null;return v?d[4](s,c3X(v[0],fy)-A[0]*s,c3Y(fy)-A[1]*s):d[4](s,C3.cx-C3.tx*s,c3Y(fy)-fy*s)}
function phsSpots(L){const now=performance.now(),dt=Math.min(.1,(now-(PHS.at||now))/1000);PHS.at=now;const look=now-PHS.t>70;if(look)PHS.t=now;const S=[];
  for(const e of party){if(e.down||e.rx==null)continue;const H=c3HeroSpot(e);if(!H)continue;H.key=(C3.a?trnV(TX(e.rx),FY(e.ry))[1]:FY(e.ry))+.4;
    if(look){let on=0;for(const d of L){if(!(phsKey(d)>H.key))continue;const r=phsRect(d);if(!r||r[0]>H.cx+H.w*.24||r[0]+r[2]<H.cx-H.w*.24||r[1]>H.y+H.h*.7||r[1]+r[3]<H.y+H.h*.3)continue;const b=d[3];
      if(b&&b.m3M&&B3.ok?PHSP.filter(([q,k])=>b3Over(b,H.cx+H.w*q,H.y+H.h*k)).length>3:phsFy(d)<H.fy+TH*9){on=1;e._phBy=b?b.kind||b.as||b.n||(b.row!=null?'wall '+b.row:b.p3||'?'):'flat';break}}e._phOn=on}
    e._ph=Math.max(0,Math.min(1,(e._ph||0)+(e._phOn?dt*5:-dt*4)));if(e._ph>0){const k=e._ph;H.r=Math.max(2,Math.round(H.r*1.15*(1-(1-k)*(1-k))));H.a=.9*Math.min(1,k*2);S.push(H)}}
  return S}
function phsDraw(S,d,draw){const r=S.length?phsRect(d):null,Q=r?S.filter(H=>phsKey(d)>H.key&&r[0]<H.cx+H.r&&H.cx-H.r<r[0]+r[2]&&r[1]<H.cy+H.r&&H.cy-H.r<r[1]+r[3]):[];
  const go=i=>{if(i>=Q.length)draw();else c3Peek(Object.assign({},Q[i],{x:-1e5,y:-1e5,w:2e5,h:2e5,n:i}),r,()=>go(i+1))};go(0)}
function c3Uprights(L){if(typeof b3Prep==='function')b3Prep(L);const deep=typeof btDeepIn==='function'&&BTC.low&&party.length?phsSpots(L):null,H=deep?null:c3HeroSpot(),hero=deep&&!cur.indoor&&!cur.dark?c3HeroSpot():null;
  // seeing the hero through something that hides them needs the standing things on a sheet of their own; that is rare, so only then
  C3.sheet=!!H&&L.some(d=>{const v=C3.a?d[8]:null,A=v?d[6]:null,fy=v?v[1]:d[2]!=null?d[2]:d[0];if(!d[4]||fy<=H.fy+3)return false;const b=d[3];if(b&&b.m3M&&B3.ok){const r=b._r;return!!r&&r.sx<H.x+H.w&&H.x<r.sx+r.sw&&r.sy<H.y+H.h&&H.y<r.sy+r.sh}
    if(fy>=H.fy+TH*9)return false;const s=c3S(fy);if(s<=0)return false;const r=v?d[4](s,c3X(v[0],fy)-A[0]*s,c3Y(fy)-A[1]*s):d[4](s,C3.cx-C3.tx*s,c3Y(fy)-fy*s);return!!r&&r[0]<H.x+H.w&&H.x<r[0]+r[2]&&r[1]<H.y+H.h&&H.y<r[1]+r[3]});
  if(C3.sheet)c3Pad('U');ctx.save();
  for(const d of L){const v=C3.a?d[8]:null,A=v?d[6]:null,fy=v?v[1]:d[2]!=null?d[2]:d[0],up=cur.rise&&d[6]&&!d[3]?riseAt(d[6][0],d[6][1]):0,s=c3S(fy,up),ox=v?c3X(v[0],fy,up)-A[0]*s:C3.cx-C3.tx*s,oy=v?c3Y(fy,up)-A[1]*s:c3Y(fy,up)-fy*s;if(s<=0)continue;
    // what stands below the bottom edge is right against the lens, and drawn enormous: leave out whatever cannot be seen
    if(!d[3]){const r=d[4]&&d[4](s,ox,oy);if(r?r[1]>ch||r[0]>cw+12*s||r[0]+r[2]<-12*s||r[1]+r[3]<0:c3Y(fy,up)-(d[5]||96)*s>ch)continue}
    C3.vx0=-ox/s;C3.vx1=(cw-ox)/s;
    const near=H&&d[4]&&fy>H.fy+3&&fy<H.fy+TH*9;C3.fgL=d[4]?Math.max(0,Math.min(3,Math.round((c3Y(fy)-ch*.74)/(ch*.07)))):0;
    if(d[3]){const b=d[3];if(b.m3M&&B3.ok){let r;const fa=deep&&(b.p3||!hero)?1:b.p3?b.fw?b3Fade(b.fw,H,b.fw.py):b.see?b3Fade(b,H,fy):1:b3Fade(b,hero||H,fy),go=()=>{ctx.globalAlpha=fa;r=b3Draw(b);ctx.globalAlpha=1};if(deep&&fa>.98)phsDraw(deep,d,go);else if(deep)go();else if((near||fa<.98)&&H&&b._r)c3Peek(H,[b._r.sx,b._r.sy,b._r.sw,b._r.sh],go);else go();{const q=cur.rise?riseAt(b.px!=null?b.px:b.x,b.py!=null?b.py:b.y):0;if(q){const k=c3S(fy,q);ctx.setTransform(k,0,0,k,v?c3X(v[0],fy,q)-A[0]*k:C3.cx-C3.tx*k,v?c3Y(fy,q)-A[1]*k:c3Y(fy,q)-fy*k)}else ctx.setTransform(s,0,0,s,ox,oy)}if(b.p3){p3After(b,r);continue}if(b.foot&&trnFootOn(b.foot))blit(b.foot,b.px,b.py+2);if(b.over){ctx.globalAlpha=fa;b.over(b,b.img);ctx.globalAlpha=1}if(fa>.6)b3Glow(b);
      if(r){const im=b.img;hits.push({x:b.px-im.width/2,y:b.py-im.height,w:im.width,h:im.height,ref:{t:'bld',b},prop:1,sx:r.sx,sy:r.sy,sw:r.sw,sh:r.sh})}continue}
      c3Side(b)}
    ctx.setTransform(s,0,0,s,ox,oy);const n0=hits.length;if(deep&&d[4]&&deep.length)phsDraw(deep,d,()=>{ctx.setTransform(s,0,0,s,ox,oy);d[1]()});else if(near)c3Peek(H,d[4](s,ox,oy),()=>{ctx.setTransform(s,0,0,s,ox,oy);d[1]()});else d[1]();
    for(let i=n0;i<hits.length;i++){const h=hits[i];h.sx=h.x*s+ox;h.sy=h.y*s+oy;h.sw=h.w*s;h.sh=h.h*s}}
  C3.fgL=0;ctx.restore();if(C3.sheet){c3Pad(null);ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(GX.on?GX.L.U:C3.cv.U,0,0)}ctx.setTransform(1,0,0,1,0,0);c3Air()}
// trees right in front of the lens go dark and soft, as foreground foliage does in a photograph, so the eye passes over them
const shadeCache=new WeakMap();
function c3Shade(im,l){let a=shadeCache.get(im);if(!a)shadeCache.set(im,a=[]);if(a[l])return a[l];const c=document.createElement('canvas'),p=2;c.width=im.width+p*2;c.height=im.height+p*2;
  const g=c.getContext('2d');if(l>1)g.filter='blur('+(l-1)*.6+'px)';g.drawImage(im,p,p);g.filter='none';g.globalCompositeOperation='source-atop';g.fillStyle='rgba(18,32,16,'+[0,.3,.5,.66][l]+')';g.fillRect(0,0,c.width,c.height);
  const o=document.createElement('canvas');o.width=im.width;o.height=im.height;o.getContext('2d').drawImage(c,-p,-p);return a[l]=o}
// ---- buildings are boxes: the side wall facing the lens shows, in perspective, and turns as you walk past ----
// The sprite is the front of the box. Its lower part is the wall that stands up; the rest is roof seen from above, which
// already stands for the building's depth. The side wall is that standing part, made from the sprite's own outermost wall
// pixels (darkened, as it faces away from the light), drawn in thin slices from the front corner back to the rear one.
const sideCache=new WeakMap();
function sideOf(im){let c=sideCache.get(im);if(c)return c;const w=im.width,h=im.height,g0=document.createElement('canvas');g0.width=w;g0.height=h;const g=g0.getContext('2d');g.drawImage(im,0,0);
  const D=g.getImageData(0,0,w,h).data,hv=Math.max(6,Math.round(h*.42)),y0=h-hv,mk=()=>{const k=document.createElement('canvas');k.width=1;k.height=hv;return k};
  const out={hv,L:mk(),R:mk(),xl:null,xr:null},xs={L:[],R:[]};
  for(const side of['L','R']){const k=out[side].getContext('2d'),id=k.createImageData(1,hv);
    for(let y=0;y<hv;y++){let x=side==='L'?0:w-1;const dx=side==='L'?1:-1;while(x>=0&&x<w&&D[((y0+y)*w+x)*4+3]<128)x+=dx;
      if(x>=0&&x<w){const xi=Math.max(0,Math.min(w-1,x+dx*2)),i=((y0+y)*w+xi)*4,sh=.62+.1*(y/hv);id.data[y*4]=D[i]*sh;id.data[y*4+1]=D[i+1]*sh;id.data[y*4+2]=Math.min(255,D[i+2]*sh*1.05);id.data[y*4+3]=255;xs[side].push(x)}}
    k.putImageData(id,0,0)}
  const med=a=>{if(!a.length)return null;const b=[...a].sort((p,q)=>p-q);return b[b.length>>1]};
  out.xl=med(xs.L);out.xr=med(xs.R);sideCache.set(im,out);return out}
function c3Side(b){const im=b._im||frameOf(b.img,b.x);if(!im)return;const S=sideOf(im);if(S.xl==null)return;
  const left=b.px-im.width/2,eR=left+S.xr+1,eL=left+S.xl,fy=b.py;
  // only the low part of the wall shows: past that the eaves would cover it, and the painted roof cannot turn with it
  const full=Math.max(1,b.dep||2)*TH,rise=c3Y(fy)-c3Y(fy-full),lim=S.hv*c3S(fy)*.45,yb=fy-full*Math.min(1,lim/Math.max(1,rise));
  let ex,tex;if(eR<C3.tx){ex=eR;tex=S.R}else if(eL>C3.tx){ex=eL;tex=S.L}else return;
  const N=8;ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
  for(let i=N-1;i>=0;i--){const ya=fy+(yb-fy)*i/N,yc=fy+(yb-fy)*(i+1)/N,ym=(ya+yc)/2,s=c3S(ym),Xa=c3X(ex,ya),Xb=c3X(ex,yc),x0=Math.min(Xa,Xb),wd=Math.abs(Xb-Xa);if(wd<.3)continue;
    ctx.drawImage(tex,0,0,1,S.hv,Math.floor(x0),c3Y(ym)-S.hv*s,Math.ceil(wd)+1,S.hv*s)}}
// lay a world layer onto the ground plane, one band of rows at a time: each band keeps its own width scale
function c3Proj(k,smooth,step){if(GX.on){gxGround(k,smooth);return}const src=C3.cv[k];if(!src)return;if(C3.a){trnLay(src,smooth,step);return}step=step||1;ctx.imageSmoothingEnabled=!!smooth;
  const by=C3.by,bx=C3.bx,bw=C3.bw;let r0=0,Y0=Math.round(c3Y(by));
  for(let r=0;r<C3.bh;r+=step){const r1=Math.min(C3.bh,r+step),Y1=Math.round(c3Y(by+r1));if(Y1<=Y0&&r1<C3.bh)continue;
    if(Y1>0&&Y0<ch&&Y1>Y0){const s=c3S(by+(r0+r1)/2);let xl=C3.tx-C3.cx/s,xr=C3.tx+(cw-C3.cx)/s;xl=Math.max(xl,bx);xr=Math.min(xr,bx+bw);
      if(xr>xl)ctx.drawImage(src,xl-bx,r0,xr-xl,r1-r0,C3.cx+(xl-C3.tx)*s,Y0,(xr-xl)*s,Y1-Y0)}
    r0=r1;Y0=Y1}
  ctx.imageSmoothingEnabled=false}
// the end of the frame: the foliage right at the lens, and where everything clickable has landed
function c3Compose(){C3.air=false;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';c3Foreground();
  // hits drawn in world layers stand where the ground under their feet lands
  for(const h of hits)if(h.sx==null&&C3.a){const v=trnV(h.x+h.w/2,h.y+h.h),s=c3S(v[1]);h.sx=c3X(v[0],v[1])-h.w*s/2;h.sy=c3Y(v[1])-h.h*s;h.sw=h.w*s;h.sh=h.h*s}else if(h.sx==null){const fy=h.y+h.h,s=c3S(fy);h.sx=c3X(h.x+h.w/2,fy)-h.w*s/2;h.sy=c3Y(fy)-h.h*s;h.sw=h.w*s;h.sh=h.h*s}
  SC=c3SC;C3.mid=0;offX=c3OX;offY=c3OY}
function c3End(){C3.active=false}
// ---- the foreground: dark, soft foliage right in front of the lens, sliding past faster than the world ----
// It sits closer to the camera than the nearest ground, so it gets a bigger scale and moves more as the camera pans.
const fgCache=new WeakMap();
function fgOf(im){let c=fgCache.get(im);if(c)return c;c=document.createElement('canvas');const p=6;c.width=im.width+p*2;c.height=im.height+p*2;const g=c.getContext('2d');
  g.filter='blur(1.1px) brightness(.5) contrast(1.2)';g.drawImage(im,p,p);g.filter='none';g.globalCompositeOperation='source-atop';g.fillStyle='rgba(16,34,12,.72)';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';fgCache.set(im,c);return c}
function c3Foreground(){if(!trees.length||cur.indoor||cur.dark)return;if(cur.fore){cur.fore();return}const sB=c3S(c3InvV(0,ch)[1]),sF=sB*1.7,span=210;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;ctx.globalAlpha=.92;
  const a=Math.floor((C3.tx-C3.cx/sF)/span)-1,b=Math.ceil((C3.tx+(cw-C3.cx)/sF)/span)+1;
  for(let i=a;i<=b;i++){const h=hash(i*13+7,cur.id.length*5+3);if(h<.35)continue;const t=trees[Math.floor(h*977)%trees.length],im=fgOf(t.img),wx=i*span+(h-.5)*120;
    const X=C3.cx+(wx-C3.tx)*sF,w=im.width*sF,hh=im.height*sF,Y=ch+hh*(.42+.2*hash(i,9));if(X+w/2<0||X-w/2>cw)continue;ctx.drawImage(im,X-w/2,Y-hh,w,hh)}
  ctx.restore();ctx.imageSmoothingEnabled=false}
