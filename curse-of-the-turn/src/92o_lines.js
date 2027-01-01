// ================= the new battles: a front line and a back line, for both sides =================
// FRONT  Blades reach it, and blades reach from it. Whoever stands here fills his own bar half again as fast (92p_specials.js).
// BACK   While somebody stands in front of him a blade cannot get at him. What does get there (arrows, spit, a leap) lands a quarter softer. His own blade does half.
// The same for them as for us. With nobody in front, the back line is the front line.
// Some big blows come down on one line and not the other. It is named while it gathers, so there is time to walk out of it.
const BTHL=[[[12,12.7],[12.6,15],[12,17.3]],[[8.9,12.9],[8.5,15],[8.9,17.1]]],BTSOFT=.75,BTHALF=.5;
const btKit=h=>h.cid?h.hid:h.job;
const BTLJOB={fighter:0,rogue:0,ranger:1,tiefling:1,dwarf:1,orc:0,gnome:1,firbolg:0};
const btHAt=(r,c)=>party.find(h=>h.bt&&!h.down&&h.bt.r===r&&h.bt.c===c);
const btHFree=(r,c)=>{for(const k of[c==null?1:c,1,0,2])if(!btHAt(r,k))return k;return-1};
const btHFront=()=>alive().filter(h=>h.bt&&h.bt.r===0);
const btOpenTo=h=>!h.bt||h.bt.r!==1||!btHFront().length;// can a blade get at him?
const btOver=(m,I)=>!!(I&&(I.far||I.over))||m.k==='bat';// goes over the top of whoever is in front
const btLineOf=h=>h.line!=null?h.line:BTLJOB[btKit(h)]||0;
function btLineUp(h,r){let c=btHFree(r);if(c<0){r=1-r;c=btHFree(r)}h.bt.r=r;h.bt.c=Math.max(0,c);[h.bt.hx,h.bt.hy]=BTHL[r][h.bt.c];h.bt.x=h.bt.hx;h.bt.y=h.bt.hy;h.rx=h.bt.x;h.ry=h.bt.y;h.x=Math.round(h.rx);h.y=Math.round(h.ry)}
{const f=btStage;btStage=function(o){const S=f.apply(this,arguments);for(const h of alive())if(h.bt)delete h.bt.r;for(const h of alive())if(h.bt)btLineUp(h,BTF.on?0:btLineOf(h));btAimAgain();return S}}
// ---------- who they can get at ----------
{const f=btPick;btPick=function(m,I){const L=alive(),g=L.find(h=>h.bt.guard&&h.job==='fighter');if(g||!m||btOver(m,I))return g||f();const Q=L.filter(btOpenTo);return Q[Math.floor(Math.random()*Q.length)]||f()}}
// somebody has changed lines: whoever meant to walk up to him walks up to somebody else
function btAimAgain(){if(!BTL.st)return;for(const m of btFoes()){const n=m.next;if(n&&n.h&&(n.h.down||!btOpenTo(n.h)&&!btOver(m,BTI[n.k])))n.h=btPick(m,BTI[n.k])}}
// ---------- blows that fall on one line ----------
for(const k of['hurl','drop','quake'])BTI[k].row=1;BTI.rain.row=2;BTI.pounce.over=1;
const BTLN=['front line','back line'];
// where most of them stand; if it is even, a pound falls in front and arrows fall behind
function btRowFor(k){const n=btHFront().length,b=alive().length-n;return n===b?BTI[k].row-1:n>b?0:1}
{const f=btPlan;btPlan=function(m){f(m);if(m.next&&BTI[m.next.k]&&BTI[m.next.k].row)m.next.row=btRowFor(m.next.k)}}
{const f=btGather;btGather=function(m){const k=m.wind&&m.wind.k;if(m.next&&BTI[k]&&BTI[k].row){m.next.row=btRowFor(k);for(const h of alive())h.bt.was=h.bt.r}return f(m)}}
// who is standing in it. Out of it on purpose is worth an hour
const btInRow=m=>{const r=m.next&&m.next.row;return r==null?alive():alive().filter(h=>h.bt.r===r)};
function btClear(m){const r=m.next&&m.next.row;if(r==null)return;for(const h of alive())if(h.bt.r!==r){const s=h.bt.was===r;ftext(wx(h),wy(h)-28,s?'STEPPED CLEAR':'CLEAR','#bcd8ff',s?1:.8,.9);if(s){h.bt.was=null;btFace12(1,'Stepped clear',h)}}}
// ---------- knocked out of the front line ----------
// to: he is thrown a line back, if there is room behind him; if not, he only comes round later
function btPushed(h,n,t){if(!h.bt||h.down)return;const c=h.bt.r===0&&!(h.ps&&h.ps.movement==='surefoot')&&h.hid!=='dwarf'&&!h.bt.guard?btHFree(1,h.bt.c):-1;if(c<0)return btLate(h,n,t||'KNOCKED BACK');h.bt.r=1;h.bt.c=c;[h.bt.hx,h.bt.hy]=BTHL[1][c];h.nt+=Math.min(n,10);btGo(h,[h.bt.hx,h.bt.hy],.24,{slide:1});vfDust(...vfE(h),6,46);SFX.slam();btMark(h,'TO THE BACK LINE','#ffb040');later(.3,btAimAgain);btTeach()}
// ---------- what it does to a blow ----------
// full: this one is in among them, and no line softens it
{const f=calcDmg;calcDmg=function(m,b,tag){const k=BTL.st&&m&&m.bt&&m.bt.r===1&&!m.boss&&P.hero&&!BTL.full&&btFront().length?BTSOFT:1;return Math.max(1,Math.round(f(m,b,tag)*k))}}
const btNear=(h,V)=>V===BTV.atk?!wpnRanged(h):!!V.near;
{const f=btMult;btMult=function(h,V){return f(h,V)*(h.bt&&h.bt.r===1&&btNear(h,V)?BTHALF:1)}}
{const f=btGuess;btGuess=function(h,V,m,i){const b=BTL.full;BTL.full=V.behind||V.full;try{return f(h,V,m,i)}finally{BTL.full=b}}}
{const f=btLand;btLand=function(h,V,M,g){const b=BTL.full;BTL.full=V.behind||V.full;try{return f(h,V,M,g)}finally{BTL.full=b}}}
// ---------- the order ----------
BTORD.line={t:()=>40,async go(h){const r=1-h.bt.r;let c=btHFree(r,h.bt.c);if(c<0){c=h.bt.c;const q=btHAt(r,c);q.bt.r=1-r;[q.bt.hx,q.bt.hy]=BTHL[1-r][c];btGo(q,[q.bt.hx,q.bt.hy],.34,{keep:1})}
 h.bt.r=r;h.bt.c=c;h.line=r;[h.bt.hx,h.bt.hy]=BTHL[r][c];SFX.step&&SFX.step();await btGo(h,[h.bt.hx,h.bt.hy],.34,{keep:1,arc:r?10:0});btTurn(h);ftext(wx(h),wy(h)-32,r?'BACK LINE':'FRONT LINE',r?'#b8c4ea':'#ffd68a',1,.8);btAimAgain();btTeach();await btWait(.15)}};
