// ================= C07, Downhill to the sea: what the chapter shares, his name said out loud, and the old landing =================
// He says the name and does not like it. The parcel was gloves; what it was wrapped in was a freight sheet, with a dragon drawn on
// it and RAUTH written underneath. The way there runs under the avalanche, by barge, from Ferrymoor. Linn goes ahead by the mail
// boat, to find out what became of six children. He goes by the salt packet, which is slower, and works for it.
// flags.south: the parcel is open · flags.linnGone: the mail boat has sailed · flags.packet: he has been carried to Ferrymoor
const C7={w:0,say:0,lt:0,mail:null,boat:null};
const c7N=id=>npcs.find(n=>n.def.id===id&&!n.gone),c7P=k=>props.find(p=>p.kind===k);
const c7Free=id=>c6On(id)&&!cutscene&&!dlg&&!combat&&!modal&&fadeT<=0;
// time that passes on the road: to a given hour, so many days on
function c7Days(n,h){const m=minuteOf(),to=(dayNum()-1+n)*1440+h*60,d=Math.max(0,to-m);clock+=d*100;nextTick=Math.ceil(clock/100)*100+100;for(const p of party)p.nt=clock}
const c7Black=(fn,after)=>{fadeT=1;fadeFn=()=>{fn&&fn();if(after)later(.5,after)}};
// a standing model that moves across the ground: the lens has to draw it afresh
function c7Move(p,dx,dy){p.x+=dx;p.y+=dy;p.tx=Math.max(0,Math.min(MW-1,Math.floor(p.x/TW)));p.fy=(p.fy!=null?p.fy:p.ty+.4)+dy/TH;p.ty=Math.max(0,Math.min(MH-1,Math.round(p.fy)));if(p.m3M){p.m3M.at[0]+=dx;p.m3M.at[1]+=dy*B3.k;p._id=0}}

// ---------- the errand ----------
QUESTS.south={n:'Downhill to the Sea',main:1,st:[
 {t:'The parcel is still wrapped.',auto:()=>flags.south},
 {t:'Take the stair below the Wolfgate, down to the old landing.',auto:()=>flags.linnGone},
 {t:'The salt packet is slower. Ask her master.',auto:()=>flags.packet},
 {t:'Ferrymoor. Ask at the pilot exchange who made the barges.',auto:()=>flags.bow},
 {t:'Not everyone fell. Find out who stayed standing.',auto:()=>flags.tally},
 {t:'Go with Sella after her skiff. At a fork, stop rowing.',auto:()=>flags.sunk},
 {t:'Nineteen bundles, and two lists.',auto:()=>flags.reeds},
 {t:()=>flags.reeds==='up'?'Take the reeds to the dispensary window.':flags.reeds==='abbey'?'Sella has something to do at the pilot exchange.':'See the first transfers ashore.',auto:()=>flags.reedsDone},
 {t:()=>flags.glAns?'Look at the register, then back over the sand.':'The tide is out. Go with Inch, over the sand.',auto:()=>flags.replied},
 {t:'The tide will wait. Go aboard.',auto:()=>flags.c7end},
 {t:'The river goes up from here. (The next chapter is still being written.)'}]};
const c7Live=()=>!!flags&&Q('south')>=0;
{const f=questTick;questTick=function(){if(flags&&flags.named&&qs.south==null&&!questBusy&&cutscene!=='c6'){qs.south=0}return f.apply(this,arguments)}}
{const f=renderQuestHud;renderQuestHud=function(){f();const e=$('quest');if(!e||!c7Live()||tutText())return;const q=QUESTS.south;e.innerHTML='<b>'+q.n+'</b>'+esc(stepText(q.st[Q('south')]))}}
{const f=mainGoal;mainGoal=function(){if(!c7Live())return f();switch(Q('south')){case 0:return cur&&cur.id==='dispatch'?null:{map:'frostbell',label:'Frostbell Monastery'};case 1:case 2:return{map:'landing',label:'The old landing'};
  case 3:case 4:return{map:'ferrymoor',label:'Ferrymoor'};case 5:return{map:'reedcuts',label:'The reed cuts'};case 6:return{map:'abbey',label:'The Sunk Abbey'};case 7:case 9:return{map:'ferrymoor',label:'Ferrymoor'};case 8:return{map:'replies',label:'The ship on the sand'}}return null}}
{const f=tockHint;tockHint=function(){if(!c7Live()||Q('south')>=QUESTS.south.st.length-1)return f();story([['tock','Our big job: '+stepText(QUESTS.south.st[Q('south')])],['tock','Press J for the journal, I for the party, M for the map.']])}}
// what he keeps from it
const c7Keep=()=>[flags.south&&['Very good gloves','"If you lose these I am sending you the sheep."'],flags.south&&['Half a letter','Eight square inches. The lower half is torn away.'],flags.south&&['A freight sheet','HEARTFALL. Consignee, a dragon. On the back, '+(flags.packet?'seven more of him.':'nothing yet.')],
  flags.tally&&['A copper tally','Ferrymoor tow roster. It was hot.'],flags.tooth===1&&['A folded paper','For a father at the upper landing. There is a tooth in it.'],flags.tooth===2&&['A folded paper','Inch has it. It is lit.']].filter(Boolean);

