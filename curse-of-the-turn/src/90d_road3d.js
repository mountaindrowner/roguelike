// ================= the Petal Road in 3D: the Windmill and the Miller's House =================
// The first two buildings the player sees, built as whole models: every side finished, so the 3D camera can look at them
// from anywhere along the road. The mill is an eight-sided smock tower on a stone foot, with a gallery, a turning cap and
// four sails that really turn; the house is timber-framed all round, with braces, a dormer, a woodshed and a lantern.
C3MAPS.add('road');
function b3Textures2(){const T=(n,c,r)=>b3Tex(n,c,r);
  T('boardW',b3Paint(64,64,51,({R,F,P})=>{for(let y=0;y<64;y+=8){F(0,y,64,8,'#e4dac2');F(0,y,64,1,'#f4ecd8');F(0,y+6,64,1,'#c8bc9e');F(0,y+7,64,1,'#a89c80');
    let x=(R()*30)|0;while(x<64){F(x,y+1,1,6,'#b8ac90');x+=20+((R()*30)|0)}for(let i=0;i<24;i++)P((R()*64)|0,y+1+((R()*5)|0),R()<.5?'#d6cab0':'#ece4d0')}
    for(let i=0;i<5;i++){const x=(R()*64)|0,y=(R()*58)|0;for(let k=0;k<6;k++)P(x,y+k,'#bcb094')}}),1);
  T('sail',b3Paint(64,16,52,({R,F,P})=>{F(0,0,64,16,'#ece2c8');for(let i=0;i<120;i++)P((R()*64)|0,1+((R()*14)|0),R()<.5?'#dcd0b4':'#f6eedc');
    for(let x=0;x<64;x+=8)F(x,0,1,16,'#7a5232');F(0,0,64,1,'#6a4a2c');F(0,15,64,1,'#6a4a2c');for(let x=4;x<64;x+=8)F(x,7,1,2,'#c8bca0')}),1);
  T('logs',b3Paint(32,32,53,({g,R,F})=>{F(0,0,32,32,'#2e1c10');for(let y=3;y<32;y+=7)for(let x=(y%2)*3+3;x<32;x+=7){const r=3+R()*.6;
    g.fillStyle='#6a4428';g.beginPath();g.arc(x,y,r,0,6.3);g.fill();g.fillStyle='#c09060';g.beginPath();g.arc(x-.3,y-.3,r-1,0,6.3);g.fill();g.fillStyle='#9a6a40';g.fillRect(x-1,y-1,1,1);g.fillRect(x,y,1,1)}}),1);
  T('lantern',b3Paint(6,10,54,({F})=>{F(0,0,6,10,'#2a2624');F(1,2,4,6,'#ffd870');F(2,3,2,3,'#fff4c0');F(0,0,6,1,'#4a4440');F(2,8,2,2,'#2a2624')}));
}
// ---- eight-sided pieces: corners at 22.5° either side of straight toward the lens, so one face looks at you ----
const B3OCT=Array.from({length:9},(_,i)=>Math.PI/2-Math.PI/8+i*Math.PI/4),B3S8=2*Math.sin(Math.PI/8),B3C8=Math.cos(Math.PI/8);
const b3P=(cx,zc,r,a,h)=>[cx+r*Math.cos(a),h,zc+r*Math.sin(a)];
// a tapered eight-sided drum (r0 at the bottom, r1 at the top); slope:1 measures the texture down the slant, as for roofs
function b3Prism(M,tex,cx,zc,r0,r1,h0,h1,o){o=o||{};const W0=r0*B3S8,W1=r1*B3S8,ref=[cx,(h0+h1)/2-(o.slope?20:0),zc];
  for(let i=0;i<8;i++){const a=B3OCT[i+1],b=B3OCT[i],H=o.slope?Math.max(4,Math.hypot((r0-r1)*1.4,h1-h0)):h1-h0;
    b3Face(M,tex,[b3P(cx,zc,r0,a,h0),b3P(cx,zc,r0,b,h0),b3P(cx,zc,r1,b,h1),b3P(cx,zc,r1,a,h1)],[[0,0],[W0,0],[(W0+W1)/2,H],[(W0-W1)/2,H]],W0,H,{ref,k:o.k,sh:o.sh})}}
