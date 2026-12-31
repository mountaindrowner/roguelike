// ================= Rowcross and the washing green: C02.3, The far end of the line (STORY.md) =================
// Rowcross is a place of its own, reached by steps in Tumbledown's north-east meadow: the meadow is too small for a river and two
// rows of houses, and lies behind the workshop roof. Nell's little house stands on open grass beside the washing line that was
// already there. Everything new in Tumbledown is laid over bare grass (RWNEW); the rows in 69_rows.js are as they were.
// Quest `line`: 0 Nell has gone ahead · 1 the note is yours to send · 2 hang the sheets · 3 see her house · 4 done.
// Kept for later chapters: flags.bridgeTested (both teams answered), flags.floatseen (the upper peg), flags.table8, flags.cakeDay.
for(const id of['rowcross','nellhouse'])C3MAPS.add(id);

// ---------- the paint ----------
const RWFONT={R:'110101110101101',O:'010101101101010',W:'101101101111101',C:'011100100100011',S:'011100010001110',E:'111100110100111',N:'110101101101101',L:'100100100100111'};
function rwText(p,s,x,y,c){[...s].forEach((ch,i)=>{const f=RWFONT[ch];if(f)for(let k=0;k<15;k++)if(f[k]==='1')p(x+i*4+k%3,y+(k/3|0),c)})}
// one wood, painted across the backs of four cupboard doors: each door is its own strip of it
function rwWood(g,F,P,ox,w,h,seed){const R=rng(seed);for(let y=0;y<h;y++)F(0,y,w,1,y<h*.3?b3C('#9cc0a4',1-y/h*.5):y<h*.62?b3C('#5e8e74',1.1-y/h*.4):b3C('#3e5a30',1.25-y/h*.4));
  const all=[];for(let i=0;i<34;i++)all.push([R()*110-6,R(),R()]);all.sort((a,b)=>a[1]-b[1]);
  for(const[X,d,q]of all){const x=Math.round(X-ox),near=d,base=Math.round(h*(.58+.36*near)),tw=1+Math.round(near*2.4),c=b3C(near<.4?'#4e7864':near<.75?'#4a4a34':'#2e2418',1);if(x<-16||x>w+16)continue;F(x,Math.round(h*.12),tw,base-Math.round(h*.12),c);if(near>.6)F(x,Math.round(h*.12),1,base-Math.round(h*.12),b3C(c,1.5));
    const lc=near<.4?['#6e9e80','#7eae8c']:near<.75?['#3e7044','#588c50']:['#2c5a34','#e89ab0'];for(let k=0;k<16;k++){const a=R()*6.3,r=(3+near*7)*Math.sqrt(R());F(Math.round(x+Math.cos(a)*r*1.2),Math.round(h*(.12+.1*q)+Math.sin(a)*r*.7),2+(R()*2|0),2,lc[R()<.7?0:1])}}
  for(let i=0;i<26;i++)P(R()*w|0,h*(.7+.28*R())|0,R()<.5?'#e8c85a':'#f0a0b8')}
