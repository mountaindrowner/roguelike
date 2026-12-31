// ================= C09.1 The Seam of Hours: the ore route down, and what the rock does with a blow =================
// Unfinished motions have collected in the rock. Tap a nail into a timber, turn your back, and it goes in another inch by itself.
// It is one rule, and it holds for everything down here: a blow is still there on the next beat, and falls again once nobody who struck
// it is looking (smEcho). His own second blow lands only if he has turned away or moved; theirs always does, and is drawn as a narrower
// outline on the same tiles. The Master's hammers are the same rule with somebody selling it (90zz_b_forge.js).
// flags.seam: he has come down · flags.nail: taps seen (0..4) · flags.jam: the propped heading, 0 shut · 1 tapped · 2 · 3 · 4 down
// flags.seamWon: the working is clear · flags.forge: he has seen the foundry
const SM={E:[],b:0,jam:null,nail:0,nt:0,told:{}};
const smOn=()=>avOn('seam'),smOnce=(k,f)=>{if(SM.told[k])return;SM.told[k]=1;f()};
// ---------- the errand ----------
QUESTS.hours={n:'What a Second Sells For',main:1,st:[
 {t:'Hollowhearth\'s lower lift goes all the way down, to the ore.',auto:()=>flags.seam},
 {t:'Through the mine. The rock down here finishes things.',auto:()=>flags.forge},
 {t:'The next roster is already on the board.',auto:()=>flags.rosterDown},
 {t:'He has his fist around the brake.',auto:()=>flags.hammer},
 {t:'Under the grate. Find where the weight goes.',auto:()=>flags.sent},
 {t:'There is somebody at the foot of the lift, in a dressing gown.',auto:()=>flags.scrap},
 {t:'Hemmer\'s Rest. Nobody wants anything.',auto:()=>flags.slip2},
 {t:'North, with the scrap.',auto:()=>flags.c9end},
 {t:'Out of the tunnel, at Emberstead. (The next chapter is still being written.)'}]};
const smLive=()=>!!flags&&Q('hours')>=0;
{const f=questTick;questTick=function(){if(flags&&flags.c8end&&qs.hours==null&&!questBusy&&cutscene!=='c6')qs.hours=0;return f.apply(this,arguments)}}
{const f=renderQuestHud;renderQuestHud=function(){f();const e=$('quest');if(!e||!smLive()||tutText())return;const q=QUESTS.hours;e.innerHTML='<b>'+q.n+'</b>'+esc(stepText(q.st[Q('hours')]))}}
{const f=mainGoal;mainGoal=function(){if(!smLive())return f();switch(Q('hours')){case 0:return{map:'hhearth',label:'Hollowhearth, the lower lift'};case 1:return{map:'seam',label:'The Seam of Hours'};case 2:case 3:case 5:return{map:'anvil',label:'The Anvil Deeps'};case 4:return{map:'anvilr',label:'Under the forge'};case 6:case 7:return{map:'hemmer',label:'Hemmer\'s Rest'}}return null}}
// ---------- paint ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 // raw rock: brown-black, bedded on a slant, split
 for(const[n,seed,C]of[['sm_rock',1301,['#1c181a','#3a322f','#443a35','#332c2b','#4e433c']],['sm_dark',1302,['#121014','#262228','#2c272c','#221e24','#332d30']]])b3Tex(n,B(64,64,seed,({F,P,R,g})=>{F(0,0,64,64,C[1]);for(let i=0;i<26;i++){const y=R()*76-6,c=C[1+((R()*4)|0)],h=2+R()*6;g.fillStyle=c;g.beginPath();g.moveTo(0,y);g.lineTo(64,y-9);g.lineTo(64,y-9+h);g.lineTo(0,y+h);g.fill();g.fillStyle=b3C(c,1.34);for(let x=0;x<64;x++)if(R()<.7)g.fillRect(x,(y-x*9/64)|0,1,1)}for(let i=0;i<8;i++){let x=R()*64,y=R()*30;for(let k=0;k<12+R()*18;k++){P(x&63,y&63,C[0]);P((x+1)&63,y&63,b3C(C[4],1.1));x+=R()-.42;y++}}for(let i=0;i<40;i++)P((R()*64)|0,(R()*64)|0,R()<.5?C[0]:b3C(C[4],1.3))}),1);
 // the seam: a bed of pale mineral with the same small stroke in it over and over, a little further along each time
 b3Tex('sm_seam',B(96,32,1303,({F,P,R,g})=>{for(let y=0;y<32;y++){const k=1-Math.abs(y-16)/16;F(0,y,96,1,b3C('#3e5a6c',.35+k*1.05))}for(let i=0;i<260;i++)P((R()*96)|0,6+((R()*20)|0),R()<.5?'#7ea4b4':'#c4dce0');for(let s=0;s<6;s++)for(let k=0;k<5;k++){g.strokeStyle='rgba(240,232,196,'+(.2+k*.17)+')';g.lineWidth=1.4;const x=6+s*16+k*1.6,a=-1.2+k*.36;g.beginPath();g.moveTo(x,22);g.lineTo(x+Math.cos(a)*9,22+Math.sin(a)*13);g.stroke()}for(let x=0;x<96;x++){const a=2+Math.sin(x*.31)*1.5+R()*2,b=29+Math.sin(x*.23)*1.5-R()*2;F(x,0,1,a,'#241f20');F(x,b,1,32-b,'#241f20')}}));
 b3Tex('sm_sign',B(64,26,1304,({F,g})=>{F(0,0,64,26,'#4a3420');F(1,1,62,24,'#c8b48a');g.fillStyle='#2a1a12';g.textAlign='center';g.textBaseline='middle';g.font='bold 7px Georgia,serif';g.fillText('BIND YOUR PICK',32,8.4,58);g.font='6.4px Georgia,serif';g.fillText('before you eat',32,17.6,56)}));
 b3Tex('sm_rope',B(16,16,1305,({F})=>{F(0,0,16,16,'#9a8258');for(let y=0;y<16;y+=4){F(0,y,16,1,'#c4aa78');F(0,y+3,16,1,'#5a4a30')}}),1)}}
