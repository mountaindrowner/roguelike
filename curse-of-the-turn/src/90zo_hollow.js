// ================= The Hollow: where he has been standing (STORY.md, C01.2) =================
// South of the Petal Road and lower down there is a clearing nobody comes to. Something came down here two hundred and forty years
// ago, and the wood has been closing over it ever since: a piece of a dial on edge in the ferns, a pool, a great tree, and one more
// mossy stone, which is him. Inch comes by with a leaf over its head, on its own business. A bird leaves, and there is a face.
// HLW: on (playing) · t (seconds in) · in (where Inch is, in pixels) · cap (what is on the statue's head) · st (0 finding, 1 asking, 2 waking)
const HLW={on:0,t:0,st:0,in:null,cap:'bird',leaf:null,zoom:0,said:{},brd:null,hop:0,pic:{}},HLWAT=[17,15],HLWTREE=[17,12];
const HLWMOSS=['#17301a','#244a22','#3a6a2a','#5c9036','#8ab84a','#c0dc74'];
const hlwLive=()=>HLW.on&&!!cur&&cur.id==='hollow';

// ---------- a piece of the dial, on edge where it fell; and the tree ----------
ktMore({hlwshard:{n:'A piece of a dial',g:'Stone & old',vs:2,f(M,{x,z,v}){const c=z-9,N=v?5:9,r0=v?30:46,r1=v?46:70,a0=v?1.15:.62,da=v?.17:.15,sk=v?-12:-2,P=(t,r,q)=>{const X=Math.cos(t)*r+sk,Y=Math.sin(t)*r-(v?26:27);return[x+X,Math.max(-2,Y),c+q-Math.max(0,Y)*.16]},R=rng(61+v);
  for(let i=0;i<N;i++){const t=a0+da*i,u=t+da,k=i%2?.93:1.06,e=i===0||i===N-1?R()*7:0,rr=r1-e,w=da*r1;for(const q of[5,-5])b3Q(M,'stone',P(t,r0,q),P(u,r0,q),P(u,rr,q),P(t,rr,q),w,r1-r0,{ref:[x,18,c-q*9],k});
    b3Q(M,'stone',P(t,rr,5),P(u,rr,5),P(u,rr,-5),P(t,rr,-5),w,10,{ref:[x,0,c]});b3Q(M,'stoneD',P(t,r0,5),P(u,r0,5),P(u,r0,-5),P(t,r0,-5),w,10,{ref:[x,60,c],sh:.6});
    if(!i)b3Q(M,'stoneD',P(t,r0,5),P(t,r1,5),P(t,r1,-5),P(t,r0,-5),r1-r0,10,{ref:[x-40,20,c]});if(i===N-1)b3Q(M,'stoneD',P(u,r0,5),P(u,rr,5),P(u,rr,-5),P(u,r0,-5),r1-r0,10,{ref:[x+40,20,c]});
    // an hour, let into the face, and the thin gold line that ran the whole way round
    const m=(t+u)/2,g=.022;if(i%2===0)b3Q(M,'k_gold',P(m-g,r0+6,5.6),P(m+g,r0+6,5.6),P(m+g,r1-6,5.6),P(m-g,r1-6,5.6),3,r1-r0-12,{ref:[x,18,c-40],ol:false});b3Q(M,'k_gold',P(t,r0+2.6,5.6),P(u,r0+2.6,5.6),P(u,r0+4.2,5.6),P(t,r0+4.2,5.6),w,1.6,{ref:[x,18,c-40],ol:false});
    for(let j=0;j<3;j++){const a=t+R()*da,p=P(a,rr-1+R()*2,(R()-.5)*9),s=5+R()*6;if(p[1]>2)kbx(M,R()<.6?'k_turf':'k_hedge',p[0],p[2],s,s*.8,p[1]-s*.35,p[1]+1.6+R()*2)}if(R()<.7){const p=P(m,r1-3,5.8),l=5+R()*13;if(p[1]>8)kbx(M,'k_hedge',p[0],p[2],3,1.6,Math.max(0,p[1]-l),p[1]+1)}}
  for(let i=0;i<6;i++){const a=(R()-.5)*(v?44:84);kbx(M,'k_turf',x+a,c+5+R()*4,12+R()*8,7,0,1.6+R()*2.4);khTuft(M,x+a,1,c+9,4+R()*4)}}}});
