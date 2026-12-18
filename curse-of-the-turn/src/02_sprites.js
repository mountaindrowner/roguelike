Object.assign(SFX,{
 slam(){noise(.22,.42,700);tone(70,.25,'square',.14,35)},
 crash(){noise(.18,.38,1600);tone(140,.16,'square',.1,60)},
 whoosh(){noise(.25,.18,4000)},
 hook(){tone(1200,.08,'square',.05,300);noise(.12,.12,5000)},
 freeze(){tone(1800,.4,'sine',.06,600);tone(2400,.3,'triangle',.04,900,.05)},
 grow(){[220,277,330,440].forEach((f,i)=>tone(f,.18,'triangle',.07,0,i*.05))},
 rage(){tone(110,.5,'sawtooth',.16,55);noise(.4,.3,900)},
 tick(){if(!rsfx('tick',.4,1.2))tone(1500,.03,'square',.04)},
 undo(){[1568,1175,988,784,523].forEach((f,i)=>tone(f,.12,'sine',.07,0,i*.05))},
 sel(){tone(880,.05,'square',.05);tone(1320,.06,'square',.04,0,.05)},
 deny(){tone(160,.12,'square',.06,110)},
 fire(){noise(.35,.3,2200);tone(200,.3,'sawtooth',.06,90)},
 info(){tone(520,.05,'triangle',.05);tone(780,.07,'triangle',.04,0,.05)}
});

// ================= heroes: drawn in the shared pixel style (palette K, 1px outline) =================
// one humanoid body, dressed eight ways. o = proportions and colours, ex = the race/class details
function heroSpr(o,f,ex){const{w,h,hw,hh,bw,lh,top}=o;return mk(w,h,({R,P,L,C})=>{
  const cx=w>>1,hx=cx-(hw>>1),by=top+hh,ly=h-lh,bh=ly-by,bx=cx-(bw>>1),s=f?1:0;
  // legs and feet
  R(bx+1,ly,2,lh-(s?1:0),o.leg);R(bx+bw-3,ly,2,lh-(s?0:1),o.leg);
  R(bx+(s?0:1),h-1-(s?1:0),3,1,o.boot);R(bx+bw-3+(s?0:-0),h-1-(s?0:1),3,1,o.boot);
  // body, arms, belt
  R(bx,by,bw,bh,o.body);R(bx,by,bw,1,o.body2);R(bx,by+bh-2,bw,1,o.belt||K.w0);
  R(bx-1,by+1,1,bh-2,o.body2);R(bx+bw,by+1,1,bh-2,o.body2);P(bx-1,by+bh-1,o.skin);P(bx+bw,by+bh-1,o.skin);
  // head and face (looking right)
  R(hx,top,hw,hh,o.skin);R(hx,top+hh-1,hw,1,o.skin2||o.skin);P(hx+hw-2,top+(hh>>1),K.d0);P(hx+hw-4,top+(hh>>1),K.d0);
  ex({R,P,L,C,cx,hx,hw,hh,top,by,bx,bw,bh,ly,s,w,h})})}
