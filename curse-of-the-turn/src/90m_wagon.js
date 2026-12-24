// ================= the cart on the Petal Road, in 3D =================
// One shape, two lives: on its side with a wheel in the air (the opening), then back on its wheels and rolling (the ride).
// Local axes: x runs toward the pony, z across, h up; the middle of the cart is at 0, so it turns about itself.
// A part can be built plainly and then laid over: M.xf moves every point as it is put down.
{const f0=b3Face;b3Face=function(M,tex,pts,loc,W,H,o){if(!M.xf)return f0(M,tex,pts,loc,W,H,o);const X=M.xf;return f0(M,tex,pts.map(X),loc,W,H,Object.assign({},o,{ref:X((o&&o.ref)||M.ref)}))}}
Object.assign(B3MAT,{w_rag:4,w_onion:4,w_trunk:6});
function wgTextures(){const T=(n,c,r)=>b3Tex(n,c,r),P=b3Paint;
  T('w_rag',P(6,8,301,({F})=>{F(0,0,6,8,'#c8402e');F(0,0,6,1,'#e86a4a');F(1,3,1,5,'#9a2a20');F(4,2,1,6,'#a83226')}));
  T('w_onion',P(6,6,302,({F,P:p})=>{F(0,0,6,6,'#7a3a7a');F(1,0,1,6,'#9a56a0');F(3,0,1,6,'#b06ab4');p(1,1,'#e0b4e0');F(5,0,1,6,'#542454')}));
  T('w_trunk',P(20,12,303,({F,P:p})=>{F(0,0,20,12,'#6e3a2a');for(let y=0;y<12;y+=3)F(0,y,20,1,'#5a2c20');for(const x of[2,16]){F(x,0,2,12,'#c8a050');F(x,0,1,12,'#e8c878')}F(9,2,3,4,'#c8a050');p(10,4,'#2a1a10');F(0,11,20,1,'#3a1c14')}))}
{const t0=p3Textures;p3Textures=function(){t0();wgTextures()}}
const WG={L:23,W:12.5,R:11,B:10.5,T:20,ax:-4};// half length, half width, wheel, floor and rim heights, where the axle sits
// a wheel turned by `a`, both faces, its tread, and (for the one in the air) a rag caught on the rim, so a quarter turn can be seen
function wgWheel(M,x,h,z,r,a,rag){const t=p3T('p_wheel'),c=Math.cos(a),s=Math.sin(a);
  for(const[dz,back]of[[1.1,0],[-1.1,1]]){const pts=p3Ring((u,v)=>[x+u,h+v,z+dz],r);b3Face(M,'p_wheel',pts,pts.map(p=>{const u=p[0]-x,v=p[1]-h;return[(u*c+v*s+r)/(2*r)*t.w,(-u*s+v*c+r)/(2*r)*t.h]}),t.w,t.h,{ref:[x,h,z+(back?8:-8)],ol:false})}
  for(let i=0;i<8;i++){const p=B3OCT[i],q=B3OCT[i+1],R=r*.97,A=[x+Math.cos(p)*R,h+Math.sin(p)*R],B=[x+Math.cos(q)*R,h+Math.sin(q)*R];b3Q(M,'p_iron',[A[0],A[1],z-1.1],[A[0],A[1],z+1.1],[B[0],B[1],z+1.1],[B[0],B[1],z-1.1],2.2,R*.77,{ref:[x,h,z],ol:false})}
  if(rag){const u=[Math.cos(a),Math.sin(a)],n=[-u[1],u[0]],w=2,at=(k,j)=>[x+u[0]*k+n[0]*j,h+u[1]*k+n[1]*j,z+1.9];b3Q(M,'w_rag',at(r-2,-w),at(r-2,w),at(r+5,w*.7),at(r+5,-w*.7),6,8,{ref:[x,h,z-6],ol:false})}}
