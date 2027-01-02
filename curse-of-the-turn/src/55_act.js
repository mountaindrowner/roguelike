// ================= the hero's turn =================
function canAct(){return state==='play'&&!modal&&!dlg&&!cutscene&&fadeT<=0&&P&&!P.down}
function act(dx,dy){
  if(!canAct())return false;
  const now=performance.now();if(now-lastAct<70)return false;lastAct=now;audio();if(CSC.fight)return cartTurn(dx,dy);
  if(targeting){if(dx==='q'||dx===0&&dy===0)return false;moveCursor(dx,dy);return false}
  if(dx==='q'){if(inv.pot<1){log('No potions left! Tobin can brew more from capcaps and petals.','#ff8a7a');SFX.bump();return false}snap();inv.pot--;const h=Math.round((12+floor*3)*P.potMult);heal(h);SFX.potion();vfx.heal(P);burst(wx(P),wy(P),'#7aff8a',8,80,-80,2,.9);log(P.name+' drinks a potion.','#9aff9a');P.still=1;spend(100);return true}
  if(!dx&&!dy){snap();ftext(wx(P),wy(P)-20,'wait','#aaa',.6,.4);P.still=1;waited();spend(100);return true}
  const nx=P.x+dx,ny=P.y+dy;turnTo(P,dx,dy);
  const m=monAt(nx,ny),it=itemAt(nx,ny),h=party.find(q=>q!==P&&q.x===nx&&q.y===ny),n=npcAt(nx,ny);
  if(m&&!m.ally){snap();if(wpnRanged(P))wpnFire(m);else bump(m,dx,dy);P.still=1;spend(P.atkc*wpnTime(P)*(P.rage>0?.6:1));return true}
  if(h&&h.down){snap();h.down=false;h.hp=Math.max(1,Math.ceil(h.max*.25));ftext(wx(h),wy(h)-20,'ON YOUR FEET!','#9aff9a',.9);SFX.heal();burst(wx(h),wy(h),'#9aff9a',16,70,-40);if(!combat)h.nt=P.nt;spend(100);return true}
  if((m&&m.ally)||h){const o=m||h,ex0=!combat&&exits.find(e=>e.x===nx&&e.y===ny);snap();const ox=P.x,oy=P.y;P.x=o.x;P.y=o.y;o.x=ox;o.y=oy;P.still=0;spend(P.move);if(ex0&&!(ex0.lock&&ex0.lock()))useExit(ex0);return true}
  if(cartInWay(n))return cartBump(dx,dy);
  if(n){talkTo(n);return false}
  if(it&&it.k==='chest'){if(it.loot&&openChestSealed(it))return false;snap();openChest(it);spend(100);return true}
  const door=doorAt(nx,ny);if(door){useDoor(door);return false}
  if(solid(nx,ny)){const pr=props.find(p=>p.tx===nx&&p.ty===ny&&FL[p.kind]);if(pr&&pr.m3k==='wagonover'&&flags.tut===5&&cartOn()){cartDog();return false}if(pr&&tapUse(pr)){showInfo({t:'prop',o:pr},true,innerWidth/2,innerHeight*.55);return false}
    if(isWater(nx,ny)&&!flags.tut_water){flags.tut_water=1;log('Deep water. Nobody here can swim, but shove a foe in and the splash stuns them.','#9cf')}
    P.lx=dx*.12;P.ly=dy*.12;SFX.bump();return false}
  const ex=exits.find(e=>e.x===nx&&e.y===ny);if(ex&&combat){log('You cannot leave in the middle of a battle!','#ff8a7a');SFX.deny();return false}
  if(ex&&ex.lock){const why=ex.lock();if(why){showLine(why);SFX.deny();return false}}
  const danger=(ter[ny][nx]==='lava'&&H.race!=='Tiefling')||(ter[ny][nx]==='spikes'&&!P.hazard)||(ter[ny][nx]==='pod'&&!P.hazard)||(fireG[ny][nx]>0&&H.race!=='Tiefling');
  if(danger&&!(confirmT&&confirmT[0]===nx&&confirmT[1]===ny&&now-confirmT[2]<2500)){confirmT=[nx,ny,now];SFX.warn();ftext(TX(nx),TY(ny)-10,'DANGER! again to step','#ff7a5a',.8,1.2);log('That tile will hurt. Press the same direction again to step on it anyway.','#ff8a7a');return false}
  confirmT=null;snap();const ox=P.x,oy=P.y;P.x=nx;P.y=ny;P.step^=1;P.mt=T;SFX.step(surfAt(nx,ny),P.step);enterTile(P);if(state!=='play')return true;
  if(!combat&&!P.down)follow(ox,oy);
  slide(dx,dy);pickup();P.still=0;
  if(ex){spend(P.move);useExit(ex);return true}
  spend(P.move);return true}
