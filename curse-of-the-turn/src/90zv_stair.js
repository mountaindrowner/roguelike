// ================= C08, The Western Stair: what the chapter shares, six days upriver, and the upper landing =================
// Day six the river has a ceiling. They land at the foot of a stair cut in black rock, and it climbs: the floor has real height
// here (90bb_rise.js). A queue up one side of it, flour down the last of it, and the girl's father on the weighbridge. Then the
// deep breath he heard at Ferrymoor. This time he is looking at the copper tags.
// flags.west: they have landed · flags.toothGiven · flags.tag: he saw it flare · flags.pulled: he had the boy off the board in time
// flags.berenMet · flags.tubed: he has listened at EMPTY STORAGE
const AV={t:0,say:0,lt:0,glow:1,shiver:0,breath:0,seq:[],busy:0,barge:null};
const avOn=id=>c6On(id||'stair'),avThen=(t,f)=>AV.seq.push([AV.t+t,f]);
const avSay=(id,t,s)=>{if(c7N(id))cartBark(id,t,s||4)};
// ---------- the errand ----------
QUESTS.west={n:'The Western Stair',main:1,st:[
 {t:'Six days upriver. Go aboard at the quay.',auto:()=>flags.west},
 {t:'The folded paper is for the man at the weighbridge.',auto:()=>flags.toothGiven},
 {t:'The apprentices are loading for the coast. Look at their tags.',auto:()=>flags.berenMet},
 {t:'Beren has found something to listen to, halfway up.',auto:()=>flags.tubed},
 {t:'Up the Stair, to Hollowhearth. Find the way behind that wall.',auto:()=>flags.behind},
 {t:'Seven households. Find who is answering the tube.',auto:()=>flags.rings},
 {t:'The public regulator shuts every valve it did not write down.',auto:()=>flags.bellsWay},
 {t:'See them up to the high level.',auto:()=>flags.c8end},
 {t:'Down, to the forge. (The next chapter is still being written.)'}]};
const avLive=()=>!!flags&&Q('west')>=0;
{const f=questTick;questTick=function(){if(flags&&flags.c7end&&qs.west==null&&!questBusy&&cutscene!=='c6')qs.west=0;return f.apply(this,arguments)}}
{const f=renderQuestHud;renderQuestHud=function(){f();const e=$('quest');if(!e||!avLive()||tutText())return;const q=QUESTS.west;e.innerHTML='<b>'+q.n+'</b>'+esc(stepText(q.st[Q('west')]))}}

// ---------- the heights ----------
// the quay stands ten over the water; three flights of nine-high treads, with a landing after each
const AVW=36,AVH=44,AVQ=10;
const avRow=r=>r>=35.6?0:r>=31?AVQ:r>=23?AVQ+(31-r)*9:r>=19?82:r>=11?82+(19-r)*9:r>=8?154:r>=4?154+(8-r)*9:190;
const avRise=(x,y)=>y>=35.6?0:Math.round(avRow(y)*2)/2;

