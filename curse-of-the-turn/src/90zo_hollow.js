// ================= The Hollow: where he has been standing (STORY.md, C01.2) =================
// South of the Petal Road and lower down there is a clearing nobody comes to. Something came down here two hundred and forty years
// ago, and the wood has been closing over it ever since: a piece of a dial on edge in the ferns, a pool, a great tree, and one more
// mossy stone, which is him. Inch found him a long time ago. He is Inch's best friend. Inch brings him things.
// HLW: on (playing) · t (seconds in) · in (where Inch is, in pixels) · st (0 finding, 1 asking, 2 waking) · w3 (which of the three things are on him) · ck (how far he has cracked) · off (when it all came off)
const HLW={on:0,t:0,st:0,in:null,zoom:0,ev:0,off:null,ck:0,w3:null,cam:null,pic:{}},HLWAT=[17,15],HLWTREE=[17,12];
const HLWMOSS=['#17301a','#244a22','#3a6a2a','#5c9036','#8ab84a','#c0dc74'];
const HLWPAL={leaf:['#0c1a12','#162e1e','#28492e','#42693c','#668c4c','#96b06c'],stone:['#262c2a','#444a46','#686e66','#8f948a','#abaea2','#c6c8ba'],fern:['#0e2018','#173023','#244530','#3a6040'],gold:['#4e4428','#7c6c3c','#a8945a','#cdbd86'],white:['#a8aa98','#ccccb8','#e2e0cc'],rose:['#7c5a62','#a07a80','#c0a09e'],blue:['#565c7c','#7a80a0','#a0a6b8']};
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
 put(hx-4,hy-1,'k');put(hx+3,hy-1,'c');put(8,20,'D');put(12,12,'s');put(25,19,'r');put(26,19,'r');put(5,21,'r');put(20,21,'l');put(21,21,'l');put(21,22,'l');put(11,26,'l');put(12,26,'l');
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

function hlwLoad(){Object.assign(HLW,{on:0,off:null,ck:0,w3:null,zoom:0});if(state==='title')return;gvBeyond([ktTree('oak','fir','mossoak'),ktTree('oldoak','fir','mossoak')],[-1,-1]);
  {const k=MAPS.hollow.legend.T.tree;for(let y=-3;y<1;y++)for(let x=-2;x<MW+2;x++)if((x+y*2)%2&&(y<-1||Math.abs(x-25)>1)){const t=treeOf(k,x+50,y+50),q=hash(x+31,y+47);trees.push({raw:t,img:treeAged(t),x:TX(x)+(q*8|0)-4,y:FY(y)+2,tx:x,ty:y,ph:q*6,out:1})}}
  hlwDress();hlwPaint();
  Object.assign(CSC,{live:0,over:null,wheel:null,wagon:null,fight:null});if(!cartOn())return hlwMark();
  if(flags.tut===0&&flags.prologue)flags.tut=1;CSC.live=1;CSC.rain=1;if(flags.tut)return hlwMark();
  Object.assign(HLW,{on:1,t:0,st:0,ev:0,ck:0,w3:[0,0,0],cam:null,in:hlwPos(0)})}
// what is left when he has gone: two bare places in the moss, and the leaf
// torn moss in a ring, and in the middle the two bare places where his feet were
const HLWFEET=(()=>{const c=document.createElement('canvas');c.width=60;c.height=20;const g=c.getContext('2d'),L=HLWPAL.leaf,P=(x,y,q)=>{g.fillStyle=q;g.fillRect(x|0,y|0,1,1)};for(let y=0;y<20;y++)for(let x=0;x<60;x++){const q=Math.hypot((x-30)/28,(y-10)/8.6)+(hash(x*3,y*5)-.5)*.3,h=hash(x,y*7);if(q>1||q<.5&&h<.8)continue;if(q>.86&&h<.5)continue;P(x,y,L[Math.max(1,Math.min(5,Math.round(2.6-(y-10)*.08+(h-.5)*2.6)))])}
 for(const[x,y]of[[23,8],[33,9]]){g.fillStyle='#3a3a28';g.fillRect(x+1,y-1,3,7);g.fillRect(x,y,5,5);g.fillStyle='#565240';g.fillRect(x+1,y,3,4)}for(const[x,y]of[[12,12],[44,6],[50,12],[19,4],[38,15]]){P(x,y,HLWPAL.stone[4]);P(x+1,y,HLWPAL.stone[3]);P(x,y+1,HLWPAL.stone[2])}for(const[x,y,k]of[[9,8,'white'],[47,14,'rose'],[27,17,'white'],[41,3,'blue']]){const q=HLWPAL[k];P(x-1,y,q[2]);P(x+1,y,q[1]);P(x,y-1,q[2]);P(x,y+1,q[1]);P(x,y,HLWPAL.gold[2])}return c})();
// what stays there afterwards; the crown lies where it came down
function hlwMark(all){const L=props.concat(fprops),[x,y]=HLWAT;if(!L.some(p=>p.kind==='hlwfeet'))fprops.push({img:HLWFEET,kind:'hlwfeet',x:TX(x),y:FY(y)+7,tx:x,ty:y,ph:0,pid:'phlwfeet',flat:1});
  if(all!==0&&!L.some(p=>p.kind==='hlwcrown'))fprops.push({img:HLWA.crown,kind:'hlwcrown',x:TX(x)+HLWDOWN[0],y:FY(y)+HLWDOWN[1]+1,tx:x+1,ty:y,ph:0,pid:'phlwcrown',flat:1})}
Object.assign(FL,{hlwfeet:{n:'Where You Stood',d:()=>'Two bare places in the moss, side by side.',acts:[]},hlwcrown:{n:'A Crown',d:()=>'Briar and small flowers, grown round a ring of dull gold. There are hours marked on the inside.',acts:[]},hlwshard:{n:'A Piece of a Dial',d:()=>'An arc of something much bigger, with the hours let into it. The moss is thickest on the broken edge.',acts:[]}});

