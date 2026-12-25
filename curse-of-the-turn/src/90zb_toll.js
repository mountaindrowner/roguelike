// ================= C04.1 The Toll Road: where the road pinches =================
// A place of its own between the Petal Road and Mudgrin's keep. North, a cut of red clay; south, the first roots of the
// Capwood. A clerk unchains six debt labourers on the verge, a queue camps round a cart with a tree through its axle, and
// Lieutenant Snag stands on a weighing platform that is also the gate.
//   flags.tollSeen 1 the release has been witnessed · flags.tollWay 'stack' | 'stand' | 'draw' how the gate was opened
//   flags.keepRoute 'gate' · flags.snag_down as before
const TL={gate:[27,6],neck:[27,7],stand:[25,7],stack:[24,7],exit:[27,5],desk:[17,8],cart:[15,14]};
const TLS={u:0,n:3,sh:0,st:0,cam:null,t:0};   // u: how far the platform is up (0..1, drawn) · n: rocks left · sh: a shake
const tlBank=x=>x<3||x>22||x===7||x===8?-1:x<20?5:6;             // the row the clay cut comes down to, by column
const TLSEG=[[3,6],[9,13],[14,19],[20,22]];                      // the cut is built in runs that share a front row

// ---------- textures ----------
{const t0=p3Textures;p3Textures=function(){t0();const P=b3Paint;
 b3Tex('tl_clay',P(32,64,741,({F,P:p,R})=>{const B=['#a8543c','#b05a40','#9a4a36','#a4503a','#bc6c4a','#964632','#ac583e','#8e4030','#b46042','#a04c38'];
   for(let x=0;x<32;x++)for(let y=0;y<64;y++){const w=y+Math.sin(x*.196)*1.6+Math.sin(x*.59+y*.1)*.8,k=Math.floor(w/6.4+10)%B.length;p(x,y,b3C(B[k],.94+R()*.12))}
   for(let i=0;i<12;i++){const x=R()*32|0,y=R()*62|0;p(x,y,'#d8b08a');p(x+1,y,'#c89a74');p(x,y+1,'#6e2e22')}
   for(let i=0;i<6;i++){let x=R()*32|0;const y=R()*40|0,h=6+R()*14|0;for(let k=0;k<h;k++){if(R()<.3)x+=R()<.5?1:-1;p(x,y+k,'#7c3628')}}}),1);
 b3Tex('tl_grate',P(16,16,747,({F})=>{for(const x of[2,10]){F(x,0,2,16,'#4a525c');F(x,0,1,16,'#b4bec8')}}),1);
 b3Tex('tl_shield',P(16,16,742,({F,P:p,R})=>{F(0,0,16,16,'#5a6068');for(let i=0;i<50;i++)p(R()*16|0,R()*16|0,R()<.5?'#4c5258':'#6a727a');for(let y=0;y<16;y+=8){F(0,y,16,1,'#2c3036');F(0,y+1,16,1,'#8a929a')}
   for(let x=2;x<16;x+=6)for(let y=3;y<16;y+=8){p(x,y,'#b8c0c8');p(x,y+1,'#2c3036')}F(6,3,4,4,'#d8c060');F(7,7,2,2,'#d8c060');p(7,4,'#8a7430');for(let i=0;i<9;i++)p(R()*16|0,R()*16|0,'#8a4a2a')}),1);
 b3Tex('tl_wax',P(8,8,743,({F,P:p})=>{F(0,0,8,8,'#b4241c');F(0,0,8,1,'#d8483a');F(0,7,8,1,'#7a1410');p(2,3,'#e06a58');p(5,5,'#8a1a14')}),1);
 b3Tex('tl_page',P(16,16,744,({F,P:p,R})=>{F(0,0,16,16,'#e6dab8');for(let i=0;i<22;i++)p(R()*16|0,R()*16|0,'#d6c89e');for(let y=2;y<11;y+=2)for(let x=2;x<14;x++)if(R()<.78)p(x,y,'#4a3a52');F(10,11,4,4,'#b4241c');p(11,12,'#e06a58')}),1);
 b3Tex('tl_board',P(16,32,745,({F,P:p,R})=>{F(0,0,16,32,'#c8b48a');for(let i=0;i<50;i++)p(R()*16|0,R()*32|0,'#b8a276');F(0,0,16,1,'#8a744a');F(0,31,16,1,'#8a744a');
   // the old prices, each one struck out, and the new one in red
   [[3,4,4],[3,10,6],[3,16,7]].forEach(([x,y,w])=>{F(x,y,w,3,'#5a4a3a');F(x-1,y+1,w+3,1,'#2a1a16')});F(2,23,12,6,'#b4241c');F(3,24,3,4,'#e6dab8');F(4,25,1,2,'#b4241c');F(8,24,4,4,'#e6dab8');F(9,25,2,2,'#b4241c')}));
 b3Tex('tl_chain',P(8,8,746,({F,P:p})=>{F(0,0,8,8,'#3a3e44');for(let x=0;x<8;x+=4){F(x,2,3,4,'#6a727a');F(x+1,3,1,2,'#2a2e34')}F(0,0,8,1,'#8a929a')}),1)};
 Object.assign(B3MAT,{tl_clay:5,tl_grate:1,tl_shield:1,tl_wax:0,tl_page:8,tl_board:6,tl_chain:1})}

