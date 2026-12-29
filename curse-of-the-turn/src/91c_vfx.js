// ================= ability effects, built from the ground up =================
// Everything an ability shows is drawn here, on top of the finished picture, at the screen's own sharpness (not the world's
// big pixels), in light: glow that adds, trails, sparks, debris that falls and bounces, marks left on the ground, and light
// thrown on the scene around it. The rules of the game never read any of this.
//
// Every effect has the same four beats: a GATHER at the caster, a TRAVEL with a trail, an IMPACT (flash, ring, sparks,
// debris, light, a kick of the camera), and an AFTERGLOW that lingers a moment. Each job has its own look:
//   Warrior  steel and dust     crescents, cracks in the ground, flung stone        white-gold and amber
//   Archer   wind and feather   thin straight lines, a sight closing, arrows that stay stuck   pale gold and leaf green
//   Thief    shadow and glint   ink smoke, a line too fast to see, one white glint   violet-black and cold steel
//   Mage     the arcane         circles and runes, orbs with spirals, forked lightning, fire   violet, magenta, storm yellow, ember
// Points are world px on the ground (x, y) with a height z above it, so things land where they should under the 3D camera.
const VF={p:[],fx:[],lt:[],hold:[],sp:{},pulse:null};
const VFC={white:[255,255,255],steel:[255,244,216],amber:[255,184,74],hot:[255,120,40],dust:[196,178,144],stone:[120,112,104],
 gold:[255,206,84],wind:[128,236,116],wood:[110,74,44],shadow:[86,54,120],ink:[30,18,42],violet:[156,84,255],mag:[255,64,204],
 fire:[255,112,24],red:[232,52,16],ember:[255,196,90],zap:[255,232,110],cold:[214,220,236],smoke:[150,148,160],smoke2:[108,98,128]};
const vfRGB=c=>typeof c==='string'?[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]:c;
const vfCss=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+Math.max(0,Math.min(1,a)).toFixed(3)+')';
const vfR=(a,b)=>a+Math.random()*(b-a),vfN=n=>QFAST?Math.ceil(n*.45):n,vfEo=k=>1-(1-k)*(1-k),vfEo3=k=>1-Math.pow(1-k,3),vfCl=k=>Math.max(0,Math.min(1,k));
// soft sprites, one per colour: g a glow, h a hot core, m a puff of smoke
function vfSpr(c,k){const id=k+c[0]+','+c[1]+','+c[2];let s=VF.sp[id];if(s)return s;s=VF.sp[id]=document.createElement('canvas');s.width=s.height=64;
  const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32),A=k==='g'?[[0,1],[.18,.6],[.45,.2],[.75,.05],[1,0]]:k==='h'?[[0,1],[.45,.95],[.75,.3],[1,0]]:[[0,.6],[.5,.38],[.82,.12],[1,0]];
  for(const[o,a]of A)r.addColorStop(o,vfCss(c,a));g.fillStyle=r;g.fillRect(0,0,64,64);return s}
// world -> screen
const vfS=y=>C3.active?c3S(C3.a?C3.ty:y):SC;
function vfP(x,y,z){const q=w2s(x,y);if(z)q[1]-=z*(C3.a&&C3.active?c3S(trnV(x,y)[1]):vfS(y));return q}
// where somebody is: feet on the ground, as drawn this frame
const vfE=e=>[(e.rx+(e.lx||0))*TW+12,(e.ry+(e.ly||0))*TH+TH-3],vfT=(x,y)=>[x*TW+12,y*TH+TH-3];
// keep a shoved body where it was until the blow that shoves it has landed
function vfHold(e,t){if(!e||e.hero)return;VF.hold.push({e,x:e.rx,y:e.ry,t})}

// ---------- the pieces ----------
function vfFx(life,draw,o){o=o||{};const f={t:-(o.delay||0),life,draw,so:o.so,upd:o.upd};VF.fx.push(f);return f}
function vfLight(x,y,r,c,a,life,delay){VF.lt.push({x,y,r,c,a,life:life||.3,t:-(delay||0)})}
function vfPulse(c,a){VF.pulse={c,a,t:0}}
// the whole scene dips for a moment, so the spell is the brightest thing in it
function vfDim(a,life,delay){VF.dim={a,life:life||.4,t:-(delay||0)}}
// a particle. k: spark (a streak), dot (a glowing mote), smoke, chip (a solid bit that falls and bounces)
function vfPart(k,x,y,z,vx,vy,vz,o){if(VF.p.length>900)return;VF.p.push(Object.assign({k,x,y,z,vx,vy:vy*.5,vz,g:0,dr:1.5,t:0,life:.5,c:VFC.white,s:1.5,a:1,rot:Math.random()*6.28,vr:vfR(-9,9)},o))}
// n of them thrown out from a point: all round, or in a fan about `dir` (radians, on the ground) of half-width `sp`
function vfSpray(k,n,x,y,z,o){n=vfN(n);for(let i=0;i<n;i++){const a=o.dir==null?Math.random()*6.283:o.dir+vfR(-1,1)*(o.sp==null?.5:o.sp),v=vfR(o.v0||0,o.v||100),c=Array.isArray(o.c[0])?o.c[(Math.random()*o.c.length)|0]:o.c;
    vfPart(k,x+vfR(-1,1)*(o.jx||0),y+vfR(-1,1)*(o.jx||0)*.5,z+vfR(0,o.jz||0),Math.cos(a)*v,Math.sin(a)*v,vfR(o.up0||0,o.up||0),{g:o.g||0,dr:o.dr==null?1.5:o.dr,life:vfR(o.l0||.25,o.l||.5),c,s:vfR(o.s0||1,o.s||2),s1:o.s1,a:o.a||1,bn:o.bn,hot:o.hot})}}
function vfGlow(x,y,z,r,c,a,white){if(a<=.004)return;const q=vfP(x,y,z),s=vfS(y)*r;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(vfSpr(c,'g'),q[0]-s,q[1]-s,s*2,s*2);
  if(white){const w=s*.42;ctx.globalAlpha=Math.min(1,a*white);ctx.drawImage(vfSpr(VFC.white,'h'),q[0]-w,q[1]-w,w*2,w*2)}ctx.globalAlpha=1}
// colour is laid down first, so it still reads as its own colour on bright ground, and the light is added over it
function vfInk2(fn){if(VF.mode!=='lighter'){return}ctx.globalCompositeOperation='source-over';fn();ctx.globalCompositeOperation='lighter'}
// a ring lying on the ground (or a piece of one from a0 to a1), of radius r and width w
function vfRing(x,y,z,r,w,c,a,a0,a1,taper){if(a<=.004||r<=0)return;a0=a0==null?0:a0;a1=a1==null?6.2832:a1;const n=Math.max(10,Math.min(44,Math.round(r*.9*Math.abs(a1-a0)/6.283)+8)),O=[],I=[];
  for(let i=0;i<=n;i++){const u=i/n,g=a0+(a1-a0)*u,ww=taper?w*Math.sin(Math.PI*u):w,ro=r+ww/2,ri=Math.max(0,r-ww/2);O.push(vfP(x+Math.cos(g)*ro,y+Math.sin(g)*ro*.5,z));I.push(vfP(x+Math.cos(g)*ri,y+Math.sin(g)*ri*.5,z))}
  ctx.beginPath();ctx.moveTo(O[0][0],O[0][1]);for(let i=1;i<=n;i++)ctx.lineTo(O[i][0],O[i][1]);for(let i=n;i>=0;i--)ctx.lineTo(I[i][0],I[i][1]);ctx.closePath();vfInk2(()=>{ctx.fillStyle=vfCss(c,a*.55);ctx.fill()});ctx.fillStyle=vfCss(c,a);ctx.fill()}
// a ring standing up, facing us
function vfHoop(x,y,z,r,w,c,a,sx,sy){if(a<=.004||r<=0)return;const q=vfP(x,y,z),s=vfS(y);ctx.beginPath();ctx.ellipse(q[0],q[1],r*s*(sx||1),r*s*(sy||1),0,0,6.2832);ctx.lineWidth=Math.max(.6,w*s);vfInk2(()=>{ctx.strokeStyle=vfCss(c,a*.55);ctx.stroke()});ctx.strokeStyle=vfCss(c,a);ctx.stroke()}
// a line through world points, drawn as light: a wide soft halo, a body, a white core
function vfStroke(pts,c,w,a,core){if(a<=.004||pts.length<2)return;const s=vfS(pts[0][1]);ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
  for(let i=0;i<pts.length;i++){const q=vfP(pts[i][0],pts[i][1],pts[i][2]);if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])}
  vfInk2(()=>{ctx.strokeStyle=vfCss(c,a*.5);ctx.lineWidth=w*s*1.9;ctx.stroke()});ctx.strokeStyle=vfCss(c,a*.22);ctx.lineWidth=w*s*3.4;ctx.stroke();ctx.strokeStyle=vfCss(c,a*.7);ctx.lineWidth=w*s*1.5;ctx.stroke();
  if(core!==0){ctx.strokeStyle=vfCss(VFC.white,a*(core||1));ctx.lineWidth=Math.max(.6,w*s*.5);ctx.stroke()}}
