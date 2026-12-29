// ================= inside: rooms and Knots in 3D (HD-2D) =================
// A house is a stage set: a tall back wall, two side walls, and the front cut away to a low sill so you can see in.
// A Knot is walled in stone. Its walls step down toward the back, one tile's depth at a time, so however tall a wall
// stands in front of you it never hides a tile you could stand on.
// Both are made from the map's own tiles, so the plan of a place, what blocks and what is walked on are untouched.
// Units as for buildings: x ground px, z = y*2 (a tile is 24 x 24), h sprite px up.
C3MAPS.has=function(id){return Set.prototype.has.call(this,id)||typeof id==='string'&&id.includes('#')};
for(const id of['hall','inn','millhouse'])C3MAPS.add(id);
const RM={on:0,L:[],H:0,up:0,sig:''};
const rmHouse=()=>!!cur&&!!RMSET[cur.id],rmKnot=()=>!!cur&&!!cur.dark&&cur.id.includes('#');
const rmOn=()=>c3On()&&(rmHouse()||rmKnot())&&b3Init();
// (RM.v: while the walls are being built for a turned view, x and y are counted from the side we look from)
const rmWall=(x,y)=>{if(RM.v)[x,y]=trnTile(RM.v,x,y);return x<0||y<0||x>=MW||y>=MH||map[y][x]===1};

const rmPier=(x,y)=>rmWall(x,y)&&!rmWall(x,y-1)&&!rmWall(x,y+1)&&!rmWall(x-1,y)&&!rmWall(x+1,y);// a wall one tile big

// ---------- the paint ----------
Object.assign(B3MAT,{rm_cellar:5,rm_temple:5,rm_rot:9,rm_panel:6,rm_velvet:8,rm_carpet:8,rm_junk:6,rm_mill:5});
{const kt0=ktTextures3;ktTextures3=function(){kt0();rmTextures()}}
function rmTextures(){const T=(n,c,r)=>b3Tex(n,c,r),P=b3Paint;
  // cellar: big rough stones, no two alike, set in crumbling mortar
  const rub=(seed,W,H,cols,mortar,rows)=>P(W,H,seed,({F,P:p,R,pick})=>{F(0,0,W,H,mortar);let y=0;for(const rh of rows){let x=-((R()*8)|0);const x00=x;while(x<W){const w=Math.min(9+((R()*9)|0),W+x00+W-x),c=pick(cols);
      for(let yy=0;yy<rh-1;yy++)for(let xx=0;xx<w-1;xx++){const cn=(xx===0||xx===w-2)&&(yy===0||yy===rh-2);if(cn)continue;const k=(yy===0?1.18:yy===rh-2?.76:1)*(xx===0?1.08:xx===w-2?.86:1)*(.95+R()*.1);p(((x+xx)%W+W)%W,y+yy,b3C(c,k))}
      if(R()<.3)p(((x+3)%W+W)%W,y+2,b3C(c,.7));x+=w}y+=rh}});
  T('rm_cellar',rub(301,128,64,['#8a7a66','#7c6c5a','#978670','#70614f','#85735c'],'#352b22',[9,8,10,7,9,8,7,6]),1);
  T('rm_trim',P(32,4,302,({F})=>{F(0,0,32,4,'#8c7c68');F(0,0,32,1,'#b8a488');F(0,3,32,1,'#4a3e32');for(const x of[0,11,22])F(x,0,1,4,'#4a3e32')}),1);
  T('rm_earth',P(32,32,303,({F,P:p,R})=>{F(0,0,32,32,'#2a2018');for(let i=0;i<150;i++)p((R()*32)|0,(R()*32)|0,R()<.5?'#221910':'#35291d');for(let i=0;i<7;i++){const x=(R()*30)|0,y=(R()*30)|0;F(x,y,2,1,'#54483a');p(x,y+1,'#16100a')}}),1);
  // the sunken temple: smooth green blocks, with a course of hour marks in tarnished gold
  T('rm_temple',P(64,64,304,({F,P:p,R,pick})=>{F(0,0,64,64,'#122a2a');const C=['#2e5a58','#28504e','#346462','#2a5552'];
    for(const[y,h,o]of[[0,14,0],[14,13,16],[27,7,0],[34,15,8],[49,15,24]])for(let x=-o;x<64;x+=32){const c=pick(C);for(let yy=0;yy<h-1;yy++)for(let xx=0;xx<31;xx++){const X=((x+xx)%64+64)%64;p(X,y+yy,b3C(c,(yy===0?1.2:yy===h-2?.75:1)*(xx===0?1.1:xx===30?.82:1)*(.96+R()*.08)))}}
    F(0,27,64,1,'#a8904a');F(0,32,64,1,'#6a5a30');for(let i=0;i<16;i++){F(1+i*4,28,1,i%4?2:4,'#c8ac5c')}}),1);
  T('rm_trimT',P(32,4,305,({F})=>{F(0,0,32,4,'#3e706c');F(0,0,32,1,'#74aca2');F(0,3,32,1,'#163432');F(0,0,1,4,'#163432')}),1);
  T('rm_topT',P(32,32,306,({F,P:p,R})=>{F(0,0,32,32,'#142c2c');for(let i=0;i<100;i++)p((R()*32)|0,(R()*32)|0,R()<.5?'#102424':'#1c3a38')}),1);
  // the rot: packed soil, grey roots and pale threads
  T('rm_rot',P(64,64,307,({F,P:p,R})=>{F(0,0,64,64,'#4a3a4a');for(let i=0;i<820;i++)p((R()*64)|0,(R()*64)|0,['#403040','#544254','#5e4a5a','#362838'][(R()*4)|0]);
    for(let k=0;k<9;k++){let x=(R()*64)|0,w=R()<.4?3:2;for(let y=0;y<64;y++){for(let q=0;q<w;q++)p((x+q)%64,y,q?'#6a5c6a':'#8a7c86');p((x+w)%64,y,'#201522');if(R()<.45)x=(x+(R()<.5?63:1))%64;if(w>1&&y>26&&R()<.05)w--}}
    for(let i=0;i<16;i++){const x=(R()*62)|0,y=(R()*46)|0;p(x,y,'#b8a8c8');p(x+1,y,'#8a7a98')}}),1);
  T('rm_topR',P(32,32,308,({F,P:p,R})=>{F(0,0,32,32,'#241a26');for(let i=0;i<110;i++)p((R()*32)|0,(R()*32)|0,R()<.5?'#1c131e':'#34283a')}),1);
  // the houses
  T('rm_panel',P(32,32,310,({F})=>{F(0,0,32,32,'#6e482c');F(0,8,32,2,'#9a6a42');F(0,10,32,1,'#3a2414');F(0,29,32,3,'#4e301c');F(0,29,32,1,'#8a5e3a');for(const x of[0,16]){F(x,11,2,18,'#7e5434');F(x+3,13,12,14,'#5c3a22');F(x+3,13,12,1,'#2e1c10');F(x+3,13,1,14,'#2e1c10');F(x+5,15,8,10,'#74502f');F(x+5,15,8,1,'#946640')}}),1);
  T('rm_win',P(20,26,311,({F})=>{F(0,0,20,26,'#4a2e1a');F(2,2,16,22,'#e8eef2');F(2,2,16,9,'#ffffff');F(2,18,16,6,'#c8d4d8');F(9,2,2,22,'#4a2e1a');F(2,8,16,1,'#4a2e1a');F(2,15,16,1,'#4a2e1a')}));
  T('rm_arch',P(34,50,312,({g,F,P:p})=>{g.clearRect(0,0,34,50);const ar=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(17,17,r,0,6.3);g.fill();g.fillRect(17-r,17,r*2,33)};ar(17,'#6e6658');ar(15,'#3a2a20');g.save();g.beginPath();g.arc(17,17,13,0,6.3);g.rect(4,17,26,30);g.clip();
    F(0,0,34,50,'#e8eef4');const C=['#c8a0e8','#f4e4b0','#a8c8e8'];for(let y=30;y<48;y+=6)for(let x=4;x<30;x+=6){F(x,y,5,5,C[((x/6|0)+(y/6|0))%3])}F(4,28,26,1,'#3a2a20');
    // a round pane like a clock, its hands at the hour that stopped
    g.fillStyle='#f8ecc8';g.beginPath();g.arc(17,16,10,0,6.3);g.fill();g.strokeStyle='#3a2a20';g.lineWidth=1;g.stroke();for(let i=0;i<12;i++){const a=i*.5236;p(Math.round(17+Math.cos(a)*8),Math.round(16+Math.sin(a)*8),'#6a4a2a')}
    F(17,17,1,6,'#3a2030');for(let i=0;i<6;i++)p(17+(i>>1),16+i+1,'#3a2030');F(16,28,2,22,'#3a2a20');g.restore()}));
  T('rm_velvet',P(16,24,313,({F,P:p})=>{F(0,0,16,24,'#5e3a8e');F(0,0,16,2,'#e8c45a');F(0,0,2,24,'#c89a34');F(14,0,2,24,'#8a6420');F(3,3,10,18,'#7a54b0');F(3,3,10,1,'#9a78d0');for(let y=6;y<20;y+=5)for(let x=5;x<13;x+=5)p(x,y,'#e8c45a')}));
  T('rm_pic',P(20,14,314,({F,P:p})=>{F(0,0,20,14,'#a8803c');F(0,0,20,1,'#e0bc6c');F(1,1,18,12,'#5a3c1c');F(2,2,16,5,'#8ab8d0');F(2,7,16,5,'#5a8a3e');F(9,5,4,4,'#e8d8e0');F(9,5,4,1,'#a060a0');p(10,3,'#3e7a3a');p(11,4,'#3e7a3a');F(4,6,2,2,'#c8684a')}));
  T('rm_map',P(26,18,315,({F,P:p,R})=>{F(0,0,26,18,'#d8c08a');F(0,0,26,1,'#f0dca8');F(0,17,26,1,'#9a8050');for(let i=0;i<30;i++)p((R()*26)|0,(R()*18)|0,'#c4a870');for(let x=3;x<23;x++)p(x,8+Math.round(Math.sin(x*.5)*3),'#4a7a9a');F(6,3,3,2,'#6a8a4a');F(15,11,4,2,'#6a8a4a');p(12,6,'#b0342c');p(13,7,'#b0342c');p(13,5,'#b0342c');p(11,7,'#b0342c');p(11,5,'#b0342c')}));
  T('rm_clock',P(16,16,316,({g,F,P:p})=>{g.clearRect(0,0,16,16);g.fillStyle='#5a3a20';g.beginPath();g.arc(8,8,8,0,6.3);g.fill();g.fillStyle='#f0e4c4';g.beginPath();g.arc(8,8,6,0,6.3);g.fill();for(const[x,y]of[[7,2],[13,7],[7,13],[2,7]])p(x,y,'#5a3a20');F(7,8,1,4,'#2a1810');p(8,8,'#2a1810');p(9,9,'#2a1810')}));
  T('rm_glow',P(4,4,317,({F})=>F(0,0,4,4,'#ffe8a0')),1);
  T('rm_eyes',P(8,4,318,({g,F,P:p})=>{F(0,0,8,4,'#0a0608');p(2,1,'#ffb050');p(5,1,'#ffb050')}));
  T('rm_hole',P(16,12,319,({g})=>{g.clearRect(0,0,16,12);g.fillStyle='#2a2018';g.beginPath();g.ellipse(8,8,8,8,0,0,6.3);g.fill();g.fillStyle='#080506';g.beginPath();g.ellipse(8,9,6,7,0,0,6.3);g.fill()}));
  T('rm_dialF',P(24,24,320,({g,F,P:p})=>{g.clearRect(0,0,24,24);g.fillStyle='#8a743c';g.beginPath();g.arc(12,12,12,0,6.3);g.fill();g.fillStyle='#1e3e3c';g.beginPath();g.arc(12,12,10,0,6.3);g.fill();for(let i=0;i<12;i++){const a=i*.5236;F(Math.round(12+Math.cos(a)*8)-1,Math.round(12+Math.sin(a)*8)-1,2,2,'#c8ac5c')}F(11,12,2,6,'#c8ac5c');F(12,11,5,2,'#8a743c')}));
  T('rm_mill',P(24,24,321,({g,F,P:p,R})=>{F(0,0,24,24,'#8a8478');for(let i=0;i<80;i++)p((R()*24)|0,(R()*24)|0,R()<.5?'#7a7468':'#9c968a');g.strokeStyle='#5a554c';g.lineWidth=1;for(let i=0;i<12;i++){const a=i*.5236;g.beginPath();g.moveTo(12+Math.cos(a)*4,12+Math.sin(a)*4);g.lineTo(12+Math.cos(a+.3)*12,12+Math.sin(a+.3)*12);g.stroke()}F(10,10,4,4,'#1a1410');for(let y=0;y<11;y++)p(12+((y*3)%4>1?1:0),y,'#2a2620')}));
  T('rm_face',P(16,16,322,({g,F,P:p})=>{F(0,0,16,16,'#e8dcbc');F(0,0,16,1,'#a8803c');F(0,15,16,1,'#a8803c');F(0,0,1,16,'#a8803c');F(15,0,1,16,'#a8803c');F(7,2,2,2,'#4a3020');F(7,12,2,2,'#4a3020');F(2,7,2,2,'#4a3020');F(12,7,2,2,'#4a3020');F(7,7,2,5,'#2a1810');F(8,7,4,1,'#2a1810')}));
}

