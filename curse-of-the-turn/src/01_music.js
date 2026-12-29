// ================= music: a small harpsichord consort that composes as it plays =================
// Instruments are synthesized: a harpsichord (Karplus-Strong plucked strings, an 8' and a 4' choir and the quill's click),
// a recorder, a celesta, a frame drum and a tambourine. A composer writes little baroque pieces in binary form (A A B B):
// chord progressions from the period, a motif that is repeated and sequenced over the chords, Alberti or minuet basses,
// trills at cadences, and ornaments added on the repeats. Each place has its own seed, so each place has its own tune.
const HPS={};
function hpsBuf(m){if(HPS[m])return HPS[m];const sr=AC.sampleRate,len=Math.floor(sr*Math.min(3,.9+Math.max(0,84-m)*.045)),out=new Float32Array(len);
  const choir=(fq,amp,s,pos,t60)=>{const D=sr/fq-(1-s),E=Math.ceil(D),g=Math.pow(10,-3/(t60*fq)),y=new Float32Array(len),e=new Float32Array(E+2);
    for(let n=0;n<E;n++)e[n]=Math.random()*2-1;const pk=Math.max(1,Math.floor(D*pos));for(let n=E-1;n>=pk;n--)e[n]-=e[n-pk];
    const Di=Math.floor(D),fr=D-Di,c0=g*s*(1-fr),c1=g*(s*fr+(1-s)*(1-fr)),c2=g*(1-s)*fr;
    for(let n=0;n<len;n++){let v=n<E?e[n]*.8:0;const k=n-Di;if(k>=0)v+=c0*y[k];if(k>=1)v+=c1*y[k-1];if(k>=2)v+=c2*y[k-2];y[n]=v}
    for(let n=0;n<len;n++)out[n]+=y[n]*amp};
  const f=440*Math.pow(2,(m-69)/12),t60=1.1+2.4*Math.max(0,Math.min(1,(84-m)/48));
  const br=.7+.27*Math.max(0,Math.min(1,(m-50)/38));choir(f,1,br,.12,t60);choir(f*2*1.0015,.3,Math.min(.97,br+.05),.09,t60*.7);
  const ck=Math.floor(sr*.004);let prev=0;for(let n=0;n<ck;n++){const r=Math.random()*2-1;out[n]+=(r-prev)*.25*(1-n/ck);prev=r}
  let pk=0;for(let n=0;n<len;n++)pk=Math.max(pk,Math.abs(out[n]));const b=AC.createBuffer(1,len,sr);const d=b.getChannelData(0);for(let n=0;n<len;n++)d[n]=out[n]/pk*.9;
  return HPS[m]=b}
const mHz=m=>440*Math.pow(2,(m-69)/12);
function mOut(pan){const p=AC.createStereoPanner?AC.createStereoPanner():AC.createGain();if(p.pan)p.pan.value=pan;p.connect(musBus);return p}
// one note on one instrument, at an exact time
function mNote(ins,m,t,dur,v){if(!AC||muted||!musBus)return;const pan=Math.max(-.6,Math.min(.6,(m-62)/40));
  if(ins==='hps'){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=hpsBuf(m);g.gain.setValueAtTime(v*.5,t);g.gain.setValueAtTime(v*.5,t+dur);g.gain.exponentialRampToValueAtTime(.0001,t+dur+.14);s.connect(g);g.connect(mOut(pan));s.start(t);s.stop(t+dur+.16);return}
  if(ins==='rec'){const o=AC.createOscillator(),o2=AC.createOscillator(),lf=AC.createOscillator(),lg=AC.createGain(),fl=AC.createBiquadFilter(),g=AC.createGain(),f=mHz(m);
    o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;lf.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.004,t+Math.min(.3,dur));lf.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);
    fl.type='lowpass';fl.frequency.value=2600;const g2=AC.createGain();g2.gain.value=.18;o.connect(fl);o2.connect(g2);g2.connect(fl);fl.connect(g);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*.12,t+.045);g.gain.setValueAtTime(v*.1,t+Math.max(.05,dur-.06));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.08);g.connect(mOut(pan*.5));
    for(const x of[o,o2,lf]){x.start(t);x.stop(t+dur+.1)}
    if(noiseBuf){const n=AC.createBufferSource(),bp=AC.createBiquadFilter(),ng=AC.createGain();n.buffer=noiseBuf;bp.type='bandpass';bp.frequency.value=f*3;bp.Q.value=2;ng.gain.setValueAtTime(v*.05,t);ng.gain.exponentialRampToValueAtTime(.0001,t+.05);n.connect(bp);bp.connect(ng);ng.connect(mOut(0));n.start(t);n.stop(t+.06)}return}
  if(ins==='cel'){const f=mHz(m);for(const[r,a,d]of[[1,1,1.6],[2,.25,.5],[4.02,.12,.18]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*r;g.gain.setValueAtTime(v*.09*a,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mOut(pan));o.start(t);o.stop(t+d+.02)}return}
  if(ins==='tick'){const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=mHz(m);g.gain.setValueAtTime(v*.03,t);g.gain.exponentialRampToValueAtTime(.0001,t+.03);o.connect(g);g.connect(mOut(.3));o.start(t);o.stop(t+.04);return}
  if(ins==='drum'){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(52,t+.22);g.gain.setValueAtTime(v*.35,t);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g);g.connect(mOut(-.1));o.start(t);o.stop(t+.32);return}
  if(ins==='tamb'&&noiseBuf){const n=AC.createBufferSource(),hp=AC.createBiquadFilter(),g=AC.createGain();n.buffer=noiseBuf;n.playbackRate.value=1+Math.random()*.2;hp.type='highpass';hp.frequency.value=6500;g.gain.setValueAtTime(v*.11,t);g.gain.exponentialRampToValueAtTime(.0001,t+.09);n.connect(hp);hp.connect(g);g.connect(mOut(.35));n.start(t,Math.random()*.5);n.stop(t+.1)}}

