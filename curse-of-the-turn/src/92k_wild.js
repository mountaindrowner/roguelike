// ================= the new battles: who lives in the first act, and what the ground is good for =================
// Every creature has something it is weak to, something it does when it is let alone, and one big blow that shows before it lands.
// Every ground has one thing in it worth a turn. The ones with names are built round theirs.
Object.assign(BTK,{bat:{w:['pierce','slash']},slime:{w:['fire','arcane'],r:['blunt']},mslime:{w:['fire','arcane']},spore:{w:['fire','slash']},bandit:{w:['blunt','pierce']},slinger:{w:['pierce','slash']},archer:{w:['blunt','arcane'],r:['pierce']},skel:{w:['blunt','fire'],r:['pierce']},
 knight:{w:['blunt','arcane'],r:['slash','pierce']},wolf:{w:['fire','blunt']},imp:{w:['pierce','blunt'],r:['fire']},mimic:{w:['blunt','pierce']},brute:{w:['arcane','pierce'],r:['slash']},snag:{w:['blunt','pierce']},baron:{w:['blunt','pierce']},rotmother:{w:['fire','slash'],r:['nature']}});
for(const k of['spore','slinger','archer'])BTBACK.add(k);
Object.assign(BTI,{drain:{n:'Drink',ic:'claw',m:.9},shriek:{n:'Shriek',ic:'all',big:1,m:.5},slap:{n:'Slap',ic:'ram',m:1},engulf:{n:'Swallow whole',ic:'web',big:1,m:1.7},puff:{n:'Spores',ic:'spit',far:1,m:.8},cloud:{n:'Grey cloud',ic:'all',big:1,m:.7},
 stab:{n:'Stab',ic:'claw',m:1},pilfer:{n:'Cut his purse',ic:'step',m:.6},lunge:{n:'Lunge',ic:'ram',big:1,m:2},stone:{n:'Sling stone',ic:'spit',far:1,m:1},brain:{n:'At the head',ic:'dizzy',far:1,big:1,m:1.6},arrow:{n:'Arrow',ic:'step',far:1,m:1},rain:{n:'Arrows up',ic:'all',big:1,m:.8},
 hew:{n:'Hew',ic:'claw',m:1},brace:{n:'Shield up',ic:'curl'},over:{n:'Overhead',ic:'ram',big:1,m:2.3},howl:{n:'Howl',ic:'call'},pounce:{n:'For the throat',ic:'claw',big:1,m:1.9},flame:{n:'Spark',ic:'spit',far:1,m:.9},chomp:{n:'Chomp',ic:'claw',m:1.3},gulp:{n:'Open wide',ic:'web',big:1,m:2.1},smash:{n:'Smash',ic:'ram',m:1.1},hurl:{n:'Ground pound',ic:'all',big:1,m:1.3},
 shove:{n:'Shoulder',ic:'ram',m:1},toll:{n:'Collect the toll',ic:'step',m:.8},weigh:{n:'Load the pan',ic:'call',big:1},drop:{n:'Drop the gate',ic:'all',big:1,m:1.5},
 back:{n:'Backhand',ic:'claw',m:1},fist:{n:'The hour, in his fist',ic:'clock',big:1,m:1.9},watch:{n:'Call the watch',ic:'call',big:1},again:{n:'Take it all back',ic:'clock',big:1},crush:{n:'Crush',ic:'ram',m:1},seed:{n:'Seed the floor',ic:'call'},bloom:{n:'Burst',ic:'all',big:1,m:1.3}});