// exploring, the party walks in a line: each hero steps into the tile the one ahead just left
function follow(ox,oy){let prev=[ox,oy];for(const f of party){if(f===P||f.down)continue;const fp=[f.x,f.y];if(cheb(f.x,f.y,prev[0],prev[1])>6){f.x=prev[0];f.y=prev[1];f.rx=f.x;f.ry=f.y}else if(f.x!==prev[0]||f.y!==prev[1]){turnTo(f,prev[0]-f.x,prev[1]-f.y);f.x=prev[0];f.y=prev[1];f.step^=1;enterTile(f)}prev=fp}}
function bump(m,dx,dy){swing(P,dx,dy,.45);jAttack(P,m,dx,dy);
  const frail=H.id==='ranger'?.7:1;
  if(P.bear>0){strike(m,1,'slash');for(const o of mons.slice())if(o!==m&&!o.dead&&!o.ally&&!o.obj&&cheb(o.x,o.y,P.x,P.y)<=1){strike(o,.7,'slash',{delay:.05,splash:1});later(.05,()=>burst(wx(o),wy(o),'#c8a070',5,60))}return}
  strike(m,frail,WPN[wpnOf(P)].tag||'slash');
  if(P.double&&!m.dead&&chance(P.double)){later(.09,()=>ftext(wx(P),wy(P)-24,'TWIN!','#ffd23a',.8));strike(m,frail,'slash',{delay:.09})}
  if(P.cleave)for(const o of mons.slice())if(o!==m&&!o.dead&&!o.ally&&o.k!=='barrel'&&cheb(o.x,o.y,P.x,P.y)<=1){strike(o,P.cleave,'slash',{delay:.05,splash:1});later(.05,()=>burst(wx(o),wy(o),'#fff',4,50))}}
function pickup(){const it=itemAt(P.x,P.y);if(!it)return;
  if(it.k==='hole'){if(combat){log('No time to climb down: you are in a battle!','#ff8a7a');return}enterHolePrompt(it);return}
  if(['gold','potion','heart','mat','strat','key'].includes(it.k))take(it)}
function take(it){items=items.filter(t=>t!==it);if(it.tid)ms(cur.id).took[it.tid]=1;const X=TX(it.x),Y=TY(it.y);
  if(it.k==='gold')dropGold(it.x,it.y,it.v);
  if(it.k==='potion'){inv.pot++;ftext(X,Y-10,'+1 POTION','#ff8a7a',.9);SFX.heal();burst(X,Y,'#ff6a5a',12,70)}
  if(it.k==='heart'){heal(6+floor*2);SFX.heal();burst(X,Y,'#ff6a8a',14,70,-50)}
  if(it.k==='mat')gainMat(it.m,it.n||1,X,Y);
  if(it.k==='strat'){inv[it.s]=(inv[it.s]||0)+1;const s=STRAT[it.s];ftext(X,Y-12,s.n.toUpperCase(),'#c8a0ff',.9,1.2);SFX.chest();burst(X,Y,'#c8a0ff',16,80);log('Found: '+s.n+'. '+s.d,'#c8a0ff')}
  if(it.k==='key'){flags[it.id]=1;ftext(X,Y-12,it.n.toUpperCase(),'#ffd23a',.9,1.4);SFX.chest();burst(X,Y,'#ffd23a',20,90);log('Found: '+it.n+'.','#ffd23a');questTick()}
  hud()}
