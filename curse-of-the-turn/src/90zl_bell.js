// ================= C06.3 The bell that killed nine people: Frostbell, one minute of the evacuation, and the Bell Prior =================
// The minute: a novice rings the alarm, everybody runs for a gate that opens a finger a turn, nine go down at the front, and it all
// draws back. The Prior has learned to cut the rope first. That saves nine and leaves the lower dormitory asleep.
// How it is won: the school had seven windows, and this aisle has shutters. Open them, hold them open, and then give Linn the bell:
// stand beside her and Wait. It is her pull and her count. Ring it yourself, or with a shutter shut, and the minute goes back.
//   His knife is told a turn ahead. A blow or a shove stays it. Beaten down he kneels five turns, and the minute stands him up again.
//   Stone brothers get up when he calls. They bar an open shutter if they are let: also told a turn ahead, also stopped by a blow.
// flags.bellSeen he has been here · bellOnce he has seen the minute · bellWon it is done, and Linn is awake
const FB={on:0,echo:0,sh:[0,0,0,0],rope:0,ropeT:0,pull:0,now:0,beat:0,idle:0,knock:3,rise:0,w:0,swing:0,said:{},busy:0};
const FBX=[5,8,16,19],FBL=[12,4],FBM=[[8,6],[10,7],[15,7],[17,6],[19,8]],FBD=[3,8],FBG=[21,8];
const fbOn=()=>!!cur&&cur.id==='frostbell',fbN=id=>npcs.find(n=>n.def.id===id&&!n.gone),fbP=k=>props.find(p=>p.kind===k),fbOpen=()=>FB.sh.filter(v=>v).length,fbMon=()=>mons.find(m=>m.k==='bprior'&&!m.dead);
const fbOnce=(k,f)=>{if(FB.said[k])return 0;FB.said[k]=1;f();return 1};
const fbThen=(t,f)=>{const m=npcs;later(t,()=>{if(npcs===m&&fbOn()&&state==='play')f()})};
{const t0=p3Textures;p3Textures=function(){t0();
 b3Tex('fb_shut',b3Paint(15,42,951,({F,P,R})=>{F(0,0,15,42,'#2c3a56');for(let b=0;b<3;b++){F(b*5,0,5,42,['#3c5074','#344868','#40567c'][b]);F(b*5,0,1,42,'#5470a0')}for(const y of[6,33]){F(0,y,15,3,'#33363e');F(0,y,15,1,'#6a6e7a')}for(let i=0;i<20;i++)P((R()*15)|0,(R()*42)|0,'#2a3850')}));
 // out of the window: the roof of the postal shed, close enough to step onto, and the snow going down past it
 b3Tex('fb_steps',b3Paint(38,33,957,({F,P,R})=>{F(0,0,38,33,'#06080e');let y=33,h=7;for(let i=0;i<7;i++){const k=[1,.74,.52,.34,.21,.12,.06][i],r=Math.max(1,Math.round(h*.42)),t=Math.max(1,Math.round(h*.58)),in_=i*1.1;y-=t;F(in_,y,38-in_*2,t,b3C('#8c96aa',k));F(in_,y+t-1,38-in_*2,1,b3C('#b4bece',k));for(let q=0;q<9;q++)P((R()*36)|0,y+((R()*t)|0),b3C('#707a8e',k));y-=0;F(in_,y,38-in_*2,1,b3C('#10141e',1));y-=r;F(in_,y,38-in_*2,r,'#080a12');h*=.84}}));
 b3Tex('fb_roof',b3Paint(30,42,952,({g,F,P,R})=>{for(let y=0;y<42;y++)F(0,y,30,1,b3C('#1e2c4c',.7+y/60));for(let i=0;i<22;i++)P((R()*30)|0,(R()*18)|0,'#dfe9f6');
  g.save();g.beginPath();g.moveTo(7,14);g.lineTo(24,14);g.lineTo(31,42);g.lineTo(-1,42);g.closePath();g.clip();F(0,13,30,30,'#2a3350');for(let r=0;r<7;r++){const y=14+r*4.2,w=3.4+r*.55;fbTiles(g,-3+(r%2)*w/2,33,y,w,4.6,r+2,r<3?6:4)}g.restore();F(6,12,19,3,'#f4f8fd');F(6,15,19,1,'#b8c8e0');F(18,5,5,8,'#5a5f6c');F(18,4,5,2,'#eef4fb')}));
 b3Tex('fb_wall',b3Paint(64,64,953,({F,P,R})=>{F(0,0,64,64,'#5a6478');for(let r=0;r<5;r++){const y=r*13,o=(r%2)*11;for(let x=-o;x<64;x+=22){const c=['#7a869c','#727e94','#828ea4','#6c788e'][(R()*4)|0];for(let yy=0;yy<12;yy++)for(let xx=0;xx<21;xx++){const X=((x+xx)%64+64)%64;P(X,y+yy,b3C(c,(yy===0?1.15:yy===11?.8:1)*(xx===0?1.06:1)*(.96+R()*.07)))}}}}),1);
 b3Tex('fb_dado',b3Paint(32,32,954,({F})=>{F(0,0,32,32,'#38486a');F(0,0,32,2,'#7288b0');F(0,28,32,4,'#263350');for(const x of[0,16]){F(x+2,5,12,20,'#2e3c5a');F(x+2,5,12,1,'#1c2640');F(x+4,8,8,14,'#40547a');F(x+4,8,8,1,'#6078a4');F(x+7,12,2,6,'#c8a450')}}),1);
 b3Tex('fb_names',b3Paint(60,50,955,({g,F,P,R})=>{F(0,0,60,50,'#8a90a0');for(let i=0;i<220;i++)P((R()*60)|0,(R()*50)|0,R()<.5?'#949aaa':'#7e8494');F(0,0,60,1,'#c4cad8');F(0,0,1,50,'#b0b6c4');F(0,49,60,1,'#5a6070');g.fillStyle='#343a4a';g.font='bold 6px Georgia,serif';g.textAlign='center';g.textBaseline='top';g.fillText('LOST AT THE GATE',30,3);for(let i=0;i<9;i++){const w=[22,28,26,24,26,22,16,20,24][i],x=30-w/2;for(let k=0;k<w;k+=3)F(x+k,12+i*4,2,1+((k+i)%4===0?1:0),'#343a4a')}}));
 b3Tex('fb_desk',b3Paint(26,46,956,({g,F,P})=>{F(0,0,26,46,'#24365c');for(let b=0;b<5;b++){F(1+b*5,1,4,45,['#3a568e','#34508a','#3e5c96','#325084','#3a5890'][b]);F(1+b*5,1,1,45,'#5478b8')}for(const y of[8,36]){F(1,y,24,3,'#3c4048');F(1,y,24,1,'#7a808c')}F(5,18,16,9,'#c89a42');F(5,18,16,1,'#f4d88a');g.fillStyle='#2a1c0a';g.font='bold 4px sans-serif';g.textAlign='center';g.fillText('POST',13,24);F(20,29,3,4,'#d8ac4c')}));
 }}
