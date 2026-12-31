// ================= C12.2 Supper, eventually: Tumbledown, and the inn (STORY.md) =================
// He comes up the well (flags.homed). The town has been getting by without its hour, and has got better at it. Tess has her hand
// out: the Hour-Stone and the old collar go back in the clock (flags.reset). He is shown how to file the edge of a mark, and does it
// (flags.file: 'gentle' or 'rough'). At seven that evening, or any evening after, the watch changes and the girl makes her mark
// (flags.mark). Nell is on the well rim with two bowls (flags.stew). At the inn Orris lays the survey over the freight map
// (flags.c12end). flags.sppIn: the first sight of the town has been had. flags.sppLate: evenings the change of watch was put off.
const SPP={L:null,m:0,t0:0,file:null,cv:{},tick:0,bell:-1,buck:[],th:0,hands:0};
const sppOn=id=>!!cur&&cur.id===id&&state==='play';
const sppHome=()=>!!flags&&!!flags.homed;
const sppDay=()=>minuteOf()%1440;
const sppE=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
// only while he is still where he was
const sppThen=(t,f)=>{const m=npcs;later(t,()=>{if(npcs===m&&state==='play')f()})};
// forward to a time of day (minutes past midnight): never back
function sppTo(m){const add=(m-sppDay()+1440)%1440;clock+=add*100;nextTick=Math.ceil(clock/100)*100+100;for(const p of party)p.nt=clock}

// ================= the pictures =================
// a still layer, painted once and kept
function sppCv(k,w,h,f){let c=SPP.cv[k];if(c)return c;c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return SPP.cv[k]=c}
const sppFree=()=>{SPP.cv={}};
const sppGlow=(g,x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.45,'rgba('+c+','+a*.36+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()};
const sppShade=(g,x,y,r,a,sy)=>{g.save();g.translate(x,y);g.scale(1,sy||1);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(8,4,6,'+a+')');q.addColorStop(1,'rgba(8,4,6,0)');g.fillStyle=q;g.fillRect(-r,-r,r*2,r*2);g.restore()};
// a height map with a lamp at its upper left: brass, stone, anything cut or worn
function sppRelief(g,X,Y,w,h,H,col,o){o=o||{};const W=o.W||w,im=g.createImageData(w,h),d=im.data,at=(x,y)=>H[Math.max(0,Math.min(o.HH-1,y))*W+Math.max(0,Math.min(W-1,x))];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=x+X,b=y+Y,nx=(at(a-1,b)-at(a+1,b))*.5,ny=(at(a,b-1)-at(a,b+1))*.5,l=1/Math.sqrt(nx*nx+ny*ny+1),
    k=Math.max(0,(nx*-.46+ny*-.62+.64)*l),c=Math.max(0,(nx*.8+ny*.1+.5)*l),s=Math.pow(Math.max(0,(nx*-.25+ny*-.36+.9)*l),o.p||26),q=col(a,b),i=(y*w+x)*4,D=.2+k*1.16;
    d[i]=q[0]*D+c*7+s*q[3]*255;d[i+1]=q[1]*D+c*9+s*q[3]*214;d[i+2]=q[2]*D+c*16+s*q[3]*140;d[i+3]=255}
  g.putImageData(im,X,Y)}
const sppNoise=(w,h,seed,n)=>{const R=rng(seed),gw=Math.ceil(w/n)+2,G=new Float32Array(gw*(Math.ceil(h/n)+2)).map(()=>R());return(x,y)=>{const u=x/n,v=y/n,i=u|0,j=v|0,a=u-i,b=v-j,s=a*a*(3-2*a),t=b*b*(3-2*b),k=j*gw+i;return(G[k]*(1-s)+G[k+1]*s)*(1-t)+(G[k+gw]*(1-s)+G[k+gw+1]*s)*t}};
// planks, lengthways: grain, knots, the gaps between them
function sppWood(g,x,y,w,h,ph,base,seed){const R=rng(seed);for(let j=0,k=0;j<h;j+=ph,k++){const b=.86+R()*.28,H=Math.min(ph,h-j);for(let i=0;i<H;i++){g.fillStyle=b3C(base,b*(1.05-.16*i/ph+.05*Math.sin(i*1.9+k)));g.fillRect(x,y+j+i,w,1)}
  for(let i=0;i<w/5;i++){const a=x+R()*w,L=8+R()*44,q=y+j+1+R()*(H-3);g.fillStyle=R()<.6?'rgba(20,8,4,'+(.1+R()*.16)+')':'rgba(255,214,160,'+(.04+R()*.07)+')';g.fillRect(a,q,Math.min(L,x+w-a),1)}
  if(R()<.7){const a=x+w*(.1+R()*.8),q=y+j+H*.5;for(let r=5;r>0;r--){g.strokeStyle='rgba(30,12,6,'+(.1+.05*(5-r))+')';g.lineWidth=1;g.beginPath();g.ellipse(a,q,r*2.2,r*.9,0,0,6.3);g.stroke()}}
  g.fillStyle='rgba(12,5,3,.62)';g.fillRect(x,y+j+H-1,w,1);g.fillStyle='rgba(255,220,170,.1)';g.fillRect(x,y+j,w,1)}}
// a sheet of old paper on its own canvas: fibre, folds, a stain or two, soft edges
function sppPaper(k,w,h,base,seed,o){o=o||{};return sppCv(k,w,h,g=>{const R=rng(seed);g.beginPath();const E=o.rag||1;g.moveTo(1,1);for(let x=4;x<w;x+=5)g.lineTo(x,R()*E);for(let y=4;y<h;y+=5)g.lineTo(w-1-R()*E,y);for(let x=w-2;x>0;x-=5)g.lineTo(x,h-1-R()*E);for(let y=h-3;y>0;y-=5)g.lineTo(R()*E,y);g.closePath();g.clip();
  const n=sppNoise(w,h,seed+3,17),n2=sppNoise(w,h,seed+5,4);for(let y=0;y<h;y++)for(let x=0;x<w;x+=1){g.fillStyle=b3C(base,.88+n(x,y)*.15+n2(x,y)*.06-(x<3||y<3?-.05:0)-(x>w-4||y>h-4?.12:0));g.fillRect(x,y,1,1)}
  for(let i=0;i<w*h/90;i++){g.fillStyle=R()<.5?'rgba(110,80,40,.14)':'rgba(255,250,230,.2)';g.fillRect(R()*w,R()*h,1+R()*3,1)}
  for(const[x,y,a,b]of o.stain||[]){const q=g.createRadialGradient(x,y,a*.4,x,y,a);q.addColorStop(0,'rgba(120,80,30,'+b*.5+')');q.addColorStop(.86,'rgba(110,70,26,'+b+')');q.addColorStop(1,'rgba(110,70,26,0)');g.fillStyle=q;g.fillRect(x-a,y-a,a*2,a*2)}
  for(const x of o.fx||[]){g.fillStyle='rgba(80,56,28,.3)';g.fillRect(x,0,1,h);g.fillStyle='rgba(255,250,232,.42)';g.fillRect(x+1,0,1,h)}for(const y of o.fy||[]){g.fillStyle='rgba(80,56,28,.3)';g.fillRect(0,y,w,1);g.fillStyle='rgba(255,250,232,.42)';g.fillRect(0,y+1,w,1)}o.ink&&o.ink(g,w,h,R)})}
const SPSKIN=C6SKIN,SPGRN=['#1c2e18','#5a8638','#78a84a','#a8d070'],SPNEL=['#16301e','#4e8440','#6aa454','#9cd07c'],SPTES=['#5a2c1c','#c48462','#e0a682','#f6cba8'];
const SPCUF={hero:C6SLV,girl:['#2a2620','#a8a294','#c8c2b2','#e6e2d4'],dad:['#0c1020','#26365c','#33477a','#5a70a4'],nell:['#1c140e','#b8a888','#d8cab0','#f0e6d0'],tess:['#1c0e08','#5a3a24','#78502f','#9c6e44'],or:['#08140f','#1e5a48','#2a7a60','#4c9c80']};
// a right hand holding something small at x,y; k: its size
function sppHand(g,x,y,k,S,C){g.save();g.translate(x,y);g.scale(k,k);const p=(a,b)=>[a,b];c6Limb(g,[p(80,90),p(54,60)],36,C);c6Limb(g,[p(50,55),p(38,40)],27,S);c6Limb(g,[p(44,50),p(30,46),p(20,40)],10,S);c6Limb(g,[p(42,42),p(26,36),p(16,30)],10,S);return g.restore()}
function sppFing(g,x,y,k,S){g.save();g.translate(x,y);g.scale(k,k);c6Limb(g,[[40,34],[24,14],[9,-3]],10,S);c6Limb(g,[[36,46],[16,26],[8,8]],10.5,S);g.fillStyle='rgba(255,240,214,.6)';g.beginPath();g.ellipse(9,9,2.3,3.1,-.5,0,6.3);g.fill();g.restore()}
// an open hand laid flat, fingers to the left; k: size, f: how far the fingers are curled in
function sppPalm(g,x,y,k,S,C,f,r){f=f||0;g.save();g.translate(x,y);g.scale(k,Math.abs(k));g.rotate(r||0);c6Limb(g,[[260,66],[130,40],[62,16]],35,C);c6Limb(g,[[60,14],[34,6]],30,S);for(let i=0;i<4;i++){const a=-10+i*8.4,L=(i===0||i===3?25:31)*(1-f*.4);c6Limb(g,[[30,a*.8+6],[14,a+4+f*4],[30-L-8,a+4+f*13]],8.4,S);g.fillStyle='rgba(255,244,220,.5)';g.fillRect(24-L-6,a+1+f*13,3.4,2.6)}c6Limb(g,[[42,22],[28,33],[14,33-f*3]],9,S);g.restore()}
// a person from the game standing (or sitting: `sit`) in a picture, in that picture's light
const SPFIG=document.createElement('canvas');
function sppFig(g,k,x,y,f,t,o){o=o||{};const K=pxGet(k),im=K&&K.idle&&K.idle.se;if(!im)return;const i=im[Math.floor(t*3+x)%im.length],w=i.width,h=i.height;SPFIG.width=w;SPFIG.height=h+4;const q=SPFIG.getContext('2d');q.imageSmoothingEnabled=false;
  if(o.sit){const c=o.sit,u=h-c-(i.fp||0);q.drawImage(i,0,0,w,u,0,3,w,u);q.drawImage(i,0,u-2,w,3,0,u+2,w,4);q.drawImage(i,0,h-c,w,c,1,u+4,w,c-(o.up||2))}else q.drawImage(i,0,4);
  q.globalCompositeOperation='source-atop';if(o.tint){q.fillStyle=o.tint;q.fillRect(0,0,w,h+4)}if(o.rim){const z=q.createLinearGradient(o.rl>0?0:w,0,o.rl>0?w:0,0);z.addColorStop(.35,'rgba('+o.rim+',0)');z.addColorStop(.8,'rgba('+o.rim+','+(o.ra||.4)+')');q.fillStyle=z;q.fillRect(0,0,w,h+4)}q.globalCompositeOperation='source-over';
  g.save();g.translate(Math.round(x),Math.round(y-h-4+(i.fp||0)));const s=o.s||1;if(s!==1){g.translate(0,(h+4)*(1-s));g.scale(s,s)}if(f<0)g.scale(-1,1);g.imageSmoothingEnabled=false;g.drawImage(SPFIG,-w/2|0,0);g.restore()}
const sppSteam=(g,x,y,t,n,a)=>{for(let i=0;i<n;i++){const u=(t*.32+i/n)%1,s=Math.sin(u*7+i*2.4+t)*3*(.4+u);g.fillStyle='rgba(246,240,230,'+a*Math.sin(u*3.14)+')';g.beginPath();g.ellipse(x+s+(i%3-1)*3,y-u*24,1.6+u*3.4,2.4+u*4,0,0,6.3);g.fill()}};

// ---------- the lip of the collar ----------
// thirteen marks, each by a different hand, oldest at the left. [segments], depth, width, how old (1: full of a century's dirt)
const SPLW=320,SPLH=176,sppBend=x=>12*(1-Math.pow((x-160)/170,2));
const SPMK=[[[[26,70,25,104]],2.2,1.5,1],[[[43,64,37,108]],2.6,1.6,1],[[[58,80,58,104],[54,84,62,84]],2,1.3,1],[[[72,66,77,106],[82,68,77,106]],2.8,1.6,.95],[[[96,72,96,100]],4,2.6,.9],[[[110,66,112,78],[112,78,108,90],[108,90,113,108]],2.4,1.4,.9],[[[125,70,125,106],[125,70,120,78],[125,70,130,78]],2.5,1.4,.8],
  [[[141,76,150,100],[150,76,141,100]],2.4,1.5,.75],[[[162,68,163,106],[166,68,167,106]],2.1,1.2,.7],[[[181,64,180,109]],3,1.7,.6],[[[199,71,195,105],[195,105,201,105]],2.8,1.5,.5]];
const SPDAD={x:219,y0:62,y1:110},SPGIRL=[[251,42,255,132],[255,132,285,129],[285,129,292,110]];
function sppCut(H,A,seg,dep,wid,age,k){const[x0,y0,x1,y1]=seg,X1=x0+(x1-x0)*k,Y1=y0+(y1-y0)*k,dx=X1-x0,dy=Y1-y0,L=dx*dx+dy*dy||1,r=wid*3+2;for(let y=Math.floor(Math.min(y0,Y1)-r);y<=Math.max(y0,Y1)+r;y++)for(let x=Math.floor(Math.min(x0,X1)-r);x<=Math.max(x0,X1)+r;x++){if(x<0||x>=SPLW)continue;const yy=Math.round(y+sppBend(x));if(yy<0||yy>=SPLH)continue;const u=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/L)),d=Math.hypot(x-x0-dx*u,y-y0-dy*u)+.3*Math.sin(y*.9+x0),i=yy*SPLW+x,g=Math.exp(-Math.pow(d/wid,2)*1.3);H[i]+=-dep*g+dep*(.42-age*.3)*Math.exp(-Math.pow((d-wid*1.9)/.9,2));if(g>.25)A[i]=age>.3?Math.max(A[i],g*age):-g}}
function sppLipNew(o){const L=Object.assign({b:new Float32Array(48).fill(1),sc:[],girl:0,ge:1},o||{});return L}
// the whole of it, or a strip of it again after a stroke
function sppLipDo(L,x0,x1){x0=Math.max(0,x0|0);x1=Math.min(SPLW,x1|0);if(!L.cv){L.cv=document.createElement('canvas');L.cv.width=SPLW;L.cv.height=SPLH;x0=0;x1=SPLW;
   L.n1=sppNoise(SPLW,SPLH,1893,23);L.n2=sppNoise(SPLW,SPLH,1894,5);const R=rng(1895);L.fine=new Float32Array(SPLW*SPLH).map(()=>R());L.H0=new Float32Array(SPLW*SPLH);L.A0=new Float32Array(SPLW*SPLH);
   for(let y=0;y<SPLH;y++)for(let x=0;x<SPLW;x++){const v=y-sppBend(x),i=y*SPLW+x;let h;if(v<24){const u=(v-8)/17;h=u>-1&&u<1?Math.sqrt(1-u*u)*13:0}else if(v<31)h=-3;else if(v<142)h=-Math.pow((v-88)/54,2)*3.4+L.n1(x,y)*1.1+L.n2(x,y)*.5;else{const u=(v-150)/9;h=u>-1&&u<1?Math.sqrt(1-u*u)*7:-6}L.H0[i]=h+(v<142?L.fine[i]*.16:0)}
   // a hundred years of sleeves and rags: hair-fine wear, all the same way
   for(let k=0;k<70;k++){const y=40+R()*92,x=R()*300,n=10+R()*60;for(let j=0;j<n;j++){const a=x+j|0,b=Math.round(y+j*.03+sppBend(a));if(a<SPLW&&b<SPLH)L.H0[b*SPLW+a]-=.3}}
   for(const[S,d,w,a]of SPMK)for(const s of S)sppCut(L.H0,L.A0,s,d,w,a,1)}
  const H=L.H0.slice(),A=L.A0.slice(),D=SPDAD;sppCut(H,A,[D.x,D.y0,D.x+1,D.y1],3.2,1.7,.36,1);sppCut(H,A,[D.x+1,D.y1,D.x+7,D.y1-1],2.8,1.5,.36,1);
  // where a claw bent the edge of it up
  L.b.forEach((b,j)=>{if(b<.02)return;const y=D.y0+j,q=.8+.16*Math.sin(j*.5)+.14*Math.sin(j*.21);for(let k=-6;k<=2;k++){const x=D.x-4+k,i=Math.round(y+sppBend(x))*SPLW+x,u=1-Math.abs(k+1)/4.4;if(u>0){H[i]+=7.4*u*b*q;A[i]=Math.min(A[i],-.85*b*u)}else if(k<0)A[i]=Math.max(A[i],.7*b)}});
  for(const s of L.sc)sppCut(H,A,s,2.3,.9,.05,1);
  if(L.girl>0){const T3=L.girl*3;SPGIRL.forEach((s,i)=>{const k=Math.max(0,Math.min(1,T3-i));if(k>0){sppCut(H,A,s,5.4,2.6,.06,k);if(L.ge>0&&i<2)for(let j=0;j<=180*k;j++){const u=j/180,x=Math.round(s[0]+(s[2]-s[0])*u+(i?0:5)),y=Math.round(s[1]+(s[3]-s[1])*u+(i?-5:0)),b=L.ge*(.8+.2*Math.sin(j*.17));for(let e=-1;e<=2;e++){const q=(y+(i?e:0)+Math.round(sppBend(x)))*SPLW+x+(i?0:e);H[q]=Math.max(H[q],L.H0[q]+5*b*(1-Math.abs(e-.5)/2.4));A[q]=-.8*b}}}})}
  const g=L.cv.getContext('2d');sppRelief(g,x0,0,x1-x0,SPLH,H,(x,y)=>{const v=y-sppBend(x),i=y*SPLW+x,n=L.n1(x,y),m=L.n2(x,y),f=L.fine[i],a=A[i];if(v<-9)return[26,17,12,0];if(v>=159){const c=1-.3*((x+y)%4<2);return[62*c*(1-(v-159)/60),38*c*(1-(v-159)/60),30*c,0]}
     let c,s=.1;if(v<24){const u=.86+n*.2;c=[206*u,152*u,76*u];s=.4}else if(v<31)c=[24,16,10],s=0;else{const w=Math.min(1,(v-31)/30),e=.5+w*.5,u=(.72+n*.36+m*.12+f*.06)*e;c=[158*u,112*u,54*u];const gr=Math.max(0,(n-.56)*2.4)*(1-w*.6);c=[c[0]*(1-gr*.55),c[1]*(1-gr*.12),c[2]*(1+gr*.55)];s=.1+w*.12;if(v>=141){c=[190*u+20,142*u+14,70*u+8];s=.4}}
     if(a>0)c=c.map(q=>q*(1-a*.66));else if(a<0){const k=-a;c=[c[0]*(1-k)+240*k,c[1]*(1-k)+190*k,c[2]*(1-k)+104*k];s=Math.max(s,.5*k)}return[c[0],c[1],c[2],s]},{W:SPLW,HH:SPLH,p:30})}
