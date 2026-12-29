// ================= combat feel: every hit should land in the hands =================
// Squash and stretch on springs, slash arcs and claw marks, blood that sprays away from the blow and stays on the floor,
// corpses flung by the killing blow, a camera that kicks and punches in, slow motion on the last kill,
// and a heartbeat and red edges when a hero is close to dying. The game's rules never read any of this.
const JX={sl:[],st:[],cp:[],gh:[],zoom:0,kx:0,ky:0,slowT:0,hurtV:0,beatT:0,map:null};
// a monster's blood, from its colour: darker and redder for flesh, its own colour for the rest
const JBLOOD={rat:'#7a1a14',spitrat:'#5a7a20',spider:'#3a5a2a',roach:'#4a3a1a',ratpiper:'#7a1a14',ratking:'#6a1010',slime:'#3a9a4a',mslime:'#7a4aa8',skel:'#d8d0b8',bat:'#5a1010',spore:'#a89a40',wolf:'#7a1410'};
function jBlood(m){if(!m)return'#8a1a14';if(m.hero)return'#9a1c16';return JBLOOD[m.k]||(MD[m.k]&&MD[m.k].blood)||'#7a1a14'}

// ---- springs: e.sq > 0 squashes (wide and short), < 0 stretches (tall and thin); e.tl leans ----
function jSq(e,a,tilt){if(!e)return;e.sq=(e.sq||0)+a;if(tilt)e.tl=(e.tl||0)+tilt}
function jSprings(dt){for(const e of [...party,...mons,...npcs,...dying.map(d=>d.m)]){
  if(e._jx!==undefined&&(e._jx!==e.x||e._jy!==e.y))jSq(e,-.13);e._jx=e.x;e._jy=e.y;
  if(!e.sq&&!e.sqv&&!e.tl&&!e.tlv)continue;
  e.sqv=(e.sqv||0)+(-460*(e.sq||0)-15*(e.sqv||0))*dt;e.sq=(e.sq||0)+e.sqv*dt;
  e.tlv=(e.tlv||0)+(-300*(e.tl||0)-13*(e.tlv||0))*dt;e.tl=(e.tl||0)+e.tlv*dt;
  if(Math.abs(e.sq)<.002&&Math.abs(e.sqv)<.02){e.sq=0;e.sqv=0}if(Math.abs(e.tl)<.002&&Math.abs(e.tlv)<.02){e.tl=0;e.tlv=0}}}
// wraps a sprite's drawing: scales and leans it about its feet; a telegraphing enemy trembles and coils
function jPush(e,cx,by){let sq=Math.max(-.45,Math.min(.6,e.sq||0)),tl=e.tl||0,ox=0;
  if(e.tele&&!(e.frozen>0)){ox=Math.sin(T*62)*.8;sq+=.06+.03*Math.sin(T*9)}
  if(!e.hero&&!e.obj&&e.hp>0&&e.max&&e.hp<e.max*.3&&!e.ally)ox+=Math.sin(T*40+(e.ph||0))*.4;
  if(!sq&&!tl&&!ox)return false;
  ctx.save();ctx.translate(cx+ox,by);if(tl)ctx.rotate(tl);ctx.scale(1+sq,1/(1+sq));ctx.translate(-cx,-by);return true}

// ---- the blow itself ----
// an attacker lunges: it stretches along the swing, leaves an afterimage, and its weapon draws an arc on the target
function jAttack(a,v,dx,dy,kind){if(!a||!v)return;const horiz=Math.abs(dx)>=Math.abs(dy);
  jSq(a,horiz?.28:-.24,(dx||0)*.12);
  const img=a.hero?heroImg(a):monImg(a);if(img)JX.gh.push({img,x:(a.rx)*TW+12,y:a.ry*TH+TH-2+(img.fp||0),flip:flipOf(a),t:0,c:a.hero?'#bfe0ff':'#ff8a6a'});
  const ang=Math.atan2(dy||0,dx||0);
  if(a.hero)vfx.swing(a,v,dx,dy);
  if(!a.hero)SFX.whiff()}
