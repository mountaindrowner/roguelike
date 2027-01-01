// ================= UNDER THE ROOTS (C04.1) =================
// The quiet way into Mudgrin's Keep. East off the toll road: the Lantern Stumps market, where Sorrel lends a covered
// glow bowl; the dry stream bed, where a bear is lifting a root off a patch of crushed fungus; the old culvert under
// the keep wall, where the bowl shows a drain at the height of a child's shoulders; and the old laundry inside.
// Flags: bowl (he carries the glow bowl) · mossRoot 'helped' | 'alone' · rtT (the clock when he first came)
//        drainOpen (the cloth is out) · keepRoute 'roots' (he came in this way first) · rtOut (he has been through)
// The Capwood and the keep are not redrawn: the keep gets one hatch, put down when it loads.
const RT={limb:[32,12],bear:[30,12],end:[34,12],aside:[32,14],arch:[37,4],drain:[10,2],hatch:[1,19],sorrel:[12,8]};
const RTS={u:0,st:0,car:0,lid:0,cust:0,t:0};   // u: how far the limb is off the ground (0..1) · st: a scene is running · lid: the bowl is open
const RTBED=[[37,4],[37,7],[35,10],[33,12],[29,12],[26,14],[24,18],[23,23]];
const rtSeg=(px,py,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-a[0]-dx*t,py-a[1]-dy*t)};
const rtBedD=(x,y)=>{let d=99;for(let i=0;i<RTBED.length-1;i++)d=Math.min(d,rtSeg(x,y,RTBED[i],RTBED[i+1]));return d};
const rtOn=id=>!!cur&&cur.id===(id||'roots');
const rtN=id=>npcs.find(n=>n.id===id&&!n.gone);

// ---------- textures ----------
{const t0=p3Textures;p3Textures=function(){t0();const P=b3Paint;
 // the keep's outer wall: big courses, green where the damp climbs it, a tide line where the stream used to stand
 b3Tex('rt_keep',P(32,64,771,({F,P:p,R})=>{const B=['#5a5860','#62606a','#54525a','#686670','#5e5c66'];
   for(let y=0,r=0;y<64;y+=8,r++){const o=r%2?8:0;for(let x=-8;x<32;x+=16){const c=B[(R()*B.length)|0];F(x+o,y,16,8,c);F(x+o,y,16,1,b3C(c,1.16));F(x+o,y+7,16,1,'#2e2c34');F(x+o+15,y,1,8,'#34323a')}}
   for(let i=0;i<150;i++)p(R()*32|0,R()*64|0,R()<.5?'#4c4a52':'#747280');
   for(let x=0;x<32;x++){const h=6+Math.sin(x*.6)*3+R()*4|0;for(let k=0;k<h;k++)if(R()<.8-k/h*.6)p(x,63-k,k<3?'#3e5a34':R()<.5?'#4a6a3a':'#5a7c44')}
   for(let x=0;x<32;x++)if(R()<.8)p(x,46+(Math.sin(x*.4)*1.5|0),'#8a8890');
   for(let i=0;i<5;i++){let x=R()*32|0;const y=8+R()*20|0,h=8+R()*18|0;for(let k=0;k<h;k++){if(R()<.25)x+=R()<.5?1:-1;p(x,y+k,'#3a3840')}}}),1);
 b3Tex('rt_dark',P(8,8,772,({F})=>{F(0,0,8,8,'#07060a')}),1);
 // the rag in the drain: laundry cloth, gone grey
 b3Tex('rt_rag',P(16,16,773,({F,P:p,R})=>{F(0,0,16,16,'#b8b0a4');for(let i=0;i<70;i++)p(R()*16|0,R()*16|0,R()<.5?'#a49c90':'#cac2b6');for(let x=2;x<16;x+=5)F(x,0,1,16,'#8e867c');for(let i=0;i<10;i++)p(R()*16|0,R()*16|0,'#6e6a62')}),1);
 // a conscript's rag: a strip of toll-guard stripe
 b3Tex('rt_mark',P(8,16,774,({F})=>{F(0,0,8,16,'#e8e0cc');for(let y=1;y<16;y+=4)F(0,y,8,2,'#b83a2c')}),1);
 b3Tex('rt_cap',P(16,16,775,({F,P:p,R})=>{F(0,0,16,16,'#58c8c0');for(let i=0;i<60;i++)p(R()*16|0,R()*16|0,R()<.5?'#8ae8dc':'#3aa8a4');for(let i=0;i<8;i++)p(R()*16|0,R()*16|0,'#e0fff8')}),1);
 b3Tex('rt_copper',P(16,16,776,({F,P:p,R})=>{F(0,0,16,16,'#a8623a');for(let i=0;i<70;i++)p(R()*16|0,R()*16|0,R()<.5?'#96542e':'#c07a48');for(let i=0;i<26;i++)p(R()*16|0,R()*16|0,R()<.6?'#5a9a84':'#7ab8a0');F(0,0,16,1,'#d89a62');F(0,15,16,1,'#5e3420')}),1);
 b3Tex('rt_soap',P(8,8,777,({F,P:p})=>{F(0,0,8,8,'#d8cc9a');F(0,0,8,1,'#f0e8c0');F(0,7,8,1,'#a89a68');p(2,3,'#b8aa78');p(5,4,'#b8aa78')}),1)};
 Object.assign(B3MAT,{rt_keep:5,rt_dark:0,rt_rag:8,rt_mark:8,rt_cap:0,rt_copper:2,rt_soap:6})}

