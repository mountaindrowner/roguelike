// ================= C07.3 The reed cuts: false lights in fog, two rows of flowers, and a thing that wades =================
// He goes by boat. Sella has the stern. Every fork has a light on the wrong side of it, "come in", in a pattern a child worked out
// with a jam jar. If he stops rowing (Wait), the water goes on moving: the duckweed parts where the loaded boats have been, and two
// rows of little flowers face outward. Then roofs, and the stalker. From the stern it hooks the boat and drags it back, and there is
// nothing to hit but reeds. With the prow between two chimney pots the hook holds and nothing moves, and it has to come alongside.
// flags.sunk: he is through the window · flags.stalk: it is dead. Pots break: m.pots counts what each pair has held.
const RC={b:null,a:0,ta:0,hx:1,hy:0,tr:[],v:null,lt:0,still:0,on:0,said:{},px:0,py:0,fall:0,next:null,wave:0};
const RCMAIN=[[2,36],[12,36],[12,27],[22,27],[22,34],[33,34],[33,23],[38,23]],RCFALSE=[[[12,36],[19,36],[19,41],[9,41]],[[22,27],[30,27],[30,18],[21,18]],[[33,34],[43,34],[43,40],[52,40]]],RCEND=[[9,41],[21,18],[52,40]],RCFORK=[[12,36],[22,27],[33,34]];
const RCPOTS=[[40,17],[42,17],[47,12],[49,12],[46,19],[48,19],[53,14],[53,16],[39,11],[39,13]],RCROOF=[[38,17],[51,12],[44,19],[55,16],[37,12]],RCTOW=[55,10],RCWIN=[46,7];
const rcOn=()=>c6On('reedcuts'),rcM=()=>mons.find(m=>m.k==='rstalker'&&!m.dead);
MAPS.reedcuts=(()=>{const W=60,H=45,g=[];for(let y=0;y<H;y++)g.push([...'~'.repeat(W)]);const put=(x,y,c)=>{if(x>=1&&y>=1&&x<W-1&&y<H-1)g[y][x]=c},line=L=>{for(let i=1;i<L.length;i++){let[x,y]=L[i-1];const[a,b]=L[i];for(;;){for(let j=0;j<2;j++)for(let k=0;k<2;k++)put(x+j,y+k,',');if(x===a&&y===b)break;x+=Math.sign(a-x);y+=Math.sign(b-y)}}};
 line(RCMAIN);RCFALSE.forEach(line);for(let y=9;y<23;y++)for(let x=36;x<58;x++)if(!((x<38||x>55)&&(y<11||y>20)))put(x,y,',');for(let y=6;y<9;y++)put(46,y,',');put(46,6,'W');put(2,36,'E');put(2,37,'E');
 for(const[x,y]of RCROOF)for(let j=0;j<2;j++)for(let k=-1;k<1;k++)put(x+j-(x>=50?0:1),y+k,'%');for(const[x,y]of RCROOF)put(x,y,'r');for(const[x,y]of RCPOTS)put(x,y,'c');for(let j=-1;j<2;j++)for(let k=-1;k<1;k++)put(RCTOW[0]+j,RCTOW[1]+k,'%');put(...RCTOW,'t');for(const[x,y]of[...RCEND,[18,35],[28,26],[39,33]])put(x,y,'l');put(RCWIN[0]-1,8,'A');
 const cut=o=>Object.assign({t:'cut'},o),sol=o=>Object.assign(o,{t:'cut'});
 return{id:'reedcuts',name:'The Reed Cuts',sub:'A hundred lanterns, and one way through',bio:'village',tier:3,key:3,wisps:0,dim:.8,water:['#142e28','#193830','#20443a','#2c5648','#3e6c58'],fog:{get r(){return combat?7:4.6},get to(){return combat?13:10.5},a:()=>RC.top?.3:combat?.72:.95},lampHoles:1,rows:g.map(r=>r.join('')),
  legend:{',':{t:'cut'},'%':{m:5,t:'cut'},E:cut({exit:{to:'ferrymoor',at:'cuts',label:'Back to Ferrymoor'}}),W:cut({exit:{to:'abbey',at:'start',label:'Through the broken window',lock:()=>flags.stalk?null:'Not with that in the water behind you.'}}),
   r:sol(ktProp('rcroof',{big:1})),c:sol(ktProp('rcpot')),t:sol(ktProp('rctower',{big:1})),l:sol(ktProp('rclamp',{lamp:'w',lh:52,r:5})),A:sol(ktProp('rcabbey',{big:1,dx:24}))},
  spawns:{start:[4,36],pool:[38,22]},nolane:['start','pool'],ground2(g){rcWeed(g)},onLoad(){rcSet()},sync(){rcSync()},onWait(){rcStop()}}})();
C3MAPS.add('reedcuts');TONE.reedcuts=1;OST_PLACE.reedcuts='capwood';

