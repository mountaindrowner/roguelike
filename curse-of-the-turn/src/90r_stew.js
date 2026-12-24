// ================= Bramble's stew: C02.2, A hot meal and a dry floor (STORY.md) =================
// In town three customers pass one empty bowl. Through the kitchen is a yard it shares with the toll store (`tollyard`), where the
// kitchen's vegetables are, and a dozen conscripts nobody has fed. Nothing on the town's map is changed: the kitchen door opens.
// flags.stewSeen: Bramble has sent him round the back. flags.stewWay: 'sacks' (the food goes to the kitchen; the queue that passed
// the bowl passes the sacks) or 'pot' (the pot comes over and both lines eat). flags.sacks: how many are across. Kept for later:
// stewWay, flags.drain (the conscript told him of the drain under the keep), flags.onion (the children gave him one).
C3MAPS.add('tollyard');
const SWS={carry:null,chain:null,srv:null,on:0,bowl:0,roll:0,said:0,walk:[]};
const swDry=()=>!!flags&&!flags.stew_done&&!flags.hour_home;

// ---------- the models ----------
function swSack(M,x,z,h,s){const D=(r0,r1,a,b)=>p3Drum(M,'sw_sack','sw_sack',x,z,r0*s,r1*s,h+a*s,h+b*s);D(5.6,7,0,3);D(7,6.6,3,9);D(6.6,3,9,13);kbx(M,'p_rope',x,z,4*s,4*s,h+12.6*s,h+14*s);D(2,4,14,17);kbx(M,'sw_tag',x+3*s,z+7*s,3.4*s,.6,h+5*s,h+9.4*s)}
ktMore({
 swsack:{n:'A sack',g:'Stores',f(M,{x,z}){swSack(M,x,z-6,0,1);kbx(M,'w_onion',x+4,z-1.4,2.4,1,3,5.4)}},
 // the pallet the levy stands on: v sacks are left
 swsacks:{n:'The levy',g:'Stores',big:1,f(M,{x,z,v}){const c=z-10;for(const q of[-6,0,6])kbx(M,'wood',x,c+q,30,2.6,0,1.6);for(let i=0;i<5;i++)kbx(M,'planks',x-12+i*6,c,5,17,1.6,3);const P=[[-7,-2,3],[7,-1,3],[0,-2,17]];for(let i=0;i<v;i++)swSack(M,x+P[i][0],c+P[i][1],P[i][2],1.1)},vs:4},
 // Bramble's counter under its awning: bowls, and the sacks as they arrive
 swcounter:{n:'The kitchen counter',g:'Market & work',big:1,f(M,{x,z,v}){const b=z-22,c=z-9;for(const a of[-1,1]){p3Post(M,'wood',x+a*25,z-3,2.6,0,38);p3Beam(M,'wood',[x+a*25,37,z-3],[x+a*25,45,b],2)}
   b3Q(M,'p_awn',[x-28,36,z],[x+28,36,z],[x+28,47,b],[x-28,47,b],56,24,{ref:[x,0,c]});b3Q(M,'p_val',[x-28,31,z+.2],[x+28,31,z+.2],[x+28,36,z+.2],[x-28,36,z+.2],56,5,{ref:[x,33,b]});
   kbx(M,'planks',x,c,48,9,0,15);kbx(M,'woodL',x,c,52,13,15,17.4);for(let i=0;i<4;i++)p3Drum(M,'p_pot',null,x-18+i*6.4,c+1,1.6,2.6,17.4,20);p3Drum(M,'p_pot',null,x-14.8,c,1.6,2.6,20,22.4);kbx(M,'woodL',x+7,c+1,9,6,17.4,18.4);kbx(M,'p_iron',x+9,c+1,6,1,18.4,19.4);
   for(let i=0;i<v;i++)swSack(M,x+[14,20,6][i],c+[-1,2,-2][i],17.4,.72)},vs:4},
 // the ring of old stones in the middle of the yard, and her pot when it is on it
 swfire:{n:'The yard fire',g:'Light',big:1,f(M,{x,z,v}){const c=z-11;for(let i=0;i<9;i++){const a=i*.698;kbx(M,'stoneD',x+Math.cos(a)*13,c+Math.sin(a)*9,5.4,4.4,0,3+i%3,{top:'stone'})}b3OctLid(M,'soot',x,c,11,.5);
   if(!v){p3LogX(M,'p_bark','p_logE',x-7,x+6,2,c+1,1.6);return}for(const q of[-3,2])p3LogX(M,'p_bark','p_logE',x-9,x+9,2.4,c+q,1.8);kfire(M,x,c+2,3,1.3);for(const a of[-1,1])p3Beam(M,'p_iron',[x+a*15,0,c],[x+a*11,14,c],2);
   p3Drum(M,'p_iron',null,x,c,9,14.5,8,14);p3Drum(M,'p_iron',null,x,c,14.5,14,14,24);p3Drum(M,'p_iron',null,x,c,15.4,15.4,24,26);b3OctLid(M,'sw_stew',x,c,13.4,24.4);p3Beam(M,'woodL',[x+3,24,c],[x+13,38,c-5],2);for(const a of[-1,1])p3Beam(M,'p_iron',[x+a*15,23,c],[x+a*20,21,c],1.8)},vs:2},
 // a stone gutter from under the toll store's door to the drain, and what the boy inside sends down it
 swgutter:{n:'The gutter',g:'Stone & old',flat:1,big:1,f(M,{x,z}){const c=z-11,L=x-58,R=x+58;M.ref=[x,20,c-30];b3Box(M,'stoneD',L,R,0,2,c-6,c-3.4,{top:'stone'});b3Box(M,'stoneD',L,R,0,2,c+3.4,c+6,{top:'stone'});b3Q(M,'soot',[L,.4,c+3.4],[R,.4,c+3.4],[R,.4,c-3.4],[L,.4,c-3.4],16,7,{ref:[x,-9,c],ol:false,sh:.5});
   kbx(M,'stoneD',L-7,c,14,15,0,2.2,{top:'stone'});b3OctLid(M,'soot',L-7,c,5.6,2.5);for(const q of[-3,0,3])kbx(M,'p_iron',L-7+q,c,1.2,10,2.4,3.2);
   M.vx=[[L-14,8,c-8],[R,0,c+8]];M.dyn=D=>{D.ref=[x,20,c-30];if(flags.stewWay&&!flags.stew_done)return kbx(D,'w_onion',L-7,c+6,3,3,0,3);for(let i=0;i<3;i++){const u=(SWS.roll*.11+i/3)%1,X=R-u*(R-L),h=1.2+Math.abs(Math.sin(u*34))*1.2;p3LogZ(D,'w_onion','w_onion',X,h+2,c-2.2,c+2.2,2.3)}}}}});
{const t0=p3Textures;p3Textures=function(){t0();b3Tex('sw_sack',b3Paint(32,16,822,({F,R})=>{F(0,0,32,16,'#c29a62');for(let y=0;y<16;y+=2)for(let x=(y>>1)%2;x<32;x+=2)F(x,y,1,1,'#ae8650');for(let i=0;i<9;i++)F(R()*30|0,0,1,16,['#d6b27a','#9a7444'][i%2])}),1);b3Tex('sw_tag',b3Paint(8,8,823,({F})=>{F(0,0,8,8,'#f0e4c4');F(2,1,1,2,'#5a7a3a');F(2,3,2,2,'#7a9a3a');F(1,5,4,2,'#7a9a3a')}),1);b3Tex('sw_stew',b3Paint(32,16,821,({F,R})=>{F(0,0,32,16,'#a8642a');for(let i=0;i<20;i++)F(R()*30|0,R()*16|0,2,1,['#d89a48','#8a4a1e','#e8b868'][R()*3|0]);for(let i=0;i<9;i++)F(R()*30|0,R()*14|0,2,2,['#9a56a0','#e0823a','#7a9a3a'][i%3])}),1)}}
Object.assign(B3MAT,{sw_stew:0,sw_sack:8,sw_tag:8});

