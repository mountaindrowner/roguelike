// ================= the mill and the miller's house, alive =================
// The sails run with the wind (faster in a gust, lazier in a lull) and their shadows sweep the grass. Swallows wheel round
// the cap by day and bats by night; flour dust drifts out under the mill door in the sun. In the house the fire shows through
// the windows, and now and then somebody walks past one. Close by you hear the sails go round, the mill's wood complain,
// the fire through the wall, a pot set down, and the hens.
let mlA=0,mlMotes=[],mlBeat=null;
const MLB=[0,1,2].map(i=>({ph:i*2.1,r:46+i*13,w:1.05+i*.3,h:120+i*13,dir:i===1?-1:1}));
const mlFind=k=>cur&&cur.id==='road'?bldgs.find(b=>b.m3===k):null;
// the mill's middle on the ground (x, and depth in ground units) and the height of its cap
function mlGeo(b){const M=b.m3M;if(M&&M.cen)return M.cen;return[b.px,(b.py-TH*1.5)*TW/TH,118]}
// a point h px above the ground at world (x,y): on screen in the 3D camera (with its scale), or in the world in the flat one
function mlPt(x,h,y){if(!C3.active)return[x,y-h,1,1];if(C3.a)[x,y]=trnV(x,y);const rel=(y-C3.ty)*C3.k,d=C3.D-rel*C3.cp-(h/C3.cp)*C3.sp;if(d<20)return null;
  return[C3.cx+C3.F*(x-C3.tx)/d,C3.cy-C3.F*(h-rel*C3.sp)/d,C3.F/d,0]}
function mlAt(x,h,y,fn){const P=mlPt(x,h,y);if(!P)return;ctx.save();if(P[3])ctx.translate(P[0],P[1]);else ctx.setTransform(P[2],0,0,P[2],P[0],P[1]);fn();ctx.restore()}
const mlSeen=(x,y)=>{const tx=Math.floor(x/TW),ty=Math.floor(y/TH);return inb(tx,ty)&&seen[ty][tx]};

function mlUpdate(dt){if(!cur)return;mlA+=dt*(.42+.32*wind());const m=mlFind('windmill');if(!m){mlMotes.length=0;return}
  const[cx,zc]=mlGeo(m),fy=(zc+40)*TH/TW,sun=ambient()>.6;
  if(sun&&mlMotes.length<16&&Math.random()<dt*3)mlMotes.push({x:cx+(Math.random()-.5)*20,y:fy+(Math.random()-.5)*4,h:1+Math.random()*5,vx:(Math.random()-.3)*3,vh:2+Math.random()*4,t:0,life:3+Math.random()*3,ph:Math.random()*6});
  for(let i=mlMotes.length-1;i>=0;i--){const p=mlMotes[i];p.t+=dt;p.x+=(p.vx+wind()*2.5+Math.sin(T*1.7+p.ph)*2)*dt;p.h+=p.vh*dt;if(p.t>p.life)mlMotes.splice(i,1)}}

// the standing things: smoke that rises in the 3D camera, swallows or bats round the cap, dust at the door
function mlLife(L,on3){
  if(on3)for(const p of puffs)if(p.fy)L.push([p.fy,()=>mlPuff(p),p.fy,,,,[p.x,p.fy,0]]);
  const m=mlFind('windmill');if(!m)return;const[cx,zc,ht]=mlGeo(m),k=TW/TH,amb=ambient(),night=amb<.45;
  if(amb<.45||amb>.6)for(let i=0;i<(night?2:3);i++){const o=MLB[i],a=T*o.w*o.dir*(night?1.4:1)+o.ph,R=o.r+8*Math.sin(T*.5+o.ph),x=cx+Math.cos(a)*R,y=(zc+Math.sin(a)*R)/k,
      h=o.h+10*Math.sin(T*.9+o.ph*2)+(night?7*Math.sin(T*5.3+o.ph):0),fy=Math.sin(a)>0?Math.max(y,m.py+1):y,fx=-Math.sin(a)*o.dir;
    L.push([fy,()=>mlAt(x,h,y,()=>mlBird(night,fx,o.ph)),fy,,,,[x,fy,0]])}
  for(const p of mlMotes)L.push([p.y,()=>{if(!mlSeen(p.x,p.y))return;const a=Math.sin(Math.PI*p.t/p.life)*.75;mlAt(p.x,p.h,p.y,()=>{ctx.fillStyle='rgba(255,244,214,'+a.toFixed(3)+')';ctx.fillRect(0,0,.8,.8)})},p.y,,,,[p.x,p.y,0]])}
function mlBird(night,fx,ph){const f=night?Math.sin(T*24+ph):Math.sin(T*.8+ph)>.35?.3:Math.sin(T*13+ph),s=fx<0?-1:1;ctx.scale(s,1);
  ctx.fillStyle=night?'#1c1418':'#262230';ctx.fillRect(-2,0,4,1);
  const span=night?5:4;for(let j=1;j<=span;j++){const dy=Math.round(-f*j*.55)-(night&&j===span?1:0);ctx.fillRect(-j*.6,dy,1,1);ctx.fillRect(j*.6-.4,dy,1,1)}
  if(!night){ctx.fillRect(-3,1,1,1);ctx.fillRect(-3,-1,1,1);ctx.fillStyle='#e8e0d0';ctx.fillRect(0,1,1,.6)}}
