// ================= talents (each hero levels on their own) =================
let perkCur=null;
function queuePerk(t,s,minR,hero){perkQ.push({t,s,minR,hero:hero||P});if(!modal)later(.6,nextPerk)}
let perkHero=null;
function nextPerk(){if(modal||dlg||!perkQ.length||state!=='play'){if(perkQ.length&&state==='play')later(.8,nextPerk);return}const q=perkQ.shift();perkCur=q;if(q.cards)q.hero=leader();if(!party.includes(q.hero)&&!inv.bench.includes(q.hero)){nextPerk();return}
  modal=true;perkHero=q.hero;$('big').innerHTML='';targeting=null;travel=null;hideInfo();withP(perkHero,()=>{choices=q.cards||rollPerks(q.minR)});$('perkT').textContent=q.t;$('perkS').textContent=q.s;drawCards();$('perks').classList.add('on')}
function rollPerks(minR){const out=[],luck=(P.lv>6?.04:0),n=3;
  for(let i=0;i<n;i++){let r=chance(.1+luck+minR*.1)?2:chance(.33)?1:0;r=Math.max(r,minR);
    for(;r>=0;r--){const pool=PERKS.filter(p=>p.r===r&&!out.includes(p)&&!(p.max&&(P.perks[p.id]||0)>=p.max));if(pool.length){out.push(pick(pool));break}}}
  return out}
function drawCards(){const h=perkHero;$('cards').innerHTML=choices.map((p,i)=>'<button class="card r'+p.r+'" data-i="'+i+'"><span class="key">'+(i+1)+'</span>'+(h.perks[p.id]?'<span class="st">owned x'+h.perks[p.id]+'</span>':'')+'<div class="ic">'+p.i+'</div><div class="nm">'+p.n+'</div><div class="rar">'+RAR[p.r][0]+'</div><div class="ds">'+p.d+'</div></button>').join('');
  $('cards').querySelectorAll('.card').forEach(b=>b.onclick=()=>pickPerk(+b.dataset.i));requestAnimationFrame(()=>navFresh());$('reroll').style.display='none';SFX.perk(Math.max(...choices.map(c=>c.r)))}
function pickPerk(i){const p=choices[i];if(!modal||!p||!perkHero)return;const h=perkHero,q=perkCur;withP(h,()=>{if(q&&q.pick)q.pick(p);else{p.f();P.perks[p.id]=(P.perks[p.id]||0)+1}});modal=false;perkHero=null;$('perks').classList.remove('on');undoSnap=null;perkCur=null;
  SFX.perk(p.r);const c=RAR[p.r][1];burst(wx(h),wy(h),c,34+p.r*20,160,50,2.2,.9);ring(wx(h),wy(h),c,36,3);ftext(wx(h),wy(h)-34,p.n.toUpperCase(),c,1.1,1.2);
  log((q&&q.pick?'The party gains ':h.name+' learns ')+p.n+' ('+p.d+')',c);hud();if(perkQ.length)later(.25,nextPerk)}
function reroll(){}

// ================= HUD: the party on the left, the hour in the middle, your pockets on the right =================
let lastG=-1,partySig='';
function hud(){if(!P||!inv||state==='title')return;
  const sig=JSON.stringify(party.map(h=>[h.name,h.hp,h.max,h.down,h===P,h.lv,h.xp,h.burn,h.poison,h.rage,h.bear,h.temp,h.blind,h.buffAtk,h.buffDef,rallyNow(h)]))+combat+(WND&&!WND.over?'W'+WND.wl+':'+WND.wxp:'');
  if(sig!==partySig){partySig=sig;$('party').innerHTML=party.map((h,i)=>{const hd=hdOf(h),hp=Math.max(0,h.hp),st=[];if(h.burn>0)st.push('🔥');if(h.poison>0)st.push('☠');if(h.rage>0)st.push('💢');if(h.bear>0)st.push('🐻');if(h.blind>0)st.push('🌫');if(h.buffAtk)st.push('⚔'+(h.buffAtk>0?'+':'')+h.buffAtk);if(h.buffDef)st.push('🛡'+(h.buffDef>0?'+':'')+h.buffDef);
    return'<div class="pm'+(h===P&&combat?' turn':'')+(h.down?' down':'')+(!h.down&&hp<h.max*.3?' low':'')+'" data-i="'+i+'"><canvas width="34" height="34"></canvas><div class="pmi"><b>'+esc(h.name)+'</b><small>'+(WND&&!WND.over?'<span class="wlv">Knot Lv'+WND.wl+'</span>':hd.cls+' · Lv'+h.lv)+' '+st.join('')+'</small><div class="bar"><i style="width:'+(100*hp/h.max)+'%"></i>'+(rallyNow(h)?'<b class="rly" style="left:'+(100*hp/h.max)+'%;width:'+(100*rallyNow(h)/h.max)+'%"></b>':'')+'<span>'+(h.down?'DOWN':hp+'/'+h.max)+'</span></div><div class="xpb'+(WND&&!WND.over?' wxp':'')+'"><i style="width:'+(WND&&!WND.over?100*WND.wxp/WND.wnext:100*h.xp/h.next)+'%"></i></div></div></div>'}).join('');
    $('party').querySelectorAll('.pm').forEach(el=>{const h=party[+el.dataset.i];drawPortrait(el.querySelector('canvas'),hsprOf(h));el.onclick=e=>{e.stopPropagation();openPanel('party',+el.dataset.i)}})}
  $('loc').textContent=cur?cur.name:'';$('clk').innerHTML='<span>Day '+dayNum()+'</span>'+dialSvg()+'<span>'+hhmm()+'</span>';
  $('pot').textContent=inv.pot;$('stn').textContent=inv.stones+'/'+inv.stoneMax;$('stnW').style.display=inv.stoneMax?'':'none';
  renderOrder();renderAbil();renderQuestHud()}
// the next eight turns, in order (battle only)
function renderOrder(){const e=$('order');document.body.classList.toggle('fighting',!!combat);if(!combat){e.style.display='none';return}e.style.display='flex';if(CSC.fight){cartOrder(e);return}
  const sim=[...alive().map(h=>({e:h,nt:h.nt,iv:h.move||100})),...mons.filter(m=>!m.dead&&m.awake&&!m.obj).map(m=>({e:m,nt:m.nt,iv:ivl(m)}))];const out=[];
  for(let i=0;i<9&&sim.length;i++){sim.sort((a,b)=>a.nt-b.nt||(b.e.hero?1:0)-(a.e.hero?1:0));const s=sim[0];out.push(s.e);s.nt+=s.iv}
  const sig=out.map(x=>(x.hero?x.name:x.k+x.x+','+x.y)).join('|')+(P&&P.name);if(e.dataset.sig===sig)return;e.dataset.sig=sig;
  e.innerHTML='<small>NEXT</small>'+out.map((x,i)=>'<canvas width="26" height="26" class="'+(x.hero?'h':'m')+(i===0?' now':'')+'" title="'+esc(x.hero?x.name:x.n)+'"></canvas>').join('');
  e.querySelectorAll('canvas').forEach((c,i)=>{const x=out[i];drawPortrait(c,x.hero?hsprOf(x):monImg(x),x.hero?null:x.boss?'#f40':'#a22')})}
