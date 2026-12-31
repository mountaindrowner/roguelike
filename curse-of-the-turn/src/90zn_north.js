// ================= C06, afterwards: Frostbell on a later visit, friends on the road, the things he keeps, the north on the map =================
// Linn has gone looking for two people who can keep a count, and for six families. That takes her a day, wherever he is.
// she goes to the coast first (90zp_south.js), and is home, with two students, by the time he has reached Ferrymoor
const fbLater=()=>!!flags&&!!flags.linnBack;
NPCS.push(
 {id:'linnb',name:'Linn',map:'frostbell',x:12,y:4,still:1,nolane:1,face:1,when:fbLater,spr:()=>S.gob[2],talk:()=>{const first=!flags.linnSix;return{start:first?'a':'d',a:{who:'linn',t:'Two students. One can keep a count. The other is keen.',go:'b'},b:{who:'linn',t:'Where the six of them went to live. It cost me a hinge each.',go:'c'},c:{who:'linn',t:'One of the names is on the maker\'s plate of a ferry. I had ridden on it.',do:()=>{flags.linnSix=1;flags.sixAddr=1}},d:{who:'linn',t:'Two students. One can keep a count. The other is keen.'}}}},
 {id:'rbellg',name:'A bell student',map:'frostbell',x:10,y:5,still:1,nolane:1,face:1,when:fbLater,spr:()=>S.gob[1],talk:()=>({start:'a',a:{who:'narr',mute:1,t:'She is counting. She holds up a finger.'}})},
 {id:'rbellb',name:'A bell student',map:'frostbell',x:15,y:4,still:1,nolane:1,face:-1,when:fbLater,spr:()=>S.gob[1],talk:()=>({start:'a',a:{who:'narr',mute:1,t:'Keen.'}})});
Object.assign(PX_NPC,{linnb:'linn',rbellg:'rbellg',rbellb:'rbellb'});SPEAK.linnb=SPEAK.linn;
let fbStu=0;
{const o=MAPS.frostbell.onLoad;MAPS.frostbell.onLoad=function(){o.call(this);fbStu=0;if(!flags.bellWon)return;if(fbLater()){fbRope(1);const d=fbP('fbdesk');if(d)rwLook(d,2);for(const p of props)if(p.kind==='fbcand')rwLook(p,1)}}}
// they go on with it whether he is listening or not
C6.fr.push(dt=>{if(!fbOn()||!fbLater()||cutscene||dlg||combat)return;fbStu+=dt;const a=fbStu-dt,at=t=>a<t&&fbStu>=t;if(at(2.5))cartBark('rbellg','Is it one pull for supper, or two?',4.5);if(at(8))cartBark('rbellb','We\'re not to touch a rope till we can do it asleep.',4.5);if(at(16)){const l=fbN('linnb');if(l)swing(l,1,0,3);fbRope(2);later(.35,()=>{if(fbOn())fbRope(1)});fbToll(1,.45)}if(fbStu>46)fbStu=9});
// the dispatch door has lost its hinges to six letters
{const k=KTPROP.fbdesk,f0=k.f;k.vs=3;P3KIND.fbdesk=k.f=function(M,o){if(o.v!==2)return f0(M,o);const{x,z}=o,b=z-21;f0(M,Object.assign({},o,{v:1}));KTPROP.chair.f(M,Object.assign({},o,{x:x-9,z:b+38,v:0}))}}
for(const k of['fbrope',...FBX.map((_,i)=>'fbshut'+i)]){const a=FL[k].acts;Object.defineProperty(FL[k],'acts',{get:()=>FB.on?a:[],configurable:true})}
{const d=FL.fbrope.d;FL.fbrope.d=()=>fbLater()?'New rope. Two pairs of small hands have been at it.':d()}
{const d=FL.fbdesk;d.d=()=>fbLater()?'Propped shut with a chair. Its hinges have gone south.':'DISPATCH. The brass tube goes in over it.'}

