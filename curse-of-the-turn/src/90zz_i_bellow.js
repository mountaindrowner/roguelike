// ================= C11.1 The Cinder Crown: the Bellows, a camp that moves =================
// The huts stand on runners. A woman reads the top of her soup and calls a number: how many seconds until the ground opens under
// the stove. Six people tow the kitchen, a vent opens where it stood, and only the courier has spilled anything. It goes on doing
// that whether or not he is there. Out on the ash a scarred drake has the tool sled, and the hooks are on the sled.
// Its two attacks are one attack: a lunge, wide and slow, that anything solid stops; then it wheels at the square its target dodged
// into. A white line down its ribs says so, and a double track in the ash. A vent that has gone cold still breathes in: open the
// damper, bring it across, and the next thing it breathes is a cough.
// flags.bw: been here · flags.bwEat: had breakfast · flags.bwN: how many times the camp has moved · flags.bwAt: where the kitchen is
// flags.drake: 'off' | 'dead' · flags.hook: the ore hook · flags.climb: 'path' | 'slide'
const BW={t:0,mv:0,ct:0,left:0,p:0,vt:[0,0],told:{},on:0,st:0,cold:0,damp:[0,0,0],yl:0,aim:null};
const BWK=[[12,11],[23,11]],BWV=[[29,12],[36,14],[33,6]],BWS=[34,10],BWGAP=[41,5];
const bwOn=()=>avOn('bellows'),bwOnce=(k,f)=>{if(BW.told[k])return;BW.told[k]=1;f()},bwMon=()=>mons.find(m=>m.k==='ashdrake'&&!m.dead);
QUESTS.ember.st[5]={t:'He is expecting you, up the pilgrims\' road.',auto:()=>flags.bw};QUESTS.ember.st[6]={t:'He was expecting you.'};
QUESTS.crown={n:'He Is Expecting You',main:1,st:[
 {t:'The Bellows. Sit down and eat something.',auto:()=>flags.bwEat},
 {t:'A drake has the camp\'s tool sled. The hooks are on it.',auto:()=>flags.drake},
 {t:'The forewoman has something to lend you.',auto:()=>flags.hook},
 {t:'Up to Heartfall. The path is long. The slide is short.',auto:()=>flags.lip},
 {t:'The next call must reach him alone. Turn the bath line, and wedge it.',auto:()=>flags.fork},
 {t:'Put your hand on his door.',auto:()=>flags.hf},
 {t:'He is in.',auto:()=>flags.c11end},
 {t:'The third one. Behind the umbrellas. (The next chapter is still being written.)'}]};
const bwLive=()=>!!flags&&Q('crown')>=0;
{const f=questTick;questTick=function(){if(flags&&flags.bw&&qs.crown==null&&!questBusy&&cutscene!=='c6'){qs.ember=6;qs.crown=0}return f.apply(this,arguments)}}
{const f=renderQuestHud;renderQuestHud=function(){f();const e=$('quest');if(!e||!bwLive()||tutText())return;const q=QUESTS.crown;e.innerHTML='<b>'+q.n+'</b>'+esc(stepText(q.st[Q('crown')]))}}
{const f=mainGoal;mainGoal=function(){if(!bwLive())return flags&&flags.c10end&&!flags.bw?{map:'bellows',label:'The pilgrims\' road'}:f();const q=Q('crown');return q>=7?null:q<=2?{map:'bellows',label:'The Bellows'}:q<=4?{map:'crlip',label:'The iron lip'}:{map:'heartfall',label:'Heartfall'}}}
// ---------- paint ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 // hut boards: grey with ash, scorched at the bottom, patched
 b3Tex('bw_board',B(64,64,1761,({F,P,R,g})=>{for(let i=0;i<8;i++){const c=b3C(['#6e5a4c','#7c6654','#64524a','#86705a'][(R()*4)|0],.9+R()*.2);F(i*8,0,8,64,c);F(i*8,0,1,64,b3C(c,1.3));F(i*8+7,0,1,64,'#2a1e1a');for(let j=0;j<5;j++)F(i*8+2+R()*3,R()*60,1,4+R()*12,b3C(c,.74));for(const y of[4,58])P(i*8+3,y,'#241a18')}F(8,20,20,13,'#8a7460');F(8,20,20,1,'#b09a80');F(8,32,20,1,'#3a2a22');for(const[x,y]of[[9,22],[26,22],[9,30],[26,30]])P(x,y,'#e0c890');const q=g.createLinearGradient(0,64,0,34);q.addColorStop(0,'rgba(16,10,12,.75)');q.addColorStop(1,'rgba(16,10,12,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),1);
 // quilted canvas over the roof: red once
 b3Tex('bw_quilt',B(64,64,1762,({F,P,R})=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){const c=b3C(['#8c3c2a','#a04a30','#7c3428','#94583a','#6a5a56'][(R()*5)|0],.9+R()*.2);F(x*16,y*16,16,16,c);F(x*16,y*16,16,1,b3C(c,1.3));F(x*16,y*16+15,16,1,b3C(c,.6));F(x*16+15,y*16,1,16,b3C(c,.7));for(let i=2;i<15;i+=3){P(x*16+i,y*16+2,b3C(c,1.32));P(x*16+2,y*16+i,b3C(c,1.32))}for(let i=0;i<10;i++)P(x*16+R()*16|0,y*16+R()*16|0,'#8a7470')}}),1);
 b3Tex('bw_ash',B(64,64,1763,({F,P,R})=>{F(0,0,64,64,'#8e8280');for(let i=0;i<500;i++)P((R()*64)|0,(R()*64)|0,['#a09492','#7c706e','#b4aaa6','#6c6060'][(R()*4)|0])}),1);
 b3Tex('bw_canv',B(64,64,1764,({F,P,R})=>{F(0,0,64,64,'#a89476');for(let y=0;y<64;y+=2)F(0,y,64,1,y%4?'#a08c6e':'#b09c7e');for(let i=0;i<30;i++)F(R()*56,R()*60,3+R()*8,1,'rgba(70,52,44,.4)');F(20,10,14,18,'#8a7456');F(20,10,14,1,'#d0bc98');for(let i=0;i<18;i+=3){P(20,10+i,'#e8dcc0');P(33,10+i,'#e8dcc0')}}),1);
 for(let i=0;i<4;i++)b3Tex('bw_num'+i,B(20,20,1765+i,({F,g})=>{F(0,0,20,20,'#241812');F(1,1,18,18,'#c8b48a');F(1,1,18,1,'#ecdcb4');g.fillStyle='#8a2418';g.textAlign='center';g.textBaseline='middle';g.font='bold 13px Georgia,serif';g.fillText(String(6+i),10,11)}));
 b3Tex('bw_glow',B(32,32,1769,({g})=>{const q=g.createRadialGradient(16,16,1,16,16,16);q.addColorStop(0,'#fff0b0');q.addColorStop(.35,'#ff9a34');q.addColorStop(.75,'#b8320e');q.addColorStop(1,'#3a0e08');g.fillStyle=q;g.fillRect(0,0,32,32)}));
 b3Tex('bw_hole',B(32,32,1770,({g})=>{const q=g.createRadialGradient(16,16,1,16,16,16);q.addColorStop(0,'#04060a');q.addColorStop(.7,'#101820');q.addColorStop(1,'#33464e');g.fillStyle=q;g.fillRect(0,0,32,32)}));
 b3Tex('bw_rag',B(16,32,1771,({F,R})=>{F(0,0,16,32,'#a83a26');for(let y=0;y<32;y++)F(0,y,16,1,b3C('#a83a26',1.15-y/60+(y%7===0?.12:0)));F(3,0,2,32,'#c45a3a');F(11,0,1,32,'#742416')}),1)}}
