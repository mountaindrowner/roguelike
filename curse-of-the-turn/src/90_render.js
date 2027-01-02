// ================= render: the 45 degree look, and a world that keeps moving while you think =================
// The art is made of big square pixels, so a very sharp screen gains nothing from being filled dot by dot. An art pixel is a
// whole number of canvas dots (SC); on big or double-density screens that number comes down until the canvas is about two
// million dots, with the same amount of the world in view. If the frames are still slow, or Fast graphics is on, it comes down further.
// VIEW: how close the camera stands. 1 is an art pixel to a whole number of dots; .85 is the camera drawn back 15%, everywhere.
const VIEW=.85;
let QSTEP=0,QFAST=false,QFPS=false;try{QFAST=localStorage.getItem('cott_fast')==='1';QFPS=localStorage.getItem('cott_fps')==='1'}catch(e){}
function resize(){const d=Math.min(window.devicePixelRatio||1,2),w=innerWidth*d,h=innerHeight*d,S=Math.max(2,Math.floor(Math.min(w/(TW*(w<h?10:16)),h/(TH*12))));let s=S;while(s>3&&w*h*(s/S)**2>2.1e6)s--;
  s=QFAST?2:Math.max(2,s-QSTEP);dpr=d*s/S;cw=cv.width=Math.round(innerWidth*dpr);ch=cv.height=Math.round(innerHeight*dpr);cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';cv.style.imageRendering=s<S?'pixelated':'';SC=s*VIEW;
  vign=null}
let vignFor=null;function vignNow(){if(vign&&vignFor===ctx)return vign;vignFor=ctx;const g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.35,cw/2,ch/2,Math.max(cw,ch)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');return vign=g}
addEventListener('resize',resize);resize();
let tStep=0,tock={x:0,y:0};
const camTarget=()=>combat?P:leader();
function update(dt){T+=dt;const real=dt;if(freeze>0){freeze-=dt;dt*=.04}dt=jTime(dt,real);
  for(let i=fxq.length-1;i>=0;i--){if(!fxq[i])continue;fxq[i].t-=real;if(fxq[i].t<=0){const f=fxq.splice(i,1)[0];f.fn()}}
  if(!P||!map)return;if(state==='play'&&!modal)playT+=real;
  typeTick(real);
  const k=Math.min(1,dt*18);for(const e of [...party,...mons,...npcs]){e.rx+=(e.x-e.rx)*k;e.ry+=(e.y-e.ry)*k;e.lx-=e.lx*Math.min(1,dt*14);e.ly-=e.ly*Math.min(1,dt*14);if(e.flash>0)e.flash-=dt}
  jUpdate(dt,real);vfTick(dt,real);
  for(let i=dying.length-1;i>=0;i--){dying[i].t-=real;if(dying[i].t<=0)dying.splice(i,1)}
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*2;if(p.t>p.life)parts.splice(i,1)}
  for(let i=floats.length-1;i>=0;i--){const f=floats[i];f.t+=dt;f.y+=f.vy*dt;f.vy*=1-dt*3;if(f.t>f.dur)floats.splice(i,1)}
  for(let i=rings.length-1;i>=0;i--){rings[i].t+=dt;if(rings[i].t>.45)rings.splice(i,1)}
  for(let i=bolts.length-1;i>=0;i--){bolts[i].t+=real;if(bolts[i].t>(bolts[i].rope?.3:.22))bolts.splice(i,1)}
  for(let i=arrows.length-1;i>=0;i--){arrows[i].t+=real;if(arrows[i].t>.16)arrows.splice(i,1)}
  for(let i=lobs.length-1;i>=0;i--){lobs[i].t+=real;if(lobs[i].t>.28)lobs.splice(i,1)}
  const gr=pfRect('goldI'),gx=(gr.left+gr.width/2)*dpr,gy=(gr.top+gr.height/2)*dpr;
  for(let i=flyers.length-1;i>=0;i--){const f=flyers[i];f.t+=real;if(f.t<.35){f.vy+=340*real;f.x+=f.vx*real;f.y+=f.vy*real}else{if(f.sx==null){[f.sx,f.sy]=C3.a?trnFrom(f.b||(f.b=trnBase(f.x,f.y)),f.x,f.y):w2s(f.x,f.y);f.t0=f.t}const kk=Math.min(1,(f.t-f.t0)/.4),e=kk*kk;f.px=f.sx+(gx-f.sx)*e;f.py=f.sy+(gy-f.sy)*e-Math.sin(kk*3.14)*60*dpr;if(kk>=1){dispGold+=f.v;SFX.coin(f.c);flyers.splice(i,1)}}}
  if(inv){if(!flyers.length)dispGold=inv.gold;const g=Math.round(Math.min(dispGold,inv.gold));if(g!==lastG){$('gold').textContent=g;lastG=g}}
  shakeAmt=Math.max(0,shakeAmt-real*36*Math.max(.3,shakeAmt/4));flashA=Math.max(0,flashA-real*2.2);
  if(fadeT>0){fadeA=Math.min(1,fadeA+real*4);if(fadeA>=1&&!pxHold()){fadeT=0;const f=fadeFn;fadeFn=null;if(f)f()}}else fadeA=Math.max(0,fadeA-real*2.5);
  landUncam();landTick();trnTick(real);const ct=hlwCam()||c6Cam()||lnCam()||lwCam()||tlCam()||hmCam()||rwCam()||tbCam()||swCam()||srCam()||camTarget();
  if(state==='title'){camX=TW*22+Math.sin(T*.12)*TW*8;camY=TH*14+Math.sin(T*.09)*TH*5}else if(ct){camX+=(ct.rx*TW+12-camX)*Math.min(1,real*8);camY+=(ct.ry*TH+6-camY)*Math.min(1,real*8)}
  if(btCam(real)){}else if(cur&&cur.rise&&cur.rise!==rmRise&&!cur.land&&c3On()&&state!=='title')riseCam(ct,real);else{C3.th=0;const vw2=cw/SC/2,vh2=ch/SC/2,W=MW*TW,Hh=MH*TH,pe=$('pad'),padM=pe&&pe.offsetHeight?pe.offsetHeight*dpr/SC*.85:0;
    if(c3On()&&C3.F){// the lens sees further up than down, and widest at the far edge
      c3Set(SC*(1+JX.zoom),0,0);const e=c3Extent(),top=Math.min(e.dyT,vh2+TH*2);const up=rmReady()?RM.up:0,lo=rmReady()?Math.max(padM,64*dpr/SC):Math.max(padM,24*dpr/SC);const hold=(W,Hh)=>{camX=W>e.hwB*2?clamp(camX,e.hwB,W-e.hwB):W/2;camY=Hh+lo+up>top+e.dyB?clamp(camY,top-Math.max(WH,up),Hh-e.dyB+lo):rmReady()?Math.max((Hh+padM-up)/2,Hh-e.dyB+lo):(Hh+padM)/2};if(C3.a)trnClamp(hold);else hold(W,Hh)}
    else{camX=W>vw2*2?clamp(camX,vw2,W-vw2):W/2;camY=Hh+padM>vh2*2?clamp(camY,vh2-WH,Hh-vh2+padM):(Hh+padM)/2}}
  if(cur&&cur.land&&ct&&state!=='title'&&c3On()&&cur.rise)landCam(ct,real);
  if(travel){tStep-=real;if(tStep<=0){tStep=.1;travelStep()}}
  if(targeting)tPrompt();
  // drifting motes, wisps on their own time, and Tock bobbing at your shoulder
  const vw=cw/SC,vh=ch/SC,lx=camX-vw/2,ly=camY-vh/2,kind=B.amb,rate={petal:6,spore:9,snow:28,dust:7,ember:14}[kind]||0;
  for(let n=rate*real*(vw*vh)/90000;n>0;n--){if(fr()>n)break;const a={x:lx+fr()*vw,y:ly+fr()*vh,t:0,ph:fr()*6,s:1};
    if(kind==='petal'){a.y=ly-10;a.vx=8+fr()*10;a.vy=12+fr()*10;a.life=9;a.c=fr()<.5?'#f8cad6':'#e8a4b8'}
    else if(kind==='spore'){a.vx=(fr()-.5)*4;a.vy=-4-fr()*5;a.life=5;a.c=fr()<.5?'#c070ff':'#8adae0';a.glow=1}
    else if(kind==='snow'){a.y=ly-10;a.vx=-4-fr()*5;a.vy=14+fr()*12;a.life=8;a.c='#fff';a.s=fr()<.3?2:1}
    else if(kind==='dust'){a.vx=(fr()-.5)*3;a.vy=(fr()-.5)*2;a.life=6;a.c='#e8d0a0'}
    else{a.vx=(fr()-.5)*6;a.vy=-14-fr()*12;a.life=3;a.c=fr()<.5?'#ffb040':'#ff6a20';a.glow=1;a.y=ly+vh*(.3+fr()*.7)}
    amb.push(a)}
  for(let i=amb.length-1;i>=0;i--){const a=amb[i];a.t+=real;a.x+=(a.vx+Math.sin(T*1.7+a.ph)*6)*real;a.y+=a.vy*real;if(a.t>a.life||amb.length>420)amb.splice(i,1)}
  for(const w of wisps){if(Math.hypot(w.tx-w.x,w.ty-w.y)<4){let tx,ty,t=0;do{tx=w.home[0]+rr(-4,4);ty=w.home[1]+rr(-3,3);t++}while((!inb(tx,ty)||map[ty][tx]===1)&&t<10);w.tx=TX(tx)+fr()*10;w.ty=TY(ty)-6}
    w.x+=(w.tx-w.x)*real*.35+Math.sin(T*1.3+w.ph)*real*6;w.y+=(w.ty-w.y)*real*.35+Math.cos(T*1.1+w.ph)*real*5}
  const L=leader();if(L){const tx=L.rx*TW+12+(L.face<0?14:-14),ty=L.ry*TH-14+Math.sin(T*2.2)*3;tock.x+=(tx-tock.x)*Math.min(1,real*3);tock.y+=(ty-tock.y)*Math.min(1,real*3)}
  lifeUpdate(real);cartFrame(real);watchFrame();rwFrame(real);tbFrame(real);swFrame(real);mwFrame(real);sfFrame(real);ckFrame(real);srFrame(real);sgFrame(real);skFrame(real);hmFrame(real);tlFrame(real);rtFrame(real);kpFrame(real);lnFrame(real);lwFrame(real);c6Frame(real);vcFrame(real);if(eyeT>0)eyeT+=real}
