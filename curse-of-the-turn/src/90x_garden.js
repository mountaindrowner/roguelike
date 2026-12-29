// ================= The stone garden (C03.3 "Under the garden", STORY.md) =================
// Three stone faces stand on the plates. They have been looking away from one another since the last royal gardener tried to
// improve them. Light is handed from face to face, so each must look at the next: the first at the second, the second at the
// third, the third down at the dial.
//   The first turns one step each time he WAITS. Standing and thinking does nothing.
//   The second watches the first and turns when it sees the first turn. If he stands between them, it cannot see.
//   The third has moss over one eye. It turns one step toward Inch (who is with him), but only if Inch is on its good side.
// Trying to turn one by hand gets all three looking at him. The bell puts them back.
// flags.sg=[a,b,c]: where each looks, 0 north then clockwise. flags.stones_done: the ribbon of morning is through.
const SGF=[{at:[16,28],to:[30,28],n:'The First Face',d:'It turns a little whenever you wait. Never while you stand thinking.'},
 {at:[30,28],to:[23,21],n:'The Second Face',d:'It watches the first. It turns when it sees the first turn.'},
 {at:[23,21],to:[23,24],n:'The Third Face',d:'One eye is under moss. The other follows Inch.'}];
const SGGOAL=[2,7,4],SGHOME=[4,3,0],SGD=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
const SGS={stare:0,t:0};
const sgDir=(dx,dy)=>((Math.round(Math.atan2(dx,-dy)/(Math.PI/4))%8)+8)%8;
const sgNow=()=>flags.stones_done?SGGOAL:(flags.sg||(flags.sg=SGHOME.slice()));
const sgLinks=()=>sgNow().map((d,i)=>d===SGGOAL[i]);
const sgIn=()=>P.x>13&&P.x<33&&P.y>19&&P.y<31;
// which picture a face shows: where it looks, and whether its eyes are open
const sgV=i=>SGS.stare?sgDir(P.x-SGF[i].at[0],P.y-SGF[i].at[1])+8:sgNow()[i]+(sgLinks()[i]?8:0);

{const t0=p3Textures;p3Textures=function(){t0();b3Tex('sg_stone',b3Paint(16,16,899,({F,P:p,R})=>{F(0,0,16,16,'#a29c8e');for(let i=0;i<70;i++)p(R()*16|0,R()*16|0,R()<.5?'#948e80':'#aea89a');for(let i=0;i<6;i++){const x=R()*16|0,y=R()*16|0;p(x,y,'#7a8a62');p((x+1)%16,y,'#8a9a6e')}for(let i=0;i<5;i++)p(R()*16|0,R()*16|0,'#7c7668')}),1);for(let w=0;w<4;w++)b3Tex('sg_f'+w,b3Paint(24,32,901+(w>>1),({F,P:p,R})=>{const open=w&1,moss=w&2;F(0,0,24,32,'#9a9486');for(let i=0;i<170;i++)p(R()*24|0,R()*32|0,R()<.5?'#8c8678':'#a6a092');
    // a heavy brow, deep eyes, the shadow under the nose, a long mouth
    F(1,6,22,3,'#4e4a40');F(1,9,22,1,'#6e685c');
    for(const x of[3,14]){F(x,10,7,6,'#3a362e');F(x,16,7,1,'#6e685c');if(open){F(x+1,11,5,4,'#ffe9a8');F(x+2,12,3,2,'#fffbe8');F(x+3,12,2,3,'#8a5a1c')}else{F(x+1,13,5,1,'#1e1c18');F(x+1,14,5,1,'#5a564c')}}
    F(10,9,4,11,'#b2ac9c');F(9,20,6,2,'#3a362e');F(5,24,14,2,'#2e2a24');F(4,23,1,2,'#2e2a24');F(19,23,1,2,'#2e2a24');F(6,26,12,1,'#6e685c');F(0,30,24,2,'#6e685c');
    for(const[x,y]of[[2,2],[3,3],[4,3],[19,28],[20,28],[21,3],[21,4],[20,4]])p(x,y,'#5a564c');
    if(moss)for(let i=0;i<110;i++){const x=1+(R()*11|0),y=5+(R()*14|0);if((x-6)*(x-6)+(y-12.5)*(y-12.5)*.7<34)p(x,y,R()<.4?'#4c7438':R()<.5?'#5e8a44':'#3c5e30')}}))}}
