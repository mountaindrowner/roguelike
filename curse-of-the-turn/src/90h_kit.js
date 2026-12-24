// ================= THE LIBRARY, part 1: paints and houses made of parts =================
// A house is a recipe, not a model: a few words that name its parts. Any part goes with any other.
//   {w:4,dep:3, base:'stone', wall:'plaster', frame:'timber', roof:'gable', cover:'tile', door:'A', win:'A', chim:'r', add:['porch','sign:bread']}
// Colours are dyes (dye:{tile:'#4a6a9a'}), laid on as it is drawn: a blue roof costs no memory. Two houses of one recipe
// and size share one shape. To use one in a place:  bld:[ktHouse('bakery',x,y,{n:'The Bakery',door:{...}})]
const ktKey=r=>{const o={};for(const k of Object.keys(r).sort())if(k!=='dye'&&k!=='n'&&k!=='like'&&r[k])o[k]=k==='add'?r[k].slice().sort():r[k];if(r.wins===0)o.wins=0;if(r.gwin===0)o.gwin=0;return JSON.stringify(o)};
Object.assign(B3MAT,{k_brick:5,k_cobble:5,k_logs:6,k_turf:7,k_cap:9,k_copper:4,k_hedge:7,k_marble:5,k_rug:8,k_quilt:8,k_books:6,k_gold:1,k_rune:5,k_tomb:5,k_target:7,k_bread:0,k_fish:0,k_veg:0,k_crys:3,
  doorP:6,doorB:6,doorR:6,doorI:6,winR:3,winT:3,winL:3,winZ:6,winQ:5});
for(const k of['k_cap','k_rug','k_quilt'])B3PART.add(k);
const KTSIGN={bread:['..####..','.######.','########','#.#.#.##','########','.######.'],sword:['......##','.....##.','#...##..','.#.##...','..##....','.#.##...'],potion:['...##...','...##...','..#..#..','.#....#.','.######.','..####..'],
  coin:['..####..','.#....#.','#..##..#','#..##..#','.#....#.','..####..'],moon:['..###...','.##.....','##......','##......','.##...#.','..####..'],boot:['.###....','.###....','.###....','.####...','.######.','.######.']};
