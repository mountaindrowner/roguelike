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
Object.assign(B3MAT,{rf_board:6,rf_flag:5,rf_brick:5,rf_tile:5,rf_parq:6,rf_earth:5,rm_cellar:5,rm_temple:5,rm_rot:9,rm_panel:6,rm_velvet:8,rm_carpet:8,rm_junk:6,rm_mill:5});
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
  for(const k in RMFLOORS)T('rf_'+k,P(128,64,1940,({F,R})=>RMFLOORS[k](F,R,128,64)),1);// the same floors, for the tiles that stand higher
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
  // a cross: the throne in a many-sided apse up four steps' height, a fire in each arm, and a long way in from the door
  hall:{H:104,rail:27,low:'stone',up:'plaster',post:[4,12],beams:1,floor:'flag',arch:[[8,38,34,50]],win:[[[5,1,'nw']],[[10,1,'ne']],[[0,6,'w']],[[15,6,'e']]],lamps:[[4.2,6.2],[11.8,6.2]],sides:'',riser:'stone',
    cut:[[5,1],[10,1],[1,7],[14,7],[4,10],[11,10]],lv:['','......4444','....44444444','......2222']},
  // three rooms in one: beds up a step behind a half wall, the long taproom, and a snug down in the corner with its own window
  inn:{H:84,rail:24,low:'rm_panel',up:'plaster',post:[1,9,17],beams:1,floor:'board',win:[[3],[5],[9.9],[[21,8,'e']]],hang:[['rm_pic',7,42,20,14],['rm_map',[17,4,'e'],42,26,18]],lamps:[[7.35,6.2,1],[18.8,9.6,1]],mugs:[11.6,15.4],
    zone:[[1,2,7,3,'parq'],[17,6,20,13,'parq']],cut:[[1,9],[20,6],[16,12],[20,12]],lv:['','','.2222222','.2222222','....111']},
  // two box beds let into the wall, a kitchen, and a store that sticks out at the side where the cellar hatch is
  millhouse:{H:74,rail:22,low:'rm_panel',up:'plaster',post:[1,5.9,12],beams:1,floor:'board',win:[[7.1],[9.9]],hang:[['rm_clock',5.1,50,16,16]],lamps:[],herbs:[12.2,14.6],zone:[[12,3,14,6,'flag']],cut:[[3,6],[14,2]]}};
MAPS.hall.rows=["################","######....######","####b..TT..b####","####........####","#.h..........h.#","#..t.t....t.t..#","#..............#","##.t.t....t.t.##","####........####","####l......l####","#####......#####","#####......#####","#####..dd..#####","######....######"];
MAPS.hall.spawns.start=[7,11];
MAPS.inn.rows=["######################","######################","#.e.e.e.#...s.s.h#####","#.......#.......l#####","#................#####","#..t...t...t.....#####","#.......c...........##","#..t...t...t.......t.#","#l...................#","##...x......x..l.....#","####.....dd....#...t.#","########....####.....#","#################...##","######################"];
// THE PLAN. The walls follow the map's own outline, whatever shape it is. A room may have bays, wings, back rooms and corners cut
// off at an angle. RMSET[id] may add:
//   cut:[[x,y],..]    wall tiles sliced corner to corner: a bay, an apse, a tower room (which way is read from the floor beside them)
//   lv:['..','112']   how high each tile's floor stands, in steps of 4 px (a missing row or a dot is the ground)
//   zone:[[x0,y0,x1,y1,'flag']]  another floor in part of the room
//   win/hang/lampside: [what,] column | [x,y,'w'|'e'|'nw'|'ne'] for a side wall or a slanting one (x,y is the WALL tile)
// A wall with floor behind it is cut down to LOW, as the front is: from where we look a taller one would hide that floor.
const RMLOW=10;
function rmBox(){let y0=0;while(y0<MH&&map[y0].every(v=>v===1))y0++;let y1=MH-1;while(y1>y0&&map[y1].every(v=>v===1))y1--;
  // what lies outside the doors: floor that can only be reached by walking over an exit
  const out=new Set(),K=(x,y)=>y*MW+x,ex=new Set(exits.map(e=>K(e.x,e.y)));
  for(const e of exits){const R=new Set(),Q=[[e.x,e.y+1]];while(Q.length&&R.size<13){const[x,y]=Q.pop();if(!inb(x,y)||y<=e.y||map[y][x]===1||ex.has(K(x,y))||R.has(K(x,y)))continue;R.add(K(x,y));Q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}
    if(R.size<13)for(const k of R)out.add(k)}
  return{y0,y1:out.size?Math.min(...[...out].map(k=>k/MW|0)):y1+1,out}}
