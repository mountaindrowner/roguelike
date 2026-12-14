// renders the tent skull and prints it as palette + rows for src/89d_skull.js
const {skullModel}=require('./model.js'),{renderSDF}=require('./render.js'),{paintPix}=require('./paint.js');
const W=44,H=34,cx=22;const px=renderSDF(skullModel(),{w:W,h:H,cx,cy:17,scale:1,pitch:.34});const img=paintPix(px,{outline:'#1c1218',cx,eyeX:3.4});
let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(img[y][x]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
const pal=[],key='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',rows=[];
for(let y=y0;y<=y1;y++){let r='';for(let x=x0;x<=x1;x++){const c=img[y][x];if(!c){r+='.';continue}let i=pal.indexOf(c);if(i<0){i=pal.length;pal.push(c)}r+=key[i]}rows.push(r)}
// emissive pixels (eyes and crystal) and the lowest point of each horn curl, for charms
const glow=img.glow.map(([x,y])=>[x-x0,y-y0]),crys=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const p=px[y][x];if(p&&p.m===2)crys.push([x-x0,y-y0])}
const hornLow=[-1,1].map(s=>{let b=null;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const p=px[y][x];if(p&&p.m===1&&(x-cx)*s>6&&(!b||y>b[1]||(y===b[1]&&(x-cx)*s<(b[0]-cx)*s)))b=[x,y]}return b&&[b[0]-x0,b[1]-y0]});
const cxOut=cx-x0;console.log(JSON.stringify({pal,rows,glow,crys:crys.length,hornLow,cx:cxOut,w:x1-x0+1,h:y1-y0+1}));
