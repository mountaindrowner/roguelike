// ---------- trees, rebuilt as rigs: a trunk that never moves and leaf clumps that do ----------
// The reference trees are built from big flat-bottomed domes, each with its own thin seam, stacked in tiers over a dark
// hollow full of limbs. Wind moves a clump at a time by a whole pixel, never a slice of rows, so outlines never tear.
// A rigged tree is a normal canvas (the tree at rest, for shadows, hit tests and colour sampling) with .rig on it.
const hx3=s=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];
const BAY4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16);
function tlay(W,H){return{W,H,d:new Uint8ClampedArray(W*H*4)}}
function tset(L,x,y,c){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=L.W||y>=L.H)return;const i=(y*L.W+x)*4;L.d[i]=c[0];L.d[i+1]=c[1];L.d[i+2]=c[2];L.d[i+3]=255}
function tA(L,x,y){return x<0||y<0||x>=L.W||y>=L.H?0:L.d[(y*L.W+x)*4+3]}
function tOutline(L,col){const W=L.W,H=L.H,s=new Uint8Array(W*H);for(let i=0;i<W*H;i++)s[i]=L.d[i*4+3]>20?1:0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(s[i])continue;if((x>0&&s[i-1])||(x<W-1&&s[i+1])||(y>0&&s[i-W])||(y<H-1&&s[i+W]))tset(L,x,y,col)}}
// a layer cropped to what was painted, with a mask so the wind can ask which clump a point belongs to
function tpart(L){let x0=L.W,y0=L.H,x1=-1,y1=-1;for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++)if(L.d[(y*L.W+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1,c=document.createElement('canvas');c.width=w;c.height=h;const id=c.getContext('2d').createImageData(w,h),m=new Uint8Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const si=((y+y0)*L.W+x+x0)*4,di=(y*w+x)*4;for(let k=0;k<4;k++)id.data[di+k]=L.d[si+k];m[y*w+x]=L.d[si+3]?1:0}
  c.getContext('2d').putImageData(id,0,0);return{c,x:x0,y:y0,w,h,m}}
function tcanvas(L){const c=document.createElement('canvas');c.width=L.W;c.height=L.H;const id=c.getContext('2d').createImageData(L.W,L.H);id.data.set(L.d);c.getContext('2d').putImageData(id,0,0);return c}

// one leaf dome: lumpy top, flattened belly, light from the upper left, a dark crease under the belly, flower speckle
function tpuff(L,o){const{cx,cy,rx,ry,fl=.62,nb=4,amp=.08,ramp,ol,seed=1,dim=0,stip=.16}=o,ph1=seed*1.7,ph2=seed*2.9,ryb=ry*fl;
  const x0=Math.floor(cx-rx*1.25)-1,x1=Math.ceil(cx+rx*1.25)+1,y0=Math.floor(cy-ry*1.25)-1,y1=Math.ceil(cy+ryb*1.25)+1,bw=x1-x0+1,bh=y1-y0+1,M=new Uint8Array(bw*bh);
  const ins=(x,y)=>{const dx=x+.5-cx,dy=y+.5-cy,a=Math.atan2(dy,dx),top=dy<ry*.15;const k=1+(top?amp*Math.sin(nb*a+ph1)+amp*.55*Math.sin((2*nb+1)*a+ph2):amp*.35*Math.sin((nb+1)*a+ph1));
    const xx=dx/rx,yy=dy/(dy>0?ryb:ry);return xx*xx+yy*yy<=k*k};
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)M[y*bw+x]=ins(x+x0,y+y0)?1:0;
  const m=(x,y)=>x<0||y<0||x>=bw||y>=bh?0:M[y*bw+x],cols=ramp.map(hx3).map(c=>c.map(v=>v*(1-dim))),oc=hx3(ol);
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){if(!M[y*bw+x])continue;const X=x+x0,Y=y+y0;
    if(!m(x-1,y)||!m(x+1,y)||!m(x,y-1)||!m(x,y+1)){tset(L,X,Y,oc);continue}
    const dx=X+.5-cx,dy=Y+.5-cy,nx=dx/rx,ny=dy/(dy>0?ryb:ry);let v=.6-.5*ny-.3*nx+(BAY4[(Y&3)*4+(X&3)]-.5)*.18;
    if(!m(x-1,y-2)||!m(x-2,y-1))v+=.22;
    let k=v>.95?4:v>.68?3:v>.42?2:v>.14?1:0;if(ny>.5)k=Math.min(k,1);if(!m(x,y+2))k=0;
    const hh=hash(X*7+seed*31,Y*13+seed);if(hh<stip)k=Math.max(0,Math.min(4,k+(k>=2?1:-1)));if(k===4&&hash(X*3+seed,Y*5)>.5)k=3;
    tset(L,X,Y,cols[k])}}