// ---------- paint ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 // black rock, cut: big courses, pick marks slanting one way, a glint in it
 const rock=(n,seed,C,k)=>b3Tex(n,B(64,64,seed,({F,P,R})=>{F(0,0,64,64,C[0]);for(let r=0;r<4;r++){let x=-((R()*20)|0);while(x<64){const w=16+((R()*14)|0),c=b3C(C[1+((R()*3)|0)],.9+R()*.24);F(x,r*16,w-1,15,c);F(x,r*16,w-1,1,b3C(c,1.5));F(x,r*16+14,w-1,1,b3C(c,.66));for(let i=0;i<5;i++){const a=x+2+R()*(w-6),b=r*16+3+R()*8;for(let j=0;j<4;j++)P((a+j)|0,(b+j*.8)|0,b3C(c,1.24))}x+=w}}for(let i=0;i<12;i++)P((R()*64)|0,(R()*64)|0,k&&R()<.5?k:b3C(C[2],1.5))}),1);
 rock('av_rock',1101,['#15161c','#2a2c36','#30323c','#25272f'],'#5a6a7c');rock('av_wet',1102,['#10141a','#232c36','#2a3540','#1e262e'],'#9ab8c8');
 // the treads: worn hollow and pale in the middle, by feet
 for(const[n,seed,c,hi]of[['av_tread',1103,'#444650','#5c5e68'],['av_treadw',1104,'#36424c','#7c98a6']])b3Tex(n,B(64,32,seed,({F,P,R})=>{F(0,0,64,32,c);for(let x=0;x<64;x+=21)F(x,0,1,32,b3C(c,.66));for(let i=0;i<150;i++)F((R()*62)|0,(R()*31)|0,2+R()*4,1,b3C(c,.84+R()*.34));for(let y=0;y<32;y+=16){F(0,y,64,2,b3C(c,1.32));F(0,y+15,64,1,b3C(c,.6))}for(let i=0;i<22;i++)P((R()*64)|0,(R()*32)|0,hi)}),1);
 // flour, trodden: white, with the stone coming through where the queue shuffles
 b3Tex('av_flour',B(64,32,1105,({F,P,R})=>{F(0,0,64,32,'#dcd4c4');for(let i=0;i<150;i++)F((R()*62)|0,(R()*31)|0,2+R()*5,1,['#e8e2d4','#cfc6b4','#f2ede2'][(R()*3)|0]);for(let i=0;i<9;i++){const x=(R()*58)|0,y=(R()*28)|0;F(x,y,4,2,'#a49c90');F(x+1,y,2,1,'#77747a')}for(let y=0;y<32;y+=16){F(0,y,64,1,'#f8f4ea');F(0,y+15,64,1,'#a8a090')}}),1);
 // a wall of rooms: dressed stone, a string course, iron
 b3Tex('av_front',B(64,64,1106,({F,P,R})=>{F(0,0,64,64,'#1e1f26');for(let r=0;r<8;r++)for(let i=-1;i<5;i++){const c=b3C(['#3a3a44','#42414a','#34343e'][(R()*3)|0],.92+R()*.2),x=i*16+(r%2)*8;F(x,r*8,15,7,c);F(x,r*8,15,1,b3C(c,1.32));F(x,r*8+6,15,1,b3C(c,.7))}for(let i=0;i<8;i++)P((R()*64)|0,(R()*64)|0,'#54525e')}),1);
 b3Tex('av_win',B(16,20,1107,({F})=>{F(0,0,16,20,'#ffcf7a');F(0,0,16,7,'#ffe6ae');F(7,0,2,20,'#5a3a22');F(0,9,16,2,'#5a3a22');F(0,17,16,3,'#e09a48')}));
 b3Tex('av_wind',B(16,20,1108,({F})=>{F(0,0,16,20,'#24303c');F(1,1,6,8,'#3a4c5c');F(9,1,6,8,'#31424f');F(7,0,2,20,'#171b22');F(0,9,16,2,'#171b22')}));
 b3Tex('av_empty',B(56,24,1109,({F,P,R,g})=>{F(0,0,56,24,'#8e8c7c');for(let i=0;i<120;i++)P((R()*56)|0,(R()*24)|0,R()<.5?'#7c7a6a':'#9c9a88');g.fillStyle='#1a1614';g.font='bold 9px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('EMPTY',28,7.4);g.fillText('STORAGE',28,16.6);for(let i=0;i<16;i++)P((R()*56)|0,(R()*24)|0,'#8e8c7c')}));
 b3Tex('av_dial',B(32,32,1110,({g,F})=>{g.clearRect(0,0,32,32);g.fillStyle='#3a2c1e';g.beginPath();g.arc(16,16,16,0,6.3);g.fill();g.fillStyle='#ece2c6';g.beginPath();g.arc(16,16,13.4,0,6.3);g.fill();g.fillStyle='#4a3a2a';for(let i=0;i<10;i++){const a=2.4+i*.52;g.fillRect(15.4+Math.cos(a)*11,15.4+Math.sin(a)*11,1.6,1.6)}g.strokeStyle='#a03020';g.lineWidth=1.6;g.beginPath();g.moveTo(16,16);g.lineTo(9,8);g.stroke();F(15,15,3,3,'#3a2c1e')}));
 b3Tex('av_sign',B(64,16,1111,({F,g})=>{F(0,0,64,16,'#b08a4a');F(0,0,64,1,'#e6c884');F(0,15,64,1,'#6a4c22');F(2,2,60,12,'#241c18');g.fillStyle='#f0d494';g.font='bold 7.6px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('HOLLOWHEARTH',32,8.4)}));
 b3Tex('av_ore',B(16,16,1112,({F,P,R})=>{F(0,0,16,16,'#4a3e3a');for(let i=0;i<70;i++)P((R()*16)|0,(R()*16)|0,['#6a564c','#b86a3a','#383030','#7e6a5c'][(R()*4)|0])}),1)}}
Object.assign(B3MAT,{av_rock:5,av_wet:5,av_tread:5,av_treadw:5,av_flour:0,av_front:5});

// ---------- the mountain ----------
const avZ=r=>r*24;// the back edge of a row, on the ground square; its front edge is the next one's
// a wall that faces the lens, x0..x1, h0..h1 at z, with its windows. L: [x,h,lit,w,h] · o.course: string courses
function avWins(M,z,L){for(const[x,h,lit,w,k]of L){const W=w||11,H=k||15;kbx(M,'stoneD',x,z+1,W+5,2.4,h-2.4,h);kbx(M,'stoneD',x,z+1.2,W+5,3,h+H,h+H+2.6);for(const s of[-1,1])kbx(M,'stoneD',x+s*(W/2+1.3),z+.8,2.4,2.2,h,h+H);b3Q(M,lit?'av_win':'av_wind',[x-W/2,h,z+.7],[x+W/2,h,z+.7],[x+W/2,h+H,z+.7],[x-W/2,h+H,z+.7],16,20,{ref:[x,h,z-20],ol:false,sh:lit?1.9:1});if(lit){kglow(M,x,h+H/2,z+3);if(lit===2){kbx(M,'p_iron',x,z+5,W+7,8,h-4,h-2.6);for(let i=0;i<5;i++)kbx(M,'p_iron',x-W/2-2+i*(W+4)/4,z+8.6,1,1,h-2.6,h+5);kbx(M,'p_iron',x,z+8.6,W+7,1.2,h+5,h+6.2)}}}}
const avLamp=(M,x,z,h)=>{p3Beam(M,'p_iron',[x,h+7,z],[x,h+9,z+7],1.4);kbx(M,'p_iron',x,z+7,5,5,h+6.4,h+7.6);kbx(M,'winS',x,z+7,3.8,3.8,h,h+6.4,{sh:2});kbx(M,'p_iron',x,z+7,5,5,h-1,h);kglow(M,x,h+3,z+10)};
// broken rock along the top of something, so that no box ends in a straight line
const avCrag=(M,x0,x1,z,h,n,s,k)=>{const R=rng(s);for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n+(R()-.5)*8,w=(x1-x0)/n*(.7+R()*.4),H=(k||26)*(.4+R()*.9);b3Prism(M,'av_rock',x,z+(R()-.5)*14,w,w*.5,h-4,h+H)}};
// one flight: two treads to a row, worn; f: how white (0..1), w: wet
function avFlight(M,x0,x1,r0,r1,o){const top=(r)=>avRow(r);for(let r=r1;r>=r0;r--){const h=top(r),z=avZ(r);for(let k=0;k<2;k++){const H=h-(k?0:0)-(k?4.5:0),za=z+k*12,T=o(r,k);kbx(M,T[1]||'av_rock',(x0+x1)/2,za+6,x1-x0,12,Math.max(0,H-20),H,{top:T[0]})}}}
const avPx=t=>t*24;
ktMore({
 // everything he can stand on, and what it is cut from: three pieces, each behind the one below it
 avmount:{n:'The Stair',g:'The mountain',big:1,flat:1,vs:3,f(M,{x,z,v}){const X=t=>x+(t-18)*24,Z=r=>z+24*(r-[30,18,8][v]-1)+1;const box=(tx,a,b,r0,r1,h0,h1,top)=>b3Box(M,tx,X(a),X(b),h0,h1,Z(r0),Z(r1),{top:top||tx});M.ref=[x,60,Z(20)-400];const fl=(a,b,r0,r1,o)=>{for(let r=r1;r>=r0;r--)for(let k=1;k>=0;k--){const h=avRow(r)-(k?4.5:0),T=o(r,k);b3Box(M,T[1]||'av_rock',X(a),X(b),Math.max(0,h-16),h,Z(r)+k*12,Z(r)+k*12+12.4,{top:T[0]})}};
   if(v===0){// the quay, the first flight, and the rooms on either side of it
     box('c7_quay',3,33,32,36,-2,AVQ,'av_treadw');for(let i=0;i<15;i++)kbx(M,'av_wet',X(4+i*2),Z(36)+2,5,5,-3,AVQ+3);for(const a of[6,12,18,24,30]){p3Drum(M,'p_iron','p_iron',X(a),Z(35.6),4,4.6,AVQ,AVQ+9);kbx(M,'p_rope',X(a),Z(35.6),9,9,AVQ+2,AVQ+5)}
     fl(13,23,24,31,(r,k)=>r>28?['av_treadw','av_wet']:['av_tread','av_rock']);
     box('av_front',2,13,24,32,-2,82,'av_tread');box('av_front',23,34,24,32,-2,82,'av_tread');box('av_rock',-3,2,22,32.4,-2,150);box('av_rock',34,39,22,32.4,-2,150);avCrag(M,X(-3),X(2),Z(30),150,5,3,40);avCrag(M,X(34),X(39),Z(30),150,5,4,40);
     for(const s of[0,1]){const m=a=>s?X(36-a):X(a),zf=Z(32);for(const h of[44,80])b3Box(M,'stoneD',Math.min(m(2),m(13)),Math.max(m(2),m(13)),h-2,h+1,zf,zf+3,{});avWins(M,zf,[[m(3.4),22,s?1:0],[m(6.1),22,1],[m(11),22,s?0:1],[m(3.4),56,1],[m(6.4),56,s?2:0],[m(8.8),56,1],[m(11.2),56,s?1:2]]);
       // a door into the rock, a step, and its lamp
       kbx(M,'stoneD',m(8.6),zf+1.4,30,4,AVQ,48);b3Q(M,'doorP',[m(8.6)-11,AVQ,zf+3.7],[m(8.6)+11,AVQ,zf+3.7],[m(8.6)+11,43,zf+3.7],[m(8.6)-11,43,zf+3.7],16,26,{ref:[m(8.6),20,zf-20],ol:false,sh:1.1});kbx(M,'stoneD',m(8.6),zf+7,34,10,AVQ,AVQ+2.4);avLamp(M,m(7.5),zf,36);avLamp(M,m(12.5),zf,40);
       // the wall along the steps, and an iron rail let into it
       const e=m(13),i=s?-1:1;for(let r=24;r<32;r++){const h=avRow(r);kbx(M,'p_iron',e+i*2,Z(r)+12,1.6,1.6,h,h+17)}p3Beam(M,'p_iron',[e+i*2,AVQ+17+5,Z(32)-4],[e+i*2,82+17,Z(24)+6],1.8);
       for(let k=0;k<4;k++)kbx(M,'p_iron',m(2.6+k*.4),zf+3,3,3,AVQ,82-k*9);kbx(M,'p_iron',m(4.8),zf+3,58,3,46,49)}}
   if(v===1){box('av_front',8,28,20,24.1,0,82,'av_tread');box('av_rock',2,8,18,24.1,0,154);box('av_rock',28,34,18,24.1,0,154);box('av_rock',-3,2,14,24,0,210);box('av_rock',34,39,14,24,0,210);avCrag(M,X(-3),X(2),Z(22),210,5,13,46);avCrag(M,X(34),X(39),Z(22),210,5,14,46);
     fl(13,23,12,19,(r,k)=>r<16?['av_flour','av_tread']:['av_tread','av_rock']);box('av_front',4,13,12,20,0,154,'av_tread');box('av_front',23,32,12,20,0,154,'av_tread');
     for(const s of[0,1]){const m=a=>s?X(36-a):X(a),zf=Z(20);b3Box(M,'stoneD',Math.min(m(8),m(13)),Math.max(m(8),m(13)),151,155,zf,zf+3,{});b3Box(M,'stoneD',Math.min(m(8),m(13)),Math.max(m(8),m(13)),121,123.4,zf,zf+3,{});avWins(M,zf,s?[[m(9.2),94,1],[m(11.6),94,2],[m(9.2),130,0],[m(11.6),130,1]]:[[m(9.2),130,1],[m(11.7),130,2]]);avLamp(M,m(12.5),zf,112);avWins(M,Z(24.1),[[m(3.6),100,1],[m(6),100,0],[m(6),128,1]]);
       const e=m(13),i=s?-1:1;for(let r=12;r<20;r++){const h=avRow(r);kbx(M,'p_iron',e+i*2,Z(r)+12,1.6,1.6,h,h+17)}p3Beam(M,'p_iron',[e+i*2,82+22,Z(20)-4],[e+i*2,154+17,Z(12)+6],1.8);
       // the parapet of the landing
       for(let k=0;k<6;k++){const a=m(8.4+k*.9);kbx(M,'p_iron',a,Z(24),1.8,1.8,82,100)}p3Beam(M,'p_iron',[m(8.2),99,Z(24)],[m(13),99,Z(24)],2)}
     // painted shut
     const D=X(10.4),zf=Z(20);kbx(M,'stoneD',D,zf+1.6,46,4,82,121);kbx(M,'planks',D,zf+3,40,2.4,82,117);b3Q(M,'av_empty',[D-19,92,zf+4.5],[D+19,92,zf+4.5],[D+19,113,zf+4.5],[D-19,113,zf+4.5],56,24,{ref:[D,100,zf-20],ol:false,sh:1.2});for(const h of[86,115])kbx(M,'p_iron',D,zf+4.6,42,1.4,h,h+2.6);kbx(M,'p_iron',D+15,zf+5,4,2,98,103);kbx(M,'soot',D-14,zf+4.8,6,1,85.4,89)}
   if(v===2){box('av_front',10,26,8.6,12.1,60,154,'av_tread');box('av_rock',2,10,6,12.1,60,226);box('av_rock',26,34,6,12.1,60,226);avCrag(M,X(2),X(9.6),Z(10.6),226,5,23,42);avCrag(M,X(26.4),X(34),Z(10.6),226,5,24,42);
     fl(14,22,5,8,()=>['av_flour','av_tread']);box('av_front',7,14,4,9,60,236);box('av_front',22,29,4,9,60,236);box('av_front',14,22,1,5,60,190,'av_tread');
     avCrag(M,X(7),X(14),Z(7),236,4,31,30);avCrag(M,X(22),X(29),Z(7),236,4,32,30);
     for(const s of[0,1]){const m=a=>s?X(36-a):X(a),zf=Z(9);avWins(M,zf,[[m(11),168,s?1:2],[m(13),168,1],[m(11),200,1],[m(13),200,s?0:1]]);avLamp(M,m(13.6),zf,186);avWins(M,Z(12.1),[[m(4.6),170,1],[m(7.4),170,s?1:0],[m(7.4),196,1]]);for(let k=0;k<4;k++)kbx(M,'p_iron',m(10.4+k*1),Z(12),1.8,1.8,154,172);p3Beam(M,'p_iron',[m(10.2),171,Z(12)],[m(13),171,Z(12)],2)}
     // the gate at the top: an arch with the city's name on it, and light behind
     const g=Z(1.6);box('av_front',12,24,-1,1.6,60,300);avCrag(M,X(12),X(24),Z(.8),300,5,41,40);for(const s of[-1,1]){kbx(M,'stoneD',x+s*50,g+5,16,14,190,262);kbx(M,'c6_brass',x+s*50,g+5,18,16,226,229)}kbx(M,'soot',x,g+1,86,1.6,190,250,{sh:.7});for(const[w,h,k]of[[62,46,.5],[40,34,.9],[20,22,1.5]])b3Q(M,k>1?'winS':'av_front',[x-w/2,190,g+2+k],[x+w/2,190,g+2+k],[x+w/2,190+h,g+2+k],[x-w/2,190+h,g+2+k],w,h,{ref:[x,200,g-30],ol:false,sh:k});for(let i=0;i<7;i++)kbx(M,'p_iron',x-36+i*12,g+3,2,2,226,250);kbx(M,'p_iron',x,g+3,86,2.4,226,229);
     kbx(M,'stoneD',x,g+5,118,14,250,262);b3Q(M,'av_sign',[x-46,264,g+12],[x+46,264,g+12],[x+46,284,g+12],[x-46,284,g+12],64,16,{ref:[x,270,g-20],ol:false,sh:1.5});for(const s of[-1,1])avLamp(M,x+s*50,g+12,236);for(const a of[-6,6])kglow(M,x+a,202,g+6)}}},
 // the weighbridge: an iron plate in the quay, a truck on it, and the dial everybody watches
 avweigh:{n:'The weighbridge',g:'The mountain',big:1,vs:2,f(M,{x,z,v}){const c=z-24;kbx(M,'p_iron',x,c+2,86,44,0,2.4,{top:'slate'});kbx(M,'stoneD',x+56,c-14,16,14,0,8);p3Post(M,'p_iron',x+56,c-14,5,8,46);p3Disc(M,'av_dial',x+56,58,c-10.4,14);p3Disc(M,'av_dial',x+56,58,c-17.6,14,1);kbx(M,'p_iron',x+56,c-14,6,6,44,46);p3Beam(M,'p_iron',[x+43,3,c-14],[x+54,14,c-14],2);
   for(const s of[-1,1])for(const a of[-22,16])p3Disc(M,'p_wheel',x+a,8,c+s*15,8,s<0?1:0);kbx(M,'planks',x-3,c,66,28,12,30);kbx(M,'p_iron',x-3,c,68,30,12,14.4);kbx(M,'p_iron',x-3,c,68,30,28,30.4);kbx(M,'av_ore',x-3,c,60,24,29,32);const R=rng(5);for(let i=0;i<14;i++)b3Prism(M,'av_ore',x-28+R()*50,c-8+R()*16,6+R()*3,2.4,30,35+R()*7)}},
 // the plank the apprentices go aboard by. It stands on the water, and reaches the quay
 avboard:{n:'The towboard',g:'The mountain',big:1,flat:1,f(M,{x,z}){for(let i=0;i<6;i++){const a=z-4+i*7;kbx(M,'planks',x,a,38,6.4,9.2-i*.3,11-i*.3,{top:'woodL'})}for(const s of[-1,1])p3Beam(M,'wood',[x+s*17,8,z-12],[x+s*17,7,z+44],2.4)}},
 avchest:{n:'A tool chest',g:'The mountain',f(M,{x,z}){const c=z-9;kbx(M,'planks',x,c,28,15,0,13);kbx(M,'woodL',x,c,30,17,13,17);for(const s of[-1,1])kbx(M,'p_iron',x+s*9,c,2.4,18,0,17.6);kbx(M,'c6_brass',x,c+8.6,4,2,9,14)}},
 avsacks:{n:'Split flour',g:'The mountain',big:1,f(M,{x,z}){const c=z-10;for(const[a,b,h]of[[-12,-3,0],[2,-4,0],[14,-2,0],[-5,-3,9],[8,-3,9]])b3Prism(M,'c7_salt',x+a,c+b,7.6,6.4,h,h+9);kbx(M,'c6_cream',x-2,c+7,22,8,0,2);kbx(M,'c6_cream',x+3,c+9,12,8,0,3.4)}}});
Object.assign(DFOOT,{avchest:[30,14,18],avsacks:[40,14,20]});
// a thing put down on this map stands where the floor is, unless told
const avPut=(k,x,y,o)=>{const p=rtPut(k,x,y,Object.assign({as:k,fy:y},o));if(o&&o.up!=null)p.up=o.up;return p};

MAPS.stair=(()=>{const g=[];for(let y=0;y<AVH;y++)g.push([...(y>=36?'~':'X').repeat(AVW)]);const box=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y][x]=c};
 box(4,32,31,35,'.');box(13,24,22,31,'.');box(8,20,27,23,'.');box(13,12,22,19,'.');box(10,9,25,11,'.');box(14,5,21,8,'.');box(14,2,21,4,'.');box(16,2,19,2,'N');
 return{id:'stair',name:'The Western Stair',sub:'Six hundred steps, and people on most of them',bio:'inside',tier:3,key:3,wisps:0,noTurn:1,rise:avRise,camBox:[10,5,26,34],deep:{a:.42,l:.94,c:'#b4bccc'},water:['#0c1a22','#10222c','#163040','#1e4050','#3a6474'],sea:'#0a121a',rows:g.map(r=>r.join('')),
  legend:{X:{m:5},N:{exit:{to:'hhearth',at:'start',label:'Hollowhearth',lock:()=>flags.tubed?null:flags.berenMet?'Beren has stopped, halfway up. He is listening to a wall.':'The queue would like you to know it is a queue.'},path:1}},
  spawns:{start:[17,34],top:[17,4],mid:[12,21]},nolane:['start','top','mid'],firstVisit(){},onLoad(){avSet()}}})();
C3MAPS.add('stair');TONE.stair=.4;OST_PLACE.stair='night';
// the light in here is the windows' and the water's: cool from nowhere, warm from the walls
const AVDARK=new Set(['stair']),AVLUM={};
{const f=b3LightNow;b3LightNow=function(){const L=f();if(!cur||!AVDARK.has(cur.id))return L;const W=AVLUM[cur.id]||[[.34,.38,.46],[.62,.66,.78]];return Object.assign({},L,{c:W[0],a:W[1],key:'av'+cur.id})}}
function avSet(){Object.assign(AV,{t:0,seq:[],shiver:0,breath:0,busy:0});for(let v=0;v<3;v++){const p=rtPut('avmount',18,[30,18,8][v],{v,dx:-12,as:'avmount',fy:-3-v*.1});p.up=0;p.all=1}
 avPut('avweigh',7,34,{fy:33.6});avPut('avboard',26,35,{fy:35.2,up:0});avPut('fmore',9,38,{fy:38,up:0});AV.barge=avPut('fmtow',27,38,{v:1,fy:38,up:0});avPut('fmore',17,39,{fy:39,up:0});avPut('avsacks',14,8,{fy:8});avPut('avchest',24,34);
 c6Cold('stair',[[8,32,46,20,150,[1,.7,.4]],[28,32,46,20,150,[1,.7,.4]],[12,20,118,20,130,[1,.72,.42]],[24,20,118,20,130,[1,.72,.42]],[14,9,192,16,120,[1,.74,.46]],[22,9,192,16,120,[1,.74,.46]],[18,3,240,20,170,[1.1,.8,.46]],[18,36,30,60,200,[.3,.5,.62]],[18,26,90,0,140,[.34,.36,.44]],[18,15,160,0,140,[.36,.38,.44]]])}
// warm light lying on the black water
C6.gr.push(()=>{if(!avOn('stair'))return;ctx.save();ctx.globalCompositeOperation='lighter';const im=glowOf('255,176,90');for(const[x,a]of[[4,.5],[7.5,.8],[12,.7],[18,.5],[24,.7],[28.5,.8],[32,.5]])for(let i=0;i<5;i++){ctx.globalAlpha=a*(.24-.035*i)*AV.glow;const w=40-i*4+Math.sin(T*1.4+i+x)*4;ctx.drawImage(im,TX(x)-w/2+Math.sin(T*.9+i*1.7+x)*3,(36.6+i*1.5)*12,w,13)}ctx.restore()});
C6.fr.push(dt=>{if(!avOn('stair')||state!=='play')return;AV.t+=dt;for(let i=0;i<AV.seq.length;i++)if(AV.t>=AV.seq[i][0]){const f=AV.seq[i][1];AV.seq.splice(i--,1);f()}});

// ---------- six days ----------
const avUpriver=()=>!!flags.west&&!flags.downr;
const avPilot=()=>flags.sella==='with'?'sella':flags.sella==='stays'?'seamum':'pilotb',avPilotId=()=>flags.sella==='with'?'sellaw':flags.sella==='stays'?'c7pilot':'c7pub';
// a figure from the game stood in one of these pictures: who, feet at x,y, facing
const avWho=(g,k,x,y,f,t,cut)=>{const K=pxGet(k),im=K&&K.idle&&K.idle.se;if(!im)return;const i=im[Math.floor(t*3.6+x)%im.length],h=i.height-(cut||0);g.save();g.translate(x,y-h);if(f<0)g.scale(-1,1);g.imageSmoothingEnabled=false;g.drawImage(i,0,0,i.width,h,-i.width/2,0,i.width,h);g.restore()};
// C6.m: 0 the first day, mussels · 1 the third, the banks · 2 the sixth, a ceiling and a mast · 3 the barge out of the dark · 4 the passage
const avRiverP=(R,t,g)=>{const W=230,H=118,m=C6.m,sky=[['#6a86a4','#c8b890'],['#46586e','#7a8a94'],['#0c1016','#141a22'],['#07090e','#0c1016'],['#050608','#0a0c12']][m];for(let y=0;y<74;y++){const k=y/74,a=parseInt(sky[0].slice(1),16),b=parseInt(sky[1].slice(1),16),c=[16,8,0].map(q=>Math.round((a>>q&255)*(1-k)+(b>>q&255)*k));R(0,y,W,1,'rgb('+c+')')}
 const sl=(q,w)=>((q%w)+w)%w,bank=(h,c,sp,n)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,76);for(let x=0;x<=W;x+=5){const q=x+t*sp;g.lineTo(x,76-h*(.8+.2*Math.sin(q*.03+n)+.08*Math.sin(q*.17)))}g.lineTo(W,76);g.fill()};
 if(m===0){bank(26,'#6e7c70',3,1);bank(15,'#4c5c4c',6,2);for(let i=0;i<5;i++){const x=sl(i*62-t*6,300)-40;R(x,52,20,14,'#a08a6c');R(x-2,48,24,5,'#6a4a3c');R(x+4,57,4,5,'#ffd890');R(x+13,57,4,5,'#ffd890')}}
 if(m===1){for(let k=0;k<3;k++)bank([78,70,58][k],['#3c444c','#30363e','#24292f'][k],3+k*3,k);for(let i=0;i<40;i++){const x=sl(i*41-t*9,260)-14,y=12+(i*29)%60;R(x,y,8+i%9,1,i%2?'#4a525a':'#1c2026')}for(let i=0;i<3;i++){const x=sl(i*120-t*9,360)-60;for(let y=6+i*5;y<74;y+=2){const v=(y*7+Math.floor(t*22))%9;R(x+(v%3)-1,y,2+(v>6?1:0),2,v<3?'#8fb0bc':v<6?'#5f7f8c':'#48636f')}for(let k=0;k<5;k++)R(x-5+k*2.4,72+Math.sin(t*5+k*2),2,2,'#a4c0c8')}}
 if(m>=2){g.fillStyle='#1b2028';g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=7){const q=x+t*10;g.lineTo(x,18+6*Math.sin(q*.05)+7*Math.abs(Math.sin(q*.13)))}g.lineTo(W,0);g.fill();for(let i=0;i<26;i++){const x=sl(i*37-t*10,260)-14,l=4+(i*13)%15;g.fillStyle='#262c36';g.beginPath();g.moveTo(x-3,17);g.lineTo(x+3,17);g.lineTo(x,20+l);g.fill()}bank(m===4?70:34,'#141920',8,3)}
 R(0,74,W,44,m<2?m?'#26343e':'#3c5a64':'#0c1319');for(let i=0;i<64;i++)R(sl(i*47-t*(12+i%5*5),W),77+(i*17)%40,6+i%7,1,m<2?i%3?'#4e707a':'#88aab0':i%3?'#18242c':'#2c404c');
 if(m===3){// the ore barge: a wall of dark with one lamp on it, and the ridge it leaves along the rock
  const x=206-t*20;g.fillStyle='#050609';g.beginPath();g.moveTo(x,56);g.lineTo(x+190,52);g.lineTo(x+190,92);g.lineTo(x+16,92);g.fill();R(x,56,190,2,'#3a3432');for(let i=0;i<13;i++){g.fillStyle='#17151a';g.beginPath();g.moveTo(x+20+i*12,55);g.lineTo(x+28+i*12,43-(i*5)%7);g.lineTo(x+36+i*12,55);g.fill()}const q=g.createRadialGradient(x+4,50,0,x+4,50,26);q.addColorStop(0,'rgba(255,190,100,.9)');q.addColorStop(1,'rgba(255,160,70,0)');g.fillStyle=q;g.fillRect(x-24,24,56,54);R(x+3,48,3,4,'#ffe6b0');
  for(let i=0;i<12;i++){const a=Math.max(0,x+30+i*17);g.fillStyle='rgba(150,190,204,'+(.55-.03*i)+')';g.beginPath();g.ellipse(a,77-3*Math.exp(-i*.1),13,2.6,0,3.14,6.29);g.fill()}}
 if(m===4){// a slot no wider than the boat, and the water going into it
  g.fillStyle='#10141b';g.beginPath();g.moveTo(130,0);g.lineTo(W,0);g.lineTo(W,118);g.lineTo(196,96);g.quadraticCurveTo(176,40,150,20);g.fill();g.fillStyle='#020304';g.beginPath();g.moveTo(168,78);g.quadraticCurveTo(170,34,186,30);g.quadraticCurveTo(204,34,204,82);g.fill();for(let i=0;i<9;i++){const k=(t*.5+i/9)%1;g.fillStyle='rgba(150,190,204,'+.5*(1-k)+')';g.fillRect(150+k*34,80+Math.sin(i*2)*3,12*(1-k)+2,1)}}
 // the tender
 const by=82+Math.sin(t*1.6),bx=m===4?Math.min(64,t*4):0;g.save();g.translate(bx,0);g.fillStyle='#2a1f1b';g.beginPath();g.moveTo(24,by);g.lineTo(176,by-3);g.lineTo(166,by+17);g.lineTo(32,by+17);g.fill();R(24,by,150,2,'#5e4432');R(29,by+6,140,2,'#8a4a2c');
 for(let i=0;i<8;i++){g.fillStyle=i%2?'#3a4250':'#4c5666';g.beginPath();g.moveTo(116+i*5,by);g.lineTo(120+i*5,by-7-(i*5)%6);g.lineTo(126+i*5,by);g.fill()}
 if(m<2){R(96,by-70,3,70,'#4a3628');g.fillStyle='#a05236';g.beginPath();g.moveTo(94,by-66);g.quadraticCurveTo(56,by-50,48,by-16);g.lineTo(94,by-14);g.fill();g.fillStyle='#b86a48';g.fillRect(90,by-62,3,46)}
 else if(m===2){const k=Math.min(1,t*.22),a=-1.57+k*1.5;g.save();g.translate(98,by-3);g.rotate(a);R(0,-1.5,72,3,'#6a4c34');g.restore()}else{R(98,by-6,72,3,'#6a4c34')}
 const L=(x,y,r)=>{const f=.85+.15*Math.sin(t*9);g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,196,110,'+.7*f+')');q.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over';R(x-1.5,y-2,4,5,'#ffe0a0')};
 const hk=pxHero(P);avWho(g,avPilot(),44,by+6,1,t,6);if(m===0){avWho(g,hk,150,by+6,1,t,6);// somebody alongside, holding up a bowl
   g.fillStyle='#3a4a3a';g.beginPath();g.moveTo(178,by+12);g.lineTo(226,by+10);g.lineTo(220,by+20);g.lineTo(186,by+20);g.fill();avWho(g,'potgirl',196,by+16,-1,t,4);for(let i=0;i<4;i++){const q=(t*.4+i*.25)%1;g.fillStyle='rgba(240,240,236,'+.5*(1-q)+')';g.fillRect(181+Math.sin(q*7+i)*3,by-8-q*22,2,3)}}
 else if(m===2){// the card game does not stop for the mast
   R(64,by-6,20,6,'#4a3628');avWho(g,'sailora',60,by+4,1,t,7);avWho(g,'sailorb',88,by+4,-1,t,7);for(let i=0;i<4;i++)R(67+i*4,by-8,3,2,i%2?'#e8e0cc':'#c8503c');avWho(g,hk,148,by+6,-1,t,6)}
 else avWho(g,hk,104,by+6,1,t,6);if(m>=1)L(170,by-10,m>2?34:22);R(28,by-11,12,2,'#6a4c34');R(27,by-11,3,27,'#6a4c34');g.fillStyle='#2a1f1b';g.fillRect(30,by+2,138,4);g.restore()};
