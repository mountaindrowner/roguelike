// ================= C06, the school with seven windows: the classroom, the drying room, a letter home =================
// Six children learned to get out of seven windows. The seventh row of feet is hers: she came back for the register, stopped to shut
// the last window, and is still reaching for the catch. He dries her book and puts felt in the crack.
// flags.felt, flags.dried · flags.rimeNight: he has slept here · flags.letter: he wrote to Nell · flags.sockIn: her answer is in the
// return drawer at the sorting house · flags.sock: he has it.
const SCH={win:[0,1,2,3,4,5,6].map(i=>7.4+1.72*i),names:['Brin','Juna','Marit','Odo','Sannet','Teal']};
const schAt=(k,c,y,o)=>rtPut(k,Math.floor(c),y,Object.assign({dx:Math.round((c-Math.floor(c)-.5)*24)},o||{}));
{const t0=p3Textures;p3Textures=function(){t0();
 b3Tex('sch_board',b3Paint(152,76,931,({g,F,P,R})=>{F(0,0,152,76,'#5a3c22');F(0,0,152,2,'#94683e');F(4,4,144,66,'#22362e');for(let i=0;i<500;i++)P(4+((R()*144)|0),4+((R()*66)|0),R()<.5?'#263c34':'#1e3029');for(let i=0;i<6;i++){g.fillStyle='rgba(220,232,224,.05)';g.fillRect(8+R()*80,8+R()*50,40+R()*30,6)}F(4,70,144,4,'#7a5232');F(30,70,12,2,'#f0ece0');F(52,70,7,2,'#e8b0a0');
   g.fillStyle='#e8eee6';g.font='11px "Comic Sans MS","Segoe Print",cursive';g.textBaseline='top';SCH.names.forEach((n,i)=>g.fillText(n,10+(i%2)*2,7+i*10.2));
   // the drawing: her, holding hands with a very tall man in a hat; and, in another hand, a much shorter man in a much better hat
   const L=(c,w,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()},O=(c,x,y,r)=>{g.strokeStyle=c;g.lineWidth=1.3;g.beginPath();g.arc(x,y,r,0,6.3);g.stroke()},w='#f0f2ea',b='#f0c8a0';
   O(w,76,34,4);L(w,1.3,[[76,38],[76,50],[70,62],[82,62],[76,50]]);L(w,1.3,[[76,43],[67,48]]);L(w,1.3,[[76,43],[88,44]]);L(w,1,[[72,31],[71,37]]);L(w,1,[[80,31],[81,37]]);P(75,33,w);P(77,33,w);L(w,1,[[74,36],[76,37],[78,36]]);
   O(w,100,19,4);L(w,1.4,[[100,23],[100,45],[96,64]]);L(w,1.4,[[100,45],[104,64]]);L(w,1.3,[[100,30],[88,44]]);L(w,1.3,[[100,30],[110,40]]);L(w,1.6,[[94,14],[106,14]]);L(w,1.4,[[97,14],[97,8],[103,8],[103,14]]);
   O(b,126,45,3.6);L(b,1.4,[[126,49],[126,58],[123,65]]);L(b,1.4,[[126,58],[129,65]]);L(b,1.2,[[118,53],[126,52],[134,50]]);L(b,2,[[116,40],[136,40]]);L(b,1.4,[[120,40],[119,30],[133,30],[132,40]]);L('#e88878',1.6,[[120,37],[132,37]]);L('#e8d070',1.4,[[131,30],[138,20],[134,22]]);L(b,1,[[121,33],[131,33]])}));
 b3Tex('sch_card',b3Paint(40,26,932,({g,F})=>{F(0,0,40,26,'#8a7a56');F(1,1,38,24,'#efe6cc');g.fillStyle='#3a2c1c';g.font='bold 6px Georgia,serif';g.textAlign='center';g.textBaseline='top';g.fillText('A ROOM',20,3);g.fillText('TO SPEND',20,10);g.fillText('THE NIGHT',20,17)}));
 b3Tex('sch_note',b3Paint(24,30,933,({F})=>{F(0,0,24,30,'#a8946a');F(1,1,22,28,'#f2ead2');for(let y=5;y<26;y+=3)F(4,y,y%2?15:12,1,'#6a5a44');F(10,0,4,3,'#c8443a')}));
 b3Tex('sch_page',b3Paint(24,16,934,({F})=>{F(0,0,24,16,'#efe7d0');F(11,0,2,16,'#c8bc9c');for(const x of[2,14])for(let y=2;y<14;y+=2)F(x,y,8-((y*3)%4),1,'#7a6a52')}));
 b3Tex('sch_pegs',b3Paint(120,8,935,({g,F})=>{F(0,0,120,8,'#7a5232');F(0,0,120,1,'#a87a4c');g.fillStyle='#f0e4c4';g.font='bold 7px monospace';g.textBaseline='top';for(let i=0;i<8;i++)g.fillText(String(i+1),5+i*15,1)}));
 }}