// ---------- the yard ----------
MAPS.tollyard=(()=>{const W=26,H=21,g=[];for(let y=0;y<H;y++)g.push([...'T'.repeat(W)]);
 for(let y=2;y<18;y++)for(let x=2;x<W-2;x++)g[y][x]=hash(x*7+y,y*3)<.72?',':'.';
 for(let x=2;x<22;x++)g[12][x]='o';for(let y=7;y<12;y++)g[y][2]=g[y][21]='o';
 for(let y=7;y<10;y++)g[y][6]=g[y][17]='=';for(let x=6;x<18;x++)g[9][x]='=';
 const put=(x,y,c)=>{g[y][x]=c};put(8,7,'K');put(14,7,'G');put(19,8,'S');put(12,10,'O');put(3,8,'w');put(4,11,'c');put(20,11,'b');put(20,10,'r');put(9,11,'l');put(16,11,'l');put(3,10,'u');
 return{id:'tollyard',name:'The Back Yard',sub:'Bramble\'s on one side, the toll on the other',bio:'village',tier:1,key:0,wisps:1,rows:g.map(r=>r.join('')),
 legend:{T:ktTree('oak','hazel','willow'),o:ktProp('stonewall'),K:ktProp('swcounter',{big:1,dx:12}),G:ktProp('swgutter',{solid:0,big:1,dx:-12}),S:ktProp('swsacks',{big:1,v:3}),O:ktProp('swfire',{big:1}),
  w:ktProp('barrels'),c:ktProp('crates'),b:ktProp('barrels'),r:ktProp('barrow'),u:ktProp('rackdry'),l:ktProp('lamppost',{as:'lamp',lamp:'w',lh:40,r:4})},
 bld:[ktHouse('cottage',6,6,{n:'Bramble\'s Kitchen, the back',lit:1,w:5,r:{w:5,cover:'tile'},door:{to:'town',at:'kitchen'}}),
  ktHouse('warehouse',17,6,{n:'The Toll Store',r:{dye:{k_brick:'#a08468',slate:'#6a5442'}},door:{talk:'tollserg'}})],
 grow:[['kitchen',3,7,2,1,1],['meadow',18,9,3,2,1],['meadow',5,14,14,2,.8]],spawns:{start:[6,8]},nolane:[],
 firstVisit(){},
 onLoad(){Object.assign(SWS,{carry:null,chain:null,srv:null,on:0,said:0,walk:[]});document.body.classList.remove('serving');swSet();
  if(flags.stew_done)swAfter();else if(flags.stewWay==='sacks')swOut();else if(flags.stewWay==='pot'){swLines();swPot(1)}}}})();
