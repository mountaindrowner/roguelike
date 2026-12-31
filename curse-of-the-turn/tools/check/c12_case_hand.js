// node c12_case_hand.js : paints the hands in the C12.1 pictures and writes them, as runs of flat pixels, into src/90zz_n_case.js (between CSEH[ and ]CSEH).
// Too slow to do while somebody is playing: about half a minute, once, here. With a path after it: leaves raw RGBA there as well, to look at.
const fs=require('fs'),path=require('path'),SRC=path.join(__dirname,'../../src/90zz_n_case.js');
// ---------- hands. A hand is bones with flesh on: tapered limbs in depth, looked at from the front, lit once, and cut into a few flat tones ----------
// a limb: [x,y,z,r, x,y,z,r]. Distance to it, and how far along (into cseT)
let cseT=0;
const cseLimbD=(q,x,y,z)=>{const ax=q[4]-q[0],ay=q[5]-q[1],az=q[6]-q[2],px=x-q[0],py=y-q[1],pz=z-q[2],l=ax*ax+ay*ay+az*az,h=l?Math.max(0,Math.min(1,(px*ax+py*ay+pz*az)/l)):0,dx=px-ax*h,dy=py-ay*h,dz=pz-az*h;cseT=h;return Math.sqrt(dx*dx+dy*dy+dz*dz)-(q[3]+(q[7]-q[3])*h)},
 cseSm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