// ---------- reeds: painted, taller the further they stand from the water he can see; whichever side he looks from ----------
const rcReed=(()=>{const C=new Map();return(v,h,w)=>{const k=v+'_'+h+'_'+w;let c=C.get(k);if(c)return c;c=document.createElement('canvas');c.width=w;c.height=h+10;const g=c.getContext('2d'),R=rng(v*91+h*7+w),n=Math.round(w*(h<24?.5:.42)),P=['#5a6234','#6e7440','#847f48','#4a5630','#988c54'];
 g.fillStyle='rgba(6,20,16,.5)';g.beginPath();g.ellipse(w/2,h+5,w*.46,4,0,0,6.3);g.fill();
 for(let i=0;i<n;i++){const x=3+R()*(w-6),t=h*(.55+R()*.45),l=(R()-.5)*h*.24,c0=P[(R()*5)|0],top=h+6-t,D=(dx,col,lw)=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(x+dx,h+6);g.quadraticCurveTo(x+l*.2+dx,h+6-t*.6,x+l+dx,top);g.stroke()};D(.8,b3C(c0,.45),1.8);D(0,c0,1.3);if(i%3===0)D(-.6,b3C(c0,1.3),.6);
  if(h>26&&R()<.3){g.fillStyle='#2c1c12';g.fillRect((x+l-1.6)|0,(top-5)|0,4,9);g.fillStyle=R()<.5?'#6a4228':'#7e5434';g.fillRect((x+l-1)|0,(top-4)|0,2,7)}else if(h>36&&R()<.35){g.fillStyle='#a89a74';for(let q=0;q<6;q++)g.fillRect((x+l+q*.7-1)|0,(top-2+q*1.4)|0,2,1);g.fillStyle='#c8bc94';g.fillRect((x+l)|0,(top-3)|0,1,3)}
  if(R()<.35){g.strokeStyle=b3C(c0,.9);g.lineWidth=1;g.beginPath();const y=h+6-t*.4;g.moveTo(x,y);g.quadraticCurveTo(x+(R()-.5)*14,y-8,x+(R()-.5)*22,y-2);g.stroke()}}
 C.set(k,c);return c}})();
const RCH=[13,13,20,29,40,54,64],RCUP=[[0,-1],[-1,0],[0,1],[1,0]];
function rcPlant(){const cut=(x,y)=>inb(x,y)&&ter[y][x]==='cut';for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(cut(x,y)||map[y][x]!==3)continue;let near=9;for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(cut(x+i,y+j))near=Math.min(near,Math.max(Math.abs(i),Math.abs(j)));if(near>7)continue;if(near>2&&((x+(y>>1)%2)%2||y%2))continue;
  // open sky round the roofs: the reeds stand back from the abbey
  if(x>34&&x<59&&y<9&&Math.abs(x-46)<10)continue;
  const wide=near>2,hs=RCUP.map(([dx,dy])=>{let k=1;while(k<7&&!cut(x+dx*k,y+dy*k)&&!cut(x+dx*k+(dy?1:0),y+dy*k+(dx?1:0)))k++;return RCH[Math.min(6,k)]}),v=(hash(x,y)*5)|0;
  props.push({img:()=>rcReed(v,hs[trnQ()],wide?62:36),kind:'rcreed',x:TX(x)+((hash(y,x)-.5)*7|0),y:FY(y)+3,tx:x,ty:y,fy:y+.2,ph:hash(x,y*3)*6,pid:'r'+x+'_'+y,solid:0})}}
SWAMP.rcreed=1.6;
// duckweed over the still water, torn where the roofs let the wind in
function rcWeed(g){const R=rng(731);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(ter[y][x]!=='cut')continue;const X=x*24,Y=y*12,pool=x>36&&y<23,k=pool?.28*hash(x>>1,y>>1):1;for(let i=0;i<60*k;i++){const h=R();g.fillStyle=['#5c8240','#6e9448','#4c7038','#82a856'][(h*4)|0];g.fillRect(X+R()*24,Y+R()*12,1+R()*2.4,1)}}}

// ---------- things ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 // round-bottomed slates, course over course, mossy where the water keeps them wet
 b3Tex('rc_tile',B(32,32,811,({g,F,P,R})=>{F(0,0,32,32,'#1e2228');for(let r=-1;r<5;r++)for(let i=-1;i<5;i++){const c=b3C(['#5a5668','#4e5262','#665e6e','#54606a'][(R()*4)|0],.92+R()*.2),x=i*8+(r&1)*4,y=r*8;g.fillStyle=b3C(c,.26);g.beginPath();g.moveTo(x,y-3);g.lineTo(x+8,y-3);g.lineTo(x+8,y+4);g.arc(x+4,y+4,4,0,3.15);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(x+.6,y-3);g.lineTo(x+7,y-3);g.lineTo(x+7,y+3.4);g.arc(x+3.8,y+3.4,3.2,0,3.15);g.fill();F(x+1.6,y+4.6,3,1,b3C(c,1.35))}for(let i=0;i<46;i++)P((R()*32)|0,(R()*32)|0,R()<.6?'#5a7040':'#789050')}),1);
 b3Tex('rc_ash',B(32,32,812,({F,P,R})=>{for(let r=0;r<4;r++)for(let i=-1;i<3;i++){const c=b3C('#7c8078',.86+R()*.24),x=i*16+(r%2)*8;F(x,r*8,16,8,c);F(x,r*8,16,1,b3C(c,1.22));F(x,r*8+7,16,1,b3C(c,.52));F(x+15,r*8,1,8,b3C(c,.6))}for(let i=0;i<50;i++)P((R()*32)|0,(R()*32)|0,R()<.5?'#5e7050':'#8e948a')}),1);
 for(const[n,a,b]of[['rc_gl0','#8a3a34','#c86a50'],['rc_gl1','#2e5a78','#6aa4c0'],['rc_gl2','#b08a34','#f0d078'],['rc_gl3','#3a6a4a','#7ab88a']])b3Tex(n,B(8,8,813,({F,P})=>{F(0,0,8,8,a);F(1,1,5,4,b);F(0,7,8,1,'#1a1a1a')}),1)}}