// ---------- the models ----------
ktMore({
 // a lantern, stood on whatever is under it (h: how high that is)
 rtlamp:{n:'A stump lantern',g:'Light',vs:2,f(M,{x,z,v,h}){const c=z-7,H=h==null?30:h,t=v?'k_lampB':'lantern';kbx(M,'p_iron',x,c,7,7,H,H+1.4);kbx(M,t,x,c,5,5,H+1.4,H+9.4,{sh:2.2});for(const a of[-1,1])for(const b of[-1,1])kbx(M,'p_iron',x+a*2.7,c+b*2.7,.9,.9,H+1.4,H+9.4);
   p3Tip(M,'p_iron',x,c,8,H+9.4,H+13);p3Beam(M,'p_iron',[x-2,H+13,c],[x,H+16,c],.7);p3Beam(M,'p_iron',[x+2,H+13,c],[x,H+16,c],.7);kglow(M,x,H+5.5,c+3)}},
 // Sorrel's board: covered glow bowls, and one with the lid off
 rtbowls:{n:'Sorrel\'s bowls',g:'Stalls',big:1,vs:2,f(M,{x,z,v}){const c=z-7;for(const a of[-1,1]){p3Drum(M,'p_bark','p_logE',x+a*15,c,4.6,4.2,0,11)}kbx(M,'woodL',x,c,42,11,11,13);
   // the bowls: clay, with a wicker lid tied down
   [-15,-7,9,16].forEach((a,i)=>{if(v&&i===1)return;p3Drum(M,'p_pot','p_wicker',x+a,c+(i%2?1:-1),2.7,3.3,13,17.4);kbx(M,'p_rope',x+a,c+(i%2?1:-1),7,.8,16.2,16.9)});
   p3Drum(M,'p_pot','rt_cap',x+1,c,3,3.7,13,17);kglow(M,x+1,18,c+1);
   // a crook, with a net of caps hung up to keep
   p3Post(M,'p_iron',x+20,c-3,1.2,0,34);p3Beam(M,'p_iron',[x+20,34,c-3],[x+14,36,c-3],1);p3Beam(M,'p_iron',[x+14,36,c-3],[x+13,31,c-3],.9);p3Drum(M,'rt_cap','rt_cap',x+13,c-3,2.6,1.4,25,31);kglow(M,x+13,28,c-1)}},
 // the salve stall: jars on a cut stump, bunches drying over it
 rtsalve:{n:'The salve stall',g:'Stalls',big:1,f(M,{x,z}){const c=z-7;p3Drum(M,'p_bark','p_logE',x,c,9,8.4,0,13);for(const[a,b,h,t]of[[-4,-2,5,'p_brew'],[1,-3,7,'p_pot'],[5,1,4,'p_brew'],[-2,3,4,'p_pot'],[3,4,3,'rt_soap']]){p3Drum(M,t,t==='rt_soap'?'rt_soap':'p_cloth',x+a,c+b,1.7,1.9,13,13+h)}
   for(const a of[-17,17])p3Post(M,'wood',x+a,c-5,1.8,0,37);p3Beam(M,'wood',[x-18,36,c-5],[x+18,36,c-5],1.6);for(let i=0;i<6;i++){const X=x-14+i*5.6;p3Beam(M,'p_rope',[X,36,c-5],[X,31,c-5],.5);kbx(M,i%2?'p_leaf':'k_hedge',X,c-5,3,2.4,25-(i%3),31)}
   kbx(M,'p_awn',x,c-9,40,2,36,37.5);kbx(M,'p_crate',x+15,c+3,8,7,0,7)}},
 // wicks and oil, sold off a barrow that has not moved in years
 rtoil:{n:'Wicks and oil',g:'Stalls',big:1,f(M,{x,z}){const c=z-7;kbx(M,'wood',x,c,30,12,8,10);for(const a of[-13,13])kbx(M,'woodL',x+a,c,2,12,10,15);kbx(M,'woodL',x,c-5.5,28,1.4,10,15);p3Disc(M,'p_wheel',x-9,6,c+6.6,6);p3Disc(M,'p_wheel',x-9,6,c-6.6,6,1);p3Post(M,'wood',x+12,c+4,2,0,8);p3Post(M,'wood',x+12,c-4,2,0,8);
   for(const[a,b,h]of[[-8,0,8],[-2,-2,10],[4,1,7]])p3Drum(M,'p_pot','p_cloth',x+a,c+b,2.4,2.9,10,10+h);for(let i=0;i<3;i++)p3Drum(M,'p_rope','p_rope',x+10,c,2.6-i*.3,2.6-i*.3,10+i*1.6,11.6+i*1.6);
   p3Post(M,'p_iron',x-15,c-4,1.2,0,36);p3Beam(M,'p_iron',[x-15,36,c-4],[x-10,37,c-4],1);kbx(M,'lantern',x-10,c-4,4.4,4.4,27,34,{sh:2.2});kbx(M,'p_iron',x-10,c-4,5.4,5.4,34,35);kglow(M,x-10,30,c-1)}},
 // the keep wall, five tiles of it. v1 has the culvert the stream used to leave by
 rtwall:{n:'The keep wall',g:'Runs',big:1,vs:2,f(M,{x,z,v}){const zf=z-3,zb=z-34,W=60,H=92;M.ref=[x,40,zb-40];
   const front=(x0,x1,h0,h1)=>p3Q(M,'rt_keep',[x0,h0,zf],[x1,h0,zf],[x1,h1,zf],[x0,h1,zf],{ref:[(x0+x1)/2,(h0+h1)/2,zf-50]});
   if(v){front(x-W,x-13,0,H);front(x+13,x+W,0,H);front(x-13,x+13,27,H);
     // the arch: a ring of long stones, the throat going back into the dark, one bar still standing
     for(let i=0;i<7;i++){const a0=Math.PI*i/7,a1=Math.PI*(i+1)/7,r0=13,r1=17.5,P0=[x-Math.cos(a0)*r0,14+Math.sin(a0)*r0,zf+1.2],P1=[x-Math.cos(a1)*r0,14+Math.sin(a1)*r0,zf+1.2],Q0=[x-Math.cos(a0)*r1,14+Math.sin(a0)*r1,zf+1.2],Q1=[x-Math.cos(a1)*r1,14+Math.sin(a1)*r1,zf+1.2];b3Q(M,i%2?'stone':'stoneD',P0,P1,Q1,Q0,8,8,{ref:[x,14,zf-40]})}
     for(const a of[-1,1])kbx(M,'stoneD',x+a*15.2,zf+.6,4.6,1.4,0,14);
     p3Q(M,'rt_dark',[x-13,0,zf-1],[x+13,0,zf-1],[x+13,27,zf-1],[x-13,27,zf-1],{ref:[x,13,zf-40]});kbx(M,'p_iron',x-5,zf+.4,1.3,1.3,0,24);kbx(M,'p_iron',x+6,zf+.4,1.3,1.3,15,26)}
   else front(x-W,x+W,0,H);
   b3Box(M,'rt_keep',x-W,x+W,H-1,H,zb,zf,{});kbx(M,'stoneD',x,zf+1,W*2,3,H-5,H-2);
   for(let i=0;i<5;i++){const X=x-W+12+i*24;kbx(M,'rt_keep',X,zf-3,13,8,H,H+10);kbx(M,'stone',X,zf-3,14,9,H+10,H+11.5)}
   // a buttress, so the wall is not one flat sheet
   if(!v){p3Q(M,'rt_keep',[x-9,0,zf+9],[x+9,0,zf+9],[x+7,58,zf+1],[x-7,58,zf+1],{ref:[x,30,zf-40]});for(const a of[-1,1])p3Q(M,'stoneD',[x+a*9,0,zf+9],[x+a*9,0,zf],[x+a*7,58,zf],[x+a*7,58,zf+1],{ref:[x,30,zf+4]})}}},
 // the drain in the culvert's back wall. v0: nothing to be seen · v1: stopped with cloth · v2: open. s: the conscript's rag is tied below it
 rtdrain:{n:'The laundry drain',g:'Indoors',vs:3,f(M,{x,z,v,s}){const w=z-21,hc=21;M.ref=[x,hc,w-40];
   if(v){for(let i=0;i<8;i++){const a0=Math.PI*2*i/8,a1=Math.PI*2*(i+1)/8,r0=8,r1=11.5,pt=(a,r)=>[x+Math.cos(a)*r,hc+Math.sin(a)*r,w+1.3];b3Q(M,i%2?'stone':'stoneD',pt(a0,r0),pt(a1,r0),pt(a1,r1),pt(a0,r1),8,8,{ref:[x,hc,w-40]})}
     p3Disc(M,'rt_dark',x,hc,w+1.1,8);
     if(v===1){p3Disc(M,'rt_rag',x,hc-.6,w+2.2,6.6);kbx(M,'rt_rag',x-2,w+3.2,6,2.4,hc-5,hc+3);kbx(M,'rt_rag',x+3,w+3,4,2,hc-8,hc-2);kbx(M,'sr_linen',x-4,w+3,3,1.6,hc-11,hc-5)}
     // the old lye has left a white tongue down the wall under it
     p3Q(M,'rt_soap',[x-3,2,w+.8],[x+3,2,w+.8],[x+2,hc-11,w+.8],[x-2,hc-11,w+.8],{ref:[x,8,w-40]})}
   if(s){kbx(M,'p_iron',x+10,w+1.4,1.2,1.2,hc+9,hc+11);kbx(M,'rt_mark',x+10,w+1.8,3.4,.6,hc-4,hc+10)}}},
 // the laundry
 rtcopper:{n:'The copper',g:'Indoors',big:1,f(M,{x,z}){const c=z-9;kbx(M,'k_brick',x,c,24,18,0,15);kbx(M,'stoneD',x,c,26,20,15,17);p3Drum(M,'rt_copper','p_water',x,c,8.6,9.4,17,23);kbx(M,'soot',x,c+9.2,9,.8,2,10);kbx(M,'p_iron',x,c+9.5,10,.6,10,11);
   p3Beam(M,'woodL',[x+7,23,c-2],[x+13,37,c-6],1.4)}},
 rtmangle:{n:'The mangle',g:'Indoors',big:1,f(M,{x,z}){const c=z-8;for(const a of[-9,9]){kbx(M,'p_iron',x+a,c,2,10,0,3);kbx(M,'p_iron',x+a,c,2,3,3,30)}kbx(M,'woodL',x,c,20,8,12,13.4);p3LogX(M,'wood','p_logE',x-8,x+8,20,c,2.6);p3LogX(M,'wood','p_logE',x-8,x+8,25.4,c,2.6);
   kbx(M,'p_iron',x,c,20,2,29,30.4);p3Post(M,'p_iron',x,c,1.4,30,35);kbx(M,'p_iron',x,c,8,1.4,35,36.2);p3Disc(M,'p_wheel',x+11.4,22,c,6.4);kbx(M,'wood',x+11.9,c+5,1.4,1.4,24,29);
   kbx(M,'sr_linen',x-2,c+2.6,9,.6,6,20)}},
 // the stone sink he climbs out of: its waste is the drain
 rtsink:{n:'The stone sink',g:'Indoors',big:1,vs:2,f(M,{x,z,v}){const c=z-9,w=z-21;for(const a of[-11,11])kbx(M,'k_brick',x+a,c,5,14,0,11);kbx(M,'stone',x,c,30,16,11,13);for(const a of[-14,14])kbx(M,'stone',x+a,c,2,16,13,19);for(const b of[-7,7])kbx(M,'stone',x,c+b,30,2,13,19);
   p3Disc(M,'rt_dark',x,29,w+1.2,6.4);p3Q(M,'rt_soap',[x-2.4,19,w+.9],[x+2.4,19,w+.9],[x+1.6,23,w+.9],[x-1.6,23,w+.9],{ref:[x,20,w-40]});for(let i=0;i<8;i++){const a0=Math.PI*2*i/8,a1=Math.PI*2*(i+1)/8,pt=(a,r)=>[x+Math.cos(a)*r,29+Math.sin(a)*r,w+1.3];b3Q(M,i%2?'stone':'stoneD',pt(a0,6.4),pt(a1,6.4),pt(a1,8.6),pt(a0,8.6),8,8,{ref:[x,7,w-40]})}
   kbx(M,'rt_soap',x+8,c-3,4,3,19,20.6);if(v)kbx(M,'rt_rag',x-4,c+10,8,5,0,2.2)}},
 rttubs:{n:'Wash tubs',g:'Indoors',big:1,f(M,{x,z}){const c=z-8;p3Drum(M,'wood','rt_dark',x-9,c,8,9,0,10);kbx(M,'p_iron',x-9,c,18.6,18.6,6,7.2);p3Drum(M,'wood','sr_linen',x+11,c+2,6,6.8,0,8);kbx(M,'woodL',x+11,c+2,2,13,8,9.4);for(let i=0;i<5;i++)kbx(M,'wood',x+11,c-3.6+i*2.4,9,.8,9.4,10)}},
 // a line of sheets nobody took in: stiff, grey, one on the floor
 rtsheets:{n:'A line of sheets',g:'Indoors',big:1,f(M,{x,z}){const c=z-8;for(const a of[-22,22]){p3Post(M,'wood',x+a,c,2,0,44);kbx(M,'woodL',x+a,c,6,6,0,2)}p3Beam(M,'p_rope',[x-22,43,c],[x+22,43,c],.6);
   for(const[a,w,h,t]of[[-13,11,17,'rt_rag'],[0,10,12,'sr_linen'],[12,9,21,'rt_rag']]){kbx(M,t,x+a,c,w,.7,43-h-9,43);for(const e of[-1,1])kbx(M,'wood',x+a+e*(w/2-1.4),c,1,1.2,42,44.4)}kbx(M,'rt_rag',x+6,c+7,11,7,0,1.6)}},
 rtbasket:{n:'A laundry basket',g:'Indoors',vs:2,f(M,{x,z,v}){const c=z-7;p3Drum(M,'p_wicker',v?'p_wicker':'sr_linen',x,c,5.4,6.6,0,9);kbx(M,'p_rope',x,c,13.6,13.6,7,8);if(!v)kbx(M,'sr_linen',x+2,c+3,7,5,9,11.4)}},
 rtsoap:{n:'The soap shelf',g:'Indoors',f(M,{x,z}){const w=z-21;kbx(M,'woodL',x,w+3,26,5,30,31.6);for(const a of[-10,10])p3Beam(M,'wood',[x+a,22,w+.6],[x+a,30,w+5],1.2);for(let i=0;i<5;i++)kbx(M,'rt_soap',x-10+i*4.6,w+3,3.6,3,31.6,33.8+(i%2));kbx(M,'rt_soap',x+9,w+3,3.4,2.6,33.8,35.6);
   // small hands, in old soap, at the height of the drain
   for(const[a,h]of[[-9,17],[-3,19],[6,16]])p3Q(M,'rt_soap',[x+a,h,w+.7],[x+a+3,h,w+.7],[x+a+3,h+3.4,w+.7],[x+a,h+3.4,w+.7],{ref:[x,h,w-40]})}}});