Object.assign(B3MAT,{fb_wall:5,fb_dado:6,fb_shut:6});
ktMore({
 // a shutter in the aisle wall. v 0 barred · 1 propped open on a stick, snow coming in
 fbshut:{n:'An aisle shutter',g:'Frostbell',big:1,vs:2,f(M,{x,z,v}){const b=z-21;M.ref=[x,40,b-9];for(const s of[-1,1])kbx(M,'stoneD',x+s*18.4,b+2.6,5,6,20,68);kbx(M,'stone',x,b+3,44,8,66,72);kbx(M,'stone',x,b+4.4,44,10,16,20);
   if(!v){for(const s of[-1,1])p3Q(M,'fb_shut',[x+(s<0?-15.6:.2),20,b+3],[x+(s<0?-.2:15.6),20,b+3],[x+(s<0?-.2:15.6),66,b+3],[x+(s<0?-15.6:.2),66,b+3],{ref:[x,40,b-9]});kbx(M,'woodL',x,b+5.4,36,2.4,40,44.4);for(const s of[-1,1])kbx(M,'p_iron',x+s*13,b+6.6,3,3,38.6,46);return}
   p3Q(M,'fb_roof',[x-15.6,20,b+1],[x+15.6,20,b+1],[x+15.6,66,b+1],[x-15.6,66,b+1],{ref:[x,40,b-9],sh:1.6,ol:false});
   for(const s of[-1,1]){const X=x+s*15.8,E=x+s*20,Z=b+18;for(const[o,q]of[[0,1],[1.6,-1]])p3Q(M,'fb_shut',[X+o*s,20,b+3],[E+o*s,20,Z],[E+o*s,66,Z],[X+o*s,66,b+3],{ref:[X-s*20*-q,40,b+10]})}
   p3Beam(M,'woodL',[x-17,24,b+15],[x+3,20.6,b+5],2);kbx(M,'c6_snow',x+2,b+5,26,7,20,23);c6Dome(M,'c6_snow',x+3,b+13,17,9,6);kbx(M,'woodL',x+19,b+22,2.4,4,0,34)}},
 // the bell in its arch in the wall, the wheel, and the beam the rope comes out along. v 1, 2: swung
 fbbell:{n:'The Frostbell',g:'Frostbell',big:1,vs:3,f(M,{x,z,v}){const b=z-21,a=v===1?-.34:v===2?.34:0,cx=x,hy=112;M.ref=[x,70,b-9];
   b3Box(M,'soot',x-23,x+23,56,116,b+.5,b+1.4,{sh:.6});for(const s of[-1,1]){kbx(M,'stone',x+s*26,b+4,8,9,50,106);kbx(M,'stoneD',x+s*26,b+4,10,11,50,55)}kbx(M,'stone',x,b+4,62,9,106,114);kbx(M,'stoneD',x,b+5,60,11,50,55);
   const S=(r,h0,h1,r1)=>{const N=12;for(let i=0;i<N;i++){const A=i/N*6.2832,B=(i+1)/N*6.2832,p=(q,rr,h)=>{const X=Math.cos(q)*rr,H=h-hy;return[cx+X*Math.cos(a)-H*Math.sin(a),hy+X*Math.sin(a)+H*Math.cos(a),b+12+Math.sin(q)*rr*.62]};b3Q(M,'c6_brass',p(A,r,h0),p(B,r,h0),p(B,r1,h1),p(A,r1,h1),8,8,{ref:[cx,(h0+h1)/2,b+12],ol:false,sh:1.05+.35*Math.cos(A+2)})}};
   S(19,60,65,17);S(17,65,80,12.4);S(12.4,80,92,10.4);S(10.4,92,99,6);S(6,99,102,2);kbx(M,'p_iron',cx-Math.sin(a)*-50,b+13,5,5,56,62);kbx(M,'wood',x,b+12,46,5,101,106);
   p3Beam(M,'wood',[x+20,100,b+4],[x+20,100,b+56],4);p3Beam(M,'wood',[x+20,78,b+4],[x+20,98,b+30],3);p3LogX(M,'p_iron','p_iron',x+18,x+22,95,b+52,4.4)}},
 // the rope. v 0 cut · 1 whole · 2 pulled down
 fbrope:{n:'The bell rope',g:'Frostbell',big:1,vs:3,f(M,{x,z,v}){const c=z-12,X=x-10;M.ref=[x,30,c-30];kbx(M,'c6_brass',X,c,13,13,0,1);kbx(M,'soot',X,c,9,9,1,1.3);
   if(!v){p3Beam(M,'p_rope',[X,95,c],[X+1.5,56,c+1],2.2);for(const k of[-1,0,1])p3Beam(M,'p_rope',[X+1.5,57,c+1],[X+1.5+k*2.4,50,c+1+k],1);p3Beam(M,'p_rope',[X,0,c],[X+1,7,c+3],2.2);p3Beam(M,'p_rope',[X+1,7,c+3],[X+9,1.6,c+8],2.2);p3Beam(M,'p_rope',[X+9,1.6,c+8],[X+17,1.6,c+4],2.2);for(const k of[-1,1])p3Beam(M,'p_rope',[X+17,1.6,c+4],[X+22,1.4,c+4+k*2.4],1);return}
   const d=v===2?-9:0;p3Beam(M,'p_rope',[X,95,c],[X,0,c],2.2);kbx(M,'rh_woolb',X,c,4.4,4.4,34+d,48+d);kbx(M,'p_rope',X,c,4,4,30+d,33+d)}},
 fbstone:{n:'A stone with nine names',g:'Frostbell',big:1,f(M,{x,z}){const b=z-21;M.ref=[x,40,b-9];kbx(M,'stoneD',x,b+3,42,6,16,20);p3Q(M,'fb_names',[x-19,20,b+3.4],[x+19,20,b+3.4],[x+19,56,b+3.4],[x-19,56,b+3.4],{ref:[x,40,b-9],sh:1.15});kbx(M,'stone',x,b+3,44,7,56,61);for(const[a,h]of[[-13,3],[-5,5],[4,2],[12,4]]){kbx(M,'c6_cream',x+a,b+4.4,2.6,2.6,20,20+h)}}},
 fbdesk:{n:'The dispatch room',g:'Frostbell',big:1,vs:2,f(M,{x,z,v}){const b=z-21;M.ref=[x,24,b-9];for(const s of[-1,1])kbx(M,'stoneD',x+s*16.4,b+2.6,6,6,0,50);kbx(M,'stone',x,b+3,42,7,48,55);
   if(!v)p3Q(M,'fb_desk',[x-13,1,b+2.4],[x+13,1,b+2.4],[x+13,48,b+2.4],[x-13,48,b+2.4],{ref:[x,20,b-9]});else{p3Q(M,'rm_glow',[x-13,1,b+1],[x+13,1,b+1],[x+13,48,b+1],[x-13,48,b+1],{ref:[x,20,b-9],sh:.34,ol:false});for(const[o,s]of[[0,1],[1.8,-1]])p3Q(M,'fb_desk',[x-13+o,1,b+3],[x-5+o,1,b+27],[x-5+o,48,b+27],[x-13+o,48,b+3],{ref:[x-13-20*s,20,b+15]})}
   // and the tube comes in over it
   p3LogX(M,'c6_brass','soot',x-60,x-2,72,b+6,5.4);p3Beam(M,'c6_brass',[x+2,71,b+6],[x+2,56,b+6],9);for(const s of[-34,-14])kbx(M,'p_iron',x+s,b+4,3,9,64,78)}},
 fbdown:{n:'Stairs down',g:'Frostbell',big:1,f(M,{x,z}){const b=z-34,f=z-1;for(const a of[-1,1])b3Box(M,'stoneD',a<0?x-23:x+19,a<0?x-19:x+23,0,6,b,f,{top:'stone'});b3Box(M,'stoneD',x-23,x+23,0,6,b-3,b+1,{top:'stone'});p3Q(M,'fb_steps',[x-19,.4,f],[x+19,.4,f],[x+19,.4,b],[x-19,.4,b],{ref:[x,-9,z],ol:false,sh:.8});for(const a of[-1,1]){kbx(M,'p_iron',x+a*21,f-1,2,2,6,28);p3Beam(M,'p_iron',[x+a*21,27,f-1],[x+a*21,16,b],1.6)}}},
 fbcand:{n:'A candle stand',g:'Frostbell',big:1,vs:2,f(M,{x,z,v}){const c=z-9;p3Drum(M,'p_iron','p_iron',x,c,5,5,0,2);kbx(M,'p_iron',x,c,2,2,2,34);kbx(M,'p_iron',x,c,20,2,34,35.4);kbx(M,'p_iron',x,c,2,12,34,35.4);for(const[a,q]of[[-9,0],[9,0],[0,-5],[0,5]]){if(v)kcandle(M,x+a,c+q,35.4);else kbx(M,'c6_cream',x+a,c+q,2.2,2.2,35.4,38)}}},
 fbknife:{n:'A knife',g:'Frostbell',f(M,{x,z}){const b=z-21;kbx(M,'wood',x+4,b+7.6,8,1.8,20,21.8);p3Beam(M,'k_marble',[x-1,20.8,b+7.6],[x-12,20.8,b+5],1.8)}},
 fbstall:{n:'Choir stalls',g:'Frostbell',big:1,f(M,{x,z}){const c=z-10;b3Box(M,'fb_dado',x-34,x+34,0,34,c-8,c-5,{top:'woodL'});b3Box(M,'woodL',x-34,x+34,13,15.4,c-5,c+5,{});for(const a of[-34,-11.5,11.5,34])b3Box(M,'wood',x+a-1.6,x+a+1.6,0,25,c-6,c+5.6,{top:'woodL'});for(const a of[-34,34])p3Tip(M,'c6_brass',x+a,c-6.4,4,34,41)}}});