const HS={
 fighter:f=>heroSpr({w:16,h:22,hw:7,hh:6,bw:8,lh:5,top:2,skin:'#e8b890',leg:K.s1,boot:K.d1,body:'#3a5aa8',body2:'#5a7ac8',belt:K.w1},f,({R,P,L,hx,hw,top,by,bx,bw,bh})=>{
   R(hx-1,top-1,hw+2,4,K.s3);R(hx-1,top-1,hw+2,1,K.s4);R(hx+hw-3,top+2,3,1,K.s2);R(hx+1,top-3,2,2,'#d8443a');P(hx,top-3,'#d8443a');
   R(bx+2,by+1,bw-4,bh-3,'#e8e0c8');R(bx+3,by+2,bw-6,1,'#d8443a');R(bx+bw/2-.5|0,by+1,1,bh-3,'#d8443a');
   R(bx-4,by,5,7,K.s2);R(bx-3,by+1,3,5,'#3a5aa8');P(bx-2,by+3,K.y2);L(bx+bw+1,by+bh-1,bx+bw+5,by-3,K.s4);R(bx+bw,by+bh-2,3,1,K.y1)}),
 ranger:f=>heroSpr({w:16,h:22,hw:7,hh:6,bw:7,lh:5,top:2,skin:'#f0d0a8',leg:'#5c3e28',boot:K.w0,body:'#3e6a30',body2:'#5a8a42',belt:K.w2},f,({R,P,L,hx,hw,top,by,bx,bw,bh})=>{
   R(hx-1,top-2,hw+1,4,'#2e5a26');R(hx-1,top,2,6,'#2e5a26');P(hx+hw-1,top-1,'#2e5a26');P(hx+hw,top+1,'#f0d0a8');P(hx+hw+1,top,'#f0d0a8');R(hx+1,top+1,3,1,'#c88a40');
   R(bx-2,by-1,2,8,K.w1);P(bx-2,by-2,K.b1);P(bx-1,by-2,'#d8443a');
   L(bx+bw+3,by-5,bx+bw+5,by+2,K.w3);L(bx+bw+5,by+3,bx+bw+3,by+bh+2,K.w3);L(bx+bw+3,by-5,bx+bw+3,by+bh+2,K.b1)}),
 rogue:f=>heroSpr({w:13,h:16,hw:7,hh:6,bw:7,lh:3,top:1,skin:'#f0c8a0',leg:'#3a2c38',boot:'#f0c8a0',body:'#4a3058',body2:'#6a4880',belt:K.w1},f,({R,P,L,hx,hw,top,by,bx,bw,bh})=>{
   R(hx-1,top-1,hw+1,3,'#7a4a24');P(hx-1,top+2,'#7a4a24');P(hx-1,top+3,'#7a4a24');P(hx+2,top-2,'#7a4a24');P(hx+4,top-2,'#9a6a34');
   R(bx-2,by-1,3,bh+2,'#2e1e3a');R(bx-2,by-1,bw+2,1,'#2e1e3a');L(bx+bw+1,by+bh-2,bx+bw+3,by,K.s4);P(bx+bw+1,by+bh-1,K.y1)}),
 dwarf:f=>heroSpr({w:16,h:18,hw:8,hh:6,bw:10,lh:3,top:3,skin:'#e8a880',leg:'#5c3e28',boot:K.d1,body:'#8a5a36',body2:'#a87446',belt:K.t1},f,({R,P,L,hx,hw,top,by,bx,bw,bh})=>{
   R(hx-1,top-2,hw+2,3,K.t2);R(hx-1,top-2,hw+2,1,K.t3);R(hx+hw-4,top-1,3,2,'#6ac8e8');P(hx+hw-3,top-1,'#e8f8ff');R(hx+1,top-1,2,2,'#6ac8e8');
   R(hx+2,top+3,hw-1,5,'#d86a2a');R(hx+3,top+8,hw-3,2,'#d86a2a');P(hx+4,top+5,'#f08a3a');P(hx+6,top+6,'#b0501e');
   R(bx+2,by+2,bw-4,bh-2,'#5c3e28');R(bx-3,by-2,3,8,K.s1);R(bx-3,by-4,1,2,K.s2);
   R(bx+bw,by+bh-3,1,4,K.w2);R(bx+bw,by+bh-5,4,2,K.s2);P(bx+bw+3,by+bh-6,K.s3)}),
 tiefling:f=>heroSpr({w:16,h:22,hw:7,hh:6,bw:8,lh:5,top:3,skin:'#c84a3e',skin2:'#a83a30',leg:'#3a2258',boot:K.d0,body:'#5e3a8e',body2:'#8a62c0',belt:K.y1},f,({R,P,L,hx,hw,top,by,bx,bw,bh,h,s})=>{
   R(hx,top-1,hw,2,'#2a1a28');P(hx,top-2,K.d1);P(hx-1,top-3,K.d1);P(hx-1,top-4,K.b0);P(hx+hw-1,top-2,K.d1);P(hx+hw,top-3,K.d1);P(hx+hw,top-4,K.b0);
   P(hx+hw-2,top+3,K.y2);P(hx+hw-4,top+3,K.y2);
   R(bx-1,by+bh-1,bw+2,4,'#5e3a8e');R(bx,by+bh+2,bw,1,'#3a2258');
   L(bx-2,by+bh,bx-5,by+bh+3+s,'#a83a30');P(bx-5,by+bh+4,'#a83a30');
   R(bx+bw+1,by+bh-4,3,3,K.f1);P(bx+bw+2,by+bh-5,K.f2);P(bx+bw+2,by+bh-3,K.f3)}),
 orc:f=>heroSpr({w:18,h:22,hw:8,hh:6,bw:10,lh:5,top:3,skin:'#7a9a5a',skin2:'#5e7e44',leg:'#4a3020',boot:K.d1,body:'#6a4a30',body2:'#8a6a44',belt:K.w0},f,({R,P,L,hx,hw,top,by,bx,bw,bh})=>{
   R(hx+2,top-3,3,3,'#1e1a1a');R(hx+1,top-1,5,1,'#1e1a1a');P(hx+hw-2,top+4,K.b1);P(hx+hw-4,top+4,K.b1);
   R(bx-2,by-1,5,3,'#b8a890');R(bx+bw-3,by-1,5,3,'#b8a890');P(bx-1,by-1,'#e8e0c8');
   R(bx+2,by+3,bw-4,1,'#5e1a14');
   L(bx+bw+1,by+bh,bx+bw+4,by-6,K.w2);R(bx+bw+3,by-7,4,5,K.s3);R(bx+bw+3,by-7,4,1,K.s4);R(bx+bw+6,by-6,1,3,K.s2)}),
 firbolg:f=>heroSpr({w:18,h:25,hw:8,hh:7,bw:10,lh:5,top:3,skin:'#8ea0c8',skin2:'#6e80a8',leg:'#4a3a2a',boot:K.w0,body:'#3e6a30',body2:'#5a8a42',belt:K.w2},f,({R,P,L,C,hx,hw,hh,top,by,bx,bw,bh})=>{
   R(hx-2,top+1,2,3,'#8ea0c8');P(hx-3,top+2,'#6e80a8');R(hx,top-1,hw,2,'#e8e0d0');R(hx+hw-1,top+3,2,2,'#7a8cb8');
   R(hx+2,top+hh-1,hw-2,4,'#e8e0d0');R(hx+3,top+hh+3,2,2,'#c8c0b0');
   R(bx-1,by,bw+2,2,'#2e5a26');P(bx+1,by+1,K.g3);P(bx+6,by,'#d86a9a');P(bx+8,by+1,K.g4);
   L(bx+bw+2,by+bh+5,bx+bw+2,by-8,K.w2);P(bx+bw+1,by-8,K.g2);P(bx+bw+3,by-9,K.g3);P(bx+bw+3,by-7,K.g2);P(bx+bw+1,by-6,K.g3)}),
 gnome:f=>heroSpr({w:13,h:18,hw:7,hh:5,bw:7,lh:3,top:7,skin:'#f0c8a0',leg:'#3a3a5e',boot:K.w0,body:'#3a5aa8',body2:'#5a7ac8',belt:K.y1},f,({R,P,L,hx,hw,hh,top,by,bx,bw,bh})=>{
   R(hx-1,top-1,hw+2,2,'#3a2a8e');R(hx,top-3,hw,2,'#3a2a8e');R(hx+1,top-5,hw-2,2,'#4a3aa8');R(hx+3,top-7,2,2,'#4a3aa8');P(hx+5,top-7,'#4a3aa8');
   P(hx+2,top-3,K.y2);P(hx+4,top-5,K.y3);P(hx+5,top-1,K.y2);
   R(hx+1,top+hh-2,hw-1,3,'#f4f0e8');P(hx+2,top+hh+1,'#d4d0c8');
   R(bx+bw+1,by-3,1,bh+5,K.w2);R(bx+bw,by-6,3,3,K.t2);P(bx+bw+1,by-5,K.f2);P(bx+bw+1,by-6,K.t3)})
};
const BEAR=[0,1].map(f=>mk(22,17,({R,P})=>{const a='#6a4428',b='#8a5a34',c='#a87446';R(3,5,15,7,a);R(4,4,13,3,b);R(14,2,7,6,a);R(15,1,2,2,a);R(19,1,1,2,a);R(15,3,5,3,b);P(18,4,K.d0);R(20,5,2,2,'#3a2418');P(21,5,K.d0);R(5,6,9,2,c);const l=f?1:0;R(4,12,3,5-l,a);R(8,12,3,4+l,a);R(13,12,3,5-l,a);R(16,11,3,5+l,a);R(4,16-l,3,1,K.d1);R(16,15+l,3,1,K.d1)}));
const HSPR={};for(const k in HS)HSPR[k]=[0,1].map(HS[k]);