function wgBed(M,load){const{L,W,ax,R,B,T}=WG;
  b3Q(M,'woodL',[-L,B+.5,W],[L,B+.5,W],[L,B+.5,-W],[-L,B+.5,-W],L*2,W,{});b3Q(M,'planks',[-L,B-.1,W],[L,B-.1,W],[L,B-.1,-W],[-L,B-.1,-W],L*2,W*2,{ref:[0,B+12,0]});
  b3Walls(M,'planks',-L,L,B,T-1.5,-W,W);
  // the top rail, all the way round, and posts down the sides
  for(const z of[-W,W])b3Box(M,'wood',-L-.8,L+.8,T-2,T,z-1.1,z+1.1,{top:'woodL'});for(const x of[-L,L])b3Box(M,'wood',x-1.1,x+1.1,T-2,T,-W,W,{top:'woodL'});
  for(const x of[-L,-L/3,L/3,L])for(const z of[-W-.6,W+.6])b3Box(M,'wood',x-1.1,x+1.1,B-1.5,T+.2,z-.7,z+.7,{});
  for(const z of[-W,W])b3Box(M,'wood',-L-.7,-L+.7,B-1.5,T+.2,z-1.1,z+1.1,{});
  // underneath: two bearers and the axle
  for(const z of[-6.5,6.5])b3Box(M,'wood',-L+2,L-2,B-2.2,B-.2,z-1.2,z+1.2,{});p3LogZ(M,'p_iron',null,ax,R-1,-W-3,W+3,1.2);
  // the shafts, and the driver's board
  for(const z of[-6.5,6.5])p3Beam(M,'wood',[L-2,B,z],[L+21,B+2,z*.9],1.9);
  b3Box(M,'woodL',L-8,L-2.5,T,T+1.6,-W,W,{});
  if(load){b3Box(M,'w_trunk',L-19,L-9,B+.5,B+10,-8,2,{top:'planks'});b3Box(M,'p_sack',L-18,L-10,B+.5,B+8,3,10,{})}}
// upright: v is how far the wheels have rolled, in sixths of the way to the next spoke
P3KIND.wagon=function(M,{v}){wgBed(M,1);const a=-(v||0)*Math.PI/18;for(const s of[-1,1])wgWheel(M,WG.ax,WG.R,s*(WG.W+2.2),WG.R,a)};
// on its side: rolled back about its long axis, so we see its underneath and one wheel stands in the air
const WGA=1.02,WGO=(()=>{const c=Math.cos(WGA),s=Math.sin(WGA),h0=WG.B,up=WG.W*s+4;return p=>[p[0],(p[1]-h0)*c+p[2]*s+up,p[2]*c-(p[1]-h0)*s-3]})();
P3KIND.wagonover=function(M){M.xf=WGO;wgBed(M,0);M.xf=null};
P3KIND.wagonwheel=function(M,{v}){M.xf=WGO;wgWheel(M,WG.ax,WG.R,WG.W+2.4,WG.R,(v||0)*Math.PI/12,1);p3LogZ(M,'p_iron',null,WG.ax,WG.R,WG.W+1,WG.W+5,1.6);M.xf=null};
// what the thieves left: a trunk, a split sack, and a lot of little purple onions
P3KIND.cartspill=function(M,{x,z}){const c=z-4;p3BoxF(M,'planks','w_trunk',x-13,x+1,0,9,c-9,c-1,{top:'planks'});b3Box(M,'p_sack',x+3,x+12,0,6,c-7,c+1,{});b3Box(M,'p_sack',x+4.5,x+10,6,8,c-5.5,c-.5,{});
  for(const[a,b,r]of[[12,4,2],[7,5,1.7],[15,1,1.8],[2,4,1.6],[17,6,1.5],[-3,5,1.8],[10,8,1.6],[-9,4,1.5]])p3Drum(M,'w_onion','w_onion',x+a,c+b,r*.7,r,0,r*1.5)};
