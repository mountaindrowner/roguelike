// ================= C06.3 A face with no name: the dispatch room, a parcel, and his own name on the front of it =================
// The name was chosen before the first battle and nobody has said it since. He finds it by signing for something.
// flags.named: he has signed. From then on the game calls him by it. The parcel stays wrapped until C07.
const DSP={cap:0,vis:0};
{const t0=p3Textures;p3Textures=function(){t0();
 b3Tex('dsp_pic',b3Paint(58,64,961,({g,F,P,R})=>{dspMural(g,58,64,0)}));
 b3Tex('dsp_glass',b3Paint(22,40,962,({F,P,R})=>{for(let y=0;y<40;y++)F(0,y,22,1,b3C('#7c93ac',.75+y/110));for(let i=0;i<9;i++)for(let k=0;k<14;k++)P(((i*5+k)%22),(i*9+13-k+40)%40,'#a8bed4');F(3,4,2,22,'#d0e0f0');for(let i=0;i<30;i++)P((R()*22)|0,(R()*40)|0,'#5a6c84')}));
 b3Tex('dsp_sign',b3Paint(44,8,963,({g,F})=>{F(0,0,44,8,'#c8a03c');F(0,0,44,1,'#f4dc90');F(0,7,44,1,'#7a5a1c');g.fillStyle='#2e2008';g.font='bold 5px Georgia,serif';g.textAlign='center';g.textBaseline='top';g.fillText('REPLACEMENT SEAL',22,1.6,40)}));
 b3Tex('dsp_tray',b3Paint(36,6,964,({g,F})=>{F(0,0,36,6,'#c8a03c');F(0,0,36,1,'#f4dc90');g.fillStyle='#2e2008';g.font='bold 4px Georgia,serif';g.textAlign='center';g.textBaseline='top';g.fillText('TRAVELLING WITNESS',18,1,33)}));
 b3Tex('dsp_holes',b3Paint(48,48,965,({F,P,R})=>{F(0,0,48,48,'#3a2616');for(let y=0;y<6;y++)for(let x=0;x<6;x++){F(x*8+1,y*8+1,6,6,'#160e08');F(x*8+1,y*8+7,6,1,'#7a5432');const q=R();if(q<.6){F(x*8+2,y*8+3+((R()*2)|0),4,4,q<.2?'#e6dcc0':q<.4?'#c8b48c':'#a8b4c4');if(q<.15)F(x*8+3,y*8+4,1,1,'#b83a30')}}}));
 b3Tex('dsp_parcel',b3Paint(16,10,966,({F})=>{F(0,0,16,10,'#b08a58');F(0,0,16,1,'#d0ac78');F(0,4,16,1,'#5e4426');F(7,0,1,10,'#5e4426');F(5,3,5,4,'#d8ac4c');F(6,4,3,2,'#8a6420')}))}}