TONE.tollyard=.7;OST_PLACE.tollyard='town';
{const M=MAPS.town,b=M.bld.find(b=>b.n==='Bramble\'s Kitchen');b.door={to:'tollyard',at:'start',when:()=>flags.stewSeen||flags.stew_done,no:'COOK IS OUTSIDE. DO NOT ASK ABOUT THE STEW.'};M.spawns.kitchen=[b.x,b.y+1];M.nolane=[...(M.nolane||[]),'kitchen']}
const swProp=k=>props.find(p=>p.kind===k);
function swSet(){const n=flags.stew_done?3:flags.sacks||0,s=swProp('swsacks'),k=swProp('swcounter');
  if(s)rwLook(s,flags.stewWay==='sacks'||flags.stew_done?3-n:flags.stewWay==='pot'?2:3);if(k)rwLook(k,flags.stewWay==='sacks'&&!flags.stew_done?n:0)}
function swPot(on){const p=swProp('swfire');if(!p)return;rwLook(p,on?1:0);lamps=lamps.filter(l=>l.tx!==p.tx||l.ty!==p.ty);if(on)lamps.push({x:TX(p.tx),y:FY(p.ty)-6,k:'f',tx:p.tx,ty:p.ty,r:4})}

// ---------- who is here ----------
Object.assign(PX_NPC,{bramq:'bramble',bramyard:'bramble',bowl1:'queuer',bowl2:'villager1',bowl3:'villager2',onionsis:'onionsis',onionboy:'onionboy',tollboy:'tollboy',tollorc:'tollorc',tollserg:'tollserg',bowlman:'bowlman',yard2:'villager1',yard3:'villager2',sworn:null});
const swNo=()=>false,swLine=(id,name,f,o)=>Object.assign({id,name,map:'tollyard',still:1,nolane:1,x:0,y:0,when:swNo,spr:()=>S.gob[2],talk:()=>({start:'a',a:{t:f()}})},o||{});
const swGo=()=>flags.stewWay==='sacks'&&!flags.stew_done;
NPCS.push(
{id:'bramq',name:'Bramble',map:'town',still:1,nolane:1,x:32,y:20,when:()=>swDry()&&!flags.stewSeen,spr:()=>S.gob[0],talk(){return{start:'a',
  a:{who:'narr',t:'Bramble takes the empty bowl, looks inside, and passes it back.',go:'b'},b:{t:'There IS no stew.',o:[['What happened?','c'],['Goodbye',null]]},
  c:{t:'Our share was on that cart. The toll store has it now. They call it a levy.',go:'d'},d:{t:'It backs on to my yard. Go through the kitchen.',do:()=>{flags.stewSeen=1;if(Q('stew')<0)qset('stew',0);rwGone('bramq')}}}}},
...[['bowl1','A customer',33,'It\'s empty. I\'ve looked twice.'],['bowl2','A customer',34,'I\'m holding it for the man in front.'],['bowl3','A customer',35,'Is there anything in it yet?']].map(([id,name,x,t])=>({id,name,map:'town',still:1,nolane:1,face:-1,x,y:20,when:swDry,spr:()=>S.gob[1],talk:()=>({start:'a',a:{t}})})),
{id:'bramyard',name:'Bramble',map:'tollyard',still:1,nolane:1,x:9,y:8,when:()=>swDry(),spr:()=>S.gob[0],talk(){
  if(flags.stewWay==='pot')return{start:'a',a:{t:'One ladle, two lines. Ready?',o:[['Ready','b'],['Not yet',null]]},b:{t:'Go.',do:()=>{later(.1,swServe)}}};
  if(flags.stewWay==='sacks')return{start:'a',a:{t:'On the counter. I\'ve got the onions crying already.'}};
  return{start:'a',a:{t:'I have one pot, and children eat first. Knock on that door.'}}}},
swLine('onionsis','A girl with onions',()=>flags.stew_done?'We\'re practising.':flags.stewWay?'He came out by the door!':'',{x:11,y:8,face:1,when:()=>swDry()&&!flags.stewWay,talk(){
  if(flags.stew_done||flags.stewWay)return{start:'a',a:{t:flags.stew_done?'We\'re practising.':'He came out by the DOOR.'}};
  return{start:'a',a:{t:'My brother\'s in there. He rolls them out to me.',o:[['How did he get in?','b'],['Goodbye',null]]},b:{t:'Under the door. He can\'t get back. He\'s eaten.'}}}}),
swLine('onionboy','Her brother',()=>flags.stew_done?'I did forty.':'I did forty before you knocked.'),
swLine('bowlman','A man with a bowl',()=>'It\'s heavier than I remember.'),
swLine('yard2','A customer',()=>'I\'ll hold it for the man behind.'),
swLine('yard3','A customer',()=>'So that\'s what\'s in it.'),
swLine('tollboy','A conscript',()=>flags.stew_done?flags.drain?'Child high. Look for the rag.':'I\'m going home. I think it\'s that way.':'Do we still stand here?'),
swLine('tollorc','A conscript',()=>flags.stew_done?'I had two bowls. Nobody stopped me.':'I can lift. Nobody has asked me to.'),
swLine('tollserg','The sergeant',()=>'',{talk(){
  if(flags.stewWay)return{start:'a',a:npcs.some(n=>n.id==='tollserg'&&!n.gone)&&!flags.stew_done?{t:'Three sacks. Nobody ever signed for them.'}:{who:'narr',t:'Nothing in there now but a broom.'}};
  return{start:'a',a:{who:'narr',t:'Something small and purple rolls out under the door.',go:'b'},b:{t:'Toll store. Shut.',o:[['Who\'s in there?','c'],['Goodbye',null]]},
   c:{t:'A dozen of us. We guard three sacks. Wages when the captain\'s back.',go:'d'},
   d:{t:'Nobody\'s eaten since he left.',o:[['The sacks go back to the kitchen','s'],['The pot comes over here. Everyone eats','p'],['Let me think',null]]},
   s:{t:'...Then there\'d be nothing to guard.',do:()=>swChoose('sacks')},p:{t:'Everyone? We\'re the toll.',o:[['Everyone.','p2']]},p2:{t:'I\'ll get the door.',do:()=>swChoose('pot')}}}}),
// a sack in somebody's arms: it goes wherever they go
{id:'sworn',name:'A sack',map:'tollyard',still:1,nolane:1,x:0,y:0,when:swNo,spr:()=>ktPic('p','swsack',{})||S.pile,talk:()=>({start:'a',a:{t:'...'}})});
delete PX_NPC.sworn;
// Bramble herself: outside by her pot as ever, once there is something in it
{const n=NPCS.find(q=>q.id==='bramble');n.when=()=>!swDry()}
function swNpc(id){return npcs.find(n=>n.id===id&&!n.gone)}
function swPut(id,x,y,face){let n=swNpc(id);if(!n){n=placeNpc(NPCS.find(q=>q.id===id))}n.x=n.rx=x;n.y=n.ry=y;n.grey=0;n._go=null;turnTo(n,face||1,1);return n}
function swSend(id,x,y,sp){const n=swNpc(id);if(n)n._go={x,y,px:n.rx,py:n.ry,s:sp||5};return n}
const swChain=[['tollserg',18],['tollorc',16],['tollboy',15],['onionboy',14],['onionsis',13],['bowlman',12],['yard2',11],['yard3',10]];
// the doors are open and the store is out in the yard
function swOut(){if((flags.sacks||0)>0)return swRow();swPut('tollserg',20,9,-1);swPut('tollorc',15,8,1);swPut('tollboy',14,10,1);swPut('onionsis',11,8,1);swPut('onionboy',12,8,-1);swPut('bowlman',5,8,1);swPut('yard2',4,9,1);swPut('yard3',5,10,1)}
function swRow(){for(const[id,x]of swChain)swPut(id,x,8,id==='tollserg'?-1:1)}
function swAfter(){swPut('onionsis',11,8,1);swPut('onionboy',15,8,-1);if(flags.stewWay==='pot'){swPut('tollboy',18,10,-1);swPut('tollorc',10,10,1)}}