function avUp(){if(cutscene)return;cutscene='c6';travel=null;const M=n=>()=>{C6.m=n;C6.t=0};
 c7Black(()=>{C6.m=0;c6Show(avRiverP,{w:230,h:118,s:4,top:'7%',dark:.93})},()=>{noiseF(3,.05,'lowpass',500,.6);
  story([['narr','The first day, people sell hot mussels over the rail.'],['narr','By the third, the banks are too high to see the houses.',M(1)],['narr','By the sixth, the river has a ceiling. The crew take the mast down without interrupting a game of cards.',M(2)],['narr','An ore barge comes out of the dark, loaded. It leaves a ridge of water along one wall.',()=>{M(3)();noiseF(4,.12,'lowpass',220,.6);tone(52,3.4,'sine',.12,44)}],
   ['narr',flags.sella==='with'?'Sella follows the swell back, into a passage as wide as the boat.':'The pilot follows the swell back, into a passage as wide as the boat.',M(4)],flags.sella==='with'?['sella','Breathe in.']:flags.sella==='stays'?['c7pilot','Elbows.']:['c7pub','Arms in.']],
   ()=>c7Black(()=>{c6Hide();cutscene=null;flags.west=1;flags.downr=0;c7Days(6,15);loadMap('stair','start')},()=>{questTick();renderQuestHud();autoSave();avLand()}))})}
