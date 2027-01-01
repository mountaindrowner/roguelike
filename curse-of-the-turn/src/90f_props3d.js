// ================= the man-made things, in 3D: stalls, the well, the clock tower, lamps, carts, barrels and the rest =================
// In the 3D camera every made thing in Tumbledown and on the Petal Road is a model, drawn through the same lens and GL passes as
// the buildings, so it turns as you walk past it instead of staying a flat card. The flat camera keeps the hand-drawn sprites.
// Units as for buildings: x in ground px, z = y*2 (a tile is 24 x 24 on the ground), h in sprite px up.

// ---- the paint ----
function p3Textures(){const T=(n,c,r)=>b3Tex(n,c,r),P=b3Paint;
  T('p_awn',P(32,16,61,({F,P:p})=>{for(let x=0;x<32;x++){const red=((x>>2)&1)===0;F(x,0,1,16,red?'#c4382e':'#ece0c4');if((x&3)===3)F(x,0,1,16,red?'#9a2a22':'#cfc2a4')}for(let x=0;x<32;x+=2)p(x,7,'rgba(0,0,0,.08)')}),1);
  T('p_val',P(32,8,62,({F})=>{for(let x=0;x<32;x++){const red=((x>>2)&1)===0,c=red?'#b0322a':'#e0d4b8',m=x&3;F(x,0,1,5,c);if(m===1||m===2){F(x,5,1,2,c);F(x,7,1,1,red?'#7a2018':'#b8ac90')}else F(x,5,1,1,red?'#7a2018':'#b8ac90')}F(0,0,32,1,'#6a1a14')}),1);
  ['#3a9a4a','#d8a030','#a03a8a','#c83a34','#5a8ac8'].forEach((c,i)=>T('p_b'+i,P(4,8,63+i,({F})=>{F(1,0,2,1,'#a07850');F(1,1,2,1,b3C(c,.8));F(0,2,4,6,c);F(1,3,1,4,b3C(c,1.35));F(3,2,1,6,b3C(c,.7))})));
  T('p_fruit',P(16,16,70,({F,R})=>{F(0,0,16,16,'#4a2e18');for(let y=0;y<16;y+=3)for(let x=(y%2);x<16;x+=3){const c=['#d83a2a','#e8c040','#6ab040','#c82a3a'][(R()*4)|0];F(x,y,2,2,c);F(x,y,1,1,b3C(c,1.4))}}),1);
  T('p_water',P(16,16,71,({F,P:p,R})=>{F(0,0,16,16,'#1a3450');for(let i=0;i<14;i++){const x=(R()*16)|0,y=(R()*16)|0;F(x,y,3,1,'#2c5478')}p(5,4,'#a8d4f8');p(11,10,'#a8d4f8')}),1);
  T('p_bars',P(32,32,72,({F})=>{for(let x=1;x<32;x+=8){F(x,0,2,32,'#34323c');F(x,0,1,32,'#6a6876')}for(let y=4;y<32;y+=10){F(0,y,32,2,'#2c2a34');F(0,y,32,1,'#5a5866')}}),1);
  T('p_iron',P(16,16,73,({F,P:p,R})=>{F(0,0,16,16,'#36323c');for(let i=0;i<30;i++)p((R()*16)|0,(R()*16)|0,R()<.5?'#2a2630':'#423e48');for(const[x,y]of[[2,2],[13,2],[2,13],[13,13]]){p(x,y,'#7a7680');p(x+1,y+1,'#1a1820')}}),1);
  T('p_crate',P(16,16,74,({F,P:p})=>{F(0,0,16,16,'#9a6a40');for(let y=0;y<16;y+=4)F(0,y,16,1,'#7a5030');F(0,0,16,2,'#6a4428');F(0,14,16,2,'#6a4428');F(0,0,2,16,'#6a4428');F(14,0,2,16,'#6a4428');
    for(let i=2;i<14;i++){p(i,i,'#6a4428');p(i+1,i,'#5a3820');p(15-i,i,'#6a4428')}p(1,1,'#c8a070');p(14,1,'#c8a070');p(1,14,'#c8a070');p(14,14,'#c8a070')}));
  T('p_hay',P(16,16,75,({F,P:p,R})=>{F(0,0,16,16,'#d4b04c');for(let i=0;i<60;i++){const x=(R()*16)|0,y=(R()*16)|0,c=R()<.5?'#b48c2a':'#f0d070';for(let k=0;k<3;k++)p(x+k,y+(R()<.3?1:0),c)}}),1);
  T('p_notice',P(24,18,76,({F,P:p})=>{F(0,0,24,18,'#5a3a20');F(1,1,22,16,'#a87a48');F(2,2,8,9,'#ece4d0');for(let y=4;y<10;y+=2)F(3,y,6,1,'#5a5040');p(6,2,'#c83a34');
    F(12,2,10,6,'#e8dcc0');F(13,4,8,1,'#c83a34');F(13,6,6,1,'#5a5040');p(17,2,'#3a6ac8');F(11,10,7,6,'#f0e8d4');F(12,12,5,1,'#5a5040');F(12,14,4,1,'#5a5040');p(14,10,'#c8a040');F(19,10,3,4,'#d8c8a0')}));
  T('p_skull',P(8,8,77,({F,P:p})=>{F(0,0,8,8,'#e4dcc4');F(0,0,8,1,'#f4ecd8');F(1,3,2,2,'#2a2420');F(5,3,2,2,'#2a2420');p(3,5,'#5a5040');p(4,5,'#5a5040');F(1,7,6,1,'#c8c0a8');for(let x=1;x<7;x+=2)p(x,6,'#5a5040')}));
  T('p_bone',P(4,4,78,({F})=>{F(0,0,4,4,'#d4ccb4');F(0,0,4,1,'#e8e0cc')}),1);
  T('p_clock',P(16,16,79,({g,F,P:p})=>{F(0,0,16,16,'#3a2a1a');g.fillStyle='#c8a040';g.beginPath();g.arc(8,8,7.4,0,6.3);g.fill();g.fillStyle='#ece0c0';g.beginPath();g.arc(8,8,6.4,0,6.3);g.fill();
    for(let i=0;i<12;i++){const a=i*Math.PI/6;p(Math.round(8+Math.cos(a)*5.3),Math.round(8+Math.sin(a)*5.3),'#5a4a30')}F(8,3,1,5,'#1a1410');for(let k=0;k<4;k++)p(7-k,7-((k*.6)|0),'#1a1410');p(8,8,'#c83a34')}));
  T('p_fire',P(16,12,80,({F,R})=>{for(let x=1;x<15;x++){const d=Math.abs(x-7.5),h=Math.max(2,Math.round(11-d*1.3-R()*3));F(x,12-h,1,h,'#e85a20');if(h>3)F(x,12-h+2,1,h-2,'#ffa030');if(h>6&&d<4)F(x,12-h+5,1,h-5,'#fff0a0')}}));
  T('p_brew',P(16,16,81,({F,P:p,R})=>{F(0,0,16,16,'#2e8a36');for(let i=0;i<10;i++){const x=(R()*15)|0,y=(R()*15)|0;F(x,y,2,2,'#6ad060');p(x,y,'#c8f8a0')}}),1);
  T('p_wheel',P(16,16,82,({g,F})=>{g.strokeStyle='#4a2e18';g.lineWidth=2;g.beginPath();g.arc(8,8,6.6,0,6.3);g.stroke();g.strokeStyle='#7a5232';g.lineWidth=1;g.beginPath();g.arc(8,8,5.6,3.6,5.6);g.stroke();
    g.strokeStyle='#5e3c24';g.lineWidth=1.4;for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.moveTo(8,8);g.lineTo(8+Math.cos(a)*6,8+Math.sin(a)*6);g.stroke()}F(6,6,4,4,'#2a1a10');F(7,7,1,1,'#8a8078')}));
  T('p_sack',P(16,16,83,({F,P:p,R})=>{F(0,0,16,16,'#c4b088');for(let y=0;y<16;y+=2)for(let x=(y>>1)%2;x<16;x+=2)p(x,y,'#b09c74');for(let i=0;i<12;i++)p((R()*16)|0,(R()*16)|0,'#dccaa4')}),1);
  T('p_barrel',P(16,16,84,({F})=>{for(let x=0;x<16;x+=4){F(x,0,4,16,(x>>2)%2?'#7a4e2c':'#8e5c36');F(x,0,1,16,'#4e3018');F(x+1,0,1,16,'#a06c40')}for(const y of[2,11]){F(0,y,16,2,'#46424c');F(0,y,16,1,'#7a7682')}}),1);
  T('p_kegs',P(16,16,85,({F})=>{for(let y=0;y<16;y+=4){F(0,y,16,4,(y>>2)%2?'#7a4e2c':'#8e5c36');F(0,y,16,1,'#4e3018')}for(const x of[2,12]){F(x,0,2,16,'#46424c');F(x,0,1,16,'#7a7682')}}),1);
  T('p_logE',P(8,8,86,({g,F})=>{F(0,0,8,8,'#5a3a20');g.fillStyle='#c09060';g.beginPath();g.arc(4,4,3.4,0,6.3);g.fill();g.strokeStyle='#9a6a40';g.lineWidth=1;g.beginPath();g.arc(4,4,1.8,0,6.3);g.stroke();F(4,4,1,1,'#7a5232')}));
  T('p_bark',P(16,8,87,({F,P:p,R})=>{F(0,0,16,8,'#5a3a22');for(let i=0;i<14;i++){const x=(R()*16)|0,y=(R()*8)|0;F(x,y,3+((R()*4)|0),1,R()<.5?'#3e2616':'#6e4a2c')}for(let i=0;i<4;i++)p((R()*16)|0,(R()*8)|0,'#5e7a34')}),1);
  T('p_cloth',P(8,8,88,({F,P:p})=>{F(0,0,8,8,'#6a4aa0');F(1,1,3,3,'#8a6ac0');F(5,4,2,3,'#c8a040');p(4,2,'#3a2860');p(4,3,'#3a2860');p(2,6,'#4a3480')}),1);
  T('p_straw',P(8,8,89,({F,P:p,R})=>{F(0,0,8,8,'#d4b45c');for(let i=0;i<14;i++)p((R()*8)|0,(R()*8)|0,R()<.5?'#b89440':'#ecd080')}),1);
  T('p_pot',P(8,8,90,({F})=>{F(0,0,8,8,'#b45634');F(0,0,8,2,'#d07a4a');F(0,2,8,1,'#8a3e22')}),1);
  T('p_rope',P(4,4,91,({F,P:p})=>{F(0,0,4,4,'#b8945c');p(0,0,'#8a6a3a');p(2,2,'#8a6a3a')}),1);
  T('p_paper',P(10,7,92,({F})=>{F(0,0,10,7,'#5a4030');F(1,1,8,5,'#ece4d0');F(2,3,6,1,'#c83a34')}));
  T('p_wicker',P(8,8,93,({F,P:p})=>{F(0,0,8,8,'#a88048');for(let y=0;y<8;y+=2)for(let x=(y>>1)%2*2;x<8;x+=4)F(x,y,2,1,'#7a5a30')}),1);
  T('p_leaf',P(8,8,94,({F,P:p,R})=>{F(0,0,8,8,'#3e7a3a');for(let i=0;i<10;i++)p((R()*8)|0,(R()*8)|0,R()<.6?'#5aa04a':['#e84a6a','#f0d040','#f4f0f0'][(R()*3)|0])}),1)}