// ---------- paint ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 // tarred planks, caulked, worn pale along the edges, green where they have sat in the water
 const hull=(n,seed,base,strake)=>b3Tex(n,B(64,32,seed,({F,P,R})=>{for(let r=0;r<8;r++){const c=b3C(base,.92+R()*.22);F(0,r*4,64,4,c);F(0,r*4,64,1,b3C(c,1.26));F(0,r*4+3,64,1,b3C(c,.52));for(let i=0;i<9;i++)F((R()*60)|0,r*4+1+((R()*2)|0),3+R()*6,1,b3C(c,.82+R()*.3));const x=(R()*64)|0;F(x,r*4,1,4,b3C(c,.45));P((x+1)%64,r*4+1,'#a09078');P((x+62)%64,r*4+1,'#a09078')}
   if(strake)for(const y of[8,12]){F(0,y,64,4,strake);F(0,y,64,1,b3C(strake,1.35));F(0,y+3,64,1,b3C(strake,.55));for(let i=0;i<12;i++)P((R()*64)|0,y+((R()*4)|0),b3C(strake,.7))}for(let i=0;i<64;i++){const h=2+((R()*4)|0);for(let k=0;k<h;k++)if(R()<.7)P(i,31-k,k<2?'#2e4434':'#46604a')}}),1);
 hull('c7_hull',971,'#4a3a30');hull('c7_hullb',972,'#3e3630','#2e5480');hull('c7_hullo',973,'#44342c','#a8502c');hull('c7_hullg',974,'#4c4034','#5a7a48');
 b3Tex('c7_deck',B(64,32,975,({F,P,R})=>{for(let r=0;r<8;r++){const c=b3C('#a08a68',.9+R()*.18);F(0,r*4,64,4,c);F(0,r*4+3,64,1,'#77624a');for(let i=0;i<8;i++)F((R()*60)|0,r*4+((R()*3)|0),3+R()*7,1,b3C(c,.88+R()*.2));const x=(R()*64)|0;F(x,r*4,1,3,'#7c6850')}for(let i=0;i<18;i++)P((R()*64)|0,(R()*32)|0,'#d8d0bc')}),1);
 // sailcloth: seams, a patch, salt
 for(const[n,seed,a,b,c,d]of[['c7_sail',976,'#d8ccb0','#a89a7c','#ece2ca','#cabd9e'],['c7_sailr',977,'#94482e','#642e1e','#b0603e','#823c26']])b3Tex(n,B(64,64,seed,({F,P,R})=>{F(0,0,64,64,a);for(let x=0;x<64;x+=16){F(x,0,1,64,b);F(x+1,0,1,64,c)}for(let i=0;i<460;i++)P((R()*64)|0,(R()*64)|0,R()<.5?d:c);const q=b3C(a,.84);F(35,22,11,10,q);for(let i=0;i<11;i+=2){P(35+i,22,b);P(35+i,31,b)}for(let i=0;i<10;i+=2){P(35,22+i,b);P(45,22+i,b)}for(const y of[46,54])for(let x=4;x<64;x+=8)F(x,y,1,3,b)}),1);
 b3Tex('c7_salt',B(16,16,978,({F,P,R})=>{F(0,0,16,16,'#cfc8b8');for(let i=0;i<60;i++)P((R()*16)|0,(R()*16)|0,R()<.5?'#b8b0a0':'#e8e4d8');F(4,5,8,1,'#5a6a8a');F(4,8,8,1,'#5a6a8a')}),1);
 b3Tex('c7_post',B(40,12,979,({F,g})=>{F(0,0,40,12,'#e8dfc4');F(0,0,40,1,'#fff8e4');F(0,11,40,1,'#8a7a5c');g.fillStyle='#8a2c24';g.font='bold 9px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('POST',20,6.6)}));
 b3Tex('c7_quay',B(32,32,980,({F,P,R})=>{F(0,0,32,32,'#4a4c52');for(let r=0;r<4;r++){let x=-((R()*12)|0);while(x<32){const w=9+((R()*8)|0),c=['#7e8086','#8a8c90','#747880','#90908e'][(R()*4)|0];F(x+1,r*8+1,w-1,7,c);F(x+1,r*8+1,w-1,1,b3C(c,1.24));F(x+1,r*8+7,w-1,1,b3C(c,.72));x+=w}}for(let i=0;i<50;i++)P((R()*32)|0,(R()*32)|0,R()<.4?'#5e6e54':'#9a9c9e')}),1)}}
Object.assign(B3MAT,{c7_hull:6,c7_hullb:6,c7_hullo:6,c7_hullg:6,c7_deck:6,c7_quay:5,c7_post:6});

// ---------- boats, made to measure ----------
// a hull lying along x with its bow to the right (o.f=-1: to the left). L long, W wide, H at the waist; o.open: no deck, you see into it.
function c7Hull(M,x,c,o){const L=o.L/2,W=o.W/2,H=o.H,n=o.n||10,f=o.f||1,tx=o.tex||'c7_hull',dk=o.open?Math.max(1.6,H*.22):H-2.4,ref=[x,H*.4,c],S=[];
  const w=u=>u>0?W*Math.pow(Math.max(0,1-Math.pow(u,o.bow||2.5)),.62):W*(1-(o.stern||.3)*Math.pow(-u,3)),g=u=>H*(1+.38*Math.pow(Math.max(0,u),2.4)+.2*Math.pow(Math.max(0,-u),2)),rake=u=>u>0?u*u*L*.09:-u*u*L*.05;
  const P=(u,s,t)=>{const k=t<0?0:t;return[x+f*(u*L+rake(u)*k),t<0?-1:g(u)*k,c+s*w(u)*(.66+.34*Math.min(1,k*1.4))]};
  for(let i=0;i<=n;i++)S.push(-1+2*i/n);
  for(let i=0;i<n;i++){const a=S[i],b=S[i+1],q=o.L/n;for(const s of[-1,1]){b3Q(M,tx,P(a,s,-1),P(b,s,-1),P(b,s,1),P(a,s,1),q,H,{ref,ol:false,u0:i*q,sh:(s>0?1.12:.78)*(1-.16*Math.max(0,b))});b3Q(M,o.inn||'planks',P(a,s,.1),P(b,s,.1),P(b,s,1),P(a,s,1),q,H,{ref:[x,H*.4,c+s*W*6],sh:.74,ol:false});p3Beam(M,o.rail||'woodL',P(a,s,1),P(b,s,1),o.cap||1.7)}
    const D=(u,s)=>{const p=P(u,s,Math.min(1,dk/g(u)));p[1]=dk;return p};b3Q(M,o.deck||(o.open?'planks':'c7_deck'),D(a,1),D(b,1),D(b,-1),D(a,-1),q,W*1.4,{ref:[x,-40,c],ol:false,sh:o.open?.8:1})}
  b3Q(M,tx,P(-1,-1,-1),P(-1,1,-1),P(-1,1,1),P(-1,-1,1),W*2,H,{ref,ol:false,sh:.86});b3Q(M,'planks',P(-1,-1,.1),P(-1,1,.1),P(-1,1,1),P(-1,-1,1),W*2,H,{ref:[x-f*L*6,H*.4,c],sh:.7,ol:false});p3Beam(M,o.rail||'woodL',P(-1,-1,1),P(-1,1,1),o.cap||1.7);
  p3Beam(M,'wood',[x+f*(L*1.0),0,c],[x+f*(L*1.1),g(1)*1.12,c],o.cap?o.cap*1.4:2.4);return{dk,g:g(1),x0:x-f*L,x1:x+f*L*1.09,w,P}}
// cloth between a yard above and a boom below: it bellies toward the lens by `b`
function c7Sail(M,tex,p,q,r,s,b,o){const N=4,at=(u,v)=>{const m=(i)=>(p[i]*(1-u)+q[i]*u)*(1-v)+(s[i]*(1-u)+r[i]*u)*v,k=Math.sin(u*3.1416)*Math.sin((.15+v*.8)*3.1416)*b;return[m(0)+k*.2,m(1),m(2)+k]},w=Math.hypot(q[0]-p[0],q[1]-p[1])/N,h=Math.hypot(s[0]-p[0],s[1]-p[1])/N;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const A=at(i/N,j/N),B=at((i+1)/N,j/N),C=at((i+1)/N,(j+1)/N),D=at(i/N,(j+1)/N),z=(A[2]+C[2])/2,m=[(A[0]+C[0])/2,(A[1]+C[1])/2];for(const d of[-1,1])b3Q(M,tex,A,B,C,D,w,h,Object.assign({ref:[m[0],m[1],z+d*30],ol:false,sh:d<0?1.12-.05*i:.8},o||{}))}}
const c7Mast=(M,x,c,h0,h1,w)=>{p3Drum(M,'wood','wood',x,c,w||2.4,(w||2.4)*.7,h0,h1);kbx(M,'p_iron',x,c,5,5,h1-9,h1-7.6)};
const c7Roll=(M,tex,x0,x1,h,c,r)=>{for(let i=0;i<8;i++){const a=B3OCT[i],b=B3OCT[i+1],Q=(x,t)=>[x,h+r*Math.sin(t),c+r*Math.cos(t)];b3Q(M,tex,Q(x0,a),Q(x1,a),Q(x1,b),Q(x0,b),x1-x0,r*B3S8,{ref:[(x0+x1)/2,h,c],ol:false,sh:.92+.3*Math.sin((a+b)/2)})}for(const x of[x0,x1])kbx(M,tex,x,c,.6,r*1.5,h-r*.7,h+r*.7)};
// a sail rolled on its boom
const c7Furl=(M,tex,x0,x1,h,c,r)=>{p3LogX(M,'woodL','p_logE',x0-3,x1+4,h,c,1.5);c7Roll(M,tex,x0+2,x1-2,h+r*.9,c,r);for(let i=0;i<4;i++)kbx(M,'p_rope',x0+6+i*(x1-x0-12)/3,c,1.4,r*2.3,h-1.4,h+r*2)};
ktMore({
 // the packet: broad, tarred, one tan sail. v 0 at rest · 1 under sail
 c7packet:{n:'The salt packet',g:'The coast',big:1,vs:2,f(M,{x,z,v}){const c=z-30;M.ref=[x,20,c-60];const h=c7Hull(M,x,c,{L:206,W:50,H:21,tex:'c7_hullo'}),d=h.dk;
   kbx(M,'planks',x-66,c,40,30,d,d+17,{top:'c7_deck'});kbx(M,'woodL',x-66,c,44,34,d+17,d+19.4);kbx(M,'doorP',x-45,c+4,1.4,12,d,d+15);for(const a of[-9,9])kbx(M,'winS',x-66+a,c+15.6,8,1,d+6,d+13,{sh:1.4});kbx(M,'c6_brass',x-80,c,4,4,d+19,d+26);
   c7Mast(M,x+6,c,d,142,3.2);for(const s of[-1,1])for(const a of[-9,0,9])p3Beam(M,'p_rope',[x+6+a,20,c+s*24],[x+6,112,c],.8);p3Beam(M,'p_rope',[x+6,138,c],[x+110,31,c],.9);p3Beam(M,'p_rope',[x+6,138,c],[x-104,27,c],.9);
   if(v){c7Sail(M,'c7_sailr',[x-92,48,c+3],[x+3,50,c+1],[x+3,118,c],[x-78,134,c+2],13);p3LogX(M,'woodL','p_logE',x-97,x+6,46,c+2,1.7);p3Beam(M,'woodL',[x+4,116,c],[x-82,137,c+1],2.4);c7Sail(M,'c7_sail',[x+12,44,c],[x+102,34,c],[x+22,110,c],[x+10,112,c],9)}
   else{c7Furl(M,'c7_sailr',x-94,x+3,46,c+1,4);c7Roll(M,'c7_sail',x+20,x+98,31,c+2,2.4)}
   for(const[a,b,k]of[[38,-8,0],[50,-7,1],[44,-8,2],[36,8,0],[48,9,0]])kbx(M,'c7_salt',x+a,c+b,11,9,d+(k===2?8:0),d+(k===2?15:8));kbx(M,'p_rope',x+78,c+4,12,10,d,d+3);kbx(M,'p_iron',x+90,c,8,3,d,d+9);
   for(let i=0;i<5;i++)p3Disc(M,'p_rope',x-70+i*34,11,c+25.4,4)}},
 // the mail boat: narrow, blue, quick. v 1: under sail
 c7mail:{n:'The mail boat',g:'The coast',big:1,vs:2,f(M,{x,z,v}){const c=z-24;M.ref=[x,20,c-60];const h=c7Hull(M,x,c,{L:150,W:34,H:16,tex:'c7_hullb'}),d=h.dk;kbx(M,'planks',x-40,c,30,22,d,d+13,{top:'c7_deck'});kbx(M,'woodL',x-40,c,33,25,d+13,d+15);p3Q(M,'c7_post',[x-54,d+3,c+11.6],[x-26,d+3,c+11.6],[x-26,d+11,c+11.6],[x-54,d+11,c+11.6],{ref:[x,20,c-60],sh:1.15});
   c7Mast(M,x+8,c,d,112,2.6);for(const s of[-1,1])for(const a of[-6,6])p3Beam(M,'p_rope',[x+8+a,15,c+s*16],[x+8,92,c],.8);p3Beam(M,'p_rope',[x+8,108,c],[x+80,23,c],.8);
   if(v){c7Sail(M,'c7_sail',[x-66,38,c+2],[x+5,40,c+1],[x+5,96,c],[x-54,106,c+1],10);p3LogX(M,'woodL','p_logE',x-70,x+7,36,c+1,1.5);c7Sail(M,'c7_sail',[x+13,34,c],[x+74,26,c],[x+20,88,c],[x+11,90,c],7)}else c7Furl(M,'c7_sail',x-68,x+4,36,c+1,3.4);
   b3Q(M,'p_val',[x+8,103,c],[x-8,101,c+1],[x-8,110,c+1],[x+8,112,c],16,9,{ref:[x,100,c-20],ol:false});kbx(M,'p_sack',x+34,c,16,12,d,d+8);kbx(M,'p_sack',x+36,c+2,10,8,d+8,d+13)}},
 // treads let into the hill
 c7stair:{n:'The stair',g:'The coast',flat:1,big:1,vs:2,f(M,{x,z,v}){for(let i=0;i<2;i++){const c=z-6-i*13,j=(hash(v+i,3)-.5)*5;kbx(M,'c7_quay',x+j,c,68,12,-1,3.4+i*2.4,{top:'stone'});kbx(M,'c6_snow',x+j-20,c-3,24,5,3.4+i*2.4,4.6+i*2.4);kbx(M,'c6_snow',x+j+26,c-2,14,6,3.4+i*2.4,4.4+i*2.4)}}},
 c7edge:{n:'The quay',g:'The coast',flat:1,big:1,vs:2,f(M,{x,z,v}){kbx(M,'c7_quay',x,z-21,24.4,7,-1,3.4);if(v){p3Drum(M,'wood','woodL',x,z-18,3,3.4,3,15);kbx(M,'p_rope',x,z-18,8,8,8,11)}}},
 c7crag:{n:'Rock',g:'The coast',big:1,vs:4,f(M,{x,z,v}){const c=z-16,R=rng(v*31+5);for(let i=0;i<5;i++){const a=(i-2)*13+R()*5,h=26+R()*30-(Math.abs(i-2)*6),w=13+R()*8;b3Prism(M,'stoneD',x+a,c+R()*7,w,w*.62,0,h);b3OctLid(M,'c6_snow',x+a,c,w*.62,h+.2)}for(let i=0;i<4;i++)b3Prism(M,'stoneD',x-26+i*17,c+15+R()*4,5+R()*5,3+R()*2,0,5+R()*7)}},
 c7book:{n:'The tariff book',g:'The coast',f(M,{x,z}){const c=z-9;kbx(M,'planks',x,c,20,14,0,15);kbx(M,'woodL',x,c,22,16,15,16.4);for(const s of[-1,1])p3Q(M,'p_paper',[x+s*.4,17,c+6],[x+s*9,18.4,c+6],[x+s*9,18.4,c-6],[x+s*.4,17,c-6],{ref:[x,0,c],ol:false});kbx(M,'p_cloth',x,c,19,13,16.4,17);kbx(M,'c6_brass',x+7,c+6,2,2,16.6,20)}}});
