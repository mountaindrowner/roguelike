// ================= C08.2 Hollowhearth: a city hung from the roof of a cavern =================
// Everything he walks on is iron and plank on chains, with a lake a long way under it. Above the old flood line it is laundry; below
// it a warm drizzle falls out of the city. The floors have real height (90bb_rise.js) and there is nothing under them but air.
// The ways in, behind the wall: the hot-pipe kitchen (west), or the lower lift and the ledge under the vent bells (east).
// flags.hh: he has been here · flags.hhT: the clock when he first came · flags.avmap: he has read the public map
const HHW=44,HHH=32,HH0=232,HHWl=214,HHE=196;
// how high: the square, a kitchen landing a little under it, a lift landing well under it, and a stair going up out of sight
const hhRise=(x,y)=>x>=26.5&&x<=29.5&&y<13?HH0+Math.min(10,13-y)*10:x<=10?HHWl:x<14?HHWl+(HH0-HHWl)*(x-10)/4:x<=29.5?HH0:x<34?HH0+(HHE-HH0)*(x-29.5)/4.5:HHE;
const hhOn=()=>avOn('hhearth');
// ---------- paint ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 // plank deck between iron: grey, wet in the seams
 b3Tex('hh_deck',B(64,64,1201,({F,P,R})=>{for(let r=0;r<8;r++){const c=b3C(['#6e5a48','#64503f','#786250','#5c4a3c'][(R()*4)|0],.94+R()*.14);F(0,r*8,64,8,c);F(0,r*8,64,1,b3C(c,1.24));F(0,r*8+7,64,1,'#1e1a1a');for(let i=0;i<10;i++)F((R()*58)|0,r*8+1+((R()*6)|0),3+R()*7,1,b3C(c,.84+R()*.26));const s=(R()*60)|0;F(s,r*8,1,7,'#2a2424');P(s+2,r*8+2,'#8a7c6c');P(s+2,r*8+5,'#8a7c6c')}}),1);
 // riveted plate, sea-green gone to rust at the seams
 b3Tex('hh_plate',B(64,64,1202,({F,P,R})=>{F(0,0,64,64,'#43575a');for(let y=0;y<64;y+=32)for(let x=0;x<64;x+=32){const c=b3C(['#465c5e','#3e5254','#4c6264'][(R()*3)|0],.96+R()*.1);F(x,y,32,32,c);F(x,y,32,1,b3C(c,1.3));F(x,y+31,32,1,b3C(c,.56));F(x,y,1,32,b3C(c,1.14));F(x+31,y,1,32,b3C(c,.62));for(let i=0;i<5;i++){P(x+4+i*6,y+3,b3C(c,1.5));P(x+4+i*6,y+4,b3C(c,.6));P(x+4+i*6,y+28,b3C(c,1.4))}for(let i=0;i<7;i++){const a=x+((R()*30)|0),h=3+R()*12;for(let k=0;k<h;k++)if(R()<.8)P(a,y+1+k,R()<.5?'#6e4c38':'#5a4438')}}}),1);
 // boards, once painted: ox-blood, and a dull ochre
 for(const[n,s,C]of[['hh_red',1203,['#6e3e36','#643832','#784840']],['hh_ochre',1204,['#8a6c42','#7e623c','#94764a']]])b3Tex(n,B(64,32,s,({F,P,R})=>{for(let x=0;x<8;x++){const c=C[(R()*3)|0];F(x*8,0,8,32,c);F(x*8,0,1,32,b3C(c,1.2));F(x*8+7,0,1,32,b3C(c,.5));for(let i=0;i<9;i++)P(x*8+1+((R()*6)|0),(R()*32)|0,b3C(c,.74+R()*.5));if(R()<.4)F(x*8+1,(R()*24)|0,6,2+R()*5,b3C('#7a7068',.8+R()*.2))}}),1);
 // slates, dripping
 b3Tex('hh_slate',B(64,32,1205,({F,P,R})=>{F(0,0,64,32,'#20262e');for(let r=0;r<4;r++)for(let i=-1;i<8;i++){const c=b3C(['#3c4a56','#354250','#44525c','#3a4450'][(R()*4)|0],.92+R()*.18),x=i*8+(r%2)*4;F(x,r*8,7,7,c);F(x,r*8,7,1,b3C(c,1.34));F(x,r*8+6,7,1,b3C(c,.66));if(R()<.12)F(x+1,r*8+2,3,2,'#5c6e62')}}),1);
 // chain: links end-on and side-on
 b3Tex('hh_link',B(4,16,1206,({F})=>{F(0,0,4,16,'#14131a');for(const y of[0,8]){F(0,y,4,5,'#6c6a70');F(1,y+1,2,3,'#1c1a20');F(0,y,4,1,'#9a98a0');F(1,y+5,2,3,'#54525a');F(1,y+5,1,3,'#84828a')}}),1);
 [['#b8b0a0','#d0c8b8'],['#8e5e5a','#aa7670'],['#5e7488','#7a90a2'],['#a08a54','#b89f68']].forEach(([c,h],k)=>b3Tex('hh_cl'+k,B(16,16,1210+k,({F,P,R})=>{F(0,0,16,16,c);F(0,0,16,1,h);for(let x=2;x<16;x+=4+((R()*3)|0)){F(x,1,1,15,b3C(c,.8));F(x+1,1,1,15,h)}F(0,14,16,2,b3C(c,.84));if(k===1)F(0,10,16,1,'#c8b8a8');if(k===2)for(let i=0;i<6;i++)P(2+((R()*12)|0),2+((R()*10)|0),'#c0ccd4')})));
 b3Tex('hh_stat',B(80,14,1220,({F,g})=>{F(0,0,80,14,'#a8864a');F(1,1,78,12,'#1e2a2c');g.fillStyle='#e6cf98';g.font='bold 7px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PUBLIC AIR STATION',40,7.6,74)}));
 b3Tex('hh_kit',B(48,14,1221,({F,g})=>{F(0,0,48,14,'#5a3a24');F(1,1,46,12,'#c8a868');g.fillStyle='#3a2014';g.font='bold 8px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('KITCHEN',24,7.6)}));
 b3Tex('hh_liftS',B(48,14,1222,({F,g})=>{F(0,0,48,14,'#8a7038');F(1,1,46,12,'#e0d4b4');g.fillStyle='#7a2c20';g.font='bold 6.6px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('LOWER LIFT',24,7.4,42)}))}}
Object.assign(B3MAT,{hh_plate:1,hh_red:6,hh_ochre:6,hh_slate:4,hh_deck:6});

// ---------- how it is all put together ----------
// a window in any face of a house. f: s n e w. lit: 0 dark, 1 warm
function hhWin(M,f,x,h,z,lit,w,k){w=w||11;k=k||14;const ns=f==='s'||f==='n',d=f==='s'||f==='e'?1:-1,T=lit?'av_win':'av_wind',o={ol:false,sh:lit?1.9:.9};
 if(ns){kbx(M,'p_iron',x,z+d*.6,w+4,1.6,h-2,h);kbx(M,'p_iron',x,z+d*.9,w+4,2.2,h+k,h+k+2);b3Q(M,T,[x-w/2,h,z+d*.8],[x+w/2,h,z+d*.8],[x+w/2,h+k,z+d*.8],[x-w/2,h+k,z+d*.8],16,20,Object.assign(o,{ref:[x,h,z-d*20]}));if(lit&&d>0)kglow(M,x,h+k/2,z+3)}
 else{kbx(M,'p_iron',x+d*.6,z,1.6,w+4,h-2,h);kbx(M,'p_iron',x+d*.9,z,2.2,w+4,h+k,h+k+2);b3Q(M,T,[x+d*.8,h,z-w/2],[x+d*.8,h,z+w/2],[x+d*.8,h+k,z+w/2],[x+d*.8,h+k,z-w/2],16,20,Object.assign(o,{ref:[x-d*20,h,z]}))}}
const hhChain=(M,x,z,h0,h1,w)=>p3Beam(M,'hh_link',[x,h0,z],[x,h1,z],w||2.6);
// a gable roof, its ridge along x (or along z), slates on both sides and boards in the ends
function hhRoof(M,x,z,w,d,h,r,ax,t,sh){const W=w/2+5,D=d/2+5,T=t||'hh_slate',o={sh:sh||1};if(ax){for(const s of[-1,1]){b3Q(M,T,s<0?[x-W,h,z-D]:[x+W,h,z+D],s<0?[x-W,h,z+D]:[x+W,h,z-D],[x,h+r,s<0?z+D:z-D],[x,h+r,s<0?z-D:z+D],D*2,Math.hypot(W,r),Object.assign({ref:[x,h-30,z]},o))}
   for(const s of[-1,1])b3Q(M,'hh_ochre',[x-w/2,h,z+s*d/2],[x+w/2,h,z+s*d/2],[x+.5,h+r-3,z+s*d/2],[x-.5,h+r-3,z+s*d/2],w,r,Object.assign({ref:[x,h,z]},o));kbx(M,'p_iron',x,z,3,D*2+2,h+r-1,h+r+1.6)}
 else{for(const s of[-1,1])b3Q(M,T,s>0?[x-W,h,z+D]:[x+W,h,z-D],s>0?[x+W,h,z+D]:[x-W,h,z-D],s>0?[x+W,h+r,z]:[x-W,h+r,z],s>0?[x-W,h+r,z]:[x+W,h+r,z],W*2,Math.hypot(D,r),Object.assign({ref:[x,h-30,z]},o));
   for(const s of[-1,1])b3Q(M,'hh_ochre',[x+s*w/2,h,z-d/2],[x+s*w/2,h,z+d/2],[x+s*w/2,h+r-3,z+.5],[x+s*w/2,h+r-3,z-.5],d,r,Object.assign({ref:[x,h,z]},o));kbx(M,'p_iron',x,z,W*2+2,3,h+r-1,h+r+1.6)}}
// a house on four chains: x,z its middle. Under the floor, a keel of beams, a pipe, and a drip. q: {w,d,h0,h,wall,roof,ax,seed,up,sh,no}
function hhHouse(M,x,z,q){const R=rng(q.seed||7),{w,d,h0}=q,H=q.h,sh=q.sh||1,h1=h0+H,o={sh},rise=q.r||w*.28+6;b3Box(M,'p_iron',x-w/2-4,x+w/2+4,h0-4,h0,z-d/2-4,z+d/2+4,{sh});b3Box(M,q.wall,x-w/2,x+w/2,h0,h1,z-d/2,z+d/2,o);
 for(const a of[-.28,.28])kbx(M,'wood',x+w*a,z,4,d-2,h0-11,h0-4,o);kbx(M,'wood',x,z,w*.7,4,h0-17,h0-11,o);for(const s of[-1,1])for(const t of[-1,1])kbx(M,'p_iron',x+s*w/2,z+t*d/2,3,3,h0,h1,o);
 hhRoof(M,x,z,w,d,h1,rise,q.ax,q.roof,sh);const n=Math.max(1,Math.floor(w/26)),m=Math.max(1,Math.floor(d/26)),rows=Math.max(1,Math.floor(H/27));
 for(let r=0;r<rows;r++){const h=h0+8+r*25;for(let i=0;i<n;i++){const a=x-w/2+w*(i+.5)/n;if(!(q.no&&q.no(a-x,r)))hhWin(M,'s',a,h,z+d/2,R()<.72?1:0);hhWin(M,'n',a,h,z-d/2,R()<.6?1:0)}for(let i=0;i<m;i++){const b=z-d/2+d*(i+.5)/m;hhWin(M,'e',x+w/2,h,b,R()<.6?1:0);hhWin(M,'w',x-w/2,h,b,R()<.6?1:0)}}
 const cx=q.ax?0:w/2-4,cz=q.ax?d/2-4:0;for(const s of[-1,1])hhChain(M,x+s*cx,z+s*cz,h1+rise-2,q.up||h1+rise+190);
 if(q.pipe!==0){const px=x+w*.36;kbx(M,'c6_cop',px,z+d/2+3,4,4,h0-30,h1+6);kbx(M,'c6_cop',px,z+d/2+1,6,6,h0+H*.5,h0+H*.5+3)}}
// a deck: planks on girders, an edge of iron, a rail with a gap where L says, hung at its corners
function hhDeck(M,x0,x1,z0,z1,h,o){o=o||{};b3Box(M,'p_iron',x0,x1,h-9,h-3,z0,z1,{top:false});b3Box(M,'hh_plate',x0-1,x1+1,h-3,h,z0-1,z1+1,{top:'hh_deck'});for(let z=z0+16;z<z1;z+=44)kbx(M,'wood',(x0+x1)/2,z,x1-x0-6,5,h-18,h-9,{sh:.8});
 for(const z of[z0+3,z1-3])b3Box(M,'p_iron',x0,x1,h-22,h-18,z-2,z+2,{sh:.8});for(let x=x0+12;x<x1-20;x+=48)for(const z of[z0+3,z1-3])p3Beam(M,'p_iron',[x,h-20,z],[x+24,h-5,z],2.4)}
const hhRail=(M,x0,z0,x1,z1,h)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/24));for(let i=0;i<=n;i++)kbx(M,'p_iron',x0+(x1-x0)*i/n,z0+(z1-z0)*i/n,2,2,h,h+17);for(const k of[16,9])p3Beam(M,k>9?'woodL':'p_iron',[x0,h+k,z0],[x1,h+k,z1],k>9?2.2:1.2)};
// a washing line, sagging, with what is on it
function hhLine(M,a,b,seed,dense){const R=rng(seed),N=10,at=k=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-Math.sin(k*3.1416)*9,a[2]+(b[2]-a[2])*k];for(let i=0;i<N;i++)p3Beam(M,'p_rope',at(i/N),at((i+1)/N),.9);
 const L=Math.hypot(b[0]-a[0],b[2]-a[2]);let s=8;while(s<L-14){const w=8+R()*9,h=9+R()*13,k0=s/L,k1=(s+w)/L,p=at(k0),q=at(k1),t='hh_cl'+((R()*4)|0),dz=(R()-.5)*3;if(R()<(dense||.82))for(const f of[-1,1])b3Q(M,t,[p[0],p[1]-h,p[2]+dz],[q[0],q[1]-h-(R()<.3?2:0),q[2]+dz],q,p,w,h,{ref:[p[0]-(b[2]-a[2])*f/L*30,p[1],p[2]-(b[0]-a[0])*f/L*30],ol:false});s+=w+2+R()*7}}
ktMore({
 // every floor, what holds it up, and the houses that hang below them and behind
 hhcity:{n:'Hollowhearth',g:'The mountain',big:1,flat:1,vs:2,f(M,{x,z,v}){const X=t=>x+(t-(v?22:22))*24,Z=r=>z+24*(r-17)+2;M.ref=[x,100,z-600];
  if(!v){// far houses first: small lights on the other side of the cavern, and the ones hanging low
   for(const[a,r,w,d,h0,h,k,ax]of[[1,1,70,50,120,54,0,0],[5.6,-1,60,46,190,58,1,1],[11,2,74,50,70,58,2,0],[16.4,0,60,60,150,80,1,1],[24,1,66,50,40,56,0,0],[31.6,-1,64,48,170,60,2,0],[35.6,3,60,50,84,58,1,1],[41,0,80,56,140,84,0,0],[43,7,60,50,40,56,2,1]])hhHouse(M,X(a),Z(r),{w,d,h0,h,wall:['hh_red','hh_plate','hh_ochre'][k],ax,seed:a*7|0,sh:.62,up:h0+h+240});
   hhLine(M,[X(12.6),150,Z(2.6)],[X(23),110,Z(1.6)],61);hhLine(M,[X(32.6),240,Z(0)],[X(40),236,Z(1)],62);hhLine(M,[X(2.4),182,Z(1.6)],[X(9.6),140,Z(2.4)],63);return}
  // hanging low in front, under the bridges, down into the drizzle
  for(const[a,r,w,d,h0,h,k,ax,s]of[[12.2,24.6,76,56,96,58,0,0,.86],[7,28.6,64,60,44,58,1,1,.7],[1.4,25.6,60,54,110,56,2,0,.78],[27.4,28,84,60,70,84,2,0,.8],[33.4,24.6,66,56,60,56,0,1,.84],[40.4,28.6,74,60,30,60,1,0,.7],[31.6,14.2,50,44,70,54,1,0,.74],[12.4,13.6,46,44,90,54,2,1,.74],[43.6,17,56,60,90,56,0,1,.76]])hhHouse(M,X(a),Z(r),{w,d,h0,h,wall:['hh_red','hh_plate','hh_ochre'][k],ax,seed:a*9|0,sh:s,up:h0+h+22+(r>22?16:60)});
  // stubs of the old lower streets
  hhLine(M,[X(13.8),150,Z(24.6)],[X(17.8),HH0-20,Z(25)],71);hhLine(M,[X(22.4),HH0-26,Z(26)],[X(25.6),164,Z(27.6)],72);hhLine(M,[X(3),170,Z(25.4)],[X(10.4),158,Z(24.8)],73);hhLine(M,[X(29.4),148,Z(27.6)],[X(32),122,Z(25)],74);
  // the square, the two landings, the bridge from the Stair
  hhDeck(M,X(14),X(30),Z(8),Z(25),HH0);hhDeck(M,X(1),X(10),Z(8),Z(23),HHWl);hhDeck(M,X(34),X(43),Z(12),Z(24),HHE);hhDeck(M,X(18),X(22),Z(25),Z(33),HH0);
  // the sloping bridges: a board to a step
  const br=(a,b,r0,r1)=>{const n=Math.round((b-a)*3);for(let i=0;i<n;i++){const t=a+(b-a)*(i+.5)/n,h=hhRise(t-.5,19);kbx(M,'hh_deck',X(t),(Z(r0)+Z(r1))/2,24*(b-a)/n+.6,Z(r1)-Z(r0),h-4,h)}for(const r of[r0,r1]){const zz=Z(r)+(r===r0?2:-2);p3Beam(M,'p_iron',[X(a),hhRise(a-.5,19)-6,zz],[X(b),hhRise(b-.5,19)-6,zz],5);p3Beam(M,'p_rope',[X(a),hhRise(a-.5,19)+16,zz],[X(b),hhRise(b-.5,19)+16,zz],1.6);for(let i=0;i<=4;i++){const t=a+(b-a)*i/4,h=hhRise(t-.5,19);kbx(M,'p_iron',X(t),zz,2,2,h-4,h+17)}}};br(10,14,18,21);br(30,34,18,21);
  // the stair to the high level
  for(let r=12;r>=2;r--)for(let k=1;k>=0;k--){const h=hhRise(28,r)-(k?5:0);b3Box(M,'p_iron',X(26.9),X(29.9),h-5,h,Z(r)+k*12,Z(r)+k*12+12.6,{top:'hh_deck'})}for(const a of[26.9,29.9]){p3Beam(M,'p_iron',[X(a),HH0-8,Z(13)],[X(a),HH0+94,Z(2.4)],5);p3Beam(M,'woodL',[X(a),HH0+18,Z(13)],[X(a),HH0+120,Z(2.4)],2.4);for(let i=0;i<=5;i++){const r=13-i*2;kbx(M,'p_iron',X(a),Z(r),2,2,hhRise(28,r)-4,hhRise(28,r)+19)}}
  // rails, all the way round, but not where people walk
  const q=HH0;hhRail(M,X(14)+3,Z(21.2),X(14)+3,Z(25)-3,q);hhRail(M,X(14)+3,Z(25)-3,X(18),Z(25)-3,q);hhRail(M,X(22),Z(25)-3,X(30)-3,Z(25)-3,q);hhRail(M,X(30)-3,Z(25)-3,X(30)-3,Z(21.2),q);hhRail(M,X(30)-3,Z(17.8),X(30)-3,Z(13),q);hhRail(M,X(14)+3,Z(17.8),X(14)+3,Z(13.6),q);
  hhRail(M,X(18)+3,Z(25),X(18)+3,Z(33),q);hhRail(M,X(22)-3,Z(25),X(22)-3,Z(33),q);
  hhRail(M,X(1)+3,Z(13),X(1)+3,Z(23)-3,HHWl);hhRail(M,X(1)+3,Z(23)-3,X(10)-3,Z(23)-3,HHWl);hhRail(M,X(10)-3,Z(23)-3,X(10)-3,Z(21.2),HHWl);hhRail(M,X(10)-3,Z(17.8),X(10)-3,Z(13),HHWl);
  hhRail(M,X(34)+3,Z(21.2),X(34)+3,Z(24)-3,HHE);hhRail(M,X(34)+3,Z(24)-3,X(43)-3,Z(24)-3,HHE);hhRail(M,X(43)-3,Z(24)-3,X(43)-3,Z(13),HHE);hhRail(M,X(34)+3,Z(17.8),X(34)+3,Z(13),HHE);
  // hung from the roof
  for(const[a,r,h]of[[14.2,24.8,HH0],[29.8,24.8,HH0],[14.2,13.4,HH0],[1.2,22.8,HHWl],[9.8,22.8,HHWl],[34.2,23.8,HHE],[42.8,23.8,HHE],[42.8,13,HHE],[18.1,31.6,HH0],[21.9,31.6,HH0]]){kbx(M,'p_iron',X(a),Z(r),7,7,h-6,h+3);hhChain(M,X(a),Z(r),h,h+(r>20?86:170),3.4)}
  // pipes under it all: hot ones, going somewhere
  p3LogX(M,'c6_cop','soot',X(2),X(29),HHWl-34,Z(20),5);p3LogX(M,'p_iron','soot',X(12),X(42),HHE-26,Z(22.4),4)}},
 // the public air station: plate and brass, a cowl on the roof, the one tidy building in the city
 hhstation:{n:'The public air station',g:'The mountain',big:1,flat:1,f(M,{x,z}){const w=246,d=118,f=z-4,c=f-d/2,L=x-w/2,E=x+w/2;M.ref=[x,60,c];b3Box(M,'stoneD',L-4,E+4,0,5,c-d/2-4,f+5,{});b3Box(M,'hh_plate',L,E,5,84,c-d/2,f,{});b3Box(M,'c6_brass',L-2,E+2,80,84,c-d/2-2,f+2,{});b3Box(M,'p_iron',L-6,E+6,84,88,c-d/2-6,f+6,{});
   hhRoof(M,x-62,c,112,d-6,88,34,0);hhRoof(M,x+62,c,112,d-6,88,34,0);b3Box(M,'hh_plate',x-28,x+28,88,128,c-34,f-8,{});b3Box(M,'c6_brass',x-31,x+31,126,130,c-37,f-5,{});p3Drum(M,'hh_plate','p_iron',x,c-6,30,26,130,146);p3Drum(M,'c6_cop','c6_cop',x,c-6,24,6,146,166);p3Post(M,'p_iron',x,c-6,2,166,186);
   // its big vents, and slats you can see lamps through
   for(const s of[-1,1]){p3Drum(M,'c6_cop','soot',x+s*96,c+20,13,13,96,140);p3Drum(M,'c6_cop','c6_cop',x+s*96,c+20,19,8,144,156);kbx(M,'c6_cop',x+s*96,c+20,4,4,138,146);for(const h of[30])for(const a of[44,72,100]){hhWin(M,'s',x+s*a,h,f,1,16,24);hhWin(M,'n',x+s*a,h,c-d/2,a===72?0:1,16,24)}for(const b of[-30,4,34])hhWin(M,s<0?'w':'e',s<0?L:E,30,c+b,b?1:0,16,24);for(const a of[31,117])kbx(M,'c6_brass',x+s*a,f+1.4,5,4,5,80)}
   // doors, two steps, a lamp each side, the name
   kbx(M,'stoneD',x,f+9,66,16,0,3);kbx(M,'c6_brass',x,f+1.6,50,4,5,58);for(const s of[-1,1])b3Q(M,'doorP',[x+(s<0?-21:0),5,f+4],[x+(s<0?0:21),5,f+4],[x+(s<0?0:21),52,f+4],[x+(s<0?-21:0),52,f+4],16,26,{ref:[x,20,f-20],ol:false,sh:1.15});b3Q(M,'hh_stat',[x-52,62,f+3.4],[x+52,62,f+3.4],[x+52,79,f+3.4],[x-52,79,f+3.4],80,14,{ref:[x,70,f-20],ol:false,sh:1.5});for(const s of[-1,1])avLamp(M,x+s*36,f+1,46);
   for(let i=0;i<7;i++){const a=x-24+i*8;kbx(M,'c6_brass',a,f-6,1,1,108,118);p3Drum(M,'c6_brass','c6_brass',a,f-6,3.2,1.4,102,109)}
   for(const[a,b]of[[L+6,c-d/2+6],[E-6,c-d/2+6],[L+6,f-6],[E-6,f-6]])hhChain(M,a,b,88,250,3.4)}},
 // the hot-pipe kitchen: boards, pipes coming out of everything, and steam
 hhkitchen:{n:'The hot-pipe kitchen',g:'The mountain',big:1,flat:1,f(M,{x,z}){const w=196,d=112,f=z-4,c=f-d/2,L=x-w/2,E=x+w/2;M.ref=[x,50,c];b3Box(M,'stoneD',L-3,E+3,0,4,c-d/2-3,f+3,{});b3Box(M,'hh_red',L,E,4,68,c-d/2,f,{});for(const a of[L,x-32,x+32,E])kbx(M,'wood',a,f,5,5,0,70);b3Box(M,'wood',L-2,E+2,64,69,c-d/2-2,f+2,{});hhRoof(M,x,c,w,d,69,46,0);
   hhWin(M,'s',x-66,26,f,1,24,20);hhWin(M,'s',x+66,26,f,1,24,20);for(const a of[-60,0,60])hhWin(M,'n',x+a,26,c-d/2,1,14,18);for(const b of[-26,20]){hhWin(M,'w',L,26,c+b,1,14,18);hhWin(M,'e',E,26,c+b,b<0?0:1,14,18)}
   // the door, half open to let the heat out, an awning of pipe
   kbx(M,'wood',x,f+1.4,36,4,4,52);b3Q(M,'doorP',[x-15,4,f+3.8],[x+15,4,f+3.8],[x+15,48,f+3.8],[x-15,48,f+3.8],16,26,{ref:[x,20,f-20],ol:false,sh:1.2});kbx(M,'stoneD',x,f+8,42,12,0,2.4);b3Q(M,'hh_kit',[x-27,55,f+4],[x+27,55,f+4],[x+27,70,f+4],[x-27,70,f+4],48,14,{ref:[x,60,f-20],ol:false,sh:1.4});avLamp(M,x+25,f+1,40);
   for(const[a,h]of[[L+16,120],[L+30,108],[E-22,126]]){p3Drum(M,'c6_cop','soot',a,c-14,6,6,70,h);kbx(M,'p_iron',a,c-14,15,15,h-12,h-9)}p3LogX(M,'c6_cop','soot',L-14,x-26,58,f+6,4.6);p3LogX(M,'c6_cop','soot',x+34,E+12,14,f+6,4);for(const a of[L+20,x-40])kbx(M,'p_iron',a,f+5,3,11,51,64);p3Drum(M,'c6_cop',null,L-14,f+6,4.6,4.6,-40,60);p3Drum(M,'c6_cop',null,E+12,f+6,4,4,-40,16);
   for(const[a,b]of[[L+4,c],[E-4,c]])hhChain(M,a,b,110,270,3.4)}},
 // the lower lift: a cage on a drum, in a frame, over nothing
 hhlift:{n:'The lower lift',g:'The mountain',big:1,flat:1,f(M,{x,z}){const f=z-6,b=f-62,w=66;M.ref=[x,50,(f+b)/2];for(const s of[-1,1])for(const q of[f,b])kbx(M,'p_iron',x+s*w/2,q,7,7,0,104);for(const q of[f,b]){kbx(M,'p_iron',x,q,w+10,7,98,106);p3Beam(M,'p_iron',[x-w/2,66,q],[x+w/2,98,q],3);p3Beam(M,'p_iron',[x+w/2,66,q],[x-w/2,98,q],3)}for(const s of[-1,1])kbx(M,'p_iron',x+s*w/2,(f+b)/2,7,62,98,106);
   p3LogX(M,'wood','woodL',x-20,x+20,118,(f+b)/2,12);for(const s of[-1,1]){p3Disc(M,'p_wheel',x+s*4,118,(f+b)/2+13,14,s<0?1:0);kbx(M,'p_iron',x+s*24,(f+b)/2,5,10,104,122)}hhRoof(M,x,(f+b)/2,w+10,72,132,18,0);
   // the cage, waiting: a floor, a gate, bars
   kbx(M,'hh_deck',x,(f+b)/2,w-8,54,-3,1.4);for(let i=0;i<8;i++)kbx(M,'p_iron',x-27+i*7.7,b+6,1.4,1.4,1,58);for(const s of[-1,1])for(let i=0;i<6;i++)kbx(M,'p_iron',x+s*28,b+10+i*8.6,1.4,1.4,1,58);kbx(M,'p_iron',x,(f+b)/2,w-6,56,57,61);for(const s of[-1,1])hhChain(M,x+s*18,(f+b)/2,60,112,2.6);kglow(M,x,50,(f+b)/2);kbx(M,'winS',x,(f+b)/2,5,5,47,55,{sh:2});
   b3Q(M,'hh_liftS',[x-29,80,f+4],[x+29,80,f+4],[x+29,96,f+4],[x-29,96,f+4],48,14,{ref:[x,80,f-20],ol:false,sh:1.4});avLamp(M,x+w/2+1,f+3,50)}},
 // the nursery hangs over the west bridge: walk under it
 hhnurs:{n:'The nursery',g:'The mountain',big:1,flat:1,f(M,{x,z}){const c=z-34;M.ref=[x,110,c];hhHouse(M,x,c,{w:84,d:66,h0:66,h:50,wall:'hh_ochre',seed:31,pipe:0,up:320});b3Q(M,'av_front',[x-44,61.8,c+36],[x+44,61.8,c+36],[x+44,61.8,c-36],[x-44,61.8,c-36],16,16,{ref:[x,90,c],ol:false,sh:.3});for(let i=0;i<9;i++)kbx(M,'winS',x-36+(i*29)%74,c-28+(i*17)%56,1.6,1.6,61,62,{sh:1.6});for(let k=0;k<4;k++)kbx(M,'hh_cl'+k,x-28+k*18,c+37.6,9,1.4,76,86)}},
 // washing between the houses, over people's heads
 hhwash:{n:'Washing',g:'The mountain',big:1,flat:1,vs:4,f(M,{x,z,v}){M.ref=[x,60,z-400];if(v===0){hhLine(M,[x-66,82,z],[x+66,104,z+10],81,.9);kbx(M,'wood',x-66,z,3,3,0,84)}else if(v===1){hhLine(M,[x-70,94,z],[x+70,80,z-6],82,.9);kbx(M,'wood',x+70,z-6,3,3,0,82)}else if(v===2){for(const s of[-1,1]){kbx(M,'wood',x+s*44,z-6,3,3,0,46);kbx(M,'wood',x+s*44,z-6,3,16,42,45)}hhLine(M,[x-44,44,z-11],[x+44,44,z-11],83,1);hhLine(M,[x-44,44,z-1],[x+44,44,z-1],84,1)}else hhLine(M,[x-58,96,z],[x+58,110,z+26],85,.9)}},
 hhbask:{n:'A basket of washing',g:'The mountain',f(M,{x,z}){const c=z-8;p3Drum(M,'p_basket','p_basket',x,c,7,9,0,10);for(const[a,k]of[[-3,0],[2,2],[0,1]])kbx(M,'hh_cl'+k,x+a,c+a*.5,9,7,8,12+k)}},
 hhbarrow:{n:'A bread barrow',g:'The mountain',big:1,f(M,{x,z}){const c=z-10;for(const s of[-1,1])p3Disc(M,'p_wheel',x-10,7,c+s*9,7,s<0?1:0);kbx(M,'planks',x,c,38,16,8,16);p3Beam(M,'wood',[x+18,14,c-6],[x+32,18,c-6],2);p3Beam(M,'wood',[x+18,14,c+6],[x+32,18,c+6],2);for(let i=0;i<6;i++)kbx(M,'ln_crust',x-13+i*5.4,c+(i%2?3:-3),6,9,16,20.4)}}});
Object.assign(DFOOT,{hhbask:[18,12,14],hhbarrow:[44,18,20]});

// ---------- the place ----------
MAPS.hhearth=(()=>{const g=[];for(let y=0;y<HHH;y++)g.push([...'X'.repeat(HHW)]);const box=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y][x]=c};
 box(14,14,29,24,'.');box(1,13,9,22,'.');box(34,14,42,23,'.');box(10,18,13,20,'.');box(30,18,33,20,'.');box(18,25,21,31,'.');box(27,3,29,13,'.');box(18,31,21,31,'S');box(27,2,29,2,'U');
 g[13][19]=g[13][20]='A';g[12][5]='K';box(1,12,4,12,'X');box(37,14,39,15,'X');g[15][38]='L';
 return{id:'hhearth',name:'Hollowhearth',sub:'Hung from the roof. Mind the washing.',bio:'inside',tier:3,key:3,wisps:0,rise:hhRise,camBox:[8,11,36,27],deep:{a:.42,l:.97,c:'#d8d2d0'},sea:'#010204',rows:g.map(r=>r.join('')),
  legend:{X:{m:5},S:{exit:{to:'stair',at:'top',label:'The Western Stair'},path:1},A:{exit:{to:'hhair',at:'start',label:'The public air station'},path:1},K:{exit:{to:'hhkitch',at:'start',label:'The hot-pipe kitchen'},path:1},L:{exit:{to:'hhledge',at:'start',label:'The lower lift'},path:1},
   U:{exit:{to:'hhigh',at:'start',label:'The high level',lock:()=>'Rope across it, and a card: WASHING. NOT TODAY.'},path:1}},
  spawns:{start:[19,29],air:[19,15],kitch:[5,14],lift:[38,17],up:[28,12]},nolane:['start','air','kitch','lift','up'],firstVisit(){},onLoad(){hhSet()},ground2(g){hhLake(g)}}})();
