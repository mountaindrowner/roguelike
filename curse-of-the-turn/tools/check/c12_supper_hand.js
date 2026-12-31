// node c12_supper_hand.js [sheet.ppm] : paints the hands of C12.2 and writes them, as runs of flat tones, into src/90zz_p_supper.js (between SPPH[ and ]SPPH).
// Done once, here: half a minute. A run is a tone, not a colour: whose hand it is (SPINK in the source) is chosen when it is drawn.
const fs=require('fs'),path=require('path'),SRC=path.join(__dirname,'../../src/90zz_p_supper.js');
const V={add:(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm:a=>V.mul(a,1/Math.hypot(...a)),mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
let along=0;
const cap=(q,x,y,z)=>{const ax=q[4]-q[0],ay=q[5]-q[1],az=q[6]-q[2],px=x-q[0],py=y-q[1],pz=z-q[2],l=ax*ax+ay*ay+az*az,h=l?Math.max(0,Math.min(1,(px*ax+py*ay+pz*az)/l)):0;along=h;return Math.hypot(px-ax*h,py-ay*h,pz-az*h)-(q[3]+(q[7]-q[3])*h)};
// materials: 1 skin 2 sleeve 3 cuff 4 nail 5 steel 6 wood/brass
// a hand. o: at (where the knuckle of the middle finger is), F (where the fingers go), N (out of the back of it), k size, left, fin: [[splay,c1,c2,c3]x4] first to little, thumb: 4 points (along, toward the thumb, up), arm: which way the arm leaves
function hand(o){const F=V.nrm(o.F),N0=V.nrm(o.N),N=V.nrm(V.add(N0,F,-V.dot(N0,F))),S=V.mul(V.cross(F,N),o.left?-1:1),k=o.k,g=o.gob||0,P=(l,s,n)=>V.add(V.add(V.add(o.at,F,(l-48)*k),S,s*k),N,n*k),C=(a,ra,b,rb)=>[...a,ra*k,...b,rb*k];
 const kn=[[45,19.5,0],[48.5,6.8,1.6],[46,-5.6,.6],[40.5,-17,-2]],r=[7.6,7.9,7.4,6.3],len=[[25,16.5,10.5],[28,18.5,11],[25.5,17.5,10.8],[19,12.5,9.5]],back=[],fin=[];
 const W=[[6,9.5,-2],[5,3.2,-1],[5,-3.6,-1.4],[6,-9.5,-3.4]];
 kn.forEach((q,i)=>{const w=W[i];back.push([...C(P(...w),9.4,P(q[0]-3,q[1]*.96,q[2]-2.4),r[i]*1.04),6*k]);
  // the cord to each knuckle, and the knuckle
  back.push([...C(P(w[0]+12,w[1]*.55+q[1]*.45,w[2]*.5+q[2]*.5+6.2),1.7,P(q[0]-4,q[1],q[2]+5.4),2.1),2.2*k]);back.push([...C(P(q[0]-2.4,q[1],q[2]+1.8),r[i]*(.86+g*.05),P(q[0]+2.6,q[1],q[2]+1),r[i]*.86),3*k])});
 back.push([...C(P(-10,2,-3),9.6,P(8,0,-2.4),11),6*k]);
 const T=o.thumb;{const q=[...C(P(8,9,-6),10,P(...T[1]),8.6),7*k];q.th=1;back.push(q)}
 o.fin.forEach((a,i)=>{const q=kn[i],A=V.add(V.mul(F,Math.cos(a[0])),S,Math.sin(a[0]));let p=P(q[0],q[1],q[2]),c=0,Q=[],R=r[i];const L=len[i],rr=[[.95,.84],[.9+g*.05,.76],[.78,g?.5:.6]];let up=N;for(let j=0;j<3;j++){c+=a[1+j];const d=V.add(V.mul(A,Math.cos(c)),N,-Math.sin(c)),e=V.add(p,d,L[j]*k*(1+g*.06));up=V.add(V.mul(N,Math.cos(c)),A,Math.sin(c));Q.push(C(p,R*rr[j][0],e,R*rr[j][1]));p=e}fin.push({q:Q,up,nail:g?[.3,1.35]:[.3,.8],r:R*k})});
 const t=T.map(q=>P(...q));fin.push({q:[C(t[1],8.2,t[2],7),C(t[2],7.2,t[3],g?4.6:5.3)],up:V.nrm(V.add(V.add(V.mul(N,o.tu?o.tu[2]:.75),S,o.tu?o.tu[1]:.5),F,o.tu?o.tu[0]:0)),nail:g?[.3,1.25]:[.36,.72],r:7.6*k,thumb:1});
 const A=V.nrm(o.arm||V.mul(F,-1)),w=P(-4,1,-2.6),cl=[],e=(d,z=0)=>V.add(w,A,d*k);
 const fold=o.fold||.9;if(o.cuff)cl.push({q:[...e(5),13.6*k,...e(18),15.4*k],m:3,cut:0,fold:(x,y,z,u)=>.3*Math.sin((x*.5+y*.9)*.6)});
 const s0=o.cuff?9:3;cl.push({q:[...e(s0),(o.cuff?16.6:14.4)*k,...e(s0+150),25*k],m:2,cut:0,fold:(x,y,z,u)=>{const v=u*150;const pp=((x-w[0])*A[1]-(y-w[1])*A[0])/k,zz=(z-w[2])/k,near=Math.exp(-v/26);return v<4.6?-1.4*k:v<6?1*k:fold*k*(1.5*Math.sin(v*.13+pp*.09+1.7*Math.sin(pp*.11+2))+near*1.3*Math.sin(v*.42+1.9*Math.sin(pp*.19+zz*.1))+.8*Math.sin(pp*.3-v*.05+zz*.08))*Math.min(1,(v-5)*.14)}});
 return{back,fin,cloth:cl,tool:(o.tool||[]).map(q=>q.p?{...q,q:[...P(...q.p[0]),q.r[0]*k,...P(...q.p[1]),q.r[1]*k]}:q),k,F,S,N,P}}
function paint(H,w,h,ox,oy){const k=H.k,B=1.1*k+1.4,Z=new Float32Array(w*h).fill(-99),M=new Uint8Array(w*h),W=new Int8Array(w*h).fill(-1),out=new Uint8Array(w*h),
 f=(x,y,z)=>{let b=99;for(const q of H.back)b=smin(b,cap(q,x,y,z),q[8]);let m=b,who=-1,mt=1;H.fin.forEach((n,i)=>{let e=99;for(const q of n.q)e=smin(e,cap(q,x,y,z),1.6*k);const u=smin(b,e,4.2*k);if(u<m-1e-6){m=u;who=e<b+.8?i:-1}});
  for(const c of H.cloth){let e=cap(c.q,x,y,z);const u=along,q=c.q,l=Math.hypot(q[4]-q[0],q[5]-q[1],q[6]-q[2]);if(u<=0)e=Math.max(e,((q[0]-x)*(q[4]-q[0])+(q[1]-y)*(q[5]-q[1])+(q[2]-z)*(q[6]-q[2]))/l);if(c.fold)e+=c.fold(x,y,z,u);if(e<m){m=e;mt=c.m;who=-1}}
  for(const c of H.tool){let e;if(c.flat){const q=c.q;e=cap(q,x,y,z);const u=along,p=V.mix([q[0],q[1],q[2]],[q[4],q[5],q[6]],u),d=[x-p[0],y-p[1],z-p[2]],n=c.n||H.N,a=V.dot(d,n);const lx=Math.sqrt(Math.max(0,V.dot(d,d)-a*a));const rr=q[3]+(q[7]-q[3])*u;e=Math.max(Math.abs(a)-c.flat*k,lx-rr)*.9}else e=cap(c.q,x,y,z);if(e<m){m=e;mt=c.m;who=-1}}
  f.m=mt;f.w=who;return m};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=i+.5-ox,y=j+.5-oy;let z=90;for(let n=0;n<70&&z>-70;n++){const g=f(x,y,z);if(g<.05){const o=j*w+i;Z[o]=z;M[o]=f.m;W[o]=f.w;break}z-=Math.max(.04,g*.9)}}
 H.T=new Uint8Array(w*h);const L=V.nrm([-.5,-.66,.6]),E=.45,at=(i,j)=>i<0||j<0||i>=w||j>=h?null:Z[j*w+i];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=j*w+i,z=Z[o];if(z<-90)continue;const x=i+.5-ox,y=j+.5-oy,m=M[o],who=W[o];let n=V.nrm([f(x+E,y,z)-f(x-E,y,z),f(x,y+E,z)-f(x,y-E,z),f(x,y,z+E)-f(x,y,z-E)]);
  let v=.1+.86*Math.max(0,V.dot(n,L))+.06*n[2],mat=m,c=-1;
  let s=2.2*k+.8;for(let q=0;q<12;q++){const e=f(x+L[0]*s,y+L[1]*s,z+L[2]*s);if(e<.2){v*=.74;break}s+=Math.max(.9,e);if(s>40*k)break}
  if(m===1&&who>=0){const N=H.fin[who],Q=N.q,q=Q[Q.length-1],A=[q[4]-q[0],q[5]-q[1],q[6]-q[2]],al=Math.hypot(...A),u=V.mul(A,1/al);let D=V.add(N.up,u,-V.dot(N.up,u));D=V.nrm(D);const sd=V.cross(u,D),p=[x-q[0],y-q[1],z-q[2]],a=V.dot(p,u),b=V.dot(p,sd)/q[7],up=V.dot(p,D),n0=al*N.nail[0],n1=al+q[7]*N.nail[1],e=Math.max(Math.abs(b)/.8,Math.abs((a-(n0+n1)/2)/((n1-n0)/2)));
   if(up>q[7]*.12&&e<1&&al>.1){mat=4;v=.42+(v-.45)*.7;if(a<n0+1)v=.86;if(a>n1-1.1)v=.95;if(Math.abs(b)>.62)v-=.2}
   else{const J=N.thumb?[[1,0]]:[[1,0],[2,0]];for(const[l,t]of J){const Qq=Q[l],B0=[Qq[0],Qq[1],Qq[2]],dv=[Qq[4]-Qq[0],Qq[5]-Qq[1],Qq[6]-Qq[2]],ln=Math.hypot(...dv),U=V.mul(dv,1/ln),pp=[x-B0[0],y-B0[1],z-B0[2]],aa=V.dot(pp,U)/k,bb=Math.abs(V.dot(pp,V.cross(U,D)))/Qq[3];for(const w of l===1?[-2.2,.4,2.8]:[-.6,1.6])if(Math.abs(aa-w)<.5/k*.9&&bb<(w===.4?.72:.5)&&V.dot(pp,D)>0)v-=.17}}}
  if(m===5){const q=H.tool.find(t=>t.m===5&&t.teeth);if(q){const p=[x-q.q[0],y-q.q[1],z-q.q[2]],A=V.nrm([q.q[4]-q.q[0],q.q[5]-q.q[1],q.q[6]-q.q[2]]),a=V.dot(p,A),b=V.dot(p,V.cross(A,H.N));if((((a+b*.9)%3)+3)%3<1)v-=.22}}
  // the edge of him, and wherever one thing passes behind another
  let ink=0;for(const q of[at(i-1,j),at(i+1,j),at(i,j-1),at(i,j+1)])if(q!=null&&(q<-90||q-z>2.6*k+.7))ink=1;
  if(m===1&&H.split){let t=who===4;if(who<0){let a=99,b=99;for(const q of H.back){const d=cap(q,x,y,z);if(q.th)a=Math.min(a,d);else b=Math.min(b,d)}t=a<b}H.T[o]=t?1:0}
  let lv=ink?0:Math.max(1,Math.min(5,Math.floor(v*5.1+.62)));out[o]=(mat-1)*6+lv+1}
 return out}