function rwTextures(){const T=(n,c,r)=>b3Tex(n,c,r),B=b3Paint;
  for(let i=0;i<4;i++)T('nl_door'+i,B(22,44,51+i,({g,F,P})=>{rwWood(g,F,P,i*24,22,44,77);
    if(i===3){F(4,24,14,12,'#e4d8b4');F(3,26,1,8,'#cfc296');F(18,25,1,9,'#cfc296');F(6,26,9,1,'#5a3a2a');F(6,28,6,1,'#5a3a2a');F(6,31,3,3,'#8a2a22');F(11,31,1,3,'#8a2a22');F(13,31,1,3,'#8a2a22')}
    F(0,0,22,1,'#7a5230');F(0,43,22,1,'#4a2e1a');F(0,0,1,44,'#7a5230');F(21,0,1,44,'#4a2e1a');F(1,6,3,2,'#2a2624');F(1,36,3,2,'#2a2624')}));
  T('nl_back',B(22,44,56,({F,P,R})=>{for(let b=0;b<4;b++){F(b*6,0,6,44,['#8a6844','#94704a','#80603e','#8e6a46'][b]);F(b*6,0,1,44,'#4e3620')}for(let i=0;i<60;i++)P(R()*22|0,R()*44|0,'#725436');F(1,5,20,4,'#6e4e30');F(1,35,20,4,'#6e4e30');for(let i=0;i<26;i++)F(2+i*.65|0,9+i,4,1,'#6e4e30');F(1,5,20,1,'#a88460');F(1,35,20,1,'#a88460')}));
  T('nl_sun',B(44,44,57,({g,F,P,R})=>{g.clearRect(0,0,44,44);const C=(x,y,r,c)=>{for(let yy=0;yy<44;yy++)for(let xx=0;xx<44;xx++)if(Math.hypot(xx+.5-x,yy+.5-y)<r){g.fillStyle=typeof c==='function'?c(xx,yy):c;g.fillRect(xx,yy,1,1)}};
    C(22,22,21.6,'#7a4414');C(22,22,20.4,(x,y)=>{const a=Math.atan2(y-22,x-22),r=Math.hypot(x-22,y-22);return r<9?(R()<.2?'#ffe888':'#f8d048'):Math.sin(a*12)>0?(R()<.15?'#f8c850':'#eeb030'):(R()<.15?'#e08c28':'#d47a20')});
    F(17,19,2,3,'#6a3410');F(25,19,2,3,'#6a3410');F(18,26,8,1,'#6a3410');F(17,25,1,1,'#6a3410');F(26,25,1,1,'#6a3410');
    // the bite: three scoops of teeth out of the rim
    g.globalCompositeOperation='destination-out';for(const[x,y]of[[34,7],[41,14],[28,2],[40,4]]){g.beginPath();g.arc(x,y,6.6,0,6.3);g.fill()}g.globalCompositeOperation='source-over'}));
  T('doorN',B(26,46,58,({g,F,P})=>{// a wood at sunrise, bold enough to read from the green
    for(let y=0;y<46;y++)F(0,y,26,1,y<12?'#f4d888':y<20?'#f0bc78':y<27?'#9cc08c':y<36?'#5e9658':'#3e7444');F(16,7,6,6,'#fff2c0');F(17,6,4,8,'#fff2c0');
    for(const[x,h,c,d]of[[6,8,'#2e7a4a','#54a864'],[13,14,'#3a8a52','#6cbc70'],[20,11,'#2a6a46','#4c9c60']]){F(x,h,2,32-h,'#5a3420');for(const[a,b,w,q]of[[-4,2,10,5],[-3,-1,8,4],[-2,-4,6,4]])F(x+a,h+b,w,q,c);F(x-3,h-1,4,2,d);F(x-2,h+3,3,2,d);F(x-1,h-4,3,1,d)}
    for(const[x,y,c]of[[4,34,'#ffd860'],[9,38,'#f498b0'],[15,35,'#f498b0'],[21,39,'#ffd860'],[12,42,'#fff0d0'],[6,41,'#f498b0']]){F(x,y,2,2,c)}F(0,0,26,2,'#8e6238');F(0,0,2,46,'#8e6238');F(24,0,2,46,'#4e321c');F(2,22,22,1,'#4e321c');F(19,24,3,3,'#e8c050');P(19,24,'#fff0a8')}));
  T('rw_sign',B(42,11,59,({F,P,R})=>{F(0,0,42,11,'#8a6038');for(let i=0;i<40;i++)P(R()*42|0,R()*11|0,'#7a5230');F(0,0,42,1,'#b08450');F(0,10,42,1,'#4a2e1a');rwText(P,'ROWCROSS',5,3,'#2a180c')}));
  // last summer's flood: brown to the stain, and the inspector's white line a hand below it
  T('rw_flood',B(32,40,60,({F,P,R})=>{for(let r=0;r<5;r++){let x=-((R()*8)|0);while(x<32){const w=7+(R()*6|0),wet=r>=2;F(x,r*8,w,8,'#4a4238');F(x+1,r*8+1,w-1,7,b3C(wet?'#7a6446':'#a0988a',.9+R()*.2));x+=w}}F(0,15,32,1,'#54401f');F(0,16,32,1,'#6a5230');for(let i=0;i<32;i++)if(R()<.5)P(i,17+(R()*3|0),'#5e4828');F(2,22,10,1,'#f4f0e4');F(2,20,1,5,'#f4f0e4');F(11,20,1,5,'#f4f0e4')}))}
{const t0=p3Textures;p3Textures=function(){t0();rwTextures()}}
Object.assign(B3MAT,{nl_back:6,nl_sun:6,doorN:6,rw_sign:6,rw_flood:5,nl_door0:6,nl_door1:6,nl_door2:6,nl_door3:6});
KTDOOR.N={tex:'doorN',w:26,h:46};