const hlwGreat=(()=>{let c;return()=>c||(c=ktPlain(domeTree(4242,168,132,'leaf',{pal:KTLEAF.moss,round:.8,fl:.7,cb:.56,tw:31,knot:1,limbs:5,hollowK:.8,tiers:[[.42,3,.15],[.7,5,.15],[.9,7,.135],[.8,6,.13],[.56,4,.12]]})))})();

// ---------- the place ----------
MAPS.hollow=(()=>{const W=36,H=37,g=[];for(let y=0;y<H;y++)g.push([...'T'.repeat(W)]);const put=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)g[y][x]=c},[hx,hy]=HLWAT;
 const seg=(x,y,L)=>{let d=99;for(let i=0;i<L.length-1;i++)d=Math.min(d,rtSeg(x,y,L[i],L[i+1]));return d},way=[[22,15],[25.5,12],[27,8.5],[24.5,5],[20,3],[17,0]];
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const j=(hash(x*3,y*11)-.5),d=Math.hypot((x-hx)/10.4,(y-hy-.6)/5.1)+j*.12;if(d<1)put(x,y,',');if(seg(x,y,way)<=1.7+j*.7)put(x,y,',')}
 // the way up, more guessed at than walked
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]===','&&seg(x,y,way)<.75&&hash(x*5,y*3)<.8)put(x,y,'.');
 for(let x=16;x<19;x++){put(x,0,'E');put(x,1,'.')}
 // what the bank is made of: old big trees close in, the blossom behind them
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]==='T'){const d=Math.hypot((x-hx)/10.4,(y-hy-.6)/5.1);if(d<1.5)put(x,y,'K')}
 for(let y=8;y<13;y++)for(let x=12;x<23;x++)if(g[y][x]!=='.')put(x,y,y<12&&hash(x*3,y*7)<.55?'F':'i');put(HLWTREE[0],HLWTREE[1],'O');
 for(const[x,y]of[[14,13],[20,12]])put(x,y,'q');for(const[x,y]of[[13,12],[21,12],[12,13],[11,12]])put(x,y,'F');
 // the pool
 for(const[x,y]of[[21,18],[22,18],[23,18],[20,19],[21,19],[22,19],[23,19],[24,19],[22,20],[23,20]])put(x,y,'~');put(21,18,'l');put(23,19,'l');put(24,18,'r');put(19,19,'r');put(25,19,'r');
 // round him: whatever could get a hold
 put(hx-1,hy,'k');put(hx+1,hy,'c');put(hx+3,hy,'n');put(hx-3,hy,'f');put(hx-2,hy-1,'s');put(12,17,'i');put(11,17,'D');put(10,17,'i');put(23,13,'d');put(13,19,'m');put(26,16,'m');put(9,14,'s');put(24,16,'t');put(14,18,'t');put(8,16,'F');put(26,18,'F');put(12,13,'k');put(10,13,'F');
 // nothing tall between him and us
 for(let x=1;x<W-1;x++)for(let y=H-2;y>4;y--)if('TK'.includes(g[y][x])){let k=0;for(k=1;k<9;k++)if(g[y-k]&&!'TKuiO'.includes(g[y-k][x]))break;if(k<4||k<6&&hash(x,y*3)<.7)put(x,y,'u');else if(k<6)put(x,y,'i')}
 return{id:'hollow',name:'The Hollow',sub:'South of the Petal Road',bio:'blossom',tier:1,key:1,wisps:3,rows:g.map(r=>r.join('')),
 legend:{E:exitTo('road','south'),T:ktTree('blossom','oak','plum','birch','cherry','linden'),K:ktTree('oldoak','mossoak','twinoak','willow','oldoak','wisteria','hazel'),O:{m:2,tree:hlwGreat},i:{m:5},
  u:ktPlant(['bigfern','shrub','fern','bramble','bush','bigfern','foxglove'],{solid:1,v:[0,1]}),F:ktPlant(['bigfern'],{v:[0,1]}),f:ktPlant(['fern'],{solid:1,v:1}),n:ktPlant(['foxglove'],{solid:1,v:[0,1]}),c:ktPlant(['toadstool'],{solid:0,v:0}),
  s:ktPlant(['mossrock'],{v:[0,1]}),m:ktPlant(['mosslog','stump'],{v:1}),q:ktPlant(['roots'],{v:0}),t:ktPlant(['toadstool','chanterelle'],{solid:0,v:[0,3]}),k:ktPlant(['bluebell','snowdrop'],{solid:0}),
  l:Object.assign(ktPlant(['lilypad','lotus'],{solid:0}),{m:3}),r:ktPlant(['reeds','waterflag','cattail'],{solid:0}),D:ktProp('hlwshard',{big:1}),d:ktProp('hlwshard',{v:1,big:1})},
 grow:[['woodfloor',6,11,8,10,2.4],['woodfloor',20,11,8,5,2],['woodfloor',10,19,10,4,2.4],['meadow',11,17,8,3,.7],['marsh',19,17,9,5,1.8],['garden',11,14,3,3,1],['woodfloor',19,2,10,10,2],['garden',21,12,4,3,1.1]],
 spawns:{start:HLWAT,north:[17,2]},nolane:[],
 // the ground of it: a bowl, green to the bottom, and brightest where he is
 ground(g){const X=TX(hx),Y=FY(hy)+4,n=gnoise(rng(91),7,W*TW,H*TH),I=g.getImageData(0,0,W*TW,H*TH),d=I.data;
   for(let y=0;y<H*TH;y++)for(let x=0;x<W*TW;x++){const r=Math.hypot((x-X)/TW/10.6,(y-Y)/TH/5.3);if(r>1.35)continue;const q=n(x,y),i=(y*W*TW+x)*4,m=Math.max(0,Math.min(1,(1.25-r)*1.5))*(q>.3?.75:.35),c=q>.68?[126,164,66]:q>.5?[86,128,50]:[56,94,42],l=1.3-Math.min(.62,r*.62);
     for(let k=0;k<3;k++)d[i+k]=(d[i+k]*(1-m)+c[k]*m)*l}g.putImageData(I,0,0)},
 // right against the lens: fern and leaf in the two bottom corners, parted as the camera comes down between them. Never in front of him
 fore(){const k=HLW.zoom/1.3,u=ch/150,L=[['bigfern',1,0,.02,1.5],['shrub',0,0,-.06,2],['bigfern',2,0,.96,1.7],['hosta',0,0,1.05,2.2]];ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;ctx.globalAlpha=.94;
  L.forEach(([n,i,v,x,z],j)=>{const im=fgOf(kgPic(n,i,v)),q=x<.5?-1:1,w=im.width*u*z*(1+k*.35),h=im.height*u*z*(1+k*.35),X=x*cw+q*k*cw*.07-(camX-TX(hx))*SC*.9*(cw>ch?1:.4);ctx.save();ctx.translate(X,ch+h*(.42+k*.12));ctx.rotate(Math.sin(T*.6+j*2)*.02-q*.12);ctx.drawImage(im,-w/2,-h,w,h);ctx.restore()});ctx.restore();ctx.imageSmoothingEnabled=false},
 firstVisit(){if(!flags.prologue)prologue()},onLoad(){hlwLoad()}}})();
