// the three on the bridge go in at dusk and are out again in the morning; the lookout fire is lit and stays lit after a save
const H=require('./H.js'),{B,AT}=require('./c12_lib.js');
H.run('kids',async h=>{await h.start(B+AT.stew+"flags.c12end=1;",'town',null);const ids=()=>h.ev(()=>['appleboy','applegirl','appledog'].map(i=>{const n=npcs.find(n=>n.id===i&&!n.gone);return n?[n.x,n.y]:0}));
 await h.ev(()=>{P.x=P.rx=13;P.y=P.ry=42;fov()});h.log('day',JSON.stringify(await ids()));await h.p.screenshot({path:'cam/kids0.jpg',type:'jpeg'});
 await h.ev(()=>{clock=Math.floor(clock/144000)*144000+104000;nextTick=clock+100;spend(100)});await h.sleep(3000);h.log('dusk',await h.ev(()=>dayLight()),JSON.stringify(await ids()));await h.p.screenshot({path:'cam/kids1.jpg',type:'jpeg'});await h.sleep(9000);h.log('night',JSON.stringify(await ids()));
 await h.ev(()=>{P.x=P.rx=54;P.y=P.ry=6;fov();clock+=80000;nextTick=clock+100;spend(100)});await h.sleep(2500);h.log('morning',await h.ev(()=>dayLight()),JSON.stringify(await ids()));
 h.log('fire',await h.ev(()=>FL.vlbeacon.acts[0].f()),await h.ev(()=>lamps.filter(l=>l.r===7).length));await h.ev(()=>{loadMap('road','start')});await h.sleep(800);await h.ev(()=>{loadMap('town','south')});await h.sleep(800);h.log('after going away and back',await h.ev(()=>[flags.beaconLit,lamps.filter(l=>l.r===7).length,props.find(p=>p.kind==='vlbeacon').m3o.v].join()))
},{max:70000});
