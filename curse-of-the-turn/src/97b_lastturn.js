// ================= Prologue: The Last Turn =================
// The game opens at its ending. A party at the height of its power stands on a ruined dais before ???, beneath a
// broken Sun-Clock. ??? speaks; the party fights; when the hero reaches for the decisive blow, ??? takes away the
// hero's turn, and the hero goes Still. Black. Silence. BEFORE THE END. Then Chapter One begins.
// Drawn at a low resolution and scaled up with hard pixels, with its own pixel font (97a_ltfont.js) and its own sound.
const LST={on:false,t:0,W:400,H:250,s:3,cv:null,ctx:null,lo:null,g:null,cb:null,skip:false,font:null,tint:{},
  sky:null,skyT:-1,stage:null,stageKey:'',rocks:[],party:[],sov:null,box:null,menu:null,sys:null,nums:[],fx:[],order:[],pos:0,
  frozen:0,desat:0,tick:0,ticking:false,drone:null,black:0,title:0,shake:0,waits:[],flash:0};
const LT_STAGE={w:400,h:250},LT_PY=186;
const ltRng=seed=>()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const LT_CMDS={fighter:[['Attack',0],['Oathbreaker',30],['Sunder the Hour',99]],ranger:[['Attack',0],['Starfall Volley',42],['Sunder the Hour',99]],
  rogue:[['Attack',0],['Thousand Cuts',38],['Sunder the Hour',99]]};
const LT_MONO=['You have mistaken motion for progress.','Every kingdom you crossed. Every life you spared. Every power you acquired.','And still, you arrive here.',
  'Tell me...','What is freedom, when every road is permitted to end in the same place?','I have heard the prayers of dying gods. I have watched eternity consume itself.',
  'Time is not your birthright.\nIt is my permission.','And I have permitted you enough.'];
// the silence before each box of the monologue
const LT_PAUSE=[1.6,.9,.9,1.1,1.3,1.0,1.5,1.2];

// ---------- start / end ----------
function ltStart(name,hid,cb){audio();state='prologue';showHud(false);LST.on=true;LST.t=0;LST.cb=cb;LST.skip=false;LST.done=false;
  if(!LST.cv){const c=document.createElement('canvas');c.id='ltc';c.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:40;background:#000;image-rendering:pixelated;touch-action:none';
    document.body.appendChild(c);LST.cv=c;LST.ctx=c.getContext('2d');c.addEventListener('pointerdown',ltTap)}
  if(!LST.font){LST.font=new Image();LST.font.src=LTF.src}
  LST.cv.style.display='block';ltResize();
  Object.assign(LST,{box:null,menu:null,sys:null,nums:[],fx:[],frozen:0,desat:0,tick:0,ticking:false,black:0,title:0,shake:0,waits:[],flash:0,stone:0,line:0,revoked:[],desatHold:0,battle:0,active:null,done:false,seen:localStorage.getItem('cott_lt')==='1'});
  const hspr=HD(hid).spr;
  LST.party=[{id:'grell',px:'orc',name:'Grell',hp:4120,mp:96,cmds:[['Attack',0],['Worldbreaker',40],['Roar of Iron',24]],dx:-57},
    {id:'hero',px:hspr,name:(name||'Traveller').slice(0,9),hp:3280,mp:412,cmds:LT_CMDS[hid]||LT_CMDS.fighter,dx:-19,hero:1},
    {id:'pip',px:'dwarf',name:'Pip',hp:2960,mp:288,cmds:[['Attack',0],['Brass Thunder',36],['Overclock',50]],dx:19},
    {id:'ashlow',px:'tiefling',name:'Ashlow',hp:2710,mp:520,cmds:[['Attack',0],['Ashen Litany',64],['Benediction',48]],dx:57}];
  for(const p of LST.party){p.max=p.hp;p.off=0;p.atk=-1;p.flip=p.dx>0}
  LST.sov={anim:'idle',a0:0,white:0};
  LST.order=[];for(let i=0;i<6;i++)LST.order.push('grell','pip','sov','ashlow','hero');LST.pos=0;
  ltRocks();ltScript().catch(e=>{if(e!=='skip')console.error(e)})}
function ltEnd(){if(!LST.on)return;LST.on=false;ltAudioStop();LST.cv.style.display='none';try{localStorage.setItem('cott_lt','1')}catch(e){}const cb=LST.cb;LST.cb=null;if(cb)cb()}
function ltResize(){const cv=LST.cv;if(!cv)return;cv.width=cw;cv.height=ch;const f=Math.min(cw/190,ch/250),s=f>=2?Math.floor(f):Math.max(1,f);LST.s=s;
  LST.W=Math.ceil(cw/s);LST.H=Math.ceil(ch/s);if(!LST.lo||LST.lo.width!==LST.W||LST.lo.height!==LST.H){LST.lo=document.createElement('canvas');LST.lo.width=LST.W;LST.lo.height=LST.H;LST.g=LST.lo.getContext('2d');LST.stageKey=''}}
addEventListener('resize',()=>{if(LST.on)ltResize()});
// where the 400x250 stage sits: centred, its floor on the bottom of the screen; tall screens get more sky
// narrow screens stack the battle windows, so the stage rises to make room
const ltNarrow=()=>LST.W<300,ltO=()=>[Math.floor(LST.W/2-LT_STAGE.w/2),LST.H-LT_STAGE.h-(ltNarrow()?46:0)];

// ---------- the script, as a coroutine ----------
const ltWait=s=>new Promise((res,rej)=>LST.waits.push({until:LST.t+s,res,rej}));
function ltCheck(){if(LST.skip)throw 'skip'}
function ltSay(text,who){return new Promise((res,rej)=>{LST.box={text,who:who||'???',shown:0,res,rej,done:false,t0:LST.t}})}
function ltChoose(p){return new Promise((res,rej)=>{LST.menu={p,i:2<p.cmds.length&&p.hero?2:0,res,rej,dead:!!p.dead,t0:LST.t}})}
async function ltScript(){
  ltAudioStart();await ltWait(.4);LST.ticking=true;await ltWait(2.2);ltCheck();
  for(let i=0;i<LT_MONO.length;i++){await ltWait(LT_PAUSE[i]);ltCheck();await ltSay(LT_MONO[i]);ltCheck()}
  // the battle: the turn order is the curse made visible
  await ltWait(.8);ltCheck();LST.battle=1;LST.battleT=LST.t;ltSfx('start');await ltWait(1.1);
  for(;;){ltCheck();const who=LST.order[LST.pos];
    if(who==='sov'){await ltSovWaits();LST.pos++;continue}
    const p=LST.party.find(q=>q.id===who);LST.active=p;
    if(p.hero){await ltRevoke(p);break}
    const c=await ltChoose(p);ltCheck();LST.active=null;await ltAct(p,c);LST.pos++}
  await ltEnding();ltEnd()}
