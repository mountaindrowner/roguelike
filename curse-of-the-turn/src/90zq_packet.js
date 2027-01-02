// ================= C07.1 The salt packet: a fortnight down the coast, working for his passage =================
// Four stops, each a few minutes of one day: a headland, a village on stilts, rain, and the lights of the last bay. The ship stays
// where she is in the picture and the coast goes past. Nobody waits for him: a line is hauled without him, a bell goes and she sails.
// Every pilot who comes aboard has seen the dragon, or knows somebody who has. They draw it for him on the back of the freight sheet.
const PKT={sea:0,v:0,t:0,sail:0,hauls:0,pump:0,wet:0,coast:[],busy:false,flash:0,rain:0,said:0};
const PKLEG=[{n:0,h:10,sub:'The first day'},{n:4,h:17,sub:'The fifth day'},{n:4,h:22,sub:'The ninth day'},{n:5,h:19,sub:'The last evening'}];
const pkLeg=()=>flags&&flags.c7leg||0,pkOn=()=>c6On('packet');
// the deck, as a shape: half its width at x (world px), and its middle line
const PKX0=214,PKX1=746,PKY=151,pkW=x=>{const u=(x-480)/266;if(u<-1||u>1)return 0;return u>0?31*Math.pow(1-Math.pow(u,2.7),.62):31*(1-.24*Math.pow(-u,3))};
{const f=bakeDetail;bakeDetail=function(g){f(g);if(cur.ground2)cur.ground2(g)}}
// planks on posts, wherever the ground is `plank`
function c7Planks(g){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(ter[y][x]==='plank'){const X=x*24,Y=y*12,wet=y+1<MH&&map[y+1][x]===3;if(waterFoam&&waterFoam[y])waterFoam[y][x]=null;for(let i=0;i<4;i++){const c=b3C('#8a7458',.84+.24*hash(x*4+i,y));g.fillStyle='#33261a';g.fillRect(X+i*6,Y,6,12);g.fillStyle=c;g.fillRect(X+i*6,Y,5,wet?12:11);g.fillStyle=b3C(c,1.2);g.fillRect(X+i*6,Y,5,1)}if(wet){g.fillStyle='#3a2c1e';g.fillRect(X,Y+12,24,4);g.fillStyle='rgba(6,20,28,.5)';g.fillRect(X,Y+16,24,5);if(x%3===0){g.fillStyle='#2a1e14';g.fillRect(X+9,Y+12,4,11)}}}}
const pkRows=leg=>{const W=44,H=25,g=[];for(let y=0;y<H;y++)g.push([...'~'.repeat(W)]);const put=(x,y,c)=>g[y][x]=c;
 for(let y=9;y<16;y++)for(let x=0;x<W;x++){const w=pkW(x*24+12);if(w&&Math.abs(y*12+6-PKY)<w-3)put(x,y,'.')}
 for(let y=11;y<14;y++)for(let x=11;x<14;x++)put(x,y,'c');put(12,13,'H');put(20,12,'M');put(23,12,'h');put(24,12,'c');put(26,11,'s');put(26,13,'S');put(18,14,'P');put(20,14,'R');put(9,12,'t');put(28,12,'l');put(15,11,'B');
 if(leg===1){for(let x=20;x<33;x++){put(x,7,'j');put(x,6,'j')}put(24,8,'j');put(24,9,'j');put(21,6,'f');put(30,6,'f');put(29,7,'w')}
 return g.map(r=>r.join(''))};
