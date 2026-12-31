// ================= A shift changes: the end of C02.2 (STORY.md) =================
// Nell keeps her three jobs on a slate in the hall. When he tells her two are done she chalks the second mark, and a tired woman comes
// in off the shrine road: two houses can take her watch now. She has left a slate at the third house. Whichever job he left behind
// shows from the market until it is done: people with buckets at the dry pump, the empty bowl going round, or grain all over the lane.
// flags.order: the jobs in the order he did them ('pump' 'stew' 'mill'). flags.third: the one left when he told her, or 'none'.
// flags.sfDay: the day the woman slept in the hall. flags.thirdTold: Nell has chalked the third mark.
const SFS={t:0,pump:3,drift:[],hop:null};
const sfDone=k=>k==='pump'?!!flags.pip_done:k==='stew'?!!flags.stew_done:Q('mill')>=2;
const SFJ=['pump','stew','mill'];
const sfOpen=k=>!!flags&&flags.third===k&&!sfDone(k)&&(k==='mill'||!flags.hour_home);
const sfMarks=()=>{const o=flags.order||[];return flags.thirdTold?o:flags.nettle_ok||SFS.two?o.filter(k=>k!==flags.third):o.slice(0,1)};
const sfTicks=()=>sfMarks().reduce((a,k)=>a|1<<SFJ.indexOf(k),0);
function sfNote(){if(!flags||state==='title')return;const o=flags.order=flags.order||[];for(const k of SFJ)if(sfDone(k)&&!o.includes(k))o.push(k);
  // a save from before this was written: whatever is still open is the job he left
  if(flags.nettle_ok&&flags.third===undefined){flags.third=SFJ.find(k=>!sfDone(k))||'none';if(flags.third==='none')flags.thirdTold=1}}

// ---------- the slates ----------
{const t0=p3Textures;p3Textures=function(){t0();const T=(n,c)=>b3Tex(n,c),B=b3Paint;
  T('nl_list',B(30,34,861,({F,P,R})=>{F(0,0,30,34,'#38424a');for(let i=0;i<50;i++)F(R()*28|0,R()*33|0,1+(R()*3|0),1,R()<.5?'#414c55':'#303940');const c='#dfe4e0',g='#8f9a9c';
   for(const y of[10,21])F(2,y,26,1,'#59666c');
   // a pump, a pot, a mill, and a line of writing after each
   F(4,3,2,6,c);F(3,2,4,1,c);F(6,4,3,1,c);F(8,5,1,1,c);F(1,3,3,1,c);P(8,7,c);
   F(2,15,7,1,c);F(3,16,5,3,c);F(2,14,1,1,c);F(8,14,1,1,c);P(4,12,g);P(6,13,g);
   F(4,27,3,5,c);F(5,26,1,1,c);for(let i=-3;i<4;i++){P(5+i,26+i,c);P(5+i,26-i,c)}
   for(const y of[4,15,26]){let x=11;while(x<20){const w=1+(R()*3|0);F(x,y,w,1,g);x+=w+1}x=11;while(x<18){const w=1+(R()*3|0);F(x,y+3,w,1,g);x+=w+1}}}));
  for(const v of[0,1])T('nl_note'+v,B(24,18,862,({F,R})=>{F(0,0,24,18,'#3a444c');for(let i=0;i<30;i++)F(R()*22|0,R()*17|0,2,1,R()<.5?'#434e57':'#323b42');for(const[y,e]of[[2,14],[5,20],[8,17]]){let x=3;while(x<e){const w=1+(R()*3|0);F(x,y,w,1,'#c2ccca');x+=w+1}}
   if(v){let x=8;while(x<20){const w=1+(R()*2|0);F(x,13,w,1,'#f0d890');x+=w+1}F(3,13,1,2,'#f0d890');F(4,14,1,2,'#f0d890');F(5,12,1,3,'#f0d890');F(6,11,1,2,'#f0d890')}}))}}