Object.assign(B3MAT,{dsp_glass:3});
// the wall picture. The same painter does it small on the wall and large in the hand
function dspMural(g,W,H,t){const k=W/58,F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x*k,y*k,w*k,h*k)},E=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x*k,y*k,a*k,b*k,0,0,6.3);g.fill()},Q=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*k,y*k):g.moveTo(x*k,y*k));g.closePath();g.fill()};
 F(0,0,58,64,'#8a6a34');F(1,1,56,62,'#5a4420');F(3,3,52,58,'#2c4468');for(let i=0;i<26;i++)F(4+(i*17)%50,4+(i*23)%30,1,1,i%3?'#6484ac':'#c8d4e0');
 // behind his head: a circle, and twelve marks on it
 E(29,20,17.5,17.5,'#8a6c2c');E(29,20,16,16,'#d8b456');E(29,20,13,13,'#3a5680');for(let i=0;i<12;i++){const a=i*.5236-1.5708;g.strokeStyle='#4e380e';g.lineWidth=(i%3?1:1.8)*k;g.beginPath();g.moveTo((29+Math.cos(a)*13.4)*k,(20+Math.sin(a)*13.4)*k);g.lineTo((29+Math.cos(a)*15.8)*k,(20+Math.sin(a)*15.8)*k);g.stroke()}
 Q([[29,8],[19,16],[17,27],[9,34],[5,54],[53,54],[49,34],[41,27],[39,16]],'#1e1c30');Q([[29,9.6],[20.4,17],[18.6,27],[10.6,35],[7,54],[51,54],[47.4,35],[39.4,27],[37.6,17]],'#4a4468');Q([[29,9.6],[20.4,17],[18.6,27],[10.6,35],[7,54],[20,54],[23,30]],'#6a6490');for(const x of[17,24,35,42])F(x,37,1,17,'#352f50');
 E(29,20.6,6.6,8,'#0e0c18');
 // the sun, in both hands
 const rg=g.createRadialGradient(29*k,40*k,1,29*k,40*k,19*k);rg.addColorStop(0,'rgba(255,226,140,'+(.8+.1*Math.sin(t*2))+')');rg.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=rg;g.fillRect(8*k,20*k,42*k,38*k);for(let i=0;i<12;i++){const a=i*.5236;Q([[29+Math.cos(a-.13)*7,40+Math.sin(a-.13)*7],[29+Math.cos(a)*11.4,40+Math.sin(a)*11.4],[29+Math.cos(a+.13)*7,40+Math.sin(a+.13)*7]],'#f4c850')}E(29,40,7,7,'#fbe08c');E(28,39,4.6,4.6,'#fff4c4');
 for(const s of[-1,1]){Q([[29+s*18,35],[29+s*8,43],[29+s*9,47],[29+s*20,44]],'#3a3454');E(29+s*7.4,44.6,3.6,2.8,'#c49a74');for(let i=0;i<3;i++)E(29+s*(5+i*1.7),42.8-i*.6,1,2,'#dcb48c')}
 // where his name was
 F(9,55.4,40,5.4,'#3a2c14');F(10,56,38,4.2,'#e4ddca');for(let i=0;i<14;i++)F(11+(i*13)%35,56.4+(i*7)%3,2,.7,i%2?'#f4efe0':'#ccc4ac');F(3,3,52,1,'#a8c0dc')}