Object.assign(B3MAT,{sm_rock:5,sm_dark:5});
// ---------- a place cut out of rock, made from its own plan: walls behind and beside the floor, and a broken lip in front of it ----------
// o.t rock · o.H how high · o.seam draw the vein along the back · o.h(x,y) a height of its own for a cell (or null)
function smShell(M,x,z,id,ty,o){const rows=MAPS[id].rows,W=rows[0].length,H=rows.length,X=t=>x+(t-W/2)*24,Z=r=>z+24*(r-ty-1)+1,R=rng(hashStr(id)+7),fl=(a,b)=>a>=0&&b>=0&&a<W&&b<H&&!'X'.includes(rows[b][a]);M.ref=[x,20,Z(H/2)];
 for(let b=0;b<H;b++)for(let a=0;a<W;a++){if(fl(a,b))continue;let near=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(fl(a+i,b+j))near=Math.max(near,Math.max(Math.abs(i),Math.abs(j))===1?2:1);if(!near)continue;
   let up=99;for(let k=1;k<=7;k++)if(fl(a,b-k)||k<3&&(fl(a-1,b-k)||fl(a+1,b-k))){up=k;break}
   let h=(o.H||110)*(.86+R()*.28)*(near===1?1.12:1);if(up<99)h=Math.min(h,up===1?6+R()*9:up===2?12+R()*14:up*17+R()*10);const q=o.h&&o.h(a,b);if(q!=null)h=q;if(h<=0)continue;
   const j=()=>(R()-.5)*5,t=near===1?(o.t2||'sm_dark'):(o.t||'sm_rock'),f=fl(a,b+1)&&!o.flush?R()*5:0;b3Box(M,t,X(a)-1+j()*.3,X(a+1)+1+j()*.3,0,h,Z(b)-2,Z(b+1)+f,{top:'sm_dark',sh:o.sh});
   if(h>60&&!o.flush){const n=1+((R()*2)|0);for(let i=0;i<n;i++)b3Prism(M,t,X(a+.2+R()*.6),Z(b+.3+R()*.4),9+R()*7,2+R()*4,h-3,h+10+R()*22)}
   // what has come off the wall, at the foot of it
   if(near===2&&up===99&&fl(a,b+1)&&R()<.34)b3Prism(M,t,X(a+R()),Z(b+1)+4+R()*4,3+R()*4,1.6,0,3+R()*5)}
 if(o.seam)for(let b=0;b<H-1;b++)for(let a=0;a<W;a++){if(fl(a,b)||!fl(a,b+1))continue;const y=q=>o.seam+Math.sin(q*.55)*9+Math.sin(q*.23+1)*7,za=Z(b+1)+5.6;b3Q(M,'sm_seam',[X(a),y(a),za],[X(a+1),y(a+1),za],[X(a+1),y(a+1)+15,za],[X(a),y(a)+15,za],24,16,{ref:[X(a),y(a),za-30],ol:false,sh:.95})}}