// ---- shapes ----
const p3T=t=>B3.tex[t]||{w:16,h:16};
// a quad that shows its whole picture, whatever its size
function p3Q(M,tex,a,b,c,d,o){const t=p3T(tex);b3Q(M,tex,a,b,c,d,t.w,t.h,o)}
// a box with a picture on its front face (and the rest in another paint)
function p3BoxF(M,tex,front,x0,x1,h0,h1,z0,z1,o){b3Box(M,tex,x0,x1,h0,h1,z0,z1,o);p3Q(M,front,[x0,h0,z1+.3],[x1,h0,z1+.3],[x1,h1,z1+.3],[x0,h1,z1+.3],{ref:[(x0+x1)/2,(h0+h1)/2,z0]})}
// a stick from point a to point b, w thick
function p3Beam(M,tex,a,b,w,o){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(d[0],d[1],d[2])||1,n=d.map(v=>v/L);let u=Math.abs(n[1])>.9?[1,0,0]:[n[2],0,-n[0]];const ul=Math.hypot(u[0],u[1],u[2]);u=u.map(v=>v/ul*w/2);
  const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],C=(p,s,t)=>[p[0]+u[0]*s+v[0]*t,p[1]+u[1]*s+v[1]*t,p[2]+u[2]*s+v[2]*t],ref=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],O=Object.assign({ref},o||{});
  for(const[s0,t0,s1,t1]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])b3Q(M,tex,C(a,s0,t0),C(a,s1,t1),C(b,s1,t1),C(b,s0,t0),w,L,O);
  b3Q(M,tex,C(b,-1,-1),C(b,1,-1),C(b,1,1),C(b,-1,1),w,w,O)}