function btTeach(){if(flags.bt_line||BTL.bot||BTF.on)return;flags.bt_line=1;btNote('Front and back','While a friend stands <i>in front</i>, blades cannot reach the <i>back line</i>, and arrows land softer there. A blade swung from the back does half.',11)}
// the first time there is a choice to make about it
{const f=btHeroTurn;btHeroTurn=function(h){if(!flags.bt_line&&!BTL.bot&&!BTF.on&&BTL.st.turns>3&&(party.length>1||btFoes().some(m=>m.wind&&m.next&&m.next.row!=null)))btTeach();return f(h)}}
// ---------- on the floor: their names, and the one that is about to be hit ----------
const btLerp=(A,B,k)=>[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k];
// r: front or back. us: our side. The name lies at the near end of each line (our back line's at the far end: the near one is under the plates), the right way up for whoever is looking
function btLineDraw(L,r,us,al){const X=c=>TX(c[0]),Y=c=>FY(c[1])-2,col=r?'#8a9ac8':'#e8b86a';L=L.slice().sort((a,b)=>a[1]-b[1]);ctx.strokeStyle=col;ctx.lineWidth=1.4;ctx.globalAlpha=al*.55;ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(X(L[0]),Y(L[0]));ctx.quadraticCurveTo(X(L[1])*2-(X(L[0])+X(L[2]))/2,Y(L[1]),X(L[2]),Y(L[2]));ctx.stroke();ctx.setLineDash([]);for(const c of L)btRingOn(X(c),Y(c),15,col,1.4,al*.7);
 const e=us&&r?-1:1,c=L[e<0?0:2],s=us?(r?.75:-.35):r?-1:0;ctx.save();ctx.translate(X(c)+C3.si*30*e+C3.co*30*s,Y(c)+C3.co*15*e-C3.si*15*s);ctx.scale(1,.5);ctx.rotate(Math.atan2(-C3.si,C3.co));ctx.globalAlpha=al*.95;const q=btRowPic(r);ctx.drawImage(q,0,0,q.width,q.height,-q.width/6.4,-q.height*.2,q.width/3.2,q.height*.46);ctx.restore()}
btPlaces=function(al){const A=BTL.st.A;for(const r of[0,1]){btLineDraw(A.foe[r],r,0,al);btLineDraw(BTHL[r],r,1,al)}};
// the line something is about to come down on: it burns along its whole length
C6.gr.push(()=>{const S=BTL.st;if(!S||!btHere()||S.hour||BTL.bot&&!BTL.show||!/choose|cue|foe|act/.test(S.phase))return;const R=new Set(btFoes().filter(m=>m.wind&&m.next&&m.next.row!=null).map(m=>m.next.row));if(!R.size)return;ctx.save();
 for(const r of R){const L=BTHL[r],q=.5+.5*Math.sin(T*5),P_=L.map(c=>[TX(c[0]),FY(c[1])-2]),a=btLerp(P_[1],P_[0],1.28),b=btLerp(P_[1],P_[2],1.28);ctx.lineCap='round';for(const[w,o]of[[46,.13+.1*q],[30,.16+.12*q],[3,.0]]){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=o;ctx.strokeStyle='#ff4a2a';ctx.lineWidth=w*.75;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(P_[1][0]*2-(a[0]+b[0])/2,P_[1][1],b[0],b[1]);ctx.stroke()}
  ctx.globalCompositeOperation='source-over';for(const s of[-1,1]){ctx.globalAlpha=.75;ctx.strokeStyle='#ff7a5a';ctx.lineWidth=1.8;ctx.setLineDash([9,6]);ctx.lineDashOffset=-T*16*s;ctx.beginPath();ctx.moveTo(a[0]+17*s,a[1]);ctx.quadraticCurveTo(P_[1][0]*2-(a[0]+b[0])/2+17*s,P_[1][1],b[0]+17*s,b[1]);ctx.stroke()}ctx.setLineDash([])}
 ctx.restore()});