// ---------- painted: the stumps, the limb and the fungus (plants stay flat) ----------
const rtStumpImg=(()=>{const C={};return k=>{if(C[k])return C[k];const W=88,H=52,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),R=rng(790+k*13),cx=W/2,ty=13,rx=30+k*2,ry=8;
  const px=(x,y,col)=>{g.fillStyle=col;g.fillRect(x|0,y|0,1,1)};
  // the bole: wider at the foot, with root toes
  for(let y=ty;y<H-2;y++){const f=(y-ty)/(H-2-ty),w=rx+Math.pow(f,2.4)*9+Math.sin(y*.7+k)*.6;for(let x=-w;x<=w;x++){const u=x/w,rid=Math.sin((x+cx)*.9+Math.sin(y*.21+x*.3)*1.4),sh=u<-.55?0:u>.5?2:1;
    px(cx+x,y,[rid>.5?'#6a4a3c':'#5a3c32',rid>.5?'#52362e':'#442a26',rid>.5?'#3a2422':'#2e1a1c'][sh])}px(cx-w-1,y,'#1a0e12');px(cx+w+1,y,'#1a0e12')}
  for(const[a,l]of[[-1,13],[1,11],[-.45,7],[.5,8]]){for(let i=0;i<l;i++){const X=cx+a*(rx+8)+Math.sign(a)*i,Y=H-3-Math.max(0,4-i*.5);for(let y=Y;y<H-1;y++)px(X,y,i%3?'#442a26':'#5a3c32');px(X,Y-1,'#1a0e12')}}
  g.fillStyle='#1a0e12';g.fillRect(cx-rx-12,H-1,rx*2+24,1);
  // the cut top: pale wood, rings, a split, moss on the weather side
  for(let y=-ry;y<=ry;y++){const w=Math.sqrt(1-y*y/(ry*ry))*rx;for(let x=-w;x<=w;x++){const r=Math.hypot(x/rx,y/ry),ring=Math.sin(r*19+Math.sin(Math.atan2(y,x)*3)*.5);px(cx+x,ty+y,r>.93?'#2a1a1a':ring>.55?'#b08a62':ring>-.2?'#c8a47a':'#d8b88e')}}
  for(let i=0;i<rx-4;i++)px(cx+3+i*.8,ty-1+Math.sin(i*.5)*1.4+i*.08,'#5a3c2e');
  for(let i=0;i<70;i++){const a=Math.PI+R()*1.9-.5,r=.55+R()*.42,x=cx+Math.cos(a)*rx*r,y=ty+Math.sin(a)*ry*r;px(x,y,R()<.5?'#4a6a3a':'#5e8244');if(R()<.3)px(x+1,y,'#7a9c52')}
  // moss down the bark, and shelf fungus on the dry side
  for(let i=0;i<40;i++){const x=cx-rx+R()*rx*.9,y=ty+4+R()*(H-ty-12);px(x,y,R()<.5?'#3e5a34':'#4a6a3a');if(R()<.4)px(x,y+1,'#3e5a34')}
  for(let i=0;i<2+k%2;i++){const x=cx+rx*.35+i*7,y=ty+12+i*8+(R()*4|0);g.fillStyle='#d8c8a8';g.fillRect(x,y,7,1);g.fillStyle='#b89a78';g.fillRect(x+1,y+1,6,1);g.fillStyle='#7a5a48';g.fillRect(x+2,y+2,4,1)}
  // where the lantern has stood for years the wood is scorched in a ring
  g.fillStyle='rgba(40,20,14,.5)';g.fillRect(cx-5,ty-3,10,1);g.fillRect(cx-6,ty-2,12,3);g.fillRect(cx-5,ty+1,10,1);
  return C[k]=c}})();
