// ================= Dunnet's mill: C02.2 and the way home in C02.3 (STORY.md) =================
// The mill's own door, barred until now, opens on the mill floor (`millfloor`). The hatch in the Miller's House stays; the cellar runs
// under both. Rats slip between the beats of the wheel and leave showers of grain hanging in the air. In the Knot the showers hang
// along the way down; until the cellar is quiet they hang over the lane as well. When the Rat King is beaten, daylight comes up through
// the boards. On the mill's wall, inside its own footprint: the sling the children ride, and an old scratch the shadow used to fit.
// flags.millDay: the day he slept. flags.shadowmark: 1 marked, and Nell has said whose scratch it is · 2 marked alone.
C3MAPS.add('millfloor');
const MWS={t:0,n:0,rot:0,hy:0,dt:0,king:null,day:null,rat:null,z:0,bt:1.7};
const mwUnquiet=()=>!!flags&&!flags.cellar_done;
const mwHour=()=>minuteOf()%1440/60,mwSun=()=>mwHour()>6.6&&mwHour()<17.6;
const mwAsleep=()=>!!flags&&flags.millDay===dayNum();

// ---------- grain that has not landed yet ----------
let GNL=[];
function gnAdd(x,y,o){GNL.push(Object.assign({x:TX(x),y:FY(y),tx:Math.round(x),ty:Math.round(y),s:hash(Math.round(x*3)+7,Math.round(y*5)+3)*99,st:0,t:9,dir:1},o||{}))}
function gnSound(){for(let i=0;i<9;i++)noise(.03,.035,4200+Math.random()*2600,i*.045+Math.random()*.03);tone(2300,.05,'triangle',.012,1700,.1)}
// the shortest way between two tiles, as a list of tiles
function gnPath(a,b){const D=grid(-1),q=[b];D[b[1]][b[0]]=0;while(q.length){const[x,y]=q.shift();if(x===a[0]&&y===a[1])break;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+i,Y=y+j;if(inb(X,Y)&&D[Y][X]<0&&!map[Y][X]){D[Y][X]=D[y][x]+1;q.push([X,Y])}}}
  if(D[a[1]][a[0]]<0)return[];const out=[a.slice()];let[x,y]=a;while(D[y][x]>0){const n=[[1,0],[-1,0],[0,1],[0,-1]].map(([i,j])=>[x+i,y+j]).find(([X,Y])=>inb(X,Y)&&D[Y][X]===D[y][x]-1);if(!n)break;[x,y]=n;out.push(n)}return out}
function gnAlong(p,from,step,max,o){for(let i=from,k=0;i<p.length-1&&k<max;i+=step,k++)gnAdd(p[i][0],p[i][1],Object.assign({dir:Math.sign(p[i+1][0]-p[i][0])||(k%2?1:-1)},o))}
function gnFrame(dt){for(const g of GNL){g.t+=dt;if(g.st===0){if(g.life!=null&&(g.life-=dt)<0||P&&Math.hypot((P.rx-g.x/TW+.5),(P.ry+1-(g.y+2)/TH))<.95){const near=Math.abs(P.rx-g.x/TW)<4;g.st=1;g.t=0;if(near)gnSound()}}
    else if(g.st===1&&g.t>2.4){if(g.again){g.st=2;g.t=0}else g.dead=1}else if(g.st===2&&g.t>g.again){g.st=0;g.t=0}}
  if(GNL.some(g=>g.dead))GNL=GNL.filter(g=>!g.dead)}
const gnSeen=g=>inb(g.tx,g.ty)&&(cur.dark?vis[g.ty][g.tx]:seen[g.ty][g.tx]);
const GNC=['#ffe9a8','#e8b858','#f6d27c','#c89038'];
function gnDraw(g){const f=g.st===1,al=f?Math.min(1,(2.4-g.t)*1.2):Math.min(1,g.t*.8);mlAt(g.x,0,g.y,()=>{for(let i=0;i<54;i++){const a=hash(i*7+g.s|0,i+3),b=hash(i*3+1,g.s+i*5|0),k=i/54;let h=2+Math.sin(k*2.3)*30+a*7-3,x=-g.dir*(k*26-9)+(b-.5)*(4+k*8);
    if(f){const t=Math.max(0,g.t-(k*.22+a*.12));h=Math.max(.4+b*.6,h-150*t*t);x+=(b-.5)*t*(h<1.2?2:0)}else{h+=Math.sin(T*.9+a*20)*.5;x+=Math.cos(T*.7+b*20)*.35}
    ctx.globalAlpha=al*(f?1:.84+.16*Math.sin(T*1.6+a*30));ctx.fillStyle=GNC[i&3];const s=b>.55?2:b>.2?1.5:1;ctx.fillRect(x-s/2,-h-s,s,s)}
   ctx.globalAlpha=al*.16;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(-g.dir*3,-.5,8,2,0,0,6.283);ctx.fill();ctx.globalAlpha=1})}

