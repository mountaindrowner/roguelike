// ================= the graphics chip draws the whole frame =================
// The game is written against the browser's 2D pen (`ctx`). That pen is slow in a way that has nothing to do with how sharp the
// picture is: every order is recorded, replayed and synchronised, and pictures were passed back and forth between it and the
// chip (the 3D models) every frame. GX.ctx is a stand-in for the pen with the same words (drawImage, fillRect, paths, gradients,
// text, the blend modes the game uses), which only writes corners into a list and hands the list to the chip a few times a frame.
// Every sprite is sent to the chip once, onto a shared sheet. The 3D ground is one picture laid down in perspective by the chip.
// If the chip is not available, or anything goes wrong, the game goes on with the plain pen: every drawing routine works with both.
const CTX2D=ctx;
const GX={ok:null,on:false,gl:null,L:{},pages:[],epoch:1,frame:0,big:[],errs:0,ups:0,draws:0,cur:null,want:null,rest:false};
try{GX.want=localStorage.getItem('cott_gx')}catch(e){}// '0' never, '1' always, otherwise the game decides
const GXN=4096,GXST=7,GXPAGE=2048;// quads to a list, numbers to a corner (x y w u v colour spare), sheet size

function gxInit(){if(GX.ok!==null)return GX.ok;GX.ok=false;if(GX.want==='0')return false;
  try{if(!b3Init())return false;const gl=GX.gl=B3.gl;
    // a browser without a graphics chip only pretends to have one, and that is slower than the pen
    if(GX.want!=='1'&&/swiftshader|llvmpipe|software|basic render/i.test(gxChip()))return false;if(gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096)return false;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
    const v=sh(gl.VERTEX_SHADER,'attribute vec3 aP;attribute vec2 aT;attribute vec4 aC;uniform vec2 uV;varying vec2 vT;varying vec4 vC;void main(){vT=aT;vC=aC;gl_Position=vec4((aP.x/uV.x*2.-1.)*aP.z,(1.-aP.y/uV.y*2.)*aP.z,0.,aP.z);}');
    const f=sh(gl.FRAGMENT_SHADER,'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform sampler2D uT;varying vec2 vT;varying vec4 vC;void main(){gl_FragColor=texture2D(uT,vT)*vC;}');
    gl.attachShader(pr,v);gl.attachShader(pr,f);gl.bindAttribLocation(pr,0,'aP');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('gx '+gl.getProgramInfoLog(pr));
    GX.pr=pr;GX.aP=gl.getAttribLocation(pr,'aP');GX.aT=gl.getAttribLocation(pr,'aT');GX.aC=gl.getAttribLocation(pr,'aC');GX.uV=gl.getUniformLocation(pr,'uV');GX.uT=gl.getUniformLocation(pr,'uT');
    GX.buf=new ArrayBuffer(GXN*4*GXST*4);GX.f=new Float32Array(GX.buf);GX.u=new Uint32Array(GX.buf);GX.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,GX.vb);gl.bufferData(gl.ARRAY_BUFFER,GX.buf.byteLength,gl.DYNAMIC_DRAW);
    const ix=new Uint16Array(GXN*6);for(let i=0,j=0;i<GXN*4;i+=4){ix[j++]=i;ix[j++]=i+1;ix[j++]=i+2;ix[j++]=i;ix[j++]=i+2;ix[j++]=i+3}GX.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,GX.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
    // a picture that is painted on again after it was sent has to be sent again: count the strokes on every canvas from here on
    const P=CanvasRenderingContext2D.prototype;if(!GX.wrap)for(const k of['drawImage','fillRect','clearRect','strokeRect','putImageData','fill','stroke','fillText','strokeText']){const o=P[k];P[k]=function(...a){const c=this.canvas;if(c._gx)c._v=(c._v|0)+1;return o.apply(this,a)}}
    GX.wrap=1;const c=B3.cv;c.id='gv';cv.parentNode.insertBefore(c,cv);
    GX.scr=document.createElement('canvas').getContext('2d');GX.ctx=new GxPen();GX.ok=true}
  catch(e){console.warn('plain drawing:',e&&e.message);GX.ok=false}
  return GX.ok}
function gxChip(){try{const g=B3.gl,x=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER))}catch(e){return''}}
// put the chip aside and draw with the pen, or take it up again; the picture is the same either way
function gxRest(v){GX.rest=v;cv.style.opacity=v?'':'0';if(B3.cv)B3.cv.style.display=v?'none':'block';GX.css='';B3.key='';C3.main=null}
// (the chip goes on drawing the models for the plain pen: it must be handed over clean, or it paints them where nobody looks)
function gxOff(why){console.warn('plain drawing:',why);gxI=0;if(GX.gl&&B3.pr&&!GX.gl.isContextLost())try{gxLend(null)}catch(e){}B3.key='';GX.ok=GX.on=false;ctx=CTX2D;C3.main=null;cv.style.opacity='';if(B3.cv)B3.cv.style.display='none'}

