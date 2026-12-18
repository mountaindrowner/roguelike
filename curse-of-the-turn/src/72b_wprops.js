// Hand-drawn props (mk, the game's own palette, flat front-on like the rest of the furniture).
// These replace the generated object sprites, which never matched the angle or the pixel size of everything else.
const WP={};
{const BUR=['#8a6a3c','#a07f4c','#c9a36a','#e2c48c'],BN=['#8a8068','#b8ac90','#e8e0c8'];
 const sack=(R,P,x,y,w,h,tie)=>{R(x+1,y,w-2,h,BUR[2]);R(x,y+2,w,h-3,BUR[2]);R(x+1,y+1,w-3,1,BUR[3]);R(x+1,y+2,1,h-5,BUR[3]);R(x+w-2,y+2,2,h-3,BUR[1]);R(x+1,y+h-1,w-2,1,BUR[0]);
  for(let i=y+4;i<y+h-2;i+=3)P(x+(w>>1),i,BUR[1]);if(tie){R(x+(w>>1)-2,y-2,4,2,BUR[2]);P(x+(w>>1)-2,y-2,BUR[3]);R(x+(w>>1)-2,y,4,1,K.t0)}};
 const crate=(R,L,x,y,w,h)=>{R(x,y,w,h,K.w2);R(x+2,y+2,w-4,h-4,K.w1);L(x+2,y+2,x+w-3,y+h-3,K.w3);R(x,y,w,1,K.w4);R(x,y+1,w,1,K.w3);R(x,y+h-1,w,1,K.w0);R(x,y,1,h,K.w3);R(x+w-1,y,1,h,K.w0);R(x+1,y+h-2,w-2,1,K.w2)};
 const gear=(R,P,C,cx,cy,r,c)=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;R(cx+Math.round(Math.cos(a)*(r+1))-1,cy+Math.round(Math.sin(a)*(r+1))-1,3,3,c[1])}C(cx,cy,r,c[1]);C(cx,cy,r-1,c[2]);C(cx,cy,r-3,c[0]);C(cx,cy,1,c[3]);
  for(let i=0;i<5;i++)P(cx-r+2+i,cy-r+2+(i<2?1:0),c[3])};
 const bone=(R,P,L,x0,y0,x1,y1)=>{L(x0,y0,x1,y1,BN[2]);L(x0,y0+1,x1,y1+1,BN[1]);for(const[x,y]of[[x0,y0],[x1,y1]]){P(x-1,y-1,BN[2]);P(x+1,y-1,BN[2]);P(x-1,y+1,BN[1]);P(x+1,y+1,BN[1])}};
 WP.sacks=mk(26,23,({R,P})=>{sack(R,P,0,10,12,13,1);sack(R,P,13,11,13,12,1);sack(R,P,6,2,14,9,0)});
 WP.crates=mk(27,27,({R,P,L})=>{crate(R,L,0,11,18,16);crate(R,L,18,17,9,10);crate(R,L,5,1,12,10)});
 WP.millstone=mk(34,29,({R,P,L,C})=>{R(3,25,7,4,K.w1);R(24,25,7,4,K.w1);R(3,25,7,1,K.w3);R(24,25,7,1,K.w3);C(17,14,13,K.s1);C(17,14,12,K.s2);C(16,13,10,K.s3);C(17,14,9,K.s2);
  for(let i=0;i<8;i++){const a=i*Math.PI/4+.3;L(17+Math.cos(a)*4,14+Math.sin(a)*4,17+Math.cos(a)*11,14+Math.sin(a)*11,K.s1)}
  R(15,12,5,5,K.s0);R(16,13,3,3,K.w1);P(16,13,K.w3);for(let i=0;i<7;i++)P(8+i,5+(i<3?2-i:0),K.s4)});
 WP.gears=mk(27,24,({R,P,C})=>{gear(R,P,C,10,14,8,[K.s0,K.s1,K.s2,K.s4]);gear(R,P,C,21,7,5,[K.t0,K.t1,K.t2,K.t4])});
 WP.bones=mk(28,12,({R,P,L})=>{bone(R,P,L,2,8,11,4);bone(R,P,L,14,9,25,7);bone(R,P,L,7,10,12,10);R(16,1,6,5,BN[2]);R(17,6,4,1,BN[1]);P(17,3,K.o);P(20,3,K.o);R(16,1,6,1,'#fff8e8')});
 // the Rat King's seat: a stolen chair on a heap of crates, crowned with a wheel of cheese
 WP.throne=mk(52,56,({R,P,L,C})=>{crate(R,L,0,44,11,12);crate(R,L,41,45,11,11);sack(R,P,1,35,9,9,1);
  R(13,6,26,32,K.w1);for(let x=15;x<38;x+=5)R(x,8,1,29,K.w0);R(13,6,26,2,K.w3);R(12,4,3,36,K.w2);R(37,4,3,36,K.w2);R(12,4,1,36,K.w3);
  for(const x of[12,37]){R(x,1,3,3,K.y1);P(x+1,0,K.y3)}R(17,12,18,20,K.r0);R(18,13,16,18,K.r1);for(let y=15;y<30;y+=5)for(let x=20;x<33;x+=5)P(x,y,K.y1);
  C(26,5,5,K.y1);C(26,5,4,K.y2);P(24,4,K.t0);P(28,6,K.t0);P(26,2,K.t0);P(23,3,K.y3);P(24,2,K.y3);
  R(7,28,6,18,K.w2);R(39,28,6,18,K.w2);R(7,28,6,2,K.w4);R(39,28,6,2,K.w4);R(7,30,1,16,K.w3);R(44,30,1,16,K.w0);
  R(11,36,30,6,K.r1);R(11,36,30,2,K.r3);R(11,41,30,1,K.r0);R(11,42,30,13,K.w1);for(let x=14;x<40;x+=5)R(x,43,1,12,K.w0);R(11,42,30,1,K.w3);R(9,54,34,2,K.w0);
  R(11,48,30,1,K.y1);for(let x=13;x<40;x+=4)P(x,48,K.y3)});
 WP.nest=mk(26,18,({R,P,L})=>{for(let y=0;y<18;y++){const hw=Math.round(13*Math.sqrt(1-Math.pow((17-y)/18,2)));for(let x=13-hw;x<13+hw;x++){const h=hash(x*3+1,y*7+2);P(x,y,h<.2?K.t0:h>.85?K.t3:h>.5?K.t2:K.t1)}}
  L(2,13,9,9,K.w1);L(24,12,17,7,K.w1);L(5,16,12,14,K.w0);L(20,16,15,11,K.w2);R(9,9,8,9,'#140e0c');R(10,8,6,1,'#140e0c');P(11,12,'#ff5040');P(14,12,'#ff5040')});
 // a candle on a wall bracket (rooms get these, not lanterns on poles)
 WP.sconce=mk(7,11,({R,P})=>{R(3,7,1,4,K.s0);R(1,6,5,2,K.t1);R(1,6,5,1,K.t3);R(2,3,3,3,'#e8dcc0');P(2,3,'#fff8e8');P(3,1,K.f2);P(3,2,K.f1);P(3,0,K.f3)});
 // the cellar hatch: shut, and thrown open onto its steps
 const steps=(R,x,y,w,n,pal)=>{for(let i=0;i<n;i++){const yy=y+(n-1-i)*3,ins=i;R(x+ins,yy,w-ins*2,3,pal[Math.min(i,pal.length-1)][0]);R(x+ins,yy,w-ins*2,1,pal[Math.min(i,pal.length-1)][1])}};
 const ST=[[K.s2,K.s4],[K.s1,K.s3],[K.s0,K.s2],['#2a2930',K.s1],['#1a191e',K.s0]];
 const leaf=(R,P,x,y,w,h,c)=>{R(x,y,w,h,c[1]);for(let yy=y+3;yy<y+h;yy+=4)R(x,yy,w,1,c[0]);R(x,y,w,1,c[2]);R(x+1,y+2,w-2,1,K.s0);R(x+1,y+h-3,w-2,1,K.s0)};
 WP.hatch=[mk(24,17,({R,P})=>{R(0,0,24,17,K.s1);R(0,0,24,1,K.s3);R(0,16,24,1,K.s0);for(const x of[6,12,18]){P(x,0,K.s0);P(x-3,16,K.s2)}leaf(R,P,2,2,10,13,[K.w0,K.w2,K.w4]);leaf(R,P,12,2,10,13,[K.w0,K.w2,K.w4]);R(11,2,1,13,K.w0);
   R(9,7,2,3,K.s3);P(9,8,K.s0);R(13,7,2,3,K.s3);P(14,8,K.s0)}),
  mk(24,30,({R,P})=>{leaf(R,P,2,0,20,14,[K.w0,K.w1,K.w3]);R(11,0,2,14,K.w0);R(0,13,24,17,K.s1);R(0,13,24,1,K.s3);R(0,29,24,1,K.s0);R(2,15,20,13,'#0a0708');steps(R,2,16,20,4,ST)})];
 // the ladder back up to where you came in: rails, rungs, and a rope tied at the top
 WP.ladder=mk(18,70,({R,P})=>{for(const x of[2,14]){R(x,0,2,70,K.w2);R(x,0,1,70,K.w3);R(x+1,0,1,70,K.w1)}
  for(let y=4;y<68;y+=6){R(3,y,12,2,K.w3);R(3,y+1,12,1,K.w1);P(2,y,K.w0);P(15,y,K.w0)}R(0,68,18,2,K.s1);R(0,68,18,1,K.s2);
  R(4,1,8,1,K.t1);P(5,2,K.t0);P(10,2,K.t0)});
 // stone stairs going down (the way deeper inside a Winding)
 WP.stairs=mk(24,19,({R,P})=>{bricks(R,P,0,0,24,19,[K.s0,K.s1,K.s2],6,4);R(0,0,24,1,K.s3);R(2,2,20,15,'#08060c');steps(R,2,2,20,5,ST);P(8,3,'#5a3a8e');P(14,2,'#8a5ac8');P(11,3,'#5a3a8e')});
}
// ---------- the miller's house and the windmill, drawn to the hero's scale ----------
const MHOUSE=mk(118,90,({R,P,L})=>{const WD=[K.w0,K.w2,K.w3,K.w4],RF=[K.r0,K.r1,K.r2,K.r3],SH='#cfc4a8';
  bricks(R,P,86,0,12,24,[K.s0,K.s1,K.s2]);R(85,0,14,2,K.s3);R(85,2,14,1,K.s0);
  for(let y=0;y<38;y++){const ins=Math.round(9*(1-y/37));tileRow(R,P,1+ins,117-ins,8+y,y,RF);P(1+ins,8+y,K.r0);P(116-ins,8+y,K.r0)}
  R(10,7,98,2,K.r0);R(10,7,98,1,K.r3);
  // a dormer over the door
  R(50,32,18,14,K.b0);R(50,32,18,1,SH);R(55,35,8,8,K.w0);R(56,36,6,6,K.y2);R(56,36,6,1,K.y3);R(58,36,1,6,K.w1);
  for(let i=0;i<12;i++){R(58-i,21+i,2+i*2,1,i%3===2?K.r0:K.r2);P(58-i,21+i,K.r0);P(59+i,21+i,K.r0)}R(46,33,26,1,K.r0);
  R(0,46,118,2,K.r0);
  // plaster walls in a timber frame, on a stone foot
  R(4,48,110,35,K.b0);R(4,48,110,2,K.w0);R(4,50,110,1,SH);for(let y=55;y<82;y+=6)for(let x=8+((y/6|0)%2)*8;x<112;x+=16)R(x,y,2,1,SH);
  for(const x of[4,31,85,112])R(x,48,2,35,K.w1);R(4,48,1,35,K.w2);L(33,81,45,52,K.w1);L(84,81,72,52,K.w1);
  bricks(R,P,2,82,114,7,[K.s0,K.s1,K.s2],7,4);R(2,82,114,1,K.s3);
  const win=(x,y)=>{R(x-1,y-1,16,14,K.w0);R(x,y,14,12,K.y2);R(x,y,14,2,K.y3);R(x+6,y,2,12,K.w1);R(x,y+5,14,1,K.w1);
   for(const sx of[x-5,x+15]){R(sx,y-1,4,14,'#4a7a4a');R(sx,y-1,4,1,'#6a9a5a');R(sx,y+3,4,1,'#35583a');R(sx,y+8,4,1,'#35583a')}
   R(x-2,y+13,18,2,K.w3);R(x-1,y+15,16,3,K.w2);for(let i=0;i<5;i++){P(x+1+i*3,y+14,i%2?'#d8443a':'#f0d040');P(x+2+i*3,y+14,'#4a7a30')}};
  win(11,57);win(93,57);
  R(48,52,22,31,K.w0);planks(R,P,51,55,16,28,4,WD);R(50,54,18,1,K.w4);R(51,60,6,1,K.s0);R(51,76,6,1,K.s0);P(64,70,K.y2);P(64,71,K.t1);
  R(46,83,26,3,K.s2);R(46,83,26,1,K.s4);R(44,86,30,3,K.s1);R(44,86,30,1,K.s3);
  R(74,58,1,4,K.s0);R(72,62,5,6,K.w0);R(73,63,3,4,K.y2);P(74,64,K.y3)});
