// ===================================================================
// THE CURSE OF THE TURN — Chapter One: The Stopped Hour
// An adventure in the 45 degree 2.5D pixel style. Every sprite above this line is the shared art
// (town, kit and ground textures); everything below is the game.
// Ground tiles are foreshortened (24x18) and walls stand up 12px.
// ===================================================================
const TW=24,TH=12,WH=16,cv=document.getElementById('cv'),$=id=>document.getElementById(id);
let ctx=cv.getContext('2d');// the 3D camera points this at one of its layers while that layer is being drawn
let MW=40,MH=30;
let rnd=rng(Date.now()|0);
const R=n=>Math.floor(rnd()*n),rr=(a,b)=>a+R(b-a+1),pick=a=>a[R(a.length)],chance=p=>rnd()<p,fr=Math.random;
const wpick=a=>{let t=0;for(const e of a)t+=e[1];let v=rnd()*t;for(const e of a){v-=e[1];if(v<=0)return e}return a[0]};
const D4=[[1,0],[-1,0],[0,1],[0,-1]],D8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const cheb=(a,b,c,d)=>Math.max(Math.abs(a-c),Math.abs(b-d)),manh=(a,b,c,d)=>Math.abs(a-c)+Math.abs(b-d);
const TX=x=>x*TW+12,TY=y=>y*TH+6,FY=y=>(y+1)*TH-2;
const wx=e=>TX(e.x),wy=e=>TY(e.y);
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

// ---------------- state ----------------
// cur: the map we stand in. map: 0 floor, 1 rock wall, 2 tree, 3 deep water, 4 building, 5 low obstacle (fence, barricade)
let state='title',cur=null,B=null,map,ter,fireG,smoke,thorn,traps,seen,vis,light,lamps,props,fprops,layer,wallRows,mons,items,npcs,bldgs,exits,trees,rooms=[],floor=1,mod=null,curse=0;
let party=[],P=null,H=null,inv=null,flags={},qs={},mstates={},combat=false,clock=0,nextTick=100,turn=0,stats=null,modal=false,perkQ=[],choices=[],lastAct=0,killer='',playT=0,mapVisits={};
// what the wisp is called: change it here and nowhere else (inside the code it is still 'tock')
const WISP='Inch',HERO_UNNAMED='Stranger';
let undoSnap=null,targeting=null,travel=null,confirmT=null,hover=null,pinned=null,wisps=[],amb=[],cutscene=null,dlg=null,lastSave=null;
let parts=[],floats=[],rings=[],bolts=[],arrows=[],lobs=[],flyers=[],dying=[],fxq=[],chain=0;
let camX=0,camY=0,shakeAmt=0,freeze=0,flashA=0,flashC='#fff',fadeA=0,fadeT=0,fadeFn=null,T=0,dispGold=0,beatT=0,SC=3,cw=0,ch=0,dpr=1,vign=null;

let GOPT={shake:1,nums:1,log:1};try{Object.assign(GOPT,JSON.parse(localStorage.getItem('cott_opt')||'{}'))}catch(e){}
function log(t,c){if(!GOPT.log)return;const el=$('log'),d=document.createElement('div');d.innerHTML=c?'<span style="color:'+c+'">'+t+'</span>':t;el.appendChild(d);while(el.children.length>4)el.removeChild(el.firstChild);setTimeout(()=>d.style.opacity=0,4800);setTimeout(()=>d.remove(),5900)}
function later(t,fn){if(t<=0)fn();else fxq.push({t,fn})}
function ftext(x,y,text,col='#fff',size=1,dur=.8){if(!GOPT.nums)return;floats.push({x,y,text,col,size,t:0,dur,vy:-30-size*8})}
function burst(x,y,col,n,spd=90,grav=200,size=2,life=.55){for(let i=0;i<n;i++){const a=fr()*6.283,v=spd*(.3+fr()*.9);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75-spd*.4,g:grav,c:col,s:size*(.6+fr()*.8),t:0,life:life*(.6+fr()*.8)})}}
function shake(a){if(GOPT.shake)shakeAmt=Math.max(shakeAmt,a)}
function hitstop(t){freeze=Math.max(freeze,t)}
function flash(c,a){flashC=c;flashA=Math.max(flashA,a)}
function ring(x,y,c,r,w=2){rings.push({x,y,c,r,w,t:0})}
function bigText(t,c='#f0c040',s='',kick=''){const b=$('big');b.className='';b.innerHTML=(kick?'<div class="kick">'+kick+'</div>':'')+'<div class="orn" style="color:'+c+'"><i></i>◆<i></i></div><div class="t" style="color:'+c+'">'+t+'</div>'+(s?'<div class="s">'+s+'</div>':'')+'<div class="orn" style="color:'+c+'"><i></i>◇<i></i></div>';void b.offsetWidth;b.className='go'}
const grid=v=>Array.from({length:MH},()=>Array(MW).fill(v));
const inb=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH;