// ---------- furniture that was still a flat card indoors ----------
const rmFlame=(M,x,h,z,w)=>{(M.flame||(M.flame=[])).push([x,h,z,w||1])},rmFire=(M,x,h,z)=>{(M.fire||(M.fire=[])).push([x,h,z])};
Object.assign(P3KIND,{
  // built into the back wall: a stone mouth, a mantel with things on it, and a breast going up out of sight
  hearth(M,{x,z}){const b=z-25,f=z-5;for(const a of[-1,1])b3Box(M,'stone',a<0?x-19:x+11,a<0?x-11:x+19,0,25,b,f,{});b3Box(M,'soot',x-11,x+11,0,25,b,b+2,{top:false});b3Box(M,'stoneD',x-13,x+13,0,2,b,z+1,{});
    b3Box(M,'stone',x-19,x+19,25,33,b,f,{});b3Box(M,'woodL',x-22,x+22,33,36,b,f+3,{});b3Box(M,'stone',x-13,x+13,36,74,b,f-8,{});b3Box(M,'stoneD',x-15,x+15,70,74,b,f-6,{});
    b3Box(M,'p_pot',x-17,x-13,36,41,f-5,f-1,{});b3Box(M,'k_gold',x+12,x+15,36,42,f-5,f-2,{});kcandle(M,x+18.5,f-3,36);
    p3LogX(M,'p_bark','p_logE',x-8,x+7,3.6,f-7,1.9);p3LogX(M,'p_bark','p_logE',x-6,x+9,3.4,f-3,1.7);p3LogX(M,'p_bark','p_logE',x-5,x+6,6.4,f-5,1.6);for(const a of[-9,9])b3Box(M,'p_iron',x+a-.7,x+a+.7,0,8,f-2,f-.6,{});
    rmFlame(M,x-4,4,f-4,1);rmFlame(M,x+4,4,f-4,1.05);rmFlame(M,x,5,f-3,1.35);rmFire(M,x,12,f+5)},
  shelf(M,f){KTPROP.bookcase.f(M,Object.assign({},f,{z:f.z-14}))},
  banner(M,{x,z}){const w=z-24;b3Box(M,'wood',x-9,x+9,61,63,w+.5,w+2.5,{});for(const a of[-9,9])b3Box(M,'k_gold',x+a-1,x+a+1,60.5,63.5,w,w+3,{});b3Q(M,'banner',[x-7.5,22,w+2],[x+7.5,22,w+2],[x+7.5,61,w+1.8],[x-7.5,61,w+1.8],12,32,{ref:[x,40,w-20],ol:false})},
  throne(M,{x,z}){const c=z-13;b3Box(M,'stoneD',x-12,x+12,0,2.4,c-11,c+12,{});b3Box(M,'wood',x-9,x+9,2.4,11,c-7,c+6,{});b3Box(M,'rm_velvet',x-8,x+8,11,13.5,c-6,c+6.6,{});b3Box(M,'wood',x-10,x+10,2.4,48,c-10,c-7,{});
    p3Q(M,'rm_velvet',[x-8,13,c-6.6],[x+8,13,c-6.6],[x+8,45,c-6.6],[x-8,45,c-6.6],{ref:[x,20,c-20]});for(const a of[-1,1]){b3Box(M,'wood',x+a*9-1.6,x+a*9+1.6,11,20,c-7,c+6,{top:'k_gold'});p3Tip(M,'k_gold',x+a*9,c-8.5,3.4,48,55);b3Box(M,'k_gold',x+a*9-2,x+a*9+2,20,22.4,c+3,c+7,{})}
    b3Box(M,'k_gold',x-4,x+4,48,51,c-10,c-7.6,{});p3Tip(M,'k_gold',x,c-8.6,4,51,58)},
  // the Knots' own: a tallow pillar, the way up, the way down
  candle(M,{x,z}){const c=z-6;b3Box(M,'stoneD',x-6,x+6,0,3,c-6,c+6,{});b3Box(M,'stone',x-4.4,x+4.4,3,17,c-4.4,c+4.4,{});b3Box(M,'stone',x-5.6,x+5.6,17,19.5,c-5.6,c+5.6,{});p3Drum(M,'p_bone','p_bone',x,c,3,2.5,19.5,28);b3Box(M,'p_bone',x+1.6,x+3,17,24,c+1,c+2.6,{});b3Box(M,'p_bone',x-3.2,x-1.9,18,22,c+1.6,c+3,{});
    rmFlame(M,x,28,c+1,.62);rmFire(M,x,31,c+4)},
  rmladder(M,{x,z,v}){if(v){// in a Keeper's room the way out is at the front: only its top rungs, so nothing stands between you and the room
      for(const a of[-6,6])b3Box(M,'wood',x+a-1.2,x+a+1.2,0,22,z-2,z+.4,{top:'woodL'});for(let h=4;h<21;h+=7)b3Box(M,'woodL',x-6,x+6,h,h+1.8,z-1.6,z,{});return}
    const f=z-4,t=z-21;for(const a of[-6,6])p3Beam(M,'wood',[x+a,0,f],[x+a,96,t],2.4);for(let h=6;h<94;h+=8){const k=h/96;b3Box(M,'woodL',x-6,x+6,h,h+1.8,f+(t-f)*k-.8,f+(t-f)*k+.8,{})}for(const a of[-6,6])b3Box(M,'p_rope',x+a-1.7,x+a+1.7,52,54.5,f+(t-f)*.55-1.7,f+(t-f)*.55+1.7,{})},
  rmstairs(M,{x,z}){const b=z-23,f=z-1;for(const a of[-1,1])b3Box(M,'stoneD',a<0?x-12:x+9.4,a<0?x-9.4:x+12,0,5,b,f,{top:'stone'});b3Box(M,'stoneD',x-12,x+12,0,5,b-1,b+2,{top:'stone'});for(let i=0;i<5;i++)b3Q(M,'stone',[x-9.4,.4,f-i*4],[x+9.4,.4,f-i*4],[x+9.4,.4,f-i*4-3.4],[x-9.4,.4,f-i*4-3.4],19,3,{sh:[.9,.62,.4,.22,.1][i],ref:[x,-9,z]});b3Q(M,'soot',[x-9.4,.2,f],[x+9.4,.2,f],[x+9.4,.2,b],[x-9.4,.2,b],8,8,{sh:.05,ol:false,ref:[x,-9,z]})},
  rmhatch(M,{x,z,v}){const b=z-22,f=z-3;for(const[a,c,d,e]of[[-12,12,b-2,b],[-12,12,f,f+2],[-12,-10,b,f],[10,12,b,f]])b3Box(M,'wood',x+a,x+c,0,3,d,e,{});
    if(v){b3Q(M,'soot',[x-10,.4,f],[x+10,.4,f],[x+10,.4,b],[x-10,.4,b],8,8,{sh:.08,ol:false,ref:[x,-9,z]});b3Box(M,'planks',x-10,x+10,2,21,b-1.6,b,{});b3Box(M,'p_iron',x-1,x+1,13,15,b,b+1.4,{});for(let i=0;i<3;i++)b3Box(M,'woodL',x-5,x+5,.5,1,f-4-i*4,f-2.6-i*4,{})}
    else{b3Box(M,'planks',x-10,x+10,1,3.4,b,f,{top:'planks'});for(const q of[b+4,f-5])b3Box(M,'p_iron',x-10,x+10,3.4,4,q,q+1.6,{});b3Box(M,'p_iron',x-2,x+2,3.6,5,(b+f)/2,(b+f)/2+2,{})}},
  millstone(M,{x,z}){const c=z-9;for(const a of[-1,1])b3Box(M,'wood',x+a*12-2.4,x+a*12+2.4,0,4,c-5,c+7,{});p3LogZ(M,'stone','rm_mill',x,15,c-3,c+3.4,14.5)},
  gears(M,{x,z}){const G=(gx,h,gz,r,n)=>{p3LogZ(M,'p_iron','p_iron',gx,h,gz-1.6,gz+1.6,r);for(let i=0;i<n;i++){const a=i*6.283/n;p3Beam(M,'p_iron',[gx+Math.cos(a)*(r-1),h+Math.sin(a)*(r-1),gz],[gx+Math.cos(a)*(r+2.6),h+Math.sin(a)*(r+2.6),gz],2.6)}p3LogZ(M,'wood','woodL',gx,h,gz-2.4,gz+2.6,r*.28)};G(x-4,9.6,z-8,7,8);G(x+8,6.4,z-5,4,6);b3Box(M,'p_iron',x-13,x+13,0,1.4,z-11,z-3,{})},
  wbones(M,{x,z}){const c=z-6,B=(a,b)=>{p3Beam(M,'p_bone',a,b,1.6);for(const e of[a,b])b3Box(M,'p_bone',e[0]-1.3,e[0]+1.3,Math.max(0,e[1]-1),e[1]+1.4,e[2]-1.3,e[2]+1.3,{})};B([x-10,1,c+3],[x-1,1.4,c-2]);B([x-3,1,c+4],[x+7,1,c+2]);B([x-7,2.8,c-1],[x+3,3.4,c+3]);b3Box(M,'p_bone',x+3,x+9,1,6.6,c-3,c+2,{});b3Box(M,'soot',x+4,x+5.4,3,4.6,c+2,c+2.3,{});b3Box(M,'soot',x+6.6,x+8,3,4.6,c+2,c+2.3,{});b3Box(M,'p_bone',x+4,x+8,0,1.4,c-2,c+1.6,{})},
  // the Rat King's seat: every stolen thing in the mill, lashed together
  wthrone(M,{x,z}){const c=z-14;p3BoxF(M,'p_crate','p_crate',x-26,x-13,0,12,c-6,c+7,{});p3BoxF(M,'p_crate','p_crate',x+14,x+26,0,11,c-5,c+7,{});b3Box(M,'p_sack',x-24,x-14,12,19,c-4,c+5,{});b3Box(M,'planks',x-13,x+13,0,14,c-8,c+8,{});b3Box(M,'p_sack',x-10,x+10,14,18,c-6,c+7,{});
    for(const a of[-1,1]){p3Beam(M,'wood',[x+a*12,10,c-7],[x+a*15,58,c-11],3);p3Beam(M,'woodL',[x+a*17,6,c-3],[x+a*8,50,c-11],2.4);b3Box(M,'wood',x+a*13-2,x+a*13+2,14,25,c-7,c+7,{top:'woodL'});p3Tip(M,'p_bone',x+a*15,c-11,3.4,58,66)}
    for(const h of[22,34,46])b3Box(M,h===34?'planks':'wood',x-15,x+15,h,h+8,c-11,c-8.6,{});p3Disc(M,'p_wheel',x-13,46,c-7,11);p3Disc(M,'rm_clock',x+2,45,c-6.6,9.5);b3Box(M,'p_cloth',x-9,x+1,24,33,c-8.4,c-7.6,{});
    p3Drum(M,'p_barrel',null,x+20,c+1,5,5.6,11,24);kcandle(M,x-19,c+1,19);kcandle(M,x+20,c+1,24);b3Box(M,'p_rope',x-15.6,x+15.6,29,30.6,c-11.4,c-8,{});for(let i=0;i<4;i++)p3Beam(M,'p_rope',[x-9+i*6,30,c-8],[x-10+i*7,19-i,c-5],1)},
  barrelm(M,f){P3KIND.barrel(M,Object.assign({},f,{z:f.z-2}))},
  broom(M,{x,z}){p3Beam(M,'woodL',[x,3,z-3],[x+2,26,z-9],1.2);b3Box(M,'p_straw',x-3,x+3,0,5,z-5,z-2,{})},
  logbasket(M,{x,z}){const c=z-5;p3Drum(M,'p_wicker','soot',x,c,5,6.4,0,7);for(const[a,b]of[[-3,0],[1,1],[3.4,-1]])p3Beam(M,'p_bark',[x+a,2,c+b],[x+a*1.5,12,c+b-1],2.6)},
  skull(M,{x,z}){b3Box(M,'p_bone',x-3.4,x+3.4,1.4,7,z-7,z-1.6,{});b3Box(M,'p_bone',x-2,x+2,0,1.6,z-5,z-1.4,{});for(const a of[-1.7,1.7])b3Box(M,'soot',x+a-.9,x+a+.9,3,5,z-1.7,z-1.3,{})}});