function avLand(){if(!avOn())return;later(.8,()=>avSay(avPilotId(),flags.sella==='with'?'I am never doing that backwards.':'Mind the edge. It\'s wet, and then it isn\'t there.',4))}

// ---------- the people on it ----------
Object.assign(PX_NPC,{avfather:'wfather',beren:'beren',avap0:'dappa',avap1:'dappb',avap2:'dappc',avq0:'qporter',avq1:'umbrella',avq2:'qgran',avq3:'peggirl',avq4:'qporter',avq5:'umbrella',avflour:'qflour',avgraz:'grazer',avsella:'sella',avmum:'seamum',avpub:'pilotb'});
const avTalk=(...L)=>()=>{const t=L[Math.floor(AV.t*.13+L.length*fr())%L.length];return typeof t==='string'?{start:'a',a:{t}}:t};
const avN=(id,name,x,y,o)=>NPCS.push(Object.assign({id,name,map:'stair',x,y,still:1,nolane:1,face:1,spr:()=>S.gob[1]},o));
avN('avfather','The weighbridge man',9,33,{talk:()=>flags.toothGiven?avFatherLater():avTooth()});
avN('beren','Beren',24,33,{at:()=>flags.tubed?[24,33]:flags.berenMet?[11,20]:[24,33],when:()=>!flags.tubed||flags.berenIn!==1,talk:()=>flags.berenMet?avTube():{start:'a',a:{t:'In. In. It leaves whether you\'ve got your good tongs or not.'}}});
avN('avap0','An apprentice',26,35,{when:()=>!flags.berenMet,talk:avTalk('I\'m going to the coast. I\'m going to see a whale.','Is that a real sword?')});
avN('avap1','An apprentice',25,35,{face:-1,when:()=>!flags.berenMet,talk:avTalk('He won\'t let me take the big hammer.','They\'re MY tongs.')});
avN('avap2','An apprentice',23,34,{when:()=>!flags.berenMet,talk:avTalk('Beren says it\'s only till the hearing.','I left my other gloves.')});
avN('avflour','The baker',15,9,{talk:avTalk('Forty sacks. The rope looked at me, and went.','It went down three hundred steps. It was beautiful, for about a second.','She\'s been at it since yesterday. She does a proper job.')});
avN('avgraz','A slate-backed grazer',17,13,{face:-1,talk:()=>({start:'a',a:{who:'narr',mute:1,t:'She finishes a step, thinks about it, and does the next.',o:[['Scratch behind a slate','b'],['Leave her to it',null]]},b:{who:'narr',mute:1,t:'A noise like a millstone, being pleased.',do:()=>{tone(58,1.2,'sawtooth',.05,52);tone(61,1.2,'triangle',.05,55)}}})});
const AVQ_SAY=[['Six hundred steps. They tell you six hundred at the top.','I got in this line for bread.'],['I brought it for the drips. It hasn\'t dripped yet. I live in hope.','One does not sit on the stair. It goes up one\'s coat.'],['I was behind a man with a goat. Then there was no man.','It\'ll be a scarf by the top.'],['Mam\'s got a line across Seventh and it\'s MY turn on the pegs.','I\'m not pushing in. I live here.'],['Flour, up. Always up. Nobody\'s ever asked me to carry flour down.','Is she still licking it?'],['After you. No. After me, I think.','They have a list at the top. They also have a list of the lists.']];
// the slots of the queue, bottom to top; it goes round the grazer
const AVSLOT=[[21,33],[21,30],[21,27],[20,24],[20,21],[20,18],[20,15],[20,12],[19,9],[19,6],[18,3]];
for(let i=0;i<6;i++)avN('avq'+i,['A porter','A lady with an umbrella','Somebody\'s grandmother','A laundry girl','A porter','A lady with an umbrella'][i],0,0,{at:()=>{const s=AVSLOT[1+i*2-(i>4?1:0)]||AVSLOT[9];return[s[0],s[1]]},face:-1,when:()=>i<4||i===4,talk:avTalk(...AVQ_SAY[i])});
for(const[id,w,k,a]of[['avsella','with','Sella',['I\'ve tied it to something. I hope it was ours.','Go up. I\'ll make friends with whoever does the tides in here.']],['avmum','stays','The boy\'s mother',['I go down when I\'m full. Don\'t rush them. They\'re children.']],['avpub','later','The pilot',['High water\'s at nine. There\'s no moon. Ask me how.']]])avN(id,k,16,34,{when:()=>flags.sella===w,talk:()=>({start:'a',a:{t:a[Math.floor(fr()*a.length)],o:[['Take me back down to Ferrymoor.','b'],['Goodbye',null]]},b:{t:'Six days. Bring a book.',do:()=>later(.3,()=>avDown())}})});
function avDown(){cutscene='c6';travel=null;c7Black(()=>{flags.downr=1;c7Days(6,9);cutscene=null;loadMap('ferrymoor','quay')},()=>autoSave())}
// the queue moves whether he watches it or not: the one at the top goes in, everybody goes up one, and somebody new joins the bottom
function avQueue(){const Q=AV.q=(AV.q||[]).filter(q=>c7N(q.id));if(!Q.length)return;Q.sort((a,b)=>b.s-a.s);for(const q of Q){const nx=q.s+1;if(nx>=AVSLOT.length){sfGo(q.id,[[18,2]],1.6,()=>{const n=c7N(q.id);if(!n)return;n.hide=1;n.x=n.rx=12.5;n.x=12;n.y=n.ry=33;q.s=-1;sfGo(q.id,[AVSLOT[0]],2.2,()=>{q.s=0});n.hide=0});continue}
   if(q.s>=0&&!Q.some(o=>o!==q&&o.s===nx)&&!(P.x===AVSLOT[nx][0]&&P.y===AVSLOT[nx][1])){q.s=nx;const a=AVSLOT[nx],n=c7N(q.id);if(n&&!n._sf)sfGo(q.id,[a],1.5+hash(nx,7)*.5,()=>{const m=c7N(q.id);if(m)m.face=-1})}}}

