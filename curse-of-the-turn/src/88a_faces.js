// ---------- faces: his own as he looks now, Inch's, and the teller's sign ----------
// The ring shows the face he is wearing on the ground this minute: rags, mail or hood. Only the head, and large.
const fcC=new Map();
function fcHead(h){const im0=hsprOf(h),id=pxHero(h),C=id&&pxGet(id),im=C&&C.rot&&C.rot.s?C.rot.s[0]:null;if(!im)return im0;if(fcC.has(im))return fcC.get(im);
  const w=im.width,H=im.height,d=im.getContext('2d').getImageData(0,0,w,H).data,on=(x,y)=>d[(y*w+x)*4+3]>60,c=w>>1;let y0=0;for(;y0<H;y0++){let n=0;for(let x=c-6;x<=c+6;x++)n+=on(x,y0)?1:0;if(n>2)break}
  let s=0,n=0;for(let y=y0+2;y<y0+12;y++)for(let x=c-9;x<=c+9;x++)if(on(x,y)){s+=x;n++}const cx=n?Math.round(s/n):c,N=18,o=document.createElement('canvas');o.width=o.height=N;o.getContext('2d').drawImage(im,cx-N/2,y0-1,N,N,0,0,N,N);o.face=1;fcC.set(im,o);return o}
{const f=drawPortrait;drawPortrait=function(c,img,tint){const im=Array.isArray(img)?img[0]:img;if(!im||!(im.face||im.full))return f.apply(this,arguments);
  const q=Math.max(1,Math.round((im.face?84:96)/Math.max(c.width,1)));if(im.face&&c.width<84){c.width=c.height=90}const g=c.getContext('2d'),W=c.width;g.clearRect(0,0,W,W);g.imageSmoothingEnabled=false;
  const s=im.face?W/im.width:Math.floor(W/im.width*(im.full>1?1:1)),w=im.width*s;if(im.bg){const G=g.createRadialGradient(W*.5,W*.42,W*.05,W*.5,W*.5,W*.55);im.bg.forEach((k,i)=>G.addColorStop(i/(im.bg.length-1),k));g.fillStyle=G;g.fillRect(0,0,W,W)}g.drawImage(im,Math.round((W-w)/2),Math.round((W-w)/2)+(im.dy||0),w,w)}}
// Shapes cut at four times the size and set down in whole pixels; then the marks of a face, placed by hand
function fcCut(N,L){const Q=4,b=document.createElement('canvas');b.width=b.height=N*Q;const g=b.getContext('2d',{willReadFrequently:true}),o=document.createElement('canvas');o.width=o.height=N;const k=o.getContext('2d');
  for(const[c,d]of L){if(Array.isArray(d)){k.fillStyle=c;for(const[x,y,w,h]of d)k.fillRect(x,y,w||1,h||1);continue}g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,N*Q,N*Q);g.setTransform(Q,0,0,Q,0,0);g.fillStyle='#000';g.fill(new Path2D(d));const A=g.getImageData(0,0,N*Q,N*Q).data;k.fillStyle=c;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let j=0;j<Q;j++)for(let i=0;i<Q;i++)s+=A[((y*Q+j)*N*Q+x*Q+i)*4+3];if(s>255*Q*Q*.46)k.fillRect(x,y,1,1)}}return o}
