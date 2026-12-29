// ================= Voices =================
// Who is voiced is decided in voice/cast.json: main characters, vendors, quest givers and the narration.
// People who are only there for colour have no voice and stay as text.
// Every recorded line is one small file, voice/<voice>/<key>.mp3, found by who says it and the exact words.
// A line that is rewritten falls silent until it is recorded again (tools/voice.py lists those).
// VCD (src/03v_vcdata.js) is written by tools/voice.py:  w: speaker id -> voice,  k: key -> [voice index, seconds, place index]
const VC={bytes:{},buf:{},cur:null,node:null,rate:0,until:0,bus:null,rec:typeof window!=='undefined'&&window.VCREC?[]:null,duck:1,fx:{},fxAt:0};
if(SND.vox==null)SND.vox=1;
const vcNorm=t=>String(t).replace(/\*/g,'').replace(/\s+/g,' ').trim();
function vcKey(voice,text){const b=new TextEncoder().encode(voice+'|'+vcNorm(text));let h=0x811c9dc5;for(let i=0;i<b.length;i++){h^=b[i];h=Math.imul(h,0x01000193)>>>0}return('0000000'+h.toString(16)).slice(-8)}
const vcVoice=who=>typeof VCD!=='undefined'&&VCD.w[who]||null;
const vcFile=(key,e)=>'voice/'+VCD.v[e[0]]+'/'+key+'.mp3';
function vcBus(){if(!AC)return null;if(!VC.bus){VC.bus=AC.createGain();VC.bus.gain.value=SND.vox;VC.bus.connect(master)}return VC.bus}
{const f=applyVol;applyVol=function(){f();if(VC.bus)VC.bus.gain.value=SND.vox}}
// the bytes of a clip are fetched ahead (they are small); it is only unpacked when it is about to be said
function vcFetch(key){if(typeof VCD==='undefined'||location.protocol==='file:')return null;const e=VCD.k[key];if(!e)return null;
  return VC.bytes[key]||(VC.bytes[key]=fetch(vcFile(key,e)).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).catch(()=>null))}
function vcDecode(key){if(!AC)return Promise.resolve(null);if(VC.buf[key])return VC.buf[key];const p=vcFetch(key);if(!p)return Promise.resolve(null);
  return VC.buf[key]=p.then(a=>a?AC.decodeAudioData(a.slice(0)):null).catch(()=>null)}
function vcStop(f){const c=VC.cur;if(!c||!AC)return;VC.cur=null;VC.until=0;const now=AC.currentTime;f=f||.09;try{c.g.gain.cancelScheduledValues(now);c.g.gain.setValueAtTime(c.g.gain.value,now);c.g.gain.linearRampToValueAtTime(0,now+f);c.src.stop(now+f+.03)}catch(e){}}
// say a line. Returns its length in seconds if there is a clip for it, else null. opt.pass: said in passing (quieter, never cuts a line being spoken)
function vcSay(who,text,opt){opt=opt||{};const voice=vcVoice(who);if(VC.rec)VC.rec.push({who,voice,text:vcNorm(text),map:cur?cur.id:'',kind:opt.pass?'pass':'line'});
  if(!voice||typeof VCD==='undefined')return null;const key=vcKey(voice,text),e=VCD.k[key];if(!e||muted||!SND.vox)return null;
  if(opt.pass&&(VC.cur||dlg))return null;if(!opt.pass)vcStop();if(!AC)return{dur:e[1]};
  const tok=VC.tok=(VC.tok||0)+1,t0=performance.now();
  vcDecode(key).then(b=>{if(!b||VC.tok!==tok||performance.now()-t0>1500)return;if(!opt.pass&&(!dlg||VC.key!==key))return;
    const now=AC.currentTime,src=AC.createBufferSource(),g=AC.createGain();src.buffer=b;g.gain.value=opt.pass?.7:1;src.connect(g);g.connect(vcBus());src.start(now+.02);
    VC.cur={src,g,key};VC.until=now+b.duration;src.onended=()=>{if(VC.cur&&VC.cur.src===src){VC.cur=null;VC.until=0}}});
  if(!opt.pass)VC.key=key;return{dur:e[1]}}