// a body takes a blow: it squashes and leans away, blood sprays away from the hit and lands on the floor
function jHit(m,from,crit,dmg){if(!m)return;const fx=from?wx(from):wx(m)-1,fy=from?wy(from):wy(m),ang=Math.atan2(wy(m)-fy,wx(m)-fx)||0,dir=Math.sign(Math.cos(ang))||1;
  const k=Math.min(1,.35+dmg/Math.max(6,m.max||10));
  jSq(m,.22+.28*k+(crit?.15:0),dir*(.18+.2*k));m.lx=(m.lx||0)+Math.cos(ang)*.22*(crit?1.6:1);m.ly=(m.ly||0)+Math.sin(ang)*.16*(crit?1.6:1);
  if(m.obj&&m.k!=='nest')return;
  const col=jBlood(m),n=Math.round(6+10*k+(crit?10:0));jSpray(wx(m),wy(m)-8,ang,col,n,crit?190:130);
  jStain(m.x,m.y,col,.6+k+(crit?.6:0),ang);
  JX.sl.push({x:wx(m),y:wy(m)-8,a:ang,t:0,kind:'star',big:crit});
  if(GOPT.shake){JX.kx+=Math.cos(ang)*(crit?3:1.4);JX.ky+=Math.sin(ang)*(crit?2.4:1.1);if(crit)JX.zoom=Math.max(JX.zoom,.09)}}
function jSpray(x,y,ang,col,n,spd){for(let i=0;i<n;i++){const a=ang+(fr()-.5)*1.3,v=spd*(.35+fr()*.9),big=fr()<.25;
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-60-fr()*70,g:420,c:fr()<.3?'#2a0806':col,s:big?3:1.5+fr(),t:0,life:.45+fr()*.4})}}
// a stain on the floor: a few splats along the direction of the blow; they stay until you leave the map
function jStain(tx,ty,col,amt,ang){if(JX.map!==cur.id){JX.st=[];JX.map=cur.id}const n=Math.max(1,Math.round(amt*3));
  for(let i=0;i<n;i++){const d=fr()*10*amt;JX.st.push({x:TX(tx)+Math.cos(ang||0)*d+(fr()-.5)*6,y:FY(ty)-4+Math.sin(ang||0)*d*.5+(fr()-.5)*4,r:1+fr()*2.2*Math.min(1.4,amt),c:col,a:.75})}
  if(JX.st.length>420)JX.st.splice(0,JX.st.length-420)}
function jStains(){if(JX.map!==cur.id){JX.st=[];JX.map=cur.id}if(!JX.st.length)return;
  for(const s of JX.st){const tx=Math.floor(s.x/TW),ty=Math.floor(s.y/TH);if(!inb(tx,ty)||!seen[ty][tx])continue;ctx.globalAlpha=s.a;ctx.fillStyle=s.c;
    ctx.fillRect(Math.round(s.x-s.r),Math.round(s.y-s.r*.5),Math.round(s.r*2),Math.max(1,Math.round(s.r)));ctx.fillRect(Math.round(s.x-s.r*.5),Math.round(s.y-s.r*.8),Math.max(1,Math.round(s.r)),Math.max(1,Math.round(s.r*1.6)))}ctx.globalAlpha=1}
// a hero takes a blow: the screen bleeds at the edges, the camera is shoved, the hero buckles
function jHurt(h,m,d,heavy){if(!h)return;const ang=m?Math.atan2(wy(h)-wy(m),wx(h)-wx(m)):Math.PI/2,dir=Math.sign(Math.cos(ang))||1;
  jSq(h,.34+(heavy?.2:0),dir*.26);h.lx=(h.lx||0)+Math.cos(ang)*.25;h.ly=(h.ly||0)+Math.sin(ang)*.18;
  jSpray(wx(h),wy(h)-8,ang,'#a01c16',heavy?22:12,heavy?200:140);jStain(h.x,h.y,'#8a1612',heavy?1.4:.8,ang);
  if(m)JX.sl.push({x:wx(h),y:wy(h)-8,a:ang,t:0,kind:'claw',dir:1,big:heavy});
  JX.hurtV=Math.min(1.4,JX.hurtV+.55+(heavy?.5:0)+Math.min(.5,d/Math.max(1,h.max)*2));
  if(GOPT.shake){JX.kx+=Math.cos(ang)*(heavy?5:2.6);JX.ky+=Math.sin(ang)*(heavy?4:2);JX.zoom=Math.max(JX.zoom,heavy?.07:.035)}
  if(m&&!m.dead&&cheb(m.x,m.y,h.x,h.y)<=1)SFX.claw();SFX.thud(heavy)}
