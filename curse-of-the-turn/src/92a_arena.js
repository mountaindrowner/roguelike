// ================= the new battles, on trial: the places they are fought in =================
// Off unless the page asks for it (window.COTT_BATTLE, or ?battle in the address): the game everyone plays is untouched.
// Touch a creature on the map and the fight happens here. Each stage is a whole round room, built on every side, because the
// lens goes round it: it waits behind the party's shoulders, swings out to whoever moves, and comes right round to see their faces.
// The wall between the lens and the fight is taken away as it passes (btSee). One stage per dungeon, and one for its Keeper.
//   Directions: 0 is east, 90 south, -90 north. Behind the party the lens looks toward -28: whatever is grandest stands there.
const BTL={on:!!(window.COTT_BATTLE||window.COTT_TURN||/[?&](battle|turn)\b/.test(location.search)),st:null};
const BTO=[15,15],BTR=290;// the middle, in tiles; how far off the walls are, in world px
const BTA={
 cellar:{map:'btcellar',hero:[[11,15],[10,13],[10,17],[8,15]],foe:[[[17,12],[16,15],[17,18]],[[21,12],[20,15],[21,18]]],boss:[18,15]},
 court:{map:'btcourt',hero:[[11,15],[10,13],[10,17],[8,15]],foe:[[[17,12],[16,15],[17,18]],[[21,12],[20,15],[21,18]]],boss:[18,15]}};
