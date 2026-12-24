// ================= His Majesty resumes (C03.3) =================
// The Wake-Petal on the king's stone hand, and what he does with the rest of the word.
// flags.hm: 1 he is awake and Nell has him by the elbow (the hall scene is still to play) · 2 he has gone down the hill to walk the watch.
// Old saves where he is awake and flags.hm was never set count as done; there he stays in the plaza.
const HMS={st:0,cam:null,page:null};
const hmWalks=()=>!!flags&&flags.hm===2&&!flags.hour_home;
const hmDone=()=>!!flags.grub_awake&&flags.hm!==1;
const hmThen=(t,f)=>{const m=npcs;later(t,()=>{if(cutscene==='hm'&&npcs===m&&state==='play')f()})};
const hmN=id=>npcs.find(n=>n.id===id&&!n.gone);
const hmCam=()=>HMS.cam&&cur&&cur.id==='town'?HMS.cam:null;
const hmSay=(lines,fn)=>story(lines,()=>{cutscene='hm';fn&&fn()});
const hmDeskV=()=>!flags?0:flags.hm===2?5:0;
function hmDesk(v){const p=props.find(q=>q.kind==='hmdesk');if(p&&p.m3o.v!==v)rwLook(p,v)}
function hmFade(fn,id){if(id)pxWant(pxNeeds(id));fadeT=1;fadeFn=()=>{fn();cutscene='hm';const b=$('big');if(b)b.style.display='none'}}

// ---------- the plaza ----------
function hmWake(){const k=hmN('grub');flags.grub_awake=1;flags.hm=1;HMS.st=0;cutscene='hm';travel=null;hideInfo();
  if(k){burst(wx(k),wy(k)-10,'#f8cad6',50,140,-20);burst(wx(k),wy(k)-10,'#ccc',30,100);ring(wx(k),wy(k),'#f8cad6',40,3)}SFX.level();shake(5);flash('#fff',.4);
  hmThen(1.4,()=>hmSay([['grub','...ip.']],()=>{
    // he looks round at everybody
    [.25,.8,1.35].forEach((d,i)=>hmThen(d,()=>{const g=hmN('grub');if(g)g.face=i%2?1:-1}));
    hmThen(1.9,()=>hmSay([['narr','The whole plaza is waiting for the rest of the word.'],['narr','He reaches into his coat for the other thirty-nine minutes.']],()=>{
      const g=hmN('grub'),s=MAPS.town.spawns.hall,e=placeNpc(NPCS.find(q=>q.id==='nellout'));if(g)swing(g,g.face,0,0,3);
      const to=g?[[g.x+1,g.y],[g.x-1,g.y],[g.x,g.y+1]].find(([x,y])=>!solid(x,y)&&!heroAt(x,y)&&!npcAt(x,y))||[g.x+1,g.y]:[s[0],s[1]+1];
      e.x=e.rx=s[0];e.y=e.ry=s[1];SFX.step('wood',0);
      sfGo('nellout',gnPath([e.x,e.y],to).slice(1),4.2,()=>{if(g)swing(e,g.x-e.x,g.y-e.y,2,3);
        hmThen(.5,()=>hmSay([['narr','Nell takes him gently by the elbow.']],()=>hmFade(()=>{loadMap('hall','start');autoSave()},'hall')))})}))}))}