const schPen=()=>flags.letter;
ktMore({
 schboard:{n:'The blackboard',g:'The north',big:1,f(M,{x,z}){const b=z-21;p3Q(M,'sch_board',[x-38,27,b+1.6],[x+38,27,b+1.6],[x+38,66,b+1.6],[x-38,66,b+1.6],{ref:[x,40,b-9],sh:1.25,ol:false});kbx(M,'woodL',x,b+3.4,78,4,25.4,27.4)}},
 schdoor:{n:'The drying room door',g:'The north',big:1,f(M,{x,z}){const b=z-21;for(const s of[-1,1])kbx(M,'wood',x+s*14.4,b+2,3,4,0,49);kbx(M,'wood',x,b+2,32,4,47,50.4);p3Q(M,'rh_leaf',[x-13,1,b+2],[x+13,1,b+2],[x+13,47,b+2],[x-13,47,b+2],{ref:[x,20,b-9]});p3Q(M,'sch_card',[x-7.6,27,b+2.7],[x+7.6,27,b+2.7],[x+7.6,37,b+2.7],[x-7.6,37,b+2.7],{ref:[x,30,b-9],ol:false,sh:1.3})}},
 // a child's desk, its stool pushed under. v 1: boot marks on the lid
 schdesk:{n:'A school desk',g:'The north',vs:2,f(M,{x,z,v}){const c=z-8;for(const a of[-1,1])for(const b of[-1,1])kbx(M,'wood',x+a*9,c+b*5,2,2,0,14);b3Q(M,'woodL',[x-11,14,c+7],[x+11,14,c+7],[x+11,17,c-6],[x-11,17,c-6],22,13,{ref:[x,0,c],sh:1.15});kbx(M,'wood',x,c+6.6,22,1.2,10,14);kbx(M,'c6_brass',x+7,c-5,2.4,2.4,17,18.4);kbx(M,'wood',x,c+12,9,7,7,8.6);for(const a of[-1,1])kbx(M,'wood',x+a*3.4,c+12,1.6,5,0,7);
   if(v)for(const[a,q]of[[-5,2],[3,-1],[-1,3.4]]){kbx(M,'soot',x+a,c+q,3.6,2.6,15.2,16.4);kbx(M,'soot',x+a,c+q+3,2.6,1.6,14.6,15.6)}}},
 // hers. v: 1 the book is dry · 2 no new snow
 schhers:{n:'The teacher\'s desk',g:'The north',big:1,vs:4,f(M,{x,z,v}){const c=z-10;for(const a of[-1,1])kbx(M,'wood',x+a*15,c,7,12,0,16);kbx(M,'woodL',x,c,42,16,16,18.4);kbx(M,'wood',x,c-5,30,1.6,4,16);kbx(M,'soot',x-3,c+1,18,11,18.4,18.9);
   if(v&1){p3Q(M,'sch_page',[x-11,19.4,c+6],[x+4,19.4,c+6],[x+4,20.6,c-4],[x-11,20.6,c-4],{ref:[x,0,c],sh:1.35})}else{kbx(M,'p_cloth',x-4,c+1,13,9,18.9,21.6);if(!(v&2))kbx(M,'c6_snow',x-4,c+1,12,8,21.6,23)}
   p3Drum(M,'c6_brass','c6_brass',x+9,c-3,2,2.6,18.4,22);kbx(M,'c6_cream',x+9.6,c-3,.8,.8,22,30);kbx(M,'rh_woolr',x+15,c+2,5,5,18.4,22.4);
   if(!(v&2)){c6Dome(M,'c6_snow',x-13,c+4,9,5,3.4);M.vx=M.vx||undefined;kbx(M,'c6_snow',x+3,c-6,22,4,18.4,20)}}},
 // the last evacuation book, on its stand by the way out
 schbook:{n:'The evacuation book',g:'The north',f(M,{x,z}){const c=z-8;kbx(M,'wood',x,c,10,8,0,2);p3Post(M,'wood',x,c,2.6,2,24);b3Q(M,'woodL',[x-9,24,c+6],[x+9,24,c+6],[x+9,31,c-4],[x-9,31,c-4],18,12,{ref:[x,10,c-4]});p3Q(M,'sch_page',[x-8,25.4,c+5],[x+8,25.4,c+5],[x+8,31,c-3.4],[x-8,31,c-3.4],{ref:[x,10,c-6],sh:1.3,ol:false});kbx(M,'c6_yel',x+3,c+6.4,1.2,.8,17,25)}},
 // the seventh window. v 0: a hand's width open, snow coming in · 1: a strip of felt in the crack
 schwin:{n:'The seventh window',g:'The north',big:1,vs:2,f(M,{x,z,v}){const b=z-21;if(v){kbx(M,'rh_woolr',x,b+2.6,21,2.4,37.4,39.4);kbx(M,'rh_woolr',x+9.6,b+2.6,2,2.2,39,50);return}
   p3Q(M,'rm_win',[x-9,38,b+3],[x+9,38,b+13],[x+9,63,b+13],[x-9,63,b+3],{ref:[x-14,50,b+30],sh:1.4});for(const h of[37,62])p3Beam(M,'woodL',[x-9,h,b+3],[x+9,h,b+13],2);p3Beam(M,'woodL',[x+9,37,b+13],[x+9,63,b+13],1.8);kbx(M,'c6_brass',x+8,b+13.6,2,2,49,53);
   kbx(M,'c6_snow',x,b+5,22,5,37.6,40);c6Dome(M,'c6_snow',x+2,b+14,20,10,7);c6Dome(M,'c6_snow',x+22,b+18,13,7,4)}},
 // a line of chalk feet, from a desk to a window: only here so they can be read. v 1: the last row, and what is written by it
 schfeet:{n:'Chalk footprints',g:'The north',flat:1,vs:2,f(M,{x,z,v}){const c=z-10;for(let i=0;i<2;i++)kbx(M,'c6_cream',x+(i?3:-3),c+i*6-3,v?3.6:2.4,v?5:3.6,0,.2,{sh:1.2})}},
 schpegs:{n:'Numbered pegs',g:'The north',big:1,f(M,{x,z}){const b=z-21;p3Q(M,'sch_pegs',[x-60,54,b+1.6],[x+60,54,b+1.6],[x+60,59,b+1.6],[x-60,59,b+1.6],{ref:[x,50,b-9],sh:1.2});kbx(M,'wood',x-15,b+1.4,90,1.6,38,40.4);const T=[null,'rh_woolb',null,'c6_yel',null,'rh_woolr',null,'p_cloth'];for(let i=0;i<8;i++){const X=x-52+i*15;kbx(M,'c6_brass',X,b+3.4,1.6,3.4,52,53.6);if(i<6)kbx(M,'c6_brass',X,b+3.4,1.4,3,36.6,38);if(T[i]){kbx(M,T[i],X,b+4.6,8,3.6,i>5?26:36,52);if(i===3)kbx(M,'c6_cream',X,b+4.8,8.6,4,36,38)}}
   for(const i of[0,2,5])kbx(M,'c6_yel',x-52+i*15,b+4.4,3,2.4,31,36.6)}},
 schboots:{n:'The boot shelf',g:'The north',big:1,f(M,{x,z}){const c=z-12;kbx(M,'woodL',x,c,62,11,7,9);kbx(M,'woodL',x,c,62,11,19,21);for(const s of[-1,0,1])kbx(M,'wood',x+s*29,c,2.4,11,0,22);const B=(X,h,s,t)=>{for(const q of[0,4.4*s]){kbx(M,t,X+q,c-1,3.4*s,4*s,h,h+8*s);kbx(M,t,X+q,c+2.6*s,3.4*s,5*s,h,h+3*s)}};B(x-25,9,1,'p_bark');B(x-13,9,.95,'soot');B(x+4,9,.9,'p_bark');B(x-24,21,.8,'rh_woolr');B(x-8,21,.72,'p_bark');B(x+8,21,.66,'soot');B(x+21,21,.5,'p_bark');kbx(M,'p_paper',x+21,c-1,1.4,1.4,24.6,27);kbx(M,'p_paper',x+23.2,c-1,1.4,1.4,24.6,26.4)}},
 schnote:{n:'A notice',g:'The north',f(M,{x,z}){const b=z-21;p3Q(M,'sch_note',[x-7,36,b+1.4],[x+7,36,b+1.4],[x+7,54,b+1.4],[x-7,54,b+1.4],{ref:[x,45,b-9],sh:1.3,ol:false})}},
 // the table where he writes. v 1: the page and the pen
 schtable:{n:'A table by the stove',g:'The north',big:1,vs:2,f(M,{x,z,v}){const c=z-8;for(const a of[-1,1])for(const b of[-1,1])kbx(M,'wood',x+a*14,c+b*6,2.4,2.4,0,14);kbx(M,'woodL',x,c,33,16,14,16.4);kbx(M,'p_iron',x+11,c-3,4,4,16.4,17.4);kcandle(M,x+11,c-3,17.4);p3Drum(M,'c6_cop','soot',x-11,c-3,2.6,3,16.4,21);kbx(M,'c6_brass',x+4,c-4,3,3,16.4,18.6);if(v){kbx(M,'c6_cream',x-2,c+3,9,7,16.4,16.8,{sh:1.3});p3Beam(M,'k_marble',[x+3,17,c+3],[x+7,22,c],.7)}
   kbx(M,'wood',x-2,c+14,10,8,8,9.8);for(const a of[-1,1])kbx(M,'wood',x-2+a*3.6,c+14,1.8,6,0,8)}},
 schkind:{n:'Kindling',g:'The north',f(M,{x,z}){const c=z-7;for(const s of[-1,1]){kbx(M,'planks',x+s*8,c,1.4,10,0,8);kbx(M,'planks',x,c+s*5,17,1.4,0,8)}for(let i=0;i<9;i++)p3Beam(M,'p_bark',[x-7+i*1.7,4+i%3*2,c-3],[x-5+i*1.5,7+i%2*3,c+4],1.5)}}});