C3MAPS.add('hhearth');TONE.hhearth=.5;OST_PLACE.hhearth='town';AVDARK.add('hhearth');AVLUM.hhearth=[[.5,.46,.44],[.82,.78,.8]];
// the lake, a long way down: black, with the city lying in it upside down in long broken lights
function hhLake(g){const W=MW*TW,H=MH*TH,R=rng(1230),s=cur.sea;g.fillStyle=s;g.fillRect(0,0,W,H);let q=g.createRadialGradient(W/2,H/2,20,W/2,H/2,W*.5);q.addColorStop(0,'rgba(30,58,68,.9)');q.addColorStop(.6,'rgba(16,34,44,.7)');q.addColorStop(1,'rgba(1,2,4,0)');g.save();g.scale(1,H/W*1.5);g.translate(0,-H*.16);g.fillStyle=q;g.fillRect(0,0,W,W);g.restore();
 for(let i=0;i<900;i++){const x=R()*W,y=R()*H,k=1-Math.min(1,Math.hypot((x-W/2)/W,(y-H/2)/H)*2);g.fillStyle='rgba('+(R()<.5?'70,110,124,':'8,16,24,')+(.28*k)+')';g.fillRect(x|0,y|0,4+R()*16,1)}
 for(let i=0;i<120;i++){const x=W*.1+R()*W*.8,y=H*.08+R()*H*.84,n=4+R()*7|0,c=R()<.8?'255,180,96,':'150,210,220,';for(let j=0;j<n;j++){const w=(10-j)*(.7+R()*.5);g.fillStyle='rgba('+c+(.62*(1-j/n))+')';g.fillRect((x-w/2+Math.sin(j*1.9)*3)|0,(y+j*3)|0,w|0,1)}}}
