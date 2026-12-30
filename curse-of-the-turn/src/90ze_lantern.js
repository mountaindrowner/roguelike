// ================= Lantern Night (C05.1): the bath, the little forest, the puppet show =================
// The town's rows are the user's and are not changed. The festival is put down when the town loads.
//   flags.lnBath   he chose a bath; the green is dressed from then on
//   flags.scenery  who holds the far end: 'tobin' | 'ashlow' | 'grell' | 'alone'  (read again much later)
//   flags.lnShow   the show has been seen · flags.lnLamp he has a lantern for the tower
//   flags.lnMissed the show began without him (it starts at dusk whether he has sat down or not); flags.scenery is then 'none'
const LN={down:[20,14],sheet:[17,15],seat:[17,16],nell:[16,16],end:[15,15],hold:[14,15],post:[13,15],bread:[25,15],
  flats:[[12,14,0],[13,14,1],[14,14,2],[15,14,3],[16,14,0],[17,14,1],[18,14,2],[19,14,3],[20,14,0],[24,14,1],[27,14,2],[30,14,3],[33,15,0]],
  poles:[[13,17],[21,16,1],[23,15],[9,12,1],[25,12],[31,14,1],[16,11,1]],
  kids:[[15,16,'slinggirl'],[14,16,'onionboy'],[14,17,'onionsis'],[15,17,'slingboy'],[16,17,'cartgirl'],[17,17,'bucketgirl']]};
const LNS={pm:0,t:0,pup:null,sea:0,seaT:0,gi:0,gt:0,star:0,starT:0,lamp:null};
const lnSet=()=>!!flags&&!!flags.lnBath&&!flags.feast_done;
const lnAfter=()=>!!flags&&!!flags.hour_taken&&!!flags.feast_done,lnWalk=()=>lnSet()||lnAfter();
const lnN=id=>npcs.find(n=>n.def.id===id&&!n.gone);
const lnWith=cid=>party.some(h=>h.cid===cid);
const lnThen=(t,f)=>{const m=npcs;later(t,()=>{if(npcs===m&&state==='play')f()})};

// ---------- what it is made of ----------
{const t0=p3Textures;p3Textures=function(){t0();const B=b3Paint;
 b3Tex('ln_sea',B(24,22,811,({g,F,P})=>{g.clearRect(0,0,24,22);for(let x=0;x<24;x++){const h=Math.round(5+3*Math.sin(x*.8)+1.5*Math.sin(x*2.1));F(x,h,1,22-h,x%7<4?'#2e6a8a':'#2a6080');P(x,h,'#eef6f0');if(x%3===0)P(x,h+1,'#bfe0e0')}
   for(const[x,y]of[[3,12],[9,15],[15,11],[20,16],[6,19],[13,18]]){F(x,y,3,1,'#5aa0b4');P(x+3,y+1,'#5aa0b4')}F(0,21,24,1,'#1a3e54')}));
 b3Tex('ln_seac',B(16,8,812,({F,P,R})=>{F(0,0,16,8,'#2c6888');for(let x=0;x<16;x++){P(x,(x%4<2?0:1),'#dff0ee');if(R()<.4)P(x,3+(R()*4|0),'#4e94ac')}F(0,7,16,1,'#1c4660')}));
 b3Tex('ln_paper',B(8,10,813,({F,P})=>{F(0,0,8,10,'#f6c860');F(1,1,6,8,'#ffe9a0');F(2,3,4,4,'#fff6d0');for(const y of[2,5,8])F(0,y,8,1,'#e0a040');F(0,0,8,1,'#8a4a1c');F(0,9,8,1,'#8a4a1c')}));
 b3Tex('ln_crust',B(8,8,814,({F,P,R})=>{F(0,0,8,8,'#a8703a');for(let i=0;i<14;i++)P(R()*8|0,R()*8|0,R()<.5?'#c48a4a':'#8a5628');F(0,0,8,1,'#d09a58')}));
 b3Tex('ln_crumb',B(6,6,815,({F,P,R})=>{F(0,0,6,6,'#f2e2b8');for(let i=0;i<6;i++)P(R()*6|0,R()*6|0,'#e2cc98');F(0,0,6,1,'#b88448');F(0,5,6,1,'#b88448')}))}}
Object.assign(B3MAT,{ln_sea:6,ln_seac:8,ln_paper:3,ln_crust:9,ln_crumb:9});

