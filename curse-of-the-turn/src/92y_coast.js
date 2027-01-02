// ================= gear from the snow and the coast =================
// The first gear that changes how a fight goes, and not only how hard. Each piece says one thing, and every job can wear something of each kind.
//   brk   what gathers comes undone one hit sooner          face  the clock starts this many hours on
//   held  the first shove of a fight does not move him      hook  the things in a place take him half the time
//   ring  the ring closes slower, and its mark is wider     warm  cold, wet and webs set him back half as long
Object.assign(GEAR,{
 gaffblade:{n:'Gaff Blade',slot:'weapon',kind:'sword',ic:'⚔',fx:{brk:1},mod:{atk:3},price:130,d:'+3 attack. What gathers comes undone one hit sooner.'},
 seabow:{n:'Driftwood Bow',slot:'weapon',kind:'bow',ic:'🏹',fx:{brk:1},mod:{atk:3},price:130,d:'+3 attack. What gathers comes undone one hit sooner.'},
 oysterknives:{n:'Oyster Knives',slot:'weapon',kind:'dagger',ic:'🔪',fx:{brk:1},mod:{atk:3},price:130,d:'+3 attack. What gathers comes undone one hit sooner.'},
 ferrypole:{n:'Ferry Pole',slot:'weapon',kind:'staff',ic:'🔮',fx:{brk:1},mod:{atk:3},price:130,d:'+3 attack. What gathers comes undone one hit sooner.'},
 corkmail:{n:'Cork Mail',slot:'armor',wt:'heavy',ic:'🛡',fx:{held:1},mod:{def:3},price:120,d:'+3 defense. The first shove of a fight does not move him.'},
 oilskin:{n:'Oilskin',slot:'armor',wt:'light',ic:'🧥',fx:{held:1},mod:{def:2,dodge:.03},price:120,d:'+2 defense, +3% dodge. The first shove of a fight does not move him.'},
 pilotwatch:{n:'Pilot\'s Watch',slot:'charm',ic:'🔔',fx:{face:2},mod:{},price:90,d:'The clock starts each fight at two.'},
 boathook:{n:'Boathook',slot:'charm',ic:'🧤',fx:{hook:1},mod:{},price:90,d:'Using what is around him takes half the time.'},
 ropeend:{n:'End of the Ninth Rope',slot:'charm',ic:'🔔',fx:{ring:1},mod:{},price:0,d:'The ring closes slower, and its mark is wider.'},
 stalkplume:{n:'Stalker Plume',slot:'charm',ic:'🌿',fx:{warm:1},mod:{max:4},price:0,d:'+4 max HP. Cold, wet and webs set him back half as long.'}});
const coWear=(h,k)=>h&&h.gear?Object.values(h.gear).reduce((s,id)=>s+(GEAR[id]&&GEAR[id].fx&&GEAR[id].fx[k]||0),0):0,coAny=k=>party.reduce((s,h)=>Math.max(s,h.down?0:coWear(h,k)),0);
const CORING=[BTX.ring,BTX.good];
{const f=btStage;btStage=function(){const r=coAny('ring');const S=f.apply(this,arguments);S.coRing=r;if(r){BTX.ring=CORING[0]*1.25;BTX.good=CORING[1]*1.3}S.face=Math.min(12,S.face+coAny('face'));return S}}
{const f=btClose;btClose=function(){if(BTL.st&&BTL.st.coRing){BTX.ring=CORING[0];BTX.good=CORING[1]}return f.apply(this,arguments)}}
{const f=btPushed;btPushed=function(h,n,t){const S=BTL.st;if(S&&h.bt&&!h.down&&h.bt.r===0&&coWear(h,'held')&&!h.bt.coHeld){h.bt.coHeld=1;SFX.block&&SFX.block();vfDust(...vfE(h),4,30);btMark(h,'HOLDS','#ffe08a');return}return f.apply(this,arguments)}}
{const f=btLate;btLate=function(h,n,t,c){return f(h,coWear(h,'warm')?n*.5:n,t,c)}}
{const f=btCost;btCost=function(h,c){const n=f(h,c);return c.k==='spot'&&coWear(h,'hook')?n*.5:n}}
// something won, and not bought
function coGift(id){if(!btNew()||ownsGear(id))return;inv.gear.push(id);later(1,()=>{if(state==='play'){SFX.level&&SFX.level();bigText(GEAR[id].n.toUpperCase(),'#ffe08a',GEAR[id].d)}})}
// ---------- the Chandlery, Ferrymoor ----------
VEND.chandler={back:'Dry this time?',ok:'That\'ll float.',no:'That\'s short weight.',bye:'Mind the edge. It moves.'};
Object.assign(PX_NPC,{chandler:'bucketman'});
fmN('chandler','The chandler',46,5,{when:()=>btNew(),talk(){const j=myJob(party[0]),W={fighter:'gaffblade',ranger:'seabow',rogue:'oysterknives',tiefling:'ferrypole'}[j]||'gaffblade',A=j==='fighter'?['corkmail']:['oilskin'];
 return{start:'a',a:{t:vendBack('chandler')?VEND.chandler.back:'Rope by weight. Oil by smell. The rest, ask.',o:[['What have you got?','shop'],['Goodbye',()=>vendBye('chandler')]]},
  shop:shopNode('a',[[W,130],...A.map(a=>[a,120]),['pilotwatch',90],['boathook',90],['pot',16]],'All of it has been in the sea once.','chandler')}}});
