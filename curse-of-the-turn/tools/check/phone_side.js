// A phone held sideways (and upright): no button may sit on another, and none may be cut off.
//   node phone_side.js [0|1|2]   one third of the sizes, or all of them, three at a time (needs the game served on 8771)
const H=require('./H.js');
const S=[[844,390],[740,360],[667,375],[932,430],[390,844],[1024,768],[568,320]];
const part=process.argv[2],Q=S.filter((_,i)=>part==null||i%3==part);
const one=([w,h2])=>H.run('side'+w+'x'+h2,async h=>{
 await h.start('','town',[31,21]);await h.clean();
 for(const mode of ['walk','fight']){
  if(mode==='fight'){await h.go('road',[20,20]);await h.say([]);await h.ev(()=>{P.hp=P.max;for(const d of[[2,0],[-2,0],[0,2],[3,1]]){const m=spawn('rat',P.x+d[0],P.y+d[1]);m.awake=true;m.hp=m.max=60}if(!combat)startCombat()});await h.sleep(2600)}
  const r=await h.ev(()=>{const W=innerWidth,HH=innerHeight;const L=[...document.querySelectorAll('#pad button,#dock button,#abil .ab,#abil button,#mute,#hud .pnl,.pm,#res,#mini,#map,#order,#quest')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed').map(e=>{const q=e.getBoundingClientRect();return{n:(e.id||(e.parentElement.id+':'+(e.title||e.dataset.k||e.textContent.trim().slice(0,8)))),q,e}}).filter(o=>o.q.width>4&&o.q.height>4&&getComputedStyle(o.e).visibility!=='hidden'&&getComputedStyle(o.e).display!=='none');
   const bad=[];for(const a of L)if(a.q.left<-1||a.q.top<-1||a.q.right>W+1||a.q.bottom>HH+1)bad.push('CUT '+a.n+' '+[a.q.left,a.q.top,a.q.right,a.q.bottom].map(Math.round));
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.e.contains(b.e)||b.e.contains(a.e))continue;const x=Math.min(a.q.right,b.q.right)-Math.max(a.q.left,b.q.left),y=Math.min(a.q.bottom,b.q.bottom)-Math.max(a.q.top,b.q.top);if(x>2&&y>2)bad.push(a.n+' x '+b.n+' '+Math.round(x)+'/'+Math.round(y))}return{n:L.length,bad}});
  h.log(mode,r.n,r.bad.length?'!! '+r.bad.join(' | '):'clear');await h.shot(mode);}
},{ctx:{viewport:{width:w,height:h2},hasTouch:w<1200,isMobile:w<1200},quiet:1,max:75000});
Promise.all([0,1,2].map(async()=>{while(Q.length)await one(Q.shift())}));