function mlPuff(p){const k=p.t/p.life,a=Math.min(1,p.t*3)*(1-k)*(p.dark?.7:.62);if(a<.01||!mlSeen(p.x,p.fy))return;
  mlAt(p.x,p.fy-p.y,p.fy,()=>{ctx.globalAlpha=a;ctx.fillStyle=p.dark?'#6e6864':'#d8d4cc';ctx.beginPath();ctx.ellipse(0,0,p.r*1.3,p.r*1.05,0,0,6.283);ctx.fill();ctx.globalAlpha=a*.5;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(-p.r*.3,-p.r*.35,p.r*.6,p.r*.45,0,0,6.283);ctx.fill();ctx.globalAlpha=1})}

// the sails' shadows run round on the grass with them (into the sun-shadow layer, in world space)
function mlShadow(g,sun){const m=mlFind('windmill'),M=m&&m.m3M;if(!M||!M.hub||!M.sailL)return;const[cx,hh,zs]=M.hub,Ls=M.sailL,fy=zs*TH/TW,K=.9;
  g.fillStyle='#000';for(let i=0;i<4;i++){const ph=-mlA+i*Math.PI/2+Math.PI/4,d0=Math.cos(ph),d1=Math.sin(ph),
    P=(r,s)=>{const X=cx+d0*r-d1*s,H=hh+d1*r+d0*s;return[X+sun.sx*K*H,fy+sun.sy*K*H]};
    for(const q of[[P(-4,-1.6),P(Ls,-1.6),P(Ls,1.6),P(-4,1.6)],[P(12,-4.5),P(Ls,-4.5),P(Ls,15),P(12,15)]]){g.beginPath();g.moveTo(q[0][0],q[0][1]);for(let j=1;j<4;j++)g.lineTo(q[j][0],q[j][1]);g.closePath();g.fill()}}}

// ---- sound: the sails going round, the mill's timbers, the fire through the house wall, a pot, the hens ----
function mlNz(d,v,f0,f1,q,pan,pk){if(!AC||muted)return;if(!noiseBuf)noise(.001,.0001);const t=AC.currentTime,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;
  fl.type='bandpass';fl.Q.value=q;fl.frequency.setValueAtTime(f0,t);fl.frequency.linearRampToValueAtTime(f1,t+d*pk);fl.frequency.linearRampToValueAtTime(f0*.9,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*pk);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);
  if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p);p.connect(ambBus)}else g.connect(ambBus);s.start(t,Math.random()*.4);s.stop(t+d+.05)}
function mlTick(){setTimeout(mlTick,120);if(!AC||muted||state!=='play'||document.hidden||!cur||cur.id!=='road'||combat&&Math.random()<.5)return;const L=typeof leader==='function'&&P?leader():null;if(!L)return;
  const near=(b,r)=>{const dx=b.px/TW-.5-L.rx,dy=b.y-1-L.ry,d=Math.hypot(dx,dy*1.25);return[Math.pow(Math.max(0,1-d/r),1.5),clamp(dx/9,-.85,.85)]},roll=r=>Math.random()<r*.12;
  const m=mlFind('windmill');if(m){const[v,pan]=near(m,16),bt=Math.floor((mlA-Math.PI*.75+.35)/(Math.PI/2)),sp=.42+.32*wind();
    if(mlBeat!==null&&bt!==mlBeat&&v>.02){mlNz(.95,.05*v*Math.min(1.3,sp/.6),300,620+sp*220,1.1,pan,.42);av(150,.1,{type:'triangle',v:.016*v,q:600,delay:.45,pan:pan*.6})}mlBeat=bt;
    if(v>.05&&roll(.22)){const f=64+Math.random()*12;av(f,.8,{type:'sawtooth',f2:f*.86,v:.011*v,at:.25,q:360,pan});if(Math.random()<.4)av(f*2.1,.5,{type:'triangle',f2:f*1.8,v:.006*v,at:.15,q:900,delay:.5,pan})}}
  const h=mlFind('mhouse');if(h){const[v,pan]=near(h,9);
    if(v>.03){if(roll(5*v))anz(.03+Math.random()*.03,.035*v,'bandpass',700+Math.random()*700,{q:.9,pan});
      if(roll(.05))av(1900+Math.random()*900,.5,{type:'triangle',v:.005*v,q:2600,pan});
      if(roll(.03))anz(.35,.02*v,'lowpass',380,{f2:260,q:.6,pan})}}
  if(ambient()>.5)for(const n of hens){const dx=n.x/TW-L.rx,dy=n.y/TH-L.ry;if(dx*dx+dy*dy>36||!roll(.07))continue;const f=480+Math.random()*120,pn=clamp(dx/9,-.8,.8),c=1+(Math.random()*3|0);
    for(let i=0;i<c;i++)av(f*(i===c-1?1.25:1),.07,{type:'square',f2:f*.85,v:.006,q:1400,delay:i*.13,pan:pn})}}
setTimeout(mlTick,1500);