for(const[k,d]of Object.entries({c7edge:[24,4,2],c7book:[20,8,16]}))DFOOT[k]=d;

// ---------- the old landing ----------
MAPS.landing=(()=>{const W=52,H=32,g=[];for(let y=0;y<H;y++)g.push([...'T'.repeat(W)]);const put=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)g[y][x]=c};
 // the cove: water to the north and east, the hill down the left side of it, trees below the quay
 for(let y=4;y<17;y++)for(let x=16;x<W;x++){const e=17.5+Math.sin(y*.9)*1.1+(y<8?(8-y)*1.4:0);if(x>e&&y>4+Math.sin(x*.5)*.8)put(x,y,'~')}
 for(let y=17;y<21;y++)for(let x=8;x<48;x++)put(x,y,y===20?'.':'=');for(let y=19;y<27;y++)for(let x=11;x<46;x++)if(y<24.6+Math.sin(x*.6)*1.2)if(g[y][x]==='T')put(x,y,'.');
 const road=[[7,0],[7,5],[11,8],[11,12],[8,15],[10,18]];for(let y=0;y<20;y++)for(let x=2;x<20;x++){let d=99;for(let i=0;i<road.length-1;i++)d=Math.min(d,rtSeg(x,y,road[i],road[i+1]));if(g[y][x]!=='T'&&g[y][x]!=='.')continue;if(d<1.05)put(x,y,'=');else if(d<2.3+Math.sin(x+y)*.4)put(x,y,'.')}
 for(const x of[6,7,8])put(x,0,'N');for(const[x,y]of[[13,21],[27,22],[38,21],[14,10],[5,8],[30,22],[20,21],[9,4]])if(g[y][x]==='.')put(x,y,'d');put(19,20,'c');put(33,20,'S');put(34,20,'S');put(24,20,'b');put(41,20,'k');put(16,20,'l');put(30,20,'l');put(43,20,'l');put(12,16,'s');put(22,20,'B');put(45,20,'r');put(9,12,'l');
 return{id:'landing',name:'The Old Landing',sub:'',bio:'snow',tier:3,key:2,wisps:0,water:['#1c3446','#22405a','#2a4e68','#386480','#5c8aa0'],rows:g.map(r=>r.join('')),
  legend:{T:ktTree('snowpine','bluespruce','fir','snowpine'),N:{exit:{to:'wolfgate',at:'south',label:'Up to the Wolfgate'},path:1},d:ktProp('c6drift',{solid:0}),c:ktProp('crates'),S:ktProp('c7sack'),b:ktProp('seat'),k:ktProp('barrels'),l:ktProp('lamppost',{lamp:'w',lh:40,r:4}),s:pr(SIGN,'c7sign'),B:ktProp('c7book'),r:ktProp('rackdry')},
  bld:[ktHouse('boathouse',38,25,{n:'The Signal House',w:5,r:{w:5,cover:'slate',dye:{boardW:'#7a8a94',slate:'#5a6478'}},door:{no:'One lamp, one window, and a list of signals. The top one has a new tick by it.'}})],
  grow:[['snowfield',13,21,8,2,.5],['snowfield',26,21,8,2,.5],['snowfield',9,9,3,4,.5]],
  spawns:{start:[7,2],quay:[32,18]},nolane:['quay'],
  ground(g){// the quay's stone, laid on the snow, with the snow blown across it
    const R=rng(733),S=['#8a8c92','#94969a','#7e828a','#9a9a98'];for(let y=17;y<20;y++)for(let x=8;x<48;x++){for(let i=0;i<2;i++){const X=x*24+i*12+((y%2)*6),Y=y*12,c=S[(R()*4)|0];g.fillStyle='#50545c';g.fillRect(X,Y,12,12);g.fillStyle=c;g.fillRect(X,Y,11,11);g.fillStyle=b3C(c,1.18);g.fillRect(X,Y,11,1);g.fillStyle=b3C(c,.8);g.fillRect(X,Y+10,11,1);for(let k=0;k<4;k++){g.fillStyle=b3C(c,.86+R()*.24);g.fillRect(X+R()*10|0,Y+R()*10|0,2,1)}}}
    for(let i=0;i<120;i++){const x=(8+R()*40)*24,y=(17.4+Math.pow(R(),.5)*2.8)*12;g.globalAlpha=.25+.5*R();g.fillStyle=R()<.5?'#eaf1f9':'#d2deec';g.beginPath();g.ellipse(x,y,4+R()*16,1+R()*2.4,0,0,6.3);g.fill()}g.globalAlpha=1},
  firstVisit(){},
  onLoad(){for(let x=17;x<48;x++)rtPut('c7edge',x,17,{fy:16.9,v:x%5===2?1:0});for(const[x,y,v]of[[7,3,0],[7,5,1],[11,9,0],[11,11,1],[8,15,0]])rtPut('c7stair',x,y,{v,fy:y-.6});
   for(const[x,y,v]of[[22,5,0],[29,4,1],[37,5,2],[45,4,3],[18,8,2],[50,9,1]])rtPut('c7crag',x,y,{v,fy:y});
   C7.boat=rtPut('c7packet',35,16,{as:'c7packet',fy:16.2});C7.mail=flags.linnGone?null:rtPut('c7mail',24,16,{as:'c7mail',fy:16.2});C7.go=null;C7.lt=0;if(state==='title')return;later(.5,()=>{if(c6On('landing')&&!flags.landSeen){flags.landSeen=1;autoSave()}})}}})();
