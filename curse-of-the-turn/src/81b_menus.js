// ================= menus: one cursor for every list =================
// Whatever list is on top (dialogue answers, level-up cards, the pause menu, the fallen screen) has one gold cursor.
// Arrow keys or WASD move it, Enter or Space picks, and the mouse moves the same cursor, so keys and mouse never disagree.
const NAV={list:null,i:0,t:0};
const navOn=id=>$(id).classList.contains('on');
function navList(){
  if(navOn('end'))return[...$('endBox').querySelectorAll('button')];
  if(navOn('perks'))return[...$('cards').querySelectorAll('.card')];
  if(dlg)return dlgDone?[...$('dlgO').querySelectorAll('.dopt')]:null;
  if(panelTab==='menu')return[...$('pbox').querySelectorAll('.mrow:not([disabled]),.vol')];
  return null}
// mark item i of the list on top; keep the place when the same list is redrawn
function navSet(list,i,keep,still){if(!list||!list.length){NAV.list=null;return}
  if(keep&&NAV.list&&NAV.list.length===list.length)i=NAV.i;NAV.list=list;NAV.i=(i+list.length)%list.length;NAV.t=performance.now();
  list.forEach((b,j)=>b.classList.toggle('nav',j===NAV.i));const b=list[NAV.i];if(b&&b.scrollIntoView&&!keep&&!still)b.scrollIntoView({block:'nearest'})}
function navFresh(keep){const L=navList();if(L)navSet(L,0,keep)}
function navMove(d){const L=navList();if(!L||!L.length)return false;const same=NAV.list&&NAV.list.length===L.length&&NAV.list.every((b,j)=>b===L[j]);
  navSet(L,same?NAV.i+d:0);try{SFX.tick()}catch(e){}return true}
function navPick(){const L=navList();if(!L||!L.length)return false;const same=NAV.list&&NAV.list.length===L.length&&NAV.list[0]===L[0];const b=L[same?NAV.i:0];
  if(!b||b.classList.contains('vol'))return false;b.click();return true}
// a volume row under the cursor: left and right change it by a tenth
function navSlide(d){const b=NAV.list&&NAV.list[NAV.i];if(!b||!b.classList.contains('vol')||!b.isConnected)return false;const r=b.querySelector('input');
  r.value=Math.max(0,Math.min(100,+r.value+d*10));r.dispatchEvent(new Event('input'));return true}
// the mouse moves the same cursor
document.addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('.dopt,.card,#endBox button,.mrow,.vol');if(!t)return;const L=navList();if(!L)return;const i=L.indexOf(t);if(i>=0&&!(NAV.list&&NAV.list[NAV.i]===t))navSet(L,i,false,true)});
// the panel's tabs, in order, for left and right
const PANEL_TABS=['journal','party','jobs','map','menu'];
function panelStep(d){const i=PANEL_TABS.indexOf(panelTab);panelTab=PANEL_TABS[(i+d+PANEL_TABS.length)%PANEL_TABS.length];try{SFX.tick()}catch(e){}drawPanel()}

// ================= the 2D-HD light on the menus =================
// While a window is open, soft motes of light drift up through the blurred world behind it (drawn on a canvas set
// into that window's backdrop), and the glass of the window is lit by a lamp that follows the pointer.
const HDFX={cv:null,g:null,host:null,p:[],last:0,raf:0};
function hdfxHost(){for(const id of['end','perks','create','panel'])if(navOn(id))return $(id);return null}
function hdfxTick(t){HDFX.raf=0;const host=hdfxHost();if(!host){if(HDFX.cv&&HDFX.cv.parentNode)HDFX.cv.remove();HDFX.host=null;return}
  if(!HDFX.cv){HDFX.cv=document.createElement('canvas');HDFX.cv.className='hdfx';HDFX.g=HDFX.cv.getContext('2d')}
  if(HDFX.host!==host){host.insertBefore(HDFX.cv,host.firstChild);HDFX.host=host;HDFX.p=[]}
  const c=HDFX.cv,W=Math.ceil(innerWidth/2),H=Math.ceil(innerHeight/2);if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  const dt=Math.min(.05,(t-(HDFX.last||t))/1000);HDFX.last=t;const g=HDFX.g,P=HDFX.p,grey=host.id==='end';
  while(P.length<46)P.push({x:Math.random()*W,y:Math.random()*H,v:6+Math.random()*16,r:.6+Math.random()*1.8,ph:Math.random()*6.3,a:.25+Math.random()*.6});
  g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  for(const m of P){m.y-=m.v*dt;m.ph+=dt*1.3;m.x+=Math.sin(m.ph)*6*dt;if(m.y<-8){m.y=H+8;m.x=Math.random()*W}
    const tw=.55+.45*Math.sin(m.ph*2.1),a=m.a*tw*Math.min(1,(H-m.y)/60),r=m.r*3;
    const gr=g.createRadialGradient(m.x,m.y,0,m.x,m.y,r);gr.addColorStop(0,grey?'rgba(220,210,230,'+a+')':'rgba(255,226,160,'+a+')');gr.addColorStop(1,'rgba(255,200,120,0)');
    g.fillStyle=gr;g.fillRect(m.x-r,m.y-r,r*2,r*2)}
  g.globalCompositeOperation='source-over';HDFX.raf=requestAnimationFrame(hdfxTick)}
function hdfxWake(){if(!HDFX.raf)HDFX.raf=requestAnimationFrame(hdfxTick)}
new MutationObserver(hdfxWake).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']});
// the lamp: the pointer's place inside a window, as --lx/--ly on that window
document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.box,#dlg,.card');if(!b)return;const r=b.getBoundingClientRect();
  b.style.setProperty('--lx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');b.style.setProperty('--ly',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
  if(b.classList.contains('card')){const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform='translateY(-10px) scale(1.04) rotateY('+(x*14).toFixed(1)+'deg) rotateX('+(-y*12).toFixed(1)+'deg)'}},{passive:true});
document.addEventListener('pointerout',e=>{const b=e.target.closest&&e.target.closest('.card');if(b&&!b.contains(e.relatedTarget))b.style.transform=''},{passive:true});