// ---------- pictures on the chip ----------
function gxTexNew(w,h,data){const gl=GX.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);if(data)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,data);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);return{t,w,h,lin:false}}
// a sheet: small pictures on shelves. The first 4x4 corner is plain white, for anything that is only a colour
function gxPage(){const p=gxTexNew(GXPAGE,GXPAGE);p.page=1;p.x=6;p.y=0;p.h1=6;const gl=GX.gl;gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,4,4,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(64).fill(255));GX.pages.push(p);return p}
function gxSrc(s){if(s._lay)return s;const w=s.width||0,h=s.height||0;if(!w||!h)return null;const gl=GX.gl;let e=s._gx;const v=s._v|0;
  if(e&&e.w===w&&e.h===h&&(e.big||e.ep===GX.epoch)){if(e.v!==v){gxFlush();gl.bindTexture(gl.TEXTURE_2D,e.tex.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,e.x,e.y,gl.RGBA,gl.UNSIGNED_BYTE,s);e.v=v;GX.ups++}e.f=GX.frame;return e}
  GX.ups++;if(e&&e.big){gl.deleteTexture(e.tex.t);e.dead=1}
  if(w<=GXPAGE-8&&h<=300&&w*h<=450000){let p=GX.pages[GX.pages.length-1]||gxPage();if(p.x+w+2>GXPAGE){p.x=0;p.y+=p.h1;p.h1=0}
    if(p.y+h+2>GXPAGE){if(GX.pages.length>=8){gxFlush();for(const q of GX.pages)gl.deleteTexture(q.t);GX.pages=[];GX.epoch++}p=gxPage();if(p.x+w+2>GXPAGE){p.x=0;p.y=6;p.h1=0}}
    gl.bindTexture(gl.TEXTURE_2D,p.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,p.x+1,p.y+1,gl.RGBA,gl.UNSIGNED_BYTE,s);e={tex:p,x:p.x+1,y:p.y+1,w,h,v,ep:GX.epoch,f:GX.frame};p.x+=w+2;p.h1=Math.max(p.h1,h+2)}
  else{gxFlush();e={tex:gxTexNew(w,h,s),x:0,y:0,w,h,v,big:1,f:GX.frame,s};GX.big.push(e)}
  return s._gx=e}
// a layer the chip draws into, and can then draw from: rows run upward in it, hence flip
function gxLay(k,w,h,depth){let l=GX.L[k];if(l&&l.w===w&&l.h===h)return l;const gl=GX.gl;gxFlush();if(l){gl.deleteTexture(l.tex.t);gl.deleteFramebuffer(l.fb);if(l.rb)gl.deleteRenderbuffer(l.rb)}
  const tex=gxTexNew(w,h),fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex.t,0);let rb=null;
  if(depth){rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_STENCIL,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_STENCIL_ATTACHMENT,gl.RENDERBUFFER,rb)}
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('layer '+k+' '+w+'x'+h);
  l=GX.L[k]={_lay:1,k,tex,fb,rb,w,h,width:w,height:h,x:0,y:0,flip:1};if(GX.cur)gl.bindFramebuffer(gl.FRAMEBUFFER,GX.cur.fb);return l}
function gxTo(k,w,h,clear){const l=gxLay(k,w,h),gl=GX.gl;gxFlush();GX.cur=l;gl.bindFramebuffer(gl.FRAMEBUFFER,l.fb);gl.viewport(0,0,w,h);GX.set=false;if(clear){gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}return l}
// a copy of part of what is being drawn on, as a picture to draw from
function gxGrab(k,x,y,w,h){const gl=GX.gl;gxFlush();const c=GX.cur,l=gxLay(k,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,c.fb);gl.bindTexture(gl.TEXTURE_2D,l.tex.t);gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,x,c.h-y-h,w,h);return l}

