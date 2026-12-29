// ================= C06, Hushpine: fog, a trail of yellow mittens, and a fox =================
// The last porters at this station hung yellow mittens in the branches, so that anyone lost could go from one to the next. The fog
// closes everything more than a few steps off, except the next mitten. They get smaller. A white fox has been taking the big ones.
// The fox goes about its rounds whether he is there or not: out along the trail, and home again.
// flags.mitt: how many of the trail he has reached.
const HP={mitt:[[14,24],[21,22],[29,22],[38,19],[30,11],[21,8]],den:[13,6],eyes:[[42,12],[25,28],[8,14]],
 trail:[[9,26],[16,26],[22,24],[29,24],[35,21],[36,16],[30,13],[24,13],[19,10],[17,8]],
 rounds:[[15,8],[17,8],[19,10],[24,13],[30,13],[36,16],[35,21],[29,24],[22,24],[16,26],[12,26]],fox:null,t:0,at:0,dir:1};
KTGROW.snowfield={n:'Snow',mix:[['snowdrop',3],['moss',1,1],['drybush',1],['stillbush',1]]};
MAPS.hushpine=(()=>{const W=46,H=30,g=[];for(let y=0;y<H;y++)g.push([...'T'.repeat(W)]);const put=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)g[y][x]=c};
 const carve=(pts,r)=>{for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let d=99;for(let i=0;i<pts.length-1;i++)d=Math.min(d,rtSeg(x,y,pts[i],pts[i+1]));if(d<=r+(hash(x*3,y*11)-.5)*.7)put(x,y,'.')}};
 carve(HP.trail,1.5);carve([[22,24],[26,28],[30,28]],1.1);carve([[36,16],[41,14],[42,11]],1.1);carve([[19,10],[12,13],[7,14]],1.1);
 for(let y=2;y<12;y++)for(let x=8;x<22;x++)if(((x-15)/5.4)**2+((y-7)/3.5)**2+(hash(x,y*5)-.5)*.2<1)put(x,y,'.');
 carve([[17,6],[23,4],[27,3],[28,1]],1.3);for(let x=4;x<16;x++)for(let y=25;y<28;y++)put(x,y,'.');for(const x of[27,28,29]){put(x,0,'E');put(x,1,'.');put(x,2,'.')}
 for(const[x,y]of HP.mitt)put(x,y,'i');for(const x of[12,13,14])put(x,6,'i');put(12,5,'i');put(13,5,'i');put(14,5,'i');
 for(const[x,y]of[[5,27],[31,27],[42,10],[6,13],[20,4],[33,25],[27,11]])if(g[y][x]==='.')put(x,y,'d');put(5,25,'o');put(24,3,'s');put(15,26,'.');
 // low growth in front of the walk, so the wood does not stand between him and us
 for(let x=1;x<W-1;x++)for(let y=H-2;y>1;y--)if(g[y][x]==='T'){const k=[1,2,3].find(k=>g[y-k]&&g[y-k][x]==='.');if(k===1||k===2&&hash(x,y*3)<.8||k===3&&hash(x,y*3)<.4)put(x,y,'u')}
 return{id:'hushpine',name:'Hushpine',sub:'',bio:'snow',tier:2,key:2,wisps:0,dim:.92,fog:{r:3.6,to:7.6,a:.93},rows:g.map(r=>r.join('')),
 legend:{T:ktTree('snowpine','bluespruce','snowpine','fir','snowpine','deadpine'),u:ktPlant(['snowbush','juniper','snowbush','snowbush','stillbush'],{solid:1}),i:{m:5},E:exitTo('rimehollow','start'),d:ktProp('c6drift',{solid:0}),o:ktProp('rackdry'),s:pr(SIGN,'hpsign')},
 bld:[ktHouse('loghouse',9,24,{n:'The Sorting House',lit:1,r:{w:7,cover:'slate',roof:'gable',dye:{slate:'#dfe8f3'},add:['lantern']},door:{to:'sorting',at:'start'}})],
 grow:[['snowfield',11,4,5,4,.6],['snowfield',34,16,4,3,.5],['snowfield',10,26,6,2,.4],['snowfield',24,4,5,2,.5]],
 spawns:{start:[9,25],north:[28,1]},nolane:[],
 ground(g){// fox prints, in and out, all the way round
   const L=HP.rounds;for(let i=0;i<L.length-1;i++){const[a,b]=L[i],[c,d]=L[i+1],n=Math.round(Math.hypot(c-a,(d-b)*.5)*3.2);for(let k=0;k<n;k++){const u=k/n,x=(a+(c-a)*u+.5)*24+(k%2?3:-3)+Math.sin(k*.7+i)*5,y=(b+(d-b)*u+.6)*12+Math.sin(k*.5)*4;g.fillStyle='rgba(96,118,150,.5)';g.fillRect(x|0,y|0,2,1);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x|0,(y|0)+1,2,1)}}},
 firstVisit(){},
 onLoad(){HP.mitt.forEach(([x,y],i)=>rtPut('hpmitt',x,y,{v:i}));rtPut('hpden',HP.den[0],HP.den[1],{});hpFoxIn()}}})();
