// ================= Prologue: the hand he reaches for =================
// STORY.md C01.1. In the last instant he can move he reaches for one of his friends, and the player says which.
// Three close-ups cut into the scene: two hands meeting, his fingers going hard around nothing, and a shaving of
// bright metal that stops in the air beside an iron guide. Then a great hand of light reaches after him, and misses.
// HIS OTHER HAND IS NEVER SHOWN. It had already pulled the release (C21.1), and nobody knows that yet. Do not add it.
const LH_AT={hero_open:[0,0,211,112,-30],hero_shut:[212,0,198,112,-30],grell:[0,113,255,112,0],tobin:[256,113,242,112,0],ashlow:[0,226,245,112,0],light_open:[246,226,160,160,0],light_shut:[0,387,160,160,0]};
// where each friend's fingertips end up against his hand: two of Grell's fingers, Tobin's glove, Ashlow's cuff
const LH_GRIP={grell:[112,12],tobin:[100,6],ashlow:[52,-20]};
const LH={img:null,ok:false,st:null,tmp:null},LH_ID={grell:'grell',pip:'tobin',ashlow:'ashlow'};
function lhLoad(){if(LH.img)return LH.p;const i=LH.img=new Image();return LH.p=new Promise(r=>{i.onload=()=>{LH.ok=true;LH.st=stoneOf(i);r()};i.onerror=()=>{LH.img=null;r()};i.src='px/lthands.png'})}
const lhSpr=(g,n,x,y,k,st)=>{const a=LH_AT[n];g.drawImage(st?LH.st:LH.img,a[0],a[1],a[2],a[3],Math.round(x+a[4]*k),Math.round(y),a[2]*k,a[3]*k)};
const lhEase=k=>k<=0?0:k>=1?1:1-Math.pow(1-k,3);

// ---- the choice: three friends, no names, and a line of red light that has already found him ----
const lhFriends=()=>LST.party.filter(q=>!q.hero);
function lhReach(){return new Promise((res,rej)=>{LST.reach={i:-1,t0:LST.t,res,rej}})}
function lhPick(i){const r=LST.reach;if(!r||LST.t-r.t0<.3)return;LST.reach=null;ltSfx('ok');r.res(lhFriends()[i])}
function lhKey(k){const r=LST.reach,n=3;if(k==='arrowleft'||k==='a'||k==='arrowup'||k==='w'){r.i=r.i<0?0:(r.i+n-1)%n;ltSfx('cur')}
  else if(k==='arrowright'||k==='d'||k==='arrowdown'||k==='s'){r.i=r.i<0?n-1:(r.i+1)%n;ltSfx('cur')}
  // a key pressed too early only lights somebody up: nobody is chosen by accident
  else if(k==='enter'||k===' '||k==='z'){if(r.i<0){r.i=1;ltSfx('cur')}else lhPick(r.i)}}
function lhTap(x,y){const[ox,oy]=ltO();let b=-1,d=24;lhFriends().forEach((q,i)=>{const e=Math.abs(x-(ox+200+q.dx));if(e<d&&y>oy+LT_PY-58&&y<oy+LT_PY+12){d=e;b=i}});if(b>=0){LST.reach.i=b;lhPick(b)}}
function lhAimDraw(g){const h=LST.party.find(q=>q.hero),t=LST.t;if(LST.aim){g.save();g.globalCompositeOperation='lighter';const k=Math.min(1,(t-LST.aim)/.35),x1=200+(h.dx)*k,y1=64+(LT_PY-18-64)*k;
    g.globalAlpha=.35+.2*Math.sin(t*23);ltLine(g,200,64,x1,y1,'#a01028',3);g.globalAlpha=.95;ltLine(g,200,64,x1,y1,'#ff5a4a',1);if(k>=1){g.fillStyle='#ffd0c0';g.fillRect(Math.round(x1)-1,Math.round(y1)-1,3,3)}g.restore()}
  const r=LST.reach;if(!r)return;lhFriends().forEach((q,i)=>{const on=r.i===i,x=200+q.dx,k=.5+.5*Math.sin(t*5+i*1.3);if(on){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(x,LT_PY-20,3,x,LT_PY-20,30);gl.addColorStop(0,'rgba(255,205,120,.38)');gl.addColorStop(1,'rgba(255,160,80,0)');g.fillStyle=gl;g.fillRect(x-32,LT_PY-52,64,56);g.restore();ltHeroDraw(g,q)}g.save();g.globalAlpha=on?1:.55+.4*k;g.strokeStyle=on?LTC.gold2:'#cfc4e0';g.lineWidth=1;g.beginPath();g.ellipse(x,LT_PY-1,on?14:11,on?4.5:3.5,0,0,6.283);g.stroke();
    if(on){const y=LT_PY-52+Math.round(Math.sin(t*6));g.fillStyle=LTC.gold2;g.fillRect(x-3,y,7,1);g.fillRect(x-2,y+1,5,1);g.fillRect(x-1,y+2,3,1);g.fillRect(x,y+3,1,1)}g.restore()})}