// ---------- the paint and the models ----------
{const t0=p3Textures;p3Textures=function(){t0();const T=(n,c,r)=>b3Tex(n,c,r),B=b3Paint;
  T('mw_flour',B(16,16,841,({F,R})=>{F(0,0,16,16,'#ece4d0');for(let i=0;i<26;i++)F(R()*15|0,R()*15|0,1,1,R()<.5?'#fffaf0':'#d2c6ac')}),1);
  // the great wheel: a timber ring on four spokes, its cogs in the rim
  T('mw_wheel',B(64,64,842,({g,P})=>{g.clearRect(0,0,64,64);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const X=x-31.5,Y=y-31.5,r=Math.hypot(X,Y),a=Math.atan2(Y,X);if(r>31.4)continue;const cog=((a/(Math.PI/16))%1+1)%1<.55;if(r>28&&!cog)continue;const sp=Math.abs(X)<3.4||Math.abs(Y)<3.4;if(r<20.5&&!sp&&r>6)continue;
      const l=1+(-X-Y)/130,ring=r>20.5&&r<28,seg=Math.floor((a+Math.PI)/(Math.PI/4))%2;P(x,y,b3C(r>28?'#caa468':ring?(r<21.6||r>27?'#4a2e18':seg?'#8a5c34':'#7c5230'):r<6?(r<3?'#3a3430':'#5a4c40'):(Math.abs(X)<3.4?Math.abs(X):Math.abs(Y))>2.4?'#5a3a20':'#96683c',l))}}))}}