// the floor of such a place: trodden stone, chips, damp. c: four stones
function smFloor(g,C,o){o=o||{};const R=rng(hashStr(cur.id)+11),W=MW*TW,H=MH*TH;g.fillStyle='#07060a';g.fillRect(0,0,W,H);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(cur.rows[y][x]==='X')continue;g.fillStyle=C[(hash(x>>1,y)*C.length)|0];g.fillRect(x*TW,y*TH,TW,TH);for(let i=0;i<9;i++){g.fillStyle=b3C(C[(R()*C.length)|0],.76+R()*.5);g.fillRect((x*TW+R()*20)|0,(y*TH+R()*11)|0,2+R()*6,1)}if(R()<.18){const a=x*TW+R()*18,b=y*TH+R()*8;g.fillStyle='rgba(8,6,8,.5)';g.fillRect(a|0,(b|0)+2,5,1);g.fillStyle=b3C(C[0],1.5);g.fillRect(a|0,b|0,4,2)}}
 for(let i=0;i<MW*MH/26;i++){const x=(R()*MW)|0,y=(R()*MH)|0;if(cur.rows[y][x]==='X')continue;g.fillStyle='rgba(6,6,12,'+(.16+R()*.2)+')';g.beginPath();g.ellipse(x*TW+12,y*TH+6,16+R()*26,6+R()*8,0,0,6.3);g.fill()}
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(cur.rows[y][x]==='X')continue;const X=x*TW,Y=y*TH,w=(a,b)=>!cur.rows[b]||cur.rows[b][a]==null||cur.rows[b][a]==='X';for(let i=0;i<5;i++){g.fillStyle='rgba(4,3,8,'+(.34-i*.06)+')';if(w(x,y-1))g.fillRect(X,Y+i*2,TW,2);if(w(x-1,y))g.fillRect(X+i*3,Y,3,TH);if(w(x+1,y))g.fillRect(X+TW-3-i*3,Y,3,TH)}}}
// ---------- the pieces ----------
const smSet=(M,x,c,w,h)=>{for(const s of[-1,1]){p3Beam(M,'wood',[x+s*(w/2+3),0,c+1],[x+s*(w/2-1),h,c],5);kbx(M,'woodL',x+s*(w/2+3),c+1,8,8,0,2)}kbx(M,'wood',x,c,w+16,7,h-2,h+5);p3Beam(M,'wood',[x-w/2+1,h-14,c],[x-w/2+13,h,c],3);p3Beam(M,'wood',[x+w/2-1,h-14,c],[x+w/2-13,h,c],3)};
ktMore({
 smrock:{n:'The Seam of Hours',g:'The mountain',big:1,flat:1,f(M,{x,z}){smShell(M,x,z,'seam',10,{H:112,seam:40})}},
 // a timber set across the drift: legs, a cap, wedges; the lamp hangs from the middle of it
 smprop:{n:'A timber set',g:'The mountain',big:1,flat:1,vs:2,f(M,{x,z,v}){const c=z-12;M.ref=[x,40,c-40];for(const zz of[c-26,c+34]){p3Post(M,'wood',x,zz,3,0,70);kbx(M,'woodL',x,zz,9,9,0,2)}kbx(M,'wood',x,c+4,8,78,68,75);kbx(M,'woodL',x,c-26,7,7,64,68);kbx(M,'woodL',x,c+34,7,7,64,68);if(!v){hhChain(M,x,c+4,52,68,1.6);kbx(M,'p_iron',x,c+4,6,6,50.6,52);kbx(M,'winS',x,c+4,4.6,4.6,44,50.6,{sh:2});kbx(M,'p_iron',x,c+4,6,6,42.6,44);kglow(M,x,47,c+8)}}},
 // the prop with the nail in it. v: how far it has gone in
 smnail:{n:'A timber, and a nail',g:'The mountain',big:1,vs:5,f(M,{x,z,v}){const c=z-12;p3Post(M,'wood',x,c,6,0,84);kbx(M,'woodL',x,c,17,17,0,3);kbx(M,'wood',x,c,34,10,84,91);for(let i=0;i<7;i++){const a=i*.9;kbx(M,'p_iron',x+Math.cos(a)*4.4,c+5.6,1.4,1.4,14+i*3.6,15.4+i*3.6)}const l=9-v*2.1;if(l>.7)p3Beam(M,'c6_brass',[x,46,c+5],[x,46,c+5+l],1.5);kbx(M,'c6_brass',x,c+5.4+l,4,1.4,44,48)}},
 smtable:{n:'The crib table',g:'The mountain',big:1,f(M,{x,z}){const c=z-12;for(const s of[-1,1])for(const q of[-1,1])kbx(M,'wood',x+s*26,c+q*7,3.4,3.4,0,18);kbx(M,'planks',x,c,62,21,18,21,{top:'woodL'});for(const[a,b]of[[-18,-3],[2,3],[18,-4]]){p3Drum(M,'c6_cream','c6_cream',x+a,c+b,4.6,5,21,22.4);kbx(M,'ln_crust',x+a,c+b,5,4,22.4,25)}p3Drum(M,'p_iron','soot',x-6,c-5,4,3.4,21,29);kcandle(M,x+10,c-1,21);
   // every pick on the table has string round it
   for(const[a,b,k]of[[-8,6,.2],[16,7,-.15]]){p3Beam(M,'woodL',[x+a-13,22.4,c+b],[x+a+13,22.4,c+b+k*20],2);p3Beam(M,'p_iron',[x+a+11,22.6,c+b-7],[x+a+13,22.6,c+b+7],2);for(let i=0;i<5;i++)kbx(M,'sm_rope',x+a+4+i*1.7,c+b+k*8,1.2,4,20.8,24.6)}}},
 smbench:{n:'A plank to sit on',g:'The mountain',big:1,f(M,{x,z}){const c=z-12;for(const s of[-1,1])kbx(M,'sm_rock',x+s*20,c,12,10,0,9);kbx(M,'planks',x,c,58,11,9,11.6,{top:'woodL'})}},
 smsign:{n:'A notice',g:'The mountain',big:1,flat:1,f(M,{x,z}){const b=z-15;kbx(M,'wood',x,b,44,2,38,62);b3Q(M,'sm_sign',[x-21,39,b+1.4],[x+21,39,b+1.4],[x+21,61,b+1.4],[x-21,61,b+1.4],64,26,{ref:[x,50,b-20],ol:false,sh:.62})}},
 // the heading, propped shut with whatever was to hand. v 0..3: how far the wedge has gone · 4: down
 smjam:{n:'A propped heading',g:'The mountain',big:1,vs:5,f(M,{x,z,v}){const c=z-12,k=v;if(v===4){for(let i=0;i<9;i++)p3Beam(M,i%2?'planks':'wood',[x-16+(i*13)%30,1.4+i%3,c-34+i*9],[x+12-(i*7)%16,2.4,c-24+i*8],3.4);for(let i=0;i<7;i++)b3Prism(M,'sm_rock',x-14+(i*17)%32,c-30+i*11,4+i%3,2,0,4+i%4);return}
   for(let i=0;i<8;i++){const t=(i%2?1:-1)*(1+k*.8),zz=c-34+i*10.4;p3Beam(M,i%3?'planks':'wood',[x+t,0,zz],[x-t*1.6+k*2,66-(i%3)*5,zz],7)}for(const h of[18,46])p3Beam(M,'wood',[x-8-k,h,c-36],[x-8-k*2,h+k*2,c+40],5);p3Beam(M,'wood',[x-26,0,c+12],[x-7,38,c+4],6);
   // the wedge: a pale thing that sticks out less each time
   const w=16-k*4.4;kbx(M,'woodL',x-12-w/2,c+4,w,9,38,44);kbx(M,'c6_cream',x-12-w,c+4,1.6,9.6,37.6,44.4)}},
 // the bench of ore, and the things that have come up out of it
 smtip:{n:'The tip',g:'The mountain',big:1,f(M,{x,z}){const c=z-14,R=rng(88);for(let i=0;i<26;i++){const a=R()*6.28,d=Math.sqrt(R()),r=1-d;b3Prism(M,R()<.3?'av_ore':'sm_rock',x+Math.cos(a)*d*46,c+Math.sin(a)*d*19,7+R()*6,3,0,6+r*30+R()*6)}for(const[a,b,h,r]of[[-22,14,6,9],[14,15,5,7],[30,9,8,6]]){p3Disc(M,'c6_brass',x+a,h+r*.6,c+b,r);for(let i=0;i<8;i++){const q=i*.785;kbx(M,'c6_brass',x+a+Math.cos(q)*r,c+b,2.4,2,h+r*.6+Math.sin(q)*r-1.2,h+r*.6+Math.sin(q)*r+1.2)}}kbx(M,'c6_cream',x-3,c+16,9,1.4,3,13);p3Beam(M,'soot',[x-3,8,c+17],[x-3,12,c+17],1);p3Beam(M,'soot',[x-3,8,c+17],[x,8,c+17],1)}},
 smtruck:{n:'An ore truck',g:'The mountain',big:1,vs:2,f(M,{x,z,v}){const c=z-12;for(const s of[-1,1])for(const a of[-12,12])p3Disc(M,'p_wheel',x+a,6,c+s*8,6,s<0?1:0);b3Box(M,'p_iron',x-20,x+20,9,12,c-10,c+10);b3Prism(M,'p_iron',x,c,15,21,12,27);if(!v){const R=rng(3);for(let i=0;i<9;i++)b3Prism(M,'av_ore',x-13+R()*26,c-6+R()*12,5+R()*3,2,24,31+R()*6)}else kbx(M,'soot',x,c,28,15,26.4,27.2)}}});
