// ================= the first fight, on the new battleground: the brass fist =================
// Whatever he spends, it takes. So he gives his place away, and a small girl with the butt of a whip has it. The last fight in the story is won the same way.
// Nobody can be hurt in this one. What leads up to it and what comes after are in 75b_cart.js.
const BTF={on:0,done:0,n:0,g:null};
MD.brassfist={n:'The Brass Fist',hp:60,atk:1,def:0,xp:0,spd:100,col:'#ffb040',d:'It closes when you move.'};MS.brassfist=MS.brassfist||MS.bandit;
BTK.brassfist={w:[]};BTI.take={n:'Takes your turn',ic:'clock'};BTPLAN.brassfist=()=>'take';BTDO.take=async m=>{await btWait(.5)};
{const f=cartFight;cartFight=function(){if(!BTL.on)return f.apply(this,arguments);if(BTF.on||BTF.done||BTL.st||flags.tut!==1||!cartOn()||cur.id!=='road')return;const th=cnpc('thief'),g=cnpc('girl');if(!th||!g)return;
  $('toasts').innerHTML='';BTF.on=1;BTF.n=0;flags.tut=2;travel=null;BTW.held=[];turnTo(th,P.x-th.x,P.y-th.y);turnTo(P,th.x-P.x,th.y-P.y);turnTo(g,-1,1);hideInfo();const keep={id:cur.id,mons:mons.slice(),items,seen,ter,pk:null},at=[P.x,P.y];cutscene='bt';SFX.warn();shake(3);tone(520,.25,'sine',.05,130);ring(wx(th),wy(th)-8,'#ffb040',40,3);
  later(.5,()=>btShatter(wx(th),wy(th),null,()=>{const me=P,m=spawn('brassfist',th.x,th.y,false),G=mkHero('gnome','The girl','girl');G.max=G.hp=12;G.abs=[];BTF.g=G;party=[me,G];
   const S=btStage({arena:'meadow',foes:[m],first:'hero',done:o=>{party=[me];setActor(me);BTF.done=1;BTF.on=0;o.S.after=[()=>{flags.tut=2;cartRout();later(2,()=>{BTF.done=0})}];btBack2(o,keep,at,[])}});
   // she is behind him, and he has not seen her
   G.bt.x=G.bt.hx=19.4;G.bt.y=G.bt.hy=14.4;G.rx=19.4;G.ry=14.4;turnTo(G,-1,0);const c=cartProp('cartover',20,13,{m3k:'wagonover',x:TX(20),pid:'pbtcart'});c.all=1;map[13][20]=0;btF0(S);
   later(2.6,()=>BTL.st===S&&btNote('The brass fist','It closes when you move.',9));btFight().catch(e=>{console.error(e);window.__err=e})}))}}