ktMore({
 // a cupboard door on its end, propped from behind. Four of them make one wood. v4 has gone over.
 lnflat:{n:'A cupboard door',g:'Lantern Night',big:1,vs:5,f(M,{x,z,v}){const c=z-12;
   if(v===4){kbx(M,'nl_back',x,c+2,44,18,0,1.6);kbx(M,'wood',x+15,c-6,2,12,0,1.2);return}
   b3Q(M,'nl_door'+(v%4),[x-11,0,c+4],[x+11,0,c+4],[x+11,44,c-2],[x-11,44,c-2],22,44,{ref:[x,20,c-40],ol:false});
   kbx(M,'nl_back',x,c-3,22,1,1,44);p3Beam(M,'wood',[x+4,31,c-3],[x+7,0,c-12],1.6)}},
 // a bedsheet on the washing line. The strip of sea along the hem is v0 low, v1 high.
 lnsheet:{n:'A bedsheet',g:'Lantern Night',big:1,vs:2,f(M,{x,z,v}){const c=z-12;
   for(const a of[-37,37]){kbx(M,'stoneD',x+a,c,7,7,0,3);kbx(M,'wood',x+a,c,3,3,3,42);kbx(M,'wood',x+a,c,9,2,38,40)}
   p3Beam(M,'p_rope',[x-37,39.5,c],[x+37,39.5,c],.8);
   kbx(M,'sr_linen',x,c,68,.9,5,39);kbx(M,'sr_linen',x,c+.9,68,.5,31,39.6);
   for(const a of[-28,-9,10,29])kbx(M,'woodL',x+a,c+.6,1.6,2,37,41.5);
   kbx(M,'ln_seac',x,c+1.6,69,.8,2,v?15:8)}},
 // the far end of the scenery: a board of sea on a hinge. v0 down, v1 the swell, v2 nobody is holding it.
 lnsea:{n:'The far end',g:'Lantern Night',big:1,vs:4,f(M,{x,z,v}){const c=z-12;
   if(v===3){b3Q(M,'nl_door2',[x-11,0,c+3],[x+11,0,c+3],[x+11,44,c+1],[x-11,44,c+1],22,44,{ref:[x,20,c-40],ol:false});kbx(M,'nl_back',x,c,22,1,1,44);return}
   if(v===2){kbx(M,'ln_seac',x+3,c+3,24,16,0,1.4);kbx(M,'wood',x-11,c,3,3,0,10);return}
   kbx(M,'wood',x-12,c,3,3,0,12);kbx(M,'k_gold',x-11.6,c+1.9,2.4,.8,7,11);
   const r=v?7:0;b3Q(M,'ln_sea',[x-12,2,c+2],[x+12,2+r,c+2],[x+12,24+r,c+2],[x-12,24,c+2],24,22,{ref:[x,10,c-40],ol:false});
   p3Beam(M,'wood',[x+8,14+r,c+1],[x+10,0,c-8],1.4)}},
 // paper lanterns on a pole. v1 carries one.
 lnpole:{n:'Paper lanterns',g:'Lantern Night',big:1,vs:2,f(M,{x,z,v}){const c=z-12;
   kbx(M,'stoneD',x,c,6,6,0,2.4);kbx(M,'wood',x,c,2.2,2.2,2.4,42);kbx(M,'wood',x,c,v?12:22,1.6,39,40.6);
   for(const a of v?[5]:[-9,9]){kbx(M,'p_rope',x+a,c,.6,.6,35,39);kbx(M,'ln_paper',x+a,c,6.4,6.4,26,35);kbx(M,'p_iron',x+a,c,4.4,4.4,35,36);kbx(M,'p_iron',x+a,c,4.4,4.4,25,26)}}},
 // yesterday's bread, cut thin enough to read by
 lnbread:{n:'A bread table',g:'Lantern Night',big:1,f(M,{x,z}){const c=z-12;
   for(const[a,b]of[[-9,-4],[9,-4],[-9,4],[9,4]])kbx(M,'wood',x+a,c+b,2,2,0,11);kbx(M,'woodL',x,c,23,12,11,13);
   kbx(M,'ln_crust',x-6,c-1,9,5,13,17);kbx(M,'wood',x-6,c+2,12,5,13,13.6);
   for(let i=0;i<6;i++)kbx(M,'ln_crumb',x+1+i*1.7,c+2.5,.7,5,13,18.5);
   kbx(M,'ln_paper',x+6,c-2,4.2,4.2,13.4,19.4);kbx(M,'p_iron',x+6,c-2,3,3,19.4,20.2);kbx(M,'p_iron',x-1,c+4.4,7,.8,13,13.5)}}});

