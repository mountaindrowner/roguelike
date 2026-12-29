// ================= monsters: Into the Breach rules. Big attacks are announced a turn ahead and hit whoever stands there =================
const mFree=(m,x,y)=>!(m.shy&&rhLit(x,y))&&!solid(x,y)&&!entAt(x,y)&&!(itemAt(x,y)&&['chest','hole'].includes(itemAt(x,y).k))&&(m.fly||!hazard(x,y))&&!exits.some(e=>e.x===x&&e.y===y);
// a monster picks the nearest standing hero, then acts as if that hero were "P"
function monTurn(m){if(m.ally){if(m.k==='turret')return;}
  const hs=alive();if(!hs.length)return;let t=hs[0],bd=1e9;for(const h of hs){const d=manh(h.x,h.y,m.x,m.y)+(los(m.x,m.y,h.x,h.y)?0:3);if(d<bd){bd=d;t=h}}
  if(m.tele&&m.tgt){const keep=party.find(h=>h===m.tgt&&!h.down);if(keep)t=keep}
  m.tgt=t;withP(t,()=>monAct(m,bfs(t.x,t.y)))}
function monAct(m,dm){
  if(m.stun>0){m.stun--;if(m.tele){m.tele=null;ftext(wx(m),wy(m)-26,'INTERRUPTED','#9cf',.8)}else ftext(wx(m),wy(m)-22,'stunned','#9cf',.7,.5);return}
  if(m.tele){resolveTele(m);return}
  if(witReel(m))return;
  const blind=m.blind>0||smoke[m.y][m.x]>0||(smoke[P.y][P.x]>0&&cheb(m.x,m.y,P.x,P.y)>1);
  if(blind){if(!(m.root>0)&&!m.rooted)randomStep(m);return}
  const dx=P.x-m.x,dy=P.y-m.y,adj=Math.abs(dx)+Math.abs(dy)===1,adj8=Math.max(Math.abs(dx),Math.abs(dy))<=1,tk=MD[m.k].tele;turnTo(m,dx,dy);
  if(MD[m.k].ai&&MD[m.k].ai(m,adj,adj8))return;
  if(m.k==='baron'){baronCharge(m);if(--m.summonT<=0){m.summonT=m.hp<m.max/2?5:8;summon(m,['bandit','slinger']);return}
    if(adj){setTele(m,'pound');return}const a=aligned(m,2,3);if(a&&chance(.6)){setTele(m,'lunge',a);return}}
  if(m.k==='rotmother'){if(--m.summonT<=0){m.summonT=5;summon(m,['slime','spore']);return}if(cheb(m.x,m.y,P.x,P.y)<=2){setTele(m,'bigburst');return}return}
  if(tk==='pound'&&adj){setTele(m,'pound');return}
  if(tk==='burst'&&adj8){setTele(m,'burst');return}
  if(tk==='lunge'){const a=aligned(m,1,2);if(a&&!adj){setTele(m,'lunge',a);return}}
  if(tk==='shot'){const a=aligned(m,2,7);if(a){setTele(m,'shot',a);return}}
  if(adj){if(!witMelee(m))monHit(m);return}
  const tur=mons.find(o=>o.k==='turret'&&!o.dead&&manh(o.x,o.y,m.x,m.y)===1);if(tur&&chance(.5)){swing(m,tur.x-m.x,tur.y-m.y,.45);hurtMon(tur,Math.max(1,m.atk-1),false,0,{src:'mon'});return}
  if(m.root>0||m.rooted)return;
  if(m.boss&&turn%2)return;
  if(m.erratic&&chance(.45)){randomStep(m);return}
  stepToward(m,dm)}
