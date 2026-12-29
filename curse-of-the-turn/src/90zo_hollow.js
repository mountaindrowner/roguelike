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
const hlwGreat=(()=>{let c;return()=>c||(c=ktPlain(domeTree(4242,168,132,'leaf',{pal:KTLEAF.moss,round:.8,fl:.7,cb:.56,tw:31,limbs:5,hollowK:.8,tiers:[[.42,3,.15],[.7,5,.15],[.9,7,.135],[.8,6,.13],[.56,4,.12]]})))})();

// ---------- the place ----------
// It has to be read at a glance: the floor of the glade is bright and has nothing tall on it, and that is where you can walk. One dark
// wall of fern and trees goes all the way round it, and still water lies in front. Worn stones lead to the way out, where there is light.
const HLWWALK=[[19,15],[22.6,14],[24.8,11.4],[25,7],[25,0]],HLWPOOL=[16.4,25.4,13,8.2];
MAPS.hollow=(()=>{const W=36,H=43,g=[];for(let y=0;y<H;y++)g.push([...'T'.repeat(W)]);const put=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)g[y][x]=c},[hx,hy]=HLWAT;
 const seg=(x,y)=>{let d=99;for(let i=0;i<HLWWALK.length-1;i++)d=Math.min(d,rtSeg(x,y,HLWWALK[i],HLWWALK[i+1]));return d},[px,py,pw,ph]=HLWPOOL,at=(x,y)=>g[y]&&g[y][x]||'T',open=c=>'.,'.includes(c);
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const j=hash(x*3,y*11)-.5;
   if(Math.hypot((x-hx)/8.4,(y-hy-.5)/3.9)+j*.06<1||seg(x,y)<1.5)put(x,y,',');
   if(y>=18+(x<10||x>13&&x<17||x>22?1:0)&&Math.pow(Math.abs(x-px)/pw,3)+Math.pow(Math.abs(y-py)/ph,3)+j*.1<1)put(x,y,'~')}
 for(let y=1;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]===','&&seg(x,y)<.6)put(x,y,'.');for(let x=24;x<27;x++){put(x,0,'E');put(x,1,x===25?'.':',')}
 // the wall: a hedge of one kind of fern along the back and the sides; along the near side only what is low, so that it hides nobody
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!=='T')continue;const N=open(at(x,y-1)),S=open(at(x,y+1)),E=open(at(x-1,y))||open(at(x+1,y)),D=open(at(x-1,y+1))||open(at(x+1,y+1)),wet=[[0,1],[0,-1],[1,0],[-1,0]].some(q=>at(x+q[0],y+q[1])==='~');
   if(N)put(x,y,'i');else if(S||E||D)put(x,y,'F');else if(wet)put(x,y,'i')}
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(at(x,y)==='i')put(x,y,at(x,y-1)==='~'?'u':'f');
 // big old trees close in behind the hedge, blossom along the way out
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(at(x,y)==='T'){const d=Math.hypot((x-hx)/10.6,(y-hy)/7);if(y<11&&seg(x,y)<4.2)put(x,y,'B');else if(y>30&&y<37)put(x,y,'i');else if(d<1.3)put(x,y,'K')}
 for(let y=7;y<12;y++)for(let x=13;x<22;x++)if(at(x,y)!=='F')put(x,y,'i');put(HLWTREE[0],HLWTREE[1]-1,'O');
 // a very few things, each at the edge and each to be looked at
 put(hx-1,hy,'k');put(hx+1,hy,'c');put(8,20,'D');put(12,12,'s');put(25,19,'r');put(26,19,'r');put(5,21,'r');put(20,21,'l');put(21,21,'l');put(21,22,'l');put(11,26,'l');put(12,26,'l');
 return{id:'hollow',name:'The Hollow',sub:'South of the Petal Road',bio:'blossom',tier:1,key:1,wisps:3,water:['#0a2024','#0e2a2c','#143836','#1e4a42','#3c7058'],rows:g.map(r=>r.join('')),
 legend:{',':{},E:exitTo('road','south'),T:ktTree('mossoak','fir','oldoak','fir','oak','mossoak'),K:ktTree('oldoak','mossoak','twinoak','oldoak','willow'),B:ktTree('blossom','oak','cherry','blossom','oldoak'),O:{m:2,tree:hlwGreat},i:{m:5},
  F:ktPlant(['bigfern'],{v:[0,1]}),f:ktPlant(['fern'],{solid:1,v:0}),u:ktPlant(['bigfern','fern'],{solid:1,v:0}),c:ktPlant(['toadstool'],{solid:0,v:0}),k:ktPlant(['bluebell'],{solid:0}),s:ktPlant(['mossrock'],{v:[0,1]}),
  l:Object.assign(ktPlant(['lilypad','lotus'],{solid:0}),{m:3}),r:Object.assign(ktPlant(['reeds','cattail'],{solid:0}),{m:3}),D:Object.assign(ktProp('hlwshard',{big:1,solid:0}),{m:3})},
 spawns:{start:HLWAT,north:[25,2]},nolane:[],
 // right against the lens: fern in the two bottom corners, parted as the camera comes down between them. Never in front of him
 fore(){const k=HLW.zoom/1.3,u=ch/150,L=[['bigfern',1,0,.02,1.5],['bigfern',2,0,.97,1.7]];ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;ctx.globalAlpha=.94;
  L.forEach(([n,i,v,x,z],j)=>{const im=fgOf(kgPic(n,i,v)),q=x<.5?-1:1,w=im.width*u*z*(1+k*.35),h=im.height*u*z*(1+k*.35),X=x*cw+q*k*cw*.07-(camX-TX(hx))*SC*.9*(cw>ch?1:.4);ctx.save();ctx.translate(X,ch+h*(.42+k*.12));ctx.rotate(Math.sin(T*.6+j*2)*.02-q*.12);ctx.drawImage(im,-w/2,-h,w,h);ctx.restore()});ctx.restore();ctx.imageSmoothingEnabled=false},
 firstVisit(){if(!flags.prologue)prologue()},onLoad(){hlwLoad()}}})();