// a kill: the body is flung by the blow, bounces once and bursts; the last kill of a fight slows time
function jKill(m,dl){const img=monImg(m);if(!img)return;const from=P&&!P.down?P:null,dir=from?(Math.sign(m.x-from.x)||Math.sign(fr()-.5)):1,up=from?Math.sign(m.y-from.y):0;
  const by=m.ry*TH+TH-2;
  later(dl,()=>{JX.cp.push({img,x:TX(m.rx),y:by+(img.fp||0),gy:by+(img.fp||0),vx:dir*(70+fr()*50)*(m.boss?.35:1),vy:-150-fr()*60+(up>0?30:0),vz:up*30,r:0,vr:dir*(7+fr()*6)*(m.boss?.3:1),t:0,b:0,flip:flipOf(m),col:jBlood(m),big:m.boss,tx:m.x,ty:m.y});
    jSpray(TX(m.rx),by-10,dir>0?0:Math.PI,jBlood(m),m.boss?40:16,210);jStain(m.x,m.y,jBlood(m),m.boss?3:1.6,dir>0?0:Math.PI);
    const left=mons.filter(q=>!q.dead&&!q.obj&&!q.ally&&q.awake).length;
    const fin=combat&&!left;
    if(fin){JX.slowT=m.boss?1.3:.55;JX.zoom=Math.max(JX.zoom,m.boss?.16:.1);flash('#fff',m.boss?.35:.16);SFX.finisher(m.boss)}
    else if(GOPT.shake)JX.zoom=Math.max(JX.zoom,.05);
    SFX.splat(m.boss,fin?.82:1);if(isRat(m))SFX.shriek(m,fin?.85:1)})}
// time: the last kill plays in slow motion (the rules have already moved on; only the picture slows)
function jTime(dt,real){if(JX.slowT>0){JX.slowT-=real;return dt*.28}return dt}
function jUpdate(dt,real){jSprings(dt);
  for(let i=JX.sl.length-1;i>=0;i--){JX.sl[i].t+=dt;if(JX.sl[i].t>.26)JX.sl.splice(i,1)}
  for(let i=JX.gh.length-1;i>=0;i--){JX.gh[i].t+=dt;if(JX.gh[i].t>.18)JX.gh.splice(i,1)}
  for(let i=JX.cp.length-1;i>=0;i--){const c=JX.cp[i];c.t+=dt;c.vy+=640*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.gy+=c.vz*dt;c.r+=c.vr*dt;
    if(c.y>=c.gy&&c.vy>0){if(c.b<1){c.b++;c.y=c.gy;c.vy=-c.vy*.38;c.vx*=.55;c.vr*=.5;burst(c.x,c.gy,'#6a5a4a',5,40,120,1.5,.4);SFX.bump()}
      else{JX.cp.splice(i,1);burst(c.x,c.gy-6,c.col,c.big?40:14,c.big?160:110,300,c.big?3:2,.6);burst(c.x,c.gy-6,'#2a1a14',c.big?16:6,80,260,2.5,.7);
        const tx=Math.floor(c.x/TW),ty=Math.floor(c.gy/TH);if(inb(tx,ty))jStain(tx,ty,c.col,c.big?3:1.4,0);continue}}
    if(c.t>1.6)JX.cp.splice(i,1)}
  const zk=Math.min(1,real*9);JX.zoom+=((JX.hold||0)-JX.zoom)*zk;JX.kx-=JX.kx*Math.min(1,real*12);JX.ky-=JX.ky*Math.min(1,real*12);JX.hurtV=Math.max(0,JX.hurtV-real*1.6);
  // dread: a heartbeat when the hero is close to dying in a fight
  if(state==='play'&&combat&&P&&!P.down&&P.hp<=P.max*.3){JX.beatT-=real;if(JX.beatT<=0){JX.beatT=P.hp<=P.max*.15?.62:.9;SFX.beat()}}else JX.beatT=0}