ktMore({c7sack:{n:'Salt',g:'The coast',f(M,{x,z}){const c=z-10;for(const[a,b,h]of[[-6,-2,0],[6,-3,0],[0,5,0],[0,-1,8]])kbx(M,'c7_salt',x+a,c+b,12,9,h,h+8)}}});DFOOT.c7sack=[24,8,14];
C3MAPS.add('landing');TONE.landing=.5;OST_PLACE.landing='night';
// the head of the stair, in the trees below the Wolfgate
{const M=MAPS.wolfgate,R=M.rows.map(r=>[...r]);for(let y=18;y<31;y++)for(const x of[38,39,40]){if(y>=18&&(R[y][x]==='T'||R[y][x]==='.'||R[y][x]==='d'||R[y][x]==='u'||y>24))R[y][x]=y>18&&x===39?'=':y>23?(y===30?'Z':'.'):R[y][x]==='T'?'.':R[y][x]}for(const x of[38,39,40])R[30][x]='Z';if(R[20][40]!=='s')R[20][40]='s';
 M.rows=R.map(r=>r.join(''));M.legend.Z={exit:{to:'landing',at:'start',label:'The stair to the old landing',lock:()=>flags.south?null:'A stair goes down under the snow. Not yet.'},path:1};M.spawns.south=[39,27];(M.nolane||(M.nolane=[])).push('south');
 const o=M.onLoad;M.onLoad=function(){o.call(this);for(const[y,v]of[[25,0],[27,1],[29,0]])rtPut('c7stair',39,y,{v,fy:y-.6})}}