// ---------- the light in it, as paint ----------
// how lit a spot is, 0 to 1: the glade, the way out, and nothing else
function hlwLit(x,y){const u=x/TW,v=y/TH,a=1-Math.hypot((u-HLWAT[0]-.5)/9.6,(v-HLWAT[1]-.9)/4.3),b=1-Math.min(rtSeg(u-.5,v-.5,HLWWALK[1],HLWWALK[2]),rtSeg(u-.5,v-.5,HLWWALK[2],HLWWALK[4]))/3.4;return Math.max(0,Math.min(1,Math.max(a*1.35,b*.9)))}
// the woods go back in steps: the edge of the glade in its own colours, then darker and bluer, and the farthest nearly mist
const HLWTN=new WeakMap();
function hlwTone(im,l){if(!im||!im.getContext)return im;let m=HLWTN.get(im);if(!m)HLWTN.set(im,m=[]);if(m[l])return m[l];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;for(const k of['fp','px','port','acc'])if(im[k]!=null)c[k]=im[k];const g=c.getContext('2d'),[mul,add]=HLWSTEP[l];g.drawImage(im,0,0);
  g.globalCompositeOperation='source-atop';if(mul){const q=g.createLinearGradient(0,0,0,im.height);q.addColorStop(0,mul[0]);q.addColorStop(1,mul[1]);g.fillStyle=q;g.fillRect(0,0,c.width,c.height)}if(add){g.fillStyle=add;g.fillRect(0,0,c.width,c.height)}return m[l]=c}
const HLWSTEP=[[['rgba(255,246,190,.1)','rgba(14,34,30,.42)'],null],[['rgba(24,56,48,.52)','rgba(8,24,26,.82)'],null],[['rgba(16,42,42,.7)','rgba(6,18,24,.9)'],null],[['rgba(10,26,30,.86)','rgba(4,12,18,.94)'],null],[['rgba(94,138,132,.34)','rgba(24,56,58,.66)'],null],[['rgba(132,176,166,.5)','rgba(60,104,100,.7)'],null]];
const hlwStep=(x,y,tx,ty)=>{const l=hlwLit(x,y-10);return ty>=30?3:ty<2?5:ty<7?(l>.25?0:4):l>.3?0:l>.02?1:2};
function hlwDress(){for(let i=clutter.length;i--;)if(clutter[i].n==='stump')clutter.splice(i,1);// no stumps, no swings, no bird boxes: nobody has been here
  for(const t of trees){t.acc=null;
   const o=t._h0||(t._h0=t.img);t.img=t.tx===HLWTREE[0]&&t.ty===HLWTREE[1]-1&&!t.out?hlwTone(o,0):hlwTone(o,hlwStep(t.x,t.y,t.tx,t.ty))}
  for(const p of props.concat(fprops)){if(!/^g_/.test(p.kind)||p.flat)continue;const im=typeof p.img==='function'?p.img():p.img;if(!im||!im.getContext)continue;const o=p._h0||(p._h0=im);p.img=hlwTone(o,p.ty>=30?3:/fern/.test(p.kind)?(hlwLit(p.x,p.y+12)>.45?1:2):0)}}