// ---------- the choice ----------
function swChoose(way){later(.15,()=>{travel=null;cutscene='stew';fadeT=1;fadeFn=()=>{flags.stewWay=way;flags.sacks=0;SFX.door&&SFX.door();P.x=P.rx=17;P.y=P.ry=9;swParty([[18,10],[16,10],[19,10]]);swSet();
  if(way==='sacks'){swOut();cutscene=null;renderQuestHud();later(.9,()=>{cartBark('tollserg','Three sacks. Nobody ever signed for them.',4)})}
  else{swLines();swPot(1);later(.9,()=>story([['narr','The big conscript takes one handle of the pot. You take the other.'],['bramyard','One ladle at a time. The number is how many ladles they can wait.'],['bramyard','After that they go grey. So look down the line.']],swServe))}}})}
function swParty(at){alive().slice(1).forEach((h,i)=>{const q=at[i];if(q){h.x=h.rx=q[0];h.y=h.ry=q[1]}})}

// ---------- the sacks ----------
function swLift(){const n=flags.sacks||0;if(SWS.carry||n>2)return;const s=swProp('swsacks');rwLook(s,2-n);SFX.step('wood',0);noise(.12,.1,400);swPut('sworn',0,0);SWS.carry={who:'hero'};
  if(n>0){SWS.chain={i:-1,t:0,k:0};travel=null;hideInfo();cutscene='stew'}else renderQuestHud()}