// ---------- the list of corners ----------
let gxI=0,gxT=null,gxB='',gxS=false;
function gxFlush(){if(!gxI)return;const gl=GX.gl;
  if(!GX.set){GX.set=true;gl.useProgram(GX.pr);gl.disable(gl.DEPTH_TEST);gl.disable(gl.SCISSOR_TEST);gl.enable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(GX.uT,0);gl.uniform2f(GX.uV,GX.cur.w,GX.cur.h);
    for(let i=0;i<8;i++)if(i!==GX.aP&&i!==GX.aT&&i!==GX.aC)gl.disableVertexAttribArray(i);gl.enableVertexAttribArray(GX.aP);gl.enableVertexAttribArray(GX.aT);gl.enableVertexAttribArray(GX.aC);
    gl.bindBuffer(gl.ARRAY_BUFFER,GX.vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,GX.ib);const s=GXST*4;gl.vertexAttribPointer(GX.aP,3,gl.FLOAT,false,s,0);gl.vertexAttribPointer(GX.aT,2,gl.FLOAT,false,s,12);gl.vertexAttribPointer(GX.aC,4,gl.UNSIGNED_BYTE,true,s,20)}
  gl.bindTexture(gl.TEXTURE_2D,gxT.t);if(gxT.lin!==gxS){gxT.lin=gxS;const m=gxS?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,m)}
  if(gxB==='lighter')gl.blendFunc(gl.ONE,gl.ONE);else if(gxB==='multiply')gl.blendFunc(gl.DST_COLOR,gl.ONE_MINUS_SRC_ALPHA);else if(gxB==='copy')gl.blendFunc(gl.ONE,gl.ZERO);else gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  // a fresh piece of memory each time, so the chip never has to finish with the last list before this one can be written
  gl.bufferData(gl.ARRAY_BUFFER,GX.f.subarray(0,gxI*4*GXST),gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,gxI*6,gl.UNSIGNED_SHORT,0);GX.draws++;gxI=0}
// something else is about to use the chip's memory: draw what is listed, and name everything again afterwards
function gxFree(){if(GX.on&&GX.gl){gxFlush();GX.set=false}}
function gxBatch(tex,comp,smooth){if(tex!==gxT||comp!==gxB||smooth!==gxS||gxI>=GXN){gxFlush();gxT=tex;gxB=comp;gxS=smooth}}
function gxV(o,x,y,w,u,v,c){const f=GX.f;f[o]=x;f[o+1]=y;f[o+2]=w;f[o+3]=u;f[o+4]=v;GX.u[o+5]=c}
function gxQ(x0,y0,x1,y1,x2,y2,x3,y3,u0,v0,u1,v1,c){const o=gxI*4*GXST;gxV(o,x0,y0,1,u0,v0,c);gxV(o+GXST,x1,y1,1,u1,v0,c);gxV(o+GXST*2,x2,y2,1,u1,v1,c);gxV(o+GXST*3,x3,y3,1,u0,v1,c);gxI++}
// a plain colour can share the list with whatever sheet is in use, as every sheet has a white corner
function gxPlain(comp){if(gxT&&gxT.page&&gxB===comp&&gxI&&gxI<GXN)return;gxBatch(GX.pages[GX.pages.length-1]||gxPage(),comp,false)}
const GXW=2/GXPAGE;
function gxTri(a,b,c,ca,cb,cc){const o=gxI*4*GXST;gxV(o,a[0],a[1],1,GXW,GXW,ca);gxV(o+GXST,b[0],b[1],1,GXW,GXW,cb);gxV(o+GXST*2,c[0],c[1],1,GXW,GXW,cc);gxV(o+GXST*3,c[0],c[1],1,GXW,GXW,cc);gxI++}
const gxPack=(r,g,b,a)=>{const k=a*255;return(Math.round(k)<<24|Math.round(b*a)<<16|Math.round(g*a)<<8|Math.round(r*a))>>>0};
const GXC=new Map();
function gxCol(s){let c=GXC.get(s);if(c)return c;if(GXC.size>6000)GXC.clear();let m;
  if(s[0]==='#'){const h=s.length<6?[...s.slice(1)].map(q=>q+q).join(''):s.slice(1);const n=parseInt(h.slice(0,6),16);c=[n>>16,n>>8&255,n&255,h.length>6?parseInt(h.slice(6,8),16)/255:1]}
  else if(m=/^rgba?\(([^)]+)\)/.exec(s)){const p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);c=[p[0],p[1],p[2],p.length>3?Math.max(0,Math.min(1,p[3])):1]}
  else{GX.scr.fillStyle='#000';GX.scr.fillStyle=s;const q=GX.scr.fillStyle;c=q===s?[0,0,0,1]:gxCol(q)}
  GXC.set(s,c);return c}

// ---------- gradients ----------
class GxGrad{constructor(k,p){this.k=k;this.p=p;this.s=[]}addColorStop(o,c){this.s.push([o,gxCol(c),c]);this.sig=null}}
const gxMix=(a,b,t)=>{// blended the way the pen does it: in plain colour, then weighed by its strength
  return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t]};