const tgtTxt=ab=>ab.tgt==='self'?'Self':ab.tgt==='dir'?'Direction':'Range '+(ab.min?ab.min+'-':'')+ab.rng+(ab.los?' · sight':'');
function abRow(slot,key,ab,cd,lk,count){const sel=targeting&&targeting.i===slot,dis=cd>0||lk||count===0,fr_=cd>0&&ab.cd?Math.min(1,cd/ab.cd):0;return'<button class="ab'+(sel?' sel':'')+(dis?' cd':'')+'" data-s="'+slot+'"'+(fr_?' style="--cd:'+fr_.toFixed(3)+'"':'')+'>'+(count!=null?'<span class="ct">'+count+'</span>':'')+'<span class="k">'+key+'</span><span class="i">'+ab.ic+'</span><span class="nm">'+ab.n+(count!=null?' x'+count:'')+'<small>'+tgtTxt(ab)+' · ⏱'+Math.round((ab.t||0)*(ab.t?P.abTime:1))+(ab.cd?' · CD '+ab.cd:'')+'</small></span>'+(cd>0?'<span class="cdn">'+Math.ceil(cd)+'</span>':lk?'<span class="cdn">🐻</span>':'')+'</button>'}
let abSig='';
function renderAbil(){if(!P||state==='title'||!inv)return;const sig=JSON.stringify([P.name,P.abs.map(a=>Math.ceil(a.cd)),inv.pot,inv.flask,inv.blink,inv.thunder,inv.stones,!!undoSnap,targeting&&targeting.i,P.bear>0,P.abTime,combat,wpnOf(P)]);if(sig===abSig)return;abSig=sig;
  let h='<div class="hd"><canvas id="abPort" width="40" height="40"></canvas><div><b>'+esc(P.name)+'</b><small>'+H.race+' '+H.cls+(combat?' · YOUR TURN':'')+'</small></div></div>';
  if(wpnRanged(P)){const W=WPN[wpnOf(P)];h+='<button class="ab" data-s="f"><span class="k">F</span><span class="i">'+W.ic+'</span><span class="nm">'+W.verb+'<small>Range '+W.rng+' · nearest foe · ⏱'+Math.round(P.atkc*W.time)+'</small></span></button>'}
  P.abs.forEach((a,i)=>h+=abRow(i,i+1,AB[a.id],a.cd,locked(i)));
  h+='<div class="sep"></div><button class="ab mini'+(inv.pot<1?' cd':'')+'" data-s="q"><span class="ct">'+inv.pot+'</span><span class="k">Q</span><span class="i">⚱</span><span class="nm">Potion x'+inv.pot+'<small>heals '+Math.round((12+floor*3)*P.potMult)+' · ⏱100</small></span></button>';
  for(const k of ['flask','blink','thunder'])if(inv[k]>0)h+=abRow('c:'+k,STRAT[k].key,{n:STRAT[k].n,ic:STRAT[k].i,t:100,tgt:STRAT[k].rng?'tile':'self',rng:STRAT[k].rng},0,0,inv[k]);
  if(inv.stoneMax)h+='<button class="ab mini'+(inv.stones<1||!undoSnap?' cd':'')+'" data-s="u"><span class="ct">'+inv.stones+'</span><span class="k">U</span><span class="i">⌛</span><span class="nm">Turn-Stone ('+inv.stones+')<small>take back your last action</small></span></button>';
  h+='<button class="ab mini" data-s="z"><span class="k">␣</span><span class="i">⏳</span><span class="nm">Wait<small>⏱100 · the Sleeping Stones move</small></span></button>';
  $('abil').innerHTML=h;drawPortrait($('abPort'),hsprOf(P));
  $('abil').querySelectorAll('.ab').forEach(b=>{const s=b.dataset.s;b.onclick=e=>{e.stopPropagation();tip(null);if(b._lp){b._lp=0;return}audio();if(s==='q')act('q',0);else if(s==='u')undo();else if(s==='z'){lastAct=0;act(0,0)}else if(s==='f'){lastAct=0;wpnAuto()}else useSlot(/^\d$/.test(s)?+s:s)};
    const show=()=>{const ab=s==='q'||s==='u'||s==='z'||s==='f'?null:slotAb(/^\d$/.test(s)?+s:s);if(!ab){const tt={q:['⚱ Potion','Heals '+Math.round((12+floor*3)*P.potMult)+' HP · Time 100 · you have '+inv.pot],u:['⌛ Turn-Stone','Take back your last action. '+inv.stones+' charge'+(inv.stones===1?'':'s')+' left; they refill when you rest.'],z:['⏳ Wait','Let 100 time pass. Enemies and the Sleeping Stones take their turns.'],f:wpnRanged(P)?[WPN[wpnOf(P)].ic+' '+WPN[wpnOf(P)].verb,'Your basic attack: fires at the nearest foe in reach, or the last one you hit. You can also tap a foe, or walk into one.']:null}[s];if(tt)tip(b,'<b>'+tt[0]+'</b><div>'+tt[1]+'</div>');return}tip(b,'<b>'+ab.ic+' '+ab.n+'</b><div class="dim">'+tgtTxt(ab)+' · Time '+Math.round((ab.t||0)*(ab.t?P.abTime:1))+(ab.cd!=null?' · Cooldown '+ab.cd:'')+(ab.tag?' · '+TAGS[ab.tag]:'')+'</div><div>'+ab.d+'</div>')};
    b.onpointerenter=e=>{if(e.pointerType==='mouse')show()};b.onpointerleave=e=>{if(e.pointerType==='mouse')tip(null)};
    b.onpointerdown=e=>{if(e.pointerType==='mouse')return;b._lp=0;clearTimeout(tipT);tipT=setTimeout(()=>{if(!b.isConnected)return;b._lp=1;show();tipT=setTimeout(()=>tip(null),4000)},450)};
    b.onpointerup=b.onpointercancel=e=>{if(e.pointerType==='mouse')return;clearTimeout(tipT);if(b._lp)setTimeout(()=>tip(null),900)};
    b.oncontextmenu=e=>e.preventDefault()})}
let tipT=0;
// any touch anywhere (outside the card) puts the card away, so it can never stay stuck over the board
addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!$('tip').contains(e.target))tip(null)},true);
function tip(el,html){const t=$('tip');if(!el){t.style.display='none';return}t.innerHTML=html;t.style.display='block';const r=el.getBoundingClientRect();t.style.top=Math.max(8,Math.min(innerHeight-t.offsetHeight-8,r.top))+'px';t.style.left=Math.max(8,r.left-t.offsetWidth-10)+'px'}
function tPrompt(){const e=$('tprompt');if(!targeting){e.style.display='none';return}const ab=targeting.ab;e.style.display='block';
  e.innerHTML='<b>'+ab.ic+' '+ab.n+'</b> · '+(ab.tgt==='dir'?'pick a direction (arrow keys, or click a side)':'pick a target (arrows/mouse, Enter or click)')+' · <span class="dim">Esc to cancel</span>'}
function popRes(){}