// world-space effects drawn over the bodies: afterimages, slash arcs, claw marks, impact stars, flung corpses
function jDraw(){
  for(const g of JX.gh){ctx.globalAlpha=.4*(1-g.t/.18);trnAt(g.x,g.y-(g.img.fp||0),()=>blit(sil(g.img,g.c),g.x,g.y,g.flip))}ctx.globalAlpha=1;
  for(const c of JX.cp)trnAt(c.x0==null?c.x0=c.x:c.x0,c.gy,()=>{ctx.save();ctx.translate(Math.round(c.x),Math.round(c.y));ctx.rotate(c.r);if(c.flip)ctx.scale(-1,1);const im=c.t<.07?sil(c.img,'#fff'):c.img;
    ctx.globalAlpha=c.b?Math.max(.4,1-c.t*.5):1;ctx.drawImage(im,-im.width/2,-im.height+(c.img.fp||0)/2);ctx.restore()});ctx.globalAlpha=1;
}
// the bright part, drawn above the lighting: sword crescents, claw rakes and impact stars
function jDrawFx(){ctx.lineCap='round';
  for(const s of JX.sl){const b=C3.a?s.b||(s.b=trnBase(s.x,s.y)):[0,0];trnAt(b[0],b[1],()=>{const k=s.t/.26;
    if(s.kind==='star'){if(s.t>.09)return;const r=(s.big?14:9)*(1-s.t/.09*.5);ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.fillStyle='#fff';ctx.globalAlpha=1;
      ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(0,-r*.22);ctx.lineTo(r,0);ctx.lineTo(0,r*.22);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(0,-r*.7);ctx.lineTo(r*.16,0);ctx.lineTo(0,r*.7);ctx.lineTo(-r*.16,0);ctx.closePath();ctx.fill();ctx.restore();return}
    if(s.kind==='claw'){const head=Math.min(1,s.t/.06),fade=s.t<.09?1:Math.max(0,1-(s.t-.09)/.17),L=s.big?22:15;ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a+Math.PI/2+.55);
      for(let i=-1;i<=1;i++){ctx.globalAlpha=fade;ctx.strokeStyle='#2a0604';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(i*5,-L/2);ctx.lineTo(i*5,-L/2+L*head);ctx.stroke();
        ctx.strokeStyle=i?'#ff5a40':'#ffe0d0';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(i*5,-L/2);ctx.lineTo(i*5,-L/2+L*head);ctx.stroke()}ctx.restore();return}
    // a sword's crescent: fat in the middle, sharp at both ends; the head sweeps through, the tail fades behind it
    const R=s.big?24:18,sw=2.7,a0=s.a-sw/2*s.dir,head=Math.min(1,s.t/.06),tail=Math.max(0,(s.t-.04)/.2);if(tail>=head)return;
    const cx=s.x-Math.cos(s.a)*R*.5,cy=s.y-Math.sin(s.a)*R*.35,fade=1-Math.max(0,(s.t-.12)/.14);
    const cres=(th,col,al)=>{const n=18,pts=[];for(let i=0;i<=n;i++){const u=tail+(head-tail)*i/n,a=a0+sw*s.dir*u,w=th*Math.sin(Math.PI*(u-tail)/Math.max(.001,head-tail))*(.4+.6*u);pts.push([cx+Math.cos(a)*(R+w),cy+Math.sin(a)*(R+w)*.6,cx+Math.cos(a)*(R-w*.4),cy+Math.sin(a)*(R-w*.4)*.6])}
      ctx.globalAlpha=al*fade;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const q of pts)ctx.lineTo(q[0],q[1]);for(let i=pts.length-1;i>=0;i--)ctx.lineTo(pts[i][2],pts[i][3]);ctx.closePath();ctx.fill()};
    cres(7,'rgba(140,200,255,.55)',1);cres(4.5,'#eaf6ff',1);cres(2,'#ffffff',1)})}
  ctx.globalAlpha=1;ctx.lineCap='butt'}