// ---------- the hall: the permit, the names, the lantern ----------
function hmHall(){if(cur.id!=='hall'||flags.hm!==1||HMS.st)return;HMS.st=1;cutscene='hm';travel=null;hideInfo();
  const k=hmN('grubhall')||placeNpc(NPCS.find(q=>q.id==='grubhall')),n=hmN('nettle');k.x=k.rx=6;k.y=k.ry=3;k.face=-1;if(n){n.x=n.rx=4;n.y=n.ry=3;n.face=1}hmDesk(1);
  const at=[7,4];sfGo('hero',P.x===at[0]&&P.y===at[1]?[]:gnPath([P.x,P.y],at).slice(1),4.4,()=>{turnTo(P,-1,-1);
    hmThen(.4,()=>hmSay([['narr','The permit. Tess kept a copy.'],['grub','That is Our thumb. We signed it.'],['grub','Verek asked to borrow the stone for one circuit. To relieve the night patrol at the keep.'],['grub','There was a patrol. We know several of their children.']],()=>{
      swing(k,-1,0,2,3);noise(.14,.08,2600);noise(.1,.06,1800,.12);hmDesk(2);
      hmThen(.6,()=>{hmPage(1);hmSay([['narr','He turns the page over. He wrote their names on the back.']],()=>{hmPage(0);
        if(n)swing(n,1,0,2,3);tone(180,.08,'triangle',.08,120);noise(.07,.07,500);hmDesk(3);
        hmThen(.9,()=>{swing(k,-1,0,2,3);tone(1500,.05,'triangle',.05,2100);tone(2100,.09,'sine',.035,2100,.07);hmDesk(4);
          hmThen(.7,()=>hmSay([['narr','Nell puts a lantern on the desk. The king fits the pear tag to it.']],()=>hmFade(hmDoor,'town')))})})})}))})}

// ---------- down the hill: one step toward his own door ----------
function hmDoor(){HMS.st=2;HMS.cam={rx:WKPATH[WKDOOR][0],ry:WKPATH[WKDOOR][1]};flags.wi=WKDOOR-1;loadMap('town','hall');cutscene='hm';
  camX=HMS.cam.rx*TW+12;camY=HMS.cam.ry*TH+6;const w=hmN('watchman');
  if(!w){hmFade(hmBack,'hall');return}
  const[dx,dy]=WKPATH[WKDOOR],b=WKPATH[WKDOOR-1];w.x=w.rx=b[0];w.y=w.ry=b[1];
  hmThen(.9,()=>sfGo('watchman',[[dx,dy]],2.6,()=>{flags.wi=WKDOOR;swing(w,0,-1,0,3);
    hmThen(.7,()=>{HMS.lean={n:w,a:0,to:.45,s:2.2};SFX.step('stone',0);
      hmThen(1.1,()=>hmSay([['narr','Down the hill, a man takes one step toward his own front door.']],()=>{
        // the lantern takes him on
        tone(520,.5,'sine',.05,300);noise(.2,.07,900);shake(2);const l=WK.lamp;if(l)burst(l.x,l.y,'#ffd98a',14,50,20,1,.6);HMS.lean.to=0;HMS.lean.s=16;
        hmThen(.22,()=>{HMS.lean=null;const nx=WKPATH[WKDOOR+1];sfGo('watchman',[nx],5.2,()=>{flags.wi=WKDOOR+1;
          hmThen(.7,()=>hmSay([['narr','The lantern drags him back.']],()=>hmFade(hmBack,'hall')))})})}))})}))}
// he leans toward the door without leaving his square
function hmFrame(dt){const L=HMS.lean;if(!L)return;if(!npcs.includes(L.n)){HMS.lean=null;return}L.a+=(L.to-L.a)*Math.min(1,dt*L.s);L.n.ry=L.n.y-L.a;L.n._fy=-1}

// ---------- the hall again: the sash ----------
function hmBack(){HMS.st=3;HMS.cam=null;loadMap('hall','start');cutscene='hm';P.x=P.rx=7;P.y=P.ry=4;fov();camY=4*TH;
  const k=hmN('grubhall')||placeNpc(NPCS.find(q=>q.id==='grubhall')),n=hmN('nettle');k.x=k.rx=6;k.y=k.ry=3;k.face=-1;if(n){n.x=n.rx=4;n.y=n.ry=3;n.face=1}hmDesk(4);turnTo(P,-1,-1);
  hmThen(.9,()=>{swing(k,-1,0,2,3);noise(.18,.05,1200);hmDesk(5);
    hmThen(.7,()=>hmSay([['narr','The king takes off his sash.']],()=>{
      sfGo('grubhall',[[6,4],[6,8],[7,9],[7,10]],3.4,()=>{k.gone=1;SFX.step('wood',1);noise(.16,.1,300);
        hmSay([['narr','He starts down the hill on foot.'],['nettle','The stone is at Mudgrin\'s keep. East, past the toll gate.'],['nettle','Take this. He never could use it.']],hmEnd)})}))})}