const BTAT=new Set(['btcellar','btcourt']),btHere=()=>!!cur&&BTAT.has(cur.id);// every ground a fight can stand on (the rest join in 92i_fields.js)
// ---------- paint ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 b3Tex('bt_wall',B(64,64,1945,({F,P,R})=>{F(0,0,64,64,'#17151b');for(let r=0;r<6;r++){let x=-((r%2)*9);const h=10+(r%3===1?1:0),y=(r*10.67)|0;while(x<64){const w=13+((R()*3)|0)*4,c=b3C(['#5a5660','#514d58','#625c60','#4b4954'][(R()*4)|0],.86+R()*.28);F(x,y,w-1,h-1,c);F(x,y,w-1,1,b3C(c,1.32));F(x,y+h-2,w-1,1,b3C(c,.62));for(let i=0;i<5;i++)P(x+((R()*w)|0),y+((R()*h)|0),b3C(c,.8+R()*.5));x+=w}}for(let i=0;i<26;i++)P((R()*64)|0,40+((R()*24)|0),R()<.5?'#4f6a3c':'#3e5634')}),1);
 b3Tex('bt_dark',B(64,112,1946,({F,P,R})=>{for(let y=0;y<112;y++)for(let x=0;x<64;x++){const e=Math.max(0,1-Math.min(x,63-x)/9),br=((x+((y/9|0)%2)*7)%15===0||y%9===0)?.72:1;P(x,y,b3C('#2a2632',(.5+y/112*.62+e*.55)*br*(.92+R()*.16)))}}));
 b3Tex('bt_plush',B(32,32,1956,({F,P,R})=>{for(let y=0;y<32;y++)for(let x=0;x<32;x++)P(x,y,b3C('#7c1a2a',.8+.22*Math.sin((x+y)*.785)*Math.sin((x-y)*.785)+R()*.1));for(let y=4;y<32;y+=8)for(let x=4;x<32;x+=8)P(x,y,'#e0b050')}),1);
 b3Tex('bt_glow',B(64,64,1955,({P,R})=>{for(let y=0;y<64;y++)for(let x=0;x<64;x++){const d=Math.hypot((x-31.5)/34,(y-44)/40),k=Math.max(0,1-d),br=(x+((y/7|0)%2)*6)%13===0||y%7===0?.74:1;P(x,y,b3C('#a0561e',(.16+k*k*1.05)*br*(.92+R()*.16)))}}),1);
 b3Tex('bt_brass',B(32,32,1947,({F,P,R})=>{F(0,0,32,32,'#a8782e');for(let y=0;y<32;y+=2)F(0,y,32,1,y%4?'#b4853a':'#996a26');for(let i=0;i<40;i++)P((R()*32)|0,(R()*32)|0,R()<.5?'#d8aa54':'#7c5220');F(0,0,32,1,'#e6c070');F(0,31,32,1,'#5c3c16')}),1);
 // the great wheel, seen flat on: rim, eight spokes, sixty-four teeth
 b3Tex('bt_wheel',B(128,128,1948,({g,P})=>{g.clearRect(0,0,128,128);for(let y=0;y<128;y++)for(let x=0;x<128;x++){const X=x-63.5,Y=y-63.5,r=Math.hypot(X,Y),a=Math.atan2(Y,X);if(r>63.4)continue;const u=((a/(Math.PI/24))%1+1)%1;if(r>57&&(u<.22||u>.78))continue;const sp=((a/(Math.PI/4)+.5)%1+1)%1-.5,s=Math.abs(sp)*Math.PI/4*r;if(r<45&&r>13&&s>4.4)continue;
   const l=1.05+(-X-Y)/260,ring=r>=45;let c=ring?(r>57?'#c08a44':r>54.5||r<47?'#4a2e18':((a+4)/(Math.PI/8)|0)%2?'#86582f':'#78502c'):r<=13?(r<4?'#17141a':r<11?'#6a5038':'#8a6a44'):s>3?'#54361e':'#8a5e36';if(ring&&r<54.5&&r>47&&((a+4)/(Math.PI/8)%1)<.08)c='#c8c0b0';P(x,y,b3C(c,l))}}));
 b3Tex('bt_cog',B(64,64,1949,({g,P})=>{g.clearRect(0,0,64,64);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const X=x-31.5,Y=y-31.5,r=Math.hypot(X,Y),a=Math.atan2(Y,X);if(r>31.4)continue;const u=((a/(Math.PI/10))%1+1)%1;if(r>25&&(u<.24||u>.76))continue;const hole=Math.hypot(Math.abs(X)-13,Y)<5.6||Math.hypot(X,Math.abs(Y)-13)<5.6;if(hole)continue;const l=1.08+(-X-Y)/120;P(x,y,b3C(r<5?'#1c181c':r>22?'#94908c':r>20?'#4c4a50':'#716e72',l))}}));
 b3Tex('bt_tunnel',B(48,56,1950,({g,F,P,R})=>{g.clearRect(0,0,48,56);for(let y=0;y<56;y++)for(let x=0;x<48;x++){const X=(x-23.5)/23.5,top=y<24?Math.hypot(X,(24-y)/24):Math.abs(X);if(top>1)continue;const e=top>.86;P(x,y,e?(((x*3+y*5)>>3)%2?'#6c6670':'#56525c'):b3C('#0d1016',.6+y/56*.9))}for(let i=0;i<7;i++){const x=9+R()*30|0;F(x,34+(R()*8|0),2,14,'rgba(120,170,190,.22)')}}));
 b3Tex('bt_junk',B(64,64,1951,({F,P,R})=>{F(0,0,64,64,'#140e0c');for(let i=0;i<46;i++){const x=(R()*64)|0,y=(R()*64)|0,w=7+((R()*17)|0),h=4+((R()*9)|0),c=b3C(['#6e4a2a','#7c5834','#5a3c22','#86663e','#584a40'][(R()*5)|0],.8+R()*.4);F(x,y,w,h,'#0e0908');F(x,y,w-1,h-1,c);F(x,y,w-1,1,b3C(c,1.4));if(w>12)for(let k=x+3;k<x+w-2;k+=5)F(k,y+1,1,h-2,b3C(c,.7))}}),1);
 b3Tex('bt_flag',B(24,48,1952,({g,F,P,R})=>{g.clearRect(0,0,24,48);for(let y=0;y<48;y++){const e=y>38?Math.abs(((y-38)*1.2)|0):0;for(let x=0;x<24;x++){if(y>38&&Math.abs(x-11.5)<e)continue;if(R()<.012&&y>8)continue;P(x,y,b3C('#7a1c24',.84+.2*Math.sin(x*.8)+(y<2?.4:0)))}}F(5,10,14,2,'#d8a840');g.fillStyle='#d8a840';for(const x of[5,11,17]){F(x,5,2,6,'#d8a840');P(x,4,'#ffe08a')}F(7,14,10,8,'#d8a840');F(8,16,2,2,'#4a1016');F(14,16,2,2,'#4a1016');F(9,22,6,3,'#d8a840');F(10,20,1,5,'#4a1016');F(13,20,1,5,'#4a1016')}));
}}
Object.assign(B3MAT,{bt_wall:5,bt_dark:0,bt_brass:4,bt_wheel:6,bt_cog:4,bt_tunnel:0,bt_junk:6,bt_flag:0});
// ---------- the lens ----------
// A shot is {a: which way it looks (degrees off north, turning left is minus), p: how steeply down, w: world px across the picture, d: how far
// off it stands (near is deep perspective), at:[x,y] tile it looks at, k: how far down the picture that point sits, s: how fast it gets there}.
// It keeps still unless it has a reason to move, and it always looks from the same side, so left and right never change places.
const BTC={on:0,s:null,v:{},to:null,sw:.1,k:0};
const btDeg=Math.PI/180;
function btShot(o,snap){const t=Object.assign({},BTC.to||{a:-62,p:16,w:340,d:340,at:[14.8,15],k:.66,s:4.6},o);BTC.to=t;if(snap)BTC.s=null;return t}
function btCam(real){if(!btHere()){if(BTC.on){BTC.on=0;BTC.s=null;C3.fov=24;C3.cyK=.56;C3.pit=null;JX.hold=0;trnSet(0)}return false}
 const t=BTC.to||btShot({});let s=BTC.s;const tall=cw<ch,W=t.w*(tall?.78:1),G={a:t.a,p:t.p,w:W,d:t.d,x:TX(t.at[0]),y:FY(t.at[1])-6,k:t.k-(tall?.1:0)};if(!s||!BTC.on){s=BTC.s=Object.assign({},G);BTC.v={}}BTC.on=1;if(BTC.orbit)t.a+=real*BTC.orbit;
 const w=t.s,n=Math.max(1,Math.ceil(real/.017)),dt=Math.min(.05,real)/n;for(let i=0;i<n;i++)for(const q in G){const v=BTC.v[q]||0;BTC.v[q]=v+(w*w*(G[q]-s[q])-2*w*v)*dt;s[q]+=BTC.v[q]*dt}
 const sw=BTC.sw,a=(s.a+Math.sin(T*.33)*2.6*sw)*btDeg,pt=(s.p+Math.sin(T*.47+1)*.7*sw)*btDeg,ZS=cw/s.w;C3.pit=Math.max(.05,pt);C3.fov=2*Math.atan(ch/2/(s.d*ZS))/btDeg;C3.cyK=s.k;C3.th=0;JX.hold=ZS/SC-1;if(Math.abs(JX.zoom-JX.hold)>.4)JX.zoom=JX.hold;
 trnSet(a);camX=s.x;camY=s.y;btSee();return true}
