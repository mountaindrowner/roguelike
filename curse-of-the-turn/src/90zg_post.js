// ================= C06, The wrong side of winter: what the chapter shares, and the sorting house =================
// Over the edge of the well. Three rungs down it is still Tumbledown; four rungs down snow falls up his sleeve, and there is an
// iron door in the wall with a letter slot. Behind it the old postal walk ends at a sorting house under the pines, with two iron
// doors. One goes home. Tess and Nell chalk it from their side, he chalks it from his, and it stays open for good.
// flags.win: 1 he has been through the well. flags.winDoor: the door is chalked.
const C6={fr:[],ov:[],gr:[],img:null,fn:null,iv:0,t:0,m:0,cam:null};
const c6On=id=>!!cur&&cur.id===id&&state==='play';
function c6Frame(dt){for(const f of C6.fr)f(dt)}
// painted on the ground itself, under everything that stands
function c6Ground(){for(const f of C6.gr)f()}
function c6Over(){for(const f of C6.ov)f()}
const c6Cam=()=>cutscene==='c6'&&C6.cam?{rx:C6.cam[0],ry:C6.cam[1]}:null;
// a picture held up in the middle of the screen: down the well, a page, a mirror. draw(rect, t, g) paints it a few times a second
function c6Show(draw,o){o=o||{};const W=o.w||96,H=o.h||96;if(!C6.img){const c=document.createElement('canvas');c.id='c6img';document.body.appendChild(c);C6.img=c;c.style.opacity=0;requestAnimationFrame(()=>{c.style.opacity=1})}
  const c=C6.img;if(c.width!==W||c.height!==H){c.width=W;c.height=H}c.style.cssText='position:fixed;left:50%;top:'+(o.top||'15%')+';transform:translateX(-50%);z-index:6;height:min('+(H*(o.s||3))+'px,46vh,'+Math.round(86*H/W)+'vw);aspect-ratio:'+W+'/'+H+';image-rendering:pixelated;border-radius:'+(o.round||'4px')+';box-shadow:0 0 0 4px #3a342c,0 0 0 7px #1c1814,0 14px 40px rgba(0,0,0,.75)'+(o.dark?',0 0 0 3000px rgba(5,5,9,'+o.dark+')':'')+';pointer-events:none;transition:opacity .4s;opacity:1';
  C6.fn=draw;C6.t=0;const step=()=>{if(!C6.img||!C6.fn)return;const g=C6.img.getContext('2d');C6.t+=.09;C6.fn((x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)},C6.t,g)};if(C6.iv)clearInterval(C6.iv);C6.iv=setInterval(step,90);step()}
function c6Hide(){if(C6.iv)clearInterval(C6.iv);C6.iv=0;C6.fn=null;if(C6.img){C6.img.remove();C6.img=null}}
// drawing for those pictures: rounded limbs with an outline, a body and a lit edge
function c6Limb(g,pts,w,cols,o){o=o||{};const D=(ww,c,dx,dy)=>{g.strokeStyle=c;g.lineWidth=ww;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(pts[0][0]+dx,pts[0][1]+dy);if(pts.length===2)g.lineTo(pts[1][0]+dx,pts[1][1]+dy);else for(let i=1;i<pts.length-1;i++){const e=i===pts.length-2?pts[i+1]:[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];g.quadraticCurveTo(pts[i][0]+dx,pts[i][1]+dy,e[0]+dx,e[1]+dy)}g.stroke()};if(!o.bare)D(w+2.4,cols[0],0,0);D(w,cols[1],0,0);D(w*.55,cols[2],-w*.12,-w*.2);if(cols[3])D(Math.max(1,w*.16),cols[3],-w*.16,-w*.32)}
const C6SKIN=['#4a2818','#b87a54','#d49a70','#edbf96'],C6SLV=['#1e1612','#5a4a3e','#74624e','#8e7a62'];
// his right hand, a pen in it, the point at x,y
function c6Hand(g,x,y,o){o=o||{};const p=(a,b)=>[x+a,y+b];c6Limb(g,[p(74,84),p(52,58)],40,C6SLV);c6Limb(g,[p(50,55),p(38,40)],27,C6SKIN);c6Limb(g,[p(44,50),p(30,46),p(20,40)],10,C6SKIN);c6Limb(g,[p(42,42),p(26,36),p(16,30)],10,C6SKIN);
  if(o.pen!==0){g.strokeStyle='#14101a';g.lineWidth=4.4;g.lineCap='round';g.beginPath();g.moveTo(...p(2,-2));g.lineTo(...p(26,-34));g.stroke();g.strokeStyle='#2e4a80';g.lineWidth=3;g.beginPath();g.moveTo(...p(6,-7));g.lineTo(...p(26,-34));g.stroke();g.strokeStyle='#7a9cd8';g.lineWidth=.9;g.beginPath();g.moveTo(...p(6.4,-9));g.lineTo(...p(25,-34));g.stroke();g.fillStyle='#e0b860';g.beginPath();g.moveTo(x,y);g.lineTo(...p(3,-6));g.lineTo(...p(7,-3));g.fill()}
  c6Limb(g,[p(40,34),p(24,14),p(9,-3)],10,C6SKIN);c6Limb(g,[p(36,46),p(16,26),p(8,8)],10.5,C6SKIN);g.fillStyle='#f6d4b4';g.beginPath();g.ellipse(x+8.6,y+9,2.4,3.2,-.5,0,6.3);g.fill()}