// ---------- him, under all of it ----------
function hlwStatue(h,lf,ready){const w=HLW.w3||[1,1,1],c=Math.round(Math.max(0,Math.min(1,HLW.ck||0))*12)/12,k=(ready?'L':'r')+w.map(Number).join('')+c;const im=HLW.pic[k]||(HLW.pic[k]=hlwGrow(stoneOf(lf),w,c));HLW.pic.base=im;return im}
// The wood has had two hundred and forty years. His head, his shoulders and one hand are still stone; from the chest down he
// is a bank of leaf and ivy with ferns behind it. What Inch has given him has grown in, or faded, until it is all one thing.
// w: [first flower, second flower, crown] on him yet · ck: 0..1, how far the light has cracked him
function hlwGrow(st,w,ck){const EX=26,PT=12,PB=7,W=st.width+EX*2,H=st.height+PT+PB,fp=(st.fp||0)+PB,c=document.createElement('canvas');c.width=W;c.height=H;c.fp=fp;c.px=st.px||1;c.port=st.port;const g=c.getContext('2d'),t0=document.createElement('canvas');t0.width=W;t0.height=H;const tg=t0.getContext('2d');tg.drawImage(st,EX,PT);
  const src=tg.getImageData(0,0,W,H).data,SA=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&src[(y*W+x)*4+3]>90,I=g.getImageData(0,0,W,H),d=I.data,gy=H-fp-1,rgb=q=>{const v=parseInt(q.slice(1),16);return[v>>16,v>>8&255,v&255]},PL={};for(const k in HLWPAL)PL[k]=HLWPAL[k].map(rgb);
  const set=(x,y,q)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||!q)return;const i=(y*W+x)*4;d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255},A=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>0,pk=(L,i)=>L[Math.max(0,Math.min(L.length-1,Math.round(i)))],R=rng(23),nf=gnoise(rng(18),2.4,W,H),nz=gnoise(rng(17),6,W,H);
  let y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(SA(x,y)){y0=Math.min(y0,y);y1=Math.max(y1,y)}const hh=y1-y0;
  const cx=(()=>{let s=0,n=0;for(let y=y0;y<y0+hh*.27;y++){let b=0,e=0;for(let x=0,q=0;x<=W;x++)if(x<W&&SA(x,y))q++;else{if(q>b){b=q;e=x}q=0}if(b>7){s+=(e-b/2)*b;n+=b}}return Math.round(s/n)})(),hy=(()=>{let y=y0;while(y<y1&&!SA(cx,y))y++;return y})(),u=gy-hy;
  // ferns standing up behind him, in his shade
  const frond=(x,y,a,L,b)=>{for(let k=0;k<L;k++){const q=k/L,an=a+b*q*q,X=x+Math.cos(an)*k,Y=y-Math.sin(an)*k,n=Math.max(0,Math.round((1-q)*3.4*Math.min(1,q*5)));set(X,Y,PL.fern[2]);if(k%2===0)for(let j=1;j<=n;j++){const s=Math.sin(an),o=Math.cos(an);set(X-s*j+o*j*.5,Y-o*j-s*j*.5,PL.fern[j===n?3:2]);set(X+s*j+o*j*.5,Y+o*j-s*j*.5,PL.fern[1])}}};
  for(const[x,a,L,b]of[[-7,2.3,23,.7],[-4,1.95,27,.55],[6,1.2,26,-.55],[9,.85,23,-.7],[-11,2.7,19,.5],[12,.45,18,-.5]])frond(cx+x,gy-6,a,L,b);
  // the stone that still shows: worn, and greener the lower it goes
  const bot=hy+Math.round(u*.66),half=y=>{const t=(y-hy)/u;return t<.34?10:10.5};
  for(let y=hy-3;y<bot;y++)for(let x=0;x<W;x++){if(!SA(x,y)||Math.abs(x-cx)>half(y))continue;const l=src[(y*W+x)*4]/196,t=(y-hy)/u;set(x,y,pk(PL.stone,.5+l*4.4+(nf(x,y)-.5)*1.3-(t>.32?.6:0)))}
  // his face: asleep. It is kept plain, and the moss leaves it alone
  {const e=hy+Math.round(u*.215),D=PL.stone[0];for(let y=-3;y<=5;y++)for(let x=-4;x<=5;x++){const q=Math.hypot((x-.5)/5.2,(y-1)/5);if(q>1||!SA(cx+x,e+y))continue;set(cx+x,e+y,pk(PL.stone,(x<-2?2.9:x>3?3.1:4)-(y>3?.9:0)+(y<-1?.4:0)+(nf(cx+x,e+y)-.5)*.7))}
   for(const x of[-3,-2,2,3])set(cx+x,e,D);set(cx-3,e-1,PL.stone[2]);set(cx+3,e-1,PL.stone[2]);set(cx,e+1,PL.stone[2]);set(cx,e+2,PL.stone[2]);set(cx+1,e+2,PL.stone[5]);set(cx-1,e+4,PL.stone[1]);set(cx,e+4,PL.stone[1]);set(cx+1,e+4,PL.stone[1])}
  // the arm he was holding out, and what hangs from it
  const X=cx-8,Y=hy+Math.round(u*.43),arm=[];for(let i=0;i<=12;i++){const x=X-i,y=Y-Math.round(i*.2),n=i<4?6:i<9?5:4;arm.push([x,y]);for(let q=0;q<n;q++)set(x,y+q,pk(PL.stone,q===0?4.2:q===n-1?1:2.8+(nf(x,y+q)-.5)))}
  {const[x,y]=arm[12];for(const[a,b,k]of[[-1,0,3],[-1,1,2],[-1,2,1],[-2,0,4],[-2,1,2],[-3,-1,4],[-4,-1,4],[-3,1,3],[-4,2,3],[-5,2,2],[-2,3,2],[-3,4,1],[-1,-1,4],[-1,-2,4]])set(x+a,y+b,PL.stone[k])}
  const hand=[arm[12][0]-3,arm[12][1]+1];
  // a clump of small leaves, lit from up on the left
  const clump=(x,y,r,k,sq)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const q=Math.hypot(i,j/(sq||.8))/r;if(q>1+(hash(x+i*3,y+j*5)-.6)*.36)continue;const h=hash((x+i)*5+1,(y+j)*7+3);set(x+i,y+j,pk(PL.leaf,2.5+(k||0)-(i*.55+j*.95)/r*1.5+(h<.15?-1.1:h>.87?.9:0)))}};
  // moss: a cap of it on his hair, and thick along the shoulders and the arm
  for(let x=cx-9;x<=cx+9;x++){let y=hy-4;while(y<hy+12&&!A(x,y))y++;const e=Math.abs(x-cx),n=e<6?3+(nf(x,2)*2.4|0):6+(nf(x,2)*4|0);for(let q=0;q<n;q++)if(SA(x,y+q))set(x,y+q,pk(PL.leaf,4.4-q*.62+(hash(x,q)-.5)*1.5));if(hash(x*3,1)<.5)set(x,y-1,PL.leaf[4])}
  for(const[x,y]of arm){const i=X-x;if(i<10)for(let q=-1;q<(hash(x,7)<.45?3:2);q++)set(x,y+q,pk(PL.leaf,4-q*.8+(hash(x,q+5)-.5)*1.6))}
  for(const[x,y,r,k]of[[-7,.4,4,.5],[8,.41,4,-.1],[10,.5,5,-.4],[-9,.52,4,.1]])clump(cx+x,Math.round(hy+u*y),r,k);
  // the bank he is standing in
  for(let q=0;q<46;q++){const t=q/45,sp=7+t*t*11,x=cx+(R()*2-1)*sp,y=hy+u*(.63+t*.37)-(1-Math.pow(Math.abs(x-cx)/(sp+1),2))*2+Math.pow(Math.abs(x-cx)/24,2)*3,r=3+R()*2.2;clump(Math.round(x),Math.min(gy-1,Math.round(y)),Math.round(r),-(x-cx)/26+(1-t)*.3-.15)}
  // ivy: up out of the bank, over the stone, and down again off the arm
  const leaf=(x,y,k)=>{set(x,y,PL.leaf[k]);set(x+1,y,PL.leaf[k-1]);set(x,y+1,PL.leaf[k-1]);set(x-1,y,PL.leaf[k+1>5?5:k+1])},vine=(L,f)=>{for(let i=0;i<L.length-1;i++){const[a,b]=L[i],[p,q]=L[i+1],n=Math.max(Math.abs(p-a),Math.abs(q-b));for(let j=0;j<n;j++){const x=a+(p-a)*j/n,y=b+(q-b)*j/n;set(x,y,[58,54,38]);if((j+i*2)%3===0)leaf(Math.round(x)+(j%2?1:-1),Math.round(y),f+(j%4===0?1:0))}}};
  const V=(x,t)=>[cx+x,Math.round(hy+u*t)];vine([V(7,.86),V(9,.7),V(5,.58),V(8,.46),V(7,.34)],3);vine([V(-6,.88),V(-3,.72),V(-7,.6),V(-9,.46)],3);
  for(const[i,n]of[[3,7],[6,12],[10,8]]){const[x,y]=arm[i];for(let q=0;q<n;q++){const X2=x+Math.round(Math.sin(q*.6+i)*.9);set(X2,y+4+q,q%2?PL.leaf[2]:[58,54,38]);if(q%3===1)leaf(X2,y+4+q,q>n-3?4:3)}}
  // a flower, as faded as everything else: five petals, or a small bell
  const fl=(x,y,p,s)=>{x=Math.round(x);y=Math.round(y);if(s){set(x,y-1,p[1]);set(x-1,y,p[2]);set(x,y,p[1]);set(x+1,y,p[1]);set(x-1,y+1,p[1]);set(x+1,y+1,p[0]);set(x,y-2,PL.leaf[4]);return}set(x,y-1,p[2]);set(x-1,y,p[2]);set(x+1,y,p[1]);set(x,y+1,p[1]);set(x,y,PL.gold[2])};
  // Inch's oldest present: a string of snail shells and acorn cups. The string has rooted
  {const n=16,b=[];for(let i=0;i<=n;i++){const q=i/n*2-1;b.push([cx+q*9.4,hy+u*.4+Math.pow(1-q*q,.8)*8.4])}for(let i=0;i<n;i++){const[a,e]=b[i],[p,q]=b[i+1];for(let j=0;j<3;j++){set(a+(p-a)*j/3,e+(q-e)*j/3+1,PL.leaf[0]);set(a+(p-a)*j/3,e+(q-e)*j/3,[92,84,58])}}
   for(let i=0;i<7;i++){const q=(i-3)/3.5,x=Math.round(cx+q*9.4),y=Math.round(hy+u*.4+Math.pow(1-q*q,.8)*8.4),C=i%2?[[92,80,56],[150,132,98]]:[[128,124,108],[204,200,180]];if(i===3){for(const[a,e,k]of[[-1,1,[176,162,130]],[0,1,[222,214,190]],[1,1,[150,132,98]],[-1,2,[150,132,98]],[0,2,[112,96,68]],[1,2,[128,110,80]],[0,3,[92,80,56]]])set(x+a,y+e,k);for(const[a,e]of[[-2,2],[2,2],[-1,3],[1,3],[0,4]])set(x+a,y+e,PL.leaf[0]);continue}set(x,y,C[1]);set(x+1,y,C[0]);set(x,y+1,C[0]);set(x+1,y+1,PL.leaf[0]);set(x,y+2,PL.leaf[0]);set(x-1,y+1,PL.leaf[0])}
   leaf(cx-8,Math.round(hy+u*.5),4);leaf(cx+6,Math.round(hy+u*.55),3)}
  // the flowers that took: a drift down one side, a few in the bank
  for(const[x,t,k,q]of[[-12,.42,'rose'],[-8,.74,'white'],[-11,.8,'rose'],[-6,.83,'white'],[10,.72,'blue',1],[13,.79,'blue',1],[13,.9,'white'],[-15,.92,'rose']])fl(cx+x,hy+u*t,PL[k],q);
  const on={f1:[cx-9,Math.round(hy+u*.5)],f2:[cx+8,Math.round(hy+u*.37)],crown:[cx,hy+2]};
  if(w[0]){fl(on.f1[0],on.f1[1],PL.white);leaf(on.f1[0]+2,on.f1[1]+1,3)}if(w[1]){fl(on.f2[0],on.f2[1],PL.blue,1);fl(on.f2[0]+1,on.f2[1]+3,PL.blue,1);leaf(on.f2[0]-2,on.f2[1]+1,3)}
  // grass at the foot of it, and no hard edge there: it goes into the ground
  for(let x=cx-27;x<=cx+27;x++){const e=1-Math.abs(x-cx)/28,n=1+(hash(x*3,11)*5*Math.sqrt(e)|0);if(hash(x,13)<.25)continue;for(let q=0;q<n;q++)set(x+(q>2?hash(x,3)<.5?1:-1:0),gy+1+(hash(x,17)*2.4*e|0)-q,q===n-1?[142,166,92]:q?[104,136,68]:[84,114,58])}
  if(w[2]){const yy=x=>hy+Math.round(3.4-Math.pow(Math.abs(x)/8,2)*2.4);for(let x=-8;x<=8;x++){const y=yy(x);set(cx+x,y,PL.gold[x<-5?2:x<-1?3:x<4?2:1]);set(cx+x,y+1,Math.abs(x)<7?PL.stone[1]:PL.gold[0])}
    for(let x=-8;x<=8;x++){const y=yy(x)-1,h=hash(x*5,3);set(cx+x,y,PL.leaf[2+(h*2.4|0)]);if(h>.3)set(cx+x,y-1,PL.leaf[3+(hash(x,8)*2|0)]);if(h<.2)set(cx+x,y+1,PL.leaf[3])}
    // leaves standing up round it, so that it is a crown and not a cap
    for(const[x,n,o]of[[-8,3,-.7],[-4,4,-.35],[0,6,0],[4,4,.35],[8,3,.7]])for(let q=0;q<n;q++){const X=cx+x+Math.round(q*o),y=yy(x)-2-q;set(X,y,PL.leaf[q===n-1?5:q>1?4:3]);if(q>0&&q<n-1)set(X+(x>0?-1:1),y,PL.leaf[2])}
    for(const[x,k,z]of[[-6,'white',0],[-2,'rose',0],[2,'white',0],[6,'blue',0]])fl(cx+x,yy(x)-1-z,PL[k])}
  // a dark line round it, softer than on things that were put here; none along the ground
  {const pre=new Uint8ClampedArray(d),PA=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&pre[(y*W+x)*4+3]>0;for(let y=0;y<gy-3;y++)for(let x=0;x<W;x++)if(!PA(x,y)&&(PA(x-1,y)||PA(x+1,y)||PA(x,y-1)||PA(x,y+1)))set(x,y,[20,36,26])}
  // the light getting out: down from the crown, across his face, over the chest and along the arm
  if(ck>0)for(const[f,L]of[[0,[[1,.06],[-1,.12],[2,.18],[0,.27],[3,.33],[1,.42],[-3,.5],[0,.6],[-2,.72]]],[.22,[[2,.18],[6,.22],[8,.28]]],[.45,[[1,.42],[6,.47],[8,.56],[5,.66]]],[.4,[[-3,.5],[-8,.45],[-13,.45],[-19,.4],[-23,.38]]],[.7,[[0,.6],[5,.72],[3,.84]]]]){let q=(ck-f)/(1-f)*1.0;if(q<=0)continue;q*=L.length-1;for(let i=0;i<Math.min(q,L.length-1);i++){const[a,b]=L[i],[p,e]=L[i+1],m=Math.min(1,q-i),n=Math.ceil(Math.max(Math.abs(p-a),Math.abs(e-b)*u));for(let j=0;j<=n*m;j++){const x=Math.round(cx+a+(p-a)*j/n),y=Math.round(hy+(b+(e-b)*j/n)*u);if(!A(x,y))continue;const I=(y*W+x)*4,st0=d[I]>d[I+1]*.94;if(st0)set(x,y,[250,232,184]);else if(hash(x*7,y*3)<.55)set(x,y,[196,190,122])}}}
  g.putImageData(I,0,0);c.cx=cx;c.hx=cx;c.hy=hy;c.hh=u;c.gy=gy;c.hand=hand;c.on=on;
  return c}