Object.assign(BTPLAN,{bat:n=>['bite','drain','bite','shriek'][n%4],slime:n=>n%3===2?'engulf':'slap',mslime:()=>'slap',spore:n=>n%3===1?'cloud':'puff',bandit:(n,m)=>['stab','lunge','stab',inv.gold>4?'pilfer':'stab'][n%4],slinger:n=>n%3===1?'brain':'stone',archer:n=>n%3===2?'rain':'arrow',skel:n=>['hew','hew','over'][n%3],
 knight:n=>['hew','brace','over'][n%3],wolf:(n,m)=>n%4===0&&btFoes().filter(q=>q.k==='wolf').length>1?'howl':n%4===2?'pounce':'bite',imp:n=>n%3===2?'pounce':'flame',mimic:n=>n%3===1?'gulp':'chomp',brute:n=>['smash','hurl','smash','over'][n%4],
 snag:n=>{const S=BTL.st,k=['shove','toll','drop','shove'][n%4];return S.rocks===0&&n%3===1||k==='toll'&&inv.gold<4&&S.rocks<3?'weigh':k},
 baron:(n,m)=>{const h=m.hp<m.max/2,k=(h?['fist','back','again','back','watch']:['back','fist','back','watch'])[n%(h?5:4)];return k==='watch'&&(btFoes().length>1||(m._call=(m._call||0)+1)>2)||k==='again'&&(m._ag=(m._ag||0)+1)>2?'back':k},
 rotmother:(n,m)=>{const k=(m.hp<m.max/2?['bloom','crush','seed','crush']:['crush','seed','bloom'])[n%(m.hp<m.max/2?4:3)];return k==='seed'&&BTL.st.pods.every(p=>p.on)?'crush':k}});
// moves that are at nobody in particular
const BTALL=/^(shriek|cloud|brace|rain|howl|hurl|weigh|drop|watch|again|seed|bloom)$/;
{const f=btPlan;btPlan=function(m){f(m);if(m.next&&BTALL.test(m.next.k))m.next.h=null;else if(m.next&&m.next.k==='pounce'&&!alive().some(h=>h.bt.guard&&h.job==='fighter'))m.next.h=alive().slice().sort((a,b)=>a.hp-b.hp)[0]}}
// one blow for everybody, one press for it
async function btSweep(m,I,o){o=o||{};const S=BTL.st;btShot({a:-43,p:26,w:460,d:460,at:[14.6,15],k:.57,s:2.6});await btWait(.2);const L=.62;later(L-.3,()=>{if(!m.dead){swing(m,-1,0,.2,5);o.go&&o.go()}});const Q=btInRow(m),g=Q.length?await btPress(L,'def',Q[0]):(await btWait(L+.05),0);if(m.dead)return;(o.snd||SFX.slam)();shake(o.sh||7);hitstop(.08);o.fx&&o.fx();btClear(m);
 for(const q of Q){if(q.down)continue;if(q.bt.dodge>0){q.bt.dodge--;ftext(wx(q),wy(q)-24,'GONE','#8affff',1.1);continue}withP(q,()=>{const hp=q.hp;hurtP(m.atk*I.m*btK(g,'def')*(q.bt.guard?.5:1),m,{heavy:I.m>1.2&&g<2,ranged:1});if(hp>q.hp&&g<2&&!q.down&&o.land)o.land(q)})}await btWait(.6)}