function hmEnd(){const g=gearPick('w',2);inv.gear.push(g);log('Nell gives you the '+GEAR[g].n+'.','#9cf');toast('GIVEN',GEAR[g].n,'gold',4);shareXP(30);
  flags.hm=2;HMS.st=0;cutscene=null;const n=hmN('nettle');if(n)n.face=1;questTick();renderQuestHud();hud();autoSave()}

// ---------- the back of the page ----------
function hmPage(on){if(HMS.page){HMS.page.remove();HMS.page=null}if(!on)return;const d=document.createElement('div');d.id='hmpage';
  d.style.cssText='position:fixed;left:67%;top:12%;transform:translateX(-50%) rotate(2.5deg);z-index:40;width:min(240px,44vw);padding:14px 20px 16px;background:linear-gradient(170deg,#f1e6c8,#e2d2a6 70%,#d2bf8e);color:#3a2a1c;'+
   'font-family:var(--serif);font-style:italic;font-size:clamp(12px,2.6vh,18px);line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.6),inset 0 0 26px rgba(120,90,40,.35);border-radius:2px;pointer-events:none;opacity:0;transition:opacity .35s';
  d.innerHTML=['Burr','Sedge','Tansy','Marrow','Nib, and Nib\'s sister','<span style="opacity:.75">the small one (ask Bramble)</span>'].map((t,i)=>'<div style="margin-left:'+[0,6,2,9,3,12][i]+'px;transform:rotate('+[-.8,.6,-.3,1,-.5,.4][i]+'deg)">'+t+'</div>').join('')+
   '<div style="position:absolute;right:14px;bottom:8px;width:26px;height:20px;border-radius:50%;background:radial-gradient(#8a2a1e99,#8a2a1e22 70%,transparent);transform:rotate(20deg)"></div>';
  document.body.appendChild(d);HMS.page=d;requestAnimationFrame(()=>d.style.opacity=1)}

// ---------- who is where ----------
PX_NPC.grubhall='grub';
NPCS.push({id:'grubhall',name:'King Grubnose',map:'hall',x:6,y:3,still:1,when:()=>false,spr:()=>S.king,talk(){return{start:'a',a:{t:'...'}}}});
{const g=NPCS.find(q=>q.id==='grub'),t0=g.talk,N=()=>WKPATH.length;
 g.at=()=>hmWalks()?WKPATH[(((flags.wi||0)-1)%N()+N())%N()]:[g.x,g.y];
 g.when=()=>!(flags.hm===1&&HMS.st);
 g.talk=function(o){
  if(!flags.grub_awake){if(!flags.wakepetal)return t0.call(this,o);
   return{start:'a',a:{who:'narr',t:'King Grubnose, Still. The Wake-Petal in your pocket has started to glow.',o:[['Use the Wake-Petal','w'],['Not yet',null]]},
    w:{who:'narr',t:'You lay the petal on his stone hand. It melts like snow on a warm stove.',o:[['Continue',()=>{hmWake();return null}]]}}}
  if(flags.hm===1)return{start:'a',a:{who:'narr',t:'Nell has him by the elbow.',o:[['Continue',()=>{goMap('hall','start');return null}]]}};
  if(!flags.hourstone)return{start:'a',a:{t:hmWalks()?pick(['We signed for one circuit. We can walk one.','He goes round. We go round. It is company.','Bring Our stone home, and this man can knock on his own door.','Nineteen. He counts them aloud. We have stopped correcting him.']):
    pick(['Verek is east, at the keep. Mind that glove.','We have been Still for three days and We are STARVING. Has anyone seen Our turnip?','Our people are still going grey. Hurry. But sleep first.'])}};
  return t0.call(this,o)}}