function gxClip(P,ax,ay,k,keep){const R=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=(a[0]*ax+a[1]*ay-k)*keep,db=(b[0]*ax+b[1]*ay-k)*keep;if(da>=0)R.push(a);if(da>=0!==db>=0){const t=da/(da-db);R.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return R}
const GXR=new Map();
function gxRadial(G,x,y,w,h){const sig=G.sig||(G.sig=G.p.map(v=>v.toFixed(1)).join()+G.s.map(s=>s[0].toFixed(2)+s[2]).join()),key=sig+'|'+[x,y,w,h].map(v=>v.toFixed(1)).join();let c=GXR.get(key);if(c){GXR.delete(key);GXR.set(key,c);return c}
  if(GXR.size>=24){const k=GXR.keys().next().value;c=GXR.get(k);GXR.delete(k)}else c=document.createElement('canvas');
  const q=Math.min(1,160/Math.max(w,h)),W=Math.max(2,Math.ceil(w*q)),H=Math.max(2,Math.ceil(h*q));if(c.width!==W||c.height!==H){c.width=W;c.height=H}else c.getContext('2d').clearRect(0,0,W,H);
  const g=c.getContext('2d'),r=g.createRadialGradient(...G.p);for(const s of G.s)r.addColorStop(s[0],s[2]);g.save();g.scale(W/w,H/h);g.translate(-x,-y);g.fillStyle=r;g.fillRect(x,y,w,h);g.restore();GXR.set(key,c);return c}

// ---------- the pen ----------
const GXK=['globalAlpha','globalCompositeOperation','fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','font','textAlign','textBaseline','imageSmoothingEnabled','dash'];
class GxPen{
  constructor(){this.st=[];this.P=[];this.reset()}
  reset(){this.globalAlpha=1;this.globalCompositeOperation='source-over';this.fillStyle='#000';this.strokeStyle='#000';this.lineWidth=1;this.lineCap='butt';this.lineJoin='miter';this.font='10px sans-serif';this.textAlign='start';this.textBaseline='alphabetic';this.imageSmoothingEnabled=false;this.dash=null;this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0;this.st.length=0;this.P.length=0}
  get canvas(){return GX.cur}
  save(){const o=[this.a,this.b,this.c,this.d,this.e,this.f];for(const k of GXK)o.push(this[k]);this.st.push(o)}
  restore(){const o=this.st.pop();if(!o)return;this.a=o[0];this.b=o[1];this.c=o[2];this.d=o[3];this.e=o[4];this.f=o[5];for(let i=0;i<GXK.length;i++)this[GXK[i]]=o[6+i]}
  setTransform(a,b,c,d,e,f){if(typeof a==='object'){f=a.f;e=a.e;d=a.d;c=a.c;b=a.b;a=a.a}this.a=a;this.b=b;this.c=c;this.d=d;this.e=e;this.f=f}
  getTransform(){return{a:this.a,b:this.b,c:this.c,d:this.d,e:this.e,f:this.f}}
  transform(a,b,c,d,e,f){const A=this.a,B=this.b,C=this.c,D=this.d;this.a=A*a+C*b;this.b=B*a+D*b;this.c=A*c+C*d;this.d=B*c+D*d;this.e+=A*e+C*f;this.f+=B*e+D*f}
  translate(x,y){this.e+=this.a*x+this.c*y;this.f+=this.b*x+this.d*y}
  scale(x,y){this.a*=x;this.b*=x;this.c*=y;this.d*=y}
  rotate(r){const c=Math.cos(r),s=Math.sin(r);this.transform(c,s,-s,c,0,0)}
  setLineDash(d){this.dash=d&&d.length?d.slice():null}
  createLinearGradient(...p){return new GxGrad('l',p)}
  createRadialGradient(...p){return new GxGrad('r',p)}
  measureText(t){GX.scr.font=this.font;return GX.scr.measureText(t)}
  clearRect(x,y,w,h){const o=this.globalCompositeOperation,a=this.globalAlpha,f=this.fillStyle;this.globalCompositeOperation='copy';this.globalAlpha=1;this.fillStyle='rgba(0,0,0,0)';GxPen.prototype.fillRect.call(this,x,y,w,h);this.globalCompositeOperation=o;this.globalAlpha=a;this.fillStyle=f}
  drawImage(s,p,q,r,t,x,y,w,h){let sx=0,sy=0,sw=s.width,sh=s.height;if(x===undefined){x=p;y=q;w=r===undefined?sw:r;h=t===undefined?sh:t}else{sx=p;sy=q;sw=r;sh=t}
    const al=this.globalAlpha;if(al<=0||!sw||!sh)return;const e=gxSrc(s);if(!e)return;
    // the pen leaves out what lies outside the picture; so must this, or it would show the neighbours on the sheet
    if(sx<0||sy<0||sx+sw>e.w||sy+sh>e.h){const kx=w/sw,ky=h/sh,x1=Math.min(e.w,sx+sw),y1=Math.min(e.h,sy+sh),x0=Math.max(0,sx),y0=Math.max(0,sy);if(x1<=x0||y1<=y0)return;x+=(x0-sx)*kx;y+=(y0-sy)*ky;w=(x1-x0)*kx;h=(y1-y0)*ky;sx=x0;sy=y0;sw=x1-x0;sh=y1-y0}
    const A=this.a,B=this.b,C=this.c,D=this.d,E=this.e,F=this.f,X=A*x+C*y+E,Y=B*x+D*y+F,ux=A*w,uy=B*w,vx=C*h,vy=D*h;
    // off the picture altogether
    const X1=X+ux,X2=X1+vx,X3=X+vx,Y1=Y+uy,Y2=Y1+vy,Y3=Y+vy,W=GX.cur.w,H=GX.cur.h;if(Math.max(X,X1,X2,X3)<0||Math.min(X,X1,X2,X3)>W||Math.max(Y,Y1,Y2,Y3)<0||Math.min(Y,Y1,Y2,Y3)>H)return;
    const T=e.tex;gxBatch(T,this.globalCompositeOperation,this.imageSmoothingEnabled);const u0=(e.x+sx)/T.w,u1=(e.x+sx+sw)/T.w;let v0=(e.y+sy)/T.h,v1=(e.y+sy+sh)/T.h;if(e.flip){v0=1-v0;v1=1-v1}const k=al>=1?255:Math.round(al*255);
    gxQ(X,Y,X1,Y1,X2,Y2,X3,Y3,u0,v0,u1,v1,(k<<24|k<<16|k<<8|k)>>>0)}
  fillRect(x,y,w,h){const s=this.fillStyle;if(typeof s!=='string'){this._grad([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],s);return}
    const c=gxCol(s),al=c[3]*this.globalAlpha;if(al<=0&&this.globalCompositeOperation!=='copy')return;gxPlain(this.globalCompositeOperation);const A=this.a,B=this.b,C=this.c,D=this.d,X=A*x+C*y+this.e,Y=B*x+D*y+this.f,ux=A*w,uy=B*w,vx=C*h,vy=D*h;
    gxQ(X,Y,X+ux,Y+uy,X+ux+vx,Y+uy+vy,X+vx,Y+vy,GXW,GXW,GXW,GXW,gxPack(c[0],c[1],c[2],Math.min(1,al)))}
  // a convex shape, in the pen's own coordinates, filled with a gradient
  _grad(P,G){if(!(G instanceof GxGrad)||!G.s.length||P.length<3)return;const co=this.globalCompositeOperation,al=this.globalAlpha,M=p=>[this.a*p[0]+this.c*p[1]+this.e,this.b*p[0]+this.d*p[1]+this.f];
    if(G.k==='r'){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,o=this.imageSmoothingEnabled;if(!(w>0&&h>0))return;this.imageSmoothingEnabled=true;{const I=gxRadial(G,x,y,w,h);/* half a dot inside: its neighbours on the sheet are clear, and would leave a pale rim */GxPen.prototype.drawImage.call(this,I,.5,.5,Math.max(1,I.width-1),Math.max(1,I.height-1),x,y,w,h)}this.imageSmoothingEnabled=o;return}
    const[x0,y0,x1,y1]=G.p,dx=x1-x0,dy=y1-y0,l2=dx*dx+dy*dy;if(!l2)return;const ax=dx/l2,ay=dy/l2,k0=x0*ax+y0*ay,S=G.s,at=p=>p[0]*ax+p[1]*ay-k0;
    const band=(lo,hi,a,b)=>{let Q=P;if(lo!==null)Q=gxClip(Q,ax,ay,k0+lo,1);if(hi!==null&&Q.length)Q=gxClip(Q,ax,ay,k0+hi,-1);if(Q.length<3)return;gxPlain(co);
      const V=Q.map(p=>{const t=lo===null||hi===null||hi<=lo?0:Math.max(0,Math.min(1,(at(p)-lo)/(hi-lo))),c=gxMix(a,b,t);return[M(p),gxPack(c[0],c[1],c[2],c[3]*al)]});for(let i=1;i+1<V.length;i++){if(gxI>=GXN)gxPlain(co);gxTri(V[0][0],V[i][0],V[i+1][0],V[0][1],V[i][1],V[i+1][1])}};
    band(null,S[0][0],S[0][1],S[0][1]);for(let i=0;i+1<S.length;i++)band(S[i][0],S[i+1][0],S[i][1],S[i+1][1]);const z=S[S.length-1];band(z[0],null,z[1],z[1])}
  beginPath(){this.P=[]}
  _pt(x,y){return[this.a*x+this.c*y+this.e,this.b*x+this.d*y+this.f]}
  moveTo(x,y){this.P.push([this._pt(x,y)])}
  lineTo(x,y){if(!this.P.length)this.P.push([]);this.P[this.P.length-1].push(this._pt(x,y))}
  closePath(){const p=this.P[this.P.length-1];if(p&&p.length>1){p.closed=1;const n=[p[0]];n.auto=1;this.P.push(n)}}
  rect(x,y,w,h){const p=[this._pt(x,y),this._pt(x+w,y),this._pt(x+w,y+h),this._pt(x,y+h)];p.closed=1;this.P.push(p)}
  // curves, as short straight pieces (from the last corner, which is already on the screen's own scale)
  _cv(p,n){const L=this.P[this.P.length-1]||(this.P.push([]),this.P[this.P.length-1]),q=p.map(a=>this._pt(a[0],a[1]));const a=L.length?L[L.length-1]:q[0];if(!L.length)L.push(a);
    for(let i=1;i<=n;i++){const t=i/n,u=1-t,w=q.length===2?[u*u,2*u*t,t*t]:[u*u*u,3*u*u*t,3*u*t*t,t*t*t];L.push(a.map((v,k)=>v*w[0]+q.reduce((s,c,j)=>s+c[k]*w[j+1],0)))}}
  quadraticCurveTo(a,b,x,y){this._cv([[a,b],[x,y]],10)}
  bezierCurveTo(a,b,c,d,x,y){this._cv([[a,b],[c,d],[x,y]],14)}
  arc(x,y,r,a0,a1,cc){GxPen.prototype.ellipse.call(this,x,y,r,r,0,a0,a1,cc)}
  ellipse(x,y,rx,ry,ro,a0,a1,cc){let d=a1-a0;const T=Math.PI*2;if(cc){if(d>0)d-=T*Math.ceil(d/T);if(d<=-T)d=-T}else{if(d<0)d+=T*Math.ceil(-d/T);if(d>=T-.001)d=T}
    const s=Math.sqrt(Math.abs(this.a*this.d-this.b*this.c)),n=Math.max(8,Math.min(64,Math.ceil(Math.sqrt(Math.max(rx,ry)*s)*4*Math.abs(d)/T))),full=Math.abs(d)>=T-.001,co=Math.cos(ro||0),si=Math.sin(ro||0);let p=this.P[this.P.length-1];if(!p||full||p.auto){p=[];this.P.push(p)}
    for(let i=0;i<(full?n:n+1);i++){const a=a0+d*i/n,X=Math.cos(a)*rx,Y=Math.sin(a)*ry;p.push(this._pt(x+X*co-Y*si,y+X*si+Y*co))}if(full)p.closed=1}
  fill(){const s=this.fillStyle,g=typeof s!=='string';let c=0;if(!g){const q=gxCol(s),al=q[3]*this.globalAlpha;if(al<=0)return;c=gxPack(q[0],q[1],q[2],Math.min(1,al))}
    for(const P0 of this.P){const P=P0.filter((p,i)=>!i||Math.abs(p[0]-P0[i-1][0])+Math.abs(p[1]-P0[i-1][1])>1e-4);if(P.length<3)continue;
      if(g){const D=this.a*this.d-this.b*this.c;if(!D)continue;const inv=p=>{const x=p[0]-this.e,y=p[1]-this.f;return[(this.d*x-this.c*y)/D,(this.a*y-this.b*x)/D]};
        if(s.k==='r'||gxConvex(P))GxPen.prototype._grad.call(this,P.map(inv),s);else for(const t of gxEars(P))GxPen.prototype._grad.call(this,t.map(inv),s);continue}
      gxPlain(this.globalCompositeOperation);if(gxConvex(P))for(let i=1;i+1<P.length;i++){if(gxI>=GXN)gxPlain(this.globalCompositeOperation);gxTri(P[0],P[i],P[i+1],c,c,c)}else for(const t of gxEars(P)){if(gxI>=GXN)gxPlain(this.globalCompositeOperation);gxTri(t[0],t[1],t[2],c,c,c)}}}
  stroke(){const q=gxCol(typeof this.strokeStyle==='string'?this.strokeStyle:'#fff'),al=q[3]*this.globalAlpha;if(al<=0)return;const c=gxPack(q[0],q[1],q[2],Math.min(1,al)),s=Math.sqrt(Math.abs(this.a*this.d-this.b*this.c))||1,hw=Math.max(.5,this.lineWidth*s/2);
    for(const P of this.P){if(P.length<2)continue;let L=[P];if(this.dash)L=gxDash(P,this.dash.map(d=>d*s));for(const l of L)this._line(l,hw,c)}}
  // one unbroken ribbon, so a see-through line is not darker at its joints
  _line(P,hw,c){const co=this.globalCompositeOperation,Q=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>.01);let n=Q.length;if(n<2)return;const cl=P.closed&&n>2;if(cl&&Math.hypot(Q[0][0]-Q[n-1][0],Q[0][1]-Q[n-1][1])<.01){Q.pop();n--}
    if(!cl&&this.lineCap!=='butt'){const e=(a,b)=>{const l=Math.hypot(a[0]-b[0],a[1]-b[1]);return[a[0]+(a[0]-b[0])/l*hw,a[1]+(a[1]-b[1])/l*hw]};const a=e(Q[0],Q[1]),b=e(Q[n-1],Q[n-2]);Q[0]=a;Q[n-1]=b}
    const no=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[-y/l,x/l]},E=[];
    for(let i=0;i<n;i++){const p=Q[i],a=i?no(Q[i-1],p):cl?no(Q[n-1],p):null,b=i<n-1?no(p,Q[i+1]):cl?no(p,Q[0]):null;let x,y;if(a&&b){x=a[0]+b[0];y=a[1]+b[1];const l=x*x+y*y,m=l<.3?1:2/l;x*=m;y*=m}else{const m=a||b;x=m[0];y=m[1]}E.push([p[0]+x*hw,p[1]+y*hw,p[0]-x*hw,p[1]-y*hw])}
    for(let i=0;i<(cl?n:n-1);i++){const a=E[i],b=E[(i+1)%n];gxPlain(co);gxQ(a[0],a[1],b[0],b[1],b[2],b[3],a[2],a[3],GXW,GXW,GXW,GXW,c)}}
  strokeRect(x,y,w,h){const o=this.P;this.P=[];GxPen.prototype.rect.call(this,x,y,w,h);GxPen.prototype.stroke.call(this);this.P=o}
  fillText(t,x,y){this._text(t,x,y,0)}
  strokeText(t,x,y){this._text(t,x,y,1)}
  // words are written once by the browser, at the size they are shown, then kept as a picture
  _text(t,x,y,st){t=String(t);const s=Math.sqrt(Math.abs(this.a*this.d-this.b*this.c))||1,m=/(\d+(?:\.\d+)?)px/.exec(this.font),px=m?+m[1]*s:10,font=this.font.replace(/(\d+(?:\.\d+)?)px/,px.toFixed(1)+'px'),col=st?this.strokeStyle:this.fillStyle,lw=st?this.lineWidth*s:0;if(typeof col!=='string')return;
    const key=[font,this.textAlign,this.textBaseline,col,lw.toFixed(1),st?this.lineJoin:'',t].join('|');let o=GXTX.get(key);if(o){GXTX.delete(key);GXTX.set(key,o)}else{
      if(GXTX.size>=160){const k=GXTX.keys().next().value;o=GXTX.get(k);GXTX.delete(k)}else o={c:document.createElement('canvas')};const c=o.c,g=c.getContext('2d');g.font=font;const w=Math.ceil(g.measureText(t).width+lw*2+6),h=Math.ceil(px*1.7+lw*2+4);
      const W=Math.ceil(w/16)*16,H=Math.ceil(h/8)*8;if(c.width!==W||c.height!==H){c.width=W;c.height=H}else g.clearRect(0,0,W,H);
      g.font=font;g.textAlign='left';g.textBaseline=this.textBaseline;g.lineJoin=this.lineJoin;o.ax=lw+3;o.ay=Math.ceil(px*1.2+lw+2);if(st){g.lineWidth=lw;g.strokeStyle=col;g.strokeText(t,o.ax,o.ay)}else{g.fillStyle=col;g.fillText(t,o.ax,o.ay)}
      const tw=g.measureText(t).width;o.dx=this.textAlign==='center'?tw/2:this.textAlign==='right'||this.textAlign==='end'?tw:0;GXTX.set(key,o)}
    const p=this._pt(x,y),k=[this.a,this.b,this.c,this.d,this.e,this.f],sm=this.imageSmoothingEnabled;this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0;this.imageSmoothingEnabled=false;
    GxPen.prototype.drawImage.call(this,o.c,Math.round(p[0]-o.dx-o.ax),Math.round(p[1]-o.ay));[this.a,this.b,this.c,this.d,this.e,this.f]=k;this.imageSmoothingEnabled=sm}}
