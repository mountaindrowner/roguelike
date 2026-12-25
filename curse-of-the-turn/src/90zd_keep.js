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
 kpgrille:{n:'A cell grille',g:'Keep',big:1,vs:2,f(M,{x,z,v}){const c=z-12;M.ref=[x,20,c+60];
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
QUESTS.grell={n:'A Letter for the Ferry',st:[{t:'A voice in the keep\'s cell is asking for paper.'},{t:'Grell\'s letter is written. He is still behind the bars.'},
 {t:'Grell is out. He has not said where he is going.'},{t:()=>flags.grellHome?'Grell has gone home to the ferry, with his own letter.':'Grell walks with you. His letter goes out by the next cart.'}]};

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