// ---------- the classroom ----------
const schHers=()=>(flags.dried?1:0)|(flags.felt?2:0);
MAPS.rimeschool={id:'rimeschool',name:'The School',sub:'Seven windows',bio:'inside',indoor:1,tier:2,key:5,wisps:0,
 rows:["#####################","#####################","#D................###","#..................##","#.................hH#","#...................#","##.................##","###...............###","####b............####","######...dd....######","#######......########"],
 legend:{D:{exit:{to:'rimedry',at:'start',label:'The drying room'},prop:Object.assign(ktProp('schdoor',{solid:0,big:1}).prop,{kind:'schdoor'})},h:{m:5},H:{m:5},b:ktProp('schbook'),d:exitTo('rimehollow','school')},
 spawns:{start:[9,7],dry:[1,3]},firstVisit(){},
 onLoad(){const o={big:1};rtPut('schboard',4,2,{dx:12,fy:1.2});SCH.win.slice(0,6).forEach((c,i)=>{const p=schAt('schdesk',c,6,{v:i===4?1:0});map[6][Math.floor(c)]=5});schAt('schwin',SCH.win[6],2,{v:flags.felt?1:0,fy:1.3});rtPut('schhers',18,4,{v:schHers(),dx:12});
   schAt('schfeet',SCH.win[0],5,{fy:4});schAt('schfeet',SCH.win[3],5,{fy:4});schAt('schfeet',SCH.win[6],6,{v:1,fy:5,as:'schfire'});
   c6Cold('rimeschool',[[3,2,46,20,70,[.5,.7,1.1]],[9,2,46,20,80,[.55,.75,1.2]],[13,2,46,20,80,[.55,.75,1.2]],[18,2,44,16,70,[.7,.9,1.4]]]);
   if(state==='title')return;later(.9,()=>{if(!c6On('rimeschool')||dlg||cutscene)return;if(!flags.schoolSeen){flags.schoolSeen=1;tockSay('Six names. Seven rows of feet.')}else if(flags.rimeNight&&flags.felt&&!flags.feltMorn){flags.feltMorn=1;story([['narr','In the morning there is no new snow on her desk.']])}})}};