// a ribbon through world points [x,y,z,width]: tapered, with a white heart
function vfRibbon(pts,c,a,core){if(a<=.004||pts.length<2)return;const S=pts.map(p=>{const q=vfP(p[0],p[1],p[2]);q[2]=p[3]*vfS(p[1])*.5;return q}),n=S.length,L=[],R=[];
  for(let i=0;i<n;i++){const A=S[Math.max(0,i-1)],B=S[Math.min(n-1,i+1)];let dx=B[0]-A[0],dy=B[1]-A[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;L.push([S[i][0]-dy*S[i][2],S[i][1]+dx*S[i][2]]);R.push([S[i][0]+dy*S[i][2],S[i][1]-dx*S[i][2]])}
  const fill=(k,col)=>{ctx.beginPath();for(let i=0;i<n;i++){const x=S[i][0]+(L[i][0]-S[i][0])*k,y=S[i][1]+(L[i][1]-S[i][1])*k;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}for(let i=n-1;i>=0;i--)ctx.lineTo(S[i][0]+(R[i][0]-S[i][0])*k,S[i][1]+(R[i][1]-S[i][1])*k);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
  vfInk2(()=>fill(1.25,vfCss(c,a*.5)));fill(1.9,vfCss(c,a*.2));fill(1,vfCss(c,a*.85));if(core!==0)fill(.4,vfCss(VFC.white,a*(core||.9)))}
// a star of light: n thin rays
function vfStar(x,y,z,r,c,a,rot,n,thin){if(a<=.004)return;const q=vfP(x,y,z),s=vfS(y)*r;n=n||4;ctx.fillStyle=vfCss(c,a);
  for(let i=0;i<n;i++){const g=(rot||0)+i*Math.PI/n*2/(n%2?1:1),cx=Math.cos(g),cy=Math.sin(g),w=s*(thin||.09);ctx.beginPath();ctx.moveTo(q[0]+cx*s,q[1]+cy*s);ctx.lineTo(q[0]-cy*w,q[1]+cx*w);ctx.lineTo(q[0]-cx*s*.2,q[1]-cy*s*.2);ctx.lineTo(q[0]+cy*w,q[1]-cx*w);ctx.closePath();ctx.fill()}}
// forked lightning between two points, drawn afresh every 1/24 s
function vfHash(n){n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)}
function vfBolt(a,b,seed,amp,segs){const P=[],n=segs||9,dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy*2)||1,px=-dy*2/d,py=dx/d;
  for(let i=0;i<=n;i++){const u=i/n,e=Math.sin(Math.PI*u),j=(vfHash(seed+i*7.3)-.5)*2*amp*e,k=(vfHash(seed+i*3.1+50)-.5)*2*amp*e;P.push([a[0]+dx*u+px*j,a[1]+dy*u+py*j*.5,a[2]+(b[2]-a[2])*u+k])}return P}
function vfBoltDraw(a,b,seed,c,w,al,amp){const P=vfBolt(a,b,seed,amp||8);vfStroke(P,c,w,al);
  for(let j=0;j<2;j++){const i=2+((vfHash(seed+j*91)*5)|0),p=P[i],g=vfHash(seed+j*13)*6.283,l=amp*(1.6+vfHash(seed+j)*1.8);vfStroke(vfBolt(p,[p[0]+Math.cos(g)*l,p[1]+Math.sin(g)*l*.5,Math.max(0,p[2]+(vfHash(seed+j*5)-.5)*l)],seed+j*17,amp*.4,4),c,w*.55,al*.7)}}

// ---------- every frame ----------
function vfTick(dt,real){
  for(let i=VF.hold.length-1;i>=0;i--){const h=VF.hold[i];h.t-=real;if(h.t<=0||h.e.dead){VF.hold.splice(i,1);continue}h.e.rx=h.x;h.e.ry=h.y}
  // the old thin arrows and zig-zag lines, from anyone at all, become the new ones
  for(const a of arrows)if(!a.img&&!a._v){a._v=1;vfShaft([a.x1,a.y1+8,14],[a.x2,a.y2+8,12],{c:a.col?vfRGB(a.col):VFC.gold,big:a.big,dur:.12})}
  for(const b of bolts)if(!b.rope&&!b._v){b._v=1;const c=b.c?vfRGB(b.c):[150,190,255],A=[b.x1,b.y1+8,16],B=[b.x2,b.y2+8,14];
    if(b.c===WPN.staff.col)vfOrb(A,B,{c,c2:VFC.ember,dur:.1,r:5,pop:.7});else{vfFx(.22,k=>vfBoltDraw(A,B,Math.floor(T*24),c,1.3,1-k*k,7));vfBurstAt(B[0],B[1],B[2],c,.6);vfLight(B[0],B[1],60,c,.6,.2)}}
  for(let i=VF.p.length-1;i>=0;i--){const p=VF.p[i];p.t+=dt;if(p.t>p.life){VF.p.splice(i,1);continue}
    p.vz-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const d=Math.max(0,1-p.dr*dt);p.vx*=d;p.vy*=d;if(p.k==='smoke')p.vz*=d;p.rot+=p.vr*dt;
    if(p.z<0){p.z=0;if(p.bn){p.vz=-p.vz*p.bn;p.vx*=.45;p.vy*=.45;p.vr*=.5;p.bn=p.bn>.2?p.bn*.4:0}else{p.vz=0;p.vx*=.3;p.vy*=.3;p.vr=0}}}
  for(let i=VF.fx.length-1;i>=0;i--){const f=VF.fx[i];f.t+=dt;if(f.t>f.life)VF.fx.splice(i,1);else if(f.t>=0&&f.upd)f.upd(dt,f.t)}
  for(let i=VF.lt.length-1;i>=0;i--){VF.lt[i].t+=dt;if(VF.lt[i].t>VF.lt[i].life)VF.lt.splice(i,1)}
  if(VF.pulse){VF.pulse.t+=dt;if(VF.pulse.t>.32)VF.pulse=null}if(VF.dim){VF.dim.t+=dt;if(VF.dim.t>VF.dim.life)VF.dim=null}}
// the light an effect throws on the ground and on whoever stands near (drawn with the lamps, in the world)
function vfLights(){for(const l of VF.lt){if(l.t<0)continue;const k=l.t/l.life,a=l.a*(1-k)*(1-k)*(k<.12?k/.12:1);if(a<.01)continue;const im=vfSpr(l.c,'g'),r=l.r*(.8+.2*k),R=r*1.5;trnAt(l.x,l.y,()=>{ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(.5,a*.42);ctx.drawImage(vfSpr(VFC.ink,'g'),l.x-R,l.y-6-R*.7,R*2,R*1.4);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a);ctx.drawImage(im,l.x-r,l.y-6-r*.7,r*2,r*1.4)})}ctx.globalAlpha=1}
// on top of the finished picture
function vfDraw(){if(!VF.fx.length&&!VF.p.length&&!VF.pulse&&!VF.dim)return;ctx.save();ctx.imageSmoothingEnabled=true;VF.mode='so';
  if(VF.dim&&VF.dim.t>=0){const k=VF.dim.t/VF.dim.life;ctx.globalAlpha=VF.dim.a*(k<.15?k/.15:Math.pow(1-(k-.15)/.85,1.5));ctx.fillStyle='#07040c';ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1}
  // what sits on the world and takes its light away: marks on the ground, smoke, flung stone
  for(const f of VF.fx)if(f.so&&f.t>=0)f.draw(f.t/f.life,f.t);
  for(const p of VF.p){const k=p.t/p.life;if(p.k==='smoke'){const q=vfP(p.x,p.y,p.z),s=vfS(p.y)*(p.s+((p.s1||p.s*2)-p.s)*vfEo(k));ctx.globalAlpha=p.a*Math.min(1,k*6)*(1-k)*(1-k*.3);ctx.drawImage(vfSpr(p.c,'m'),q[0]-s,q[1]-s*.8,s*2,s*1.6)}
    else if(p.k==='chip'){const q=vfP(p.x,p.y,p.z),s=vfS(p.y)*p.s,c=Math.cos(p.rot),n=Math.sin(p.rot);ctx.globalAlpha=p.a*(k>.7?(1-k)/.3:1);ctx.fillStyle=vfCss(p.c,1);ctx.beginPath();ctx.moveTo(q[0]+c*s,q[1]+n*s);ctx.lineTo(q[0]-n*s*.55,q[1]+c*s*.55);ctx.lineTo(q[0]-c*s,q[1]-n*s);ctx.lineTo(q[0]+n*s*.55,q[1]-c*s*.55);ctx.closePath();ctx.fill();if(s>2.4){ctx.strokeStyle='rgba(20,14,10,.8)';ctx.lineWidth=Math.max(1,s*.22);ctx.lineJoin='round';ctx.stroke();ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(q[0]-s*.45,q[1]-s*.45,s*.5,s*.4)}
      if(p.hot){ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(q[0]-s*.3,q[1]-s*.3,s*.6,s*.6)}}}
  // light
  ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';VF.mode='lighter';
  for(const f of VF.fx)if(!f.so&&f.t>=0)f.draw(f.t/f.life,f.t);
  ctx.lineCap='round';
  for(const p of VF.p){const k=p.t/p.life;if(p.k==='spark'){const tl=Math.min(.055,p.t),a=vfP(p.x,p.y,p.z),b=vfP(p.x-p.vx*tl,p.y-p.vy*tl,Math.max(0,p.z-p.vz*tl)),s=vfS(p.y);ctx.strokeStyle=vfCss(p.c,p.a*(1-k));ctx.lineWidth=Math.max(.7,p.s*s*(1-k*.6));ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
      if(p.hot){ctx.strokeStyle=vfCss(VFC.white,p.a*(1-k)*.8);ctx.lineWidth=Math.max(.5,p.s*s*.4);ctx.stroke()}}
    else if(p.k==='dot'){const q=vfP(p.x,p.y,p.z),s=vfS(p.y)*p.s*(1.6-k*.6)*(p.hot?1+.3*Math.sin(p.t*40+p.rot):1);ctx.globalAlpha=Math.min(1,p.a*(1-k)*(k<.1?k*10:1));ctx.drawImage(vfSpr(p.c,'g'),q[0]-s*2,q[1]-s*2,s*4,s*4);if(p.hot){ctx.drawImage(vfSpr(VFC.white,'h'),q[0]-s*.6,q[1]-s*.6,s*1.2,s*1.2)}ctx.globalAlpha=1}}
  if(VF.pulse){const k=VF.pulse.t/.32,g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.72);g.addColorStop(0,vfCss(VF.pulse.c,0));g.addColorStop(1,vfCss(VF.pulse.c,VF.pulse.a*(1-k)*(1-k)));ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch)}
  ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false}

// ---------- shared beats ----------
// a blow lands: a flash, a star, a ring on the ground, sparks
function vfBurstAt(x,y,z,c,pow,dir,c2){pow=pow||1;const rot=Math.random()*3;
  vfFx(.2,k=>{vfGlow(x,y,z,(10+22*vfEo(k))*pow,c,(1-k)*1.1,1-k);vfStar(x,y,z,(12+16*vfEo(k))*pow,VFC.white,(1-k)*(1-k),rot,4,.07)});
  vfFx(.3,k=>vfRing(x,y,.5,(5+24*vfEo3(k))*pow,3.4*(1-k)+.4,c,(1-k)*.75));
  vfSpray('spark',10*pow,x,y,z,{dir,sp:dir==null?null:.9,v0:70,v:210*Math.sqrt(pow),up0:-10,up:90,g:260,l0:.16,l:.4,c:c2?[c,c2,VFC.white]:[c,VFC.white],s0:1,s:1.9,hot:1})}