MAPS.packet={id:'packet',name:'The Salt Packet',sub:'',bio:'village',tier:3,key:2,wisps:0,noTurn:1,water:['#1c4a5c','#205468','#286278','#367890','#5a9cac'],rows:pkRows(0),nolane:[],
 legend:{c:{m:5},H:ktProp('pkhouse',{big:1}),M:ktProp('pkmast',{big:1,lamp:'w',lh:60,r:5}),h:ktProp('pkhatch'),s:ktProp('c7sack'),S:ktProp('c7sack'),P:ktProp('pkpump'),R:ktProp('pkpin'),t:ktProp('pktill'),l:ktProp('pkcapstan'),B:ktProp('barrels'),j:{t:'plank',path:1},f:ktProp('rackdry'),w:ktProp('crates')},
 spawns:{start:[17,12],rail:[24,10]},firstVisit(){},
 ground2(g){const R=rng(551),H=30;for(let y=8;y<17;y++)for(let x=8;x<32;x++)if(waterFoam[y]&&pkW(x*24+12))waterFoam[y][x]=null;
  // under her: dark water, then her side, then the deck
  g.fillStyle='rgba(6,20,28,.5)';for(let x=PKX0-6;x<PKX1+8;x++){const w=pkW(x)||0;if(w)g.fillRect(x,PKY+w,1,22-Math.max(0,(x-600)/20))}
  for(let x=PKX0;x<PKX1;x++){const w=pkW(x);if(!w)continue;const y=Math.round(PKY+w),h=15,q=(x-480)/266;for(let i=0;i<h;i++){const r=(i/3)|0,b=b3C(i<4?'#a8502c':'#4a382c',(.92+.14*hash(r,x>>5))*(i%3===2?.58:i%3===0?1.16:1)*(q>.4?1-.5*(q-.4):1));g.fillStyle=i>h-4&&hash(x,i)<.6?'#3a5442':(x%37===((r*13)%37)?'#201610':b);g.fillRect(x,y+i,1,1)}}
  for(let x=PKX0;x<PKX1;x++){const w=pkW(x);if(!w)continue;const y0=Math.round(PKY-w),y1=Math.round(PKY+w);for(let y=y0;y<y1;y++){const r=Math.floor((y+400)/3),seam=(y+400)%3===2,c=b3C('#a48e6c',(.86+.2*hash(r,9))*(.97+.06*hash(x>>2,y))*(seam?.62:1));g.fillStyle=(x+r*17)%58===0&&!seam?'#5a4834':c;g.fillRect(x,y,1,1)}g.fillStyle='rgba(30,18,10,.42)';g.fillRect(x,y0,1,5);g.fillStyle='#6a4e34';g.fillRect(x,y0-1,1,2);g.fillRect(x,y1-1,1,2)}
  c7Planks(g);
  // wet, salt, and where feet go
  for(let i=0;i<40;i++){const x=250+R()*430,w=pkW(x)-6,y=PKY+(R()*2-1)*w;g.globalAlpha=.12+R()*.16;g.fillStyle=R()<.5?'#e8e4d4':'#5a4a38';g.beginPath();g.ellipse(x,y,5+R()*14,1+R()*2,0,0,6.3);g.fill()}g.globalAlpha=1},
 onLoad(){pkSet()}};
C3MAPS.add('packet');TONE.packet=.95;OST_PLACE.packet='night';

// ---------- the ship's own things ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 b3Tex('pk_wind',B(12,10,981,({F})=>{F(0,0,12,10,'#2e2018');F(1,1,10,8,'#ffcf70');F(1,1,10,3,'#fff0b8');F(5,1,2,8,'#4a3424')}));
 b3Tex('pk_turf',B(32,16,982,({F,P,R})=>{F(0,0,32,16,'#6e8a5a');for(let i=0;i<150;i++)P((R()*32)|0,(R()*16)|0,['#5c784a','#83a068','#96ae78','#7e7a58'][(R()*4)|0])}),1);
 b3Tex('pk_mud',B(32,16,983,({F,P,R})=>{F(0,0,32,16,'#7a7468');for(let i=0;i<120;i++)P((R()*32)|0,(R()*16)|0,['#6a6458','#8c867a','#5e5a50'][(R()*3)|0])}),1)}}
