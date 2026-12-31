// ================= Mudgrin's Keep (C04.1-2): a letter for the ferry, and the last man off duty =================
// The keep's rows are the user's and are not changed. Everything here is put down when the place loads.
//   flags.grellV      the voice has asked for paper
//   flags.grellLetter 1 the letter is written, and the receipt carries two addresses
//   flags.grellFreed  the lock is broken · flags.joined_grell he walks with you · flags.grellHome he went to the ferry
const KP={grille:[8,25],in:[8,26],out:[8,24],free:[9,24],gate:[0,32]};
const KPS={st:0};
const kpOn=()=>cur&&cur.id==='keep',kpN=id=>npcs.find(n=>n.def.id===id&&!n.gone);
const kpThen=(t,f)=>{const m=npcs;later(t,()=>{if(npcs===m&&state==='play')f()})};
C3MAPS.add('keep');

ktMore({
 // a cell door: iron bars in an oak frame. v1 is the leaf swung out, with the lock on the ground
 kpgrille:{n:'A cell grille',g:'Keep',big:1,vs:2,f(M,{x,z,v}){const c=z-12;
   for(const a of[-12.5,12.5])kbx(M,'woodL',x+a,c,4,6,0,47);kbx(M,'woodL',x,c,30,6,47,52);kbx(M,'stone',x,c,25,7,0,1.6);
   if(!v){for(let i=-4;i<=4;i++)kbx(M,'p_iron',x+i*2.35,c,1,1,1.6,47);for(const h of[13,33])kbx(M,'p_iron',x,c+.2,21,1.3,h,h+1.5);kbx(M,'p_iron',x+7.6,c+1,4.6,1.6,19,26);kbx(M,'rt_dark',x+7.6,c+1.9,1.4,.4,21,23)}
   else{for(let i=0;i<=8;i++)kbx(M,'p_iron',x-10.6,c+3+i*2.35,1,1,1.6,47);for(const h of[13,33])kbx(M,'p_iron',x-10.8,c+12.4,1.3,21,h,h+1.5);kbx(M,'p_iron',x+8,c+9,4.6,3,0,1.5)}}},
 // what a man is given to sleep on
 kppallet:{n:'A pallet',g:'Keep',big:1,f(M,{x,z}){const c=z-9;kbx(M,'wood',x,c,21,10,0,1.4);kbx(M,'rt_rag',x,c,20,9,1.4,3.4);kbx(M,'sr_linen',x-7,c,5,7,3.4,5);p3Drum(M,'wood','rt_dark',x+15,c+2,2.6,3.1,0,6.5);kbx(M,'p_iron',x+15,c+2,6.6,6.6,4.6,5.2)}}});

// the sheet he wrote, and the receipt turned sideways
const kpPaper=(()=>{const C={};return k=>{if(C[k])return C[k];const c=document.createElement('canvas');c.width=26;c.height=30;const g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},K='#2e2a2c';
  if(k==='letter'){R(2,1,22,28,'#cfc4a8');R(3,2,20,26,'#e6dcc2');R(3,9,20,1,'#d4c9ac');R(3,19,20,1,'#d4c9ac');R(12,2,1,26,'#d9cfb4');
   for(const[x,w]of[[5,5],[11,4],[16,5]])R(x,4,w,2,K);R(5,7,4,1,K);
   const loop=[[12,12],[14,12],[16,13],[17,15],[17,17],[16,19],[14,20],[12,20],[10,19],[9,17],[9,15],[10,13],[11,12],[13,14],[15,16],[17,19],[19,22],[20,24]];for(const[x,y]of loop)R(x,y,2,2,K);for(const[x,y]of[[10,21],[8,23],[6,25]])R(x,y,2,2,K);R(19,25,2,1,'#8a8078')}
  else{g.save();g.translate(0,28);g.rotate(-Math.PI/2);g.drawImage(RECEIPT,0,0);g.restore();for(const y of[9,12,18,21])R(6,y,7+((y*5)%6),1,K);R(4,8,1,6,'#8a8078');R(4,17,1,6,'#8a8078')}
  return C[k]=c}})();
SPEAK.kpletter={name:'',img:()=>kpPaper('letter')};SPEAK.kpreceipt={name:'',img:()=>kpPaper('receipt')};
SPEAK.grellv={name:'A voice, behind bars',img:()=>BLANK1,tint:'#c8a070'};
PX_NPC.grell='orc';

// ---- Grell ----
{const i=NPCS.findIndex(n=>n.id==='grell'),def={id:'grell',name:'Grell',map:'keep',x:8,y:26,still:1,nolane:1,when:()=>!flags.joined_grell&&!flags.grellHome,at:()=>flags.grellFreed?KP.free:KP.in,spr:()=>look('orc'),talk:()=>kpGrellTalk()};
 if(i>=0)NPCS[i]=def;else NPCS.push(def)}
QUESTS.grell={n:'A Letter for the Ferry',st:[{t:'A voice in the keep\'s cell is asking for paper.',auto:()=>!!(flags.grellLetter||flags.joined_grell||flags.grellHome)},{t:'Grell\'s letter is written. He is still behind the bars.',auto:()=>!!(flags.grellFreed||flags.joined_grell||flags.grellHome)},
 {t:'Grell is out. He has not said where he is going.',auto:()=>!!(flags.joined_grell||flags.grellHome)},{t:()=>flags.grellHome?'Grell has gone home to the ferry, with his own letter.':'Grell walks with you. His letter goes out by the next cart.'}]};