// him, then her, then the fist, over and over
function btF0(S){P.nt=clock;BTF.g.nt=clock+30;for(const m of btFoes())m.nt=clock+62}
const btTell=(L)=>new Promise(r=>{btLook('wide',null);document.body.classList.add('btask');cutscene=null;story(L,()=>{document.body.classList.remove('btask');if(BTL.st)cutscene='bt';r()})});
{const f=btHeroTurn;btHeroTurn=async function(h){if(!BTF.on)return f.apply(this,arguments);const S=BTL.st,m=btFoes()[0],G=BTF.g;setActor(h);
  if(h===G){// her turn, and only because it was given to her
   S.phase='act';await btCue(G);btLook('side',G);await btGo(G,[m.bt.x+1.1,m.bt.y+.1],.45);turnTo(G,-1,0);swing(G,-1,-.2,.35,4);SFX.whiff();await btWait(.3);SFX.crit();hitstop(.16);shake(8);flash('#ffe8b0',.35);const[x,y]=vfE(m);vfFx(.5,k=>vfStar(x,y,26,16+70*vfEo3(k),VFC.gold,1-k,.5,6,.1));btRingOut(m,[255,208,112],60);vfSpray('spark',vfN(26),x,y,26,{v0:80,v:190,up0:30,up:150,g:380,l0:.3,l:.7,c:[[255,210,110],[122,232,255]],s0:1,s:3});ftext(wx(m),wy(m)-36,'CLICK','#ffd23a',1.4,1.3);m.lx=-.3;btStruck(m,2);btFace12(3,'She went first',m);await btWait(.9);
   await btTell([['narr','She hooks the clasp from behind. The brass fist opens.'],['thief','My HAND! Leave it! Leave it, GO!']]);turnTo(m,1,-1);await btGo(m,[m.bt.x+4,m.bt.y-9],.7);S.fled=1;return}
  S.phase='choose';S.who=h;btLook('cmd',h);const c=await BTL.ui.ask(h);S.phase='act';S.who=null;
  if(c.k==='wait'){SFX.tick();ftext(wx(h),wy(h)-36,'AFTER YOU','#bcd8ff',1,1);vfFx(.5,k=>vfHoop(...vfE(h),16,10+22*vfEo3(k),2.4*(1-k)+.3,VFC.cold,1-k));btFace12(1,'Waited',G);G.nt=clock-.01;h.nt=clock+40;await btWait(.5);return}
  // he means to move, and does, but not where he meant to
  BTF.n++;btLook('side',h);const to=[h.bt.hx+(m.bt.x-h.bt.hx)*.42,h.bt.hy+(m.bt.y-h.bt.hy)*.42];const g=btGo(h,to,.38);await btWait(.22);swing(m,h.rx-m.rx,h.ry-m.ry,.14,3);tone(520,.25,'sine',.05,130);await g;SFX.slam();shake(7);hitstop(.14);flash('#7ae8ff',.3);btRingOut(m,[122,232,255],110);
  const[x,y]=vfE(h);vfFx(.7,k=>vfHoop(x,y,18,70*(1-vfEo3(k))+8,6*(1-k)+1,[122,232,255],k<.8?1:5*(1-k)));ftext(wx(h),wy(h)-36,'TURN TAKEN','#7ae8ff',1.2,1.4);S.turn=1;await btWait(1);await btHome(h);
  if(BTF.n===1)await btTell([['narr','You watch your own boot plant itself in the mud. That step was his.'],['narr','On the cart behind him, a girl is leaning out with the butt of a whip.'],['girl','Psst. Me first.']]);
  else btNote('Give it away','He takes every turn you spend. <i>Wait</i>, and she has it.',9);btF0(S);P.nt=clock+1}}
{const f=btCmds;btCmds=function(h){const L=f.apply(this,arguments);return BTF.on?L.filter(c=>['atk','guard','wait'].includes(c.k)).map(c=>c.k==='wait'?Object.assign(c,{d:'Gives his place in the line to the girl.',cls:BTF.n?'lit':''}):c):L}}
// ---------- the glass, once, on the road: it shows him his last steps, and he takes them back ----------
const BTSTEP=[];C6.fr.push(()=>{if(!btRoam()||!cartOn()||flags.tut!==4)return;const q=BTSTEP[BTSTEP.length-1];if(!q||q[0]!==P.x||q[1]!==P.y){BTSTEP.push([P.x,P.y]);if(BTSTEP.length>5)BTSTEP.shift()}});
{const f=undo;undo=function(){if(BTL.on&&cartOn()&&flags.tut===4&&btRoam()&&canAct()){if(BTSTEP.length<2){say('Take a step first.');return}inv.stones=Math.max(0,inv.stones-1);const L=BTSTEP.splice(0).reverse();cutscene='back';BTW.held=[];SFX.undo();flash('#9fd0ff',.45);shake(4);for(let i=0;i<4;i++)later(i*.07,()=>ring(wx(P),wy(P)-8,'#9fd0ff',60-i*12,3));
  L.slice(1).forEach((q,i)=>later(.12+i*.13,()=>{turnTo(P,P.x-q[0],P.y-q[1]);P.x=P.rx=q[0];P.y=P.ry=q[1];P._g=null;P.step^=1;fov()}));later(.3+L.length*.13,()=>{cutscene=null;hud();cartUndone()});return}return f.apply(this,arguments)}}
{const b=document.createElement('button');b.id='btU';b.className='fr';b.innerHTML='⌛<span>Take it back</span>';const st=document.createElement('style');st.textContent='#btU{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(74px,calc(env(safe-area-inset-bottom) + 74px));z-index:30;display:none;align-items:center;gap:8px;padding:10px 16px;font:600 17px var(--serif);color:#ffe9ac;background:#1a1026}#btU.on{display:flex}@media (pointer:coarse){#btU{bottom:max(214px,calc(env(safe-area-inset-bottom) + 214px))}}';document.head.appendChild(st);document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();undo()});
 C6.fr.push(()=>{const on=!!(BTL.on&&flags&&flags.tut===4&&cartOn()&&btRoam()&&canAct()&&BTSTEP.length>1);if(b.classList.contains('on')!==on)b.classList.toggle('on',on)})}