C3MAPS.add('hollow');TONE.hollow=.3;OST_PLACE.hollow='field';
// the road runs on off the bottom of its map, and now it goes somewhere
{const R=MAPS.road,L=R.rows.map(r=>[...r]);if(L[33][12]!=='.'||L[32][12]!=='='||R.legend.Y)throw new Error('the south end of the road has changed');for(const x of[11,12,13])L[33][x]='Y';R.rows=L.map(r=>r.join(''));R.legend.Y=exitTo('hollow','north');R.spawns.south=[12,31];R.firstVisit=()=>{if(!flags.prologue){flags.prologue=2;qs.main=0}}}

function hlwLoad(){Object.assign(HLW,{on:0,leaf:null,brd:null,zoom:0});if(state==='title')return;gvBeyond([ktTree('oak','blossom','plum'),ktTree('oldoak','fir','birch')],[-1,-1]);
  {const k=MAPS.hollow.legend.T.tree;for(let y=-3;y<1;y++)for(let x=-2;x<MW+2;x++)if((x+y*2)%2&&(y<-1||Math.abs(x-17)>1)){const t=treeOf(k,x+50,y+50),q=hash(x+31,y+47);trees.push({raw:t,img:treeAged(t),x:TX(x)+(q*8|0)-4,y:FY(y)+2,tx:x,ty:y,ph:q*6,out:1})}}
  Object.assign(CSC,{live:0,over:null,wheel:null,wagon:null,fight:null});if(!cartOn())return hlwMark();
  if(flags.tut===0&&flags.prologue)flags.tut=1;CSC.live=1;CSC.rain=1;if(flags.tut)return hlwMark();
  Object.assign(HLW,{on:1,t:0,st:0,cap:'bird',said:{},in:[TX(28),FY(12),20],leaf:'in'})}