// ---------- the furniture ----------
ktMore({
 dsppic:{n:'A wall picture',g:'Dispatch',big:1,f(M,{x,z}){const b=z-21;M.ref=[x,50,b-9];kbx(M,'wood',x,b+2,62,3,20,88);p3Q(M,'dsp_pic',[x-29,22,b+3.8],[x+29,22,b+3.8],[x+29,86,b+3.8],[x-29,86,b+3.8],{ref:[x,50,b-9],sh:.92});for(const s of[-1,1]){kbx(M,'p_iron',x+s*24,b+7,2,8,16,18);kcandle(M,x+s*24,b+9,18)}}},
 // the dispatch mirror: a frame with three nicks in it, and a slot. v 1: the seal is in
 dspmir:{n:'The dispatch mirror',g:'Dispatch',big:1,vs:2,f(M,{x,z,v}){const b=z-21;M.ref=[x,40,b-9];kbx(M,'stoneD',x,b+5,40,10,0,14);kbx(M,'stone',x,b+5,44,12,14,17);for(const s of[-1,1]){kbx(M,'c6_brass',x+s*14,b+4,5,6,17,66);p3Tip(M,'c6_brass',x+s*14,b+4,4,66,73)}kbx(M,'c6_brass',x,b+4,33,6,17,22);kbx(M,'wood',x,b+4,46,6,62,73);p3Q(M,'dsp_sign',[x-22,63.6,b+7.4],[x+22,63.6,b+7.4],[x+22,71.6,b+7.4],[x-22,71.6,b+7.4],{ref:[x,40,b-9],sh:1.25});p3Q(M,'dsp_glass',[x-11.5,22,b+3],[x+11.5,22,b+3],[x+11.5,62,b+3],[x-11.5,62,b+3],{ref:[x,40,b-9],sh:v?1.5:1.1});
   for(let i=0;i<3;i++)kbx(M,'soot',x+14.6,b+7.2,2.6,.6,34+i*7,36+i*7);kbx(M,'soot',x,b+7.2,7,.6,18,20.6);if(v){kbx(M,'k_gold',x,b+8.6,5,3,17.4,21.4);p3Beam(M,'p_rope',[x,18,b+10],[x+3,9,b+11],1)}}},
 // the dispatch hatch, its shutter down or up, and the tray. v 0 shut, parcel in the tray · 1 open · 2 open and empty
 dsphatch:{n:'The dispatch hatch',g:'Dispatch',big:1,vs:3,f(M,{x,z,v}){const b=z-21;M.ref=[x,30,b-9];kbx(M,'stone',x,b+3,54,8,54,61);for(const s of[-1,1])kbx(M,'stoneD',x+s*24,b+3,7,7,24,54);kbx(M,'soot',x,b+.8,42,1,26,54);if(v){for(let i=0;i<2;i++)kbx(M,'p_iron',x,b+4,41,2,50+i*2.2,51.6+i*2.2);for(let i=0;i<4;i++){kbx(M,'planks',x-15+i*10,b+2,8,2,27,34+((i*5)%9));kbx(M,'woodL',x-15+i*10,b+3.2,5,1,29,31)}}else for(let i=0;i<7;i++)kbx(M,'p_iron',x,b+4,41,2,26+i*4,29.4+i*4);
   b3Box(M,'planks',x-27,x+27,21,24.6,b,b+17,{top:'woodL'});b3Box(M,'wood',x-27,x+27,0,21,b,b+12,{});for(const a of[-18,0,18])kbx(M,'woodL',x+a,b+12.6,14,1.2,4,17);p3Q(M,'dsp_tray',[x-18,24.8,b+17.4],[x+18,24.8,b+17.4],[x+18,30.8,b+17.4],[x-18,30.8,b+17.4],{ref:[x,28,b],sh:1.25});kbx(M,'c6_brass',x,b+11,37,12,24.6,26);if(v<2){b3Box(M,'dsp_parcel',x-9,x+9,26,34,b+6,b+15,{top:'dsp_parcel'})}}},
 dspholes:{n:'Pigeonholes',g:'Dispatch',big:1,f(M,{x,z}){const b=z-21;M.ref=[x,40,b-9];kbx(M,'wood',x,b+4,52,9,0,20);for(const s of[-1,1])kbx(M,'wood',x+s*25.4,b+4,2.6,9,20,72);kbx(M,'woodL',x,b+4,56,11,71,74);p3Q(M,'dsp_holes',[x-24,20,b+7],[x+24,20,b+7],[x+24,71,b+7],[x-24,71,b+7],{ref:[x,40,b-9],sh:1.15});for(const a of[-13,13]){kbx(M,'woodL',x+a,b+9,22,1.4,3,17);kbx(M,'c6_brass',x+a,b+10,5,1.4,9,11)}}},
 dspdesk:{n:'The dispatcher\'s desk',g:'Dispatch',big:1,vs:2,f(M,{x,z,v}){const c=z-11;for(const[a,d]of[[-20,-7],[20,-7],[-20,7],[20,7]])kbx(M,'wood',x+a,c+d,3,3,0,20);b3Box(M,'planks',x-23,x+23,20,22.6,c-10,c+10,{top:'woodL'});b3Box(M,'wood',x-22,x+22,14,20,c-8,c+8,{});kbx(M,'c6_cream',x-3,c+2,15,10,22.6,23);kbx(M,'c6_brass',x+15,c-3,7,7,22.6,23.6);kbx(M,'soot',x+15,c-3,3.4,3.4,23.6,26);p3Beam(M,'p_bone',[x+15,25,c-3],[x+20,36,c-5],1);kcandle(M,x-17,c-4,22.6);if(v)b3Box(M,'dsp_parcel',x-1,x+17,22.6,30,c-1,c+8,{top:'dsp_parcel'})}}});