// ---------- the puppets: flat things on sticks ----------
const lnPup=(()=>{const C={};
  function base(k){const c=document.createElement('canvas');c.width=16;c.height=38;const g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
    R(7,18,2,20,'#6a4a2a');R(7,18,1,20,'#8a6238');
    if(k==='sun'){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-8);if(d<7.6)R(x,y,1,1,d>6.4?'#8a4a14':d>4.6?(((Math.atan2(y-8,x-7.5)*6/Math.PI+12)|0)%2?'#f0a428':'#e08a20'):'#ffd850')}
      R(5,7,1,2,'#7a3c10');R(10,7,1,2,'#7a3c10');R(6,11,4,1,'#7a3c10')}
    else if(k==='clock'){for(let y=1;y<17;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-9);if(d<7.6)R(x,y,1,1,d>6.2?'#7a5a1c':d>5.4?'#d8b050':'#efe6cc')}
      for(const[x,y]of[[7,3],[7,14],[2,9],[13,9]])R(x,y,2,1,'#3a2c20');R(7,5,1,5,'#2a2420');R(8,9,3,1,'#2a2420');R(7,9,2,1,'#c8402a')}
    else{const sea=k==='sea'||k==='sea1',i=sea?0:+k.slice(1),robe=sea?['#2a7a8a','#3c98a4','#bfe6e0']:[['#8a3a2a','#b85a3a','#f0c070'],['#4a5a9a','#6a7cc0','#e0e4f8'],['#5a8a3a','#7cb050','#eef0b0'],['#7a4a8a','#a06cb4','#f0d0f0'],['#9a7a2a','#c8a040','#fff0b0'],['#3a6a6a','#58908c','#d0f0e8'],['#8a4a5a','#b86c7c','#f8d8d8'],['#5a5a5a','#84848a','#e8e8ee'],['#2a5a3a','#48804c','#c8e8b8'],['#9a5a2a','#c88048','#f8e0b8'],['#4a3a7a','#6c58a8','#d8d0f8']][i%11];
      R(4,8,8,10,robe[0]);R(5,8,6,9,robe[1]);R(3,10,2,5,robe[0]);R(11,10,2,5,robe[0]);R(5,16,6,1,robe[2]);
      R(5,2,6,6,'#e8c49c');R(5,2,6,1,'#c89a70');R(6,4,1,1,'#2a2420');R(9,4,1,1,'#2a2420');
      if(sea){R(4,1,8,2,'#1e5a6a');R(4,3,1,6,'#1e5a6a');R(11,3,1,6,'#1e5a6a');R(6,0,1,1,'#f4f0e0');R(9,0,1,1,'#f4f0e0');
        R(6,6,4,1,'#fffaf0');R(8,6,1,1,'#3a2420');// the chipped front tooth
        R(5,18,2,2,'#c8302a');if(k==='sea')R(9,18,2,2,'#c8302a');else R(9,18,2,1,'#e8c49c')}
      else{R(6,6,4,1,'#8a4a3a');const hat=robe[2];if(i%3===0){R(5,0,6,2,hat);R(7,-1,2,1,hat)}else if(i%3===1){R(4,1,8,1,hat);R(6,0,4,1,hat)}else{R(5,1,1,1,hat);R(7,0,2,2,hat);R(10,1,1,1,hat)}}}
    return c}
  function turn(c,a,keep){const d=document.createElement('canvas');d.width=40;d.height=38;const g=d.getContext('2d');g.imageSmoothingEnabled=false;g.translate(20,keep?30:19);g.rotate(a);g.drawImage(c,-8,keep?-30:-19);return d}
  return(k,a)=>{const id=k+(a||'');if(C[id])return C[id];const b=C[k]||(C[k]=base(k));return C[id]=a==='lie'?turn(b,Math.PI/2,0):a==='list'?turn(b,.34,1):b}})();
const LNPUP=['sun','clock','sea',...Array.from({length:11},(_,i)=>'g'+i)];
const lnGodX=i=>16.2+i*.236;
SPEAK.lnvoice={name:'Behind the sheet',img:()=>lnPup('sun'),tint:'#ffd880'};
SPEAK.lnkid={name:'A very small girl',img:()=>pxGet('slinggirl')?PX.slinggirl.port:S.gob[1]};
SPEAK.lngoddess={name:'',img:()=>lnPup('sea')};

// ---------- who is here ----------
Object.assign(PX_NPC,{lnnell:'nettle',lnhold:'dwarf'});LN.kids.forEach((k,i)=>{PX_NPC['lnk'+i]=k[2]});
{const f=pxNeeds;pxNeeds=function(id){const s=f(id);if(id==='town'&&!lnSet()){const keep=new Set();for(const n of NPCS)if(n.map==='town'&&!/^ln/.test(n.id)&&PX_NPC[n.id])keep.add(PX_NPC[n.id]);for(const k of LN.kids)if(!keep.has(k[2]))s.delete(k[2])}
  if(id==='town'&&lnSet()&&flags.scenery&&flags.scenery!=='alone'&&flags.scenery!=='none')s.add({tobin:'dwarf',ashlow:'tiefling',grell:'orc'}[flags.scenery]);return s}}