function b3OctLid(M,tex,cx,zc,r,h){const pts=[];for(let i=0;i<8;i++)pts.push(b3P(cx,zc,r,B3OCT[i],h));b3Face(M,tex,pts,pts.map(p=>[p[0]-cx+r,(p[2]-zc+r)*B3.sp]),r*2,r*2*B3.sp,{ol:false})}
// something flat on face i of a tapered drum whose radius at height h is rad(h)
function b3OnOct(M,tex,cx,zc,rad,i,h0,w,h,o){const ac=(B3OCT[i]+B3OCT[i+1])/2,t=[-Math.sin(ac),Math.cos(ac)];
  const at=hh=>{const ap=rad(hh)*B3C8+.7;return[cx+ap*Math.cos(ac),zc+ap*Math.sin(ac)]},A=at(h0),Bq=at(h0+h);
  const of=o&&o.off||0,L=(c,hh)=>[c[0]+t[0]*(w/2+of),hh,c[1]+t[1]*(w/2+of)],Rr=(c,hh)=>[c[0]-t[0]*(w/2-of),hh,c[1]-t[1]*(w/2-of)];
  b3Q(M,tex,L(A,h0),Rr(A,h0),Rr(Bq,h0+h),L(Bq,h0+h),w,h,Object.assign({ref:[cx,h0+h/2,zc]},o||{}));
  if(tex.startsWith('win'))(M.wins||(M.wins=[])).push([A[0],h0+h/2,A[1]])}
// a diagonal brace on a wall: from (u0,h0) to (u1,h1), u being x on the front and z on the sides
function b3Brace(M,face,at,u0,h0,u1,h1,w){w=w||3;const L=Math.hypot(u1-u0,h1-h0),d=[(u1-u0)/L,(h1-h0)/L],n=[-d[1]*w/2,d[0]*w/2];
  const q=[[u0+n[0],h0+n[1]],[u1+n[0],h1+n[1]],[u1-n[0],h1-n[1]],[u0-n[0],h0-n[1]]];
  const P=face==='f'?q.map(([u,h])=>[u,h,at+.95]):face==='l'?q.map(([u,h])=>[at-.95,h,u]):q.map(([u,h])=>[at+.95,h,u]);
  b3Q(M,'wood',P[0],P[1],P[2],P[3],L,w,{ref:face==='f'?[(u0+u1)/2,(h0+h1)/2,at-20]:[at+(face==='l'?20:-20),(h0+h1)/2,(u0+u1)/2]})}