Object.assign(B3MAT,{bw_board:4,bw_glow:3,bw_hole:3});
// ---------- the pieces ----------
const bwRun=(M,x,c,w,d,h)=>{for(const s of[-1,1]){const zz=c+s*(d/2-6);kbx(M,'p_iron',x,zz,w+16,5,0,3);kbx(M,'wood',x,zz,w+10,5,3,7);for(const e of[-1,1]){p3Beam(M,'p_iron',[x+e*(w/2+7),1.5,zz],[x+e*(w/2+19),11,zz],4);kbx(M,'wood',x+e*(w/2-9),zz,6,5,6,h)}}for(const e of[-1,1])kbx(M,'wood',x+e*(w/2-9),c,6,d-8,h-4,h)};
const bwWin=(M,x,h,z,w,k)=>{kbx(M,'winS',x,z,w,1.2,h,h+k,{sh:1.25});kbx(M,'wood',x,z+1,1.6,1.6,h,h+k);kbx(M,'wood',x,z+1,w+4,2,h-2,h);kbx(M,'wood',x,z+1,w+4,2,h+k,h+k+2);kglow(M,x,h+k/2,z+4)};
const bwCone=(M,tex,x,z,r0,r1,h,sh)=>b3Prism(M,tex,x,z,r0,r1,0,h,{sh:sh||1});
ktMore({
 // v0 the kitchen, with a hatch and a stove pipe · v1 somewhere to sleep · v2 the forewoman's
 bwhut:{n:'A hut on runners',g:'The Cinder Crown',big:1,flat:1,vs:3,f(M,{x,z,v}){const w=v===0?100:v===1?84:70,d=58,c=z-d/2-4,b=11,H=v===0?52:46,f=c+d/2;M.ref=[x,34,c];bwRun(M,x,c,w,d,b);b3Box(M,'planks',x-w/2-3,x+w/2+3,b,b+4,c-d/2-3,c+d/2+3,{});b3Box(M,'bw_board',x-w/2,x+w/2,b+4,b+H,c-d/2,c+d/2,{sh:.74});for(const s of[-1,1])for(const q of[-1,1])kbx(M,'wood',x+s*(w/2),c+q*(d/2),5,5,b+2,b+H+1);
   hhRoof(M,x,c,w,d,b+H,24,0,'bw_quilt',.66);kbx(M,'wood',x,c,w+12,4,b+H+22,b+H+26);for(let i=0;i<5;i++)kbx(M,'bw_ash',x-w/2+8+i*(w-12)/4,c+(i%2?6:-7),16,9,b+H+15,b+H+20,{sh:.9});
   if(v===0){kbx(M,'soot',x-14,f+.6,46,1.4,b+20,b+42,{sh:.7});bwWin(M,x-14,b+21,f-1.6,44,19);b3Box(M,'planks',x-40,x+12,b+17,b+20,f,f+11,{});for(const[a,t]of[[-34,'c6_cream'],[-24,'c6_cop'],[-14,'c6_cream'],[0,'p_iron']])p3Drum(M,t,'soot',x+a,f+6,3.6,3,b+20,b+24);b3Q(M,'bw_canv',[x-42,b+42,f+1],[x+14,b+42,f+1],[x+14,b+50,f+17],[x-42,b+50,f+17],56,18,{ref:[x-14,b+20,f],ol:false,sh:1.05});for(const a of[-41,13])p3Beam(M,'wood',[x+a,b+24,f+1],[x+a,b+49,f+16],2);
     ebStack(M,x+30,c-8,7,b+H+6,b+H+58);kbx(M,'p_iron',x+30,c-8,19,19,b+H+4,b+H+9);ebDoor(M,x+36,f,17,b+38);avLamp(M,x+22,f,b+36);for(let i=0;i<4;i++)p3Beam(M,'p_iron',[x-w/2-2,b+38-i*2,c-18+i*11],[x-w/2-5,b+26,c-18+i*11],2.4);p3Disc(M,'c6_cop',x+22,b+24,f+1.4,5)}
   else{ebDoor(M,x+(v===1?-22:0),f,17,b+37);for(const a of v===1?[12]:[-24,24])bwWin(M,x+a,b+18,f+.4,15,13);avLamp(M,x+(v===1?-5:12),f,b+33);if(v===2){kbx(M,'wood',x,f+2,44,2,b+44,b+52);for(let i=0;i<5;i++)p3Beam(M,'p_iron',[x-17+i*8.5,b+44,f+3.4],[x-17+i*8.5,b+36,f+4.6],1.8)}else{ebStack(M,x+28,c-10,5,b+H+6,b+H+38);p3Beam(M,'p_rope',[x-w/2,b+34,f+2],[x-w/2-34,b+30,f+8],1.4)}}
   for(const e of[-1,1])p3Beam(M,'p_rope',[x+e*(w/2+18),11,c-12],[x+e*(w/2+18),11,c+12],2.4)}},
 // breakfast: one long board on a sled of its own, and everybody's bowl
 bwtable:{n:'Breakfast',g:'The Cinder Crown',big:1,flat:1,f(M,{x,z}){const c=z-12;for(const s of[-1,1]){kbx(M,'p_iron',x,c+s*8,118,3,0,2);for(const e of[-46,0,46])kbx(M,'wood',x+e,c+s*7,4,4,2,17);for(const e of[-1,1])p3Beam(M,'p_iron',[x+e*58,1,c+s*8],[x+e*66,7,c+s*8],2.6)}kbx(M,'planks',x,c,124,20,17,20,{top:'woodL'});
   for(const[a,b]of[[-50,-5],[-34,4],[-19,-5],[-4,5],[14,-4],[30,5],[46,-4]]){p3Drum(M,'c6_cop',null,x+a,c+b,3,4.4,20,23.6);p3Drum(M,'bw_canv','ln_crust',x+a,c+b,3,3.4,21,23.8)}kbx(M,'ln_crust',x+4,c-3,9,5,20,24);kbx(M,'ln_crust',x-42,c+5,7,4,20,23);p3Drum(M,'p_iron','soot',x+22,c-1,5.6,6.4,20,29);avLamp(M,x-10,c-9,28);p3Beam(M,'p_iron',[x-10,20,c-6],[x-10,37,c-9],1.6);kcandle(M,x+38,c-1,20)}},
 bwform:{n:'A bench on runners',g:'The Cinder Crown',big:1,flat:1,f(M,{x,z}){const c=z-12;for(const s of[-1,1])kbx(M,'p_iron',x+s*38,c,4,12,0,8);kbx(M,'planks',x,c,96,9,8,10.6,{top:'woodL'})}},
 // the bunks. The rock has gone from under one end of them, and nobody has had a hook to do anything about it
 bwbunk:{n:'A row of bunks',g:'The Cinder Crown',big:1,flat:1,f(M,{x,z}){const c=z-18;M.ref=[x,20,c];bwRun(M,x,c,150,34,9);kbx(M,'planks',x,c,154,36,9,12);for(let i=0;i<5;i++)for(const h of[12,34]){const a=x-60+i*30;kbx(M,'planks',a,c,26,30,h,h+3);kbx(M,'p_sack',a,c+2,22,24,h+3,h+7);kbx(M,['bw_rag','bw_quilt','bw_canv'][(i+h)%3],a,c+5,22,17,h+7,h+9.4);kbx(M,'c6_cream',a,c-9,14,7,h+7,h+10)}for(let i=0;i<=5;i++)for(const q of[-1,1])kbx(M,'wood',x-75+i*30,c+q*16,3.4,3.4,12,62);kbx(M,'wood',x,c-16,154,3,58,62);b3Q(M,'bw_canv',[x-80,60,c+20],[x+80,60,c+20],[x+80,72,c-19],[x-80,72,c-19],160,42,{ref:[x,30,c],ol:false,sh:.62});b3Q(M,'bw_canv',[x+80,59.6,c+20],[x-80,59.6,c+20],[x-80,71.6,c-19],[x+80,71.6,c-19],160,42,{ref:[x,110,c],ol:false,sh:.5});
   kbx(M,'bw_rag',x+58,c+17,9,2,24,34);for(const e of[-74,-44])p3Beam(M,'p_rope',[x+e,60,c+16],[x+e-20,0,c+38],1.6)}},
 // what the camp works with. v1: back where it belongs, with the hooks taken off it
 bwsled:{n:'The tool sled',g:'The Cinder Crown',big:1,flat:1,vs:2,f(M,{x,z,v}){const c=z-13;for(const s of[-1,1]){kbx(M,'p_iron',x,c+s*10,60,3.4,0,3);for(const e of[-1,1])p3Beam(M,'p_iron',[x+e*29,1,c+s*10],[x+e*38,10,c+s*10],3)}kbx(M,'planks',x,c,58,25,3,7);for(const s of[-1,1])kbx(M,'wood',x+s*27,c,3,25,7,20);kbx(M,'wood',x,c-11.5,56,2.6,7,24);kbx(M,'p_crate',x-14,c+1,19,16,7,20);p3Drum(M,'p_rope','soot',x+9,c+3,8,8,7,13);for(let i=0;i<(v?2:5);i++){const a=x-22+i*10;p3Beam(M,'woodL',[a,8,c-9],[a+4,43,c-12],2);p3Beam(M,'p_iron',[a+4,43,c-12],[a+11,47,c-11],2.4);p3Beam(M,'p_iron',[a+11,47,c-11],[a+12,39,c-11],2)}kbx(M,'p_iron',x+20,c+3,9,9,7,17);kbx(M,'bw_rag',x-14,c+9.6,12,1,9,17)}},
 // v0 cold, lid down · v1 cold, damper open · v2 new, and very hot · v3 a black mark
 bwvent:{n:'A vent',g:'The Cinder Crown',flat:1,vs:4,f(M,{x,z,v}){const c=z-12;for(let i=0;i<9;i++){const a=i*.698+.2,r=15+(i%3)*1.6;b3Prism(M,v===2?'eb_glass':'eb_soot',x+Math.cos(a)*r,c+Math.sin(a)*r*.82,4.6,2,0,v===3?1.6:5+(i%3)*2.4)}const hole=t=>b3Q(M,t,[x-13,1,c+11],[x+13,1,c+11],[x+13,1,c-11],[x-13,1,c-11],32,32,{ref:[x,-20,c],ol:false,sh:v===2?1:1});if(v===3)return;hole(v===2?'bw_glow':'bw_hole');
   if(v===2){(M.fire||(M.fire=[])).push([x,4,c+2]);kglow(M,x,6,c+2);return}
   // somebody fits a lid to each one as it dies: a round plate, a hinge, a wheel to lift it by
   p3Drum(M,'p_iron',null,x,c,15,14,1,5);if(v===0){p3Drum(M,'eb_plate','eb_plate',x,c,13,13,4,7);kbx(M,'p_iron',x,c,24,3,7,8.6)}else{b3Q(M,'eb_plate',[x-12,5,c-11],[x+12,5,c-11],[x+11,28,c-17],[x-11,28,c-17],24,24,{ref:[x,14,c-30],ol:false});b3Q(M,'eb_plate',[x+12,5,c-12],[x-12,5,c-12],[x-11,28,c-18],[x+11,28,c-18],24,24,{ref:[x,14,c+20],ol:false,sh:.6})}
   p3Beam(M,'p_iron',[x+19,0,c+2],[x+19,17,c+2],3);p3Disc(M,'p_wheel',x+19,20,c+4,7);p3Disc(M,'p_wheel',x+19,20,c+3,7,1)}},
 bwstake:{n:'A number on a stick',g:'The Cinder Crown',flat:1,vs:4,f(M,{x,z,v}){const c=z-10;p3Beam(M,'wood',[x,0,c],[x+2,25,c],2.4);kbx(M,'wood',x+1.6,c,12,2,16,28);b3Q(M,'bw_num'+v,[x-4,16.6,c+1.4],[x+7.4,16.6,c+1.4],[x+7.4,27.6,c+1.4],[x-4,27.6,c+1.4],20,20,{ref:[x,20,c-20],ol:false,sh:.95})}},
 // the start of the pilgrims' path: two broken rails leaning together, and a strip of cloth from everybody who went up
 bwarch:{n:'Where the path starts',g:'The Cinder Crown',big:1,flat:1,f(M,{x,z}){const c=z-12;for(const s of[-1,1]){p3Beam(M,'p_iron',[x+s*44,0,c],[x-s*6,96,c-4],7);kbx(M,'eb_brick',x+s*45,c,20,18,0,9)}p3Beam(M,'p_rope',[x-32,24,c+3],[x+32,24,c+3],1.4);p3Beam(M,'p_rope',[x-20,48,c+3],[x+20,48,c+3],1.4);for(let i=0;i<17;i++){const h=i<11?24:48,a=i<11?-29+i*5.8:-16+(i-11)*6.4,l=8+(i*7)%9;kbx(M,['bw_rag','bw_canv','p_cloth','bw_quilt'][i%4],x+a,c+3.4,3.4,.8,h-l,h)}for(const[a,b]of[[-56,14],[54,12],[-63,2]])b3Prism(M,'eb_glass',x+a,c+b,6,3,0,8);kcandle(M,x-45,c+4,9);kcandle(M,x+44,c+5,9)}},
 // the bottom of his waste slide: an iron gutter you could sail a barge down, coming out of the hill
 bwmouth:{n:'The foot of the waste slide',g:'The Cinder Crown',big:1,flat:1,f(M,{x,z}){const c=z-18;M.ref=[x+30,40,c];const N=9,R0=52,P=(i,X)=>{const a=(i/N)*3.4-.13-1.57+3.1416,k=X/90;return[x+X,34+k*52+Math.sin(a)*-R0*.92+18,c+Math.cos(a)*R0]};for(let i=0;i<N;i++){for(const X of[0,45]){b3Q(M,'eb_plate',P(i,X),P(i+1,X),P(i+1,X+45),P(i,X+45),40,45,{ref:[x+X,220,c],ol:false,sh:.8});b3Q(M,'eb_soot',P(i+1,X),P(i,X),P(i,X+45),P(i+1,X+45),40,45,{ref:[x+X,-160,c],ol:false,sh:.7})}p3Beam(M,'c6_brass',P(i,-1),P(i+1,-1),7)}for(const s of[-1,1]){p3Beam(M,'p_iron',[x+6,0,c+s*42],[x+16,60,c+s*46],8);p3Beam(M,'p_iron',[x+60,0,c+s*46],[x+66,92,c+s*48],9)}for(const[a,b,r]of[[-14,8,9],[-22,-16,7],[-8,-30,6],[-26,22,5]])b3Prism(M,'eb_plate',x+a,c+b,r,r*.5,0,r)}},
 // the hill they are camped on goes on up without them
 bwscar:{n:'The side of the crown',g:'The Cinder Crown',big:1,flat:1,vs:3,f(M,{x,z,v}){const R=rng(1780+v),c=z-14;M.ref=[x,50,c-60];for(let i=0;i<7;i++){const a=x-78+i*26,h=64+R()*46+(i===3?26:0);ebShard(M,a,c-20-R()*24,22+R()*9,h,(R()-.5)*26,-14,R()*6)}for(let i=0;i<8;i++)ebShard(M,x-84+i*24+R()*8,c+R()*10,12+R()*6,18+R()*24,(R()-.5)*14,4,R()*6);for(let i=0;i<3;i++){let a=x-50+i*46,h=12;for(let k=0;k<4;k++){const b=a+R()*14-7,q=h+12+R()*8;p3Beam(M,'eb_lava',[a,h,c-4-k*4],[b,q,c-8-k*4],1.6);a=b;h=q}}(M.fire||(M.fire=[])).push([x,30,c+10])}}});