// the ground is painted once, after everything that stands on it is known: grass by how lit it is, the stones, and the pool with the wood
// hanging upside down in it
function hlwPaint(){const c=layer;if(!c||c._hlw){HLW.wet=c&&c._hlw;return}const W=MW*TW,H=MH*TH,g=c.getContext('2d'),I=g.getImageData(0,0,W,H),d=I.data,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),BY=SKD.BAY,
   Fw=tileField((x,y)=>inb(x,y)&&map[y][x]===0),n1=gnoise(rng(91),9,W,H),n2=gnoise(rng(92),3,W,H),n3=gnoise(rng(93),22,W,H),wet=c._hlw=HLW.wet=new Uint8Array(W*H),FW=tileField(isWet),
   LIT=['#24422c','#305636','#3f6c3c','#548444','#6c9c4a','#88b452','#a8ca62'].map(hex),DRK=['#0b1614','#0f1e1a','#142821','#1a3328','#23402e'].map(hex);
  // what the water has over it: the sky in the gap, and everything on the far bank, each hung from its own foot
  const mir=document.createElement('canvas');mir.width=W;mir.height=H;{const m=mir.getContext('2d'),[px,py]=HLWPOOL,X=TX(px)+20,q=m.createLinearGradient(0,18*TH,0,32*TH);q.addColorStop(0,'#1c3c38');q.addColorStop(.45,'#5c8c80');q.addColorStop(1,'#a4c8b0');m.fillStyle=q;m.fillRect(0,17*TH,W,20*TH);
    for(const s of[-1,1]){const e=m.createLinearGradient(X+s*3.2*TW,0,X+s*9*TW,0);e.addColorStop(0,'rgba(16,40,38,0)');e.addColorStop(1,'rgba(14,34,34,.95)');m.fillStyle=e;m.fillRect(s<0?0:X,17*TH,s<0?X:W-X,20*TH)}
    const L=trees.filter(t=>t.ty<19&&t.ty>4).map(t=>[t.y,t.img,t.x]).concat(props.filter(p=>p.ty<20&&/^g_/.test(p.kind)&&!p.flat).map(p=>[p.y,typeof p.img==='function'?p.img():p.img,p.x])).filter(q=>q[1]&&q[1].width).sort((a,b)=>a[0]-b[0]);
    const sh=new Map(),dim=im=>{let c=sh.get(im);if(!c){sh.set(im,c=document.createElement('canvas'));c.width=im.width+8;c.height=im.height+8;const q=c.getContext('2d');q.filter='blur(1.6px)';q.drawImage(im,4,4);q.filter='none';q.globalCompositeOperation='source-atop';q.fillStyle='rgba(18,52,50,.74)';q.fillRect(0,0,c.width,c.height)}return c};
    for(const[y,i0,x]of L){const im=dim(i0);m.save();m.translate(Math.round(x),Math.round(y));m.scale(1,-.86);m.drawImage(im,-(im.width>>1),4-im.height);m.restore()}
    const D=ktPic('p','hlwshard',{big:1}),p=props.find(p=>p.kind==='hlwshard');if(D&&p&&D.width){m.save();m.translate(p.x,p.y-3);m.scale(1,-1);m.drawImage(hlwTone(D,1),-(D.width>>1),-D.height);m.restore()}}
  const M=mir.getContext('2d').getImageData(0,0,W,H).data;
  const wv=(x,y)=>{const tx=x/TW|0,ty=y/TH|0;return FW(x,y)+(n1(x,y)*.8+n2(x,y)*.2-.5)*.42-.05-(inb(tx,ty)&&isLand(tx,ty)?.13:0)},WV=new Float32Array(W*H),lap=x=>Math.max(0,3.4+3.2*Math.sin(x*.043+1)+2.2*Math.sin(x*.101)+1.2*Math.sin(x*.23+2));for(let y=17*TH;y<37*TH;y++)for(let x=0;x<W;x++)WV[y*W+x]=wv(x,y>26*TH?y:y-lap(x));
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(waterFoam&&waterFoam[y])waterFoam[y][x]=null;// this shore is its own shape
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,w=WV[i],b=(BY[y&3][x&3]/16-.5);let q;
    if(w>=.5){wet[i]=1;const e=(w-.5)*22,up=y>3&&WV[i-W*2]<.5;
      if(up){q=y>3&&WV[i-W]<.5?[44,40,28]:[18,24,20]}
      else{const row=y>>1,sh=Math.round((n2(y*3%W,row)-.5)*3.4*Math.min(1,e*.2)+Math.sin(y*.9+n3(x,y)*9)*(1.1+Math.min(2.4,e*.02))),j=(y*W+Math.max(0,Math.min(W-1,x+sh)))*4,k=Math.min(.86,.42+e*.03),deep=[10,34,36];q=[0,1,2].map(a=>deep[a]*(1-k)+M[j+a]*k);
        if(e<2.2)q=q.map((v,a)=>v*.6+[70,104,78][a]*.4);if(n2(x*.35|0,y*2)>.8&&e>4)q=q.map(v=>v+16);q=q.map(v=>v+b*7)}}
    else{const L=hlwLit(x,y),v=Fw(x,y>17*TH&&y<26*TH?Math.max(17*TH,y-lap(x)):y)+(n1(x,y)-.5)*.34+(n2(x,y)-.5)*.14,on=v>.5;
      if(on){const s=L*4.4+1+(n3(x,y)-.5)*2.6+(n2(x,y)-.5)*1.3+b*.9-(v<.62?1.2:0);q=LIT[Math.max(0,Math.min(6,Math.round(s)))]}
      else{const s=1+(n1(x,y)-.5)*2.4+(n2(x,y)-.5)*1.6+b*.7+L*1.1-(v>.4?1.1:0);q=DRK[Math.max(0,Math.min(4,Math.round(s)))]}}
    const j=i*4;d[j]=q[0];d[j+1]=q[1];d[j+2]=q[2];d[j+3]=255}
  g.putImageData(I,0,0);const R=rng(77);
  // short grass, and flowers no taller than a boot, where the light falls
  for(let k=0;k<900;k++){const x=R()*W|0,y=R()*H|0,L=hlwLit(x,y);if(wet[y*W+x]||Fw(x,y)<.62||L<.12)continue;g.fillStyle=R()<.5?'#b8d672':L>.5?'#8cb854':'#5c8a46';g.fillRect(x,y-2,1,2);g.fillRect(x+2,y-1,1,1);if(R()<.07&&L>.4){g.fillStyle=R()<.6?'#fbf4e4':'#f0b4cc';g.fillRect(x-1,y-3,3,1);g.fillRect(x,y-4,1,3);g.fillStyle='#f0c848';g.fillRect(x,y-3,1,1)}}
  for(let k=0;k<26;k++){const a=R()*6.283,X=TX(HLWAT[0])+Math.cos(a)*(6.2+R()*1.6)*TW,Y=(HLWAT[1]+1.1+Math.sin(a)*(2.3+R()*.8))*TH,c=[['#fbf4e4','#f0c848'],['#f0b4cc','#fff4f8'],['#b8a8f4','#f4ecff']][k%3];for(let j=0;j<9;j++){const x=X+(R()-.5)*26|0,y=Y+(R()-.5)*11|0;if(x<2||y<4||x>W-3||y>H-2||wet[y*W+x]||Fw(x,y)<.58)continue;g.fillStyle='#3c6c38';g.fillRect(x,y-1,1,2);g.fillStyle=c[0];g.fillRect(x-1,y-3,3,1);g.fillRect(x,y-4,1,3);g.fillStyle=c[1];g.fillRect(x,y-3,1,1)}}
  // the stones: they were the floor of something, and they still go where they went
  const P=HLWWALK,st=(X,Y,r,s)=>{const C=['#3a4238','#6c7466','#8e9684','#b2b8a2','#ccd0ba'];for(let y=-r;y<=r;y++)for(let x=-r*1.5|0;x<=r*1.5;x++){const a=Math.atan2(y,x/1.5),e=r*(.86+.16*Math.sin(a*3+s*9)+.08*Math.sin(a*5+s*31)),D=Math.hypot(x/1.5,y);if(D>e)continue;const xx=X+x,yy=Y+y;if(xx<0||yy<0||xx>=W||yy>=H||wet[yy*W+xx])continue;const l=hlwLit(xx,yy),m=n2(xx,yy);let i=2+(l>.35?1:0)+(y<-e*.45?1:0)+(m>.72?-1:0);if(D>e-1.1)i=y>0?0:Math.min(i,2);g.fillStyle=m>.77&&D<e-1?'#5e8a44':C[Math.max(0,Math.min(4,i))];g.fillRect(xx,yy,1,1)}g.fillStyle='rgba(10,24,16,.4)';g.fillRect(X-r,Y+r,r*2,1)};
  for(let i=0,n=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],l=Math.hypot((b[0]-a[0])*TW,(b[1]-a[1])*TH);for(let q=6;q<l;q+=12,n++){const k=q/l,o=(n%2?-1:1)*(4+R()*3),dx=(b[0]-a[0])*TW/l,dy=(b[1]-a[1])*TH/l;if(R()<.1)continue;st(Math.round(TX(a[0]+(b[0]-a[0])*k)-dy*o*1.3),Math.round((a[1]+(b[1]-a[1])*k)*TH+11+dx*o),4+(R()*2.4|0),R())}}}