function swDown(){SWS.carry=null;const w=swNpc('sworn');if(w)w.gone=1;flags.sacks=(flags.sacks||0)+1;rwLook(swProp('swcounter'),flags.sacks);noise(.14,.16,260);SFX.step('wood',0);burst(TX(8)+12,FY(7)-18,'#e0c890',10,50,60,1.4,.5)}
function swFirst(){swDown();cutscene='stew';later(.5,()=>{fadeT=1;fadeFn=()=>{swRow();P.x=P.rx=20;P.y=P.ry=9;swParty([[19,10],[18,10],[17,10]]);turnTo(P,-1,1);renderQuestHud();later(.7,()=>story([['narr','When you turn round, they have made a line.'],['tollorc','Go on, then.']],()=>{cutscene=null}))}})}
function swFinish(){fadeT=1;fadeFn=()=>{swSet();P.x=P.rx=10;P.y=P.ry=9;turnTo(P,-1,-1);swPut('onionsis',8,8,1);swPut('onionboy',7,8,1);swPut('bramyard',9,8,-1);for(const[i,id]of['bowlman','yard2','yard3'].entries())swPut(id,5-i,9+i%2,1);swPut('tollserg',15,9,-1);swPut('tollorc',16,10,-1);swPut('tollboy',17,9,-1);
  later(.8,()=>story([['narr','Two bowls come up over the edge of the counter. There are two children somewhere under them.'],['bramyard','Children first.'],['tollserg','No sacks, no store. You heard. Go home, the lot of you.'],['narr','The relief cook hangs up her apron and takes down a lantern. The watch has her back.'],['onionsis','This one\'s yours. It\'s the best one.']],()=>{flags.onion=1;toast('A LITTLE PURPLE ONION','The best one','gold',4);swDone()}))}}