// dust kicked up off the ground
function vfDust(x,y,n,v,c){vfSpray('smoke',n,x,y,1,{v0:6,v:v||30,up0:6,up:22,l0:.45,l:.9,c:c||VFC.dust,s0:3,s:6,s1:13,a:.42,dr:2.4,jx:4})}
// an arrow in flight: wood and steel you can see, and the air it parts
function vfShaft(A,B,o){o=o||{};const dur=o.dur||.12,dl=o.delay||0,c=o.c||VFC.gold,dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],L=Math.hypot(dx,dy*2,dz)||1,ux=dx/L,uy=dy/L,uz=dz/L,len=o.big?16:12;
  const at=u=>[A[0]+dx*u,A[1]+dy*u,A[2]+dz*u];
  vfFx(dur,k=>{const h=at(k),t=[h[0]-ux*len,h[1]-uy*len,h[2]-uz*len],f=[h[0]-ux*(len-3),h[1]-uy*(len-3),h[2]-uz*(len-3)],s=vfS(h[1]),a=vfP(...h),b=vfP(...t),e=vfP(...f);
    ctx.globalAlpha=1;ctx.lineCap='butt';ctx.strokeStyle='#3a2616';ctx.lineWidth=Math.max(1,(o.big?1.7:1.2)*s);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
    ctx.strokeStyle='#f4ecd8';ctx.lineWidth=Math.max(1.4,(o.big?3.4:2.6)*s);ctx.beginPath();ctx.moveTo(e[0],e[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
    const n=vfP(h[0]+ux*3,h[1]+uy*3,h[2]+uz*3);ctx.strokeStyle='#dfe6f0';ctx.lineWidth=Math.max(1.4,2.2*s);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(n[0],n[1]);ctx.stroke()},{so:1,delay:dl});
  vfFx(dur+.16,(k,t)=>{const u=Math.min(1,t/dur),u0=Math.max(0,t<dur?u-.45:u-.45+(t-dur)/.16*.45),h=at(u),m=at((u+u0)/2),b=at(u0),a=t<dur?1:1-(t-dur)/.16;vfRibbon([[b[0],b[1],b[2],0],[m[0],m[1],m[2],o.big?2.4:1.4],[h[0],h[1],h[2],o.big?3:1.8]],c,a*.9,.45)},{delay:dl});
  if(o.hit!==0)later(dl+dur,()=>{vfBurstAt(B[0],B[1],B[2],c,o.big?.9:.6,Math.atan2(-dy*2,-dx));vfSpray('chip',o.big?5:3,B[0],B[1],B[2],{dir:Math.atan2(-dy*2,-dx),sp:1,v0:20,v:70,up0:30,up:90,g:420,l0:.4,l:.7,c:[VFC.wood,[244,236,216]],s0:.8,s:1.6,bn:.3})})}
// a ball of force in flight, with two threads wound round it
function vfOrb(A,B,o){o=o||{};const dur=o.dur||.14,dl=o.delay||0,c=o.c||VFC.violet,c2=o.c2||VFC.mag,r=o.r||8,dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],L=Math.hypot(dx,dy*2)||1,px=-dy*2/L,py=dx/L;
  const at=u=>[A[0]+dx*u,A[1]+dy*u,A[2]+dz*u+(o.arc||0)*Math.sin(Math.PI*u)];let shed=0;
  vfFx(dur+.14,(k,t)=>{const u=Math.min(1,t/dur),h=at(u),fade=t<dur?1:1-(t-dur)/.14,R=[];
      for(let i=0;i<=8;i++){const v=Math.max(0,u-.5*(1-i/8)*(t<dur?1:fade)),p=at(v);R.push([p[0],p[1],p[2],r*.55*(i/8)])}vfRibbon(R,c,fade*.85,.7);
      if(t<dur)for(const sg of[-1,1]){const H=[];for(let i=0;i<=10;i++){const v=Math.max(0,u-.34*(1-i/10)),p=at(v),ph=v*L*.16+T*30,w=r*.75*sg;H.push([p[0]+px*Math.sin(ph)*w,p[1]+py*Math.sin(ph)*w*.5,p[2]+Math.cos(ph)*w])}vfStroke(H,c2,.7,.75,.5)}
      if(t<dur){vfGlow(h[0],h[1],h[2],r*2.6,c,1,1.1);vfGlow(h[0],h[1],h[2],r*5,c,.28)}},
    {delay:dl,upd:(dt,t)=>{if(t>dur)return;shed+=dt*90;const u=Math.min(1,t/dur),h=at(u);while(shed>1){shed--;vfPart('dot',h[0]+vfR(-3,3),h[1]+vfR(-2,2),h[2]+vfR(-3,3),vfR(-20,20),vfR(-20,20),vfR(-10,20),{life:vfR(.2,.45),c:Math.random()<.5?c:c2,s:vfR(.7,1.4),hot:Math.random()<.3})}}});
  if(o.pop)later(dl+dur,()=>{vfBurstAt(B[0],B[1],B[2],c,o.pop,null,c2);vfLight(B[0],B[1],70*o.pop,c,.7,.25)})}
// motes drawn in to a point, and a ring of runes turning on the ground under the caster
function vfGather(x,y,z,c,c2,dur,n){const M=[];for(let i=0;i<(n||12);i++)M.push([Math.random()*6.283,vfR(16,28),vfR(-10,14),vfR(4,9)]);
  vfFx(dur,k=>{const e=vfEo(k);for(const m of M){const g=m[0]+e*m[3],r=m[1]*(1-e);vfGlow(x+Math.cos(g)*r,y+Math.sin(g)*r*.5,z+m[2]*(1-e),2.2,Math.random()<.5?c:c2,.9*Math.min(1,k*5),.8)}vfGlow(x,y,z,4+9*e,c,.5+.5*e,e)})}
function vfRunes(x,y,r,c,life,spin,pts){const n=pts||6;vfFx(life,(k,t)=>{const a=Math.min(1,k*6)*(1-k)*(1-k)*1.6,g=t*(spin||3);vfRing(x,y,.4,r,1.1,c,a*.9);vfRing(x,y,.4,r*.72,.7,c,a*.6);
    for(let i=0;i<n;i++){const an=g+i/n*6.283;vfStroke([[x+Math.cos(an)*r*.72,y+Math.sin(an)*r*.36,.4],[x+Math.cos(an)*r,y+Math.sin(an)*r*.5,.4]],c,.6,a,.6)}
    const tri=[];for(let i=0;i<=3;i++){const an=-g*.7+i/3*6.283;tri.push([x+Math.cos(an)*r*.72,y+Math.sin(an)*r*.36,.4])}vfStroke(tri,c,.5,a*.8,.4)})}

// the ground left black where something burned
function vfScorch(x,y,r,life){vfFx(life,k=>{const q=vfP(x,y,.3),s=vfS(y)*r;ctx.globalAlpha=Math.min(1,k*14)*(1-k)*.95;ctx.drawImage(vfSpr([14,8,4],'h'),q[0]-s,q[1]-s*.5,s*2,s);ctx.globalAlpha=1},{so:1})}
// a standing flame: five tongues that lick and lean
function vfFlame(x,y,sz,life,delay){const ph0=Math.random()*9;vfFx(life,(k,t)=>{const a=Math.min(1,k*12)*Math.pow(1-k,.8),hgt=(30+30*vfEo(Math.min(1,k*4)))*(1-.35*k)*sz;
    for(let i=0;i<5;i++){const ox=(i-2)*3.8*sz,ph=ph0+t*26+i*1.9,hh=hgt*(1-Math.abs(i-2)*.2)*(.85+.15*Math.sin(ph*1.3)),P=[];for(let j=0;j<=6;j++){const u=j/6;P.push([x+ox*(1-u*.6)+Math.sin(ph+u*5)*2.6*u,y,hh*u,(6.5-Math.abs(i-2)*1.2)*(1-u*u)*sz])}vfRibbon(P,i===2?VFC.ember:i%2?VFC.fire:VFC.red,a,i===2?.55:.08)}
    vfGlow(x,y,8*sz,22*sz,VFC.red,a*.55,a*.25)},{delay})}
// ================= WARRIOR: steel and dust =================
const vfx={};
vfx.bash=(h,m,d)=>{const[hx,hy]=vfE(h),[x,y]=m?vfE(m):[hx+d[0]*TW,hy+d[1]*TH],dir=Math.atan2(d[1],d[0]),fx=x-d[0]*8,fy=y-d[1]*4;
  // the face of the shield: a flat white flash, and a hoop of air knocked off it
  vfFx(.16,k=>{vfGlow(fx,fy,16,12+20*vfEo(k),VFC.steel,1.2*(1-k),1.2*(1-k));vfStar(fx,fy,16,16+26*vfEo(k),VFC.white,(1-k)*(1-k),.4,6,.06)});
  vfFx(.26,k=>{vfHoop(fx,fy,16,6+22*vfEo3(k),3.2*(1-k)+.3,VFC.steel,(1-k)*.9,d[0]?.45:1,d[0]?1:.55);vfHoop(fx+d[0]*8*k,fy+d[1]*4*k,16,3+15*vfEo3(k),2*(1-k),VFC.amber,(1-k)*.6,d[0]?.45:1,d[0]?1:.55)});
  vfFx(.32,k=>vfRing(x,y,.5,6+30*vfEo3(k),5*(1-k)+.4,VFC.amber,(1-k)*.7,dir-1.1,dir+1.1,1));
  vfSpray('spark',22,fx,fy,16,{dir,sp:.55,v0:120,v:330,up0:-20,up:70,g:240,l0:.16,l:.42,c:[VFC.steel,VFC.amber,VFC.white],s0:1.1,s:2.2,hot:1});
  vfSpray('chip',7,x,y,2,{dir,sp:.8,v0:40,v:130,up0:60,up:150,g:520,l0:.5,l:.9,c:[VFC.stone,VFC.dust],s0:1.2,s:3,bn:.35});
  // the shove: three lines of speed along the way it goes
  for(let i=0;i<3;i++){const z=7+i*9,off=(i-1)*3,A=[x-d[1]*off,y+d[0]*off*.5],len=2*(d[0]?TW:TH);
    vfFx(.3,(k,t)=>{const u1=vfEo3(Math.min(1,t/.1)),u0=vfEo(vfCl((t-.08)/.22));vfRibbon([[A[0]+d[0]*len*u0,A[1]+d[1]*len*u0,z,0],[A[0]+d[0]*len*(u0+u1)/2,A[1]+d[1]*len*(u0+u1)/2,z,1.6],[A[0]+d[0]*len*u1,A[1]+d[1]*len*u1,z,.4]],VFC.steel,.7*(1-k),.8)},{delay:i*.015})}
  for(let i=0;i<4;i++)later(.03+i*.03,()=>vfDust(x+d[0]*TW*i*.5,y+d[1]*TH*i*.5,2,24));
  vfLight(x,y,70,VFC.amber,.85,.26);shake(5);hitstop(.05)};