// S: {back:[limbs that are one flesh],bk, fin:[{q:[limbs],nail}],cloth:[{q,m,fold}]}  paints into d (RGBA, W wide) inside box
function cseFlesh(S,W,H,d,box){const[X0,Y0,X1,Y1]=box||[0,0,W,H],w=X1-X0,h=Y1-Y0,Zb=new Float32Array(w*h).fill(-99),M=new Uint8Array(w*h),F=new Int8Array(w*h).fill(-1),
 f=(x,y,z)=>{let b=99;for(const q of S.back)b=cseSm(b,cseLimbD(q,x,y,z),q[8]||S.bk);let m=b,who=-1;S.fin.forEach((n,i)=>{let e=99;for(const q of n.q)e=cseSm(e,cseLimbD(q,x,y,z),2.4);const u=cseSm(b,e,4.5);if(u<m-1e-6){m=u;who=e<b+1?i:-1}});let mt=1;for(const c of S.cloth||[]){let e=cseLimbD(c.q,x,y,z);if(c.cut!=null&&cseT<=0){const q=c.q,l=Math.hypot(q[4]-q[0],q[5]-q[1],q[6]-q[2]);e=Math.max(e,((q[0]-x)*(q[4]-q[0])+(q[1]-y)*(q[5]-q[1])+(q[2]-z)*(q[6]-q[2]))/l-c.cut)}if(c.fold)e+=c.fold(x,y,z,cseT);if(e<m){m=e;mt=c.m;who=-1}}f.m=mt;f.w=who;return m};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=X0+i+.5,y=Y0+j+.5;let z=78,g=0;for(let n=0;n<46&&z>-6;n++){g=f(x,y,z);if(g<.06){Zb[j*w+i]=z;M[j*w+i]=f.m;F[j*w+i]=f.w;break}z-=g*.92}}
 const L=[-.46,-.66,.6],E=.55,out=(i,j)=>i<0||j<0||i>=w||j>=h?null:Zb[j*w+i];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=j*w+i,z=Zb[o],p=((Y0+j)*W+X0+i)*4;if(z<-90){if(box)d[p+3]=0;continue}const x=X0+i+.5,y=Y0+j+.5;let nx=f(x+E,y,z)-f(x-E,y,z),ny=f(x,y+E,z)-f(x,y-E,z),nz=f(x,y,z+E)-f(x,y,z-E);const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  let v=(M[o]===1?.03:.12)+(M[o]===1?.93:.86)*Math.max(0,nx*L[0]+ny*L[1]+nz*L[2])+.05*nz;// and what is lower down is darker
  v-=Math.max(0,16-z)*.006;const wh=F[o],R=S.ramp[M[o]];
  // does something stand between it and the light
  if(S.shade!==0){let s=2.6;for(let n=0;n<12;n++){const e=f(x+L[0]*s,y+L[1]*s,z+L[2]*s);if(e<.25){v*=.8;break}s+=Math.max(1.1,e);if(s>34)break}}
  let ramp=R,c=-1;
  if(M[o]===1&&wh>=0&&S.fin[wh]){const n=S.fin[wh],Q=n.q,q=Q[Q.length-1];cseLimbD(q,x,y,z);const t=cseT,ax=q[4]-q[0],ay=q[5]-q[1],az=q[6]-q[2],al=Math.hypot(ax,ay,az),u=[ax/al,ay/al,az/al];let D=n.up||[0,0,1];const k=D[0]*u[0]+D[1]*u[1]+D[2]*u[2];D=[D[0]-u[0]*k,D[1]-u[1]*k,D[2]-u[2]*k];const dl=Math.hypot(...D);D=D.map(q=>q/dl);const sd=[u[1]*D[2]-u[2]*D[1],u[2]*D[0]-u[0]*D[2],u[0]*D[1]-u[1]*D[0]],P=[x-q[0],y-q[1],z-q[2]],a=P[0]*u[0]+P[1]*u[1]+P[2]*u[2],b=(P[0]*sd[0]+P[1]*sd[1]+P[2]*sd[2])/q[7],up=P[0]*D[0]+P[1]*D[1]+P[2]*D[2];
   const n0=al*n.nail[0],n1=al+q[7]*n.nail[1],e=Math.max(Math.abs(b)/.74,Math.abs((a-(n0+n1)/2)/((n1-n0)/2)));if(up>0&&e<1.0){ramp=S.ramp[4];const rim=a<n0+1.2+Math.abs(b)*1.6;v=.36+(v-.5)*.7+.1;if(rim)v=.8;if(a>n1-1.3)c=ramp[ramp.length-1];if(e>.86&&!rim&&a<n1-1.3)c=ramp[1]}
   else for(const[k,at]of(n.lines||[]).entries()){const q=Q[at[0]];const A=[q[4]-q[0],q[5]-q[1]],m=Math.hypot(...A),s=((x-q[0])*A[0]+(y-q[1])*A[1])/m-m*at[1],lt=((x-q[0])*-A[1]+(y-q[1])*A[0])/m,B=s+lt*lt*.045*(at[2]||1);if(Math.abs(B)<.5&&Math.abs(lt)<q[3]*(at[3]||.62))v-=.26}}
  for(const m of S.marks||[])if(M[o]===1&&wh<0&&m.some((q,k)=>{if(!k)return 0;const a=m[k-1],X=q[0]-a[0],Yy=q[1]-a[1],h=Math.max(0,Math.min(1,((x-a[0])*X+(y-a[1])*Yy)/(X*X+Yy*Yy)));return Math.hypot(x-a[0]-X*h,y-a[1]-Yy*h)<.55}))v-=.17;
  let lv=Math.max(1,Math.min(ramp.length-1,Math.floor(v*(ramp.length-1)*1.02+.55)));
  // the dark line: at the edge of him, and where one thing passes behind another
  const e4=[out(i-1,j),out(i+1,j),out(i,j-1),out(i,j+1)];let ink=0;for(const q of e4)if(q!=null&&(q<-90||q-z>3.4))ink=q<-90?2:Math.max(ink,1);
  let col=c>=0||typeof c==='string'?c:ramp[lv];if(ink)col=ramp[0];const n=parseInt(col.slice(1),16);d[p]=n>>16;d[p+1]=n>>8&255;d[p+2]=n&255;d[p+3]=255}
 return{Zb,M,F,w,h}}