let offX=0,offY=0,hits=[],pvs=[],lastQT=0;
const frameOf=(a,k=0)=>{if(typeof a==='function')a=a();return Array.isArray(a)?a[Math.floor(T*6+k)%a.length]:a};
function blit(img,cx,by,flip){if(!img)return;const w=img.width,h=img.height,x=Math.round(cx-w/2),y=Math.round(by-h);if(flip){ctx.save();ctx.translate(x+w,y);ctx.scale(-1,1);ctx.drawImage(img,0,0);ctx.restore()}else ctx.drawImage(img,x,y)}
const wind=()=>.7+.5*Math.sin(T*.37)+.25*Math.sin(T*1.13);
// swaying sprites: each pose is cut once and cached, so a forest costs one drawImage per tree
const swayCache=new WeakMap();
function swayPose(img,q){let m=swayCache.get(img);if(!m){m=new Map();swayCache.set(img,m)}let c=m.get(q);if(!c){const w=img.width,h=img.height,s=q/2,pad=8;c=document.createElement('canvas');c.width=w+pad*2;c.height=h;const g=c.getContext('2d');
  for(let r=0;r<h;r+=2){const off=Math.round(s*Math.pow((h-r)/h,1.6));g.drawImage(img,0,r,w,Math.min(2,h-r),pad+off,r,w,Math.min(2,h-r))}m.set(q,c)}return c}
function blitSway(img,cx,by,amp,ph){if(!amp){blit(img,cx,by);return}if(img.rig){rigBlit(img,cx,by,amp,ph);return}const s=Math.sin(T*1.4+ph)*amp*wind(),q=Math.max(-3,Math.min(3,Math.round(s)));const c=swayPose(img,q);ctx.drawImage(c,Math.round(cx-img.width/2)-8,Math.round(by-img.height))}
let monBlank=null;// a creature whose picture is still on its way
function monImg(m){if(m.k==='barrel')return BARREL;if(m.k==='nest')return WP.nest;if(m.k==='turret')return TURRET[Math.floor(T*4)%2];{const pk=pxMon(m);if(pxGet(pk))return pxFrame(m,pk)}const sp=MD[m.k].spr||m.k,s=MS[sp]||MS[m.k];if(!s)return monBlank||(monBlank=mk(24,24,()=>{}));let img=!Array.isArray(s)?s:sp==='bandit'?s[T-m.moved<.25?1+(Math.floor(T*10)%2):0]:m.boss?s[Math.floor(T*2.5)%2]:s[Math.floor(T*(m.fly?10:5)+m.ph)%s.length];
  return MD[m.k].stone?stoneOf(img):img}
function heroImg(h){const img=heroImgBase(h);return h.wake!=null?wakeImg(h,img):img}
// Chapter One opens on a statue: the hero stands in stone, trembles, then cracks free from the head down
const WAKE_STONE=2.4,WAKE_CRACK=1.1;let wakeC=null;
function wakeImg(h,img){const k=T-h.wake;if(k<0||k>WAKE_STONE+WAKE_CRACK+.2){delete h.wake;if(cutscene==='wake'&&!HLW.on)cutscene=null;return img}
  if(k>1.5&&!h.wk1){h.wk1=1;SFX.bump();shake(1.5)}
  if(k>WAKE_STONE&&!h.wk2){h.wk2=1;wakeBurst(h)}
  // the statue wears the legendary gear of the prologue; what steps out of it is in rags
  const lk=hdOf(h).spr+'_legend',lf=pxGet(lk)?pxFrame(h,lk):img,st=cur.id==='hollow'?hlwStatue(h,lf,!!pxGet(lk)):stoneOf(lf);if(k<WAKE_STONE)return st;
  const f=Math.min(1,(k-WAKE_STONE)/WAKE_CRACK),W=st.width,H=st.height,ox=Math.round((W-img.width)/2),oy=(H-(st.fp||0))-(img.height-(img.fp||0));
  if(!wakeC||wakeC.width!==W||wakeC.height!==H){wakeC=document.createElement('canvas');wakeC.width=W;wakeC.height=H}
  const g=wakeC.getContext('2d'),cut=Math.round(H*f);g.clearRect(0,0,W,H);g.save();g.beginPath();g.rect(0,0,W,cut);g.clip();g.drawImage(img,ox,oy);g.restore();
  g.drawImage(st,0,cut,W,H-cut,0,cut,W,H-cut);
  // the fracture line: bright where it is breaking
  if(f<1){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,240,200,.85)';for(let x=0;x<W;x++){const y=cut+((x*7)%3)-1;g.fillRect(x,y,1,1)}g.globalCompositeOperation='source-over'}
  wakeC.fp=st.fp;wakeC.px=img.px;wakeC.port=img.port;return wakeC}
function wakeBurst(h){(SFX.hitSynth||SFX.hit)();shake(4);flashA=.25;flashC='#e8e2d4';const x=wx(h),y=wy(h);burst(x,y-10,'#9a9890',22,70,160,2,.9);burst(x,y-4,'#c8c4b8',12,40,120,1,.7);burst(x,y-12,'#d8c070',14,90,180,2,.9);burst(x,y-8,'#6a86d8',10,80,170,2,.8);
  for(let i=0;i<8;i++)later(.12+i*.12,()=>burst(x+(fr()-.5)*10,y-18+i*2,'#8a8880',3,30,200,1,.5))}
function heroImgBase(h){const pk=pxHero(h);if(pk&&pxGet(pk)){const im=pxFrame(h,pk);return h.sat?sitOf(im):im}return h.bear>0?BEAR[(h.step+(T-(h.mt||0)<.2?1:0))%2]:(HSPR[hdOf(h).spr]||HSPR.fighter)[h.step]}
function npcImg(n){const im=npcImg0(n);if(n.sat)return sitOf(im);return n.cut?cutLegs(im,n.cut):im}
// somebody who has had to sit down: the same figure with its legs folded under it (h.sat)
const sitC=new WeakMap();
function sitOf(im){if(!im||!im.getContext)return im;let c=sitC.get(im);if(c)return c;const fp=im.fp||0,H=im.height-fp,d=im.getContext('2d').getImageData(0,0,im.width,im.height).data;let y0=0;t:for(;y0<H;y0++)for(let x=0;x<im.width;x++)if(d[(y0*im.width+x)*4+3]>40)break t;
  const h=H-y0,L=Math.round(h*.4),l=Math.round(L*.34),cut=L-l;c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const w=im.width;g.drawImage(im,0,H-L,w,L,-w*.09,H-l,w*1.18,l);g.drawImage(im,0,0,w,H-L,0,cut,w,H-L);for(const k of['px','fp','port'])if(im[k]!=null)c[k]=im[k];sitC.set(im,c);return c}