// ---------- the pictures ----------
// gloves, laid on the wrapper, and what was pinned to them
const c7Glove=(g,x,y,k,f)=>{g.save();g.translate(x,y);g.scale(f?-k:k,k);const C=['#2c1c10','#8a5a34','#a87446','#c8945e'];for(const[a,b,l,q]of[[-9,-12,20,-.14],[-3,-15,23,-.03],[3.4,-14.6,22,.06],[9.4,-11,17,.17]])c6Limb(g,[[a,2],[a+Math.sin(q)*l*.5,b*.5],[a+Math.sin(q)*l,b-5]],6.6,C);c6Limb(g,[[-9,14],[-18,4],[-20,-6]],7,C);
  g.fillStyle=C[0];g.beginPath();g.roundRect(-14,-3,28,32,6);g.fill();g.fillStyle=C[1];g.beginPath();g.roundRect(-13,-2,26,30,5);g.fill();g.fillStyle=C[2];g.beginPath();g.roundRect(-11.6,-1,19,21,5);g.fill();g.fillStyle='#e6dcc4';g.beginPath();g.roundRect(-15,25,30,9,3);g.fill();g.fillStyle='#cabd9e';for(let i=0;i<9;i++)g.fillRect(-14+i*3.3,26,1,7);g.strokeStyle='#e0b478';g.lineWidth=.8;g.setLineDash([1.6,1.6]);for(const a of[-6,0,6]){g.beginPath();g.moveTo(a,2);g.lineTo(a*.8,13);g.stroke()}g.setLineDash([]);g.restore()};
