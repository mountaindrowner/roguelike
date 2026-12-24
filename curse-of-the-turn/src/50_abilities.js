
// ================= abilities: everything aims at the grid =================
// tgt: self (instant), dir (pick a side), tile (pick a tile in range). t = time it costs. cd = cooldown in turns.
const perp=d=>[d[1],d[0]];
const lineTiles=(d,len)=>{const o=[];for(let i=1;i<=len;i++){const x=P.x+d[0]*i,y=P.y+d[1]*i;if(solid(x,y))break;o.push([x,y])}return o};
const sq=(x,y)=>{const o=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(inb(x+dx,y+dy)&&(!map[y+dy][x+dx]||map[y+dy][x+dx]===5))o.push([x+dx,y+dy]);return o};
const foe=(x,y)=>{const m=monAt(x,y);return m&&!m.ally?m:null};
const sqOpen=(x,y)=>sq(x,y).filter(([a,b])=>!opaque(a,b)&&!isWater(a,b));
const AB={
 bash:{n:'Shield Bash',ic:'🛡',cd:3,t:100,tgt:'dir',tag:'blunt',mult:1,push:2,d:'Hit the tile in front for 100% blunt damage, shove the target 2 tiles and stun it. Shove it into a wall to SLAM it, or into another monster to CRASH them both.',
  area:(x,y,d)=>[[P.x+d[0],P.y+d[1]]],run(x,y,d){const m=foe(P.x+d[0],P.y+d[1]);if(!m)return say('Nothing there to bash.');P.lx=d[0]*.5;P.ly=d[1]*.5;SFX.slam();strike(m,1,'blunt');if(!m.dead){push(m,d[0],d[1],2);if(!m.dead&&!m.obj)m.stun=Math.max(m.stun,1)}return true}},
 whirl:{n:'Whirlwind',ic:'🌀',cd:4,t:100,tgt:'self',tag:'slash',mult:.8,push:1,d:'Spin: 80% slash damage to all 8 tiles around you, and shove everything 1 tile outward.',
  area:()=>sq(P.x,P.y).filter(([x,y])=>x!==P.x||y!==P.y),run(){const hs=mons.filter(o=>!o.dead&&!o.ally&&cheb(o.x,o.y,P.x,P.y)<=1);if(!hs.length)return say('Nobody close enough to spin at.');SFX.whoosh();ring(wx(P),wy(P),'#e8e0c8',30,3);
   hs.forEach((o,i)=>{strike(o,.8,'slash',{delay:i*.03,splash:i>0});if(!o.dead)push(o,Math.sign(o.x-P.x),Math.sign(o.y-P.y),1)});return true}},
 charge:{n:'Charge',ic:'🐎',cd:5,t:100,tgt:'dir',tag:'slash',mult:1.5,push:1,d:'Rush up to 5 tiles in a line and hit the first enemy for 150%, shoving it 1 tile. Stops before hazards.',
  area:(x,y,d)=>{const o=[];for(let i=1;i<=5;i++){const tx=P.x+d[0]*i,ty=P.y+d[1]*i;if(solid(tx,ty))break;o.push([tx,ty]);if(entAt(tx,ty)||hazard(tx,ty))break}return o},
  run(x,y,d){let dest=null,hit=null;for(let i=1;i<=5;i++){const tx=P.x+d[0]*i,ty=P.y+d[1]*i;if(solid(tx,ty)||hazard(tx,ty))break;const e=monAt(tx,ty);if(e){if(!e.ally)hit=e;break}dest=[tx,ty]}
   if(!dest&&!hit)return say('No room to charge.');if(dest){for(let i=0;i<4;i++)later(i*.03,()=>burst(wx(P),wy(P)+6,'#b8a888',4,40,60));P.x=dest[0];P.y=dest[1];enterTile(P)}SFX.whoosh();if(hit){P.lx=d[0]*.5;P.ly=d[1]*.5;strike(hit,1.5,'slash',{delay:.08});if(!hit.dead)push(hit,d[0],d[1],1)}return true}},
 shoot:{n:'Aimed Shot',ic:'🏹',cd:3,t:100,tgt:'tile',rng:7,los:1,need:'foe',tag:'pierce',mult:1.6,d:'A slow, careful arrow at an enemy up to 7 tiles away: 160% pierce damage (+2 if you did not move last action).',
  add:()=>P.still?2:0,run(x,y){const m=foe(x,y);SFX.shoot();arrows.push({x1:wx(P),y1:wy(P)-4,x2:TX(x),y2:TY(y),t:0,col:'#fff2c0'});strike(m,1.6,'pierce',{add:P.still?2:0,delay:.1});return true}},
 pierce:{n:'Piercing Arrow',ic:'➶',cd:4,t:100,tgt:'dir',tag:'pierce',mult:1.2,push:1,d:'An arrow that flies 8 tiles and goes through everything in the line: 120% pierce damage to each, and the last one is knocked back.',
  area:(x,y,d)=>lineTiles(d,8),run(x,y,d){const L=lineTiles(d,8),hs=L.map(([a,b])=>foe(a,b)).filter(Boolean);const e=L[L.length-1]||[P.x+d[0],P.y+d[1]];SFX.shoot();SFX.whoosh();arrows.push({x1:wx(P),y1:wy(P)-4,x2:TX(e[0]),y2:TY(e[1]),t:0,col:'#fff',big:1});
   hs.forEach((m,i)=>strike(m,1.2,'pierce',{add:P.still?2:0,delay:.04*i+.06,splash:i>0}));const l=hs[hs.length-1];if(l&&!l.dead)push(l,d[0],d[1],1);return true}},
 vault:{n:'Vault',ic:'🦘',cd:4,t:50,tgt:'tile',rng:3,min:2,need:'empty',d:'Leap up to 3 tiles, over anything. You leave a snare behind: the first enemy to step there is rooted for 3 turns. Costs half a turn.',
  run(x,y){const ox=P.x,oy=P.y;traps.push({k:'snare',x:ox,y:oy,life:30});P.x=x;P.y=y;SFX.whoosh();burst(TX(ox),TY(oy),'#b8a888',10,60,80);enterTile(P);return true}},
 step:{n:'Shadowstep',ic:'👤',cd:4,t:50,tgt:'tile',rng:4,los:1,need:'foe',tag:'pierce',mult:1,d:'Vanish and reappear BEHIND an enemy up to 4 tiles away, then stab it for 100%. Costs half a turn.',
  run(x,y){const m=foe(x,y),sx=Math.sign(x-P.x),sy=Math.sign(y-P.y);let c=[[x+sx,y+sy]].concat(D8.map(([a,b])=>[x+a,y+b]).sort((a,b)=>manh(a[0],a[1],x+sx,y+sy)-manh(b[0],b[1],x+sx,y+sy)));
   const dst=c.find(([a,b])=>!solid(a,b)&&!entAt(a,b)&&!hazard(a,b));if(!dst)return say('No shadow to step into.');burst(wx(P),wy(P),'#2e1e3a',16,60,-20,3,.8);P.x=dst[0];P.y=dst[1];turnTo(P,x-P.x,y-P.y);SFX.whoosh();burst(wx(P),wy(P),'#4a3058',16,60,-20,3,.8);strike(m,1,'pierce',{delay:.05});return true}},
 smoke:{n:'Smoke Bomb',ic:'💨',cd:6,t:100,tgt:'tile',rng:3,d:'Fill a 3x3 area with smoke for 4 turns. Monsters inside are blinded and forget their attacks. Monsters outside cannot target you while you stand in it, and you dodge 50% more.',
  area:(x,y)=>sq(x,y),run(x,y){lobs.push({x1:wx(P),y1:wy(P),x2:TX(x),y2:TY(y),t:0,img:BOMBI});for(const[a,b]of sq(x,y)){smoke[b][a]=4;const m=monAt(a,b);if(m&&m.tele){m.tele=null;later(.3,()=>ftext(TX(a),TY(b)-20,'LOST YOU','#aaa',.8))}}later(.25,()=>{SFX.whiff();burst(TX(x),TY(y),'#aaa',40,90,-30,4,1.4)});return true}},
 caltrops:{n:'Caltrops',ic:'✳',cd:3,t:50,tgt:'tile',rng:3,d:'Scatter caltrops on 5 tiles in a plus shape for 12 turns. Monsters that step on them take 3 damage and are slowed. Costs half a turn.',
  area:(x,y)=>[[x,y]].concat(D4.map(([a,b])=>[x+a,y+b])).filter(([a,b])=>!solid(a,b)),run(x,y){for(const[a,b]of this.area(x,y))traps.push({k:'cal',x:a,y:b,life:12});SFX.coin(3);burst(TX(x),TY(y),'#ccc',14,60);return true}},
 bomb:{n:'Bomb',ic:'💣',cd:3,t:100,tgt:'tile',rng:4,vis:1,tag:'fire',mult:1,addN:3,push:1,d:'Lob a bomb up to 4 tiles: 3x3 blast for attack+3 fire damage, everything is blown 1 tile outward, grass catches fire and barrels go off. Hurts you (half) if you are inside.',
  add:()=>3,area:(x,y)=>sq(x,y),run(x,y){lobs.push({x1:wx(P),y1:wy(P),x2:TX(x),y2:TY(y),t:0,img:BOMBI});bombAt(x,y,atkNow()+3,.28);return true}},
 turret:{n:'Turret',ic:'🗼',cd:8,t:100,tgt:'tile',rng:2,need:'empty',d:'Build a clockwork turret on an empty tile within 2. For 12 turns it shoots the nearest enemy in sight within 5 tiles. You can push or swap with it.',
  run(x,y){for(const t of mons.filter(m=>m.k==='turret'))killMon(t,0);const t=spawn('turret',x,y);t.life=12;t.hp=t.max=8+floor*2;SFX.hook();burst(TX(x),TY(y),K.t2,16,70);return true}},
 hook:{n:'Grappling Hook',ic:'🪝',cd:4,t:100,tgt:'dir',d:'Fire a hook 6 tiles. It drags the first creature it hits to you (through whatever is in between: lava, spikes...). If it hits a wall instead, it zips YOU there.',
  area:(x,y,d)=>{const o=[];for(let i=1;i<=6;i++){const tx=P.x+d[0]*i,ty=P.y+d[1]*i;o.push([tx,ty]);if(solid(tx,ty)||entAt(tx,ty))break}return o},
  run(x,y,d){let k=0,e=null;for(let i=1;i<=6;i++){const tx=P.x+d[0]*i,ty=P.y+d[1]*i;k=i;if(solid(tx,ty))break;e=entAt(tx,ty);if(e)break}const end=[P.x+d[0]*k,P.y+d[1]*k];SFX.hook();bolts.push({x1:wx(P),y1:wy(P)-4,x2:TX(end[0]),y2:TY(end[1]),t:0,c:'#c8c8d0',rope:1});
   if(e&&pushable(e)){pull(e,P.x,P.y);ftext(wx(e),wy(e)-20,'GET OVER HERE','#c8c8d0',.8);return true}
   const stop=e?k-1:(solid(end[0],end[1])?k-1:0);if(stop<1)return say(e?'Too big to pull, and too close to zip to.':'Nothing to hook within 6 tiles.');P.x+=d[0]*stop;P.y+=d[1]*stop;enterTile(P);SFX.whoosh();return true}},
 blast:{n:'Eldritch Blast',ic:'🔮',cd:2,t:100,tgt:'tile',rng:5,los:1,need:'foe',tag:'arcane',mult:1,push:1,d:'A bolt of force at an enemy up to 5 tiles away: 100% arcane damage and it is knocked 1 tile away from you.',
  run(x,y){const m=foe(x,y);bolts.push({x1:wx(P),y1:wy(P)-4,x2:TX(x),y2:TY(y),t:0,c:'#c070ff'});SFX.zap();strike(m,1,'arcane',{delay:.05});if(!m.dead)push(m,Math.sign(x-P.x),Math.sign(y-P.y),1);return true}},
 hex:{n:'Hex',ic:'🧿',cd:5,t:50,tgt:'tile',rng:5,los:1,need:'foe',d:'Curse an enemy: it takes 50% more damage from everything. When it dies the hex jumps to the nearest enemy and you heal 4. Costs half a turn.',
  run(x,y){const m=foe(x,y);if(m.hex)return say('Already hexed.');m.hex=1;bolts.push({x1:wx(P),y1:wy(P)-4,x2:TX(x),y2:TY(y),t:0,c:'#c070ff'});SFX.zap();ring(TX(x),TY(y),'#c070ff',22,2);ftext(TX(x),TY(y)-22,'HEXED','#c070ff',.9);return true}},
 swap:{n:'Infernal Swap',ic:'🔄',cd:5,t:100,tgt:'tile',rng:6,los:1,need:'any',d:'Trade places with any creature or barrel up to 6 tiles away. It arrives burning. Swap a monster into lava, or into another monster\'s attack.',
  run(x,y){const m=monAt(x,y);if(m.boss)return say(m.n+' is too big to swap.');const ox=P.x,oy=P.y;burst(wx(P),wy(P),'#ff7a20',14,70,-30);P.x=x;P.y=y;m.x=ox;m.y=oy;m.rx=ox;m.ry=oy;P.rx=x;P.ry=y;m.moved=-1;SFX.fire();setBurn(m,3);if(m.k==='barrel')later(.2,()=>{if(!m.dead)hurtMon(m,1,false)});enterTile(m);enterTile(P);burst(wx(P),wy(P),'#ff7a20',14,70,-30);return true}},
 leap:{n:'Leap',ic:'🦅',cd:4,t:100,tgt:'tile',rng:4,need:'empty',tag:'blunt',mult:.7,d:'Jump up to 4 tiles, over anything, and slam down: 70% blunt damage to all 8 tiles around where you land, stunning them.',
  area:(x,y)=>sq(x,y).filter(([a,b])=>a!==x||b!==y),run(x,y){SFX.whoosh();P.x=x;P.y=y;P.rx=x;P.ry=y-1.2;later(.12,()=>{SFX.slam();shake(8);ring(wx(P),wy(P),'#c8a070',34,4);for(const[a,b]of sq(x,y))burst(TX(a),TY(b)+4,'#b8a888',5,50,110)});
   for(const o of mons.filter(o=>!o.dead&&!o.ally&&cheb(o.x,o.y,x,y)===1)){strike(o,.7,'blunt',{delay:.14,splash:1});if(!o.dead&&!o.obj&&!o.boss)o.stun=Math.max(o.stun,1)}enterTile(P);return true}},
 rage:{n:'Rage',ic:'💢',cd:10,t:0,tgt:'self',d:'Free action. For 6 turns: +3 attack and bump attacks take 40% less time, but you take +1 damage from every hit.',
  run(){P.rage=6;SFX.rage();flash('#f00',.3);shake(5);bigText('RAGE!','#ff3a2a','+3 ATK, fast attacks');burst(wx(P),wy(P),'#ff3a2a',30,120,-30);return true}},
 cleave:{n:'Bloody Cleave',ic:'🪓',cd:2,t:100,tgt:'dir',tag:'slash',mult:1.2,d:'Hack the 3 tiles in front of you (front and both front corners) for 120% slash. Heal 2 for every monster hit.',
  area:(x,y,d)=>{const p=perp(d);return[[P.x+d[0],P.y+d[1]],[P.x+d[0]+p[0],P.y+d[1]+p[1]],[P.x+d[0]-p[0],P.y+d[1]-p[1]]].filter(([a,b])=>!solid(a,b))},
  run(x,y,d){const hs=this.area(x,y,d).map(([a,b])=>foe(a,b)).filter(Boolean);if(!hs.length)return say('Nothing to cleave.');P.lx=d[0]*.5;P.ly=d[1]*.5;SFX.whoosh();hs.forEach((m,i)=>{strike(m,1.2,'slash',{delay:i*.04,splash:i>0});if(!m.obj)heal(2,true)});return true}},
 thornwall:{n:'Thorn Wall',ic:'🌿',cd:6,t:100,tgt:'dir',d:'Raise a 3-tile wall of thorns 2 tiles away, across the direction you pick. It blocks movement and arrows for 8 turns and pricks enemies next to it for 2 a turn. Monsters standing there are rooted instead.',
  area:(x,y,d)=>{const p=perp(d),c=[P.x+d[0]*2,P.y+d[1]*2];return[c,[c[0]+p[0],c[1]+p[1]],[c[0]-p[0],c[1]-p[1]]].filter(([a,b])=>inb(a,b)&&!map[b][a])},
  run(x,y,d){const A=this.area(x,y,d);if(!A.length)return say('No room for thorns there.');SFX.grow();for(const[a,b]of A){const e=entAt(a,b);if(e&&e!==P){if(!e.obj){hurtMon(e,3,false,.1);e.root=Math.max(e.root,2)}}else if(!e){thorn[b][a]=8;if(!ter[b][a])ter[b][a]='grass'}burst(TX(a),TY(b),'#4a7a30',12,60,-20)}return true}},
 entangle:{n:'Entangle',ic:'🌱',cd:5,t:100,tgt:'tile',rng:4,los:1,tag:'nature',mult:0,d:'Roots burst from a 3x3 area: enemies there take 2 damage and cannot move for 3 turns. The ground turns to tall grass.',
  area:(x,y)=>sq(x,y),run(x,y){SFX.grow();for(const[a,b]of sq(x,y)){if(!ter[b][a])ter[b][a]='grass';const m=foe(a,b);if(m&&!m.obj){hurtMon(m,2,false,.08);m.root=Math.max(m.root,3)}burst(TX(a),TY(b)+4,'#6ea842',6,50,60)}return true}},
 bear:{n:'Wild Shape',ic:'🐻',cd:12,t:100,tgt:'self',d:'Become a bear for 8 turns: +15 temporary HP, +3 attack, and your bump attacks maul every enemy around you. Your other two spells are locked while you are a bear.',
  run(){P.bear=8;P.temp=15;SFX.roar();shake(6);bigText('WILD SHAPE','#c8a070','+15 HP, +3 ATK, maul everything');burst(wx(P),wy(P),'#8a5a34',36,120,-20,2.5);return true}},
 tbolt:{n:'Time Bolt',ic:'⏱',cd:0,t:100,tgt:'tile',rng:6,los:1,need:'foe',tag:'arcane',mult:.8,d:'80% arcane damage to an enemy up to 6 tiles away, and knock it back in time: it loses half a turn.',
  run(x,y){const m=foe(x,y);bolts.push({x1:wx(P),y1:wy(P)-4,x2:TX(x),y2:TY(y),t:0,c:'#9cf'});SFX.zap();strike(m,.8,'arcane',{delay:.05});if(!m.dead){m.en-=50;later(.1,()=>ftext(TX(x),TY(y)-28,'-½ TURN','#9cf',.8))}return true}},
 stasis:{n:'Stasis',ic:'❄',cd:6,t:100,tgt:'tile',rng:4,d:'Freeze time in a 3x3 area for 3 turns. Frozen monsters bank no time, so they cannot act, and their announced attacks hang in the air until it ends.',
  area:(x,y)=>sq(x,y),run(x,y){SFX.freeze();ring(TX(x),TY(y),'#9cf',30,3);for(const[a,b]of sq(x,y)){const m=foe(a,b);if(m&&!m.obj)m.frozen=3;burst(TX(a),TY(b),'#cdf',6,40,-10)}return true}},
 rewind:{n:'Rewind',ic:'⏪',cd:10,t:0,tgt:'self',d:'Free action. Snap back to where you stood 3 turns ago, keeping whichever HP is higher.',
  run(){const h=P.hist[0];if(!h)return say('Not enough history yet.');const e=entAt(h.x,h.y);if(e&&e!==P)return say('Something is standing where you were.');burst(wx(P),wy(P),'#9cf',20,80,-20);P.x=h.x;P.y=h.y;P.hp=Math.max(P.hp,h.hp);SFX.undo();ring(wx(P),wy(P),'#9cf',30,3);P.hist=[];return true}}};