// a flat file in somebody's hand, its middle on x,y
function sppTool(g,x,y,k,S,C,lean){g.save();g.translate(x,y);g.rotate(lean||0);sppShade(g,18*k,16*k,46*k,.5,.8);g.restore();g.save();g.translate(x+13*k,y+27*k);sppHand(g,0,0,k,S,C);g.restore();
  g.save();g.translate(x,y);g.rotate(1.12+(lean||0));g.scale(k,k);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(-22,3,50,6);g.fillStyle='#23262c';g.beginPath();g.moveTo(-26,-2);g.lineTo(26,-4);g.lineTo(26,4);g.lineTo(-26,3);g.fill();g.fillStyle='#7e8792';g.beginPath();g.moveTo(-25,-1.4);g.lineTo(26,-3.2);g.lineTo(26,.6);g.lineTo(-25,.4);g.fill();g.fillStyle='#aeb8c2';g.fillRect(-24,-1.6,48,.8);g.strokeStyle='rgba(20,22,28,.55)';g.lineWidth=.6;for(let i=-24;i<24;i+=2){g.beginPath();g.moveTo(i,-2);g.lineTo(i+3,3);g.stroke()}g.fillStyle='#c8a050';g.fillRect(25,-3.4,4,6.8);g.fillStyle='#5a3418';g.beginPath();g.moveTo(29,-3);g.quadraticCurveTo(40,-6.6,56,-4.4);g.lineTo(56,4.4);g.quadraticCurveTo(40,6.4,29,3);g.fill();g.fillStyle='#8e5a2e';g.beginPath();g.moveTo(29,-2.4);g.quadraticCurveTo(40,-5.6,54,-3.6);g.lineTo(54,-1);g.lineTo(29,0);g.fill();g.restore();
  sppFing(g,x+13*k,y+27*k,k,S)}
const sppLipP=(R,t,g)=>{const L=SPP.L;if(!L)return;if(L.dirty||!L.cv){sppLipDo(L,L.dirty?L.dirty[0]:0,L.dirty?L.dirty[1]:SPLW);L.dirty=null}g.drawImage(L.cv,0,0);
  // the lamp breathes on it
  sppGlow(g,70,30,150,'255,190,110',.1+.02*Math.sin(t*3.1));
  for(const d of L.dust||[]){g.fillStyle=d.c;g.fillRect(d.x,d.y,d.s,d.s)}
  if(L.who){const[k,S,C]=L.who==='girl'?[.62,SPGRN,SPCUF.girl]:L.who==='dad'?[.9,SPNEL,SPCUF.dad]:[.92,SPSKIN,SPCUF.hero],x=L.x,y=L.y+sppBend(L.x);
    if(L.nail){sppShade(g,x+16,y+16,34,.45,.8);sppHand(g,x,y,k,S,C);g.strokeStyle='#14100e';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+20,y-27);g.stroke();g.strokeStyle='#7c7670';g.lineWidth=2.6;g.beginPath();g.moveTo(x+1,y-1);g.lineTo(x+20,y-27);g.stroke();g.strokeStyle='#c4bdb4';g.lineWidth=.8;g.beginPath();g.moveTo(x+1,y-3);g.lineTo(x+19,y-27);g.stroke();g.fillStyle='#3a3632';g.beginPath();g.ellipse(x+21,y-28,4.4,2.6,.6,0,6.3);g.fill();g.fillStyle='#8a847c';g.beginPath();g.ellipse(x+20.4,y-28.8,3.2,1.6,.6,0,6.3);g.fill();sppFing(g,x,y,k,S)}
    else sppTool(g,x,y,k,S,C,L.lean||0)}
  const q=g.createRadialGradient(150,86,90,160,88,210);q.addColorStop(0,'rgba(10,5,4,0)');q.addColorStop(1,'rgba(10,5,4,.72)');g.fillStyle=q;g.fillRect(0,0,SPLW,SPLH)};
const SPLO={w:SPLW,h:SPLH,s:3.2,top:'7%',dark:.5};

// ---------- the socket under the dial, and what goes in it ----------
// SPP.m: 0 the stone comes down · 1 the collar goes over it and is turned home
const sppSeatP=(R,t,g)=>{const W=260,H=146,cx=130,cy=94,s=T-SPP.t0;g.drawImage(sppCv('seat',W,H,g=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#1a1210');q.addColorStop(1,'#2c1e16');g.fillStyle=q;g.fillRect(0,0,W,H);
   // the works, a long way down
   for(const[x,y,r,c]of[[30,18,34,'#4a3418'],[232,24,40,'#3e2c16'],[176,4,20,'#5a3e1c']]){g.fillStyle=b3C(c,.8);for(let i=0;i<18;i++){const a=i*.349;g.save();g.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.6);g.rotate(a);g.fillRect(-3,-2.4,6,4.8);g.restore()}g.beginPath();g.ellipse(x,y,r,r*.6,0,0,6.3);g.fill();g.strokeStyle=b3C(c,1.5);g.lineWidth=1;g.beginPath();g.ellipse(x,y,r-1,r*.6-1,0,3.2,5.2);g.stroke();g.fillStyle='#120c0a';g.beginPath();g.ellipse(x,y,r*.55,r*.33,0,0,6.3);g.fill()}g.fillStyle='rgba(16,10,10,.5)';g.fillRect(0,0,W,50);
   // the town's plate: a brass edge, and green baize nobody has dusted
   const E=(rx,ry,y,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(cx,y,rx,ry,0,0,6.3);g.fill()};E(150,64,cy+13,'#0c0706');E(148,62,cy+7,'#6e4c1e');const e=g.createLinearGradient(-20,0,W+20,0);e.addColorStop(0,'#b88a3c');e.addColorStop(.3,'#f0cc80');e.addColorStop(.6,'#a4762e');e.addColorStop(1,'#5a3e18');E(148,62,cy,e);E(141,57.6,cy,'#33502a');const n=sppNoise(W,H,1897,6),R=rng(1898);for(let y=30;y<H;y++)for(let x=0;x<W;x++){const a=(x-cx)/141,b=(y-cy)/57.6;if(a*a+b*b<1){const k=n(x,y);g.fillStyle='rgba('+(k>.5?'150,184,96,':'10,24,8,')+Math.abs(k-.5)*.5+')';g.fillRect(x,y,1,1)}}for(let i=0;i<500;i++){g.fillStyle=R()<.5?'rgba(180,206,130,.2)':'rgba(8,20,8,.26)';const a=R()*6.3,d=Math.sqrt(R());g.fillRect(cx+Math.cos(a)*138*d,cy+Math.sin(a)*56*d,1,1)}
   sppShade(g,cx,cy+4,84,.5,.45);
   // the town, no higher than a thimble
   const house=(x,y,k,c,w)=>{g.fillStyle='rgba(6,10,6,.4)';g.beginPath();g.ellipse(x+5*k,y+1,12*k,4*k,0,0,6.3);g.fill();g.fillStyle='#b9a684';g.fillRect(x-7*k,y-9*k,14*k,9*k);g.fillStyle='#857258';g.fillRect(x+2*k,y-9*k,5*k,9*k);g.fillStyle='#4a3020';g.fillRect(x-1.4*k,y-5*k,3*k,5*k);g.fillStyle='#ffd88a';g.fillRect(x-5.4*k,y-6.6*k,2.4*k,2.6*k);g.fillStyle=b3C(c,.75);g.beginPath();g.moveTo(x-9*k,y-8.6*k);g.lineTo(x,y-(18+w)*k);g.lineTo(x+9*k,y-8.6*k);g.fill();g.fillStyle=b3C(c,1.2);g.beginPath();g.moveTo(x-9*k,y-8.6*k);g.lineTo(x,y-(18+w)*k);g.lineTo(x+1.6*k,y-8.6*k);g.fill();g.strokeStyle='rgba(20,10,8,.45)';g.lineWidth=.7;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x-9*k+i*2.2*k,y-(8.6+i*2.4)*k);g.lineTo(x+9*k-i*2.2*k,y-(8.6+i*2.4)*k);g.stroke()}};
   house(38,84,1,'#a04a34',0);house(62,66,.9,'#8a7a44',2);house(98,56,.8,'#a04a34',0);house(160,55,.8,'#56607a',4);house(200,65,.92,'#a04a34',1);house(226,85,1.06,'#8a7a44',0);
   // the socket: a brass ring, and the dark in the middle of it
   E(43,20,cy+5,'#1c100a');E(42,19,cy+1,'#7c5620');E(42,19,cy-1,e);E(35,15,cy,'#2a1a0c');E(34,14.4,cy+1.4,'#0a0606');g.strokeStyle='rgba(255,226,160,.8)';g.lineWidth=1.2;g.beginPath();g.ellipse(cx,cy-1,41,18.4,0,3.4,4.9);g.stroke();for(let i=0;i<12;i++){const a=i*.5236+.26;g.fillStyle='#3a2410';g.beginPath();g.ellipse(cx+Math.cos(a)*38.4,cy-1+Math.sin(a)*17,1.8,1.1,0,0,6.3);g.fill()}}),0,0);
  const u=SPP.m?1:sppE(s/2.6),y=cy-6-(1-u)*62,lit=SPP.m?1:sppE((s-2.3)/1.2),beat=.86+.14*Math.sin(t*3.2);
  const man=(x,y,k)=>{g.fillStyle='rgba(6,8,6,.42)';g.beginPath();g.ellipse(x+3*k,y,7*k,2.4*k,0,0,6.3);g.fill();const q=g.createLinearGradient(x-4*k,0,x+4*k,0);q.addColorStop(0,'#ffe2a0');q.addColorStop(.45,'#cc9640');q.addColorStop(1,'#6e4a1a');g.fillStyle=q;g.beginPath();g.moveTo(x-4*k,y);g.quadraticCurveTo(x-4.6*k,y-9*k,x-2.4*k,y-13*k);g.lineTo(x+2.4*k,y-13*k);g.quadraticCurveTo(x+4.6*k,y-9*k,x+4*k,y);g.fill();g.beginPath();g.arc(x,y-15.6*k,3.2*k,0,6.3);g.fill();g.fillRect(x-4.4*k,y-18*k,8.8*k,1.6*k);g.fillRect(x-2.8*k,y-20.4*k,5.6*k,3*k)};
  // two brass watchmen: the one from the socket has been stood up, next to the other
  man(70,112,1.12);man(86,117,1.12);g.fillStyle='#fff0b0';g.fillRect(61,100,3,4);sppGlow(g,62,102,14,'255,214,120',.6);
  if(lit>0){sppGlow(g,cx,cy-8,30+lit*96,'255,196,104',.55*lit*beat);sppGlow(g,cx,cy-8,40,'150,220,255',.3*lit)}
  // the stone: a glass the size of a fist, with an hour in it
  const gl=(x,y)=>{g.save();g.translate(x,y);const P=()=>{g.beginPath();g.moveTo(-13,-19);g.lineTo(0,-27);g.lineTo(13,-19);g.lineTo(16,-3);g.lineTo(9,12);g.lineTo(-9,12);g.lineTo(-16,-3);g.closePath()};P();const q=g.createLinearGradient(-14,-22,14,12);q.addColorStop(0,'#fff6d0');q.addColorStop(.35,'#ffc65c');q.addColorStop(.7,'#c87820');q.addColorStop(1,'#7a3e10');g.fillStyle=q;g.fill();const F=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.fill()};F([[-13,-19],[0,-27],[-3,-13]],'rgba(255,255,236,.75)');F([[0,-27],[13,-19],[-3,-13]],'rgba(255,232,160,.45)');F([[13,-19],[16,-3],[5,-1],[-3,-13]],'rgba(150,80,20,.35)');F([[-13,-19],[-16,-3],[-5,0],[-3,-13]],'rgba(255,236,170,.3)');F([[-5,0],[5,-1],[9,12],[-9,12]],'rgba(110,52,12,.4)');F([[16,-3],[9,12],[5,-1]],'rgba(80,34,8,.45)');g.strokeStyle='rgba(255,248,214,.7)';g.lineWidth=.8;g.beginPath();g.moveTo(-13,-19);g.lineTo(-3,-13);g.lineTo(13,-19);g.moveTo(-3,-13);g.lineTo(-5,0);g.lineTo(-16,-3);g.moveTo(-5,0);g.lineTo(5,-1);g.lineTo(16,-3);g.moveTo(-3,-13);g.lineTo(5,-1);g.stroke();for(let i=0;i<7;i++){const a=t*.9+i*.9,r=6+i%3*2;g.fillStyle='rgba(214,244,255,'+(.5+.4*Math.sin(t*4+i*2))+')';g.fillRect(Math.cos(a)*r-1,-6+Math.sin(a)*r*.8,1.6,1.6)}g.restore()};
  g.save();gl(cx,y+4);g.restore();
  // the near lip of the socket comes in front of it
  if(u>.55){g.save();g.beginPath();g.ellipse(cx,cy-1,42,19,0,0,3.1416);g.ellipse(cx,cy,35,15,0,3.1416,0,true);g.closePath();const e=g.createLinearGradient(cx-42,0,cx+42,0);e.addColorStop(0,'#c08e3e');e.addColorStop(.35,'#f6d490');e.addColorStop(1,'#6a4a1c');g.fillStyle=e;g.fill();g.restore()}
  if(SPP.m){// the old collar, turned home a quarter at a time
   const a=sppE(s/1.5),b=sppE((s-1.4)/1.2),Y=cy-8-(1-a)*52,rx=30,ry=12,h=11;const e=g.createLinearGradient(cx-rx,0,cx+rx,0);e.addColorStop(0,'#8a6226');e.addColorStop(.3,'#e8bc6c');e.addColorStop(.55,'#b07e34');e.addColorStop(1,'#5a3e18');g.fillStyle=e;g.beginPath();g.moveTo(cx-rx,Y);g.ellipse(cx,Y,rx,ry,0,3.1416,0,true);g.lineTo(cx+rx,Y+h);g.ellipse(cx,Y+h,rx,ry,0,0,3.1416);g.closePath();g.fill();for(let i=0;i<15;i++){const q=.2+i*.17+b*.7;if(q>3)continue;const x=cx+Math.cos(q)*rx,yy=Y+Math.sin(q)*ry;g.strokeStyle=i===11?'#ffe6a6':'rgba(44,24,8,.85)';g.lineWidth=1;g.beginPath();g.moveTo(x,yy+3.4);g.lineTo(x-.4,yy+(i%3===1?9:7.4));g.stroke()}g.strokeStyle='#ffe2a2';g.lineWidth=2.6;g.beginPath();g.ellipse(cx,Y,rx,ry,0,0,3.1416);g.stroke();g.strokeStyle='#7c5822';g.lineWidth=1.6;g.beginPath();g.ellipse(cx,Y,rx-2,ry-1.4,0,3.1416,6.283);g.stroke();
   if(s<3.4){sppPalm(g,cx+27-b*5,Y-2+b*2,.62,SPTES,SPCUF.tess,.5,-.5);sppPalm(g,cx-27-b*3,Y+2-b*3,-.62,SPTES,SPCUF.tess,.5,-.5)}}
  else if(s<3.2){const w=sppE((s-2.6)/.6);sppPalm(g,cx+15+w*60,y-10+w*22,.7,SPTES,SPCUF.tess,.7,-.45);sppPalm(g,cx-15-w*60,y-8+w*24,-.7,SPTES,SPCUF.tess,.7,-.45)}
  const v=g.createRadialGradient(cx,82,70,cx,80,176);v.addColorStop(0,'rgba(8,5,6,0)');v.addColorStop(1,'rgba(8,5,6,.78)');g.fillStyle=v;g.fillRect(0,0,W,H)};
const SPSO={w:260,h:146,s:3.4,top:'8%',dark:.45};

// ---------- the slip, and the other paper ----------
const sppSlipP=(R,t,g)=>{const W=250,H=146,s=T-SPP.t0;g.drawImage(sppCv('slipbg',W,H,(g,W,H)=>{sppWood(g,0,0,W,H,29,'#5a3a22',1899);sppGlow(g,60,20,170,'255,180,96',.34);const v=g.createRadialGradient(110,64,60,125,73,170);v.addColorStop(0,'rgba(10,5,4,0)');v.addColorStop(1,'rgba(10,5,4,.7)');g.fillStyle=v;g.fillRect(0,0,W,H)}),0,0);
  const slip=sppPaper('slip',100,46,'#e6d6b0',1901,{fx:[33,67],fy:[23],stain:[[84,40,16,.16]],ink(g){g.fillStyle='#3c3450';g.font='italic 9.6px Georgia,serif';g.textAlign='center';if(flags.brass){g.fillText('If the glass breaks,',50,19);g.fillText('bring the brass.',50,35)}else{g.fillText('For stone. For him.',50,19);g.fillText('Bring the brass.',50,35)}}});
  const rec=sppPaper('rec',88,112,'#ddd0ae',1902,{rag:2.4,fx:[44],fy:[37,75],stain:[[18,96,26,.26],[74,10,18,.18]],ink(g,w,h){g.strokeStyle=g.fillStyle='#463a5c';g.lineCap='round';const L=(p,w)=>{g.lineWidth=w||2.4;g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.stroke()};L([[15,16],[15.6,32]]);L([[24,15],[23.6,32]]);L([[15,24],[24,23]]);g.lineWidth=2.4;g.beginPath();g.ellipse(34,24,5,8,.1,0,6.3);g.stroke();L([[45,32],[46,16],[51,25],[56,15.6],[57,32]]);L([[73,16],[65,16.4],[65.4,31.6],[74,31]]);L([[65,24],[71,23.6]]);L([[12,39],[76,37.4]],1.6);L([[14,43.4],[73,42]],1.6);for(const[x,r]of[[10,.02],[34,-.04],[58,.03]]){g.save();g.translate(x+9,68);g.rotate(r);L([[-9,-9],[9,-9.6],[9.4,9],[-8.6,9.4],[-9.2,-8]],2);g.restore()}
    // four breakfasts, coming through from the other side
    g.globalAlpha=.13;g.font='italic 8px Georgia,serif';g.save();g.scale(-1,1);['eggs','kippers','eggs','toast'].forEach((q,i)=>g.fillText(q,-74+(i%2)*4,88+i*7));g.restore();g.globalAlpha=1}});
  const pl=(im,x,y,r)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='rgba(8,4,3,.5)';g.fillRect(-im.width/2+3,-im.height/2+4,im.width,im.height);g.imageSmoothingEnabled=true;g.drawImage(im,-im.width/2,-im.height/2);g.restore()};
  const a=sppE(s/.7),b=SPP.m?sppE((T-SPP.t1)/.6):0;pl(rec,184,71,.055);pl(slip,62-(1-a)*110,52+(1-a)*30,-.09);
  if(SPP.m){const k=Math.min(2,Math.max(0,((T-SPP.t1)-.8)/.75)),i=k|0,f=sppE((k-i)*1.6),x=159+(i+f*(i<2?1:0))*24,y=74+(1-b)*70-Math.abs(Math.sin(k*3.14))*3;sppShade(g,x+22,y+24,34,.4,.8);sppHand(g,x-8,y+9,.62,SPGRN,SPCUF.girl);g.save();g.translate(x-8,y+9);g.scale(.62,.62);c6Limb(g,[[36,46],[20,34],[17,26]],10,SPGRN);c6Limb(g,[[42,36],[26,16],[12,-4]],10,SPGRN);g.fillStyle='rgba(240,255,214,.65)';g.beginPath();g.ellipse(13,-2,2,3,-.5,0,6.3);g.fill();g.restore()}
  sppGlow(g,66,30,120,'255,190,110',.05+.02*Math.sin(t*3.4))};