ktMore({
 rcroof:{n:'A roof',g:'Reed cuts',big:1,f(M,{x,z}){const x0=x-36,x1=x+34,c=z-24,H=20,o={ref:[x,-30,c],ol:false};M.ref=[x,10,c-40];for(const s of[-1,1])b3Q(M,'rc_tile',[x0-3,-3,c+s*27],[x1+3,-3,c+s*27],[x1+3,H,c],[x0-3,H,c],76,40,Object.assign({},o,{sh:s>0?1.08:.74}));for(const e of[x0,x1])b3Q(M,'planks',[e,-3,c-23],[e,-3,c+23],[e,H-2,c],[e,H-2,c],46,28,{ref:[x,8,c],sh:.8,ol:false});p3Beam(M,'wood',[x0-5,H,c],[x1+5,H,c],3);
   for(const[a,b]of[[-16,9],[14,14]]){const h=H-(b/27)*23+.8;b3Q(M,'soot',[x+a-5,h-4,c+b+5],[x+a+5,h-4,c+b+5],[x+a+4,h+3,c+b-3],[x+a-5,h+3,c+b-3],10,9,{ref:[x,-30,c],sh:.4,ol:false});p3Beam(M,'wood',[x+a,h-4,c+b+5.4],[x+a,h+3,c+b-2.6],1.2)}}},
 rcpot:{n:'A chimney pot',g:'Reed cuts',f(M,{x,z}){const c=z-12;kbx(M,'k_brick',x,c,16,15,-2,25);kbx(M,'stone',x,c,19,18,25,28);for(const a of[-3.8,3.8]){p3Drum(M,'rc_tile','soot',x+a,c,3.6,3,28,37);p3Drum(M,'rc_tile','soot',x+a,c,3.8,3.8,36,38)}kbx(M,'p_bark',x+5,c+7.8,5,1,-1,9,{})}},
 rctower:{n:'A bell tower, up to its bell',g:'Reed cuts',big:1,f(M,{x,z}){const c=z-22,o={};M.ref=[x,30,c-40];for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])kbx(M,'rc_ash',x+a*22,c+b*18,12,11,-2,62);for(const s of[-1,1]){kbx(M,'rc_ash',x,c+s*18,34,7,-2,16);kbx(M,'rc_ash',x+s*22,c,7,28,-2,16)}kbx(M,'soot',x,c,34,27,-2,14);kbx(M,'rc_ash',x,c,60,50,62,69);kbx(M,'stoneD',x,c,64,54,59,62);kbx(M,'wood',x,c,40,4,53,57);b3Prism(M,'c6_brass',x,c,11,5,30,52);b3Prism(M,'c6_brass',x,c,12,11,28,30);
   for(const[a,b,h]of[[-24,-20,12],[-10,-21,7],[24,-19,17],[25,4,8],[-25,12,5]])kbx(M,'rc_ash',x+a,c+b,11,9,69,69+h);p3Beam(M,'wood',[x-20,69,c-12],[x+22,86,c-14],3)}},
 // two greens and a white: "come in". A jam jar, a bit of coloured glass, a candle, three times
 rclamp:{n:'A light',g:'Reed cuts',vs:2,f(M,{x,z,v}){const c=z-10;p3Beam(M,'woodL',[x-3,-3,c],[x+2,64,c],3);p3Beam(M,'woodL',[x-15,58,c],[x+15,60,c],2);const T=v?[0,0,0]:['fm_grn','fm_grn','winS'];T.forEach((t,i)=>{const a=x-11+i*11;p3Beam(M,'p_rope',[a,59,c],[a,51,c+1],.8);kbx(M,t||'c6_ice',a,c+1,6,5.4,42,50,t?{sh:2.2}:{});kbx(M,'p_iron',a,c+1,6.6,6,50,51.4);if(t)kglow(M,a,46,c+4)})}},
 rcskiff:{n:'The skiff',g:'Reed cuts',big:1,f(M,{x,z}){fmSkiff(M,x,z,{L:74});p3Post(M,'winS',x+31,z,3.4,12,17)}},
 // the abbey's west front, up to its shoulders in water, with the bottom of the rose gone
 rcabbey:{n:'The Sunk Abbey',g:'Reed cuts',big:1,f(M,{x,z}){const b=z-14,HY=46,Rr=37,W=132,S=6;M.ref=[x,50,b-60];const top=a=>Math.abs(a)<72?98+(72-Math.abs(a))*.62:78+((hash(a,3)*4)|0)*3;
   for(let a=-W;a<W;a+=S){const m=a+S/2,d=Math.abs(m),q=d<Rr?Math.sqrt(Rr*Rr-d*d):0,lo=d<20?0:d<Rr?HY-q:HY,hi=HY+q,t=top(m),F=(h0,h1)=>{if(h1-h0<1)return;for(const[zz,s,k]of[[b+7,-1,1.02],[b-7,1,.7]])b3Q(M,'rc_ash',[x+a,h0,zz],[x+a+S,h0,zz],[x+a+S,h1,zz],[x+a,h1,zz],S,h1-h0,{ref:[x+m,(h0+h1)/2,zz+s*30],ol:false,sh:k,u0:a+W,v0:h0});b3Q(M,'stone',[x+a,h1,b+7],[x+a+S,h1,b+7],[x+a+S,h1,b-7],[x+a,h1,b-7],S,14,{ref:[x+m,h1-20,b],ol:false})};if(d<Rr){F(-2,lo);F(hi,t)}else F(-2,t)}
   // the rim, and what is left of the tracery with its glass in
   const N=22,P=(r,t,zz)=>[x+Math.cos(t)*r,HY+Math.sin(t)*r,zz];for(let i=0;i<N;i++){const t=i/N*6.283,u=(i+1)/N*6.283;if(Math.sin((t+u)/2)<-.8)continue;p3Beam(M,'stone',P(Rr,t,b+8),P(Rr,u,b+8),4.4)}
   for(let i=0;i<12;i++){const t=i/12*6.283+.13,u=t+.5236;if(Math.sin((t+u)/2)<-.42||i===2)continue;p3Beam(M,'stone',P(13,t,b+4),P(Rr,t,b+4),2);p3Beam(M,'stone',P(13,t,b+4),P(13,u,b+4),2.4);const T='rc_gl'+(i*7%4);b3Q(M,T,P(15,t+.05,b+3),P(Rr-2,t+.05,b+3),P(Rr-2,u-.05,b+3),P(15,u-.05,b+3),20,16,{ref:[x,HY,b-40],ol:false,sh:1.5})}
   for(const s of[-1,1]){kbx(M,'rc_ash',x+s*82,b+12,20,22,-2,92);kbx(M,'stone',x+s*82,b+12,24,26,92,96);p3Tip(M,'rc_ash',x+s*82,b+12,18,96,124);kbx(M,'rc_ash',x+s*(W-6),b+9,16,18,-2,64);kbx(M,'soot',x+s*58,b+7.4,13,1,8,54,{sh:.4});p3Tip(M,'soot',x+s*58,b+7.4,13,54,64)}
   kbx(M,'stone',x,b+6,8,8,146,151);p3Beam(M,'stone',[x,151,b+6],[x,168,b+6],2.6);p3Beam(M,'stone',[x-6,162,b+6],[x+6,162,b+6],2.4);
   for(const s of[-1,1])b3Q(M,'slate',[x,140,b-7],[x,137,b-44],[x+s*88,89,b-44],[x+s*88,92,b-7],37,90,{ref:[x-s*30,60,b-26],ol:false,sh:.8})}}});
