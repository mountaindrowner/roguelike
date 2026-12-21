// ================= the horned skull over Fennel's tent =================
// Not drawn flat: it is rendered from a small 3D model (tools/skull3d) — a beast skull with a domed crown,
// brow ridge, cheekbones, a long muzzle with fangs, deep sockets and ram's horns that curl out, down and
// forward under themselves, ringed in gold, with witch-crystal growing from a crack in the crown. Lit from the
// upper left with ambient occlusion in the hollows, a cool rim on the far edges, selective outlines where one
// surface passes in front of another, then baked here as pixels. In the world it hangs over the tent as its
// own layer: it casts a shadow onto the cloth, charms on cords sway under each horn, and its eyes and crystal
// give off a cold light that you notice at dusk.
const SKULLX={pal:["#1c1218", "#8ef0dc", "#e0fff6", "#3cc8b8", "#f8d878", "#7a6684", "#a08ca4", "#584664", "#d09a34", "#20908c", "#3c2e48", "#140e1a", "#94601c", "#dcc6a2", "#261c30", "#5a3814", "#f4e8cc", "#fffaf0", "#bc9e7e", "#94765e", "#6a4e44", "#432e2c", "#22161c", "#140c12", "#3a2826", "#2a9a90", "#5a4034", "#08050a", "#c8fff0", "#d8c4a0", "#f4ead2"],
  rows:[
  '.................a..................',
  '................aba.................',
  '................aca.................',
  '................aca..a..............',
  '....aaaaaaaa....acdaaca.aaaaaaaa....',
  '...aeffgfhihaa.aacdacjaafegffhfia...',
  '..aggefffhefhkacbcbbcafgfegfffefha..',
  '.aggfhiffheffhlccccbblfgfeffhehfhka.',
  '.agffhmhhifffhhnccbbdlfffhihkiffgfa.',
  'aggfkopoomffhfqrqqqnsthhhkpoomhfgfka',
  'agfhooaaaohhfqrrrqqnnstkkooaaaofgfka',
  'agfhoa...aohqrrrqqnnssuvooa...afgfka',
  'aggha.....aanqrqrqqnsstvaa.....agfka',
  'afffha..a..aqnwwwqnxxwsta..a..agfhoa',
  '.afgfhaafa.aswyyyqsxwwwua.afaagghoa.',
  '..ahhffhka.anyzABqsBwzysa.ahffhhoa..',
  '...akkkaa.aqyzCzBqnBzCzyta.aakooa...',
  '....aaa...aqnyzBrqqsBzysua...aaa....',
  '..........assqqrrwystuuvva..........',
  '...........ausnqnxwsuvvva...........',
  '............aatqywyyuvaa............',
  '..............aqnwynua..............',
  '..............aqqnntua..............',
  '...............aDtuEa...............',
  '...............aDaaEa...............',
  '................a..a................'],
  eyes:[[14, 16], [21, 16]],crystal:[17,3],horns:[[6, 16], [29, 16]],cx:18,jaw:25};
SKULLX.img=(()=>{const R=SKULLX.rows,c=document.createElement('canvas');c.width=R[0].length;c.height=R.length;const g=c.getContext('2d'),key='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  for(let y=0;y<R.length;y++)for(let x=0;x<R[y].length;x++){const ch=R[y][x];if(ch==='.')continue;g.fillStyle=SKULLX.pal[key.indexOf(ch)];g.fillRect(x,y,1,1)}return c})();
// take the old stick-horned skull off the tent; the new one is drawn over the apex as its own layer
(function(){const im=S.tentg;if(!im)return;const g=im.getContext('2d');g.clearRect(0,0,im.width,8);const d=g.getImageData(0,8,im.width,2);
  for(let x=0;x<im.width;x++)if(x<14||x>19)for(let y=0;y<2;y++)d.data[(y*im.width+x)*4+3]=0;g.putImageData(d,0,8)})();
WKIND.tentg.hole=[17,9];
const SK_DY=14;// the tent row the skull's fangs reach down to
// its shadow, falling down and to the right, only where there is tent cloth to land on
SKULLX.shadow=(()=>{const t=S.tentg,c=document.createElement('canvas');c.width=t.width;c.height=t.height;const g=c.getContext('2d'),s=SKULLX.img;
  g.drawImage(s,t.width/2-SKULLX.cx+2,SK_DY-SKULLX.jaw+3);g.globalCompositeOperation='source-in';g.fillStyle='rgba(12,20,16,.42)';g.fillRect(0,0,c.width,c.height);
  g.globalCompositeOperation='destination-in';g.drawImage(t,0,0);return c})();
function drawTentSkull(b,im){const tx=b.px-im.width/2,ty=b.py-im.height,x0=Math.round(b.px-SKULLX.cx),y0=b.skullY!=null?Math.round(b.skullY-SKULLX.jaw):ty+SK_DY-SKULLX.jaw;
  if(b.skullY==null)ctx.drawImage(SKULLX.shadow,tx,ty);ctx.drawImage(SKULLX.img,x0,y0);
  // charms under the horns: on the left a red cord, a gold bead and a feather tipped in teal; on the right a cord and a teal bead
  const sw=Math.sin(T*1.6+b.st*6)*wind()*1.4,P=(x,y,c,k)=>{ctx.fillStyle=c;ctx.fillRect(x0+x+Math.round(sw*k),y0+y,1,1)};
  const[l,r]=SKULLX.horns;if(l){const[x,y]=l;P(x,y+1,'#a83224',0);P(x,y+2,'#7a2016',.2);P(x,y+3,'#a83224',.35);P(x-1,y+4,K.o,.5);P(x+1,y+4,K.o,.5);P(x,y+4,'#f0b040',.5);P(x,y+5,'#8a5018',.6);
    for(let k=0;k<5;k++){const yy=y+6+k,ff=.7+k*.12;P(x-1,yy,K.o,ff);P(x+1,yy,K.o,ff);P(x,yy,k<2?'#f4f0e8':k<4?'#cfcac0':'#3aa8a0',ff)}P(x,y+11,K.o,1.3)}
  if(r){const[x,y]=r;P(x,y+1,'#a83224',0);P(x,y+2,'#7a2016',.3);P(x-1,y+3,K.o,.5);P(x+1,y+3,K.o,.5);P(x,y+3,'#3ac8b8',.5);P(x,y+4,K.o,.6)}
  // the cold light: always faintly there, stronger as the day goes
  const dark=1-ambient(),a=.12+.5*Math.max(0,dark);for(const[x,y]of SKULLX.eyes)glowAt.push([x0+x+.5,y0+y+.5,'120,240,220',a]);glowAt.push([x0+SKULLX.crystal[0],y0+SKULLX.crystal[1]+2,'140,250,230',a*.9])}
// a small skull for camps, keeps and caves: lit crown, deep sockets, dark nose, broken teeth
const BONE={'5':'#fff4dc','4':'#e8dcc0','3':'#cdbc9c','2':'#a8957a','1':'#7c6a54','0':'#4a3a2c',d:'#140e0b'};
LVA.skull=(()=>{const c=document.createElement('canvas');c.width=12;c.height=9;const g=c.getContext('2d');
  const rows=['..oooooo....','.o544433o...','o54443322o..','o4dd43dd1o..','o3dd32dd1o..','.o3320321o..','..o2d1d1o...','..o2o2o1o...','...o.o.o....'];
  for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++){const ch=rows[y][x],col=ch==='o'?K.o:BONE[ch];if(col){g.fillStyle=col;g.fillRect(x+1,y,1,1)}}return c})();
