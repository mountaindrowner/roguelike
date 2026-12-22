// ================= 3D buildings (HD-2D): real walls and roofs, painted in pixel art =================
// Tumbledown's houses are small models: boxes for walls, gables and hips for roofs, posts, beams, chimneys, doors and
// windows. Every face is textured at one texel per world pixel, so they sit with the sprites around them. Through the 3D
// camera each model is drawn live, through the same lens as everything else, so its sides turn as you walk past. The flat
// camera gets a picture of the same model (drawn once, straight on), so both cameras, the collision tiles and the
// decoration rules all agree on where a building is and how big it is.
// Units: x is world x; z is world y on the ground (z = y * TW/TH, so a tile is 24 x 24); h is height in sprite pixels.
const B3={ok:null,gl:null,cv:null,pr:null,L:{},tex:{},sp:TH/TW,cp:Math.sqrt(1-(TH/TW)*(TH/TW)),k:TW/TH,mesh:new Map(),ids:0,key:''};
const B3SUN=(()=>{const x=-.4,y=.75,z=.6,l=Math.hypot(x,y,z);return[x/l,y/l,z/l]})();
// what each paint is made of: 1 iron, 2 water, 3 glass, 4 glazed (tile, slate), 5 masonry and plaster (moss, rain streaks), 6 wood (less so)
// 7 thatch and straw, 8 cloth (fades and stains), 9 clay and bone (lichen)
const B3MAT={p_iron:1,p_bars:1,p_water:2,win:3,winS:3,tile:4,slate:4,ridge:4,stone:5,stoneD:5,plaster:5,boardW:5,wattle:5,forge:5,
  planks:6,wood:6,woodL:6,shingle:6,door:6,doorH:6,doorO:6,shut:6,sign:6,logs:6,p_crate:6,p_barrel:6,p_kegs:6,p_wheel:6,p_bark:6,p_logE:6,
  thatch:7,p_hay:7,p_straw:7,p_wicker:7,canvas:8,banner:8,flap:8,sail:8,p_awn:8,p_val:8,p_cloth:8,p_sack:8,p_pot:9,p_skull:9,p_bone:9};
const b3n=v=>{const l=Math.hypot(v[0],v[1],v[2]);return v.map(x=>x/l)},b3mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// the light of the hour: the sun swings from east to west and is low, long and gold at either end; by night a cool moon.
// Overall brightness stays near what it was, because the scene's own grade and darkness already do the dimming.
function b3LightNow(){const m=(typeof minuteOf==='function'?minuteOf():720)%1440,f=(m-360)/840,fc=Math.max(0,Math.min(1,f)),e=Math.sin(Math.PI*fc),az=Math.cos(Math.PI*fc),gold=Math.pow(1-e,1.7);
  const D={sun:b3n([az*.95,.2+.95*e,.36]),c:b3mix([.57,.55,.47],[1,.55,.22],gold),a:b3mix([.46,.49,.58],[.34,.35,.54],gold),day:1};
  const N={sun:b3n([-.35,.75,.45]),c:[.17,.21,.34],a:[.5,.54,.68],day:0},w=Math.max(0,Math.min(1,(Math.min(f,1-f)+.035)/.06));
  return{sun:b3n(b3mix(N.sun,D.sun,w)),c:b3mix(N.c,D.c,w),a:b3mix(N.a,D.a,w),day:w,gold:gold*w,key:Math.round(m/3)}}
B3.noon={sun:B3SUN,c:[.57,.55,.47],a:[.46,.49,.58],day:1,gold:0,key:-1};
function b3SetLight(Lt,lights){const gl=B3.gl,U=B3.L;gl.uniform3fv(U.uSun,Lt.sun);gl.uniform3fv(U.uSunC,Lt.c);gl.uniform3fv(U.uAmb,Lt.a);gl.uniform3fv(U.uFix,Lt.a.map((v,i)=>(v+Lt.c[i]*.45)/.75));gl.uniform1f(U.uDay,Lt.day);
  const n=Math.min(12,lights.length),P=new Float32Array(48),C=new Float32Array(36);for(let i=0;i<n;i++){P.set(lights[i].p,i*4);C.set(lights[i].c,i*3)}gl.uniform1f(U.uNL,n);if(n){gl.uniform4fv(U.uL,P);gl.uniform3fv(U.uLC,C)}}
// lamps, lit windows and fires that throw light on the models near them, after dark: the twelve nearest the middle of the view, lamps and fires first
function b3Lamps(todo){const dk=typeof ambient==='function'?1-ambient():0;if(dk<.22)return[];const k=Math.min(1,(dk-.22)*1.6)*2.8,out=[],cx=C3.tx,cz=C3.ty*B3.k;
  for(const b of todo){const M=b.m3M;if(M.wins&&!M.cen){const lamp=b.p3==='prop';for(const w of M.wins)out.push({p:lamp?[w[0],w[1],w[2],46]:[w[0],w[1]-4,w[2]+10,30],c:lamp?[1.05*k,.7*k,.36*k]:[.8*k,.52*k,.26*k],w:lamp?.45:1})}
    if(M.fire)for(const w of M.fire)out.push({p:[w[0],w[1],w[2],38],c:[1.1*k,.55*k,.2*k],w:.45})}
  for(const o of out)o.d=Math.hypot(o.p[0]-cx,o.p[2]-cz)*o.w;out.sort((a,b)=>a.d-b.d);return out.slice(0,12)}