// ---------- what Inch brings today ----------
// two flowers; and a ring of dull gold off the old dial, that a briar has grown round. Colours no louder than the wood's
const hlwMk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const g=c.getContext('2d'),R=(x,y,a,b,q)=>{g.fillStyle=q;g.fillRect(x+1,y+1,a,b)};f({R,P:(x,y,q)=>R(x,y,1,1,q)});const I=g.getImageData(0,0,w+2,h+2),d=I.data,o=new Uint8ClampedArray(d),A=(x,y)=>x>=0&&y>=0&&x<w+2&&y<h+2&&o[(y*(w+2)+x)*4+3]>0;for(let y=0;y<h+2;y++)for(let x=0;x<w+2;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)))d.set([24,40,28,150],(y*(w+2)+x)*4);g.putImageData(I,0,0);return c};
const HLWA=(()=>{const L=HLWPAL.leaf,G=HLWPAL.gold,W=HLWPAL.white,Q=HLWPAL.rose,B=HLWPAL.blue;return{
 f1:hlwMk(7,10,({R,P})=>{P(3,5,L[2]);R(3,5,1,5,L[2]);P(4,7,L[3]);P(2,8,L[3]);R(2,1,3,1,W[2]);R(1,2,5,1,W[2]);R(2,3,3,1,W[1]);P(3,2,G[2]);P(3,0,W[1]);P(3,4,W[0])}),
 f2:hlwMk(8,11,({R,P})=>{for(let y=2;y<11;y++)P(4-(y<4?1:0),y,L[2]);P(3,1,L[3]);for(const[x,y]of[[2,2],[6,3],[2,6]]){P(x,y,B[1]);R(x-1,y+1,3,1,B[1]);P(x-1,y+1,B[2]);P(x-1,y+2,B[1]);P(x+1,y+2,B[0])}P(5,8,L[3]);P(6,7,L[4])}),
 crown:hlwMk(21,11,({R,P})=>{const at=(a,ry)=>[10+Math.cos(a)*8.6,5.5+Math.sin(a)*(ry||3)];for(let i=0;i<64;i++){const a=i/64*6.2832,[x,y]=at(a),f=Math.sin(a)>-.15;P(Math.round(x),Math.round(y),f?G[Math.cos(a)<-.3?3:Math.cos(a)<.5?2:1]:G[0]);if(f)P(Math.round(x),Math.round(y)+1,G[Math.cos(a)<.2?1:0])}
   for(let i=0;i<17;i++){const a=i/17*6.2832+.1,[x,y]=at(a),X=Math.round(x),Y=Math.round(y)-(Math.sin(a)>-.2?1:0);P(X,Y-(i%2),L[3+(i%3===0?1:0)]);P(X+(i%2?1:-1),Y,L[2]);if(i%3===1)P(X,Y-2,L[4])}
   for(const[a,p]of[[2.5,W],[1.65,Q],[.75,W],[3.6,B],[5.7,Q]]){const[x,y]=at(a),X=Math.round(x),Y=Math.round(y)-1;P(X,Y-1,p[2]);P(X-1,Y,p[2]);P(X+1,Y,p[1]);P(X,Y+1,p[1]);P(X,Y,G[2])}})}})();