vfx.whirl=h=>{const[x,y]=vfE(h),a0=Math.random()*6.283;
  // two blades of light chasing each other round, with the dust they lift
  vfFx(.36,k=>{const e=vfEo(k),al=Math.pow(1-k,.6);for(let j=0;j<2;j++){const hd=a0+j*Math.PI+e*7.2;vfRing(x,y,15,29,11,VFC.amber,al*.45,hd-2.3,hd,1);vfRing(x,y,15,30,6.5,VFC.steel,al,hd-1.7,hd,1);vfRing(x,y,15,30.5,2.4,VFC.white,al,hd-1.1,hd,1);vfRing(x,y,15,29,5,VFC.amber,al*.2,hd-4.2,hd-1.7,1)}});
  vfFx(.42,k=>{vfRing(x,y,.5,12+38*vfEo3(k),6*(1-k)+.5,VFC.dust,(1-k)*.55);vfRing(x,y,.5,8+30*vfEo3(k),2*(1-k)+.3,VFC.steel,(1-k)*.6)});
  vfFx(.3,(k,t)=>{for(let i=0;i<6;i++){const g=a0+i*1.05+t*22,r=20+i*2.6;vfStroke([0,.25,.5].map(u=>[x+Math.cos(g-u)*r,y+Math.sin(g-u)*r*.5,5+i*5]),VFC.steel,.5,(1-k)*.5,.5)}});
  for(let i=0;i<vfN(22);i++){const g=a0+i/22*6.283,cx=Math.cos(g),sy=Math.sin(g);vfPart('spark',x+cx*26,y+sy*13,vfR(8,22),-sy*190+cx*70,cx*190+sy*70,vfR(0,60),{g:200,life:vfR(.18,.4),c:i%3?VFC.steel:VFC.amber,s:vfR(1,2),hot:1})}
  vfSpray('chip',12,x,y,2,{v0:60,v:150,up0:50,up:120,g:520,l0:.4,l:.8,c:[[96,128,60],[122,150,72],VFC.dust],s0:.9,s:1.7,bn:.2,jx:14});
  vfDust(x,y,6,46);vfLight(x,y,84,VFC.steel,.7,.34);shake(3)};
vfx.charge=(h,o,dst,d,hit)=>{const[ax,ay]=vfT(o[0],o[1]),[bx,by]=vfT(dst[0],dst[1]),dir=Math.atan2(d[1],d[0]),n=Math.max(1,cheb(o[0],o[1],dst[0],dst[1]));
  for(let i=0;i<5;i++){const z=5+i*7,off=(i-2)*2.6,A=[ax-d[1]*off,ay+d[0]*off*.5],B=[bx-d[1]*off,by+d[0]*off*.5];
    vfFx(.34,(k,t)=>{const u1=vfEo3(Math.min(1,t/.1)),u0=vfEo(vfCl((t-.07)/.27)),P=[];for(let j=0;j<=4;j++){const u=u0+(u1-u0)*j/4;P.push([A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z,[0,1.2,2,2.4,.6][j]])}vfRibbon(P,i%2?VFC.amber:VFC.steel,.75*(1-k*k),.7)},{delay:i*.012})}
  for(let i=0;i<=n*2;i++){const u=i/(n*2);later(u*.09,()=>{vfDust(ax+(bx-ax)*u,ay+(by-ay)*u,2,34);vfSpray('chip',2,ax+(bx-ax)*u,ay+(by-ay)*u,1,{dir:dir+Math.PI,sp:.9,v0:30,v:90,up0:40,up:100,g:520,l0:.35,l:.7,c:[VFC.dust,VFC.stone],s0:.8,s:1.5,bn:.25})})}
  // he leaves himself behind along the way
  const img=heroImg(h);if(img)for(let i=1;i<=3;i++){const u=i/4;JX.gh.push({img,x:(o[0]+(dst[0]-o[0])*u)*TW+12,y:(o[1]+(dst[1]-o[1])*u)*TH+TH-2+(img.fp||0),flip:flipOf(h),t:-.03*i,c:'#ffe2a8'})}
  if(hit){const[x,y]=vfE(hit);later(.08,()=>{vfBurstAt(x,y,15,VFC.steel,1.5,dir,VFC.amber);vfFx(.3,k=>{for(const s of[-1,1]){const g=dir+s*(.5+.5*k),r=8+34*vfEo3(k);vfRibbon([[x,y,14,0],[x+Math.cos(g)*r*.5,y+Math.sin(g)*r*.25,14,3.4*(1-k)],[x+Math.cos(g)*r,y+Math.sin(g)*r*.5,14,0]],VFC.steel,(1-k)*.9,.9)}});
      vfSpray('chip',7,x,y,6,{dir,sp:.7,v0:50,v:150,up0:60,up:150,g:520,l0:.5,l:.9,c:[VFC.stone,VFC.dust],s0:1,s:2.1,bn:.3});vfLight(x,y,80,VFC.amber,.85,.26);shake(5);hitstop(.05)})}
  else later(.09,()=>{vfDust(bx,by,5,40);vfFx(.3,k=>vfRing(bx,by,.5,6+22*vfEo3(k),3*(1-k),VFC.dust,(1-k)*.6))})};
vfx.quake=(h,L,d)=>{const[hx,hy]=vfE(h),pts=[[hx+d[0]*8,hy+d[1]*4]],br=[];let seed=Math.random()*99;
  L.forEach(([a,b],i)=>{const[x,y]=vfT(a,b);pts.push([x-d[0]*6+vfR(-4,4)*Math.abs(d[1]),y-d[1]*3+vfR(-2,2)*Math.abs(d[0])],[x+d[0]*6+vfR(-4,4)*Math.abs(d[1]),y+d[1]*3+vfR(-2,2)*Math.abs(d[0])]);
    for(const s of[-1,1])br.push([[x,y],[x-d[1]*s*vfR(7,13)+d[0]*vfR(2,7),y+d[0]*s*vfR(4,7)+d[1]*vfR(1,4)],i])});
  const cut=u=>{const n=(pts.length-1)*u,o=[];for(let i=0;i<pts.length;i++){if(i<=n)o.push([pts[i][0],pts[i][1],.3]);else{const f=n-(i-1);if(f>0)o.push([pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f,.3]);break}}return o};
  const path=(P,w,col)=>{if(P.length<2)return;const s=vfS(P[0][1]);ctx.beginPath();P.forEach((p,i)=>{const q=vfP(p[0],p[1],p[2]||.3);if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});ctx.lineJoin='miter';ctx.lineCap='round';ctx.strokeStyle=col;ctx.lineWidth=w*s;ctx.stroke()};
  // the crack runs out from his feet: black in the ground for a while, molten for a moment
  vfFx(1.7,(k,t)=>{const u=Math.min(1,t/.15),a=k>.6?(1-k)/.4:1;ctx.globalAlpha=1;path(cut(u),3.4,'rgba(14,9,6,'+(.8*a)+')');for(const b of br)if(u>(b[2]+.6)/L.length)path(b,1.6,'rgba(14,9,6,'+(.7*a)+')')},{so:1});
  vfFx(.75,(k,t)=>{const u=Math.min(1,t/.15),a=(1-k)*(1-k);vfStroke(cut(u),VFC.hot,1.5,a,a);for(const b of br)if(u>(b[2]+.6)/L.length)vfStroke(b.slice(0,2).map(p=>[p[0],p[1],.3]),VFC.amber,.8,a*.8,.5)});
  vfFx(.14,k=>vfGlow(hx+d[0]*8,hy+d[1]*4,3,14+16*k,VFC.amber,1-k,1-k));
  L.forEach(([a,b],i)=>later(i*.05,()=>{const[x,y]=vfT(a,b);
    vfFx(.2,k=>vfGlow(x,y,6,12+22*vfEo(k),VFC.hot,(1-k),.7*(1-k)));vfFx(.34,k=>vfRing(x,y,.5,5+22*vfEo3(k),4*(1-k)+.4,VFC.amber,(1-k)*.7));
    vfSpray('chip',10,x,y,1,{v0:15,v:80,up0:130,up:270,g:560,l0:.7,l:1.2,c:[VFC.stone,[84,78,72],[150,140,124]],s0:1.6,s:4.2,bn:.35,jx:6});
    vfSpray('spark',9,x,y,3,{v0:20,v:90,up0:110,up:260,g:320,l0:.2,l:.5,c:[VFC.hot,VFC.amber,VFC.ember],s0:1,s:1.8,hot:1,jx:5});
    vfSpray('smoke',5,x,y,2,{v0:5,v:26,up0:30,up:70,l0:.5,l:1,c:VFC.dust,s0:3,s:6,s1:15,a:.5,dr:2.6,jx:5});vfLight(x,y,64,VFC.hot,.9,.3)}));
  vfDim(.2,.5);vfPulse(VFC.amber,.16)};