// someone sitting in the cart: the side of it hides their legs
const cutC=new WeakMap();
function cutLegs(im,k){if(!im)return im;let m=cutC.get(im);if(!m)cutC.set(im,m={});if(m[k])return m[k];const c=document.createElement('canvas'),h=Math.max(1,im.height-(im.fp||0)-k);c.width=im.width;c.height=h;c.getContext('2d').drawImage(im,0,0);c.px=im.px||1;c.port=im.port;return m[k]=c}
function npcImg0(n){{const pk=PX_NPC[n.def.id];if(pk&&pxGet(pk)){if(n.grey||n.def.stone&&n.def.stone()&&!n.def.puzzle)return stoneOf(PX[pk].idle.se[0]);return pxFrame(n,pk)}}const s=n.def.spr();let img=Array.isArray(s)?(n.def.still?s[0]:s[Math.floor(T*2+n.ph)%s.length]):s;if(n.def.stone&&n.def.stone()&&!n.def.puzzle)img=stoneOf(Array.isArray(s)?s[0]:s);return img}
function drawEnt(e,img,kind){if(!img)return;/* its picture is still on the way: one missing frame must not stop the others */const pxa=!!img.px||!!img.fp,lk=pxa?.45:1,cx=(e.rx+e.lx*lk)*TW+12+(e.nudge||0),by=(e.ry+e.ly*lk)*TH+TH-2-(e.lift||0),flip=flipOf(e),isH=kind==='hero',bob=pxa?(e.fly?-5:0):isH?(Math.sin(T*2.6+(e.ph||0))>.75?1:0):e.obj||kind==='npc'?0:(e.fly?Math.round(Math.sin(T*6+e.ph)*2)-5:(Math.sin(T*5+e.ph)>0?1:0)),sw=Math.min(img.width,e.boss?50:26);
  if(!e.lift){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(cx,by-(pxa&&!e.fly?(e.boss?3:1.5):0),sw/2.6,e.boss?6:2.5,0,0,6.283);ctx.fill()}
  const hop=(pxa||e.fly||e.obj||(e.def&&(e.def.puzzle||e.def.still)))?0:Math.round(Math.sin(Math.min(1,Math.abs(e.x-e.rx)+Math.abs(e.y-e.ry))*Math.PI)*3),y=by-(isH?0:bob)+(isH?bob:0)-hop+(img.fp||0);
  if(isH&&e.down){ctx.save();ctx.translate(cx,by-2);ctx.rotate(-1.4);ctx.globalAlpha=.7;ctx.drawImage(sil(img,'#777'),-img.width/2,-img.height/2);ctx.restore();ctx.globalAlpha=1;hits.push({x:cx-10,y:by-10,w:20,h:12,ref:{t:'hero',h:e}});return}
  if(isH&&combat&&e===P&&state==='play'){const a=.5+.4*Math.sin(T*8);ctx.strokeStyle='rgba(255,220,80,'+a+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,by,11,4,0,0,6.283);ctx.stroke();ctx.fillStyle='#ffd23a';const ay=y-img.height-6+Math.round(Math.sin(T*6)*1.5);ctx.fillRect(cx-2,ay,5,2);ctx.fillRect(cx-1,ay+2,3,1);ctx.fillRect(cx,ay+3,1,1)}
  const _J=jPush(e,cx,by);
  if(e.elite||e.boss){const c=e.boss?'#ff5010':'#ffd23a',s=sil(img,c);ctx.globalAlpha=.55+.4*Math.sin(T*6);for(const[ox,oy]of[[1,0],[-1,0],[0,1],[0,-1]])blit(s,cx+ox,y+oy,flip);ctx.globalAlpha=1}
  if(e.glow){const s=sil(img,'#7ae8ff');ctx.globalAlpha=.6+.4*Math.sin(T*10);for(const[ox,oy]of[[2,0],[-2,0],[0,2],[0,-2]])blit(s,cx+ox,y+oy,flip);ctx.globalAlpha=1}
  if(e.frozen>0){blit(sil(img,'#9cf'),cx,y,flip);ctx.globalAlpha=.5;blit(img,cx,y,flip);ctx.globalAlpha=1}else blit(img,cx,y,flip);
  if(kind==='npc'&&e.def.stone&&e.def.stone()&&!e.def.puzzle)drawStillMotes(e,cx,y-img.height);
  if(e.tele&&!(e.frozen>0)){ctx.globalAlpha=.35+.35*Math.sin(T*20);blit(sil(img,'#ff2a1a'),cx,y,flip);ctx.globalAlpha=1}
  if(e.hex){ctx.globalAlpha=.3+.2*Math.sin(T*5);blit(sil(img,'#c070ff'),cx,y,flip);ctx.globalAlpha=1}
  if(e.flash>0){ctx.globalAlpha=Math.min(1,e.flash*9);blit(sil(img,'#ffffff'),cx,y,flip);ctx.globalAlpha=1}
  if(e.burn>0&&Math.floor(T*10+(e.ph||0))%2){ctx.fillStyle=K.f1;ctx.fillRect(cx-3+Math.round(Math.sin(T*9)*3),y-img.height+4,2,2)}
  if(_J)ctx.restore();
  if(!BTL.st&&kind==='mon'&&e.lv&&e.awake&&!e.ally&&e.hp>0&&!e.tele&&!(e.open>0)&&!witRead(e)){ctx.font='bold 7px monospace';ctx.textAlign='center';const ly=Math.round(y-img.height-(e.hp<e.max?7:3)),tx='Lv'+e.lv;ctx.fillStyle='#000';ctx.fillText(tx,cx+1,ly+1);ctx.fillStyle=lvCol(e);ctx.fillText(tx,cx,ly)}
  if(!BTL.st&&kind==='mon'&&e.hp<e.max&&e.hp>0){const bw=e.boss?40:16,bx=Math.round(cx-bw/2),bt=Math.round(y-img.height-4);ctx.fillStyle='#000';ctx.fillRect(bx-1,bt-1,bw+2,4);ctx.fillStyle='#401010';ctx.fillRect(bx,bt,bw,2);ctx.fillStyle=e.ally?'#6ac8e8':e.boss?'#ff7a20':'#e0503a';ctx.fillRect(bx,bt,Math.ceil(bw*e.hp/e.max),2)}
  if(!BTL.st&&isH&&party.length>1&&(combat||e.hp<e.max)){const bw=14,bx=Math.round(cx-bw/2),bt=Math.round(by+2);ctx.fillStyle='#000';ctx.fillRect(bx-1,bt,bw+2,3);ctx.fillStyle=e.hp<e.max*.3?'#e0503a':'#4ac04a';ctx.fillRect(bx,bt+1,Math.ceil(bw*Math.max(0,e.hp)/e.max),1)}
  hits.push({x:cx-img.width/2,y:y-img.height,w:img.width,h:img.height,ref:isH?{t:'hero',h:e}:kind==='npc'?{t:'npc',n:e}:{t:'mon',m:e}})}
function tileRect(x,y){const m=map[y][x]===1,sw=y+1<MH&&map[y+1][x]===1;return m?[x*TW,y*TH-WH,TW,TH+(sw?0:WH)]:[x*TW,y*TH,TW,TH-(sw?WH:0)]}
function drawWater(x,y,X,Y){ctx.fillStyle='#1e4a6a';ctx.fillRect(X,Y,TW,TH);ctx.fillStyle='#2a6088';ctx.fillRect(X,Y+2,TW,TH-4);
  for(let i=0;i<3;i++){const h=hash(x*7+i,y*11),s=(T*(6+h*6)+h*40)%(TW+8)-4;ctx.fillStyle='rgba(180,220,255,.45)';ctx.fillRect(X+Math.round(s),Y+3+i*5,4,1)}
  if(y>0&&map[y-1][x]!==3){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X,Y,TW,3);ctx.fillStyle='#4a3a28';ctx.fillRect(X,Y,TW,1)}}
