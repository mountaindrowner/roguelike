// fossil surfaces: mineralised bone in ochre and grey strata, calcite crust where water ran and dried, 3D cracks, lichen, dark fossil teeth
const {hash3}=require('./model.js');
const RAMP={bone:['#1c1410','#2e221a','#463426','#604832','#7c6042','#987a56','#b49670','#ceb48e','#e4d0ae'],
  strata:['#1a1816','#2a2724','#3e3a34','#56504a','#706860','#8c8276','#a89c8e','#c2b6a6','#dad0c0'],
  calc:['#3a3c3a','#5e625e','#868c86','#acb2aa','#ccd2c8','#e6ebe2','#fafdf6'],
  tooth:['#0e0a08','#1e1612','#32261e','#4a3a2c','#66523e','#86705a'],
  cav:['#060505','#0e0b0a','#181412','#241e1a','#30281f'],
  rock:['#16161a','#26262a','#3a3a3e','#525256','#6c6c70','#88888a','#a6a6a4'],
  sed:['#22201a','#34301f','#4a4430','#625a40','#7c7252','#988c68']};
RAMP.grass=['#1e3418','#2c4a20','#3c6228','#4e7c30','#66983a','#84b448'];
const MAT={0:'bone',1:'tooth',3:'rock',4:'cav',5:'sed'};
const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function vnoise(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,s=t=>t*t*(3-2*t);let r=0;
  for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)r+=hash3(xi+a,yi+b,zi+c)*(a?s(xf):1-s(xf))*(b?s(yf):1-s(yf))*(c?s(zf):1-s(zf));return r}
const fbm=(x,y,z)=>vnoise(x,y,z)*.55+vnoise(x*2.1,y*2.1,z*2.1)*.3+vnoise(x*4.3,y*4.3,z*4.3)*.15;
// cracks: the edges between 3D cells (worley F2-F1 small)
function crack(x,y,z,s){x/=s;y/=s;z/=s;const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);let f1=9,f2=9;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const X=xi+a,Y=yi+b,Z=zi+c,dx=X+hash3(X,Y,Z)-x,dy=Y+hash3(Y,Z,X)-y,dz=Z+hash3(Z,X,Y)-z,d=Math.sqrt(dx*dx+dy*dy+dz*dz);if(d<f1){f2=f1;f1=d}else if(d<f2)f2=d}return f2-f1}
function paintFossil(px,o){const H=px.length,W=px[0].length,col=[];
  for(let y=0;y<H;y++){col.push([]);for(let x=0;x<W;x++){const q=px[y][x];if(!q){col[y].push(null);continue}const[X,Y,Z]=q.p;let ramp=MAT[q.m]||'bone',v=q.v,dark=0;
      if(ramp==='bone'){// bands of mineral laid down through the bone, wavering
        const band=Math.sin(Y*.42+X*.06+fbm(X*.07,Y*.07,Z*.07)*6);if(band>.2)ramp='strata';if(Math.abs(band-.2)<.08)dark=1;
        v*=.86+.28*fbm(X*.3,Y*.3,Z*.3);
        // calcite: crusted on the up-facing surfaces and in drips below the sockets' lower rims
        const cn=fbm(X*.16+10,Y*.16,Z*.16);if(q.up>.22&&cn>.5||cn>.68){ramp='calc';v=v*.8+.25*fbm(X*.9,Y*.9,Z*.9)}
        // drips: calcite running down from under the brow and the eye
        if(!dark&&fbm(X*.5,Y*.08,Z*.5)>.7&&q.up<.2)ramp='calc';
        // cracks run through the stone in 3D, dark with a lit lip below
        const mask=fbm(X*.06+7,Y*.06,Z*.06);if(mask>.48){const ck=crack(X,Y,Z,12);if(ck<.045)dark=2;else if(ck<.085&&mask>.58)dark=1}}
      if(ramp==='rock'||ramp==='sed')v*=.8+.4*fbm(X*.4,Y*.4,Z*.4);
      if(ramp==='sed'){const g=fbm(X*.45+3,Y*.45,Z*.45);if(g>.55)ramp='grass'}
      const R=RAMP[ramp]||RAMP.grass,dith=(BAY[y&3][x&3]/16-.5)*.4;let i=Math.round(Math.min(1,Math.max(0,v))*(R.length-1)+dith);i=Math.max(0,Math.min(R.length-1,i-dark*2));
      let c=R[i];
      // lichen on the stone where it faces the sky, a little moss low down
      if((ramp==='bone'||ramp==='strata'||ramp==='calc')&&q.up>.3){const ln=fbm(X*.35+40,Y*.35,Z*.35);if(ln>.74)c=v>.55?'#b8b048':'#7a7a30';else if(ln<.16&&Y>8)c=v>.5?'#5e7a34':'#3e5426'}
      if(q.rim>.55&&ramp!=='cav'&&i<R.length-3)c=R[Math.min(R.length-1,i+2)];
      col[y].push({c,z:q.z,ramp,i})}}
  const res=col.map(r=>r.map(p=>p&&p.c));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=col[y][x];if(!p)continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=col[y+dy]&&col[y+dy][x+dx];if(q&&q.z-p.z>3){res[y][x]=RAMP[p.ramp][0];break}}}
  const fin=res.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(res[y][x])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(res[y+dy]&&res[y+dy][x+dx]){fin[y][x]=o.outline;break}}
  return fin}
module.exports={paintFossil};