Object.assign(DFOOT,{rclamp:[10,6,60],rcpot:[18,16,38]});

// ---------- setting out ----------
function rcParty(out){if(out){const me=party.find(isMe)||P;if(party.length>1){inv.ashore=(inv.ashore||[]).concat(party.filter(h=>h!==me));party=[me]}setActor(me)}else if(inv.ashore&&inv.ashore.length){for(const h of inv.ashore)if(party.length<4&&!party.some(q=>q.cid===h.cid&&h.cid)){h.x=P.x;h.y=P.y;h.rx=P.x;h.ry=P.y;party.push(h)}inv.ashore=[]}}
function rcGo(){if(!flags.tally)return;hideInfo();if(flags.sunk){c7Black(()=>loadMap('abbey','start'));return}const ad=rcAdvice(),go=()=>c7Black(()=>{const m=minuteOf()%1440/60;if(m<19.3&&m>5)c7Days(0,19.3);loadMap('reedcuts','start')},()=>{if(!rcOn())return;story([['sella','She used to let me hang the lights. I was six. I thought it was a game.'],['sella','If I say stop rowing, stop.']],()=>autoSave())});if(ad.length)story(ad,()=>later(.3,go));else go()}
// friends stay on the quay: the boat holds two and a wisp. Somebody who knows lamps, or water, has something to say first
function rcAdvice(){const has=n=>party.some(h=>!isMe(h)&&h.name.includes(n)),o=[];RC.tin=RC.moss=0;if(has('Tinwhistle')){RC.tin=1;o.push(['tin','A real lamp smokes. If it isn\'t smoking, somebody wants you to follow it.'])}if(has('Moss')){RC.moss=1;o.push(['moss','Moss knows slow water. Go where the weed is soft. Listen at the corners.'])}return o}
{const E=MAPS.ferrymoor.legend.E.exit,l=E.lock;E.lock=()=>{const w=l();if(w)return w;later(.05,rcGo);return flags.sunk?'She knows the way now.':'Sella holds the punt still for you.'}}
{const f=MAPS.ferrymoor.onLoad;MAPS.ferrymoor.onLoad=function(){f.call(this);rcParty(0)}}
function rcSet(){rcParty(1);rcPlant();Object.assign(RC,{a:0,ta:0,hx:1,hy:0,tr:[],v:null,lt:0,still:0,on:0,said:{},px:P?P.x:4,py:P?P.y:36,fall:0,wave:0,hook:null});const p=rtPut('rcskiff',P?P.x:4,P?P.y:36,{as:'rcskiff'});p.solid=0;p.row=0;RC.b=p;rcWay();if(flags.stalk)rcSync()}
// how far every water tile is from the window, so that the boats' way through can be shown from anywhere
function rcWay(){const D=grid(-1),Q0=[[46,8]];D[8][46]=0;while(Q0.length){const[x,y]=Q0.shift();for(const[dx,dy]of D4){const a=x+dx,b=y+dy;if(!inb(a,b)||D[b][a]>=0||ter[b][a]!=='cut'||map[b][a])continue;D[b][a]=D[y][x]+1;Q0.push([a,b])}}RC.next=D}
function rcPath(n){const D=RC.next,out=[[P.x,P.y]];let[x,y]=[P.x,P.y];for(let i=0;i<n;i++){let best=null;for(const[dx,dy]of[[RC.hx,RC.hy],...D4]){const a=x+dx,b=y+dy;if(inb(a,b)&&D[b][a]>=0&&D[b][a]<D[y][x]){best=[a,b];break}}if(!best)break;[x,y]=best;out.push(best)}return out}
// he stops rowing. The water does not
function rcStop(){if(!rcOn()||combat)return;RC.still=0;const L=rcPath(9);if(L.length<3)return;RC.v={L,t:0};noiseF(1.6,.06,'lowpass',500,.5);tone(330,1.4,'sine',.025,392);tone(494,1.8,'sine',.018,587);if(!RC.said.v){RC.said.v=1;later(1.3,()=>rcOn()&&cartBark('sella','There. Loaded boats push it apart. She can\'t fake that.',4.6))}}
const rcKey=(a,b)=>a.join()+'|'+b.join(),rcBroke=(p,m)=>!!m&&!!m.pots&&(m.pots[p.join()]||0)>1;
// a pair of pots either side of him, standing
function rcWedge(x,y){const m=rcM(),ok=(a,b)=>RCPOTS.some(p=>p[0]===a&&p[1]===b&&!rcBroke(p,m));return ok(x-1,y)&&ok(x+1,y)?[[x-1,y],[x+1,y]]:ok(x,y-1)&&ok(x,y+1)?[[x,y-1],[x,y+1]]:null}
function rcSync(){const m=rcM();for(const p of props)if(p.kind==='rcpot'){const b=rcBroke([p.tx,p.ty],m)||p.down;if(m)p.down=0;const k=m?rcBroke([p.tx,p.ty],m):b;p.gone=k;if(k){p.y=9999;if(p.m3M)p.m3M.at[1]=99999;p._id=0;map[p.ty][p.tx]=0;p.down=1}else if(p.y>9000){p.y=FY(p.ty)+1;if(p.m3M)p.m3M.at[1]=p.y*B3.k;p._id=0;map[p.ty][p.tx]=5}}}