// the limb that came down: one root, as thick as a man, three tiles long. Drawn once; it is lifted by moving it
const rtLimbImg=(()=>{let C=null;return()=>{if(C)return C;const W=84,H=22,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),R=rng(803);
  for(let x=2;x<W-2;x++){const mid=11+Math.sin(x*.07)*2.2+Math.sin(x*.31)*.6,r=5.2-Math.abs(x-W/2)/W*2.6+Math.sin(x*.5)*.3;for(let y=-r-1;y<=r+1;y++){const u=y/r;g.fillStyle=Math.abs(u)>1?'#140c12':u<-.45?'#86606a':u<.2?'#5c3c48':'#3c2632';g.fillRect(x,(mid+y)|0,1,1)}}
  for(const x of[2,W-3]){g.fillStyle='#c8a47a';g.fillRect(x-1,8,3,7);g.fillStyle='#8a6a4c';g.fillRect(x,10,1,3)}
  for(let i=0;i<22;i++){const x=8+R()*(W-16)|0;g.fillStyle=R()<.5?'#4a6a3a':'#5e8244';g.fillRect(x,5+(Math.sin(x*.07)*2.2|0),2,1)}
  for(const x of[20,47,66]){g.fillStyle='#3c2632';g.fillRect(x,16,1,5);g.fillRect(x+1,19,3,1);g.fillStyle='#140c12';g.fillRect(x-1,17,1,4)}
  return C=c}})();
// the glowcaps under it: 0 crushed flat · 1 coming up · 2 standing
const rtCapsImg=(()=>{const C={};return s=>{if(C[s])return C[s];const W=76,H=22,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),R=rng(811);
  for(let i=0;i<19;i++){const x=5+R()*(W-12)|0,y=H-2-(R()*7|0),h=s===0?1:s===1?2+(R()*3|0):4+(R()*6|0),w=3+(R()*3|0),lean=s===0?(R()<.5?-3:3):s===1?(R()<.5?-1:1):0;
    if(s===0){g.fillStyle='#2a4a52';g.fillRect(x-1,y,w+3,1);g.fillStyle='#3a6a70';g.fillRect(x+lean,y-1,w,1);g.fillStyle='#1e3238';g.fillRect(x,y+1,w+1,1)}
    else{g.fillStyle='#2a6a7a';g.fillRect(x+(lean>0?1:0),y-h,1,h+1);g.fillStyle=s===2?'#9adae0':'#5aa8b0';g.fillRect(x-(w>>1)+lean,y-h-2,w,2);g.fillStyle=s===2?'#d8f4f4':'#8ac8cc';g.fillRect(x-(w>>1)+lean+1,y-h-2,Math.max(1,w-3),1)}}
  return C[s]=c}})();
const rtPush=(img,kind,tx,ty,o)=>{const p=Object.assign({img,kind,x:TX(tx),y:FY(ty)+2,tx,ty,ph:tx,solid:1,big:1},o||{});(p.flat?fprops:props).push(p);return p};
function rtPut(k,tx,ty,o){o=o||{};const q=ktProp(k,o).prop;const p={img:q.img,kind:o.as||q.kind,x:TX(tx)+(o.dx||0),y:FY(ty)+1,tx,ty,fy:o.fy!=null?o.fy:ty+.4,ph:0,pid:'p'+tx+'_'+ty+k,solid:0,big:1,m3o:q.m3o,m3k:q.m3k};props.push(p);if(o.lamp)lamps.push({x:p.x,y:FY(ty)-(o.lh||20),k:o.lamp,tx,ty,r:o.r||3});return p}

// ---------- the place ----------
const RTSTUMP=[[7,8,0],[12,7,1],[17,8,2],[9,16,1],[16,17,0]],RTARCH=[[29,9,0],[37,14,1],[25,11,2],[39,8,1],[27,16,0]];
MAPS.roots=(()=>{const W=50,H=24,g=[];for(let y=0;y<H;y++)g.push([...'R'.repeat(W)]);const put=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)g[y][x]=c},open=(x,y,b)=>put(x,y,hash(x*7+y,y*3+x)<(b||.3)?'.':',');
 const carve=(pts,r,b)=>{for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let d=99;for(let i=0;i<pts.length-1;i++)d=Math.min(d,rtSeg(x,y,pts[i],pts[i+1]));if(d<=r+(hash(x*3,y*11)-.5)*.5)open(x,y,b)}};
 // the clearing, the way in, the way on, and the bed of the stream
 for(let y=4;y<20;y++)for(let x=2;x<23;x++){const d=((x-12)/9.6)**2+((y-12)/6.4)**2+(hash(x,y*5)-.5)*.2;if(d<1)open(x,y,.45)}
 carve([[1,12],[4,12]],1.2,.6);carve([[20,12],[24,13],[27,13],[29,12]],1.6,.5);carve(RTBED,1.7,.95);carve([[33,5],[41,5]],1.2,.8);
 for(let y=H-3;y<H;y++)for(let x=20;x<27;x++)if(g[y][x]!=='R')put(x,y,'R');
 // the keep stands along the north
 for(let x=30;x<W;x++)for(let y=0;y<4;y++)put(x,y,'w');
 put(0,12,'W');put(0,11,'W');put(0,13,'W');put(RT.arch[0],RT.arch[1],'C');
 for(const[x,y]of RTSTUMP)put(x,y,'i');put(3,10,'s');
 for(let x=30;x<35;x++)put(x,14,'.');for(const[x,y]of RTARCH)put(x,y,'i');
 // low growth along the south of anywhere he walks, so the wood does not stand in front of him
 const walk=(x,y)=>y>=0&&y<H&&'.,WC'.includes(g[y][x]);for(let x=1;x<W-1;x++)for(let y=H-2;y>1;y--)if(g[y][x]==='R'&&(walk(x,y-1)||walk(x,y-2))&&x>19)put(x,y,'u');
 return{id:'roots',name:'The Lantern Stumps',sub:'The quiet way round',bio:'blossom',tier:2,key:1,wisps:3,dim:.84,rows:g.map(r=>r.join('')),
 legend:{R:ktTree('shade','bloodwood','shade','plum','ashen'),u:ktPlant(['bramble','shrub','holly','juniper','bramble'],{solid:1}),i:{m:5},w:{m:5},W:exitTo('toll','roots'),C:exitTo('culvert','start'),s:pr(SIGN,'sign')},
 grow:[['night',3,6,3,3,.9],['woodfloor',18,15,4,3,.8],['night',20,9,4,2,.8],['woodfloor',4,15,4,2,.7],['night',38,10,3,3,.9],['woodfloor',30,14,4,2,.6],['night',25,16,3,3,.8]],
 spawns:{start:[1,12],west:[1,12],arch:[RT.arch[0],RT.arch[1]+1]},nolane:[],
 ground(g){// the bed: stones laid by water that is not there any more, silt down the middle, the banks crumbling in
   const S=['#b8ae9c','#a69c8a','#8e8676','#c8c0ae','#9a9080','#7e7668'],M=['#6e665c','#625a52','#7a7266'];
   for(let Y=30;Y<24*12;Y++)for(let X=20*24;X<43*24;X++){const d=rtBedD(X/24-.5,Y/12-.5)+(hash(X>>3,Y>>2)-.5)*.22;if(d>1.78)continue;const cx=X>>2,cy=Y>>1,row=cy&1,sx=(X+(row?2:0))>>2,n=hash(sx*3+1,cy*7+2);
     if(d>1.5&&hash(X>>1,Y)<(d-1.5)/.28)continue;
     if(d<.5+hash(cy,5)*.2){g.fillStyle=M[(n*3)|0];g.fillRect(X,Y,1,1);if(hash(X,Y*3)<.04){g.fillStyle='#4a443e';g.fillRect(X,Y,2,1)}continue}
     const edge=((X+(row?2:0))&3)===0;g.fillStyle=edge?'#5a524a':S[(n*6)|0];g.fillRect(X,Y,1,1);if(!edge&&!(Y&1)&&n<.3){g.fillStyle='#d8d2c2';g.fillRect(X,Y,1,1)}}
   const R=rng(821);g.strokeStyle='rgba(54,40,40,.5)';g.lineWidth=1;for(let i=0;i<90;i++){const X=20*24+R()*23*24,Y=3*12+R()*21*12,d=rtBedD(X/24-.5,Y/12-.5);if(d<1.3||d>1.8)continue;g.beginPath();g.moveTo(X,Y);g.lineTo(X+5-R()*10,Y+3-R()*6);g.lineTo(X+9-R()*18,Y+2-R()*4);g.stroke()}},
 firstVisit(){later(.9,()=>tockSay('The Lantern Stumps. They sell light here. The Capwood buys it.'))},
 onLoad(){rtLoad()}}})();