// ================= looking at things =================
function thingAt(x,y){if(!inb(x,y))return null;
  const h=heroAt(x,y);if(h)return{t:'hero',h};const m=monAt(x,y);if(m&&vis[y][x])return{t:'mon',m};const n=npcAt(x,y);if(n&&seen[y][x])return{t:'npc',n};
  const it=itemAt(x,y);if(it&&seen[y][x])return{t:'item',it};
  const fp=fprops.find(f=>f.tx===x&&f.ty===y);if(fp&&seen[y][x]&&FL[fp.kind])return{t:'prop',o:fp};
  const pr=props.find(p=>p.tx===x&&p.ty===y&&FL[p.kind]);if(pr&&seen[y][x])return{t:'prop',o:pr};
  const b=bldgs.find(b=>x>=b.x0&&x<b.x0+b.wt&&y>=b.y0&&y<=b.y);if(b&&seen[y][x])return{t:'bld',b};
  const ex=exits.find(e=>e.x===x&&e.y===y);if(ex&&seen[y][x])return{t:'exit',ex};
  if(seen[y][x]&&!map[y][x]){if(thorn[y][x]>0)return{t:'ter',k:'thorn'};if(fireG[y][x]>0)return{t:'ter',k:'fire'};if(smoke[y][x]>0)return{t:'ter',k:'smoke'};const tr=traps.find(q=>q.x===x&&q.y===y);if(tr)return{t:'ter',k:tr.k};if(ter[y][x]&&ter[y][x]!=='bridge'&&ter[y][x]!=='plank')return{t:'ter',k:ter[y][x]}}
  if(seen[y][x]&&map[y][x]===3)return{t:'ter',k:'water'};
  return null}
const spdTxt=m=>{const s=spdOf(m);return s>=125?'Fast ('+(s/100).toFixed(1)+'x)':s<=85?'Slow ('+(s/100).toFixed(1)+'x)':'Normal'};
const TELE_N={pound:'Ground Pound: hits and shoves all 4 sides',burst:'Spore Burst: poisons all 8 sides',bigburst:'Grey Burst: everything within 2 tiles',lunge:'Lunge: charges in a line',shot:'Shot: the first thing in the line'};
const mapName=id=>MAPS[id]?MAPS[id].name:id;
function infoHtml(ref,pin){let h='',acts='';const close=pin?'<button class="x" id="infoX">✕</button>':'';
  if(ref.t==='hero'||ref.t==='me'){const q=ref.h||P,hd=hdOf(q);h='<b>'+esc(q.name)+'</b>'+close+'<div class="dim">'+hd.race+' '+hd.cls+' · Lv'+q.lv+'</div><div class="hpbar"><i style="width:'+(100*Math.max(0,q.hp)/q.max)+'%;background:#4ac04a"></i><span>'+Math.max(0,q.hp)+' / '+q.max+'</span></div><div class="dim">ATK '+q.atk+' · DEF '+q.def+' · Move ⏱'+q.move+'</div><div>'+hd.pas[0]+': '+hd.pas[1]+'</div>'+(q.down?'<div class="con">Down! Walk into them to help them up.</div>':'')}
  else if(ref.t==='mon'){const m=ref.m,d=MD[m.k],tags=[];if(d.weak)tags.push('<span class="pro">Weak: '+d.weak.map(t=>TAGS[t]).join(', ')+'</span>');if(d.res)tags.push('<span class="con">Resists: '+d.res.map(t=>TAGS[t]).join(', ')+'</span>');if(d.imm)tags.push('<span class="con">Immune: '+d.imm.map(t=>TAGS[t]).join(', ')+'</span>');
    const st=[];for(const k of ['stun','root','slow','burn','poison','frozen','blind'])if(m[k]>0)st.push(k+' '+m[k]);if(m.hex)st.push('hexed');if(m.glow)st.push('<span style="color:#7ae8ff">GAUNTLET GLOWING: will undo the next hit</span>');
    let intent='';if(!m.obj){if(!m.awake)intent='Asleep. It wakes if it sees you within '+(isNight()?6:8)+' tiles.';else if(m.tele)intent='<span class="con">Next action: '+(TELE_N[m.tele.k]||m.tele.k)+'</span>';else{const n=combat?Math.max(0,Math.floor((P.nt+P.move-m.nt)/ivl(m))+1):0;intent=n>=2?'<span class="con">Acts '+n+' times before your next move ends.</span>':n===1?'Acts once before your next move ends.':'Will not act before your next move.'}}
    h='<b>'+m.n+'</b>'+(m.lv?' <b style="color:'+lvCol(m)+'">Lv '+m.lv+'</b>':'')+close+'<div class="hpbar"><i style="width:'+(100*m.hp/m.max)+'%"></i><span>'+Math.max(0,m.hp)+' / '+m.max+'</span></div>'+(m.obj?'':'<div class="dim">ATK '+m.atk+' · DEF '+m.def+(terDef(m.x,m.y)?'+1★':'')+' · '+spdTxt(m)+(d.fly?' · Flies':'')+'</div>')+(tags.length?'<div>'+tags.join(' · ')+'</div>':'')+'<div>'+d.d+'</div>'+(st.length?'<div class="dim">'+st.join(', ')+'</div>':'')+(intent?'<div>'+intent+'</div>':'')}
  else if(ref.t==='npc'){const n=ref.n,d=n.def,stn=d.stone&&d.stone()&&!d.puzzle;h='<b>'+esc(d.name)+'</b>'+close+(stn?'<div class="flav">Stilled. Turned to stone, mid-turn.</div>':'')+'<div class="dim">'+(pin?(cheb(P.x,P.y,n.x,n.y)<=1?'':'Walk up to them to talk.'):'Click to talk.')+'</div>';if(pin)acts='<button class="act safe" data-talk="1">'+(stn?'Look closer':'Talk')+'</button>'}
  else if(ref.t==='bld'){const b=ref.b;h='<b>'+esc(b.n||'Building')+'</b>'+close+'<div class="dim">'+(b.door&&b.door.to?'Walk into the door to go inside.':'Walk up to the door.')+'</div>'}
  else if(ref.t==='exit'){const ex=ref.ex;h='<b>To '+(ex.to==='@back'?'the surface':esc(mapName(ex.to)))+'</b>'+close+'<div class="dim">'+(ex.to==='@back'?'Step onto the ladder to climb out.':'Step onto the edge to travel.')+'</div>'}
  else if(ref.t==='item'){const it=ref.it,I={hole:['A Crack in the Hour',(HOLES[it.to]?HOLES[it.to].name:'')+(it.fl>1?' (deeper)':'')+'. Step into it to climb down.'],chest:['Treasure Chest','Walk into it to open it.'],gold:['Gold','Shiny.'],potion:['Potion','Heals. Press Q to drink.'],heart:['Heart','Heals a little on pickup.'],mat:[it.m&&MAT[it.m]?MAT[it.m][0]:'',it.m&&MAT[it.m]?MAT[it.m][1]:''],key:[it.n||'Key',''],strat:[it.s&&STRAT[it.s]?STRAT[it.s].n:'',it.s&&STRAT[it.s]?STRAT[it.s].d:'']}[it.k]||['?',''];h='<b>'+I[0]+'</b>'+close+'<div>'+I[1]+'</div>'}
  else if(ref.t==='ter'){const I=TER_INFO[ref.k]||{thorn:['Thorn Wall','Blocks movement and arrows.'],fire:['Fire','Burns whatever stands here. Spreads through grass.'],smoke:['Smoke','Blinds monsters inside. Hides you.'],cal:['Caltrops','3 damage and slow to monsters stepping here.'],snare:['Snare','Roots the first monster to step here.'],water:['Deep Water','Nobody can walk here, but water is Unbound: it still ripples. Shove a foe in: the splash hurts, stuns and puts out fire.']}[ref.k]||['?',''];h='<b>'+I[0]+'</b>'+close+'<div>'+I[1]+'</div>'}
  else if(ref.t==='prop'){const o=ref.o,f=FL[o.kind]||{n:'?',d:'',acts:[]};const d=cheb(P.x,P.y,o.tx,o.ty),desc=typeof f.d==='function'?f.d(o):f.d;h='<b>'+f.n+'</b>'+close+'<div class="flav">'+desc+'</div>';
    if(o.used||o.freed)h+='<div class="dim">You have already done what you can here. (It may renew after you sleep.)</div>';
    else if(pin){const av=f.acts.map((a,k)=>[a,k]).filter(([a])=>!a.h||a.h.includes(H.id));const others=f.acts.filter(a=>a.h&&!a.h.includes(H.id));
      for(const[a,k]of av)acts+='<button class="act '+a.r+'" data-a="'+k+'">'+a.n+' <small>'+(a.w||(a.r==='safe'?'safe':'risky'))+(a.h?' · '+H.cls:'')+'</small></button>';
      if(acts&&d>1)acts='<div class="dim">Clicking an option walks you there.</div>'+acts;
      if(others.length){const who=others.map(a=>a.n.toLowerCase()+' ('+a.h.map(id=>JOBS[id]?JOBS[id].n:HD(id).cls).join('/')+')');const inParty=others.some(a=>a.h.some(id=>party.some(q=>hdOf(q).id===id&&q!==P)));acts+='<div class="dim">Other heroes could: '+who.join(', ')+'.'+(inParty?' Switch leader with Tab.':'')+'</div>'}}
    else if(f.acts.some(a=>!a.h||a.h.includes(H.id)))h+='<div class="dim">Click to interact.</div>'}
  else if(ref.t==='wisp'){h='<b>Wisp</b>'+close+'<div class="flav">'+FL.wisp.d+'</div>'+(flags.jar?'<div class="pro">Click it when it is within 2 tiles to catch it in your jar.</div>':'')}
  else if(ref.t==='tock'){h='<b>'+WISP+'</b>'+close+'<div class="flav">Your wisp friend. Asks a question, then waits.</div>';if(pin)acts='<button class="act safe" data-tock="1">Ask '+WISP+' what to do</button>'}
  return h+(acts?'<div class="acts">'+acts+'</div>':'')}