// ---------- the models ----------
// what moves: the gate (0 down, 1 up), the note and the basket (how far over the river, -1 near to 1 far; null: not there)
const RWS={gate:0,want:0,note:null,bask:null,full:0,turn:0,seq:null,idle:4,say:3,said:0,up:0};
const rwSag=u=>35-5*(1-u*u);// the line hangs lowest over the middle of the river
ktMore({
 rwsteps:{n:'Steps down',g:'Water & camp',f(M,{x,z}){const b=z-23,f=z-1;for(const a of[-1,1]){b3Box(M,'stoneD',a<0?x-15:x+11,a<0?x-11:x+15,0,6,b,f,{top:'stone'});p3Post(M,'wood',x+a*17,f-4,3,0,50)}b3Box(M,'stoneD',x-15,x+15,0,6,b-3,b,{top:'stone'});
   for(let i=0;i<5;i++)b3Q(M,'stone',[x-11,.4,f-i*4],[x+11,.4,f-i*4],[x+11,.4,f-i*4-3.4],[x-11,.4,f-i*4-3.4],22,3,{sh:[1,.78,.58,.4,.24][i],ref:[x,-9,z]});b3Q(M,'soot',[x-11,.2,f],[x+11,.2,f],[x+11,.2,b],[x-11,.2,b],8,8,{sh:.1,ol:false,ref:[x,-9,z]});
   b3Box(M,'wood',x-21,x+21,46,48.6,f-5.4,f-2.6,{});for(const a of[-14,14])b3Box(M,'p_rope',x+a-.5,x+a+.5,43,46,f-4.5,f-3.5,{});b3Box(M,'woodL',x-21,x+21,32,43,f-5,f-3.4,{});p3Q(M,'rw_sign',[x-21,32,f-3.2],[x+21,32,f-3.2],[x+21,43,f-3.2],[x-21,43,f-3.2],{ref:[x,36,f-20]})}},
 rwdeck:{n:'Bridge deck',g:'Water & camp',flat:1,f(M,{x,z,v}){const c=z-12;b3Box(M,'planks',x-12,x+12,2,4.6,c-12,c+12,{top:'planks'});const s=v?1:-1;for(const q of[-9,3])p3Post(M,'wood',x+q,c+s*10.5,2.4,0,16);b3Box(M,'woodL',x-12,x+12,13,15,c+s*10.5-1,c+s*10.5+1,{});b3Box(M,'wood',x-12,x+12,7.4,8.6,c+s*10.5-.6,c+s*10.5+.6,{});if(v)b3Box(M,'wood',x-12,x+12,-1,2.4,c+9,c+12,{})},vs:2},
 // three heavy leaves in a timber frame, lifted by a turning drum above
 rwgate:{n:'Flood gate',g:'Water & camp',f(M,{x,z}){const c=z-12;M.ref=[x,20,c-30];for(const a of[-1,1]){b3Box(M,'stoneD',a<0?x-94:x+80,a<0?x-80:x+94,0,20,c-10,c+9,{top:'stone'});b3Box(M,'wood',x+a*85-3.4,x+a*85+3.4,20,54,c-4,c+4,{})}
   for(const a of[-28,28]){b3Box(M,'stoneD',x+a-5,x+a+5,0,5,c-8,c+8,{top:'stone'});b3Box(M,'wood',x+a-2.6,x+a+2.6,5,52,c-3,c+3,{})}b3Box(M,'wood',x-90,x+90,50,54.6,c-4,c+4,{top:'woodL'});b3Box(M,'woodL',x-84,x+84,44,45.6,c-5,c-3.6,{});
   for(const a of[-1,1])p3Beam(M,'wood',[x+a*85,36,c],[x+a*70,50,c],2.6);
   M.vx=[[x-94,0,c+10],[x+94,56,c-6]];M.dyn=D=>{D.ref=[x,20,c-30];const h=1+RWS.gate*25;for(let i=0;i<3;i++){const m=x-56+i*56,w=i===1?25:24;b3Box(D,'planks',m-w,m+w,h,h+20,c-1.6,c+1.6,{});for(const q of[2,16])b3Box(D,'p_iron',m-w,m+w,h+q,h+q+2,c+1.6,c+2.4,{});for(const a of[-14,14])b3Box(D,'p_rope',m+a-.6,m+a+.6,h+20,50,c-.6,c+.6,{});
     const t=RWS.gate*9+i;p3LogX(D,'woodL','p_logE',m-17,m+17,58,c,3);for(let k=0;k<3;k++){const q=t+k*2.094;p3Beam(D,'p_iron',[m+19,58,c],[m+19,58+Math.sin(q)*7,c+Math.cos(q)*7],1.6)}}}}},
 // a keeper's post: an iron handle, and the little window that shows the other side has answered
 rwkey:{n:'Keeper\'s handle',g:'Water & camp',f(M,{x,z,s,v}){const c=z-9;kbx(M,'stoneD',x,c,18,14,0,6,{top:'stone'});kbx(M,'wood',x,c,10,9,6,28);kbx(M,'p_iron',x,c,12,11,25,30);p3LogZ(M,'k_gold','k_gold',x,20,c+4.4,c+5.6,3);const a=v?-.35:.95;p3Beam(M,'p_iron',[x,28,c+1],[x+Math.cos(a)*18,28+Math.sin(a)*18,c+1],3);kbx(M,'k_rug',x+Math.cos(a)*19,c+1,5.4,5.4,25.4+Math.sin(a)*18,31+Math.sin(a)*18)},vs:2},
 rwpost:{n:'Line post',g:'Water & camp',f(M,{x,z,v}){const c=z-12;kbx(M,'stoneD',x,c,9,9,0,4,{top:'stone'});p3Post(M,'wood',x,c,4,4,44);p3Beam(M,'wood',[x+(v?9:-9),4,c-2],[x,24,c],2.4);b3Box(M,'wood',x-9,x+9,40,42.4,c-1.6,c+1.6,{});p3LogZ(M,'woodL','p_logE',x,36,c-2.4,c+3.4,5);kbx(M,'p_wicker',x+(v?5:-5),c+6,8,6,0,6);kbx(M,'canvas',x+(v?5:-5),c+6,6,4,6,7.4)},vs:2},
 // a loop of clothesline over the river: a few things drying at each end, and letters going across between them
 rwline:{n:'The line',g:'Water & camp',f(M,{x,z}){const c=z-12,L=96,P=(u,d)=>[x+u*L,rwSag(u)+d,c];M.ref=[x,20,c-30];for(const d of[4,-1])for(let i=0;i<12;i++)p3Beam(M,'p_rope',P(-1+i/6,d),P(-1+(i+1)/6,d),1.7);
   const H=(u,w,h,t)=>{const y=rwSag(u)-1.4,a=x+u*L;b3Q(M,t,[a-w/2,y-h,c+.6],[a+w/2,y-h,c+.6],[a+w/2,y,c+.4],[a-w/2,y,c+.4],w,h,{ref:[a,y,c-20]});b3Q(M,t,[a+w/2,y-h,c-.6],[a-w/2,y-h,c-.6],[a-w/2,y,c-.4],[a+w/2,y,c-.4],w,h,{ref:[a,y,c+20]})};
   H(-.8,9,14,'p_cloth');H(-.68,8,10,'k_quilt');H(-.56,7,12,'canvas');H(.6,9,12,'k_rug');H(.74,10,15,'canvas');H(.86,6,9,'p_cloth');
   M.vx=[[x-L-6,44,c],[x+L+6,8,c]];M.dyn=D=>{D.ref=[x,20,c-30];for(const e of[-1,1])for(let k=0;k<2;k++){const a=RWS.turn+k*1.571;p3Beam(D,'p_iron',[x+e*L+Math.cos(a)*4,36+Math.sin(a)*4,c+4],[x+e*L-Math.cos(a)*4,36-Math.sin(a)*4,c+4],1)}
     if(RWS.note!=null){const u=RWS.note,a=x+u*L,y=rwSag(u)+3;kbx(D,'p_bone',a,c+1,5,.8,y-6,y)}
     if(RWS.bask!=null){const u=RWS.bask,a=x+u*L,y=rwSag(u)-1,b=y-18;for(const q of[-5,5])p3Beam(D,'p_rope',[a+q,b+8,c],[a,y,c],.9);kbx(D,'p_wicker',a,c,13,9,b,b+8);if(RWS.full){kbx(D,'canvas',a,c,11,7.4,b+8,b+11);kbx(D,'canvas',a-1,c,8,6,b+11,b+13)}}}}},
 // the little room at the end of the deck. Upper peg: the float, which calls out both teams. Lower peg: somebody's lunch
 rwgauge:{n:'The gauge room',g:'Water & camp',f(M,{x,z,v}){const b=z-22,f=z-2,F=(t,a,c,h0,h1,d)=>p3Q(M,t,[a,h0,f+d],[c,h0,f+d],[c,h1,f+d],[a,h1,f+d],{ref:[x,20,b-20]});M.ref=[x,20,b];b3Box(M,'stone',x-18,x+18,0,40,b,f,{});b3Q(M,'rw_flood',[x-18,0,f+.3],[x-2,0,f+.3],[x-2,40,f+.3],[x-18,40,f+.3],16,40,{ref:[x,20,b-20],ol:false});
   b3Box(M,'wood',x-1,x+16,0,35,f,f+1.4,{});F('doorP',x+.6,x+14.6,1,33,1.7);b3Box(M,'planks',x-20,x+20,40,43,b-2,f+4,{top:'planks'});b3Box(M,'wood',x-20,x+20,39,41,f+3,f+5,{});
   const p=x-24;p3Post(M,'wood',p,f-2,3,0,47);for(const h of[36,17])b3Box(M,'woodL',p-6,p,h,h+2,f-3,f-1,{});const h=v?31:9;p3Beam(M,'p_rope',[p-5,h+6,f-2],[p-5,37,f-2],.8);kbx(M,'k_rug',p-5,f-2,6,6,h,h+6);kbx(M,'canvas',p-5,f-2,6.3,6.3,h+2,h+3.6);p3Beam(M,'p_rope',[p-8.6,12,f+1],[p-3,18,f-1],.8);kbx(M,'p_cloth',p-8.6,f+1.6,7,6,6,12);p3Tip(M,'p_cloth',p-8.6,f+1.6,5,12,15)},vs:2},
 // the river's edge: `v` is which bank (0 near, 1 far) and twice how many more tiles it runs on, toward us
 rwquay:{n:'Quay stones',g:'Water & camp',f(M,{x,z,v}){const a=v&1?x-13:x+5,b=v&1?x-5:x+13,n=(v>>1)+1;for(let i=0;i<n;i++)b3Box(M,i%2?'stoneD':'stone',a,b,0,4.4,z-24+i*24,z-.4+i*24,{top:'stone'})},vs:2},
 rwboat:{n:'The race boat',g:'Water & camp',f(M,f){KTPROP.boat.f(M,f);const{x,z}=f,c=z-9;p3Post(M,'wood',x-9,c,1.6,8,40);b3Q(M,'p_val',[x-8,30,c],[x+9,29,c+1],[x+9,39,c+1],[x-8,40,c],17,10,{ref:[x,30,c-20],ol:false});b3Q(M,'p_val',[x+9,29,c],[x-8,30,c-1],[x-8,40,c-1],[x+9,39,c],17,10,{ref:[x,30,c+20],ol:false})}},
 // Nell's house
 pdoor:{n:'Painted door',g:'Indoors',f(M,{x,z,v}){const b=z-23;const t=v===4?'nl_back':'nl_door'+v;b3Q(M,t,[x-11.6,0,b+8],[x+11.6,0,b+8],[x+11.6,45,b+2],[x-11.6,45,b+2],22,44,{ref:[x,20,b-20],ol:false});b3Box(M,'wood',x-11.6,x+11.6,44.4,46,b+.6,b+2.6,{});for(const a of[-1,1])b3Q(M,'wood',[x+a*11.7,0,b+(a>0?8:5)],[x+a*11.7,0,b+(a>0?5:8)],[x+a*11.7,45,b+(a>0?0:2)],[x+a*11.7,45,b+(a>0?2:0)],3,45,{ref:[x,20,b],ol:false})},vs:5},
 bitesun:{n:'A sun with a bite out',g:'Indoors',f(M,{x,z}){const b=z-23;p3Q(M,'nl_sun',[x-21,1,b+13],[x+21,1,b+13],[x+21,42,b+3],[x-21,42,b+3],{ref:[x,20,b-20]});for(const a of[-9,9])b3Box(M,'wood',x+a-1,x+a+1,0,30,b+1,b+3,{})}},
 longtable:{n:'The long table',g:'Indoors',big:1,f(M,{x,z,v}){const c=z-10;for(const a of[-1,1]){for(const q of[-6,6])kbx(M,'wood',x+a*40,c+q,3,3,0,12);kbx(M,'wood',x+a*40,c,2.4,12,3,5)}kbx(M,'wood',x,c,80,2,3.4,5.4);kbx(M,'woodL',x,c,96,20,12,14.4);
   if(v)for(let i=0;i<8;i++)kbx(M,'k_bread',x-34+(i%4)*22,c+(i<4?-5:5),6,5,14.4,17.6);else{kbx(M,'p_pot',x-12,c-3,4,4,14.4,18);kbx(M,'k_rug',x-12,c-3,2.8,2.8,18,18.6);kbx(M,'canvas',x+12,c,20,13,14.4,15);kbx(M,'p_water',x+12,c,16,9,15,15.3)}kcandle(M,x+30,c-5,14.4)},vs:2},
 paintpots:{n:'Paint pots',g:'Indoors',f(M,{x,z}){const c=z-8;kbx(M,'woodL',x,c,20,12,9,11);for(const a of[-8,8])kbx(M,'wood',x+a,c,2,10,0,9);[['k_rug',-6,-2],['p_water',0,-3],['k_gold',6,-1],['p_leaf',-3,3]].forEach(([t,a,b])=>{p3Drum(M,'p_iron',null,x+a,c+b,2.4,2.6,11,15.4);kbx(M,t,x+a,c+b,3.4,3.4,14.6,15.8)});p3Beam(M,'woodL',[x+5,12,c+3],[x+9,24,c+1],1.1);kbx(M,'p_pot',x-7,c+7,5,5,0,5)}}});