// a low rounded heap: drifts, spoil, a sleeping fox's bank
function c6Dome(M,tex,x,z,rx,rz,h,o){const N=10,R=4,ref=[x,-6,z],P=(i,j)=>{const a=j/N*6.2832,u=i/R,r=Math.cos(u*1.5708),w=1+.12*Math.sin(j*2.3+rx);return[x+Math.cos(a)*rx*r*w,h*Math.sin(u*1.5708),z+Math.sin(a)*rz*r*w]};
  for(let i=0;i<R;i++)for(let j=0;j<N;j++)b3Q(M,tex,P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j),rx*.7,h/R+3,Object.assign({ref,ol:false},o||{}))}
const c6Snd={latch(){noise(.09,.2,1900);tone(190,.12,'square',.06,90);noise(.3,.08,500,.08)},iron(){noise(.5,.14,420);tone(84,.7,'sawtooth',.06,58);noise(.12,.2,1500,.5)},chalk(){for(let i=0;i<3;i++)noiseF(.09,.06,'bandpass',4200,1.4,i*.14)},knock(){tone(410,.22,'triangle',.09,330);tone(820,.12,'sine',.05,700);noise(.04,.14,2400)}};
// one remark called over someone's head, by a name that is only a name
const c6Bark=(nm,t,life)=>toast(nm.toUpperCase(),t,'',life||4.5);

// ---------- the errand north ----------
QUESTS.north={n:'The Wrong Side of Winter',main:1,st:[
 {t:'Go over the edge of the well.',auto:()=>flags.win},
 {t:'Follow the yellow mittens.',auto:()=>flags.rimeSeen},
 {t:'Rimehollow. Find a room for the night.',auto:()=>flags.rimeNight},
 {t:'Take the mail rail up to the Wolfgate.',auto:()=>flags.gateSeen},
 {t:'The Wolfgate shuts a little with every step. Something is knocking under Frostbell.',auto:()=>flags.bellSeen},
 {t:'Frostbell. Her rope is cut.',auto:()=>flags.bellOnce},
 {t:'Open the shutters. Hold the aisle. Let her ring it.',auto:()=>flags.bellWon},
 {t:'Sign for it.',auto:()=>flags.named},
 {t:'The marked door home stays open.'}]};
const c6Live=()=>!!flags&&Q('north')>=0;
{const f=questTick;questTick=function(){if(flags&&lwAfter()&&qs.north==null&&!questBusy&&!LWS.loop&&cutscene!=='lw'){qs.north=0;toast('NEW OBJECTIVE',QUESTS.north.st[0].t,'gold',5.5)}return f.apply(this,arguments)}}
{const f=renderQuestHud;renderQuestHud=function(){f();const e=$('quest');if(!e||!c6Live()||tutText())return;const q=QUESTS.north;e.innerHTML='<b>'+q.n+'</b>'+esc(stepText(q.st[Q('north')]))}}
{const f=mainGoal;mainGoal=function(){if(!c6Live())return f();switch(Q('north')){case 0:return{map:'town',x:19,y:11,label:'The well'};case 1:case 2:return flags.rimeSeen?{map:'rimeschool',label:'The school'}:{map:'rimehollow',label:'Rimehollow'};case 3:return{map:'wolfgate',label:'The Wolfgate'};case 4:case 5:case 6:return{map:'frostbell',label:'Frostbell Monastery'};case 7:return{map:'dispatch',label:'The Dispatch Room'}}return null}}
{const f=goalPoint;goalPoint=function(){const r=f();if(r||!c6Live())return r;const g=mainGoal();return g&&cur&&cur.id==='town'&&g.map!=='town'?{x:19,y:11,label:g.label,via:'the well'}:r}}
{const f=tockHint;tockHint=function(){if(!c6Live()||Q('north')>=QUESTS.north.st.length-1)return f();story([['tock','Our big job: '+stepText(QUESTS.north.st[Q('north')])],['tock','Press J for the journal, I for the party, M for the map.']])}}

// ---------- cold rooms: a stone house in the snow is lit by the snow. C6.cold: lights that belong to the place, [x,h,z,reach,colour] ----------
const C6COLD=new Set(['sorting']);
{const f=b3LightNow;b3LightNow=function(){const L=f();if(!cur||!C6COLD.has(cur.id)||!rmReady())return L;const w=L.day;return Object.assign({},L,{c:b3mix([.12,.16,.26],[.32,.38,.46],w),a:b3mix([.36,.42,.58],[.5,.56,.68],w),key:'c'+L.key})}}
{const f=b3Lamps;b3Lamps=function(todo){const L=f(todo);if(!cur||!C6.cold||C6.cold.of!==cur.id||!L)return L;const cx=C3.tx,cz=C3.ty*B3.k;for(const q of C6.cold)L.push({p:[q[0],q[1],q[2],q[3]],c:q[4],d:Math.hypot(q[0]-cx,q[2]-cz)*.7});return L.sort((a,b)=>a.d-b.d).slice(0,12)}}
const c6Cold=(id,L)=>{C6.cold=L.map(([tx,ty,h,dz,r,c])=>[TX(tx),h,FY(ty)*B3.k+dz,r,c]);C6.cold.of=id};