// ---------- the hands ----------
const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a),v[2]];
const FI=[[.05,.38,.16,.1],[0,1.15,1.5,.9],[-.03,1.25,1.5,.9],[-.06,1.3,1.5,.9]];
const POSE={
 // along a file, one finger on the back of it
 file:k=>({at:[23*k/.62,37*k/.62,16],F:[-.44,-.9,.02],N:[.42,-.12,.9],k,arm:[.62,.76,.1],fin:FI,thumb:[[6,16,-6],[26,29,-11],[47,30,-15],[62,23.5,-17]],tu:[0,.7,.7],tool:[{m:5,teeth:1,flat:1.5,p:[[118,20,-13],[54,20,-13]],r:[3.2,5.4]},{m:6,p:[[54,20,-13],[50,20,-13]],r:[5.6,5.6]},{m:6,p:[[50,20,-13],[20,17,-13]],r:[4,6.4]}]}),
 // a nail, held like a pencil by somebody small
 nail:k=>({at:[24*k/.5,10*k/.5,20],F:[-.86,-.42,-.12],N:[.2,-.62,.76],k,arm:[.7,.71,0],fin:[[.02,.62,.85,.42],[.02,.95,.95,.5],[-.02,1.2,1.2,.6],[-.05,1.3,1.2,.7]],thumb:[[8,17,-8],[28,30,-20],[46,28,-28],[60,17,-32]],tu:[-.1,.9,.3]}),
 point:k=>({at:[21*k/.5,31*k/.5,18],F:[-.55,-.83,.05],N:[.3,-.2,.93],k,arm:[.6,.8,0],fin:[[.03,.12,.1,.06],[0,1.2,1.5,.9],[-.03,1.3,1.5,.9],[-.06,1.35,1.5,.9]],thumb:[[6,16,-6],[25,26,-12],[42,20,-19],[56,9,-21]],tu:[0,.5,.9]}),
 // both of hers, on something the size of a fist
 grip:k=>({at:[27*k/.55,-2,10],F:[-.93,.2,-.3],N:[-.12,-.66,.74],k,arm:[.92,-.2,.1],fin:[[.2,.3,.42,.3],[.05,.25,.4,.28],[-.1,.28,.42,.3],[-.26,.34,.45,.3]],thumb:[[8,17,-8],[27,33,-12],[44,40,-17],[58,40,-22]],tu:[0,.4,.85]}),
 flat:k=>({at:[34*k/.62,-4,10],F:[-.97,.2,-.05],N:[-.05,-.28,.96],k,cuff:1,arm:[.94,-.3,.12],fin:[[.24,.1,.16,.1],[.08,.08,.14,.1],[-.06,.1,.16,.1],[-.24,.14,.2,.12]],thumb:[[8,17,-7],[27,34,-10],[43,46,-12],[56,54,-13]],tu:[0,.2,1]}),
 spoon:k=>({at:[42*k/.6,20*k/.6,18],F:[-.84,-.5,-.1],N:[.28,-.6,.75],k,arm:[.72,.69,0],fin:[[.02,.55,.8,.4],[.02,.9,.95,.5],[-.02,1.15,1.2,.6],[-.05,1.25,1.2,.7]],thumb:[[8,17,-8],[28,30,-18],[46,29,-25],[61,18,-29]],tu:[-.1,.9,.3]}),
 // round the side of a bowl: thumb over the rim, the rest of it along the far wall
 round:k=>({at:[8,-10,4],F:[-.12,-.93,.3],N:[.78,-.1,.62],k,arm:[.42,.9,-.1],fin:[[.12,.42,.62,.4],[.02,.46,.66,.42],[-.06,.5,.7,.44],[-.14,.55,.7,.44]],thumb:[[8,17,-8],[25,31,-14],[37,33,-27],[44,30,-41]],tu:[.2,.95,.1]}),
};
const pinch=(o,out,fn)=>{let H=hand(o);const a=H.P(66,21,-31),b=H.P(26,27,3),d=V.nrm(V.add(a,b,-1)),tip=V.add(a,d,out*o.k);o.at=V.add(o.at,[tip[0],tip[1],0],-1);H=hand(o);fn(H,[0,0,tip[2]],V.mul(d,-1));return H};
const pin=(o,f)=>{const H=hand(o),p=f(H);o.at=V.add(o.at,[p[0],p[1],0],-1);return hand(o)},blade=H=>H.P(88,20,-13),tipOf=i=>H=>H.fin[i].q[2].slice(4,7);
const tooled=(o,fn)=>{const H=hand(o);fn(H);return H};
const seg=(H,m,a,ra,b,rb,x={})=>H.tool.push(Object.assign({m,q:[...a,ra,...b,rb]},x));
const turn=(o,a)=>{o.F=rot(o.F,a);o.N=rot(o.N,a);o.arm=rot(o.arm,a);o.at=rot(o.at,a);return o};
const LIST={
 // the wrist comes in from the side: what he is filing has to be seen
 file:()=>pin(turn(POSE.file(.74),-.8),blade),fileg:()=>pin({...turn(POSE.file(.76),-.8),gob:1},blade),filec:()=>pin({...turn(POSE.file(.58),-.8),gob:1},blade),
 nailc:()=>pinch({...POSE.nail(.62),gob:1},27,(H,t,u)=>{const m=V.add(t,u,7),h=V.add(t,u,46);seg(H,5,t,.5,m,1.9);seg(H,5,m,1.9,h,2);seg(H,5,h,4.6,V.add(h,u,1),4.6,{flat:1.5,n:u})}),
 point:()=>pin({...POSE.point(.64),gob:1},tipOf(0)),
 gripR:()=>hand(POSE.grip(.6)),gripL:()=>{const o=POSE.grip(.6);for(const k of['F','N','arm','at'])o[k]=[-o[k][0],o[k][1],o[k][2]];o.left=1;return hand(o)},
 flat:()=>hand(POSE.flat(1.25)),
 spoon:()=>pinch(POSE.spoon(.8),34,(H,t,u)=>{seg(H,5,V.add(t,u,8),1.8,V.add(t,u,84),2.8);let n=[.1,-.35,.93];n=V.nrm(V.add(n,u,-V.dot(n,u)));seg(H,5,V.add(t,u,-7),6.6,V.add(t,u,7),5.4,{flat:1.2,n});}),
 round:()=>tooled(POSE.round(.84),H=>{H.split=1}),
 nellR:()=>hand({...turn(POSE.round(.8),Math.PI*1.04),gob:1}),nellL:()=>{const o=POSE.round(.8);for(const k of['F','N','arm','at'])o[k]=[-o[k][0],o[k][1],o[k][2]];o.left=1;return hand({...turn(o,Math.PI*.96),gob:1})},
 page:()=>{const o=turn(POSE.flat(.78),-1.0);o.cuff=0;o.gob=1;return hand(o)},
};
const only=process.argv[3],AB='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_',D={},SW=460,SH=330,shots=[];
const run=(n,p,H={})=>{let x0=SW,x1=0,y0=SH,y1=0;for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(p[y*SW+x]){x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1)}
 let s='',last=-1,c=0;const put=()=>{while(c>0){const k=Math.min(64,c);s+=AB[last]+AB[k-1];c-=k}};for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const q=p[y*SW+x];if(q!==last){put();last=q;c=0}c++}put();D[n]=[x0-190,y0-165,x1-x0,s];if(H.split&&!H.done){H.done=1;for(let q=0;q<p.length;q++)if(!H.T[q])p[q]=0;run(n+'T',p)}shots.push([n,Uint8Array.from(p)])};