const SPPO={w:250,h:146,s:3.4,top:'8%',dark:.45};

// ---------- the well, that evening ----------
// SPP.m: 0 he is standing · 1 he has sat down · 2 he has his bowl
const sppHands=(g,x,y,r,k)=>{const m=minuteOf()%1440+(clock%100)/100,D=(a,l,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a)*l*(k||1),y-Math.cos(a)*l);g.stroke()};D((m%720)/720*6.283,r*.55,1.5,'#2a180c');D((m%60)/60*6.283,r*.84,1,'#2a180c')};
const sppWellP=(R,t,g)=>{const W=260,H=146,X=132,Y=106;g.save();g.translate(-32,-15);g.drawImage(sppCv('well',W,H,(g,W,H)=>{const R=rng(1903),q=g.createLinearGradient(0,0,0,84);[[0,'#161d40'],[.28,'#323060'],[.52,'#74426a'],[.74,'#c26450'],[.9,'#f09a56'],[1,'#ffc878']].forEach(a=>q.addColorStop(a[0],a[1]));g.fillStyle=q;g.fillRect(0,0,W,H);
   for(let i=0;i<46;i++){const y=R()*34;g.fillStyle='rgba(236,232,255,'+(1-y/38)*(.25+R()*.6)+')';g.fillRect(R()*W|0,y|0,1,1)}
   // thin cloud, lit from under
   for(let i=0;i<13;i++){const y=24+R()*40,x=R()*W,w=30+R()*70,h=1+R()*3;for(let k=0;k<7;k++){g.fillStyle=k<4?'rgba(70,44,88,.22)':'rgba(255,170,110,.2)';g.beginPath();g.ellipse(x+R()*w-w/2,y+(k<4?0:1.6),w*(.2+R()*.24),h*(.6+R()*.5),0,0,6.3);g.fill()}}
   // hills, then trees, then the town
   g.fillStyle='#5c3450';g.beginPath();g.moveTo(0,84);for(let x=0;x<=W;x+=4)g.lineTo(x,66+Math.sin(x*.021+1)*7+Math.sin(x*.07)*2);g.lineTo(W,84);g.fill();g.fillStyle='#3a2440';for(let x=0;x<W;x+=3){const h=5+R()*8;g.beginPath();g.moveTo(x-3,80);g.lineTo(x,74-h);g.lineTo(x+3,80);g.fill()}
   const wall=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=0;i<w*h/16;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.14)':'rgba(255,190,130,.06)';g.fillRect(x+R()*w,y+R()*h,2,1)}g.fillStyle='rgba(255,150,90,.16)';g.fillRect(x,y,1.4,h)},
    roof=(x,y,w,h,c,o)=>{g.fillStyle=b3C(c,.62);g.beginPath();g.moveTo(x-5,y);g.lineTo(x+w*.18,y-h);g.lineTo(x+w*.82,y-h);g.lineTo(x+w+5,y);g.fill();for(let j=0;j<h;j+=3){const u=j/h;g.fillStyle=b3C(c,.74+.5*u);for(let i=x-5+(w*.18+5)*u;i<x+w+5-(w*.18+5)*u;i+=4){g.fillRect(i+(j%2?2:0),y-j-1.6,3,1.6)}}g.fillStyle='rgba(255,176,110,.5)';g.fillRect(x+w*.18,y-h,w*.64,1)},
    win=(x,y,w,h)=>{g.fillStyle='#2a1410';g.fillRect(x-1.4,y-1.4,w+2.8,h+2.8);const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#ffe9a8');q.addColorStop(1,'#ffae4c');g.fillStyle=q;g.fillRect(x,y,w,h);g.fillStyle='#5a2e18';g.fillRect(x+w/2-.5,y,1,h);g.fillRect(x,y+h*.45,w,1);sppGlow(g,x+w/2,y+h/2,w*2.4,'255,170,80',.42)};
   // the inn on the left, a hall behind, cottages to the right
   wall(150,56,58,30,'#4a3340');roof(150,57,58,18,'#7a4438');win(160,64,6,9);win(176,64,6,9);win(192,64,6,9);wall(214,62,50,26,'#54393e');roof(212,63,56,20,'#8a6a40');win(222,69,8,8);win(242,69,8,8);g.fillStyle='#3c2830';g.fillRect(236,36,8,12);
   wall(-6,50,50,40,'#5e4038');roof(-8,51,56,22,'#8c4632');win(4,60,9,9);win(22,60,9,9);g.fillStyle='#3a2028';g.fillRect(30,22,9,16);g.fillStyle='#2a160e';g.fillRect(12,74,12,16);g.fillStyle='#ffc266';g.fillRect(14,76,8,14);sppGlow(g,18,84,24,'255,176,90',.5);
   // the tower: it leans, and has a face
   g.save();g.translate(84,88);g.transform(1,0,.15,1,0,0);g.strokeStyle='#24141a';g.lineWidth=2.6;for(const x of[-13,13]){g.beginPath();g.moveTo(x*1.3,0);g.lineTo(x,-44);g.stroke()}g.strokeStyle='#38222a';g.lineWidth=1.4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-16+i,-i*14);g.lineTo(14-i,-14-i*14);g.moveTo(16-i,-i*14);g.lineTo(-14+i,-14-i*14);g.stroke()}g.fillStyle='#46303a';g.fillRect(-19,-48,38,4);g.fillStyle='#5e3e3c';g.fillRect(-14,-73,28,26);for(let i=0;i<7;i++){g.fillStyle='rgba(20,8,10,.35)';g.fillRect(-14+i*4,-73,1,26)}g.fillStyle='rgba(255,160,96,.3)';g.fillRect(-14,-73,2,26);g.fillStyle='#6e3430';g.beginPath();g.moveTo(-20,-72);g.lineTo(0,-92);g.lineTo(20,-72);g.fill();g.fillStyle='#a05240';g.beginPath();g.moveTo(-20,-72);g.lineTo(0,-92);g.lineTo(3,-72);g.fill();g.strokeStyle='rgba(30,10,12,.4)';g.lineWidth=.8;for(let i=1;i<6;i++){g.beginPath();g.moveTo(-20+i*3.3,-72-i*3.3);g.lineTo(20-i*3.3,-72-i*3.3);g.stroke()}g.fillStyle='#241418';g.fillRect(-.7,-99,1.4,8);g.restore();
   // the square: cobbles, smaller the further off, wet with the last of the sky
   const G=g.createLinearGradient(0,84,0,H);G.addColorStop(0,'#6a4450');G.addColorStop(.3,'#4c3646');G.addColorStop(1,'#241c2c');g.fillStyle=G;g.fillRect(0,84,W,H-84);for(let y=85,k=0;y<H;k++){const u=(y-84)/62,h=1.4+u*6.4,w=3.4+u*13;for(let x=-(k%2)*w/2-2;x<W;x+=w+.8+u){const c=.7+R()*.55;g.fillStyle=b3C(u<.35?'#7a5058':'#4e3e50',c);g.beginPath();g.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,6.3);g.fill();g.fillStyle='rgba(255,184,130,'+(.3-.24*u)*R()+')';g.fillRect(x+w*.2,y+h*.12,w*.5,Math.max(1,h*.16))}y+=h+.5}
   for(const[x,r,a]of[[18,46,.3],[180,44,.16],[240,36,.18]]){g.save();g.translate(x,92);g.scale(1,.32);sppGlow(g,0,0,r,'255,170,90',a*1.6);g.restore()}
   // the well: courses of stone, a worn rim, moss on its cold side
   sppShade(g,X+6,Y+27,74,.75,.24);const rx=54,ry=14,h=27;for(let y=-2;y<h+ry;y++)for(let x=-rx;x<=rx;x++){const e=ry*Math.sqrt(1-x*x/rx/rx);if(y<0||y>h+e-0)continue;const yy=y-e;if(yy>h)continue;}
   const n=sppNoise(W,H,1904,5);for(let x=-rx;x<=rx;x++){const e=ry*Math.sqrt(Math.max(0,1-x*x/(rx*rx))),a=Math.asin(x/rx);for(let y=0;y<h;y++){const row=Math.floor(y/9),u=(a*rx*1.0+(row%2)*8+200)%16,v=y%9,edge=u<1||v<1,b=.62+.44*Math.cos(a+.75)+n(x+rx,y+row*9)*.36+((row*7+Math.floor((a*rx+(row%2)*8+200)/16)*13)%5)*.045-(v>7?.12:0);let c=edge?b3C('#2a242c',b):b3C('#8a7a78',b*.86);g.fillStyle=c;g.fillRect(X+x,Y+e+y,1,1);if(!edge&&x>8&&y>12+n(x+rx,y)*12&&n(x+60,y+40)>.5){g.fillStyle='rgba(74,104,58,.55)';g.fillRect(X+x,Y+e+y,1,1)}}}
   g.fillStyle='#5e5258';g.beginPath();g.ellipse(X,Y+3,rx+3,ry+2,0,0,6.3);g.fill();const q2=g.createLinearGradient(X-rx,0,X+rx,0);q2.addColorStop(0,'#c49a84');q2.addColorStop(.4,'#a08c8a');q2.addColorStop(1,'#5a5260');g.fillStyle=q2;g.beginPath();g.ellipse(X,Y,rx+3,ry+2,0,0,6.3);g.fill();for(let i=0;i<22;i++){const a=i*.2856;g.strokeStyle='rgba(40,30,36,.55)';g.lineWidth=1;g.beginPath();g.moveTo(X+Math.cos(a)*(rx+3),Y+Math.sin(a)*(ry+2));g.lineTo(X+Math.cos(a)*(rx-9),Y+Math.sin(a)*(ry-4));g.stroke()}for(let i=0;i<160;i++){const a=R()*6.3,d=.86+R()*.17;g.fillStyle=R()<.5?'rgba(255,220,190,.16)':'rgba(30,20,26,.2)';g.fillRect(X+Math.cos(a)*(rx+1)*d,Y+Math.sin(a)*(ry+1)*d,2,1)}
   // down it: pines, snow, somebody else's night
   g.save();g.beginPath();g.ellipse(X,Y+.6,rx-9,ry-4,0,0,6.3);g.clip();const w=g.createRadialGradient(X,Y+8,4,X,Y,46);w.addColorStop(0,'#3c5c84');w.addColorStop(.6,'#182440');w.addColorStop(1,'#090c18');g.fillStyle=w;g.fillRect(X-60,Y-20,120,40);g.fillStyle='rgba(4,6,14,.6)';g.beginPath();g.ellipse(X,Y-6,rx-9,ry-6,0,0,6.3);g.fill();g.restore()}),0,0);
  const fl=.85+.15*Math.sin(t*2.3)*Math.sin(t*5.1+1),sm=(x,y,n,c)=>{for(let i=0;i<n;i++){const u=(t*.07+i/n)%1;g.fillStyle='rgba('+c+','+(.3*(1-u))+')';g.beginPath();g.ellipse(x+u*20+Math.sin(u*6+i)*2,y-u*22,2+u*6,1.6+u*3.4,0,0,6.3);g.fill()}};sm(34,20,9,'200,150,160');sm(240,34,8,'170,130,150');
  // the face, lit from behind, and the time on it
  const cx=74.6,cy=28;sppGlow(g,cx,cy,34,'255,206,120',.55*fl);g.fillStyle='#8a5a28';g.beginPath();g.arc(cx,cy,10,0,6.3);g.fill();g.fillStyle='#ffeab4';g.beginPath();g.arc(cx,cy,8.6,0,6.3);g.fill();for(let i=0;i<12;i++){const a=i*.5236;g.fillStyle='#6a3e1a';g.fillRect(cx+Math.sin(a)*7.2-.5,cy-Math.cos(a)*7.2-.5,i%3?1:1.6,i%3?1:1.6)}sppHands(g,cx,cy,8.4);
  // her lantern, going round behind the houses
  const u=(t*.02+.1)%1,lx=-10+u*290,ly=88+Math.sin(u*20)*.6;sppFig(g,'bootgirl',lx,ly+2,1,t,{s:.42,tint:'rgba(40,24,50,.55)'});sppGlow(g,lx+5,ly-6,15,'255,206,120',.9);g.fillStyle='#fff0c0';g.fillRect(lx+4,ly-7,2,2);
  // snow comes up out of the well a little way, and thinks better of it
  for(let i=0;i<9;i++){const v=(t*.12+i/9)%1;g.fillStyle='rgba(214,234,255,'+Math.sin(v*3.14)*.7+')';g.fillRect(X-34+(i*23)%68+Math.sin(t+i)*3,Y+4-v*26,1,1)}
  // a lantern on the rim between them
  const L=[X,Y+14];sppGlow(g,L[0],L[1]-6,66,'255,186,96',.34*fl);
  const hk=pxHero(P),tn='rgba(46,26,66,.3)';sppFig(g,'nettle',X-25,Y+31,1,t*.5,{sit:9,tint:'rgba(60,34,60,.16)',rim:'255,196,120',rl:1,ra:.26});
  if(!SPP.m)sppFig(g,hk,X+70,Y+34,-1,t*.5,{tint:tn,rim:'255,190,120',rl:-1,ra:.36});else sppFig(g,hk,X+29,Y+31,-1,t*.5,{sit:9,tint:'rgba(60,34,60,.16)',rim:'255,196,120',rl:-1,ra:.3});
  g.fillStyle='#1c1216';g.fillRect(L[0]-4,L[1]-1,9,2);g.fillRect(L[0]-3,L[1]-12,7,2);g.fillStyle='#ffe6a0';g.fillRect(L[0]-2,L[1]-10,5,9);g.fillStyle='#fffbe0';g.fillRect(L[0]-.6,L[1]-8,2,5);g.strokeStyle='#1c1216';g.lineWidth=1;g.beginPath();g.arc(L[0]+.5,L[1]-13,2.6,3.14,6.28);g.stroke();
  const bowl=(x,y,hot)=>{g.fillStyle='#2a1610';g.beginPath();g.ellipse(x,y+.6,6.4,2.8,0,0,6.3);g.fill();g.fillStyle='#9a6238';g.beginPath();g.moveTo(x-6,y);g.quadraticCurveTo(x-4.6,y+6,x,y+6);g.quadraticCurveTo(x+4.6,y+6,x+6,y);g.fill();g.fillStyle='#c88a54';g.fillRect(x-5,y+1,2,2);g.fillStyle='#e0b080';g.beginPath();g.ellipse(x,y,6,2.3,0,0,6.3);g.fill();g.fillStyle='#7a3c1a';g.beginPath();g.ellipse(x,y+.3,4.8,1.6,0,0,6.3);g.fill();g.fillStyle='#d8843c';g.fillRect(x-2,y-.4,2,1);g.fillRect(x+1.4,y+.2,1.6,1);if(hot)sppSteam(g,x-4,y-1,t,5,.24);else sppSteam(g,x,y-2,t*.6,2,.12)};
  bowl(X-28,Y+17,1);if(SPP.m<2){bowl(X-15,Y+17,0)}else{const v=sppE((T-SPP.t1)/1);bowl(X-15+v*41,Y+17-Math.sin(v*3.14)*7,0)}
  const v=g.createRadialGradient(X,86,70,X,80,186);v.addColorStop(0,'rgba(10,6,20,0)');v.addColorStop(1,'rgba(10,6,20,.6)');g.fillStyle=v;g.fillRect(0,0,W,H);g.restore()};
const SPWO={w:206,h:124,s:4.4,top:'6%',dark:.62};