C3MAPS.add('hushpine');TONE.hushpine=.4;OST_PLACE.hushpine='capwood';

// ---------- things ----------
ktMore({
 c6drift:{n:'A snowdrift',g:'The north',vs:3,f(M,{x,z,v}){const c=z-10;c6Dome(M,'c6_snow',x-3,c,13+v*2,8,6+v*2);c6Dome(M,'c6_snow',x+9,c+3,8,6,4+v)}},
 // a bare young tree, and one mitten on a string. v: how far along the trail, and so how small
 hpmitt:{n:'A mitten in a branch',g:'The north',vs:6,f(M,{x,z,v}){const c=z-8,s=1.7-v*.2,B=(a,b,w)=>p3Beam(M,'p_bark',[x+a[0],a[1],c+(a[2]||0)],[x+b[0],b[1],c+(b[2]||0)],w);
   B([-9,0],[-7,26],3);B([-7,26],[-9,46],2.2);B([-7.6,22],[5,38,3],1.8);B([5,38,3],[13,42,3],1.2);B([-7,30],[-17,42],1.6);B([-8,38],[-1,50],1.2);B([1,33,2],[3,44,2],1);for(const[a,h,w]of[[-12,37,6],[0,35.5,7],[8,41,7]])kbx(M,'c6_snow',x+a,c+(a>-5?3:0),w,2,h,h+1.4);c6Dome(M,'c6_snow',x-8,c+1,8,5,3);
   kbx(M,'p_rope',x+7,c+3,.6,.6,38-s*1.2-5,40);pstMitt(M,x+7,33-s*7,c+3.4,s)}},
 // a bank under a root, lined with stolen mittens, and four small white backs on top of them
 hpden:{n:'A fox\'s den',g:'The north',big:1,f(M,{x,z}){const c=z-14;c6Dome(M,'c6_snow',x,c-10,40,20,26);c6Dome(M,'c6_snow',x-26,c-2,20,14,14);c6Dome(M,'c6_snow',x+27,c-3,18,12,12);b3Q(M,'soot',[x-15,0,c+8],[x+15,0,c+8],[x+11,17,c+4],[x-11,17,c+4],30,17,{ref:[x,8,c-20],ol:false,sh:.3});
   p3Beam(M,'p_bark',[x-24,2,c+9],[x-9,20,c+7],4);p3Beam(M,'p_bark',[x-9,20,c+7],[x+14,18,c+8],4.6);p3Beam(M,'p_bark',[x+14,18,c+8],[x+27,1,c+11],3.6);p3Beam(M,'p_bark',[x+3,19,c+8],[x+7,5,c+10],1.6);kbx(M,'c6_snow',x+2,c+8,20,4,20.5,22);
   for(const[a,b,s]of[[-10,14,1.6],[-3,17,1.4],[5,15,1.5],[11,13,1.2],[1,11,1.5]]){kbx(M,'c6_yel',x+a,c+b,5*s,4*s,0,3);kbx(M,'c6_cream',x+a-3*s,c+b,1.6*s,4.2*s,0,3.2);kbx(M,'c6_yel',x+a+1,c+b+2.4*s,2*s,1.6*s,0,2.4)}
   for(const[a,b,r]of[[-6,14,4.4],[1,15,4.8],[7,13,4.2],[-1,11,4]]){c6Dome(M,'c6_cream',x+a,c+b,r,r*.8,4.6);for(const q of[-1,1])p3Tip(M,'c6_cream',x+a-r*.4+q*1.3,c+b+1.4,1.6,3.6,6);kbx(M,'c6_snow',x+a+r*.7,c+b+1.6,3,2.4,1.6,3.6)}}}});