// ---------- the stalker ----------
MD.rstalker={n:'A Reed Stalker',hp:64,atk:9,def:1,xp:42,spd:100,boss:1,lv:9,col:'#a8a058',spr:'stalker',res:['slash'],d:'It stands so still that things nest in it. From behind it is all reeds. It has to come alongside before there is anything to hit.',ai:rcAi};
{const f=bossIntro;bossIntro=function(m){if(m.k==='rstalker')return;return f.apply(this,arguments)}}
PX_HIT.stalker={se:4,ne:4};
const rcOnce=(k,f)=>{if(!RC.said[k]){RC.said[k]=1;f()}};
function rcRise(){if(RC.on||flags.stalk||!rcOn())return;RC.on=1;cutscene='c6';travel=null;autoSave();C6.cam=[50,14];RC.top={t:0};tone(70,1.6,'sawtooth',.05,52);
 story([['narr','Something steps off the bell tower. It makes no splash at all.',()=>{RC.top.go=1;later(1.1,()=>{shake(3);noiseF(.8,.14,'lowpass',420,.6);ring(TX(53),FY(12),'#c8f0e0',46,2)})}],['sella','Stalker. Don\'t let it get behind us.']],()=>{cutscene=null;C6.cam=null;RC.top=null;undoSnap=null;if(btNew())return rfGo();const m=spawn('rstalker',53,12,false,{unique:1,temp:1,aggro:30});m.awake=true;m.nt=clock+120;m.pots={};m.hook=0;m.side=0;m.under=0;if(!combat)startCombat();bigText('THE REED STALKER','#d8d48a','It wades where the boats go');shake(4);fov();hud()})}