const rmLv=(x,y)=>{const S=RMSET[cur.id],r=S&&S.lv&&S.lv[y],c=r&&r[x];return c>='0'?(c.charCodeAt(0)-48)*4:0};
// the floor under somebody halfway between two tiles
function rmRise(rx,ry){const x=Math.floor(rx+1e-4),y=Math.floor(ry+1e-4),u=rx-x,v=ry-y;if(u<.02&&v<.02)return rmLv(x,y);const s=q=>q*q*(3-2*q),a=rmLv(x,y),b=u<.02?a:rmLv(x+1,y),c=v<.02?a:rmLv(x,y+1),d=u<.02?c:v<.02?b:rmLv(x+1,y+1),U=s(Math.min(1,u)),V=s(Math.min(1,v));return(a*(1-U)+b*U)*(1-V)+(c*(1-U)+d*U)*V}
// a wall one tile thick with the room on both sides of it is a half wall: 'x' runs across, 'z' runs away from us, '+' is a lone post
function rmPart(x,y){const S=RMSET[cur.id];if(!S||!inb(x,y)||map[y][x]!==1||S.cut&&rmDiag(x,y))return null;const f=(a,b)=>inb(a,b)&&map[b][a]!==1&&!(RM.G&&RM.G.out.has(b*MW+a)),z=f(x-1,y)&&f(x+1,y),h=f(x,y-1)&&f(x,y+1);return z&&h?'+':z?'z':h?'x':null}
function rmDiag(x,y){const S=RMSET[cur.id];if(!S||!S.cut||!S.cut.some(c=>c[0]===x&&c[1]===y))return null;const f=(a,b)=>inb(a,b)&&map[b][a]!==1;return(f(x,y+1)?'n':'s')+(f(x+1,y)?'w':'e')}
function rmShell(S,G){const cx=MW*TW/2,H=S.H,X=c=>c*TW-cx,Fl=(x,y)=>inb(x,y)&&map[y][x]!==1&&!G.out.has(y*MW+x),W=(x,y)=>!Fl(x,y)&&!(inb(x,y)&&G.out.has(y*MW+x)),D=(x,y)=>S.cut&&rmDiag(x,y)||rmPart(x,y);
  const shut=(x,y)=>{for(let j=y;j>=Math.max(0,y-8);j--)if(Fl(x,j))return false;return true};
  // every stretch of wall: from a to b, facing n, with the room in front of it
  const seg=[],runs=(horiz,test,mk)=>{const A=horiz?MH:MW,B=horiz?MW:MH;for(let i=0;i<A;i++){let s=-1,cl=null;for(let j=0;j<=B;j++){const c=j<B?test(horiz?j:i,horiz?i:j):null;if(c!==cl){if(cl)seg.push(Object.assign({cl},mk(i,s,j)));s=j;cl=c}}}};
  runs(1,(x,y)=>Fl(x,y)&&W(x,y-1)&&!D(x,y-1)?shut(x,y-1)?'tall':'low':null,(y,a,b)=>({k:'n',a:[X(a),y*TW],b:[X(b),y*TW],n:[0,1],row:y}));
  runs(0,(x,y)=>Fl(x,y)&&W(x-1,y)&&!D(x-1,y)?shut(x-1,y)?'tall':'low':null,(x,a,b)=>({k:'w',a:[X(x),b*TW],b:[X(x),a*TW],n:[1,0],row:a}));
  runs(0,(x,y)=>Fl(x,y)&&W(x+1,y)&&!D(x+1,y)?shut(x+1,y)?'tall':'low':null,(x,a,b)=>({k:'e',a:[X(x+1),a*TW],b:[X(x+1),b*TW],n:[-1,0],row:a}));
  runs(1,(x,y)=>Fl(x,y)&&W(x,y+1)&&!D(x,y+1)?(Fl(x,y+2)?'low':'sill'):null,(y,a,b)=>({k:'s',a:[X(b),(y+1)*TW],b:[X(a),(y+1)*TW],n:[0,-1],row:y,lv:rmLv(a,y)}));
  for(const[x,y]of S.cut||[]){const q=D(x,y),r=.7071,P={nw:[[X(x),(y+1)*TW],[X(x+1),y*TW],[r,r]],ne:[[X(x),y*TW],[X(x+1),(y+1)*TW],[-r,r]],sw:[[X(x+1),(y+1)*TW],[X(x),y*TW],[r,-r]],se:[[X(x+1),y*TW],[X(x),(y+1)*TW],[-r,-r]]}[q];seg.push({k:q,a:P[0],b:P[1],n:P[2],row:y,cl:q[0]==='s'?'sill':shut(x,y)?'tall':'low'})}
  for(const s of seg){s.L=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]);s.u=[(s.b[0]-s.a[0])/s.L,(s.b[1]-s.a[1])/s.L]}
  // drawing on a wall: along it (u), up it (h), out from it (d)
  const pt=(s,u,h,d)=>[s.a[0]+s.u[0]*u+s.n[0]*d,h,s.a[1]+s.u[1]*u+s.n[1]*d],rf=s=>pt(s,s.L/2,20,-40);
  const face=(M,s,t,u0,u1,h0,h1,d,o,w,h)=>{const T=b3TexSize(t);b3Q(M,t,pt(s,u0,h0,d),pt(s,u1,h0,d),pt(s,u1,h1,d),pt(s,u0,h1,d),w||(o&&o.fit?T[0]:u1-u0),h||(o&&o.fit?T[1]:h1-h0),Object.assign({ref:rf(s),ol:false},o))};
  const bar=(M,s,u0,u1,h0,h1,d0,d1,t,top,o)=>{t=t||'wood';const a=pt(s,u0,0,d0),b=pt(s,u1,0,d1);if(s.n[0]===0||s.n[1]===0){b3Box(M,t,Math.min(a[0],b[0]),Math.max(a[0],b[0]),h0,h1,Math.min(a[2],b[2]),Math.max(a[2],b[2]),Object.assign(top?{top}:{},o));return}
    const m=pt(s,(u0+u1)/2,(h0+h1)/2,(d0+d1)/2),q=(A,B,C,E,w,h,tx)=>b3Q(M,tx||t,A,B,C,E,w,h,Object.assign({ref:m},o));q(pt(s,u0,h0,d1),pt(s,u1,h0,d1),pt(s,u1,h1,d1),pt(s,u0,h1,d1),u1-u0,h1-h0);q(pt(s,u0,h0,d0),pt(s,u1,h0,d0),pt(s,u1,h1,d0),pt(s,u0,h1,d0),u1-u0,h1-h0);
    q(pt(s,u0,h1,d1),pt(s,u1,h1,d1),pt(s,u1,h1,d0),pt(s,u0,h1,d0),u1-u0,Math.abs(d1-d0),top);for(const u of[u0,u1])q(pt(s,u,h0,d0),pt(s,u,h0,d1),pt(s,u,h1,d1),pt(s,u,h1,d0),Math.abs(d1-d0),h1-h0)};
  const sillT=S.sill||(S.low==='stone'?'stoneD':'wood');
  const tall=(M,s)=>{const L=s.L;face(M,s,S.low,0,L,0,S.rail,0);face(M,s,S.up,0,L,S.rail,H,0);bar(M,s,0,L,H,H+.4,-9,0,'soot',null,{sh:.34});
    const bk=s.k==='n'||s.k==='nw'||s.k==='ne';bar(M,s,0,L,S.rail-2,S.rail+1.4,0,2.2,'woodL');bar(M,s,0,L,H-8,H,0,bk?4:3);bar(M,s,0,L,0,3,0,1.5);
    if(s.k==='n'){const w=2.6,P=(S.post||[]).map(c=>c*TW-cx-s.a[0]).filter(u=>u>3&&u<L-3);if(S.beams!==0||S.post.length)P.push(w,L-w);for(const u0 of P){const u=Math.max(w,Math.min(L-w,u0));bar(M,s,u-w,u+w,0,H-8,0,3);if(S.beams&&L>30){bar(M,s,u-3,u+3,H-8,H-2,0,20);p3Beam(M,'wood',pt(s,u,H-26,2),pt(s,u,H-9,17),3)}}}
    else if(S.beams!==0||S.post.length){for(let u=(L%48)/2+(L>60?24:0);u<L-10;u+=48)if(u>10)bar(M,s,u-2.4,u+2.4,0,H-7,0,2.6)}
    if(s.k==='w'||s.k==='e'){const f=s.k==='w'?0:L;if(L>30)bar(M,s,Math.min(f,Math.abs(f-4)),Math.max(f,Math.abs(f-4)),0,H,0,4);bar(M,s,-.4,L+.4,0,H+.4,-9,-1,'soot',null,{sh:.34})}
    if(S.sides==='banner'&&(s.k==='w'||s.k==='e'))for(let u=24;u<L-12;u+=48)face(M,s,'banner',u-8,u+8,34,74,1.6,{},12,32)};
  const low=(M,s)=>{const L=s.L,h=RMLOW;face(M,s,S.low,0,L,0,h,0);bar(M,s,-1,L+1,0,h-.4,-9,-.4,'soot',null,{sh:.4});bar(M,s,-1,L+1,h-2,h,-9,1.6,'woodL','woodL');for(const u of[1,L-1])bar(M,s,u-2.6,u+2.6,0,h+3,-5,2.2,'wood','woodL')};
  const sill=(M,s)=>{const h=(s.lv||0)+5,L=s.L;bar(M,s,0,L,0,h,-9,0,sillT,'woodL')};
  // the hangings: on whichever wall they name
  const on=(c)=>{if(Array.isArray(c)){const[x,y,k]=c,s=seg.find(s=>s.k===k&&(k.length>1?s.row===y&&s.a[0]===X(x):k==='w'?s.a[0]===X(x+1)&&y*TW>=s.b[1]&&y*TW<s.a[1]:s.a[0]===X(x)&&y*TW>=s.a[1]&&y*TW<s.b[1]));if(!s)return null;return[s,k.length>1?s.L/2:k==='w'?s.a[1]-(y+.5)*TW:(y+.5)*TW-s.a[1]]}
    const x=c*TW-cx,s=seg.find(s=>s.k==='n'&&s.cl==='tall'&&x>=s.a[0]&&x<=s.b[0]);return s?[s,x-s.a[0]]:null};
  const put=[];const hang=(c,fn)=>{const q=on(c);if(!q){console.warn('RMSET',cur.id,'nothing to hang on at',c);return}q[0].on=(q[0].on||[]).concat([M=>fn(M,q[0],q[1])])};
  for(const[c]of S.win||[])hang(c,(M,s,u)=>{const h=38;face(M,s,'rm_win',u-10,u+10,h,h+26,.8,{sh:1.5,fit:1});bar(M,s,u-12.5,u+12.5,h-2.6,h,0,5,'woodL');bar(M,s,u-12,u+12,h+26,h+28.6,0,3);bar(M,s,u-12.4,u-10,h,h+26,0,2.4);bar(M,s,u+10,u+12.4,h,h+26,0,2.4);if(s.n[1]>.9){const p=pt(s,u,h+13,1);(M.pane||(M.pane=[])).push([p[0],p[1],p[2],10*Math.abs(s.u[0]),13])}});
  for(const[c,h,w,t]of S.arch||[])hang(c,(M,s,u)=>{face(M,s,'rm_arch',u-w/2,u+w/2,h,h+t,.9,{sh:1.5,fit:1});bar(M,s,u-w/2-2,u+w/2+2,h-3,h,0,5,'stone');const p=pt(s,u,h+t/2,1);(M.pane||(M.pane=[])).push([p[0],p[1],p[2],w/2-3,t/2-3])});
  for(const[t,c,h,w,d]of S.hang||[])hang(c,(M,s,u)=>{face(M,s,t,u-w/2,u+w/2,h,h+d,1.2,{fit:1});if(t==='rm_win'){bar(M,s,u-w/2-2,u+w/2+2,h-2.6,h,0,4,'woodL')}});
  if(S.mugs){const[a,b]=S.mugs;hang((a+b)/2,(M,s,um)=>{const u0=um-(b-a)*12,u1=um+(b-a)*12;bar(M,s,u0,u1,52,53.6,0,6,'woodL');for(let u=u0+5,i=0;u<u1-3;u+=8,i++){bar(M,s,u-2,u+2,53.6,58,1.5,5.5,i%3?'p_pot':'p_iron');bar(M,s,u-1.6,u+1.6,46.5,50.6,2,5,'k_gold');bar(M,s,u-.4,u+.4,50.6,52,3,4,'p_iron')}})}
  if(S.herbs){const[a,b]=S.herbs;hang((a+b)/2,(M,s,um)=>{const u0=um-(b-a)*12,u1=um+(b-a)*12;bar(M,s,u0,u1,56,57.4,0,5);for(let u=u0+5,i=0;u<u1-3;u+=8,i++){bar(M,s,u-2.2,u+2.2,44+i%2*3,54,1.5,4.5,i%2?'p_leaf':'p_straw');bar(M,s,u-.6,u+.6,54,56,2.6,3.6,'p_rope')}})}
  const half=(M,x,y,k)=>{const h=17,cz=(y+.5)*TW,cX=X(x)+12,t=S.half||'wood',w=k==='z'?3.4:12,d=k==='x'?3.4:12,up=k==='z'&&!!rmPart(x,y-1),dn=k==='z'&&!!rmPart(x,y+1),lf=k==='x'&&!!rmPart(x-1,y),rt=k==='x'&&!!rmPart(x+1,y),B=(a,b,h0,h1,c,e,q,top)=>b3Box(M,q,cX+a,cX+b,h0,h1,cz+c,cz+e,{top:top||q});
    if(k!=='+'){B(-w,w,0,h,-d,d,S.low,'woodL');B(-w-(k==='z'?1.6:0),w+(k==='z'?1.6:0),h-1,h+1.2,-d-(k==='x'?1.6:0),d+(k==='x'?1.6:0),'woodL')}
    const P=(a,c)=>B(a-3.6,a+3.6,0,h+5,c-3.6,c+3.6,t,'woodL');if(k==='+')P(0,0);if(k==='z'){if(!dn)P(0,8.4)}if(k==='x'){if(!lf)P(-8.4,0);if(!rt)P(8.4,0)}};
  // into pieces, by how near they stand: the far walls first, and each nearer one after what is behind it
  const P=new Map(),add=(k,sort,z,s,fn)=>{if(!P.has(k))P.set(k,{k,sort,z,L:[]});P.get(k).L.push([s,fn])};
  for(const s of seg){if(s.cl==='tall'){const far=s.row<=G.y0+(s.k.length>1?1:0);add('A'+(far?'':s.row),far?-1e6:s.row*TH-1,s.row*TW,s,tall)}
    else if(s.cl==='low'){const z=s.k==='n'?s.row*TW:Math.max(s.a[1],s.b[1]);add('L'+s.k+s.row+'_'+(s.a[0]|0),s.k==='n'?s.row*TH-1:z/2+(s.k==='s'?1:-1),z,s,low)}
    else add('F'+s.row+(s.k.length>1?s.k:''),(s.k.length>1?s.row*TH+2:(s.row+1)*TH+1),(s.row+1)*TW,s,sill)}
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const k=rmPart(x,y);if(k)add('H'+x+'_'+y,(y+1)*TH-1,(y+.6)*TW,{k:'n',a:[X(x),y*TW],b:[X(x+1),y*TW],n:[0,1],u:[1,0],L:24},M=>half(M,x,y,k))}
  const pieces=[...P.values()].map(p=>({k:p.k,sort:p.sort,fy:p.z/2,fn:M=>{for(const[s,f]of p.L){M.ref=rf(s);f(M,s);for(const q of s.on||[])q(M)}}}));
  // newel posts: either side of the door, and wherever the front turns a corner
  const nw=[];for(let y=0;y<MH;y++)for(let x=0;x<=MW;x++){const a=inb(x-1,y)&&G.out.has(y*MW+x-1),b=inb(x,y)&&G.out.has(y*MW+x);if(a!==b&&(!inb(x,y-1)||!G.out.has((y-1)*MW+Math.min(MW-1,b?x:x-1))))nw.push([X(x),y*TW])}
  if(nw.length)pieces.push({k:'N',sort:nw[0][1]/2+1.5,fy:nw[0][1]/2,fn:M=>{M.ref=[0,3,nw[0][1]-30];for(const[x,z]of nw)b3Box(M,'wood',x-3,x+3,0,13,z-1,z+10,{top:'woodL'})}});
  // floors that stand higher than the rest
  if(S.lv)pieces.push({k:'U',sort:-9e5,fy:0,fn:M=>rmSteps(M,S,Fl,X)});
  return{pieces,cx}}