function say(t){log(t,'#ff8a7a');SFX.deny();return false}
function bombAt(x,y,dmg,dl){later(dl,()=>{SFX.boom();shake(8);hitstop(.06);ring(TX(x),TY(y),'#ffb040',40,4);burst(TX(x),TY(y),'#ffb040',40,200,120,2.8,.65);burst(TX(x),TY(y),'#555',16,50,-50,4,1.2);flash('#ff8020',.16)});
  for(const[a,b]of sq(x,y)){if(ter[b][a]==='grass')ignite(a,b,3);if(ter[b][a]==='pod'){ter[b][a]=0;later(dl,()=>sporeBurst(a,b))}
    {const hh=heroAt(a,b);if(hh)withP(hh,()=>hurtP(Math.ceil(dmg/2),null,{raw:1,src:'a friendly bomb'}))}
    const m=monAt(a,b);if(m&&!m.ally){if(m.k==='barrel')hurtMon(m,1,false,dl+.1);else{strike(m,0,'fire',{add:dmg,delay:dl,splash:1,quiet:1});if(!m.dead&&(a!==x||b!==y))push(m,Math.sign(a-x),Math.sign(b-y),1)}}}}
// ---------- the targeting state ----------
function abValid(ab){const out=[];if(ab.tgt==='dir'){for(const[dx,dy]of D4)out.push([P.x+dx,P.y+dy]);return out}
  const r=ab.rng||1;for(let y=P.y-r;y<=P.y+r;y++)for(let x=P.x-r;x<=P.x+r;x++){if(!inb(x,y)||(map[y][x]&&!isWater(x,y))||!seen[y][x])continue;if(isWater(x,y)&&ab.need!=='foe')continue;const dd=cheb(x,y,P.x,P.y);if(dd<(ab.min||1)||dd>r)continue;
    if((ab.los||ab.need)&&!vis[y][x])continue;if(ab.vis&&!vis[y][x])continue;if(ab.los&&!los(P.x,P.y,x,y))continue;const e=entAt(x,y);
    if(ab.need==='foe'&&!foe(x,y))continue;if(ab.need==='empty'&&(e||solid(x,y)||(itemAt(x,y)&&['chest','hole'].includes(itemAt(x,y).k))||exits.some(q=>q.x===x&&q.y===y)))continue;if(ab.need==='any'&&!monAt(x,y))continue;out.push([x,y])}return out}
