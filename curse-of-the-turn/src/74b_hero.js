// ================= one hero: the player's own, the same person in every job =================
// The player's hero (hid 'hero', no cid) is one human. His MAIN job sets his outfit (the look), which weapon kinds
// and armour weights he can use, the job trait (JOBS[].main) and an innate passive. Companions keep their own
// fixed bodies and kits from HEROES and are not limited. Job ids are the old hero ids: fighter, ranger, rogue, tiefling.
const JOB_LOOK={fighter:'fighter',ranger:'hero_archer',rogue:'hero_thief',tiefling:'hero_mage'};
// wpn: weapon kinds allowed; arm: armour weights allowed; w and a: the job's weapon and armour by tier (0 = the
// miller's son's things). Rewards and shops hand out the tier that fits the hero's main job, so nothing is useless.
const JOB_GEAR={
 fighter:{wpn:['sword'],arm:['heavy','medium','light'],w:['sonsword','rustblade','goodsteel','emberfang'],a:['sonmail','padded','mail']},
 ranger:{wpn:['bow'],arm:['medium','light'],w:['sonbow','shortbow','yewbow','cinderbow'],a:['soncloak','padded','hidecoat']},
 rogue:{wpn:['dagger'],arm:['light'],w:['sonknives','shiv','nightneedle','emberkris'],a:['sonhood','padded','nightleathers']},
 tiefling:{wpn:['staff'],arm:['robe','light'],w:['sonstaff','ashstaff','oakstaff','emberstaff'],a:['sonrobe','padded','wardedrobe']}};
const WPN_KIND={sword:'Sword',bow:'Bow',dagger:'Daggers',staff:'Staff'},ARM_WT={heavy:'Heavy',medium:'Medium',light:'Light',robe:'Robe'};
const HERO_BASE={hp:32,atk:5,def:1,move:100,atkc:100,sight:6};
// a job's drawback, if it has one
const JOB_CON={ranger:'Point blank: arrows at a foe right next to you deal 60%'};
const isMe=h=>!!(h&&h.hero&&!h.cid);
const myJob=h=>(h&&(h.job||h.startJob))||'fighter';
// the hero as the rest of the game sees him: an entry shaped like HEROES, built from his main job
const HDC={};
function hdOf(h){if(!isMe(h))return HD(h.hid);const j=JOBS[myJob(h)]?myJob(h):'fighter';if(HDC[j])return HDC[j];
  const b=HD(j)||HD('fighter'),J=JOBS[j];
  return HDC[j]={id:j,race:'Human',cls:J.n,spr:JOB_LOOK[j],...HERO_BASE,pas:b.pas,ab:J.ab,get pro(){return'As main job: '+J.main[0]},get con(){return btNew()?null:JOB_CON[j]||null}}}
const hsprOf=h=>(HSPR[hdOf(h).spr]||HSPR.fighter)[0];
// gear limits
function gearOk(h,id){const g=GEAR[id];if(!g||!isMe(h)||g.slot==='charm')return true;const G=JOB_GEAR[myJob(h)]||JOB_GEAR.fighter;
  return g.slot==='weapon'?G.wpn.includes(g.kind):G.arm.includes(g.wt)}
const gearKind=id=>{const g=GEAR[id];return g.slot==='weapon'?WPN_KIND[g.kind]||'':g.slot==='armor'?(ARM_WT[g.wt]||'')+' armor':'Charm'};
const gearWho=id=>Object.keys(JOB_GEAR).filter(j=>{const g=GEAR[id],G=JOB_GEAR[j];return g.slot==='weapon'?G.wpn.includes(g.kind):G.arm.includes(g.wt)}).map(j=>JOBS[j].n).join(', ');
// the job's own gear of a tier: 'w' weapon or 'a' armour
const gearPick=(s,t)=>{const h=[...party,...(inv.bench||[])].find(isMe),G=JOB_GEAR[myJob(h)]||JOB_GEAR.fighter,L=G[s];return L[Math.min(t,L.length-1)]};
const aN=w=>(/^[AEIOU]/.test(w)?'an ':'a ')+w;
// after a job change: take off what the new job cannot use, then put on the best thing in the pack that it can
function gearFit(h){if(!isMe(h)||!h.gear)return;for(const sl of['weapon','armor']){const id=h.gear[sl];if(id&&!gearOk(h,id)){unequip(h,sl);log(GEAR[id].n+' goes back in your pack: '+aN(JOBS[myJob(h)].n)+' cannot use '+gearKind(id).toLowerCase()+'.','#c8b090')}
  if(!h.gear[sl]){const v=id=>{const m=GEAR[id].mod||{};return(m.atk||0)+(m.def||0)+(m.crit||0)*10+(m.dodge||0)*10},c=inv.gear.filter(id=>GEAR[id].slot===sl&&gearOk(h,id)).sort((a,b)=>v(b)-v(a))[0];
    if(c){equip(h,c);log('You put on the '+GEAR[c].n+'.','#9cf')}}}}
// old saves: the hero was one of three people; he becomes the one hero, keeping his stats and his first job
function heroMigrate(h){if(isMe(h)&&h.hid!=='hero'){h.startJob=JOBS[h.hid]?h.hid:'fighter';h.hid='hero'}}