const LNKID=['Shh. It is starting.','I had four fried doughs.','Which one is the sea?'],LNKID2=['She still had her shoes on!','The sea got tired again.','I had five fried doughs.'];
NPCS.push({id:'lnnell',name:'Nell',map:'town',x:16,y:16,still:1,nolane:1,when:()=>lnSet(),at:()=>LN.nell,spr:()=>S.gob[3],talk:()=>lnNellTalk()},
 {id:'lnhold',name:'',map:'town',x:14,y:15,still:1,nolane:1,when:()=>lnSet()&&!!flags.scenery&&flags.scenery!=='alone'&&flags.scenery!=='none'&&!lnWith({tobin:'pip',ashlow:'ashlow',grell:'grell'}[flags.scenery]),spr:()=>look({tobin:'dwarf',ashlow:'tiefling',grell:'orc'}[flags.scenery]||'dwarf'),
  talk:()=>({start:'a',a:{t:{tobin:'It is a hinge. Hinges are meant to move.',ashlow:'Eleven gods I can do. The youngest one, no. Listen to him.',grell:'I am a mountain. Mountains do not mind.'}[flags.scenery]||'...'}})},
 ...LN.kids.map((k,i)=>({id:'lnk'+i,name:i?'A sticky child':'A very small girl',map:'town',x:k[0],y:k[1],still:1,nolane:1,when:()=>lnSet(),spr:()=>S.gob[1],
   talk:()=>({start:'a',a:{t:!i?(flags.lnShow?'My arm is tired. Do not tell.':'Is the sea one coming?'):(flags.lnShow?LNKID2:LNKID)[i%3]}})})),
 ...LNPUP.map((k,i)=>({id:'lnp'+i,name:k==='sun'?'The sun':k==='clock'?'The clock':k==='sea'?'The sea goddess':'A god',map:'town',x:17,y:15,still:1,nolane:1,when:()=>lnSet()&&!!flags.lnShow,spr:()=>lnPup(k),
   talk:()=>({start:'a',a:{who:'narr',t:k==='sea'?'One front tooth is chipped. Every old picture has it.':k==='sun'?'It goes round evenly, as long as somebody minds the washers.':k==='clock'?'A brass washer for a face.':'In bed, to the chin.'}})})));
// the hold-up's own picture and name follow whoever it is
{const d=NPCS.find(n=>n.id==='lnhold');Object.defineProperty(d,'name',{get:()=>({tobin:'Tobin',ashlow:'Sister Ashlow',grell:'Grell'}[flags&&flags.scenery]||'')});
 const pk=PX_NPC;Object.defineProperty(pk,'lnhold',{get:()=>({tobin:'dwarf',ashlow:'tiefling',grell:'orc'}[flags&&flags.scenery]||'dwarf'),enumerable:true,configurable:true})}
// people who are somewhere else on Lantern Night
{const f=nellAt;nellAt=function(){return lnSet()?'fest':f()}}
{const n=NPCS.find(q=>q.id==='nettle'),w=n.when;n.when=function(){return!lnSet()&&(!w||w.call(this))}}
{const n=NPCS.find(q=>q.id==='pip'),w=n.when;n.when=function(){return!(lnSet()&&flags.scenery==='tobin')&&(!w||w.call(this))}}
{const n=NPCS.find(q=>q.id==='pebble'),a=n.at;n.at=function(){return lnSet()?[18,17]:a?a.call(this):[n.x,n.y]}}
{const b=NPCS.find(q=>q.id==='bramble'),t0=b.talk,a=b.at;b.at=function(){return lnSet()?[26,15]:a?a.call(this):[b.x,b.y]};Object.defineProperty(b,'wander',{get:()=>!lnSet(),configurable:true});
 b.talk=function(o){return lnSet()?{start:'a',a:{t:'Yesterday\'s bread. Cut it thin enough and a lantern shines through.'}}:t0.call(this,o)}}
// the girl with the small boots walks the watch with a candle stub, on her own clock
{const b=NPCS.find(q=>q.id==='bootgirl'),t0=b.talk,a=b.at;b.at=function(){if(!lnWalk())return a?a.call(this):[b.x,b.y];LNS.gi=Math.floor(Date.now()/520)%WKPATH.length;return WKPATH[LNS.gi]};
 b.talk=function(o){return lnAfter()?{start:'a',a:{t:pick(['I said the words. Somebody has to walk it.','Past the pear door, down by the kitchen, round.'])}}:lnSet()?{start:'a',a:{t:pick(['Shh. I am counting doors.','It is only a candle stub. It still counts.','Past the pear door, down by the kitchen, round. I have it.'])}}:t0.call(this,o)}}