MAPS.frostbell={id:'frostbell',name:'Frostbell Monastery',sub:'',bio:'inside',indoor:1,tier:3,key:5,wisps:0,
 rows:["#########################","#########################","#D.........iii........N.#","#.......................#","#............R..........#","#k....................k.#","#.......................#","#.......................#","#.ii................ii..#","##.....................##","####..k...........k..####","########.........########","#########.......#########","##########.ddd.##########","##########.....##########"],
 legend:{D:{exit:{to:'dispatch',at:'start',label:'The dispatch room',lock:()=>flags.bellWon?null:'Locked. A brass plate says POST, and to ring.'},prop:Object.assign(ktProp('fbdesk',{solid:0,big:1}).prop,{kind:'fbdesk'})},i:{m:5},N:ktProp('fbstone',{big:1,solid:0}),R:ktProp('fbrope',{big:1}),k:ktProp('fbcand',{big:1}),
  d:{exit:{to:'wolfgate',at:'down',label:'The ridge',lock:()=>FB.on?'The minute is not over.':null}}},
 spawns:{start:[12,9],door:[2,3]},firstVisit(){},
 onLoad(){Object.assign(FB,{on:0,echo:0,sh:[0,0,0,0],rope:0,ropeT:0,pull:0,now:0,beat:0,idle:0,knock:3.4,rise:0,w:0,said:{},busy:0});C6COLD.add('frostbell');
   FBX.forEach((x,i)=>rtPut('fbshut',x,2,{as:'fbshut'+i,fy:1.3}));rtPut('fbbell',12,2,{fy:1.3});rtPut('fbdown',2,8,{dx:12,as:'fbdorm'});rtPut('fbdown',20,8,{dx:12,as:'fbgate'});fbLight();
   const st=fbP('fbdesk');if(st&&flags.bellWon)rwLook(st,1);if(state==='title')return;
   later(.7,()=>{if(!fbOn())return;if(!flags.bellSeen){flags.bellSeen=1;flags.gateSeen=1;questTick();autoSave()}})}};
// wide under the bell, and drawn in step by step to a long porch
RMSET.frostbell={H:120,rail:28,low:'fb_dado',up:'fb_wall',post:[1,3.5,10.9,14.1,21.4,24],beams:1,floor:'flag',win:[],lamps:[],cut:[[1,9],[3,10],[7,11],[8,12],[9,13],[23,9],[21,10],[17,11],[16,12],[15,13]]};
INDOOR.frostbell={rugs:[[11,5,3,6,'#2c4474','#c8a450']],windows:[],lanes:[[12.5,11,12.5,5],[2,3.4,22,3.4]]};
C3MAPS.add('frostbell');TONE.frostbell=.8;OST_PLACE.frostbell='night';
// what the toe of one shoe has done to one tile
{const f=rmFloor;rmFloor=function(g){f(g);if(cur.id!=='frostbell')return;const x=FBL[0]*24+15,y=FBL[1]*12+9;for(const[r,c]of[[9,'rgba(226,224,214,.35)'],[6,'rgba(240,238,228,.55)'],[3,'#fbfaf2']]){g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,r*.5,.2,0,6.3);g.fill()}}}
// cold stone in the present; candles in the minute
function fbLight(){const e=FB.echo;if(e)C6COLD.delete('frostbell');else C6COLD.add('frostbell');c6Cold('frostbell',e?[[1,5,42,8,90,[1.2,.88,.52]],[23,5,42,8,90,[1.2,.88,.52]],[7,10,42,8,80,[1,.74,.44]],[17,10,42,8,80,[1,.74,.44]],[12,3,60,10,110,[.85,.74,.56]],[12,7,50,0,120,[.55,.5,.4]]]:[[12,3,70,10,120,[.45,.62,1]],[12,10,40,10,120,[.5,.68,1.1]],[5,4,40,0,90,[.28,.4,.7]],[19,4,40,0,90,[.28,.4,.7]],[22,3,40,8,50,[.7,.6,.42]]]);
  for(const p of props)if(p.kind==='fbcand')rwLook(p,e?1:0);lamps=lamps.filter(l=>!l.fb);if(e)for(const[x,y]of[[1,5],[23,5],[7,10],[17,10]])lamps.push({x:TX(x),y:FY(y)-38,k:'w',tx:x,ty:y,r:5,fb:1});lamps.push({x:TX(12),y:FY(3)-92,k:e?'w':'c',tx:12,ty:4,r:9,fb:1});fov()}
const fbShut=(i,v)=>{FB.sh[i]=v;const p=fbP('fbshut'+i);if(p)rwLook(p,v)},fbRope=v=>{FB.rope=v?1:0;const p=fbP('fbrope');if(p)rwLook(p,v)};
function fbToll(n,vol){for(let i=0;i<(n||1);i++)later(i*.95,()=>{if(!fbOn())return;FB.swing=1.5;const k=vol||1;tone(196,2.6,'sine',.12*k,194);tone(392,2,'sine',.07*k,390);tone(523,1.5,'sine',.045*k,520);tone(831,.9,'triangle',.03*k,826);noise(.05,.16*k,2400);shake(3);ring(TX(12),FY(3),'#ffe2a0',90,2);ring(TX(12),FY(3),'#fff4d8',50,1);flash('#ffe6b0',.12)})}

// ---------- the people in it ----------
Object.assign(PX_NPC,{linn:'linn',fbprior:'prior'});Object.assign(PX_MON,{bprior:'prior',stmonk:'stonemonk'});FBM.forEach((_,i)=>{PX_NPC['fbmonk'+i]='rmonk'});
const FBK=['rfolkw','rfolkm','rfolkc','rfolkm','rfolkw','rfolkc'];FBK.forEach((k,i)=>{PX_NPC['fbf'+i]=k});
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='frostbell'&&flags&&!flags.bellWon)for(const k of['prior','stonemonk',...FBK])s.add(k);return s}}
const fbPort=(k,i)=>()=>{const p=pxGet(k);return p?p.port||p.idle.se[0]:S.gob[i]};
Object.assign(SPEAK,{linn:{name:'Linn',img:fbPort('linn',2),tint:'#9cc4ec'},novice:{name:'The novice',img:fbPort('linn',2),tint:'#9cc4ec'},prior:{name:'The Bell Prior',img:fbPort('prior',0),tint:'#c8c0d8'},fbkid:{name:'The last child',img:fbPort('rfolkc',1)}});
NPCS.push({id:'linn',name:'The novice',map:'frostbell',x:FBL[0],y:FBL[1],still:1,nolane:1,face:1,when:()=>!flags.bellWon,stone:()=>!FB.echo&&!flags.bellWon,stoneTxt:'A novice, one hand up for a rope that is not there.',spr:()=>S.gob[2],talk:()=>fbLinnTalk()},
 ...FBM.map(([x,y],i)=>({id:'fbmonk'+i,name:'A monk',map:'frostbell',x,y,still:1,nolane:1,face:x<12?1:-1,spr:()=>S.gob[0],talk:()=>({start:'a',a:{who:'narr',mute:1,t:'Still kneeling.'}})})),
 {id:'fbprior',name:'The Bell Prior',map:'frostbell',x:22,y:6,still:1,nolane:1,when:()=>false,spr:()=>S.gob[0],talk:()=>({start:'a',a:{t:'Nine, standing.'}})},
 ...FBK.map((k,i)=>({id:'fbf'+i,name:'Somebody running',map:'frostbell',x:3,y:9,still:1,nolane:1,when:()=>false,spr:()=>S.gob[i%4],talk:()=>({start:'a',a:{who:'narr',mute:1,t:'Not stopping.'}})})));
