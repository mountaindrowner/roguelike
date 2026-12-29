// the four fight rules (src/46_wits.js), one at a time on open ground, with the Turn-Stone, and with every job
const H=require('./H.js');
H.run('rules',async h=>{await h.start("flags.tut_battle=1;flags.tut_read=flags.tut_steal=flags.tut_open=flags.tut_crowd=1;",'road');await h.say([]);
 const R=await h.ev(()=>{const out=[],ok=(n,c,x)=>out.push((c?'ok   ':'FAIL ')+n+(x===undefined?'':' ('+x+')'));
  let at=null;for(let y=4;y<MH-4&&!at;y++)for(let x=4;x<MW-8;x++){let g=1;for(let j=-2;j<3&&g;j++)for(let i=-3;i<6;i++)if(solid(x+i,y+j)||npcs.some(n=>n.x===x+i&&n.y===y+j)||itemAt(x+i,y+j)||isWater(x+i,y+j)){g=0;break}if(g)at=[x,y]}
  if(!at)return['FAIL no open ground'];for(let j=-2;j<3;j++)for(let i=-3;i<6;i++)ter[at[1]+j][at[0]+i]=null;P.xp=-9000;
  const set=(k,o={})=>{mons=[];P.x=P.rx=at[0];P.y=P.ry=at[1];P.hp=P.max=300;P.crit=0;P.riposte=0;P.rally=0;P.chain=null;P.nt=clock;WIT.got=null;combat=false;for(const a of P.abs)a.cd=0;const m=spawn(k,P.x+1,P.y);m.awake=true;m.hp=m.max=4000;m.nt=clock+5000;Object.assign(m,o);startCombat();lastAct=-1e9;return m};
  const hit=()=>{lastAct=-1e9;const h0=mons[0]?mons[0].hp:0,p0=P.hp;act(1,0);return[h0-(mons[0]?mons[0].hp:0),p0-P.hp]};
  P.atk=50; // big numbers, so that the luck in a blow cannot decide a check
  let m=set('bandit');const a=hit(),b=hit();ok('the second plain hit is read',a[0]>b[0]*2,a[0]+' then '+b[0]);ok('and answered at once',a[1]===0&&b[1]>0,b[1]);
  m=set('bandit');hit();ok('it shows before it happens',witRead(m)&&witPreview(m)[0]==='READ');P.y+=1;P.x+=1;ok('moving clears it',!witRead(m));
  m=set('bandit');hit();m.stun=2;ok('a stunned foe reads nothing',!witRead(m));
  m=set('slime');hit();ok('a slime never reads',!witRead(m));
  // the stone gives the reading back too
  m=set('bandit');hit();inv.stones=3;const n0=witSeen(mons[0]);hit();if(typeof undo==='function'){undo();ok('undo gives back what it had seen',witSeen(mons[0])===n0,witSeen(mons[0])+' of '+n0)}
  // wind-up beside him, stepped out of
  m=set('bandit');m.bl=1;m.nt=clock;P.nt=clock+1;monAct(m);ok('a foe beside him winds up',m.tele&&m.tele.k==='blow');ok('on his tile only',teleReach(m).length===1&&teleReach(m)[0][0]===P.x);
  P.x-=1;const p0=P.hp;monAct(m);ok('missed: off balance',m.open>0&&P.hp===p0,m.open);P.x+=1;const c=hit();ok('and takes more',c[0]>a[0],c[0]);
  // a shot's warning goes on past him
  m=set('slinger',{});m.x=m.rx=P.x+3;setTele(m,'shot',[-1,0]);ok('the red line runs on behind him',teleReach(m).some(t=>t[0]===P.x-1&&t[1]===P.y),teleReach(m).length);
  // crowd
const blows=x=>{const m=set('bandit');for(const[a,b]of x)spawn('bandit',P.x+a,P.y+b).awake=true;let n=0;for(let i=0;i<30;i++){P.hp=300;monHit(m);n+=300-P.hp}return n/30},one=blows([]),three=blows([[0,1],[-1,0]]);ok('three round him hit harder than one, on average',three>one+.6,one.toFixed(1)+' then '+three.toFixed(1));
  // stealing
  const steal=o=>{const m=set('bandit',{hp:1,...o});const w=spawn('bandit',P.x+4,P.y);w.awake=true;w.nt=clock+5000;const s=stats.steals||0,hp=P.hp;P.hp-=20;const t0=clock;act(1,0);return[(stats.steals||0)-s,P.nt-t0,P.hp-(hp-20)]};
  let s=steal({open:2});ok('killing an open foe steals its turn',s[0]===1&&s[1]===0,s);ok('and heals nothing',s[2]<=0,s[2]);
  s=steal({});ok('killing a ready one does not',s[0]===0&&s[1]>0,s);
  m=set('bandit',{hp:1,open:2});const w=spawn('bandit',P.x,P.y+1);w.awake=true;w.hp=1;w.open=2;w.nt=clock+5000;const z=spawn('wolf',P.x+4,P.y);z.awake=true;z.nt=clock+5000;const s0=stats.steals||0;act(1,0);lastAct=-1e9;act(0,1);ok('the same move steals once',(stats.steals||0)-s0===1,(stats.steals||0)-s0);
  // outside a fight, and on the last foe, nothing is stolen
  m=set('bandit',{hp:1,open:2});const s1=stats.steals||0;act(1,0);ok('nothing to steal from the last foe',(stats.steals||0)===s1&&!P.chain);
  return out});
 console.log(R.join('\n'));await h.sleep(600);await h.say([]);await h.shot('after')});
