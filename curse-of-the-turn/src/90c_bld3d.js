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
const B3MAT={p_iron:1,p_bars:1,p_water:2,win:3,winS:3,winA:3,winB:3,tile:4,slate:4,ridge:4,stone:5,stoneD:5,plaster:5,boardW:5,wattle:5,forge:5,
  planks:6,wood:6,woodL:6,shingle:6,door:6,doorA:6,doorG:6,shut:6,shutA:6,sign:6,signA:6,logs:6,p_crate:6,p_barrel:6,p_kegs:6,p_wheel:6,p_bark:6,p_logE:6,
  thatch:7,p_hay:7,p_straw:7,p_wicker:7,canvas:8,banner:8,flap:8,flapA:8,sail:8,p_awn:8,p_val:8,p_cloth:8,p_sack:8,p_pot:9,p_skull:9,p_bone:9};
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
  for(const b of todo){const M=b.m3M;if(M.wins&&!M.cen&&!(cur.unlit&&b.p3!=='prop'&&!b.lit)){const lamp=b.p3==='prop';for(const w of M.wins)out.push({p:lamp?[w[0],w[1],w[2],46]:[w[0],w[1]-4,w[2]+10,30],c:lamp?[1.05*k,.7*k,.36*k]:[.8*k,.52*k,.26*k],w:lamp?.45:1})}
    if(M.fire)for(const w of M.fire)out.push({p:[w[0],w[1],w[2],38],c:[1.1*k,.55*k,.2*k],w:.45})}
  for(const o of out)o.d=Math.hypot(o.p[0]-cx,o.p[2]-cz)*o.w;out.sort((a,b)=>a.d-b.d);return out.slice(0,12)}


// ---------- the GL side ----------
// The shader takes the graphics driver a while to compile, so it is handed over while the title is up and collected when it is
// ready (or when the first place is entered, whichever comes first).
function b3Warm(){if(B3.ok!==null||B3.pre)return;try{b3Shaders()}catch(e){return}if(!B3.pre)return;const x=B3.pre.gl.getExtension('KHR_parallel_shader_compile'),t0=performance.now();
  const go=()=>{if(B3.ok!==null)return;const w=performance.now()-t0;if(x?B3.pre.gl.getProgramParameter(B3.pre.pr,x.COMPLETION_STATUS_KHR)||w>15000:w>2500){if(b3Init())b3First()}else setTimeout(go,120)};setTimeout(go,120)}
// a driver finishes its work on a shader at the first thing drawn with it: draw one small wall now, unseen
function b3First(){const gl=B3.gl,M=b3Mesh('first',M=>b3Q(M,'stone',[0,0,8],[8,0,8],[8,8,8],[0,8,8],8,8,{ref:[4,4,-9]}));
  gl.viewport(0,0,8,8);b3SetLight(B3.noon,[]);gl.uniform1f(B3.L.uM,1);gl.uniform4f(B3.L.uR,1,0,0,0);gl.uniform4f(B3.L.uC2,0,8,B3.sp,B3.cp);gl.uniform2f(B3.L.uV,8,8);gl.uniform4f(B3.L.uO,0,-4,0,0);b3Run(b3Place(M,0,0));
  const o=document.createElement('canvas');o.width=o.height=8;o.getContext('2d').drawImage(B3.cv,0,0)}