// ---------- the composer ----------
const MSCALE={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10]};
const MPROG={major:{A:[[0,4,5,2,3,0,3,4],[0,3,4,0,5,1,4,0],[0,0,3,4,0,5,1,4]],B:[[4,1,4,0,5,3,4,0],[5,2,3,0,1,4,0,0],[3,4,2,5,1,4,0,0]]},
  minor:{A:[[0,3,6,2,5,1,4,0],[0,5,3,4,0,3,4,0],[0,6,5,4,0,3,4,4]],B:[[2,6,2,5,1,4,0,0],[5,3,0,4,2,5,4,0],[3,0,5,1,4,4,0,0]]}};
// each place: key, mode, metre, speed and who plays; night and battle change the mood
const MPLACE={title:{t:50,mode:'dorian',met:3,bpm:84,lead:'hps',tick:1},town:{t:53,mode:'major',met:4,bpm:112,lead:'hps',bass:'alb'},road:{t:55,mode:'major',met:3,bpm:104,lead:'rec'},
  grove:{t:50,mode:'major',met:3,bpm:88,lead:'rec',cel:1},capwood:{t:52,mode:'dorian',met:3,bpm:90,lead:'cel'},keep:{t:45,mode:'minor',met:4,bpm:100,lead:'hps',drum:1},
  hall:{t:58,mode:'major',met:3,bpm:116,lead:'hps',tamb:1},inn:{t:58,mode:'major',met:3,bpm:116,lead:'rec',tamb:1}};