const b3TexSize=t=>{const T=B3.tex[t];return T?[T.w,T.h]:[16,16]};
const rmFl=(x,y)=>{const S=RMSET[cur.id];let t=S.floor;for(const z of S.zone||[])if(x>=z[0]&&y>=z[1]&&x<=z[2]&&y<=z[3])t=z[4];return t};
function rmSteps(M,S,Fl,X){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const h=rmLv(x,y);if(!h||!inb(x,y)||map[y][x]===1)continue;const a=X(x),b=X(x+1),z=y*TW,f=z+TW,t='rf_'+rmFl(x,y),st=rmFl(x,y)==='board'?'wood':'stoneD',R=[(a+b)/2,h-30,z+12];
    b3Q(M,t,[a,h,f],[b,h,f],[b,h,z],[a,h,z],TW,TH,{ref:R,ol:false,u0:(x*TW)%128,v0:(((MH-y-1)*TH)%64)});
    const L=[[x,y+1],[x-1,y],[x+1,y]].map(([p,q])=>inb(p,q)&&map[q][p]!==1&&rmLv(p,q)<h?rmLv(p,q):-1);
    if(L[0]>=0){b3Q(M,S.riser||st,[a,L[0],f],[b,L[0],f],[b,h,f],[a,h,f],TW,h-L[0],{ref:R,ol:false,sh:.55});b3Box(M,st==='wood'?'woodL':'stone',a,b,h-1.4,h+.3,f-2.4,f+1,{ol:false,sh:1.12})}
    for(const[i,e,s]of[[1,a,-1],[2,b,1]])if(L[i]>=0){b3Q(M,S.riser||st,[e,L[i],z],[e,L[i],f],[e,h,f],[e,h,z],TW,h-L[i],{ref:R,ol:false,sh:.45});b3Box(M,st==='wood'?'woodL':'stone',Math.min(e+s,e-s*2.4),Math.max(e+s,e-s*2.4),h-1.4,h+.3,z,f,{ol:false})}}}