Object.assign(B3MAT,{sg_f0:5,sg_f1:5,sg_f2:5,sg_f3:5,sg_stone:5});
function sgHead(M,x,z,v,moss){const c=z-12,d=v&7,lit=v>7,th=d*Math.PI/4,f=[Math.sin(th),-Math.cos(th)],t=[Math.cos(th),Math.sin(th)];M.ref=[x,24,c];
  const A=(a,b,h)=>[x+f[0]*a+t[0]*b,h,c+f[1]*a+t[1]*b];
  kbx(M,'stoneD',x,c,32,28,0,4);{const pr=[[9.5,4],[10,10],[14.6,15],[16,24],[16.2,40],[14.8,50],[10,56],[.01,58.5]];for(let q=1;q<pr.length;q++){const[r0,h0]=pr[q-1],[r1,h1]=pr[q],r=Math.max(.01,r1),sl=r0-r1>1,W0=r0*B3S8,W1=r*B3S8,H=sl?Math.max(4,Math.hypot((r0-r)*1.4,h1-h0)):h1-h0,ref=[x,(h0+h1)/2-(sl?20:0),c];
    for(let e=0;e<8;e++){const a=B3OCT[e+1],b=B3OCT[e];b3Face(M,'sg_stone',[b3P(x,c,r0,a,h0),b3P(x,c,r0,b,h0),b3P(x,c,r,b,h1),b3P(x,c,r,a,h1)],[[0,0],[W0,0],[(W0+W1)/2,H],[(W0-W1)/2,H]],W0,H,{ref,ol:false})}}}
  p3Q(M,'sg_f'+((lit?1:0)+(moss?2:0)),A(16.5,10.5,14),A(16.5,-10.5,14),A(15.6,-10,46),A(15.6,10,46),{ref:[x,30,c],sh:lit?1.2:null,ol:false});
  p3Beam(M,'sg_stone',A(16.2,0,24),A(20.4,0,32),4.4);p3Beam(M,'sg_stone',A(17.2,-10.6,39.8),A(17.2,10.6,39.8),3);
  if(moss)p3Q(M,'k_turf',A(12,11.8,20),A(6,14.6,20),A(5,13.4,46),A(11,10.4,46),{ref:[x,30,c]});
  kbx(M,'k_turf',x-12,c+10,9,6,0,5);kbx(M,'k_turf',x+11,c-8,8,6,0,4.4);if(lit){const g=A(17.6,0,33);kglow(M,g[0],33,g[2])}}
ktMore({sgface0:{n:'First stone face',g:'Stone & old',vs:16,f(M,{x,z,v}){sgHead(M,x,z,v,0)}},sgface1:{n:'Second stone face',g:'Stone & old',vs:16,f(M,{x,z,v}){sgHead(M,x,z,v,0)}},sgface2:{n:'Third stone face',g:'Stone & old',vs:16,f(M,{x,z,v}){sgHead(M,x,z,v,1)}}});