for(const id of['roots','culvert','laundry'])C3MAPS.add(id);TONE.roots=.45;OST_PLACE.roots=OST_PLACE.grove||'field';

Object.assign(FL,{rtstump:{n:'A Lantern Stump',d:()=>'Cut before the wood went dark. Somebody has kept a lantern on it ever since.',acts:[]},
 rtlamp:{n:'A Stump Lantern',d:()=>'The glass is clean. The stump under it is black with a hundred years of drips.',acts:[]},
 rtbowls:{n:'Sorrel\'s Bowls',d:()=>flags.bowl?'One gap in the row.':'Clay bowls of glowcaps, each with a lid tied down. One is open.',acts:[]},
 rtsalve:{n:'The Salve Stall',d:()=>'Salves for burns, for bites, and for whatever the Capwood does to feet.',acts:[]},
 rtoil:{n:'Wicks and Oil',d:()=>'The barrow has taken root. So has the trade.',acts:[]},
 rtwall:{n:'The Keep Wall',d:o=>o.m3o&&o.m3o.v?'The stream used to leave here. One bar is left of the grate.':'Mudgrin\'s Keep, from underneath. Green to the height of a flood.',acts:[]},
 rtarchroot:{n:'A Root',d:()=>'It crosses the bed like a bridge nobody asked for.',acts:[]}});

function rtLoad(){Object.assign(RTS,{u:0,st:0,car:0,cust:0,t:0});if(flags.rtT==null)flags.rtT=clock;if(Q('roots')<0)qset('roots',0);
  // the stumps, each with its lantern
  RTSTUMP.forEach(([x,y,k],i)=>{rtPush(rtStumpImg(k),'rtstump',x,y);rtPut('rtlamp',x,y,{h:35,v:i===3?1:0,fy:y+.45,lamp:i===3?'p':'w',lh:44,r:4})});
  // the stalls
  rtPut('rtbowls',12,9,{v:flags.bowl?1:0,lamp:'p',lh:18,r:2});map[9][12]=5;rtPut('rtsalve',7,10);map[10][7]=5;rtPut('rtoil',17,10,{lamp:'w',lh:30,r:3});map[10][17]=5;
  // the keep, and the roots that cross the bed
  [[32,0],[37,1],[42,0],[47,0]].forEach(([x,v])=>rtPut('rtwall',x,3,{v,fy:3.5}));
  RTARCH.forEach(([x,y,k])=>rtPush(tlRootImg(k),'rtarchroot',x,y,{y:FY(y)+3,ph:k}));
  rtRootSet();questTick()}