function fbPut(id,x,y){const d=NPCS.find(n=>n.id===id);if(!d)return null;npcs=npcs.filter(n=>n.def.id!==id);const n=placeNpc(d);n.x=n.rx=x;n.y=n.ry=y;return n}
const fbDrop=id=>{const n=fbN(id);if(n)n.gone=1;npcs=npcs.filter(n=>n.def.id!==id)};
const fbSay=(who,t,l)=>cartBark({novice:'linn',prior:'fbprior'}[who]||who,t,l||4);

// ---------- the minute ----------
// the gate from above: a crowd of lanterns, a light the width of a finger, and nine lanterns going out
const fbCrowd=(()=>{const R=rng(909),a=[];for(let i=0;i<64;i++){const d=i/64;a.push({x:80+(R()-.5)*(22+d*128),y:47+d*50+R()*4,s:.72+d*.75,h:R(),l:i<9||R()<.42})}return a.sort((p,q)=>p.y-q.y)})();
const fbCrush=(R,t,g)=>{let u=C6.m===2?Math.max(0,5-t*4.2):Math.min(t,9);for(let y=0;y<104;y++)R(0,y,160,1,b3C('#141c30',.6+y/130));for(let r=0;r<9;r++)for(let x=(r%2)*9-9;x<160;x+=18){R(x,r*7,17,6,['#28324a','#242e44','#2c3650'][(x*7+r*3+27)%3]);R(x,r*7,17,1,'#3a4662')}
  R(48,4,64,46,'#0a0e18');for(let i=0;i<7;i++)R(50+i*8.6,6,8,44,i%2?'#332a24':'#3a3028');for(const y of[12,26,40]){R(49,y,62,3,'#4c5464');R(49,y,62,1,'#7a8498')}
  const w=u<1.4?0:u<3.2?1:1.6;if(w){const q=g.createLinearGradient(80-30,0,80+30,0);q.addColorStop(0,'rgba(255,196,110,0)');q.addColorStop(.5,'rgba(255,214,140,.5)');q.addColorStop(1,'rgba(255,196,110,0)');g.fillStyle=q;g.fillRect(50,6,60,60);R(80-w/2,6,Math.max(1,w),44,'#fff2cc')}
  for(const[i,p]of fbCrowd.entries()){const press=Math.min(1,u/2.6),near=i<9,out=near&&u>3.6+i*.36,dn=out?Math.min(1,(u-3.6-i*.36)*2.2):0,jx=Math.sin(t*(5+p.h*4)+i*2)*(1.4*(1-dn)),x=80+(p.x-80)*(1.7-press*.72)+jx,y=p.y+(1-press)*34-press*Math.max(0,(p.y-52)*.2)+dn*5,s=p.s;if(y>112)continue;
    const c=['#1a2236','#202a42','#1c2438','#263048'][i%4],hd=3.1*s;g.fillStyle=dn?'#141a2a':c;g.beginPath();g.ellipse(x,y+8*s,5.4*s,(8-dn*4)*s,0,0,6.3);g.fill();g.beginPath();g.arc(x,y-1*s+dn*4,hd,0,6.3);g.fill();g.fillStyle='rgba(255,206,130,'+(.32*(1-dn)*Math.max(.2,1-Math.abs(p.y-50)/40))+')';g.beginPath();g.arc(x,y-1.8*s,hd*.8,3.5,5.9);g.fill();
    if(p.l){const lx=x+5*s,ly=y+4*s;if(dn<.3){const k=.8+.2*Math.sin(t*9+i),q=g.createRadialGradient(lx,ly,0,lx,ly,13*s);q.addColorStop(0,'rgba(255,190,90,'+(.55*k)+')');q.addColorStop(1,'rgba(255,170,70,0)');g.fillStyle=q;g.fillRect(lx-14*s,ly-14*s,28*s,28*s);R(lx-1.2,ly-1.4,2.6,3,'#fff0c0')}else R(lx-1,ly+5,2,2,'#4a5268')}}
  for(let i=0;i<26;i++)R((i*47+t*9)%160,(i*31+t*(16+i%5*4)*(C6.m===2?-5:1)+4000)%104,1,1,'rgba(226,236,248,.7)')};
function fbTint(v){FB.echo=v;fbLight();for(const n of npcs)if(n.def.id==='linn'){n.grey=0}flash(v?'#ffe2a8':'#cfe4ff',.55);noiseF(1.1,.14,'bandpass',v?700:420,.6);tone(v?220:330,1.2,'sine',.06,v?440:165)}
function fbKnock(k){tone(392,.3,'triangle',.07*k,370);noise(.04,.12*k,2600);later(.09,()=>tone(98,.5,'sine',.1*k,82));shake(1.2*k);const p=fbP('fbdesk');if(p){p.x-=1.5;later(.08,()=>{p.x+=1.5})}burst(TX(1),TY(1)-40,'#e8c878',6,30,30,1,.4)}
// everybody runs for the gate
function fbRun(){const Y=[9,10,9,10,7,9];FBK.forEach((k,i)=>{const n=fbPut('fbf'+i,1+i%4,Y[i]);if(n)fbThen(i*.32,()=>sfGo('fbf'+i,[[8,Y[i]],[18,Y[i]],[19,9]],5.6-(i%3)*.5,()=>fbDrop('fbf'+i)))})}
function fbMinute(){if(cutscene||FB.busy)return;cutscene='c6';FB.busy=1;travel=null;C6.cam=[12,6];fbKnock(1.4);
  later(.5,()=>{if(!fbOn()){cutscene=null;return}fbTint(1);fbRope(1);fbRun();const l=fbN('linn');if(l){turnTo(l,1,0);swing(l,0,1,3)}fbToll(3,.9);fbRope(2);later(.3,()=>fbRope(1));
   later(.8,()=>{C6.cam=[15,7];c6Bark('A voice in the crowd','The gate! It only opens a finger!',4)});later(2.4,()=>c6Bark('A voice in the crowd','Don\'t push. Don\'t push.',4));
   later(3.6,()=>{C6.m=1;c6Show(fbCrush,{w:160,h:104,s:3,top:'11%'});$('toasts').innerHTML='';for(let i=0;i<9;i++)later(3.6*.1+3.2+i*.33,()=>{if(C6.fn===fbCrush&&C6.m===1){tone(330-i*18,.5,'sine',.05,140);noise(.1,.05,500)}});
    story([['narr','People run toward a gate that can open only a finger\'s width in a single turn. The nine nearest the front go down.'],
     ['narr','Everything draws back in a rush. The novice has her rope again.',()=>{C6.m=2;C6.t=0;for(const n of npcs.slice())if(/^fbf/.test(n.def.id))fbDrop(n.def.id);noiseF(1.2,.18,'highpass',900,.5);tone(120,1.1,'sawtooth',.05,900);flash('#ffffff',.6);shake(6);later(1.3,()=>{c6Hide();C6.cam=[12.5,5]})}]],
     ()=>{c6Hide();flags.bellOnce=1;questTick();fbPrior()})})})}
