// ================= the first steps: what to do next, the gear he is given, and the first Knot =================
// Rules of thumb: controls are taught by the objective line and a toast; lore is one short spoken line at a time.
// The scene itself, the cart and its people, is in 75b_cart.js. The road north opens when the cart gets there.
// flags.tut = step, flags.tut_done = the opening is over. The mill is a choice, not a gate: whoever goes down its
// hatch first hears what a Knot is (flags.knot_seen: 1 told, 2 the first one is untied).
const TUT=[
 {t:'Move a finger.',goal:()=>null},
 {t:'Walk to the cart. Arrow keys, WASD, or click the ground.',goal:()=>({map:'road',x:14,y:24,label:'The cart'})},
 {t:()=>CSC.fight&&CSC.fight.n>1?'He takes every turn you spend. Give yours away: '+cartWaitKey()+'.':'Get past the brass fist.',goal:()=>null},
 {t:'Something fell from the cart. Pick it up.',goal:()=>CSC.chip?{map:'road',x:CSC.chip[0],y:CSC.chip[1],label:'Turn-Stone'}:null},
 {t:()=>'Take a step, then take it back: '+(cartTouch()?'tap ⌛.':'press U.'),goal:()=>null},
 {t:'Someone is missing. Look under the cart.',goal:()=>({map:'road',x:15,y:24,label:'Somebody is snoring'})},
 {t:'Stay a moment.',goal:()=>null},
 {t:'Walk with the cart to Tumbledown.',goal:()=>({map:'road',x:22,y:0,label:'Tumbledown'})}];
const tutHero=()=>party.find(h=>!h.cid)||leader();
const TUT_GEAR={fighter:'A sword and a mail coat',ranger:'A bow and a green cloak',rogue:'Two knives and a dark hood',tiefling:'A walking staff and a winter robe'};
const TUT_KIT={fighter:['sonsword','sonmail'],ranger:['sonbow','soncloak'],rogue:['sonknives','sonhood'],tiefling:['sonstaff','sonrobe']};
function tutDress(quiet){const h=tutHero(),K=TUT_KIT[myJob(h)]||TUT_KIT.fighter;if(!h.rags)return;h.rags=0;for(const id of K){inv.gear.push(id);equip(h,id)}partySig='';if(quiet)return;log('Equipped: '+K.map(id=>GEAR[id].n).join(', ')+'. See your gear in the party panel.','#9cf');SFX.level();flash('#fff',.25);burst(wx(h),wy(h)-8,'#ffd23a',24,90,-30);bigText('BORROWED CLOTHES','#ffd23a',(TUT_GEAR[myJob(h)]||'Arms and armor')+'. They nearly fit.');renderQuestHud()}
const tutOn=()=>!!flags&&flags.tut!=null&&!flags.tut_done;
const tutText=()=>{if(!tutOn()||!TUT[flags.tut])return null;const t=TUT[flags.tut].t;return typeof t==='function'?t():t};
const tutGoal=()=>tutOn()&&TUT[flags.tut]?TUT[flags.tut].goal():null;
const tockTip=(t,life)=>{toast(WISP.toUpperCase(),t,'',life||8);log(WISP+': '+t,'#9cf')};
function tutSet(n){if(!tutOn()||flags.tut>=n)return;flags.tut=n;SFX.perk&&SFX.perk(1);toast('NEXT',tutText(),'gold',4);renderQuestHud()}
function tutStone(){if(inv.stoneMax<1){inv.stoneMax=1;inv.stones=1;hud()}}
function tutUndo(){if(cartOn()&&flags.tut===4)cartUndone()}
// ---- the first time at the crack: what a Knot is, told to the hero and the player at once ----
function tutCrack(w,it){tutDress(1);tutStone();flags.met_dunnet=1;if(Q('mill')<0)qset('mill',0);
  story([['narr','Under the hatch, the cellar floor is split open. The air above the crack does not move at all.'],
   ['tock','That is a Knot. The stopped Hour, pulled tight in one place.'],
   ['tock','Things grow fast and strange in there. So will you: every fight you win, it offers you a boon.'],
   ['tock','Boons fade when you climb out. Beat its Keeper, and one piece stays with you for good.'],
   ['tock','And if you fall, the Hour just lets you go. You wake up here. Nothing lost but time.']],
  ()=>ask(w.name,'Out here nothing will move until you come back. Go down?',[['Go in',()=>{flags.knot_seen=flags.knot_seen||1;windStart(w,it)}],['Not yet',null]]))}