function mRng(seed){let a=seed>>>0||1;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296}}
const mPick=(R,a)=>a[Math.floor(R()*a.length)];
function mCompose(mood,place,seed){const P=Object.assign({},MPLACE[place]||MPLACE.town),R=mRng(seed);
  if(mood==='night'){P.mode=P.mode==='major'?'dorian':P.mode;P.bpm=Math.round(P.bpm*.78);P.lead=P.lead==='hps'?'rec':P.lead;P.cel=1;P.drum=0;P.tamb=0;P.soft=1}
  if(mood==='fight'){P.mode='minor';P.met=4;P.bpm=148;P.lead='hps';P.bass='drive';P.drum=1;P.tamb=1;P.cel=0;P.tick=0}
  const sc=MSCALE[P.mode],pr=MPROG[P.mode==='major'?'major':'minor'],beat=60/P.bpm,met=P.met,E=met*2; // bar length in eighths
  const pitch=(st,deg)=>{const o=Math.floor(st/7),k=((st%7)+7)%7;let p=P.t+12*o+sc[k];if(P.mode!=='major'&&deg===4&&k===6)p++;return p};
  const RH=met===3?[[2,2,2],[3,1,2],[1,1,2,2],[4,2],[2,1,1,2],[1,1,1,1,2]]:[[2,2,2,2],[1,1,2,2,2],[3,1,2,2],[2,1,1,4],[1,1,1,1,2,2],[2,2,1,1,2]];
  const motif=()=>{const r=mPick(R,RH),o=[0];for(let k=1;k<r.length;k++)o.push(o[k-1]+mPick(R,[-1,-1,1,1,-2,2,0,3,-3,1,-1]));return{r,o}};
  const mA=motif(),mB=motif(),mI={r:mA.r,o:mA.o.map(x=>-x)},progA=mPick(R,pr.A),progB=mPick(R,pr.B);
  let last=15;const bars=[];
  const section=(prog,motifs,ending,orn)=>prog.forEach((deg,b)=>{const lastBar=b===7,degF=lastBar?ending:deg,ct=[degF,degF+2,degF+4],ev=[];
    const near=(st)=>{let best=st,bd=99;for(let o=-2;o<=3;o++)for(const c of ct){const v=c+7*o;if(Math.abs(v-st)<bd&&v>=10&&v<=21){bd=Math.abs(v-st);best=v}}return best};
    if(lastBar){const st=near(last);if(R()<.5&&orn){ev.push([0,1,pitch(st+2,degF),P.lead,.8]);ev.push([1,E-1,pitch(st,degF),P.lead,.9])}else ev.push([0,E,pitch(st,degF),P.lead,.9]);last=st}
    else{const m=motifs[b%motifs.length],s0=near(last+m.o[0]*0);let tt=0;m.r.forEach((d,k)=>{let st=s0+m.o[k];if(tt%2===0&&tt%(met===3?2:4)===0)st=near(st);st=Math.max(9,Math.min(22,st));
        let rest=P.soft&&k>0&&R()<.2;if(!rest){const v=k===0?.95:.75+R()*.15;if(orn&&R()<.12&&d>=2){ev.push([tt,.5,pitch(st+1,degF),P.lead,.5]);ev.push([tt+.5,d-.5,pitch(st,degF),P.lead,v])}else ev.push([tt,d*(P.bass==='drive'?.6:1),pitch(st,degF),P.lead,v])}
        last=st;tt+=d});
      if(b===6){const L=ev[ev.length-1];if(L&&L[1]>=1.5){const st=last,n=Math.floor(L[1]*2);ev.pop();for(let q=0;q<n;q++)ev.push([L[0]+q*.5,.5,pitch(q%2?st:st+1,degF),P.lead,.7])}}}
    // the bass and the harmony
    const bass=pitch(degF-7,degF),root=pitch(degF,degF),third=pitch(degF+2,degF),fifth=pitch(degF+4,degF);
    if(P.bass==='drive'){for(let q=0;q<E;q++)ev.push([q,.45,q%2?bass+12:(q%4===2?pitch(degF-3,degF):bass),'hps',.8])}
    else if(met===3){ev.push([0,2,bass,'hps',.9]);for(const q of[2,4]){ev.push([q,1.6,third,'hps',.5]);ev.push([q,1.6,fifth,'hps',.5])}}
    else{ev.push([0,E,bass,'hps',.7]);const al=[root,fifth,third,fifth];for(let q=0;q<E;q++)ev.push([q,.9,al[q%4],'hps',.5])}
    if(P.tick)for(let q=0;q<met;q++)ev.push([q*2,.1,q%2?93:98,'tick',1]);
    if(P.cel&&(b%2===1||orn)&&R()<.6)ev.push([E-2,2,pitch(ct[0]+14,degF),'cel',.7]);
    if(P.drum)for(let q=0;q<met;q++)ev.push([q*2,.3,0,'drum',q===0?1:.5]);
    if(P.tamb)for(let q=1;q<E;q+=2)ev.push([q,.1,0,'tamb',.6]);
    if(orn&&P.lead!=='rec'&&motifs===mBs&&R()<.5)ev.filter(e=>e[3]===P.lead).forEach(e=>ev.push([e[0],e[1],e[2],'rec',.6]));
    bars.push({ev,eighth:beat/2})});
  const mAs=[mA,mA,mB,mA],mBs=[mI,mB,mI,mB];
  section(progA,mAs,4,0);section(progA,mAs,0,1);section(progB,mBs,4,0);section(progB,mBs,0,1);
  return{bars,barDur:met*beat,mood,place}}

