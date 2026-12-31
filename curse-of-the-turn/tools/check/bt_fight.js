// one real fight with pictures: node bt_fight.js <name> <foes,comma> [friends] [js]
const[,,NM='a',FO='rat,spider,rat,spitrat,ratpiper',FR='',JOB='fighter',SEQ='']=process.argv;
require('./H.js').run('btf_'+NM,async h=>{await h.ev(()=>{BTL.on=true});await h.start("",'road');
 await h.ev(([FO,FR,JOB])=>{btParty(JOB,FR==='friends');btDown();flags.wind_cellar={runs:1,clears:1,hist:[]};WND={id:'cellar',layout:0,fl:1,boons:[],fights:0,cleared:0,wl:3,wxp:0,wnext:14,wg:{max:0,atk:0}};loadMap(FO.includes('king')?windKeeper(WINDINGS.cellar):windFloor(WINDINGS.cellar,1),'start');const foes=FO.includes('king')?mons.slice():FO.split(',').map(k=>spawn(k,9,9,false));
  window.DONE=null;inv.pot=2;inv.flask=1;dlg&&closeDlg();btStage({arena:FO.includes('king')?'court':'cellar',foes,first:'hero',done:o=>{window.DONE=o.r}});btFight().catch(e=>{window.__err=e})},[FO,FR,JOB]);
 const st=()=>h.ev(()=>BTL.st&&({ph:BTL.st.phase,who:BTL.st.who&&BTL.st.who.name,mode:btU.mode,foes:btFoes().map(m=>m.k+m.hp+(m.next?':'+m.next.k:'')+(m.wind?'!'+m.wind.hold:'')).join(' '),face:BTL.st.face,pips:BTL.st.pips,hp:party.map(p=>p.hp).join()}));
 let n=0;const shot=async t=>h.shot((n++)+'_'+t);await h.sleep(700);await shot('in');
 for(const s of SEQ.split(' ').filter(Boolean)){if(s==='w'){for(let i=0;i<120;i++){if(await h.ev(()=>window.DONE||btU.mode==='menu'&&btU.ask||state!=='play'))break;await h.sleep(80)}h.log(JSON.stringify(await st()))}else if(s[0]==='.')await h.sleep(+s.slice(1));else if(s[0]==='#')await shot(s.slice(1));else if(s[0]==='=')h.log(JSON.stringify(await h.ev(x=>{try{return eval(x)}catch(e){return String(e)}},s.slice(1))));else await h.key(s==='_'?' ':s,1,120)}
 h.log('end',JSON.stringify(await st()),await h.ev(()=>window.DONE))},{max:78000});