function swDone(){flags.stew_done=1;inv.pot+=3;for(const h of party){h.down=false;h.hp=h.max}qset('stew',1);shareXP(20);SFX.grow();log('Everyone eats. Bramble gives you 3 potions.','#9aff9a');cutscene=null;later(1.6,()=>{fadeT=1;fadeFn=()=>{for(const n of npcs)n.gone=1;swPot(0);swSet();swAfter()}})}

// ---------- the ladle ----------
// how many ladles each can wait. The hungriest is never the one in front
const SWL={L:[['bowlman',4],['onionsis',2],['yard2',8],['yard3',7]],R:[['tollboy',3],['onionboy',4],['tollorc',8],['tollserg',8]]};
const SWEAT={L:[[7,12],[7,11],[5,10],[6,10]],R:[[17,10],[15,11],[19,10],[18,11]]};SWEAT.L[0]=[6,11];
const swX=(s,i)=>s==='L'?11-i:13+i;
function swLines(){for(const s of['L','R'])SWL[s].forEach(([id],i)=>swPut(id,swX(s,i),10,s==='L'?1:-1));swPut('bramyard',7,8,1)}
function swServe(){if(!cur||cur.id!=='tollyard')return;travel=null;hideInfo();cutscene='serve';swLines();swPot(1);P.x=P.rx=12;P.y=P.ry=8;turnTo(P,1,1);swParty([[18,8],[4,9],[4,8]]);SWS.srv={L:SWL.L.map(a=>[...a]),R:SWL.R.map(a=>[...a]),n:0,t:.4,at:[0,0]};SWS.on=1;swBar();document.body.classList.add('serving')}
function swLadle(s){const S=SWS.srv;if(!SWS.on||!S||S.t>0||dlg)return;if(!S[s].length){SFX.deny();return}
  const[id]=S[s].shift();S.n++;S.t=.55;const d=s==='L'?-1:1;swing(P,d,1,3,0);noise(.16,.12,700);tone(420+S.n*40,.09,'triangle',.05,520);burst(TX(12)+d*14,FY(10)-26,'#e8b868',6,40,120,1.4,.4);
  const e=SWEAT[s][S.at[s==='L'?0:1]++];swSend(id,e[0],e[1],6);S[s].forEach(([q],i)=>swSend(q,swX(s,i),10,3));
  const cold=[...S.L,...S.R].filter(a=>a[1]-S.n<1);
  if(cold.length){SWS.on=0;flags.stewTries=(flags.stewTries||0)+1;const k=flags.stewTries;for(const[q]of cold){const n=swNpc(q);if(n){n.grey=1;burst(TX(n.x),FY(n.y)-20,'#b8b8b0',14,50,60,1.6,.6)}}noise(.5,.14,200);swBar();
    later(1.5,()=>story([['bramyard',k<2?'Stop. Everyone gets a turn, or nobody does.':k<4?'Not just the front one. Look who\'s behind them.':'The little girl first. Whoever\'s in front of her, be quick.'],['narr','They hand the bowls back, and the colour returns.']],swServe));return}
  if(!S.L.length&&!S.R.length){SWS.on=0;swBar();later(1.3,swFed)}}
function swFed(){document.body.classList.remove('serving');story([['tollserg','That\'s the first wages we\'ve had.'],['tollboy','There\'s a drain under the keep. Child high. It comes out in the old laundry.'],['tollboy','I\'ll hang a rag out, so you can find it.',()=>{flags.drain=1}],['narr','The relief cook hangs up her apron and takes down a lantern. The watch has her back.']],swDone)}
// two buttons; also the left and right keys, or a tap on either side of the pot
let swB=null;function swBar(){if(!swB){swB=document.createElement('div');swB.id='swbar';swB.innerHTML='<button class="dopt" data-s="L">◀ The town</button><button class="dopt" data-s="R">The toll store ▶</button>';document.body.appendChild(swB);swB.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();audio();swLadle(b.dataset.s);b.blur()})}swB.classList.toggle('on',!!SWS.on)}
addEventListener('keydown',e=>{if(!SWS.on||dlg||modal||panelTab)return;const k=e.key.toLowerCase(),s=k==='arrowleft'||k==='a'||k==='1'?'L':k==='arrowright'||k==='d'||k==='2'?'R':null;if(!s)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)swLadle(s)},true);
cv.addEventListener('pointerup',e=>{if(cutscene!=='serve'||dlg||modal)return;e.stopImmediatePropagation();downAt=null;if(SWS.on)swLadle(e.clientX*dpr<w2s(TX(12),FY(10))[0]?'L':'R')},true);
const swCam=()=>!cur||cur.id!=='tollyard'?null:SWS.srv&&cutscene==='serve'?{rx:12,ry:8.6}:SWS.chain?{rx:13.5,ry:8.4}:null;

