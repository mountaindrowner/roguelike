// render a signed distance model to pixel art: supersampled coverage, lit and occluded, quantised to ramps with selective outlines
function renderSDF(model,o){const W=o.w,H=o.h,cx=o.cx,cy=o.cy,sc=o.scale||1,pitch=o.pitch||.32,cp=Math.cos(pitch),sp=Math.sin(pitch);
  const tr=(x,y,z)=>[x,y*cp+z*sp,-y*sp+z*cp];// screen space to model space (tilted so we see a little of the top)
  const f=(x,y,z)=>{const p=tr(x/sc,y/sc,z/sc);const r=model(p[0],p[1],p[2]);return[r[0]*sc,r[1]]};
  const norm=(x,y,z)=>{const e=.15,dx=f(x+e,y,z)[0]-f(x-e,y,z)[0],dy=f(x,y+e,z)[0]-f(x,y-e,z)[0],dz=f(x,y,z+e)[0]-f(x,y,z-e)[0],l=Math.hypot(dx,dy,dz)||1;return[dx/l,dy/l,dz/l]};
  const L=[-.5,-.48,.72],Ll=Math.hypot(...L);L[0]/=Ll;L[1]/=Ll;L[2]/=Ll;
  const out=[];const SS=3;
  for(let j=0;j<H;j++){const row=[];for(let i=0;i<W;i++){let hits=0,acc=0,mats=[0,0,0,0,0,0,0],dep=0,rim=0,nz=0;
      for(let sj=0;sj<SS;sj++)for(let si=0;si<SS;si++){const x=i-cx+(si+.5)/SS,y=j-cy+(sj+.5)/SS;let z=40,hit=false,m=0;
        for(let k=0;k<90;k++){const r=f(x,y,z);if(r[0]<.02){hit=true;m=r[1];break}z-=Math.max(r[0],.05);if(z<-40)break}
        if(!hit)continue;hits++;mats[m]++;let n=norm(x,y,z);if(m===2){const q=v=>Math.round(v*2)/2;n=[q(n[0]),q(n[1]),q(n[2])];const l=Math.hypot(...n)||1;n=n.map(v=>v/l)}let dl=Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);
        let ao=0;for(let q=1;q<=4;q++){const h=q*.7*sc;ao+=(h-f(x+n[0]*h,y+n[1]*h,z+n[2]*h)[0])/Math.pow(2,q)}const occ=Math.max(0,Math.min(1,1-ao*.55/sc));
        acc+=(.16+.84*dl)*(.5+.5*occ);dep+=z;rim+=Math.pow(Math.max(0,1-n[2]),2.2)*Math.max(0,n[0]*.75+n[1]*.25+.15);nz+=n[2]}
      if(hits<5){row.push(null);continue}const m=mats.indexOf(Math.max(...mats));row.push({v:acc/hits,m,z:dep/hits,rim:rim/hits})}out.push(row)}
  return out}
if(typeof module!=='undefined')module.exports={renderSDF};
