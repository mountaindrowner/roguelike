// ================= quests: the journal (J). Most steps notice for themselves when they are done =================
const townDone=()=>(flags.pip_done?1:0)+(flags.stew_done?1:0)+(Q('mill')>=2?1:0);
const QUESTS={
 main:{n:'The Stopped Hour',main:1,st:[
  {t:'Follow the Petal Road north to Tumbledown.',auto:()=>cur.id==='town'||flags.met_nettle},
  {t:'Find whoever is in charge of Tumbledown. Try the King\'s Hall, north of the plaza.',auto:()=>flags.met_nettle},
  {t:()=>'Help Tumbledown with two of its troubles: Pip\'s pump, Bramble\'s stew, the Mill Cellar. ('+townDone()+'/2)',auto:()=>townDone()>=2},
  {t:'Tell Nettle that Tumbledown is back on its feet (King\'s Hall).',auto:()=>flags.nettle_ok},
  {t:'Find Sister Ashlow at the Petal Shrine, in Petalfall Grove (west of town).',auto:()=>flags.met_ashlow},
  {t:'Wake the Sleeping Stones in the walled garden. They move only while you WAIT (Space).',auto:()=>flags.stones_done},
  {t:'Find the Wake-Petal at the bottom of the Sunken Dial, under the garden.',auto:()=>flags.wakepetal},
  {t:'Use the Wake-Petal on King Grubnose, Still in the plaza.',auto:()=>flags.grub_awake},
  {t:'Reach Knuckle\'s Keep: break through the Toll Gate on the Petal Road, or ask the Capwood for a back way.',auto:()=>flags.keep_seen},
  {t:'Get past the Tolling Gate and find Knuckles Mudgrin.',auto:()=>flags.baron_met},
  {t:'Defeat Knuckles Mudgrin. When his gauntlet glows, he will undo the next hit he takes: bait it.',auto:()=>flags.baron_down},
  {t:'Bring the Hour-Stone home to King Grubnose.',auto:()=>flags.hour_home},
  {t:'Lantern Night: be in the plaza after dark. (Marigold at the inn can let you rest until evening.)',auto:()=>flags.feast_done},
  {t:'Chapter One is done. The well has opened onto the Mistlands. Finish your errands: Chapter Two waits below.'}]},
 pip:{n:'Pip\'s Pump',st:[{t:()=>'Bring Pip 3 Scrap for the town pump. Carts and crates hold scrap. ('+(inv.mat.scrap||0)+'/3)'},{t:'The pump runs again, and Pip has joined you.'}]},
 stew:{n:'No Stew Today',st:[{t:()=>'Bring Bramble 4 Capcaps and 2 Blossom Petals. ('+(inv.mat.capcap||0)+'/4, '+(inv.mat.petal||0)+'/2)'},{t:'Tumbledown eats tonight. Bramble sells potions now.'}]},
 mill:{n:'Rats Under the Mill',st:[{t:'Clear the crack in the hour under Dunnet\'s mill, on the Petal Road.',auto:()=>flags.cellar_done},{t:'Tell Old Dunnet his cellar is quiet.'},{t:'Dunnet can sleep again.'}]},
 goat:{n:'Turnip Is Missing',st:[{t:'Find Pebble\'s goat, Turnip, somewhere in Petalfall Grove.'},{t:'Turnip went home. Tell Pebble.'},{t:'Pebble and Turnip are together again.'}]},
 tin:{n:'Time in a Jar',st:[{t:()=>'Catch 3 Wisp-lights for Professor Tinwhistle: click a wisp when it drifts within 2 tiles. ('+(inv.mat.wisp||0)+'/3)',auto:()=>has('wisp',3)},{t:'Bring the Wisp-lights to Tinwhistle at the inn.'},{t:'Tinwhistle has his wisps, and you have a chronologist.'}]},
 rot:{n:'The Grey Rot',st:[{t:'End the Rot Mother at the bottom of the Rot Below (south-east Capwood).',auto:()=>flags.rot_done},{t:'Tell Mother Rosecap the rot is gone.'},{t:'The Capwood is healing, and its roots have parted.'}]},
 grell:{n:'The Prisoner',st:[{t:'Someone is locked in a cell in Knuckle\'s Keep.'},{t:'Grell is free, and angry at the right people.'}]}};