MAPS.dispatch={id:'dispatch',name:'The Dispatch Room',sub:'',bio:'inside',indoor:1,tier:3,key:5,wisps:0,
 rows:["###############","###############","#.H.iPi.M.iTi.#","#.............#","#.............#","##.D.........##","###.........###","#####..d..#####","######...######"],
 legend:{H:ktProp('dspholes',{big:1}),i:{m:5},P:ktProp('dsppic',{big:1}),M:ktProp('dspmir',{big:1}),T:ktProp('dsphatch',{big:1}),D:ktProp('dspdesk',{big:1}),d:exitTo('frostbell','door')},
 spawns:{start:[7,6]},firstVisit(){},
 onLoad(){c6Cold('dispatch',[[5,2,40,34,80,[.62,.52,.36]],[3,5,40,2,70,[1,.7,.36]],[8,2,40,10,60,[.35,.55,1]],[11,2,44,16,70,[.9,.68,.4]]]);const h=props.find(p=>p.kind==='dsphatch'),m=props.find(p=>p.kind==='dspmir');if(flags.named){if(h)rwLook(h,2);if(m)rwLook(m,1)}
   if(state==='play'&&!flags.named)later(.6,()=>{if(c6On('dispatch')&&!cutscene&&!dlg)dspScene()})}};
// a shield, with the door at the point of it
RMSET.dispatch={H:106,rail:26,low:'fb_dado',up:'fb_wall',post:[1,3.9,7.1,9.9,14],beams:1,floor:'board',win:[],lamps:[],cut:[[1,5],[2,6],[4,7],[13,5],[12,6],[10,7]]};
INDOOR.dispatch={rugs:[[6,4,4,2,'#2c4474','#c8a450']],windows:[],lanes:[[7.5,7,7.5,3.4],[2,3.4,13,3.4]]};C3MAPS.add('dispatch');C6COLD.add('dispatch');TONE.dispatch=.85;OST_PLACE.dispatch='night';
NPCS.push({id:'linnd',name:'Linn',map:'dispatch',x:9,y:4,still:1,nolane:1,face:-1,when:()=>!!flags.bellWon&&!fbLater(),spr:()=>S.gob[2],talk:()=>({start:'a',a:{who:'narr',mute:1,t:flags.named?'She is dusting round the place where his name was.':'She is waiting by the glass.'}})});
PX_NPC.linnd='linn';SPEAK.linnd=SPEAK.linn;

// ---------- the pictures ----------
const DSPCLOTH=['#141a2c','#2c3a5c','#3c4c74','#566a98'];
// a hand held up, palm to you. a: turn, k: scale, f: mirror it
function dspPalm(g,x,y,a,k,f,cols,scar,slv){g.save();g.translate(x,y);g.rotate(a);g.scale(f?-k:k,k);c6Limb(g,[[0,26],[2,60]],19,slv);g.fillStyle=slv[0];g.fillRect(-12.5,27,25,6);g.fillStyle=slv[3];g.fillRect(-11.5,28,23,4);
  c6Limb(g,[[0,14],[0,27]],14,cols);c6Limb(g,[[8,14],[17,6],[21,-3]],7.4,cols);for(const[X,Y,L,q]of[[-9.4,-6,15,-.2],[-3.2,-9,20,-.06],[3.4,-9,19,.05],[9.4,-6,14,.17]])c6Limb(g,[[X,2],[X+Math.sin(q)*L*.5,Y-L*.35],[X+Math.sin(q)*L,Y-L*.75]],6.2,cols);
  g.fillStyle=cols[0];g.beginPath();g.ellipse(0,6,14.4,14,0,0,6.3);g.fill();g.fillStyle=cols[1];g.beginPath();g.ellipse(0,6,13.2,12.8,0,0,6.3);g.fill();g.fillStyle=cols[2];g.beginPath();g.ellipse(-1.6,4,10.6,10,0,0,6.3);g.fill();g.fillStyle=cols[1];g.beginPath();g.ellipse(-.4,6.4,7.4,6.6,0,0,6.3);g.fill();g.strokeStyle=cols[0];g.globalAlpha=.45;g.lineWidth=.9;for(const p of[[[-11,1],[-2,-1],[7,-4]],[[-10,5],[0,6],[8,12]],[[10,3],[3,6],[2,16]]]){g.beginPath();g.moveTo(...p[0]);g.quadraticCurveTo(...p[1],...p[2]);g.stroke()}g.globalAlpha=1;
  if(scar){g.strokeStyle='#7a3428';g.lineWidth=2.8;g.lineCap='round';g.beginPath();g.moveTo(-10,10);g.quadraticCurveTo(-1,3,10,0);g.stroke();g.strokeStyle='#f8d8cc';g.lineWidth=1.3;g.stroke();g.strokeStyle='#c07868';g.lineWidth=.8;for(let i=0;i<4;i++){const X=-7+i*4.4;g.beginPath();g.moveTo(X-.6,6.4-i*2.3+3);g.lineTo(X+.6,6.4-i*2.3-1.6);g.stroke()}}g.restore()}