// a lamp over the middle of the room: an iron ring in the hall, an old cart wheel in a house
function rmLamp(M,{v}){const r=v?10:15,h=v?62:70;b3Box(M,'p_rope',-.5,.5,h+14,h+40,-.5,.5,{});for(let i=0;i<4;i++){const a=i*1.571+.4;p3Beam(M,'p_rope',[Math.cos(a)*(r-1),h+1,Math.sin(a)*(r-1)],[0,h+15,0],.8)}
  const n=v?8:12;for(let i=0;i<n;i++){const a=i*6.283/n,b=(i+1)*6.283/n;p3Beam(M,v?'wood':'p_iron',[Math.cos(a)*r,h,Math.sin(a)*r],[Math.cos(b)*r,h,Math.sin(b)*r],v?2.6:2.2)}if(v)for(let i=0;i<4;i++){const a=i*.785;p3Beam(M,'woodL',[Math.cos(a)*r,h,Math.sin(a)*r],[-Math.cos(a)*r,h,-Math.sin(a)*r],1.6)}
  for(let i=0;i<(v?4:6);i++){const a=i*6.283/(v?4:6)+.4,x=Math.cos(a)*r,z=Math.sin(a)*r;b3Box(M,'p_bone',x-1,x+1,h+1,h+5,z-1,z+1,{});rmFlame(M,x,h+5,z,.3)}rmFire(M,0,h-6,4)}