Object.assign(B3MAT,{mw_flour:0,mw_wheel:6});
function mwOpen(M,x,z,s,full){p3Drum(M,'sw_sack',null,x,z,5.6*s,7*s,0,3*s);p3Drum(M,'sw_sack',null,x,z,7*s,6.4*s,3*s,10*s*full);p3Drum(M,'sw_sack',null,x,z,6.4*s,7.6*s,10*s*full,12*s*full);b3OctLid(M,'mw_flour',x,z,6.4*s,11*s*full)}
ktMore({
 // stones, hopper and chute on their frame, and the great wheel on the wall that drives them
 mwworks:{n:'The mill works',g:'Market & work',big:1,f(M,{x,z}){const b=z-23,c=b+19;M.ref=[x,40,b-20];
   b3Box(M,'planks',x-31,x+31,0,17,b+3,b+35,{top:'planks'});for(const a of[-30,-10,10,30])b3Box(M,'wood',x+a-2,x+a+2,0,19,b+34,b+36.6,{});b3Box(M,'wood',x-32,x+32,16,19.4,b+33.6,b+37,{});
   p3Drum(M,'stoneD','stone',x-8,c,17,17,19,24);p3Drum(M,'stone','stone',x-8,c,16,16,25,32);p3Drum(M,'p_iron','p_iron',x-8,c,3,2.4,32,74);
   for(const a of[-1,1])for(const d of[-1,1])p3Beam(M,'wood',[x-8+a*13,24,c+d*9],[x-8+a*10,44,c+d*7],1.8);b3Q(M,'planks',[x-14,38,c+6],[x-2,38,c+6],[x+5,50,c+11],[x-21,50,c+11],24,12,{ref:[x-8,44,c]});b3Q(M,'planks',[x-14,38,c-6],[x-14,38,c+6],[x-21,50,c+11],[x-21,50,c-9],20,12,{ref:[x,44,c]});b3Q(M,'planks',[x-2,38,c+6],[x-2,38,c-6],[x+5,50,c-9],[x+5,50,c+11],20,12,{ref:[x-20,44,c]});b3Box(M,'mw_flour',x-18,x+2,47,48,c-7,c+9,{});
   p3Beam(M,'planks',[x+8,20,c+6],[x+23,11,b+40],6);mwOpen(M,x+24,b+43,.9,1);
   p3LogZ(M,'wood','woodL',x-8,78,b,b+13,4.4);M.vx=[[x-38,110,b+13],[x+36,8,b+44]];
   M.dyn=D=>{D.ref=[x,60,b-20];const a=-MWS.rot,X=x-8,H=78,R=29,Z=b+9,Q=(u,v)=>[X+u*Math.cos(a)-v*Math.sin(a),H+u*Math.sin(a)+v*Math.cos(a),Z];p3Q(D,'mw_wheel',Q(-R,-R),Q(R,-R),Q(R,R),Q(-R,R),{ref:[X,H,Z-20]});
     const r=MWS.rot*3;D.ref=[x,20,b-20];p3Beam(D,'p_iron',[X-Math.cos(r)*13,33.4,c-Math.sin(r)*13],[X+Math.cos(r)*13,33.4,c+Math.sin(r)*13],2.4);
     // meal running down the chute, a little with each beat
     const k=Math.max(0,1-MWS.t/.9);if(k>0)p3Beam(D,'mw_flour',[x+17,17,b+36],[x+23,12.6,b+41],1+k*2,{sh:1.3})}}},
 mwhoist:{n:'The sack hoist',g:'Market & work',big:1,f(M,{x,z}){const c=z-12;M.ref=[x,50,c-30];for(const a of[-14,14]){b3Box(M,'wood',x+a-1.6,x+a+1.6,0,108,c-10,c-7,{});for(let h=12;h<104;h+=18)b3Box(M,'p_iron',x+a-2,x+a+2,h,h+1.6,c-10.4,c-6.6,{})}b3Box(M,'wood',x-17,x+17,106,110,c-11,c-6,{});p3LogZ(M,'woodL','p_logE',x,103,c-8,c+2,4);kbx(M,'planks',x,c,30,22,0,1.2);
   M.vx=[[x-15,106,c-10],[x+15,0,c+12]];M.dyn=D=>{D.ref=[x,50,c-30];const h=2+MWS.hy*64;kbx(D,'planks',x,c,26,19,h,h+2);for(const a of[-1,1])p3Beam(D,'p_rope',[x+a*12,h+2,c],[x,Math.min(100,h+30),c],1);p3Beam(D,'p_rope',[x,Math.min(100,h+30),c],[x,103,c],1.2);swSack(D,x,c+1,h+2,1.05)}}},
 mwloft:{n:'The sack loft',g:'Stores',big:1,f(M,{x,z}){const b=z-23,L=x-36,R=x+70,H=66;M.ref=[x,60,b-20];b3Box(M,'planks',L,R,H,H+3,b,b+19,{top:'planks'});b3Box(M,'woodL',L,R,H-2.4,H+3.6,b+18,b+20.6,{});for(let X=L+20;X<R;X+=40){p3Beam(M,'wood',[X,H-15,b+2],[X,H-2,b+13],2.8);b3Box(M,'wood',X-1.6,X+1.6,H-3,H,b,b+18,{})}
   for(const[a,d,s]of[[28,8,1.05],[43,9,1],[57,8,1.05],[36,7,.9]])swSack(M,x+a,b+d,H+3+(a===36?14:0),s)}},
 mwopen:{n:'Sacks, just begun',g:'Stores',f(M,{x,z,v}){mwOpen(M,x-6,z-14,1,1);mwOpen(M,x+7,z-12,1,v?.7:1);mwOpen(M,x,z-4,1,.55)},vs:2},
 mwbin:{n:'The meal bin',g:'Stores',f(M,{x,z}){const b=z-23;b3Walls(M,'planks',x-14,x+14,0,18,b+3,b+20);b3Box(M,'woodL',x-15,x+15,17,19,b+18,b+21,{});b3Box(M,'mw_flour',x-13,x+13,14,16,b+4,b+18,{});b3Q(M,'planks',[x-14,19,b+3],[x+14,19,b+3],[x+14,38,b+1],[x-14,38,b+1],28,18,{ref:[x,28,b-20]});kbx(M,'woodL',x+5,b+11,3,9,17,18.4);kbx(M,'p_iron',x+5,b+17,6,5,16.4,20)}},
 mwbowl:{n:'A bowl of flour',g:'Indoors',f(M,{x,z}){const c=z-11;for(const a of[-1,1])for(const d of[-1,1])p3Beam(M,'wood',[x+a*8,0,c+d*6],[x+a*6,12,c+d*4],2);p3Drum(M,'planks','woodL',x,c,11,11,12,14);p3Drum(M,'p_pot',null,x,c,3.4,6.2,14,19);b3OctLid(M,'mw_flour',x,c,5.4,18);p3Beam(M,'woodL',[x+2,18,c],[x+9,24,c-2],1.4)}},
 // on the mill's own wall: a stone foot with an iron peg, the old scratch, and the shadow's end a fingernail below it all day long
 mwmarks:{n:'The mill wall',g:'Stone & old',f(M,{x,z}){const F=z-2;b3Box(M,'stone',x-13,x+11,0,40,F-15,F,{top:'stone'});b3Box(M,'stoneD',x-15,x+13,0,5,F-16,F+2,{top:'stone'});b3Box(M,'stoneD',x-14,x+12,40,43,F-16,F+1.4,{top:'stone'});
   p3Q(M,'mw_slab',[x-11,6,F+.5],[x+9,6,F+.5],[x+9,36,F+.5],[x-11,36,F+.5],{ref:[x,20,F-20],sh:1.02});
   p3LogZ(M,'p_iron','p_iron',x-1,35,F-2,F+6,1.3);M.vx=[[x-13,38,F],[x+11,6,F+3]];
   M.dyn=D=>{D.ref=[x,20,F-20];if(mwSun()){const X=(12-mwHour())*1.55;p3Beam(D,'soot',[x-1,33,F+1],[x-1+X,mwArc(X)-3,F+1],1.2)}if(flags.shadowmark){const X=flags.markX||0;kbx(D,'canvas',x-1+X,F+1.2,5,.8,mwArc(X)-4.6,mwArc(X)-3.2,{sh:1.85,ol:false})}}}},
 mwsling:{n:'The mill sling',g:'Market & work',big:1,f(M,{x,z}){const c=z-22,X=x+25;M.ref=[x,60,c-30];p3Beam(M,'wood',[x-4,76,c-8],[X+3,86,c],3);p3Beam(M,'wood',[x+2,62,c-6],[X-6,82,c-1],2.2);p3LogZ(M,'woodL','p_logE',X,83,c-3,c+3,3);
   M.vx=[[X-12,84,c-6],[X+12,0,c+6]];M.dyn=D=>{D.ref=[x,60,c-30];const h=mwSlingH(),w=Math.sin(T*1.1)*1.6;p3Beam(D,'p_rope',[X,82,c],[X+w*.6,h+26,c],1);for(const a of[-1,1])p3Beam(D,'p_rope',[X+w*.6,h+26,c],[X+w+a*9,h+3,c],.9);kbx(D,'canvas',X+w,c,19,8,h,h+2.4);kbx(D,'woodL',X+w,c,21,2,h+1.6,h+3.4)}}},
 // his own bed, with him in it at last
 mwbed:{n:'Dunnet, asleep',g:'Indoors',f(M,{x,z}){P3KIND.bed(M,{x,z,v:0});const c=z-15;b3Box(M,'k_quilt',x-5.4,x+5.4,9.4,14,c-3,c+11,{});kbx(M,'k_quilt',x,c+3,7,9,14,16);p3Drum(M,'mw_face','mw_face',x,c-7,3.4,3.6,10.4,16);for(const a of[-1,1])kbx(M,'mw_face',x+a*5.4,c-7,4.4,1.6,12,14);kbx(M,'mw_face',x,c-3.2,1.8,2.2,12.4,14.2);kbx(M,'canvas',x,c-7.6,7,6.6,15,17.6);p3Beam(M,'canvas',[x,17,c-8],[x+6,15,c-5],2.4);p3Beam(M,'woodL',[x+7,10,c+2],[x+11,16,c+3],1.2)}}});