// a piece of wall between the lens and the middle is not there
function btSee(){for(const p of props)if(p.bt!=null){const c=Math.cos(p.bt),z=Math.sin(p.bt),near=c*C3.si+z*C3.co;p.gone=near>(C3.pit>.6?-.3:.26)}}
// ---------- the pieces ----------
const btV=(o,deg,r)=>[o[0]+Math.cos(deg*btDeg)*r,o[1]+Math.sin(deg*btDeg)*r];
// a wall from a to b (x,z), standing h high, seen from the side `o` is on
const btWallQ=(M,t,a,b,h0,h1,o,sh)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];b3Q(M,t,[a[0],h0,a[1]],[b[0],h0,b[1]],[b[0],h1,b[1]],[a[0],h1,a[1]],L,h1-h0,{ref:[m[0]*2-o[0],(h0+h1)/2,m[1]*2-o[1]],ol:false,sh})};
// along the wall from a to b, a fraction u of the way, `out` proud of it
const btOn=(a,b,u,out,o)=>{const x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u,dx=o[0]-x,dz=o[1]-z,L=Math.hypot(b[0]-a[0],b[1]-a[1]);let nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L;if(nx*dx+nz*dz<0){nx=-nx;nz=-nz}return[x+nx*out,z+nz*out]};
// a flat picture hung on the wall between two fractions of it
const btHang=(M,t,a,b,u,w,h0,h1,out,o,sh)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),k=w/2/L,p=btOn(a,b,u-k,out,o),q=btOn(a,b,u+k,out,o),T=p3T(t),m=[(p[0]+q[0])/2,(p[1]+q[1])/2];b3Q(M,t,[p[0],h0,p[1]],[q[0],h0,q[1]],[q[0],h1,q[1]],[p[0],h1,p[1]],T.w,T.h,{ref:[m[0]*2-o[0],h0,m[1]*2-o[1]],ol:false,sh})};
// a disc standing across the line from the middle, r wide, turned by `an`: c its hub [x,h,z], deg the way it stands
const btSpin=(D,t,c,r,an,deg,o)=>{const ux=-Math.sin(deg*btDeg),uz=Math.cos(deg*btDeg),k=Math.cos(an)*r,s=Math.sin(an)*r,Q=(u,v)=>{const e=u*k-v*s;return[c[0]+e*ux,c[1]+u*s+v*k,c[2]+e*uz]};p3Q(D,t,Q(-1,-1),Q(1,-1),Q(1,1),Q(-1,1),{ref:[c[0]*2-o[0],c[1],c[2]*2-o[1]],ol:false})};
// the middle of the room, from a piece set down at tile tx,ty
const btMid=(x,z,tx,ty)=>[x+(BTO[0]-tx)*24,z+(BTO[1]-ty)*24];
const btTile=(deg,r)=>[Math.round(BTO[0]+Math.cos(deg*btDeg)*r/24),Math.round(BTO[1]+Math.sin(deg*btDeg)*r/24)];
// the mill: sixteen bays, starting half a bay left of the grand view; the three about it are one opening with the wheel in it
const BTMB=[];for(let i=2;i<15;i++)BTMB.push(-28+22.5*i);
const btArch=(M,a,b,u,w,h,o,t)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let k=0;k<9;k++){const an=Math.PI*(k+.5)/9,q=btOn(a,b,u-Math.cos(an)*(w/2+4)/L,5,o);kbx(M,k===4?'stone':t||'stoneD',q[0],q[1],k===4?14:15,12,h+Math.sin(an)*w*.42-7,h+Math.sin(an)*w*.42+8)}};
const btRib=(M,q,o)=>{b3Prism(M,'stoneD',q[0],q[1],17,14,0,12);b3Prism(M,'bt_wall',q[0],q[1],11,11,12,150);b3Prism(M,'stoneD',q[0],q[1],12,18,150,170);let p=[q[0],164,q[1]];for(let k=1;k<=5;k++){const e=k/5*.5,n=[q[0]+(o[0]-q[0])*e,164+Math.sin(e*2.6)*86,q[1]+(o[1]-q[1])*e];p3Beam(M,'stoneD',p,n,11);p=n}};
const BTCB=[];for(let i=1;i<15;i++)BTCB.push(-28+11.25+22.5*i+0);
ktMore({
 // under the mill: the floor stands in the race like a drum, kerbed, with stepping stones off it
 btdrum:{n:'Under the mill: the drum',g:'Battle stages',big:1,flat:1,f(M,{x,z}){const o=[x,z],R=206,N=48;M.ref=[x,30,z];for(let i=0;i<N;i++){const a=btV(o,i*7.5,R),b=btV(o,i*7.5+7.5,R),c=btV(o,i*7.5,R-10),d=btV(o,i*7.5+7.5,R-10),h=3+((i*7)%5)*.7,m=btV(o,i*7.5+3.75,R);
    b3Q(M,'stone',[a[0],h,a[1]],[b[0],h,b[1]],[d[0],h,d[1]],[c[0],h,c[1]],24,9,{ref:[m[0],-20,m[1]],ol:false,sh:i%3?1.05:.94});btWallQ(M,'stone',c,d,0,h,o,.8)}
   for(const[g,n]of[[-140,3],[-96,2],[62,3],[164,2]])for(let i=0;i<n;i++){const q=btV(o,g+i*2,R+16+i*21);b3Prism(M,'stoneD',q[0],q[1],10,9,-3,2+(i%2))}
   // the side of the drum, down into the water: only the half that faces the lens
   M.dyn=D=>{D.ref=[o[0],-60,o[1]];for(let i=0;i<N;i++){const g=(i*7.5+3.75)*btDeg;if(Math.cos(g)*C3.si+Math.sin(g)*C3.co<.02)continue;const a=btV(o,i*7.5,R),b=btV(o,i*7.5+7.5,R),h=3+((i*7)%5)*.7;p3Q(D,'stoneD',[a[0],-26,a[1]],[b[0],-26,b[1]],[b[0],h,b[1]],[a[0],h,a[1]],{ref:o.length?[o[0],0,o[1]]:0,ol:false})}}}},
 // one bay of the wall round it: a blind arch, and in some of them something kept there
 btbay:{n:'Under the mill: a bay',g:'Battle stages',big:1,flat:1,vs:13,f(M,{x,z,v}){const g=BTMB[v],[tx,ty]=btTile(g,BTR),o=btMid(x,z,tx,ty),a=btV(o,g-11.25,BTR),b=btV(o,g+11.25,BTR),H=238,L=Math.hypot(b[0]-a[0],b[1]-a[1]);M.ref=[o[0],30,o[1]];const kind=['stores','arch','lamp','arch','stores','lamp','arch','lamp','steps','arch','lamp','drain','arch'][v];
   btWallQ(M,'bt_wall',a,b,0,H,o);btRib(M,btOn(a,b,0,6,o),o);
   if(kind==='drain'){btHang(M,'bt_tunnel',a,b,.5,80,0,104,1.5,o);for(let i=0;i<5;i++){const q=btOn(a,b,.5+(i-2)*14/L,4,o);kbx(M,'p_iron',q[0],q[1],3,3,0,78)}btArch(M,a,b,.5,84,62,o)}
   else{btHang(M,'bt_dark',a,b,.5,60,0,112,1.5,o,.9);btArch(M,a,b,.5,64,98,o);for(const s of[-1,1]){const q=btOn(a,b,.5+s*36/L,5,o);b3Prism(M,'stoneD',q[0],q[1],6,6,0,98)}}
   if(kind==='lamp'){const q=btOn(a,b,.5,14,o);kbx(M,'stone',q[0],q[1],22,16,0,24);kcandle(M,q[0]-4,q[1],24);kcandle(M,q[0]+5,q[1]+2,24);const h=btOn(a,b,.02,20,o);hhChain(M,h[0],h[1],120,210,3);p3Drum(M,'p_iron','p_iron',h[0],h[1],6,8,108,120);kglow(M,h[0],122,h[1])}
   if(kind==='stores'){for(const[u,f,s]of[[.3,22,1.5],[.5,28,1.3],[.42,14,1.2]]){const q=btOn(a,b,u,f,o);swSack(M,q[0],q[1],0,s)}const q=btOn(a,b,.76,22,o);p3Drum(M,'p_barrel','woodL',q[0],q[1],13,13,0,30)}
   if(kind==='steps')for(let i=0;i<11;i++){const q=btOn(a,b,.5,96-i*9,o),c=btV(o,g,1),f=Math.hypot(q[0]-o[0],q[1]-o[1]);const p=btV(o,g-8.5,f),r=btV(o,g+8.5,f),p2=btV(o,g-8.5,f+9),r2=btV(o,g+8.5,f+9),h=6+i*13,h0=h-13;btWallQ(M,'stone',p,r,Math.max(0,h0-6),h,o);b3Q(M,'stoneD',[p[0],h,p[1]],[r[0],h,r[1]],[r2[0],h,r2[1]],[p2[0],h,p2[1]],44,9,{ref:[q[0],h-30,q[1]],ol:false,sh:1.15})}
   M.vx=[[a[0],H,a[1]],[b[0],0,b[1]],[btV(o,g,150)[0],250,btV(o,g,150)[1]]]}},
 // the grand view: a bay as wide as three, with the pit wheel turning in it, and firelight from the mill's own workings behind
 btwheel:{n:'Under the mill: the wheel',g:'Battle stages',big:1,flat:1,f(M,{x,z}){const g=-28,[tx,ty]=btTile(g,BTR),o=btMid(x,z,tx,ty),a=btV(o,g-33.75,BTR),b=btV(o,g+33.75,BTR),L=Math.hypot(b[0]-a[0],b[1]-a[1]),H=238;M.ref=[o[0],30,o[1]];
   const A=btV(o,g-30,BTR+66),B=btV(o,g+30,BTR+66);{const L2=Math.hypot(B[0]-A[0],B[1]-A[1]),T2=[(A[0]+B[0])/2,(A[1]+B[1])/2];b3Q(M,'bt_glow',[A[0],0,A[1]],[B[0],0,B[1]],[B[0],H,B[1]],[A[0],H,A[1]],64,64,{ref:[T2[0]*2-o[0],100,T2[1]*2-o[1]],ol:false,sh:1.5})}
   // the sides of the hole it turns in, so no slit of nothing shows past the pillars
   {const ax=btV(o,g,BTR+33);for(const[p,q]of[[a,A],[b,B]]){const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];b3Q(M,'bt_wall',[p[0],0,p[1]],[q[0],0,q[1]],[q[0],H,q[1]],[p[0],H,p[1]],Math.hypot(q[0]-p[0],q[1]-p[1]),H,{ref:[m[0]*2-ax[0],H/2,m[1]*2-ax[1]],ol:false,sh:.5})}}
   btWallQ(M,'bt_wall',a,b,204,H+16,o);btRib(M,btOn(a,b,0,6,o),o);
   for(let k=0;k<15;k++){const an=Math.PI*(k+.5)/15,q=btOn(a,b,.5-Math.cos(an)*.49,8,o);kbx(M,k%2?'stoneD':'stone',q[0],q[1],28,15,104+Math.sin(an)*104-9,104+Math.sin(an)*104+10)}
   for(const s of[.03,.97]){const q=btOn(a,b,s,8,o);b3Prism(M,'stone',q[0],q[1],12,12,0,108)}
   // the frame it hangs in, its shaft, and what it has been driving all this time
   const P=(u,f)=>btOn(a,b,.5+u/L,f,o),fw=(u,h,f)=>{const q=P(u,f);return[q[0],h,q[1]]};p3Beam(M,'wood',fw(-140,0,-12),fw(-112,150,-12),12);p3Beam(M,'wood',fw(128,0,-12),fw(104,150,-12),12);p3Beam(M,'wood',fw(-150,150,-12),fw(150,150,-12),13);p3Beam(M,'wood',fw(0,104,-34),fw(0,104,14),17);
   for(const[u,h]of[[-96,30],[-60,64],[72,46],[110,92],[20,30]]){const q=P(u,-52);kglow(M,q[0],h,q[1])}
   M.vx=[[A[0],H+30,A[1]],[B[0],0,B[1]],[btV(o,g,150)[0],250,btV(o,g,150)[1]]];
   M.dyn=D=>{D.ref=[o[0],60,o[1]];const w=T*.13+(BTL.spin||0);const q=P(0,-6),r=P(98,4),t=P(118,-2),u=P(-108,2);btSpin(D,'bt_wheel',[q[0],104,q[1]],96,w,g,o);btSpin(D,'bt_cog',[r[0],42,r[1]],36,-w*2.7,g,o);btSpin(D,'bt_cog',[t[0],112,t[1]],27,w*3.6,g,o);btSpin(D,'bt_cog',[u[0],38,u[1]],31,-w*3.1,g,o)}}},
 // the Rat King's hall: a ring of heaps, no two the same height or as far off, nailed together from everything the mill ever lost
 btheap:{n:'The Rat King\'s hall: a heap',g:'Battle stages',big:1,flat:1,vs:14,f(M,{x,z,v}){const g=BTCB[v],[tx,ty]=btTile(g,BTR),o=btMid(x,z,tx,ty),rr_=k=>262+hash(k,41)*52,a=btV(o,g-11.25,rr_(v)),b=btV(o,g+11.25,rr_(v+1)),H=[150,190,120,170,210,140,176,128,196,150,116,184,160,206][v],L=Math.hypot(b[0]-a[0],b[1]-a[1]);M.ref=[o[0],30,o[1]];
   btWallQ(M,'bt_junk',a,b,0,H,o,.42);for(let k=0;k<9;k++){const row=k<4?0:k<7?1:2,u=row===0?(k+.5)/4:row===1?(k-3.5)/3:(k-6)/3,q=btOn(a,b,u,[34,20,8][row]+hash(k,v+3)*8,o),w=27+hash(k,v+7)*17,h0=[0,24,52][row],h=h0+20+hash(k,v+11)*[16,26,H*.36][row],t=['p_crate','planks','wood','p_crate','planks','wood','p_crate'][(k*3+v*5)%7];kbx(M,t,q[0],q[1],w,w*.8,h0*.4,h,{sh:[.62,.5,.36][row]});if((k*5+v)%6===1)p3Drum(M,'p_barrel','woodL',q[0],q[1],9,10,h,h+22);if((k*7+v*3)%9===2){const c=btOn(a,b,u,46,o);btSpin(M,'p_wheel',[c[0],h*.6+8,c[1]],15,k,g,o)}}
   const c=btOn(a,b,0,4,o);b3Prism(M,'wood',c[0],c[1],8,6,0,H+34);p3Beam(M,'wood',[c[0],H+26,c[1]],[o[0]+(c[0]-o[0])*.45,H+66,o[1]+(c[1]-o[1])*.45],9);
   if(v%3===1){btHang(M,'bt_flag',a,b,.5,46,H*.42,H*.42+88,40,o);const p=btOn(a,b,.5-27/L,40,o),q=btOn(a,b,.5+27/L,40,o);p3Beam(M,'wood',[p[0],H*.42+88,p[1]],[q[0],H*.42+88,q[1]],5)}
   if(v%2===0){const q=btOn(a,b,.4,50,o);for(const[d,e]of[[0,0],[9,3],[4,9]])kcandle(M,q[0]+d,q[1]+e,0)}
   M.vx=[[a[0],H+40,a[1]],[b[0],0,b[1]],[btV(o,g,130)[0],H+70,btV(o,g,130)[1]]]}},
 // his seat, on top of the biggest: a cartwheel for a halo, and the coins that have run down off it
 btseat:{n:'The Rat King\'s seat',g:'Battle stages',big:1,flat:1,f(M,{x,z}){const g=-28,[tx,ty]=btTile(g,BTR),o=btMid(x,z,tx,ty),a=btV(o,g-22.5,300),b=btV(o,g+22.5,300),L=Math.hypot(b[0]-a[0],b[1]-a[1]),P=(u,f)=>btOn(a,b,.5+u/L,f,o);M.ref=[o[0],30,o[1]];btWallQ(M,'bt_junk',a,b,0,170,o,.4);
   for(let i=0;i<46;i++){const u=hash(i,21)*2-1,q=hash(i,23),h=Math.max(6,44*(1-Math.abs(u)*.75)*(1-q*.8)),w=20+hash(i,25)*20,c=P(u*122,28+q*86);kbx(M,['p_crate','planks','wood','planks'][i%4],c[0],c[1],w,w*.8,0,h,{sh:.6});if(i%7===3)p3Drum(M,'p_barrel','woodL',c[0],c[1],8,9,h,h+18);if(i%9===4){const e=P(u*122,40+q*86);btSpin(M,'p_wheel',[e[0],h+4,e[1]],12,i,g,o)}}
   const s=P(0,44),Y=42,Bk=P(0,26),W=P(0,18);kbx(M,'planks',s[0],s[1],52,46,Y-8,Y);btSpin(M,'p_wheel',[W[0],Y+62,W[1]],50,.2,g,o);
   const back=(t,w,h0,h1,f)=>{const p=P(-w/2,f),q=P(w/2,f);btWallQ(M,t,p,q,h0,h1,o)};back('wood',52,Y,Y+78,27);back('bt_plush',38,Y+18,Y+70,28.5);back('bt_plush',40,Y,Y+18,58);back('wood',52,Y,Y+7,60);{const p=P(-22,28),q=P(22,28),r=P(22,59),t=P(-22,59);b3Q(M,'bt_plush',[t[0],Y+18,t[1]],[r[0],Y+18,r[1]],[q[0],Y+18,q[1]],[p[0],Y+18,p[1]],40,30,{ref:[s[0],0,s[1]],ol:false,sh:1.2})}
   for(const d of[-1,1]){const q=P(d*27,44),t=P(d*25,27);kbx(M,'wood',q[0],q[1],8,24,Y,Y+34);p3Tip(M,'bt_brass',t[0],t[1],9,Y+78,Y+98)}{const c=P(0,30);btSpin(M,'rm_clock',[c[0],Y+80,c[1]],12,0,g,o)}
   for(const[u,f,h]of[[-60,96,10],[66,92,9],[-34,74,24],[38,76,22],[-104,110,0],[112,108,0],[-84,120,0],[90,124,0]]){const c=P(u,f);kcandle(M,c[0],c[1],h)}
   for(let i=0;i<60;i++){const c=P((hash(i,3)*2-1)*110,112+hash(i,7)*46);kbx(M,'bt_brass',c[0],c[1],3.4,3.4,0,1.2+hash(i,9)*2.4)}
   for(const u of[-128,128]){const q=P(u,30);const p1=P(u-24,32),p2=P(u+24,32);btHang(M,'bt_flag',a,b,.5+u/L,48,66,160,32,o);p3Beam(M,'wood',[p1[0],160,p1[1]],[p2[0],160,p2[1]],6)}
   M.vx=[[a[0],190,a[1]],[b[0],0,b[1]],[btV(o,g,130)[0],0,btV(o,g,130)[1]]]}}});