Object.assign(DFOOT,{smtable:[64,22,22],smbench:[58,12,12],smtruck:[42,20,34],smtip:[92,40,36]});

// ---------- the place ----------
MAPS.seam=(()=>{const g=[];for(let y=0;y<21;y++)g.push([...'X'.repeat(48)]);const box=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y][x]=c};
 box(3,8,8,12,'.');box(9,9,14,11,'.');box(15,6,25,13,'.');box(16,5,23,5,'.');box(26,9,28,11,'.');box(29,6,40,14,'.');box(31,5,38,5,'.');box(41,9,46,11,'.');
 g[7][5]='L';for(const y of[9,10,11])g[y][46]='E';box(4,7,4,7,'X');for(let x=8;x<45;x++)if(g[10][x]==='.')g[10][x]='r';for(const[x,y]of[[18,7],[19,7],[20,7],[23,6],[34,6],[35,6],[36,6]])g[y][x]='i';for(const x of[18,19,20])g[8][x]='i';
 return{id:'seam',name:'The Seam of Hours',sub:'Bind your pick',bio:'inside',tier:3,key:3,wisps:0,noTurn:1,rise:()=>0,camBox:[8,7,41,12],deep:{a:.44,l:.97,c:'#ccd0d8'},sea:'#07060a',rows:g.map(r=>r.join('')),
  legend:{X:{m:5},i:{m:5},r:ktProp('rails',{solid:0}),L:{exit:{to:'hhearth',at:'lift',label:'Up, in the cage'},path:1},E:{exit:{to:'anvil',at:'start',label:'The Anvil Deeps',lock:()=>flags.seamWon?null:'Not with those behind you.'},path:1}},
  spawns:{start:[5,9],east:[44,10]},nolane:['start','east'],firstVisit(){},onLoad(){smLoad()},ground2(g){smFloor(g,['#4a423c','#443c38','#504640','#3e3734'])},onWait(){}}})();
