// renders the fossil skull and prints palette + rows (+ which palette entries are grass, for biome recolouring)
const {fossilModel}=require('./model.js'),{renderSDF}=require('./render.js'),{paintFossil}=require('./paint.js');
const W=190,H=130;const px=renderSDF(fossilModel(),{w:W,h:H,cx:W/2,cy:H*.55,scale:1.5,pitch:.4,yaw:-.55,ss:2});const img=paintFossil(px,{outline:'#141010'});
// a fern and a fall of moss from the lower rim of the near eye socket
let sock=null;{const seen=new Set(),comps=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=px[y][x];if(!q||q.m!==4||seen.has(x+','+y))continue;const st=[[x,y]],c=[];seen.add(x+','+y);
    while(st.length){const[a,b]=st.pop();c.push([a,b]);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+dx)+','+(b+dy),r=px[b+dy]&&px[b+dy][a+dx];if(r&&r.m===4&&!seen.has(k)){seen.add(k);st.push([a+dx,b+dy])}}}comps.push(c)}
  comps.sort((a,b)=>b.length-a.length);const big=comps[0];if(big){const cx=big.reduce((s,p)=>s+p[0],0)/big.length;sock=big.filter(p=>Math.abs(p[0]-cx)<3).sort((a,b)=>b[1]-a[1])[0];sock=[sock[0]+2,sock[1]+1]}}
if(sock){const[sx,sy]=sock,G=['#2c4a20','#4e7c30','#84b448','#a8d060'];const put=(x,y,c)=>{if(img[y]&&x>=0&&x<W)img[y][x]=c};
  for(const[dx,dy,c]of[[-3,-1,2],[-2,-2,3],[-1,-3,2],[-1,-1,1],[0,-4,3],[0,-2,2],[1,-3,2],[2,-2,3],[3,-1,1],[1,-1,1],[-4,0,1],[4,0,2]])put(sx-2+dx,sy+dy,G[c]);
  for(const[dx,len]of[[-5,4],[-3,6],[-1,3],[1,5]])for(let k=1;k<=len;k++)put(sx-2+dx,sy+k,k===len?G[0]:G[k%2?1:2])}
let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(img[y][x]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
const pal=[],key='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~',rows=[];
for(let y=y0;y<=y1;y++){let r='';for(let x=x0;x<=x1;x++){const c=img[y][x];if(!c){r+=' ';continue}let i=pal.indexOf(c);if(i<0){i=pal.length;pal.push(c)}r+=key[i]}rows.push(r)}
const GR=['#1e3418','#2c4a20','#3c6228','#4e7c30','#66983a','#84b448','#a8d060','#5e7a34','#3e5426'];
console.log(JSON.stringify({pal,rows,grass:pal.map((c,i)=>GR.indexOf(c)>=0?i:-1).filter(i=>i>=0),w:x1-x0+1,h:y1-y0+1,key}));