function rcSide(m){const o=D4.map(([dx,dy])=>[P.x+dx,P.y+dy]).filter(([x,y])=>!solid(x,y)&&!entAt(x,y)).sort((a,b)=>manh(...a,m.x,m.y)-manh(...b,m.x,m.y));return o[0]||null}
function rcAi(m,adj){const d=manh(m.x,m.y,P.x,P.y),w=rcWedge(P.x,P.y);
 if(m.under){m.under=0;// it comes up again astern
  const S=[];for(let y=P.y-4;y<=P.y+4;y++)for(let x=P.x-4;x<=P.x+4;x++){const q=manh(x,y,P.x,P.y);if(q===3&&inb(x,y)&&!solid(x,y)&&!entAt(x,y)&&ter[y][x]==='cut'&&!exits.some(e=>e.x===x&&e.y===y))S.push([x,y,(x-P.x)*RC.hx+(y-P.y)*RC.hy+rnd()*.4])}S.sort((a,b)=>a[2]-b[2]);if(S[0]){m.x=m.rx=S[0][0];m.y=m.ry=S[0][1]}m.gone2=0;turnTo(m,P.x-m.x,P.y-m.y);ring(TX(m.x),FY(m.y),'#c8f0e0',30,2);burst(TX(m.x),FY(m.y),'#a8d8c4',14,60,90,1.6,.6);noiseF(.5,.14,'bandpass',700,.6);return true}
 if(m.side>0){m.side--;if(m.side===2){ftext(wx(m),wy(m)-60,'TANGLED','#9aff9a',1,1);return true}if(m.side===1){if(adj)setTele(m,'blow',[Math.sign(P.x-m.x),Math.sign(P.y-m.y)]);else m.side=0;return true}
  m.under=1;m.gone2=1;m.hook=0;burst(TX(m.x),FY(m.y),'#a8d8c4',14,60,90,1.6,.6);noiseF(.5,.12,'lowpass',500,.6);ftext(TX(m.x),TY(m.y)-20,'it goes under','#bcd8cc',.8,1);return true}
 if(m.hook){m.hook=0;if(d>4){ftext(wx(m),wy(m)-60,'short','#aaa',.8);return true}swing(m,P.x-m.x,P.y-m.y,1,1);
  if(w){for(const p of w){const k=p.join();m.pots[k]=(m.pots[k]||0)+1}const at=rcSide(m);SFX.slam();shake(7);hitstop&&hitstop(.12);ftext(wx(P),wy(P)-34,'IT HOLDS','#ffe08a',1.3,1.2);for(const p of w)burst(TX(p[0]),FY(p[1])-20,'#b0643c',10,60,60,1.6,.6);if(at){m.x=at[0];m.y=at[1];slid(m);turnTo(m,P.x-m.x,P.y-m.y)}m.side=3;rcOnce('hold',()=>later(.6,()=>{cartBark('sella','It\'s stuck! It has to come round! Now!',3.6);tockTip('It\'s alongside. Two good hits, then get out from under the beak.',6)}));
   if(m.pots[w[0].join()]>1)later(.9,()=>{if(!rcOn())return;rcSync();SFX.crash&&SFX.crash();for(const p of w){burst(TX(p[0]),FY(p[1])-10,'#8a5238',16,90,140,2,.8);ring(TX(p[0]),FY(p[1]),'#c8f0e0',26,2)}ftext(wx(P),wy(P)-46,'THE POTS GO','#ff9a6a',1,1.1);rcOnce('pots',()=>later(.6,()=>tockTip('Those won\'t hold again. Find another pair.',5)))});return true}
  const dx=Math.sign(m.x-P.x),dy=Math.sign(m.y-P.y),ax=Math.abs(m.x-P.x)>=Math.abs(m.y-P.y);let n=0;for(let i=0;i<2;i++){const c=ax?[[dx,0],[0,dy]]:[[0,dy],[dx,0]];const s=c.find(([a,b])=>(a||b)&&!solid(P.x+a,P.y+b)&&!entAt(P.x+a,P.y+b)&&!exits.some(e=>e.x===P.x+a&&e.y===P.y+b));if(!s)break;P.x+=s[0];P.y+=s[1];n++}
  slid(P);RC.drag=T;hurtP(Math.round(m.atk*.9),m,{heavy:1});shake(6);ftext(wx(P),wy(P)-34,n?'DRAGGED':'HOOKED','#ff8a6a',1.2,1);noiseF(.6,.16,'bandpass',600,.6);rcOnce('drag',()=>later(.5,()=>{cartBark('sella','Not from the stern! Put the nose between something!',4);later(1,()=>tockTip('Put the boat between two chimney pots. Then it can\'t drag you.',6.5))}));return true}
 if(adj&&!w&&rnd()<.45){setTele(m,'blow',[Math.sign(P.x-m.x),Math.sign(P.y-m.y)]);return true}
 if(d<=4){m.hook=1;turnTo(m,P.x-m.x,P.y-m.y);SFX.warn();ftext(wx(m),wy(m)-62,'THE HOOK!','#ff6a4a',1.2,1);return true}
 for(let i=0;i<2;i++)if(manh(m.x,m.y,P.x,P.y)>2)stepToward(m,bfs(P.x,P.y));slid(m);return true}
// from the stern there is nothing to hit but reeds; alongside, all of it
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){if(m&&m.k==='rstalker'&&!m.dead&&d>0){if(m.gone2){ftext(wx(m),wy(m)-20,'under','#bbb',.7);return}const s=m.side>0||m.open>0;d=Math.max(1,Math.round(d*(s?btNew()?1:1.6:.3)));if(!s){later(.1,()=>ftext(wx(m),wy(m)-52,'REEDS','#b8b080',.8,.8));for(let i=0;i<6;i++)parts.push({x:wx(m)+(fr()-.5)*20,y:wy(m)-20-fr()*20,vx:(fr()-.5)*50,vy:-20-fr()*30,t:0,life:.8,c:i%2?'#8a8448':'#6a6a38',s:2,g:90});rcOnce('reeds',()=>later(.4,()=>tockTip('That\'s only reeds. It has to come alongside.',5)))}arguments[1]=d;return f.call(this,m,d,crit,delay,o)}return f.apply(this,arguments)}}
{const f=push;push=function(e){if(e&&e.k==='rstalker'){ftext(wx(e),wy(e)-40,'it only leans','#bbb',.7);if(e.hook){e.hook=0;ftext(wx(e),wy(e)-54,'STAYED','#9aff9a',1,1)}return}return f.apply(this,arguments)}}
function rcWon(){RC.on=0;flags.stalk=1;for(const p of props)if(p.kind==='rcpot'&&p.y>9000)p.down=1;story([['narr','It folds up slowly, one leg and then the other, until it is only reeds.'],['sella','That\'s the abbey. That\'s... there are lights on.']],()=>{coGift('stalkplume');autoSave();questTick();renderQuestHud()})}

