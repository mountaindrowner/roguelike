// node resize.js : the picture keeps to the window: made bigger, smaller, turned on its side, stepped down for speed, and after a frame that broke half way
const H=require('./H.js');H.run('resize',async h=>{await h.start("",'town','start');const ok=n=>h.ev(()=>{const w=innerWidth,H=innerHeight,s=SC,c=cw;resize();const good=Math.abs(SC-s)<.001&&cw===c;return[good,'scale',s,'canvas',c+'x'+ch,'window',w+'x'+H].join(' ')}).then(r=>h.log(r.startsWith('true')?'pass':'FAIL',n,r));
 for(const[w,H2]of[[1280,720],[700,500],[1600,900],[390,844]]){await h.p.setViewportSize({width:w,height:H2});await h.sleep(900);await ok(w+'x'+H2)}
 await h.ev(()=>{QSTEP=1;resize()});await h.sleep(600);await ok('stepped down');await h.ev(()=>{QSTEP=0;resize()});await h.sleep(400);
 await h.ev(()=>{const f=c3Compose;let n=0;c3Compose=function(){if(n++===3)throw new Error('on purpose');return f.apply(this,arguments)}});await h.sleep(900);await ok('after a broken frame')},{max:50000});
