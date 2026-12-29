// The recorded voices: is every clip of chapter one there, does it decode, and do the hero's sounds play?
//   node c01_heard.js        (needs the game served on 8771)
const H=require('./H.js');
H.run('heard',async h=>{
 await h.start("",'town',[31,21]);
 const r=await h.ev(async()=>{const bad=[];let n=0,s=0;audio();await AC.resume();
  const get=async u=>{const r=await fetch('voice/'+u+'.mp3');if(!r.ok)throw r.status;return AC.decodeAudioData(await r.arrayBuffer())};
  for(const k in VCD.k){const[v,d]=VCD.k[k];try{const b=await get(VCD.v[v]+'/'+k);n++;s+=b.duration;if(Math.abs(b.duration-d)>.15)bad.push(k+' '+b.duration+' not '+d)}catch(e){bad.push(k+' '+e)}}
  let f=0;for(const k in VCD.fx)for(const i of VCD.fx[k]){try{await get('hero/'+k+'_'+i);f++}catch(e){bad.push(k+i+' '+e)}}return{lines:n,secs:Math.round(s),fx:f,bad}});
 h.log(JSON.stringify(r));
 h.log('played',JSON.stringify(await h.ev(async()=>{VC.fxLog=[];const say=[];for(const k in VCD.fx)for(let i=0;i<12;i++){VC.fxAt=-9;VC.fxK={};vcEffort(k);await new Promise(r=>setTimeout(r,30))}await new Promise(r=>setTimeout(r,500));return VC.fxLog.length+' '+[...new Set(VC.fxLog)].length+' kinds of take'})));
 for(const [who,text] of [['nettle','Come up the hill.'],['narr','The lantern pulls him on.'],['snout','Was it attached to a man?'],['tock','You MOVED!'],['tock',"I'm Inch. Mostly I ask people things, and wait."],['tock','He has left something behind.']])
  h.log(who,JSON.stringify(await h.ev(async([w,t])=>{story([[w,t]],()=>{});await new Promise(r=>setTimeout(r,700));const o={voice:vcVoice(w),playing:!!VC.cur,key:VC.cur&&VC.cur.key};closeDlg();await new Promise(r=>setTimeout(r,300));return o},[who,text])));
});