// wide where the desks are and narrow at the door, as a hall for listening in should be; the blackboard is up a step
RMSET.rimeschool={H:86,rail:24,low:'rm_panel',up:'plaster',post:[1,3.05,6.6,20],beams:1,floor:'board',win:SCH.win.map(c=>[c,2]),lamps:[],cut:[[18,2],[19,3],[1,6],[2,7],[3,8],[5,9],[19,6],[18,7],[17,8],[15,9]],lv:["","","..222222","..222222"]};
INDOOR.rimeschool={windows:SCH.win.map(c=>[Math.floor(c),2]),lanes:[[9.5,9,9.5,4],[1.5,3,19,3.4]]};
MAPS.rimedry={id:'rimedry',name:'The Drying Room',sub:'A room to spend the night',bio:'inside',indoor:1,tier:2,key:5,wisps:0,
 rows:["################","################","#kS.n..p...%B%##","#.............##","#...........r..#","#b.....T.......#","#####..........#","#######.......##","########.dd..###","########.....###"],
 legend:{'%':{m:5},k:ktProp('schkind'),S:ktProp('stove',{big:1,lamp:'f',lh:8,r:5,as:'schstove'}),n:ktProp('schnote',{solid:0}),p:ktProp('schpegs',{big:1,solid:0}),B:ktProp('schboots',{big:1}),b:ktProp('bed',{as:'schbed'}),T:ktProp('schtable',{big:1,lamp:'w',lh:20,r:3}),r:ktProp('rackdry',{as:'schrack'}),d:exitTo('rimeschool','dry')},
 spawns:{start:[9,7],desk:[7,6]},firstVisit(){},onLoad(){}};