// ---------- the freight map, and what goes over it ----------
// both are drawn at the size of the table; the picture looks at them from further off or nearer
const SPMW=1000,SPMH=640,SPCST=[[160,450],[175,330],[250,290],[370,270],[480,240],[560,255],[650,250],[780,235],[870,250],[950,225],[1040,235],[1110,265],[1180,245],[1270,260],[1330,305],[1440,325],[1560,345],[1680,350],[1745,400],[1765,460],[1730,520],[1650,560],[1590,600],[1540,660],[1545,710],[1640,745],[1760,800],[1870,860],[1885,920],[1800,940],[1700,990],[1640,960],[1560,910],[1480,890],[1430,960],[1470,1010],[1490,1080],[1450,1160],[1380,1180],[1290,1120],[1230,1020],[1160,1030],[1130,1120],[1050,1180],[990,1190],[940,1280],[880,1260],[840,1170],[790,1230],[740,1140],[650,1090],[520,1070],[420,1110],[300,1145],[210,1125],[290,1080],[380,1050],[350,980],[310,930],[290,870],[220,820],[205,720],[240,640],[255,560]].map(([x,y])=>[x*.52-40,y*.52-88]);
const sppAt=(x,y)=>[x*.52-40,y*.52-88];
// where the old engineer wrote TEMPORARY: a district, a market, a road
const SPT={town:sppAt(436,762),fair:sppAt(770,815),r0:sppAt(860,1090),r1:sppAt(1560,560)};
const sppCurve=(g,P,c)=>{g.beginPath();P.forEach((p,i)=>{const n=P[(i+1)%P.length],m=[(p[0]+n[0])/2,(p[1]+n[1])/2];if(!i&&!c)g.moveTo(...p);else if(!i){const l=P[P.length-1];g.moveTo((l[0]+p[0])/2,(l[1]+p[1])/2);g.quadraticCurveTo(p[0],p[1],m[0],m[1])}else if(!c&&i===P.length-1)g.lineTo(...p);else g.quadraticCurveTo(p[0],p[1],m[0],m[1])});if(c)g.closePath()};
const SPROAD=[SPT.r0,sppAt(980,1010),sppAt(1080,1000),sppAt(1190,960),sppAt(1290,880),sppAt(1380,800),sppAt(1450,700),sppAt(1500,620),SPT.r1];
const sppMap=()=>sppPaper('map',SPMW,SPMH,'#dcc692',1910,{rag:3,fx:[250,500,750],fy:[213,426],stain:[[840,70,60,.2],[150,560,46,.24],[470,330,90,.1]],ink(g,W,H,R){
  // the sea, in short strokes that follow the shore
  g.save();for(const[w,a]of[[60,.05],[40,.07],[22,.1]]){g.strokeStyle='rgba(66,108,120,'+a+')';g.lineWidth=w;g.lineJoin='round';sppCurve(g,SPCST,1);g.stroke()}for(const[k,a]of[[1.02,.5],[1.045,.32],[1.075,.18]]){g.strokeStyle='rgba(60,84,92,'+a+')';g.lineWidth=1;const c=[500,290];sppCurve(g,SPCST.map(p=>[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k]),1);g.stroke()}g.restore();
  sppCurve(g,SPCST,1);g.fillStyle='#e6d3a2';g.fill();g.save();g.clip();const n=sppNoise(W,H,1911,46);for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const k=n(x,y);if(k>.55){g.fillStyle='rgba(112,124,62,'+(k-.55)*.55+')';g.fillRect(x,y,2,2)}else if(k<.36){g.fillStyle='rgba(150,96,50,'+(.36-k)*.6+')';g.fillRect(x,y,2,2)}}g.strokeStyle='rgba(90,60,30,.22)';g.lineWidth=7;sppCurve(g,SPCST,1);g.stroke();g.restore();g.strokeStyle='#4a3220';g.lineWidth=2;sppCurve(g,SPCST,1);g.stroke();
  // the Stillwater
  const L=[[950,560],[1060,535],[1180,540],[1290,570],[1320,640],[1290,730],[1200,780],[1090,785],[990,760],[935,690],[930,610]].map(p=>sppAt(...p));sppCurve(g,L,1);g.fillStyle='#a9bcae';g.fill();g.strokeStyle='#4a3220';g.lineWidth=1.6;g.stroke();g.save();g.clip();g.strokeStyle='rgba(60,84,92,.3)';g.lineWidth=1;for(let y=190;y<330;y+=6)for(let x=430;x<660;x+=26){g.beginPath();g.moveTo(x+(y%12?9:0),y);g.quadraticCurveTo(x+6,y-2.4,x+13+(y%12?9:0),y);g.stroke()}g.restore();{const[x,y]=sppAt(1130,650);g.fillStyle='#4a3220';g.beginPath();g.moveTo(x-7,y+6);g.lineTo(x,y-22);g.lineTo(x+7,y+6);g.fill();g.fillStyle='#8a6a44';g.beginPath();g.moveTo(x-7,y+6);g.lineTo(x,y-22);g.lineTo(x+1,y+6);g.fill()}
  const mt=(x,y,s)=>{g.strokeStyle='#5a4028';g.lineWidth=1.3;g.fillStyle='#d6be8a';g.beginPath();g.moveTo(x-s,y);g.lineTo(x-s*.2,y-s*1.2);g.lineTo(x+s*.15,y-s*.8);g.lineTo(x+s*.4,y-s);g.lineTo(x+s*1.1,y);g.fill();g.stroke();g.fillStyle='rgba(80,52,30,.4)';g.beginPath();g.moveTo(x-s*.2,y-s*1.2);g.lineTo(x+s*.15,y-s*.8);g.lineTo(x+s*.2,y-1);g.lineTo(x-s*.1,y-1);g.fill();for(let i=0;i<4;i++){g.strokeStyle='rgba(80,52,30,.5)';g.lineWidth=.8;g.beginPath();g.moveTo(x+s*(.2+i*.18),y-s*(.72-i*.16));g.lineTo(x+s*(.3+i*.2),y-2);g.stroke()}},
   tr=(x,y)=>{g.fillStyle='#7c8450';g.strokeStyle='#4e4a2a';g.lineWidth=.8;g.beginPath();g.arc(x,y-4,3.4,0,6.3);g.fill();g.stroke();g.fillRect(x-.5,y-1,1,3)};
  for(let i=0;i<34;i++){const t=i/33,p=sppAt(360+t*640+Math.sin(i*2.1)*20,335+Math.sin(i*1.3)*34+(t<.3?-20:0));mt(p[0],p[1],8+R()*8)}for(let i=0;i<16;i++){const p=sppAt(1360+R()*170,760+R()*120);mt(p[0],p[1],6+R()*6)}for(let i=0;i<14;i++){const p=sppAt(620+R()*170,600+R()*90);mt(p[0],p[1],7+R()*5)}
  for(let i=0;i<90;i++){const c=[[960,930],[1080,1080],[700,820],[1660,880],[1420,420],[1500,1090]][i%6],p=sppAt(c[0]+R()*130-65,c[1]+R()*90-45);tr(p[0],p[1])}
  // the lines: two rails and the sleepers between them
  const rail=(P,tmp)=>{g.lineCap='butt';sppCurve(g,P);g.strokeStyle=tmp?'rgba(150,56,34,.32)':'rgba(70,40,24,.28)';g.lineWidth=7;g.stroke();g.setLineDash([2,5]);g.strokeStyle=tmp?'#a03c24':'#3c2616';g.lineWidth=6;sppCurve(g,P);g.stroke();g.setLineDash(tmp?[9,5]:[]);g.lineWidth=1.5;sppCurve(g,P);g.stroke();g.setLineDash([])};
  const A=(...a)=>a.map(p=>sppAt(...p));rail(A([310,580],[400,480],[470,300],[620,270],[740,310],[850,380],[930,265],[990,170],[1140,250],[1270,240]));rail(A([850,380],[760,520],[610,635],[640,740],[770,815]));rail(A([1270,240],[1400,370],[1560,470],[1600,510],[1700,440],[1730,350]));rail(A([610,635],[440,640],[310,580]));rail(A([770,815],[800,980],[860,1090]));rail(A([1330,850],[1500,850],[1720,850]));rail(A([1510,1115],[1440,990],[1330,850]));
  rail(SPROAD,1);
  const dot=(x,y,n,dx,dy,a)=>{const p=sppAt(x,y);g.fillStyle='#e6d3a2';g.strokeStyle='#3c2616';g.lineWidth=2;g.beginPath();g.arc(p[0],p[1],5,0,6.3);g.fill();g.stroke();g.fillStyle='#8a2c1c';g.beginPath();g.arc(p[0],p[1],2.2,0,6.3);g.fill();g.font='italic bold 21px Georgia,serif';g.textAlign=a||'left';g.strokeStyle='rgba(230,211,162,.85)';g.lineWidth=4;g.strokeText(n,p[0]+dx,p[1]+dy);g.fillStyle='#38241a';g.fillText(n,p[0]+dx,p[1]+dy)};
  dot(310,580,'Ferrymoor',-4,24,'center');dot(470,295,'Frostbell',-10,-10,'center');dot(610,635,'Hollowhearth',12,16);dot(850,380,'Emberstead',12,16);dot(1000,1030,'Tumbledown',0,30,'center');dot(1600,510,'Saltstair',14,5);dot(1730,350,'Gullhaven',-10,-12,'center');dot(1270,240,'The Escapement',0,-13,'center');dot(1720,850,'Kiteholm',-4,24,'center');dot(730,1025,'Rattlegulch',-8,24,'center');dot(1510,1115,'Sporemoot',-12,18,'right');
  // three times, in the old engineer's red
  const tmp=(x,y,r,s)=>{g.save();g.translate(x,y);g.rotate(r);g.font='bold '+(s||23)+'px Georgia,serif';g.textAlign='center';g.textBaseline='middle';const w=g.measureText('TEMPORARY').width+14;g.fillStyle='rgba(230,211,162,.75)';g.fillRect(-w/2,-16,w,32);g.strokeStyle='#a03420';g.lineWidth=2.4;g.strokeRect(-w/2,-16,w,32);g.fillStyle='#a03420';g.fillText('TEMPORARY',0,1);g.restore()};
  g.setLineDash([6,4]);g.strokeStyle='#a03420';g.lineWidth=1.6;for(const[p,a,b]of[[SPT.town,52,36],[SPT.fair,40,28]]){g.beginPath();g.ellipse(p[0],p[1],a,b,.1,0,6.3);g.stroke()}g.setLineDash([]);tmp(SPT.town[0],SPT.town[1]-2,-.05);tmp(SPT.fair[0],SPT.fair[1]-1,.04);{const p=SPROAD[4];tmp(p[0]-8,p[1]-46,-.62)}
  // the frame, the name, and which way is north
  g.strokeStyle='#4a3220';g.lineWidth=2;g.strokeRect(14,14,W-28,H-28);g.lineWidth=1;g.strokeRect(19,19,W-38,H-38);g.fillStyle='#e6d3a2';g.fillRect(560,560,262,50);g.strokeRect(560,560,262,50);g.fillStyle='#38241a';g.textAlign='center';g.textBaseline='alphabetic';g.font='bold 30px Georgia,serif';g.fillText('FREIGHT LINES',691,596,246);
  g.save();g.translate(905,560);for(let i=0;i<8;i++){g.save();g.rotate(i*.7854);const l=i%2?16:32;g.fillStyle=i%2?'#a48a58':'#4a3220';g.beginPath();g.moveTo(0,-l);g.lineTo(4.6,0);g.lineTo(0,3);g.fill();g.fillStyle='#e6d3a2';g.beginPath();g.moveTo(0,-l);g.lineTo(-4.6,0);g.lineTo(0,3);g.fill();g.strokeStyle='#4a3220';g.lineWidth=.8;g.beginPath();g.moveTo(0,-l);g.lineTo(4.6,0);g.lineTo(0,3);g.lineTo(-4.6,0);g.closePath();g.stroke();g.restore()}g.beginPath();g.arc(0,0,20,0,6.3);g.stroke();g.fillStyle='#38241a';g.font='bold 14px Georgia,serif';g.fillText('N',0,-38);g.restore()}});
// the survey: waxed linen, thin enough to see the map through. Somebody counted every door
const sppSurv=()=>sppCv('surv',SPMW,SPMH,(g,W,H)=>{const R=rng(1912),n=sppNoise(W,H,1913,30);g.fillStyle='rgba(206,220,206,.34)';g.fillRect(6,6,W-12,H-12);for(let y=6;y<H-6;y+=3){g.fillStyle='rgba(255,255,250,'+(.03+.05*n(20,y))+')';g.fillRect(6,y,W-12,1)}for(let x=6;x<W-6;x+=3){g.fillStyle='rgba(70,90,80,'+(.02+.04*n(x,20))+')';g.fillRect(x,6,1,H-12)}
  g.strokeStyle='rgba(60,84,76,.5)';g.lineWidth=1;g.strokeRect(12,12,W-24,H-24);for(const x of[250,500,750]){g.fillStyle='rgba(255,255,250,.24)';g.fillRect(x+2,6,2,H-12);g.fillStyle='rgba(40,60,54,.2)';g.fillRect(x,6,2,H-12)}
  const I='#173c40',ln=(p,w,c)=>{g.strokeStyle=c||I;g.lineWidth=w||1;g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.stroke()},hs=(x,y,w,h,r)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='rgba(23,60,64,.16)';g.fillRect(-w/2+1,-h/2+1.4,w,h);g.fillStyle='rgba(236,240,222,.8)';g.fillRect(-w/2,-h/2,w,h);g.strokeStyle=I;g.lineWidth=.9;g.strokeRect(-w/2,-h/2,w,h);g.beginPath();g.moveTo(-w/2,0);g.lineTo(w/2,0);g.stroke();g.fillStyle=I;g.fillRect(-1,h/2-2.4,2,2.4);g.restore()};
  // the district: terraces round a hill, stairs between them, and what each one stands on
  {const[X,Y]=SPT.town;for(let k=0;k<5;k++){const a=30+k*17,b=17+k*12;g.setLineDash([]);g.strokeStyle='rgba(23,60,64,.55)';g.lineWidth=3.4;g.beginPath();g.ellipse(X,Y,a,b,.12,k===4?.3:0,k===4?5.6:6.3);g.stroke();g.strokeStyle='rgba(236,240,222,.9)';g.lineWidth=2;g.stroke();const N=9+k*6;for(let i=0;i<N;i++){const q=i/N*6.283+k*.3;if(k===4&&(q%6.283>5.5||q%6.283<.4))continue;if((i+k)%5===4)continue;const x=X+Math.cos(q)*(a+7.4),y=Y+Math.sin(q)*(b+6.2);hs(x,y,6.4+R()*2.4,5+R()*1.6,q+1.57+.12)}}for(const q of[.5,2.1,3.9,5.2]){for(let i=0;i<26;i++){const a=30+i*2.7,b=17+i*1.92,x=X+Math.cos(q)*a,y=Y+Math.sin(q)*b;ln([[x-2.4*Math.sin(q)-1,y+2.4*Math.cos(q)],[x+2.4*Math.sin(q)+1,y-2.4*Math.cos(q)]],.8)}}g.fillStyle='rgba(236,240,222,.85)';g.beginPath();g.ellipse(X,Y,17,10,.1,0,6.3);g.fill();ln([[X-9,Y+4],[X-9,Y-5],[X+7,Y-5],[X+7,Y+4],[X-9,Y+4]],1.1);ln([[X-1,Y-5],[X-1,Y-13],[X+3,Y-13],[X+3,Y-5]],1.1);
   // the props under it, inked in red where the first ones were
   for(let i=0;i<9;i++){const q=.35+i*.3,x=X+Math.cos(q)*112,y=Y+Math.sin(q)*78;ln([[x,y],[x-Math.cos(q)*8,y+13]],1.3,'#a03420');ln([[x-5,y+13],[x+3,y+13]],1.3,'#a03420')}}
  // the market: rows of stalls on one great deck, and carts waiting to get in
  {const[X,Y]=SPT.fair;g.save();g.translate(X,Y);g.rotate(-.07);g.fillStyle='rgba(236,240,222,.72)';g.fillRect(-62,-42,124,84);ln([[-62,-42],[62,-42],[62,42],[-62,42],[-62,-42]],1.6);for(let j=0;j<5;j++)for(let i=0;i<9;i++){if(j===2&&i>2&&i<6)continue;const x=-53+i*13,y=-34+j*16.6;g.fillStyle=(i+j)%3?'rgba(23,60,64,.14)':'rgba(160,52,32,.18)';g.fillRect(x-4.6,y-4,9.4,8);ln([[x-4.6,y-4],[x+4.8,y-4],[x+4.8,y+4],[x-4.6,y+4],[x-4.6,y-4]],.8);for(let k=1;k<4;k++)ln([[x-4.6+k*2.35,y-4],[x-4.6+k*2.35,y+4]],.5)}g.strokeStyle=I;g.lineWidth=1.2;g.beginPath();g.arc(0,-1,8,0,6.3);g.stroke();g.beginPath();g.arc(0,-1,4,0,6.3);g.stroke();for(let i=0;i<7;i++){const x=70+i*11,y=8+Math.sin(i)*3;ln([[x-3.4,y-2.4],[x+3.4,y-2.4],[x+3.4,y+2.4],[x-3.4,y+2.4],[x-3.4,y-2.4]],.8);g.beginPath();g.arc(x-2,y+3.4,1.2,0,6.3);g.arc(x+2,y+3.4,1.2,0,6.3);g.stroke()}for(let i=0;i<8;i++){const x=-56+i*16;ln([[x,42],[x,54]],1.3,'#a03420');ln([[x-3.4,54],[x+3.4,54]],1.3,'#a03420')}g.restore()}
  // the road: a post for every mile, and a house wherever anybody got tired
  {const P=[];for(let i=0;i<SPROAD.length-1;i++)for(let k=0;k<14;k++){const u=k/14,a=SPROAD[i],b=SPROAD[i+1];P.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u])}for(let j=0;j<3;j++)for(let i=1;i<P.length-1;i++)P[i]=[(P[i-1][0]+P[i][0]*2+P[i+1][0])/4,(P[i-1][1]+P[i][1]*2+P[i+1][1])/4];ln(P,6,'rgba(23,60,64,.6)');ln(P,4,'rgba(236,240,222,.95)');P.forEach((p,i)=>{const q=P[Math.min(P.length-1,i+1)],a=Math.atan2(q[1]-p[1],q[0]-p[0])+1.57,c=Math.cos(a),s=Math.sin(a);ln([[p[0]+c*3,p[1]+s*3],[p[0]+c*(i%10?6:11),p[1]+s*(i%10?6:11)]],i%10?.8:1.6);if((i*7)%5<2){const d=11+R()*5,e=i%2?1:-1;hs(p[0]+c*d*e,p[1]+s*d*e,6,4.6,a)}if(i%9===4){ln([[p[0]-c*3,p[1]-s*3],[p[0]-c*12,p[1]-s*12+5]],1.3,'#a03420')}})}
  g.fillStyle=I;g.font='italic 13px Georgia,serif';g.textAlign='right';g.fillText('Counted on foot. O.',W-26,H-24)});
// SPP.v: [x, y, how near]; SPP.w: where it is going. SPP.m: 0 the map unrolls · 1 the survey goes over it
const sppMapQ=(R,t,g)=>{const W=300,H=168,s=T-SPP.t0,v=SPP.v,w=SPP.w;for(let i=0;i<3;i++)v[i]+=(w[i]-v[i])*.13;g.drawImage(sppCv('mapbg',W,H,(g,W,H)=>{sppWood(g,0,0,W,H,34,'#553520',1914);sppGlow(g,40,16,190,'255,176,92',.3)}),0,0);
  const z=v[2],X=W/2-v[0]*z,Y=H/2-v[1]*z,u=SPP.m?1:sppE(s/1.9),mw=SPMW*z,mh=SPMH*z;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const roll=(x,y,h,r)=>{const q=g.createLinearGradient(x-r,0,x+r,0);q.addColorStop(0,'#8a7244');q.addColorStop(.35,'#f2e2b4');q.addColorStop(.7,'#c4aa70');q.addColorStop(1,'#5e4826');g.fillStyle='rgba(8,4,3,.45)';g.fillRect(x-r+3,y+3,r*2+2,h+3);g.fillStyle=q;g.fillRect(x-r,y-2,r*2,h+4);g.strokeStyle='#5e4826';g.lineWidth=.8;for(const Q of[y-2,y+h+2]){g.fillStyle='#d8c088';g.beginPath();g.ellipse(x,Q,r,r*.4,0,0,6.3);g.fill();g.stroke();g.beginPath();g.ellipse(x,Q,r*.5,r*.2,0,0,6.3);g.stroke()}};
  g.fillStyle='rgba(8,4,3,.5)';g.fillRect(X+4,Y+5,mw*u,mh);if(u>0)g.drawImage(sppMap(),0,0,SPMW*u,SPMH,X,Y,mw*u,mh);if(u<.995)roll(X+mw*u,Y,mh,4+7*(1-u));
  if(SPP.m){const k=sppE((T-SPP.t1)/1.7),a=(1-k);g.save();g.translate(X+a*W*.95,Y-a*H*.5);g.rotate(a*.16);g.globalAlpha=.96;g.fillStyle='rgba(8,10,8,'+(.1+.24*a)+')';g.fillRect(2+a*12,3+a*14,mw,mh);g.drawImage(sppSurv(),0,0,mw,mh);g.restore();if(a>.02){const hx=X+a*W*.95+mw*.86,hy=Y-a*H*.5+mh*.8;sppPalm(g,hx,hy,.62,SPSKIN,SPCUF.or,.1,-.3)}}
  // what keeps the corners down, while they are in sight: a mug, a stone, somebody's compass
  if(u>.9&&z<.5){const e=Math.min(1,(u-.9)*10);g.globalAlpha=e;const mg=(x,y)=>{sppShade(g,x+4,y+5,15,.5,.7);g.fillStyle='#6e4a2a';g.beginPath();g.arc(x,y,9,0,6.3);g.fill();g.fillStyle='#a8743e';g.beginPath();g.arc(x-.6,y-.6,8,0,6.3);g.fill();g.fillStyle='#3a1c0c';g.beginPath();g.arc(x,y,6.2,0,6.3);g.fill();g.fillStyle='#8a4e1e';g.beginPath();g.arc(x+.4,y+.6,5.2,0,6.3);g.fill();g.fillStyle='rgba(255,226,170,.6)';g.fillRect(x-3,y-2,3,1);g.strokeStyle='#8a5c30';g.lineWidth=2.4;g.beginPath();g.arc(x+10,y+2,4,-1.5,1.8);g.stroke()},cp=(x,y)=>{sppShade(g,x+3,y+4,12,.5,.7);g.fillStyle='#7c5a22';g.beginPath();g.arc(x,y,7.4,0,6.3);g.fill();g.fillStyle='#e8c474';g.beginPath();g.arc(x-.5,y-.5,6.4,0,6.3);g.fill();g.fillStyle='#f2ead0';g.beginPath();g.arc(x,y,4.8,0,6.3);g.fill();g.save();g.translate(x,y);g.rotate(.5+Math.sin(t*1.7)*.05);g.fillStyle='#a02c1c';g.fillRect(-.6,-4,1.2,4);g.fillStyle='#26303c';g.fillRect(-.6,0,1.2,4);g.restore()};mg(X+mw-10,Y+10);cp(X+mw-9,Y+mh-9);g.fillStyle='#4e4a50';g.beginPath();g.ellipse(X+10,Y+mh-8,8,6,.3,0,6.3);g.fill();g.fillStyle='#8a868c';g.beginPath();g.ellipse(X+9,Y+mh-9.4,6,3.8,.3,0,6.3);g.fill();g.globalAlpha=1}
  sppGlow(g,60,20,170,'255,184,100',.08+.02*Math.sin(t*3.7));const q=g.createRadialGradient(W/2,H/2,80,W/2,H/2,190);q.addColorStop(0,'rgba(10,5,4,0)');q.addColorStop(1,'rgba(10,5,4,.66)');g.fillStyle=q;g.fillRect(0,0,W,H)};