function abDir(x,y){const dx=x-P.x,dy=y-P.y;if(!dx&&!dy)return[P.face||1,0];return Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]}
function slotAb(i){if(typeof i==='number')return AB[P.abs[i].id];const k=String(i).slice(2),st=STRAT[k];if(!st)return null;
  return{n:st.n,ic:st.i,t:100,tgt:st.rng?'tile':'self',rng:st.rng,vis:1,need:k==='blink'?'empty':null,d:st.d,area:k==='flask'?(x,y)=>sq(x,y):null,strat:k}}
function locked(i){return typeof i==='number'&&P.bear>0&&i<2}
function useSlot(i){if(!canAct())return;if(CSC.fight){cartTurn('ability');return}if(targeting&&targeting.i===i){confirmTarget();return}targeting=null;travel=null;pinned=null;hideInfo();
  const ab=slotAb(i);if(!ab)return;if(typeof i==='number'){const a=P.abs[i];if(a.cd>0)return say(ab.n+' is cooling down ('+Math.ceil(a.cd)+' turns).');if(locked(i))return say('Bears cannot cast that.')}else if((inv[ab.strat]||0)<1)return say('You have no '+ab.n+'.');
  if(ab.tgt==='self'){castSlot(i,P.x,P.y);return}
  if(!combat&&ab.need==='foe'&&!mons.some(m=>!m.ally&&!m.dead&&vis[m.y][m.x]))return say('No enemy in sight.');const valid=abValid(ab);if(!valid.length)return say(ab.need==='foe'?'No enemy in range.':'No valid target.');
  let cur=valid[0];if(ab.need==='foe'||ab.tag){let bd=99;for(const v of valid){const m=foe(v[0],v[1]);const d=m?cheb(v[0],v[1],P.x,P.y):50+cheb(v[0],v[1],P.x,P.y);if(d<bd){bd=d;cur=v}}}
  if(ab.tgt==='dir'){const m=mons.filter(o=>!o.dead&&!o.ally&&vis[o.y][o.x]).sort((a,b)=>cheb(a.x,a.y,P.x,P.y)-cheb(b.x,b.y,P.x,P.y))[0];const d=m?abDir(m.x,m.y):[P.face||1,0];cur=[P.x+d[0],P.y+d[1]]}
  if(hover&&valid.some(v=>v[0]===hover[0]&&v[1]===hover[1]))cur=hover.slice();
  targeting={i,ab,valid,set:new Set(valid.map(v=>v[0]+','+v[1])),cx:cur[0],cy:cur[1]};SFX.sel();renderAbil();tPrompt()}