Object.assign(DFOOT,{bwtable:[126,22,24],bwform:[96,10,11],bwvent:[38,30,20],bwstake:[12,6,28],bwsled:[64,28,46]});
// ---------- the plan of it ----------
const BWW=46,BWH=28;
MAPS.bellows=(()=>{const g=[];for(let y=0;y<BWH;y++)g.push([...'X'.repeat(BWW)]);const box=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y][x]=c},put=(x,y,c)=>g[y][x]=c;
 box(2,8,43,22,'.');box(16,5,43,8,'.');box(27,4,42,7,'.');for(const[x0,y0,x1,y1]of[[2,8,5,10],[2,21,6,22],[41,4,43,5],[42,20,43,22],[16,5,18,6]])box(x0,y0,x1,y1,'X');
 box(0,14,1,16,'W');box(23,3,25,4,'P');box(22,5,26,6,'.');box(43,11,45,13,'S');
 // the fissure: it starts as a crack and has not made up its mind where to stop
 for(const[x,y,n]of[[41,16,3],[38,17,4],[35,18,4],[32,19,4],[30,20,3],[28,21,3],[27,22,2]])for(let i=0;i<n;i++)if(g[y][x+i]==='.')put(x+i,y,'i');
 box(5,17,8,19,'i');box(20,19,23,21,'i');box(35,20,40,21,'i');box(14,14,18,14,'i');
 for(const[x,y,c]of[[9,16,'1'],[28,17,'2'],[11,20,'3'],[26,20,'4'],[15,15,'f'],[4,13,'l'],[21,16,'l'],[30,16,'l'],[9,12,'q']])put(x,y,c);
 return{id:'bellows',name:'The Bellows',sub:'A camp that moves',bio:'inside',tier:3,key:4,wisps:0,rise:()=>0,deep:{a:.26,l:1,c:'#f0c4ac'},sea:'#160a0a',rows:g.map(r=>r.join('')),
  legend:{X:{m:5},i:{m:5},W:{exit:{to:'ember',at:'east',label:'Back down to Emberstead',lock:()=>BW.on?'Not with it behind you.':null},path:1},
   P:{exit:{to:'crpath',at:'start',label:'The pilgrims\' path. Long, and you can see',lock:()=>bwLock()},path:1},S:{exit:{to:'crslide',at:'start',label:'The waste slide. Short, and you can\'t',lock:()=>bwLock()},path:1},
   1:ktProp('bwstake',{v:0}),2:ktProp('bwstake',{v:1}),3:ktProp('bwstake',{v:2}),4:ktProp('bwstake',{v:3}),f:ktProp('bwform'),l:ktProp('eblamp',{lamp:'w',lh:46,r:4}),q:ktProp('ebbucket')},
  spawns:{start:[3,15],path:[24,6],slide:[41,12],table:[16,15]},nolane:['start','path','slide','table'],firstVisit(){},onLoad(){bwLoad()},ground2(g){bwGround(g)},onWait(){}}})();