const vcTalking=()=>!!(AC&&VC.cur&&AC.currentTime<VC.until);
// the words appear at the speed they are spoken
function vcRate(){return VC.rate||90}
// every dialog line goes through here. What is spoken is dlgSay: the line without its tail (a count of gold is read, not said).
// A node marked mute is only read: what he sees when he looks, what he cannot do, a yes or no.
// A line he can answer is spoken once in a conversation: come back to it from the shelves and the words are there, but nobody says them twice.
{const f=showNode;showNode=function(id){f(id);if(!dlg||!dlgNode){VC.node=null;return}if(VC.node===dlgNode&&VC.txt===dlgTxt)return;VC.node=dlgNode;VC.txt=dlgTxt;VC.rate=0;VC.key=null;
  const who=dlgNode.who||dlg.def.id,once=dlg.vcOnce||(dlg.vcOnce=new Set()),sk=who+'|'+dlgSay,again=!!dlgNode.o&&once.has(sk);once.add(sk);
  const r=dlgSay&&!dlgNode.mute&&!again?vcSay(who,dlgSay):null;if(!r)vcStop(.1);if(r){VC.rate=Math.max(22,Math.min(90,vcNorm(dlgTxt).length/Math.max(.4,r.dur*.94)))}
  // the lines this conversation can go to next are fetched now, so they start on time
  try{for(const k in dlg.conv){const n=dlg.conv[k];if(n&&typeof n.t==='string'&&!n.mute){const w=n.who||dlg.def.id,v=vcVoice(w),t=fill(n.t);if(v)vcFetch(vcKey(v,t));if(VC.rec&&n!==dlgNode&&t)VC.rec.push({who:w,voice:v,text:vcNorm(t),map:cur?cur.id:'',kind:'branch'})}}}catch(e){}}}
{const f=closeDlg;closeDlg=function(){VC.node=null;VC.rate=0;vcStop(.12);return f.apply(this,arguments)}}
{const f=finishType;finishType=function(){VC.rate=0;return f.apply(this,arguments)}}
// lines said in passing arrive as small notes with the speaker's name on them (Inch, the watchman on his round, the driver on the road)
{const f=toast;toast=function(k,t,cls,life){vcSay('toast:'+k,t,{pass:1});return f.apply(this,arguments)}}
// music steps back a little while somebody is speaking
function vcFrame(dt){if(!AC||!musBus)return;const want=vcTalking()?.62:1;if(Math.abs(VC.duck-want)<.004)return;VC.duck+=(want-VC.duck)*Math.min(1,dt*5);musBus.gain.value=SND.mus*.9*VC.duck}
// a place's lines are fetched when he gets there
{const f=loadMap;loadMap=function(...a){const r=f.apply(this,a);try{if(typeof VCD!=='undefined'&&cur&&state!=='title'){const pi=VCD.p.indexOf(cur.id);if(pi>=0){const ks=Object.keys(VCD.k).filter(k=>VCD.k[k][2]===pi);let i=0;const next=()=>{if(i>=ks.length)return;const p=vcFetch(ks[i++]);p?p.then(next):next()};next();next()}}
  VC.buf={};vcFxWarm()}catch(e){}return r}}