// ---------- Rowcross ----------
const rwWater=e=>Object.assign(e,{m:3});
const rwSay=(n,s)=>({n,door:{say:s}});
const rwHouse=(k,x,y,rot,o)=>ktHouse(k,x,y,Object.assign({w:3,dep:4,rot},o));
MAPS.rowcross={id:'rowcross',name:'Rowcross',sub:'Two rows of houses, one river',bio:'village',tier:1,key:0,wisps:3,water:['#54402a','#5a452d','#624c32','#72593a','#937850'],
 rows:[
 "TTTTTTTTTTT~~~~~~~TTTTTTTTTTT",
 "TTTTTTTTTTT~~~~~~~TTTTTTTTTTT",
 "TTT,,,,,,Tar~~~~~~AT,,,,,,TTT",
 "TTTT,,,,,,,~~~~~~r,,,,,,,,TTT",
 "TTT,,,,,=,,~~~~~~~,,,,,,,,TTT",
 "TTT,,,,,=,,~q~~~~~,,,,,,,,TTT",
 "TTT,,,,,=,,~~~~~~~,,===,,,TTT",
 "TTT,,,,,=,a~~~~~~~A,=,,,,,TTT",
 "TTT,,,,l=,,r~~~~~~,,=,,,,TTTT",
 "TTTv,,,,=,,~~~~~~~,,=,,,,,TTT",
 "TTT,,,,,=,,~~~~~~~,,=l,,,,TTT",
 "TTT,,,,,=,k~~~G~~~K,=,,,,,TTT",
 "TTT,,,,,===nnnnnnn===,,,,,TTT",
 "TTTT,,,,===mmmmmmm===,,,,vTTT",
 "TTT,,,,u=,b~~~~~~~A,=c,,,,TTT",
 "TTT,,,,,=,g~~~~~~r,,=,,,,,TTT",
 "TTT,,,,,=,,~~~~~~~,,=,,,,,TTT",
 "TTT,,,,,=,,~~~~~~~,,=,,,,,TTT",
 "TTT,,,,,=,p~~~L~~~P,=,,,,TTTT",
 "TTT,,,,,=,,~~~~~~~D,=,,,,,TTT",
 "TTTT,,,l=,b~~~~~B~,,=l,,,,TTT",
 "TTT,,,,,=,,r~~~~~~,,=,,,T,TTT",
 "TTT,,,,,=,,~~~~~~r,,,,,,,,TTT",
 "TTTTTTs,=,,~~~~~~~TTTTTTTTTTT",
 "TTTTTT,,=,,~~~~~~~TTTTTTTTTTT",
 "TTTTTT,xxx,~~~~~~~TTTTTTTTTTT"],
 legend:{x:exitTo('town','rowcross'),T:ktTree('willow','oak','goldwillow','birch','willow','hazel'),
  n:Object.assign({t:'bridge',path:1},ktProp('rwdeck')),m:Object.assign({t:'bridge',path:1},ktProp('rwdeck',{v:1})),G:rwWater(ktProp('rwgate',{big:1,solid:0})),L:rwWater(ktProp('rwline',{big:1,solid:0})),
  p:ktProp('rwpost'),P:ktProp('rwpost',{v:1}),k:ktProp('rwkey'),K:ktProp('rwkey'),g:ktProp('rwgauge',{big:1,dye:{doorP:'#c4241c'}}),a:ktProp('rwquay',{v:8,solid:0,big:1}),b:ktProp('rwquay',{v:10,solid:0,big:1}),A:ktProp('rwquay',{v:9,solid:0,big:1}),D:ktProp('rwquay',{v:7,solid:0,big:1}),
  B:rwWater(ktProp('rwboat',{solid:0})),q:rwWater(ktProp('boat',{solid:0})),l:ktProp('lamppost',{as:'lamp',lamp:'w',lh:40,r:4}),r:rwWater(gvPlant('reeds',['cattail','reeds','waterflag'],{solid:0})),
  s:pr(SIGN,'sign'),u:ktProp('barrels'),c:ktProp('crates'),v:gvPlant('bush',['hydrangea','rose','lilac'],{solid:1})},
 bld:[ktHouse('boathouse',22,5,{n:'The Flood Shelter',lit:1,r:{dye:{boardW:'#b8a07a'}},door:{say:'Cots, blankets and a stove. The sheets go out on the line.'}}),
  rwHouse('cottage',5,7,1,{n:'A house on the near side',r:{box:0,dye:{tile:'#5a7a8e',plaster:'#e8dcc0'}}}),
  rwHouse('townhouse',5,12,1,{n:'A house on the near side',r:{dye:{slate:'#6a5a8a',k_brick:'#b87850'}}}),
  rwHouse('cottage',5,18,1,{n:'A house on the near side',r:{cover:'shingle',box:0,dye:{shingle:'#6a7a5a',plaster:'#d8c8b0'}}}),
  rwHouse('cottage',23,11,-1,{n:'A house on the far side',r:{box:0,dye:{plaster:'#e4c8a8'}}}),
  rwHouse('townhouse',23,17,-1,{n:'A house on the far side',r:{dye:{slate:'#8a4a3a',plaster:'#d0d4c0'}}}),
  ],
 grow:[['marsh',9,2,2,8,.8],['garden',3,8,1,1,1],['meadow',3,19,5,3,1.1],['garden',21,12,2,2,1.2],['meadow',21,18,5,4,1.2],['kitchen',6,13,2,2,1],['meadow',4,2,5,2,1.2],['marsh',18,19,2,3,.9]],
 spawns:{start:[8,24]},
 firstVisit(){later(1.1,()=>{if(Q('line')<0)tockSay('Two rows of houses, and a clothesline between them. They post letters on it.')})},
 onLoad(){Object.assign(RWS,{gate:0,want:0,note:null,bask:null,full:0,seq:null,idle:4,say:2,up:0});questTick();for(const n of npcs){if(n.id==='farkeep')turnTo(n,-1,1);if(n.id==='nearkeep')turnTo(n,1,1)}}};