function ktTextures(){const T=(n,c,r)=>b3Tex(n,c,r),P=b3Paint;
  T('k_brick',P(32,32,101,({F,P:p,R,pick})=>{F(0,0,32,32,'#5e4a40');for(let r=0;r<8;r++)for(let i=-1;i<5;i++){const c=pick(['#a45a40','#96503a','#b0664a','#8c4a36','#a8604c']),x=i*8+(r%2)*4;for(let q=1;q<8;q++)for(let y=1;y<4;y++)p(x+q,r*4+y,b3C(c,y===1?1.12:y===3?.86:1))}}),1);
  T('k_cobble',P(32,32,102,({F,P:p,R,pick})=>{F(0,0,32,32,'#3c3a38');for(let r=0;r<5;r++)for(let i=0;i<5;i++){const cx=i*6.4+(r%2)*3.2+R(),cy=r*6.4+3,c=pick(['#8e8a80','#7c7870','#9c968a','#86806e']);for(let y=-3;y<=2;y++)for(let x=-3;x<=2;x++)if(x*x+y*y<9.5)p(Math.round(cx+x),Math.round(cy+y),b3C(c,1.05-y*.08-x*.03))}}),1);
  T('k_logs',P(64,32,103,({F,P:p,R,pick})=>{for(let r=0;r<4;r++){const c=pick(['#8a5c38','#7e5230','#946440']);[.62,1.12,1.18,1.08,1,.9,.78,.5].forEach((k,y)=>F(0,r*8+y,64,1,b3C(c,k)));for(let i=0;i<9;i++)F((R()*56)|0,r*8+2+((R()*4)|0),4+R()*8,1,b3C(c,.86));if(R()<.8){const x=(R()*60)|0;p(x,r*8+4,'#4a2e1a');p(x+1,r*8+4,'#4a2e1a')}}}),1);
  T('k_turf',P(32,32,104,({F,P:p,R})=>{F(0,0,32,32,'#4c6e34');for(let i=0;i<190;i++){const x=(R()*32)|0,y=(R()*32)|0,c=R()<.5?'#3e5c2a':R()<.6?'#64883e':'#7a9c4a';p(x,y,c);p(x,y+1,c)}for(let i=0;i<7;i++)p((R()*32)|0,(R()*32)|0,R()<.5?'#f0e8d0':'#e8c84a')}),1);
  T('k_cap',P(32,32,105,({g,F,P:p,R})=>{F(0,0,32,32,'#b83a34');for(let i=0;i<90;i++)p((R()*32)|0,(R()*32)|0,R()<.5?'#a42e2c':'#cc4c40');for(const[x,y,r]of[[6,7,3.2],[21,5,2.2],[14,17,2.8],[27,20,3.4],[5,26,2.2],[18,28,1.8]]){g.fillStyle='#d8ccb0';g.beginPath();g.arc(x,y+.6,r,0,6.3);g.fill();g.fillStyle='#f4ecd8';g.beginPath();g.arc(x-.3,y,r-.7,0,6.3);g.fill()}}),1);
  T('k_copper',P(16,16,106,({F,P:p,R})=>{F(0,0,16,16,'#5a9a86');for(let i=0;i<40;i++)p((R()*16)|0,(R()*16)|0,R()<.5?'#4a8672':'#78b49e');for(let x=0;x<16;x+=8){F(x,0,1,16,'#35604f');F(x+1,0,1,16,'#86c2ac')}for(let i=0;i<4;i++)p((R()*16)|0,(R()*16)|0,'#8a5a34')}),1);
  T('k_hedge',P(16,16,107,({F,P:p,R})=>{F(0,0,16,16,'#2e4c26');for(let i=0;i<70;i++){const x=(R()*16)|0,y=(R()*16)|0;p(x,y,R()<.5?'#3e6630':'#527e3c');if(R()<.3)p(x,y-1,'#6e9a4c')}}),1);
  T('k_marble',P(32,32,108,({F,P:p,R})=>{F(0,0,32,32,'#cfccc4');for(let k=0;k<5;k++){let x=(R()*32)|0,y=0;while(y<32){p(x,y,'#b0aca4');if(R()<.5)x+=R()<.5?1:-1;y++}}for(let i=0;i<50;i++)p((R()*32)|0,(R()*32)|0,'#dedbd4')}),1);
  T('k_rug',P(24,16,109,({F,P:p})=>{F(0,0,24,16,'#d8c08a');F(1,0,22,16,'#8a2e38');F(2,1,20,14,'#d8b060');F(3,2,18,12,'#a03a42');for(let x=5;x<20;x+=4)for(let y=4;y<13;y+=4){p(x,y,'#e8cc80');p(x+1,y+1,'#e8cc80');p(x-1,y+1,'#e8cc80');p(x,y+2,'#e8cc80')}}));
  T('k_quilt',P(16,16,110,({F,P:p})=>{const c=['#4a6aa8','#e0d4b8','#3a5690','#c8b890'];for(let y=0;y<4;y++)for(let x=0;x<4;x++){F(x*4,y*4,4,4,c[(x+y*3)%4]);p(x*4,y*4,'#2c3e68')}F(0,0,16,2,'#f0e8d8')}));
  T('k_books',P(24,10,111,({F,pick})=>{F(0,0,24,10,'#2a1a10');let x=0;while(x<23){const w=pick([1,2,2,3]),h=pick([7,8,9]),c=pick(['#8a3030','#30608a','#3a7a48','#a8843a','#6a4a8a','#c8b890']);F(x,10-h,w,h,c);F(x,10-h+2,w,1,b3C(c,1.4));x+=w+(pick([0,0,1]))}}));
  T('k_gold',P(8,8,112,({F,P:p})=>{F(0,0,8,8,'#c89a34');F(0,0,8,1,'#f4d87a');F(1,1,2,2,'#e8c45a');p(5,4,'#8a6420');p(3,6,'#e8c45a');F(0,7,8,1,'#8a6420')}),1);
  T('k_rune',P(16,24,113,({F,P:p,R})=>{F(0,0,16,24,'#77736c');for(let i=0;i<70;i++)p((R()*16)|0,(R()*24)|0,R()<.5?'#68645e':'#87837a');for(const[x,y]of[[7,5],[7,6],[7,7],[7,8],[7,9],[8,5],[9,6],[10,7],[8,8],[7,12],[6,13],[5,14],[8,13],[9,14],[7,14],[7,15],[7,16],[7,17],[6,19],[7,19],[8,19]]){p(x,y,'#8af0ff');p(x+1,y,'#3a8a9a')}}));
  T('k_tomb',P(12,14,114,({F,P:p,R})=>{F(0,0,12,14,'#8c887e');for(let i=0;i<30;i++)p((R()*12)|0,(R()*14)|0,R()<.5?'#7c786e':'#9c988c');F(3,3,6,1,'#4a463e');F(5,2,2,5,'#4a463e');F(3,9,6,1,'#5a564e');F(4,11,4,1,'#5a564e')}));
  T('k_target',P(16,16,115,({g,F})=>{F(0,0,16,16,'#c8a858');for(const[r,c]of[[7.4,'#e4d8b8'],[5.4,'#b8342c'],[3.4,'#e4d8b8'],[1.6,'#b8342c']]){g.fillStyle=c;g.beginPath();g.arc(8,8,r,0,6.3);g.fill()}}));
  T('k_bread',P(8,8,116,({F,P:p})=>{F(0,0,8,8,'#c8843c');F(0,0,8,2,'#e0a458');for(let x=1;x<8;x+=3){p(x,1,'#f4d090');p(x+1,2,'#f4d090')}F(0,7,8,1,'#8a5424')}),1);
  T('k_fish',P(8,8,117,({F,P:p})=>{F(0,0,8,8,'#8aa0b0');F(0,0,8,3,'#5a7486');F(0,6,8,2,'#c8d4d8');for(let x=0;x<8;x+=2)p(x,4,'#a8bcc8')}),1);
  T('k_veg',P(8,8,118,({F,P:p,R})=>{F(0,0,8,8,'#5a8a3a');for(let i=0;i<16;i++)p((R()*8)|0,(R()*8)|0,R()<.5?'#7ab04c':'#a8d070')}),1);
  T('k_crys',P(8,16,119,({F,P:p})=>{F(0,0,8,16,'#4ac0d8');F(0,0,3,16,'#8ae8f4');F(6,0,2,16,'#2a88a8');F(1,1,1,9,'#e4ffff');p(5,11,'#c8f8ff')}));
  const board=(F,x,y,w,h,n,cs)=>{for(let b=0;b<n;b++){const a=x+Math.round(b*w/n),e=x+Math.round((b+1)*w/n),c=cs[b%cs.length];F(a,y,e-a,h,c);F(a,y,1,h,b3C(c,.62));F(a+1,y,1,h,b3C(c,1.12))}},W4=['#8a5a36','#7c4e2e','#92623c','#805232'];
  T('doorP',P(26,46,120,({F,P:p})=>{board(F,0,0,26,46,5,W4);for(const y of[8,34]){F(1,y,24,4,'#6a4226');F(1,y,24,1,'#9a6a42');for(const x of[4,12,21])p(x,y+2,'#2a2624')}F(20,22,3,3,'#2a2624');p(21,22,'#8a8680')}));
  T('doorB',P(44,46,121,({g,F,P:p})=>{board(F,0,0,44,46,8,W4);for(const x of[0,22]){g.strokeStyle='#5e3a22';g.lineWidth=3;g.beginPath();g.moveTo(x+3,4);g.lineTo(x+19,42);g.moveTo(x+19,4);g.lineTo(x+3,42);g.stroke();g.strokeStyle='#a87448';g.lineWidth=1;g.beginPath();g.moveTo(x+3,3);g.lineTo(x+19,41);g.moveTo(x+19,3);g.lineTo(x+3,41);g.stroke();
    F(x,0,22,4,'#6a4226');F(x,42,22,4,'#6a4226');F(x,0,3,46,'#6a4226');F(x+19,0,3,46,'#6a4226');F(x,0,22,1,'#a87448')}F(21,0,2,46,'#1e120a');F(17,22,3,2,'#2a2624');F(24,22,3,2,'#2a2624')}));
  T('doorR',P(34,40,122,({g,F,P:p})=>{g.clearRect(0,0,34,40);const ar=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(17,17,r,0,6.3);g.fill();g.fillRect(17-r,17,r*2,23)};ar(17,'#4a2e1a');ar(16,'#8a5c38');g.save();g.beginPath();g.arc(17,17,13,0,6.3);g.rect(4,17,26,23);g.clip();board(F,4,2,26,38,5,['#4a7a48','#427042','#52844e']);for(const y of[13,30]){F(4,y,26,2,'#2a2624');F(4,y,26,1,'#5a564e')}g.restore();F(16,22,3,3,'#d8ac48');p(16,22,'#ffe890')}));
  T('doorI',P(30,48,123,({F,P:p})=>{board(F,0,0,30,48,5,['#54402e','#4a3828','#5c4632']);for(const y of[3,15,27,39]){F(0,y,30,4,'#3a3840');F(0,y,30,1,'#6e6c78');for(let x=3;x<30;x+=6)p(x,y+2,'#a8a6b0')}F(11,8,8,6,'#120e0c');for(const x of[12,15,18])F(x,8,1,6,'#6e6c78');F(23,22,4,4,'#6e6c78');F(24,23,2,2,'#120e0c')}));
  const pane=(g,F,w,h)=>{F(0,0,w,h,'#e8b04c');F(0,0,w,(h*.45)|0,'#f4c868');F(1,1,(w*.35)|0,(h*.25)|0,'#ffe8b0');F((w*.55)|0,(h*.6)|0,(w*.4)|0,(h*.3)|0,'#c8842e')};
  T('winR',P(16,16,124,({g,F})=>{g.clearRect(0,0,16,16);g.fillStyle='#4a2e1a';g.beginPath();g.arc(8,8,8,0,6.3);g.fill();g.save();g.beginPath();g.arc(8,8,6,0,6.3);g.clip();pane(g,F,16,16);F(7,0,2,16,'#4a2e1a');F(0,7,16,2,'#4a2e1a');g.restore()}));
  T('winT',P(14,28,125,({g,F})=>{g.clearRect(0,0,14,28);const ar=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(7,7,r,0,6.3);g.fill();g.fillRect(7-r,7,r*2,21)};ar(7,'#6a6458');g.save();g.beginPath();g.arc(7,7,5,0,6.3);g.rect(2,7,10,19);g.clip();['#d86a4a','#e8b04c','#5a8ac8','#6ab070'].forEach((c,i)=>{for(let y=0;y<28;y+=4)for(let x=(i%2)*3;x<14;x+=6)if(((x/3|0)+(y/4|0)*3)%4===i)F(x,y,3,4,c)});F(6,0,1,28,'#3a342c');for(let y=6;y<28;y+=7)F(0,y,14,1,'#3a342c');g.restore()}));
  T('winL',P(18,20,126,({g,F,P:p})=>{F(0,0,18,20,'#3a2414');g.save();g.beginPath();g.rect(2,2,14,16);g.clip();g.translate(2,2);pane(g,F,14,16);g.setTransform(1,0,0,1,0,0);for(let i=-20;i<20;i+=5)for(let k=0;k<20;k++){p2(i+k,k);p2(17-i-k,k)}g.restore();function p2(x,y){if(x>1&&x<16&&y>1&&y<18)F(x,y,1,1,'#5a3e22')}F(0,0,18,2,'#54341e')}));
  T('winZ',P(16,20,127,({F,P:p})=>{F(0,0,16,20,'#3a2414');F(2,2,12,16,'#0e0a08');for(const[y,k]of[[3,0],[8,1],[14,0]]){F(0,y+k,8,3,'#8a6440');F(8,y+1-k,8,3,'#7e5a38');p(1,y+k+1,'#2a2624');p(14,y+2-k,'#2a2624')}}));
  T('winQ',P(8,20,128,({F})=>{F(0,0,8,20,'#8a8478');F(0,0,8,1,'#a8a294');F(2,2,4,16,'#0e0a08');F(2,2,1,16,'#2a2622')}));
  for(const k in KTSIGN)T('sg_'+k,P(18,15,129,({F,P:p})=>{F(0,0,18,15,'#2e1c10');F(1,1,16,13,'#8a5a34');F(1,1,16,1,'#b07c48');F(1,13,16,1,'#6a4226');KTSIGN[k].forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')p(5+x,4+y,y<2?'#fff4d0':'#f0d088')}))}));
}

// ---------- roofs the first houses did not need ----------
// one slope, high at the back
function ktShed(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,th=3,sl=rise/(z1-z0),He=H-ov*sl,Hb=H+rise+ov*sl,xa=x0-ov,xb=x1+ov,za=z0-ov,zb=z1+ov,L=b3Len([xa,He,zb],[xa,Hb,za]),E=o.edge||'wood';
  b3Q(M,o.tex,[xa,He,zb],[xb,He,zb],[xb,Hb,za],[xa,Hb,za],xb-xa,L,{k:1.04});b3Q(M,E,[xa,He-th,zb],[xb,He-th,zb],[xb,He,zb],[xa,He,zb],xb-xa,th,{sh:.62});
  for(const x of[xa,xb])b3Q(M,E,[x,He-th,zb],[x,Hb-th,za],[x,Hb,za],[x,He,zb],L,th,{ref:[0,H,(z0+z1)/2]});
  for(const x of[x0,x1])b3Face(M,o.gtex,[[x,H,z1],[x,H,z0],[x,H+rise,z0]],[[0,0],[z1-z0,0],[z1-z0,rise]],z1-z0,rise,{ref:[0,H,(z0+z1)/2]});b3Q(M,o.gtex,[x1,H,z0],[x0,H,z0],[x0,H+rise,z0],[x1,H+rise,z0],x1-x0,rise,{ref:[0,H,z1]});return{He,Hr:Hb,top:z0}}
// a barn's roof: steep below, shallow above, ridge left to right
function ktBarn(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,th=3,zm=(z0+z1)/2,h=(z1-z0)/2,kz=h*.58,kh=H+rise*.64,Hr=H+rise,s=(kh-H)/(h-kz),He=H-ov*s*.5,xa=x0-ov,xb=x1+ov,W=xb-xa,E=o.edge||'wood',ez=h+ov*.5;
  for(const d of[1,-1]){const L1=b3Len([xa,He,zm+d*ez],[xa,kh,zm+d*kz]),L2=b3Len([xa,kh,zm+d*kz],[xa,Hr,zm]);
    b3Q(M,o.tex,[xa,He,zm+d*ez],[xb,He,zm+d*ez],[xb,kh,zm+d*kz],[xa,kh,zm+d*kz],W,L1,{k:d>0?1:.95});b3Q(M,o.tex,[xa,kh,zm+d*kz],[xb,kh,zm+d*kz],[xb,Hr,zm],[xa,Hr,zm],W,L2,{k:1.05});
    b3Q(M,E,[xa,He-th,zm+d*ez],[xb,He-th,zm+d*ez],[xb,He,zm+d*ez],[xa,He,zm+d*ez],W,th,{sh:.62});
    for(const x of[xa,xb]){const ref=[x-Math.sign(x)*20,H,zm];b3Q(M,E,[x,He-th,zm+d*ez],[x,kh-th,zm+d*kz],[x,kh,zm+d*kz],[x,He,zm+d*ez],L1,th,{ref});b3Q(M,E,[x,kh-th,zm+d*kz],[x,Hr-th,zm],[x,Hr,zm],[x,kh,zm+d*kz],L2,th,{ref})}}
  for(const x of[x0,x1]){const pts=[[x,H,zm-h],[x,H,zm+h],[x,kh,zm+kz],[x,Hr,zm],[x,kh,zm-kz]];b3Face(M,o.gtex,pts,pts.map(p=>[p[2]-z0,p[1]-H]),z1-z0,rise,{ref:[0,H,zm]})}return{He,Hr,top:zm}}
// a flat roof behind a parapet; `teeth` for a fort
function ktFlat(M,o){const{x0,x1,z0,z1,H,tex}=o,t=4,h=o.teeth?7:5,a=x0-2,b=x1+2,c=z0-2,d=z1+2;b3Box(M,tex,a-1,b+1,H-5,H-2,c-1,d+1,{});b3Q(M,o.floor||'planks',[a,H,d],[b,H,d],[b,H,c],[a,H,c],b-a,(d-c)*B3.sp,{ol:false});
  for(const[p,q,r,s]of[[a,b,d-t,d],[a,b,c,c+t],[a,a+t,c+t,d-t],[b-t,b,c+t,d-t]])b3Box(M,tex,p,q,H-2,H+h,r,s,{});
  if(o.teeth){const row=(n,L)=>Array.from({length:n},(_,i)=>i*(L-8)/(n-1)),nx=Math.max(2,Math.round((b-a)/17)),nz=Math.max(2,Math.round((d-c)/17));for(const i of row(nx,b-a))for(const z of[d-t,c])b3Box(M,tex,a+i,a+i+8,H+h,H+h+7,z,z+t,{});for(const i of row(nz,d-c).slice(1,-1))for(const x of[a,b-t])b3Box(M,tex,x,x+t,H+h,H+h+7,c+i,c+i+8,{})}
  return{He:H,Hr:H+h+(o.teeth?7:0),top:(z0+z1)/2}}
const KTROOF={
  gable:(M,o)=>b3Gable(M,Object.assign({ridge:o.tex==='tile'?'ridge':null},o)),
  front:(M,o)=>b3GableZ(M,Object.assign({back:1},o)),
  hip:(M,o)=>b3Hip(M,o),
  shed:ktShed,barn:ktBarn,flat:ktFlat,fort:(M,o)=>ktFlat(M,Object.assign({teeth:1},o)),none:(M,o)=>({He:o.H,Hr:o.H,top:o.z1})};
const KTCOVER={tile:{ov:6},slate:{ov:5},shingle:{ov:6},thatch:{ov:6,th:5,edge:'thatch',ek:.7},k_turf:{ov:5,th:5,edge:'k_turf',ek:.7},k_copper:{ov:4},planks:{ov:5},k_cap:{ov:7,th:4},canvas:{ov:3,th:2},p_awn:{ov:3,th:2,edge:'woodL'},p_hay:{ov:6,th:5,edge:'p_hay'}};

// ---------- doors and windows: any of them fits any wall ----------
const KTDOOR={A:{tex:'doorA',w:26,h:46},P:{tex:'doorP',w:26,h:46},B:{tex:'doorB',w:44,h:46},R:{tex:'doorR',w:34,h:40},I:{tex:'doorI',w:30,h:48},G:{tex:'doorG',w:40,h:54},F:{tex:'doorF',w:32,h:46},T:{tex:'flapA',w:24,h:44,bare:1}};
const KTWIN={A:{t:'winA',w:18,h:22,y:20.5},B:{t:'winB',w:12,h:16,y:20.5},R:{t:'winR',w:16,h:16,y:23,bare:1},T:{t:'winT',w:14,h:28,y:15,bare:1},L:{t:'winL',w:18,h:20,y:21},Z:{t:'winZ',w:16,h:20,y:20,dark:1},Q:{t:'winQ',w:8,h:20,y:20,bare:1,dark:1}};
function ktWin(M,face,at,c,h0,k,o){o=o||{};const K=KTWIN[k],{w,h}=K,wd=o.wood||'wood';b3On(M,K.t,face,at,c,h0,w,h);if(!K.dark)(M.wins||(M.wins=[])).push(face==='f'?[c,h0+h*.5,at]:[at,h0+h*.5,c]);
  const bar=(a,b,e,d)=>{const p=c-w/2-e,q=c+w/2+e;if(face==='f')b3Box(M,wd,p,q,a,b,at,at+d,{noBack:true});else b3Box(M,wd,face==='l'?at-d:at,face==='l'?at:at+d,a,b,p,q,{})};
  if(!K.bare){bar(h0-2,h0,2,3);bar(h0+h,h0+h+2.4,1.6,1.8)}
  if(o.shut&&!K.bare)for(const s of[-1,1])b3On(M,'shutA',face,at+(face==='l'?-.4:.4),c+s*(w/2+3.7),h0,7,h,{k:.96});
  if(o.box&&face==='f'&&!K.bare)b3Box(M,'flowA',c-w/2-2,c+w/2+2,h0-8,h0-2,at,at+5,{top:'flowA',noBack:true,k:1.05})}

// ---------- a square house ----------
function ktSquare(M,f){const r=f.r,C=KTCOVER[r.cover]||{ov:5},dx=f.dx,z0=f.z0,z1=f.z1,add={};for(const a of r.add||[]){const[k,v]=a.split(':');add[k]=v||1}
  let x0=f.x0,x1=f.x1;if(add.leanto)x1-=28;if(add.stack)x0+=10;const zm=(z0+z1)/2,W=x1-x0,D=z1-z0,wood=r.wood||'wood';
  // foundation: how high the floor is
  const bh=r.base==='stilts'?15:r.base==='none'?0:r.baseH||7,wall=r.wall,wall2=r.wall2||wall;M.ref=[(x0+x1)/2,32,zm];
  if(r.base==='stilts'){for(let x=x0+3;x<=x1-2;x+=(W-6)/Math.max(1,Math.round(W/34)))for(const z of[z0+3,zm,z1-3])p3Post(M,wood,x,z,4,0,bh-2);b3Box(M,'planks',x0-3,x1+3,bh-3,bh,z0-3,z1+3,{top:'planks'})}
  else if(bh)b3Box(M,r.base,x0-1.5,x1+1.5,0,bh,z0-1.5,z1+1.5,{top:r.base});
  // walls: one storey or more; an upper storey can jut forward
  const n=r.floors||1,jet=n>1&&r.jetty?4:0,H1=n>1?bh+48:0,H=n>1?H1+34*(n-1):r.H||bh+57,zf=z1+jet,xe=jet?1:0;
  if(n>1){b3Walls(M,wall,x0,x1,bh,H1,z0,z1);b3Walls(M,wall2,x0-xe,x1+xe,H1,H,z0,zf);b3Box(M,wood,x0-2,x1+2,H1-1,H1+2,z0-1,zf+1,{noBack:true});if(jet)for(let x=x0+6;x<x1;x+=18)if(Math.abs(x-dx)>20)b3Box(M,wood,x-1.5,x+1.5,H1-5,H1-1,z1,zf+2.5,{noBack:true})}
  else b3Walls(M,wall,x0,x1,bh,H,z0,z1);
  // where the windows go: as many as fit either side of the door, evenly spaced; a sign or lantern keeps its place clear
  const Dr=KTDOOR[r.door||'A'],k=KTWIN[r.win||'A'],L=[],lay=(a,b,kk,max)=>{const w=KTWIN[kk],u=w.w+(r.shut&&!w.bare?15:4),nn=Math.min(max,Math.floor((b-a+8)/(u+8)));if(nn<1)return false;const s=(b-a)/nn;for(let i=0;i<nn;i++)L.push([a+s*(i+.5),kk]);return true};
  if(r.wins!==0)for(const s of[-1,1]){let a=s<0?x0+5:dx+Dr.w/2+6,b=s<0?dx-Dr.w/2-6:x1-5;if(add.sign&&s<0)b-=20;if(add.wheel&&s>0)b=a;const mx=r.wins||3;lay(a,b,r.win||'A',mx)||lay(a,b,r.win==='Q'?'Q':r.win==='Z'?'Z':'B',mx)}
  // the frame
  const top=r.roof==='front'||r.roof==='flat'||r.roof==='fort'?H+2:H;
  if(r.frame==='timber'){b3Frame(M,x0,x1,z0,z1,[0,bh+18,n>1?H1:H],{noFront:1,tex:wood});b3Front(M,x0,x1,z1,bh,dx,L.map(([c,kk])=>[c,KTWIN[kk].w/2+(r.shut?7:0)]),{rail:bh+18,head:bh+45,dw:Dr.w});
    for(const[s,x]of[['l',x0],['r',x1]]){b3Brace(M,s,x,z1-3,bh+1,z1-18,bh+15,2.6);b3Brace(M,s,x,z0+3,bh+1,z0+18,bh+15,2.6)}}
  else if(r.frame==='posts')b3Frame(M,x0,x1,z0,z1,[0,n>1?H1:H],{r:2.6,tex:wood});
  else if(r.frame==='quoins')for(const x of[x0,x1])for(const z of[z1,z0])for(let h=bh,i=0;h<H-6;h+=7,i++)b3Box(M,'stone',x-(x<0?1.2:i%2?6:9),x+(x<0?i%2?6:9:1.2),h,Math.min(h+7,H-4),z-(z===z1?i%2?9:6:1.2),z+(z===z1?1.2:i%2?9:6),{noBack:true});
  else if(r.frame==='logs')for(const x of[x0,x1])for(const z of[z0,z1])for(let h=bh+4;h<H-6;h+=8){p3LogZ(M,'p_bark','p_logE',x+(x<0?2.5:-2.5),h,z-(z===z0?4:-1),z+(z===z1?4.5:1),2.8)}
  if(n>1&&r.frame&&r.frame!=='quoins'){const m=Math.max(2,Math.round((x1-x0)/23));b3Frame(M,x0-xe,x1+xe,z0,zf,[H1,H],{tex:wood,studs:[[H1+3,H-3]],sx:(x1-x0+2*xe)/m,skip:()=>false})}
  // the roof: its eaves are drawn in as far as they must be for the lintel to stay in sight
  const front=r.roof==='front',half=front?W/2:D/2,rise=r.rise||Math.round(half*(r.roof==='barn'?1.05:r.cover==='thatch'||front?.95:.78)),th=C.th||3,sl=r.roof==='shed'?rise/D:rise/half,lim=n>1?H1+14:bh+Dr.h+3;
  let ov=r.ov||C.ov;if(!front)ov=Math.max(2,Math.min(ov,(H-lim-th)/(sl+.5)));
  const R=KTROOF[r.roof||'gable'](M,{x0:x0-xe,x1:x1+xe,z0,z1:zf,H,rise:r.roof==='shed'?r.rise||16:rise,ov,ovz:front?4:undefined,th,tex:r.cover||(r.roof==='flat'||r.roof==='fort'?wall2:'tile'),gtex:r.gtex||wall2,edge:C.edge||wood,ek:C.ek,floor:r.floor});
  if(r.roof==='flat'||r.roof==='fort')0;
  if(front&&rise>=26&&r.gwin!==0){const g=r.gwin||'R';if(add.clock)p3Q(M,'p_clock',[dx0()-8,H+3,zf+.8],[dx0()+8,H+3,zf+.8],[dx0()+8,H+19,zf+.8],[dx0()-8,H+19,zf+.8],{ref:[0,H,zm]});else ktWin(M,'f',zf,dx0(),H+4,g)}
  if(front&&r.crest)p3Q(M,'cr_'+r.crest,[dx0()-13,H+3,zf+1.4],[dx0()+13,H+3,zf+1.4],[dx0()+13,H+29,zf+1.4],[dx0()-13,H+29,zf+1.4],{ref:[0,H,zm],sh:1.35});// a painted sign set in the gable
  function dx0(){return(x0+x1)/2}
  // windows
  for(const[c,kk]of L)ktWin(M,'f',z1,c,bh+KTWIN[kk].y,kk,{shut:r.shut,box:r.box,wood});
  for(const s of['l','r'])if(!(s==='r'&&add.leanto)){const kk=r.win||'A',at=s==='l'?x0:x1,cs=D>70?[z0+D*.28,z1-D*.28]:[zm];if(D>40)for(const c of cs)ktWin(M,s,at,c,bh+KTWIN[kk].y,kk,{shut:r.shut,wood})}
  if(n>1){const m=Math.max(2,Math.round(W/23)),ku=r.win==='T'||r.win==='Q'||r.win==='R'||r.win==='Z'?r.win:'B',st=r.frame&&r.frame!=='quoins'?1:2;for(let q=0;q<n-1;q++){const h=H1+34*q+(KTWIN[ku].h>20?4:7);for(let i=0;i<m;i+=1)if(st===1||m<4||i%2===0||m%2===0&&W<110)ktWin(M,'f',zf,x0-xe+(W+2*xe)*(i+.5)/m,h,ku,{wood});for(const s of['l','r'])ktWin(M,s,s==='l'?x0-xe:x1+xe,zm,h,ku,{wood})}}
  // the door, its steps, and what hangs beside it
  if(r.door!=='none'){const st=r.base==='k_brick'||r.base==='k_cobble'?r.base:'stone',lift=r.base==='stilts'?bh:Math.min(bh,2);
    if(lift>4)for(let i=0;i<3;i++)b3Box(M,'woodL',dx-Dr.w/2-2,dx+Dr.w/2+2,lift*(2-i)/3,lift*(3-i)/3-1,z1+3+i*4,z1+8+i*4,{});
    b3Door(M,z1+(bh?1.5:.4),dx,{tex:Dr.tex,w:Dr.w,h:Dr.h,h0:lift,step:lift>4?'planks':st,wood,sd:lift>4?3:7,face:r.door==='F'?{sh:2}:null});if(r.door==='F')M.fire=[[dx,16,z1+10]]}
  const side=s=>dx+s*(Dr.w/2+9);
  if(add.sign){const sx=dx-Dr.w/2-12;b3Box(M,'p_iron',sx-8,sx+8,bh+42,bh+43.4,z1+8,z1+9.4,{});b3Box(M,'p_iron',sx-.7,sx+.7,bh+42,bh+43.4,z1,z1+9,{});for(const s of[-6,6])b3Box(M,'p_iron',sx+s-.5,sx+s+.5,bh+39,bh+42,z1+8.2,z1+9.2,{});b3Box(M,'woodL',sx-9,sx+9,bh+24,bh+39,z1+7.8,z1+9,{});b3On(M,add.sign===1?'signA':'sg_'+add.sign,'f',z1+9,sx,bh+24,18,15,{k:1.12})}
  if(add.lantern){const lx=side(add.sign?1:-1)-(add.sign?0:0);b3Box(M,wood,lx-1,lx+1,bh+40,bh+42,z1,z1+7,{});b3Box(M,'lantern',lx-2.5,lx+2.5,bh+29,bh+39,z1+3.5,z1+8.5,{top:'p_iron',sh:2});(M.wins||(M.wins=[])).push([lx,bh+33,z1+7])}
  if(add.banner)for(const s of[-1,1])b3On(M,'banner','f',z1,dx+s*(Dr.w/2+13),bh+18,12,32);
  if(add.porch){const pw=Dr.w/2+8,pz=z1+15,pt=bh+Dr.h+5;for(const s of[-1,1]){b3Box(M,'stone',dx+s*pw-3.4,dx+s*pw+3.4,0,5,pz-3.4,pz+3.4,{});p3Post(M,wood,dx+s*pw,pz,4,5,pt);p3Beam(M,wood,[dx+s*(pw-1),pt-9,pz],[dx+s*(pw-9),pt,pz],2)}
    b3Box(M,wood,dx-pw-3,dx+pw+3,pt,pt+3.5,pz-1.6,pz+1.6,{});b3GableZ(M,{x0:dx-pw-3,x1:dx+pw+3,z0:z1-10,z1:pz,H:pt+3.5,rise:15,ov:4,ovz:3,noBackOv:1,tex:r.cover||'tile',gtex:wall2,edge:wood,th:3});b3Box(M,'stone',dx-pw-5,dx+pw+5,0,2,z1,pz+4,{noBack:true})}
  if(add.awning){const wide=add.awning==='wide'?W/2-2:Dr.w/2+12,c=add.awning==='wide'?(x0+x1)/2:dx,y=bh+Math.max(54,Math.min(H-bh-5,Dr.h+11)),a=[c-wide,y-6,z1+15],b=[c+wide,y-6,z1+15],e=[c+wide,y+3,z1],g=[c-wide,y+3,z1];b3Q(M,'p_awn',a,b,e,g,wide*2,b3Len(a,g),{ref:[c,0,zm]});b3Q(M,'p_val',[a[0],y-11,a[2]],[b[0],y-11,b[2]],b,a,wide*2,6,{ref:[c,y,zm]});for(const s of[-1,1])p3Beam(M,'p_iron',[c+s*(wide-1),y-7,z1+14],[c+s*(wide-1),y-16,z1],1)}
  if(add.balcony&&n>1){const a=dx-30,b=dx+30,z=zf+11,h=H1+1;b3Box(M,'planks',a,b,h-3,h,zf,z,{});for(const s of[-1,1])p3Beam(M,wood,[dx+s*26,h-3,z-2],[dx+s*26,h-15,zf],2);for(let i=0;i<=6;i++)p3Post(M,'woodL',a+1.5+i*(b-a-3)/6,z-1.5,1.6,h,h+9);b3Box(M,wood,a,b,h+9,h+11,z-2.6,z-.4,{});for(const x of[a+1.2,b-1.2])b3Box(M,wood,x-1,x+1,h+9,h+11,zf,z,{})}
  if(add.dormer)for(const c of(add.dormer==='2'?[x0+W*.25,x1-W*.25]:[dx])){const dw=14,dh=H+20;b3Walls(M,wall2,c-dw,c+dw,H-3,dh,zm+4,zf);for(const s of[-1,1])b3Box(M,wood,c+s*dw-1.6,c+s*dw+1.6,H-3,dh,zf-2,zf+1.4,{noBack:true});b3GableZ(M,{x0:c-dw,x1:c+dw,z0:zm+4,z1:zf,H:dh,rise:12,ov:3,ovz:4,noBackOv:1,tex:r.cover||'tile',gtex:wall2,edge:wood,th:3});ktWin(M,'f',zf,c,H+1,'B',{wood})}
  // on the roof
  const cz=r.roof==='shed'?z0+10:front?zm:z0+D*.3,cx=s=>s==='l'?x0+18:s==='c'?(x0+x1)/2:x1-18;
  if(r.chim)for(const c of String(r.chim).split('')){const t=r.stack||'stone',cxx=front?(c==='l'?x0+W*.24:x1-W*.24):cx(c);if(t==='pipe'){p3Drum(M,'p_iron',null,cxx,cz,2.4,2.4,H-4,R.Hr+8);p3Drum(M,'p_iron','p_iron',cxx,cz,4,2.8,R.Hr+8,R.Hr+11);M.chim=[cxx,R.Hr+12,cz]}else b3Chimney(M,t,cxx,cz,13,12,H-4,R.Hr+10)}
  if(add.stack){b3Box(M,add.stack===1?'stoneD':add.stack,x0-10,x0+10,0,R.Hr+18,zm-11,zm+11,{top:'soot'});b3Box(M,add.stack===1?'stoneD':add.stack,x0-12,x0+12,R.Hr+15,R.Hr+20,zm-13,zm+13,{top:'soot'});M.chim=[x0,R.Hr+21,zm]}
  const rz=R.top!=null?R.top:front?z1-12:zm,rx=front?(x0+x1)/2:add.bell||add.vane||add.flag?(x0+x1)/2:x0;
  if(add.bell){const b=R.Hr-5,s=8;b3Box(M,wood,rx-s-1,rx+s+1,b-6,b+4,rz-s-1,rz+s+1,{});for(const p of[-1,1])for(const q of[-1,1])p3Post(M,wood,rx+p*(s-1),rz+q*(s-1),2.6,b+4,b+20);p3Drum(M,'k_gold',null,rx,rz,4.4,2.2,b+8,b+15);p3Post(M,'p_iron',rx,rz,1.4,b+15,b+20);b3Hip(M,{x0:rx-s,x1:rx+s,z0:rz-s,z1:rz+s,H:b+20,rise:15,ov:3,tex:r.cover||'slate',edge:wood});p3Post(M,'k_gold',rx,rz,1.2,b+34,b+41);b3Box(M,'k_gold',rx-2.6,rx+2.6,b+37.4,b+38.6,rz-.6,rz+.6,{})}
  if(add.vane){const y=R.Hr;p3Post(M,'p_iron',rx,rz,1.2,y-3,y+15);b3Box(M,'p_iron',rx-6,rx+5,y+9,y+10.2,rz-.5,rz+.5,{});b3Box(M,'p_iron',rx+3,rx+7,y+10,y+14,rz-.5,rz+.5,{});b3Box(M,'p_iron',rx-3,rx+3,y+4,y+5,rz-.5,rz+.5,{})}
  if(add.flag)ktFlag(M,rx,rz,R.Hr-3,26);
  // against the walls
  if(add.leanto){const a=z0+8,b=z1-4,lx=x1+25;for(const z of[a+2,b-2])p3Post(M,wood,lx,z,4,0,34);b3Q(M,r.cover==='tile'?'shingle':r.cover||'shingle',[lx+3,33,a-3],[lx+3,33,b+3],[x1,47,b+3],[x1,47,a-3],b-a+6,30,{ref:[x1,0,zm]});b3Q(M,wood,[lx+3,30,b+3],[x1,44,b+3],[x1,47,b+3],[lx+3,33,b+3],30,3,{ref:[x1,30,zm],sh:.6});
    const w=add.leanto;if(w==='hay')b3Box(M,'p_hay',x1+2,lx-3,0,20,a+4,b-6,{});else if(w==='kegs')for(const[q,h]of[[0,5],[12,5],[6,14]])p3LogZ(M,'p_kegs','woodL',x1+7+q,h,a+4,b-5,5);else b3Box(M,'logs',x1+2,lx-3,0,25,a+3,b-4,{top:'woodL'})}
  // the wheel hangs on the front, turned to the lens, where it can be seen going round
  if(add.wheel){const wx=x1-22,hc=23,Rr=26,w0=z1+3,w1=z1+13;p3LogZ(M,wood,null,wx,hc,z1,w1+3,2.2);for(const q of[-1,1])p3Beam(M,wood,[wx+q*9,0,w1+3],[wx,hc,w1+3],2);b3Box(M,'planks',wx-36,wx-16,hc+27,hc+30,w0,w1,{top:'p_water'});p3Beam(M,wood,[wx-33,0,w0+5],[wx-33,hc+27,w0+5],2);
    M.vx=[[wx-Rr-3,hc,w1],[wx+Rr+3,hc,w1],[wx,hc+Rr+3,w0],[wx,-4,w1]];M.dyn=Dn=>{const a0=-T*.5;for(let i=0;i<8;i++){const a=a0+i*Math.PI/4,b=a+Math.PI/4,Pt=(z,t,q)=>[wx+Math.cos(t)*q,hc+Math.sin(t)*q,z],ref=[wx,hc,w0-20];
      for(const z of[w0,w1])b3Q(Dn,wood,Pt(z,a,Rr-3.4),Pt(z,b,Rr-3.4),Pt(z,b,Rr),Pt(z,a,Rr),19,3.4,{ref});p3Beam(Dn,'woodL',Pt(w1,a,0),Pt(w1,a,Rr),1.8);b3Q(Dn,'planks',Pt(w0,a,Rr-7),Pt(w1,a,Rr-7),Pt(w1,a,Rr+2.5),Pt(w0,a,Rr+2.5),10,9,{ref:[wx,hc,(w0+w1)/2]})}}}
  if(add.buttress)for(const x of[x0,x1])for(const z of[z1-10,zm,z0+10]){const s=x<0?-1:1;b3Box(M,wall,x+(s<0?-6:0),x+(s<0?0:6),0,H*.45,z-4,z+4,{});b3Box(M,wall,x+(s<0?-3:0),x+(s<0?0:3),H*.45,H*.75,z-4,z+4,{})}
  // things from the small library set against the front: ['barrel', how far from the middle (-1 left end, 1 right end)]
  for(const[k,t,v]of r.put||[]){const w=x1-x0;P3KIND[k](M,{x:(x0+x1)/2+t*(w/2-7),z:z1+13,s:t<0?-1:1,v:v||0})}}

// ---------- a round house or tower: eight-sided ----------
function ktRound(M,f){const r=f.r,n=r.floors||1,bh=r.base==='none'?0:r.baseH||6,R0=Math.min(f.x1-f.x0,f.z1-f.z0)/2-(r.cover==='k_cap'?4:1),R1=R0*(r.taper||(n>1?.84:.94)),zc=f.z1-R0,cx=0,H=bh+(n>1?52+36*(n-1):Math.max(r.H||52,KTDOOR[r.door||'P'].h+(r.roof==='cap'?11:2))),add={};for(const a of r.add||[]){const[k,v]=a.split(':');add[k]=v||1}
  const rad=h=>R0-(R0-R1)*Math.max(0,h-bh)/(H-bh),wood=r.wood||'wood';M.ref=[cx,H*.5,zc];
  if(bh){b3Prism(M,r.base,cx,zc,R0+3,R0+2.4,0,bh);b3OctLid(M,r.base,cx,zc,R0+2.4,bh)}b3Prism(M,r.wall,cx,zc,R0,R1,bh,H);
  if(r.frame)for(let i=0;i<8;i++){const a=B3OCT[i],p=b3P(cx,zc,R0+.6,a,bh),q=b3P(cx,zc,R1+.6,a,H),t=[-Math.sin(a)*1.5,Math.cos(a)*1.5];b3Q(M,wood,[p[0]-t[0],bh,p[2]-t[1]],[p[0]+t[0],bh,p[2]+t[1]],[q[0]+t[0],H,q[2]+t[1]],[q[0]-t[0],H,q[2]-t[1]],3,H-bh,{ref:[cx,H/2,zc]})}
  for(let i=1;i<n;i++){const h=bh+16+36*i;b3Prism(M,r.band||'stoneD',cx,zc,rad(h)+1.6,rad(h)+1.4,h,h+3)}
  const Dr=KTDOOR[r.door||'P'],dw=Math.min(Dr.w,R0*B3S8-3),dh=Dr.h,s0=Math.min(bh,2)||0;let zd=zc+rad(bh)*B3C8;b3OnOct(M,Dr.tex,cx,zc,rad,0,bh,dw,dh);if(r.door!=='R'&&!Dr.bare){for(const s of[-1,1])b3OnOct(M,wood,cx,zc,h=>rad(h)+1,0,bh,3,dh+3,{off:s*(dw/2+1)});b3OnOct(M,wood,cx,zc,h=>rad(h)+1.6,0,bh+dh,dw+8,3.5)}
  M.door=[cx,zd,bh,dw,dh];if(bh>3)for(let i=0;i<2;i++)b3Box(M,r.base,-dw/2-3,dw/2+3,0,bh*(2-i)/3,zd,zd+6+i*5,{noBack:true});
  const W=KTWIN[r.win||'B'],ow=(i,h)=>r.wins!==0&&b3OnOct(M,W.t,cx,zc,rad,i,h,W.w,W.h);for(const i of[2,6])ow(i,bh+W.y);if(n===1)for(const i of[1,7])ow(i,bh+W.y);for(let q=1;q<n;q++)for(const i of q%2?[0,3,5]:[1,7,4])ow(i,bh+20+36*q+(W.h>20?-1:3));if(W.dark)M.wins=null;
  let Hr=H;const C=r.cover||'slate',rise=r.rise||R0*(r.roof==='dome'?.8:1.25);
  if(r.roof==='fort'){b3Prism(M,r.wall,cx,zc,R1+1,R1+5,H-6,H);b3OctLid(M,'planks',cx,zc,R1+4,H);for(let i=0;i<8;i++){const a=b3P(cx,zc,R1+4,B3OCT[i],0),b=b3P(cx,zc,R1+4,B3OCT[i+1],0),mid=[(a[0]+b[0])/2,(a[2]+b[2])/2],q=(u,h0,h1)=>{const c=[a[0]+(b[0]-a[0])*u,a[2]+(b[2]-a[2])*u];b3Box(M,r.wall,c[0]-3.2,c[0]+3.2,h0,h1,c[1]-3.2,c[1]+3.2,{})};p3Beam(M,r.wall,[a[0],H+3,a[2]],[b[0],H+3,b[2]],5);q(0,H,H+14);q(.5,H,H+14)}Hr=H+14}
  else if(r.roof==='cap'){const S=[[1.32,H-7],[1.4,H-1],[1.22,H+rise*.34],[.86,H+rise*.62],[.42,H+rise*.8],[.01,H+rise*.86]];b3Prism(M,'k_marble',cx,zc,R1*.9,R1*1.3,H-10,H-7,{sh:.72});for(let i=0;i<5;i++)b3Prism(M,C,cx,zc,R1*S[i][0],Math.max(.01,R1*S[i+1][0]),S[i][1],S[i+1][1],{slope:1,k:1.04});Hr=H+rise*.86}
  else if(r.roof==='dome'){b3Prism(M,wood,cx,zc,R1+2,R1+2,H-3,H);let p=R1+1,h=H;for(let i=1;i<=5;i++){const a=i*Math.PI/10,q=Math.max(.01,(R1+1)*Math.cos(a)),y=H+rise*Math.sin(a);b3Prism(M,C,cx,zc,p,q,h,y,{slope:1});p=q;h=y}Hr=h}
  else{b3Prism(M,wood,cx,zc,R1+2,R1+2,H-3,H,{sh:.62});b3Prism(M,C,cx,zc,R1+6,.01,H-1,H+rise,{slope:1});Hr=H+rise}
  if(r.roof!=='fort'&&r.roof!=='cap'){p3Post(M,wood,cx,zc,1.6,Hr-4,Hr+6);b3Box(M,'k_gold',cx-1.8,cx+1.8,Hr+5,Hr+8.6,zc-1.8,zc+1.8,{})}
  if(r.chim){const x=R1*.55;if(r.roof==='cap'||r.stack==='pipe'){p3Drum(M,'p_iron',null,x,zc-4,2.4,2.4,H,Hr+6);p3Drum(M,'p_iron','p_iron',x,zc-4,4,2.6,Hr+6,Hr+9);M.chim=[x,Hr+10,zc-4]}else b3Chimney(M,r.stack||'stone',x,zc-6,10,10,H,H+rise*.8)}
  if(add.flag)ktFlag(M,cx,zc,Hr-2,30);if(add.lantern){const h=bh+dh+6;b3Box(M,'lantern',-2.5,2.5,h,h+9,zd+2,zd+7,{top:'p_iron',sh:2});b3Box(M,wood,-1,1,h+10,h+12,zd-6,zd+6,{});(M.wins||(M.wins=[])).push([0,h+4,zd+5])}
  if(add.banner)b3On(M,'banner','f',zc+rad(H-20)*B3C8+1.4,cx,H-44,12,32);
  for(const[k,t,v]of r.put||[])P3KIND[k](M,{x:t*R0,z:zc+R0+4,s:t<0?-1:1,v:v||0})}
function ktFlag(M,x,z,h,len){p3Post(M,'wood',x,z,1.6,h,h+len);b3Q(M,'banner',[x+.8,h+len-13,z],[x+17,h+len-12,z+2],[x+17,h+len-2,z+2],[x+.8,h+len-1,z],16,12,{ref:[x,h,z-20],ol:false});b3Box(M,'k_gold',x-1.4,x+1.4,h+len,h+len+2.8,z-1.4,z+1.4,{})}

// ---------- a house with its roof gone: broken walls round an open floor ----------
function ktRuin(M,f){const r=f.r,{x0,x1,z0,z1,dx}=f,R=rng((r.seed||7)*31+Math.round(x1)),t=5,wall=r.wall||'stone',zm=(z0+z1)/2;M.ref=[0,20,zm];b3Box(M,'stoneD',x0-1.5,x1+1.5,0,2.5,z0-1.5,z1+1.5,{top:r.floor||'planks'});
  const run=(a,b,fn,lo,hi)=>{let p=a,h=hi;while(p<b-.5){const w=Math.min(b-p,7+R()*7);h=Math.max(lo,Math.min(hi,h+(R()-.52)*22));fn(p,p+w,h);p+=w}};
  run(x0,x1,(a,b,h)=>b3Box(M,wall,a,b,0,h,z0,z0+t,{}),20,58);run(z0+t,z1-t,(a,b,h)=>b3Box(M,wall,x0,x0+t,0,h,a,b,{}),10,50);run(z0+t,z1-t,(a,b,h)=>b3Box(M,wall,x1-t,x1,0,h,a,b,{}),8,40);
  run(x0,dx-15,(a,b,h)=>b3Box(M,wall,a,b,0,h,z1-t,z1,{}),7,30);run(dx+15,x1,(a,b,h)=>b3Box(M,wall,a,b,0,h,z1-t,z1,{}),7,24);
  for(const s of[-1,1])b3Box(M,'wood',dx+s*15-2,dx+s*15+2,0,s<0?46:30,z1-t-.5,z1+.5,{});p3Beam(M,'wood',[x0+8,2,zm+10],[x0+34,44,z0+4],3.4);p3Beam(M,'wood',[x1-10,3,zm+16],[x1-42,5,zm-4],3.4);
  for(let i=0;i<6;i++){const x=x0+12+R()*(x1-x0-24),z=z0+12+R()*(z1-z0-22),s=2.5+R()*3;b3Box(M,wall,x-s,x+s,2.5,2.5+s*1.2,z-s,z+s,{})}M.door=[dx,z1,2.5,26,40]}
B3KIND.kit=(M,f)=>(f.r.body==='round'?ktRound:f.r.body==='ruin'?ktRuin:ktSquare)(M,f);

// ---------- the houses: each is one line; copy one, change a word, and it is another house ----------
const KTHOUSE={
  cottage:{n:'Cottage',w:4,dep:3,base:'stone',wall:'plaster',frame:'timber',roof:'gable',cover:'tile',door:'A',win:'A',shut:1,box:1,chim:'r'},
  farmhouse:{n:'Farmhouse',w:6,dep:3,base:'stone',wall:'boardW',frame:'posts',roof:'gable',cover:'shingle',door:'A',win:'A',shut:1,chim:'l',add:['porch'],dye:{doorA:'#3a6a9a',shutA:'#3a6a9a'}},
  loghouse:{n:'Log house',w:5,dep:3,base:'k_cobble',wall:'k_logs',frame:'logs',roof:'gable',cover:'k_turf',door:'P',win:'B',chim:'r',stack:'k_cobble'},
  hut:{n:'Mud hut',w:3,dep:3,base:'stone',wall:'wattle',frame:'posts',roof:'hip',cover:'thatch',door:'P',win:'B'},
  shack:{n:'Shack',w:3,dep:2,base:'none',wall:'planks',frame:'posts',roof:'shed',cover:'shingle',door:'P',win:'Z',chim:'r',stack:'pipe',H:58},
  outhouse:{n:'Outhouse',w:2,dep:2,base:'none',wall:'planks',frame:'posts',roof:'shed',cover:'shingle',door:'P',wins:0,H:54},
  barn:{n:'Barn',w:6,dep:4,base:'stone',wall:'planks',frame:'posts',roof:'barn',cover:'shingle',door:'B',win:'B',add:['vane'],dye:{planks:'#a8483a'}},
  stable:{n:'Stable',w:6,dep:3,base:'none',wall:'planks',frame:'timber',roof:'gable',cover:'thatch',door:'B',win:'B',add:['leanto:hay']},
  granary:{n:'Granary',w:3,dep:3,base:'stilts',wall:'planks',frame:'posts',roof:'hip',cover:'thatch',door:'P',wins:0},
  boathouse:{n:'Boathouse',w:5,dep:3,base:'stilts',wall:'boardW',frame:'posts',roof:'gable',cover:'slate',door:'P',win:'R',add:['lantern'],dye:{boardW:'#8ab0b8'}},
  bakery:{n:'Bakery',w:5,dep:3,base:'stone',wall:'k_brick',frame:'quoins',roof:'gable',cover:'tile',door:'A',win:'L',chim:'r',stack:'k_brick',add:['sign:bread','awning'],dye:{p_awn:'#d89a3a',p_val:'#d89a3a'}},
  shop:{n:'Shop',w:4,dep:3,base:'stone',wall:'boardW',wall2:'plaster',floors:2,jetty:1,frame:'posts',roof:'gable',cover:'slate',door:'A',win:'L',add:['sign:coin'],dye:{doorA:'#7a3a6a',slate:'#5a6a92'}},
  apothecary:{n:'Apothecary',w:4,dep:3,base:'k_cobble',wall:'plaster',frame:'timber',roof:'front',cover:'k_copper',door:'R',win:'R',chim:'r',stack:'pipe',add:['sign:potion','lantern'],dye:{plaster:'#b8c8a0'}},
  tavern:{n:'Tavern',w:7,dep:3,base:'stone',wall:'stone',wall2:'plaster',floors:2,jetty:1,frame:'timber',roof:'gable',cover:'tile',door:'A',win:'A',chim:'lr',add:['sign','lantern'],put:[['barrel',.95],['barrel',.72]]},
  townhouse:{n:'Town house',w:3,dep:3,base:'stone',wall:'k_brick',wall2:'plaster',floors:2,frame:'timber',roof:'front',cover:'slate',door:'A',win:'A',chim:'r'},
  tallhouse:{n:'Tall house',w:3,dep:3,base:'stone',wall:'plaster',floors:3,frame:'timber',roof:'front',cover:'tile',door:'A',win:'A',dye:{plaster:'#d8a878'}},
  manor:{n:'Manor',w:9,dep:4,base:'stone',baseH:9,wall:'stone',wall2:'plaster',floors:2,frame:'quoins',roof:'hip',cover:'slate',door:'G',win:'L',chim:'lr',add:['porch'],dye:{slate:'#4a5a78'}},
  chapel:{n:'Chapel',w:4,dep:5,base:'stoneD',wall:'stone',frame:'none',roof:'front',cover:'slate',rise:46,door:'G',win:'T',add:['bell','buttress']},
  school:{n:'School',w:6,dep:3,base:'k_brick',wall:'k_brick',frame:'quoins',roof:'gable',cover:'slate',door:'A',win:'L',add:['bell'],dye:{doorA:'#8a3030'}},
  watermill:{n:'Watermill',w:6,dep:3,base:'stone',baseH:12,wall:'stone',frame:'none',roof:'gable',cover:'shingle',door:'P',win:'B',chim:'l',add:['wheel']},
  forge:{n:'Forge',w:5,dep:3,base:'none',wall:'stoneD',frame:'none',roof:'gable',cover:'slate',door:'F',win:'Q',add:['stack','sign:sword']},
  warehouse:{n:'Warehouse',w:7,dep:4,base:'stoneD',wall:'k_brick',frame:'none',roof:'front',cover:'slate',rise:44,door:'B',win:'Q',gwin:'Z',put:[['crate',-.8],['crate',.8]]},
  guardhouse:{n:'Guard house',w:4,dep:3,base:'stoneD',wall:'stone',frame:'none',roof:'fort',cover:null,door:'I',win:'Q',add:['banner','flag']},
  gatehouse:{n:'Fort',w:8,dep:4,base:'stoneD',baseH:9,wall:'stoneD',wall2:'stone',floors:2,frame:'none',roof:'fort',cover:null,door:'G',win:'Q',add:['banner','flag']},
  watchtower:{n:'Round tower',w:3,dep:3,body:'round',base:'stoneD',wall:'stone',floors:3,roof:'fort',door:'I',win:'Q',add:['flag']},
  wizard:{n:'Wizard\'s tower',w:3,dep:3,body:'round',base:'stoneD',wall:'stone',floors:3,roof:'cone',cover:'slate',rise:52,door:'P',win:'R',add:['lantern'],dye:{slate:'#6a4a9a'}},
  observatory:{n:'Observatory',w:4,dep:4,body:'round',base:'stone',wall:'boardW',frame:1,floors:2,roof:'dome',cover:'k_copper',door:'A',win:'T'},
  roundhouse:{n:'Roundhouse',w:4,dep:4,body:'round',base:'k_cobble',wall:'wattle',frame:1,roof:'cone',cover:'thatch',door:'P',win:'B',chim:'r'},
  caphouse:{n:'Mushroom house',w:4,dep:4,body:'round',base:'none',wall:'k_marble',roof:'cap',cover:'k_cap',door:'R',win:'R',chim:'r',H:50,dye:{k_marble:'#e4d8bc'}},
  pavilion:{n:'Pavilion',w:4,dep:4,body:'round',base:'none',wall:'p_awn',roof:'cone',cover:'p_awn',taper:1,H:46,door:'T',wins:0,like:'tentg',add:['flag'],tent:1},
  ruin:{n:'Ruined house',w:5,dep:4,body:'ruin',wall:'stone'},
  ruin2:{n:'Burnt cottage',w:4,dep:3,body:'ruin',wall:'plaster',seed:3,dye:{plaster:'#8a7a68',wood:'#4a4440'}}};
// a library house for a place's `bld` list; o changes any part (o.r) and gives it a name and a door
function ktHouse(k,x,y,o){o=o||{};const b=KTHOUSE[k],r=Object.assign({},b,o.r||{});if(o.r&&o.r.dye)r.dye=Object.assign({},b.dye||{},o.r.dye);const e=Object.assign({s:r.like||'cottage',m3:'kit',r,x,y,w:r.w,dep:r.dep,n:r.n},o);e.r=r;return e}