// the smaller pieces lying about
Object.assign(P3CLUT,{stool:1,urn:1,candles:1,rubble:1,rack:1,broom:1,logbasket:1,bones:'wbones',skull:1});

// ---------- the houses, room by room ----------
// H wall height; low, up: what the walls are made of, below and above the rail; the rest hangs on the back wall:
// [what, tile column (middle), height, width, height, paint]
const RMSET={
  hall:{H:92,rail:27,low:'stone',up:'plaster',post:[1,4,6.3,9.7,12,15],beams:1,floor:'flag',arch:[[8,33,34,50]],win:[[5,2],[11,2]],lamps:[[4.5,5.2],[11.5,5.2]],sides:'banner'},
  inn:{H:78,rail:24,low:'rm_panel',up:'plaster',post:[1,4.75,7.35,11,17],beams:1,floor:'board',win:[[3.5,2],[9.5,2]],hang:[['rm_pic',6.1,42,20,14],['rm_map',8.14,42,26,18]],lamps:[[7.35,5.4,1]],mugs:[11.6,15.4]},
  millhouse:{H:74,rail:22,low:'rm_panel',up:'plaster',post:[1,3.95,8.1,10.05,13],beams:1,floor:'board',win:[[2.95,2],[9,2]],hang:[['rm_clock',5.1,50,16,16]],lamps:[],herbs:[10.4,12.6]}};