MAPS.nellhouse={id:'nellhouse',name:'Nell\'s House',sub:'The house with the painted doors',bio:'inside',indoor:1,tier:1,key:5,wisps:0,
 rows:["###################","###################","##.abcf.h.S.P##.e.#","##............#...#","##................#","#...iL%%%j....#...#","#.............#####","#............######","##....dd....#######","####......#########"],
 legend:{e:pr(BED,'bed'),h:pr(HEARTH,'hearth',{anim:1,lamp:'f',lh:8,r:4}),a:ktProp('pdoor'),b:ktProp('pdoor',{v:1}),c:ktProp('pdoor',{v:2}),f:ktProp('pdoor',{v:3}),S:ktProp('bitesun',{big:1}),P:ktProp('paintpots'),
  L:ktProp('longtable',{big:1,dx:36}),'%':{m:5},i:ktProp('chair'),j:ktProp('chair'),d:exitTo('town','nell')},
 spawns:{start:[6,7]},
 onLoad(){for(const p of props){if(p.kind==='pdoor'&&p.tx===6&&flags.sawdoor)rwLook(p,4);if(p.kind==='longtable'&&rwCake())rwLook(p,1)}}};
// one big room for the table, with a bow in the near corner, and a small bedroom up a step
RMSET.nellhouse={H:78,rail:22,low:'rm_panel',up:'plaster',post:[2,7.4,9.7,14],beams:1,floor:'board',win:[[[1,4,'nw']],[13.2],[[18,3,'e']]],lamps:[[6.5,5]],zone:[[14,2,17,5,'parq']],cut:[[1,4],[1,8],[13,7],[12,8]],lv:['','','...............222','...............222','..............1222','...............222']};
INDOOR.nellhouse={rugs:[[5,4,4,3,'#4a6a5a','#e0b060']],windows:[],lanes:[[6.5,8,6.5,6],[3,3,16,4]]};