C3MAPS.add('bellows');TONE.bellows=.6;OST_PLACE.bellows=OST_PLACE.ember;AVDARK.add('bellows');AVLUM.bellows=[[.82,.6,.54],[.72,.6,.66]];
const bwLock=()=>BW.on?'Not with it behind you.':flags.hook?null:flags.drake?'The forewoman wants a word before you go up.':'The hooks are on that sled. Nobody goes up without one.';
MAPS.ember.spawns.east=[45,12];MAPS.ember.nolane.push('east');MAPS.ember.legend.E={exit:{to:'bellows',at:'start',label:'The pilgrims\' road, to Heartfall',lock:()=>flags.c10end?null:'It goes up to Heartfall. Not yet. Not without knowing what he wants.'},path:1};
// ash: it takes a mark and keeps it. The runners have written the last thirteen days across it
function bwGround(g){const R=rng(1772),C=['#6a5c5a','#74665f','#625452','#7c6e68'],W=MW*TW,H=MH*TH,out=(x,y)=>!inb(x,y)||cur.rows[y][x]==='X';
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const o=out(x,y),X=x*TW,Y=y*TH;g.fillStyle=o?'#1e1416':C[(hash(x>>1,y>>1)*4)|0];g.fillRect(X,Y,TW,TH);for(let i=0;i<8;i++){g.fillStyle=o?b3C('#2a1c1e',.7+R()*.7):b3C(C[(R()*4)|0],.84+R()*.34);g.fillRect((X+R()*20)|0,(Y+R()*11)|0,2+R()*7,1)}}
 // drifts, and bare black rock between them
 for(let i=0;i<150;i++){const x=R()*MW,y=R()*MH;if(out(x|0,y|0))continue;const d=R()<.4;g.fillStyle=d?'rgba(44,32,34,'+(.12+R()*.16)+')':'rgba(168,154,148,'+(.06+R()*.1)+')';g.beginPath();g.ellipse(x*TW,y*TH,18+R()*46,5+R()*10,0,0,6.3);g.fill()}
 // where it meets the hill
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(!out(x,y)&&(out(x,y-1)||out(x-1,y)||out(x+1,y)||out(x,y+1))){g.fillStyle='rgba(24,14,16,.4)';g.beginPath();g.ellipse(x*TW+12,y*TH+6,26,11,0,0,6.3);g.fill()}
 // runner tracks: pairs of grooves, with a lip of ash pushed up beside each
 const tr=(P,k)=>{for(const o of[-7,7]){for(const[dy,w,c]of[[1.6,3,'rgba(196,184,176,'+.34*k+')'],[0,3.4,'rgba(34,24,26,'+.6*k+')']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x*TW,y*TH+o+dy):g.moveTo(x*TW,y*TH+o+dy));g.stroke()}}};
 tr([[8,11],[29,11]],1);tr([[10,16],[16,15.4],[24,15.4]],.8);tr([[9.6,16.4],[8,18.4]],.8);tr([[27,17.4],[22,19],[13,20.4]],.6);tr([[34,10.6],[30,13],[24,15],[20,19]],.7);tr([[38,20.6],[33,17],[25,14]],.5);
 // feet
 for(const L of[[[1,15],[10,14.6],[16,16]],[[16,16.4],[24,13.4],[24,5]],[[24,13.4],[34,12.6],[44,12]]]){g.strokeStyle='rgba(58,44,44,.26)';g.lineCap=g.lineJoin='round';for(const w of[30,18]){g.lineWidth=w;g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0]*TW,p[1]*TH):g.moveTo(p[0]*TW,p[1]*TH));g.stroke()}}
 // cracks with fire in them, out where nobody has camped yet
 const cr=(P,k)=>{for(const[w,c]of[[13*k,'rgba(255,84,28,.16)'],[8*k,'#2a1012'],[4.4*k,'#8a2410'],[2.2*k,'#f0642a'],[.9*k,'#ffdc90']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}};
 for(let i=0;i<22;i++){let x=R()*W,y=R()*H;const a0=R()*6.3;let a=a0;const tx=x/TW|0,ty=y/TH|0;if(!out(tx,ty)&&(ty>8||tx<27))continue;const P=[[x,y]];for(let k=0;k<7;k++){a+=R()*1.2-.6;x+=Math.cos(a)*12;y+=Math.sin(a)*5;P.push([x,y])}cr(P,.7)}
 // the fissure
 const F=[];for(const[x,y]of[[44,15.6],[42,16.6],[40,17.4],[37,18.2],[34,19.2],[32,20.2],[30,20.9],[28.4,21.9],[27.6,23.4]])F.push([x*TW+(R()-.5)*14,y*TH+3]);const seg=(w,c,o)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='miter';g.lineCap='round';g.beginPath();F.forEach((p,i)=>i?g.lineTo(p[0],p[1]+(o||0)):g.moveTo(p[0],p[1]+(o||0)));g.stroke()};seg(30,'rgba(30,18,20,.5)');seg(23,'#0c0608');seg(20,'#2c1212',3);seg(13,'#6a1c10',5);seg(7,'#e8501c',7);seg(2.6,'#ffd070',8)}
// ---------- who is about ----------
Object.assign(PX_NPC,{bwfore:'bwfore',bwsoup:'bwsoup',bwt0:'bwtowa',bwt1:'bwtowb',bwt2:'bwtowc',bwt3:'bwtowd',bwt4:'bwtowe',bwt5:'bwtowf',bwpil:'pilgb',bwber:'beren'});
const bwN=(id,name,x,y,o)=>hhN('bellows',id,name,x,y,Object.assign({nolane:1},o)),bwT=t=>({start:'a',a:{t}});
const BWH0=[[14,13],[17,13],[19,13],[14,15],[17,15],[18,15]];
bwN('bwfore','The forewoman',20,14,{face:-1,talk:()=>bwFore()});
bwN('bwsoup','A woman with a spoon',12,14,{talk:()=>({start:'a',a:{t:BW.left>0?'Not now. '+Math.ceil(BW.left)+'.':'It shivers before it goes. Rings, if it\'s far off. When it goes to LACE, I put my spoon down.',o:BW.left>0?null:[['And the number?','b'],['Is it good soup?','c'],['I\'ll mind mine',null]]},b:{t:'How long we\'ve got. I\'ve been wrong once. That\'s why the stove\'s new.'},c:{t:'I\'ve never noticed.'}})});
[['He used to make somebody else carry it. Whatever it is. Now he does it lying down, and we get the rest.','I can do a guy rope in my sleep. I did, Tuesday.'],['I sleep in the end bunk. I don\'t turn over.','Nine moves. I\'ve unpacked once.'],['Pull from the knees. The rest of you\'s only there to complain.'],['The drake\'s hungry, that\'s all. It isn\'t personal. It ate a shovel.','You smell of baths.'],['If the pot\'s swinging, it isn\'t your bowl.'],['It\'s turnip. When we\'re here, it\'s turnip. When we were over THERE, it was turnip.']].forEach((L,i)=>bwN('bwt'+i,i===5?'The cook':'One of the six',BWH0[i][0],BWH0[i][1],{face:i%2?-1:1,talk:()=>bwT(L[(BW.t/9|0)%L.length])}));
bwN('bwpil','A pilgrim, resting',26,8,{face:-1,when:()=>!flags.c11end,talk:()=>({start:'a',a:{t:'I\'ve been up. I sat outside his door a day and a night.',o:[['Did he come out?','b'],['Good',null]]},b:{t:'I heard him mending something.'}})});
bwN('bwber','Beren',22,16,{face:-1,when:()=>flags.beren==='with'&&!flags.c11end,talk:()=>({start:'a',a:{t:'They put the houses on SKATES.',o:[['Do you like it?','b'],['Mind the crack',null]]},b:{t:'I\'d want a wall behind me. But I\'d want it to come along.'}})});
function bwFore(){if(!flags.bwEat)return bwT('Sit. Eat. Then talk.');if(!flags.drake)return{start:'a',a:{t:'It\'s a lunge and then it\'s another lunge. Everybody dodges the first.',o:[['And the second?','b'],['Any weakness?','c'],['I\'ll be back',null]]},b:{t:'It goes for where you dodged TO. White line down the ribs. When you see that, don\'t be where you are.'},c:{t:'Those vents with lids on have gone cold. They suck. Open one, fetch it over the top, and it can\'t get its breath.'}};
 if(!flags.hook)return{start:'a',a:{t:flags.drake==='dead'?'Well. That\'s a lot of stew.':'It\'ll be back when it\'s hungry. So will we.',go:'b'},b:{t:'Take a hook. A falling cage can tear a climber in half. This\'ll pull a hot brass fitting free, and nobody has to put a hand on it.',do:()=>{flags.hook=1;toast('KEPT','An ore hook','gold',4.5);SFX.pick&&SFX.pick();questTick();renderQuestHud();autoSave()},o:[['Which way up?','c'],['Thank you',null]]},c:{t:'Path\'s long and you can see. Slide\'s short and you can\'t.'}};
 return bwT(flags.c11end?'Four hours and nobody\'s said a number. I don\'t like it. I\'ve sat DOWN.':'Path\'s long and you can see. Slide\'s short and you can\'t. The beetles\'ll tell you when something\'s coming down.')}