const dspMuralBig=(R,t,g)=>{g.save();const k=1.55+Math.min(.9,t*.05)*(C6.m?1:0);dspMural(g,116,128,t);g.restore();if(C6.m===1){// the hour marks come up one at a time
   const n=Math.min(12,Math.floor(t*2.6));for(let i=0;i<n;i++){const a=i*.5236-1.5708,x=58+Math.cos(a)*29.2,y=40+Math.sin(a)*29.2,q=g.createRadialGradient(x,y,0,x,y,6);q.addColorStop(0,'rgba(255,240,180,.95)');q.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=q;g.fillRect(x-6,y-6,12,12)}}};
const dspParcel=(R,g,x,y,name)=>{g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+5,y+6,104,62);R(x,y,104,62,'#5e4426');R(x+1,y+1,102,60,'#b8925e');R(x+1,y+1,102,2,'#dcb884');for(let i=0;i<70;i++)R(x+2+(i*37)%99,y+3+(i*23)%56,2,1,i%2?'#a8824e':'#c49e6a');R(x+4,y+44,40,1,'#a07a48');R(x+60,y+10,38,1,'#a07a48');g.fillStyle='#4a341a';g.fillRect(x,y+15,104,3);g.fillRect(x+24,y,3,62);g.fillStyle='#8a6a3e';g.fillRect(x,y+15,104,1);g.fillRect(x+24,y,1,62);if(name){g.fillStyle='#241a30';g.textAlign='center';g.textBaseline='middle';let s=24;do{g.font='italic bold '+s+'px Georgia,serif'}while(g.measureText(name).width>70&&--s>8);g.save();g.translate(x+66,y+38);g.rotate(-.07);g.fillText(name,0,0);g.strokeStyle='#241a30';g.lineWidth=1.3;const w=g.measureText(name).width/2;g.beginPath();g.moveTo(-w,s*.62);g.quadraticCurveTo(0,s*.42,w+6,s*.5);g.stroke();g.restore()}},
 dspSeal=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);const E=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,6.3);g.fill()};E(15,'#4a3408');E(13.6,'#b88a30');E(12,'#e4bc58');E(9.6,'#a87c28');for(let i=0;i<12;i++){const a=i*.5236;g.strokeStyle='#5a3e0c';g.lineWidth=1.3;g.beginPath();g.moveTo(Math.cos(a)*4,Math.sin(a)*4);g.lineTo(Math.cos(a)*8.4,Math.sin(a)*8.4);g.stroke()}E(2.6,'#5a3e0c');g.fillStyle='#fff0b8';g.beginPath();g.ellipse(-6,-8,4,1.6,-.8,0,6.3);g.fill();g.fillStyle='#4a4c56';g.fillRect(-17,-4,4,9);g.fillStyle='#8a8e9c';g.fillRect(-17,-4,1.4,9);g.fillStyle='#14161c';for(let i=0;i<3;i++){g.beginPath();g.arc(-17,-2.4+i*3,1,0,6.3);g.fill()}g.restore()};