// ---------- paint ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 b3Tex('c6_snow',B(32,32,901,({F,P,R})=>{F(0,0,32,32,'#e2eaf4');for(let i=0;i<120;i++)P((R()*32)|0,(R()*32)|0,R()<.5?'#d2deec':'#f4f8fe');for(let i=0;i<14;i++){const x=(R()*32)|0,y=(R()*32)|0;P(x,y,'#ffffff');P(x+1,y,'#ffffff')}}),1);
 b3Tex('c6_ice',B(32,32,902,({F,P,R,g})=>{F(0,0,32,32,'#a8cce0');for(let i=0;i<70;i++)P((R()*32)|0,(R()*32)|0,R()<.5?'#94bcd6':'#c4e2f0');g.strokeStyle='#e8f8ff';g.lineWidth=1;for(let i=0;i<5;i++){const x=R()*32;g.beginPath();g.moveTo(x,0);g.lineTo(x-8+R()*16,32);g.stroke()}}),1);
 b3Tex('c6_brass',B(16,16,903,({F,P,R})=>{F(0,0,16,16,'#b08a3c');F(0,0,16,2,'#e4c270');F(0,13,16,3,'#7a5a22');for(let i=0;i<14;i++)P((R()*16)|0,(R()*16)|0,R()<.5?'#c8a454':'#94702e')}),1);
 b3Tex('c6_cop',B(16,16,904,({F,P,R})=>{F(0,0,16,16,'#a8603c');F(0,0,16,2,'#d8926a');F(0,13,16,3,'#6a3822');for(let i=0;i<12;i++)P((R()*16)|0,(R()*16)|0,R()<.4?'#5e9a84':'#bc7450')}),1);
 b3Tex('c6_cream',B(16,16,905,({F,P,R})=>{F(0,0,16,16,'#e8e2d2');for(let i=0;i<22;i++)P((R()*16)|0,(R()*16)|0,R()<.5?'#d8d0bc':'#f4f0e4')}),1);
 b3Tex('c6_yel',B(8,8,906,({F,P,R})=>{F(0,0,8,8,'#e8bc34');for(let y=0;y<8;y+=2)for(let x=(y>>1)%2;x<8;x+=2)P(x,y,'#c4921e');for(let i=0;i<5;i++)P((R()*8)|0,(R()*8)|0,'#f8dc70')}),1);
 b3Tex('pst_door',B(26,46,907,({F,P})=>{F(0,0,26,46,'#4c525e');F(0,0,26,1,'#7c8494');F(0,0,1,46,'#6a7282');F(25,0,1,46,'#2a2e38');for(const y of[3,20,40]){F(0,y,26,3,'#3a404c');F(0,y,26,1,'#6a7282');for(let x=3;x<26;x+=5)P(x,y+1,'#a8b0c0')}F(7,25,12,5,'#c89a42');F(7,25,12,1,'#f0d080');F(9,27,8,1,'#1a120a');for(let i=0;i<9;i++)P(3+(i*11)%20,8+(i*7)%30,'#7a4a34');F(21,30,3,4,'#c89a42')}));
 b3Tex('pst_bent',B(26,46,908,({F,P,R})=>{F(0,0,26,46,'#424854');for(const y of[3,20,40]){F(0,y,26,3,'#323844');for(let x=3;x<26;x+=5)P(x,y+1,'#8a92a2')}for(let i=0;i<30;i++)P((R()*26)|0,(R()*46)|0,'#6e4432');F(6,9,13,20,'#363c48');F(7,10,11,17,'#2a303a');F(9,12,6,11,'#22262e');F(7,34,12,5,'#8a6a34')}));
 // through the door: the bottom of the well, a round of daylight, and somebody kneeling over it
 b3Tex('pst_view',B(26,46,909,({F,P,R,g})=>{F(0,0,26,46,'#2a2830');for(let y=0;y<46;y+=5)for(let x=(y%2)*4-4;x<26;x+=8){F(x,y,7,4,['#4a4650','#565058','#403c46'][(R()*3)|0]);F(x,y,7,1,'#6a6470')}g.fillStyle='#ffe2a0';g.beginPath();g.ellipse(13,9,11,8,0,0,6.3);g.fill();g.fillStyle='#fff4d0';g.beginPath();g.ellipse(13,7,8,5,0,0,6.3);g.fill();
   F(4,13,18,3,'#8a8478');F(4,13,18,1,'#b0a898');F(9,3,8,13,'#3a2618');F(10,4,6,11,'#7a5434');F(10,4,6,3,'#94683e');F(10,11,6,4,'#5a3a22');for(const[x,y]of[[11,5],[14,5],[11,8],[14,8],[12,12],[14,13]])P(x,y,'#d8c8a0');F(9,0,8,4,'#4a6a4e');F(3,20,2,26,'#6a4a2e');F(21,20,2,26,'#6a4a2e');for(let y=22;y<46;y+=6)F(3,y,20,2,'#8a6440')}));
 b3Tex('pst_far',B(26,46,910,({F,P,R})=>{F(0,0,26,46,'#c8d6e6');for(let i=0;i<120;i++)P((R()*26)|0,(R()*46)|0,R()<.5?'#e8f0fa':'#a8bace');for(let i=0;i<7;i++){const x=(R()*22)|0,y=10+((R()*34)|0);F(x,y,4,3,'#6a6e78');F(x,y,4,1,'#eaf2fc')}}));
 b3Tex('pst_crack',B(40,60,911,({g,F,R})=>{g.clearRect(0,0,40,60);let x=20;const L=[];for(let y=0;y<60;y+=3){x+=(R()-.5)*9;x=Math.max(8,Math.min(32,x));L.push([x,y])}for(const[w,c]of[[7,'rgba(90,170,255,.28)'],[4,'#5aa8f0'],[2,'#c8ecff'],[1,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}g.strokeStyle='#9cd0ff';g.lineWidth=1;for(const i of[5,9,14]){const p=L[i];g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+(R()<.5?-9:9),p[1]+5);g.stroke()}}));
 b3Tex('pst_pig',B(48,32,912,({F,R})=>{F(0,0,48,32,'#5a3c26');for(let y=0;y<4;y++)for(let x=0;x<6;x++){const X=x*8+1,Y=y*8+1;F(X,Y,6,6,'#1e130c');const n=R();if(n<.62){const h=2+((R()*3)|0);F(X+1,Y+6-h,4,h,['#e4dac0','#d8ccae','#c8d4dc','#ecdcb8'][(R()*4)|0]);if(R()<.5)F(X+3,Y+6-h,1,1,'#a83a30')}F(X,Y+6,6,1,'#8a6440')}F(0,0,48,1,'#8a6440')}));
 b3Tex('pst_drw',B(12,8,913,({F})=>{F(0,0,12,8,'#6a4c1e');F(1,1,10,6,'#c89c48');F(1,1,10,1,'#f0d488');F(1,6,10,1,'#94702e');F(3,2,6,2,'#efe6cc');F(5,5,2,1,'#5a4018')}));
 b3Tex('pst_plate',B(26,8,914,({F})=>{F(0,0,26,8,'#2a4a7a');F(1,1,24,6,'#f0ead8');for(let x=4;x<22;x+=4)F(x,3,3,2,'#2a4a7a')}));
 }}