// ---------- the hero's breath in a fight ----------
// He never speaks a line, but he is a body in a fight: an effort on a swing, a grunt when he is hit.
// VCD.fx: kind -> the takes there are, files voice/hero/<kind>_<n>.mp3. Never the same take twice running; not on every blow.
function vcFxLoad(key){return VC.bytes[key]||(VC.bytes[key]=fetch('voice/'+key+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>AC.decodeAudioData(a)).catch(()=>null))}
function vcEffort(kind,vol){if(typeof VCD==='undefined'||!VCD.fx||!AC||muted||!SND.vox||location.protocol==='file:')return;const F=VCD.fx[kind],n=F&&F.length;if(!n)return;
  const now=AC.currentTime,E=VCFX[kind]||[1,.6],L=VC.fxK||(VC.fxK={});if(kind!=='down'&&(now-VC.fxAt<.22||now-(L[kind]||-99)<E[1]||Math.random()>E[0]))return;VC.fxAt=now;L[kind]=now;
  let j=Math.floor(Math.random()*n);if(n>1&&j===VC.fx[kind])j=(j+1)%n;VC.fx[kind]=j;const i=F[j];
  vcFxLoad('hero/'+kind+'_'+i).then(b=>{if(!b)return;
    const src=AC.createBufferSource(),g=AC.createGain();src.buffer=b;src.playbackRate.value=.97+Math.random()*.06;g.gain.value=(vol||1)*.8;src.connect(g);g.connect(vcBus());src.start();if(VC.fxLog)VC.fxLog.push(kind+'_'+i)})}
// kind: [chance, least seconds before the same kind again]
const VCFX={atk:[.6,.5],heavy:[1,.4],hurt:[.8,.4],hurtbig:[1,.3],low:[1,20],down:[1,0],relief:[.8,3],dodge:[.6,1],win:[1,8]};
// his sounds are fetched once, the first time there is sound and a place to stand
function vcFxWarm(){if(VC.warm||!AC||typeof VCD==='undefined'||!VCD.fx||location.protocol==='file:')return;VC.warm=1;const ks=[];for(const k in VCD.fx)for(const i of VCD.fx[k])ks.push('hero/'+k+'_'+i);let j=0;const next=()=>{if(j<ks.length)vcFxLoad(ks[j++]).then(next)};next();next()}
// only the hero himself: the people who travel with him keep quiet
const vcIsHero=h=>!!(h&&h.hero&&h.hid==='hero'&&!h.cid);
{const f=bump;bump=function(m,dx,dy){if(vcIsHero(P))vcEffort('atk');return f.apply(this,arguments)}}
{const f=hurtP;hurtP=function(d,m,o){const h=P,me=vcIsHero(h);if(!me||state!=='play'||h.down)return f.apply(this,arguments);const hp=h.hp,tp=h.temp||0,r=f.apply(this,arguments),lost=hp-h.hp;
  if(h.down)vcEffort('down');else if(lost>0){vcEffort((o&&o.heavy)||lost>=h.max*.25?'hurtbig':'hurt');if(h.hp<=h.max*.3&&hp>h.max*.3)later(.9,()=>{if(!h.down&&state==='play')vcEffort('low',.9)})}
  else if(!(o&&o.raw)&&(h.temp||0)===tp)vcEffort('dodge',.8);return r}}
{const f=heal;heal=function(h,quiet){const me=vcIsHero(P),hp=P?P.hp:0,r=f.apply(this,arguments);if(me&&!quiet&&P.hp-hp>=Math.max(3,P.max*.12))later(.25,()=>vcEffort('relief',.8));return r}}
{const f=endCombat;endCombat=function(){const won=typeof battleKills!=='undefined'&&battleKills>0,r=f.apply(this,arguments);if(won&&vcIsHero(leader()))later(1.1,()=>vcEffort('win',.8));return r}}
// an ability: the big swings get the big effort, a shot or a spell a short one, and the quiet ones (a heal, a step) nothing
const VC_BIG=new Set(['bash','whirl','charge','quake','cleave','pierce','knives','blast','tbolt']);
function vcCast(id){if(!vcIsHero(P)||!id)return;if(VC_BIG.has(id))vcEffort('heavy');else if(AB_SWING.has(id))vcEffort('atk')}