// the ring in two halves, so that Inch can wear it: the far side behind, the near side in front
const HLWHALF=[0,1].map(f=>{const im=HLWA.crown,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const m=Math.round(im.height*.56);c.getContext('2d').drawImage(im,0,f?m:0,im.width,f?im.height-m:m,0,f?m:0,im.width,f?im.height-m:m);return c}),HLWDOWN=[25,4];
// where each sits on him: across, and up from his feet. The heroes are not all one height, so it is measured off the stone
function hlwOn(k){const B=HLW.pic.base;if(!B)return[0,30,0];const p=k==='hand'?B.hand:B.on[k]||[B.cx,B.hy+B.hh*.4];return[p[0]-B.width/2,B.height-(B.fp||0)-p[1],0]}

// ---------- what it sounds like: every thing that goes on him goes BOOP, and one after the other they are a tune ----------
// one soft note: it swells in, so there is no click. o: type, f2 (slides to), at (delay), vib (wobble), in (attack)
function hlwN(f,d,v,o){if(!AC||muted)return;o=o||{};const t=AC.currentTime+(o.at||0),q=AC.createOscillator(),g=AC.createGain(),a=o.in||.006;q.type=o.type||'sine';q.frequency.setValueAtTime(f,t);if(o.f2)q.frequency.exponentialRampToValueAtTime(o.f2,t+(o.sl||d));
  if(o.vib){const l=AC.createOscillator(),m=AC.createGain();l.frequency.value=o.vr||7;m.gain.value=f*o.vib;l.connect(m);m.connect(q.frequency);l.start(t);l.stop(t+d+.05)}
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);q.connect(g);g.connect(OUT||master);q.start(t);q.stop(t+d+.05)}
// a boop, in layers: a round body that drops and springs back up, a wooden tap, a puff of air, a soft bump underneath, and a twinkle on top
function hlwBoop(f,o){o=o||{};hlwN(f*1.5,.07,.13,{f2:f*.92});hlwN(f*.92,.24,.17,{f2:f*1.12,at:.045,sl:.12});hlwN(f*2,.13,.045,{type:'triangle',at:.05});hlwN(150,.12,.13,{f2:62});
  noiseF(.03,.1,'bandpass',o.tap||2100,3);noiseF(.12,.045,'bandpass',620,.8,.03);if(!o.dull)[3,4,6].forEach((m,i)=>hlwN(f*m,.34-.05*i,.022-.004*i,{at:.12+i*.055}))}