// ---------- the models ----------
const tlRock=(M,X,Z,r,h0,h)=>{p3Drum(M,'stone',null,X,Z,r*.9,r,h0,h0+h*.45);p3Drum(M,'stone','stone',X,Z,r,r*.5,h0+h*.45,h0+h)};
ktMore({
 // the cut: red clay in bands, a shelf where grass has taken, a turf lip. v is the run in TLSEG; edges are shared so the top runs on
 tlclay:{n:'The clay cut',g:'Stone & old',big:1,vs:4,f(M,{x,z,v}){const[a,b]=TLSEG[v||0],ptx=(a+b)>>1,fr=tlBank(a),zb=z-(fr-1)*24,EX=e=>x+(e-ptx)*24-12,
     He=e=>56+hash(e*13,7)*9+Math.sin(e*.9)*5+(e>19?8:0),Zf=e=>z-2-hash(e*5,3)*8,Hm=e=>He(e)*(.34+hash(e,9)*.16),cl='tl_clay',o={ol:false};M.vx=[[EX(a),50,zb],[EX(b+1),0,z]];
   const q=(t,A,B,C,D,W,Hh,ref,sh)=>b3Q(M,t,A,B,C,D,W,Hh,Object.assign({ref,sh},o));
   for(let e=a;e<=b;e++){const X0=EX(e),X1=EX(e+1),f0=Zf(e),f1=Zf(e+1),m0=Hm(e),m1=Hm(e+1),h0=He(e),h1=He(e+1),mx=(X0+X1)/2;
     q(cl,[X0,0,f0],[X1,0,f1],[X1,m1,f1-4],[X0,m0,f0-4],24,(m0+m1)/2,[mx,10,f0-40],1);
     q('k_turf',[X0,m0,f0-4],[X1,m1,f1-4],[X1,m1,f1-10],[X0,m0,f0-10],24,6,[mx,m0-20,f0-8],1.05);
     q(cl,[X0,m0,f0-10],[X1,m1,f1-10],[X1,h1,f1-16],[X0,h0,f0-16],24,(h0+h1-m0-m1)/2,[mx,30,f0-50],.92);
     q('k_turf',[X0,h0,f0-16],[X1,h1,f1-16],[X1,h1,zb],[X0,h0,zb],24,32,[mx,h0-20,f0-40],1);
     q('k_turf',[X0,h0+1.6,f0-14.6],[X1,h1+1.6,f1-14.6],[X1,h1,f1-16],[X0,h0,f0-16],24,3,[mx,h0-9,f0-30],.8);
     if(hash(e,41)>.5)kbx(M,cl,X0+7+hash(e,5)*10,f0+2,6,4,0,2.6+hash(e,6)*3,o);if(hash(e,43)<.3)p3Beam(M,'p_bark',[X0+9,h0-7,f0-15],[X0+13,h0-22,f0-9],1.5)}
   for(const[e,s]of[[a,-1],[b+1,1]]){const X=EX(e),f0=Zf(e),h=He(e);q(cl,[X,0,zb],[X,0,f0],[X,h,f0-16],[X,h,zb],zb<f0?f0-zb:24,h,[X-s*30,20,(zb+f0)/2],.7)}}},
 // the gate: two towers, a lintel, the wheel, and the jib that carries the pay pan. The platform in the gateway is drawn here too, under whoever stands on it
 tlgate:{n:'The toll scale',g:'Market & work',big:1,f(M,{x,z}){const c=z-12;M.vx=[[x-34,104,c-8],[x-14,50,c+8]];
   for(const s of[-1,1]){const X=x+s*24;kbx(M,'stoneD',X,c,20,20,0,100,{top:'stone'});kbx(M,'stone',X,c,23,23,96,100,{});for(const a of[-8.5,8.5])for(const b of[-8.5,8.5])kbx(M,'stoneD',X+a,c+b,6,6,100,107,{top:'stone'});
     kbx(M,'tl_wax',X,c+.3,20.6,20,74,80,{});kbx(M,'k_gold',X,c+10.4,4,1,75,79,{});p3Q(M,'winS',[X-2,56,c+10.2],[X+2,56,c+10.2],[X+2,68,c+10.2],[X-2,68,c+10.2],{ref:[X,60,c],sh:2});kglow(M,X,62,c+11);kbx(M,'stone',X,c+10,24,3,0,5,{})}
   b3Box(M,'wood',x-15,x+15,90,95,c+2,c+9,{top:'woodL'});p3Disc(M,'p_wheel',x,96,c+9.6,11);kbx(M,'p_iron',x,c+10,3,1.6,94.5,97.5);
   // the jib, out over the pan
   const jx=x-60,jz=c+24;p3Beam(M,'wood',[x-28,98,c+9],[jx,93,jz],3.2);p3Beam(M,'wood',[x-30,66,c+10],[jx+12,94,jz-9],2.2);p3Disc(M,'p_iron',jx,91,jz+2,3.4);
   p3Beam(M,'p_rope',[jx,92,jz],[x-30,95,c+13],.9);p3Beam(M,'p_rope',[x-30,95,c+13],[x-10,98,c+10],.9);
   M.dyn=D=>{D.ref=[x,40,c-40];const hp=TLS.u*46,j=TLS.sh>0?Math.sin(T*60)*TLS.sh*1.2:0;
     b3Box(D,'planks',x-11,x+11,hp+j,hp+2.6+j,c-10,c+10,{top:'planks'});for(const a of[-1,1])kbx(D,'p_iron',x+a*10.6,c,1.6,21,hp+j,hp+3+j);
     tlHang(D,x,c,10,9,hp+2.6+j,hp+41);kbx(D,'p_rope',x,c+8,1,1,hp+41,86);p3Beam(D,'tl_chain',[x,hp+41,c],[x,hp+41,c+8],.9)}}},
 // the pay pan: two tiles of planking on chains. Rocks on one end, room for one more on the other
 tlpan:{n:'The pay pan',g:'Market & work',big:1,f(M,{x,z}){const c=z-12;M.vx=[[x-23,6,c-10],[x+23,0,c+10]];
   for(const q of[-21,21])kbx(M,'stoneD',x+q,c,5,22,0,1.2,{top:'stone'});kbx(M,'p_iron',x,c,2.4,2.4,90,93);
   M.dyn=D=>{D.ref=[x,40,c-40];const pp=(1-TLS.u)*11;b3Box(D,'woodL',x-22,x+22,pp,pp+2.6,c-10,c+10,{top:'boardW'});kbx(D,'tl_wax',x,c+10.2,44,.8,pp+.4,pp+2.2);for(const a of[-1,1])kbx(D,'p_iron',x+a*21.6,c,1.6,21,pp,pp+3);
     tlHang(D,x,c,21,9,pp+2.6,pp+40);kbx(D,'p_rope',x,c,1,1,pp+40,91);
     const n=TLS.n,R=[[-14,-3,7,11],[-7,3,6,9],[-15,4,5,7],[-10,-2,5,8],[-6,-5,4,6]];for(let i=0;i<R.length&&i<n*2-1;i++){const r=R[i];tlRock(D,x+r[0],c+r[1],r[2],pp+2.6+(i>2?8:0),r[3])}
     if(!n)for(const r of[[-20,14,5,6],[-9,16,4,5],[-29,8,4,4]])tlRock(D,x+r[0],c+r[1],r[2],0,r[3])}}},
 // his shield: an iron grille that comes up out of the platform, one rung for each rock on the pan. Drawn after whoever stands behind it
 tlshut:{n:'Snag\'s shield',g:'Market & work',big:1,f(M,{x,z}){const c=z-12;M.vx=[[x,1,c],[x,0,c]];kbx(M,'p_iron',x,c+11.5,24,1.2,0,.8);for(const q of[-12,12])kbx(M,'p_iron',x+q,c+9.4,1.2,1.6,0,92);
   M.dyn=D=>{D.ref=[x,20,c-30];const hp=TLS.u*46+2.6,s=tlSlats(),H=s?4+s*7:0,Z=c+9.4;if(!s){for(const q of[[-9,17],[6,20]])kbx(D,'tl_shield',x+q[0],c+q[1],13,6,0,1.4);return}
     b3Q(D,'tl_grate',[x-10,hp,Z],[x+10,hp,Z],[x+10,hp+H,Z],[x-10,hp+H,Z],20,H,{ref:[x,hp+10,c-20],ol:false,sh:1.1});
     for(const a of[-1,1])b3Q(D,'tl_grate',[x+a*10,hp,Z],[x+a*11,hp,c-2],[x+a*11,hp+H,c-2],[x+a*10,hp+H,Z],10,H,{ref:[x,hp+10,c],ol:false,sh:.8});
     kbx(D,'p_iron',x,Z,21,1.4,hp+H,hp+H+1.6);for(let i=0;i<s;i++)kbx(D,'tl_shield',x,Z+.2,21,1,hp+3+i*7,hp+4.6+i*7);kbx(D,'tl_wax',x,Z+.5,5,1,hp+H-7,hp+H-2)}}},
 // the price board
 tlboard:{n:'The toll board',g:'Market & work',f(M,{x,z}){const c=z-8;M.vx=[[x-9,40,c-2],[x+9,0,c+2]];for(const a of[-7,7])p3Post(M,'wood',x+a,c,2.2,0,36);
   p3Q(M,'tl_board',[x-8,12,c+1.4],[x+8,12,c+1.4],[x+8,36,c+1.4],[x-8,36,c+1.4],{ref:[x,24,c-10],sh:1});b3Box(M,'wood',x-9,x+9,36,37.6,c-1.6,c+1.6,{})}},
 // the clerk's folding desk: the book, the ink, the wax press. v 0 open · 1 a strip of red wax in the press · 2 the paper out, sealed
 tldesk:{n:'The clerk\'s desk',g:'Market & work',big:1,vs:3,f(M,{x,z,v}){const c=z-10;M.vx=[[x-13,30,c-7],[x+13,0,c+7]];
   for(const a of[-1,1]){p3Beam(M,'wood',[x+a*11,0,c-5],[x+a*11,15,c+5],1.6);p3Beam(M,'wood',[x+a*11,0,c+5],[x+a*11,15,c-5],1.6)}b3Box(M,'woodL',x-13,x+13,15,16.6,c-7,c+7,{});
   b3Box(M,'hm_ledger',x-11,x-2,16.6,18.8,c-4,c+5,{});p3Drum(M,'p_iron','p_iron',x+1,c+4,1.6,1.3,16.6,19.4);p3Beam(M,'k_marble',[x+1,19.4,c+4],[x+3.6,25,c+2],.6);
   // the press: an iron frame, a screw, a plate
   const px=x+8,up=v===1?0:3;for(const a of[-3.4,3.4])kbx(M,'p_iron',px+a,c-1,1.4,1.4,16.6,27);kbx(M,'p_iron',px,c-1,9,2,27,28.6);kbx(M,'p_iron',px,c-1,1.6,1.6,19+up,31);kbx(M,'p_iron',px,c-1,6,1,31,32);
   kbx(M,'p_iron',px,c-1,6.4,5,17.6+up,19+up);kbx(M,'stoneD',px,c-1,7,5.6,16.6,17.4);if(v===1)kbx(M,'tl_wax',px,c-1,5,1.4,17.4,17.9);
   if(v===2)p3Q(M,'tl_page',[x-1,16.8,c+6.6],[x+6,16.8,c+6.6],[x+6,16.8,c-1],[x-1,16.8,c-1],{ref:[x,0,c],sh:1.2});for(let i=0;i<3;i++)kbx(M,'tl_wax',x+10.4,c+3.4+i*1.4,3.6,.9,16.6,17.2)}},
 // the gang chain along the verge: six rings. v 0 taut, people in it · 1 lying where it fell, one ring gone
 tlchain:{n:'The gang chain',g:'Market & work',big:1,flat:1,vs:2,f(M,{x,z,v}){const c=z-12;M.vx=[[x-70,6,c-3],[x+70,0,c+3]];kbx(M,'stoneD',x-74,c,7,7,0,5,{top:'stone'});p3Post(M,'p_iron',x-74,c,2,5,12);
   for(let i=0;i<6;i++){const X=x-60+i*24,Z=c+(v?[3,-4,5,-2,4,-5][i]:0);if(i<5)p3Beam(M,'tl_chain',[X,1,Z],[X+24,1,c+(v?[3,-4,5,-2,4,-5][i+1]:0)],1.5);if(!(v&&i===5))kbx(M,'p_iron',X,Z+(v?2:5),4.4,4.4,0,1.4)}
   p3Beam(M,'tl_chain',[x-74,9,c],[x-60,1,c+(v?3:0)],1.5)}},
 // the cart nobody has moved: one wheel sunk, the shafts down, and a young tree up through the axle
 tlcart:{n:'The cart',g:'Market & work',big:1,f(M,{x,z}){const c=z-12;M.vx=[[x-20,22,c-10],[x+22,0,c+10]];
   const T=(X,h)=>h+ (X-x)*-.07;b3Box(M,'planks',x-18,x+18,9,11,c-9,c+9,{top:'woodL'});for(const s of[-1,1]){p3Q(M,'planks',[x-18,T(x-18,11),c+s*9],[x+18,T(x+18,11),c+s*9],[x+18,T(x+18,19),c+s*9],[x-18,T(x-18,19),c+s*9],{ref:[x,14,c],sh:s>0?1:.7})}
   p3Q(M,'planks',[x-18,11,c-9],[x-18,11,c+9],[x-18,20,c+9],[x-18,20,c-9],{ref:[x,14,c],sh:.8});
   p3Disc(M,'p_wheel',x-9,8,c+10.6,8);p3Disc(M,'p_wheel',x-9,8,c-10.6,8,1);p3Disc(M,'p_wheel',x+10,5,c+10.6,8);p3LogZ(M,'wood',null,x-9,8,c-11,c+11,1.4);
   for(const s of[-1,1])p3Beam(M,'wood',[x+18,9,c+s*6],[x+36,1,c+s*7],1.8);kbx(M,'k_turf',x+9,c+11,11,3,0,2);kbx(M,'sw_sack',x-10,c-2,9,7,11,15.4);kbx(M,'p_crate',x+2,c+3,7,7,11,17)}},
 // the outer bar on the Petal Road: up, and rusted there
 tlouter:{n:'The outer bar',g:'Water & camp',f(M,{x,z}){const zc=z-5;M.vx=[[x-16,36,zc-3],[x+16,0,zc+3]];for(const s of[-1,1]){b3Box(M,'stoneD',x+s*13-2.5,x+s*13+2.5,0,32,zc-3,zc+3,{top:'stone'});b3Box(M,'stone',x+s*13-3.2,x+s*13+3.2,32,34,zc-3.6,zc+3.6,{})}
   p3Beam(M,'p_iron',[x-13,30,zc+1],[x+9,58,zc+1],2.2);kbx(M,'stoneD',x-17,zc+1,5,4,24,30);p3Beam(M,'p_rope',[x+9,58,zc+1],[x+11,36,zc+1],.8)}}});