// he throws himself toward them
async function lhLean(p,q){const a=p.dx,b=q.dx+(q.dx>p.dx?-16:16);for(let i=1;i<=6;i++){p.dx=Math.round(a+(b-a)*lhEase(i/6));await ltWait(.03)}}

// ---- the close-ups ----
function lhCut(k,o){LST.cut=Object.assign({k,t0:LST.t},o);ltDraw()}
function lhCutDraw(g){const c=LST.cut,W=LST.W,H=LST.H;g.fillStyle='#050208';g.fillRect(0,0,W,H);if(c.k==='shave')lhShaveDraw(g,LST.t-c.t0);else if(LH.ok)lhHandsDraw(g,c,LST.t-c.t0)}
function lhHandsDraw(g,c,t){const W=LST.W,H=LST.H,k=W>=500&&H>=240?2:1,PW=Math.min(W,300*k),PH=Math.min(116*k,H-74),px=Math.round((W-PW)/2),py=Math.max(6,Math.round((H-62-PH)/2)),st=c.k==='stone';
  g.save();g.beginPath();g.rect(px,py,PW,PH);g.clip();
  const bg=g.createLinearGradient(0,py,0,py+PH);bg.addColorStop(0,st?'#3c3a44':'#3a0c22');bg.addColorStop(.5,st?'#77747e':'#6e1834');bg.addColorStop(1,st?'#26242c':'#1c0818');g.fillStyle=bg;g.fillRect(px,py,PW,PH);
  // streaks rushing past, until the light takes them
  if(!st){const R=ltRng(31);for(let i=0;i<34;i++){const y=py+R()*PH,l=(30+R()*90)*k,sp=(160+R()*320)*k,x=px+PW-((R()*(PW+l)+t*sp)%(PW+l));g.globalAlpha=.18+R()*.3;g.fillStyle=R()<.3?'#ff8a6a':'#a83a5a';g.fillRect(Math.round(x),Math.round(y),Math.round(l),k)}g.globalAlpha=1}
  const f=c.who,[tx,dy]=LH_GRIP[f],hx=px+PW/2-150*k,hy=Math.round(py+PH/2-58*k),sway=st?0:Math.round(Math.sin(t*9)*.6)*k;
  if(!st){const a=lhEase(t/.62),met=t>.66,sq=met?Math.round(Math.max(0,1-(t-.66)/.18)*2)*k:0;
    lhSpr(g,f,hx+tx*k+(1-a)*(120*k)+sq+sway,hy+dy*k,k);lhSpr(g,met?'hero_shut':'hero_open',hx-(1-a)*70*k-sq+sway,hy,k);
    if(met&&t<.95){const e=(t-.66)/.29;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-e)*.8;g.strokeStyle='#ffe0b0';g.lineWidth=k;g.beginPath();g.arc(hx+148*k,hy+58*k,(8+e*46)*k,0,6.283);g.stroke();g.restore()}
    // the red line, still on him
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.25*Math.sin(t*27);ltLine(g,px+PW*.62,py,hx+58*k,hy+62*k,'#ff4a3a',k);g.restore()}
  else{const out=lhEase(t/.4);if(t<.42)lhSpr(g,f,hx+tx*k+out*190*k,hy+dy*k,k);lhSpr(g,'hero_shut',hx,hy,k);
    // stone runs from the cuff to the fingertips
    const q=Math.max(0,Math.min(1,(t-.35)/.95)),x0=hx-30*k,cut=Math.round(x0+q*200*k);g.save();g.beginPath();g.rect(px,py,Math.max(0,cut-px),PH);g.clip();lhSpr(g,'hero_shut',hx,hy,k,1);g.restore();
    if(q>0&&q<1){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5;const e=LH_AT.hero_shut;g.fillStyle='#fff';for(let i=0;i<9;i++)g.fillRect(cut+Math.round((Math.random()-.5)*3*k),hy+Math.round((34+Math.random()*50)*k),k,k);g.restore()}}
  // the edges fall away into the dark
  const vg=g.createLinearGradient(px,0,px+PW,0);vg.addColorStop(0,'rgba(5,2,8,.95)');vg.addColorStop(.14,'rgba(5,2,8,0)');vg.addColorStop(.86,'rgba(5,2,8,0)');vg.addColorStop(1,'rgba(5,2,8,.95)');g.fillStyle=vg;g.fillRect(px,py,PW,PH);g.restore();
  g.fillStyle=LTC.gold;g.fillRect(px,py-2,PW,1);g.fillRect(px,py+PH+1,PW,1)}

