// ================= C06, Rimehollow: a stopped guard's lantern, a polished sled, and the flooded schoolyard =================
// The town was left in one evening. Its guard is still at the gate with his lantern going up. The wolves have had a long time to learn
// where the light ends, and they do not cross it. One action turns a polished sled, and then the light ends somewhere else.
// flags.sled: undefined not touched · 'on' turned · 'left' turned, and left there on purpose · 'taken' he has it.
// flags.rimeWon: the pack is beaten. Without the sled in its place, wolves come back to the road.
const RIM={guard:[27,26],sled:[23,23],wood:[33,15],R:4.35,two:0,t:0,frames:[[12,12],[15,11],[17,13],[13,14],[16,14],[19,12]],door:[21,10]};
const rhTurned=()=>flags.sled==='on'||flags.sled==='left';
const rhBeam=(x,y)=>{const[a,b]=RIM.sled,[c,d]=RIM.wood,dx=c-a,dy=d-b,L=Math.hypot(dx,dy),t=((x-a)*dx+(y-b)*dy)/L;return t>-.3&&t<L+1.8&&Math.abs((x-a)*dy-(y-b)*dx)/L<.7+Math.max(0,t)*.13};
function rhLit(x,y){if(!cur||cur.id!=='rimehollow')return false;return Math.hypot(x-RIM.guard[0],(y-RIM.guard[1]))<RIM.R||rhTurned()&&rhBeam(x,y)}
Object.assign(MD,{rwolf:Object.assign({},MD.wolf,{n:'Winter Wolf',spr:'wolf',hp:13,atk:6,tele:'lunge',xp:10,col:'#c8d4e4',d:'It knows exactly how far the light will ever reach.',
 // caught in the light it does nothing but look for the way out of it
 ai(m){if(!rhLit(m.x,m.y))return false;let best=null,bd=99;for(const[dx,dy]of D4){const x=m.x+dx,y=m.y+dy;if(solid(x,y)||entAt(x,y)||hazard(x,y))continue;let d=99;for(let r=1;r<7&&d>90;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.abs(i)+Math.abs(j)===r&&inb(x+i,y+j)&&!solid(x+i,y+j)&&!rhLit(x+i,y+j))d=r;if(!rhLit(x,y))d=0;if(d<bd){bd=d;best=[x,y]}}
   ftext(wx(m),wy(m)-24,'DAZZLED','#ffe9a0',.8);if(best&&rnd()<.6){m.x=best[0];m.y=best[1];slid(m)}return true}})});
KTDOOR.O={tex:'rh_open',w:26,h:46,bare:1};
{const t0=p3Textures;p3Textures=function(){t0();
 b3Tex('rh_open',b3Paint(26,46,921,({F,P,R})=>{F(0,0,26,46,'#16243f');F(2,2,22,44,'#120f16');F(4,4,18,42,'#1c1820');for(let y=34;y<46;y++)F(4,y,18,1,b3C('#4a4048',.5+(y-34)/18));for(let i=0;i<60;i++){const y=36+((R()*R()*10)|0);P(4+(R()*18)|0,y,R()<.5?'#c8d6e6':'#eef4fc')}F(4,43,18,3,'#dfe8f4');F(9,14,8,10,'#241f2a');F(10,15,6,8,'#3a4660')}));
 b3Tex('rh_leaf',b3Paint(26,46,922,({F,P,R})=>{F(0,0,26,46,'#1a2c50');for(let b=0;b<5;b++){const x=1+b*5;F(x,1,4,45,['#2c4a80','#284474','#305088','#264070','#2e4c84'][b]);F(x,1,1,45,'#4066a4')}for(const y of[8,35]){F(1,y,24,3,'#3c4048');F(1,y,24,1,'#6a707c')}F(20,23,3,4,'#c8a04c');for(let i=0;i<26;i++)P((R()*26)|0,30+((R()*16)|0),'#dce8f6')}));
 b3Tex('rh_pol',b3Paint(16,16,923,({F,P,R})=>{F(0,0,16,16,'#d8c088');F(0,0,16,3,'#fff4cc');F(0,6,16,2,'#f4e2a8');F(0,12,16,4,'#a88a4c');for(let i=0;i<8;i++)P((R()*16)|0,(R()*16)|0,'#ffffff')}),1);
 b3Tex('rh_wool',b3Paint(16,16,924,({F,P,R})=>{F(0,0,16,16,'#8a7a88');for(let i=0;i<90;i++)P((R()*16)|0,(R()*16)|0,R()<.5?'#a494a0':'#6c5e6a')}),1);
 b3Tex('rh_woolb',b3Paint(16,16,925,({F,P,R})=>{F(0,0,16,16,'#5c7ca4');for(let i=0;i<90;i++)P((R()*16)|0,(R()*16)|0,R()<.5?'#7898c0':'#46628a')}),1);
 b3Tex('rh_woolr',b3Paint(16,16,926,({F,P,R})=>{F(0,0,16,16,'#b05a48');for(let i=0;i<90;i++)P((R()*16)|0,(R()*16)|0,R()<.5?'#cc745e':'#8c463a')}),1);
 }}