// ---------- every frame ----------
{const f=SFX.step;SFX.step=function(){if(cur&&cur.id==='reedcuts'){noiseF(.34,.05,'bandpass',620+fr()*160,.7);noise(.02,.02,1400);return}return f&&f.apply(this,arguments)}}
C6.fr.push(dt=>{if(!cur||cur.id!=='reedcuts'||!P||!RC.b)return;const p=RC.b;P._sl=T;// a man in a boat does not walk
 if(P.x!==RC.px||P.y!==RC.py){const dx=Math.sign(P.x-RC.px),dy=Math.sign(P.y-RC.py),dr=RC.drag&&T-RC.drag<.3;if(!dr&&(dx||dy)){if(dx){RC.hx=dx;RC.hy=0}else{RC.hx=0;RC.hy=dy}RC.ta=Math.atan2(-RC.hy,RC.hx)}RC.px=P.x;RC.py=P.y;RC.wave=1;RC.still=0;if(RC.v&&RC.v.t<7&&!combat){}}
 let da=RC.ta-RC.a;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;RC.a+=da*Math.min(1,dt*6);RC.wave=Math.max(0,RC.wave-dt*.9);
 const ca=Math.cos(RC.a),sa=Math.sin(RC.a),bx=TX(P.rx)-ca*7,by=FY(P.ry)-3+sa*3.5;p.x=bx;p.y=by;p.tx=Math.round(P.rx);p.ty=Math.round(P.ry);p.fy=P.ry-.15;if(p.m3M){const A=p.m3M.at;A[0]=bx;A[1]=by*B3.k;A[2]=ca;A[3]=sa;p._id=0}
 P.lift=4+Math.sin(T*1.7)*.5;const l=RC.tr[RC.tr.length-1];if(!l||Math.hypot(l[0]-bx,(l[1]-by)*2)>9){RC.tr.push([bx,by,T]);if(RC.tr.length>40)RC.tr.shift()}
 if(RC.v){RC.v.t+=dt;if(RC.v.t>9)RC.v=null}if(RC.top){RC.top.t+=dt;if(RC.top.go)RC.top.d=(RC.top.d||0)+dt}
 if(state!=='play'||dlg||cutscene||fadeT>0)return;RC.lt+=dt;
 if(RC.on&&!RC.top&&!rcM()&&!combat){rcWon();return}
 if(combat)return;RC.still+=dt;for(const[i,f]of RCFORK.entries())if(Math.abs(P.x-f[0])+Math.abs(P.y-f[1])<3&&!RC.said['f'+i]){RC.said['f'+i]=1;if(RC.moss)rcStop();else if(RC.tin)tockTip('That lamp isn\'t smoking.',3.6)}
 // Sella says it at the first fork; if he only looks, she stops the boat herself
 if(RC.off&&P.x<=36)RC.off=0;if(!flags.stalk&&P.x>36&&P.y<23&&!RC.on&&!RC.off)return rcRise();
 for(let i=0;i<3;i++){const[x,y]=RCFORK[i];if(cheb(P.x,P.y,x,y)<=2&&!RC.said['f'+i]){RC.said['f'+i]=1;cartBark('sella',['Two greens and a white. That\'s "Come in." I taught her that one. Stop rowing.','There\'s another. Prettier than the last.','She\'s used the good glass. Don\'t.'][i],4.4)}}
 if(RC.still>14&&!RC.v){rcStop();rcOnce('own',()=>later(.4,()=>cartBark('sella','Hold still. Look at the water.',4)))}
 for(let i=0;i<3;i++){const[x,y]=RCEND[i];if(cheb(P.x,P.y,x,y)<=2&&!RC.said['e'+i]){RC.said['e'+i]=1;cartBark('sella',['A jam jar. She\'s kept my jam jar.','Nothing. It\'s only a light on a stick.','That\'s the wrong way round. I always did it the wrong way round.'][i],4.6)}}});
// ---------- on the water ----------
function rcFlower(x,y,dx,dy,s,h){const c=ctx,P0=h<.5?'#fff6ee':h<.8?'#ffe48a':'#f4b8c8';c.fillStyle='rgba(8,24,18,.5)';c.fillRect(x-2.4*s,y+.6*s,5*s,1.4*s);c.fillStyle='#4e7a3c';c.fillRect(x-2.6*s,y,5.2*s,1.4*s);c.fillStyle=P0;for(const[a,b]of[[dx*2.2,dy*1.2],[dx*1.1-dy*1.6,dy*.7-dx*.9],[dx*1.1+dy*1.6,dy*.7+dx*.9]])c.fillRect(x+a*s-s*.9,y-1.6*s+b*s-s*.7,s*1.8,s*1.4);c.fillStyle='#e8a030';c.fillRect(x+dx*.4*s-s*.5,y-1.6*s-s*.4,s*1.1,s)}
C6.gr.push(()=>{if(!cur||cur.id!=='reedcuts'||!P)return;ctx.save();
 // the water the boat has opened, closing again
 for(const[x,y,t]of RC.tr){const u=(T-t)/9;if(u>=1)continue;ctx.fillStyle='rgba(18,44,38,'+(.5*(1-u))+')';ctx.beginPath();ctx.ellipse(x,y,15*(1-u*.5),7*(1-u*.5),0,0,6.3);ctx.fill()}
 {const x=TX(P.rx),y=FY(P.ry)-3;ctx.fillStyle='rgba(8,26,22,.45)';ctx.beginPath();ctx.ellipse(x-Math.cos(RC.a)*7,y+Math.sin(RC.a)*3.5+2,40-22*Math.abs(Math.sin(RC.a)),9+9*Math.abs(Math.sin(RC.a)),0,0,6.3);ctx.fill();if(RC.wave>0){ctx.strokeStyle='rgba(200,236,222,'+RC.wave*.5+')';ctx.lineWidth=1;for(const s of[-1,1]){ctx.beginPath();const ca=Math.cos(RC.a),sa=Math.sin(RC.a);ctx.moveTo(x+ca*34,y-sa*17);ctx.lineTo(x-ca*30-sa*s*24,y+sa*15-ca*s*12);ctx.stroke()}}}
 const v=RC.v;if(v){const n=v.L.length-1,al=Math.min(1,v.t*1.4)*Math.min(1,(9-v.t)/1.6),at=u=>{const i=Math.min(n-1,Math.floor(u)),f=u-i,a=v.L[i],b=v.L[Math.min(n,i+1)];return[TX(a[0]+(b[0]-a[0])*f),FY(a[1]+(b[1]-a[1])*f)-4]},K=n*4,pts=[];let px=null;for(let k=0;k<=K;k++){const u=Math.min(n,k/4),a=at(Math.max(0,u-.7)),b=at(Math.min(n,u+.7));let dx=b[0]-a[0],dy=(b[1]-a[1])*2;const m=Math.hypot(dx,dy)||1;const c=[(a[0]+b[0])/2,(a[1]+b[1])/2];pts.push([c[0],c[1],dx/m,dy/m,u])}
  const show=v.t*5;ctx.beginPath();for(const s of[1,-1]){const Q0=s>0?pts:pts.slice().reverse();for(const[x,y,dx,dy,u]of Q0){const w=(10.5-u*.75)*Math.max(0,Math.min(1,show-u));ctx.lineTo(x-dy*s*w,y+dx*s*w*.5)}}ctx.closePath();ctx.fillStyle='rgba(12,40,34,'+.78*al+')';ctx.fill();ctx.strokeStyle='rgba(134,190,104,'+.55*al+')';ctx.lineWidth=1.4;ctx.stroke();ctx.globalAlpha=al;
  pts.forEach(([x,y,dx,dy,u],i)=>{if(i%2||i<2)return;const q=Math.max(0,Math.min(1,show-u-.4));if(!q)return;const w=12.6-u*.75;for(const s of[-1,1]){const h=hash(i,s+3);rcFlower(x-dy*s*w,y+dx*s*w*.5+Math.sin(T*1.6+i)*.4,-dy*s,dx*s,(1.15+h*.4)*q,h)}});ctx.globalAlpha=1}
 const m=rcM();if(m){if(!m.gone2){ctx.strokeStyle='rgba(200,236,222,.35)';ctx.lineWidth=1;for(let i=0;i<2;i++){const q=(T*.6+i*.5)%1;ctx.globalAlpha=1-q;ctx.beginPath();ctx.ellipse(wx(m),FY(m.ry)-2,10+q*18,4+q*8,0,0,6.3);ctx.stroke()}ctx.globalAlpha=1}
  if(m.hook&&!m.gone2){const a=.5+.4*Math.sin(T*9),x0=wx(m),y0=FY(m.ry)-3,x1=TX(P.rx),y1=FY(P.ry)-3;ctx.strokeStyle='rgba(255,70,40,'+a+')';ctx.lineWidth=2.6;ctx.setLineDash([6,4]);ctx.lineDashOffset=T*22;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x0,y0);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(255,70,40,'+a*.3+')';ctx.beginPath();ctx.ellipse(x1,y1,22,11,0,0,6.3);ctx.fill()}
  for(const[a,b]of RCPOTS)if(!rcBroke([a,b],m)){// a place the boat will fit
   const h=RCPOTS.find(q=>q[1]===b&&q[0]===a+2&&!rcBroke(q,m)),k=RCPOTS.find(q=>q[0]===a&&q[1]===b+2&&!rcBroke(q,m)),c=h?[a+1,b]:k?[a,b+1]:null;if(!c)continue;const al=.22+.12*Math.sin(T*3);ctx.strokeStyle='rgba(255,224,138,'+al+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(TX(c[0]),FY(c[1])-4,10,5,0,0,6.3);ctx.stroke()}}
 ctx.restore()});