async function ltSovWaits(){LST.sys={t:'???',t0:LST.t,small:1};ltSfx('tock');await ltWait(1.1);LST.sys={t:'??? waits.',t0:LST.t};await ltWait(1.6);LST.sys=null;await ltWait(.3)}
// a companion's turn: step up, strike or cast, step back. ??? does not flinch.
async function ltAct(p,c){const [nm]=p.cmds[c];const sp=c>0;LST.sys={t:nm,t0:LST.t,small:1};await ltWait(.35);
  await ltStep(p,10,.16);p.atk=LST.t;ltSfx(sp?'cast':'swing');
  if(p.id==='ashlow'&&c===2){ltFx('heal');await ltWait(.5);for(const q of LST.party)if(!q.dead)ltNum(q,'+'+ltFmt(820+((q.max*.07)|0)),'#9aff9a');}
  else if(p.id==='pip'&&c===2){ltFx('clock',p);await ltWait(.4);const h=LST.order.indexOf('hero',LST.pos+1);if(h>LST.pos+1){LST.order.splice(h,1);LST.order.splice(LST.pos+1,0,'hero')}ltSfx('haste');LST.sys={t:'The hero\'s turn comes sooner.',t0:LST.t}}
  else if(p.id==='grell'&&c===2){ltFx('roar',p);await ltWait(.4);LST.sys={t:'The party\'s strength surges.',t0:LST.t}}
  else{await ltWait(.28);const fx={grell:['quake','slash'],pip:['bolt','slash'],ashlow:['runes','slash']}[p.id][sp?0:1];ltFx(fx);await ltWait(fx==='bolt'?.18:.12);
    LST.sov.white=LST.t;ltSfx(sp?'boom':'hit');if(sp)LST.shake=Math.max(LST.shake,3);ltNum('sov',ltFmt(sp?[7850,9999,8614][['grell','pip','ashlow'].indexOf(p.id)]:2300+((Math.random()*900)|0)),'#fff')}
  await ltWait(.55);await ltStep(p,0,.2);LST.sys=null;await ltWait(.35)}
function ltStep(p,to,d){const from=p.off;return new Promise(res=>LST.fx.push({k:'step',p,from,to,t0:LST.t,d,res}))}
// the decisive blow, and the moment it is taken away
async function ltRevoke(p){const c=await ltChoose(p);ltCheck();LST.active=null;LST.sys={t:p.cmds[c][0],t0:LST.t,small:1};
  await ltWait(.3);ltSfx('charge');await ltStep(p,16,.22);p.atk=LST.t;await ltWait(.13);
  // everything stops but ???
  LST.frozen=LST.t;LST.ticking=false;ltSfx('freeze');LST.sys=null;await ltWait(1.0);ltCheck();
  LST.sov.anim='revoke';LST.sov.a0=LST.t;await ltWait(1.3);
  // the hero's turns are struck out of the order, one by one
  const idx=[];for(let i=LST.pos;i<LST.pos+7&&i<LST.order.length;i++)if(LST.order[i]==='hero')idx.push(i);
  for(const i of idx){LST.revoked.push({i,t0:LST.t});ltSfx('strike');await ltWait(.55)}
  await ltWait(.35);LST.order=LST.order.filter((w,i)=>w!=='hero'||i<LST.pos);LST.pos++;LST.revoked=[];ltSfx('thud');
  LST.sys={t:'Your turn has been revoked.',t0:LST.t,big:1};await ltWait(2.6);ltCheck();
  // the world moves again, but not for the hero
  LST.sys=null;LST.frozen=0;LST.desatHold=.55;await ltStep(p,0,.9);p.dead=1;LST.active=p;
  const r=await Promise.race([ltChoose(p),ltWait(5.5).then(()=>-1)]);ltCheck();
  LST.sys={t:'There will be no next turn.',t0:LST.t,big:1};if(r===-1)ltSfx('deny');await ltWait(2.4);LST.menu=null;LST.active=null;LST.sys=null;ltCheck();
  await ltWait(1.4);await ltSay('Now...');ltCheck();await ltWait(1.6);ltCheck();await ltSay('Your turn is over.');ltCheck();
  // ???'s turn: a hand of the clock points, and the hero goes Still
  await ltWait(.8);LST.line=LST.t;ltSfx('line');await ltWait(1.3);LST.stone=LST.t;ltSfx('stone');await ltWait(3.0);LST.line=0;ltAudioStop(1.5);await ltWait(2.2)}
async function ltEnding(){LST.black=LST.t;ltAudioStop(0);await ltWait(2.6);LST.title=LST.t;await ltWait(6.2)}

// ---------- input ----------
function ltKey(k,e){e.preventDefault();if(k==='escape'){ltSkip();return}
  const m=LST.menu,b=LST.box;
  if(m){if(k==='arrowup'||k==='w'){m.i=(m.i+m.p.cmds.length-1)%m.p.cmds.length;ltSfx('cur')}else if(k==='arrowdown'||k==='s'){m.i=(m.i+1)%m.p.cmds.length;ltSfx('cur')}
    else if(k==='enter'||k===' '||k==='z')ltPick(m.i);return}
  if(b&&(k==='enter'||k===' '||k==='z'))ltAdvance()}
function ltPick(i){const m=LST.menu;if(!m||LST.t-m.t0<.15)return;if(m.dead){ltSfx('deny');LST.menu=null;m.res(i);return}m.i=i;ltSfx('ok');LST.menu=null;m.res(i)}
function ltAdvance(){const b=LST.box;if(!b)return;if(!b.done){b.shown=b.text.length;b.done=true;return}if(LST.t-b.t0<.35)return;LST.box=null;ltSfx('next');b.res()}
function ltSkip(){if(LST.skip||!LST.on)return;LST.skip=true;for(const w of LST.waits)w.rej('skip');LST.waits=[];for(const o of [LST.box,LST.menu])if(o&&o.rej)o.rej('skip');LST.box=LST.menu=null;ltEnd()}
function ltTap(e){e.preventDefault();audio();const r=LST.cv.getBoundingClientRect(),x=(e.clientX-r.left)*dpr/LST.s,y=(e.clientY-r.top)*dpr/LST.s;
  if(LST.seen&&x>LST.W-40&&y>LST.H-18&&!LST.battle){ltSkip();return}
  const m=LST.menu;if(m&&m.rect){const[rx,ry,rw]=m.rect;const i=Math.floor((y-ry)/12);if(x>=rx&&x<rx+rw&&i>=0&&i<m.p.cmds.length){if(i===m.i)ltPick(i);else{m.i=i;ltSfx('cur')}}return}
  if(LST.box)ltAdvance()}