// ---------- every frame ----------
function swFrame(dt){if(!cur||state!=='play')return;SWS.roll+=dt;SWS.bowl+=dt;
  if(cur.id==='town'){if(swDry()&&!flags.stewSeen&&!SWS.said&&!dlg&&!cutscene&&Math.abs(P.x-33)<5&&Math.abs(P.y-20)<4){SWS.said=1;cartBark('bramq','There IS no stew.',3)}return}
  if(cur.id!=='tollyard')return;
  for(const n of npcs){const g=n._go;if(!g)continue;const dx=g.x-g.px,dy=g.y-g.py,d=Math.hypot(dx,dy),m=g.s*dt;if(d<=m){n.x=n.rx=g.x;n.y=n.ry=g.y;n.lift=0;n._go=null}else{g.px+=dx/d*m;g.py+=dy/d*m;n.rx=g.px;n.ry=g.py;n.x=Math.round(g.px);n.y=Math.round(g.py);n.lift=Math.abs(Math.sin(T*14+n.ph))*1.6}}
  if(SWS.srv)SWS.srv.t-=dt;
  // he puts it down as soon as he reaches the counter
  if(SWS.carry&&SWS.carry.who==='hero'&&!SWS.chain&&!cutscene&&!dlg&&P.y<10&&P.x>6&&P.x<11&&Math.abs(P.rx-P.x)<.1){travel=null;hideInfo();swFirst()}
  const w=SWS.carry&&swNpc('sworn');if(w){let h=P,x=P.rx,y=P.ry;const C=SWS.chain;
    // hand to hand, along the line that used to pass the empty bowl
    if(C){C.t+=dt*3.1;while(C.t>=1){C.t--;C.i++;if(C.i>=swChain.length){SWS.chain=null;swDown();cutscene=null;return swNext()}const n=swNpc(swChain[C.i][0]);if(n)swing(n,-1,0,2,1);SFX.step('dirt',0)}
      const at=i=>i<0?[P.rx,P.ry]:i>=swChain.length?[8.5,7.4]:(q=>q?[q.rx,q.ry]:[swChain[i][1],8])(swNpc(swChain[i][0])),a=at(C.i),b=at(C.i+1),e=C.t*C.t*(3-2*C.t);x=a[0]+(b[0]-a[0])*e;y=a[1]+(b[1]-a[1])*e;w.lift=5+Math.sin(e*Math.PI)*8}else w.lift=3;
    w.rx=x;w.ry=y+.06;w.x=Math.round(x);w.y=Math.round(y)}
}
function swNext(){if(flags.sacks>=3){cutscene='stew';later(.5,swFinish);return}
  // the last one the sergeant lifts herself
  if(flags.sacks===2){cutscene='stew';later(.4,()=>{cartBark('tollserg','I\'ll do the last one.',3);rwLook(swProp('swsacks'),0);swPut('sworn',0,0);SWS.carry={who:'serg'};SWS.chain={i:0,t:0,k:0}})}}