// ================= grid objects and hazards =================
const BARREL=mk(12,14,({R,P})=>{R(1,1,10,13,K.w2);R(0,3,12,9,K.w2);R(1,1,10,1,K.w3);R(2,0,8,1,K.w1);R(0,4,12,1,K.s1);R(0,10,12,1,K.s1);R(2,5,2,5,K.w3);R(8,5,2,5,K.w1);R(4,6,4,3,'#d8443a');P(5,7,K.y2)});
const TURRET=[0,1].map(f=>mk(16,16,({R,P,L})=>{R(2,12,12,4,K.s0);R(3,11,10,1,K.s1);R(6,5,4,7,K.t1);R(6,5,4,1,K.t2);R(4,3,8,4,K.s2);R(4,3,8,1,K.s3);R(11,4,5,2,K.s1);P(15,4,f?K.f2:K.d0);P(7,4,'#6ac8e8')}));
const THORN=[0,1].map(f=>mk(20,18,({L,P,R})=>{const G=['#2e4e22','#4a7a30','#6e5a36'];for(let i=0;i<7;i++){const x=2+i*3,y0=17,y1=3+((i*5+f*2)%6);L(x,y0,x+((i%2)?2:-2),y1,G[i%3])}for(let i=0;i<9;i++)P(2+(i*7)%17,4+(i*5)%12,i%2?'#e8e0c8':'#d86a9a')}));
const POD=[0,1].map(f=>mk(14,12,({R,P})=>{E(P,7,7,6,4-f,'#a84a78');E(P,7,6,5,3-f,'#d86a9a');P(5,5,'#f8d0e0');P(9,6,'#f8d0e0');P(7,4-f,'#fff0f8');R(6,11,3,1,'#5a2a40')}));
const CALT=mk(18,8,({P})=>{for(const[x,y]of[[2,5],[7,2],[12,6],[15,3],[5,7],[10,4]]){P(x,y,K.s3);P(x+1,y,K.s1);P(x,y-1,K.s4)}});
const SNARE=mk(14,6,({R,P})=>{R(1,3,12,1,K.w3);R(3,1,8,4,K.w1);R(4,2,6,2,K.w0);P(2,2,K.s3);P(11,2,K.s3)});
const BOMBI=mk(8,8,({R,P})=>{R(1,2,6,6,K.s0);R(2,1,4,1,K.s0);P(2,3,K.s2);R(4,0,1,2,K.w3);P(5,0,K.f2)});
const HOOKI=mk(6,6,({R,P})=>{R(2,0,1,5,K.s3);R(0,4,5,1,K.s3);P(0,3,K.s3);P(4,3,K.s3)});
const SCROLL=mk(10,8,({R,P})=>{R(1,1,8,6,'#e8dcc0');R(0,0,2,8,K.w3);R(8,0,2,8,K.w3);R(3,3,4,1,K.p2);R(3,5,3,1,K.p2)});
const FLASK=mk(8,10,({R,P})=>{R(3,0,2,2,K.w2);R(1,2,6,8,'#3a3a3a');R(2,3,4,6,K.f1);P(3,4,K.f3)});
const STONE=mk(9,8,({R,P})=>{R(1,1,7,7,'#4a5a8a');R(2,0,5,1,'#6a7aaa');P(3,2,'#aaf');P(5,4,'#8af');P(4,6,'#aaf')});