// ---------- the tooth ----------
const avToothP=(R,t,g)=>{const W=130,H=92,co=flags.girl!=='abbey';for(let y=0;y<H;y++)R(0,y,W,1,b3C('#4a3a2c',.86+.14*Math.sin(y*.7)));for(const x of[30,78])R(x,0,1,H,'#33281e');c6Limb(g,[[20,100],[36,66]],34,C6SLV);c6Limb(g,[[36,70],[52,54]],24,C6SKIN);c6Limb(g,[[44,60],[66,46],[84,46]],9,C6SKIN);c6Limb(g,[[44,66],[68,56],[88,58]],9,C6SKIN);c6Limb(g,[[40,70],[62,68],[80,70]],9,C6SKIN);
 g.save();g.translate(88,42);g.rotate(-.1);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-20,-13,44,32);g.fillStyle='#efe6d0';g.fillRect(-22,-16,44,32);g.fillStyle='#d8ccb0';g.beginPath();g.moveTo(-22,-16);g.lineTo(0,3);g.lineTo(22,-16);g.fill();if(co){g.fillStyle='#fffaf0';g.beginPath();g.ellipse(0,1,4,4.6,0,0,6.3);g.fill();g.fillRect(-3.4,3,2.4,5);g.fillRect(1.2,3,2.4,5);g.fillStyle='#cfc6b2';g.fillRect(-2,-1,1,2)}else{g.fillStyle='#8a5a20';g.beginPath();g.arc(0,1,6,0,6.3);g.fill();g.fillStyle='#e8b44c';g.beginPath();g.arc(0,.4,5,0,6.3);g.fill();g.fillStyle='#fff0b8';g.fillRect(-2,-2,2,1)}g.restore()};