// built round the middle of the deck; `y` is the world line it is set down on
const pkRail=(M,x,z,y,s,o)=>{const n=26,P=(i,h)=>{const X=PKX0+4+(PKX1-PKX0-8)*i/n,w=pkW(X);return[x+X-480,h,z+(PKY+s*w-y)*2]};for(let i=0;i<n;i++){if(o.gap&&o.gap(P(i,0)[0]-x+480))continue;const a=P(i,0),b=P(i+1,0),A=P(i,11),B=P(i+1,11),L=Math.hypot(b[0]-a[0],b[2]-a[2]);b3Q(M,'c7_hullo',a,b,B,A,L,11,{ref:[x,5,z-s*400],ol:false,sh:s>0?.98:.6});b3Q(M,'planks',a,b,B,A,L,11,{ref:[x,5,z+s*400],ol:false,sh:s>0?.6:.92});p3Beam(M,'woodL',A,B,3);if(i%3===0)kbx(M,'wood',a[0],a[2],2.4,2.4,0,14)}};
ktMore({
 pkrailn:{n:'The rail',g:'The packet',big:1,vs:2,f(M,{x,z,v}){pkRail(M,x,z,119,-1,{gap:v?X=>X>568&&X<604:null})}},
 pkrails:{n:'The rail',g:'The packet',big:1,f(M,{x,z}){pkRail(M,x,z,191,1,{})}},
 pkhouse:{n:'The deckhouse',g:'The packet',big:1,f(M,{x,z}){const c=z-26;M.ref=[x,20,c-40];kbx(M,'planks',x,c,70,58,0,30,{top:'c7_deck'});kbx(M,'woodL',x,c,75,63,30,33);kbx(M,'c7_deck',x,c,72,60,33,33.4);kbx(M,'doorP',x+35.4,c+4,1.2,15,0,25);for(const a of[-20,2])p3Q(M,'pk_wind',[x+a-6,11,c+29.4],[x+a+6,11,c+29.4],[x+a+6,22,c+29.4],[x+a-6,22,c+29.4],{ref:[x,20,c-40],sh:1.6});kbx(M,'c6_brass',x-24,c-14,5,5,33,44);kbx(M,'p_iron',x-24,c-14,7,7,44,46);c7Boat(M,x+4,c+4,33)}},
 // the mast and her one great sail, up as far as it has been hauled. v 0 furled · 1..3
 pkmast:{n:'The mast',g:'The packet',big:1,vs:4,f(M,{x,z,v}){const c=z-12;M.ref=[x,40,c-60];p3Drum(M,'wood','wood',x,c,4.4,3.2,0,206);for(const h of[8,60,150])kbx(M,'p_iron',x,c,8,8,h,h+2);const top=[86,122,160,196][v],ax=x-196;
   if(v){c7Sail(M,'c7_sailr',[ax+10,62,c+4],[x-4,62,c+3],[x-4,top-10,c+1],[ax+36,top+14*(v/3),c+2],10+v*6)}else c7Roll(M,'c7_sailr',ax+6,x-6,67,c+3,6);p3LogX(M,'woodL','p_logE',ax,x-1,59,c+3,2.6);if(v)p3Beam(M,'woodL',[x-1,top-8,c+1],[ax+32,top+16*(v/3),c+2],3.4);
   for(const s of[-1,1])for(const a of[-16,0,16])p3Beam(M,'p_rope',[x+a,10,c+s*56],[x,168,c],1);p3Beam(M,'p_rope',[x,200,c],[x+252,20,c],1.2);if(v>1){c7Sail(M,'c7_sail',[x+22,30,c],[x+226,24,c],[x+58,150,c],[x+16,156,c],14)}
   kbx(M,'p_iron',x+7,c+3,1,8,52,54);kbx(M,'winS',x+10,c+6,5,5,43,51,{sh:2});kbx(M,'p_iron',x+10,c+6,7,7,51,53);kglow(M,x+10,47,c+9)}},
 pkhatch:{n:'The hold',g:'The packet',f(M,{x,z}){const c=z-12;kbx(M,'wood',x+12,c,46,26,0,6,{top:'planks'});for(let i=0;i<4;i++)kbx(M,'woodL',x-6+i*12,c,2,26,6,7);kbx(M,'c7_salt',x+20,c-3,12,9,7,15)}},
 pkpump:{n:'The pump',g:'The packet',vs:2,f(M,{x,z,v}){const c=z-9;p3Drum(M,'planks','p_iron',x,c,6,5,0,20);kbx(M,'p_iron',x,c,11,11,14,16);p3Beam(M,'woodL',[x-3,20,c],[x-3,30,c],2);p3Beam(M,'wood',[x-7,v?33:26,c],[x+19,v?22:35,c],2.6);kbx(M,'p_iron',x+7,c+3,8,4,11,14)}},
 pkpin:{n:'The great line',g:'The packet',f(M,{x,z}){const c=z-7;for(const s of[-1,1])p3Post(M,'wood',x+s*9,c,3.4,0,18);kbx(M,'woodL',x,c,26,4,14,17);for(const a of[-6,0,6]){kbx(M,'c6_brass',x+a,c+1,1.6,1.6,17,21);kbx(M,'p_rope',x+a,c+3,4.6,2.4,3,15)}p3Drum(M,'p_rope','p_rope',x+16,c+5,7,6,0,3.6)}},
 pktill:{n:'The tiller',g:'The packet',f(M,{x,z}){const c=z-12;p3Post(M,'wood',x-6,c,6,0,22);p3Beam(M,'woodL',[x-8,20,c],[x+18,17,c+3],3)}},
 pkcapstan:{n:'The capstan',g:'The packet',f(M,{x,z}){const c=z-12;p3Drum(M,'wood','woodL',x,c,8,6,0,12);p3Drum(M,'woodL','wood',x,c,8,8,12,17);for(const a of[0,1.05,2.1])p3Beam(M,'woodL',[x-Math.cos(a)*14,15,c-Math.sin(a)*14],[x+Math.cos(a)*14,15,c+Math.sin(a)*14],1.8)}},
 // the coast. v 0 the light on the headland · 1 the smokehouses · 2 pines · 3 stacks of rock · 4 the last bay, lit
 pkcoast:{n:'The coast',g:'The packet',big:1,vs:6,f(M,{x,z,v}){const c=z-60,R=rng(v*97+13);M.ref=[x,20,c-200];
   const land=(X,Z,r,k,h,top)=>{const n=9;for(let i=0;i<n;i++){const a=R()*6.283,q=Math.sqrt(R())*r*.72,w=r*(.34+R()*.2),hh=h*(1-.45*q/r)*(.86+R()*.2);b3Prism(M,'stoneD',X+Math.cos(a)*q,Z+Math.sin(a)*q*k,w,w*.8,0,hh);b3OctLid(M,top,X+Math.cos(a)*q,Z+Math.sin(a)*q*k,w*.8,hh+.2)}};
   if(v===0){land(x-30,c-20,130,.42,44,'pk_turf');land(x+70,c,60,.5,26,'pk_turf');const X=x+34,Z=c-8;p3Drum(M,'stone','stone',X,Z,17,11,26,118);kbx(M,'p_iron',X,Z,30,30,118,121);p3Drum(M,'winS','p_iron',X,Z,8,8,121,134);b3Prism(M,'slate',X,Z,14,1,134,148);kbx(M,'c7_hullo',X,Z+13.6,20,1.4,66,82);c7Hut(M,X-52,Z+8,34,26,34,24,15,{lit:1})}
   else if(v===1){for(let i=0;i<5;i++){const X=x-150+i*72+R()*10,Z=c-20+((i*37)%40);c7Stilt(M,X,Z,40,30,30,30+((i*7)%12),18+((i*5)%8),{lit:i%2,chim:i%3===0,tex:['planks','boardW','planks'][i%3]});if(i<4)for(let k=0;k<4;k++)kbx(M,'planks',X+26+k*7,Z+8,6.4,12,27,29)}for(const a of[-120,-10,90]){for(const s of[-1,1])p3Post(M,'wood',x+a+s*26,c+46,2.4,0,46);p3Beam(M,'p_rope',[x+a-26,44,c+46],[x+a+26,44,c+46],1);for(let k=0;k<7;k++)p3Tip(M,'p_iron',x+a-20+k*7,c+46.6,3.4,43,33)}}
   else if(v===2){land(x,c,110,.4,22,'pk_turf');land(x+90,c+10,50,.4,14,'pk_mud')}
   else if(v===3){for(const[a,h,w]of[[-60,74,22],[-24,40,16],[30,96,26],[66,34,18]]){b3Prism(M,'stoneD',x+a,c,w,w*.7,0,h*.6);b3Prism(M,'stoneD',x+a+2,c,w*.8,w*.5,h*.6,h);b3OctLid(M,'pk_turf',x+a+2,c,w*.5,h+.2)}}
   else{for(let i=0;i<9;i++){const X=x-190+i*46,Z=c-50+((i*53)%60);c7Stilt(M,X,Z,34,28,18,30+((i*11)%20),17,{lit:1,tex:i%2?'boardW':'planks'})}for(let i=0;i<11;i++){const X=x-200+i*40,Z=c+34+Math.sin(i)*8;p3Post(M,'wood',X,Z,2,0,34);kbx(M,'winS',X,Z,6,6,30,38,{sh:2.2});kglow(M,X,34,Z+4)}}}}});
