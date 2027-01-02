// ================= soundscape: the world keeps making its own small noises under the music =================
// Beds (wind, leaves, water, room tone, hearth, a temple's hum) are looped noise through filters, faded by place,
// hour and how near the water is. Over them, wildlife and weather happen now and then: birds by day, crickets,
// frogs and an owl by night, drips and squeaks underground, chimes in the Capwood, a smith's hammer in town.
const AMBL={};let ambOn=false,ambGust=0,ambLast=0;
function ambInit(){if(ambOn||!AC)return;ambOn=true;const sr=AC.sampleRate,buf=fn=>{const b=AC.createBuffer(1,sr*4,sr),a=b.getChannelData(0);fn(a);return b};
  const white=buf(a=>{for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1});
  const brown=buf(a=>{let l=0;for(let i=0;i<a.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;a[i]=l*3.5}const d=a[a.length-1]-a[0];for(let i=0;i<a.length;i++)a[i]-=d*i/a.length});
  const loop=(name,b,type,f,q)=>{const s=AC.createBufferSource();s.buffer=b;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(ambBus);s.start(AC.currentTime+Math.random()*.5);AMBL[name]={g,f:fl}};
  loop('wind',brown,'bandpass',420,.55);loop('leaves',white,'bandpass',4200,.8);loop('rain',white,'bandpass',2600,.35);loop('rain2',brown,'lowpass',900,.5);loop('water',white,'bandpass',1500,1.2);loop('water2',brown,'lowpass',500,.6);loop('room',brown,'lowpass',170,.7);loop('fire',brown,'lowpass',520,.6);
  const hg=AC.createGain();hg.gain.value=0;for(const[f,v]of[[55,1],[82.6,.6],[110.4,.3]]){const o=AC.createOscillator(),og=AC.createGain();o.frequency.value=f;og.gain.value=v;o.connect(og);og.connect(hg);o.start()}hg.connect(ambBus);AMBL.hum={g:hg};
  setTimeout(ambTick,200)}
const setL=(n,v,tc=1.2)=>{const L=AMBL[n];if(L&&isFinite(v))L.g.gain.setTargetAtTime(v,AC.currentTime,tc)};
const ambNight=()=>typeof dayLight==='function'&&dayLight()<.6;
function ambCtx(){const o={wind:0,leaves:0,water:0,room:0,fire:0,hum:0,birds:0,crickets:0,frogs:0,owl:0,drips:0,chimes:0,smith:0,squeak:0,rumble:0};
  if(!cur||!map)return o;const bio=cur.bio,under=!!(cur.hole||cur.dark||String(cur.id).includes('#')),night=ambNight();
  if(cur.indoor){o.room=.045;o.fire=.03;o.wind=.01;return o}
  if(under){o.room=.15;o.wind=.018;o.drips=bio==='temple'?.55:.35;o.squeak=bio==='cave'?.04:.015;o.rumble=.018;if(bio==='temple')o.hum=.022;if(bio==='shroom')o.chimes=.05}
  else{o.wind=bio==='snow'?.16:bio==='fort'?.085:.055;o.leaves=bio==='blossom'?.045:bio==='village'?.022:bio==='shroom'?.018:0;
    if(night){o.crickets=bio==='shroom'?.25:1;o.owl=.014}else o.birds=bio==='shroom'?0:bio==='fort'?.05:.17;
    if(bio==='shroom'){o.chimes=.09;o.room=.04}
    if(cur.id==='town'&&!night)o.smith=.07}
  const L=typeof leader==='function'&&P?leader():null;
  if(L){let d=99;for(let y=L.y-7;y<=L.y+7;y++)for(let x=L.x-9;x<=L.x+9;x++)if(inb(x,y)&&map[y][x]===3)d=Math.min(d,Math.hypot(x-L.x,(y-L.y)*1.25));
    if(d<10){o.water=.12*Math.pow(1-d/10,1.4);if(night&&d<7)o.frogs=.1}}
  if(state==='title')for(const k in o)o[k]*=.55;
  if(combat){o.birds*=.15;o.crickets*=.3;o.smith=0}
  return o}