const c7GloveP=(R,t,g)=>{for(let y=0;y<112;y++)R(0,y,160,1,b3C('#4e4238',.86+.12*Math.sin(y*.8)));g.fillStyle='rgba(0,0,0,.35)';g.fillRect(16,14,134,90);R(12,10,134,90,'#cdb98c');for(let i=0;i<90;i++)R(13+(i*41)%131,11+(i*29)%87,2,1,i%2?'#c0aa7c':'#d8c69c');for(const x of[46,79,112])R(x,10,1,90,'#b09a6c');R(12,54,134,1,'#b09a6c');
  c7Glove(g,46,56,1.15,0);c7Glove(g,84,58,1.15,1);
  // the note: cream, torn along the bottom
  g.save();g.translate(103,20);g.rotate(.07);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(2,3,46,40);g.fillStyle='#f4ecd6';g.beginPath();g.moveTo(0,0);g.lineTo(46,0);g.lineTo(46,38);for(let i=0;i<12;i++)g.lineTo(46-i*4,39+((i*7)%5)-2);g.lineTo(0,38);g.fill();g.fillStyle='#3a3040';g.font='italic 7px Georgia,serif';g.textBaseline='top';['If you lose','these I am','sending you','the sheep.'].forEach((s,i)=>g.fillText(s,4,4+i*8.6));g.restore()};
// Rauth, as described to him. k: how big; hat: the smallest one has a hat
function c7Rauth(g,x,y,k,o){o=o||{};g.save();g.translate(x,y);g.scale((o.f?-1:1)*k,k);g.strokeStyle=o.c||'#4a3a4e';g.lineWidth=Math.max(.9,1.5/k*Math.min(1,k));g.lineCap=g.lineJoin='round';const L=(...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)g.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);g.stroke()};
  L(-22,4,-14,-3,-8,-4,0,-9,8,-4,12,-14,15,-17,18,-22,24,-19,29,-17,28,-14,24,-12,19,-13,18,-2,12,4,4,9,-6,6);L(-22,4,-28,8,-32,2);L(-32,2,-35,1,-33,-3);for(const a of[-5,8]){L(a,5,a-1,10,a-3,12);L(a-3,12,a,13,a+3,12)}
  if(o.w!==0){L(-4,-5,-14,-24,-24,-25);L(-24,-25,-20,-18,-19,-14);L(-19,-14,-14,-14,-12,-9);L(-12,-9,-8,-9,-4,-5)}g.fillStyle=o.c||'#4a3a4e';g.beginPath();g.arc(21,-17.5,1.1,0,6.3);g.fill();
  if(o.hat){g.beginPath();g.moveTo(12,-20);g.lineTo(25,-21.5);g.stroke();g.strokeRect(15,-29,7,8.4)}if(o.fire){L(29,-15,36,-16,40,-13);L(29,-14,35,-12,37,-9)}if(o.spk)for(let i=0;i<5;i++)L(-12+i*5,-6-i*.8,-10+i*5,-10-i,-9+i*5,-6-i);g.restore()}