// a small house with a pitched roof, for things seen across water
function c7Hut(M,x,c,w,d,h0,H,rise,o){o=o||{};M.ref=[x,h0+H/2,c-1];const X0=x-w/2,X1=x+w/2;b3Walls(M,o.tex||'planks',X0,X1,h0,h0+H,c-d/2,c+d/2,{ref:[x,h0+H/2,c]});b3Gable(M,{x0:X0,x1:X1,z0:c-d/2,z1:c+d/2,H:h0+H,rise,ov:4,tex:o.roof||'slate',gtex:o.tex||'planks',th:2.4});if(o.lit)for(const a of w>36?[-.25,.25]:[0])p3Q(M,'pk_wind',[x+a*w-4.6,h0+H*.32,c+d/2+.5],[x+a*w+4.6,h0+H*.32,c+d/2+.5],[x+a*w+4.6,h0+H*.72,c+d/2+.5],[x+a*w-4.6,h0+H*.72,c+d/2+.5],{ref:[x,h0,c-40],sh:1.8});if(o.chim)kbx(M,'stoneD',x+w*.3,c-d*.1,6,6,h0+H,h0+H+rise+8)}
function c7Stilt(M,x,c,w,d,h0,H,rise,o){for(const s of[-1,1])for(const t of[-1,1])p3Post(M,'wood',x+s*(w/2-2),c+t*(d/2-2),3,0,h0);kbx(M,'planks',x,c+3,w+8,d+12,h0-2.4,h0);c7Hut(M,x,c,w,d,h0,H,rise,o)}
// a boat upside down on a roof
function c7Boat(M,x,c,h){for(let i=0;i<6;i++){const a=i/6*3.1416,b=(i+1)/6*3.1416,P=(X,t,k)=>[X,h+Math.sin(t)*9*k,c+Math.cos(t)*10*k];for(const[u,v,p,q]of[[-22,-8,.3,1],[-8,8,1,1],[8,22,1,.3]])b3Q(M,'c7_hullg',P(x+u,a,p),P(x+v,a,q),P(x+v,b,q),P(x+u,b,p),v-u,6,{ref:[x,h-20,c],ol:false,sh:.8+.4*Math.sin((a+b)/2)})}}
Object.assign(DFOOT,{pkhatch:[56,14,16],pkpump:[20,8,34],pkpin:[34,8,20],pktill:[14,8,22],pkcapstan:[24,10,18]});