// ---------- the walls of a Knot ----------
const RMK={cave:{t:'rm_cellar',trim:'rm_trim',top:'rm_earth',post:'wood',j:0,H:54},temple:{t:'rm_temple',trim:'rm_trimT',top:'rm_topT',post:'rm_trimT',j:0,H:56},shroom:{t:'rm_rot',trim:null,top:'rm_topR',post:null,j:4,H:52}};
const rmK=()=>RMK[cur.bio]||RMK.cave;
// how tall the front of a wall tile may stand: a tile's depth is 12 px of screen, so each row of wall behind it buys 12 more
function rmTall(x,y){let t=1;while(t<5&&rmWall(x,y-t))t++;return Math.min(rmK().H,11+12*(t-1))}// the first row is no more than a kerb: any higher and it cuts the feet off whoever walks behind it
const rmNear=(x,y)=>{for(let j=-1;j<=4;j++)for(let i=-2;i<=2;i++)if(!rmWall(x+i,y+j))return true;return false};
function rmRow(M,y,K){const MW=RM.w,MH=RM.h,cx=MW*TW/2,X=x=>x*TW-cx,J=(x,q)=>K.j?(hash(x*7+q,y*3+q*5)-.5)*K.j:0,HF=x=>rmTall(x,y),HB=x=>rmWall(x,y-1)?rmTall(x,y-1):3,V=B3.tex[K.t].h;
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
  if(rmHouse()){const S=RMSET[cur.id],G=RM.G=rmBox(),{pieces,cx}=rmShell(S,G);RM.up=Math.max(0,S.H-G.y0*TH);RM.set=S;RM.G=G;
    const put=(k,fn,x,z,sort,f,fy)=>{const m=b3Place(b3Mesh('rm|'+cur.id+'|'+k,fn,f||{}),x,z,0);if(m){m.bare=2;RM.L.push({m3M:m,p3:'room',sort,fy:fy!=null?fy:z/2,rm:k})}};
    for(const p of pieces)put(p.k,p.fn,cx,0,p.sort,null,p.fy);S.lamps.forEach(([x,y,v],i)=>put('lamp'+(v||0)+'_'+i,rmLamp,x*TW,y*TW,y*TH+1,{v}))}
  else{const K=rmK(),cx=MW*TW/2,sig=hashStr(map.map(r=>r.map(v=>v===1?1:0).join('')).join()+cur.bio);RM.up=K.H;const q=RM.q=trnQ(),W=RM.w=q&1?MH:MW,H=RM.h=q&1?MW:MH;RM.v=q;
    if(q){try{for(let y=0;y<H;y++){let any=false;for(let x=0;x<W&&!any;x++)any=rmWall(x,y)&&rmNear(x,y);if(!any)continue;const a=q*Math.PI/2,co=Math.round(Math.cos(a)),si=Math.round(Math.sin(a)),dz=(y+1)*TW-H*TW/2,X=MW*TW/2+dz*si,Z=MH*TW/2+dz*co;
      const m=b3Place(b3Mesh('rk|'+sig+'|q'+q+'|'+y,M=>rmRow(M,y,K)),X,Z,a);if(m){m.bare=1;const see=[];for(let d=0;d<6;d++)for(let x=0;x<W;x++){const t=trnTile(q,x,y+d);if(inb(t[0],t[1]))see.push(t)}RM.L.push({m3M:m,p3:'room',sort:0,fy:Z/2,row:y,see,trn:[X,Z/2,-TH-1.5]})}}}finally{RM.v=0}}
    else for(let y=0;y<MH;y++){let any=false;for(let x=0;x<MW&&!any;x++)any=rmWall(x,y)&&rmNear(x,y);if(!any)continue;const m=b3Place(b3Mesh('rk|'+sig+'|'+y,M=>rmRow(M,y,K)),cx,(y+1)*TW,0);if(m){m.bare=1;RM.L.push({m3M:m,p3:'room',sort:y*TH-1.5,fy:(y+1)*TH,row:y})}}}
  RM.on=1}