Object.assign(B3MAT,{c6_brass:1,c6_cop:1,pst_door:1,pst_bent:1,pst_drw:1,pst_crack:3,c6_ice:2});

// ---------- models ----------
// an iron door in a stone frame, set into the back wall. v: 1 open, 2 chalked, 4 a hand comes through with the chalk
function pstFrame(M,x,b,sign){for(const s of[-1,1]){kbx(M,'stoneD',x+s*17,b+3,7,6,0,52);kbx(M,'p_iron',x+s*13.6,b+4,1.4,3,0,47)}kbx(M,'stone',x,b+3.5,44,7,50,57);kbx(M,'stoneD',x,b+6,32,8,0,1.4);if(sign)p3Q(M,'pst_plate',[x-13,58.5,b+3],[x+13,58.5,b+3],[x+13,66,b+3],[x-13,66,b+3],{ref:[x,60,b-9],ol:false})}
const pstMitt=(M,x,h,z,s)=>{s=s||1;const o={sh:1.55};kbx(M,'c6_yel',x,z,4.4*s,2.6*s,h,h+5.4*s,o);kbx(M,'c6_yel',x+2.8*s,z,1.8*s,2*s,h+1.6*s,h+4*s,o);kbx(M,'c6_cream',x,z,4.8*s,3*s,h+5.4*s,h+7*s,{sh:1.3})};
ktMore({
 pstdoor:{n:'An iron post door',g:'The north',big:1,vs:8,f(M,{x,z,v}){const b=z-21,open=v&1;M.ref=[x,24,b-9];pstFrame(M,x,b,1);
   if(open){p3Q(M,'pst_view',[x-13,1,b+1],[x+13,1,b+1],[x+13,47,b+1],[x-13,47,b+1],{ref:[x,20,b-9],sh:1.25,ol:false});const a=1.12,ex=x-13+Math.cos(a)*26,ez=b+3+Math.sin(a)*26;for(const[o,s]of[[0,1],[1.8,-1]])p3Q(M,'pst_door',[x-13+o,1,b+3],[ex+o,1,ez],[ex+o,47,ez],[x-13+o,47,b+3],{ref:[x-13-20*s,20,b+20]});kbx(M,'p_iron',ex+.8,ez,2,2,1,47)}
   else p3Q(M,'pst_door',[x-13,1,b+3.4],[x+13,1,b+3.4],[x+13,47,b+3.4],[x-13,47,b+3.4],{ref:[x,20,b-9]});
   if(v&2){for(const[a,h]of[[0,31],[2,28],[0,25]])kbx(M,'c6_cream',x+17+a,b+6.3,4.6,.5,h,h+1.1);for(let i=0;i<5;i++)kbx(M,'c6_cream',x-19+i*1,b+6.3,1.1,.5,25+i*1.4,26.2+i*1.4);for(let i=0;i<4;i++)kbx(M,'c6_cream',x-14.8-i*.2,b+6.3,1,.5,25+i*2,27+i*2)}
   if(v&4){p3Beam(M,'p_cloth',[x+4,26,b+1],[x+6,27,b+13],4);kbx(M,'p_straw',x+6.4,b+15,3.6,3.6,25.4,28.8,{});kbx(M,'c6_cream',x+6.4,b+18.5,1.4,4,27,28.4)}
   }},
 pstslide:{n:'A door, stove in',g:'The north',big:1,f(M,{x,z}){const b=z-21;M.ref=[x,24,b-9];pstFrame(M,x,b,1);p3Q(M,'pst_far',[x-13,1,b+1],[x+13,1,b+1],[x+13,47,b+1],[x-13,47,b+1],{ref:[x,20,b-9],ol:false,sh:.8});
   for(const[o,s]of[[0,1],[-2,-1]])p3Q(M,'pst_bent',[x-14,2,b+16+o],[x+9,5,b+25+o],[x+12,46,b+8+o],[x-9,49,b+5+o],{ref:[x,24,b+(s>0?-20:50)]});
   c6Dome(M,'c6_snow',x+2,b+16,26,16,19);c6Dome(M,'c6_snow',x-17,b+26,16,10,8);c6Dome(M,'c6_snow',x+18,b+28,15,10,10);
   for(const[a,c,s,h]of[[-8,31,7,2],[12,33,9,0],[-20,30,5,2],[4,24,6,13],[22,34,5,0]]){kbx(M,'stoneD',x+a,b+c,s+2,s,h,h+s*.8);kbx(M,'c6_snow',x+a,b+c-.6,s+1,s-1,h+s*.8,h+s*.8+1.2)}
   p3Beam(M,'p_bark',[x-15,3,b+34],[x+2,24,b+12],3.4);p3Beam(M,'p_bark',[x-9,11,b+27],[x-15,18,b+30],1.6)}},
 pstrack:{n:'A sorting rack',g:'The north',big:1,f(M,{x,z}){const b=z-21;M.ref=[x,30,b-9];kbx(M,'wood',x,b+4,86,8,0,3);for(const s of[-1,1]){kbx(M,'wood',x+s*42.5,b+4,3,9,0,66);kbx(M,'wood',x+s*14,b+4,2,8.4,28,64)}for(const c of[-28.5,0,28.5])p3Q(M,'pst_pig',[x+c-13.5,30,b+7.6],[x+c+13.5,30,b+7.6],[x+c+13.5,63,b+7.6],[x+c-13.5,63,b+7.6],{ref:[x,30,b-9],ol:false});kbx(M,'woodL',x,b+4,88,10,63,66);
   kbx(M,'woodL',x,b+13,84,16,24,27);for(const s of[-1,1])for(const q of[8,19])kbx(M,'wood',x+s*39,b+q,3,3,0,24);kbx(M,'wood',x,b+18,78,2,9,12);
   kbx(M,'p_paper',x-24,b+14,8,6,27,29.6,{});kbx(M,'p_paper',x-23,b+13.6,7,5,29.6,31,{});kbx(M,'p_iron',x-6,b+14,5,5,27,28.4);kbx(M,'c6_brass',x-6,b+14,1.4,1.4,28.4,35);kbx(M,'wood',x-6,b+14,3,3,35,38);kbx(M,'p_sack',x+29,b+13,13,10,27,35);kbx(M,'c6_brass',x+12,b+14,9,4,27,28.6);
   for(const s of[-1,1])kbx(M,'c6_snow',x+s*30,b+3,16,6,66,67.4)}},
 pstwalk:{n:'Brass lines, and the crack',g:'The north',big:1,vs:1,f(M,{x,z}){const b=z-21;M.ref=[x,30,b-9];
   p3Q(M,'pst_crack',[x-20,4,b+1.6],[x+20,4,b+1.6],[x+20,74,b+1.6],[x-20,74,b+1.6],{ref:[x,30,b-9],ol:false,sh:1.7});
   for(const h of[70,74.5]){kbx(M,'c6_brass',x-105,b+3,206,1.6,h,h+1.6);for(let i=0;i<6;i++)kbx(M,'p_iron',x-200+i*38,b+3,3,3.4,h-1.4,h+3)}
   p3LogX(M,'c6_cop','soot',x-208,x-96,83,b+5,4);p3LogX(M,'c6_cop','soot',x-74,x-3,83,b+5,4);p3LogX(M,'soot',null,x-97,x-73,82,b+4,3);for(const s of[-1,1])kbx(M,'c6_brass',x-85+s*12,b+5.4,3,9.6,78,88);for(let i=0;i<5;i++)p3Beam(M,'c6_brass',[x-93+i*4,79,b+8],[x-90+i*4,87,b+8],.8)}},
 pstdraw:{n:'Return drawers',g:'The north',big:1,vs:3,f(M,{x,z,v}){const b=z-20,c=b+6;M.ref=[x,20,b-9];kbx(M,'wood',x,c,33,12,0,41);kbx(M,'woodL',x,c,36,14,41,43.6);kbx(M,'wood',x,c,35,13.4,0,3);
   for(let r=0;r<4;r++)for(let i=0;i<3;i++){const X=x-10.4+i*10.4,h=4.4+r*9;if(v&&r===2&&i===1){kbx(M,'soot',X,c+6.1,9,.4,h,h+7.6);kbx(M,'c6_brass',X,c+10,9,9,h,h+1);for(const s of[-1,1])kbx(M,'c6_brass',X+s*4.2,c+10,.9,9,h,h+6);p3Q(M,'pst_drw',[X-4.8,h,c+14.8],[X+4.8,h,c+14.8],[X+4.8,h+7.6,c+14.8],[X-4.8,h+7.6,c+14.8],{ref:[X,h,c]});if(v===2){kbx(M,'c6_cream',X-1,c+10,4,8,h+1,h+9.4);kbx(M,'p_cloth',X-1,c+10,4.4,8.4,h+7.4,h+9.6)}continue}
     p3Q(M,'pst_drw',[X-4.8,h,c+6.4],[X+4.8,h,c+6.4],[X+4.8,h+7.6,c+6.4],[X-4.8,h+7.6,c+6.4],{ref:[X,h,b-9]})}
   kbx(M,'p_iron',x-11,c,4,4,43.6,44.6);kcandle(M,x-11,c,44.6);kbx(M,'p_paper',x+7,c,8,6,43.6,44.6)}},
 pstmitts:{n:'A box of odd mittens',g:'The north',f(M,{x,z}){const c=z-8;for(const s of[-1,1]){kbx(M,'planks',x+s*9,c,1.6,13,0,9);kbx(M,'planks',x,c+s*6,19,1.6,0,9)}kbx(M,'c6_yel',x,c,16,11,1,6);pstMitt(M,x-4,5.4,c+1);pstMitt(M,x+4,5,c-2,.9);kbx(M,'c6_yel',x+1,c+3,4,3,6,8)}},
 pstlan:{n:'A wall lantern',g:'The north',f(M,{x,z}){const b=z-21;kbx(M,'p_iron',x,b+1,3,2,44,52);p3Beam(M,'p_iron',[x,51,b+1],[x,51,b+10],1.4);kbx(M,'p_iron',x,b+10,7,7,46,47.4);kbx(M,'p_iron',x,b+10,8,8,38,39.4);kbx(M,'winS',x,b+10,5.4,5.4,39.4,46,{sh:2.2});p3Tip(M,'p_iron',x,b+10,7,47.4,51);(M.fire||(M.fire=[])).push([x,40,b+18])}},
 pstcoats:{n:'Porters\' coats',g:'The north',big:1,f(M,{x,z}){const b=z-21;kbx(M,'woodL',x,b+1.6,46,2.4,50,54);[['p_cloth',-16,0],['p_sack',-4,1],[null,8,2],['p_cloth',18,3]].forEach(([t,a,i])=>{kbx(M,'c6_brass',x+a,b+3.4,1.6,3,50.6,52.4);if(!t)return;kbx(M,t,x+a,b+4.4,9,4,24+i*2,46);kbx(M,t,x+a,b+4.4,6,3.6,46,49.6);for(const s of[-1,1])kbx(M,t,x+a+s*5.6,b+4.4,2.6,3.4,28+i*2,45);kbx(M,'c6_yel',x+a+(i%2?5.6:-5.6),b+4.8,2.8,3,24.4+i*2,28+i*2)});kbx(M,'woodL',x,b+8,44,9,8,10);for(const s of[-1,1])kbx(M,'wood',x+s*19,b+8,2.4,8,0,8);for(const a of[-14,-9,5,10])kbx(M,'p_bark',x+a,b+8.6,3.6,6,0,6)}}});