const mwArc=X=>16+X*X*.06;
{const t0=p3Textures;p3Textures=function(){t0();b3Tex('mw_slab',b3Paint(20,30,844,({F,P,R})=>{F(0,0,20,30,'#cdc3aa');for(let i=0;i<60;i++)F(R()*20|0,R()*30|0,1+(R()*2|0),1,R()<.5?'#d9d0b8':'#bdb298');F(0,0,20,1,'#e6dec8');F(0,29,20,1,'#94896f');F(0,0,1,30,'#ddd4bd');F(19,0,1,30,'#a2977c');for(let i=0;i<9;i++)F(R()*7|0,27+(R()*3|0),2,1,'#7d8f56');
   // the old scratch: a shallow curve, cut deep, with a light lower lip
   for(let x=2;x<18;x++){const y=Math.round(20-Math.pow(x-9.5,2)*.06);P(x,y,'#4a4132');P(x,y+1,'#efe8d4')}for(const x of[4,9,14]){const y=Math.round(20-Math.pow(x-9.5,2)*.06);F(x,y-2,1,3,'#4a4132')}}));
  b3Tex('mw_face',b3Paint(8,8,843,({F})=>{F(0,0,8,8,'#7a9a4a');F(0,0,8,2,'#93b45c');F(0,6,8,2,'#5e7a38')}),1)}}
Object.assign(B3MAT,{mw_face:0,mw_slab:0});
const mwKids=()=>mwSun()&&!tutOn();
function mwSlingH(){if(!mwKids())return 24;const u=(T/9)%1,e=q=>q*q*(3-2*q);return 5+47*(u<.42?1-e(u/.42):u<.55?0:u<.9?e((u-.55)/.35):1)}

// ---------- the mill floor ----------
MAPS.millfloor={id:'millfloor',sharpTop:1,name:'Dunnet\'s Mill',sub:'It has not stopped. Neither has he',bio:'inside',indoor:1,tier:1,key:5,wisps:0,
 rows:["##############","##############","#.f..%W%..B.##","#.O.........H#","#............#","#o...........#","#...........p#","#t..........k#","##..........##","###...dd...###","####......####"],
 legend:{f:ktProp('mwloft',{solid:0,big:1}),'%':{m:5},W:ktProp('mwworks',{big:1}),B:ktProp('mwbin'),O:ktProp('mwhoist',{big:1}),H:{hole:{to:'cellar',label:'Cellar hatch',look:'hatch'}},o:ktProp('mwopen'),p:ktProp('mwopen',{v:1}),t:ktProp('mwbowl'),k:ktProp('sackpile'),d:exitTo('road','millin')},
 spawns:{start:[6,8]},
 firstVisit(){if(mwUnquiet())later(1.1,()=>cartBark('dunnet','Next one. No. That one isn\'t here yet.',4))},
 onLoad(){Object.assign(MWS,{t:0,dt:0,hy:0,rat:null});tutCatchUp()}};