const p3Ring=(f,r)=>B3OCT.slice(0,8).map(t=>f(Math.cos(t)*r,Math.sin(t)*r));
// round things: lying along x, lying along z (ends to the lens), a disc facing the lens, a cone
function p3LogX(M,tex,end,x0,x1,hc,zc,r){const ref=[(x0+x1)/2,hc,zc],F=r*B3S8;
  for(let i=0;i<8;i++){const a=B3OCT[i],b=B3OCT[i+1],Pp=(x,t)=>[x,hc+r*Math.sin(t),zc+r*Math.cos(t)];b3Q(M,tex,Pp(x0,a),Pp(x1,a),Pp(x1,b),Pp(x0,b),x1-x0,F,{ref})}
  if(end){const t=p3T(end);for(const x of[x0,x1]){const pts=p3Ring((c,s)=>[x,hc+s,zc+c],r);b3Face(M,end,pts,pts.map(p=>[(p[2]-zc+r)/(2*r)*t.w,(p[1]-hc+r)/(2*r)*t.h]),t.w,t.h,{ref,ol:false})}}}
function p3LogZ(M,tex,end,cx,hc,z0,z1,r){const ref=[cx,hc,(z0+z1)/2],F=r*B3S8;
  for(let i=0;i<8;i++){const a=B3OCT[i],b=B3OCT[i+1],Pp=(z,t)=>[cx+r*Math.cos(t),hc+r*Math.sin(t),z];b3Q(M,tex,Pp(z1,a),Pp(z0,a),Pp(z0,b),Pp(z1,b),z1-z0,F,{ref})}
  if(end){const t=p3T(end);for(const z of[z0,z1]){const pts=p3Ring((c,s)=>[cx+c,hc+s,z],r);b3Face(M,end,pts,pts.map(p=>[(p[0]-cx+r)/(2*r)*t.w,(p[1]-hc+r)/(2*r)*t.h]),t.w,t.h,{ref,ol:false})}}}