// ---------- the room ----------
const pstV=()=>flags.winDoor?3:1;
MAPS.sorting={id:'sorting',name:'The Sorting House',sub:'Two doors. One of them goes home.',bio:'inside',indoor:1,tier:2,key:5,wisps:0,
 rows:["####################","####################","#.D.wrrRrr.cl.Ss####","#.............ss####","#...............b..#","#b.................#","#k.............m..k#","##............#...##","###...........######","####...dd...########","#####......#########"],
 legend:{D:{exit:{to:'town',at:'well',label:'Home',lock:()=>flags.winDoor?null:'Not yet. Mark it first, or you will never find it again.'},prop:Object.assign(ktProp('pstdoor',{solid:0,big:1,v:1}).prop,{kind:'pstdoor'})},
  w:ktProp('pstdraw',{big:1}),r:{m:5},R:ktProp('pstrack',{big:1}),c:ktProp('pstwalk',{big:1,solid:0}),l:ktProp('pstlan',{solid:0,lamp:'w',lh:34,r:3}),S:ktProp('pstslide',{big:1}),s:{m:5},b:ktProp('sackpile'),k:ktProp('crates'),m:ktProp('pstmitts'),d:exitTo('hushpine','start')},
 spawns:{start:[7,7],door:[2,3]},firstVisit(){},
 onLoad(){c6Cold('sorting',[[11,2,36,-4,70,[.3,.7,1.5]],[2,2,34,6,46,[1.1,.75,.4]],[14,2,30,4,60,[.4,.55,.8]]]);const p=props.find(p=>p.kind==='pstdoor');if(p&&p.m3o.v!==pstV())rwLook(p,pstV());const d=props.find(p=>p.kind==='pstdraw'),dv=flags.sockIn?2:flags.letter?1:0;if(d&&d.m3o.v!==dv)rwLook(d,dv);if(state==='play'&&!flags.winDoor)later(.7,()=>{if(c6On('sorting')&&!dlg&&!cutscene)pstArrive()})}};