function showInfo(ref,pin,sx,sy){const e=$('info');pinned=pin?ref:null;e.innerHTML=infoHtml(ref,pin);e.style.display='block';e.classList.toggle('pin',!!pin);
  if(sx==null){sx=innerWidth/2;sy=innerHeight*.55}{const w=e.offsetWidth,hh=e.offsetHeight;let x=sx+18,y=sy-hh/2;if(x+w>innerWidth-230)x=sx-w-18;e.style.left=Math.max(8,Math.min(innerWidth-w-8,x))+'px';e.style.top=Math.max(70,Math.min(innerHeight-hh-8,y))+'px'}
  if(pin){const x=$('infoX');if(x)x.onclick=hideInfo;e.querySelectorAll('[data-a]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();doAct(ref,+b.dataset.a)});
    e.querySelectorAll('[data-talk]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();hideInfo();const n=ref.n;if(cheb(P.x,P.y,n.x,n.y)<=1)talkTo(n);else{const c=D4.map(([a,b])=>[n.x+a,n.y+b]).filter(([a,b])=>inb(a,b)&&!solid(a,b)&&!entAt(a,b));if(c.length){c.sort((a,b)=>manh(a[0],a[1],P.x,P.y)-manh(b[0],b[1],P.x,P.y));startTravel(c[0][0],c[0][1],null,n)}}});
    e.querySelectorAll('[data-tock]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();hideInfo();tockHint()});if(ref.t==='prop')SFX.info()}}
function hideInfo(){$('info').style.display='none';pinned=null}
// click-to-travel: one normal turn per step, stopping the moment something shows up
function startTravel(x,y,o,npc){travel={x,y,o,npc,seen:mons.filter(m=>vis[m.y][m.x]&&m.awake&&!m.obj).length,t:0,combat:combat&&(o||npc)?1:0,hp:P.hp}}// in a fight he will still walk to a thing he is told to use, until something hits him
function travelStep(){const tr=travel;if(!tr||!canAct()||targeting)return;if(tr.combat&&P.hp<tr.hp){travel=null;return}if(P.x===tr.x&&P.y===tr.y){travel=null;if(tr.o){turnTo(P,tr.o.tx-P.x,tr.o.ty-P.y);showInfo({t:'prop',o:tr.o},true)}if(tr.npc&&!tr.npc.gone)talkTo(tr.npc);if(tr.door){lastAct=0;act(0,-1)}return}
  const nowSeen=mons.filter(m=>vis[m.y][m.x]&&m.awake&&!m.obj).length;if(nowSeen>tr.seen||combat&&!tr.combat){travel=null;if(combat)log('You stop: battle!','#ffd080');return}
  const d=bfs(tr.x,tr.y);let best=null,bv=d[P.y][P.x];for(const[dx,dy]of D4){const x=P.x+dx,y=P.y+dy;const it=itemAt(x,y);if(inb(x,y)&&d[y][x]<bv&&!monAt(x,y)&&(!npcAt(x,y)||cartInWay(npcAt(x,y)))&&!(it&&it.k==='hole'&&(x!==tr.x||y!==tr.y))){bv=d[y][x];best=[dx,dy]}}
  if(!best){travel=null;return}lastAct=0;const ex=exits.find(e=>e.x===P.x+best[0]&&e.y===P.y+best[1]);if(ex&&!(tr.x===ex.x&&tr.y===ex.y)&&!exits.some(e=>e.x===tr.x&&e.y===tr.y&&e.to===ex.to)){travel=null;return}/* the next tile of the same wide way out is the way out */if(!act(best[0],best[1]))travel=null}

// ================= the big screens: journal (J), party (I), map (M) =================
let panelTab=null,panelHero=0;
function openPanel(tab,hi){if(state!=='play'||dlg)return;if(panelTab===tab&&hi==null){closePanel();return}panelTab=tab;if(hi!=null)panelHero=hi;modal=true;hideInfo();targeting=null;travel=null;$('panel').classList.add('on');drawPanel();SFX.info()}
function closePanel(){panelTab=null;modal=false;$('panel').classList.remove('on');hud();if(perkQ.length)later(.2,nextPerk)}
function drawPanel(){const tabs=[['journal','📜 Journal<kbd>J</kbd>'],['party','🎒 Party<kbd>I</kbd>'],['jobs','⚔ Jobs<kbd>K</kbd>'],['map','🗺 Map<kbd>M</kbd>'],['menu','☰ Menu<kbd>Esc</kbd>']];
  let h='<div class="tabs">'+tabs.map(t=>'<button class="tab'+(panelTab===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'<button class="tab x" data-t="x">✕</button></div><div class="pbody">';
  if(panelTab==='journal'){const ids=Object.keys(qs).filter(k=>QUESTS[k]);const act=ids.filter(k=>qs[k]<QUESTS[k].st.length-1),done=ids.filter(k=>qs[k]>=QUESTS[k].st.length-1);
    const row=(k,d)=>{const q=QUESTS[k],s=q.st[qs[k]];return'<div class="qrow'+(q.main?' main':'')+(d?' done':'')+'"><b>'+(q.main?'★ ':'')+q.n+'</b><div>'+esc(stepText(s))+'</div>'+(q.main&&!d?'<details><summary>So far</summary>'+q.st.slice(0,qs[k]).map(x=>'<div class="dim">✔ '+esc(stepText(x))+'</div>').join('')+'</details>':'')+'</div>'};
    h+=(act.length?act.sort((a,b)=>(QUESTS[b].main?1:0)-(QUESTS[a].main?1:0)).map(k=>row(k,0)).join(''):'<div class="dim">No quests yet.</div>')+(done.length?'<h3>Done</h3>'+done.map(k=>row(k,1)).join(''):'');
    const open=BOUNTY.filter(b=>!flags[b.id+'_paid']&&flags.board_read);if(open.length)h+='<h3>Bounties</h3>'+open.map(b=>'<div class="qrow"><b>'+b.n+'</b><div>'+(flags['champ_'+b.map]?'Beaten! Claim it at the board.':b.t)+'</div></div>').join('')}
  else if(panelTab==='party'){const all=[...party,...inv.bench];panelHero=Math.min(panelHero,all.length-1);const q=all[panelHero],hd=hdOf(q);
    if(all.length>1)h+='<div class="plist">'+all.map((x,i)=>'<button class="pbtn'+(i===panelHero?' on':'')+'" data-h="'+i+'"><canvas width="40" height="40"></canvas><span>'+esc(x.name)+(i>=party.length?'<small>at the inn</small>':'')+'</span></button>').join('')+'</div>';
    h+='<div class="pdet"><h2>'+esc(q.name)+'</h2><div class="dim">'+hd.race+' '+hd.cls+' · Level '+q.lv+' · XP '+q.xp+'/'+q.next+'</div><div class="statg">'+[['HEALTH',Math.max(0,q.hp)+'/'+q.max],['ATTACK',q.atk],['DEFENSE',q.def],['CRIT',Math.round(q.crit*100)+'%'],['DODGE',Math.round(q.dodge*100)+'%'],['STEP TIME',q.move],['SIGHT',q.sight],['XP',q.xp+'/'+q.next]].map(z=>'<div><small>'+z[0]+'</small><b>'+z[1]+'</b></div>').join('')+'</div>'+
     '<div class="pro">+ '+hd.pro+'</div>'+(hd.con?'<div class="con">− '+hd.con+'</div>':'')+'<div class="pas"><b>'+hd.pas[0]+':</b> '+hd.pas[1]+'</div>'+(isMe(q)?'<div class="dim">As a '+hd.cls+': '+JOB_GEAR[myJob(q)].wpn.map(k=>WPN_KIND[k]).join(', ')+' · '+JOB_GEAR[myJob(q)].arm.map(k=>ARM_WT[k]).join(', ')+' armor · '+wpnInfo(q)+'</div>':'')+
     '<h3>Gear</h3><div class="gearg">'+[['weapon','⚔'],['armor','🛡'],['charm','✦']].map(([sl,ic])=>{const g=q.gear[sl],opts=inv.gear.filter(id=>GEAR[id].slot===sl);return'<div class="gslot'+(g?' full':'')+'"><small>'+sl.toUpperCase()+'</small>'+(g?'<div class="gi">'+GEAR[g].ic+'</div><b>'+GEAR[g].n+'</b><div class="dim">'+gearKind(g)+'. '+GEAR[g].d+'</div><button class="mini" data-un="'+sl+'">Remove</button>':'<div class="gi empty">'+ic+'</div><div class="dim">Empty</div>')+opts.map(id=>gearOk(q,id)?'<button class="mini eq" data-eq="'+id+'" title="'+esc(gearKind(id)+'. '+GEAR[id].d)+'">Equip '+GEAR[id].ic+' '+GEAR[id].n+'</button>':'<button class="mini eq" disabled title="'+esc(gearKind(id)+'. '+GEAR[id].d)+'">'+GEAR[id].ic+' '+GEAR[id].n+' <small>'+gearWho(id)+'</small></button>').join('')+'</div>'}).join('')+'</div>'+
     '<h3>Abilities</h3>'+q.abs.map(a=>{const ab=AB[a.id];return'<div class="abd"><span class="i">'+ab.ic+'</span><div><b>'+ab.n+'</b> <small>'+tgtTxt(ab)+(ab.cd?' · CD '+ab.cd:'')+'</small><br>'+ab.d+'</div></div>'}).join('')+
     (Object.keys(q.perks).length?'<h3>Talents</h3>'+Object.entries(q.perks).map(([id,n])=>{const p=PERKS.find(z=>z.id===id);return'<span class="pk r'+p.r+'" title="'+esc(p.d)+'">'+p.i+' '+p.n+(n>1?' x'+n:'')+'</span>'}).join(' '):'')+
     (panelHero>0&&panelHero<party.length&&!combat?'<div style="margin-top:8px"><button class="mini" data-lead="1">Make leader</button></div>':'')+'</div>';
    h+='<h3>Pack</h3><div class="pack">⚱ Potions <b>'+inv.pot+'</b> · '+Object.keys(STRAT).map(k=>STRAT[k].i+' '+STRAT[k].n+' <b>'+inv[k]+'</b>').join(' · ')+'<br>'+Object.keys(MAT).map(k=>'<span title="'+esc(MAT[k][1])+'">'+MAT[k][0]+' <b>'+(inv.mat[k]||0)+'</b></span>').join(' · ')+'<br>Gold <b>'+inv.gold+'</b> · Turn-Stone <b>'+inv.stones+'/'+inv.stoneMax+'</b>'+(inv.gear.length?'<br>Spare gear: '+inv.gear.map(id=>GEAR[id].ic+' '+GEAR[id].n).join(', '):'')+'</div>'}
  else if(panelTab==='jobs')h+=jobsHtml();
  else if(panelTab==='map'){h+='<div class="dim" style="text-align:center">'+esc(cur.name)+(cur.sub?' · '+esc(cur.sub):'')+'</div><canvas id="bigmap"></canvas><div class="legend"><span style="color:#7aff8a">■</span> party <span style="color:#f0c040">■</span> people <span style="color:#e0503a">■</span> foes <span style="color:#c8a0ff">■</span> ways out <span style="color:#5ae0ff">■</span> chests</div>'+
    '<h3>The world so far</h3>'+worldChart()}
  else if(panelTab==='menu'){const sv=localStorage.getItem(SAVE_KEY),ago=lastSave?Math.round((Date.now()-lastSave)/60000):null,sw=(k,n,on)=>'<button class="mrow sw'+(on?' on':'')+'" data-m="'+k+'"><span>'+n+'</span><i>'+(on?'ON':'OFF')+'</i></button>';
    h+='<div class="mgrid"><section><h3>Game</h3><button class="mrow go" data-m="resume"><span>Resume</span><i>Esc</i></button><button class="mrow" data-m="save"><span>Save game</span><i>'+(ago==null?'':ago<1?'saved just now':'saved '+ago+' min ago')+'</i></button>'+
     '<button class="mrow" data-m="load"'+(sv?'':' disabled')+'><span>Load last save</span><i>'+(sv?'':'none yet')+'</i></button><button class="mrow" data-m="help"><span>Controls</span><i>▾</i></button><button class="mrow" data-m="title"><span>Quit to title</span><i></i></button></section>'+
     '<section><h3>Sound</h3>'+sw('mute','Sound',!muted)+[['mus','Music'],['amb','Ambience'],['sfx','Effects'],['vox','Voices']].map(v=>'<label class="vol"><span>'+v[1]+'</span><input type="range" min="0" max="100" step="10" value="'+Math.round(SND[v[0]]*100)+'" data-v="'+v[0]+'" style="--p:'+Math.round(SND[v[0]]*100)+'%"><output>'+Math.round(SND[v[0]]*100)+'</output></label>').join('')+
     '<h3>Display</h3>'+sw('cam3d','3D camera',C3.on)+sw('tilt','Tilt-shift',tiltOn)+sw('fast','Fast graphics',QFAST)+sw('fps','Show speed',QFPS)+[['shake','Screen shake'],['nums','Combat text'],['log','Messages']].map(o=>sw('opt_'+o[0],o[1],GOPT[o[0]])).join('')+'</section></div><div id="helpT" style="display:none">'+HELP+'</div>'}
  $('pbox').innerHTML=h+'</div><div class="phint">◂ ▸ tabs'+(panelTab==='menu'?' · ▴ ▾ choose · ⏎ select':' · ▴ ▾ scroll')+' · Esc close</div>';
  $('pbox').querySelectorAll('.tab').forEach(b=>b.onclick=()=>{const t=b.dataset.t;if(t==='x')closePanel();else{panelTab=t;drawPanel()}});
  $('pbox').querySelectorAll('.pbtn').forEach(b=>{const all=[...party,...inv.bench],q=all[+b.dataset.h];drawPortrait(b.querySelector('canvas'),hsprOf(q));b.onclick=()=>{panelHero=+b.dataset.h;drawPanel()}});
  const cq=()=>[...party,...inv.bench][panelHero];
  $('pbox').querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{equip(cq(),b.dataset.eq);SFX.buy();drawPanel();partySig=''});
  $('pbox').querySelectorAll('[data-un]').forEach(b=>b.onclick=()=>{unequip(cq(),b.dataset.un);SFX.click();drawPanel();partySig=''});
  $('pbox').querySelectorAll('[data-lead]').forEach(b=>b.onclick=()=>{const q=cq();party=[q,...party.filter(x=>x!==q)];setActor(q);SFX.sel();panelHero=0;drawPanel();partySig='';fov()});
  $('pbox').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m.startsWith('opt_')){const k=m.slice(4);GOPT[k]=GOPT[k]?0:1;try{localStorage.setItem('cott_opt',JSON.stringify(GOPT))}catch(e){}SFX.click();drawPanel();return}if(m==='resume')closePanel();if(m==='save'){autoSave(true);closePanel()}if(m==='load'){closePanel();loadGame()}if(m==='mute'){toggleMute();drawPanel()}if(m==='tilt'){toggleTilt();drawPanel()}if(m==='fast'){QFAST=!QFAST;QSTEP=0;try{localStorage.setItem('cott_fast',QFAST?'1':'0')}catch(e){}resize();SFX.click();drawPanel()}if(m==='fps'){QFPS=!QFPS;try{localStorage.setItem('cott_fps',QFPS?'1':'0')}catch(e){}SFX.click();drawPanel()}if(m==='cam3d'){toggle3d();SFX.click();drawPanel()}if(m==='help'){const e=$('helpT');e.style.display=e.style.display==='block'?'none':'block'}if(m==='title'){closePanel();ask('Quit to the title?',lastSave?'Anything since your last save is lost. The game saves itself when you rest and when you change places.':'Anything since your last save is lost.',[['Quit to title',()=>toTitle()],['Keep playing',null]])}});
  $('pbox').querySelectorAll('[data-v]').forEach(r=>r.oninput=()=>{SND[r.dataset.v]=r.value/100;r.style.setProperty('--p',r.value+'%');r.nextElementSibling.textContent=r.value;applyVol();if(r.dataset.v==='sfx')SFX.click()});
  if(panelTab==='menu')navFresh(true);
  if(panelTab==='jobs')jobsBind();
  if(panelTab==='map')drawBigMap()}
// the places of Chapter One as they lie: Grove, Tumbledown and the Capwood across the top, the Petal Road and the Keep below
function worldChart(){const here=(cur&&cur.id||'').split('#')[0],n=id=>{const s=mstates[id]&&mstates[id].seen;return'<span class="wn'+(s?'':' unk')+(here===id||(id==='town'&&['hall','inn','rowcross','nellhouse'].includes(here))?' here':'')+'">'+(s?esc(MAPS[id].name):'?  ?  ?')+'</span>'},h='<i class="wh"></i>',v='<i class="wv"></i>',o='<i></i>';
  return'<div class="wchart">'+n('grove')+h+n('town')+h+n('capwood')+o+o+v+o+v+o+o+n('road')+h+n('keep')+(mstates.hollow&&mstates.hollow.seen?o+o+v+o+o+o+o+n('hollow')+o+o:'')+'</div><div class="dim" style="text-align:center">The Petal Road runs east to the Keep, past the Tolling Gate. The Capwood\'s south path comes out there too.</div>'}
function drawBigMap(){const c=$('bigmap');const s=Math.max(3,Math.min(12,Math.floor(Math.min((innerWidth-80)/MW,(innerHeight*.55)/MH))));c.width=MW*s;c.height=MH*s;const g=c.getContext('2d');g.fillStyle='#0a0705';g.fillRect(0,0,c.width,c.height);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!seen[y][x])continue;const m=map[y][x];g.fillStyle=m===1?'#4a3a2a':m===2?'#2e4a24':m===3?'#2a5a8a':m===4?'#8a5a3a':m===5?'#5a4a3a':pathTiles.some(p=>p[0]===x&&p[1]===y)?'#9a8060':'#4e5e3a';g.fillRect(x*s,y*s,s,s)}
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!seen[y][x])continue;const n=hash(x*7+3,y*13+5);if(n>.62){g.fillStyle='rgba(255,240,200,'+((n-.62)*.16).toFixed(3)+')';g.fillRect(x*s,y*s,s,s)}else if(n<.3){g.fillStyle='rgba(0,0,0,'+((.3-n)*.3).toFixed(3)+')';g.fillRect(x*s,y*s,s,s)}
    if(s>=6&&map[y][x]!==3&&y+1<MH&&seen[y+1][x]&&map[y+1][x]===3){g.fillStyle='rgba(190,230,255,.35)';g.fillRect(x*s,(y+1)*s,s,1)}}
  {const L=g.createLinearGradient(0,0,c.width,c.height);L.addColorStop(0,'rgba(255,220,160,.16)');L.addColorStop(.5,'rgba(255,220,160,0)');L.addColorStop(1,'rgba(10,6,20,.22)');g.fillStyle=L;g.fillRect(0,0,c.width,c.height);
   const V=g.createRadialGradient(c.width/2,c.height/2,Math.min(c.width,c.height)*.35,c.width/2,c.height/2,Math.max(c.width,c.height)*.7);V.addColorStop(0,'rgba(0,0,0,0)');V.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=V;g.fillRect(0,0,c.width,c.height)}
  g.shadowBlur=s*1.6;
  for(const e of exits){g.fillStyle=g.shadowColor='#c8a0ff';g.fillRect(e.x*s,e.y*s,s,s)}
  for(const it of items)if(seen[it.y][it.x]&&(it.k==='chest'||it.k==='hole')){g.fillStyle=g.shadowColor=it.k==='hole'?'#c8a0ff':'#5ae0ff';g.fillRect(it.x*s,it.y*s,s,s)}
  for(const n of npcs)if(!n.gone&&seen[n.y][n.x]){g.fillStyle=g.shadowColor='#f0c040';g.fillRect(n.x*s+1,n.y*s+1,s-2,s-2)}
  for(const m of mons)if(!m.dead&&!m.obj&&vis[m.y][m.x]){g.fillStyle=g.shadowColor='#e0503a';g.fillRect(m.x*s+1,m.y*s+1,s-2,s-2)}
  g.font='bold '+Math.max(9,s*1.4)+'px monospace';g.textAlign='center';for(const e of exits){if(!seen[e.y][e.x])continue}
  for(const h of alive()){g.fillStyle=g.shadowColor='#7aff8a';g.shadowBlur=s*2.4;g.fillRect(h.x*s,h.y*s,s,s)}g.shadowBlur=0}