const dspTray=(R,t,g)=>{for(let y=0;y<112;y++)R(0,y,160,1,b3C('#6a4a2c',.8+.12*Math.sin(y*1.1)));R(10,8,140,96,'#8a6420');R(12,10,136,92,'#d8b050');R(18,16,124,80,'#8c6826');R(20,18,120,76,'#b88c3a');for(let i=0;i<60;i++)R(20+(i*31)%118,18+(i*17)%74,3,1,'#c89c48');dspParcel(R,g,28,24);g.strokeStyle='#5a3a1a';g.lineWidth=2;g.beginPath();g.moveTo(53,40);g.quadraticCurveTo(70,58,92,60);g.stroke();dspSeal(g,98,62+Math.sin(t*1.4)*.5,1.25);R(38,97,84,9,'#e8c868');R(38,97,84,1,'#fff0b0');g.fillStyle='#2e2008';g.font='bold 7px Georgia,serif';g.textAlign='center';g.textBaseline='top';g.fillText('TRAVELLING WITNESS',80,98)};
// the glass: somebody's hand in it, and then his own beside it
const dspGlass=(R,t,g)=>{R(0,0,150,136,'#2a1e10');R(4,4,142,128,'#a87c28');R(4,4,142,2,'#f0d080');R(4,4,2,128,'#d8b050');R(12,20,126,106,'#4a3408');for(let i=0;i<3;i++){g.fillStyle='#2e2008';g.beginPath();g.arc(142,56+i*12,4,1.57,4.71);g.fill()}
  g.fillStyle='#241806';g.font='bold 9px Georgia,serif';g.textAlign='center';g.textBaseline='top';g.fillText('REPLACEMENT SEAL',75,8);g.save();g.beginPath();g.rect(15,23,120,100);g.clip();for(let y=23;y<123;y++)R(15,y,120,1,b3C('#54708c',.62+(y-23)/190));g.fillStyle='rgba(214,232,248,.12)';g.beginPath();g.moveTo(20,123);g.lineTo(66,23);g.lineTo(88,23);g.lineTo(42,123);g.fill();
  const m=C6.m,e=q=>q<0?0:q>1?1:q*q*(3-2*q),low=m>=2?e(C6.t/1.6):0,up=e(C6.t/1.2),wr=m===3?C6.t:0;
  // the other one: cool, in a dark blue cuff
  dspPalm(g,56+wr*0,72+low*74+Math.sin(t*1.1)*.7,-.1+low*.5,1.05,0,['#22344c','#6c8aa4','#8ca8c0','#b4cce0'],1,DSPCLOTH);
  if(m===3||m===2&&C6.t>1.7){const q=m===3?2:Math.min(2,(C6.t-1.7));g.strokeStyle='rgba(20,30,50,.75)';g.lineWidth=1.3;g.beginPath();for(let x=0;x<q*28;x+=.8)g.lineTo(28+x,110+Math.sin(x*.9)*2.6*(.5+.5*Math.sin(x*.3)));g.stroke()}
  g.restore();for(let i=0;i<5;i++)R(20+i*26,26+i*7%30,1,1,'#e8f4ff');
  if(m>=1){const y=m===1?72+(1-up)*76:72;dspPalm(g,101,y+Math.sin(t*.9+1)*.6,.1,1.05,1,C6SKIN,1,C6SLV)}};
