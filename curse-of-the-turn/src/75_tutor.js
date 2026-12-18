// ================= the opening on rails: wake, learn the world, then the first Winding =================
// Rules of thumb: controls are taught by the objective line and a toast; lore is one short spoken line at a time.
// No fight happens until the player is inside the Mill Cellar. The road north stays shut until it is unwound.
// flags.tut = step, flags.tut_done = the rails are off. Saves from before this existed load with the rails off.
const TUT_CART=[15,24];
const TUT=[
 {t:'Walk up the road. Arrow keys, WASD, or click the ground.',goal:()=>({map:'road',x:14,y:26,label:'This way'})},
 {t:'Let a moment pass: press Space.',goal:()=>null},
 {t:'Something glints in the broken cart. Go and look.',goal:()=>({map:'road',x:TUT_CART[0],y:TUT_CART[1],label:'Broken cart'})},
 {t:'Take a step, then take it back: press U.',goal:()=>null},
 {t:'Someone is shouting, east of the road. Find him.',goal:()=>({map:'road',npc:'dunnet',label:'Shouting'})},
 {t:'Go down into the crack under the mill.',goal:()=>({map:'road',hole:'cellar',label:'The crack'})},
 {t:'Unwind the Mill Cellar: reach the bottom and beat its Keeper.',goal:()=>({map:'road',hole:'cellar',label:'The crack'})}];
const tutOn=()=>!!flags&&flags.tut!=null&&!flags.tut_done;
const tutText=()=>tutOn()&&TUT[flags.tut]?TUT[flags.tut].t:null;
const tutGoal=()=>tutOn()&&TUT[flags.tut]?TUT[flags.tut].goal():null;
const tockTip=(t,life)=>{toast('TOCK',t,'',life||8);log('Tock: '+t,'#9cf')};
function tutSet(n){if(!tutOn()||flags.tut>=n)return;flags.tut=n;SFX.perk&&SFX.perk(1);toast('NEXT',TUT[n].t,'gold',4);renderQuestHud()}
function tutStone(){if(inv.stoneMax<1){inv.stoneMax=1;inv.stones=1;hud()}}
// runs once per turn on the road
function tutTick(){if(!tutOn()||dlg||combat||cur.id!=='road')return;const L=leader(),s=flags.tut;
  if(s===0&&cheb(L.x,L.y,12,30)>=4){tutSet(1);tockSay('See? You step, the world steps. You stop, it stops. That is the curse.')}
  else if(s===1&&L.still){tutSet(2);tockTip('The sun only moves when you do. Waiting lets them come to you.')}
  else if(s===2&&cheb(L.x,L.y,TUT_CART[0],TUT_CART[1])<=1){tutStone();
    story([['narr','In the wreck, something hums. A shard of Turn-Stone.'],['tock','That bends the hour backwards. Just a little. Take a step, then press U.']],()=>{bigText('TURN-STONE','#9cf','U takes back your last action. One charge. It refills when you sleep.');SFX.level();tutSet(3)})}
  if(flags.met_dunnet&&flags.tut<5&&flags.tut>=4)tutSet(5)}
function tutUndo(){if(tutOn()&&flags.tut===3){inv.stones=inv.stoneMax;hud();tutSet(4);later(.6,()=>tockSay('Hear that? Somebody is shouting. East, by the mill.'))}}
// ---- the first time at the crack: what a Winding is, told to the hero and the player at once ----
function tutCrack(w,it){tutStone();flags.met_dunnet=1;if(Q('mill')<0)qset('mill',0);
  story([['narr','A crack in the ground under the mill. The air above it does not move at all.'],
   ['tock','That is a Winding. The stopped Hour, wound tight in one place.'],
   ['tock','Things grow fast and strange in there. So will you: every fight you win, it offers you a boon.'],
   ['tock','Boons fade when you climb out. Beat its Keeper, and one piece stays with you for good.'],
   ['tock','And if you fall, the Hour just lets you go. You wake up here. Nothing lost but time.']],
  ()=>ask(w.name,'Out here nothing will move until you come back. Go down?',[['Go in',()=>{if(tutOn())flags.tut=6;windStart(w,it)}],['Not yet',null]]))}
// ---- inside: one line each, the first time it matters ----
const TWIND={enter:()=>tockSay('Wound tight. Feel it? Find the way down. Whatever is breathing at the bottom keeps this place.'),
 fight:()=>tockTip('You act, then they act. Walk into an enemy to hit it. 1, 2, 3 are your abilities.',11),
 nest:()=>tockTip('That nest breeds a rat every few turns. Break it first.',8),
 land:()=>tockTip('A landing. Go deeper for more boons, or walk out and keep what you have.',9)};
function tutWind(k){if(!WND||!flags||flags['tw_'+k])return;flags['tw_'+k]=1;later(k==="enter"?1.2:.5,TWIND[k])}
// ---- back outside ----
function tutAfterWind(how){if(!tutOn()||dlg)return;
  if(how!=='clear'){flags.tut=6;tockSay('The Hour let you go, and you kept what you learned. It has rearranged itself in there. Go again when you are ready.');return}
  story([['narr','Above you the mill wheel creaks. Then, slowly, it turns.'],
   ['tock','You unwound it! Feel that? Out here, the hour just moved. A little.'],
   ['tock','There are more. Windings wind tighter every day they are left, and the land around them goes Still. Unwind one, and the world gets a piece of its time back.'],
   ['narr','You think of the hooded figure. The light. Whatever stopped the Hour, this is how it starts again: one Winding at a time.']],
  ()=>{flags.tut_done=1;bigText('THE STOPPED HOUR','#ffd23a','Tumbledown is north. Follow the petals.','CHAPTER ONE');SFX.level();questTick();autoSave()})}
// ---- wiring into the road and the inn ----
(function(){const R=MAPS.road,ol=R.onLoad;R.onLoad=function(){ol&&ol.call(this);if(!flags.tut_done)mons=mons.filter(m=>m.obj)};R.onTick=tutTick;
  const I=MAPS.inn,fv=I&&I.firstVisit;if(I)I.firstVisit=function(){fv&&fv.call(this);later(1.6,()=>tockTip('Marigold can train you here: jobs and loadout. Press K to see yours.',9))}})();
