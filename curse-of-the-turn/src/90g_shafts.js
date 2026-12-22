// ================= sunbeams in the 3D camera =================
// Long soft beams of light slant down through the air from the sun's side: faint at noon, strong and gold when the sun is low.
// They follow the sun across the sky, drift slowly, and leave the bottom of the view (where the player is) almost clear.
function c3Shafts(){if(!cur||cur.indoor||cur.dark||!B3.lt||state==='title')return;const L=B3.lt;if(L.day<.25)return;
  const s=(.3+.7*L.gold)*Math.min(1,(L.day-.25)/.4),tilt=Math.max(-.6,Math.min(.6,-L.sun[0]*.55)),len=ch*1.5,g0=Math.round(236-50*L.gold),b0=Math.round(190-110*L.gold);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';
  for(let i=0;i<6;i++){const ph=i*1.7+.3,u=((i*.19+.07+T*.0035*(i%2?1:-.6))%1+1)%1,x=-cw*.15+u*cw*1.3,w=(60+90*(.5+.5*Math.sin(ph*3.1)))*cw/1280,a=s*(.11+.06*Math.sin(T*.3+ph));
    ctx.save();ctx.translate(x,-ch*.1);ctx.rotate(tilt);const gx=ctx.createLinearGradient(-w/2,0,w/2,0);
    gx.addColorStop(0,'rgba(255,'+g0+','+b0+',0)');gx.addColorStop(.5,'rgba(255,'+g0+','+b0+','+a.toFixed(3)+')');gx.addColorStop(1,'rgba(255,'+g0+','+b0+',0)');
    ctx.fillStyle=gx;ctx.fillRect(-w/2,0,w,len*.62);ctx.globalAlpha=1;const fade=ctx.createLinearGradient(0,len*.62,0,len);fade.addColorStop(0,'rgba(255,'+g0+','+b0+','+(a*.5).toFixed(3)+')');fade.addColorStop(1,'rgba(255,'+g0+','+b0+',0)');
    ctx.fillStyle=fade;ctx.fillRect(-w*.3,len*.62,w*.6,len*.38);ctx.restore()}
  ctx.restore()}