// ================= the adventure's own sprites (same palette K, same 1px outline) =================
// stone: what the Stilled look like. Any sprite, recoloured to weathered grey by brightness.
const _stoneC=new WeakMap();
function stoneOf(img){if(_stoneC.has(img))return _stoneC.get(img);const c=document.createElement('canvas');c.width=img.width;c.height=img.height;if(img.fp)c.fp=img.fp;if(img.port)c.port=img.port;const g=c.getContext('2d');g.drawImage(img,0,0);
  const d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const l=(a[i]*.3+a[i+1]*.55+a[i+2]*.15)/255,v=l<.2?58:l<.4?96:l<.6?132:l<.8?166:196;a[i]=v;a[i+1]=v-2;a[i+2]=v+8}
  g.putImageData(d,0,0);_stoneC.set(img,c);return c}
// the bandit baron: a big goblin in a stolen coat, the Hour-Stone glowing in his gauntlet
const BARON=[0,1].map(f=>mk(18,22,({R,P,L})=>{const l=f?1:0;
  R(5,17,3,5-l,'#3a2c28');R(10,17,3,4+l,'#3a2c28');R(4,21-l,4,1,K.d0);R(10,20+l,4,1,K.d0);
  R(3,9,12,9,'#6a2a22');R(3,9,12,1,'#8e3a2e');R(8,9,2,9,K.y1);R(3,15,12,1,K.w0);P(8,15,K.y2);
  R(4,2,10,7,K.g2);R(4,8,10,1,K.g1);R(5,2,8,1,K.g3);P(3,4,K.g2);P(2,3,K.g2);P(1,2,K.g1);P(14,4,K.g2);P(15,3,K.g2);P(16,2,K.g1);
  P(6,5,K.f2);P(11,5,K.f2);R(6,7,6,1,K.d0);P(7,7,K.b1);P(10,7,K.b1);
  R(4,0,10,2,'#2a1a14');R(3,1,12,1,'#2a1a14');P(12,0,'#d8443a');
  R(0,10,3,6,'#6a2a22');R(15,9,3,3,K.s2);R(15,12,3,4,K.s3);R(16,13,1,2,'#7ae8ff');P(16,12,'#e8ffff')}));