// screen space: red edges when hurt or close to death
function jScreen(){if(!P||state!=='play')return;const low=P.hp<=P.max*.3&&!P.down?(P.hp<=P.max*.15?.75:.5)*(.75+.25*Math.sin(T*(P.hp<=P.max*.15?10:7))):0,v=Math.min(1,low+JX.hurtV*.6);if(v<.02)return;
  const r=Math.max(cw,ch)*.75,g=ctx.createRadialGradient(cw/2,ch/2,r*.45,cw/2,ch/2,r);g.addColorStop(0,'rgba(120,0,0,0)');g.addColorStop(1,'rgba(160,0,0,'+(.92*v).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch)}
// ---- recorded combat sounds: sfx/<name><1-4>.mp3, four takes each so no two blows in a row sound the same.
// Each plays through the effects fader with a little pitch spread; the synth versions stay as the fallback
// (offline file:// play, or before the files arrive). ----
const SFXF={slash:4,crit:4,claw:4,squelch:4,shriek:4,boom:4,beat:4,whoosh:4,thud:4,stairs:4,ladder:4},SFXF_BUF={},SFXF_LAST={};
function sfxfLoad(){if(!AC||location.protocol==='file:')return;for(const k in SFXF)for(let i=1;i<=SFXF[k];i++){const n=k+i;if(SFXF_BUF[n])continue;SFXF_BUF[n]={};
  fetch('sfx/'+n+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(a=>AC.decodeAudioData(a)).then(b=>{SFXF_BUF[n].buf=b}).catch(()=>{SFXF_BUF[n].bad=1})}}
// returns false when the clip isn't ready, so the caller plays its synth sound instead
function sfxf(k,v=1,rate=1,delay=0){if(!AC)return false;if(muted)return true;
  const ok=[];for(let i=1;i<=SFXF[k];i++){const b=SFXF_BUF[k+i];if(b&&b.buf&&i!==SFXF_LAST[k])ok.push(i)}
  if(!ok.length){const b=SFXF_BUF[k+SFXF_LAST[k]];if(!(b&&b.buf)){sfxfLoad();return false}ok.push(SFXF_LAST[k])}
  const i=ok[(Math.random()*ok.length)|0];SFXF_LAST[k]=i;
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SFXF_BUF[k+i].buf;s.playbackRate.value=rate*(1+(Math.random()-.5)*.12);g.gain.value=v;
  s.connect(g);g.connect(OUT||master);s.start(AC.currentTime+delay);return true}
const isRat=m=>m&&/rat/.test(m.k||'')&&!/crate/.test(m.k||'');
// a low sub-bass thump sits under each recorded blow so it lands in the chest as well as the ears
{const h0=SFX.hit,c0=SFX.crit,u0=SFX.hurt,w0=SFX.whiff,b0=SFX.beat;
 SFX.hitSynth=h0;
 SFX.hit=function(){if(!sfxf('slash',.85)){h0();noise(.05,.18,600)}tone(100,.11,'sine',.22,42)};
 SFX.crit=function(){if(sfxf('crit',1))sfxf('slash',.45,.85);else{c0();noise(.16,.3,900,.02)}tone(70,.22,'sine',.32,32)};
 SFX.hurt=function(){if(!sfxf('thud',.85))u0();tone(80,.16,'sine',.22,38)};
 SFX.whiff=function(){if(!sfxf('whoosh',.75))w0()};
 SFX.beat=function(){if(sfxf('beat',.95))sfxf('beat',.6,1.1,.19);else b0()};
 Object.assign(SFX,{thud(heavy){tone(heavy?48:62,heavy?.3:.18,'sine',heavy?.34:.2,30);if(heavy&&!sfxf('thud',.7,.75))noise(.2,.32,380)},
  claw(){if(!sfxf('claw',.7))noise(.12,.22,3200)},
  shriek(m,rate=1){sfxf('shriek',m.boss?.75:.5,rate*(m.boss?.72:m.k==='spitrat'?1.18:1))},
  splat(big,rate=1){if(!sfxf('squelch',big?1:.8,rate*(big?.8:1))){noise(big?.4:.18,big?.42:.3,big?700:1100);tone(big?70:120,big?.3:.12,'square',.07,40);noise(.08,.18,2600,.05)}},
  finisher(big){if(!sfxf('boom',big?1:.7,big?.82:1.05)){tone(big?40:52,big?1.1:.6,'sine',.4,24);noise(big?.8:.45,.26,320);tone(1760,big?.7:.4,'sine',.05,880,.04)}}})}