// he comes up the aisle with the knife
function fbPrior(){const n=fbPut('fbprior',22,5);turnTo(n,-1,0);C6.cam=[15,5];sfGo('fbprior',[[17,5],[14,4]],3.4,()=>{n.x=14;n.y=4;turnTo(n,-1,0);swing(n,-1,0,5);later(.22,()=>{fbCut(1);later(.7,()=>fbTalk(flags.priorMet))})})}
function fbTalk(short){const go=()=>{flags.priorMet=1;autoSave();fbFight()};if(short){story([['prior','So I cut the rope. She gets another. I cut that.']],go);return}
  openDlg({id:'prior',name:'The Bell Prior',talk:()=>({start:'a',a:{t:'That bell killed nine people.',go:'b'},b:{t:'So I cut the rope. She gets another. I cut that.',go:'c'},c:{who:'narr',t:'He thinks he has saved nine people. Without the alarm, the families in the lower dormitory never leave.',o:[['And the lower dormitory?','d']]},d:{t:'The dormitory is not at the gate. I count the gate. Nine, standing.'}})},null,go)}
function fbCut(q){fbRope(0);FB.ropeT=0;FB.pull=0;FB.now=0;tone(1700,.08,'square',.06,600);noise(.12,.22,3000);burst(TX(FBL[0])+14,FY(FBL[1])-50,'#d8b888',14,50,60,1.4,.6);if(!q)ftext(TX(FBL[0]),TY(FBL[1])-44,'CUT','#ff9a7a',1.2,1)}

// ---------- the fight ----------
Object.assign(MD,{bprior:{n:'The Bell Prior',hp:66,atk:9,def:1,xp:0,spd:100,boss:1,lv:9,col:'#c8c0d8',spr:'prior',d:'THE BELL PRIOR. Two hundred and forty years inside this broken piece of the evacuation, cutting each new rope before the alarm.',ai:fbPriorAi},
 stmonk:{n:'A Stone Attendant',hp:17,atk:7,def:2,xp:9,lv:7,spd:84,col:'#c8c0a8',spr:'stonemonk',tele:'pound',weak:['blunt'],d:'A brother who knelt too long. He gets up when the Prior calls.',ai:fbMonkAi}});
function fbFight(){const n=fbN('fbprior'),at=n?[n.x,n.y]:[14,4];fbDrop('fbprior');cutscene=null;C6.cam=null;FB.on=1;FB.beat=0;FB.idle=0;FB.busy=0;FB.pull=0;FB.now=0;FB.rise=0;
  undoSnap=null;const m=spawn('bprior',at[0],at[1],false,{unique:1,temp:1,aggro:20});m.awake=true;m.nt=clock+120;m.knee=0;m.cut=0;turnTo(m,-1,0);if(!combat)startCombat();bigText('THE BELL PRIOR','#d8d0f0','One minute, two hundred and forty years');SFX.roar&&tone(65,2.4,'sawtooth',.06,58);shake(5);fov();hud()}
{const f=bossIntro;bossIntro=function(m){if(m.k==='bprior')return;return f.apply(this,arguments)}}
const fbTo=(m,x,y)=>{stepToward(m,bfs(x,y))};
function fbPriorAi(m){if(!FB.on)return true;
  if(m.knee>0){if(--m.knee===0){m.hp=Math.ceil(m.max*.55);ftext(wx(m),wy(m)-34,'the minute stands him up','#d8d0f0',.9,1.2);SFX.undo&&SFX.undo();ring(wx(m),wy(m),'#d8d0f0',34,3)}else ftext(wx(m),wy(m)-30,'kneeling','#bbb',.7,.8);return true}
  const by=manh(m.x,m.y,FBL[0],FBL[1])===1;
  if(FB.rope){if(by){if(m.cut){m.cut=0;swing(m,FBL[0]-m.x,FBL[1]-m.y,5,1);later(.2,()=>fbCut());return true}m.cut=1;turnTo(m,FBL[0]-m.x,FBL[1]-m.y);SFX.warn();ftext(wx(m),wy(m)-34,'THE KNIFE!','#ff6a4a',1.3,1.1);fbOnce('cut',()=>tockTip('He\'ll cut it next turn. Hit him, or shove him off it.',6));return true}
    if(manh(m.x,m.y,P.x,P.y)===1&&rnd()<.34)return false;fbTo(m,FBL[0],FBL[1]);return true}
  m.cut=0;if(manh(m.x,m.y,P.x,P.y)>1&&turn%2===0){fbTo(m,P.x,P.y);return true}return false}
function fbMonkAi(m,adj){if(!FB.on)return true;let b=-1,bd=99;FB.sh.forEach((v,i)=>{if(!v)return;const d=manh(m.x,m.y,FBX[i],2);if(d<bd){bd=d;b=i}});
  if(b>=0&&bd<=1){if(m.bar===b+1){m.bar=0;fbShut(b,0);swing(m,FBX[b]-m.x,-1,4,1);c6Snd.iron();shake(3);ftext(TX(FBX[b]),TY(2)-40,'BARRED','#ff9a7a',1.1,1);FB.now=0;return true}m.bar=b+1;turnTo(m,FBX[b]-m.x,-1);SFX.warn();ftext(wx(m),wy(m)-30,'THE BAR!','#ff6a4a',1.2,1.1);fbOnce('bar',()=>{fbSay('prior','Leave the shutters. The snow gets in.',4);later(1,()=>tockTip('He\'ll bar it next turn. Hit him first.',6))});return true}
  m.bar=0;if(adj&&rnd()<.6)return false;if(b>=0){fbTo(m,FBX[b],2);return true}return false}
// a blow or a shove stays a hand; the minute will not let the Prior be killed in it
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){if(m&&m.k==='bprior'&&!m.dead){if(m.knee>0){ftext(wx(m),wy(m)-30,'he is down','#bbb',.7,.7);return}
   if(m.cut&&d>0){m.cut=0;later(.1,()=>ftext(wx(m),wy(m)-40,'STAYED','#9aff9a',1,1))}
   if(m.hp-d<=0){const k=m.hp-1;if(k>0)f(m,k,crit,delay,o);m.hp=1;m.knee=5;m.tele=null;SFX.crash&&SFX.crash();shake(7);hitstop&&hitstop(.18);burst(wx(m),wy(m)-10,'#d8d0f0',24,120,90,2,.8);ftext(wx(m),wy(m)-36,'ON HIS KNEES','#ffd23a',1.2,1.4);fbOnce('knee',()=>later(.8,()=>tockTip('He\'ll be up again in '+(BTL.st?'three':'five')+' turns. The minute sees to that. Go to her.',6.5)));return}}
  else if(m&&m.k==='stmonk'&&m.bar&&d>0){m.bar=0;later(.1,()=>ftext(wx(m),wy(m)-36,'STAYED','#9aff9a',1,1))}
  return f.apply(this,arguments)}}
{const f=push;push=function(e){const x=e&&e.x,y=e&&e.y,r=f.apply(this,arguments);if(e&&(e.k==='bprior'||e.k==='stmonk')&&(e.x!==x||e.y!==y)){if(e.cut||e.bar)ftext(wx(e),wy(e)-40,'STAYED','#9aff9a',1,1);e.cut=0;e.bar=0}return r}}
function fbRise(n){const L=FBM.map((p,i)=>[i,p]).filter(([i])=>fbN('fbmonk'+i)).slice(0,n);if(!L.length)return;fbSay('prior','Brothers. The aisle.',4);c6Snd.iron();shake(4);
  L.forEach(([i,p],k)=>later(.25+k*.3,()=>{if(!FB.on||!fbN('fbmonk'+i))return;fbDrop('fbmonk'+i);const m=spawn('stmonk',p[0],p[1],false,{temp:1,aggro:20,mi:i});m.awake=true;m.nt=clock+130+k*30;burst(TX(p[0]),TY(p[1])-6,'#c8c4b8',22,80,70,1.8,.8);noise(.3,.2,300);ftext(wx(m),wy(m)-30,'!','#ffd23a',1.2,.6)}))}