// Tock, the talking wisp (drawn as a tiny bright core; the glow is a light)
const TOCK=mk(6,6,({R,P})=>{R(1,1,4,4,'#cfefff');R(2,0,2,6,'#cfefff');R(0,2,6,2,'#cfefff');R(2,2,2,2,'#ffffff');P(2,2,'#5a7aa8');P(3,2,'#5a7aa8')},false);
// a sleeping stone: a statue with a closed-eye face (they move only when you stand still)
const SSTONE=[0,1].map(f=>mk(14,20,({R,P})=>{R(2,4,10,15,K.s1);R(3,3,8,2,K.s2);R(3,4,8,13,K.s2);R(4,4,6,1,K.s3);R(3,17,8,2,K.s1);R(1,18,12,2,K.s0);
  R(4,8,2,1,f?'#7ae8ff':K.s0);R(8,8,2,1,f?'#7ae8ff':K.s0);R(6,12,2,1,K.s0);P(4,15,'#4a7a30');P(10,6,'#4a7a30');P(9,15,K.g1)}));
const PLATE=mk(18,10,({R,P})=>{R(1,2,16,7,K.s1);R(2,2,14,6,K.s2);R(3,3,12,4,K.s1);R(7,4,4,2,'#f0c040');P(8,4,'#fff4a0')});
const PLATE_ON=mk(18,10,({R,P})=>{R(1,2,16,7,K.s1);R(2,2,14,6,K.s2);R(3,3,12,4,'#3a5a8a');R(7,4,4,2,'#7ae8ff');P(8,4,'#e8ffff')});
// the old well at the heart of Tumbledown
const WELL=mk(30,34,({R,P,L})=>{R(3,22,24,11,K.s1);R(3,22,24,2,K.s3);for(let x=4;x<27;x+=5)R(x,25,1,8,K.s0);for(let y=27;y<33;y+=3)R(3,y,24,1,K.s0);R(6,20,18,3,'#1a2a3a');R(7,21,16,1,'#2a4a6a');
  R(4,4,2,19,K.w1);R(24,4,2,19,K.w1);R(4,4,2,1,K.w3);R(24,4,2,1,K.w3);R(5,10,20,1,K.w2);R(14,10,2,7,K.b0);R(13,16,4,3,K.w2);
  for(let y=0;y<6;y++){R(1+y,y,28-y*2,1,y%2?K.r1:K.r2)}R(0,5,30,1,K.r0)});