const GXTX=new Map();
function gxConvex(P){let s=0;const n=P.length;if(n<4)return true;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],c=P[(i+2)%n],k=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(k)<1e-6)continue;if(!s)s=Math.sign(k);else if(Math.sign(k)!==s)return false}return true}
function gxEars(P){const R=[],Q=P.slice(),ar=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let S=0;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];S+=a[0]*b[1]-b[0]*a[1]}const s=S<0?-1:1;let guard=Q.length*3;
  while(Q.length>3&&guard-->0){let cut=false;for(let i=0;i<Q.length;i++){const a=Q[(i+Q.length-1)%Q.length],b=Q[i],c=Q[(i+1)%Q.length];if(ar(a,b,c)*s<=0)continue;if(Q.some(p=>p!==a&&p!==b&&p!==c&&ar(a,b,p)*s>=0&&ar(b,c,p)*s>=0&&ar(c,a,p)*s>=0))continue;R.push([a,b,c]);Q.splice(i,1);cut=true;break}if(!cut)break}
  if(Q.length===3)R.push(Q);return R}
function gxDash(P,D){const Q=P.closed?[...P,P[0]]:P,R=[];let k=0,left=D[0],on=true,cur=[Q[0]];for(let i=1;i<Q.length;i++){let a=Q[i-1];const b=Q[i];let l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(l>left){const t=left/l,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(on){cur.push(p);R.push(cur)}on=!on;cur=[p];l-=left;a=p;k=(k+1)%D.length;left=D[k]||1}left-=l;if(on)cur.push(b)}if(on&&cur.length>1)R.push(cur);return R}