for(const n in LIST){if(only&&!only.split(',').includes(n))continue;const H=LIST[n]();run(n,paint(H,SW,SH,190,165),H)}
const RAMP={skin:['#2e1612','#7c463c','#a86a4c','#cc8e66','#e6b288','#f6d4aa'],gob:['#0e1a20','#24423f','#39653f','#5a8a44','#86b056','#bcd67e'],cloth:['#141018','#3a3640','#5c5660','#84808a','#b0aab0','#dcd6d2'],cuff:['#2a2630','#8b8492','#b7aeac','#dcd4c4','#f4efe0','#ffffff'],nail:['#1c1c14','#6e7a4c','#98a066','#c2c488','#dedcaa','#f2f0d0'],steel:['#14161c','#343a46','#565e6c','#7e8896','#aab4be','#dce4ea'],wood:['#24140e','#5a3418','#80502a','#a8743c','#cc9a58','#ecc488']};
if(process.argv[2]){const cols=5,S=+process.argv[4]||1.5|0||1,rows=Math.ceil(shots.length/cols),W=SW*S*cols,Hh=SH*S*rows,b=Buffer.alloc(W*Hh*3,0x55);shots.forEach(([n,p],i)=>{const g=/g$|c$|point|nell|page/.test(n),R=[g?RAMP.gob:RAMP.skin,RAMP.cloth,RAMP.cuff,RAMP.nail,RAMP.steel,RAMP.wood];for(let y=0;y<SH*S;y++)for(let x=0;x<SW*S;x++){const q=p[(y/S|0)*SW+(x/S|0)],o=(((i/cols|0)*SH*S+y)*W+(i%cols)*SW*S+x)*3;let c=q?R[(q-1)/6|0][(q-1)%6]:((x/S|0)===190||(y/S|0)===165)?'#6a6a6a':'#554a44';const v=parseInt(c.slice(1),16);b[o]=v>>16;b[o+1]=v>>8&255;b[o+2]=v&255}});fs.writeFileSync(process.argv[2],Buffer.concat([Buffer.from('P6 '+W+' '+Hh+' 255\n'),b]))}
if(!only){const t=fs.readFileSync(SRC,'utf8'),a=t.indexOf('/*SPPH[*/'),b=t.indexOf('/*]SPPH*/');if(a<0||b<0)throw Error('no place for them in the source');fs.writeFileSync(SRC,t.slice(0,a)+'/*SPPH[*/const SPHD='+JSON.stringify(D)+';'+t.slice(b));console.log(Object.keys(D).length,'hands',JSON.stringify(D).length,'bytes')}