function monHit(m){swing(m,P.x-m.x,P.y-m.y,.45);jAttack(m,P,Math.sign(P.x-m.x),Math.sign(P.y-m.y),'claw');hurtP(m.atk,m)}
function setTele(m,k,d){m.tele={k,d};if(d)turnTo(m,d[0],d[1]);SFX.warn();ftext(wx(m),wy(m)-26,'!!','#ff3a2a',1.3,.6)}
// the tiles an announced attack will hit, worked out from wherever the monster stands NOW (push it and the attack moves with it)
function teleTiles(m){const t=m.tele,out=[];if(!t)return out;const add=(x,y)=>{if(inb(x,y)&&!opaque(x,y)&&!isWater(x,y))out.push([x,y])};
  if(t.k==='blow')add(m.x+t.d[0],m.y+t.d[1]);else if(t.k==='pound')for(const[dx,dy]of D4)add(m.x+dx,m.y+dy);
  else if(t.k==='tail'||t.k==='burst')for(const[dx,dy]of D8)add(m.x+dx,m.y+dy);
  else if(t.k==='bigburst'){for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if((dx||dy)&&Math.abs(dx)+Math.abs(dy)<=3)add(m.x+dx,m.y+dy)}
  else if(t.k==='lunge'){const n=m.k==='baron'?3:2;for(let i=1;i<=n;i++){const x=m.x+t.d[0]*i,y=m.y+t.d[1]*i;if(solid(x,y)&&!heroAt(x,y))break;out.push([x,y]);if(entAt(x,y))break}}
  else if(t.k==='shot'){for(let i=1;i<=8;i++){const x=m.x+t.d[0]*i,y=m.y+t.d[1]*i;if(opaque(x,y)||(!inb(x,y)))break;out.push([x,y]);if(entAt(x,y))break}}
  return out}
// everywhere it could still land if he moves: a shot or a lunge stops at the first body, but stepping straight back is no escape
function teleReach(m){const t=m.tele,o=teleTiles(m);if(!t||t.k!=='shot'&&t.k!=='lunge'||!o.length)return o;const n=t.k==='shot'?8:m.k==='baron'?3:2;let[x,y]=o[o.length-1];if(!heroAt(x,y))return o;
  for(let i=o.length+1;i<=n;i++){x+=t.d[0];y+=t.d[1];if(!inb(x,y)||opaque(x,y)||t.k==='lunge'&&solid(x,y)||monAt(x,y))break;o.push([x,y])}return o}
function resolveTele(m){const t=m.tele,tiles=teleTiles(m);m.tele=null;let hitP=false;const near=cheb(m.x,m.y,P.x,P.y)<=2;
  const dmg={blow:Math.round(m.atk*WITN.blow),pound:m.atk*2,tail:m.atk*2,burst:m.atk,bigburst:m.atk,lunge:Math.round(m.atk*1.5),shot:m.atk}[t.k];
  if(t.k==='shot'){SFX.shoot();const e=tiles[tiles.length-1]||[m.x+t.d[0],m.y+t.d[1]];arrows.push({x1:wx(m),y1:wy(m)-4,x2:TX(e[0]),y2:TY(e[1]),t:0,col:m.k==='slinger'?'#b8a890':'#e8e0c8'})}
  else if(t.k==='burst'||t.k==='bigburst'){SFX.whiff();ring(wx(m),wy(m),t.k==='bigburst'?'#a8a898':'#d86a9a',t.k==='bigburst'?50:30,3);burst(wx(m),wy(m),t.k==='bigburst'?'#b8b8a4':'#d86a9a',40,110,-20,2.4,1.1)}
  else{shake(t.k==='lunge'?3:9);ring(wx(m),wy(m),'#ff5a3a',34,4);SFX.slam()}
  if(t.d)swing(m,t.d[0],t.d[1],t.k==='lunge'?.8:0,1);else swing(m,P.x-m.x,P.y-m.y,0,1);
  tiles.forEach(([x,y],i)=>{
    later(i*.012,()=>{if(t.k!=='shot'&&t.k!=='burst'&&t.k!=='bigburst')burst(TX(x),TY(y)+4,'#998',5,50,110)});
    const e=heroAt(x,y)||monAt(x,y);if(!e||e===m)return;
    if(e.hero){if(e===P)hitP=true;withP(e,()=>{hurtP(dmg,m,{heavy:t.k!=='burst'&&t.k!=='shot'&&t.k!=='bigburst',ranged:t.k==='shot'});
      if((t.k==='burst'||t.k==='bigburst')&&!P.down){P.poison=Math.max(P.poison,3)}if(t.k==='bigburst'&&!P.down){P.slow=2}
      if((t.k==='pound'||t.k==='tail')&&!P.down)push(P,Math.sign(x-m.x),Math.sign(y-m.y),1,false)})}
    else{hurtMon(e,e.k==='barrel'?1:Math.max(1,dmg-e.def),false,.05,{src:'mon'});if(!e.dead){if((t.k==='burst'||t.k==='bigburst')&&!e.obj)e.poison=3;if(t.k==='pound'||t.k==='tail')push(e,Math.sign(x-m.x),Math.sign(y-m.y),1,false)}}});
  if(!hitP&&state==='play'&&!P.down)witMiss(m,t);
  if(!hitP&&near&&state==='play'&&!P.down){ftext(TX(m.x),TY(m.y)-20,'miss','#aaa',.8);if(H.id==='fighter'&&!P.riposte){P.riposte=1;const h=P;later(.1,()=>{ftext(wx(h),wy(h)-30,'RIPOSTE READY','#ffd23a',.9);SFX.sel()})}}}