// ---------- the player: a look-ahead scheduler on the audio clock ----------
const MUS={mood:null,place:null,piece:null,bar:0,next:0,loop:0,iv:null};
function mWant(){if(typeof state==='undefined')return null;if(state==='title')return['title','title'];if(state!=='play')return null;
  const fight=typeof combat!=='undefined'&&!!combat,night=typeof dayLight==='function'&&dayLight()<.45,pl=(typeof cur!=='undefined'&&cur&&cur.id)||'town';return[fight?'fight':night?'night':'day',pl]}
const mSeed=(mood,pl,loop)=>{let h=2166136261;for(const c of mood+'/'+pl+'/'+loop)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
function musTick(){if(!AC||!musBus)return;if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=noiseBuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  if(ostTick()){MUS.piece=null;MUS.mood=null;return}const w=mWant(),now=AC.currentTime;
  if(!w){MUS.piece=null;MUS.mood=null;return}
  const[mood,pl]=w;if(mood!==MUS.mood||pl!==MUS.place){const start=MUS.piece&&mood!=='fight'&&MUS.mood!=='fight'?Math.max(now+.05,MUS.next):now+.08;
    MUS.mood=mood;MUS.place=pl;MUS.loop=0;MUS.piece=mCompose(mood==='day'?'day':mood,pl,mSeed(mood,pl,0));MUS.bar=0;MUS.next=start}
  if(!MUS.warm||MUS.warm.pc!==MUS.piece){const ms=new Set();for(const b of MUS.piece.bars)for(const e of b.ev)if(e[3]==='hps'&&!HPS[e[2]])ms.add(e[2]);MUS.warm={pc:MUS.piece,q:[...ms]}}
  if(MUS.warm.q.length)hpsBuf(MUS.warm.q.shift());
  if(MUS.next<now-.5)MUS.next=now+.05;
  while(MUS.next<now+.35){const pc=MUS.piece,b=pc.bars[MUS.bar],t0=MUS.next;
    if(!muted)for(const[s,d,m,ins,v]of b.ev)mNote(ins,m,t0+s*b.eighth+(Math.random()-.5)*.006,Math.max(.06,d*b.eighth),v);
    MUS.next+=pc.barDur;MUS.bar++;if(MUS.bar>=pc.bars.length){MUS.bar=0;MUS.loop++;MUS.piece=mCompose(MUS.mood==='day'?'day':MUS.mood,pl,mSeed(MUS.mood,pl,MUS.loop%3))}}}
function music(){if(!MUS.iv)MUS.iv=setInterval(musTick,60)}

// ================= the recorded soundtrack =================
// Recorded tracks live in music/ beside the page. Each one plays once it has downloaded; until then, or if it can't load
// (offline, or opened from disk), the harpsichord consort above plays instead. ls/le are loop points in seconds: the
// intro plays once, then ls..le repeats seamlessly. A track without loop points crossfades back to ls (or its start).
// gap: in town and on the road a track plays to its end, then [min,max] seconds of plain ambience before it starts again.
// st: a stinger, a short cue played once over the music (battle start, victory, a Knot untied).
const OST={title:{f:'title.mp3'},prologue:{f:'prologue.mp3'},field:{f:'field.mp3',gap:[20,60]},town:{f:'town.mp3',gap:[20,60]},capwood:{f:'capwood.mp3',gap:[15,40]},
  keep:{f:'keep.mp3'},night:{f:'night.mp3',gap:[20,50]},knot:{f:'knot.mp3'},battle:{f:'battle.mp3',ls:6},boss:{f:'boss.mp3',ls:16},
  sting_battle:{f:'sting_battle.mp3',st:1},sting_win:{f:'sting_win.mp3',st:1},sting_knot:{f:'sting_knot.mp3',st:1}};
const OST_PLACE={road:'field',grove:'field',town:'town',hall:'town',inn:'town',rowcross:'town',nellhouse:'town',capwood:'capwood',keep:'keep'};
const OST_GAIN=.62,OST_FIGHT=k=>k==='battle'||k==='boss';
// ostSave: where the place track was when a fight took over, so it picks up there afterwards.
// ostHang: the battle music holds on this long after the last kill. ostQuiet: a stinger has the floor until then.
let ostCur=null,ostReq=null,ostSave=null,ostHang=0,ostQuiet=0,ostLatch=0;
// A track is small as a file and huge once unpacked (some 44 MB each; all of them together over 400, more than a phone will give).
// So the files are kept, and only what is playing or about to be is unpacked: ostTidy lets the rest go.
function ostFetch(k){const t=OST[k];if(!t||t.raw||t.bad)return;if(location.protocol==='file:'){t.bad=1;return}
  t.raw=fetch('music/'+t.f).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(a=>{t.got=1;return a}).catch(()=>{t.bad=1;return null})}
function ostLoad(k){const t=OST[k];if(!t)return;t.at=AC?AC.currentTime:0;if(t.buf||t.p||t.bad||!AC)return;ostFetch(k);if(!t.raw)return;
  t.p=t.raw.then(a=>a&&AC.decodeAudioData(a.slice(0))).then(b=>{t.p=null;if(b)t.buf=b;else t.bad=1}).catch(()=>{t.p=null;t.bad=1})}
// kept unpacked: the stingers, what plays, what a fight interrupted, the fight music while he is out in the world, the boss's
// where there is one, and one more, so that stepping in and out of a door does not unpack a track each time
function ostKeep(){const S=new Set(),k=ostWant();if(k)S.add(k);if(ostCur)S.add(ostCur.k);if(ostSave)S.add(ostSave.k);if(state==='play'){S.add('battle');if(mons.some(m=>m.boss&&!m.dead))S.add('boss')}return S}
function ostTidy(){const S=ostKeep(),L=Object.keys(OST).filter(k=>OST[k].buf&&!OST[k].st&&!S.has(k)).sort((a,b)=>(OST[b].at||0)-(OST[a].at||0));
  for(const k of L.slice(S.size>2?0:1))if(AC.currentTime-(OST[k].at||0)>5)OST[k].buf=null;if(state==='play'&&ostReq)for(const k of S)ostLoad(k)}
// a real fight: three or more foes (a big one counts twice), an elite, a boss, or a nest in sight. One or two rats keep the place music.
function ostHeavy(){let s=0;for(const m of mons){if(m.dead||m.ally)continue;
    if(m.k==='nest'){if(typeof vis!=='undefined'&&vis[m.y]&&vis[m.y][m.x])return true;continue}
    if(!m.awake||m.obj)continue;if(m.boss||m.elite)return true;s+=MD[m.k]&&MD[m.k].hp>8?2:1;if(s>=3)return true}return false}
function ostWant(){if(muted||typeof state==='undefined')return null;
  if(state==='prologue')return typeof LST!=='undefined'&&LST.on?LST.musK||null:null;if(state==='title')return'title';if(state!=='play')return null;
  if(typeof combat!=='undefined'&&combat){if(typeof mons!=='undefined'){if(mons.some(m=>m.boss&&m.awake&&m.hp>0)){ostLatch=1;return'boss'}
      if(ostLatch||ostHeavy()){ostLatch=1;return'battle'}}}
  else{ostLatch=0;if(ostCur&&OST_FIGHT(ostCur.k)&&AC.currentTime<ostHang)return ostCur.k}
  if(typeof cur!=='undefined'&&cur&&(cur.hole||String(cur.id).includes('#')||(typeof WND!=='undefined'&&WND&&!WND.over)))return'knot';
  if(typeof dayLight==='function'&&dayLight()<.45)return'night';return OST_PLACE[(typeof cur!=='undefined'&&cur&&cur.id)||'town']||'field'}
function ostStart(k,at,off,fadeIn){const t=OST[k],src=AC.createBufferSource(),g=AC.createGain();off=off||0;src.buffer=t.buf;g.gain.setValueAtTime(0,AC.currentTime);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(OST_GAIN,at+fadeIn);
  src.connect(g);g.connect(musBus);const lp=t.le!=null;if(lp){src.loop=true;src.loopStart=t.ls||0;src.loopEnd=t.le}src.start(at,off);
  return{k,src,g,at,off,end:lp?Infinity:at+t.buf.duration-off}}
function ostStop(c,fade){if(!c||!c.src)return;const now=AC.currentTime;c.g.gain.cancelScheduledValues(now);c.g.gain.setValueAtTime(c.g.gain.value,now);c.g.gain.linearRampToValueAtTime(0,now+fade);try{c.src.stop(now+fade+.05)}catch(e){}}
// where in its track a playing cue is now, in seconds
function ostPos(c){const t=OST[c.k],p=c.off+Math.max(0,AC.currentTime-c.at);if(t.le!=null&&p>t.le)return(t.ls||0)+(p-(t.ls||0))%(t.le-(t.ls||0));return p}
// a stinger: plays once over everything on the music bus. Returns its length, or 0 if it isn't loaded.
function ostSting(k,at){const t=OST[k];if(!AC||!musBus||muted||!t)return 0;ostLoad(k);if(!t.buf)return 0;const s=AC.createBufferSource(),g=AC.createGain();
  s.buffer=t.buf;g.gain.value=OST_GAIN;s.connect(g);g.connect(musBus);s.start(at||AC.currentTime);return t.buf.duration}
// the fight is over: if the battle music was up, it holds on a moment, then the fanfare. Returns true when it was.
function ostVictory(kills){if(!AC||!ostCur||!OST_FIGHT(ostCur.k))return false;if(!kills)return false;const now=AC.currentTime;ostHang=now+.9;
  const w=OST.sting_win;ostQuiet=ostHang+(w&&w.buf?Math.max(1,w.buf.duration-1.2):0);return true}
// the Knot is untied: its cue plays, and the music outside waits for it
function ostKnotUntied(){if(!AC)return 0;const d=ostSting('sting_knot');if(d){ostQuiet=AC.currentTime+d-1.5;if(ostCur){ostStop(ostCur,1);ostCur.wait=Infinity}}return d}
// will the battle-start hit play for the fight that is starting? (then the old warning blip stays quiet)
function ostBattleSting(){return!!(AC&&!muted&&OST.sting_battle.buf&&OST.battle.buf&&(mons.some(m=>m.boss&&m.awake)||ostHeavy()))}
// returns true while a recorded track has the floor, so the consort stays quiet
function ostTick(){const k=ostWant(),now=AC.currentTime;if(k)ostLoad(k);if(now>(ostTidy.t||0)){ostTidy.t=now+2;ostTidy()}
  if(ostCur&&ostCur.k===k){const t=OST[k];
    if(ostCur.wait!=null){if(now>=ostCur.wait)ostCur=ostStart(k,now,0,2)}
    else if(t.gap&&!t.le&&now>ostCur.end-.1){ostCur={k,wait:now+t.gap[0]+Math.random()*(t.gap[1]-t.gap[0])}}
    else if(!t.gap&&now>ostCur.end-4){const old=ostCur;ostCur=ostStart(k,now,t.ls||0,3);ostStop(old,3.5)}
    // once the current track is in, fetch the likely next ones quietly
    if(!ostReq){ostReq=1;for(const n of['sting_battle','battle','sting_win','sting_knot'])ostLoad(n);for(const n of['knot','boss','night','field','town'])ostFetch(n)}return true}
  const ready=k&&OST[k].buf;if(!ready){if(k&&OST[k].got&&OST[k].p&&ostCur)return true;// here in a moment: what plays now plays on
    if(ostCur){ostStop(ostCur,k===null&&state==='prologue'?(LST.musFade||1.5):1.5);ostCur=null}return !!(k&&!OST[k].bad&&ostCur)}
  const was=ostCur&&ostCur.k,toFight=OST_FIGHT(k),fromFight=OST_FIGHT(was);
  if(toFight&&!fromFight){ // a fight takes over: remember where the place music was; the battle-start hit covers the cut
    ostSave=ostCur&&ostCur.src&&!OST[was].st?{k:was,pos:ostPos(ostCur)}:null;const d=ostSting('sting_battle');
    ostStop(ostCur,d?.35:.6);ostCur=ostStart(k,now+(d?Math.min(.55,d*.2):.05),0,d?.2:.3);return true}
  if(fromFight&&!toFight){ // back from a fight: pick the place music up where it stopped, after the fanfare
    const s=ostSave&&ostSave.k===k&&ostSave.pos<OST[k].buf.duration-8?ostSave.pos:0;ostSave=null;
    ostStop(ostCur,.7);ostCur=ostStart(k,Math.max(now,ostQuiet)+.05,s,2.5);return true}
  if(toFight&&fromFight){ostStop(ostCur,.6);ostCur=ostStart(k,now+.05,0,.3);return true} // battle into the boss
  ostSave=null;ostStop(ostCur,1.8);ostCur=ostStart(k,Math.max(now,ostQuiet)+.05,0,1.2);return true}
