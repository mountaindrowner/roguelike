// ================= soft light =================
// The shared sprite core builds its glows in five hard steps, which reads as rings around every lamp. This game
// rebuilds them as wide, dithered falloffs: a gaussian core that thins into a long tail and reaches nothing without
// an edge. Same keys, same colours; each glow is larger and gentler so light pools into the scene.
const LIGHT_SOFT={spread:1.6,peak:1.25};
function softLight(r,rgb,str){const R=Math.round(r*LIGHT_SOFT.spread),n=R*2,c=document.createElement('canvas');c.width=c.height=n;
  const g=c.getContext('2d'),im=g.createImageData(n,n),d=im.data,pk=str*LIGHT_SOFT.peak;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=Math.hypot(x-R+.5,y-R+.5)/R;if(q>=1)continue;
    // a bright, quick core and a long soft shoulder, tapered so the very edge is exactly zero
    const f=(.4*Math.exp(-q*q*10)+.6*Math.exp(-q*q*2.8))*Math.pow(1-q*q,1.4);
    const a=Math.max(0,Math.min(255,f*pk*255+(Math.random()-.5)*1.6)),i=(y*n+x)*4;d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];d[i+3]=a}
  g.putImageData(im,0,0);return c}
for(const[k,r,rgb,s]of[['w',30,[255,170,80],.42],['f',42,[255,120,40],.5],['p',26,[170,110,255],.45],['s',5,[220,255,140],.9],
  ['b',26,[110,170,255],.45],['t',34,[110,240,220],.4],['l',30,[255,80,20],.5],['c',36,[255,190,90],.55],
  // what grows and glows: small and soft
  ['m',20,[110,240,220],.24],['v',20,[180,120,255],.28],['g',20,[180,240,110],.24],['n',20,[130,180,255],.26],['e',24,[255,110,40],.34],
  // shrine lanterns: rose and pale blue, gentle, as several stand together
  ['r',22,[255,130,150],.26],['i',26,[120,210,240],.34]])LT[k]=softLight(r,rgb,s);