// ---------- the garden in the grove ----------
{const i0=NPCS.length;for(let i=NPCS.length-1;i>=0;i--)if(NPCS[i].puzzle&&NPCS[i].map==='grove')NPCS.splice(i,1);
 const M=MAPS.grove,ol=M.onLoad;M.onWait=sgStep;
 M.sync=function(){const L=sgLinks(),n=L.filter(Boolean).length,put=(p,v)=>{if((p.m3o.v||0)!==v)rwLook(p,v)};
  const d=props.find(p=>p.kind==='sealdoor');if(d){if(flags.stones_done){props=props.filter(p=>p!==d);map[d.ty][d.tx]=0}else{put(d,n);d.fw=bldgs.find(b=>b.m3==='dialhouse')}}
  for(const p of props){if(p.kind==='plate'){const i=SGF.findIndex(f=>f.at[0]===p.tx&&f.at[1]===p.ty);put(p,i>=0&&L[i]?1:0)}if(p.sg!=null)put(p,sgV(p.sg))}};
 M.onLoad=function(){SGS.stare=0;if(state!=='title')SGF.forEach((f,i)=>{const[tx,ty]=f.at,k='sgface'+i,q=ktProp(k,{v:sgV(i),big:1}).prop;props.push({img:q.img,kind:k,x:TX(tx),y:FY(ty)+1,tx,ty,fy:ty+.3,ph:0,pid:'sg'+i,solid:1,big:1,m3o:q.m3o,m3k:k,sg:i});map[ty][tx]=5});ol&&ol.call(this)}}
{const f=loadMap;loadMap=function(...a){if(cutscene==='stare')cutscene=null;SGS.stare=0;return f.apply(this,a)}}

// ---------- a Wait ----------
function sgTurn(i,d){const s=sgNow();s[i]=(d+8)%8;const[x,y]=SGF[i].at;tone(70+i*9,.22,'triangle',.07,52);noise(.16,.035,300+i*60);burst(TX(x),FY(y)-2,'#b8b2a2',4,30,120,1.5,.4)}
function sgStep(){if(flags.stones_done||!sgIn()||cutscene)return;const s=sgNow(),was=sgLinks();flags.sgN=(flags.sgN||0)+1;
  // the first: always
  sgTurn(0,s[0]+1);
  // the second: if it saw that
  if(P.y===28&&P.x>16&&P.x<30)ftext(TX(30),FY(28)-46,'?','#d8d8c8',1,.9);else sgTurn(1,s[1]+1);
  // the third: toward Inch, on its good side
  const d=sgDir(P.x-23,P.y-21),r=(s[2]-d+8)%8;if(r>=1&&r<=3)sgTurn(2,s[2]-1);else if(r)ftext(TX(23),FY(21)-46,'?','#d8d8c8',1,.9);
  const L=sgLinks();L.forEach((on,i)=>{if(on&&!was[i]){const[x,y]=SGF[i].at;tone(660+i*220,.5,'sine',.04,655+i*220);burst(TX(x),FY(y)-24,'#ffe8b0',10,50,40,2,.8)}});
  if(L.every(Boolean)){flags.stones_done=1;cutscene='ribbon';later(.9,()=>{SFX.level();shake(5);flash('#ffe8b0',.3);bigText('A RIBBON OF MORNING','#ffe0a0','It goes down through the soil');if(cur.id==='grove')cur.sync();questTick();if(cutscene==='ribbon')cutscene=null})}
  else if(flags.sgN===12&&!L[1])later(.6,()=>tockTip('The second one can only copy what it sees.',7));else if(flags.sgN===22&&!L[2])later(.6,()=>tockTip('The third has one good eye. Stand on that side of it.',7));
  cur.sync()}
// by hand
function sgStare(i){if(cutscene||flags.stones_done)return;cutscene='stare';travel=null;SGS.stare=1;cur.sync();tone(60,.5,'triangle',.08,58);for(let k=0;k<3;k++)noise(.2,.03,260,k*.07);
  later(.5,()=>story([['narr','All three are looking at you. It is a long, rather personal silence.']],()=>{const[fx,fy]=SGF[i].at,dx=Math.sign(P.x-fx),dy=Math.sign(P.y-fy),x=P.x+dx,y=P.y+dy;
    if(cur.id==='grove'&&inb(x,y)&&!solid(x,y)&&!entAt(x,y)){P.x=x;P.y=y}later(.7,()=>{SGS.stare=0;if(cutscene==='stare')cutscene=null;if(cur.id==='grove'){cur.sync();tone(70,.3,'triangle',.06,52)}})}))}