// ---------- a frame ----------
// a new place starts with empty sheets, so they hold only what is drawn there
function gxFresh(){GX.fresh=false;for(const q of GX.pages)GX.gl.deleteTexture(q.t);GX.pages=[];for(const e of GX.big){if(!e.dead)GX.gl.deleteTexture(e.tex.t);if(e.s&&e.s._gx===e)e.s._gx=null}GX.big=[];GX.epoch++}
function gxBegin(){if(GX.ok===null)gxInit();if(!GX.ok||GX.rest){GX.on=false;return false}const gl=GX.gl,c=B3.cv;if(GX.fresh)gxFresh();GX.on=true;GX.frame++;GX.ups=GX.draws=0;
  if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}if(GX.css!==cv.style.cssText){GX.css=cv.style.cssText;c.style.width=cv.style.width;c.style.height=cv.style.height;c.style.imageRendering=cv.style.imageRendering;c.style.display='block';cv.style.opacity='0';GX.css=cv.style.cssText}
  gxI=0;gxT=null;GX.set=false;GX.cur=null;gxTo('M',cw,ch,false);ctx=GX.ctx;ctx.reset();
  // pictures of their own that nothing has asked for in ten seconds are let go
  if(GX.frame%300===0)GX.big=GX.big.filter(e=>{if(e.dead)return false;if(GX.frame-e.f>600){gl.deleteTexture(e.tex.t);e.s._gx=null;return false}return true});return true}