const SPV={all:[500,322,.244],town:[SPT.town[0]+10,SPT.town[1]+8,.84],fair:[SPT.fair[0]+14,SPT.fair[1]+4,1.12],road:[(SPT.r0[0]+SPT.r1[0])/2+4,(SPT.r0[1]+SPT.r1[1])/2,.52]};
// drawn at twice the grain of the others: there are names on it to read
const sppMapP=(R,t,g)=>{g.save();g.scale(2,2);sppMapQ(R,t,g);g.restore()};
const SPMO={w:600,h:336,s:1.8,top:'6%',dark:.6};

// ---------- the page, and the bowls ----------
// SPP.m: 0 the page is up, and his hand shakes · 1 she takes the page · 2 it is face down · 3 his hand is round the cold bowl · 4 hers is in front of him
const sppPageP=(R,t,g)=>{const W=276,H=156,s=T-SPP.t1,m=SPP.m;g.drawImage(sppCv('pagebg',W,H,(g,W,H)=>{sppWood(g,0,0,W,H,31,'#5e3c22',1916);sppGlow(g,138,-10,210,'255,180,96',.42);const R=rng(1917);for(const[x,y,r]of[[40,30,13],[232,128,15]]){g.strokeStyle='rgba(30,12,4,.2)';g.lineWidth=2;g.beginPath();g.arc(x,y,r,R()*3,3+R()*3);g.stroke()}for(let i=0;i<14;i++){g.fillStyle='#c89a5a';g.fillRect(150+R()*90,96+R()*44,1+R()*2,1)}}),0,0);
  const page=sppPaper('page',84,108,'#ddcfac',1918,{fx:[42],fy:[54],stain:[[66,88,20,.18]],ink(g,w,h){g.fillStyle='#3a3040';g.font='bold 9px Georgia,serif';g.textAlign='center';g.fillText('SALTSTAIR',42,13);g.font='bold 7px Georgia,serif';g.fillText('First witness, age 9',42,22);g.fillRect(14,25,56,.8);const R=rng(1919);for(let y=33;y<92;y+=6.4){let x=9;while(x<72){const L=3+R()*10;g.strokeStyle='rgba(58,48,64,.82)';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);for(let k=0;k<L;k+=1.6)g.lineTo(x+k,y-1.6+R()*2.4-(R()<.2?1.8:0));g.stroke();x+=L+3}}g.strokeStyle='#3a3040';g.lineWidth=1.2;g.beginPath();g.moveTo(40,98);g.quadraticCurveTo(46,92,50,98);g.quadraticCurveTo(56,103,62,96);g.quadraticCurveTo(68,92,74,98);g.stroke()}}),back=sppPaper('pageb',84,108,'#d2c4a2',1920,{fx:[42],fy:[54],stain:[[20,88,20,.16]]});
  const f=m===0?0:m===1?sppE((s-.5)/1.3):1,sq=Math.cos(f*3.1416),im=sq>0?page:back,px=58,py=76;g.save();g.translate(px,py);g.rotate(-.07);g.fillStyle='rgba(8,4,3,'+(.45-.2*Math.sin(f*3.14))+')';g.fillRect(-42*Math.abs(sq)+3+Math.sin(f*3.14)*8,-54+4+Math.sin(f*3.14)*9,84*Math.abs(sq)+1,108);g.translate(0,-Math.sin(f*3.14)*8);g.scale(Math.max(.03,Math.abs(sq)),1);g.drawImage(im,-42,-54);if(f>0&&f<1){g.fillStyle='rgba(0,0,0,'+.35*Math.sin(f*3.14)+')';g.fillRect(-42,-54,84,108)}g.restore();
  const bowl=(x,y,hot,full)=>{sppShade(g,x+7,y+12,44,.6,.62);const q=g.createLinearGradient(x-32,y-10,x+32,y+16);q.addColorStop(0,'#d69a62');q.addColorStop(.5,'#9c6236');q.addColorStop(1,'#4e2a14');g.fillStyle=q;g.beginPath();g.ellipse(x,y+3,33,24,0,0,6.3);g.fill();g.fillStyle='#e6b484';g.beginPath();g.ellipse(x,y,32,22,0,0,6.3);g.fill();g.fillStyle='#7c4a26';g.beginPath();g.ellipse(x,y+.6,29,19.4,0,0,6.3);g.fill();const e=g.createRadialGradient(x-9,y-4,2,x,y+2,28);e.addColorStop(0,hot?'#c8702c':'#9a5a2c');e.addColorStop(1,hot?'#6e2e10':'#542a14');g.fillStyle=e;g.beginPath();g.ellipse(x,y+3,26,16,0,0,6.3);g.fill();const R=rng(31+hot);for(let i=0;i<13;i++){const a=R()*6.3,d=Math.sqrt(R())*.8,X=x+Math.cos(a)*25*d,Y=y+3+Math.sin(a)*14*d,c=['#e08a34','#d8c088','#7c9a44','#a84a24'][i%4];g.fillStyle='rgba(30,10,4,.4)';g.beginPath();g.ellipse(X+.8,Y+1,3.4,2.3,a,0,6.3);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(X,Y,3.2,2.1,a,0,6.3);g.fill();g.fillStyle='rgba(255,240,200,.5)';g.fillRect(X-1.4,Y-1.2,1.6,1)}if(hot)for(let i=0;i<5;i++){g.fillStyle='rgba(255,214,150,.4)';g.beginPath();g.ellipse(x-12+i*6,y+1+(i*5)%9,2.2,1.2,0,0,6.3);g.fill()}else{g.strokeStyle='rgba(232,206,160,.4)';g.lineWidth=1;g.beginPath();g.ellipse(x,y+3,20,11,0,2.8,5.4);g.stroke()}g.strokeStyle='rgba(255,226,184,.7)';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,31,21,0,3.3,4.9);g.stroke()};
  // his bowl and hers. The colder one started out his
  const k=m<4?0:sppE((s-.5)/1.5),A=[158,98],B=[218,44],cold=[A[0]+(B[0]-A[0])*k-Math.sin(k*3.14)*26,A[1]+(B[1]-A[1])*k-Math.sin(k*3.14)*4],hot=[B[0]+(A[0]-B[0])*k+Math.sin(k*3.14)*24,B[1]+(A[1]-B[1])*k+Math.sin(k*3.14)*8],L=[[cold,0],[hot,1]].sort((a,b)=>a[0][1]-b[0][1]);
  for(const[p,h]of L)bowl(p[0],p[1],h);sppSteam(g,hot[0]-4,hot[1]-6,t,9,.36);
  const spoon=(x,y,r)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='rgba(8,4,3,.35)';g.fillRect(-2,4,54,4);g.strokeStyle='#3c4048';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(6,0);g.lineTo(54,0);g.stroke();g.strokeStyle='#b6bcc6';g.lineWidth=2.2;g.beginPath();g.moveTo(6,-.6);g.lineTo(54,-.6);g.stroke();g.fillStyle='#3c4048';g.beginPath();g.ellipse(-3,0,11,7,0,0,6.3);g.fill();g.fillStyle='#8e96a2';g.beginPath();g.ellipse(-3,-.6,9.6,5.8,0,0,6.3);g.fill();g.fillStyle='#c8ced8';g.beginPath();g.ellipse(-4,-2,6,2.6,0,0,6.3);g.fill();g.restore()};
  if(m<3){const j=m===0?1:m===1?.7:.35,dx=(Math.sin(t*31)*1.3+Math.sin(t*47)*.8)*j,dy=(Math.sin(t*37+1)*1.1)*j,x=184+dx,y=92+dy;spoon(x,y,.62);if(SPP.clink>0){SPP.clink-=.09;g.strokeStyle='rgba(255,244,214,'+SPP.clink+')';g.lineWidth=1;for(let i=0;i<4;i++){const a=-2.4+i*.5;g.beginPath();g.moveTo(182+Math.cos(a)*9,88+Math.sin(a)*8);g.lineTo(182+Math.cos(a)*14,88+Math.sin(a)*12);g.stroke()}}sppHand(g,x+28,y+16,.86,SPSKIN,SPCUF.hero);sppFing(g,x+28,y+16,.86,SPSKIN)}
  else{spoon(212,120,.2);const o=m===3?sppE(s/.7):1-sppE((s-.1)/.5)+sppE((s-2)/.6),X=A[0]+34+(1-o)*60,Y=A[1]+10+(1-o)*46;sppPalm(g,X,Y,.8,SPSKIN,SPCUF.hero,.66,.5)}
  // her hand: for the page, and then for the bowls
  if(m===1){const o=s<.5?sppE(s/.5):s<1.8?1:1-sppE((s-1.8)/.6);sppPalm(g,px+38*Math.max(-.2,sq)+8+(1-o)*20,py-20-(1-o)*96,.72,SPNEL,SPCUF.nell,.5,-.8)}
  if(m===4&&s<2.6){const o=s<.5?sppE(s/.5):s<2?1:1-sppE((s-2)/.6);sppPalm(g,hot[0]+30+(1-o)*30,hot[1]-6-(1-o)*70,.72,SPNEL,SPCUF.nell,.6,-.8);sppPalm(g,cold[0]-30-(1-o)*20,cold[1]-8-(1-o)*80,-.72,SPNEL,SPCUF.nell,.6,-1)}
  sppGlow(g,138,0,170,'255,190,110',.07+.025*Math.sin(t*3.3));const v=g.createRadialGradient(140,74,86,138,76,190);v.addColorStop(0,'rgba(10,5,4,0)');v.addColorStop(1,'rgba(10,5,4,.7)');g.fillStyle=v;g.fillRect(0,0,W,H)};
const SPBO={w:276,h:156,s:3.6,top:'7%',dark:.6};

// ================= the things =================
{const t0=p3Textures;p3Textures=function(){t0();
  // one of Nell's cupboard doors, with a wood painted on it, and the rota chalked over the wood
  const door=(n,seed,on)=>b3Tex(n,b3Paint(52,68,seed,({g,F,R})=>{F(0,0,52,68,'#6a4a2e');for(let i=0;i<9;i++)F(0,i*8,52,1,i%2?'#5e4028':'#74543a');F(3,3,46,62,'#5a6a4e');for(let y=3;y<65;y++){g.fillStyle='rgba(30,44,40,'+(.05+y/170)+')';g.fillRect(3,y,46,1)}for(let i=0;i<9;i++){const x=5+i*5+R()*3,h=26+R()*24;F(x,62-h,2+R()*1.6,h,b3C('#4a3a2a',.8+R()*.5));for(let k=0;k<5;k++){g.fillStyle=b3C(['#3e5a3a','#56703e','#2e463a'][k%3],.8+R()*.4);g.beginPath();g.ellipse(x+1,62-h+k*6,6-k*.4,4,0,0,6.3);g.fill()}}for(let i=0;i<120;i++)F(3+R()*46,3+R()*62,1,1,R()<.5?'rgba(220,220,190,.12)':'rgba(20,20,16,.16)');
    if(on){F(7,8,38,50,'rgba(34,40,38,.62)');g.fillStyle='rgba(238,236,224,.9)';F(16,11,20,1.6,'rgba(238,236,224,.9)');for(let j=0;j<8;j++){for(const x of[10,28])for(let k=0,a=x;k<3;k++){const w=2+R()*4;if(a+w>x+14)break;F(a,17+j*4.8,w,1,'rgba(236,234,222,'+(.6+R()*.3)+')');a+=w+1.6}F(42,16.6+j*4.8,1.6,1.8,j<6?'rgba(236,234,222,.85)':'rgba(236,234,222,.2)')}}else{g.fillStyle='rgba(226,226,214,.22)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(16+R()*20,16+R()*36,12,5,R(),0,6.3);g.fill()}for(const[y,w]of[[22,26],[31,20],[44,30]])F(26-w/2,y,w,1.6,'rgba(238,236,224,.85)')}
    F(0,0,52,3,'#8a6440');F(0,65,52,3,'#4a3220');F(0,0,3,68,'#7c5838');F(49,0,3,68,'#523824');F(43,34,3,4,'#c8a050')}));
  door('spp_rota',1930,1);door('spp_wiped',1931,0);
  // the face of the town clock, without the painted hands
  b3Tex('spp_face',b3Paint(32,32,1932,({g,R})=>{g.fillStyle='#3a2a1a';g.fillRect(0,0,32,32);const C=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(16,16,r,0,6.3);g.fill()};C(15.4,'#7a5a22');C(14.8,'#d0a84a');C(12.8,'#5a4326');C(12.4,'#f0e4c4');for(let i=0;i<60;i++){g.fillStyle='rgba(120,90,50,.12)';const a=R()*6.3,d=R()*12;g.fillRect(16+Math.cos(a)*d,16+Math.sin(a)*d,1,1)}for(let i=0;i<12;i++){const a=i*.5236;g.fillStyle='#4a3a22';g.save();g.translate(16+Math.cos(a)*10.6,16+Math.sin(a)*10.6);g.rotate(a);g.fillRect(i%3?-1:-1.8,-.6,i%3?2:3.4,1.2);g.restore()}}),1);
  b3Tex('spp_map',b3Paint(128,80,1933,({g,F,R})=>{F(0,0,128,80,'#d8c48e');g.fillStyle='#e8d6a4';g.beginPath();SPCST.forEach((p,i)=>i?g.lineTo(p[0]*.128,p[1]*.125):g.moveTo(p[0]*.128,p[1]*.125));g.fill();g.strokeStyle='#5a4028';g.lineWidth=1;g.stroke();g.fillStyle='#9cb0a4';g.beginPath();g.ellipse(69,31,13,8,0,0,6.3);g.fill();g.strokeStyle='#5a4028';g.beginPath();g.moveTo(26,27);g.lineTo(48,33);g.lineTo(64,14);g.lineTo(104,22);g.moveTo(48,33);g.lineTo(52,55);g.stroke();g.strokeStyle='#a03c24';g.beginPath();g.moveTo(52,58);g.lineTo(80,46);g.lineTo(98,26);g.stroke();for(let i=0;i<140;i++)F(R()*128,R()*80,1,1,'rgba(110,80,40,.16)');F(0,40,128,1,'rgba(90,64,36,.3)');F(64,0,1,80,'rgba(90,64,36,.3)')}));
  b3Tex('spp_surv',b3Paint(128,80,1934,({g,F,R})=>{F(0,0,128,80,'#c9d0ba');g.fillStyle='#d8d6b4';g.beginPath();SPCST.forEach((p,i)=>i?g.lineTo(p[0]*.128,p[1]*.125):g.moveTo(p[0]*.128,p[1]*.125));g.fill();g.strokeStyle='#8a8468';g.lineWidth=1;g.stroke();g.fillStyle='#a4b6a8';g.beginPath();g.ellipse(69,31,13,8,0,0,6.3);g.fill();const I='#24484c';for(let k=1;k<4;k++){g.strokeStyle=I;g.lineWidth=.7;g.setLineDash([1,1]);g.beginPath();g.ellipse(24,38,k*4.4,k*3.2,0,0,6.3);g.stroke()}g.setLineDash([]);F(39,38,14,10,'#e8ead6');g.strokeRect(39,38,14,10);for(let i=0;i<9;i++)F(40+i%3*4,39+(i/3|0)*3,3,1.6,I);g.strokeStyle=I;g.lineWidth=1.4;g.beginPath();g.moveTo(52,58);g.lineTo(80,46);g.lineTo(98,26);g.stroke();for(let i=0;i<100;i++)F(R()*128,R()*80,1,1,'rgba(60,80,70,.14)')}));
  b3Tex('spp_stew',b3Paint(16,16,1935,({F,R})=>{F(0,0,16,16,'#8a4620');for(let i=0;i<26;i++)F(R()*15,R()*15,2,1.4,['#d8843c','#d8c088','#7c9a44','#a05428'][i%4])}),1)}}