// ---------- the floors ----------
function btEll(g,x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.2832);g.fill()}
// the face let into the mill floor: twelve hours in worn brass, under everything that happens there. XII is the way they look
function btFace(g,X,Y,rx,c,c2){const ry=rx/2,off=-28*btDeg;g.save();for(const[k,w,q]of[[1,3,c],[.955,1,c2],[.74,1.5,c],[.2,2,c]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.ellipse(X,Y,rx*k,ry*k,0,0,6.2832);g.stroke()}
 for(let i=0;i<60;i++){const a=off+i/60*6.2832,h=i%5===0;g.strokeStyle=h?c:c2;g.lineWidth=h?2:1;g.beginPath();g.moveTo(X+Math.cos(a)*rx*(h?.7:.93),Y+Math.sin(a)*ry*(h?.7:.93));g.lineTo(X+Math.cos(a)*rx*(h?.76:.955),Y+Math.sin(a)*ry*(h?.76:.955));g.stroke()}
 g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='bold 30px Georgia,serif';['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{const a=off+i/12*6.2832;g.save();g.translate(X+Math.cos(a)*rx*.85,Y+Math.sin(a)*ry*.85);g.scale(1,.5);g.rotate(a+Math.PI/2);g.fillText(n,0,0);g.restore()});g.restore()}
const btCX=()=>TX(BTO[0]),btCY=()=>FY(BTO[1])-4;
function btMillFloor(g){const R=rng(1953),X=btCX(),Y=btCY();g.fillStyle='#07080c';g.fillRect(0,0,MW*TW,MH*TH);
 g.save();g.beginPath();g.ellipse(X,Y,206,103,0,0,6.2832);g.clip();g.fillStyle='#55505a';g.fillRect(0,0,MW*TW,MH*TH);
 for(let k=0;k<9;k++){const r0=k*24,r1=r0+24,n=Math.max(6,Math.round(k*5.2)),t=k*.37;for(let i=0;i<n;i++){const a0=t+i/n*6.2832,a1=t+(i+1)/n*6.2832,c=b3C(['#5e5862','#67606a','#57525c','#6a6260','#615a58'][(R()*5)|0],.86+R()*.24);g.fillStyle=c;g.beginPath();for(let q=0;q<=5;q++){const a=a0+(a1-a0)*q/5;g.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1/2)}for(let q=5;q>=0;q--){const a=a0+(a1-a0)*q/5;g.lineTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0/2)}g.closePath();g.fill();g.strokeStyle='rgba(16,13,20,.75)';g.lineWidth=1.2;g.stroke()}}
 for(let i=0;i<1300;i++){g.fillStyle=R()<.5?'rgba(255,240,220,.07)':'rgba(10,8,16,.2)';g.fillRect((X-206+R()*412)|0,(Y-103+R()*206)|0,1+R()*4,1)}
 for(let i=0;i<46;i++){const a=R()*6.28,r=140+R()*62;btEll(g,X+Math.cos(a)*r,Y+Math.sin(a)*r/2,3+R()*9,1.5+R()*3.6,R()<.5?'rgba(78,104,52,.55)':'rgba(58,82,44,.6)')}
 btFace(g,X,Y,160,'rgba(214,164,84,.62)','rgba(120,86,46,.7)');
 for(let i=0;i<11;i++){const a=R()*6.28,r=60+R()*130;btEll(g,X+Math.cos(a)*r,Y+Math.sin(a)*r/2,10+R()*16,4+R()*6,'rgba(18,16,30,.34)')}g.restore()}
function btCourtFloor(g){const R=rng(1954),X=btCX(),Y=btCY();g.fillStyle='#0c0807';g.fillRect(0,0,MW*TW,MH*TH);
 // boards of every length, no two from the same cart
 for(let y=0;y<MH*TH;y+=6){let x=-R()*40;while(x<MW*TW){const w=30+R()*60,c=b3C(['#5c4028','#6a4a2e','#513722','#745436','#5e4a3a'][(R()*5)|0],.8+R()*.34);g.fillStyle=c;g.fillRect(x|0,y,w|0,5);g.fillStyle=b3C(c,1.25);g.fillRect(x|0,y,w|0,1);g.fillStyle='#1c120c';g.fillRect((x+w)|0,y,1,5);g.fillStyle='rgba(20,12,8,.8)';g.fillRect((x+3)|0,y+2,1,1);g.fillRect((x+w-4)|0,y+2,1,1);x+=w}}
 // a carpet that was somebody's, run up to the seat, frayed; and the ring he fights in, scratched into the boards by claws
 g.save();g.translate(X,Y);g.scale(1,.5);g.rotate(-28*btDeg);const cp=(x0,x1,w,c)=>{g.fillStyle=c;g.fillRect(x0,-w,x1-x0,w*2)};cp(-60,190,37,'#4a1218');cp(-56,190,34,'#74202a');for(const s of[-1,1]){g.fillStyle='#b8883a';g.fillRect(-52,s*28-1.5,242,3)}for(let i=0;i<9;i++){g.fillStyle='#b8883a';g.save();g.translate(-34+i*26,0);g.rotate(.785);g.fillRect(-5,-5,10,10);g.fillStyle='#74202a';g.fillRect(-2.5,-2.5,5,5);g.restore()}for(let i=0;i<22;i++){g.fillStyle='#5c3a24';g.fillRect(-62,-36+i*3.4,4+R()*14,1.4)}g.restore();
 g.strokeStyle='rgba(20,12,10,.5)';for(let i=0;i<70;i++){const a=R()*6.28,r=80+R()*90,x=X+Math.cos(a)*r,y=Y+Math.sin(a)*r/2;g.lineWidth=1;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x+k*3,y);g.lineTo(x+k*3+10,y+4);g.stroke()}}
 for(let i=0;i<70;i++)btEll(g,R()*MW*TW,R()*MH*TH,4+R()*12,2+R()*5,'rgba(12,8,8,.28)');for(let i=0;i<130;i++){g.fillStyle=R()<.6?'#c8b070':'#a89050';g.save();g.translate(R()*MW*TW,R()*MH*TH);g.rotate(R()*3);g.fillRect(0,0,3+R()*7,1);g.restore()}
 g.save();g.translate(X,Y);g.scale(1,.5);const s=g.createRadialGradient(0,0,110,0,0,290);s.addColorStop(0,'rgba(8,4,6,0)');s.addColorStop(1,'rgba(8,4,6,.72)');g.fillStyle=s;g.fillRect(-500,-500,1000,1000);g.restore()}