function fbProp(i){fbShut(i,1);FB.idle=0;noiseF(1.2,.16,'bandpass',700,.6);c6Snd.latch();shake(2);burst(TX(FBX[i]),TY(2)-34,'#ffffff',26,60,20,1.6,1.1);swing(P,0,-1,5);
  const n=fbOpen();if(!FB.rise){FB.rise=1;later(.5,()=>FB.rise&&fbRise(2))}else if(n===3&&FB.rise===1){FB.rise=2;later(.5,()=>FB.rise===2&&fbRise(2))}if(n===4)later(.7,()=>{fbOnce('open',()=>tockTip('All four. Now the bell, and it isn\'t yours.',5.5))});return'Snow comes in, and air.'}
// one beat for every action he takes
function fbBeat(){FB.beat++;FB.idle++;const l=FBL;
  if(!FB.rope){if(++FB.ropeT>=4){fbRope(1);ring(TX(l[0]),FY(l[1]),'#e8d0a0',26,2);tone(520,.3,'sine',.04,780);ftext(TX(l[0]),TY(l[1])-44,'a new rope','#ffe2a8',.9,1)}}
  else if(FB.now&&FB.w&&cheb(P.x,P.y,l[0],l[1])<=1){fbPull()}
  if(!fbOpen()&&FB.beat===9)fbOnce('n1',()=>tockTip('The school had seven windows. This aisle has shutters.',7));if(fbOpen()===4&&FB.idle>=7)fbOnce('n2',()=>tockTip('Wait beside her. Give her your turn.',7));
  FB.w=0}
MAPS.frostbell.onWait=()=>{FB.w=1};
{const f=spend;spend=function(c){const r=c>0&&FB.on&&fbOn();if(r)fbBeat();if(r&&!FB.on)return;return f.apply(this,arguments)}}
function fbPull(){FB.pull++;FB.idle=0;const n=fbN('linn');if(n){turnTo(n,1,0);swing(n,1,0,4)}fbRope(2);later(.35,()=>{if(FB.rope)fbRope(1)});fbToll(1,.8+FB.pull*.15);ftext(TX(FBL[0]),TY(FBL[1])-46,['','ONE','TWO','THREE'][FB.pull]||'','#ffe2a0',1.5,1.2);if(FB.pull>=3){FB.on=0;later(.8,fbWin)}}
function fbRing(){// he rings it himself: the crush, and it all goes back
  FB.on=0;undoSnap=null;cutscene='c6';travel=null;swing(P,0,1,4);fbRope(2);fbToll(2);C6.cam=[14,6];fbRun();
  later(1.5,()=>{if(!fbOn()){cutscene=null;return}C6.m=1;c6Show(fbCrush,{w:160,h:104,s:3,top:'11%'});C6.t=2.6;
   story([['prior','Nine. Now you have counted them too.']],()=>{C6.m=2;C6.t=0;noiseF(1.2,.18,'highpass',900,.5);tone(120,1.1,'sawtooth',.05,900);flash('#ffffff',.6);shake(6);for(const n of npcs.slice())if(/^fbf/.test(n.def.id))fbDrop(n.def.id);
    later(1.2,()=>{c6Hide();if(!fbOn())return;fbReset();cutscene=null;C6.cam=null;tockTip('It went back. Ringing it first is the part he is right about.',7)})})})}
function fbReset(){FB.sh.forEach((v,i)=>{if(v)fbShut(i,0)});mons=mons.filter(m=>m.k!=='stmonk');FBM.forEach((p,i)=>{if(!fbN('fbmonk'+i))fbPut('fbmonk'+i,p[0],p[1])});undoSnap=null;const m=fbMon();if(m){m.hp=m.max;m.knee=0;m.cut=0;m.x=14;m.y=4;m.nt=clock+130}
  let i=0;for(const h of party){if(h.down)continue;h.x=[12,11,13][i]||12;h.y=[8,9,9][i]||9;i++}fbRope(1);Object.assign(FB,{on:1,pull:0,now:0,beat:0,idle:0,rise:0,w:0});fov();hud()}
// taking back a turn takes back the shutters, the rope and the brothers with it
{const f=snap;snap=function(){f();FB.snap=FB.on&&fbOn()?JSON.stringify([FB.sh,FB.rope,FB.ropeT,FB.pull,FB.now,FB.beat,FB.idle,FB.rise,FBM.map((p,i)=>fbN('fbmonk'+i)?1:0)]):null}}
{const f=undo;undo=function(){const w=undoSnap,r=f.apply(this,arguments);if(!w||undoSnap||!FB.snap||!FB.on||!fbOn())return r;const[sh,rope,a,b,c,d,e,g,kn]=JSON.parse(FB.snap);FB.snap=null;sh.forEach((v,i)=>{if(FB.sh[i]!==v)fbShut(i,v)});fbRope(rope===2?1:rope);Object.assign(FB,{ropeT:a,pull:b,now:c,beat:d,idle:e,rise:g,w:0});
  kn.forEach((v,i)=>{const n=fbN('fbmonk'+i);if(v&&!n)fbPut('fbmonk'+i,FBM[i][0],FBM[i][1]);else if(!v&&n)fbDrop('fbmonk'+i)});fov();hud();return r}}
const fbAllOpen=()=>fbOpen()===4;
function fbGive(){if(!fbAllOpen()){fbSay('novice','Not yet. Get them open.',4);return'She does not pull.'}
  FB.now=1;FB.idle=0;fbSay('novice','Now.',3);tockTip('Stay by her and Wait. Three pulls.',6);return'She takes it.'}
function fbLinnTalk(){if(!FB.on)return{start:'a',a:{who:'narr',mute:1,t:'She is watching the rope.'}};
  return{start:'a',a:{who:'novice',t:'Not you. You don\'t know the count.',o:[['Give her the rope','g'],['Ring it myself','r'],['Leave it',null]]},g:{who:'novice',t:fbAllOpen()?'Now.':'Not yet. Get them open.',do:()=>{if(fbAllOpen()){FB.now=1;FB.idle=0;tockTip('Stay by her and Wait. Three pulls.',6)}}},r:{who:'narr',mute:1,t:'You take it out of her hand.',do:()=>later(.3,fbRing)}}}