const HELP='<b>Move</b>: arrows / WASD, or click a tile (you walk there one turn at a time).<br><b>Attack</b>: walk into a foe. <b>Abilities</b>: 1 2 3. <b>Potion</b>: Q. <b>Bombs, scrolls, stones</b>: 4 5 6.<br><b>Wait</b>: Space. <b>Undo</b>: U (uses a Turn-Stone charge). <b>Switch leader</b>: Tab (out of battle).<br><b>Look</b>: hover or click anything. <b>Talk</b>: walk into people.<br><b>Journal</b>: J. <b>Party and gear</b>: I. <b>Map</b>: M. <b>Menu</b>: Esc.<br><br>Every action costs time. In battle every hero and every monster has their own turn on one shared clock: the bar at the top shows who moves next. Red tiles show where a big attack will land next turn.';

// ================= saving =================
const SAVE_KEY='cott_ch1_save';
function saveData(){return JSON.stringify({v:1,party,inv,flags,qs,mstates,clock,nextTick,stats,kills,cur:cur.id,at:[leader().x,leader().y],playT,turn})}
function autoSave(loud){if(!cur||cur.hole||state!=='play')return;try{localStorage.setItem(SAVE_KEY,saveData());lastSave=Date.now();if(loud){log('Game saved.','#9aff9a');SFX.click()}else{const e=$('saved');e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}}catch(e){console.warn(e)}}
function loadGame(){const raw=localStorage.getItem(SAVE_KEY);if(!raw)return false;const s=JSON.parse(raw);
  party=s.party;inv=s.inv;flags=s.flags;qs=s.qs;mstates=s.mstates;clock=s.clock;nextTick=s.nextTick;stats=s.stats;kills=s.kills||{};playT=s.playT||0;turn=s.turn||0;
  hideTitle();state='play';combat=false;undoSnap=null;perkQ=[];modal=false;dlg=null;WND=null;windHud();$('dlg').classList.remove('on');$('end').classList.remove('on');for(const h of[...party,...(inv.bench||[])])heroMigrate(h);for(const h of party){h.down=false;h.hp=Math.max(1,h.hp)}for(const h of[...party,...(inv.bench||[])])for(const k in h)if(k[0]==='_')delete h[k];/* clocks of the last sitting */setActor(party[0]);jobHero();if(flags.tut==null)flags.tut_done=1;cartMigrate();
  showHud(true);loadMap(s.cur,s.at);partySig='';abSig='';hud();questTick();return true}