// ---------- who is here ----------
Object.assign(PX_NPC,{sorrelm:'sorrel',rtsal:'roadwoman',rtoilm:'villager2',rtcus:'villager1',mossbear:'bear',mossroot:'firbolg',rtsleep:'tollorc'});
const rtWait=()=>BTL.on?4050:9000,rtAskT=()=>BTL.on?1200:2600;                    // how long the bear takes by itself, and how long Moss stands about afterwards
const rtLate=()=>flags.rtT!=null&&clock-flags.rtT>rtWait();
const rtThen=(t,f)=>{const m=npcs;later(t,()=>{if(cutscene==='rt'&&npcs===m&&state==='play')f()})};
const rtAfter=(t,f)=>{const m=npcs;later(t,()=>{if(npcs===m&&state==='play')f()})};
const rtLimb=()=>props.find(p=>p.kind==='rtlimb');
function rtBowl(){if(flags.bowl)return;flags.bowl=1;const p=props.find(q=>q.kind==='rtbowls');if(p)rwLook(p,1);tone(660,.12,'sine',.04);tone(990,.3,'sine',.03,1320,.1);toast('GLOW BOWL','Lent by Sorrel. The lid is tied down.');qset('roots',1);questTick()}
NPCS.push({id:'sorrelm',name:'Sorrel',map:'roots',x:RT.sorrel[0],y:RT.sorrel[1],still:1,spr:()=>look('ranger'),talk(){
  const bye=[['Goodbye',()=>vendBye('sorrelm')]];
  if(flags.rtOut){const back=flags.sorrelKept;flags.sorrelKept=1;return{start:'a',a:{t:back?VEND.sorrelm.back:'Keep it. They glow better for a walk.',o:bye}}}
  if(flags.bowl)return{start:'a',a:{t:pick(['Lid on, till it\'s black.','Leave the small caps. They\'re still deciding what to be.']),o:bye}};
  return{start:'a',a:{t:'Gate, or under?',o:[['Under','b'],['Gate','g']]},
   b:{t:'Then you want a bowl. Lid on, till it\'s black.',do:rtBowl,go:'c'},c:{t:'Bring it back.',o:bye},
   g:{t:'Fifty gold, or your teeth. I\'d go under.',o:[['Under, then','b'],bye[0]]}}}},
 {id:'rtsal',name:'The salve woman',map:'roots',x:7,y:9,still:1,spr:()=>S.gob[1],talk(){return{start:'a',a:{t:pick(['Burns, bites, feet. In that order.','The white jar is for roots. Not yours. The wood\'s.'])}}}},
 {id:'rtoilm',name:'The wick man',map:'roots',x:17,y:9,still:1,face:-1,spr:()=>S.gob[1],talk(){return{start:'a',a:{t:pick(['The barrow took root. So I stayed.','It was day here once. My father said.'])}}}},
 {id:'rtcus',name:'A customer',map:'roots',x:8,y:11,still:1,spr:()=>S.gob[1],talk(){return{start:'a',a:{t:'For my mother\'s knees. She\'s Still. I do them anyway.'}}}},
 // the bear, and who it is
 {id:'mossbear',name:'A bear',map:'roots',x:RT.bear[0],y:RT.bear[1],still:1,nolane:1,when:()=>!flags.mossMet&&!flags.mossRoot&&!rtLate(),spr:()=>look('firbolg'),talk(){return{start:'a',a:{who:'narr',t:'It has not noticed you.'}}}},
 {id:'mossroot',name:'Moss',map:'roots',still:1,nolane:1,at:()=>flags.mossRoot?[30,14]:RT.bear,when:()=>!!flags.mossMet&&!flags.joined_moss&&!flags.mossGone&&(!flags.mossRoot?!rtLate():flags.mossRoot==='helped'&&clock-(flags.mossAsk||0)<=rtAskT()),spr:()=>look('firbolg'),talk(){
  if(!flags.mossRoot)return{start:'a',a:{t:'Mm. The other end. Moss has this one.'}};
  return{start:'a',a:{t:'Moss listens to the wood. The wood has been saying "ow" for a long time.',o:[['Walk with us','j'],['Go well','n']]},
   j:{t:'Mm. Yes. Moss is slow. Moss is also a bear, sometimes.',do:()=>later(.3,()=>{const n=rtN('mossroot');if(n)n.gone=1;joinParty('moss');autoSave()})},
   n:{t:'Mm.',do:()=>later(.4,rtMossOff)}}}});
{const s=NPCS.find(n=>n.id==='sorrel');if(s)s.when=()=>!flags.tollSeen}          // she is at her stall now, not in the grove
if(SPEAK.sorrel)SPEAK.sorrelm=SPEAK.sorrel;if(SPEAK.moss)SPEAK.mossroot=SPEAK.moss;
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='roots'){s.add('bear');s.add('firbolg')}return s}}
QUESTS.roots={n:'Under the Roots',st:[{t:()=>flags.drain?'The conscript\'s drain is under the keep. The way is east off the toll road, past the Lantern Stumps.':'A quiet way round the toll gate, east off the road. Ask at the Lantern Stumps.'},{t:'Follow the dry stream to the foot of the keep.'},{t:()=>flags.bowl||flags.drain?'There is a drain under the keep, child high.':'It is black under the keep. The Lantern Stumps sell light.'},{t:'You came up in the old laundry.'}]};
{const d=FL.sign.d;FL.sign.d=function(o){return rtOn()?'LANTERN STUMPS. Light sold. Dark is free.':rtOn('toll')?'TOLL AHEAD. Stumps, east.':d.apply(this,arguments)}}

// ---------- the limb ----------
function rtLimbAt(L,at){L.tx=at[0];L.ty=at[1];L.x=TX(at[0]);L.y=FY(at[1])+2;L.fy=at[1]+.4;for(let x=at[0]-1;x<=at[0]+1;x++)map[at[1]][x]=5}
function rtCaps(){props=props.filter(p=>p.kind!=='rtcaps');lamps=lamps.filter(l=>!l._caps);const s=!flags.mossRoot?0:dayNum()>(flags.rootDay||0)?2:1;
  rtPush(rtCapsImg(s),'rtcaps',RT.limb[0],RT.limb[1],{solid:0,y:FY(RT.limb[1])+1,big:0});if(s)lamps.push({x:TX(RT.limb[0]),y:FY(RT.limb[1])-4,k:'i',tx:RT.limb[0],ty:RT.limb[1],r:s+1,_caps:1})}
function rtRootSet(){if(!flags.mossRoot&&rtLate()){flags.mossRoot='alone';flags.rootDay=dayNum()}
  const at=flags.mossRoot?RT.aside:RT.limb,L=rtPush(()=>rtLimbPic(RTS.tilt|0),'rtlimb',at[0],at[1],{solid:0});rtLimbAt(L,at);rtCaps()}
// the same limb with its west end held up by t pixels
const rtLimbPic=(()=>{const C={};return t=>{t=Math.max(0,Math.min(7,t));if(C[t])return C[t];const s=rtLimbImg();if(!t)return C[0]=s;const c=document.createElement('canvas');c.width=s.width;c.height=s.height+8;const g=c.getContext('2d');for(let x=0;x<s.width;x++)g.drawImage(s,x,0,1,s.height,x,8-Math.round(t*(1-x/s.width)),1,s.height);return C[t]=c}})();
Object.assign(FL,{rtlimb:{n:'A Fallen Root',d:()=>flags.mossRoot?'Set down on the bank, where it can do no harm.':'As thick as a man. There are glowcaps under it, pressed flat.',renew:1,
  acts:[{n:'Take the other end',r:'safe',renew:1,cond:()=>!!flags.mossMet&&!flags.mossRoot&&!RTS.st,no:'It will not move for one.',f:()=>{later(.1,rtLift);return'It is heavier than it looks.'}}]},
 rtcaps:{n:'Glowcaps',d:()=>!flags.mossRoot?'Pressed flat. Still lit, a little.':dayNum()>(flags.rootDay||0)?'Standing again.':'Coming up. They will stand by tomorrow.',acts:[]}});
// it stands up, and is somebody
function rtStand(){if(RTS.st||flags.mossMet||flags.mossRoot)return;const b=rtN('mossbear');if(!b)return;RTS.st=1;cutscene='rt';travel=null;hideInfo();turnTo(b,P.x-b.x,P.y-b.y);tone(95,.3,'sawtooth',.05,70);
  rtThen(.8,()=>{burst(wx(b),wy(b)-14,'#7a9c52',16,60,70,1.2,.6);burst(wx(b),wy(b)-10,'#c8a47a',8,40,50,1,.5);tone(220,.25,'sine',.04,330);
    b.gone=1;flags.mossMet=1;flags.rtT=Math.max(flags.rtT||0,clock-rtWait()+4000);const m=placeNpc(NPCS.find(q=>q.id==='mossroot'));turnTo(m,P.x-m.x,P.y-m.y);
    rtThen(.6,()=>story([['narr','The bear stands up, and is somebody.'],['mossroot','Mm. Could you take the other end?']],()=>{cutscene=null;RTS.st=0;autoSave()}))})}
// both ends up, over to the bank, and down
function rtLift(){if(RTS.st||flags.mossRoot||!flags.mossMet)return;const m=rtN('mossroot'),L=rtLimb();if(!m||!L)return;RTS.st=1;cutscene='rt';travel=null;hideInfo();
  const go=()=>{turnTo(P,-1,0);turnTo(m,1,0);RTS.car=1;tone(90,.3,'sawtooth',.05,60);noise(.3,.05,500);
    rtThen(.9,()=>{for(let x=RT.limb[0]-1;x<=RT.limb[0]+1;x++)map[RT.limb[1]][x]=0;const D=RT.aside[1]-RT.limb[1],leg=x=>D<0?[[x,RT.limb[1]-1],[x,RT.aside[1]]]:[[x,RT.limb[1]+1],[x,RT.aside[1]]];
      sfGo('mossroot',leg(RT.bear[0]),2.2);sfGo('hero',leg(RT.end[0]),2.2,()=>{RTS.car=2;rtThen(.55,()=>{RTS.car=0;RTS.u=0;rtLimbAt(L,RT.aside);SFX.slam&&SFX.slam();shake(3);burst(L.x,L.y,'#b0a696',12,50,40,1,.5);
        flags.mossRoot='helped';flags.rootDay=dayNum();flags.mossAsk=clock;rtCaps();
        rtThen(1,()=>{tone(1320,.7,'sine',.02,1560);story([['narr','The caps under it are flat. They are still lit, only just.'],['mossroot','Mm. They will stand up by tomorrow.']],()=>{cutscene=null;RTS.st=0;questTick();autoSave()})})})})})};
  if(P.x===RT.end[0]&&P.y===RT.end[1])return go();const p=gnPath([P.x,P.y],RT.end);if(p&&p.length>1)sfGo('hero',p.slice(1),4.5,go);else{P.x=P.rx=RT.end[0];P.y=P.ry=RT.end[1];go()}}