function kpGrellTalk(){
 if(!flags.grellLetter)return{start:'a',a:{t:'How much paper have you got?',o:[['One sheet.','p'],['Why are you in there?','w']]},
   w:{t:'He said to charge the goblin children. I threw the toll box in the river.',go:'w2'},w2:{t:'My family is holding the ferry for me. They should stop.',o:[['One sheet.','p']]},
   p:{who:'narr',t:'He has charcoal for one message.',do:()=>kpThen(.15,kpLetter)}};
 if(!flags.grellFreed)return{start:'a',a:{t:flags.hand==='grell'?'I know your hand. I do not know from where.':'It will get there. Letters do.',o:[['Break the lock','b'],['Goodbye',null]]},b:{who:'narr',t:'It is a bandit\'s lock. It was never much.',do:()=>kpThen(.1,kpFree)}};
 return{start:'a',a:{t:'Out. Good. Where are you going?',o:[['Walk with us','j'],['Go home, to the ferry','h']]},
   j:{t:'Then the letter goes by cart, and I go with you.',do:()=>kpThen(.2,()=>{const n=kpN('grell');if(n)n.gone=1;joinParty('grell');qset('grell',3);autoSave()})},
   h:{t:'I will give it to them myself. I will still knock.',do:()=>kpThen(.2,kpHome)}}}

function kpLetter(){if(flags.grellLetter)return;flags.grellLetter=1;noise(.25,.03,2400);
 story([['kpletter','He writes: TAKE THE BOAT OUT.'],['kpletter','The rest of the sheet he spends on a loop of rope, drawn large. It is the knot that asks the far bank for a boat.'],['grell','The new deckhand is learning.'],
  ['narr','The charcoal has left a crescent on his thumb. You hold out the back of the receipt. He looks at the three boxes.'],['grell','Can I put two addresses?'],['kpreceipt','You have to turn it sideways.']]
  .concat(flags.hand==='grell'?[['narr','He passes it back, and hooks two fingers through the grille. He looks at them as if somebody else had.']]:[]),()=>{qset('grell',1);toast('A LETTER','For the ferry. Two addresses.');autoSave()})}
function kpFree(){if(flags.grellFreed)return;flags.grellFreed=1;const p=props.find(q=>q.kind==='kpgrille');SFX.crash();shake(4);if(p){rwLook(p,1);burst(p.x,p.y-20,'#b0a898',12,60,70,1,.6)}map[KP.grille[1]][KP.grille[0]]=0;
 const n=kpN('grell');if(n){cutscene='kp';travel=null;sfGo('grell',[KP.grille,KP.out,KP.free],3.2,()=>{cutscene=null;turnTo(n,P.x-n.x,P.y-n.y);if(Q('grell')<2)qset('grell',2);fov();autoSave()})}}
// he goes by himself, out of the gate he used to stand at
function kpHome(){const n=kpN('grell');flags.grellHome=1;qset('grell',3);autoSave();if(!n)return;n.def=Object.assign({},n.def,{talk:()=>({start:'a',a:{t:'Mm. Mind the bell.'}})});
 const path=gnPath([n.x,n.y],[1,32])||[[1,32]];sfGo('grell',path.concat([[0,32]]),3,()=>{n.gone=1})}

Object.assign(FL,{kpgrille:{n:'The Cell',d:()=>flags.grellFreed?'The lock is on the ground. It was never much.':flags.joined_grell||flags.grellHome?'Empty.':'Iron bars in an oak frame. Somebody is standing well back from them.',renew:1,
  acts:[{n:'Speak through the bars',r:'safe',renew:1,cond:()=>!flags.grellFreed&&!!kpN('grell'),no:'Nobody is in there.',f:()=>{const n=kpN('grell');later(.05,()=>{if(n)openDlg(n.def,n)});return''}},
   {n:'Break the lock',r:'safe',renew:1,cond:()=>!!flags.grellLetter&&!flags.grellFreed&&!!kpN('grell'),no:'He is asking you something.',f:()=>{later(.05,kpFree);return'It was never much.'}}]},
 kppallet:{n:'A Pallet',d:()=>'Sacking on boards, and a bucket. The sacking is folded.',acts:[]}});

// ---- the place, dressed when it loads ----
{const M=MAPS.keep,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);KPS.st=0;
  const[gx,gy]=KP.grille;const p=rtPut('kpgrille',gx,gy,{v:flags.grellFreed?1:0});p.solid=1;map[gy][gx]=flags.grellFreed?0:5;rtPut('kppallet',9,28,{});map[28][9]=5;map[28][10]=5}}

// the voice asks whoever comes near
function kpFrame(dt){if(!kpOn()||state!=='play')return;
 if(!flags.grellV&&!flags.grellLetter&&!cutscene&&!dlg&&canAct()&&kpN('grell')&&Math.abs(P.x-KP.grille[0])<=4&&P.y<=KP.grille[1]&&P.y>=KP.grille[1]-4&&!mons.some(m=>!m.dead&&!m.obj&&m.awake)){flags.grellV=1;if(Q('grell')<0)qset('grell',0);
   story([['grellv','How much paper have you got?']])}}

