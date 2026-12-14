// ================= the ox skull over Fennel's tent =================
// Hand-placed, pixel by pixel: a horned ox skull lit from the upper left. The poll is domed with a bright crown,
// the brow ridge throws its shade into deep sockets whose lower lip catches the light, the face narrows to a dark
// nasal keyhole and two nostrils, and the horns run out level from the poll before turning up into darker tips.
// The right half is the mirror of the left a tone darker (turned from the light); then the asymmetric things:
// a crack across the crown, red cord lashing it at the horn roots, a bead and a feather hanging from the left horn.
const BONE={'5':'#fff4dc','4':'#e8dcc0','3':'#cdbc9c','2':'#a8957a','1':'#7c6a54','0':'#4a3a2c',d:'#140e0b'};
const HORN={a:'#c8b08a',b:'#9c866a',c:'#76624a',e:'#4e3f30',f:'#2e241c'};
const SKULL_L=[// left half, the last column is the centre line
  '..o.........',
  '.ofo........',
  '.oeo........',
  '.obco...oooo',
  '.oabo..o5554',
  '.oaabooo5544',
  '..oaaaaa5443',
  '..obcccc4433',
  '...oooo45533',
  '......o2dd23',
  '......o3dd13',
  '......o44321',
  '.......o3320',
  '.......o4320',
  '........o3d2',
  '........o221',
  '.........ooo'];
const DARKER={'5':'4','4':'3','3':'3','2':'2','1':'1','0':'0',a:'b',b:'c',c:'e',e:'e',f:'f'};
function skullRows(){return SKULL_L.map(r=>{const L=r.slice(0,11),C=r[11];return L+C+[...L].reverse().map(ch=>DARKER[ch]||ch).join('')})}
function paintSkull(g,ox,oy){const rows=skullRows(),col=ch=>ch==='o'?K.o:BONE[ch]||HORN[ch];
  for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++){const c=col(rows[y][x]);if(c){g.fillStyle=c;g.fillRect(ox+x,oy+y,1,1)}}
  const P=(x,y,c)=>{g.fillStyle=c;g.fillRect(ox+x,oy+y,1,1)};
  // a crack across the crown, dark with a lit lower lip
  for(const[x,y]of[[12,4],[13,5],[13,6],[14,7]]){P(x,y,BONE['1']);P(x+1,y,BONE['3'])}
  // red cord wound round both horn roots
  const red=['#5a1810','#a83224','#e0603e'];for(const[x,s]of[[7,0],[15,1]]){P(x,6,red[2-s]);P(x,7,red[1-s]);P(x+(s?1:-1),6,red[0])}
  // from the left horn: a cord, a gold bead and a pale feather tipped in teal; from the right a short cord and a teal bead
  for(let y=8;y<=10;y++)P(3,y,y===10?red[0]:red[1]);P(3,11,'#f0b040');P(3,12,'#8a5018');
  for(const[x,y,c]of[[3,13,'#f4f0e8'],[3,14,'#e4e0d8'],[2,14,'#c8c4bc'],[3,15,'#d8d4cc'],[2,15,'#b0aca4'],[3,16,'#8ab8c0'],[3,17,'#3a7a8a']])P(x,y,c);
  for(const[x,y]of[[2,13],[4,13],[4,14],[1,14],[4,15],[1,15],[2,16],[4,16],[2,17],[4,17],[3,18]])P(x,y,K.o);
  P(19,8,red[1]);P(19,9,red[0]);P(19,10,'#3a7a8a');for(const[x,y]of[[18,10],[20,10],[19,11]])P(x,y,K.o)}
// rebuild the green tent four pixels taller so the skull and its horns sit clear above the apex
(function(){const old=S.tentg;if(!old)return;const c=document.createElement('canvas');c.width=old.width;c.height=old.height+4;const g=c.getContext('2d');
  g.drawImage(old,0,0,old.width,old.height,0,4,old.width,old.height);
  g.clearRect(0,0,c.width,12);const d=g.getImageData(0,12,c.width,2);for(let x=0;x<c.width;x++)if(x<14||x>19)for(let y=0;y<2;y++)d.data[(y*c.width+x)*4+3]=0;g.putImageData(d,0,12);
  paintSkull(g,6,0);S.tentg=c})();
WKIND.tentg.hole=[22,16];
// a small skull for camps, keeps and caves, drawn the same way: lit crown, deep sockets, dark nose, broken teeth
LVA.skull=(()=>{const c=document.createElement('canvas');c.width=12;c.height=9;const g=c.getContext('2d');
  const rows=['..oooooo....','.o544433o...','o54443322o..','o4dd43dd1o..','o3dd32dd1o..','.o3320321o..','..o2d1d1o...','..o2o2o1o...','...o.o.o....'];
  for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++){const ch=rows[y][x],col=ch==='o'?K.o:BONE[ch];if(col){g.fillStyle=col;g.fillRect(x+1,y,1,1)}}return c})();