// ---------- the shutters open, and what was asleep downstairs ----------
const fbTiles=(g,x0,x1,y,w,h,seed,snow)=>{for(let x=x0,i=0;x<x1;x+=w,i++){const q=(i*7+seed*13)%5;g.fillStyle='#1c2438';g.beginPath();g.ellipse(x+w/2,y+h*.45,w/2+.6,h*.75,0,0,3.15);g.fill();g.fillRect(x-.4,y-1,w+.8,h*.5);g.fillStyle=['#4a5676','#434e6c','#525e80','#3e4865','#4d5a7a'][q];g.beginPath();g.ellipse(x+w/2,y+h*.4,w/2-.5,h*.62,0,0,3.15);g.fill();g.fillRect(x+.5,y,w-1,h*.45);if((i*5+seed*3)%7<snow){g.fillStyle='#c4d2e6';g.fillRect(x+.5,y,w-1,h*.46);g.fillStyle='#eef4fb';g.fillRect(x+.5,y,w-1,h*.32)}}};
const fbBelt=(R,t,g)=>{for(let y=0;y<112;y++)R(0,y,160,1,b3C('#1c2a4a',.75+y/220));
  // far off down the slope, the ones who are already across
  R(0,30,160,3,'#141c30');for(const[x,k]of[[14,0],[23,1],[31,0],[42,1]]){R(x,22,5,9,k?'#6a3a34':'#3e4a3c');R(x+1,18,3,4,'#caa584');R(x+5,25,2,3,'#ffd890')}
  g.save();g.translate(0,34);g.transform(1,.13,0,1,0,0);for(let r=0;r<9;r++)fbTiles(g,-14+(r%2)*8,170,r*10-6,16,11,r+1,r<2?6:3);g.restore();
  g.fillStyle='#070a14';g.beginPath();g.moveTo(40,84);g.lineTo(47,78);g.lineTo(56,81);g.lineTo(64,77);g.lineTo(74,83);g.lineTo(80,92);g.lineTo(70,99);g.lineTo(58,96);g.lineTo(48,100);g.lineTo(38,93);g.closePath();g.fill();
  const s=Math.sin(t*2.6)*1.1,y0=Math.abs(s)*.4,O='#1a100a',C=[O,'#5c3a26','#7a5036','#946444'],B=[O,'#3a3028','#4c4036','#5e5044'];g.save();g.translate(s-4,y0);
  c6Limb(g,[[61,68],[59,78],[60,88]],11,B);g.fillStyle='#070a14';g.fillRect(52,87,17,8);c6Limb(g,[[72,68],[84,76],[97,78]],11,B);g.fillStyle=O;g.beginPath();g.ellipse(101,77,7,6,.2,0,6.3);g.fill();g.fillStyle='#d8b894';g.beginPath();g.ellipse(101,77,5.6,4.6,.2,0,6.3);g.fill();// the bare foot
  const co=(o,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(53-o,40);g.quadraticCurveTo(50-o,58,47-o,74+o);g.quadraticCurveTo(66,80+o,86+o,74+o);g.quadraticCurveTo(83+o,58,79+o,40);g.closePath();g.fill()};co(1.6,O);co(0,'#7a5036');g.save();g.beginPath();g.moveTo(53,40);g.lineTo(47,75);g.lineTo(86,75);g.lineTo(79,40);g.clip();g.fillStyle='#946444';g.fillRect(46,38,13,40);g.fillStyle='#5c3a26';g.fillRect(76,38,14,40);g.fillStyle='#5c3a26';g.fillRect(65.4,44,1.2,34);g.restore();
  c6Limb(g,[[54,44],[42,46],[33,36]],9,C);c6Limb(g,[[78,44],[89,38],[93,26]],9,C);for(const[x,y]of[[31.6,33.6],[94,23]]){g.fillStyle=O;g.beginPath();g.arc(x,y,6,0,6.3);g.fill();g.fillStyle='#c84a3a';g.beginPath();g.arc(x,y,4.7,0,6.3);g.fill();g.fillStyle='#e0705c';g.fillRect(x-3,y-3,3,2)}
  g.fillStyle=O;g.beginPath();g.arc(66,25,13.6,0,6.3);g.fill();g.fillStyle='#b83a30';g.beginPath();g.arc(66,25,12.2,0,6.3);g.fill();g.fillStyle='#d8584a';g.beginPath();g.arc(62,21,7.4,0,6.3);g.fill();g.fillStyle='#8a2620';for(let i=0;i<5;i++)g.fillRect(56.6+i*4.4,15+Math.abs(i-2)*1.8,1.2,17);g.fillStyle=O;g.fillRect(52,31,28,8);g.fillStyle='#e8dcc6';g.fillRect(53,32,26,5.6);g.fillStyle='#c4b69c';for(let i=0;i<7;i++)g.fillRect(54+i*3.8,32,1,5.6);g.fillStyle=O;g.beginPath();g.arc(66,11,5.8,0,6.3);g.fill();g.fillStyle='#f2e8d6';g.beginPath();g.arc(66,11,4.6,0,6.3);g.fill();
  g.fillStyle=O;g.fillRect(52,38,28,7);g.fillStyle='#c8463a';g.fillRect(53,39,26,5);g.fillStyle='#e06a58';g.fillRect(53,39,26,1.6);
  // the belt, pulled out tight to the fist that has it
  const bl=(o,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(49,58+o);g.lineTo(82,58+o);g.lineTo(105,54+o);g.stroke();g.beginPath();g.moveTo(83,64+o*.4);g.lineTo(105,57+o);g.stroke()};bl(0,'#1c0f06',7);bl(0,'#8a5c2c',4.6);bl(-1.2,'#c08c46',1.4);g.restore();
  g.save();g.translate(s*.5,y0);c6Limb(g,[[112,56],[134,62],[166,74]],17,['#1c0f08','#8e5c40','#b88060','#d6a07c']);
  g.fillStyle='#1c0f08';g.beginPath();g.moveTo(96,48);g.quadraticCurveTo(104,43,115,46);g.quadraticCurveTo(120,55,116,65);g.quadraticCurveTo(106,69,97,65);g.quadraticCurveTo(93,57,96,48);g.fill();for(let i=0;i<4;i++){const y=48.4+i*4.3;g.fillStyle='#b88060';g.fillRect(96.4,y,17,3.6);g.fillStyle='#dca883';g.fillRect(96.4,y,13,1.6);g.fillStyle='#8e5c40';g.fillRect(96.2,y+3,16,.8)}g.fillStyle='#c89070';g.beginPath();g.ellipse(107,48,8,3.4,-.15,0,6.3);g.fill();g.fillStyle='#e6b692';g.beginPath();g.ellipse(105,47,5,1.6,-.15,0,6.3);g.fill();g.restore();
  for(let i=0;i<40;i++)R((i*53+t*14)%160,(i*37+t*(22+i%4*7))%112,i%5?1:2,i%5?1:2,'rgba(236,243,252,.85)')};
function fbWin(){undoSnap=null;cutscene='c6';travel=null;C6.cam=[13,5];for(const m of mons)m.tele=null;
  const m=fbMon(),px=m?[m.x,m.y]:[14,5];mons=mons.filter(q=>q.k!=='bprior'&&q.k!=='stmonk');checkCombat();const pr=fbPut('fbprior',px[0],px[1]);turnTo(pr,FBL[0]-px[0],FBL[1]-px[1]);FBM.forEach((p,i)=>{if(!fbN('fbmonk'+i))fbPut('fbmonk'+i,p[0],p[1])});fbToll(1);
  later(1.6,()=>{if(!fbOn()){cutscene=null;return}const Y=[8,9,9,10,8,9];C6.cam=[8,6];
   FBK.slice(0,5).forEach((k,i)=>{fbPut('fbf'+i,1+(i%4),Y[i]);later(i*.8,()=>{const X=FBX[[0,1,0,2,1][i]];sfGo('fbf'+i,[[4,7],[X,4],[X,2]],4.4,()=>{const n=fbN('fbf'+i);if(n)n.lift=16;noiseF(.3,.06,'bandpass',900,.7);later(.3,()=>fbDrop('fbf'+i))})})});
   story([['prior','Who are they?'],['novice','The lower dormitory.'],['prior','I never counted downstairs.',()=>{C6.cam=[14,4];sfGo('fbprior',[[16,4],[16,3]],2.6,()=>{turnTo(pr,0,-1);swing(pr,0,-1,3);rtPut('fbknife',16,2,{fy:1.5,dx:-4});tone(900,.12,'triangle',.05,600)})}],['narr','He puts the knife on the sill, handle outward.']],()=>{
     C6.cam=[17,4];c6Bark('A woman on the roof','One at a time. It\'s a shed, not a road.',4.5);later(2,()=>c6Bark('A man on the roof','Pass her up. I have her.',4));fbPut('fbf5',4,9);sfGo('fbf5',[[4,7],[12,6],[19,4],[19,2]],6.4,()=>{const n=fbN('fbf5');if(n)n.lift=16;later(.3,()=>fbDrop('fbf5'))});
     sfGo('hero',[[18,5],[19,3]],4,()=>{P.x=19;P.y=3;turnTo(P,0,-1);later(.6,()=>{$('toasts').innerHTML='';noise(.3,.3,1200);tone(200,.2,'square',.06,80);shake(5);swing(P,0,-1,7);c6Show(fbBelt,{w:160,h:112,s:3,top:'10%'});
      story([['narr','The last child puts a boot through a roof tile. You catch him by the belt.'],['fbkid','My boot\'s gone in the shed.']],()=>{c6Hide();fbAfter()})})})})})}