// the foot of the tower: its front is many-sided, as the mill is outside
RMSET.millfloor={H:118,rail:26,low:'stone',up:'plaster',post:[1,4.95,9.2],beams:1,floor:'board',win:[],hang:[['rm_win',[12,2,'ne'],62,20,24],['rm_win',[0,6,'w'],58,20,24]],lamps:[[9.6,4.6]],cut:[[12,2],[1,8],[12,8],[2,9],[11,9]]};
INDOOR.millfloor={rugs:[],windows:[],lanes:[[6.5,9,6.5,4],[3,3,11,3]]};
TONE.millfloor=.95;OST_PLACE.millfloor=OST_PLACE.millhouse||'field';

// ---------- on the road: the door, the wall, the sling, and grain all over the lane ----------
function mwPlace(k,tx,ty,o){const q=ktProp(k,o).prop;if(props.some(p=>p.kind===k))return;props.push({img:q.img,kind:q.kind,x:TX(tx),y:FY(ty)+1,tx,ty,fy:ty+.4,ph:0,pid:'p'+tx+'_'+ty,solid:0,big:1,m3o:q.m3o,m3k:q.m3k})}
{const R=MAPS.road,b=R.bld.find(b=>b.m3==='windmill'),ol=R.onLoad;b.lit=1;b.door={to:'millfloor',at:'start',when:()=>!tutOn(),no:'The mill door is barred from inside.'};
 R.spawns.millin=[b.x,b.y+1];R.spawns.millwalk=[b.x+1,b.y+2];R.nolane=[...(R.nolane||[]),'millin','millwalk'];
 R.onLoad=function(){ol&&ol.call(this);mwPlace('mwmarks',b.x-1,b.y);mwPlace('mwsling',b.x+1,b.y);
  if(nellAt()==='mill')mons=mons.filter(m=>m.obj||Math.hypot(m.x-b.x,m.y-b.y)>16);// nothing comes near while Nell is there
  if(mwUnquiet()){const N=exits.find(e=>e.to==='town');if(N){const p=gnPath([b.x,b.y+1],[N.x,N.y]);gnAlong(p,2,4,9,{again:14})}gnAdd(b.x-3,b.y+2,{again:14});gnAdd(b.x+3,b.y+3,{again:14,dir:-1})}}}
{const M=MAPS.town,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);if(mwUnquiet()&&!tutOn()){const N=exits.find(e=>e.to==='road');if(N)gnAlong(gnPath([N.x,N.y],[22,17]),2,4,3,{again:14})}}}
{const M=MAPS.millhouse,ol=M.onLoad;M.sub='The bed is made';M.firstVisit=function(){if(!mwAsleep())later(.9,()=>tockSay('Nobody has slept in that bed for a week.'))};
 M.onLoad=function(){ol&&ol.call(this);if(Q('mill')>=2&&mwAsleep()){const p=props.find(q=>q.kind==='bed');if(p){p.kind='mwbed';p.m3k='mwbed';p.big=1;rwLook(p,0)}}}}
// every loadMap starts with clean air
{const f=loadMap;loadMap=function(...a){GNL=[];MWS.day=null;MWS.king=null;if(flags&&flags.millwalk===1&&a[0]!=='road')flags.millwalk=2;const r=f.apply(this,a);const k=mons.find(m=>m.k==='ratking');if(k&&mons.some(m=>m.k==='nest'))k._arm=1;return r}}

// ---------- in the Knot: follow it ----------
{const f=windFloor;windFloor=function(w,fl){const id=f(w,fl),M=MAPS[id],o=M.onLoad;M.onLoad=function(){o&&o.call(this);if(w.id!=='cellar')return;const s=items.find(i=>i.k==='hole'&&i.fl);if(!s)return;const p=gnPath([P.x,P.y],[s.x,s.y]);gnAlong(p,3,4,40,{});MWS.trail=p;later(1.6,()=>{if(cur===M&&!combat)mwRun(p.slice(1,9))})};return id}}
// a rat goes along a list of tiles, too fast to catch
function mwRun(p,o){if(!p||p.length<2||MWS.rat)return;const n=placeNpc(NPCS.find(q=>q.id==='mwrat'));n.x=n.rx=p[0][0];n.y=n.ry=p[0][1];MWS.rat=Object.assign({n,p,i:0,u:0},o||{});noise(.05,.05,3000);tone(1500,.06,'square',.012,2100)}
function mwRatFrame(dt){const R=MWS.rat;if(!R)return;if(!npcs.includes(R.n)){MWS.rat=null;return}R.u+=dt*11;while(R.u>=1){R.u--;R.i++;if(R.i>=R.p.length-1){R.n.gone=1;npcs=npcs.filter(q=>q!==R.n);MWS.rat=null;return}if(R.grain&&R.i%3===1&&GNL.length<6)gnAdd(R.p[R.i][0],R.p[R.i][1],{life:MWS.bt*3.4,t:.8,dir:Math.sign(R.p[R.i+1][0]-R.p[R.i][0])||1})}
  const a=R.p[R.i],b=R.p[R.i+1];R.n.rx=a[0]+(b[0]-a[0])*R.u;R.n.ry=a[1]+(b[1]-a[1])*R.u;R.n.x=Math.round(R.n.rx);R.n.y=Math.round(R.n.ry);if(b[0]!==a[0])R.n.face=Math.sign(b[0]-a[0])}