const tlSlats=()=>!TLS.n?0:TLS.n+(TLS.u>.02&&P&&P.x===TL.stand[0]&&P.y===TL.stand[1]?1:0);
const tlHang=(M,X,Z,w,d,h0,top)=>{for(const a of[-1,1])for(const b of[-1,1])p3Beam(M,'tl_chain',[X+a*w,h0,Z+b*d],[X,top,Z],1.1)};

// ---------- the roots: painted, like the trees ----------
const tlRootImg=(()=>{const C={};return k=>{if(C[k])return C[k];const W=118,H=70,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),t=document.createElement('canvas');t.width=W;t.height=H;const tg=t.getContext('2d'),R=rng(770+k*9);
  const lay=(pts,w,col,dx,dy)=>{tg.clearRect(0,0,W,H);tg.lineCap='round';tg.lineJoin='round';tg.strokeStyle='#fff';tg.lineWidth=w;tg.beginPath();tg.moveTo(pts[0][0]+dx,pts[0][1]+dy);for(let i=1;i<pts.length;i+=2)tg.quadraticCurveTo(pts[i][0]+dx,pts[i][1]+dy,pts[i+1][0]+dx,pts[i+1][1]+dy);tg.stroke();
    const d=tg.getImageData(0,0,W,H).data;g.fillStyle=col;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>120)g.fillRect(x,y,1,1)};
  const root=(pts,w)=>{lay(pts,w+2,'#140c12',0,0);lay(pts,w,'#3c2632',0,0);lay(pts,w*.62,'#5c3c48',-.6,-1.2);lay(pts,Math.max(1,w*.22),'#86606a',-1,-w*.3)};
  const A=[[[4,H-2],[18,H-52-k*4],[52,H-46],[80,H-40],[92,H-3]],[[40,H-2],[52,H-30],[74,H-34-k*3],[100,H-36],[114,H-2]],[[20,H-2],[30,H-22],[48,H-18],[60,H-14],[66,H-2]]];
  root(A[1],9);root(A[0],12-k);root(A[2],7);
  const d=g.getImageData(0,0,W,H).data,top=x=>{let y=0;while(y<H&&!d[(y*W+x)*4+3])y++;return y};
  for(let i=0;i<26;i++){const x=6+R()*(W-12)|0,y=top(x);if(y<H-6){g.fillStyle=R()<.5?'#4a6a3a':'#5e8244';g.fillRect(x,y,2+(R()*2|0),1);if(R()<.4)g.fillRect(x,y+1,1,1)}}
  for(let i=0;i<4+k;i++){const x=10+R()*(W-20)|0,y=top(x);if(y<H-8&&y>5){g.fillStyle='#2a6a7a';g.fillRect(x,y-3,1,3);g.fillStyle='#9adae0';g.fillRect(x-1,y-5,3,2);g.fillStyle='#d8f4f4';g.fillRect(x,y-5,1,1)}}
  return C[k]=c}})();