const CSERAMP={1:['#2a141a','#6e3f4c','#9c5f50','#c58763','#e0ac82','#f2cea4'],2:['#07130f','#12302a','#1d4a3c','#2d6a54','#479072','#7cbc98'],3:['#2a2630','#8b8492','#b7aeac','#dcd4c4','#f4efe0'],5:['#24140e','#6a3f1c','#9a6428','#c8923c','#e6bc62','#f6dc96'],6:['#120e12','#2c2830','#4a4650','#6a6670'],4:['#2a141a','#8a5550','#c08a74','#dfb096','#f0cdb2','#f8e6d0']};
// his left hand, and the first finger of it lifted by L
function cseOrrisHand(L){const u=[-.40,.917],K=[[63,45,31],[76,53,33],[88,62,32],[99,72,28]],W=[[118,27,25],[123,31,27],[127,36,27],[130,42,24]],R=[7.9,8.4,8,6.9],len=[[17,13.5,9],[18,14.5,9],[17,13.5,9],[13,10,7.5]],fan=[-.06,-.01,.04,.09];
 const back=K.map((k,i)=>[...W[i],10.4,...k,R[i]]);back.push([125,33,24,14,140,24,24,15]);for(const i of[0,1,2,3]){const a=W[i],b=K[i];back.push([a[0]*.45+b[0]*.55,a[1]*.45+b[1]*.55,(a[2]*.45+b[2]*.55)+8.4,1.5,b[0]+4,b[1]-3,b[2]+7.6,2,2])}
 for(const k of K)back.push([k[0]+1,k[1]-1,k[2]+4.4,4.5,k[0]-1,k[1]+2,k[2]+3.6,4.2,2.6]);
 const fin=K.map((k,i)=>{const l1=i?0:L,a=fan[i]+l1*.42,c=Math.cos(a),s=Math.sin(a),d=[u[0]*c-u[1]*s,u[0]*s+u[1]*c],l=len[i],l0=i?0:L,P=(p,m,z)=>[p[0]+d[0]*m,p[1]+d[1]*m,z],p1=P(k,l[0]*(1-.05*l0),k[2]+.6+l0*9),p2=P(p1,l[1]*(1+.12*l0),k[2]-12+l0*17),p3=P(p2,l[2]*(1+.3*l0),k[2]-24+l0*20),r=R[i];
  return{q:[[...k,r*.93,...p1,r*.86],[...p1,r*.88,...p2,r*.76],[...p2,r*.77,...p3,r*.63]],nail:[.34,.72],lines:[[1,-.13,1,.6],[1,.03,-1,.72],[1,.17,-1,.5],[2,-.02,-1,.6]]}});
 fin.push({q:[[112,24,22,9,80,29,17,7.6],[80,29,17,7.6,58,41,12,6.5],[58,41,12,6.4,44,57,8,4.9]],nail:[.42,.6],up:[-.62,-.3,.72],lines:[[2,-.1,1,.6],[2,.06,-1,.6]]});
 return{back,bk:5,fin,marks:[[[112,38],[104,42],[99,49],[92,51]],[[104,42],[97,41]],[[120,44],[113,50],[110,58]],[[122,29],[119,35],[120,41]],[[119,27],[116,33]],[[84,34],[85,35]],[[94,60],[95,61]]],ramp:CSERAMP,cloth:[{q:[131,29.5,24,17.6,170,8,26,20],m:3,cut:1.5,fold:(x,y,z,t)=>.35*Math.sin((x*.5+y*.9)*.5)},{q:[140,25,24,22.5,240,-34,30,30],m:2,cut:0,fold:(x,y,z,t)=>t<.045?-1.3:t<.06?.9:1.5*Math.sin(t*26+Math.sin((x*.5+y)*.09)*2.2)*Math.min(1,(t-.05)*7)+.5*Math.sin(x*.21-y*.13)}]}}