const rmReady=()=>RM.L.length>0&&rmOn();
// the walls and what is not a prop (ways up and down, chests, barrels), into the stack of standing things
function rmStack(L,x0,y0,x1,y1){for(const o of RM.L){if(o.see){if(!o.lit&&!(o.lit=o.see.some(t=>seen[t[1]][t[0]])))continue;L.push([0,()=>{},o.fy,o,,,o.trn]);continue}if(o.row!=null){if(o.row<y0-5||o.row>y1+5)continue;if(!o.lit&&!(o.lit=[0,1,2,3,4,5].some(d=>seen[o.row+d]&&seen[o.row+d].some(v=>v))))continue}L.push([o.sort,()=>{},o.fy,o])}}
function rmObj(o,kind,x,y,v){const k=kind+(v||0);if(o._rk!==k){o._rk=k;const m=b3Place(b3Mesh('p|'+kind+'|1||'+(v||0),P3KIND[kind],{x:0,z:0,s:1,v:v||0}),x,y*B3.k,0);if(m)m.bare=1;o._ro=m?{m3M:m,p3:'room',solid_:/^(chest|barrelm)$/.test(kind)}:null}if(o._ro){o._ro.m3M.at[0]=x;o._ro.m3M.at[1]=y*B3.k}return o._ro}
// a click box for one of those: the size of its model on the screen
function rmHit(o,ref,x,y,w,h){const r=o._r;if(r)hits.push({x:x-w/2,y:y-h,w,h,ref,sx:r.sx,sy:r.sy,sw:r.sw,sh:r.sh})}

// ---------- flames, moving ----------
const RMFL=(()=>{const F=[];for(let f=0;f<6;f++){const c=document.createElement('canvas');c.width=14;c.height=20;const g=c.getContext('2d');for(let x=0;x<14;x++){const d=1-Math.abs(x-6.5)/7;if(d<=0)continue;for(const[col,k,w]of[['#d8481c',1,0],['#f08a28',.74,.12],['#ffd060',.5,.3],['#fff4c8',.26,.5]]){if(d<w)continue;const h=Math.max(1,Math.round((d-w)/(1-w)*20*k*(.72+.28*Math.sin(f*1.047+x*1.3)+.1*Math.sin(f*2.09+x*2.7))));g.fillStyle=col;g.fillRect(x,20-h,1,h)}}F.push(c)}return F})();
function rmFlames(I){if(!I.flame)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
  I.flame.forEach(([x,h,z,w],i)=>{const p=b3Proj([x,h,z]);if(!p)return;const s=b3Sc([x,h,z])*w,im=RMFL[Math.floor(T*9+i*2.3+x*.1)%6|0];ctx.drawImage(im,Math.round(p[0]-7*s),Math.round(p[1]-19*s),Math.round(14*s),Math.round(20*s))
    if(w>1.2&&fr()<.02&&amb.length<300)amb.push({x:(C3.a?trnV(x,z/2)[0]:x)+(fr()-.5)*8,y:(C3.a?trnV(x,z/2)[1]:z/2)-h-6,t:0,ph:fr()*6,s:1,vx:(fr()-.5)*5,vy:-14-fr()*10,life:.8+fr()*.6,c:fr()<.5?'#ffb040':'#ff6a20',glow:1})});ctx.restore()}