// Inch: a runaway from the Wisp Court's post. A grown flame in a courier's short cape, and a face that has thought about it.
const inchFace=wow=>{const c=fcCut(32,[
 ['#173a78','M15 0Q16 4 20.5 3Q19.5 6 24.5 8.6Q28.6 13 26 19Q23 25.6 16 25.8Q9 25.6 6 19.4Q4 13 9 9Q14 6 15 0Z'],
 ['#3f8fe0','M15.4 2.6Q16.4 5.6 19 5Q18.8 7.6 23.4 10Q26.6 14 24.6 18.6Q22 24.4 16 24.6Q10 24.4 7.4 18.8Q6 13.6 10 10.4Q14.6 7.6 15.4 2.6Z'],
 ['#8fd8ff','M15.6 6.4Q17 8.6 18.6 8Q18.8 10 22.4 11.8Q24.6 15 23 18.6Q20.8 23.4 16 23.8Q11.2 23.4 9 18.8Q8 14.4 11.2 12Q15 10 15.6 6.4Z'],
 ['#e4f8ff','M15.8 10.6Q17.4 12 19 11.8Q22 13.4 21.8 16.4Q21.4 21 16 23.4Q10.8 21 10.2 16.6Q10.2 14 12.4 13Q15 12.4 15.8 10.6Z'],
 ['#ffffff',[[13,13,5,1],[12,14,7,1]]],['#b4e0f6',[[11,18,1,1],[20,18,1,1],[12,20,1,1],[19,20,1,1],[13,21,1,1],[18,21,1,1]]],
 ...(wow?[['#2a4c8c',[[11,11,3,1],[18,11,3,1],[10,12,1,1],[21,12,1,1]]],['#12203f',[[11,14,3,4],[18,14,3,4]]],['#3f8fe0',[[12,16,2,2],[18,16,2,2]]],['#ffffff',[[11,14,2,1],[11,15,1,1],[18,14,2,1],[18,15,1,1]]],['#9ccbe6',[[16,18,1,1]]],['#12203f',[[14,20,4,2],[15,22,2,1]]],['#3f78c0',[[15,21,2,1]]]]:[['#2a4c8c',[[11,13,3,1],[18,13,3,1],[14,14,1,1],[17,14,1,1]]],
 ['#12203f',[[11,15,3,1],[18,15,3,1],[13,16,1,2],[19,16,1,2]]],['#2f78d0',[[12,16,1,2],[18,16,1,2]]],['#ffffff',[[12,16,1,1],[18,16,1,1]]],
 ['#9ccbe6',[[16,18,1,2]]],['#2a4c8c',[[14,21,4,1]]],['#5a86b8',[[18,20,1,1]]]]),
 ['#0c1230','M2 32Q2 24.6 9 23.4L16 27L23 23.4Q30 24.6 30 32Z'],['#22346e','M3.4 32Q3.6 26 9.2 24.8L16 28.6L22.8 24.8Q28.4 26 28.6 32Z'],['#3a56a0',[[6,26,3,1],[5,27,1,3],[23,26,3,1]]],['#16224c',[[10,29,1,3],[21,29,1,3]]],
 ['#5a3414',[[13,26,6,5]]],['#f2c258',[[14,26,4,4]]],['#fff3b8',[[14,26,3,1],[14,27,1,1]]],['#a86a20',[[17,29,1,1],[15,28,2,1]]]]);c.full=1;c.bg=['#2c5490','#1c2c5c','#120c24'];return c},INCHP=inchFace(0),INCHW=inchFace(1);
// something has startled him: it is in the line he is saying
const inchSay=()=>{const t=typeof dlgSay==='string'&&dlg?dlgSay:'';return dlgNode&&dlgNode.wow||/!|\?\?/.test(t)?INCHW:INCHP};
SPEAK.tock.img=inchSay;SPEAK.tock.tint=null;SPEAK.wisp0.img=inchSay;SPEAK.wisp0.tint=null;
// the same person, the size he goes about at: three licks of the flame, each with a blink, and with eyes wide open
const INCHS=[0,1,2].map(f=>[0,1,2].map(b=>{const tip=[['M7 0Q8 3 10.5 2.4'],['M9 0Q8.6 3 10.8 3.2'],['M6 .6Q7.4 2.6 10 1.8']][f][0],tail=[[6,15],[7,15],[5,15]][f],c=fcCut(18,[
 ['#2c6cc0',tip+'Q13 5.4 12.4 8Q11.8 11 7.6 11.2Q3 11 2.6 7.6Q2.6 4.8 5 3.6Q7 2.6 7 0Z'],['#9ce0ff',tip.replace('0Q','1.6Q')+'Q11.8 5.8 11.4 7.8Q10.6 10.2 7.6 10.4Q4 10 3.6 7.6Q3.6 5.4 5.6 4.4Q7.2 3.4 7 1.6Z'],
 ['#f4fdff',[[5,5,5,1],[4,6,7,2],[5,8,5,1],[6,9,3,1]]],['#14244c',b===2?[[5,5,2,3],[8,5,2,3],[7,9,1,1]]:b?[[5,7,2,1],[8,7,2,1]]:[[5,6,2,1],[8,6,2,1],[6,7,1,1],[9,7,1,1]]],
 ['#16224c',[[4,10,7,1],[3,11,9,1],[3,12,9,1],[4,13,7,1]]],['#3a56a0',[[4,11,2,1],[9,11,2,1],[4,12,1,1]]],['#ffd766',[[7,10,1,2]]],['#b87a24',[[7,12,1,1]]],
 ['#7cc8f8',[[5,14,5,1],[tail[0],tail[1],3,1]]],['#c8f0ff',[[tail[0]+1,tail[1]+1,1,1]]]]),o=document.createElement('canvas');o.width=15;o.height=17;o.getContext('2d').drawImage(c,0,0);return o}));
const inchNow=()=>INCHS[[0,1,0,2][Math.floor(T*5)%4]][typeof HLW!=='undefined'&&HLW.on&&HLW.st>=2?2:(T%4.2)<.14?1:0];
// the one who tells it: an open scroll and a brass pen, cut like every other sign in the game
EMBS.narr=['-',['w','M5 5.4H24V9H5Z'],['b','M8 8H23V25H8Z'],['w','M7 24H27V27.6H7Z'],['k','M10.6 12H19M10.6 15.4H17M10.6 18.8H15',1.3],['r','M29 3Q22 5 19.4 14L21.6 15.4Q28 11.6 29 3Z'],['g','M21 13.6L17.4 21.6',1.8]];
SPEAK.narr.img=()=>{const c=embC('narr');c.full=1;c.bg=['#4a3060','#2a1840','#120a1e'];return c};