const btPoison=(h,n)=>{h.poison=Math.max(h.poison,n);btMark(h,'POISON','#a8e05a')};
const btLate=(h,n,t,c)=>{h.nt+=h.ps&&h.ps.movement==='surefoot'?n*.4:n;btMark(h,t,c||'#ffb040')};
const btRingOut=(m,c,r)=>{const[x,y]=vfE(m);for(let i=0;i<3;i++)vfFx(.7,k=>vfRing(x,y,.5,14+((r||70)+50*i)*vfEo3(k),8*(1-k)+.5,c,1-k),{delay:i*.06})};
Object.assign(BTDO,{
 drain:async(m,I)=>{const h=m.next.h,a=h&&h.hp;await btBlow(m,h,I);if(h&&!m.dead&&h.hp<a){const d=Math.min(m.max-m.hp,a-h.hp);if(d>0){m.hp+=d;ftext(wx(m),wy(m)-24,'+'+d,'#8affa0',1,.8)}}},
 shriek:(m,I)=>btSweep(m,I,{snd:SFX.warn,fx:()=>btRingOut(m,[200,150,255],90),land:h=>btLate(h,15,'RATTLED','#c8a8ff')}),
 slap:(m,I)=>btBlow(m,m.next.h,I),engulf:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btLate(h,45,'STUCK','#6ae0c8')}),
 puff:(m,I)=>btBlow(m,m.next.h,I,{c:[216,106,154],c2:[255,200,220],r:7,land:h=>btPoison(h,2)}),
 cloud:(m,I)=>btSweep(m,I,{fx:()=>{const[x,y]=vfE(m);for(let i=0;i<5;i++)vfFx(1.1,k=>vfGlow(x-60*i*k-10,y+(i-2)*16*k,16,(18+30*k)*(1-k*.3),[170,160,150],.5*(1-k)),{delay:i*.05})},land:h=>btPoison(h,3)}),
 stab:(m,I)=>btBlow(m,m.next.h,I),lunge:(m,I)=>btBlow(m,m.next.h,I),
 pilfer:(m,I)=>btBlow(m,m.next.h,I,{land:h=>{const g=Math.min(inv.gold,3+Math.ceil(Math.random()*4));if(g){inv.gold-=g;m.bag=(m.bag||0)+g;btMark(h,'-'+g+' GOLD','#ffd23a')}}}),
 stone:(m,I)=>btBlow(m,m.next.h,I,{c:[170,165,155],c2:[230,225,210],r:4}),brain:(m,I)=>btBlow(m,m.next.h,I,{c:[170,165,155],c2:[230,225,210],r:6,land:h=>btLate(h,50,'DAZED','#ffe08a')}),
 arrow:(m,I)=>btBlow(m,m.next.h,I,{c:[220,210,180],c2:[255,250,230],r:3}),
 rain:(m,I)=>btSweep(m,I,{snd:SFX.shoot,go:()=>{for(const h of btInRow(m))for(let i=0;i<5;i++)later(i*.03,()=>{const B=vfE(h);vfShaft([B[0]+40+i*6,B[1]-12+i*7,190],[B[0]-14+i*7,B[1]-8+i*4,2],{c:[230,222,196],dur:.24})})}}),
 hew:(m,I)=>btBlow(m,m.next.h,I),over:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btPushed(h,25)}),
 brace:(m,I)=>{BTDO.curl(m,I);return btWait(.5)},
 howl:async m=>{btLook('back',m);SFX.warn();btRingOut(m,[200,220,255],60);swing(m,-1,-.4,.1,3);for(const q of btFoes())if(q.k==='wolf'){q.nt-=25;q.nt=Math.max(q.nt,clock+1);later(.3,()=>ftext(wx(q),wy(q)-26,'QUICKENED','#c8e0ff',.9,.9))}await btWait(.8)},
 pounce:(m,I)=>btBlow(m,m.next.h,I),flame:(m,I)=>btBlow(m,m.next.h,I,{c:[255,120,30],c2:[255,220,120],r:6,land:h=>{h.burn=Math.max(h.burn||0,2);btMark(h,'BURNING','#ff9a5a')}}),
 chomp:(m,I)=>btBlow(m,m.next.h,I),gulp:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btLate(h,40,'CHEWED')}),smash:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btLate(h,10,'SHAKEN')}),hurl:(m,I)=>btSweep(m,I,{sh:11,fx:()=>btRingOut(m,VFC.dust)}),
 // Snag
 shove:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btPushed(h,25,'SHOVED')}),
 toll:(m,I)=>btBlow(m,m.next.h,I,{land:h=>{const g=Math.min(inv.gold,5);if(g){inv.gold-=g;m.bag=(m.bag||0)+g;btMark(h,'-'+g+' GOLD','#ffd23a')}}}),
 weigh:async m=>{const S=BTL.st;btLook('back',m);swing(m,0,-1,.2,4);await btWait(.35);S.rocks=Math.min(3,S.rocks+1);S.shk=1;SFX.slam();shake(6);btGrille();ftext(wx(m),wy(m)-44,'AND THAT\'S FIFTY','#c8d842',1,1.1);await btWait(.8)},
 drop:(m,I)=>btSweep(m,I,{sh:12,snd:SFX.crash,fx:()=>btRingOut(m,VFC.steel)}),
 // Verek
 back:(m,I)=>btBlow(m,m.next.h,I),fist:(m,I)=>btBlow(m,m.next.h,I,{land:h=>btLate(h,60,'AN HOUR GONE','#7ae8ff')}),
 watch:async m=>{btLook('back',m,{w:410});SFX.roar();shake(6);swing(m,-1,0,.2,3);ftext(wx(m),wy(m)-60,'ON YOUR FEET','#7ae8ff',1,1.1);await btWait(.5);btCall(Math.random()<.5?'bandit':'slinger');await btWait(.6)},
 again:async m=>{btLook('foe',m);SFX.undo();flash('#7ae8ff',.35);btRingOut(m,[122,232,255],60);const d=Math.min(m.max-m.hp,Math.round(m.max*.14));m.hp+=d;ftext(wx(m),wy(m)-60,'+'+d,'#7ae8ff',1.3,1.2);btSay('TAKEN BACK','#7ae8ff','Break it next time, before he shuts his hand');await btWait(1)},
 // the Rot Mother
 crush:(m,I)=>btBlow(m,m.next.h,I),
 seed:async m=>{const S=BTL.st;btLook('back',m);jSq(m,.6);shake(5);for(const p of S.pods)if(!p.on){p.on=1;p.t=3;p.p&&rwLook(p.p,0);const[x,y]=[TX(p.x),FY(p.y)];vfDust(x,y,9,40,[150,90,120])}SFX.slam();btSay('PODS','#d8a0c0','Burst them before they open');await btWait(.9)},
 bloom:(m,I)=>btSweep(m,I,{sh:11,fx:()=>btRingOut(m,[200,190,160],90),land:h=>btPoison(h,3)})});