// the ring: thin old gold, and not quite in tune with itself
function hlwTing(v,at){for(const[m,d,k]of[[1,1.5,1],[2.01,1.1,.5],[2.76,.8,.42],[5.42,.4,.22]])hlwN(1568*m,d,.1*v*k,{at:at||0,in:.003});noiseF(.02,.05*v,'highpass',5200,.7,at||0)}
// stone giving: a few dry ticks, and something low under them
function hlwTick(v){for(let i=0;i<5;i++)noiseF(.018+.02*fr(),.16*v*(1-i*.13),'bandpass',1700+fr()*2600,2.5,i*.05+fr()*.04);noiseF(.16,.12*v,'lowpass',300,1);hlwN(96,.2,.12*v,{f2:52})}
const hlwPip=(f,at)=>{hlwN(f,.09,.07,{f2:f*1.5,at});hlwN(f*2,.12,.03,{at:(at||0)+.07})},
 hlwHum=L=>L.forEach(([f,at,d])=>{hlwN(f,d,.035,{at,in:.05,vib:.012,vr:5.5});hlwN(f*2,d*.8,.011,{type:'triangle',at,in:.05,vib:.012,vr:5.5})});

// ---------- Inch, looking for something for a friend; and the camera, going along to find out who ----------
// where Inch is and when: seconds, tile x, tile y (its feet), pixels up
const HLWWAY=[[0,13.4,13.4,24],[1.7,12.2,13.6,20],[2.3,11.8,13.7,6],[2.9,11.8,13.7,5],[3.3,11.9,13.6,22],[4.1,12.6,12.9,26],[4.6,12.6,12.9,15],[5.1,12.3,13.1,27],[6.5,10,18,23],[7,9.7,18.7,15],[7.5,9.7,19,2],[8.2,9.7,19,2],[8.6,9.7,18.9,28],[9.4,9.7,18.9,25],[10.4,12.6,17.4,18],[11.6,15.4,16.2,25],[12.1,15.1,16.1,29],[12.9,15.9,16,33],[13.4,16.3,16,28],[13.8,16.1,16,34],[14.4,17.9,16,44],[14.8,17.7,16,34],[15.2,18,16,44],[15.8,17.2,16,62],[16.2,16.9,16,58],[16.6,17.15,16,58],[17.3,17.03,16,41],[17.8,17.03,16,60],[18.6,18.3,15.8,38],[19.2,18.2,15.8,31],[99,18.2,15.8,31]];
const hlwEase=k=>k<=0?0:k>=1?1:k*k*(3-2*k),HLWASK=20.4;
// when each thing is found, and when it goes on him
const HLWGET={f1:[2.9,13.4],f2:[4.6,14.8],crown:[8.2,17.3]};
function hlwPos(t){const L=HLWWAY;let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],k=hlwEase((t-a[0])/(b[0]-a[0])),q=n=>a[n]+(b[n]-a[n])*k;return[q(1)*TW+12,q(2)*TH+TH-2,q(3)]}
// where a thing is while it is not on him: [x, ground y, pixels up, tilt], or nothing. Once it is on him it is part of him, and drawn there
function hlwIt(k){const X=TX(HLWAT[0]),Y=FY(HLWAT[1]),t=HLW.t,on=hlwOn(k),at=[X+on[0],Y,on[1],0],mix=(a,b,q)=>a.map((v,i)=>v+(b[i]-v)*q);
  if(HLW.off!=null){if(k!=='crown')return null;const q=Math.min(1,(HLW.w-HLW.off)/1.05);return[X+on[0]+(HLWDOWN[0]-on[0])*q,Y+HLWDOWN[1]*q,on[1]*(1-q)+6*q+4*26*q*(1-q),q<1?q*6.28:0]}
  const[a,b]=HLWGET[k];if(HLW.st||t>=b)return null;if(t<a)return k==='f2'?[TX(12)+14,FY(12)+3,7,0]:null;const d=hlwPos(t);
  // the crown goes round Inch's middle, like a hoop. The flowers bob along behind
  if(k==='crown')return mix([d[0],d[1],d[2]-3+Math.sin(T*2.4)*1.6,Math.sin(T*3.1)*.1],at,hlwEase((t-b+.12)/.12));
  const i=k==='f1'?1:2,p=hlwPos(t-.17*i),u=d[0]>p[0]+1?-1:1,l=[p[0]+u*((t>8.2?7:0)+8*i),p[1],p[2]+4+Math.sin(T*3+i*2)*3,Math.sin(T*2+i)*.25];return mix(mix([d[0],d[1],2,0],l,hlwEase((t-a)/.4)),at,hlwEase((t-b+.35)/.35))}
