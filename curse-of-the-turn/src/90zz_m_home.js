// ================= C12 The man with the leather case: what the three parts of it share =================
// Orris wakes because somebody waited (90zz_n_case.js, Heartfall). The Heart goes into the ore cage, and the cage goes home
// (90zz_o_lift.js, the Bellows, the old junction, Frostbell, the marked door). The town gets its stone and its collar back, and there
// is supper (90zz_p_supper.js, Tumbledown and the inn). Nobody fights anybody in this chapter.
// flags.orris: he is awake · flags.case: he has taken charge of the survey himself · flags.chairs: the names on the chairs are written down
// flags.govern: the Heart is in the governor · flags.lifted: up the postal shaft · flags.homed: back in Tumbledown · flags.reset: the
// Hour-Stone is in its collar · flags.mark: the girl has made her mark · flags.stew: Nell has given him the colder bowl · flags.c12end
QUESTS.crown.st[7]={t:'The third one. Behind the umbrellas.',auto:()=>flags.case};QUESTS.crown.st[8]={t:'The third one. Behind the umbrellas.'};
QUESTS.home={n:'Supper, Eventually',main:1,st:[
 {t:'The chairs have names. Write down as many as you can read.',auto:()=>flags.chairs},
 {t:'The Bellows. They are putting the Heart to work.',auto:()=>flags.govern},
 {t:'The old junction, under the Wolfgate. The brake needs the beat.',auto:()=>flags.lifted},
 {t:'Follow the mittens to the marked door.',auto:()=>flags.homed},
 {t:'Tess has her hand out.',auto:()=>flags.reset},
 // (missed, it is tomorrow's; people do not stand on a well all night)
 {t:()=>homHour()>=20.25||homHour()<4?'The watch has changed. There is another tomorrow, at seven.':'Stay for the change of watch.',auto:()=>flags.mark},
 {t:()=>homHour()>=23.5||homHour()<18.9?'Nell will be on the well after seven, with two bowls.':'Somebody is sitting on the well, with two bowls.',auto:()=>flags.stew},
 {t:'The inn. Orris wants a bigger table.',auto:()=>flags.c12end},
 {t:'Saltstair, by the freight line. (The next chapter is still being written.)'}]};
const homHour=()=>minuteOf()%1440/60;
const homLive=()=>!!flags&&Q('home')>=0;
{const f=questTick;questTick=function(){if(flags&&flags.case&&qs.home==null&&!questBusy&&cutscene!=='c6'){qs.crown=8;qs.home=0}return f.apply(this,arguments)}}
{const f=renderQuestHud;renderQuestHud=function(){f();const e=$('quest');if(!e||!homLive()||tutText())return;const q=QUESTS.home;e.innerHTML='<b>'+q.n+'</b>'+esc(stepText(q.st[Q('home')]))}}
// where each step points; a part may put a function here to be more exact (a person, a thing)
const HOMG={0:()=>({map:'heartfall',label:'The chairs'}),1:()=>({map:'bellows',label:'The Bellows'}),2:()=>({map:'junction',label:'The old junction'}),3:()=>({map:'sorting',label:'The marked door'}),
 4:()=>({map:'town',npc:'tess',label:'Tess'}),5:()=>({map:'town',label:'The well'}),6:()=>({map:'town',label:'The well'}),7:()=>({map:'inn',label:'The Sleeping Turn'})};
{const f=mainGoal;mainGoal=function(){if(!homLive())return flags&&flags.c11end&&!flags.case?{map:'heartfall',label:'The third chair'}:f();const g=HOMG[Q('home')];return g?g():null}}
Object.assign(PX_NPC,{orris:'orris',jncorris:'orris',spporris:'orris'});
// what he keeps from here on: each part pushes a function that gives [name, line] or nothing
const HOMK=[()=>flags.chairs&&['A list of names','Off the backs of a hundred chairs. As many as could be read.']];
const homKeep=()=>HOMK.map(f=>f()).filter(Boolean);
SPEAK.orris={name:'Orris',img:()=>pxGet('orris')&&PX.orris.port||BLANK1};
// the town's banner keeps up with its clock
Object.defineProperty(MAPS.town,'sub',{enumerable:true,configurable:true,get(){const f=typeof flags==='object'&&flags||{};return f.reset?'A goblin town, four minutes slow':f.hour_taken?'A goblin town, getting by':f.hour_home?'A goblin town, on time':'A goblin town, stuck at the Hour'}});
// four people of the town who have had time to think of something else to say
{const L={wick:['It\'s four minutes slow. So am I. It\'s never been a better clock.','I did both sides of the road. Somebody had to.'],dimble:['—and the turnip said, "That\'s not my hat." There. All WINTER I waited to finish that.','Do you want to hear it again?'],
 snout:['There\'s a rota now. I\'m on it. I\'m OFF it at eight.','She goes round eight times. I counted. I wasn\'t asked to.'],pebble:['Turnip ate a sleeve. A long one. It was somebody\'s from a mountain.','You\'re allowed to be up late if you\'re on the watch. I asked.']};
 for(const id in L){const n=NPCS.find(q=>q.id===id);if(!n)continue;const t=n.talk;let i=0;n.talk=function(){if(!flags.reset||id==='snout'&&(Q('orchard')===1||flags.tag&&!flags.watch)||id==='pebble'&&Q('goat')<2)return t.apply(this,arguments);return{start:'a',a:{t:L[id][i++%2]}}}}}