function p3Disc(M,tex,cx,hc,z,r,back){const t=p3T(tex),pts=p3Ring((c,s)=>[cx+c,hc+s,z],r);b3Face(M,tex,pts,pts.map(p=>[(p[0]-cx+r)/(2*r)*t.w,(p[1]-hc+r)/(2*r)*t.h]),t.w,t.h,{ref:[cx,hc,z+(back?8:-8)],ol:false})}
function p3Drum(M,tex,lid,cx,zc,r0,r1,h0,h1){b3Prism(M,tex,cx,zc,r0,r1,h0,h1);if(lid)b3OctLid(M,lid,cx,zc,r1,h1)}
// a pointed top on a square post (stakes)
function p3Tip(M,tex,x,z,w,h0,h1){const a=[x-w/2,h0,z+w/2],b=[x+w/2,h0,z+w/2],c=[x+w/2,h0,z-w/2],d=[x-w/2,h0,z-w/2],t=[x,h1,z],ref=[x,h0-4,z];
  for(const[p,q]of[[a,b],[b,c],[c,d],[d,a]])b3Face(M,tex,[p,q,t],[[0,0],[w,0],[w/2,h1-h0]],w,h1-h0,{ref})}
const p3Post=(M,tex,x,z,w,h0,h1)=>b3Box(M,tex,x-w/2,x+w/2,h0,h1,z-w/2,z+w/2,{});