// ---------- each day ----------
const PKCO=[[[0,60],[2,430],[3,760],[2,1000]],[[1,520]],[[3,120],[2,520],[3,900]],[[4,560],[2,1030],[2,40]]];
function pkSet(){const g=pkLeg();PKT.t=0;PKT.sail=g?3:0;PKT.hauls=0;PKT.pump=0;PKT.wet=g===2?1:0;PKT.busy=false;PKT.said=0;PKT.flash=0;PKT.rain=g===2?1:0;PKT.v=g===1?0:g?1:.15;PKT.bell=0;PKT.coast=[];
 rtPut('pkrailn',19,9,{as:'pkrailn',dx:12,fy:9.4,v:g===1?1:0});rtPut('pkrails',19,15,{as:'pkrails',dx:12,fy:15.15});
 const m=c7P('pkmast');if(m)rwLook(m,PKT.sail===3&&g===1?0:PKT.sail);
 for(const[v,x]of PKCO[g]){const p=rtPut('pkcoast',2,4,{as:'pkcoast',v,fy:4.4+(v===4?-.6:0)});p.x=x;p.tx=Math.max(0,Math.min(MW-1,x/TW|0));PKT.coast.push(p)}
 if(g===3)for(let i=0;i<8;i++)lamps.push({x:380+i*46,y:62+(i%3)*8,k:'w',tx:16+i*2,ty:5,r:2});
 const W=PKT.trees=[];if(g!==3&&g!==1)PKT.coast.forEach(p=>{if((p.m3o&&p.m3o.v)!==2)return;for(let i=0;i<6;i++){const t={img:treeOf(BIO.snow.tree,i*7,3),x:p.x-80+i*30,y:38+((i*13)%14),tx:4,ty:3,ph:i,co:p,ox:-80+i*30};if(t.img){trees.push(t);W.push(t)}}});
 CSC.rain=0;later(.1,()=>{if(pkOn())autoSave()})}
const pkSail=n=>{PKT.sail=n;const m=c7P('pkmast');if(m)rwLook(m,n);noiseF(.7,.12,'bandpass',380,.8);noiseF(.4,.09,'lowpass',900,.6,.25);shake(1.4)};
// what is said, day by day. [seconds in, who, what]
const PKSAY=[[[1.2,'packetp','Haul when I say! Now!'],[14,'packetp','Now again!'],[26,'pkmate','He means the great line. By the mast.']],[[1.5,'potgirl','Hot potatoes!'],[6,'potboy','They\'re not that hot.'],[13,'potgirl','They\'re very hot!'],[34,'packetp','Bell in a minute!'],[52,'packetp','That\'s the bell. Cast off!']],[[1.4,'pkmate','She\'s taking it over the side!'],[9,'packetp','Pump!'],[22,'pkmate','Never mind the hat! Pump!']],[[1.6,'packetp','Lantern Bay. That\'s the last of the coast.'],[9,'pkmate','They light one for every boat that\'s out.']]];
Object.assign(PX_NPC,{packetp:'pilota',pkmate:'sailorb',pilotb:'pilotb',pilotc:'pilotc',potgirl:'potgirl',potboy:'potboy',pkhand:'sailorc'});
const pkTalk=t=>()=>({start:'a',a:{who:'narr',mute:1,t}}),pkNo=t=>({start:'a',a:{t}});
NPCS.push(
 {id:'packetp',name:'The packet\'s master',map:'packet',x:10,y:13,still:1,nolane:1,face:1,spr:()=>S.gob[0],talk:()=>pkNo(['She likes to be asked twice.','They cure everything here. Fish. Hats.','If you can talk, you can pump.','Ferrymoor by breakfast.'][pkLeg()])},
 {id:'pkmate',name:'The mate',map:'packet',x:21,y:13,still:1,nolane:1,face:-1,spr:()=>S.gob[1],talk:()=>pkNo(['The rope that\'s thicker than you are.','I had one of theirs once. I can still taste it.','That\'s not rain. That\'s the sea, coming the other way.','I drew mine with a hat. It\'s how you\'d know him.'][pkLeg()])},
 {id:'pkhand',name:'A deck hand',map:'packet',x:25,y:14,still:1,nolane:1,face:-1,when:()=>pkLeg()!==1,spr:()=>S.gob[1],talk:pkTalk('He is counting the salt again.')},
 {id:'pilotb',name:'A coast pilot',map:'packet',x:22,y:7,still:1,nolane:1,face:1,when:()=>pkLeg()===1,spr:()=>S.gob[0],talk:()=>({start:'a',a:{t:'I take her round the bar from here. Are you the one asking about Rauth?',o:[['How big is he?','b']]},b:{t:'He\'s all wing. There\'s hardly any dragon in it.',do:()=>later(.3,()=>pkDraw(3))}})},
 {id:'potgirl',name:'A girl with potatoes',map:'packet',x:26,y:7,still:1,nolane:1,face:-1,when:()=>pkLeg()===1,spr:()=>S.gob[1],talk:()=>flags.spud?pkNo('Told you.'):{start:'a',a:{t:'One coin. You can hold it till it\'s cool.',o:inv.gold>0?[['Buy one','b'],['No, thank you',null]]:[['I have no money.','c']]},b:{t:'Don\'t put it in your pocket.',do:()=>{flags.spud=1;inv.gold--;later(.2,()=>{for(const h of party)withP(h,()=>heal(10));SFX.pick&&SFX.pick();hud()})}},c:{t:'Then hold it for me a minute.',do:()=>{flags.spud=1;later(.2,()=>{withP(P,()=>heal(6))})}}}},
 {id:'potboy',name:'A boy with one potato',map:'packet',x:27,y:6,still:1,nolane:1,face:-1,when:()=>pkLeg()===1,spr:()=>S.gob[1],talk:()=>({start:'a',a:{t:'This one\'s mine. Is that a dragon? You\'ve left out the spikes.',do:()=>later(.3,()=>pkDraw(4))}})},
 {id:'pilotc',name:'A storm pilot',map:'packet',x:15,y:13,still:1,nolane:1,face:1,when:()=>pkLeg()===2,spr:()=>S.gob[0],talk:()=>pkNo(PKT.pump>=4?'There. She only wanted asking.':'Rauth? Pump first.')});