function b3Shaders(){const c=document.createElement('canvas');c.width=8;c.height=8;c.addEventListener('webglcontextlost',e=>{e.preventDefault();if(c===B3.cv)b3Lost()});
    const gl=c.getContext('webgl',{alpha:true,antialias:false,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:false});if(!gl)return;
    const vs=`attribute vec4 aP;attribute vec2 aT;attribute vec4 aE;attribute vec4 aN;
uniform vec4 uAt;uniform vec2 uTs;uniform vec4 uC;uniform vec4 uC2;uniform vec4 uR;uniform vec2 uV;uniform vec4 uO;uniform float uM;
varying vec2 vT;varying vec4 vE;varying float vS;varying float vH;varying vec3 vN;varying vec3 vW;varying float vMt;
vec2 turn(vec2 p){return vec2(p.x*uAt.z+p.y*uAt.w,p.y*uAt.z-p.x*uAt.w);}
uniform float uUp;void main(){vec2 g=turn(aP.xz/64.)+uAt.xy;vec3 p=vec3(g.x,aP.y/64.,g.y);vT=aT*uTs;vE=aE/64.;vS=aP.w/8192.;vH=p.y*.8660254-uUp;vec2 nn=turn(aN.xz);vN=vec3(nn.x,aN.y,nn.y);vW=vec3(p.x,vH,p.z);vMt=aN.w;vec2 rr=p.xz-uR.zw;p.xz=vec2(rr.x*uR.x-rr.y*uR.y,rr.x*uR.y+rr.y*uR.x)+uR.zw;float sp=uC2.z,cp=uC2.w,rel=p.z-uC2.y,ht=p.y/.8660254,yy=ht*cp;
 if(uM>.5){float X=p.x-uO.x,Y=p.z*sp-p.y-uO.y,dz=(-rel*cp-ht*sp)/1200.;gl_Position=vec4(X/uV.x*2.-1.,1.-Y/uV.y*2.,dz,1.);}
 else{float d=uC.y-rel*cp-ht*sp;float X=uC.z+uC.x*(p.x-uC2.x)/d,Y=uC.w-uC.x*(yy-rel*sp)/d;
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
uniform sampler2D uT;uniform vec3 uSun;uniform vec3 uSunC;uniform vec3 uAmb;uniform vec3 uFix;uniform float uDay;uniform float uNL;uniform float uIvy;uniform float uIn;uniform float uSnow;uniform vec4 uFl;uniform vec4 uDye;uniform vec4 uL[12];uniform vec3 uLC[12];
varying vec2 vT;varying vec4 vE;varying float vS;varying float vH;varying vec3 vN;varying vec3 vW;varying float vMt;
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
bool is(float m,float k){return abs(m-k)<.5;}
void main(){vec4 c=texture2D(uT,vT);if(c.a<.5)discard;if(uFl.a>0.){gl_FragColor=vec4(uFl.rgb*uFl.a,uFl.a);return;}
 if(uDye.w!=0.){float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),k=uDye.w>0.?1.:smoothstep(.28,.5,(hi-lo)/max(hi,.02));c.rgb=mix(c.rgb,min(vec3(1.),uDye.rgb*dot(c.rgb,vec3(.3,.5,.2))),k);}
 if(vS>1.9){gl_FragColor=vec4(c.rgb*1.12,1.);return;}
 float W=abs(vE.z),e=min(min(vE.x,W-vE.x),min(vE.y,vE.w-vE.y));vec3 n=normalize(vN);float m=vMt,h=vH,up=n.y;
 vec2 uv=abs(n.y)>.92?vec2(vW.x,vW.z*.5):abs(n.x)>abs(n.z)?vec2(vW.z*.5,vW.y-vW.x*sign(n.x)*step(.2,up)):vec2(vW.x,vW.y-vW.z*.5*sign(n.z)*step(.2,up));vec2 px=floor(uv);
 float cell=h2(px),big=vn(px/41.+3.1),f=vn(px/5.3)*.62+vn(px/2.2+7.)*.38,lum=dot(c.rgb,vec3(.3,.5,.2));
 bool hard=(m>3.5&&m<6.5)||is(m,9.);vec3 a=c.rgb;
 vec3 moss=mix(vec3(.3,.42,.17),vec3(.5,.57,.25),h2(floor(px/2.)+5.))*(.5+1.15*lum);float fm=vn(px/3.4+1.3)*.62+h2(px+.5)*.38;
 // indoors nothing rains or grows: walls go brown with smoke toward the top, and are scuffed by boots at the foot
 if(uIn>.5){if(vE.z>0.&&hard&&e>=1.&&e<2.6&&cell>.6)a=mix(a,a*1.16+.03,.7);if(is(m,5.)){float cn=vn(px/6.5+17.);if(abs(cn-.5)<.022&&vn(px/23.+5.)>.62)a*=.72;}if(m>4.5&&m<6.5&&up<.5){a*=1.-.3*smoothstep(44.,96.,h+14.*big);if(h<7.*big+3.*cell)a*=.8;}if(f<.3&&m>3.5)a*=.93;}
 else if(m>.5){
  // mud splashed up from the ground, with a ragged top
  float lip=2.2+2.6*h2(vec2(px.x,1.))+2.*big;if(h<lip&&up<.5)a=mix(a,a*vec3(.6,.5,.4),.2+.5*(1.-h/lip));
  // edges and corners worn pale where hands, weather and carts have rubbed them
  if(hard&&vE.z>0.&&e>=1.&&e<2.6&&cell>.5)a=mix(a,a*1.18+.03,.8);
  // moss and grime on what faces the sky: roofs, ledges, the well rim, tops of walls, rails and crates
  if(uSnow<.5&&(hard||is(m,7.))){float k=smoothstep(.3,.9,up)*(.45+.8*big)*(.35+.85*vn(px/11.+9.));if(fm<k*.72)a=mix(a,moss,.75);else if(fm<k*.75+.07)a*=.84;}
  // and green creeping up from the foot of walls and posts
  // in the north it is snow that lies there instead: deep on roofs and ledges, blown up against the foot of every wall, hoar on the rest
  if(uSnow>.5){vec3 sn=mix(vec3(.8,.87,.95),vec3(.95,.97,1.),h2(floor(px/2.)+5.));float k=smoothstep(.22,.6,up)*(.62+.5*big);if(fm<k){a=sn;if(fm>k-.05)a*=.86;}else if(up<.5){float g=1.-smoothstep(0.,3.+9.*big,h);if(fm<g*.9)a=mix(a,sn,.92);else if(cell>.965)a=mix(a,sn,.6);}}
  if(uSnow<.5&&(is(m,5.)||is(m,6.))&&up<.5){float g=1.-smoothstep(0.,4.+6.*big,h);if(fm<g*.75)a=mix(a,moss*.85,.6);}
  // lichen: pale yellow-green and rust-orange freckles on stone, tile and clay
  if(abs(uSnow-.5)>.1&&(is(m,4.)||is(m,5.)||is(m,9.))){float l=h2(floor(px/vec2(2.,1.))+11.);if(l>.982-.02*big)a=mix(a,l>.993?vec3(.82,.56,.3):vec3(.8,.79,.55),.7);}
  // hairline cracks in masonry and plaster: thin contours of a slow noise, only in some stretches of wall
  if(is(m,5.)&&up<.6){float cn=vn(px/6.5+17.);if(abs(cn-.5)<.028&&vn(px/23.+5.)>.56)a*=.58;}
  // rain streaks down from the tops of walls and boards
  if((is(m,5.)||is(m,6.))&&up<.5){float s=step(.8,h2(vec2(px.x,3.)))*smoothstep(vE.w*.3,vE.w,vE.y)*(.5+.5*h2(vec2(px.x,floor(px.y/3.))));a*=1.-.17*s;}
  // ivy climbing some walls in ragged columns, thinning to a few leaves at its top
  if(uIvy>.5&&uSnow<.5&&is(m,5.)&&up<.3){float iv=vn(vec2(px.x/15.,2.7+floor(vW.z/60.))),top=(iv-.6)*170.*(.55+big);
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
    const pr=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o);return o};
    const v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs);gl.linkProgram(pr);B3.pre={gl,c,pr,v,f}}
// ---------- when the device takes the graphics chip away ----------
// Phones and tired laptops do that: a call, another app, too little memory. Everything on the chip is gone then. The game goes on
// with the plain pen for a moment, asks for a new chip, and sends it all again. It keeps asking until it gets one.
function b3Lost(){if(B3.lost)return;B3.lost=1;B3.lostGen=B3.gen;B3.tryT=performance.now()+120;B3.tries=0;gxOff('the graphics chip was taken away');B3.ok=false}
function b3Revive(){const old=B3.cv;B3.tryT=performance.now()+Math.min(4000,300*2**B3.tries++);B3.pre=null;
  try{b3Shaders()}catch(e){B3.pre=null}if(!B3.pre||B3.pre.gl.isContextLost()){B3.pre=null;return false}
  B3.ok=null;if(!b3Init()){B3.pre=null;return false}
  if(old&&old.parentNode)old.remove();for(const M of B3.mesh.values())b3Up(M);B3.key='';
  for(const e of GX.big)if(e.s)e.s._gx=null;Object.assign(GX,{ok:null,on:false,L:{},pages:[],big:[],cur:null,set:false,errs:0,css:''});GX.epoch++;gxInit();B3.lost=0;C3.main=null;
  // a place entered in the meantime was put up without its models
  B3.owed=B3.gen!==B3.lostGen?cur&&cur.id:null;return true}
// put that place up again, once nobody is in the middle of anything
function b3Owed(){if(!cur||cur.id!==B3.owed){B3.owed=null;return}if(state!=='play'||combat||cutscene||dlg||modal||travel||fadeT>0||WND)return;B3.owed=null;loadMap(cur.id,[P.x,P.y])}
function b3Watch(){if(B3.lost){if(performance.now()>B3.tryT&&!document.hidden)b3Revive()}else if(B3.owed)b3Owed();else if(B3.ok&&(B3.wn=(B3.wn|0)+1)%90===0&&B3.gl.isContextLost())b3Lost()}
function b3Init(){if(B3.ok!==null)return B3.ok;B3.ok=false;
  try{if(!B3.pre)b3Shaders();if(!B3.pre)return false;const{gl,c,pr,v,f}=B3.pre;
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error([gl.getShaderInfoLog(v),gl.getShaderInfoLog(f),gl.getProgramInfoLog(pr)].join(' '));gl.useProgram(pr);
    for(const n of['aP','aT','aE','aN'])B3.L[n]=gl.getAttribLocation(pr,n);for(const n of['uAt','uTs','uDye','uIvy','uIn','uSnow','uFl','uUp','uC','uC2','uR','uV','uO','uM','uT','uSun','uSunC','uAmb','uFix','uDay','uNL','uL','uLC'])B3.L[n]=gl.getUniformLocation(pr,n);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
    B3.gl=gl;B3.cv=c;B3.pr=pr;b3Textures();if(typeof b3Textures2==='function')b3Textures2();if(typeof p3Textures==='function')p3Textures();if(typeof ktTextures==='function')ktTextures();if(typeof ktTextures3==='function')ktTextures3();B3.ok=true}
  catch(e){console.warn('3D buildings off:',e&&e.message);B3.ok=false}
  return B3.ok}
// a paint is only described at first; it is painted and handed to the graphics chip the first time a model on screen wears it
function b3Tex(name,p,rep){B3.tex[name]={t:null,w:p.w,h:p.h,paint:p.paint,rep,lum:.5}}
function b3T(name){const o=B3.tex[name];if(o.t)return o;const gl=B3.gl,c=o.paint(),t=o.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const w=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
  // how bright the paint is on the whole, for dyeing it: of a part-coloured paint, only the coloured part counts
  const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,part=B3PART.has(name);let s=0,n=0;for(let i=0;i<d.length;i+=4){const hi=Math.max(d[i],d[i+1],d[i+2]),lo=Math.min(d[i],d[i+1],d[i+2]);if(d[i+3]<128||part&&(hi-lo)/(hi||1)<.4)continue;s+=(d[i]*.3+d[i+1]*.5+d[i+2]*.2)/255;n++}
  o.lum=n?Math.max(.08,s/n):.5;return o}

// ---------- the paint: every material, drawn as pixel art ----------
function b3C(h,k){const q=h[0]==='#'?null:h.match(/\d+/g),n=q?q[0]<<16|q[1]<<8|q[2]:parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'}
function b3Paint(w,h,seed,fn){return{w,h,paint(){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),R=rng(seed);
  const F=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,ww,hh)},P=(x,y,col)=>{g.fillStyle=col;g.fillRect(((x%w)+w)%w,((y%h)+h)%h,1,1)},pick=a=>a[(R()*a.length)|0];
  fn({g,R,F,P,pick,w,h});return c}}}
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
  // the same things at the scale of the people who use them: a door is a head taller than the hero
  T('doorA',b3Paint(26,46,60,({R,F,P})=>{F(0,0,26,46,'#2e1c10');for(let b=0;b<5;b++){const x=1+b*5,c=['#7a4c2c','#6e4428','#845432','#704628','#7c4e2e'][b];F(x,1,4,45,c);F(x,1,1,45,b3C(c,1.14));for(let k=0;k<4;k++){const y=(R()*38)|0;for(let q=0;q<5;q++)P(x+1+((R()*3)|0),y+q,b3C(c,.84))}}
    for(const y of[8,35]){F(1,y,20,3,'#24201e');F(1,y,20,1,'#4a4642');F(21,y+1,2,1,'#24201e');for(let x=3;x<20;x+=5)P(x,y+1,'#8a867e')}
    F(9,13,8,8,'#24160c');F(10,14,6,6,'#e8b450');F(10,14,3,3,'#ffe0a0');F(12,14,1,6,'#3a2414');F(10,17,6,1,'#3a2414');
    F(20,24,3,5,'#3a342e');F(21,25,1,3,'#d8ac48');P(21,25,'#ffe090');F(0,0,26,1,'#1c1008')}));
  T('doorG',b3Paint(40,54,61,({g,R,F,P})=>{const arch=(r,cy,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(20,cy,r,r*.72,0,Math.PI,0);g.fill();g.fillRect(20-r,cy,r*2,54-cy)};
    arch(20,15,'#4a463e');for(let y=15;y<54;y+=7)for(const x of[0,35]){F(x,y,5,6,'#7c7466');F(x,y,5,1,'#968e7e')}for(let i=0;i<9;i++){const a=Math.PI+Math.PI*(i+.5)/9,x=20+Math.cos(a)*17.5,y=15+Math.sin(a)*12.4;F(Math.round(x)-2,Math.round(y)-2,4,4,i===4?'#a89a7c':'#7c7466');F(Math.round(x)-2,Math.round(y)-2,4,1,i===4?'#c8ba98':'#968e7e')}
    arch(15,16,'#22140a');g.save();g.beginPath();g.ellipse(20,17,14,10,0,Math.PI,0);g.rect(6,17,28,37);g.clip();
    for(let b=0;b<7;b++){const x=6+b*4,c=['#8a5632','#7a4c2c','#6e4428','#845432','#704628','#7a4c2c','#8a5632'][b];F(x,4,4,50,c);F(x,4,1,50,b3C(c,.7));F(x+1,4,1,50,b3C(c,1.12))}
    F(19,4,2,50,'#1c1008');for(const y of[19,41]){F(6,y,28,3,'#24201e');F(6,y,28,1,'#524e48');for(let x=8;x<34;x+=4)if(x!==20)P(x,y+1,'#9a968c')}g.restore();
    for(const x of[16,22]){F(x,29,3,5,'#8a6420');F(x,29,3,1,'#f0cc68');P(x+1,31,'#22140a')}}));
  T('doorF',b3Paint(32,46,62,({R,F,P})=>{F(0,0,32,46,'#120a08');// the smithy: a dark room, the hearth against its back wall, light spilling over the floor
    F(3,4,26,27,'#1e1210');for(let y=6;y<30;y+=5)for(let x=3+(y%2)*3;x<28;x+=7){F(x,y,6,4,'#2a1a16')}F(8,8,16,3,'#3a2a22');F(9,11,14,18,'#0c0606');
    F(10,18,12,10,'#a8401c');F(11,16,10,9,'#d8662a');F(12,17,8,7,'#f0962e');F(14,18,4,5,'#ffd868');P(13,14,'#f0962e');P(18,13,'#d8662a');P(15,12,'#d8662a');F(8,28,16,3,'#4a3a32');F(8,28,16,1,'#c86a34');
    for(let y=31;y<46;y++)for(let x=1;x<31;x++){const d=Math.abs(x-15.5)/(9+(y-31)*.5),k=(1-d)*(1-(y-31)/18);F(x,y,1,1,k>R()*.6+.5?'#7a3c22':k>R()*.5+.12?'#4e281a':'#2a1814')}
    F(22,30,7,2,'#4a4a52');F(23,29,8,2,'#7a7a84');F(24,32,3,5,'#33333a');F(22,37,7,2,'#4a4a52')}));
  T('forgeA',b3Paint(22,18,63,({F})=>{F(0,0,22,18,'#1c1412');F(1,1,20,16,'#c85a24');F(2,4,18,11,'#e8862a');F(4,6,14,7,'#ffc050');F(7,8,8,4,'#fff0b0');for(const x of[4,8,12,16])F(x,0,2,18,'#241c1a');F(0,8,22,1,'#241c1a')}));
  T('winA',b3Paint(18,22,64,({F,P})=>{F(0,0,18,22,'#3a2414');F(2,2,14,18,'#e8b04c');F(2,2,14,8,'#f4c868');F(3,3,4,4,'#ffe8b0');F(11,3,3,3,'#ffe0a0');F(9,12,7,7,'#c8842e');F(3,12,3,4,'#f0c060');
    F(8,2,2,18,'#4a2e1a');F(2,10,14,2,'#4a2e1a');F(0,0,18,2,'#54341e');F(0,0,2,22,'#4e301c')}));
  T('winB',b3Paint(12,16,65,({F})=>{F(0,0,12,16,'#3a2414');F(2,2,8,12,'#e8b04c');F(2,2,8,5,'#f4c868');F(2,2,3,3,'#ffe8b0');F(7,9,3,4,'#c8842e');F(5,2,2,12,'#4a2e1a');F(2,7,8,1,'#4a2e1a');F(0,0,12,2,'#54341e')}));
  T('shutA',b3Paint(7,22,66,({F})=>{F(0,0,7,22,'#264c30');F(1,1,5,20,'#3e7a4a');F(1,1,1,20,'#549a60');for(let y=3;y<20;y+=3)F(2,y,3,1,'#2e5e3a');F(1,10,5,2,'#3e7a4a');F(3,5,1,1,'#264c30')}));
  T('flowA',b3Paint(22,7,67,({F,P,R})=>{F(0,3,22,4,'#5c3a22');F(0,3,22,1,'#7a5232');for(let x=0;x<22;x++){P(x,2,R()<.5?'#3e7a3a':'#4e9a44');P(x,1,R()<.5?'#3e7a3a':'#5eaa50');if(R()<.5){const c=['#e84a6a','#f0d040','#f4f0f0','#b070e0'][(R()*4)|0];P(x,0,c);P(x,1,b3C(c,.85))}}}));
  T('signA',b3Paint(18,15,68,({F,P})=>{F(0,0,18,15,'#2e1c10');F(1,1,16,13,'#8a5a34');F(1,1,16,1,'#b07c48');F(1,13,16,1,'#6a4226');F(5,4,6,8,'#f0dca0');F(5,3,6,2,'#fffaf0');P(4,4,'#fffaf0');F(5,11,6,1,'#c8a868');F(7,6,1,5,'#d0b070');F(9,6,1,5,'#d0b070');F(11,5,3,1,'#f0dca0');F(13,6,1,3,'#f0dca0');F(11,9,3,1,'#f0dca0')}));
  T('flapA',b3Paint(24,44,69,({g,F,P})=>{g.clearRect(0,0,24,44);g.fillStyle='#160e08';g.beginPath();g.moveTo(12,3);g.lineTo(22,44);g.lineTo(2,44);g.fill();g.fillStyle='#2e1e12';g.beginPath();g.moveTo(12,14);g.lineTo(18,44);g.lineTo(6,44);g.fill();
    g.fillStyle='#246664';g.beginPath();g.moveTo(12,2);g.lineTo(5,22);g.lineTo(1,44);g.lineTo(6,44);g.lineTo(9,24);g.fill();g.beginPath();g.moveTo(12,2);g.lineTo(19,22);g.lineTo(23,44);g.lineTo(18,44);g.lineTo(15,24);g.fill();F(5,23,5,1,'#d8ac48');F(15,23,4,1,'#d8ac48')}));
  T('flap',b3Paint(16,28,41,({g,F})=>{F(0,0,16,28,'#e4d8b4');g.fillStyle='#1c140c';g.beginPath();g.moveTo(8,4);g.lineTo(14,28);g.lineTo(2,28);g.fill();F(7,4,2,24,'#2e7c7a')}));
}

// ---------- the joinery: faces, boxes, gables and hips ----------
const b3sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],b3dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function b3Face(M,tex,pts,loc,W,H,o){o=o||{};const T=B3.tex[tex];if(!T){if(!B3.miss)B3.miss=new Set();B3.miss.add(tex);return}const cp=B3.cp,P=pts.map(p=>[p[0],p[1]/cp,p[2]]);
  const a=P[0],e1=b3sub(P[1],a),e2=b3sub(P[P.length-1],a);let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);
  const cen=[0,0,0];for(const p of P){cen[0]+=p[0]/P.length;cen[1]+=p[1]/P.length;cen[2]+=p[2]/P.length}const rf=o.ref||M.ref,ref=[rf[0],rf[1]/cp,rf[2]];
  if(Math.abs(n[1])>.2){if(n[1]<0)n=n.map(v=>-v)}else if(b3dot(n,b3sub(cen,ref))<0)n=n.map(v=>-v);
  const sh=o.sh!=null?o.sh:-(o.k||1),mt=B3MAT[tex]||0,G=M.g[tex]||(M.g[tex]={v:[],i:[]}),b0=G.v.length/15,ol=o.ol===false?-1:1;
  pts.forEach((p,i)=>{const u=loc[i][0],w=loc[i][1];G.v.push(p[0],p[1],p[2],u+(o.u0||0),H-w+(o.v0||0),u,w,ol*W,H,sh,n[0],n[1],n[2],mt,0);M.vs.push(p)});
  for(let i=1;i<pts.length-1;i++)G.i.push(b0,b0+i,b0+i+1)}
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
function b3Window(M,face,at,c,h0,o){o=o||{};const t=o.small?'winB':'winA',w=o.small?12:18,h=o.small?16:22;b3On(M,t,face,at,c,h0,w,h);
  (M.wins||(M.wins=[])).push(face==='f'?[c,h0+h*.5,at]:[at,h0+h*.5,c]);
  const bar=(h0,h1,e,d)=>{const a=c-w/2-e,b=c+w/2+e;if(face==='f')b3Box(M,'wood',a,b,h0,h1,at,at+d,{noBack:true,top:'woodL'});else b3Box(M,'wood',face==='l'?at-d:at,face==='l'?at:at+d,h0,h1,a,b,{top:'woodL'})};
  bar(h0-2,h0,2,3);bar(h0+h,h0+h+2.4,1.6,1.8);
  if(o.shut)for(const s of[-1,1])b3On(M,'shutA',face,at+(face==='l'?-.4:.4),c+s*(w/2+3.7),h0,7,h,{k:.96});
  if(o.box&&face==='f')b3Box(M,'flowA',c-11,c+11,h0-8,h0-2,at,at+5,{top:'flowA',noBack:true,k:1.05})}
// the building's frame: corner posts, a beam at each floor and under the eaves
function b3Frame(M,x0,x1,z0,z1,hs,o){o=o||{};const t=o.tex||'wood',r=o.r||2.2;hs=hs.slice();hs[hs.length-1]-=2.5;const pt=hs[hs.length-1]-r*1.2;// the top beam and the posts stay under the slope of the roof
  for(const[x,z]of[[x0,z1],[x1,z1],[x0,z0],[x1,z0]])b3Box(M,t,x-r,x+r,hs[0],pt,z-r,z+r,{noBack:true});
  for(const h of hs.slice(1)){if(!o.noFront||h===hs[hs.length-1])b3Box(M,t,x0-1.2,x1+1.2,h-3,h,z1-.4,z1+1.2,{noBack:true});b3Box(M,t,x0-1.2,x0+.4,h-3,h,z0-1.2,z1+1.2,{noBack:true});b3Box(M,t,x1-.4,x1+1.2,h-3,h,z0-1.2,z1+1.2,{noBack:true})}
  if(o.studs)for(const[ha,hb]of o.studs)for(let x=x0+o.sx;x<x1-6;x+=o.sx)if(!o.skip||!o.skip(x,ha))b3Box(M,t,x-1.4,x+1.4,ha,hb,z1-.3,z1+.9,{noBack:true,top:false})}

// ---------- the houses ----------
// each model is built from its footprint: b.px is its middle, the front wall stands on the near edge of row b.y, and the
// door stands on the tile you enter by (f.dx), which on an even-width house is half a tile off the middle.
// One scale for all of them: people are 39 to 44 px tall, so a door is 46 (the King's is 54), its step is 2, and a wall is
// tall enough that the eaves, which hang nearer the lens and so hide the top of the wall, still clear the lintel.
// What shows of a wall H tall under eaves reaching ov past it on a slope sl: H - ov*(sl+.5) - th. It must be 51 or more.
// door, frame, lintel and step on the front wall at z = at
function b3Door(M,at,dx,o){o=Object.assign({tex:'doorA',w:26,h:46,h0:2,wood:'wood',step:'stone',sd:7},o||{});const{w,h,h0}=o,a=dx-w/2,b=dx+w/2;
  b3Box(M,o.step,a-5,b+5,0,h0,at,at+o.sd,{top:o.step,noBack:true});b3On(M,o.tex,'f',at,dx,h0,w,h,o.face);
  for(const[p,q]of[[a-3,a],[b,b+3]])b3Box(M,o.wood,p,q,h0,h0+h,at,at+2.4,{noBack:true});b3Box(M,o.wood,a-5,b+5,h0+h,h0+h+3.5,at,at+3.2,{noBack:true});M.door=[dx,at,h0,w,h]}
// the timber of a front: a sill rail that stops at the door, studs either side of each window, and a beam over it all
function b3Front(M,x0,x1,at,base,dx,wins,o){o=Object.assign({rail:25,head:52,dw:26},o||{});const L=dx-o.dw/2-3,R=dx+o.dw/2+3,B=(a,b,h0,h1)=>{if(b-a>1)b3Box(M,'wood',a,b,h0,h1,at-.3,at+1,{noBack:true})};
  for(const[a,b]of[[x0,L],[R,x1]])B(a,b,o.rail-3,o.rail);B(x0,x1,o.head,o.head+3);
  const ed=[];for(const w of wins)for(const s of[-1,1])ed.push(w[0]+s*(w[1]+1.6));
  for(const e of ed)if(e>x0+4&&e<x1-4&&(e<L-2||e>R+2)){B(e-1.4,e+1.4,base,o.rail-3);B(e-1.4,e+1.4,o.rail,o.head)}
  // a brace in every bare panel below the rail wide enough to hold one
  if(o.brace!==false){const xs=[x0,L,R,x1,...ed.filter(e=>e<L-2||e>R+2)].sort((a,b)=>a-b);for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],m=(a+b)/2;if(b-a<13||m>L&&m<R)continue;const f=m<dx;b3Brace(M,'f',at,f?a+2:b-2,base+1,f?b-2:a+2,o.rail-4,2.6)}}}
const B3KIND={
  hall(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=84;M.ref=[cx,38,(z0+z1)/2];M.lean=.075;// the royal residence leans right (C01.3)
    b3Box(M,'stone',x0-2,x1+2,0,18,z0-2,z1+2,{top:'stone'});b3Walls(M,'planks',x0,x1,18,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,H],{r:3});
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:42,ov:8,tex:'tile',gtex:'planks',th:4,ridge:'ridge'});
    b3Chimney(M,'stone',x1-30,z0+22,14,14,H,g.Hr+14);
    // the porch: two posts and a roof of its own, high enough that the whole door shows under it from the square
    const pw=30,pz=z1+16;for(const s of[-1,1]){const x=dx+s*pw;b3Box(M,'stone',x-4,x+4,0,7,pz-4,pz+4,{top:'stone'});b3Box(M,'wood',x-2.6,x+2.6,7,66,pz-2.6,pz+2.6);
      b3Q(M,'wood',[x-s*2,52,pz],[x-s*2,56,pz],[x-s*13,66,pz],[x-s*17,66,pz],18,3,{ref:[x,60,pz-20]})}
    b3Box(M,'wood',dx-pw-4,dx+pw+4,65,70,pz-2,pz+2,{noBack:true});
    b3GableZ(M,{x0:dx-pw-4,x1:dx+pw+4,z0:z1-16,z1:pz,H:70,rise:21,ov:5,ovz:4,noBackOv:1,tex:'tile',gtex:'plaster',th:3});
    b3On(M,'emblem','f',pz+.2,dx,72,16,10,{ref:[dx,72,z1]});
    b3Box(M,'stone',dx-pw-6,dx+pw+6,0,2,z1,pz+5,{top:'stone',noBack:true});
    b3Door(M,z1+1.5,dx,{tex:'doorG',w:40,h:54,h0:3});
    for(const s of[-1,1]){b3On(M,'banner','f',z1,dx+s*45,28,12,32);b3Window(M,'f',z1,dx+s*64,28,{})}
    for(const side of['l','r'])for(const c of[z0+24,z1-24])b3Window(M,side,side==='l'?x0:x1,c,30)},
  long(M,f){const{x0,x1,z0,z1,cx,dx}=f,H1=54,H=88,j=4;M.ref=[cx,40,(z0+z1)/2];
    b3Walls(M,'stone',x0,x1,0,H1,z0,z1);b3Walls(M,'plaster',x0-1,x1+1,H1,H,z0,z1+j);
    b3Box(M,'wood',x0-2,x1+2,H1-1,H1+3,z0-1,z1+j+1,{noBack:true,top:'woodL'});
    for(let x=x0+6;x<x1;x+=18)if(Math.abs(x-dx)>20)b3Box(M,'wood',x-1.5,x+1.5,H1-5,H1-1,z1,z1+j+2.5,{noBack:true});// the joist ends the upper floor rests on
    b3Frame(M,x0-1,x1+1,z0,z1+j,[H1,H],{studs:[[H1+3,H-3]],sx:23.2,skip:()=>false});
    const g=b3Gable(M,{x0:x0-1,x1:x1+1,z0,z1:z1+j,H,rise:30,ov:6,tex:'shingle',gtex:'plaster',th:3});
    b3Chimney(M,'stone',x0+20,z0+16,14,12,H,g.Hr+10);
    b3Door(M,z1,dx,{});
    for(const c of[dx-42,dx+32,dx+61])b3Window(M,'f',z1,c,22,{});
    for(let i=0;i<6;i++)b3Window(M,'f',z1+j,x0-1+23.2*(i+.5),H1+7,{small:1});
    for(const side of['l','r']){const X=side==='l'?x0:x1,s=side==='l'?-1:1;b3Window(M,side,X,(z0+z1)/2,22,{});b3Window(M,side,X+s,(z0+z1)/2-14,H1+7,{small:1});b3Window(M,side,X+s,(z0+z1)/2+16,H1+7,{small:1})}
    // the sign hangs on an iron arm and faces the square, so it can be read from the road
    const sx=dx-24.5;b3Box(M,'p_iron',sx-8,sx+8,46,47.4,z1+8,z1+9.4,{noBack:true});b3Box(M,'p_iron',sx-.7,sx+.7,46,47.4,z1,z1+9,{noBack:true});
    for(const s of[-6,6])b3Box(M,'p_iron',sx+s-.5,sx+s+.5,43,46,z1+8.2,z1+9.2,{noBack:true});b3Box(M,'woodL',sx-9,sx+9,28,43,z1+7.8,z1+9,{});b3On(M,'signA','f',z1+9,sx,28,18,15,{k:1.12})},
  smelter(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=64;M.ref=[cx,30,(z0+z1)/2];
    b3Walls(M,'stoneD',x0,x1,0,H,z0,z1);b3Box(M,'wood',x0-1,x1+1,H-5,H-1.5,z0-1,z1+1,{noBack:true,top:false});
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:24,ov:6,tex:'slate',gtex:'stoneD',th:3});
    // the forge stack, rising from the ground at the left end
    b3Box(M,'stoneD',x0-10,x0+12,0,g.Hr+20,z0+16,z0+40,{top:'soot'});b3Box(M,'stoneD',x0-12,x0+14,g.Hr+17,g.Hr+22,z0+14,z0+42,{top:'soot'});M.chim=[x0+1,g.Hr+23,z0+28];
    // a wide open doorway with the forge burning at the back of the room, and one barred vent
    b3Door(M,z1,dx,{tex:'doorF',w:32,h:46,step:'stoneD',face:{sh:2}});
    b3Box(M,'stoneD',dx+24,dx+50,18,20.5,z1,z1+3,{top:'stoneD',noBack:true});b3On(M,'forgeA','f',z1,dx+37,20.5,22,18,{sh:2});b3Box(M,'wood',dx+24,dx+50,38.5,41.5,z1,z1+2.4,{noBack:true});M.fire=[[dx,16,z1+10],[dx+37,28,z1+10]];
    b3Window(M,'r',x1,(z0+z1)/2,24,{small:1})},
  cottage(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=64,ri=f.flip;M.ref=[cx,30,(z0+z1)/2];
    b3Box(M,'stone',x0-1.5,x1+1.5,0,7,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'plaster',x0,x1,7,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,25,H],{noFront:1});b3Front(M,x0,x1,z1,7,dx,[[dx-24,6],[dx+36,16]]);
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:28,ov:6,tex:'tile',gtex:'plaster',th:3,ridge:'ridge'});
    b3Chimney(M,'stone',ri?x0+18:x1-18,z0+18,12,12,H,g.Hr+10);
    b3Door(M,z1+1,dx,{});b3Window(M,'f',z1,dx-24.5,27.5,{small:1});b3Window(M,'f',z1,dx+36,27.5,{shut:1,box:1});
    for(const side of['l','r'])b3Window(M,side,side==='l'?x0:x1,(z0+z1)/2,27.5,{shut:1})},
  thatch(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=68;M.ref=[cx,32,(z0+z1)/2];
    b3Box(M,'stone',x0-1.5,x1+1.5,0,6,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'wattle',x0,x1,6,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,H],{r:2.6});
    b3Chimney(M,'stone',x1-(z1-z0)/2-6,(z0+z1)/2,10,10,H,H+42);
    b3Hip(M,{x0,x1,z0,z1,H,rise:32,ov:6,tex:'thatch',edge:'thatch',th:5,ek:.7});
    b3Door(M,z1+1,dx,{sd:6});b3Window(M,'f',z1,dx-24.5,26,{small:1});b3Window(M,'f',z1,dx+36,24,{});
    b3Window(M,'l',x0,(z0+z1)/2,24,{});b3Window(M,'r',x1,(z0+z1)/2+6,24,{})}};
B3KIND.tentg=function(M,f){const{x0,x1,z0,z1,cx}=f,H=16;M.ref=[cx,18,(z0+z1)/2];
  b3Walls(M,'canvas',x0,x1,0,H,z0,z1);const g=b3GableZ(M,{x0,x1,z0,z1,H,rise:54,ov:3,ovz:3,tex:'canvas',gtex:'canvas',back:1,edge:'woodL',th:2});
  b3On(M,'flapA','f',z1,cx,0,24,44,{ref:[cx,10,z0]});M.door=[cx,z1,0,22,44];for(const z of[z0-3,z1+3])b3Box(M,'wood',cx-1.2,cx+1.2,g.Hr-2,g.Hr+9,z-1.2,z+1.2);
  b3Q(M,'banner',[cx,g.Hr+2,z1+4],[cx,g.Hr+2,z1+16],[cx,g.Hr+9,z1+16],[cx,g.Hr+9,z1+4],12,7,{ref:[cx-20,g.Hr,z1],ol:false});
  for(const s of[-1,1])b3Box(M,'woodL',cx+s*(x1-x0)/2+s*6-1,cx+s*(x1-x0)/2+s*6+1,0,8,z1-1,z1+1,{});
  M.skull=[cx,g.Hr-14,z1]};
function b3Kind(b){return typeof b.m3==='string'?b.m3:typeof b.s==='string'?b.s:''}
// ---------- storing them: each shape once, however many stand in the world ----------
// A model is built around its own middle (x 0, z 0 at its front foot) and packed small: 24 bytes a corner, corners shared by
// an index. What stands in the world is only a place, a turn and its dyes, laid over that shape (b3Place). Wear is painted
// by where a wall is in the world, so two houses of one shape still weather differently.
const B3Q=64,B3QS=8192;
function b3Pack(M){const gl=B3.gl,ts=Object.keys(M.g);let nv=0,ni=0;for(const t of ts){nv+=M.g[t].v.length/15;ni+=M.g[t].i.length}
  const ab=new ArrayBuffer(nv*24),S=new Int16Array(ab),C=new Int8Array(ab),I=new Uint16Array(ni),q=v=>Math.max(-32767,Math.min(32767,Math.round(v*B3Q))),runs=[];let v0=0,i0=0;
  for(const t of ts){const{v,i}=M.g[t],n=v.length/15;for(let k=0;k<n;k++){const a=k*15,b=(v0+k)*12,c=(v0+k)*24;S[b]=q(v[a]);S[b+1]=q(v[a+1]);S[b+2]=q(v[a+2]);S[b+3]=Math.round(v[a+9]*B3QS);
      S[b+4]=q(v[a+3]);S[b+5]=q(v[a+4]);S[b+6]=q(v[a+5]);S[b+7]=q(v[a+6]);S[b+8]=v[a+7]<0?Math.min(-1,q(v[a+7])):Math.max(1,q(v[a+7]));S[b+9]=q(v[a+8]);C[c+20]=Math.round(v[a+10]*127);C[c+21]=Math.round(v[a+11]*127);C[c+22]=Math.round(v[a+12]*127);C[c+23]=v[a+13]}
    for(let k=0;k<i.length;k++)I[i0+k]=i[k]+v0;runs.push({t,o:i0*2,n:i.length});v0+=n;i0+=i.length}
  return{V:ab,I,runs,nv}}
// a finished model: its corners on the graphics chip, and the bare points (each once) for finding it on the screen
// a building that leans: every point is pushed sideways by its height (M.lean, in px for each px up)
function b3Lean(M,D){if(M.up)riseMesh(M,D);const k=M.lean;if(!k)return;const G=(D||M).g;for(const t in G){const v=G[t].v;for(let a=0;a<v.length;a+=15)v[a]+=v[a+1]*k}if(D)return;
  for(const n of['ref','chim','hub','skull','brew'])if(M[n])M[n]=[M[n][0]+M[n][1]*k,...M[n].slice(1)];for(const n of['wins','fire','flame','pane','vx'])if(M[n])M[n]=M[n].map(p=>[p[0]+p[1]*k,...p.slice(1)])}
// send a shape to the chip. What the frame has listed so far is drawn first (gxFree): the pen's list writes into whichever piece
// of memory was named last, and a shape built halfway through a frame would be written over with sprites, and stay ruined
function b3Up(M){const gl=B3.gl,p=M.keep;gxFree();M.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,M.vb);gl.bufferData(gl.ARRAY_BUFFER,p.V,gl.STATIC_DRAW);M.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,M.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.I,gl.STATIC_DRAW);M.dvb=M.dib=M.druns=null}
function b3Mesh(key,fn,f){if(f&&f.up)key+='|^'+f.up;let M=B3.mesh.get(key);if(M){M.gen=B3.gen;return M}M={g:{},vs:[],ref:[0,20,-20],chim:null,up:f&&f.up||0};fn(M,f);if(!M.vs.length)return null;b3Lean(M);
  const gl=B3.gl,p=b3Pack(M),at=new Map(),pt=[],tri=new Uint16Array(p.I.length),V=new Int16Array(p.V);
  for(let k=0;k<tri.length;k++){const a=p.I[k]*12,h=V[a]+','+V[a+1]+','+V[a+2];let n=at.get(h);if(n===undefined){n=pt.length/3;at.set(h,n);pt.push(V[a],V[a+1],V[a+2])}tri[k]=n}
  M.pt=new Int16Array(pt);M.tri=tri;M.keep=p;b3Up(M);
  M.runs=p.runs;M.bytes=p.V.byteLength+p.I.byteLength;M.cpu=M.pt.byteLength+tri.byteLength;M.g=M.vs=null;M.gen=B3.gen;B3.mesh.set(key,M);return M}
// a shape standing at x, z (turned by `rot`, in radians): only what differs from place to place
function b3Place(M,x,z,rot,dye){if(!M)return null;const c=Math.cos(rot||0),s=Math.sin(rot||0),W=p=>[x+p[0]*c+p[2]*s,p[1],z-p[0]*s+p[2]*c],o={mesh:M,at:[x,z,c,s],dye:dye||null,dyn:M.dyn,vx:M.vx,sailL:M.sailL};
  for(const k of['ref','chim','hub','skull','brew'])if(M[k])o[k]=W(M[k]);for(const k of['wins','fire','flame','pane'])if(M[k])o[k]=M[k].map(p=>p.length>3?[...W(p),...p.slice(3)]:W(p));
  if(M.door)o.door=[x+M.door[0],z+M.door[1],...M.door.slice(2)];if(M.cen)o.cen=[x+M.cen[0],z+M.cen[1],M.cen[2]];return o}
// every point of a standing model, in the world
function b3Each(I,fn,still){const{pt}=I.mesh,[x,z,c,s]=I.at;for(let k=0;k<pt.length;k+=3){const a=pt[k]/B3Q,b=pt[k+2]/B3Q;fn(x+a*c+b*s,pt[k+1]/B3Q,z-a*s+b*c)}if(I.vx&&!still)for(const p of I.vx)fn(x+p[0]*c+p[2]*s,p[1],z-p[0]*s+p[2]*c)}
// shapes no place has used since the one before last are let go
B3.gen=0;function b3Sweep(){B3.gen++;if(!B3.gl)return;for(const[k,M]of B3.mesh)if(M.gen<B3.gen-2){B3.gl.deleteBuffer(M.vb);B3.gl.deleteBuffer(M.ib);if(M.dvb){B3.gl.deleteBuffer(M.dvb);B3.gl.deleteBuffer(M.dib)}B3.mesh.delete(k)}}
// a house turned to face east (rot 1) or west (rot -1): on the map `w` is then how deep it goes back, and `dep` how wide its front is
function b3Turned(b,kind,fn){const k=B3.k,s=b.rot>0?1:-1,hw=b.dep*TH*k/2,f={cx:0,dx:0,x0:-hw+3,x1:hw-3,z1:-3,z0:-b.wt*TW+4,flip:0,r:b.r,up:cur&&cur.rise?Math.round(riseAt(b.px,b.py)):0};
  const I=b3Place(b3Mesh([kind,b.dep,f.z0,0,0,b.r?ktKey(b.r):''].join('|'),fn,f),(s>0?b.x0+b.wt:b.x0)*TW,(b.y0+b.dep/2)*TH*k,s*Math.PI/2,b3Dyes(b.dye||b.r&&b.r.dye));if(I)I.mid=b.px;return I}
function b3Model(b){const kind=b3Kind(b),fn=B3KIND[kind];if(!fn)return null;
  if(b.rot)return b3Turned(b,kind,fn);
  const k=B3.k,z=(b.y+1)*TH*k,f={cx:0,dx:TX(b.x)+(b.ddx||0)-b.px,x0:-b.wt*TW/2+3,x1:b.wt*TW/2-3,z1:-3,z0:b.y0*TH*k+4-z,flip:(b.x+b.y)%2,r:b.r,up:cur&&cur.rise?Math.round(riseAt(b.px,b.py)):0};
  return b3Place(b3Mesh([kind,b.wt,f.z0,f.dx,kind==='cottage'?f.flip:0,b.r?ktKey(b.r):''].join('|'),fn,f),b.px,z,0,b3Dyes(b.dye||b.r&&b.r.dye))}
// ---- dyes: paint a shape's materials another colour as it is drawn; no new picture is made ----
// {tile:'#4a6a9a'}: each paint keeps its own light and dark and takes the new hue. On B3PART paints (striped cloth, banners,
// doors) only the coloured part changes, so cream stripes stay cream and iron stays iron.
const B3PART=new Set(['p_awn','p_val','banner','doorA','doorG','doorP','doorB','doorR','shutA','p_cloth']);
function b3Dyes(d){if(!d)return null;const o={};for(const t in d){if(!d[t])continue;const n=parseInt(d[t].slice(1),16);o[t]=[(n>>16)/255,(n>>8&255)/255,(n&255)/255]}if(o.tile&&!o.ridge)o.ridge=o.tile;return o}
function b3Bind(vb,ib){const gl=B3.gl,L=B3.L,st=24;for(const n of['aP','aT','aE','aN'])gl.enableVertexAttribArray(L[n]);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
  gl.vertexAttribPointer(L.aP,4,gl.SHORT,false,st,0);gl.vertexAttribPointer(L.aT,2,gl.SHORT,false,st,8);gl.vertexAttribPointer(L.aE,4,gl.SHORT,false,st,12);gl.vertexAttribPointer(L.aN,4,gl.BYTE,false,st,20)}
function b3Run(I){const gl=B3.gl,U=B3.L,M=I.mesh;gl.activeTexture(gl.TEXTURE0);gl.uniform1i(U.uT,0);gl.uniform4f(U.uAt,I.at[0],I.at[1],I.at[2],I.at[3]);gl.uniform1f(U.uUp,cur&&cur.land?M.foot!=null?M.foot:M.up||0:0);gl.uniform1f(U.uIvy,I.bare||cur&&cur.deep?0:1);gl.uniform1f(U.uIn,cur&&cur.indoor&&rmHouse()?1:0);gl.uniform1f(U.uSnow,cur&&cur.bio==='snow'?1:cur&&cur.deep?.5:0);/* .5: neither snow nor moss */
  const go=runs=>{for(const p of runs){const t=b3T(p.t),d=I.dye&&I.dye[p.t];gl.bindTexture(gl.TEXTURE_2D,t.t);gl.uniform2f(U.uTs,1/(B3Q*t.w),1/(B3Q*t.h));if(d)gl.uniform4f(U.uDye,d[0]/t.lum,d[1]/t.lum,d[2]/t.lum,B3PART.has(p.t)?-1:1);else gl.uniform4f(U.uDye,0,0,0,0);
    gl.drawElements(gl.TRIANGLES,p.n,gl.UNSIGNED_SHORT,p.o)}};
  b3Bind(M.vb,M.ib);go(M.runs);if(M.druns){b3Bind(M.dvb,M.dib);go(M.druns)}}
// parts that move (the mill's sails): rebuilt every frame from the model's own recipe
function b3Dyn(I){if(!I.dyn)return;const M=I.mesh,D={g:{},vs:[],ref:M.ref};M.dyn(D);b3Lean(M,D);const gl=B3.gl,p=b3Pack(D);gxFree();if(!M.dvb){M.dvb=gl.createBuffer();M.dib=gl.createBuffer()}
  gl.bindBuffer(gl.ARRAY_BUFFER,M.dvb);gl.bufferData(gl.ARRAY_BUFFER,p.V,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,M.dib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.I,gl.DYNAMIC_DRAW);M.druns=p.runs}

// ---------- the flat camera's picture of a model: drawn once, straight on ----------
// a straight-on picture of a standing model, `z` pixels to one of the game's: at least down to `by`, and even about its middle
function b3Shot(I,by,pad,z,Lt){const sp=B3.sp,cx=I.mid!=null?I.mid:I.at[0];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;b3Each(I,(x,h,z)=>{const Y=z*sp-h;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,Y);y1=Math.max(y1,Y)},I.hub?1:0);if(I.dyn&&!I.hub)b3Dyn(I);// the mill's sails are drawn over its picture by the mill itself
  const hw=Math.ceil(Math.max(cx-x0,x1-cx))+2,W=hw*2,bot=Math.max(by,Math.ceil(y1)+1),H=Math.ceil(bot-y0)+2,ox=cx-hw,oy=bot-H;if(!(W>0&&W<1200&&H<1200))return null;
  const gl=B3.gl,c=B3.cv,cW=c.width,cH=c.height;if(GX.ok)gxLend(null);c.width=W*z;c.height=H*z;gl.viewport(0,0,W*z,H*z);gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  b3SetLight(Lt||B3.noon,[]);gl.uniform1f(B3.L.uM,1);gl.uniform4f(B3.L.uR,1,0,0,0);gl.uniform4f(B3.L.uC2,0,I.at[1],sp,B3.cp);gl.uniform2f(B3.L.uV,W,H);gl.uniform4f(B3.L.uO,ox,oy,0,0);b3Run(I);
  const out=document.createElement('canvas');out.width=W*z;out.height=H*z;out.getContext('2d').drawImage(c,0,0);if(GX.ok){c.width=cW;c.height=cH;gxBack()}B3.key='';return{c:out,W,H,ox,oy,bot}}
function bld3Sprite(b){if(!b3Init()){return b3Scaled(b)}
  const M=b3Model(b);if(!M)return null;const p=b3Shot(M,b.py,2,1);if(!p)return null;const sp=B3.sp,{c:out,H:Hh,ox,oy,bot}=p;
  // where the chimney's smoke rises from, and where the roof stops, in the picture's own pixels
  b.m3wo={eave:Hh*.55,str:.45,ivy:b3Kind(b)==='cottage'?1:0};if(M.chim){const[cx,ch,cz]=M.chim;b.m3wo.chim=[cx-ox,cz*sp-ch-oy,1];b.m3wo.cfy=cz*sp}
  if(M.skull)b.skullY=M.skull[2]*sp-M.skull[1];if(M.hub)b.hub=[M.hub[0],M.hub[2]*sp-M.hub[1]];
  if(bot>b.py)b.py=bot;b.m3M=M;return out}
// lit windows throw a little warm light once it gets dark
// (firelight flickers in them; in a lived-in house somebody sometimes walks past one; the 3D camera puts the light at the window itself)
function b3Glow(b){const M=b.m3M;if(!M||!M.wins||M.cen||cur.unlit&&!b.lit)return;const dk=1-ambient();if(dk<.25)return;const a0=Math.min(.6,(dk-.25)*.9),sp=B3.sp,n=M.wins.length,
    cyc=19+(b.x%5),pass=b.lit&&(T%cyc)<1.3?Math.floor(T/cyc)%n:-1;
  M.wins.forEach(([x,h,z],i)=>{let a=a0*(.84+.1*Math.sin(T*6.3+x*.7)+.06*Math.sin(T*15.1+z));if(i===pass)a*=.25+.75*Math.abs(Math.cos((T%cyc)/1.3*Math.PI));
    if(C3.active){if(C3.a&&!trnShows(M,x,z))return;const P=b3Proj([x,h,z]);if(P)(C3.sg||(C3.sg=[])).push([P[0],P[1],a,b3Sc([x,h,z])])}else glowAt.push([x,z*sp-h,'255,190,110',a])})}
// no WebGL: the old picture, blown up to the new footprint
function b3Scaled(b){const im0=Array.isArray(b.img)?b.img[0]:b.img;if(!im0)return null;const f=Math.max(1,(b.wt*TW+8)/im0.width),c=document.createElement('canvas');
  c.width=Math.round(im0.width*f);c.height=Math.round(im0.height*f);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im0,0,0,c.width,c.height);return c}

// ---------- the 3D camera's view of a model: drawn live into the stack of standing things ----------
// Every model in view is drawn once into one shared picture, each in its own cell, and that picture is taken across to the
// 2D side in a single copy that stays on the graphics chip. (Reading each model back by itself, some 25 a frame, made the
// whole game wait every time.) The stack of standing things then lays each model down from its cell at its own turn, so
// people still walk in front and behind.
// (a turned view turns the point first; b3Sc is the scale of what is drawn there)
function b3View(p){const dx=p[0]-C3.tx,dz=p[2]-C3.ty*B3.k;return[C3.tx+dx*C3.co-dz*C3.si,p[1],C3.ty*B3.k+dx*C3.si+dz*C3.co]}
function b3Sc(p){if(C3.a)p=b3View(p);return C3.F/(C3.D-(p[2]-C3.ty*B3.k)*C3.cp-(p[1]/B3.cp)*C3.sp)}
function b3Proj(p){if(C3.a)p=b3View(p);const sp=C3.sp,cp=C3.cp,rel=p[2]-C3.ty*B3.k,ht=p[1]/B3.cp,d=C3.D-rel*cp-ht*sp;return d<20?null:[C3.cx+C3.F*(p[0]-C3.tx)/d,C3.cy-C3.F*(ht*cp-rel*sp)/d]}
// (all: the ground of a place built as one model. Part of it is always behind the lens; the chip cuts it off there)
function b3Rect(M,all){let X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;
  const sp=C3.sp,cp=C3.cp,c0=B3.cp,tz=C3.ty*B3.k;let off=false;const co=C3.co,si=C3.si,tx=C3.tx,trn=C3.a;b3Each(M,(x,h,z)=>{if(trn){const dx=x-tx,dz=z-tz;x=tx+dx*co-dz*si;z=tz+dx*si+dz*co}const rel=z-tz,d=C3.D-rel*cp-h/c0*sp;if(d<20){off=true;return}const X=C3.cx+C3.F*(x-C3.tx)/d,Y=C3.cy-C3.F*(h/c0*cp-rel*sp)/d;if(X<X0)X0=X;if(X>X1)X1=X;if(Y<Y0)Y0=Y;if(Y>Y1)Y1=Y});if(off)return all?{sx:0,sy:0,sw:cw,sh:ch}:null;
  X0=Math.max(0,Math.floor(X0)-1);Y0=Math.max(0,Math.floor(Y0)-1);X1=Math.min(cw,Math.ceil(X1)+1);Y1=Math.min(ch,Math.ceil(Y1)+1);return X1>X0&&Y1>Y0?{sx:X0,sy:Y0,sw:X1-X0,sh:Y1-Y0}:null}
// Whatever he would walk into and that is no bigger than a cart has the faintest pale line round it, so it can be told from what only lies about.
// (the shape is drawn in one flat colour a pixel to each side, and then itself on top). How wide, in screen pixels; 0 for none.
const B3RIM=[1,.93,.74,.6],B3AROUND=[[-1,0],[1,0],[0,-1],[0,1]];
function b3Edge(b){if(btHere())return 0;if(b._ed==null){const M=b.m3M,F=typeof trnFoot==='function'?trnFoot(M.mesh):[0,0,0,0],small=F[1]-F[0]<58&&F[3]-F[2]<58;
    b._ed=!small||/fence|wall|rail|hedge|gate|post/.test(b.kind||'')||b.all||b.bt!=null||b.up===0?0:b.solid_||b.p3==='prop'&&b.tx!=null&&b.ty!=null?1:0}
  return b._ed&&(b.solid_||solid(b.tx,b.ty))?Math.max(1,Math.round(C3.ZS*.5)):0}
function b3Prep(L){if(!B3.ok)return;const todo=[];for(const d of L){const b=d[3];if(!b||!b.m3M)continue;b._r=null;const r=b3Rect(b.m3M,b.all);if(r){const e=b3Edge(b);if(e){r.sx-=e;r.sy-=e;r.sw+=2*e;r.sh+=2*e}b._r=r;b._one=0;todo.push(b)}}if(!todo.length)return;
  if(C3.a&&trnSwing()&&rmReady())trnOne(todo);
  for(const b of todo)b3Dyn(b.m3M);if(GX.on)gxLend(null);if(rmReady())rmGlass();const gl0=B3.gl,Lt=b3LightNow(),lamps=b3Lamps(todo);B3.lt=Lt;b3SetLight(Lt,lamps);
  // the lens has not moved and the same models are on screen: last frame's pictures still hold; only moving parts (sails) are redrawn
  const key=[C3.tx,C3.ty,C3.F,C3.D,C3.cx,C3.cy,C3.a*50,C3.sp*99].map(v=>v.toFixed(2)).join()+[,cw,ch,Lt.key,lamps.length].join(',')+'|'+todo.map(b=>(b._id||(b._id=++B3.ids))+(b.p3==='room'?'@'+b.m3M.at[0].toFixed(1)+'_'+b.m3M.at[1].toFixed(1):'')).join(',');
  const gl=B3.gl,still=key===B3.key;let draw=todo;
  if(still)draw=todo.filter(b=>b.m3M.dyn);else{B3.key=key;b3Cells(todo)}
  if(!draw.length){if(GX.on)gxBack();return}const c=B3.cv,q=B3.q;if(GX.on)gxLend(gxLay('B',B3.aw,B3.ah,true));else if(c.width!==B3.aw||c.height!==B3.ah){c.width=B3.aw;c.height=B3.ah}
  gl.viewport(0,0,B3.aw,B3.ah);gl.uniform1f(B3.L.uM,0);gl.uniform4f(B3.L.uR,C3.co,C3.si,C3.tx,C3.ty*B3.k);gl.uniform4f(B3.L.uC2,C3.tx,C3.ty*B3.k,C3.sp,C3.cp);gl.uniform2f(B3.L.uV,B3.aw,B3.ah);gl.enable(gl.SCISSOR_TEST);
  if(!still){gl.scissor(0,0,B3.aw,B3.ah);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
  // each model in its own cell, through the lens shifted so that its place on the screen falls on the cell
  for(const b of draw){const r=b._r,a=b._a;gl.scissor(a[0],B3.ah-a[1]-a[3],a[2],a[3]);if(still)gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const e=b3Edge(b)*q,ex=(C3.cx-r.sx)*q+a[0],ey=(C3.cy-r.sy)*q+a[1];
    if(e){gl.depthMask(false);gl.uniform4f(B3.L.uFl,...B3RIM);for(const[i,j]of B3AROUND){gl.uniform4f(B3.L.uC,C3.F*q,C3.D,ex+i*e,ey+j*e);b3Run(b.m3M)}gl.uniform4f(B3.L.uFl,0,0,0,0);gl.depthMask(true)}
    gl.uniform4f(B3.L.uC,C3.F*q,C3.D,ex,ey);b3Run(b.m3M)}
  gl.disable(gl.SCISSOR_TEST);if(GX.on){gxBack();return}const k=c3Canvas('B',B3.aw,B3.ah),g=k.getContext('2d');g.globalCompositeOperation='copy';
  if(!still)g.drawImage(c,0,0);else for(const b of draw){const a=b._a;g.save();g.beginPath();g.rect(a[0],a[1],a[2],a[3]);g.clip();g.drawImage(c,a[0],a[1],a[2],a[3],a[0],a[1],a[2],a[3]);g.restore()}
  g.globalCompositeOperation='source-over'}
// Where each model goes in the shared picture: shelves, tallest first. On a double-density screen the models are drawn at
// half the screen's resolution, which is still two or more dots to one art pixel, and a quarter of the work.
// (never bigger than the chip can hold: if it would be, everything is drawn at half the size)
function b3Cells(todo,q0){const q=B3.q=q0||(((window.devicePixelRatio||1)>=2||B3.low)&&c3SC>=4?.5:1),W=c3Up(cw*q);
  for(const b of todo){const r=b._r;if(b._one>1){b._a=b._lead._a;continue}if(q<1){const x=r.sx&~1,y=r.sy&~1;r.sw=r.sx+r.sw-x+1&~1;r.sh=r.sy+r.sh-y+1&~1;r.sx=x;r.sy=y}b._a=[0,0,r.sw*q,r.sh*q]}
  let x=0,y=0,h=0;for(const b of todo.filter(b=>!(b._one>1)).sort((a,b)=>b._a[3]-a._a[3])){const a=b._a;if(x+a[2]>W){x=0;y+=h+1;h=0}a[0]=x;a[1]=y;x+=a[2]+1;h=Math.max(h,a[3])}
  const H=c3Up(y+h);if(H>(B3.lim||(B3.lim=Math.min(8192,B3.gl.getParameter(B3.gl.MAX_TEXTURE_SIZE))))&&q>.2){b3Cells(todo,q/2);return}B3.aw=Math.max(B3.aw||0,W);B3.ah=Math.max(B3.ah||0,H)}
function b3Draw(b){const r=b._r,a=b._a,k=GX.on?GX.L.B:C3.cv.B;if(!r||!a||!k||b._one>1)return null;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(k,a[0],a[1],a[2],a[3],r.sx,r.sy,r.sw,r.sh);ctx.restore();return r}

// ---------- walking behind a building ----------
// A house that stands between the lens and the hero turns to glass while they are behind it: the whole house, so it is
// plain that they are behind it and not on it. It clears and fills in again over a third of a second.
const B3GLASS=.42;
function b3Fade(b,H,fy){const r=b._r;let on=false;if(H&&r&&fy>H.fy+3&&H.x<r.sx+r.sw&&r.sx<H.x+H.w&&H.y<r.sy+r.sh&&r.sy<H.y+H.h)
    on=[.2,.5,.85].some(k=>b3Over(b,H.cx,H.y+H.h*k));
  const now=performance.now(),dt=Math.min(.1,(now-(b._ft||now))/1000);b._ft=now;let f=b._fa==null?1:b._fa;f=on?Math.max(B3GLASS,f-dt*2.4):Math.min(1,f+dt*2.4);return b._fa=f}

// ---------- pointing at a building ----------
// A wall stands up from the ground, so the ground under the pointer is not what the player is pointing at: the front door
// covers tiles that lie inside the house, and a roof covers the meadow behind it. Ask the model itself instead.
function b3Over(b,mx,my){const r=b._r,I=b.m3M,V=I&&I.mesh.tri;if(!r||!V||mx<r.sx||my<r.sy||mx>r.sx+r.sw||my>r.sy+r.sh)return false;
  const Q=[];b3Each(I,(x,h,z)=>Q.push(b3Proj([x,h,z])));
  for(let i=0;i+2<V.length;i+=3){const p=Q[V[i]],q=Q[V[i+1]],s=Q[V[i+2]];if(!p||!q||!s)continue;
    const a=(q[0]-p[0])*(my-p[1])-(q[1]-p[1])*(mx-p[0]),c=(s[0]-q[0])*(my-q[1])-(s[1]-q[1])*(mx-q[0]),e=(p[0]-s[0])*(my-s[1])-(p[1]-s[1])*(mx-s[0]);
    if(a>=0&&c>=0&&e>=0||a<=0&&c<=0&&e<=0)return true}return false}
function b3DoorHit(b,wx,wy,mx,my){const D=b.m3M&&b.m3M.door;if(!D||!b.door)return false;const[x,z,h0,w,h]=D,g=3;
  if(C3.active){if(C3.a){if(!trnShows(b.m3M,x,z))return false;const p=b3Proj([x-w/2,h0+h+g,z]),q=b3Proj([x+w/2,0,z]);return!!p&&!!q&&mx>=Math.min(p[0],q[0])-6&&mx<=Math.max(p[0],q[0])+6&&my>=Math.min(p[1],q[1])&&my<=Math.max(p[1],q[1])}const p=b3Proj([x-w/2-g,h0+h+g,z]),q=b3Proj([x+w/2+g,0,z]);return!!p&&!!q&&mx>=p[0]&&mx<=q[0]&&my>=p[1]&&my<=q[1]}
  const y=z*B3.sp;return wx>=x-w/2-g&&wx<=x+w/2+g&&wy>=y-h0-h-g&&wy<=y}