// the bed has the warm corner, up a step; the rest slants down to the door
RMSET.rimedry={H:80,rail:24,low:'rm_panel',up:'plaster',post:[1,4.1,5.2,10.3],beams:1,floor:'board',win:[[[14,3,'ne']]],lamps:[],cut:[[14,3],[4,6],[6,7],[14,7],[7,8],[13,8]],lv:["","","","","222","222"]};
INDOOR.rimedry={rugs:[[5,4,4,2,'#3c5478','#e8c860']],windows:[],lanes:[[6.5,8,6.5,5.4],[2,3.4,12,3.4]]};
for(const id of['rimeschool','rimedry']){C3MAPS.add(id);TONE[id]=.7;OST_PLACE[id]='night'}C6COLD.add('rimeschool');
Object.assign(PX_NPC,{schteach:'rteacher'});
NPCS.push({id:'schteach',name:'The schoolmistress',map:'rimeschool',x:17,y:3,still:1,nolane:1,face:1,spr:()=>S.gob[2],talk:()=>({start:'a',a:{who:'narr',mute:1,t:'Stone, on her toes. The class register is under her other arm.'}})});
// the chalk: a row of feet from each desk to its window, and a grown woman's at the end
{const f=rmFloor;rmFloor=function(g){f(g);if(cur.id!=='rimeschool')return;const R=rng(733);
  SCH.win.forEach((c,i)=>{const X=c*24,big=i===6,y1=big?100:72,n=big?7:5;for(let k=0;k<n;k++){const y=y1-k*(big?9:8)-(big?0:2),x=X+(k%2?1:-1)*(big?4:3)+(R()-.5)*1.6;g.fillStyle='rgba(240,238,226,'+(.6+R()*.3)+')';if(big){g.fillRect(x-2,y-3,4,4);g.fillRect(x-1.5,y+2,3,1.6)}else{g.fillRect(x-1.4,y-2,3,2.6);g.fillRect(x-1,y+1.4,2,1.2)}}});
  g.save();g.fillStyle='rgba(240,238,226,.85)';g.font='bold 7px monospace';g.textBaseline='top';['IN A FIRE','YOU MAY STAND','ON THE DESKS'].forEach((t,i)=>g.fillText(t,SCH.win[6]*24-66+(i?0:6),84+i*7));g.restore();
  if(!flags.felt)for(let i=0;i<90;i++){const a=R()*3.1,r=R()*R()*70;g.fillStyle=R()<.6?'rgba(236,243,250,.8)':'rgba(206,220,236,.7)';g.beginPath();g.ellipse(SCH.win[6]*24+14+Math.cos(a)*r*1.2,30+Math.sin(a)*r*.55,2+R()*5,1+R()*2,0,0,6.3);g.fill()}}}
// the seventh window, until there is felt in it
let schT=0;C6.fr.push(dt=>{if(!c6On('rimeschool')||flags.felt)return;schT-=dt;if(schT<0){schT=.07;const x=SCH.win[6]*24+6,y=2*TH-26;parts.push({x:x+fr()*8,y:y+fr()*10,vx:22+fr()*26,vy:14+fr()*16,t:0,life:1.2+fr(),c:fr()<.5?'#ffffff':'#d4e4f4',s:fr()<.7?1:2,g:8})}if(fr()<dt*.35)noiseF(1.6,.035,'bandpass',620,.7)});
function schDone(){const h=props.find(p=>p.kind==='schhers');if(h)rwLook(h,schHers());autoSave();if(flags.felt&&flags.dried&&!flags.feltSaid){flags.feltSaid=1;later(.5,()=>story([['narr','You dry the book. Where she had been trying to shut the window, you fit a strip of felt into the crack.']]))}}