// ================= C04.2 The last man off duty: the fist =================
//   He takes back the first hit, whatever it is: the wound closes, the cuff stays torn, the brass hand clicks back a notch.
//   His next move winds it forward again. Two blows have to land before he moves.
//   The old gate hangs in his hall. Pushed, it swings, and comes down right after each move you make.
Object.assign(KP,{throne:[22,4],og:[18,10],tray:[25,5],tags:[19,4]});
{const t0=p3Textures;p3Textures=function(){t0();b3Tex('kp_gate',b3Paint(24,32,733,({F,P,R})=>{F(0,0,24,32,'#8a6844');for(let x=0;x<24;x+=6)F(x,0,1,32,'#5a4028');for(const y of[4,15,26]){F(0,y,24,3,'#6e727c');F(0,y,24,1,'#9a9ea8');for(let x=2;x<24;x+=6)P(x,y+1,'#c8ccd4')}
   for(let i=0;i<40;i++)P(R()*24|0,R()*32|0,R()<.5?'#9a7850':'#6e5034');F(0,30,24,2,'#5a5e66')}),1);
  b3Tex('kp_tag',b3Paint(8,8,91,({F,P})=>{F(0,0,8,8,'#b08a34');F(1,1,6,6,'#d8b050');P(3,1,'#5a4418');F(2,3,4,1,'#8a6a24');F(2,5,3,1,'#8a6a24')}),1)}}
ktMore({
 // the gate he lifted off two men, hung up where he can see it. v1 swung away, v2 swung toward you
 kpgate:{n:'The old gate',g:'Keep',big:1,vs:3,f(M,{x,z,v}){const c=z-12,a=v===1?-.6:v===2?.6:0,L=40,T=58,s=Math.sin(a),k=Math.cos(a);
   for(const e of[-13,13]){kbx(M,'woodL',x+e,c,4.5,6,0,T+4);kbx(M,'stoneD',x+e,c,7,8,0,3)}kbx(M,'woodL',x,c,32,6,T+4,T+9);
   const at=d=>[T-d*k,c+d*s];
   for(let i=0;i<8;i++){const d=8+(i+.5)*L/8,[h,zz]=at(d),hh=L/16*k+.35;kbx(M,'kp_gate',x,zz,20,3.2,h-hh,h+hh)}
   for(const d of[12,28,44]){const[h,zz]=at(d);kbx(M,'p_iron',x,zz,21,3.8,h-1.3,h+1.3)}
   for(const e of[-8,8]){const[h0,z0]=at(0),[h1,z1]=at(8);p3Beam(M,'p_iron',[x+e,h0,z0],[x+e,h1,z1],1.1)}
   {const[h,zz]=at(L+10);for(let i=-4;i<=4;i++)kbx(M,'p_iron',x+i*2.3,zz,1,1,h-2,h+2)}}},
 // a seat on three steps, and the board the stolen watch tags hang on
 kpthrone:{n:'Verek\'s seat',g:'Keep',big:1,f(M,{x,z}){const b=z-22;for(const[i,w,d]of[[0,66,30],[1,50,23],[2,36,16]])kbx(M,'stoneD',x,b+d/2-3,w,d,i*4,i*4+4);
   kbx(M,'wood',x,b+3,18,10,12,22);kbx(M,'rm_velvet',x,b+3.5,14,9,22,23.4);kbx(M,'wood',x,b-1,20,3,12,50);kbx(M,'rm_velvet',x,b+.8,14,.6,26,46);for(const e of[-10,10])kbx(M,'wood',x+e,b+3,2.6,10,22,30);
   for(const e of[-9.5,9.5])p3Tip(M,'p_iron',x+e,b-1,3,50,57)}},
 kptags:{n:'The tag board',g:'Keep',big:1,vs:2,f(M,{x,z,v}){const b=z-20;for(const e of[-13,13])kbx(M,'wood',x+e,b,2.6,2.6,0,40);kbx(M,'woodL',x,b,30,1.6,14,40);
   if(!v)for(let r=0;r<4;r++)for(let i=0;i<7;i++){if((r*7+i)%5===3)continue;kbx(M,'kp_tag',x-10.5+i*3.5,b+1.2,2.4,.5,33-r*5.6,36-r*5.6)}
   else for(const[i,r]of[[1,0],[5,2],[3,3]])kbx(M,'kp_tag',x-10.5+i*3.5,b+1.2,2.4,.5,33-r*5.6,36-r*5.6)}},
 // breakfast for one, under a cloth
 kptray:{n:'A breakfast tray',g:'Keep',f(M,{x,z}){const c=z-9;for(const[a,b]of[[-6,-3],[6,-3],[-6,3],[6,3]])kbx(M,'wood',x+a,c+b,1.4,1.4,0,11);kbx(M,'woodL',x,c,16,9,11,12.2);kbx(M,'sr_linen',x-2,c,9,6,12.2,14.6);p3Drum(M,'p_pot','rt_dark',x+5,c+1,1.6,1.9,12.2,16)}}});