// the floor runs down to the door like a hopper, and there is a bay at the side for what nobody has claimed
RMSET.sorting={H:98,rail:26,low:'stone',up:'rm_panel',post:[1,3.6,11,17.4],beams:1,floor:'flag',win:[],lamps:[],cut:[[1,7],[2,8],[3,9],[12,9],[18,7]],zone:[[16,4,18,7,"board"]]};
INDOOR.sorting={windows:[],lanes:[[7.5,7,7.5,4],[2,3,13,4]]};TONE.sorting=.45;OST_PLACE.sorting='capwood';C3MAPS.add('sorting');
// the floor: square white tiles, most of them cracked, snow trodden in from the broken door
{const f=rmFloor;rmFloor=function(g){f(g);if(cur.id!=='sorting')return;const R=rng(417),F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};g.save();g.beginPath();for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]!==1)g.rect(x*TW,y*TH,TW,TH);g.clip();
  for(let y=0;y<MH*2;y++)for(let x=0;x<MW*2;x++){const X=x*12,Y=y*6,c=['#d8d6cc','#cecbc0','#e0ded6','#c4c2b8'][(R()*4)|0];F(X,Y,12,6,'#6e6c68');F(X,Y,11,5,c);F(X,Y,11,1,'#f2f0ea');if(R()<.07){F(X,Y,11,5,'#5a5854');F(X+2,Y+1,4,2,c)}else if(R()<.5){let a=X+1+((R()*8)|0),b=Y;g.fillStyle='#8a8880';for(let i=0;i<5;i++){g.fillRect(a,b+i,1,1);a+=R()<.5?1:-1}}}
  for(let i=0;i<150;i++){const a=R()*3.2+1.4,r=R()*R()*120,x=14*TW+12+Math.cos(a)*r*1.3,y=3*TH+Math.sin(a)*r*.6;g.globalAlpha=.75*(1-r/130);g.fillStyle=R()<.6?'#eaf1fa':'#cfdceb';g.beginPath();g.ellipse(x,y,3+R()*9,1.5+R()*3,0,0,6.3);g.fill()}g.globalAlpha=1;g.restore()}}