// what is left when he has gone: two bare places in the moss, and the leaf
const HLWFEET=mk(26,14,({R,P})=>{for(const[x,y]of[[6,4],[14,5]]){R(x,y,5,6,'#2c2a20');R(x+1,y-1,3,8,'#2c2a20');R(x+1,y,3,5,'#4a4434');R(x+1,y+4,3,1,'#5e5642')}for(const[x,y,w]of[[1,8,3],[21,3,3],[20,10,4],[4,11,2],[12,1,2],[23,7,2]]){R(x,y,w,2,'#8a8880');R(x,y,w-1,1,'#b4b2a8')}P(2,5,'#5c9036');P(24,11,'#8ab84a')});
function hlwMark(){if(props.concat(fprops).some(p=>p.kind==='hlwfeet'))return;const[x,y]=HLWAT;fprops.push({img:HLWFEET,kind:'hlwfeet',x:TX(x),y:FY(y)+3,tx:x,ty:y,ph:0,pid:'phlwfeet',flat:1},{img:HLWLEAF,kind:'hlwfeet',x:Math.round(HLW.leaf&&HLW.leaf.t!=null?HLW.leaf.x:TX(x)+22),y:FY(y)+6,tx:x+1,ty:y,ph:0,pid:'phlwleaf',flat:1})}
Object.assign(FL,{hlwfeet:{n:'Where You Stood',d:()=>'Two bare places in the moss, side by side.',acts:[]},hlwshard:{n:'A Piece of a Dial',d:()=>'An arc of something much bigger, with the hours let into it. The moss is thickest on the broken edge.',acts:[]}});

// ---------- him, under all of it ----------
const HLWBIRD=[0,1].map(f=>mk(11,9,({R,P})=>{R(3,2,6,5,'#5a4a3a');R(2,3,8,3,'#5a4a3a');R(3,1,3,3,'#6e5c48');R(9,2,2,2,'#46382c');R(3,4,4,3,'#d86a34');R(4,5,2,2,'#f09a58');P(4,2,'#120c0a');P(f?1:2,f?3:2,'#e0b040');R(5,7,1,2,'#8a5a2a');R(7,7,1,2,'#8a5a2a');P(6,3,'#7a6852');P(7,3,'#7a6852')}));
const HLWLEAF=mk(21,9,({R,P})=>{R(3,4,15,3,'#2f6a2c');R(5,2,11,5,'#3f8436');R(7,1,7,3,'#5ca644');R(1,6,4,2,'#2f6a2c');R(16,6,4,2,'#2f6a2c');R(8,1,4,1,'#8ed060');R(4,4,13,1,'#8ed060');for(const x of[6,9,12,15])P(x,5,'#2a5c28');P(0,8,'#2f6a2c');P(20,8,'#2f6a2c');P(19,4,'#7a5a30');P(20,3,'#7a5a30')});
function hlwStatue(h,lf,ready){const k=(ready?'L':'r')+HLW.cap+(HLW.cap==='bird'?(T%2.6<.5?1:0):'');if(HLW.pic[k])return HLW.pic[k];const B0=HLW.pic[ready?'L':'r']||(HLW.pic[ready?'L':'r']=hlwGrow(stoneOf(lf)));
  const c=document.createElement('canvas');c.width=B0.width;c.height=B0.height;c.fp=B0.fp;c.px=B0.px;c.port=B0.port;const g=c.getContext('2d');g.drawImage(B0,0,0);
  if(HLW.cap==='bird')g.drawImage(HLWBIRD[k.endsWith('1')?1:0],B0.hx-5,B0.hy-7);else if(HLW.cap==='leaf')g.drawImage(HLWLEAF,B0.hx-10,B0.hy-3);HLW.pic[k]=c;return c}