// the gate
const kpGateP=()=>props.find(p=>p.kind==='kpgate'),kpMark=()=>fprops.find(p=>p.kind==='kpmark');
const kpMarkImg=(()=>{let c;return()=>{if(c)return c;c=document.createElement('canvas');c.width=24;c.height=12;const g=c.getContext('2d');g.fillStyle='rgba(255,70,40,.34)';g.fillRect(1,1,22,10);g.fillStyle='rgba(255,120,80,.8)';for(let i=0;i<24;i+=4){g.fillRect(i,0,2,1);g.fillRect(i,11,2,1)}g.fillRect(0,0,1,12);g.fillRect(23,0,1,12);return c}})();
function kpPush(side){const p=kpGateP();if(!p)return;KPS.gate={n:5,side:-side};KPS.sw=.5;rwLook(p,side<0?2:1);tone(70,.5,'sawtooth',.06,48);noise(.3,.05,300);shake(2);kpMarkSet()}
function kpMarkSet(){const m=kpMark(),g=KPS.gate;if(!m)return;if(!g||g.n<=0){m.x=-99;return}const y=KP.og[1]+g.side;m.x=TX(KP.og[0]);m.y=FY(y)+1;m.tx=KP.og[0];m.ty=y}
// one beat: it comes down on the side it was leaning to, and leans the other way
function kpBeat(){const g=KPS.gate,p=kpGateP();if(!g||g.n<=0||!p||!kpOn())return;const x=KP.og[0],y=KP.og[1]+g.side,e=entAt(x,y);rwLook(p,g.side>0?2:1);KPS.sw=.35;SFX.slam&&SFX.slam();shake(4);burst(TX(x),TY(y),'#b8a890',10,80,60,1,.5);
 if(e){if(e.hero)withP(e,()=>hurtP(5,null,{raw:1,src:'the old gate'}));else if(!e.npc&&!e.obj)hurtMon(e,12,false,0,{src:'gate'});else if(e.obj)hurtMon(e,99,false,0)}
 g.side=-g.side;g.n--;if(g.n<=0){KPS.gate=null;later(.5,()=>{const q=kpGateP();if(q&&!KPS.gate)rwLook(q,0)})}kpMarkSet()}
{const f=spend;spend=function(c){if(c>0&&KPS.gate&&kpOn())kpBeat();return f.apply(this,arguments)}}
// everything that hurts him goes past the fist first
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){if(m&&m.k==='baron'&&m.wound&&d>0&&!m.dead&&baronUndo(m,d))return;return f.apply(this,arguments)}}
function baronCharge(m){m.prev=[m.x,m.y];if(m.wound==null)m.wound=1;else if(!m.wound){m.wound=1;m.glow=1;tone(520,.05,'square',.04);tone(780,.07,'square',.04);ftext(wx(m),wy(m)-34,'he winds it','#7ae8ff',.8,1)}m.glow=m.wound?1:0};
function baronUndo(m,d){if(m.wound==null)m.wound=1;if(!m.wound)return false;m.wound=0;m.glow=0;m.cuff=1;SFX.undo();flash('#7ae8ff',.25);ring(wx(m),wy(m),'#7ae8ff',40,3);ftext(wx(m),wy(m)-32,'TAKEN BACK','#7ae8ff',1,1.2);
 flags.kpUndo=(flags.kpUndo||0)+1;if(flags.kpUndo===1)later(.9,()=>{if(kpOn()&&!dlg)tockSay('The wound closed. The cuff stayed torn. The brass hand is back a notch, until he moves.'+(flags.clockSeen?' Like the model at the tower: two hands, one moment.':''))});return true};

Object.assign(FL,{kpgate:{n:'The Old Gate',d:()=>KPS.gate?'Swinging. It comes down after every move you make.':'An oak gate on two chains. Two sets of fingermarks are worn into the bottom rail, from underneath.',renew:1,
  acts:[{n:'Push it',renew:1,cond:()=>!KPS.gate&&P.x===KP.og[0]&&Math.abs(P.y-KP.og[1])===1,no:'Push it from the front or the back. Not while it swings.',f:()=>{kpPush(Math.sign(P.y-KP.og[1]));return'It goes. It will come back.'}}]},
 kpthrone:{n:'Verek\'s Seat',d:()=>flags.baron_down?'He is on the top step. He has not sat down.':'A chair on three steps. The arms are worn pale where a fist rests.',acts:[]},
 kptags:{n:'The Tag Board',d:o=>o.m3o&&o.m3o.v?'Three tags left. The hooks are all bent the same way.':'Watch tags, one to a hook. Half were lifted on the Petal Road, by men he paid. Every name is a night somebody else stands.',acts:[]},
 kptray:{n:'A Breakfast Tray',d:()=>flags.baron_down?'Still warm. Still within reach.':'Covered, and cold. It has gone back to the kitchen before.',acts:[]},
 kpmark:{n:'',d:()=>'The gate comes down here next.',acts:[]}});
{const q=QUESTS.main.st.find(s=>typeof s.t==='string'&&s.t.indexOf('Defeat Verek')===0);if(q)q.t='Verek takes back the first hit. Land a second before he moves.'}

