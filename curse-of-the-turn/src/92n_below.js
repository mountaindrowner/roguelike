// ================= the new battles: going down, with nothing of the dice left in it =================
// The Knot under the mill and the Rot under the Capwood are places. The same floors each time (tools/cellar.py, tools/rot.py), the same creatures, back after a night's sleep.
{const f=windStart;windStart=function(w,it){if(!BTL.on)return f(w,it);holeRet={map:cur.id,x:it.x,y:it.y+1};const st=flags['wind_'+w.id]=flags['wind_'+w.id]||{runs:0,clears:0,hist:[]};st.runs++;WND=btKnot(w.id);btKeep();thCross(()=>goMap(windFloor(w,1),'start','ladder',.2),{t:w.name})}}
{const f=windPrompt;windPrompt=function(it){const w=WINDINGS[it.to],st=flags['wind_'+w.id];if(!BTL.on||it.fl>1||!st||!st.runs)return f(it);ask(w.name,st.clears?'Quieter now. Not empty.':'Three floors, and something large at the bottom.',[['Go in',()=>windStart(w,it)],['Not yet',null]])}}
// ---------- the Rot ----------
Object.assign(BTWHERE,{'rot#1':'rot','rot#2':'rot'});
{const f=genHole;genHole=function(h,fl){if(!BTL.on||h.id!=='rot')return f(h,fl);const id='rot#'+fl,L=BTROT[fl-1],tiles=L.rows.map(r=>r.split('')),last=fl===BTROT.length;
 const legend={'<':{exit:{to:'@back',label:fl===1?'Climb back out':'Up to the mouth'}},'>':{hole:{to:'rot',fl:fl+1,label:'Further down'}},
  T:pr(ROTCAP,'rotcap',{lamp:'p',lh:10,r:6}),q:pr(ROSECAP_BIG,'shroomP',{lamp:'p',lh:22,r:7}),P:pr(ROTCAP,'btpod',{m3k:'btpod',m3o:{v:0},big:1}),m:fl_(miniShrooms,'minishroom'),b:fl_(WP.bones,'wbones')};
 let gi=0;const put=(x,y,d)=>{const ch=String.fromCharCode(0x2500+gi++);legend[ch]=d;tiles[y][x]=ch};put(...L.chest,{chest:last?{loot:'rot',id:'rot'}:{small:1}});tiles[L.start[1]][L.start[0]]='<';if(!last)tiles[L.stairs[1]][L.stairs[0]]='>';
 L.packs.forEach((p,i)=>{for(const[k,x,y,e]of p)put(x,y,{mon:k,pack:'r'+i,elite:e})});if(L.boss)put(...L.boss,{mon:'rotmother',unique:1});
 MAPS[id]={id,name:L.n,sub:last?'':'Under the Capwood',bio:'shroom',tier:3,dark:1,key:38,rows:tiles.map(r=>r.join('')),legend,spawns:{start:L.start.slice()},wisps:2,hole:h,fl,decor:[],music:h.music};return id}}
{const f=enterHolePrompt;enterHolePrompt=function(it){const h=HOLES[it.to];if(!BTL.on||WINDINGS[it.to]||!h||h.id!=='rot'||it.fl>1)return f(it);
 ask(h.name,flags.rot_done?'It has gone quiet. Things still live in it.':'Grey breath comes up out of the ground. Something down there is large, and growing.',[['Go in',()=>{holeRet={map:cur.id,x:it.x,y:it.y+1};goMap(genHole(h,1),'start','ladder')}],['Not yet',null]])}}
// from the lower floor the way back is the upper one
{const f=useExit;useExit=function(ex){if(BTL.on&&cur.id==='rot#2'&&ex.to==='@back'){goMap(genHole(HOLES.rot,1),BTROT[0].stairs.map((v,i)=>v+(i?1:0)),'stairs');return}return f(ex)}}
// ---------- what is said, where it used to speak of the old rules ----------
{const f=bossIntro;bossIntro=function(m){if(BTL.on&&m.k==='rotmother'){SFX.roar();shake(6);bigText('THE ROT MOTHER','#b8b8a4','She hates fire');return}return f(m)}}
{const f=tutCrack;tutCrack=function(w,it){if(!BTL.on)return f(w,it);tutDress(1);tutStone();flags.met_dunnet=1;if(Q('mill')<0)qset('mill',0);
 story([['narr','Under the hatch, the cellar floor is split open. The air above the crack does not move at all.'],['tock','That is a Knot. The stopped Hour, pulled tight in one place.'],['tock','Something at the bottom is holding it shut. Nothing heals in there, so go in rested.'],['tock','And if you fall, the Hour just lets you go. Nothing lost but time.']],
  ()=>ask(w.name,'Go down?',[['Go in',()=>{flags.knot_seen=flags.knot_seen||1;windStart(w,it)}],['Not yet',null]]))}}
Object.assign(TWIND,{land:()=>{},fight:()=>{BTL.on||tockTip('You act, then they act. Walk into an enemy to hit it. 1, 2, 3 are your abilities.',11)}});
{const f=tutAfterWind;tutAfterWind=function(how){if(BTL.on&&how!=='clear'&&!flags.cellar_done){if(flags.knot_seen===1&&!WND)tockSay('It will still be there. Sleep first, if you are hurt.');return}return f(how)}}
// the pods are pointed out once, in the fight itself
{const f=btStage;btStage=function(o){const S=f.apply(this,arguments);if(o.foes.some(m=>m.k==='rotmother'))later(3.2,()=>BTL.st===S&&btNote('The pods','Burst one and it goes off in her face. Leave it, and it opens.',8));
 for(const h of party)if(h.ps&&h.ps.movement==='farsight')h.nt=Math.max(clock,h.nt-40);return S}}
// two things he can learn that only meant anything a tile at a time
if(BTL.on){PASV.surefoot.d='Blows that knock him back on the clock knock him less than half as far';PASV.farsight.d='Sees it coming: his first turn in a fight comes sooner';PASV.lightfoot.d='A lighter step: a little quicker on the clock';PASV.shadowfoot.d='A lighter step, and +5% dodge'}
// down in the Rot the caps give more light than a lantern does
{const f=fov;fov=function(){if(!BTL.on||!cur||!/^rot#/.test(cur.id))return f.apply(this,arguments);const L=alive();for(const h of L)h.sight+=2;f.apply(this,arguments);for(const h of L)h.sight-=2}}