// ---------- down the well ----------
const pstLeft=(()=>{const a=[];for(let i=0;i<40;i++)a.push([hash(i,3),hash(i,7),.5+hash(i,11)]);return a})();
function pstShaft(R,t,g){const m=C6.m;// 0 warm, 1 snow, 2 the door
  const cold=m>0;for(let y=0;y<128;y+=6)for(let x=((y/6)%2)*6-6;x<96;x+=12){const d=Math.abs(x+6-48)/48,k=.5+.5*d,n=hash(x+1,y+(m?200:0)),b=cold?[96+n*24,112+n*24,140+n*26]:[118+n*28,98+n*22,78+n*18],v=(cold?.42:.52)+(1-y/128)*(cold?.18:.5);R(x,y,11,5,'rgb('+b.map(q=>q*k*v+8|0)+')');R(x,y,11,1,'rgba(255,255,255,.08)')}
  if(!cold){const q=g.createRadialGradient(48,0,4,48,0,80);q.addColorStop(0,'rgba(255,226,160,.8)');q.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=q;g.fillRect(0,0,96,128)}
  // the iron rungs, and him on them
  for(let y=((-t*(m===2?0:9))%14+14)%14-14;y<128;y+=14){R(40,y,16,2,cold?'#5a6272':'#5c4a3a');R(40,y,16,1,cold?'#9aa6ba':'#947a5c')}
  if(m===2){const X=60,Y=34;R(X-3,Y-3,34,62,'#3a3e48');R(X-1,Y-1,30,60,'#22262e');for(let y=0;y<58;y++)R(X,Y+y,28,1,y%19<3?'#3e4654':'#565e6c');for(const y of[0,19,38])for(let x=2;x<28;x+=5)R(X+x,Y+y+1,1,1,'#b0b8c8');R(X+7,Y+28,14,6,'#c89a42');R(X+7,Y+28,14,1,'#f4d684');R(X+9,Y+31,10,1,'#140e08');if(Math.sin(t*2)>.4)R(X+9,Y+31,10,1,'#7a5a22')}
  const im=heroImg(P);if(im&&im.width){const w=im.width/(im.px||1)*1.0,h=im.height/(im.px||1);const s=Math.min(1.25,46/h);g.imageSmoothingEnabled=false;g.drawImage(im,48-w*s/2,(m===2?52:46)+Math.sin(t*6)*(m===2?0:1.2),w*s,h*s)}
  if(cold)for(const[a,b,s]of pstLeft){const y=128-((b*128+t*26*s)%136);R(a*96+Math.sin(t*2+b*9)*4,y,s>1?2:1,s>1?2:1,'#ffffff')}}
function pstDown(){if(fadeT>0||cutscene)return;if(party.some(h=>h.down))return say('Not while someone is hurt.');
  if(flags.winDoor){SFX.step&&SFX.step();goMap('sorting','door','ladder');return}
  cutscene='c6';travel=null;C6.m=0;const V=[['A volunteer','A king ought to have two buckets. One looks as if we\'re short.'],['A volunteer','He spills the one. Two, and he spills on both sides.'],['A volunteer','One is a bucket. Two is a procession.']];
  c6Show(pstShaft,{w:96,h:128,round:'46% / 34%',top:'17%'});moveSnd('ladder');V.forEach((v,i)=>later(.8+i*1.9,()=>{if(C6.m===0&&C6.fn===pstShaft)c6Bark(v[0],v[1],5)}));
  story([['narr','Three rungs down the well it is still warm enough to hear the argument over whether a king ought to have two buckets.'],
   ['narr','Four rungs down, snow falls up your sleeve.',()=>{C6.m=1;$('toasts').innerHTML='';flash('#dff0ff',.4);noiseF(1.6,.1,'bandpass',500,.6)}],
   ['tock','It has a letter slot. In a well.',()=>{C6.m=2;c6Snd.iron()}]],()=>{flags.win=1;cutscene=null;c6Snd.latch();pxWant(pxNeeds('sorting'));fadeT=1;fadeFn=()=>{c6Hide();loadMap('sorting','door');autoSave()}})}