C3MAPS.add('seam');TONE.seam=.2;OST_PLACE.seam='night';AVDARK.add('seam');AVLUM.seam=[[.4,.38,.4],[.62,.62,.7]];
function smLoad(){Object.assign(AV,{t:0,seq:[]});SM.E=[];SM.b=0;const p=rtPut('smrock',24,10,{dx:-12,as:'smrock',fy:-3});p.up=0;p.all=1;
 avPut('hhlift',5,7,{fy:6.6,as:'smlift'}).see=1;for(const[x,v]of[[11,0],[27,1],[43,0]]){const q=avPut('smprop',x,10,{v,fy:9.2,as:'smprop'+x});q.see=1}avPut('smnail',23,6,{v:Math.min(4,flags.nail||0),fy:6.2});avPut('smtable',19,7,{fy:7.2});avPut('smbench',19,8,{fy:8.3});avPut('smsign',16,5,{fy:4.4,dx:6});
 SM.jam=avPut('smjam',26,10,{v:flags.jam||0,fy:10.2});if((flags.jam||0)<4)for(const y of[9,10,11])map[y][26]=5;avPut('smtip',35,6,{fy:6.4});avPut('smtruck',13,10,{v:1,fy:10.1});avPut('smtruck',31,10,{v:0,fy:10.1});map[10][13]=5;map[10][31]=5;
 c6Cold('seam',[[11,10,46,4,150,[1,.72,.42]],[43,10,46,4,150,[1,.72,.42]],[5,8,50,10,130,[1,.74,.44]],[19,7,40,10,130,[1.1,.76,.44]],[17,5,46,16,120,[.3,.5,.62]],[22,5,46,16,120,[.3,.5,.62]],[32,5,46,16,130,[.34,.56,.7]],[37,5,46,16,130,[.34,.56,.7]],[35,10,90,0,170,[.4,.42,.5]],[21,11,80,0,150,[.42,.38,.4]],[27,9,50,10,90,[.4,.4,.46]],[8,11,70,0,130,[.4,.36,.38]]]);
 if(state==='title')return;if(!flags.seam){flags.seam=1;flags.seamT=clock;later(1,()=>{if(smOn())smArrive()})}
 if(!flags.seamWon&&(flags.jam||0)>=4)later(.5,()=>smOn()&&!flags.seamWon&&smSpawn())}