function gxEnd(){const gl=GX.gl;gxFlush();const m=GX.L.M;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cw,ch);GX.cur={w:cw,h:ch,fb:null};GX.set=false;gxBatch(m.tex,'copy',false);gxQ(0,0,cw,0,cw,ch,0,ch,0,1,1,0,0xffffffff);gxFlush();ctx=CTX2D}
// lend the chip to the 3D models' own program, and take it back
function gxLend(l){const gl=GX.gl;gxFlush();GX.set=false;gl.useProgram(B3.pr);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);gl.bindFramebuffer(gl.FRAMEBUFFER,l?l.fb:null)}
function gxBack(){const gl=GX.gl,c=GX.cur;gl.disable(gl.SCISSOR_TEST);GX.set=false;if(c){gl.bindFramebuffer(gl.FRAMEBUFFER,c.fb);gl.viewport(0,0,c.w,c.h)}}
// a world layer laid onto the ground: four corners in true perspective, and the chip does the rest
function gxGround(k,smooth){const l=GX.L[k];if(!l)return;if(cur.land&&!LND.flat&&cur.rise){landLay(k,smooth);return}if(C3.a){trnGround(l,smooth);return}const al=ctx.globalAlpha,bx=C3.bx,by=C3.by,x1=bx+C3.bw;let y1=by+C3.bh;const lim=C3.ty+C3.D*.97/(C3.k*C3.cp);y1=Math.min(y1,lim);gxBatch(l.tex,ctx.globalCompositeOperation,!!smooth);
  const c=Math.round(al*255),col=(c<<24|c<<16|c<<8|c)>>>0,o=gxI*4*GXST,P=(i,x,y)=>gxV(o+GXST*i,c3X(x,y),c3Y(y),(C3.D-c3Rel(y)*C3.cp)/C3.D,(x-bx)/l.w,1-(y-by)/l.h,col);P(0,bx,by);P(1,x1,by);P(2,x1,y1);P(3,bx,y1);gxI++}
