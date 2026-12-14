// ================= new creatures, drawn in the Goblin Hollow style (palette K, 1px outline) =================
const MS={};
MS.rat=[0,1].map(f=>mk(15,9,({R,P,L})=>{const a='#6e6258',b='#8e8072';R(3,3,8,5,a);R(4,2,6,3,b);R(10,2,3,4,a);R(11,2,2,2,b);P(12,3,K.d0);P(14,4,'#e8a0a0');R(13,4,1,1,a);P(10,1,'#d8a0a0');P(11,1,'#d8a0a0');L(3,5,0,f?3:6,'#c89090');R(4,8,1,1,K.d1);R(9,8,1,1,K.d1);P(6,6,'#b0a090')}));
MS.bat=[0,1].map(f=>mk(16,10,({R,P})=>{const c1='#4a3a5e',c2='#6a5288',c3='#8a72a8';R(6,3,4,5,c1);R(7,2,2,1,c1);P(6,1,c1);P(9,1,c1);P(7,4,'#ff5040');P(8,4,'#ff5040');
  if(f){R(0,2,6,3,c2);R(10,2,6,3,c2);P(0,5,c2);P(15,5,c2);R(1,2,4,1,c3);R(11,2,4,1,c3)}else{R(1,5,5,3,c2);R(10,5,5,3,c2);P(2,8,c2);P(13,8,c2);R(2,5,3,1,c3);R(11,5,3,1,c3)}}));
const slimeS=(w,h)=>mk(w,h,({R,P})=>{const cx=w>>1;E(P,cx,h-4,cx-1,3,'#2a8a78');E(P,cx,h-5,cx-2,Math.max(2,(h>>1)-2),'#4ac0a8');P(cx-2,h-8,'#c8fff0');P(cx-1,h-8,'#c8fff0');R(cx-3,h-6,1,2,K.d0);R(cx+2,h-6,1,2,K.d0)});
MS.slime=slimeS(16,13);MS.mslime=slimeS(10,9);
MS.spore=[0,1].map(f=>mk(14,17,({R,P})=>{E(P,7,5,6,4,'#a84a78');E(P,7,4,6,3,'#d86a9a');for(const[x,y]of[[4,3],[9,2],[7,5],[11,5],[2,5]])P(x,y,'#f8d0e0');R(4,8,6,1,'#7a3a58');R(5,9,4,6,'#e8dcc0');R(5,9,1,6,'#c8b898');P(6,11,K.d0);P(8,11,K.d0);R(f?3:4,15,2,2,'#c8b898');R(f?9:8,15,2,2,'#c8b898')}));
MS.bandit=[0,1,2].map(f=>gob(f,'#2e2e3a',false));
const skelS=bow=>mk(bow?15:12,17,({R,P,L})=>{const b=K.b1,d=K.b0;R(3,0,6,5,b);R(2,1,8,3,b);R(4,2,1,2,K.d0);R(7,2,1,2,K.d0);R(5,5,2,1,d);R(5,6,2,6,b);for(let y=7;y<11;y+=2)R(3,y,6,1,d);R(2,7,1,4,b);R(9,7,1,4,b);R(4,12,4,1,d);R(4,13,1,4,b);R(7,13,1,4,b);
  if(bow){L(12,1,14,7,K.w2);L(14,8,12,14,K.w2);L(12,1,12,14,'#d8d0c0');R(10,8,2,1,b)}else{L(10,6,11,1,K.s3);R(9,7,3,1,K.w1)}});
MS.skel=skelS(false);MS.archer=skelS(true);
MS.wolf=[0,1].map(f=>mk(20,13,({R,P})=>{const a='#8e96a4',b='#b8c0cc',c='#e8eef4';R(4,4,11,5,a);R(5,3,9,2,b);R(14,2,5,4,a);R(15,1,2,1,a);R(18,1,1,1,a);R(15,3,4,2,b);P(17,3,'#40c0ff');P(19,5,K.d0);R(1,3,3,2,a);P(0,2,b);const l=f?1:0;R(5,9,2,4-l,a);R(8,9,2,3+l,a);R(12,9,2,4-l,a);R(14,9,2,3+l,a);R(6,7,8,1,c)}));
MS.brute=mk(22,24,({R,P,L})=>{const g1='#5a7a4a',g2='#7a9a5e';R(6,0,9,7,g2);R(5,2,11,4,g2);R(7,3,2,1,'#ff4020');R(12,3,2,1,'#ff4020');R(8,6,5,1,K.d0);P(8,7,K.b1);P(12,7,K.b1);R(3,8,15,9,'#6a4a32');R(3,8,15,2,g1);R(4,10,13,6,'#7a5636');R(1,9,3,7,g2);R(18,9,3,6,g2);R(5,17,4,6,g1);R(12,17,4,6,g1);R(5,22,4,2,K.d1);R(12,22,4,2,K.d1);L(20,14,21,3,K.w1);R(19,0,3,5,K.w2);R(20,0,1,5,K.w3);R(5,12,11,1,K.w0)});
MS.imp=[0,1,2].map(f=>{const r=rng(f+300);return mk(12,16,({R,P})=>{R(3,6,6,5,'#b8302a');R(2,7,8,3,'#b8302a');R(4,7,1,1,K.y2);R(7,7,1,1,K.y2);P(2,5,'#7a1a14');P(9,5,'#7a1a14');P(1,4,'#7a1a14');P(10,4,'#7a1a14');R(4,11,4,3,'#8a2018');R(3,14,2,2,'#5a1410');R(7,14,2,2,'#5a1410');fire(P,r,3,9,0,6,6,3)})});
MS.mimic=mk(18,16,({R,P})=>{R(0,8,18,8,K.w2);R(0,8,18,1,K.w0);R(3,8,2,8,K.y1);R(13,8,2,8,K.y1);R(0,0,18,5,K.w3);R(0,0,18,1,K.w4);R(3,0,2,5,K.y1);R(13,0,2,5,K.y1);R(1,5,16,3,'#5a1418');for(let x=1;x<17;x+=3){P(x,5,K.b1);P(x+1,7,K.b1)}R(6,6,6,1,'#c83a4a');P(5,2,'#ff4020');P(12,2,'#ff4020')});
MS.dragon=cindermaw;
const POT=mk(8,10,({R,P})=>{R(3,0,2,2,K.w2);R(3,2,2,1,K.b1);R(1,3,6,7,'#c8303a');R(2,3,4,1,'#e8606a');P(2,5,'#ffb0b0');R(1,8,6,2,'#8e1e28')});
const COIN=mk(11,7,({R,P})=>{for(const[x,y]of[[1,3],[5,3],[3,1],[7,2]]){R(x,y,4,3,K.y1);R(x,y,4,1,K.y2);P(x+1,y,K.y3)}});
const HEART=mk(9,8,({R,P})=>{R(1,0,3,2,'#e0405a');R(5,0,3,2,'#e0405a');R(0,1,9,3,'#e0405a');R(1,4,7,1,'#e0405a');R(2,5,5,1,'#c02a44');R(3,6,3,1,'#c02a44');P(4,7,'#c02a44');P(2,1,'#ffb0c0')});
const SIL=new WeakMap();
function sil(img,col){let m=SIL.get(img);if(!m){m={};SIL.set(img,m)}if(!m[col]){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);m[col]=c}return m[col]}
