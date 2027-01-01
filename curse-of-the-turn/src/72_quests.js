// ================= quests: the journal (J). Most steps notice for themselves when they are done =================
const townDone=()=>(flags.pip_done?1:0)+(flags.stew_done?1:0)+(Q('mill')>=2?1:0);
const QUESTS={
 main:{n:'The Stopped Hour',main:1,st:[
  {t:'Follow the Petal Road north to Tumbledown.',auto:()=>flags.tut_done&&(cur.id==='town'||flags.met_nettle)},
  {t:'Find whoever is in charge of Tumbledown. Try the King\'s Hall, north of the plaza.',auto:()=>flags.met_nettle},
  {t:()=>'Help Tumbledown with two of its troubles: Tobin\'s pump, Bramble\'s stew, the Mill Cellar. ('+townDone()+'/2)',auto:()=>townDone()>=2},
  {t:'Tell Nell that Tumbledown is back on its feet (King\'s Hall).',auto:()=>flags.nettle_ok},
  {t:()=>flags.met_ashlow?'Hear Sister Ashlow out, in her house by the shrine.':'Find Sister Ashlow in Petalfall Grove, west of town.',auto:()=>flags.ashTold||flags.joined_ashlow},
  {t:'In the walled garden, get the three stone faces to look at one another. They turn when you WAIT (Space).',auto:()=>flags.stones_done},
  {t:'Find the Wake-Petal at the bottom of the Sunken Dial, under the garden.',auto:()=>flags.wakepetal},
  {t:()=>flags.hm===1?'Go up to the King\'s Hall. Nell has the king by the elbow.':'Lay the Wake-Petal on King Grubnose\'s hand, in the plaza.',auto:()=>hmDone()},
  {t:()=>!flags.tollSeen?'Take the Petal Road east, to the toll.':flags.snag_down?'Go in at the gate, to Mudgrin\'s Keep.':'Get past Snag\'s gate. Or take the quiet way, under the roots.',auto:()=>flags.keep_seen},
  {t:'Get past the Tolling Gate and find Verek Mudgrin.',auto:()=>flags.baron_met},
  {t:()=>BTL.on?'Get past Verek Mudgrin. His gauntlet takes back the first blow: waste a small one on it.':'Defeat Verek Mudgrin. When his gauntlet glows, he will undo the next hit he takes: bait it.',auto:()=>flags.baron_down},
  {t:'Bring the Hour-Stone home to King Grubnose.',auto:()=>flags.hour_home},
  {t:'Lantern Night: be in the plaza after dark. (Marigold at the inn can let you rest until evening.)',auto:()=>flags.feast_done},
  {t:'Chapter One is done. The well has opened onto the Mistlands. Finish your errands: Chapter Two waits below.'}]},
 goat:{n:'Turnip Is Missing',st:[{t:'Find Pebble\'s goat, Turnip, somewhere in Petalfall Grove.'},{t:'Turnip went home. Tell Pebble.'},{t:'Pebble and Turnip are together again.'}]},
 tin:{n:'Time in a Jar',st:[{t:()=>'Catch 3 Wisp-lights for Professor Tinwhistle: click a wisp when it drifts within 2 tiles. ('+(inv.mat.wisp||0)+'/3)',auto:()=>has('wisp',3)},{t:'Bring the Wisp-lights to Tinwhistle at the inn.'},{t:'Tinwhistle has his wisps, and you have a chronologist.'}]},
 rot:{n:'The Grey Rot',st:[{t:'End the Rot Mother at the bottom of the Rot Below (south-east Capwood).',auto:()=>flags.rot_done},{t:'Tell Mother Rosecap the rot is gone.'},{t:'The Capwood is healing, and its roots have parted.'}]},
 grell:{n:'The Prisoner',st:[{t:'Someone is locked in a cell in Mudgrin\'s Keep.'},{t:'Grell is free, and angry at the right people.'}]}};
let questBusy=false;
function questTick(){if(questBusy||!inv)return;questBusy=true;try{
  for(const id in qs){const q=QUESTS[id];if(!q)continue;let g=0;while(qs[id]<q.st.length-1&&q.st[qs[id]].auto&&q.st[qs[id]].auto()&&g++<20){qs[id]++;
    if(q.main){toast('NEW OBJECTIVE',stepText(q.st[qs[id]]),'gold',5.5);SFX.perk(1)}else if(qs[id]>=q.st.length-1){log('Quest complete: '+q.n,'#9aff9a');SFX.level();toast('QUEST COMPLETE',q.n,'green',4.5)}else{log('Journal: '+stepText(q.st[qs[id]]),'#ffd080');toast('JOURNAL · '+q.n,stepText(q.st[qs[id]]))}}}
  if(flags.rot_done&&qs.rot==null)qs.rot=1;
  }finally{questBusy=false}renderQuestHud()}