function smArrive(){bigText('THE SEAM OF HOURS','#bfe0e8','');smLine(['smmin1','Mind the wall. It\'s been hit before, and it hasn\'t finished.'],4.5)}
const smLine=(l,s)=>avSay(l[0],l[1],s||4);
// ---------- what is still in the air ----------
// where he is looking: the half of the world his face is turned to
const smSees=(h,x,y)=>{const dx=x-h.x,dy=y-h.y;if(!dx&&!dy)return true;return(h._ax==='v'?dy*(h._fy||1):dx*(h.face||1))>0&&Math.hypot(dx,dy)<3.2};
function smLeave(x,y,d,mine){const o=SM.E.find(e=>e.x===x&&e.y===y&&e.mine===mine);if(o){o.d=Math.max(o.d,d);o.b=SM.b+1;return}SM.E.push({x,y,d,mine,b:SM.b+1,t:T})}
function smBeat(){SM.b++;const L=SM.E.filter(e=>e.b<=SM.b);for(const e of L){
  if(e.mine){const w=party.find(h=>h.hid===e.mine||h===e.who)||P;if(!w.down&&smSees(w,e.x,e.y)){if(SM.b-e.b>5)SM.E=SM.E.filter(q=>q!==e);continue}// it waits until nobody is watching it
    SM.E=SM.E.filter(q=>q!==e);const m=monAt(e.x,e.y);smHit(e.x,e.y,'#bfe8f4');if(m&&!m.ally){SM.now=1;hurtMon(m,e.d,false,.05,{src:'echo',splash:1});SM.now=0;later(.05,()=>ftext(TX(e.x),FY(e.y)-40,'AGAIN','#bfe8f4',1.05,1))}}
  else{SM.E=SM.E.filter(q=>q!==e);smHit(e.x,e.y,'#ff9a5a');const h=heroAt(e.x,e.y);if(h)withP(h,()=>{hurtP(e.d,null,{raw:1,src:'a blow that was not finished'});ftext(wx(h),wy(h)-34,'AGAIN','#ff9a5a',1.1,1);smOnce('hit',()=>later(.6,()=>tockTip('It hits twice. Once from him, once from the rock. Don\'t go back to that spot.',6)))})}}}
function smHit(x,y,c){ring(TX(x),FY(y),c,22,2);burst(TX(x),FY(y)-10,c,9,70,50,1.4,.45);tone(520,.16,'triangle',.05,300);noise(.05,.1,1800)}
{const f=spend;spend=function(c){if(c>0&&smOn()&&!cutscene){smBeat();smTurn()}return f.apply(this,arguments)}}
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){const r=f.apply(this,arguments);if(smOn()&&!SM.now&&m&&!m.obj&&d>0&&(!o||!/mon|echo|turret|boom/.test(o.src||''))&&P&&!P.down){smLeave(m.x,m.y,Math.max(1,Math.round(d*.7)),P.hid||'h');const e=SM.E[SM.E.length-1];e.who=P;smOnce('mine',()=>later(.7,()=>tockTip('Your swing\'s still hanging there. Turn round. Go on, don\'t look at it.',6.5)))}return r}}
{const f=resolveTele;resolveTele=function(m){const on=smOn()&&m&&m.tele&&MD[m.k]&&MD[m.k].clock,L=on?teleTiles(m):null,k=on?Math.max(2,Math.round(m.atk*.8)):0;const r=f.apply(this,arguments);if(on)for(const[x,y]of L)if(!solid(x,y)||heroAt(x,y))smLeave(x,y,k,0);return r}}
C6.gr.push(()=>{if(!smOn()||!SM.E.length)return;ctx.save();for(const e of SM.E){const X=e.x*TW,Y=e.y*TH,k=.55+.35*Math.sin(T*6+e.x);if(e.mine){// the arc of the swing, standing in the air over the tile
   ctx.strokeStyle='rgba(190,232,244,'+k+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X+12,Y+5,9,4.4,0,3.6,6.1);ctx.stroke();ctx.lineWidth=1;ctx.strokeRect(X+4.5,Y+2.5,TW-9,TH-5)}
  else{ctx.strokeStyle='rgba(255,150,90,'+(k+.1)+')';ctx.lineWidth=1.4;ctx.strokeRect(X+5,Y+2.6,TW-10,TH-5.2)}}ctx.restore()});
{const f=snap;snap=function(){f();SM.snap=smOn()?JSON.stringify(SM.E.map(e=>Object.assign({},e,{who:null}))):null}}
{const f=undo;undo=function(){const w=undoSnap,r=f.apply(this,arguments);if(w&&!undoSnap&&SM.snap&&smOn()){SM.E=JSON.parse(SM.snap);SM.snap=null}return r}}
// ---------- the nail, and the wedge ----------
function smTurn(){const n=c7P('smnail'),k=flags.nail||0;if(n&&k>0&&k<4&&!smSees(P,23,6)&&SM.nt!==clock){SM.nt=clock;flags.nail=k+1;rwLook(n,k+1);const d=Math.hypot(P.x-23,P.y-6);tone(1500,.08,'triangle',.09*Math.max(.2,1-d/14),1300);if(d<9)ftext(TX(23),FY(6)-56,'tink','#d8e8ec',.9,1);if(k===1)smOnce('nail',()=>later(.5,()=>tockTip('You weren\'t even looking. IT wasn\'t even looking.',5)));if(k+1===4)later(.6,()=>smLine(['smmin2','There. It\'ll be happy now.']))}
 const j=flags.jam||0;if(SM.jam&&j>0&&j<4&&!smSees(P,26,10)&&!cutscene){flags.jam=j+1;rwLook(SM.jam,j+1);shake(3+j*2);c6Snd.knock();noise(.3,.14,600);burst(TX(26)-6,FY(10)-30,'#b8a890',8+j*6,50,50,1.6,.7);ftext(TX(26),FY(10)-66,j+1<4?['','','AN INCH','ANOTHER INCH'][j+1]:'DOWN','#ffe2a0',1.2,1.1);if(j+1===4)smDown()}}