// ---- the models; f: x (middle), z (front foot), s (1, or -1 when the sprite is mirrored) ----
const P3KIND={
  stall(M,{x,z,s}){const x0=x-17,x1=x+17,zf=z-2,zb=z-24;
    for(const xp of[x0+1,x1-1])for(const zp of[zb+1,zf-1])p3Post(M,'wood',xp,zp,2.4,0,zp>zb+1?30:36);
    b3Box(M,'planks',x0+1,x1-1,0,13,zf-12,zf-1,{top:'woodL'});b3Box(M,'planks',x0+1,x1-1,0,34,zb,zb+2,{top:'woodL'});
    b3Box(M,'woodL',x0+2,x1-2,22,23.5,zb+2,zb+7,{});for(let i=0;i<5;i++){const bx=x0+6+i*5.6;b3Box(M,'p_b'+((i*(s>0?2:3))%5),bx-1.4,bx+1.4,23.5,29,zb+3,zb+6,{})}
    for(let i=0;i<4;i++){const bx=x0+5+i*5.4;b3Box(M,'p_b'+((i+1)%5),bx-1.6,bx+1.6,13,20,zf-8,zf-4.5,{})}
    b3Box(M,'p_wicker',x1-12,x1-3,13,16.5,zf-11,zf-4,{top:'p_fruit'});
    const fa=[x0-2,29,zf+8],fb=[x1+2,29,zf+8],ba=[x0-2,37,zb-2],bb=[x1+2,37,zb-2];b3Q(M,'p_awn',fa,fb,bb,ba,x1-x0+4,b3Len(fa,ba),{ref:[x,0,z-12]});
    b3Q(M,'p_val',[x0-2,24,zf+8],[x1+2,24,zf+8],fb,fa,x1-x0+4,8,{ref:[x,26,z-12]});
    for(const xs of[x0-2,x1+2])b3Q(M,'p_val',[xs,24,zb-2],[xs,24,zf+8],[xs,29,zf+8],[xs,29,zb-2],zf-zb+10,8,{ref:[x,26,z-12]})},
  well(M,{x,z}){const zc=z-13;p3Drum(M,'stone','stoneD',x,zc,13.5,13,0,12);b3OctLid(M,'p_water',x,zc,10.5,12.3);
    for(const s of[-1,1])p3Post(M,'wood',x+s*12,zc,2.6,12,37);p3LogX(M,'woodL','p_logE',x-13,x+13,29,zc,1.8);
    b3Box(M,'p_rope',x-.5,x+.5,19,29,zc-.5,zc+.5,{});p3Drum(M,'wood','p_water',x,zc,2.8,3.3,15,20);b3Box(M,'p_iron',x-3.4,x+3.4,19.3,20,zc-3.4,zc+3.4,{top:false});
    b3Box(M,'wood',x+13,x+15.5,28.4,29.6,zc-.6,zc+.6,{});b3Box(M,'wood',x+15,x+16,24,29.6,zc-.6,zc+.6,{});
    b3Gable(M,{x0:x-14,x1:x+14,z0:zc-9,z1:zc+9,H:37,rise:9,ov:2.5,tex:'tile',ridge:'ridge',gtex:'wood'})},
  clocktower(M,{x,z}){const zc=z-14,r=10,top=46;M.lean=-.15;// the clock tower leans left (C01.3)
    for(const sx of[-1,1])for(const sz of[-1,1])p3Beam(M,'wood',[x+sx*(r+2),0,zc+sz*(r+2)],[x+sx*(r-1),top,zc+sz*(r-1)],2.6);
    for(const sz of[-1,1]){const zz=zc+sz*(r+.5);p3Beam(M,'woodL',[x-r,6,zz],[x+r,top-8,zz],1.4);p3Beam(M,'woodL',[x+r,6,zz],[x-r,top-8,zz],1.4)}
    for(const sx of[-1,1]){const xx=x+sx*(r+.5);p3Beam(M,'woodL',[xx,6,zc-r],[xx,top-8,zc+r],1.4);p3Beam(M,'woodL',[xx,6,zc+r],[xx,top-8,zc-r],1.4)}
    for(const s of[-1,1])p3Beam(M,'wood',[x+s*4,0,zc+r+5],[x+s*4,top,zc+r+1],1.4);for(let h=4;h<top;h+=5)b3Box(M,'woodL',x-4,x+4,h,h+1,zc+r+5-h*4/top-.5,zc+r+5-h*4/top+.5,{});
    b3Box(M,'woodL',x-r-3,x+r+3,top,top+3,zc-r-3,zc+r+3,{});
    for(const sx of[-1,1])for(const sz of[-1,1])p3Post(M,'wood',x+sx*(r+2),zc+sz*(r+2),1.5,top+3,top+9);
    for(const sz of[-1,1])b3Box(M,'woodL',x-r-2.5,x+r+2.5,top+8,top+9,zc+sz*(r+2)-.5,zc+sz*(r+2)+.5,{});for(const sx of[-1,1])b3Box(M,'woodL',x+sx*(r+2)-.5,x+sx*(r+2)+.5,top+8,top+9,zc-r-2,zc+r+2,{});
    b3Walls(M,'planks',x-r+1,x+r-1,top+3,top+19,zc-r+1,zc+r-1);p3Q(M,'p_clock',[x-6,top+5,zc+r-.4],[x+6,top+5,zc+r-.4],[x+6,top+17,zc+r-.4],[x-6,top+17,zc+r-.4],{ref:[x,top+10,zc]});
    for(const s of[-1,1])b3On(M,'winS',s<0?'l':'r',x+s*(r-1),zc,top+6,8,10,{ref:[x,top+10,zc]});(M.wins||(M.wins=[])).push([x-r+1,top+11,zc],[x+r-1,top+11,zc]);
    b3Hip(M,{x0:x-r+1,x1:x+r-1,z0:zc-r+1,z1:zc+r-1,H:top+19,rise:14,ov:4,tex:'tile'});b3Box(M,'p_iron',x-.6,x+.6,top+33,top+39,zc-.6,zc+.6,{})},
  totem(M,{x,z}){const zc=z-8;for(const s of[-1,1])p3Post(M,'wood',x+s*13,zc,3,0,35);b3Box(M,'wood',x-16,x+16,31,34.5,zc-2,zc+2,{top:'woodL'});b3Box(M,'woodL',x-13,x+13,1,3,zc-1.5,zc+1.5,{});
    for(const cx of[x-6,x+6]){b3Box(M,'p_rope',cx-.4,cx+.4,6,31,zc-.4,zc+.4,{});for(const h of[24,15,6])p3BoxF(M,'p_bone','p_skull',cx-3,cx+3,h,h+6,zc-3,zc+2.6,{})}
    b3Box(M,'wood',x+13,x+19,30,31.5,zc-.6,zc+.6,{});b3Box(M,'p_rope',x+17.6,x+18.4,26,30,zc-.4,zc+.4,{});b3Box(M,'lantern',x+15.5,x+20.5,18,26,zc-2.5,zc+2.5,{sh:2});b3Box(M,'p_iron',x+15,x+21,26,27,zc-3,zc+3,{});
    (M.wins||(M.wins=[])).push([x+18,22,zc+3])},
  board(M,{x,z}){const zc=z-6;for(const s of[-1,1])p3Post(M,'wood',x+s*11,zc,2.6,0,27);b3Box(M,'woodL',x-13,x+13,9,27,zc-1.4,zc+1.4,{});
    p3Q(M,'p_notice',[x-12,10,zc+1.7],[x+12,10,zc+1.7],[x+12,26,zc+1.7],[x-12,26,zc+1.7],{ref:[x,18,zc-6]});
    b3Q(M,'shingle',[x-15,27,zc+4],[x+15,27,zc+4],[x+15,31,zc-2],[x-15,31,zc-2],30,6,{ref:[x,20,zc]});b3Box(M,'woodL',x-13,x+13,8,9.4,zc-1.4,zc+3.4,{})},
  bench(M,{x,z,s}){const zc=z-8;b3Box(M,'woodL',x-13,x+13,11,13.5,zc-6,zc+6,{});for(const sx of[-1,1])for(const sz of[-1,1])p3Post(M,'wood',x+sx*11,zc+sz*4.5,2.2,0,11);
    b3Box(M,'woodL',x-11,x+11,3,4.5,zc-4,zc+4,{});const v=x-s*7;b3Box(M,'p_iron',v-3.5,v+3.5,13.5,17.5,zc-3,zc+2,{});b3Box(M,'p_iron',v-4.5,v+4.5,17.5,19,zc-2,zc+1,{});
    p3Beam(M,'woodL',[x+s*1,14,zc+3],[x+s*8,14,zc-1],1.2);b3Box(M,'p_iron',x+s*8-1.6,x+s*8+1.6,13.5,16.5,zc-2.5,zc+.5,{});b3Box(M,'p_b3',x+s*10-1.6,x+s*10+1.6,13.5,18,zc+1,zc+4,{})},
  lamp(M,{x,z,s}){const zc=z-3,px=x-s*2.5;b3Box(M,'p_iron',px-2.2,px+2.2,0,3,zc-2.2,zc+2.2,{});p3Post(M,'p_iron',px,zc,1.6,3,29);b3Box(M,'p_iron',Math.min(px,px+s*6)-.8,Math.max(px,px+s*6)+.8,27.5,29,zc-.8,zc+.8,{});
    const lx=px+s*5.5;b3Box(M,'p_rope',lx-.3,lx+.3,25.5,27.5,zc-.3,zc+.3,{});b3Box(M,'lantern',lx-2.6,lx+2.6,18,25.5,zc-2.6,zc+2.6,{sh:2});b3Box(M,'p_iron',lx-3.2,lx+3.2,25.5,26.5,zc-3.2,zc+3.2,{});b3Box(M,'p_iron',lx-2,lx+2,17.2,18,zc-2,zc+2,{})},
  crate(M,{x,z}){b3Box(M,'p_crate',x-7,x+7,0,14,z-15,z-1,{})},
  cauldron(M,{x,z}){const zc=z-9;for(const[a,b]of[[-1,1],[1,1],[0,-1]])p3Beam(M,'p_iron',[x+a*11,0,zc+b*9],[x+a*3,22,zc+b*2],1.4);
    p3LogX(M,'p_bark','p_logE',x-7,x+7,1.6,zc+2,1.6);p3LogZ(M,'p_bark','p_logE',x,1.6,zc-5,zc+6,1.5);
    p3Q(M,'p_fire',[x-7,1,zc],[x+7,1,zc],[x+7,9,zc],[x-7,9,zc],{sh:2});p3Q(M,'p_fire',[x,1,zc-7],[x,1,zc+7],[x,9,zc+7],[x,9,zc-7],{sh:2});
    p3Drum(M,'p_iron',null,x,zc,6.5,9.5,6,11);p3Drum(M,'p_iron',null,x,zc,9.5,8.4,11,16);b3OctLid(M,'p_brew',x,zc,7.6,15.6);M.brew=[x,16,zc];M.fire=[[x,5,zc+4]]},
  hay(M,{x,z}){b3Box(M,'p_hay',x-9,x+9,0,10,z-15,z-1,{});for(const bx of[x-4.5,x+4.5])b3Box(M,'p_rope',bx-.6,bx+.6,-.1,10.3,z-15.3,z-.7,{})},
  sign(M,{x,z,s}){const zc=z-3;p3Post(M,'wood',x,zc,2.4,0,19);
    const arrow=(h,dir,len)=>{const x0=x-dir*3,x1=x+dir*len;b3Box(M,'woodL',Math.min(x0,x1),Math.max(x0,x1),h,h+4,zc+1,zc+2.6,{});b3Face(M,'woodL',[[x1,h,zc+2.6],[x1+dir*3,h+2,zc+2.6],[x1,h+4,zc+2.6]],[[0,0],[3,2],[0,4]],3,4,{ref:[x,h,zc-4]});
      b3Face(M,'woodL',[[x1,h,zc+1],[x1+dir*3,h+2,zc+1],[x1,h+4,zc+1]],[[0,0],[3,2],[0,4]],3,4,{ref:[x,h,zc+8]})};arrow(13,s,8);arrow(7,-s,6)},
  // a fence runs across (rails left to right) or away from the lens (rails front to back), as its neighbours do; a corner does both
  fence(M,{x,z,run}){const zc=z-3;if(run!=='v'){for(const s of[-1,1]){p3Post(M,'wood',x+s*11,zc,2.4,0,14);p3Tip(M,'wood',x+s*11,zc,2.4,14,15.5)}for(const h of[4,9.5])b3Box(M,'woodL',x-13,x+13,h,h+2,zc-.7,zc+.7,{})}
    if(run==='v'||run==='hv'){const z0=z-25,z1=z-1;for(const zz of[z0+1.5,z1-1.5]){p3Post(M,'wood',x,zz,2.4,0,14);p3Tip(M,'wood',x,zz,2.4,14,15.5)}for(const h of[4,9.5])b3Box(M,'woodL',x-.7,x+.7,h,h+2,z0,z1,{})}},
  barricade(M,{x,z}){const zc=z-6;for(let i=0;i<5;i++){const sx=x-12+i*6,lean=(i%2?1:-1)*.6;p3Beam(M,'wood',[sx,0,zc],[sx+lean,18,zc],2.6);p3Tip(M,'woodL',sx+lean,zc,2.6,18,22.5)}
    p3Beam(M,'woodL',[x-14,3,zc+2],[x+14,17,zc+2],2.2);p3Beam(M,'woodL',[x+14,3,zc+2.6],[x-14,17,zc+2.6],2.2);p3Q(M,'p_paper',[x-5,8,zc+4.2],[x+5,8,zc+4.2],[x+5,15,zc+4.2],[x-5,15,zc+4.2],{ref:[x,10,zc]})},
  tollgate(M,{x,z}){const zc=z-5;for(const s of[-1,1]){b3Box(M,'stoneD',x+s*13-2.5,x+s*13+2.5,0,32,zc-3,zc+3,{top:'stone'});b3Box(M,'stone',x+s*13-3.2,x+s*13+3.2,32,34,zc-3.6,zc+3.6,{})}
    b3Q(M,'p_bars',[x-10.5,0,zc],[x+10.5,0,zc],[x+10.5,30,zc],[x-10.5,30,zc],21,30,{ref:[x,15,zc-6]});b3Box(M,'p_iron',x-11,x+11,29,32,zc-1,zc+1,{});
    for(let i=0;i<5;i++)p3Tip(M,'p_iron',x-8+i*4,zc,1.4,-2,.5)},
  cart(M,{x,z,s}){const zc=z-11,X=d=>x+s*d,x0=Math.min(X(-15),X(9)),x1=Math.max(X(-15),X(9));b3Walls(M,'planks',x0,x1,8,16,zc-8,zc+8);b3Q(M,'woodL',[x0,9,zc+8],[x1,9,zc+8],[x1,9,zc-8],[x0,9,zc-8],x1-x0,8,{});
    b3Box(M,'wood',x0-.5,x1+.5,15,16.5,zc-8.5,zc+8.5,{top:'woodL',noBack:false});p3LogZ(M,'p_iron',null,X(-4),8,zc-10,zc+10,1);
    for(const sz of[-1,1]){p3Disc(M,'p_wheel',X(-4),8,zc+sz*10.2,8,sz<0);p3Disc(M,'p_wheel',X(-4),8,zc+sz*9.6,8,sz>0)}
    for(const sz of[-1,1])p3Beam(M,'wood',[X(9),10,zc+sz*5],[X(22),3,zc+sz*4],1.6);b3Box(M,'p_sack',Math.min(X(-12),X(-3)),Math.max(X(-12),X(-3)),16,22,zc-4,zc+3,{});
    b3Box(M,'p_sack',Math.min(X(-1),X(6)),Math.max(X(-1),X(6)),16,20,zc-5,zc+2,{});p3Post(M,'wood',X(9),zc+5,1.6,0,10);p3Post(M,'wood',X(9),zc-5,1.6,0,10)},
  // the small things the decor rules scatter
  barrel(M,{x,z}){const zc=z-6;p3Drum(M,'p_barrel',null,x,zc,4.8,5.6,0,6.5);p3Drum(M,'p_barrel','woodL',x,zc,5.6,4.8,6.5,13)},
  keg(M,{x,z}){p3LogX(M,'p_kegs','woodL',x-6,x+6,4.6,z-6,4.4);b3Box(M,'wood',x-5,x-3,0,1.6,z-10,z-2,{});b3Box(M,'wood',x+3,x+5,0,1.6,z-10,z-2,{})},
  bucket(M,{x,z}){p3Drum(M,'wood','p_water',x,z-4,3.2,3.8,0,6);b3Box(M,'p_iron',x-3.9,x+3.9,1.5,2.2,z-7.9,z-.1,{top:false})},
  basket(M,{x,z}){p3Drum(M,'p_wicker','p_fruit',x,z-5,3.6,4.8,0,5.5)},
  sacks(M,{x,z,s}){b3Box(M,'p_sack',x-7,x,0,8,z-10,z-2,{});b3Box(M,'p_sack',x-5.5,x-1.5,8,9.5,z-8,z-4,{});b3Box(M,'p_sack',x,x+6.5,0,10,z-11,z-3,{});b3Box(M,'p_rope',x+1.5,x+5,10,11.5,z-9,z-5,{})},
  wood(M,{x,z}){const zb=z-14,zf=z-2;for(let i=0;i<3;i++)p3LogZ(M,'p_bark','p_logE',x-6+i*6,2.6,zb,zf,2.6);for(let i=0;i<2;i++)p3LogZ(M,'p_bark','p_logE',x-3+i*6,7.4,zb+1,zf,2.6);p3LogZ(M,'p_bark','p_logE',x,12.2,zb+2,zf,2.6)},
  log(M,{x,z}){p3LogX(M,'p_bark','p_logE',x-8.5,x+8.5,3.4,z-5,3.4)},
  block(M,{x,z,s}){const zc=z-6;p3Drum(M,'p_bark','p_logE',x,zc,5.6,5,0,7);p3Beam(M,'woodL',[x-s*1,7,zc],[x+s*6,15,zc+2],1.2);b3Box(M,'p_iron',x-s*2-2,x-s*2+2,6,9,zc-1.5,zc+1,{})},
  pot0(M,{x,z}){p3Drum(M,'p_pot','p_leaf',x,z-3.5,2.4,3.4,0,5)},
  pot2(M,{x,z}){p3Drum(M,'p_pot','p_leaf',x,z-3.5,2.4,3.4,0,5)},
  crateS(M,{x,z}){b3Box(M,'p_crate',x-5,x+5,0,10,z-11,z-1,{})},
  scare(M,{x,z,s}){const zc=z-4;p3Post(M,'wood',x,zc,1.8,0,22);b3Box(M,'wood',x-9,x+9,16.5,18,zc-.7,zc+.7,{});b3Box(M,'p_cloth',x-4.5,x+4.5,8,18.5,zc-2,zc+2,{});
    for(const sx of[-1,1])b3Box(M,'p_cloth',x+sx*4.5,x+sx*8.5,15.5,18.8,zc-1.4,zc+1.4,{});for(const sx of[-1,1])b3Box(M,'p_straw',x+sx*8.5-(sx>0?0:1.5),x+sx*8.5+(sx>0?1.5:0),14,17,zc-1,zc+1,{});
    p3BoxF(M,'p_sack','p_sack',x-2.5,x+2.5,18.5,23.5,zc-2.4,zc+2.4,{});b3Box(M,'p_straw',x-5,x+5,23.5,24.3,zc-4,zc+4,{});b3Box(M,'p_straw',x-2.8,x+2.8,24.3,27,zc-2.6,zc+2.6,{})},
  spit(M,{x,z}){const zc=z-5;for(const sx of[-1,1]){p3Beam(M,'wood',[x+sx*7,0,zc+1],[x+sx*6,11,zc],1.4);p3Beam(M,'wood',[x+sx*6,9,zc],[x+sx*4.8,12,zc],1)}p3LogX(M,'woodL',null,x-8,x+8,10.5,zc,.7);
    p3LogX(M,'p_bark','p_logE',x-4,x+4,1.4,zc+1,1.4);p3Q(M,'p_fire',[x-4,1,zc],[x+4,1,zc],[x+4,7,zc],[x-4,7,zc],{sh:2});M.fire=[[x,4,zc+3]]}};
