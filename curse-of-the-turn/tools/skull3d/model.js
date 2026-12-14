// beast skull, signed distance model; units are pixels; x right, y down, z toward the viewer
function skullModel(o){o=o||{};const horns=o.horns!==false,crystal=o.crystal!==false;
  const len=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
  const ell=(px,py,pz,cx,cy,cz,rx,ry,rz)=>{const x=(px-cx)/rx,y=(py-cy)/ry,z=(pz-cz)/rz,k0=len(x,y,z),k1=len(x/rx,y/ry,z/rz);return k1?k0*(k0-1)/k1:-Math.min(rx,ry,rz)};
  const sph=(px,py,pz,cx,cy,cz,r)=>len(px-cx,py-cy,pz-cz)-r;
  const cone=(px,py,pz,ax,ay,az,bx,by,bz,r1,r2)=>{const bax=bx-ax,bay=by-ay,baz=bz-az,pax=px-ax,pay=py-ay,paz=pz-az,l2=bax*bax+bay*bay+baz*baz;let t=Math.max(0,Math.min(1,(pax*bax+pay*bay+paz*baz)/l2));return len(pax-bax*t,pay-bay*t,paz-baz*t)-(r1+(r2-r1)*t)};
  const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
  const smax=(a,b,k)=>-smin(-a,-b,k);
  // horn path: a ram's curl, out over the top, down the side and forward under itself
  const HP=[];if(horns)for(const s of[-1,1]){const C=[s*10.6,-1.2,-.8],r0=[s*4.6,-4.4],vx=r0[0]-C[0],vy=r0[1]-C[1],rho0=Math.hypot(vx,vy),th0=Math.atan2(vy,s*vx);const pts=[];
    for(let i=0;i<=36;i++){const t=i/36,th=th0+t*4.7,rho=rho0*(1-.52*t),x=C[0]+s*rho*Math.cos(th),y=C[1]+rho*Math.sin(th),z=C[2]-.6+t*4.2,r=(2.5*Math.pow(1-t,.75)+.35)*(1+.15*Math.pow(Math.abs(Math.sin(t*24)),3)-.04);pts.push([x,y,z,r,t])}HP.push(pts)}
  const BANDS=[.14,.3];
  return function(px,py,pz){let d=ell(px,py,pz,0,-1,-1,6.2,5.3,6),m=0;
    d=smin(d,ell(px,py,pz,0,1.0,2.6,6.7,1.6,2.3),1.4);
    for(const s of[-1,1])d=smin(d,ell(px,py,pz,s*5.3,4.3,1.4,1.9,2.1,2.6),1.4);
    d=smin(d,ell(px,py,pz,0,5.6,3.0,4.9,3.4,2.7),1.6);d=smin(d,cone(px,py,pz,0,3,3,0,10.2,5,3.7,2.3),2.2);d=smin(d,ell(px,py,pz,0,10.6,5,2.7,1.7,1.9),1.2);
    let cav=1e9;for(const s of[-1,1]){const so=sph(px,py,pz,s*3.4,3.4,5.7,2.75);d=smax(d,-so,.7);if(so>-.35&&so<.2)cav=0;d=smax(d,-sph(px,py,pz,s*6.6,.6,1.8,1.4),.8)}
    const na=ell(px,py,pz,0,9.3,7.0,1.35,2.0,1.8);d=smax(d,-na,.5);let nas=na>-.35&&na<.2;if(cav===0&&d<.3)m=4;else if(nas&&d<.3)m=5;
    // a groove: the old crack across the crown
    d=smax(d,-cone(px,py,pz,.5,-6.5,1.5,2.6,-1.5,4.2,.35,.25),.3);
    let best=d;if(m>=4&&Math.abs(d)>.5)m=0;
    for(const s of[-1,1]){const f=cone(px,py,pz,s*1.6,11,5.6,s*1.9,14.8,6.2,.95,.15);if(f<best){best=f;m=3}}
    for(const pts of HP){let hd=1e9;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];const v=cone(px,py,pz,a[0],a[1],a[2],b[0],b[1],b[2],a[3],b[3]);if(v<hd)hd=v}
      const before=best;best=smin(best,hd,.9);if(hd<before+.3&&hd<d)m=1;
      for(const bt of BANDS){const i=Math.round(bt*36),a=pts[i],b=pts[i+1],tx=b[0]-a[0],ty=b[1]-a[1],tz=b[2]-a[2],tl=Math.hypot(tx,ty,tz),ux=tx/tl,uy=ty/tl,uz=tz/tl,qx=px-a[0],qy=py-a[1],qz=pz-a[2],al=qx*ux+qy*uy+qz*uz,rad=len(qx-ux*al,qy-uy*al,qz-uz*al)-(a[3]+.32),g=Math.max(rad,Math.abs(al)-.42);if(g<best){best=g;m=6}}}
    if(crystal){const sh=[[0,-4.5,2.6,-.5,-13.5,2.4,1.8],[1.7,-4,2.8,3.8,-10,3.6,1.15],[-1.5,-4.2,2.4,-3.4,-9,2.9,.95],[.6,-4.4,3.6,1.6,-7.2,5.2,.6]];for(const[ax,ay,az,bx,by,bz,r]of sh){const c=cone(px,py,pz,ax,ay,az,bx,by,bz,r,.15);if(c<best){best=c;m=2}}}
    return[best,m]}}
if(typeof module!=='undefined')module.exports={skullModel};