function hhSet(){Object.assign(AV,{t:0,seq:[],glow:1});for(const v of[0,1]){const p=rtPut('hhcity',22,16,{v,dx:-12,as:'hhcity',fy:-4+v*.1});p.up=0;p.all=1}
 const F=(k,x,y,o)=>avPut(k,x,y,o);for(const p of[F('hhstation',20,13,{dx:-12,fy:12.9}),F('hhkitchen',5,12,{fy:11.9}),F('hhlift',38,15,{fy:14.6}),F('hhnurs',12,19,{dx:-12,fy:19.6,up:HHWl+9})])p.see=1;/* they thin out when he is behind them */
 F('hhwash',25,22,{v:2,fy:21.8});F('hhbask',27,22);F('hhbarrow',8,15);F('hhwash',17,16,{v:3,fy:15,dx:-10});F('hhwash',12,14,{v:0,fy:13,up:HHWl+30});F('hhwash',32,14,{v:1,fy:13,up:HHE+40});
 c6Cold('hhearth',[[18,14,HH0+48,16,150,[1,.74,.44]],[21,14,HH0+48,16,150,[1,.74,.44]],[6,13,HHWl+44,16,150,[1,.72,.4]],[2,13,HHWl+40,12,110,[1,.66,.36]],[38,15,HHE+50,10,150,[1,.76,.46]],[20,22,HH0+90,0,190,[.42,.42,.5]],[5,18,HHWl+80,0,150,[.4,.38,.42]],[38,20,HHE+80,0,150,[.38,.42,.5]],[13,25,150,20,150,[.9,.62,.36]],[28,28,140,20,150,[.9,.62,.36]],[28,8,HH0+110,0,120,[.7,.6,.5]],[20,29,HH0+70,0,150,[.42,.44,.5]]])}
// a warm drizzle, out of the bottom of the city and into the lake
C6.gr.push(()=>{if(!hhOn())return;ctx.save();for(let i=0;i<70;i++){const p=(T*.9+i*.618)%1,k=Math.floor(T*.9+i*.618),x=((i*97+k*131)%(HHW-6)+3)*TW,y=((i*53+k*71)%(HHH-4)+2)*TH;if(p<.55){ctx.fillStyle='rgba(190,214,220,'+.34*p+')';ctx.fillRect(x,y-150*(1-p/.55)-10,1.2,11)}else{const a=(p-.55)/.45;ctx.strokeStyle='rgba(170,204,212,'+.4*(1-a)+')';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,y,2+a*9,1+a*4.4,0,0,6.3);ctx.stroke()}}ctx.restore()});