let questBusy=false;
function questTick(){if(questBusy||!inv)return;questBusy=true;try{
  for(const id in qs){const q=QUESTS[id];if(!q)continue;let g=0;while(qs[id]<q.st.length-1&&q.st[qs[id]].auto&&q.st[qs[id]].auto()&&g++<20){qs[id]++;
    if(q.main){toast('NEW OBJECTIVE',stepText(q.st[qs[id]]),'gold',5.5);SFX.perk(1)}else if(qs[id]>=q.st.length-1){log('Quest complete: '+q.n,'#9aff9a');SFX.level();toast('QUEST COMPLETE',q.n,'green',4.5)}else{log('Journal: '+stepText(q.st[qs[id]]),'#ffd080');toast('JOURNAL · '+q.n,stepText(q.st[qs[id]]))}}}
  if(flags.rot_done&&qs.rot==null)qs.rot=1;
  if(flags.hour_home&&!flags.feast_done&&cur&&cur.id==='town'&&isNight()&&!dlg&&!combat&&state==='play')later(1,lanternNight);
  }finally{questBusy=false}renderQuestHud()}
const stepText=s=>typeof s.t==='function'?s.t():s.t;
function renderQuestHud(){const e=$('quest');if(!e)return;const q=QUESTS.main,s=q.st[Q('main')];e.innerHTML=s?'<b>'+q.n+'</b>'+esc(stepText(s)):''}

// ================= the prologue on the Petal Road =================
function prologue(){flags.prologue=1;qs.main=0;
  later(4.1,()=>story([['narr','Stone. Then a crack of light. Then breath.'],
   ['narr','You wake on a road you don\'t know. Petals are falling. You cannot say how long you stood here.'],
   ['narr','The world has changed. Nothing moves unless someone acts: take a step, and the world takes one too. Stand still, and so does everything else.'],
   ['narr','Folk here say a dragon called Cindermaw broke the Sun-Clock, long ago. You remember it differently. A hooded figure. A light.'],
   ['tock','Oh! Oh oh oh. You MOVED! You were STONE a second ago, and now you MOVED! Nobody moves on their own out here anymore!'],
   ['tock','I\'m Tock. I\'m a wisp, so I\'m Unbound: wind and water and wisps never learned to wait their turn. You do, though. Every step you take, the world takes one too.'],
   ['tock','Some folk stop taking turns altogether. They go Still, and the stone creeps over them. You\'re the first I\'ve ever seen come BACK.'],
   ['tock','The road goes north to Tumbledown. Walk with the arrow keys or WASD, or click where you want to go. Click on anything to look at it.'],
   ['tock','And {name}? Watch the cart up ahead. The bandits on this road have been very, very bored.']]))}
function afterAmbush(){inv.stoneMax=Math.max(1,inv.stoneMax);inv.stones=inv.stoneMax;hud();
  story([['tock','You fought in TURNS! Every hero, every bandit, one after the other. That\'s the Curse of the Turn. It\'s how the whole world works now.'],
   ['tock','Something fell out of that cart... a shard of Turn-Stone! Feel it hum? A Turn-Stone can bend the hour BACKWARDS. Just a little.'],
   ['tock','Press U (or the hourglass button) to take back your last action. It has one charge, and it fills again while you sleep. Save it for when a turn goes badly wrong.'],
   ['tock','Now: Tumbledown is north. Follow the petals.']],()=>{bigText('TURN-STONE','#9cf','U: undo your last action. Refills when you sleep.');SFX.level()})}

// ================= bosses =================
function bossIntro(m){if(m.k==='ratking'){SFX.roar();shake(6);bigText('THE RAT KING','#c8a040','Every nest standing hardens his hide');later(1.4,()=>tockSay('He is too big to push, and the swarm shields him! Smash the nests and his hide softens. Watch for the grey plague burst: it reaches two tiles.'));return}
  if(m.k==='snag'){ftext(wx(m),wy(m)-30,'TOLL\'S FIFTY GOLD. OR YOUR TEETH.','#c8d842',.9,2.2);SFX.roar();return}
  if(m.k==='rotmother'){SFX.roar();shake(6);bigText('THE ROT MOTHER','#b8b8a4','Fire hurts her. Spores do not.');later(1.4,()=>tockSay('She\'s too big to push! Watch the grey burst: it hits everything two tiles around her. Burn her if you can.'));return}
  if(m.k==='baron'){flags.baron_met=1;SFX.roar();shake(8);m.gc=0;questTick();
    later(.4,()=>story([['baron','So YOU\'RE the one who keeps moving. Do you know what this is? An HOUR. A whole hour, in my fist. And every hour I take back, I keep.'],
     ['baron','You know what that makes me? The only goblin in the world with time to spare. BOYS! Somebody\'s come for my stone!'],
     ['tock','{name}! When that gauntlet glows blue, he can take back the very next hit he takes! Make him waste it on something small, then hit him with the big stuff!']]))}}