// ---------- the places ----------
{const row=(R,ch,out)=>Array.from({length:30},(_,y)=>Array.from({length:30},(_,x)=>Math.hypot(x-15,y-15)<=R?ch:out).join('')),
  P=(id,name,o)=>{MAPS[id]=Object.assign({id,name,sub:'',bio:'cave',tier:1,key:38,wisps:0,noTurn:1,rise:()=>0,camBox:[0,0,30,30],spawns:{start:[11,15]},nolane:['start'],decor:null,sharpTop:1},o);C3MAPS.add(id);TONE[id]=.2;OST_PLACE[id]='knot';AVDARK.add(id)};
 P('btcellar','Under the Mill',{deep:{a:.26,l:1,c:'#d6d2e6'},sea:'#0a1218',water:['#0a161e','#0e2028','#15303a','#22485a','#7ab0c0'],rows:row(8.45,'.','~'),onLoad(){btPlace('cellar')},ground2:g=>btMillFloor(g)});
 P('btcourt','The Rat King\'s Court',{deep:{a:.24,l:1,c:'#eed4be'},sea:'#0c0807',rows:row(99,'.','.'),onLoad(){btPlace('court')},ground2:g=>btCourtFloor(g)});
 AVLUM.btcellar=[[.5,.5,.62],[.58,.58,.74]];AVLUM.btcourt=[[.34,.3,.34],[.4,.34,.46]]}
