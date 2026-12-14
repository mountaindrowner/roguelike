// a great beast's skull, long dead and turned to stone, half sunk in the ground. Units are px; snout points to -x.
const len=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
const ell=(px,py,pz,cx,cy,cz,rx,ry,rz)=>{const x=(px-cx)/rx,y=(py-cy)/ry,z=(pz-cz)/rz,k0=len(x,y,z),k1=len(x/rx,y/ry,z/rz);return k1?k0*(k0-1)/k1:-Math.min(rx,ry,rz)};
const sph=(px,py,pz,cx,cy,cz,r)=>len(px-cx,py-cy,pz-cz)-r;
const cone=(px,py,pz,ax,ay,az,bx,by,bz,r1,r2)=>{const bax=bx-ax,bay=by-ay,baz=bz-az,pax=px-ax,pay=py-ay,paz=pz-az,l2=bax*bax+bay*bay+baz*baz;const t=Math.max(0,Math.min(1,(pax*bax+pay*bay+paz*baz)/l2));return len(pax-bax*t,pay-bay*t,paz-baz*t)-(r1+(r2-r1)*t)};
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const smax=(a,b,k)=>-smin(-a,-b,k);
function hash3(x,y,z){let h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h)}
const RN=[];{const base=[];for(const v of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])base.push([...v,1]);for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])base.push([x/1.732,y/1.732,z/1.732,1.08]);
  for(let s=0;s<8;s++)RN.push(base.map(([x,y,z,k],i)=>{x+=(hash3(s,i,1)-.5)*.5;y+=(hash3(s,i,2)-.5)*.5;z+=(hash3(s,i,3)-.5)*.5;const l=Math.hypot(x,y,z);return[x/l,y/l*(y/l>.5?1:1.25),z/l,k*(.82+hash3(s,i,4)*.32)]}))}
function fossilModel(){
  // teeth along both sides of the upper jaw, some snapped short
  const teeth=[];for(const zs of[1,-1])for(let i=0;i<9;i++){const x=-40+i*4.6,broken=hash3(i,zs,3)<.3,L=(broken?4.5:7.5+hash3(i,zs,1)*4)*(i<2?.8:1),y=12.5+i*.15;teeth.push([x,y,zs*(7.5-i*.1),x+.8,y+L,zs*(7.2-i*.1),1.5+hash3(i,zs,2)*.4,broken?.9:.25])}
  // horn: a curve from the back of the skull, sweeping back and up; the near one snapped off
  const horn=(zs,brk)=>{const pts=[];for(let i=0;i<=14;i++){const t=i/14;if(brk&&t>.62)break;pts.push([30+t*30,-9-t*16+t*t*8,zs*(9+t*6),6.2*(1-t)+1.1])}return pts};
  const H=[horn(1,true),horn(-1,false)];
  return function(px,py,pz){
    let d=ell(px,py,pz,16,-1,0,19,15,15.5);
    d=smin(d,ell(px,py,pz,34,-2,0,9,11,13),5);                 // back of the skull
    for(const zs of[1,-1])d=smin(d,ell(px,py,pz,3,-7,zs*9,10,5,6),4); // brow ridges over the eyes
    d=smin(d,cone(px,py,pz,2,2,0,-40,7,0,12.5,6.5),6);           // the long snout
    d=smin(d,ell(px,py,pz,-14,9,0,26,5.5,10),4);                 // upper jaw line
    for(const zs of[1,-1])d=smin(d,cone(px,py,pz,8,8,zs*12.5,-18,10,zs*9.5,3.6,2.4),3); // cheekbones
    d=smin(d,cone(px,py,pz,14,18,7,-34,19,5,5.5,3.5),3);         // the lower jaw, mostly sunk
    for(const pts of H){let hd=1e9;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];hd=Math.min(hd,cone(px,py,pz,a[0],a[1],a[2],b[0],b[1],b[2],a[3],b[3]))}d=smin(d,hd,3.5)}
    // the hollows: eye sockets, the window in front of the eye, nostrils, and the temple holes
    let m=0,cav=false;const sub=(e,k)=>{if(e>-.6&&e<.35)cav=true;d=smax(d,-e,k)};
    for(const zs of[1,-1]){sub(sph(px,py,pz,2,-1.5,zs*12.5,7.2),1.2);sub(ell(px,py,pz,-17,1,zs*11,6.5,3.8,5),1);sub(ell(px,py,pz,-37,1,zs*5.5,3.6,2.3,3.5),.8);sub(ell(px,py,pz,24,-11,zs*9,6,4,6),1.2)}
    // damage: a bite out of the crown, chips along the snout, a broken horn end
    d=smax(d,-sph(px,py,pz,22,-17,3,6.5),1.5);d=smax(d,-sph(px,py,pz,-25,-4,9,3.2),1);d=smax(d,-sph(px,py,pz,-6,13,11,3),1);
    if(cav&&d<.4)m=4;
    let best=d;for(const t of teeth){const v=cone(px,py,pz,...t);if(v<best){best=v;m=1}}
    // rubble and sediment heaped where it meets the ground
    const rocks=[[-47,21,9,4.5,.6],[-31,22.5,14,3.2,1.9],[41,20,13,5,2.7],[52,22,-1,3.6,.3],[-8,23,16,2.6,1.2],[25,22.5,15,3.4,2.2]];
    for(const[x,y,z,r,a]of rocks){let v=-1e9;for(const[nx,ny,nz,k]of RN[Math.round(a*10)%RN.length])v=Math.max(v,(px-x)*nx+(py-y)*ny+(pz-z)*nz-r*k);if(v<best){best=smin(best,v,.5);m=3}}
    let sed=1e9;for(const[x,z,rx,rz]of[[-24,6,22,10],[22,6,22,12],[-2,-8,30,8],[46,0,10,9]])sed=Math.min(sed,ell(px,py,pz,x,25.5,z,rx,4.2,rz)+(hash3(Math.round(px),Math.round(py*2),Math.round(pz))-.5)*.5);if(sed<best){best=smin(best,sed,2.5);if(sed<d+.5)m=5}
    // the ground cuts everything off
    best=Math.max(best,py-23.5);
    return[best,m]}}
module.exports={fossilModel,hash3};