function avTooth(){const lit=flags.tooth===2;return{start:'a',a:{who:'narr',mute:1,t:'He is weighing a truck of ore. He does not take his eyes off the needle.',o:[['Hold out the folded paper.','b'],['Leave him to it.',null]]},b:{t:'Scale\'s shut to... Is that from Bly?',do:()=>later(.2,()=>avTooth2(lit)),o:[['Continue',null]]}}}
function avTooth2(lit){if(!avOn())return;cutscene='c6';const home=flags.girl==='abbey';C6.cam=[10,32];const go=()=>story([['avfather','That\'s the fourth. She\'s charging me one each.',()=>c6Show(avToothP,{w:130,h:92,s:3.4,top:'10%'})],...(home?[['avfather','I\'ve seen how many are in a grown person. I\'m starting to worry.'],['narr','He folds a tiny paper envelope around a coin.'],['avfather','Tell her the rate\'s the rate.']]:
   [['avfather','They\'ve sent her on? To the sea? She\'s never been in a bed that didn\'t move.'],['narr','He calls across to the next shift, and the one after that. Two men hold up a thumb.'],['avfather','That\'s two shifts for a bunk on the hospital barge. I\'ll tell her you kept it dry.']])],()=>{c6Hide();flags.toothGiven=1;flags.tooth=3;cutscene=null;C6.cam=null;AV.gave=AV.t;questTick();autoSave()});
 if(lit)story([['tock','I\'ve got it! I\'ve had it the whole time. I\'ve been very careful. It\'s only a bit warm.']],go);else go()}