SPEAK.baron={name:'Knuckles Mudgrin',img:()=>BARON[0],tint:'#7ae8ff'};
function bossDown(m){
  if(m.k==='snag'){flags.snag_down=1;later(.8,()=>{story([['narr','Lieutenant Snag sits down heavily in the road.'],['snag','Tell... Knuckles... I quit. And tell him the toll was MY idea. He never thought of anything.']],()=>{if(cur.sync)cur.sync();bigText('THE TOLL GATE IS OPEN','#ffd23a','The road east leads to Knuckle\'s Keep')})});questTick()}
  if(m.k==='rotmother'){flags.rot_done=1;later(.6,()=>{bigText('THE ROT IS ENDED','#9aff9a','The Capwood breathes again');tockSay('Did you feel that? The whole forest just... exhaled. Go and tell Mother Rosecap!')});questTick()}
  if(m.k==='baron'){flags.baron_down=1;flags.hourstone=1;inv.gear.push('gauntlet');for(const o of mons.slice())if(!o.dead&&!o.obj)killMon(o,.2);
    later(.6,()=>story([['baron','No... no, wait, I can take it back, I can TAKE IT BACK...'],
     ['narr','He squeezes the gauntlet. Nothing happens. The Hour-Stone pops out of it and rolls to your feet, glowing like a small morning.'],
     ['baron','I only wanted more turns than everybody else...'],
     ['narr','Knuckles Mudgrin sits down on his throne. Grey creeps up his boots, slowly, the way it crept over everyone he stole from. He does not try to stop it.'],
     ['tock','{name}... we got it. The Hour-Stone. Let\'s take it home.']],()=>{bigText('THE HOUR-STONE','#ffd23a','Bring it home to Tumbledown');SFX.level();questTick()}))}}
SPEAK.snag={name:'Lieutenant Snag',img:()=>MS.bandit[0]};
// the gauntlet: every few of his turns it glows, and the next hit he takes, he takes back
function baronTick(){}
function baronUndo(m,d){if(!m.glow)return false;m.glow=0;const back=m.prev;if(back&&!solid(back[0],back[1])&&!entAt(back[0],back[1])){m.x=back[0];m.y=back[1]}
  SFX.undo();flash('#7ae8ff',.3);ring(wx(m),wy(m),'#7ae8ff',40,3);ftext(wx(m),wy(m)-30,'UNDONE! (-'+d+' taken back)','#7ae8ff',1,1.4);
  for(const h of alive())if(cheb(h.x,h.y,m.x,m.y)<=3){h.nt+=60;ftext(wx(h),wy(h)-20,'turn stolen','#7ae8ff',.7)}
  if(!flags.tut_glow){flags.tut_glow=1;later(1,()=>tockSay(d>=8?'Ugh! He took back a big one. Next time it glows, poke him with something small first!':'Ha! He wasted his undo on a little hit. NOW hit him hard!'))}return true}
// called from the AI each time the baron acts
function baronCharge(m){m.prev=[m.x,m.y];m.gc=(m.gc||0)+1;if(!m.glow&&m.gc%4===0){m.glow=1;ftext(wx(m),wy(m)-30,'the gauntlet glows...','#7ae8ff',.85,1.4);SFX.freeze()}}