// ---------- the seven of him ----------
// on the back of the freight sheet, in the order they were drawn
const PKDR=[[52,40,1.1,{w:1}],[112,52,.86,{w:1,c:'#26466e'}],[44,94,.95,{w:1,c:'#2e5c3a',big:1}],[96,94,.68,{w:1,spk:1,fire:1,c:'#8a3a1e'}],[134,106,.4,{w:0,c:'#5a3a6e',f:1}],[116,20,.42,{w:1,c:'#444',f:1}],[136,80,.3,{w:1,hat:1,c:'#1e1a2a'}]];
const pkPaper=(R,t,g)=>{const n=C6.m;for(let y=0;y<124;y++)R(0,y,160,1,b3C('#8a7656',.84+.14*Math.sin(y*2.1)*Math.sin(y*.21)));g.fillStyle='rgba(0,0,0,.35)';g.fillRect(12,10,142,110);R(8,6,142,110,'#e0d0a2');for(let i=0;i<110;i++)R(9+(i*47)%138,7+(i*31)%107,2,1,i%2?'#d4c292':'#eadcb4');for(const x of[43,79,115])R(x,6,1,110,'#c4b07c');R(8,60,142,1,'#c4b07c');
 g.globalAlpha=.1;g.fillStyle='#a8281c';g.save();g.translate(150,0);g.scale(-1,1);g.font='italic bold 14px Georgia,serif';g.fillText('HEARTFALL',50,66);g.restore();g.globalAlpha=1;
 for(let i=0;i<n;i++){const[x,y,k,o]=PKDR[i];g.save();if(i===n-1){const u=Math.min(1,C6.t/1.3);g.beginPath();g.rect(x-48*k,0,96*k*u,124);g.clip()}if(o.big){g.translate(x,y);g.scale(1,1);c7Rauth(g,0,0,k*.8,Object.assign({},o,{w:0}));g.strokeStyle=o.c;g.lineWidth=1.3;for(const s of[-1,1]){g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(s*18,-34,s*32,-22);g.quadraticCurveTo(s*26,-16,s*24,-6);g.quadraticCurveTo(s*14,-12,0,-2);g.stroke()}}else c7Rauth(g,x,y,k,o);g.restore()}
 if(C6.t<1.35&&n&&n<8){const[x,,k]=PKDR[n-1],y=PKDR[n-1][1];const X=x-40*k+80*k*(C6.t/1.3);g.strokeStyle='#3a2a1a';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(X,y+Math.sin(C6.t*30)*4*k);g.lineTo(X+16,y-16);g.stroke();g.strokeStyle='#c8a060';g.lineWidth=1.4;g.stroke()}};
const PKSZ=['','"The size of this boat. I measured."','"No, no. He\'s further off than he looks. So, bigger."','"All wing."','"And spikes. And he\'s on fire."','"Small. It\'s why nobody\'s ever found him."','"I\'ve only seen the back of him."','"With a hat."'];
function pkDraw(n,then){if((flags.rauths||0)>=n){then&&then();return}flags.rauths=n;for(let i=0;i<4;i++)noiseF(.12,.05,'bandpass',3200,1.6,i*.3);story([['narr',PKSZ[n],()=>{C6.m=n;C6.t=0;c6Show(pkPaper,{w:160,h:124,s:3,top:'6%'})}]],()=>{c6Hide();then&&then()})}
// ---------- the sea going by, the rain, the clock ----------
C6.gr.push(()=>{if(!cur||cur.id!=='packet')return;const s=PKT.sea,v=Math.min(1,PKT.v);ctx.save();
 for(let i=0;i<70;i++){const h=hash(i,7),y=8+hash(i,3)*(MH*12-14);if(Math.abs(y-PKY-4)<34&&h<2){const X=((h*1400-s*(.8+hash(i,5)*.4))%1100+1100)%1100-20;if(X>PKX0-10&&X<PKX1+10)continue}const X=((h*1400-s*(.8+hash(i,5)*.4))%1100+1100)%1100-20,l=8+hash(i,9)*22;ctx.fillStyle='rgba(214,240,246,'+(.12+.2*hash(i,2))+')';ctx.fillRect(X,y,l,1);ctx.fillRect(X+l*.3,y+1,l*.4,1)}
 // she pushes it aside at the bow, and leaves it behind her
 if(v>.1){for(let i=0;i<26;i++){const u=((i/26+s*.006)%1),x=PKX1-u*(PKX1-PKX0+190),w=(pkW(x)||24-(PKX0-x)*.02)+(x<PKX0?0:15),a=(1-u)*.5*v;for(const k of[-1,1]){if(k<0&&x>PKX0)continue;ctx.fillStyle='rgba(236,250,252,'+a.toFixed(2)+')';ctx.fillRect(x,PKY+k*(w+u*5)+(k>0?0:0),7+u*14,1.4)}}
  ctx.fillStyle='rgba(236,250,252,.55)';for(let i=0;i<9;i++)ctx.fillRect(PKX1-8+Math.sin(T*7+i*2)*4-i*7,PKY+10+i*2.2+Math.sin(T*9+i)*1,7,1.4)}
 if(PKT.wet>0){ctx.globalAlpha=.55*PKT.wet;ctx.fillStyle='#5a90a4';for(let i=0;i<14;i++){const x=260+i*31+Math.sin(T*1.6+i)*7,w=Math.max(4,pkW(x)-6),y=PKY+Math.sin(i*2.4)*w*.7;ctx.beginPath();ctx.ellipse(x,y,(20+(i*7)%15)*PKT.wet,(3.6+i%3)*PKT.wet,0,0,6.3);ctx.fill()}ctx.globalAlpha=1}ctx.restore()});