const c7Freight=(R,t,g)=>{const m=C6.m;// on top of the stove
  for(let y=0;y<128;y++)R(0,y,170,1,b3C('#26262c',.9+.1*Math.sin(y*.5)));R(0,0,170,5,'#3c3c46');for(const[x,y]of[[16,116],[154,116]]){g.strokeStyle='#4a4a56';g.lineWidth=2;g.beginPath();g.ellipse(x,y,22,12,0,0,6.3);g.stroke()}g.fillStyle='rgba(255,120,40,.12)';g.fillRect(0,96,170,32);
  g.fillStyle='rgba(0,0,0,.45)';g.fillRect(13,10,150,108);R(9,6,150,108,'#e2d3a8');for(let i=0;i<120;i++)R(10+(i*47)%146,7+(i*31)%105,2,1,i%2?'#d6c596':'#ece0bc');for(const x of[46,84,122])R(x,6,1,108,'#c8b684');R(9,60,150,1,'#c8b684');
  const K='#3a3446';g.fillStyle=K;g.textAlign='center';g.textBaseline='top';g.font='bold 7px Georgia,serif';g.fillText('GLASS FOR RECUTTING',84,10);
  const X=62,Y=62;for(let i=0;i<12;i++){const a=i*.5236-1.57,x=X+Math.cos(a)*37,y=Y+Math.sin(a)*32;g.strokeStyle='#7a6e8a';g.lineWidth=.8;g.beginPath();g.moveTo(X+Math.cos(a)*11,Y+Math.sin(a)*11);g.lineTo(x,y);g.stroke();R(x-3,y-3,7,6,K);R(x-2,y-2,5,4,'#c8dce4');R(x-2,y-2,2,1,'#fff')}
  R(X-5,Y-12,10,22,K);R(X-4,Y-11,8,20,'#cfc4a4');g.fillStyle=K;g.beginPath();g.moveTo(X-7,Y-12);g.lineTo(X,Y-19);g.lineTo(X+7,Y-12);g.fill();
  if(m>=1){g.strokeStyle='#a8281c';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(X-11,Y-17);g.lineTo(X+11,Y+12);g.moveTo(X+11,Y-17);g.lineTo(X-11,Y+12);g.stroke();g.save();g.translate(X,Y+18);g.rotate(-.05);g.fillStyle='#a8281c';g.font='italic bold 11px Georgia,serif';g.fillText('HEARTFALL',0,-3);g.restore()}
  g.fillStyle=K;g.textAlign='left';g.font='bold 6px Georgia,serif';g.fillText('CONSIGNEE',108,26);R(108,34,44,.8,K);g.strokeStyle='#8a7c5c';g.strokeRect(107.5,36.5,46,48);
  if(m>=2){c7Rauth(g,132,62,.74,{c:'#5a2a22',fire:1});g.fillStyle='#5a2a22';g.font='bold 6.5px Georgia,serif';g.textAlign='center';g.fillText('RAUTH',131,75)}
  if(m>=3){g.save();g.translate(104,90);g.rotate(-.04);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(2,2,52,22);g.fillStyle='#fbf6e6';g.fillRect(0,0,52,22);g.fillStyle='#26324e';g.textAlign='left';g.font='6px Georgia,serif';g.fillText('From: the Vale',3,3);g.fillText('Recd: tonight',3,12);g.restore()}};

// ---------- what Linn says over it ----------
function c7Open(){const L=c7N('linnd')||c7N('linnb');if(!L)return;cutscene='c6';travel=null;hideInfo();const nm=flags.name||HERO_UNNAMED,S1=n=>()=>{C6.m=n;C6.t=0},ln=t=>['linn',t];turnTo(P,L.x-P.x,L.y-P.y);turnTo(L,P.x-L.x,P.y-L.y);C6.cam=null;
  const two=()=>story([ln('You could always open that.'),['narr','A pair of very good gloves. Somebody has written: "If you lose these I am sending you the sheep."',()=>{c6Show(c7GloveP,{w:160,h:112,s:3,top:'9%'});noise(.35,.07,2600)}],['narr','The lower half is torn away. You read the top half for longer than it takes.'],
    ln('And what were they wrapped in?'),['narr','She spreads it on the stove. Twelve offices, sending their worn glass here to be recut.',()=>{C6.m=0;c6Show(c7Freight,{w:170,h:128,s:3,top:'5%'})}],['narr','A later hand has crossed out the tower, and written HEARTFALL.',S1(1)],['narr','Under CONSIGNEE somebody has drawn a dragon. In small letters: RAUTH.',()=>{S1(2)();tone(98,2.4,'sine',.08,82)}],
    ['tock','So he has a name as well.'],['narr','There is a fresh slip in the brass tube. One collection, from the Vale. Received there tonight.',S1(3)]],()=>{
      openDlg({id:'linn',name:'Linn',talk:()=>({start:'a',a:{who:'linn',t:'That will be your stone.',o:[['How do I get there?','b']]},b:{who:'linn',t:'The walk over the top ends at the avalanche. The ore came under it, in cages.',go:'c'},c:{who:'linn',t:'It was landed by barge, inside the mountain. There\'s no road to it from here.',o:[['Whose barges?','d']]},d:{who:'linn',t:'It\'s stamped in every hinge in the house. Ferrymoor.',o:[['Continue',null]]}})},null,()=>{c6Hide();
        story([ln('Six children went out by those windows. I\'d like to know what became of them.'),ln('I\'ll be at the old landing. Down the stair, below the Wolfgate.')],()=>{flags.south=1;flags.parcel=0;cutscene=null;fov();hud();questTick();renderQuestHud();toast('KEPT','Very good gloves, half a letter, a freight sheet','gold',5.5);autoSave();
          const w=cur.id==='dispatch'?[[7,5],[7,6]]:[[12,7],[12,10]];sfGo(L.def.id,w,3,()=>{L.gone=1})})})});
  openDlg({id:'tock',name:WISP,talk:()=>({start:'a',a:{who:'narr',mute:1,t:'Inch is waiting for you to say it.',o:[['"'+nm+'."','b']]},b:{who:'tock',t:'...',o:[['I don\'t think I like it.','c']]},c:{who:'tock',t:'Do you want to try it again?',o:[['Continue',null]]}})},null,()=>story([['narr','You do. More than once, when you think nobody can hear.']],two))}
C6.fr.push(dt=>{if(!flags||!flags.named||flags.south||!(c7Free('dispatch')||c7Free('frostbell'))||FB.on){C7.w=0;return}if((C7.w+=dt)>(clock-(flags.namedAt||0)<20000&&cur.id==='dispatch'?7.5:1.6)&&(c7N('linnd')||c7N('linnb'))){C7.w=0;c7Open()}});
// Linn is where the chapter has left her: here until the parcel is open, then on the coast, then home with two students
{const n=NPCS.find(n=>n.id==='linnd');n.when=()=>!!flags.bellWon&&!flags.south&&!fbLater()}

