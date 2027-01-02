// ================= a fight seen through a tilted lens: the fighters sharp, the country round them going soft like a model =================
// The sharp strip is wherever the fighters are: from above the farthest head to under the nearest boots. It follows them, slowly, so
// nobody who can be hit is ever soft. Outside it everything softens by degrees: three pictures of the screen, each half as fine as
// the last, laid in one after the other the farther it is from the strip. The switch is the same one, Tilt-shift, in the menu.
// near, far: how soft the two edges get (0 to 3) · fall: how much of the screen it takes to get there · sky: the far view's own limit
const TSH={near:3,far:2.6,sky:1.9,fall:.26,glow:.1,n:16,a:null,b:null,t:0,cv:{}};
// the strip, as parts of the screen's height
function tshBand(){let a=9,b=-9;for(const e of [...party.filter(h=>!h.down),...btFoes()]){const[x,y]=vfE(e),q=w2s(x,y+3),s=c3S(trnV(x,y)[1]),H=e.boss?78:52;if(!isFinite(q[1])||!(s>0))continue;a=Math.min(a,(q[1]-H*s)/ch);b=Math.max(b,(q[1]+9*s)/ch)}
 if(b<a){a=.36;b=.74}a=clamp(a,.06,.6);b=clamp(b,a+.16,.9);
 if(TSH.a==null||Math.abs(T-TSH.t)>1){TSH.a=a;TSH.b=b}else{const k=1-Math.exp(-Math.max(0,T-TSH.t)*3.2);TSH.a+=(a-TSH.a)*k;TSH.b+=(b-TSH.b)*k}TSH.t=T;
 // a fighter who leaps out of it is let out at once; only coming back is slow
 TSH.a=Math.min(TSH.a,a+.03);TSH.b=Math.max(TSH.b,b-.03);return[TSH.a,TSH.b]}
// draw one of the chip's layers into another of another size
function tshTo(k,w,h,src,sw,sh){const s=GX.L[src];gxTo(k,w,h,true);ctx.imageSmoothingEnabled=true;ctx.globalAlpha=1;ctx.drawImage(s,0,0,sw,sh,0,0,w,h)}
// the plain pen pays for every copy of the screen: it reads only the two soft bands, at a quarter, and lays two pictures, not three
function tshPen(a,b){const w=cw,h=ch,W=Math.max(1,w>>2),H=Math.max(1,h>>2),w2=Math.max(1,w>>4),h2=Math.max(1,h>>4),C=(k,x,y)=>{let c=TSH.cv[k];if(!c)c=TSH.cv[k]=document.createElement('canvas');if(c.width!==x||c.height!==y){c.width=x;c.height=y}const g=c.getContext('2d');g.imageSmoothingEnabled=true;return[c,g]};
 const[A,g]=C('pa',W,H),[E,q]=C('pb',w2,h2),top=Math.round(a*h),bot=Math.round(b*h);if(top>2)g.drawImage(cv,0,0,w,top,0,0,W,top/4);if(h-bot>2)g.drawImage(cv,0,bot,w,h-bot,0,bot/4,W,(h-bot)/4);q.drawImage(A,0,0,w2,h2);
 ctx.save();ctx.imageSmoothingEnabled=true;const out=!!BGAT[cur.id],fall=TSH.fall*clamp(.2+.75*w/h,.55,1),N=8;
 for(const[y0,y1,t]of[[0,top,1],[bot,h,0]]){if(y1-y0<3)continue;const m=t?out?TSH.sky:TSH.far:TSH.near,u=i=>m/2*clamp((t?y1-(y0+(y1-y0)*(i+.5)/N):(y1-y0)*(i+.5)/N)/h/fall,0,1);
  for(const[I,iw,s,n]of[[A,W,4,0],[E,w2,16,1]])for(let i=0;i<N;i++){const al=clamp((u(i)-n*.55)*(n?1.1:1.9),0,1),p=Math.round(y0+(y1-y0)*i/N),r=Math.round(y0+(y1-y0)*(i+1)/N);if(al<.02||r<=p)continue;ctx.globalAlpha=al;ctx.drawImage(I,0,p/s,iw,(r-p)/s,0,p,w,r-p)}}
 ctx.restore();ctx.imageSmoothingEnabled=false}
function tshDraw(){const[a,b]=tshBand();if(!GX.on)return tshPen(a,b);const w=cw,h=ch,D=n=>[Math.max(1,Math.round(w/n)),Math.max(1,Math.round(h/n))],s2=D(2),s4=D(4),s8=D(8),s16=D(16),out=!!BGAT[cur.id];
 ctx.save();
 // down by halves, then up again by halves, so nothing shows its squares
 tshTo('k2',...s2,'M',w,h);tshTo('k4',...s4,'k2',...s2);tshTo('k8',...s8,'k4',...s4);tshTo('k16',...s16,'k8',...s8);
 tshTo('m8',...s8,'k16',...s16);tshTo('m4',...s4,'m8',...s8);      // the softest
 tshTo('l4',...s4,'k8',...s8);tshTo('j2',...s2,'k4',...s4);         // the middle one, and the lightest
 gxTo('M',cw,ch,false);ctx.restore();ctx.save();ctx.imageSmoothingEnabled=true;
 const L=[['j2',s2],['l4',s4],['m4',s4]],N=TSH.n,fall=TSH.fall*clamp(.2+.75*cw/ch,.55,1),lay=(y0,y1,top)=>{if(y1-y0<.004)return;const far=top?out?TSH.sky:TSH.far:TSH.near,H=y1-y0,
   soft=y=>{const d=(top?y1-y:y-y0)/fall,k=clamp(d,0,1);return far*k*(1.35-.35*k)};
  for(let l=0;l<3;l++){const S=L[l][0],[sw,sh]=L[l][1],I=GX.L[S];for(let i=0;i<N;i++){const q0=Math.round((y0+H*i/N)*h),q1=Math.round((y0+H*(i+1)/N)*h);if(q1<=q0)continue;const al=clamp(soft((q0+q1)/2/h)-l,0,1);if(al<.01||soft((q0+q1)/2/h)-l>=2&&l<2)continue;ctx.globalAlpha=al;ctx.drawImage(I,0,q0/h*sh,sw,(q1-q0)/h*sh,0,q0,w,q1-q0)}}
  // lights out of focus spread: a little of the softest picture added to itself
  if(TSH.glow){const I=GX.L.m4;ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const q0=Math.round((y0+H*i/8)*h),q1=Math.round((y0+H*(i+1)/8)*h),al=TSH.glow*clamp(soft((q0+q1)/2/h)/2.6,0,1)*(top&&out?.3:1);if(q1<=q0||al<.01)continue;ctx.globalAlpha=al;ctx.drawImage(I,0,q0/h*s4[1],s4[0],(q1-q0)/h*s4[1],0,q0,w,q1-q0)}ctx.globalCompositeOperation='source-over'}};
 lay(0,a,true);lay(b,1,false);ctx.restore();ctx.imageSmoothingEnabled=false}
{const f=tiltShift;tiltShift=function(){if(tiltOn&&BTL.st&&btHere()&&C3.active){tshDraw();tshHaze()}else{TSH.a=null;f()}}}
// the breath of haze at the far edge, as everywhere else outdoors
function tshHaze(){if(cur.indoor||cur.dark)return;const am=ambient();if(am<=.6)return;const g=ctx.createLinearGradient(0,0,0,ch*.4);g.addColorStop(0,'rgba(220,230,255,'+(.1*(am-.6)/.4).toFixed(3)+')');g.addColorStop(1,'rgba(220,230,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch*.4)}