// ---------- per frame ----------
function ltFrame(dt){if(!LST.on)return;LST.t+=dt;const t=LST.t;
  for(let i=LST.waits.length-1;i>=0;i--)if(t>=LST.waits[i].until){const w=LST.waits.splice(i,1)[0];w.res()}
  const b=LST.box;if(b&&!b.done){b.shown+=dt*30;if(Math.floor(b.shown)%2===0&&b.shown<b.text.length)ltSfx('type');if(b.shown>=b.text.length){b.shown=b.text.length;b.done=true}}
  for(let i=LST.fx.length-1;i>=0;i--){const f=LST.fx[i];if(f.k==='step'){const k=Math.min(1,(t-f.t0)/f.d),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;f.p.off=f.from+(f.to-f.from)*e;if(k>=1){LST.fx.splice(i,1);f.res()}}
    else if(t-f.t0>f.d)LST.fx.splice(i,1)}
  for(let i=LST.nums.length-1;i>=0;i--)if(t-LST.nums[i].t0>1.3)LST.nums.splice(i,1);
  if(LST.ticking&&t>=LST.tick){LST.tick=Math.ceil(t)+.0001;ltSfx(Math.floor(t)%2?'tick':'tock')}
  LST.shake=Math.max(0,LST.shake-dt*10);
  const tgt=LST.frozen?.85:LST.stone?Math.max(LST.desatHold||0,.7):LST.desatHold||0;LST.desat+=(tgt-LST.desat)*Math.min(1,dt*(LST.frozen?4:1.5));
  ltDraw()}
// time as the scene sees it: it stops when the hero's turn is taken
const ltT=()=>LST.frozen?LST.frozen:LST.t;

// ---------- drawing ----------
function ltDraw(){const g=LST.g,W=LST.W,H=LST.H,t=LST.t;g.imageSmoothingEnabled=false;
  if(LST.black){g.fillStyle='#000';g.fillRect(0,0,W,H);if(LST.title)ltTitle(g);ltBlit();return}
  const[ox,oy]=ltO(),sh=LST.shake>0?Math.round((Math.random()-.5)*LST.shake):0;
  g.drawImage(ltSky(),0,0);
  g.save();g.translate(ox+sh,oy);
  ltClockDraw(g);ltRocksDraw(g,0);g.drawImage(ltStage(),-ox,-oy);ltRocksDraw(g,1);
  for(const p of LST.party)ltHeroDraw(g,p);
  g.restore();
  // the colour drains from everything except ???
  if(LST.desat>.01){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.globalAlpha=Math.min(1,LST.desat);g.fillRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    if(LST.frozen){g.fillStyle='rgba(40,20,60,'+(.18*LST.desat).toFixed(3)+')';g.fillRect(0,0,W,H)}}
  g.save();g.translate(ox+sh,oy);ltSovDraw(g);ltLineDraw(g);ltFxDraw(g);ltNumsDraw(g);g.restore();
  if(LST.flash>0){g.fillStyle='rgba(255,255,255,'+LST.flash.toFixed(2)+')';g.fillRect(0,0,W,H);LST.flash=Math.max(0,LST.flash-.08)}
  ltUI(g);
  if(t<1.4){g.fillStyle='rgba(0,0,0,'+(1-t/1.4).toFixed(3)+')';g.fillRect(0,0,W,H)}
  ltBlit()}
function ltBlit(){const c=LST.ctx,s=LST.s;c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.fillStyle='#000';c.fillRect(0,0,cw,ch);c.drawImage(LST.lo,0,0,LST.W*s,LST.H*s)}

// the sky: red and violet streaks that drift, slowly, away from the clock. Redrawn a few times a second.
function ltSky(){const W=LST.W,H=LST.H,tt=ltT();if(LST.sky&&LST.sky.width===W&&LST.sky.height===H&&Math.abs(tt-LST.skyT)<.2)return LST.sky;
  if(!LST.sky||LST.sky.width!==W||LST.sky.height!==H){LST.sky=document.createElement('canvas');LST.sky.width=W;LST.sky.height=H}
  LST.skyT=tt;const g=LST.sky.getContext('2d'),[ox,oy]=ltO(),cx=ox+200,cy=oy+64;
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0c0614');gr.addColorStop(.45,'#1e0a22');gr.addColorStop(.8,'#2a0c22');gr.addColorStop(1,'#14060e');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const cols=['#3a0e26','#4e1230','#6a1834','#86203c','#a42c44','#401440','#5a1a4e'],R=ltRng(91);
  for(let i=0;i<46;i++){const ang=R()*6.283,r0=20+R()*40,len=120+R()*260,th=1+((R()*3)|0),c=cols[(R()*cols.length)|0],sp=.02+R()*.05,ph=R()*6,curl=(R()-.5)*1.4;g.fillStyle=c;
    const drift=(tt*sp)%1;
    for(let s=0;s<len;s+=1){const k=s/len,rr=r0+s+drift*40,a=ang+curl*k+Math.sin(ph+k*3+tt*.15)*.08,x=Math.round(cx+Math.cos(a)*rr*1.35),y=Math.round(cy+Math.sin(a)*rr*.8);
      if(x<0||x>=W||y<0||y>=H)continue;if(((s*7+i*13)%11)<2&&k>.6)continue;g.globalAlpha=Math.min(1,.25+.75*Math.sin(k*3.14));g.fillRect(x,y,1+(th>2&&k<.5?1:0),th)}}
  g.globalAlpha=1;for(let i=0;i<60;i++){const x=(R()*W)|0,y=(R()*H*.7)|0;g.fillStyle=R()<.5?'#6a4a7a':'#a0607a';if(Math.sin(tt*.7+i)>.2)g.fillRect(x,y,1,1)}
  return LST.sky}
// pixel helpers
function ltPx(g,x,y,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),1,1)}
function ltLine(g,x0,y0,x1,y1,c,w){g.fillStyle=c;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0;for(let i=0;i<=n;i++){const k=n?i/n:0;g.fillRect(Math.round(x0+(x1-x0)*k),Math.round(y0+(y1-y0)*k),w||1,w||1)}}
function ltRing(g,cx,cy,r,c,skip){g.fillStyle=c;const n=Math.ceil(r*6.4);for(let i=0;i<n;i++){const a=i/n*6.283;if(skip&&skip(a))continue;g.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),1,1)}}
// the Sun-Clock, broken, stopped at a minute to twelve
const LT_RN=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
function ltNumeral(g,s,cx,cy,c){const w=[...s].reduce((a,ch)=>a+(ch==='I'?1:3)+1,-1);let x=Math.round(cx-w/2);const y=Math.round(cy-2);g.fillStyle=c;
  for(const ch of s){if(ch==='I'){g.fillRect(x,y,1,5);x+=2}else if(ch==='V'){g.fillRect(x,y,1,3);g.fillRect(x+2,y,1,3);g.fillRect(x+1,y+3,1,2);x+=4}else{g.fillRect(x,y,1,1);g.fillRect(x+2,y,1,1);g.fillRect(x,y+4,1,1);g.fillRect(x+2,y+4,1,1);g.fillRect(x+1,y+1,1,3);x+=4}}}