// moss lies thickest on whatever faces up, hangs from the arms, and leaves the face for last; ivy has gone round him twice
function hlwGrow(st){const PAD=10,W=st.width,H=st.height+PAD,fp=st.fp||0,c=document.createElement('canvas');c.width=W;c.height=H;c.fp=fp;c.px=st.px||1;c.port=st.port;const g=c.getContext('2d');g.drawImage(st,0,PAD);const I=g.getImageData(0,0,W,H),d=I.data,A=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>90;
  let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(A(x,y)){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}const hh=y1-y0,cx=(()=>{let s=0,n=0;for(let y=y0;y<y0+hh*.25;y++)for(let x=0;x<W;x++)if(A(x,y)){s+=x;n++}return Math.round(s/n)})(),nz=gnoise(rng(17),5,W,H),nf=gnoise(rng(18),2.2,W,H);
  const rgb=q=>{const v=parseInt(q.slice(1),16);return[v>>16,v>>8&255,v&255]},ML=HLWMOSS.map(rgb),set=(x,y,q)=>{if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*4;d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255},src=new Uint8ClampedArray(d),SA=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&src[(y*W+x)*4+3]>90;
  for(let x=0;x<W;x++){let run=99;const dep=2+nf(x,3)*4,drip=hash(x*7,5)<.3?4+hash(x,9)*8:0;for(let y=0;y<H;y++){if(!SA(x,y)){run=0;continue}run++;const t=(y-y0)/hh,face=Math.abs(x-cx)<hh*.1&&t>.1&&t<.27,L=src[(y*W+x)*4]/196,low=Math.max(0,(t-.62)/.38),n=nz(x,y)*.7+nf(x,y)*.3;
     const top=run<=dep+(face?0:drip)&&!(face&&run>2),pat=!face&&n>.56-low*.42-(x<cx?.07:0);if(!top&&!pat)continue;let i=1+L*2.6+(top?1.4-run*.22:0)+(nf(x,y)-.5)*1.6;if(!SA(x-1,y)||!SA(x+1,y)||!SA(x,y+1))i-=1.5;if(run===1)i+=.8;set(x,y,ML[Math.max(0,Math.min(5,Math.round(i)))])}}
  // tufts standing up off the shoulders and the head
  for(let x=x0;x<=x1;x++)for(let y=y0;y<y1-6;y++)if(SA(x,y)&&!SA(x,y-1)&&hash(x*3,y*7)<.55){const n=1+(hash(x,y)*2.6|0);for(let k=1;k<=n;k++)if(!SA(x,y-k))set(x,y-k,ML[k===n?5:4])}
  const iv=[[28,84,44],[52,124,58],[108,178,84]],R=rng(5);for(const[ph,s]of[[0,1],[2.4,-1]])for(let k=0;k<90;k++){const t=k/90,y=Math.round(y1-t*hh*.74),x=Math.round(cx+s*Math.sin(t*8.4+ph)*hh*.17*(1.1-t*.5));if(!SA(x,y)&&!SA(x-1,y)&&!SA(x+1,y))continue;set(x,y,[40,34,20]);if(k%4===0){const e=R()<.5?-1:1,b=R()<.5?1:0;for(const[a,q,m]of[[e,0,1],[e*2,0,1],[e,-1,2],[e*2,-1,b+1],[e*2,1,0]])set(x+a,y+q,iv[m])}}
  for(const[a,t,q,e]of[[-.1,.34,[248,236,240],[240,200,70]],[.13,.3,[240,170,196],[250,230,120]],[.02,.02,[248,236,240],[240,200,70]],[-.15,.62,[240,170,196],[250,230,120]],[.1,.78,[248,236,240],[240,200,70]],[-.04,.9,[180,160,240],[250,240,160]]]){let x=Math.round(cx+a*hh),y=Math.round(y0+t*hh);while(y<y1&&!SA(x,y))y++;for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1]])set(x+i,y+j,q);set(x,y,e)}
  // a dark line round all of it, as every other growing thing has
  const pre=new Uint8ClampedArray(d),PA=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&pre[(y*W+x)*4+3]>90;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!PA(x,y)&&(PA(x-1,y)||PA(x+1,y)||PA(x,y-1)||PA(x,y+1)))set(x,y,[12,24,14]);
  g.putImageData(I,0,0);c.hx=cx;c.hy=y0;c.hh=hh;return c}