function showHud(on){for(const id of ['hud','abil','quest'])$(id).style.display=on?'':'none';$('abil').style.display=on?'flex':'none'}

// ================= the title, making your hero, and falling =================
// the starting jobs of the one hero (job ids, see 74b_hero.js)
const STARTERS=['fighter','ranger','rogue','tiefling'];let selH=0;
function toTitle(){state='title';WND=null;windHud();modal=false;dlg=null;$('dlg').classList.remove('on');showHud(false);$('order').style.display='none';$('end').classList.remove('on');$('create').classList.remove('on');
  party=[mkHero('hero','',null,'fighter')];setActor(party[0]);inv={gold:0,pot:0,flask:0,blink:0,thunder:0,mat:{},gear:[],bench:[],stones:0,stoneMax:0};flags={};qs={};mstates={};clock=66000;nextTick=66100;stats=newStats();
  loadMap('town','start');renderTitle();$('title').classList.add('on');if(!window.__warmed){window.__warmed=1;warmTrees();pxFirst();setTimeout(b3Warm,60)}}
function renderTitle(){const has=!!localStorage.getItem(SAVE_KEY);$('titleBox').innerHTML='<svg class="tclock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="none" stroke="#c8a040" stroke-width="3" opacity=".5"/><circle cx="100" cy="100" r="84" fill="none" stroke="#c8a040" stroke-width="1" stroke-dasharray="2 6" opacity=".6"/>'+Array.from({length:12},(_,i)=>'<rect x="98" y="10" width="4" height="'+(i%3?8:14)+'" fill="#ffd23a" opacity=".7" transform="rotate('+i*30+' 100 100)"/>').join('')+'<rect class="hh" x="97" y="46" width="6" height="56" rx="3" fill="#ffd23a" opacity=".55"/><rect class="mh" x="98.5" y="24" width="3" height="78" rx="1.5" fill="#fff2c0" opacity=".6"/><circle cx="100" cy="100" r="6" fill="#ffd23a" opacity=".8"/></svg><div class="kick">CHAPTER ONE · THE STOPPED HOUR</div><h1>THE CURSE<br>OF THE TURN</h1><div class="curseT">when you move, the world moves</div>'+
  '<div class="sub">The Sun-Clock is broken. Every living thing takes turns now, and some have stopped taking them at all.<br>A pixel adventure where the whole world runs on turns.</div>'+
  (has?'<button class="btn" id="contT">Continue</button>':'')+'<button class="btn'+(has?' alt':'')+'" id="newT">New Adventure</button><div class="meta">Arrows/WASD or click to move · hover anything to look · J journal · I party · M map</div>';
  if(has)$('contT').onclick=()=>{audio();loadGame()};$('newT').onclick=()=>{audio();showCreate()}}