// a bite is not the word for what most of them do
// ---------- what hitting them is like ----------
{const f=hurtMon;hurtMon=function(m,d,crit,delay,o){const S=BTL.st,own=/burn|poison/.test((o&&o.src)||'');
  if(S&&m&&!m.dead&&m.k==='snag'&&S.rocks>0&&!own&&!m.open){const k=[1,.66,.33,0][S.rocks];S.shk=.7;const X=wx(m),Y=wy(m)-18;later((delay||0)+.02,()=>{tone(1300,.09,'square',.05,700);tone(2100,.05,'triangle',.04,1500,.03);burst(X-14,Y+6,'#dfe6ee',9,90,60,1,.35)});
    if(!k){ftext(X,Y-26,'CLANG','#dfe6ee',1.1,.9);if(!S.clang){S.clang=1;later(.7,()=>BTL.st===S&&btNote('His shield','It hangs from the same rope as the pan. <i>Knock a rock off</i> and it drops a little.',8))}return}d=Math.max(1,Math.round(d*k))}
  const b=m&&!m.dead&&S;const r=f.call(this,m,d,crit,delay,o);if(b&&m.dead&&m.bag){const g=m.bag;m.bag=0;inv.gold+=g;later(.5,()=>ftext(wx(m),wy(m)-30,'+'+g+' GOLD BACK','#ffd23a',1,1))}return r}}
// Verek's fist: shut again each time he has acted
{const f=btFoeTurn;btFoeTurn=async function(m){const S=BTL.st;if(m.k==='rotmother'){await btPodTick();if(!alive().length||m.dead)return}if(m.k==='baron'&&S.gate){await btGateTick();if(m.dead||!alive().length)return}await f(m);if(BTL.st===S&&m.k==='baron'&&!m.dead){if(m.wound)m._wd=0;else if(!m._wd)m._wd=1;else{m._wd=0;baronCharge(m)}}}}
// a slime comes apart; the halves come on
{const f=killMon;killMon=function(m,dl,o){if(!BTL.st||!m||m.dead||!m.split)return f.apply(this,arguments);m.split=0;const r=f.apply(this,arguments);later(.35,()=>{if(!BTL.st)return;for(let i=0;i<2;i++){const q=btCall('mslime');if(q){q.bt.x=m.bt.x;q.bt.y=m.bt.y+(i-.5)*.5;btGo(q,[q.bt.hx,q.bt.hy],.4,{keep:1,arc:22});q.hp=q.max=Math.max(2,Math.round(m.max*.34))}}});return r}}
// what each of the ones with names begins with
// health and attack of each, for him alone at the level he gets there
const BTBHP={snag:[96,11],rotmother:[190,11],baron:[230,12]};
const BTBOSS={ratking:'Keeper of this Knot',snag:'The toll is fifty',baron:'The last man off duty',rotmother:'Fire hurts her'};
{const f=btStage;btStage=function(o){const b=o.foes.find(m=>m.boss);const H=b&&BTBHP[b.k];if(H&&!b._hp){b._hp=1;b.hp=b.max=H[0];b.atk=H[1]}const S=f(o);S.spot=BTSPOT[S.arena]?{used:0}:null;if(b&&b.k==='snag'){S.rocks=BTH.rocks==null?3:BTH.rocks;TLS.n=S.rocks;btGrille()}if(b&&b.k==='baron'){b.wound=1;b.glow=1}
  if(b&&b.k==='rotmother'){S.pods=[{x:16,y:11,on:1,t:3},{x:16,y:19,on:1,t:4}]}else if(S.arena==='rot')S.pods=[{x:16,y:11,on:1,t:99}];for(const p of S.pods||[]){p.p=rtPut('btpod',p.x,p.y,{as:'btpod'+p.y,v:0,fy:p.y+.4});map[p.y][p.x]=0}S.prop=props.find(p=>p.kind==='btspot');return S}}