const stepText=s=>typeof s.t==='function'?s.t():s.t;
function renderQuestHud(){const e=$('quest');if(!e)return;const q=QUESTS.main,s=q.st[Q('main')],tt=tutText();if(tt){e.innerHTML='<b>Waking</b>'+esc(tt);return}e.innerHTML=s?'<b>'+q.n+'</b>'+esc(stepText(s)):''}

// ================= Chapter One opens on the Petal Road (75b_cart.js) =================
function prologue(){flags.prologue=2;qs.main=0}

// ================= bosses =================
function bossIntro(m){if(m.k==='ratking'){SFX.roar();shake(6);bigText('THE RAT KING','#c8a040','Keeper of the Mill Cellar');later(1.4,()=>tockSay('The Keeper! Every nest standing hardens his hide. Break the nests, then him.'));return}
  if(m.k==='snag'){ftext(wx(m),wy(m)-30,'TOLL\'S FIFTY GOLD. OR YOUR TEETH.','#c8d842',.9,2.2);SFX.roar();return}
  if(m.k==='rotmother'){SFX.roar();shake(6);bigText('THE ROT MOTHER','#b8b8a4','Fire hurts her. Spores do not.');later(1.4,()=>tockSay('She\'s too big to push! Watch the grey burst: it hits everything two tiles around her. Burn her if you can.'));return}}
SPEAK.baron={name:'Baron Verek Mudgrin',img:()=>BARON[0],tint:'#7ae8ff'};
function bossDown(m){
  if(m.k==='snag'){flags.snag_down=1;later(.8,()=>{story([['narr','Lieutenant Snag sits down heavily in the road.'],['snag','Tell... Verek... I quit. And tell him the toll was MY idea. He never thought of anything.']],()=>{if(cur.sync)cur.sync();bigText('THE TOLL GATE IS OPEN','#ffd23a','The road east leads to Mudgrin\'s Keep')})});questTick()}
  if(m.k==='rotmother'){flags.rot_done=1;later(.6,()=>{bigText('THE ROT IS ENDED','#9aff9a','The Capwood breathes again');tockSay('Did you feel that? The whole forest just... exhaled. Go and tell Mother Rosecap!')});questTick()}}
SPEAK.snag={name:'Lieutenant Snag',img:()=>MS.bandit[0]};
// Verek's fist (baronCharge, baronUndo), what he says and how he ends are in 90zd_keep.js
function baronTick(){}

// ================= the end of Chapter One (Lantern Night is 90ze_lantern.js; the well and the eye are 90zf_eye.js) =================
let eyeT=0;
function endCard(){modal=true;const days=dayNum(),lv=Math.max(...party.map(h=>h.lv));
  $('endBox').innerHTML='<div class="kick">END OF CHAPTER ONE</div><h1>THE STOPPED HOUR</h1><div class="sub">Tumbledown keeps time again. Something in the ashes is counting.</div>'+
   '<div class="sum"><div><small>DAYS</small><b>'+days+'</b></div><div><small>TURNS</small><b>'+stats.turns+'</b></div><div><small>BATTLES</small><b>'+stats.battles+'</b></div><div><small>FOES BEATEN</small><b>'+stats.kills+'</b></div><div><small>PARTY LEVEL</small><b>'+lv+'</b></div><div><small>PLAY TIME</small><b>'+Math.round(playT/60)+'m</b></div></div>'+
   '<div class="sub">Chapter Two: <b>The Mistlands</b>. The well is open.<br>You can keep exploring: finish your errands, hunt champions, clear clockholes.</div><button class="btn" id="contB">Keep exploring</button>';
  $('end').classList.add('on');$('contB').onclick=()=>{$('end').classList.remove('on');modal=false;autoSave()}}

// ================= Tock, always nearby: ask for a hint =================
function tockHint(){const m=Q('main'),s=QUESTS.main.st[m];const side=Object.keys(qs).filter(k=>k!=='main'&&QUESTS[k]&&qs[k]<QUESTS[k].st.length-1).map(k=>QUESTS[k].n);
  story([['tock',s?'Our big job: '+stepText(s):'I don\'t know! Let\'s wander.'],['tock',side.length?'Also on our list: '+side.join(', ')+'. Press J for the journal.':'Press J for the journal, I for the party, M for the map.']])}