// ---------- the reward ----------
{const g=NPCS.find(q=>q.id==='grub'),t0=g.talk;g.talk=function(o){const c=t0.call(this,o),RW={rw:{t:'A reward! Anything in Our treasury. Nell, show him.',go:'rw2'},rw2:{who:'narr',t:'You are shown the treasury. It is a short visit.',o:[['A bath.',()=>{lnBath();return null}]]}};
  if(!flags.hourstone||flags.feast_done||flags.lnBath)return c;
  if(c&&c.g&&c.h){c.h.go='rw';return Object.assign(c,RW)}
  if(flags.hour_home)return Object.assign({start:'rw'},RW);return c}}
function lnBath(){if(flags.lnBath)return;flags.lnBath=1;travel=null;hideInfo();fadeT=1;fadeFn=()=>{const m=minuteOf()%1440,to=m>=17*60&&m<20*60?m+40:18*60,add=(to-m+1440)%1440;clock+=add*100;nextTick=Math.ceil(clock/100)*100+100;{const now=minuteOf();flags.lnAt=Math.max(Math.floor(now/1440)*1440+19*60+40,now+50)}
  for(const p of party){p.down=false;p.hp=p.max}loadMap('town','inn');questTick();bigText('LANTERN NIGHT','#ffd080','Nell has taken every door off her cupboards');autoSave()}}
// the show does not wait for somebody who is in another place: it is found already going
{const f=loadMap;loadMap=function(...a){const r=f.apply(this,a);if(flags&&lnSet()&&!flags.lnShow&&state==='play'&&!cutscene){if(lnDue()){lnMiss();if(cur.id==='town')loadMap('town',[leader().x,leader().y])}}return r}}
// her cupboards at home have no doors on them tonight
{const M=MAPS.nellhouse,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);if(flags&&lnWalk()&&state!=='title')props=props.filter(p=>p.kind!=='pdoor')}}

// ---------- the green, dressed ----------
function lnSeaV(){return!flags.scenery||flags.scenery==='none'?2:flags.scenery==='alone'?3:flags.scenery==='tobin'&&LNS.sea?1:0}
{const M=MAPS.town,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);LNS.pm=0;LNS.girlHold=0;LNS.lamp=null;LNS.pup=null;LNS.climb=LNS.mount=LNS.kid=null;LNS.hem=0;if(!lnWalk()||state==='title')return;const aft=!lnSet();
  const block=(x,y,p)=>{if(map[y]&&map[y][x]!=null){if(p)p.m0=map[y][x];map[y][x]=5}};
  rtPut('rwpost',LN.post[0],LN.post[1],{as:'lnpost'});block(LN.post[0],LN.post[1]);
  for(const[x,y,v]of LN.flats){const dn=flags.hour_taken&&x===LN.down[0]&&y===LN.down[1],p=rtPut('lnflat',x,y,{v:dn?4:v});if(!dn)block(x,y,p)}
  const s=rtPut('lnsheet',LN.sheet[0],LN.sheet[1],{v:0});s.fy=LN.sheet[1]+.55;for(const a of[-1,0,1])block(LN.sheet[0]+a,LN.sheet[1]);
  rtPut('lnsea',LN.end[0],LN.end[1],{v:lnSeaV()});block(LN.end[0],LN.end[1]);
  for(const[x,y,v]of LN.poles){rtPut('lnpole',x,y,{v:v||0,lamp:'w',lh:30,r:2});block(x,y)}
  if(!aft){rtPut('lnbread',LN.bread[0],LN.bread[1],{lamp:'f',lh:16,r:2});block(LN.bread[0],LN.bread[1])}
  for(const n of npcs){const id=n.def.id;if(/^lnk/.test(id)||id==='pebble')turnTo(n,0,-1);if(id==='bramble')turnTo(n,-1,0);if(id==='lnnell')turnTo(n,flags.lnShow?0:1,flags.lnShow?-1:1);if(id==='lnhold')turnTo(n,1,0);if(id==='lnk0'&&flags.lnShow){n.nudge=17;n.lift=5;turnTo(n,1,0)}}
  const g=lnN('bootgirl');if(g){LNS.lamp={x:TX(g.x),y:FY(g.y)-10,k:aft?'w':'f',tx:g.x,ty:g.y,r:aft?3:2};lamps.push(LNS.lamp)}
  if(aft)return;if(flags.scenery==='grell')lnClimb();if(flags.lnShow)lnPupSet('even')}}