// ---------- in Tumbledown: the way down, and Nell's house, over bare grass and nowhere else ----------
const RWNEW=(()=>{const L=[];for(let y=3;y<13;y++)L.push([41,y,'=']);L.push([41,2,'J']);for(let y=14;y<18;y++)L.push([8,y,'=']);for(let x=4;x<8;x++)L.push([x,17,'=']);return L})();
{const M=MAPS.town,R=M.rows.map(r=>[...r]);for(const[x,y,c]of RWNEW){if(R[y][x]!==','&&R[y][x]!=='.')throw new Error('something already stands at '+x+','+y+': '+R[y][x]);R[y][x]=c}
 for(let y=14;y<17;y++)for(let x=3;x<6;x++)if(R[y][x]!==','&&R[y][x]!=='.')throw new Error('something already stands at '+x+','+y+': '+R[y][x]);M.rows=R.map(r=>r.join(''));
 M.legend.J=Object.assign(exitTo('rowcross','start'),ktProp('rwsteps',{solid:0,big:1}));
 M.bld.push(ktHouse('cottage',4,16,{n:'The house with the painted doors',lit:1,w:3,nolane:1,r:{w:3,door:'N',win:'B',box:0,H:60,cover:'tile',dye:{tile:'#5a8a7a',shutA:'#d89a3a',plaster:'#efe0c4'}},door:{to:'nellhouse',at:'start',when:()=>Q('line')>=3,no:'A wood, painted on a door. It is locked.'}}));
 Object.assign(M.spawns,{rowcross:[41,3],nell:[4,17]});M.nolane=['nell']}// her yard is a dead end: nobody's short cut runs through the washing

// ---------- who is here ----------
Object.assign(PX_NPC,{nearkeep:'nearkeep',farkeep:'farkeep',lunchman:'lunchman',nellrow:'nettle',nellgreen:'nettle',nellhome:'nettle'});
const rwCake=()=>!!flags&&flags.cakeDay&&dayNum()>flags.cakeDay;
// Nell is in one place at a time
function nellAt(){const l=Q('line');if(l===0||l===1)return'row';if(l===2)return flags.millwalk===1&&!flags.shadowmark?'mill':'green';if(l===3)return'house';if(l>=4&&!flags.hour_home&&(rwCake()&&!flags.table8||isNight()))return'house';return'hall'}
{const n=NPCS.find(q=>q.id==='nettle'),t0=n.talk;n.when=()=>nellAt()==='hall';n.talk=function(o){const c=t0.call(this,o);if(!flags.met_nettle||Q('line')>=0||flags.hour_home)return c;
  const ask={ln:{t:'The new watch beds have no sheets. Rowcross has some, across the river. You carry the basket.',go:'ln2'},ln2:{t:'Steps go down past the workshop, in the far meadow. I\'ll be by the line.',do:()=>{qset('line',0);rwGone('nettle')}}};
  if(c.ok&&!flags.nettle_ok)c.ok.o=[['Anything to do here first?','ln'],['I\'ll find her.',null]];else if(flags.nettle_ok&&c.a)c.a.o=[['Anything to do here?','ln'],...(c.a.o||[['Goodbye',null]])];
  return Object.assign(c,ask)}}