// Sella has the stern, and the bird is drawn in the water, not on it
{const f=mlLife;mlLife=function(L,on3){f(L,on3);if(!cur||cur.id!=='reedcuts'||!P)return;for(const d of L)if(d[3]===RC.b){d[0]=FY(P.ry)-15;d[6]=[TX(P.rx),FY(P.ry),-15]}// everybody in the boat is drawn over it, from any side
  if(pxGet('sella')){const ca=Math.cos(RC.a),sa=Math.sin(RC.a),E=RC.sel||(RC.sel={def:{id:'sella'},npc:1,ph:1,_fy:1,rx:0,ry:0,lx:0,ly:0});E.rx=P.rx-ca*1.12;E.ry=P.ry+sa*1.12;E.lift=5+Math.sin(T*1.7+1)*.5;E.face=RC.hx||E.face||1;E._fy=RC.hy<0?-1:1;E._ax=RC.hy?'v':'h';E._sl=T;const im=pxFrame(E,'sella'),z=FY(E.ry);if(im)L.push([z,()=>drawEnt(E,im,'npc'),,,,,[TX(E.rx),z,1]])}
  if(RC.top&&pxGet('stalker')){const d=Math.min(1,(RC.top.d||0)/1.2),E=RC.bird||(RC.bird={def:{id:'x'},npc:1,ph:0,_fy:1,face:-1,lx:0,ly:0});E.face=-1;E.rx=RCTOW[0]+(53-RCTOW[0])*d;E.ry=RCTOW[1]-.8+(12.8-RCTOW[1])*d;E.lift=69*(1-d*d)+Math.sin(d*3.14)*8;E._sl=T;const im=pxFrame(E,'stalker'),z=FY(RCTOW[1])+(d>.2?40:2);if(im)L.push([z,()=>drawEnt(E,im,'npc'),,,,,[TX(E.rx),FY(E.ry)+2,E.lift]])}}}
{const f=drawEnt;drawEnt=function(e,img,kind){if(e&&e.k==='rstalker'){if(e.gone2)return;const b=e.boss;e.boss=0;try{return f.apply(this,arguments)}finally{e.boss=b}}return f.apply(this,arguments)}}
Object.assign(FL,{rclamp:{n:'A Light',d:()=>'Three jam jars, two bits of green glass. "Come in."',acts:[]},rctower:{n:'A Bell Tower',d:()=>'The bell is just above the water. Something has been standing on the roof for a long time.',acts:[]},rcpot:{n:'Chimney Pots',d:()=>'Somebody\'s kitchen is under there.',acts:[]},rcroof:{n:'A Roof',d:()=>'Good tiles. The fish have it.',acts:[]}});