function smDown(){shake(10);SFX.crash&&SFX.crash();noiseF(1.4,.2,'lowpass',500,.6);for(let i=0;i<30;i++)parts.push({x:TX(26)+fr()*30-15,y:FY(9+fr()*2.4)-fr()*40,vx:fr()*90-45,vy:-20-fr()*50,t:0,life:.9+fr()*.8,c:fr()<.5?'#b8a890':'#6a5c50',s:2,g:120});for(const y of[9,10,11])map[y][26]=0;fov();autoSave();later(.5,()=>smLine(['smmin2','Told you. Leave it alone and it gets on with it.'],4));if(!flags.seamWon)later(1.4,()=>smOn()&&smSpawn())}
Object.assign(FL,{smnail:{n:'A Timber, and a Nail',d:()=>(flags.nail||0)>=4?'Flush.':flags.nail?'It is further in than you left it.':'Somebody has started a nail and gone to dinner.',acts:[{n:'Tap it',r:'safe',renew:1,cond:()=>!flags.nail,no:'It doesn\'t need you.',f:o=>{flags.nail=1;rwLook(o,1);swing(P,0,-1,3);tone(1400,.1,'triangle',.1,1200);return'One tap. Then look at something else.'}}]},
 smjam:{n:'A Propped Heading',d:()=>flags.jam>=4?'All of it, on the floor.':flags.jam?'The wedge is moving. Not while you look at it.':'Boards, and one wedge holding the lot. Four good blows would do it.',acts:[{n:'Tap the wedge, once',r:'safe',renew:1,cond:()=>!flags.jam,no:'Once was enough. Turn your back.',f:o=>{flags.jam=1;rwLook(o,1);swing(P,1,0,4);c6Snd.knock();shake(2);later(1.1,()=>smOnce('jam',()=>tockTip('Now walk away like you don\'t care.',5)));return'It goes in an inch.'}}]},
 smtable:{n:'The Crib Table',d:()=>'Bread, a can of tea, and three picks. Every pick has string round it.',acts:[]},smsign:{n:'A Notice',d:()=>'BIND YOUR PICK before you eat. Under it, in pencil: we mean it, Dov.',acts:[]},
 smtip:{n:'The Tip',d:()=>'Clocks. Toys. Anything with a spring in it finds its way down here.',acts:[]},smtruck:{n:'An Ore Truck',d:()=>'It has a brake, and a second brake.',acts:[]},smbench:{n:'A Plank',d:()=>'Worn to the shape of four people.',acts:[]}});

// ---------- what came up out of the tip ----------
Object.assign(MD,{gearmite:{n:'Gearmite',hp:9,atk:5,def:1,xp:6,spd:130,col:'#d8a850',spr:'gearmite',clock:1,weak:['blunt'],tele:'blow',d:'A brass beetle with somebody\'s mainspring in it. It never quite stops biting.'},
 windup:{n:'Windup Soldier',hp:19,atk:7,def:3,xp:11,spd:90,col:'#c85a4a',spr:'windup',clock:1,weak:['blunt'],tele:'lunge',d:'A toy, once. The rock has kept winding it. Its halberd arrives twice.'},
 pendulum:{n:'Pendulum',hp:24,atk:8,def:2,xp:16,spd:80,col:'#c8b070',spr:'pendulum',clock:1,weak:['blunt'],tele:'pound',d:'It swings, and then it swings back.'},
 cuckoo:{n:'Cuckoo',hp:12,atk:5,def:1,xp:9,spd:90,col:'#a87848',spr:'cuckoo',clock:1,weak:['fire'],tele:'shot',shy:1,d:'It keeps its distance, and it is always on the hour.'}});