function ltClockDraw(g){const cx=200,cy=64,R=66,gold='#b8904a',dk='#6a4e26',hi='#e8c47a',brk=a=>a>5.55&&a<5.9;
  g.globalAlpha=.9;ltRing(g,cx,cy,R,gold,brk);ltRing(g,cx,cy,R-1,dk,brk);ltRing(g,cx,cy,R-4,gold,a=>a>5.5&&a<5.95||a>2.2&&a<2.32);ltRing(g,cx,cy,R-16,dk,a=>a>2.4&&a<2.9);
  // the broken piece of rim, drifting loose
  const fl=Math.sin(ltT()*.5)*1.2;for(let a=5.55;a<5.9;a+=.012){ltPx(g,cx+Math.cos(a)*(R+5)+4,cy+Math.sin(a)*(R+5)-5+fl,gold)}
  for(let i=0;i<60;i++){const a=i/60*6.283-1.5708,r1=R-5,r2=i%5?R-7:R-9;if(i%5===0)continue;ltPx(g,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2,dk)}
  for(let i=0;i<12;i++){const a=i/12*6.283-1.5708;if(i===4)continue;ltNumeral(g,LT_RN[i],cx+Math.cos(a)*(R-11),cy+Math.sin(a)*(R-11),i%3?dk:gold)}
  // hands: a minute to twelve
  const ha=-1.5708-.0087*6,ma=-1.5708-.1047;ltLine(g,cx,cy,cx+Math.cos(ha)*R*.42,cy+Math.sin(ha)*R*.42,gold,2);ltLine(g,cx,cy,cx+Math.cos(ma)*R*.74,cy+Math.sin(ma)*R*.74,hi,1);
  // the crack
  const crk=[[R*.95,-.62],[R*.7,-.55],[R*.52,-.7],[R*.3,-.5],[R*.1,-.9],[0,0],[R*.22,2.45],[R*.4,2.6],[R*.62,2.5],[R*.8,2.66],[R*1.02,2.6]];
  for(let i=0;i<crk.length-1;i++){const[a1,b1]=crk[i],[a2,b2]=crk[i+1];ltLine(g,cx+Math.cos(b1)*a1,cy+Math.sin(b1)*a1,cx+Math.cos(b2)*a2,cy+Math.sin(b2)*a2,'#12060c',1)}
  g.globalAlpha=1}
// stone fragments hanging in the air: some behind the dais, some in front
function ltRocks(){const R=ltRng(7);LST.rocks=[];const spots=[[22,40],[60,112],[338,30],[372,96],[300,120],[96,26],[30,150],[386,170],[150,100],[256,104],[352,150],[14,96]];
  for(const[x,y]of spots){const r=3+((R()*6)|0),c=document.createElement('canvas');c.width=c.height=r*2+3;const q=c.getContext('2d');
    for(let yy=0;yy<c.height;yy++)for(let xx=0;xx<c.width;xx++){const dx=xx-r-1,dy=(yy-r-1)*1.25,d=Math.hypot(dx,dy)+(R()-.5)*1.6;if(d>r)continue;
      q.fillStyle=dy<-r*.35?'#9a88ac':dy>r*.3?'#2c2236':(dx<0?'#6e5e82':'#584a6a');q.fillRect(xx,yy,1,1)}
    LST.rocks.push({x,y,c,ph:R()*6,front:y>140,sp:.3+R()*.4})}}
function ltRocksDraw(g,front){const tt=ltT();for(const r of LST.rocks){if(!!r.front!==!!front)continue;g.drawImage(r.c,Math.round(r.x-r.c.width/2),Math.round(r.y+Math.sin(tt*r.sp+r.ph)*1.6))}}
// the dais, its stairs, broken pillars. Built once per screen size.
function ltStage(){const W=LST.W,H=LST.H,key=W+'x'+H;if(LST.stage&&LST.stageKey===key)return LST.stage;LST.stageKey=key;
  const c=LST.stage=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),[ox,oy]=ltO(),cx=ox+200,id=g.createImageData(W,H),d=id.data;
  const put=(x,y,rgb)=>{if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*4;d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];d[i+3]=255};
  const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const ST=['#6a5a7e','#5e4f72','#73628a','#544666'].map(hex),MORT=hex('#2e2440'),HI=hex('#8e7ca6'),SIDE=hex('#2a2034'),SIDE2=hex('#3a2e48'),DK=hex('#1a1424');
  const n2=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
  const y0=oy+126,yT=oy+102;
  // the main floor: a trapezoid of tiles running off the bottom of the screen, its sides broken off into the void
  for(let y=y0;y<H;y++){const k=(y-y0),hw=70+k*1.05,v=Math.floor(Math.pow(k,.82)/5.2),vf=(Math.pow(k,.82)/5.2)%1,edgeN=(n2(Math.floor(k/3),1)*8)|0;
    for(let x=Math.floor(cx-hw-12);x<=cx+hw+12;x++){const u=(x-cx)/hw,ue=Math.abs(x-cx)-hw+edgeN;if(ue>0){if(ue<3&&k>4)put(x,y,ue<1?SIDE2:SIDE);continue}
      const col=Math.floor((u+1)*6+(v%2)*.5),uf=((u+1)*6+(v%2)*.5)%1,mort=vf<.09||uf<.06*(1+k/90);let c=ST[(n2(col,v)*4)|0];
      if(mort)c=MORT;else if(vf<.2)c=HI.map((q,j)=>(q+c[j])>>1);if(!mort&&n2(x>>1,y>>1)<.012)c=DK;if(!mort&&n2(col*3,v*7)>.95&&Math.abs(uf-vf)<.06)c=MORT;put(x,y,c)}
    // the slab's thickness, seen under its broken edge
    if(k>6)for(let s=1;s<5;s++){put(Math.floor(cx-hw-12+s),y,SIDE);put(Math.floor(cx+hw+12-s),y,SIDE)}}
  // the raised tier where ??? stands, with its front face and two steps
  for(let y=yT;y<y0;y++){const hw=46+(y-yT)*.55;for(let x=Math.floor(cx-hw);x<=cx+hw;x++){const u=(x-cx)/hw,col=Math.floor((u+1)*3),v=Math.floor((y-yT)/6),mort=(y-yT)%6===0||((u+1)*3)%1<.08;put(x,y,mort?MORT:ST[(n2(col+9,v+3)*4)|0])}}
  for(let y=y0-8;y<y0;y++){const hw=60;for(let x=cx-hw;x<=cx+hw;x++)put(x,y,y<y0-6?HI:y<y0-3?SIDE2:SIDE)}
  for(let st=0;st<2;st++){const sy=y0+st*7,hw=34+st*6;for(let y=sy;y<sy+7;y++)for(let x=cx-hw;x<=cx+hw;x++)put(x,y,y-sy<2?HI:y-sy<5?ST[1]:SIDE2)}
  g.putImageData(id,0,0);
  // pillars, cracked and broken at the top
  const pillar=(x,base,h,w,brk)=>{x=Math.round(ox+x);base=oy+base;const top=base-h;
    g.fillStyle='#2a2034';g.fillRect(x-w/2-4,base-2,w+8,4);g.fillStyle='#6e6082';g.fillRect(x-w/2-3,base-6,w+6,5);g.fillStyle='#8e7ca6';g.fillRect(x-w/2-3,base-6,w+6,1);
    for(let i=0;i<w;i++){const sh=i<2?'#9a88b0':i<w/2?'#76668c':i<w-2?'#5a4c6e':'#3e3250';g.fillStyle=sh;g.fillRect(x-w/2+i,top,1,h-6);if(i%4===3){g.fillStyle='#4a3e5c';g.fillRect(x-w/2+i,top+2,1,h-10)}}
    if(brk){g.fillStyle='rgba(0,0,0,0)';for(let i=0;i<w;i++){const cut=Math.round(Math.abs(Math.sin(i*1.7+x))*brk);g.clearRect(x-w/2+i,top-1,1,cut+1);g.fillStyle='#9a88b0';g.fillRect(x-w/2+i,top+cut,1,1)}}
    else{g.fillStyle='#7e6e94';g.fillRect(x-w/2-3,top-5,w+6,5);g.fillStyle='#a090b8';g.fillRect(x-w/2-3,top-5,w+6,1);g.fillStyle='#3e3250';g.fillRect(x-w/2-3,top-1,w+6,1)}
    for(let i=0;i<4;i++){const yy=top+8+((n2(x,i)*(h-20))|0),xx=x-w/2+((n2(i,x)*w)|0);g.fillStyle='#2a2034';g.fillRect(xx,yy,1,3);g.fillRect(xx+1,yy+2,1,2)}};
  pillar(74,118,72,10,7);pillar(326,118,80,10,0);pillar(30,206,130,16,12);pillar(370,206,118,16,18);
  return c}