// ================= ARCHER: wind and feather =================
vfx.shoot=(h,m)=>{const[hx,hy]=vfE(h),[x,y]=vfE(m),dx=x-hx,dy=y-hy,dir=Math.atan2(dy*2,dx),bx=hx+Math.cos(dir)*7,by=hy+Math.sin(dir)*3.5;
  // the sight closes on the mark while the string comes back
  vfFx(.24,k=>{const r=17-10*vfEo(k),a=Math.min(1,k*5)*(k>.8?(1-k)/.2:1);vfHoop(x,y,16,r,.9,VFC.gold,a);for(let i=0;i<4;i++){const g=i*1.5708+k*1.2,q=vfP(x,y,16),s=vfS(y);ctx.strokeStyle=vfCss(VFC.gold,a);ctx.lineWidth=Math.max(.6,.9*s);ctx.beginPath();ctx.moveTo(q[0]+Math.cos(g)*(r+1)*s,q[1]+Math.sin(g)*(r+1)*s);ctx.lineTo(q[0]+Math.cos(g)*(r+6)*s,q[1]+Math.sin(g)*(r+6)*s);ctx.stroke()}});
  vfFx(.16,k=>{vfGlow(bx,by,19,3+6*k,VFC.gold,.4+.6*k,k);vfStar(bx,by,19,4+9*k,VFC.white,k*.9,.78,4,.06)});
  vfShaft([bx,by,19],[x,y,15],{c:VFC.gold,big:1,dur:.1,delay:.15,hit:0});
  later(.25,()=>{vfBurstAt(x,y,15,VFC.gold,1.1,dir+Math.PI,VFC.wind);
    vfFx(.22,k=>vfRibbon([[x-Math.cos(dir)*30*(1-k),y-Math.sin(dir)*15*(1-k),15,0],[x,y,15,2.4*(1-k)],[x+Math.cos(dir)*(14+30*vfEo3(k)),y+Math.sin(dir)*(7+15*vfEo3(k)),15,0]],VFC.gold,(1-k),1));
    vfSpray('chip',5,x,y,14,{dir:dir+Math.PI,sp:1.1,v0:20,v:80,up0:30,up:100,g:420,l0:.4,l:.8,c:[[244,236,216],VFC.wood],s0:.8,s:1.6,bn:.3});vfLight(x,y,56,VFC.gold,.6,.2)})};
vfx.pierce=(h,L,hs,d)=>{const[hx,hy]=vfE(h),e=L[L.length-1]||[h.x+d[0],h.y+d[1]],[ex,ey]=vfT(e[0],e[1]),A=[hx+d[0]*7,hy+d[1]*3.5,18],B=[ex,ey,14],dur=.16,dl=.05,len=Math.hypot(B[0]-A[0],(B[1]-A[1])*2)||1,px=-d[1],py=d[0];
  vfFx(.12,k=>{vfGlow(A[0],A[1],A[2],4+8*k,VFC.wind,.5+.5*k,k);vfStar(A[0],A[1],A[2],6+10*k,VFC.white,k,.3,4,.06)});
  vfShaft(A,B,{c:VFC.wind,big:1,dur,delay:dl});
  // a lance of air left hanging behind it, with the wind wound round
  vfFx(dur+.4,(k,t)=>{const u=Math.min(1,t/dur),a=t<dur?1:1-(t-dur)/.4,h1=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u];vfRibbon([[A[0],A[1],A[2],0],[(A[0]+h1[0])/2,(A[1]+h1[1])/2,(A[2]+h1[2])/2,2.2*a],[h1[0],h1[1],h1[2],t<dur?3.4:0]],VFC.wind,a*.8,a*.5);
    for(const sg of[-1,1]){const H=[];for(let i=0;i<=16;i++){const v=u*i/16,ph=v*len*.14-t*26*sg,w=(4+3*(1-a))*sg;H.push([A[0]+(B[0]-A[0])*v+px*Math.sin(ph)*w,A[1]+(B[1]-A[1])*v+py*Math.sin(ph)*w*.5,A[2]+(B[2]-A[2])*v+Math.cos(ph)*w])}vfStroke(H,VFC.gold,.7,a*.7,.2)}},{delay:dl});
  hs.forEach(m=>{const[x,y]=vfE(m),u=Math.hypot(x-A[0],(y-A[1])*2)/len;later(dl+dur*u,()=>{vfFx(.26,k=>{vfHoop(x,y,15,5+20*vfEo3(k),3*(1-k)+.3,VFC.wind,(1-k),d[0]?.4:1,d[0]?1:.5);vfHoop(x+d[0]*10*k,y+d[1]*5*k,15,3+12*vfEo3(k),2*(1-k),VFC.gold,(1-k)*.7,d[0]?.4:1,d[0]?1:.5)});
      vfBurstAt(x,y,15,VFC.wind,.9,Math.atan2(d[1],d[0]),VFC.gold);vfLight(x,y,50,VFC.wind,.5,.2)})});
  later(dl+dur,()=>vfDust(ex,ey,4,36))};
vfx.vault=(h,o,dst)=>{const[ax,ay]=vfT(o[0],o[1]),[bx,by]=vfT(dst[0],dst[1]),at=u=>[ax+(bx-ax)*u,ay+(by-ay)*u,6+30*Math.sin(Math.PI*u)];
  vfFx(.3,k=>vfRing(ax,ay,.5,5+22*vfEo3(k),3*(1-k)+.3,VFC.wind,(1-k)*.7));vfDust(ax,ay,5,40);
  vfFx(.42,(k,t)=>{const u1=vfEo(Math.min(1,t/.18)),u0=vfEo(vfCl((t-.1)/.3));for(const off of[0,7,14]){const P=[];for(let i=0;i<=8;i++){const u=u0+(u1-u0)*i/8,p=at(u);P.push([p[0],p[1],p[2]+off,[0,.7,1.3,1.8,2.2,2.4,2.2,1.6,.5][i]*(off===7?1.3:.8)])}vfRibbon(P,off===7?VFC.gold:VFC.wind,(1-k*k)*.8,.3)}});
  later(.16,()=>{vfFx(.3,k=>vfRing(bx,by,.5,4+20*vfEo3(k),3*(1-k)+.3,VFC.gold,(1-k)*.7));vfDust(bx,by,5,38);vfSpray('spark',8,bx,by,2,{v0:30,v:110,up0:10,up:60,g:240,l0:.15,l:.35,c:[VFC.gold,VFC.wind],s0:.8,s:1.5})});
  // what he leaves: a loop of cord drawing tight in the grass
  vfFx(.6,k=>{const r=15-8*vfEo3(Math.min(1,k*1.6)),a=Math.min(1,k*8)*(k>.6?(1-k)/.4:1);vfRing(ax,ay,.5,r,1.2,VFC.gold,a*.9);for(let i=0;i<4;i++){const g=i*1.5708+k*4;vfStar(ax+Math.cos(g)*r,ay+Math.sin(g)*r*.5,1,3,VFC.white,a*.8,g,4,.12)}},{delay:.18})};