// a windmill on the Petal Road: its sails turn with the wind, which keeps no turns at all
const MILLB=mk(40,52,({R,P})=>{R(8,22,24,28,K.b0);R(9,22,22,1,'#fff8e8');for(let y=26;y<50;y+=4)R(8,y,24,1,'#cfc4a8');R(10,24,2,26,'#d8ccb0');R(28,24,2,26,'#a89c80');
  for(let y=0;y<14;y++){const hw=Math.floor(y*.9)+3;R(20-hw,8+y,hw*2,1,y%3?K.r1:K.r2)}R(6,21,28,2,K.r0);
  R(17,38,7,12,K.w0);R(18,39,5,11,K.w1);R(20,39,1,11,K.w0);P(22,44,K.y2);R(13,28,4,4,K.w0);R(14,29,2,2,K.y2);R(25,28,4,4,K.w0);R(26,29,2,2,K.y2);R(18,10,4,4,K.w2)});
function millSails(g,cx,cy,a){g.save();g.translate(cx,cy);g.rotate(a);for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.fillStyle=K.w1;g.fillRect(-1,0,2,26);g.fillStyle='#e8dcc0';g.fillRect(1,6,6,19);g.fillStyle='#c8bca0';for(let y=8;y<25;y+=4)g.fillRect(1,y,6,1)}g.fillStyle=K.w0;g.fillRect(-2,-2,4,4);g.restore()}
// a notice board, a signpost, a cart, a market crate
const BOARD=mk(26,26,({R,P})=>{R(3,8,2,18,K.w1);R(21,8,2,18,K.w1);R(1,3,24,14,K.w2);R(2,4,22,12,K.w3);R(1,3,24,1,K.w4);R(0,2,26,2,K.w0);
  R(4,6,6,7,'#e8dcc0');R(5,8,4,1,K.w1);R(5,10,3,1,K.w1);R(12,5,9,5,'#f0e4c8');R(13,7,6,1,K.r1);R(13,11,7,4,'#e8dcc0');R(14,12,5,1,K.w1);P(7,6,'#d8443a');P(16,5,'#3a5aa8');P(16,11,'#d8443a')});