function tlPut(k,tx,ty,o){o=o||{};const q=ktProp(k,o).prop;const p={img:q.img,kind:q.kind,x:TX(tx),y:FY(ty)+1,tx,ty,fy:o.fy!=null?o.fy:ty+.4,ph:0,pid:'p'+tx+'_'+ty+k,solid:0,big:1,m3o:q.m3o,m3k:q.m3k};props.push(p);return p}

// ---------- the place ----------
MAPS.toll=(()=>{const W=38,H=24,g=[];for(let y=0;y<H;y++)g.push([...'T'.repeat(W)]);const put=(x,y,c)=>{g[y][x]=c};
 const south=x=>18+(hash(x,77)<.3?1:0),east=y=>y<7?32:y<13?33:y<16?31:33;
 for(let x=1;x<W-1;x++)for(let y=2;y<south(x);y++){if(x>=east(y)){put(x,y,'R');continue}const bare=x>22&&y<11?.9:x>9&&y<=tlBank(x)+2?.55:x>19?.4:.16;put(x,y,hash(x*7+y,y*3+x)<bare?'.':',')}
 for(let x=3;x<23;x++)for(let y=2;y<=tlBank(x);y++)put(x,y,'c');for(let x=23;x<32;x++)for(let y=1;y<6;y++)put(x,y,'c');
 for(let x=20;x<W-1;x++)for(let y=south(x);y<H;y++)put(x,y,'R');
 for(let y=0;y<H;y++){const x=y>13?6:7;put(x,y,'~');put(x+1,y,'~')}
 for(let x=0;x<28;x++)put(x,11,'=');put(7,11,'b');put(8,11,'b');for(const y of[10,11,12])put(0,y,'W');for(let y=7;y<11;y++)put(27,y,'=');put(27,6,'_');put(27,5,'E');
 for(const x of[23,24,25,29,30,31])put(x,6,'F');put(26,6,'i');put(28,6,'i');
 for(let x=28;x<37;x++)put(x,11,'=');put(37,11,'X');put(29,12,'l');for(let x=32;x<37;x++){put(x,12,'u');put(x,13,'u');if(x>33)put(x,14,'u')}
 put(12,14,'f');put(18,15,'t');put(11,15,'e');put(13,16,'e');put(10,13,'u');put(19,13,'r');put(22,9,'P');put(29,7,'n');put(4,9,'s');put(30,9,'z');put(31,13,'i');put(30,14,'i');put(32,9,'i');
 return{id:'toll',name:'The Toll Road',sub:'Where the road pinches',bio:'blossom',tier:2,key:1,wisps:2,rows:g.map(r=>r.join('')),
 legend:{T:ktTree('blossom','plum','oak','blossom','maple'),R:ktTree('shade','plum','shade','bloodwood'),c:{m:5},i:{m:5},W:exitTo('road','east'),E:exitTo('keep','west'),X:exitTo('roots','west'),u:ktPlant(['bramble','shrub','holly','juniper'],{solid:1}),l:ktProp('stonelamp',{as:'tlway',v:2,lamp:'i',lh:26,r:3}),
  b:Object.assign({t:'bridge',path:1},ktProp('bridge')),F:ktProp('fortwall'),f:ktProp('campfire',{as:'tlfire',lamp:'f',lh:10,r:4}),t:ktProp('tent',{v:1}),e:ktProp('bedroll',{solid:0}),u:ktProp('barrels'),r:ktProp('barrow'),
  P:ktProp('tlboard'),n:ktProp('bannerpole'),z:ktProp('crates'),s:pr(SIGN,'sign')},
 bld:[ktHouse('gatehouse',28,4,{n:'Mudgrin\'s Keep',lit:1,kind:'keepwall'}),ktHouse('watchtower',22,4,{n:'Mudgrin\'s Keep',kind:'keepwall'})],
 grow:[['meadow',1,4,5,5,1.1],['meadow',1,13,5,4,1],['marsh',5,14,2,3,.8],['meadow',10,6,5,2,.5],['meadow',9,16,9,2,.7],['meadow',20,13,6,3,.6]],
 spawns:{start:[1,11],west:[1,11],east:TL.neck,roots:[36,11],inside:TL.exit},
 ground(g){// red clay washed down off the cut, and the ruts of everything that turned round here
   for(let x=9;x<32;x++){const fr=x>22?6:tlBank(x);if(fr<0)continue;for(let i=0;i<40;i++){const h=hash(x*17+i,i*5),h2=hash(i*3,x*11+i),X=x*24+h*24,Y=(fr+1)*12+h2*h2*(x>22?46:30);g.fillStyle=['rgba(164,80,58,.5)','rgba(142,62,46,.45)','rgba(196,120,88,.4)'][i%3];g.fillRect(X|0,Y|0,2+(h2*3|0),1)}}
   g.fillStyle='rgba(60,36,26,.28)';for(let x=230;x<640;x+=3){g.fillRect(x,139+Math.sin(x*.045)*2|0,2,1);g.fillRect(x,146+Math.sin(x*.045+1)*2|0,2,1)}},
 firstVisit(){},
 onLoad(){tlLoad()}}})();