Object.assign(B3MAT,{nl_list:5,nl_note0:5,nl_note1:5});
ktMore({
 nllist:{n:'Nell\'s list',g:'Indoors',vs:8,f(M,{x,z,v}){const c=z-12,F=c+4;for(const a of[-1,1])p3Beam(M,'wood',[x+a*15,0,c+8],[x+a*8,56,c-3],2.6);p3Beam(M,'wood',[x,0,c-10],[x,52,c-3],2.4);b3Box(M,'woodL',x-18,x+18,12,14.6,c+2,c+8,{});
   b3Box(M,'wood',x-17,x+17,14.6,52,c+1,F-.4,{});p3Q(M,'nl_list',[x-15,17,F],[x+15,17,F],[x+15,50,F],[x-15,50,F],{ref:[x,30,c-20],sh:1.15});kbx(M,'canvas',x+11,c+6.4,4,1.6,14.6,16);
   // a tick for each job that is done: 1 pump, 2 stew, 4 mill
   SFJ.forEach((k,i)=>{if(!(v>>i&1))return;const Y=44.5-i*11;p3Beam(M,'canvas',[x+6,Y,F+.8],[x+8.4,Y-3.4,F+.8],1.5,{sh:1.8});p3Beam(M,'canvas',[x+8.4,Y-3.4,F+.8],[x+13,Y+4,F+.8],1.5,{sh:1.8})})}},
 nlnote:{n:'A slate',g:'Stone & old',f(M,{x,z,v}){const c=z-18;p3Q(M,'wood',[x-12.4,0,c+8],[x+12.4,0,c+8],[x+12.4,20,c+2],[x-12.4,20,c+2],{ref:[x,10,c-20]});p3Q(M,'nl_note'+(v?1:0),[x-10.8,1.6,c+8.1],[x+10.8,1.6,c+8.1],[x+10.8,18.4,c+2.9],[x-10.8,18.4,c+2.9],{ref:[x,10,c-20],sh:1.1});b3Box(M,'wood',x-12.4,x+12.4,19,20.4,c+.6,c+2.4,{});kbx(M,'canvas',x+15,c+8,3.4,1.6,0,1.6)},vs:2}});

// ---------- what each place shows ----------
const SFAT={pump:['town',36,12],stew:['town',32,19],mill:['road',31,20]};
function sfPlace(id){const k=flags&&flags.third,a=SFAT[k];if(!a||a[0]!==id||!sfDone(k)&&!sfOpen(k))return;mwPlace('nlnote',a[1],a[2],{v:sfDone(k)?1:0})}
{const M=MAPS.hall,ol=M.onLoad;M.onLoad=function(){SFS.two=0;SFS.hop=null;mwPlace('nllist',10,3,{v:sfTicks()});ol&&ol.call(this)}}
{const M=MAPS.road,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);sfPlace('road');if(sfOpen('mill')){const b=bldgs.find(b=>b.m3==='windmill'),N=exits.find(e=>e.to==='town');if(b&&N)sfSpill(gnPath([b.x,b.y+1],[N.x,N.y]),1,2)}}}
{const M=MAPS.town,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);SFS.pump=3;sfPlace('town');
  if(sfOpen('mill')){const N=exits.find(e=>e.to==='road');if(!N)return;const p=gnPath([N.x,N.y],[22,14]);GNL=[];gnAlong(p,1,3,7,{again:10});sfSpill(p,1,1)}}}
// grain that did land, lying in the ruts
function sfSpill(p,from,step){for(let i=from;i<p.length;i+=step){const h=hash(p[i][0]*7+i,p[i][1]*3);SFS.drift.push({x:TX(p[i][0])+(h-.5)*18,y:FY(p[i][1])+(hash(i,5)-.5)*6,tx:p[i][0],ty:p[i][1],k:i%3})}
  // the hens have found it
  const q=p[Math.min(p.length-1,6)];if(cur.id==='town'&&q)hens.slice(3,6).forEach((h,i)=>{h.hx=TX(q[0])+(i-1)*13;h.hy=FY(q[1])-3+(i%2)*7;h.x=h.tx=h.hx;h.y=h.ty=h.hy})}
const SFG=[0,1,2].map(k=>{const c=document.createElement('canvas');c.width=30;c.height=11;const g=c.getContext('2d'),R=rng(870+k);for(let i=0;i<90;i++){const a=R()*6.28,r=Math.pow(R(),.7);g.fillStyle=['#e8b858','#c89038','#f6d27c','#a87428'][(R()*4)|0];g.fillRect(Math.round(15+Math.cos(a)*r*13),Math.round(5.5+Math.sin(a)*r*4),R()<.3?2:1,1)}return c});
{const f=loadMap;loadMap=function(...a){SFS.drift=[];if(cutscene==='shift')cutscene=null;P&&(P._sf=null);sfNote();return f.apply(this,a)}}
{const f=mlLife;mlLife=function(L,on3){if(cur&&P)for(const d of SFS.drift)if(gnSeen(d))L.push([d.y-TH,()=>mlAt(d.x,0,d.y,()=>ctx.drawImage(SFG[d.k],-15,-6)),d.y,,,,[d.x,d.y,-TH]]);f(L,on3)}}