Object.assign(FL,{lnpost:{n:'The washing post',d:()=>'The forest starts here. The sheet is off her own bed.',acts:[]},
 lnflat:{n:'A cupboard door',d:o=>o.m3o&&o.m3o.v===4?'Face down in the grass, with a boot print on the back.':'One wood, painted across every door she owns. It runs from the washing post to the pear tree.',acts:[]},
 lnsheet:{n:'A bedsheet',d:()=>flags.lnShow?'The sea rises and falls. Somebody small is getting tired.':'Pegged along the washing line. Something behind it is whispering.',acts:[]},
 lnsea:{n:'The far end',d:()=>flags.scenery==='none'?'The far end of the scenery, in the grass. Nobody held it.':!flags.scenery?'The far end of the scenery. It will not stay up by itself.':flags.scenery==='tobin'?'The sea. Tobin has put it on a hinge. It has a slightly alarming swell.':flags.scenery==='alone'?'A tree. You held it. It has stayed up since.':'The sea, held up.',acts:[]},
 lnpole:{n:'Paper lanterns',d:()=>'Every house has made two.',acts:[]},
 lnbread:{n:'Yesterday\'s bread',d:()=>'Sliced thin enough to shine a lantern through.',acts:[]}});

// ---------- Nell, and who holds the far end ----------
function lnNellTalk(){
  if(!flags.scenery){const o=[];if(flags.pip_done||lnWith('pip'))o.push(['Tobin','t']);if(flags.met_ashlow||lnWith('ashlow'))o.push(['Ashlow','a']);if(flags.grellFreed||lnWith('grell'))o.push(['Grell','g']);o.push(['I will.','i'],['Not yet',null]);
    const set=(w,more)=>()=>{flags.scenery=w;const s=props.find(p=>p.kind==='lnsea');if(s)rwLook(s,lnSeaV());if(w!=='alone'&&!lnN('lnhold')){const d=NPCS.find(n=>n.id==='lnhold');if(d.when()){const h=placeNpc(d);turnTo(h,1,0)}}more&&more();SFX.step&&SFX.step('wood',0);autoSave()};
    return{start:'q',q:{t:'The far end will not stay up. Who holds it?',o},
     t:{who:'narr',t:'Tobin builds a hinge. The sea gets a slightly alarming swell.',do:set('tobin')},
     a:{who:'narr',t:'Ashlow does every voice in the show but the youngest god\'s. That one makes her laugh.',do:set('ashlow')},
     g:{who:'narr',t:'Grell plays a mountain. Then the children find out they can climb him.',do:set('grell',lnClimb)},
     i:{who:'narr',t:'You hold a tree. Inch goes from lantern to lantern, being a very undecided star.',do:set('alone',()=>{LNS.star=1})}}}
  if(!flags.lnShow)return{start:'q',q:{t:'Sit. It is starting.',o:[['Sit down',()=>{lnShow();return null}],['The puppet\'s tooth?','p'],['Not yet',null]]},
    p:{who:'lngoddess',t:'The sea goddess has a tiny chipped front tooth.',go:'p2'},p2:{t:'Every old picture has it. I spent the morning breaking it on purpose.'}};
  return{start:'q',q:{t:flags.lnLamp?'Stay as long as you like. The tower will keep.':flags.lnMissed?'You missed the gods. The far end fell over twice. Take a lantern up to the tower.':'Take a lantern up to the tower. Tess is waiting on one.',do:()=>{if(!flags.lnLamp)lnLampGive()}}}}
function lnLampGive(){if(flags.lnLamp)return;flags.lnLamp=1;toast('A LANTERN','For the clock tower. No hurry.');SFX.buy&&SFX.buy();questTick();autoSave()}
// two of them go up the mountain
function lnClimb(){const g=lnN('lnhold')||party.find(h=>h.cid==='grell');LNS.climb=g?[lnN('lnk4'),lnN('lnk5')].filter(Boolean):null;LNS.mount=g||null}