// a shaving of bright metal, falling past an iron upright. It turns once, and time catches it.
const LH_FALL=1.15;
function lhShaveDraw(g,t){const W=LST.W,H=LST.H,k=H>=240&&W>=300?2:1,cx=Math.round(W/2),gw=30*k,gx=cx-46*k,tt=Math.min(t,LH_FALL),stop=t>=LH_FALL;
  const bg=g.createRadialGradient(cx+20*k,H*.5,4,cx+20*k,H*.5,170*k);bg.addColorStop(0,'#4a1c38');bg.addColorStop(.5,'#220c20');bg.addColorStop(1,'#0a0410');g.fillStyle=bg;g.fillRect(0,0,W,H);
  // dust, falling with it and stopping with it
  const R=ltRng(77);for(let i=0;i<46;i++){const x=R()*W,v=(20+R()*70)*k,y=(R()*H+tt*v)%H;g.globalAlpha=.25+R()*.5;g.fillStyle=R()<.4?'#ffd877':'#a08098';g.fillRect(Math.round(x),Math.round(y),k,k)}g.globalAlpha=1;
  // the guide: one great iron upright, stamped with a rule
  const IR=['#a6a0b8','#77718a','#5b556d','#4b455c','#3d384c','#332e41','#292536','#1f1b29'];for(let i=0;i<gw;i+=k)g.fillStyle=IR[Math.min(7,Math.floor(i/gw*8))],g.fillRect(gx+i,0,k,H);
  for(let y=((H*.5)%(7*k))|0,n=0;y<H;y+=7*k,n++){const l=(n%5?5:10)*k;g.fillStyle='#17131f';g.fillRect(gx+gw-l-2*k,y,l,k);g.fillStyle='#8d87a2';g.fillRect(gx+gw-l-2*k,y+k,l,1)}
  for(const y of[.16,.84]){g.fillStyle='#15111c';g.fillRect(gx+5*k,Math.round(H*y),7*k,7*k);g.fillStyle='#8a849e';g.fillRect(gx+6*k,Math.round(H*y)+k,4*k,3*k)}
  // over it, only the edge of something heavy
  const by=Math.max(14,Math.round(H*.5-66*k));g.fillStyle='#0c0812';g.fillRect(gx+gw,0,W,by);g.fillStyle='#3c374b';g.fillRect(gx+gw,by-5*k,W,4*k);g.fillStyle='#efe9ff';g.fillRect(gx+gw,by-k,W,k);g.globalAlpha=.35;g.fillStyle='#ffd877';g.fillRect(gx+gw,by,W,k);g.globalAlpha=1;
  // the curl
  const e=tt/LH_FALL,sx=cx+22*k,sy=H*.5-40*k+e*e*56*k,rot=-1.1+e*6.283,P=[],N=420;
  for(let i=0;i<N;i++){const s=i/N,a=s*14.6+rot,r=(7+s*17)*k,z=Math.sin(a);P.push([z,sx+Math.cos(a)*r,sy+(s-.5)*30*k+z*5*k,a,s])}
  P.sort((a,b)=>a[0]-b[0]);for(const[z,x,y,a,s]of P){const l=Math.max(0,Math.cos(a-2.2)),h=l>.93,c=z<0?(l>.6?'#8a6a48':'#57405a'):h?'#ffffff':l>.6?'#ffe9b0':l>.25?'#e0b060':l>.05?'#a87c4a':'#6c5060',w=Math.round((s>.98?4:s<.05?5:9)*k);g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y-w/2),k,w);if(z>0){g.fillStyle='#fff6d8';g.fillRect(Math.round(x),Math.round(y-w/2),k,k)}}
  if(stop){const q=t-LH_FALL;if(q<.6){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-q/.6;ltRing(g,sx,sy,(30+q*80)*k,'#ffe8b0');g.restore()}
    // the whole picture gives a lurch
    if(q<.12){g.fillStyle='rgba(255,250,235,'+(.5*(1-q/.12)).toFixed(2)+')';g.fillRect(0,0,W,H)}}}
async function lhShave(){lhCut('shave');ltSfx('shave');await ltWait(LH_FALL);ltSfx('clunk');ltSfx('freeze');await ltWait(1.9);ltCheck();LST.cut=null}