// ---------- who is here ----------
Object.assign(PX_NPC,{roadwoman:'roadwoman',buck1:'bucketgirl',buck2:'bucketman',buck3:'villager2'});
const sfWho={pump:['Tobin\'s','TOBIN'],stew:['Bramble\'s','BRAMBLE'],mill:['the mill','DUNNET']};
NPCS.push(
{id:'roadwoman',name:'A tired woman',map:'hall',still:1,nolane:1,face:-1,x:9,y:7,when:()=>flags.sfDay===dayNum(),spr:()=>S.gob[1],talk:()=>({start:'a',a:{who:'narr',t:'Fast asleep. She still has hold of the lantern.'}})},
...[['buck1','A girl with a bucket',18,'I turned it over. In case.'],['buck2','A man with a bucket',17,'It was this empty yesterday.'],['buck3','A customer',16,'I haven\'t got a bucket. I saw a queue.']].map(([id,name,x,t])=>({id,name,map:'town',still:1,nolane:1,face:1,x,y:12,when:()=>sfOpen('pump'),spr:()=>S.gob[1],talk:()=>({start:'a',a:{t}})})));
{const n=NPCS.find(q=>q.id==='nettle'),t0=n.talk;n.talk=function(o){sfNote();
  if(flags.met_nettle&&!flags.nettle_ok&&townDone()>=2)return{start:'a',a:{t:townDone()>2?'All three? Hold on.':'That\'s two. Hold on.',do:()=>{later(.1,sfShift)}}};
  if(flags.nettle_ok&&!flags.thirdTold&&SFS.two!==2&&sfDone(flags.third)&&!flags.hour_home)return{start:'a',a:{who:'narr',t:'She chalks the third mark slowly, so that it will last.',do:()=>{flags.thirdTold=1;sfChalk()},go:'b'},b:{t:'I only asked for two.',do:()=>{inv.pot++;shareXP(14);log('Nell gives you a potion.','#ffd23a')}}};
  return t0.call(this,o)}}
const sfMark=id=>id==='nettle'&&flags.nettle_ok&&!flags.thirdTold&&!flags.hour_home&&flags.third&&sfDone(flags.third)?['q','#ffd23a',0]:null;