const POST=mk(18,24,({R,P})=>{R(8,4,2,20,K.w1);R(8,4,1,20,K.w2);R(1,5,15,5,K.w3);R(16,6,1,3,K.w3);R(17,7,1,1,K.w3);R(2,6,12,1,K.w1);R(2,8,9,1,K.w1);R(3,12,14,5,K.w2);R(2,13,1,3,K.w2);R(4,14,10,1,K.w0);R(5,0,8,4,K.w0);R(6,1,6,2,K.g2)});
const CART=mk(34,22,({R,P,L,C})=>{R(4,6,24,9,K.w2);R(4,6,24,1,K.w3);for(let x=6;x<28;x+=5)R(x,7,1,8,K.w1);R(2,14,28,2,K.w0);L(28,13,34,19,K.w1);
  C(9,17,4,K.w0);C(9,17,3,K.w1);P(9,17,K.s3);R(20,18,10,3,K.w0);L(20,18,26,21,K.w1);R(7,3,8,4,'#e8dcc0');R(16,4,6,3,'#a07446');P(10,3,'#d8443a')});
const CRATE=mk(14,14,({R,P,L})=>{R(1,2,12,11,K.w2);R(1,2,12,1,K.w3);R(1,12,12,1,K.w0);L(2,3,12,12,K.w1);L(12,3,2,12,K.w1);R(1,2,1,11,K.w1);R(12,2,1,11,K.w1)});
// a spiked barricade (the Toll Gate) and a portcullis (the Tolling Gate)
const BARRI=mk(26,22,({R,P,L})=>{for(let i=0;i<5;i++){const x=2+i*5;R(x,6,3,15,K.w1);R(x,6,1,15,K.w2);P(x+1,4,K.w2);P(x+1,3,K.b1)}R(0,10,26,3,K.w0);R(0,16,26,3,K.w0);L(1,7,25,20,K.w3);L(25,7,1,20,K.w3);R(9,11,8,6,'#e8dcc0');R(10,13,6,1,'#d8443a')});
const GATE=[0,1].map(o=>mk(24,30,({R,P})=>{R(0,0,24,4,K.s1);R(0,0,24,1,K.s3);R(0,4,3,26,K.s1);R(21,4,3,26,K.s1);
  if(!o){for(let x=4;x<21;x+=4)R(x,4,2,25,K.s0);for(let y=8;y<29;y+=6)R(3,y,18,2,K.s0);for(let x=4;x<21;x+=4)P(x,28,K.s3)}else{for(let x=4;x<21;x+=4)R(x,4,2,4,K.s0);R(3,7,18,2,K.s0)}}));