function moveCursor(dx,dy){const t=targeting;if(t.ab.tgt==='dir'){t.cx=P.x+dx;t.cy=P.y+dy;confirmTarget();return}
  const nx=t.cx+dx,ny=t.cy+dy;let best=null,bd=99;for(const v of t.valid){const d=manh(v[0],v[1],nx,ny)+(Math.sign(v[0]-t.cx)===dx&&Math.sign(v[1]-t.cy)===dy?0:.5);if((v[0]!==t.cx||v[1]!==t.cy)&&d<bd){bd=d;best=v}}
  if(t.set.has(nx+','+ny)){t.cx=nx;t.cy=ny}else if(best&&bd<4){t.cx=best[0];t.cy=best[1]}SFX.tick();tPrompt()}
function confirmTarget(){const t=targeting;if(!t)return;if(t.ab.tgt==='dir'){const d=abDir(t.cx,t.cy);castSlot(t.i,P.x+d[0],P.y+d[1],d);return}
  if(!t.set.has(t.cx+','+t.cy)){SFX.deny();return}castSlot(t.i,t.cx,t.cy)}
function cancelTarget(){if(!targeting)return;targeting=null;SFX.click();renderAbil();tPrompt()}
// abilities that are a blow, a shot or a spell play the attack clip; the rest (leaps, throws, building) only turn
const AB_SWING=new Set(['bash','whirl','charge','quake','shoot','pierce','volley','step','knives','blast','hex','spark','swap','cleave','tbolt','stasis','entangle','thornwall']);
function castSlot(i,x,y,d){const ab=slotAb(i);if(!ab)return;snap();if(d)turnTo(P,d[0],d[1]);else turnTo(P,x-P.x,y-P.y);
  let ok;if(ab.strat)ok=useStrat(ab.strat,x,y);else ok=ab.run.call(ab,x,y,d||abDir(x,y));
  targeting=null;tPrompt();if(!ok){renderAbil();return}if(!ab.strat&&AB_SWING.has(P.abs[i].id)){P._atk=T;P._al=1}
  if(typeof i==='number'){P.abs[i].cd=ab.cd;if(ab.cd&&P.echo&&chance(P.echo)){P.abs[i].cd=0;later(.2,()=>ftext(wx(P),wy(P)-34,'ECHO!','#d070ff',.9))}}
  later(0,()=>ftext(wx(P),wy(P)-26,ab.n.toUpperCase(),'#e8e0c8',.65,.6));
  P.still=['vault','charge','step','leap','hook','swap','rewind'].includes(ab.strat?'':P.abs[i]&&P.abs[i].id)?0:1;
  spend(windAbCost(Math.round((ab.t||0)*(ab.t?P.abTime:1))));renderAbil()}
function useStrat(s,x,y){if((inv[s]||0)<1)return say('None left.');
  if(s==='flask'){lobs.push({x1:wx(P),y1:wy(P),x2:TX(x),y2:TY(y),t:0,img:FLASK});later(.25,()=>{SFX.fire();flash('#ff6010',.15)});for(const[a,b]of sq(x,y)){ignite(a,b,3);const e=heroAt(a,b)||monAt(a,b);if(e&&e!==P)setBurn(e,3)}}
  if(s==='blink'){burst(wx(P),wy(P),'#c8a0ff',20,90,-30);P.x=x;P.y=y;P.rx=x;P.ry=y;SFX.zap();burst(wx(P),wy(P),'#c8a0ff',20,90,-30);enterTile(P);pickup()}
  if(s==='thunder'){SFX.boom();shake(8);ring(wx(P),wy(P),'#8af',40,4);flash('#8af',.2);for(const m of mons.filter(o=>!o.dead&&cheb(o.x,o.y,P.x,P.y)===1))push(m,Math.sign(m.x-P.x),Math.sign(m.y-P.y),2)}
  inv[s]--;return true}