// ---------- a friend, if one came ----------
const nthWith=cid=>party.some(h=>h.cid===cid&&!h.down);
const NTHL=[['nSled','pip','rimehollow',()=>!!flags.rimeWon,5,()=>cartBark('pip','Polish. I always said polish was structural.',5)],['nGateT','pip','frostbell',()=>!!flags.bellWon,5,()=>cartBark('pip','A gate that opens a finger a turn. Somebody was proud of that.',5)],
 ['nYard','grell','rimehollow',()=>!!flags.rimeWon,9,()=>cartBark('grell','I\'d have gone in too.',5)],['nBell','grell','frostbell',()=>!flags.bellWon,2.5,()=>cartBark('grell','Mm. Mind the bell.',5)],['nStool','ashlow','rimeschool',()=>true,4,()=>cartBark('ashlow','I\'d put a stool under her heels, if it helped.',5)]];
let nthT=0,nthMap='';
C6.fr.push(dt=>{if(!cur||state!=='play')return;if(cur.id!==nthMap){nthMap=cur.id;nthT=0}if(cutscene||dlg||combat||fadeT>0)return;nthT+=dt;for(const[k,c,m,w,s,say]of NTHL)if(m===cur.id&&!flags[k]&&nthT>s&&nthWith(c)&&w()){flags[k]=1;nthT=-4;say();break}});

// ---------- what he keeps, and nobody can buy ----------
const nthKeep=()=>[flags.wrapper&&['A biscuit wrapper','Addressed to you, at the house with the painted doors. Nell\'s hand.'],flags.seal&&['A little brass seal on a cord','A replacement. It waited here for you.'],flags.parcel&&['A parcel','Your name on the front. Still wrapped.'],...c7Keep(),flags.dupe&&['A second piece of the letter','"...I am going to sew them to your cuffs. A."'],flags.bead&&['Two hard beads','A god\'s tears, or a dragon\'s spit. Two for a gold.'],flags.bridge&&!flags.still&&['A dragon\'s offer','Your seal, in the bridge, and it goes on for ever. He thinks you are thinking about it.'],flags.sixAddr&&['Six addresses','Where the six of them went to live.'],flags.hook&&['An ore hook','Seven feet of ash wood, and an iron end. Lent.'],flags.glass&&!flags.reset&&['Tumbledown\'s Hour-Stone','Still in its little brass jaws. Still running.'],flags.collar&&!flags.reset&&['The town\'s brass collar','A row of scratches, under the lip.'],...homKeep()].filter(Boolean);
{const f=drawPanel;drawPanel=function(){const r=f.apply(this,arguments);const b=$('pbox');if(!b||!flags)return r;const body=b.querySelector('.pbody')||b;
  if(panelTab==='party'){const K=nthKeep();if(K.length){const d=document.createElement('div');d.innerHTML='<h3>Kept</h3>'+K.map(k=>'<div class="qrow"><b>'+esc(k[0])+'</b><div>'+esc(k[1])+'</div></div>').join('');body.appendChild(d)}}
  if(panelTab==='journal'&&flags.named&&flags.name){const d=document.createElement('div');d.style.cssText='text-align:center;font:italic bold 26px Georgia,serif;color:#f4e2b8;margin:2px 0 10px';d.textContent=flags.name;body.insertBefore(d,body.firstChild)}return r}}
{const f=worldChart;worldChart=function(){const s=f();if(!flags||!flags.win)return s;const here=cur?({rimeschool:'rimehollow',rimedry:'rimehollow',dispatch:'frostbell'}[cur.id]||cur.id):'',L=['sorting','hushpine','rimehollow','wolfgate','frostbell'];
  return s.replace(/<div class="wchart">/,'<div class="wchart" style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 0;margin-bottom:10px">'+L.map(id=>{const k=mstates[id]&&mstates[id].seen;return'<span class="wn'+(k?'':' unk')+(here===id?' here':'')+'">'+(k?esc(MAPS[id].name):'?  ?  ?')+'</span>'}).join('<i class="wh"></i>')+'</div><div class="dim" style="text-align:center;margin-bottom:8px">Down the well, and north.</div><div class="wchart">')}}