function ambTick(){setTimeout(ambTick,200);if(!AC)return;const now=AC.currentTime,dt=Math.min(.5,ambLast?now-ambLast:.2);ambLast=now;
  if(muted||(state!=='play'&&state!=='title')||document.hidden){for(const n in AMBL)setL(n,0,.4);return}
  const c=ambCtx();ambGust+=((Math.random()-.5)*1.4-ambGust*.35)*dt;ambGust=clamp(ambGust,-1,1);const gst=clamp(.55+ambGust*.5,.12,1);
  setL('wind',c.wind*gst,1.5);AMBL.wind.f.frequency.setTargetAtTime(260+gst*420,now,1.8);
  setL('leaves',c.leaves*(.25+gst*.75),1);setL('water',c.water*(.6+Math.random()*.8),.07);setL('water2',c.water*.7,1);
  setL('room',c.room,2);setL('fire',c.fire*(.8+Math.random()*.4),.15);setL('hum',c.hum,3);
  {const w=Math.max(CSC.live?CSC.rain:0,PKT.rain,typeof SRS!=='undefined'?Math.min(1,SRS.rain*3):0);setL('rain',w*.075,.5);setL('rain2',w*.12,.5);if(w>.3)c.birds=0}
  const roll=r=>Math.random()<r*dt;
  if(roll(c.birds))bird();if(roll(c.crickets*2.6))cricket();if(roll(c.owl))owl();if(roll(c.frogs*6))frog();
  if(roll(c.drips))drip();if(roll(c.chimes))chime();if(roll(c.smith))smith();if(roll(c.squeak))squeak();if(roll(c.rumble))rumble();
  if(c.fire&&roll(4))pop()}
// a voice in the stereo field: an envelope on a waveform, panned somewhere around the listener
function av(f,d,{type='sine',v=.03,f2=0,at=.005,delay=0,pan=0,q=0}={}){if(!AC||muted)return;const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);let out=g;
  if(q){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=q;g.connect(fl);out=fl}
  if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-1,1);out.connect(p);p.connect(ambBus)}else out.connect(ambBus);o.start(t);o.stop(t+d+.05)}
function anz(d,v,type,f,{f2=0,q=1,delay=0,pan=0}={}){if(!AC||muted)return;if(!noiseBuf)noise(.001,.0001);const t=AC.currentTime+delay,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;
  fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);fl.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);
  if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p);p.connect(ambBus)}else g.connect(ambBus);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
const rp=()=>Math.random()*1.6-.8;
function bird(){const pan=rp(),sp=Math.random();let t=0;
  if(sp<.35){const b=2600+Math.random()*1600,n=3+(Math.random()*4|0);for(let i=0;i<n;i++){const f=b*(1+(Math.random()-.5)*.25);av(f,.07,{f2:f*(Math.random()<.5?1.35:.72),v:.018,delay:t,pan});t+=.08+Math.random()*.07}}
  else if(sp<.6){const b=3400+Math.random()*900;for(let i=0;i<9;i++){av(b,.03,{f2:b*1.12,v:.012,delay:t,pan});t+=.045}}
  else if(sp<.85){const b=1800+Math.random()*700;av(b*1.3,.28,{f2:b,v:.02,at:.04,pan});av(b*1.15,.32,{f2:b*.85,v:.017,at:.04,delay:.36,pan})}
  else{const b=2200+Math.random()*500;av(b,.12,{f2:b*1.6,v:.016,pan});av(b*1.6,.09,{f2:b*1.2,v:.014,delay:.14,pan})}}