function rmBox(){let y0=0;while(y0<MH&&map[y0].every(v=>v===1))y0++;let y1=MH-1;const wide=y=>map[y].filter(v=>v!==1).length;while(y1>y0&&wide(y1)<MW/2)y1--;return{y0,y1:y1+1}}// first floor row, and the row of the front wall
function rmShell(S,G){const cx=MW*TW/2,X0=TW-cx,X1=(MW-1)*TW-cx,Z0=G.y0*TW,Z1=G.y1*TW,H=S.H,at=c=>c*TW-cx,back=[0,20,Z0-40];
  const wall=(M,x,z0,z1,s)=>{const r=[x-s*40,20,(z0+z1)/2],D=z1-z0,q=(t,a,b,o)=>b3Q(M,t,[x,a,s>0?z1:z0],[x,a,s>0?z0:z1],[x,b,s>0?z0:z1],[x,b,s>0?z1:z0],D,b-a,Object.assign({ref:r,ol:false},o));
    q(S.low,0,S.rail);q(S.up,S.rail,H);const bx=(a,b,h0,h1,d,t)=>b3Box(M,t||'wood',Math.min(x,x+s*d),Math.max(x,x+s*d),h0,h1,a,b,{});
    bx(z0,z1,S.rail-2,S.rail+1.4,2,'woodL');bx(z0,z1,H-7,H,3);bx(z0,z1,0,3,1.4);for(let z=z0+44;z<z1-10;z+=48)bx(z-2.4,z+2.4,0,H-7,2.6);bx(z1-4,z1,0,H,4);
    // the wall's cut top and its cut end
    b3Box(M,'soot',Math.min(x-s,x-s*9),Math.max(x-s,x-s*9),0,H+.4,z0-8,z1-.6,{sh:.34})};
  const A=M=>{M.ref=back;const W=X1-X0,q=(t,a,b,o)=>b3Q(M,t,[X0,a,Z0],[X1,a,Z0],[X1,b,Z0],[X0,b,Z0],W,b-a,Object.assign({ref:back,ol:false},o));
    q(S.low,0,S.rail);q(S.up,S.rail,H);b3Box(M,'soot',X0-9,X1+9,H,H+.4,Z0-9,Z0,{sh:.34});
    const bx=(a,b,h0,h1,d,t)=>b3Box(M,t||'wood',a,b,h0,h1,Z0,Z0+d,{noBack:true});
    bx(X0,X1,S.rail-2,S.rail+1.4,2.2,'woodL');bx(X0,X1,H-8,H,4);bx(X0,X1,0,3,1.6);for(const c of S.post){const x=Math.max(X0+2.6,Math.min(X1-2.6,at(c)));bx(x-2.6,x+2.6,0,H-8,3);p3Beam(M,'wood',[x,H-26,Z0+2],[x,H-9,Z0+17],3)}
    // rafter ends reach out over the room and stop where the picture is cut
    for(const c of S.post)bx(Math.max(X0+2.6,Math.min(X1-2.6,at(c)))-3,Math.max(X0+2.6,Math.min(X1-2.6,at(c)))+3,H-8,H-2,20);
    for(const s of[-1,1])wall(M,s<0?X0:X1,Z0,Z1,-s);
    for(const[c]of S.win||[]){const x=at(c),h=38;p3Q(M,'rm_win',[x-10,h,Z0+.8],[x+10,h,Z0+.8],[x+10,h+26,Z0+.8],[x-10,h+26,Z0+.8],{ref:back,sh:1.5});bx(x-12.5,x+12.5,h-2.6,h,5,'woodL');bx(x-12,x+12,h+26,h+28.6,3);bx(x-12.4,x-10,h,h+26,2.4);bx(x+10,x+12.4,h,h+26,2.4);(M.pane||(M.pane=[])).push([x,h+13,Z0+1,10,13])}
    for(const[c,h,w,t]of S.arch||[]){const x=at(c);p3Q(M,'rm_arch',[x-w/2,h,Z0+.9],[x+w/2,h,Z0+.9],[x+w/2,h+t,Z0+.9],[x-w/2,h+t,Z0+.9],{ref:back,sh:1.5});bx(x-w/2-2,x+w/2+2,h-3,h,5,'stone');(M.pane||(M.pane=[])).push([x,h+t/2,Z0+1,w/2-3,t/2-3])}
    for(const[t,c,h,w,d]of S.hang||[]){const x=at(c);p3Q(M,t,[x-w/2,h,Z0+1.2],[x+w/2,h,Z0+1.2],[x+w/2,h+d,Z0+1.2],[x-w/2,h+d,Z0+1.2],{ref:back})}
    if(S.mugs){const[a,b]=S.mugs;bx(at(a),at(b),52,53.6,6,'woodL');for(let x=at(a)+5,i=0;x<at(b)-3;x+=8,i++){b3Box(M,i%3?'p_pot':'p_iron',x-2,x+2,53.6,58,Z0+1.5,Z0+5.5,{});b3Box(M,'k_gold',x-1.6,x+1.6,46.5,50.6,Z0+2,Z0+5,{});b3Box(M,'p_iron',x-.4,x+.4,50.6,52,Z0+3,Z0+4,{})}}
    if(S.herbs){const[a,b]=S.herbs;bx(at(a),at(b),56,57.4,5);for(let x=at(a)+5,i=0;x<at(b)-3;x+=8,i++){b3Box(M,i%2?'p_leaf':'p_straw',x-2.2,x+2.2,44+i%2*3,54,Z0+1.5,Z0+4.5,{});b3Box(M,'p_rope',x-.6,x+.6,54,56,Z0+2.6,Z0+3.6,{})}}
    if(S.sides==='banner')for(const s of[-1,1])for(let z=Z0+68;z<Z1-20;z+=48){const x=s<0?X0+1.6:X1-1.6;b3Q(M,'banner',[x,34,z+(s<0?8:-8)],[x,34,z+(s<0?-8:8)],[x,74,z+(s<0?-8:8)],[x,74,z+(s<0?8:-8)],12,32,{ref:[x+s*30,40,z],ol:false})}};
  // the front: a sill to step over with your eyes, cut where the door is
  const F=M=>{M.ref=[0,3,Z1-30];let a=-1;for(let x=1;x<=MW-1;x++){const w=x<MW-1&&map[G.y1][x]===1;if(w&&a<0)a=x;if(!w&&a>=0){const x0=Math.max(X0-9,a*TW-cx-(a===1?9:0)),x1=x*TW-cx+(x===MW-1?9:0);b3Box(M,S.low==='stone'?'stoneD':'wood',x0,x1,0,5,Z1,Z1+9,{top:'woodL'});for(const[e,on]of[[x0,a>1],[x1,x<MW-1]])if(on){b3Box(M,'wood',e-3,e+3,0,13,Z1-1,Z1+10,{top:'woodL'})}a=-1}}};
  return{A,F,cx}}