// a point h pixels up in the air over (x,y): where on the ground the lens would have to look to see it there
const hlwUp=(x,y,h)=>{if(!C3.D||!c3On())return[x,y-h];return c3Inv(c3X(x,y),c3Y(y)-h*c3S(y))};
const hlwBu=(x,y,h,...a)=>{const p=hlwUp(x,y,h);burst(p[0],p[1],...a)},hlwTx=(x,y,h,...a)=>{const p=hlwUp(x,y,h);ftext(p[0],p[1],...a)};
// close beside Inch while it looks; then it stops in front of somebody
// (on an upright phone it looks higher, at the wood and not at the water, and closer)
const hlwTall=()=>Math.max(0,Math.min(1,(ch/cw-1)/.8)),hlwCam=()=>{if(!hlwLive()||!HLW.cam)return null;const k=hlwEase((HLW.t-9.6)/2.6),c=HLW.cam;return{rx:c[0]+(HLWAT[0]-c[0])*k,ry:c[1]+(HLWAT[1]-1-c[1])*k-hlwTall()*3.4}};
// a note you can see, for every note you can hear
const hlwNote=(k,c)=>{const p=hlwOn(k),X=TX(HLWAT[0])+p[0],Y=FY(HLWAT[1]);hlwTx(X+(p[0]<0?-9:9),Y,p[1]+9,'♪','#e8e4c4',1.4,1);hlwBu(X,Y,p[1],c,6,34,40,1,.6);hlwBu(X,Y,p[1],HLWPAL.leaf[4],5,26,120,1,.6)};
const HLWEV=[[.7,()=>hlwHum([[659,0,.22],[784,.26,.22],[659,.52,.2],[523,.78,.34]])],
 [2.3,()=>{noiseF(.1,.07,'bandpass',2600,1);noiseF(.12,.07,'bandpass',2100,1,.2);noiseF(.1,.06,'bandpass',2900,1,.42);for(let i=0;i<4;i++)later(i*.14,()=>hlwBu(TX(11)+20,FY(13)+8,4,'#a8ca62',4,34,130,1,.5))}],
 [2.9,()=>{hlwPip(784);hlwBu(...HLW.in,'#e2e0cc',5,30,60,1,.6)}],[4.6,()=>{hlwPip(988);hlwBu(...HLW.in,'#a0a6b8',5,30,60,1,.6)}],
 [6.5,()=>{hlwTx(HLW.in[0],HLW.in[1],HLW.in[2]+14,'?','#cfefff',1.5,1);tone(620,.12,'sine',.03,900)}],
 [7.45,()=>{hlwN(420,.16,.12,{f2:1250});hlwN(300,.1,.08,{f2:900,at:.1});noiseF(.16,.07,'bandpass',1500,1);HLW.plip=T;hlwBu(TX(9)+17,FY(19),2,'#cfeade',9,46,150,1,.6)}],
 [8.2,()=>{hlwN(500,.2,.09,{f2:1500});noiseF(.2,.06,'bandpass',2200,1);HLW.plip=T;hlwBu(TX(9)+17,FY(19),4,'#cfeade',12,60,150,1,.7)}],
 [8.65,()=>{hlwTing(1);hlwTx(HLW.in[0],HLW.in[1],HLW.in[2]+14,'!','#ffe8b0',1.7,1.1);hlwBu(HLW.in[0],HLW.in[1],HLW.in[2]-8,'#ffe08a',12,50,20,1,.8)}],
 [9.7,()=>{hlwHum([[659,0,.2],[784,.24,.2],[1047,.48,.3],[880,.82,.2],[784,1.06,.4]]);hlwTing(.22,.5);hlwTing(.2,1.2)}],
 [12.1,()=>{hlwPip(1047);hlwPip(1319,.13)}],
 [13.4,()=>{HLW.w3=[1,0,0];hlwBoop(523);hlwN(523,.4,.03,{at:.16,vib:.09,vr:13});hlwNote('f1','#e2e0cc')}],
 [14.8,()=>{HLW.w3=[1,1,0];hlwBoop(659,{tap:1100});hlwNote('f2','#a0a6b8')}],
 [16.2,()=>hlwPip(880)],[16.6,()=>hlwPip(988)],
 // and the crown. It is only meant to look nice
 [17.3,()=>{HLW.w3=[1,1,1];hlwBoop(784);[1047,1319,1568,2093].forEach((f,i)=>{hlwN(f,.6,.055,{at:.13+i*.085});hlwN(f*2,.3,.014,{at:.13+i*.085})});hlwTing(.6,.1);hlwNote('crown','#cdbd86')}],
 [18.2,()=>{hlwPip(1047);hlwPip(1319,.12);hlwPip(1568,.24)}],
 // it is a piece of the thing that stopped him. Inch has turned round to pick a spot to sit, and does not see
 [18.7,()=>{hlwTick(.8);HLW.knock=T;hlwBu(TX(HLWAT[0])+2,FY(HLWAT[1]),30,'#aeb0a0',5,18,150,1,.7)}],
 [19.5,()=>{hlwTick(1);HLW.knock=T;hlwBu(TX(HLWAT[0])-2,FY(HLWAT[1]),24,'#aeb0a0',6,20,150,1,.7);hlwBu(TX(HLWAT[0]),FY(HLWAT[1]),20,HLWPAL.leaf[4],5,20,130,1,.7)}],
 [HLWASK,()=>hlwAsk()]];