function btGrille(){const S=BTL.st;TLS.n=S.rocks;BTH.rocks=S.rocks;const p=props.find(q=>q.kind==='btgrille');if(p)rwLook(p,S.rocks)}
// ---------- spots: one thing in each place worth a turn ----------
// at: where he runs to. one: once a fight. b: only when that one is here. ok: whether it can be done now
const btAllHit=(h,d,src,o)=>{const S=BTL.st;S.wk=0;for(const m of btFoes()){if(o&&o.row!=null&&m.bt.r!==o.row&&!m.boss)continue;withP(h,()=>{const t=o&&o.tag?tagMult(m,o.tag):1;BTL.weak=t>1;hurtMon(m,Math.max(1,Math.round(d*t)),false,.02,{src});BTL.weak=0});if(!m.dead&&o&&o.each)o.each(m)}};
const btPow=()=>5+Math.round(leader().lv*.9);
const BTSPOT={
 meadow:[{k:'cart',n:'Let the cart go',ic:'🛞',d:'It rolls through the front line. Once.',one:1,at:[14,11],go:async h=>{const p=props.find(q=>q.kind==='wagon'),x0=p&&p.x,y0=p&&p.y;btLook('wide',null);SFX.whoosh();noise(.7,.08,300);if(p)await new Promise(r=>vfFx(.55,k=>{p.x=x0+(TX(17)-x0)*k*1.0;p.y=y0+(FY(18)-y0)*k;p.fy=(p.y/12)-.6;if(k>=.98&&r){r();r=null}}));SFX.crash();shake(10);btAllHit(h,btPow(),'cart',{row:0,tag:'blunt',each:m=>{m.nt+=25;btStruck(m,1)}});if(p)p.gone=1;if(p)p.bt=null}}],
 grove:[{k:'dial',n:'Turn the old dial',ic:'🕰',d:'All of them come round later. Once.',one:1,at:[15,13],go:async h=>{btLook('high',null);SFX.tick();await btWait(.5);flash('#e8c8ff',.25);if(SFX.rewind)SFX.rewind();for(const m of btFoes()){m.nt+=60;ftext(wx(m),wy(m)-26,'LATER','#d8b8ff',1,.9)}btRingOut(h,[216,184,255],90)}}],
 capwood:[{k:'cap',n:'Shake the great cap',ic:'🍄',d:'Spores on every one of them: poison. Once.',one:1,at:[13,10],go:async h=>{btLook('wide',null);SFX.slam();shake(6);for(const m of btFoes()){const[x,y]=vfE(m);vfFx(1,k=>vfGlow(x,y-50*(1-k),16,14+18*k,[150,230,140],.6*(1-k)));later(.3,()=>{if(!m.dead){m.poison=Math.max(m.poison||0,4);ftext(wx(m),wy(m)-26,'POISON','#a8e05a',1,.8)}})}await btWait(.5)}}],
 yard:[{k:'coals',n:'Kick over the coals',ic:'🔥',d:'The front line burns. Once.',one:1,at:[12,10],go:async h=>{SFX.fire();shake(5);btLook('wide',null);btAllHit(h,3,'coals',{row:0,tag:'fire',each:m=>{setBurn(m,3);vfx.flask(m.x,m.y)}})}}],
 rot:[{k:'pod',n:'Burst a pod',ic:'🫧',d:'It goes off in their faces. Left alone, it opens.',ok:S=>S.pods.some(p=>p.on),at:S=>{const p=btPodOf(S);return[p.x-1,p.y+(p.y<15?1:-1)]},go:async h=>{const S=BTL.st,p=btPodOf(S);btPodPop(p);btAllHit(h,btPow()*.8,'pod',{each:m=>{btStruck(m,m.boss?2:1)}})}}],
 toll:[{k:'rock',b:'snag',n:'Knock a rock off',ic:'🪨',d:'His shield hangs from the same rope. It drops a little.',t:50,ok:S=>S.rocks>0,at:[16,12],go:async h=>{const S=BTL.st;S.rocks--;S.shk=1;SFX.crash();shake(6);burst(TX(17),TY(11),'#aaa69a',16,120,90);btGrille();const m=S.boss;if(!S.rocks&&m&&!m.dead){await btWait(.25);SFX.slam();ftext(wx(m),wy(m)-44,'MY SHIELD!','#c8d842',1.1,1.2);if(m.wind)btBreak(m);else{m.open=2;m.nt=Math.max(m.nt,clock)+40;btPip(m);btFace12(2,'Shield down',m)}}else ftext(wx(m),wy(m)-44,'LEAVE THOSE!','#c8d842',1,1)}},
  {k:'chain',b:'',n:'Slip the chain',ic:'⛓',d:'The floor tips. The front line goes sliding back. Once.',one:1,at:[15,11],go:async h=>{btLook('wide',null);SFX.crash();shake(12);await btWait(.15);for(const m of btFoes().filter(q=>q.bt.r===0))withP(h,()=>btShove(m))}}],
 hall:[{k:'gate',n:'Push the old gate',ic:'🚪',d:'Hits them, then us, then them.',t:50,ok:S=>!S.gate,at:[14,12],go:async h=>{const S=BTL.st;S.gate={n:3,side:1};tone(70,.5,'sawtooth',.06,48);noise(.3,.05,300);shake(2);btSay('THE GATE SWINGS','#e8d0a0','Theirs first');const p=props.find(q=>q.kind==='kpgate');if(p)rwLook(p,1);if(!S.boss||S.boss.k!=='baron'){await btWait(.5);await btGateTick()}}}]};