// ---------- the marked door ----------
function pstLook(v){const p=props.find(p=>p.kind==='pstdoor');if(p)rwLook(p,v)}
function pstArrive(){cutscene='c6';travel=null;C6.cam=[4.5,4];P.x=P.rx=3;P.y=P.ry=4;turnTo(P,-1,-1);pstLook(1);
  bigText('THE WRONG SIDE OF WINTER','#cfe4ff');tone(196,2.4,'sine',.05);tone(294,2.6,'sine',.035,0,.3);noiseF(2.6,.08,'bandpass',420,.5);
  later(3.2,()=>{if(!c6On('sorting')){cutscene=null;return}
   story([['narr','Through one of the iron doors you can see the sole of Nell\'s boot.'],['nettle','I was watching the well.'],
    ['tess','Chalk. Mark your side, I\'ll mark mine. Then we both know it\'s the same door.',()=>{pstLook(5);SFX.click&&SFX.click()}]],
    ()=>{sfGo('hero',[[2,3]],4,()=>{P.x=2;P.y=3;turnTo(P,1,-1);pstLook(1);swing(P,1,-1,3);c6Snd.chalk();
      later(.75,()=>{swing(P,1,-1,3);c6Snd.chalk();pstLook(3);burst(wx(P)+10,wy(P)-26,'#f0ead8',10,18,30,.8,.5)});
      later(1.7,()=>{pstLook(2);c6Snd.iron();shake(2)});later(2.7,()=>{c6Snd.latch();pstLook(3);flash('#ffe6b0',.22);
       later(.5,()=>story([['nettle','It opens. Wipe your feet when you use it.'],['narr','You can get home.']],()=>{flags.winDoor=1;cutscene=null;C6.cam=null;fov();hud();questTick();renderQuestHud();autoSave()}))})})})})}
// a sitting shut in the middle of it: the door simply gets marked again (onLoad)

// ---------- the well's end of it ----------
MAPS.town.spawns.well=[19,12];MAPS.town.nolane=[...(MAPS.town.nolane||[]),'well'];
{const a=()=>[{n:'Look down',r:'safe',renew:1,f:()=>flags.winDoor?'An iron door, three rungs down. Chalk on the jamb.':'Pine trees, a long way down, and snow.'},{n:flags.winDoor?'Down to the marked door':'Go over the edge',r:'safe',renew:1,f:()=>{later(.15,pstDown);return'Over the edge.'}}],
  g=Object.getOwnPropertyDescriptor(FL.well,'acts').get,d=FL.well.d;Object.defineProperty(FL.well,'acts',{get:()=>flags&&flags.hour_taken?a():g(),configurable:true});
  FL.well.d=function(o){return flags.winDoor?'Dry, and warm for three rungs. There is a chalk mark on the door.':d.call(this,o)}}
// home again: whoever is at the well says so
{const f=loadMap;loadMap=function(id,at){const from=cur&&cur.id,r=f.apply(this,arguments);if(id==='town'&&at==='well'&&from==='sorting'&&state==='play'&&flags.winDoor){turnTo(P,0,1);c6Snd.latch();
   later(.9,()=>{if(!c6On('town')||dlg||combat)return;const n=flags.winHome=(flags.winHome||0)+1;if(flags.lifted&&!flags.reset)return;if(flags.sockSaid||!flags.sock)cartBark('nettle','Shut that. You\'re letting the north in.',4.5);if(n%3===1)later(2.4,()=>{if(c6On('town')&&!dlg)cartBark('tess','The marks match. I look when I wind.',4.5)})})}return r}}
// after the sock
{const n=NPCS.find(n=>n.id==='nettle'),L=[n,NPCS.find(n=>n.id==='lwnell')].filter(Boolean);for(const q of L){const t=q.talk;q.talk=function(){if(flags.sock&&!flags.sockSaid)return{start:'a',a:{who:'nettle',t:'Did it fit?',o:[['It had biscuit in it.','b']]},b:{who:'nettle',t:'That was packing.',do:()=>{flags.sockSaid=1}}};return t.apply(this,arguments)}}}

Object.assign(FL,{pstdoor:{n:'The Marked Door',d:()=>flags.winDoor?'Chalk on the jamb, on both sides. Home.':'Iron, with a brass letter slot. It opens inward.',acts:[]},
 pstslide:{n:'The Other Door',d:()=>'Punched inward by a landslide. The landslide is still standing in it.',acts:[]},
 pstwalk:{n:'Brass Lines',d:()=>'Two brass lines. They disappear through a crack in the hour. A fresh gouge runs up the copper tube, the width of the missing cradle.',acts:[]},
 pstrack:{n:'The Sorting Rack',d:()=>'Every hole has a place written under it. Most of the letters are for one place.',acts:[]},
 pstdraw:{n:'The Return Drawers',d:()=>flags.sock?'Little brass drawers for post sent back. Yours is empty.':'Little brass drawers for post sent back. One still opens on the well side of the crack.',acts:[]},
 pstmitts:{n:'Odd Mittens',d:()=>'Yellow, all of them. None of them a pair.',acts:[]},
 pstlan:{n:'A Lantern',d:()=>'Still burning. Nobody has filled it.',acts:[]}});
SPEAK.nettle=SPEAK.nettle||{name:'Nell',img:()=>{const p=pxGet('nell')||pxGet('nettle');return p?p.idle.se[0]:S.gob[3]}};
// the last card and the last line of the old errand point the right way
{const st=QUESTS.main.st,l=st[st.length-1],f=l.t;l.t=()=>flags.hour_taken&&flags.win?'Chapter One is done. The Hour-Stone has gone north, and so have you.':f()}