// what is said, at the start and at the end
{const f=bossIntro;bossIntro=function(m){if(m.k!=='baron')return f.apply(this,arguments);flags.baron_met=1;SFX.roar();shake(8);m.wound=1;m.glow=1;questTick();
  later(.4,()=>story([['baron','An HOUR. A whole hour, in my fist. And every hour I take back, I keep.'],['tock','Watch the brass hand on his fist.']]))}}
{const f=bossDown;bossDown=function(m){if(m.k!=='baron')return f.apply(this,arguments);flags.baron_down=1;flags.hourstone=1;inv.gear.push('gauntlet');for(const o of mons.slice())if(!o.dead&&!o.obj)killMon(o,.2);KPS.gate=null;kpMarkSet();
  const at=[m.x,m.y];later(.7,()=>kpEnd(at))}}
SPEAK.kptrayman={name:'A soldier, with a tray',img:()=>S.gob[1]};
Object.assign(PX_NPC,{verek:'baron',kptrayman:'tollserg'});
NPCS.push({id:'verek',name:'Verek Mudgrin',map:'keep',x:22,y:4,still:1,nolane:1,when:()=>!!flags.baron_down,at:()=>KPS.vat||KP.throne,spr:()=>BARON[0],stone:()=>!!flags.verekStill,stoneTxt:'Verek Mudgrin, on the top step. His fist is shut on a handful of names.',talk:()=>({start:'a',a:{who:'narr',t:'He does not look up.'}})},
 {id:'kptrayman',name:'A soldier, with a tray',map:'keep',x:27,y:5,still:1,nolane:1,face:-1,when:()=>!!flags.baron_down,at:()=>[24,5],spr:()=>S.gob[1],
  talk:()=>({start:'a',a:{t:flags.baron_down?'He liked it hot. I will bring another at noon.':'He has not eaten since the day patrol came in early.'}})});
function kpTagImg(){const c=document.createElement('canvas');c.width=40;c.height=16;const g=c.getContext('2d');for(let i=0;i<9;i++){const x=2+((i*13)%34),y=2+((i*7)%11);g.fillStyle='#6a5220';g.fillRect(x,y,4,3);g.fillStyle=i%3?'#d8b050':'#b08a34';g.fillRect(x,y,3,2)}return c}
function kpEnd(at){cutscene='kp';travel=null;hideInfo();const tb=props.find(p=>p.kind==='kptags');if(tb)rwLook(tb,1);fprops.push({img:kpTagImg(),kind:'kploose',x:TX(at[0]),y:FY(at[1])+1,tx:at[0],ty:at[1],ph:0,flat:1});
 KPS.vat=at;const v=placeNpc(NPCS.find(n=>n.id==='verek'));
 {const tm=placeNpc(NPCS.find(n=>n.id==='kptrayman'));tm.x=tm.rx=22;tm.y=tm.ry=12;sfGo('kptrayman',[[22,8],[24,7],[24,5]],2.2,()=>{tm.x=24;tm.y=5;turnTo(tm,-1,0)})}
const T=KP.throne,done=()=>{cutscene=null;KPS.vat=null;flags.verekStill=1;for(const id of['kpcapt','kpguard'])if(!npcs.some(n=>n.id===id))placeNpc(NPCS.find(n=>n.id===id));bigText('THE HOUR-STONE','#ffd23a','Bring it home to Tumbledown');SFX.level();questTick();autoSave()};
 story([['narr','The clasp breaks. The Hour-Stone rolls one way and the watch tags the other. Verek dives for the tags.']],()=>{
  sfGo('verek',[[T[0],T[1]+1],T],1.3,()=>{turnTo(v,0,1);v.lift=12;story([['narr','His fingers are shut on a handful of names. He goes slowly up the steps.'],['baron','Do you know what happens when you take your name off the top?'],['narr','The man with the tray waits.'],['baron','Somebody puts it at the bottom.'],
   ['narr','He tries to open his fist. One tag drops. He closes it again.'],['narr','He looks at the stairs. For the first time he can think of nothing he wants to do next. Grey climbs his boots.',()=>{flags.verekStill=1}],
   ['narr','A soldier bends to take the breakfast tray away. After a moment he puts it back within reach.']],done)})})}
FL.kploose={n:'Watch Tags',d:()=>'Loose on the floor. HOB. PENNY. TWO-FINGERS. Nobody has picked them up.',acts:[]};

{const M=MAPS.keep,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);KPS.gate=null;KPS.vat=null;KPS.sw=0;
  const put=(k,x,y,o,w)=>{const p=rtPut(k,x,y,o||{});for(let i=-(w||0);i<=(w||0);i++)map[y][x+i]=5;return p};
  put('kpthrone',KP.throne[0],KP.throne[1],{lamp:'f',lh:30,r:4,fy:KP.throne[1]-.45},1);put('kptags',KP.tags[0],KP.tags[1],{v:flags.baron_down?1:0});put('kptray',KP.tray[0],KP.tray[1]);put('kpgate',KP.og[0],KP.og[1],{lamp:'w',lh:40,r:3});const vk=npcs.find(n=>n.id==='verek');if(vk)vk.lift=12;
  fprops.push({img:kpMarkImg(),kind:'kpmark',x:-99,y:0,tx:0,ty:0,ph:0,flat:1});
  if(flags.baron_down){mons=mons.filter(m=>m.obj);fprops.push({img:kpTagImg(),kind:'kploose',x:TX(22),y:FY(6)+1,tx:22,ty:6,ph:0,flat:1})}}}