// ---------- fog: a few steps of clear air round him, and a small clear place round each mitten ----------
const c6FogC=document.createElement('canvas'),c6Puff=(()=>{let c;return()=>{if(c)return c;c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d'),n=gnoise(rng(77),16,128,64),m=gnoise(rng(78),6,128,64),I=g.createImageData(128,64);for(let i=0;i<8192;i++){const x=i%128,y=i>>7,u=Math.min(1,Math.min(x,127-x)/14,Math.min(y,63-y)/10),v=(n(x,y)*.7+m(x,y)*.4);I.data[i*4]=I.data[i*4+1]=I.data[i*4+2]=255;I.data[i*4+3]=Math.max(0,Math.min(1,(v+.15)*1.2))*u*110}g.putImageData(I,0,0);return c}})();
C6.ov.push(()=>{const F=cur&&cur.fog;if(!F||state!=='play'||!P)return;const W=c6FogC.width=Math.max(8,cw>>3),H=c6FogC.height=Math.max(8,ch>>3),g=c6FogC.getContext('2d'),L=leader()||P,q=w2s(L.rx*TW+12,L.ry*TH-6),X=q[0]/8,Y=q[1]/8,k=TW*SC/8,d=Math.max(0,Math.min(1,(dayLight()-.25)/.6)),c=b3mix([.13,.18,.27],[.74,.8,.88],d).map(v=>v*255|0).join(),fa=typeof F.a==='function'?F.a():F.a;if(fa<=.01)return;
  g.fillStyle='rgba('+c+','+fa+')';g.fillRect(0,0,W,H);const im=c6Puff();g.globalAlpha=.55*(.35+.65*d);for(let i=0;i<4;i++){const w=W*1.5,x=((T*(1.2+i*.5)+i*W*.6)%(W+w))-w;g.drawImage(im,x,H*(.02+i*.24)+Math.sin(T*.2+i)*3,w,H*.5)}g.globalAlpha=1;
  const hole=(x,y,r0,r1,a)=>{const h=g.createRadialGradient(x,y,r0,x,y,r1);h.addColorStop(0,'rgba(0,0,0,'+a+')');h.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=h;g.save();g.translate(0,y);g.scale(1,.72);g.translate(0,-y);g.fillRect(x-r1,y-r1*1.4,r1*2,r1*2.8);g.restore()};
  g.globalCompositeOperation='destination-out';hole(X,Y,k*F.r*.5,k*F.to,1);
  if(cur.id==='hushpine')for(const[x,y]of HP.mitt){const m=Math.hypot(x-L.rx,y-L.ry);if(m<15){const s=w2s(TX(x)+7,FY(y)-24);hole(s[0]/8,s[1]/8,k*.2,k*1.2,.4*Math.min(1,(15-m)/3))}}
  if(cur.lampHoles)for(const l of lamps){const s=w2s(l.x,l.y);hole(s[0]/8,s[1]/8,k*.3,k*2.4,.7)}
  g.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=true;ctx.globalAlpha=1;ctx.drawImage(c6FogC,0,0,cw,ch);ctx.imageSmoothingEnabled=false;
  if(cur.id==='hushpine')HP.mitt.forEach(([x,y],i)=>{const m=Math.hypot(x-L.rx,y-L.ry);if(m<F.r+1||m>15)return;const s=w2s(TX(x)+7,FY(y)-22),u=Math.max(1.5,SC*(.95-i*.09)),a=Math.min(1,(m-F.r-1)/2,(15-m)/3);ctx.globalAlpha=a*.3;ctx.fillStyle='#ffd860';ctx.beginPath();ctx.ellipse(s[0],s[1]+u*3,u*9,u*9,0,0,6.3);ctx.fill();ctx.globalAlpha=a*.9;ctx.fillStyle='#fff6e0';ctx.fillRect(s[0]-u*2.4,s[1],u*4.8,u*1.6);ctx.fillStyle='#f0c238';ctx.fillRect(s[0]-u*2,s[1]+u*1.6,u*4,u*5);ctx.fillRect(s[0]+u*2,s[1]+u*3,u*1.6,u*2.4);ctx.globalAlpha=1});
  // somebody else is out in it
  if(cur.id==='hushpine')for(let i=0;i<HP.eyes.length;i++){const[x,y]=HP.eyes[i],m=Math.hypot(x-L.rx,y-L.ry);if(m<4.6||m>9||Math.sin(T*.8+i*2)<-.2||T%3.7<.14)continue;const s=w2s(TX(x),FY(y)-10),u=Math.max(2,SC);ctx.globalAlpha=Math.min(.85,(m-4.6)*.6);ctx.fillStyle='#ffc050';ctx.fillRect(s[0]-u*3,s[1],u*1.4,u*1.2);ctx.fillRect(s[0]+u*2,s[1],u*1.4,u*1.2);ctx.globalAlpha=1}
  // what the fox has in its mouth
  if(cur.id==='hushpine'&&HP.fox&&!HP.fox.gone&&HP.dir<0){const n=HP.fox,m=Math.hypot(n.rx-L.rx,n.ry-L.ry);if(m<F.to){const s=w2s(n.rx*TW+12+(n.face||1)*9,n.ry*TH-5),u=Math.max(2,SC);ctx.fillStyle='#8a6414';ctx.fillRect(s[0]-u*1.6,s[1]-u*.4,u*3.2,u*4);ctx.fillStyle='#ecc040';ctx.fillRect(s[0]-u*1.2,s[1],u*2.4,u*3.2)}}});

// ---------- the fox, on its rounds ----------
NPCS.push({id:'hpfox',name:'A white fox',map:'hushpine',x:15,y:8,still:1,nolane:1,spr:()=>BLANK1,talk(){return{start:'a',a:{who:'narr',mute:1,t:'It looks at your hands. No mittens. It loses interest.'}}}});
Object.assign(PX_NPC,{hpfox:'rfox'});
function hpFoxIn(){HP.fox=npcs.find(n=>n.id==='hpfox')||null;if(!HP.fox)return;// where it has got to since he was last here
  const N=HP.rounds.length;HP.at=Math.floor(clock/400)%N;HP.dir=(Math.floor(clock/400/N)%2)?-1:1;const p=HP.rounds[HP.at];Object.assign(HP.fox,{x:p[0],y:p[1],rx:p[0],ry:p[1]});HP.t=1.5}
function hpFoxGo(){const n=HP.fox;if(!n||n.gone)return;let i=HP.at+HP.dir;if(i>=HP.rounds.length){HP.dir=-1;HP.t=2.2;return}if(i<0){HP.dir=1;HP.t=9;return}
  HP.at=i;const near=P&&Math.hypot(P.x-n.x,P.y-n.y)<3.5;HP.t=99;const m=npcs;sfGo('hpfox',[HP.rounds[i]],near?6.5:3.1,()=>{if(npcs!==m)return;n.x=HP.rounds[i][0];n.y=HP.rounds[i][1];HP.t=hash(i,clock)<.25?.9:.02})}
C6.fr.push(dt=>{if(!c6On('hushpine'))return;HP.t-=dt;if(HP.t<=0&&!cutscene)hpFoxGo();if(dlg||cutscene||combat)return;
  let n=flags.mitt||0;for(let i=n;i<HP.mitt.length;i++){const[x,y]=HP.mitt[i];if(Math.hypot(P.x-x,(P.y-y)*.8)<(i?2.9:4.2)){const was=n;flags.mitt=n=i+1;
     if(!was)tockTip('A yellow mitten. There is the next one.',6);else if(was<4&&n>=4){travel=null;story([['narr','You follow them through several hundred yards of fog before you realise that the mittens are getting smaller.']])}
     else if(n===6)cartBark('tock','That one wouldn\'t fit a thumb.',5);break}}
  if(!flags.hpDen&&Math.hypot(P.x-HP.den[0],P.y-HP.den[1]-1)<3.2){flags.hpDen=1;travel=null;tockSay('I\'d ask for them back. They\'re asleep.')}});

Object.assign(FL,{hpmitt:{n:'A Yellow Mitten',d:o=>{const v=o.m3o?o.m3o.v:0;return v===0?'The last porters at this station kept an emergency trail. Yellow mittens, hung in the branches.':v<5?'Yellow. '+(v<3?'It would fit you.':'A child\'s.'):'Yellow. You could not get two fingers in it.'},acts:[]},
 hpden:{n:'A Den',d:()=>'A white fox has been stealing them. There are five in its den, and a sleeping litter on top.',acts:[]},
 c6drift:{n:'A Drift',d:()=>'Up to the knee, and no footprints in it but yours.',acts:[]},
 hpsign:{n:'A Signpost',d:()=>'POST, back the way you came. RIMEHOLLOW, ahead. Somebody has knitted it a sleeve.',acts:[]}});
for(const[k,n]of[['snowbush','A Snowy Bush'],['drybush','A Bare Bush'],['stillbush','A Bush']])if(!FL['g_'+k])FL['g_'+k]={n,d:()=>'It is holding up more snow than it looks.',acts:[]};