Object.assign(B3MAT,{rh_leaf:6,rh_pol:1});
ktMore({
 // a door left standing open, and what has blown up against the outside of it since
 rhleaf:{n:'An open door',g:'The north',vs:1,f(M,{x,z}){const c=z-9,a=1.15,ex=x-13-Math.cos(a)*10,ez=c+Math.sin(a)*24;for(const[o,s]of[[0,1],[1.8,-1]])p3Q(M,'rh_leaf',[x-13+o,1,c-1],[ex+o,1,ez],[ex+o,47,ez],[x-13+o,47,c-1],{ref:[x-13-s*-20,20,c]});kbx(M,'c6_snow',ex+1,c+12,2.4,20,46.6,48.4);c6Dome(M,'c6_snow',x-24,c+12,12,14,20);c6Dome(M,'c6_snow',x-30,c+20,11,9,9)}},
 rhgate:{n:'The town gate',g:'The north',big:1,f(M,{x,z}){const c=z-10;for(const s of[-1,1]){const X=x+s*52;b3Box(M,'stone',X-9,X+9,0,14,c-8,c+8,{top:'stone'});kbx(M,'plaster',X,c,14,12,14,58);for(const a of[-1,1])for(const b of[-1,1])kbx(M,'wood',X+a*6.4,c+b*5.4,2.4,2.4,14,58);for(const h of[14,34,56])kbx(M,'wood',X,c,16,13.6,h,h+2.6);p3Beam(M,'wood',[X-6,17,c+6.6],[X+6,34,c+6.6],1.8);p3Beam(M,'wood',[X+6,37,c+6.6],[X-6,56,c+6.6],1.8);
     p3Tip(M,'k_slate',X,c,14,58.5,78);kbx(M,'c6_snow',X,c,3,3,77,80)}
   kbx(M,'wood',x,c,92,5,58,63);kbx(M,'wood',x,c,92,4,48,51);for(let i=0;i<7;i++)p3Beam(M,'wood',[x-42+i*13,50,c],[x-36+i*13,59,c],1.6);kbx(M,'c6_snow',x,c,92,6,63,65.6);
   kbx(M,'woodL',x,c+3,44,1.6,50,61);p3Q(M,'rh_sign',[x-21,50.6,c+4],[x+21,50.6,c+4],[x+21,60.4,c+4],[x-21,60.4,c+4],{ref:[x,55,c-10],ol:false,sh:1.7})}},
 // v: 0 lying against the wall as it was left · 1 turned up on its edge, its runners to the lantern
 rhsled:{n:'A polished sled',g:'The north',big:1,vs:2,f(M,{x,z,v}){const c=z-8;if(!v){for(const s of[-1,1]){p3Beam(M,'rh_pol',[x-13,1.4,c+s*5],[x+12,1.4,c+s*5],1.6);p3Beam(M,'rh_pol',[x+12,1.4,c+s*5],[x+17,7,c+s*5],1.6);for(const a of[-9,0,9])kbx(M,'wood',x+a,c+s*5,1.6,1.6,2,7)}for(let i=0;i<4;i++)kbx(M,'woodL',x-1,c-5+i*3.4,28,2.6,7,8.4);p3Beam(M,'p_rope',[x+17,7,c-5],[x+17,7,c+5],1);p3Beam(M,'p_rope',[x+17,7,c+5],[x+22,1,c+8],.9);return}
   const Q=(a,h,d,t)=>p3Beam(M,t||'rh_pol',a,h,d);b3Q(M,'rh_pol',[x-13,3,c+4],[x+12,3,c-1],[x+10,29,c-5],[x-15,29,c],26,26,{ref:[x-6,14,c-20],sh:1.5});b3Q(M,'woodL',[x-13,3,c+3],[x+12,3,c-2],[x+10,29,c-6],[x-15,29,c-1],26,26,{ref:[x+6,14,c+24]});
   for(const h of[7,24])Q([x-15,h,c+5.4],[x+14,h,c-1],2);Q([x+14,7,c-1],[x+18,10,c-6],2);Q([x+14,24,c-1],[x+18,26,c-7],2);kbx(M,'c6_snow',x-1,c+3,24,7,0,3)}},
 rhwood:{n:'A woodpile',g:'The north',big:1,f(M,{x,z}){const c=z-12;for(const s of[-1,1])for(const q of[-5,5])kbx(M,'wood',x+s*31,c+q,2.4,2.4,0,34);let k=0;for(let r=0;r<5;r++)for(let i=0;i<9-(r%2);i++){const X=x-27+i*6.8+(r%2)*3.4;p3LogZ(M,'p_bark','p_logE',X,3.4+r*5.9,c-8,c+8+(hash(k++,3)*3),3.1)}
   c6Dome(M,'c6_snow',x-8,c,26,10,9);for(const s of[0])kbx(M,'c6_snow',x,c,64,17,31,34.5);p3Beam(M,'wood',[x+36,0,c+10],[x+31,20,c+6],1.6);p3Beam(M,'wood',[x-40,3.4,c+12],[x-30,3.4,c+14],3)}},
 // a winter frame: willow and old wool, the size of a child, floating as it was left. v: colour, +3 when it has come apart
 rhframe:{n:'Something in the water',g:'The north',big:1,flat:1,vs:6,f(M,{x,z,v}){const c=z-9,t=['rh_wool','rh_woolb','rh_woolr'][v%3],a=v%3===1?-.5:v%3===2?.35:.1,D=(tx,ox,oz,rx,rz,h)=>c6Dome(M,tx,x+ox*Math.cos(a)-oz*Math.sin(a),c+ox*Math.sin(a)+oz*Math.cos(a),rx,rz,h,{sh:1.75});
   if(v>=3){for(let i=0;i<7;i++)p3Beam(M,'woodL',[x-12+i*4,.6,c-6+(i*5)%9],[x-7+i*4,1.4,c+4-(i*3)%7],.9);D(t,-7,2,7,4,1.8);D(t,8,-3,6,4,1.4);return}
   D(t,0,0,10,7,8);D(t,-13,0,5.4,5,7);D(t,8,0,7,5.6,5);for(const s of[-1,1]){D(t,-5,s*9,7,2.8,3.4);D(t,17,s*3.4,6,2.4,2.8)}kbx(M,'c6_snow',x-1,c,7,4,7.6,8.8)}},
 rhcart:{n:'A cart, half packed',g:'The north',big:1,f(M,{x,z}){const c=z-12;b3Box(M,'planks',x-17,x+17,9,11,c-9,c+9,{top:'woodL'});for(const s of[-1,1])p3Q(M,'planks',[x-17,11,c+s*9],[x+17,11,c+s*9],[x+17,18,c+s*9],[x-17,18,c+s*9],{ref:[x,14,c],sh:s>0?1:.7});for(const s of[-1,1]){p3Disc(M,'p_wheel',x-8,8,c+s*10.6,8,s<0);p3Beam(M,'wood',[x+17,9,c+s*6],[x+34,1,c+s*7],1.8)}kbx(M,'p_crate',x-9,c-2,11,10,11,22);kbx(M,'p_cloth',x+3,c+1,9,9,11,18);kbx(M,'k_quilt',x+11,c-2,8,11,11,15);kbx(M,'c6_brass',x+4,c-5,2,2,18,27);kbx(M,'c6_snow',x-9,c-2,11,10,22,23.6);kbx(M,'c6_snow',x+4,c+1,9,9,18,19.4)}}});
{const t0=p3Textures;p3Textures=function(){t0();b3Tex('rh_sign',b3Paint(84,20,927,({g,F})=>{F(0,0,84,20,'#22386a');F(1,1,82,18,'#2c4886');g.fillStyle='#f4dc8a';g.font='bold 12px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('RIMEHOLLOW',42,11)}))}}

// ---------- the town ----------
const rhDye=(o)=>({dye:Object.assign({plaster:'#edc65a',wood:'#2c4474',slate:'#5c6a86',doorA:'#2c4a80',doorP:'#2c4a80',shutA:'#2c4a80'},o||{})});
const rhHouse=(k,x,y,o)=>{o=o||{};const r=Object.assign({cover:'slate',frame:'timber',wall:'plaster'},rhDye(o.dye),o.r||{});if(o.open)r.door='O';return ktHouse(k,x,y,{n:o.n||'A House',r,door:o.door||{no:o.say||'Nobody has lived here for a long time.'}})};
MAPS.rimehollow=(()=>{const W=52,H=36,g=[];for(let y=0;y<H;y++)g.push([...'T'.repeat(W)]);const put=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)g[y][x]=c};
 for(let y=3;y<28;y++)for(let x=5;x<46;x++)if(((x-25)/20.5)**4+((y-15)/12.6)**4+(hash(x,y*5)-.5)*.16<1)put(x,y,'.');
 for(let y=27;y<36;y++)for(let x=21;x<34;x++)if(Math.abs(x-26.5)<4.4+(y<31?1.4:0)-hash(x,y)*1.2)put(x,y,'.');
 const road=[[26,35],[26,27],[25,24],[29,19],[31,16],[31,12],[22,11.4]];for(let y=1;y<H;y++)for(let x=1;x<W-1;x++){let d=99;for(let i=0;i<road.length-1;i++)d=Math.min(d,rtSeg(x,y,road[i],road[i+1]));if(d<.75)put(x,y,'=')}
 for(let x=31;x<W;x++)for(const y of[10,11,12])put(x,y,y===11?'=':'.');for(const y of[10,11,12])put(51,y,'X');
 for(let x=8;x<22;x++)put(x,27,'F');for(let x=31;x<44;x++)put(x,27,'F');put(24,27,'i');put(29,27,'i');put(30,27,'F');for(const x of[25,26,27])put(x,35,'E');
 for(let y=9;y<17;y++)for(let x=9;x<22;x++)if(((x-15.4)/5.3)**2+((y-12.6)/2.5)**2<1)put(x,y,'~');
 for(let x=38;x<51;x++)put(x,9,'r');
 for(const[x,y]of[[9,19],[42,19],[36,7],[8,9],[44,14],[24,17],[37,24],[13,19]])if(g[y][x]==='.')put(x,y,'d');
 put(RIM.sled[0],RIM.sled[1],'i');for(const x of[32,33,34])put(x,15,'i');put(37,18,'c');put(28,8,'n');put(23,13,'b');put(33,22,'k');put(14,24,'k');put(24,10,'l');put(35,12,'l');put(30,17,'o');put(41,23,'u');put(8,17,'u');put(8,21,'u');put(43,8,'u');put(7,14,'u');
 return{id:'rimehollow',name:'Rimehollow',sub:'',bio:'snow',unlit:1,tier:3,key:2,wisps:0,rows:g.map(r=>r.join('')),
 legend:{T:ktTree('snowpine','bluespruce','fir','snowpine','deadpine'),i:{m:5},E:exitTo('hushpine','north'),X:{exit:{to:'wolfgate',at:'start',label:'The mail rail',lock:()=>flags.rimeNight?null:dayLight()>.7?'Not yet. Find a room first.':'It is getting dark. Find a room first.'}},F:ktProp('stonewall'),r:ktProp('rails',{solid:0}),d:ktProp('c6drift',{solid:0}),
  c:ktProp('rhcart',{big:1}),n:ktProp('wellold'),b:ktProp('seat'),k:ktProp('barrels'),l:ktProp('lamppost'),o:pr(SIGN,'rhsign'),u:ktPlant(['snowbush','juniper','snowbush'],{solid:1})},
 bld:[rhHouse('school',21,9,{n:'The School',r:{w:10,wall:'plaster',base:'stone',add:['bell'],wins:4,win:'B',door:'A'},door:{to:'rimeschool',at:'start'}}),
  rhHouse('cottage',18,25,{open:1,r:{wall:'plaster'},say:'Two cups on the table. The snow has got as far as the stairs.'}),rhHouse('cottage',11,25,{}),
  rhHouse('tavern',39,16,{n:'The Six Bells',open:1,r:{wall:'plaster',base:'stone'},say:'The chairs are up on the tables. One is not.'}),rhHouse('cottage',36,22,{open:1,say:'The bed is stripped. The kettle is packed. The coats are still here.'}),rhHouse('townhouse',41,22,{r:{wall:'plaster'}}),
  rhHouse('tallhouse',31,7,{r:{chim:'r'}}),rhHouse('warehouse',41,8,{n:'The Mail Shed',r:{w:5,wall:'plaster',frame:'timber',rise:30,dep:3},say:'Shut, and frozen shut.'}),rhHouse('cottage',12,8,{})],
 grow:[['snowfield',8,17,6,3,.5],['snowfield',27,14,3,4,.4],['snowfield',34,25,8,2,.6],['snowfield',24,30,5,4,.5],['snowfield',14,25,7,2,.5]],
 spawns:{start:[26,33],school:[21,11],wolfgate:[49,11],inside:[25,24]},
 ground(g){// the ice round the yard's water, and the trodden line the wolves have made where the light stops
   g.fillStyle='rgba(150,190,214,.5)';for(let a=0;a<6.28;a+=.02){const r=1+Math.sin(a*9)*.03;g.fillRect((15.9+Math.cos(a)*5.6*r)*24|0,(13.1+Math.sin(a)*2.85*r)*12|0,5,2)}
   for(let a=0;a<6.28;a+=.045)for(let k=0;k<3;k++){const r=RIM.R+.55+(hash(a*99|0,k)-.5)*.9,x=(RIM.guard[0]+.5+Math.cos(a)*r)*24,y=(RIM.guard[1]+.5+Math.sin(a)*r)*12;if(map[Math.floor(y/12)]&&!map[Math.floor(y/12)][Math.floor(x/24)]){g.fillStyle='rgba(98,116,148,.42)';g.fillRect(x|0,y|0,2,1);g.fillRect((x|0)+3,(y|0)+1,1,1)}}},
 firstVisit(){},
 onLoad(){RIM.two=0;const s=RIM.sled;if(flags.sled!=='taken')rtPut('rhsled',s[0],s[1],{v:rhTurned()?1:0});rtPut('rhwood',RIM.wood[0],RIM.wood[1],{});rtPut('rhgate',26,27,{fy:27.4,dx:12});lamps.push({x:TX(RIM.guard[0])+6,y:FY(RIM.guard[1])-34,k:'c',tx:RIM.guard[0],ty:RIM.guard[1],r:5});if(rhTurned())lamps.push({x:TX(s[0])+30,y:FY(s[1])-16,k:'w',tx:s[0],ty:s[1],r:5});
   for(const[x,y]of[[18,26],[39,17],[36,23]])rtPut('rhleaf',x,y,{fy:y+.2});
   RIM.frames.forEach(([x,y],i)=>rtPut('rhframe',x,y,{v:i%3+(i<(flags.framesSeen||0)?3:0)}));for(const[x,y]of[[13,12],[17,12]])lamps.push({x:TX(x),y:FY(y)-6,k:'i',tx:x,ty:y,r:5});
   if(state==='title')return;
   if(!flags.rimeWon)for(const[x,y]of[[21,24],[32,23],[23,20]])rhWolf(x,y,'rh1');
   else if(!rhTurned()&&clock-(flags.rimeT||0)>60000){flags.rimeT=clock;for(const[x,y]of[[27,20],[31,17],[21,24]])rhWolf(x,y,'rh1')}
   later(.6,()=>{if(c6On('rimehollow')&&!flags.rimeSeen&&!cutscene)rhArrive()})},
 onBattleEnd(){if(mons.some(m=>m.k==='rwolf'&&!m.dead))return;if(!flags.rimeWon){flags.rimeWon=1;flags.rimeT=clock;autoSave()}}}})();
C3MAPS.add('rimehollow');TONE.rimehollow=.4;OST_PLACE.rimehollow='night';
function rhWolf(x,y,pack,o){for(let r=0;r<3;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const a=x+i,b=y+j;if(inb(a,b)&&!solid(a,b)&&!entAt(a,b)&&(o&&o.any||!rhLit(a,b))){const m=spawn('rwolf',a,b,false,Object.assign({pack,shy:1,temp:1,aggro:7},o||{}));return m}}return null}

// ---------- who is here ----------
Object.assign(PX_NPC,{rhguard:'rguard',rhslip:'wolf'});
NPCS.push({id:'rhguard',name:'The guard',map:'rimehollow',x:RIM.guard[0],y:RIM.guard[1],still:1,nolane:1,face:1,spr:()=>S.gob[1],talk:()=>({start:'a',a:{who:'narr',mute:1,t:'Still, with a lantern as high as his shoulder. The light ends at the same place every night.'}})},
 {id:'rhslip',name:'A wolf',map:'rimehollow',x:23,y:31,still:1,nolane:1,when:()=>!flags.rimeSeen,spr:()=>BLANK1,talk:()=>({start:'a',a:{who:'narr',mute:1,t:'It is not looking at you.'}})});
function rhArrive(){cutscene='c6';travel=null;const m=minuteOf()%1440;
  C6.cam=[26,33];bigText('RIMEHOLLOW','#ffe0a0','');const end=()=>{flags.rimeSeen=1;cutscene=null;C6.cam=null;fov();hud();questTick();renderQuestHud();autoSave();tockTip('They keep just outside his lantern. That sled is polished.',7)};
  later(1.4,()=>{if(!c6On('rimehollow')){cutscene=null;return}C6.cam=[25.5,28];
   later(.7,()=>{sfGo('rhslip',[[22,29],[23,28],[23,26],[21,24]],2.7,()=>{const n=npcs.find(n=>n.id==='rhslip');if(n)n.gone=1});
    later(1.7,()=>story([['narr','A wolf slips past the guard on his blind side. It knows exactly how far the light will ever reach.']],end))})})}
{const f=loadMap;loadMap=function(id){// it is a day's walk through the fog, and evening when he gets there
  if(id==='rimehollow'&&state==='play'&&flags&&!flags.rimeSeen){const h=(minuteOf()%1440)/60,to=19.4;if(h>6&&h<to){clock+=Math.round((to-h)*60)*100;nextTick=Math.ceil(clock/100)*100+100;for(const p of party)p.nt=clock}}return f.apply(this,arguments)}}

// ---------- the sled ----------
Object.assign(GEAR,{polsled:{n:'Polished Sled',slot:'charm',ic:'🛷',mod:{def:1,move:-8},price:0,d:'+1 defense on your back, and every step costs a little less time. It was doing a job.'}});
function rhSled(v){const p=props.find(p=>p.kind==='rhsled');if(p)rwLook(p,v)}
function rhTurn(){flags.sled='on';rhSled(1);const s=RIM.sled;lamps.push({x:TX(s[0])+30,y:FY(s[1])-16,k:'w',tx:s[0],ty:s[1],r:5});RIM.t=0;flash('#ffeab0',.35);shake(2);c6Snd.latch();tone(660,.9,'sine',.05,990);tone(1320,.7,'sine',.03,0,.08);
  for(const m of mons)if(m.k==='rwolf'&&!m.dead&&rhLit(m.x,m.y)){m.stun=Math.max(m.stun,2);m.tele=null;later(.25,()=>ftext(wx(m),wy(m)-24,'DAZZLED','#ffe9a0',1.1))}
  if(!flags.rimeWon)later(.7,rhPack);return'The light goes down the road.'}
// a turn taken back turns the sled back too, and the light with it
MAPS.rimehollow.sync=()=>{const on=rhTurned(),[x,y]=RIM.sled,L=lamps.some(l=>l.tx===x&&l.ty===y);if(flags.sled==='taken')return;rhSled(on?1:0);if(L&&!on)lamps=lamps.filter(l=>!(l.tx===x&&l.ty===y));RIM.two=RIM.was||0};
{const f=snap;snap=function(){f();RIM.was=RIM.two}}
function rhPack(){if(RIM.two||flags.rimeWon||!c6On('rimehollow'))return;RIM.two=1;const L=[];for(const[x,y]of[[34,14],[32,17],[35,16]]){const m=rhWolf(x,y,'rh1',{any:rhTurned()});if(!m)continue;m.awake=true;m.nt=clock+110;if(rhTurned()){m.stun=2;later(.4,()=>ftext(wx(m),wy(m)-24,'DAZZLED','#ffe9a0',1.1))}m.rx=m.x+2.4;m.ry=m.y-1.2;L.push(m)}
  SFX.warn();if(!combat)startCombat();tockTip('Three more, by the woodpile. They were waiting where the light stops.',6)}
C6.fr.push(dt=>{if(!c6On('rimehollow'))return;
  if(!flags.rimeWon&&flags.rimeSeen&&!RIM.two&&!mons.some(m=>m.k==='rwolf'&&!m.dead))rhPack();
  // until they have noticed him they walk up and down the edge of the light
  if(!combat&&!cutscene){RIM.t-=dt;if(RIM.t<=0){RIM.t=1.1;const L=mons.filter(m=>m.k==='rwolf'&&!m.awake&&!m.dead),m=L[(T*7|0)%Math.max(1,L.length)];if(m){const o=D4.map(([a,b])=>[m.x+a,m.y+b]).filter(([x,y])=>inb(x,y)&&mFree(m,x,y)&&Math.abs(Math.hypot(x-RIM.guard[0],y-RIM.guard[1])-6)<1.7&&y<27);if(o.length){const q=o[(fr()*o.length)|0];turnTo(m,q[0]-m.x,q[1]-m.y);m.lx+=0;m.x=q[0];m.y=q[1]}}}}
  rhYardTick()});
// the light on the snow: it has an edge, and the edge is the point
const rhFl=()=>.94+.06*Math.sin(T*7.3)*Math.sin(T*3.1);
C6.gr.push(()=>{if(!cur||cur.id!=='rimehollow')return;const dk=1.1-dayLight()*.72,fl=rhFl(),[gx,gy]=RIM.guard,A=TX(gx),B=TY(gy)+2,rx=(RIM.R-.1)*TW;ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.save();ctx.translate(A,B);ctx.scale(1,TH/TW);let G=ctx.createRadialGradient(0,0,4,0,0,rx);G.addColorStop(0,'rgba(255,168,60,'+(.85*dk*fl)+')');G.addColorStop(.6,'rgba(236,132,40,'+(.55*dk*fl)+')');G.addColorStop(1,'rgba(200,100,30,'+(.34*dk*fl)+')');ctx.fillStyle=G;ctx.beginPath();ctx.arc(0,0,rx,0,6.2832);ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(255,190,110,'+(.55*dk)+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(A,B,rx,rx*TH/TW,0,0,6.2832);ctx.stroke();
  if(rhTurned()){const[a,b]=RIM.sled,[c,d]=RIM.wood,L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L,E=(t,s)=>{const h=s*(.7+t*.13);return[TX(a+ux*t-uy*h),TY(b+uy*t+ux*h)]};G=ctx.createLinearGradient(TX(a),TY(b),TX(c),TY(d));G.addColorStop(0,'rgba(255,186,84,'+(.9*dk*fl)+')');G.addColorStop(1,'rgba(224,130,50,'+(.42*dk*fl)+')');
    ctx.beginPath();[E(.3,-1),E(L+1.6,-1),E(L+2.2,-.4),E(L+2.2,.4),E(L+1.6,1),E(.3,1)].forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=G;ctx.fill();ctx.strokeStyle='rgba(255,200,130,'+(.5*dk)+')';ctx.stroke()}
  ctx.restore()});
C6.ov.unshift(()=>{if(!cur||cur.id!=='rimehollow'||state==='title')return;const dk=1.15-dayLight()*.75,fl=rhFl(),[a,b]=RIM.sled;ctx.save();ctx.globalCompositeOperation='lighter';
  if(rhTurned()){const s=w2s(TX(RIM.guard[0])-12,FY(RIM.guard[1])-22),e=w2s(TX(a)+4,FY(b)-14),l=ctx.createLinearGradient(s[0],s[1],e[0],e[1]);l.addColorStop(0,'rgba(255,190,90,0)');l.addColorStop(1,'rgba(255,210,130,'+(.42*dk*fl)+')');ctx.fillStyle=l;const k=SC*5;ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(e[0],e[1]-k*2);ctx.lineTo(e[0],e[1]+k*2);ctx.fill();const g=ctx.createRadialGradient(e[0],e[1],0,e[0],e[1],k*5);g.addColorStop(0,'rgba(255,226,160,'+(.6*dk*fl)+')');g.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=g;ctx.fillRect(e[0]-k*5,e[1]-k*5,k*10,k*10)}
  else if(flags.sled!=='taken'&&Math.sin(T*1.7)>.55){const s=w2s(TX(a)+8,FY(b)-9),k=SC*(1+3*(Math.sin(T*1.7)-.55));ctx.fillStyle='rgba(255,246,210,.9)';ctx.fillRect(s[0]-k*2,s[1]-SC*.4,k*4,SC*.8);ctx.fillRect(s[0]-SC*.4,s[1]-k*2,SC*.8,k*4)}
  ctx.restore()});
Object.assign(FL,{rhsled:{n:'A Polished Sled',get d(){return()=>rhTurned()?'It throws the lantern down the road as far as the woodpile.':'A polished sled. You can see the lantern in it.'},acts:[
  {n:'Turn it to the guard',r:'one action',renew:1,cond:()=>!rhTurned(),no:'It is already turned.',f:rhTurn},
  {n:'Leave it where it is',r:'safe',renew:1,cond:()=>rhTurned()&&flags.rimeWon,no:'Not while they are still here.',f:()=>{flags.sled='left';later(.2,()=>tockSay('It\'ll still be shining when we come back this way.'));toast('THE ROAD BY THE GATE','It stays lit.','gold',4.5);autoSave();return'Left.'}},
  {n:'Take it',r:'yours',renew:1,cond:()=>flags.rimeWon,no:'Not while they are still here.',f:o=>{const was=rhTurned();flags.sled='taken';flags.rimeT=clock;inv.gear.push('polsled');props=props.filter(p=>p.kind!=='rhsled');map[RIM.sled[1]][RIM.sled[0]]=0;if(was)lamps=lamps.filter(l=>!(l.tx===RIM.sled[0]&&l.ty===RIM.sled[1]));toast('TAKEN','Polished Sled','gold',4.5);later(.2,()=>tockSay('It was doing a job there.'));autoSave();return'Taken.'}}]},
 rhsign:{n:'A Signpost',d:()=>'SCHOOL, left. MAIL RAIL, right. Under it somebody has added: IF LOST, RING.',acts:[]},
 rhwood:{n:'A Woodpile',d:()=>'Split pine, stacked for one winter.',acts:[]},
 rhleaf:{n:'An Open Door',d:()=>'Snow has built up against the outer face of it.',acts:[]},
 rhcart:{n:'A Cart',d:()=>'Half packed. Somebody meant to come back for the other half.',acts:[]},
 rhframe:{n:'In The Water',d:o=>!flags.yard?'...':(o.m3o&&o.m3o.v>=3)?'Willow strips and wool, coming apart.':'A winter frame. Willow strips and old wool, the size of a child.',acts:[]}});

// ---------- the schoolyard ----------
{const f=heroImgBase;heroImgBase=function(h){const im=f.apply(this,arguments);return h&&h.deep?cutLegs(im,h.deep):im}}
let rhWet=0;
function rhYardTick(){if(P.deep&&(rhWet-=1/60)<0){rhWet=.5;ring(wx(P),wy(P)+4,'#bfe4f4',16,1.2)}
  if(!flags.yard&&flags.rimeWon&&!combat&&!dlg&&!cutscene&&fadeT<=0&&P.y<17&&P.x<26)rhYard()}
const rhSplash=(x,y)=>{burst(TX(x),TY(y),'#cfeefa',26,120,170,2,.7);ring(TX(x),TY(y),'#cfeefa',26,2);noiseF(.5,.22,'bandpass',900,.8);noise(.2,.1,300)};
const rhWhale=(R,t,g)=>{for(let y=0;y<108;y++)R(0,y,144,1,b3C('#2c4258',1.1-y/200));for(let i=0;i<9;i++){const x=(i*37+t*5)%190-30,y=8+i*11;R(x,y,20+i%3*8,1,'#5c7c98');R(x+6,y+1,12,1,'#46627e')}
  // two wet hands under it, a wool collar unpicked along one edge, and what was sewn inside
  c6Limb(g,[[4,104],[34,84],[60,76]],26,C6SKIN);c6Limb(g,[[140,104],[112,84],[86,76]],26,C6SKIN);for(let i=0;i<4;i++){c6Limb(g,[[34,90-i*6],[52,82-i*7],[66,78-i*8]],8.5,C6SKIN);c6Limb(g,[[110,90-i*6],[94,82-i*7],[80,78-i*8]],8.5,C6SKIN)}
  c6Limb(g,[[14,52],[46,64],[72,66],[100,64],[130,50]],27,['#2c222c','#6e5c6c','#8a7888','#a896a4']);for(let i=0;i<150;i++){const x=16+((i*53)%112),y=42+((i*31)%36);if(g.getImageData(x,y,1,1).data[2]>90&&g.getImageData(x,y,1,1).data[2]<175)R(x,y,2,1,i%2?'rgba(60,46,58,.5)':'rgba(190,176,188,.35)')}
  g.fillStyle='#2a1f2a';g.beginPath();g.ellipse(72,58,37,13,0,0,6.3);g.fill();g.strokeStyle='#e8dcc0';g.lineWidth=1;for(let i=0;i<11;i++){g.beginPath();g.moveTo(38+i*6.6,69+Math.sin(i)*2);g.lineTo(41+i*6.6,73+Math.cos(i)*2);g.stroke()}
  // the whale: pressed tin, two halves, a seam
  const T0='#2a323c',T1='#8494a4',T2='#a8b8c6',T3='#dce8f2';g.fillStyle=T0;g.beginPath();g.moveTo(41,58);g.bezierCurveTo(42,42,64,40,80,46);g.quadraticCurveTo(92,52,99,50);g.bezierCurveTo(98,42,103,38,108,38);g.quadraticCurveTo(107,46,104,51);g.quadraticCurveTo(109,56,110,62);g.quadraticCurveTo(101,61,98,56);g.bezierCurveTo(88,66,70,71,56,69);g.quadraticCurveTo(43,67,41,58);g.fill();
  g.save();g.translate(1,1);g.scale(.985,.975);g.fillStyle=T1;g.beginPath();g.moveTo(43,58);g.bezierCurveTo(44,44,65,42,80,48);g.quadraticCurveTo(92,54,100,51);g.bezierCurveTo(99,44,103,41,107,40);g.quadraticCurveTo(106,46,103,52);g.quadraticCurveTo(107,56,108,60);g.quadraticCurveTo(102,60,98,55);g.bezierCurveTo(88,64,70,68,57,67);g.quadraticCurveTo(45,66,43,58);g.fill();g.fillStyle=T2;g.beginPath();g.moveTo(45,55);g.bezierCurveTo(48,45,65,44,80,50);g.quadraticCurveTo(90,55,97,53);g.quadraticCurveTo(80,60,45,57);g.fill();g.strokeStyle=T3;g.lineWidth=1.3;g.beginPath();g.moveTo(50,49);g.quadraticCurveTo(62,43,78,48.5);g.stroke();g.strokeStyle='#5c6a78';g.lineWidth=.8;g.beginPath();g.moveTo(44,60);g.quadraticCurveTo(70,64,98,55);g.stroke();for(let i=0;i<4;i++){g.beginPath();g.moveTo(48+i*4,63);g.lineTo(52+i*4,66);g.stroke()}g.fillStyle='#1a2028';g.beginPath();g.arc(53,54,1.7,0,6.3);g.fill();R(52,53,1,1,'#fff');g.fillStyle=T0;g.beginPath();g.moveTo(66,60);g.quadraticCurveTo(70,70,78,71);g.quadraticCurveTo(78,64,73,59);g.fill();g.fillStyle=T2;g.beginPath();g.moveTo(67,60);g.quadraticCurveTo(71,68,76,69);g.quadraticCurveTo(76,64,72,60);g.fill();for(const[x,y]of[[84,56],[60,61],[90,53]])R(x,y,2,1,'#a06a44');g.restore();
  const s=(Math.sin(t*1.3)+1)/2;R(58+s*22,47+s*2,3,1,'#ffffff');for(let i=0;i<4;i++){const y=(t*24+i*27)%44;R(30+i*28,70+y,1,3,'#b8dcf0')}};
function rhYard(){cutscene='c6';travel=null;C6.cam=[16,12.6];const F=RIM.frames,fr0=props.filter(p=>p.kind==='rhframe'),V=(i,v)=>{const p=fr0[i];if(p)rwLook(p,v)};tone(110,3,'sine',.07,82);
  const rush=()=>{sfGo('hero',[[20,12]],7.5,()=>{P.deep=17;rhSplash(20,12);shake(4);sfGo('hero',[[17,12]],3.4,()=>{P.x=17;P.y=12;turnTo(P,-1,0);story([
     ['narr','You are waist-deep before anyone can stop you.'],
     ['narr','The first one comes apart in your arms. Willow strips. Old wool. A little tin whale sewn inside a collar.',()=>{swing(P,-1,0,4);V(1,4);rhSplash(16,11.6);c6Show(rhWhale,{w:144,h:108,s:3,top:'12%'})}]],
     ()=>{c6Hide();const go=()=>{const t={start:'a',a:{who:'narr',t:'',mute:1,o:[['Turn the next one over','b']]},b:{who:'narr',t:'Willow and wool. Nobody is in it.',do:()=>{turnTo(P,0,1);swing(P,0,1,4);rhSplash(17,13);V(2,5);flags.framesSeen=3;V(0,3)}}};t.a.t='There are five more.';openDlg({id:'narr',name:'',talk:()=>t},null,()=>story([['tock','Come out of the water. There\'s a stove.']],()=>{
        sfGo('hero',[[20,12],[21,12]],3.2,()=>{P.deep=0;P.x=21;P.y=12;rhSplash(20,12);sfGo('hero',[[21,11]],4,()=>{P.x=21;P.y=11;flags.yard=1;cutscene=null;C6.cam=null;fov();hud();autoSave()})})}))};go()})})})};
  later(1.3,()=>{if(!c6On('rimehollow')){cutscene=null;return}story([['narr','You see the children first. Half a dozen little bodies drifting face down in the flooded schoolyard.',()=>{C6.cam=[15.5,12.2]}],['tock','Wait.']],rush)})}