// ---------- the night ----------
const schLetter=(R,t,g)=>{const n=C6.m,k=n===1?Math.min(1,(C6.t-.5)/7.5):n===2?1:0,ink='#3e3454';for(let y=0;y<120;y++)R(0,y,160,1,b3C('#70492a',.86+.16*Math.sin(y*.9)*Math.sin(y*.13)));for(let i=0;i<5;i++)R(0,i*26+9,160,1,'#3e2614');
  const gl=g.createRadialGradient(24,14,4,24,14,130);gl.addColorStop(0,'rgba(255,200,110,.4)');gl.addColorStop(1,'rgba(20,8,4,.5)');g.fillStyle='rgba(20,10,4,.45)';g.fillRect(31,12,92,108);R(28,8,92,112,'#f0e8d2');for(let i=0;i<60;i++)R(28+((i*37)%91),8+((i*53)%110),1,1,'#e2d8bc');R(28,8,92,1,'#fffbea');
  // the writing goes along as he writes it: loops, not words
  const L=[40,70,78,74,66,80,72,46],T0=L.reduce((a,b)=>a+b,0);let q=k*T0,px=48,py=26;g.strokeStyle=ink;g.lineWidth=1;L.forEach((w,i)=>{if(q<=0)return;const m=Math.min(w,q);q-=w;const X=i===0?36:36,Y=22+i*11+(i?3:0);g.beginPath();for(let x=0;x<=m;x+=.7){const gap=Math.sin(x*.31+i*2.1)+Math.sin(x*.17+i)>1.25;const yy=Y+Math.sin(x*1.15)*1.7*(.6+.4*Math.sin(x*.4+i))-(Math.sin(x*.23+i*3)>.86?2.4:0);if(gap||x===0)g.moveTo(X+x,yy);else g.lineTo(X+x,yy)}g.stroke();px=X+m;py=Y});
  if(n===2){g.fillStyle='rgba(20,10,4,.4)';g.fillRect(19,42,128,66);R(16,38,128,66,'#e6d6a8');R(16,38,128,1,'#fff4cc');for(let i=0;i<50;i++)R(16+((i*41)%127),38+((i*29)%65),1,1,'#d8c692');g.strokeStyle='#c8b480';g.beginPath();g.moveTo(16,38);g.lineTo(80,60);g.lineTo(144,38);g.stroke();R(122,44,16,19,'#fbf4e0');R(123,45,14,17,'#3a6ac8');R(125,47,10,13,'#7ea4e4');R(128,50,4,6,'#e8f0ff');
    const F=['Nell','the house with the painted doors','Tumbledown'],c=Math.floor(C6.t*16);let u=c;g.fillStyle=ink;g.textBaseline='top';F.forEach((l,i)=>{g.font=(i===1?'italic 7px ':'italic bold 9px ')+'Georgia,serif';const s=l.slice(0,Math.max(0,u));u-=l.length;g.fillText(s,26+i*5,65+i*11);if(s.length){px=26+i*5+g.measureText(s).width;py=71+i*11}});c6Hand(g,c>60?126:px+1,c>60?96:py+Math.sin(t*20)*.8)}
  else if(n===0)c6Hand(g,60+Math.sin(t*.7),30);else c6Hand(g,k<1?px+1:112,k<1?py+Math.sin(t*22)*1.1:104);
  g.fillStyle=gl;g.fillRect(0,0,160,120)};
function schStay(){if(cutscene||fadeT>0)return;if(flags.rimeNight)return schSleep();cutscene='c6';travel=null;const say=n=>flags.met_nettle||1;
  sfGo('hero',[[7,6]],4,()=>{P.x=7;P.y=6;turnTo(P,0,-1);rwLook(props.find(p=>p.kind==='schtable'),1);C6.m=0;c6Show(schLetter,{w:160,h:120,s:3,top:'10%'});
   openDlg({id:'narr',name:'',talk:()=>({start:'a',a:{who:'narr',t:'Inch has never seen a person write a letter they have no intention of sending.',go:'b'},b:{who:'tock',t:'What do you put at the top if you don\'t know who it\'s for?',o:[['Usually I know that bit.','c']]},
     c:{who:'narr',t:'You look at your hand. It is the first ordinary fact about your old life you have remembered.',go:'d'},
     d:{who:'narr',t:'You write to Nell instead. You describe the school, the fox and the fact that she has given you two left socks. You leave out the part about the water.',do:()=>{C6.m=1;C6.t=0;for(let i=0;i<9;i++)noiseF(.12,.02,'bandpass',3600+i%3*500,2,.3+i*.24)},go:'e'},
     e:{who:'narr',t:'On the outside you write the only address you know by heart.',do:()=>{C6.m=2;noise(.2,.05,1800)},go:'f'},f:{who:'narr',t:'Nell, the house with the painted doors, Tumbledown.'}})},null,()=>{flags.letter=1;c6Hide();schSleep()})})}
function schSleep(){if(party.some(h=>h.down)||combat)return;cutscene='c6';noiseF(1.4,.05,'lowpass',300,.5);fadeT=1;fadeFn=()=>{const first=!flags.rimeNight,m=minuteOf()%1440,add=((7*60+12)-m+1440)%1440;clock+=add*100;nextTick=Math.ceil(clock/100)*100+100;for(const p of party){p.down=false;p.hp=p.max;p.nt=clock}flags.rimeNight=1;if(first){flags.sockIn=1;flags.sockDay=clock;qs.letter=0}cutscene=null;loadMap('rimedry','start');questTick();bigText('MORNING','#dfeeff',hhmm());autoSave()}}
QUESTS.letter={n:'A Letter Home',st:[{t:'One of the return drawers at the sorting house still opens on the well side. There may be an answer.',auto:()=>flags.sock},{t:'A pair, and a spare left.'}]};
{const f=questTick;questTick=function(){if(flags&&flags.sock&&qs.letter===0){qs.letter=1}return f.apply(this,arguments)}}