function btPlace(k){const P0=(q,deg,v)=>{const[tx,ty]=deg==null?BTO:btTile(deg,BTR),p=rtPut(q,tx,ty,{as:q+(v||0),v:v||0,fy:ty});p.up=0;p.see=1;if(deg==null)p.all=1;else p.bt=deg*btDeg;return p},L=(deg,r,h,reach,c)=>[BTO[0]+Math.cos(deg*btDeg)*r/24,BTO[1]+Math.sin(deg*btDeg)*r/24,h,0,reach,c];
 if(k==='cellar'){P0('btdrum');P0('btwheel',-28);BTMB.forEach((g,v)=>P0('btbay',g,v));
  c6Cold('btcellar',[L(-28,300,70,230,[.9,.5,.2]),L(-52,260,120,150,[.8,.44,.2]),L(0,250,120,150,[.8,.44,.2]),L(-140,220,170,210,[.5,.62,.9]),L(-73,240,50,150,[.35,.6,.72]),L(-118,250,70,150,[.8,.46,.2]),L(-175,250,70,160,[.7,.42,.2]),L(62,250,70,150,[.6,.36,.18]),L(-60,60,170,230,[.42,.38,.44]),L(120,90,150,220,[.4,.42,.55])])}
 else{P0('btseat',-28);BTCB.forEach((g,v)=>P0('btheap',g,v));
  c6Cold('btcourt',[L(-28,215,110,130,[.62,.36,.16]),L(-28,150,40,110,[.2,.11,.05]),L(-80,230,60,170,[.3,.17,.09]),L(-130,230,60,170,[.3,.17,.09]),L(180,230,60,170,[.3,.17,.09]),L(20,230,60,170,[.3,.17,.09]),L(80,230,60,170,[.3,.17,.09]),L(-60,50,170,230,[.42,.32,.26]),L(120,90,150,220,[.32,.26,.3])])}}