const MILLBIG=mk(72,134,({R,P,L})=>{const WD=[K.w0,K.w2,K.w3,K.w4],RF=[K.r0,K.r1,K.r2,K.r3],SH='#cfc4a8',DK='#a89c80';
  R(35,6,2,6,K.w1);P(35,5,K.y2);P(36,5,K.y2);
  for(let y=34;y<130;y++){const t=(y-34)/96,hw=Math.round(16+12*t);if(y<112){R(36-hw,y,hw*2,1,K.b0);R(36+hw-6,y,6,1,SH);R(36+hw-2,y,2,1,DK);P(36-hw,y,'#fff8e8');if((y-34)%9===8)R(36-hw+1,y,hw*2-2,1,SH)}
   else{const k=y-112;R(36-hw,y,hw*2,1,k%4===3?K.s0:K.s2);if(k%4!==3)for(let x=36-hw+((k/4|0)%2?3:7);x<36+hw;x+=8)P(x,y,K.s0);if(k%4===0)R(36-hw,y,hw*2,1,K.s3);R(36+hw-3,y,3,1,K.s1)}}
  for(let y=0;y<22;y++){const hw=Math.round(4+16*Math.pow(y/21,.7));tileRow(R,P,36-hw,36+hw,12+y,y,RF);P(36-hw,12+y,K.r0);P(36+hw-1,12+y,K.r0)}R(15,34,42,2,K.r0);
  R(32,22,8,8,K.w0);R(33,23,6,6,K.w1);
  const win=(x,y,w,h)=>{R(x-1,y-1,w+2,h+2,K.w0);R(x,y,w,h,K.y2);R(x,y,w,1,K.y3);R(x+(w>>1),y,1,h,K.w1);R(x-1,y+h+1,w+2,1,K.w3)};
  win(33,46,6,8);win(32,92,8,10);
  // the gallery
  R(6,82,60,2,K.w1);R(6,82,60,1,K.w3);R(6,84,60,1,K.w0);for(let x=6;x<66;x+=6)R(x,74,1,8,K.w2);R(65,74,1,8,K.w2);R(6,74,60,1,K.w4);R(6,78,60,1,K.w2);L(10,85,16,91,K.w0);L(62,85,56,91,K.w0);
  R(26,102,20,28,K.w0);planks(R,P,29,105,14,25,4,WD);R(28,104,16,1,K.w4);R(29,110,5,1,K.s0);R(29,124,5,1,K.s0);P(40,118,K.y2);
  R(24,130,24,3,K.s2);R(24,130,24,1,K.s4)});
function millSailsBig(g,cx,cy,a){g.save();g.translate(cx,cy);g.rotate(a);for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.fillStyle=K.w1;g.fillRect(-1,0,3,46);g.fillStyle=K.w3;g.fillRect(-1,0,1,46);g.fillStyle='#e8dcc0';g.fillRect(2,9,11,36);g.fillStyle='#c8bca0';for(let y=13;y<45;y+=5)g.fillRect(2,y,11,1);g.fillRect(7,9,1,36);g.fillStyle=K.w2;g.fillRect(12,9,1,36)}g.fillStyle=K.w0;g.fillRect(-3,-3,7,7);g.fillStyle=K.y2;g.fillRect(-1,-1,3,3);g.restore()}