// ---------- the drawer ----------
const schSock=(R,t,g)=>{const o=C6.m;R(0,0,144,100,'#4a3014');for(let y=0;y<100;y+=2)R(0,y,144,1,'#553818');R(6,6,132,88,'#a88238');R(6,6,132,2,'#f0d080');R(6,91,132,3,'#6e5020');R(12,13,120,74,'#2c1e10');for(let i=0;i<8;i++)R(12,13+i,120,1,'rgba(0,0,0,'+(.5-i*.06)+')');
  const W=['#2a2018','#cfc2a4','#e8dec4','#f8f2e0'];
  if(!o){const sock=(k,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(42-k,17-k);g.lineTo(70+k,17-k);g.lineTo(70+k,52-k);g.quadraticCurveTo(71,57-k,80,57-k);g.lineTo(98,57-k);g.quadraticCurveTo(112+k,58-k,112+k,69);g.quadraticCurveTo(112+k,80+k,98,80+k);g.lineTo(56,80+k);g.quadraticCurveTo(41-k,79+k,41-k,64);g.quadraticCurveTo(44-k,56,42-k,46);g.closePath();g.fill()};
    sock(1.6,W[0]);sock(0,W[1]);g.save();g.beginPath();g.rect(0,0,144,100);g.clip();g.fillStyle=W[2];g.beginPath();g.moveTo(44,17);g.lineTo(64,17);g.lineTo(63,54);g.quadraticCurveTo(66,60,80,60);g.lineTo(98,60);g.quadraticCurveTo(108,62,108,68);g.lineTo(60,72);g.quadraticCurveTo(46,72,46,60);g.closePath();g.fill();g.fillStyle=W[3];g.fillRect(48,30,3,24);g.fillRect(74,61,24,2);g.restore();
    for(const[x,y,a,b,q]of[[50,70,10.5,9.5,.5],[104,69,7.8,11.2,0]]){g.fillStyle='#b87a42';g.beginPath();g.ellipse(x,y,a,b,q,0,6.3);g.fill();g.fillStyle='#d89c60';g.beginPath();g.ellipse(x-1.5,y-2,a*.7,b*.66,q,0,6.3);g.fill();for(let i=0;i<5;i++)R(x-6+i*3,y-5+i*2.4,2,1,'#eeba80')}
    for(const[y,h]of[[22,4],[30,3],[37,3]]){R(42,y,28,h,'#3e6a9c');R(44,y,18,1,'#6e9ccc')}for(let x=43;x<70;x+=3)R(x,17,1,4,'rgba(110,90,60,.45)');R(42,16,28,1,'#fffaea');
    for(let y=26;y<78;y+=3)for(let x=44+(y%2);x<108;x+=3)if((x*7+y*3)%5<2&&g.getImageData(x,y,1,1).data[0]>150)R(x,y,1,1,'rgba(120,96,64,.4)');for(let i=0;i<34;i++){const a=(i*137)%360/57.3,r=(i*29)%17;R(48+Math.cos(a)*r*1.3,74+Math.sin(a)*r*.6,1+(i%3>1?1:0),1+(i%4>2?1:0),['#d8a452','#b87e38','#f0c878'][i%3])}}
  else{g.save();g.translate(72,50);g.rotate(-.06);const Q=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};Q(-46,-26,96,58,'rgba(0,0,0,.4)');g.fillStyle='#e6d8ac';g.beginPath();g.moveTo(-50,-30);for(let i=0;i<=12;i++)g.lineTo(-50+i*8,-30+(i%2)*2);for(let i=0;i<=7;i++)g.lineTo(46-(i%2)*2,-30+i*8);for(let i=12;i>=0;i--)g.lineTo(-50+i*8,28-(i%2)*2);g.closePath();g.fill();for(const x of[-22,4,28])Q(x,-29,1,56,'#cdbc8a');Q(-50,-2,96,1,'#cdbc8a');for(let i=0;i<14;i++)Q(-49+((i*31)%92),-28+((i*17)%54),3,1,'#f4eaca');g.fillStyle='rgba(176,130,58,.45)';g.beginPath();g.ellipse(33,17,13,11,.3,0,6.3);g.fill();g.fillStyle='rgba(150,106,42,.35)';g.beginPath();g.ellipse(36,20,8,6,.3,0,6.3);g.fill();
    g.fillStyle='#3e3454';g.textBaseline='top';g.font='italic 7px Georgia,serif';g.fillText('the house with',-38,-10);g.fillText('the painted doors',-34,0);g.font='italic bold 8px Georgia,serif';g.fillText('Tumbledown',-30,10);g.strokeStyle='#3e3454';g.lineWidth=1.1;g.beginPath();for(let x=0;x<44;x+=.7)g.lineTo(-40+x,-18+Math.sin(x*1.1)*2*(.6+.4*Math.sin(x*.4)));g.stroke();
    // his name is not known yet, and a thumb is in the way of it
    g.restore();c6Limb(g,[[4,10],[24,24],[42,31]],15,C6SKIN);g.fillStyle='#f6d4b4';g.beginPath();g.ellipse(43,30,5,3.6,.4,0,6.3);g.fill()}};