function avFatherLater(){return{start:'a',a:{t:flags.girl==='abbey'?'There\'s a penny in the post to her. There\'s always a penny in the post to her.':flags.berenMet?'My barge is the one after the children\'s. I\'ve packed. It took a minute.':'Two shifts. I\'d have given them ten.'}}}

// ---------- the breath, and the blow ----------
const avTally=()=>AV.tag||0;
C6.ov.push(()=>{const k=avTally();if(!avOn()||k<=0)return;const n=c7N('avap0');if(!n)return;const q=w2s(n.rx*TW+12,n.ry*TH+TH-2,0),s=C3.active?c3S(FY(n.ry)):SC,X=q[0],Y=q[1]-17*s,r=(20+6*Math.sin(T*13))*s*k,im=glowOf('255,80,30');ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.9*k;ctx.drawImage(im,X-r,Y-r,r*2,r*2);ctx.globalAlpha=1;ctx.fillStyle='#ffe0c0';const e=2.2*s;ctx.fillRect(X-e/2,Y-e/2,e,e);ctx.restore()});
function avBreath(){if(!avOn()||flags.tag||cutscene)return;flags.tag=1;cutscene='c6';travel=null;hideInfo();C6.cam=[25,33];AV.seq=[];AV.busy=1;tone(46,3.6,'sine',.32,30);noiseF(2.2,.14,'lowpass',240,.6);AV.breath=1;shake(2);
 story([['narr','That deep breath again. This time you are looking at the tags.',()=>{later(.5,()=>{AV.tag=.6;SFX.warn()})}]],()=>openDlg({id:'narr',name:'',talk:()=>({start:'a',a:{who:'narr',mute:1,t:'One of them is turning red. He is standing on a plank.',o:[['Pull him off it.','x'],['Look at the tag.','y']]},x:{who:'narr',mute:1,t:'You have him by the apron before his knee goes.',do:()=>{AV.pick=1}},y:{who:'narr',mute:1,t:'His knee goes down, and the plank goes with it. You get him by the apron.',do:()=>{AV.pick=2}}})},null,()=>avBlow(AV.pick||1)))}
function avBlow(k){if(!avOn())return;cutscene='c6';flags.pulled=k===1?1:0;AV.tag=1;const a=c7N('avap0');P.x=25;P.y=34;turnTo(P,1,1);swing(P,1,1,3);
 if(k===2&&a){a.hold=T;later(.7,()=>{SFX.slam();burst(TX(26),FY(35),'#a8c8d0',26,90,110,2,.8)})}
 later(k===2?1.1:.25,()=>{if(!a)return;a.hold=null;a.x=a.rx=26;a.y=a.ry=35;sfGo('avap0',[[26,33]],7,()=>{a.face=-1;if(k===1){const o=c7N('avap0');o&&ftext(wx(o),wy(o)-30,'standing','#b8f0c0',1.1,1)}})});
 const hit=(n)=>{shake(n?13:8);tone(n?34:42,2.6,'sawtooth',.13,24);tone(68,1.4,'sine',.22,40);noise(.5,.24,300);AV.breath=0;AV.tag=0;if(n){AV.shiver=1;for(let i=0;i<14;i++){tone(1700+fr()*2600,.16+fr()*.3,'sine',.018,1500+fr()*1200,.12+i*.05)}noiseF(1.1,.1,'highpass',5200,.6,.1);for(let i=0;i<16;i++)later(i*.05,()=>{const x=9+fr()*18,y=12+fr()*20;burst(TX(x),FY(y)-60,'#ffe0a8',2,20,60,1,.6)});for(let i=0;i<5;i++)burst(TX(14+i*2),FY(7)-6,'#f4efe2',7,40,30,1.6,1.2)}};
 later(1.7,()=>hit(0));later(3.1,()=>{C6.cam=[18,24];hit(1)});later(4.2,()=>{avSay('avq1','Twice?',2.6)});later(5.2,()=>{C6.cam=[25,33];story([['beren','Twice. It\'s only ever once.'],['beren','Right. In the boat. All of you. Now.']],avChest)})}
// they go aboard, and come out again for their tools. The chest goes in after them
function avChest(){if(!avOn())return;const G=[['avap0',29.7],['avap1',27.5],['avap2',28.8]],deck=(id,x)=>{const n=c7N(id);if(!n)return;n.x=Math.round(x);n.rx=x;n.y=36;n.ry=36.1;n.zk=FY(38.3);n.lift=17;n.hop=1;n.face=1},off=(id,x,y)=>{const n=c7N(id);if(!n)return;n.lift=0;n.zk=null;n.x=n.rx=26;n.y=n.ry=35;sfGo(id,[[x,y]],6)};
 G.forEach(([id,x],i)=>later(i*.45,()=>sfGo(id,[[26,34],[26,35]],5.5,()=>deck(id,x))));swing(c7N('beren')||P,1,0,1);
 later(2.3,()=>{off('avap1',25,34);avSay('avap1','My tongs!',2)});later(2.9,()=>{off('avap2',24,34);avSay('avap2','My OTHER tongs!',2)});later(3.6,()=>{const b=c7N('beren');if(b)turnTo(b,1,0);sfGo('avap1',[[26,34],[26,35]],6,()=>deck('avap1',27.5))});later(4.2,()=>sfGo('avap2',[[26,34],[26,35]],6,()=>{deck('avap2',28.8);later(.4,()=>{off('avap1',25,34);avSay('avap1','The HAMMER.',2)})}));
 later(5.6,()=>{const b=c7N('beren'),c=c7P('avchest');if(b){turnTo(b,1,0);swing(b,1,0,4)}sfGo('avap1',[[26,34],[26,35]],7,()=>deck('avap1',27.5));if(c){AV.ch={p:c,t:0,x:c.x,y:c.y};SFX.shoot&&SFX.shoot()}});
 later(7.2,()=>story([['narr','They stay put.']],()=>{const b=c7N('beren');if(b)turnTo(b,-1,0);later(.4,()=>{AV.cast=0.01;c7Free;const say=[['beren','They\'re mine till the coast. I finished a year ago. I never really left.'],['narr','He has a small brass tube to his ear. He is not listening to you.'],['beren','That\'s not the pipes.']];story(say,()=>{flags.berenMet=1;cutscene=null;C6.cam=null;AV.busy=0;for(const[id]of G){const n=c7N(id);if(n)n.aboard=1}sfGo('beren',[[22,32],[18,31],[14,24],[12,21],[11,20]],5.2,()=>{const n=c7N('beren');if(n)turnTo(n,0,-1)});fov();hud();questTick();renderQuestHud();autoSave()})})}))}