// he walks the round one step behind the watchman
{const f=wkWalk;wkWalk=function(){const w=wkNpc('watchman'),k=hmWalks()&&cur.id==='town'?wkNpc('grub'):null;if(!w||!k)return f();
  const ox=w.x,oy=w.y,N=WKPATH.length,nx=WKPATH[((flags.wi||0)+1)%N],kx=k.x,ky=k.y,sw=kx===nx[0]&&ky===nx[1];if(sw){k.x=-9;k.y=-9}
  f();
  if(w.x!==ox||w.y!==oy){const o=npcAt(ox,oy);if(!heroAt(ox,oy)&&(!o||o===k)){k.x=kx;k.y=ky;wkMove(k,ox,oy)}else if(sw){const a=freeNear(w.x,w.y)||[kx,ky];k.x=a[0];k.y=a[1]}else{k.x=kx;k.y=ky}}
  else{k.x=kx;k.y=ky}}}
{const M=MAPS.hall,ol=M.onLoad;M.onLoad=function(){mwPlace('hmdesk',5,3,{v:flags&&flags.hm===1&&HMS.st===3?4:hmDeskV()});ol&&ol.call(this);if(flags&&state!=='title'&&flags.hm===1&&!HMS.st)later(.7,hmHall)}}
{const f=loadMap;loadMap=function(...a){HMS.lean=null;if(cutscene==='hm'&&!HMS.st&&flags&&flags.hm!==1)cutscene=null;hmPage(0);return f.apply(this,a)}}

// ---------- Nell's desk ----------
{const t0=p3Textures;p3Textures=function(){t0();const P=b3Paint;
 // the permit: a ruled form, a seal, and a thumb in red wax at the bottom
 b3Tex('hm_page0',P(16,16,731,({F,P:p,R})=>{F(0,0,16,16,'#eadfc0');for(let i=0;i<24;i++)p(R()*16|0,R()*16|0,'#dccfa8');F(0,0,16,1,'#c8b88c');F(0,15,16,1,'#b8a67a');for(const y of[3,5,7,9])F(2,y,9+(y%4),1,'#5a4a38');F(2,1,6,1,'#3a2c20');F(11,11,3,3,'#a8281c');p(12,12,'#d8584a');p(13,11,'#7a1810');F(2,12,5,1,'#5a4a38')}));
 // the back: six lines in a hand that leans
 b3Tex('hm_page1',P(16,16,732,({F,P:p,R})=>{F(0,0,16,16,'#e4d8b6');for(let i=0;i<24;i++)p(R()*16|0,R()*16|0,'#d4c69c');F(0,0,16,1,'#c8b88c');F(0,15,16,1,'#b8a67a');[[2,2,5],[3,4,6],[2,6,5],[4,8,7],[2,10,10],[5,12,8]].forEach(([x,y,w])=>{for(let i=0;i<w;i++)if(R()<.82)p(x+i,y+(R()<.2?1:0),'#3a2a44')})}));
 b3Tex('hm_ledger',P(16,16,733,({F,P:p,R})=>{F(0,0,16,16,'#5a2a26');for(let i=0;i<30;i++)p(R()*16|0,R()*16|0,R()<.5?'#4c221e':'#6a342e');F(0,0,16,2,'#3a1814');F(6,5,5,4,'#c8a44a');F(7,6,3,2,'#5a2a26');F(0,13,16,3,'#e0d4b4');F(0,14,16,1,'#b8a880')}));
 b3Tex('hm_sash',P(16,16,734,({F,P:p,R})=>{F(0,0,16,16,'#6a3a8a');for(let i=0;i<40;i++)p(R()*16|0,R()*16|0,R()<.5?'#5a2e78':'#7a4a9c');F(0,0,16,2,'#d8b04a');F(0,14,16,2,'#d8b04a');F(0,1,16,1,'#a8842e');for(let x=2;x<16;x+=5){p(x,7,'#d8b04a');p(x+1,8,'#d8b04a')}}));
 b3Tex('hm_glass',P(8,8,735,({F,P:p})=>{F(0,0,8,8,'#27323a');F(1,1,2,5,'#3e4e58');p(5,2,'#4a5c66');F(0,0,8,1,'#1a2228')}));};
 Object.assign(B3MAT,{hm_page0:8,hm_page1:8,hm_ledger:8,hm_sash:8,hm_glass:1})}