// a tapering limb: lit on the left, a groove now and then; called on the trunk layer or a twig layer
function tlimb(L,x0,y0,x1,y1,w0,w1,ramp,R,glint){const n=Math.max(2,Math.ceil(Math.hypot(x1-x0,y1-y0)*2));const cs=ramp.map(hx3);
  for(let i=0;i<=n;i++){const t=i/n,cx=x0+(x1-x0)*t,cy=y0+(y1-y0)*t,r=(w0+(w1-w0)*t)/2;
    for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy>r*r+.25)continue;
      const off=dx/Math.max(.6,r);let k=off<-.4?3:off<.25?2:1;if(r>1.4&&hash(x*5,y*3)<.1)k=0;if(glint&&k>=2&&hash(x*11,y*7)<glint)k=-1;
      tset(L,x,y,k<0?[232,106,42]:cs[k])}}}

// ---------- the rig ----------
const RIG_N=24;
function rigTree(W,H,trunk,olCol,parts,info){const tc=(tOutline(trunk,hx3(olCol)),tcanvas(trunk));const ps=[];for(const p of parts){const q=tpart(p.L);if(q)ps.push(Object.assign(q,{w:p.w,ph:p.ph,gph:p.gph}))}
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(tc,0,0);for(const p of ps)g.drawImage(p.c,p.x,p.y);
  c.rig={W,H,trunk:tc,parts:ps,poses:new Map()};if(info&&typeof TINFO!=='undefined')TINFO.set(c,Object.assign({w:W,h:H},info));return c}
// where a clump is at this step of the wind: a gust envelope crosses the tree left to right, and inside it the clump
// flicks a pixel back and forth, lifting a pixel at the far end of a swing like a branch springing up
function rigOff(p,s,l){if(!l)return[0,0];const th=6.2832*s/RIG_N,env=.5+.5*Math.sin(th+p.gph),v=Math.sin(3*th+p.ph);
  const dx=Math.round(l*p.w*env*v*1.2);return[dx,(l>=1&&p.w>.55&&env>.65&&v>.82)?-1:0]}
function rigSL(amp,ph){const l=Math.max(0,Math.min(2,Math.round(amp*wind()*.55)));return[((Math.floor(T*5+ph*3.8)%RIG_N)+RIG_N)%RIG_N,l]}
function rigPose(img,s,l){const r=img.rig;if(!l)return null;const k=s*3+l;let c=r.poses.get(k);if(c)return c;
  c=document.createElement('canvas');c.width=r.W+4;c.height=r.H+1;const g=c.getContext('2d');g.drawImage(r.trunk,2,1);
  for(const p of r.parts){const o=rigOff(p,s,l);g.drawImage(p.c,2+p.x+o[0],1+p.y+o[1])}r.poses.set(k,c);return c}
function rigBlit(img,cx,by,amp,ph){const[s,l]=rigSL(amp,ph),c=rigPose(img,s,l);if(!c){blit(img,cx,by);return}ctx.drawImage(c,Math.round(cx-img.width/2)-2,Math.round(by-img.height)-1)}
// which clump (if any) a point on the tree hangs from, and where that clump is now
function rigAccOff(img,ax,ay,s,l){const r=img.rig;if(!r||!l)return 0;for(let i=r.parts.length-1;i>=0;i--){const p=r.parts[i],x=ax-p.x,y=ay-p.y;if(x>=0&&y>=0&&x<p.w&&y<p.h&&p.m[y*p.w+x])return rigOff(p,s,l)[0]}return 0}