// ---------- the air in it, every frame ----------
// what is in the water now: him, and Inch's light; and the rain on it
C6.gr.push(()=>{if(!hlwHere()||!HLW.wet)return;const W=MW*TW,in_=(x,y)=>{x|=0;y|=0;return x>=0&&y>=0&&x<W&&y<MH*TH&&HLW.wet[y*W+x]};
  if(state==='play'&&!(HLW.on&&HLW.st<2))for(const h of alive()){const im=heroImg(h);if(!im||!im.width||h.ry<15.2)continue;const x=Math.round((h.rx+h.lx)*TW+12),y0=Math.round((h.ry+h.ly)*TH+TH-1),hh=im.height-(im.fp||0);ctx.globalAlpha=.55;for(let k=0;k<hh;k+=2){const y=y0+k;if(!in_(x,y))continue;ctx.drawImage(im,0,hh-k-2,im.width,2,Math.round(x-im.width/2+Math.sin(T*2.6+y*.45)*(1+k*.02)),y,im.width,2)}}
  ctx.globalAlpha=1;const ry=tock.y+44;ctx.globalCompositeOperation='lighter';if(flags.prologue&&in_(tock.x,ry)){const im=glowOf('190,230,255');for(let k=0;k<3;k++){ctx.globalAlpha=.42-.1*k;ctx.drawImage(im,tock.x-9+Math.sin(T*2.4+k*2)*2,ry-7+k*7,18,11)}}
  // light sliding on the pool
  for(let i=0;i<30;i++){const h=hash(i*7,31),y=(18.8+h*13)*TH|0,x=(9+hash(i,5)*16)*TW+Math.sin(T*.35+i*2.1)*16|0,a=Math.sin(T*(.7+h*.6)+i*1.9);if(a<.1||!in_(x,y)||!in_(x+9,y))continue;ctx.globalAlpha=a*.36;ctx.fillStyle='#d8f0d0';const w=5+h*11|0;ctx.fillRect(x,y,w,1);ctx.fillRect(x+3,y+2,w*.5|0,1)}
  ctx.globalCompositeOperation='source-over';ctx.lineWidth=1;const rn=CSC.live?CSC.rain:0;if(rn>.05)for(let i=0;i<26;i++){const p=T*1.15+i*.37,k=p%1,s=Math.floor(p),x=(5+hash(s*3+i,17)*24)*TW,y=(18.4+hash(i*5,s)*14.5)*TH;if(!in_(x,y))continue;ctx.globalAlpha=(1-k)*.5*rn;ctx.strokeStyle='#cfeade';ctx.beginPath();ctx.ellipse(x,y,1+k*8,.6+k*4.4,0,0,6.283);ctx.stroke()}ctx.globalAlpha=1});