Object.assign(FL.pstdraw,{acts:[{n:'Open your drawer',r:'safe',renew:1,f:()=>{if(!flags.sockIn||flags.sock)return flags.sock?'A few crumbs.':'Empty, and very clean.';later(.2,()=>{cutscene='c6';C6.m=0;c6Snd.latch();c6Show(schSock,{w:144,h:100,s:3,top:'12%'});const p=props.find(p=>p.kind==='pstdraw');if(p)rwLook(p,2);
   story([['narr','There is a right sock in the drawer. The heel is full of biscuit crumbs.'],['tock','Crumbs in the heel. She read it over a biscuit.'],['narr','You keep the wrapper. It is addressed to you at the same house.',()=>{C6.m=1;noise(.25,.06,2600)}]],()=>{c6Hide();cutscene=null;flags.sock=1;flags.wrapper=1;if(p)rwLook(p,0);toast('A RIGHT SOCK','From Nell. You now have a pair, and a spare left.','gold',6);later(1.2,()=>toast('KEPT','A biscuit wrapper. Your address, in Nell\'s hand.','gold',6));questTick();autoSave()})});return'It slides.'}}]});

Object.assign(FL,{schboard:{n:'The Board',d:()=>SCH.names.join('. ')+'. Beside the names a child has drawn the teacher holding hands with a very tall man in a hat. Somebody has added a much shorter man in a much better hat.',acts:[]},
 schdoor:{n:'A Door',d:()=>'A card on it: A ROOM TO SPEND THE NIGHT',acts:[]},
 schdesk:{n:'A Desk',d:o=>o.m3o&&o.m3o.v?'One desk has boot marks on the lid.':'A name is cut into the lid, very small, where she would not see.',acts:[]},
 schhers:{n:'Her Desk',d:()=>flags.felt?(flags.dried?'The book is dry. No new snow.':'No new snow. The book is still wet.'):flags.dried?'The book is dry. There is snow on the blotter.':'Snow on the blotter, and on the book.',acts:[{n:'Dry the book',r:'safe',renew:1,cond:()=>!flags.dried,no:'It is dry.',f:()=>{flags.dried=1;swing(P,1,0,3);noiseF(.4,.06,'bandpass',1800,.8);schDone();return'Page by page.'}}]},
 schbook:{n:'The Last Evacuation Book',d:()=>'Southern landing, last day. Crossed: Brin, Juna, Marit, Odo, Sannet, Teal. Schoolmistress: gone back for the class register. Landing closed.',acts:[]},
 schwin:{n:'The Seventh Window',d:()=>flags.felt?'A strip of felt in the crack. It holds.':'The catch is a hand\'s width past her fingers. Snow comes in at the crack.',acts:[{n:'Fit a strip of felt in the crack',r:'safe',renew:1,cond:()=>!flags.felt,no:'It holds.',f:o=>{flags.felt=1;swing(P,0,-1,4);rwLook(o,1);c6Snd.latch();noiseF(.3,.07,'bandpass',900,.8);schDone();return'The draught stops.'}}]},
 schfeet:{n:'Chalk Footprints',d:()=>'Seven rows. Six in small feet. The seventh is a bigger shoe.',acts:[]},
 schfire:{n:'The Last Row',d:()=>'A bigger shoe. Beside it: IN A FIRE YOU MAY STAND ON THE DESKS.',acts:[]},
 schstove:{n:'The Stove',d:()=>'Iron. The kindling in the box is cut small and dry.',acts:[]},schkind:{n:'The Kindling Box',d:()=>'Cut small and dry. Enough for one more morning.',acts:[]},
 schboots:{n:'The Boot Shelf',d:()=>'A long shelf for boots. The smallest pair is stuffed with paper to keep its shape.',acts:[]},
 schpegs:{n:'The Pegs',d:()=>'Numbered pegs. Six have a second hook, lower down.',acts:[]},schrack:{n:'A Drying Rack',d:()=>'Six pairs of stockings. Dry.',acts:[]},
 schnote:{n:'A Notice',d:()=>'THE VEY CHILDREN HAVE SHED THEIR WINTER FRAMES. WOULD THE PARENTS WHO BORROWED THE DRYING ROOM PLEASE COME AND COLLECT THEM.',acts:[]},
 schtable:{n:'A Table',d:()=>flags.letter?'The ink has not quite dried.':'Paper, a pen and a candle.',acts:[]},
 schbed:{n:'A Cot',d:()=>flags.rimeNight?'Made, because somebody would have minded.':'Somebody has left it made.',acts:[{n:'Stay the night',r:'safe',renew:1,f:()=>{later(.15,schStay);return''}},{n:'Not yet',r:'safe',renew:1,f:()=>'Not yet.'}]}});
{const f=goalPoint;goalPoint=function(){if(c6Live()&&cur){if(Q('north')===2&&cur.id==='rimedry')return{x:2,y:5,label:'A cot'};if(Q('north')===2&&cur.id==='rimeschool')return{x:1,y:2,label:'The drying room'}}return f.apply(this,arguments)}}