// party: seen from behind, facing ???. They breathe until time stops.
function ltHeroDraw(g,p){const C=PX[p.px];if(!C)return;const tt=ltT(),x=200+p.dx,y=LT_PY-Math.round(p.off);
  let f=C.rot.n?C.rot.n[0]:C.rot.ne[0];if(p.atk>=0&&C.attack&&C.attack.ne){const i=Math.floor((tt-p.atk)*14);if(i<C.attack.ne.length)f=C.attack.ne[i]}
  const bob=LST.frozen||p.dead?0:Math.round(Math.sin(tt*1.6+p.dx)*.5+.5);
  g.fillStyle='rgba(10,4,16,.45)';g.beginPath();g.ellipse(x,y+1,9,3,0,0,6.283);g.fill();
  let img=f;if(LST.stone&&p.hero){const k=Math.min(1,(LST.t-LST.stone)/2.6),st=stoneOf(f),cut=Math.round(f.height*(1-k));ltSpr(g,f,x,y,p.flip,bob);
    g.save();g.beginPath();g.rect(x-f.width,y-f.height+f.fp+cut-1-bob,f.width*2,f.height);g.clip();ltSpr(g,st,x,y,p.flip,bob);g.restore();
    if(k<1&&Math.random()<.5)LST.fx.push({k:'dust',x:x+(Math.random()-.5)*14,y:y-(f.height-f.fp)+cut+bob,t0:LST.t,d:.7,vx:(Math.random()-.5)*8});return}
  ltSpr(g,img,x,y,p.flip,bob);
  if(LST.active===p&&!LST.frozen){const ay=y-(f.height-f.fp)-4+Math.round(Math.sin(LST.t*6));g.fillStyle='#fff';g.fillRect(x-2,ay,5,1);g.fillRect(x-1,ay+1,3,1);g.fillRect(x,ay+2,1,1)}}