// ---------- set out ----------
const bwFootK=(i,on)=>{const[a,b]=BWK[i];for(let y=b-2;y<=b;y++)for(let x=a-2;x<=a+2;x++)if(cur.rows[y][x]==='.')map[y][x]=on?5:0};
function bwLoad(){Object.assign(BW,{t:0,mv:0,left:0,ct:38,p:0,on:0,st:0,cold:0,damp:[0,0,0],yl:0,aim:null,told:{},busy:0});const F=(k,x,y,o)=>avPut(k,x,y,o),B=(k,x,y,o)=>{const p=F(k,x,y,Object.assign({big:1},o));p.see=1;return p};if(flags.bwN==null)flags.bwN=9;const at=flags.bwAt||0;
 BW.k=B('bwhut',BWK[at][0],BWK[at][1],{v:0,fy:BWK[at][1],as:'bwkitchen'});bwFootK(at,1);BW.v=[0,1].map(i=>F('bwvent',BWK[i][0],BWK[i][1],{v:i===at?3:flags.bwEat?0:3,as:'bwold'+i,fy:BWK[i][1]-3}));
 B('bwhut',7,19,{v:2,fy:19,dx:-12});B('bwhut',22,21,{v:1,fy:21,dx:-12});F('bwtable',16,14,{fy:14.1});B('bwbunk',38,21,{fy:21,dx:-12});
 BW.lid=BWV.map(([x,y],i)=>{map[y][x]=5;return F('bwvent',x,y,{v:0,as:'bwlid'+i,fy:y-.2})});
 const s=flags.drake?[27,13]:BWS;BW.sled=F('bwsled',s[0],s[1],{v:flags.hook?1:0,fy:s[1],dx:-12});for(const x of[s[0]-1,s[0]])map[s[1]][x]=5;
 F('bwarch',24,5,{fy:5});F('bwmouth',42,13,{fy:13.4,dx:10}).see=1;
 const R=rng(1781);for(const[x,y,v]of[[4,7,0],[10,7,1],[17,4,2],[29,3,1],[35,3,0],[41,4,2]])B('bwscar',x,y,{v,fy:y-.6});for(const[x,y,v]of[[1,11,1],[1,19,2],[3,23,3],[9,24,1],[15,24,3],[21,24,0],[25,24,3],[32,24,1],[39,24,3],[44,22,2],[45,17,1],[45,8,0],[44,6,2]])F('ebcrag',x,y,{v,fy:y+.2,dx:(R()-.5)*12});
 c6Cold('bellows',[[4,14,50,6,110,[.56,.44,.32]],[21,15,50,6,110,[.56,.44,.32]],[30,15,50,6,110,[.56,.44,.32]],[16,13,46,8,110,[.6,.46,.32]],[7,20,44,14,100,[.44,.34,.26]],[22,22,44,14,100,[.44,.34,.26]],[36,18,10,0,190,[1,.34,.16]],[31,20,10,0,160,[1,.32,.14]],[24,4,60,0,150,[.7,.44,.4]],[42,12,60,10,150,[.72,.5,.44]],[34,4,60,0,240,[.86,.3,.18]],[10,5,60,0,240,[.8,.28,.18]]]);
 if(state==='title')return;if(!flags.bw)later(.3,bwFirst);else if(!flags.bwEat)later(1,()=>bwOn()&&bwEat())}
function bwFirst(){if(!bwOn()||flags.bw)return;if(cutscene||dlg||fadeT>0){later(.6,bwFirst);return}flags.bw=1;bigText('THE BELLOWS','#ffb48a','');later(1.4,()=>bwOn()&&!cutscene&&avSay('bwfore','You! You\'re thin. Sit.',4));later(4.6,()=>bwOn()&&!flags.bwEat&&!cutscene&&!dlg&&bwEat());questTick();renderQuestHud();autoSave()}
// ---------- breakfast ----------
// a spoon held level, and what the top of it is doing
function bwSpoonP(r,t,g){r(0,0,150,96,'#241616');for(let i=0;i<9;i++)r(0,60+i*4,150,4,b3C('#5a4030',1-i*.07));for(let i=0;i<6;i++)r(i*27+4,60,1,36,'#33221a');const sh=Math.sin(t*22)*.5*Math.min(1,t/3);
 c6Limb(g,[[150,80],[118,66],[96,57]],11,C6SLV);c6Limb(g,[[104,60],[92,54]],9,C6SKIN);g.strokeStyle='#3a3230';g.lineWidth=5.4;g.lineCap='round';g.beginPath();g.moveTo(98,53);g.lineTo(66,45+sh);g.stroke();g.strokeStyle='#b8a89a';g.lineWidth=3.4;g.stroke();
 const E=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y+sh,a,b,0,0,6.3);g.fill()};E(48,45,28,12,'#2e2624');E(48,44,26.4,10.8,'#c4b4a6');E(48,44.6,23.4,8.6,'#8a4a1c');E(48,43.8,22.6,7.8,'#c87a30');
 const n=Math.min(1,t/6);g.lineWidth=.9;for(let i=0;i<4;i++){const k=((t*.8+i*.25)%1);g.strokeStyle='rgba(255,226,150,'+(.8*(1-k))+')';g.beginPath();g.ellipse(48,43.8+sh,22*k,7.4*k,0,0,6.3);g.stroke()}if(n>.55)for(let i=0;i<26*n;i++){g.fillStyle='rgba(255,240,190,.9)';const a=i*2.4+Math.floor(t*9),q=Math.sqrt((i*.618)%1);g.fillRect(48+Math.cos(a)*20*q,43.5+sh+Math.sin(a)*6.6*q,1.4,1)}
 for(let i=0;i<3;i++){g.strokeStyle='rgba(230,220,214,.14)';g.lineWidth=3;g.beginPath();for(let y=0;y<30;y+=3)g.lineTo(38+i*10+Math.sin(y*.2+t*2+i)*3,32-y);g.stroke()}}
function bwEat(){if(!bwOn()||flags.bwEat)return;if(cutscene||dlg||fadeT>0||combat){later(.7,bwEat);return}cutscene='c6';travel=null;hideInfo();C6.cam=[16,13];BW.busy=1;
 c7Black(()=>{const h=P;h.x=h.rx=16;h.y=h.ry=15;h.face=1;h._ax='v';h._fy=-1;let i=0;for(const q of party)if(q!==h){const s=freeNear(18+i,16);i++;if(s){q.x=q.rx=s[0];q.y=q.ry=s[1]}}fov()},()=>story([['narr','The huts stand on runners.'],['narr','A woman lifts a spoonful of soup, and looks at the top of it.',()=>{$('toasts').innerHTML='';c6Show(bwSpoonP,{w:110,h:80,s:3.6,top:'9%'});noise(3,.05,120)}],['bwsoup','Nine.']],()=>{c6Hide();
  // six people stand up. Nobody has put a bowl down
  C6.cam=[15,11];bwMove(9,()=>{story([['narr','Everybody has lifted their bowl. You are the only one who has spilled anything.'],['bwfore','Nine times in thirteen days. He braces himself, up there, and it opens down here.',()=>{C6.cam=[19,13]}],['bwfore','That\'s my bunks, over that crack.',()=>{C6.cam=[36,19]}],['bwfore','And that\'s my hooks, that\'d shift them. On the sled. With THAT.',()=>{C6.cam=[34,9]}],['tock','I\'ve got a really good feeling about staying here.']],()=>{flags.bwEat=1;BW.busy=0;cutscene=null;C6.cam=null;bwSpawn();questTick();renderQuestHud();hud();autoSave()})})}))}
// ---------- the kitchen goes ----------
// n: how many seconds they have. The ropes are drawn in the ground pass; the people walk; the hut slides; the hole opens
function bwMove(n,after){if(BW.mv)return;const a=flags.bwAt||0,b=1-a,dir=b>a?1:-1;BW.mv=1;BW.left=n;BW.from=a;BW.to=b;BW.after=after;BW.dir=dir;flags.bwAt=b;BW.sp=((BWK[b][0]-BWK[a][0])*dir*TW)/Math.max(3,n-3.4);
 const bw=BWK[a],near=dist2P(bw[0],bw[1])<13;if(near){tone(660,.2,'triangle',.07,520);SFX.warn&&!cutscene&&0}
 for(let i=0;i<6;i++){const q=c7N('bwt'+i);if(!q)continue;const x=bw[0]+dir*(4+(i>>1)),y=bw[1]-1+(i%2)*2;sfGo('bwt'+i,[[x,y]],8,()=>turnTo(q,dir,0))}later(2,()=>{if(bwOn()&&BW.mv===1){BW.mv=2;bwFootK(a,0);if(dist2P(...bw)<15){c6Snd.iron();noiseF(4,.1,'lowpass',260,.6);avSay('bwt0','HUP!',1.4)}}})}
function bwTow(dt){if(!BW.mv)return;BW.left=Math.max(0,BW.left-dt);const K=BW.k,to=TX(BWK[BW.to][0]);if(BW.mv===2){const go=Math.min(Math.abs(to-K.x),BW.sp*dt),j=BW.dir*go*(.55+.45*Math.sin(BW.t*5))*1.0;const d=Math.abs(j)>Math.abs(to-K.x)?to-K.x:j*1.35;c7Move(K,Math.abs(d)>Math.abs(to-K.x)?to-K.x:d,0);
   for(let i=0;i<6;i++){const q=c7N('bwt'+i);if(q&&!q._sf){q.rx=(K.x/TW-.5)+BW.dir*(4+(i>>1));q.x=Math.max(2,Math.min(MW-3,Math.round(q.rx)));q.moved=T;q._w=T;turnTo(q,BW.dir,0)}}
   // it does not stop for anybody in the way of it
   for(const h of party){if(Math.abs(h.x-K.x/TW)<3.4&&h.y>=8&&h.y<=12&&!h.down){const s=freeNear(h.x,14);if(s){h.x=s[0];h.y=s[1];slid(h);if(h===P)travel=null;bwOnce('mind',()=>avSay('bwt1','Mind your back.',2.4))}}}
   if(fr()<dt*26)parts.push({x:K.x-BW.dir*52+fr()*20,y:FY(BWK[0][1])-fr()*16,vx:-BW.dir*(8+fr()*18),vy:-6-fr()*8,g:10,t:0,life:.9+fr()*.7,c:'rgba(190,176,170,.5)',s:2+fr()*2});
   if(Math.abs(to-K.x)<.4){BW.mv=3;bwFootK(BW.to,1);const e=party.find(h=>solid(h.x,h.y));if(e){const s=freeNear(e.x,14);if(s){e.x=s[0];e.y=s[1];slid(e)}}for(let i=0;i<6;i++){const q=c7N('bwt'+i);if(q)later(.5+i*.2,()=>bwOn()&&sfGo('bwt'+i,[BWH0[i]],2.4,()=>turnTo(q,i%2?-1:1,0)))}}}
 if(BW.left<=0&&BW.mv===3){BW.mv=0;BW.ct=64+fr()*30;bwBurst(BW.from);if(!flags.bwEat)flags.bwN=9;else flags.bwN=(flags.bwN||9)+1;const f=BW.after;BW.after=null;if(f)later(1.5,f)}}