Object.assign(B3MAT,{spp_rota:6,spp_wiped:6,spp_face:6,spp_map:6,spp_surv:6,spp_stew:6});
const sppBowl=(M,x,z,h)=>{p3Drum(M,'wood',null,x,z,2.6,5,h,h+3.4);b3OctLid(M,'woodL',x,z,5,h+3.4);b3OctLid(M,'spp_stew',x,z,4,h+3.7)};
ktMore({
 sppdoor:{n:'A cupboard door',g:'Stores',vs:2,f(M,{x,z,v}){const c=z-7;M.ref=[x,16,c-3];const q=(t,a,b,s)=>p3Q(M,t,[x+s*13,0,a],[x-s*13,0,a],[x-s*13,35,b],[x+s*13,35,b],{ref:[x,16,c-(s>0?-20:20)]});
   p3Q(M,v?'spp_wiped':'spp_rota',[x-13,1,c+5],[x+13,1,c+5],[x+13,36,c-1],[x-13,36,c-1],{ref:[x,18,c-20]});q('planks',c+3.4,c-2.6,1);for(const s of[-1,1]){p3Beam(M,'woodL',[x+s*13,1,c+4.2],[x+s*13,36,c-1.8],2);p3Beam(M,'wood',[x+s*9,26,c-1.6],[x+s*9,0,c-10],1.8)}p3Beam(M,'woodL',[x-14,36,c-1.8],[x+14,36,c-1.8],2);kbx(M,'p_bone',x+10,c+6,3,1.4,0,1)}},
 spppump:{n:'A pump',g:'Stores',big:1,f(M,{x,z}){const c=z-9;M.ref=[x,14,c-14];b3Walls(M,'planks',x-15,x+7,2,10,c-1,c+9);kbx(M,'p_water',x-4,c+4,20,8,6,8.2);for(const a of[-12,4])kbx(M,'wood',x+a,c+4,2,12,0,10.6,{top:'woodL'});
   kbx(M,'stoneD',x+11,c-2,11,10,0,3);p3Drum(M,'p_iron',null,x+11,c-2,3.6,3,3,24);p3Drum(M,'k_copper','p_iron',x+11,c-2,4.2,4.2,23,26);for(const h of[8,16])p3Drum(M,'k_copper',null,x+11,c-2,4.2,4.2,h,h+1.6);p3Beam(M,'k_copper',[x+9,20,c-1],[x+2,19,c+2],2.6);p3Beam(M,'k_copper',[x+2,19.6,c+2],[x+1.6,15,c+2.4],2.6);kbx(M,'p_bone',x+11,c+2.2,6,.8,10,14);
   M.vx=[[x+4,40,c-3],[x+28,6,c]];M.dyn=D=>{D.ref=[x,14,c-14];const a=.35+.5*Math.sin(SPP.work?T*4.4:1);p3Beam(D,'p_iron',[x+8,27,c-2],[x+12+Math.cos(a)*13,27+Math.sin(a)*8,c-2],1.8);kbx(D,'wood',x+12+Math.cos(a)*13,c-2,4,2.4,26+Math.sin(a)*8,28.4+Math.sin(a)*8);kbx(D,'p_iron',x+11,c-2,1.4,1.4,25,29-Math.sin(a)*2)}}},
 spptub:{n:'A half-barrel',g:'Stores',f(M,{x,z}){const c=z-9;M.ref=[x,8,c-10];p3Drum(M,'planks',null,x,c,8.6,10,0,10);for(const h of[2,7])p3Drum(M,'p_iron',null,x,c,9.6+h*.12,9.8+h*.12,h,h+1.2);b3OctLid(M,'woodL',x,c,10,10);b3OctLid(M,'p_water',x,c,8.4,10.4)}},
 sppbuck:{n:'A bucket',g:'Stores',vs:2,f(M,{x,z,v}){const c=z-5,h=9;p3Drum(M,'planks',null,x,c,2.8,3.8,h,h+6.4);p3Drum(M,'p_iron',null,x,c,3.5,3.7,h+3.6,h+4.6);b3OctLid(M,v?'soot':'p_water',x,c,3.6,h+6);p3Beam(M,'p_iron',[x-3.6,h+6.4,c],[x,h+10,c],.8);p3Beam(M,'p_iron',[x+3.6,h+6.4,c],[x,h+10,c],.8)}},
 spprim:{n:'Two bowls of stew',g:'Stores',f(M,{x,z}){const c=z-5;sppBowl(M,x-6,c,12.4);sppBowl(M,x+6,c+.6,12.4)}},
 // two of the inn's tables, pushed together, and not quite the same height
 spptable:{n:'Two tables',g:'Indoors',big:1,vs:3,f(M,{x,z,v}){const c=z-13,T2=(a,b,h,t)=>{kbx(M,'planks',(a+b)/2,c,b-a,27,h-2,h,{top:t});for(const s of[a+3,b-3])for(const e of[-1,1])p3Post(M,'wood',s,c+e*10,2.4,0,h-2);kbx(M,'wood',(a+b)/2,c+11,b-a-6,1.4,5,6.4)};M.ref=[x,10,c-20];T2(x-35,x-.3,15,'woodL');T2(x+.3,x+35,15.6,'woodL');
   const q=(t,a,b,d,e,h)=>p3Q(M,t,[x+a,h,c+e],[x+b,h,c+e],[x+b,h,c+d],[x+a,h,c+d],{ref:[x,0,c],ol:false});if(v<2)p3LogX(M,'p_bone','p_bone',x-24,x+6,17,c-6,1.8);if(v){q(v>1?'spp_surv':'spp_map',-27,21,-11,9,16.2);if(v>1)p3Beam(M,'canvas',[x-29,17,c-9],[x-29,17,c+8],2.6)}
   kcandle(M,x+28,c-8,15.6);if(v>1){sppBowl(M,x+29,c+7,15.8);sppBowl(M,x+17,c+10,15.8)}p3Drum(M,'k_copper',null,x-31,c+7,1.8,2.2,15,18.4)}}});
Object.assign(DFOOT,{sppdoor:[26,14,36],spppump:[36,18,30],spptub:[20,20,11],sppbuck:[8,8,18],spptable:[72,28,22]});

// ---------- the clock runs again, wherever it can be seen ----------
{const f=P3KIND.clocktower;P3KIND.clocktower=function(M,o){f.apply(this,arguments);const{x,z}=o,zc=z-14,F=zc+14.4,y=57;b3Box(M,'wood',x-8.6,x+8.6,y-8.6,y+8.6,zc+8,F,{ref:[x,y,zc]});for(const s of[-1,1])p3Beam(M,'p_iron',[x+s*6,y-8.4,zc+10],[x+s*6,49,zc+10],1.4);M.vx=[...(M.vx||[]),[x-9,y+9,F+2],[x+9,y-9,F]];const d0=M.dyn;M.dyn=D=>{d0&&d0(D);D.ref=M.ref||[x,57,zc];D.ref=[x,57,zc];const on=flags&&flags.reset,m=on?minuteOf()%720+(clock%100)/100:715,H=(a,l,w,e)=>p3Beam(D,'soot',[x-Math.sin(a)*.8,y-Math.cos(a)*.8,F+e],[x+Math.sin(a)*l,y+Math.cos(a)*l,F+e],w,{ol:false});
   p3Q(D,'spp_face',[x-8,y-8,F+.4],[x+8,y-8,F+.4],[x+8,y+8,F+.4],[x-8,y+8,F+.4],{ref:[x,y,zc],ol:false,sh:on?1.5:1});H(m/720*6.283,3.4,1.5,.8);H((on?m%60:55)/60*6.283,5.6,1.1,1.2)}}}
{const f=P3KIND.ckmodel;P3KIND.ckmodel=function(M,o){if(!o.v)return f.apply(this,arguments);const b=p3Beam;
   // the hands were built where they stopped: from now on they are built where they are
   try{p3Beam=function(m,t,a,c,w){if(t==='p_iron'&&a[1]>86&&a[1]<88)return;return b.apply(this,arguments)};f.apply(this,arguments)}finally{p3Beam=b}
   const d=M.dyn,{x,z}=o,c=z-12;M.dyn=D=>{const h=flags.hour_taken;flags.hour_taken=0;try{d(D)}finally{flags.hour_taken=h}const m=minuteOf()%720+(clock%100)/100,H=(a,l,w,y)=>b(D,'p_iron',[x-Math.sin(a)*4,y,c+Math.cos(a)*4],[x+Math.sin(a)*l,y,c-Math.cos(a)*l],w);H(m/720*6.283,20,3.4,86.4);H((m%60)/60*6.283,31,2.4,87.4);// and the small one, that goes round while you look
    const s=Math.floor(T*2)/2/30*3.1416;H(s,34,.9,88)}}}
{const M=MAPS.clockroom,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);if(!flags)return;const p=props.find(q=>q.kind==='ckmodel');if(p&&flags.reset)rwLook(p,1);if(state!=='title'&&sppHome()&&!flags.reset)later(.7,sppSeat)}}

// ================= who is where =================
// every one of these answers for himself, by the hour: [x, y, which way], or nothing
const sppH=()=>sppDay()/60,sppGap=()=>!flags.reset,SPWIN=[19*60,20*60+15];
const sppWin=()=>flags.reset&&!flags.mark&&sppDay()>=SPWIN[0]&&sppDay()<SPWIN[1];
const sppNear7=()=>flags.reset&&!flags.mark&&sppDay()>=SPWIN[0]-20&&sppDay()<SPWIN[1];
const sppRim=()=>flags.mark&&!flags.stew&&sppH()>=19&&sppH()<23.5;
const sppShift=()=>sppGap()&&sppH()>=7&&sppH()<18.5;
const SPF={
 sppnell:()=>{const h=sppH();if(sppGap())return h>=6&&h<22?[18,11,-1]:null;if(sppRim())return[20,11,1];if(!flags.stew)return h>=6&&h<21?[33,19,1]:null;return flags.c12end&&h>=7&&h<21?[18,11,-1]:null},
 sppgirl:()=>{const h=sppH();if(sppGap())return h>=6&&h<21?[27,9,1]:null;if(!flags.mark)return sppNear7()?[29,10,1]:h>=6&&h<20.6?[41,19,-1]:null;return h>=9&&h<18.9?[41,19,-1]:null},
 sppwatch:()=>{const h=sppH();if(sppGap()||flags.mark)return h>=9&&h<18.9?[42,20,-1]:null;return sppNear7()?[30,10,-1]:h>=7&&h<20.6?[42,20,-1]:null},
 grub:()=>sppShift()?[23,12,-1]:[21,9,1],
 sppc0:()=>sppShift()?[27,12,-1]:null,sppc1:()=>sppShift()?[25,12,-1]:null,sppc2:()=>sppShift()?[21,12,-1]:null,
 sppbake:()=>{const h=sppH();return h>=(flags.reset?4:5)&&h<19?[25,18,-1]:null},
 sppfast:()=>{const h=sppH();return h>=6&&h<(flags.reset?11:18)?[21,17,1]:null}};
const SPDOOR={sppnell:[22,8],sppgirl:[40,20],sppwatch:[40,20],sppc0:[35,13],sppc1:[35,13],sppc2:[10,13],sppbake:[10,13],sppfast:[10,13]};
const sppSay=(...a)=>{let i=-1;return()=>a[i=(i+1)%a.length]};
Object.assign(PX_NPC,{sppnell:'nettle',sppnelli:'nettle',sppgirl:'bootgirl',sppwatch:'watchman',sppc0:'bucketgirl',sppc1:'bucketman',sppc2:'queuer',sppbake:'cook',sppfast:'onionsis',sppv0:'villager1',sppv1:'villager2'});
const sppMan=(id,name,map,x,y,when,talk,o)=>NPCS.push(Object.assign({id,name,map,x,y,still:1,nolane:1,face:-1,at:()=>{const w=SPF[id]&&SPF[id]();return w?[w[0],w[1]]:[x,y]},when:()=>sppHome()&&(SPF[id]?!!SPF[id]():when()),spr:()=>BLANK1,talk},o||{}));
const sppA=t=>({start:'a',a:{t}});
{const c0=sppSay('It comes down from Tobin\'s. We used to run. Nobody runs now.','Don\'t look at the bucket. Look at the next person.'),c1=sppSay('I got a new bucket. I miss the hole.','Nine yards each. We measured it.'),c2=sppSay('It is still the one queue. We face the other way.','I am end man. I pour.');
 const bk=sppSay('Four o\'clock used to come and get me. Now I use a candle.','I marked the candle. It says DOUGH, then it says PANIC.'),bk2=sppSay('Four o\'clock came this morning. I burnt one, from nerves.','I gave the candle to my sister. She likes the PANIC part.'),
 bf=sppSay('Breakfast. We had a vote about when it is.','You can have it twice. Most people do.'),bf2=sppSay('Breakfast ENDS now. It\'s the best thing about it.','It\'s at seven! It was at seven yesterday, too!');
 sppMan('sppc0','A water carrier','town',27,12,0,()=>sppA(c0()));sppMan('sppc1','A water carrier','town',25,12,0,()=>sppA(c1()));sppMan('sppc2','A volunteer','town',21,12,0,()=>sppA(c2()));
 sppMan('sppbake','A baker','town',25,18,0,()=>sppA(flags.reset?bk2():bk()));sppMan('sppfast','A girl selling breakfast','town',21,17,0,()=>sppA(flags.reset?bf2():bf()),{face:1})}
const sppV=[sppSay('Pair seven. We do from the bread to the singing.','We don\'t stop. We don\'t have to, we just don\'t.'),sppSay('I have carried things. I am unbearable about it.','He counts. I do the lantern.')];
for(const i of[0,1])sppMan('sppv'+i,'A volunteer','town',37-i,13,()=>sppGap(),()=>sppA(sppV[i]()));
{const a=sppSay('Tess first. She has had her hand out since Tuesday.','There\'s a rota. You\'re Thursdays.'),b=sppSay('It isn\'t ready.','Out of the way. You\'re standing in the smoke.'),c=sppSay('It\'s still face down. I checked.','You ate both bowls. I\'m not cross. I\'m counting.');
 sppMan('sppnell','Nell','town',18,11,0,()=>sppRim()?{start:'a',a:{who:'narr',t:'She has two bowls of stew. There is room on the rim.',o:[['Sit down',()=>{later(.1,sppStew);return null}],['Not yet',null]]}}:sppA(sppGap()?a():!flags.stew?b():c()))}
// waiting with somebody is the quickest way to be there
const sppWait=()=>{if(cutscene)return;cutscene='c6';travel=null;c7Black(()=>{sppTo(SPWIN[0]-1);loadMap('town',[27,11])},()=>{cutscene=null;sppTurn(1)})};
{const a=sppSay('That\'s forty-one. Forty of them are spoons.','You have to press, and not mean it.'),b=sppSay('She sings now. Eleven volunteers, and they all sing.','I had a sit down on Tuesday. I might have another.'),c=sppSay('Mine\'s the big one.','I did it again last night. By myself. A dog came.'),d=sppSay('I slept. On purpose. Lying down.','She walks it faster than me. She doesn\'t look at the moon.');
 const wt=late=>({start:'a',a:{t:late?'He slept right through it. Nobody liked to wake him. It\'s tonight.':'It\'s at seven. I\'ve got my nail.',o:[['Sit with her until seven',()=>{later(.1,sppWait);return null},()=>sppDay()<SPWIN[0]-1&&sppDay()>=360],['Not yet',null]]}});
 sppMan('sppgirl','The girl on the step','town',41,19,0,()=>flags.mark?sppA(c()):flags.reset?sppWin()?{start:'a',a:{t:'You can hold the lamp.',do:()=>later(.2,()=>sppTurn(1))}}:wt(flags.sppLate):sppA(a()));
 sppMan('sppwatch','The watchman','town',42,20,0,()=>sppA(flags.mark?d():flags.reset?'I\'m to go to bed after. In the bed.':b()))}
// the king has a place in the line, and an opinion about it
{const n=NPCS.find(q=>q.id==='grub'),a0=n.at,t0=n.talk,a=sppSay('We are third from the end. It is a position of trust.','Out from the knee. We tell the others.'),b=sppSay('A callus. We grew it Ourselves.','Hark. It is ten past. It was not ten past for WEEKS.');n.at=function(){if(sppHome()){const w=SPF.grub();return[w[0],w[1]]}return a0?a0.call(this):[n.x,n.y]};n.talk=function(o){return sppHome()&&flags.grub_awake!==0?sppA(flags.reset?b():sppShift()?a():'We are resting Our knees. They were in all the lifting.'):t0.call(this,o)}}
// everybody from the night the stone was taken has gone and done something else
for(const n of NPCS)if(/^(lwv\d|lncar[12]|lnbaker|lwbfast|lwnell|lwwatch|bootgirl)$/.test(n.id)){const w=n.when;n.when=function(){return!sppHome()&&(!w||w.call(this))}}
{const n=NPCS.find(q=>q.id==='watchman'),w=n.when;n.when=function(){return!sppHome()&&(!w||w.call(this))}}
{const n=NPCS.find(q=>q.id==='tess'),t0=n.talk,b=sppSay('Four minutes slow. It\'s allowed.','Tick. Then it does the other one. I\'d forgotten the other one.');n.talk=function(o){if(!sppHome()||cur.id!=='town')return t0.call(this,o);
  if(!flags.reset)return{start:'a',a:{who:'narr',t:'She has her hand out. She doesn\'t say what for.',o:[['Give her the Hour-Stone',()=>{later(.1,()=>goMap('clockroom','start'));return null}],['Not yet',null]]}};
  return{start:'a',a:{t:b(),o:[['Show me the clock','ck'],['Goodbye',null]]},ck:{t:'Mind your head on the dial.',do:()=>{later(.15,()=>goMap('clockroom','start'))}}}}}
{const n=NPCS.find(q=>q.id==='tessin'),t0=n.talk;n.talk=function(o){return sppHome()?sppA(flags.reset?'Two of them now. Look at him go.':'Well? Is it still going?'):t0.call(this,o)}}
{const n=NPCS.find(q=>q.id==='marigold'),t0=n.talk,b=sppSay('Two bowls out, two bowls back. I count them.','Beds are free. They have been since you left. I aired yours.');n.talk=function(o){const c=t0.call(this,o);if(sppHome()&&c.a){c.a.t=flags.c12end?b():flags.reset?'I heard it strike. I dropped a whole tray. Worth it.':'You\'re back. Your bed\'s made. It\'s been made for weeks.'}return c}}

// ---------- the town as he finds it ----------
{const M=MAPS.town,ol=M.onLoad;M.onLoad=function(){if(state==='title'||!flags||!sppHome()){ol&&ol.call(this);return}
  // Lantern Night came down weeks ago: its scenery is built only for the night after it
  const h=flags.hour_taken;flags.hour_taken=0;try{ol&&ol.call(this)}finally{flags.hour_taken=h}LNS.girlHold=1;
  const block=(x,y)=>{if(map[y])map[y][x]=5};rtPut('sppdoor',17,11,{v:flags.reset?1:0});block(17,11);rtPut('spppump',29,12,{dx:4});block(29,12);rtPut('spptub',20,12,{dx:-2});block(20,12);
  SPP.buck=[0,1].map(i=>{const p=rtPut('sppbuck',25,12,{v:0,fy:12.3});p._x=p.x;p._u=i*5;c7Move(p,-4000,0);p.off=1;return p});
  SPP.wi=[(flags.wi||0)%WKPATH.length];SPP.wt=0;SPP.lamp={x:-999,y:-999,k:'w',tx:0,ty:0,r:3};lamps.push(SPP.lamp);SPP.hr=Math.floor(minuteOf()/60);SPP.tick=0;SPP.gw=null;
  const v=[0,1].map(i=>sfN('sppv'+i));if(v[0])v.forEach((n,i)=>{const w=WKPATH[(20-i+WKPATH.length)%WKPATH.length];n.x=n.rx=w[0];n.y=n.ry=w[1]});SPP.wi=20;
  for(const id in SPF){const n=sfN(id),w=SPF[id]();if(n&&w){turnTo(n,w[2],0);if(id==='sppnell')sppSit(n)}}
  if(sppGirlWalks())sppGirlPut();if(sppRim())sppRimBowls()}}
const sppSit=n=>{if(sppRim()&&n.x===20&&n.y===11){n.nudge=-13;n.lift=11;n.cut=0;turnTo(n,1,1)}else{n.nudge=0;n.lift=0}};
const sppRimBowls=()=>{if(!props.some(p=>p.kind==='spprim'))rtPut('spprim',19,11,{fy:11.55,dx:-2})};
// from her first night on, the watch after seven is hers
const sppGirlWalks=()=>flags.mark&&(sppH()>=19||sppH()<1);
function sppGirlPut(){let n=sfN('sppgirl');if(!n){n=placeNpc(NPCS.find(q=>q.id==='sppgirl'))}if(SPP.gw==null){const k=(minuteOf()*1)%WKPATH.length,w=WKPATH[k];SPP.gw=k;n.x=n.rx=w[0];n.y=n.ry=w[1]}return n}
// the first evening back it is the middle of the afternoon, and they are all at it
{const f=loadMap;loadMap=function(id,at,o){if(id==='town'&&flags&&state!=='title'){if(flags.lifted&&!flags.homed)flags.homed=1;if(flags.homed&&!flags.sppIn){flags.sppIn=1;const m=sppDay();if(m<9*60||m>15*60+20)sppTo(15*60+20);SPP.hello=1}}return f.apply(this,arguments)}}
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='clockroom'&&sppHome())for(const k of['bootgirl','tess'])s.add(k);if(id==='town'&&sppHome()){for(const k of['nettle','bootgirl','watchman','tess','grub'])s.add(k);s.add(pxHero(P)||'fighter')}return s}}