// ---------- trying it again, on the way down ----------
// He says it where nobody is near. If somebody is, he does not.
const C7SPOT=[['wolfgate',22,14],['wolfgate',33,18],['landing',7,3],['landing',11,9],['landing',9,15]];
C6.fr.push(()=>{if(!flags||!flags.south||flags.packet||!cur||state!=='play'||cutscene||dlg||combat||fadeT>0)return;C7SPOT.forEach(([m,x,y],i)=>{if(cur.id!==m||Math.hypot(P.x-x,P.y-y)>2.2||(C7.said||(C7.said={}))[i])return;C7.said[i]=1;const nm=(flags.name||HERO_UNNAMED).replace(/["]/g,'');cartBark('hero','"'+nm+[', ','.','...','?','.'][i].trim()+'"',2.6);if(i===4)later(2.6,()=>{if(c6On('landing'))cartBark('tock','I wasn\'t listening.',3.2)})})});

// ---------- the landing: what a passenger costs ----------
Object.assign(PX_NPC,{linnl:'linn',mailman:'mailman',packetm:'pilota'});SPEAK.linnl=SPEAK.linn;
NPCS.push({id:'linnl',name:'Linn',map:'landing',x:21,y:18,still:1,nolane:1,face:1,when:()=>!!flags.south&&!flags.linnGone,spr:()=>S.gob[2],talk:()=>({start:'a',a:{who:'linn',t:'They came for the bell. They want to know what I weigh.'}})},
 {id:'mailman',name:'The mail boat\'s mate',map:'landing',x:23,y:18,still:1,nolane:1,face:-1,when:()=>!!flags.south&&!flags.linnGone,spr:()=>S.gob[1],talk:()=>({start:'a',a:{who:'narr',mute:1,t:'He is turning pages.'}})},
 {id:'packetm',name:'The packet\'s master',map:'landing',x:36,y:18,still:1,nolane:1,face:-1,spr:()=>S.gob[0],talk:()=>{if(!flags.linnGone)return{start:'a',a:{t:'Salt. Slow. Ask me when they\'ve gone.'}};
   if(flags.packet)return{start:'a',a:{t:'Ferrymoor again? You know where the rope is.',o:[['Go aboard','b'],['Not today',null]]},b:{t:'Mind the salt.',do:()=>later(.2,()=>c7Sail2('ferrymoor'))}};
   return{start:'a',a:{t:'She\'s quick. We\'re salt. A fortnight to Ferrymoor, if you can haul.',o:[['I can haul.','b'],['Not yet',null]]},b:{t:'Then you\'re not a passenger. Good. I hate passengers.',do:()=>later(.2,c7Aboard)}}}});
function c7Fare(){const L=c7N('linnl'),M=c7N('mailman');if(!L||!M)return;cutscene='c6';travel=null;C6.cam=[23,16.4];turnTo(L,1,0);turnTo(M,-1,0);const ln=t=>['linnl',t],ma=(t,f)=>['mailman',t,f];
  story([ma('We had a signal from Frostbell. First one in two hundred and forty years.'),ln('That was me.'),ma('It says here a passenger from Frostbell is two geese. Or a candle.',()=>swing(M,0,1,2)),ln('Which?'),ma('It doesn\'t say. We don\'t carry geese.'),ln('Would you take a hinge?',()=>swing(L,1,0,3)),['narr','He turns it over. There is a name stamped in the leaf of it.',()=>c6Snd.latch()],ma('Ferrymoor. That\'ll do.')],()=>{
    openDlg({id:'linnl',name:'Linn',talk:()=>({start:'a',a:{who:'linn',t:'There\'s room for one. I\'d go by the salt boat, if I were you. It stops everywhere.',o:[['Good luck with the six.','b']]},b:{who:'linn',t:'I have the names. I only want the ends of them.',o:[['Continue',null]]}})},null,()=>{
      sfGo('linnl',[[22,17]],3.4,()=>{noise(.12,.12,700);L.gone=1;later(.5,()=>{M.gone=1;C7.go=0;const p=C7.mail;if(p)rwLook(p,1);moveSnd&&noiseF(1.2,.08,'bandpass',500,.6)});later(3.4,()=>{if(!c6On('landing'))return;flags.linnGone=1;flags.linnAt=clock;cutscene=null;C6.cam=null;fov();hud();questTick();renderQuestHud();autoSave()})})})})}
C6.fr.push(dt=>{if(!cur||cur.id!=='landing'||state!=='play')return;C7.lt+=dt;
  // both boats breathe with the water
  if(C7.go!=null&&C7.mail){const p=C7.mail,v=Math.min(46,C7.go*9);C7.go+=dt;c7Move(p,v*dt,-dt*1.4);if(fr()<dt*7)parts.push({x:p.x-74,y:FY(p.fy)-6,vx:-12,vy:2,t:0,life:1.4,c:'#dff0f6',s:1.6,g:0});if(p.x>MW*TW-60){props=props.filter(q=>q!==p);C7.mail=null;C7.go=null}}
  if(!c7Free('landing'))return;if(flags.south&&!flags.linnGone){const a=C7.lt-dt,at=t=>a<t&&C7.lt>=t;if(at(1.6)&&P.y<16)cartBark('mailman','It isn\'t under F.',3.6);if(at(6)&&P.y<16)cartBark('mailman','It isn\'t under M either.',3.6);if(at(11)&&P.y<16)cartBark('linnl','Try B. For bell.',3.6);if(P.y>14&&Math.abs(P.x-22)<14.5)c7Fare()}});
Object.assign(FL,{c7book:{n:'The Tariff Book',d:()=>flags.linnGone?'FROSTBELL, one passenger: two geese, or a candle. Below it, in new ink: or a hinge.':'It has been open at the wrong page for some time.',acts:[]},c7sign:{n:'A Signpost',d:()=>'FROSTBELL, up. EVERYWHERE ELSE, down.',acts:[]},c7mail:{n:'The Mail Boat',d:()=>'Blue, narrow and in a hurry.',acts:[]},c7packet:{n:'The Salt Packet',d:()=>'Broad, tarred and in no hurry.',acts:[]},c7sack:{n:'Salt',d:()=>'For fish that have not been caught yet.',acts:[]}});