// ---------- Inch, going about its business, and the camera, going down to find out what that is ----------
// where Inch is and when: seconds, tile x, tile y (its feet), pixels up
const HLWWAY=[[5,28,12.4,18],[6.1,26,15.6,16],[6.7,26,15.6,12],[7.7,24,16.2,14],[8.4,24,16.2,11],[9.6,20.4,16.4,16],[10.8,16.9,16.6,19],[11.7,14.6,16.5,18],[12.7,14.6,16.5,19],[13.7,16.1,16,28],[14.7,16.2,16,30],[15.5,18.1,16,31],[16.2,18.1,16,30],[17,17.1,15.9,50],[17.9,17.1,15.9,50],[18.7,18.2,15.8,31],[99,18.2,15.8,31]];
const hlwEase=k=>k<=0?0:k>=1?1:k*k*(3-2*k),HLWASK=19.4;
function hlwPos(t){const L=HLWWAY;let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],k=hlwEase((t-a[0])/(b[0]-a[0])),q=n=>a[n]+(b[n]-a[n])*k;return[q(1)*TW+12,q(2)*TH+TH-2,q(3)]}
// a point h pixels up in the air over (x,y): where on the ground the lens would have to look to see it there
const hlwUp=(x,y,h)=>{if(!C3.D||!c3On())return[x,y-h];return c3Inv(c3X(x,y),c3Y(y)-h*c3S(y))};
const hlwBu=(x,y,h,...a)=>{const p=hlwUp(x,y,h);burst(p[0],p[1],...a)},hlwTx=(x,y,h,...a)=>{const p=hlwUp(x,y,h);ftext(p[0],p[1],...a)};
const hlwCam=()=>{if(!hlwLive())return null;const k=hlwEase((HLW.t-1.4)/9.2);return{rx:HLWAT[0]+(1-k)*1.6,ry:3+(HLWAT[1]-1-3)*k}};
const hlwAt=(s,f)=>{if(HLW.t>=s&&!HLW.said[s]){HLW.said[s]=1;f()}};
function hlwFrame(dt){if(!HLW.on){if(HLW.zoom){HLW.zoom=Math.max(0,HLW.zoom-dt*.7);JX.hold=HLW.zoom}return}if(!hlwLive()){HLW.on=0;if(cur.id!=='hollow')HLW.zoom=JX.hold=0;return}
  HLW.t+=dt;const t=HLW.t,S=HLWAT,hx=TX(S[0]),hy=FY(S[1]);HLW.zoom=.7*hlwEase((t-3)/9)+.6*hlwEase((t-12)/6);JX.hold=HLW.zoom;
  if(HLW.st===0){HLW.in=hlwPos(t);for(const s of[6.1,7.7])hlwAt(s,()=>{tone(880+s*40,.18,'sine',.03,1200);hlwBu(...HLW.in,'#cfefff',5,24,30,1,.6)});
    hlwAt(11.2,()=>{HLW.cap='';HLW.brd={x:hx,h:48,t:0};bird();hlwBu(hx,hy,44,'#8ab84a',8,40,120,1,.7)});
    hlwAt(12.1,()=>{hlwTx(HLW.in[0],HLW.in[1],HLW.in[2]+15,'?','#cfefff',1.5,1.5);tone(620,.12,'sine',.03,900)});
    hlwAt(17.5,()=>{HLW.cap='leaf';HLW.leaf=null;SFX.step&&SFX.step('dirt',.4);hlwBu(hx,hy,46,'#5ca644',6,26,60,1,.6)});hlwAt(HLWASK,hlwAsk)}
  else if(HLW.st===2)hlwFright(dt,hx,hy);
  {const p=hlwUp(HLW.in[0],HLW.in[1],HLW.in[2]+Math.sin(T*2.4)*1.6);tock.x=p[0];tock.y=p[1]}const b=HLW.brd;if(b){b.t+=dt;b.x-=dt*(30+b.t*60);b.h+=dt*(26+b.t*30);if(b.t>2.4)HLW.brd=null}
  const f=HLW.leaf;if(f&&f!=='in'){f.t+=dt;f.h=Math.max(0,f.h-dt*17);if(f.h)f.x+=(Math.cos(f.t*3.4)*26+5)*dt}}