function ltSpr(g,f,x,y,flip,bob){const X=Math.round(x-f.width/2),Y=Math.round(y-(f.height-f.fp)-(bob||0));if(flip){g.save();g.translate(X+f.width,Y);g.scale(-1,1);g.drawImage(f,0,0);g.restore()}else g.drawImage(f,X,Y)}
// ???: barely moving. Only the halo glints, until the hand comes out of the sleeve.
function ltSovDraw(g){const C=PX.sov;if(!C)return;const S=LST.sov,t=LST.t;let f=C.rot.s[0];
  if(S.anim==='revoke'&&C.revoke&&C.revoke.s){const i=Math.floor((t-S.a0)*5.5);if(i<C.revoke.s.length)f=C.revoke.s[i];else{S.anim='idle'}}
  else if(C.idle&&C.idle.s){f=C.idle.s[Math.floor(t*4)%C.idle.s.length]}
  g.fillStyle='rgba(6,2,10,.5)';g.beginPath();g.ellipse(200,124,26,5,0,0,6.283);g.fill();ltSpr(g,f,200,124,false,0);
  if(S.white&&t-S.white<.12){g.globalCompositeOperation='lighter';g.globalAlpha=.55;ltSpr(g,f,200,124,false,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
// the hand of the clock, pointing at the hero
function ltLineDraw(g){if(!LST.line)return;const k=Math.min(1,(LST.t-LST.line)/1.1),h=LST.party.find(p=>p.hero),x1=200,y1=64,x2=200+h.dx,y2=LT_PY-30,
  xe=x1+(x2-x1)*k,ye=y1+(y2-y1)*k;ltLine(g,x1,y1,xe,ye,'#e8c47a',1);ltLine(g,x1+1,y1,xe+1,ye,'#8a6a32',1);ltPx(g,xe,ye,'#fff')}
function ltFx(k,p){LST.fx.push({k,p,t0:LST.t,d:k==='heal'?1.1:k==='clock'||k==='roar'?.9:.5})}
function ltFxDraw(g){const t=LST.t;for(const f of LST.fx){const k=(t-f.t0)/f.d;if(f.k==='step')continue;
  if(f.k==='slash'){for(let i=0;i<3;i++){const kk=k*3-i*.4;if(kk<0||kk>1)continue;ltLine(g,184+i*8,70+kk*30,212-i*6,98+kk*10-30,'#fff',1)}}
  else if(f.k==='bolt'){if(k<.6){let x=200,y=0;g.fillStyle=k<.15?'#fff':'#ffe070';for(let s=0;s<12;s++){const nx=200+(Math.random()-.5)*18,ny=y+9;ltLine(g,x,y,nx,ny,g.fillStyle,2);x=nx;y=ny}}if(k<.1)LST.flash=Math.max(LST.flash,.35)}
  else if(f.k==='quake'){ltRing(g,200,118,10+k*60,'rgba(255,170,90,'+(1-k).toFixed(2)+')');ltRing(g,200,118,6+k*44,'rgba(255,230,180,'+(1-k).toFixed(2)+')')}
  else if(f.k==='runes'){for(let i=0;i<8;i++){const a=i/8*6.283+k*3,x=200+Math.cos(a)*(26-k*14),y=88+Math.sin(a)*(10-k*5);g.fillStyle=i%2?'#c070ff':'#ff70c0';g.globalAlpha=1-k;g.fillRect(Math.round(x),Math.round(y),2,2)}g.globalAlpha=1}
  else if(f.k==='heal'){for(const q of LST.party){for(let i=0;i<4;i++){const x=200+q.dx+Math.sin(i*2.1+t*4)*7,y=LT_PY-k*36-i*6;g.fillStyle=i%2?'#9aff9a':'#e8ffe0';g.globalAlpha=Math.max(0,1-k);g.fillRect(Math.round(x),Math.round(y),1,2)}}g.globalAlpha=1}
  else if(f.k==='clock'||f.k==='roar'){const h=f.k==='clock'?LST.party.find(q=>q.hero):f.p,x=200+h.dx,y=LT_PY-12;ltRing(g,x,y,4+k*16,f.k==='clock'?'#ffd877':'#ff8a5a')}
  else if(f.k==='dust'){g.fillStyle='#9a9aa0';g.globalAlpha=1-k;g.fillRect(Math.round(f.x+f.vx*k),Math.round(f.y+k*6),1,1);g.globalAlpha=1}}}
// floating numbers
function ltNum(who,s,c){const p=who==='sov'?{x:200+(Math.random()-.5)*10,y:84}:{x:200+who.dx,y:LT_PY-36};LST.nums.push({x:p.x,y:p.y,s,c,t0:LST.t})}
const ltFmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
function ltNumsDraw(g){for(const n of LST.nums){const k=LST.t-n.t0,y=n.y-Math.min(1,k*4)*10+Math.max(0,k-.9)*0;g.globalAlpha=k>1?Math.max(0,1-(k-1)*3.3):1;ltText(g,n.s,Math.round(n.x-n.s.length*3.5),Math.round(y),n.c,'#000',1);g.globalAlpha=1}}

// ---------- the pixel font and the blue windows ----------
function ltTint(c){if(LST.tint[c])return LST.tint[c];const f=LST.font;if(!f||!f.complete||!f.width)return null;const k=document.createElement('canvas');k.width=f.width;k.height=f.height;const q=k.getContext('2d');
  q.drawImage(f,0,0);q.globalCompositeOperation='source-in';q.fillStyle=c;q.fillRect(0,0,k.width,k.height);return LST.tint[c]=k}
function ltText(g,s,x,y,c,sh,outline){const a=ltTint(c),b=sh&&ltTint(sh);if(!a)return;const w=LTF.w,h=LTF.h;
  for(let i=0;i<s.length;i++){const code=s.charCodeAt(i)-LTF.first;if(code<=0||code>94)continue;
    if(b){if(outline)for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])g.drawImage(b,code*w,0,w,h,x+i*w+dx,y+dy,w,h);else g.drawImage(b,code*w,0,w,h,x+i*w+1,y+1,w,h)}
    g.drawImage(a,code*w,0,w,h,x+i*w,y,w,h)}}
function ltWrap(s,n){const out=[];for(const para of s.split('\n')){let line='';for(const w of para.split(' ')){if((line+(line?' ':'')+w).length>n&&line){out.push(line);line=w}else line+=(line?' ':'')+w}out.push(line)}return out}
// ---- the prologue's own windows: obsidian glass in a gold frame with cut corners, a clock-dial ruler along the foot,
// speakers named on a plate set into the frame, portraits held in a clock ring, an hourglass that turns while it waits.
const LTC={fill0:[30,18,40],fill1:[12,7,18],gold:'#b08a4c',gold2:'#e8c47a',dkgold:'#5a4426',edge:'#050208',glass:'#3a2a4c',
  text:'#efe6d2',shade:'#08040c',name:'#e8c47a',dim:'#6a5a78',mp:'#a898b8',hot:'#ffd877'};
function ltWin(g,x,y,w,h,ticks){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);const c=3,[a0,a1,a2]=LTC.fill0,[b0,b1,b2]=LTC.fill1;
  const inset=i=>i<c?c-i:i>=h-c?i-(h-c-1):0;
  g.fillStyle=LTC.edge;for(let i=-1;i<=h;i++){const k=inset(Math.max(0,Math.min(h-1,i)));g.fillRect(x+k-1,y+i,w-2*k+2,1)}
  for(let i=0;i<h;i++){const k=inset(i),f=i/h;g.fillStyle='rgba('+Math.round(a0+(b0-a0)*f)+','+Math.round(a1+(b1-a1)*f)+','+Math.round(a2+(b2-a2)*f)+',.93)';g.fillRect(x+k,y+i,w-2*k,1)}
  g.fillStyle=LTC.gold;g.fillRect(x+c,y,w-2*c,1);g.fillRect(x+c,y+h-1,w-2*c,1);g.fillRect(x,y+c,1,h-2*c);g.fillRect(x+w-1,y+c,1,h-2*c);
  for(let i=1;i<c;i++){g.fillRect(x+c-i,y+i,1,1);g.fillRect(x+w-1-c+i,y+i,1,1);g.fillRect(x+c-i,y+h-1-i,1,1);g.fillRect(x+w-1-c+i,y+h-1-i,1,1)}
  g.fillStyle=LTC.glass;g.fillRect(x+c+1,y+1,w-2*c-2,1);g.fillRect(x+1,y+c+1,1,h-2*c-2);
  if(ticks!==false&&w>40){for(let tx=x+8,n=0;tx<x+w-8;tx+=5,n++){g.fillStyle=n%6===0?'#7a5c30':LTC.dkgold;g.fillRect(tx,y+h-(n%6===0?4:3),1,n%6===0?3:2)}}
  // a gold diamond at each end of the head rail
  for(const dx of[c+1,w-c-2]){g.fillStyle=LTC.gold2;g.fillRect(x+dx,y-1,1,3);g.fillRect(x+dx-1,y,3,1)}}