C3MAPS.add('toll');TONE.toll=.4;OST_PLACE.toll='field';
const tlOpenNow=()=>!!flags.snag_down;
Object.assign(FL,{tlclay:{n:'The Clay Cut',d:()=>'Red clay. The road was dug through it, and it has been trying to come back ever since.',acts:[]},
 tlroot:{n:'A Root',d:()=>'The first of the Capwood. Thicker than the cart.',acts:[]},
 tlcart:{n:'The Cart',d:()=>'One wheel is sunk to the hub. A young tree has come up through the axle.',acts:[]},
 tlboard:{n:'The Toll Board',d:()=>'5. 10. 20. Each one struck out. Then, in red: FIFTY.',acts:[]},
 tlfire:{n:'The Queue\'s Fire',d:()=>flags.snag_down?'Still warm. Nobody stayed to put it out.':'Nine days of ash.',acts:[]},
 tlgate:{n:'The Toll Scale',d:()=>flags.snag_down?'Nobody is being weighed.':'The platform he stands on hangs from the same rope as the pay pan. While he outweighs the pan, the gate is shut.',acts:[]},
 tlpan:{n:'The Pay Pan',d:()=>TLS.n?'Rocks on one end. Travellers paid in them when the gold ran out. There is room for one more on the other end.':'Empty. It weighs nothing now.',acts:[]},
 tldesk:{n:'The Clerk\'s Desk',d:()=>flags.tollSeen?'A release, sealed in red. The date is scratched in beside it.':'A ledger, an ink pot and a wax press.',acts:[]},
 tlway:{n:'A Stump Lantern',d:()=>'Blue glass. Somebody from the Lantern Stumps keeps it lit, where the quiet way leaves the road.',acts:[]},
 tlchain:{n:'The Gang Chain',d:()=>flags.tollSeen?'Five rings. The sixth walked off.':'Six rings, six ankles.',acts:[]}});

// ---------- who is here ----------
Object.assign(PX_NPC,{clerk:'clerk',dbt1:'debtor3',dbt2:'debtor1',dbt3:'debtor2',dbt4:'debtor1',dbt5:'debtor3',dbt6:'debtor2',pedlar:'pedlar',lame:'lame',tq1:'villager1',tq2:'villager2',tq3:'queuer',tcon1:'tollboy',tcon2:'tollorc',snagsit:'snag'});
const tlLine=(id,name,x,y,when,say,o)=>NPCS.push(Object.assign({id,name,map:'toll',x,y,still:1,when,spr:()=>S.gob[1],talk(){return{start:'a',a:{t:typeof say==='function'?say():say}}}},o||{}));
tlLine('clerk','The clerk',TL.desk[0],TL.desk[1]-1,()=>true,()=>flags.tollSeen?'Six out. The book balances. It has never done that.':'One moment.');
for(let i=0;i<6;i++)tlLine('dbt'+(i+1),'A labourer',10+i,7,()=>!flags.tollSeen,'...',{face:i%2?-1:1});
tlLine('pedlar','A pedlar',13,13,()=>!flags.snag_down,()=>{if(Q('roots')<0)qset('roots',0);return'Nine days. There is the root way, past the Stumps. It is black under the keep.'},{face:-1});
tlLine('lame','A traveller',11,14,()=>!flags.snag_down,'I turned my ankle on the clay. He still wanted fifty.');
tlLine('tq1','A traveller',16,13,()=>!flags.snag_down,'The cart was here when I came. So was the tree.',{face:-1});
tlLine('tq2','A traveller',17,14,()=>!flags.snag_down,'We tried paying in rocks. The scale took them. He did not.');
tlLine('tq3','A traveller',20,12,()=>!flags.snag_down,'Fifty gold, or your teeth. I have counted my teeth.');
tlLine('tcon1','A conscript',24,5,()=>!flags.snag_down,'...',{lift:41});tlLine('tcon2','A conscript',30,5,()=>!flags.snag_down,'...',{lift:41,face:-1});
tlLine('snagsit','Lieutenant Snag',29,8,()=>!!flags.snag_down,'The toll was MY idea. He never thought of anything.',{face:-1});
{const f=placeNpc;placeNpc=function(n){const o=f(n);if(n.lift)o.lift=n.lift;return o}}
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='toll')s.add('snag');return s}}
MD.tlstack={n:'The rock stack',hp:3,atk:0,def:0,xp:0,spd:0,obj:1,col:'#9a9a90',d:'Rocks, paid in place of gold. Their weight holds his shield up.'};MS.tlstack=mk(22,20,()=>{});