// ================= Lantern Night: the end of Chapter One =================
let eyeT=0;
function lanternNight(){if(flags.feast_done||flags.feast_on||dlg||state!=='play')return;flags.feast_on=1;
  for(let i=0;i<14;i++)later(i*.35,()=>{const x=TX(rr(16,29)),y=TY(rr(6,12))-30;burst(x,y,pick(['#ffd23a','#ff6a8a','#8ac8ff','#9aff9a','#f8cad6']),40,160,60,2.4,1.1);SFX.boom()});
  later(1.5,()=>story([['narr','The lanterns of Tumbledown are lit, every single one. Somebody has strung them from the clock tower to the well. Goblins who were stone this morning are dancing badly.'],
   ['grub','PEOPLE OF TUMBLEDOWN! We had a forty-minute speech. Nettle has taken it away from Us. So: thank you. Thank you, walker. Now EAT!'],
   ['bramble','There is stew. There is SO much stew. Nobody ask what\'s in it.'],
   ['nettle','You did it. You actually did it. ...Don\'t make it weird. Have some stew.'],
   ...party.slice(1).map(h=>[h.cid,{pip:'I made the fireworks! Some of them were supposed to be fireworks.',ashlow:'Eleven years of sweeping petals, and THIS is the interesting thing. Worth it.',moss:'Mm. Moss likes the lanterns. Moss will dance later. Moss is a bear when Moss dances.',grell:'Best fight I\'ve had in years. And free stew.',tin:'The clock is keeping time again! Real time! Well. Real-ish. I need more notebooks.'}[h.cid]||'Cheers!']),
   ['tock','{name}... look up.',()=>{eyeT=.01;SFX.roar();shake(6)}],
   ['narr','Above the clock tower, the night sky opens. An eye the size of the moon, ember-red and slit like a cat\'s, looks down at one small town that has started keeping time again.'],
   ['narr','Far away, in the ashes of the broken Sun-Clock, something enormous has noticed.'],
   ['cinder','...TICK.',()=>{flash('#ff5010',.5);shake(12)}],
   ['narr','The eye closes. In the plaza, the old well groans. Its water drains away, and cold mist pours out of it, smelling of pine and snow.',()=>{eyeT=0;flags.portal=1;const w=props.find(p=>p.kind==='well');if(w){burst(w.x,w.y-20,'#cdf',60,120,-40,2.4,1.4);ring(w.x,w.y-10,'#cdf',50,3)}}],
   ['tin','A crack in the hour! A BIG one! It goes north, I think. The Mistlands. Nobody\'s been to the Mistlands in a hundred years!'],
   ['grub','Then We suppose someone shall have to go. ...Not tonight. Tonight, We feast.']],()=>{flags.feast_done=1;questTick();later(1,endCard)}))}
SPEAK.cinder={name:'Cindermaw',img:()=>PX.cindermaw?PX.cindermaw.port:cindermaw[0],tint:'#f40'};
function endCard(){modal=true;const days=dayNum(),lv=Math.max(...party.map(h=>h.lv));
  $('endBox').innerHTML='<div class="kick">END OF CHAPTER ONE</div><h1>THE STOPPED HOUR</h1><div class="sub">Tumbledown keeps time again. Something in the ashes is counting.</div>'+
   '<div class="sum"><div><small>DAYS</small><b>'+days+'</b></div><div><small>TURNS</small><b>'+stats.turns+'</b></div><div><small>BATTLES</small><b>'+stats.battles+'</b></div><div><small>FOES BEATEN</small><b>'+stats.kills+'</b></div><div><small>PARTY LEVEL</small><b>'+lv+'</b></div><div><small>PLAY TIME</small><b>'+Math.round(playT/60)+'m</b></div></div>'+
   '<div class="sub">Chapter Two: <b>The Mistlands</b>. The well is open.<br>You can keep exploring: finish your errands, hunt champions, clear clockholes.</div><button class="btn" id="contB">Keep exploring</button>';
  $('end').classList.add('on');$('contB').onclick=()=>{$('end').classList.remove('on');modal=false;autoSave()}}

// ================= Tock, always nearby: ask for a hint =================
function tockHint(){const m=Q('main'),s=QUESTS.main.st[m];const side=Object.keys(qs).filter(k=>k!=='main'&&QUESTS[k]&&qs[k]<QUESTS[k].st.length-1).map(k=>QUESTS[k].n);
  story([['tock',s?'Our big job: '+stepText(s):'I don\'t know! Let\'s wander.'],['tock',side.length?'Also on our list: '+side.join(', ')+'. Press J for the journal.':'Press J for the journal, I for the party, M for the map.']])}