// ================= the night table: men let off duty, at a table laid for twice their number =================
{const t0=p3Textures;p3Textures=function(){t0();b3Tex('kp_draw',b3Paint(16,20,517,({F,P})=>{F(0,0,16,20,'#e4dcc4');F(0,0,16,1,'#cfc6aa');F(0,19,16,1,'#cfc6aa');
   F(2,3,12,2,'#5a4a3a');for(const x of[3,6,9,12])F(x,5,1,4,'#5a4a3a');F(7,5,3,9,'#5a9a3a');F(6,3,1,3,'#5a9a3a');F(10,3,1,3,'#5a9a3a');F(7,3,3,3,'#6aae46');P(8,4,'#2a2a2a');F(7,14,1,3,'#5a9a3a');F(9,14,1,3,'#5a9a3a');
   F(3,13,1,3,'#8a5a3a');P(3,12,'#c89a70');F(12,14,1,2,'#8a5a3a');P(12,13,'#c89a70');F(1,17,14,1,'#7a9a4a');P(13,2,'#e8c040');P(14,1,'#e8c040');P(14,3,'#e8c040')}),0)}}
const KPSEAT={n:[4,5,7,8,10,11],men:{5:1,8:1,11:1,24:1,27:1,30:1}};   // men: north seats by x, south seats by x+20
ktMore({
 // four tiles of table. Where a man sits there is a bowl in use; where nobody sits, a clean one turned over
 kpmess:{n:'The night table',g:'Keep',big:1,vs:2,f(M,{x,z,v}){const c=z-10,x0=v?8:4;for(const a of[-1,1]){for(const q of[-7,7])kbx(M,'wood',x+a*42,c+q,3,3,0,13);kbx(M,'wood',x+a*42,c,2.4,14,3,5)}kbx(M,'woodL',x,c,96,20,13,15);
   for(let i=0;i<4;i++){const tx=x0+i,px=x-36+i*24;if(KPSEAT.n.indexOf(tx)<0){if(i===2){kbx(M,'wood',px,c,12,7,15,15.8);kbx(M,'p_brew',px-1,c,6,4,15.8,18)}continue}
    for(const[side,key]of[[-1,tx],[1,tx+20]]){const zz=c+side*6.4;if(KPSEAT.men[key]){p3Drum(M,'p_pot','p_brew',px,zz,1.6,2.6,15,17.2);kbx(M,'p_iron',px+4,zz,.7,4,15,15.5)}else p3Drum(M,'p_pot','p_pot',px,zz,2.6,1.5,15,17)}}}},
 kpstool:{n:'A stool',g:'Keep',f(M,{x,z}){const c=z-8;for(const[a,b]of[[-3,-3],[3,-3],[-3,3],[3,3]])kbx(M,'wood',x+a,c+b,1.3,1.3,0,8);p3Drum(M,'woodL','p_logE',x,c,4.6,4.6,8,9.6)}},
 // on the back wall: the drawing; the kitchen hatch; and a door, for the courtyard side
 kpdraw:{n:'A drawing',g:'Keep',f(M,{x,z}){const w=z-22;kbx(M,'kp_draw',x,w,16,.5,30,50);kbx(M,'p_iron',x-6,w+.3,.8,.4,48,49);kbx(M,'p_iron',x+6,w+.3,.8,.4,48,49)}},
 kphatch:{n:'The kitchen hatch',g:'Keep',big:1,f(M,{x,z}){const w=z-22;kbx(M,'rt_dark',x,w,40,1,20,44);kbx(M,'woodL',x,w+.4,44,1.6,17,20);kbx(M,'woodL',x,w+.4,44,1.6,44,47);for(const a of[-21,21])kbx(M,'woodL',x+a,w+.4,2.4,1.6,17,47);
   kbx(M,'wood',x,w+5,42,10,18.4,20);for(const a of[-18,18])kbx(M,'wood',x+a,w+8,2,2,0,18.4);for(let i=0;i<3;i++)kbx(M,'woodL',x-12,w+5,13,8,20+i*1.3,21+i*1.3)}},
 kpdoor:{n:'A door',g:'Keep',big:1,f(M,{x,z}){const w=z-3;kbx(M,'stoneD',x,w,34,5,0,50);kbx(M,'doorA',x,w+2.8,24,.8,0,44);kbx(M,'p_iron',x+8,w+3.4,2,.5,20,23);kbx(M,'stoneD',x,w+4,28,6,0,1.6)}}});