const CSEHERO={...CSERAMP,1:['#2e1612','#7c463c','#a86a4c','#cc8e66','#e6b288','#f6d4aa'],4:['#2e1612','#94584a','#c88e74','#e4ba9a','#f4d4b8','#fbe9d4']};
// his own thumb, on a corner of the paper
const cseThumb=()=>({back:[[-24,142,16,14,2,120,18,12]],bk:4,ramp:CSEHERO,marks:[],fin:[{q:[[2,120,18,11.6,18,107,20,9.4],[18,107,20,9.4,37,93,13,7.2]],nail:[.36,.55],up:[-.35,-.5,.8],lines:[[1,-.06,1,.6],[1,.06,1,.72],[1,.17,-1,.5]]}]});
// and his hand with a stub of pencil in it
const csePencil=()=>({back:[[228,122,24,14,214,104,28,9.4],[230,134,20,14,216,118,20,9]],bk:5,ramp:CSEHERO,marks:[],fin:[
 {q:[[214,103,28,8.6,197,84,33,7.2],[197,84,33,7.2,181,83,26,6.2],[181,83,26,6.2,169,90,18,4.9]],nail:[.3,.6],up:[-.1,-.75,.65],lines:[[1,-.12,1,.6],[1,.04,-1,.7],[1,.18,-1,.5],[2,-.02,-1,.6]]},
 {q:[[218,132,22,10,194,114,26,8.4],[194,114,26,8.4,176,99,19,5.9]],nail:[.42,.5],up:[-.35,-.35,.86],lines:[[1,-.05,1,.6],[1,.07,1,.7]]},
 {q:[[216,118,16,8,190,106,9,7],[190,106,9,7,172,102,6,5.2]],nail:[.4,.6],up:[-.2,.4,.9],lines:[]}],
 cloth:[{q:[166,92,15,2.5,200,60,40,2.6],m:5,cut:0},{q:[160,97.6,10,.5,166,92,15,2.4],m:5},{q:[159.4,98.2,9.4,.4,161.4,96.4,11,1.2],m:6}]});

const AB='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_',PAL=[];
const bake=(S,W,H,box)=>{const d=new Uint8ClampedArray(W*H*4);cseFlesh(S,W,H,d,box);let[x0,y0,x1,y1]=box||[W,H,0,0];if(!box)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]){x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1)}
 let s='',last=-1,n=0;const put=()=>{while(n>0){const k=Math.min(64,n);s+=AB[last]+AB[k-1];n-=k}};for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const p=(y*W+x)*4;let c=0;if(d[p+3]){const q=(d[p]<<16|d[p+1]<<8|d[p+2]).toString(16).padStart(6,'0');c=PAL.indexOf(q);if(c<0)c=PAL.push(q)-1;c++}if(c!==last){put();last=c;n=0}n++}put();
 if(process.argv[2])fs.writeFileSync(path.join(process.argv[2],'b'+(bake.n=(bake.n||0)+1)+'_'+W+'x'+H+'.raw'),Buffer.from(d.buffer));return[x0,y0,x1-x0,s]};
const B={o0:bake(cseOrrisHand(0),210,118),o1:bake(cseOrrisHand(1/3),210,118,[20,24,86,96]),o2:bake(cseOrrisHand(2/3),210,118,[20,24,86,96]),o3:bake(cseOrrisHand(1),210,118,[20,24,86,96]),th:bake(cseThumb(),220,124),pn:bake(csePencil(),210,120)};
const t=fs.readFileSync(SRC,'utf8'),a=t.indexOf('/*CSEH[*/'),b=t.indexOf('/*]CSEH*/');fs.writeFileSync(SRC,t.slice(0,a)+'/*CSEH[*/const CSEHP='+JSON.stringify(PAL.join(' '))+',CSEHD='+JSON.stringify(B)+';'+t.slice(b));console.log(PAL.length,'tones',JSON.stringify(B).length,'bytes');