vfx.volley=(x,y)=>{const[cx,cy]=vfT(x,y),T9=sq(x,y);
  vfFx(.5,k=>{const a=Math.min(1,k*6)*(1-k);vfRing(cx,cy,.5,38-4*k,1.2,VFC.gold,a*.8);vfRing(cx,cy,.5,30+8*k,.6,VFC.wind,a*.5)});
  const N=T9.length+vfN(5);for(let i=0;i<N;i++){const t=T9[i%T9.length],[tx,ty]=vfT(t[0],t[1]),lx=tx+vfR(-7,7),ly=ty+vfR(-3,3),dl=.03+Math.random()*.2;
    vfShaft([lx-46,ly-4,150],[lx,ly,0],{c:VFC.gold,dur:.13,delay:dl,hit:0});
    later(dl+.13,()=>{vfFx(.16,k=>{vfGlow(lx,ly,2,5+9*k,VFC.gold,(1-k)*.9,(1-k)*.6);vfRing(lx,ly,.5,3+10*vfEo3(k),1.6*(1-k),VFC.gold,(1-k)*.7)});vfSpray('spark',3,lx,ly,2,{v0:20,v:80,up0:20,up:80,g:260,l0:.12,l:.3,c:[VFC.gold,VFC.white],s0:.7,s:1.3});vfDust(lx,ly,1,18);
      // and there it stays, quivering, for a breath
      vfFx(.75,(k,t)=>{const w=Math.sin(t*46)*1.3*Math.max(0,1-t/.3),a=vfP(lx,ly,0),b=vfP(lx-3.4+w,ly-.3,11),s=vfS(ly);ctx.globalAlpha=k>.6?(1-k)/.4:1;ctx.lineCap='butt';ctx.strokeStyle='#3a2616';ctx.lineWidth=Math.max(1,1.1*s);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
        const f=vfP(lx-2.6+w*.8,ly-.2,8.4);ctx.strokeStyle='#f4ecd8';ctx.lineWidth=Math.max(1.3,2.4*s);ctx.beginPath();ctx.moveTo(f[0],f[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.globalAlpha=1},{so:1})})}
  vfLight(cx,cy,90,VFC.gold,.45,.45,.1)};

// ================= THIEF: shadow and glint =================
// one clean cut across a body: a white line too fast to follow, and the glint where it crossed
function vfCut(x,y,z,ang,len,c,dl){vfFx(.2,k=>{const u1=vfEo3(Math.min(1,k/.35)),u0=vfEo(vfCl((k-.25)/.75)),cx=Math.cos(ang)*len,cz=Math.sin(ang)*len,P=[];for(let i=0;i<=4;i++){const u=-1+2*(u0+(u1-u0)*i/4);P.push([x+cx*u,y,z+cz*u,[0,1.6,2.6,1.6,0][i]])}vfRibbon(P,c,1-k*k,1.2)},{delay:dl||0});
  later((dl||0)+.05,()=>{vfFx(.24,k=>{vfStar(x,y,z,9+15*vfEo(k),VFC.white,(1-k),ang,4,.05);vfGlow(x,y,z,8+10*k,c,(1-k)*.9,(1-k))})})}
function vfInk(x,y,inward){const n=vfN(20);for(let i=0;i<n;i++){const g=Math.random()*6.283,r=inward?vfR(12,20):vfR(0,5),v=inward?-vfR(50,90):vfR(20,60);vfPart('smoke',x+Math.cos(g)*r,y+Math.sin(g)*r*.5,vfR(2,26),Math.cos(g)*v,Math.sin(g)*v,vfR(8,34),{life:vfR(.4,.75),c:Math.random()<.5?VFC.ink:[52,32,74],s:vfR(5,10),s1:inward?3:16,a:.9,dr:inward?4:2.5})}
  vfFx(.3,(k,t)=>{for(let i=0;i<5;i++){const ox=(i-2)*4.5+Math.sin(i*9)*2,z0=inward?34*(1-k):34*k*.4,z1=inward?40-10*k:10+36*vfEo(k);vfRibbon([[x+ox,y,z0,0],[x+ox,y,(z0+z1)/2,1.6*(1-k)],[x+ox,y,z1,0]],VFC.shadow,(1-k)*.9,.25)}})}
vfx.step=(h,o,dst,m)=>{const[ax,ay]=vfT(o[0],o[1]),[bx,by]=vfT(dst[0],dst[1]),[x,y]=vfE(m);
  vfInk(ax,ay,1);vfFx(.22,k=>vfRing(ax,ay,.5,20-16*vfEo(k),2,VFC.shadow,(1-k)*.8));
  const img=heroImg(h);if(img)JX.gh.push({img,x:o[0]*TW+12,y:o[1]*TH+TH-2+(img.fp||0),flip:flipOf(h),t:0,c:'#6a40a8'});
  // the line he takes: along the ground, gone before it is seen
  vfFx(.24,(k,t)=>{const u1=vfEo3(Math.min(1,t/.07)),u0=vfEo(vfCl((t-.04)/.2)),P=[];for(let i=0;i<=5;i++){const u=u0+(u1-u0)*i/5;P.push([ax+(bx-ax)*u,ay+(by-ay)*u,9+5*Math.sin(u*9),[0,1.4,2.6,3,2,0][i]])}vfRibbon(P,VFC.violet,(1-k)*.9,.5)});
  later(.06,()=>{vfInk(bx,by,0);vfFx(.26,k=>vfRing(bx,by,.5,4+20*vfEo3(k),2.4*(1-k),VFC.shadow,(1-k)*.8))});
  const ang=(bx<x?-1:1)*.55;vfCut(x,y,16,ang,15,VFC.violet,.09);
  later(.12,()=>{vfSpray('spark',12,x,y,16,{dir:Math.atan2((y-by)*2,x-bx),sp:1,v0:60,v:200,up0:-10,up:70,g:240,l0:.15,l:.38,c:[VFC.violet,VFC.cold,VFC.white],s0:.9,s:1.8,hot:1});vfLight(x,y,54,VFC.violet,.7,.22)})};
vfx.smoke=(x,y)=>{const[cx,cy]=vfT(x,y);VF.smk={x,y,t:T+.27};later(.25,()=>{
  vfFx(.14,k=>{vfGlow(cx,cy,5,10+26*k,VFC.cold,1-k,1-k);vfStar(cx,cy,5,10+18*k,VFC.white,1-k,.4,4,.08)});
  vfFx(.5,k=>{vfRing(cx,cy,.5,8+42*vfEo3(k),5*(1-k)+.5,VFC.smoke,(1-k)*.55);vfRing(cx,cy,.5,4+30*vfEo3(k),2*(1-k),VFC.cold,(1-k)*.4)});
  // it rolls out along the ground, then stands up
  const n=vfN(40);for(let i=0;i<n;i++){const g=Math.random()*6.283,r=vfR(0,9),v=vfR(40,150);vfPart('smoke',cx+Math.cos(g)*r,cy+Math.sin(g)*r*.5,vfR(1,8),Math.cos(g)*v,Math.sin(g)*v,vfR(4,30),{life:vfR(1.1,2.3),c:[VFC.smoke,VFC.smoke2,[176,174,186]][i%3],s:vfR(6,10),s1:vfR(17,27),a:.62,dr:3.2})}
  vfSpray('dot',10,cx,cy,4,{v0:30,v:120,up0:20,up:90,g:120,l0:.3,l:.7,c:[VFC.ember,VFC.hot],s0:.6,s:1.1,hot:1});
  vfSpray('chip',6,cx,cy,3,{v0:40,v:120,up0:60,up:140,g:520,l0:.4,l:.8,c:[[60,56,64],[36,32,40]],s0:.9,s:1.8,bn:.3});vfLight(cx,cy,70,VFC.cold,.5,.2)})};
vfx.caltrops=(h,tiles)=>{const[hx,hy]=vfE(h),g=560;
  vfFx(.16,k=>vfRing(hx,hy,18,5+12*vfEo(k),1.4*(1-k),VFC.cold,(1-k)*.7,null,null));
  for(const[a,b]of tiles)for(let i=0;i<3;i++){const[tx0,ty0]=vfT(a,b),tx=tx0+vfR(-8,8),ty=ty0+vfR(-3.5,3.5),t=vfR(.2,.32),dl=Math.random()*.06;
    later(dl,()=>vfPart('chip',hx,hy,18,(tx-hx)/t,(ty-hy)/t*2,(.5*g*t*t-18)/t,{g,dr:0,life:t+.9,c:[206,212,224],s:1.5,bn:.22,hot:1,vr:vfR(-22,22)}));
    later(dl+t,()=>{vfFx(.3,k=>{vfStar(tx,ty,1.5,3+7*vfEo(k),VFC.white,(1-k),k*2,4,.1);vfGlow(tx,ty,1.5,3+5*k,VFC.cold,(1-k)*.8)});vfSpray('spark',2,tx,ty,1,{v0:20,v:70,up0:20,up:70,g:260,l0:.1,l:.25,c:[VFC.cold,VFC.white],s0:.6,s:1.1})})}
  // one cold gleam run across them, so you know where not to step
  later(.42,()=>{for(const[a,b]of tiles){const[tx,ty]=vfT(a,b);vfFx(.3,k=>{vfRing(tx,ty,.5,9,.8,VFC.cold,Math.sin(Math.PI*k)*.6);vfStar(tx,ty,2,6,VFC.white,Math.sin(Math.PI*k)*.7,.78,4,.07)})}})};
vfx.knives=(h,hs)=>{const[hx,hy]=vfE(h),a0=Math.random()*6.283,R=2.4*TW,blade=(A,B,dl,real)=>{const dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],dur=.12;
    vfFx(dur+.12,(k,t)=>{const u=Math.min(1,t/dur),fade=t<dur?1:1-(t-dur)/.12,at=v=>[A[0]+dx*v,A[1]+dy*v,A[2]+dz*v],hd=at(u),md=at(Math.max(0,u-.16)),tl=at(Math.max(0,u-.6*fade));
      vfRibbon([[tl[0],tl[1],tl[2],0],[md[0],md[1],md[2],real?3.2:2.2],[hd[0],hd[1],hd[2],0]],VFC.violet,fade*(real?.9:.6),0);
      if(t<dur||real)vfRibbon([[md[0],md[1],md[2],0],[(md[0]+hd[0])/2,(md[1]+hd[1])/2,(md[2]+hd[2])/2,real?3.4:2.4],[hd[0],hd[1],hd[2],0]],VFC.cold,fade*(real?1:.8),1.2)},{delay:dl})};
  vfFx(.24,k=>{vfRing(hx,hy,17,5+26*vfEo3(k),2.6*(1-k),VFC.cold,(1-k)*.9);vfRing(hx,hy,17,3+18*vfEo3(k),1.2*(1-k),VFC.violet,(1-k)*.7)});
  vfFx(.14,k=>vfStar(hx,hy,18,8+14*k,VFC.white,1-k,a0,6,.05));
  // the fan: blades all the way round, and the ones that find somebody
  for(let i=0;i<12;i++){const g=a0+i/12*6.283;blade([hx+Math.cos(g)*6,hy+Math.sin(g)*3,17],[hx+Math.cos(g)*R,hy+Math.sin(g)*R*.5,12],.01*(i%4),0)}
  hs.forEach((m,i)=>{const[x,y]=vfE(m),dl=.03+i*.03;blade([hx,hy,17],[x,y,15],dl,1);
    later(dl+.12,()=>{const g=Math.atan2((y-hy)*2,x-hx);vfCut(x,y,15,.7,9,VFC.cold);vfCut(x,y,15,-.7,9,VFC.cold,.03);vfSpray('spark',7,x,y,15,{dir:g,sp:1,v0:50,v:170,up0:-10,up:60,g:240,l0:.12,l:.32,c:[VFC.cold,VFC.violet,VFC.white],s0:.8,s:1.5,hot:1});vfLight(x,y,44,VFC.cold,.5,.18)})});
  vfLight(hx,hy,60,VFC.cold,.5,.2)};

// ================= MAGE: the arcane =================
const vfHand=(h,x,y)=>{const[hx,hy]=vfE(h),g=Math.atan2((y-hy)*2,x-hx);return[hx+Math.cos(g)*7,hy+Math.sin(g)*3.5,21]};
vfx.blast=(h,m,tx,ty)=>{const[hx,hy]=vfE(h),[x,y]=vfT(tx,ty),A=vfHand(h,x,y),B=[x,y,15],dir=Math.atan2((y-hy)*2,x-hx),G=.1,F=.11;
  vfDim(.34,.6);vfRunes(hx,hy,19,VFC.violet,.5,5,6);vfGather(A[0],A[1],A[2],VFC.violet,VFC.mag,G,12);vfLight(hx,hy,56,VFC.violet,.5,.3);
  vfOrb(A,B,{c:VFC.violet,c2:VFC.mag,dur:F,delay:G,r:7});
  later(G+F,()=>{// it folds in for an instant, then bursts
    vfFx(.07,k=>vfHoop(x,y,15,22*(1-k),2,VFC.mag,k));
    later(.05,()=>{vfFx(.24,k=>{vfGlow(x,y,15,16+34*vfEo(k),VFC.violet,1.3*(1-k),1.4*(1-k));vfGlow(x,y,15,30+50*vfEo(k),VFC.mag,.3*(1-k));vfStar(x,y,15,18+30*vfEo(k),VFC.white,(1-k)*(1-k),.5,6,.05)});
      vfFx(.34,k=>{vfHoop(x,y,15,6+30*vfEo3(k),3.4*(1-k)+.3,VFC.violet,(1-k));vfHoop(x,y,15,4+20*vfEo3(k),1.6*(1-k),VFC.mag,(1-k)*.8);vfRing(x,y,.5,6+34*vfEo3(k),4*(1-k)+.4,VFC.violet,(1-k)*.7)});
      // and the force goes on through, the way it shoves
      vfFx(.26,k=>{for(let i=0;i<3;i++){const g=dir+(i-1)*.32,r0=8+30*vfEo(k),r1=20+52*vfEo3(k);vfRibbon([[x+Math.cos(g)*r0,y+Math.sin(g)*r0*.5,15,0],[x+Math.cos(g)*(r0+r1)/2,y+Math.sin(g)*(r0+r1)*.25,15,2.2*(1-k)],[x+Math.cos(g)*r1,y+Math.sin(g)*r1*.5,15,0]],VFC.mag,(1-k)*.8,.8)}});
      vfSpray('spark',24,x,y,15,{v0:80,v:260,up0:-30,up:110,g:200,l0:.18,l:.5,c:[VFC.violet,VFC.mag,VFC.white],s0:1.1,s:2.2,hot:1});
      vfSpray('spark',10,x,y,15,{dir,sp:.45,v0:200,v:380,up0:-10,up:60,g:160,l0:.18,l:.4,c:[VFC.mag,VFC.white],s0:1.2,s:2.2,hot:1});
      vfSpray('dot',9,x,y,12,{v0:10,v:60,up0:10,up:50,l0:.5,l:1,c:[VFC.violet,VFC.mag],s0:.7,s:1.3,hot:1,dr:2.5});
      vfLight(x,y,100,VFC.violet,1,.34);vfPulse(VFC.violet,.12);shake(4);hitstop(.045)})});
  return G+F+.05};
vfx.hex=(h,m)=>{const[hx,hy]=vfE(h),[x,y]=vfE(m),A=vfHand(h,x,y);
  vfDim(.3,.9);vfGather(A[0],A[1],A[2],VFC.mag,VFC.shadow,.1,8);
  // a thread from his hand, the circle that writes itself round its feet, and the eye that closes on it
  vfFx(.36,(k,t)=>{const u=Math.min(1,t/.1),a=1-k*k,P=[];for(let i=0;i<=12;i++){const v=u*i/12;P.push([A[0]+(x-A[0])*v+Math.sin(v*14+t*30)*2.5,A[1]+(y-A[1])*v,A[2]+(16-A[2])*v+Math.cos(v*11+t*24)*2.5])}vfStroke(P,VFC.mag,.7,a,.5)});
  vfFx(1.1,(k,t)=>{const sw=Math.min(1,t/.24)*6.2832,a=(k>.6?(1-k)/.4:1),g=t*2.4;vfRing(x,y,.4,16,1.4,VFC.mag,a,-1.57,-1.57+sw);vfRing(x,y,.4,11.5,.8,VFC.violet,a*.8,1.57-sw,1.57);
    if(t>.2){const tri=[];for(let i=0;i<=3;i++){const an=g+i/3*6.283;tri.push([x+Math.cos(an)*11.5,y+Math.sin(an)*5.75,.4])}vfStroke(tri,VFC.mag,.55,a*Math.min(1,(t-.2)*8),.5);for(let i=0;i<3;i++){const an=-g*1.3+i/3*6.283;vfGlow(x+Math.cos(an)*16,y+Math.sin(an)*8,.6,2.4,VFC.white,a*.9)}}},{delay:.08});
  vfFx(.46,(k,t)=>{const z=44-20*vfEo(vfCl((k-.35)/.65)),op=Math.sin(Math.PI*Math.min(1,k*1.3)),q=vfP(x,y,z),s=vfS(y),w=11*s,hh=5.5*s*op;ctx.strokeStyle=vfCss(VFC.mag,op);ctx.lineWidth=Math.max(.8,1.1*s);ctx.beginPath();ctx.moveTo(q[0]-w,q[1]);ctx.quadraticCurveTo(q[0],q[1]-hh*2,q[0]+w,q[1]);ctx.quadraticCurveTo(q[0],q[1]+hh*2,q[0]-w,q[1]);ctx.stroke();
    vfGlow(x,y,z,4+3*op,VFC.violet,op,op*.9);ctx.strokeStyle=vfCss(VFC.white,op);ctx.lineWidth=Math.max(.7,.9*s);ctx.beginPath();ctx.moveTo(q[0],q[1]-hh);ctx.lineTo(q[0],q[1]+hh);ctx.stroke()},{delay:.12});
  for(let i=0;i<3;i++){const g=i*2.094+.5,nx=x+Math.cos(g)*9,ny=y+Math.sin(g)*4.5;vfFx(.3,k=>{const z1=52-46*vfEo3(Math.min(1,k/.4)),a=k<.4?1:1-(k-.4)/.6;vfRibbon([[nx,ny,z1+22,0],[nx,ny,z1+8,1.5],[nx,ny,z1,.3]],VFC.mag,a,.9)},{delay:.3+i*.06});later(.42+i*.06,()=>vfSpray('spark',3,nx,ny,6,{v0:20,v:80,up0:20,up:80,g:240,l0:.12,l:.3,c:[VFC.mag,VFC.white],s0:.7,s:1.3}))}
  later(.5,()=>{vfFx(.24,k=>{vfGlow(x,y,16,10+22*vfEo(k),VFC.mag,(1-k),(1-k)*.6);vfHoop(x,y,16,4+18*vfEo3(k),2*(1-k),VFC.violet,1-k)});
    const n=vfN(10);for(let i=0;i<n;i++)vfPart('smoke',x+vfR(-8,8),y+vfR(-3,3),vfR(2,20),vfR(-8,8),vfR(-8,8),vfR(20,50),{life:vfR(.6,1.1),c:Math.random()<.5?VFC.ink:[72,36,96],s:vfR(3,6),s1:10,a:.6,dr:1.5});vfLight(x,y,60,VFC.mag,.7,.3)})};
vfx.swap=(h,o,dst)=>{const[ax,ay]=vfT(o[0],o[1]),[bx,by]=vfT(dst[0],dst[1]),L=Math.hypot(bx-ax,(by-ay)*2)||1,px=-(by-ay)*2/L,py=(bx-ax)/L;
  // a pillar of fire at each end, and the two of them passing in the air between
  for(const[x,y]of[[ax,ay],[bx,by]]){
    vfScorch(x,y,17,1.8);
    vfFlame(x,y,1,.6);
    vfFx(.36,k=>{vfRing(x,y,.5,5+28*vfEo3(k),4*(1-k)+.4,VFC.red,(1-k)*.85);vfRing(x,y,.5,3+18*vfEo3(k),1.6*(1-k),VFC.fire,(1-k)*.8)});
    vfSpray('dot',16,x,y,2,{v0:5,v:40,up0:50,up:150,g:-30,l0:.4,l:.9,c:[VFC.ember,VFC.fire,VFC.hot],s0:.7,s:1.5,hot:1,dr:1.5,jx:7});
    vfSpray('spark',12,x,y,4,{v0:40,v:150,up0:40,up:200,g:300,l0:.2,l:.5,c:[VFC.fire,VFC.ember,VFC.white],s0:1,s:1.9,hot:1});
    vfSpray('smoke',5,x,y,24,{v0:4,v:20,up0:30,up:60,l0:.6,l:1.1,c:[44,32,30],s0:4,s:7,s1:15,a:.45,dr:1.8,jx:5});vfLight(x,y,90,VFC.fire,1,.45)}
  [[ax,ay,bx,by,1,VFC.violet,VFC.mag],[bx,by,ax,ay,1,VFC.fire,VFC.ember]].forEach(([x0,y0,x1,y1,sg,c,c2])=>{const bow=Math.min(26,L*.3)*sg,at=u=>[x0+(x1-x0)*u+px*bow*Math.sin(Math.PI*u)*(x0===ax?1:-1),y0+(y1-y0)*u+py*bow*Math.sin(Math.PI*u)*.5*(x0===ax?1:-1),14+22*Math.sin(Math.PI*u)];
    vfFx(.4,(k,t)=>{const u1=vfEo(Math.min(1,t/.2)),u0=vfEo(vfCl((t-.1)/.3)),P=[];for(let i=0;i<=8;i++){const p=at(u0+(u1-u0)*i/8);P.push([p[0],p[1],p[2],3.2*Math.sin(Math.PI*(i/8)*.9+.2)])}vfRibbon(P,c,(1-k*k)*.9,.8);if(t<.2){const hd=at(u1);vfGlow(hd[0],hd[1],hd[2],12,c,1,1);vfGlow(hd[0],hd[1],hd[2],24,c2,.3)}})});
  vfDim(.3,.6);vfPulse(VFC.fire,.16);shake(4)};
vfx.spark=(h,m,tx,ty,chain)=>{const[hx,hy]=vfE(h),[x,y]=vfT(tx,ty),A=vfHand(h,x,y),B=[x,y,15];
  vfFx(.1,k=>{vfGlow(A[0],A[1],A[2],6+10*k,VFC.zap,1-k*.5,1);vfStar(A[0],A[1],A[2],8+12*k,VFC.white,1-k,k*3,4,.07)});
  // the strike itself: forked, and never the same twice
  const arc=(P0,P1,life,w,dl)=>vfFx(life,(k,t)=>{const sd=Math.floor(t*26)+P0[0];vfBoltDraw(P0,P1,sd,VFC.zap,w,(1-k*k)*(.75+.25*Math.sin(t*90)),8);vfStroke(vfBolt(P0,P1,sd+40,11),VFC.violet,w*1.4,(1-k)*.35,0)},{delay:dl||0});
  const hitAt=(X,Y,pow,dl,who)=>later(dl,()=>{vfFx(.2,k=>{vfGlow(X,Y,15,(14+26*vfEo(k))*pow,VFC.zap,1.2*(1-k),1.3*(1-k));vfStar(X,Y,15,(14+24*vfEo(k))*pow,VFC.white,(1-k)*(1-k),.4,4,.06)});
    vfFx(.3,k=>vfRing(X,Y,.5,(5+28*vfEo3(k))*pow,3*(1-k)+.3,VFC.zap,(1-k)*.8));
    const rays=[];for(let i=0;i<7;i++)rays.push([Math.random()*6.283,vfR(12,24)*pow,vfR(-8,10)]);
    vfFx(.18,(k,t)=>{for(const r of rays)vfStroke(vfBolt([X,Y,15],[X+Math.cos(r[0])*r[1]*(.5+k),Y+Math.sin(r[0])*r[1]*.5*(.5+k),15+r[2]],Math.floor(t*30)+r[0]*9,3,4),VFC.zap,.7,1-k)});
    // and what is left crawls over the body for a moment
    vfFx(.42,(k,t)=>{const p=who&&!who.dead?vfE(who):[X,Y],sd=Math.floor(t*22);for(let i=0;i<2;i++){const a=[p[0]+(vfHash(sd+i)-.5)*14,p[1],4+vfHash(sd+i*3+7)*26],b=[p[0]+(vfHash(sd+i*5+2)-.5)*14,p[1],4+vfHash(sd+i*7+9)*26];vfStroke(vfBolt(a,b,sd+i*11,3,4),VFC.zap,.6,(1-k)*.9)}},{delay:.12});
    vfSpray('spark',14*pow,X,Y,15,{v0:60,v:230,up0:-20,up:110,g:260,l0:.12,l:.36,c:[VFC.zap,VFC.white,VFC.violet],s0:.9,s:1.9,hot:1});vfLight(X,Y,110*pow,VFC.zap,1,.26)});
  vfDim(.4,.5);arc(A,B,.22,1.7);hitAt(x,y,1,.04,m);vfLight(hx,hy,60,VFC.zap,.6,.16);vfPulse(VFC.zap,.1);
  chain.forEach((o,i)=>{const[cx,cy]=vfE(o),dl=.11+i*.05;arc(B,[cx,cy,15],.18,1.1,dl);hitAt(cx,cy,.7,dl+.02,o)});later(.04,()=>{shake(3);hitstop(.03)})};

// ================= things thrown and things drunk =================
vfx.boom=(x,y)=>{const[cx,cy]=vfT(x,y),rot=Math.random()*3;
  vfScorch(cx,cy,30,2.6);
  vfFx(.32,k=>{vfGlow(cx,cy,12,26+44*vfEo(k),VFC.red,1.1*(1-k),0);vfGlow(cx,cy,12,18+30*vfEo(k),VFC.fire,1.2*(1-k),.9*(1-k)*(1-k));vfStar(cx,cy,12,24+40*vfEo(k),VFC.ember,(1-k)*(1-k),rot,8,.05)});
  vfFx(.42,k=>{vfRing(cx,cy,.5,8+52*vfEo3(k),7*(1-k)+.5,VFC.red,(1-k)*.85);vfRing(cx,cy,.5,5+38*vfEo3(k),2.5*(1-k),VFC.fire,(1-k)*.8);vfHoop(cx,cy,12,8+40*vfEo3(k),2.4*(1-k),VFC.fire,(1-k)*.6)});
  for(let i=0;i<4;i++){const g=i*1.57+rot;vfFlame(cx+Math.cos(g)*9,cy+Math.sin(g)*4.5,.75,.5,i*.02)}vfFlame(cx,cy,1.15,.55);
  vfSpray('spark',34,cx,cy,8,{v0:80,v:320,up0:0,up:240,g:340,l0:.2,l:.6,c:[VFC.fire,VFC.ember,VFC.white,VFC.hot],s0:1.1,s:2.4,hot:1});
  vfSpray('dot',16,cx,cy,6,{v0:10,v:70,up0:40,up:130,g:-20,l0:.5,l:1.1,c:[VFC.ember,VFC.fire],s0:.7,s:1.5,hot:1,dr:1.6,jx:8});
  vfSpray('chip',12,cx,cy,3,{v0:50,v:170,up0:90,up:240,g:560,l0:.6,l:1.1,c:[[44,36,32],[84,60,40],VFC.stone],s0:1.4,s:3.6,bn:.35});
  later(.1,()=>{const n=vfN(14);for(let i=0;i<n;i++){const g=Math.random()*6.283;vfPart('smoke',cx+Math.cos(g)*vfR(0,12),cy+Math.sin(g)*vfR(0,6),vfR(6,22),Math.cos(g)*vfR(10,50),Math.sin(g)*vfR(10,50),vfR(26,70),{life:vfR(.8,1.5),c:[[40,32,30],[70,60,56],[28,22,22]][i%3],s:vfR(6,10),s1:vfR(16,24),a:.6,dr:2})}});
  vfLight(cx,cy,130,VFC.fire,.8,.4);vfPulse(VFC.fire,.2)};
vfx.flask=(x,y)=>later(.25,()=>{const[cx,cy]=vfT(x,y);vfFx(.2,k=>{vfGlow(cx,cy,6,14+30*vfEo(k),VFC.fire,1.1*(1-k),.5*(1-k))});vfFx(.4,k=>vfRing(cx,cy,.5,8+40*vfEo3(k),5*(1-k)+.4,VFC.red,(1-k)*.8));
  for(const[a,b]of sq(x,y)){const[tx,ty]=vfT(a,b);vfFlame(tx+vfR(-4,4),ty,vfR(.6,.9),vfR(.5,.8),Math.random()*.12);vfSpray('dot',4,tx,ty,2,{v0:5,v:30,up0:40,up:120,g:-20,l0:.4,l:.9,c:[VFC.ember,VFC.fire],s0:.6,s:1.3,hot:1,dr:1.5,jx:8})}
  vfSpray('chip',8,cx,cy,3,{v0:40,v:140,up0:60,up:160,g:520,l0:.4,l:.8,c:[[120,160,150],[200,220,210]],s0:.8,s:1.6,bn:.3,hot:1});vfLight(cx,cy,120,VFC.fire,.9,.5);vfPulse(VFC.fire,.12)});
vfx.blink=(o,dst)=>{for(const[i,[a,b]]of[[0,o],[1,dst]]){const[x,y]=vfT(a,b);vfRunes(x,y,15,VFC.violet,.5,i?-5:5,5);
    vfFx(.36,k=>{const hh=i?60*(1-vfEo(k)):60*vfEo(k);for(let j=0;j<5;j++){const ox=(j-2)*3.4;vfRibbon([[x+ox,y,i?0:hh*.3,0],[x+ox,y,hh*.6+8,2.2*(1-k)],[x+ox,y,hh+16,0]],j%2?VFC.mag:VFC.violet,(1-k),.7)}vfGlow(x,y,14,14+10*k,VFC.violet,(1-k)*.9,(1-k)*.6)},{delay:i*.05});
    vfSpray('dot',12,x,y,4,{v0:5,v:40,up0:40,up:140,g:-10,l0:.3,l:.7,c:[VFC.violet,VFC.mag,VFC.white],s0:.7,s:1.4,hot:1,dr:1.5,jx:6});vfLight(x,y,60,VFC.violet,.7,.3)}};
vfx.thunder=h=>{const[x,y]=vfE(h),B=[136,170,255],rays=[];for(let i=0;i<10;i++)rays.push([i/10*6.283+vfR(-.2,.2),vfR(34,52)]);
  vfFx(.24,(k,t)=>{vfGlow(x,y,16,20+40*vfEo(k),B,1.2*(1-k),1.3*(1-k));for(const r of rays)vfBoltDraw([x,y,16],[x+Math.cos(r[0])*r[1]*(.4+.6*vfEo(k)),y+Math.sin(r[0])*r[1]*.5*(.4+.6*vfEo(k)),6],Math.floor(t*28)+r[0]*7,B,1.1,1-k*k,5)});
  vfFx(.42,k=>{vfRing(x,y,.5,8+56*vfEo3(k),7*(1-k)+.5,B,(1-k)*.85);vfRing(x,y,.5,5+40*vfEo3(k),2.5*(1-k),VFC.white,(1-k)*.6);vfHoop(x,y,16,8+44*vfEo3(k),3*(1-k),B,(1-k)*.7)});
  vfSpray('spark',26,x,y,14,{v0:100,v:300,up0:-10,up:120,g:260,l0:.15,l:.45,c:[B,VFC.white],s0:1,s:2,hot:1});vfDust(x,y,8,60);vfLight(x,y,140,B,1,.35);vfPulse(B,.18);vfDim(.3,.45)};
vfx.heal=h=>{const[x,y]=vfE(h),G=[122,255,138];vfFx(.5,k=>{vfRing(x,y,.5,6+20*vfEo3(k),2.4*(1-k)+.3,G,(1-k)*.8);vfGlow(x,y,18,12+10*Math.sin(Math.PI*k),G,Math.sin(Math.PI*k)*.7,0)});
  const M=[];for(let i=0;i<vfN(14);i++)M.push([Math.random()*6.283,vfR(7,13),vfR(0,.25),vfR(3,6)]);
  vfFx(.9,(k,t)=>{for(const m of M){const u=vfCl((t-m[2])/.6);if(u<=0||u>=1)continue;const g=m[0]+u*m[3];vfGlow(x+Math.cos(g)*m[1]*(1-u*.4),y+Math.sin(g)*m[1]*.5*(1-u*.4),2+u*40,2.6*(1-u*.5),G,Math.sin(Math.PI*u),.8)}});vfLight(x,y,60,G,.6,.5)};

// the plain blow with what he holds: a sword draws a crescent, a dagger one clean cut, a staff or a bow-stave a short bright arc
vfx.swing=(a,v,dx,dy)=>{const k=wpnOf(a),[x,y]=vfE(v),[hx,hy]=vfE(a),dir=Math.atan2(dy||0,dx||0),sd=(a._sd=-(a._sd||1));
  if(k==='dagger'){vfCut(x,y,15,sd*.6,19,VFC.cold);vfCut(x,y,15,sd*.6,22,VFC.violet,.02);later(.05,()=>vfSpray('spark',5,x,y,15,{dir,sp:.9,v0:60,v:170,up:60,g:240,l0:.12,l:.3,c:[VFC.cold,VFC.violet,VFC.white],s0:.8,s:1.5,hot:1}));return}
  const c=k==='staff'?VFC.ember:k==='bow'?VFC.gold:VFC.steel,c2=k==='sword'?VFC.amber:c,w=k==='sword'?1:.7,fx=Math.sign(dx)||sd,R=19,g0=sd>0?2.2:-1.2,g1=sd>0?-1.2:2.2;
  // the arc stands up facing us and crosses the body, from the shoulder down or from the hip up, turn about
  vfFx(.3,q=>{const u1=vfEo3(Math.min(1,q/.3)),u0=vfEo(vfCl((q-.1)/.9)),al=q<.35?1:1-(q-.35)/.65;if(u1-u0<.02)return;const A=[],B=[];
    for(let i=0;i<=10;i++){const u=u0+(u1-u0)*i/10,g=g0+(g1-g0)*u,t=Math.sin(Math.PI*i/10),px=x-fx*3+fx*Math.cos(g)*R,pz=17+Math.sin(g)*R*.95;A.push([px,y,pz,9*w*t]);B.push([px,y,pz,4.6*w*t])}
    vfRibbon(A,c2,al*.55,0);vfRibbon(B,c,al,1.1)});
  later(.05,()=>{vfSpray('spark',6,x,y,14,{dir,sp:.9,v0:60,v:180,up:70,g:240,l0:.12,l:.32,c:[c,VFC.white],s0:.8,s:1.6,hot:1});vfLight(x,y,36,c,.4,.15)})};