// what is under the hero's spot, laid back over whatever hides them, soft at the edge
function gxSpot(l,x,y,cx,cy,r,al){gxBatch(l.tex,'source-over',false);const n=24,pt=(a,q)=>{const X=cx+Math.cos(a)*q,Y=cy+Math.sin(a)*q;return[X,Y,(X-x)/l.w,1-(Y-y)/l.h]},K=al||.78,k=Math.round(K*255),ci=(k<<24|k<<16|k<<8|k)>>>0;
  const Z=(o,p,c)=>gxV(o,Math.max(x,Math.min(x+l.w,p[0])),Math.max(y,Math.min(y+l.h,p[1])),1,Math.max(0,Math.min(1,p[2])),Math.max(0,Math.min(1,p[3])),c);
  for(let i=0;i<n;i++){if(gxI+2>=GXN)gxFlush();const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,A=pt(a,r*.25),B=pt(b,r*.25),C=pt(b,r),D=pt(a,r),O=pt(0,0);let o=gxI*4*GXST;Z(o,O,ci);Z(o+GXST,A,ci);Z(o+GXST*2,B,ci);Z(o+GXST*3,B,ci);gxI++;o=gxI*4*GXST;Z(o,A,ci);Z(o+GXST,B,ci);Z(o+GXST*2,C,0);Z(o+GXST*3,D,0);gxI++}}
