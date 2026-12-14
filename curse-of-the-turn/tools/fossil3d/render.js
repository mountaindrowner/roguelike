// signed-distance model to pixels: supersampled, lit from the upper left, ambient occlusion, rim; returns model-space hit points for surface detail
function renderSDF(model,o){const W=o.w,H=o.h,cx=o.cx,cy=o.cy,sc=o.scale||1,pitch=o.pitch||.32,yaw=o.yaw||0,cp=Math.cos(pitch),sp=Math.sin(pitch),cyw=Math.cos(yaw),syw=Math.sin(yaw);
  const tr=(x,y,z)=>{const y1=y*cp+z*sp,z1=-y*sp+z*cp;return[x*cyw-z1*syw,y1,x*syw+z1*cyw]};
  const f=(x,y,z)=>{const p=tr(x/sc,y/sc,z/sc);const r=model(p[0],p[1],p[2]);return[r[0]*sc,r[1]]};
  const norm=(x,y,z)=>{const e=.2,dx=f(x+e,y,z)[0]-f(x-e,y,z)[0],dy=f(x,y+e,z)[0]-f(x,y-e,z)[0],dz=f(x,y,z+e)[0]-f(x,y,z-e)[0],l=Math.hypot(dx,dy,dz)||1;return[dx/l,dy/l,dz/l]};
  const L=o.light||[-.5,-.55,.67],Ll=Math.hypot(...L);for(let i=0;i<3;i++)L[i]/=Ll;
  const out=[],SS=o.ss||2,nM=8;
  for(let j=0;j<H;j++){const row=[];for(let i=0;i<W;i++){let hits=0,acc=0,mats=new Array(nM).fill(0),dep=0,rim=0,P=[0,0,0],N=[0,0,0],up=0;
      for(let sj=0;sj<SS;sj++)for(let si=0;si<SS;si++){const x=i-cx+(si+.5)/SS,y=j-cy+(sj+.5)/SS;let z=120,hit=false,m=0;
        for(let k=0;k<160;k++){const r=f(x,y,z);if(r[0]<.03){hit=true;m=r[1];break}z-=Math.max(r[0]*.9,.06);if(z<-120)break}
        if(!hit)continue;hits++;mats[m]++;let n=norm(x,y,z);if(m===3){const q=v=>Math.round(v*1.6)/1.6;n=[q(n[0]),q(n[1]),q(n[2])];const l=Math.hypot(...n)||1;n=n.map(v=>v/l)}const dl=Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);
        let ao=0;for(let q=1;q<=5;q++){const h=q*1.1*sc;ao+=(h-f(x+n[0]*h,y+n[1]*h,z+n[2]*h)[0])/Math.pow(2,q)}const occ=Math.max(0,Math.min(1,1-ao*.42/sc));
        acc+=(.14+.86*dl)*(.42+.58*occ);dep+=z;rim+=Math.pow(Math.max(0,1-n[2]),2.4)*Math.max(0,n[0]*.7+.25);const mp=tr(x/sc,y/sc,z/sc);P[0]+=mp[0];P[1]+=mp[1];P[2]+=mp[2];N[0]+=n[0];N[1]+=n[1];N[2]+=n[2];up+=Math.max(0,-n[1])}
      if(hits*2<SS*SS){row.push(null);continue}const m=mats.indexOf(Math.max(...mats));row.push({v:acc/hits,m,z:dep/hits,rim:rim/hits,p:P.map(v=>v/hits),n:N.map(v=>v/hits),up:up/hits})}out.push(row)}
  return out}
module.exports={renderSDF};