function cloudShade(){if(!cur.indoor&&!cur.dark&&(B.biome==='blossom'||B.biome==='village')){ctx.fillStyle='rgba(0,0,0,.07)';for(let i=0;i<3;i++){const cx=((T*6+i*300)%(MW*TW+400))-200,cy=(i*170+60)%(MH*TH);ctx.beginPath();ctx.ellipse(cx,cy,110,50,0,0,6.283);ctx.fill()}}}
// the chip draws the frame if it can; if that goes wrong, the plain pen does (see 90a_gx.js)
function render(){b3Watch();if(gxBegin()){try{paintWorld();gxEnd()}catch(e){ctx=CTX2D;if(++GX.errs>2)gxOff(e&&e.message);throw e}}else{ctx=CTX2D;paintWorld()}}
function paintWorld(){if(C3.mid){SC=c3SC;C3.mid=0}/* the last frame never finished: put the scale back (only then: the window may have changed size since) */C3.air=false;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,cw,ch);if(!map||!P||!layer)return;hits=[];pvs=[];
  const sx=(fr()-.5)*2*shakeAmt+JX.kx,sy=(fr()-.5)*2*shakeAmt+JX.ky,ZS=SC*(1+JX.zoom);offX=Math.round(cw/2-(camX+sx)*ZS);offY=Math.round(ch/2-(camY+sy)*ZS);ctx.setTransform(ZS,0,0,ZS,offX,offY);ctx.imageSmoothingEnabled=false;
  const on3=c3On();C3.active=false;let x0,y0,x1,y1;
  if(on3)[x0,y0,x1,y1]=c3Begin(ZS,sx,sy);else{x0=Math.max(0,Math.floor(-offX/SC/TW)-1);y0=Math.max(0,Math.floor(-offY/SC/TH)-1);x1=Math.min(MW-1,x0+Math.ceil(cw/SC/TW)+2);y1=Math.min(MH-1,y0+Math.ceil(ch/SC/TH)+4)}
  const vx=x0*TW,vy=y0*TH-WH,vw=(x1-x0+1)*TW,vh=(y1-y0+1)*TH+WH;
  ctx.drawImage(layer,vx,Math.max(0,vy),vw,Math.min(vh,layer.height-Math.max(0,vy)),vx,Math.max(0,vy),vw,Math.min(vh,layer.height-Math.max(0,vy)));
  if(on3)rmOut();jStains();cartShade();
  // flat ground: water and bridges, lava, ice, spikes
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!seen[y][x])continue;const t=ter[y][x],X=x*TW,Y=y*TH;
    if(map[y][x]===3||t==='cut'){drawWaterFx(x,y,X,Y);continue}if(waterFoam&&waterFoam[y][x])drawFoam(x,y,X,Y);if(map[y][x])continue;
    if(t==='bridge'){}
    else if(t==='lava'){ctx.fillStyle='#8e1e10';ctx.fillRect(X,Y,TW,TH);for(let i=0;i<5;i++){const h=hash(x*7+i,y*13),kk=(T*.25+h)%1;ctx.fillStyle=i%2?'#ff7a20':'#f0c040';ctx.fillRect(X+((h*31+T*4*(i%2?1:-1))%TW+TW)%TW,Y+((h*53+kk*TH)|0)%TH,3+(i%3),1)}}
    else if(t==='ice'){ctx.fillStyle='rgba(190,225,255,.5)';ctx.fillRect(X,Y,TW,TH)}
    else if(t==='spikes'){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X+3,Y+3,TW-6,TH-6);for(let i=0;i<6;i++){const px=X+5+(i%3)*6,py=Y+5+((i/3)|0)*6;ctx.fillStyle=K.s3;ctx.fillRect(px,py,2,2)}}
    else if(t==='rubble'){for(let i=0;i<5;i++){const h=hash(x*3+i,y*5);ctx.fillStyle=i%2?B.face[2]:B.face[0];ctx.fillRect(X+(h*20|0)+1,Y+((hash(i,x*y)*13)|0)+2,3,2)}}
    if(fireG[y][x]>0){ctx.fillStyle='rgba(60,20,10,.35)';ctx.fillRect(X,Y,TW,TH)}}
  foamFlush();
  for(const tr of traps)if(seen[tr.y][tr.x])blit(tr.k==='cal'?CALT:SNARE,TX(tr.x),FY(tr.y)-2);
  drawSunShadows(x0,y0,x1,y1);drawLifeShadows();c6Ground();if(on3)ctx.drawImage(aoBake(),0,0);
  if(on3)c3Cut('G');
  // everything that stands up, sorted by its feet
  const L=[];const inView=(tx,ty,m=3)=>tx>=x0-m&&tx<=x1+m&&ty>=y0-2&&ty<=y1+m+2;
  const rm=on3&&rmReady();if(rm)rmStack(L,x0,y0,x1,y1);
  if(!rm&&C3.a&&on3)trnWallRows(L);else if(!rm)for(let y=Math.max(0,y0-1);y<=Math.min(MH-1,y1+1);y++){const yy=y;if(wallNone(y))continue;L.push([y*TH-1.5,()=>wallRow(wallRows[yy],vx,vw,vx,yy*TH-WH),(y+1)*TH])}
  for(const t of trees)if(!t.gone&&inView(t.tx,t.ty))L.push([FY(t.ty)-.4,()=>{blitSway(C3.fgL?c3Shade(t.img,C3.fgL):t.img,t.x,t.y,B.sway,t.ph);if(t.acc)drawTreeAcc(t)},undefined,undefined,(s,ox,oy)=>{const im=frameOf(t.img);return im?[(t.x-im.width/2)*s+ox,(t.y-im.height)*s+oy,im.width*s,im.height*s]:null},,[t.x,FY(t.ty),-.4]]);
  for(const b of bldgs)if(inView(b.x,b.y,b.m3?7:5))L.push([FY(b.y)-.2,()=>{const im=weathered(frameOf(b.img,b.x),b.seed,b.wo);b._im=im;blit(im,b.px,b.py);if(b.foot)blit(b.foot,b.px,b.py+2);if(b.over)b.over(b,im);if(b.m3M)b3Glow(b);hits.push({x:b.px-im.width/2,y:b.py-im.height,w:im.width,h:im.height,ref:{t:'bld',b},prop:1})},b.py,b,(s,ox,oy)=>{const im=b.img;return[(b.px-im.width/2)*s+ox,(b.py-im.height)*s+oy,im.width*s,im.height*s]},,[b.px,b.py,-.2]]);
  for(const p of props)if(!p.gone&&inView(p.tx,p.ty)&&seen[p.ty][p.tx])L.push([FY(p.fy!=null?p.fy:p.ty)-.3,()=>{if(p.draw){p.draw();return}/* something with a body of its own */let im=frameOf(p.img,p.tx);const pk=!cur.indoor&&PKIND[p.kind];if(pk&&(p.kind!=='well'||im===WELL))im=weathered(im,((hash(p.tx,p.ty)*3)|0)+1,pk);blitSway(im,p.x,p.y,SWAMP[p.kind]||0,p.ph);if(p.foot)blit(p.foot,p.x,p.y+1);hits.push({x:p.x-im.width/2,y:p.y-im.height,w:im.width,h:im.height,ref:{t:'prop',o:p},prop:1});
    if(p.kind==='mill')millSails(ctx,p.x,p.y-38,T*.9)},on3&&p3Get(p)?p.y:undefined,on3&&p.m3M?p:undefined,p.big?(s,ox,oy)=>{const im=frameOf(p.img,p.tx);return im?[(p.x-im.width/2)*s+ox,(p.y-im.height)*s+oy,im.width*s,im.height*s]:null}:null,,[p.x,p.y,-.3]]);
  for(const f of fprops)if(inView(f.tx,f.ty,1)&&seen[f.ty][f.tx])L.push([FY(f.ty)-TH+2,()=>{const im=frameOf(f.img,f.tx);blitSway(im,f.x,f.y,SWAMP[f.kind]||0,f.ph);if(FL[f.kind])hits.push({x:f.x-im.width/2,y:f.y-im.height,w:im.width,h:im.height,ref:{t:'prop',o:f},prop:1})},f.y,,,,[f.x,f.y,-1]]);
  const hills=on3&&cur.land&&cur.rise;
  for(let y=y0;y<=y1;y++){let gr=0;const row=[];for(let x=x0;x<=x1;x++){if(!seen[y][x]||map[y][x])continue;const t=ter[y][x],X=x*TW,yy=y,xx=x;
    if(t==='grass'){if(C3.a||hills&&landRise(x,y)){L.push([0,()=>grassRow(yy,[xx]),undefined,undefined,undefined,20,[TX(x),FY(y),.6]]);continue}if(!gr)L.push([FY(y)+.6,()=>grassRow(yy,row),undefined,undefined,undefined,20]);gr=1;row.push(x);continue}
    if(t==='pod')L.push([FY(y)-1,()=>blit(POD[Math.floor(T*2+xx)%2],TX(xx),FY(yy)+1),,,,,[TX(x),FY(y),-1]]);
    if(thorn[y][x]>0)L.push([FY(y)-.5,()=>blit(THORN[Math.floor(T*3+xx)%2],TX(xx),FY(yy)+2),,,,,[TX(x),FY(y),-.5]]);
    if(fireG[y][x]>0)L.push([FY(y)+.7,()=>{for(let i=0;i<5;i++){const h=hash(xx*5+i,yy*9),fh=6+((T*9+h*10)%6),fx=X+3+i*4;ctx.fillStyle=i%2?K.f1:K.f0;ctx.fillRect(fx,FY(yy)-fh,3,fh);ctx.fillStyle=K.f2;ctx.fillRect(fx+1,FY(yy)-fh+2,1,fh-3)}},,,,,[TX(x),FY(y),.7]])}}
  for(const c of clutter)if(!(rm&&c.win)&&inView(Math.floor(c.x/TW),Math.floor(c.y/TH))&&seen[Math.min(MH-1,Math.floor(c.y/TH))][Math.floor(c.x/TW)]){if(C3.a&&trnHid(c))continue;L.push([c.z,()=>drawClutter(c),c.y,on3&&p3Get(c,1)?c:undefined,,,[c.x,c.y,Math.max(-2,Math.min(2,c.z-c.y))]])}
  for(const l of lines)if(inView(Math.floor(l.x0/TW),Math.floor(l.y/TH),6))L.push([l.z,()=>C3.a?trnLine(l):drawLine(l),,,,,[(l.x0+l.x1)/2,l.y,0]]);
  for(const h of hens)if(h.vis&&inView(Math.floor(h.x/TW),Math.floor(h.y/TH)))L.push([h.y+.5,()=>drawHen(h),,,,,[h.x,h.y,.5]]);
  if(typeof mlLife==='function')mlLife(L,on3);
  for(const e of exits)if(e.to==='@back'&&seen[e.y][e.x])L.push([FY(e.y)-.6,()=>{const X=TX(e.x),Y=FY(e.y);
    // daylight falling down the shaft from the way in, and the ladder up to it
    const g=ctx.createLinearGradient(0,Y-90,0,Y);g.addColorStop(0,'rgba(255,240,200,'+(rm?.2:.32)+')');g.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=g;if(rm)for(const w of[7,11,16]){ctx.beginPath();ctx.moveTo(X-w*.6,Y-96);ctx.lineTo(X+w*.6,Y-96);ctx.lineTo(X+w,Y);ctx.lineTo(X-w,Y);ctx.closePath();ctx.fill()}else ctx.fillRect(X-13,Y-90,26,90);
    if(!rm)blit(WP.ladder,X,Y+1);if(!rm&&Math.max(Math.abs(P.x-e.x),Math.abs(P.y-e.y))<=3&&!combat&&!(THR.cardUntil>performance.now())){ctx.font='bold 8px monospace';ctx.textAlign='center';const tt='▲ '+(e.label||'Climb out');ctx.fillStyle='#000';ctx.fillText(tt,X+1,Y-74);ctx.fillStyle='#ffe8a0';ctx.fillText(tt,X,Y-75)}
    hits.push({x:X-9,y:Y-70,w:18,h:70,ref:{t:'exit',ex:e}})},,,,,[TX(e.x),FY(e.y),-.6]]);
  if(rm)for(const e of exits)if(e.to==='@back'&&seen[e.y][e.x]){const o=rmObj(e,'rmladder',TX(e.x),FY(e.y)+1,cur.id.endsWith('#K')?1:0);if(o)L.push([FY(e.y)-.7,()=>{},FY(e.y)+1,o])}
  for(const it of items){if(!(vis[it.y][it.x]||seen[it.y][it.x]&&['chest','hole'].includes(it.k)))continue;const X=TX(it.x),Y=FY(it.y);
    if(on3&&(it.k==='chest'||it.k==='hole'&&it.look)&&B3.ok){const hc=it.k==='chest',ht=it.look==='hatch',o=rmObj(it,hc?'chest':ht?'rmhatch':'rmstairs',X,Y+(hc?1:3),ht&&Math.max(Math.abs(P.x-it.x),Math.abs(P.y-it.y))<=2?1:0);if(o){o.hit=()=>rmHit(o,{t:'item',it},X,Y,hc?18:24,hc?14:17);L.push([hc?Y:Y-TH+3,()=>{},Y+(hc?1:3),o]);if(hc&&it.loot&&!flags['loot_'+it.loot])L.push([Y+.1,()=>{ctx.globalAlpha=.2+.2*Math.sin(T*4);const im=glowOf('255,210,58');ctx.drawImage(im,X-14,Y-20,28,24);ctx.globalAlpha=1},,,,,[X,Y,1]]);continue}}
    if(it.k==='hole'&&it.look)L.push([Y-TH+3,()=>{const im=it.look==='hatch'?WP.hatch[Math.max(Math.abs(P.x-it.x),Math.abs(P.y-it.y))<=2?1:0]:WP.stairs;blit(im,X,Y+3);hits.push({x:X-12,y:Y-14,w:24,h:17,ref:{t:'item',it}})},Y+3,,,,[X,Y,-TH+3]]);
    else if(it.k==='hole')L.push([Y-TH+3,()=>{ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(X,Y-6,10,5,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(200,160,255,'+(.4+.3*Math.sin(T*3))+')';ctx.lineWidth=1;ctx.stroke();for(let i=0;i<3;i++){const a=T*1.5+i*2.1;ctx.fillStyle='#c8a0ff';ctx.fillRect(X+Math.cos(a)*8,Y-6+Math.sin(a)*4-((T*8+i*5)%10),1,1)}hits.push({x:X-11,y:Y-12,w:22,h:12,ref:{t:'item',it}})},Y+3,,,,[X,Y,-TH+3]]);
    else if(it.k==='chest')L.push([Y,()=>{ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X-8,Y-2,16,3);blit(chest,X,Y);if(it.loot&&!flags['loot_'+it.loot]){ctx.globalAlpha=.3+.25*Math.sin(T*4);blit(sil(chest,'#ffd23a'),X,Y);ctx.globalAlpha=1}hits.push({x:X-9,y:Y-14,w:18,h:14,ref:{t:'item',it}})},,,,,[X,Y,0]]);
    else L.push([Y-3,()=>{const b=Math.round(Math.sin(T*4+it.x)*1.5),img=it.k==='gold'?COIN:it.k==='potion'?POT:it.k==='heart'?HEART:it.k==='mat'?MATI[it.m]:it.k==='strat'?STRAT[it.s].img:it.id==='turnstone'?TSTONE:SCROLL;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X-4,Y-2,8,2);blit(img,X,Y-2+b);if(it.k==='mat'||it.k==='strat'||it.k==='key'){ctx.globalAlpha=.35+.3*Math.sin(T*5);blit(sil(img,'#fff8d0'),X,Y-2+b);ctx.globalAlpha=1}hits.push({x:X-6,y:Y-14,w:12,h:14,ref:{t:'item',it}})},,,,,[X,Y,-3]])}
  for(const n of npcs)if(!n.gone&&inView(n.x,n.y)&&(!cur.dark||vis[n.y]&&vis[n.y][n.x]))L.push([n.zk!=null?n.zk:FY(n.ry)+.1,()=>drawEnt(n,npcImg(n),'npc'),,,,,trnEnt(n,.1)]);
  for(const m of mons)if(vis[m.y][m.x]){if(rm&&m.k==='barrel'&&!(m.flash>0)&&!m.tele){const X=(m.rx+m.lx)*TW+12,Y=(m.ry+m.ly)*TH+TH-2,o=rmObj(m,'barrelm',X,Y+1);if(o){o.hit=()=>rmHit(o,{t:'mon',m},X,Y,18,20);L.push([FY(m.ry),()=>{},Y+1,o]);continue}}L.push([FY(m.ry),()=>drawEnt(m,monImg(m),'mon'),,,,,trnEnt(m,0)])}
  for(const d of dying){d.m.flash=.2;L.push([FY(d.m.ry),()=>drawEnt(d.m,monImg(d.m),'mon'),,,,,trnEnt(d.m,0)])}
  if(state!=='title')for(const h of party)L.push([FY(h.ry)+(h===P?.3:.2),()=>drawEnt(h,heroImg(h),'hero'),,,,,trnEnt(h,h===P?.3:.2)]);
  if(hills)landCover(L,x0,y0,x1,y1);
  if(C3.a&&on3)trnSort(L);else L.sort((a,b)=>a[0]-b[0]);if(on3)c3Uprights(L);else for(const d of L)d[1]();drawLife();drawMice();drawPuffs();jDraw();
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(smoke[y][x]>0&&seen[y][x]){const vs=VF.smk;if(vs&&cheb(x,y,vs.x,vs.y)<2){if(T<vs.t)continue}for(let i=0;i<3;i++){const h=hash(x*3+i,y*7),px=TX(x)+Math.sin(T*.8+h*6)*6,py=TY(y)-4+Math.cos(T*.6+h*5)*4;ctx.globalAlpha=.32*Math.min(1,smoke[y][x]/2)*(vs&&cheb(x,y,vs.x,vs.y)<2?Math.min(1,(T-vs.t)/.5):1);ctx.fillStyle='#c8c8c8';trnAt(TX(x),FY(y),()=>{ctx.beginPath();ctx.ellipse(px,py,10+h*4,7,0,0,6.283);ctx.fill()})}ctx.globalAlpha=1}
  for(const p of parts){ctx.globalAlpha=Math.min(1,(1-p.t/p.life)*1.6);ctx.fillStyle=p.c;if(C3.a){const b=p.b||(p.b=trnBase(p.x,p.y));trnAt(b[0],b[1],()=>ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s));continue}ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}ctx.globalAlpha=1;
  for(const r of rings){const k=r.t/.45;ctx.strokeStyle=r.c;ctx.globalAlpha=1-k;ctx.lineWidth=r.w*(1-k)+.5;const b=C3.a?r.b||(r.b=trnBase(r.x,r.y)):[0,0];trnAt(b[0],b[1],()=>{ctx.beginPath();ctx.ellipse(r.x,r.y,r.r*(.2+k*.8),r.r*(.2+k*.8)*.75,0,0,6.283);ctx.stroke()})}ctx.globalAlpha=1;
  if(C3.a)trnFly();else{for(const a of arrows){const k=Math.min(1,a.t/.14),x=a.x1+(a.x2-a.x1)*k,y=a.y1+(a.y2-a.y1)*k;if(a.img)blit(a.img,x,y+4);else if(!a._v){const ang=Math.atan2(a.y2-a.y1,a.x2-a.x1);ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle=a.col;ctx.fillRect(-4,-1,a.big?10:7,a.big?2:1);ctx.fillStyle='#fff';ctx.fillRect(a.big?5:2,-1,2,2);ctx.restore()}}
  for(const l of lobs){const k=Math.min(1,l.t/.26),x=l.x1+(l.x2-l.x1)*k,y=l.y1+(l.y2-l.y1)*k-Math.sin(k*3.14)*26;blit(l.img,x,y+4)}
  ctx.lineWidth=2;for(const b of bolts){ctx.strokeStyle=b.c?b.c:b.t<.08?'#fff':'#8af';ctx.beginPath();if(b._v)continue;ctx.moveTo(b.x1,b.y1);if(b.rope){ctx.lineWidth=1;ctx.lineTo(b.x2,b.y2);ctx.stroke();blit(HOOKI,b.x2,b.y2+3);ctx.lineWidth=2;continue}for(let i=1;i<6;i++){const k=i/6;ctx.lineTo(b.x1+(b.x2-b.x1)*k+(fr()-.5)*10,b.y1+(b.y2-b.y1)*k+(fr()-.5)*10)}ctx.lineTo(b.x2,b.y2);ctx.stroke()}}
  if(!on3)cloudShade();
  // colour grade, the hour of the day, per-tile darkness, then additive lights
  const amb0=ambient();
  if(on3)c3Cut('A',(x,y,w,h)=>gradePass(x,y,w,h,amb0));else gradePass(vx,vy,vw,vh,amb0);
  const outA=state==='title'?.15:cur.dark?.8:.3+(1-amb0)*.4;
  drawDark(x0,y0,x1,y1,outA);if(on3)cloudShade();
  if(on3)c3Cut('D');
  ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;const nightK=cur.dark||cur.indoor?1:Math.max(.25,1-amb0*.85);
  for(const l of lamps){if(l.tx<x0-3||l.tx>x1+3||l.ty<y0-3||l.ty>y1+3||!seen[l.ty][l.tx])continue;const im=LT[l.k],f=.88+.12*Math.sin(T*9+l.tx*3)+.05*Math.sin(T*23+l.ty),s=1.8;ctx.globalAlpha=Math.min(1,f*nightK);trnAt(l.x,Math.max(l.y,FY(l.ty)-2),()=>ctx.drawImage(im,l.x-im.width*s/2,l.y-im.height*s/2,im.width*s,im.height*s))}
  if(state!=='title'){const uk=cur.id==='culvert';ctx.globalAlpha=(uk&&!flags.bowl?.07:.45)*nightK;const pl=uk?LT.i:LT.w;for(const h of alive()){const q=cur.rise?riseD(h.rx*TW+12,h.ry*TH+TH-2):[0,0];trnAt(h.rx*TW+12+q[0],h.ry*TH+TH-2+q[1],()=>ctx.drawImage(pl,h.rx*TW+12-pl.width*1.5+q[0],h.ry*TH+2-pl.height*1.5+q[1],pl.width*3,pl.height*3))}}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(fireG[y][x]>0&&vis[y][x]){ctx.globalAlpha=.5+.2*Math.sin(T*13+x);const im=LT.f;trnAt(TX(x),FY(y),()=>ctx.drawImage(im,TX(x)-im.width/2,TY(y)-im.height/2))}
  for(const m of mons)if((m.boss||m.glow)&&vis[m.y][m.x]){ctx.globalAlpha=.7;const im=m.glow?LT.p:LT.f;trnAt(wx(m),FY(m.ry),()=>ctx.drawImage(im,wx(m)-im.width,wy(m)-14-im.height,im.width*2,im.height*2))}
  for(const w of wisps){const tx=Math.floor(w.x/TW),ty=Math.floor((w.y+6)/TH);if(!inb(tx,ty)||!vis[ty][tx])continue;const im=LT[B.biome==='blossom'||B.biome==='village'?'w':'b']||LT.p;ctx.globalAlpha=.55+.25*Math.sin(T*3+w.ph);trnAt(w.x,w.y,()=>{ctx.drawImage(im,w.x-im.width*.4,w.y-im.height*.4,im.width*.8,im.height*.8);ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.fillRect(Math.round(w.x)-1,Math.round(w.y)-1,2,2)});hits.push({x:w.x-7,y:w.y-7,w:14,h:14,ref:{t:'wisp',w}})}
  drawFireflies();drawLightLV();vfLights();
  if(state!=='title'&&flags.prologue&&!(BTL.st&&BTL.st.inch)){ctx.globalAlpha=.34+.1*Math.sin(T*4);const im=glowOf('190,230,255'),TL0=leader()||P,bx=TL0.rx*TW+12,by=TL0.ry*TH+TH-2,q=cur.rise?riseD(bx,by):[0,0];trnAt(bx+q[0],by+q[1],()=>{ctx.drawImage(im,tock.x-16+q[0],tock.y-14+q[1],32,32);});const h={x:tock.x-6+q[0],y:tock.y-6+q[1],w:12,h:12,ref:{t:'tock'}};if(C3.a&&C3.active){const v=trnV(bx,by),s=c3S(v[1]);h.sx=c3X(v[0],v[1])+(h.x-bx)*s;h.sy=c3Y(v[1])+(h.y-by)*s;h.sw=h.sh=12*s}hits.push(h)}
  for(const a of amb){const w=C3.a?trnW(a.x,a.y):[a.x,a.y],tx=Math.floor(w[0]/TW),ty=Math.floor(w[1]/TH);if(!inb(tx,ty)||!seen[ty][tx]||!a.glow)continue;const lv=vis[ty][tx]?.35+.65*light[ty][tx]:.2;ctx.globalAlpha=Math.min(1,a.t*2,(a.life-a.t))*lv;ctx.fillStyle=a.c;trnAt(w[0],w[1],()=>ctx.fillRect(w[0],w[1],a.s+1,a.s+1))}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;
  if(on3)c3Cut('L');
  for(const a of amb){if(a.glow)continue;const w=C3.a?trnW(a.x,a.y):[a.x,a.y],tx=Math.floor(w[0]/TW),ty=Math.floor(w[1]/TH);if(!inb(tx,ty)||!seen[ty][tx])continue;const lv=vis[ty][tx]?.3+.7*light[ty][tx]:.3;ctx.globalAlpha=Math.min(1,a.t*2,(a.life-a.t))*lv*.9;ctx.fillStyle=a.c;trnAt(w[0],w[1],()=>ctx.fillRect(w[0],w[1],a.s+(a.c==='#f8cad6'||a.c==='#e8a4b8'?1:0),a.s))}ctx.globalAlpha=1;

  if(state!=='title'&&flags.prologue&&!(BTL.st&&BTL.st.inch)){const b=leader()||P,bx=b.rx*TW+12,by=b.ry*TH+TH-2,q=cur.rise?riseD(bx,by):[0,0];trnAt(bx+q[0],by+q[1],()=>blit(inchNow(),tock.x+q[0],tock.y+8+q[1]))}/* himself, in his own colours: only his light is added to the scene */
  jDrawFx();thVeil();
  drawMoths();drawOwls();decorDebugDraw();drawMarks();rmSigns();
  // x-ray: heroes behind something tall show as an outline
  if(state!=='title')for(const e of party){if(e.down)continue;const[ax,ay]=C3.a?trnDir(0,1):[0,1],u=map[e.y+ay]&&map[e.y+ay][e.x+ax],behind=u===1&&!(on3&&rm)||u===4||u===2;if(behind){ctx.globalAlpha=.45;const X=(e.rx+e.lx)*TW+12,Y=(e.ry+e.ly)*TH+TH-2;trnAt(X,Y,()=>blit(sil(heroImg(e),'#9cf'),X,Y,flipOf(e)));ctx.globalAlpha=1}}
  // tactics on top: announced attacks, who acts how soon, targeting, the hovered tile
  if(state==='play'){const pulse=.3+.18*Math.sin(T*10);
    for(const m of mons){if(!vis[m.y][m.x]||!m.tele)continue;const fz=m.frozen>0;for(const[x,y]of teleReach(m)){ctx.fillStyle=fz?'rgba(120,200,255,.3)':'rgba(255,40,20,'+pulse+')';ctx.fillRect(x*TW+1,y*TH+1,TW-2,TH-2);ctx.strokeStyle=fz?'#9cf':'#ff5a3a';ctx.lineWidth=1;ctx.strokeRect(x*TW+1.5,y*TH+1.5,TW-3,TH-3)}}
    if(combat)for(const m of mons){if(!vis[m.y][m.x]||m.obj||!m.awake)continue;const img=monImg(m),top=(m.ry*TH+TH-2)-img.height-(m.fly?7:0)-8,cx=TX(m.rx);const n=m.frozen>0?0:Math.max(0,Math.floor((P.nt+P.move-m.nt)/ivl(m))+1);
      trnAt(cx,m.ry*TH+TH-2,()=>{if(m.tele){ctx.fillStyle=m.frozen>0?'#9cf':'#ff3a2a';ctx.fillRect(cx-1,top-6,2,4);ctx.fillRect(cx-1,top-1,2,1)}else for(let i=0;i<Math.min(n,4);i++){ctx.fillStyle=n>1?'#ffb040':'#d8c8a8';ctx.fillRect(cx-n*2+i*4,top,2,2)}witMark(m,cx,top)})}
    witDraw();
    if(targeting){const t=targeting;ctx.lineWidth=1;for(const[x,y]of t.valid){ctx.fillStyle='rgba(80,160,255,.22)';ctx.fillRect(x*TW+1,y*TH+1,TW-2,TH-2);ctx.strokeStyle='rgba(140,200,255,.6)';ctx.strokeRect(x*TW+1.5,y*TH+1.5,TW-3,TH-3)}
      const d=t.ab.tgt==='dir'?abDir(t.cx,t.cy):null,area=t.ab.area?t.ab.area.call(t.ab,t.cx,t.cy,d||abDir(t.cx,t.cy)):[[t.cx,t.cy]],ok=t.ab.tgt==='dir'||t.set.has(t.cx+','+t.cy);
      for(const[x,y]of area){if(!inb(x,y))continue;ctx.fillStyle=ok?'rgba(255,170,40,'+(.35+.12*Math.sin(T*8))+')':'rgba(120,120,120,.3)';ctx.fillRect(x*TW+1,y*TH+1,TW-2,TH-2);
        const m=monAt(x,y);if(m&&ok&&t.ab.tag&&!m.ally){const base=atkNow()*(t.ab.mult||0)+(t.ab.add?t.ab.add():0);const dd=t.ab.tag==='nature'?2:calcDmg(m,base,t.ab.tag);pvs.push([TX(x),y*TH-8,m.k==='barrel'?'BOOM':m.glow?'UNDONE':dd>=m.hp?'KILL':'-'+dd,m.glow?'#7ae8ff':dd>=m.hp||m.k==='barrel'?'#ffd23a':'#fff'])}
        const hh=heroAt(x,y);if(hh&&ok&&t.ab.id==='bomb')pvs.push([TX(x),y*TH-8,'-'+Math.ceil((atkNow()+3)/2)+' to '+hh.name,'#ff7a5a'])}
      const cx=t.ab.tgt==='dir'?P.x+d[0]:t.cx,cy=t.ab.tgt==='dir'?P.y+d[1]:t.cy;ctx.strokeStyle='#fff';ctx.lineWidth=1;const bl=Math.sin(T*8)>0?1:0;ctx.strokeRect(cx*TW+.5-bl,cy*TH+.5-bl,TW-1+bl*2,TH-1+bl*2)}
    else if(combat&&hover&&witPreview(monAt(hover[0],hover[1]))){const m=monAt(hover[0],hover[1]),q=witPreview(m);pvs.push([TX(m.x),m.y*TH-8,q[0],q[1]]);ctx.strokeStyle=q[1];ctx.lineWidth=1;ctx.strokeRect(m.x*TW+.5,m.y*TH+.5,TW-1,TH-1)}
    else if(hover&&inb(hover[0],hover[1])&&seen[hover[1]][hover[0]]&&!map[hover[1]][hover[0]]){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;ctx.strokeRect(hover[0]*TW+.5,hover[1]*TH+.5,TW-1,TH-1)}
    drawHoverPath();
    if(travel){ctx.strokeStyle='rgba(255,230,140,'+(.4+.3*Math.sin(T*8))+')';ctx.strokeRect(travel.x*TW+2.5,travel.y*TH+2.5,TW-5,TH-5)}}
  if(on3)c3Compose();
  // screen space
  ctx.setTransform(1,0,0,1,0,0);tiltShift();vfDraw();ctx.textAlign='center';ctx.lineJoin='round';
  const txt=(t,X,Y,fs,col)=>{ctx.font='bold '+fs+'px ui-monospace,Menlo,Consolas,monospace';ctx.lineWidth=Math.max(3,fs/5);ctx.strokeStyle='#000';ctx.strokeText(t,X,Y);ctx.fillStyle=col;ctx.fillText(t,X,Y)};
  cartScreen();jScreen();swDraw();thScreen();
  for(const p of pvs){const q=w2s(p[0],p[1],14);txt(p[2],q[0],q[1],Math.max(12*dpr,SC*5),p[3])}
  for(const f of floats){const k=f.t/f.dur,pop=f.t<.08?1+(1-f.t/.08)*.8:1,fs=Math.round(Math.max(13*dpr,SC*6.5*f.size)*pop);ctx.globalAlpha=k>.7?(1-k)/.3:1;const b=C3.a?f.b||(f.b=trnBase(f.x,f.y)):null,q=b?trnFrom(b,f.x,f.y):w2s(f.x,f.y);txt(f.text,q[0],q[1],fs,f.col)}ctx.globalAlpha=1;
  for(const f of flyers){const q=f.sx==null?C3.a?trnFrom(f.b||(f.b=trnBase(f.x,f.y)),f.x,f.y):w2s(f.x,f.y):null,X=q?q[0]:f.px,Y=q?q[1]:f.py,s=Math.max(5,SC*3);ctx.fillStyle='#7a5010';ctx.fillRect(X-s/2-1,Y-s/2-1,s+2,s+2);ctx.fillStyle='#d8a030';ctx.fillRect(X-s/2,Y-s/2,s,s);ctx.fillStyle='#fff4a0';ctx.fillRect(X-s/2,Y-s/2,s/2,s/2)}
  if(eyeT>0)drawEye();
  {const dk=CSC.black>.25||cutscene==='wake';if(dk!==B3.dk){B3.dk=dk;document.body.classList.toggle('dark',dk)}}if(state==='play'&&!modal&&!B3.dk&&!btHere()){const mm=Math.max(2,Math.min(Math.round(2.4*dpr),Math.floor(124*dpr/Math.max(MW,MH)))),mt=trnQ()&1,mx=cw-(mt?MH:MW)*mm-10*dpr,my=Math.round((pfRect('res').bottom+8)*dpr),mp=trnMini(mx,my,mm);uiFrame(ctx,mx,my,mp.w,mp.h,Math.max(1,Math.round(2*dpr)));{const qt=Math.round((my+mp.h+12*dpr)/dpr);if(qt+mp.w/1e5!==lastQT){lastQT=qt+mp.w/1e5;$('quest').style.top=qt+'px';for(const[k,v]of[['--mmb',qt],['--mmw',Math.ceil(mp.w/dpr)+12],['--mmt',Math.round(my/dpr)]])document.documentElement.style.setProperty(k,v+'px')}}
    ctx.imageSmoothingEnabled=false;mp.pic(miniMap());const MR=(x,y,d)=>{const q=mp.at(x,y);ctx.fillRect(q[0]-(d?1:0),q[1]-(d?1:0),mm+(d?2:0),mm+(d?2:0))};
    for(const e of exits){ctx.fillStyle='#c8a0ff';MR(e.x,e.y)}
    for(const it of items)if(seen[it.y][it.x]&&(it.k==='chest'||it.k==='hole')){ctx.fillStyle=it.k==='hole'?'#c8a0ff':'#ffd23a';MR(it.x,it.y,1)}
    for(const n of npcs)if(!n.gone&&!n.def.puzzle){ctx.fillStyle='#f0c040';MR(n.x,n.y)}
    for(const m of mons)if(!m.obj&&vis[m.y][m.x]){ctx.fillStyle=m.boss?'#ff7a20':'#e0503a';MR(m.x,m.y)}
    if(T%1<.7)for(const h of alive()){ctx.fillStyle='#7aff8a';MR(h.x,h.y,1)}}
  c6Over();drawGoal();
  ctx.fillStyle=vignNow();ctx.fillRect(0,0,cw,ch);
  if(state==='play'&&combat&&P.hp<P.max*.3){ctx.fillStyle='rgba(200,0,0,'+(.1+.08*Math.sin(T*6))+')';ctx.fillRect(0,0,cw,ch)}
  if(flashA>0){ctx.globalAlpha=flashA;ctx.fillStyle=flashC;ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1}
  if(fadeA>0){ctx.globalAlpha=fadeA;ctx.fillStyle='#000';ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1}}