Object.assign(PX_MON,{gearmite:'gearmite',windup:'windup',pendulum:'pendulum',cuckoo:'cuckoo'});
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='seam')for(const k of['gearmite','windup','pendulum','cuckoo','minera','minerb','minerc'])s.add(k);return s}}
function smSpawn(){if(flags.seamWon||mons.some(m=>MD[m.k]&&MD[m.k].clock&&!m.dead))return;const L=[['gearmite',33,8],['gearmite',36,12],['windup',37,9]];if(party.filter(h=>!h.down).length>1)L.push(['cuckoo',39,12]);for(const[k,x,y]of L){const m=spawn(k,x,y,false,{temp:1,pack:'seam',aggro:7});burst(TX(x),FY(y)-10,'#e8c880',12,60,-20,1.6,.6);tone(700+fr()*300,.2,'square',.03,500)}SM.wave=1;noise(.4,.1,2400);if(P.x>=24)later(.8,()=>smOn()&&tockTip('Something\'s ticking. Several somethings.',4))}
{const o=MAPS.seam;o.onBattleEnd=function(){if(flags.seamWon||mons.some(m=>MD[m.k]&&MD[m.k].clock&&!m.dead))return;if(SM.wave===1){SM.wave=2;later(1.2,()=>{if(!smOn()||flags.seamWon)return;for(const[k,x,y]of[['pendulum',35,8],['gearmite',32,12]]){const m=spawn(k,x,y,false,{temp:1,pack:'seam2',aggro:12});m.awake=true;m.nt=clock+130;burst(TX(x),FY(y)-10,'#e8c880',20,90,-20,2,.8)}shake(5);startCombat();SFX.warn();smLine(['smmin2','There\'s always a big one!'],3)});return}
  flags.seamWon=1;SM.E=[];questTick();autoSave();later(1.4,()=>smOn()&&smLine(['smmin2','Quiet again. That\'s the first quiet since breakfast.'],4.5))}}

// ---------- the people ----------
Object.assign(PX_NPC,{smmin1:'minerb',smmin2:'minera',smmin3:'minerc'});
hhN('seam','smmin1','A miner',10,9,{face:-1,talk:()=>({start:'a',a:flags.hammer?{t:'It\'s gone quiet through there. I tapped a nail in, and it stayed where I put it.'}:{t:'Nail, there. Tap it once and look at me instead.',o:[['What happens?','b'],['Later',null]]},b:{t:'What always happens. It finishes. Everything finishes, down here. You just have to stop watching it.'}})});
hhN('seam','smmin2','An old miner',21,9,{face:-1,talk:()=>({start:'a',a:flags.hammer?{t:'My granddad cut that seam for the ore. HE never said anything about selling the hours.'}:{t:'Tie your pick before you eat. Dov didn\'t. It had his sandwich, and then it had the table.',o:[['How do I get through?','b'],['I will',null]]},b:{t:'It was propped shut for a reason, and the reason ticks. One tap on that wedge. ONE. Then turn your back.'}})});
hhN('seam','smmin3','A miner, eating',17,8,{talk:()=>({start:'a',a:{t:flags.hammer?'Six shoes before supper. That\'s what a hammer\'s for. Twelve was never right.':'He\'s got a brass line under that forge. Catches what comes loose here, and sells it by the stroke.',go:flags.hammer?null:'b'},b:{t:'Built half the lake with it. I\'ve a nephew in that nursery. I never know what to say about it.'}})});
// ---------- the lift goes further than it did ----------
{const f=useExit;useExit=function(ex){if(ex&&ex.to==='hhledge'&&cur&&cur.id==='hhearth'&&flags.c8end&&!combat){travel=null;openDlg({id:'hhlman',name:'The liftman',talk:()=>({start:'a',a:{t:flags.seam?'Bells, or the bottom?':'He\'s gone down already, your friend. Took the ore cage. Didn\'t ask what floor.',o:[['All the way down','d'],['Under the bells','b'],['Stay up here',null]]},d:{t:'Nobody\'s ever pleased when they get there.',do:()=>later(.2,()=>goMap('seam','start','stairs'))},b:{t:'Mind them. They breathe out.',do:()=>later(.2,()=>goMap('hhledge','start'))}})});const s=map&&!solid(38,17)?1:0;if(s&&P.x===ex.x&&P.y===ex.y){P.x=P.rx=38;P.y=P.ry=16;fov()}return}return f.apply(this,arguments)}}