C6.ov.push(()=>{if(!cur||cur.id!=='packet'||!PKT.rain||state!=='play')return;ctx.save();ctx.fillStyle='rgba(14,22,40,.16)';ctx.fillRect(0,0,cw,ch);ctx.strokeStyle='rgba(190,214,236,.2)';ctx.lineWidth=Math.max(1,SC*.5);ctx.beginPath();for(let i=0;i<120;i++){const h=hash(i,1),q=(T*(1.6+h)+hash(i,4))%1,x=hash(i,2)*(cw+200)-q*150,y=q*(ch+80)-40,l=(16+h*18)*Math.max(1,SC*.4);ctx.moveTo(x,y);ctx.lineTo(x-l*.3,y+l)}ctx.stroke();if(PKT.flash>0){ctx.fillStyle='rgba(210,224,255,'+(PKT.flash*.55).toFixed(2)+')';ctx.fillRect(0,0,cw,ch)}ctx.restore()});
C6.fr.push(dt=>{if(!cur||cur.id!=='packet'||state!=='play'){PKT.rain=0;return}const g=pkLeg();PKT.t+=dt;const want=g===1?0:g===0?.15+PKT.sail*.3:1.05;PKT.v+=(want-PKT.v)*Math.min(1,dt*.8);const d=PKT.v*62*dt;PKT.sea+=d*1.3;
 if(d>.02&&g!==1)for(const p of PKT.coast){const s=(p.m3o.v===4?.18:.55)*d;c7Move(p,-s,0);if(p.x<-330)c7Move(p,1560,0)}for(const t of PKT.trees||[]){t.x=t.co.x+t.ox;t.tx=Math.max(0,Math.min(MW-1,t.x/TW|0))}
 if(g===1&&fr()<dt*3)parts.push({x:460+(((T*.7)|0)%3)*72,y:20,vx:5+fr()*4,vy:-10,t:0,life:2.6,c:'#b8b4ac',s:2.4,g:-3});if(PKT.flash>0)PKT.flash-=dt*3;if(g===2&&fr()<dt*.07){PKT.flash=1;later(.5+fr(),()=>{noise(1.4,.16,180);tone(52,1.6,'sawtooth',.05,34)})}
 if(cutscene||dlg||combat||fadeT>0)return;const L=PKSAY[g];while(PKT.said<L.length&&PKT.t>L[PKT.said][0]){const[,w,t]=L[PKT.said++];if(!(g===0&&PKT.hauls>=3)&&!(g===2&&PKT.pump>=4))cartBark(w,t,3.8)}
 if(g===0&&PKT.hauls<3&&PKT.t>40){PKT.t=26;PKT.hauls++;const m=c7N('pkmate');if(m)swing(m,-1,0,2);pkSail(PKT.hauls);if(PKT.hauls>2)pkUp(0)}
 if(g===1&&PKT.t>56&&!PKT.bell){PKT.bell=1;tone(880,1.2,'triangle',.12,870);tone(1320,.8,'sine',.05);later(1.4,()=>{if(pkOn())pkNext()})}
 if(g===2&&PKT.pump<4&&PKT.t>38){PKT.t=24;const m=c7N('pilotc');if(m)swing(m,1,0,2);pkPump(1)}
 if(g===3&&PKT.t>12&&!PKT.bell){PKT.bell=1;pkSeven()}});