function cricket(){const pan=rp(),f=4300+Math.random()*700,n=2+(Math.random()*3|0),v=.004+Math.random()*.005;for(let i=0;i<n;i++)av(f,.022,{v,delay:i*.048,pan,at:.003})}
function owl(){const pan=rp()*.6,f=340+Math.random()*40;av(f,.38,{f2:f*.94,v:.03,at:.07,pan,q:900});av(f*.94,.22,{f2:f*.9,v:.022,at:.04,delay:.62,pan,q:900});av(f*.97,.48,{f2:f*.88,v:.028,at:.07,delay:.9,pan,q:900})}
function frog(){const pan=rp(),f=120+Math.random()*60;for(let i=0;i<5;i++)av(f,.03,{type:'square',v:.016,delay:i*.028,pan,q:700})}
function drip(){const pan=rp(),f=1300+Math.random()*1500;av(f,.09,{f2:f*.55,v:.04,pan});if(Math.random()<.4)av(f*1.5,.06,{f2:f*.9,v:.012,delay:.12,pan})}
function chime(){const pan=rp(),f=[1047,1175,1319,1568,1760,2093][Math.random()*6|0];av(f,2.4,{v:.012,at:.01,pan});av(f*2.76,1.2,{v:.004,pan})}
function smith(){const pan=rp()*.7,n=2+(Math.random()*3|0);for(let i=0;i<n;i++){av(1450,.18,{type:'triangle',v:.012,delay:i*.42,pan});anz(.03,.02,'highpass',3000,{delay:i*.42,pan})}}
function squeak(){const pan=rp();for(let i=0;i<2;i++)av(5200,.04,{f2:7200,v:.006,delay:i*.09,pan})}
function rumble(){anz(2.6,.12,'lowpass',110,{f2:60,q:.7,pan:rp()*.4})}
function pop(){anz(.02+Math.random()*.03,.05+Math.random()*.05,'highpass',2500+Math.random()*3000,{pan:rp()*.4})}
// footsteps: what a foot sounds like on the ground it lands on (left and right slightly apart)
function stepSnd(surf,foot){if(!AC||muted)return;const k=foot?1.06:.95,j=.9+Math.random()*.2;
  if(surf==='grass'){noiseF(.08,.14,'bandpass',3200*j,1.2);noiseF(.05,.06,'lowpass',600,0)}
  else if(surf==='wood'){tone(190*k*j,.07,'triangle',.07,130);noiseF(.03,.03,'bandpass',1300,1.5)}
  else if(surf==='stone'){noiseF(.035,.12,'highpass',2600*j,.8);tone(150*k,.035,'triangle',.035)}
  else if(surf==='snow'){noiseF(.11,.16,'bandpass',1700*j,.9);noiseF(.07,.06,'highpass',4500,.7,.03)}
  else if(surf==='soft'){noiseF(.09,.16,'lowpass',650*j,.8)}
  else if(surf==='water'){noiseF(.14,.18,'bandpass',900*j,.8);tone(500*j,.08,'sine',.02,900)}
  else{noiseF(.065,.22,'bandpass',950*j*k,1);tone(95*k,.04,'triangle',.035)}}
function noiseF(d,v,type,f,q,delay=0){if(!AC||muted)return;if(!noiseBuf)noise(.001,.0001);const t=AC.currentTime+delay,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(OUT||master);s.start(t,Math.random()*.6);s.stop(t+d+.03)}
function surfAt(x,y){const t=ter[y]&&ter[y][x];if(t==='bridge'||t==='plank'||cur.indoor||B.floor==='planks')return'wood';const bio=cur.bio;
  if(bio==='snow')return'snow';if(bio==='cave'||bio==='fort'||bio==='temple'||String(cur.id).includes('#'))return pathTiles.some(p=>p[0]===x&&p[1]===y)?'dirt':'stone';
  if(pathTiles.some(p=>p[0]===x&&p[1]===y))return'dirt';if(bio==='shroom')return'soft';return'grass'}
// the reverb opens up underground and in stone halls, and closes in outdoors
function placeReverb(){if(!revOut||!cur)return;const under=cur.hole||cur.dark||String(cur.id).includes('#');revOut.gain.setTargetAtTime(cur.indoor?.16:under?(cur.bio==='temple'?.5:.38):cur.bio==='shroom'?.16:.07,AC.currentTime,.6)}
