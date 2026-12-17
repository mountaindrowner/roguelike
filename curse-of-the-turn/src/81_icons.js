// ---------- pixel icons: every emoji in the UI is swapped for a sprite from the icon atlas ----------
// ICO_KEYS (80a_icodata.js) lists the glyphs in atlas order, ICO_COLS per row, 32px cells.
// The swap runs on any HTML the game writes, so data like i:'🔥' stays as it is.
const ICO_IDX={};ICO_KEYS.forEach((k,i)=>{ICO_IDX[k]=i});
const ICO_RE=new RegExp('('+ICO_KEYS.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length).join('|')+')\\uFE0F?','gu');
function icoEl(k){const i=ICO_IDX[k],e=document.createElement('em');e.className='ico';e.setAttribute('aria-label',k);
  e.style.cssText='--c:'+(i%ICO_COLS)+';--r:'+Math.floor(i/ICO_COLS);return e}
function icoNode(t){const s=t.nodeValue;ICO_RE.lastIndex=0;if(!ICO_RE.test(s))return;const p=t.parentNode;
  if(!p||/^(SCRIPT|STYLE|TEXTAREA|TITLE|OPTION)$/.test(p.nodeName))return;
  const f=document.createDocumentFragment();let last=0;ICO_RE.lastIndex=0;let m;
  while((m=ICO_RE.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));f.appendChild(icoEl(m[1]));last=m.index+m[0].length}
  if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));p.replaceChild(f,t)}
function icoSwap(root){if(root.nodeType===3){icoNode(root);return}if(root.nodeType!==1)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ts=[];let n;while((n=w.nextNode()))ts.push(n);ts.forEach(icoNode)}
(function(){const st=document.createElement('style');st.textContent=
  'em.ico{--s:16px;display:inline-block!important;width:var(--s);height:var(--s);vertical-align:-3px;background:url('+ICO_SRC+') no-repeat;'+
  'background-size:calc(var(--s)*'+ICO_COLS+') auto;background-position:calc(var(--s)*var(--c)*-1) calc(var(--s)*var(--r)*-1);image-rendering:pixelated;font-style:normal}'+
  '#abil .ab .i .ico,.abd .i .ico,.gslot .gi .ico,#pad button .ico{--s:32px;vertical-align:middle}'+
  '#abil .ab.mini .i .ico,.abchip .i .ico,#dock button .ico,.tab.x .ico{--s:32px;vertical-align:middle}'+
  '.card .ic .ico{--s:64px;vertical-align:middle}#targ b .ico,.pk .ico{--s:16px}'+
  '@media (max-width:700px){.card .ic .ico{--s:48px}#abil .ab.mini .i .ico,#dock button .ico{--s:24px}}';
  document.head.appendChild(st);
  icoSwap(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')icoNode(m.target);else m.addedNodes.forEach(icoSwap)}})
    .observe(document.body,{childList:true,subtree:true,characterData:true})})();