// ---------- where each is looking, drawn on the ground; and the ribbon ----------
{const f=mlLife;mlLife=function(L,on3){f(L,on3);if(!cur||cur.id!=='grove'||!P||state==='title')return;const s=SGS.stare?[0,1,2].map(i=>sgV(i)&7):sgNow(),lit=SGS.stare?[0,0,0]:sgLinks(),all=!!flags.stones_done;
  SGF.forEach((F,i)=>{const[dx,dy]=SGD[s[i]],on=lit[i],n=on?Math.round(Math.hypot(F.to[0]-F.at[0],F.to[1]-F.at[1])/Math.hypot(dx,dy)*3)-1:8;
    for(let k=3;k<=n;k++){const x=F.at[0]+dx*k/3,y=F.at[1]+dy*k/3,tx=Math.round(x),ty=Math.round(y);if(!inb(tx,ty)||!seen[ty][tx])continue;const wx=TX(x),wy=FY(y)-3;
      L.push([wy-TH,()=>mlAt(wx,0,wy,()=>{if(on){const p=.6+.4*Math.sin(T*5-k*.7-i*2.1);ctx.globalAlpha=.4*p;ctx.fillStyle='#ffc860';ctx.fillRect(-7,-3,14,6);ctx.globalAlpha=(all?.95:.8)*p;ctx.fillStyle='#fff4d0';ctx.fillRect(-5,-1,10,3)}
        else{ctx.globalAlpha=.62*(1-(k-2)/7);ctx.fillStyle='#f0ecd8';ctx.fillRect(-2,-1,4,2)}ctx.globalAlpha=1}),wy,,,,[wx,wy,-TH]])}});
  if(all){const wx=TX(23),wy=FY(24)-3,p=.6+.4*Math.sin(T*3);L.push([wy-TH,()=>mlAt(wx,0,wy,()=>{ctx.globalAlpha=.4*p;ctx.fillStyle='#ffd070';ctx.beginPath();ctx.ellipse(0,0,22,9,0,0,6.3);ctx.fill();ctx.globalAlpha=1}),wy,,,,[wx,wy,-TH]])}}}

function sgFrame(dt){if(!cur||cur.id!=='grove'||state!=='play'||flags.stones_done||flags.sgSeen||!canAct()||!sgIn())return;flags.sgSeen=1;tockTip('Three faces. None of them is looking at another.',7)}
const sgGoal=()=>({map:'grove',x:23,y:24,label:'The stone faces'});

// ---------- things to look at ----------
SGF.forEach((F,i)=>{FL['sgface'+i]={n:F.n,d:()=>flags.stones_done?'It is looking where it should. Its eyes are open.':F.d,acts:[{n:'Turn it by hand',r:'safe',renew:1,cond:()=>!flags.stones_done,no:'It is looking where it should.',f:()=>{later(.05,()=>sgStare(i));return'It does not move.'}}]}});
Object.assign(FL,{
 plate:{n:'A Stone Plate',d:'Set in the moss, under a face.',acts:[]},
 sealdoor:{n:'The Garden Door',d:'Three faces are cut into it. Each one lights when a face in the garden finds the next.',acts:[]},
 bell:{n:'The Gardener\'s Bell',d:'It sends the faces back to how the last royal gardener left them.',acts:[{n:'Ring the bell',r:'safe',renew:1,cond:()=>!flags.stones_done,no:'They are where they should be.',f:()=>{flags.sg=SGHOME.slice();flags.sgN=0;cur.sync();tone(392,1.2,'sine',.08,388);tone(784,.8,'sine',.03,780);return'Bonnng. They look away again.'}}]}});