// a lamp over the middle of the room: an iron ring in the hall, an old cart wheel in a house
function rmLamp(M,{v}){const r=v?10:15,h=v?62:70;b3Box(M,'p_rope',-.5,.5,h+14,h+40,-.5,.5,{});for(let i=0;i<4;i++){const a=i*1.571+.4;p3Beam(M,'p_rope',[Math.cos(a)*(r-1),h+1,Math.sin(a)*(r-1)],[0,h+15,0],.8)}
  const n=v?8:12;for(let i=0;i<n;i++){const a=i*6.283/n,b=(i+1)*6.283/n;p3Beam(M,v?'wood':'p_iron',[Math.cos(a)*r,h,Math.sin(a)*r],[Math.cos(b)*r,h,Math.sin(b)*r],v?2.6:2.2)}if(v)for(let i=0;i<4;i++){const a=i*.785;p3Beam(M,'woodL',[Math.cos(a)*r,h,Math.sin(a)*r],[-Math.cos(a)*r,h,-Math.sin(a)*r],1.6)}
  for(let i=0;i<(v?4:6);i++){const a=i*6.283/(v?4:6)+.4,x=Math.cos(a)*r,z=Math.sin(a)*r;b3Box(M,'p_bone',x-1,x+1,h+1,h+5,z-1,z+1,{});rmFlame(M,x,h+5,z,.3)}rmFire(M,0,h-6,4)}