// ---------- the GL side ----------
function b3Init(){if(B3.ok!==null)return B3.ok;B3.ok=false;
  try{const c=document.createElement('canvas');c.width=8;c.height=8;
    const gl=c.getContext('webgl',{alpha:true,antialias:false,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)return false;
    const vs=`attribute vec3 aP;attribute vec2 aT;attribute vec4 aE;attribute float aS;attribute vec3 aN;attribute float aMt;
uniform vec4 uC;uniform vec4 uC2;uniform vec2 uV;uniform vec4 uO;uniform float uM;
varying vec2 vT;varying vec4 vE;varying float vS;varying float vH;varying vec3 vN;varying vec3 vW;varying float vMt;
void main(){vT=aT;vE=aE;vS=aS;vH=aP.y*uC2.w;vN=aN;vW=vec3(aP.x,vH,aP.z);vMt=aMt;float sp=uC2.z,cp=uC2.w,rel=aP.z-uC2.y,ht=aP.y/cp;
 if(uM>.5){float X=aP.x-uO.x,Y=aP.z*sp-aP.y-uO.y,dz=(-rel*cp-ht*sp)/1200.;gl_Position=vec4(X/uV.x*2.-1.,1.-Y/uV.y*2.,dz,1.);}
 else{float d=uC.y-rel*cp-ht*sp;float X=uC.z+uC.x*(aP.x-uC2.x)/d,Y=uC.w-uC.x*(aP.y-rel*sp)/d;
  float n=20.,f=8000.;float zn=(f+n)/(f-n)-2.*n*f/(f-n)/d;gl_Position=vec4((X/uV.x*2.-1.)*d,(1.-Y/uV.y*2.)*d,zn*d,d);}}`;
    // flat light per face, and a dark line one texel in from every edge: the outline pixel art has, in 3D
    // light: the hour's sun (its angle and colour) over a sky fill; lamps and lit windows near by; a glint off iron, water and glass;
    // and before the light, the wear of years laid on the paint by what each surface is made of (see b3 weathering in DECISIONS.md).
    // Wear is placed per model pixel from where the pixel is in the world, so it stays crisp and runs on across neighbouring faces.
    const fs=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uT;uniform vec3 uSun;uniform vec3 uSunC;uniform vec3 uAmb;uniform vec3 uFix;uniform float uDay;uniform float uNL;uniform vec4 uL[12];uniform vec3 uLC[12];
varying vec2 vT;varying vec4 vE;varying float vS;varying float vH;varying vec3 vN;varying vec3 vW;varying float vMt;
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
bool is(float m,float k){return abs(m-k)<.5;}
void main(){vec4 c=texture2D(uT,vT);if(c.a<.5)discard;
 if(vS>1.9){gl_FragColor=vec4(c.rgb*1.12,1.);return;}
 float W=abs(vE.z),e=min(min(vE.x,W-vE.x),min(vE.y,vE.w-vE.y));vec3 n=normalize(vN);float m=vMt,h=vH,up=n.y;
 vec2 uv=abs(n.y)>.92?vec2(vW.x,vW.z*.5):abs(n.x)>abs(n.z)?vec2(vW.z*.5,vW.y-vW.x*sign(n.x)*step(.2,up)):vec2(vW.x,vW.y-vW.z*.5*sign(n.z)*step(.2,up));vec2 px=floor(uv);
 float cell=h2(px),big=vn(px/41.+3.1),f=vn(px/5.3)*.62+vn(px/2.2+7.)*.38,lum=dot(c.rgb,vec3(.3,.5,.2));
 bool hard=(m>3.5&&m<6.5)||is(m,9.);vec3 a=c.rgb;
 vec3 moss=mix(vec3(.3,.42,.17),vec3(.5,.57,.25),h2(floor(px/2.)+5.))*(.5+1.15*lum);float fm=vn(px/3.4+1.3)*.62+h2(px+.5)*.38;
 if(m>.5){
  // mud splashed up from the ground, with a ragged top
  float lip=2.2+2.6*h2(vec2(px.x,1.))+2.*big;if(h<lip&&up<.5)a=mix(a,a*vec3(.6,.5,.4),.2+.5*(1.-h/lip));
  // edges and corners worn pale where hands, weather and carts have rubbed them
  if(hard&&vE.z>0.&&e>=1.&&e<2.6&&cell>.5)a=mix(a,a*1.18+.03,.8);
  // moss and grime on what faces the sky: roofs, ledges, the well rim, tops of walls, rails and crates
  if(hard||is(m,7.)){float k=smoothstep(.3,.9,up)*(.45+.8*big)*(.35+.85*vn(px/11.+9.));if(fm<k*.72)a=mix(a,moss,.75);else if(fm<k*.75+.07)a*=.84;}
  // and green creeping up from the foot of walls and posts
  if((is(m,5.)||is(m,6.))&&up<.5){float g=1.-smoothstep(0.,4.+6.*big,h);if(fm<g*.75)a=mix(a,moss*.85,.6);}
  // lichen: pale yellow-green and rust-orange freckles on stone, tile and clay
  if(is(m,4.)||is(m,5.)||is(m,9.)){float l=h2(floor(px/vec2(2.,1.))+11.);if(l>.982-.02*big)a=mix(a,l>.993?vec3(.82,.56,.3):vec3(.8,.79,.55),.7);}
  // hairline cracks in masonry and plaster: thin contours of a slow noise, only in some stretches of wall
  if(is(m,5.)&&up<.6){float cn=vn(px/6.5+17.);if(abs(cn-.5)<.028&&vn(px/23.+5.)>.56)a*=.58;}
  // rain streaks down from the tops of walls and boards
  if((is(m,5.)||is(m,6.))&&up<.5){float s=step(.8,h2(vec2(px.x,3.)))*smoothstep(vE.w*.3,vE.w,vE.y)*(.5+.5*h2(vec2(px.x,floor(px.y/3.))));a*=1.-.17*s;}
  // ivy climbing some walls in ragged columns, thinning to a few leaves at its top
  if(is(m,5.)&&up<.3){float iv=vn(vec2(px.x/15.,2.7+floor(vW.z/60.))),top=(iv-.6)*170.*(.55+big);
   if(iv>.6&&h<top+3.*h2(px)){float lf=h2(floor(px/2.)+23.);if(lf>.3+.4*smoothstep(top*.5,top,h))a=mix(vec3(.15,.27,.11),vec3(.33,.47,.19),lf*lf)*(cell>.85?1.25:1.);}}
  // wood greys to silver where the sun and rain reach it most, and rots dark at the foot
  if(is(m,6.)){float sv=clamp(.35*up+.3*big+h/90.,0.,.7);a=mix(a,vec3(lum*1.08,lum*1.06,lum*1.02),sv*.6);if(h<3.5&&cell>.4)a*=.82;}
  // rust on iron: blotches, speckles and drips below them
  if(is(m,1.)){float r=f-.3*big;if(r<.38||cell>.93||(h2(vec2(px.x,9.))>.75&&vn(vec2(px.x*.5,px.y/7.))<.35))a=mix(a,vec3(.5,.26,.13)*(.75+.5*cell),.65);}
  // thatch and straw: sodden dark clumps
  if(is(m,7.)&&f<.33)a*=vec3(.7,.68,.58);
  // cloth: faded by the sun on top, water-marked below
  if(is(m,8.)){a=mix(a,vec3(lum)*1.05+.05,.12+.28*smoothstep(.2,.9,up));if(f<.22)a*=.84;if(h<6.&&cell>.6)a*=.88;}
 }
 vec3 lit=vS<0.?(uAmb+uSunC*max(0.,dot(n,uSun)))*(-vS):uFix*vS;vec3 col=a*lit;
 if(vE.z>0.&&e<1.)col*=.5;
 col*=.66+.34*smoothstep(0.,14.,h);
 if(m>.5&&m<4.5){vec3 hv=normalize(uSun+vec3(0.,.5,.86));float sp=m<1.5?14.:m<2.5?50.:m<3.5?36.:7.,ks=m<1.5?.7:m<2.5?1.:m<3.5?.55:.16;
  float pane=m>2.5&&m<3.5?smoothstep(.3,.55,lum):1.;if(is(m,1.))ks*=step(.4,f-.3*big);col+=uSunC*pow(max(0.,dot(n,hv)),sp)*ks*1.7*uDay*pane;
  if(m>2.5&&m<3.5)col=mix(col,vec3(.72,.84,.96)*(uAmb+uSunC*.4),.24*uDay*pane);}
 for(int i=0;i<12;i++){if(float(i)>=uNL)break;vec3 d=uL[i].xyz-vW;float r2=dot(d,d),q=uL[i].w*uL[i].w;col+=a*uLC[i]*(q/(q+r2))*max(.2,dot(n,normalize(d)));}
 gl_FragColor=vec4(col,1.);}`;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
    const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
    for(const n of['aP','aT','aE','aS','aN','aMt'])B3.L[n]=gl.getAttribLocation(pr,n);for(const n of['uC','uC2','uV','uO','uM','uT','uSun','uSunC','uAmb','uFix','uDay','uNL','uL','uLC'])B3.L[n]=gl.getUniformLocation(pr,n);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
    B3.gl=gl;B3.cv=c;B3.pr=pr;b3Textures();if(typeof b3Textures2==='function')b3Textures2();if(typeof p3Textures==='function')p3Textures();B3.ok=true}
  catch(e){console.warn('3D buildings off:',e&&e.message);B3.ok=false}
  return B3.ok}
function b3Tex(name,c,rep){const gl=B3.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
  B3.tex[name]={t,w:c.width,h:c.height,c}}

// ---------- the paint: every material, drawn as pixel art ----------
function b3C(h,k){const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'}
function b3Paint(w,h,seed,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),R=rng(seed);
  const F=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,ww,hh)},P=(x,y,col)=>{g.fillStyle=col;g.fillRect(((x%w)+w)%w,((y%h)+h)%h,1,1)},pick=a=>a[(R()*a.length)|0];
  fn({g,R,F,P,pick,w,h});return c}
// stones laid in courses; wraps left to right so it tiles
function b3Stone(seed,cols,mortar,ch){return b3Paint(64,64,seed,({R,F,P,pick})=>{F(0,0,64,64,mortar);
  for(let r=0;r<64/ch;r++){let x=-((R()*10)|0);const y=r*ch;while(x<64){const sw=8+((R()*10)|0),c=pick(cols),k=.92+R()*.16;
    for(let xx=1;xx<sw;xx++)for(let yy=1;yy<ch;yy++){const t=yy===1?1.14:yy===ch-1?.8:xx===1?1.06:xx===sw-1?.88:1;P(x+xx,y+yy,b3C(c,k*t*(R()<.06?.9:1)))}
    if(R()<.3)P(x+2+((R()*(sw-4))|0),y+2+((R()*(ch-3))|0),b3C(c,.7));x+=sw}}})}
function b3Textures(){const T=(n,c,r)=>b3Tex(n,c,r);
  T('stone',b3Stone(11,['#9a9284','#8a8476','#a8a092','#7e786c','#948a7a'],'#4a463e',8),1);
  T('stoneD',b3Stone(12,['#6e6458','#62584e','#7a6e60','#585048','#6a5e50'],'#2e2a26',7),1);
  T('plaster',b3Paint(64,64,13,({R,F,P})=>{F(0,0,64,64,'#e4d4ae');for(let i=0;i<520;i++)P((R()*64)|0,(R()*64)|0,R()<.6?'#d6c49c':'#efe2c0');
    for(let k=0;k<5;k++){let x=(R()*64)|0,y=(R()*64)|0;for(let s=0;s<6+R()*8;s++){P(x,y,'#b8a47e');x+=R()<.5?1:0;y+=1;if(R()<.3)x--}}
    const px=(R()*40)|0,py=(R()*40)|0;F(px,py,9,6,'#c8b48e');for(let yy=0;yy<6;yy+=3)for(let xx=(yy%2)*2;xx<9;xx+=4)F(px+xx,py+yy,3,2,'#a86a4c')}),1);
  T('planks',b3Paint(64,64,14,({R,F,P,pick})=>{for(let b=0;b<8;b++){const c=pick(['#8e5c36','#84542f','#966440','#7c4e2c']),x=b*8;F(x,0,8,64,c);F(x,0,1,64,'#3e2616');F(x+1,0,1,64,b3C(c,1.1));
    for(let s=0;s<5;s++){const gx=x+2+((R()*5)|0),gy=(R()*64)|0,gl=6+((R()*16)|0);for(let y=0;y<gl;y++)P(gx,gy+y,b3C(c,.84))}
    const j=(R()*64)|0;F(x+1,j,7,1,'#4a2e1a');if(R()<.6){const kx=x+3+((R()*3)|0),ky=(R()*60)|0;P(kx,ky,'#4a2e1a');P(kx+1,ky,'#4a2e1a');P(kx,ky+1,'#5a3820')}
    P(x+4,j+2,'#2a2a2a');P(x+4,j-2,'#2a2a2a')}}),1);
  T('wattle',b3Paint(64,64,15,({R,F,P})=>{F(0,0,64,64,'#bca070');for(let i=0;i<700;i++)P((R()*64)|0,(R()*64)|0,R()<.5?'#ac9060':'#ccb27e');
    for(let k=0;k<4;k++){const y0=(R()*60)|0,x0=(R()*40)|0;for(let r=0;r<3;r++)for(let x=0;x<16;x++)P(x0+x,y0+r*2+((x>>2)%2),'#7a5e3a')}
    for(let x=0;x<64;x++){if(R()<.5)P(x,63,'#8a6e46');if(R()<.3)P(x,62,'#9a7e54')}}),1);
  T('wood',b3Paint(16,16,16,({R,F,P})=>{F(0,0,16,16,'#5e3c24');for(let s=0;s<10;s++){const x=(R()*16)|0,y=(R()*16)|0;for(let k=0;k<5;k++)P(x,y+k,'#46291a')}for(let s=0;s<6;s++)P((R()*16)|0,(R()*16)|0,'#74502e')}),1);
  T('woodL',b3Paint(16,16,17,({R,F,P})=>{F(0,0,16,16,'#7a5232');for(let s=0;s<10;s++){const x=(R()*16)|0,y=(R()*16)|0;for(let k=0;k<5;k++)P(x+k,y,'#5e3c24')}}),1);
  // roofs: v runs from the ridge (top of the texture) down to the eaves
  T('tile',b3Paint(64,64,18,({R,F,P,pick})=>{F(0,0,64,64,'#5a2218');for(let r=0;r<8;r++){const y=r*8,o=(r%2)*4;for(let x=-o;x<64;x+=8){const c=pick(['#b4503a','#a84832','#c05a40','#9c4430','#b85838']);
    for(let xx=1;xx<8;xx++)for(let yy=0;yy<7;yy++){if(yy===6&&(xx===1||xx===7))continue;const t=yy<2?1.12:yy>4?.84:xx<3?1.05:1;P(x+xx,y+yy,b3C(c,t))}
    if(R()<.07){P(x+3,y+3,'#6a7a3a');P(x+4,y+4,'#7a8a44');P(x+3,y+4,'#56662e')}}}}),1);
  T('slate',b3Paint(64,64,19,({R,F,P,pick})=>{F(0,0,64,64,'#262a32');for(let r=0;r<64/6;r++){const y=r*6;let x=-((R()*6)|0);while(x<64){const sw=6+((R()*4)|0),c=pick(['#5c6676','#66707e','#525c6a','#707a88','#5a6270']);
    for(let xx=1;xx<sw;xx++)for(let yy=0;yy<5;yy++)P(x+xx,y+yy,b3C(c,yy===0?1.12:yy===4?.82:1));if(R()<.08)P(x+2,y+2,'#8a9068');x+=sw}}}),1);
  T('shingle',b3Paint(64,64,20,({R,F,P,pick})=>{F(0,0,64,64,'#3a2414');for(let r=0;r<8;r++){const y=r*8;let x=-((R()*7)|0);while(x<64){const sw=5+((R()*5)|0),c=pick(['#8a6040','#7e5636','#946a48','#74502e','#6a4a2c']);
    for(let xx=1;xx<sw;xx++)for(let yy=0;yy<7;yy++)P(x+xx,y+yy,b3C(c,yy<1?1.15:yy>5?.78:1));if(R()<.1)for(let yy=1;yy<6;yy++)P(x+2,y+yy,b3C(c,.8));if(R()<.06){P(x+2,y+3,'#6a7a3a');P(x+3,y+3,'#7a8a44')}x+=sw}}}),1);
  T('thatch',b3Paint(64,64,21,({R,F,P,pick})=>{F(0,0,64,64,'#a88848');for(let x=0;x<64;x++){let y=0;while(y<64){const L=3+((R()*7)|0),c=pick(['#c8a45a','#a88440','#d8b86a','#987838','#b8944c','#8c7a5a']);for(let k=0;k<L;k++)P(x,y+k,c);y+=L}}
    for(let y=0;y<64;y+=16){let r=0;for(let x=0;x<64;x++){if(R()<.35)r=(R()*3)|0;const e=y+13+r;P(x,e,'#7a6030');P(x,e+1,'#8a6c38');if(R()<.5)P(x,e-1,'#94763e');P(x,y+((x*7)%3===0?1:0),'#dcc078')}}
    for(let i=0;i<40;i++){const x=(R()*64)|0,y=(R()*64)|0;P(x,y,'#7a8648')}}),1);
  T('canvas',b3Paint(64,64,22,({R,F,P})=>{for(let x=0;x<64;x+=8){F(x,0,8,64,(x/8)%2?'#2e7c7a':'#e4d8b4')}for(let i=0;i<300;i++){const x=(R()*64)|0,y=(R()*64)|0;P(x,y,'rgba(60,40,20,.15)')}}),1);
  T('soot',b3Paint(8,8,23,({F})=>{F(0,0,8,8,'#3a3430');F(2,2,4,4,'#141010')}),1);
  T('ridge',b3Paint(16,8,24,({F,P,R})=>{F(0,0,16,8,'#6a2a1e');for(let x=0;x<16;x+=4){F(x,1,3,5,'#9c4430');P(x,1,'#c05a40')}}),1);
  // details: drawn to the size of their face, not repeated
  T('door',b3Paint(22,36,30,({F,P})=>{F(0,0,22,36,'#3a2414');for(let b=0;b<4;b++){F(2+b*4.5|0,2,4,34,['#7a4c2c','#6e4428','#845432','#704628'][b])}
    for(const y of[8,26]){F(2,y,18,2,'#2a2624');for(let x=4;x<20;x+=4)P(x,y,'#6a6660')}F(16,18,2,2,'#c8a040');P(16,18,'#f0d070');F(0,0,22,2,'#4a2e1a');F(0,0,2,36,'#4a2e1a');F(20,0,2,36,'#4a2e1a')}));
  T('doorH',b3Paint(34,48,31,({g,F,P})=>{F(0,0,34,48,'#6e6658');for(let y=0;y<48;y+=6)for(let x=(y/6)%2*5;x<34;x+=10)F(x,y,1,6,'#4a463e');
    g.clearRect(0,0,34,10);g.fillStyle='#6e6658';g.beginPath();g.ellipse(17,12,17,12,0,Math.PI,0);g.fill();g.fillStyle='#4a463e';g.fillRect(0,12,34,1);
    g.fillStyle='#3a2414';g.beginPath();g.ellipse(17,14,13,10,0,Math.PI,0);g.fill();F(4,14,26,34,'#3a2414');
    for(let b=0;b<6;b++)F(5+b*4,13,3,35,['#7a4c2c','#6e4428','#845432','#704628','#7a4c2c','#6a4226'][b]);F(16,10,2,38,'#2a1810');
    for(const y of[20,38]){F(5,y,24,2,'#2a2624');for(let x=6;x<29;x+=3)P(x,y,'#7a766e')}F(13,28,2,3,'#c8a040');F(19,28,2,3,'#c8a040')}));
  T('doorO',b3Paint(26,36,32,({F,P,R})=>{F(0,0,26,36,'#4a3a2a');F(2,2,22,34,'#1c120c');for(let y=20;y<36;y++)for(let x=3;x<23;x++)if(R()<(y-20)/22)P(x,y,R()<.5?'#a8401c':'#d8762a');F(0,0,26,2,'#2e2a26')}));
  T('win',b3Paint(14,16,33,({F,P})=>{F(0,0,14,16,'#3a2414');F(2,2,10,11,'#f0c060');F(2,2,5,5,'#ffe4a0');F(7,8,5,5,'#d89640');F(6,2,2,11,'#4a2e1a');F(2,7,10,1,'#4a2e1a');F(0,13,14,3,'#8a6440');F(0,13,14,1,'#a88058')}));
  T('winS',b3Paint(10,14,34,({F})=>{F(0,0,10,14,'#3a2414');F(2,2,6,9,'#f0c060');F(2,2,3,4,'#ffe4a0');F(5,6,3,5,'#d89640');F(4,2,1,9,'#4a2e1a');F(0,11,10,3,'#8a6440')}));
  T('shut',b3Paint(6,16,35,({F})=>{F(0,0,6,16,'#2e5a3a');F(1,1,4,14,'#3e7a4a');F(1,4,4,1,'#2e5a3a');F(1,11,4,1,'#2e5a3a');F(1,1,1,14,'#4e9058')}));
  T('banner',b3Paint(12,32,36,({g,F,P})=>{F(0,0,12,28,'#5a2a7a');F(0,0,12,2,'#c8a040');F(0,0,1,28,'#7a44a0');F(11,0,1,28,'#3e1c56');
    F(4,8,4,1,'#e8c860');F(5,9,2,3,'#e8c860');F(4,12,4,1,'#e8c860');F(5,13,2,3,'#e8c860');F(4,16,4,1,'#e8c860');
    for(let x=0;x<12;x++){const d=x<6?x:11-x;F(x,28,1,Math.max(0,4-d),'#5a2a7a')}P(0,27,'#c8a040');P(11,27,'#c8a040')}));
  T('sign',b3Paint(20,14,37,({F,P})=>{F(0,0,20,14,'#3a2414');F(1,1,18,12,'#8a5a34');F(1,1,18,1,'#a87444');
    F(7,3,5,7,'#f0e0a0');F(9,3,4,5,'#8a5a34');F(8,2,3,1,'#f0e0a0');F(8,10,3,1,'#f0e0a0');P(14,4,'#f0e0a0');P(15,3,'#f0e0a0');P(15,5,'#f0e0a0');P(16,4,'#f0e0a0')}));
  T('forge',b3Paint(16,12,38,({F,P})=>{F(0,0,16,12,'#2e2a26');F(2,2,12,9,'#e8862a');F(3,3,10,4,'#ffd060');F(5,4,6,2,'#fff0b0');F(2,9,12,2,'#a8401c');F(7,2,2,9,'#2e2a26')}));
  T('flowers',b3Paint(16,6,39,({F,P,R})=>{F(0,2,16,4,'#5c3a22');F(0,2,16,1,'#7a5232');for(let x=0;x<16;x++){P(x,1,R()<.5?'#3e7a3a':'#4e9a44');if(R()<.45)P(x,0,['#e84a6a','#f0d040','#f4f0f0','#a060d0'][(R()*4)|0]);else if(R()<.5)P(x,0,'#3e7a3a')}}));
  T('emblem',b3Paint(16,10,40,({F,P})=>{F(0,0,16,10,'#5a2a7a');F(0,9,16,1,'#c8a040');F(6,2,4,1,'#e8c860');F(7,3,2,2,'#e8c860');F(6,5,4,1,'#e8c860');F(7,6,2,2,'#e8c860');F(5,8,6,1,'#e8c860')}));
  T('flap',b3Paint(16,28,41,({g,F})=>{F(0,0,16,28,'#e4d8b4');g.fillStyle='#1c140c';g.beginPath();g.moveTo(8,4);g.lineTo(14,28);g.lineTo(2,28);g.fill();F(7,4,2,24,'#2e7c7a')}));
}

// ---------- the joinery: faces, boxes, gables and hips ----------
const b3sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],b3dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function b3Face(M,tex,pts,loc,W,H,o){o=o||{};const T=B3.tex[tex];if(!T)return;const cp=B3.cp,P=pts.map(p=>[p[0],p[1]/cp,p[2]]);
  const a=P[0],e1=b3sub(P[1],a),e2=b3sub(P[P.length-1],a);let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);
  const cen=[0,0,0];for(const p of P){cen[0]+=p[0]/P.length;cen[1]+=p[1]/P.length;cen[2]+=p[2]/P.length}const rf=o.ref||M.ref,ref=[rf[0],rf[1]/cp,rf[2]];
  if(Math.abs(n[1])>.2){if(n[1]<0)n=n.map(v=>-v)}else if(b3dot(n,b3sub(cen,ref))<0)n=n.map(v=>-v);
  const sh=o.sh!=null?o.sh:-(o.k||1),mt=B3MAT[tex]||0,arr=M.g[tex]||(M.g[tex]=[]),ol=o.ol===false?-1:1;
  const v=i=>{const p=pts[i],u=loc[i][0],w=loc[i][1];arr.push(p[0],p[1],p[2],(u+(o.u0||0))/T.w,(H-w+(o.v0||0))/T.h,u,w,ol*Math.max(W,.01),H,sh,n[0],n[1],n[2],mt);M.vs.push(p)};
  for(let i=1;i<pts.length-1;i++){v(0);v(i);v(i+1)}}
function b3Q(M,tex,a,b,c,d,W,H,o){b3Face(M,tex,[a,b,c,d],[[0,0],[W,0],[W,H],[0,H]],W,H,o)}
// a slope's length on screen, so roof texels stay square to the eye
const b3Len=(e,r)=>Math.max(Math.hypot(r[0]-e[0],(r[2]-e[2])*B3.sp-(r[1]-e[1])),.5*Math.hypot(r[0]-e[0],r[1]-e[1],r[2]-e[2]));
function b3Box(M,tex,x0,x1,h0,h1,z0,z1,o){o=o||{};const ref=[(x0+x1)/2,(h0+h1)/2,(z0+z1)/2],O=Object.assign({},o,{ref}),W=x1-x0,D=z1-z0,H=h1-h0;
  b3Q(M,tex,[x0,h0,z1],[x1,h0,z1],[x1,h1,z1],[x0,h1,z1],W,H,O);
  b3Q(M,tex,[x0,h0,z0],[x0,h0,z1],[x0,h1,z1],[x0,h1,z0],D,H,O);b3Q(M,tex,[x1,h0,z1],[x1,h0,z0],[x1,h1,z0],[x1,h1,z1],D,H,O);
  if(!o.noBack)b3Q(M,tex,[x1,h0,z0],[x0,h0,z0],[x0,h1,z0],[x1,h1,z0],W,H,O);
  if(o.top!==false)b3Q(M,o.top||tex,[x0,h1,z1],[x1,h1,z1],[x1,h1,z0],[x0,h1,z0],W,Math.max(1,D*B3.sp),O)}
// walls of a box with no lid: front, sides and back
function b3Walls(M,tex,x0,x1,h0,h1,z0,z1,o){b3Box(M,tex,x0,x1,h0,h1,z0,z1,Object.assign({top:false},o||{}))}
// a pitched roof whose ridge runs left to right, with gable walls under each end
function b3Gable(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,th=o.th||3,zm=(z0+z1)/2,half=(z1-z0)/2,sl=rise/half,He=H-ov*sl,Hr=H+rise,xa=x0-ov,xb=x1+ov,za=z0-ov,zb=z1+ov,W=xb-xa;
  const L=b3Len([xa,He,zb],[xa,Hr,zm]),Lb=b3Len([xa,He,za],[xa,Hr,zm]);
  b3Q(M,o.tex,[xa,He,zb],[xb,He,zb],[xb,Hr,zm],[xa,Hr,zm],W,L,{k:1.04});
  b3Q(M,o.tex,[xb,He,za],[xa,He,za],[xa,Hr,zm],[xb,Hr,zm],W,Lb);
  const E=o.edge||'wood';b3Q(M,E,[xa,He-th,zb],[xb,He-th,zb],[xb,He,zb],[xa,He,zb],W,th,{sh:.62});
  for(const x of[xa,xb]){const s=x===xa?-1:1,ref=[x-s*20,Hr*.6,zm];
    b3Q(M,E,[x,He-th,zb],[x,Hr-th,zm],[x,Hr,zm],[x,He,zb],L,th,{ref});b3Q(M,E,[x,Hr-th,zm],[x,He-th,za],[x,He,za],[x,Hr,zm],Lb,th,{ref})}
  if(o.ridge)b3Q(M,o.ridge,[xa,Hr-1,zm+3],[xb,Hr-1,zm+3],[xb,Hr+2,zm],[xa,Hr+2,zm],W,4,{k:1.02,ol:false});
  if(o.gtex)for(const x of[x0,x1]){const D=z1-z0;b3Face(M,o.gtex,[[x,H,z0],[x,H,z1],[x,Hr,zm]],[[0,0],[D,0],[D/2,rise]],D,rise,{v0:o.gv0||0})}
  return{He,Hr}}
// a pitched roof whose ridge runs toward the lens (porches, tents): gables face front and back
function b3GableZ(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,ovz=o.ovz==null?ov:o.ovz,th=o.th||3,xm=(x0+x1)/2,half=(x1-x0)/2,sl=rise/half,He=H-ov*sl,Hr=H+rise,xa=x0-ov,xb=x1+ov,za=z0-(o.noBackOv?0:ovz),zb=z1+ovz,D=zb-za;
  const L=b3Len([xa,He,zb],[xm,Hr,zb]);
  b3Q(M,o.tex,[xa,He,za],[xa,He,zb],[xm,Hr,zb],[xm,Hr,za],D,L);b3Q(M,o.tex,[xb,He,zb],[xb,He,za],[xm,Hr,za],[xm,Hr,zb],D,L);
  const E=o.edge||'wood',ref=[xm,Hr*.5,zb-20];b3Q(M,E,[xa,He-th,zb],[xm,Hr-th,zb],[xm,Hr,zb],[xa,He,zb],L,th,{ref});b3Q(M,E,[xm,Hr-th,zb],[xb,He-th,zb],[xb,He,zb],[xm,Hr,zb],L,th,{ref});
  if(o.gtex){const W=x1-x0;b3Face(M,o.gtex,[[x0,H,z1],[x1,H,z1],[xm,Hr,z1]],[[0,0],[W,0],[W/2,rise]],W,rise,{ref:[xm,H,z1-20]});
    if(o.back)b3Face(M,o.gtex,[[x1,H,z0],[x0,H,z0],[xm,Hr,z0]],[[0,0],[W,0],[W/2,rise]],W,rise,{ref:[xm,H,z0+20]})}
  return{He,Hr}}
// a hipped roof: four slopes, the short ends leaning in
function b3Hip(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,th=o.th||3,zm=(z0+z1)/2,half=(z1-z0)/2,sl=rise/half,He=H-ov*sl,Hr=H+rise,xa=x0-ov,xb=x1+ov,za=z0-ov,zb=z1+ov,W=xb-xa,D=zb-za;
  let r0=x0+half,r1=x1-half;if(r0>r1)r0=r1=(x0+x1)/2;
  const L=b3Len([xa,He,zb],[xa,Hr,zm]),Lb=b3Len([xa,He,za],[xa,Hr,zm]),Ls=Math.hypot(r0-xa,Hr-He);
  b3Face(M,o.tex,[[xa,He,zb],[xb,He,zb],[r1,Hr,zm],[r0,Hr,zm]],[[0,0],[W,0],[r1-xa,L],[r0-xa,L]],W,L,{k:1.04});
  b3Face(M,o.tex,[[xb,He,za],[xa,He,za],[r0,Hr,zm],[r1,Hr,zm]],[[0,0],[W,0],[xb-r0,Lb],[xb-r1,Lb]],W,Lb);
  b3Face(M,o.tex,[[xa,He,za],[xa,He,zb],[r0,Hr,zm]],[[0,0],[D,0],[zm-za,Ls]],D,Ls);
  b3Face(M,o.tex,[[xb,He,zb],[xb,He,za],[r1,Hr,zm]],[[0,0],[D,0],[zb-zm,Ls]],D,Ls);
  const E=o.edge||'wood',ek=o.ek||.62;b3Q(M,E,[xa,He-th,zb],[xb,He-th,zb],[xb,He,zb],[xa,He,zb],W,th,{k:ek});
  b3Q(M,E,[xa,He-th,za],[xa,He-th,zb],[xa,He,zb],[xa,He,za],D,th,{k:ek});b3Q(M,E,[xb,He-th,zb],[xb,He-th,za],[xb,He,za],[xb,He,zb],D,th,{k:ek});
  return{He,Hr}}
function b3Chimney(M,tex,x,z,w,d,h0,top){b3Box(M,tex,x-w/2,x+w/2,h0,top,z-d/2,z+d/2,{top:'soot'});b3Box(M,tex,x-w/2-1.5,x+w/2+1.5,top-3,top+1,z-d/2-1.5,z+d/2+1.5,{top:'soot'});M.chim=[x,top+2,z]}
// something flat on a wall: door, window, banner. face: 'f' front (z = at), 'l' or 'r' side (x = at)
function b3On(M,tex,face,at,c,h0,w,h,o){const e=.6;o=Object.assign({ref:M.ref},o||{});
  if(face==='f'){const z=at+e;b3Q(M,tex,[c-w/2,h0,z],[c+w/2,h0,z],[c+w/2,h0+h,z],[c-w/2,h0+h,z],w,h,o)}
  else if(face==='l'){const x=at-e;b3Q(M,tex,[x,h0,c-w/2],[x,h0,c+w/2],[x,h0+h,c+w/2],[x,h0+h,c-w/2],w,h,o)}
  else{const x=at+e;b3Q(M,tex,[x,h0,c+w/2],[x,h0,c-w/2],[x,h0+h,c-w/2],[x,h0+h,c+w/2],w,h,o)}}
function b3Window(M,face,at,c,h0,o){o=o||{};const t=o.small?'winS':'win',w=o.small?10:14,h=o.small?14:16;b3On(M,t,face,at,c,h0,w,h);
  (M.wins||(M.wins=[])).push(face==='f'?[c,h0+h*.5,at]:[at,h0+h*.5,c]);
  if(o.shut){b3On(M,'shut',face,at,c-w/2-3.5,h0+1,6,15,{k:.96});b3On(M,'shut',face,at,c+w/2+3.5,h0+1,6,15,{k:.96})}
  if(o.box&&face==='f')b3Box(M,'flowers',c-9,c+9,h0-4,h0+1,at,at+4,{top:'flowers',noBack:true,sh:.9})}
// the building's frame: corner posts, a beam at each floor and under the eaves
function b3Frame(M,x0,x1,z0,z1,hs,o){o=o||{};const t=o.tex||'wood',r=o.r||2.2;hs=hs.slice();hs[hs.length-1]-=2.5;// the top beam stays under the eaves
  for(const[x,z]of[[x0,z1],[x1,z1],[x0,z0],[x1,z0]])b3Box(M,t,x-r,x+r,hs[0],hs[hs.length-1],z-r,z+r,{noBack:true});
  for(const h of hs.slice(1)){b3Box(M,t,x0-1.2,x1+1.2,h-3,h,z1-.4,z1+1.2,{noBack:true});b3Box(M,t,x0-1.2,x0+.4,h-3,h,z0-1.2,z1+1.2,{noBack:true});b3Box(M,t,x1-.4,x1+1.2,h-3,h,z0-1.2,z1+1.2,{noBack:true})}
  if(o.studs)for(const[ha,hb]of o.studs)for(let x=x0+o.sx;x<x1-6;x+=o.sx)if(!o.skip||!o.skip(x,ha))b3Box(M,t,x-1.4,x+1.4,ha,hb,z1-.3,z1+.9,{noBack:true,top:false})}

// ---------- the houses ----------
// each model is built from its footprint: b.px is its middle, the front wall stands on the near edge of row b.y
const B3KIND={
  hall(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=66;M.ref=[cx,30,(z0+z1)/2];
    b3Box(M,'stone',x0-2,x1+2,0,14,z0-2,z1+2,{top:'stone'});b3Walls(M,'planks',x0,x1,14,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,H],{r:3});
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:52,ov:10,tex:'tile',gtex:'planks',th:4,ridge:'ridge'});
    b3Chimney(M,'stone',x1-30,z0+22,14,14,H,g.Hr+14);
    // the porch: two posts and a little roof of its own, ridge running out toward the square
    const pw=27,pz=z1+22;for(const x of[dx-pw,dx+pw])b3Box(M,'wood',x-2.5,x+2.5,0,42,pz-2.5,pz+2.5);b3Box(M,'wood',dx-pw-3,dx+pw+3,38,43,pz-2,pz+2,{noBack:true});
    b3GableZ(M,{x0:dx-pw-3,x1:dx+pw+3,z0:z1,z1:pz,H:43,rise:20,ov:5,ovz:5,noBackOv:1,tex:'tile',gtex:'plaster',th:3});
    b3On(M,'emblem','f',pz+.2,dx,45,16,10,{ref:[dx,45,z1]});
    b3Box(M,'stone',dx-pw-4,dx+pw+4,0,3,z1,pz+4,{top:'stone',noBack:true});
    b3On(M,'doorH','f',z1,dx,3,34,48);
    for(const s of[-1,1]){b3On(M,'banner','f',z1,dx+s*44,22,12,32);for(const c of[dx+s*68])if(c>x0+12&&c<x1-12)b3Window(M,'f',z1,c,22,{shut:0})}
    for(const side of['l','r'])for(const c of[z0+26,z1-24])b3Window(M,side,side==='l'?x0:x1,c,24)},
  long(M,f){const{x0,x1,z0,z1,cx,dx}=f,H1=30,H=62,j=4;M.ref=[cx,30,(z0+z1)/2];
    b3Walls(M,'stone',x0,x1,0,H1,z0,z1);b3Walls(M,'plaster',x0-1,x1+1,H1,H,z0,z1+j);
    b3Box(M,'wood',x0-2,x1+2,H1-2,H1+2,z0-1,z1+j+1,{noBack:true,top:'woodL'});
    b3Frame(M,x0-1,x1+1,z0,z1+j,[H1,H],{studs:[[H1+2,H-3]],sx:23,skip:(x)=>false});
    const g=b3Gable(M,{x0:x0-1,x1:x1+1,z0,z1:z1+j,H,rise:42,ov:8,tex:'shingle',gtex:'plaster',th:4});
    b3Chimney(M,'stone',x0+20,z0+16,14,12,H,g.Hr+10);
    b3On(M,'door','f',z1,dx,0,22,36);b3Box(M,'stone',dx-14,dx+14,0,3,z1,z1+6,{top:'stone',noBack:true});
    for(let c=x0+10.5;c<x1-6;c+=23){if(Math.abs(c-dx)>20)b3Window(M,'f',z1,c,10,{});b3Window(M,'f',z1+j,c,40,{small:1})}
    for(const side of['l','r'])b3Window(M,side,side==='l'?x0-1:x1+1,(z0+z1)/2,40,{small:1});
    // the hanging sign, sticking out from the wall on an iron arm
    const sx=dx+18;b3Box(M,'wood',sx-1,sx+1,46,48,z1+j,z1+j+16,{noBack:true});
    b3Q(M,'sign',[sx,30,z1+j+16],[sx,30,z1+j+2],[sx,44,z1+j+2],[sx,44,z1+j+16],20,14,{ref:[sx-20,37,z1+j+9],k:1.1})},
  smelter(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=46;M.ref=[cx,24,(z0+z1)/2];
    b3Walls(M,'stoneD',x0,x1,0,H,z0,z1);b3Box(M,'wood',x0-1,x1+1,H-4,H,z0-1,z1+1,{noBack:true,top:false});
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:24,ov:6,tex:'slate',gtex:'stoneD',th:3});
    // the forge stack, rising from the ground at the left end
    b3Box(M,'stoneD',x0-8,x0+16,0,g.Hr+30,z0+16,z0+40,{top:'soot'});b3Box(M,'stoneD',x0-10,x0+18,g.Hr+27,g.Hr+32,z0+14,z0+42,{top:'soot'});M.chim=[x0+4,g.Hr+33,z0+28];
    b3On(M,'doorO','f',z1,dx,0,26,36,{sh:2});b3On(M,'forge','f',z1,x0+16,16,16,12,{sh:2});b3On(M,'forge','f',z1,x1-16,16,16,12,{sh:2});
    b3Box(M,'stoneD',dx-16,dx+16,0,3,z1,z1+6,{top:'stoneD',noBack:true});
    b3Window(M,'r',x1,(z0+z1)/2,18,{small:1})},
  cottage(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=44,ri=f.flip;M.ref=[cx,24,(z0+z1)/2];
    b3Box(M,'stone',x0-1.5,x1+1.5,0,6,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'plaster',x0,x1,6,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,24,H],{studs:[[6,21],[27,H-3]],sx:22,skip:(x,h)=>Math.abs(x-dx)<14&&h<20});
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:36,ov:8,tex:'tile',gtex:'plaster',th:3,ridge:'ridge'});
    b3Chimney(M,'stone',ri?x0+18:x1-18,z0+18,12,12,H,g.Hr+10);
    b3On(M,'door','f',z1,dx,0,22,36);b3Box(M,'stone',dx-13,dx+13,0,3,z1,z1+6,{top:'stone',noBack:true});
    for(const c of[dx-28,dx+28])if(c>x0+10&&c<x1-10)b3Window(M,'f',z1,c,12,{shut:1,box:1});
    for(const side of['l','r'])b3Window(M,side,side==='l'?x0:x1,(z0+z1)/2,14,{shut:1})},
  thatch(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=36;M.ref=[cx,20,(z0+z1)/2];
    b3Box(M,'stone',x0-1.5,x1+1.5,0,5,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'wattle',x0,x1,5,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,H],{r:2.6});
    b3Chimney(M,'stone',x1-(z1-z0)/2-6,(z0+z1)/2,10,10,H,H+52);
    b3Hip(M,{x0,x1,z0,z1,H,rise:42,ov:12,tex:'thatch',edge:'thatch',th:7,ek:.7});
    b3On(M,'door','f',z1,dx,0,22,34);b3Box(M,'stone',dx-13,dx+13,0,3,z1,z1+5,{top:'stone',noBack:true});
    for(const c of[dx-30,dx+30])if(c>x0+8&&c<x1-8)b3Window(M,'f',z1,c,10,{small:1});
    b3Window(M,'l',x0,(z0+z1)/2,10,{small:1});b3Window(M,'r',x1,(z0+z1)/2+10,10,{small:1})}};
B3KIND.tentg=function(M,f){const{x0,x1,z0,z1,cx}=f,H=12;M.ref=[cx,14,(z0+z1)/2];
  b3Walls(M,'canvas',x0,x1,0,H,z0,z1);const g=b3GableZ(M,{x0,x1,z0,z1,H,rise:44,ov:3,ovz:3,tex:'canvas',gtex:'canvas',back:1,edge:'woodL',th:2});
  b3On(M,'flap','f',z1,cx,0,18,32,{ref:[cx,10,z0]});for(const z of[z0-3,z1+3])b3Box(M,'wood',cx-1.2,cx+1.2,g.Hr-2,g.Hr+9,z-1.2,z+1.2);
  b3Q(M,'banner',[cx,g.Hr+2,z1+4],[cx,g.Hr+2,z1+16],[cx,g.Hr+9,z1+16],[cx,g.Hr+9,z1+4],12,7,{ref:[cx-20,g.Hr,z1],ol:false});
  for(const s of[-1,1])b3Box(M,'woodL',cx+s*(x1-x0)/2+s*6-1,cx+s*(x1-x0)/2+s*6+1,0,8,z1-1,z1+1,{});
  M.skull=[cx,(H+g.Hr)/2+4,z1]};
function b3Kind(b){return typeof b.m3==='string'?b.m3:typeof b.s==='string'?b.s:''}
function b3Model(b){const kind=b3Kind(b),fn=B3KIND[kind];if(!fn)return null;
  const key=kind+'|'+b.px+'|'+b.py+'|'+b.wt+'|'+b.dep+'|'+b.x;let M=B3.mesh.get(key);if(M)return M;
  const k=B3.k,f={cx:b.px,dx:b.px+(b.ddx||0),x0:b.px-b.wt*TW/2+3,x1:b.px+b.wt*TW/2-3,z1:(b.y+1)*TH*k-3,z0:b.y0*TH*k+4,flip:(b.x+b.y)%2};
  M={g:{},vs:[],ref:[f.cx,20,(f.z0+f.z1)/2],chim:null,bufs:[]};fn(M,f);
  const gl=B3.gl;for(const t in M.g){const a=new Float32Array(M.g[t]),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);M.bufs.push({t,buf,n:a.length/14})}
  M.g=null;B3.mesh.set(key,M);return M}
function b3Bind(){const gl=B3.gl,L=B3.L,st=56;
  gl.enableVertexAttribArray(L.aP);gl.enableVertexAttribArray(L.aT);gl.enableVertexAttribArray(L.aE);gl.enableVertexAttribArray(L.aS);gl.enableVertexAttribArray(L.aN);gl.enableVertexAttribArray(L.aMt);
  return buf=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.vertexAttribPointer(L.aP,3,gl.FLOAT,false,st,0);gl.vertexAttribPointer(L.aT,2,gl.FLOAT,false,st,12);gl.vertexAttribPointer(L.aE,4,gl.FLOAT,false,st,20);gl.vertexAttribPointer(L.aS,1,gl.FLOAT,false,st,36);gl.vertexAttribPointer(L.aN,3,gl.FLOAT,false,st,40);gl.vertexAttribPointer(L.aMt,1,gl.FLOAT,false,st,52)}}
function b3Run(M){const gl=B3.gl,bind=b3Bind();gl.activeTexture(gl.TEXTURE0);gl.uniform1i(B3.L.uT,0);
  for(const p of M.bufs){bind(p.buf);gl.bindTexture(gl.TEXTURE_2D,B3.tex[p.t].t);gl.drawArrays(gl.TRIANGLES,0,p.n)}
  if(M.dbufs)for(const p of M.dbufs)if(p.n){bind(p.buf);gl.bindTexture(gl.TEXTURE_2D,B3.tex[p.t].t);gl.drawArrays(gl.TRIANGLES,0,p.n)}}
// parts that move (the mill's sails): rebuilt every frame from the model's own recipe
function b3Dyn(M){if(!M.dyn)return;const D={g:{},vs:[],ref:M.ref};M.dyn(D);const gl=B3.gl;M.dbufs=M.dbufs||[];
  for(const t in D.g){let p=M.dbufs.find(q=>q.t===t);if(!p){p={t,buf:gl.createBuffer(),n:0};M.dbufs.push(p)}const a=new Float32Array(D.g[t]);gl.bindBuffer(gl.ARRAY_BUFFER,p.buf);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW);p.n=a.length/14}}

// ---------- the flat camera's picture of a model: drawn once, straight on ----------
function bld3Sprite(b){if(!b3Init()){return b3Scaled(b)}
  const M=b3Model(b);if(!M)return null;const sp=B3.sp;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for(const p of M.vs){const X=p[0],Y=p[2]*sp-p[1];x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
  const hw=Math.ceil(Math.max(b.px-x0,x1-b.px))+2,W=hw*2,bot=Math.max(b.py,Math.ceil(y1)+1),Hh=Math.ceil(bot-y0)+2,ox=b.px-hw,oy=bot-Hh;
  const gl=B3.gl,c=B3.cv;c.width=W;c.height=Hh;gl.viewport(0,0,W,Hh);gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  b3SetLight(B3.noon,[]);gl.uniform1f(B3.L.uM,1);gl.uniform4f(B3.L.uC2,0,(b.y+1)*TH*B3.k,sp,B3.cp);gl.uniform2f(B3.L.uV,W,Hh);gl.uniform4f(B3.L.uO,ox,oy,0,0);b3Run(M);
  const out=document.createElement('canvas');out.width=W;out.height=Hh;out.getContext('2d').drawImage(c,0,0);
  // where the chimney's smoke rises from, and where the roof stops, in the picture's own pixels
  b.m3wo={eave:Hh*.55,str:.45,ivy:b3Kind(b)==='cottage'?1:0};if(M.chim){const[cx,ch,cz]=M.chim;b.m3wo.chim=[cx-ox,cz*sp-ch-oy,1];b.m3wo.cfy=cz*sp}
  if(M.skull)b.skullY=M.skull[2]*sp-M.skull[1];if(M.hub)b.hub=[M.hub[0],M.hub[2]*sp-M.hub[1]];
  if(bot>b.py)b.py=bot;b.m3M=M;return out}
// lit windows throw a little warm light once it gets dark
// (firelight flickers in them; in a lived-in house somebody sometimes walks past one; the 3D camera puts the light at the window itself)
function b3Glow(b){const M=b.m3M;if(!M||!M.wins||M.cen)return;const dk=1-ambient();if(dk<.25)return;const a0=Math.min(.6,(dk-.25)*.9),sp=B3.sp,n=M.wins.length,
    cyc=19+(b.x%5),pass=b.lit&&(T%cyc)<1.3?Math.floor(T/cyc)%n:-1;
  M.wins.forEach(([x,h,z],i)=>{let a=a0*(.84+.1*Math.sin(T*6.3+x*.7)+.06*Math.sin(T*15.1+z));if(i===pass)a*=.25+.75*Math.abs(Math.cos((T%cyc)/1.3*Math.PI));
    if(C3.active){const P=b3Proj([x,h,z]);if(P)(C3.sg||(C3.sg=[])).push([P[0],P[1],a,C3.F/(C3.D-(z-C3.ty*B3.k)*B3.cp-(h/B3.cp)*B3.sp)])}else glowAt.push([x,z*sp-h,'255,190,110',a])})}
// no WebGL: the old picture, blown up to the new footprint
function b3Scaled(b){const im0=Array.isArray(b.img)?b.img[0]:b.img;if(!im0)return null;const f=Math.max(1,(b.wt*TW+8)/im0.width),c=document.createElement('canvas');
  c.width=Math.round(im0.width*f);c.height=Math.round(im0.height*f);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im0,0,0,c.width,c.height);return c}

// ---------- the 3D camera's view of a model: drawn live into the stack of standing things ----------
// Reading a GL picture back costs far more than drawing it, so every house in view is drawn first, in as few passes as
// possible (houses whose boxes overlap on screen go into separate passes), and each pass is read back once. The stack of
// standing things then lays each house down from its pass at its own turn, so people still walk in front and behind.
function b3Proj(p){const sp=B3.sp,cp=B3.cp,rel=p[2]-C3.ty*B3.k,ht=p[1]/cp,d=C3.D-rel*cp-ht*sp;return d<20?null:[C3.cx+C3.F*(p[0]-C3.tx)/d,C3.cy-C3.F*(p[1]-rel*sp)/d]}
function b3Rect(M){let X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;
  for(const p of M.vx?M.vs.concat(M.vx):M.vs){const q=b3Proj(p);if(!q)return null;if(q[0]<X0)X0=q[0];if(q[0]>X1)X1=q[0];if(q[1]<Y0)Y0=q[1];if(q[1]>Y1)Y1=q[1]}
  X0=Math.max(0,Math.floor(X0)-1);Y0=Math.max(0,Math.floor(Y0)-1);X1=Math.min(cw,Math.ceil(X1)+1);Y1=Math.min(ch,Math.ceil(Y1)+1);return X1>X0&&Y1>Y0?{sx:X0,sy:Y0,sw:X1-X0,sh:Y1-Y0}:null}
const b3Hit=(a,b)=>a.sx<b.sx+b.sw&&b.sx<a.sx+a.sw&&a.sy<b.sy+b.sh&&b.sy<a.sy+a.sh;
function b3Prep(L){if(!B3.ok)return;const todo=[];for(const d of L){const b=d[3];if(!b||!b.m3M)continue;b._r=null;const r=b3Rect(b.m3M);if(r){b._r=r;todo.push(b)}}if(!todo.length)return;
  for(const b of todo)b3Dyn(b.m3M);const gl0=B3.gl,Lt=b3LightNow(),lamps=b3Lamps(todo);B3.lt=Lt;b3SetLight(Lt,lamps);
  // the lens has not moved and the same models are on screen: last frame's pictures still hold; only moving parts (sails) are redrawn
  const key=[C3.tx,C3.ty,C3.F,C3.D,C3.cx,C3.cy,cw,ch,Lt.key,lamps.length].join(',')+'|'+todo.map(b=>b._id||(b._id=++B3.ids)).join(',');
  if(key===B3.key){gl0.viewport(0,0,cw,ch);gl0.uniform1f(B3.L.uM,0);gl0.uniform4f(B3.L.uC,C3.F,C3.D,C3.cx,C3.cy);gl0.uniform4f(B3.L.uC2,C3.tx,C3.ty*B3.k,B3.sp,B3.cp);gl0.uniform2f(B3.L.uV,cw,ch);
    for(const b of todo)if(b.m3M.dyn){b._p=b._pk;gl0.clear(gl0.COLOR_BUFFER_BIT|gl0.DEPTH_BUFFER_BIT);b3Run(b.m3M);b3Read(b)}else b._p=b._pk;return}
  B3.key=key;const passes=[];for(const b of todo){let P=passes.find(P=>!P.some(o=>b3Hit(o._r,b._r)));if(!P)passes.push(P=[]);P.push(b)}
  const gl=B3.gl,c=B3.cv;if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}gl.viewport(0,0,cw,ch);
  gl.uniform1f(B3.L.uM,0);gl.uniform4f(B3.L.uC,C3.F,C3.D,C3.cx,C3.cy);gl.uniform4f(B3.L.uC2,C3.tx,C3.ty*B3.k,B3.sp,B3.cp);gl.uniform2f(B3.L.uV,cw,ch);
  // a pass's models never overlap on screen, so they are drawn together; then each model's own box is read straight back
  // (readPixels of a small box is cheap, where copying the GL canvas as an image costs a whole-canvas snapshot every pass)
  gl.disable(gl.SCISSOR_TEST);passes.forEach((P,i)=>{gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);for(const b of P){b3Run(b.m3M);b._p=i}
    for(const b of P){b._pk=i;b3Read(b)}})}
function b3Read(b){const gl=B3.gl,r=b._r,n=r.sw*r.sh*4,g=c3Canvas('B'+b._p,cw,ch).getContext('2d');if(!B3.px||B3.px.length<n)B3.px=new Uint8Array(n*1.5|0);
  gl.readPixels(r.sx,ch-r.sy-r.sh,r.sw,r.sh,gl.RGBA,gl.UNSIGNED_BYTE,B3.px);const im=g.createImageData(r.sw,r.sh),row=r.sw*4;
  for(let y=0;y<r.sh;y++)im.data.set(B3.px.subarray((r.sh-1-y)*row,(r.sh-y)*row),y*row);g.putImageData(im,r.sx,r.sy)}
function b3Draw(b){const r=b._r;if(!r)return null;const k=C3.cv['B'+b._p];if(!k)return null;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(k,r.sx,r.sy,r.sw,r.sh,r.sx,r.sy,r.sw,r.sh);ctx.restore();return r}