// ---------- outside the echo ----------
function fbAfter(){if(!fbOn()){cutscene=null;return}C6.cam=[21,4];FB.sh=[0,0,0,0];FBX.forEach((x,i)=>fbShut(i,0));fbDrop('fbprior');props=props.filter(p=>p.kind!=='fbknife');fbTint(0);fbRope(0);noiseF(2,.06,'lowpass',300,.4);
  later(1.1,()=>story([['narr','Outside the echo the nine names are still on the stone.'],
   ['narr','But in the present, the novice finally takes her first breath in two hundred and forty years.',()=>{C6.cam=[12.5,5];flags.bellWon=1;const l=fbN('linn');if(l){turnTo(l,1,0);burst(TX(l.x),TY(l.y)-14,'#d8d4c8',30,60,40,1.6,1.2);ring(TX(l.x),FY(l.y),'#ffe9b0',34,2)}tone(330,1.6,'sine',.05,440);noiseF(.9,.08,'bandpass',1400,.5)}],
   ['narr','Her name is Linn. She puts a hand to the cut rope.',()=>{const l=fbN('linn');if(l)swing(l,1,0,3);sfGo('hero',[[15,4],[14,4]],4,()=>{P.x=14;P.y=4;turnTo(P,-1,0)})}],
   ['linn','I\'ve been holding the other end.'],['linn','It jammed on my last pull. Everyone else stopped where they stood. I stopped where the rope was.'],['linn','They\'re still on the stone.']],
   ()=>openDlg({id:'linn',name:'Linn',talk:()=>({start:'a',a:{who:'narr',mute:1,t:'The stone by the stairs. Nine lines.',o:[['The dormitory got out.','b']]},b:{who:'linn',t:'I know. I heard them go.'}})},null,()=>{
     C6.cam=[6,4];sfGo('linn',[[11,3],[3,3],[2,3]],3,()=>{const d=fbP('fbdesk');c6Snd.latch();later(.5,()=>{c6Snd.iron();if(d)rwLook(d,1);lamps.push({x:TX(2),y:FY(3)-20,k:'w',tx:2,ty:3,r:3,fb:1});later(.6,()=>{fbDrop('linn');cutscene=null;C6.cam=null;P.x=14;P.y=4;coGift('ropeend');shareXP(70);fov();hud();questTick();autoSave()})})})})))}
C6.fr.push(dt=>{if(!fbOn()){return}
  if(FB.swing>0){FB.swing-=dt;const v=FB.swing<=0?0:Math.floor(FB.swing*6)%4===0?1:Math.floor(FB.swing*6)%4===2?2:0,p=fbP('fbbell');if(p&&p.m3o.v!==v)rwLook(p,v)}
  if(FB.echo&&FB.on)for(let i=0;i<4;i++)if(FB.sh[i]&&fr()<dt*9)parts.push({x:TX(FBX[i])+fr()*22-11,y:TY(2)-30+fr()*14,vx:fr()*16-8,vy:16+fr()*18,t:0,life:1.3+fr(),c:'#eef5ff',s:fr()<.7?1:2,g:10});
  if(flags.bellWon||cutscene||dlg||combat||fadeT>0||FB.busy)return;
  // the pipe
  if((FB.knock-=dt)<0){FB.knock=3.2+fr()*.6;fbKnock(.8)}
  if(!flags.noviceSeen){if(Math.hypot(P.x-12,(P.y-5))<3.4){flags.noviceSeen=1;cutscene='c6';travel=null;C6.cam=[12.5,5.5];story([['narr','A young woman in a novice\'s coat has worn a bright place in the floor with the toe of her shoe.'],['tock','Pulled tight, here. Listen for the pipe.']],()=>{cutscene=null;C6.cam=null;FB.arm=1.6;autoSave()})}return}
  if(FB.arm>0){FB.arm-=dt;if(FB.arm<=0)flags.bellOnce?fbAgain():fbMinute();return}
  if(FB.off){if(P.y>8)FB.off=0;return}if(P.y<8&&Math.abs(P.x-12)<6)FB.arm=1.2});
// he has seen it before: straight to the aisle
function fbAgain(){if(cutscene||FB.busy)return;cutscene='c6';FB.busy=1;travel=null;fbKnock(1.4);later(.5,()=>{if(!fbOn()){cutscene=null;return}fbTint(1);fbRope(1);fbPrior()})}
// the minute has a colour, and its edges are not quite there
C6.ov.push(()=>{if(!FB.echo||!cur||cur.id!=='frostbell')return;ctx.save();ctx.setTransform(1,0,0,1,0,0);const w=cv.width,h=cv.height,g=ctx.createRadialGradient(w/2,h*.52,Math.min(w,h)*.3,w/2,h*.52,Math.max(w,h)*.62);g.addColorStop(0,'rgba(255,190,90,0)');g.addColorStop(.75,'rgba(180,110,50,.16)');g.addColorStop(1,'rgba(150,190,255,.34)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.restore()});
FBX.forEach((x,i)=>{FL['fbshut'+i]={n:'A Shutter',d:()=>FB.sh[i]?'Open. Snow is coming in.':'Barred on the inside. It opens onto the roof of the postal shed.',acts:[{n:'Prop the shutter open',r:'safe',w:'one action',renew:1,cond:()=>FB.on&&!FB.sh[i],no:'Not now.',f:()=>fbProp(i)}]}});
Object.assign(FL,{fbrope:{n:'The Bell Rope',d:()=>FB.echo&&FB.rope?'Whole, and in her hand.':'Cut. The loose end leads down through a hole in the choir floor.',acts:[
   {n:'Give her the rope',r:'safe',w:'one action',renew:1,cond:()=>FB.on&&FB.rope&&!FB.now,no:'There is no rope yet.',f:()=>{fbOnce('notyou',()=>fbSay('novice','Not you. You don\'t know the count.',3));later(.9,fbGive);return'You hold it out to her.'}},
   {n:'Ring it yourself',r:'risky',renew:1,cond:()=>FB.on&&FB.rope,no:'There is no rope yet.',f:()=>{later(.2,fbRing);return'You take it out of her hand.'}}]},
 fbbell:{n:'The Bell',d:()=>'Green in the folds and bright where the clapper lands.',acts:[]},
 fbgate:{n:'The Gate, Below',d:()=>'It opens a finger\'s width a turn. Nobody made it for a crowd.',acts:[]},
 fbdorm:{n:'The Lower Dormitory',d:()=>FB.echo?'Dark down there. Nobody has woken them.':'Forty beds, and the blankets thrown back.',acts:[]},
 fbstone:{n:'A Stone',d:()=>'LOST AT THE GATE. Annet Hale. Brother Ossel. Corwen Dray. Dalla Marsh. Emmet Marsh. Garrow Tull. Isa Fell. Old Mabry. Sister Wend.',acts:[]},
 fbdesk:{n:'A Door',d:()=>'DISPATCH. The brass tube goes in over it.',acts:[]},
 fbcand:{n:'A Candle Stand',d:()=>FB.echo?'Lit. All of them, for once.':'Burned down to the iron.',acts:[]},fbknife:{n:'The Knife',d:()=>'On the sill, handle outward.',acts:[]}});
{const f=goalPoint;goalPoint=function(){if(c6Live()&&fbOn()){const q=Q('north');if(q>=4&&q<=6){if(FB.on){const i=FB.sh.findIndex(v=>!v);return i>=0?{x:FBX[i],y:2,label:'A shutter'}:{x:FBL[0],y:FBL[1],label:'The novice'}}return{x:FBL[0],y:FBL[1]+1,label:''}}if(q===7)return{x:2,y:2,label:'The dispatch room'}}return f.apply(this,arguments)}}