// ---------- every frame ----------
const SPLNK=[28.2,27,25,23,21,20.3];
function sppFrame(dt){{const v=C6.img&&SPP.own===C6.img?'hidden':'',e=$('toasts');if(e.style.visibility!==v)e.style.visibility=v}/* nothing is announced over a picture */if(SPP.file)sppFileF(dt);if(SPP.an){const f=SPP.an;if(f(dt)&&SPP.an===f)SPP.an=null}
  if(!sppOn('town')||!sppHome())return;
  if(SPP.hello&&!cutscene&&canAct()){SPP.hello=0;later(1.2,()=>{if(sppOn('town')&&!dlg&&!flags.reset){cartBark('grub','Hup. And out from the knee.',4);later(2.6,()=>sppOn('town')&&tockTip('He\'s GOOD at it.',5))}})}
  // the line from the pump to the tub: full one way, empty the other
  const on=sppShift()&&!!sfN('sppc2');SPP.work=on;SPP.buck.forEach((p,i)=>{if(!on){if(!p.off){c7Move(p,-4000-p.x,0);p.off=1}return}p._u=(p._u+dt*.8)%10;const u=p._u,k=u|0,fr=u-k,n=k<5?k:10-k,m=k<5?k+1:9-k,e=sppE((fr-.6)/.3),x=SPLNK[n]+(SPLNK[m]-SPLNK[n])*e;if(p._k!==k){const was=p._k;p._k=k;const who=[null,'sppc0','sppc1','grub','sppc2',null][n],q=who&&sfN(who);if(q&&!q._sf)later(.4,()=>{if(npcs.includes(q)&&!dlg)swing(q,k<5?-1:1,0,1.4)});if(was!=null&&k===5){rwLook(p,1);if(Math.hypot(P.x-20,P.y-12)<9)noiseF(.3,.05,'bandpass',900,.8);burst(TX(20),FY(12)-12,'#a8d4ec',7,40,90,1,.5)}else if(k===0){rwLook(p,0);burst(TX(28),FY(12)-10,'#a8d4ec',5,30,90,1,.5)}}
    const X=TX(x)+(k<5?0:4),Y=(k<5?0:2)+.5*Math.sin(e*3.14);if(Math.abs(X-p.x)>.05||Math.abs(Y-(p._dy||0))>.02){c7Move(p,X-p.x,Y-(p._dy||0));p._dy=Y}p.off=0});// both of them move on the hup: every time one does, the whole town is drawn again
  // two of them, all the way round, and at night a light with them
  const V=[sfN('sppv0'),sfN('sppv1')],G=sppGirlWalks()?sfN('sppgirl'):null;
  if(!dlg&&(SPP.wt+=dt)>.5){SPP.wt=0;const N=WKPATH.length,free=(w,ns)=>!heroAt(w[0],w[1])&&!npcs.some(n=>!n.gone&&!ns.includes(n)&&n.x===w[0]&&n.y===w[1]);
    if(V[0]&&V[1]&&!V[0]._go){const w=WKPATH[(SPP.wi+1)%N];if(free(w,V)||SPP.stuck>4){SPP.stuck=0;const o=[V[0].x,V[0].y];wkMove(V[0],w[0],w[1]);wkMove(V[1],o[0],o[1]);SPP.wi=(SPP.wi+1)%N}else SPP.stuck=(SPP.stuck||0)+1}
    if(G&&!cutscene){if(SPP.gw==null)sppGirlPut();const w=WKPATH[(SPP.gw+1)%N];if(free(w,[G])||SPP.stk2>4){SPP.stk2=0;wkMove(G,w[0],w[1]);SPP.gw=(SPP.gw+1)%N}else SPP.stk2=(SPP.stk2||0)+1}}
  const L=SPP.lamp,q=SPP.lit||G||V[0];if(L){if(q&&!q.gone){L.x=q.rx*TW+17;L.y=q.ry*TH+TH-14;L.tx=q.x;L.ty=q.y}else L.x=L.y=-999}
  if(cutscene||dlg)return;
  // the hour. It strikes for everybody
  const hr=Math.floor(minuteOf()/60);if(hr!==SPP.hr){SPP.hr=hr;if(flags.reset)sppBell(hr%24===19&&!flags.mark?7:1)}
  if((SPP.tick-=dt)<0){SPP.tick=.45;sppSync()}
  if(sppWin()&&canAct()&&!combat&&cheb(P.x,P.y,28,9)<=4)sppTurn()}
C6.fr.push(sppFrame);
// people come out of their own doors and go in at them again
function sppSync(){for(const id in SPF){let n=sfN(id);const w=SPF[id]();if(id==='sppgirl'&&sppGirlWalks()){if(!n)n=sppGirlPut();n._go=0;continue}if(n&&(n._sf||n._go))continue;
    if(w&&!n){const D=NPCS.find(q=>q.id===id);if(!D||heroAt(w[0],w[1]))continue;n=placeNpc(D);const d=SPDOOR[id];if(d&&!(id==='sppnell'&&w[1]===11)){n.x=n.rx=d[0];n.y=n.ry=d[1];n._go=1;sfGo(id,sppPath(d,w),3.2,()=>{n._go=0;turnTo(n,w[2],0)})}else{turnTo(n,w[2],0);if(id==='sppnell'){sppSit(n);sppRimBowls()}}}
    else if(!w&&n){const d=SPDOOR[id];n._go=1;n.nudge=0;n.lift=0;if(id==='sppnell'){const b=props.find(p=>p.kind==='spprim');if(b)props.splice(props.indexOf(b),1)}sfGo(id,sppPath([n.x,n.y],d),3.2,()=>{n.gone=true;if(Math.hypot(P.x-d[0],P.y-d[1])<8)tone(170,.12,'sine',.04,130)})}
    else if(w&&n&&(n.x!==w[0]||n.y!==w[1])&&!heroAt(w[0],w[1])){n._go=1;n.nudge=0;n.lift=0;sfGo(id,sppPath([n.x,n.y],w),3.2,()=>{n._go=0;turnTo(n,w[2],0);if(id==='sppnell'){sppSit(n);if(sppRim())sppRimBowls()}})}}
  if(flags.reset&&!flags.mark&&sppDay()>=SPWIN[1]&&flags.sppLate!==dayNum())flags.sppLate=dayNum()}
const sppPath=(a,b)=>{const p=gnPath([a[0],a[1]],[b[0],b[1]]);return p.length>1?p.slice(1):[[b[0],b[1]]]};
function sppBell(n){const x=TX(29)-9,y=FY(6)-58;for(let i=0;i<n;i++)later(i*1.05,()=>{if(!sppOn('town'))return;const near=Math.max(.35,1-Math.hypot(P.x-29,P.y-7)/40);tone(392,1.9,'sine',.13*near,388);tone(784,1.1,'sine',.05*near,780);tone(1174,.5,'triangle',.03*near,1168);ring(x,y,'#ffd890',26,2);if(!i)for(let k=0;k<5;k++)parts.push({x:x-8+k*4,y:y-14,vx:-22+k*11+fr()*6,vy:-26-fr()*12,t:0,life:1.6,c:'#e8e2d6',s:2,g:-4})});if(n>1&&!cutscene)toast('SEVEN O\'CLOCK','The change of watch. At the tower.','gold',5)}

// ================= the first watch =================
// a picture as large as the dialog under it allows (the usual size on a phone held sideways); sppGrow gives it the whole screen when nobody is talking
const sppTall=()=>innerHeight>=600;
function sppSee(d,o){c6Show(d,o);if(sppTall()&&C6.img){C6.img.style.top='9%';C6.img.style.height='min(56vh,'+Math.round(90*o.h/o.w)+'vw)'}SPP.own=C6.img}
function sppGrow(vh){const c=C6.img;if(!c)return;c.style.transition='height 1.4s ease-in-out,opacity .4s';c.style.height='min('+(vh||(sppTall()?74:66))+'vh,'+Math.round(92*c.height/c.width)+'vw)'}
const sppAsk=(who,node,after)=>openDlg({id:who,name:'',talk:()=>node},null,after);
const sppPut1=(id,x,y,f,up)=>{let n=sfN(id);if(!n)n=placeNpc(NPCS.find(q=>q.id===id));n._sf=null;n._go=1;n.nudge=n.lift=0;n.x=n.rx=x;n.y=n.ry=y;turnTo(n,f,up||0);return n};
const sppEnd=()=>{cutscene=null;C6.cam=null;SPP.an=null;SPP.file=null;c6Hide();sppFree();hud();questTick();renderQuestHud();autoSave()};
const sppHero=(x,y,f,up)=>{P._sf=null;P.x=P.rx=x;P.y=P.ry=y;turnTo(P,f,up||0);for(const h of party.slice(1)){if(h.down)continue;const s=freeNear(x+1,y+1);if(s&&cheb(h.x,h.y,x,y)<2){h.x=h.rx=s[0];h.y=h.ry=s[1]}}fov()};
const sppLip=o=>{SPP.L=sppLipNew(o);if(flags.file==='rough')SPP.L.sc=[[203,84,215,87],[201,92,212,94]]};
// ---------- the stone, the collar, the slip, the three boxes ----------
function sppSeat(){if(!sppOn('clockroom')||flags.reset||cutscene)return;if(dlg||fadeT>0){later(.4,sppSeat);return}cutscene='c6';travel=null;C6.cam=[7,4.7];hideInfo();$('toasts').innerHTML='';
  sppPut1('tessin',10,5,-1,-1);const g=sppPut1('sppgirl',5,5,1,-1);sppHero(7,5,0,-1);
  if(flags.file){sppCollar();return}
  later(.7,()=>{if(!sppOn('clockroom'))return;SPP.m=0;SPP.t0=T+.3;sppSee(sppSeatP,SPSO);later(2.5,()=>{c6Snd.latch();tone(523,2.2,'sine',.06,522);tone(784,2.6,'sine',.04,783,.2);tone(1046,3,'sine',.03,1044,.4)});
   story([['narr','Tess seats the Hour-Stone.']],()=>sppAsk('narr',{start:'a',a:{who:'narr',t:'She holds out her hand for the old collar.',do:()=>{c6Hide();const n=sfN('tessin');if(n)swing(n,-1,0,1.4)},o:[['Give her the collar','b']]},
     b:{who:'narr',t:'The little slip from your boot comes out with it. The girl knows it.',do:()=>{SPP.m=0;SPP.t0=T;sppSee(sppSlipP,SPPO);noiseF(.2,.06,'highpass',3600,.6)},go:'c'},
     c:{who:'bootgirl',t:flags.brass?'That\'s what my dad says.':'That\'s how my dad folds things.',go:'d'},
     d:{who:'narr',t:'She points to the three boxes on the other paper in your hand.',do:()=>{SPP.m=1;SPP.t1=T;for(let i=0;i<3;i++)later(1.1+i*.75,()=>noiseF(.04,.07,'bandpass',1800,1.2))},go:'e'},
     e:{who:'bootgirl',t:'Did you get them too?',o:[['Yes','f']]},
     f:{who:'narr',t:'You start to say yes.',o:[['Show me how to file the edge of a mark. Without scratching the one beside it.',null]]}},()=>sppShow()))})}
// she does one stroke of it, and gives him the file
function sppShow(){if(!sppOn('clockroom'))return;const L=(sppLip({}),SPP.L);L.dust=[];L.who='girl';L.x=SPDAD.x-3;L.y=SPDAD.y0-6;sppSee(sppLipP,SPLO);
  let t=0;const stroke=dt=>{t+=dt;const u=sppE((t-1)/1.5);L.y=SPDAD.y0-4+u*20;L.lean=Math.sin(t*3)*.02;if(t>1&&t<2.5)sppRub(L,L.y,3,dt*.9,1);return t>3};
  story([['bootgirl','That\'s my dad\'s. Something\'s bent it.'],['bootgirl','You go along it. Slow. You\'re not cross with it.',()=>{SPP.an=stroke;later(1,()=>noiseF(1.4,.05,'bandpass',3100,2.2))}],['bootgirl','The one next to it\'s my great-grandad.']],()=>{L.who='hero';L.y=SPDAD.y0-14;SPP.an=null;sppFile(sppFiled)})}
// take a little off the edge at y, over so many pixels
function sppRub(L,y,r,a,dust){const j0=Math.round(y-SPDAD.y0);let n=0;for(let j=j0-r;j<=j0+r;j++)if(j>=0&&j<48&&L.b[j]>0){n+=L.b[j];L.b[j]=Math.max(0,L.b[j]-a);if(L.b[j]<.06)L.b[j]=0}if(n>0){L.dirty=[184,236];if(dust&&fr()<.5)L.dust.push({x:SPDAD.x-5+fr()*4,y:y+sppBend(SPDAD.x)+2,vx:fr()*10-6,vy:4+fr()*8,s:1,t:0,c:fr()<.6?'#ffdf90':'#c89a4a'})}return n}
// ---------- his hand on the file ----------
// drag along the edge, slowly; or hold Space (or down) and let go before the end; or Enter, for one careful stroke at a time.
// Too fast, or too wide, and it skids over the mark beside. It cannot be got wrong, only got rough
const SPFAST=230;
function sppFile(after){const L=SPP.L,F=SPP.file={after,drag:0,x:L.x,y:L.y,tx:L.x,ty:L.y,v:0,key:0,hold:0,skid:0,rough:0,auto:0,idle:0,t:0,snd:0,done:0};
  const h=document.createElement('div');h.id='spphint';h.textContent='Along the bright edge. Slowly.';h.style.cssText='position:fixed;left:50%;transform:translateX(-50%);z-index:7;pointer-events:none;font:600 15px/1.3 Georgia,serif;color:#f0deb4;text-shadow:0 1px 3px #000,0 0 8px #000;text-align:center;width:min(92vw,560px)';document.body.appendChild(h);F.h=h;
  const im=C6.img;sppGrow(64);im.style.pointerEvents='auto';im.style.touchAction='none';im.style.cursor='grab';const at=e=>{const r=im.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*SPLW,y=(e.clientY-r.top)/r.height*SPLH;return[x,y-sppBend(x)]};
  const dn=e=>{e.preventDefault();e.stopPropagation();audio();const[x,y]=at(e);F.drag=1;F.dx=L.x-x;F.dy=L.y-y;if(Math.abs(F.dx)>14||Math.abs(F.dy)>22){F.dx=F.dy=0;F.jump=1}F.tx=x+F.dx;F.ty=y+F.dy;F.sy=y;F.sx=x;F.st=F.t;F.idle=0;try{im.setPointerCapture(e.pointerId)}catch(_){}im.style.cursor='grabbing'},
   mv=e=>{if(!F.drag)return;e.preventDefault();e.stopPropagation();const[x,y]=at(e);F.tx=x+F.dx;F.ty=y+F.dy;F.idle=0},up=e=>{if(!F.drag)return;e.stopPropagation();const[x,y]=at(e);F.drag=0;im.style.cursor='grab';if(F.t-F.st<.3&&Math.hypot(x-F.sx,y-F.sy)<5)F.auto=.001},
   kd=e=>{const k=e.key.toLowerCase();if(!/^( |enter|arrow|w$|a$|s$|d$)/.test(k))return;e.preventDefault();e.stopImmediatePropagation();F.idle=0;if(k==='enter'){if(!e.repeat&&!F.auto)F.auto=.001}else if(k==='arrowup'||k==='w')F.key=-1;else F.key=1},
   ku=e=>{const k=e.key.toLowerCase();if(/^( |arrow|w$|a$|s$|d$)/.test(k)){e.stopImmediatePropagation();F.key=0;F.hold=0}};
  im.addEventListener('pointerdown',dn);im.addEventListener('pointermove',mv);im.addEventListener('pointerup',up);im.addEventListener('pointercancel',up);addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);F.off=()=>{removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);h.remove();if(C6.img===im)sppSee(sppLipP,SPLO)}}
function sppSkid(L,F,x,y){if(F.skid>0)return;F.skid=.7;F.rough=1;F.hold=0;if(L.sc.length<6){const x1=SPDAD.x-4;L.sc.push([Math.max(195,Math.min(x,x1-12)),y-1.5,x1,y+1.5]);L.dirty=[184,236]}tone(2500,.13,'sawtooth',.03,3300);noiseF(.14,.12,'bandpass',4200,2);F.h.textContent=['That was the one beside it.','He won\'t mind. Slowly.','Slowly.'][Math.min(2,L.sc.length-1)]}
function sppFileF(dt){const F=SPP.file,L=SPP.L;if(!F||!L||F.done>1)return;if(!C6.img){F.off();SPP.file=null;return}F.t+=dt;F.skid-=dt;F.idle+=dt;const r=C6.img.getBoundingClientRect();F.h.style.top=Math.round(r.bottom+16)+'px';
  let ox=L.x,oy=L.y;const D=SPDAD,X0=D.x-3;let want=null;
  if(F.auto){F.auto+=dt;const u=Math.min(1,F.auto/1);if(F.a0==null){let k=L.b.findIndex(b=>b>0);F.a0=D.y0+Math.max(0,k)-3}want=[X0,F.a0+u*26];if(u>=1){F.auto=0;F.a0=null}}
  else if(F.key){F.hold+=dt;want=[X0+Math.sin(F.t*5)*.6,L.y+F.key*(26+F.hold*F.hold*2400)*dt];if(want[1]>D.y1+12)want[1]=D.y1+12;if(want[1]<D.y0-12)want[1]=D.y0-12}
  else if(F.drag){let x=F.tx;if(Math.abs(x-X0)<7)x=X0+(x-X0)*.35;want=[Math.max(150,Math.min(290,x)),Math.max(30,Math.min(140,F.ty))]}
  if(want){if(F.jump){ox=L.x=want[0];oy=L.y=want[1];F.jump=0;F.v=0}else{const k=F.drag?Math.min(1,dt*22):1;L.x+=(want[0]-L.x)*k;L.y+=(want[1]-L.y)*k}}else{L.x+=(X0-L.x)*Math.min(1,dt*5);if(F.idle>.5)L.y+=(D.y0-14-L.y)*Math.min(1,dt*4)}
  const dx=L.x-ox,dy=L.y-oy,sp=Math.hypot(dx,dy)/Math.max(.004,dt);F.v+=(sp-F.v)*Math.min(1,dt*12);L.lean=Math.max(-.12,Math.min(.12,dy*.02));
  if(want&&Math.hypot(dx,dy)>.05&&!F.jump){const inY=L.y>D.y0-4&&L.y<D.y1+4,on=Math.abs(L.x-X0)<6;
    if(inY&&on&&F.v>SPFAST&&!F.auto)sppSkid(L,F,L.x-12-fr()*6,L.y);else if(inY&&L.x<X0-9&&L.x>X0-34)sppSkid(L,F,L.x-4,L.y);
    else if(inY&&on){const n=Math.ceil(Math.abs(dy));let got=0;for(let i=0;i<=n;i++)got+=sppRub(L,oy+dy*(i/(n||1)),2,.11/(1+F.v/140)*(F.auto?1.5:1),1);if(got>0){F.idle=0;if((F.snd-=dt)<0){F.snd=.09;noiseF(.12,.035+Math.min(.04,F.v/4000),'bandpass',2700+F.v*3+fr()*300,2.4)}}}}
  for(const d of L.dust){d.t+=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=60*dt}L.dust=L.dust.filter(d=>d.t<1.1);
  // drawn every frame while his hand is on it
  const g=C6.img.getContext('2d');sppLipP(null,C6.t,g);
  let left=0;for(const b of L.b)left+=b;if(!F.done&&left<3.2){F.done=1;F.drag=F.key=0;F.auto=0;for(let j=0;j<48;j++)L.b[j]=0;L.dirty=[184,236];sppGlowT(L);later(1,()=>{if(SPP.file!==F)return;F.done=2;F.off();SPP.file=null;flags.file=F.rough?'rough':'gentle';autoSave();F.after(F.rough)})}
  if(F.done)L.y+=dt*30}