// kinds that join up with their neighbours
const P3RUN=new Set(['fence']);
// which way a piece runs, by the neighbours of its own kind: across, away from the lens, or both at a corner
function p3Run(o){const at=(dx,dy)=>props.some(q=>q.kind===o.kind&&q.tx===o.tx+dx&&q.ty===o.ty+dy)||fprops.some(q=>q.kind===o.kind&&q.tx===o.tx+dx&&q.ty===o.ty+dy),h=at(-1,0)||at(1,0),v=at(0,-1)||at(0,1);return v?(h?(at(0,-1)?'hv':'h'):'v'):'h'}
const P3CLUT={barrel:1,keg:1,bucket:1,basket:1,sacks:1,wood:1,log:1,block:1,pot0:1,pot2:1,crate:'crateS',scare:1,spit:1};

// ---- making, keeping and drawing them ----
// the model for a prop or a piece of clutter, or null; made once, the first time the 3D camera needs it
function p3Get(o,clut){if(o.m3M!==undefined)return o.m3M;o.m3M=null;if(!C3MAPS.has(cur.id)||!b3Init())return null;
  let kind=clut?P3CLUT[o.n]:o.m3k||o.kind;if(kind===1)kind=o.n;const fn=kind&&P3KIND[kind];if(!fn)return null;
  const q3=o.m3o||{},f={x:0,z:0,s:o.flip?-1:1,v:q3.v||0,up:o.up!=null?o.up:cur.rise?Math.round(riseAt(o.x,o.y)*2)/2:0};
  if(P3RUN.has(kind))f.run=p3Run(o);
  o.m3M=b3Place(b3Mesh('p|'+kind+'|'+f.s+'|'+(f.run||'')+'|'+f.v,fn,f),o.x,o.y*B3.k,q3.rot,b3Dyes(q3.dye));if(o.m3M&&KTPROP[kind])o.m3M.bare=1;o.p3=clut?'clut':'prop';return o.m3M}