// ---------- the show ----------
function lnPupSet(mode){if(!LNS.pup){LNS.pup=LNPUP.map((k,i)=>{let n=lnN('lnp'+i);if(!n){n=placeNpc(NPCS.find(q=>q.id==='lnp'+i))}n.k=k;n.lift=-30;n.zk=FY(LN.sheet[1])+.2;n.ry=LN.sheet[1];n.y=LN.sheet[1]-1;return n})}LNS.pm=mode;LNS.t=0}
function lnShow(){if(cutscene||flags.lnShow)return;cutscene='ln';travel=null;hideInfo();
  const V=flags.scenery==='ashlow'?'ashlow':'lnvoice',kid=lnN('lnk0'),nell=lnN('lnnell');
  const done=()=>{flags.lnShow=1;cutscene=null;lnLampGive();questTick();autoSave()};
  // a friend who is travelling with him goes round to the far end for the show
  const play=()=>{{const hm=party.find(h=>h.cid&&h.cid===flags.scenery&&h!==P);if(hm&&!hm.down){hm.x=LN.hold[0];hm.y=LN.hold[1];turnTo(hm,1,0)}}lnPupSet('rise');story([[V,'Long ago, twelve gods fought over the sun.',()=>{LNS.pm='fight';LNS.t=0}],
    [V,'Where it lingered, the rivers shrank into their beds. Where it never came, whole forests stood upright under ice.'],
    [V,'For nine winters there were people who could see summer from their front doors, and could never walk far enough to reach it.'],
    ['narr','The gods give the sun to a clock. The puppeteer puts all twelve to bed.',()=>{LNS.pm='bed';LNS.t=0}],
    ['lnkid','The sea goddess still has her shoes on.'],
    ['narr','The girl takes off a shoe. Twelve tiny brass washers inside. The puppet lists sideways.',()=>{LNS.pm='list';LNS.t=0;LNS.kid=kid||null;if(kid)turnTo(kid,1,-1)}],
    ['narr','Nell puts one back. It takes three on the other side before the sun moves evenly again.',()=>{LNS.pm='even';LNS.t=0;SFX.pick&&SFX.pick()}],
    ['lnkid','How often does somebody have to stand behind the sheet and do that?'],
    ['nettle','All through the show.'],
    ['narr','The girl puts a hand under the hem. For the rest of the show, the sea rises and falls whenever she gets tired.',()=>{LNS.hem=1}],
    ['nettle','Take a lantern up to the tower when you like. Tess is waiting on one.']],done)};
  const sit=()=>{sfGo('hero',[LN.seat],3,()=>{P.x=LN.seat[0];P.y=LN.seat[1];turnTo(P,0,-1);if(nell)turnTo(nell,0,-1);lnThen(.4,play)})};
  const m=minuteOf()%1440;if(m<19*60+5&&m>=5*60){fadeT=1;fadeFn=()=>{const add=(19*60+10-(minuteOf()%1440)+1440)%1440;clock+=add*100;nextTick=Math.ceil(clock/100)*100+100;lnThen(.2,sit)}}else sit()}

// the house in front of the green goes thin while the show is on, so the roof is not in the audience
{const f=b3Fade;b3Fade=function(b,H,fy){const a=f(b,H,fy);return LNS.zoom>.02&&b&&b.n==='Pebble\'s House'?Math.min(a,1-Math.min(1,LNS.zoom/.4)*.9):a}}
function lnCam(){return cutscene==='ln'&&cur&&cur.id==='town'&&LNS.pm?{rx:17,ry:14.3}:null}
// the show starts at dusk (or a little after his bath, if that ran late), whether he has sat down or not
function lnDue(){if(flags.lnAt)return minuteOf()>=flags.lnAt;const m=minuteOf()%1440;return m>=19*60+40||m<5*60}
function lnMiss(){if(flags.lnShow||!lnSet())return;flags.lnShow=1;flags.lnMissed=1;if(!flags.scenery)flags.scenery='none';questTick();
  if(cur&&cur.id==='town'&&state==='play'){lnPupSet('even');const k=lnN('lnk0');if(k){k.nudge=17;k.lift=5;turnTo(k,1,0)}const n=lnN('lnnell');if(n)turnTo(n,0,-1);toast('LANTERN NIGHT','The show has started.')}}