// a fairy ring of caps, a bed, a hearth, a throne, a table, a workbench, a bookshelf, an Hour-Stone pedestal
const FRING=mk(40,22,({P,R})=>{for(let i=0;i<14;i++){const a=i/14*6.283,x=20+Math.cos(a)*17,y=11+Math.sin(a)*8;R(x-1,y,3,2,'#f0e4d0');R(x-2,y-2,5,2,i%2?'#d86a9a':'#c84a4a');P(x-1,y-2,'#fff')}});
const BED=mk(22,16,({R,P})=>{R(1,4,20,10,K.w1);R(1,13,20,2,K.w0);R(2,5,18,7,'#8e3a2e');R(2,5,18,1,'#b8523e');R(14,3,6,5,'#e8dcc0');R(15,4,4,3,'#fff8e8');R(0,2,2,13,K.w2);R(20,2,2,13,K.w2)});
const HEARTH=[0,1].map(f=>mk(24,26,({R,P})=>{R(0,4,24,22,K.s1);R(0,4,24,2,K.s3);for(let y=8;y<26;y+=4)R(0,y,24,1,K.s0);R(5,12,14,14,'#1a1210');R(7,20+f,10,6-f,K.f0);R(9,17-f,6,9,K.f1);R(11,15+f,2,8,K.f2);R(3,0,18,4,K.s2)}));
const THRONE=mk(20,26,({R,P})=>{R(2,0,16,20,'#5e3a8e');R(4,2,12,16,'#8a62c0');R(2,0,16,2,K.y1);P(4,0,K.y2);P(10,0,K.y2);P(15,0,K.y2);R(0,12,4,12,K.w1);R(16,12,4,12,K.w1);R(2,18,16,6,K.w2);R(2,18,16,1,K.w3);R(3,24,3,2,K.w0);R(14,24,3,2,K.w0)});
const TABLE=mk(26,16,({R,P,C})=>{R(1,4,24,6,K.w2);R(1,4,24,1,K.w3);R(3,10,2,6,K.w1);R(21,10,2,6,K.w1);C(7,3,2,'#e8dcc0');R(12,1,3,3,K.s2);P(13,0,K.f2);R(17,2,5,2,'#c49a64')});
const BENCHW=mk(26,22,({R,P,L})=>{R(1,8,24,4,K.w2);R(1,8,24,1,K.w3);R(2,12,2,10,K.w1);R(22,12,2,10,K.w1);R(4,4,6,4,K.s2);R(5,5,4,2,K.s3);L(13,7,18,2,K.w1);R(17,1,3,3,K.s2);R(20,5,4,3,'#d8443a');P(21,4,K.f2)});
const SHELF=mk(22,30,({R,P})=>{R(0,0,22,30,K.w1);R(1,1,20,28,K.w0);for(let y=7;y<29;y+=7)R(1,y,20,1,K.w2);const C=['#8e3a2e','#3a5aa8','#4a7a30','#c49a64','#5e3a8e'];for(let r=0;r<4;r++)for(let i=0;i<6;i++)R(2+i*3,1+r*7+1,2,5,C[(i+r*2)%5])});
const PEDESTAL=[0,1].map(f=>mk(16,24,({R,P})=>{R(3,10,10,13,K.s1);R(3,10,10,1,K.s3);R(1,21,14,3,K.s0);R(2,8,12,2,K.s2);R(5,1+f,6,7,'#4a8ab8');R(6,2+f,4,5,'#7ae8ff');P(7,3+f,'#e8ffff')}));
// a fence segment, tall reeds at the water's edge, a rowboat, lily pads
const FENCE=mk(24,14,({R,P})=>{R(0,5,24,2,K.w2);R(0,9,24,2,K.w1);for(const x of[2,11,20]){R(x,1,3,13,K.w1);R(x,1,1,13,K.w3);P(x+1,0,K.w3)}});
const REEDS=[0,1].map(f=>mk(12,16,({L,P})=>{for(let i=0;i<5;i++){const x=1+i*2.4;L(x,15,x+(f?1:-1)*(i%2),3+i%3*2,i%2?K.g1:K.g2)}P(4,3,'#7a5a30');P(4,4,'#7a5a30');P(8,5,'#7a5a30')}));
const LILY=mk(10,6,({R,P})=>{R(1,1,8,4,'#3a7a3a');R(2,0,6,6,'#3a7a3a');R(5,2,1,2,'#2a5a2a');P(7,1,'#f8cad6')});
const MATI={petal:mk(7,6,({R,P})=>{R(1,1,5,4,'#f8cad6');R(2,0,3,6,'#e8a4b8');P(3,2,'#fff')}),capcap:mk(8,8,({R,P})=>{R(1,1,6,3,'#d86a9a');R(0,2,8,2,'#a84a78');P(2,1,'#f8d0e0');R(3,4,2,4,'#f0e4d0')}),
 scrap:mk(8,7,({R,P})=>{R(0,2,5,4,K.s2);R(3,0,4,3,K.s1);P(1,3,K.s4);R(5,4,3,3,'#a07446')}),ore:mk(8,7,({C,P})=>{C(4,4,3,'#5a5a66');P(3,2,'#7ae8ff');P(5,4,'#7ae8ff')}),
 wisp:mk(6,6,({R,P})=>{R(1,1,4,4,'#bfe8ff');P(2,2,'#fff')},false)};