MAPS.mess={id:'mess',name:'The Night Table',sub:'Off duty',bio:'inside',indoor:1,tier:4,key:4,wisps:0,
 rows:["####################","####################","##.D..H%.......#####","#...............####","#...s..s..s...p..###","#...L%%%M%%%....w###","#....s..s..s...b####","##.......dd....#####","######........######","####################"],
 legend:{'%':{m:5},D:ktProp('kpdraw',{solid:1}),H:ktProp('kphatch',{big:1,dx:12}),L:ktProp('kpmess',{big:1,dx:36,lamp:'w',lh:22,r:4}),M:ktProp('kpmess',{v:1,big:1,dx:36,lamp:'w',lh:22,r:4}),s:ktProp('kpstool'),p:ktProp('stool'),w:ktProp('rack'),b:ktProp('barrels'),d:exitTo('keep','mess')},
 spawns:{start:[9,6],door:[9,6]},firstVisit(){},onLoad(){KPS.tm=4;KPS.tp=0}};
C3MAPS.add('mess');// the foot of a corner tower: the night watch eats below, and the look-out is up three steps at the end
RMSET.mess={H:84,rail:26,low:'stone',up:'plaster',post:[8.6],beams:1,floor:'flag',win:[[12.4],[[16,3,'ne']]],lamps:[],cut:[[1,2],[15,2],[16,3],[1,7],[16,6],[15,7]],lv:["","","..........122233","..........1223333","..........12233333","..........12233333","..........1223333","...........12233"]};
INDOOR.mess={windows:[],lanes:[[9.5,7,9.5,6],[2,3,14,3]]};TONE.mess=.5;OST_PLACE.mess=OST_PLACE.keep;
{const men=[['kpm1',5,4,'tollorc','We asked to be let off. He let us off.'],['kpm2',8,4,'tollserg','Then he had the day patrol in two hours early. Every morning since.'],['kpm3',11,4,'watchman','Those are the day patrol\'s places. They are on the wall already.'],
  ['kpm4',4,6,'watchman','He lifted a gate off my brother once. With his hands.'],['kpm5',7,6,'tollboy','Eat, if you like. Nobody is coming for that one.'],['kpm6',10,6,'tollorc',null]];
 for(const[id,x,y,px,t]of men){PX_NPC[id]=px;NPCS.push({id,name:'Night patrol',map:'mess',x,y,still:1,nolane:1,face:y===4?1:-1,spr:()=>S.gob[1],talk:()=>({start:'a',a:t?{t}:{who:'narr',t:'He is asleep on his fist.'}})})}}
PX_NPC.kptray2='tollserg';
const KPTRAY2={id:'kptray2',name:'A soldier, with a tray',map:'mess',x:9,y:7,when:()=>false,nolane:1,spr:()=>S.gob[1],talk(){const n=flags.kpTrayT=(flags.kpTrayT||0)+1;return{start:'a',a:{t:n===1?'Untouched. Again.':'That drawing? I was six. He was taller then.'}}}};
NPCS.push(KPTRAY2);
// he brings the Baron's breakfast back to the hatch whether or not anybody is here to see it
function kpTrayTick(dt){if(!cur||cur.id!=='mess'||flags.baron_down||cutscene||dlg)return;KPS.tm-=dt;if(KPS.tm>0)return;const m=npcs;
 if(!KPS.tp){KPS.tp=1;KPS.tm=99;const n=placeNpc(KPTRAY2);n.tray=1;sfGo('kptray2',[[9,6],[13,6],[13,3],[7,3]],2.6,()=>{if(npcs!==m)return;turnTo(n,0,-1);noise(.1,.04,500);KPS.tp=2;KPS.tm=5})}
 else if(KPS.tp===2){KPS.tp=3;KPS.tm=99;sfGo('kptray2',[[13,3],[13,6],[9,6],[9,7]],2.6,()=>{if(npcs!==m)return;const n=npcs.find(q=>q.id==='kptray2');if(n)n.gone=1;npcs=npcs.filter(q=>q.id!=='kptray2');KPS.tp=0;KPS.tm=26})}}
{const f=kpFrame;kpFrame=function(dt){f(dt);if(state==='play')kpTrayTick(dt)}}
for(const[k,n,t]of[['stool','A Stool','Somebody likes to sit here.'],['rack','A Weapon Rack','Everything on it has been cleaned. Nothing on it has been used.'],['barrels','Barrels','Full, by the sound of them.'],['sackpile','Sacks','Tied by somebody who meant it.'],['chair','A Chair','Still a little warm.']])if(!FL[k])FL[k]={n,d:()=>t,acts:[]};
Object.assign(FL,{kpmess:{n:'The Night Table',d:()=>'Twelve places. Six bowls in use. The other six are clean, and turned over.',acts:[]},kpstool:{n:'A Stool',d:()=>'Pushed in. Nobody has sat here today.',acts:[]},
 kpdraw:{n:'A Child\'s Drawing',d:()=>'The Baron, lifting a gate off two men. The smaller of the two has drawn him as tall as the gatehouse.',acts:[]},
 kphatch:{n:'The Kitchen Hatch',d:()=>flags.baron_down?'One tray is missing from the stack.':'A stack of trays. The top one has been out and back.',acts:[]},
 kpdoor:{n:'A Door',d:()=>'Bread, and porridge kept too long. Somebody is eating in there.',acts:[]}});
// the door, on the courtyard's north wall
{const M=MAPS.keep,ol=M.onLoad;M.spawns.mess=[4,16];M.onLoad=function(){ol&&ol.call(this);const p=rtPut('kpdoor',4,14,{fy:14.6});exits.push({x:4,y:15,to:'mess',at:'door'})}}