// ---- the Windmill ----
B3KIND.windmill=function(M,f){const cx=f.cx,zc=(f.z0+f.z1)/2,hb=6,ht=126,rB=33,rT=24,rad=h=>h<hb?36:rB-(rB-rT)*(h-hb)/(ht-hb);M.ref=[cx,60,zc];
  b3Prism(M,'stone',cx,zc,37,36,0,hb);b3OctLid(M,'stone',cx,zc,36,hb);
  b3Prism(M,'boardW',cx,zc,rB,rT,hb,ht);
  // corner posts down every edge of the smock
  for(let i=0;i<8;i++){const a=B3OCT[i],p0=b3P(cx,zc,rB+.6,a,hb),p1=b3P(cx,zc,rT+.6,a,ht),t=[-Math.sin(a)*1.6,Math.cos(a)*1.6];
    b3Q(M,'wood',[p0[0]-t[0],hb,p0[2]-t[1]],[p0[0]+t[0],hb,p0[2]+t[1]],[p1[0]+t[0],ht,p1[2]+t[1]],[p1[0]-t[0],ht,p1[2]-t[1]],3.2,ht-hb,{ref:[cx,60,zc]})}
  // the gallery: a deck all the way round, railings, and struts under it
  const hg=66,ri=rad(hg)-.5,Rg=ri+13;
  for(let i=0;i<8;i++){const a=B3OCT[i+1],b=B3OCT[i],Wo=Rg*B3S8;
    b3Face(M,'planks',[b3P(cx,zc,Rg,a,hg),b3P(cx,zc,Rg,b,hg),b3P(cx,zc,ri,b,hg),b3P(cx,zc,ri,a,hg)],[[0,0],[Wo,0],[Wo-(Rg-ri)*.4,(Rg-ri)*B3.sp],[(Rg-ri)*.4,(Rg-ri)*B3.sp]],Wo,(Rg-ri)*B3.sp,{ref:[cx,hg-30,zc],ol:false});
    b3Q(M,'wood',b3P(cx,zc,Rg,a,hg-4),b3P(cx,zc,Rg,b,hg-4),b3P(cx,zc,Rg,b,hg),b3P(cx,zc,Rg,a,hg),Wo,4,{ref:[cx,hg,zc],sh:.6});
    for(const[y0,y1]of[[hg+4,hg+5.6],[hg+10,hg+12]])b3Q(M,'woodL',b3P(cx,zc,Rg-1.5,a,y0),b3P(cx,zc,Rg-1.5,b,y0),b3P(cx,zc,Rg-1.5,b,y1),b3P(cx,zc,Rg-1.5,a,y1),Wo,y1-y0,{ref:[cx,hg,zc]});
    const c=b3P(cx,zc,Rg-1.5,b,0);b3Box(M,'wood',c[0]-1.3,c[0]+1.3,hg,hg+13,c[2]-1.3,c[2]+1.3,{});
    const ac=(a+b)/2,s0=b3P(cx,zc,rad(hg-18)*B3C8,ac,hg-18),s1=b3P(cx,zc,(Rg-3)*B3C8,ac,hg-1),t=[-Math.sin(ac)*1.3,Math.cos(ac)*1.3];
    b3Q(M,'wood',[s0[0]-t[0],s0[1],s0[2]-t[1]],[s1[0]-t[0],s1[1],s1[2]-t[1]],[s1[0]+t[0],s1[1]+2.5,s1[2]+t[1]],[s0[0]+t[0],s0[1]+2.5,s0[2]+t[1]],16,3,{ref:[cx,hg-60,zc]})}
  // the cap: a wooden curb, then a tiled roof that bends in toward its point, and a finial
  b3Prism(M,'wood',cx,zc,rT+2.5,rT+2.5,ht,ht+4,{sh:.62});b3Prism(M,'tile',cx,zc,rT+4.5,rT-5,ht+3,ht+22,{slope:1});b3Prism(M,'tile',cx,zc,rT-5,.01,ht+22,ht+38,{slope:1});
  b3Box(M,'wood',cx-1,cx+1,ht+36,ht+46,zc-1,zc+1);b3Box(M,'woodL',cx-2,cx+2,ht+45,ht+49,zc-2,zc+2);
  // door up two stone steps, and windows on every storey
  b3OnOct(M,'doorA',cx,zc,rad,0,hb,24,46);for(const s of[-1,1])b3OnOct(M,'wood',cx,zc,h=>rad(h)+1,0,hb,3,49,{off:s*13.4});b3OnOct(M,'wood',cx,zc,h=>rad(h)+1.6,0,hb+46,32,3.5);M.door=[cx,zc+rad(hb)*B3C8,hb,24,46];
  b3Box(M,'stone',cx-16,cx+16,0,3,zc+30,zc+42,{top:'stone',noBack:true});b3Box(M,'stone',cx-16,cx+16,3,hb,zc+30,zc+37,{top:'stone',noBack:true});
  b3OnOct(M,'winA',cx,zc,rad,0,80,16,22);b3OnOct(M,'winB',cx,zc,rad,0,106,12,16);
  for(const i of[2,6])b3OnOct(M,'winB',cx,zc,rad,i,28,12,16);for(const i of[1,7])b3OnOct(M,'winB',cx,zc,rad,i,90,12,16);
  // the windshaft out of the cap's face, and the hub the sails hang on
  const hh=ht+14,zs=zc+36;b3Box(M,'wood',cx-3,cx+3,hh-3,hh+3,zc+12,zs,{});b3Box(M,'wood',cx-6,cx+6,hh-6,hh+6,zs-2,zs+3,{top:'woodL'});
  M.hub=[cx,hh,zs+3];const Ls=60;M.vx=[];for(let k=0;k<16;k++){const a=k*Math.PI/8;M.vx.push([cx+Math.cos(a)*(Ls+8),hh+Math.sin(a)*(Ls+8),zs+4])}
  M.cen=[cx,zc,ht];M.sailL=Ls;M.dyn=D=>{const a0=-mlA;for(let i=0;i<4;i++){const ph=a0+i*Math.PI/2+Math.PI/4,d=[Math.cos(ph),Math.sin(ph)],n=[-d[1],d[0]],P=(r,s,z)=>[cx+d[0]*r+n[0]*s,hh+d[1]*r+n[1]*s,zs+z],ref=[cx,hh,zs-40];
    b3Face(D,'wood',[P(-4,-1.6,1.4),P(Ls,-1.6,1.4),P(Ls,1.6,1.4),P(-4,1.6,1.4)],[[0,0],[Ls+4,0],[Ls+4,3.2],[0,3.2]],Ls+4,3.2,{ref,sh:.8});
    b3Face(D,'sail',[P(12,1.6,.8),P(Ls,1.6,.8),P(Ls,15,.8),P(12,15,.8)],[[0,0],[Ls-12,0],[Ls-12,16],[0,16]],Ls-12,16,{ref,sh:.92,ol:false});
    b3Face(D,'woodL',[P(12,-4.5,.8),P(Ls,-4.5,.8),P(Ls,-1.6,.8),P(12,-1.6,.8)],[[0,0],[Ls-12,0],[Ls-12,2.9],[0,2.9]],Ls-12,2.9,{ref,sh:.8})}}};

