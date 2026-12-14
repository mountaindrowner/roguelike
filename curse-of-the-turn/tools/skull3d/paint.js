const RAMP={0:['#24181a','#432e2c','#6a4e44','#94765e','#bc9e7e','#dcc6a2','#f4e8cc','#fffaf0'],
  1:['#140e1a','#261c30','#3c2e48','#584664','#7a6684','#a08ca4','#cab8c4'],
  2:['#0c3038','#14585e','#20908c','#3cc8b8','#8ef0dc','#e0fff6'],
  3:['#5a4438','#9a8068','#d8c4a0','#f4ead2','#fffaf0'],4:['#08050a','#140c12','#22161c','#3a2826','#5a4034']};RAMP[5]=RAMP[4];RAMP[6]=['#2e1a0c','#5a3814','#94601c','#d09a34','#f8d878','#fffbe0'];
const RIM={0:'#a8b4d0',1:'#7a6aa4',2:'#e0fff6',3:'#c8d0e0',4:'#22161c',5:'#22161c',6:'#fff0b0'};
const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function paintPix(px,o){const H=px.length,W=px[0].length,col=[];for(let y=0;y<H;y++){col.push([]);for(let x=0;x<W;x++){const p=px[y][x];if(!p){col[y].push(null);continue}
    const R=RAMP[p.m],v=Math.min(1,Math.max(0,p.v))*(p.m===2?1.25:p.m===1?.85:1),dith=(BAY[y&3][x&3]/16-.5)*.3;let i=Math.round(v*(R.length-1)+dith);i=Math.max(0,Math.min(R.length-1,i));
    let c=R[i];if(p.rim>.62&&p.m!==2&&p.m<4&&i<R.length-3)c=RIM[p.m];col[y].push({c,i,m:p.m,z:p.z})}}
  // selective outline: where a nearer surface overlaps a farther one, the farther side gets its darkest tone
  const res=col.map(r=>r.map(p=>p&&p.c));for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=col[y][x];if(!p)continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=col[y+dy]&&col[y+dy][x+dx];if(q&&q.z-p.z>2.2){res[y][x]=RAMP[p.m][p.m===2?1:0];break}}}
  // outer outline
  const fin=res.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(res[y][x])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(res[y+dy]&&res[y+dy][x+dx]){fin[y][x]=o.outline;break}}
  // eyes: a cold witch-light deep in each socket, where the socket is darkest
  const glow=[];for(const side of[-1,1]){let sx=0,sy=0,n=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=col[y][x];if(p&&p.m===4&&(x-o.cx)*side>0){sx+=x;sy+=y;n++}}let best=null;if(n){const mx=sx/n,my=sy/n+.6;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=col[y][x];if(!p||p.m!==4||(x-o.cx)*side<=0)continue;const dd=Math.hypot(x-mx,y-my);if(!best||dd<best[2])best=[x,y,dd]}}
    if(best){const[x,y]=best;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(col[y+dy]&&col[y+dy][x+dx]&&col[y+dy][x+dx].m===4)fin[y+dy][x+dx]='#2a9a90';fin[y][x]='#c8fff0';glow.push([x,y])}}
  fin.glow=glow;return fin}
if(typeof module!=='undefined')module.exports={paintPix,RAMP};