function bwBurst(i){const[x,y]=BWK[i],q=BW.v[i],d=dist2P(x,y);rwLook(q,2);later(26,()=>{if(bwOn()&&BW.v[i]===q&&q.m3o.v===2)rwLook(q,0)});for(const h of party)if(Math.abs(h.x-x)<=1&&Math.abs(h.y-y)<=1){push(h,0,1,2,false)}
 if(d<18){shake(d<9?9:4);SFX.crash&&SFX.crash();noise(.9,.3*Math.max(.2,1-d/18),240);tone(52,1.2,'sawtooth',.08,34)}ring(TX(x),FY(y),'#ff8a3a',60,4);for(let k=0;k<44;k++)parts.push({x:TX(x)+fr()*24-12,y:FY(y)-6,vx:fr()*110-55,vy:-90-fr()*150,g:170,t:0,life:.8+fr()*.9,c:['#ffd070','#ff7a2c','#4a3a3a','#8a7a76'][(fr()*4)|0],s:fr()<.3?3:2})}
C6.gr.push(()=>{if(!bwOn())return;if(BW.mv===1||BW.mv===2){ctx.save();const K=BW.k,y=FY(BWK[0][1]);ctx.strokeStyle='#2a1c14';ctx.lineWidth=2.2;for(let i=0;i<6;i++){const q=c7N('bwt'+i);if(!q||BW.mv===1&&q._sf)continue;const X=q.rx*TW+12,Y=q.ry*TH+TH-14;for(const[c,o]of[['#2a1c14',1],['#c0a070',0]]){ctx.strokeStyle=c;ctx.lineWidth=o?2.4:1.3;ctx.beginPath();ctx.moveTo(K.x+BW.dir*68,y-20+(i%2)*14+o);ctx.lineTo(X,Y+o);ctx.stroke()}}ctx.restore()}
 // heat over whichever hole is new
 for(let i=0;i<2;i++)if(BW.v&&BW.v[i]&&BW.v[i].m3o.v===2){const[x,y]=BWK[i],im=glowOf('255,120,40');ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5+.14*Math.sin(T*5);ctx.drawImage(im,TX(x)-70,FY(y)-40,140,66);ctx.restore()}
 if(BW.on)bwMarks()});
C6.fr.push(dt=>{if(!bwOn()||!BW.k)return;BW.t+=dt;if(cutscene!=='c6'||BW.busy)bwTow(dt);
 // it comes round again whether or not he is watching. Not while something is trying to eat him
 if(!BW.mv&&!BW.on&&!cutscene&&flags.bwEat&&!flags.c11end){BW.ct-=dt;if(BW.ct<=0&&!(dlg&&dlg.n&&/^bw(t|soup)/.test(dlg.n.id))){avSay('bwsoup','Fourteen!',3);if(dist2P(16,13)<18){c6Snd.latch();bwOnce('call',()=>later(1,()=>avSay('bwt4','Bowls UP!',2.4)))}bwMove(14)}}
 for(let i=0;i<2;i++)if(BW.v[i].m3o.v===2&&fr()<dt*16)parts.push({x:TX(BWK[i][0])+fr()*18-9,y:FY(BWK[i][1])-4,vx:fr()*8-4,vy:-26-fr()*30,g:-6,t:0,life:1.2+fr(),c:['#ffb050','#ff6a2a','#ffe0a0'][(fr()*3)|0],s:1+fr()});
 BW.lid.forEach((q,i)=>{if(q.m3o.v===1&&fr()<dt*20){const a=fr()*6.3,r=34+fr()*20,X=TX(BWV[i][0]),Y=FY(BWV[i][1])-6;parts.push({x:X+Math.cos(a)*r,y:Y+Math.sin(a)*r*.5,vx:-Math.cos(a)*62,vy:-Math.sin(a)*31,g:0,t:0,life:.55,c:'rgba(190,226,240,.8)',s:1.4})}});
 if(fr()<dt*22){parts.push({x:P.rx*TW+(fr()-.5)*640,y:P.ry*TH+(fr()-.5)*330-60,vx:7+fr()*12,vy:10+fr()*8,g:0,t:0,life:4+fr()*2,c:fr()<.07?'#ff9a4a':['#a89a98','#8c7e7c','#c0b4b0'][(fr()*3)|0],s:1+fr()*1.2})}
 if(fr()<dt*5){const K=BW.k;parts.push({x:K.x+30,y:K.y-128,vx:4+fr()*6,vy:-11-fr()*7,g:-2,t:0,life:2.4+fr(),c:'rgba(170,156,154,.4)',s:3+fr()*2})}});
