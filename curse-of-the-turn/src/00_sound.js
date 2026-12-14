// ================= sound: everything synthesized =================
let AC=null,master=null,muted=false,noiseBuf=null,lastCoin=0;
// three faders (effects, music, the world's own sound) and one shared reverb whose size follows the place
let OUT=null,sfxBus=null,musBus=null,ambBus=null,revOut=null;const SND={sfx:1,mus:.7,amb:.85};
try{Object.assign(SND,JSON.parse(localStorage.getItem('cott_vol')||'{}'))}catch(e){}
function audio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.55;master.connect(AC.destination);buses()}catch(e){AC=null}}
function buses(){sfxBus=AC.createGain();musBus=AC.createGain();ambBus=AC.createGain();for(const b of[sfxBus,musBus,ambBus])b.connect(master);OUT=sfxBus;
  const conv=AC.createConvolver(),len=(AC.sampleRate*2.4)|0,ir=AC.createBuffer(2,len,AC.sampleRate);
  for(let c=0;c<2;c++){const a=ir.getChannelData(c);for(let i=0;i<len;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.4)*(i<200?i/200:1)}
  conv.buffer=ir;const rin=AC.createGain();revOut=AC.createGain();revOut.gain.value=.1;rin.connect(conv);conv.connect(revOut);revOut.connect(master);
  const s1=AC.createGain();s1.gain.value=.55;sfxBus.connect(s1);s1.connect(rin);const s2=AC.createGain();s2.gain.value=.8;ambBus.connect(s2);s2.connect(rin);
  const s3=AC.createGain();s3.gain.value=.35;musBus.connect(s3);s3.connect(rin);applyVol();ambInit()}
function applyVol(){if(!sfxBus)return;sfxBus.gain.value=SND.sfx;musBus.gain.value=SND.mus*.9;ambBus.gain.value=SND.amb;try{localStorage.setItem('cott_vol',JSON.stringify(SND))}catch(e){}}
function tone(f,d,type='square',v=.12,f2=0,delay=0){if(!AC||muted)return;const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(OUT||master);o.start(t);o.stop(t+d+.03)}
function noise(d,v=.2,f=1500,delay=0){if(!AC||muted)return;if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=noiseBuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const t=AC.currentTime+delay,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;fl.type='lowpass';fl.frequency.setValueAtTime(f,t);fl.frequency.exponentialRampToValueAtTime(Math.max(80,f/6),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(OUT||master);s.start(t);s.stop(t+d+.03)}
const SFX={
 step(surf,foot){stepSnd(surf||'dirt',foot)},
 bump(){tone(80,.05,'square',.05)},
 hit(){noise(.09,.28,2500);tone(240,.08,'square',.07,110)},
 crit(){noise(.14,.38,5000);tone(700,.14,'square',.1,200);tone(1400,.1,'sine',.07,0,.03)},
 kill(c){noise(.2,.3,1200);tone(320+Math.min(c,20)*35,.16,'square',.08,90)},
 coin(c){const now=performance.now();if(now-lastCoin<45)return;lastCoin=now;const b=990*Math.pow(1.03,Math.min(c,30));tone(b,.05,'square',.045);tone(b*1.5,.09,'square',.045,0,.045)},
 hurt(){tone(170,.2,'sawtooth',.13,55);noise(.12,.25,700)},
 dodge(){tone(900,.1,'sine',.07,2000)},
 potion(){for(let i=0;i<6;i++)tone(300+i*110,.08,'sine',.08,0,i*.045)},
 heal(){tone(660,.1,'sine',.07,990)},
 level(){[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.2,'square',.08,0,i*.065))},
 perk(r){[784,988,1175,1568,1976].slice(0,3+r).forEach((f,i)=>tone(f,.3,'triangle',.1,0,i*.06))},
 chest(){[659,784,988,1319,1568,1976].forEach((f,i)=>tone(f,.13,'square',.06,0,i*.05))},
 stairs(){tone(300,.7,'sine',.12,900);tone(450,.7,'sine',.08,1350,.05);noise(.6,.1,3000)},
 boom(){noise(.5,.5,900);tone(90,.45,'sine',.25,28)},
 breath(){noise(.8,.5,3000);tone(120,.7,'sawtooth',.12,50)},
 zap(){noise(.18,.3,8000);tone(1600,.12,'sawtooth',.06,250)},
 shoot(){tone(1000,.12,'triangle',.07,250)},
 warn(){tone(560,.07,'square',.07);tone(560,.07,'square',.07,0,.12)},
 whiff(){noise(.2,.15,600)},
 die(){[392,330,262,196,131].forEach((f,i)=>tone(f,.35,'triangle',.13,0,i*.2))},
 win(){[523,659,784,1047,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,.24,'square',.08,0,i*.1))},
 combo(c){tone(440*Math.pow(1.09,Math.min(c,24)),.1,'square',.07)},
 click(){tone(700,.04,'square',.05)},
 buy(){[880,1320,1760].forEach((f,i)=>tone(f,.1,'square',.06,0,i*.05))},
 roar(){tone(70,1.4,'sawtooth',.18,40);noise(1.2,.25,700);tone(140,.9,'square',.06,60,.1)},
 beat(){tone(70,.12,'sine',.18,40);tone(70,.12,'sine',.14,40,.16)},
 mimic(){tone(200,.3,'sawtooth',.12,600);noise(.3,.2,2000)}
};
// music: a slow, gentle loop while exploring (a different key per region), a driving one in battle
let mstep=0;
function music(){const fight=typeof combat!=='undefined'&&combat;setTimeout(music,fight?200:340);if(!AC||muted||state!=='play')return;OUT=musBus;try{musicStep(fight)}finally{OUT=sfxBus}}
function musicStep(fight){
  const base=fight?40:(typeof cur!=='undefined'&&cur&&cur.key)||45,night=typeof dayLight==='function'&&dayLight()<.5;
  if(fight){const pat=[0,0,12,0,7,0,3,10],n=pat[mstep%8];tone(440*Math.pow(2,(base+n-69)/12),.18,'triangle',.05);if(mstep%4===2)noise(.05,.05,3000)}
  else{const pat=[0,7,12,7,3,7,10,7],n=pat[mstep%8];tone(440*Math.pow(2,(base+n-57)/12),.32,'sine',night?.02:.03);
    if(mstep%16===0)tone(440*Math.pow(2,(base-12-57)/12),1.4,'triangle',.03);
    if(mstep%8===5&&fr()<.5)tone(440*Math.pow(2,(base+24+[0,3,7,10,12][mstep/8%5|0]-57)/12),.8,'sine',.014)}
  mstep++}
setTimeout(music,500);