// ---------- the trees ----------
const TPAL={
  blossom:{ramp:['#a24e6c','#cc7a94','#e698b0','#f4b8c8','#fcdbe2'],ol:'#3a2027'},
  leaf:{ramp:['#2f4628','#4a663a','#68844c','#8ca462','#b6c888'],ol:'#18220f'},
  shade:{ramp:['#1c1824','#2a2434','#3a3346','#4e465c','#675e78'],ol:'#0c0a10'}};
const BARK={blossom:['#2e1c1e','#4a2e2c','#64403a','#86584a'],leaf:['#2e1e16','#4e3424','#6a4a30','#8a6440'],shade:['#2a1e24','#4a3434','#5e4440','#7a5a50']};
// a broad tree: short flared trunk, two or three limbs into a dark hollow, three tiers of domes over it
function domeTree(seed,w,h,kind,opt={}){const R=rng(seed*977+w*31+h),W=w+4,H=h+2,cx=W/2,pal=TPAL[kind],bark=BARK[kind];
  const trunk=tlay(W,H),cb=Math.round(h*(opt.cb||.64)),tw=opt.tw||Math.max(4,Math.round(w/11)),base=H-2;
  // the hollow under the crown
  const hol=hx3(opt.hollow||'#22141a');for(let y=cb-9;y<=cb+2;y++)for(let x=0;x<W;x++){const dx=(x+.5-cx)/(w*.27),dy=(y+.5-(cb-4))/5.5;if(dx*dx+dy*dy<=1)tset(trunk,x,y,hol)}
  // roots, trunk, limbs
  const lean=(R()-.5)*3;tlimb(trunk,cx-tw*.2,base,cx+lean,cb-2,tw,tw*.8,bark,R);
  for(const sd of[-1,1]){tlimb(trunk,cx+sd*tw*.3,base-3,cx+sd*(tw*.5+3+R()*2),base,2.4,1.2,bark,R)}tlimb(trunk,cx+.5,base-2,cx+1+(R()-.5)*3,base+.5,2,1,bark,R);
  const nl=opt.limbs||(w>50?3:2);for(let i=0;i<nl;i++){const t=nl===1?0:i/(nl-1)-.5,ex=cx+lean+t*w*.5+(R()-.5)*4,ey=cb-6-R()*5;tlimb(trunk,cx+lean,cb,ex,ey,tw*.7,1.6,bark,R);
    if(R()<.7)tlimb(trunk,(cx+lean+ex)/2,cb-3,ex+(t<0?-4:4),ey-3,1.6,1,bark,R)}
  // the domes: back tier first, front tier last; the back tier a shade darker. Domes overlap into one mass,
  // and never cross the canvas edge (a clipped dome reads as a pancake)
  const parts=[],tiers=opt.tiers||[[.46,2+R(),.22],[.84,3.4+R()*1.4,.2],[.62,2.5+R()*1.4,.18]],top=opt.top||2,rnd=opt.round||.82;
  tiers.forEach(([span,nf,rr],ti)=>{const n=Math.max(1,Math.round(nf)),sp=w*span;
    for(let i=0;i<n;i++){const t=n===1?0:i/(n-1)-.5;let x=cx+t*sp+(R()-.5)*w*.08,rx=w*rr*(.88+R()*.26);rx=Math.min(rx,(x-1.5)/1.18,(W-2.5-x)/1.18);if(rx<w*rr*.7){x=Math.max(cx-sp/2,Math.min(cx+sp/2,x));rx=w*rr*.7;x=Math.max(rx*1.18+1.5,Math.min(W-2.5-rx*1.18,x))}
      const ry=rx*rnd,fl=opt.fl||.7;let y=ti===0?top+ry*1.15+R()*2:ti===1?top+(cb-top)*.6+(R()-.5)*3:cb-ry*fl*.6+Math.abs(t)*3;y=Math.max(y,top+ry*1.15);
      const L=tlay(W,H);tpuff(L,{cx:x,cy:y,rx,ry,fl,nb:3+((R()*3)|0),amp:opt.amp||.08,ramp:pal.ramp,ol:pal.ol,seed:(seed*13+ti*7+i)|0,dim:(ti===0?.08:0)+R()*.07,stip:opt.stip||.16});
      parts.push({L,w:[1,.8,.5][ti],ph:x*.21+R()*1.2,gph:-x*.09})}});
  return rigTree(W,H,trunk,opt.trunkOl||'#1c1410',parts,{tc:Math.round(cx),hw:Math.round(tw/2),tt:cb})}