// the biome's colour grade and the tint of the hour: a flat multiply, the same on screen or in the world
function gradePass(x,y,w,h,amb0){ctx.globalCompositeOperation='multiply';if(cur.deep){ctx.fillStyle=cur.deep.c;ctx.fillRect(x,y,w,h);ctx.globalCompositeOperation='source-over';return}ctx.fillStyle=BIOME[B.biome].grade;ctx.fillRect(x,y,w,h);
  if(!cur.dark&&!cur.indoor&&amb0<1){const dusk=minuteOf()%1440<12*60?'#d8b8c8':'#e0a070';ctx.fillStyle=amb0>.7?dusk:'#5a6aa8';ctx.globalAlpha=amb0>.7?(1-amb0)*2:1;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1}
  ctx.globalCompositeOperation='source-over'}
// The eye (Rauth's; nobody in Act I knows the name) opens over the clock tower
function drawEye(){const k=Math.min(1,eyeT/1.5),W=Math.min(cw,ch)*.5,cx=cw/2,cy=ch*.22,op=Math.min(1,eyeT*.8);ctx.save();ctx.globalAlpha=op*.85;
  const g=ctx.createRadialGradient(cx,cy,W*.05,cx,cy,W*.8);g.addColorStop(0,'rgba(255,90,20,.5)');g.addColorStop(1,'rgba(80,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
  ctx.globalAlpha=op;ctx.beginPath();ctx.ellipse(cx,cy,W*.5,W*.22*k,0,0,6.283);ctx.fillStyle='#ffb040';ctx.fill();ctx.strokeStyle='#300';ctx.lineWidth=6*dpr;ctx.stroke();
  ctx.beginPath();ctx.ellipse(cx+Math.sin(T*.7)*W*.05,cy,W*.05,W*.2*k,0,0,6.283);ctx.fillStyle='#200';ctx.fill();ctx.restore()}
// how long frames take. Only slowness that lasts counts, not one stutter: 60 slow frames in a row, and something is tried.
// First the other way of drawing (chip or pen), for a second: the faster one stays. Then the sharpness, a step at a time, twice
// at most. A step that did not help (a phone held at 30 frames to save power, say) is taken back, and that is the end of it.
const PFT={js:0,a:16,n:0,l:0,s:0,was:0,off:false,g:'',tr:0,tn:0,ts:0,tw:0};
function perfTick(t){const dt=t-PFT.l;PFT.l=t;if(dt<=0||dt>400||document.hidden)return;PFT.a+=(Math.min(dt,120)-PFT.a)*.05;PFT.n++;
  if(PFT.tr===1){PFT.tn++;if(PFT.tn>15)PFT.ts+=dt;if(PFT.tn>=45){PFT.tr=2;const pen=PFT.ts/(PFT.tn-15);if(pen>PFT.tw*.85)gxRest(false);else PFT.a=pen;PFT.s=0;PFT.n=0}}
  else if(state==='play'&&!PFT.off){PFT.s=PFT.a>27?PFT.s+1:0;
    if(PFT.was&&PFT.n>=90){if(PFT.a>PFT.was*.9){QSTEP--;PFT.off=true;if(!QSTEP)B3.low=0;resize();render()}PFT.was=0;PFT.s=0}
    else if(!PFT.was&&PFT.s>60){PFT.s=0;if(GX.on&&!PFT.tr&&GX.want!=='1'){PFT.tr=1;PFT.tn=PFT.ts=0;PFT.tw=PFT.a;gxRest(true)}
      else if(!QFAST){B3.low=1;if(QSTEP<2&&SC>2){PFT.was=PFT.a;PFT.n=0;QSTEP++;resize();render()}}}}
  if(QFPS){if(!PFT.g)PFT.g=gxChip().slice(0,60)||'no 3D';
    let e=$('fpsT');if(!e){e=document.createElement('div');e.id='fpsT';document.body.appendChild(e)}if(!(PFT.at>t-400)){PFT.at=t;e.style.display='block';e.textContent=Math.round(1000/PFT.a)+' fps  '+PFT.a.toFixed(0)+' ms ('+PFT.js.toFixed(1)+' game)  '+cw+'x'+ch+'  x'+SC+'  '+(GX.on?'chip '+GX.draws+'/'+GX.ups:'pen')+'  '+PFT.g}}
  else if($('fpsT'))$('fpsT').style.display='none'}
let last=performance.now();function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;try{const ion=state==='title';if(ion!==INTRO.on)introToggle(ion);if(ion&&PTH.on)pthFrame(dt);else if(ion)introFrame(dt);else if(state==='prologue')ltFrame(dt);else{const j=performance.now();update(dt);render();PFT.js+=(performance.now()-j-PFT.js)*.05;perfTick(t);RSC.bad=0;rscWatch(t)}}catch(e){console.error(e);rscBad(e);if(!window.__err){window.__err=e}}requestAnimationFrame(loop)}

// the gold cut-corner frame of the interface, for things drawn on the canvas (the corner map). u = one art pixel.
function uiFrame(c,x,y,w,h,u){const p=3*u,X=x-p,Y=y-p,W=w+2*p,H=h+2*p;
  const box=(o,col)=>{c.fillStyle=col;const ox=X+o*u,oy=Y+o*u,ow=W-2*o*u,oh=H-2*o*u,k=3*u;c.fillRect(ox+k,oy,ow-2*k,oh);c.fillRect(ox,oy+k,ow,oh-2*k);
    for(let i=1;i<3;i++){c.fillRect(ox+(3-i)*u,oy+i*u,ow-2*(3-i)*u,oh-2*i*u)}};
  box(0,'#050208');box(1,'#b08a4c');box(2,'rgba(22,13,30,.94)');c.fillStyle='#3a2a4c';c.fillRect(X+5*u,Y+2*u,W-10*u,u);
  c.fillStyle='#e8c47a';for(const gx of[X+4*u,X+W-5*u]){c.fillRect(gx,Y,u,3*u);c.fillRect(gx-u,Y+u,3*u,u)}}