// ---------- every frame ----------
function lnFrame(dt){{const want=cutscene==='ln'&&LNS.pm&&cur&&cur.id==='town'?.4:0;LNS.zoom=(LNS.zoom||0)+(want-(LNS.zoom||0))*Math.min(1,dt*1.6);if(LNS.zoom<.004&&!want)LNS.zoom=0;if(LNS.zoom||LNS.zh){JX.hold=LNS.zoom;LNS.zh=LNS.zoom>0}}
  if(!cur||cur.id!=='town'||!lnWalk()||state==='title')return;
  // the girl on the watch route
  const g=LNS.girlHold?null:lnN('bootgirl');if(g){LNS.gt+=dt;if(LNS.gt>.52){LNS.gt=0;const N=WKPATH.length,nx=WKPATH[(LNS.gi+1)%N];if(!(heroAt(nx[0],nx[1])||npcAt(nx[0],nx[1])||map[nx[1]][nx[0]]===5)){LNS.gi=(LNS.gi+1)%N;wkMove(g,nx[0],nx[1])}else if(map[nx[1]][nx[0]]===5)LNS.gi=(LNS.gi+1)%N}
    if(LNS.lamp){LNS.lamp.x=TX(0)+g.rx*TW+(g.face||1)*5;LNS.lamp.y=FY(0)+g.ry*TH-10;LNS.lamp.tx=g.x;LNS.lamp.ty=g.y}}
  if(!lnSet())return;
  if(!flags.lnShow&&!cutscene&&!dlg&&fadeT<=0&&state==='play'){if(lnDue())lnMiss()}
  // Tobin's hinge
  if(flags.scenery==='tobin'){LNS.seaT+=dt;if(LNS.seaT>.8){LNS.seaT=0;LNS.sea^=1;const s=props.find(p=>p.kind==='lnsea');if(s)rwLook(s,lnSeaV())}}
  // Inch, an undecided star
  if(flags.scenery==='alone'&&!dlg){LNS.starT+=dt;if(LNS.starT>1.3){LNS.starT=0;LNS.star=(LNS.star+1+(Math.random()*2|0))%LN.poles.length;const p=LN.poles[LNS.star];burst(TX(p[0]),FY(p[1])-32,'#cfe8ff',7,40,-10,1.2,.7)}}
  // children on a mountain
  if(LNS.climb&&LNS.mount){const m=LNS.mount;LNS.climb.forEach((c,i)=>{c.rx=m.rx+(i?.34:-.3);c.ry=m.ry+.02;c.lift=i?17+Math.round(Math.sin(T*2.2)*1.5):8;c.zk=FY(m.ry)+.3})}
  if(LNS.kid){const k=LNS.kid;k.nudge=Math.min(17,(k.nudge||0)+dt*20);k.lift=Math.min(5,(k.lift||0)+dt*6);if(k.nudge>=17){LNS.kid=null;turnTo(k,1,0)}}
  // the puppets
  const U=LNS.pup;if(!U||!LNS.pm)return;LNS.t+=dt;const t=LNS.t,pm=LNS.pm,up=Math.min(1,t/.8);
  for(const n of U){const k=n.k;let x=17,l=-30,im='';
    if(k==='sun'){if(pm==='rise'){x=17.5;l=-30+62*up}else if(pm==='fight'){x=17.5+Math.sin(t*3.1)*1.05+Math.sin(t*7.3)*.2;l=32+Math.abs(Math.sin(t*5))*6}else if(pm==='bed'){x=18.2;l=30}
      else{const q=Math.floor(t*1.6),a=pm==='list'?q*.5+(q%3?0:.7):t*.7,s=Math.sin(a);x=17.3+s*1.05;l=27+Math.cos(a)*Math.cos(a)*10}}
    else if(k==='clock'){x=18.72;l=pm==='bed'?-30+52*up:pm==='list'||pm==='even'?22:-30}
    else{const i=k==='sea'?5:(+k.slice(1)<5?+k.slice(1):+k.slice(1)+1);x=lnGodX(i);
      if(pm==='rise')l=-30+53*up;else if(pm==='fight')l=23+Math.abs(Math.sin(t*6+i*1.7))*5;
      else if(k==='sea'){if(pm==='bed'){l=23+(28-23)*up;im=up>.5?'lie':''}else if(pm==='list'){l=24;im='list'}else l=24}
      else l=pm==='bed'?23-9*up:14}
    n.rx=x-.5;n.ry=LN.sheet[1];n.lift=l;n.pim=im}
  // the hem
  if(LNS.hem||flags.lnShow){LNS.seaT2=(LNS.seaT2||0)+dt;if(LNS.seaT2>(LNS.hv?1.1:2.2+Math.sin(T)*.8)){LNS.seaT2=0;LNS.hv^=1;const s=props.find(p=>p.kind==='lnsheet');if(s)rwLook(s,LNS.hv)}}}
// a puppet shows the picture its part of the story calls for
LNPUP.forEach((k,i)=>{const d=NPCS.find(q=>q.id==='lnp'+i);d.spr=()=>{const n=LNS.pup&&LNS.pup[i];return lnPup(k==='sea'&&LNS.pm==='list'?'sea1':k,n&&n.pim||'')}});

// ---------- the journal: the night's two steps ----------
{const st=QUESTS.main.st,i=st.findIndex(s=>typeof s.t==='string'&&/Lantern Night/.test(s.t));
 if(i>=0)st.splice(i,1,{t:()=>!flags.lnBath?'King Grubnose is offering a reward.':!flags.scenery?'Lantern Night. Nell is on the green, south of the well.':'Lantern Night. Sit down for the show.',auto:()=>!!flags.lnShow||!!flags.feast_done},
   {t:'Take the lantern up to the clock tower. No hurry.',auto:()=>!!flags.feast_done})}
{const f=npcMark;npcMark=function(n){const id=n.id;if(flags&&flags.hour_home&&!flags.feast_done){if(id==='grub'&&!flags.lnBath)return['ex','#ffd23a',1];if(id==='lnnell'&&!flags.lnShow)return['ex','#ffd23a',1];if(id==='grub')return null}return f(n)}}