// ---------- the walls of a Knot ----------
const RMK={cave:{t:'rm_cellar',trim:'rm_trim',top:'rm_earth',post:'wood',j:0,H:54},temple:{t:'rm_temple',trim:'rm_trimT',top:'rm_topT',post:'rm_trimT',j:0,H:56},shroom:{t:'rm_rot',trim:null,top:'rm_topR',post:null,j:4,H:52}};
const rmK=()=>RMK[cur.bio]||RMK.cave;
// how tall the front of a wall tile may stand: a tile's depth is 12 px of screen, so each row of wall behind it buys 12 more
function rmTall(x,y){let t=1;while(t<5&&rmWall(x,y-t))t++;return Math.min(rmK().H,18+12*(t-1))}
const rmNear=(x,y)=>{for(let j=-1;j<=4;j++)for(let i=-2;i<=2;i++)if(!rmWall(x+i,y+j))return true;return false};
function rmRow(M,y,K){const MW=RM.w,MH=RM.h,cx=MW*TW/2,X=x=>x*TW-cx,J=(x,q)=>K.j?(hash(x*7+q,y*3+q*5)-.5)*K.j:0,HF=x=>rmTall(x,y),HB=x=>rmWall(x,y-1)?rmTall(x,y-1):10,V=B3.tex[K.t].h;
  let run=0;for(let x=0;x<MW;x++){if(!rmWall(x,y)){run=0;continue}if(!rmNear(x,y)){run=0;continue}
    const a=X(x),b=X(x+1),f=HF(x)+J(x,1),g=HB(x),S=y+1<MH&&!rmWall(x,y+1),ju=J(x,2),jv=J(x+1,2),o={ol:false,u0:(x*24)%B3.tex[K.t].w,v0:(V-f%V)%V};
    // a wall one tile big is a pillar, snapped off low enough to see what is behind it
    if(rmPier(x,y)){const q=K.trim||K.t,z=-12,R=8.5;p3Drum(M,q,q,(a+b)/2,z,R+3,R+2.4,0,3.4);p3Drum(M,K.t,K.t,(a+b)/2,z,R,R-.6,3.4,15);const c=(a+b)/2,k=x*5+y;
      for(let i=0;i<4;i++){const w=i*1.571+k,d=4.4;b3Box(M,K.t,c+Math.cos(w)*d-3,c+Math.cos(w)*d+3,14,16.5+hash(k,i)*7,z+Math.sin(w)*d-3,z+Math.sin(w)*d+3,{})}b3Box(M,K.t,b-6,b-1,0,3.6,-4,.6,{});run=0;continue}
    if(S){M.ref=[(a+b)/2,10,-40];if(K.j){// soil bulges and leans
        const m=f*.45,p=J(x,3)+1.5,r=J(x+1,3)+1.5;b3Q(M,K.t,[a,0,0],[b,0,0],[b,m,r],[a,m,p],24,m,o);b3Q(M,K.t,[a,m,p],[b,m,r],[b,f,jv-2],[a,f,ju-2],24,f-m,o)}
      else b3Q(M,K.t,[a,0,0],[b,0,0],[b,f,0],[a,f,0],24,f,o);
      if(K.trim){b3Box(M,K.trim,a,b,f-4,f,-2,2,{noBack:true,ol:false});b3Box(M,K.trim,a,b,0,4,0,2.4,{noBack:true,ol:false})}
      const L=!rmWall(x-1,y)||!rmWall(x-1,y+1)===false,R=!rmWall(x+1,y)||rmWall(x+1,y+1);
      if(K.post)for(const[e,on]of[[a+2,L&&(x===0||!S||rmWall(x-1,y+1)||!rmWall(x-1,y))],[b-2,R]])if(on)b3Box(M,K.post,e-2.4,e+2.4,0,f,0,3.4,{noBack:true});
      if(K.post==='wood'&&f>=40){b3Box(M,'wood',a,b,f-9,f-5,0,3,{noBack:true,ol:false});if(run%4===2)b3Box(M,'wood',a-2,a+2,0,f-5,0,3,{noBack:true})}
      if(f>=30&&run>0&&rmWall(x+1,y)&&!rmWall(x+1,y+1))rmDeco(M,x,y,(a+b)/2,f,K)}
    for(const s of[-1,1]){const nx=x+s;if(nx<0||nx>=MW)continue;const e=s<0?a:b,open=!rmWall(nx,y),l0=open?0:Math.min(f,HF(nx)),l1=open?0:Math.min(g,HB(nx));if(!open&&f-l0<2&&g-l1<2)continue;const ref=[e-s*30,10,-12];
      const zf=0,zb=-24,A=[e,l0,zf],B=[e,l1,zb],C=[e,g,zb],D=[e,f,zf];b3Face(M,K.t,[A,B,C,D],[[0,l0],[24,l1],[24,g],[0,f]],24,Math.max(f,g),{ref,ol:false,u0:(y*24)%48,v0:(V-Math.max(f,g)%V)%V})
      if(open&&K.trim){const t=K.trim;p3Beam(M,t,[e+s*.6,f-2,zf],[e+s*.6,g-2,zb],4)}}
    // the map's last row faces out of the picture: a plain dark cut, so no floor shows under it
    if(y===MH-1){M.ref=[(a+b)/2,10,-40];b3Q(M,K.top,[a,0,0],[b,0,0],[b,f,0],[a,f,0],24,f,{ol:false,sh:.3,u0:(x*24)%32})}
    b3Q(M,K.top,[a,f,0],[b,f,0],[b,g,-24],[a,g,-24],24,12,{ol:false,u0:(x*24)%32,ref:[(a+b)/2,-9,-12]});
    if(g<11)b3Box(M,K.trim||K.top,a,b,g-2,g+.8,-24,-21.6,{noBack:true,ol:false});
    run++}}
// what is set into the wall, one piece to a stretch: holes with eyes in them, a dead dial, roots and caps
function rmDeco(M,x,y,c,f,K){const h=hash(x*13+5,y*7+3)*.5;if((x+y)%3||h>.4)return;const q=(t,w,d,h0,o)=>p3Q(M,t,[c-w/2,h0,.9],[c+w/2,h0,.9],[c+w/2,h0+d,.9],[c-w/2,h0+d,.9],Object.assign({ref:[c,10,-20]},o));
  if(K.t==='rm_cellar'){if(h<.12){q('rm_hole',16,12,4);p3Q(M,'rm_eyes',[c-4,8,1.2],[c+4,8,1.2],[c+4,12,1.2],[c-4,12,1.2],{ref:[c,10,-20],sh:2})}else if(h<.24){b3Box(M,'woodL',c-11,c+11,22,23.6,0,6,{});for(const[a,t,w,k]of[[-7,'p_pot',4,6],[-1,'winS',3,5],[5,'p_pot',5,5]])b3Box(M,t,c+a-w/2,c+a+w/2,23.6,23.6+k,1,5,{})}else{for(let i=0;i<5;i++)b3Box(M,'p_iron',c-.9,c+.9,12+i*3.6,14.6+i*3.6,1+i%2,2.2+i%2,{});b3Box(M,'p_iron',c-2,c+2,8,12,1,2.6,{})}}
  else if(K.t==='rm_temple'){if(h<.2&&f>=40)q('rm_dialF',24,24,12);else for(const a of[-9,9]){b3Box(M,'rm_trimT',c+a-2.4,c+a+2.4,0,f-3,0,4,{noBack:true})}}
  else for(let i=0;i<3;i++){const a=c-7+i*7,u=8+hash(x+i,y)*18;p3Beam(M,'k_marble',[a,u,0],[a+1,u+3,5],1.8);p3Drum(M,i%2?'k_crys':'rm_velvet',null,a+1,5,3.6,1,u+3,u+6)}}

// ---------- putting it together: once for a place, and again if a wall in it changes ----------
{const bl0=buildLayer;buildLayer=function(){bl0();rmBuild()}}
function rmBuild(){RM.L=[];RM.up=0;RM.set=null;RM.ladder=RM.ob=null;if(!rmOn())return;
  if(rmHouse()){const S=RMSET[cur.id],G=rmBox(),{A,F,cx}=rmShell(S,G);RM.up=Math.max(0,S.H-G.y0*TH);RM.set=S;RM.G=G;
    const put=(k,fn,x,z,sort,f)=>{const m=b3Place(b3Mesh('rm|'+cur.id+'|'+k,fn,f||{}),x,z,0);if(m){m.bare=2;RM.L.push({m3M:m,p3:'room',sort,fy:z/2,rm:k})}};
    put('A',A,cx,0,-1e6);put('F',F,cx,0,G.y1*TH+1);S.lamps.forEach(([x,y,v],i)=>put('lamp'+(v||0)+'_'+i,rmLamp,x*TW,y*TW,y*TH+1,{v}))}
  else{const K=rmK(),cx=MW*TW/2,sig=hashStr(map.map(r=>r.map(v=>v===1?1:0).join('')).join()+cur.bio);RM.up=K.H;const q=RM.q=trnQ(),W=RM.w=q&1?MH:MW,H=RM.h=q&1?MW:MH;RM.v=q;
    if(q){try{for(let y=0;y<H;y++){let any=false;for(let x=0;x<W&&!any;x++)any=rmWall(x,y)&&rmNear(x,y);if(!any)continue;const a=q*Math.PI/2,co=Math.round(Math.cos(a)),si=Math.round(Math.sin(a)),dz=(y+1)*TW-H*TW/2,X=MW*TW/2+dz*si,Z=MH*TW/2+dz*co;
      const m=b3Place(b3Mesh('rk|'+sig+'|q'+q+'|'+y,M=>rmRow(M,y,K)),X,Z,a);if(m){m.bare=1;const see=[];for(let d=0;d<6;d++)for(let x=0;x<W;x++){const t=trnTile(q,x,y+d);if(inb(t[0],t[1]))see.push(t)}RM.L.push({m3M:m,p3:'room',sort:0,fy:Z/2,row:y,see,trn:[X,Z/2,-TH-1.5]})}}}finally{RM.v=0}}
    else for(let y=0;y<MH;y++){let any=false;for(let x=0;x<MW&&!any;x++)any=rmWall(x,y)&&rmNear(x,y);if(!any)continue;const m=b3Place(b3Mesh('rk|'+sig+'|'+y,M=>rmRow(M,y,K)),cx,(y+1)*TW,0);if(m){m.bare=1;RM.L.push({m3M:m,p3:'room',sort:y*TH-1.5,fy:(y+1)*TH,row:y})}}}
  RM.on=1}