// motes in the light, and what blinks in the outfall
C6.fr.push(()=>{if(!btHere())return;if(cur.id==='btcellar'){if(fr()<.35){const q=btV([btCX(),btCY()*2],-140,150+fr()*90);parts.push({x:q[0],y:q[1]/2-60-fr()*90,vx:3,vy:5+fr()*5,t:0,life:1.6+fr(),c:'#e8ecff',s:1,g:-3})}}else if(fr()<.3){const q=btV([btCX(),btCY()*2],-28,150+fr()*60);parts.push({x:q[0],y:q[1]/2-20-fr()*30,vx:fr()*8-4,vy:-14-fr()*12,t:0,life:1.2,c:'#ffc060',s:1,g:-6})}});
C6.ov.push(()=>{if(!btHere()||cur.id!=='btcellar'||!C3.active)return;const o=[btCX(),btCY()*2],near=deg=>Math.cos(deg*btDeg)*C3.si+Math.sin(deg*btDeg)*C3.co>.2;ctx.save();ctx.setTransform(1,0,0,1,0,0);
 if(!near(-73)){const p=btV(o,-73,282),s=vfS(p[1]/2);[[-12,24,.1],[13,17,.55],[2,36,.8]].forEach(([dx,h,ph])=>{if((T*.31+ph)%1<.62||(T*.31+ph)%1>.96)return;const q=vfP(p[0],p[1]/2,h),X=q[0]+dx*s;ctx.fillStyle='#ffb040';for(const d of[-2.4,2.4])ctx.fillRect(X+d*s,q[1],1.5*s,1.5*s)})}
 // the day, falling down the steps
 if(!near(-140.5)){const p=btV(o,-140.5,300),q=btV(o,-140.5,150),w=btV([0,0],-50.5,1),A=(c,u,h)=>vfP(c[0]+w[0]*u,(c[1]+w[1]*u)/2,h),a=A(p,-34,214),b=A(p,34,214),c=A(q,78,0),d=A(q,-78,0),g=ctx.createLinearGradient((a[0]+b[0])/2,(a[1]+b[1])/2,(c[0]+d[0])/2,(c[1]+d[1])/2);g.addColorStop(0,'rgba(200,220,255,.34)');g.addColorStop(1,'rgba(200,220,255,0)');ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.8+.12*Math.sin(T*.7);ctx.fillStyle=g;ctx.beginPath();for(const e of[a,b,c,d])ctx.lineTo(e[0],e[1]);ctx.fill()}ctx.restore()});