const btPodOf=S=>S.pods.filter(p=>p.on).sort((a,b)=>a.t-b.t)[0];
function btPodPop(p){p.on=0;p.p&&rwLook(p.p,2);const x=TX(p.x),y=FY(p.y);SFX.boom?SFX.boom():SFX.crash();shake(6);vfSpray('chip',vfN(18),x,y,16,{v0:50,v:180,up0:50,up:190,g:420,l0:.4,l:.9,c:[[216,106,154],[150,70,110]],s0:1.6,s:4,bn:.3});vfFx(.6,k=>vfGlow(x,y,18,20+40*k,[230,150,190],.7*(1-k)))}
// left alone, a pod opens, and what was in it gets up
async function btPodTick(){const S=BTL.st;for(const p of S.pods||[])if(p.on){p.t--;if(p.p&&p.t===1)rwLook(p.p,1);if(p.t<=0){btLook('back',S.boss);btPodPop(p);const q=btCall(Math.random()<.5?'spore':'mslime');if(q){q.bt.x=p.x;q.bt.y=p.y;btGo(q,[q.bt.hx,q.bt.hy],.5,{keep:1,arc:20})}ftext(TX(p.x),TY(p.y)-20,'IT OPENS','#ff9ac0',1,1);await btWait(.7)}}}
// the gate comes down on one side and leans to the other. It does not care whose side it is
async function btGateTick(){const S=BTL.st,g=S.gate;if(!g)return;const p=props.find(q=>q.kind==='kpgate');btLook('wide',null);if(p)rwLook(p,g.side>0?2:1);SFX.slam();shake(8);hitstop(.06);await btWait(.12);if(g.side>0)btAllHit(leader(),btPow()+3,'gate',{row:0});else for(const h of alive())withP(h,()=>hurtP(4*(h.bt.guard?.5:1),null,{raw:1,src:'the old gate'}));g.side=-g.side;if(--g.n<=0){S.gate=null;if(p)later(.5,()=>rwLook(p,0))}await btWait(.55)}
const btSpots=()=>{const S=BTL.st;return S&&S.spot?(BTSPOT[S.arena]||[]).filter(q=>!(q.b!=null&&q.b!==(S.boss&&!S.boss.dead?S.boss.k:''))&&!(q.one&&S.spot.used)):[]};
const btSpotAt=q=>typeof q.at==='function'?q.at(BTL.st):q.at;
const btSpotOk=q=>!q.ok||!!q.ok(BTL.st);
BTORD.spot={t:(h,c)=>{const q=btSpots()[c.i];return q&&q.t||70},async go(h,c){const S=BTL.st,q=btSpots()[c.i];if(!q||!btSpotOk(q))return;btSay(q.n,'#f4e6c4');const at=btSpotAt(q);btLook('side',h);await btGo(h,at,.42);swing(h,0,-1,.25,4);await btWait(.16);if(q.one)S.spot.used=1;await q.go(h);await btWait(.35);if(BTL.st===S&&!h.down)await btHome(h)}};
// where it is, on the floor
C6.gr.push(()=>{const S=BTL.st;if(!S||S.phase!=='choose'||!btHere()||BTL.bot)return;const L=btSpots();if(!L.length)return;const c=btU.cmds&&btU.cmds[btU.sel],on=c&&c.k==='spot';ctx.save();L.forEach((q,i)=>{if(!btSpotOk(q))return;const a=btSpotAt(q),x=TX(a[0]),y=FY(a[1])-2,hot=on&&c.i===i;if(hot){btSights(x,y,17,'#8ae8ff','rgba(90,200,255,',1);btArrow(btSpot(S.who||P),[x,y],'#8ae8ff')}else{const k=.5+.5*Math.sin(T*2.4);ctx.globalCompositeOperation='lighter';btRingOn(x,y,9+k*3,'#6ac8e8',1.6,.35+.3*k);ctx.globalCompositeOperation='source-over'}});ctx.restore()});
// ---------- things that stand in the fight ----------
ktMore({
 btpod:{n:'The Rot: a pod',g:'Battle stages',big:1,vs:3,f(M,{x,z,v}){const c=z-12;M.vx=[[x-16,40,c-14],[x+16,0,c+14]];b3Prism(M,'bt_root',x,c,16,9,0,7);if(v===2){for(let i=0;i<7;i++){const a=i*.9,q=[x+Math.cos(a)*9,c+Math.sin(a)*9];p3Beam(M,'bt_plush',[q[0],5,q[1]],[q[0]+Math.cos(a)*9,15,q[1]+Math.sin(a)*9],5)}return}const s=v?1.35:1;b3Prism(M,'bt_plush',x,c,7*s,14*s,6,18*s,{sh:1.3});b3Prism(M,'bt_plush',x,c,14*s,5*s,18*s,30*s,{sh:1.5});for(let i=0;i<5;i++){const a=i*1.256;p3Beam(M,'bt_root',[x+Math.cos(a)*14,0,c+Math.sin(a)*14],[x+Math.cos(a)*9*s,24*s,c+Math.sin(a)*9*s],4)}if(v)kglow(M,x,20,c)}},
 btgrille:{n:'The toll: his shield',g:'Battle stages',big:1,vs:4,f(M,{x,z,v}){const c=z-12,H=[3,20,37,54][v];M.vx=[[x-4,H,c-30],[x+4,0,c+30]];for(let i=-3;i<=3;i++)kbx(M,'p_iron',x,c+i*8,2.6,2.6,0,H);for(const h of[H-4,H*.5])if(h>2)kbx(M,'p_iron',x,c,3.6,54,h,h+4);kbx(M,'stoneD',x,c,8,58,-2,2)}}});