function gainMat(k,n,X,Y){inv.mat[k]=(inv.mat[k]||0)+n;if(X!=null)ftext(X,Y-12,'+'+n+' '+MAT[k][0].toUpperCase(),'#e8d0a0',.85,1.1);SFX.coin(2);questTick()}
function magnet(){if(!P||!P.magnet)return;for(const it of items.slice())if(['gold','potion','heart','mat'].includes(it.k)&&manh(it.x,it.y,P.x,P.y)<=P.magnet&&vis[it.y][it.x]){arrows.push({x1:TX(it.x),y1:TY(it.y),x2:wx(P),y2:wy(P),t:0,img:it.k==='gold'?COIN:it.k==='potion'?POT:HEART});take(it)}}
function openChestSealed(it){const bk=(HOLES[it.loot]||{}).boss,bm=bk&&mons.find(m=>m.k===bk&&!m.dead&&m.hp>0);if(bm){SFX.info();ftext(TX(it.x),TY(it.y)-14,'SEALED','#b8b8c8',.9,1.2);log('The chest is held shut by the hour. '+MD[bk].n+' still has a turn to take.','#b8b8c8');return true}return false}
function openChest(it){items=items.filter(t=>t!==it);if(it.cid)ms(cur.id).open[it.cid]=1;const X=TX(it.x),Y=TY(it.y);
  if(it.mimic){const m=spawn('mimic',it.x,it.y,false);m.awake=true;m.nt=clock+40;m.temp=1;SFX.mimic();shake(7);flash('#f00',.3);bigText("IT'S A MIMIC!",'#ff5a3a');burst(X,Y,'#a07446',24,120);startCombat();return}
  stats.chests++;SFX.chest();shake(4);flash('#ffd23a',.25);hitstop(.08);ring(X,Y,'#ffd23a',36,3);burst(X,Y,'#ffd23a',40,190,200,2.2,.9);
  if(it.loot&&!flags['loot_'+it.loot]){flags['loot_'+it.loot]=1;LOOT[it.loot](X,Y);questTick();return}
  dropGold(it.x,it.y,rr(6,12)*floor);
  const r=rnd();if(r<.3){inv.pot++;ftext(X,Y-26,'+1 POTION','#ff8a7a',.9)}else if(r<.55){const s=pick(Object.keys(STRAT));inv[s]++;ftext(X,Y-26,STRAT[s].n.toUpperCase(),'#c8a0ff',.9)}else{const k=pick(Object.keys(MAT));gainMat(k,rr(1,2),X,Y-14)}
  if(!it.small&&chance(.25)){const g=pick([gearPick('w',1),'padded','luckycap']);inv.gear.push(g);later(.3,()=>ftext(X,Y-40,GEAR[g].n.toUpperCase(),'#9cf',.9,1.4))}
  bigText('TREASURE!','#ffd23a')}
// waiting is how you talk to the Sleeping Stones (they only move while you stand still)
function waited(){if(cur.onWait)cur.onWait()}

// ================= doors, exits and clockholes =================
function doorAt(x,y){for(const b of bldgs)if(b.door&&b.x===x&&b.y===y)return b;return null}
function useDoor(b){const d=b.door;if(d.when&&!d.when()){showLine(d.no||'The door is barred.');SFX.deny();return}
  if(d.to){goMap(d.to,d.at);return}if(d.hole){const it=items.find(i=>i.k==='hole'&&i.to===d.hole);if(it)enterHolePrompt(it);return}if(d.talk){const n=NPCS.find(q=>q.id===d.talk);if(n)openDlg(n,null);return}if(d.say)showLine(d.say)}
function useExit(ex){if(tutOn()&&cur.id==='road'){tockSay(cartRiding()?'The cart is still coming. You said you would go where they go.':'Not yet. There are people here.');return}if(ex.to==='@back'&&WND){windExit();return}if(ex.to==='@back'){const r=holeRet||{map:'town',at:'start'};goMap(r.map,r.x!=null?[r.x,r.y]:r.at,'ladder');holeRet=null;return}goMap(ex.to,ex.at)}
let holeRet=null;
function enterHolePrompt(it){if(WINDINGS[it.to]){windPrompt(it);return}const h=HOLES[it.to]||null;if(!h)return;
  if(it.fl&&it.fl>1){goMap(genHole(h,it.fl),'start','stairs');return}
  if(h.lock&&h.lock()){showLine(h.lock());return}
  ask(h.name,(h.desc||'A crack in the hour. Cold air pours out of it, and somewhere below, something is waiting for its turn.')+(flags['loot_'+h.reward]?' (You have already found its treasure. The caves inside change every time.)':''),[['Go in',()=>{holeRet={map:cur.id,x:it.x,y:it.y+1};mstates[h.id+'#1']=null;for(let f=2;f<=h.floors;f++)mstates[h.id+'#'+f]=null;goMap(genHole(h,1),'start','ladder')}],['Not yet',null]])}
// snd: 'stairs' (going deeper) or 'ladder' (in or out of a Knot or cave); the recorded clip, else the old synth chime
function moveSnd(k,d){if(!k||!sfxf(k,k==='ladder'?.75:.7,1,d||0))SFX.stairs()}
function goMap(id,at,snd,sd){if(fadeT>0)return;pxWant(pxNeeds(id));fadeT=1;fadeFn=()=>{loadMap(id,at);if(!MAPS[id].hole)autoSave()};moveSnd(snd,sd)}