// ---------- the drake ----------
Object.assign(MD,{ashdrake:{n:'The Scarred Drake',hp:128,atk:12,def:3,xp:70,spd:100,boss:1,lv:13,col:'#d8b8a0',spr:'drake',weak:['pierce'],d:'It lunges, and then it lunges at wherever you went. The scar is from somebody with a hook.',ai:bwAi}});
Object.assign(PX_MON,{ashdrake:'drake'});PX_HIT.drake={se:5,ne:5};
{const f=bossIntro;bossIntro=function(m){if(m.k==='ashdrake')return;return f.apply(this,arguments)}}
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='bellows')s.add('drake');return s}}
// until somebody comes near, it goes round and round the sled
function bwSpawn(){if(!bwOn()||flags.drake||bwMon())return;const m=spawn('ashdrake',38,9,false,{unique:1,temp:1,aggro:6});m.nt=1e15;m.pt=2;return m}
{const o=MAPS.bellows,f=o.onLoad;o.onLoad=function(){f();if(state!=='title'&&flags.bwEat&&!flags.drake)bwSpawn()}}
const BWR=[[38,9],[38,12],[35,12],[31,11],[31,8],[34,7]];
C6.fr.push(dt=>{if(!bwOn()||cutscene)return;const m=bwMon();if(!m)return;if(BW.on){if(m.frozen>0)BW.cold=1;return}m.pt-=dt;if(m.pt<=0){m.pt=1.1+fr()*.8;m.pk=((m.pk||0)+1)%BWR.length;const q=BWR[m.pk];if(!entAt(...q)&&!solid(...q)){turnTo(m,q[0]-m.x,q[1]-m.y);m.x=q[0];m.y=q[1];m.moved=T;if(dist2P(...q)<14&&fr()<.4)noiseF(.4,.06,'bandpass',300,1.4)}}if(party.some(h=>!h.down&&cheb(h.x,h.y,m.x,m.y)<=5&&h.x>=27)&&!dlg&&canAct())bwFight()});
function bwFight(){const m=bwMon();if(!m||BW.on)return;Object.assign(BW,{on:1,st:0,cold:0,damp:[0,0,0],yl:0,aim:null});undoSnap=null;travel=null;m.awake=true;m.nt=clock+130;m.tele=null;turnTo(m,P.x-m.x,P.y-m.y);swing(m,P.x-m.x,P.y-m.y,.2);bwRoar(1);startCombat();bigText('THE SCARRED DRAKE','#ffb48a','It has the tool sled');fov();hud();later(2.2,()=>BW.on&&tockTip('Wide and slow, first. Then it aims at where you went!',6))}
const bwRoar=k=>{tone(150,.7,'sawtooth',.09*k,58);noiseF(.8,.2*k,'bandpass',420,1.2);shake(5*k)};
const bwDir=(m,x,y)=>{const a=x-m.x,b=y-m.y;return Math.abs(a)>=Math.abs(b)?[Math.sign(a)||1,0]:[0,Math.sign(b)||1]};
// down a line until something solid is in the way of it; w: how many squares either side
function bwLine(m,d,n,w){const o=[];for(let j=-w;j<=w;j++)for(let i=1;i<=n;i++){const x=m.x+d[0]*i+(d[0]?0:j),y=m.y+d[1]*i+(d[1]?0:j);if(!inb(x,y)||solid(x,y)&&!heroAt(x,y))break;o.push([x,y])}return o}
function bwPath(m,t){const o=[],n=Math.max(Math.abs(t[0]-m.x),Math.abs(t[1]-m.y));for(let i=1;i<=n+1;i++){const x=Math.round(m.x+(t[0]-m.x)*i/n),y=Math.round(m.y+(t[1]-m.y)*i/n);if(!inb(x,y)||solid(x,y)&&!heroAt(x,y))break;if(!o.some(q=>q[0]===x&&q[1]===y))o.push([x,y])}return o}
{const f=teleTiles;teleTiles=function(m){const t=m.tele;if(!t||m.k!=='ashdrake')return f(m);if(t.k==='bwlunge')return bwLine(m,t.d,7,1);if(t.k==='bwwheel')return bwPath(m,t.to);const o=[];for(let i=1;i<=4;i++)for(let j=-Math.min(2,i-1);j<=Math.min(2,i-1);j++){const x=m.x+t.d[0]*i+(t.d[0]?0:j),y=m.y+t.d[1]*i+(t.d[1]?0:j);if(inb(x,y)&&(!solid(x,y)||heroAt(x,y)))o.push([x,y])}return o}}
const bwCold=(a,b)=>BWV.some((v,i)=>BW.damp[i]>0&&(()=>{const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),1);for(let k=0;k<=n;k++)if(cheb(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,v[0],v[1])<=1.3)return true;return false})());
function bwCross(m,a){if(BW.cold||!bwCold(a,[m.x,m.y]))return;BW.cold=1;burst(wx(m),wy(m)-20,'#bfe8f8',20,60,-20,1.8,.8);noiseF(.7,.2,'highpass',1800,.7);ftext(wx(m),wy(m)-60,'ACROSS THE COLD','#bfe8f8',1.2,1.2);bwOnce('cold',()=>later(.6,()=>tockTip('It\'s swallowed the cold! Stand there and let it TRY!',5)))}
function bwAi(m){if(!BW.on){m.nt=1e15;return true}const d=cheb(m.x,m.y,P.x,P.y);if(m.frozen>0)BW.cold=1;
 for(let i=0;i<3;i++)if(BW.damp[i]>0&&--BW.damp[i]===0){rwLook(BW.lid[i],0);c6Snd.latch()}
 if(m.daze>0){m.daze--;m.open=Math.max(m.open||0,m.daze+1);if(m.daze)ftext(wx(m),wy(m)-58,'NO BREATH','#bfe8f8',.9,.8);return true}
 if(BW.yl){// it has had enough. It says so; what he does about it is up to him
  if(BW.yl++>=3){bwOff('off');return true}ftext(wx(m),wy(m)-60,'IT LOOKS AT THE GAP','#ffe2b0',1,1.1);turnTo(m,BWGAP[0]-m.x,BWGAP[1]-m.y);return true}
 if(BW.st===2){BW.st=3;const q=bwDir(m,P.x,P.y);if(d<=5){m.tele={k:'bwfire',d:q};turnTo(m,q[0],q[1]);SFX.warn();ftext(wx(m),wy(m)-58,BW.cold?'...':'IT BREATHES IN','#ff8a4a',1.2,.9);return true}}
 if(BW.st===3)BW.st=0;
 // round, until there is a line to come down
 const q=bwDir(m,P.x,P.y),L=bwLine(m,q,7,1);if(d<=7&&L.some(a=>a[0]===P.x&&a[1]===P.y)&&d>=2){m.tele={k:'bwlunge',d:q,n:2};BW.st=1;turnTo(m,q[0],q[1]);SFX.warn();ftext(wx(m),wy(m)-58,'!!','#ff3a2a',1.4,.8);return true}
 if(d<2){let b=null,v=-1;for(const[a,c]of D8){for(let k=3;k>=2;k--){const x=m.x+a*k,y=m.y+c*k;if(x<28||x>42||y<5||y>16||solid(x,y)||entAt(x,y))continue;const s=cheb(x,y,P.x,P.y)+fr()+(x===P.x||y===P.y?1.5:0);if(s>v){v=s;b=[x,y]}break}}if(b){const a=[m.x,m.y];turnTo(m,P.x-b[0],P.y-b[1]);m.x=b[0];m.y=b[1];m.moved=T;slid(m);noiseF(.3,.12,'lowpass',700,.7);burst(TX(a[0]),FY(a[1]),'#b0a29e',12,70,40,2,.7);bwCross(m,a);return true}}
 const a=[m.x,m.y];for(let s=0;s<2;s++){let b=null,v=1e9;for(const[i,j]of D8){const x=m.x+i,y=m.y+j;if(x<27||y>17||solid(x,y)||entAt(x,y))continue;const w=Math.abs(cheb(x,y,P.x,P.y)-3)+Math.min(Math.abs(x-P.x),Math.abs(y-P.y))*.8+fr()*.2;if(w<v){v=w;b=[x,y,i,j]}}if(!b)break;m.x=b[0];m.y=b[1];m.moved=T;turnTo(m,b[2],b[3])}bwCross(m,a);return true}
{const f=resolveTele;resolveTele=function(m){const t=m.tele;if(!t||m.k!=='ashdrake')return f(m);
  if(t.k==='bwlunge'&&--t.n>0){ftext(wx(m),wy(m)-58,'NOW','#ff3a2a',1.3,.7);SFX.warn();return}
  const L=teleTiles(m);m.tele=null;const from=[m.x,m.y],on=h=>L.some(q=>q[0]===h.x&&q[1]===h.y);
  if(t.k==='bwfire'){if(BW.cold){// a surprised little cough
     BW.cold=0;m.daze=3;m.open=3;swing(m,t.d[0],t.d[1],.1,3);tone(420,.08,'square',.06,260);noise(.12,.16,900);for(let i=0;i<9;i++)parts.push({x:wx(m)+t.d[0]*30,y:wy(m)-32,vx:t.d[0]*20+fr()*16-8,vy:-10-fr()*14,g:-8,t:0,life:.9+fr()*.5,c:'rgba(210,214,218,.7)',s:3});ftext(wx(m),wy(m)-62,'koff','#e8f0f4',1.5,1.5);return}
   swing(m,t.d[0],t.d[1],.2,3);bwRoar(.7);shake(7);for(const[x,y]of L){for(let i=0;i<4;i++)parts.push({x:TX(x)+fr()*24-12,y:FY(y)-fr()*10,vx:t.d[0]*50+fr()*30-15,vy:t.d[1]*30-20-fr()*40,g:-20,t:0,life:.4+fr()*.5,c:['#fff0b0','#ffb040','#ff6a20'][(fr()*3)|0],s:2+fr()*2})}
   for(const h of party)if(!h.down&&on(h))withP(h,()=>{hurtP(Math.round(m.atk*1.7),m,{heavy:1,ranged:1});if(!P.down)P.burn=Math.max(P.burn||0,2)});m.open=1;return}
  // it goes down its line, and stops in front of whoever it hit, or at whatever was in the way
  const wheel=t.k==='bwwheel',D=wheel?[Math.sign(t.to[0]-m.x),Math.sign(t.to[1]-m.y)]:t.d,mid=wheel?L:bwLine(m,t.d,7,0);let end=from,hit=0,wall=0;
  for(const[x,y]of mid){if(entAt(x,y)&&entAt(x,y)!==m)break;end=[x,y]}if(!wheel){const i=mid.length,x=m.x+D[0]*(i+1),y=m.y+D[1]*(i+1);if(i<7&&i<=4&&inb(x,y)&&solid(x,y))wall=1}
  const vis=L.filter(q=>on(q)&&0);for(const h of party)if(!h.down&&on(h)&&(wheel||Math.abs(h.x-from[0])+Math.abs(h.y-from[1])<=mid.length+2)){hit=1;withP(h,()=>{hurtP(Math.round(m.atk*(wheel?1.9:2.2)),m,{heavy:1});if(!P.down)push(P,D[0],D[1],2,false)})}
  swing(m,D[0]||1,D[1],.5,1);m.x=end[0];m.y=end[1];slid(m);m.moved=T;SFX.slam();shake(wheel?7:9);noiseF(.4,.2,'lowpass',600,.7);for(const[x,y]of mid)burst(TX(x),FY(y),'#b8aaa6',4,60,50,2,.7);bwCross(m,from);
  if(wall&&!hit){ftext(wx(m),wy(m)-60,'SHIELDED','#ffe08a',1.2,1.1);SFX.crash&&SFX.crash();shake(8)}
  if(!wheel){// and it is already turning. The mark is wherever he is standing now
   const h=party.filter(h=>!h.down).sort((a,b)=>cheb(a.x,a.y,m.x,m.y)-cheb(b.x,b.y,m.x,m.y));const k=h.includes(P)&&!P.down?P:h[0];if(!k)return;m.tele={k:'bwwheel',to:[k.x,k.y]};turnTo(m,k.x-m.x,k.y-m.y);tone(1300,.25,'sine',.06,1700);ftext(wx(m),wy(m)-60,'IT WHEELS','#ffffff',1.2,1);bwOnce('wh',()=>later(.25,()=>tockTip('White line! It\'s after the square you\'re ON. Move AGAIN!',5)));return}
  BW.st=2;if(!hit){m.open=1;ftext(wx(m),wy(m)-60,'BOTH SPENT','#ffe08a',1.1,1)}}}
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){if(!m||m.k!=='ashdrake'||m.dead)return f.apply(this,arguments);if(!BW.on){bwFight()}
  if(BW.yl){BW.yl=0;BW.mad=1;ftext(wx(m),wy(m)-60,'IT WAS LEAVING','#ff8a6a',1.1,1.2);return f.call(this,m,Math.round(d*1.4),crit,delay,o)}
  const op=m.daze>0?1.5:m.open>0?1:.34,k=Math.max(1,Math.round(d*op));if(op<1)ftext(wx(m),wy(m)-56,'HIDE','#c8b8b0',.8,.6);
  if(!BW.mad&&m.hp-k<=m.max*.26){const r=f.call(this,m,Math.max(0,Math.round(m.hp-m.max*.26)),crit,delay,o);m.tele=null;m.daze=0;BW.yl=1;BW.st=0;m.nt=clock+100;ftext(wx(m),wy(m)-72,'IT HAS HAD ENOUGH','#ffe2b0',1.3,1.6);later(.4,()=>tockTip('It wants to go! Let it, if you like. Or don\'t.',5.5));tone(300,.8,'sine',.06,180);return r}
  return f.call(this,m,k,crit,delay,o)}}
{const f=killMon;killMon=function(m){const r=f.apply(this,arguments);if(m&&m.k==='ashdrake'&&!flags.drake)later(.5,()=>bwOff('dead'));return r}}
function bwOff(how){if(!bwOn()||flags.drake)return;const m=bwMon();flags.drake=how;BW.on=0;BW.lid.forEach(q=>rwLook(q,0));if(m){m.tele=null;const X=wx(m),Y=wy(m);mons=mons.filter(q=>q!==m);BW.fly={x:X,y:Y,t:0};noiseF(1.4,.2,'lowpass',500,.6);burst(X,Y,'#b0a29e',30,120,60,2.2,1)}checkCombat();if(combat)endCombat();questTick();renderQuestHud();autoSave();later(how==='off'?2:1.4,()=>bwBack())}
// the cooks take back what is theirs
function bwBack(){if(!bwOn())return;if(cutscene||dlg){later(1,bwBack);return}const S=BW.sled;for(const x of[BWS[0]-1,BWS[0]])map[BWS[1]][x]=0;avSay('bwt5','That\'s OURS, that is!',3);BW.pull=1;['bwt5','bwt4'].forEach((id,i)=>sfGo(id,[[BWS[0]-3,BWS[1]+i]],6,()=>{if(i===0)BW.pull=2}));later(9,()=>{if(BW.pull===1)BW.pull=2})}
C6.fr.push(dt=>{if(BW.fly&&bwOn()){const f=BW.fly;f.t+=dt;f.x+=dt*(40+f.t*70);f.y-=dt*(20+f.t*60);if(f.t>4)BW.fly=null}
 if(!bwOn()||BW.pull!==2||!BW.sled)return;const S=BW.sled,tx=TX(27)-12,ty=FY(13)+1,dx=tx-S.x,dy=ty-S.y,l=Math.hypot(dx,dy);if(l<1){BW.pull=0;map[13][26]=map[13][27]=5;for(const h of party)if(solid(h.x,h.y)){const s=freeNear(h.x,h.y+1);if(s){h.x=s[0];h.y=s[1];slid(h)}}['bwt5','bwt4'].forEach((id,i)=>sfGo(id,[BWH0[5-i]],3));if(!flags.hook)avSay('bwfore','You. Courier. Come here.',4);return}
 const k=Math.min(l,dt*46);c7Move(S,dx/l*k,dy/l*k);['bwt5','bwt4'].forEach((id,i)=>{const n=c7N(id);if(n&&!n._sf){n.rx=S.x/TW-.5-2;n.ry=S.y/TH-1+i;n.x=Math.round(n.rx);n.y=Math.round(n.ry);n.moved=T;turnTo(n,-1,0)}})});