function hideTitle(){$('title').classList.remove('on');$('create').classList.remove('on')}
// what comes after the title: the saved place, or the cast of the prologue and the road
function pxFirst(){const get=async L=>{for(const k of L)if(PXD[k])try{await pxFile(k)}catch(e){}};let s=null;try{s=JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){}
  if(s&&s.party)get([...pxNeeds(s.cur),'fighter_rags',...s.party.map(h=>{try{return hdOf(h).spr}catch(e){return''}})]);else get([...ltCast(STARTERS[selH]),'fighter_rags',...CART_PX,...pxNeeds('hollow'),...pxNeeds('road')])}
function showCreate(){pxWant(['fighter_rags']);$('title').classList.remove('on');$('create').classList.add('on');renderCreate()}
function renderCreate(){const id=STARTERS[selH],J=JOBS[id],h=HD(id),G=JOB_GEAR[id];const nm=$('heroName')?$('heroName').value:'';
  $('createBox').innerHTML='<h2>Choose your path</h2><div class="dim" style="text-align:center;margin:-4px 0 8px">One hero. The path you start on is only the first: the others are taught at the inn.</div><div class="hwrap"><div class="hgrid">'+STARTERS.map((q,i)=>'<button class="hc'+(i===selH?' on':'')+'" data-i="'+i+'" style="--rc:#f0c040"><canvas width="64" height="64"></canvas><b>'+JOBS[q].n+'</b><small>'+JOB_GEAR[q].wpn.map(k=>WPN_KIND[k]).join('')+'</small></button>').join('')+'</div>'+
   '<div class="hdet"><h2>The '+J.n+'</h2><div class="dim">'+J.d+'</div><div class="sts">HP <b>'+HERO_BASE.hp+'</b> · ATK <b>'+HERO_BASE.atk+'</b> · DEF <b>'+HERO_BASE.def+'</b> · Weapon <b>'+G.wpn.map(k=>WPN_KIND[k]).join(', ')+'</b> · Armor <b>'+G.arm.map(k=>ARM_WT[k]).join(', ')+'</b></div><div class="pro">+ As main job: '+J.main[0]+'</div>'+'<div class="dim">'+wpnInfoK(GEAR[G.w[0]].kind)+'.</div>'+(JOB_CON[id]?'<div class="con">− '+JOB_CON[id]+'</div>':'')+'<div class="pas" title="'+esc(h.pas[1])+'"><b>'+h.pas[0]+'</b> <small class="dim">'+esc(h.pas[1])+'</small></div>'+
   '<div class="abchips">'+J.ab.map(a=>'<span class="abchip" title="'+esc(AB[a].n+': '+AB[a].d)+'"><span class="i">'+AB[a].ic+'</span>'+AB[a].n+(AB[a].cd?'<small>'+AB[a].cd+'</small>':'')+'</span>').join('')+'</div>'+
   '</div></div>'+
   '<div style="text-align:center;margin-top:12px"><label class="dim">Name </label><input id="heroName" maxlength="14" value="'+esc(nm||pick(['Wren','Tamsin','Rook','Ash','Briar','Sable','Fen','Corin']))+'"><br><button class="btn" id="goB">Begin [Enter]</button><button class="btn alt" id="backB">Back [Esc]</button></div>';
  createPorts();$('createBox').querySelectorAll('.hc').forEach(b=>{b.onclick=()=>{selH=+b.dataset.i;SFX.tick();renderCreate()}});
  $('goB').onclick=()=>newGame();$('backB').onclick=()=>{$('create').classList.remove('on');renderTitle();$('title').classList.add('on')}}