// ================= Outside: what the keep does once the fist is open =================
//   The guard at the entrance turns the roster over. If Grell is out, he digs the toll box out of the shallows.
//   If the cell is still locked, word is left with the relieved captain, and Grell can still be let out.
PX_NPC.kpcapt='knight';
NPCS.push({id:'kpcapt',name:'The relieved captain',map:'keep',x:20,y:16,still:1,nolane:1,when:()=>!!flags.baron_down,spr:()=>S.gob[1],talk(){
  if(!flags.grellFreed&&!flags.grellWord)return{start:'a',a:{t:'Relieved. I had forgotten the word. Is there anything standing?',o:[['There is a man in your cell.','w'],['Goodbye',null]]},
    w:{t:flags.grellLetter?'Grell. Yes. I will see to the lock. His letter went out with the bread cart.':'Grell. Yes. He asks everyone for paper. I will find him some, and see to the lock.',do:()=>{flags.grellWord=1;autoSave()}}};
  return{start:'a',a:{t:flags.grellWord&&!flags.grellFreed?'The lock is on my list. It is a short list, today.':'First morning I have not counted heads. I keep starting to.'}}}});
PX_NPC.kpguard='tollorc';
NPCS.push({id:'kpguard',name:'The gate guard',map:'keep',x:3,y:30,still:1,nolane:1,face:1,when:()=>!!flags.baron_down,spr:()=>S.gob[1],talk:()=>{const first=!flags.rosterT;flags.rosterT=1;if(first){const p=props.find(q=>q.kind==='kproster');if(p)rwLook(p,1)}
  return{start:'a',a:first?{who:'narr',t:'He turns the watch roster over, for the first time in days. The other side is blank.'}:{t:'Blank. I do not know who is on tonight. Nobody, I think.'}}}});
ktMore({kproster:{n:'The watch roster',g:'Keep',vs:2,f(M,{x,z,v}){const c=z-8;for(const a of[-7,7])kbx(M,'wood',x+a,c,2,2,0,30);kbx(M,'woodL',x,c,16,1.4,12,30);kbx(M,'sr_linen',x,c+.9,12,.4,14,28);if(!v)for(let i=0;i<5;i++)kbx(M,'kp_tag',x-3.5+(i%2)*4,c+1.3,2.4,.4,25-i*2.4,26.6-i*2.4)}},
 // the toll box, back out of the river. v1 is open
 kptollbox:{n:'The toll box',g:'Keep',vs:2,f(M,{x,z,v}){const c=z-8;kbx(M,'p_iron',x,c,13,9,0,7);kbx(M,'rt_copper',x,c,13.4,9.4,2.4,3.4);if(v){kbx(M,'p_iron',x,c-5,13,1.2,7,14);kbx(M,'rt_dark',x,c,11,7,6.6,7)}else kbx(M,'p_iron',x,c,13.6,9.6,7,8.4)}}});
Object.assign(FL,{kproster:{n:'The Watch Roster',d:o=>o.m3o&&o.m3o.v?'Turned over. Nobody is written on this side.':'Names, and nights. The same names, further and further down.',acts:[]},
 kptollbox:{n:'The Toll Box',d:()=>'Green from the river. There is a small fish living in it. The money is out; the fish is not.',acts:[]}});
{const M=MAPS.keep,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);rtPut('kproster',2,30,{v:flags.rosterT?1:0});map[30][2]=5}}
// at the toll: Grell, if he is out, with the box he threw in
NPCS.push({id:'grellbox',name:'Grell',map:'toll',x:10,y:12,still:1,nolane:1,face:-1,when:()=>!!flags.baron_down&&!!flags.grellHome,spr:()=>look('orc'),talk(){const n=flags.grellBox=(flags.grellBox||0)+1;
  return n===1?{start:'a',a:{who:'narr',t:'Grell has dug the toll box out of the shallows. There is a small fish living in it.',go:'b'},b:{who:'narr',t:'He takes the money out, and puts the box back.',go:'c'},c:{t:'The children\'s is on top. I counted it in, I can count it out.'}}:{start:'a',a:{t:'The boat is out. They read the loop before the words.'}}}});
PX_NPC.grellbox='orc';
{const M=MAPS.toll,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);if(!flags.baron_down||!flags.grellFreed)return;rtPut('kptollbox',9,12,{v:1});map[12][9]=5;
  if(flags.joined_grell&&!flags.grellBox){const m=npcs;later(1.2,()=>{if(npcs!==m||dlg||cutscene)return;flags.grellBox=1;story([['narr','Grell wades in and digs the toll box out of the shallows. There is a small fish living in it.'],['narr','He takes the money out, and puts the box back.'],['grell','The children\'s is on top. I counted it in, I can count it out.']],()=>autoSave())})}}}
SPEAK.grell=SPEAK.grell||{name:'Grell',img:()=>look('orc')};
// any move of his winds it, a blow he had already begun included
{const f=monTurn;monTurn=function(m){if(m&&m.k==='baron'&&!m.dead)baronCharge(m);return f.apply(this,arguments)}}