// the numbers over their heads, and in town the bowl nobody can fill
function swDraw(){if(!cur||state!=='play')return;
  if(cur.id==='town'&&swDry()&&(!flags.stewSeen||flags.third==='stew')){const Q4=['bramq','bowl1','bowl2','bowl3'].map(swNpc).filter(Boolean),N1=Q4.length-1;if(N1<2)return;const u=(SWS.bowl/1.1)%(N1*2),i=u|0,f=Math.min(1,(u-i)*2.2),e=f*f*(3-2*f),o=i=>i>N1?N1*2-i:i,a=Q4[o(i)],b=Q4[o(i+1)],x=TX(a.rx)+(TX(b.rx)-TX(a.rx))*e,q=w2s(x,FY(20)-18-Math.sin(e*Math.PI)*5),p=Math.max(1,Math.round(SC*.95)),B=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(q[0]+x*p),Math.round(q[1]+y*p),w*p,h*p)};B(-7,-2,14,4,'#1e1008');B(-5,2,10,3,'#1e1008');B(-6,-1,12,2,'#e8b878');B(-5,-1,10,1,'#5a3418');B(-5,1,10,1,'#c88a4c');B(-4,2,8,1,'#a86c36');B(-3,3,6,1,'#7a4a22');return}
  const S0=SWS.srv;if(cur.id!=='tollyard'||!S0||cutscene!=='serve'||dlg)return;
  for(const s of['L','R'])S0[s].forEach(([id,d],i)=>{const n=swNpc(id);if(!n)return;const k=d-S0.n,q=w2s(TX(n.rx),FY(n.ry)-npcImg(n).height-7),r=Math.round(Math.max(11*dpr,SC*4)),hot=k<2,pu=hot?1+Math.sin(T*9)*.08:1,R=Math.round(r*pu);
    ctx.fillStyle='#140c08';ctx.fillRect(q[0]-R-2*dpr,q[1]-R-2*dpr,R*2+4*dpr,R*2+4*dpr);ctx.fillStyle=k<1?'#8a8a86':hot?'#d8402a':k<4?'#c8842a':'#4a3a2a';ctx.fillRect(q[0]-R,q[1]-R,R*2,R*2);ctx.fillStyle='rgba(255,240,210,.25)';ctx.fillRect(q[0]-R,q[1]-R,R*2,2*dpr);
    ctx.font='bold '+Math.round(R*1.5)+'px ui-monospace,Menlo,Consolas,monospace';ctx.textAlign='center';ctx.fillStyle='#fff6e0';ctx.fillText(Math.max(0,k),q[0],q[1]+R*.52)})}

// ---------- things to use, the journal, the way there ----------
Object.assign(FL,{
 swsacks:{n:'The Levy',d:()=>swGo()?(flags.sacks||0)>2?'An empty pallet.':'Onions, mostly. The tags have a pear on them.':flags.stew_done?'An empty pallet.':flags.stewWay==='pot'?'One sack is in the pot already.':'Three sacks, tagged with a pear. The kitchen\'s share.',renew:1,get acts(){return flags.stew_done||(flags.sacks||0)>2?[]:[{n:'Lift a sack',r:'safe',cond:()=>swGo()&&!SWS.carry,no:SWS.carry?'One at a time.':'"Oi," says the door.',f:()=>{later(.05,swLift);return'Heavier than it looks.'}}]}},
 swcounter:{n:'The Counter',d:()=>flags.stew_done?'Every bowl has been used, and washed.':'Bowls, very clean. They have had nothing to do.',renew:1,get acts(){return SWS.carry&&!SWS.chain?[{n:'Put the sack down',r:'safe',f:()=>{later(.05,swFirst);return'Thump.'}}]:[]}},
 swfire:{n:'The Yard Fire',d:()=>flags.stewWay==='pot'&&!flags.stew_done?'Her only pot.':'Cold stones. They used to eat out here together.',acts:[]},
 swgutter:{n:'The Gutter',d:()=>flags.stew_done?'A good straight run.':'Little purple onions, one at a time, from under the toll store\'s door.',acts:[]}});
QUESTS.stew={n:'No Stew Today',st:[{t:()=>!flags.stewSeen?'Ask Bramble about the stew.':!flags.stewWay?'Go through Bramble\'s kitchen. Knock at the toll store.':flags.stewWay==='sacks'?'Carry the sacks to Bramble\'s counter.':'Feed both lines in the yard.'},{t:()=>flags.stewWay==='pot'?'Both lines ate from one pot.':flags.stewWay?'The sacks are back in the kitchen.':'Tumbledown eats tonight.'}]};
function swGoal(){if(!flags.stewSeen)return{map:'town',npc:'bramq',label:'Bramble'};if(!flags.stewWay)return{map:'tollyard',x:17,y:7,label:'The toll store'};if(flags.stewWay==='pot')return{map:'tollyard',npc:'bramyard',label:'Bramble'};return SWS.carry?{map:'tollyard',x:8,y:8,label:'The counter'}:{map:'tollyard',x:19,y:9,label:'The sacks'}}
function swMark(id){return id==='bramq'?['ex','#ffd23a',1]:id==='bramyard'&&flags.stewWay==='pot'&&!cutscene?['q','#ffd23a',1]:null}