// how far the light has got: it starts under the crown, creeps while Inch talks, and goes all the way when he moves
const hlwCk=()=>HLW.st===2?Math.min(1,.55+HLW.w*.3):HLW.w3&&HLW.w3[2]?Math.max(0,Math.min(.55,(HLW.t-18.7>0?.14:0)+(HLW.t-19.5>0?.14:0)+Math.max(0,HLW.t-19.5)*.03)):0;
function hlwFrame(dt){// a save from when the wood was laid out differently
  if(hlwHere()&&P&&map&&map[P.y]&&map[P.y][P.x]&&!HLW.on&&!cutscene)placeParty(...HLWAT);
  if(!HLW.on){if(HLW.zoom){HLW.zoom=Math.max(0,HLW.zoom-dt*.7);JX.hold=HLW.zoom}return}if(!hlwLive()){HLW.on=0;if(cur.id!=='hollow')HLW.zoom=JX.hold=0;return}
  HLW.t+=dt;const t=HLW.t,S=HLWAT,hx=TX(S[0]),hy=FY(S[1]);HLW.zoom=.95+.35*hlwEase((t-10)/3.4)+hlwTall()*.45;JX.hold=HLW.zoom;
  if(HLW.st===0){CSC.black=Math.max(0,CSC.black-dt*.35);HLW.in=hlwPos(t);const c=[(HLW.in[0]-12)/TW-1.6,HLW.in[1]/TH-2.4],q=Math.min(1,dt*2.4);HLW.cam=HLW.cam?HLW.cam.map((v,i)=>v+(c[i]-v)*q):c;while(HLW.ev<HLWEV.length&&t>=HLWEV[HLW.ev][0])HLWEV[HLW.ev++][1]()}
  else if(HLW.st===2)hlwFright(dt,hx,hy);
  {const p=hlwUp(HLW.in[0],HLW.in[1],HLW.in[2]+Math.sin(T*2.4)*1.6);tock.x=p[0];tock.y=p[1]}HLW.ck=hlwCk()}
// a tap in a hurry: straight to the question
function hlwHurry(){if(!hlwLive()||HLW.st||HLW.t<2||HLW.t>=HLWASK-.4||dlg)return;HLW.ev=HLWEV.length-1;HLW.w3=[1,1,1];HLW.t=HLWASK-.4;hlwBoop(784);hlwTing(.6,.1);hlwTick(.8);CSC.black=Math.min(CSC.black,.5)}
addEventListener('pointerdown',hlwHurry,true);addEventListener('keydown',e=>{if(!e.repeat)hlwHurry()},true);

// ---------- he asks, and leaves a silence, and this time somebody answers ----------
function hlwAsk(){HLW.st=1;openDlg({id:'wisp0',name:'',talk:()=>({start:'z',z:{who:'wisp0',t:'There. Very handsome.',go:'a'},a:{who:'wisp0',t:'I can go, if you like.',go:'b'},b:{who:'wisp0',t:'Or I could stay.',go:'c'},c:{who:'narr',t:'. . .',o:[['Move a finger',()=>{later(.25,hlwFinger);return null}]]}})},null)}
function hlwFinger(){const h=leader();CSC.hold=0;h.wake=T-.45;delete h.wk1;delete h.wk2;HLW.st=2;HLW.w=0;HLW.did={};HLW.off=null;HLW.from=HLW.in.slice()}
// A finger, and then all of it. Neither of them was expecting it
function hlwFright(dt,hx,hy){const h=leader(),w0=HLW.w+=dt,w=w0-.8,on=(s,f)=>{if(w0>=s&&!HLW.did[s]){HLW.did[s]=1;f()}},A=HLW.from,hide=[TX(19)+8,FY(11)+6,17],back=[TX(18)+9,FY(15),31],fg=n=>{const p=hlwOn('hand');hlwBu(hx+p[0],hy,p[1]+2,'#aeb0a0',n,24,150,1,.7);hlwBu(hx+p[0],hy,p[1]+2,HLWPAL.leaf[4],3,24,120,1,.7)};
  on(.05,()=>{hlwTick(.7);fg(6)});on(.45,()=>{vcSay('tock','Hm?',{pass:1});hlwTx(A[0],A[1],A[2]+14,'?','#cfefff',1.4,.7);tone(620,.1,'sine',.03,900)});on(1,()=>{hlwTick(1.2);fg(10);SFX.bump();shake(1.5);hlwBu(hx-14,hy,18,'#8a8880',6,30,160,1,.6)});on(1.25,()=>{hlwTx(A[0],A[1],A[2]+14,'!','#cfefff',1.5,.8);tone(700,.08,'sine',.03,1100)});
  on(1.95,()=>{HLW.off=w0;HLW.w3=[1,1,0];hlwMark(0);for(const[c,n,v]of[[HLWPAL.leaf[2],26,70],[HLWPAL.leaf[3],26,95],[HLWPAL.leaf[4],18,80],[HLWPAL.white[2],14,70],[HLWPAL.rose[2],8,60],[HLWPAL.blue[2],8,60],['#ffeebc',12,110]])hlwBu(hx,hy,24,c,n,v,120,2,1.6);
    for(let i=0;i<7;i++)later(.1+i*.13,()=>hlwBu(hx+(fr()-.5)*26,hy,38-i*5,i%2?HLWPAL.leaf[3]:HLWPAL.leaf[2],5,34,170,2,.7));tone(1500,.3,'sine',.05,2300);later(.08,()=>tone(1900,.2,'sine',.035,900));hlwTx(HLW.in[0]+8,HLW.in[1],HLW.in[2]+12,'!!','#cfefff',1.7,1.1);later(.12,()=>vcSay('tock','Waaah!',{pass:1}));bird();
    // his three things again, coming down the scale; the last is the crown, landing
    [[.5,784,1800],[.68,659,1200],[1.05,523,2400]].forEach(([at,f,tap],i)=>{hlwN(f,.34,.06,{at});hlwN(f*2,.16,.02,{at});noiseF(.03,.07,'bandpass',tap,4,at);if(i===2)hlwTing(.7,at)})});
  on(2.85,()=>{hlwTx(hx,hy,56,'!','#ffe8b0',1.7,1.1);HLW.jump=T;SFX.step&&SFX.step('dirt',1);turnTo(h,1,0)});
  // he goes back a step; Inch goes a good deal further
  if(HLW.jump){const k=(T-HLW.jump)/.34;h.lift=k<1?Math.sin(k*3.1416)*7:0;h.lx=-.32*Math.min(1,k);if(k>=1){h.lift=0;if(w>4.6)h.lx*=Math.max(0,1-(w-4.6)*2)}}
  let p;const go=(a,b,k,up)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k+Math.sin(k*3.1416)*up],up=(a,h)=>[a[0],a[1],a[2]+h];
  if(w<1.15){p=A.slice();if(w>.35)p[0]+=Math.sin(w*60)*1.4}else if(w<1.75){p=go(A,hide,hlwEase((w-1.15)/.6),26);if(fr()<.7)hlwBu(...p,'#cfefff',1,14,20,1,.6)}
  else if(w<3.1)p=up(hide,-9+15*hlwEase((w-2.3)/.5));else p=go(up(hide,6),back,hlwEase((w-3.1)/1.3),10);HLW.in=p;
  if(w>4.7&&!HLW.did.end){HLW.did.end=1;hlwEnd()}}