// the waybill, the thumb, the pen, and what was on the front of the thing he signed for
const dspBill=(R,t,g)=>{const n=C6.m;for(let y=0;y<120;y++)R(0,y,160,1,b3C('#6a4628',.86+.14*Math.sin(y*.9)*Math.sin(y*.13)));R(23,7,114,110,'rgba(0,0,0,.4)');R(20,4,114,110,'#efe6cc');R(20,4,114,1,'#fffbe8');for(let i=0;i<50;i++)R(21+(i*37)%111,6+(i*53)%106,1,1,'#e0d4b4');const K='#3a3040';g.fillStyle=K;g.textAlign='center';g.textBaseline='top';g.font='bold 8px Georgia,serif';g.fillText('FROSTBELL DISPATCH',77,9);R(28,20,98,1,K);g.textAlign='left';g.font='6.5px Georgia,serif';['One parcel, with seal.','For a travelling witness,','to be called for.'].forEach((s,i)=>g.fillText(s,28,25+i*9));g.fillText('Received by:',28,86);R(66,94,60,.8,K);
  // twelve fine strokes round the print of his thumb
  const X=101,Y=64;g.strokeStyle='#6a5ab0';g.lineWidth=.8;for(let i=1;i<7;i++){g.beginPath();g.ellipse(X,Y+i*.3,i*1.25,i*1.7,.12,.5+i*.4,5.9+i*.4);g.stroke()}const k=Math.min(12,n===0?Math.floor(C6.t*5):12);g.strokeStyle='#b8862c';g.lineWidth=1.5;for(let i=0;i<k;i++){const a=i*.5236-1.5708;g.beginPath();g.moveTo(X+Math.cos(a)*13,Y+Math.sin(a)*15);g.lineTo(X+Math.cos(a)*18,Y+Math.sin(a)*20);g.stroke()}
  const nm=flags.name||HERO_UNNAMED;if(n>=1){g.fillStyle='#241a30';let s=17;do{g.font='italic bold '+s+'px Georgia,serif'}while(g.measureText(nm).width>54&&--s>7);const w=g.measureText(nm).width,q=n===1?Math.min(1,Math.max(0,(C6.t-.4)/2.2)):1;g.save();g.beginPath();g.rect(66,72,w*q+1,26);g.clip();g.textBaseline='alphabetic';g.fillText(nm,68,92);g.restore();if(q<1)c6Hand(g,68+w*q,90+Math.sin(t*22)*1.4);else c6Hand(g,118,100)}};
const dspName=(R,t,g)=>{for(let y=0;y<92;y++)R(0,y,140,1,'#0a080e');dspParcel(R,g,18,14,flags.name||HERO_UNNAMED)};
// ---------- the scene ----------
function dspScene(){const S1=n=>{C6.m=n;C6.t=0},ash=party.some(h=>h.cid==='ashlow'&&!h.down),pic=(d,o)=>()=>{S1(0);c6Show(d,o)};cutscene='c6';travel=null;C6.cam=[6,4];
  const P1={w:116,h:128,s:3,top:'6%'},P2={w:160,h:112,s:3,top:'9%'},P3={w:150,h:136,s:3,top:'6%'},P4={w:160,h:120,s:3,top:'8%'},ln=t=>['linn',t],nr=(t,f)=>['narr',t,f];
  sfGo('hero',[[6,5],[6,4]],3.4,()=>{P.x=6;P.y=4;turnTo(P,0,-1);const l=npcs.find(n=>n.def.id==='linnd');if(l)turnTo(l,-1,0);
   story([nr('On the wall a hooded keeper holds the sun in both hands. Someone has gone to considerable trouble to remove his name.',pic(dspMuralBig,P1)),ln('He\'s had no name since before my time. We dust round where it was.'),
    ash?['ashlow','That isn\'t a halo behind him. It\'s a dial.',()=>{S1(1);for(let i=0;i<12;i++)tone(660+i*24,.12,'sine',.025,0,i*.36)}]:nr('The circle behind his head is a dial. It takes you longer than it should.',()=>{S1(1);for(let i=0;i<12;i++)tone(660+i*24,.12,'sine',.025,0,i*.36)}),
    nr('A parcel lies in the tray for a travelling witness. A little brass seal hangs on a cord around it.',()=>{C6.cam=[10,4];pic(dspTray,P2)()}),
    ln('The glass keeps the last hand that used a seal. It\'s how we check a signature.'),
    nr('Linn fits the seal to the frame. The mirror shows the hand that last used it. Across the palm runs a scar like yours.',()=>{C6.cam=[8,4];const m=props.find(p=>p.kind==='dspmir');if(m)rwLook(m,1);c6Snd.latch();tone(523,1.6,'sine',.05,1046);pic(dspGlass,P3)()}),
    nr('The old glass repeats the hand\'s last action. You angle your palm to meet it.',()=>{S1(1);noiseF(.5,.04,'bandpass',1400,.8)}),
    nr('The mirror hand lowers first. It has gone on to sign something.',()=>{S1(2);for(let i=0;i<8;i++)noiseF(.1,.03,'bandpass',3200+i%3*400,2,1.7+i*.2)})],()=>
    openDlg({id:'linn',name:'Linn',talk:()=>({start:'a',a:{who:'narr',mute:1,t:'The glass is empty where it was.',o:[['He was in a hurry.','b']]},b:{who:'linn',t:'Witnesses always were.'}})},null,()=>
     story([nr('Across the top of the frame are the words REPLACEMENT SEAL. The seal was waiting here for its owner when the dial broke.',()=>S1(3)),
      nr('She points to the print left on the waybill. Twelve fine strokes make a circle round your thumb.',()=>{C6.cam=[10,4];const h=props.find(p=>p.kind==='dsphatch');if(h)rwLook(h,1);c6Snd.iron();for(let i=0;i<12;i++)tone(880,.05,'triangle',.03,700,.3+i*.2);pic(dspBill,P4)()}),
      ln('Sign for it.'),nr('You sign before it occurs to you to look.',()=>{S1(1);for(let i=0;i<10;i++)noiseF(.12,.03,'bandpass',3400+i%3*500,2,.4+i*.2)}),
      nr('On the front, in an impatient hand, is your name.',()=>{c6Hide();noise(.3,.07,900)})],()=>dspNamed()))) })}