function pkHaul(){if(pkLeg()!==0||PKT.hauls>2)return'It is made fast.';PKT.hauls++;PKT.t=Math.min(PKT.t,14);swing(P,0,1,2);later(.25,()=>{pkSail(PKT.hauls);SFX.bump()});if(PKT.hauls>2)later(1,()=>pkUp(1));return['Your heels slide. It gives an arm\'s length.','It gives two.','The whole coast starts to move.'][PKT.hauls-1]}
function pkUp(me){cartBark('packetp',me?'That\'ll do. You can stay.':'Never mind. It\'s up.',3.2);later(3,()=>{if(pkOn()&&!dlg)story([['packetp','Is that a drawing of Rauth? Who did that? A child?']],()=>pkDraw(1,()=>story([['pkmate','Give me that.']],()=>pkDraw(2,()=>later(1.4,pkNext)))))})}
function pkPump(auto){if(pkLeg()!==2||PKT.pump>3)return'It sucks air. She is dry.';PKT.pump++;PKT.t=Math.min(PKT.t,24);if(!auto)swing(P,0,-1,2);const p=c7P('pkpump');if(p){rwLook(p,1);later(.35,()=>pkOn()&&rwLook(p,0))}noiseF(.5,.14,'bandpass',520,.8);noiseF(.7,.1,'lowpass',900,.7,.3);PKT.wet=1-PKT.pump/4;for(let i=0;i<14;i++)parts.push({x:TX(18)+8,y:FY(14)+2,vx:10+fr()*24,vy:-10-fr()*20,t:0,life:.7,c:'#bfe4f0',s:1.6,g:120});
 if(PKT.pump>3)later(1.2,()=>{if(!pkOn())return;const n=c7N('pilotc');story([['pilotc','There. Now. Rauth.']],()=>pkDraw(5,()=>story([['pkhand','That\'s not him.']],()=>pkDraw(6,()=>later(1.2,pkNext)))))});return['It coughs, and gives you the sea back.','And again.','The boards are showing.','She lifts.'][PKT.pump-1]}
function pkSeven(){cutscene='c6';C6.cam=[19,11];story([['tock','They can\'t all be right.'],['pkmate','One more. There\'s a bit of room by the edge.']],()=>pkDraw(7,()=>story([['narr','Seven of him. The smallest one wears a hat.',()=>{C6.m=7;c6Show(pkPaper,{w:160,h:124,s:3,top:'6%'});C6.t=9}],['tock','I hope it\'s that one.']],()=>{c6Hide();cutscene=null;C6.cam=null;later(1,()=>pkNext())})))}
// ---------- one day to the next ----------
const pkGo=n=>{flags.c7leg=n;const L=PKLEG[n];c7Days(L.n,L.h);for(const h of party)h.hp=Math.max(h.hp,Math.ceil(h.max*.8));MAPS.packet.rows=pkRows(n);MAPS.packet.sub=L.sub;loadMap('packet',n===1?'rail':'start')};
{const f=loadMap;loadMap=function(id,...a){if(id==='packet'){const n=pkLeg();MAPS.packet.rows=pkRows(n);MAPS.packet.sub=PKLEG[n].sub}return f(id,...a)}}
function c7Aboard(){SFX.stairs&&SFX.stairs();c7Black(()=>pkGo(0))}
function pkNext(){if(PKT.busy||!pkOn())return;PKT.busy=true;for(let i=0;i<9&&dlg;i++)closeDlg();const n=pkLeg()+1;if(n<4){c7Black(()=>pkGo(n));return}c7Black(()=>{flags.packet=1;flags.linnBack=1;flags.c7leg=0;c7Days(1,8);loadMap('ferrymoor','quay');autoSave()})}
// once he knows the way it is only a boat
function c7Sail2(to){c7Black(()=>{c7Days(to==='ferrymoor'?14:14,8);loadMap(to,'quay');autoSave()})}
Object.assign(FL,{pkpin:{n:'The Great Line',d:()=>pkLeg()===0&&PKT.hauls<3?'It is thicker than your wrist. The sail is on the other end of it.':'Made fast.',acts:[{n:'Haul',r:'safe',w:'one action',renew:1,cond:()=>pkLeg()===0&&PKT.hauls<3,no:'It is made fast.',f:()=>pkHaul()}]},
 pkpump:{n:'The Pump',d:()=>pkLeg()===2&&PKT.pump<4?'The handle is wet and the deck is wetter.':'It has a crack in it, bound with somebody\'s belt.',acts:[{n:'Pump',r:'safe',w:'one action',renew:1,cond:()=>pkLeg()===2&&PKT.pump<4,no:'She is dry.',f:()=>pkPump()}]},
 pkhouse:{n:'The Deckhouse',d:()=>'Six bunks and a stove. You have the one under the leak.',acts:[]},pkmast:{n:'The Mast',d:()=>'One tree, a long time ago.',acts:[]},pkhatch:{n:'The Hold',d:()=>'Salt, and things that wish they were not packed in salt.',acts:[]},pktill:{n:'The Tiller',d:()=>'You are not asked.',acts:[]},pkcapstan:{n:'The Capstan',d:()=>'For the anchor. It takes four, or one and a lot of swearing.',acts:[]}});