const sppGlowT=()=>{tone(1318,.9,'sine',.04,1316);tone(1760,1.1,'sine',.025,1757,.12)};
function sppFiled(rough){if(!sppOn('clockroom'))return;const L=SPP.L;L.who=null;story(rough?[['bootgirl','You got my great-grandad.'],['bootgirl','He won\'t mind. He\'s dead.']]:[['bootgirl','You didn\'t touch my great-grandad.'],['narr','She runs her thumb down it. It doesn\'t catch.']],sppCollar)}
// the collar goes home, and the clock goes on
function sppCollar(){if(!sppOn('clockroom'))return;SPP.m=1;SPP.t0=T+.2;sppSee(sppSeatP,SPSO);later(1.5,()=>c6Snd.latch());later(2.7,()=>{c6Snd.iron();const p=props.find(q=>q.kind==='ckmodel');if(p)rwLook(p,1);shake(2)});
  const tk=()=>{for(let i=0;i<9;i++)later(i*.5,()=>sppOn('clockroom')&&(tone(i%2?1500:1900,.03,'square',.035),tone(i%2?700:900,.05,'triangle',.04)))};
  later(3.3,tk);story([['narr','Tess turns the collar home.']],()=>{c6Hide();const n=sfN('tessin');story([['narr','Under the dial, the second man gets up and walks with the first.',()=>{C6.cam=[7,4];tk()}],['tessin','It\'s four minutes slow. It\'s allowed.',()=>{if(n)turnTo(n,-1,0)}],['bootgirl','I\'m on at seven.',()=>{const g=sfN('sppgirl');if(g)turnTo(g,1,0)}]],()=>c7Black(()=>{flags.reset=1;const m=sppDay();if(m<17*60+40&&m>=5*60)sppTo(17*60+40);loadMap('town','clock')},()=>{sppEnd();if(sppDay()<SPWIN[1])c6Bark('Tess','That took you two all afternoon.',4.5);sppBell(1)}))})}

// ================= the change of watch =================
function sppTurn(){if(!sppOn('town')||flags.mark||!flags.reset||cutscene)return;if(dlg){later(.4,sppTurn);return}cutscene='c6';travel=null;hideInfo();$('toasts').innerHTML='';C6.cam=[29,11];if(sppDay()<SPWIN[0]&&sppDay()>SPWIN[0]-30)sppTo(SPWIN[0]);
  if(sppDay()<SPWIN[0]+2)sppBell(7);
  const w=sppPut1('sppwatch',28,10,-1),g=sppPut1('sppgirl',27,10,1);for(const n of[w,g])n._go=1;
  later(1.6,()=>c7Black(()=>{sppHero(26,12,0,-1);sppLip({b:new Float32Array(48),who:'girl',nail:1,x:SPGIRL[0][0],y:SPGIRL[0][1]});const L=SPP.L;L.dust=[];sppSee(sppLipP,Object.assign({},SPLO,{dark:.9}))},()=>{const L=SPP.L;if(!L)return;let t=0,s=0;
    const cut=dt=>{t+=dt;const q=Math.min(1,t/5.2),k=q*3,i=Math.min(2,k|0),f=k-i,a=SPGIRL[i];L.girl=q;L.x=a[0]+(a[2]-a[0])*f;L.y=a[1]+(a[3]-a[1])*f;L.dirty=[236,308];if((s-=dt)<0&&q<1){s=.21;noiseF(.17,.07,'bandpass',1500+fr()*500,3)}if(q>=1){L.x+=14;L.y+=20;return true}};
    let u=0,z=0;const file=dt=>{u+=dt;L.who='dad';L.nail=0;const v=Math.abs(Math.sin(u*1.7));L.x=261;L.y=52+v*70;L.ge=Math.max(0,1-u/3.7);L.dirty=[236,308];if((z-=dt)<0&&u<3.7){z=.3;noiseF(.24,.05,'bandpass',2900,2.4)}if(u>=3.9){L.who=null;return true}};
    story([['narr','The girl bends over the lip with a blunt nail.',()=>{SPP.an=cut}],['narr','Her mark is considerably bigger than anybody else\'s.',()=>{if(SPP.an===cut){let n=0;while(!cut(.1)&&n++<90);SPP.an=null}}],['bootgirl','That\'s so they can find it.'],
     ['watchman','Take the edge off. Or it\'ll have the next one\'s sleeve.',()=>{SPP.an=file}],['narr',flags.file==='rough'?'She looks at the scratches you made. She goes slower than you did.':'He does the first inch. She does the rest.',()=>{L.ge=0;L.dirty=[236,308];L.who='girl';L.nail=0;L.x=262;L.y=96}]],sppHand2)}))}
// out in the square again: the lantern changes hands
function sppHand2(){c7Black(()=>{c6Hide();sppFree();SPP.L=null;SPP.an=null;sppTo(Math.max(sppDay(),SPWIN[0]+24));C6.cam=[27,11.4];sppPut1('sppwatch',28,10,-1);sppPut1('sppgirl',27,10,1);sppHero(26,12,0,-1);SPP.lit=sfN('sppwatch')},()=>{if(!sppOn('town'))return;const w=sfN('sppwatch'),g=sfN('sppgirl');
   story([['watchman','Eight times round. Not eighteen.',()=>{swing(w,-1,0,1.6)}],['bootgirl','I KNOW, Dad.',()=>{SPP.lit=g;c6Snd.latch();swing(g,1,0,1)}]],()=>{
     SPP.lit=g;SPP.gw=WKPATH.findIndex(p=>p[1]===13&&p[0]===26);if(SPP.gw<0)SPP.gw=0;const to=WKPATH[SPP.gw];g._go=1;sfGo('sppgirl',[[27,12],to],2.6,()=>{g._go=0});
     later(1.5,()=>{turnTo(w,0,1);if(sppOn('town'))C6.cam=[26.5,12.4]});later(3.4,()=>{if(!sppOn('town'))return;sfGo('sppwatch',sppPath([28,10],SPDOOR.sppwatch),2.1,()=>{w.gone=true;tone(170,.12,'sine',.04,130)})});
     // and somebody has been sitting on the well for a while now
     later(4.6,()=>{if(!sppOn('town'))return;flags.mark=1;C6.cam=[20.5,12.4];let n=sfN('sppnell');if(!n)n=placeNpc(NPCS.find(q=>q.id==='sppnell'));n._sf=null;n._go=0;n.x=n.rx=20;n.y=n.ry=11;sppSit(n);sppRimBowls()});
     later(7.4,()=>{if(!sppOn('town'))return;SPP.lit=null;sppEnd()})})})}

// ================= two bowls =================
function sppStew(){if(!sppOn('town')||flags.stew||cutscene)return;cutscene='c6';travel=null;hideInfo();$('toasts').innerHTML='';const n=sfN('sppnell');
  c7Black(()=>{sppHero(21,12,-1,-1);SPP.m=0;sppSee(sppWellP,SPWO)},()=>story([['nettle','You said supper.']],()=>sppAsk('narr',{start:'a',a:{who:'narr',t:'...',o:[['I did.','b']]},b:{who:'narr',t:'She gives you the colder bowl.',do:()=>{SPP.m=1;SPP.t1=T;noise(.12,.06,900);later(.5,()=>{SPP.m=2;SPP.t1=T;tone(300,.12,'triangle',.05,260)})},o:[['Eat it',null]]}},()=>{
    // nothing happens here for a little while
    sppGrow();for(const[t,f]of[[.8,330],[3.1,294]])later(t,()=>tone(f,.07,'triangle',.03,f*.9));later(6,()=>{if(!sppOn('town'))return;sppGrow(sppTall()?56:46);story([['nettle','It was hot at seven.']],()=>c7Black(()=>{c6Hide();flags.stew=1;const m=sppDay();if(m>=19*60&&m<20*60+20)sppTo(20*60+20);const b=props.find(p=>p.kind==='spprim');if(b)props.splice(props.indexOf(b),1);if(n)n.gone=true;C6.cam=null;sppHero(21,12,0,1)},()=>{sppEnd();c6Bark('Nell','Bring that in. Orris has got two tables.',4.5)}))})}))) }
// while there is somebody to wait for, a bed or a chair by the fire only gets him as far as that
{const f=sleep;sleep=function(){const m=sppDay();if(sppHome()&&!combat&&flags.reset&&!flags.stew&&m>=6*60){
   if(!flags.mark){if(m<SPWIN[0]-6)return sppNap(SPWIN[0]-5,'They want you at the tower');if(m<SPWIN[1]){showLine('It is nearly seven. You can hear somebody practising.');return}}
   else if(m<SPWIN[0])return sppNap(SPWIN[0]+4,'Something smells of onions');else if(m<23.4*60){showLine('Somebody is sitting on the well, with two bowls.');return}}return f.apply(this,arguments)};
 const r=restUntil;restUntil=function(h){if(sppHome()&&!combat&&flags.reset&&!flags.stew){const m=sppDay();if(!flags.mark&&m<SPWIN[0]-6)return sppNap(SPWIN[0]-5,'They want you at the tower');if(flags.mark&&m<SPWIN[0])return sppNap(SPWIN[0]+4,'Something smells of onions')}return r.apply(this,arguments)}}
function sppNap(m,t){fadeT=1;fadeFn=()=>{sppTo(m);for(const p of party){p.down=false;p.hp=p.max}loadMap(cur.id,[leader().x,leader().y]);questTick();bigText(hhmm(),'#ffd080',t)}}

// ================= the last delivery =================
const SPTB=[14,6];
{const n=NPCS.find(q=>q.id==='quill'),t0=n.talk,a=sppSay('He has measured every table in here. He measured Marigold\'s tray.','I\'ve got a freight map this size. We\'ve been waiting for a table.'),b=sppSay('I\'ve walked that road. I had lunch on it.','Every map is right. That\'s what\'s wrong with them.');n.at=()=>sppHome()&&flags.stew?[12,6]:[14,7];n.face=1;
 n.talk=function(o){return!sppHome()?t0.call(this,o):flags.c12end?sppA(b()):flags.stew?sppAskT('quill','Mine goes underneath.'):sppA(a())}}
const sppAskT=(id,t)=>({start:'a',a:{t,o:[['Sit down',()=>{later(.1,sppTable);return null}],['Not yet',null]]}});
{const a=sppSay('It needs a bigger table.','Finish at the clock. I\'ve been late before. I can wait for a table.'),b=sppSay('I\'m not leaving it on the table. I\'m sitting here.','Mind the gravy.');
 NPCS.push({id:'spporris',name:'Orris',map:'inn',x:14,y:5,still:1,nolane:1,face:1,at:()=>flags.stew?[14,5]:[12,6],when:()=>sppHome(),spr:()=>BLANK1,talk:()=>flags.c12end?sppA(b()):flags.stew?sppAskT('spporris','Two tables. It\'ll do.'):sppA(a())})}
{const b=sppSay('It\'s still face down. I checked.','Eat something. It\'s not going anywhere.');sppMan('sppnelli','Nell','inn',16,6,()=>flags.stew&&(!flags.c12end||sppH()>=21||sppH()<7),()=>flags.c12end?sppA(b()):sppAskT('sppnelli','I kept yours. It hasn\'t got any warmer.'))}
{const M=MAPS.inn,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);if(state==='title'||!sppHome()||!flags.stew)return;sppTables()}}
function sppTables(){if(props.some(p=>p.kind==='spptable'))return;rtPut('spptable',SPTB[0],SPTB[1],{v:flags.c12end?2:0});for(const d of[-1,0,1])map[SPTB[1]][SPTB[0]+d]=5}
function sppTable(){if(!sppOn('inn')||!flags.stew||flags.c12end||cutscene)return;cutscene='c6';travel=null;hideInfo();$('toasts').innerHTML='';C6.cam=[14,6.2];const p=props.find(q=>q.kind==='spptable'),O={v:SPV.all.slice(),w:SPV.all};
  c7Black(()=>{sppHero(14,7,0,-1);const q=sfN('quill');if(q)turnTo(q,1,0);const o=sfN('spporris');if(o)turnTo(o,0,1)},()=>{if(!sppOn('inn'))return;const go=(k,s)=>()=>{SPP.w=SPV[k];if(s)noiseF(.5,.03,'bandpass',900,.7)};
   story([['narr','Quill unrolls a freight map.',()=>{SPP.m=0;SPP.t0=T+.2;SPP.v=O.v;SPP.w=O.w;sppSee(sppMapP,SPMO);if(p)rwLook(p,1);noiseF(1.7,.07,'highpass',2600,.5)}],['quill','Every line there is. Some of them say TEMPORARY.'],
    ['narr','Orris lays the survey over it.',()=>{SPP.m=1;SPP.t1=T+.1;if(p)rwLook(p,2);noiseF(1.5,.06,'highpass',1700,.5)}],['orris','Look where it says TEMPORARY.',go('town',1)],['quill','That\'s a whole district.'],['orris','It was temporary when he wrote it.'],
    ['quill','And that\'s a market.',go('fair',1)],['orris','A hundred miles of road.',go('road',1)],['quill','I\'ve WALKED that road.']],()=>c7Black(()=>{SPP.m=0;SPP.t1=T;SPP.clink=0;sppSee(sppPageP,SPBO)},()=>{if(!sppOn('inn'))return;const cl=()=>{SPP.clink=1;tone(2093,.5,'triangle',.07,2080);tone(3136,.3,'sine',.03,3120)};
     story([['narr','You turn to the little girl\'s testimony.'],['narr','The spoon catches the edge of the bowl. Your hand is shaking too hard to eat.',()=>{cl();for(const t of[.35,.8,1.1,1.7])later(t,()=>SPP.m===0&&C6.img&&cl())}],
      ['narr','Nell takes the page away from you, and sets it face down.',()=>{SPP.m=1;SPP.t1=T;later(.7,()=>noiseF(.3,.08,'highpass',2400,.6));later(1.9,()=>{tone(150,.08,'sine',.06,120)});later(2.5,()=>{if(SPP.m===1)SPP.m=2})}],['nettle','Finish that while it\'s warm.']],
      ()=>sppAsk('narr',{start:'a',a:{who:'narr',t:'...',do:()=>{SPP.m=2},o:[['Put a hand around the bowl','b']]},b:{who:'narr',t:'It is cold.',do:()=>{SPP.m=3;SPP.t1=T},o:[['Keep it there','c']]},c:{who:'narr',t:'She swaps it for hers.',do:()=>{SPP.m=4;SPP.t1=T;later(.6,()=>noiseF(1.1,.06,'bandpass',500,.8))},o:[['Eat',null]]}},()=>{sppGrow();later(3.6,sppClose)}))}))})}
function sppClose(){if(!sppOn('inn'))return;c7Black(()=>{c6Hide();C6.cam=null},()=>{flags.c12end=1;const jl=()=>party.reduce((a,h)=>a+Object.values(h.jobs||{}).reduce((b,j)=>b+(j.lv||0),0)+(h.lv||0),0),j0=jl();shareXP(120);const up=jl()>j0;const s=sppDay();if(s<22*60&&s>=18*60)sppTo(22*60);fov();sppEnd();const say=()=>{if(modal)later(.6,say);else if(state==='play')bigText('SUPPER, EVENTUALLY','#ffd08a','The road opens')};later(up?5:.1,say)})}

// ================= what it says when you look =================
const sppFL=(k,f)=>{const o=FL[k];if(!o)return;const d=o.d;o.d=function(q){const r=sppHome()&&f(q);return r||(typeof d==='function'?d.call(this,q):d)}};
sppFL('clocktower',()=>flags.reset?'It says '+hhmm()+'. It is four minutes slow, and nobody has mentioned it.':'It says five to twelve. It has said so for weeks. People still look up.');
sppFL('ckmodel',()=>flags.reset?'Two brass watchmen walk the short stretch together. The hour is back in its socket.':null);
sppFL('ckbooks',()=>flags.reset?'Forty years of them. Today\'s says: "Stone in. Collar in. One mark filed, visitor."':null);
sppFL('well',()=>flags.c12end||flags.stew?'The rim is still warm in two places. Cold pine air comes up the shaft.':flags.reset?'Cold pine air comes up the shaft. Somebody has swept the rim.':null);
Object.assign(FL,{sppdoor:{n:'One of Nell\'s doors',d:()=>flags.reset?'It has been wiped. It says THANK YOU, and BRING BACK THE BUCKETS.':'The rota, chalked over a wood. Eleven pairs for the watch. Pair twelve is you, and a question mark.',acts:[]},
 spppump:{n:'The Pump',d:()=>'A sign, in dark ink: PUSH DOWN. NOT YOU, MAJESTY.',acts:[]},spptub:{n:'A Half-barrel',d:()=>'It is full. It came here hand to hand.',acts:[]},sppbuck:{n:'A Bucket',d:()=>'On its way.',acts:[]},spprim:{n:'Two Bowls of Stew',d:()=>'One is steaming.',acts:[]},
 spptable:{n:'Two Tables',d:()=>flags.c12end?'The survey, the map, and one page face down.':'They are not quite the same height. Somebody has put a coaster under one leg.',acts:[{n:'Look at the maps',r:'safe',renew:1,cond:()=>!!flags.stew&&!flags.c12end,no:'Not tonight.',f:()=>{later(.1,sppTable);return''}}]}});
// ---------- where to go, and who has something for him ----------
HOMG[4]=()=>cur&&cur.id==='clockroom'?null:({map:'town',npc:'tess',label:'Tess'});
HOMG[5]=()=>sppNear7()?{map:'town',label:'The tower'}:{map:'town',npc:'sppgirl',label:'The girl on the step'};
HOMG[6]=()=>({map:'town',npc:'sppnell',label:sppRim()?'The well':'Nell'});
HOMG[7]=()=>({map:'inn',npc:'spporris',label:'The Sleeping Turn'});
{const f=goalPoint;goalPoint=function(){if(!sppHome()||flags.c12end||!cur)return f.apply(this,arguments);if(cur.id==='town'){if(!flags.reset)return{x:26,y:8,label:'Tess'};if(!flags.mark)return sppNear7()?{x:29,y:9,label:'The tower'}:{x:41,y:19,label:'The girl'};if(!flags.stew){const n=sfN('sppnell');return n?{x:n.x,y:n.y,label:sppRim()?'The well':'Nell'}:{x:19,y:12,label:'The well, after seven'}}}
  if(cur.id==='inn'&&flags.stew)return{x:14,y:6,label:'Two tables'};if(cur.id==='clockroom'&&!flags.reset)return null;return f.apply(this,arguments)}}
{const f=npcMark;npcMark=function(n){if(sppHome()&&cutscene)return null;if(sppHome()&&!flags.c12end){const id=n.id,y=['ex','#ffd23a',1];if(!flags.reset)return id==='tess'?y:null;if(!flags.mark)return id==='sppgirl'?y:null;if(!flags.stew)return id==='sppnell'&&sppRim()?y:null;return id==='spporris'?y:null}return f(n)}}