// ---------- the scene ----------
function sfChalk(){for(const d of[0,.16])noise(.12,.09,3600,d);tone(1900,.05,'triangle',.02,1500,.14);const p=props.find(q=>q.kind==='nllist');if(p)rwLook(p,sfTicks()),burst(p.x+8,p.y-20,'#f4f0e4',6,24,50,1.2,.5)}
const sfN=id=>npcs.find(n=>n.id===id&&!n.gone);
function sfGo(id,pts,sp,fn){const n=id==='hero'?P:sfN(id);if(!n)return fn&&fn();n._sf={pts:pts.slice(),px:n.rx,py:n.ry,s:sp||4,fn}}
// a step of the scene, dropped if he is no longer in the hall (a save loaded half way through)
const sfThen=(t,f)=>{const m=npcs;later(t,()=>{if(cutscene==='shift'&&npcs===m)f()})};
function sfShift(){if(cutscene||flags.nettle_ok)return;cutscene='shift';travel=null;hideInfo();sfNote();flags.third=SFJ.find(k=>!sfDone(k))||'none';const all=flags.third==='none',w=sfWho[flags.third];
  // he steps off the carpet, so that she has somewhere to walk
  if(P.x>6&&P.x<10)sfGo('hero',P.x===6&&P.y===5?[]:gnPath([P.x,P.y],[6,5]).slice(1),4.2,()=>turnTo(P,1,-1));
  sfGo('nettle',[[9,sfN('nettle')?sfN('nettle').y:4],[9,3]],4.2,()=>{turnTo(sfN('nettle'),1,1);sfThen(.35,()=>{SFS.two=1;if(all)flags.thirdTold=1;sfChalk();swing(sfN('nettle'),1,0,0,2)});sfThen(1.5,()=>{
   SFX.step('wood',0);noise(.16,.1,300);const n=sfN('roadwoman')||placeNpc(NPCS.find(q=>q.id==='roadwoman'));n.x=n.rx=8;n.y=n.ry=10;n.clip=null;n._wn=1e9;for(const d of[.35,.55])tone(130,.07,'triangle',.12,90,d);
   sfGo('roadwoman',[[8,9]],2.4,()=>sfThen(.6,()=>sfGo('roadwoman',[[8,6]],2.6,()=>{turnTo(sfN('nettle'),-1,1);
    story([['narr','A woman comes in off the shrine road. She knocks on the door from the inside.'],['roadwoman','Is somebody taking the road?'],['nettle',(all?'Three':'Two')+' houses. Sit down.'],
     ...(all?[]:[['roadwoman','I left a slate at '+w[0]+'. So they know.']]),
     ['roadwoman','You want the shrine? West gate, up through the Grove. She\'ll ask you to hold something. Hold it higher than you think.']],()=>{if(cur.id!=='hall'||!sfN('roadwoman'))return;cutscene='shift';
      sfGo('roadwoman',[[9,6],[9,7]],2.2,()=>{const r=sfN('roadwoman');turnTo(r,-1,1);r._wa={k:'wait1',t0:T};sfThen(1,()=>{r._wa=null;r.clip='wait2';noise(.1,.06,260);
       sfThen(.7,()=>story([['narr','She is asleep before the lantern touches the floor.'],['nettle','Sister Ashlow. If anybody can wake the king. Here, for the road.']],()=>{cutscene=null;flags.nettle_ok=1;flags.sfDay=dayNum();SFS.two=2;dropGold(P.x,P.y,40);inv.pot+=2;log('Nell gives you 40 gold and 2 potions.','#ffd23a');questTick();renderQuestHud();hud()}))})})})})))})})}

// ---------- every frame ----------
function sfFrame(dt){if(!cur||state!=='play')return;
  for(const n of[P,...npcs]){const g=n._sf;if(!g)continue;const q=g.pts[0];if(!q){n._sf=null;g.fn&&g.fn();break}const dx=q[0]-g.px,dy=q[1]-g.py,d=Math.hypot(dx,dy),m=g.s*dt;if(d<=m){g.px=n.rx=q[0];g.py=n.ry=q[1];n.x=Math.round(q[0]);n.y=Math.round(q[1]);g.pts.shift()}else{if(Math.abs(dx)>.01)n.face=Math.sign(dx);n._fy=dy<-.01?-1:1;n.rx=g.px+=dx/d*m;n.ry=g.py+=dy/d*m;n.x=Math.round(n.rx);n.y=Math.round(n.ry)}}
  if(cur.id==='hall'&&flags.sfDay===dayNum()&&!cutscene){const r=sfN('roadwoman');if(r)r.clip='wait2'}
  // the front of the queue tries the pump again, just to be sure
  if(cur.id==='town'&&!cutscene&&!dlg&&sfOpen('pump')&&(SFS.pump-=dt)<0){SFS.pump=4+Math.random()*3;const n=sfN('buck1');if(n){swing(n,1,-1,0,3);if(Math.hypot(P.x-19,P.y-12)<9){tone(240,.09,'square',.025,150);noise(.09,.05,700,.05);if(!SFS.said&&Math.hypot(P.x-18,P.y-12)<6){SFS.said=1;cartBark('buck1','Nothing. Still nothing.',3)}}}}}

// ---------- things to look at ----------
const SFSAY={pump:['We have your watch. Mend the pump.','Took it back. It works. T.'],stew:['We have your watch. Feed them first.','Took it back. Come and eat.'],mill:['We have your watch. Sit down.','Slept. Mine again tonight.']};
Object.assign(FL,{
 nllist:{n:'Nell\'s List',d:()=>{const m=sfMarks();return[['pump','The pump'],['stew','Bramble\'s stew'],['mill','The mill']].map(([k,t])=>t+(m.includes(k)?': done.':'.')).join(' ')},acts:[]},
 nlnote:{n:'A Slate',d:()=>{const k=flags.third,s=SFSAY[k];return s?'"'+sfWho[k][1]+'. '+s[0]+'"'+(sfDone(k)?' Under it, in another hand: "'+s[1]+'"':''):''},acts:[]}});