// ---------- the wall ----------
const avTubeP=(R,t,g)=>{const W=150,H=100;for(let r=0;r<7;r++)for(let i=-1;i<6;i++){const c=b3C(['#3a3a44','#42414a','#34343e'][(i*5+r*3+15)%3],.95),x=i*30+(r%2)*15;R(x,r*15,29,14,c);R(x,r*15,29,1,b3C(c,1.35));R(x,r*15+13,29,1,b3C(c,.7))}R(0,10,72,46,'#8e8c7c');R(0,10,72,2,'#b0ae9c');R(0,54,72,2,'#5c5a4c');for(let i=0;i<26;i++)R((i*31)%70,13+(i*17)%40,1+i%3,1,i%2?'#7c7a6a':'#9c9a88');g.fillStyle='#1a1614';g.font='bold 13px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('EMPTY',36,24);g.fillText('STORAGE',36,42,64);
 for(let i=0;i<4;i++){const q=(t*.55+i/4)%1;g.strokeStyle='rgba(255,214,150,'+.55*(1-q)+')';g.lineWidth=1.4;g.beginPath();g.ellipse(72,72,3+q*22,3+q*17,0,-1.9,1.9);g.stroke()}
 c6Limb(g,[[74,72],[110,66]],6,['#3a2410','#a87430','#e0b050','#fff0b0']);R(70,67,4,11,'#e8bc5c');const hk=pxHero(P),K=hk&&pxGet(hk),im=K&&(K.port||K.idle&&K.idle.se&&K.idle.se[0]);g.fillStyle='#c89068';g.beginPath();g.ellipse(124,60,22,27,-.1,0,6.3);g.fill();g.fillStyle='#4a3222';g.beginPath();g.ellipse(130,42,26,18,.1,0,6.3);g.fill();g.fillRect(132,44,22,36);g.fillStyle='#e0aa80';g.beginPath();g.ellipse(113,65,6,8,-.2,0,6.3);g.fill();g.fillStyle='#a06c4c';g.beginPath();g.ellipse(114,66,3,4.6,-.2,0,6.3);g.fill();c6Limb(g,[[126,112],[112,84],[104,70]],11,C6SKIN)};
// a baby, a long way behind a wall: two short breaths and a long one, through brass
function avCry(v){const k=v||1;[[0,.34],[.5,.3],[1,.9]].forEach(([d,l])=>{tone(520+fr()*40,l,'triangle',.035*k,430,d);tone(1040+fr()*60,l,'sawtooth',.008*k,840,d);tone(780,l*.8,'sine',.014*k,640,d+.03)})}
function avTube(){return{start:'a',a:{t:'Put your ear to that. Tell me I\'ve got it wrong.',o:[['Take the tube.','b'],['In a moment.',null]]},b:{who:'narr',mute:1,t:'It is warm from his ear.',do:()=>later(.2,avEar),o:[['Continue',null]]}}}
function avEar(){if(!avOn())return;cutscene='c6';travel=null;C6.cam=[12,20];c6Show(avTubeP,{w:150,h:100,s:3.6,top:'9%'});avCry(1);later(2.4,()=>C6.fn===avTubeP&&avCry(.9));later(5,()=>C6.fn===avTubeP&&avCry(.8));
 story([['narr','A baby has been crying for several minutes, behind a wall marked EMPTY STORAGE.'],['beren','It was a bakery. I used to put my hand through the flour hatch, for the burned ends.'],['beren','There\'s a map at the air station, up top. If anybody\'s in there, it\'ll have to say so.']],()=>{c6Hide();flags.tubed=1;cutscene=null;C6.cam=null;questTick();renderQuestHud();autoSave();sfGo('beren',[[14,20],[16,18],[16,9],[17,4],[17,2]],5,()=>{flags.berenIn=1;const n=c7N('beren');if(n)n.gone=1})})}
// ---------- the stair, from moment to moment ----------
{const f=avSet;avSet=function(){f();AV.q=[];AV.qt=6;AV.tag=0;AV.cast=0;AV.ch=null;AV.gave=null;AV.bk=8;for(const n of npcs)if(/^avq/.test(n.def.id)){const s=AVSLOT.findIndex(a=>a[0]===n.x&&a[1]===n.y);AV.q.push({id:n.def.id,s})}
  if(flags.berenMet){const c=c7P('avchest');props=props.filter(p=>p!==c&&p!==AV.barge);AV.barge=null}if(flags.toothGiven)AV.gave=0;
  if(state!=='title'&&flags.berenMet&&!flags.tubed){}}}
C6.fr.push(dt=>{if(!avOn()||state!=='play')return;if(AV.shiver>0)AV.shiver=Math.max(0,AV.shiver-dt*.7);AV.glow=1-(AV.breath?.45*Math.min(1,AV.t%9):0);if(AV.shiver)AV.glow=.5+.5*Math.abs(Math.sin(AV.shiver*40));for(const l of life)if(l.k==='ff')l.t=l.life+1;
 if((AV.qt-=dt)<=0){AV.qt=7.5;if(!cutscene||AV.busy)avQueue()}
 if(AV.ch){const c=AV.ch;c.t+=dt*1.5;const k=Math.min(1,c.t),X=c.x+(TX(28)-c.x)*k,Y=c.y+(FY(37.4)-c.y)*k;c.p.y0=Y;c7Move(c.p,X-c.p.x,Y-c.p.y);c.p.row=0;c.p.fy=39.4;if(c.p.m3M)c.p.m3M.hop=0;c.h=Math.sin(k*3.1416)*44+AVQ*(1-k)+17*k;avLift(c.p,c.h);if(k>=1){AV.ch=null;shake(6);SFX.slam();SFX.crash&&SFX.crash();burst(TX(28),FY(37),'#c8a878',12,70,60,1.6,.6);AV.aboard=c.p}}
 // the barge goes when she is loaded, children and chest and all
 if(flags.berenMet&&AV.barge){AV.cast+=dt;if(AV.cast>5){const d=dt*Math.min(30,(AV.cast-5)*8);c7Move(AV.barge,d,0);AV.barge.fy=38;if(AV.aboard){c7Move(AV.aboard,d,0);AV.aboard.fy=39.4}for(const id of['avap0','avap1','avap2']){const n=c7N(id);if(n){n.rx+=d/TW;n.x=Math.min(MW-1,Math.round(n.rx))}}if(AV.cast<5.1&&!AV.wave){AV.wave=1;avSay('avap0','Bye, Beren! I\'m going to see a WHALE!',4)}if(AV.barge.x>TX(MW+3)){props=props.filter(p=>p!==AV.barge&&p!==AV.aboard);AV.barge=AV.aboard=null;for(const id of['avap0','avap1','avap2']){const n=c7N(id);if(n)n.gone=1}}}}
 if(cutscene||dlg||fadeT>0||!P)return;
 // it comes when it comes: sooner if he goes to look, but it does not wait for him
 if(flags.toothGiven&&!flags.tag){if(P.x>=21&&P.y>=32||AV.t-AV.gave>70)avBreath()}
 if((AV.bk-=dt)<=0){AV.bk=13+fr()*8;const b=flags.berenMet?[['avq2','Is that somebody\'s baby?'],['avflour','Mind the flour. It\'s all I\'ve got.'],['avq0','She\'s done another step.']]:[['avap1','They\'re MY tongs.'],['avq0','Which one of you is last?'],['avflour','She does a proper job.'],['avq3','I LIVE here.']],q=b[Math.floor(fr()*b.length)],n=c7N(q[0]);if(n&&Math.hypot(n.x-P.x,(n.y-P.y)*.7)<13)avSay(q[0],q[1],3.4)}
 if(flags.berenMet&&!flags.tubed&&P.y<27&&P.y>17&&(AV.cy=(AV.cy||0)-dt)<=0){AV.cy=6;avCry(.35)}});
// a model off its floor: h above the ground plane
function avLift(p,h){const I=p.m3M;if(!I)return;p.up=h;const x=p.x,y=p.y;p.m3M=undefined;p.x=x;p.y=y;p._id=0;p3Get(p)}
Object.assign(FL,{avweigh:{n:'The Weighbridge',d:()=>'Nothing goes up the mountain or down it without being written in that man\'s hand.',acts:[]},avsacks:{n:'Split Flour',d:()=>'What was saved. It is not much.',acts:[]},avchest:{n:'A Tool Chest',d:()=>'Six names burned into the lid. None of them can shut it.',acts:[]},avboard:{n:'The Towboard',d:()=>'One plank, wet.',acts:[]}});