// ---------- state ----------
const tlOn=()=>!!cur&&cur.id==='toll';
const tlSnag=()=>mons.find(m=>m.k==='snag'&&!m.dead);
const tlStackM=()=>mons.find(m=>m.k==='tlstack'&&!m.dead);
const tlRocks=()=>{const s=tlStackM();return s?s.hp:0};
const tlUp=()=>flags.tollUp||0;
const tlAt=(e,p)=>!!e&&e.x===p[0]&&e.y===p[1];
const tlHome=m=>tlAt(m,TL.gate);
const tlThen=(t,f)=>{const m=npcs;later(t,()=>{if(cutscene==='tl'&&npcs===m&&state==='play')f()})};
const tlSay=(lines,fn)=>story(lines,()=>{cutscene='tl';fn&&fn()});
const tlCam=()=>TLS.cam&&tlOn()?TLS.cam:null;
const tlN=id=>npcs.find(n=>n.id===id&&!n.gone);
function tlLook(k,v){const p=props.find(q=>q.kind===k);if(p&&p.m3o.v!==v)rwLook(p,v)}
function tlClink(x,y){tone(2400,.05,'square',.03,1700);tone(1500,.07,'triangle',.03,900,.04);burst(TX(x),TY(y)+3,'#aab',5,36,50,1.1,.4)}
function tlLoad(){const open=tlOpenNow(),rocks=flags.tollN==null?3:flags.tollN;Object.assign(TLS,{u:open?(flags.tollN===0?0:1):tlUp()/3,n:rocks,sh:0,st:0,cam:null,t:0});
  TLSEG.forEach((s,i)=>tlPut('tlclay',(s[0]+s[1])>>1,tlBank(s[0]),{v:i,fy:tlBank(s[0])+.5}));
  tlPut('tlgate',TL.gate[0],TL.gate[1],{fy:TL.gate[1]-.1});tlPut('tlshut',TL.gate[0],TL.gate[1],{fy:TL.gate[1]+.3});tlPut('tlpan',TL.stack[0],TL.stack[1],{fy:TL.stack[1]-.05}).x+=12;
  tlPut('tldesk',TL.desk[0],TL.desk[1],{v:flags.tollSeen?2:0});map[TL.desk[1]][TL.desk[0]]=5;tlPut('tlchain',13,7,{v:flags.tollSeen?1:0,fy:6.6}).x-=12;
  tlPut('tlcart',TL.cart[0],TL.cart[1]);map[TL.cart[1]][TL.cart[0]]=5;map[TL.cart[1]][TL.cart[0]-1]=5;trees.push({img:ktOne('sapling',1),x:TX(TL.cart[0])-9,y:FY(TL.cart[1])-3,tx:TL.cart[0],ty:TL.cart[1],ph:1.3});
  [[31,13,0],[30,14,1],[32,9,2],[24,18,1],[28,18,0]].forEach(([x,y,k])=>{props.push({img:tlRootImg(k),kind:'tlroot',x:TX(x),y:FY(y)+3,tx:x,ty:y,ph:k,solid:1,big:1})});
  if(!open){const m=spawn('snag',TL.gate[0],TL.gate[1],false);m.unique=1;m.face=-1;turnTo(m,0,1);if(rocks>0){const r=spawn('tlstack',TL.stack[0],TL.stack[1],false);r.hp=rocks;r.max=3;r.lift=14}else map[TL.stack[1]][TL.stack[0]]=0}
  else if(rocks>0)map[TL.stack[1]][TL.stack[0]]=5;
  questTick()}

// ---------- the release ----------
// a scene as a list of steps; each step is handed the next one
function tlSeq(steps){let i=0;const next=()=>{const f=steps[i++];if(f&&cutscene==='tl')f(next)};next()}
const tlNarr=(lines)=>next=>tlSay(lines,next);
const tlPause=t=>next=>tlThen(t,next);
function tlRelease(){cutscene='tl';travel=null;hideInfo();TLS.cam={rx:13,ry:8.6};const c=tlN('clerk'),D=[TL.desk[0],TL.desk[1]-1];
  sfGo('hero',gnPath([P.x,P.y],[13,10]).slice(1),4.2,()=>turnTo(P,0,-1));
  tlSeq([tlPause(1.1),tlNarr([['narr','On the verge, a clerk is unchaining six debt labourers.']]),
    next=>{sfGo('clerk',[[16,7],[16,8],[15,8],[14,8],[13,8],[12,8],[11,8],[10,8]],4.4,()=>turnTo(c,0,-1));
      for(let i=0;i<6;i++)tlThen(.62+i*.23,()=>{const n=tlN('dbt'+(6-i));tlClink(15-i,7);if(n)swing(n,0,1,1.2,1)});tlThen(2.3,()=>{tlLook('tlchain',1);next()})},
    tlNarr([['clerk','The man carrying your release died on the road.'],['clerk','A sealed release takes effect when its bearer dies. A king killed his couriers once. That is the law he got.']]),
    // the old man is half way to the bridge before anyone thinks of his ankle
    next=>{sfGo('dbt1',[[9,7],[9,8],[9,9],[9,10],[9,11],[8,11],[7,11],[6,11]],3.4,()=>{});if(c)turnTo(c,-1,1);tlThen(1.3,next)},
    tlNarr([['narr','One is so glad he leaves with the chain still on his ankle.']]),
    next=>{if(c)c._wa={k:'wait1',t0:T};tlThen(1.5,next)},
    next=>sfGo('clerk',[[10,9],[10,10],[9,11],[8,11],[7,11]],6.5,()=>{tlClink(6,11);const o=tlN('dbt1');if(o)turnTo(o,1,0);tlThen(.5,next)}),
    next=>sfGo('clerk',[[8,11],[9,11],[10,10],[10,9],[10,8],[11,8],[12,8],[13,8],[14,8],[15,8],[16,8],[16,7],D],6.5,()=>{turnTo(c,0,1);tlLook('tldesk',1);noise(.1,.1,500);tone(180,.12,'square',.05,90);tlThen(.5,next)}),
    tlNarr([['narr','Red wax goes into the press. You see your own hand reaching for it.']]),
    // the moment he lost
    next=>{flash('#fff',.7);if(SFX.rewind)SFX.rewind();else tone(900,.5,'sine',.06,200);tlLook('tldesk',2);
      for(let i=1;i<=6;i++){const n=tlN('dbt'+i);if(n){n._sf=null;n.x=n.rx=3+i;n.y=n.ry=11;turnTo(n,-1,0)}}tlThen(.9,next)},
    tlNarr([['narr','When the paper comes out, six people are already on the bridge.']]),
    next=>{for(let i=1;i<=6;i++){const n=tlN('dbt'+i);if(n){const p=[];for(let x=n.x-1;x>=0;x--)p.push([x,11]);sfGo('dbt'+i,p,3,()=>{n.gone=1})}}tlThen(1.6,next)},
    tlNarr([['narr','Your glass holds the shape of one hand. It has no place to put six people.']]),
    ()=>{flags.tollSeen=1;for(let i=1;i<=6;i++){const n=tlN('dbt'+i);if(n)n.gone=1}TLS.cam=null;cutscene=null;questTick();renderQuestHud();autoSave()}])}