function createPorts(){$('createBox').querySelectorAll('.hc').forEach(b=>drawPortrait(b.querySelector('canvas'),(HSPR[JOB_LOOK[STARTERS[+b.dataset.i]]]||HSPR.fighter)[0]))}
const newStats=()=>({turns:0,battles:0,kills:0,chests:0,gold:0,elites:0,slams:0,ff:0,maxCombo:0,crafted:0,nights:0});
function newGame(){const name=($('heroName').value||'Traveller').trim().slice(0,14)||'Traveller';audio();hideTitle();ltStart(name,STARTERS[selH],hand=>startChapter(name,hand))}
function startChapter(name,hand){
  party=[mkHero('hero',HERO_UNNAMED,null,STARTERS[selH])];party[0].rags=1;jobInit(party[0]);setActor(party[0]);inv={gold:10,pot:2,flask:1,blink:0,thunder:0,mat:{},gear:[],bench:[],stones:0,stoneMax:0};flags={cart:1,tut:0,name,hand:hand||'unknown'};qs={};mstates={};kills={};
  clock=66000;nextTick=66100;stats=newStats();turn=0;playT=0;undoSnap=null;perkQ=[];WND=null;state='play';showHud(false);partySig='';abSig='';
  for(const k in MAPS)if(MAPS[k].hole)delete MAPS[k];party[0].wake=T;Object.assign(CSC,{hold:1,black:1});cutscene='wake';loadMap('hollow','start');hud()}
function gameOver(){if(state==='title')return;if(WND){windFall();return}state='over';targeting=null;travel=null;hideInfo();tPrompt();const has=!!localStorage.getItem(SAVE_KEY);
  $('endBox').innerHTML='<h2 style="color:#ff6a5a">THE HOUR TAKES YOU</h2><div class="sub">'+(party.length>1?'Your whole party has fallen, the last to ':'You have fallen to ')+esc(killer)+'. Stone creeps in at the edges of the world...</div><div class="sub">'+(has?'...but the Turn-Stone remembers where you last rested.':'...and nothing remembers where you rested. Begin again.')+'</div>'+(has?'<button class="btn" id="ldB">Wake at your last save</button>':'<button class="btn" id="nwB">Begin again</button>')+'<button class="btn alt" id="ttB">Title</button>';
  $('end').classList.add('on');navFresh();if(has)$('ldB').onclick=()=>{$('end').classList.remove('on');loadGame()};else $('nwB').onclick=()=>{toTitle();showCreate()};$('ttB').onclick=()=>toTitle()}

// the hour as a little arc: the sun climbs it by day, the moon by night
function dialSvg(){const m=minuteOf()%1440,day=m>=360&&m<1260,f=day?(m-360)/900:((m-1260+1440)%1440)/540,x=4+f*38,y=12-Math.sin(f*Math.PI)*9;
  return'<svg class="dial" viewBox="0 0 46 14"><path d="M4 12 Q23 -6 42 12" fill="none" stroke="rgba(255,230,180,.28)" stroke-width="1" stroke-dasharray="2 2"/><line x1="1" y1="12.5" x2="45" y2="12.5" stroke="rgba(255,230,180,.35)" stroke-width="1"/>'+
    (day?'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3" fill="#ffd877"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="#ffd877" opacity=".25"/>':'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3" fill="#dfe8ff"/><circle cx="'+(x+1.4).toFixed(1)+'" cy="'+(y-.8).toFixed(1)+'" r="2.6" fill="#1a1208"/>')+'</svg>'}
// the dock: the same four doors as the keys, plus sound
function dockInit(){document.querySelectorAll('#dock button').forEach(b=>b.onclick=e=>{e.stopPropagation();audio();const d=b.dataset.d;if(d==='sound'){toggleMute();return}if(state!=='play'||dlg)return;if(panelTab===d)closePanel();else if(panelTab){panelTab=d;drawPanel()}else openPanel(d)})}
function dockSync(){const b=document.querySelector('#dock [data-d=sound]');if(b){b.textContent=muted?'🔇':'🔊';b.classList.toggle('off',muted)}}
dockInit();

// an enemy's level against your leader's: grey is easy, white even, orange risky, red deadly
function lvCol(m){const d=(m.lv||1)-myLv();return d<=-2?'#9a9aa8':d<=0?'#f0e8d8':d===1?'#ffb040':'#ff5a40'}
