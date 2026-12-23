// ---------- helpers ----------
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rand=Math.random;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const K={o:'#1c1410',w0:'#3e2a1c',w1:'#5c3e28',w2:'#7c5636',w3:'#a07446',w4:'#c49a64',
r0:'#5e231c',r1:'#8e3a2e',r2:'#b8523e',r3:'#d8745a',r4:'#eea07a',
s0:'#3c3b44',s1:'#5c5b66',s2:'#83828e',s3:'#aeadb8',s4:'#d4d3dc',
t0:'#6e5222',t1:'#9a7630',t2:'#c49c42',t3:'#e2c264',t4:'#f4e09a',
p0:'#3a2258',p1:'#5e3a8e',p2:'#8a62c0',p3:'#b894e6',p4:'#e2d0fa',
g0:'#2e4e22',g1:'#4a7a30',g2:'#6ea842',g3:'#9ccc5e',g4:'#c8ec8c',
y0:'#9a6a1a',y1:'#d8a030',y2:'#f4d050',y3:'#fff4a0',b0:'#b8ac90',b1:'#e8e0c8',
d0:'#241a18',d1:'#3a2c28',f0:'#c23a1a',f1:'#f07a1a',f2:'#ffc040',f3:'#fff0a0'};

function mk(w,h,fn,ol=true){
  const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const g=c.getContext('2d');
  const R=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(Math.round(x)+1,Math.round(y)+1,ww,hh)};
  const P=(x,y,col)=>R(x,y,1,1,col);
  const L=(x0,y0,x1,y1,col)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);let dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(let n=0;n<400;n++){P(x0,y0,col);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
  const C=(cx,cy,r,col)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.8)P(cx+x,cy+y,col)};
  fn({R,P,L,C,g});
  if(ol)outline(c);
  return c}
function outline(c){const g=c.getContext('2d'),W=c.width,H=c.height,d=g.getImageData(0,0,W,H),a=d.data,s=new Uint8Array(W*H);
  for(let i=0;i<W*H;i++)s[i]=a[i*4+3]>20?1:0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(s[i])continue;
    if((x>0&&s[i-1])||(x<W-1&&s[i+1])||(y>0&&s[i-W])||(y<H-1&&s[i+W])){a[i*4]=28;a[i*4+1]=20;a[i*4+2]=16;a[i*4+3]=255}}
  g.putImageData(d,0,0)}

// ---------- texture helpers (learned from the trailer: planks, brick courses, tile rows, straw strokes) ----------
function hash(x,y){let h=(x|0)*374761393+(y|0)*668265263;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function planks(R,P,x,y,w,h,step,c){R(x,y,w,h,c[1]);for(let i=x;i<x+w;i+=step){R(i,y,1,h,c[0]);if(i+1<x+w)R(i+1,y,1,h,c[2])}for(let i=x+2;i<x+w;i+=step*2){P(i,y+1,c[3]);P(i,y+h-2,c[3])}}
function bricks(R,P,x,y,w,h,c,bw=5,bh=3){R(x,y,w,h,c[1]);for(let yy=y,row=0;yy<y+h;yy+=bh,row++){R(x,Math.min(yy+bh-1,y+h-1),w,1,c[0]);const off=row%2?Math.floor(bw/2):0;for(let xx=x+off-bw;xx<x+w;xx+=bw){if(xx>=x)R(xx,yy,1,Math.min(bh-1,y+h-yy),c[0]);const a=Math.max(x,xx+1),b=Math.min(x+w,xx+bw);if(b>a)R(a,yy,b-a,1,c[2])}}}
function tileRow(R,P,x0,x1,y,k,pal){x0=Math.round(x0);x1=Math.round(x1);if(x1<=x0)return;const m=k%3;R(x0,y,x1-x0,1,m===2?pal[0]:pal[2]);if(m!==2){const off=((k/3|0)%2)*3;for(let x=x0+off;x<x1;x+=6){P(x,y,pal[1]);if(m===0&&x+1<x1)P(x+1,y,pal[3])}}}
function strawPx(P,x,y,pal){const h=hash(x,(y>>1)*3+(x&1));P(x,y,h<.18?pal[0]:h>.86?pal[3]:h>.55?pal[2]:pal[1])}

// ---------- sprites ----------
const S={};
S.hall=mk(72,56,({R,P,L,C})=>{
  const WD=[K.w0,K.w2,K.w3,K.w4],RF=[K.r0,K.r1,K.r2,K.r3];
  bricks(R,P,3,46,66,10,[K.s0,K.s1,K.s2],6,3);R(3,46,66,1,K.s3);
  planks(R,P,5,26,62,20,4,WD);R(5,26,62,2,K.w0);R(5,44,62,2,K.w1);for(const x of[5,23,41,66])R(x,26,1,20,K.w0);
  for(const wx of[12,52]){R(wx,31,7,8,K.w0);R(wx+1,32,5,6,K.y2);R(wx+1,32,5,1,K.y3);R(wx+3,32,1,6,K.y1);R(wx+1,35,5,1,K.y1);R(wx,39,7,1,K.w3)}
  for(let y=14;y<28;y++){const ins=Math.floor((27-y)*.7);tileRow(R,P,ins,40,y,y-14,RF);P(ins,y,K.r3)}
  for(let y=8;y<28;y++){const hw=Math.floor((y-8)*.85)+1;tileRow(R,P,58-hw,Math.min(72,58+hw),y,y-8,RF);P(58-hw,y,K.w3)}
  R(0,27,72,1,K.r0);
  for(let y=0;y<31;y++){const hw=Math.floor(y*.66)+2;tileRow(R,P,30-hw,30+hw,y,y,RF);P(30-hw,y,K.w3);P(30-hw+1,y,K.w2);P(30+hw-1,y,K.w1)}
  R(10,30,41,1,K.r0);
  C(30,16,3,K.y1);C(30,16,2,K.y2);P(29,15,K.y3);for(const[dx,dy]of[[0,-5],[0,5],[-5,0],[5,0],[-4,-4],[4,-4],[-4,4],[4,4]])P(30+dx,16+dy,K.y2);
  L(28,2,25,0,K.b1);L(32,2,35,0,K.b1);
  R(24,32,13,14,K.w0);R(25,33,11,13,K.w1);R(30,33,1,13,K.w0);for(let y=36;y<46;y+=3){R(25,y,5,1,K.w2);R(31,y,5,1,K.w2)}P(28,40,K.y2);P(32,40,K.y2);R(24,32,13,1,K.w3);
  for(const bx of[19,38]){R(bx,29,4,13,K.p1);R(bx+1,30,2,11,K.p2);R(bx+1,33,2,3,K.y2);P(bx,42,K.p1);P(bx+3,42,K.p1);R(bx-1,29,6,1,K.b0)}
  for(let i=0;i<3;i++){R(58+i*3,46+i*3,12-i*3,3,K.s2);R(58+i*3,46+i*3,12-i*3,1,K.s3)}
});
function tent(pal,green){const[c0,c1,c2,c3,c4]=pal;return mk(32,40,({R,P,L})=>{const top=7,cx=16;
  for(let y=top;y<38;y++){const hw=Math.floor((y-top)*.52)+1;
    for(let x=cx-hw;x<cx+hw;x++){const u=(x-cx+.5)/hw,h=hash(x*3+y,(y>>1)+x*7);let col=h<.22?c1:h>.8?c3:c2;if(u>.4)col=h<.3?c2:h>.7?c4:c3;if(u<-.55)col=h>.65?c2:c1;P(x,y,col)}
    P(cx-hw,y,c0)}
  for(const yy of[16,25,33]){const hw=Math.floor((yy-top)*.52)+1;R(cx-hw+1,yy,hw*2-2,1,c1);for(let x=cx-hw+2;x<cx+hw-1;x+=3)P(x,yy+1,c0)}
  for(let y=20;y<38;y++){const hw=Math.floor((y-20)*.45)+1;R(cx-hw,y,hw*2,1,K.d0);P(cx-hw-1,y,c3);P(cx+hw,y,c4)}
  R(cx-3,22,7,1,K.b1);R(cx,20,1,6,K.b1);P(cx-3,23,K.b0);P(cx+3,23,K.b0);
  R(1,37,30,3,c0);R(2,37,28,1,c1);
  if(green){
    for(const[x,y]of[[7,30],[22,30],[10,23],[19,23]]){P(x,y,K.b1);P(x+1,y+1,K.b1);P(x+2,y,K.b1);P(x+1,y-1,K.b0)}
    R(cx-2,3,5,5,K.b1);P(cx-1,4,K.d0);P(cx+1,4,K.d0);R(cx-1,7,3,1,K.b0);P(cx,6,K.d0);
    L(cx-3,4,cx-7,0,K.b1);L(cx-5,2,cx-8,3,K.b1);L(cx+3,4,cx+7,0,K.b1);L(cx+5,2,cx+8,3,K.b1);
  }else{L(cx-6,0,cx+3,11,K.w1);L(cx+6,0,cx-3,11,K.w2);P(cx-6,0,K.w3);P(cx+6,0,K.w3);R(cx-1,7,3,2,K.w0);P(cx,7,K.w3)}
})}
S.tent=tent([K.t0,K.t1,K.t2,K.t3,K.t4],false);
S.tentg=tent([K.g0,'#3c5a3a','#56785a','#7a9a70','#a8c49a'],true);
S.long=mk(54,40,({R,P,C})=>{
  const WD=[K.w0,K.w2,K.w3,K.w4],SH=['#22160f',K.w0,K.w1,K.w2];
  R(3,35,48,3,K.s1);R(3,35,48,1,K.s2);
  planks(R,P,5,19,44,16,3,WD);R(5,19,44,2,K.w0);for(const x of[5,48])R(x,19,1,16,K.w0);
  R(21,22,12,13,K.w0);R(22,23,10,12,K.d0);R(21,22,12,1,K.w3);R(22,23,10,2,'#3a2418');P(24,33,K.f1);
  for(const wx of[9,39]){R(wx,24,6,5,K.w0);R(wx+1,25,4,3,K.y2);P(wx+1,25,K.y3);R(wx+2,25,1,3,K.y1);R(wx,29,6,1,K.w3)}
  for(let y=0;y<20;y++){const hw=Math.round(9+18*Math.pow(y/19,.55));tileRow(R,P,27-hw,27+hw,y,y,SH);P(27-hw,y,K.w2)}
  R(18,0,18,1,K.w2);R(0,19,54,1,'#22160f');R(23,6,8,5,K.w0);R(24,7,6,3,K.d1);R(26,7,1,3,K.w0);
  for(const[x,y]of[[11,37],[16,38],[40,37]]){C(x,y,2,'#c8641e');P(x-1,y-1,'#f09a4a');P(x,y-3,K.g2)}
  R(1,22,1,15,K.w1);R(0,24,3,4,K.d0);P(1,25,K.y2);P(1,26,K.y1);
});
S.thatch=mk(62,42,({R,P,L})=>{
  const WD=[K.w0,K.w2,K.w3,K.w4],TH=[K.t1,K.t2,K.t3,K.t4];
  R(4,39,54,3,K.s1);R(4,39,54,1,K.s2);
  planks(R,P,6,28,50,11,4,WD);R(6,28,50,2,K.w0);for(const x of[6,20,41,55])R(x,28,1,11,K.w0);
  for(const wx of[10,45]){R(wx,31,7,5,K.d0);R(wx,31,7,1,K.w3);R(wx+3,31,1,5,K.w1)}
  R(26,30,10,9,K.w0);R(27,31,8,8,K.w1);R(31,31,1,8,K.w0);P(29,35,K.y2);
  for(let y=6;y<30;y++){const ins=Math.floor((29-y)*.55);for(let x=ins;x<62-ins;x++)strawPx(P,x,y,TH);if((y-6)%5===4)for(let x=ins;x<62-ins;x+=2)P(x,y,K.t1);P(ins,y,K.t0);P(61-ins,y,K.t4)}
  for(let x=0;x<62;x++)P(x,29+(x%3===0?1:0),x%2?K.t1:K.t0);
  R(13,6,36,1,K.t0);
  for(let y=1;y<9;y++){const hw=y+3;for(let x=31-hw;x<31+hw;x++)strawPx(P,x,y,TH);P(31-hw,y,K.t0)}
  R(26,9,11,10,K.w0);R(27,10,9,8,K.y1);R(27,10,9,2,K.y2);P(28,10,K.y3);R(31,10,1,8,K.w0);R(27,13,9,1,K.w0);R(26,19,11,1,K.w3);
});
S.cottage=mk(48,40,({R,P,C})=>{
  const WD=[K.w0,K.w2,K.w3,K.w4],BL=['#20264a','#34406e','#4a5c98','#7a90cc'];
  bricks(R,P,4,36,40,4,[K.s0,K.s1,K.s2],6,2);
  planks(R,P,6,22,36,14,3,WD);R(6,22,36,2,K.w0);for(const x of[6,41])R(x,22,1,14,K.w0);
  R(20,26,8,10,K.w0);R(21,27,6,9,K.w1);R(24,27,1,9,K.w0);P(22,31,K.y2);
  for(const wx of[9,33]){R(wx,26,6,5,K.w0);R(wx+1,27,4,3,K.y2);P(wx+1,27,K.y3);R(wx+2,27,1,3,K.y1)}
  for(let y=0;y<23;y++){const hw=Math.floor(y*1.04)+2;tileRow(R,P,Math.max(0,24-hw),Math.min(48,24+hw),y,y,BL);if(24-hw>=0)P(24-hw,y,BL[3]);if(24+hw-1<48)P(24+hw-1,y,BL[0])}
  R(0,22,48,1,BL[0]);
  R(20,8,9,8,K.w0);R(21,9,7,6,K.f1);R(21,9,7,2,K.f2);P(22,10,K.f3);R(24,9,1,6,K.w0);R(20,16,9,1,K.w3);
  P(24,0,K.y2);P(24,1,K.y1);
  C(3,35,3,K.s2);R(1,30,5,2,K.s3);R(2,29,3,1,K.s1);P(2,34,K.s3);P(5,37,K.s1);
  R(44,28,1,10,K.w1);R(42,26,6,3,K.w3);R(42,28,6,1,K.w1);
});
function kiln(f){const r=rng(f*13+9),BR=['#4a1a16','#7a2e24','#a8443a','#cc6a52'];return mk(30,52,({R,P,C})=>{
  bricks(R,P,10,2,10,20,BR,5,3);R(9,0,12,3,BR[2]);R(9,0,12,1,BR[3]);R(9,2,12,1,BR[0]);R(10,3,1,19,BR[3]);
  for(let y=20;y<29;y++){const ins=Math.round(10-(y-20)*.85);R(ins,y,30-ins*2,1,(y-20)%3===2?BR[0]:BR[1]);P(ins,y,BR[3])}
  bricks(R,P,3,28,24,20,BR,5,3);R(3,28,1,20,BR[3]);
  for(let y=34;y<48;y++)for(let x=9;x<21;x++){const ins=y>=40||((x-14.5)**2/36+(y-40)**2/36)<=1;if(!ins)continue;const v=(y-34)/14+r()*.55-Math.abs(x-14.5)/12;P(x,y,v>1.05?K.f3:v>.8?K.f2:v>.55?K.f1:v>.35?K.f0:K.d0)}
  for(let a=Math.PI;a<=Math.PI*2+.01;a+=.12){P(14.5+Math.cos(a)*7,40+Math.sin(a)*7,K.s2)}
  R(1,48,28,4,K.s1);R(1,48,28,1,K.s2);R(1,51,28,1,K.s0);
  C(6,24,2,'#c8641e');R(5,21,3,1,'#8a4428');P(5,23,'#f09a4a');
})}
S.kiln=[0,1,2].map(kiln);

function smelter(f){const r=rng(f*31+5);return mk(40,44,({R,P,L})=>{
  R(36,24,2,20,K.w1);
  R(24,36,8,3,K.s1);R(26,39,4,4,K.s0);R(22,36,2,1,K.s1);P(24,36,K.s3);P(25,36,K.s3);
  R(32,35,5,8,K.w2);R(32,37,5,1,K.s1);R(32,40,5,1,K.s1);P(33,35,K.w3);
  for(let y=17;y<26;y++)R(16,y,24,1,y%2?K.r2:K.r1);for(let x=18;x<40;x+=4)R(x,17,1,8,K.r3);R(16,25,24,1,K.r0);
  L(22,26,22,30,K.s2);R(21,30,3,2,K.s2);L(27,26,27,29,K.w2);R(26,29,3,3,K.s1);
  R(2,4,16,40,K.s1);
  for(let y=6;y<44;y+=3){R(2,y,16,1,K.s0);for(let x=2+((y/3|0)%2)*3;x<18;x+=5)R(x,y,1,3,K.s0)}
  R(3,5,1,38,K.s2);R(0,1,20,4,K.s2);R(0,4,20,1,K.s0);R(1,1,18,1,K.s3);
  R(5,28,10,11,K.d0);R(6,27,8,1,K.d0);R(7,26,6,1,K.d0);
  for(let y=29;y<39;y++)for(let x=6;x<14;x++){const v=(y-29)/10+r()*.5;P(x,y,v>1.1?K.f3:v>.85?K.f2:v>.55?K.f1:v>.35?K.f0:K.d0)}
  R(4,39,12,2,K.s2);
})}
S.smelter=[0,1,2].map(smelter);
function cauldron(f){const r=rng(f*17+3);return mk(22,20,({R,P,L,C})=>{
  L(3,19,10,1,K.w1);L(19,19,12,1,K.w1);L(11,0,11,4,K.s0);
  for(let y=15;y<20;y++)for(let x=6;x<16;x++){const v=(y-14)/5+r()*.6;if(v>.5)P(x,y,v>1.2?K.f3:v>.95?K.f2:v>.7?K.f1:K.f0)}
  C(11,10,5,K.d1);R(5,5,13,2,K.s0);R(6,5,11,1,K.s1);P(7,9,K.s1);P(8,8,K.s1);
  R(6,5,11,1,K.g2);for(let i=0;i<3;i++)P(7+Math.floor(r()*9),5,K.g4);
})}
S.cauldron=[0,1,2].map(cauldron);
function farm(s){const r=rng(s+3);return mk(28,14,({R,P})=>{
  R(0,0,28,14,'#3e2a1c');for(let y=1;y<14;y+=4){R(1,y,26,2,'#5e4230');R(1,y,26,1,'#76563a');R(1,y+2,26,1,'#2e2016')}
  for(let y=2;y<14;y+=4)for(let x=3;x<26;x+=5){const xx=x+((y>>2)%2)*2;
    if(s>=1){P(xx,y,K.g1)}if(s>=2){P(xx-1,y-1,K.g2);P(xx+1,y-1,K.g2);P(xx,y-1,K.g1)}if(s>=3){P(xx,y-2,K.g3);P(xx-1,y-2,K.g2);P(xx+1,y-2,K.g3);P(xx,y-3,r()<.25?K.r3:K.g4)}}
})}
S.farm=[0,1,2,3].map(farm);
S.tower=mk(24,54,({R,P,L})=>{
  R(4,16,2,38,K.w1);R(18,16,2,38,K.w1);L(5,24,19,40,K.w0);L(19,24,5,40,K.w0);
  R(10,20,1,34,K.w2);R(14,20,1,34,K.w2);for(let y=22;y<54;y+=3)R(10,y,5,1,K.w3);
  R(2,8,1,7,K.w1);R(21,8,1,7,K.w1);R(2,8,20,1,K.w2);R(2,11,20,1,K.w1);
  R(1,14,22,3,K.w2);R(1,16,22,1,K.w0);R(1,14,22,1,K.w3);
  for(let y=0;y<9;y++){const hw=Math.floor(3+y*1.3);R(12-hw,y,hw*2,1,y%2?K.r2:K.r1);P(12-hw,y,K.r0)}
  P(4,10,K.y2);P(4,11,K.y1);
});
S.lumber=mk(30,18,({R,P,C,L})=>{
  R(1,10,18,7,K.w1);
  for(const[x,y]of[[3,14],[8,14],[13,14],[5,10],[10,10],[8,6]]){C(x,y,2,K.w3);P(x,y,K.w4);P(x+1,y+1,K.w2)}
  R(21,11,7,6,K.w2);R(21,10,7,2,K.w3);P(24,11,K.w4);R(22,12,1,5,K.w1);
  L(24,4,25,10,K.w1);R(21,2,4,3,K.s2);P(21,2,K.s3);
});
S.quarry=mk(26,18,({R,P,C,L})=>{
  C(8,12,6,K.s1);C(17,13,5,K.s2);C(12,8,4,K.s2);P(10,6,K.s3);P(11,6,K.s3);P(15,10,K.s3);P(5,9,K.s2);R(3,16,20,2,K.s0);
  L(20,2,23,12,K.w2);L(17,3,22,1,K.s3);L(22,1,24,4,K.s3);
});
S.idol=mk(26,42,({R,P,L})=>{
  R(4,36,18,6,K.s1);R(4,36,18,1,K.s2);R(4,39,18,1,K.s0);P(9,37,K.s3);P(16,40,K.s3);
  R(7,20,12,16,K.w2);for(let x=8;x<19;x+=3)R(x,20,1,16,K.w1);R(8,26,10,5,K.d0);R(9,26,2,3,K.b1);R(15,26,2,3,K.b1);P(12,30,K.b1);
  R(5,8,16,12,K.g2);R(5,18,16,2,K.g1);R(6,9,14,1,K.g3);
  R(1,9,4,3,K.g2);R(21,9,4,3,K.g2);P(0,8,K.g2);P(25,8,K.g2);P(1,11,K.g1);P(24,11,K.g1);
  R(8,11,3,3,K.y2);P(9,12,K.d0);R(15,11,3,3,K.y2);P(16,12,K.d0);
  R(9,16,8,1,K.d0);P(10,17,K.b1);P(15,17,K.b1);P(18,14,K.r3);P(7,14,K.r3);
  R(6,4,14,4,K.y1);R(6,4,14,1,K.y2);for(const[x,h]of[[6,2],[10,3],[13,4],[16,3],[19,2]])R(x,4-h,1,h,K.y2);P(13,5,K.r2);P(9,6,K.p2);P(17,6,K.p2);
});
S.crystal=mk(24,30,({R,P,L})=>{
  const shard=(cx,top,bot,hw)=>{for(let y=top;y<bot;y++){const w=Math.min(hw,Math.floor((y-top)*.75)+1);R(cx-w,y,w,1,K.p1);R(cx,y,w,1,K.p2);P(cx,y,K.p3);P(cx-w,y,K.p0);if(w>2)P(cx+w-1,y,K.p3)}};
  shard(5,11,26,4);shard(19,8,26,4);shard(12,0,26,5);
  P(13,4,K.p4);P(14,7,K.p4);P(14,8,K.p4);P(15,12,K.p3);L(10,9,9,22,K.p0);P(20,12,K.p4);P(6,15,K.p3);
  R(2,25,20,4,K.s1);R(1,26,22,2,K.s1);R(2,25,20,1,K.s2);R(3,28,18,1,K.s0);P(5,26,K.s3);P(15,27,K.s3);P(10,26,K.s2);
});
S.lantern=mk(9,24,({R,P})=>{R(2,3,1,21,K.w1);R(1,22,3,2,K.w0);R(2,2,5,1,K.w1);R(5,3,1,1,K.s0);R(4,4,4,5,K.d0);R(5,5,2,3,K.y2);P(5,5,K.y3);R(4,9,4,1,K.s1)});
function banner(f){return mk(10,26,({R,P})=>{
  R(1,1,1,25,K.w1);R(0,0,10,2,K.b0);
  for(let y=2;y<17;y++){const s=Math.round(Math.sin(f*1.57+y*.45)*.8*(y/16));R(2+s,y,7,1,K.r2);P(2+s,y,K.r1);P(8+s,y,K.r1);if(y>=6&&y<=11){const w=y<8?1:y<10?3:1;R(5+s-(w>>1),y,w,1,y===11?K.f1:K.f2)}}
  const s=Math.round(Math.sin(f*1.57+17*.45)*.8);R(2+s,17,3,1,K.r1);R(6+s,17,3,1,K.r1);
})}
S.banner=[0,1,2,3].map(banner);
S.totem=mk(30,34,({R,P,L})=>{
  for(const x of[2,14,26]){R(x,2,2,32,K.w1);R(x,2,1,32,K.w2)}
  R(0,1,30,2,K.w2);R(0,1,30,1,K.w3);R(0,3,30,1,K.w0);
  const sk=(x,y)=>{R(x-2,y,5,4,K.b1);R(x-1,y+4,3,1,K.b0);P(x-1,y+1,K.d0);P(x+1,y+1,K.d0);P(x-2,y,K.b0);P(x,y+3,K.b0)};
  for(const x of[8,20]){R(x,4,1,26,K.w0);sk(x,7);P(x-1,13,K.b1);P(x+1,13,K.b1);sk(x,15);sk(x,23)}
  R(27,4,1,5,K.s1);R(25,9,5,6,K.d0);R(26,10,3,4,K.y2);P(26,10,K.y3);R(25,15,5,1,K.s1);
  R(0,32,30,2,K.w0);
});
S.stock=mk(28,24,({R,P})=>{
  R(25,0,1,14,K.w1);R(23,2,5,5,K.d0);R(24,3,3,3,K.y2);P(24,3,K.y3);R(23,7,5,1,K.s1);
  R(1,8,25,15,K.w0);
  const log=(x,y)=>{R(x+1,y,3,1,K.w3);R(x,y+1,5,3,'#d8bc82');R(x+1,y+4,3,1,K.w2);P(x,y+1,K.w3);P(x,y+3,K.w2);P(x+4,y+1,K.w3);P(x+4,y+3,K.w2);P(x+2,y+2,K.w2);P(x+1,y+1,'#f0dca8');P(x+3,y+3,'#b89660')};
  [[2,18],[7,18],[12,18],[17,18],[22,18]].forEach(p=>log(...p));
  [[4,13],[9,13],[14,13],[19,13]].forEach(p=>log(...p));
  [[7,8],[12,8],[17,8]].forEach(p=>log(...p));
  [[9,3],[14,3]].forEach(p=>log(...p));
  R(1,23,26,1,K.w1);
});
S.burrow=mk(22,12,({R,C,P})=>{C(11,8,6,K.w1);C(6,9,4,K.w2);C(16,9,4,K.w2);R(0,10,22,2,K.w1);C(11,9,3,K.d0);R(8,9,7,3,K.d0);P(5,6,K.w3);P(16,6,K.w3)});
S.sign=mk(14,18,({R,P})=>{R(6,4,2,14,K.w1);R(1,3,11,4,K.w3);R(1,6,11,1,K.w1);P(12,4,K.w3);P(12,5,K.w3);R(3,5,6,1,K.w1);R(2,9,9,3,K.w2);R(2,11,9,1,K.w1);P(1,10,K.w2)});
S.pile=mk(18,10,({R,P,C})=>{C(9,6,4,K.t2);C(5,7,3,K.t2);C(13,7,3,K.t1);for(let i=0;i<8;i++)P(3+i*2,4+(i%3),K.t3);R(1,8,16,2,K.t1)});
const DP=['#2c2026','#45343c','#5e4a54','#7a6470'];
function deadTree(seed){const r=rng(seed);return mk(36,42,({R,L})=>{
  for(let y=26;y<42;y++){const w=y>38?6:4;R(18-w/2,y,w,1,DP[1]);R(18-w/2,y,1,1,DP[2])}
  L(15,41,10,41,DP[1]);L(21,41,27,41,DP[1]);
  const br=(x,y,a,len,d)=>{const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len;L(x,y,ex,ey,d>2?DP[1]:DP[2]);if(d>2)L(x+1,y,ex+1,ey,DP[0]);if(d>0){br(ex,ey,a-.45-r()*.3,len*.72,d-1);br(ex,ey,a+.45+r()*.3,len*.72,d-1)}else{L(ex,ey,ex+Math.cos(a+.3)*2,ey-2,DP[3])}};
  br(18,27,-Math.PI/2+(r()-.5)*.3,11,4);
})}
S.dead=[11,23,37].map(deadTree);
const LF=[['#2f3e28','#465a34','#5f7442','#7e9256'],['#3a4a2c','#55683c','#71874c','#93a66a']];
function tree(seed,big,pal){const r=rng(seed),w=big?78:38,h=big?70:44;return mk(w,h,({R,C,P})=>{
  if(!big){R(w/2-2,h-14,4,14,K.w1);R(w/2-2,h-14,1,14,K.w0);R(w/2+1,h-14,1,14,K.w2)}
  const cx=w/2,cy=big?h*.5:h*.38,n=big?11:6,bl=[];
  for(let i=0;i<n;i++){const a=r()*6.28,d=r()*(big?20:8);bl.push([cx+Math.cos(a)*d*1.3,cy+Math.sin(a)*d*.8,(big?13:8)+Math.floor(r()*(big?6:3))])}
  for(const[x,y,rr]of bl)C(x,y+1,rr,pal[0]);
  for(const[x,y,rr]of bl)C(x,y,rr-1,pal[1]);
  for(const[x,y,rr]of bl)C(x-1,y-2,rr-3,pal[2]);
  for(let i=0;i<(big?90:30);i++){const[x,y,rr]=bl[i%n];const a=r()*6.28,d=r()*(rr-3);P(x-1+Math.cos(a)*d,y-2+Math.sin(a)*d,r()<.5?pal[3]:pal[2])}
})}
S.tree=[3,9,15].map(s=>tree(s,false,LF[0]));
S.big=[5,8,13].map(s=>tree(s,true,['#59684a','#76875e','#93a379','#b2c093']));
S.bush=[4,6].map(s=>mk(16,10,({C,P})=>{const r=rng(s);C(5,6,4,LF[1][1]);C(11,6,4,LF[1][1]);C(8,4,4,LF[1][2]);for(let i=0;i<6;i++)P(3+r()*10,2+r()*6,LF[1][3]);if(s===6){P(5,4,K.r3);P(11,5,K.r3)}}));
const TUN=['#8e3a2e','#5e3a8e','#7c5636','#3e6a8a','#a07446','#4a6a30'];
function gob(f,tun,crown){return mk(9,12,({R,P})=>{
  const by=f===0?0:0;
  if(f===0){P(3,11,K.d0);P(5,11,K.d0)}else if(f===1){P(2,11,K.d0);P(5,11,K.d0)}else{P(3,11,K.d0);P(6,11,K.d0)}
  R(3,8,3,3,tun);P(3,8,K.g1);
  if(crown){R(1,8,1,3,K.r1);R(7,8,1,3,K.r1);R(2,8,5,1,K.r2)}
  R(2,3+by,5,5,K.g2);R(2,7,5,1,K.g1);R(3,3,3,1,K.g3);
  P(1,4,K.g2);P(0,3,K.g2);P(7,4,K.g2);P(8,3,K.g2);
  P(3,5,K.d0);P(5,5,K.d0);
  if(crown){R(2,1,5,2,K.y2);P(2,0,K.y2);P(4,0,K.y2);P(6,0,K.y2);P(4,2,K.r2)}
})}
S.gob=TUN.map(t=>[0,1,2].map(f=>gob(f,t,false)));
S.king=[0,1,2].map(f=>gob(f,'#5e3a8e',true));
const BP=['#26141e','#523246','#7a5268','#a8849a'];
function boss(f){const r=rng(99);return mk(24,32,({L,P,C})=>{
  const lg=f?2:-1;
  L(9,22,6+lg,31,BP[1]);L(10,22,7+lg,31,BP[2]);L(14,22,17-lg,31,BP[1]);L(15,22,18-lg,31,BP[2]);
  for(let i=0;i<30;i++){const a=r()*6.28,b=a+1.4+r()*1.4;L(12+Math.cos(a)*7,18+Math.sin(a)*6,12+Math.cos(b)*7,18+Math.sin(b)*6,BP[i%4])}
  L(5,16,0,11+(f?1:0),BP[1]);L(2,13,0,15,BP[2]);L(19,16,23,11-(f?1:0),BP[1]);L(22,13,23,15,BP[2]);
  C(12,8,4,'#9a8a7a');C(12,8,3,'#d0c0ac');P(11,6,'#f0e4d0');P(12,6,'#f0e4d0');
  L(10,4,8,0,BP[2]);L(9,2,7,2,BP[2]);L(14,4,16,0,BP[2]);L(15,2,17,1,BP[2]);
  P(10,8,K.f2);P(14,8,K.f2);P(11,11,BP[0]);P(12,11,BP[0]);P(13,11,BP[0]);
})}
S.boss=[0,1].map(boss);
const RW=176,RH=116;
S.room=mk(RW,RH,({R,P,C})=>{
  R(0,0,RW,RH,'#0c0806');
  R(8,6,160,32,K.w1);for(let y=10;y<38;y+=5)R(8,y,160,1,K.w0);for(const x of[8,58,113,165])R(x,6,3,32,K.w0);
  R(8,38,160,72,K.w2);for(let y=38;y<110;y+=6){R(8,y,160,1,K.w1);for(let x=8+((y/6|0)%3)*14;x<168;x+=42)R(x,y,1,6,K.w1)}
  R(8,38,160,2,K.w0);
  R(0,0,8,RH,K.d1);R(168,0,8,RH,K.d1);R(0,110,RW,6,K.d1);R(78,110,20,6,K.w1);R(0,0,RW,6,K.d1);
  R(74,8,28,30,K.s1);for(let y=10;y<38;y+=4){R(74,y,28,1,K.s0)}R(72,8,32,3,K.s2);R(80,20,16,18,K.d0);R(81,19,14,1,K.d0);
  R(28,14,12,12,K.w0);R(29,15,10,10,'#5a7a92');R(33,15,1,10,K.w0);R(29,19,10,1,K.w0);P(30,16,'#9ac0d8');
  R(120,16,28,2,K.w3);for(let i=0;i<5;i++){R(122+i*5,11,3,5,[K.p2,K.g2,K.r2,K.y1,K.s2][i]);P(122+i*5,11,K.s4)}
  for(const by of[46,68]){R(14,by,26,14,K.t1);R(14,by+5,26,9,K.r1);R(14,by+5,26,1,K.r2);R(16,by+1,7,4,K.b1)}
  R(66,66,44,26,K.r1);R(68,68,40,22,K.r2);for(let x=70;x<106;x+=4)P(x,69,K.y1),P(x,88,K.y1);
  R(120,62,30,4,K.w3);R(120,66,30,8,K.w2);R(122,74,2,8,K.w1);R(146,74,2,8,K.w1);P(128,61,K.s3);R(127,60,3,2,K.s2);P(140,61,K.y2);
  R(116,78,6,5,K.w2);R(148,78,6,5,K.w2);
  R(142,42,16,10,K.w2);R(142,42,16,2,K.w3);R(142,46,16,1,K.y1);P(150,47,K.y2);
});
// icons
const IC={
 gob:mk(9,8,({R,P})=>{R(2,1,5,5,K.g2);R(2,5,5,1,K.g1);P(1,2,K.g2);P(0,1,K.g2);P(7,2,K.g2);P(8,1,K.g2);P(3,3,K.d0);P(5,3,K.d0);R(3,6,3,2,K.r1)}),
 wood:mk(10,7,({R,C,P})=>{R(1,1,7,5,K.w2);R(1,1,7,1,K.w3);C(8,3,2,K.w3);P(8,3,K.w4)}),
 stone:mk(9,7,({C,P})=>{C(4,4,3,K.s2);C(6,4,2,K.s1);P(3,2,K.s3);P(4,2,K.s4)}),
 food:mk(8,8,({R,C,P})=>{C(4,3,3,K.r2);P(3,2,K.b1);P(5,3,K.b1);R(3,5,3,3,K.b1)}),
 gold:mk(8,8,({C,P})=>{C(4,4,3,K.y1);C(4,4,2,K.y2);P(3,3,K.y3);P(4,5,K.y0)})};
const icon=k=>IC[k].toDataURL();

// ---------- lights ----------
function mkLight(r,rgb,str){const c=document.createElement('canvas');c.width=c.height=r*2;const g=c.getContext('2d'),d=g.createImageData(r*2,r*2);
  for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){const t=1-Math.hypot(x-r+.5,y-r+.5)/r;if(t<=0)continue;const a=Math.ceil(Math.pow(t,1.6)*5)/5*str;const i=(y*r*2+x)*4;d.data[i]=rgb[0];d.data[i+1]=rgb[1];d.data[i+2]=rgb[2];d.data[i+3]=a*255}
  g.putImageData(d,0,0);return c}
const LT={w:mkLight(30,[255,170,80],.42),f:mkLight(42,[255,120,40],.5),p:mkLight(26,[170,110,255],.45),s:mkLight(5,[220,255,140],.9)};


function segD(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=((px-x1)*dx+(py-y1)*dy)/l;t=clamp(t,0,1);return Math.hypot(x1+t*dx-px,y1+t*dy-py)}
const E=(P,cx,cy,rx,ry,col)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x*x)/(rx*rx+.25)+(y*y)/(ry*ry+.25)<=1)P(cx+x,cy+y,col)};
const inTri=(x,y,a,b,c)=>{const sg=(p,q,r)=>(p[0]-r[0])*(q[1]-r[1])-(q[0]-r[0])*(p[1]-r[1]);const pt=[x,y],d1=sg(pt,a,b),d2=sg(pt,b,c),d3=sg(pt,c,a);return!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
const fire=(P,r,x0,x1,y0,y1,cx,spread)=>{for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const v=(y-y0)/(y1-y0)+r()*.6-Math.abs(x-cx)/spread;if(v>.5)P(x,y,v>1.15?K.f3:v>.9?K.f2:v>.7?K.f1:K.f0)}};
LT.b=mkLight(26,[110,170,255],.45);LT.t=mkLight(34,[110,240,220],.4);LT.l=mkLight(30,[255,80,20],.5);LT.c=mkLight(36,[255,190,90],.55);

// ===== blossom grove =====
const PK=['#9a5070','#cc7c98','#e8a2b8','#f6c6d4','#fff0f4'];
function blossom(seed,w,h){const r=rng(seed);return mk(w,h,({R,L,C,P})=>{const cx=w/2|0,tr='#3a2628';
  R(cx-2,h-16,4,16,tr);R(cx-1,h-16,1,16,'#5a3a38');L(cx,h-14,cx-w*.3,h*.42,tr);L(cx,h-14,cx+w*.3,h*.4,tr);L(cx,h-15,cx+2,h*.3,tr);
  const bl=[],n=Math.round(w*h/150);
  for(let i=0;i<n;i++){const a=r()*6.28,d=Math.sqrt(r());bl.push([cx+Math.cos(a)*d*(w/2-9),h*.36+Math.sin(a)*d*h*.28,4+Math.floor(r()*5)])}
  bl.sort((a,b)=>a[1]-b[1]);
  for(const[x,y,rr]of bl){C(x,y,rr+1,K.o);C(x,y,rr,PK[1]);C(x-1,y-1,rr-1,PK[2]);if(rr>3)C(x-1,y-2,rr-3,PK[3]);for(let k=0;k<3;k++)P(x-rr/2+r()*rr*.8,y-rr/2+r()*rr*.6,r()<.5?PK[4]:PK[3])}
})}
function totemPole(top){return mk(top==='crest'?22:14,46,({R,P,L,C})=>{const ox=top==='crest'?4:0;
  if(top==='crest'){R(10,10,3,36,K.b0);R(10,10,1,36,K.b1);R(12,10,1,36,'#8a7c62')}else{R(6,10,3,36,K.w3);R(6,10,1,36,K.w4);R(8,10,1,36,K.w2)}for(const y of[18,26,36])R(5+ox,y,5,2,K.w1);
  L(5+ox,31,1+ox,27,K.b1);L(3+ox,29,1+ox,30,K.b1);L(9+ox,31,13+ox,27,K.b1);L(11+ox,29,13+ox,30,K.b1);
  R(5+ox,20,5,5,K.w2);P(6+ox,21,K.d0);P(8+ox,21,K.d0);R(6+ox,23,3,1,K.d0);
  if(top==='orb'){C(7,5,4,'#2e3c8a');C(6,4,2,'#5a6ad0');P(5,3,'#c0c8ff');R(6,9,3,1,K.y1)}
  if(top==='star'){R(6,1,3,8,K.y2);R(3,4,9,3,K.y2);P(7,0,K.y2);P(2,5,K.y2);P(12,5,K.y2);R(7,3,1,4,K.y3)}
  if(top==='crest'){for(let y=0;y<12;y++){const w=y<3?3+y*2:Math.max(0,9-(y-3));if(!w)continue;R(11-w,y,w,1,y<6?K.r2:K.r1);R(12,y,w,1,y<6?K.r3:K.r2)}for(const x of[2,5,17,20])P(x,1,K.r0);R(10,2,3,9,K.r1);R(11,3,1,7,K.r0);P(11,5,K.y2);L(11,11,4,8,K.r0);L(11,11,18,8,K.r0)}
  R(4+ox,44,7,2,K.s1)})}
const paleBush=mk(22,12,({C,P})=>{const r=rng(5);C(6,7,5,'#a8b07a');C(15,7,5,'#a8b07a');C(10,5,5,'#c4ca94');for(let i=0;i<14;i++)P(3+r()*16,2+r()*8,r()<.5?'#e0e4b8':'#8a9462')});
const ropePost=mk(46,24,({R,P,L})=>{R(4,4,2,20,K.w2);R(1,2,8,5,'#e8e0c8');R(1,6,8,1,'#b8ac90');L(6,6,40,14,'#d8c8a0');R(30,14,7,6,K.w2);R(30,14,7,1,K.w3);R(37,16,8,5,'#b06030');R(38,15,6,1,'#d08050');P(33,17,K.w1);R(26,20,6,3,K.s1)});

// ===== mistlands (snow) =====
const PN=['#1c3436','#2a4c4a','#3e6a62','#5a8a7a'];
function pine(seed,h){const r=rng(seed);return mk(28,h,({R,P})=>{R(12,h-8,4,8,K.w1);R(12,h-8,1,8,K.w0);
  const tiers=Math.floor((h-10)/8);for(let t=0;t<tiers;t++){const top=1+t*7,bot=top+12,hb=4+t*2.6;
    for(let y=top;y<bot&&y<h-6;y++){const hw=Math.max(1,Math.round((y-top)/12*hb));R(14-hw,y,hw*2,1,PN[1]);R(14-hw,y,Math.ceil(hw*.6),1,PN[0]);P(14+hw-1,y,PN[2])}
    for(let y=top;y<top+4;y++){const hw=Math.max(1,Math.round((y-top)/12*hb));R(14-hw,y,hw*2,1,y===top+3?'#c8d8e0':'#eef4f8')}
    for(let k=0;k<3;k++)P(14-hb*.6+r()*hb*1.2,top+4,'#d8e4ea')}
  R(13,0,2,2,'#eef4f8')})}
function softPine(seed,h){const r=rng(seed),G=['#1e3a3c','#2e5552','#41716a','#5e8f84','#86b0a4'];return mk(40,h,({R,P})=>{const X=20;
  R(18,h-9,4,9,K.w1);R(18,h-9,1,9,K.w0);R(21,h-9,1,9,K.w2);
  const tiers=Math.floor((h-12)/8);
  for(let t=0;t<tiers;t++){const top=1+t*8,bot=top+14,hb=Math.min(19,6+t*3.4);
    for(let y=top;y<bot&&y<h-7;y++){const hw=Math.max(1,Math.round((y-top)/(bot-top)*hb));const j=hash(y,t*9)<.35?1:0;
      for(let x=X-hw-j;x<X+hw+j;x++){if(y===bot-1&&(x+t)%4===0)continue;const u=(x-X+.5)/hw;P(x,y,u<-.45?G[1]:u<.25?G[2]:u<.7?G[3]:G[2])}
      P(X-hw-j,y,G[0])}
    for(let k=0;k<hb*.8;k++)P(X-hb+r()*hb*2,top+3+r()*(bot-top-4),'#e6eef2');P(X-hb*.3,top+2,G[4])}
  R(19,0,2,2,G[3])})}
const snowBush=mk(26,16,({R,P,C})=>{const r=rng(9),O=['#3e4a30','#5e6c46','#7e8c5e','#a4b282'];
  for(const[cx,cy]of[[6,6],[19,5]]){R(cx,cy+5,1,16-cy-5,'#4a3a2a');R(cx-2,cy+8,1,3,'#4a3a2a');
    C(cx-2,cy+4,3,O[1]);C(cx+2,cy+4,3,O[1]);C(cx,cy,3,O[1]);C(cx-1,cy-1,2,O[2]);C(cx-3,cy+3,1,O[2]);C(cx+1,cy+3,1,O[2]);
    for(let i=0;i<9;i++)P(cx-4+r()*8,cy-3+r()*9,r()<.45?'#eef4f8':O[3]);P(cx+3,cy+6,O[0]);P(cx-4,cy+6,O[0])}});
const iceSpike=mk(12,20,({R,P})=>{for(let y=0;y<20;y++){const hw=Math.min(4,Math.floor(y/3)+1);R(6-hw,y,hw,1,'#7ab0c8');R(6,y,hw,1,'#bfe2f0');P(6,y,'#eefaff')}for(let y=10;y<20;y++)R(1,y,Math.min(3,y-9),1,'#a0cce0');R(0,18,12,2,'#e0eef4')});
const grave=(cross)=>mk(16,26,({R,P})=>{const G=['#5c5b66','#8a8994','#aeadb8','#d4d3dc'];
  R(0,21,16,5,G[1]);R(0,21,16,1,G[2]);R(0,25,16,1,G[0]);R(1,22,2,3,G[2]);
  R(3,9,10,12,G[2]);R(3,9,1,12,G[3]);R(12,9,1,12,G[1]);
  if(cross){R(6,0,4,9,G[2]);R(6,0,1,9,G[3]);R(9,0,1,9,G[1]);R(3,3,10,3,G[2]);R(3,3,10,1,G[3]);R(3,5,10,1,G[1]);R(5,7,6,2,G[2])}
  else{R(4,7,8,2,G[2]);R(5,6,6,1,G[2]);R(6,5,4,1,G[2]);R(4,7,8,1,G[3])}
  R(5,11,1,8,G[0]);R(10,11,1,8,G[0]);R(5,18,6,1,G[0]);R(6,11,4,1,G[1]);R(6,12,4,6,G[1]);
  P(7,0,'#eef4f8');P(3,3,'#eef4f8');P(12,3,'#eef4f8');P(0,21,'#eef4f8')});
const cage=mk(30,30,({R,P})=>{R(0,0,30,3,K.s1);R(0,0,30,1,K.s2);R(0,27,30,3,K.s0);for(let x=2;x<29;x+=4){R(x,3,2,24,K.s1);R(x,3,1,24,K.s2)}R(0,13,30,2,K.s0);R(13,14,4,4,K.y1);R(0,0,30,1,'#eef4f8')});
const standStone=mk(22,22,({R,P})=>{const T=['#6a6050','#8a8070','#a89c88','#c4b8a2','#ddd2bc'];
  for(let y=0;y<22;y++){const t=Math.min(1,(y+1)/13),hw=Math.round(10.5*Math.sqrt(1-(1-t)*(1-t)));if(hw<1)continue;
    for(let x=11-hw;x<11+hw;x++){const u=(x-11+.5)/hw;let c=T[2];if(u<-.55)c=T[1];else if(u>.45)c=T[3];if(y<5&&u>-.4)c=T[3];P(x,y,c)}}
  P(13,2,T[4]);P(14,3,T[4]);P(15,4,T[4]);P(6,12,T[1]);P(12,15,T[1]);P(15,10,T[2]);R(1,20,20,2,T[0]);R(9,0,4,1,'#eef4f8')});
const portal=mk(44,46,({R,P,L})=>{
  R(8,18,28,25,K.s1);E(P,22,18,14,12,K.s1);R(8,18,1,25,K.s2);E(P,22,19,11,10,K.p1);R(11,19,22,24,K.p1);E(P,22,19,9,8,K.p2);R(13,19,18,24,K.p2);
  R(21,9,2,34,K.p0);R(13,26,18,2,K.p0);P(15,13,K.p4);P(16,12,K.p3);R(14,30,6,1,K.p3);P(17,15,K.p3);
  for(const x of[2,38]){R(x,14,4,30,K.b0);R(x,14,1,30,K.b1);R(x-1,8,6,5,K.b1);P(x,10,K.d0);P(x+3,10,K.d0);R(x+1,13,2,1,K.b0);L(x-2,8,x-3,5,K.b1);L(x+5,8,x+6,5,K.b1)}
  R(21,0,2,3,K.s1);R(19,2,6,6,K.d0);R(20,3,4,4,K.y2);P(20,3,K.y3);R(19,8,6,1,K.s1);
  R(15,36,14,8,K.w2);R(15,36,14,3,K.w3);R(15,36,14,1,K.w4);R(15,39,14,1,K.w0);R(18,36,1,8,K.y1);R(25,36,1,8,K.y1);R(21,38,2,2,K.y2);
  R(0,43,44,3,'#c8d4dc');R(0,43,44,1,'#eef4f8')});
const giantSkull=mk(136,108,({R,P,L,g})=>{
  const ramp=['#7a3a2a','#9a5038','#b87a52','#d4a272','#e6c08c','#f4dcb0'];
  for(let a=-2.7;a<=2.7;a+=.008){const t=(a+2.7)/5.4,rr=17-t*12,th=Math.max(1.5,9-t*7.5),cx=117,cy=28;for(let k=0;k<th;k++){const x=cx+Math.cos(a)*(rr+k-th/2),y=cy+Math.sin(a)*(rr+k-th/2);P(x,y,k<1?ramp[1]:k>th-2?ramp[5]:(Math.floor(t*26)%3===0?ramp[2]:ramp[4]))}}
  const Lv=[.45,-.55,.7],ln=Math.hypot(...Lv);
  const shade=(nx,ny)=>{const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));const l=(nx*Lv[0]+ny*Lv[1]+nz*Lv[2])/ln;return ramp[clamp(Math.floor((l+.55)*3.6),0,5)]};
  for(let y=0;y<108;y++)for(let x=0;x<128;x++){
    let nx=(x-62)/52,ny=(y-46)/44;const inC=nx*nx+ny*ny<=1;
    const jx=(x-62)/36,jy=(y-82)/16;const inJ=jx*jx+jy*jy<=1&&y>64;
    if(inC)P(x,y,shade(nx*.95,ny*.95));else if(inJ)P(x,y,shade(jx*.8,jy*.25-.1))}
  for(let y=6;y<70;y++)for(let x=10;x<26;x++){const nx=(x-62)/52,ny=(y-46)/44;if(nx*nx+ny*ny<=1&&(x-10)<(y*.25))P(x,y,ramp[0])}
  const crack=(pts)=>{for(let i=0;i<pts.length-1;i++){L(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],'#5a2c1e');L(pts[i][0]+1,pts[i][1],pts[i+1][0]+1,pts[i+1][1],ramp[5])}};
  crack([[40,8],[46,18],[43,26],[50,34]]);crack([[20,40],[28,46],[26,54]]);crack([[92,20],[98,30],[104,32]]);crack([[30,76],[36,84],[34,92]]);
  R(30,82,66,3,ramp[2]);R(30,82,66,1,'#5a2c1e');
  for(let t=0;t<=1;t+=.01){const x=92+t*34,y=86+Math.sin(t*2.6)*-6+t*16,w=Math.round(5-t*4);R(x,y,2,w,t>.85?ramp[5]:ramp[4]);P(x,y+w,ramp[2])}
  g.globalCompositeOperation='destination-out';g.fillStyle='#000';
  const hole=(cx,cy,rx,ry)=>{g.beginPath();g.ellipse(cx+1,cy+1,rx,ry,0,0,6.283);g.fill()};
  hole(42,50,14,15);hole(84,48,13,14);
  g.beginPath();g.moveTo(57,60);g.lineTo(50,76);g.lineTo(58,79);g.lineTo(63,63);g.fill();
  g.beginPath();g.moveTo(68,60);g.lineTo(76,76);g.lineTo(69,79);g.lineTo(65,63);g.fill();
  g.beginPath();g.moveTo(31,87);g.lineTo(96,87);g.lineTo(96,110);g.lineTo(31,110);g.fill();
  g.globalCompositeOperation='source-over';
  const TEETH=[[34,8,20,1],[45,9,9,0],[57,8,14,2],[68,9,6,1],[80,9,18,0]];
  for(const[tx,tw,tl,jag]of TEETH)for(let y=84;y<84+tl;y++){const taper=y>84+tl-5?Math.floor((y-(84+tl-5))*.8):0;for(let x=tx+taper;x<tx+tw-taper+(jag===2?-1:0);x++){const tip=y===84+tl-1&&(x+jag)%3===0;if(!tip)P(x,y,x===tx+taper?ramp[3]:x>=tx+tw-taper-2?ramp[2]:ramp[5-((y-84)>tl*.6?1:0)])}}
  for(const[cx,cy,rx,ry]of[[42,50,14,15],[84,48,13,14]]){for(let a=Math.PI*.9;a<Math.PI*2.1;a+=.03)P(cx+Math.cos(a)*(rx+1),cy+Math.sin(a)*(ry+1),ramp[1])}
  P(88,56,K.y2);P(88,57,K.y1);P(89,57,K.y2);
});
const icePond=mk(44,16,({R,P})=>{E(P,22,8,21,7,'#8ab8d0');E(P,22,8,18,5,'#a8d0e2');for(let i=0;i<5;i++)R(8+i*7,4+i%3*2,4,1,'#e4f4fa');P(30,10,'#6a98b0')});

// ===== mushroom wood =====
function bigShroom(cap,cap2,spot,w){const h=Math.round(w*1.1);return mk(w,h,({R,P,C})=>{const cx=w/2|0,ch=Math.round(h*.46);
  R(cx-3,ch,6,h-ch,'#e8dcc8');R(cx-3,ch,2,h-ch,'#c8b8a0');R(cx+2,ch,1,h-ch,'#fffaf0');R(cx-5,h-3,10,3,'#c8b8a0');
  for(let y=0;y<ch;y++){const t=(ch-y)/ch,hw=Math.round(w/2*Math.sqrt(Math.max(0,1-t*t)));R(cx-hw,y,hw*2,1,y>ch-4?cap2:cap)}
  R(1,ch,w-2,2,'#3a2a30');for(let x=3;x<w-3;x+=3)P(x,ch,'#6a5050');
  const r=rng(w);for(let i=0;i<w/5;i++){const x=cx+(r()-.5)*w*.7,y=3+r()*(ch-8);C(x,y,1+Math.floor(r()*2),spot)}P(cx-w/4,3,'#fff')})}
const miniShrooms=mk(18,10,({R,P})=>{for(const[x,y,c]of[[3,6,'#8a5aa8'],[9,4,'#a070c0'],[14,7,'#8a5aa8']]){R(x-1,y,2,10-y,'#d8ccb8');R(x-3,y-2,6,2,c);R(x-2,y-3,4,1,c);P(x-1,y-3,'#d8b8f0')}});
const shadowTree=tree(21,false,['#24202c','#363042','#4a4258','#625a72']);
const stall=mk(36,36,({R,P})=>{R(2,10,2,26,K.w1);R(32,10,2,26,K.w1);R(0,0,36,2,K.w0);
  for(let y=2;y<11;y++)for(let x=0;x<36;x++)P(x,y,(Math.floor(x/4)%2)?'#efe0c8':'#c84a3a');for(let x=0;x<36;x+=4){R(x+1,11,2,1,(Math.floor(x/4)%2)?'#efe0c8':'#c84a3a')}R(0,2,36,1,'#ffffff40');
  R(3,21,30,13,K.w2);for(let x=6;x<33;x+=5)R(x,23,1,11,K.w1);R(3,21,30,2,K.w3);R(3,33,30,1,K.w0);
  R(6,17,3,4,'#5a8a3a');R(11,16,3,5,K.y1);R(16,18,5,3,K.r2);R(23,17,3,4,K.p2);R(28,18,3,3,K.s3);P(12,16,K.y3);
  P(8,12,K.y2);P(8,13,K.y1);P(26,12,K.g2);P(26,13,K.g1)});
const campfire=[0,1,2].map(f=>{const r=rng(f*7+2);return mk(20,18,({P,C,L})=>{L(3,16,17,12,K.w1);L(3,12,17,16,K.w2);for(const[x,y]of[[1,15],[6,17],[13,17],[18,15],[2,11],[18,11]])C(x,y,1,K.s1);fire(P,r,5,15,2,15,10,4.5)})});
const bonePile=mk(26,16,({R,P})=>{const B=['#5a3c26','#a88c66','#d8c6a0','#f4ead0'];
  const blk=(x,y,w,h)=>{R(x,y,w,h,B[2]);R(x,y,w,1,B[3]);R(x,y+h-1,w,1,B[1]);R(x+w-1,y,1,h,B[1]);R(x,y,1,h-1,B[3]);P(x+w-1,y+h-1,B[0])};
  blk(1,10,7,5);blk(8,11,6,4);blk(14,9,7,6);blk(20,11,5,4);blk(4,6,6,5);blk(11,5,6,5);blk(15,1,6,6);
  P(16,3,K.d0);P(19,3,K.d0);R(17,5,2,1,B[1]);R(0,14,26,2,B[0]);R(3,13,2,1,B[3]);P(22,9,B[3]);P(23,10,B[3])});
const blueLamp=mk(12,30,({R,P})=>{R(5,13,2,17,K.d1);R(5,13,1,17,K.s0);R(3,27,6,3,K.s0);R(3,27,6,1,K.s1);
  R(3,7,6,6,K.d0);R(4,8,4,4,K.f2);R(4,10,4,2,K.f1);P(4,8,K.f3);R(2,13,8,1,K.s0);
  for(let y=0;y<7;y++){const hw=y<4?y+1:7-y;R(6-hw,y,hw*2,1,y<3?'#7a9ae0':'#5a7ad0')}P(5,1,'#d0e0ff');P(4,2,'#a8c0f4');R(2,6,8,1,'#3a4a8a')});
const bench=mk(22,10,({R})=>{R(0,2,22,3,K.w3);R(0,4,22,1,K.w1);R(2,5,2,5,K.w1);R(18,5,2,5,K.w1);R(0,0,22,1,K.w2)});

// ===== cinder lair =====
const LV=['#3a1410','#c23a1a','#ff7a20','#ffc040','#fff0a0'];
const lavaPool=[0,1,2].map(f=>{const r=rng(f+40);return mk(34,14,({P,R})=>{E(P,17,7,16,6,LV[0]);E(P,17,7,14,5,LV[1]);E(P,17,7,11,4,LV[2]);for(let i=0;i<10;i++)R(6+r()*20,4+r()*5,2,1,r()<.4?LV[4]:LV[3])})});
const RK=['#24140f','#3a221a','#523024','#6c4030'];
const lavaWall=mk(64,40,({R,P,L})=>{
  for(let x=0;x<64;x++){const t=Math.round(4+Math.sin(x*.21)*2+Math.sin(x*.07+1)*2);for(let y=t;y<40;y++){const yy=y+Math.round(Math.sin(x*.18+y*.04)*2.2),m=yy%5,band=Math.floor(yy/5);P(x,y,m===0?RK[3]:m===4?RK[0]:band%2?RK[1]:RK[2])}P(x,t,RK[3])}
  const vein=(x,y,a,len,d)=>{const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len;L(x,y,ex,ey,d>1?LV[2]:LV[1]);if(d>0){vein(ex,ey,a-.6,len*.7,d-1);vein(ex,ey,a+.55,len*.7,d-1)}};
  vein(14,6,1.1,6,3);vein(40,6,1.4,7,3);vein(57,9,2.1,5,2);vein(28,22,.4,6,2);
  for(const[x,y]of[[15,7],[41,7],[29,23]])P(x,y,LV[3]);R(0,38,64,2,RK[0])});
const skullTorch=[0,1,2].map(f=>{const r=rng(f+60);return mk(10,30,({R,P})=>{R(4,10,2,20,'#7a2a20');R(4,10,1,20,'#a8402e');R(2,13,6,4,K.b1);P(3,14,K.d0);P(6,14,K.d0);R(3,17,4,1,K.b0);R(1,9,8,2,K.s1);fire(P,r,1,9,0,9,5,3)})});
const brazier=[0,1,2].map(f=>{const r=rng(f+70);return mk(16,18,({R,P})=>{R(7,12,2,5,K.s0);R(4,16,8,2,K.s0);R(1,8,14,2,'#a83a2a');R(2,10,12,2,'#7a2a20');R(4,12,8,1,'#5a1e18');P(2,8,'#d05a3a');fire(P,r,2,14,0,9,8,4)})});
const lairCrates=mk(36,22,({R,P})=>{R(0,8,12,12,K.w2);R(0,8,12,1,K.w3);R(0,13,12,1,K.w1);R(5,8,1,12,K.w1);R(20,10,12,10,K.w2);R(20,10,12,1,K.w3);R(25,10,1,10,K.w1);
  R(13,11,6,9,'#b0603a');R(14,9,4,2,'#b0603a');R(14,8,4,1,'#8a4428');P(14,12,'#d8845a');R(13,15,6,1,'#8a4428');
  R(26,0,6,10,K.d0);R(27,2,4,6,K.y2);P(27,2,K.y3);R(26,0,6,1,K.s1)});
function redTree(seed){const r=rng(seed),C2=['#2a0e0c','#4a1814','#6e2a1e','#94402a'];return mk(30,34,({R,L})=>{for(let y=22;y<34;y++)R(14,y,3,1,C2[1]);
  const br=(x,y,a,len,d)=>{const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len;L(x,y,ex,ey,d>2?C2[1]:C2[2]);if(d>0){br(ex,ey,a-.5-r()*.3,len*.7,d-1);br(ex,ey,a+.5+r()*.3,len*.7,d-1)}else L(ex,ey,ex+1,ey-2,C2[3])};br(15,23,-Math.PI/2,9,4)})}
const rustFence=mk(40,22,({R})=>{R(0,4,40,2,'#7a4a2e');R(0,16,40,2,'#5a3420');for(let x=1;x<40;x+=5){R(x,0,2,22,'#8a5a3a');R(x,0,1,22,'#b07a50');R(x,0,2,1,'#c89060')}});
const runeDoor=mk(22,30,({R,P,L})=>{R(0,2,22,28,RK[1]);R(0,0,22,3,RK[3]);R(3,5,16,25,RK[0]);R(4,6,14,24,'#2c1814');L(8,10,14,10,LV[2]);L(11,10,11,22,LV[2]);L(8,16,14,22,LV[2]);P(11,9,LV[3])});
const hornArch=mk(36,30,({R,P,L})=>{const H=['#3a100c','#6a2018','#94352a','#b8523e'];
  E(P,18,19,10,10,'#1a0806');E(P,18,19,7,7,'#2a0e0a');
  for(let a=0;a<6.3;a+=.05){const x=18+Math.cos(a)*11,y=19+Math.sin(a)*11;R(x-1,y-1,2,2,H[2]);P(x,y-1,H[3])}
  for(let i=0;i<9;i++){const a=Math.PI*(1+i/8),x0=18+Math.cos(a)*12,y0=19+Math.sin(a)*12,x1=18+Math.cos(a)*17,y1=19+Math.sin(a)*17;L(x0,y0,x1,y1,H[3]);L(x0+1,y0,x1+1,y1,H[1]);const ca=a+1.1;L(x1,y1,x1+Math.cos(ca)*3,y1+Math.sin(ca)*3,H[2])}
  R(2,27,32,3,RK[2]);R(2,27,32,1,RK[3])});
function dragon(f){const D=['#4a1410','#7a2418','#b83a22','#e0602e','#f4a060'];return mk(66,48,({R,P,L,C})=>{const b=f;
  const sh=[36,26-b],tips=[[34,0],[48,0],[60,3],[66,14],[64,26]];
  for(let y=0;y<34;y++)for(let x=26;x<66;x++)for(let k=0;k<4;k++)if(inTri(x,y,sh,tips[k],tips[k+1])){const e=Math.hypot(x-sh[0],y-sh[1])/30;P(x,y,e>.8?D[2]:e>.35?(((x+y)%9)?D[2]:D[1]):D[1]);break}
  for(const t of tips){L(sh[0],sh[1],t[0],t[1],D[0]);L(sh[0]-1,sh[1],t[0]-1,t[1],D[3])}
  for(let i=0;i<=20;i++){const t=i/20;C(50+t*14,41-Math.sin(t*3)*6,Math.max(1,Math.round(4-t*3)),D[1])}
  E(P,34,33-b,18,11,D[1]);E(P,33,31-b,16,9,D[2]);E(P,31,29-b,10,5,D[3]);E(P,30,38-b,12,3,D[4]);
  for(let x=20;x<50;x+=4){const y=Math.round(22-b+((x-34)/18)**2*9);P(x,y-1,D[4]);P(x,y-2,D[3])}
  for(let i=0;i<=14;i++){const t=i/14;C(22-t*10,28-t*10-b,Math.round(6-t*2),D[2]);P(22-t*10,24-t*10-b,D[3])}
  E(P,9,16-b,7,5,D[2]);R(1,17-b,8,3,D[2]);R(0,19-b,8,1,D[0]);R(1,20-b,7,2,D[1]);P(8,14-b,K.y3);P(7,14-b,K.y2);R(4,13-b,6,1,D[3]);
  L(10,11-b,14,4-b,K.b1);L(7,11-b,7,4-b,K.b1);P(1,20-b,K.b1);P(4,20-b,K.b1);
  R(22,40,5,7,D[1]);R(40,40,5,7,D[1]);R(22,46,6,1,K.b1);R(40,46,6,1,K.b1);
  if(f){P(0,22,K.f2);P(1,24,K.f1);P(0,26,K.f0)}})}
const cindermaw=[0,1].map(dragon);
const emberGrass=mk(12,8,({P})=>{for(let i=0;i<6;i++){const x=1+i*2;P(x,7,'#7a3a1e');P(x,6,'#b8602a');P(x+(i%2),4+(i%3),'#e08a3a')}});

// ===== puzzle caves =====
const SD=['#5a3e28','#7a5638','#9a7048','#bc8e5e','#dcb07a'];
const candlePillar=[0,1,2].map(f=>{const r=rng(f+90);return mk(16,34,({R,P})=>{R(3,14,10,20,SD[2]);R(3,14,3,20,SD[1]);R(11,14,2,20,SD[3]);R(1,30,14,4,SD[1]);R(1,30,14,1,SD[3]);R(2,12,12,3,SD[3]);R(5,10,6,3,'#e8dcc0');
  for(let y=0;y<10;y++){const hw=Math.round(Math.sin(y/10*Math.PI)*3.5+(y>6?.5:0));for(let x=8-hw;x<8+hw;x++){const v=1-Math.abs(x-7.5)/(hw+.5)+(y/10)*.5+r()*.2;P(x,y,v>1.1?K.f3:v>.8?K.f2:K.f1)}}})});
const pillarOff=mk(16,26,({R})=>{R(3,6,10,20,SD[2]);R(3,6,3,20,SD[1]);R(11,6,2,20,SD[3]);R(1,22,14,4,SD[1]);R(1,22,14,1,SD[3]);R(2,4,12,3,SD[3]);R(5,2,6,3,'#c8bca0');R(7,0,2,2,K.d0)});
const sandWall=mk(56,64,({R,P,L})=>{
  for(let x=0;x<56;x++){const t=Math.round(3+Math.abs(Math.sin(x*.19))*4+(x%11<2?2:0));for(let y=t;y<64;y++){const yy=y+Math.floor(x*.35),m=yy%8,band=Math.floor(yy/8);let c=m===0?SD[4]:m===1?SD[3]:m===7?SD[0]:band%2?SD[1]:SD[2];if(hash(x>>2,band)<.12&&m>1&&m<7)c=SD[0];if(y>54&&hash(x,y)<.35)c=hash(x,y)<.15?'#5a7a3a':'#4a6a32';P(x,y,c)}P(x,t,SD[4])}
  L(12,14,15,26,K.f2);L(15,26,13,36,K.f1);L(36,12,39,22,K.f2);L(39,22,43,32,K.f1);P(14,20,K.f3);P(38,17,K.f3)});
const stalagmite=mk(10,22,({R,P})=>{for(let y=0;y<22;y++){const hw=Math.floor(y/4)+1;R(5-hw,y,hw*2,1,SD[2]);R(5-hw,y,Math.ceil(hw/2),1,SD[1]);P(5+hw-1,y,SD[3])}});
const oreBoulder=mk(30,22,({P,R})=>{const O=['#3e2a1c','#5e3e28','#845632','#a87040','#d09858'];
  for(let y=0;y<20;y++)for(let x=0;x<30;x++){const nx=(x-15)/14.5,ny=(y-12)/(y<12?11:8);const d=nx*nx+ny*ny;if(d>1)continue;const nz=Math.sqrt(1-d),l=-nx*.45-ny*.6+nz*.55;P(x,y,O[clamp(Math.floor((l+.35)*3.2),0,4)])}
  const r=rng(4);for(let i=0;i<6;i++)P(8+r()*12,4+r()*8,K.y2);P(12,3,K.y3);R(2,19,26,2,'#2a1c12')});
const skullPike=mk(10,34,({R,P})=>{R(4,4,2,30,'#6a4a30');R(4,0,2,4,K.s3);P(4,0,K.s4);R(1,12,8,6,K.b1);P(3,14,K.d0);P(6,14,K.d0);R(3,18,4,2,K.b0);R(2,8,6,2,K.b1)});
const bunk=mk(26,26,({R})=>{R(0,0,2,26,K.w1);R(24,0,2,26,K.w1);R(2,2,22,6,K.t2);R(2,6,22,3,'#8a9a3a');R(2,9,22,2,K.w2);R(3,3,6,3,K.b1);R(2,15,22,6,K.t2);R(2,19,22,3,'#8a9a3a');R(2,22,22,2,K.w2);R(3,16,6,3,K.b1)});
const chest=mk(16,12,({R,P})=>{R(0,4,16,8,K.w2);R(0,0,16,5,K.w3);R(0,0,16,1,K.w4);R(0,4,16,1,K.w0);R(3,0,2,12,K.y1);R(11,0,2,12,K.y1);R(7,4,2,3,K.y2);P(7,5,K.d0)});
const rug=mk(30,12,({R,P})=>{R(0,0,30,12,K.r1);R(2,2,26,8,K.r2);for(let x=3;x<28;x+=3){P(x,2,K.y1);P(x,9,K.y1)}R(13,5,4,2,K.y2)});

// ===== drowned temple =====
const TP=['#14302f','#1f4644','#2e5e5a','#437a74','#62a096','#9ad8cc'];
const pond=[0,1,2].map(f=>{const r=rng(f+120);return mk(90,46,({P,R})=>{E(P,45,23,44,22,TP[3]);E(P,45,23,41,20,TP[2]);E(P,45,23,38,18,'#1c5a6c');E(P,45,24,32,14,'#164a5c');E(P,45,25,22,9,'#103c4c');
  for(let i=0;i<14;i++){const a=r()*6.28;R(45+Math.cos(a)*41-1,23+Math.sin(a)*20,3,2,TP[4])}
  for(let i=0;i<16;i++)R(12+r()*66,8+r()*30,2+Math.floor(r()*3),1,r()<.3?'#7ad0e0':'#2e7a8a')})});
const tealFence=mk(46,20,({R})=>{R(0,6,46,1,TP[5]);R(0,14,46,1,TP[4]);for(let x=1;x<46;x+=4){R(x,1,2,19,TP[4]);R(x,1,1,19,TP[5]);R(x,0,2,1,'#d8fff6')}});
const lampPillar=mk(20,44,({R,P,C})=>{R(5,16,10,24,TP[2]);R(5,16,3,24,TP[1]);R(13,16,2,24,TP[3]);R(2,38,16,6,TP[1]);R(2,38,16,1,TP[3]);R(3,13,14,4,TP[3]);C(10,7,6,TP[2]);C(9,6,4,TP[3]);P(7,4,TP[5]);R(4,12,12,1,TP[1])});
const dragonStatue=mk(64,58,({R,P,L,C})=>{const D=['#163846','#2e6a80','#4a90a8','#7ab8c8','#b8e4ee'];
  const sh=[26,34],tips=[[1,14],[6,4],[16,0],[27,6]];
  for(let y=0;y<40;y++)for(let x=0;x<32;x++)for(let k=0;k<3;k++)if(inTri(x,y,sh,tips[k],tips[k+1])){P(x,y,(x+y)%6?D[1]:D[2]);break}
  for(const t of tips)L(sh[0],sh[1],t[0],t[1],D[3]);
  const pt=t=>{if(t<.72){const s=t/.72;return[6+s*40,48-Math.abs(Math.sin(s*Math.PI*2))*13]}const s=(t-.72)/.28;return[46+s*4,48-s*34]};
  const rad=t=>t<.12?2+t/.12*4:t>.85?6-(t-.85)/.15*2:6;
  for(let i=0;i<=90;i++){const t=i/90,[x,y]=pt(t);C(x,y,Math.round(rad(t))+1,D[0])}
  for(let i=0;i<=90;i++){const t=i/90,[x,y]=pt(t);C(x,y,Math.round(rad(t)),D[2])}
  for(let i=0;i<=90;i++){const t=i/90,[x,y]=pt(t);C(x-1,y-2,Math.max(1,Math.round(rad(t)*.4)),D[3]);if(i%5===0)P(x+1,y+1,D[1])}
  C(51,12,5,D[0]);C(51,12,4,D[2]);R(53,11,9,4,D[2]);R(53,14,9,1,D[0]);R(55,15,6,1,D[1]);P(50,10,D[4]);P(52,11,'#e8fff8');L(49,7,45,0,D[3]);L(52,7,52,0,D[3]);
  R(2,52,58,6,'#2c4a48');R(2,52,58,1,TP[3])});
const well=mk(32,34,({R,P})=>{
  R(1,3,30,9,TP[3]);R(4,5,24,6,'#061418');R(4,5,24,1,TP[1]);R(1,3,30,1,TP[4]);for(let x=1;x<31;x+=6)R(x,3,1,9,TP[2]);R(1,11,30,1,TP[2]);
  bricks(R,P,1,12,30,20,[TP[0],TP[2],TP[3]],6,4);R(1,12,1,20,TP[4]);
  for(let y=4;y<30;y+=2){P(23,y,K.s3);P(24,y+1,K.s1);P(27,y,K.s3);P(28,y+1,K.s1)}
  R(0,32,32,2,TP[0]);P(9,27,TP[5]);P(10,28,TP[5])});
const tomb=mk(36,30,({R,P,L})=>{
  R(0,14,36,16,TP[2]);R(0,14,36,2,TP[3]);R(0,28,36,2,TP[0]);for(let x=5;x<32;x+=9)R(x,18,1,8,TP[1]);
  R(0,2,36,13,TP[3]);R(0,2,36,1,TP[4]);R(2,4,32,10,'#163a40');
  for(let y=5;y<14;y++){const hw=Math.round((y-5)*1.7)+1;R(18-hw,y,hw,1,TP[1]);R(18,y,hw,1,TP[2])}L(18,5,18,13,TP[4]);
  P(13,10,'#7ad0e0');P(24,8,'#7ad0e0')});
const shrine=[0,1,2].map(f=>{const r=rng(f+150);return mk(26,26,({R,P})=>{R(0,4,26,22,TP[1]);R(0,2,26,3,TP[3]);R(4,8,18,14,'#0e2426');for(const x of[7,12,17]){R(x,16,2,6,'#e8e0c8');fire(P,r,x-1,x+3,11,16,x+.5,1.5)}R(0,22,26,4,TP[2])})});
const medallion=mk(26,26,({P,L})=>{E(P,13,13,12,12,TP[2]);E(P,13,13,10,10,TP[1]);E(P,13,13,8,8,TP[3]);E(P,13,13,3,3,TP[1]);for(let a=0;a<6.28;a+=.785)L(13+Math.cos(a)*4,13+Math.sin(a)*4,13+Math.cos(a)*9,13+Math.sin(a)*9,TP[1])});
const tGrave=mk(14,20,({R,P})=>{R(2,6,10,14,TP[2]);R(3,4,8,2,TP[2]);R(4,3,6,1,TP[2]);R(3,6,1,13,TP[3]);R(2,18,10,2,TP[0]);R(6,8,2,7,TP[1]);R(4,10,6,2,TP[1])});

// ===== ground =====
const BIOME={
 village:{c:[[56,70,40],[70,86,47],[86,102,56],[102,118,64],[122,134,78]],d:['#e8e0d0','#d88aa8','#a088d8','#f0d070'],t:['#93a46a','#3e4c2e'],path:[[84,66,50],[100,80,60],[118,96,72],[136,114,86]],grade:'#ded6c4'},
 blossom:{c:[[56,82,42],[70,98,50],[86,114,58],[102,128,68],[124,148,84]],d:['#f8cad6','#ffffff','#e8a4b8','#f0d070'],t:['#a8c078','#3a5a2a'],path:[[106,88,62],[122,102,72],[138,118,84],[154,134,98]],grade:'#f0e8e0'},
 snow:{c:[[182,190,200],[198,206,214],[212,220,226],[226,232,236],[240,244,246]],d:['#9aa8b8','#ffffff'],t:['#a4b0bc','#8896a4'],path:[[150,140,130],[164,154,142],[176,168,156],[188,180,170]],grade:'#e6ecf2'},
 shroom:{c:[[30,26,36],[40,34,48],[50,42,58],[62,52,70],[76,64,84]],d:['#8a5aa8','#c070a0','#5a8a9a','#e8d070'],t:['#6a5a7a','#1e1a24'],path:[[70,58,50],[84,70,58],[98,82,66],[112,94,76]],grade:'#c0b4cc'},
 lava:{c:[[40,18,14],[54,24,18],[70,32,22],[86,42,26],[104,54,30]],d:['#d07a30','#f0a040'],t:['#b8602a','#2a100c'],grade:'#f4b894'},
 cave:{c:[[112,84,56],[130,100,66],[148,116,78],[166,132,90],[184,150,104]],d:['#5a7a3a','#d8c090'],t:['#6a8a40','#5a4028'],grade:'#f4d8a8'},
 temple:{c:[[22,52,54],[28,62,64],[34,72,72],[42,84,82],[52,98,94]],d:['#3a7a5a','#8adad0'],t:['#3a6a50','#12302e'],grade:'#a8dcd4',tiles:true}};
function gnoise(r,cell,w,h){const gw=Math.ceil(w/cell)+2,v=new Float32Array(gw*(Math.ceil(h/cell)+2)).map(()=>r());return(x,y)=>{const fx=x/cell,fy=y/cell,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty),a=v[iy*gw+ix],b=v[iy*gw+ix+1],c=v[(iy+1)*gw+ix],d=v[(iy+1)*gw+ix+1];return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}}
function swatch(w,h,bk,seed,paths,clearing){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),id=g.createImageData(w,h),a=id.data,r=rng(seed),N=gnoise(rng(seed+1),20,w,h),N2=gnoise(rng(seed+2),6,w,h),B=BIOME[bk];
  const pd=(x,y)=>{let m=99;for(const p of paths||[]){const d=segD(x,y,p[0],p[1],p[2],p[3])-p[4];if(d<m)m=d}if(clearing){const d=Math.hypot((x-clearing[0])/clearing[2],(y-clearing[1])/clearing[3])-1;if(d*clearing[3]<m)m=d*clearing[3]}return m+(N2(x,y)-.5)*5};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=N(x,y)*.65+N2(x,y)*.35+(r()-.5)*.38;let col=B.c[clamp(Math.floor(n*5),0,4)];const p=paths||clearing?pd(x,y):9;
    if(p<0){col=clearing&&!paths.length?[150,80,40]:(B.path||B.c)[clamp(Math.floor(n*4),0,3)];if(clearing&&Math.hypot((x-clearing[0])/clearing[2],(y-clearing[1])/clearing[3])<1.1)col=[[120,62,34],[140,74,40],[160,88,48],[176,100,56]][clamp(Math.floor(n*4),0,3)];if(p>-1.5)col=col.map(v=>v*.82)}
    else if(p<1.5)col=col.map(v=>v*.85);
    if(B.tiles&&(x%14===0||y%10===0))col=col.map(v=>v*.72);
    const i=(y*w+x)*4;a[i]=col[0];a[i+1]=col[1];a[i+2]=col[2];a[i+3]=255}
  g.putImageData(id,0,0);const px=(x,y,cl)=>{g.fillStyle=cl;g.fillRect(x|0,y|0,1,1)};
  for(let i=0;i<w*h/22;i++){const x=r()*w,y=r()*h;if((paths||clearing)&&pd(x,y)<1)continue;const t=r();
    if(bk==='snow'){if(t<.6){px(x,y,B.t[0]);px(x+1,y-1,B.t[0]);px(x+2,y,B.t[0])}else px(x,y,'#ffffff')}
    else if(bk==='lava'){if(t<.5){px(x,y,B.t[0]);px(x,y-1,'#e08a3a');px(x+1,y,B.t[0])}else if(t<.53){g.fillStyle='#ff7a20';g.fillRect(x|0,y|0,2+r()*4|0,1)}}
    else if(t<.55){px(x,y,B.t[0]);px(x,y+1,B.t[1])}else if(t<.72)px(x,y,B.t[1]);else if(t<.82){const cl=B.d[Math.floor(r()*B.d.length)];px(x,y,cl);if(r()<.3){px(x+1,y,cl);px(x-1,y,cl);px(x,y-1,cl)}}}
  return c}

const ICO_COLS=16,ICO_KEYS=[],ICO_SRC='',ICO='';const PXD={};
// ================= sound: everything synthesized =================
let AC=null,master=null,muted=false,noiseBuf=null,lastCoin=0;
// three faders (effects, music, the world's own sound) and one shared reverb whose size follows the place
let OUT=null,sfxBus=null,musBus=null,ambBus=null,revOut=null;const SND={sfx:1,mus:.7,amb:.85};
try{Object.assign(SND,JSON.parse(localStorage.getItem('cott_vol')||'{}'))}catch(e){}
function audio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.55;master.connect(AC.destination);buses();if(typeof rsfxLoad==='function')rsfxLoad();if(typeof sfxfLoad==='function')sfxfLoad()}catch(e){AC=null}}
function buses(){sfxBus=AC.createGain();musBus=AC.createGain();ambBus=AC.createGain();for(const b of[sfxBus,musBus,ambBus])b.connect(master);OUT=sfxBus;
  const conv=AC.createConvolver(),len=(AC.sampleRate*2.4)|0,ir=AC.createBuffer(2,len,AC.sampleRate);
  for(let c=0;c<2;c++){const a=ir.getChannelData(c);for(let i=0;i<len;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.4)*(i<200?i/200:1)}
  conv.buffer=ir;const rin=AC.createGain();revOut=AC.createGain();revOut.gain.value=.1;rin.connect(conv);conv.connect(revOut);revOut.connect(master);
  const s1=AC.createGain();s1.gain.value=.55;sfxBus.connect(s1);s1.connect(rin);const s2=AC.createGain();s2.gain.value=.8;ambBus.connect(s2);s2.connect(rin);
  const s3=AC.createGain();s3.gain.value=.35;musBus.connect(s3);s3.connect(rin);applyVol();ambInit()}
function applyVol(){if(!sfxBus)return;sfxBus.gain.value=SND.sfx;musBus.gain.value=SND.mus*.9;ambBus.gain.value=SND.amb;try{localStorage.setItem('cott_vol',JSON.stringify(SND))}catch(e){}}
function tone(f,d,type='square',v=.12,f2=0,delay=0){if(!AC||muted)return;const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(OUT||master);o.start(t);o.stop(t+d+.03)}
function noise(d,v=.2,f=1500,delay=0){if(!AC||muted)return;if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=noiseBuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const t=AC.currentTime+delay,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;fl.type='lowpass';fl.frequency.setValueAtTime(f,t);fl.frequency.exponentialRampToValueAtTime(Math.max(80,f/6),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(OUT||master);s.start(t);s.stop(t+d+.03)}
const SFX={
 step(surf,foot){stepSnd(surf||'dirt',foot)},
 bump(){tone(80,.05,'square',.05)},
 hit(){noise(.09,.28,2500);tone(240,.08,'square',.07,110)},
 crit(){noise(.14,.38,5000);tone(700,.14,'square',.1,200);tone(1400,.1,'sine',.07,0,.03)},
 kill(c){noise(.2,.3,1200);tone(320+Math.min(c,20)*35,.16,'square',.08,90)},
 coin(c){const now=performance.now();if(now-lastCoin<45)return;lastCoin=now;const b=990*Math.pow(1.03,Math.min(c,30));tone(b,.05,'square',.045);tone(b*1.5,.09,'square',.045,0,.045)},
 hurt(){tone(170,.2,'sawtooth',.13,55);noise(.12,.25,700)},
 dodge(){tone(900,.1,'sine',.07,2000)},
 potion(){for(let i=0;i<6;i++)tone(300+i*110,.08,'sine',.08,0,i*.045)},
 heal(){tone(660,.1,'sine',.07,990)},
 level(){[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.2,'square',.08,0,i*.065))},
 perk(r){[784,988,1175,1568,1976].slice(0,3+r).forEach((f,i)=>tone(f,.3,'triangle',.1,0,i*.06))},
 chest(){[659,784,988,1319,1568,1976].forEach((f,i)=>tone(f,.13,'square',.06,0,i*.05))},
 stairs(){tone(300,.7,'sine',.12,900);tone(450,.7,'sine',.08,1350,.05);noise(.6,.1,3000)},
 boom(){noise(.5,.5,900);tone(90,.45,'sine',.25,28)},
 breath(){noise(.8,.5,3000);tone(120,.7,'sawtooth',.12,50)},
 zap(){noise(.18,.3,8000);tone(1600,.12,'sawtooth',.06,250)},
 shoot(){tone(1000,.12,'triangle',.07,250)},
 warn(){tone(560,.07,'square',.07);tone(560,.07,'square',.07,0,.12)},
 whiff(){noise(.2,.15,600)},
 die(){[392,330,262,196,131].forEach((f,i)=>tone(f,.35,'triangle',.13,0,i*.2))},
 win(){[523,659,784,1047,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,.24,'square',.08,0,i*.1))},
 combo(c){tone(440*Math.pow(1.09,Math.min(c,24)),.1,'square',.07)},
 click(){tone(700,.04,'square',.05)},
 buy(){[880,1320,1760].forEach((f,i)=>tone(f,.1,'square',.06,0,i*.05))},
 roar(){tone(70,1.4,'sawtooth',.18,40);noise(1.2,.25,700);tone(140,.9,'square',.06,60,.1)},
 beat(){tone(70,.12,'sine',.18,40);tone(70,.12,'sine',.14,40,.16)},
 mimic(){tone(200,.3,'sawtooth',.12,600);noise(.3,.2,2000)}
};
// music: a slow, gentle loop while exploring (a different key per region), a driving one in battle
// the music lives in 01_music.js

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

// ===================================================================
// THE CURSE OF THE TURN — Chapter One: The Stopped Hour
// An adventure in the 45 degree 2.5D pixel style. Every sprite above this line is the shared art
// (town, kit and ground textures); everything below is the game.
// Ground tiles are foreshortened (24x18) and walls stand up 12px.
// ===================================================================
const TW=24,TH=12,WH=16,cv=document.getElementById('cv'),$=id=>document.getElementById(id);
let ctx=cv.getContext('2d');// the 3D camera points this at one of its layers while that layer is being drawn
let MW=40,MH=30;
let rnd=rng(Date.now()|0);
const R=n=>Math.floor(rnd()*n),rr=(a,b)=>a+R(b-a+1),pick=a=>a[R(a.length)],chance=p=>rnd()<p,fr=Math.random;
const wpick=a=>{let t=0;for(const e of a)t+=e[1];let v=rnd()*t;for(const e of a){v-=e[1];if(v<=0)return e}return a[0]};
const D4=[[1,0],[-1,0],[0,1],[0,-1]],D8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const cheb=(a,b,c,d)=>Math.max(Math.abs(a-c),Math.abs(b-d)),manh=(a,b,c,d)=>Math.abs(a-c)+Math.abs(b-d);
const TX=x=>x*TW+12,TY=y=>y*TH+6,FY=y=>(y+1)*TH-2;
const wx=e=>TX(e.x),wy=e=>TY(e.y);
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

// ---------------- state ----------------
// cur: the map we stand in. map: 0 floor, 1 rock wall, 2 tree, 3 deep water, 4 building, 5 low obstacle (fence, barricade)
let state='title',cur=null,B=null,map,ter,fireG,smoke,thorn,traps,seen,vis,light,lamps,props,fprops,layer,wallRows,mons,items,npcs,bldgs,exits,trees,rooms=[],floor=1,mod=null,curse=0;
let party=[],P=null,H=null,inv=null,flags={},qs={},mstates={},combat=false,clock=0,nextTick=100,turn=0,stats=null,modal=false,perkQ=[],choices=[],lastAct=0,killer='',playT=0,mapVisits={};
let undoSnap=null,targeting=null,travel=null,confirmT=null,hover=null,pinned=null,wisps=[],amb=[],cutscene=null,dlg=null,lastSave=null;
let parts=[],floats=[],rings=[],bolts=[],arrows=[],lobs=[],flyers=[],dying=[],fxq=[],chain=0;
let camX=0,camY=0,shakeAmt=0,freeze=0,flashA=0,flashC='#fff',fadeA=0,fadeT=0,fadeFn=null,T=0,dispGold=0,beatT=0,SC=3,cw=0,ch=0,dpr=1,vign=null;

let GOPT={shake:1,nums:1,log:1};try{Object.assign(GOPT,JSON.parse(localStorage.getItem('cott_opt')||'{}'))}catch(e){}
function log(t,c){if(!GOPT.log)return;const el=$('log'),d=document.createElement('div');d.innerHTML=c?'<span style="color:'+c+'">'+t+'</span>':t;el.appendChild(d);while(el.children.length>4)el.removeChild(el.firstChild);setTimeout(()=>d.style.opacity=0,4800);setTimeout(()=>d.remove(),5900)}
function later(t,fn){if(t<=0)fn();else fxq.push({t,fn})}
function ftext(x,y,text,col='#fff',size=1,dur=.8){if(!GOPT.nums)return;floats.push({x,y,text,col,size,t:0,dur,vy:-30-size*8})}
function burst(x,y,col,n,spd=90,grav=200,size=2,life=.55){for(let i=0;i<n;i++){const a=fr()*6.283,v=spd*(.3+fr()*.9);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75-spd*.4,g:grav,c:col,s:size*(.6+fr()*.8),t:0,life:life*(.6+fr()*.8)})}}
function shake(a){if(GOPT.shake)shakeAmt=Math.max(shakeAmt,a)}
function hitstop(t){freeze=Math.max(freeze,t)}
function flash(c,a){flashC=c;flashA=Math.max(flashA,a)}
function ring(x,y,c,r,w=2){rings.push({x,y,c,r,w,t:0})}
function bigText(t,c='#f0c040',s='',kick=''){const b=$('big');b.className='';b.innerHTML=(kick?'<div class="kick">'+kick+'</div>':'')+'<div class="orn" style="color:'+c+'"><i></i>◆<i></i></div><div class="t" style="color:'+c+'">'+t+'</div>'+(s?'<div class="s">'+s+'</div>':'')+'<div class="orn" style="color:'+c+'"><i></i>◇<i></i></div>';void b.offsetWidth;b.className='go'}
const grid=v=>Array.from({length:MH},()=>Array(MW).fill(v));
const inb=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH;

// ---------------- the party: P and H always mean "the hero whose turn it is" ----------------
const isHero=e=>!!(e&&e.hero);
const alive=()=>party.filter(h=>!h.down);
const leader=()=>alive()[0]||party[0];
const HD=id=>HEROES.find(h=>h.id===id);
function setActor(h){P=h;H=hdOf(h)}
function withP(h,fn){const oP=P,oH=H;setActor(h);try{return fn()}finally{P=oP;H=oH}}
const heroAt=(x,y)=>party.find(h=>!h.down&&h.x===x&&h.y===y);
const monAt=(x,y)=>mons.find(m=>m.x===x&&m.y===y&&!m.dead);
const npcAt=(x,y)=>npcs.find(n=>n.x===x&&n.y===y&&!n.gone);
const itemAt=(x,y)=>items.find(t=>t.x===x&&t.y===y);
const entAt=(x,y)=>heroAt(x,y)||monAt(x,y)||npcAt(x,y);
const solid=(x,y)=>!inb(x,y)||map[y][x]!==0||thorn[y][x]>0;
const opaque=(x,y)=>!inb(x,y)||map[y][x]===1||map[y][x]===2||map[y][x]===4;
const isWater=(x,y)=>inb(x,y)&&map[y][x]===3;
const hazard=(x,y)=>['lava','spikes','pod'].includes(ter[y][x])||fireG[y][x]>0;
// distance field from a tile (or from every hero when sx is an array of tiles)
function bfs(sx,sy,ignoreHaz){const d=grid(999),q=[];if(Array.isArray(sx)){for(const s of sx){d[s[1]][s[0]]=0;q.push(s)}}else{d[sy][sx]=0;q.push([sx,sy])}
  for(let i=0;i<q.length;i++){const[x,y]=q[i];for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(!solid(nx,ny)&&d[ny][nx]===999&&(ignoreHaz?ter[ny][nx]!=='lava':!hazard(nx,ny))){const o=monAt(nx,ny);if(o&&o.obj&&!ignoreHaz)continue;if(npcAt(nx,ny))continue;d[ny][nx]=d[y][x]+1;q.push([nx,ny])}}}return d}
function los(x0,y0,x1,y1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=1;i<n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);if(opaque(x,y)||thorn[y][x]>0)return false}return true}

// ---------------- the hour: 100 time = one minute. Day 1 begins at 6:00 ----------------
const minuteOf=()=>Math.floor(clock/100)+360;
const dayNum=()=>Math.floor(minuteOf()/1440)+1;
const hhmm=()=>{const m=minuteOf()%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function dayLight(){const h=(minuteOf()%1440)/60;if(h>=7&&h<18)return 1;if(h>=18&&h<21)return 1-(h-18)/3*.68;if(h>=5&&h<7)return .32+(h-5)/2*.68;return .32}
const isNight=()=>dayLight()<.6;
function ambient(){if(!cur)return 1;if(cur.dark)return 0;if(cur.indoor)return .78;return cur.dim?Math.min(dayLight(),cur.dim):dayLight()}

// sight: every standing hero sees; lamps and the party's own lights push back the dark
function fov(){vis=grid(false);light=grid(0);const amb0=ambient(),night=!cur.dark&&!cur.indoor&&amb0<.6;
  const mark=(x,y)=>{seen[y][x]=1;if(map[y][x]===1)for(let k=1;k<=3&&y-k>=0&&map[y-k][x]===1;k++)seen[y-k][x]=1};
  for(const h of alive()){const sight=h.sight+(cur.dark?0:cur.indoor?3:night?-1:3)-(h.blind>0?3:0);
    for(let a=0;a<360;a+=1.5){const dx=Math.cos(a*Math.PI/180),dy=Math.sin(a*Math.PI/180);let x=h.x+.5,y=h.y+.5;
      for(let i=0;i<=sight;i++){const tx=x|0,ty=y|0;if(tx<0||ty<0||tx>=MW||ty>=MH)break;const d=Math.hypot(tx-h.x,ty-h.y);
        if(!vis[ty][tx])mark(tx,ty);vis[ty][tx]=true;const lr=cur.dark?h.sight+.5:night?5.5:99;const l=d<lr?1-Math.pow(d/lr,2)*.82:0;light[ty][tx]=Math.max(light[ty][tx],l,amb0);
        if(opaque(tx,ty))break;x+=dx;y+=dy}}}
  for(const t of lamps){if(!seen[t.ty]||!seen[t.ty][t.tx])continue;const r=t.r||4,R=Math.ceil(r+1.4);for(let y=t.ty-R;y<=t.ty+R;y++)for(let x=t.tx-R;x<=t.tx+R;x++){if(!inb(x,y)||!vis[y][x])continue;const d=Math.hypot(x-t.tx,y-t.ty)/(r+1.4);if(d<1)light[y][x]=Math.max(light[y][x],Math.pow(1-d*d,2)*.9)}}}

// ================= how each kind of place looks =================
// top/face: wall caps and wall faces. amb: what drifts in the air. tree: what grows on a T tile.
const BIO={
 village:{biome:'village',top:['#2a3a20','#34482a','#425a34'],dots:['#d88aa8','#f0d070'],face:['#4a3a2a','#5e4a34','#76603e'],amb:'petal',tree:()=>pick([blossom(5,50,52),blossom(9,46,48),blossom(12,56,56)]),sway:2},
 blossom:{biome:'blossom',top:['#1e2e1a','#283c22','#34502c'],dots:['#e8a4b8','#f8cad6'],face:['#3a2a1c','#52402c','#6a5236'],amb:'petal',tree:()=>pick([blossom(3,64,62),blossom(8,44,46),blossom(14,60,58),blossom(21,52,54)]),sway:2.4},
 shroom:{biome:'shroom',top:['#120e18','#1a1522','#251e30'],dots:['#8a5aa8','#c070a0'],face:['#221a28','#322636','#433446'],amb:'spore',tree:()=>pick([shadowTree,shadowTree,bigShroom('#d86a9a','#a84a78','#f8b8d0',36),bigShroom('#3e8a9a','#2a6a7a','#9adae0',30)]),sway:1.4},
 cave:{biome:'cave',top:['#6a4c30','#7c5a3a','#8e6c48'],dots:['#c8a070','#5a7a3a'],face:['#4a3420','#5e4428','#765834'],amb:'dust',tree:()=>stalagmite,sway:0},
 fort:{biome:'cave',top:['#4a3a2a','#5a4632','#6a5440'],dots:['#a08060','#5a7a3a'],face:['#3e2a1c','#52381f','#6a4a2a'],amb:'dust',tree:()=>pick([redTree(3),redTree(7)]),sway:1},
 snow:{biome:'snow',top:['#b8c6d4','#ccd8e4','#e4eef6'],dots:['#ffffff','#9aa8b8'],face:['#5e6e86','#7888a0','#96a6bc'],amb:'snow',tree:()=>pick([pine(2,46),softPine(6,62)]),sway:1.8},
 inside:{biome:'cave',top:['#2a1c12','#342216','#3e2a1a'],dots:['#5a3e28','#4a3020'],face:['#5c3e28','#6e4a30','#7c5636'],amb:'dust',tree:()=>null,sway:0,floor:'planks'},
 temple:{biome:'temple',top:['#1a3a3a','#224444','#2a5050'],dots:['#3a7a5a','#8adad0'],face:['#163030','#1e3c3c','#264848'],amb:'dust',tree:()=>null,sway:0}};
const SWAMP={blossom:2.4,shadowtree:1.6,pine:1.8,deadtree:1,bush:1.2,shroomP:.9,shroomT:.9,minishroom:.6,ember:.8,tree:2,reeds:1.2};
// base tile glyphs shared by every map. Map-specific letters live in that map's legend.
const GLYPH={'#':{m:1},'T':{m:2},'~':{m:3},'f':{m:5,spr:'fence'},'x':{m:5,spr:'crate'},'.':{},',':{t:'grass'},'=':{path:1},'b':{t:'bridge'},'r':{t:'rubble'},'^':{t:'spikes'},'o':{t:'pod'},'i':{t:'ice'},'L':{t:'lava'},'B':{mon:'barrel'},'_':{path:1,t:'plank'}};

// ================= remembering what changed in each place =================
// dead: monster ids (cleared on rest unless unique), open: chests taken, used: props used, took: pickups taken
function ms(id){return mstates[id]||(mstates[id]={dead:{},open:{},used:{},took:{},seen:0})}

// ================= loading a handmade map =================
let pathTiles=[];
function loadMap(id,at,keepParty){
  const def=MAPS[id];if(!def){console.error('no map',id);return}
  // behind the title only the plan of the place is needed (its sounds, who is where): nothing of it is seen, so none of it is painted
  const plan=state==='title';if(!plan)b3Sweep();
  cur=def;B=BIO[def.bio];floor=def.tier||1;const rows=def.rows;MH=rows.length;MW=Math.max(...rows.map(r=>r.length));
  map=grid(0);ter=grid(0);fireG=grid(0);smoke=grid(0);thorn=grid(0);traps=[];seen=grid(def.dark?0:1);lamps=[];props=[];fprops=[];mons=[];items=[];npcs=[];bldgs=[];exits=[];trees=[];pathTiles=[];rooms=[];
  const st=ms(id),r0=rng(hashStr(id));let mi=0;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const ch=rows[y][x]||'#';const g=def.legend&&def.legend[ch]||GLYPH[ch]||{};
    if(g.m)map[y][x]=g.m;if(g.t)ter[y][x]=g.t;if(g.path)pathTiles.push([x,y]);if(g.under)ter[y][x]=g.under;if(g.upath)pathTiles.push([x,y]);
    if(g.m===2&&!plan){const t=treeOf(g.tree||B.tree,x,y);if(t)trees.push({img:t,x:TX(x)+((r0()*6)|0)-3,y:FY(y)+2,tx:x,ty:y,ph:r0()*6})}
    if(g.spr==='fence')props.push({img:FENCE,kind:'fence',x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:0,flat:1});
    if(g.spr==='crate')props.push({img:CRATE,kind:'crate',x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:0});
    if(g.mon){const mid='m'+(mi++);if(!st.dead[mid]){const m=spawn(g.mon,x,y,g.elite);m.mid=mid;m.pack=g.pack||null;m.unique=g.unique}}
    if(g.prop){const p={img:g.prop.pick&&!plan?g.prop.pick(x,y):g.prop.img,kind:g.prop.kind,x:TX(x)+(g.prop.dx||0),y:FY(y)+1+(g.prop.dy||0),tx:x,ty:y,ph:r0()*6,pid:'p'+x+'_'+y,solid:g.prop.solid,big:g.prop.big,anim:g.prop.anim};if(g.prop.m3o){p.m3o=g.prop.m3o;p.m3k=g.prop.m3k}
      if(st.used[p.pid])p.used=1;(g.prop.flat?fprops:props).push(p);if(g.prop.solid)map[y][x]=5;if(g.prop.lamp)lamps.push({x:TX(x),y:FY(y)-(g.prop.lh||20),k:g.prop.lamp,tx:x,ty:y,r:g.prop.r||4})}
    if(g.exit)exits.push(Object.assign({x,y},g.exit));
    if(g.chest){const cid='c'+x+'_'+y;if(!st.open[cid])items.push(Object.assign({k:'chest',x,y,cid},g.chest))}
    if(g.item){const tid='t'+x+'_'+y;if(!st.took[tid])items.push(Object.assign({x,y,tid},g.item))}
    if(g.hole)items.push(Object.assign({k:'hole',x,y},g.hole));
    if(g.lamp)lamps.push({x:TX(x),y:TY(y)-10,k:g.lamp,tx:x,ty:y,r:g.r||4})}
  if(!plan)for(const p of props.concat(fprops))if(p.m3o&&P3RUN.has(p.m3k||p.kind)){const q=Object.assign({},p.m3o,{run:p3Run(p)});p.img=()=>ktPic('p',p.m3k||p.kind,q)||S.pile}
  for(const b of def.bld||[]){const img=typeof b.s==='string'?S[b.s]:b.s,im=Array.isArray(img)?img[0]:img,wt=b.w||Math.max(1,Math.round((im.width-6)/TW)),dep=b.dep||2,x0=b.x-Math.floor((wt-1)/2);
    const o=Object.assign({img,x0,y0:b.y-dep+1,wt,dep,px:TX(b.x)+(wt%2?0:12)+(b.dx||0),py:FY(b.y)+3+(b.dy||0)},b);if(b.m3&&!plan&&typeof bld3Sprite==='function'){const sp=bld3Sprite(o);if(sp)o.img=sp}o.doorX=o.m3M?TX(o.x):o.px;bldgs.push(o);
    for(let y=o.y0;y<=b.y;y++)for(let x=x0;x<x0+wt;x++)if(inb(x,y))map[y][x]=4;
    if(b.door)for(const y of[b.y+1,b.y+2])if(inb(b.x,y)&&ter[y][b.x]==='grass')ter[y][b.x]=0;// a doorstep is trodden bare
    if(b.lit)lamps.push({x:o.px,y:o.py-20,k:'w',tx:b.x,ty:b.y+1,r:3})}
  for(const n of NPCS)if(n.map===id&&(!n.when||n.when()))placeNpc(n);
  if(def.decor&&!plan)decorate(def.decor,r0);
  // where to stand
  let sp=(def.spawns||{})[at]||def.spawns&&def.spawns.start||[1,1];
  if(Array.isArray(at))sp=at;
  placeParty(sp[0],sp[1]);
  wisps=[];const wn=def.wisps!=null?def.wisps:4;for(let i=0;i<wn;i++){let x,y,t=0;do{x=rr(1,MW-2);y=rr(1,MH-2);t++}while(map[y][x]&&t<50);wisps.push({x:TX(x),y:TY(y),tx:TX(x),ty:TY(y),ph:fr()*6,home:[x,y]})}
  if(!plan){livedInit();assetsInit();buildLayer()}amb=[];life=[];placeReverb();
  if(def.onLoad)def.onLoad();
  combat=false;for(const h of party)h.nt=clock;fov();if(!plan)pxEnter(id);
  if(state==='title'){}else if(!st.seen){st.seen=1;if(THR.cross===2)THR.sub=def.sub||'';else later(.35,()=>bigText(def.name,'#ffd877',def.sub||'','A NEW PLACE'));if(def.firstVisit)later(.8,def.firstVisit)}
  else later(.2,()=>bigText(def.name,'#ffd877',def.sub||''));
  camX=TX(leader().x);camY=TY(leader().y);later(.1,()=>{questTick();hud()})}
// trees are painted procedurally and each painting is slow (~20ms), so every kind keeps a pool of variations
const TREEPOOL=new Map(),TREE_VARS=16;
function treeOf(gen,x,y){if(!gen)return null;let pool=TREEPOOL.get(gen);if(!pool){pool=[];TREEPOOL.set(gen,pool)}const i=(hash(x*7+3,y*13+5)*TREE_VARS|0)%TREE_VARS;if(!pool[i])pool[i]=gen(i);return pool[i]}
// a tree's bent poses are quick to make again: those of the place left behind are let go
function treeRest(){const here=new Set(trees.map(t=>t.img));for(const pool of TREEPOOL.values())for(const t of pool)if(t&&t.rig&&!here.has(t))t.rig.poses.clear()}
function warmTrees(){const gens=[];for(const id of['road','town']){const t=MAPS[id]&&BIO[MAPS[id].bio].tree;if(typeof t==='function'&&!gens.includes(t))gens.push(t)}// the first places anyone sees come first
  for(const k in BIO)if(typeof BIO[k].tree==='function'&&!gens.includes(BIO[k].tree))gens.push(BIO[k].tree);for(const id in MAPS){const L=MAPS[id].legend||{};for(const c in L)if(L[c]&&typeof L[c].tree==='function')gens.push(L[c].tree)}
  const jobs=[];for(const g of gens)for(let i=0;i<TREE_VARS;i++)jobs.push([g,i]);const idle=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>8}),30));
  // only behind the title: each one is long enough to be felt as a stutter in play, and a place paints what it lacks as it loads
  const step=dl=>{if(state!=='title')return;while(jobs.length&&dl.timeRemaining()>4){const[g,i]=jobs.shift();let pool=TREEPOOL.get(g);if(!pool){pool=[];TREEPOOL.set(g,pool)}if(!pool[i])pool[i]=g(i)}if(jobs.length)idle(step)};idle(step)}
function hashStr(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function placeParty(x,y){const L=alive();if(!L.length)return;const taken=new Set();const free=(a,b)=>inb(a,b)&&!solid(a,b)&&!monAt(a,b)&&!npcAt(a,b)&&!taken.has(a+','+b);
  const spots=[[x,y]];const d=bfs(x,y,true);const cand=[];for(let yy=0;yy<MH;yy++)for(let xx=0;xx<MW;xx++)if(d[yy][xx]<6&&(xx!==x||yy!==y))cand.push([xx,yy,d[yy][xx]]);cand.sort((a,b)=>a[2]-b[2]);
  for(const h of party){let s=null;if(!taken.size&&free(x,y))s=[x,y];else s=cand.find(c=>free(c[0],c[1]));if(!s)s=[x,y];taken.add(s[0]+','+s[1]);h.x=h.rx=s[0];h.y=h.ry=s[1];h.trail=[];h.lx=h.ly=0;h._prx=undefined;faceIn(h,x,y)}}
// arriving: he looks the way he was going. In from the west edge he faces east, and so on; out of a door, or waking, he faces us
function faceIn(h,x,y){const o=[[x,1,0],[MW-1-x,-1,0],[y,0,1],[MH-1-y,0,-1]].sort((a,b)=>a[0]-b[0])[0];if(o[0]<=3)turnTo(h,o[1],o[2]);else turnTo(h,0,1)}
function decorate(list,r0){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]||ter[y][x]||itemAt(x,y)||pathTiles.some(p=>p[0]===x&&p[1]===y))continue;for(const d of list)if(r0()<d[1]){fprops.push({img:d[0],kind:d[2],x:TX(x),y:FY(y)+1,tx:x,ty:y,ph:r0()*6});break}}}
function placeNpc(n){const s=n.at?n.at():[n.x,n.y];const o={id:n.id,def:n,x:s[0],y:s[1],rx:s[0],ry:s[1],hx:s[0],hy:s[1],lx:0,ly:0,flash:0,face:n.face||1,ph:fr()*6,step:0,npc:1};npcs.push(o);return o}

// ================= the ground: one textured canvas, paths and plank floors baked in; walls pre-drawn per row =================
// baked ground is kept for the last few places visited, so walking back and forth through town costs nothing
const LAYERS=new Map();
function buildLayer(){let hsh=pathTiles.length;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)hsh=(Math.imul(hsh,31)+map[y][x]*7+(ter[y][x]?ter[y][x].length:0))|0;
  const key=cur.id.includes('#')?null:cur.id+'|'+MW+'x'+MH+'|'+hsh+'|'+bldgs.length+'|'+props.length;
  if(key&&LAYERS.has(key)){const c=LAYERS.get(key);LAYERS.delete(key);LAYERS.set(key,c);layer=c.layer;wallRows=c.wallRows;waterFoam=c.waterFoam;waterD=c.waterD;return}
  buildLayerNow();
  if(key){LAYERS.set(key,{layer,wallRows,waterFoam,waterD});while(LAYERS.size>3)LAYERS.delete(LAYERS.keys().next().value)}}
function buildLayerNow(){const W=MW*TW,Hh=MH*TH;layer=document.createElement('canvas');layer.width=W;layer.height=Hh;const g=layer.getContext('2d');
  g.drawImage(swatch(W,Hh,B.biome,hashStr(cur.id),[],null),0,0);
  const BI=BIOME[B.biome],pc=BI.path||BI.c;
  if(B.floor==='planks'){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]===1)continue;const X=x*TW,Y=y*TH;for(let r=0;r<TH;r+=6){const h=hash(x,y*7+r);g.fillStyle=['#5c3e28','#6e4a30','#7c5636'][(h*3)|0];g.fillRect(X,Y+r,TW,6);g.fillStyle='#3e2a1c';g.fillRect(X,Y+r+5,TW,1);if(h<.5){g.fillRect(X+((h*40)|0)%TW,Y+r,1,5)}}}}
  const nat=!cur.indoor&&B.floor!=='planks';let edges=[];
  if(nat){// paths, walls and their shade are worked pixel by pixel (87_terrain.js)
    const img=g.getImageData(0,0,W,Hh);edges=bakePaths(img,W,Hh);wallRows=bakeWalls(img,W,Hh);g.putImageData(img,0,0);pathTufts(g,edges)}
  else{const isPath=new Set(pathTiles.map(p=>p[0]+','+p[1]));
    for(const[x,y]of pathTiles){const X=x*TW,Y=y*TH;for(let yy=0;yy<TH;yy++)for(let xx=0;xx<TW;xx++){const open=[[-1,0,xx],[1,0,TW-1-xx],[0,-1,yy],[0,1,TH-1-yy]];let edge=99;
      for(const[dx,dy,dd]of open)if(!isPath.has((x+dx)+','+(y+dy)))edge=Math.min(edge,dd);const h=hash(X+xx,Y+yy);if(edge<3&&h*3>edge+.4)continue;
      const c=pc[clamp(Math.floor(hash(X+xx>>2,Y+yy>>2)*2+h*2),0,3)];g.fillStyle='rgb('+c.map(v=>v*(edge<2?.85:1)|0).join(',')+')';g.fillRect(X+xx,Y+yy,1,1)}}}
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(map[y][x]===1||map[y][x]===3)continue;const X=x*TW,Y=y*TH;
    if(!nat){if(y>0&&map[y-1][x]===1){g.fillStyle='rgba(0,0,0,.38)';g.fillRect(X,Y,TW,4);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(X,Y+4,TW,4)}
      if(x>0&&map[y][x-1]===1){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X,Y,3,TH)}if(x<MW-1&&map[y][x+1]===1){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X+TW-3,Y,3,TH)}}
    if(map[y][x]===2){g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(X+12,Y+14,13,6,0,0,6.283);g.fill()}}
  if(cur.ground)cur.ground(g);
  bakeDetail(g);
  if(!nat)wallRows=bakeWallsBuilt(W)}

// ================= creatures =================
function spawn(k,x,y,elite,o){const d=MD[k],tm=d.obj||d.boss?1:1+.12*(floor-1);
  const hp=Math.round(d.hp*tm*(elite?2.2:1)*(d.obj||d.boss?1:DIFF.hp));
  const m={k,n:(elite?'Champion ':'')+d.n,hp,max:hp,atk:d.atk+(d.obj||d.boss?0:Math.floor((floor-1)*.5))+(elite?2:0),def:d.def+(elite?1:0),xp:d.xp*(elite?3:1),lv:d.obj?0:(d.lv||(d.boss?Math.ceil(d.xp/10)+1:Math.max(1,Math.ceil(d.xp/2.5))))+(d.obj||d.boss?0:floor-1)+(elite?2:0),col:d.col,
    erratic:d.erratic,split:d.split,boss:d.boss,fly:d.fly,obj:d.obj,ally:d.ally,elite,x,y,rx:x,ry:y,lx:0,ly:0,flash:0,ph:fr()*6,awake:false,nt:0,tele:null,summonT:5,face:1,moved:0,
    stun:0,root:0,slow:0,burn:0,poison:0,frozen:0,blind:0,hex:0};
  if(o)Object.assign(m,o);mons.push(m);return m}

// ================= clockholes: cracks in the hour that open onto caves (made fresh each time you go in) =================
function genHole(h,fl){const id=h.id+'#'+fl;const W=34,H=24;
  const rows=[];const m=Array.from({length:H},()=>Array(W).fill(1));const rr0=rng((hashStr(id)+clock)|0),RR=(a,b)=>a+Math.floor(rr0()*(b-a+1));const rms=[];
  for(let t=0;t<300&&rms.length<8;t++){const w=RR(4,8),hh=RR(3,6),x=RR(1,W-w-2),y=RR(3,H-hh-2);if(rms.some(r=>x<r.x+r.w+1&&x+w+1>r.x&&y<r.y+r.h+2&&y+hh+2>r.y))continue;rms.push({x,y,w,h:hh,cx:x+(w>>1),cy:y+(hh>>1)})}
  for(const r of rms)for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)m[y][x]=0;rms.sort((a,b)=>a.cx-b.cx);
  const dig=(a,b)=>{let x=a.cx,y=a.cy;const hf=rr0()<.5;while(x!==b.cx||y!==b.cy){const hz=(hf&&x!==b.cx)||y===b.cy;if(hz)x+=Math.sign(b.cx-x);else y+=Math.sign(b.cy-y);m[y][x]=0}};
  for(let i=1;i<rms.length;i++)dig(rms[i-1],rms[i]);if(rms.length>4)dig(rms[0],rms[RR(2,rms.length-1)]);
  const a=rms[0],z=rms[rms.length-1],last=fl>=h.floors;
  const legend={'<':{exit:{to:'@back',label:'Climb back out'}},'>':{hole:{to:h.id,fl:fl+1,label:'Go deeper'}}};
  const tiles=m.map(r=>r.map(v=>v?'#':'.'));tiles[a.cy][a.cx]='<';
  if(!last)tiles[z.cy][z.cx]='>';
  const mon=[];for(const r of rms){if(r===a)continue;const n=RR(1,r===z&&last?1:3);for(let i=0;i<n;i++){const x=RR(r.x,r.x+r.w-1),y=RR(r.y,r.y+r.h-1);if(tiles[y][x]==='.')mon.push([x,y])}}
  let li=0;for(const[x,y]of mon){const ch=String.fromCharCode(97+(li++%26));const k=h.pool[Math.floor(rr0()*h.pool.length)];legend[ch]={mon:k,elite:rr0()<.08};if(tiles[y][x]==='.')tiles[y][x]=ch}
  for(const r of rms){if(rr0()<.35){const x=RR(r.x,r.x+r.w-1),y=RR(r.y,r.y+r.h-1);if(tiles[y][x]==='.')tiles[y][x]=rr0()<.5?'B':(h.ter||',')}}
  for(let i=0;i<RR(2,4);i++){const r=rms[RR(1,rms.length-1)],x=RR(r.x,r.x+r.w-1),y=RR(r.y,r.y+r.h-1);if(tiles[y][x]==='.'){tiles[y][x]='$';}}
  legend['$']={item:{k:'gold',v:RR(4,9)*h.tier}};
  if(last){const x=z.cx,y=z.cy;if(h.boss){legend['Z']={mon:h.boss,unique:1};tiles[y][x]='Z';let spot=null;for(let yy=z.y;yy<z.y+z.h&&!spot;yy++)for(let xx=z.x+z.w-1;xx>=z.x;xx--)if((xx!==x||yy!==y)&&manh(xx,yy,x,y)>=2&&tiles[yy][xx]!=='#'&&tiles[yy][xx]!=='<'){spot=[xx,yy];break}if(!spot)spot=[x+1,y];tiles[spot[1]][spot[0]]='C';legend['C']={chest:{loot:h.reward,id:h.id}}}
    else{tiles[y][x]='C';legend['C']={chest:{loot:h.reward,id:h.id}}}}
  else{const r=rms[Math.floor(rms.length/2)];if(rr0()<.6&&tiles[r.cy][r.cx]==='.'){tiles[r.cy][r.cx]='c';legend['c']={chest:{small:1}}}}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(tiles[y][x]==='#'&&y+1<H&&tiles[y+1][x]!=='#'&&rr0()<.07){legend['*']={prop:{img:h.lamp||candlePillar,kind:'candle',lamp:'w',lh:28,solid:1}};tiles[y][x]='*'}
  for(let y=0;y<H;y++)rows.push(tiles[y].join(''));
  MAPS[id]={id,name:h.name+(h.floors>1?' · '+fl+'/'+h.floors:''),bio:h.bio,tier:h.tier,dark:1,key:38,rows,legend,spawns:{start:[a.cx,a.cy]},wisps:2,hole:h,fl,
    decor:h.decor||[]};
  return id}


// ================= the world: click anything. Some things are just stories, some can be used, and who you are changes what you can do =================
// act: n = button, h = heroes who get this option (none = everyone), r = 'safe' | 'risky', f = what happens
const outcome=(list)=>{let v=rnd(),i=0;for(;i<list.length-1;i++){v-=list[i][0];if(v<=0)break}return list[i][1]()};
const near1=(o)=>{const c=D8.map(([a,b])=>[o.tx+a,o.ty+b]).filter(([a,b])=>inb(a,b)&&!solid(a,b)&&!entAt(a,b));return c.length?pick(c):null};
const rise=(k,o,n=1)=>{let made=0;for(let i=0;i<n;i++){const s=near1(o);if(!s)break;const m=spawn(k,s[0],s[1],false);m.awake=true;m.nt=clock+40;m.temp=1;made++;burst(TX(s[0]),TY(s[1]),m.col,16,90,-20)}if(made){SFX.warn();shake(3);if(!combat)startCombat()}return made};
const goldO=(o,v)=>{dropGold(o.tx,Math.min(MH-2,o.ty+1),v);return'Gold!'};
const reveal=(r,what)=>{for(let y=P.y-r;y<=P.y+r;y++)for(let x=P.x-r;x<=P.x+r;x++)if(inb(x,y))seen[y][x]=1;SFX.perk(1);return what||'You can see the lay of the land.'};
const wakeAll=(o,r)=>{let n=0;for(const m of mons)if(!m.obj&&!m.awake&&cheb(m.x,m.y,o.tx,o.ty)<=r){m.awake=true;m.nt=clock+40;n++}if(n&&!combat)startCombat();return n};
const FL={
 blossom:{n:'Blossom Tree',d:'Pink petals fall on their own clock. Trees are not alive the way we are, so the Curse never caught them: they sway whether you move or not.',acts:[
  {n:'Shake the branches',r:'risky',f:o=>outcome([[.45,()=>{heal(6+floor*2);return'Ripe fruit falls. Delicious.'}],[.3,()=>goldO(o,rr(4,9)*floor)],[.25,()=>{rise('bat',o);return'Something was roosting up there!'}]])},
  {n:'Climb and scout',h:['ranger','rogue'],r:'safe',f:o=>reveal(11,'From the branches you map the grove.')},
  {n:'Gather petals',r:'safe',f:o=>{gainMat('petal',rr(1,2),TX(o.tx),TY(o.ty)-20);return'You fill a pocket with petals.'}}]},
 bush:{n:'Thicket',d:'Brambles and old leaves. Things hide in here.',acts:[
  {n:'Search it',r:'risky',f:o=>outcome([[.4,()=>goldO(o,rr(2,6)*floor)],[.3,()=>'Nothing but thorns.'],[.3,()=>{rise('rat',o);return'A rat bursts out!'}]])},
  {n:'Gather herbs',h:['firbolg'],r:'safe',f:o=>{heal(8+floor);return'The bush shares its healing herbs with you.'}}]},
 totem:{n:'Goblin Totem',d:'Carved by the goblins of Tumbledown, back before the Curse. The paint still looks wet.',acts:[
  {n:'Pray to it',r:'risky',f:o=>outcome([[.55,()=>{P.buffAtk++;return'Blessed: +1 attack until you next rest.'}],[.45,()=>{P.buffDef--;return'Cursed: -1 defense until you next rest.'}]])},
  {n:'Siphon its power',h:['tiefling'],r:'safe',f:o=>{for(const a of P.abs)a.cd=0;return'You drink the totem dry. All cooldowns reset.'}}]},
 lamp:{n:'Lantern',d:'It flickers in real time. The flame does not care whose turn it is.',acts:[
  {n:'Drink the flame',h:['tiefling'],r:'safe',f:o=>{heal(4);P.flameHand=3;return'Fire in your hand: your next 3 hits set enemies burning.'}}]},
 candle:{n:'Candle Pillar',d:'Wax drips upward here. Someone lights these, but nobody has ever seen who.',acts:[
  {n:'Drink the flame',h:['tiefling'],r:'safe',f:o=>{heal(4);P.flameHand=3;return'Fire in your hand: your next 3 hits set enemies burning.'}}]},
 torch:{n:'Skull Torch',d:'Cindermaw\'s lamps. The skulls watch you while you decide.',acts:[
  {n:'Drink the flame',h:['tiefling'],r:'safe',f:o=>{heal(4);P.flameHand=3;return'Fire in your hand: your next 3 hits set enemies burning.'}}]},
 shadowtree:{n:'Shadow Tree',d:'Its branches move when you do not. Look away and it is a little closer.',acts:[
  {n:'Speak with the tree',h:['firbolg'],r:'safe',f:o=>{P.sense=cur.id;return'The roots whisper where every monster nearby is hiding.'}},
  {n:'Climb and scout',h:['ranger'],r:'safe',f:o=>reveal(10,'From the branches you map the wood.')}]},
 shroomP:{n:'Rosecap Mushroom',d:'Huge, pink and humming faintly. Goblins say one bite fixes anything, or ends you.',acts:[
  {n:'Eat a cap',r:'risky',f:o=>outcome([[.4,()=>{heal(10+floor*2);return'Sweet! You feel restored.'}],[.25,()=>{P.poison=5;return'Bitter. You are poisoned.'}],[.2,()=>reveal(30,'Visions! You see far and wide.')],[.15,()=>{P.buffDodge+=.2;return'You feel light as a spore: +20% dodge until you next rest.'}]])},
  {n:'Commune',h:['firbolg'],r:'safe',f:o=>{heal(12+floor*2);return'The mushroom recognises a friend.'}}]},
 shroomT:{n:'Tidecap Mushroom',d:'Blue-green and cold to the touch. It smells like tomorrow.',acts:[
  {n:'Eat a cap',r:'risky',f:o=>outcome([[.4,()=>{for(const a of P.abs)a.cd=0;return'Time rushes: all cooldowns reset.'}],[.3,()=>{P.blind=5;return'Your vision swims. You see less for a while.'}],[.3,()=>{shareXP(8*floor);return'Strange wisdom: +'+8*floor+' XP.'}]])},
  {n:'Sip the dew',h:['gnome'],r:'safe',f:o=>{for(const a of P.abs)a.cd=0;return'Chronodew. All cooldowns reset.'}}]},
 minishroom:{n:'Little Mushrooms',d:'A ring of tiny caps. Some are tasty.',acts:[
  {n:'Pick and eat',r:'risky',f:o=>outcome([[.6,()=>{heal(4);return'Tasty.'}],[.4,()=>{P.poison=3;return'Not that one.'}]])},
  {n:'Forage carefully',h:['rogue','firbolg'],r:'safe',f:o=>{heal(5);gainMat('capcap',1,TX(o.tx),TY(o.ty)-20);return'You know which ones are good, and pocket one.'}},
  {n:'Pick capcaps',r:'safe',f:o=>{gainMat('capcap',rr(1,2),TX(o.tx),TY(o.ty)-20);return'Capcaps! Bramble will be pleased.'}}]},
 stall:{n:'Abandoned Stall',d:'A goblin trader\'s stall. The trader left mid-sentence when the Curse fell. Coins still go in the box.',shop:1,acts:[
  {n:'Pilfer',h:['rogue'],r:'risky',f:o=>outcome([[.6,()=>{inv.pot++;return'A free potion. Nobody saw.'}],[.4,()=>{rise('bandit',o);return'The trader\'s guard was watching!'}]])}]},
 bones:{n:'Bone Pile',d:'Old adventurers. Some of them are not finished yet.',acts:[
  {n:'Search the bones',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(3,8)*floor)],[.5,()=>{rise('skel',o);return'The bones pull themselves together!'}]])},
  {n:'Lay them to rest',h:['tiefling','gnome'],r:'safe',f:o=>{shareXP(5*floor);return'The dead thank you. +'+5*floor+' XP.'}}]},
 pine:{n:'Mist Pine',d:'It creaks in a wind you cannot feel. Snow slides off it even when nothing moves.',acts:[
  {n:'Climb and scout',h:['ranger'],r:'safe',f:o=>reveal(11,'From the treetop you map the Mistlands.')}]},
 icespike:{n:'Ice Spike',d:'Frozen mid-fall. Inside you can see a snowflake that is still slowly turning.',acts:[]},
 grave:{n:'Gravestone',d:'The name has worn away. Fresh flowers, though.',acts:[
  {n:'Dig it up',r:'risky',f:o=>outcome([[.35,()=>goldO(o,rr(8,14)*floor)],[.3,()=>{inv.pot++;return'A potion, buried with its owner.'}],[.35,()=>{rise('skel',o);return'The owner wants it back!'}]])},
  {n:'Speak with the dead',h:['tiefling'],r:'safe',f:o=>{for(const it of items)if(['chest','hole'].includes(it.k))seen[it.y][it.x]=1;SFX.perk(1);return'The dead whisper where the treasure lies.'}}]},
 stone:{n:'Standing Stone',d:'It hums on a note that is just below hearing. Everything near it feels a little out of place.',acts:[
  {n:'Touch it',r:'risky',f:o=>{for(let t=0;t<60;t++){const x=P.x+rr(-8,8),y=P.y+rr(-8,8);if(!inb(x,y))continue;if(!solid(x,y)&&!entAt(x,y)&&!hazard(x,y)){burst(wx(P),wy(P),'#c8a0ff',20,90);P.x=x;P.y=y;P.rx=x;P.ry=y;camX=TX(x);camY=TY(y);return'The world folds. You are somewhere else.'}}return'Nothing happens.'}},
  {n:'Attune',h:['gnome'],r:'safe',f:o=>{inv.stones=Math.min(inv.stoneMax+1,inv.stones+1);return'The stone lends you time: +1 Turn-Stone charge.'}}]},
 cage:{n:'Iron Cage',d:'A goblin is locked inside, frozen mid-shout by the Curse. Their eyes follow you.',acts:[
  {n:'Pick the lock',h:['rogue'],r:'safe',f:o=>freeGob(o)},
  {n:'Bash it open',r:'risky',f:o=>chance(.6)?freeGob(o):(wakeAll(o,9),'CLANG! Everything nearby heard that.')}]},
 skull:{n:'Giant Skull',d:'Whatever this was, it was bigger than Cindermaw. Something glitters in the eye socket.',acts:[
  {n:'Search the eye socket',r:'risky',f:o=>outcome([[.5,()=>{queuePerk('THE SKULL\'S EYE','A rare talent or better',1,P);return'Treasure!'}],[.5,()=>{rise('bat',o,3);return'A swarm of bats pours out!'}]])}]},
 stalag:{n:'Stalagmite',d:'Drip by drip, it grows. The drips keep falling even while you think.',acts:[
  {n:'Mine it',h:['dwarf'],r:'safe',f:o=>goldO(o,rr(3,6)*floor)}]},
 ore:{n:'Ore Boulder',d:'Veins of copper and something clock-blue that hums.',acts:[
  {n:'Mine it',h:['dwarf'],r:'safe',f:o=>{P.abs[0].cd=0;goldO(o,rr(7,12)*floor);return'Good ore! Gold, and your bombs are ready.'}},
  {n:'Chip off blue ore',r:'safe',f:o=>{gainMat('ore',rr(1,2),TX(o.tx),TY(o.ty)-20);return'A chunk of humming blue ore.'}},
  {n:'Chip at it for gold',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(2,5)*floor)],[.5,()=>{hurtP(2,null,{raw:1,src:'a stubborn rock'});return'Ow. Your hand.'}]])}]},
 pike:{n:'Skull Pike',d:'A warning, from someone who wanted you to turn back.',acts:[
  {n:'Take a trophy',h:['orc'],r:'safe',f:o=>{P.buffAtk++;wakeAll(o,5);return'+1 attack until you next rest. The noise woke the neighbours.'}}]},
 pillar:{n:'Broken Pillar',d:'Part of a hall that is no longer here.',acts:[]},
 bunk:{n:'Old Bunk',d:'A miner\'s bed. It still looks comfortable.',acts:[
  {n:'Take a nap',r:'risky',f:o=>{heal(Math.ceil(P.max*.3));wakeAll(o,12);spendLater=300;return'You sleep... and the cave gets three turns while you do.'}},
  {n:'Rest with one eye open',h:['fighter','dwarf'],r:'safe',f:o=>{heal(Math.ceil(P.max*.2));return'A soldier\'s rest.'}}]},
 rug:{n:'Dusty Rug',d:'There is a lump under it.',acts:[
  {n:'Lift it',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(6,12)*floor)],[.5,()=>{hurtP(4,null,{raw:1,src:'a hidden spike trap'});return'A spike trap!'}]])}]},
 deadtree:{n:'Burnt Tree',d:'Cindermaw\'s breath did this. The embers in the bark have been glowing for a hundred years.',acts:[]},
 arch:{n:'Horn Arch',d:'Dragon horns, set like a gate. The lair begins here.',acts:[]},
 fence:{n:'Rusted Fence',d:'Built to keep something in.',acts:[]},
 crates:{n:'Lair Crates',d:'Stolen goods, stamped with the mark of Tumbledown.',acts:[
  {n:'Smash them',r:'risky',f:o=>outcome([[.4,()=>goldO(o,rr(6,12)*floor)],[.3,()=>{inv.pot++;return'A potion!'}],[.3,()=>{rise('imp',o);return'An imp was napping inside!'}]])},
  {n:'Salvage parts',h:['dwarf'],r:'safe',f:o=>{for(const a of P.abs)a.cd=Math.max(0,a.cd-3);goldO(o,rr(4,8)*floor);return'Useful bits: cooldowns -3.'}}]},
 runedoor:{n:'Rune Door',d:'It does not open. The runes rearrange themselves when you are not reading them.',acts:[
  {n:'Read the runes',h:['gnome','tiefling'],r:'safe',f:o=>{shareXP(12*floor);return'You understand a little of the Curse. +'+12*floor+' XP.'}}]},
 ember:{n:'Ember Grass',d:'Grass that grew back as fire.',acts:[
  {n:'Breathe it in',h:['tiefling'],r:'safe',f:o=>{heal(3);return'Warm.'}}]},
 wisp:{n:'Wisp',d:'A will-o\'-wisp drifting in real time, untouched by the Curse of the Turn. Goblins say each one is a hero who refused to wait.',acts:[]}};
const TER_INFO={grass:['Tall Grass','★ Cover: +1 DEF to whoever stands in it. Burns.'],rubble:['Rubble','★ Cover: +1 DEF to whoever stands in it.'],ice:['Ice','Slippery! Anything that walks or is pushed onto it slides until it hits something.'],
 spikes:['Spike Trap','4 damage to anything that steps on it or is pushed onto it.'],lava:['Lava','6 damage and burning. Push enemies into it! Flying monsters ignore it.'],pod:['Spore Pod','Bursts when stepped on: poisons everything around it. Monsters avoid them.']};
let spendLater=0;
function freeGob(o){inv.pot++;goldO(o,rr(10,16)*floor);o.freed=1;SFX.chest();return'The goblin is free! "Thank you, Boss!" They hand you a potion and their savings.'}
function doAct(ref,k){if(!canAct())return;const o=ref.o,f=FL[o.kind],a=f.acts[k];if(!a||o.used)return;
  if(a.cond&&!a.cond(o))return say(a.no||'Not now.');if(cheb(P.x,P.y,o.tx,o.ty)>1){goNear(o);return}
  snap();if(!(f.renew||a.renew)){o.used=1;if(o.pid)ms(cur.id).used[o.pid]=1}SFX.click();const msg=a.f(o)||'';log(f.n+': '+msg,a.r==='safe'?'#9aff9a':'#ffd080');ftext(TX(o.tx),TY(o.ty)-10,a.n.toUpperCase(),'#ffe8b0',.75,1);
  hideInfo();const extra=spendLater;spendLater=0;spend(100+extra);renderAbil()}
function buy(ref,what){if(!canAct())return;const o=ref.o;if(cheb(P.x,P.y,o.tx,o.ty)>1){goNear(o);return}const c=what==='pot'?20+10*floor:30+10*floor;
  if(inv.gold<c)return say('Not enough gold ('+c+').');inv.gold-=c;dispGold=inv.gold;
  if(what==='pot'){inv.pot++}else{inv[pick(Object.keys(STRAT))]++;renderAbil()}SFX.buy();log('You drop '+c+' gold in the box.','#ffd23a');showInfo(ref,true)}
function goNear(o){const c=D8.map(([a,b])=>[o.tx+a,o.ty+b]).filter(([a,b])=>inb(a,b)&&!solid(a,b)&&!monAt(a,b));if(!c.length)return say('You cannot reach it.');c.sort((a,b)=>manh(a[0],a[1],P.x,P.y)-manh(b[0],b[1],P.x,P.y));if(c[0][0]===P.x&&c[0][1]===P.y){showInfo({t:'prop',o},true,innerWidth/2,innerHeight*.6);return}startTravel(c[0][0],c[0][1],o)}

// ================= conversations =================
// A conversation is a set of nodes: {t:text, who:speaker, do:fn, o:[[label, next|fn, cond?], ...], go:next}.
// next is a node id, a function (run it, it may return a node id), or null to end.
let dlgNode=null,dlgTxt='',dlgShown=0,dlgDone=false;
function talkTo(n){if(!canAct()&&!dlg)return;const d=n.def;if(d.stone&&d.stone()&&!d.talkStone){showLine(d.stoneTxt||d.name+' has gone Still. Stone creeps over them, caught in the middle of a turn they never finished.');return}
  if(!(d.stone&&d.stone()))turnTo(n,P.x-n.x,P.y-n.y);turnTo(P,n.x-P.x,n.y-P.y);openDlg(d,n)}
function openDlg(def,obj,after){if($('perks').classList.contains('on')&&perkCur){$('perks').classList.remove('on');modal=false;perkQ.unshift(perkCur);perkCur=null}const conv=def.talk?def.talk(obj):{start:'a',a:{t:'...'}};dlg={def,obj,conv,after};SFX.info();hideInfo();targeting=null;travel=null;showNode(conv.start||'a')}
function showNode(id){if(!dlg)return;if(id==null){closeDlg();return}const node=typeof id==='object'?id:dlg.conv[id];if(!node){closeDlg();return}
  if(node.do){const r=node.do();if(typeof r==='string'&&r!==id){showNode(r);return}}
  dlgNode=node;const sp=dlgWho();
  $('dlgN').textContent=typeof sp.name==='function'?sp.name():sp.name;dlgTxt=fill(typeof node.t==='function'?node.t():node.t||'');dlgShown=0;dlgDone=false;$('dlgT').innerHTML='';
  dlgPort();$('dlg').classList.add('on');document.body.classList.add('talking');$('dlgO').innerHTML='';hud()}
function dlgWho(){const who=dlgNode.who||dlg.def.id;return SPEAK[who]||npcSpeak(who)||{name:dlg.def.name,img:()=>dlg.def.spr()}}
function dlgPort(){const sp=dlgWho();drawPortrait($('dlgP'),typeof sp.img==='function'?sp.img():sp.img,sp.tint)}
function fill(t){return t.replace(/\{name\}/g,party[0]?party[0].name:'Traveller').replace(/\{cls\}/g,party[0]?hdOf(party[0]).cls:'')}
function dlgOpts(){$('dlgP').classList.remove('speak');const node=dlgNode;if(!node)return;let opts=(node.o||[]).filter(o=>!o[2]||o[2]());if(!opts.length)opts=[[node.go!=null?'Continue':'Goodbye',node.go!=null?node.go:null]];
  $('dlgO').innerHTML=opts.map((o,i)=>'<button class="dopt" data-i="'+i+'"><span class="k">'+(i+1)+'</span>'+fill(typeof o[0]==='function'?o[0]():o[0])+'</button>').join('');
  $('dlgO').querySelectorAll('.dopt').forEach(b=>b.onclick=e=>{e.stopPropagation();choose(+b.dataset.i)});dlgDone=true;dlg.opts=opts;navFresh()}
function choose(i){if(!dlg)return;if(!dlgDone){finishType();return}const o=dlg.opts&&dlg.opts[i];if(!o)return;SFX.click();const nx=o[1];
  if(typeof nx==='function'){const r=nx();if(!dlg)return;if(r===undefined||r===null){closeDlg();return}showNode(r);return}showNode(nx)}
function finishType(){dlgShown=dlgTxt.length;$('dlgT').innerHTML=fmt(dlgTxt);dlgOpts()}
function fmt(t){return esc(t).replace(/\*(.+?)\*/g,'<b>$1</b>').replace(/\n/g,'<br>')}
function closeDlg(){if(!dlg)return;const after=dlg.after;dlg=null;dlgNode=null;$('dlg').classList.remove('on');document.body.classList.remove('talking');questTick();hud();if(after)after();if(perkQ.length&&!dlg&&!modal)later(.35,nextPerk)}
function typeTick(dt){if(!dlg||dlgDone)return;$('dlgP').classList.add('speak');dlgShown=Math.min(dlgTxt.length,dlgShown+dt*90);$('dlgT').innerHTML=fmt(dlgTxt.slice(0,Math.floor(dlgShown)));if(dlgShown>=dlgTxt.length)dlgOpts();else if(Math.floor(dlgShown)%3===0)tone(600+fr()*200,.012,'square',.012)}
// a line from the narrator, from Tock, or a yes/no question
function showLine(t,after){const def={id:'narr',name:'',talk:()=>({start:'a',a:{who:'narr',t}})};openDlg(def,null,after)}
function tockSay(t,after){if(dlg){(pendingTock=pendingTock||[]).push([t,after]);return}const def={id:'tock',name:'Tock',talk:()=>({start:'a',a:{who:'tock',t}})};openDlg(def,null,after)}
let pendingTock=null;
function ask(title,t,opts){const def={id:'narr',name:title,talk:()=>({start:'a',a:{who:'narr',t,o:opts.map(o=>[o[0],()=>{if(o[1])o[1]();return null}])}})};openDlg(def,null);$('dlgN').textContent=title}
// who is speaking: portrait sprites for the special voices
const SPEAK={
 narr:{name:'',img:()=>SCROLL},
 tock:{name:'Tock',img:()=>TOCKP,tint:'#9cf'},
 you:{name:()=>party[0].name,img:()=>hsprOf(party[0])}};
function drawPortrait(c,img,tint){const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.fillStyle='#120c08';g.fillRect(0,0,c.width,c.height);if(tint){g.fillStyle=tint;g.globalAlpha=.18;g.fillRect(0,0,c.width,c.height);g.globalAlpha=1}
  if(!img)return;img=Array.isArray(img)?img[0]:img;if(img.port)img=img.port;g.imageSmoothingEnabled=false;const s=Math.max(1,Math.floor(Math.min((c.width-8)/img.width,(c.height-8)/img.height)));g.drawImage(img,(c.width-img.width*s)/2|0,(c.height-img.height*s)/2|0,img.width*s,img.height*s)}

// ================= shops, the workbench, beds =================
function shopNode(back,list,greet){return{t:()=>(greet||'Take a look.')+' *You have '+inv.gold+' gold.*',o:[...list.map(([k,price])=>[()=>shopLabel(k,price),()=>{buyThing(k,price);return'shop'},()=>!(GEAR[k]&&ownsGear(k))]),['That is all',back]]}}
function shopLabel(k,p){const name=GEAR[k]?GEAR[k].ic+' '+GEAR[k].n+' ('+GEAR[k].d.replace(/\.$/,'')+')':k==='pot'?'⚱ Potion':STRAT[k]?STRAT[k].i+' '+STRAT[k].n:MAT[k]?MAT[k][0]:k;return name+' · '+p+' gold'+(inv.gold<p?' (you have '+inv.gold+')':'')}
function ownsGear(k){return inv.gear.includes(k)||party.some(h=>Object.values(h.gear).includes(k))||inv.bench.some(h=>Object.values(h.gear).includes(k))}
function buyThing(k,p){if(inv.gold<p){SFX.deny();log('Not enough gold.','#ff8a7a');return}inv.gold-=p;dispGold=inv.gold;SFX.buy();
  if(GEAR[k]){inv.gear.push(k);log('Bought '+GEAR[k].n+'. Equip it from the party screen (I).','#9cf')}else if(k==='pot')inv.pot++;else if(STRAT[k])inv[k]++;else if(MAT[k])inv.mat[k]=(inv.mat[k]||0)+1;hud()}
function craftNode(back){return{t:'Pip\'s workbench. Tools hang in neat rows, except the ones that are on fire.',o:[...RECIPES.map(r=>[()=>r.n+' ← '+Object.entries(r.need).map(([k,n])=>n+' '+MAT[k][0]+' ('+(inv.mat[k]||0)+')').join(', ')+(canCraft(r)?'':' ✗'),()=>{craft(r);return'craft'}]),['Done',back]]}}
const canCraft=r=>Object.entries(r.need).every(([k,n])=>(inv.mat[k]||0)>=n);
function craft(r){if(!canCraft(r)){SFX.deny();log('Not enough materials.','#ff8a7a');return}for(const[k,n]of Object.entries(r.need))inv.mat[k]-=n;inv[r.out[0]]=(inv[r.out[0]]||0)+r.out[1];SFX.grow();log('Crafted: '+r.n+'.','#9aff9a');stats.crafted++;questTick();hud()}
// sleeping: the hour moves on, wounds close, the Turn-Stone drinks your rest and fills again. The world restocks its monsters.
function sleep(why){if(combat){showLine('You cannot sleep with enemies this close.');return}
  fadeT=1;fadeFn=()=>{const m=minuteOf()%1440,add=((24*60+6*60)-m)%(24*60)||24*60;clock+=add*100;nextTick=Math.ceil(clock/100)*100+100;
    for(const h of [...party,...inv.bench]){h.down=false;h.hp=h.max;h.burn=h.poison=h.blind=0;h.buffAtk=h.buffDef=0;h.buffDodge=0;h.rage=h.bear=h.temp=0;for(const a of h.abs)a.cd=0;if(h.hid==='orc')h.relent=1}
    inv.stones=inv.stoneMax;for(const k in mstates){const st=mstates[k];if(!st)continue;for(const d in st.dead)if(st.dead[d]!==2)delete st.dead[d];for(const u in st.used)if(u[0]!=='!')delete st.used[u]}
    stats.nights++;const here=cur.id,at=[leader().x,leader().y];loadMap(here,at);autoSave();
    later(.5,()=>bigText('DAY '+dayNum(),'#ffd23a','You wake rested. The Turn-Stone glows again ('+inv.stones+').'));if(cur.onWake)later(1,cur.onWake);questTick()};SFX.level()}
const bedFL={n:'Bed',d:'A real bed. The Turn-Stone in your pocket hums when you look at it: it wants you to sleep.',acts:[{n:'Sleep until morning',r:'safe',f:o=>{later(.1,()=>sleep());return'You lie down...'}}],renew:1};

// ================= the notice board: bounties on champions =================
const BOUNTY=[{id:'b_road',map:'road',n:'Champion on the Petal Road',t:'A Champion bandit has been robbing carts on the Petal Road.',gold:40},
 {id:'b_grove',map:'grove',n:'Champion in Petalfall Grove',t:'Something big prowls the Grove at dusk. Pilgrims are scared to go.',gold:50},
 {id:'b_cap',map:'capwood',n:'Champion of the Capwood',t:'A Champion beast has made the Capwood its own.',gold:60}];
function boardNode(){const open=BOUNTY.filter(b=>!flags[b.id+'_paid']);return{t:open.length?'Notices flap in a wind that keeps no turns. Most are about lost goats. Three are bounties:':'The board is full of thank-you notes. Somebody has drawn you, badly, with a crown.',
  o:[...open.map(b=>[()=>b.n+' · '+b.gold+' gold'+((flags['champ_'+b.map]||0)>0?' ✔ (claim)':''),()=>{if((flags['champ_'+b.map]||0)>0){flags[b.id+'_paid']=1;inv.gold+=b.gold;SFX.buy();log('Bounty claimed: +'+b.gold+' gold.','#ffd23a');return'b'}return{t:b.t+' Look for the golden glow. Beat it, then come back.',go:'b'}}]),['Walk away',null]]}}

// generated by tools/maps.py: the handmade maps as glyph rows
const ROWS={
"town": [
"TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
"TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
"TT,,T,,.T..TTT.T,...........TT.T..T.,.T..,.TTT",
"TT,.,,,,..,,,..,,...........,,,.,,,,,,.,,..,TT",
"TTT,,,....,,,,,,............,,,...,,.,,,,,..TT",
"TTT,,.,,.,,,.,,,,............,,,,,,,.,.,,,,,TT",
"TT,,,,,,,,,,,,,.............,K.,,,,,.,,,.,,.TT",
"TTT,.,,,.,.,,.,k,.....=.....,,.,.,,,,,,.,..TTT",
"TTT,,.,.,.,,.,,.......=..........,,..,,,,.,,TT",
"TT,,.,,,.,,,.,..l.....=.....l...,,....,,.,,TTT",
"TT,,...,.....,,.......=..N.....,,,.....xx,,TTT",
"T=,,,,,.,....,,....W..=........,,.....w,x,.T=T",
"A=,,,,,,,....,,.......=........,,,,=,.,,,,,,=E",
"A============================================E",
"A=T,,,,..,=l,,,.......=........,,.,.l,,,,,.T=E",
"T=T,,,,,..=,,.,......l=.....l..,.,.,...,,,,,=T",
"TT,.,,,,..=,,.,.,,,,.,=,.,,.,,....,,,,,,,,,,TT",
"TTT,,..,,,=,,,,.,,,S,,=,S,.S......,,,..,,,.,TT",
"TT,.,,....=..,,,,,,.,,=.,,,,.,....,,,,,,,.,,TT",
"TTT,,.....=.,,..,,,..,=,,,,,,,,=,.c..,,,,,,TTT",
"TTT,,,....=,,,..,,,.,,=,,.,.,,,=.,,,..,,.,,TTT",
"TT,,,,,=,,=,,.,,,.,..,==========,,,.,,,,.,,,TT",
"TT.,,.,====,.,.....,,,=,.,,,,,,,.,,,,....,,.TT",
"TT,,,,,...,,,,.....,.,=,,.,,.,...,,,,....,,,TT",
"TT.,,..,.r,..,....,,.,=,.,,,,,....,,,....,,,TT",
"TT,.r.~~~~~,.,,,,,,,,,=,,,.,.fffffff..,,,,.,TT",
"TT.r~~~~~~~~~,,=,.,.,,=,,,,,,fFFFFFf,,,.,.,TTT",
"TT.,~~~y~~~~r.,========,,,,.,fFFFFFf.hh,,,,,TT",
"TT.,~~~~~y~~~,...,,.,.=,.,.,,fFFFFFf,h,,,,,TTT",
"TTTT,r~~~~~rTTTT,,T,TT=g,TTT,fFFFFFfTTT,T,T,TT",
"TTTTTTTTTTTTTTTTTTTT=====TTTTfff,fffTTTTTTTTTT",
"TTTTTTTTTTTTTTTTTTTTTRRRTTTTTTTTTTTTTTTTTTTTTT"
],
"road": [
"TTTTTTTTTTTTTTTTTTTTTNNNNTTTTTTTTTTTTTTTTTTTTTTTTT",
"TTTTTTTTTTTTTTTTTTTTTT==TTTTTTTTTTTTTTTTTTTTTTTTTT",
"TTTTT,..TTT.,,T,TTTT.T=,TT,,TT.,TT,,,TTTT.T,T.,,TT",
"TTT.T,T,T,,,,T.,TTTTT,=,,TTT,TTT,,.,T,TTT,,T.,T,TT",
"TT,T,.,,,.,,,,,,.,,,,,=,.,,,T,,.,,,,,,,,,,.~~~~~~~",
"TT,.,,..,,,,,,,.,..,,.=,,,,,,,,.,,.,,,,,,,~~~~,~T~",
"TT,........,,,,.,.,.,,=.,,,,,,,.,,,,,,,,,~~~~~,,T~",
"TT,.......,.,,,,,,.,,,=,.,,.,..,,,,,.,.,~~~~~~T.T~",
"TTT..6....,,,,,.,,,.,,=.,,.,,,,.~~~~~~~~~~~~~,T,TT",
"TTT....s...,.,,,..,.,,=,,,,,,,,~~~,~~~~~,~...Z..TT",
"TT,.c.......,.,,,,..,.=,T,,~~~~~~~.~~~.,,....Z..TQ",
"TT,.......,..,.,,,,,,==,,,~~~~,~~.,~~,,,,,..3Z..TQ",
"TT,,,,,.,,,,..,,,.,.==,,,~~~~,..,,,~~,,,===5=X===Q",
"TTT,,,,.,,.,,...,,,=b~~~~~~,,,,,,,,~~,.==,..4Z..TQ",
"TTTT,.,,..,,.,..,,=b~~~~~~~~~~=bb==b====,,...Z..TQ",
"TTT,.,p,,..,,,...gb~~~~,~~~~~b=~,,,,,,.,,,...Z..TT",
"TTT,..,,,,,,,,.~.=b========bb=b........,,,.,,,TTTT",
"TT,T.,,,T,.,,,~~b~~,,,,.,,,,,,,........,.,..,.,TTT",
"TTTT,.,,,,,,.~~~=~~,,,.,,,,,.,,........,,,,,,,T,TT",
"TT,,,,,,~~~~~~~~b~..,,,,,,T,,.....M....,,.,.,,,TTT",
"TT,T,,,~~,~,~,~~=,,,,,,..,,,.,,........,,,,,,,.,TT",
"TTT,,.~~,,1..,~~b~2,,,,.,,,.,,,....H...,,.,,,.,,TT",
"T~~~~~~,,.......=...,,,,.,,,,,..........,,,,,,T,TT",
"~~~~~,,,,......==s.....,,,,,.,,........,,,.,.,T,TT",
"~TTT,.,,,.....=C.....,,,,rp,,,,,,,.,,.,,,,,,,,T,TT",
"TT.,,,,,,....s=.....,,T,,.,o,,,.,,.,,,,.,,..,.TTTT",
"TTTT.,,,,...==......,,,,,p,,,,,.,,.,,,,,,,,,,.T,TT",
"TTT.,,.,....=........,,,,,,,,,,,,,,,,,7,,,,,,,,,TT",
"TT,,,,,,,...........,,,,,,,,,.,....,,,,,,8,T,T,,TT",
"TTTT,,,,,,,,=,,,..,,,.,,,,,,.,..,,,.,T,,,,,,,,,TTT",
"TTTT.TT,T.T.=gTTTT,T..TT.T,,T,pT,,T,,,,,9,,,,TT.TT",
"TTT,.TT.,,T,=,,,,T,,,T,T,,,TTT,TTTTT,,,,,,,,,.,,TT",
"TTTTTTTTTTTT=TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
"TTTTTTTTTT.....TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
],
"grove": [
"TTTTCCTTTTTCTTTCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
"TCCTTTTTTTTTTTTTCTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
"TT,,CC.,,,,TT,TC.T,TT,,,TTT.,,,TTWWW,vTW,T.,TT",
"TTC,,.........,,,.T.6,,TA,,,.,.,W,,,,.,,,,,TTT",
"CC,CC,,..........,T,,.A,,TTA.,,,,,,~~~~~.,,,WT",
"TT,,,C,.......,,C.,.,,T,.,,.,,,W,~~~~~~y~r,,TT",
"TTT,C,.........,........B.B..,,,~~~y~~~~~~~WTT",
"CTT,,......................,.A..~~~~~~~~~~~.TT",
"TC,,...l..Y..l.............,,,..r~~y~J~~y~~,WT",
"CTT,......=.....w.....z...5,,.,T,~~~~J~q~r,TTT",
"TT.T......=.................A,W,,r~~~J~~,,W,TT",
"TTTCC...l.=.l...T..........,..,,~~.,,=,,.W,,TT",
"TTT,CT....=....,CT.=.,,,,,,,T,,,~~,,.=h...,,TT",
"TTTT,C,v.l=l..,,,,,=,,,,.,,,,T,,~~,,,=,,,1,,TT",
"TTT.,,.,.,================.,,,,,~~.,.=..,.,TTT",
"TT,.,,,TT,=,,,,,,,p.,,,,,=======NN=====.,.,,TE",
"TT,,,,,,.,=,.,.,,,,,.......,,,,,,~~,,,=======E",
"TTv,,,j,,,=,,.,,,,,,.......,.,,.,~~,,,,=.,,TTE",
"TT,.,,,,.,=,.,,,,,.,...H...,,,,,.,~~,.,=,,,.VV",
"TT,j,,,.j,=,,GGGGGGGGc.D.cGGGGGGGG~~,,.=,,2,VV",
"TTT,.4,.,,=,,G..................SG~~,3,=,,,,VV",
"TTT,.,,T,,=,,GS........P.........G,~~,==....VV",
"TTTj,,,.,.=,,G...n...........m...g,~~,=,....VV",
"TT,,,,,j,,=,pG...................g,~~,=.....VV",
"TT.,,,,,,,=,.k.........I.........G.~~.=,....VV",
"TTT,..,,T,=,,k...................G,~,,=,,,,VVV",
"TT.,,$.T,.=,vG..................SG~~,,=,,,,VVV",
"TTT.,,..,,=,.G....n.........n....g~~..=,...VVV",
"TTT,t,u,,,=,,G..P.............P..G~~,,=....VVV",
"TTT...f.,,=,,G...................G,~~.=..O..VV",
"TT.b,..,.,=.,GS...............pU.G,~~==.....VV",
"TT,,,,,e,,=.,ggkggkgg%.M.%gkggkggk.~~=.,...VVV",
"TTT,..,,,.=...T.,T.,,,.=,,,..X.,,,,~~=,,,.,VVV",
"TT,,,,,,,,==..,,,X,,s.,=..s...,,,.~~,=,.V,VVVV",
"TT.T,TTT,,.=======================NN==.V,.,VVV",
"TTTTT,,,T,.,,,,.,,,,.,,,,,,,,,,,.,~~,,,VV,V,VV",
"TTT,v,T,,,...,,,,,F..,.,,...,F,,,,~~..,,V,vVVV",
"TTTT,TTTT.,,.,X,,,,,,,,.,,,,,,.X.,~.,,,,,,.,VV",
"TT,,.TT,T,,,,,,,,.,,.,,..,,,,,,,,~~.,.V,V.,.VV",
"TTT,TT.,,,,.T,T.,.vT,,,T,,TT,T,T,~~,,VV,,VVvVV",
"TT.,,TT,,TTT,,,,,,,TT.T,,T,vTXT,,~~,V,,,V.VVVV",
"TTTTTT,T.,TT.,,TXTT.XX,TTTTXT..,.~~V,VV,V,VVVV",
"TTTTTTTTTTTTTXXTTTXTXXTTXTTTTXXWTW~~VVVVVVVVVV",
"TTTTTTTTTTTTXXTTXXTTTXXTTXXTTXXWTW~~VVVVVVVVVV"
],
"capwood": [
"TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
"TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
"TTTT,TT,,.,.TTTT.,.TT.T,,,,T,,,,,TTTT,TT.T.,TT",
"TTTTT,,,.T,TT,T,TT..............T,.,..T,,,,TTT",
"TTq,.,.,,,T,,,,,,..l........l.,,..,.,,,..,,TTT",
"TTT,..,.,,,,,,,,.,.....Y......,,,.,.,,,,.,TTTT",
"TT.T.,.,,..,,,,,,.............,.,,,,,,..,.,TTT",
"TTT.,.,,,,,,,,..,.............,,,..,...,.,T.TT",
"TT,,,,.,m,,,1,...,............,.,,,,,,,,,,TTTT",
"TT.T,,,,,,..,,,.,..l........l.,,.,,,,,3,,,,TTT",
"TTT...,T,,.,,,1.,...............,,,,.,,.,,,,TT",
"TTTT,,,,,1,..,,,,,,,.,=,.,,.,,.,.,,,.,,.3.,,TT",
"TT,T,m,,..,,,,.,,,,,,==,.,,,,,,,,..,3,,,,,,.TT",
"TT..,,,..,,.,,,,...,==,,,,,,...,,,,,,,,,,..TTT",
"TTTT....,,.,,,,,,.,==,,,,,.,,,.,,,.,,,.,.,,TTT",
"WTT,,.,.,.,,,.,,.,==,..,,,..,,2,,.,,,,.,,,TTTT",
"W==================.,,,,,.,,.,,,..,,.,,.,,mTTT",
"WTT,,,.,,,,,,.,.==,,.,,,,,,,.,T,.2,,,.,,,,,,TT",
"TTTT,,,,.,.,,,,,,==,,,,,,.,,,,,,,,.,,..,,,TTTT",
"TTT,.....,,,,,m,,,==,,...,,,.,,.,,..,,,,.,..TT",
"TT,,,,,,,,4,,,,,.,.==.,,,,..,,,..,.,.,.,,.,TTT",
"TTm,.,.,..,,,..,.,.,==.,.,,,.,,..........,,TTT",
"TT,,,.,,,.,,,,,..,,.,==,,,T,.,.......Z.o..TTTT",
"TT,,.,,,,~.,,,,,,,,...==.,,,,,..o..........,TT",
"TT,.,,,~~~~~,,....,,,,,=,,,..,.............TTT",
"TTT.,,~~~~~~~,.,,,,.,,,=,.,,,....Z......Z...TT",
"TTT.,~~~y~~~~~.,.,..,,,=.,,.,,.o.....H.....TTT",
"TT,,.,~~~~~~~,,,,1,..,,=,.,.,............o.TTT",
"TT.,,,,~~~~~.,,,,,,.,,,=,..,2,....o.......,TTT",
"TTTT..,.,~,,,,,.,,...,.=,.,,,..,...Z......T,TT",
"TT.,TT,,,T,TTTTTT,,..T,=.T,T,,T,,,T,o,.T...,TT",
"TT,....TTTTT,,TT,TTT,RRRRR,TTTTT,,TTT,,.TT,TTT",
"TTTTTTTTTTTTTTTTTTTTT=====TTTTTTTTTTTTTTTTTTTT",
"TTTTTTTTTTTTTTTTTTTTTSSSSSTTTTTTTTTTTTTTTTTTTT"
],
"keep": [
"############################################",
"############################################",
"############################################",
"############################################",
"######................................######",
"######...C........t...K...t.......C...######",
"######......n...................n.....######",
"######................................######",
"######...........n.........n..........######",
"######..............B...B.............######",
"######........B...............B.......######",
"######................................######",
"######................................######",
"#####################...####################",
"#####################GGG####################",
"#...,..,.........,,....,......,............#",
"#......,........t...........t..,......,....#",
"#....t,...............2.......,.,.,...t....#",
"#.........1....,.....,......,..,,1,,...,..##",
"#..................,.,.,............,......#",
"#...........B,.......,1,.......B.,.........#",
"#.,.,.,...,....................,..,...,...##",
"##.,....2....,...............,..,...2.....,#",
"#...,....,.....,........,.......,.,......,.#",
"#..............1..,.B.,.B,..1,.............#",
"##.,..##.###...................,.##.###..,##",
"#,....#....#.....,..........,.,..#....#,..##",
"#,....#..J.#...,..,,.,...........#.x..#....#",
"##....#....#.......1...,,,1......#x.c.#,...#",
"#.....#....#......,,...,....,.,..#....#....#",
"#......#####.....B....,......,B..######.,..#",
"W.........,.....,.,.....,...,,...........,.#",
"W..................,..,,....,....,.,..,,.,.#",
"W.......,.......,.................,,..,..,.#",
"####################.....###################",
"####################NNNNN###################"
],
"hall": [
"################",
"################",
"#..b...TT...b..#",
"#..............#",
"#.h..........h.#",
"#..t.t....t.t..#",
"#..............#",
"#..t.t....t.t..#",
"#..............#",
"#l............l#",
"#......dd......#",
"#######..#######"
],
"inn": [
"##################",
"##################",
"#.e.e.e.....s.s.h#",
"#...............l#",
"#................#",
"#..t...t...t.....#",
"#.......c........#",
"#..t...t...t.....#",
"#l...............#",
"#....x......x..l.#",
"#........dd......#",
"########....######"
]
};

// ================= the places of Chapter One =================
// rows come from tools/maps.py (src/70_rows.js). Each map's legend says what its letters mean.
const pr=(img,kind,o)=>({prop:Object.assign({img,kind,solid:1},o||{})});
const fl=(img,kind,o)=>({prop:Object.assign({img,kind,flat:1},o||{})});
const mon=(k,o)=>Object.assign({mon:k},o||{});
const exitTo=(to,at,o)=>({exit:Object.assign({to,at},o||{}),path:1});
const LAMP=(img,o)=>pr(img,'lamp',Object.assign({lamp:'w',lh:20,r:4},o||{}));
const FARM=S.farm[2],HAY=S.pile,SIGN=S.sign,TOWER=S.tower;
const ROTCAP=stoneOf(bigShroom('#d86a9a','#a84a78','#f8b8d0',26)),ROSECAP_BIG=bigShroom('#d86a9a','#a84a78','#f8b8d0',30);

const MAPS={
// ---------------- Tumbledown: the hub ----------------
town:{id:'town',name:'Tumbledown',sub:'A goblin town, stuck at the Hour',bio:'village',tier:1,key:0,rows:ROWS.town,
 legend:{A:exitTo('grove','east'),E:exitTo('capwood','west'),R:exitTo('road','north'),
  W:pr(()=>flags.portal?portal:WELL,'well',{big:1}),N:pr(BOARD,'board'),K:pr(TOWER,'clocktower',{big:1}),l:LAMP(S.lantern),w:pr(BENCHW,'bench'),c:pr(S.cauldron,'cauldron',{anim:1,lamp:'f',lh:10,r:2}),
  k:pr(S.totem,'totem'),S:pr(stall,'stall'),r:fl(REEDS,'reeds'),y:fl(LILY,'lily'),F:fl(FARM,'farm'),h:pr(HAY,'hay'),g:pr(SIGN,'sign'),m:fl(miniShrooms,'minishroom')},
 bld:[{s:'hall',m3:'hall',x:22,y:6,w:7,dep:4,lit:1,n:'The King\'s Hall',door:{to:'hall',at:'start'}},
  {s:'long',m3:'long',x:10,y:12,w:6,dep:3,lit:1,n:'The Sleeping Turn (inn)',door:{to:'inn',at:'start'}},
  {s:S.smelter,m3:'smelter',x:35,y:11,w:4,dep:3,n:'Pip\'s Workshop',door:{say:'Pip\'s workshop. It smells of burnt sugar and lightning. Pip is usually out front, swearing at something.'}},
  {s:'cottage',m3:'cottage',x:31,y:18,w:4,dep:3,n:'Bramble\'s Kitchen',door:{say:'A sign on the door: COOK IS OUTSIDE. STEW IS NOT READY. DO NOT ASK ABOUT THE STEW.'}},
  {s:'thatch',m3:'thatch',x:7,y:20,w:4,dep:3,n:'The Mudfoot House',door:{say:'Locked. Through the window you see a family of goblins at dinner, every one of them grey and Still, forks halfway to their mouths.'}},
  {s:'cottage',m3:'cottage',x:15,y:25,w:4,dep:3,n:'Pebble\'s House',door:{say:'"MUM SAYS NO HEROES INDOORS," says a note pinned at goblin height.'}},
  {s:'tentg',m3:'tentg',x:38,y:24,w:3,dep:3,n:'Fennel\'s Tent',door:{say:'Fennel\'s tent. Crates of things from far away, all labelled FRAGILE in five languages.'}}],
 spawns:{start:[22,16],south:[22,29],west:[2,13],east:[43,13],hall:[22,7],inn:[10,13]},
 decor:[],wisps:5,
 firstVisit(){later(1.2,()=>tockSay('Tumbledown! Goblins built it. Goblins are very good at building things that lean. Look at the plaza: everyone is standing so still... no. Some of them ARE still. Grey. Oh no.'))},
 onLoad(){if(flags.feast_done&&!flags.portal_seen){}}},

// ---------------- The Petal Road: where the story starts ----------------
road:{id:'road',name:'The Petal Road',sub:'South of Tumbledown',bio:'blossom',tier:1,key:1,rows:ROWS.road,
 legend:{N:exitTo('town','south'),Q:exitTo('keep','west'),M:pr(MILLB,'mill',{big:1}),H:{hole:{to:'cellar'}},C:pr(CART,'cart'),s:{item:{k:'mat',m:'scrap'}},
  '1':{},'2':{},'3':mon('snag',{unique:1,pack:'toll'}),'4':mon('bandit',{unique:1,pack:'toll'}),'5':mon('slinger',{unique:1,pack:'toll'}),
  '6':mon('bandit',{elite:1,unique:1}),'7':mon('wolf',{pack:'rw'}),'8':mon('wolf',{pack:'rw'}),'9':mon('wolf',{pack:'rw'}),
  c:{chest:{small:1}},p:{item:{k:'mat',m:'petal'}},o:{},r:fl(REEDS,'reeds'),g:pr(SIGN,'sign'),v:pr(paleBush,'bush'),
  Z:pr(BARRI,'barricade'),X:pr(GATE[0],'tollgate')},
 spawns:{start:[12,30],north:[22,2],east:[47,12]},wisps:4,
 sync(){const g=props.find(p=>p.kind==='tollgate');if(g&&flags.snag_down){g.img=GATE[1];map[g.ty][g.tx]=0}},
 onLoad(){this.sync()},
 firstVisit(){prologue()}
},

// ---------------- Petalfall Grove (what stands in it is in 90l_grove.js) ----------------
grove:{id:'grove',name:'Petalfall Grove',sub:'West of Tumbledown',bio:'blossom',tier:2,key:2,rows:ROWS.grove,legend:{},spawns:{start:[43,16],east:[43,16]},wisps:6},

// ---------------- The Capwood ----------------
capwood:{id:'capwood',name:'The Capwood',sub:'East of Tumbledown',bio:'shroom',tier:3,key:3,dim:.42,rows:ROWS.capwood,
 legend:{W:exitTo('town','east'),S:exitTo('keep','north'),R:pr(THORN[0],'roots'),Y:fl(FRING,'ring'),l:LAMP(blueLamp,{lamp:'p',r:4}),H:{hole:{to:'rot'}},
  Z:pr(ROTCAP,'rotcap'),m:fl(miniShrooms,'minishroom'),q:pr(ROSECAP_BIG,'shroomP'),y:fl(LILY,'lily'),
  '1':mon('slime'),'2':mon('spore'),'3':mon('bat',{pack:'cb'}),'4':mon('spore',{elite:1,unique:1})},
 spawns:{start:[2,16],east:[2,16],south:[23,30]},wisps:7,
 sync(){if(flags.rot_done){props=props.filter(p=>{if(p.kind==='roots'){map[p.ty][p.tx]=0;return false}return true})}},
 onLoad(){this.sync()},
 firstVisit(){later(1,()=>tockSay('The Capwood. Mushrooms grow so big here they make their own night. See the grey patch to the south-east? That\'s the rot. It is the Stillness, eating the forest.'))}},

// ---------------- Knuckle's Keep ----------------
keep:{id:'keep',name:'Knuckle\'s Keep',sub:'Stronghold of the Mudgrin bandits',bio:'fort',tier:4,key:4,rows:ROWS.keep,
 legend:{W:exitTo('road','east'),N:exitTo('capwood','south'),K:mon('baron',{unique:1}),t:pr(brazier,'torch',{anim:1,lamp:'f',lh:16,r:3}),n:mon('knight'),
  C:{chest:{}},c:{chest:{loot:'armory'}},J:{},'1':mon('bandit'),'2':mon('slinger'),G:pr(GATE[0],'tollinggate')},
 spawns:{start:[2,32],west:[2,32],north:[22,33]},wisps:2,
 sync(){const open=gateOpen();for(const p of props)if(p.kind==='tollinggate'){p.img=GATE[open?1:0];map[p.ty][p.tx]=open?0:5}},
 onLoad(){this.sync();flags.keep_seen=1},
 onTick(){tollingTick();baronTick()},
 firstVisit(){later(1,()=>tockSay('Knuckle\'s Keep. Listen... a bell. That inner gate opens on the toll and slams shut again. Count the bells. Two turns open, two turns shut.'))}},

// ---------------- inside ----------------
hall:{id:'hall',name:'The King\'s Hall',sub:'',bio:'inside',indoor:1,tier:1,key:5,rows:ROWS.hall,wisps:0,
 legend:{b:pr(S.banner,'banner',{anim:1}),T:pr(THRONE,'throne'),h:pr(HEARTH,'hearth',{anim:1,lamp:'f',lh:8,r:4}),t:pr(TABLE,'table'),l:LAMP(S.lantern),d:exitTo('town','hall')},
 spawns:{start:[7,9]}},
inn:{id:'inn',name:'The Sleeping Turn',sub:'Rooms, stew, and somewhere to wait',bio:'inside',indoor:1,tier:1,key:5,rows:ROWS.inn,wisps:0,
 legend:{e:pr(BED,'bed'),s:pr(SHELF,'shelf'),h:pr(HEARTH,'hearth',{anim:1,lamp:'f',lh:8,r:4}),t:pr(TABLE,'table'),l:LAMP(S.lantern),c:{},d:exitTo('town','inn')},
 spawns:{start:[9,9]}}};

// ================= clockholes: caves that are different every time you go down =================
const HOLES={
 cellar:{id:'cellar',name:'The Mill Cellar',bio:'cave',tier:1,floors:2,pool:['rat','rat','slime','bat','rat'],reward:'cellar',
  desc:'A crack in the hour has opened under the mill. Rats pour out of it at night, and the miller has stopped sleeping.'},
 dial:{id:'dial',name:'The Sunken Dial',bio:'temple',tier:2,floors:2,pool:['skel','bat','archer','rat','skel'],boss:'knight',reward:'dial',lamp:candlePillar,
  desc:'Under the garden, the old Sun-Clock\'s twin lies drowned in the dark. Something down there still keeps time.',lock:()=>flags.stones_done?null:'A rune door seals the way down.'},
 rot:{id:'rot',name:'The Rot Below',bio:'shroom',tier:3,floors:2,pool:['slime','spore','mslime','bat','spore'],boss:'rotmother',reward:'rot',ter:'o',
  desc:'The rot breathes out of this hole. Grey spores. Grey roots. At the bottom, something big is turning everything it touches to stone.'}};
const LOOT={
 cellar:(X,Y)=>{gainMat('scrap',3,X,Y);dropGold(P.x,P.y,30);flags.cellar_done=1;bigText('THE CELLAR IS QUIET','#ffd23a','3 Scrap and the miller\'s gratitude await');later(1.5,()=>tockSay('That\'s the nest. The rats will thin out now. Old Dunnet at the mill will want to hear!'))},
 dial:(X,Y)=>{flags.wakepetal=1;inv.gear.push('petalcharm');bigText('THE WAKE-PETAL','#f8cad6','A petal that still remembers the morning');SFX.level();later(1.5,()=>tockSay('That\'s it! A Wake-Petal. Ashlow said it wakes one Stilled soul. Back to Tumbledown: King Grubnose has been waiting a long time.'))},
 rot:(X,Y)=>{inv.gear.push('barkskin');gainMat('capcap',3,X,Y);bigText('BARKSKIN CLOAK','#9aff9a','A gift of the healed Capwood');flags.rot_done=1},
 armory:(X,Y)=>{const w=gearPick('w',3),a=gearPick('a',2),t=GEAR[w].n+' and '+GEAR[a].n;inv.gear.push(w,a);bigText('THE BANDIT ARMORY','#ffd23a',t);log('Found '+t+'. Equip them from the party screen (I).','#9cf')}};

// ================= what all the new things are =================
Object.assign(FL,{
 well:{n:'The Old Well',d:()=>flags.portal?'The water has gone. The well opens onto mist, and the mist opens onto somewhere else. The Mistlands are waiting (Chapter Two).':'The town well. Its pump is jammed with rust, and with something Pip calls "a clock-fault." The water at the bottom does not ripple.',acts:[
  {n:'Look down',r:'safe',renew:1,f:o=>flags.portal?'Cold mist pours up. Far below, pine trees, and snow falling upward.':'Your face looks back at you. It blinks a moment after you do.'}]},
 board:{n:'Notice Board',d:'Bounties, lost goats, and a rota for who stands guard. The rota stops at the day of the Hour.',acts:[
  {n:'Read the notices',r:'safe',renew:1,f:o=>{later(.05,()=>openDlg({id:'board',name:'Notice Board',talk:()=>({start:'b',b:boardNode()})},null));return''}}]},
 clocktower:{n:'The Clock Tower',d:'Its hands stopped at the Hour, when the curse first fell. Every goblin in Tumbledown sets their day by a clock that does not move.',acts:[]},
 cauldron:{n:'Bramble\'s Cauldron',d:'Something bubbles. It might be stew. It might be a mistake.',acts:[
  {n:'Have a taste',r:'risky',f:o=>outcome([[.6,()=>{heal(8);return'Surprisingly good.'}],[.4,()=>{P.poison=2;return'Bramble yells "NOT YET!"'}]])}]},
 bench:{n:'Pip\'s Workbench',d:'Tools, gears, and a jar labelled DO NOT LICK.',acts:[
  {n:'Craft',r:'safe',renew:1,cond:()=>flags.pip_done,no:'Pip guards the bench. "Ask first. Help first. Then craft."',f:o=>{later(.05,()=>openDlg({id:'bench',name:'Workbench',talk:()=>({start:'craft',craft:craftNode(null)})},null));return''}}]},
 farm:{n:'Turnip Field',d:'The turnips have been almost ripe for a hundred years.',acts:[]},
 hay:{n:'Haystack',d:'Warm, dry, and full of mice who do not care about curses.',acts:[
  {n:'Rummage',r:'risky',f:o=>outcome([[.5,()=>goldO(o,rr(2,6))],[.5,()=>{rise('rat',o);return'Not mice. Rats.'}]])}]},
 sign:{n:'Signpost',d:()=>cur.id==='town'?'TUMBLEDOWN. Population: everyone who stayed.':'NORTH: Tumbledown. EAST: Toll (by order of K. Mudgrin). SOUTH: nowhere you want to go.',acts:[]},
 mill:{n:'Dunnet\'s Windmill',d:'The sails turn on their own. Wind is Unbound: it never learned to wait.',acts:[]},
 cart:{n:'Broken Cart',d:'A trader\'s cart, wheel smashed. The bandits took the horse and left the shopping list.',acts:[
  {n:'Salvage it',r:'safe',f:o=>{gainMat('scrap',2,TX(o.tx),TY(o.ty)-20);return'Nails, a hinge, half a gear.'}}]},
 barricade:{n:'Bandit Barricade',d:'Sharpened logs and a painted sign: TOLL. 50 GOLD. OR ELSE.',acts:[]},
 tollgate:{n:'The Toll Gate',d:()=>flags.snag_down?'Open. Snag\'s toll-box lies smashed in the road.':'Barred from the far side. Lieutenant Snag takes the toll here, and nobody has ever had enough.',acts:[]},
 shrine:{n:'The Petal Shrine',d:'A shrine to the Morning, the last true hour before the curse. The petals that fall here are always fresh.',acts:[
  {n:'Pray',r:'safe',f:o=>{for(const h of alive())withP(h,()=>heal(Math.ceil(P.max*.4)));return'Warmth like sunrise. The whole party is healed.'}}]},
 plate:{n:'Waking Plate',d:'A stone plate set in the moss. Something heavy is meant to sit here.',acts:[]},
 bell:{n:'The Waking Bell',d:'Ringing it sends the Sleeping Stones back to where they dream.',acts:[
  {n:'Ring the bell',r:'safe',renew:1,f:o=>{resetStones();return'Bonnng. The Sleeping Stones shuffle home.'}}]},
 ring:{n:'Fairy Ring',d:'Mushrooms in a perfect circle. Wisps dance here when nobody is looking.',acts:[
  {n:'Step inside and rest',r:'safe',f:o=>{for(const h of alive())withP(h,()=>heal(10));return'The ring hums. Everyone feels better.'}}]},
 rotcap:{n:'Stilled Mushroom',d:'A rosecap turned to grey stone, mid-sway. The rot did this.',acts:[]},
 throne:{n:'Throne',d:'Carved from one enormous turnip-root and polished by generations of goblin bottoms.',acts:[]},
 table:{n:'Table',d:'Scratched with games of noughts and crosses. Nobody ever wins.',acts:[]},
 hearth:{n:'Hearth',d:'The fire moves in real time. Folk sit close to it just to watch something move.',acts:[
  {n:'Warm your hands',r:'safe',f:o=>{heal(5);return'Lovely.'}}]},
 bed:bedFL,
 banner:{n:'Banner of Tumbledown',d:'A turnip, rampant, on a field of mud.',acts:[]},
 shelf:{n:'Shelf',d:'Jars of pickled things. One of them winks.',acts:[]},
 roots:{n:'Grey Roots',d:()=>flags.rot_done?'':'Thick grey roots knot across the path south. They feel like cold stone. Mother Rosecap could ask them to move, if the rot let her.',acts:[]},
 sealdoor:{n:'Rune Door',d:'Three empty sockets, shaped like sleeping faces. Wake the stones, and the door will wake too.',acts:[]},
 tollinggate:{n:'The Tolling Gate',d:()=>{const k=Math.floor(clock/100)%4;return gateOpen()?'OPEN: '+(2-k)+' more turn'+(2-k>1?'s':'')+' before it slams.':'SHUT: opens in '+(4-k)+' turn'+(4-k>1?'s':'')+'. Anything standing in it when it slams gets crushed.'},acts:[]},
 reeds:{n:'Reeds',d:'They rustle in the wind. Wind is Unbound.',acts:[]},
 lily:{n:'Lily Pad',d:'A frog sits on it, perfectly Still. Then it blinks. Just a frog.',acts:[]},
 crate:{n:'Crate',d:'Stamped TUMBLEDOWN. FRAGILE. THIS WAY UP. It is upside down.',acts:[
  {n:'Pry it open',r:'risky',f:o=>outcome([[.5,()=>{gainMat('scrap',1,TX(o.tx),TY(o.ty)-20);return'Scrap!'}],[.3,()=>goldO(o,rr(3,8)*floor)],[.2,()=>'Empty.']])}]}});
FL.stall={n:'Market Stall',d:'Fennel\'s stall. Fennel sells to anyone, cursed or not.',acts:[]};

// ================= the Toll and the Tolling Gate =================
function gateOpen(){return Math.floor(clock/100)%4<2}
function tollingTick(){const open=gateOpen();for(const p of props){if(p.kind!=='tollinggate')continue;const was=map[p.ty][p.tx]===0;
  if(open&&!was){map[p.ty][p.tx]=0;p.img=GATE[1];if(vis[p.ty][p.tx]){SFX.tick();tone(330,.5,'triangle',.08);ftext(TX(p.tx),TY(p.ty)-26,'TOLL! open','#ffd23a',.7,.8)}}
  if(!open&&was){const e=entAt(p.tx,p.ty);if(e){const X=TX(p.tx),Y=TY(p.ty);if(e.hero)withP(e,()=>hurtP(6,null,{raw:1,src:'the Tolling Gate'}));else if(!e.npc)hurtMon(e,8,false,0);burst(X,Y,'#aaa',16,110);shake(5);SFX.slam();
      for(const d of [1,-1]){const y=p.ty+d;if(!solid(p.tx,y)&&!entAt(p.tx,y)){e.x=p.tx;e.y=y;break}}}
    if(!entAt(p.tx,p.ty)){map[p.ty][p.tx]=5;p.img=GATE[0];if(vis[p.ty][p.tx]){SFX.slam();ftext(TX(p.tx),TY(p.ty)-26,'SLAM','#ff8a7a',.7,.8)}}}}}

// ================= the Sleeping Stones: they move only while you wait =================
const STONES=[{id:'st1',x:19,y:25},{id:'st2',x:27,y:25},{id:'st3',x:23,y:29}];
const PLATES=[[16,28],[30,28],[23,21]];
// where a stone stands. The garden was turned round (its door is on the north side now), so a stone woken before that moves to the plate it is on today
function stoneAt(s){const f=flags[s.id];if(!f)return[s.x,s.y];if(!PLATES.some(p=>p[0]===f[0]&&p[1]===f[1]))f[1]=50-f[1];return f}
function stonesStep(){if(flags.stones_done)return;const L=P;let moved=0;
  for(const n of npcs){if(!n.def.puzzle||flags[n.id])continue;const dx=L.x-n.x,dy=L.y-n.y;if(!dx&&!dy)continue;
    const h=dx?[n.x+Math.sign(dx),n.y]:null,v=dy?[n.x,n.y+Math.sign(dy)]:null,opts=Math.abs(dx)>=Math.abs(dy)?[h,v]:[v,h];
    for(const o of opts){if(!o||solid(o[0],o[1]))continue;const e=entAt(o[0],o[1]);if(e&&!(e.hero&&e!==P))continue;if(e){e.x=n.x;e.y=n.y}n.x=o[0];n.y=o[1];n.step^=1;moved++;
      if(PLATES.some(p=>p[0]===o[0]&&p[1]===o[1])){flags[n.id]=[o[0],o[1]];SFX.slam();shake(4);burst(TX(o[0]),TY(o[1]),'#c8e0a0',24,100);ftext(TX(o[0]),TY(o[1])-26,'CLUNK','#c8e0a0',.9,1)}break}}
  if(moved)tone(90,.15,'triangle',.07);cur.sync();
  if(STONES.every(s=>flags[s.id])){flags.stones_done=1;later(.5,()=>{SFX.level();shake(8);flash('#c8e0a0',.3);bigText('THE STONES ARE AWAKE','#c8e0a0','The rune door grinds open');cur.sync();questTick();later(1.4,()=>tockSay('You did it! You waited, and the world came to YOU. The way down to the Sunken Dial is open.'))})}}
function resetStones(){for(const n of npcs)if(n.def.puzzle&&!flags[n.id]){const s=STONES.find(q=>q.id===n.id);n.x=n.rx=s.x;n.y=n.ry=s.y}cur.sync();SFX.info()}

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

// ================= lived in: weathered buildings and trees, yards worn by feet, clutter, smoke, hens and moths =================
// Everything here is made once per image or per place and cached; nothing is redrawn per frame but the living bits.

// ---------- little things people leave lying about ----------
const LVS={
  barrel:mk(9,11,({R,P})=>{R(1,0,7,11,K.w2);R(0,2,9,7,K.w2);R(1,0,7,1,K.w3);R(2,1,5,1,K.w1);R(0,3,9,1,K.s1);R(0,8,9,1,K.s1);R(1,4,1,4,K.w3);R(7,4,1,4,K.w1);R(4,2,1,8,K.w1)}),
  keg:mk(11,7,({R,P})=>{R(0,1,11,5,K.w2);R(1,0,9,7,K.w2);R(2,0,1,7,K.s1);R(8,0,1,7,K.s1);R(1,1,9,1,K.w3);R(0,5,11,1,K.w1);P(5,3,K.w0)}),
  wood:mk(16,9,({R,P})=>{const log=(x,y)=>{R(x,y+1,4,2,K.w1);R(x+1,y,2,4,K.w1);P(x+1,y+1,K.w4);P(x+2,y+1,K.w3);P(x+1,y+2,K.w3);P(x+2,y+2,K.w2)};R(0,8,16,1,K.w0);for(const x of[0,4,8,12])log(x,5);for(const x of[2,6,10])log(x,2);log(6,0)}),
  bucket:mk(6,6,({R,P})=>{R(0,1,6,5,K.w2);R(1,0,4,1,K.w3);R(1,1,4,1,'#3a6a8e');P(2,1,'#8ac8f8');R(0,3,6,1,K.s1);R(1,5,4,1,K.w1);P(0,1,K.w3)}),
  sacks:mk(12,9,({R,P})=>{R(0,3,6,6,K.b0);R(1,2,4,1,K.b0);R(2,0,2,2,K.b0);P(2,1,K.w1);P(3,1,K.w1);R(0,7,6,2,'#9a8e74');P(1,4,K.b1);
    R(5,4,7,5,'#c8bc9c');R(6,3,5,1,'#c8bc9c');R(7,1,2,2,'#c8bc9c');P(7,2,K.w1);R(5,7,7,2,'#a89c80');P(9,5,'#8a7e64');P(10,6,'#8a7e64')}),
  broom:mk(5,15,({R,P,L})=>{L(4,0,2,9,K.w3);L(3,0,1,9,K.w1);R(0,9,4,6,K.t1);R(1,9,2,1,K.w1);P(0,14,K.t0);P(2,13,K.t0);P(1,11,K.t2);P(3,12,K.t2)}),
  fork:mk(6,16,({R,P,L})=>{L(5,15,2,3,K.w3);L(4,15,1,3,K.w1);R(0,2,4,1,K.s2);P(0,0,K.s2);P(0,1,K.s2);P(2,0,K.s2);P(2,1,K.s2);P(4,0,K.s3);P(4,1,K.s2)}),
  basket:mk(9,6,({R,P})=>{R(0,2,9,4,K.t1);R(0,2,9,1,K.t2);for(let x=1;x<9;x+=2)R(x,3,1,3,K.t0);R(1,0,3,2,K.r2);R(4,0,3,2,K.r1);P(1,0,K.r3);P(4,0,K.r3);R(6,1,2,1,K.g2)}),
  crate:mk(10,9,({R,P,L})=>{R(0,0,10,9,K.w2);R(0,0,10,1,K.w3);R(0,8,10,1,K.w1);R(0,0,1,9,K.w1);R(9,0,1,9,K.w1);L(1,1,8,7,K.w1);R(2,3,6,1,'#c8302a')}),
  stump:mk(9,6,({R,P})=>{R(0,2,9,4,K.w1);R(1,1,7,2,K.w3);R(2,1,5,1,K.w4);P(4,2,K.w2);P(3,1,K.w2);R(0,5,2,1,K.w0);R(7,5,2,1,K.w0);P(1,3,K.g1);P(1,4,K.g0)}),
  block:mk(10,9,({R,P,L})=>{R(1,4,8,5,K.w1);R(1,3,8,2,K.w3);R(2,3,6,1,K.w4);P(4,4,K.w2);R(5,0,1,4,K.w2);R(3,0,3,2,K.s2);P(3,0,K.s3);R(0,8,2,1,K.w0)}),
  log:mk(16,6,({R,P})=>{R(0,1,14,5,K.w1);R(0,1,14,1,K.w2);R(13,0,3,6,K.w3);R(14,1,1,4,K.w4);P(14,2,K.w2);R(2,4,3,1,K.g1);R(6,1,2,1,K.g2);P(9,3,K.w0);P(4,2,K.w0)}),
  rock:mk(8,5,({R,P})=>{R(0,1,8,4,K.s1);R(1,0,6,2,K.s2);R(2,0,3,1,K.s3);R(1,1,3,1,K.g1);P(2,0,K.g2);R(0,4,8,1,K.s0)}),
  pots:[['#e85a6a','#ffd0a0'],['#f0c848','#fff'],['#8a9af8','#e8eaff']].map(c=>mk(5,7,({R,P})=>{R(0,4,5,3,K.r1);R(0,4,5,1,K.r2);P(1,5,K.r2);P(2,3,K.g0);P(1,2,K.g1);P(3,2,K.g1);P(2,2,K.g2);P(1,1,c[0]);P(3,0,c[0]);P(0,0,c[0]);P(2,1,c[1])})),
  scare:mk(14,22,({R,P,L})=>{R(6,6,2,16,K.w1);R(0,8,14,2,K.w2);R(4,7,6,7,'#6a5a8e');R(4,7,6,1,'#8a7ab0');P(6,10,'#c8a060');P(5,12,'#c8a060');
    R(0,10,2,2,K.t2);R(12,10,2,2,K.t2);R(5,1,4,5,K.b1);P(6,3,K.o);P(8,3,K.o);R(6,5,3,1,K.w1);R(3,1,8,1,K.t1);R(5,0,4,1,K.t1);R(5,14,1,2,K.t2);R(8,14,1,2,K.t2)}),
  post:mk(2,17,({R})=>{R(0,0,2,17,K.w1);R(0,0,1,17,K.w2)}),
  cat:[0,1].map(f=>mk(9,5,({R,P})=>{const c='#3a3038';R(1,2,6,3,c);R(5,1,3,3,c);P(5,0,c);P(7,0,c);P(6,2,'#d8c040');R(2,2,3,1,'#5a4e58');if(f){P(0,1,c);P(0,0,c)}else{R(0,4,2,1,c);P(0,3,c)}}))
};
// hens: stand, peck, run
const HENS=['#ece4d0','#b8763e','#3a3038'].map(c=>[0,1,2].map(f=>mk(8,7,({R,P})=>{const sh=c==='#ece4d0'?'#c8bca0':c==='#b8763e'?'#8a5428':'#1e1a20',hy=f===1?3:0;
  R(0,1,2,3,c);R(1,3,5,2,c);R(2,2,3,1,c);R(2,3,3,1,sh);R(4,1+hy,3,2,c);P(5,0+hy,'#d8302a');P(6,0+hy,'#d8302a');P(6,1+hy,K.o);P(7,2+hy,'#f0c040');if(!f||f===1){P(2,5,'#e0a030');P(4,5,'#e0a030');P(2,6,'#e0a030');P(4,6,'#e0a030')}else{P(1,5,'#e0a030');P(5,5,'#e0a030');P(3,6,'#e0a030')}
  if(f===2){R(1,1,3,1,sh);P(0,0,c)}},true)));

// ---------- weathering ----------
// per building kind: eave = the row where roof ends and wall begins; chim = a chimney (x,y on the sprite; third value: already drawn)
const WKIND={hall:{eave:30,ivy:1,box:1,chim:[9,9]},long:{eave:23,box:1,chim:[28,7,1]},cottage:{eave:26,ivy:1,box:1,chim:[36,7]},
  thatch:{eave:31,thatch:1,box:1,chim:[45,1]},tentg:{eave:99,cloth:1,hole:[17,4]},smelter:{eave:18,soot:1,roof:0,chim:[11,2,1],sparks:1}};
const PKIND={well:{eave:20,str:.9},board:{eave:0,str:.6},clocktower:{eave:14,str:.8,ivy:1},bench:{eave:0,str:.5},stall:{eave:9,str:.6},sign:{eave:0,str:.7},
  fence:{eave:0,str:.9},crate:{eave:0,str:.5},mill:{eave:22,str:.8,ivy:1},cart:{eave:0,str:.6},totem:{eave:0,str:.6},barricade:{eave:0,str:.8}};
const WTH=new WeakMap();
function weathered(img,seed,o){if(!img||!o)return img;let m=WTH.get(img);if(!m){m=new Map();WTH.set(img,m)}let c=m.get(seed);if(!c){c=weatherNow(img,seed,o);m.set(seed,c)}return c}
function chimneyOn(g,x,y){const h=8;g.fillStyle=K.o;g.fillRect(x-1,y-1,6,h+1);g.fillStyle=K.s2;g.fillRect(x,y,4,h);g.fillStyle=K.s3;g.fillRect(x,y,1,h);
  g.fillStyle=K.s1;for(let r=2;r<h;r+=3)g.fillRect(x+(r%2),r+y,3,1);g.fillRect(x+3,y,1,h);g.fillStyle=K.s0;g.fillRect(x-1,y,6,1);g.fillStyle='#241c1a';g.fillRect(x+1,y,2,1)}
function weatherNow(img,seed,o){const w=img.width,h=img.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0);
  if(o.chim&&!o.chim[2])chimneyOn(g,o.chim[0]-2,o.chim[1]);
  const id=g.getImageData(0,0,w,h),d=id.data,R=rng(seed*7919+13),nb=gnoise(R,5,w,h),nf=gnoise(R,2,w,h),str=o.str==null?1:o.str,eave=o.eave==null?h*.5:o.eave;
  const top=new Int16Array(w).fill(-1),bot=new Int16Array(w).fill(-1);
  for(let x=0;x<w;x++)for(let y=0;y<h;y++)if(d[(y*w+x)*4+3]>20){if(top[x]<0)top[x]=y;bot[x]=y}
  const op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>20,ol=i=>d[i]+d[i+1]+d[i+2]<110;
  const mix=(i,col,k)=>{d[i]+=(col[0]-d[i])*k;d[i+1]+=(col[1]-d[i+1])*k;d[i+2]+=(col[2]-d[i+2])*k},mul=(i,k)=>{d[i]*=k;d[i+1]*=k;d[i+2]*=k};
  const win=i=>d[i]>200&&d[i+1]>140&&d[i+2]<150&&d[i]-d[i+2]>90;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<=20||ol(i)||win(i))continue;const bd=bot[x]-y,B=(BAYER4[(y&3)*4+(x&3)]+.5);
    if(o.cloth){if(nb(x,y)>.68)mul(i,.86);if(bd<2+nf(x,y)*4)mix(i,[86,62,40],.4);continue}
    if(y<eave&&o.roof!==0){// roofs: moss gathering low down and in hollows, lichen specks, old thatch going grey
      const low=(y-top[x])/Math.max(4,eave-top[x]),m=nb(x,y)*.72+nf(x,y)*.28+low*.2;
      if(m>.67+B*.08){const l=(d[i]+d[i+1]+d[i+2])/420+.25;mix(i,[78*l+8,106*l+10,44*l+4],.62*str)}
      else if(o.thatch&&m<.38)mix(i,[128,116,90],.4);
      if(R()<.013*str)mix(i,R()<.5?[204,200,146]:[160,172,108],.85)}
    else{// walls: rising damp at the foot, the odd paler chip
      if(bd<2+nb(x,y*.5)*6*str){mul(i,.8);mix(i,[52,72,38],.2*str)}else if(bd<5+nb(x,y)*7*str&&B<.5)mul(i,.9);
      if(R()<.005*str)mul(i,1.16)}}
  if(o.soot){for(let y=0;y<10;y++)for(let x=0;x<23;x++){const i=(y*w+x)*4;if(d[i+3]>20&&!ol(i)&&nb(x,y)+(1-y/10)*.5>.75)mix(i,[34,30,28],.45)}}
  // streaks running down from the eaves
  if(!o.cloth){const ns=Math.round(w/6*str);for(let s=0;s<ns;s++){const x=1+((R()*(w-2))|0);let y=Math.max(Math.ceil(eave),top[x]+1);while(y<h&&!op(x,y))y++;const len=3+((R()*8)|0);
    for(let k=0;k<len;k++){if(!op(x,y+k))break;const i=((y+k)*w+x)*4;if(ol(i)||win(i))continue;if(k%3!==2)mul(i,.84+k/len*.13)}}}
  // flower boxes under lit windows
  if(o.box){const seenW=new Uint8Array(w*h);for(let y=Math.ceil(eave)-4;y<h-3;y++)for(let x=0;x<w;x++){const j=y*w+x;if(y<0||seenW[j]||!win(j*4))continue;
    let x0=x,x1=x,y1=y;const st=[j];seenW[j]=1;while(st.length){const q=st.pop(),qx=q%w,qy=(q/w)|0;x0=Math.min(x0,qx);x1=Math.max(x1,qx);y1=Math.max(y1,qy);
      for(const n of[q-1,q+1,q-w,q+w])if(n>=0&&n<w*h&&!seenW[n]&&win(n*4)){seenW[n]=1;st.push(n)}}
    if(x1-x0<2||R()>.8||y1+2>=h)continue;const fc=FLOWER_COLS[(R()*FLOWER_COLS.length)|0];
    for(let xx=x0-1;xx<=x1+1;xx++){if(!op(xx,y1+1))continue;const i=((y1+1)*w+xx)*4,i2=((y1+2)*w+xx)*4;d[i]=92;d[i+1]=62;d[i+2]=40;if(op(xx,y1+2)){d[i2]=62;d[i2+1]=42;d[i2+3]=255;d[i2+2]=28}
      const k=(y1*w+xx)*4,r=R();if(r<.42){d[k]=74;d[k+1]=122;d[k+2]=48}else if(r<.72){const cc=hex2(fc[0]);d[k]=cc[0];d[k+1]=cc[1];d[k+2]=cc[2]}
      if(R()<.3&&op(xx,y1-1)){const u=((y1-1)*w+xx)*4;d[u]=46;d[u+1]=90;d[u+2]=34}}}}
  // ivy climbing one corner
  if(o.ivy&&R()<.85){const left=R()<.5;let x=left?2+((R()*4)|0):w-3-((R()*4)|0),y=bot[x]-1;const len=10+((R()*16)|0),LC=[[46,90,34],[74,122,48],[110,168,66],[34,64,28]];
    for(let k=0;k<len&&y>1;k++){if(op(x,y)){const i=(y*w+x)*4;if(!ol(i)){d[i]=40;d[i+1]=64;d[i+2]=30}}
      for(let t=0;t<3;t++)if(R()<.55){const lx=x+((R()*5)|0)-2,ly=y+((R()*3)|0)-1;if(op(lx,ly)){const i=(ly*w+lx)*4;if(!ol(i)&&!win(i)){const cc=LC[(R()*4)|0];d[i]=cc[0];d[i+1]=cc[1];d[i+2]=cc[2]}}}
      y--;if(R()<.35)x+=left?(R()<.7?1:-1):(R()<.7?-1:1);x=clamp(x,1,w-2)}}
  // leaves and petals fallen from nearby trees, caught on the roof
  if(o.leaf&&o.leaf.length){const n=Math.round(w*h/90);for(let k=0;k<n;k++){const x=(R()*w)|0,y=(R()*Math.min(h,eave))|0;if(!op(x,y))continue;const i=(y*w+x)*4;if(ol(i)||win(i))continue;const cc=o.leaf[(R()*o.leaf.length)|0];d[i]=cc[0];d[i+1]=cc[1];d[i+2]=cc[2]}}
  g.putImageData(id,0,0);return c}
// trees: a darker, mossy foot on the trunk, picked from the bark itself
const TAGED=new WeakMap();
function treeAged(img){if(!img)return img;let c=TAGED.get(img);if(c)return c;
  // a rigged tree: only the bark layer is aged, so low leaves never go mossy; the clumps are shared
  if(img.rig){const r=img.rig,tr=treeAged(r.trunk);c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(tr,0,0);for(const p of r.parts)g.drawImage(p.c,p.x,p.y);c.rig=Object.assign({},r,{trunk:tr,poses:new Map()});if(TINFO.has(img))TINFO.set(c,TINFO.get(img));TAGED.set(img,c);return c}const w=img.width,h=img.height;c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0);
  const id=g.getImageData(0,0,w,h),d=id.data,R=rng(w*31+h),nb=gnoise(R,3,w,h);
  for(let y=Math.floor(h*.55);y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<=20||d[i]+d[i+1]+d[i+2]<110)continue;const r=d[i],gg=d[i+1],b=d[i+2];if(!(r>gg&&r>b+12))continue;// bark only
    const up=(h-y)/(h*.45);if(nb(x,y)>.45+up*.5){mix3(d,i,[58,90,40],.45)}if(h-y<5&&nb(x*2,y)>.4){d[i]*=.82;d[i+1]*=.82;d[i+2]*=.82}}
  g.putImageData(id,0,0);TAGED.set(img,c);return c}
function mix3(d,i,col,k){d[i]+=(col[0]-d[i])*k;d[i+1]+=(col[1]-d[i+1])*k;d[i+2]+=(col[2]-d[i+2])*k}
// colours a tree drops: sampled from its own crown
const TCOLS=new WeakMap();
function treeCols(img){let o=TCOLS.get(img);if(o)return o;const w=img.width,h=img.height,d=img.getContext('2d').getImageData(0,0,w,h).data,cs=[];let trunk=[92,62,40];
  for(let y=0;y<h*.62;y+=2)for(let x=0;x<w;x+=2){const i=(y*w+x)*4;if(d[i+3]<=20)continue;const s=d[i]+d[i+1]+d[i+2];if(s>150&&s<680)cs.push([d[i],d[i+1],d[i+2]])}
  for(let y=h-4;y>h*.6;y--){const i=(y*w+(w>>1))*4;if(d[i+3]>20&&d[i]+d[i+1]+d[i+2]>110){trunk=[d[i],d[i+1],d[i+2]];break}}
  const pick=[];for(let k=0;k<8&&cs.length;k++)pick.push(cs[(hash(k*13+w,h)*cs.length)|0]);o={leaf:pick.length?pick:[[74,122,48]],trunk};TCOLS.set(img,o);return o}

// ---------- per place: where the clutter goes, washing lines, hens ----------
const LIVED={road:{hens:[[40,23,3]]},town:{lines:[[3,19,5],[19,21,21]],hens:[[9,22,3],[33,25,3],[27,20,2]],stuff:[[5,21,'block'],[32,27,'scare'],[4,21,'wood']]}};
let clutter=[],hens=[],puffs=[],lines=[];
function lvSpr(k){return k.startsWith('pot')?LVS.pots[+k[3]]:LVS[k]}
function livedInit(){clutter=[];hens=[];puffs=[];lines=[];const cfg=LIVED[cur.id]||{},nat=!cur.indoor&&B.floor!=='planks';
  for(const b of bldgs){b.kind=typeof b.s==='string'?b.s:(Object.keys(S).find(k=>S[k]===b.s)||'');const im=Array.isArray(b.img)?b.img[0]:b.img;
    b.seed=((hash(b.x*3+1,b.y*5+2)*997)|0)+1;b.wo=Object.assign({},b.m3wo||WKIND[b.kind]||{eave:im.height*.5,str:.7});
    const near=[];for(const t of trees)if(Math.abs(t.tx-b.x)<=4&&Math.abs(t.ty-b.y)<=4)near.push(...treeCols(t.img).leaf.slice(0,3));if(near.length)b.wo.leaf=near;
    b.foot=footStrip(im.width,b.seed,b.kind,b.doorX-b.px,b.m3M?b.kind==='hall'?36:15:8);b.st=fr();b.over=b.kind==='tentg'?drawTentSkull:(b.ov||null);
}
  for(const t of trees){t.raw=t.img;t.img=treeAged(t.img)}
  if(!nat)return;
  for(const[hx,hy,n]of cfg.hens||[])for(let k=0;k<n;k++){const x=TX(hx)+(fr()-.5)*30,y=FY(hy)-4+(fr()-.5)*14;hens.push({x,y,hx:TX(hx),hy:FY(hy)-4,tx:x,ty:y,st:'peck',t:fr()*2,f:1,c:[0,1,0,2,1][(k+hx)%5],face:fr()<.5?1:-1})}}
// clutter, washing lines, stumps and logs are no longer put down here: every one goes through the rules in 89c_decor.js
// weeds, grass and stones along a building's foot (drawn just after it so they hide its hard bottom edge)
const FOOTC=new Map();
function footStrip(w,seed,kind,dx,half){dx=dx||0;half=half||8;const key=w+'|'+seed+'|'+B.biome+'|'+kind+'|'+dx+'|'+half;if(FOOTC.has(key))return FOOTC.get(key);const c=document.createElement('canvas');c.width=w;c.height=8;const g=c.getContext('2d'),R=rng(seed+5),bio=B.biome;
  const G=bio==='shroom'?['#4a3a6a','#6a5a9a','#2e2448']:bio==='snow'?['#e8eef8','#b8c4d8','#8a98b0']:['#3a6a2a','#5e9a3e','#2c5424','#7ab84a'];
  for(let x=1;x<w-1;x++){if(kind!=='nogap'&&(kind!=='smelter'||half>8)&&Math.abs(x-w/2-dx)<half)continue;const r=R();if(r<.32){const bh=2+((R()*4)|0),lean=R()<.5?-1:1;g.fillStyle=G[(R()*G.length)|0];for(let k=0;k<bh;k++)g.fillRect(x+(k>bh*.6?lean:0),7-k,1,1)}
    else if(r<.36){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x,7,3,1);g.fillStyle=K.s2;g.fillRect(x,6,2,1);g.fillStyle=K.s3;g.fillRect(x,6,1,1)}
    else if(r<.38&&bio!=='snow'){const fc=FLOWER_COLS[(R()*FLOWER_COLS.length)|0];g.fillStyle='#2e5a22';g.fillRect(x,5,1,2);g.fillStyle=fc[0];g.fillRect(x,4,1,1)}}
  FOOTC.set(key,c);return c}

// ---------- the ground, settled around what stands on it (called from bakeDetail) ----------
function bakeLived(g){const W=MW*TW,H=MH*TH,bio=B.biome,BI=BIOME[bio],pc=BI.path||BI.c,id=g.getImageData(0,0,W,H),d=id.data,wear=new Float32Array(W*H),R=rng(hashStr(cur.id)+77),nz=gnoise(R,9,W,H),nzf=gnoise(R,3,W,H);
  const okT=(x,y)=>{const tx=(x/TW)|0,ty=(y/TH)|0;return x>=0&&y>=0&&x<W&&y<H&&map[ty][tx]!==1&&map[ty][tx]!==3};
  let bx0=W,by0=H,bx1=0,by1=0;
  const stamp=(cx,cy,rx,ry,k)=>{bx0=Math.min(bx0,Math.max(0,Math.floor(cx-rx-4)));by0=Math.min(by0,Math.max(0,Math.floor(cy-ry-4)));bx1=Math.max(bx1,Math.min(W-1,Math.ceil(cx+rx+4)));by1=Math.max(by1,Math.min(H-1,Math.ceil(cy+ry+4)));for(let y=Math.max(0,Math.floor(cy-ry-4));y<Math.min(H,cy+ry+4);y++)for(let x=Math.max(0,Math.floor(cx-rx-4));x<Math.min(W,cx+rx+4);x++){const e=((x-cx)/rx)**2+((y-cy)/ry)**2+(nz(x,y)-.5)*.9,v=k*Math.min(1,(1-e)*2.4),i=y*W+x;if(v>wear[i])wear[i]=v}};
  const isP=new Set(pathTiles.map(p=>p[0]+','+p[1])),walk=(x,y)=>inb(x,y)&&map[y][x]===0;
  const shade=(x,y,k)=>{if(!okT(x,y))return;const i=(y*W+x)*4;d[i]*=k;d[i+1]*=k;d[i+2]*=k};
  // yards before doors, and the track each door has worn to the nearest road
  for(const b of bldgs){const im=Array.isArray(b.img)?b.img[0]:b.img,hw=im.width/2;stamp(b.doorX,b.py+6,Math.min(im.width*.36,22),8,.95);
    for(let x=Math.round(b.px-hw+2);x<b.px+hw-2;x++){const n=nzf(x,b.py);shade(x,b.py,.7+n*.1);if(n>.35)shade(x,b.py+1,.82);if(n>.6)shade(x,b.py+2,.9)}
    const sx=b.x,sy=b.y+1;if(!inb(sx,sy)||isP.has(sx+','+sy))continue;const prev=new Map([[sx+','+sy,null]]);let q=[[sx,sy]],end=null;
    for(let step=0;step<10&&q.length&&!end;step++){const nq=[];for(const[x,y]of q){for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(prev.has(k)||!walk(nx,ny))continue;prev.set(k,[x,y]);if(isP.has(k)){end=[nx,ny];break}nq.push([nx,ny])}if(end)break}q=nq}
    if(!end)continue;const tiles=[];for(let c=end;c;c=prev.get(c[0]+','+c[1]))tiles.unshift(c);
    let pts=[[b.doorX,b.py+4],...tiles.slice(1).map(([x,y])=>[TX(x),y*TH+9])];for(let it=0;it<2;it++){const np=[pts[0]];for(let k=0;k<pts.length-1;k++){const a=pts[k],c=pts[k+1];np.push([a[0]*.75+c[0]*.25,a[1]*.75+c[1]*.25],[a[0]*.25+c[0]*.75,a[1]*.25+c[1]*.75])}np.push(pts[pts.length-1]);pts=np}
    for(let k=0;k<pts.length-1;k++){const a=pts[k],c=pts[k+1],L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let s=0;s<L;s+=1.5){const x=a[0]+(c[0]-a[0])*s/L,y=a[1]+(c[1]-a[1])*s/L,j=(nz(x*3,y*3)-.5)*3;stamp(x+j*(c[1]-a[1])/L,y-j*(c[0]-a[0])/L,2.4,1.7,.75)}}}
  // feet gather where people stop: before stalls, boards, benches, the well, the tower
  const PW={stall:[0,7,18,7,.9],board:[0,7,14,6,.9],bench:[0,5,12,5,.75],well:[2,5,20,9,.95],clocktower:[0,4,16,7,.75],sign:[0,3,7,4,.65],cauldron:[0,3,16,7,.95],totem:[0,3,9,4,.65],mill:[0,6,24,9,.85],cart:[0,4,18,6,.65],lamp:[0,2,6,3,.55],hay:[0,2,13,5,.6]};
  for(const p of props){const w=PW[p.kind]||LV_PW[p.kind];if(w)stamp(p.x+w[0],p.y+w[1],w[2],w[3],w[4])}
  const cfg=LIVED[cur.id]||{};for(const[hx,hy]of cfg.hens||[])stamp(TX(hx),FY(hy)-4,20,9,.6);for(const s of cfg.stuff||[])if(s[2]==='block')stamp(TX(s[0]),FY(s[1])-3,10,5,.6);
  for(const l of cfg.lines||[])stamp((TX(l[0])+TX(l[2]))/2,FY(l[1])-1,(TX(l[2])-TX(l[0]))/2+4,3,.5);
  for(let y=by0;y<=by1;y++)for(let x=bx0;x<=bx1;x++){const i=y*W+x,v=wear[i];if(v<=.03||!okT(x,y))continue;const B4=(BAYER4[(y&3)*4+(x&3)]+.5),j=i*4;
    if(v>B4*.85+.12){const c=pc[Math.min(3,(nzf(x,y)*2.2+hash(x,y)*1.6)|0)];d[j]+=(c[0]-d[j])*.86;d[j+1]+=(c[1]-d[j+1])*.86;d[j+2]+=(c[2]-d[j+2])*.86}
    else{d[j]=d[j]*.9+14*v;d[j+1]=d[j+1]*.9+11*v;d[j+2]=d[j+2]*.88}}
  // trees: a ring of bare dark soil, then whatever they drop
  for(const t of trees){const bx=t.x,by=t.y-3,tc=treeCols(t.img),cr=t.img.width*.42;
    for(let y=by-4;y<=by+4;y++)for(let x=bx-10;x<=bx+10;x++){if(!okT(x,y))continue;const e=((x-bx)/9)**2+((y-by)/3.6)**2+(nzf(x,y)-.5)*.8;if(e>1||e>.6&&(BAYER4[(y&3)*4+(x&3)]+.5)<(e-.6)*2.4)continue;const i=(y*W+x)*4;d[i]=d[i]*.78+pc[0][0]*.12;d[i+1]=d[i+1]*.78+pc[0][1]*.12;d[i+2]=d[i+2]*.78+pc[0][2]*.12}
    const n=(bio==='blossom'?22:bio==='snow'?5:12)+((hash(t.tx*3,t.ty*7)*10)|0);for(let k=0;k<n;k++){const a=R()*6.283,r=(.3+.7*Math.sqrt(R()))*cr,x=Math.round(bx+Math.cos(a)*r),y=Math.round(by+3+Math.sin(a)*r*.42);if(!okT(x,y))continue;
      const c=tc.leaf[(R()*tc.leaf.length)|0],dk=.72+R()*.2,i=(y*W+x)*4;d[i]=c[0]*dk;d[i+1]=c[1]*dk;d[i+2]=c[2]*dk;if(R()<.3&&okT(x+1,y)){d[i+4]=c[0]*dk*.85;d[i+5]=c[1]*dk*.85;d[i+6]=c[2]*dk*.85}}}
  g.putImageData(id,0,0);
  // roots and mushrooms
  for(const t of trees){const tc=treeCols(t.img).trunk,bx=t.x,by=t.y-3,nr=2+((hash(t.tx,t.ty*5)*3)|0);
    for(let k=0;k<nr;k++){const sd=k%2?1:-1;let x=bx+sd*(2+((R()*2)|0)),y=by+((R()*2)|0);const len=3+((R()*4)|0);for(let s=0;s<len;s++){if(!okT(x,y))break;g.fillStyle='rgba(20,12,8,.5)';g.fillRect(x,y+1,1,1);g.fillStyle=`rgb(${tc[0]*(.95-s*.06)|0},${tc[1]*(.95-s*.06)|0},${tc[2]*(.95-s*.06)|0})`;g.fillRect(x,y,1,1);x+=sd;if(R()<.4)y++}}
    if(bio!=='snow'&&hash(t.tx*7,t.ty*3)<.22){const m=1+((R()*3)|0);for(let k=0;k<m;k++){const x=bx+(R()<.5?-1:1)*(4+((R()*5)|0)),y=by+1+((R()*3)|0);if(!okT(x,y))continue;const cap=bio==='shroom'?(R()<.5?'#7ae0e8':'#c070ff'):R()<.6?'#c8402a':'#b08050';
      g.fillStyle='#e8dcc0';g.fillRect(x,y-1,1,2);g.fillStyle=cap;g.fillRect(x-1,y-2,3,1);g.fillStyle='#fff';if(cap==='#c8402a')g.fillRect(x,y-2,1,1);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-1,y+1,3,1)}}}
  // the well: wet ground and a puddle where buckets slop over
  for(const p of props){if(p.kind==='well'){const R2=rng(p.tx*31+p.ty);g.fillStyle='rgba(20,30,40,.22)';g.beginPath();g.ellipse(p.x+3,p.y+2,13,4,0,0,6.283);g.fill();
      const px=p.x+7+((R2()*4)|0),py=p.y+4;g.fillStyle='#3a5a6e';g.fillRect(px-3,py,7,2);g.fillRect(px-1,py-1,4,1);g.fillRect(px-2,py+2,4,1);g.fillStyle='#6a9ab8';g.fillRect(px-1,py,3,1);g.fillStyle='#cfeaff';g.fillRect(px,py,1,1)}
    if(p.kind==='hay'){for(let k=0;k<14;k++){const a=R()*6.283,r=5+R()*9;g.fillStyle=R()<.5?K.t2:K.t1;g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y-1+Math.sin(a)*r*.4),R()<.5?2:1,1)}}
    if(p.kind==='fence'){for(const ox of[-11,0,11]){const n=1+((R()*3)|0);for(let k=0;k<n;k++){const x=p.x+ox+((R()*5)|0)-2,h=2+((R()*3)|0);g.fillStyle=R()<.5?'#3a6a2a':'#5e9a3e';g.fillRect(x,p.y-h,1,h)}}}}
  for(const s of cfg.stuff||[])if(s[2]==='block'){for(let k=0;k<16;k++){const a=R()*6.283,r=4+R()*10;g.fillStyle=R()<.5?K.w4:K.w3;g.fillRect(Math.round(TX(s[0])+Math.cos(a)*r),Math.round(FY(s[1])-3+Math.sin(a)*r*.45),R()<.4?2:1,1)}}
  for(const[hx,hy]of cfg.hens||[])for(let k=0;k<10;k++){g.fillStyle=k%2?'#e8d070':'#c8a050';g.fillRect(Math.round(TX(hx)+(R()-.5)*28),Math.round(FY(hy)-4+(R()-.5)*10),1,1)}}

// ---------- the living bits: chimney smoke, sparks, hens, washing in the wind, moths at lamps ----------
function livedUpdate(dt){if(!cur||state==='title'&&!bldgs.length)return;const vw=cw/SC,vh=ch/SC,lx=camX-vw/2,ly=camY-vh/2,wd=wind();
  for(const b of bldgs){const o=b.wo;if(!o||!(o.chim||o.hole))continue;const im=Array.isArray(b.img)?b.img[0]:b.img,c=o.chim||o.hole,x=b.px-im.width/2+c[0],y=b.py-im.height+c[1];
    if(x<lx-40||x>lx+vw+40||y<ly-60||y>ly+vh+80)continue;b.st-=dt;if(b.st>0)continue;b.st=(o.hole?.7:o.soot?.16:.3)+fr()*.25;
    if(puffs.length<160)puffs.push({x:x+(fr()-.5)*2,y,vx:(fr()-.5)*2,vy:-(o.soot?9:6)-fr()*3,t:0,life:(o.hole?2.4:3.6)+fr()*1.4,r:o.hole?1:1.4,dark:!!o.soot,ph:fr()*6,fy:o.cfy});
    if(o.sparks&&fr()<.5)amb.push({x:x+(fr()-.5)*3,y:y-1,t:0,ph:fr()*6,s:1,vx:(fr()-.5)*8+wd*3,vy:-18-fr()*16,life:.8+fr()*.7,c:fr()<.5?'#ffb040':'#ff6a20',glow:1})}
  for(let i=puffs.length-1;i>=0;i--){const p=puffs[i];p.t+=dt;const k=p.t/p.life;p.x+=(p.vx+wd*(4+k*10)+Math.sin(T*1.3+p.ph)*1.5)*dt;p.y+=p.vy*dt*(1-k*.5);p.r=1.6+k*6;if(p.t>p.life)puffs.splice(i,1)}
  const day=!cur.indoor&&!cur.dark&&ambient()>.5;
  for(const h of hens){h.t-=dt;let near=null;for(const e of alive())if(Math.hypot(wx(e)-h.x,wy(e)-h.y)<22)near=e;
    if(near){const a=Math.atan2(h.y-wy(near),h.x-wx(near));h.tx=h.x+Math.cos(a)*30;h.ty=h.y+Math.sin(a)*18;h.st='run';h.t=.8}
    else if(h.t<=0){if(h.st==='walk'||h.st==='run'){h.st='peck';h.t=1+fr()*2.5}else{h.st='walk';h.t=3;h.tx=h.hx+(fr()-.5)*56;h.ty=h.hy+(fr()-.5)*28}}
    if(h.st!=='peck'){const dx=h.tx-h.x,dy=h.ty-h.y,dd=Math.hypot(dx,dy),sp=h.st==='run'?42:13;if(dd<1.5){h.st='peck';h.t=1+fr()*2}else{const nx=h.x+dx/dd*sp*dt,ny=h.y+dy/dd*sp*dt,tx=Math.floor(nx/TW),ty=Math.floor((ny+2)/TH);
      if(inb(tx,ty)&&!map[ty][tx]){h.x=nx;h.y=ny;if(Math.abs(dx)>.5)h.face=dx>0?1:-1}else{h.tx=h.hx;h.ty=h.hy}}}
    h.f=h.st==='peck'?(Math.sin(T*7+h.hx)>.3?1:0):h.st==='run'?2:(Math.floor(T*8+h.hx)%2?0:2);h.vis=day}}
function drawHen(h){const tx=Math.floor(h.x/TW),ty=Math.floor((h.y+2)/TH);if(!inb(tx,ty)||!seen[ty][tx])return;ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(Math.round(h.x)-3,Math.round(h.y),7,1);
  blit(HENS[h.c][h.f],Math.round(h.x),Math.round(h.y)+1-(h.st==='run'&&Math.sin(T*20+h.hx)>0?1:0),h.face<0)}
function drawClutter(c){if(c.win){blit(c.img[dayLight()>.35?0:1],c.x,c.y);return}if(Array.isArray(c.img)&&!c.cat){blit(c.img[Math.floor(T*(c.fps||2)+c.x*.37)%c.img.length],c.x,c.y,c.flip);return}if(c.cat){const f=(Math.floor(T*1.6+c.x)%9===0)?1:0;blit(LVS.cat[f],c.x,c.y);return}if(c.sway)blitSway(c.img,c.x,c.y,c.sway,c.ph);else blit(c.img,c.x,c.y,c.flip)}
const WASH=['#ece4d0','#8ac8f8','#e85a6a','#c8a060','#a0c060','#b894e6'];
function drawLine(l){blit(LVS.post,l.x0,l.y);blit(LVS.post,l.x1,l.y);const top=l.y-15,w=l.x1-l.x0,wd=wind();ctx.fillStyle='#d8ccb0';
  for(let x=0,x1;x<=w;x=x1){const ry=q=>Math.round(top+Math.sin(Math.PI*q/w)*3),r=ry(x);x1=x+1;while(x1<=w&&ry(x1)===r)x1++;ctx.fillRect(l.x0+x,r,x1-x,1)}
  const R=rng(l.seed),n=Math.max(2,Math.floor(w/10));for(let k=0;k<n;k++){const fx=(k+.6)/(n+.2),cx=Math.round(l.x0+fx*w-3),cy=Math.round(top+Math.sin(Math.PI*fx)*3)+1,cw2=4+((R()*3)|0),chh=5+((R()*4)|0),col=WASH[(R()*WASH.length)|0],sw=Math.sin(T*2.2+k*1.7)*wd*1.6+wd*1.2;
    for(let r=0;r<chh;r++){const o=Math.round(sw*r/chh);ctx.fillStyle=r===chh-1?'rgba(0,0,0,.25)':col;ctx.fillRect(cx+o,cy+r,cw2,1);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(cx+o+cw2-1,cy+r,1,1)}
    ctx.fillStyle='#8a7e64';ctx.fillRect(cx,cy-1,1,2);ctx.fillRect(cx+cw2-1,cy-1,1,2)}}
function drawPuffs(){for(const p of puffs){if(p.fy&&C3.active)continue;const k=p.t/p.life,a=Math.min(1,p.t*3)*(1-k)*(p.dark?.6:.42);if(a<.01)continue;const tx=Math.floor(p.x/TW),ty=Math.floor(p.y/TH);if(inb(tx,ty)&&!seen[ty][tx])continue;
    ctx.globalAlpha=a;ctx.fillStyle=p.dark?'#6e6864':'#d8d4cc';ctx.beginPath();ctx.ellipse(Math.round(p.x),Math.round(p.y),p.r,p.r*.8,0,0,6.283);ctx.fill()}ctx.globalAlpha=1}
function drawMoths(){if(cur.indoor||cur.dark||state==='title')return;const nk=1-ambient();if(nk<.3)return;ctx.fillStyle='#efe6cc';
  for(const l of lamps){const tx=l.tx,ty=l.ty;if(!inb(tx,ty)||!vis[ty][tx])continue;for(let i=0;i<3;i++){const a=T*(2.2+i*.9)+l.tx*1.7+i*2.1,r=4+3*Math.sin(T*1.3+i+l.ty),x=l.x+Math.cos(a)*r+Math.sin(T*9+i)*1,y=l.y-2+Math.sin(a*1.3)*r*.7;
    ctx.globalAlpha=Math.min(1,(nk-.3)*3)*.85;ctx.fillRect(Math.round(x),Math.round(y),Math.sin(T*30+i)>0?2:1,1)}}ctx.globalAlpha=1}

// ================= SKULL DEPTH: layered relief to pixel art =================
// The method that turned the flat giant skull into the stone fossil, made into a tool for any sprite.
// The rule (see .claude/skills/skull-depth/SKILL.md):
//  1  Build forms, not fills. Every part is a raised form (dome, tube, plane) with its own height and normal,
//     in one height field facing the viewer. Bigger height = nearer the viewer.
//  2  Three ways to combine: raise (the higher surface wins), add (a bevel, ridge or lump on what is there),
//     cut (a hollow with sloping walls, given a dark cavity material).
//  3  Detail lives in the height, not in paint: pits, cracks (grooves with a lit lip), crusts (raised).
//  4  One light, from the upper left. The normal is the form's own, blended with the height field's slope,
//     so every layer edge and groove reads.
//  5  Higher layers cast shadows onto lower ones; hollows and seams are darkened by what rises around them.
//  6  A dark crease where a form tucks under a higher one, a lit lip on an edge that drops away.
//  7  Warm bounce light along the lower right edge of each form, from the ground.
//  8  Quantise to a material ramp of 7 to 10 tones with a light Bayer dither; outline only the silhouette.
//  9  Optional: turn the solid (yaw), and sink it into a heap of earth.
const SKD={L:[-.62,-.58,.53],BAY:[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]};
SKD.h1=(x,y)=>{let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
SKD.vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,s=t=>t*t*(3-2*t);const h1=SKD.h1,a=h1(xi,yi),b=h1(xi+1,yi),c=h1(xi,yi+1),d=h1(xi+1,yi+1);return a+(b-a)*s(xf)+(c-a)*s(yf)+(a-b-c+d)*s(xf)*s(yf)};
SKD.fbm=(x,y)=>SKD.vn(x,y)*.5+SKD.vn(x*2.1,y*2.1)*.3+SKD.vn(x*4.7,y*4.7)*.2;
SKD.hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
SKD.toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
SKD.darken=(c,k)=>c&&c[0]==='#'?SKD.toHex(SKD.hex(c).map(v=>v*k)):c;
// a ramp of n tones through the given key colours, dark to light
SKD.ramp=(keys,n)=>{const K=keys.map(SKD.hex),o=[];for(let i=0;i<n;i++){const t=i/(n-1)*(K.length-1),a=Math.floor(t),b=Math.min(K.length-1,a+1),f=t-a;o.push(SKD.toHex(K[a].map((v,k)=>v+(K[b][k]-v)*f)))}return o};

// ---------- the field ----------
// HT height (toward the viewer), MT material (-1 empty), NX/NY the form's normal, FL a free flag per pixel (crust, snow...)
function sdField(W,H){const N=W*H;return{W,H,N,HT:new Float32Array(N).fill(-1e9),MT:new Int8Array(N).fill(-1),NX:new Float32Array(N),NY:new Float32Array(N),FL:new Uint8Array(N)}}
function sdCopy(F){return{W:F.W,H:F.H,N:F.N,HT:F.HT.slice(),MT:F.MT.slice(),NX:F.NX.slice(),NY:F.NY.slice(),FL:F.FL.slice()}}
// put a form: f(x,y) returns [height,nx,ny] or null. mode: raise (default), 'add', 'cut'. mat<0 on add keeps the material.
function sdPut(F,x0,y0,x1,y1,f,mat,mode){const{W,H,HT,MT,NX,NY}=F;for(let y=Math.max(0,y0|0);y<Math.min(H,y1);y++)for(let x=Math.max(0,x0|0);x<Math.min(W,x1);x++){const r=f(x+.5,y+.5);if(!r)continue;const i=y*W+x;
    if(mode==='cut'){if(HT[i]>-1e8&&r[0]<HT[i]){HT[i]=r[0];NX[i]=r[1];NY[i]=r[2];MT[i]=mat}continue}
    if(mode==='add'){if(HT[i]>-1e8){HT[i]+=r[0];NX[i]+=r[1];NY[i]+=r[2];if(mat>=0)MT[i]=mat}continue}
    if(r[0]>HT[i]){HT[i]=r[0];NX[i]=r[1];NY[i]=r[2];MT[i]=mat}}}
function sdAll(F,f,mat,mode){sdPut(F,0,0,F.W,F.H,f,mat,mode)}
// forms
const sdDome=(cx,cy,rx,ry,hgt,base)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1)return null;const z=Math.sqrt(1-d);return[base+hgt*z,u*.9,v*.9]};
// a bump to add on top of what is there (cheekbone, knot, leaf clump)
const sdBump=(cx,cy,rx,ry,hgt,k=.6)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;return d<1?[hgt*Math.sqrt(1-d),u*k,v*k]:null};
// a hollow cut into the field with sloping walls (eye socket, knot hole)
const sdSocket=(F,cx,cy,rx,ry,depth)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=Math.sqrt(u*u+v*v);if(d>1)return null;const wall=Math.min(1,(1-d)*4.5),base=F.HT[Math.floor(y)*F.W+Math.floor(x)];return[base-depth*wall,-u*1.4*(1-wall*.6),-v*1.4*(1-wall*.6)]};
// a tube along a path p(t)->[x,y] for t in 0..1, width w(t), standing at base; ridge(t) adds rings. Raises.
function sdTube(F,p,w,base,mat,ridge,step){const{W,H,HT,MT,NX,NY}=F;step=step||.004;for(let t=0;t<=1;t+=step){const[px,py]=p(t),[qx,qy]=p(Math.min(1,t+.01)),[ox,oy]=p(Math.max(0,t-.01));
    let tx=qx-ox,ty=qy-oy;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;const nx=-ty,ny=tx,th=w(t),rg=ridge?ridge(t):0;
    for(let k=-th/2;k<=th/2;k+=.5){const x=Math.round(px+nx*k),y=Math.round(py+ny*k);if(x<0||y<0||x>=W||y>=H)continue;const s=k/(th/2),z=Math.sqrt(Math.max(0,1-s*s)),i=y*W+x,hh=base+th*.5*z+rg;
      if(hh>HT[i]){HT[i]=hh;NX[i]=nx*s*.9;NY[i]=ny*s*.9;MT[i]=mat}}}}
// a lumpy dome: a cloud, a canopy, a boulder. Bumps on the top edge, a flattened belly (fl)
function sdLump(F,o,mode){const{cx,cy,rx,ry,fl=.65,nb=4,amp=.08,seed=1,base=0,hgt=8,mat=0}=o,ryb=ry*fl,ph1=seed*1.7,ph2=seed*2.9;
  sdPut(F,cx-rx*1.3-1,cy-ry*1.3-1,cx+rx*1.3+2,cy+ryb*1.3+2,(x,y)=>{const dx=x-cx,dy=y-cy,a=Math.atan2(dy,dx),top=dy<ry*.15;
    const k=1+(top?amp*Math.sin(nb*a+ph1)+amp*.55*Math.sin((2*nb+1)*a+ph2):amp*.35*Math.sin((nb+1)*a+ph1)),u=dx/rx/k,v=dy/(dy>0?ryb:ry)/k,d=u*u+v*v;
    return d>1?null:[base+hgt*Math.sqrt(1-d),u*.9,v*.9]},mat,mode)}
// a polygon cut (nose holes)
const sdPoly=(F,pts,depth,ny)=>(x,y)=>{let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside}return inside?[F.HT[Math.floor(y)*F.W+Math.floor(x)]-depth,0,ny==null?-.3:ny]:null};
// surface detail, in the height: a carved groove with a dark side and a lit lip; weathered pits; a raised crust
function sdCrack(F,pts,depth,mat,ox,oy){ox=ox||0;oy=oy||0;const{W,HT,MT,NX,NY}=F;for(let k=0;k<pts.length-1;k++){const[ax,ay]=pts[k],[bx,by]=pts[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay));
  for(let s=0;s<=n;s++){const x=Math.round(ax+(bx-ax)*s/n)+ox,y=Math.round(ay+(by-ay)*s/n)+oy,i=y*W+x;if(MT[i]===mat){HT[i]-=depth;NX[i]=.7;NY[i]=.5;const j=i+1;if(MT[j]===mat){NX[j]=-.5;NY[j]=-.6}}}}}
function sdPits(F,n,mat,seed,hfrac){const{W,H,HT,MT}=F,h1=SKD.h1;for(let k=0;k<n;k++){const x=Math.floor(h1(k+seed,1)*W),y=Math.floor(h1(k+seed,2)*H*(hfrac||.8)),i=y*W+x;if(MT[i]!==mat)continue;HT[i]-=2.5;if(h1(k+seed,3)<.4&&x+1<W&&MT[i+1]===mat)HT[i+1]-=2}}
// a crust where something settles on the up-facing surfaces (calcite, snow, moss): noise above thr; raised a little
function sdCrust(F,mat,ny,thr,scale,ox,lift){const{W,H,HT,MT,NY,FL}=F;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]!==mat||NY[i]>ny)continue;const cn=SKD.fbm(x*scale+ox,y*scale);if(cn>thr){FL[i]=1;HT[i]+=lift[0]+(cn-thr)*lift[1]}}}

// ---------- turn: each column of relief becomes a solid from its back surface zb(i) to its face, yawed and redrawn nearest first ----------
function sdTurn(F,yawDeg,zb,CX){const{W,H,N,HT,MT,NX,NY,FL}=F,yaw=yawDeg*Math.PI/180;
  if(!yaw)return{TU:new Float32Array(N).map((_,i)=>i%W),TV:new Float32Array(N).map((_,i)=>(i/W)|0)};
  const cs=Math.cos(yaw),sn=Math.sin(yaw),ZB=new Float32Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]>=0)ZB[i]=zb(i,x,y)}
  let lo=1e9,hi=-1e9;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]<0)continue;for(const z of[ZB[i],HT[i]]){const X=(x+.5-CX)*cs+z*sn;lo=Math.min(lo,X);hi=Math.max(hi,X)}}
  const shift=W/2-(lo+hi)/2;const H2=new Float32Array(N).fill(-1e9),M2=new Int8Array(N).fill(-1),X2=new Float32Array(N),Y2=new Float32Array(N),C2=new Uint8Array(N),TU=new Float32Array(N),TV=new Float32Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(MT[i]<0)continue;const zf=HT[i],zbb=Math.min(ZB[i],zf-.5),left=x>0&&MT[i-1]>=0?HT[i-1]:-1e9;
    for(let z=zf;z>=zbb;z-=.5){const X=Math.floor((x+.5-CX)*cs+z*sn+shift),D=-(x+.5-CX)*sn+z*cs;if(X<0||X>=W)continue;const j=y*W+X;if(D<=H2[j])continue;
      let nx,ny,nz;if(z>zf-.75){nx=NX[i];ny=NY[i];nz=Math.sqrt(Math.max(.05,1-nx*nx-ny*ny))}else if(z<zbb+.75){nx=NX[i];ny=NY[i];nz=-Math.sqrt(Math.max(.05,1-nx*nx-ny*ny))}else if(z>left){nx=-1;ny=0;nz=0}else{nx=1;ny=0;nz=0}
      H2[j]=D;M2[j]=MT[i];X2[j]=nx*cs+nz*sn;Y2[j]=ny;C2[j]=z>zf-.75?FL[i]:0;TU[j]=x-(z-8)*.55;TV[j]=y}}
  HT.set(H2);MT.set(M2);NX.set(X2);NY.set(Y2);FL.set(C2);return{TU,TV}}

// ---------- shade ----------
// o.ramps {mat:[dark..light]} (o.ramps[0] is the fallback); o.cavity: the hollow material; o.tex(c) may change c.R and c.v
// per pixel (c = {i,x,y,mat,v,sh,nx,ny,R}); o.post(c,colour) may swap the final colour; o.mask: shade only these pixels
// (the rest of the field still shades, occludes and casts); returns {px: colours or null, lv: light per pixel}
function sdShade(F,o){const{W,H,N,HT,MT,NX,NY}=F,L=o.light||SKD.L,cav=o.cavity!=null?o.cavity:4,rp=m=>o.ramps[m]||o.ramps[0],mask=o.mask;
  const shN=o.shadow!=null?o.shadow:16,occR=o.occK||40,dith=o.dither!=null?o.dither:.45;
  const out=new Array(N).fill(null),lv=new Float32Array(N);
  // with a mask, only its box (and a 2 px ring for the outline) is visited
  let X0=0,Y0=0,X1=W,Y1=H;if(mask){X0=W;Y0=H;X1=0;Y1=0;for(let i=0;i<N;i++)if(mask[i]){const x=i%W,y=(i/W)|0;if(x<X0)X0=x;if(x>X1)X1=x;if(y<Y0)Y0=y;if(y>Y1)Y1=y}X0=Math.max(0,X0-2);Y0=Math.max(0,Y0-2);X1=Math.min(W,X1+3);Y1=Math.min(H,Y1+3)}
  for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(MT[i]<0||mask&&!mask[i])continue;let nx=NX[i],ny=NY[i];
    const hL=x>0&&MT[i-1]>=0?HT[i-1]:HT[i]-2,hR=x<W-1&&MT[i+1]>=0?HT[i+1]:HT[i]-2,hU=y>0&&MT[i-W]>=0?HT[i-W]:HT[i]-2,hD=y<H-1&&MT[i+W]>=0?HT[i+W]:HT[i]-2;
    nx=nx*.55+Math.max(-1.2,Math.min(1.2,(hL-hR)*.22))*.45;ny=ny*.55+Math.max(-1.2,Math.min(1.2,(hU-hD)*.22))*.45;
    const nz=Math.sqrt(Math.max(.05,1-nx*nx-ny*ny)),l=Math.hypot(nx,ny,nz);let dl=(nx/l*L[0]+ny/l*L[1]+nz/l*L[2]);
    let sh=0;for(let k=1;k<shN;k++){const sx=Math.round(x+L[0]*k*1.2),sy=Math.round(y+L[1]*k*1.2);if(sx<0||sy<0||sx>=W||sy>=H)break;const j=sy*W+sx;if(MT[j]>=0&&HT[j]>HT[i]+k*1.15+.5){sh=1;break}}
    let occ=0;for(const[dx,dy]of[[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(MT[j]>=0)occ+=Math.max(0,HT[j]-HT[i])}occ=Math.min(1,occ/occR);
    let v=(.22+.78*Math.max(0,dl))*(1-.55*sh)*(1-(MT[i]===cav?.25:.6)*occ);if(MT[i]===cav)v*=.45+.55*Math.max(0,dl);lv[i]=v;
    const c={i,x,y,mat:MT[i],v,sh,nx,ny,fl:F.FL[i],R:rp(MT[i])};if(o.tex)o.tex(c);const R=c.R;v=c.v;
    const bay=SKD.BAY[y&3][x&3]/16-.5;let k=Math.round(Math.max(0,Math.min(1,v))*(R.length-1)+bay*dith);k=Math.max(0,Math.min(R.length-1,k));let col=R[k];
    if(o.post)col=o.post(c,col)||col;out[i]=col}
  // crease where a form tucks under a higher one; lit lip where an edge drops away
  const lipI=o.lip!=null?o.lip:8,fin=out.slice();
  if(o.lips!==false)for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(MT[i]<0||!out[i])continue;const R=rp(MT[i]);
    const up=y>0?i-W:-1,lf=x>0?i-1:-1,jump=(a,b)=>a>=0&&b>=0&&MT[a]>=0&&MT[b]>=0&&HT[a]-HT[i]>4&&HT[a]-HT[i]>2*Math.abs(HT[i]-HT[b])+2;if(jump(up,y<H-1?i+W:-1)||jump(lf,x<W-1?i+1:-1))fin[i]=R[0];
    else if((y<H-1&&MT[i+W]>=0&&HT[i+W]<HT[i]-4&&HT[i]-HT[i+W]>2*Math.abs((up>=0&&MT[up]>=0?HT[up]:HT[i])-HT[i])+2)&&lv[i]>.35&&MT[i]!==cav)fin[i]=R[Math.min(lipI,R.length-2)]}
  // bounce light from the ground along the lower right of each form
  const bw=o.bounceWhere||((x,y)=>x>W*.45||y>H*.6),bI=o.bounce!=null?o.bounce:3;
  if(bI>=0)for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(MT[i]<0||!out[i]||MT[i]===cav||lv[i]>.42)continue;const edge=(x<W-1&&MT[i+1]<0)||(y<H-1&&MT[i+W]<0)||(x<W-2&&MT[i+2]<0)||(y<H-2&&MT[i+2*W]<0);
    if(edge&&bw(x,y)){const R=rp(MT[i]);fin[i]=R[Math.min(R.length-1,bI)]}}
  // outline the silhouette (of the mask, if shading a part)
  const OUT=o.outline||'#1a100c',res=fin.slice(),on=i=>mask?!!mask[i]&&!!fin[i]:!!fin[i];
  if(o.outline!==false)for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*W+x;if(on(i))continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&on(yy*W+xx)){res[i]=OUT;break}}}
  return{px:res,lv}}

// ---------- sink: a heap of earth swallows the base, piled highest against the form ----------
function sdSink(res,F,o){const{W,H,N,MT}=F,h1=SKD.h1,fbm=SKD.fbm,ex=o.exclude||[];let sx0=W,sx1=0;for(let i=0;i<N;i++)if(MT[i]>=0&&!ex.includes(MT[i])){const x=i%W;sx0=Math.min(sx0,x);sx1=Math.max(sx1,x)}
  const mcx=(sx0+sx1)/2+2,mcy=o.cy,mrx=(sx1-sx0)/2+8,mry=o.ry||8,bul=o.bulge!=null?o.bulge:12;
  const top=x=>{const u=(x+.5-mcx)/mrx;if(Math.abs(u)>=1)return 1e9;return mcy-mry*Math.sqrt(1-u*u)-bul*Math.exp(-Math.pow((x-mcx)/38,2))-2.5*fbm(x*.13,3)},
    bot=x=>{const u=(x+.5-mcx)/mrx;return Math.abs(u)>=1?-1e9:mcy+mry*.62*Math.sqrt(1-u*u)};
  const EARTH=o.earth||['#1c140c','#2c2014','#3e2e1c','#524026','#685232','#7e6640','#94784e'],GRASS=o.grass||['#1a3216','#24441c','#2e5424','#3a6a2a','#4a7c32','#5e9a3e'],id=(x,y)=>y*W+x;
  for(let x=0;x<W;x++){const ty=top(x),by=bot(x);if(ty>H)continue;
    for(let k=1;k<=3;k++){const y=Math.floor(ty)-k;if(y>=0&&res[id(x,y)]&&MT[id(x,y)]>=0)res[id(x,y)]=SKD.darken(res[id(x,y)],.62+k*.1)}
    for(let y=Math.max(0,Math.floor(ty));y<H;y++){const i=id(x,y),t=(y-ty)/Math.max(1,by-ty),u=(x+.5-mcx)/mrx;
      if(y>by+2){res[i]=null;continue}
      const edge=Math.min(1,(by+2-y)/4,(1-Math.abs(u))*10),bay=SKD.BAY[y&3][x&3]/16;
      if(edge<bay){res[i]=null;continue}
      let v=.6-.34*t-.22*u+.18*(fbm(x*.3,y*.3)-.5);if(y-ty<1.2)v+=.12;
      const grassy=fbm(x*.11+9,y*.16)>.55||t>.7&&h1(x,y)<.6;let R=grassy?GRASS:EARTH;
      if(!grassy&&h1(x*7,y*3)<.06)R=['#2a2a2c','#44444a','#66666a','#8a8a88','#a8a8a4','#c0beb8','#d6d4ce'];
      let k=Math.round(Math.max(0,Math.min(1,v))*(R.length-1)+(bay-.5)*.5);res[i]=R[Math.max(0,Math.min(R.length-1,k))];MT[i]=5}
    if(h1(x,17)<.55){const hgt=2+Math.floor(h1(x,23)*5),lean=h1(x,29)<.5?0:(h1(x,31)<.5?-1:1);for(let k=0;k<hgt;k++){const y=Math.floor(ty)-1-k,xx=x+(k>hgt*.6?lean:0);if(y>=0&&xx>=0&&xx<W)res[id(xx,y)]=GRASS[Math.min(GRASS.length-1,1+((k+(h1(x,37)*3|0))%4))]}}}
  for(const[rx,ry,r]of[[mcx-mrx*.72,0,4.5],[mcx-mrx*.55,0,2.8],[mcx+mrx*.62,0,4],[mcx+mrx*.78,0,2.6],[mcx+mrx*.08,0,2.4]]){const cy=top(Math.round(rx))+4+r*.3;
    for(let y=Math.floor(cy-r);y<=cy+1;y++)for(let x=Math.floor(rx-r-1);x<=rx+r+1;x++){if(x<0||y<0||x>=W||y>=H)continue;const u=(x+.5-rx)/(r+1),w=(y+.5-cy)/r;if(u*u+w*w>1)continue;
      const R=['#1e1e20','#34343a','#4e4e54','#6a6a6c','#88888a','#a6a6a2'],v=.65-u*.35-w*.45;res[id(x,y)]=(u*u+w*w>.72)?'#1a1614':R[Math.max(0,Math.min(5,Math.round(v*5)))]}}
  return res}
function sdCanvas(px,W,H,x0,y0,w,h){x0=x0||0;y0=y0||0;w=w||W;h=h||H;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),id=g.createImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const col=px[(y+y0)*W+x+x0];if(!col)continue;const k=(y*w+x)*4,v=SKD.hex(col);id.data[k]=v[0];id.data[k+1]=v[1];id.data[k+2]=v[2];id.data[k+3]=255}
  g.putImageData(id,0,0);return c}

// ================= lived in, part two: trees with character, props that belong where they stand, caves and keeps people use, rooms people sit in =================

// ---------- small sprites ----------
const WEB='rgba(226,226,236,.5)';
const LVA={
  fungus:mk(6,4,({R,P})=>{R(0,0,5,1,'#e0bc7a');R(0,1,5,1,'#8a6a3a');R(2,2,4,1,'#d0a868');R(2,3,4,1,'#7a5a30');P(0,0,'#f0d8a0')}),
  glowcap:mk(6,5,({R,P})=>{R(4,2,1,3,'#d8ccb8');R(1,3,1,2,'#d8ccb8');R(3,1,3,1,'#7ae0e8');R(0,2,3,1,'#c070ff');P(4,1,'#e8ffff');P(1,2,'#f0d8ff')}),
  ivyT:mk(7,15,({P})=>{const L=['#2e5a22','#4a7a30','#6ea842','#3a6a2a'];let x=3;for(let y=14;y>=0;y--){P(x,y,'#2a4a1e');if(y%2){P(x-1,y,L[y%4]);P(x+1,y-1,L[(y+1)%4])}if(y%5===0){P(x-2,y,L[2]);P(x+2,y+1,L[0])}if(y%4===0)x+=y%8?1:-1}},false),
  knot:mk(4,5,({R,P})=>{R(0,0,4,5,'#4a3020');R(1,1,2,3,'#120c08');P(1,0,'#7c5636');P(2,0,'#7c5636')},false),
  stub:mk(6,3,({R,P})=>{R(0,1,5,1,K.w1);R(0,0,3,1,K.w1);P(5,0,K.w1);P(0,2,K.w0);P(2,1,K.w2)}),
  nest:mk(9,4,({R,P})=>{R(0,1,9,3,'#7c5636');R(1,0,7,1,'#a07446');for(let x=0;x<9;x+=2)P(x,2,'#5c3e28');P(3,0,'#8ac8f8');P(5,0,'#b8dcf8');P(1,3,'#c49a64');P(7,1,'#c49a64')}),
  birdbox:mk(6,8,({R,P})=>{R(0,2,6,6,K.w3);R(0,2,6,1,K.w4);R(0,0,6,2,K.r1);R(1,0,4,1,K.r2);P(2,4,K.o);P(3,4,K.o);P(2,5,K.o);P(3,5,K.o);R(2,7,2,1,K.w1)}),
  flowers:mk(7,6,({R,P})=>{R(3,2,1,4,K.g0);P(2,3,K.g1);P(4,3,K.g1);P(1,4,K.g1);P(5,4,K.g1);P(1,1,'#e85a6a');P(3,0,'#f0c848');P(5,1,'#f0a0d0');P(2,1,'#fff4f8');P(4,2,'#8a9af8');P(3,4,K.r2)}),
  candles:[0,1].map(f=>mk(8,7,({R,P})=>{R(0,3,2,4,K.b1);R(3,1,2,6,K.b1);R(6,4,2,3,K.b1);P(0,3,'#fff8e8');P(3,1,'#fff8e8');P(6,4,'#fff8e8');R(0,6,8,1,K.b0);
    P(f,2,K.f2);P(3+(1-f),0,K.f2);P(6+f,3,K.f3)})),
  bowl:mk(6,3,({R,P})=>{R(0,1,6,2,K.w2);R(1,0,4,1,K.y1);P(2,0,K.y2);P(4,0,K.y0);R(0,2,6,1,K.w1)}),
  cairn:mk(7,8,({R,P})=>{R(0,6,7,2,K.s1);R(1,4,5,2,K.s2);R(2,2,3,2,K.s1);R(2,0,3,2,K.s3);P(1,6,K.s2);P(2,4,K.s3);P(3,2,K.s2);P(0,7,K.g1);P(5,5,K.g1)}),
  rubble:mk(10,4,({R,P})=>{R(0,2,4,2,K.s1);R(5,1,4,3,K.s2);R(3,3,2,1,K.s0);P(6,1,K.s3);P(1,2,K.s2);P(9,3,K.s1)}),
  sackw:mk(6,8,({R,P})=>{R(0,2,6,6,'#e8e0d0');R(1,1,4,1,'#e8e0d0');R(2,0,2,1,'#d8ccb0');P(2,1,K.w1);R(0,6,6,2,'#c8bca8');P(2,4,'#b8ac98');P(3,4,'#b8ac98')}),
  glowcaps:mk(8,5,({R,P})=>{R(1,3,1,2,'#d8ccb8');R(4,2,1,3,'#d8ccb8');R(6,3,1,2,'#d8ccb8');R(0,2,3,1,'#7ae0e8');R(3,1,3,1,'#c070ff');R(5,2,3,1,'#7ae0e8');P(1,2,'#e8ffff');P(4,1,'#f0d8ff')}),
  logbasket:mk(10,8,({R,P})=>{R(0,3,10,5,K.t1);R(0,3,10,1,K.t2);for(let x=1;x<10;x+=2)R(x,4,1,4,K.t0);const lg=(x,y)=>{R(x,y,3,3,K.w1);P(x+1,y+1,K.w4)};lg(1,1);lg(4,0);lg(6,1)}),
  stool:mk(6,5,({R})=>{R(0,0,6,2,K.w3);R(0,0,6,1,K.w4);R(1,2,1,3,K.w1);R(4,2,1,3,K.w1)}),
  boots:mk(7,5,({R,P})=>{R(0,0,2,4,K.w1);R(0,3,3,2,K.w1);R(4,0,2,4,K.w0);R(4,3,3,2,K.w0);P(0,0,K.w2);P(4,0,K.w1)}),
  rack:mk(12,14,({R,P})=>{R(0,4,1,10,K.w1);R(11,4,1,10,K.w1);R(0,6,12,1,K.w2);R(0,11,12,1,K.w2);for(const x of[3,6,9]){R(x,2,1,12,K.w3);R(x,0,1,2,K.s3)}R(1,7,3,4,K.r1);P(2,8,K.t2)}),
  bones:mk(8,4,({R,P})=>{R(1,1,5,1,K.b1);P(0,0,K.b1);P(0,2,K.b1);P(6,0,K.b1);P(6,2,K.b1);R(3,3,4,1,K.b0);P(2,3,K.b0)}),
  straw:mk(12,3,({R,P})=>{R(1,1,10,2,K.t1);R(3,0,6,1,K.t2);P(0,2,K.t2);P(11,2,K.t0);P(5,1,K.t3);P(8,2,K.t0)},false),
  urn:mk(6,8,({R,P})=>{R(1,2,4,6,K.r1);R(0,3,6,4,K.r1);R(2,0,2,2,K.r1);R(1,0,4,1,K.r2);R(1,3,1,3,K.r2);R(1,5,4,1,K.t1);P(4,6,K.r0)}),
  bedroll:mk(14,5,({R,P})=>{R(0,1,12,4,'#6a5a8e');R(0,1,12,1,'#8a7ab0');R(11,0,3,5,'#5a4a78');P(12,2,'#3a2e52');R(4,1,1,4,K.w1);R(8,1,1,4,K.w1)}),
  spit:mk(12,10,({R,P})=>{R(1,2,1,8,K.w1);R(10,2,1,8,K.w1);P(0,1,K.w1);P(2,1,K.w1);P(9,1,K.w1);P(11,1,K.w1);R(0,2,12,1,K.w2);R(5,3,1,1,K.s1);R(4,4,4,3,K.s0);R(4,4,4,1,K.s1);P(5,5,K.s1)}),
  cobweb:mk(9,9,({P,L})=>{L(0,0,8,8,WEB);L(0,0,8,3,WEB);L(0,0,3,8,WEB);for(const r of[3,6])for(let a=0;a<=8;a++){const t=a/8*Math.PI/2;P(Math.round(Math.cos(t)*r),Math.round(Math.sin(t)*r),WEB)}},false),
  window:[0,1].map(n=>mk(12,10,({R,P})=>{R(0,0,12,10,K.w1);R(1,1,10,7,n?'#1e2840':'#8ab8d8');if(!n){P(2,2,'#e8f8ff');P(3,2,'#e8f8ff');P(2,3,'#e8f8ff');P(8,5,'#c8e8ff')}else{P(3,3,'#c8d8ff');P(8,2,'#8a98c8')}R(5,1,2,7,K.w1);R(1,4,10,1,K.w1);R(0,8,12,2,K.w3);R(0,8,12,1,K.w4)})),
  dog:[0,1].map(f=>mk(13,7,({R,P})=>{const c='#a07446',d='#7c5636';R(1,3,10,4,c);R(2,2-f,7,1+f,c);R(9,2,4,4,c);R(10,1,2,2,d);P(11,4,K.o);P(12,5,K.o);R(0,4,2,2,'#c49a64');R(2,6,8,1,d);R(4,3,3,1,'#c49a64')})),
  mouse:mk(5,3,({R,P})=>{R(1,0,3,2,'#8a8490');P(4,1,'#8a8490');P(3,0,'#e8a4b8');P(4,0,K.o);R(0,2,2,1,'#c8a0a0')},false),
  mousehole:mk(5,4,({R})=>{R(1,0,3,1,'#120c08');R(0,1,5,3,'#120c08')},false),
  keg2:mk(11,12,({R,P})=>{const k=(x,y)=>{R(x,y+1,9,4,K.w2);R(x+1,y,7,6,K.w2);R(x+2,y,1,6,K.s1);R(x+6,y,1,6,K.s1);R(x+1,y+1,7,1,K.w3);P(x+4,y+3,K.w0)};k(0,6);k(1,0)})
};

// ---------- trees: each one gets a little character, hung on it so it sways with it ----------
const TINFO=new WeakMap();
function treeInfo(img){if(img.plain)return null;if(TINFO.has(img))return TINFO.get(img);const w=img.width,h=img.height,d=img.getContext('2d').getImageData(0,0,w,h).data;
  const bark=(x,y)=>{const i=(y*w+x)*4;if(d[i+3]<=20)return false;const s=d[i]+d[i+1]+d[i+2];return s>110&&(s>520||d[i]>d[i+1]&&d[i]>d[i+2]+10)};
  const y=h-4;let best=null;for(let x=0;x<w;x++){if(!bark(x,y))continue;let x1=x;while(x1+1<w&&bark(x1+1,y))x1++;const c=(x+x1)/2;if(!best||Math.abs(c-w/2)<Math.abs(best[0]-w/2))best=[c,(x1-x+1)/2];x=x1}
  let o=null;if(best){const tc=Math.round(best[0]);let yy=y;while(yy>2&&bark(tc,yy-1))yy--;o={w,h,tc,hw:Math.max(1,Math.round(best[1])),tt:yy}}
  TINFO.set(img,o);return o}
let owls=[];
// treeCharacter() lives with the placement rules in 89c_decor.js (R8)
function drawTreeAcc(t){const im=t.img,w=im.width,h=im.height,x0=Math.round(t.x-w/2),y0=Math.round(t.y-h);let q=0,sl=null;if(B.sway){if(im.rig)sl=rigSL(B.sway,t.ph);else{const s=Math.sin(T*1.4+t.ph)*B.sway*wind();q=Math.max(-3,Math.min(3,Math.round(s)))}}
  for(const a of t.acc){const off=sl?rigAccOff(im,a.x,a.y,sl[0],sl[1]):Math.round(q/2*Math.pow(Math.max(0,h-a.y)/h,1.6)),X=x0+a.x+off,Y=y0+a.y;
    if(a.k==='swing'){const sw=Math.sin(T*1.3+t.ph)*2.2*wind(),bx=X+Math.round(sw),by=Y+a.len;ctx.fillStyle='#c8b890';for(let k=0;k<a.len;k++){const xx=X+Math.round(sw*k/a.len);ctx.fillRect(xx,Y+k,1,1);ctx.fillRect(xx+6,Y+k,1,1)}
      ctx.fillStyle=K.o;ctx.fillRect(bx-1,by,9,3);ctx.fillStyle=K.w3;ctx.fillRect(bx,by,7,1);ctx.fillStyle=K.w1;ctx.fillRect(bx,by+1,7,1);continue}
    blit(LVA[a.k],X,Y,a.f);if(a.owl&&1-ambient()>.45&&((T*.6+t.ph)%5)>.15)owls.push([X,Y-3]);if(a.glow)glowAt.push([X,Y-3,'140,230,255',.5])}}

// ---------- props: weathered, rooted, and given the things people leave by them ----------
Object.assign(PKIND,{shrine:{eave:8,str:.8,ivy:1},stone:{eave:99,str:1.25},bell:{eave:99,str:.6},sealdoor:{eave:0,str:.9,ivy:1},tollgate:{eave:0,str:.7},tollinggate:{eave:0,str:.8},torch:{eave:0,str:.5},lamp:{eave:0,str:.45}});
const LV_PW={shrine:[0,6,15,6,.9],bell:[0,4,9,4,.75],stone:[0,2,12,5,.35],sealdoor:[0,5,13,6,.75],tollgate:[0,3,15,7,.9],tollinggate:[0,3,15,7,.85],barricade:[0,3,13,5,.6],torch:[0,2,11,5,.7],shroomP:[0,2,12,5,.4]};
const FOOTK=new Set(['stone','shrine','bell','sealdoor','tollgate','tollinggate','barricade','well','clocktower','mill','totem','sign','board','lamp','cart','stall','shroomP','rotcap']);
let glowAt=[],smokers=[],mice=[],shafts=[];
function kitSpr(k){return LVA[k]||LVS[k]||(k==='broom'?LVS.broom:null)}
function addC(img,x,y,z,o){if(img)clutter.push(Object.assign({img,x,y,z},o||{}))}
function assetsInit(){smokers=[];mice=[];shafts=[];glowAt=[];owls=[];decorPlace();treeCharacter();
  for(const p of props){const im=frameOf(p.img,0);if(FOOTK.has(p.kind)&&im&&!cur.indoor&&B.floor!=='planks')p.foot=footStrip(Math.max(8,im.width-4),((hash(p.tx,p.ty)*991)|0)+3,p.kind==='mill'||p.kind==='sealdoor'||p.kind==='shrine'?'door':'nogap');
    if(p.kind==='shroomP'||p.kind==='lamp'&&B.biome==='shroom')glowAt.push([p.x,p.y-2,'120,220,240',.35,1])}
  const IN=INDOOR[cur.id];if(IN)for(const[x,y]of IN.windows||[]){addC(LVA.window,TX(x),y*TH+1,y*TH-1,{win:1,dp:'R7 window'});shafts.push({x:TX(x),y:y*TH-3})}
  if(IN)for(const[x,y]of IN.sconces||[]){addC(WP.sconce,TX(x),y*TH+2,y*TH-1,{dp:'R7 window'});lamps.push({x:TX(x),y:y*TH-8,k:'w',tx:x,ty:y,r:2})}}
let camp=null;
const INDOOR={millhouse:{rugs:[[4,4,5,2,'#6a3a2a','#d8a030']],windows:[[2,2],[8,2]],sconces:[[4,2],[10,2]],lanes:[[5.5,7,5.5,4]]},
  hall:{rugs:[[7,3,2,7,'#8e2e2a','#d8a030']],windows:[[5,2],[10,2]],lanes:[[7.5,10,7.5,3],[7.5,6,2.5,5],[7.5,6,13,5]],
    stuff:[[2,5,'dog',4,-1],[13,9,'barrel',-4,2],[13,9,'keg',6,3],[1,9,'barrel',6,2]]},
  inn:{rugs:[[13,4,4,3,'#3a5a3a','#c8a060']],windows:[[3,2],[9,2]],lanes:[[8.5,10,8.5,6],[8.5,6,16,3],[8.5,6,3,4]],
    stuff:[[10,2,'keg',0,-7],[10,2,'keg',2,-12],[11,2,'barrel',0,-7],[11,2,'sacks',8,-6]],mice:[8,2]}};

// ---------- the ground under all of it (called after bakeLived) ----------
function bakeAssets(g){const W=MW*TW,H=MH*TH,R=rng(hashStr(cur.id)+313);
  const ring=(cx,cy,rx,ry,fn)=>{const id=g.getImageData(Math.max(0,cx-rx-3)|0,Math.max(0,cy-ry-3)|0,rx*2+6|0,ry*2+6|0),d=id.data,w=id.width,ox=Math.max(0,cx-rx-3)|0,oy=Math.max(0,cy-ry-3)|0;
    for(let y=0;y<id.height;y++)for(let x=0;x<w;x++){const X=ox+x,Y=oy+y,e=((X-cx)/rx)**2+((Y-cy)/ry)**2+(hash(X>>1,Y>>1)-.5)*.5;if(e<1)fn(d,(y*w+x)*4,e,X,Y)}g.putImageData(id,ox,oy)};
  for(const p of props){
    if(p.kind==='rotcap')ring(p.x,p.y-1,30,14,(d,i,e,X,Y)=>{if(e>.75&&BAYER4[(Y&3)*4+(X&3)]+.5<(e-.75)*4)return;const l=(d[i]+d[i+1]+d[i+2])/3;d[i]=d[i]*.25+l*.75;d[i+1]=d[i+1]*.25+l*.75;d[i+2]=d[i+2]*.25+l*.8+6});
    if(p.kind==='torch'){ring(p.x,p.y,12,5,(d,i,e)=>{const k=.55+e*.45;d[i]*=k;d[i+1]*=k;d[i+2]*=k});for(let k=0;k<14;k++){const a=R()*6.283,r=3+R()*10;g.fillStyle=R()<.2?K.f1:R()<.5?'#6a6460':'#2a2420';g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y+Math.sin(a)*r*.42),1,1)}}
    if(p.kind==='mill'){for(let k=0;k<60;k++){const a=R()*6.283,r=Math.sqrt(R())*16;g.fillStyle=R()<.6?'rgba(240,236,224,.8)':'rgba(220,214,200,.6)';g.fillRect(Math.round(p.x+Math.cos(a)*r*1.3),Math.round(p.y+5+Math.sin(a)*r*.4),1,1)}}
    if(p.kind==='shroomP'||p.kind==='lamp'&&B.biome==='shroom')for(let k=0;k<10;k++){const a=R()*6.283,r=6+R()*10;g.fillStyle=R()<.5?'#7ae0e8':'#c070ff';g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y+1+Math.sin(a)*r*.4),1,1)}
    if(p.kind==='shrine')for(let k=0;k<18;k++){g.fillStyle=k%2?'#f8cad6':'#e8a4b8';g.fillRect(Math.round(p.x+(R()-.5)*30),Math.round(p.y+2+R()*8),1,1)}}
  if(camp){ring(camp.x,camp.y+3,10,5,(d,i,e)=>{const k=.35+e*.5;d[i]=d[i]*k+20*(1-e);d[i+1]=d[i+1]*k+18*(1-e);d[i+2]=d[i+2]*k+16*(1-e)});
    for(let k=0;k<9;k++){const a=k/9*6.283,x=Math.round(camp.x+Math.cos(a)*8),y=Math.round(camp.y+3+Math.sin(a)*4);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-1,y+1,3,1);g.fillStyle=K.s2;g.fillRect(x-1,y,3,2);g.fillStyle=K.s3;g.fillRect(x-1,y,1,1)}
    g.fillStyle='#8a8480';for(let k=0;k<14;k++)g.fillRect(Math.round(camp.x+(R()-.5)*10),Math.round(camp.y+3+(R()-.5)*4),1,1);g.fillStyle='#1c1410';g.fillRect(camp.x-4,camp.y+2,8,2);g.fillStyle=K.f1;g.fillRect(camp.x-1,camp.y+2,2,1);g.fillStyle=K.f0;g.fillRect(camp.x+2,camp.y+3,1,1)}
  // puddles and spills where stone floors are walked: forts and caves
  if(B.biome==='cave'||B.biome==='temple'){const isP=new Set(pathTiles.map(p=>p[0]+','+p[1]));for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(map[y][x]!==0||isP.has(x+','+y))continue;const h=hash(x*41+5,y*43+9);
    if(h<.035){const cx=TX(x)+((hash(x,y)*8)|0)-4,cy=y*TH+10,rx=5+((h*100)|0)%4;ring(cx,cy,rx,2.5,(d,i,e)=>{d[i]=d[i]*.4+18;d[i+1]=d[i+1]*.4+26;d[i+2]=d[i+2]*.4+36});g.fillStyle='rgba(180,200,220,.45)';g.fillRect(cx-rx+2,cy-1,3,1)}
    else if(h<.07&&cur.bio==='fort'){for(let k=0;k<8;k++){g.fillStyle=k%2?K.t1:K.t2;g.fillRect(TX(x)+((hash(k,x*y)*20)|0)-10,y*TH+4+((hash(x,k*3+y)*12)|0),2,1)}}}}}

// ---------- rooms: rugs, floors worn in lanes, ash, ale ----------
function bakeIndoor(g){const IN=INDOOR[cur.id];if(!IN)return;const W=MW*TW,H=MH*TH,R=rng(hashStr(cur.id)+7);
  // lanes: planks polished pale where feet go
  const id=g.getImageData(0,0,W,H),d=id.data,wear=new Float32Array(W*H);
  for(const[x0,y0,x1,y1]of IN.lanes||[]){const ax=x0*TW+12,ay=y0*TH+9,bx=x1*TW+12,by=y1*TH+9,L=Math.hypot(bx-ax,by-ay);for(let s=0;s<L;s+=2){const x=ax+(bx-ax)*s/L,y=ay+(by-ay)*s/L;
    for(let yy=-7;yy<=7;yy++)for(let xx=-11;xx<=11;xx++){const X=Math.round(x+xx),Y=Math.round(y+yy);if(X<0||Y<0||X>=W||Y>=H)continue;const e=(xx/11)**2+(yy/7)**2;if(e<1){const i=Y*W+X;wear[i]=Math.max(wear[i],1-e)}}}}
  for(let i=0;i<W*H;i++){const v=wear[i];if(v<.05)continue;const x=i%W,y=(i/W)|0;if(map[(y/TH)|0][(x/TW)|0]===1)continue;if(v*.8>BAYER4[(y&3)*4+(x&3)]+.5){const j=i*4;d[j]=Math.min(255,d[j]*1.1+8);d[j+1]=Math.min(255,d[j+1]*1.08+6);d[j+2]=d[j+2]*1.04+3}}
  g.putImageData(id,0,0);
  for(const[x,y,w,h,c,b]of IN.rugs||[]){const X=x*TW+3,Y=y*TH+3,Wd=w*TW-6,Hd=h*TH-6;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X+1,Y+2,Wd,Hd);g.fillStyle=c;g.fillRect(X,Y,Wd,Hd);
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X,Y,Wd,2);g.fillRect(X,Y+Hd-2,Wd,2);g.fillRect(X,Y,2,Hd);g.fillRect(X+Wd-2,Y,2,Hd);g.fillStyle=b;g.fillRect(X+3,Y+3,Wd-6,1);g.fillRect(X+3,Y+Hd-4,Wd-6,1);g.fillRect(X+3,Y+3,1,Hd-6);g.fillRect(X+Wd-4,Y+3,1,Hd-6);
    for(let yy=Y+7;yy<Y+Hd-6;yy+=8)for(let xx=X+7;xx<X+Wd-6;xx+=8){g.fillStyle=b;g.fillRect(xx+1,yy,1,1);g.fillRect(xx,yy+1,3,1);g.fillRect(xx+1,yy+2,1,1);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(xx+1,yy+1,1,1)}
    g.fillStyle='#d8ccb0';const fr2=w>=h;for(let k=0;k<(fr2?Hd:Wd);k+=2){if(fr2){g.fillRect(X-2,Y+k,2,1);g.fillRect(X+Wd,Y+k,2,1)}else{g.fillRect(X+k,Y-2,1,2);g.fillRect(X+k,Y+Hd,1,2)}}
    for(let k=0;k<Wd*Hd/30;k++){g.fillStyle='rgba(255,240,220,.07)';g.fillRect(X+4+((R()*(Wd-8))|0),Y+4+((R()*(Hd-8))|0),1,1)}}
  for(const p of props){if(p.kind==='hearth'){for(let k=0;k<30;k++){g.fillStyle=R()<.15?'#3a2a20':R()<.5?'#8a8480':'#5a5450';g.fillRect(Math.round(p.x+(R()-.5)*20),Math.round(p.y+1+R()*7),1,1)}}
    if(p.kind==='table'&&hash(p.tx,p.ty)<.6){g.fillStyle='rgba(40,20,8,.22)';g.beginPath();g.ellipse(p.x+((hash(p.tx*3,p.ty)*10)|0)-5,p.y+3,5,2,0,0,6.283);g.fill()}}
  for(let k=0;k<40;k++){const x=(R()*W)|0,y=(R()*H)|0;if(map[(y/TH)|0][(x/TW)|0]===1)continue;g.fillStyle=R()<.5?'rgba(0,0,0,.18)':'rgba(255,230,180,.1)';g.fillRect(x,y,2+((R()*3)|0),1)}}

// ---------- living bits: campfire smoke, a mouse, light through the windows, glows, owls ----------
function assetsUpdate(dt){const wd=wind();
  for(const s of smokers){s.st-=dt;if(s.st>0)continue;s.st=.5+fr()*.4;if(puffs.length<160)puffs.push({x:s.x+(fr()-.5)*3,y:s.y,vx:(fr()-.5)*2,vy:-5-fr()*2,t:0,life:2.6+fr(),r:1,dark:false,ph:fr()*6});
    if(fr()<.3)amb.push({x:s.x+(fr()-.5)*4,y:s.y,t:0,ph:fr()*6,s:1,vx:(fr()-.5)*6+wd*2,vy:-12-fr()*10,life:.7+fr()*.5,c:fr()<.5?'#ffb040':'#ff6a20',glow:1})}
  for(const m of mice){if(!m.on){m.t-=dt;if(m.t<=0&&!combat){m.on=1;m.dir=fr()<.5?-1:1;m.x=m.hx;m.go=40+fr()*60;m.back=0}continue}
    const near=alive().some(h=>Math.abs(wx(h)-m.x)<26&&Math.abs(wy(h)-m.y)<20);if(near)m.back=1;
    const sp=m.back?70:(Math.sin(T*9)>-.3?34:0);if(!m.back){m.x+=m.dir*sp*dt;m.go-=sp*dt;if(m.go<=0)m.back=1}else{const dx=m.hx-m.x;m.x+=Math.sign(dx)*Math.min(Math.abs(dx),sp*dt);if(Math.abs(dx)<1){m.on=0;m.t=6+fr()*10}}
    const tx=Math.floor(m.x/TW),ty=Math.floor(m.y/TH);if(!inb(tx,ty)||map[ty][tx]===1){m.back=1}}}
function drawMice(){for(const m of mice)if(m.on){const dir=m.back?Math.sign(m.hx-m.x)||1:m.dir;blit(LVA.mouse,Math.round(m.x),Math.round(m.y)+1,dir<0)}}
function drawLightLV(){// additive pass: window light by day, glowing caps, campfire embers
  if(shafts.length){const dl=dayLight();if(dl>.35){const a=(dl-.35)*.28,warm=minuteOf()%1440>16*60;for(const s of shafts){const g=ctx.createLinearGradient(s.x,s.y,s.x+20,s.y+70);g.addColorStop(0,'rgba('+(warm?'255,200,130':'255,240,200')+','+a+')');g.addColorStop(1,'rgba(255,230,180,0)');ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(s.x-5,s.y);ctx.lineTo(s.x+5,s.y);ctx.lineTo(s.x+36,s.y+72);ctx.lineTo(s.x+14,s.y+72);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,240,210,'+(a*2.4)+')';for(let i=0;i<5;i++){const k=((T*.05+i*.21+s.x*.01)%1),x=s.x+k*24+Math.sin(T*.7+i*2)*4,y=s.y+k*62;ctx.fillRect(Math.round(x),Math.round(y),1,1)}}}}
  for(const[x,y,rgb,a,big]of glowAt){const tx=Math.floor(x/TW),ty=Math.floor(y/TH);if(!inb(tx,ty)||!seen[ty][tx])continue;ctx.globalAlpha=a*(.75+.25*Math.sin(T*2+x));const im=glowOf(rgb),s=big?28:14;ctx.drawImage(im,x-s/2,y-s/2,s,s)}
  for(const c of clutter)if(c.glow){const tx=Math.floor(c.x/TW),ty=Math.floor(c.y/TH);if(!inb(tx,ty)||!seen[ty][tx])continue;ctx.globalAlpha=.45+.15*Math.sin(T*2.2+c.x);const im=glowOf(c.glow);ctx.drawImage(im,c.x-8,c.y-12,16,16)}
  ctx.globalAlpha=1;glowAt=glowAt.filter(g=>g[4])}
function drawOwls(){for(const[x,y]of owls){ctx.fillStyle='#f8e070';ctx.fillRect(x-1,y,1,1);ctx.fillRect(x+1,y,1,1)}owls=[]}

// ---------- trees, rebuilt as rigs: a trunk that never moves and leaf clumps that do ----------
// The reference trees are built from big flat-bottomed domes stacked in tiers over a dark hollow full of limbs.
// Each tree is modelled with SKULL DEPTH (89a_depth.js): the trunk, roots, limbs and hollow, and every leaf dome with
// its leaf clumps, are raised forms in one height field and lit together, so the crown casts shadow on the trunk,
// front domes darken the seams of the ones behind, and every clump has a lit lip and a dark crease.
// Wind moves a clump at a time by a whole pixel, never a slice of rows, so outlines never tear.
// A rigged tree is a normal canvas (the tree at rest, for shadows, hit tests and colour sampling) with .rig on it.
function tlay(W,H){return{W,H,d:new Uint8ClampedArray(W*H*4)}}
// a layer cropped to what was painted, with a mask so the wind can ask which clump a point belongs to
function tpart(L){let x0=L.W,y0=L.H,x1=-1,y1=-1;for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++)if(L.d[(y*L.W+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1,c=document.createElement('canvas');c.width=w;c.height=h;const id=c.getContext('2d').createImageData(w,h),m=new Uint8Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const si=((y+y0)*L.W+x+x0)*4,di=(y*w+x)*4;for(let k=0;k<4;k++)id.data[di+k]=L.d[si+k];m[y*w+x]=L.d[si+3]?1:0}
  c.getContext('2d').putImageData(id,0,0);return{c,x:x0,y:y0,w,h,m}}
function tcanvas(L){const c=document.createElement('canvas');c.width=L.W;c.height=L.H;const id=c.getContext('2d').createImageData(L.W,L.H);id.data.set(L.d);c.getContext('2d').putImageData(id,0,0);return c}
function pxLayer(px,W,H){const L=tlay(W,H);for(let i=0;i<px.length;i++)if(px[i]){const v=SKD.hex(px[i]);L.d[i*4]=v[0];L.d[i*4+1]=v[1];L.d[i*4+2]=v[2];L.d[i*4+3]=255}return L}

// ---------- the rig ----------
const RIG_N=24;
function rigTree(W,H,tc,parts,info){const ps=[];for(const p of parts){const q=tpart(p.L);if(q)ps.push(Object.assign(q,{wt:p.w,ph:p.ph,gph:p.gph}))}
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(tc,0,0);for(const p of ps)g.drawImage(p.c,p.x,p.y);
  c.rig={W,H,trunk:tc,parts:ps,poses:new Map()};if(info&&typeof TINFO!=='undefined')TINFO.set(c,Object.assign({w:W,h:H},info));return c}
// SKULL DEPTH for a rig: the trunk field and every clump's field are lit as one, then each is cut out with its own outline
function depthRig(W,H,trunk,parts,o,info){const C=sdCopy(trunk);
  for(const p of parts){const F=p.F;for(let i=0;i<F.N;i++)if(F.MT[i]>=0&&F.HT[i]>C.HT[i]){C.HT[i]=F.HT[i];C.MT[i]=F.MT[i];C.NX[i]=F.NX[i];C.NY[i]=F.NY[i];C.FL[i]=F.FL[i]}}
  const X=sdCopy(C),own=(F,oo)=>{const m=new Uint8Array(F.N),ix=[];for(let i=0;i<F.N;i++)if(F.MT[i]>=0){m[i]=1;ix.push(i);X.HT[i]=F.HT[i];X.MT[i]=F.MT[i];X.NX[i]=F.NX[i];X.NY[i]=F.NY[i];X.FL[i]=F.FL[i]}
    const px=sdShade(X,Object.assign({},o,oo,{mask:m})).px;for(const i of ix){X.HT[i]=C.HT[i];X.MT[i]=C.MT[i];X.NX[i]=C.NX[i];X.NY[i]=C.NY[i];X.FL[i]=C.FL[i]}return pxLayer(px,W,H)};
  return rigTree(W,H,tcanvas(own(trunk,o.trunk||{})),parts.map(p=>({L:own(p.F,o.part||{}),w:p.w,ph:p.ph,gph:p.gph})),info)}
// where a clump is at this step of the wind: a gust envelope crosses the tree left to right, and inside it the clump
// flicks a pixel back and forth, lifting a pixel at the far end of a swing like a branch springing up
function rigOff(p,s,l){if(!l)return[0,0];const th=6.2832*s/RIG_N,env=.5+.5*Math.sin(th+p.gph),v=Math.sin(3*th+p.ph);
  const dx=Math.round(l*p.wt*env*v*1.2);return[dx,(l>=1&&p.wt>.55&&env>.65&&v>.82)?-1:0]}
function rigSL(amp,ph){const l=Math.max(0,Math.min(2,Math.round(amp*wind()*.55)));return[((Math.floor(T*5+ph*3.8)%RIG_N)+RIG_N)%RIG_N,l]}
function rigPose(img,s,l){const r=img.rig;if(!l)return null;const k=s*3+l;let c=r.poses.get(k);if(c)return c;
  c=document.createElement('canvas');c.width=r.W+4;c.height=r.H+1;const g=c.getContext('2d');g.drawImage(r.trunk,2,1);
  for(const p of r.parts){const o=rigOff(p,s,l);g.drawImage(p.c,2+p.x+o[0],1+p.y+o[1])}r.poses.set(k,c);return c}
function rigBlit(img,cx,by,amp,ph){const[s,l]=rigSL(amp,ph),c=rigPose(img,s,l);if(!c){blit(img,cx,by);return}ctx.drawImage(c,Math.round(cx-img.width/2)-2,Math.round(by-img.height)-1)}
// which clump (if any) a point on the tree hangs from, and where that clump is now
function rigAccOff(img,ax,ay,s,l){const r=img.rig;if(!r||!l)return 0;for(let i=r.parts.length-1;i>=0;i--){const p=r.parts[i],x=ax-p.x,y=ay-p.y;if(x>=0&&y>=0&&x<p.w&&y<p.h&&p.m[y*p.w+x])return rigOff(p,s,l)[0]}return 0}

// ---------- materials: 0 leaves, 1 bark, 2 snow, 4 the hollow ----------
const TPAL={
  blossom:{leaf:SKD.ramp(['#5a2238','#9a4a68','#cc7a94','#e898b0','#f6c0cc','#fde6ea'],9),ol:'#3a1c26'},
  leaf:{leaf:SKD.ramp(['#101c0c','#26401c','#44642e','#64843e','#88a656','#b8cc84'],9),ol:'#121a0c'},
  shade:{leaf:SKD.ramp(['#0a0810','#1a1622','#2a2434','#3c3448','#544a62','#706684'],9),ol:'#08060c'}};
const TBARK={blossom:SKD.ramp(['#1c1012','#3a2424','#5a3a34','#7c5446','#9a6e58'],8),leaf:SKD.ramp(['#1a120c','#382618','#5a3e26','#7a5634','#9a7448'],8),
  shade:SKD.ramp(['#140e12','#2c2026','#4a3634','#66504a','#80685e'],8),burnt:SKD.ramp(['#140404','#2e0c0a','#4e1812','#72261a','#963a24','#b4522e'],8),pine:SKD.ramp(['#160e0a','#2e1e14','#4c3220','#6a4a30','#886242'],8)};
const THOL=SKD.ramp(['#080406','#160c12','#24161c','#32202a'],6);
const treeTex=seed=>c=>{const{x,y}=c,h=SKD.h1;
  if(c.mat===1){if(h(x*3+seed,(y/3)|0)<.2)c.v*=.7;c.v*=.92+.16*SKD.fbm(x*.4,y*.15)}
  else if(c.mat===0){const r=h(x*7+seed,y*13);if(r<.13)c.v+=c.v>.45?.2:-.14;else if(r>.95&&c.v>.5)c.v=1.15;c.v*=.94+.12*SKD.fbm(x*.3+seed,y*.3)}};
const tshade=(kind,seed,extra)=>Object.assign({ramps:{0:TPAL[kind]?TPAL[kind].leaf:null,1:TBARK[kind]||TBARK.leaf,4:THOL},cavity:4,lip:7,tex:treeTex(seed),
  trunk:{outline:'#1a1010'},part:{outline:TPAL[kind]?TPAL[kind].ol:'#1a1010'}},extra||{});
// trunk, roots and limbs into a dark hollow; returns the field and where the crown sits
function trunkField(W,H,cx,cb,tw,lean,nl,w,R,o){o=o||{};const F=sdField(W,H),base=H-2;
  const hk=o.hollowK||1;sdAll(F,(x,y)=>{const u=(x-cx)/(w*.29*hk),v=(y-(cb-4))/(6*Math.min(1,hk+.2));return u*u+v*v<=1?[-3,0,-.3]:null},4);
  const tops=o.twin?[lean-w*.14,lean+w*.14]:[lean];
  for(const tl of tops){const tw2=o.twin?tw*.72:tw;sdTube(F,t=>[cx-tw*.15+(tl+tw*.15)*t*(o.twin?1:1)+(o.twin?Math.sin(t*2.4)*tl*.0:0),base-(base-(cb-2))*t],t=>tw2*(1-.2*t)+(t<.15?(.15-t)*14:0),2,1)}
  if(o.knot){const ky=base-(base-cb)*(.4+R()*.2),kx=cx+lean*.4+(R()-.5)*tw*.3;sdPut(F,kx-3,ky-4,kx+4,ky+5,sdSocket(F,kx,ky,Math.max(1.3,tw*.22),Math.max(1.8,tw*.32),4),4,'cut')}
  for(const sd of[-1,1])sdTube(F,t=>[cx+sd*(tw*.3+t*(tw*.25+3+R()*.01)),base-3+t*3],t=>2.6-1.4*t,1.5,1);
  sdTube(F,t=>[cx+.5+t*(R()-.5)*.1,base-2+t*2.5],t=>2-t,1.2,1);
  for(let i=0;i<nl;i++){const s=nl===1?0:i/(nl-1)-.5,mx=cx+tops[Math.min(tops.length-1,Math.floor((i/nl)*tops.length))],ex=mx+s*w*.4+(R()-.5)*4,ey=cb-6-R()*5;
    sdTube(F,t=>[mx+(ex-mx)*t,cb-(cb-ey)*t],t=>tw*.7*(1-t)+1.6*t,3.5,1);
    if(R()<.7){const bx=(mx+ex)/2,by=cb-3,fx=ex+(s<0?-4:4),fy=ey-3;sdTube(F,t=>[bx+(fx-bx)*t,by+(fy-by)*t],t=>1.6-.6*t,3.5,1)}}
  return F}
// a broad tree: three tiers of lumpy domes, each carrying a few leaf clumps; front tiers stand nearer the viewer
function domeTree(seed,w,h,kind,opt={}){const R=rng(seed*977+w*31+h),W=w+4,H=h+2,cx=W/2;
  const cb=Math.round(h*(opt.cb||.64)),tw=opt.tw||Math.max(4,Math.round(w/11)),lean=(R()-.5)*3;
  const trunk=trunkField(W,H,cx,cb,tw,lean+(opt.shift||0)*.35,opt.limbs||(w>50?3:2),w,R,opt);
  const parts=[],tiers=opt.tiers||[[.46,2+R(),.22],[.84,3.4+R()*1.4,.2],[.62,2.5+R()*1.4,.18]],top=opt.top||2,rnd=opt.round||.82;
  tiers.forEach(([span,nf,rr],ti)=>{const n=Math.max(1,Math.round(nf)),sp=w*span;
    for(let i=0;i<n;i++){const t=n===1?0:i/(n-1)-.5;let x=cx+t*sp+(R()-.5)*w*.08+(opt.shift||0)*(ti+1)/3,rx=w*rr*(.88+R()*.26);rx=Math.min(rx,(x-1.5)/1.18,(W-2.5-x)/1.18);if(rx<w*rr*.7){rx=w*rr*.7;x=Math.max(rx*1.18+1.5,Math.min(W-2.5-rx*1.18,x))}
      const ry=rx*rnd,fl=opt.fl||.7;let y=ti===0?top+ry*1.15+R()*2:ti===1?top+(cb-top)*.6+(R()-.5)*3:cb-ry*fl*.6+Math.abs(t)*3;y=Math.max(y,top+ry*1.15);
      const F=sdField(W,H),base=6+ti*5+(R()-.5)*1.5;sdLump(F,{cx:x,cy:y,rx,ry,fl,nb:3+((R()*3)|0),amp:opt.amp||.08,seed:(seed*13+ti*7+i)|0,base,hgt:ry*1.3,mat:0});
      // leaf clumps on the dome: each a small raised lump, mostly on the lit upper half
      const nc=3+((R()*3)|0);for(let k=0;k<nc;k++){const a=-Math.PI*(.1+.8*R()),d=R()*.7,bx=x+Math.cos(a)*rx*d,by=y+Math.sin(a)*ry*d*.9+ry*.15,br=rx*(.28+R()*.18);sdPut(F,bx-br-1,by-br-1,bx+br+2,by+br+2,sdBump(bx,by,br,br*.75,2.2+R()*1.6,.5),-1,'add')}
      // fruit or pods hang from the front of the lower domes
      if(opt.fruit&&ti>0){const nf2=Math.round(opt.fruit*(ti===2?1.3:.7)*(.6+R()*.8));for(let k=0;k<nf2;k++){const a=Math.PI*(.05+.9*R()),bx=x+Math.cos(a)*rx*.75*R(),by=y+Math.sin(a)*ry*.5*R()+1;sdPut(F,bx-3,by-3,bx+4,by+4,sdBump(bx,by,1.4,1.4,2.5,.7),3,'add')}}
      parts.push({F,w:[1,.8,.5,.4][ti]||.4,ph:x*.21+R()*1.2,gph:-x*.09})}});
  const sh=tshade(kind,seed);if(opt.pal){sh.ramps[0]=opt.pal.leaf;sh.part.outline=opt.pal.ol}if(opt.bark)sh.ramps[1]=opt.bark;if(opt.fruitRamp)sh.ramps[3]=opt.fruitRamp;
  return depthRig(W,H,trunk,parts,sh,{tc:Math.round(cx),hw:Math.round(tw/2),tt:cb})}
const blossomTree=(seed,w,h)=>domeTree(seed,w,h,'blossom');
const leafTree=(seed,w,h)=>domeTree(seed,w,h,'leaf',{round:.84,fl:.72,amp:.07,cb:.6,tiers:[[.4,2,.25],[.7,2+((seed*7)%2),.23],[.4,1+((seed*3)%2),.21]]});
const shadeTree=(seed,w,h)=>domeTree(seed,w,h,'shade',{round:.82,fl:.75,amp:.14,cb:.58,tiers:[[.46,2,.24],[.8,3,.21],[.55,2,.19]]});
// a snow pine: drooping ragged tiers, upper tiers nearer the viewer than the skirt they overhang; snow is a raised
// crust on each tier's upper surface, so it casts its own shadow onto the needles below
function snowPine(seed,w,h,po){po=po||{};const snowK=po.snow!=null?po.snow:1,lean=po.lean||0;const R=rng(seed*131+h),W=w+4,H=h+2,X=W/2,base=H-2,trunk=sdField(W,H);
  sdTube(trunk,t=>[X,base-10*t],t=>5-t+(t<.2?(.2-t)*10:0),1,1);for(const sd of[-1,1])sdTube(trunk,t=>[X+sd*(1.5+3*t),base-2+2*t],t=>2.2-1.2*t,.8,1);
  const n=Math.max(3,Math.floor((h-8)/(po.gap||8))),parts=[];
  for(let t=n-1;t>=0;t--){const F=sdField(W,H),top=2+t*((h-17)/n),th=10+t*1.6,hb=Math.min(w/2-1.5,4+t*(w/2-4)/Math.max(1,n-1)+(R()-.5)*1.5),bot=top+th,Xt=X+(R()-.5)*1.6+lean*(n-1-t)/Math.max(1,n-1)*-1+lean,bh=4+(n-1-t)*3;
    const hw=y=>Math.max(.5,hb*Math.pow(Math.max(0,(y-top)/th),1.25));
    sdAll(F,(x,y)=>{if(y<top||y>bot+3)return null;const half=hw(Math.min(y,bot)),u=(x-Xt)/Math.max(1,half);if(Math.abs(u)>1)return null;
      const tip=(Math.floor(x-.5+t*2+seed)%3===0)?1:0,hem=bot-2+2*u*u+tip;if(y-.5>hem)return null;const f=(y-top)/th;
      return[bh+(1-Math.abs(u))*hb*.35+f*2-(SKD.h1(Math.floor(x)*5,Math.floor(y))<.15?1:0),u*.75,-.5+.65*f]},0);
    // snow on the upper surface, thicker toward the middle
    for(let x=0;x<W;x++){let y0=-1;for(let y=0;y<H;y++)if(F.MT[y*W+x]>=0){y0=y;break}if(y0<0)continue;const u=Math.abs(x+.5-Xt)/hb;if(u>.92||snowK<=0||(po.patchy&&SKD.fbm(x*.25+t*3,seed)<.45))continue;
      const d=Math.max(1,Math.round((1.6+2.2*(1-u))*snowK+(SKD.h1(x*3+t,seed)-.5)*1.6));for(let k=0;k<d;k++){const i=(y0+k)*W+x;if(F.MT[i]<0)break;F.MT[i]=2;F.HT[i]+=2.2;F.NY[i]=-.75+k*.2}}
    parts.push({F,w:Math.max(.3,1-t/n*.75),ph:t*1.7+R(),gph:-t*.5})}
  const tex=c=>{if(c.mat===0){if(SKD.h1(c.x,c.y*3+seed)<.18)c.v*=.78}else if(c.mat===1)treeTex(seed)(c)};
  return depthRig(W,H,trunk,parts,{ramps:{0:po.needles||SKD.ramp(['#081614','#14302c','#22483f','#346454','#4e8270','#76a492'],8),1:TBARK.pine,2:SKD.ramp(['#4a5a74','#7a8aa8','#aebcd2','#dce6f0','#ffffff'],8),4:THOL},
    cavity:4,lip:6,tex,trunk:{outline:'#1a1010'},part:{outline:'#0c1a1a'}},{tc:Math.round(X),hw:2,tt:base-10})}
// a burnt, gnarled tree: a thick twisting trunk on roots, crooked limbs as tubes that thin to twigs, embers in the cracks
function gnarlTree(seed,w,h,go){go=go||{};const R=rng(seed*71+w),W=w+4,H=h+2,cx=W/2,base=H-2,trunk=sdField(W,H),parts=[];
  for(const sd of[-1,1])sdTube(trunk,t=>[cx+sd*(2+t*(4+R()*.01+2)),base-4+t*4],t=>3.2-2*t,1,1);
  const mid=[cx+(R()-.5)*4,base-h*.4];sdTube(trunk,t=>[cx+(mid[0]-cx)*t+Math.sin(t*3)*1.2,base-(base-mid[1])*t],t=>6.5-2*t,2,1);
  const br=(F,x,y,a,len,wd,d)=>{const kx=x+Math.cos(a)*len*.5+(R()-.5)*2.5,ky=y+Math.sin(a)*len*.5,a2=a+(R()-.5)*.6,ex=kx+Math.cos(a2)*len*.5,ey=ky+Math.sin(a2)*len*.5;
    sdTube(F,t=>t<.5?[x+(kx-x)*t*2,y+(ky-y)*t*2]:[kx+(ex-kx)*(t-.5)*2,ky+(ey-ky)*(t-.5)*2],t=>Math.max(1,wd*(1-.4*t)),3+d,1);
    if(d>0){br(F,ex,ey,a-.45-R()*.35,len*.7,Math.max(1,wd*.65),d-1);br(F,ex,ey,a+.45+R()*.35,len*.7,Math.max(1,wd*.65),d-1)}else{const i=Math.round(ey-1)*W+Math.round(ex);if(F.MT[i]>=0)F.FL[i]=1}};
  if(go.hollow)sdPut(trunk,mid[0]-4,base-h*.3-5,mid[0]+5,base-h*.3+5,sdSocket(trunk,cx+(mid[0]-cx)*.6,base-h*.25,1.6,2.6,4),4,'cut');
  const ang=go.limbs===2?[-Math.PI/2-.55,-Math.PI/2+.6]:go.limbs===4?[-Math.PI/2-.9,-Math.PI/2-.3,-Math.PI/2+.3,-Math.PI/2+.9]:[-Math.PI/2-.7,-Math.PI/2+.05,-Math.PI/2+.75];
  for(const a0 of ang){if(go.snap&&Math.abs(a0+Math.PI/2)<.4){sdTube(trunk,t=>[mid[0],mid[1]-h*.08*t],t=>4.5-t,3,1);continue}const a=a0+(R()-.5)*.5,len=h*.15,ex=mid[0]+Math.cos(a)*len,ey=mid[1]+Math.sin(a)*len;
    sdTube(trunk,t=>[mid[0]+(ex-mid[0])*t,mid[1]+(ey-mid[1])*t],t=>4-1*t,3,1);const F=sdField(W,H);br(F,ex,ey,a+(R()-.5)*.3,h*.17,2.4,2);parts.push({F,w:.5,ph:ex*.3,gph:-ex*.09})}
  const wood=go.bark||TBARK.burnt,edge=go.ol||'#140806',post=(c,col)=>{if(c.mat!==1||go.bark)return;if(c.fl)return'#f4a050';if(SKD.h1(c.x*11+seed,c.y*7)<.035&&c.v>.3)return'#e86a2a';};
  const o={ramps:{0:wood,1:wood,4:THOL},cavity:4,lip:6,tex:treeTex(seed),post,trunk:{outline:edge},part:{outline:edge}};
  return depthRig(W,H,trunk,parts,o,{tc:Math.round(cx),hw:3,tt:Math.round(mid[1])})}

// ---------- variants: every tree in a pool is a different individual ----------
// a variant index picks shape, size, palette, bark and extras from weighted families, the same every load
const TV={
  blossom:[[5,{leaf:TPAL.blossom.leaf,ol:'#3a1c26'}],[2,{leaf:SKD.ramp(['#6a4050','#a07484','#cca0ae','#e6c4cc','#f6e2e6','#fff8fa'],9),ol:'#3e2630'}],
    [2,{leaf:SKD.ramp(['#4a1028','#80264c','#b04470','#d46890','#ec98b4','#fcd0de'],9),ol:'#2e0a18'}],[1,{leaf:SKD.ramp(['#5a2a26','#94503e','#c87a5e','#e8a07c','#f6c4a4','#fee6d4'],9),ol:'#341814'}],
    [1,{leaf:SKD.ramp(['#2e2240','#5a4478','#8668a6','#a88cc6','#c8b4e0','#ece2f8'],9),ol:'#1c1428'}]],
  leaf:[[4,{leaf:TPAL.leaf.leaf,ol:'#121a0c'}],[3,{leaf:SKD.ramp(['#14240c','#2c4a18','#4c742c','#72983c','#a0c058','#d0e490'],9),ol:'#0e1808'}],
    [2,{leaf:SKD.ramp(['#0c1a0e','#1c3420','#2e5032','#466c44','#62885a','#8eaa7e'],9),ol:'#08120a'}],[2,{leaf:SKD.ramp(['#1a1c0a','#34381a','#545a2a','#76783a','#9c9a50','#c8c07a'],9),ol:'#121408'}],
    [1,{leaf:SKD.ramp(['#2a1006','#5a2410','#8c4018','#bc6a22','#e09a34','#f4cc6a'],9),ol:'#1e0a04'}],[1,{leaf:SKD.ramp(['#240a08','#4e1a12','#7a2e1c','#a4462a','#c86a3a','#e49a60'],9),ol:'#1a0604'}]],
  shade:[[4,{leaf:TPAL.shade.leaf,ol:'#08060c'}],[2,{leaf:SKD.ramp(['#06080e','#10162a','#1c2640','#2c3a58','#44547a','#64769c'],9),ol:'#04060c'}],
    [2,{leaf:SKD.ramp(['#0e0610','#22102a','#361a40','#4c2a58','#663e74','#865a94'],9),ol:'#08040a'}],[1,{leaf:SKD.ramp(['#080c0a','#121c16','#1e2c22','#2c3e30','#3e5442','#566e58'],9),ol:'#040806'}]]};
const TV_BARK=[[5,null],[2,SKD.ramp(['#16141a','#2c2a30','#46444a','#625e62','#827c7c'],8)],[2,SKD.ramp(['#120a08','#261810','#3e2a1c','#58402a','#74583a'],8)]];
const FRUIT={apple:SKD.ramp(['#2a0606','#6a1010','#a82420','#d8483a','#f4907a','#ffd0c4'],7),pear:SKD.ramp(['#2a2006','#5a4810','#927a20','#c4aa38','#e8d66a','#fff4b0'],7),
  pod:SKD.ramp(['#06222a','#0e4a58','#1e8494','#46c2d0','#96eef4','#e8ffff'],7),berry:SKD.ramp(['#1a0618','#4a1040','#7a2068','#aa3c94','#d470c0','#f4b8e8'],7)};
const tvPick=(R,list)=>{let tot=0;for(const[w]of list)tot+=w;let r=R()*tot;for(const[w,v]of list){if((r-=w)<0)return v}return list[0][1]};
// the shapes a crowned tree can take: tier layouts, as [span, domes, dome radius] from the back tier forward
const TSHAPE=[[5,'broad'],[3,'round'],[2,'tall'],[2,'lopsided'],[1,'twin'],[2,'sapling'],[1,'old']];
function crownedVariant(kind,i,big){const R=rng(i*7919+kind.length*131+(big?17:3)),shape=tvPick(R,TSHAPE),pal=tvPick(R,TV[kind]),bark=tvPick(R,TV_BARK);
  const o={pal,bark:bark||undefined},sd=i*37+kind.length*5+1;let w=Math.round((big?54:46)+R()*(big?16:10)),h=Math.round(w*(.86+R()*.12));
  if(kind==='leaf')Object.assign(o,{round:.84,fl:.72,amp:.07,cb:.6});if(kind==='shade')Object.assign(o,{round:.82,fl:.75,amp:.14,cb:.58});
  if(shape==='round'){o.tiers=[[.36,2,.27],[.62,2+(R()<.5?1:0),.25],[.3,1,.22]];w=Math.round(w*.88);o.hollowK=.75}
  if(shape==='tall'){o.tiers=[[.3,1,.26],[.46,2,.25],[.56,2,.23],[.5,2,.2]];o.cb=.7;h=Math.round(h*1.18);w=Math.round(w*.8)}
  if(shape==='lopsided'){o.shift=(R()<.5?-1:1)*w*.12}
  if(shape==='twin'){o.twin=1;o.tiers=[[.62,3,.2],[.9,4,.18],[.7,3,.16]];w=Math.round(w*1.12)}
  if(shape==='sapling'){w=Math.round(28+R()*8);h=Math.round(w*1.15);o.tiers=[[.3,1,.3],[.5,2,.27]];o.tw=3;o.limbs=1;o.cb=.62;o.hollowK=.45}
  if(shape==='old'){w=Math.round(w*1.15);h=Math.round(w*.82);o.tw=Math.round(w/8);o.knot=1;o.limbs=3}
  if(shape!=='sapling'&&R()<.3)o.knot=1;
  if(kind==='leaf'&&R()<.35){o.fruit=4+R()*4;o.fruitRamp=R()<.6?FRUIT.apple:R()<.5?FRUIT.pear:FRUIT.berry}
  if(kind==='shade'&&R()<.45){o.fruit=3+R()*4;o.fruitRamp=FRUIT.pod}
  return domeTree(sd,w,h,kind,o)}
function pineVariant(i){const R=rng(i*4271+9),k=R(),h=Math.round(k<.2?36+R()*8:k<.75?48+R()*10:60+R()*8),w=Math.round(h*(.62+R()*.2));
  const po={snow:tvPick(R,[[4,1],[2,1.4],[2,.6],[1,.3]]),lean:(R()-.5)*3,gap:R()<.25?10:8,patchy:R()<.25,
    needles:tvPick(R,[[4,null],[2,SKD.ramp(['#0a1410','#16281e','#24402e','#365a40','#4e7656','#709a76'],8)],[1,SKD.ramp(['#0c1418','#1a2a32','#28404a','#3a5862','#527680','#7a9ca4'],8)]])||undefined};
  return snowPine(i*13+2,w,h,po)}
function gnarlVariant(i){const R=rng(i*811+5),h=Math.round(34+R()*14),w=Math.round(h*(.8+R()*.25));
  return gnarlTree(i*11+3,w,h,{limbs:tvPick(R,[[3,3],[2,2],[2,4]]),snap:R()<.25,hollow:R()<.35})}
// the pools pass each variant its own index
BIO.village.tree=i=>{i=i|0;return(i%3===1)?crownedVariant('blossom',i,false):crownedVariant('leaf',i,false)};
BIO.blossom.tree=i=>crownedVariant('blossom',i|0,true);
BIO.shroom.tree=i=>{i=i|0;return i%4===3?(i%8===3?bigShroom('#d86a9a','#a84a78','#f8b8d0',36):bigShroom('#3e8a9a','#2a6a7a','#9adae0',30)):crownedVariant('shade',i,false)};
BIO.fort.tree=i=>gnarlVariant(i|0);
BIO.snow.tree=i=>pineVariant(i|0);

// ================= the graphics chip draws the whole frame =================
// The game is written against the browser's 2D pen (`ctx`). That pen is slow in a way that has nothing to do with how sharp the
// picture is: every order is recorded, replayed and synchronised, and pictures were passed back and forth between it and the
// chip (the 3D models) every frame. GX.ctx is a stand-in for the pen with the same words (drawImage, fillRect, paths, gradients,
// text, the blend modes the game uses), which only writes corners into a list and hands the list to the chip a few times a frame.
// Every sprite is sent to the chip once, onto a shared sheet. The 3D ground is one picture laid down in perspective by the chip.
// If the chip is not available, or anything goes wrong, the game goes on with the plain pen: every drawing routine works with both.
const CTX2D=ctx;
const GX={ok:null,on:false,gl:null,L:{},pages:[],epoch:1,frame:0,big:[],errs:0,ups:0,draws:0,cur:null,want:null,rest:false};
try{GX.want=localStorage.getItem('cott_gx')}catch(e){}// '0' never, '1' always, otherwise the game decides
const GXN=4096,GXST=7,GXPAGE=2048;// quads to a list, numbers to a corner (x y w u v colour spare), sheet size

function gxInit(){if(GX.ok!==null)return GX.ok;GX.ok=false;if(GX.want==='0')return false;
  try{if(!b3Init())return false;const gl=GX.gl=B3.gl;
    // a browser without a graphics chip only pretends to have one, and that is slower than the pen
    if(GX.want!=='1'&&/swiftshader|llvmpipe|software|basic render/i.test(gxChip()))return false;if(gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096)return false;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
    const v=sh(gl.VERTEX_SHADER,'attribute vec3 aP;attribute vec2 aT;attribute vec4 aC;uniform vec2 uV;varying vec2 vT;varying vec4 vC;void main(){vT=aT;vC=aC;gl_Position=vec4((aP.x/uV.x*2.-1.)*aP.z,(1.-aP.y/uV.y*2.)*aP.z,0.,aP.z);}');
    const f=sh(gl.FRAGMENT_SHADER,'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform sampler2D uT;varying vec2 vT;varying vec4 vC;void main(){gl_FragColor=texture2D(uT,vT)*vC;}');
    gl.attachShader(pr,v);gl.attachShader(pr,f);gl.bindAttribLocation(pr,0,'aP');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('gx '+gl.getProgramInfoLog(pr));
    GX.pr=pr;GX.aP=gl.getAttribLocation(pr,'aP');GX.aT=gl.getAttribLocation(pr,'aT');GX.aC=gl.getAttribLocation(pr,'aC');GX.uV=gl.getUniformLocation(pr,'uV');GX.uT=gl.getUniformLocation(pr,'uT');
    GX.buf=new ArrayBuffer(GXN*4*GXST*4);GX.f=new Float32Array(GX.buf);GX.u=new Uint32Array(GX.buf);GX.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,GX.vb);gl.bufferData(gl.ARRAY_BUFFER,GX.buf.byteLength,gl.DYNAMIC_DRAW);
    const ix=new Uint16Array(GXN*6);for(let i=0,j=0;i<GXN*4;i+=4){ix[j++]=i;ix[j++]=i+1;ix[j++]=i+2;ix[j++]=i;ix[j++]=i+2;ix[j++]=i+3}GX.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,GX.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
    // a picture that is painted on again after it was sent has to be sent again: count the strokes on every canvas from here on
    const P=CanvasRenderingContext2D.prototype;for(const k of['drawImage','fillRect','clearRect','strokeRect','putImageData','fill','stroke','fillText','strokeText']){const o=P[k];P[k]=function(...a){const c=this.canvas;if(c._gx)c._v=(c._v|0)+1;return o.apply(this,a)}}
    const c=B3.cv;c.id='gv';c.addEventListener('webglcontextlost',e=>{e.preventDefault();gxOff('context lost');B3.ok=false});cv.parentNode.insertBefore(c,cv);
    GX.scr=document.createElement('canvas').getContext('2d');GX.ctx=new GxPen();GX.ok=true}
  catch(e){console.warn('plain drawing:',e&&e.message);GX.ok=false}
  return GX.ok}
function gxChip(){try{const g=B3.gl,x=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER))}catch(e){return''}}
// put the chip aside and draw with the pen, or take it up again; the picture is the same either way
function gxRest(v){GX.rest=v;cv.style.opacity=v?'':'0';if(B3.cv)B3.cv.style.display=v?'none':'block';GX.css='';B3.key='';C3.main=null}
function gxOff(why){console.warn('plain drawing:',why);GX.ok=GX.on=false;ctx=CTX2D;C3.main=null;cv.style.opacity='';if(B3.cv)B3.cv.style.display='none'}

// ---------- pictures on the chip ----------
function gxTexNew(w,h,data){const gl=GX.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);if(data)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,data);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);return{t,w,h,lin:false}}
// a sheet: small pictures on shelves. The first 4x4 corner is plain white, for anything that is only a colour
function gxPage(){const p=gxTexNew(GXPAGE,GXPAGE);p.page=1;p.x=6;p.y=0;p.h1=6;const gl=GX.gl;gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,4,4,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(64).fill(255));GX.pages.push(p);return p}
function gxSrc(s){if(s._lay)return s;const w=s.width||0,h=s.height||0;if(!w||!h)return null;const gl=GX.gl;let e=s._gx;const v=s._v|0;
  if(e&&e.w===w&&e.h===h&&(e.big||e.ep===GX.epoch)){if(e.v!==v){gxFlush();gl.bindTexture(gl.TEXTURE_2D,e.tex.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,e.x,e.y,gl.RGBA,gl.UNSIGNED_BYTE,s);e.v=v;GX.ups++}e.f=GX.frame;return e}
  GX.ups++;if(e&&e.big){gl.deleteTexture(e.tex.t);e.dead=1}
  if(w<=GXPAGE-8&&h<=300&&w*h<=450000){let p=GX.pages[GX.pages.length-1]||gxPage();if(p.x+w+2>GXPAGE){p.x=0;p.y+=p.h1;p.h1=0}
    if(p.y+h+2>GXPAGE){if(GX.pages.length>=8){gxFlush();for(const q of GX.pages)gl.deleteTexture(q.t);GX.pages=[];GX.epoch++}p=gxPage();if(p.x+w+2>GXPAGE){p.x=0;p.y=6;p.h1=0}}
    gl.bindTexture(gl.TEXTURE_2D,p.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,p.x+1,p.y+1,gl.RGBA,gl.UNSIGNED_BYTE,s);e={tex:p,x:p.x+1,y:p.y+1,w,h,v,ep:GX.epoch,f:GX.frame};p.x+=w+2;p.h1=Math.max(p.h1,h+2)}
  else{gxFlush();e={tex:gxTexNew(w,h,s),x:0,y:0,w,h,v,big:1,f:GX.frame,s};GX.big.push(e)}
  return s._gx=e}
// a layer the chip draws into, and can then draw from: rows run upward in it, hence flip
function gxLay(k,w,h,depth){let l=GX.L[k];if(l&&l.w===w&&l.h===h)return l;const gl=GX.gl;gxFlush();if(l){gl.deleteTexture(l.tex.t);gl.deleteFramebuffer(l.fb);if(l.rb)gl.deleteRenderbuffer(l.rb)}
  const tex=gxTexNew(w,h),fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex.t,0);let rb=null;
  if(depth){rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_STENCIL,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_STENCIL_ATTACHMENT,gl.RENDERBUFFER,rb)}
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('layer '+k+' '+w+'x'+h);
  l=GX.L[k]={_lay:1,k,tex,fb,rb,w,h,width:w,height:h,x:0,y:0,flip:1};if(GX.cur)gl.bindFramebuffer(gl.FRAMEBUFFER,GX.cur.fb);return l}
function gxTo(k,w,h,clear){const l=gxLay(k,w,h),gl=GX.gl;gxFlush();GX.cur=l;gl.bindFramebuffer(gl.FRAMEBUFFER,l.fb);gl.viewport(0,0,w,h);GX.set=false;if(clear){gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}return l}
// a copy of part of what is being drawn on, as a picture to draw from
function gxGrab(k,x,y,w,h){const gl=GX.gl;gxFlush();const c=GX.cur,l=gxLay(k,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,c.fb);gl.bindTexture(gl.TEXTURE_2D,l.tex.t);gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,x,c.h-y-h,w,h);return l}

// ---------- the list of corners ----------
let gxI=0,gxT=null,gxB='',gxS=false;
function gxFlush(){if(!gxI)return;const gl=GX.gl;
  if(!GX.set){GX.set=true;gl.useProgram(GX.pr);gl.disable(gl.DEPTH_TEST);gl.disable(gl.SCISSOR_TEST);gl.enable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(GX.uT,0);gl.uniform2f(GX.uV,GX.cur.w,GX.cur.h);
    for(let i=0;i<8;i++)if(i!==GX.aP&&i!==GX.aT&&i!==GX.aC)gl.disableVertexAttribArray(i);gl.enableVertexAttribArray(GX.aP);gl.enableVertexAttribArray(GX.aT);gl.enableVertexAttribArray(GX.aC);
    gl.bindBuffer(gl.ARRAY_BUFFER,GX.vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,GX.ib);const s=GXST*4;gl.vertexAttribPointer(GX.aP,3,gl.FLOAT,false,s,0);gl.vertexAttribPointer(GX.aT,2,gl.FLOAT,false,s,12);gl.vertexAttribPointer(GX.aC,4,gl.UNSIGNED_BYTE,true,s,20)}
  gl.bindTexture(gl.TEXTURE_2D,gxT.t);if(gxT.lin!==gxS){gxT.lin=gxS;const m=gxS?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,m)}
  if(gxB==='lighter')gl.blendFunc(gl.ONE,gl.ONE);else if(gxB==='multiply')gl.blendFunc(gl.DST_COLOR,gl.ONE_MINUS_SRC_ALPHA);else if(gxB==='copy')gl.blendFunc(gl.ONE,gl.ZERO);else gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  // a fresh piece of memory each time, so the chip never has to finish with the last list before this one can be written
  gl.bufferData(gl.ARRAY_BUFFER,GX.f.subarray(0,gxI*4*GXST),gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,gxI*6,gl.UNSIGNED_SHORT,0);GX.draws++;gxI=0}
function gxBatch(tex,comp,smooth){if(tex!==gxT||comp!==gxB||smooth!==gxS||gxI>=GXN){gxFlush();gxT=tex;gxB=comp;gxS=smooth}}
function gxV(o,x,y,w,u,v,c){const f=GX.f;f[o]=x;f[o+1]=y;f[o+2]=w;f[o+3]=u;f[o+4]=v;GX.u[o+5]=c}
function gxQ(x0,y0,x1,y1,x2,y2,x3,y3,u0,v0,u1,v1,c){const o=gxI*4*GXST;gxV(o,x0,y0,1,u0,v0,c);gxV(o+GXST,x1,y1,1,u1,v0,c);gxV(o+GXST*2,x2,y2,1,u1,v1,c);gxV(o+GXST*3,x3,y3,1,u0,v1,c);gxI++}
// a plain colour can share the list with whatever sheet is in use, as every sheet has a white corner
function gxPlain(comp){if(gxT&&gxT.page&&gxB===comp&&gxI&&gxI<GXN)return;gxBatch(GX.pages[GX.pages.length-1]||gxPage(),comp,false)}
const GXW=2/GXPAGE;
function gxTri(a,b,c,ca,cb,cc){const o=gxI*4*GXST;gxV(o,a[0],a[1],1,GXW,GXW,ca);gxV(o+GXST,b[0],b[1],1,GXW,GXW,cb);gxV(o+GXST*2,c[0],c[1],1,GXW,GXW,cc);gxV(o+GXST*3,c[0],c[1],1,GXW,GXW,cc);gxI++}
const gxPack=(r,g,b,a)=>{const k=a*255;return(Math.round(k)<<24|Math.round(b*a)<<16|Math.round(g*a)<<8|Math.round(r*a))>>>0};
const GXC=new Map();
function gxCol(s){let c=GXC.get(s);if(c)return c;if(GXC.size>6000)GXC.clear();let m;
  if(s[0]==='#'){const h=s.length<6?[...s.slice(1)].map(q=>q+q).join(''):s.slice(1);const n=parseInt(h.slice(0,6),16);c=[n>>16,n>>8&255,n&255,h.length>6?parseInt(h.slice(6,8),16)/255:1]}
  else if(m=/^rgba?\(([^)]+)\)/.exec(s)){const p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);c=[p[0],p[1],p[2],p.length>3?Math.max(0,Math.min(1,p[3])):1]}
  else{GX.scr.fillStyle='#000';GX.scr.fillStyle=s;const q=GX.scr.fillStyle;c=q===s?[0,0,0,1]:gxCol(q)}
  GXC.set(s,c);return c}

// ---------- gradients ----------
class GxGrad{constructor(k,p){this.k=k;this.p=p;this.s=[]}addColorStop(o,c){this.s.push([o,gxCol(c),c]);this.sig=null}}
const gxMix=(a,b,t)=>{// blended the way the pen does it: in plain colour, then weighed by its strength
  return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t]};
function gxClip(P,ax,ay,k,keep){const R=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=(a[0]*ax+a[1]*ay-k)*keep,db=(b[0]*ax+b[1]*ay-k)*keep;if(da>=0)R.push(a);if(da>=0!==db>=0){const t=da/(da-db);R.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return R}
const GXR=new Map();
function gxRadial(G,x,y,w,h){const sig=G.sig||(G.sig=G.p.map(v=>v.toFixed(1)).join()+G.s.map(s=>s[0].toFixed(2)+s[2]).join()),key=sig+'|'+[x,y,w,h].map(v=>v.toFixed(1)).join();let c=GXR.get(key);if(c){GXR.delete(key);GXR.set(key,c);return c}
  if(GXR.size>=24){const k=GXR.keys().next().value;c=GXR.get(k);GXR.delete(k)}else c=document.createElement('canvas');
  const q=Math.min(1,160/Math.max(w,h)),W=Math.max(2,Math.ceil(w*q)),H=Math.max(2,Math.ceil(h*q));if(c.width!==W||c.height!==H){c.width=W;c.height=H}else c.getContext('2d').clearRect(0,0,W,H);
  const g=c.getContext('2d'),r=g.createRadialGradient(...G.p);for(const s of G.s)r.addColorStop(s[0],s[2]);g.save();g.scale(W/w,H/h);g.translate(-x,-y);g.fillStyle=r;g.fillRect(x,y,w,h);g.restore();GXR.set(key,c);return c}

// ---------- the pen ----------
const GXK=['globalAlpha','globalCompositeOperation','fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','font','textAlign','textBaseline','imageSmoothingEnabled','dash'];
class GxPen{
  constructor(){this.st=[];this.P=[];this.reset()}
  reset(){this.globalAlpha=1;this.globalCompositeOperation='source-over';this.fillStyle='#000';this.strokeStyle='#000';this.lineWidth=1;this.lineCap='butt';this.lineJoin='miter';this.font='10px sans-serif';this.textAlign='start';this.textBaseline='alphabetic';this.imageSmoothingEnabled=false;this.dash=null;this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0;this.st.length=0;this.P.length=0}
  get canvas(){return GX.cur}
  save(){const o=[this.a,this.b,this.c,this.d,this.e,this.f];for(const k of GXK)o.push(this[k]);this.st.push(o)}
  restore(){const o=this.st.pop();if(!o)return;this.a=o[0];this.b=o[1];this.c=o[2];this.d=o[3];this.e=o[4];this.f=o[5];for(let i=0;i<GXK.length;i++)this[GXK[i]]=o[6+i]}
  setTransform(a,b,c,d,e,f){if(typeof a==='object'){f=a.f;e=a.e;d=a.d;c=a.c;b=a.b;a=a.a}this.a=a;this.b=b;this.c=c;this.d=d;this.e=e;this.f=f}
  getTransform(){return{a:this.a,b:this.b,c:this.c,d:this.d,e:this.e,f:this.f}}
  transform(a,b,c,d,e,f){const A=this.a,B=this.b,C=this.c,D=this.d;this.a=A*a+C*b;this.b=B*a+D*b;this.c=A*c+C*d;this.d=B*c+D*d;this.e+=A*e+C*f;this.f+=B*e+D*f}
  translate(x,y){this.e+=this.a*x+this.c*y;this.f+=this.b*x+this.d*y}
  scale(x,y){this.a*=x;this.b*=x;this.c*=y;this.d*=y}
  rotate(r){const c=Math.cos(r),s=Math.sin(r);this.transform(c,s,-s,c,0,0)}
  setLineDash(d){this.dash=d&&d.length?d.slice():null}
  createLinearGradient(...p){return new GxGrad('l',p)}
  createRadialGradient(...p){return new GxGrad('r',p)}
  measureText(t){GX.scr.font=this.font;return GX.scr.measureText(t)}
  clearRect(x,y,w,h){const o=this.globalCompositeOperation,a=this.globalAlpha,f=this.fillStyle;this.globalCompositeOperation='copy';this.globalAlpha=1;this.fillStyle='rgba(0,0,0,0)';GxPen.prototype.fillRect.call(this,x,y,w,h);this.globalCompositeOperation=o;this.globalAlpha=a;this.fillStyle=f}
  drawImage(s,p,q,r,t,x,y,w,h){let sx=0,sy=0,sw=s.width,sh=s.height;if(x===undefined){x=p;y=q;w=r===undefined?sw:r;h=t===undefined?sh:t}else{sx=p;sy=q;sw=r;sh=t}
    const al=this.globalAlpha;if(al<=0||!sw||!sh)return;const e=gxSrc(s);if(!e)return;
    // the pen leaves out what lies outside the picture; so must this, or it would show the neighbours on the sheet
    if(sx<0||sy<0||sx+sw>e.w||sy+sh>e.h){const kx=w/sw,ky=h/sh,x1=Math.min(e.w,sx+sw),y1=Math.min(e.h,sy+sh),x0=Math.max(0,sx),y0=Math.max(0,sy);if(x1<=x0||y1<=y0)return;x+=(x0-sx)*kx;y+=(y0-sy)*ky;w=(x1-x0)*kx;h=(y1-y0)*ky;sx=x0;sy=y0;sw=x1-x0;sh=y1-y0}
    const A=this.a,B=this.b,C=this.c,D=this.d,E=this.e,F=this.f,X=A*x+C*y+E,Y=B*x+D*y+F,ux=A*w,uy=B*w,vx=C*h,vy=D*h;
    // off the picture altogether
    const X1=X+ux,X2=X1+vx,X3=X+vx,Y1=Y+uy,Y2=Y1+vy,Y3=Y+vy,W=GX.cur.w,H=GX.cur.h;if(Math.max(X,X1,X2,X3)<0||Math.min(X,X1,X2,X3)>W||Math.max(Y,Y1,Y2,Y3)<0||Math.min(Y,Y1,Y2,Y3)>H)return;
    const T=e.tex;gxBatch(T,this.globalCompositeOperation,this.imageSmoothingEnabled);const u0=(e.x+sx)/T.w,u1=(e.x+sx+sw)/T.w;let v0=(e.y+sy)/T.h,v1=(e.y+sy+sh)/T.h;if(e.flip){v0=1-v0;v1=1-v1}const k=al>=1?255:Math.round(al*255);
    gxQ(X,Y,X1,Y1,X2,Y2,X3,Y3,u0,v0,u1,v1,(k<<24|k<<16|k<<8|k)>>>0)}
  fillRect(x,y,w,h){const s=this.fillStyle;if(typeof s!=='string'){this._grad([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],s);return}
    const c=gxCol(s),al=c[3]*this.globalAlpha;if(al<=0&&this.globalCompositeOperation!=='copy')return;gxPlain(this.globalCompositeOperation);const A=this.a,B=this.b,C=this.c,D=this.d,X=A*x+C*y+this.e,Y=B*x+D*y+this.f,ux=A*w,uy=B*w,vx=C*h,vy=D*h;
    gxQ(X,Y,X+ux,Y+uy,X+ux+vx,Y+uy+vy,X+vx,Y+vy,GXW,GXW,GXW,GXW,gxPack(c[0],c[1],c[2],Math.min(1,al)))}
  // a convex shape, in the pen's own coordinates, filled with a gradient
  _grad(P,G){if(!(G instanceof GxGrad)||!G.s.length||P.length<3)return;const co=this.globalCompositeOperation,al=this.globalAlpha,M=p=>[this.a*p[0]+this.c*p[1]+this.e,this.b*p[0]+this.d*p[1]+this.f];
    if(G.k==='r'){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,o=this.imageSmoothingEnabled;if(!(w>0&&h>0))return;this.imageSmoothingEnabled=true;GxPen.prototype.drawImage.call(this,gxRadial(G,x,y,w,h),x,y,w,h);this.imageSmoothingEnabled=o;return}
    const[x0,y0,x1,y1]=G.p,dx=x1-x0,dy=y1-y0,l2=dx*dx+dy*dy;if(!l2)return;const ax=dx/l2,ay=dy/l2,k0=x0*ax+y0*ay,S=G.s,at=p=>p[0]*ax+p[1]*ay-k0;
    const band=(lo,hi,a,b)=>{let Q=P;if(lo!==null)Q=gxClip(Q,ax,ay,k0+lo,1);if(hi!==null&&Q.length)Q=gxClip(Q,ax,ay,k0+hi,-1);if(Q.length<3)return;gxPlain(co);
      const V=Q.map(p=>{const t=lo===null||hi===null||hi<=lo?0:Math.max(0,Math.min(1,(at(p)-lo)/(hi-lo))),c=gxMix(a,b,t);return[M(p),gxPack(c[0],c[1],c[2],c[3]*al)]});for(let i=1;i+1<V.length;i++){if(gxI>=GXN)gxPlain(co);gxTri(V[0][0],V[i][0],V[i+1][0],V[0][1],V[i][1],V[i+1][1])}};
    band(null,S[0][0],S[0][1],S[0][1]);for(let i=0;i+1<S.length;i++)band(S[i][0],S[i+1][0],S[i][1],S[i+1][1]);const z=S[S.length-1];band(z[0],null,z[1],z[1])}
  beginPath(){this.P=[]}
  _pt(x,y){return[this.a*x+this.c*y+this.e,this.b*x+this.d*y+this.f]}
  moveTo(x,y){this.P.push([this._pt(x,y)])}
  lineTo(x,y){if(!this.P.length)this.P.push([]);this.P[this.P.length-1].push(this._pt(x,y))}
  closePath(){const p=this.P[this.P.length-1];if(p&&p.length>1){p.closed=1;const n=[p[0]];n.auto=1;this.P.push(n)}}
  rect(x,y,w,h){const p=[this._pt(x,y),this._pt(x+w,y),this._pt(x+w,y+h),this._pt(x,y+h)];p.closed=1;this.P.push(p)}
  arc(x,y,r,a0,a1,cc){GxPen.prototype.ellipse.call(this,x,y,r,r,0,a0,a1,cc)}
  ellipse(x,y,rx,ry,ro,a0,a1,cc){let d=a1-a0;const T=Math.PI*2;if(cc){if(d>0)d-=T*Math.ceil(d/T);if(d<=-T)d=-T}else{if(d<0)d+=T*Math.ceil(-d/T);if(d>=T-.001)d=T}
    const s=Math.sqrt(Math.abs(this.a*this.d-this.b*this.c)),n=Math.max(8,Math.min(64,Math.ceil(Math.sqrt(Math.max(rx,ry)*s)*4*Math.abs(d)/T))),full=Math.abs(d)>=T-.001,co=Math.cos(ro||0),si=Math.sin(ro||0);let p=this.P[this.P.length-1];if(!p||full||p.auto){p=[];this.P.push(p)}
    for(let i=0;i<(full?n:n+1);i++){const a=a0+d*i/n,X=Math.cos(a)*rx,Y=Math.sin(a)*ry;p.push(this._pt(x+X*co-Y*si,y+X*si+Y*co))}if(full)p.closed=1}
  fill(){const s=this.fillStyle,g=typeof s!=='string';let c=0;if(!g){const q=gxCol(s),al=q[3]*this.globalAlpha;if(al<=0)return;c=gxPack(q[0],q[1],q[2],Math.min(1,al))}
    for(const P0 of this.P){const P=P0.filter((p,i)=>!i||Math.abs(p[0]-P0[i-1][0])+Math.abs(p[1]-P0[i-1][1])>1e-4);if(P.length<3)continue;
      if(g){const D=this.a*this.d-this.b*this.c;if(!D)continue;const inv=p=>{const x=p[0]-this.e,y=p[1]-this.f;return[(this.d*x-this.c*y)/D,(this.a*y-this.b*x)/D]};
        if(s.k==='r'||gxConvex(P))GxPen.prototype._grad.call(this,P.map(inv),s);else for(const t of gxEars(P))GxPen.prototype._grad.call(this,t.map(inv),s);continue}
      gxPlain(this.globalCompositeOperation);if(gxConvex(P))for(let i=1;i+1<P.length;i++){if(gxI>=GXN)gxPlain(this.globalCompositeOperation);gxTri(P[0],P[i],P[i+1],c,c,c)}else for(const t of gxEars(P)){if(gxI>=GXN)gxPlain(this.globalCompositeOperation);gxTri(t[0],t[1],t[2],c,c,c)}}}
  stroke(){const q=gxCol(typeof this.strokeStyle==='string'?this.strokeStyle:'#fff'),al=q[3]*this.globalAlpha;if(al<=0)return;const c=gxPack(q[0],q[1],q[2],Math.min(1,al)),s=Math.sqrt(Math.abs(this.a*this.d-this.b*this.c))||1,hw=Math.max(.5,this.lineWidth*s/2);
    for(const P of this.P){if(P.length<2)continue;let L=[P];if(this.dash)L=gxDash(P,this.dash.map(d=>d*s));for(const l of L)this._line(l,hw,c)}}
  // one unbroken ribbon, so a see-through line is not darker at its joints
  _line(P,hw,c){const co=this.globalCompositeOperation,Q=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>.01);let n=Q.length;if(n<2)return;const cl=P.closed&&n>2;if(cl&&Math.hypot(Q[0][0]-Q[n-1][0],Q[0][1]-Q[n-1][1])<.01){Q.pop();n--}
    if(!cl&&this.lineCap!=='butt'){const e=(a,b)=>{const l=Math.hypot(a[0]-b[0],a[1]-b[1]);return[a[0]+(a[0]-b[0])/l*hw,a[1]+(a[1]-b[1])/l*hw]};const a=e(Q[0],Q[1]),b=e(Q[n-1],Q[n-2]);Q[0]=a;Q[n-1]=b}
    const no=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[-y/l,x/l]},E=[];
    for(let i=0;i<n;i++){const p=Q[i],a=i?no(Q[i-1],p):cl?no(Q[n-1],p):null,b=i<n-1?no(p,Q[i+1]):cl?no(p,Q[0]):null;let x,y;if(a&&b){x=a[0]+b[0];y=a[1]+b[1];const l=x*x+y*y,m=l<.3?1:2/l;x*=m;y*=m}else{const m=a||b;x=m[0];y=m[1]}E.push([p[0]+x*hw,p[1]+y*hw,p[0]-x*hw,p[1]-y*hw])}
    for(let i=0;i<(cl?n:n-1);i++){const a=E[i],b=E[(i+1)%n];gxPlain(co);gxQ(a[0],a[1],b[0],b[1],b[2],b[3],a[2],a[3],GXW,GXW,GXW,GXW,c)}}
  strokeRect(x,y,w,h){const o=this.P;this.P=[];GxPen.prototype.rect.call(this,x,y,w,h);GxPen.prototype.stroke.call(this);this.P=o}
  fillText(t,x,y){this._text(t,x,y,0)}
  strokeText(t,x,y){this._text(t,x,y,1)}
  // words are written once by the browser, at the size they are shown, then kept as a picture
  _text(t,x,y,st){t=String(t);const s=Math.sqrt(Math.abs(this.a*this.d-this.b*this.c))||1,m=/(\d+(?:\.\d+)?)px/.exec(this.font),px=m?+m[1]*s:10,font=this.font.replace(/(\d+(?:\.\d+)?)px/,px.toFixed(1)+'px'),col=st?this.strokeStyle:this.fillStyle,lw=st?this.lineWidth*s:0;if(typeof col!=='string')return;
    const key=[font,this.textAlign,this.textBaseline,col,lw.toFixed(1),st?this.lineJoin:'',t].join('|');let o=GXTX.get(key);if(o){GXTX.delete(key);GXTX.set(key,o)}else{
      if(GXTX.size>=160){const k=GXTX.keys().next().value;o=GXTX.get(k);GXTX.delete(k)}else o={c:document.createElement('canvas')};const c=o.c,g=c.getContext('2d');g.font=font;const w=Math.ceil(g.measureText(t).width+lw*2+6),h=Math.ceil(px*1.7+lw*2+4);
      const W=Math.ceil(w/16)*16,H=Math.ceil(h/8)*8;if(c.width!==W||c.height!==H){c.width=W;c.height=H}else g.clearRect(0,0,W,H);
      g.font=font;g.textAlign='left';g.textBaseline=this.textBaseline;g.lineJoin=this.lineJoin;o.ax=lw+3;o.ay=Math.ceil(px*1.2+lw+2);if(st){g.lineWidth=lw;g.strokeStyle=col;g.strokeText(t,o.ax,o.ay)}else{g.fillStyle=col;g.fillText(t,o.ax,o.ay)}
      const tw=g.measureText(t).width;o.dx=this.textAlign==='center'?tw/2:this.textAlign==='right'||this.textAlign==='end'?tw:0;GXTX.set(key,o)}
    const p=this._pt(x,y),k=[this.a,this.b,this.c,this.d,this.e,this.f],sm=this.imageSmoothingEnabled;this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0;this.imageSmoothingEnabled=false;
    GxPen.prototype.drawImage.call(this,o.c,Math.round(p[0]-o.dx-o.ax),Math.round(p[1]-o.ay));[this.a,this.b,this.c,this.d,this.e,this.f]=k;this.imageSmoothingEnabled=sm}}
const GXTX=new Map();
function gxConvex(P){let s=0;const n=P.length;if(n<4)return true;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],c=P[(i+2)%n],k=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(k)<1e-6)continue;if(!s)s=Math.sign(k);else if(Math.sign(k)!==s)return false}return true}
function gxEars(P){const R=[],Q=P.slice(),ar=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let S=0;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];S+=a[0]*b[1]-b[0]*a[1]}const s=S<0?-1:1;let guard=Q.length*3;
  while(Q.length>3&&guard-->0){let cut=false;for(let i=0;i<Q.length;i++){const a=Q[(i+Q.length-1)%Q.length],b=Q[i],c=Q[(i+1)%Q.length];if(ar(a,b,c)*s<=0)continue;if(Q.some(p=>p!==a&&p!==b&&p!==c&&ar(a,b,p)*s>=0&&ar(b,c,p)*s>=0&&ar(c,a,p)*s>=0))continue;R.push([a,b,c]);Q.splice(i,1);cut=true;break}if(!cut)break}
  if(Q.length===3)R.push(Q);return R}
function gxDash(P,D){const Q=P.closed?[...P,P[0]]:P,R=[];let k=0,left=D[0],on=true,cur=[Q[0]];for(let i=1;i<Q.length;i++){let a=Q[i-1];const b=Q[i];let l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(l>left){const t=left/l,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(on){cur.push(p);R.push(cur)}on=!on;cur=[p];l-=left;a=p;k=(k+1)%D.length;left=D[k]||1}left-=l;if(on)cur.push(b)}if(on&&cur.length>1)R.push(cur);return R}

// ---------- a frame ----------
// a new place starts with empty sheets, so they hold only what is drawn there
function gxFresh(){GX.fresh=false;for(const q of GX.pages)GX.gl.deleteTexture(q.t);GX.pages=[];GX.epoch++}
function gxBegin(){if(GX.ok===null)gxInit();if(!GX.ok||GX.rest){GX.on=false;return false}const gl=GX.gl,c=B3.cv;if(GX.fresh)gxFresh();GX.on=true;GX.frame++;GX.ups=GX.draws=0;
  if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}if(GX.css!==cv.style.cssText){GX.css=cv.style.cssText;c.style.width=cv.style.width;c.style.height=cv.style.height;c.style.imageRendering=cv.style.imageRendering;c.style.display='block';cv.style.opacity='0';GX.css=cv.style.cssText}
  gxI=0;gxT=null;GX.set=false;GX.cur=null;gxTo('M',cw,ch,false);ctx=GX.ctx;ctx.reset();
  // pictures of their own that nothing has asked for in ten seconds are let go
  if(GX.frame%300===0)GX.big=GX.big.filter(e=>{if(e.dead)return false;if(GX.frame-e.f>600){gl.deleteTexture(e.tex.t);e.s._gx=null;return false}return true});return true}
function gxEnd(){const gl=GX.gl;gxFlush();const m=GX.L.M;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cw,ch);GX.cur={w:cw,h:ch,fb:null};GX.set=false;gxBatch(m.tex,'copy',false);gxQ(0,0,cw,0,cw,ch,0,ch,0,1,1,0,0xffffffff);gxFlush();ctx=CTX2D}
// lend the chip to the 3D models' own program, and take it back
function gxLend(l){const gl=GX.gl;gxFlush();GX.set=false;gl.useProgram(B3.pr);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);gl.bindFramebuffer(gl.FRAMEBUFFER,l?l.fb:null)}
function gxBack(){const gl=GX.gl,c=GX.cur;gl.disable(gl.SCISSOR_TEST);GX.set=false;if(c){gl.bindFramebuffer(gl.FRAMEBUFFER,c.fb);gl.viewport(0,0,c.w,c.h)}}
// a world layer laid onto the ground: four corners in true perspective, and the chip does the rest
function gxGround(k,smooth){const l=GX.L[k];if(!l)return;const al=ctx.globalAlpha,bx=C3.bx,by=C3.by,x1=bx+C3.bw;let y1=by+C3.bh;const lim=C3.ty+C3.D*.97/(C3.k*C3.cp);y1=Math.min(y1,lim);gxBatch(l.tex,ctx.globalCompositeOperation,!!smooth);
  const c=Math.round(al*255),col=(c<<24|c<<16|c<<8|c)>>>0,o=gxI*4*GXST,P=(i,x,y)=>gxV(o+GXST*i,c3X(x,y),c3Y(y),(C3.D-c3Rel(y)*C3.cp)/C3.D,(x-bx)/l.w,1-(y-by)/l.h,col);P(0,bx,by);P(1,x1,by);P(2,x1,y1);P(3,bx,y1);gxI++}
// what is under the hero's spot, laid back over whatever hides them, soft at the edge
function gxSpot(l,x,y,cx,cy,r){gxBatch(l.tex,'source-over',false);const n=24,pt=(a,q)=>{const X=cx+Math.cos(a)*q,Y=cy+Math.sin(a)*q;return[X,Y,(X-x)/l.w,1-(Y-y)/l.h]},K=.78,k=Math.round(K*255),ci=(k<<24|k<<16|k<<8|k)>>>0;
  const Z=(o,p,c)=>gxV(o,Math.max(x,Math.min(x+l.w,p[0])),Math.max(y,Math.min(y+l.h,p[1])),1,Math.max(0,Math.min(1,p[2])),Math.max(0,Math.min(1,p[3])),c);
  for(let i=0;i<n;i++){if(gxI+2>=GXN)gxFlush();const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,A=pt(a,r*.25),B=pt(b,r*.25),C=pt(b,r),D=pt(a,r),O=pt(0,0);let o=gxI*4*GXST;Z(o,O,ci);Z(o+GXST,A,ci);Z(o+GXST*2,B,ci);Z(o+GXST*3,B,ci);gxI++;o=gxI*4*GXST;Z(o,A,ci);Z(o+GXST,B,ci);Z(o+GXST*2,C,0);Z(o+GXST*3,D,0);gxI++}}

// ================= the 3D camera (HD-2D): a real perspective lens over the 2D world =================
// The world is still drawn by the 2D code, but the lens is a pinhole camera pitched down at the same angle the ground art
// was drawn for (sin = TH/TW, 30°). Flat things (terrain, shadows, darkness, light, markers) are drawn into world-space
// layers and laid onto the ground plane row by row, so it converges into the distance. Things that stand up stay flat
// pixel sprites, as in HD-2D: each is set on the ground at its feet and scaled by its distance from the lens.
// Tumbledown and the Petal Road use it for now, and it can be switched off (Menu > Display > 3D camera).
const C3={on:true,fov:24,cyK:.56,cv:{},bx:0,by:0,bw:1,bh:1,active:false};
try{C3.on=localStorage.getItem('cott_3d')!=='0'}catch(e){}
const C3MAPS=new Set(['town']);
function c3On(){return C3.on&&!!cur&&C3MAPS.has(cur.id)&&state!=='title'}
function toggle3d(){C3.on=!C3.on;try{localStorage.setItem('cott_3d',C3.on?'1':'0')}catch(e){}}
// lens set-up: the same 30° pitch as the art at the centre, and a narrow lens so the perspective is gentle
function c3Set(ZS,sx,sy){const fv=C3.fov*Math.PI/180;C3.ZS=ZS;C3.F=(ch/2)/Math.tan(fv/2);C3.D=C3.F/ZS;C3.sp=TH/TW;C3.cp=Math.sqrt(1-C3.sp*C3.sp);C3.k=TW/TH;
  C3.tx=camX+sx;C3.ty=camY+sy;C3.cx=cw/2;C3.cy=ch*C3.cyK}
// world point (x, y on the ground) -> how far it is toward the lens, its scale, and where it lands on screen
const c3Rel=y=>(y-C3.ty)*C3.k,c3S=y=>C3.F/(C3.D-c3Rel(y)*C3.cp);
function c3Y(y){const r=c3Rel(y);return C3.cy+C3.F*r*C3.sp/(C3.D-r*C3.cp)}
const c3X=(x,y)=>C3.cx+(x-C3.tx)*c3S(y);
// screen -> the ground point under it
function c3Inv(X,Y){const d=Y-C3.cy,r=d*C3.D/(C3.F*C3.sp+d*C3.cp),s=C3.F/(C3.D-r*C3.cp);return[C3.tx+(X-C3.cx)/s,C3.ty+r/C3.k]}
// world -> screen for anything (labels, numbers, coins): treated as lying on the ground where it is
function w2s(x,y){return C3.active?[c3X(x,y),c3Y(y)]:[x*SC+offX,y*SC+offY]}
// how much world the lens sees around its target: the camera clamp and the layer size come from this
function c3Extent(){const[xl,yt]=c3Inv(0,0),[xb,yb]=c3Inv(0,ch);return{hwT:C3.tx-xl,hwB:C3.tx-xb,dyT:C3.ty-yt,dyB:yb-C3.ty}}

// ---- a frame: each world layer is drawn into its own canvas, then everything is composed onto the screen ----
let c3SC=0,c3OX=0,c3OY=0;
function c3Begin(ZS,sx,sy){c3Set(ZS,sx,sy);C3.active=true;
  const[xl,yt]=c3Inv(0,0),[xr]=c3Inv(cw,0),[,yb]=c3Inv(0,ch),m=TW*2;
  C3.bx=Math.floor(xl-m);C3.by=Math.floor(yt-WH-m);C3.bw=Math.min(cw,Math.ceil(xr-xl+m*2));C3.bh=Math.min(ch,Math.ceil(yb-yt+WH+m*2));
  // world-space drawing happens at one pixel per world pixel, offset so the layer's corner is the canvas corner
  c3SC=SC;c3OX=offX;c3OY=offY;SC=1;offX=-C3.bx;offY=-C3.by;
  C3.main=ctx;c3Pad('G',true);ctx.fillStyle='#141c0e';ctx.fillRect(C3.bx,C3.by,C3.bw,C3.bh);
  const x0=Math.max(0,Math.floor(C3.bx/TW)-1),y0=Math.max(0,Math.floor(C3.by/TH)-1),x1=Math.min(MW-1,Math.ceil((C3.bx+C3.bw)/TW)+1),y1=Math.min(MH-1,Math.ceil((C3.by+C3.bh)/TH)+4);
  return[x0,y0,x1,y1]}
function c3Canvas(k,w,h){let c=C3.cv[k];if(!c){c=C3.cv[k]=document.createElement('canvas')}if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c}
// Every layer is drawn straight into its own canvas: `ctx` is pointed at the next one, carrying the pen's settings over.
// (They used to be drawn on the screen and copied off it, five whole-screen copies a frame.)
const c3Up=n=>Math.ceil(n/128)*128;
function c3Pad(k,world){if(GX.on){if(k){const w=world?C3.lw=Math.max(C3.lw||0,c3Up(C3.bw)):cw,h=world?C3.lh=Math.max(C3.lh||0,c3Up(C3.bh)):ch;gxTo(k,w,h,true)}else gxTo('M',cw,ch,false);if(world)ctx.setTransform(1,0,0,1,-C3.bx,-C3.by);return}
  const o=ctx,c=k?world?c3Canvas(k,Math.max(C3.lw||0,c3Up(C3.bw)),Math.max(C3.lh||0,c3Up(C3.bh))):c3Canvas(k,cw,ch):cv,g=k?c.getContext('2d'):C3.main;if(world){C3.lw=c.width;C3.lh=c.height}
  if(k){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height)}
  for(const p of['globalAlpha','globalCompositeOperation','fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','font','textAlign','textBaseline','imageSmoothingEnabled'])if(g[p]!==o[p])g[p]=o[p];
  if(world)g.setTransform(1,0,0,1,-C3.bx,-C3.by);ctx=g}
// this layer is done: on to the next.
// G ground -> laid on the screen at once, so what stands on it is drawn straight on top.
// A (sparks, smoke, butterflies) and A2 (motes, marks, targets) are a few small things each: they are drawn straight on the
// screen too, every stroke through the lens by itself (see c3Air), instead of as two more whole-screen layers.
// D darkness and L light are layers. The colour grade is laid into D, and both go down in one pass.
function c3Cut(k,gradeFn){const id=()=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'};C3.air=false;
  if(k==='G'){c3Pad(null);id();c3Proj('G');return}
  if(k==='A'){c3Pad('D',true);const c=ctx.canvas;id();ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);gradeFn(0,0,c.width,c.height);ctx.setTransform(1,0,0,1,-C3.bx,-C3.by);return}
  if(k==='D'){c3Pad('L',true);return}
  if(k==='L'){c3Pad(null);id();if(typeof c3Shafts==='function')c3Shafts();
    ctx.globalCompositeOperation='multiply';c3Proj('D',true,4);ctx.globalCompositeOperation='lighter';c3Proj('L',true,3);
    if(C3.sg&&C3.sg.length){const im=glowOf('255,190,110');for(const[X,Y,a,s]of C3.sg){const w=16*s;ctx.globalAlpha=a;ctx.drawImage(im,X-w/2,Y-w/2,w,w)}C3.sg.length=0}
    id();c3Air()}}
// ---- small things in the air or on the ground, drawn straight onto the screen ----
// While C3.air is on, whatever is drawn on the screen's own pen in world coordinates is put through the lens: a sprite or a
// box at its foot, a line or a shape point by point. The code that draws them need not know.
const c3At=(x,y)=>{const s=c3S(y),k=Math.max(.05,(c3Y(y+1)-c3Y(y-1))/2);return[s,k,c3X(x,y)-x*s,c3Y(y)-y*k]};
function c3Air(){C3.air=true;const g=ctx;if(g.airy)return;g.airy=1;let last=null;
  const thru=(o,a,x,y,f,flat)=>{const N=o.getTransform(),wx=N.a*x+N.c*y+N.e,wy=N.b*x+N.d*y+N.f,P=last=c3At(wx,wy);
    // a box lying on the ground also leans, toward the middle of the view
    const q=flat?(wx-C3.tx)*(c3S(wy+1)-c3S(wy-1))/2:0;o.setTransform(P[0]*N.a+q*N.b,P[1]*N.b,P[0]*N.c+q*N.d,P[1]*N.d,P[0]*N.e+P[2]+q*(N.f-wy),P[1]*N.f+P[3]);const r=f.apply(o,a);o.setTransform(N);return r};
  const W=(k,at,flat)=>{const f=g[k];g[k]=function(...a){return C3.air?thru(this,a,...at(a),f,flat):f.apply(this,a)}};
  W('drawImage',a=>a.length>5?[a[5]+a[7]/2,a[6]+a[8]]:[a[1]+(a[3]||a[0].width)/2,a[2]+(a[4]||a[0].height)]);
  for(const k of['fillRect','strokeRect'])W(k,a=>[a[0]+a[2]/2,a[1]+a[3]/2],true);for(const k of['fillText','strokeText'])W(k,a=>[a[1],a[2]]);
  for(const k of['moveTo','lineTo','ellipse','arc'])W(k,a=>[a[0],a[1]]);
  for(const k of['fill','stroke']){const f=g[k];g[k]=function(...a){if(!C3.air||!last)return f.apply(this,a);const N=this.getTransform(),P=last;this.setTransform(P[0]*N.a,P[1]*N.b,P[0]*N.c,P[1]*N.d,P[0]*N.e+P[2],P[1]*N.f+P[3]);f.apply(this,a);this.setTransform(N)}}}
// everything that stands: drawn straight to the screen, each at its feet, at its own scale
// Close to the lens, trees and houses are big enough to hide the hero. Anything big that stands in front of the hero and
// covers them is drawn as usual, then what was under the hero's spot is laid back over it, soft-edged, so you see through.
function c3HeroSpot(){const h=state!=='title'&&typeof leader==='function'&&leader();if(!h)return null;const fy=FY(h.ry),s=c3S(fy);if(s<=0)return null;
  const X=c3X(TX(h.rx),fy),Y=c3Y(fy),r=Math.round(34*s);return{fy,x:X-14*s,y:Y-46*s,w:28*s,h:46*s,cx:Math.round(X),cy:Math.round(Y-22*s),r}}
function c3Peek(H,rect,draw){const ov=rect&&rect[0]<H.x+H.w&&H.x<rect[0]+rect[2]&&rect[1]<H.y+H.h&&H.y<rect[1]+rect[3];if(!ov){draw();return}
  const x=Math.max(0,H.cx-H.r),y=Math.max(0,H.cy-H.r),w=Math.min(cw,H.cx+H.r)-x,h=Math.min(ch,H.cy+H.r)-y;if(w<=0||h<=0){draw();return}
  if(GX.on){const l=gxGrab('peek',x,y,w,h);draw();gxSpot(l,x,y,H.cx,H.cy,H.r);return}
  const k=c3Canvas('peek',H.r*2,H.r*2),g=k.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(ctx.canvas,x,y,w,h,0,0,w,h);
  g.globalCompositeOperation='destination-in';const gr=g.createRadialGradient(H.cx-x,H.cy-y,H.r*.25,H.cx-x,H.cy-y,H.r);gr.addColorStop(0,'rgba(0,0,0,.78)');gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';draw();ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(k,0,0,w,h,x,y,w,h);ctx.restore()}
function c3Uprights(L){if(typeof b3Prep==='function')b3Prep(L);const H=c3HeroSpot();
  // seeing the hero through something that hides them needs the standing things on a sheet of their own; that is rare, so only then
  C3.sheet=!!H&&L.some(d=>{const fy=d[2]!=null?d[2]:d[0];if(!d[4]||fy<=H.fy+3)return false;const b=d[3];if(b&&b.m3M&&B3.ok){const r=b._r;return!!r&&r.sx<H.x+H.w&&H.x<r.sx+r.sw&&r.sy<H.y+H.h&&H.y<r.sy+r.sh}
    if(fy>=H.fy+TH*9)return false;const s=c3S(fy);if(s<=0)return false;const r=d[4](s,C3.cx-C3.tx*s,c3Y(fy)-fy*s);return!!r&&r[0]<H.x+H.w&&H.x<r[0]+r[2]&&r[1]<H.y+H.h&&H.y<r[1]+r[3]});
  if(C3.sheet)c3Pad('U');ctx.save();
  for(const d of L){const fy=d[2]!=null?d[2]:d[0],s=c3S(fy),ox=C3.cx-C3.tx*s,oy=c3Y(fy)-fy*s;if(s<=0)continue;
    // what stands below the bottom edge is right against the lens, and drawn enormous: leave out whatever cannot be seen
    if(!d[3]){const r=d[4]&&d[4](s,ox,oy);if(r?r[1]>ch||r[0]>cw+12*s||r[0]+r[2]<-12*s||r[1]+r[3]<0:c3Y(fy)-(d[5]||96)*s>ch)continue}
    C3.vx0=-ox/s;C3.vx1=(cw-ox)/s;
    const near=H&&d[4]&&fy>H.fy+3&&fy<H.fy+TH*9;C3.fgL=d[4]?Math.max(0,Math.min(3,Math.round((c3Y(fy)-ch*.74)/(ch*.07)))):0;
    if(d[3]){const b=d[3];if(b.m3M&&B3.ok){let r;const fa=b.p3?b.fw?b3Fade(b.fw,H,b.fw.py):1:b3Fade(b,H,fy),go=()=>{ctx.globalAlpha=fa;r=b3Draw(b);ctx.globalAlpha=1};if((near||fa<.98)&&H&&b._r)c3Peek(H,[b._r.sx,b._r.sy,b._r.sw,b._r.sh],go);else go();ctx.setTransform(s,0,0,s,ox,oy);if(b.p3){p3After(b,r);continue}if(b.foot)blit(b.foot,b.px,b.py+2);if(b.over){ctx.globalAlpha=fa;b.over(b,b.img);ctx.globalAlpha=1}if(fa>.6)b3Glow(b);
      if(r){const im=b.img;hits.push({x:b.px-im.width/2,y:b.py-im.height,w:im.width,h:im.height,ref:{t:'bld',b},prop:1,sx:r.sx,sy:r.sy,sw:r.sw,sh:r.sh})}continue}
      c3Side(b)}
    ctx.setTransform(s,0,0,s,ox,oy);const n0=hits.length;if(near)c3Peek(H,d[4](s,ox,oy),()=>{ctx.setTransform(s,0,0,s,ox,oy);d[1]()});else d[1]();
    for(let i=n0;i<hits.length;i++){const h=hits[i];h.sx=h.x*s+ox;h.sy=h.y*s+oy;h.sw=h.w*s;h.sh=h.h*s}}
  C3.fgL=0;ctx.restore();if(C3.sheet){c3Pad(null);ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(GX.on?GX.L.U:C3.cv.U,0,0)}ctx.setTransform(1,0,0,1,0,0);c3Air()}
// trees right in front of the lens go dark and soft, as foreground foliage does in a photograph, so the eye passes over them
const shadeCache=new WeakMap();
function c3Shade(im,l){let a=shadeCache.get(im);if(!a)shadeCache.set(im,a=[]);if(a[l])return a[l];const c=document.createElement('canvas'),p=2;c.width=im.width+p*2;c.height=im.height+p*2;
  const g=c.getContext('2d');if(l>1)g.filter='blur('+(l-1)*.6+'px)';g.drawImage(im,p,p);g.filter='none';g.globalCompositeOperation='source-atop';g.fillStyle='rgba(18,32,16,'+[0,.3,.5,.66][l]+')';g.fillRect(0,0,c.width,c.height);
  const o=document.createElement('canvas');o.width=im.width;o.height=im.height;o.getContext('2d').drawImage(c,-p,-p);return a[l]=o}
// ---- buildings are boxes: the side wall facing the lens shows, in perspective, and turns as you walk past ----
// The sprite is the front of the box. Its lower part is the wall that stands up; the rest is roof seen from above, which
// already stands for the building's depth. The side wall is that standing part, made from the sprite's own outermost wall
// pixels (darkened, as it faces away from the light), drawn in thin slices from the front corner back to the rear one.
const sideCache=new WeakMap();
function sideOf(im){let c=sideCache.get(im);if(c)return c;const w=im.width,h=im.height,g0=document.createElement('canvas');g0.width=w;g0.height=h;const g=g0.getContext('2d');g.drawImage(im,0,0);
  const D=g.getImageData(0,0,w,h).data,hv=Math.max(6,Math.round(h*.42)),y0=h-hv,mk=()=>{const k=document.createElement('canvas');k.width=1;k.height=hv;return k};
  const out={hv,L:mk(),R:mk(),xl:null,xr:null},xs={L:[],R:[]};
  for(const side of['L','R']){const k=out[side].getContext('2d'),id=k.createImageData(1,hv);
    for(let y=0;y<hv;y++){let x=side==='L'?0:w-1;const dx=side==='L'?1:-1;while(x>=0&&x<w&&D[((y0+y)*w+x)*4+3]<128)x+=dx;
      if(x>=0&&x<w){const xi=Math.max(0,Math.min(w-1,x+dx*2)),i=((y0+y)*w+xi)*4,sh=.62+.1*(y/hv);id.data[y*4]=D[i]*sh;id.data[y*4+1]=D[i+1]*sh;id.data[y*4+2]=Math.min(255,D[i+2]*sh*1.05);id.data[y*4+3]=255;xs[side].push(x)}}
    k.putImageData(id,0,0)}
  const med=a=>{if(!a.length)return null;const b=[...a].sort((p,q)=>p-q);return b[b.length>>1]};
  out.xl=med(xs.L);out.xr=med(xs.R);sideCache.set(im,out);return out}
function c3Side(b){const im=b._im||frameOf(b.img,b.x);if(!im)return;const S=sideOf(im);if(S.xl==null)return;
  const left=b.px-im.width/2,eR=left+S.xr+1,eL=left+S.xl,fy=b.py;
  // only the low part of the wall shows: past that the eaves would cover it, and the painted roof cannot turn with it
  const full=Math.max(1,b.dep||2)*TH,rise=c3Y(fy)-c3Y(fy-full),lim=S.hv*c3S(fy)*.45,yb=fy-full*Math.min(1,lim/Math.max(1,rise));
  let ex,tex;if(eR<C3.tx){ex=eR;tex=S.R}else if(eL>C3.tx){ex=eL;tex=S.L}else return;
  const N=8;ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
  for(let i=N-1;i>=0;i--){const ya=fy+(yb-fy)*i/N,yc=fy+(yb-fy)*(i+1)/N,ym=(ya+yc)/2,s=c3S(ym),Xa=c3X(ex,ya),Xb=c3X(ex,yc),x0=Math.min(Xa,Xb),wd=Math.abs(Xb-Xa);if(wd<.3)continue;
    ctx.drawImage(tex,0,0,1,S.hv,Math.floor(x0),c3Y(ym)-S.hv*s,Math.ceil(wd)+1,S.hv*s)}}
// lay a world layer onto the ground plane, one band of rows at a time: each band keeps its own width scale
function c3Proj(k,smooth,step){if(GX.on){gxGround(k,smooth);return}const src=C3.cv[k];if(!src)return;step=step||1;ctx.imageSmoothingEnabled=!!smooth;
  const by=C3.by,bx=C3.bx,bw=C3.bw;let r0=0,Y0=Math.round(c3Y(by));
  for(let r=0;r<C3.bh;r+=step){const r1=Math.min(C3.bh,r+step),Y1=Math.round(c3Y(by+r1));if(Y1<=Y0&&r1<C3.bh)continue;
    if(Y1>0&&Y0<ch&&Y1>Y0){const s=c3S(by+(r0+r1)/2);let xl=C3.tx-C3.cx/s,xr=C3.tx+(cw-C3.cx)/s;xl=Math.max(xl,bx);xr=Math.min(xr,bx+bw);
      if(xr>xl)ctx.drawImage(src,xl-bx,r0,xr-xl,r1-r0,C3.cx+(xl-C3.tx)*s,Y0,(xr-xl)*s,Y1-Y0)}
    r0=r1;Y0=Y1}
  ctx.imageSmoothingEnabled=false}
// the end of the frame: the foliage right at the lens, and where everything clickable has landed
function c3Compose(){C3.air=false;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';c3Foreground();
  // hits drawn in world layers stand where the ground under their feet lands
  for(const h of hits)if(h.sx==null){const fy=h.y+h.h,s=c3S(fy);h.sx=c3X(h.x+h.w/2,fy)-h.w*s/2;h.sy=c3Y(fy)-h.h*s;h.sw=h.w*s;h.sh=h.h*s}
  SC=c3SC;offX=c3OX;offY=c3OY}
function c3End(){C3.active=false}
// ---- the foreground: dark, soft foliage right in front of the lens, sliding past faster than the world ----
// It sits closer to the camera than the nearest ground, so it gets a bigger scale and moves more as the camera pans.
const fgCache=new WeakMap();
function fgOf(im){let c=fgCache.get(im);if(c)return c;c=document.createElement('canvas');const p=6;c.width=im.width+p*2;c.height=im.height+p*2;const g=c.getContext('2d');
  g.filter='blur(1.1px) brightness(.5) contrast(1.2)';g.drawImage(im,p,p);g.filter='none';g.globalCompositeOperation='source-atop';g.fillStyle='rgba(16,34,12,.72)';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';fgCache.set(im,c);return c}
function c3Foreground(){if(!trees.length||cur.indoor||cur.dark)return;const sB=c3S(c3Inv(0,ch)[1]),sF=sB*1.7,span=210;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;ctx.globalAlpha=.92;
  const a=Math.floor((C3.tx-C3.cx/sF)/span)-1,b=Math.ceil((C3.tx+(cw-C3.cx)/sF)/span)+1;
  for(let i=a;i<=b;i++){const h=hash(i*13+7,cur.id.length*5+3);if(h<.35)continue;const t=trees[Math.floor(h*977)%trees.length],im=fgOf(t.img),wx=i*span+(h-.5)*120;
    const X=C3.cx+(wx-C3.tx)*sF,w=im.width*sF,hh=im.height*sF,Y=ch+hh*(.42+.2*hash(i,9));if(X+w/2<0||X-w/2>cw)continue;ctx.drawImage(im,X-w/2,Y-hh,w,hh)}
  ctx.restore();ctx.imageSmoothingEnabled=false}

// ================= 3D buildings (HD-2D): real walls and roofs, painted in pixel art =================
// Tumbledown's houses are small models: boxes for walls, gables and hips for roofs, posts, beams, chimneys, doors and
// windows. Every face is textured at one texel per world pixel, so they sit with the sprites around them. Through the 3D
// camera each model is drawn live, through the same lens as everything else, so its sides turn as you walk past. The flat
// camera gets a picture of the same model (drawn once, straight on), so both cameras, the collision tiles and the
// decoration rules all agree on where a building is and how big it is.
// Units: x is world x; z is world y on the ground (z = y * TW/TH, so a tile is 24 x 24); h is height in sprite pixels.
const B3={ok:null,gl:null,cv:null,pr:null,L:{},tex:{},sp:TH/TW,cp:Math.sqrt(1-(TH/TW)*(TH/TW)),k:TW/TH,mesh:new Map(),ids:0,key:''};
const B3SUN=(()=>{const x=-.4,y=.75,z=.6,l=Math.hypot(x,y,z);return[x/l,y/l,z/l]})();
// what each paint is made of: 1 iron, 2 water, 3 glass, 4 glazed (tile, slate), 5 masonry and plaster (moss, rain streaks), 6 wood (less so)
// 7 thatch and straw, 8 cloth (fades and stains), 9 clay and bone (lichen)
const B3MAT={p_iron:1,p_bars:1,p_water:2,win:3,winS:3,winA:3,winB:3,tile:4,slate:4,ridge:4,stone:5,stoneD:5,plaster:5,boardW:5,wattle:5,forge:5,
  planks:6,wood:6,woodL:6,shingle:6,door:6,doorA:6,doorG:6,shut:6,shutA:6,sign:6,signA:6,logs:6,p_crate:6,p_barrel:6,p_kegs:6,p_wheel:6,p_bark:6,p_logE:6,
  thatch:7,p_hay:7,p_straw:7,p_wicker:7,canvas:8,banner:8,flap:8,flapA:8,sail:8,p_awn:8,p_val:8,p_cloth:8,p_sack:8,p_pot:9,p_skull:9,p_bone:9};
const b3n=v=>{const l=Math.hypot(v[0],v[1],v[2]);return v.map(x=>x/l)},b3mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// the light of the hour: the sun swings from east to west and is low, long and gold at either end; by night a cool moon.
// Overall brightness stays near what it was, because the scene's own grade and darkness already do the dimming.
function b3LightNow(){const m=(typeof minuteOf==='function'?minuteOf():720)%1440,f=(m-360)/840,fc=Math.max(0,Math.min(1,f)),e=Math.sin(Math.PI*fc),az=Math.cos(Math.PI*fc),gold=Math.pow(1-e,1.7);
  const D={sun:b3n([az*.95,.2+.95*e,.36]),c:b3mix([.57,.55,.47],[1,.55,.22],gold),a:b3mix([.46,.49,.58],[.34,.35,.54],gold),day:1};
  const N={sun:b3n([-.35,.75,.45]),c:[.17,.21,.34],a:[.5,.54,.68],day:0},w=Math.max(0,Math.min(1,(Math.min(f,1-f)+.035)/.06));
  return{sun:b3n(b3mix(N.sun,D.sun,w)),c:b3mix(N.c,D.c,w),a:b3mix(N.a,D.a,w),day:w,gold:gold*w,key:Math.round(m/3)}}
B3.noon={sun:B3SUN,c:[.57,.55,.47],a:[.46,.49,.58],day:1,gold:0,key:-1};
function b3SetLight(Lt,lights){const gl=B3.gl,U=B3.L;gl.uniform3fv(U.uSun,Lt.sun);gl.uniform3fv(U.uSunC,Lt.c);gl.uniform3fv(U.uAmb,Lt.a);gl.uniform3fv(U.uFix,Lt.a.map((v,i)=>(v+Lt.c[i]*.45)/.75));gl.uniform1f(U.uDay,Lt.day);
  const n=Math.min(12,lights.length),P=new Float32Array(48),C=new Float32Array(36);for(let i=0;i<n;i++){P.set(lights[i].p,i*4);C.set(lights[i].c,i*3)}gl.uniform1f(U.uNL,n);if(n){gl.uniform4fv(U.uL,P);gl.uniform3fv(U.uLC,C)}}
// lamps, lit windows and fires that throw light on the models near them, after dark: the twelve nearest the middle of the view, lamps and fires first
function b3Lamps(todo){const dk=typeof ambient==='function'?1-ambient():0;if(dk<.22)return[];const k=Math.min(1,(dk-.22)*1.6)*2.8,out=[],cx=C3.tx,cz=C3.ty*B3.k;
  for(const b of todo){const M=b.m3M;if(M.wins&&!M.cen){const lamp=b.p3==='prop';for(const w of M.wins)out.push({p:lamp?[w[0],w[1],w[2],46]:[w[0],w[1]-4,w[2]+10,30],c:lamp?[1.05*k,.7*k,.36*k]:[.8*k,.52*k,.26*k],w:lamp?.45:1})}
    if(M.fire)for(const w of M.fire)out.push({p:[w[0],w[1],w[2],38],c:[1.1*k,.55*k,.2*k],w:.45})}
  for(const o of out)o.d=Math.hypot(o.p[0]-cx,o.p[2]-cz)*o.w;out.sort((a,b)=>a.d-b.d);return out.slice(0,12)}


// ---------- the GL side ----------
// The shader takes the graphics driver a while to compile, so it is handed over while the title is up and collected when it is
// ready (or when the first place is entered, whichever comes first).
function b3Warm(){if(B3.ok!==null||B3.pre)return;try{b3Shaders()}catch(e){return}if(!B3.pre)return;const x=B3.pre.gl.getExtension('KHR_parallel_shader_compile'),t0=performance.now();
  const go=()=>{if(B3.ok!==null)return;const w=performance.now()-t0;if(x?B3.pre.gl.getProgramParameter(B3.pre.pr,x.COMPLETION_STATUS_KHR)||w>15000:w>2500){if(b3Init())b3First()}else setTimeout(go,120)};setTimeout(go,120)}
// a driver finishes its work on a shader at the first thing drawn with it: draw one small wall now, unseen
function b3First(){const gl=B3.gl,M=b3Mesh('first',M=>b3Q(M,'stone',[0,0,8],[8,0,8],[8,8,8],[0,8,8],8,8,{ref:[4,4,-9]}));
  gl.viewport(0,0,8,8);b3SetLight(B3.noon,[]);gl.uniform1f(B3.L.uM,1);gl.uniform4f(B3.L.uC2,0,8,B3.sp,B3.cp);gl.uniform2f(B3.L.uV,8,8);gl.uniform4f(B3.L.uO,0,-4,0,0);b3Run(b3Place(M,0,0));
  const o=document.createElement('canvas');o.width=o.height=8;o.getContext('2d').drawImage(B3.cv,0,0)}
function b3Shaders(){const c=document.createElement('canvas');c.width=8;c.height=8;
    const gl=c.getContext('webgl',{alpha:true,antialias:false,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:false});if(!gl)return;
    const vs=`attribute vec4 aP;attribute vec2 aT;attribute vec4 aE;attribute vec4 aN;
uniform vec4 uAt;uniform vec2 uTs;uniform vec4 uC;uniform vec4 uC2;uniform vec2 uV;uniform vec4 uO;uniform float uM;
varying vec2 vT;varying vec4 vE;varying float vS;varying float vH;varying vec3 vN;varying vec3 vW;varying float vMt;
vec2 turn(vec2 p){return vec2(p.x*uAt.z+p.y*uAt.w,p.y*uAt.z-p.x*uAt.w);}
void main(){vec2 g=turn(aP.xz/64.)+uAt.xy;vec3 p=vec3(g.x,aP.y/64.,g.y);vT=aT*uTs;vE=aE/64.;vS=aP.w/8192.;vH=p.y*uC2.w;vec2 nn=turn(aN.xz);vN=vec3(nn.x,aN.y,nn.y);vW=vec3(p.x,vH,p.z);vMt=aN.w;float sp=uC2.z,cp=uC2.w,rel=p.z-uC2.y,ht=p.y/cp;
 if(uM>.5){float X=p.x-uO.x,Y=p.z*sp-p.y-uO.y,dz=(-rel*cp-ht*sp)/1200.;gl_Position=vec4(X/uV.x*2.-1.,1.-Y/uV.y*2.,dz,1.);}
 else{float d=uC.y-rel*cp-ht*sp;float X=uC.z+uC.x*(p.x-uC2.x)/d,Y=uC.w-uC.x*(p.y-rel*sp)/d;
  float n=20.,f=8000.;float zn=(f+n)/(f-n)-2.*n*f/(f-n)/d;gl_Position=vec4((X/uV.x*2.-1.)*d,(1.-Y/uV.y*2.)*d,zn*d,d);}}`;
    // flat light per face, and a dark line one texel in from every edge: the outline pixel art has, in 3D
    // light: the hour's sun (its angle and colour) over a sky fill; lamps and lit windows near by; a glint off iron, water and glass;
    // and before the light, the wear of years laid on the paint by what each surface is made of (see b3 weathering in DECISIONS.md).
    // Wear is placed per model pixel from where the pixel is in the world, so it stays crisp and runs on across neighbouring faces.
    const fs=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uT;uniform vec3 uSun;uniform vec3 uSunC;uniform vec3 uAmb;uniform vec3 uFix;uniform float uDay;uniform float uNL;uniform float uIvy;uniform vec4 uDye;uniform vec4 uL[12];uniform vec3 uLC[12];
varying vec2 vT;varying vec4 vE;varying float vS;varying float vH;varying vec3 vN;varying vec3 vW;varying float vMt;
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
bool is(float m,float k){return abs(m-k)<.5;}
void main(){vec4 c=texture2D(uT,vT);if(c.a<.5)discard;
 if(uDye.w!=0.){float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),k=uDye.w>0.?1.:smoothstep(.28,.5,(hi-lo)/max(hi,.02));c.rgb=mix(c.rgb,min(vec3(1.),uDye.rgb*dot(c.rgb,vec3(.3,.5,.2))),k);}
 if(vS>1.9){gl_FragColor=vec4(c.rgb*1.12,1.);return;}
 float W=abs(vE.z),e=min(min(vE.x,W-vE.x),min(vE.y,vE.w-vE.y));vec3 n=normalize(vN);float m=vMt,h=vH,up=n.y;
 vec2 uv=abs(n.y)>.92?vec2(vW.x,vW.z*.5):abs(n.x)>abs(n.z)?vec2(vW.z*.5,vW.y-vW.x*sign(n.x)*step(.2,up)):vec2(vW.x,vW.y-vW.z*.5*sign(n.z)*step(.2,up));vec2 px=floor(uv);
 float cell=h2(px),big=vn(px/41.+3.1),f=vn(px/5.3)*.62+vn(px/2.2+7.)*.38,lum=dot(c.rgb,vec3(.3,.5,.2));
 bool hard=(m>3.5&&m<6.5)||is(m,9.);vec3 a=c.rgb;
 vec3 moss=mix(vec3(.3,.42,.17),vec3(.5,.57,.25),h2(floor(px/2.)+5.))*(.5+1.15*lum);float fm=vn(px/3.4+1.3)*.62+h2(px+.5)*.38;
 if(m>.5){
  // mud splashed up from the ground, with a ragged top
  float lip=2.2+2.6*h2(vec2(px.x,1.))+2.*big;if(h<lip&&up<.5)a=mix(a,a*vec3(.6,.5,.4),.2+.5*(1.-h/lip));
  // edges and corners worn pale where hands, weather and carts have rubbed them
  if(hard&&vE.z>0.&&e>=1.&&e<2.6&&cell>.5)a=mix(a,a*1.18+.03,.8);
  // moss and grime on what faces the sky: roofs, ledges, the well rim, tops of walls, rails and crates
  if(hard||is(m,7.)){float k=smoothstep(.3,.9,up)*(.45+.8*big)*(.35+.85*vn(px/11.+9.));if(fm<k*.72)a=mix(a,moss,.75);else if(fm<k*.75+.07)a*=.84;}
  // and green creeping up from the foot of walls and posts
  if((is(m,5.)||is(m,6.))&&up<.5){float g=1.-smoothstep(0.,4.+6.*big,h);if(fm<g*.75)a=mix(a,moss*.85,.6);}
  // lichen: pale yellow-green and rust-orange freckles on stone, tile and clay
  if(is(m,4.)||is(m,5.)||is(m,9.)){float l=h2(floor(px/vec2(2.,1.))+11.);if(l>.982-.02*big)a=mix(a,l>.993?vec3(.82,.56,.3):vec3(.8,.79,.55),.7);}
  // hairline cracks in masonry and plaster: thin contours of a slow noise, only in some stretches of wall
  if(is(m,5.)&&up<.6){float cn=vn(px/6.5+17.);if(abs(cn-.5)<.028&&vn(px/23.+5.)>.56)a*=.58;}
  // rain streaks down from the tops of walls and boards
  if((is(m,5.)||is(m,6.))&&up<.5){float s=step(.8,h2(vec2(px.x,3.)))*smoothstep(vE.w*.3,vE.w,vE.y)*(.5+.5*h2(vec2(px.x,floor(px.y/3.))));a*=1.-.17*s;}
  // ivy climbing some walls in ragged columns, thinning to a few leaves at its top
  if(uIvy>.5&&is(m,5.)&&up<.3){float iv=vn(vec2(px.x/15.,2.7+floor(vW.z/60.))),top=(iv-.6)*170.*(.55+big);
   if(iv>.6&&h<top+3.*h2(px)){float lf=h2(floor(px/2.)+23.);if(lf>.3+.4*smoothstep(top*.5,top,h))a=mix(vec3(.15,.27,.11),vec3(.33,.47,.19),lf*lf)*(cell>.85?1.25:1.);}}
  // wood greys to silver where the sun and rain reach it most, and rots dark at the foot
  if(is(m,6.)){float sv=clamp(.35*up+.3*big+h/90.,0.,.7);a=mix(a,vec3(lum*1.08,lum*1.06,lum*1.02),sv*.6);if(h<3.5&&cell>.4)a*=.82;}
  // rust on iron: blotches, speckles and drips below them
  if(is(m,1.)){float r=f-.3*big;if(r<.38||cell>.93||(h2(vec2(px.x,9.))>.75&&vn(vec2(px.x*.5,px.y/7.))<.35))a=mix(a,vec3(.5,.26,.13)*(.75+.5*cell),.65);}
  // thatch and straw: sodden dark clumps
  if(is(m,7.)&&f<.33)a*=vec3(.7,.68,.58);
  // cloth: faded by the sun on top, water-marked below
  if(is(m,8.)){a=mix(a,vec3(lum)*1.05+.05,.12+.28*smoothstep(.2,.9,up));if(f<.22)a*=.84;if(h<6.&&cell>.6)a*=.88;}
 }
 vec3 lit=vS<0.?(uAmb+uSunC*max(0.,dot(n,uSun)))*(-vS):uFix*vS;vec3 col=a*lit;
 if(vE.z>0.&&e<1.)col*=.5;
 col*=.66+.34*smoothstep(0.,14.,h);
 if(m>.5&&m<4.5){vec3 hv=normalize(uSun+vec3(0.,.5,.86));float sp=m<1.5?14.:m<2.5?50.:m<3.5?36.:7.,ks=m<1.5?.7:m<2.5?1.:m<3.5?.55:.16;
  float pane=m>2.5&&m<3.5?smoothstep(.3,.55,lum):1.;if(is(m,1.))ks*=step(.4,f-.3*big);col+=uSunC*pow(max(0.,dot(n,hv)),sp)*ks*1.7*uDay*pane;
  if(m>2.5&&m<3.5)col=mix(col,vec3(.72,.84,.96)*(uAmb+uSunC*.4),.24*uDay*pane);}
 for(int i=0;i<12;i++){if(float(i)>=uNL)break;vec3 d=uL[i].xyz-vW;float r2=dot(d,d),q=uL[i].w*uL[i].w;col+=a*uLC[i]*(q/(q+r2))*max(.2,dot(n,normalize(d)));}
 gl_FragColor=vec4(col,1.);}`;
    const pr=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o);return o};
    const v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs);gl.linkProgram(pr);B3.pre={gl,c,pr,v,f}}
function b3Init(){if(B3.ok!==null)return B3.ok;B3.ok=false;
  try{if(!B3.pre)b3Shaders();if(!B3.pre)return false;const{gl,c,pr,v,f}=B3.pre;
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error([gl.getShaderInfoLog(v),gl.getShaderInfoLog(f),gl.getProgramInfoLog(pr)].join(' '));gl.useProgram(pr);
    for(const n of['aP','aT','aE','aN'])B3.L[n]=gl.getAttribLocation(pr,n);for(const n of['uAt','uTs','uDye','uIvy','uC','uC2','uV','uO','uM','uT','uSun','uSunC','uAmb','uFix','uDay','uNL','uL','uLC'])B3.L[n]=gl.getUniformLocation(pr,n);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
    B3.gl=gl;B3.cv=c;B3.pr=pr;b3Textures();if(typeof b3Textures2==='function')b3Textures2();if(typeof p3Textures==='function')p3Textures();if(typeof ktTextures==='function')ktTextures();if(typeof ktTextures3==='function')ktTextures3();B3.ok=true}
  catch(e){console.warn('3D buildings off:',e&&e.message);B3.ok=false}
  return B3.ok}
// a paint is only described at first; it is painted and handed to the graphics chip the first time a model on screen wears it
function b3Tex(name,p,rep){B3.tex[name]={t:null,w:p.w,h:p.h,paint:p.paint,rep,lum:.5}}
function b3T(name){const o=B3.tex[name];if(o.t)return o;const gl=B3.gl,c=o.paint(),t=o.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const w=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
  // how bright the paint is on the whole, for dyeing it: of a part-coloured paint, only the coloured part counts
  const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,part=B3PART.has(name);let s=0,n=0;for(let i=0;i<d.length;i+=4){const hi=Math.max(d[i],d[i+1],d[i+2]),lo=Math.min(d[i],d[i+1],d[i+2]);if(d[i+3]<128||part&&(hi-lo)/(hi||1)<.4)continue;s+=(d[i]*.3+d[i+1]*.5+d[i+2]*.2)/255;n++}
  o.lum=n?Math.max(.08,s/n):.5;return o}

// ---------- the paint: every material, drawn as pixel art ----------
function b3C(h,k){const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'}
function b3Paint(w,h,seed,fn){return{w,h,paint(){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),R=rng(seed);
  const F=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,ww,hh)},P=(x,y,col)=>{g.fillStyle=col;g.fillRect(((x%w)+w)%w,((y%h)+h)%h,1,1)},pick=a=>a[(R()*a.length)|0];
  fn({g,R,F,P,pick,w,h});return c}}}
// stones laid in courses; wraps left to right so it tiles
function b3Stone(seed,cols,mortar,ch){return b3Paint(64,64,seed,({R,F,P,pick})=>{F(0,0,64,64,mortar);
  for(let r=0;r<64/ch;r++){let x=-((R()*10)|0);const y=r*ch;while(x<64){const sw=8+((R()*10)|0),c=pick(cols),k=.92+R()*.16;
    for(let xx=1;xx<sw;xx++)for(let yy=1;yy<ch;yy++){const t=yy===1?1.14:yy===ch-1?.8:xx===1?1.06:xx===sw-1?.88:1;P(x+xx,y+yy,b3C(c,k*t*(R()<.06?.9:1)))}
    if(R()<.3)P(x+2+((R()*(sw-4))|0),y+2+((R()*(ch-3))|0),b3C(c,.7));x+=sw}}})}
function b3Textures(){const T=(n,c,r)=>b3Tex(n,c,r);
  T('stone',b3Stone(11,['#9a9284','#8a8476','#a8a092','#7e786c','#948a7a'],'#4a463e',8),1);
  T('stoneD',b3Stone(12,['#6e6458','#62584e','#7a6e60','#585048','#6a5e50'],'#2e2a26',7),1);
  T('plaster',b3Paint(64,64,13,({R,F,P})=>{F(0,0,64,64,'#e4d4ae');for(let i=0;i<520;i++)P((R()*64)|0,(R()*64)|0,R()<.6?'#d6c49c':'#efe2c0');
    for(let k=0;k<5;k++){let x=(R()*64)|0,y=(R()*64)|0;for(let s=0;s<6+R()*8;s++){P(x,y,'#b8a47e');x+=R()<.5?1:0;y+=1;if(R()<.3)x--}}
    const px=(R()*40)|0,py=(R()*40)|0;F(px,py,9,6,'#c8b48e');for(let yy=0;yy<6;yy+=3)for(let xx=(yy%2)*2;xx<9;xx+=4)F(px+xx,py+yy,3,2,'#a86a4c')}),1);
  T('planks',b3Paint(64,64,14,({R,F,P,pick})=>{for(let b=0;b<8;b++){const c=pick(['#8e5c36','#84542f','#966440','#7c4e2c']),x=b*8;F(x,0,8,64,c);F(x,0,1,64,'#3e2616');F(x+1,0,1,64,b3C(c,1.1));
    for(let s=0;s<5;s++){const gx=x+2+((R()*5)|0),gy=(R()*64)|0,gl=6+((R()*16)|0);for(let y=0;y<gl;y++)P(gx,gy+y,b3C(c,.84))}
    const j=(R()*64)|0;F(x+1,j,7,1,'#4a2e1a');if(R()<.6){const kx=x+3+((R()*3)|0),ky=(R()*60)|0;P(kx,ky,'#4a2e1a');P(kx+1,ky,'#4a2e1a');P(kx,ky+1,'#5a3820')}
    P(x+4,j+2,'#2a2a2a');P(x+4,j-2,'#2a2a2a')}}),1);
  T('wattle',b3Paint(64,64,15,({R,F,P})=>{F(0,0,64,64,'#bca070');for(let i=0;i<700;i++)P((R()*64)|0,(R()*64)|0,R()<.5?'#ac9060':'#ccb27e');
    for(let k=0;k<4;k++){const y0=(R()*60)|0,x0=(R()*40)|0;for(let r=0;r<3;r++)for(let x=0;x<16;x++)P(x0+x,y0+r*2+((x>>2)%2),'#7a5e3a')}
    for(let x=0;x<64;x++){if(R()<.5)P(x,63,'#8a6e46');if(R()<.3)P(x,62,'#9a7e54')}}),1);
  T('wood',b3Paint(16,16,16,({R,F,P})=>{F(0,0,16,16,'#5e3c24');for(let s=0;s<10;s++){const x=(R()*16)|0,y=(R()*16)|0;for(let k=0;k<5;k++)P(x,y+k,'#46291a')}for(let s=0;s<6;s++)P((R()*16)|0,(R()*16)|0,'#74502e')}),1);
  T('woodL',b3Paint(16,16,17,({R,F,P})=>{F(0,0,16,16,'#7a5232');for(let s=0;s<10;s++){const x=(R()*16)|0,y=(R()*16)|0;for(let k=0;k<5;k++)P(x+k,y,'#5e3c24')}}),1);
  // roofs: v runs from the ridge (top of the texture) down to the eaves
  T('tile',b3Paint(64,64,18,({R,F,P,pick})=>{F(0,0,64,64,'#5a2218');for(let r=0;r<8;r++){const y=r*8,o=(r%2)*4;for(let x=-o;x<64;x+=8){const c=pick(['#b4503a','#a84832','#c05a40','#9c4430','#b85838']);
    for(let xx=1;xx<8;xx++)for(let yy=0;yy<7;yy++){if(yy===6&&(xx===1||xx===7))continue;const t=yy<2?1.12:yy>4?.84:xx<3?1.05:1;P(x+xx,y+yy,b3C(c,t))}
    if(R()<.07){P(x+3,y+3,'#6a7a3a');P(x+4,y+4,'#7a8a44');P(x+3,y+4,'#56662e')}}}}),1);
  T('slate',b3Paint(64,64,19,({R,F,P,pick})=>{F(0,0,64,64,'#262a32');for(let r=0;r<64/6;r++){const y=r*6;let x=-((R()*6)|0);while(x<64){const sw=6+((R()*4)|0),c=pick(['#5c6676','#66707e','#525c6a','#707a88','#5a6270']);
    for(let xx=1;xx<sw;xx++)for(let yy=0;yy<5;yy++)P(x+xx,y+yy,b3C(c,yy===0?1.12:yy===4?.82:1));if(R()<.08)P(x+2,y+2,'#8a9068');x+=sw}}}),1);
  T('shingle',b3Paint(64,64,20,({R,F,P,pick})=>{F(0,0,64,64,'#3a2414');for(let r=0;r<8;r++){const y=r*8;let x=-((R()*7)|0);while(x<64){const sw=5+((R()*5)|0),c=pick(['#8a6040','#7e5636','#946a48','#74502e','#6a4a2c']);
    for(let xx=1;xx<sw;xx++)for(let yy=0;yy<7;yy++)P(x+xx,y+yy,b3C(c,yy<1?1.15:yy>5?.78:1));if(R()<.1)for(let yy=1;yy<6;yy++)P(x+2,y+yy,b3C(c,.8));if(R()<.06){P(x+2,y+3,'#6a7a3a');P(x+3,y+3,'#7a8a44')}x+=sw}}}),1);
  T('thatch',b3Paint(64,64,21,({R,F,P,pick})=>{F(0,0,64,64,'#a88848');for(let x=0;x<64;x++){let y=0;while(y<64){const L=3+((R()*7)|0),c=pick(['#c8a45a','#a88440','#d8b86a','#987838','#b8944c','#8c7a5a']);for(let k=0;k<L;k++)P(x,y+k,c);y+=L}}
    for(let y=0;y<64;y+=16){let r=0;for(let x=0;x<64;x++){if(R()<.35)r=(R()*3)|0;const e=y+13+r;P(x,e,'#7a6030');P(x,e+1,'#8a6c38');if(R()<.5)P(x,e-1,'#94763e');P(x,y+((x*7)%3===0?1:0),'#dcc078')}}
    for(let i=0;i<40;i++){const x=(R()*64)|0,y=(R()*64)|0;P(x,y,'#7a8648')}}),1);
  T('canvas',b3Paint(64,64,22,({R,F,P})=>{for(let x=0;x<64;x+=8){F(x,0,8,64,(x/8)%2?'#2e7c7a':'#e4d8b4')}for(let i=0;i<300;i++){const x=(R()*64)|0,y=(R()*64)|0;P(x,y,'rgba(60,40,20,.15)')}}),1);
  T('soot',b3Paint(8,8,23,({F})=>{F(0,0,8,8,'#3a3430');F(2,2,4,4,'#141010')}),1);
  T('ridge',b3Paint(16,8,24,({F,P,R})=>{F(0,0,16,8,'#6a2a1e');for(let x=0;x<16;x+=4){F(x,1,3,5,'#9c4430');P(x,1,'#c05a40')}}),1);
  // details: drawn to the size of their face, not repeated
  T('door',b3Paint(22,36,30,({F,P})=>{F(0,0,22,36,'#3a2414');for(let b=0;b<4;b++){F(2+b*4.5|0,2,4,34,['#7a4c2c','#6e4428','#845432','#704628'][b])}
    for(const y of[8,26]){F(2,y,18,2,'#2a2624');for(let x=4;x<20;x+=4)P(x,y,'#6a6660')}F(16,18,2,2,'#c8a040');P(16,18,'#f0d070');F(0,0,22,2,'#4a2e1a');F(0,0,2,36,'#4a2e1a');F(20,0,2,36,'#4a2e1a')}));
  T('doorH',b3Paint(34,48,31,({g,F,P})=>{F(0,0,34,48,'#6e6658');for(let y=0;y<48;y+=6)for(let x=(y/6)%2*5;x<34;x+=10)F(x,y,1,6,'#4a463e');
    g.clearRect(0,0,34,10);g.fillStyle='#6e6658';g.beginPath();g.ellipse(17,12,17,12,0,Math.PI,0);g.fill();g.fillStyle='#4a463e';g.fillRect(0,12,34,1);
    g.fillStyle='#3a2414';g.beginPath();g.ellipse(17,14,13,10,0,Math.PI,0);g.fill();F(4,14,26,34,'#3a2414');
    for(let b=0;b<6;b++)F(5+b*4,13,3,35,['#7a4c2c','#6e4428','#845432','#704628','#7a4c2c','#6a4226'][b]);F(16,10,2,38,'#2a1810');
    for(const y of[20,38]){F(5,y,24,2,'#2a2624');for(let x=6;x<29;x+=3)P(x,y,'#7a766e')}F(13,28,2,3,'#c8a040');F(19,28,2,3,'#c8a040')}));
  T('doorO',b3Paint(26,36,32,({F,P,R})=>{F(0,0,26,36,'#4a3a2a');F(2,2,22,34,'#1c120c');for(let y=20;y<36;y++)for(let x=3;x<23;x++)if(R()<(y-20)/22)P(x,y,R()<.5?'#a8401c':'#d8762a');F(0,0,26,2,'#2e2a26')}));
  T('win',b3Paint(14,16,33,({F,P})=>{F(0,0,14,16,'#3a2414');F(2,2,10,11,'#f0c060');F(2,2,5,5,'#ffe4a0');F(7,8,5,5,'#d89640');F(6,2,2,11,'#4a2e1a');F(2,7,10,1,'#4a2e1a');F(0,13,14,3,'#8a6440');F(0,13,14,1,'#a88058')}));
  T('winS',b3Paint(10,14,34,({F})=>{F(0,0,10,14,'#3a2414');F(2,2,6,9,'#f0c060');F(2,2,3,4,'#ffe4a0');F(5,6,3,5,'#d89640');F(4,2,1,9,'#4a2e1a');F(0,11,10,3,'#8a6440')}));
  T('shut',b3Paint(6,16,35,({F})=>{F(0,0,6,16,'#2e5a3a');F(1,1,4,14,'#3e7a4a');F(1,4,4,1,'#2e5a3a');F(1,11,4,1,'#2e5a3a');F(1,1,1,14,'#4e9058')}));
  T('banner',b3Paint(12,32,36,({g,F,P})=>{F(0,0,12,28,'#5a2a7a');F(0,0,12,2,'#c8a040');F(0,0,1,28,'#7a44a0');F(11,0,1,28,'#3e1c56');
    F(4,8,4,1,'#e8c860');F(5,9,2,3,'#e8c860');F(4,12,4,1,'#e8c860');F(5,13,2,3,'#e8c860');F(4,16,4,1,'#e8c860');
    for(let x=0;x<12;x++){const d=x<6?x:11-x;F(x,28,1,Math.max(0,4-d),'#5a2a7a')}P(0,27,'#c8a040');P(11,27,'#c8a040')}));
  T('sign',b3Paint(20,14,37,({F,P})=>{F(0,0,20,14,'#3a2414');F(1,1,18,12,'#8a5a34');F(1,1,18,1,'#a87444');
    F(7,3,5,7,'#f0e0a0');F(9,3,4,5,'#8a5a34');F(8,2,3,1,'#f0e0a0');F(8,10,3,1,'#f0e0a0');P(14,4,'#f0e0a0');P(15,3,'#f0e0a0');P(15,5,'#f0e0a0');P(16,4,'#f0e0a0')}));
  T('forge',b3Paint(16,12,38,({F,P})=>{F(0,0,16,12,'#2e2a26');F(2,2,12,9,'#e8862a');F(3,3,10,4,'#ffd060');F(5,4,6,2,'#fff0b0');F(2,9,12,2,'#a8401c');F(7,2,2,9,'#2e2a26')}));
  T('flowers',b3Paint(16,6,39,({F,P,R})=>{F(0,2,16,4,'#5c3a22');F(0,2,16,1,'#7a5232');for(let x=0;x<16;x++){P(x,1,R()<.5?'#3e7a3a':'#4e9a44');if(R()<.45)P(x,0,['#e84a6a','#f0d040','#f4f0f0','#a060d0'][(R()*4)|0]);else if(R()<.5)P(x,0,'#3e7a3a')}}));
  T('emblem',b3Paint(16,10,40,({F,P})=>{F(0,0,16,10,'#5a2a7a');F(0,9,16,1,'#c8a040');F(6,2,4,1,'#e8c860');F(7,3,2,2,'#e8c860');F(6,5,4,1,'#e8c860');F(7,6,2,2,'#e8c860');F(5,8,6,1,'#e8c860')}));
  // the same things at the scale of the people who use them: a door is a head taller than the hero
  T('doorA',b3Paint(26,46,60,({R,F,P})=>{F(0,0,26,46,'#2e1c10');for(let b=0;b<5;b++){const x=1+b*5,c=['#7a4c2c','#6e4428','#845432','#704628','#7c4e2e'][b];F(x,1,4,45,c);F(x,1,1,45,b3C(c,1.14));for(let k=0;k<4;k++){const y=(R()*38)|0;for(let q=0;q<5;q++)P(x+1+((R()*3)|0),y+q,b3C(c,.84))}}
    for(const y of[8,35]){F(1,y,20,3,'#24201e');F(1,y,20,1,'#4a4642');F(21,y+1,2,1,'#24201e');for(let x=3;x<20;x+=5)P(x,y+1,'#8a867e')}
    F(9,13,8,8,'#24160c');F(10,14,6,6,'#e8b450');F(10,14,3,3,'#ffe0a0');F(12,14,1,6,'#3a2414');F(10,17,6,1,'#3a2414');
    F(20,24,3,5,'#3a342e');F(21,25,1,3,'#d8ac48');P(21,25,'#ffe090');F(0,0,26,1,'#1c1008')}));
  T('doorG',b3Paint(40,54,61,({g,R,F,P})=>{const arch=(r,cy,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(20,cy,r,r*.72,0,Math.PI,0);g.fill();g.fillRect(20-r,cy,r*2,54-cy)};
    arch(20,15,'#4a463e');for(let y=15;y<54;y+=7)for(const x of[0,35]){F(x,y,5,6,'#7c7466');F(x,y,5,1,'#968e7e')}for(let i=0;i<9;i++){const a=Math.PI+Math.PI*(i+.5)/9,x=20+Math.cos(a)*17.5,y=15+Math.sin(a)*12.4;F(Math.round(x)-2,Math.round(y)-2,4,4,i===4?'#a89a7c':'#7c7466');F(Math.round(x)-2,Math.round(y)-2,4,1,i===4?'#c8ba98':'#968e7e')}
    arch(15,16,'#22140a');g.save();g.beginPath();g.ellipse(20,17,14,10,0,Math.PI,0);g.rect(6,17,28,37);g.clip();
    for(let b=0;b<7;b++){const x=6+b*4,c=['#8a5632','#7a4c2c','#6e4428','#845432','#704628','#7a4c2c','#8a5632'][b];F(x,4,4,50,c);F(x,4,1,50,b3C(c,.7));F(x+1,4,1,50,b3C(c,1.12))}
    F(19,4,2,50,'#1c1008');for(const y of[19,41]){F(6,y,28,3,'#24201e');F(6,y,28,1,'#524e48');for(let x=8;x<34;x+=4)if(x!==20)P(x,y+1,'#9a968c')}g.restore();
    for(const x of[16,22]){F(x,29,3,5,'#8a6420');F(x,29,3,1,'#f0cc68');P(x+1,31,'#22140a')}}));
  T('doorF',b3Paint(32,46,62,({R,F,P})=>{F(0,0,32,46,'#120a08');// the smithy: a dark room, the hearth against its back wall, light spilling over the floor
    F(3,4,26,27,'#1e1210');for(let y=6;y<30;y+=5)for(let x=3+(y%2)*3;x<28;x+=7){F(x,y,6,4,'#2a1a16')}F(8,8,16,3,'#3a2a22');F(9,11,14,18,'#0c0606');
    F(10,18,12,10,'#a8401c');F(11,16,10,9,'#d8662a');F(12,17,8,7,'#f0962e');F(14,18,4,5,'#ffd868');P(13,14,'#f0962e');P(18,13,'#d8662a');P(15,12,'#d8662a');F(8,28,16,3,'#4a3a32');F(8,28,16,1,'#c86a34');
    for(let y=31;y<46;y++)for(let x=1;x<31;x++){const d=Math.abs(x-15.5)/(9+(y-31)*.5),k=(1-d)*(1-(y-31)/18);F(x,y,1,1,k>R()*.6+.5?'#7a3c22':k>R()*.5+.12?'#4e281a':'#2a1814')}
    F(22,30,7,2,'#4a4a52');F(23,29,8,2,'#7a7a84');F(24,32,3,5,'#33333a');F(22,37,7,2,'#4a4a52')}));
  T('forgeA',b3Paint(22,18,63,({F})=>{F(0,0,22,18,'#1c1412');F(1,1,20,16,'#c85a24');F(2,4,18,11,'#e8862a');F(4,6,14,7,'#ffc050');F(7,8,8,4,'#fff0b0');for(const x of[4,8,12,16])F(x,0,2,18,'#241c1a');F(0,8,22,1,'#241c1a')}));
  T('winA',b3Paint(18,22,64,({F,P})=>{F(0,0,18,22,'#3a2414');F(2,2,14,18,'#e8b04c');F(2,2,14,8,'#f4c868');F(3,3,4,4,'#ffe8b0');F(11,3,3,3,'#ffe0a0');F(9,12,7,7,'#c8842e');F(3,12,3,4,'#f0c060');
    F(8,2,2,18,'#4a2e1a');F(2,10,14,2,'#4a2e1a');F(0,0,18,2,'#54341e');F(0,0,2,22,'#4e301c')}));
  T('winB',b3Paint(12,16,65,({F})=>{F(0,0,12,16,'#3a2414');F(2,2,8,12,'#e8b04c');F(2,2,8,5,'#f4c868');F(2,2,3,3,'#ffe8b0');F(7,9,3,4,'#c8842e');F(5,2,2,12,'#4a2e1a');F(2,7,8,1,'#4a2e1a');F(0,0,12,2,'#54341e')}));
  T('shutA',b3Paint(7,22,66,({F})=>{F(0,0,7,22,'#264c30');F(1,1,5,20,'#3e7a4a');F(1,1,1,20,'#549a60');for(let y=3;y<20;y+=3)F(2,y,3,1,'#2e5e3a');F(1,10,5,2,'#3e7a4a');F(3,5,1,1,'#264c30')}));
  T('flowA',b3Paint(22,7,67,({F,P,R})=>{F(0,3,22,4,'#5c3a22');F(0,3,22,1,'#7a5232');for(let x=0;x<22;x++){P(x,2,R()<.5?'#3e7a3a':'#4e9a44');P(x,1,R()<.5?'#3e7a3a':'#5eaa50');if(R()<.5){const c=['#e84a6a','#f0d040','#f4f0f0','#b070e0'][(R()*4)|0];P(x,0,c);P(x,1,b3C(c,.85))}}}));
  T('signA',b3Paint(18,15,68,({F,P})=>{F(0,0,18,15,'#2e1c10');F(1,1,16,13,'#8a5a34');F(1,1,16,1,'#b07c48');F(1,13,16,1,'#6a4226');F(5,4,6,8,'#f0dca0');F(5,3,6,2,'#fffaf0');P(4,4,'#fffaf0');F(5,11,6,1,'#c8a868');F(7,6,1,5,'#d0b070');F(9,6,1,5,'#d0b070');F(11,5,3,1,'#f0dca0');F(13,6,1,3,'#f0dca0');F(11,9,3,1,'#f0dca0')}));
  T('flapA',b3Paint(24,44,69,({g,F,P})=>{g.clearRect(0,0,24,44);g.fillStyle='#160e08';g.beginPath();g.moveTo(12,3);g.lineTo(22,44);g.lineTo(2,44);g.fill();g.fillStyle='#2e1e12';g.beginPath();g.moveTo(12,14);g.lineTo(18,44);g.lineTo(6,44);g.fill();
    g.fillStyle='#246664';g.beginPath();g.moveTo(12,2);g.lineTo(5,22);g.lineTo(1,44);g.lineTo(6,44);g.lineTo(9,24);g.fill();g.beginPath();g.moveTo(12,2);g.lineTo(19,22);g.lineTo(23,44);g.lineTo(18,44);g.lineTo(15,24);g.fill();F(5,23,5,1,'#d8ac48');F(15,23,4,1,'#d8ac48')}));
  T('flap',b3Paint(16,28,41,({g,F})=>{F(0,0,16,28,'#e4d8b4');g.fillStyle='#1c140c';g.beginPath();g.moveTo(8,4);g.lineTo(14,28);g.lineTo(2,28);g.fill();F(7,4,2,24,'#2e7c7a')}));
}

// ---------- the joinery: faces, boxes, gables and hips ----------
const b3sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],b3dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function b3Face(M,tex,pts,loc,W,H,o){o=o||{};const T=B3.tex[tex];if(!T){if(!B3.miss)B3.miss=new Set();B3.miss.add(tex);return}const cp=B3.cp,P=pts.map(p=>[p[0],p[1]/cp,p[2]]);
  const a=P[0],e1=b3sub(P[1],a),e2=b3sub(P[P.length-1],a);let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);
  const cen=[0,0,0];for(const p of P){cen[0]+=p[0]/P.length;cen[1]+=p[1]/P.length;cen[2]+=p[2]/P.length}const rf=o.ref||M.ref,ref=[rf[0],rf[1]/cp,rf[2]];
  if(Math.abs(n[1])>.2){if(n[1]<0)n=n.map(v=>-v)}else if(b3dot(n,b3sub(cen,ref))<0)n=n.map(v=>-v);
  const sh=o.sh!=null?o.sh:-(o.k||1),mt=B3MAT[tex]||0,G=M.g[tex]||(M.g[tex]={v:[],i:[]}),b0=G.v.length/15,ol=o.ol===false?-1:1;
  pts.forEach((p,i)=>{const u=loc[i][0],w=loc[i][1];G.v.push(p[0],p[1],p[2],u+(o.u0||0),H-w+(o.v0||0),u,w,ol*W,H,sh,n[0],n[1],n[2],mt,0);M.vs.push(p)});
  for(let i=1;i<pts.length-1;i++)G.i.push(b0,b0+i,b0+i+1)}
function b3Q(M,tex,a,b,c,d,W,H,o){b3Face(M,tex,[a,b,c,d],[[0,0],[W,0],[W,H],[0,H]],W,H,o)}
// a slope's length on screen, so roof texels stay square to the eye
const b3Len=(e,r)=>Math.max(Math.hypot(r[0]-e[0],(r[2]-e[2])*B3.sp-(r[1]-e[1])),.5*Math.hypot(r[0]-e[0],r[1]-e[1],r[2]-e[2]));
function b3Box(M,tex,x0,x1,h0,h1,z0,z1,o){o=o||{};const ref=[(x0+x1)/2,(h0+h1)/2,(z0+z1)/2],O=Object.assign({},o,{ref}),W=x1-x0,D=z1-z0,H=h1-h0;
  b3Q(M,tex,[x0,h0,z1],[x1,h0,z1],[x1,h1,z1],[x0,h1,z1],W,H,O);
  b3Q(M,tex,[x0,h0,z0],[x0,h0,z1],[x0,h1,z1],[x0,h1,z0],D,H,O);b3Q(M,tex,[x1,h0,z1],[x1,h0,z0],[x1,h1,z0],[x1,h1,z1],D,H,O);
  if(!o.noBack)b3Q(M,tex,[x1,h0,z0],[x0,h0,z0],[x0,h1,z0],[x1,h1,z0],W,H,O);
  if(o.top!==false)b3Q(M,o.top||tex,[x0,h1,z1],[x1,h1,z1],[x1,h1,z0],[x0,h1,z0],W,Math.max(1,D*B3.sp),O)}
// walls of a box with no lid: front, sides and back
function b3Walls(M,tex,x0,x1,h0,h1,z0,z1,o){b3Box(M,tex,x0,x1,h0,h1,z0,z1,Object.assign({top:false},o||{}))}
// a pitched roof whose ridge runs left to right, with gable walls under each end
function b3Gable(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,th=o.th||3,zm=(z0+z1)/2,half=(z1-z0)/2,sl=rise/half,He=H-ov*sl,Hr=H+rise,xa=x0-ov,xb=x1+ov,za=z0-ov,zb=z1+ov,W=xb-xa;
  const L=b3Len([xa,He,zb],[xa,Hr,zm]),Lb=b3Len([xa,He,za],[xa,Hr,zm]);
  b3Q(M,o.tex,[xa,He,zb],[xb,He,zb],[xb,Hr,zm],[xa,Hr,zm],W,L,{k:1.04});
  b3Q(M,o.tex,[xb,He,za],[xa,He,za],[xa,Hr,zm],[xb,Hr,zm],W,Lb);
  const E=o.edge||'wood';b3Q(M,E,[xa,He-th,zb],[xb,He-th,zb],[xb,He,zb],[xa,He,zb],W,th,{sh:.62});
  for(const x of[xa,xb]){const s=x===xa?-1:1,ref=[x-s*20,Hr*.6,zm];
    b3Q(M,E,[x,He-th,zb],[x,Hr-th,zm],[x,Hr,zm],[x,He,zb],L,th,{ref});b3Q(M,E,[x,Hr-th,zm],[x,He-th,za],[x,He,za],[x,Hr,zm],Lb,th,{ref})}
  if(o.ridge)b3Q(M,o.ridge,[xa,Hr-1,zm+3],[xb,Hr-1,zm+3],[xb,Hr+2,zm],[xa,Hr+2,zm],W,4,{k:1.02,ol:false});
  if(o.gtex)for(const x of[x0,x1]){const D=z1-z0;b3Face(M,o.gtex,[[x,H,z0],[x,H,z1],[x,Hr,zm]],[[0,0],[D,0],[D/2,rise]],D,rise,{v0:o.gv0||0})}
  return{He,Hr}}
// a pitched roof whose ridge runs toward the lens (porches, tents): gables face front and back
function b3GableZ(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,ovz=o.ovz==null?ov:o.ovz,th=o.th||3,xm=(x0+x1)/2,half=(x1-x0)/2,sl=rise/half,He=H-ov*sl,Hr=H+rise,xa=x0-ov,xb=x1+ov,za=z0-(o.noBackOv?0:ovz),zb=z1+ovz,D=zb-za;
  const L=b3Len([xa,He,zb],[xm,Hr,zb]);
  b3Q(M,o.tex,[xa,He,za],[xa,He,zb],[xm,Hr,zb],[xm,Hr,za],D,L);b3Q(M,o.tex,[xb,He,zb],[xb,He,za],[xm,Hr,za],[xm,Hr,zb],D,L);
  const E=o.edge||'wood',ref=[xm,Hr*.5,zb-20];b3Q(M,E,[xa,He-th,zb],[xm,Hr-th,zb],[xm,Hr,zb],[xa,He,zb],L,th,{ref});b3Q(M,E,[xm,Hr-th,zb],[xb,He-th,zb],[xb,He,zb],[xm,Hr,zb],L,th,{ref});
  if(o.gtex){const W=x1-x0;b3Face(M,o.gtex,[[x0,H,z1],[x1,H,z1],[xm,Hr,z1]],[[0,0],[W,0],[W/2,rise]],W,rise,{ref:[xm,H,z1-20]});
    if(o.back)b3Face(M,o.gtex,[[x1,H,z0],[x0,H,z0],[xm,Hr,z0]],[[0,0],[W,0],[W/2,rise]],W,rise,{ref:[xm,H,z0+20]})}
  return{He,Hr}}
// a hipped roof: four slopes, the short ends leaning in
function b3Hip(M,o){const{x0,x1,z0,z1,H,rise,ov}=o,th=o.th||3,zm=(z0+z1)/2,half=(z1-z0)/2,sl=rise/half,He=H-ov*sl,Hr=H+rise,xa=x0-ov,xb=x1+ov,za=z0-ov,zb=z1+ov,W=xb-xa,D=zb-za;
  let r0=x0+half,r1=x1-half;if(r0>r1)r0=r1=(x0+x1)/2;
  const L=b3Len([xa,He,zb],[xa,Hr,zm]),Lb=b3Len([xa,He,za],[xa,Hr,zm]),Ls=Math.hypot(r0-xa,Hr-He);
  b3Face(M,o.tex,[[xa,He,zb],[xb,He,zb],[r1,Hr,zm],[r0,Hr,zm]],[[0,0],[W,0],[r1-xa,L],[r0-xa,L]],W,L,{k:1.04});
  b3Face(M,o.tex,[[xb,He,za],[xa,He,za],[r0,Hr,zm],[r1,Hr,zm]],[[0,0],[W,0],[xb-r0,Lb],[xb-r1,Lb]],W,Lb);
  b3Face(M,o.tex,[[xa,He,za],[xa,He,zb],[r0,Hr,zm]],[[0,0],[D,0],[zm-za,Ls]],D,Ls);
  b3Face(M,o.tex,[[xb,He,zb],[xb,He,za],[r1,Hr,zm]],[[0,0],[D,0],[zb-zm,Ls]],D,Ls);
  const E=o.edge||'wood',ek=o.ek||.62;b3Q(M,E,[xa,He-th,zb],[xb,He-th,zb],[xb,He,zb],[xa,He,zb],W,th,{k:ek});
  b3Q(M,E,[xa,He-th,za],[xa,He-th,zb],[xa,He,zb],[xa,He,za],D,th,{k:ek});b3Q(M,E,[xb,He-th,zb],[xb,He-th,za],[xb,He,za],[xb,He,zb],D,th,{k:ek});
  return{He,Hr}}
function b3Chimney(M,tex,x,z,w,d,h0,top){b3Box(M,tex,x-w/2,x+w/2,h0,top,z-d/2,z+d/2,{top:'soot'});b3Box(M,tex,x-w/2-1.5,x+w/2+1.5,top-3,top+1,z-d/2-1.5,z+d/2+1.5,{top:'soot'});M.chim=[x,top+2,z]}
// something flat on a wall: door, window, banner. face: 'f' front (z = at), 'l' or 'r' side (x = at)
function b3On(M,tex,face,at,c,h0,w,h,o){const e=.6;o=Object.assign({ref:M.ref},o||{});
  if(face==='f'){const z=at+e;b3Q(M,tex,[c-w/2,h0,z],[c+w/2,h0,z],[c+w/2,h0+h,z],[c-w/2,h0+h,z],w,h,o)}
  else if(face==='l'){const x=at-e;b3Q(M,tex,[x,h0,c-w/2],[x,h0,c+w/2],[x,h0+h,c+w/2],[x,h0+h,c-w/2],w,h,o)}
  else{const x=at+e;b3Q(M,tex,[x,h0,c+w/2],[x,h0,c-w/2],[x,h0+h,c-w/2],[x,h0+h,c+w/2],w,h,o)}}
function b3Window(M,face,at,c,h0,o){o=o||{};const t=o.small?'winB':'winA',w=o.small?12:18,h=o.small?16:22;b3On(M,t,face,at,c,h0,w,h);
  (M.wins||(M.wins=[])).push(face==='f'?[c,h0+h*.5,at]:[at,h0+h*.5,c]);
  const bar=(h0,h1,e,d)=>{const a=c-w/2-e,b=c+w/2+e;if(face==='f')b3Box(M,'wood',a,b,h0,h1,at,at+d,{noBack:true,top:'woodL'});else b3Box(M,'wood',face==='l'?at-d:at,face==='l'?at:at+d,h0,h1,a,b,{top:'woodL'})};
  bar(h0-2,h0,2,3);bar(h0+h,h0+h+2.4,1.6,1.8);
  if(o.shut)for(const s of[-1,1])b3On(M,'shutA',face,at+(face==='l'?-.4:.4),c+s*(w/2+3.7),h0,7,h,{k:.96});
  if(o.box&&face==='f')b3Box(M,'flowA',c-11,c+11,h0-8,h0-2,at,at+5,{top:'flowA',noBack:true,k:1.05})}
// the building's frame: corner posts, a beam at each floor and under the eaves
function b3Frame(M,x0,x1,z0,z1,hs,o){o=o||{};const t=o.tex||'wood',r=o.r||2.2;hs=hs.slice();hs[hs.length-1]-=2.5;const pt=hs[hs.length-1]-r*1.2;// the top beam and the posts stay under the slope of the roof
  for(const[x,z]of[[x0,z1],[x1,z1],[x0,z0],[x1,z0]])b3Box(M,t,x-r,x+r,hs[0],pt,z-r,z+r,{noBack:true});
  for(const h of hs.slice(1)){if(!o.noFront||h===hs[hs.length-1])b3Box(M,t,x0-1.2,x1+1.2,h-3,h,z1-.4,z1+1.2,{noBack:true});b3Box(M,t,x0-1.2,x0+.4,h-3,h,z0-1.2,z1+1.2,{noBack:true});b3Box(M,t,x1-.4,x1+1.2,h-3,h,z0-1.2,z1+1.2,{noBack:true})}
  if(o.studs)for(const[ha,hb]of o.studs)for(let x=x0+o.sx;x<x1-6;x+=o.sx)if(!o.skip||!o.skip(x,ha))b3Box(M,t,x-1.4,x+1.4,ha,hb,z1-.3,z1+.9,{noBack:true,top:false})}

// ---------- the houses ----------
// each model is built from its footprint: b.px is its middle, the front wall stands on the near edge of row b.y, and the
// door stands on the tile you enter by (f.dx), which on an even-width house is half a tile off the middle.
// One scale for all of them: people are 39 to 44 px tall, so a door is 46 (the King's is 54), its step is 2, and a wall is
// tall enough that the eaves, which hang nearer the lens and so hide the top of the wall, still clear the lintel.
// What shows of a wall H tall under eaves reaching ov past it on a slope sl: H - ov*(sl+.5) - th. It must be 51 or more.
// door, frame, lintel and step on the front wall at z = at
function b3Door(M,at,dx,o){o=Object.assign({tex:'doorA',w:26,h:46,h0:2,wood:'wood',step:'stone',sd:7},o||{});const{w,h,h0}=o,a=dx-w/2,b=dx+w/2;
  b3Box(M,o.step,a-5,b+5,0,h0,at,at+o.sd,{top:o.step,noBack:true});b3On(M,o.tex,'f',at,dx,h0,w,h,o.face);
  for(const[p,q]of[[a-3,a],[b,b+3]])b3Box(M,o.wood,p,q,h0,h0+h,at,at+2.4,{noBack:true});b3Box(M,o.wood,a-5,b+5,h0+h,h0+h+3.5,at,at+3.2,{noBack:true});M.door=[dx,at,h0,w,h]}
// the timber of a front: a sill rail that stops at the door, studs either side of each window, and a beam over it all
function b3Front(M,x0,x1,at,base,dx,wins,o){o=Object.assign({rail:25,head:52,dw:26},o||{});const L=dx-o.dw/2-3,R=dx+o.dw/2+3,B=(a,b,h0,h1)=>{if(b-a>1)b3Box(M,'wood',a,b,h0,h1,at-.3,at+1,{noBack:true})};
  for(const[a,b]of[[x0,L],[R,x1]])B(a,b,o.rail-3,o.rail);B(x0,x1,o.head,o.head+3);
  const ed=[];for(const w of wins)for(const s of[-1,1])ed.push(w[0]+s*(w[1]+1.6));
  for(const e of ed)if(e>x0+4&&e<x1-4&&(e<L-2||e>R+2)){B(e-1.4,e+1.4,base,o.rail-3);B(e-1.4,e+1.4,o.rail,o.head)}
  // a brace in every bare panel below the rail wide enough to hold one
  if(o.brace!==false){const xs=[x0,L,R,x1,...ed.filter(e=>e<L-2||e>R+2)].sort((a,b)=>a-b);for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],m=(a+b)/2;if(b-a<13||m>L&&m<R)continue;const f=m<dx;b3Brace(M,'f',at,f?a+2:b-2,base+1,f?b-2:a+2,o.rail-4,2.6)}}}
const B3KIND={
  hall(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=84;M.ref=[cx,38,(z0+z1)/2];
    b3Box(M,'stone',x0-2,x1+2,0,18,z0-2,z1+2,{top:'stone'});b3Walls(M,'planks',x0,x1,18,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,H],{r:3});
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:42,ov:8,tex:'tile',gtex:'planks',th:4,ridge:'ridge'});
    b3Chimney(M,'stone',x1-30,z0+22,14,14,H,g.Hr+14);
    // the porch: two posts and a roof of its own, high enough that the whole door shows under it from the square
    const pw=30,pz=z1+16;for(const s of[-1,1]){const x=dx+s*pw;b3Box(M,'stone',x-4,x+4,0,7,pz-4,pz+4,{top:'stone'});b3Box(M,'wood',x-2.6,x+2.6,7,66,pz-2.6,pz+2.6);
      b3Q(M,'wood',[x-s*2,52,pz],[x-s*2,56,pz],[x-s*13,66,pz],[x-s*17,66,pz],18,3,{ref:[x,60,pz-20]})}
    b3Box(M,'wood',dx-pw-4,dx+pw+4,65,70,pz-2,pz+2,{noBack:true});
    b3GableZ(M,{x0:dx-pw-4,x1:dx+pw+4,z0:z1-16,z1:pz,H:70,rise:21,ov:5,ovz:4,noBackOv:1,tex:'tile',gtex:'plaster',th:3});
    b3On(M,'emblem','f',pz+.2,dx,72,16,10,{ref:[dx,72,z1]});
    b3Box(M,'stone',dx-pw-6,dx+pw+6,0,2,z1,pz+5,{top:'stone',noBack:true});
    b3Door(M,z1+1.5,dx,{tex:'doorG',w:40,h:54,h0:3});
    for(const s of[-1,1]){b3On(M,'banner','f',z1,dx+s*45,28,12,32);b3Window(M,'f',z1,dx+s*64,28,{})}
    for(const side of['l','r'])for(const c of[z0+24,z1-24])b3Window(M,side,side==='l'?x0:x1,c,30)},
  long(M,f){const{x0,x1,z0,z1,cx,dx}=f,H1=54,H=88,j=4;M.ref=[cx,40,(z0+z1)/2];
    b3Walls(M,'stone',x0,x1,0,H1,z0,z1);b3Walls(M,'plaster',x0-1,x1+1,H1,H,z0,z1+j);
    b3Box(M,'wood',x0-2,x1+2,H1-1,H1+3,z0-1,z1+j+1,{noBack:true,top:'woodL'});
    for(let x=x0+6;x<x1;x+=18)if(Math.abs(x-dx)>20)b3Box(M,'wood',x-1.5,x+1.5,H1-5,H1-1,z1,z1+j+2.5,{noBack:true});// the joist ends the upper floor rests on
    b3Frame(M,x0-1,x1+1,z0,z1+j,[H1,H],{studs:[[H1+3,H-3]],sx:23.2,skip:()=>false});
    const g=b3Gable(M,{x0:x0-1,x1:x1+1,z0,z1:z1+j,H,rise:30,ov:6,tex:'shingle',gtex:'plaster',th:3});
    b3Chimney(M,'stone',x0+20,z0+16,14,12,H,g.Hr+10);
    b3Door(M,z1,dx,{});
    for(const c of[dx-42,dx+32,dx+61])b3Window(M,'f',z1,c,22,{});
    for(let i=0;i<6;i++)b3Window(M,'f',z1+j,x0-1+23.2*(i+.5),H1+7,{small:1});
    for(const side of['l','r']){const X=side==='l'?x0:x1,s=side==='l'?-1:1;b3Window(M,side,X,(z0+z1)/2,22,{});b3Window(M,side,X+s,(z0+z1)/2-14,H1+7,{small:1});b3Window(M,side,X+s,(z0+z1)/2+16,H1+7,{small:1})}
    // the sign hangs on an iron arm and faces the square, so it can be read from the road
    const sx=dx-24.5;b3Box(M,'p_iron',sx-8,sx+8,46,47.4,z1+8,z1+9.4,{noBack:true});b3Box(M,'p_iron',sx-.7,sx+.7,46,47.4,z1,z1+9,{noBack:true});
    for(const s of[-6,6])b3Box(M,'p_iron',sx+s-.5,sx+s+.5,43,46,z1+8.2,z1+9.2,{noBack:true});b3Box(M,'woodL',sx-9,sx+9,28,43,z1+7.8,z1+9,{});b3On(M,'signA','f',z1+9,sx,28,18,15,{k:1.12})},
  smelter(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=64;M.ref=[cx,30,(z0+z1)/2];
    b3Walls(M,'stoneD',x0,x1,0,H,z0,z1);b3Box(M,'wood',x0-1,x1+1,H-5,H-1.5,z0-1,z1+1,{noBack:true,top:false});
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:24,ov:6,tex:'slate',gtex:'stoneD',th:3});
    // the forge stack, rising from the ground at the left end
    b3Box(M,'stoneD',x0-10,x0+12,0,g.Hr+20,z0+16,z0+40,{top:'soot'});b3Box(M,'stoneD',x0-12,x0+14,g.Hr+17,g.Hr+22,z0+14,z0+42,{top:'soot'});M.chim=[x0+1,g.Hr+23,z0+28];
    // a wide open doorway with the forge burning at the back of the room, and one barred vent
    b3Door(M,z1,dx,{tex:'doorF',w:32,h:46,step:'stoneD',face:{sh:2}});
    b3Box(M,'stoneD',dx+24,dx+50,18,20.5,z1,z1+3,{top:'stoneD',noBack:true});b3On(M,'forgeA','f',z1,dx+37,20.5,22,18,{sh:2});b3Box(M,'wood',dx+24,dx+50,38.5,41.5,z1,z1+2.4,{noBack:true});M.fire=[[dx,16,z1+10],[dx+37,28,z1+10]];
    b3Window(M,'r',x1,(z0+z1)/2,24,{small:1})},
  cottage(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=64,ri=f.flip;M.ref=[cx,30,(z0+z1)/2];
    b3Box(M,'stone',x0-1.5,x1+1.5,0,7,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'plaster',x0,x1,7,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,25,H],{noFront:1});b3Front(M,x0,x1,z1,7,dx,[[dx-24,6],[dx+36,16]]);
    const g=b3Gable(M,{x0,x1,z0,z1,H,rise:28,ov:6,tex:'tile',gtex:'plaster',th:3,ridge:'ridge'});
    b3Chimney(M,'stone',ri?x0+18:x1-18,z0+18,12,12,H,g.Hr+10);
    b3Door(M,z1+1,dx,{});b3Window(M,'f',z1,dx-24.5,27.5,{small:1});b3Window(M,'f',z1,dx+36,27.5,{shut:1,box:1});
    for(const side of['l','r'])b3Window(M,side,side==='l'?x0:x1,(z0+z1)/2,27.5,{shut:1})},
  thatch(M,f){const{x0,x1,z0,z1,cx,dx}=f,H=68;M.ref=[cx,32,(z0+z1)/2];
    b3Box(M,'stone',x0-1.5,x1+1.5,0,6,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'wattle',x0,x1,6,H,z0,z1);
    b3Frame(M,x0,x1,z0,z1,[0,H],{r:2.6});
    b3Chimney(M,'stone',x1-(z1-z0)/2-6,(z0+z1)/2,10,10,H,H+42);
    b3Hip(M,{x0,x1,z0,z1,H,rise:32,ov:6,tex:'thatch',edge:'thatch',th:5,ek:.7});
    b3Door(M,z1+1,dx,{sd:6});b3Window(M,'f',z1,dx-24.5,26,{small:1});b3Window(M,'f',z1,dx+36,24,{});
    b3Window(M,'l',x0,(z0+z1)/2,24,{});b3Window(M,'r',x1,(z0+z1)/2+6,24,{})}};
B3KIND.tentg=function(M,f){const{x0,x1,z0,z1,cx}=f,H=16;M.ref=[cx,18,(z0+z1)/2];
  b3Walls(M,'canvas',x0,x1,0,H,z0,z1);const g=b3GableZ(M,{x0,x1,z0,z1,H,rise:54,ov:3,ovz:3,tex:'canvas',gtex:'canvas',back:1,edge:'woodL',th:2});
  b3On(M,'flapA','f',z1,cx,0,24,44,{ref:[cx,10,z0]});M.door=[cx,z1,0,22,44];for(const z of[z0-3,z1+3])b3Box(M,'wood',cx-1.2,cx+1.2,g.Hr-2,g.Hr+9,z-1.2,z+1.2);
  b3Q(M,'banner',[cx,g.Hr+2,z1+4],[cx,g.Hr+2,z1+16],[cx,g.Hr+9,z1+16],[cx,g.Hr+9,z1+4],12,7,{ref:[cx-20,g.Hr,z1],ol:false});
  for(const s of[-1,1])b3Box(M,'woodL',cx+s*(x1-x0)/2+s*6-1,cx+s*(x1-x0)/2+s*6+1,0,8,z1-1,z1+1,{});
  M.skull=[cx,g.Hr-14,z1]};
function b3Kind(b){return typeof b.m3==='string'?b.m3:typeof b.s==='string'?b.s:''}
// ---------- storing them: each shape once, however many stand in the world ----------
// A model is built around its own middle (x 0, z 0 at its front foot) and packed small: 24 bytes a corner, corners shared by
// an index. What stands in the world is only a place, a turn and its dyes, laid over that shape (b3Place). Wear is painted
// by where a wall is in the world, so two houses of one shape still weather differently.
const B3Q=64,B3QS=8192;
function b3Pack(M){const gl=B3.gl,ts=Object.keys(M.g);let nv=0,ni=0;for(const t of ts){nv+=M.g[t].v.length/15;ni+=M.g[t].i.length}
  const ab=new ArrayBuffer(nv*24),S=new Int16Array(ab),C=new Int8Array(ab),I=new Uint16Array(ni),q=v=>Math.max(-32767,Math.min(32767,Math.round(v*B3Q))),runs=[];let v0=0,i0=0;
  for(const t of ts){const{v,i}=M.g[t],n=v.length/15;for(let k=0;k<n;k++){const a=k*15,b=(v0+k)*12,c=(v0+k)*24;S[b]=q(v[a]);S[b+1]=q(v[a+1]);S[b+2]=q(v[a+2]);S[b+3]=Math.round(v[a+9]*B3QS);
      S[b+4]=q(v[a+3]);S[b+5]=q(v[a+4]);S[b+6]=q(v[a+5]);S[b+7]=q(v[a+6]);S[b+8]=v[a+7]<0?Math.min(-1,q(v[a+7])):Math.max(1,q(v[a+7]));S[b+9]=q(v[a+8]);C[c+20]=Math.round(v[a+10]*127);C[c+21]=Math.round(v[a+11]*127);C[c+22]=Math.round(v[a+12]*127);C[c+23]=v[a+13]}
    for(let k=0;k<i.length;k++)I[i0+k]=i[k]+v0;runs.push({t,o:i0*2,n:i.length});v0+=n;i0+=i.length}
  return{V:ab,I,runs,nv}}
// a finished model: its corners on the graphics chip, and the bare points (each once) for finding it on the screen
function b3Mesh(key,fn,f){let M=B3.mesh.get(key);if(M){M.gen=B3.gen;return M}M={g:{},vs:[],ref:[0,20,-20],chim:null};fn(M,f);if(!M.vs.length)return null;
  const gl=B3.gl,p=b3Pack(M),at=new Map(),pt=[],tri=new Uint16Array(p.I.length),V=new Int16Array(p.V);
  for(let k=0;k<tri.length;k++){const a=p.I[k]*12,h=V[a]+','+V[a+1]+','+V[a+2];let n=at.get(h);if(n===undefined){n=pt.length/3;at.set(h,n);pt.push(V[a],V[a+1],V[a+2])}tri[k]=n}
  M.pt=new Int16Array(pt);M.tri=tri;M.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,M.vb);gl.bufferData(gl.ARRAY_BUFFER,p.V,gl.STATIC_DRAW);M.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,M.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.I,gl.STATIC_DRAW);
  M.runs=p.runs;M.bytes=p.V.byteLength+p.I.byteLength;M.cpu=M.pt.byteLength+tri.byteLength;M.g=M.vs=null;M.gen=B3.gen;B3.mesh.set(key,M);return M}
// a shape standing at x, z (turned by `rot`, in radians): only what differs from place to place
function b3Place(M,x,z,rot,dye){if(!M)return null;const c=Math.cos(rot||0),s=Math.sin(rot||0),W=p=>[x+p[0]*c+p[2]*s,p[1],z-p[0]*s+p[2]*c],o={mesh:M,at:[x,z,c,s],dye:dye||null,dyn:M.dyn,vx:M.vx,sailL:M.sailL};
  for(const k of['ref','chim','hub','skull','brew'])if(M[k])o[k]=W(M[k]);for(const k of['wins','fire'])if(M[k])o[k]=M[k].map(W);
  if(M.door)o.door=[x+M.door[0],z+M.door[1],...M.door.slice(2)];if(M.cen)o.cen=[x+M.cen[0],z+M.cen[1],M.cen[2]];return o}
// every point of a standing model, in the world
function b3Each(I,fn,still){const{pt}=I.mesh,[x,z,c,s]=I.at;for(let k=0;k<pt.length;k+=3){const a=pt[k]/B3Q,b=pt[k+2]/B3Q;fn(x+a*c+b*s,pt[k+1]/B3Q,z-a*s+b*c)}if(I.vx&&!still)for(const p of I.vx)fn(x+p[0]*c+p[2]*s,p[1],z-p[0]*s+p[2]*c)}
// shapes no place has used since the one before last are let go
B3.gen=0;function b3Sweep(){B3.gen++;if(!B3.gl)return;for(const[k,M]of B3.mesh)if(M.gen<B3.gen-2){B3.gl.deleteBuffer(M.vb);B3.gl.deleteBuffer(M.ib);if(M.dvb){B3.gl.deleteBuffer(M.dvb);B3.gl.deleteBuffer(M.dib)}B3.mesh.delete(k)}}
function b3Model(b){const kind=b3Kind(b),fn=B3KIND[kind];if(!fn)return null;
  const k=B3.k,z=(b.y+1)*TH*k,f={cx:0,dx:TX(b.x)+(b.ddx||0)-b.px,x0:-b.wt*TW/2+3,x1:b.wt*TW/2-3,z1:-3,z0:b.y0*TH*k+4-z,flip:(b.x+b.y)%2,r:b.r};
  return b3Place(b3Mesh([kind,b.wt,f.z0,f.dx,kind==='cottage'?f.flip:0,b.r?ktKey(b.r):''].join('|'),fn,f),b.px,z,0,b3Dyes(b.dye||b.r&&b.r.dye))}
// ---- dyes: paint a shape's materials another colour as it is drawn; no new picture is made ----
// {tile:'#4a6a9a'}: each paint keeps its own light and dark and takes the new hue. On B3PART paints (striped cloth, banners,
// doors) only the coloured part changes, so cream stripes stay cream and iron stays iron.
const B3PART=new Set(['p_awn','p_val','banner','doorA','doorG','doorP','doorB','doorR','shutA','p_cloth']);
function b3Dyes(d){if(!d)return null;const o={};for(const t in d){if(!d[t])continue;const n=parseInt(d[t].slice(1),16);o[t]=[(n>>16)/255,(n>>8&255)/255,(n&255)/255]}if(o.tile&&!o.ridge)o.ridge=o.tile;return o}
function b3Bind(vb,ib){const gl=B3.gl,L=B3.L,st=24;for(const n of['aP','aT','aE','aN'])gl.enableVertexAttribArray(L[n]);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
  gl.vertexAttribPointer(L.aP,4,gl.SHORT,false,st,0);gl.vertexAttribPointer(L.aT,2,gl.SHORT,false,st,8);gl.vertexAttribPointer(L.aE,4,gl.SHORT,false,st,12);gl.vertexAttribPointer(L.aN,4,gl.BYTE,false,st,20)}
function b3Run(I){const gl=B3.gl,U=B3.L,M=I.mesh;gl.activeTexture(gl.TEXTURE0);gl.uniform1i(U.uT,0);gl.uniform4f(U.uAt,I.at[0],I.at[1],I.at[2],I.at[3]);gl.uniform1f(U.uIvy,I.bare?0:1);
  const go=runs=>{for(const p of runs){const t=b3T(p.t),d=I.dye&&I.dye[p.t];gl.bindTexture(gl.TEXTURE_2D,t.t);gl.uniform2f(U.uTs,1/(B3Q*t.w),1/(B3Q*t.h));if(d)gl.uniform4f(U.uDye,d[0]/t.lum,d[1]/t.lum,d[2]/t.lum,B3PART.has(p.t)?-1:1);else gl.uniform4f(U.uDye,0,0,0,0);
    gl.drawElements(gl.TRIANGLES,p.n,gl.UNSIGNED_SHORT,p.o)}};
  b3Bind(M.vb,M.ib);go(M.runs);if(M.druns){b3Bind(M.dvb,M.dib);go(M.druns)}}
// parts that move (the mill's sails): rebuilt every frame from the model's own recipe
function b3Dyn(I){if(!I.dyn)return;const M=I.mesh,D={g:{},vs:[],ref:M.ref};M.dyn(D);const gl=B3.gl,p=b3Pack(D);if(!M.dvb){M.dvb=gl.createBuffer();M.dib=gl.createBuffer()}
  gl.bindBuffer(gl.ARRAY_BUFFER,M.dvb);gl.bufferData(gl.ARRAY_BUFFER,p.V,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,M.dib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.I,gl.DYNAMIC_DRAW);M.druns=p.runs}

// ---------- the flat camera's picture of a model: drawn once, straight on ----------
// a straight-on picture of a standing model, `z` pixels to one of the game's: at least down to `by`, and even about its middle
function b3Shot(I,by,pad,z,Lt){const sp=B3.sp,cx=I.at[0];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;b3Each(I,(x,h,z)=>{const Y=z*sp-h;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,Y);y1=Math.max(y1,Y)},I.hub?1:0);if(I.dyn&&!I.hub)b3Dyn(I);// the mill's sails are drawn over its picture by the mill itself
  const hw=Math.ceil(Math.max(cx-x0,x1-cx))+2,W=hw*2,bot=Math.max(by,Math.ceil(y1)+1),H=Math.ceil(bot-y0)+2,ox=cx-hw,oy=bot-H;if(!(W>0&&W<1200&&H<1200))return null;
  const gl=B3.gl,c=B3.cv,cW=c.width,cH=c.height;if(GX.ok)gxLend(null);c.width=W*z;c.height=H*z;gl.viewport(0,0,W*z,H*z);gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  b3SetLight(Lt||B3.noon,[]);gl.uniform1f(B3.L.uM,1);gl.uniform4f(B3.L.uC2,0,I.at[1],sp,B3.cp);gl.uniform2f(B3.L.uV,W,H);gl.uniform4f(B3.L.uO,ox,oy,0,0);b3Run(I);
  const out=document.createElement('canvas');out.width=W*z;out.height=H*z;out.getContext('2d').drawImage(c,0,0);if(GX.ok){c.width=cW;c.height=cH;gxBack()}B3.key='';return{c:out,W,H,ox,oy,bot}}
function bld3Sprite(b){if(!b3Init()){return b3Scaled(b)}
  const M=b3Model(b);if(!M)return null;const p=b3Shot(M,b.py,2,1);if(!p)return null;const sp=B3.sp,{c:out,H:Hh,ox,oy,bot}=p;
  // where the chimney's smoke rises from, and where the roof stops, in the picture's own pixels
  b.m3wo={eave:Hh*.55,str:.45,ivy:b3Kind(b)==='cottage'?1:0};if(M.chim){const[cx,ch,cz]=M.chim;b.m3wo.chim=[cx-ox,cz*sp-ch-oy,1];b.m3wo.cfy=cz*sp}
  if(M.skull)b.skullY=M.skull[2]*sp-M.skull[1];if(M.hub)b.hub=[M.hub[0],M.hub[2]*sp-M.hub[1]];
  if(bot>b.py)b.py=bot;b.m3M=M;return out}
// lit windows throw a little warm light once it gets dark
// (firelight flickers in them; in a lived-in house somebody sometimes walks past one; the 3D camera puts the light at the window itself)
function b3Glow(b){const M=b.m3M;if(!M||!M.wins||M.cen)return;const dk=1-ambient();if(dk<.25)return;const a0=Math.min(.6,(dk-.25)*.9),sp=B3.sp,n=M.wins.length,
    cyc=19+(b.x%5),pass=b.lit&&(T%cyc)<1.3?Math.floor(T/cyc)%n:-1;
  M.wins.forEach(([x,h,z],i)=>{let a=a0*(.84+.1*Math.sin(T*6.3+x*.7)+.06*Math.sin(T*15.1+z));if(i===pass)a*=.25+.75*Math.abs(Math.cos((T%cyc)/1.3*Math.PI));
    if(C3.active){const P=b3Proj([x,h,z]);if(P)(C3.sg||(C3.sg=[])).push([P[0],P[1],a,C3.F/(C3.D-(z-C3.ty*B3.k)*B3.cp-(h/B3.cp)*B3.sp)])}else glowAt.push([x,z*sp-h,'255,190,110',a])})}
// no WebGL: the old picture, blown up to the new footprint
function b3Scaled(b){const im0=Array.isArray(b.img)?b.img[0]:b.img;if(!im0)return null;const f=Math.max(1,(b.wt*TW+8)/im0.width),c=document.createElement('canvas');
  c.width=Math.round(im0.width*f);c.height=Math.round(im0.height*f);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im0,0,0,c.width,c.height);return c}

// ---------- the 3D camera's view of a model: drawn live into the stack of standing things ----------
// Every model in view is drawn once into one shared picture, each in its own cell, and that picture is taken across to the
// 2D side in a single copy that stays on the graphics chip. (Reading each model back by itself, some 25 a frame, made the
// whole game wait every time.) The stack of standing things then lays each model down from its cell at its own turn, so
// people still walk in front and behind.
function b3Proj(p){const sp=B3.sp,cp=B3.cp,rel=p[2]-C3.ty*B3.k,ht=p[1]/cp,d=C3.D-rel*cp-ht*sp;return d<20?null:[C3.cx+C3.F*(p[0]-C3.tx)/d,C3.cy-C3.F*(p[1]-rel*sp)/d]}
function b3Rect(M){let X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;
  const sp=B3.sp,cp=B3.cp,tz=C3.ty*B3.k;let off=false;b3Each(M,(x,h,z)=>{const rel=z-tz,d=C3.D-rel*cp-h/cp*sp;if(d<20){off=true;return}const X=C3.cx+C3.F*(x-C3.tx)/d,Y=C3.cy-C3.F*(h-rel*sp)/d;if(X<X0)X0=X;if(X>X1)X1=X;if(Y<Y0)Y0=Y;if(Y>Y1)Y1=Y});if(off)return null;
  X0=Math.max(0,Math.floor(X0)-1);Y0=Math.max(0,Math.floor(Y0)-1);X1=Math.min(cw,Math.ceil(X1)+1);Y1=Math.min(ch,Math.ceil(Y1)+1);return X1>X0&&Y1>Y0?{sx:X0,sy:Y0,sw:X1-X0,sh:Y1-Y0}:null}
function b3Prep(L){if(!B3.ok)return;const todo=[];for(const d of L){const b=d[3];if(!b||!b.m3M)continue;b._r=null;const r=b3Rect(b.m3M);if(r){b._r=r;todo.push(b)}}if(!todo.length)return;
  for(const b of todo)b3Dyn(b.m3M);if(GX.on)gxLend(null);const gl0=B3.gl,Lt=b3LightNow(),lamps=b3Lamps(todo);B3.lt=Lt;b3SetLight(Lt,lamps);
  // the lens has not moved and the same models are on screen: last frame's pictures still hold; only moving parts (sails) are redrawn
  const key=[C3.tx,C3.ty,C3.F,C3.D,C3.cx,C3.cy,cw,ch,Lt.key,lamps.length].join(',')+'|'+todo.map(b=>b._id||(b._id=++B3.ids)).join(',');
  const gl=B3.gl,still=key===B3.key;let draw=todo;
  if(still)draw=todo.filter(b=>b.m3M.dyn);else{B3.key=key;b3Cells(todo)}
  if(!draw.length){if(GX.on)gxBack();return}const c=B3.cv,q=B3.q;if(GX.on)gxLend(gxLay('B',B3.aw,B3.ah,true));else if(c.width!==B3.aw||c.height!==B3.ah){c.width=B3.aw;c.height=B3.ah}
  gl.viewport(0,0,B3.aw,B3.ah);gl.uniform1f(B3.L.uM,0);gl.uniform4f(B3.L.uC2,C3.tx,C3.ty*B3.k,B3.sp,B3.cp);gl.uniform2f(B3.L.uV,B3.aw,B3.ah);gl.enable(gl.SCISSOR_TEST);
  if(!still){gl.scissor(0,0,B3.aw,B3.ah);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
  // each model in its own cell, through the lens shifted so that its place on the screen falls on the cell
  for(const b of draw){const r=b._r,a=b._a;gl.scissor(a[0],B3.ah-a[1]-a[3],a[2],a[3]);if(still)gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(B3.L.uC,C3.F*q,C3.D,(C3.cx-r.sx)*q+a[0],(C3.cy-r.sy)*q+a[1]);b3Run(b.m3M)}
  gl.disable(gl.SCISSOR_TEST);if(GX.on){gxBack();return}const k=c3Canvas('B',B3.aw,B3.ah),g=k.getContext('2d');g.globalCompositeOperation='copy';
  if(!still)g.drawImage(c,0,0);else for(const b of draw){const a=b._a;g.save();g.beginPath();g.rect(a[0],a[1],a[2],a[3]);g.clip();g.drawImage(c,a[0],a[1],a[2],a[3],a[0],a[1],a[2],a[3]);g.restore()}
  g.globalCompositeOperation='source-over'}
// Where each model goes in the shared picture: shelves, tallest first. On a double-density screen the models are drawn at
// half the screen's resolution, which is still two or more dots to one art pixel, and a quarter of the work.
function b3Cells(todo){const q=B3.q=((window.devicePixelRatio||1)>=2||B3.low)&&c3SC>=4?.5:1,W=c3Up(cw*q);
  for(const b of todo){const r=b._r;if(q<1){const x=r.sx&~1,y=r.sy&~1;r.sw=r.sx+r.sw-x+1&~1;r.sh=r.sy+r.sh-y+1&~1;r.sx=x;r.sy=y}b._a=[0,0,r.sw*q,r.sh*q]}
  let x=0,y=0,h=0;for(const b of todo.slice().sort((a,b)=>b._a[3]-a._a[3])){const a=b._a;if(x+a[2]>W){x=0;y+=h+1;h=0}a[0]=x;a[1]=y;x+=a[2]+1;h=Math.max(h,a[3])}
  const H=c3Up(y+h);B3.aw=Math.max(B3.aw||0,W);B3.ah=Math.max(B3.ah||0,H)}
function b3Draw(b){const r=b._r,a=b._a,k=GX.on?GX.L.B:C3.cv.B;if(!r||!a||!k)return null;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(k,a[0],a[1],a[2],a[3],r.sx,r.sy,r.sw,r.sh);ctx.restore();return r}

// ---------- walking behind a building ----------
// A house that stands between the lens and the hero turns to glass while they are behind it: the whole house, so it is
// plain that they are behind it and not on it. It clears and fills in again over a third of a second.
const B3GLASS=.42;
function b3Fade(b,H,fy){const r=b._r;let on=false;if(H&&r&&fy>H.fy+3&&H.x<r.sx+r.sw&&r.sx<H.x+H.w&&H.y<r.sy+r.sh&&r.sy<H.y+H.h)
    on=[.2,.5,.85].some(k=>b3Over(b,H.cx,H.y+H.h*k));
  const now=performance.now(),dt=Math.min(.1,(now-(b._ft||now))/1000);b._ft=now;let f=b._fa==null?1:b._fa;f=on?Math.max(B3GLASS,f-dt*2.4):Math.min(1,f+dt*2.4);return b._fa=f}

// ---------- pointing at a building ----------
// A wall stands up from the ground, so the ground under the pointer is not what the player is pointing at: the front door
// covers tiles that lie inside the house, and a roof covers the meadow behind it. Ask the model itself instead.
function b3Over(b,mx,my){const r=b._r,I=b.m3M,V=I&&I.mesh.tri;if(!r||!V||mx<r.sx||my<r.sy||mx>r.sx+r.sw||my>r.sy+r.sh)return false;
  const Q=[];b3Each(I,(x,h,z)=>Q.push(b3Proj([x,h,z])));
  for(let i=0;i+2<V.length;i+=3){const p=Q[V[i]],q=Q[V[i+1]],s=Q[V[i+2]];if(!p||!q||!s)continue;
    const a=(q[0]-p[0])*(my-p[1])-(q[1]-p[1])*(mx-p[0]),c=(s[0]-q[0])*(my-q[1])-(s[1]-q[1])*(mx-q[0]),e=(p[0]-s[0])*(my-s[1])-(p[1]-s[1])*(mx-s[0]);
    if(a>=0&&c>=0&&e>=0||a<=0&&c<=0&&e<=0)return true}return false}
function b3DoorHit(b,wx,wy,mx,my){const D=b.m3M&&b.m3M.door;if(!D||!b.door)return false;const[x,z,h0,w,h]=D,g=3;
  if(C3.active){const p=b3Proj([x-w/2-g,h0+h+g,z]),q=b3Proj([x+w/2+g,0,z]);return!!p&&!!q&&mx>=p[0]&&mx<=q[0]&&my>=p[1]&&my<=q[1]}
  const y=z*B3.sp;return wx>=x-w/2-g&&wx<=x+w/2+g&&wy>=y-h0-h-g&&wy<=y}

// ================= the Petal Road in 3D: the Windmill and the Miller's House =================
// The first two buildings the player sees, built as whole models: every side finished, so the 3D camera can look at them
// from anywhere along the road. The mill is an eight-sided smock tower on a stone foot, with a gallery, a turning cap and
// four sails that really turn; the house is timber-framed all round, with braces, a dormer, a woodshed and a lantern.
C3MAPS.add('road');
function b3Textures2(){const T=(n,c,r)=>b3Tex(n,c,r);
  T('boardW',b3Paint(64,64,51,({R,F,P})=>{for(let y=0;y<64;y+=8){F(0,y,64,8,'#e4dac2');F(0,y,64,1,'#f4ecd8');F(0,y+6,64,1,'#c8bc9e');F(0,y+7,64,1,'#a89c80');
    let x=(R()*30)|0;while(x<64){F(x,y+1,1,6,'#b8ac90');x+=20+((R()*30)|0)}for(let i=0;i<24;i++)P((R()*64)|0,y+1+((R()*5)|0),R()<.5?'#d6cab0':'#ece4d0')}
    for(let i=0;i<5;i++){const x=(R()*64)|0,y=(R()*58)|0;for(let k=0;k<6;k++)P(x,y+k,'#bcb094')}}),1);
  T('sail',b3Paint(64,16,52,({R,F,P})=>{F(0,0,64,16,'#ece2c8');for(let i=0;i<120;i++)P((R()*64)|0,1+((R()*14)|0),R()<.5?'#dcd0b4':'#f6eedc');
    for(let x=0;x<64;x+=8)F(x,0,1,16,'#7a5232');F(0,0,64,1,'#6a4a2c');F(0,15,64,1,'#6a4a2c');for(let x=4;x<64;x+=8)F(x,7,1,2,'#c8bca0')}),1);
  T('logs',b3Paint(32,32,53,({g,R,F})=>{F(0,0,32,32,'#2e1c10');for(let y=3;y<32;y+=7)for(let x=(y%2)*3+3;x<32;x+=7){const r=3+R()*.6;
    g.fillStyle='#6a4428';g.beginPath();g.arc(x,y,r,0,6.3);g.fill();g.fillStyle='#c09060';g.beginPath();g.arc(x-.3,y-.3,r-1,0,6.3);g.fill();g.fillStyle='#9a6a40';g.fillRect(x-1,y-1,1,1);g.fillRect(x,y,1,1)}}),1);
  T('lantern',b3Paint(6,10,54,({F})=>{F(0,0,6,10,'#2a2624');F(1,2,4,6,'#ffd870');F(2,3,2,3,'#fff4c0');F(0,0,6,1,'#4a4440');F(2,8,2,2,'#2a2624')}));
}
// ---- eight-sided pieces: corners at 22.5° either side of straight toward the lens, so one face looks at you ----
const B3OCT=Array.from({length:9},(_,i)=>Math.PI/2-Math.PI/8+i*Math.PI/4),B3S8=2*Math.sin(Math.PI/8),B3C8=Math.cos(Math.PI/8);
const b3P=(cx,zc,r,a,h)=>[cx+r*Math.cos(a),h,zc+r*Math.sin(a)];
// a tapered eight-sided drum (r0 at the bottom, r1 at the top); slope:1 measures the texture down the slant, as for roofs
function b3Prism(M,tex,cx,zc,r0,r1,h0,h1,o){o=o||{};const W0=r0*B3S8,W1=r1*B3S8,ref=[cx,(h0+h1)/2-(o.slope?20:0),zc];
  for(let i=0;i<8;i++){const a=B3OCT[i+1],b=B3OCT[i],H=o.slope?Math.max(4,Math.hypot((r0-r1)*1.4,h1-h0)):h1-h0;
    b3Face(M,tex,[b3P(cx,zc,r0,a,h0),b3P(cx,zc,r0,b,h0),b3P(cx,zc,r1,b,h1),b3P(cx,zc,r1,a,h1)],[[0,0],[W0,0],[(W0+W1)/2,H],[(W0-W1)/2,H]],W0,H,{ref,k:o.k,sh:o.sh})}}
function b3OctLid(M,tex,cx,zc,r,h){const pts=[];for(let i=0;i<8;i++)pts.push(b3P(cx,zc,r,B3OCT[i],h));b3Face(M,tex,pts,pts.map(p=>[p[0]-cx+r,(p[2]-zc+r)*B3.sp]),r*2,r*2*B3.sp,{ol:false})}
// something flat on face i of a tapered drum whose radius at height h is rad(h)
function b3OnOct(M,tex,cx,zc,rad,i,h0,w,h,o){const ac=(B3OCT[i]+B3OCT[i+1])/2,t=[-Math.sin(ac),Math.cos(ac)];
  const at=hh=>{const ap=rad(hh)*B3C8+.7;return[cx+ap*Math.cos(ac),zc+ap*Math.sin(ac)]},A=at(h0),Bq=at(h0+h);
  const of=o&&o.off||0,L=(c,hh)=>[c[0]+t[0]*(w/2+of),hh,c[1]+t[1]*(w/2+of)],Rr=(c,hh)=>[c[0]-t[0]*(w/2-of),hh,c[1]-t[1]*(w/2-of)];
  b3Q(M,tex,L(A,h0),Rr(A,h0),Rr(Bq,h0+h),L(Bq,h0+h),w,h,Object.assign({ref:[cx,h0+h/2,zc]},o||{}));
  if(tex.startsWith('win'))(M.wins||(M.wins=[])).push([A[0],h0+h/2,A[1]])}
// a diagonal brace on a wall: from (u0,h0) to (u1,h1), u being x on the front and z on the sides
function b3Brace(M,face,at,u0,h0,u1,h1,w){w=w||3;const L=Math.hypot(u1-u0,h1-h0),d=[(u1-u0)/L,(h1-h0)/L],n=[-d[1]*w/2,d[0]*w/2];
  const q=[[u0+n[0],h0+n[1]],[u1+n[0],h1+n[1]],[u1-n[0],h1-n[1]],[u0-n[0],h0-n[1]]];
  const P=face==='f'?q.map(([u,h])=>[u,h,at+.95]):face==='l'?q.map(([u,h])=>[at-.95,h,u]):q.map(([u,h])=>[at+.95,h,u]);
  b3Q(M,'wood',P[0],P[1],P[2],P[3],L,w,{ref:face==='f'?[(u0+u1)/2,(h0+h1)/2,at-20]:[at+(face==='l'?20:-20),(h0+h1)/2,(u0+u1)/2]})}

// ---- the Windmill ----
B3KIND.windmill=function(M,f){const cx=f.cx,zc=(f.z0+f.z1)/2,hb=6,ht=126,rB=33,rT=24,rad=h=>h<hb?36:rB-(rB-rT)*(h-hb)/(ht-hb);M.ref=[cx,60,zc];
  b3Prism(M,'stone',cx,zc,37,36,0,hb);b3OctLid(M,'stone',cx,zc,36,hb);
  b3Prism(M,'boardW',cx,zc,rB,rT,hb,ht);
  // corner posts down every edge of the smock
  for(let i=0;i<8;i++){const a=B3OCT[i],p0=b3P(cx,zc,rB+.6,a,hb),p1=b3P(cx,zc,rT+.6,a,ht),t=[-Math.sin(a)*1.6,Math.cos(a)*1.6];
    b3Q(M,'wood',[p0[0]-t[0],hb,p0[2]-t[1]],[p0[0]+t[0],hb,p0[2]+t[1]],[p1[0]+t[0],ht,p1[2]+t[1]],[p1[0]-t[0],ht,p1[2]-t[1]],3.2,ht-hb,{ref:[cx,60,zc]})}
  // the gallery: a deck all the way round, railings, and struts under it
  const hg=66,ri=rad(hg)-.5,Rg=ri+13;
  for(let i=0;i<8;i++){const a=B3OCT[i+1],b=B3OCT[i],Wo=Rg*B3S8;
    b3Face(M,'planks',[b3P(cx,zc,Rg,a,hg),b3P(cx,zc,Rg,b,hg),b3P(cx,zc,ri,b,hg),b3P(cx,zc,ri,a,hg)],[[0,0],[Wo,0],[Wo-(Rg-ri)*.4,(Rg-ri)*B3.sp],[(Rg-ri)*.4,(Rg-ri)*B3.sp]],Wo,(Rg-ri)*B3.sp,{ref:[cx,hg-30,zc],ol:false});
    b3Q(M,'wood',b3P(cx,zc,Rg,a,hg-4),b3P(cx,zc,Rg,b,hg-4),b3P(cx,zc,Rg,b,hg),b3P(cx,zc,Rg,a,hg),Wo,4,{ref:[cx,hg,zc],sh:.6});
    for(const[y0,y1]of[[hg+4,hg+5.6],[hg+10,hg+12]])b3Q(M,'woodL',b3P(cx,zc,Rg-1.5,a,y0),b3P(cx,zc,Rg-1.5,b,y0),b3P(cx,zc,Rg-1.5,b,y1),b3P(cx,zc,Rg-1.5,a,y1),Wo,y1-y0,{ref:[cx,hg,zc]});
    const c=b3P(cx,zc,Rg-1.5,b,0);b3Box(M,'wood',c[0]-1.3,c[0]+1.3,hg,hg+13,c[2]-1.3,c[2]+1.3,{});
    const ac=(a+b)/2,s0=b3P(cx,zc,rad(hg-18)*B3C8,ac,hg-18),s1=b3P(cx,zc,(Rg-3)*B3C8,ac,hg-1),t=[-Math.sin(ac)*1.3,Math.cos(ac)*1.3];
    b3Q(M,'wood',[s0[0]-t[0],s0[1],s0[2]-t[1]],[s1[0]-t[0],s1[1],s1[2]-t[1]],[s1[0]+t[0],s1[1]+2.5,s1[2]+t[1]],[s0[0]+t[0],s0[1]+2.5,s0[2]+t[1]],16,3,{ref:[cx,hg-60,zc]})}
  // the cap: a wooden curb, then a tiled roof that bends in toward its point, and a finial
  b3Prism(M,'wood',cx,zc,rT+2.5,rT+2.5,ht,ht+4,{sh:.62});b3Prism(M,'tile',cx,zc,rT+4.5,rT-5,ht+3,ht+22,{slope:1});b3Prism(M,'tile',cx,zc,rT-5,.01,ht+22,ht+38,{slope:1});
  b3Box(M,'wood',cx-1,cx+1,ht+36,ht+46,zc-1,zc+1);b3Box(M,'woodL',cx-2,cx+2,ht+45,ht+49,zc-2,zc+2);
  // door up two stone steps, and windows on every storey
  b3OnOct(M,'doorA',cx,zc,rad,0,hb,24,46);for(const s of[-1,1])b3OnOct(M,'wood',cx,zc,h=>rad(h)+1,0,hb,3,49,{off:s*13.4});b3OnOct(M,'wood',cx,zc,h=>rad(h)+1.6,0,hb+46,32,3.5);M.door=[cx,zc+rad(hb)*B3C8,hb,24,46];
  b3Box(M,'stone',cx-16,cx+16,0,3,zc+30,zc+42,{top:'stone',noBack:true});b3Box(M,'stone',cx-16,cx+16,3,hb,zc+30,zc+37,{top:'stone',noBack:true});
  b3OnOct(M,'winA',cx,zc,rad,0,80,16,22);b3OnOct(M,'winB',cx,zc,rad,0,106,12,16);
  for(const i of[2,6])b3OnOct(M,'winB',cx,zc,rad,i,28,12,16);for(const i of[1,7])b3OnOct(M,'winB',cx,zc,rad,i,90,12,16);
  // the windshaft out of the cap's face, and the hub the sails hang on
  const hh=ht+14,zs=zc+36;b3Box(M,'wood',cx-3,cx+3,hh-3,hh+3,zc+12,zs,{});b3Box(M,'wood',cx-6,cx+6,hh-6,hh+6,zs-2,zs+3,{top:'woodL'});
  M.hub=[cx,hh,zs+3];const Ls=60;M.vx=[];for(let k=0;k<16;k++){const a=k*Math.PI/8;M.vx.push([cx+Math.cos(a)*(Ls+8),hh+Math.sin(a)*(Ls+8),zs+4])}
  M.cen=[cx,zc,ht];M.sailL=Ls;M.dyn=D=>{const a0=-mlA;for(let i=0;i<4;i++){const ph=a0+i*Math.PI/2+Math.PI/4,d=[Math.cos(ph),Math.sin(ph)],n=[-d[1],d[0]],P=(r,s,z)=>[cx+d[0]*r+n[0]*s,hh+d[1]*r+n[1]*s,zs+z],ref=[cx,hh,zs-40];
    b3Face(D,'wood',[P(-4,-1.6,1.4),P(Ls,-1.6,1.4),P(Ls,1.6,1.4),P(-4,1.6,1.4)],[[0,0],[Ls+4,0],[Ls+4,3.2],[0,3.2]],Ls+4,3.2,{ref,sh:.8});
    b3Face(D,'sail',[P(12,1.6,.8),P(Ls,1.6,.8),P(Ls,15,.8),P(12,15,.8)],[[0,0],[Ls-12,0],[Ls-12,16],[0,16]],Ls-12,16,{ref,sh:.92,ol:false});
    b3Face(D,'woodL',[P(12,-4.5,.8),P(Ls,-4.5,.8),P(Ls,-1.6,.8),P(12,-1.6,.8)],[[0,0],[Ls-12,0],[Ls-12,2.9],[0,2.9]],Ls-12,2.9,{ref,sh:.8})}}};

// ---- the Miller's House ----
B3KIND.mhouse=function(M,f){const{z0,z1}=f,x0=f.x0,x1=f.x1-28,dx=f.dx,H=68,zm=(z0+z1)/2;M.ref=[(x0+x1)/2,32,zm];
  b3Box(M,'stone',x0-1.5,x1+1.5,0,8,z0-1.5,z1+1.5,{top:'stone'});b3Walls(M,'plaster',x0,x1,8,H,z0,z1);
  // two shuttered windows, one either side of the door; the longer end has a bare panel, which gets the braces
  const wx=[dx-50,dx+34];b3Frame(M,x0,x1,z0,z1,[0,27,H],{r:2.6,noFront:1});b3Front(M,x0,x1,z1,8,dx,wx.map(x=>[x,16]),{rail:27,head:53});b3Brace(M,'f',z1,dx-30.5,29,dx-18,50,2.6);
  for(const[side,x]of[['l',x0],['r',x1]]){b3Brace(M,side,x,z1-3,10,z1-20,24);b3Brace(M,side,x,z0+3,10,z0+20,24);b3Brace(M,side,x,z1-4,30,z1-20,H-6);b3Brace(M,side,x,z0+4,30,z0+20,H-6)}
  const g=b3Gable(M,{x0,x1,z0,z1,H,rise:40,ov:8,tex:'tile',gtex:'plaster',th:4,ridge:'ridge'});
  for(const x of[x0,x1]){b3Brace(M,x===x0?'l':'r',x,zm-3,H+3,zm-16,H+16,2.6);b3Brace(M,x===x0?'l':'r',x,zm+3,H+3,zm+16,H+16,2.6);b3Box(M,'wood',x-1.6,x+1.6,H,H+33,zm-1.4,zm+1.4,{noBack:true})}
  // a dormer that rises out of the front wall, with its own little gable
  const dw=17,dh=H+25;b3Walls(M,'plaster',dx-dw,dx+dw,H-3,dh,zm+4,z1);for(const s of[-1,1])b3Box(M,'wood',dx+s*dw-2,dx+s*dw+2,H-3,dh,z1-2,z1+1.6,{noBack:true});
  b3GableZ(M,{x0:dx-dw,x1:dx+dw,z0:zm+4,z1,H:dh,rise:14,ov:3,ovz:4,noBackOv:1,tex:'tile',gtex:'plaster',th:3});b3Window(M,'f',z1,dx,H+4,{small:1});
  b3Chimney(M,'stone',x1-26,z0+22,14,14,H,g.Hr+12);
  // the door, its step and the lantern beside it; windows with shutters and flowers
  b3Door(M,z1+1.3,dx,{sd:7});
  b3Box(M,'wood',dx-22.5,dx-20.5,46,48,z1,z1+7,{noBack:true});b3Box(M,'lantern',dx-24,dx-19,35,45,z1+4,z1+9,{top:'wood'});(M.wins||(M.wins=[])).push([dx-21.5,39,z1+7]);
  for(const c of wx)b3Window(M,'f',z1,c,29.5,{shut:1,box:1});for(const side of['l','r'])b3Window(M,side,side==='l'?x0:x1,zm,29.5,{shut:side==='l'?1:0});
  // a lean-to woodshed on the right: two posts, a sloping roof, and the winter's logs
  const lz0=z0+8,lz1=z1-4,lx=x1+26;for(const z of[lz0+2,lz1-2])b3Box(M,'wood',lx-2,lx+2,0,36,z-2,z+2,{});
  b3Q(M,'shingle',[lx+3,35,lz0-3],[lx+3,35,lz1+3],[x1,49,lz1+3],[x1,49,lz0-3],lz1-lz0+6,31,{ref:[x1,0,zm]});
  b3Q(M,'wood',[lx+3,32,lz1+3],[x1,46,lz1+3],[x1,49,lz1+3],[lx+3,35,lz1+3],30,3,{ref:[x1,30,zm],sh:.6});
  b3Box(M,'logs',x1+2,lx-2,0,27,lz0+3,lz1-4,{top:'woodL'});
  // a rain barrel at the front corner
  b3Prism(M,'woodL',x0-7,z1-6,6.5,6,0,15);b3OctLid(M,'soot',x0-7,z1-6,6,15);b3Prism(M,'wood',x0-7,z1-6,6.7,6.7,4,5.5,{sh:.5});b3Prism(M,'wood',x0-7,z1-6,6.4,6.4,11,12.5,{sh:.5})};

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
  clocktower(M,{x,z}){const zc=z-14,r=10,top=46;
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
  const q3=o.m3o||{},f={x:0,z:0,s:o.flip?-1:1,v:q3.v||0};
  if(P3RUN.has(kind))f.run=p3Run(o);
  o.m3M=b3Place(b3Mesh('p|'+kind+'|'+f.s+'|'+(f.run||'')+'|'+f.v,fn,f),o.x,o.y*B3.k,q3.rot,b3Dyes(q3.dye));if(o.m3M&&KTPROP[kind])o.m3M.bare=1;o.p3=clut?'clut':'prop';return o.m3M}
// drawn in the 3D camera's stack, once the model is on screen: the grass at its foot, its click box, a lantern's light
function p3After(o,r){if(o.p3==='prop'){const im=frameOf(o.img,o.tx);if(o.foot)blit(o.foot,o.x,o.y+1);if(r&&im)hits.push({x:o.x-im.width/2,y:o.y-im.height,w:im.width,h:im.height,ref:{t:'prop',o},prop:1,sx:r.sx,sy:r.sy,sw:r.sw,sh:r.sh})}
  const M=o.m3M;if(M.wins&&1-ambient()>.25){const a=Math.min(.75,(1-ambient()-.25)*1.1)*(.9+.1*Math.sin(T*7+o.x));for(const w of M.wins){const P=b3Proj(w);if(P)(C3.sg||(C3.sg=[])).push([P[0],P[1],a,C3.F/(C3.D-(w[2]-C3.ty*B3.k)*B3.cp-(w[1]/B3.cp)*B3.sp)*.7])}}}
// soft contact shade on the ground under every model, so nothing floats (into the ground layer, before it is laid down)
function p3AO(ctx){const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(10,8,14,1)');g.addColorStop(.55,'rgba(10,8,14,.55)');g.addColorStop(1,'rgba(10,8,14,0)');ctx.save();ctx.fillStyle=g;
  const blob=(cx,cy,rx,ry,a)=>{ctx.save();ctx.translate(cx,cy);ctx.scale(rx,ry);ctx.globalAlpha=a;ctx.fillRect(-1,-1,2,2);ctx.restore()};
  for(const p of props){if(!p.m3M||!seen[p.ty][p.tx])continue;const im=frameOf(p.img,p.tx);if(im)blob(p.x,p.y-4,im.width*.62,7,.34)}
  for(const c of clutter)if(c.m3M){const im=Array.isArray(c.img)?c.img[0]:c.img;if(im)blob(c.x,c.y-3,im.width*.6+2,4.5,.32)}
  for(const b of bldgs)if(b.m3M)blob(b.px,b.py-TH*.8,b.wt*TW*.62,TH*1.6,.3);
  ctx.restore()}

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

// ================= THE LIBRARY, part 2: small things, runs of wall and hedge, and trees =================
// Each is a few shapes from the same box of parts (posts, drums, beams, logs, boxes), wearing the shared paints.
//   in a place's legend:  'q':ktProp('table'),  'Q':ktProp('chest',{v:1,rot:.4,dye:{p_iron:'#c8a040'}})
// v picks a version (0,1,2..), rot turns it, dye recolours it: none of the three costs more memory than a few numbers,
// except v, which is one more small shape. Ten tables are one table, placed ten times.
const kbx=(M,t,x,z,w,d,h0,h1,o)=>b3Box(M,t,x-w/2,x+w/2,h0,h1,z-d/2,z+d/2,o||{});
const klegs=(M,t,x,z,dx,dz,h,w)=>{for(const a of[-1,1])for(const b of[-1,1])p3Post(M,t,x+a*dx,z+b*dz,w||2,0,h)};
const kglow=(M,x,h,z)=>{(M.wins||(M.wins=[])).push([x,h,z])};
const kfire=(M,x,z,h,w,t)=>{p3Q(M,'p_fire',[x-w,h,z],[x+w,h,z],[x+w,h+t,z],[x-w,h+t,z],{sh:2});p3Q(M,'p_fire',[x,h,z-w],[x,h,z+w],[x,h+t,z+w],[x,h+t,z-w],{sh:2});(M.fire||(M.fire=[])).push([x,h+t*.5,z+3])};
const kcandle=(M,x,z,h)=>{kbx(M,'p_bone',x,z,1.6,1.6,h,h+4);kbx(M,'winS',x,z,1.2,1.2,h+4,h+6.4,{sh:2});kglow(M,x,h+5,z+1)};
const KTPROP={
 // ---- stores and goods
 chest:{n:'Chest',g:'Stores',f(M,{x,z,v}){const c=z-7,w=v===1?22:17,m=v===1?'p_iron':'wood';kbx(M,'planks',x,c,w,11,0,7);p3LogX(M,'planks',null,x-w/2,x+w/2,7,c,5.2);for(const a of[-1,1])kbx(M,m,x+a*(w/2-2.5),c,2,11.8,0,7.4);kbx(M,m,x,c,w+.8,11.8,6,7.6);kbx(M,'k_gold',x,c+6,3.4,1,4.5,8.5)},vs:2},
 chestopen:{n:'Open chest',g:'Stores',f(M,{x,z}){const c=z-7;kbx(M,'planks',x,c,17,11,0,7,{top:'k_gold'});for(const a of[-1,1])kbx(M,'wood',x+a*6,c,2,11.8,0,7.4,{top:false});b3Q(M,'planks',[x-8.5,7,c-5],[x+8.5,7,c-5],[x+8.5,17,c-9],[x-8.5,17,c-9],17,11,{ref:[x,8,c+9]});for(let i=0;i<5;i++)kbx(M,'k_gold',x-6+i*3,c-2+(i%2)*4,2.4,2.4,7,8+i%3)}},
 crates:{n:'Crate stack',g:'Stores',f(M,{x,z,v}){kbx(M,'p_crate',x-5,z-7,12,12,0,12);kbx(M,'p_crate',x+7,z-6,10,10,0,10);kbx(M,'p_crate',x-3,z-7,10,10,12,22);if(v)kbx(M,'p_fruit',x+7,z-6,8,8,10,11.5)},vs:2},
 barrels:{n:'Barrel stack',g:'Stores',f(M,{x,z}){for(const[a,b]of[[-6,-6],[6,-6]])P3KIND.barrel(M,{x:x+a,z:z+b+3});p3LogZ(M,'p_kegs','woodL',x,17.5,z-13,z-2,4.6)}},
 kegrack:{n:'Keg rack',g:'Stores',f(M,{x,z}){const c=z-8;for(const a of[-1,1]){p3Post(M,'wood',x+a*13,c+5,2.4,0,26);p3Post(M,'wood',x+a*13,c-5,2.4,0,26)}for(const h of[1,13])kbx(M,'woodL',x,c,28,12,h,h+2);for(const h of[7.4,19.4])for(const a of[-6.5,6.5]){p3LogZ(M,'p_kegs','woodL',x+a,h,c-6,c+6,4.8);kbx(M,'p_iron',x+a,c+7,1.4,2,h-2.6,h-1.2)}}},
 sackpile:{n:'Sack pile',g:'Stores',f(M,{x,z,v}){const s=[[-7,-6,0],[4,-7,0],[-2,-6,7],[9,-5,0]];for(const[a,b,h]of s)kbx(M,'p_sack',x+a,z+b,10,8,h,h+7);if(v)kbx(M,'p_hay',x-2,z-6,7,5,14,15)},vs:2},
 urn:{n:'Urn',g:'Stores',f(M,{x,z,v}){const c=z-6;p3Drum(M,'p_pot',null,x,c,2.6,5,0,6);p3Drum(M,'p_pot',null,x,c,5,2.4,6,12);p3Drum(M,'p_pot','soot',x,c,2.4,3.2,12,14);if(v)p3Drum(M,'p_pot',null,x+8,c+2,2,3.6,0,4),p3Drum(M,'p_pot','soot',x+8,c+2,3.6,2,4,8)},vs:2},
 trough:{n:'Water trough',g:'Stores',f(M,{x,z,v}){const c=z-6;b3Walls(M,'planks',x-12,x+12,2,9,c-5,c+5);kbx(M,v?'p_hay':'p_water',x,c,22,8,6,7.4);for(const a of[-1,1])kbx(M,'wood',x+a*10,c,2,12,0,9.6,{top:'woodL'})},vs:2},
 goods:{n:'Goods basket',g:'Stores',f(M,{x,z,v}){const t=['k_bread','k_fish','k_veg','p_fruit'][v%4],c=z-6;p3Drum(M,'p_wicker',null,x,c,5,6.4,0,6);b3OctLid(M,t,x,c,5.8,5);for(const[a,b]of[[-2.5,-1],[2,1],[0,2.6]])kbx(M,t,x+a,c+b,3.6,3,5,8)},vs:4},
 // ---- market and work
 stand:{n:'Market table',g:'Market & work',f(M,{x,z,v}){const c=z-8,t=['k_bread','k_fish','k_veg'][v%3];klegs(M,'wood',x,c,13,4.5,11);kbx(M,'woodL',x,c,30,12,11,13);for(let i=0;i<3;i++){kbx(M,'p_wicker',x-9.5+i*9.5,c,8,8,13,15.5,{top:t});kbx(M,t,x-10.5+i*9.5,c-1,3,3,15.5,17.5);kbx(M,t,x-7.6+i*9.5,c+1,3,3,15.5,17)}},vs:3},
 canopy:{n:'Canopy',g:'Market & work',f(M,{x,z}){const c=z-12;for(const a of[-1,1])for(const b of[-1,1])p3Post(M,'wood',x+a*15,c+b*10,2.2,0,b>0?30:36);const A=[x-18,30,c+14],B=[x+18,30,c+14],C=[x+18,38,c-13],D=[x-18,38,c-13];b3Q(M,'p_awn',A,B,C,D,36,b3Len(A,D),{ref:[x,0,c]});b3Q(M,'p_val',[A[0],25,A[2]],[B[0],25,B[2]],B,A,36,6,{ref:[x,20,c]});for(const s of[A,B])b3Q(M,'p_val',[s[0],33,c-13],[s[0],25,c+14],[s[0],30,c+14],[s[0],38,c-13],27,6,{ref:[x,28,c]})}},
 barrow:{n:'Wheelbarrow',g:'Market & work',f(M,{x,z,s,v}){const c=z-7,X=d=>x+s*d;b3Walls(M,'planks',Math.min(X(-8),X(6)),Math.max(X(-8),X(6)),6,12,c-5,c+5);kbx(M,v?'p_hay':'k_veg',X(-1),c,13,9,7,12.6);for(const q of[-1,1]){p3Beam(M,'wood',[X(-15),12,c+q*5],[X(9),5,c+q*4],1.6);p3Post(M,'wood',X(-7),c+q*4.5,1.6,0,7)}p3Disc(M,'p_wheel',X(11),4.6,c+1,4.6);p3Disc(M,'p_wheel',X(11),4.6,c-.4,4.6,1)},vs:2},
 wagon:{n:'Wagon',g:'Market & work',f(M,{x,z,v}){const c=z-13;b3Walls(M,'planks',x-19,x+19,10,19,c-9,c+9);kbx(M,'woodL',x,c,37,17,10,11);kbx(M,'wood',x,c,39,19,18,19.6,{top:false});for(const a of[-12,12])for(const q of[-1,1]){p3Disc(M,'p_wheel',x+a,8,c+q*11,8,q<0);p3Disc(M,'p_wheel',x+a,8,c+q*10.2,8,q>0)}
   if(v===1){const N=7,P=i=>{const a=Math.PI*i/N;return[19+Math.sin(a)*21,c+Math.cos(a)*10]};for(let i=0;i<N;i++){const[h0,z0]=P(i),[h1,z1]=P(i+1);b3Q(M,'canvas',[x-18,h0,z0],[x+18,h0,z0],[x+18,h1,z1],[x-18,h1,z1],36,9,{ref:[x,19,c],ol:false})}}else{kbx(M,'p_sack',x-10,c,11,12,11,22);kbx(M,'p_crate',x+4,c-1,12,12,11,23);P3KIND.barrel(M,{x:x+14,z:c+6})}p3Beam(M,'wood',[x+19,10,c],[x+34,4,c],2)},vs:2},
 minecart:{n:'Mine cart',g:'Market & work',f(M,{x,z,v}){const c=z-9;p3Drum;b3Walls(M,'p_iron',x-10,x+10,5,16,c-7,c+7);kbx(M,'p_iron',x,c,21.4,15.4,14.6,16.4,{top:false});kbx(M,['stoneD','k_gold','k_crys'][v%3],x,c,18,12,12,16);for(const[a,b]of[[-4,-2],[3,2],[5,-3]])kbx(M,['stoneD','k_gold','k_crys'][v%3],x+a,c+b,5,5,16,19);for(const a of[-6,6])for(const q of[-1,1])p3Disc(M,'p_wheel',x+a,3.6,c+q*7.8,3.6,q<0)},vs:3},
 rails:{n:'Rails',g:'Runs',run:1,f(M,{x,z,run}){const c=z-12;if(run!=='v'){for(let i=0;i<4;i++)kbx(M,'wood',x-9+i*6,c,2.4,18,0,1);for(const q of[-6,6])kbx(M,'p_iron',x,c+q,24,1.2,1,2.4)}if(run==='v'||run==='hv'){for(let i=0;i<4;i++)kbx(M,'wood',x,c-9+i*6,18,2.4,0,1);for(const q of[-6,6])kbx(M,'p_iron',x+q,c,1.2,24,1,2.4)}},flat:1},
 anvil:{n:'Anvil',g:'Market & work',f(M,{x,z,s}){const c=z-6;p3Drum(M,'p_bark','p_logE',x,c,5.4,5,0,7);kbx(M,'p_iron',x,c,5,4,7,9);kbx(M,'p_iron',x,c,11,5,9,12.6);p3Beam(M,'p_iron',[x+s*5,11,c],[x+s*10,11.6,c],2);kbx(M,'woodL',x-s*2,c+1,6,1,12.6,13.6)}},
 grindstone:{n:'Grindstone',g:'Market & work',f(M,{x,z}){const c=z-7;for(const q of[-1,1]){p3Beam(M,'wood',[x-7,0,c+q*4],[x,11,c+q*4],1.8);p3Beam(M,'wood',[x+7,0,c+q*4],[x,11,c+q*4],1.8)}p3LogZ(M,'stone','stone',x,11,c-2,c+2,7);p3LogZ(M,'p_iron',null,x,11,c-6,c+7,.9);kbx(M,'p_iron',x+2,c+7,5,1,10.5,11.6)}},
 loom:{n:'Loom',g:'Market & work',f(M,{x,z}){const c=z-7;for(const a of[-1,1]){p3Post(M,'wood',x+a*12,c,2.6,0,30);p3Beam(M,'wood',[x+a*12,0,c+7],[x+a*12,14,c],1.8)}for(const h of[28,6])kbx(M,'woodL',x,c,26,3,h,h+2.4);b3Q(M,'k_quilt',[x-9,8,c+.5],[x+9,8,c+.5],[x+9,18,c+.5],[x-9,18,c+.5],16,10,{ref:[x,12,c-8]});for(let i=0;i<9;i++)kbx(M,'p_bone',x-8.4+i*2.1,c+.4,.5,.5,18,28)}},
 rack:{n:'Weapon rack',g:'Market & work',f(M,{x,z}){const c=z-5;for(const a of[-1,1])p3Post(M,'wood',x+a*13,c,2.4,0,20);for(const h of[5,16])kbx(M,'woodL',x,c,28,2,h,h+2);for(let i=0;i<4;i++){const q=x-9+i*6;if(i%2){p3Beam(M,'woodL',[q,1,c+3],[q,26,c+1.4],1.2);kbx(M,'p_iron',q,c+1.4,5,1.2,21,26)}else{p3Beam(M,'p_bone',[q,3,c+3],[q,18,c+1.6],1.5);kbx(M,'k_gold',q,c+1.6,5,1.4,18,19.4);kbx(M,'wood',q,c+1.6,1.4,1.4,19.4,23)}}}},
 dummy:{n:'Training dummy',g:'Market & work',f(M,{x,z}){const c=z-5;p3Post(M,'wood',x,c,2.4,0,28);kbx(M,'p_sack',x,c,9,6,10,22);kbx(M,'wood',x,c,22,1.8,17,19);kbx(M,'p_sack',x,c,6,6,23,29);kbx(M,'p_rope',x,c,9.6,6.6,13,14.2);kbx(M,'p_rope',x,c,9.6,6.6,19.6,20.6);for(const a of[-1,1])p3Beam(M,'wood',[x+a*7,0,c],[x,5,c],1.6)}},
 target:{n:'Archery target',g:'Market & work',f(M,{x,z}){const c=z-7;for(const a of[-1,1])p3Beam(M,'wood',[x+a*9,0,c+2],[x+a*3,24,c-2],1.8);p3Beam(M,'wood',[x,0,c-7],[x,22,c-2],1.8);p3LogZ(M,'p_straw','k_target',x,13,c-1.6,c+2.6,9.4);p3Beam(M,'woodL',[x+3,15,c+2],[x+8,18,c+11],.9)}},
 clothesline:{n:'Washing line',g:'Market & work',f(M,{x,z,v}){const c=z-4;for(const a of[-1,1]){p3Post(M,'wood',x+a*20,c,2,0,28);kbx(M,'wood',x+a*20,c,2,8,26,27.4)}kbx(M,'p_rope',x,c,40,.7,26.4,27.1);const t=v?['p_sack','k_quilt','canvas']:['canvas','p_cloth','k_quilt'];t.forEach((q,i)=>b3Q(M,q,[x-16+i*11,12+i%2*4,c+.4],[x-6.5+i*11,12+i%2*4,c+.4],[x-6.5+i*11,26.4,c+.2],[x-16+i*11,26.4,c+.2],9.5,14,{ref:[x,10,c-9]}))},vs:2},
 rackdry:{n:'Drying rack',g:'Market & work',f(M,{x,z,v}){const c=z-6;for(const a of[-1,1]){p3Beam(M,'wood',[x+a*13,0,c+6],[x+a*13,22,c],1.8);p3Beam(M,'wood',[x+a*13,0,c-6],[x+a*13,22,c],1.8)}kbx(M,'wood',x,c,30,1.6,20,21.6);for(let i=0;i<6;i++)kbx(M,v?'p_leaf':'k_fish',x-10+i*4,c,2.6,1.4,11,20)},vs:2},
 crane:{n:'Crane',g:'Market & work',f(M,{x,z,s}){const c=z-9;kbx(M,'wood',x,c,16,16,0,3,{top:'woodL'});p3Post(M,'wood',x,c,4,3,50);p3Beam(M,'wood',[x-s*8,40,c],[x+s*26,58,c],3);p3Beam(M,'wood',[x,24,c],[x+s*14,49,c],2);kbx(M,'p_rope',x+s*24,c,.8,.8,18,56);kbx(M,'p_crate',x+s*24,c,10,10,8,18);p3LogZ(M,'woodL',null,x-s*3,14,c-7,c+7,3)}},
 scaffold:{n:'Scaffold',g:'Market & work',f(M,{x,z}){const c=z-8;for(const a of[-1,1])for(const b of[-1,1])p3Post(M,'wood',x+a*15,c+b*6,2,0,44);for(const h of[18,38])kbx(M,'woodL',x,c,34,15,h,h+1.8);p3Beam(M,'wood',[x-15,2,c+7],[x+15,18,c+7],1.4);p3Beam(M,'wood',[x+15,20,c+7],[x-15,38,c+7],1.4);for(const a of[-3,3])p3Beam(M,'wood',[x+a+6,0,c+13],[x+a+6,38,c+6],1.2);for(let h=4;h<38;h+=5)kbx(M,'woodL',x+6,c+13-h*7/38,6,1,h,h+1)}},
 beehive:{n:'Beehives',g:'Market & work',f(M,{x,z}){const c=z-7;klegs(M,'wood',x,c,11,4,6);kbx(M,'woodL',x,c,27,11,6,7.6);for(const a of[-6.5,6.5]){let h=7.6;for(const[p,q]of[[5,5.2],[5.2,4.4],[4.4,2.8],[2.8,.4]]){p3Drum(M,'p_straw',null,x+a,c,p,q,h,h+3.4);h+=3.4}kbx(M,'soot',x+a,c+5,2,1,8.6,10.4)}}},
 // ---- light and fire
 lamppost:{n:'Lamp post',g:'Light',f(M,{x,z,v}){const c=z-4;kbx(M,'stoneD',x,c,6,6,0,3);p3Post(M,'p_iron',x,c,2,3,32);if(v){kbx(M,'p_iron',x,c,18,1.4,30,31.4);for(const a of[-8,8]){kbx(M,'lantern',x+a,c,5,5,21,29,{sh:2});kbx(M,'p_iron',x+a,c,6,6,29,30);kglow(M,x+a,25,c+3)}}else{kbx(M,'lantern',x,c,6,6,32,40,{sh:2});b3Hip(M,{x0:x-3,x1:x+3,z0:c-3,z1:c+3,H:40,rise:4,ov:1.5,tex:'p_iron',edge:'p_iron',th:1});kglow(M,x,36,c+3)}},vs:2},
 brazier:{n:'Brazier',g:'Light',f(M,{x,z,v}){const c=z-6;if(v){kbx(M,'stone',x,c,9,9,0,12);kbx(M,'stoneD',x,c,11,11,12,14);p3Drum(M,'p_iron','soot',x,c,3.4,6,14,18);kfire(M,x,c,17,5.4,11)}else{for(let i=0;i<3;i++){const a=i*2.09+.5;p3Beam(M,'p_iron',[x+Math.cos(a)*6,0,c+Math.sin(a)*6],[x+Math.cos(a)*3,11,c+Math.sin(a)*3],1.3)}p3Drum(M,'p_iron','soot',x,c,3,6,10,14);kfire(M,x,c,13,5,10)}},vs:2},
 campfire:{n:'Campfire',g:'Light',f(M,{x,z,v}){const c=z-8;for(let i=0;i<8;i++){const a=i*.785;kbx(M,'stoneD',x+Math.cos(a)*8,c+Math.sin(a)*8,4,4,0,2.6+i%2)}for(let i=0;i<3;i++){const a=i*2.09;p3Beam(M,'p_bark',[x+Math.cos(a)*5.5,1,c+Math.sin(a)*5.5],[x-Math.cos(a)*.8,6,c-Math.sin(a)*.8],2.2)}if(v)kbx(M,'soot',x,c,8,8,0,1);else kfire(M,x,c,2,5,12)},vs:2},
 candles:{n:'Candle stand',g:'Light',f(M,{x,z}){const c=z-4;kbx(M,'p_iron',x,c,7,5,0,1.4);p3Post(M,'p_iron',x,c,1.4,1.4,20);kbx(M,'p_iron',x,c,15,1.4,20,21.2);for(const a of[-6.6,0,6.6])kcandle(M,x+a,c,21.2)}},
 torch:{n:'Standing torch',g:'Light',f(M,{x,z}){const c=z-3;p3Post(M,'wood',x,c,2,0,20);kbx(M,'p_iron',x,c,4,4,18,21);kfire(M,x,c,20,3.4,9)}},
 crystal:{n:'Crystals',g:'Light',f(M,{x,z,v}){const c=z-7,k=v?1.5:1;for(const[a,b,h,w,l]of[[0,0,17,5,1],[-5,2,10,3.6,-3],[5,1,12,4,3],[2,5,7,3,2]]){const X=x+a*k,Z=c+b*k,H=h*k;p3Beam(M,'k_crys',[X,0,Z],[X+l,H,Z],w*k*.8,{sh:1.5});p3Tip(M,'k_crys',X+l,Z,w*k*.8,H,H+4*k)}kbx(M,'stoneD',x,c+1,15*k,11*k,0,2);kglow(M,x,10*k,c+3)},vs:2},
 // ---- stone and old things
 gravestone:{n:'Gravestone',g:'Stone & old',f(M,{x,z,v}){const c=z-5;if(v===1){kbx(M,'stone',x,c,4,4,0,24);kbx(M,'stone',x,c,14,4,14,18)}else if(v===2){kbx(M,'stoneD',x,c,14,5,0,9);kbx(M,'stoneD',x-3,c,7,4.6,9,12)}else{kbx(M,'k_marble',x,c,12,4,0,15);p3LogZ(M,'k_marble',null,x,14,c-2,c+2,6);p3Q(M,'k_tomb',[x-5,3,c+2.4],[x+5,3,c+2.4],[x+5,15,c+2.4],[x-5,15,c+2.4],{ref:[x,8,c-9]})}kbx(M,'k_turf',x,c+8,12,10,0,1.6)},vs:3},
 tomb:{n:'Stone tomb',g:'Stone & old',f(M,{x,z}){const c=z-10;kbx(M,'stoneD',x,c,36,18,0,3);kbx(M,'stone',x,c,32,14,3,13);kbx(M,'k_marble',x,c,35,17,13,16);kbx(M,'k_marble',x,c,22,6,16,19);kbx(M,'k_marble',x-13,c,6,6,16,20)}},
 pillar:{n:'Pillar',g:'Stone & old',f(M,{x,z,v}){const c=z-7,h=v?17:46;kbx(M,'stone',x,c,14,14,0,4);p3Drum(M,'k_marble',v?'stoneD':null,x,c,5.4,5,4,h);if(!v){kbx(M,'stone',x,c,12,12,h,h+3);kbx(M,'stone',x,c,15,15,h+3,h+6)}else{p3LogX(M,'k_marble','stoneD',x+4,x+20,4,c+7,4.6);kbx(M,'stoneD',x-8,c+7,4,4,0,3)}},vs:2},
 arch:{n:'Stone arch',g:'Stone & old',f(M,{x,z,v}){const c=z-6;for(const a of[-1,1]){kbx(M,'stoneD',x+a*17,c,11,11,0,5);if(!(v&&a>0))kbx(M,'stone',x+a*17,c,8,8,5,38);else kbx(M,'stone',x+a*17,c,8,8,5,21)}const N=8;for(let i=0;i<N-(v?4:0);i++){const a=Math.PI*(1-i/N),b=Math.PI*(1-(i+1)/N),P=(t,r)=>[x+Math.cos(t)*r,38+Math.sin(t)*r*.85];const[A,B,C,D]=[P(a,13),P(b,13),P(b,21),P(a,21)];for(const q of[4,-4])b3Q(M,'stone',[A[0],A[1],c+q],[B[0],B[1],c+q],[C[0],C[1],c+q],[D[0],D[1],c+q],6,8,{ref:[x,40,c]});b3Q(M,'stone',[D[0],D[1],c+4],[C[0],C[1],c+4],[C[0],C[1],c-4],[D[0],D[1],c-4],7,8,{ref:[x,30,c]});b3Q(M,'stoneD',[A[0],A[1],c+4],[B[0],B[1],c+4],[B[0],B[1],c-4],[A[0],A[1],c-4],6,8,{sh:.5})}},vs:2},
 runestone:{n:'Rune stone',g:'Stone & old',f(M,{x,z,s}){const c=z-7,L=s*2;const q=(h0,h1,w0,w1,d)=>{const a=L*h0/34,b=L*h1/34,A=[x+a-w0,h0,c+d],B=[x+a+w0,h0,c+d],C=[x+b+w1,h1,c+d-1],D=[x+b-w1,h1,c+d-1],E=p=>[p[0],p[1],c-d];b3Q(M,'stone',A,B,C,D,w0*2,h1-h0,{ref:[x,h0,c]});b3Q(M,'stone',E(B),E(A),E(D),E(C),w0*2,h1-h0,{ref:[x,h0,c]});b3Q(M,'stone',E(A),A,D,E(D),d*2,h1-h0,{ref:[x,h0,c]});b3Q(M,'stone',B,E(B),E(C),C,d*2,h1-h0,{ref:[x,h0,c]});b3Q(M,'stone',D,C,E(C),E(D),w1*2,d,{ref:[x,0,c]})};q(0,26,9,8,5);q(26,35,8,3,4.6);p3Q(M,'k_rune',[x+L*.1-6,4,c+5.6],[x+L*.1+6,4,c+5.6],[x+L*.7+6,25,c+4.8],[x+L*.7-6,25,c+4.8],{ref:[x,10,c-9],sh:1.1});kbx(M,'k_turf',x,c+1,24,14,0,1.4);kglow(M,x,15,c+6)}},
 statue:{n:'Statue',g:'Stone & old',f(M,{x,z,v}){const c=z-9;kbx(M,'stoneD',x,c,18,18,0,4);kbx(M,'stone',x,c,14,14,4,14);const t='k_marble';for(const a of[-2.4,2.4])kbx(M,t,x+a,c,3.4,4,14,24);kbx(M,t,x,c,9.6,5.6,24,36);kbx(M,t,x,c+.4,6,6,37,43.6);kbx(M,t,x,c,3,3,36,37);kbx(M,t,x-6.4,c,3,3.4,25,35);if(v){kbx(M,t,x+6.4,c+1,3,3,28,36);kbx(M,t,x+8,c+3,7,1.6,20,33)}else{p3Beam(M,t,[x+5,34,c],[x+8,40,c+2],3);p3Beam(M,'p_iron',[x+8,20,c+3],[x+8,56,c+3],1.6);p3Tip(M,'p_iron',x+8,c+3,3,56,61)}},vs:2},
 fountain:{n:'Fountain',g:'Stone & old',f(M,{x,z}){const c=z-20;p3Drum(M,'stone','stoneD',x,c,20,19.4,0,9);b3OctLid(M,'p_water',x,c,16.4,9.4);p3Drum(M,'stone',null,x,c,4,3,9,20);p3Drum(M,'stone','stoneD',x,c,4,9,20,23);b3OctLid(M,'p_water',x,c,7.6,23.4);p3Drum(M,'stone',null,x,c,2,1.4,23,30);kbx(M,'k_gold',x,c,3.4,3.4,30,33.4);for(let i=0;i<4;i++){const a=i*1.571+.785;p3Beam(M,'p_water',[x+Math.cos(a)*8.6,22,c+Math.sin(a)*8.6],[x+Math.cos(a)*11,10,c+Math.sin(a)*11],1.4,{sh:1.3})}}},
 shrine:{n:'Wayside shrine',g:'Stone & old',f(M,{x,z}){const c=z-7;kbx(M,'stoneD',x,c,20,13,0,4);kbx(M,'stone',x,c-4,16,4,4,24);for(const a of[-1,1])kbx(M,'stone',x+a*6.8,c+1,2.6,6,4,24);b3GableZ(M,{x0:x-8,x1:x+8,z0:c-6,z1:c+4,H:24,rise:9,ov:2.5,ovz:2,tex:'slate',gtex:'stone',edge:'stoneD',back:1,th:2});kbx(M,'k_gold',x,c-1,3,2,6,14);kbx(M,'k_gold',x,c-1,5,3,4,6);kcandle(M,x-4,c+1,4);kcandle(M,x+4,c+1,4)}},
 rubble:{n:'Rubble',g:'Stone & old',f(M,{x,z,v}){const R=rng(41+v*7),t=v?'k_brick':'stoneD';for(let i=0;i<9;i++){const a=R()*6.3,d=R()*9,s=4+R()*5,h=Math.max(2,(11-d)*.7*(.6+R()*.6));kbx(M,i%3?t:'stone',x+Math.cos(a)*d,z-9+Math.sin(a)*d*.8,s,s*.9,0,h)}},vs:2},
 rockpile:{n:'Boulders',g:'Stone & old',f(M,{x,z,v}){const rk=(X,Z,r,h)=>{p3Drum(M,'stone',null,X,Z,r*.92,r,0,h*.45);p3Drum(M,'stone',null,X,Z,r,r*.62,h*.45,h*.85);p3Drum(M,'stone','stone',X,Z,r*.62,r*.34,h*.85,h)};rk(x-3,z-9,v?11:8,v?17:12);rk(x+9,z-6,v?7:5,v?10:7);if(v)rk(x-11,z-4,4.6,6)},vs:2},
 wellold:{n:'Open well',g:'Stone & old',f(M,{x,z,v}){const c=z-12;p3Drum(M,v?'k_brick':'k_cobble','stoneD',x,c,11.5,11,0,10);b3OctLid(M,'p_water',x,c,8.6,10.3);p3Beam(M,'wood',[x-15,0,c-4],[x-15,30,c-4],2.6);p3Beam(M,'wood',[x-22,20,c-4],[x+6,36,c-1],1.8);kbx(M,'p_rope',x+4,c-1,.8,.8,16,34);p3Drum(M,'wood','p_water',x+4,c-1,2.4,3,11,16)},vs:2},
 // ---- inside a house
 table:{n:'Table',g:'Indoors',f(M,{x,z,v}){const c=z-9;if(v===1){p3Drum(M,'wood',null,x,c,2,2,0,11);kbx(M,'wood',x,c,11,11,0,1.6);p3Drum(M,'woodL','woodL',x,c,11,11,11,13)}else{const w=v===2?21:13;klegs(M,'wood',x,c,w-1.6,5.4,11,2.4);kbx(M,'woodL',x,c,w*2,14,11,13)}kbx(M,'p_pot',x-4,c,3,3,13,16);kbx(M,'k_bread',x+3,c+2,5,3.4,13,15.4);if(v===2)kcandle(M,x+13,c,13)},vs:3},
 chair:{n:'Chair',g:'Indoors',f(M,{x,z,v}){const c=z-5;klegs(M,'wood',x,c,3.8,3.6,7,1.6);kbx(M,v?'k_rug':'woodL',x,c,9.6,9,7,8.6);for(const a of[-1,1])p3Post(M,'wood',x+a*3.8,c-3.8,1.6,8,v?24:20);kbx(M,v?'k_rug':'woodL',x,c-3.8,8,1.2,12,v?23:19)},vs:2},
 stool:{n:'Stool',g:'Indoors',f(M,{x,z}){const c=z-5;for(let i=0;i<3;i++){const a=i*2.09+.5;p3Beam(M,'wood',[x+Math.cos(a)*4,0,c+Math.sin(a)*4],[x+Math.cos(a)*2.4,7,c+Math.sin(a)*2.4],1.5)}p3Drum(M,'woodL','woodL',x,c,4.6,4.6,7,8.6)}},
 seat:{n:'Long bench',g:'Indoors',f(M,{x,z,v}){const c=z-5;for(const a of[-9,9])kbx(M,'wood',x+a,c,2.4,6,0,7);kbx(M,'woodL',x,c,24,7,7,8.8);if(v)kbx(M,'woodL',x,c-3.4,24,1.4,8.8,19)},vs:2},
 bed:{n:'Bed',g:'Indoors',f(M,{x,z,v}){const c=z-15,w=v?22:15;kbx(M,'wood',x,c,w,26,2,6);kbx(M,'p_bone',x,c,w-1.6,24,6,8.4);b3Box(M,'k_quilt',x-w/2+.4,x+w/2-.4,8,9.6,c-5,c+12.6,{});kbx(M,'canvas',x,c-9,w-5,5.4,8.4,10.4);kbx(M,'wood',x,c-13,w+1,2,0,v?24:17);kbx(M,'wood',x,c+13,w+1,2,0,7.4);if(v)for(const a of[-1,1])for(const b of[-13,13])p3Post(M,'wood',x+a*w/2,c+b,2.2,0,b<0?26:14)},vs:2},
 bookcase:{n:'Bookcase',g:'Indoors',f(M,{x,z,v}){const c=z-5,h=v?22:42;kbx(M,'wood',x,c-2.6,26,1.4,0,h);for(const a of[-1,1])kbx(M,'wood',x+a*12.4,c,1.8,7,0,h);for(let q=0;q<=h;q+=10)kbx(M,'woodL',x,c,24,7,Math.min(q,h-1.4),Math.min(q,h-1.4)+1.4);for(let q=1.4;q<h-6;q+=10)p3Q(M,'k_books',[x-11.5,q,c+2],[x+11.5,q,c+2],[x+11.5,q+8,c+2],[x-11.5,q+8,c+2],{ref:[x,q,c-9]})},vs:2},
 wardrobe:{n:'Wardrobe',g:'Indoors',f(M,{x,z}){const c=z-6;kbx(M,'planks',x,c,22,10,2,38);kbx(M,'wood',x,c,24,12,38,41);kbx(M,'wood',x,c,23,11,0,3);kbx(M,'wood',x,c+5.2,1,.6,3,38);for(const a of[-2.4,2.4])kbx(M,'k_gold',x+a,c+5.6,1.4,1,19,22)}},
 counter:{n:'Counter',g:'Indoors',f(M,{x,z,v}){const c=z-7;kbx(M,'planks',x,c,24,9,0,13);kbx(M,'woodL',x,c,24,12,13,15.4);if(v===1){for(const a of[-7,0,7])kbx(M,'p_pot',x+a,c,3,3,15.4,19)}else if(v===2){kbx(M,'k_gold',x,c,7,4,15.4,17);kbx(M,'k_gold',x-4,c,3,3,17,20);kbx(M,'k_gold',x+4,c,3,3,17,20)}},vs:3},
 fireplace:{n:'Fireplace',g:'Indoors',f(M,{x,z}){const c=z-8;for(const a of[-1,1])kbx(M,'stone',x+a*13,c,8,13,0,24);kbx(M,'soot',x,c-5,20,3,0,24);kbx(M,'stoneD',x,c,20,12,0,2);kbx(M,'stone',x,c,36,14,22,29);kbx(M,'woodL',x,c+1,39,17,29,31.4);kbx(M,'stone',x,c-3,22,8,31,56);p3LogX(M,'p_bark','p_logE',x-6,x+6,3.6,c+1,1.8);kfire(M,x,c,3,7,13);kbx(M,'p_pot',x-12,c+2,4,4,31.4,36);kcandle(M,x+12,c+2,31.4)}},
 stove:{n:'Iron stove',g:'Indoors',f(M,{x,z}){const c=z-7;for(const a of[-1,1])for(const b of[-1,1])p3Post(M,'p_iron',x+a*6,c+b*4,1.8,0,4);kbx(M,'p_iron',x,c,17,12,4,17);kbx(M,'winS',x,c+6.2,7,.8,7,12,{sh:2});p3Drum(M,'p_iron',null,x+4,c-3,2,2,17,48);p3Drum(M,'p_iron','p_brew',x-3,c,4,4.6,17,22);(M.fire||(M.fire=[])).push([x,9,c+9])}},
 rug:{n:'Rug',g:'Indoors',flat:1,f(M,{x,z,v}){const c=z-11,w=v?23:15,d=v?15:10;b3Q(M,'k_rug',[x-w,.6,c+d],[x+w,.6,c+d],[x+w,.6,c-d],[x-w,.6,c-d],24,16,{ol:false,ref:[x,-9,c]})},vs:2},
 plant:{n:'Potted plant',g:'Indoors',f(M,{x,z,v}){const c=z-5;p3Drum(M,'p_pot','soot',x,c,3.2,4.4,0,7);if(v){p3Post(M,'wood',x,c,1.6,7,14);p3Drum(M,'k_hedge',null,x,c,3.4,6.4,12,18);p3Drum(M,'k_hedge','k_hedge',x,c,6.4,3,18,25)}else for(let i=0;i<6;i++){const a=i*1.05;p3Beam(M,'k_hedge',[x+Math.cos(a),6,c+Math.sin(a)],[x+Math.cos(a)*6,15+i%2*4,c+Math.sin(a)*5],1.8)}},vs:2},
 bathtub:{n:'Wash tub',g:'Indoors',f(M,{x,z}){const c=z-9;p3Drum(M,'planks','p_water',x,c,8.6,10,0,10);for(const h of[2,7])p3Drum(M,'p_iron',null,x,c,9+h*.14,9.1+h*.14,h,h+1.2)}},
 chandelier:{n:'Hanging lamp',g:'Indoors',f(M,{x,z}){const c=z-8;kbx(M,'p_rope',x,c,.8,.8,52,74);p3Drum(M,'wood',null,x,c,10,10,48,50.4);for(let i=0;i<4;i++){const a=i*1.571;p3Beam(M,'p_rope',[x+Math.cos(a)*9,50,c+Math.sin(a)*9],[x,58,c],.8);kcandle(M,x+Math.cos(a)*9.4,c+Math.sin(a)*9.4,50)}}},
 // ---- water and camp
 boat:{n:'Rowing boat',g:'Water & camp',f(M,{x,z}){const c=z-9,P=[[-20,1,9],[-13,6,3],[0,8,1.4],[12,6.6,3],[20,.6,9]];for(let i=0;i<4;i++){const[a,w,h]=P[i],[b,q,k]=P[i+1];for(const s of[-1,1]){b3Q(M,'planks',[x+a,h,c+s*w*.5],[x+b,k,c+s*q*.5],[x+b,k<4?9:12,c+s*q],[x+a,h<4?9:12,c+s*w],b-a,9,{ref:[x,6,c]});b3Q(M,'wood',[x+a,h<4?9:12,c+s*w],[x+b,k<4?9:12,c+s*q],[x+b,(k<4?9:12)+1.6,c+s*q],[x+a,(h<4?9:12)+1.6,c+s*w],b-a,1.6,{ref:[x,6,c]})}b3Q(M,'woodL',[x+a,h+1.4,c+w*.6],[x+b,k+1.4,c+q*.6],[x+b,k+1.4,c-q*.6],[x+a,h+1.4,c-w*.6],b-a,6,{ol:false})}for(const a of[-7,6])kbx(M,'woodL',x+a,c,4,13,7,8.4);p3Beam(M,'woodL',[x-6,9,c+5],[x+16,11,c+12],1.4)}},
 dock:{n:'Dock',g:'Runs',run:1,flat:1,f(M,{x,z,run}){const c=z-12;for(const a of[-1,1])for(const b of[-1,1])p3Post(M,'wood',x+a*10,c+b*10,3,-3,run==='v'?6:6);if(run==='v')b3Box(M,'planks',x-12,x+12,3,5,c-12,c+12,{top:'planks'});else{b3Walls(M,'woodL',x-12,x+12,3,5,c-12,c+12);for(let i=0;i<4;i++)b3Q(M,'woodL',[x-12,5,c-6+i*6],[x+12,5,c-6+i*6],[x+12,5,c-12+i*6],[x-12,5,c-12+i*6],24,4)}}},
 bridge:{n:'Bridge span',g:'Runs',run:1,flat:1,f(M,{x,z,run}){const c=z-12;const v=run==='v';b3Box(M,'planks',x-12,x+12,2,4.4,c-12,c+12,{top:'planks'});for(const s of[-1,1]){if(v){for(const q of[-9,9])p3Post(M,'wood',x+s*11,c+q,2.2,0,15);kbx(M,'woodL',x+s*11,c,1.6,24,12,14)}else{for(const q of[-9,9])p3Post(M,'wood',x+q,c+s*11,2.2,0,15);kbx(M,'woodL',x,c+s*11,24,1.6,12,14)}}}},
 tent:{n:'Small tent',g:'Water & camp',f(M,{x,z,v}){const c=z-13;b3GableZ(M,{x0:x-13,x1:x+13,z0:c-12,z1:c+11,H:1,rise:26,ov:1,ovz:1,tex:v?'p_awn':'canvas',gtex:v?'p_awn':'canvas',back:1,edge:'woodL',th:1});b3On(M,'flap','f',c+11,x,0,14,20,{ref:[x,8,c]});for(const q of[-12,12])p3Post(M,'wood',x,c+q,1.6,24,31)},vs:2},
 bedroll:{n:'Bedroll',g:'Water & camp',f(M,{x,z,v}){const c=z-9;if(v){p3LogX(M,'k_quilt','p_sack',x-7,x+7,3.6,c,3.6);for(const a of[-4,4])p3LogX(M,'p_rope',null,x+a-.6,x+a+.6,3.6,c,3.9)}else{b3Box(M,'k_quilt',x-6,x+6,0,2,c-9,c+9,{});kbx(M,'canvas',x,c-7,9,4.4,2,4.4)}},vs:2},
 bannerpole:{n:'Banner pole',g:'Water & camp',f(M,{x,z}){const c=z-3;kbx(M,'stoneD',x,c,6,6,0,3);p3Post(M,'wood',x,c,2,3,50);kbx(M,'wood',x,c,15,1.6,46,47.6);b3Q(M,'banner',[x-6,14,c+1.2],[x+6,14,c+1.2],[x+6,46,c+1.2],[x-6,46,c+1.2],12,32,{ref:[x,20,c-9]});b3Q(M,'banner',[x+6,14,c-1.2],[x-6,14,c-1.2],[x-6,46,c-1.2],[x+6,46,c-1.2],12,32,{ref:[x,20,c+9]});kbx(M,'k_gold',x,c,3,3,50,53)}},
 cage:{n:'Iron cage',g:'Water & camp',f(M,{x,z}){const c=z-9;kbx(M,'wood',x,c,20,18,0,2.4);kbx(M,'p_iron',x,c,20,18,24,26);for(const q of[8.6,-8.6])b3Q(M,'p_bars',[x-9.6,2,c+q],[x+9.6,2,c+q],[x+9.6,24,c+q],[x-9.6,24,c+q],19,22,{ref:[x,12,c],ol:false});for(const q of[-9.6,9.6])b3Q(M,'p_bars',[x+q,2,c-8.6],[x+q,2,c+8.6],[x+q,24,c+8.6],[x+q,24,c-8.6],17,22,{ref:[x,12,c],ol:false});p3Post(M,'p_iron',x,c,1.6,26,30)}},
 // ---- runs: put them side by side and they join, turn corners and close rings by themselves
 stonewall:{n:'Stone wall',g:'Runs',run:1,f(M,{x,z,run,v}){const t=v?'k_brick':'k_cobble',c=z-6,p=(w,d,X,Z)=>{kbx(M,t,X,Z,w,d,0,13);kbx(M,'stone',X,Z,w+(w>d?0:2),d+(d>w?0:2),13,15.4)};if(run!=='v')p(24,7,x,c);if(run==='v')p(7,24,x,c-6);if(run==='hv'){p(7,18,x,c-9);kbx(M,t,x,c,10,10,0,17);kbx(M,'stone',x,c,12,12,17,20)}},vs:2},
 fortwall:{n:'Fort wall',g:'Runs',run:1,f(M,{x,z,run}){const c=z-8,t='stoneD';const p=(w,d,X,Z)=>{kbx(M,t,X,Z,w,d,0,40);kbx(M,'stone',X,Z,w+(w>d?0:2),d+(d>w?0:2),37,41)};if(run!=='v'){p(24,12,x,c);for(const a of[-7,5])kbx(M,t,x+a,c+4,7,4,41,48)}if(run==='v'){p(12,24,x,c-4);for(const a of[-11,1])for(const s of[-4,4])kbx(M,t,x+s,c+a,4,7,41,48)}if(run==='hv'){p(12,14,x,c-9);kbx(M,t,x,c,18,18,0,48);kbx(M,'stone',x,c,20,20,48,51);for(const a of[-7,7])for(const b of[-7,7])kbx(M,t,x+a,c+b,6,6,51,57)}}},
 palisade:{n:'Palisade',g:'Runs',run:1,f(M,{x,z,run}){const c=z-5;const st=(X,Z,i)=>{const h=30+(i*7%5);p3Drum(M,'p_bark',null,X,Z,2.9,2.7,0,h);p3Tip(M,'woodL',X,Z,4.4,h-.5,h+6)};if(run!=='v'){for(let i=0;i<5;i++)st(x-9.6+i*4.8,c,i);kbx(M,'p_rope',x,c+3,24,.8,20,21.4);kbx(M,'p_rope',x,c+3,24,.8,8,9.4)}if(run==='v'||run==='hv')for(let i=0;i<5;i++)st(x,c-19+i*4.8+(run==='hv'?0:4),i)}},
 picket:{n:'Picket fence',g:'Runs',run:1,f(M,{x,z,run}){const c=z-4;if(run!=='v'){for(let i=0;i<5;i++){kbx(M,'boardW',x-9.6+i*4.8,c,2.8,1,0,11);p3Tip(M,'boardW',x-9.6+i*4.8,c,2.8,11,13.4)}for(const h of[3,8])kbx(M,'boardW',x,c-1,24,1,h,h+1.6)}if(run==='v'||run==='hv'){for(let i=0;i<5;i++){kbx(M,'boardW',x,c-17+i*4.8,1,2.8,0,11);p3Tip(M,'boardW',x,c-17+i*4.8,2.8,11,13.4)}for(const h of[3,8])kbx(M,'boardW',x-1,c-8,1,24,h,h+1.6)}}},
 ironfence:{n:'Iron fence',g:'Runs',run:1,f(M,{x,z,run}){const c=z-4;const L=(X,Z)=>{kbx(M,'p_iron',X,Z,1.3,1.3,0,19);p3Tip(M,'p_iron',X,Z,2.4,19,22)};if(run!=='v'){for(let i=0;i<5;i++)L(x-9.6+i*4.8,c);for(const h of[3,15])kbx(M,'p_iron',x,c,24,1.3,h,h+1.3)}if(run==='v'||run==='hv'){for(let i=0;i<5;i++)L(x,c-17+i*4.8);for(const h of[3,15])kbx(M,'p_iron',x,c-8,1.3,24,h,h+1.3)}if(run==='hv')kbx(M,'stone',x,c,6,6,0,21,{top:'stoneD'})}},
 hedge:{n:'Hedge',g:'Runs',run:1,f(M,{x,z,run,v}){const c=z-7,p=(w,d,X,Z)=>{kbx(M,'k_hedge',X,Z,w,d,0,15);kbx(M,v?'p_leaf':'k_hedge',X,Z,w-(w>d?0:2.4),d-(d>w?0:2.4),15,17)};if(run!=='v')p(24,11,x,c);if(run==='v')p(11,24,x,c-5);if(run==='hv')p(11,16,x,c-12)},vs:2},
 ropefence:{n:'Rope fence',g:'Runs',run:1,f(M,{x,z,run}){const c=z-4,P=(X,Z)=>p3Drum(M,'wood','woodL',X,Z,1.8,1.6,0,14),r=(a,b)=>{const m=[(a[0]+b[0])/2,8,(a[2]+b[2])/2];p3Beam(M,'p_rope',a,m,1);p3Beam(M,'p_rope',m,b,1)};P(x,c);if(run!=='v'){r([x-12,12,c],[x,12,c]);r([x,12,c],[x+12,12,c])}if(run==='v'||run==='hv'){r([x,12,c-24],[x,12,c]);P(x,c-24)}}},
 ladder:{n:'Ladder',g:'Water & camp',f(M,{x,z}){const c=z-8;for(const a of[-4,4])p3Beam(M,'wood',[x+a,0,c+7],[x+a,48,c-6],1.6);for(let h=5;h<46;h+=6)kbx(M,'woodL',x,c+7-h*13/48,8,1.2,h,h+1.2)}}};
// the older hand-made things belong to the library too
const KTOLD={stall:['Market stall','Market & work'],cart:['Cart','Market & work'],bench:['Workbench','Market & work'],spit:['Cooking spit','Light'],cauldron:['Cauldron','Light'],lamp:['Street lantern','Light'],well:['Roofed well','Stone & old'],clocktower:['Clock tower','Stone & old'],totem:['Skull totem','Stone & old'],board:['Notice board','Market & work'],
  sign:['Signpost','Market & work'],crate:['Crate','Stores'],barrel:['Barrel','Stores'],keg:['Keg','Stores'],bucket:['Bucket','Stores'],basket:['Basket','Stores'],sacks:['Sacks','Stores'],hay:['Hay bale','Stores'],wood:['Wood pile','Stores'],log:['Log','Stores'],block:['Chopping block','Market & work'],
  pot0:['Flower pot','Stores'],scare:['Scarecrow','Market & work'],barricade:['Barricade','Water & camp'],tollgate:['Toll gate','Water & camp'],fence:['Rail fence','Runs']};
for(const k in KTPROP){const o=KTPROP[k];if(P3KIND[k])throw new Error('library name taken: '+k);P3KIND[k]=o.f;if(o.run)P3RUN.add(k)}

// a library thing for a place's legend. as:'shrine' gives it that thing's part in the game (what a click says and does), whatever it looks like.
// solid unless it lies flat; its flat-camera picture is taken from the same model
function ktProp(k,o){o=o||{};const K=KTPROP[k]||{},q=Object.assign({},o),fall=S.pile;return{prop:Object.assign({kind:o.as||k,m3k:k,big:o.big,dx:o.dx,dy:o.dy,solid:K.flat?0:1,m3o:{v:o.v||0,rot:o.rot||0,dye:o.dye||null},img:()=>ktPic('p',k,q)||fall},o.solid!=null?{solid:o.solid}:{},o.lamp?{lamp:o.lamp,lh:o.lh,r:o.r}:{})}}
// ---- pictures of models: for the flat camera and for the library page. One per look, kept; however many stand about
const KTPICS=new Map();
function ktPlace(t,k,o){o=o||{};if(!b3Init())return null;if(t==='h'){const r=o.r||KTHOUSE[k],w=r.w*TW,d=r.dep*TH*B3.k,f={cx:0,dx:o.ddx!=null?o.ddx:r.w%2?0:-12,x0:-w/2+3,x1:w/2-3,z1:-3,z0:-d+4,flip:0,r};return b3Place(b3Mesh(['kit',r.w,f.z0,f.dx,0,ktKey(r)].join('|'),B3KIND.kit,f),0,0,o.rot,b3Dyes(r.dye))}
  if(t==='b'){const[w,dep,ddx]=KTGREAT[k].sz,f={cx:0,dx:ddx,x0:-w*TW/2+3,x1:w*TW/2-3,z1:-3,z0:-dep*TH*B3.k+4,flip:0};return b3Place(b3Mesh([k,w,f.z0,f.dx,0,''].join('|'),B3KIND[k],f),0,0,o.rot,b3Dyes(o.dye))}
  const f={x:0,z:0,s:o.s||1,v:o.v||0,run:o.run||(P3RUN.has(k)?'h':'')};const I=b3Place(b3Mesh('p|'+k+'|'+f.s+'|'+f.run+'|'+f.v,P3KIND[k],f),0,0,o.rot,b3Dyes(o.dye));if(I&&KTPROP[k])I.bare=1;return I}
function ktPic(t,k,o){const key=t+k+JSON.stringify(o||0);let c=KTPICS.get(key);if(c!==undefined)return c;const I=ktPlace(t,k,o);if(!I)return null;const p=b3Shot(I,0,2,1);c=p?p.c:null;KTPICS.set(key,c);return c}
// the great buildings made by hand stay as they are: [width, depth, door offset]
const KTGREAT={hall:{n:'The King\'s Hall',sz:[7,4,0]},long:{n:'The Sleeping Turn',sz:[6,3,-12]},smelter:{n:'Pip\'s Workshop',sz:[4,3,-12]},windmill:{n:'The Windmill',sz:[3,3,0]},mhouse:{n:'The Miller\'s House',sz:[7,4,0]},tentg:{n:'Fennel\'s Tent',sz:[3,3,0]}};

// ---------- trees: 2D, as they are. A kind is a shape and a palette; its few individuals are shared by a whole forest ----------
const kramp=(...c)=>SKD.ramp(c,9);
const KTLEAF={spring:{leaf:kramp('#1c300e','#34541c','#5a8430','#86b04a','#b4d470','#e2f0a4'),ol:'#121e0a'},maple:{leaf:kramp('#2a0806','#5c140e','#96281a','#cc4a26','#ee7c3c','#fcb872'),ol:'#1e0504'},gold:{leaf:kramp('#2e1e04','#5e400c','#966c18','#cc9c2c','#ecc850','#fcec9c'),ol:'#1e1404'},
  willow:{leaf:kramp('#16260e','#2e4620','#4e6e34','#7a9a4e','#a4bf70','#d0dea0'),ol:'#0e180a'},birch:{leaf:kramp('#223010','#42581e','#6e8a34','#9cb450','#c8d67a','#eef2b4'),ol:'#1a220c'},frost:{leaf:kramp('#2a3648','#4a5e78','#7890aa','#a8bed0','#d0e0ea','#f6fcff'),ol:'#1c2432'},
  ash:{leaf:kramp('#1c1a1c','#343034','#524c50','#746e70','#989290','#beb8b2'),ol:'#121012'},cypress:{leaf:kramp('#08160e','#12291a','#1e402a','#305c3c','#4a7a52','#70a074'),ol:'#050e08'},blood:{leaf:kramp('#1a0408','#3a0a14','#621426','#8c243a','#b84458','#e07e88'),ol:'#100205'}};
const KBARK={birch:SKD.ramp(['#3a3834','#7a766e','#b4b0a4','#dcd8cc','#f4f2ea'],8),pale:SKD.ramp(['#16141a','#2c2a30','#46444a','#625e62','#827c7c'],8)};
const KTTREE={
  oak:{n:'Oak',f:i=>domeTree(i+11,56+i%3*6,52+i%2*6,'leaf',{pal:{leaf:TPAL.leaf.leaf,ol:'#121a0c'},round:.84,fl:.72,cb:.6,tw:7})},
  spring:{n:'Spring tree',f:i=>domeTree(i+21,46+i%3*4,44+i%2*5,'leaf',{pal:KTLEAF.spring,round:.86,fl:.74,cb:.62})},
  apple:{n:'Apple tree',f:i=>domeTree(i+31,44+i%2*4,42+i%3*2,'leaf',{pal:KTLEAF.spring,round:.84,fl:.74,cb:.6,fruit:3,fruitRamp:FRUIT.apple})},
  pear:{n:'Pear tree',f:i=>domeTree(i+35,40+i%2*4,46+i%3*2,'leaf',{pal:{leaf:TV.leaf[2][1].leaf,ol:'#08120a'},round:.86,cb:.62,fruit:3,fruitRamp:FRUIT.pear,tiers:[[.3,1,.27],[.56,2,.25],[.42,2,.23]]})},
  maple:{n:'Red maple',f:i=>domeTree(i+41,50+i%3*4,48+i%2*5,'leaf',{pal:KTLEAF.maple,round:.84,fl:.72,cb:.62})},
  golden:{n:'Golden elm',f:i=>domeTree(i+51,46+i%3*3,54+i%2*5,'leaf',{pal:KTLEAF.gold,round:.86,cb:.66,tiers:[[.3,1,.26],[.52,2,.24],[.6,3,.21],[.4,1,.2]]})},
  birch:{n:'Birch',f:i=>domeTree(i+61,32+i%3*3,56+i%2*6,'leaf',{pal:KTLEAF.birch,bark:KBARK.birch,round:.9,cb:.6,tw:4,limbs:2,hollowK:.55,tiers:[[.24,1,.28],[.42,2,.27],[.36,2,.25]]})},
  willow:{n:'Willow',f:i=>ktWillow(i+71,58+i%3*5,54+i%2*5)},
  poplar:{n:'Cypress',f:i=>ktCypress(i+81,18+i%2*3,64+i%3*6)},
  blossom:{n:'Blossom',f:i=>blossomTree(i+3,50+i%3*5,46+i%2*5)},
  plum:{n:'Violet blossom',f:i=>domeTree(i+91,48+i%2*5,44+i%3*3,'blossom',{pal:TV.blossom[4][1]})},
  bloodwood:{n:'Bloodwood',f:i=>domeTree(i+95,46+i%3*4,50+i%2*4,'shade',{pal:KTLEAF.blood,bark:KBARK.pale,round:.82,fl:.75,amp:.14,cb:.6})},
  shade:{n:'Night tree',f:i=>shadeTree(i+7,50+i%3*4,48+i%2*5)},
  ashen:{n:'Still tree',f:i=>domeTree(i+99,48+i%2*5,46+i%3*3,'shade',{pal:KTLEAF.ash,bark:KBARK.pale,round:.82,cb:.6})},
  frost:{n:'Frost tree',f:i=>domeTree(i+105,44+i%3*4,44+i%2*4,'leaf',{pal:KTLEAF.frost,bark:KBARK.pale,round:.84,cb:.6})},
  pine:{n:'Pine',f:i=>snowPine(i+13,36+i%3*4,60+i%2*8,{snow:0})},
  snowpine:{n:'Snow pine',f:i=>snowPine(i+17,36+i%3*4,58+i%2*8,{})},
  dead:{n:'Burnt tree',f:i=>gnarlTree(i+5,40+i%3*5,50+i%2*6,{limbs:3+i%2})},
  sapling:{n:'Sapling',f:i=>domeTree(i+111,24+i%3*3,28+i%2*3,'leaf',{pal:KTLEAF.spring,round:.86,cb:.62,tw:3,limbs:1,hollowK:.45,tiers:[[.3,1,.3],[.5,2,.27]]})}};
// a willow: a low crown, and long strands falling from it all round, each its own piece for the wind to move
function ktWillow(seed,w,h,pal,bark){pal=pal||KTLEAF.willow;const R=rng(seed*613+w),W=w+4,H=h+2,cx=W/2,cb=Math.round(h*.6),trunk=trunkField(W,H,cx,cb,7,(R()-.5)*4,3,w,R,{hollowK:.9}),parts=[];
  const dome=(x,y,rx,ry,b,wt)=>{const F=sdField(W,H);sdLump(F,{cx:x,cy:y,rx,ry,fl:.8,nb:4,amp:.1,seed:seed*7+Math.round(x),base:b,hgt:ry*1.2,mat:0});for(let k=0;k<4;k++){const a=-Math.PI*(.1+.8*R()),bx=x+Math.cos(a)*rx*.6,by=y+Math.sin(a)*ry*.5,br=rx*.34;sdPut(F,bx-br-1,by-br-1,bx+br+2,by+br+2,sdBump(bx,by,br,br*.75,2.4,.5),-1,'add')}parts.push({F,w:wt,ph:x*.2,gph:-x*.09})};
  const fall=(n,span,y0,y1,b,wt)=>{for(let i=0;i<n;i++){const t=(i+.5)/n-.5,F=sdField(W,H);for(let k=0;k<3;k++){const x=cx+t*w*span+(k-1)*2.6+(R()-.5)*1.4,top=y0+Math.abs(t)*h*.2+R()*3,bot=Math.min(H-5,y1-Math.abs(t)*4+(R()-.5)*9),sw=t*5;sdTube(F,q=>[Math.max(3,Math.min(W-3,x+sw*Math.sin(q*1.6))),top+(bot-top)*q],q=>2.5-1.3*q+.5*Math.sin(q*9+k),b+k*.7,0)}parts.push({F,w:wt,ph:t*7+R(),gph:-t*4})}};
  fall(7,.9,h*.24,h*.8,3,.9);dome(cx-w*.2,h*.25,w*.24,h*.17,7,.3);dome(cx+w*.2,h*.24,w*.24,h*.17,7,.3);dome(cx+(R()-.5)*4,h*.19,w*.26,h*.17,9,.25);fall(6,.82,h*.3,h*.74,11,1);
  const sh=tshade('leaf',seed);sh.ramps[0]=pal.leaf;sh.part.outline=pal.ol;if(bark)sh.ramps[1]=bark;return depthRig(W,H,trunk,parts,sh,{tc:Math.round(cx),hw:3,tt:cb})}
// a cypress: one tall flame of leaf, built of overlapping lumps from the foot up
function ktCypress(seed,w,h,pal){pal=pal||KTLEAF.cypress;const R=rng(seed*421+h),W=w+4,H=h+2,cx=W/2,base=H-2,trunk=sdField(W,H),parts=[];sdTube(trunk,t=>[cx,base-9*t],t=>2.6-.4*t,1,1);
  const n=7;for(let i=0;i<n;i++){const t=i/(n-1),y=base-9-(h-20)*t,rx=(w/2-1)*Math.sin(Math.PI*(.32+.62*t))*(.95+R()*.1)*(1-t*.25),ry=h/n*.95,F=sdField(W,H);sdLump(F,{cx:cx+(R()-.5)*1.4,cy:Math.max(ry*1.15+1,y),rx:Math.max(2.4,rx),ry,fl:1,nb:3,amp:.07,seed:seed*5+i,base:5+(n-i)*.8,hgt:ry,mat:0});
    for(let k=0;k<3;k++){const bx=cx+(R()-.5)*rx*1.2,by=y+(R()-.5)*ry,br=rx*.42;sdPut(F,bx-br-1,by-br*1.5-1,bx+br+2,by+br*1.5+2,sdBump(bx,by,br,br*1.4,2,.5),-1,'add')}parts.push({F,w:.15+t*.6,ph:t*2,gph:-t})}
  const sh=tshade('leaf',seed);sh.ramps[0]=pal.leaf;sh.part.outline=pal.ol;return depthRig(W,H,trunk,parts,sh,{tc:Math.round(cx),hw:2,tt:base-8})}
// a kind, or a mix of kinds, for a map glyph:  't':ktTree('oak','oak','birch')
// each kind has four individuals, painted once, whichever mixtures it turns up in
const KTMIX=new Map(),KTONE=new Map();function ktOne(k,j){const q=k+j%4;let c=KTONE.get(q);if(!c)KTONE.set(q,c=KTTREE[k].f(j%4));return c}
function ktTree(...ks){const key=ks.join('+');let g=KTMIX.get(key);if(!g){g=i=>ktOne(ks[i%ks.length],i/ks.length|0);KTMIX.set(key,g)}return{m:2,tree:g}}

// ================= THE LIBRARY, part 3: everything that grows. All of it 2D =================
// A plant is a few strokes from one box (mounds, blades, fronds, stalks, heads) lit by the same relief as the trees.
//   one plant in a place's legend:   'f':ktPlant('fern'),  'R':ktPlant('rose',{v:1}),  a mix: 'g':ktPlant(['grass','daisy'])
//   a whole patch, by rule:          grow:[['meadow',x,y,w,h]]   (see KTGROW below, and rule R9 in 89c_decor.js)
// v picks a colour. Each colour has three individuals, painted the first time one is seen and shared by all.

const KGL={fresh:kramp('#1a300e','#30541c','#4e7e2c','#78a844','#a6cc66','#d8ec9c'),deep:kramp('#0a1a10','#16321e','#265032','#3e7048','#62945f','#98be8a'),olive:kramp('#1c1e0a','#38391a','#5a5c2a','#80823e','#a8a858','#d0cc84'),
  sea:kramp('#0c2022','#1a3a3c','#2e5a58','#4c7e76','#78a698','#b0d2c0'),dry:kramp('#2e220e','#54401c','#80642e','#ac8c46','#d0b468','#f0dc9c'),rust:kramp('#260e06','#4e200e','#7e3a18','#ae5c26','#d4883e','#f2bc70'),
  frost:kramp('#2a3a4c','#48627a','#7492a8','#a2bece','#ccdfe8','#f6fcff'),still:kramp('#1e1c20','#38363a','#585458','#7c7878','#a29c98','#cac4bc'),night:kramp('#0c0a1a','#1c1a36','#302e58','#4a4a80','#6c70aa','#a0a6d8'),red:kramp('#1e060c','#42101a','#6c1c28','#983438','#c25a52','#e8968a')};
const KGF={red:['#4a0810','#9a1a20','#d83a30','#f47a5c'],pink:['#6a2440','#b85078','#ec8cac','#ffd0dc'],white:['#8a8a98','#c4c6d0','#eef0f2','#ffffff'],yellow:['#7a5010','#c08a18','#f0c838','#fff2a0'],orange:['#6e2a08','#b8501a','#ee8428','#ffc878'],
  violet:['#2e1a58','#5a3a94','#8c66c8','#c8a8f0'],blue:['#142a60','#2c509c','#5284d0','#a4c8f4'],magenta:['#4e0a3a','#94206c','#d0489c','#f49ccc'],cream:['#8a7038','#c4a862','#ead698','#fffae0'],black:['#0a0814','#1e1a34','#3a3460','#6e68a0'],
  glow:['#0c4a5a','#1e94a4','#5ce4e4','#e4ffff'],ember:['#6a1408','#c43c10','#f88828','#ffe48a'],grey:['#4a484c','#7c787a','#aaa4a0','#d8d2ca'],lime:['#2e4a0c','#5e8a1c','#9cc83c','#dcf48c'],brown:['#2a1608','#543014','#845428','#b88850']};
const KGFR={};for(const k in KGF)KGFR[k]=SKD.ramp(KGF[k],6);
const KGSTEM=kramp('#16240e','#2a4018','#446028','#64843a','#8aa854','#b8cc80'),KGWOOD=SKD.ramp(['#1a120c','#382618','#5a3e26','#7a5634','#9a7448'],8),KGROCK=SKD.ramp(['#26282c','#484a50','#6c6e74','#92948f','#b8b8ac'],8),KGSNOW=SKD.ramp(['#7a8aa8','#aebcd2','#dce6f0','#ffffff'],6);

// ---------- the strokes ----------
// a sheet to paint on: cx its middle, by the ground. c: {leaf,a (flower),b (its eye),stem,ol}. The picture is trimmed, and stays even about cx
function kgS(seed,w,h,c,f){const R=rng(seed*7331+w*13+h),W=w+6,H=h+4,F=sdField(W,H),k={F,R,W,H,w,h,cx:W/2,by:H-2,seed};f(k);
  const L=c.leaf||KGL.fresh,h1=SKD.h1,o={ramps:{0:L,1:c.stem||KGSTEM,2:KGFR[c.a]||KGFR.white,3:KGFR[c.b]||KGFR.yellow,4:THOL,5:c.e||KGSNOW,6:c.leaf2||L},cavity:4,lip:7,shadow:9,occK:34,bounce:2,outline:c.ol||SKD.darken(L[0],.72),
    tex:q=>{if(q.mat===0||q.mat===6){const r=h1(q.x*7+seed,q.y*13);if(r<.1)q.v-=.12;else if(r>.9)q.v+=.12;q.v+=.07}else if(q.mat===2||q.mat===3)q.v=q.v*.8+.3;else if(q.mat===1)q.v*=.9+.2*h1(q.x+seed,q.y>>1)}};
  const px=sdShade(F,o).px;let half=1,top=H,bot=0;for(let i=0;i<F.N;i++)if(px[i]){const x=i%W,y=(i/W)|0;half=Math.max(half,Math.ceil(Math.abs(x+.5-W/2)+.5));top=Math.min(top,y);bot=Math.max(bot,y)}
  half=Math.min(half,W>>1);if(bot<top)return null;return sdCanvas(px,W,H,Math.round(W/2)-half,top,half*2,bot-top+1)}
const kgDisc=(k,x,y,rx,ry,h,m)=>sdPut(k.F,x-rx-1,y-ry-1,x+rx+2,y+ry+2,(px,py)=>{const u=(px-x)/rx,v=(py-y)/ry,d=u*u+v*v;return d>1?null:[h+Math.min(rx,ry)*Math.sqrt(1-d),u*.8,v*.8]},m);
// a rounded heap of leaves with smaller clumps on it
function kgMound(k,x,y,rx,ry,h,m,n){const{F,R}=k;sdLump(F,{cx:x,cy:y,rx,ry,fl:.8,nb:3+(R()*3|0),amp:.09,seed:(k.seed*3+x*7+y)|0,base:h,hgt:Math.min(rx,ry)*1.2,mat:m||0});
  for(let i=0;i<(n==null?4:n);i++){const a=-Math.PI*(.05+.9*R()),d=.25+R()*.55,bx=x+Math.cos(a)*rx*d,by=y+Math.sin(a)*ry*d+ry*.1,br=Math.max(1.6,rx*(.26+R()*.16));sdPut(F,bx-br-1,by-br-1,bx+br+2,by+br+2,sdBump(bx,by,br,br*.8,2+R()*1.4,.55),-1,'add')}}
// a blade or a leaf: from the foot, leaning a, bending over by `droop`; wide in the middle if it is a leaf
function kgBlade(k,x,y,a,len,wd,droop,h,m,leaf){const s=Math.sin(a),c=Math.cos(a);sdTube(k.F,t=>[x+s*len*t+(droop?s*len*.25*t*t:0),y-c*len*t+droop*t*t*t*len],leaf?t=>Math.max(.9,wd*Math.pow(Math.sin(Math.PI*(.1+.88*t)),.8)):t=>Math.max(.9,wd*(1-.75*t)),h,m||0,null,.02)}
function kgTuft(k,n,len,spread,wd,droop,o){o=o||{};const{R}=k;for(let i=0;i<n;i++){const t=n===1?0:i/(n-1)*2-1,a=t*spread+(R()-.5)*.22;kgBlade(k,(o.x!=null?o.x:k.cx)+t*(o.foot||2)+(R()-.5),k.by-(1-Math.abs(t))*.5,a,len*(1-.22*Math.abs(t))*(.8+R()*.35),wd,droop*(.6+R()*.8)*(.4+Math.abs(t)),2+((i*5)%n)*(6/n)+(1-Math.abs(t))*2,o.m,o.leaf)}}
// a fern's frond: a bending spine with leaflets down both sides
function kgFrond(k,x,y,a,len,lf,droop,h,m){const s=Math.sin(a),c=Math.cos(a),P=t=>[x+s*len*t*(1+.2*t),y-c*len*t+droop*len*t*t*t];sdTube(k.F,P,t=>1.3-.4*t,h+1,m===6?6:0,null,.03);
  const n=Math.max(4,len/2.7|0);for(let i=1;i<=n;i++){const t=i/(n+.4),[px,py]=P(t),[qx,qy]=P(Math.min(1,t+.05)),dx=qx-px,dy=qy-py,l=Math.hypot(dx,dy)||1,ll=lf*Math.sin(Math.PI*(.2+.76*t));for(const e of[-1,1]){const vx=-dy/l*e*.85+dx/l*.55,vy=dx/l*e*.85+dy/l*.55;sdTube(k.F,u=>[px+vx*ll*u,py+vy*ll*u+u*u*.8],u=>1.5-.7*u,h-.6,m||0,null,.06)}}}
// a crown of fronds with air between them: the outer ones low and behind, the middle ones up and in front
function kgFronds(k,n,len,lf,x,y){const o=[];for(let j=0;j<n;j++)o.push(j%2?n-1-(j>>1):j>>1);o.forEach((q,j)=>{const t=n===1?0:q/(n-1)*2-1;kgFrond(k,(x==null?k.cx:x)+t*1.5,y==null?k.by-1:y,t*1.12+(k.R()-.5)*.12,len*(1-.12*Math.abs(t))*(.92+k.R()*.14),lf,.2*Math.abs(t)+.04,1+j*4.6)})}
// a stalk; returns where its head sits
function kgStalk(k,x,y,h,lean,wd,ht,m){const tip=[x+lean,y-h];sdTube(k.F,t=>[x+lean*t*t,y-h*t],()=>wd||1.1,ht==null?4:ht,m==null?1:m,null,.02);return tip}
// flower heads: a daisy's face, a cup, a spike of small blooms, a ball
const kgFace=(k,x,y,r,h,eye)=>{kgDisc(k,x,y,r,r*.85,h,2);kgDisc(k,x,y,eye||Math.max(.8,r*.38),eye||Math.max(.8,r*.36),h+3,3)};
const kgCup=(k,x,y,r,h)=>{kgDisc(k,x,y,r,r*1.35,h,2);sdPut(k.F,x-r-1,y-r*2,x+r+1,y-r*.6,(px,py)=>{const i=(py|0)*k.W+(px|0);return k.F.MT[i]===2&&Math.abs(px-x)>r*.2&&Math.abs(px-x)<r*.62&&py<y-r*.85?[-1e8,0,0]:null},-1,'cut')};
function kgSpike(k,x,y,h,r,ht,lean){for(let i=0,n=Math.max(3,h/1.7|0);i<n;i++){const t=i/n,q=r*(1-.72*t)+.5;for(const e of[-1,1])kgDisc(k,x+e*q*.62+(lean||0)*t,y-h*t+(e>0?.8:0),q*.75,Math.max(.9,q*.62),ht+(e>0?1:0)+t,2)}}
const kgBall=(k,x,y,r,h)=>{kgDisc(k,x,y,r,r*.92,h,2);for(let i=0;i<r*3;i++){const a=k.R()*6.28,d=k.R()*r*.8;sdPut(k.F,x+Math.cos(a)*d-1.4,y+Math.sin(a)*d-1.4,x+Math.cos(a)*d+1.6,y+Math.sin(a)*d+1.6,sdBump(x+Math.cos(a)*d,y+Math.sin(a)*d,1.2,1.2,1.8,.7),-1,'add')}};
// blooms or berries sown over the leaves, more of them where the light falls
function kgSow(k,n,r,eye,low){const{F,R,W,H}=k,at=[];let guard=0;while(at.length<n&&guard++<n*30){const x=2+R()*(W-4),y=1+R()*(H-3),i=(y|0)*W+(x|0);if(F.MT[i]!==0)continue;if(!low&&R()<(y/H-.35)*1.1)continue;if(at.some(p=>Math.hypot(p[0]-x,p[1]-y)<r*2+.6))continue;at.push([x,y])}
  for(const[x,y]of at){const h=F.HT[(y|0)*W+(x|0)];kgDisc(k,x,y,r,r*.9,h+1.5,2);if(eye)kgDisc(k,x+.2,y+.1,eye,eye,h+4,3)}}
// a bush: a back row of mounds, a front row, its foot on the ground
function kgBush(k,o){o=o||{};const{R,cx,by,w,h}=k,a=o.rows||[[.44,2,.27,.4],[.62,3,.24,.72]];for(let q=0;q<a.length;q++){const[sp,n,r,dn]=a[q];for(let i=0;i<n;i++){const t=n===1?0:i/(n-1)-.5,rx=w*r*(.9+R()*.22),ry=Math.min(rx*.92,h*.42);let y=by-h+h*dn+(R()-.5)*2+Math.abs(t)*h*.1;y=Math.max(by-h+ry*1.1,Math.min(by-ry*.72,y));kgMound(k,cx+t*w*sp*1.12+(R()-.5)*1.6,y,rx,ry,3+q*5+(R()-.5),o.m,o.n)}}}
const kgBare=(k,x,y,a,len,wd,d,m)=>{const{R}=k,ex=x+Math.sin(a)*len,ey=y-Math.cos(a)*len;sdTube(k.F,t=>[x+(ex-x)*t+Math.sin(t*3)*.6,y+(ey-y)*t],t=>Math.max(.9,wd*(1-.4*t)),4+d,m==null?1:m,null,.03);if(d>0)for(const e of[-1,1])kgBare(k,ex,ey,a+e*(.3+R()*.4),len*(.62+R()*.2),wd*.65,d-1,m)};
// a mushroom: stem and cap; spots if asked
function kgCap(k,x,y,h,r,o){o=o||{};const tl=o.lean||0;sdTube(k.F,t=>[x+tl*t*t,y-h*t],t=>Math.max(1.2,r*.55*(1-.25*t)),3,3,null,.03);const cy=y-h,ry=o.tall||r*.72;sdPut(k.F,x+tl-r-1,cy-ry-1,x+tl+r+2,cy+r*.4+1,(px,py)=>{const u=(px-x-tl)/r,v=(py-cy)/(py>cy?r*.32:ry),d=u*u+v*v;return d>1?null:[6+(o.h||0)+r*.8*Math.sqrt(1-d),u*.85,v*.8]},2);
  for(let i=0;i<(o.spots||0);i++){const a=-Math.PI*(.12+.76*k.R()),d=.3+.45*k.R();kgDisc(k,x+tl+Math.cos(a)*r*d,cy+Math.sin(a)*ry*d,Math.max(.8,r*.17),Math.max(.7,r*.15),9+(o.h||0)+r,5)}}

// ---------- what grows. g: its shelf; solid: it bars the way; w: grows on water; flat: lies on the ground; c: its colours ----------
const KTPLANT={
  // ---- bushes
  bush:{n:'Round bush',g:'Bushes',solid:1,c:[{},{leaf:KGL.deep},{leaf:KGL.olive},{leaf:KGL.rust},{leaf:KGL.red}],f:(s,c,i)=>kgS(s,26+i*2,19+i,c,k=>kgBush(k))},
  shrub:{n:'Tall shrub',g:'Bushes',solid:1,c:[{leaf:KGL.deep},{},{leaf:KGL.sea}],f:(s,c,i)=>kgS(s,24+i*3,31+i*2,c,k=>kgBush(k,{rows:[[.3,2,.27,.24],[.44,2,.3,.5],[.56,3,.25,.78]]}))},
  berry:{n:'Berry bush',g:'Bushes',solid:1,c:[{a:'red',leaf:KGL.deep},{a:'blue'},{a:'black',leaf:KGL.olive},{a:'white',leaf:KGL.sea}],f:(s,c,i)=>kgS(s,25+i*2,19+i,c,k=>{kgBush(k);kgSow(k,13,1.05,0,1)})},
  rose:{n:'Rose bush',g:'Bushes',solid:1,c:[{a:'red',b:'red',leaf:KGL.deep},{a:'pink',b:'magenta',leaf:KGL.deep},{a:'white',b:'cream',leaf:KGL.deep},{a:'yellow',b:'orange',leaf:KGL.deep}],f:(s,c,i)=>kgS(s,26+i*2,22+i,c,k=>{kgBush(k);kgSow(k,9,2,.9)})},
  hydrangea:{n:'Hydrangea',g:'Bushes',solid:1,c:[{a:'blue'},{a:'pink'},{a:'violet'},{a:'white'}],f:(s,c,i)=>kgS(s,29+i*2,21+i,c,k=>{kgBush(k);const{R,cx,by}=k;[[-.32,.5],[.3,.52],[0,.74],[-.14,.32],[.18,.3]].forEach(([x,y],j)=>kgBall(k,cx+x*k.w+(R()-.5)*2,by-y*k.h,3.3+R()*.8,13+j))})},
  azalea:{n:'Azalea',g:'Bushes',solid:1,c:[{a:'magenta'},{a:'orange'},{a:'white'}],f:(s,c,i)=>kgS(s,28+i*2,18+i,c,k=>{kgBush(k);kgSow(k,26,1.35)})},
  lilac:{n:'Lilac',g:'Bushes',solid:1,c:[{a:'violet'},{a:'white'},{a:'pink'}],f:(s,c,i)=>kgS(s,28+i*2,32+i,c,k=>{kgBush(k,{rows:[[.32,2,.26,.26],[.48,2,.29,.5],[.58,3,.24,.8]]});const{R}=k;for(let j=0;j<7;j++)kgSpike(k,k.cx+(j/6-.5)*k.w*.72+(R()-.5)*2,k.by-k.h*(.42+.34*Math.sin(j*2.1+k.seed)),6,2.1,17,0)})},
  gorse:{n:'Gorse',g:'Bushes',solid:1,c:[{a:'yellow',leaf:KGL.olive}],f:(s,c,i)=>kgS(s,27+i*2,20+i,c,k=>{kgBush(k);for(let j=0;j<16;j++)kgBlade(k,k.cx+(k.R()-.5)*k.w*.7,k.by-4-k.R()*k.h*.45,(k.R()-.5)*1.6,6,1.2,0,13);kgSow(k,20,1.1,0,1)})},
  holly:{n:'Holly',g:'Bushes',solid:1,c:[{a:'red',leaf:KGL.deep},{a:'red',leaf:KGL.frost}],f:(s,c,i)=>kgS(s,23+i*2,29+i*2,c,k=>{kgBush(k,{rows:[[.1,1,.3,.24],[.4,2,.3,.52],[.56,3,.25,.8]],n:7});kgSow(k,10,1.05,0,1)})},
  lavender:{n:'Lavender',g:'Bushes',solid:0,c:[{a:'violet',leaf:KGL.sea},{a:'blue',leaf:KGL.sea}],f:(s,c,i)=>kgS(s,27+i*2,20+i,c,k=>{kgMound(k,k.cx,k.by-3.6,8,4.4,2);for(let j=0;j<7;j++){const t=j/6*2-1,[x,y]=kgStalk(k,k.cx+t*5,k.by-4,9+(j%2)*3+k.R()*2-Math.abs(t)*2,t*7,.9,5,0);kgSpike(k,x,y+2,5,1,9+j%2*4,t)}})},
  juniper:{n:'Juniper',g:'Bushes',solid:1,c:[{leaf:KGL.sea},{leaf:KGL.deep},{leaf:KGL.dry}],f:(s,c,i)=>kgS(s,34+i*2,17+i*2,c,k=>{for(let q=0;q<3;q++)kgTuft(k,13-q*2,(17-q*3.5)+i,1.32-q*.12,2.3,.12,{foot:6-q})})},
  heather:{n:'Heather',g:'Bushes',solid:0,c:[{a:'magenta',leaf:KGL.olive},{a:'violet',leaf:KGL.deep},{a:'white',leaf:KGL.olive}],f:(s,c,i)=>kgS(s,26+i*3,11+i,c,k=>{kgBush(k,{rows:[[.6,3,.22,.6]]});for(let j=0;j<13;j++){const t=j/12*2-1;kgSpike(k,k.cx+t*k.w*.4,k.by-3-(1-t*t)*4-k.R()*2,4,1.1,12+j%3,t*.6)}})},
  bramble:{n:'Bramble',g:'Bushes',solid:1,c:[{a:'black',leaf:KGL.deep,stem:SKD.ramp(['#1e0c10','#44202a','#74384a','#a05c68'],8)},{a:'red',leaf:KGL.olive}],f:(s,c,i)=>kgS(s,34+i*2,20+i*2,c,k=>{kgMound(k,k.cx-5,k.by-5,8,6,2);kgMound(k,k.cx+6,k.by-5,8,6,3);for(let j=0;j<6;j++){const e=j%2?1:-1,x0=k.cx-e*(3+j),r=9+j*1.5,hh=11+j*1.3;sdTube(k.F,t=>[x0+e*r*1.5*t,k.by-2-hh*Math.sin(Math.PI*Math.min(.96,t*.92))],()=>1.3,9+j,1,null,.02);for(let q=1;q<5;q++){const t=q/5,x=x0+e*r*1.5*t,y=k.by-2-hh*Math.sin(Math.PI*t*.92);kgBlade(k,x,y,(q%2?1:-1)*1.1,3.6,2.2,.1,12+j,0,1)}}kgSow(k,8,1.15,0,1)})},
  drybush:{n:'Bare bush',g:'Bushes',solid:1,c:[{stem:KGWOOD,ol:'#120c08'},{stem:KBARK.pale,ol:'#121014'},{stem:TBARK.burnt,ol:'#140404'}],f:(s,c,i)=>kgS(s,30+i*2,22+i*2,c,k=>{for(let j=0;j<5;j++)kgBare(k,k.cx+(j-2)*1.2,k.by,(j-2)*.42+(k.R()-.5)*.2,7.5,2,2)})},
  snowbush:{n:'Snowy bush',g:'Bushes',solid:1,c:[{leaf:KGL.deep},{leaf:KGL.frost}],f:(s,c,i)=>kgS(s,27+i*2,19+i,c,k=>{kgBush(k);const{F,W,H}=k;for(let x=0;x<W;x++){for(let y=0;y<H;y++){const j=y*W+x;if(F.MT[j]>=0){const d=2+(SKD.h1(x,k.seed)*3|0)+(F.HT[j]>12?1:0);for(let q=0;q<d&&y+q<H;q++){const m=j+q*W;if(F.MT[m]<0)break;F.MT[m]=5;F.HT[m]+=2;F.NY[m]=-.7+q*.2}break}}}})},
  stillbush:{n:'Still bush',g:'Bushes',solid:1,c:[{leaf:KGL.still,a:'grey',b:'grey',ol:'#141216'}],f:(s,c,i)=>kgS(s,26+i*2,21+i,c,k=>{kgBush(k);kgSow(k,7,1.9,.8)})},
  topball:{n:'Clipped ball',g:'Bushes',solid:1,c:[{leaf:KGL.deep},{}],f:(s,c,i)=>kgS(s,20,30+i*3,c,k=>{sdTube(k.F,t=>[k.cx,k.by-(k.h-14)*t],()=>2.6,2,1);kgMound(k,k.cx,k.by-k.h+10,9,9.5,5,0,6)})},
  topcone:{n:'Clipped cone',g:'Bushes',solid:1,c:[{leaf:KGL.deep},{}],f:(s,c,i)=>kgS(s,19,33+i*3,c,k=>sdPut(k.F,0,0,k.W,k.by,(x,y)=>{const t=(y-(k.by-k.h))/k.h,r=1+8.5*t,u=(x-k.cx)/r;return t<0||Math.abs(u)>1?null:[4+r*Math.sqrt(1-u*u)+SKD.vn(x*.6,y*.6)*1.6,u*.85,-.2]},0))},
  topspiral:{n:'Clipped spiral',g:'Bushes',solid:1,c:[{leaf:KGL.deep},{}],f:(s,c,i)=>kgS(s,20,36+i*2,c,k=>{sdTube(k.F,t=>[k.cx,k.by-(k.h-6)*t],()=>2,1,1);for(let j=0;j<5;j++){const t=j/4,r=9-6*t,y=k.by-4-(k.h-9)*t;sdTube(k.F,u=>[k.cx-r+2*r*u,y-3.4*u+1.4],u=>(5.4-2.2*t)*(.55+.45*Math.sin(Math.PI*u)),6-j*.2,0,null,.02)}})},

  // ---- ferns and grass
  fern:{n:'Fern',g:'Ferns & grass',c:[{},{leaf:KGL.deep},{leaf:KGL.rust},{leaf:KGL.sea}],f:(s,c,i)=>kgS(s,32+i*2,18+i*2,c,k=>kgFronds(k,6,16+i,3.3))},
  bigfern:{n:'Great fern',g:'Ferns & grass',solid:1,c:[{leaf:KGL.deep},{},{leaf:KGL.rust}],f:(s,c,i)=>kgS(s,50+i*2,31+i*2,c,k=>kgFronds(k,7,27+i,4.8))},
  treefern:{n:'Tree fern',g:'Ferns & grass',solid:1,c:[{leaf:KGL.deep},{}],f:(s,c,i)=>kgS(s,52,48+i*4,c,k=>{const y0=k.by-k.h+15;sdTube(k.F,t=>[k.cx+Math.sin(t*2)*1.5,k.by-(k.by-y0)*t],t=>5-1.2*t+(Math.sin(t*50)>.2?.8:0),2,1);for(const[a,h]of[[-1.75,3],[1.75,4],[-1.3,8],[1.3,9],[-.85,13],[.85,14],[-.35,18],[.4,19]])kgFrond(k,k.cx+1.4,y0+1,a,22,4.4,.2+.14*Math.abs(a),h)})},
  grass:{n:'Grass tuft',g:'Ferns & grass',c:[{},{leaf:KGL.olive},{leaf:KGL.dry},{leaf:KGL.sea},{leaf:KGL.still}],f:(s,c,i)=>kgS(s,15+i*2,10+i,c,k=>kgTuft(k,8+i,9+i,.85,1.7,.14))},
  tallgrass:{n:'Tall grass',g:'Ferns & grass',c:[{},{leaf:KGL.dry},{leaf:KGL.olive}],f:(s,c,i)=>kgS(s,22+i*2,20+i*2,c,k=>kgTuft(k,14,19+i*2,.62,1.9,.2,{foot:5}))},
  wheat:{n:'Wheat',g:'Ferns & grass',c:[{leaf:KGL.dry,stem:KGL.dry,a:'cream'},{leaf:KGL.fresh,stem:KGL.fresh,a:'lime'}],f:(s,c,i)=>kgS(s,26,24+i,c,k=>{for(let j=0;j<7;j++){const t=j/6*2-1,[x,y]=kgStalk(k,k.cx+t*7.5,k.by,[13,17,12,18,14,16,12][(j+i)%7],t*3+1.5,1,3+j%3*3,1);kgSpike(k,x,y+2,5.5,.9,6+j%3*3,1.4)}kgTuft(k,7,8,.6,1.4,.2,{foot:7})})},
  pampas:{n:'Pampas grass',g:'Ferns & grass',solid:1,c:[{leaf:KGL.olive,a:'cream'},{leaf:KGL.sea,a:'pink'}],f:(s,c,i)=>kgS(s,42,40+i*3,c,k=>{kgTuft(k,15,19,1.2,1.7,.4,{foot:4});for(const[t,h]of[[-1,17],[1,20],[-.3,25],[.42,29]]){const[x,y]=kgStalk(k,k.cx+t*2,k.by-4,h+i,t*11,1,6,0);kgSpike(k,x-t,y+4,11,1.9,12-h*.2,t*4)}})},
  hosta:{n:'Broad leaves',g:'Ferns & grass',c:[{leaf:KGL.sea},{},{leaf:KGL.deep,a:'violet'}],f:(s,c,i)=>kgS(s,27+i*2,15+i,c,k=>{for(let q=0;q<2;q++)kgTuft(k,7-q*2,13-q*4+i,1.18-q*.2,5.4,.3,{foot:2,leaf:1});if(c.a)for(const e of[-3,2]){const[x,y]=kgStalk(k,k.cx+e,k.by-5,9,e*.6,1,12);kgSpike(k,x,y+3,4,1.2,14,0)}})},
  nettle:{n:'Nettles',g:'Ferns & grass',c:[{leaf:KGL.deep},{leaf:KGL.night}],f:(s,c,i)=>kgS(s,24+i*2,19+i,c,k=>{for(let j=0;j<3;j++){const x=k.cx+(j-1)*7,h=[13,17,12][(j+i)%3],l=(j-1)*1.5;kgStalk(k,x,k.by,h,l,1.2,3+j*3);for(let q=0;q<3;q++)for(const e of[-1,1])kgBlade(k,x+l*q/3,k.by-3-q*h/3.4,e*(1.35-q*.12),4.6-q*.8,2.6,.3,4+j*3+q,0,1);kgBlade(k,x+l,k.by-h+1,0,3,2,0,8+j*3,0,1)}})},
  thistle:{n:'Thistle',g:'Ferns & grass',c:[{leaf:KGL.sea,a:'magenta'},{leaf:KGL.dry,a:'cream'}],f:(s,c,i)=>kgS(s,20,23+i*2,c,k=>{kgTuft(k,7,8,1.25,2.2,.1,{leaf:1});for(const[t,h]of[[-1,12],[1,14],[0,18+i]]){const[x,y]=kgStalk(k,k.cx,k.by-2,h,t*5,1.2,5,0);kgDisc(k,x,y,2.1,2,8,0);for(let j=-2;j<3;j++)kgBlade(k,x+j*.7,y-1,j*.32,4,1.1,0,10,2)}})},
  clover:{n:'Clover patch',g:'Ferns & grass',flat:1,c:[{a:'white'},{a:'pink'}],f:(s,c,i)=>kgS(s,24+i*2,11+i,c,k=>{for(let j=0;j<26;j++){const a=k.R()*6.28,d=Math.sqrt(k.R()),x=k.cx+Math.cos(a)*d*k.w*.42,y=k.by-k.h*.45+Math.sin(a)*d*k.h*.38;for(const[u,v]of[[-1.1,.3],[1.1,.3],[0,-.9]])kgDisc(k,x+u,y+v,1.15,1,2+k.R()*2,0)}kgSow(k,4,1.2,0,1)})},
  moss:{n:'Moss',g:'Ferns & grass',flat:1,c:[{},{leaf:KGL.deep},{leaf:KGL.rust}],f:(s,c,i)=>kgS(s,24+i*3,10+i,c,k=>{for(let j=0;j<8;j++){const a=j/8*6.28,x=k.cx+Math.cos(a)*k.w*.24*(.5+k.R()*.5),y=k.by-k.h*.45+Math.sin(a)*k.h*.2;kgMound(k,x,y,k.w*.2,k.h*.27,1+k.R(),0,3)}})},

  // ---- flowers
  daisy:{n:'Daisies',g:'Flowers',c:[{a:'white'},{a:'yellow',b:'brown'},{a:'pink'},{a:'grey',b:'grey',leaf:KGL.still,stem:KGL.still}],f:(s,c,i)=>kgS(s,16+i*2,12+i,c,k=>{kgTuft(k,6,6,1,1.5,.15);for(let j=0;j<4+i;j++){const t=j/(3+i)*2-1,[x,y]=kgStalk(k,k.cx+t*2,k.by-1,5+k.R()*4,t*5,.9,4);kgFace(k,x,y,2.1,7+j%3)}})},
  poppy:{n:'Poppies',g:'Flowers',c:[{a:'red',b:'black'},{a:'orange',b:'brown'},{a:'white',b:'violet'}],f:(s,c,i)=>kgS(s,18+i*2,16+i,c,k=>{kgTuft(k,7,7,1,1.6,.2);for(let j=0;j<4;j++){const t=j/3*2-1,[x,y]=kgStalk(k,k.cx+t*2,k.by-1,8+k.R()*4,t*5.5,.9,4);kgFace(k,x,y,2.8,7+j%3,.9)}})},
  tulip:{n:'Tulips',g:'Flowers',c:[{a:'red'},{a:'yellow'},{a:'pink'},{a:'violet'},{a:'white'}],f:(s,c,i)=>kgS(s,18+i*2,16+i,c,k=>{kgTuft(k,7,9,.62,2.6,.1,{foot:5,leaf:1});for(let j=0;j<4+i%2;j++){const t=j/(3+i%2)*2-1,[x,y]=kgStalk(k,k.cx+t*5,k.by-1,10+k.R()*3,t*1.4,1,6);kgCup(k,x,y,1.9,9+j%2)}})},
  bluebell:{n:'Bluebells',g:'Flowers',c:[{a:'blue'},{a:'white'},{a:'violet'}],f:(s,c,i)=>kgS(s,18+i*2,14+i,c,k=>{kgTuft(k,8,8,.9,1.6,.25);for(let j=0;j<4;j++){const e=j%2?1:-1,x0=k.cx+(j-1.5)*2.4,h=10+k.R()*2;sdTube(k.F,t=>[x0+e*4*t*t,k.by-1-h*Math.sin(Math.min(1.9,t*1.9))],()=>.9,5,1,null,.03);for(let q=0;q<3;q++){const t=.6+q*.18;kgDisc(k,x0+e*4*t*t+e*.3,k.by-h*Math.sin(t*1.9)+1.4,1.2,1.5,8+q,2)}}})},
  sunflower:{n:'Sunflowers',g:'Flowers',c:[{a:'yellow',b:'brown'},{a:'orange',b:'black'}],f:(s,c,i)=>kgS(s,24,32+i*3,c,k=>{for(const[t,h]of[[-1,19],[1,22],[0,27+i*2]]){const x0=k.cx+t*4,[x,y]=kgStalk(k,x0,k.by,h,t*2.5,1.5,4+(t?0:3));for(let q=0;q<3;q++)kgBlade(k,x0+t*q*.5,k.by-4-q*h/4,(q%2?1:-1)*1.2,6,3.2,.25,6+(t?0:3),0,1);for(let a=0;a<10;a++)kgDisc(k,x+Math.cos(a*.628)*3.4,y+Math.sin(a*.628)*3.1,1.4,1.4,9+(t?0:3),2);kgDisc(k,x,y,2.6,2.4,12+(t?0:3),3)}})},
  foxglove:{n:'Foxgloves',g:'Flowers',c:[{a:'magenta'},{a:'cream'},{a:'violet'}],f:(s,c,i)=>kgS(s,26,30+i*2,c,k=>{kgTuft(k,7,8,1.2,3,.2,{leaf:1});for(const[t,h]of[[-1,7],[1,10],[0,14]]){const[x,y]=kgStalk(k,k.cx+t*3.5,k.by-2,h,t*4.4,1.2,5);kgSpike(k,x,y+3,11+i,2,8+(t?0:3),t)}})},
  lupin:{n:'Lupins',g:'Flowers',c:[{a:'violet'},{a:'pink'},{a:'yellow'},{a:'blue'}],f:(s,c,i)=>kgS(s,28,23+i*2,c,k=>{kgTuft(k,9,7,1.3,2.4,.15,{leaf:1,foot:5});for(let j=0;j<4;j++){const t=j/3*2-1,[x,y]=kgStalk(k,k.cx+t*7.5,k.by-2,[7,11,8,12][(j+i)%4],t*2,1,7);kgSpike(k,x,y+3,9,1.7,9+j%2*3,t)}})},
  iris:{n:'Irises',g:'Flowers',c:[{a:'violet'},{a:'yellow',b:'orange'},{a:'white'}],f:(s,c,i)=>kgS(s,19,21+i,c,k=>{kgTuft(k,9,16,.5,2.2,.06,{foot:4});for(const[t,h]of[[-1,13],[1,15],[0,17]]){const[x,y]=kgStalk(k,k.cx+t*3,k.by,h,t*2,1,6);for(const e of[-1,0,1])kgBlade(k,x,y+.5,e*1.9,4,2.4,.1,9,2,1);kgBlade(k,x,y+1,0,5,2.6,0,10,2,1);kgDisc(k,x,y+.8,.9,.9,14,3)}})},
  marigold:{n:'Marigolds',g:'Flowers',c:[{a:'orange',b:'yellow'},{a:'yellow',b:'orange'}],f:(s,c,i)=>kgS(s,20+i*2,12+i,c,k=>{kgBush(k,{rows:[[.58,3,.22,.66]]});kgSow(k,7,2.1,.9)})},
  snowdrop:{n:'Snowdrops',g:'Flowers',c:[{a:'white',b:'lime',leaf:KGL.sea}],f:(s,c,i)=>kgS(s,15+i*2,11+i,c,k=>{kgTuft(k,7,8,.7,1.4,.1);for(let j=0;j<4;j++){const e=j%2?1:-1,x0=k.cx+(j-1.5)*2.6;sdTube(k.F,t=>[x0+e*2.4*t*t,k.by-1-8*Math.sin(Math.min(2,t*2))],()=>.9,5,1,null,.04);kgDisc(k,x0+e*2.5,k.by-6.4,1.3,1.8,8,2)}})},
  allium:{n:'Globe flowers',g:'Flowers',c:[{a:'violet'},{a:'white'},{a:'blue'}],f:(s,c,i)=>kgS(s,22,24+i*2,c,k=>{kgTuft(k,7,8,1.1,2,.3,{leaf:1});for(const[t,h]of[[-1,13],[1,16],[0,20+i]]){const[x,y]=kgStalk(k,k.cx+t*2,k.by-1,h,t*5,1.1,5);kgBall(k,x,y,3.4,8)}})},
  lily:{n:'Lilies',g:'Flowers',c:[{a:'white'},{a:'orange',b:'brown'},{a:'pink'}],f:(s,c,i)=>kgS(s,28,22+i*2,c,k=>{for(const[t,h]of[[-1,10],[1,13],[0,18]]){const x0=k.cx+t*4,[x,y]=kgStalk(k,x0,k.by,h,t*4.4,1.2,5+(t?0:3));for(let q=1;q<3;q++)for(const e of[-1,1])kgBlade(k,x0+t*q*.6,k.by-q*3.2,e*.85,4.4,1.7,.15,6,0,1);for(const a of[-1.45,-.75,0,.75,1.45])kgBlade(k,x,y+2,a,4.4,1.8,.05,9+(t?0:3),2,1);kgDisc(k,x,y+1,.9,.9,16,3)}})},
  dandelion:{n:'Dandelion clocks',g:'Flowers',c:[{a:'white',b:'brown'},{a:'yellow',b:'yellow'}],f:(s,c,i)=>kgS(s,18+i*2,14+i,c,k=>{kgTuft(k,8,7,1.3,2,.1,{leaf:1});for(let j=0;j<3+i%2;j++){const t=(j-1)*1.1,[x,y]=kgStalk(k,k.cx+t,k.by-1,7+j*1.8,t*4.4,.9,5);kgBall(k,x,y,2.5,7+j);kgDisc(k,x,y,.8,.8,13+j,3)}})},
  wild:{n:'Wild flowers',g:'Flowers',c:[{a:'red',b:'yellow',e:KGFR.blue},{a:'violet',b:'white',e:KGFR.yellow},{a:'pink',b:'white',e:KGFR.violet}],f:(s,c,i)=>kgS(s,24+i*2,15+i,c,k=>{kgTuft(k,13,9,.95,1.5,.2,{foot:7});for(let j=0;j<9;j++){const t=j/8*2-1,[x,y]=kgStalk(k,k.cx+t*7,k.by-1,6+k.R()*6,t*2.6,.9,5);kgDisc(k,x,y,1.8,1.5,8+j%3,[2,3,5][j%3]);if(j%3!==1)kgDisc(k,x,y,.7,.7,13,3)}})},

  // ---- the garden
  cabbage:{n:'Cabbage',g:'Garden',c:[{leaf:KGL.sea,leaf2:KGL.fresh},{leaf:SKD.ramp(['#1e0c28','#44204e','#74407a','#a870a4','#d8a8cc'],9),leaf2:KGL.night}],f:(s,c,i)=>kgS(s,17+i,12,c,k=>{for(const a of[-1.35,1.35,-.8,.8])kgBlade(k,k.cx,k.by-1,a,9,6.4,.15,2,0,1);kgDisc(k,k.cx,k.by-5,5,4.4,6,6);for(const e of[-1,1])kgBlade(k,k.cx+e*1.5,k.by-1,e*.35,8,3.6,0,8,6,1)})},
  lettuce:{n:'Lettuce',g:'Garden',c:[{},{leaf:KGL.red}],f:(s,c,i)=>kgS(s,15+i,9,c,k=>{for(let q=0;q<2;q++)kgTuft(k,7-q*2,8-q*2,1.2-q*.3,4.2,.08,{leaf:1,foot:1})})},
  pumpkin:{n:'Pumpkins',g:'Garden',solid:1,c:[{a:'orange',leaf:KGL.deep},{a:'cream',leaf:KGL.deep},{a:'lime',leaf:KGL.deep}],f:(s,c,i)=>kgS(s,30,15+i,c,k=>{kgTuft(k,7,10,1.35,5,.25,{leaf:1,foot:8});const P=(x,y,r)=>{for(const e of[-.62,.62,-.32,.32,0])kgDisc(k,x+e*r,y,r*.5,r*.78,7-Math.abs(e)*2,2);sdTube(k.F,t=>[x+t*1.4,y-r*.7-t*2.4],()=>1.6,14,1,null,.1)};P(k.cx-5+i,k.by-5,6.4);P(k.cx+7,k.by-3.6,4.4)})},
  corn:{n:'Corn',g:'Garden',solid:1,c:[{a:'yellow',b:'cream'},{leaf:KGL.dry,stem:KGL.dry,a:'orange',b:'cream'}],f:(s,c,i)=>kgS(s,32,37+i*2,c,k=>{for(let j=0;j<3;j++){const x=k.cx+(j-1)*9.5,h=27+((j+i)%3)*3;kgStalk(k,x,k.by,h,0,1.8,3+j);for(let q=0;q<4;q++)kgBlade(k,x,k.by-3-q*h/5,(q%2?1:-1)*.62,8.5-q*.6,2.5,.62,4+j+q,0,1);kgDisc(k,x+(j%2?-2:2),k.by-h*.52,1.6,3.6,12+j,2);for(const e of[-.45,0,.45])kgBlade(k,x,k.by-h+1,e,5,1.1,0,7,3)}})},
  tomato:{n:'Tomatoes',g:'Garden',solid:1,c:[{a:'red'},{a:'yellow'}],f:(s,c,i)=>kgS(s,20,28+i,Object.assign({stem:KGWOOD},c),k=>{for(const e of[-6,6])sdTube(k.F,t=>[k.cx+e*(1-t*.35),k.by-26*t],()=>1.5,1,1);for(const[x,y,r]of[[-2,-19,6],[3,-14,6.5],[-3,-8,7],[3,-5,6]])kgMound(k,k.cx+x,k.by+y,r,r*.75,4-y*.05,0,5);kgSow(k,9,1.5,0,1)})},
  carrot:{n:'Carrot tops',g:'Garden',c:[{a:'orange'},{a:'violet'}],f:(s,c,i)=>kgS(s,18,12+i,c,k=>{for(const e of[-5,0,5]){kgDisc(k,k.cx+e,k.by-.6,1.5,1.4,8,2);for(const a of[-.7,0,.7])kgFrond(k,k.cx+e,k.by-1.5,a+(k.R()-.5)*.3,8,2,.2,4)}})},
  beans:{n:'Bean poles',g:'Garden',solid:1,c:[{a:'red',stem:KGWOOD},{a:'white',stem:KGWOOD}],f:(s,c,i)=>kgS(s,24,38+i,c,k=>{for(const e of[-9,9,-2,3])sdTube(k.F,t=>[k.cx+e*(1-t*.92),k.by-37*t],()=>1.5,2,1,null,.02);for(let j=0;j<17;j++){const t=.05+j/19,e=[-9,9,-2,3][j%4]*(1-t*.92);kgMound(k,k.cx+e+(k.R()-.5)*2,k.by-36*t,3.6-1.2*t,3,5+j%3,0,2)}kgSow(k,8,1.1,0,1)})},
  herbs:{n:'Herbs',g:'Garden',c:[{leaf:KGL.sea,a:'violet'},{a:'white'},{leaf:KGL.olive,a:'yellow'}],f:(s,c,i)=>kgS(s,19+i*2,11+i,c,k=>{for(const e of[-5,1,5])kgTuft(k,6,9,.8,1.9,.05,{x:k.cx+e,foot:1.5,leaf:1});kgSow(k,5,.95,0)})},

  // ---- by the water
  reeds:{n:'Reeds',g:'Water',w:1,c:[{leaf:KGL.olive},{leaf:KGL.fresh},{leaf:KGL.dry}],f:(s,c,i)=>kgS(s,22+i*2,27+i*2,c,k=>kgTuft(k,15,26+i*2,.36,2,.12,{foot:7}))},
  cattail:{n:'Bulrushes',g:'Water',w:1,c:[{leaf:KGL.fresh,a:'brown'},{leaf:KGL.dry,a:'brown'}],f:(s,c,i)=>kgS(s,20,30+i*2,c,k=>{kgTuft(k,11,21,.42,1.9,.15,{foot:6});for(const[t,h]of[[-1,19],[1,22],[0,26+i]]){const[x,y]=kgStalk(k,k.cx+t*4,k.by,h,t*1.6,1,6);kgDisc(k,x,y+4,1.6,3.8,9,2)}})},
  papyrus:{n:'Papyrus',g:'Water',w:1,c:[{},{leaf:KGL.sea}],f:(s,c,i)=>kgS(s,30,34+i*2,c,k=>{for(let j=0;j<5;j++){const t=j/4*2-1,[x,y]=kgStalk(k,k.cx+t*4,k.by,24-Math.abs(t)*6+k.R()*3,t*6,1.3,3+j%3,0);for(let q=-4;q<5;q++)kgBlade(k,x,y,q*.36,7,1,.25,7+j%3)}})},
  waterflag:{n:'Water irises',g:'Water',w:1,c:[{a:'yellow',b:'orange'},{a:'blue'}],f:(s,c,i)=>kgS(s,20,24+i,c,k=>{kgTuft(k,11,20,.42,2.4,.05,{foot:5});for(const[t,h]of[[-1,14],[1,17],[0,20]]){const[x,y]=kgStalk(k,k.cx+t*3,k.by,h,t*2.4,1,7);for(const a of[-1.8,-.9,0,.9,1.8])kgBlade(k,x,y+1,a,3.8,2.2,.1,10,2,1);kgDisc(k,x,y+.6,.8,.8,15,3)}})},
  lilypad:{n:'Lily pads',g:'Water',w:1,flat:1,c:[{a:'white'},{a:'pink'},{a:'yellow'}],f:(s,c,i)=>kgS(s,30,15,c,k=>{const P=[[-8,-8,6],[6,-10,5],[8,-4,6],[-3,-3,5]];P.forEach(([x,y,r],j)=>{const n=1+k.R()*4;sdPut(k.F,k.cx+x-r-1,k.by+y-r,k.cx+x+r+1,k.by+y+r,(px,py)=>{const u=(px-k.cx-x)/r,v=(py-k.by-y)/(r*.55),d=u*u+v*v,a=Math.atan2(v,u);return d>1||Math.abs(a-n+3)<.28?null:[2+j*.4+(d>.72?.8:0),d>.72?-.3:0,-.35]},0)});const[x,y]=P[i%3];for(const a of[-1.4,-.7,0,.7,1.4])kgBlade(k,k.cx+x,k.by+y+1,a,4,2.2,0,6,2,1);kgDisc(k,k.cx+x,k.by+y-.6,1,.9,11,3)})},
  lotus:{n:'Lotus',g:'Water',w:1,c:[{a:'pink',leaf:KGL.sea},{a:'white',leaf:KGL.sea}],f:(s,c,i)=>kgS(s,28,19+i*2,c,k=>{for(const[x,h,r]of[[-9,5,6],[9,7,5.5],[1,3,6]]){kgStalk(k,k.cx+x*.6,k.by,h,x*.4,1.1,1);kgDisc(k,k.cx+x,k.by-h,r,r*.5,2,0)}for(const[t,h]of[[-1,11],[1,14+i*2]]){const[x,y]=kgStalk(k,k.cx+t*2,k.by-1,h,t*3,1.2,6);for(const a of[-1.35,1.35,-.75,.75,0])kgBlade(k,x,y+2,a,5.4,3,0,9+(1.4-Math.abs(a))*2,2,1)}})},

  // ---- climbing things
  trellis:{n:'Flower trellis',g:'Climbing',solid:1,c:[{a:'red',b:'red',stem:KGWOOD,leaf:KGL.deep},{a:'white',b:'yellow',stem:KGWOOD,leaf:KGL.deep},{a:'violet',b:'white',stem:KGWOOD},{a:'orange',b:'yellow',stem:KGWOOD}],f:(s,c,i)=>kgS(s,26,40,c,k=>{for(const e of[-11,-3.7,3.7,11])sdTube(k.F,t=>[k.cx+e,k.by-39*t],()=>1.7,1,1);for(const y of[8,18,28,38])sdTube(k.F,t=>[k.cx-12+24*t,k.by-y],()=>1.5,1.6,1);for(let j=0;j<24;j++){const t=j/23,x=Math.sin(j*2.4+k.seed)*10*(1-.25*t);kgMound(k,k.cx+x,k.by-3-33*t,3.6,3,4+j%3,0,2)}kgSow(k,12,1.8,.8,1)})},
  grapes:{n:'Grape vine',g:'Climbing',solid:1,c:[{a:'violet',stem:KGWOOD},{a:'lime',stem:KGWOOD}],f:(s,c,i)=>kgS(s,38,29,c,k=>{for(const e of[-16,16])sdTube(k.F,t=>[k.cx+e,k.by-28*t],()=>2.4,2,1);sdTube(k.F,t=>[k.cx-18+36*t,k.by-24],()=>1.5,2,1);sdTube(k.F,t=>[k.cx+Math.sin(t*5)*2,k.by-23*t],t=>3.4-1.4*t,3,1);for(let j=0;j<11;j++)kgMound(k,k.cx+(j/10-.5)*32,k.by-22+(j%3)*2.4,4.4,3.6,5+j%3,0,3);for(let j=0;j<5;j++){const x=k.cx+(j-2)*7+(k.R()-.5)*2,y=k.by-16;for(const[u,v]of[[-1.2,0],[1.2,0],[0,1.4],[-.7,2.6],[.8,2.8],[0,4.4]])kgDisc(k,x+u,y+v,1.3,1.3,12+v*.3,2)}})},
  hops:{n:'Hop pole',g:'Climbing',solid:1,c:[{a:'lime',stem:KGWOOD},{leaf:KGL.gold||KGL.dry,a:'yellow',stem:KGWOOD}],f:(s,c,i)=>kgS(s,18,50+i*2,c,k=>{sdTube(k.F,t=>[k.cx,k.by-k.h*t],()=>2.2,2,1);for(let j=0;j<17;j++){const t=j/17;kgMound(k,k.cx+Math.sin(j*1.35)*4,k.by-4-(k.h-9)*t,4.6-1.8*t,3.6,4+Math.cos(j*1.35)*2,0,3)}kgSow(k,13,1.25,0,1)})},
  ivypost:{n:'Ivy on a post',g:'Climbing',solid:1,c:[{leaf:KGL.deep,stem:KBARK.pale},{leaf:KGL.red,stem:KBARK.pale}],f:(s,c,i)=>kgS(s,20,34+i*2,c,k=>{sdTube(k.F,t=>[k.cx,k.by-k.h*t],()=>7,1,1);for(let j=0;j<20;j++){const t=Math.pow(j/20,1.15);kgBlade(k,k.cx+Math.sin(j*2.1+k.seed)*4.6,k.by-1-(k.h-7)*t,Math.sin(j*3)*1.4,4.6,3.4,.2,8+j%3,0,1)}kgMound(k,k.cx-5,k.by-3,5,3.6,8);kgMound(k,k.cx+5,k.by-3,4.6,3.2,8)})},

  // ---- the forest floor
  mosslog:{n:'Mossy log',g:'Forest floor',solid:1,c:[{stem:KGWOOD,a:'orange',b:'cream'},{stem:KBARK.pale,a:'red',b:'cream',leaf:KGL.deep}],f:(s,c,i)=>kgS(s,42+i*3,16,c,k=>{const y=k.by-5.5,x0=k.cx-k.w/2+4,x1=k.cx+k.w/2-3;sdTube(k.F,t=>[x0+(x1-x0)*t,y+Math.sin(t*5)*.5],()=>10,2,1);kgDisc(k,x1,y,3.4,5,4,3);kgDisc(k,x1+.2,y,2,3.2,8,4);kgBare(k,k.cx+4,y-3,.5,5,2.4,0);for(let j=0;j<6;j++)kgMound(k,x0+3+j*(x1-x0-9)/5,y-3.4+k.R()*1.6,4.4,2.6,6,0,3);for(const[u,h]of[[-9,2.4],[-6,4]])kgCap(k,k.cx+u,y-3,h,2.2,{h:6});kgTuft(k,5,6,.9,1.5,.1,{x:x0+2})})},
  stump:{n:'Mossy stump',g:'Forest floor',solid:1,c:[{stem:KGWOOD,a:'red',b:'cream'},{stem:KBARK.pale,leaf:KGL.deep,a:'brown',b:'cream'}],f:(s,c,i)=>kgS(s,28,18+i,c,k=>{sdTube(k.F,t=>[k.cx-1,k.by-1-11*t],t=>13+(t<.35?(.35-t)*20:0),1,1);kgDisc(k,k.cx-1,k.by-12.5,6.9,3,7,3);for(const q of[4.6,2.4])sdPut(k.F,k.cx-9,k.by-17,k.cx+8,k.by-8,(x,y)=>{const u=(x-k.cx+1)/q,v=(y-k.by+12.5)/(q*.43),d=Math.sqrt(u*u+v*v);return Math.abs(d-1)<.22?[-2.4,0,0]:null},-1,'add');kgMound(k,k.cx-7,k.by-3,4,2.6,8,0,3);if(i!==1)kgCap(k,k.cx+9,k.by-1,4,2.8,{h:5,spots:2});else kgTuft(k,5,7,.8,1.5,.1,{x:k.cx+8})})},
  mossrock:{n:'Mossy rock',g:'Forest floor',solid:1,c:[{stem:KGROCK,leaf:KGL.fresh},{stem:KGROCK,leaf:KGL.deep}],f:(s,c,i)=>kgS(s,26+i*2,17+i,c,k=>{sdLump(k.F,{cx:k.cx-2,cy:k.by-7,rx:10,ry:9,fl:.8,nb:5,amp:.07,seed:k.seed,base:2,hgt:9,mat:1});sdLump(k.F,{cx:k.cx+8,cy:k.by-4,rx:5.4,ry:5,fl:.8,nb:4,amp:.08,seed:k.seed+3,base:3,hgt:5,mat:1});for(const[x,y,r]of[[-6,-12,4.6],[1,-13,5],[8,-7,3.8],[-9,-3,4]])kgMound(k,k.cx+x,k.by+y,r,r*.5,9,0,3);kgTuft(k,5,6,.9,1.5,.1,{x:k.cx+3})})},
  ivy:{n:'Ground ivy',g:'Forest floor',flat:1,c:[{leaf:KGL.deep},{leaf:KGL.red}],f:(s,c,i)=>kgS(s,28+i*2,12+i,c,k=>{for(let j=0;j<24;j++){const a=k.R()*6.28,d=Math.sqrt(k.R());kgBlade(k,k.cx+Math.cos(a)*d*k.w*.42,k.by-k.h*.4+Math.sin(a)*d*k.h*.34,k.R()*6.28,3.8,2.9,0,2+k.R()*4,0,1)}})},
  toadstool:{n:'Toadstools',g:'Forest floor',c:[{a:'red',b:'cream'},{a:'brown',b:'cream',e:KGFR.brown},{a:'violet',b:'white'},{a:'yellow',b:'cream',e:KGFR.orange},{a:'blue',b:'white'}],f:(s,c,i)=>kgS(s,20,14+i*2,c,k=>{kgCap(k,k.cx-1,k.by,7+i*1.5,5,{spots:5,h:3});kgCap(k,k.cx+6,k.by,4,3.2,{spots:3,h:5});if(i)kgCap(k,k.cx-7,k.by,3,2.4,{spots:2,h:5});kgTuft(k,4,4,1.1,1.3,.1)})},
  chanterelle:{n:'Golden trumpets',g:'Forest floor',c:[{a:'yellow',b:'orange'},{a:'black',b:'violet'}],f:(s,c,i)=>kgS(s,19,10+i,c,k=>{for(let j=0;j<4;j++){const x=k.cx+(j-1.5)*4,h=5+k.R()*3;sdTube(k.F,t=>[x,k.by-h*t],t=>1.4+3.6*t*t,3+j,2,null,.04);kgDisc(k,x,k.by-h,2.7,1.1,8+j,3)}})},
  puffball:{n:'Puffballs',g:'Forest floor',c:[{a:'cream'},{a:'pink'}],f:(s,c,i)=>kgS(s,18,9+i,c,k=>{kgBall(k,k.cx-2,k.by-4,4.6,4);kgBall(k,k.cx+5,k.by-2.6,3,6);if(i)kgBall(k,k.cx-7,k.by-2,2,6);kgTuft(k,4,5,1,1.3,.1,{x:k.cx+1})})},
  giantcap:{n:'Giant toadstool',g:'Forest floor',solid:1,c:[{a:'red',b:'cream'},{a:'blue',b:'white',e:KGFR.glow},{a:'violet',b:'cream'},{a:'orange',b:'cream'}],f:(s,c,i)=>kgS(s,40+i*2,44+i*4,c,k=>{kgCap(k,k.cx-1,k.by,25+i*3,17+i,{spots:9,h:3,lean:i-1});kgCap(k,k.cx+12,k.by,9,6,{spots:4,h:6});kgTuft(k,6,6,1,1.6,.1,{x:k.cx-7})})},
  fairyring:{n:'Fairy ring',g:'Forest floor',flat:1,c:[{a:'cream',b:'cream'},{a:'red',b:'cream'},{a:'glow',b:'white'}],f:(s,c,i)=>kgS(s,46,27,c,k=>{for(let j=0;j<13;j++){const a=j/13*6.28+i;const x=k.cx+Math.cos(a)*20,y=k.by-10+Math.sin(a)*8.6;kgCap(k,x,y,2.6+k.R()*1.4,2.2,{h:(y-k.by)*.4+8});if(j%3===0)kgTuft(k,1,0,0,0,0)}})},
  roots:{n:'Old roots',g:'Forest floor',solid:1,c:[{stem:KGWOOD},{stem:KBARK.pale,leaf:KGL.deep}],f:(s,c,i)=>kgS(s,42,17+i*2,c,k=>{for(const[x0,l,hh,h]of[[-19,24,13,2],[-6,24,15,5],[-13,15,7,9],[5,14,8,10]])sdTube(k.F,t=>[k.cx+x0+l*t,k.by-1-(hh+i)*Math.sin(Math.PI*t)],t=>3.6-1.6*Math.abs(t-.4),h,1,null,.012);for(let j=0;j<4;j++)kgMound(k,k.cx-15+j*10,k.by-1.8,3.4,2,12,0,3)})},

  // ---- strange growth: for the Still places, the Knots and deep woods
  glowcaps:{n:'Glowcaps',g:'Strange',glow:1,c:[{a:'glow',b:'white'},{a:'violet',b:'white'},{a:'lime',b:'cream'}],f:(s,c,i)=>kgS(s,20,15+i*2,c,k=>{for(const[x,h,r]of[[-6,4,2.6],[6,6,3],[-1,9+i,3.8],[2,3,2]])kgCap(k,k.cx+x,k.by,h,r,{tall:r*1.05,h:3})})},
  glowfern:{n:'Glow fern',g:'Strange',glow:1,c:[{leaf:SKD.ramp(['#06242c','#0e4a54','#1e8488','#4cc8bc','#a4f4dc','#ecfff4'],9)},{leaf:SKD.ramp(['#1a0a30','#3c1c66','#6e3ca4','#a874dc','#dcb4ff','#faecff'],9)}],f:(s,c,i)=>kgS(s,30+i*2,18+i*2,c,k=>kgFronds(k,6,16+i,3))},
  moonflower:{n:'Moonflower',g:'Strange',glow:1,c:[{a:'white',b:'glow',leaf:KGL.night,stem:KGL.night},{a:'blue',b:'glow',leaf:KGL.night,stem:KGL.night}],f:(s,c,i)=>kgS(s,24,24+i*2,c,k=>{kgTuft(k,7,10,1.2,4,.2,{leaf:1});for(const[t,h]of[[-1,11],[1,14],[0,18+i]]){const[x,y]=kgStalk(k,k.cx+t*2,k.by-2,h,t*5,1.2,6);for(let a=0;a<5;a++)kgDisc(k,x+Math.sin(a*1.257)*2.4,y-Math.cos(a*1.257)*2.2,1.8,1.7,10,2);kgDisc(k,x,y,1.3,1.2,15,3)}})},
  stoppedclock:{n:'Stopped dandelion',g:'Strange',c:[{leaf:KGL.still,stem:KGL.still,a:'white',b:'grey',ol:'#1a181c'}],f:(s,c,i)=>kgS(s,42,32,c,k=>{kgTuft(k,8,8,1.25,2.2,.1,{leaf:1,x:k.cx-7});const[x,y]=kgStalk(k,k.cx-7,k.by-1,15,-1,1.1,5);kgBall(k,x,y,3.4,7);kgDisc(k,x,y,1,1,13,3);[[7,-1],[10,-7],[14,1],[17,-5],[21,-11],[24,-2],[13,-12],[27,-8]].slice(0,6+i).forEach(([u,v])=>{for(const e of[-1.3,0,1.3])kgDisc(k,x+u+e,y+v-(e?0:.9),.8,.8,6,2);sdTube(k.F,t=>[x+u-t*.8,y+v+1+t*2.4],()=>.8,5,1,null,.2)})})},
  thornvine:{n:'Thorn vine',g:'Strange',solid:1,c:[{stem:SKD.ramp(['#12080e','#301824','#54303e','#7c4c58','#a87880'],8),leaf:KGL.red,a:'red'},{stem:KGL.night,leaf:KGL.night,a:'violet'}],f:(s,c,i)=>kgS(s,40,27+i*2,c,k=>{for(let j=0;j<5;j++){const e=j%2?1:-1,x0=k.cx-e*(12-j*2),r=15+j,hh=11+j*3.4,P=t=>[x0+e*r*1.55*t+Math.sin(t*6)*1.5,k.by-1-hh*Math.sin(Math.PI*Math.min(1,t*1.05))*(1+.2*Math.sin(t*7))];sdTube(k.F,P,t=>3.8-1.8*t,3+j*1.6,1,null,.01);for(let q=1;q<8;q++){const[x,y]=P(q/8);kgBlade(k,x,y,(q%2?1:-1)*.9+e*.3,4.4,1.7,0,6+j*1.6,1)}}kgSow(k,3,1.6,0,1)})},
  pitcher:{n:'Pitcher plant',g:'Strange',c:[{a:'lime',b:'red'},{a:'magenta',b:'black',leaf:KGL.deep}],f:(s,c,i)=>kgS(s,24,21+i*2,c,k=>{kgTuft(k,7,9,1.3,2.8,.15,{leaf:1});for(const[t,h]of[[-1,10],[1,12],[0,16+i]]){const x=k.cx+t*5.4;sdTube(k.F,u=>[x+t*u*2,k.by-1-h*u],u=>1.6+3.6*Math.pow(u,1.5),6+(t?0:2),2,null,.03);kgDisc(k,x+t*2,k.by-1-h,2.6,1.2,11+(t?0:2),3);kgDisc(k,x+t*2+1,k.by-3.4-h,2.4,1.3,9+(t?0:2),2)}})},
  emberbush:{n:'Ember bush',g:'Strange',solid:1,glow:1,c:[{stem:TBARK.burnt,a:'ember',ol:'#140404'}],f:(s,c,i)=>kgS(s,30,23+i*2,c,k=>{for(let j=0;j<5;j++)kgBare(k,k.cx+(j-2)*1.2,k.by,(j-2)*.42+(k.R()-.5)*.2,8,2.2,2);const{F,R,W}=k;let n=0,g=0;while(n<15&&g++<900){const x=2+R()*(W-4),y=2+R()*(k.h*.7),i2=(y|0)*W+(x|0);if(F.MT[i2]===1){kgDisc(k,x,y,1.1,1.1,F.HT[i2]+2,2);n++}}})},
  crystalbloom:{n:'Crystal bloom',g:'Strange',glow:1,c:[{a:'glow',b:'white',leaf:KGL.frost,stem:KGL.frost},{a:'violet',b:'white',leaf:KGL.night,stem:KGL.night}],f:(s,c,i)=>kgS(s,24,22+i*2,c,k=>{for(const a of[-1.1,1.1,-.55,.55])kgBlade(k,k.cx,k.by,a,9,3,0,3,0,1);const[x,y]=kgStalk(k,k.cx,k.by-1,9+i,0,1.4,5);for(const a of[-1.25,1.25,-.65,.65,0])kgBlade(k,x,y+3,a,9.4,3.2,0,8+(1.3-Math.abs(a))*3,2,1);kgDisc(k,x,y+1.6,1.4,1.4,17,3)})}};

// ---------- pictures, and how they are put in a place ----------
const KGPICS=new Map(),KG_N=3;
function kgPic(k,i,v){const P=KTPLANT[k];v=(v||0)%P.c.length;i=((i||0)%KG_N+KG_N)%KG_N;const key=k+'|'+i+'|'+v;let c=KGPICS.get(key);if(c===undefined){c=P.f(i*37+v*5+k.length*11+3,P.c[v],i);KGPICS.set(key,c)}return c}
// how much a plant gives in the wind: tall soft things most, clipped and flat things not at all
const kgSway=k=>{const P=KTPLANT[k];return P.flat||/^top|rock|stump|mosslog|roots|ivypost|trellis|grapes|toadstool|puffball|giantcap|chanterelle|pumpkin|cabbage|stillbush|stoppedclock|crystal|glowcaps/.test(k)?0:P.g==='Bushes'?.8:P.g==='Garden'?.9:1.3};
for(const k in KTPLANT){SWAMP['g_'+k]=kgSway(k);const P=KTPLANT[k],c=P.flat;if(typeof DFOOT!=='undefined')DFOOT['g_'+k]=c?[16,6,2]:P.solid?[18,6,18]:[9,3,10]}
// the light a glowing plant gives, by its colour (the lamp keys of 41_light.js)
const kgLamp=(k,v)=>k==='emberbush'?'e':k==='moonflower'?'n':v===1?'v':v===2?'g':'m';
// a plant (or a mix of plants) for a place's legend. o: v colour (or a list to vary), solid, lamp
function ktPlant(k,o){o=o||{};const L=Array.isArray(k)?k:[k],P=KTPLANT[L[0]],solid=o.solid!=null?o.solid:P.solid&&!P.w?1:0,at=(x,y)=>{const h=hash(x*7+11,y*13+3),kk=L[(h*L.length*7|0)%L.length],vs=o.v==null?[0]:[].concat(o.v);return kgPic(kk,(h*997)|0,vs[(h*131|0)%vs.length])};
  const e={prop:Object.assign({img:()=>kgPic(L[0],0,0),kind:'g_'+L[0],solid,flat:P.flat?1:0,pick:at},P.glow&&o.lamp!==0?{lamp:o.lamp||kgLamp(L[0],[].concat(o.v||0)[0]),lh:8,r:3}:{})};if(P.w)e.m=3;return e}

// ---------- growth: a patch of ground given over to plants, by rule R9 (89c_decor.js). Each entry: what grows, and how often ----------
const KTGROW={
  meadow:{n:'Meadow',mix:[['grass',5],['wild',2,0,1,2],['daisy',2,0,2],['tallgrass',1],['poppy',1],['clover',1]]},
  hayfield:{n:'Dry field',mix:[['grass',4,2],['tallgrass',3,1],['thistle',1],['poppy',1],['wheat',1]]},
  woodfloor:{n:'Woodland floor',mix:[['fern',4,0,1],['moss',2],['ivy',1],['toadstool',1,0,1],['bluebell',2],['grass',2]]},
  autumn:{n:'Autumn wood',mix:[['fern',3,2],['moss',2,2],['toadstool',2,1,3],['grass',3,1,2],['puffball',1],['ivy',1,1]]},
  marsh:{n:'Marsh edge',mix:[['tallgrass',4,2],['iris',2],['hosta',2],['fern',1,3],['moss',2,1],['grass',2,3]]},
  garden:{n:'Cottage garden',mix:[['foxglove',2,0,1],['lupin',2,0,1,3],['tulip',2,0,1,2],['marigold',2],['lavender',2],['daisy',1],['allium',1]]},
  kitchen:{n:'Kitchen garden',mix:[['cabbage',3],['lettuce',3,0,1],['carrot',3],['herbs',2,0,2],['marigold',1]]},
  moor:{n:'Moor',mix:[['heather',5,0,1],['grass',3,1],['thistle',1],['moss',1,1]]},
  graveyard:{n:'Graveyard',mix:[['grass',4,1],['snowdrop',2],['nettle',1],['ivy',2],['lily',1],['moss',1,1]]},
  night:{n:'Night wood',mix:[['glowfern',2,0,1],['glowcaps',2,0,1],['nettle',2,1],['moss',2,1],['moonflower',1]]},
  still:{n:'Still ground',mix:[['grass',5,4],['daisy',3,3],['stoppedclock',2]]}};
// where a patch's plants stand: drifts of one kind, thick in the middle and thinning out, as things seed themselves
function kgDrift(name,w,h,dense,seed){const G=KTGROW[name],R=rng(seed),bag=[];for(const[k,n,...v]of G.mix)for(let i=0;i<n;i++)bag.push([k,v.length?v:[0]]);const out=[],n=Math.max(1,Math.round(w*h/(TW*TH*3.2)*(dense||1)));
  for(let i=0;i<n;i++){const[k,v]=bag[(R()*bag.length)|0],cx=w*(.06+.88*R()),cy=h*(.08+.88*R()),m=KTPLANT[k].flat?1:2+(R()*4|0),vv=v[(R()*v.length)|0];for(let j=0;j<m;j++){const a=R()*6.28,d=j?(9+R()*13)*Math.sqrt(j):0,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*.6;if(x>2&&y>4&&x<w-2&&y<h)out.push({k,v:vv,i:(R()*KG_N)|0,x,y,c:i})}}return out}
// R9 growth: only where a place asks for it, on soft ground, never in a lane, a doorway or on another thing
function kgGrow(list,seed){let n=0;for(const[name,x,y,w,h,dense]of list||[])for(const p of kgDrift(name,w*TW,h*TH,dense,seed+x*31+y*17)){const q='g_'+p.k;if(dput(q,x*TW+p.x,y*TH+p.y,{rule:'R9 growth',grow:1,cluster:'g'+name+x+'_'+y+'_'+p.c,img:kgPic(p.k,p.i,p.v),z:KTPLANT[p.k].flat?y*TH+p.y-TH:undefined,extra:{sway:kgSway(p.k),ph:p.x*.3,glow:KTPLANT[p.k].glow?(p.v?'190,150,255':'130,235,235'):null}}))n++}return n}

// ---------- more trees ----------
// ktPlain: nobody hangs a swing, a bird box or a nest on this one (89c_decor.js, R8)
const ktPlain=c=>{c.plain=1;return c};
Object.assign(KTLEAF,{lime:{leaf:KGL.fresh,ol:'#101e08'},copper:{leaf:kramp('#1e0a0c','#401a1a','#6a2c28','#96483c','#c0745a','#e4ac8c'),ol:'#140608'},amber:{leaf:kramp('#301406','#66300c','#a65a16','#dc8c2a','#f6bc54','#ffe8a8'),ol:'#200c04'},cherry:{leaf:kramp('#7a6074','#ac90a2','#d4bcc8','#ecdce2','#faf2f4','#ffffff'),ol:'#4a3646'},
  wisteria:{leaf:kramp('#241a48','#463878','#7260ac','#a08cd4','#cabcf0','#f0e8ff'),ol:'#181030'},rosy:{leaf:kramp('#5a2238','#96465e','#cc7a92','#eca2b6','#fac8d4','#fff0f4'),ol:'#3a1420'},blue:{leaf:kramp('#0c1c26','#1c3846','#34586a','#567e90','#86aab8','#c4dce4'),ol:'#081218'},glow:{leaf:kramp('#0a1a2a','#12344a','#1c5a70','#2e8c98','#60c8c0','#c4fce8'),ol:'#060e18'},moss:{leaf:KGL.olive,ol:'#101206'}});
// flat pads of leaf on a bare, bending trunk: an umbrella tree, a crooked pine, a tree the wind has combed
function ktPads(seed,w,h,pal,pads,o){o=o||{};const R=rng(seed*389+w),W=w+4,H=h+2,cx=W/2+(o.foot||0),base=H-2,trunk=sdField(W,H),parts=[],tw=o.tw||5,top=[W/2+(o.lean||0),h*(o.fork||.42)],bend=o.bend||0,P=t=>[cx+(top[0]-cx)*t+Math.sin(t*Math.PI*1.4)*bend,base-(base-top[1])*t];
  sdTube(trunk,P,t=>tw*(1-.45*t)+(t<.14?(.14-t)*16:0),2,1);for(const e of[-1,1])sdTube(trunk,t=>[cx+e*(tw*.3+t*4),base-3+t*3],t=>2.6-1.4*t,1.5,1);
  for(const[px,py,r,at]of pads){const x=W/2+px*w,y=py*h,s=P(at==null?1:at);sdTube(trunk,t=>[s[0]+(x-s[0])*t,s[1]+(y+1-s[1])*t],t=>Math.max(1.3,tw*.55*(1-.6*t)),2.6,1);const F=sdField(W,H),rx=Math.min(r*w*(.94+R()*.12),x-1.5,W-1.5-x),ry=Math.max(3.4,rx*(o.flat||.36));sdLump(F,{cx:x,cy:Math.max(ry*1.2+1,y),rx,ry,fl:.7,nb:5,amp:.09,seed:(seed*5+x*3)|0,base:6+py*8,hgt:ry*1.4,mat:0});
    for(let k=0;k<rx*.7;k++){const bx=x+(R()-.5)*rx*1.5,by=Math.max(ry*1.2+1,y)-ry*(.1+.5*R()),br=2.2+R()*2;sdPut(F,bx-br-1,by-br-1,bx+br+2,by+br+2,sdBump(bx,by,br,br*.7,2.2,.6),-1,'add')}parts.push({F,w:.8,ph:x*.2,gph:-x*.09})}
  const sh=tshade('leaf',seed);sh.ramps[0]=pal.leaf;sh.part.outline=pal.ol;if(o.bark)sh.ramps[1]=o.bark;return depthRig(W,H,trunk,parts,sh,{tc:Math.round(cx),hw:Math.round(tw/2),tt:Math.round(top[1])})}
// a palm: a leaning ringed trunk and a burst of fronds, each its own piece for the wind
function ktPalm(seed,w,h,pal){const R=rng(seed*211+h),W=w+4,H=h+2,cx=W/2-7,base=H-2,tx=W/2,ty=h*.36,trunk=sdField(W,H),parts=[],k={F:trunk,R,W,H,seed};sdTube(trunk,t=>[cx+(tx-cx)*t*t,base-(base-ty)*t],t=>4.6-1.6*t+(t<.1?(.1-t)*22:0)+(Math.sin(t*64)>.3?.7:0),2,1);
  const A=[-1.9,1.9,-1.45,1.5,-.95,1.05,-.45,.5];A.forEach((a,i)=>{const F=sdField(W,H);kgFrond({F,R,W,H,seed},tx,ty,a+(R()-.5)*.15,w*.4,4.4,.3+Math.abs(a)*.12,4+i*3);parts.push({F,w:1,ph:a*2,gph:-a})});for(const e of[-2,1.5])kgDisc(k,tx+e,ty+2.6,2,2,9,3);
  const sh=tshade('leaf',seed);sh.ramps[0]=pal.leaf;sh.part.outline=pal.ol;sh.ramps[3]=KGFR.brown;return depthRig(W,H,trunk,parts,sh,{tc:Math.round(cx),hw:2,tt:Math.round(ty)})}
function ktBamboo(seed,w,h,pal){const R=rng(seed*97+w),W=w+20,H=h+4,base=H-2,trunk=sdField(W,H),parts=[];for(let i=0;i<5;i++){const o=[0,4,1,3,2][i],t=o/4*2-1,x=W/2+t*w*.26,hh=h*(.8+R()*.18)*(1-.1*Math.abs(t)),l=t*w*.16;sdTube(trunk,u=>[x+l*u*u,base-hh*u],u=>2.7-.9*u+(Math.sin(u*hh*.7)>.92?1:0),2+i*2.4,2);
    const F=sdField(W,H),k={F,R,W,H,seed};for(let q=0;q<5;q++){const u=.5+q*.12,px=x+l*u*u,py=base-hh*Math.min(1,u),e=(q+i)%2?1:-1;for(const a of[.95,1.55,2.1])kgBlade(k,px,py,e*(a+(R()-.5)*.2),7.5,2,.18,6+i*3+a,0,1)}for(const a of[-.7,0,.7])kgBlade(k,x+l,base-hh+3,a,7,2,.25,10+i*3,0,1);parts.push({F,w:1,ph:i*1.1,gph:-t})}
  const sh=tshade('leaf',seed);sh.ramps[0]=pal.leaf;sh.part.outline=pal.ol;sh.ramps[2]=KGL.olive;return depthRig(W,H,trunk,parts,sh,{tc:Math.round(W/2),hw:3,tt:Math.round(h*.5)})}
const KN=(...c)=>SKD.ramp(c,8);
Object.assign(KTTREE,{
  linden:{n:'Linden',f:i=>domeTree(i+121,48+i%3*4,60+i%2*5,'leaf',{pal:KTLEAF.lime,round:.9,cb:.68,tiers:[[.26,1,.27],[.5,2,.26],[.62,3,.22],[.44,2,.2]]})},
  oldoak:{n:'Old oak',f:i=>domeTree(i+131,72+i%3*5,58+i%2*5,'leaf',{pal:{leaf:TPAL.leaf.leaf,ol:'#121a0c'},round:.82,fl:.7,cb:.58,tw:11,knot:1,limbs:4,tiers:[[.5,3,.2],[.84,5,.17],[.66,4,.16]]})},
  twinoak:{n:'Twin oak',f:i=>domeTree(i+137,62+i%3*4,50+i%2*4,'leaf',{pal:KTLEAF.moss,round:.84,fl:.72,cb:.6,tw:8,twin:1,tiers:[[.62,3,.2],[.9,4,.18],[.7,3,.16]]})},
  copperbeech:{n:'Copper beech',f:i=>domeTree(i+141,54+i%3*4,54+i%2*5,'leaf',{pal:KTLEAF.copper,bark:KBARK.pale,round:.86,cb:.64})},
  aspen:{n:'Aspen',f:i=>domeTree(i+145,28+i%3*3,60+i%2*6,'leaf',{pal:KTLEAF.amber,bark:KBARK.birch,round:.92,cb:.62,tw:4,limbs:2,hollowK:.5,tiers:[[.2,1,.3],[.36,2,.28],[.32,2,.26]]})},
  rowan:{n:'Rowan',f:i=>domeTree(i+151,38+i%3*3,46+i%2*4,'leaf',{pal:{leaf:KGL.deep,ol:'#08120a'},round:.86,cb:.62,tw:4,fruit:8,fruitRamp:FRUIT.apple})},
  orange:{n:'Orange tree',f:i=>domeTree(i+155,36+i%3*2,38+i%2*3,'leaf',{pal:{leaf:KGL.deep,ol:'#08120a'},round:.96,cb:.66,tw:4,fruit:5,fruitRamp:KGFR.orange,tiers:[[.24,1,.3],[.48,2,.28],[.36,2,.24]]})},
  cherry:{n:'White cherry',f:i=>domeTree(i+161,50+i%3*5,44+i%2*4,'blossom',{pal:KTLEAF.cherry})},
  weepcherry:{n:'Weeping cherry',f:i=>ktPlain(ktWillow(i+165,54+i%3*5,50+i%2*5,KTLEAF.rosy,TBARK.blossom))},
  wisteria:{n:'Wisteria',f:i=>ktPlain(ktWillow(i+171,58+i%3*5,50+i%2*5,KTLEAF.wisteria,KBARK.pale))},
  goldwillow:{n:'Golden willow',f:i=>ktPlain(ktWillow(i+175,56+i%3*5,54+i%2*5,KTLEAF.gold))},
  goldcypress:{n:'Golden cypress',f:i=>ktCypress(i+181,18+i%2*3,56+i%3*6,KTLEAF.lime)},
  bluespruce:{n:'Blue spruce',f:i=>snowPine(i+183,38+i%3*4,58+i%2*7,{snow:0,needles:KN('#0c1a24','#1c3644','#305464','#4e7888','#7ea4b0','#bcd8de')})},
  fir:{n:'Tall fir',f:i=>snowPine(i+187,32+i%3*3,78+i%2*8,{snow:0,gap:8.6,needles:KN('#06120c','#10261a','#1c3e2a','#2e5a3c','#4c7c54','#7ca47c')})},
  larch:{n:'Golden larch',f:i=>snowPine(i+191,34+i%3*4,62+i%2*7,{snow:0,needles:KN('#2e1a06','#5c380e','#94621a','#c8922e','#ecc05a','#fce8a4')})},
  deadpine:{n:'Dead pine',f:i=>snowPine(i+195,28+i%3*3,58+i%2*7,{snow:0,gap:11,needles:KN('#1c1410','#382a20','#584434','#7c644c','#a08a6c','#c4b498')})},
  crookpine:{n:'Crooked pine',f:i=>ktPlain(ktPads(i+201,58+i%2*4,52+i%3*4,{leaf:KTLEAF.cypress.leaf,ol:KTLEAF.cypress.ol},[[-.26,.34,.21,.72],[.27,.44,.2,.6],[.06,.15,.24,1],[-.12,.58,.13,.5]],{bend:i%2?6:-6,lean:i%2?-3:4,fork:.3,tw:6}))},
  parasol:{n:'Parasol tree',f:i=>ktPlain(ktPads(i+205,68+i%2*6,48+i%3*4,KTLEAF.moss,[[-.25,.24,.22],[.25,.22,.23],[0,.15,.3],[.02,.27,.2]],{fork:.6,tw:5,lean:i-1,flat:.3}))},
  windswept:{n:'Windswept tree',f:i=>ktPlain(ktPads(i+211,60+i%2*5,42+i%3*3,{leaf:KGL.deep,ol:'#08120a'},[[.32,.3,.16],[.16,.42,.2,.8],[0,.27,.22],[.14,.17,.25]],{foot:-16,lean:2,bend:-4,fork:.46,tw:6}))},
  palm:{n:'Palm',f:i=>ktPlain(ktPalm(i+215,60+i%2*4,58+i%3*5,KTLEAF.lime))},
  bamboo:{n:'Bamboo',f:i=>ktPlain(ktBamboo(i+221,36+i%2*4,58+i%3*5,KTLEAF.lime))},
  bottle:{n:'Bottle tree',f:i=>domeTree(i+225,46+i%2*4,58+i%3*4,'leaf',{pal:KTLEAF.moss,bark:KBARK.pale,round:.7,fl:.7,cb:.4,tw:17,limbs:4,hollowK:.62,tiers:[[.5,3,.17],[.8,4,.15]]})},
  hazel:{n:'Hazel thicket',f:i=>domeTree(i+231,50+i%3*4,36+i%2*4,'leaf',{pal:KTLEAF.lime,round:.86,cb:.78,tw:6,twin:1,limbs:3,tiers:[[.5,3,.22],[.8,4,.19],[.7,4,.17]]})},
  mossoak:{n:'Moss-hung oak',f:i=>ktPlain(ktWillow(i+235,66+i%3*4,48+i%2*4,KTLEAF.moss,KBARK.pale))},
  lantern:{n:'Lantern tree',f:i=>domeTree(i+241,48+i%3*4,50+i%2*4,'shade',{pal:KTLEAF.glow,round:.84,cb:.6,fruit:7,fruitRamp:FRUIT.pod})},
  winter:{n:'Winter tree',f:i=>gnarlTree(i+45,56+i%3*4,54+i%2*6,{limbs:3+i%2,bark:TBARK.leaf,ol:'#120c08'})},
  bone:{n:'White dead tree',f:i=>gnarlTree(i+55,54+i%3*4,52+i%2*6,{limbs:3+(i+1)%2,hollow:i%2,bark:KBARK.birch,ol:'#2a2826'})},
  stopwood:{n:'Stopped tree',f:i=>domeTree(i+251,46+i%2*5,48+i%3*3,'shade',{pal:{leaf:KGL.still,ol:'#141216'},bark:KBARK.pale,round:.84,cb:.6,fruit:6,fruitRamp:KGFR.cream})}});

// ================= THE LIBRARY, part 4: old sacred things =================
// Shrines, bells, floor plates, garden walls and the dial-keepers' stonework. Made for Petalfall Grove, for use anywhere.
// More things for the library can be added like this, from any file that comes after 90i_kitprops.js.
function ktMore(o){for(const k in o){if(P3KIND[k]&&!o[k].over)throw new Error('library name taken: '+k);KTPROP[k]=o[k];P3KIND[k]=o[k].f;if(o[k].run)P3RUN.add(k)}}
Object.assign(B3MAT,{k_petal:4,k_rdoor:5,k_plate:5,k_face0:5,k_face1:5,k_sun:1,k_dialf:5,k_flag:5,k_bronze:1});
function ktTextures3(){const T=(n,c,r)=>b3Tex(n,c,r),P=b3Paint;
  // round roof tiles, laid like petals
  T('k_petal',P(32,32,201,({F,P:p,R,pick})=>{F(0,0,32,32,'#6e3048');for(let r=0;r<5;r++)for(let i=-1;i<5;i++){const c=pick(['#c4708c','#b86482','#d0809a','#c06a88']),x=i*8+(r%2)*4,y=r*6.4|0;for(let a=0;a<7;a++)for(let b=0;b<7;b++){if(b>4&&(a<b-4||a>10-b))continue;p(x+a,y+b,b3C(c,b===0?.78:b>4?.86:a===1?1.16:1.02))}}}),1);
  // big worn flags
  T('k_flag',P(48,48,202,({F,P:p,R,pick})=>{F(0,0,48,48,'#57524a');for(let y=0;y<3;y++)for(let x=-1;x<3;x++){const X=x*16+(y%2)*8,c=pick(['#a29a8a','#968e80','#aca494','#8e877a']);F(X+1,y*16+1,15,15,c);F(X+1,y*16+1,15,1,b3C(c,1.14));F(X+1,y*16+15,15,1,b3C(c,.82));for(let i=0;i<9;i++)p(X+2+R()*13|0,y*16+2+R()*13|0,b3C(c,R()<.5?.9:1.08));if(R()<.4){let a=X+3+R()*9|0;for(let q=2;q<13;q++){p(a,y*16+q,b3C(c,.7));if(R()<.4)a+=R()<.5?1:-1}}}}),1);
  T('k_sun',P(32,32,203,({g,P:p})=>{g.clearRect(0,0,32,32);g.translate(16,16);for(let i=0;i<16;i++){g.save();g.rotate(i*Math.PI/8);g.fillStyle=i%2?'#c88a2c':'#e8b444';g.beginPath();g.moveTo(-2.6,-9);g.lineTo(0,i%2?-13:-16);g.lineTo(2.6,-9);g.fill();g.restore()}for(const[r,c]of[[10.4,'#8a5a1c'],[9.6,'#f0c04c'],[7.4,'#c8902e'],[6.6,'#ffe08a']]){g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,6.3);g.fill()}g.setTransform(1,0,0,1,0,0);
    for(const[x,y]of[[12,15],[13,14],[14,15],[18,15],[19,14],[20,15],[13,19],[14,20],[15,20],[16,20],[17,20],[18,19]])p(x,y,'#8a5a1c')}));
  // the face of a stopped dial: twelve marks, both hands gone from the hour
  T('k_dialf',P(36,36,204,({g,F,P:p,R})=>{g.clearRect(0,0,36,36);const C=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(18,18,r,0,6.3);g.fill()};C(18,'#4e483e');C(16.6,'#a89a78');C(13,'#6a6250');C(12.2,'#c4b690');for(let i=0;i<12;i++){const a=i*Math.PI/6;F(18+Math.cos(a)*14.6-1|0,18+Math.sin(a)*14.6-1|0,i%3?2:3,i%3?2:3,'#3a342a')}g.strokeStyle='#2a3a3a';g.lineWidth=2;g.beginPath();g.moveTo(18,18);g.lineTo(18,7);g.moveTo(18,18);g.lineTo(10,22);g.stroke();for(let i=0;i<40;i++){const a=R()*6.3,r=R()*12;p(18+Math.cos(a)*r|0,18+Math.sin(a)*r|0,'#ac9e7a')}F(17,17,3,3,'#8a6a2c')}));
  // the sealed door: two leaves, and three sockets the shape of a sleeping face
  T('k_rdoor',P(36,52,205,({g,F,P:p,R})=>{F(0,0,36,52,'#77736a');for(let i=0;i<260;i++)p(R()*36|0,R()*52|0,R()<.5?'#6a665e':'#868278');F(0,0,36,2,'#9a968a');F(0,0,2,52,'#8e8a7e');F(34,0,2,52,'#5a564e');F(17,0,2,52,'#2a2824');for(const x of[4,21]){F(x,4,11,1,'#5a564e');F(x,47,11,1,'#959184');F(x,4,1,44,'#5a564e');F(x+10,4,1,44,'#959184')}
    for(const[x,y]of[[18,13],[9,30],[27,30]]){g.fillStyle='#96927f';g.beginPath();g.ellipse(x,y,6.4,7.4,0,0,6.3);g.fill();g.fillStyle='#2c2a26';g.beginPath();g.ellipse(x,y,5,6,0,0,6.3);g.fill();F(x-3,y-1,2,1,'#5a564c');F(x+1,y-1,2,1,'#5a564c');F(x-1,y+3,2,1,'#5a564c')}
    for(const[x,y]of[[8,42],[9,41],[10,42],[26,42],[27,41],[28,42],[18,26],[17,27],[19,27],[18,28]])p(x,y,'#3a8a9a')}));
  T('k_sock',P(12,14,206,({g,F})=>{g.clearRect(0,0,12,14);g.fillStyle='#2e8a98';g.beginPath();g.ellipse(6,7,5.6,6.6,0,0,6.3);g.fill();g.fillStyle='#a8f4ff';g.beginPath();g.ellipse(6,7,4.4,5.4,0,0,6.3);g.fill();F(3,5,2,2,'#1c5a68');F(7,5,2,2,'#1c5a68');F(5,9,2,1,'#1c5a68')}));
  T('k_stair',P(34,50,207,({F})=>{F(0,0,34,50,'#0a0810');for(let i=0;i<6;i++){const y=48-i*5,k=1-i*.16;F(2+i,y,30-i*2,2,b3C('#7a7488',k));F(2+i,y+2,30-i*2,3,b3C('#3a3548',k))}F(12,10,10,8,'#3a2a5a');F(14,12,6,4,'#8a6ac8')}));
  T('k_plate',P(20,20,208,({g,F,P:p,R})=>{F(0,0,20,20,'#8e887a');for(let i=0;i<60;i++)p(R()*20|0,R()*20|0,R()<.5?'#827c6e':'#9c968a');F(0,0,20,1,'#b4ae9c');F(0,19,20,1,'#5a564c');g.strokeStyle='#4c483e';g.strokeRect(2.5,2.5,15,15);g.fillStyle='#4c483e';g.beginPath();g.arc(10,10,5,0,6.3);g.fill();g.fillStyle='#d8ac48';g.beginPath();g.arc(10,10,2.4,0,6.3);g.fill()}));
  T('k_plate1',P(20,20,208,({g,F})=>{F(0,0,20,20,'#8e887a');F(0,0,20,1,'#b4ae9c');g.strokeStyle='#7ae8ff';g.strokeRect(2.5,2.5,15,15);g.fillStyle='#3a9ab0';g.beginPath();g.arc(10,10,5.6,0,6.3);g.fill();g.fillStyle='#e8ffff';g.beginPath();g.arc(10,10,3,0,6.3);g.fill()}));
  for(const[k,a,b,c]of[['k_lampP','#ff9cbc','#ffd4e2','#fff4f8'],['k_lampB','#58c8e8','#b4f0ff','#f0ffff']])T(k,P(8,11,213,({F})=>{F(0,0,8,11,'#3a3630');F(1,1,6,9,a);F(2,2,4,6,b);F(3,4,2,3,c)}));
  T('k_petalf',P(8,8,210,({F,P:p,R})=>{F(0,0,8,8,'#eea4bc');for(let i=0;i<18;i++)p(R()*8|0,R()*8|0,R()<.5?'#f8c8d6':'#d8849e')}),1);T('k_red',P(8,16,211,({F,P:p,R})=>{F(0,0,8,16,'#a8443a');F(0,0,1,16,'#7a2c28');F(2,0,1,16,'#c45c4c');for(let i=0;i<12;i++)p(R()*8|0,R()*16|0,'#8a5a40')}),1);T('k_bronze',P(8,16,212,({F,P:p,R})=>{F(0,0,8,16,'#8a7440');F(1,0,2,16,'#c0a45c');F(6,0,2,16,'#5e5030');F(0,3,8,1,'#5e5030');F(0,12,8,1,'#d4b870');for(let i=0;i<10;i++)p(R()*8|0,R()*16|0,'#5a9a86')}),1);
  for(const w of[0,1])T('k_face'+w,P(16,16,209,({F,P:p,R})=>{F(0,0,16,16,'#a09a8c');for(let i=0;i<50;i++)p(R()*16|0,R()*16|0,R()<.5?'#948e80':'#aca698');F(2,4,5,1,'#6e685c');F(9,4,5,1,'#6e685c');F(7,5,2,5,'#b8b2a2');F(7,10,2,1,'#6e685c');
    if(w){for(const x of[3,10]){F(x,6,3,3,'#1c4a58');F(x,6,3,2,'#8af0ff');p(x+1,6,'#fff')}F(5,12,6,1,'#4a463c')}else{for(const x of[3,10]){F(x,7,3,1,'#4a463c');p(x-1,6,'#4a463c');p(x+3,6,'#4a463c')}F(6,12,4,2,'#4a463c')}}));
}
// ---- strokes
const khRound=(M,t,x,z,prof)=>{for(let i=1;i<prof.length;i++)b3Prism(M,t,x,z,prof[i-1][0],Math.max(.01,prof[i][0]),prof[i-1][1],prof[i][1],{slope:prof[i-1][0]-prof[i][0]>1?1:0})};
const khTuft=(M,x,h,z,w,t)=>{kbx(M,t||'k_hedge',x,z,w,w*.8,h,h+w*.45);kbx(M,t||'k_hedge',x+w*.2,z+w*.1,w*.55,w*.5,h+w*.45,h+w*.7)};
// blossom lying in a drift: a few low heaps of pink
const khFall=(M,x,h,z,w,d,seed)=>{const R=rng(seed);for(let i=0;i<w*d/60;i++){const a=x+(R()-.5)*w,b=z+(R()-.5)*d,q=2+R()*2.6;b3Q(M,'k_petalf',[a,h+.4,b+q],[a+q,h+.4,b+q],[a+q,h+.4,b],[a,h+.4,b],4,3,{ol:false,sh:1.05})}};
const khWall=(M,run,x,z,c,p)=>{if(run!=='v')p(24,8,x,c);if(run==='v')p(8,24,x,c-5);if(run==='hv')p(8,16,x,c-12)};

ktMore({
  altar:{n:'Altar',g:'Stone & old',f(M,{x,z}){const c=z-9;kbx(M,'stoneD',x,c,32,17,0,3,{top:'stone'});kbx(M,'stone',x,c,22,10,3,13);for(const a of[-1,1])kbx(M,'k_marble',x+a*11.5,c,4,12,3,13);kbx(M,'k_marble',x,c,31,15,13,16.4);kbx(M,'k_petal',x,c,9,15.6,8.4,16.9,{});kbx(M,'k_gold',x,c+7.9,9,.4,8,9.4,{});p3Drum(M,'k_gold','k_petalf',x,c,2.4,5.4,16.9,20.4);for(const a of[-11,11])kcandle(M,x+a,c,16.4);khFall(M,x,3,c+7,28,4,11)}},
  stonelamp:{n:'Stone lantern',g:'Light',f(M,{x,z,v}){const c=z-6,H=v===3?-5:0,t=v===1?'k_lampP':v===2?'k_lampB':'lantern';kbx(M,'stoneD',x,c,12,12,0,3);p3Drum(M,'stone',null,x,c,3.4,2.8,3,17+H);kbx(M,'stone',x,c,11,11,17+H,20+H);kbx(M,t,x,c,8,8,20+H,31+H,{sh:2.2});for(const a of[-1,1])for(const b of[-1,1])kbx(M,'stoneD',x+a*4.4,c+b*4.4,2,2,20+H,31+H);b3Hip(M,{x0:x-5,x1:x+5,z0:c-5,z1:c+5,H:31+H,rise:6,ov:2.4,tex:'stone',edge:'stoneD',th:2});kbx(M,'stone',x,c,3,3,36+H,40+H);kglow(M,x,25+H,c+5)},vs:4},
  bell:{n:'Shrine bell',g:'Stone & old',f(M,{x,z}){const c=z-7;for(const a of[-1,1]){kbx(M,'stoneD',x+a*13,c,8,9,0,4);p3Beam(M,'k_red',[x+a*13.6,4,c],[x+a*12,41,c],4)}kbx(M,'k_red',x,c,30,3,31,34);kbx(M,'k_red',x,c,38,5,40,44);kbx(M,'stoneD',x,c,43,7,44,46.4);for(const a of[-1,1])kbx(M,'stoneD',x+a*21,c,4,7.4,45,48.4);p3Post(M,'p_rope',x,c,1.6,25,31);khRound(M,'k_bronze',x,c,[[7.4,8],[6.4,11],[5.8,19],[4.4,23],[.01,25.4]]);kbx(M,'k_gold',x,c+6.2,3,1,11,14);p3LogX(M,'p_bark','p_logE',x+9,x+20,13,c+8,1.8)}},
  floorplate:{n:'Floor plate',g:'Stone & old',flat:1,f(M,{x,z,v}){const c=z-11;kbx(M,'stoneD',x,c,23,21,0,1);b3Box(M,'stone',x-10,x+10,1,v?1.4:3,c-9,c+9,{top:false});const h=v?1.4:3;p3Q(M,v?'k_plate1':'k_plate',[x-10,h,c+9],[x+10,h,c+9],[x+10,h,c-9],[x-10,h,c-9],{sh:v?1.8:1.5,ol:false});if(v)kglow(M,x,3,c)},vs:2},
  runedoor:{n:'Rune door',g:'Stone & old',f(M,{x,z,v}){const c=z-20;p3BoxF(M,'stoneD','k_rdoor',x-18,x+18,0,52,c-3,c+2,{});kbx(M,'stone',x,c+4,42,9,0,2.4);[[0,39],[-9,22],[9,22]].slice(0,v).forEach(([a,h])=>{p3Q(M,'k_sock',[x+a-6,h-7,c+2.8],[x+a+6,h-7,c+2.8],[x+a+6,h+7,c+2.8],[x+a-6,h+7,c+2.8],{ref:[x,20,c-9],sh:1.9});kglow(M,x+a,h,c+3)})},vs:4},
  gnomon:{n:'Sundial blade',g:'Stone & old',f(M,{x,z}){const c=z-9;p3Drum(M,'stoneD','stone',x,c,13,12,0,4);p3Drum(M,'stone','k_flag',x,c,9,8.4,4,7);const A=[x-9,7,c+3],B=[x+9,7,c-1],C=[x+7,43,c-3];for(const o of[1.4,-1.4])b3Face(M,'k_copper',[[A[0],A[1],A[2]+o],[B[0],B[1],B[2]+o],[C[0],C[1],C[2]+o]],[[0,0],[18,0],[16,36]],18,36,{ref:[x,20,c-o*20]});p3Beam(M,'k_gold',A,[C[0],C[1]+1,C[2]],3);p3Beam(M,'k_copper',B,C,2.6);khTuft(M,x-7,4,c+8,5)}},
  sleeper:{n:'Sleeping stone',g:'Stone & old',f(M,{x,z,v}){const c=z-9;khRound(M,'stone',x,c,[[9.4,0],[10.6,7],[10,19],[7.4,26],[3.4,29],[.01,30]]);p3Q(M,'k_face'+(v?1:0),[x-8,6,c+10],[x+8,6,c+10],[x+7,22,c+9.6],[x-7,22,c+9.6],{ref:[x,12,c-9],sh:v?1.25:1.05});khTuft(M,x-4,27,c-1,6);kbx(M,'k_turf',x-8,c+6,7,6,0,3);kbx(M,'k_turf',x+8,c+4,6,6,0,2);if(v)kglow(M,x,16,c+11)},vs:2},
  fallencol:{n:'Fallen column',g:'Stone & old',f(M,{x,z,v}){const c=z-8;p3LogX(M,'k_marble','stoneD',x-24,x-3,5,c,5);p3LogX(M,'k_marble','stoneD',x-1,x+14,4.6,c+2,5);kbx(M,'stone',x+20,c+1,10,12,0,8);khTuft(M,x-14,9,c,6);kbx(M,'k_turf',x-2,c+7,18,5,0,2);if(v)kbx(M,'stone',x-26,c+4,6,6,0,5)},vs:2},
  moongate:{n:'Moon gate',g:'Stone & old',f(M,{x,z}){const c=z-7,N=18,h0=29,r0=37,r1=46,a0=-.62,P=(t,r,q)=>[x+Math.cos(t)*r,h0+Math.sin(t)*r,c+q];for(let i=0;i<N;i++){const t=a0+(Math.PI-2*a0)*i/N,u=a0+(Math.PI-2*a0)*(i+1)/N,w=(u-t)*r1,re=[x,h0,c],k=i%2?.95:1.05;
      for(const q of[5,-5])b3Q(M,'stone',P(t,r0,q),P(u,r0,q),P(u,r1,q),P(t,r1,q),w,9,{ref:[x,h0,c-q*9],k});b3Q(M,'stone',P(t,r1,5),P(u,r1,5),P(u,r1,-5),P(t,r1,-5),w,10,{ref:re});b3Q(M,'stoneD',P(t,r0,5),P(u,r0,5),P(u,r0,-5),P(t,r0,-5),w,10,{sh:.55})}
    for(const s of[-1,1]){kbx(M,'stoneD',x+s*45,c,20,15,0,6,{top:'stone'});kbx(M,'stone',x+s*48,c,13,11,6,24);kbx(M,'k_marble',x+s*48,c,16,14,24,27);kbx(M,'stone',x+s*48,c,6,6,27,33)}
    kbx(M,'k_gold',x,c,9,12,h0+r1-1,h0+r1+4);const R=rng(17);for(let i=0;i<22;i++){const t=.5+R()*1.9,s=3+R()*5;const p=P(t,r1-1+R()*3,(R()-.4)*8);kbx(M,R()<.62?'k_petalf':'k_hedge',p[0],p[2],s,s*.8,p[1]-s*.3,p[1]+s*.4)}for(let i=0;i<7;i++){const t=1.2+R()*1.6,p=P(t,r0,5.4),l=6+R()*10;kbx(M,'k_petalf',p[0],p[2],2.2,2,p[1]-l,p[1]+2)}}},
  gardenwall:{n:'Garden wall',g:'Runs',run:1,f(M,{x,z,run,v}){const c=z-7,R=rng(31+(v||0)*7+(run==='v'?3:0));khWall(M,run,x,z,c,(w,d,X,Z)=>{const side=d>w;if(!v){kbx(M,'stone',X,Z,w,d,0,20);kbx(M,'stoneD',X,Z,w+(side?1.6:0),d+(side?0:1.6),0,4);kbx(M,'k_petal',X,Z,w+(side?4:0),d+(side?0:4),20,22.4);kbx(M,'k_petal',X,Z,w-(side?3:0),d-(side?0:3),22.4,25);if(run!=='v'&&R()<2)khTuft(M,X-6,3,Z+5.5,6);return}
      kbx(M,'stoneD',X,Z,w+(side?1.6:0),d+(side?0:1.6),0,4);const n=4,L=(side?d:w)/n;for(let i=0;i<n;i++){const h=5+R()*(v===1?9:4.5),q=-(side?d:w)/2+L*(i+.5);kbx(M,'stone',X+(side?0:q),Z+(side?q:0),side?w:L,side?L:d,4,h);if(R()<.4)khTuft(M,X+(side?0:q),h,Z+(side?q:0),5)}for(let i=0;i<2;i++)kbx(M,'stone',X+(R()-.5)*18,Z+(side?0:7)+(side?6:0)*R(),4+R()*3,4,0,2.4+R()*2)});
    if(run==='hv'){kbx(M,'stone',x,c,12,12,0,v?14:26);kbx(M,v?'stone':'k_petal',x,c,15,15,v?14:26,v?16:29)}},vs:3}});

// ---- the great pieces, built whole
// the Petal Shrine: a round temple on three steps, eight columns, a roof of petal tiles, and the Morning's own face inside
B3KIND.rotunda=function(M,f){const cx=(f.x0+f.x1)/2,zc=f.z1-50,S=[[50,0],[45,4],[40,8]];M.ref=[cx,40,zc];
  S.forEach(([r,h],i)=>{b3Prism(M,'stone',cx,zc,r,r-.6,h,h+4);b3OctLid(M,i<2?'stone':'k_flag',cx,zc,r-.6,h+4)});
  const fl=12,top=58;for(let i=0;i<8;i++){const a=B3OCT[i],x=cx+Math.cos(a)*34,z=zc+Math.sin(a)*34;kbx(M,'stone',x,z,8,8,fl,fl+3);p3Drum(M,'k_marble',null,x,z,3.3,2.8,fl+3,top-3);kbx(M,'k_gold',x,z,6.4,6.4,top-4.4,top-3);kbx(M,'k_marble',x,z,8.4,8.4,top-3,top)}
  b3Prism(M,'k_marble',cx,zc,39,39,top,top+5);b3Prism(M,'k_gold',cx,zc,40,40.4,top+5,top+7);
  khRound(M,'k_petal',cx,zc,[[44,top+6],[35,top+13],[24,top+20],[13,top+26],[6.6,top+29]]);p3Drum(M,'k_marble',null,cx,zc,5.6,5,top+28,top+33);khRound(M,'k_petal',cx,zc,[[8.4,top+32],[4.4,top+37],[.01,top+41]]);
  for(const q of[1,-1])p3Q(M,'k_sun',[cx-8,top+38,zc+q],[cx+8,top+38,zc+q],[cx+8,top+54,zc+q],[cx-8,top+54,zc+q],{ref:[cx,top,zc-q*9],ol:false,sh:1.35});
  // the Morning: a gold sun on a plinth, with candles at its foot
  kbx(M,'stone',cx,zc-6,18,13,fl,fl+5);kbx(M,'k_marble',cx,zc-6,22,16,fl+5,fl+7);p3Q(M,'k_sun',[cx-15,fl+6,zc-4],[cx+15,fl+6,zc-4],[cx+15,fl+36,zc-4],[cx-15,fl+36,zc-4],{ref:[cx,30,zc-30],ol:false,sh:1.6});kglow(M,cx,fl+21,zc);
  for(const a of[-9,9]){kcandle(M,cx+a,zc+1,fl+7);kcandle(M,cx+a*1.7,zc+14,fl)}khFall(M,cx,4,zc+44,60,6,5);khFall(M,cx,12,zc+20,50,22,6)};
// the Dial House: the dial-keepers' stone porch, a stopped face over the door, and a green copper dome sinking into its own turf
B3KIND.dialhouse=function(M,f){const cx=f.dx,{x0,x1,z0,z1}=f,zm=(z0+z1)/2,H=66;M.ref=[cx,32,zm];
  b3Box(M,'stoneD',x0-2,x1+2,0,6,z0-2,z1+1.5,{top:'stone'});b3Walls(M,'stone',x0+3,x1-3,6,H,z0+2,z1-1);
  for(let i=0;i<6;i++){const x=x0+7+(x1-x0-14)*i/5;if(Math.abs(x-cx)<24)continue;kbx(M,'k_marble',x,z1,9,7,6,10);kbx(M,'k_marble',x,z1,6.4,5,10,H-5);kbx(M,'k_marble',x,z1,9.4,7,H-5,H)}
  for(const s of[-1,1]){kbx(M,'k_marble',cx+s*23,z1+1,9,9,0,58);kbx(M,'stone',cx+s*23,z1+1,11,11,0,7);kbx(M,'k_rune',cx+s*23,z1+5.8,6,.8,20,44,{sh:1.1})}
  kbx(M,'k_marble',cx,z1+1,58,10,58,65);p3Q(M,'k_stair',[cx-18,2,z1+.6],[cx+18,2,z1+.6],[cx+18,56,z1+.6],[cx-18,56,z1+.6],{ref:[cx,20,z0],sh:1.3});M.door=[cx,z1,2,36,54];
  b3Box(M,'stone',x0-1,x1+1,H,H+5,z0-1,z1+3,{top:'k_turf'});b3GableZ(M,{x0:cx-34,x1:cx+34,z0:z1-20,z1:z1+4,H:H+4,rise:26,ov:3,ovz:2,noBackOv:1,tex:'slate',gtex:'stone',edge:'k_marble',th:4});p3Q(M,'k_dialf',[cx-10,H+4.4,z1+4.8],[cx+10,H+4.4,z1+4.8],[cx+10,H+24,z1+4.8],[cx-10,H+24,z1+4.8],{ref:[cx,H,zm],sh:1.15,ol:false});
  // the dome behind, on a low drum, one panel fallen in
  const zc=zm-4,R=31;b3Prism(M,'stone',cx,zc,R+1,R,H+4,H+13);let p=R+1,h=H+13;for(let i=1;i<=5;i++){const a=i*Math.PI/10,q=Math.max(.01,(R+1)*Math.cos(a)),y=H+13+30*Math.sin(a);b3Prism(M,'k_copper',cx,zc,p,q,h,y,{slope:1});p=q;h=y}p3Post(M,'k_gold',cx,zc,1.6,h-2,h+9);p3Beam(M,'k_gold',[cx-7,h+3,zc],[cx+8,h+8,zc],1.6);
  // what grows on it
  const Rr=rng(23);for(let i=0;i<16;i++){const s=i%2?1:-1,x=cx+s*(38+Rr()*44);khTuft(M,x,H+5,z0+8+Rr()*(z1-z0-10),6+Rr()*6,Rr()<.3?'k_petalf':'k_hedge')}for(let i=0;i<12;i++){const x=cx+(i%2?1:-1)*(33+Rr()*44),l=8+Rr()*22;kbx(M,'k_hedge',x,z1+2,3+Rr()*4,2.4,H+4-l,H+5);if(Rr()<.5)kbx(M,'k_petalf',x+1,z1+3.4,2.6,1.4,H-l*.6,H-l*.6+2.4)}
  for(const s of[-1,1]){b3Box(M,'k_turf',s<0?x0-9:x1-3,s<0?x0+3:x1+9,0,16,z0,z1-14,{});b3Box(M,'k_turf',s<0?x0-15:x1+2,s<0?x0-3:x1+15,0,7,z0+4,z1-6,{})}};
Object.assign(KTGREAT,{rotunda:{n:'The Petal Shrine',sz:[5,5,0]},dialhouse:{n:'The Dial House',sz:[7,3,0]}});

const KTMAN='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAkCAYAAADo6zjiAAAG/UlEQVR42rWYe0yX5xXHP+/z/J4fV0VAsMhFRJF6m7Vetq46XNo121pd17p2f+ziLtnmuqYuNq5NbHWZdUmrbkZL1DaKBo3DMMUtI43GuKl1gqJY5SIgAj8RZKDUCsL7e55nf/z8IYjcWnuSJ2/ePOc95+Sc77m9Dl+MrFACtEQKjTYSY1wAZ6gCnM+jVQlhXWOYlRJL5tQk/n3Rx9wJYwC44GvlWGUjQgmMa5wvwwD7ZFo8yXEjGBsTCYDravza9GHcdrwSYcDVbr96xOfxwDOPj6O++RanKq5R5rtBXctn3XcpYyIJC1UUVjdh9cDKh22AEsJ+b2YqAF/NSOCOXzM5KRpfyy0abrbzSGwE/yy8Qlt7F1OTY5HoQWUOywCNJMwrOV7aAEDZtZtUN7bx7Zmp+Fpucby0gcfT4jlXcx2AeRPiEULZh2aAlA71zbd4dGw0mw59wsl1yzl0oZ7CykYypyZxorKRjy9dI3NqEjXXP8WjJA+dhFD2uekpVglhSzausFdy1tpwJe3oCK+9krPWvvvyUzY1OsJ+a0qiVR5hH7oByiPsk2nxVnmEVULYd19+ypZsXGFLNq6wU8ZEWSWEFULZWSmxFrAPFQNBynptCcaR5Bw+yd9Onut1l3P4JEjN9uW/GJIsz3CVayNZtnkXxet+z+hJidQ+8RhRsaMAWLJgNvMmJXJ23ev8bvOuL68SSqWs0JrKXWsA+M+xQgC+MX8uAOlLVuL6zZDkDysEQgkrlbJrNn6IkZK0n6zqVhxUnvazlRhH8uesnQglrFAPCYhSKfvKm3+yBWcq7KoNW61Uyi795hSrhLBKqsARwr769DQrlbKrNmy1BWcq7M9fe8Mq2X8tGBYGkpJTyNm2JdAQNCx4awf/uPpOL56xL7yIPfJLqirKqa+tIT1jMtoGsuduWHqFZsiVQki5elRMHB3tHezLzuKZ539ISEgob6xexpTp45iYPobfLv8Vx44cIjIqhoK/72by9Fn4amsoO3+W9z7YTWLqRFLSMrhcXrLaGPvHYYEwUFI9gB+JZvnaTYR4PXR2+Vn4wiKy1m8gJDQEgM47neze+pfgdyz9w9vUXiymrewkT89Ipqy+lX3FdWjXdYYFwsSM50nMWIxGov0unV1+AHy+hl58QUOSJi3CGJcZs2fTWVXI+PiReD0Obe0uwuqhZ4EQymYseJ3IhEAnNMbl/JnCfvmryst7vVd/co7p40bT5b/XHV+cNR4hlBVDUT4zaSQVR9fR3trM1YoD3XdnT50IPAtP03WnA4CrdXWEhYcHPHPpIBu276U4dzNREV4AuvyBhJicHIN0huABiWbx1yfw5sKvUH9+J+BHCcGR/L0A1NdUAdDU2EhVeTkd7e0cObgPJQKiI6OiAordQAYUVzdzufUGwVQaNA01ks86NB+XXuWlOSnkFdUEXDhnPHl3jTBSInQP984Zz77iOhTQ0nT9nsd81ykueodj2XvJzm8CRw5sgJLKOtqho8tPaKiX3OIajDEIocgrquG7M1KYmJrE3FfXU3ruHL78v3L7Thd5RTUIwDUGX30d4SEKrwp4JO/93HvQcwbxgLawJS+fV15axMrvP8bhMh8IRfyYJBqv1ZB/9grqQgM6fx7GuAihkGg0spsnEHfTHYKmNpe9B6tITxg1tEpYcvo0OJqiiia00wuc/GvNHH6dOyUQhs7bAHzw41oWvv3fYPmmqrwMozVeJVgyfzIf7i9l8exJFF9uBisHBqExLiOiYnD9hk6tkffNmCFhoZjO24THxBGZkIoIiehu2fdTY0vAwEfjY/EqweGLPlw9QCFSymsLzlTw3lvL+MFPf8Oh0qu4JrBoxMbFIYVmUorsrg0A4TFxzJ0ZjSMhPCIC7bp8tH8PIiOTqqa2PuDutxAp5bVHL1aTs20LVnv6pGWQwsK9/XovWAt6UnNbZ2Carm8dcB6wRy9Ws2dHNrnb38eYDufA7m19+4Z5sOKO9q6eewSA89H+PYRMnMsllYZMn0decT3GPHhh6e7hUvXt4coj7HfuTsTBU7I107YWPGtbC561JVszg4OovbvEWCUCA8ndwaTPoOrpKfxoaS0HcvPI3rT+gRYGs2DFwpk03mznf592MHvpMZR0cJE4LsxPf4Tx8SNJHj2CC3Ut4EjADLyoKiHsiUv1g04vQUNToyO6T8/NR4iwXncP8mKfiUh5hD14qow9O7LZmbUePcgyqU0IM1LjAKhsuAF09UjbDsK9UaSPjQ40ppK6QbdDj3bgua9NQ2iNNgPv80Io+6MnkpmQEEVxdXN3reiF/pBAVKelxBLmleQW1dn+AAcgjGsc7bqOawb/mYDUTEiI6n4tDeR2z++c874b9waYsQl9DPyiZO87A4xvAR4v3gFx8H/K7A1PWpKZfQAAAABJRU5ErkJggg==';
