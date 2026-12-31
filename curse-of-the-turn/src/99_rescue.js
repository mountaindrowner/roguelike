// ================= when the picture is lost =================
// A phone short of memory takes things back from a page: first the graphics chip (90c_bld3d.js gets that back by itself), and at
// worst every picture the page has painted. Nothing says so. The menus go on and the world is empty. The same is left behind if a
// place fails to build. Then the only sound thing is to start the page afresh, so the game does it for him: it keeps where he is,
// starts again, and goes straight back in. If that did not help within the last minute it says so instead of trying forever.
const RSC={bad:0,on:false,t:0,mark:null,eye:null,odd:0,sees:false};
// a picture that is never drawn on again, big enough to be kept where the others are kept. Gone from here is gone everywhere
function rscMark(){const c=document.createElement('canvas');c.width=c.height=300;const g=c.getContext('2d');if(!g)return;g.fillStyle='#fff';g.fillRect(0,0,300,300);RSC.mark=c;const e=document.createElement('canvas');e.width=e.height=1;RSC.eye=e.getContext('2d',{willReadFrequently:true})}
function rscBlank(){const g=RSC.eye;if(!RSC.mark||!g)return false;g.clearRect(0,0,1,1);g.drawImage(RSC.mark,150,150,1,1,0,0,1,1);return g.getImageData(0,0,1,1).data[3]<128}
// some browsers lie about what a picture holds, to keep a page from telling people apart. Where the eye cannot be trusted it stays shut
rscMark();{let ok=!!RSC.mark&&!!RSC.eye;for(let i=0;ok&&i<8;i++){if(rscBlank()||rscFull())ok=false;else{RSC.eye.clearRect(0,0,1,1);if(RSC.eye.getImageData(0,0,1,1).data[3]!==0)ok=false}}RSC.sees=ok}
// can a new picture still be had?
function rscFull(){const c=document.createElement('canvas');c.width=c.height=300;const g=c.getContext('2d');if(!g)return true;g.fillRect(0,0,1,1);const e=RSC.eye;e.clearRect(0,0,1,1);e.drawImage(c,0,0,1,1,0,0,1,1);const no=e.getImageData(0,0,1,1).data[3]<128;c.width=c.height=0;return no}
function rscWatch(t){if(RSC.on||!RSC.sees||t<RSC.t||document.hidden)return;if(!rscBlank()&&!rscFull()){RSC.t=t+6000;RSC.odd=0;return}
  RSC.t=t+700;if(++RSC.odd>1)rescue('the pictures are gone')}// twice running, to be sure
document.addEventListener('visibilitychange',()=>{if(!document.hidden)RSC.t=performance.now()+600});
// a frame that fails now and then is nothing; two seconds of nothing else is
function rscBad(e){const t=performance.now();if(!RSC.bad++)RSC.t0=t;if(RSC.bad>20&&t-RSC.t0>2000)rescue(e&&e.message)}
// where he is, kept as at any door. Out of a Knot he is put back at its mouth, with all he found
function rscSave(id,at){try{if(state!=='play'||!P||!cur)return state==='title';const s0=JSON.parse(saveData());let to=id||cur.id,a=at||s0.at;
    if(String(to).includes('#')||MAPS[to]&&MAPS[to].hole){if(WND)windStrip();const r=holeRet||{map:'road',x:12,y:30};to=r.map;a=[r.x,r.y]}
    const s=JSON.parse(saveData());s.cur=to;s.at=a;for(const h of s.party)if(h.hp<1)h.hp=1;const o=JSON.stringify(s);localStorage.setItem(SAVE_KEY,o);return localStorage.getItem(SAVE_KEY)===o}catch(e){console.warn(e);return false}}
function rescue(why,id,at){if(RSC.on)return;RSC.on=true;console.warn('starting afresh:',why);const kept=rscSave(id,at);let again=true;
  try{again=Date.now()-(+localStorage.getItem('cott_rsc')||0)<60000;localStorage.setItem('cott_rsc',Date.now());if(kept&&!again&&state!=='title')localStorage.setItem('cott_rsc_go','1')}catch(e){}
  if(kept&&!again){rscCard('One moment','The picture was lost. Picking it up again.');setTimeout(()=>location.reload(),500)}
  else rscCard('The picture was lost',kept?'Your game is saved. Close this page and open it again.':'Close this page and open it again.')}
function rscCard(t,s){const e=document.createElement('div');e.id='rsc';e.style.cssText='position:fixed;inset:0;z-index:99;background:#0b0810;color:#ffd877;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:24px;font:22px Georgia,serif';const a=document.createElement('div'),b=document.createElement('div');a.textContent=t;b.textContent=s;b.style.cssText='font-size:15px;color:#cbb8a0';e.append(a,b);document.body.appendChild(e)}
// a place that fails to build is not left half built
{const f=loadMap;loadMap=function(id,at){try{return f.apply(this,arguments)}catch(e){console.error(e);if(state==='play'&&MAPS[id])rescue('cannot build '+id+': '+(e&&e.message),id,at);throw e}}}
// started afresh: straight back in
{let go=false;try{go=localStorage.getItem('cott_rsc_go')==='1';localStorage.removeItem('cott_rsc_go')}catch(e){}
  if(go)setTimeout(()=>{if(state==='title')loadGame()},300)}
// a room whose floor is not all on one level (its row in RMSET has `lv`)
for(const id in RMSET)if(RMSET[id].lv)MAPS[id].rise=rmRise;