const blossomTree=(seed,w,h)=>domeTree(seed,w,h,'blossom');
const leafTree=(seed,w,h)=>domeTree(seed,w,h,'leaf',{round:.84,fl:.72,amp:.07,stip:.12,cb:.6,tiers:[[.4,2,.25],[.7,2+((seed*7)%2),.23],[.4,1+((seed*3)%2),.21]]});
const shadeTree=(seed,w,h)=>domeTree(seed,w,h,'shade',{round:.82,fl:.75,amp:.14,stip:.1,cb:.58,hollow:'#100c14',tiers:[[.46,2,.24],[.8,3,.21],[.55,2,.19]]});
// a snow pine: drooping ragged tiers, each with a thick cap of snow and a blue shadow under it, on a stout flared trunk
function snowPine(seed,w,h){const R=rng(seed*131+h),W=w+4,H=h+2,X=W/2,trunk=tlay(W,H),bark=['#2a1c16','#4a3020','#64422a','#82583a'],base=H-2;
  tlimb(trunk,X,base,X,base-10,5,4,bark,R);for(const sd of[-1,1])tlimb(trunk,X+sd*1.5,base-2,X+sd*4.5,base,2.2,1,bark,R);
  const G=['#16302f','#21423e','#2e5a52','#41756a','#5e9284'].map(hx3),SN=['#9fb2c4','#c9d8e4','#e6eef5','#fbfdff'].map(hx3),ol=hx3('#0f1e1e');
  const n=Math.max(4,Math.floor((h-8)/8)),parts=[];
  for(let t=n-1;t>=0;t--){const L=tlay(W,H),top=2+t*((h-17)/n),th=10+t*1.6,hb=Math.min(w/2-1.5,4+t*(w/2-4)/Math.max(1,n-1)+(R()-.5)*1.5),bot=top+th,Xt=X+(R()-.5)*1.6;
    // concave flanks that flare into a skirt; the hem droops toward the ends and breaks into hanging tips
    const hw=y=>Math.max(.5,hb*Math.pow(Math.max(0,(y-top)/th),1.25));
    for(let y=Math.floor(top);y<bot+3;y++){const half=hw(Math.min(y,bot));for(let x=Math.floor(Xt-half-1);x<=Math.ceil(Xt+half);x++){const u=(x+.5-Xt)/Math.max(1,half);if(Math.abs(u)>1)continue;
      const tip=(Math.floor(x+t*2+seed)%3===0)?1:0,hem=bot-2+2*u*u+tip;if(y>hem)continue;
      let k=u<-.4?3:u<.25?2:1;if(y>=hem-1.2)k=0;if(hash(x*7+t,y*5)<.1)k=Math.max(0,k-1);tset(L,x,y,G[k])}}
    // a thick, lumpy cap of snow on the top surface; its underside casts a blue line on the needles
    for(let x=0;x<W;x++){let y0=-1;for(let y=Math.floor(top);y<bot+3;y++)if(tA(L,x,y)){y0=y;break}if(y0<0)continue;const u=Math.abs(x+.5-Xt)/hb;if(u>.92)continue;
      const d=Math.max(1,Math.round(1.6+2.2*(1-u)+(hash(x*3+t,seed)-.5)*1.6));
      for(let k=0;k<=d;k++){const yy=y0+k;if(!tA(L,x,yy))break;tset(L,x,yy,k===d?SN[0]:k===d-1?SN[1]:SN[x<Xt?3:2])}}
    for(let x=0;x<W;x++)if(hash(x*13+t,seed)<.12){let yb=-1;for(let y=Math.ceil(bot+3);y>top;y--)if(tA(L,x,y)){yb=y;break}if(yb>top+4)tset(L,x,yb-1,SN[2])}
    tOutline(L,ol);parts.push({L,w:Math.max(.3,1-t/n*.75),ph:t*1.7+R(),gph:-t*.5})}
  return rigTree(W,H,trunk,'#1c1410',parts,{tc:Math.round(X),hw:2,tt:base-10})}