C6.ov.push(()=>{if(!bwOn()||!BW.fly||!pxGet('drake'))return;const f=BW.fly,A=PX.drake.walk.ne,im=A[Math.floor(f.t*12)%A.length];ctx.globalAlpha=Math.max(0,1-f.t/4);ctx.drawImage(im,f.x-im.width/2,f.y-im.height);ctx.globalAlpha=1});
// the two warnings: a white line along its ribs, and a double track in the ash
function bwMarks(){const m=bwMon();if(!m||!m.tele)return;const t=m.tele,k=.55+.4*Math.sin(T*12);if(t.k==='bwwheel'){const X=wx(m),Y=FY(m.y),x=TX(t.to[0]),y=FY(t.to[1])-5,l=Math.hypot(x-X,y-Y)||1,nx=-(y-Y)/l*5,ny=(x-X)/l*3.4;ctx.save();ctx.lineCap='round';for(const[c,w,o]of[['rgba(30,20,22,.75)',4.4,1],['rgba(255,255,255,'+k+')',2.2,0]])for(const s of[-1,1]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(X+nx*s,Y-4+ny*s+o);ctx.lineTo(x+nx*s,y+ny*s+o);ctx.stroke()}ctx.strokeStyle='rgba(255,255,255,'+(k+.1)+')';ctx.lineWidth=2;ctx.strokeRect(t.to[0]*TW+3,t.to[1]*TH+2,TW-6,TH-4);ctx.restore()}}
C6.ov.push(()=>{if(!bwOn()||!BW.on)return;const m=bwMon();if(!m||!m.tele||m.tele.k!=='bwwheel')return;const f=m.face<0?-1:1,X=wx(m),Y=wy(m);trnAt(X,Y,()=>{ctx.save();ctx.strokeStyle='rgba(255,255,255,'+(.7+.3*Math.sin(T*16))+')';ctx.lineWidth=2.4;ctx.lineCap='round';ctx.shadowColor='#fff';ctx.beginPath();ctx.moveTo(X-f*20,Y-38);ctx.quadraticCurveTo(X-f*2,Y-24,X+f*8,Y-14);ctx.stroke();ctx.restore()})});
{const f=snap;snap=function(){f();const m=bwMon();BW.snap=BW.on&&bwOn()?JSON.stringify([BW.st,BW.cold,BW.damp,BW.yl,BW.mad||0,m&&m.daze||0]):null}}
{const f=undo;undo=function(){const w=undoSnap,r=f.apply(this,arguments);if(!w||undoSnap||!BW.snap||!BW.on||!bwOn())return r;let z;[BW.st,BW.cold,BW.damp,BW.yl,BW.mad,z]=JSON.parse(BW.snap);BW.snap=null;BW.lid.forEach((q,i)=>rwLook(q,BW.damp[i]>0?1:0));const m=bwMon();if(m)m.daze=z;fov();hud();return r}}
// ---------- what can be used ----------
const bwLid=i=>({n:'A Cold Vent',d:()=>BW.damp[i]>0?'Open. It pulls at your sleeve.':'They fit a lid when one dies. Put your hand near it: it breathes IN.',acts:[{n:'Open the damper',r:'safe',w:'one action',renew:1,cond:()=>!(BW.damp[i]>0),no:'It is open.',f:o=>{BW.damp[i]=5;rwLook(o,1);c6Snd.latch();noiseF(1,.16,'highpass',1200,.6);swing(P,o.tx-P.x,o.ty-P.y,.2);if(!BW.on)later(6,()=>{if(bwOn()&&!BW.on){BW.damp[i]=0;rwLook(o,0)}});const m=bwMon();if(m&&BW.on&&cheb(m.x,m.y,BWV[i][0],BWV[i][1])<=1)bwCross(m,[m.x,m.y]);return'It pulls the ash in from all round.'}}]});
Object.assign(FL,{bwlid0:bwLid(0),bwlid1:bwLid(1),bwlid2:bwLid(2),bwsled:{n:'The Tool Sled',d:()=>flags.drake?'Home. Two of the hooks are already out.':'Picks, rope, and five long hooks. There are tooth marks in the crate.',acts:[]},bwtable:{n:'Breakfast',d:()=>'Seven bowls. Nobody\'s is more than half full, and nobody has asked why.',acts:[]},bwform:{n:'A Bench',d:()=>'It has runners. Everything has runners.',acts:[]},
 bwkitchen:{n:'The Kitchen',d:()=>'It has moved '+(flags.bwN||9)+' times. The pans have been hung so that they all swing the same way.',acts:[]},bwbunk:{n:'A Row Of Bunks',d:()=>flags.hook?'Two people are arguing about where to put the first hook.':'The far end is over the crack. Somebody has made the beds.',acts:[]},bwstake:{n:'A Number On A Stick',d:()=>'Where the stove was, that time.',acts:[]},bwarch:{n:'Where The Path Starts',d:()=>'Two rails, and a strip of cloth from everybody who has gone up. There are fewer from people who came down.',acts:[]},bwmouth:{n:'The Foot Of The Slide',d:()=>'Everything he has ever thrown away came out of here. Most of it is a town now.',acts:[]},
 bwold0:{n:'Where The Stove Was',d:()=>'It knows exactly where the stove was.',acts:[]},bwold1:{n:'Where The Stove Was',d:()=>'It knows exactly where the stove was.',acts:[]}});