// ---------- the scale ----------
// The pay pan and his platform hang from one rope. Rocks hold the grille up in front of him; while he outweighs the pan the gate is shut.
// Three ways: knock the rocks off and fight him; stand on the empty end of the pan; or get him off his platform and keep him off it.
MD.snag.ai=function(m,adj){if(!tlOn()||flags.snag_down)return false;const G=TL.gate,home=tlHome(m),rocks=tlRocks(),far=manh(m.x,m.y,G[0],G[1]);if(m.mad>0&&!home)m.mad--;
  if(home){if(tlUp()>0){if(!m.said){m.said=1;ftext(wx(m),wy(m)-34-(m.lift||0),'PUT. IT. DOWN.','#c8d842',.9,1.8);SFX.roar()}return true}
    if(adj){monHit(m);return true}if(!rocks)return false;
    if(m.mad>0&&manh(P.x,P.y,G[0],G[1])<=4){const n=TL.neck;if(!entAt(n[0],n[1])){turnTo(m,0,1);m.x=n[0];m.y=n[1];m.moved=T;ftext(wx(m),wy(m)-30,'RIGHT.','#c8d842',.9,1);return true}}
    const a=aligned(m,2,3);if(a){setTele(m,'lunge',a);return true}return true}
  // off the platform: he comes back for it when he hears it go, unless somebody is keeping him busy
  if(rocks>0&&!adj&&(tlUp()>=1||m.mad<=0||far>=4)){if(tlUp()>=1&&!m.heard){m.heard=1;ftext(wx(m),wy(m)-30,'MY GATE!','#c8d842',.9,1.2)}const b=m.x+','+m.y;stepToward(m,bfs(G[0],G[1]));if(b===m.x+','+m.y&&cheb(m.x,m.y,P.x,P.y)<=1)monHit(m);return true}
  return false};
{const f=teleTiles;teleTiles=function(m){const t=m.tele;if(!t||m.k!=='snag'||!tlOn()||t.k!=='lunge')return f(m);const out=[];for(let i=1;i<=3;i++){const x=m.x+t.d[0]*i,y=m.y+t.d[1]*i;if(solid(x,y)&&!heroAt(x,y))break;out.push([x,y]);if(entAt(x,y))break}return out}}
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){o=o||{};
  if(m&&!m.dead&&tlOn()){
    if(m.k==='tlstack'){d=1;const X=wx(m),Y=wy(m)-12;later((delay||0)+.02,()=>{SFX.crash();TLS.sh=1;burst(X,Y,'#aaa69a',16,120,90);shake(4)});const r=f.call(this,m,d,false,delay,o);flags.tollN=Math.max(0,m.hp);const s=tlSnag();if(s&&m.hp>0&&!s.yell){s.yell=1;later(.5,()=>ftext(wx(s),wy(s)-34-(s.lift||0),'LEAVE THOSE!','#c8d842',.9,1.4))}if(m.hp<=0)tlStackDown();return r}
    if(m.k==='snag'&&o.src!=='mon'&&!flags.snag_down){m.mad=5;const rocks=tlRocks();if(tlHome(m)&&rocks>0){d=Math.max(1,Math.round(d*[1,.66,.33,0][Math.min(3,rocks)]));crit=false;const X=wx(m),Y=wy(m)-18-(m.lift||0);later((delay||0)+.02,()=>{tone(1300,.09,'square',.05,700);tone(2100,.05,'triangle',.04,1500,.03);burst(X,Y+12,'#dfe6ee',7,90,60,1,.35)});
        if(rocks>=3){flags.tollClang=(flags.tollClang||0)+1;if(flags.tollClang===2)later(.8,()=>tockSay('He never steps off that platform. What is it holding down?'))}}}}
  return f.call(this,m,d,crit,delay,o)}}
function tlStackDown(){map[TL.stack[1]][TL.stack[0]]=0;const s=tlSnag();later(.25,()=>{SFX.slam();shake(7);TLS.sh=1.4;if(s&&!s.dead){s.stun=Math.max(s.stun,1);ftext(wx(s),wy(s)-34,'MY SHIELD!','#c8d842',.9,1.6)}})}
function tlTick(){if(flags.snag_down||cutscene)return;const s=tlSnag(),hs=alive(),pay=(tlRocks()>0?1:0)+(hs.some(h=>tlAt(h,TL.stand))?1:0),his=s&&tlHome(s)?1.5:hs.some(h=>tlAt(h,TL.gate))?1:0;let up=tlUp();
  if(pay>his){up++;TLS.sh=.7;tone(120,.3,'sawtooth',.05,70);noise(.2,.08,900);ftext(TX(TL.gate[0]),TY(TL.gate[1])-50-up*10,'creak','#e8dcc0',.8,.9)}
  else if(up>0){up=0;SFX.slam();shake(5);TLS.sh=1;const g=tlSnag();if(g)g.said=0}
  flags.tollUp=up;if(up>=3)tlOpen(s&&tlHome(s)?'stand':'draw')}
MAPS.toll.onTick=tlTick;
MAPS.toll.sync=function(){const r=tlStackM();map[TL.stack[1]][TL.stack[0]]=r||(flags.snag_down&&(flags.tollN==null||flags.tollN>0))?5:0};
{const f=bossDown;bossDown=function(m){if(m.k==='snag'&&tlOn()){tlOpen(tlRocks()>0?'fight':'stack',[m.x,m.y]);return}return f.apply(this,arguments)}}
{const f=useExit;useExit=function(ex){if(tlOn()&&ex.to==='keep'&&!flags.snag_down){tlOpen('draw');return}return f.apply(this,arguments)}}