// a burnt, gnarled tree: thick twisting trunk on roots, crooked limbs that thin to twigs, embers in the bark
function gnarlTree(seed,w,h){const R=rng(seed*71+w),W=w+4,H=h+2,cx=W/2,trunk=tlay(W,H),C2=['#2a0e0c','#4a1814','#6e2a1e','#94402a'],base=H-2,parts=[];
  for(const sd of[-1,1])tlimb(trunk,cx+sd*2,base-4,cx+sd*(6+R()*2),base,3,1.2,C2,R,.04);
  const mid=[cx+(R()-.5)*4,base-h*.45];tlimb(trunk,cx,base,mid[0],mid[1],6,4.5,C2,R,.05);
  const br=(L,x,y,a,len,wd,d)=>{const kink=[x+Math.cos(a)*len*.5+(R()-.5)*2.5,y+Math.sin(a)*len*.5];const ex=kink[0]+Math.cos(a+(R()-.5)*.6)*len*.5,ey=kink[1]+Math.sin(a+(R()-.5)*.6)*len*.5;
    tlimb(L,x,y,kink[0],kink[1],wd,wd*.8,C2,R,.05);tlimb(L,kink[0],kink[1],ex,ey,wd*.8,Math.max(1,wd*.6),C2,R,.05);
    if(d>0){br(L,ex,ey,a-.45-R()*.35,len*.7,Math.max(1,wd*.65),d-1);br(L,ex,ey,a+.45+R()*.35,len*.7,Math.max(1,wd*.65),d-1)}else tset(L,ex,ey-1,[244,160,80])};
  // the main limbs stay with the trunk; what grows from them sways as one piece per limb
  for(const a0 of[-Math.PI/2-.7,-Math.PI/2+.05,-Math.PI/2+.75]){const a=a0+(R()-.5)*.5;const len=h*.2,ex=mid[0]+Math.cos(a)*len,ey=mid[1]+Math.sin(a)*len;tlimb(trunk,mid[0],mid[1],ex,ey,4,3,C2,R,.05);
    const L=tlay(W,H);br(L,ex,ey,a+(R()-.5)*.3,h*.16,2.6,2);tOutline(L,hx3('#140806'));parts.push({L,w:.5,ph:ex*.3,gph:-ex*.09})}
  return rigTree(W,H,trunk,'#140806',parts,{tc:Math.round(cx),hw:3,tt:Math.round(mid[1])})}

// the biomes get the new trees; the town gets green trees among its blossoms, as a lived-in village would
BIO.village.tree=()=>pick([blossomTree(5,52,48),leafTree(7,46,50),blossomTree(9,48,46),leafTree(12,50,52)]);
BIO.blossom.tree=()=>pick([blossomTree(3,68,60),blossomTree(8,50,46),blossomTree(14,62,56),blossomTree(21,56,52)]);
BIO.shroom.tree=()=>pick([shadeTree(4,50,52),shadeTree(11,44,46),bigShroom('#d86a9a','#a84a78','#f8b8d0',36),bigShroom('#3e8a9a','#2a6a7a','#9adae0',30)]);
BIO.fort.tree=()=>pick([gnarlTree(3,34,40),gnarlTree(7,30,36),gnarlTree(12,38,42)]);
BIO.snow.tree=()=>pick([snowPine(2,34,46),snowPine(6,46,62),snowPine(9,42,56)]);