function hlwEnd(){const h=leader();h.lx=0;h.lift=0;HLW.jump=0;HLW.st=3;story([['narr','Stone. Then a crack of light. Then breath.'],['tock','You MOVED!'],['tock','You\'ve been in there all this TIME? I put a crown on you!'],['tock','You\'re the first I\'ve ever seen come BACK.'],['you','Where are the others?'],['tock','Who?'],
   ['narr','There were three. It was too bright to see. You reach for your own name, and that has gone too.'],['tock','I\'m '+WISP+'. I ask people things, and wait. Nobody ever ANSWERS!']],
   ()=>{HLW.on=0;HLW.quiet=T+4;cutscene=null;hlwMark();showHud(true);hud();bigText('The Hollow','#ffd877','South of the Petal Road');tutSet(1)})}
// what Inch is carrying, the glint under the water, the light in him, and Inch in front of all of it
C6.ov.push(()=>{if(!cur||cur.id!=='hollow'||!HLW.on||CSC.black>.97)return;const v=1-Math.max(0,CSC.black),g=FY(HLWAT[1]),t=HLW.t,D=(im,x,y,h,r)=>{const s=w2s(x,y),z=C3.active?c3S(y):SC*(1+JX.zoom);ctx.save();ctx.globalAlpha=v;ctx.translate(s[0],s[1]-h*z);if(r)ctx.rotate(r);ctx.scale(z,z);ctx.imageSmoothingEnabled=false;ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore()};
  if(HLW.ck>0&&HLW.off==null&&HLW.pic.base){const X=TX(HLWAT[0]),L=hlwOn('crown'),lit=(x,h,r,a)=>{const s=w2s(X+x,g),z=C3.active?c3S(g):SC,q=r*z;ctx.globalAlpha=Math.min(1,a)*v;ctx.drawImage(glowOf('255,222,150'),s[0]-q,s[1]-h*z-q,q*2,q*2)},kn=T-(HLW.knock||-9),e=kn<0?0:Math.exp(-kn*3.4),c=HLW.ck;ctx.save();ctx.globalCompositeOperation='lighter';
    lit(L[0],L[1]-5,13+c*5,.2+.34*c+.4*e+.05*Math.sin(T*2.3));lit(L[0],L[1]-20,17,.08+.34*Math.max(0,c-.3)+.2*e);ctx.restore()}
  if(HLW.st===0){const x=TX(9)+17,y=FY(19),s=w2s(x,y),z=C3.active?c3S(y):SC;ctx.save();ctx.globalCompositeOperation='lighter';if(t>5&&t<8.2){const a=Math.max(0,Math.sin(T*5))*v;ctx.globalAlpha=a*.6;const im=glowOf('235,214,150');ctx.drawImage(im,s[0]-z*9,s[1]-z*6,z*18,z*12);ctx.fillStyle='#f4ecc8';ctx.fillRect(s[0]-z*3*a,s[1]-z*.5,z*6*a,z);ctx.fillRect(s[0]-z*.5,s[1]-z*3*a,z,z*6*a)}
    const q=T-(HLW.plip||-9);if(q<1.3){ctx.strokeStyle='#d8f4e8';ctx.lineWidth=z*.8;for(const d of[0,.22]){const k=(q-d)/1.05;if(k<0||k>1)continue;ctx.globalAlpha=(1-k)*.8*v;ctx.beginPath();ctx.ellipse(s[0],s[1],z*(3+k*20),z*(1.5+k*9),0,0,6.283);ctx.stroke()}}ctx.restore()}
  const f1=hlwIt('f1'),f2=hlwIt('f2'),cr=hlwIt('crown');if(f2)D(HLWA.f2,...f2);if(f1)D(HLWA.f1,...f1);const wear=cr&&HLW.off==null;if(cr)D(wear?HLWHALF[0]:HLWA.crown,...cr);
  if(!(t>7.5&&t<8.2&&HLW.st===0)&&!(HLW.st===2&&HLW.w>2.5&&HLW.w<3.2))D(inchNow(),HLW.in[0],HLW.in[1],HLW.in[2]+Math.sin(T*2.4)*1.6,0);if(wear)D(HLWHALF[1],...cr)});
C6.fr.push(hlwFrame);
// the name of the place has the screen to itself for a moment
{const f=drawGoal;drawGoal=function(){if(HLW.quiet>T)return;f()}}