// ---------- the gate opens ----------
function tlOpen(way,at){if(TLS.st)return;TLS.st=1;const s=tlSnag(),sx=s?[s.x,s.y]:at||null,beat=way==='stack'||way==='fight';flags.snag_down=1;flags.tollWay=way;flags.tollN=tlRocks();flags.tollUp=flags.tollN>0?3:0;if(!flags.keepRoute)flags.keepRoute='gate';
  cutscene='tl';travel=null;targeting=null;hideInfo();TLS.cam={rx:26,ry:8.2};
  for(const m of mons.slice())if(m.k==='snag'||m.k==='tlstack'){m.dead=true;mons=mons.filter(q=>q!==m)}if(combat)endCombat();cur.sync();TLS.xp=beat?0:MD.snag.xp;
  // where he ends up: on the platform as it goes, or wherever he was standing
  const g=placeNpc(NPCS.find(q=>q.id==='snagsit'));if(way==='stand'){g.x=g.rx=TL.gate[0];g.y=g.ry=TL.gate[1];g.lift=TLS.u*46+2.6;g.up=1;turnTo(g,0,1)}else{let p=sx||[26,8];if(tlAt({x:p[0],y:p[1]},TL.gate)||tlAt({x:p[0],y:p[1]},TL.neck)||entAt(p[0],p[1]))p=[[28,7],[26,7],[28,8],[26,8]].find(q=>!entAt(q[0],q[1])&&!solid(q[0],q[1]))||[28,7];g.x=g.rx=p[0];g.y=g.ry=p[1];turnTo(g,0,-1)}
  tone(110,.9,'sawtooth',.06,60);noise(.9,.1,700);shake(6);TLS.sh=1.2;
  tlThen(beat?.9:1.5,()=>tlSay(beat?[['narr','Lieutenant Snag sits down heavily in the road.'],['snagsit','Tell... Verek... I quit.']]:way==='stand'?[['snagsit','Put me DOWN. You can\'t all just WALK in.']]:[['snagsit','That is MY gate.'],['narr','Nobody is standing on the scale.']],()=>way==='inside'?(party.forEach((h,i)=>{if(h!==P){h.x=h.rx=25;h.y=h.ry=8+i}}),sfGo('hero',[TL.gate,TL.neck,[26,8]],4,()=>{turnTo(P,1,-1);tlPour(way,g)})):tlPour(way,g)))}
const tlAfter=(t,f)=>{const m=npcs;later(t,()=>{if(npcs===m&&state==='play')f()})};
function tlPour(way,g){const N=TL.neck,G=TL.gate,E=TL.exit,q=['tq3','tq1','pedlar','tq2'];let last=0;
  // off the platform, so the road is clear under it
  if(way==='stand'){g.x=g.rx=28;g.y=g.ry=7;g.drop=1}
  q.forEach((id,i)=>{const n=tlN(id);if(!n)return;const path=gnPath([n.x,n.y],N).slice(1).concat([G,E]);last=Math.max(last,i*.55+path.length/4.4);tlThen(i*.55,()=>sfGo(id,path,4.4,()=>{n.gone=1}))});
  // one conscript slips out with them; the other goes for the man who cannot walk
  const a=tlN('tcon2'),b=tlN('tcon1'),L=tlN('lame');
  if(a){a.lift=0;a.x=a.rx=G[0];a.y=a.ry=G[1];tlThen(.3,()=>{const p=gnPath(N,[9,11]).slice(0).concat([[8,11],[7,11],[4,11],[0,11]]);sfGo('tcon2',[N].concat(p),5,()=>{a.gone=1})})}
  if(b&&L){b.lift=0;b.x=b.rx=E[0];b.y=b.ry=E[1];const side=[L.x+1,L.y],back=gnPath(side,N).slice(1).concat([G,E]);
    tlThen(1.2,()=>sfGo('tcon1',[G,N].concat(gnPath(N,side).slice(1)),4.6,()=>{turnTo(b,-1,0);
      tlAfter(.5,()=>{sfGo('lame',gnPath([L.x,L.y],N).slice(1).concat([G,E]),2.2,()=>{L.gone=1});tlAfter(.45,()=>sfGo('tcon1',back,2.2,()=>{b.gone=1}))})}))}
  tlThen(Math.max(3.2,last+.4),()=>tlSay(way==='stand'?[['narr','They walk in. Nobody pays.']]:[['narr','The queue does not wait to be told.']],()=>{
    TLS.cam=null;cutscene=null;if(TLS.xp){shareXP(TLS.xp);TLS.xp=0}bigText('THE TOLL GATE IS OPEN','#ffd23a','Mudgrin\'s Keep is through it');questTick();renderQuestHud();autoSave()}))}
function tlFrame(dt){if(typeof party!=='undefined'&&party)for(const h of party){const on=tlOn()&&Math.abs(h.rx-TL.stand[0])<.5&&Math.abs(h.ry-TL.stand[1])<.5;if(on){h.lift=(1-TLS.u)*11+2.6;h._tl=1}else if(h._tl){h.lift=0;h._tl=0}}
  if(!tlOn()||state==='title')return;const tgt=flags.snag_down?(flags.tollN===0?0:1):tlUp()/3;TLS.u+=(tgt-TLS.u)*Math.min(1,dt*(tgt<TLS.u?10:1.8));if(Math.abs(tgt-TLS.u)<.003)TLS.u=tgt;
  TLS.sh=Math.max(0,TLS.sh-dt*1.7);TLS.n=flags.snag_down?(flags.tollN==null?3:flags.tollN):tlRocks();
  const s=tlSnag();if(s)s.lift=Math.abs(s.rx-TL.gate[0])<.5&&Math.abs(s.ry-TL.gate[1])<.5?TLS.u*46+2.6:0;const r=tlStackM();if(r)r.lift=(1-TLS.u)*11+2.6;
  const g=tlN('snagsit');if(g&&g.up){if(g.drop){g.lift=Math.max(0,g.lift-dt*150);if(!g.lift){g.up=0;g.drop=0;shake(3);SFX.step('dirt',0)}}else g.lift=TLS.u*46+2.6}
  if(!flags.tollSeen&&!cutscene&&!dlg&&canAct()&&P.x>=9&&P.x<=19&&!combat)tlRelease()}
{const f=loadMap;loadMap=function(...a){TLS.cam=null;TLS.st=0;if(cutscene==='tl')cutscene=null;return f.apply(this,a)}}
SPEAK.snagsit=SPEAK.snag;

// ---------- the Petal Road now leads here, and the keep opens on to this side ----------
MAPS.road.legend.Q=exitTo('toll','west');MAPS.keep.legend.W=exitTo('toll','east');for(const k of['3','4','5'])MAPS.road.legend[k]={};
{const R=MAPS.road,ol=R.onLoad;R.sync=function(){const g=props.find(p=>p.kind==='tollgate');if(g){g.img=GATE[1];map[g.ty][g.tx]=0}};
 R.onLoad=function(){ol&&ol.call(this);this.sync()}}
{const f=useExit;useExit=function(ex){if(cur&&cur.id==='keep'&&ex.to==='toll'&&!flags.snag_down){toast('THE TOLL GATE','Shut. Snag is standing on the other side of it.');return}return f.apply(this,arguments)}}
FL.tollgate={n:'The Outer Bar',d:()=>'Up, and rusted that way. The toll is taken further on now.',acts:[]};