function rwGone(id){later(1.2,()=>{const n=npcs.find(q=>q.id===id);if(n&&!dlg){fadeT=1;fadeFn=()=>{n.gone=1}}else if(n)n.gone=1})}
NPCS.push(
{id:'nearkeep',name:'The near keeper',map:'rowcross',still:1,x:9,y:11,spr:()=>S.gob[2],talk(){
  if(flags.bridgeTested)return{start:'a',a:{t:pick(['He was late again. You saw him.','Works first time, every time. It\'s him that doesn\'t.'])}};
  return{start:'a',a:{t:'We won the footrace. Ask anyone on this side.',o:[['Where was the finish?','b'],['Goodbye',null]]},b:{t:'In a boat.'}}}},
{id:'farkeep',name:'The far keeper',map:'rowcross',still:1,x:19,y:11,face:-1,spr:()=>S.gob[1],talk(){
  if(flags.bridgeTested)return{start:'a',a:{t:pick(['I pull when I\'m ready.','I answered, didn\'t I?'])}};
  return{start:'a',a:{t:'The boat was on our side when they started.',o:[['And at the end?','b'],['Goodbye',null]]},b:{t:'Boats move.'}}}},
{id:'lunchman',name:'An old man',map:'rowcross',still:1,x:9,y:16,spr:()=>S.gob[0],talk(){return{start:'a',a:{t:'The top peg calls out both sides of the bridge.',o:[['And the bottom one?','b']]},b:{t:'That\'s my lunch.'}}}},
{id:'nellrow',name:'Nell',map:'rowcross',still:1,x:9,y:20,when:()=>nellAt()==='row',spr:()=>S.gob[3],talk(){
  if(Q('line')<1)return{start:'a',a:{t:'They\'re arguing about the footrace. The finish was in a boat. The boat changed banks.',go:'b'},b:{t:'Put this on the line, would you?',do:()=>{qset('line',1)}}};
  return{start:'a',a:{t:'On the line. It goes over by itself.'}}}},
{id:'nellgreen',name:'Nell',map:'town',still:1,nolane:1,x:5,y:20,when:()=>nellAt()==='green',spr:()=>S.gob[3],talk(){return{start:'a',a:{t:'You tie the ends. I\'ll hang.',o:[['Tie them','b'],['Not yet',null]]},b:{who:'narr',t:'You tie both ends of the line.',do:()=>{later(.1,rwKnots)}}}}},
{id:'nellhome',name:'Nell',map:'nellhouse',still:1,x:10,y:4,when:()=>nellAt()==='house',spr:()=>S.gob[3],talk(){
  if(rwCake()&&!flags.table8)return{start:'a',a:{who:'narr',t:'She has cut the cake into eight little squares and set them well apart.',o:[['What\'s the table for?','b']]},b:{t:'Painting seas.',do:()=>{flags.table8=1;heal(12)}}};
  if(Q('line')===3)return{start:'a',a:{t:'I made scenery. Before he went Still.'}};
  return{start:'a',a:{t:pick(['Mind the wet ones.','Trees are easy. It\'s the gaps.'])}}}});

// ---------- the journal, the marks and the way there ----------
QUESTS.line={n:'The Far End of the Line',st:[{t:'Carry the basket to Rowcross. The steps down are in the meadow past Tobin\'s workshop.'},{t:'Put Nell\'s note on the line, by the near bank.'},{t:'Hang the sheets with Nell, on the green beside the Mudfoot House.'},{t:'Look round the house with the painted doors.'},{t:'Nell paints scenery.'}]};
function rwGoal(){const l=Q('line');if(l<0||l>3||flags.hour_home)return null;return l===0?{map:'rowcross',npc:'nellrow',label:'Nell'}:l===1?{map:'rowcross',x:10,y:18,label:'The line'}:nellAt()==='mill'?{map:'road',npc:'nellmill',label:'The mill wall'}:l===2?{map:'town',npc:'nellgreen',label:'Nell'}:{map:'nellhouse',npc:'nellhome',label:'Nell'}}
function rwMark(id){if(id==='nettle')return flags.nettle_ok&&Q('line')<0&&!flags.hour_home?['ex','#f0e6c8',0]:null;if(id==='nellrow')return Q('line')===0?['ex','#ffd23a',1]:null;if(id==='nellgreen')return['q','#ffd23a',1];if(id==='nellhome')return rwCake()&&!flags.table8?['ex','#f0e6c8',0]:null;return null}

// ---------- things to look at ----------
function rwLook(p,v){p.m3o=Object.assign({},p.m3o,{v});p.m3M=undefined;p._id=0;const k=p.m3k;p.img=()=>ktPic('p',k,{v,dye:p.m3o.dye})||S.pile}
const rwKey=far=>props.find(p=>p.kind==='rwkey'&&(p.tx>14)===far);
Object.assign(FL,{
 rwpost:{n:'The line',d:o=>o.tx>14?'The far end. The knot is older than the post.':'Letters, socks and gossip. It goes over by itself.',renew:1,acts:[{n:'Put the note on the line',r:'safe',cond:()=>Q('line')===1&&!RWS.seq,no:'You have nothing to send.',f:o=>{if(o.tx>14)return'Nell meant the other end.';later(.1,rwSend);return'Off it goes.'}}]},
 rwkey:{n:'Keeper\'s Handle',d:'It only works if somebody pulls the other one.',acts:[]},
 rwgate:{n:'Flood Gate',d:()=>flags.bridgeTested?'Two handles, two banks, one gate.':'It has not moved since the race.',acts:[]},
 rwline:{n:'The line',d:'A loop, so nothing is ever only going one way.',acts:[]},
 rwgauge:{n:'The Gauge Room',d:'A little room with a red door. The inspector\'s mark is a hand\'s width below last summer\'s stain.',renew:1,
  acts:[{n:'Lift the float to the top peg',r:'safe',f:o=>{flags.floatseen=1;rwLook(o,1);RWS.up=4;SFX.bell?SFX.bell():tone(880,.5,'triangle',.05,660);for(const id of['nearkeep','farkeep']){const n=wkNpc(id);if(n)turnTo(n,o.tx-n.x,1)}later(.7,()=>{cartBark('nearkeep','Is it up?',3)});later(1.6,()=>{cartBark('farkeep','Is it up?',3)});return'Both keepers reach for their handles.'}}]},
 rwboat:{n:'The Race Boat',d:'The finish line. It has a flag on it, and it is on the far side now.',acts:[]},
 pdoor:{n:'Cupboard Doors',d:'A whole wood, painted across the backs of four cupboard doors.',renew:1,acts:[{n:'Look under the paint',r:'safe',cond:()=>!flags.sawdoor,no:'She has turned that one to the wall.',f:o=>{later(.1,rwDoor);return'There is writing under the last one.'}}]},
 bitesun:{n:'A Sun',d:'The size of a cartwheel, with a bite out of its edge.',renew:1,acts:[{n:'"Goat?"',r:'safe',f:o=>{later(.1,()=>story([['nellhome','King. He wanted a moon as well.']],()=>{flags.sawsun=1;rwSeen()}));return''}}]},
 longtable:{n:'The Long Table',d:()=>flags.table8?'Two chairs. It seats eight.':'There is room for two chairs in here. The table is a good deal longer than that.',renew:1,acts:[{n:'Measure it with your forearm',r:'safe',cond:()=>!!flags.table8,no:'It is covered in wet sea.',f:()=>'It seats eight.'}]},
 paintpots:{n:'Paint',d:'Four kinds of green, and one red that has hardly been opened.',acts:[]}});