// ---------- light through the windows: a beam in the air and a bright patch on the boards ----------
function rmBeams(){const PN=RM.L.filter(q=>q.rm&&q.rm[0]==='A'&&q.m3M.pane).flatMap(q=>q.m3M.pane);if(!PN.length)return;const L=B3.lt;if(!L)return;const day=Math.max(0,Math.min(1,(dayLight()-.3)/.5)),moon=1-day,gold=L.gold||0,c=day>.3?[255,Math.round(238-46*gold),Math.round(200-90*gold)]:[130,160,230],a=.17*day+.07*moon,lean=Math.max(-34,Math.min(34,-(L.raw?L.raw[0]:.2)*46)),_=0;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';
  for(const[x,h,z,w,t]of PN){const near=z+25+(h-t)*.5,far=near+t*1.5,P=[[x-w,h+t,z],[x+w,h+t,z],[x+w,h-t,z],[x-w,h-t,z]].map(b3Proj),G=[[x-w+lean*.7,0,near],[x+w+lean*.7,0,near],[x+w*1.15+lean,0,far],[x-w*1.15+lean,0,far]].map(b3Proj);if([...P,...G].some(q=>!q))continue;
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
function rmGlass(){const d=Math.max(0,Math.min(1,(dayLight()-.25)/.6)),g=B3.lt?B3.lt.gold||0:0,c=b3mix([.16,.22,.42],b3mix([.92,.96,1],[1,.8,.5],g),d);for(const o of RM.L)if(o.rm&&o.rm[0]==='A')o.m3M.dye={rm_win:c,rm_arch:null}}

// ---------- darkness: a wall is as dark as the floor in front of it ----------
// The veil is laid on the ground, and what stands up in front of it takes the veil of whatever lies behind. So the tiles a
// wall covers are given the darkness of the nearest floor before it, a little deeper with each row.
function rmVeil(A,S){if(!rmReady())return;const n=MW*MH,k=rmKnot(),a=A.slice(),s=S.slice();for(let y=0,i=0;y<MH;y++)for(let x=0;x<MW;x++,i++){if(map[y][x]!==1)continue;let b=k?1:9,sn=0;
    for(let j=0;j<=5;j++)for(let q=-1;q<=1;q++){let X=x+q,Y=y+j;if(C3.a){const t=trnDir(q,j);X=x+t[0];Y=y+t[1]}if(X<0||Y<0||X>=MW||Y>=MH||map[Y][X]===1)continue;const m=Y*MW+X;if(s[m]){sn=1;b=Math.min(b,a[m]+(k?.05*j+(q?.05:0):0))}}
    if(sn){A[i]=Math.min(1,b);S[i]=1}else if(!k)A[i]=.2}}

// ---------- floors ----------
// what a floor is made of. board: wide planks the length of the house; flag: worn stone; brick: laid in rows, for kitchens and forges;
// tile: small squares, two colours, for somebody house-proud; parq: short boards laid crosswise in squares; earth: trodden hard
const RMFLOORS={
  board(F,R,W,H){const C=['#7a5232','#6e482c','#84593a','#74502f','#684228'];for(let y=0;y<H;y+=5){let x=-((R()*60)|0);while(x<W){const w=46+((R()*58)|0),c=C[(R()*5)|0];F(x,y,w,5,c);F(x,y,w,1,b3C(c,1.16));F(x,y+4,w,1,'#36210f');F(x,y,1,5,'#36210f');F(x+2,y+2,1,1,'#2a1a10');F(x+w-3,y+2,1,1,'#2a1a10');for(let k=0;k<w/14;k++)F(x+4+((R()*(w-14))|0),y+1+((R()*3)|0),4+((R()*9)|0),1,b3C(c,.86));if(R()<.22){const kx=x+8+((R()*(w-16))|0);F(kx,y+1,3,2,b3C(c,.66));F(kx+1,y+1,1,1,'#36210f')}x+=w}}},
  flag(F,R,W,H){const P=['#8a7c68','#7e705c','#948672','#76695a'];for(let y=0;y<H;y+=8){let x=-((R()*18)|0);while(x<W){const w=12+((R()*12)|0),c=P[(R()*4)|0],h=8;F(x,y,w,h,'#3e342a');F(x+1,y,w-1,h-1,c);F(x+1,y,w-1,1,b3C(c,1.18));F(x+1,y+h-2,w-1,1,b3C(c,.82));for(let k=0;k<4;k++)F(x+2+((R()*(w-4))|0),y+1+((R()*(h-3))|0),1+((R()*2)|0),1,b3C(c,R()<.5?.88:1.1));if(R()<.12){let a=x+3+((R()*(w-6))|0);for(let k=0;k<h-2;k++){F(a,y+k,1,1,b3C(c,.6));if(R()<.5)a+=R()<.5?1:-1}}x+=w}}},
  brick(F,R,W,H){const P=['#8a5440','#7c4a38','#96604a','#734434','#845a48'];F(0,0,W,H,'#3a2820');for(let y=0,r=0;y<H;y+=4,r++)for(let x=-(r%2)*6;x<W;x+=12){const c=P[(R()*5)|0];F(x+1,y,11,3,c);F(x+1,y,11,1,b3C(c,1.16));if(R()<.18)F(x+2+((R()*7)|0),y+1,2,1,b3C(c,.7))}},
  tile(F,R,W,H){for(let y=0,r=0;y<H;y+=6,r++)for(let x=0,q=0;x<W;x+=12,q++){const c=b3C((r+q)%2?'#a89a80':'#5e7470',.92+R()*.14);F(x,y,12,6,'#3c342c');F(x,y,11,5,c);F(x,y,11,1,b3C(c,1.14));if(R()<.1)F(x+3,y+2,4,1,b3C(c,.76))}},
  parq(F,R,W,H){const C=['#80563a','#8c6242','#744c32'];for(let y=0,r=0;y<H;y+=12,r++)for(let x=0,q=0;x<W;x+=24,q++)for(let i=0;i<4;i++){const c=C[(R()*3)|0];if((r+q)%2){F(x,y+i*3,24,3,c);F(x,y+i*3,24,1,b3C(c,1.14));F(x,y+i*3+2,24,1,'#3c2616')}else{F(x+i*6,y,6,12,c);F(x+i*6,y,6,1,b3C(c,1.14));F(x+i*6+5,y,1,12,'#3c2616')}}},
  earth(F,R,W,H){F(0,0,W,H,'#5c4834');for(let i=0;i<W*H/14;i++)F((R()*W)|0,(R()*H)|0,1+((R()*3)|0),1,['#665240','#52402e','#6e5a46','#4a3a2a'][(R()*4)|0]);for(let i=0;i<W*H/500;i++){const x=(R()*W)|0,y=(R()*H)|0;F(x,y,3,2,'#7a6a56');F(x,y+2,3,1,'#3c2e20')}}};
const rmPaint=(g,k,W,H,R)=>RMFLOORS[k]((x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},R,W,H);
// drawn over the plain ones, for both cameras: wide boards that run the length of the house, or worn flags in the hall
function rmFloor(g){const S=RMSET[cur.id],K=rmKnot(),W=MW*TW,Hh=MH*TH;if(!S&&!K)return;const R=rng(hashStr(cur.id)+3),F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  if(S){const kinds=new Set([S.floor,...(S.zone||[]).map(z=>z[4])]);for(const k of kinds){g.save();g.beginPath();for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]!==1&&map[y][x]!==3&&rmFl(x,y)===k||rmPart(x,y)&&rmFl(x,y)===k)g.rect(x*TW,y*TH,TW,TH);
      for(const[x,y]of S.cut||[]){const q=rmDiag(x,y),n=rmFl(q[1]==='w'?x+1:x-1,y);if(n===k){const X=x*TW,Y=y*TH,A=[X,Y],B=[X+TW,Y],C=[X+TW,Y+TH],D=[X,Y+TH];({nw:[B,C,D],ne:[A,C,D],sw:[A,B,C],se:[A,B,D]})[q].forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.closePath()}}
      g.clip();rmPaint(g,k,W,Hh,R);g.restore()}}
  g.save();g.beginPath();for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]!==1&&map[y][x]!==3||K&&rmPier(x,y))g.rect(x*TW,y*TH,TW,TH);g.clip();
  if(S);else if(cur.id==='cellar#K'){const C=S?['#7a5232','#6e482c','#84593a','#74502f','#684228']:['#5e4630','#54402c','#665038','#5a4630','#4c3a28'];for(let y=0,r=0;y<Hh;y+=5,r++){let x=-((R()*60)|0);while(x<W){const w=46+((R()*58)|0),c=C[(R()*5)|0];F(x,y,w,5,c);F(x,y,w,1,b3C(c,1.16));F(x,y+4,w,1,'#36210f');F(x,y,1,5,'#36210f');F(x+2,y+2,1,1,'#2a1a10');F(x+w-3,y+2,1,1,'#2a1a10');for(let k=0;k<w/14;k++)F(x+4+((R()*(w-14))|0),y+1+((R()*3)|0),4+((R()*9)|0),1,b3C(c,.86));if(R()<.22){const kx=x+8+((R()*(w-16))|0);F(kx,y+1,3,2,b3C(c,.66));F(kx+1,y+1,1,1,'#36210f')}x+=w}}}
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
// the half of a sliced corner that is floor
function rmTri(g,x,y){const q=rmDiag(x,y),X=x*TW,Y=y*TH,A=[X,Y],B=[X+TW,Y],C=[X+TW,Y+TH],D=[X,Y+TH],P={nw:[B,C,D],ne:[A,C,D],sw:[A,B,C],se:[A,B,D]}[q];g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()}
// outside the walls there is nothing: laid over the ground each frame, so the flat camera's picture is left alone
let rmOutC=null;
function rmOut(){if(!rmReady())return;if(!rmOutC||rmOutC.of!==map){const c=document.createElement('canvas');c.width=MW*TW;c.height=MH*TH;const g=c.getContext('2d');g.fillStyle='#07050a';for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]===1&&!rmPier(x,y)&&!(rmHouse()&&rmPart(x,y)))g.fillRect(x*TW,y*TH,TW,TH);
    if(RM.G&&rmHouse()){for(const k of RM.G.out){const x=k%MW,r=k/MW|0,y=RM.G.y1;for(let i=0;i<TH;i+=2){g.fillStyle='rgba(7,5,10,'+Math.min(1,((r-y)*TH+i)/(TH*1.3))+')';g.fillRect(x*TW,r*TH+i,TW,2)}}
      for(const[x,y]of RM.set.cut||[]){g.save();g.globalCompositeOperation='destination-out';rmTri(g,x,y);g.fill();g.restore()}}c.of=map;rmOutC=c}ctx.drawImage(rmOutC,0,0)}
// small things hung on a wall go up it: webs into the corner under the beam, candle brackets to the height of a hand
function rmHang(c){if(!C3.active||!rmReady())return 0;if(c.n==='cobweb'){const tx=Math.floor(c.x/TW),ty=Math.floor((c.y-2)/TH);return RM.set?RM.set.H-24:Math.max(0,rmTall(tx,Math.max(0,map[ty]&&map[ty][tx]===1?ty:ty-1))-16)}return c.img===WP.sconce?34:0}
// the way back out, named above the dark so it can be read
function rmSigns(){if(!C3.active||!rmReady()||combat||THR.cardUntil>performance.now())return;for(const e of exits)if(e.to==='@back'&&seen[e.y][e.x]&&Math.max(Math.abs(P.x-e.x),Math.abs(P.y-e.y))<=3){const X=TX(e.x),Y=FY(e.y)-(cur.id.endsWith('#K')?58:84),tt='▲ '+(e.label||'Climb out');ctx.font='bold 7px monospace';ctx.textAlign='center';trnAt(X,FY(e.y),()=>{ctx.fillStyle='#000';ctx.fillText(tt,X+1,Y+1);ctx.fillStyle='#ffe8a0';ctx.fillText(tt,X,Y)})}}