// nobody came: it gets the limb off by itself, looks at what is under it, and goes
function rtAlone(){const b=rtN('mossbear')||rtN('mossroot'),L=rtLimb();if(!b||!L||RTS.st||flags.mossRoot)return;RTS.st=2;tone(90,.4,'sawtooth',.05,55);for(let x=RT.limb[0]-1;x<=RT.limb[0]+1;x++)map[RT.limb[1]][x]=0;RTS.solo=b;RTS.car=1;flags.mossRoot='alone';flags.rootDay=dayNum();
  const D=RT.aside[1]-RT.limb[1];rtAfter(1,()=>sfGo(b.id,D<0?[[b.x,b.y-1],[b.x,RT.aside[1]]]:[[b.x,b.y+1],[b.x,RT.aside[1]]],1.5,()=>{RTS.car=2;rtAfter(.55,()=>{RTS.car=0;RTS.u=0;RTS.solo=null;rtLimbAt(L,RT.aside);shake(2);rtCaps();RTS.st=0;rtAfter(1.6,()=>rtWalkOff(b))})}))}
function rtWalkOff(b){if(!b||b.gone)return;const p=gnPath([b.x,b.y],[24,18]);sfGo(b.id,(p&&p.length?p.slice(1):[]).concat([[24,20]]),2.3,()=>{b.gone=1})}
function rtMossOff(){const n=rtN('mossroot');flags.mossGone=1;if(n&&rtOn())rtWalkOff(n)}
function rtTick(){if(cutscene||dlg||RTS.st)return;if(!flags.mossRoot&&rtLate())rtAlone();else if(flags.mossRoot==='helped'&&!flags.joined_moss&&!flags.mossGone&&clock-(flags.mossAsk||0)>rtAskT())rtMossOff();
  if(Q('roots')<1&&P.x>22)qset('roots',1)}
MAPS.roots.onTick=rtTick;
// under the stumps' canopy it is always evening; out on the stream bed the sky is open
{const f=fov;fov=function(){f();if(!rtOn())return;for(let y=0;y<MH;y++)for(let x=0;x<Math.min(MW,26);x++){if(!vis[y][x])continue;let L=x<20?.42:.42+(x-20)/6*.58;
  for(const t of lamps){const r=(t.r||4)+1.4,d=Math.hypot(x-t.tx,y-t.ty)/r;if(d<1)L=Math.max(L,Math.pow(1-d*d,2)*.9)}light[y][x]=Math.min(light[y][x],Math.max(L,0))}}}
function rtFrame(dt){if(!cur||state!=='play')return;
  if(rtOn('culvert')){const l=lamps.find(q=>q._bowl);if(l){l.tx=P.x;l.ty=P.y;l.x=P.rx*TW+12;l.y=FY(P.ry)-16}return}
  if(!rtOn())return;const L=rtLimb(),b=rtN('mossbear'),m=rtN('mossroot');RTS.t+=dt;
  RTS.tilt=RTS.car||flags.mossRoot?0:b?3+2.6*Math.sin(RTS.t*1.5):m?4:0;
  if(L&&RTS.car){RTS.u=Math.max(0,Math.min(1,RTS.u+(RTS.car===1?dt*1.8:-dt*2.6)));const a=RTS.solo||m,cx=RTS.solo?a.rx+2:a?(a.rx+P.rx)/2:L.tx,cy=a?(RTS.solo?a.ry:(a.ry+P.ry)/2):L.ty;L.x=cx*TW+12;L.y=cy*TH+TH+2-RTS.u*9;L.fy=cy+.4}
  if(b){if(!cutscene&&!dlg&&canAct()&&!combat&&cheb(P.x,P.y,b.x,b.y)<=3)rtStand();else if(cheb(P.x,P.y,b.x,b.y)<11&&(RTS.gr=(RTS.gr||0)-dt)<0){RTS.gr=4.2;tone(84,.35,'sawtooth',.03,62)}}
  // a customer buys what she came for, and goes
  if(!RTS.cust&&RTS.t>9&&!cutscene){RTS.cust=1;const c=rtN('rtcus');if(c){const p=gnPath([c.x,c.y],[1,12]);sfGo('rtcus',(p&&p.length?p.slice(1):[]).concat([[0,12]]),3.2,()=>{c.gone=1})}}}
{const f=loadMap;loadMap=function(...a){if(cutscene==='rt')cutscene=null;return f.apply(this,a)}}

// ---------- under the keep ----------
MAPS.culvert={id:'culvert',name:'Under the Keep',sub:'Where the stream used to go',bio:'inside',indoor:1,dark:1,tier:2,key:5,wisps:0,
 rows:["####################","####################","#######.......######","###..............###","##................##","#................###","####...........#####","######..dd..########","######......########"],
 legend:{d:exitTo('roots','arch')},spawns:{start:[9,6]},firstVisit(){},
 onLoad(){const open=!!flags.drainOpen,sees=!!(flags.bowl||flags.drain);rtPut('rtdrain',RT.drain[0],RT.drain[1],{v:open?2:sees?1:0,s:flags.drain?1:0});map[RT.drain[1]][RT.drain[0]]=5;
  for(const[x,y,k]of[[3,3,'rubble'],[16,5,'rubble'],[15,3,'rockpile']]){rtPut(k,x,y,{as:'rtrubble'});map[y][x]=5}
  if(flags.bowl){lamps.push({x:TX(P.x),y:FY(P.y)-16,k:'i',tx:P.x,ty:P.y,r:4,_bowl:1});if(!RTS.lid){RTS.lid=1;tone(520,.1,'sine',.03);tone(1040,.5,'sine',.03,1300,.1)}}
  qset('roots',2);const said=flags.bowl?null:flags.drain?'Something pale, on the back wall.':'Black as a boot. Sorrel sells light.';if(said&&!open)later(.9,()=>{if(rtOn('culvert'))tockSay(said)});fov()}};