const rmReady=()=>RM.L.length>0&&rmOn();
// the walls and what is not a prop (ways up and down, chests, barrels), into the stack of standing things
function rmStack(L,x0,y0,x1,y1){for(const o of RM.L){if(o.see){if(!o.lit&&!(o.lit=o.see.some(t=>seen[t[1]][t[0]])))continue;L.push([0,()=>{},o.fy,o,,,o.trn]);continue}if(o.row!=null){if(o.row<y0-5||o.row>y1+5)continue;if(!o.lit&&!(o.lit=[0,1,2,3,4,5].some(d=>seen[o.row+d]&&seen[o.row+d].some(v=>v))))continue}L.push([o.sort,()=>{},o.fy,o])}}
function rmObj(o,kind,x,y,v){const k=kind+(v||0);if(o._rk!==k){o._rk=k;const m=b3Place(b3Mesh('p|'+kind+'|1||'+(v||0),P3KIND[kind],{x:0,z:0,s:1,v:v||0}),x,y*B3.k,0);if(m)m.bare=1;o._ro=m?{m3M:m,p3:'room'}:null}if(o._ro){o._ro.m3M.at[0]=x;o._ro.m3M.at[1]=y*B3.k}return o._ro}
// a click box for one of those: the size of its model on the screen
function rmHit(o,ref,x,y,w,h){const r=o._r;if(r)hits.push({x:x-w/2,y:y-h,w,h,ref,sx:r.sx,sy:r.sy,sw:r.sw,sh:r.sh})}

// ---------- flames, moving ----------
const RMFL=(()=>{const F=[];for(let f=0;f<6;f++){const c=document.createElement('canvas');c.width=14;c.height=20;const g=c.getContext('2d');for(let x=0;x<14;x++){const d=1-Math.abs(x-6.5)/7;if(d<=0)continue;for(const[col,k,w]of[['#d8481c',1,0],['#f08a28',.74,.12],['#ffd060',.5,.3],['#fff4c8',.26,.5]]){if(d<w)continue;const h=Math.max(1,Math.round((d-w)/(1-w)*20*k*(.72+.28*Math.sin(f*1.047+x*1.3)+.1*Math.sin(f*2.09+x*2.7))));g.fillStyle=col;g.fillRect(x,20-h,1,h)}}F.push(c)}return F})();
function rmFlames(I){if(!I.flame)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
  I.flame.forEach(([x,h,z,w],i)=>{const p=b3Proj([x,h,z]);if(!p)return;const s=b3Sc([x,h,z])*w,im=RMFL[Math.floor(T*9+i*2.3+x*.1)%6|0];ctx.drawImage(im,Math.round(p[0]-7*s),Math.round(p[1]-19*s),Math.round(14*s),Math.round(20*s))
    if(w>1.2&&fr()<.02&&amb.length<300)amb.push({x:(C3.a?trnV(x,z/2)[0]:x)+(fr()-.5)*8,y:(C3.a?trnV(x,z/2)[1]:z/2)-h-6,t:0,ph:fr()*6,s:1,vx:(fr()-.5)*5,vy:-14-fr()*10,life:.8+fr()*.6,c:fr()<.5?'#ffb040':'#ff6a20',glow:1})});ctx.restore()}

// ---------- light through the windows: a beam in the air and a bright patch on the boards ----------
function rmBeams(){const o=RM.L.find(q=>q.rm==='A'),I=o&&o.m3M;if(!I||!I.pane)return;const L=B3.lt;if(!L)return;const day=Math.max(0,Math.min(1,(dayLight()-.3)/.5)),moon=1-day,gold=L.gold||0,c=day>.3?[255,Math.round(238-46*gold),Math.round(200-90*gold)]:[130,160,230],a=.17*day+.07*moon,lean=Math.max(-34,Math.min(34,-(L.raw?L.raw[0]:.2)*46)),z0=RM.G.y0*TW;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';
  for(const[x,h,z,w,t]of I.pane){const near=z0+26+(h-t)*.5,far=near+t*1.5,P=[[x-w,h+t,z],[x+w,h+t,z],[x+w,h-t,z],[x-w,h-t,z]].map(b3Proj),G=[[x-w+lean*.7,0,near],[x+w+lean*.7,0,near],[x+w*1.15+lean,0,far],[x-w*1.15+lean,0,far]].map(b3Proj);if([...P,...G].some(q=>!q))continue;
    const poly=(q,al)=>{ctx.fillStyle='rgba('+c+','+al.toFixed(3)+')';ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill()};
    // the patch keeps the shape of the panes
    for(let i=0;i<2;i++)for(let j=0;j<3;j++){const m=(u,v)=>{const A=[0,1].map(k=>G[0][k]+(G[1][k]-G[0][k])*u),B=[0,1].map(k=>G[3][k]+(G[2][k]-G[3][k])*u);return[A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v]};poly([m(i*.52,j*.35),m(i*.52+.46,j*.35),m(i*.52+.46,j*.35+.29),m(i*.52,j*.35+.29)],a*1.25)}
    for(const k of[1,.62]){const s=(p,q)=>[(p[0]+q[0])/2+(p[0]-q[0])/2*k,p[1]];poly([s(P[0],P[1]),s(P[1],P[0]),s(G[2],G[3]),s(G[3],G[2])],a*.3)}}
  ctx.restore()}

// ---------- the light in a room ----------
// By day it comes in at the windows and by night from the fires; in a Knot only what is carried or burning lights the walls.
{const ln0=b3LightNow;b3LightNow=function(){const L=ln0();if(!cur||!rmReady())return L;const raw=L.sun;
  if(rmKnot())return{sun:b3n([-.25,.62,.75]),c:[.34,.32,.3],a:[.62,.6,.62],day:0,gold:0,key:'k',raw};
  const w=L.day;return{sun:b3n([-.3,.7,.62]),c:b3mix([.2,.15,.14],[.36,.33,.28],w),a:b3mix([.52,.44,.44],[.6,.55,.5],w),day:0,gold:L.gold,key:'r'+L.key,raw}}}
{const la0=b3Lamps;b3Lamps=function(todo){if(!rmReady())return la0(todo);const k=rmKnot()?1.5:1.05+.5*(1-dayLight()),out=[],cx=C3.tx,cz=C3.ty*B3.k;for(const b of todo){const M=b.m3M;if(M.fire)for(const w of M.fire)out.push({p:[w[0],w[1],w[2],b.rm?54:40],c:b.rm?[.42*k,.3*k,.16*k]:[1*k,.55*k,.22*k],d:Math.hypot(w[0]-cx,w[2]-cz)});
    if(b.p3==='prop'&&M.wins&&!M.fire)for(const w of M.wins)out.push({p:[w[0],w[1],w[2],30],c:[.8*k,.55*k,.26*k],d:Math.hypot(w[0]-cx,w[2]-cz)*1.3})}out.sort((a,b)=>a.d-b.d);return out.slice(0,12)}}
// how the window glass is dyed for the hour
function rmGlass(){const o=RM.L.find(q=>q.rm==='A');if(!o)return;const d=Math.max(0,Math.min(1,(dayLight()-.25)/.6)),g=B3.lt?B3.lt.gold||0:0,c=b3mix([.16,.22,.42],b3mix([.92,.96,1],[1,.8,.5],g),d);o.m3M.dye={rm_win:c,rm_arch:null}}