// ---- inside: one line each, the first time it matters ----
const TWIND={enter:()=>tockSay('Pulled tight. Feel it? Find the way down. Whatever is breathing at the bottom keeps this place.'),
 fight:()=>tockTip('You act, then they act. Walk into an enemy to hit it. 1, 2, 3 are your abilities.',11),
 nest:()=>tockTip('That nest breeds a rat every few turns. Break it first.',8),
 land:()=>tockTip('A landing. Go deeper for more boons, or walk out and keep what you have.',9)};
function tutWind(k){if(!WND||!flags||flags['tw_'+k])return;flags['tw_'+k]=1;later(k==="enter"?1.2:.5,TWIND[k])}
// ---- back outside ----
function tutAfterWind(how){if(flags.knot_seen!==1||WND)return;if(dlg||modal||perkQ.length){later(1,()=>tutAfterWind(how));return}if(flags.cellar_done)how='clear';
  if(how!=='clear'){tockSay('The Hour let you go, and you kept what you learned. It has rearranged itself in there. Go again when you are ready.');return}
  flags.knot_seen=2;story([['narr',(cur.id==='millhouse'?'Through the window, the':'The')+' mill wheel creaks. Then, slowly, it turns.'],
   ['tock','You untied it! Feel that? Out here, the hour just moved. A little.'],
   ['tock','There are more. Knots pull tighter every day they are left, and the land around them goes Still. Untie one, and the world gets a piece of its time back.'],
   ['narr','You think of the hooded figure. The light. Whatever stopped the Hour, this is how it starts again: one Knot at a time.']],
  ()=>{SFX.level();questTick();autoSave()})}
// ---- the miller's house: a furnished interior beside the mill, with the cellar hatch inside ----
MAPS.millhouse={id:'millhouse',name:'The Miller\'s House',sub:'Old Dunnet keeps it tidy',bio:'inside',indoor:1,tier:1,key:5,wisps:0,
 rows:["##############","##############","#e.e.s.h.s.kK#","#............#","#...t...t...H#","#............#","#............#","#....dd......#","####....######"],
 legend:{e:pr(BED,'bed'),s:pr(SHELF,'shelf'),h:pr(HEARTH,'hearth',{anim:1,lamp:'f',lh:8,r:4}),t:pr(TABLE,'table'),k:pr(WP.sacks,'sacks'),K:pr(WP.crates,'crate'),
  H:{hole:{to:'cellar',label:'Cellar hatch',look:'hatch'}},d:exitTo('road','mill')},
 spawns:{start:[5,6]},
 onLoad(){tutCatchUp()},
 firstVisit(){later(.9,()=>tockSay('Warm. Tidy. And somebody who is still moving.'))}};
// if the closing scene was missed (a dialog was open, the player walked off), play it at the next chance
function tutCatchUp(){if(flags.knot_seen===1&&flags.cellar_done&&!WND)later(1.6,()=>tutAfterWind('clear'))}
// ---- wiring into the road and the inn ----
(function(){const R=MAPS.road,ol=R.onLoad;R.onLoad=function(){ol&&ol.call(this);if(!flags.tut_done)mons=mons.filter(m=>m.obj);cartStage();tutCatchUp()};R.onTick=cartTick;
  R.legend.H={};R.legend.M={};R.spawns.mill=[37,21];
  R.bld=[{s:MILLBIG,m3:'windmill',x:30,y:19,w:3,dep:3,n:'The Windmill',door:{say:'The mill door is barred from inside. The sails turn anyway: the wind keeps no turns at all.'},ov:b=>{if(C3.active&&b.m3M)return;if(b.hub){ctx.save();ctx.translate(b.hub[0],b.hub[1]);ctx.scale(1.3,1.3);millSailsBig(ctx,0,0,mlA);ctx.restore()}else millSailsBig(ctx,b.px,b.py-109,mlA)}},
   {s:MHOUSE,m3:'mhouse',x:37,y:20,w:7,dep:4,lit:1,n:'The Miller\'s House',door:{to:'millhouse',at:'start'}}];
  const I=MAPS.inn,fv=I&&I.firstVisit;if(I)I.firstVisit=function(){fv&&fv.call(this);later(1.6,()=>tockTip('Marigold can train you here: jobs and loadout. Press K to see yours.',9))}})();