function stepToward(m,dm){let best=null,bv=dm[m.y][m.x];for(const[dx,dy]of D4.slice().sort(()=>rnd()-.5)){const x=m.x+dx,y=m.y+dy;if(mFree(m,x,y)&&dm[y][x]<bv){bv=dm[y][x];best=[x,y]}}
  if(!best&&bv>=999){const d=[Math.sign(P.x-m.x),Math.sign(P.y-m.y)];for(const c of [[d[0],0],[0,d[1]]])if((c[0]||c[1])&&mFree(m,m.x+c[0],m.y+c[1])){best=[m.x+c[0],m.y+c[1]];break}}
  if(best){turnTo(m,best[0]-m.x,best[1]-m.y);m.x=best[0];m.y=best[1];m.moved=T;enterTile(m)}}
function randomStep(m){const o=D4.filter(([dx,dy])=>mFree(m,m.x+dx,m.y+dy));if(o.length){const[dx,dy]=pick(o);turnTo(m,dx,dy);m.x+=dx;m.y+=dy;m.moved=T;enterTile(m)}}
function aligned(m,mn,mx){if(m.x!==P.x&&m.y!==P.y)return null;const dx=Math.sign(P.x-m.x),dy=Math.sign(P.y-m.y),dist=manh(P.x,P.y,m.x,m.y);if(dist>mx||dist<mn)return null;
  for(let i=1;i<dist;i++)if(opaque(m.x+dx*i,m.y+dy*i)||solid(m.x+dx*i,m.y+dy*i)&&!isWater(m.x+dx*i,m.y+dy*i))return null;return[dx,dy]}
function summon(m,kinds){let n=0;for(let t=0;t<30&&n<2;t++){const x=m.x+rr(-2,2),y=m.y+rr(-2,2);if(inb(x,y)&&!solid(x,y)&&!entAt(x,y)&&!hazard(x,y)){const s=spawn(pick(kinds),x,y,false);s.awake=true;s.nt=clock+60;s.temp=1;n++;burst(TX(x),TY(y),m.col,20,100,-30)}}
  if(n){swing(m,P.x-m.x,P.y-m.y,0);ftext(wx(m),wy(m)-36,m.k==='baron'?'BOYS! TO ME!':'...rise...',m.col,1);SFX.roar();shake(3)}}
function turretShot(t){let best=null,bd=99;for(const m of mons)if(!m.dead&&!m.obj&&m.awake&&!m.ally){const d=cheb(m.x,m.y,t.x,t.y);if(d<=5&&d<bd&&los(t.x,t.y,m.x,m.y)){bd=d;best=m}}
  if(!best)return;turnTo(t,best.x-t.x,best.y-t.y);SFX.shoot();arrows.push({x1:wx(t),y1:wy(t)-6,x2:wx(best),y2:wy(best),t:0,col:'#ffd040'});const d=Math.max(1,Math.round((3+Math.floor(floor/2)-best.def)*tagMult(best,'pierce')));hurtMon(best,d,false,.12,{src:'turret'})}