const hlwHere=()=>!!cur&&cur.id==='hollow'&&state!=='title';
const hlwMistC=(()=>{let c;return()=>{if(c)return c;c=document.createElement('canvas');c.width=192;c.height=48;const g=c.getContext('2d'),n=gnoise(rng(7),26,192,48),m=gnoise(rng(8),9,192,48),I=g.createImageData(192,48);for(let y=0;y<48;y++)for(let x=0;x<192;x++){const e=Math.max(0,1-Math.pow(Math.abs(x-96)/96,2))*Math.max(0,1-Math.pow(Math.abs(y-26)/24,2)),a=Math.max(0,(n(x,y)*.7+m(x,y)*.3-.22))*e*1.5;I.data.set([196,224,212,Math.min(255,a*255)],(y*192+x)*4)}g.putImageData(I,0,0);return c}})();
const hlwBeamC=(()=>{let c;return()=>{if(c)return c;c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d'),I=g.createImageData(64,128),n=gnoise(rng(9),7,64,8);for(let y=0;y<128;y++)for(let x=0;x<64;x++){const v=y/128,u=(x-32)/(18+13*v);if(Math.abs(u)>1)continue;const a=(1-u*u)*(.45+.75*n(x/(.6+.4*v)|0,2))*Math.min(1,v*2.4)*(v>.86?(1-v)/.14:1);I.data.set([255,240,188,Math.min(255,a*235)],(y*64+x)*4)}g.putImageData(I,0,0);return c}})();
// beams: where each one lands (tiles), how wide, how strong, how fast it breathes
const HLWBEAM=[[16.4,15.6,2.6,1,.41],[13,16.2,1.5,.5,.3],[20.6,15.2,1.7,.6,.36],[25.2,9.5,2,.75,.33],[25.2,3.4,2.6,1,.27],[17.6,21.6,2.4,.45,.25]];
C6.ov.unshift(()=>{if(!hlwHere())return;const Z=y=>C3.active||c3On()?c3S(y):SC*(1+JX.zoom),mist=hlwMistC(),beam=hlwBeamC(),A=Math.max(.35,dayLight());ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;
  // the far trees go off into it, and there is no sky, only more of it
  {const a=w2s(TX(17),-4*TH)[1],b=w2s(TX(17),8*TH)[1],k=P.ry<8&&!HLW.on?.6:1;if(b>0){const g=ctx.createLinearGradient(0,Math.min(a,b-1),0,b);g.addColorStop(0,'rgba(150,190,176,'+.78*A*k+')');g.addColorStop(.35,'rgba(140,182,168,'+.4*A*k+')');g.addColorStop(1,'rgba(130,172,160,0)');ctx.fillStyle=g;ctx.fillRect(0,0,cw,b)}}
  for(const[x,y,w,h,s,al]of[[9,6,15,3.4,.05,.5],[26,8.5,13,3,.07,.34],[8,11.4,11,2.4,.06,.34],[11,20,15,2,.045,.42],[23,23.5,15,2.4,.06,.42],[12,28,17,3,.05,.4],[19,33.5,26,4.4,.04,.7]]){const X=TX(x+Math.sin(T*s+x)*2.6),q=w2s(X,y*TH),z=Z(y*TH),W=w*TW*z,H=h*TH*z*1.5;ctx.globalAlpha=al*A*(.8+.2*Math.sin(T*.23+y));ctx.drawImage(mist,q[0]-W/2,q[1]-H*.72,W,H)}
  ctx.globalCompositeOperation='lighter';
  for(const[x,y,w,s,f]of HLWBEAM){const q=w2s(TX(x-.5),y*TH),z=Z(y*TH),W=w*TW*z*1.5,H=z*190,l=(q[0]-cw/2)/cw;if(q[0]<-W||q[0]>cw+W)continue;ctx.globalAlpha=Math.max(0,s*A*(HLW.on&&y>12?.62:1)*(.36+.13*Math.sin(T*f+x)+.05*Math.sin(T*f*2.7)));ctx.save();ctx.translate(q[0],q[1]+z*6);ctx.transform(1,0,-.24-l*.12,1,0,0);ctx.drawImage(beam,-W/2,-H,W,H);ctx.restore()}
  // dust and seed in the beams, sharp where he stands; and some of it much nearer to us, and out of focus
  ctx.fillStyle='#fff4c8';for(let i=0;i<44;i++){const B=HLWBEAM[i%6],h=hash(i,3),k=(T*(.02+h*.03)+hash(i,9))%1,y=B[1]*TH-6+hash(i,4)*10,x=TX(B[0]-.5)+(hash(i,7)-.5)*B[2]*30+Math.sin(T*.4+i)*7+k*16,z=Z(y),q=w2s(x,y),s=Math.max(1,Math.round(z*(h<.25?1.5:.8)));ctx.globalAlpha=Math.sin(k*3.14)*(.45+.45*Math.sin(T*1.3+i*2));if(ctx.globalAlpha<.05)continue;ctx.fillRect(Math.round(q[0]),Math.round(q[1]-(1-k)*74*z),s,s)}
  const bk=glowOf('220,240,190');for(let i=0;i<9;i++){const h=hash(i,21),x=((hash(i,22)+T*(.006+h*.006)-camX*.0022)%1+1)%1,y=((hash(i,23)-T*.008)%1+1)%1,s=Math.min(cw,ch)*(.05+h*.08);ctx.globalAlpha=(.1+.08*Math.sin(T*.5+i*2))*A;ctx.drawImage(bk,x*cw-s/2,y*ch*.9-s/2,s,s)}
  ctx.restore()});
C3MAPS.add('hollow');TONE.hollow=.3;OST_PLACE.hollow='field';
// the road runs on off the bottom of its map, and now it goes somewhere
{const R=MAPS.road,L=R.rows.map(r=>[...r]);if(L[33][12]!=='.'||L[32][12]!=='='||R.legend.Y)throw new Error('the south end of the road has changed');for(const x of[11,12,13])L[33][x]='Y';R.rows=L.map(r=>r.join(''));R.legend.Y=exitTo('hollow','north');R.spawns.south=[12,31];R.firstVisit=()=>{if(!flags.prologue){flags.prologue=2;qs.main=0}}}

function hlwLoad(){Object.assign(HLW,{on:0,leaf:null,brd:null,zoom:0});if(state==='title')return;gvBeyond([ktTree('oak','fir','mossoak'),ktTree('oldoak','fir','mossoak')],[-1,-1]);
  {const k=MAPS.hollow.legend.T.tree;for(let y=-3;y<1;y++)for(let x=-2;x<MW+2;x++)if((x+y*2)%2&&(y<-1||Math.abs(x-25)>1)){const t=treeOf(k,x+50,y+50),q=hash(x+31,y+47);trees.push({raw:t,img:treeAged(t),x:TX(x)+(q*8|0)-4,y:FY(y)+2,tx:x,ty:y,ph:q*6,out:1})}}
  hlwDress();hlwPaint();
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
function hlwFrame(dt){// a save from when the wood was laid out differently
  if(hlwHere()&&P&&map&&map[P.y]&&map[P.y][P.x]&&!HLW.on&&!cutscene)placeParty(...HLWAT);
  if(!HLW.on){if(HLW.zoom){HLW.zoom=Math.max(0,HLW.zoom-dt*.7);JX.hold=HLW.zoom}return}if(!hlwLive()){HLW.on=0;if(cur.id!=='hollow')HLW.zoom=JX.hold=0;return}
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
function hlwFright(dt,hx,hy){const h=leader(),w=HLW.w+=dt,on=(s,f)=>{if(w>=s&&!HLW.did[s]){HLW.did[s]=1;f()}},A=HLW.from,hide=[TX(19)+8,FY(11)+6,17],back=[TX(18)+9,FY(15),31];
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
  if(CSC.black<.95){if(HLW.leaf==='in'&&HLW.st===0)D(HLWLEAF,HLW.in[0],HLW.in[1],HLW.in[2]+9+Math.sin(T*2.4)*1.6,Math.sin(T*2.2)*.09);else if(HLW.leaf&&HLW.leaf.t!=null)D(HLWLEAF,HLW.leaf.x,g,HLW.leaf.h,HLW.leaf.h?Math.sin(HLW.leaf.t*3.4)*.5:.1);
   if(HLW.brd)D(BIRD[Math.floor(T*12)%3],HLW.brd.x,g,HLW.brd.h)}});
C6.fr.push(hlwFrame);