// ---- the hand of light: up from behind the dais, after the last of the four. It misses. ----
// (always on the right: on the left the iron upright would cut the hand in two)
function lhThrow(){const hs=LST.party.filter(q=>!q.hero),h=LST.party.find(q=>q.hero),dir={grell:[-1.15,-1],pip:[.7,-1.25],ashlow:[1.2,-.85]};
  hs.forEach((q,i)=>{const d=dir[q.id];q.fly={t0:LST.t+i*.28,vx:d[0]*175,vy:d[1]*150,vr:(i%2?1:-1)*(2.5+i)}});
  const side=1,[,oy]=ltO(),gx=200+side*Math.min(80,Math.round(LST.W/2)-48),ty=Math.max(-60,36-oy);
  h.fly={t0:LST.t+1.15,vr:side*1.7,to:[gx-(200+h.dx),ty-(LT_PY-20)]};LST.grab={t0:LST.t+1.35,x:gx,top:ty+24}}
// how far he has gone, k seconds after he left: a hard throw that slows, then on and away into the dark
const lhFlyAt=(f,k)=>{const e=lhEase(k/1.35),d=Math.max(0,k-1.35);return[f.to[0]*e,f.to[1]*e-d*16,Math.max(.12,1-k*.24)]};
function lhGrabDraw(g){const G=LST.grab,t=G?LST.t-G.t0:-1;if(!G||t<0||!LH.ok||t>3)return;if(!G.s){G.s=1;ltSfx('grab');LST.sov.anim='revoke';LST.sov.a0=LST.t;LST.sov.hold=4}
  const shut=t>.98;if(shut&&G.s<2){G.s=2;LST.shake=Math.max(LST.shake,4);ltSfx('miss')}
  const W=LST.W,H=LST.H,[ox,oy]=ltO();if(!LH.tmp)LH.tmp=document.createElement('canvas');const c=LH.tmp;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const q=c.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);
  const up=lhEase(t/1.0),y=oy+150-up*(150-G.top)+(shut?Math.min(12,(t-.98)*16)-14:0),x=ox+G.x-76;lhSpr(q,shut?'light_shut':'light_open',x,y,1);
  // it stands behind the dais, so the stone hides its wrist
  q.globalCompositeOperation='destination-out';q.drawImage(ltStage(),0,0);
  const a=Math.min(1,t*4)*(t>1.7?Math.max(0,1-(t-1.7)/1.0):1);g.save();g.globalCompositeOperation='lighter';
  const gl=g.createRadialGradient(ox+G.x,y+80,8,ox+G.x,y+80,110);gl.addColorStop(0,'rgba(255,200,100,'+(.34*a).toFixed(3)+')');gl.addColorStop(1,'rgba(160,60,120,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=a*.88;g.drawImage(c,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=a*(.16+.06*Math.sin(LST.t*17));g.drawImage(c,0,0);g.restore()}

// ---- on the dais: the same iron upright, standing behind the four of them, with its blade hung high ----
function lhGuide(g,ox,oy){const x=ox+116,b=oy+150,C=['#8d87a2','#5f596f','#45405a','#332e44','#221e2e'];g.fillStyle='#1c1828';g.fillRect(x-5,b-3,16,5);g.fillStyle='#5f596f';g.fillRect(x-4,b-4,14,2);for(let i=0;i<5;i++){g.fillStyle=C[i];g.fillRect(x+i,0,1,b-3)}
  for(let y=b-10;y>0;y-=6){g.fillStyle='#15111c';g.fillRect(x+2,y,2,1)}const y=oy+22;g.fillStyle='#2a2536';g.fillRect(x-3,y-9,22,9);g.fillStyle='#5f596f';g.fillRect(x-3,y-9,22,1);g.fillStyle='#d8d2ea';g.fillRect(x-3,y,22,1)}
// names are gone from the window: a face, and a smear of light where the word should be
function lhName(g,p,x,y,on){const ic=ltIcon(p.id);if(ic)g.drawImage(ic,1,0,11,11,x,y+1,11,11);const w={grell:30,hero:36,pip:28,ashlow:38}[p.id],gr=g.createLinearGradient(x+15,0,x+15+w,0),c=p.dead?'120,110,130':on?'255,226,150':'236,224,240';
  gr.addColorStop(0,'rgba('+c+',0)');gr.addColorStop(.3,'rgba('+c+',.55)');gr.addColorStop(.6,'rgba('+c+',.4)');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.fillRect(x+15,y+5,w,4);g.fillRect(x+18,y+4,w-8,6)}