// ---------- the scenes ----------
function rwClank(n){noise(.09,.16,500);tone(150-n*20,.16,'square',.05,70)}
// the note goes over; the near keeper pulls; a beat later the far one answers; the gate rises and the sheets come back
function rwSend(){if(RWS.seq||Q('line')!==1)return;travel=null;cutscene='watch';turnTo(P,1,-1);const n=wkNpc('nellrow');if(n)turnTo(n,1,-1);RWS.note=-.92;RWS.idle=1e9;RWS.seq={t:0,i:0}}
// while the note goes over, the lens looks at the bridge, both banks of it
const rwCam=()=>RWS.seq?{rx:14,ry:14.4}:null;
const RWSEQ=[[1.9,()=>cartBark('nearkeep','Sheets. Nine.',3)],
 [3.1,()=>{const k=wkNpc('nearkeep');if(k)swing(k,1,0,0,3);rwLook(rwKey(false),1);rwClank(0)}],
 [4.9,()=>{const k=wkNpc('farkeep');if(k)swing(k,-1,0,0,3);rwLook(rwKey(true),1);rwClank(1)}],
 [5.2,()=>{RWS.want=1;noise(1.5,.07,220)}],
 [6.6,()=>{RWS.note=null;RWS.full=1;RWS.bask=.92}],
 [9.4,()=>{RWS.want=0;rwLook(rwKey(false),0);rwLook(rwKey(true),0);noise(.9,.05,180)}],
 [9.7,()=>{RWS.seq=null;RWS.bask=null;RWS.full=0;RWS.idle=12;cutscene=null;flags.bridgeTested=1;story([['narr','Nine sheets. "Why don\'t they pull together?"'],['nellrow','Because he\'s still angry about the boat.']],()=>{qset('line',2);toast('CARRYING','A basket of sheets','gold',4);if(!mwWalk())rwGone('nellrow')})}]];
function rwKnots(){travel=null;fadeT=1;fadeFn=()=>{clock+=3000;nextTick=Math.ceil(clock/100)*100+100;later(.7,()=>story([['narr','You tie them so well that Nell has to fetch a knife.'],['narr','She pays you with the corner of a broken ginger cake.',()=>heal(12)],['narr','"What did you do, before the king went Still?"'],['nellgreen','I made scenery. Come and see.']],()=>{qset('line',3);rwGone('nellgreen')}))}}
function rwDoor(){story([['narr','The price of a room, in a town called Wickstrand.'],['narr','Nell turns that one to the wall.',()=>{flags.sawdoor=1;const p=props.find(q=>q.kind==='pdoor'&&q.tx===6);if(p)rwLook(p,4);SFX.step('wood',0)}]],rwSeen)}
function rwSeen(){if(Q('line')!==3||!flags.sawsun||!flags.sawdoor)return;flags.cakeDay=dayNum();qset('line',4);shareXP(14)}

// ---------- every frame ----------
function rwFrame(dt){if(!cur||cur.id!=='rowcross'||state!=='play')return;const S=RWS.seq;
  // the gate and the line are drawn afresh only while something on them moves
  for(const p of props)if(p.kind==='rwgate'||p.kind==='rwline'){const I=p.m3M;if(!I)continue;const on=p.kind==='rwgate'?RWS.gate!==RWS.want||RWS.gwas!==RWS.gate:RWS.note!=null||RWS.bask!=null||RWS.lwas;if(p.kind==='rwline')RWS.lwas=RWS.note!=null||RWS.bask!=null;else RWS.gwas=RWS.gate;I.dyn=on||!I.mesh.druns?I.mesh.dyn:null}
  RWS.gate+=Math.max(-dt*.9,Math.min(dt*.7,RWS.want-RWS.gate));
  if(S){S.t+=dt;while(RWS.seq&&S.i<RWSEQ.length&&S.t>=RWSEQ[S.i][0])RWSEQ[S.i++][1]();if(RWS.note!=null&&S.t<6)RWS.note=Math.min(.92,-.92+S.t*.42);if(RWS.bask!=null)RWS.bask=Math.max(-.86,RWS.bask-dt*.7);RWS.turn+=dt*3;return}
  if(RWS.up>0){RWS.up-=dt;if(RWS.up<=0){const p=props.find(q=>q.kind==='rwgauge');if(p)rwLook(p,0)}}
  // now and then somebody posts a letter
  if(RWS.note!=null){RWS.note+=dt*.3*RWS.dir;RWS.turn+=dt*3*RWS.dir;if(Math.abs(RWS.note)>.93){RWS.note=null;RWS.idle=7+fr()*8}}else if((RWS.idle-=dt)<0){RWS.dir=fr()<.5?1:-1;RWS.note=-.92*RWS.dir}
  // and the keepers go on about the boat
  if(!flags.bridgeTested&&!dlg&&!cutscene&&RWS.said<4&&P&&P.y<20&&(RWS.say-=dt)<0){const L=[['nearkeep','We won.'],['farkeep','You did not.'],['nearkeep','It was our boat!'],['farkeep','It was on OUR side.']][RWS.said++];cartBark(L[0],L[1],3);RWS.say=RWS.said%2?1.8:6}}