// where water used to run: no two of its sides alike
RMSET.culvert={H:62,rail:16,low:'rm_cellar',up:'rm_cellar',post:[],beams:0,floor:'earth',win:[],lamps:[],cut:[[6,2],[14,2],[2,3],[17,3],[1,4],[17,5],[3,6],[15,6],[5,7],[12,7]],zone:[[7,2,13,3,"flag"]]};
INDOOR.culvert={lanes:[[9.5,7,9.5,3]]};TONE.culvert=.15;OST_PLACE.culvert=OST_PLACE.roots;
// without the bowl he sees his own hands and not much else
{const f=fov;fov=function(){if(cur&&cur.id==='culvert'&&!flags.bowl){const hs=alive();for(const h of hs)h.sight-=4;f();for(const h of hs)h.sight+=4}else f()}}
Object.assign(FL,{rtdrain:{n:'The Back Wall',d:o=>{const v=o.m3o?o.m3o.v:0;return v===2?'A drain, child high. It smells of old soap.':v===1?'A drain, at the height of a child\'s shoulders. Stopped with a clump of cloth.'+(flags.drain?' A striped rag is tied under it.':''):'It is all one wall in the dark.'},renew:1,
  acts:[{n:'Pull out the cloth',r:'safe',renew:1,cond:o=>!flags.drainOpen&&!!(flags.bowl||flags.drain),no:'Too dark to tell wall from hole.',f:o=>{flags.drainOpen=1;rwLook(o,2);noise(.4,.08,900);tone(180,.25,'sine',.05,90,.1);burst(o.x,o.y-22,'#b8b0a4',14,50,60,1.2,.7);shake(2);later(.5,()=>{if(rtOn('culvert'))toast('THE DRAIN','Open. It is a tight fit.')});autoSave();return'A sheet, a sock, and eleven years of soap.'}},
   {n:'Crawl through',r:'safe',renew:1,cond:()=>!!flags.drainOpen,no:'It is stopped up.',f:()=>{later(.25,()=>goMap('laundry','drain'));return'Elbows first.'}}]}});

// ---------- the old laundry ----------
MAPS.laundry={id:'laundry',name:'The Old Laundry',sub:'Nobody has washed here since the stream went',bio:'inside',indoor:1,tier:2,key:5,wisps:0,
 rows:["####################","####################","#.K%.s...C%.########","#...........L%..####","#................###","#.b.T%.....M..B...##","##................##","###....dd...#..L%.##","#####......###...###","####################"],
 legend:{'%':{m:5},K:ktProp('rtsink',{big:1,dx:12}),s:ktProp('rtsoap',{solid:1}),C:ktProp('rtcopper',{big:1,dx:12}),L:ktProp('rtsheets',{big:1,dx:12}),b:ktProp('rtbasket'),B:ktProp('rtbasket',{v:1}),T:ktProp('rttubs',{big:1,dx:12}),M:ktProp('rtmangle',{big:1}),d:exitTo('keep','laundry')},
 spawns:{start:[7,6],door:[7,6],drain:[3,3]},firstVisit(){},
 onLoad(){if(!flags.rtOut&&flags.drainOpen){flags.rtOut=1;if(!flags.keep_seen)flags.keepRoute='roots';qset('roots',3);burst(wx(P),wy(P)-8,'#e8e4d8',12,40,50,1,.6);
   later(.7,()=>{if(rtOn('laundry'))story([['narr','You come up out of a stone sink, into a room that smells of soap.']],()=>autoSave())})}}};
// the wash is at the back; the sheets hang in a bay with light on two sides of it
RMSET.laundry={H:84,rail:26,low:'stone',up:'plaster',post:[1,8,12],beams:1,floor:'flag',win:[[12.9],[[16,3,'ne']],[[17,4,'ne']]],lamps:[],cut:[[16,3],[17,4],[1,6],[2,7],[13,8],[17,8]],zone:[[1,2,6,3,"tile"],[13,4,18,9,"board"]]};
INDOOR.laundry={windows:[],lanes:[[7.5,7,7.5,4],[3,3,12,4]]};TONE.laundry=.3;OST_PLACE.laundry=OST_PLACE.keep||OST_PLACE.roots;
NPCS.push({id:'rtsleep',name:'A conscript',map:'laundry',x:12,y:6,still:1,face:-1,spr:()=>S.gob[1],talk(){const n=flags.rtDoze=(flags.rtDoze||0)+1;return{start:'a',a:{t:n===1?'Mm? Laundry\'s shut. Has been for years.':n===2?'Gate\'s left, out of the door. I didn\'t see you.':'...'}}}});
Object.assign(FL,{rtsink:{n:'The Stone Sink',d:()=>'The waste goes out through the wall. So, lately, do people.',renew:1,acts:[{n:'Go back down',r:'safe',renew:1,cond:()=>!!flags.drainOpen,no:'It is stopped up, on the far side.',f:()=>{later(.25,()=>goMap('culvert','start'));return'Feet first.'}}]},
 rtsoap:{n:'The Soap Shelf',d:()=>'Small handprints in the old soap, at the height of the drain. Children were sent down it, to clear it.',acts:[]},
 rtcopper:{n:'The Copper',d:()=>'Cold. Green round the rim. The fire door has a bird\'s nest in it.',acts:[]},
 rtsheets:{n:'A Line of Sheets',d:()=>'Hung out the day the stream stopped. Nobody took them in.',acts:[]},
 rtbasket:{n:'A Laundry Basket',d:()=>'Wicker. The Baron\'s mark is on every sheet.',acts:[]},
 rtmangle:{n:'The Mangle',d:()=>'A sheet is still in it. Somebody stopped turning, half way.',acts:[]},
 rttubs:{n:'Wash Tubs',d:()=>'One has a board across it, and a blanket. Somebody sleeps here.',acts:[]}});

// ---------- the keep: one hatch, on the courtyard's west side ----------
const rtHatchImg=(()=>{const C={};return open=>{const k=open?1:0;if(C[k])return C[k];const c=document.createElement('canvas');c.width=24;c.height=16;const g=c.getContext('2d'),F=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  F(1,3,22,12,'#3a3840');F(2,4,20,10,open?'#0a080c':'#6a4a30');if(open){F(4,6,8,1,'#3a3238');F(6,9,10,1,'#2a2228');F(2,0,20,4,'#6a4a30');F(2,0,20,1,'#8a6444');for(const x of[7,13,18])F(x,0,1,4,'#3e2a1c')}
  else{for(const x of[7,12,17])F(x,4,1,10,'#3e2a1c');F(2,4,20,1,'#8a6444');F(2,7,20,1,'#4a4e56');F(2,11,20,1,'#4a4e56');F(11,8,3,2,'#b8c0c8')}
  return C[k]=c}})();
MAPS.keep.spawns.laundry=[RT.hatch[0]+1,RT.hatch[1]];
{const M=MAPS.keep,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);const[x,y]=RT.hatch;fprops.push({img:rtHatchImg(!!flags.rtOut),kind:'rthatch',x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:0,flat:1});if(flags.rtOut)exits.push({x,y,to:'laundry',at:'door'})}}
FL.rthatch={n:'The Laundry Hatch',d:()=>flags.rtOut?'Steps down to the old laundry.':'Barred, from underneath.',acts:[]};
// the roots lead back to the gate from inside: he comes up behind the man on the scale
function rtInside(){if(fadeT>0)return;pxWant(pxNeeds('toll'));fadeT=1;fadeFn=()=>{loadMap('toll','inside');cutscene='tl';travel=null;TLS.cam={rx:27,ry:7.2};
  tlThen(1,()=>{const s=tlSnag();if(s)turnTo(s,0,-1);tlSay([['snag','Fifty gold, or your... You are behind me.'],['snag','How are you BEHIND me?']],()=>tlOpen('inside'))})}}
{const f=useExit;useExit=function(ex){if(rtOn('keep')&&ex.to==='toll'&&!flags.snag_down&&MAPS.toll.spawns.inside){rtInside();return}return f.apply(this,arguments)}}
{const M=MAPS.toll,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);if(flags.drain&&flags.tollSeen&&Q('roots')<0)qset('roots',0)}}
FL.rtrubble={n:'Fallen Stone',d:()=>'Out of the roof. The keep has been settling since the water left.',acts:[]};
for(const[k,n]of[['bramble','Bramble'],['shrub','A Shrub'],['holly','Holly'],['juniper','Juniper']])if(!FL['g_'+k])FL['g_'+k]={n,d:()=>'It grows where the big trees leave it room.',acts:[]};