// ---- the Miller's House ----
B3KIND.mhouse=function(M,f){const{z0,z1}=f,x0=f.x0,x1=f.x1-28,dx=f.dx,H=68,zm=(z0+z1)/2;M.ref=[(x0+x1)/2,32,zm];
  b3Box(M,'stone',x0-1.5,x1+1.5,0,8,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'plaster',x0,x1,8,H,z0,z1);
  // two shuttered windows, one either side of the door; the longer end has a bare panel, which gets the braces
  const wx=[dx-50,dx+34];b3Frame(M,x0,x1,z0,z1,[0,27,H],{r:2.6,noFront:1});b3Front(M,x0,x1,z1,8,dx,wx.map(x=>[x,16]),{rail:27,head:53});b3Brace(M,'f',z1,dx-30.5,29,dx-18,50,2.6);
  for(const[side,x]of[['l',x0],['r',x1]]){b3Brace(M,side,x,z1-3,10,z1-20,24);b3Brace(M,side,x,z0+3,10,z0+20,24);b3Brace(M,side,x,z1-4,30,z1-20,H-6);b3Brace(M,side,x,z0+4,30,z0+20,H-6)}
  const g=b3Gable(M,{x0,x1,z0,z1,H,rise:40,ov:8,tex:'tile',gtex:'plaster',th:4,ridge:'ridge'});
  for(const x of[x0,x1]){b3Brace(M,x===x0?'l':'r',x,zm-3,H+3,zm-16,H+16,2.6);b3Brace(M,x===x0?'l':'r',x,zm+3,H+3,zm+16,H+16,2.6);b3Box(M,'wood',x-1.6,x+1.6,H,H+33,zm-1.4,zm+1.4,{noBack:true})}
  // a dormer that rises out of the front wall, with its own little gable
  const dw=17,dh=H+25;b3Walls(M,'plaster',dx-dw,dx+dw,H-3,dh,zm+4,z1);for(const s of[-1,1])b3Box(M,'wood',dx+s*dw-2,dx+s*dw+2,H-3,dh,z1-2,z1+1.6,{noBack:true});
  b3GableZ(M,{x0:dx-dw,x1:dx+dw,z0:zm+4,z1,H:dh,rise:14,ov:3,ovz:4,noBackOv:1,tex:'tile',gtex:'plaster',th:3});b3Window(M,'f',z1,dx,H+4,{small:1});
  b3Chimney(M,'stone',x1-26,z0+22,14,14,H,g.Hr+12);
  // the door, its step and the lantern beside it; windows with shutters and flowers
  b3Door(M,z1+1.3,dx,{sd:7});
  b3Box(M,'wood',dx-22.5,dx-20.5,46,48,z1,z1+7,{noBack:true});b3Box(M,'lantern',dx-24,dx-19,35,45,z1+4,z1+9,{top:'wood'});(M.wins||(M.wins=[])).push([dx-21.5,39,z1+7]);
  for(const c of wx)b3Window(M,'f',z1,c,29.5,{shut:1,box:1});for(const side of['l','r'])b3Window(M,side,side==='l'?x0:x1,zm,29.5,{shut:side==='l'?1:0});
  // a lean-to woodshed on the right: two posts, a sloping roof, and the winter's logs
  const lz0=z0+8,lz1=z1-4,lx=x1+26;for(const z of[lz0+2,lz1-2])b3Box(M,'wood',lx-2,lx+2,0,36,z-2,z+2,{});
  b3Q(M,'shingle',[lx+3,35,lz0-3],[lx+3,35,lz1+3],[x1,49,lz1+3],[x1,49,lz0-3],lz1-lz0+6,31,{ref:[x1,0,zm]});
  b3Q(M,'wood',[lx+3,32,lz1+3],[x1,46,lz1+3],[x1,49,lz1+3],[lx+3,35,lz1+3],30,3,{ref:[x1,30,zm],sh:.6});
  b3Box(M,'logs',x1+2,lx-2,0,27,lz0+3,lz1-4,{top:'woodL'});
  // a rain barrel at the front corner
  b3Prism(M,'woodL',x0-7,z1-6,6.5,6,0,15);b3OctLid(M,'soot',x0-7,z1-6,6,15);b3Prism(M,'wood',x0-7,z1-6,6.7,6.7,4,5.5,{sh:.5});b3Prism(M,'wood',x0-7,z1-6,6.4,6.4,11,12.5,{sh:.5})};