// a tap in a hurry: straight to the question
function hlwHurry(){if(!hlwLive()||HLW.st||HLW.t<2||HLW.t>=HLWASK-.4||dlg)return;for(const s of[6.1,7.7,11.2,12.1,17.5])HLW.said[s]=1;HLW.cap='leaf';HLW.leaf=HLW.brd=null;HLW.t=HLWASK-.4;CSC.black=Math.min(CSC.black,.5)}
addEventListener('pointerdown',hlwHurry,true);addEventListener('keydown',e=>{if(!e.repeat)hlwHurry()},true);

// ---------- he asks, and leaves a silence, and this time somebody answers ----------
function hlwAsk(){HLW.st=1;openDlg({id:'wisp0',name:'',talk:()=>({start:'a',a:{who:'wisp0',t:'I can go, if you like.',go:'b'},b:{who:'wisp0',t:'Or I could stay.',go:'c'},c:{who:'narr',t:'. . .',o:[['Move a finger',()=>{later(.25,hlwFinger);return null}]]}})},null)}
function hlwFinger(){const h=leader();CSC.hold=0;h.wake=T-1.25;delete h.wk1;delete h.wk2;HLW.st=2;HLW.w=0;HLW.did={};HLW.from=HLW.in.slice();SFX.bump();shake(1.5)}
// neither of them was expecting it
function hlwFright(dt,hx,hy){const h=leader(),w=HLW.w+=dt,on=(s,f)=>{if(w>=s&&!HLW.did[s]){HLW.did[s]=1;f()}},A=HLW.from,hide=[TX(22)+6,FY(14)+4,8],back=[TX(18)+9,FY(15),31];
  on(.02,()=>{hlwBu(hx-8,hy,20,'#8a8880',6,30,160,1,.6)});on(.35,()=>{hlwTx(A[0],A[1],A[2]+14,'!','#cfefff',1.4,.9);tone(700,.08,'sine',.03,1100)});
  on(1.15,()=>{const im=HLW.pic.L||HLW.pic.r;HLW.cap='';HLW.leaf={x:hx+12,h:54,t:0};for(const[c,n,s]of[['#3a6a2a',26,70],['#5c9036',26,95],['#8ab84a',18,80],['#f8ecf0',7,60]])hlwBu(hx,hy,24,c,n,s,130,2,1.5);
    for(let i=0;i<7;i++)later(.1+i*.13,()=>hlwBu(hx+(fr()-.5)*14,hy,38-i*5,i%2?'#5c9036':'#3a6a2a',5,34,170,2,.7));tone(1500,.3,'sine',.05,2300);later(.08,()=>tone(1900,.2,'sine',.035,900));hlwTx(HLW.in[0]+8,HLW.in[1],HLW.in[2]+12,'!!','#cfefff',1.7,1.1);bird()});
  on(2.05,()=>{hlwTx(hx,hy,56,'!','#ffe8b0',1.7,1.1);HLW.jump=T;SFX.step&&SFX.step('dirt',1);turnTo(h,1,0)});
  // he goes back a step; Inch goes a good deal further
  if(HLW.jump){const k=(T-HLW.jump)/.34;h.lift=k<1?Math.sin(k*3.1416)*7:0;h.lx=-.32*Math.min(1,k);if(k>=1){h.lift=0;if(w>4.6)h.lx*=Math.max(0,1-(w-4.6)*2)}}
  let p;const go=(a,b,k,up)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k+Math.sin(k*3.1416)*up],up=(a,h)=>[a[0],a[1],a[2]+h];
  if(w<1.15)p=[A[0]+Math.sin(w*60)*(w>.35?1.4:.3),A[1],A[2]+Math.min(1,w)*3];else if(w<1.75){p=go(A,hide,hlwEase((w-1.15)/.6),26);if(fr()<.7)hlwBu(...p,'#cfefff',1,14,20,1,.6)}
  else if(w<3.1)p=up(hide,-9+15*hlwEase((w-2.3)/.5));else p=go(up(hide,6),back,hlwEase((w-3.1)/1.3),10);HLW.in=p;
  if(w>4.7&&!HLW.did.end){HLW.did.end=1;hlwEnd()}}