ktMore({hmdesk:{n:'Nell\'s desk',g:'Indoors',big:1,vs:6,f(M,{x,z,v}){const c=z-12;M.ref=[x,20,c-30];M.vx=[[x-18,34,c-8],[x+18,0,c+9]];
  klegs(M,'wood',x,c,14,5,14,2.2);b3Box(M,'woodL',x-17,x+17,14,16,c-8,c+8,{});b3Box(M,'wood',x-15,x+15,9,10.4,c-5,c+5,{});
  // pigeon-holes along the back, most of them full
  b3Box(M,'wood',x-17,x+17,16,25,c-8,c-4,{});for(let i=0;i<5;i++){const a=x-14+i*7;p3Q(M,i%3===1?'wood':'hm_page0',[a-2.6,17,c-3.9],[a+2.6,17,c-3.9],[a+2.6,23.4,c-3.9],[a-2.6,23.4,c-3.9],{ref:[a,20,c-20],sh:i%3===1?.35:.85})}
  // the register, the ink, a candle end
  b3Box(M,'hm_ledger',x+4,x+15,16,18.4,c-2,c+6,{});p3Drum(M,'p_iron','p_iron',x-13,c+4,1.8,1.5,16,19);p3Beam(M,'k_gold',[x-13,19,c+4],[x-9.5,26,c+1],.7);
  p3Drum(M,'k_marble','k_marble',x+14,c-1,1.4,1.2,25,27.6);
  // the page
  if(v>=1){const t=v>=2?'hm_page1':'hm_page0',a=v>=2?.16:-.1,cs=Math.cos(a),sn=Math.sin(a),Q=(i,j)=>[x-5+i*cs*5-j*sn*6.5,16.15,c+2+i*sn*5+j*cs*6.5];p3Q(M,t,Q(-1,1),Q(1,1),Q(1,-1),Q(-1,-1),{ref:[x-5,0,c+2],sh:1.25})}
  // the relief lantern, and the pear tag on its ring
  if(v>=3){const lx=x+1,lz=c-6,lit=v>=4;kbx(M,'p_iron',lx,lz,6,6,25,26.2);kbx(M,lit?'winS':'hm_glass',lx,lz,4.6,4.6,26.2,32.6,{sh:lit?2.6:1});kbx(M,'p_iron',lx,lz,6.4,6.4,32.6,33.8);kbx(M,'p_iron',lx,lz,2.4,2.4,33.8,35.2);
    for(const s of[-1,1])p3Beam(M,'p_iron',[lx+s*2.6,33.8,lz],[lx,38.4,lz],.6);if(lit){kglow(M,lx,29.4,lz+2.6);kbx(M,'k_gold',lx+4.2,lz+1,2.2,.7,29.4,32.4);p3Beam(M,'k_gold',[lx+2,34,lz+1],[lx+4.2,32.4,lz+1],.5)}}
  // his sash, left over the corner
  if(v>=5){const a=x+9,b=x+16.6;p3Q(M,'hm_sash',[a,16.2,c+8.2],[b,16.2,c+8.2],[b,16.2,c-1],[a,16.2,c-1],{ref:[x,0,c],sh:1.1});p3Q(M,'hm_sash',[a,5,c+8.5],[b,3.4,c+8.5],[b,16.2,c+8.3],[a,16.2,c+8.3],{ref:[x,10,c-20],sh:.95});p3Q(M,'hm_sash',[b+.3,7,c+8],[b+.3,9,c+1],[b+.3,16.2,c-1],[b+.3,16.2,c+8.2],{ref:[x,10,c],sh:.8})}}}});
Object.assign(FL,{hmdesk:{n:'Nell\'s Desk',d:()=>flags.hm===2?'The relief lantern is lit, with the pear tag on its ring. Nobody can carry it yet. His sash is over the corner.':'The register, and everything Tumbledown has asked for in three days.',acts:[]}});