// drawn in the 3D camera's stack, once the model is on screen: the grass at its foot, its click box, a lantern's light
function p3After(o,r){rmFlames(o.m3M);if(o.hit&&r)o.hit(r);if(o.p3==='prop'){const im=frameOf(o.img,o.tx);if(o.foot&&trnFootOn(o.foot))blit(o.foot,o.x,o.y+1);if(r&&im)hits.push({x:o.x-im.width/2,y:o.y-im.height,w:im.width,h:im.height,ref:{t:'prop',o},prop:1,sx:r.sx,sy:r.sy,sw:r.sw,sh:r.sh})}
  const M=o.m3M;if(M.wins&&(1-ambient()>.25||rmReady())){const a=(rmReady()?.4:Math.min(.75,(1-ambient()-.25)*1.1))*(.9+.1*Math.sin(T*7+o.x));for(const w of M.wins){const P=b3Proj(w);if(P)(C3.sg||(C3.sg=[])).push([P[0],P[1],a,b3Sc(w)*.7])}}}
// soft contact shade on the ground under every model, so nothing floats (into the ground layer, before it is laid down)
function p3AO(ctx){const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(10,8,14,1)');g.addColorStop(.55,'rgba(10,8,14,.55)');g.addColorStop(1,'rgba(10,8,14,0)');ctx.save();ctx.fillStyle=g;
  const blob=(cx,cy,rx,ry,a)=>{ctx.save();ctx.translate(cx,cy);ctx.scale(rx,ry);ctx.globalAlpha=a;ctx.fillRect(-1,-1,2,2);ctx.restore()};
  for(const p of props){if(!p.m3M||p.nocast||!seen[p.ty][p.tx])continue;const im=frameOf(p.img,p.tx);if(im)blob(p.x,p.y-4,im.width*.62,7,.34)}
  for(const c of clutter)if(c.m3M){const im=Array.isArray(c.img)?c.img[0]:c.img;if(im)blob(c.x,c.y-3,im.width*.6+2,4.5,.32)}
  for(const b of bldgs)if(b.m3M)blob(b.px,b.py-TH*.8,b.wt*TW*.62,TH*1.6,.3);
  ctx.restore()}