function ltPlate(g,x,y,s){const w=s.length*LTF.w+12;ltWin(g,x,y,w,15,false);ltText(g,s,x+6,y+2,LTC.name,LTC.shade);return w}
function ltHourglass(g,x,y,t){const ph=t%2,flip=ph>1.6,k=Math.min(1,ph/1.6),G=LTC.gold2,S='#d8b878';g.fillStyle=LTC.gold;g.fillRect(x,y,7,1);g.fillRect(x,y+8,7,1);
  g.fillStyle='#6a5a78';for(const[r,a,b]of[[1,1,5],[2,1,5],[3,2,3],[4,3,1],[5,2,3],[6,1,5],[7,1,5]])g.fillRect(x+a,y+r,b,1);
  if(flip)return;const top=Math.round((1-k)*3),bot=Math.round(k*3);g.fillStyle=S;for(let i=0;i<top;i++)g.fillRect(x+1+(i===2?1:0),y+3-i+0,5-(i===2?2:0),1);
  for(let i=0;i<bot;i++)g.fillRect(x+1,y+7-i,5,1);if(k<1)g.fillRect(x+3,y+4,1,2)}
function ltHand(g,x,y,c){g.fillStyle=c;g.fillRect(x,y+2,5,1);g.fillRect(x+4,y+1,1,3);g.fillRect(x+5,y+2,1,1);g.fillRect(x-1,y+1,1,3)}
function ltPortraitRing(g,cx,cy,r){g.fillStyle=LTC.edge;g.beginPath();g.arc(cx,cy,r+2,0,6.283);g.fill();
  const gl=g.createRadialGradient(cx,cy-3,1,cx,cy,r);gl.addColorStop(0,'#6a3a6a');gl.addColorStop(.55,'#2e1636');gl.addColorStop(1,'#120a1a');g.fillStyle=gl;g.beginPath();g.arc(cx,cy,r,0,6.283);g.fill();
  const pt=PX.sov&&PX.sov.port;if(pt){g.save();g.beginPath();g.arc(cx,cy,r-1,0,6.283);g.clip();const s=Math.min(1,(r*2)/Math.max(pt.width,pt.height));
    g.drawImage(pt,Math.round(cx-pt.width*s/2),Math.round(cy-pt.height*s/2+2),Math.round(pt.width*s),Math.round(pt.height*s));g.restore()}
  ltRing(g,cx,cy,r,LTC.gold);ltRing(g,cx,cy,r+1,LTC.dkgold);for(let i=0;i<12;i++){const a=i/12*6.283;ltPx(g,cx+Math.cos(a)*(r+2),cy+Math.sin(a)*(r+2),i%3?LTC.dkgold:LTC.gold2)}}
function ltUI(g){const W=LST.W,H=LST.H,t=LST.t,oy=ltO()[1],b=LST.box;
  // ???'s words: low and centred, the speaker's face in a clock ring breaking the frame
  if(b){const bw=Math.min(W-12,330),bx=Math.round(W/2-bw/2),n=Math.max(14,Math.floor((bw-62)/LTF.w)),lines=ltWrap(b.text,n),bh=Math.max(46,18+13*lines.length),by=H-bh-8;
    ltWin(g,bx+12,by,bw-12,bh);ltPortraitRing(g,bx+24,by+Math.round(bh/2),21);ltPlate(g,bx+52,by-8,b.who);let left=Math.floor(b.shown);
    lines.forEach((l,i)=>{const s=l.slice(0,Math.max(0,left));left-=l.length+1;ltText(g,s,bx+54,by+11+13*i,LTC.text,LTC.shade)});
    if(b.done)ltHourglass(g,bx+bw-14,by+bh-15,t)}
  if(LST.battle&&!LST.black&&!b){const bt=Math.min(1,(t-LST.battleT)/.5),wy=Math.round(H-58+(1-bt)*62);
    // the turn order: the shape of the curse
    ltOrder(g,bt);
    const nar=ltNarrow(),px=nar?4:Math.min(W-8-196,Math.max(120,Math.floor(W*.36))),my=nar?wy-48:wy,mw=nar?Math.min(W-8,150):px-6,mh=nar?44:54;ltWin(g,px,wy,W-4-px,54);
    LST.party.forEach((p,i)=>{const y=wy+4+i*12,on=LST.active===p,col=p.dead?LTC.dim:on?LTC.hot:LTC.text;ltText(g,p.name,px+9,y,col,LTC.shade);
      const hp=p.dead&&LST.stone&&LST.t-LST.stone>1.6?'STILL':ltFmt(p.hp)+'/'+ltFmt(p.max);ltText(g,hp,W-4-9-hp.length*LTF.w,y,p.dead&&LST.stone?'#9a9aa8':LTC.text,LTC.shade)});
    // the enemy, unnamed
    if(!LST.menu&&!nar){ltWin(g,4,wy,px-6,54);ltText(g,'???',13,wy+5,LTC.name,LTC.shade)}
    const m=LST.menu;if(m){const w=mw,rx=13,ry=my+5;ltWin(g,4,my,w,mh);m.rect=[4,ry,w];
      m.p.cmds.forEach(([nm,mp],i)=>{const y=ry+i*12,big=m.p.hero&&i===2,c=m.dead?LTC.dim:big?LTC.hot:i===m.i?'#fff6e4':LTC.text;ltText(g,nm,rx+9,y,c,LTC.shade);if(mp&&!m.dead){const s=String(mp);ltText(g,s,4+w-9-s.length*LTF.w,y,LTC.mp,LTC.shade)}});
      if(!m.dead||Math.floor(t*3)%2){ltHand(g,rx,ry+m.i*12+2+(m.dead?0:Math.round(Math.sin(t*6)*.6)),m.dead?LTC.dim:LTC.gold2)}}}
  // system messages: a band across the dark, hung between two gold rules
  const s=LST.sys;if(s){const lines=ltWrap(s.t,Math.floor((W-24)/LTF.w)),tw=Math.max(...lines.map(l=>l.length))*LTF.w,h=lines.length*12+(s.big?12:6),
    y=s.small?Math.round(LST.battle?Math.max(30,oy+14):oy+60):Math.round(oy+84),bw=s.big?W:tw+56,x=Math.round(W/2-bw/2);
    for(let i=0;i<h;i++){g.fillStyle='rgba(8,4,12,'+(s.big?.78:.7)+')';g.fillRect(x,y+i,bw,1)}
    for(const ry of[y-1,y+h]){for(let xx=0;xx<bw;xx++){const d=Math.abs(xx-bw/2)/(bw/2),a=Math.max(0,1-d*d);if(a<=0)continue;g.globalAlpha=a;g.fillStyle=LTC.gold;g.fillRect(x+xx,ry,1,1)}g.globalAlpha=1;
      g.fillStyle=LTC.gold2;g.fillRect(Math.round(W/2),ry-1,1,3);g.fillRect(Math.round(W/2)-1,ry,3,1)}
    lines.forEach((l,i)=>ltText(g,l,Math.round(W/2-l.length*LTF.w/2),y+(s.big?6:3)+i*12,s.big?'#f4dcd4':LTC.text,LTC.shade))}
  if(LST.seen&&!LST.battle&&t>1.5&&!b)ltText(g,'esc skip',W-62,H-14,LTC.dim)}