// his armour, and what is under the floor
function mwArmour(k){ftext(wx(k),wy(k)-62,'HIS ARMOUR BREAKS','#ffd23a',1.1,1.6);shake(5);for(const c of['#8a8a90','#c8a040','#5a5a62'])burst(wx(k),wy(k)-22,c,16,130,320,2.6,.9);for(let i=0;i<6;i++)tone(900+Math.random()*1400,.12,'triangle',.05,500,i*.09);noise(.3,.14,1800)}
function mwDaylight(){const k=MWS.king||[P.x,P.y];for(let i=0;i<9;i++)tone(1600-i*120,.08,'triangle',.03,700,.6+i*.16);later(2.1,()=>{if(!WND||!cur.id.endsWith('#K'))return;MWS.day={x:k[0],y:k[1],t:0};lamps.push({x:TX(k[0]),y:FY(k[1])-6,k:'w',tx:k[0],ty:k[1],r:7});fov();toast('THE RAT KING','His armour drops between the boards. There is daylight under them.','gold',7)})}
{const f=windTick;windTick=function(){f();if(!WND)return;const k=mons.find(m=>m.k==='ratking'&&!m.dead);if(!k)return;MWS.king=[k.x,k.y];if(k._arm===1&&!mons.some(m=>m.k==='nest'&&!m.dead)){k._arm=2;mwArmour(k)}}}
{const f=windClear;windClear=function(){if(cur.wind.id==='cellar')mwDaylight();f()}}
// daylight standing up through a gap between two boards
function mwShaft(x0,x1,y,H,a,sd){const g0=(l,r,h,lean,al)=>{const A=mlPt(l,0,y),B=mlPt(r,0,y),C=mlPt(r+lean,h,y),D=mlPt(l+lean,h,y);if(!A||!B||!C||!D)return;ctx.save();if(!A[3])ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,A[1],0,C[1]);g.addColorStop(0,'rgba(255,240,190,'+al+')');g.addColorStop(.3,'rgba(255,232,176,'+al*.45+')');g.addColorStop(1,'rgba(255,232,176,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.lineTo(C[0],C[1]);ctx.lineTo(D[0],D[1]);ctx.closePath();ctx.fill();ctx.restore()};
  // thin blades of light, no two the same height, each over its own piece of the gap
  const n=Math.max(3,Math.round((x1-x0)/6));for(let i=0;i<n;i++){const p=(i+hash(i+sd*9,3)*.7)/n,m=Math.sin(Math.PI*Math.min(1,p+.08)),l=x0+(x1-x0)*p,w=2+hash(i,sd*7+2)*6;g0(l,Math.min(x1,l+w),H*(.45+.75*hash(sd*5+1,i))*(.5+m*.5),3+(p-.5)*10,a*(.35+.65*m)*(.8+.2*Math.sin(T*.9+i*2+sd)))}
  const A=mlPt(x0,0,y),B=mlPt(x1,0,y);if(!A||!B)return;ctx.save();if(!A[3])ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(A[0],0,B[0],0),c='rgba(255,246,214,';g.addColorStop(0,c+'0)');g.addColorStop(.18,c+Math.min(1,a*2.4)+')');g.addColorStop(.82,c+Math.min(1,a*2.4)+')');g.addColorStop(1,c+'0)');ctx.fillStyle=g;const t=Math.max(1.5,(A[2]||1)*.9);ctx.fillRect(A[0],A[1]-t/2,B[0]-A[0],t);ctx.restore()}
{const f=mlLife;mlLife=function(L,on3){f(L,on3);if(!cur||!P||state==='title')return;for(const g of GNL)if(g.st<2&&gnSeen(g))L.push([g.y+.4,()=>gnDraw(g),g.y,,,,[g.x,g.y,.4]]);
  const D=cur.id==='millfloor'&&flags.cellar_done?{x:10.6,y:5,t:9}:MWS.day;if(D){const k=Math.min(1,D.t/2.5);for(const[a,w,d]of[[-1.7,1.5,-1.25],[-.9,2.3,-.55],[-2.2,1.7,.15],[-.3,2,.85],[-1.6,1.4,1.5]]){const y=FY(D.y+d)-1,x=TX(D.x+a);L.push([y-1,()=>mwShaft(x,x+w*TW,y,30,.36*k,d+3),y])}}
  if(cur.id==='road'&&mwKids()){const p=props.find(q=>q.kind==='mwsling');if(p&&p.m3M!==undefined){const x=p.x+25+Math.sin(T*1.1)*1.6,y=p.y-22*TH/TW,h=mwSlingH();['slinggirl','slingboy'].forEach((id,i)=>{const C=pxGet(id);if(!C)return;const F=C.idle&&C.idle.se||C.rot&&C.rot.se,im=F&&F[Math.floor(T*7+i*3)%F.length];if(im)L.push([p.y+.6+i*.01,()=>mlAt(x+(i?4.6:-4.6),h-3,y,()=>{if(i){ctx.scale(-1,1)}blit(im,0,im.fp||0)}),y,,,,[x,y,.6]])})}}}}
{const f=drawFireflies;drawFireflies=function(){f();if(!cur||!GNL.length)return;const im=glowOf('255,214,120');for(const g of GNL)if(g.st===0&&gnSeen(g)){ctx.globalAlpha=Math.min(1,g.t*.8)*(cur.dark?.6:.22)*(.85+.15*Math.sin(T*1.3+g.s));ctx.drawImage(im,g.x-17,g.y-27,34,34)}ctx.globalAlpha=1}}

// ---------- the beat of the wheel, the hoist, and Dunnet, who is always at the wrong one ----------
function mwFrame(dt){if(!cur||state!=='play')return;gnFrame(dt);mwRatFrame(dt);if(MWS.day)MWS.day.t+=dt;
  if(cur.id==='millhouse'&&mwAsleep()&&Q('mill')>=2){MWS.z-=dt;if(MWS.z<0){MWS.z=2.6;floats.push({x:TX(2)+8,y:FY(1)-26,text:'z',col:'#e8e0f0',size:.8,t:0,dur:2.2,vy:-9})}}
  if(cur.id!=='millfloor')return;const bad=mwUnquiet(),B=MWS.bt;MWS.t+=dt;if(MWS.t>=B){MWS.t-=B;MWS.n++;tone(bad&&MWS.n%4===3?58:66,.16,'triangle',.1,44);noise(.07,.05,420);tone(190,.05,'square',.012,120,.03);MWS.ran=0}
  const u=Math.min(1,MWS.t/.4);MWS.rot=(MWS.n+u*u*(3-2*u))*Math.PI/8;
  if(bad&&!MWS.ran&&MWS.t>.55&&MWS.n%2){MWS.ran=1;const to=[[2,5],[11,6],[4,6],[9,4]][(MWS.n>>1)%4],p=gnPath([11,3],to);mwRun(MWS.n%4===1?p:p.slice().reverse(),{grain:1})}
  const d=npcs.find(n=>n.id==='dunnet'&&!n.gone),held=dlg||cutscene;if(!held)MWS.dt=(MWS.dt+dt)%9;const c=MWS.dt,e=q=>q*q*(3-2*q),ph=c<1?0:c<4.5?e((c-1)/3.5):c<6?1:c<8.5?1-e((c-6)/2.5):0;
  if(MWS.up!==(ph>=1)){MWS.up=ph>=1;if(ph>=1){noise(.12,.12,240);tone(80,.12,'triangle',.08,50)}}MWS.hy=flags.cellar_done&&Q('mill')<2?0:ph;
  if(!d||held||!bad)return;const A=3,Z=9,x=c<1?A:c<4?A+(Z-A)*(c-1)/3:c<5.6?Z:c<8.4?Z-(Z-A)*(c-5.6)/2.8:A,nx=Math.round(x);if(alive().some(h=>h.y===3&&Math.abs(h.x-x)<.9&&Math.sign(h.x-d.rx)===Math.sign(x-d.rx))){MWS.dt=(MWS.dt+9-dt)%9;return}
  if(Math.abs(x-d.rx)>.001)d.face=Math.sign(x-d.rx);d.rx=x;d.ry=3;d.x=nx;d.y=3}

// ---------- who is here ----------
Object.assign(PX_NPC,{mwrat:'rat',nellmill:'nettle'});
NPCS.push(
{id:'dunnet',name:'Old Dunnet',map:'millfloor',still:1,x:4,y:4,at:()=>flags.cellar_done&&Q('mill')<2?[9,4]:flags.cellar_done?[4,4]:[3,3],when:()=>!(Q('mill')>=2&&mwAsleep()),spr:()=>S.gob[2],talk(){
  const first=!flags.met_dunnet,go=()=>{flags.met_dunnet=1;if(Q('mill')<0)qset('mill',0);tutStone();renderQuestHud()};
  if(!flags.cellar_done)return{start:first?'a':'b',a:{who:'narr',t:'His eyelids are propped open with floury fingers. One thumb has gone grey round the nail.',go:'b'},
   b:{t:first?'Is that sack up? I\'ve started another.':'Is it up yet? I\'ve started two more.',o:[['What\'s wrong?','c'],['I\'ll go down','y'],['Goodbye',null]],do:go},
   c:{t:'Rats. They go between the beats of the wheel. You can\'t hit a thing that\'s between.',go:'b2'},b2:{t:'I daren\'t sit down.',o:[['I\'ll go down','y'],['Goodbye',null]]},
   y:{t:'The hatch. Follow the grain. It hasn\'t landed yet.',do:()=>{if(tutHero().rags)dlg.after=tutDress}}};
  if(Q('mill')<2)return{start:'a',a:{who:'narr',t:'Dunnet has one eye to a gap in the boards.',go:'b'},b:{t:'There\'s daylight down there. That\'s been underground all my life.',go:'c'},
   c:{who:'narr',t:'He sits down and eats three spoonfuls of raw flour before he notices the bowl is wrong.',go:'d'},
   d:{t:'I\'m on watch tonight.',o:[['Somebody else can cover it','e']]},e:{t:'Can they?',go:'f'},f:{t:'Then have this. It was my father\'s.',do:()=>{inv.gear.push('padded');dropGold(P.x,P.y,40);qset('mill',2);flags.millDay=dayNum();log('Dunnet gives you a Padded Jacket and 40 gold.','#9cf');toast('A PADDED JACKET','And 40 gold','gold',5);rwGone('dunnet')}}};
  return{start:'a',a:{t:pick(['One sack at a time. It\'s much quicker.','Nine hours. NINE.','I keep looking at that daylight. It doesn\'t go dark at night.'])}}}},
{id:'mwrat',name:'A rat',map:'millfloor',still:1,nolane:1,x:0,y:0,when:()=>false,spr:()=>S.pile,talk:()=>({start:'a',a:{who:'narr',t:'Gone.'}})},
{id:'nellmill',name:'Nell',map:'road',still:1,nolane:1,face:1,x:28,y:21,when:()=>nellAt()==='mill',spr:()=>S.gob[3],talk(){return{start:'a',a:{t:'They\'re only allowed on it when it\'s empty. Look at the wall while you\'re here.',o:[['I will',null],['Home first','b']]},b:{t:'Suit yourself. It has been there longer than me.',do:()=>{flags.millwalk=2;later(.2,()=>goMap('town',[7,21]))}}}}});
{const n=NPCS.find(q=>q.id==='nellhome'),t0=n.talk;n.talk=function(o){if(flags.shadowmark===2)return{start:'a',a:{t:'You marked the mill wall? My grandfather cut the old one. The shadow used to fit it.',do:()=>{flags.shadowmark=1}}};return t0.call(this,o)}}

// ---------- the mark ----------
function mwMark(){travel=null;hideInfo();SFX.step('stone',0);noise(.25,.06,3200);flags.markX=+((12-mwHour())*1.55).toFixed(2);const n=npcs.find(q=>q.id==='nellmill'&&!q.gone);flags.shadowmark=n?1:2;burst(TX(P.x),FY(P.y)-24,'#f4f0e4',8,30,60,1.4,.5);
  if(!n)return story([['narr','You chalk a line where the shadow ends. It is a fingernail from the old one.']]);turnTo(n,P.x-n.x,P.y-n.y);
  story([['narr','You chalk a line where the shadow ends. It is a fingernail from the old one.'],['nellmill','My grandfather cut that. The shadow used to fit it.'],['nellmill','Come on. These sheets won\'t hang themselves.']],()=>goMap('town',[7,21]))}
// Nell and the basket go home by the mill, if there is light to see the wall by
function mwWalk(){if(flags.shadowmark||!mwSun())return false;flags.millwalk=1;later(1.5,()=>story([['nellrow','Home by the mill. The children like to see the basket.']],()=>goMap('road','millwalk')));return true}
const mwBare=()=>flags.shadowmark?'Two marks, a fingernail apart.':mwSun()?'A very old scratch follows the shadow of the peg. It doesn\'t quite fit.':'A very old scratch, under an iron peg. The shadow has gone for the night.';
Object.assign(FL,{
 mwmarks:{n:'The Mill Wall',d:mwBare,renew:1,get acts(){return flags.shadowmark||tutOn()?[]:[{n:'Mark where the shadow is',r:'safe',cond:mwSun,no:'There is no shadow to mark.',f:()=>{later(.05,mwMark);return'Chalk.'}}]}},
 mwsling:{n:'The Mill Sling',d:()=>mwKids()?'It takes sacks up. It brings children down.':'It takes sacks up. It is empty.',acts:[]},
 mwworks:{n:'The Mill Works',d:()=>mwUnquiet()?'It beats like a slow heart. Something runs in between.':'An even beat, with nothing in between.',acts:[]},
 mwhoist:{n:'The Sack Hoist',d:()=>mwUnquiet()?'It gets to the top. There is nobody there.':'One sack at a time.',acts:[]},
 mwopen:{n:'Sacks',d:'All of them started.',acts:[]},
 mwbin:{n:'The Meal Bin',d:'There are three scoops in it. He keeps losing them.',acts:[]},
 mwbowl:{n:'A Bowl',d:()=>Q('mill')>=2?'Raw flour. Three spoonfuls gone.':'Raw flour, and a spoon.',acts:[]},
 mwbed:{n:'Old Dunnet',d:'Asleep. He still has the spoon.',acts:[]}});
QUESTS.mill={n:'Between the Beats',st:[{t:()=>flags.met_dunnet?'Go down the hatch in the mill. Follow the grain.':'Find Dunnet at the mill, on the Petal Road.',auto:()=>flags.cellar_done},{t:'Tell Dunnet his cellar is quiet.'},{t:'Dunnet can sleep.'}]};
const mwGoal=()=>!flags.cellar_done&&flags.met_dunnet?{map:'millfloor',hole:'cellar',label:'The hatch'}:{map:'millfloor',npc:'dunnet',label:'Old Dunnet'};