// his name, by itself
function dspNamed(){C6.cam=[8,4];S2();function S2(){C6.m=0;c6Show(dspName,{w:140,h:92,s:4,top:'16%'})}tone(196,3.4,'sine',.07);tone(294,3.2,'sine',.05,0,.25);tone(392,3,'sine',.045,0,.5);tone(587,2.8,'sine',.03,0,.8);
  flags.named=1;flags.namedAt=clock;flags.seal=flags.parcel=1;dspCall();const h=props.find(p=>p.kind==='dsphatch');if(h)rwLook(h,2);partySig='';hud();
  later(4.2,()=>{if(!c6On('dispatch')){c6Hide();cutscene=null;return}c6Hide();story([['tock','I\'m not going to say it first.']],()=>{cutscene=null;C6.cam=null;questTick();toast('KEPT','A little brass seal, and a parcel. Still wrapped.','gold',6);autoSave();hud();later(2.6,()=>{if(state==='play')bigText('THE WRONG SIDE OF WINTER','#dfeeff','The end of the chapter')})})})}
// everybody who had to call him something calls him this
function dspCall(){if(!flags||!flags.named||!flags.name)return;for(const h of[...(party||[]),...((inv&&inv.bench)||[])])if(isMe(h))h.name=flags.name}
{const f=loadGame;loadGame=function(){const r=f.apply(this,arguments);dspCall();return r}}
{const f=goalPoint;goalPoint=function(){if(c6Live()&&cur&&cur.id==='dispatch'&&Q('north')===7)return{x:11,y:3,label:''};return f.apply(this,arguments)}}
Object.assign(FL,{
 dsppic:{n:'A Picture',d:()=>'A hooded keeper, holding the sun in both hands. Where his name was, the plaster is a newer white.',acts:[]},
 dspmir:{n:'The Dispatch Mirror',d:()=>'REPLACEMENT SEAL. Cut in the last autumn of the old calendar.',acts:[]},
 dsphatch:{n:'A Tray',d:()=>flags.named?'TRAVELLING WITNESS. Empty now.':'TRAVELLING WITNESS',acts:[]},
 dspholes:{n:'Pigeonholes',d:()=>'Letters, squared off and sorted. The last collection was two hundred and forty years ago.',acts:[]},
 dspdesk:{n:'A Desk',d:()=>flags.named?'The waybill. Received by: '+(flags.name||'')+'.':'Frostbell dispatch. One parcel, with seal. For a travelling witness, to be called for. Received by:',acts:[]}});