function hlwEnd(){const h=leader();h.lx=0;h.lift=0;HLW.jump=0;HLW.st=3;story([['narr','Stone. Then a crack of light. Then breath.'],['tock','You MOVED!'],['tock','You\'re the first I\'ve ever seen come BACK.'],['you','Where are the others?'],['tock','Who?'],
   ['narr','There were three. It was too bright to see. You reach for your own name, and that has gone too.'],['tock','I\'m '+WISP+'. Mostly I ask people things, and wait.']],
   ()=>{HLW.on=0;cutscene=null;hlwMark();showHud(true);hud();bigText('The Hollow','#ffd877','South of the Petal Road');tutSet(1)})}
// Inch's leaf, the bird, and the leaf when it falls
C6.ov.push(()=>{if(!cur||cur.id!=='hollow'||!HLW.on)return;const D=(im,x,y,h,r)=>{const s=w2s(x,y),z=C3.active?c3S(y):SC*(1+JX.zoom);ctx.save();ctx.translate(s[0],s[1]-h*z);if(r)ctx.rotate(r);ctx.scale(z,z);ctx.imageSmoothingEnabled=false;ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore()},g=FY(HLWAT[1])+2;
  // where the great tree has lost a limb, the light comes down on him
  {const s=w2s(TX(HLWAT[0]),g),z=C3.active?c3S(g):SC,a=(HLW.st<2?1:Math.max(0,1-HLW.w/6))*Math.min(1,HLW.t/8)*(.15+.025*Math.sin(T*.7));if(a>.01){ctx.save();ctx.globalCompositeOperation='lighter';const q=ctx.createLinearGradient(0,s[1]-z*190,0,s[1]+z*8);q.addColorStop(0,'rgba(255,240,180,0)');q.addColorStop(.35,'rgba(255,240,180,'+a+')');q.addColorStop(.85,'rgba(255,240,170,'+a+')');q.addColorStop(1,'rgba(255,240,170,0)');ctx.fillStyle=q;
    for(const[w,k]of[[16,.5],[24,.4],[34,.3]]){ctx.globalAlpha=k;ctx.beginPath();ctx.moveTo(s[0]+z*(34-w*.5),s[1]-z*190);ctx.lineTo(s[0]+z*(34+w*.5),s[1]-z*190);ctx.lineTo(s[0]+z*w,s[1]+z*8);ctx.lineTo(s[0]-z*w,s[1]+z*8);ctx.fill()}ctx.restore()}}
  if(CSC.black<.95){if(HLW.leaf==='in'&&HLW.st===0)D(HLWLEAF,HLW.in[0],HLW.in[1],HLW.in[2]+9+Math.sin(T*2.4)*1.6,Math.sin(T*2.2)*.09);else if(HLW.leaf&&HLW.leaf.t!=null)D(HLWLEAF,HLW.leaf.x,g,HLW.leaf.h,HLW.leaf.h?Math.sin(HLW.leaf.t*3.4)*.5:.1);
   if(HLW.brd)D(BIRD[Math.floor(T*12)%3],HLW.brd.x,g,HLW.brd.h)}});
C6.fr.push(hlwFrame);