// ---------- darkness: a wall is as dark as the floor in front of it ----------
// The veil is laid on the ground, and what stands up in front of it takes the veil of whatever lies behind. So the tiles a
// wall covers are given the darkness of the nearest floor before it, a little deeper with each row.
function rmVeil(A,S){if(!rmReady())return;const n=MW*MH,k=rmKnot(),a=A.slice(),s=S.slice();for(let y=0,i=0;y<MH;y++)for(let x=0;x<MW;x++,i++){if(map[y][x]!==1)continue;let b=k?1:9,sn=0;
    for(let j=0;j<=5;j++)for(let q=-1;q<=1;q++){let X=x+q,Y=y+j;if(C3.a){const t=trnDir(q,j);X=x+t[0];Y=y+t[1]}if(X<0||Y<0||X>=MW||Y>=MH||map[Y][X]===1)continue;const m=Y*MW+X;if(s[m]){sn=1;b=Math.min(b,a[m]+(k?.05*j+(q?.05:0):0))}}
    if(sn){A[i]=Math.min(1,b);S[i]=1}else if(!k)A[i]=.2}}

// ---------- floors ----------
// drawn over the plain ones, for both cameras: wide boards that run the length of the house, or worn flags in the hall
function rmFloor(g){const S=RMSET[cur.id],K=rmKnot(),W=MW*TW,Hh=MH*TH;if(!S&&!K)return;const R=rng(hashStr(cur.id)+3),F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  g.save();g.beginPath();for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]!==1&&map[y][x]!==3||K&&rmPier(x,y))g.rect(x*TW,y*TH,TW,TH);g.clip();
  if(S?S.floor==='board':cur.id==='cellar#K'){const C=S?['#7a5232','#6e482c','#84593a','#74502f','#684228']:['#5e4630','#54402c','#665038','#5a4630','#4c3a28'];for(let y=0,r=0;y<Hh;y+=5,r++){let x=-((R()*60)|0);while(x<W){const w=46+((R()*58)|0),c=C[(R()*5)|0];F(x,y,w,5,c);F(x,y,w,1,b3C(c,1.16));F(x,y+4,w,1,'#36210f');F(x,y,1,5,'#36210f');F(x+2,y+2,1,1,'#2a1a10');F(x+w-3,y+2,1,1,'#2a1a10');for(let k=0;k<w/14;k++)F(x+4+((R()*(w-14))|0),y+1+((R()*3)|0),4+((R()*9)|0),1,b3C(c,.86));if(R()<.22){const kx=x+8+((R()*(w-16))|0);F(kx,y+1,3,2,b3C(c,.66));F(kx+1,y+1,1,1,'#36210f')}x+=w}}}
  else{const T=K?cur.bio:'hall',pal={hall:['#8a7c68','#7e705c','#948672','#76695a'],cave:['#6e6250','#645846','#786a56','#5c5040'],temple:['#2c5654','#285050','#326060','#24494a'],shroom:null}[T];
    if(pal){const gap={hall:'#3e342a',cave:'#2c2318',temple:'#112828'}[T];const tw=T==='temple'?24:0;for(let y=0,r=0;y<Hh;y+=T==='temple'?12:T==='hall'?8:7,r++){const h=T==='temple'?12:T==='hall'?8:7;let x=tw?0:-((R()*18)|0);while(x<W){const w=tw||(12+((R()*12)|0)),c=pal[(R()*4)|0],miss=T==='cave'&&R()<.2;
        if(!miss){F(x,y,w,h,gap);F(x+1,y,w-1,h-1,c);F(x+1,y,w-1,1,b3C(c,1.18));F(x+1,y+h-2,w-1,1,b3C(c,.82));for(let k=0;k<4;k++)F(x+2+((R()*(w-4))|0),y+1+((R()*(h-3))|0),1+((R()*2)|0),1,b3C(c,R()<.5?.88:1.1));if(R()<.12){let a=x+3+((R()*(w-6))|0);for(let k=0;k<h-2;k++){F(a,y+k,1,1,b3C(c,.6));if(R()<.5)a+=R()<.5?1:-1}}}
        if(tw&&(((x/24)|0)+r)%7===0){F(x+10,y+3,4,1,'#a8904a');F(x+10,y+7,4,1,'#a8904a');F(x+8,y+4,1,3,'#a8904a');F(x+15,y+4,1,3,'#a8904a')}x+=w}}}
    if(K){// earth and damp worked into it, puddles in the low places
      for(let k=0;k<MW*MH/9;k++){const x=R()*W,y=R()*Hh,r=8+R()*22;g.globalAlpha=.16+R()*.14;g.fillStyle=T==='temple'?'#0a2020':T==='shroom'?'#1c121e':'#241a10';g.beginPath();g.ellipse(x,y,r,r*.42,0,0,6.3);g.fill()}g.globalAlpha=1;
      for(let k=0;k<MW*MH/70;k++){const x=(R()*W)|0,y=(R()*Hh)|0,r=6+R()*9;g.fillStyle=T==='temple'?'rgba(20,70,80,.55)':'rgba(16,18,26,.5)';g.beginPath();g.ellipse(x,y,r,r*.36,0,0,6.3);g.fill();F(Math.round(x-r*.5),Math.round(y-1),Math.round(r*.6),1,'rgba(190,215,230,.28)')}}}
  // soft shade where floor meets wall
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]===1)continue;const X=x*TW,Y=y*TH;for(let i=0;i<4;i++){const a=[.26,.17,.1,.05][i];g.fillStyle='rgba(8,4,6,'+a+')';if(rmWall(x,y-1)&&y>0)g.fillRect(X,Y+i*2,TW,2);if(rmWall(x-1,y))g.fillRect(X+i*3,Y,3,TH);if(rmWall(x+1,y))g.fillRect(X+TW-3-i*3,Y,3,TH)}}
  g.restore()}
// outside the walls there is nothing: laid over the ground each frame, so the flat camera's picture is left alone
let rmOutC=null;
function rmOut(){if(!rmReady())return;if(!rmOutC||rmOutC.of!==map){const c=document.createElement('canvas');c.width=MW*TW;c.height=MH*TH;const g=c.getContext('2d');g.fillStyle='#07050a';for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]===1&&!rmPier(x,y))g.fillRect(x*TW,y*TH,TW,TH);
    if(RM.G&&rmHouse()){const y=RM.G.y1;for(let x=1;x<MW-1;x++)if(map[y][x]!==1)for(let r=y;r<MH;r++)for(let i=0;i<TH;i+=2){g.fillStyle='rgba(7,5,10,'+Math.min(1,((r-y)*TH+i)/(TH*1.3))+')';g.fillRect(x*TW,r*TH+i,TW,2)}}c.of=map;rmOutC=c}ctx.drawImage(rmOutC,0,0)}
// small things hung on a wall go up it: webs into the corner under the beam, candle brackets to the height of a hand
function rmHang(c){if(!C3.active||!rmReady())return 0;if(c.n==='cobweb'){const tx=Math.floor(c.x/TW),ty=Math.floor((c.y-2)/TH);return RM.set?RM.set.H-24:Math.max(0,rmTall(tx,Math.max(0,map[ty]&&map[ty][tx]===1?ty:ty-1))-16)}return c.img===WP.sconce?34:0}
// the way back out, named above the dark so it can be read
function rmSigns(){if(!C3.active||!rmReady()||combat||THR.cardUntil>performance.now())return;for(const e of exits)if(e.to==='@back'&&seen[e.y][e.x]&&Math.max(Math.abs(P.x-e.x),Math.abs(P.y-e.y))<=3){const X=TX(e.x),Y=FY(e.y)-(cur.id.endsWith('#K')?58:84),tt='▲ '+(e.label||'Climb out');ctx.font='bold 7px monospace';ctx.textAlign='center';trnAt(X,FY(e.y),()=>{ctx.fillStyle='#000';ctx.fillText(tt,X+1,Y+1);ctx.fillStyle='#ffe8a0';ctx.fillText(tt,X,Y)})}}