// ---------------- the party: P and H always mean "the hero whose turn it is" ----------------
const isHero=e=>!!(e&&e.hero);
const alive=()=>party.filter(h=>!h.down);
const leader=()=>alive()[0]||party[0];
const HD=id=>HEROES.find(h=>h.id===id);
function setActor(h){P=h;H=hdOf(h)}
function withP(h,fn){const oP=P,oH=H;setActor(h);try{return fn()}finally{P=oP;H=oH}}
const heroAt=(x,y)=>party.find(h=>!h.down&&h.x===x&&h.y===y);
const monAt=(x,y)=>mons.find(m=>m.x===x&&m.y===y&&!m.dead);
const npcAt=(x,y)=>npcs.find(n=>n.x===x&&n.y===y&&!n.gone);
const itemAt=(x,y)=>items.find(t=>t.x===x&&t.y===y);
const entAt=(x,y)=>heroAt(x,y)||monAt(x,y)||npcAt(x,y);
const solid=(x,y)=>!inb(x,y)||map[y][x]!==0||thorn[y][x]>0;
const opaque=(x,y)=>!inb(x,y)||map[y][x]===1||map[y][x]===2||map[y][x]===4;
const isWater=(x,y)=>inb(x,y)&&map[y][x]===3;
const hazard=(x,y)=>['lava','spikes','pod'].includes(ter[y][x])||fireG[y][x]>0;
// distance field from a tile (or from every hero when sx is an array of tiles)
function bfs(sx,sy,ignoreHaz){const d=grid(999),q=[];if(Array.isArray(sx)){for(const s of sx){d[s[1]][s[0]]=0;q.push(s)}}else{d[sy][sx]=0;q.push([sx,sy])}
  for(let i=0;i<q.length;i++){const[x,y]=q[i];for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(!solid(nx,ny)&&d[ny][nx]===999&&(ignoreHaz?ter[ny][nx]!=='lava':!hazard(nx,ny))){const o=monAt(nx,ny);if(o&&o.obj&&!ignoreHaz)continue;const w=npcAt(nx,ny);if(w&&!cartInWay(w))continue;d[ny][nx]=d[y][x]+1;q.push([nx,ny])}}}return d}
function los(x0,y0,x1,y1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=1;i<n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);if(opaque(x,y)||thorn[y][x]>0)return false}return true}

// ---------------- the hour: 100 time = one minute. Day 1 begins at 6:00 ----------------
const minuteOf=()=>Math.floor(clock/100)+360;
const dayNum=()=>Math.floor(minuteOf()/1440)+1;
const hhmm=()=>{const m=minuteOf()%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function dayLight(){const h=(minuteOf()%1440)/60;if(h>=7&&h<18)return 1;if(h>=18&&h<21)return 1-(h-18)/3*.68;if(h>=5&&h<7)return .32+(h-5)/2*.68;return .32}
const isNight=()=>dayLight()<.6;
function ambient(){if(!cur)return 1;if(cur.deep)return cur.deep.a;/* under a mountain there is no hour of the day */if(cur.dark)return 0;if(cur.indoor)return .78;return cur.dim?Math.min(dayLight(),cur.dim):cur.lum?Math.max(dayLight(),cur.lum):dayLight()}

// sight: every standing hero sees; lamps and the party's own lights push back the dark
function fov(){if(cur.deep){vis=grid(true);for(const r of seen)r.fill(1);light=grid(cur.deep.l);return}vis=grid(false);light=grid(0);const amb0=ambient(),night=!cur.dark&&!cur.indoor&&amb0<.6;
  const mark=(x,y)=>{seen[y][x]=1;if(map[y][x]===1)for(let k=1;k<=3&&y-k>=0&&map[y-k][x]===1;k++)seen[y-k][x]=1};
  for(const h of alive()){const sight=h.sight+(cur.dark?0:cur.indoor?3:night?-1:3)-(h.blind>0?3:0);
    for(let a=0;a<360;a+=1.5){const dx=Math.cos(a*Math.PI/180),dy=Math.sin(a*Math.PI/180);let x=h.x+.5,y=h.y+.5;
      for(let i=0;i<=sight;i++){const tx=x|0,ty=y|0;if(tx<0||ty<0||tx>=MW||ty>=MH)break;const d=Math.hypot(tx-h.x,ty-h.y);
        if(!vis[ty][tx])mark(tx,ty);vis[ty][tx]=true;const lr=cur.dark?h.sight+.5:night?5.5:99;const l=d<lr?1-Math.pow(d/lr,2)*.82:0;light[ty][tx]=Math.max(light[ty][tx],l,amb0);
        if(opaque(tx,ty))break;x+=dx;y+=dy}}}
  for(const t of lamps){if(!seen[t.ty]||!seen[t.ty][t.tx])continue;const r=t.r||4,R=Math.ceil(r+1.4);for(let y=t.ty-R;y<=t.ty+R;y++)for(let x=t.tx-R;x<=t.tx+R;x++){if(!inb(x,y)||!vis[y][x])continue;const d=Math.hypot(x-t.tx,y-t.ty)/(r+1.4);if(d<1)light[y][x]=Math.max(light[y][x],Math.pow(1-d*d,2)*.9)}}}