function ltOrder(g,bt){const W=LST.W,n=7,iw=17,w=42+n*iw,x=W-4-w,y=Math.round(Math.max(5,ltO()[1]-28)-(1-bt)*30);ltWin(g,x,y,w,23,false);ltText(g,'NEXT',x+7,y+5,LTC.name,LTC.shade);
  for(let i=0;i<n;i++){const who=LST.order[LST.pos+i];if(!who)continue;const ix=x+38+i*iw,iy=y+4,rv=LST.revoked.find(r=>r.i===LST.pos+i);
    g.fillStyle=i===0?LTC.gold2:LTC.glass;g.fillRect(ix,iy,15,15);g.fillStyle='#0a0610';g.fillRect(ix+1,iy+1,13,13);
    const img=ltIcon(who);let dy=0,al=1;if(rv){const k=LST.t-rv.t0;dy=Math.max(0,k-.25)*40;al=Math.max(0,1-Math.max(0,k-.25)*2)}
    if(img){g.globalAlpha=al;g.drawImage(img,ix+1,iy+1+Math.round(dy));g.globalAlpha=1}
    if(rv&&LST.t-rv.t0<.5){g.fillStyle='#ff3a3a';for(let j=0;j<13;j++){g.fillRect(ix+1+j,iy+1+j,1,1);g.fillRect(ix+13-j,iy+1+j,1,1)}}}}
function ltIcon(who){const key='ic_'+who;if(LST[key])return LST[key];const px=who==='sov'?'sov':LST.party.find(p=>p.id===who).px,C=PX[px];if(!C)return null;
  const pt=C.port,c=document.createElement('canvas');c.width=c.height=13;const q=c.getContext('2d');q.imageSmoothingEnabled=false;const s=Math.min(13/pt.width,13/pt.height);
  q.drawImage(pt,Math.round(6.5-pt.width*s/2),Math.round(6.5-pt.height*s/2),Math.round(pt.width*s),Math.round(pt.height*s));return LST[key]=c}
// the title, alone in the dark
function ltTitle(g){const W=LST.W,H=LST.H,k=LST.t-LST.title,a=k<2.2?k/2.2:k<5?1:Math.max(0,1-(k-5)/1.1),s='BEFORE THE END';
  if(a<=0)return;const big=document.createElement('canvas');big.width=s.length*LTF.w+2;big.height=LTF.h+2;const q=big.getContext('2d');ltText(q,s,1,1,'#e8e0d0','#3a2a1a');
  const sc=Math.max(1,Math.min(3,Math.floor(W/(big.width*1.6))));g.globalAlpha=a;g.imageSmoothingEnabled=false;g.drawImage(big,Math.round(W/2-big.width*sc/2),Math.round(H/2-big.height*sc/2),big.width*sc,big.height*sc);g.globalAlpha=1}

// ---------- sound: a low drone, a clock, and then nothing ----------
function ltAudioStart(){if(!AC||muted)return;const now=AC.currentTime,out=AC.createGain();out.gain.setValueAtTime(0,now);out.gain.linearRampToValueAtTime(.32,now+4);
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;lp.connect(out);out.connect(sfxBus||master);const oss=[];
  for(const[f,ty,v]of[[55,'sawtooth',.18],[55.4,'sawtooth',.16],[82.4,'triangle',.2],[110.2,'sine',.08],[164.8,'sine',.04]]){const o=AC.createOscillator(),gg=AC.createGain();o.type=ty;o.frequency.value=f;gg.gain.value=v;o.connect(gg);gg.connect(lp);o.start(now);oss.push(o)}
  const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.07;lg.gain.value=140;lfo.connect(lg);lg.connect(lp.frequency);lfo.start(now);oss.push(lfo);LST.drone={out,oss}}
function ltAudioStop(fade){const d=LST.drone;if(!d||!AC)return;LST.drone=null;const now=AC.currentTime,f=fade||.05;d.out.gain.cancelScheduledValues(now);d.out.gain.setValueAtTime(d.out.gain.value,now);d.out.gain.linearRampToValueAtTime(0,now+f);for(const o of d.oss)o.stop(now+f+.05)}
function ltSfx(k){if(!AC||muted)return;switch(k){
  case'tick':noise(.03,.16,7000);tone(2200,.015,'square',.02);break;
  case'tock':noise(.04,.2,3500);tone(1500,.02,'square',.025);break;
  case'type':tone(240+Math.random()*30,.03,'triangle',.025);break;
  case'next':tone(520,.05,'square',.03);break;
  case'cur':tone(880,.03,'square',.04);break;
  case'ok':tone(660,.05,'square',.05);tone(990,.06,'square',.04,0,.05);break;
  case'start':noise(.6,.3,900);tone(110,.8,'sawtooth',.12,55);break;
  case'swing':noise(.12,.22,5000);break;
  case'hit':noise(.1,.3,2500);tone(200,.1,'square',.08,90);break;
  case'cast':tone(440,.4,'triangle',.08,1320);tone(660,.5,'sine',.05,1760,.05);break;
  case'boom':noise(.5,.4,1200);tone(70,.6,'sine',.35,35);break;
  case'haste':for(let i=0;i<5;i++)tone(880+i*220,.08,'square',.04,0,i*.05);break;
  case'charge':tone(220,.5,'sawtooth',.08,880);noise(.4,.12,3000);break;
  case'freeze':noise(.06,.3,8000);tone(1760,1.2,'sine',.1,1740);tone(40,1.4,'sine',.3,30);break;
  case'strike':tone(90,.4,'square',.16,40);noise(.25,.3,3000);break;
  case'thud':tone(48,1.2,'sine',.4,28);break;
  case'deny':tone(110,.25,'square',.1,90);tone(104,.25,'square',.08,85,.06);break;
  case'line':tone(1318,2,'sine',.06,1312);tone(659,2.2,'sine',.05);break;
  case'stone':noise(2.8,.22,500);tone(60,2.6,'sawtooth',.06,40);break}}
