// ================= Tumbledown and the Petal Road, given a shape =================
// Both were a lawn with trees round it. Nothing that stood in them has moved: every tile they had is where it was. New ground opens
// off their south and east sides, by paths of its own, and the ground has a lie: a hill, a lane going down, a bluff, a ford.
// The way out of a place that used to be at its edge still is where it was: the wood there is deep now, and the new ground lies past it.
// ---------- what is new in them ----------
{const t0=p3Textures;p3Textures=function(){t0();
 b3Tex('vl_peg',b3Paint(14,10,1943,({F,P})=>{F(0,0,14,10,'#e8dcb8');F(0,0,14,1,'#fff4d4');F(0,9,14,1,'#a89468');for(const[x,y]of[[2,3],[3,2],[3,3],[3,4],[3,5],[3,6],[4,5],[7,3],[7,4],[7,5]])P(x,y,'#5a3018');for(let i=6;i<12;i+=2)P(i,7,'#8a5a30')}));
 b3Tex('vl_tape',b3Paint(24,4,1944,({F})=>{F(0,0,24,4,'#f0d068');for(let i=0;i<24;i+=3)F(i,i%2?0:1,1,i%2?4:2,'#6a4018')}))}}
Object.assign(B3MAT,{vl_peg:6,vl_tape:6});
ktMore({
 // the lower lane's bridge: old stone, worn hollow down the middle. v0 has the north wall, v1 the south
 vlbridge:{n:'Stone bridge',g:'Water & camp',flat:1,vs:2,f(M,{x,z,v}){const c=z-12,s=v?1:-1;b3Box(M,'k_cobble',x-12,x+12,-3,3.4,c-12,c+12,{top:'k_cobble',ol:false});kbx(M,'stoneD',x,c+s*10.4,24,4.6,3,12);for(const a of[-6.2,6.2])kbx(M,'stone',x+a,c+s*10.4,12,6,12,14.4+(a>0?.5:0));if(v){b3Box(M,'soot',x-6,x+6,-3,1.5,c+12,c+12.4,{ol:false,sh:.3})}}},
 // the fire on the lookout, laid and never lit: v1 is lit
 vlbeacon:{n:'Beacon',g:'Light',big:1,vs:2,f(M,{x,z,v}){const c=z-12;p3Drum(M,'k_cobble','k_cobble',x,c,17,14,0,9);p3Drum(M,'k_cobble','soot',x,c,13,11,9,19);for(let i=0;i<4;i++){const a=i*1.571+.78;p3Beam(M,'p_iron',[x+Math.cos(a)*9,18,c+Math.sin(a)*9],[x+Math.cos(a)*13,37,c+Math.sin(a)*13],2.2)}for(const h of[24,33])for(let i=0;i<8;i++){const a=i*.785,b=a+.785,r=h>30?12.6:10.6;p3Beam(M,'p_iron',[x+Math.cos(a)*r,h,c+Math.sin(a)*r],[x+Math.cos(b)*r,h,c+Math.sin(b)*r],1.6)}
   for(let i=0;i<6;i++){const a=i*1.047;p3Beam(M,v?'soot':'wood',[x+Math.cos(a)*8,20,c+Math.sin(a)*8],[x-Math.cos(a+.3)*3,37,c-Math.sin(a+.3)*3],3)}if(v){kfire(M,x,c,25,10,24);kfire(M,x+4,c-2,24,7,15)}}},
 vlpeg:{n:'Numbered peg',g:'Garden',f(M,{x,z}){const c=z-6;p3Post(M,'woodL',x,c,2,0,13);p3Q(M,'vl_peg',[x-7,8,c+1.6],[x+7,8.6,c+1.6],[x+7,16.6,c+1.6],[x-7,16,c+1.6],{ref:[x,12,c-20]});p3Q(M,'woodL',[x-7,8,c+.6],[x+7,8.6,c+.6],[x+7,16.6,c+.6],[x-7,16,c+.6],{ref:[x,12,c+30]})}},
 // flat stones to cross on: their tops are worn
 vlstep:{n:'Stepping stone',g:'Water & camp',flat:1,vs:3,f(M,{x,z,v}){const R=rng(v*91+7),c=z-12,n=v===2?2:1;M.c0=[x+40,c+40];for(let i=0;i<n;i++){const X=x+(n>1?(i?5.6:-5.4):(R()-.5)*3),Z=c+(n>1?(i?4:-4):(R()-.5)*3),r=n>1?6.4:9.6,g=[[1.02,-3],[1,1.6],[.86,3]].map(([k,h])=>[...Array(7)].map((_,q)=>{const a=(q+.3*((q*7+v*3)%5)/5)*Math.PI/3.5,p=r*k*(.86+.24*((q*13+v*5+i*3)%7)/7);return[X+Math.cos(a)*p,h,Z+Math.sin(a)*p]}));
   for(let q=0;q<7;q++){const p=(q+1)%7;for(let k=0;k<2;k++)b3Face(M,'ld_rock',[g[k][q],g[k][p],g[k+1][p],g[k+1][q]],[[q*5+9,20-k*6],[q*5+14,20-k*6],[q*5+14,14-k*6],[q*5+9,14-k*6]],64,64,{ol:false,ref:[X,0,Z]});b3Face(M,'ld_rock',[g[2][q],g[2][p],[X,3.3,Z]],[g[2][q],g[2][p],[X,0,Z]].map(t=>[t[0]-X+30,(t[2]-Z)*.6+40]),64,64,{ol:false,ref:[X,-20,Z]})}}}}});
Object.assign(KTPLANT,{turnip:{n:'Turnips',g:'Garden',solid:0,flat:0,c:[{a:'violet',leaf:KGL.fresh},{a:'magenta',leaf:KGL.fresh}],f:(s,c,i)=>kgS(s,24,18,c,k=>{for(const[x,q]of[[-6.4,0],[5.6,1]]){const r=3.5+k.R()*1.2+q*.4;kgTuft(k,5,9+k.R()*3,.85,2.1,.3,{leaf:1,foot:2,x:k.cx+x});kgDisc(k,k.cx+x,k.by-r*.55,r,r*.8,6,2)}})}});

function vlGrow(id,W,H,fn){const M=MAPS[id],old=M.rows.map(r=>[...r]),g=[],w0=old[0].length,h0=old.length,R=rng(hashStr(id)+77);for(let y=0;y<H;y++){g.push([]);for(let x=0;x<W;x++)g[y].push(y<h0&&x<w0?old[y][x]:' ')}
 const bare=c=>c===','||c==='.'||c===' '||c==='T',A={g,W,H,R,at:(x,y)=>g[y]&&g[y][x],
  // open ground, with a ragged edge
  open(cx,cy,rx,ry,e){for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const d=Math.hypot((x-cx)/rx,(y-cy)/ry)+(hash(x*5+3,y*7+1)-.5)*(e==null?.22:e);if(d<=1&&(g[y][x]===' '||g[y][x]==='T'))g[y][x]=R()<.62?',':'.'}},
  wood(cx,cy,rx,ry){for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const d=Math.hypot((x-cx)/rx,(y-cy)/ry)+(hash(x*3+1,y*5+7)-.5)*.5;if(d<=1&&(g[y][x]===','||g[y][x]==='.'))g[y][x]='T'}},
  path(P,c){for(let i=1;i<P.length;i++){let[x,y]=P[i-1];const[a,b]=P[i];for(let n=0;n<200;n++){if(bare(g[y][x]))g[y][x]=c||'=';if(x===a&&y===b)break;const dx=a-x,dy=b-y;if(Math.abs(dx)>=Math.abs(dy))x+=Math.sign(dx);else y+=Math.sign(dy)}}},
  put(x,y,c){if(!bare(g[y][x]))throw new Error(id+': something stands at '+x+','+y+': '+g[y][x]);g[y][x]=c},
  fill(x0,y0,x1,y1,c){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(bare(g[y][x]))g[y][x]=typeof c==='function'?c(x,y):c}};
 fn(A);
 // trees three deep round whatever is open, thinner behind that; past them there is only the dark of the wood
 const near=(x,y,n)=>{for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const c=g[y+j]&&g[y+j][x+i];if(c&&c!==' '&&c!=='T')return true}return false},out=g.map(r=>r.slice());
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]===' '||g[y][x]==='T')out[y][x]=near(x,y,2)||near(x,y,4)&&hash(x*11,y*3)<.72?'T':' ';
 M.rows=out.map(r=>r.join(''));M.legend[' ']={m:4,t:'deep'};return M}

// ---------- Tumbledown ----------
vlGrow('town',66,52,A=>{
 // the lower lane: down past Pebble's, over the brook
 A.path([[17,28],[17,33],[15,36],[15,39]]);A.open(17,30,2.4,3.4);A.open(11,42,10.5,7,.2);A.open(16,35,3.6,3.4);A.fill(16,35,20,39,',');
 A.path([[15,39],[19,39]]);A.path([[15,39],[15,47],[17,47]]);A.path([[9,39],[6,39],[6,42],[4,42]]);
 for(const[x,y]of[[7,30],[8,30],[7,31],[8,31],[7,32],[8,32],[8,33],[9,33],[8,34],[9,34],[9,35],[10,35],[9,36],[10,36],[9,37],[10,37],[9,38],[10,38],[11,38],[9,41],[10,41],[11,41],[8,42],[9,42],[10,42],[8,43],[9,43],[8,44],[9,44],[7,45],[8,45],[9,45],[7,46],[8,46],[7,47],[8,47],[6,48],[7,48],[8,48],[6,49],[7,49],[6,50],[7,50],[6,51],[7,51]])A.g[y][x]='~';
 for(let x=9;x<12;x++){A.g[39][x]='Ƀ';A.g[40][x]='ƀ'}A.put(14,38,'Ḹ');
 for(const[x,y]of[[13,45],[3,45],[20,43]])A.put(x,y,'Ŵ');for(const[x,y]of[[10,43],[6,46],[11,37],[8,36],[10,44]])if(A.at(x,y)!=='~')A.put(x,y,'ř');A.put(3,47,'Ċ');A.put(8,41,'Ḇ');A.put(12,42,'Ǥ');A.put(20,40,'Ḅ');
 // the turnip terraces, by the gate past Fennel's
 A.open(41,30,2.6,4);A.open(46,39,14,6.4,.16);A.open(36,34,4.5,3);A.path([[41,20],[42,22],[42,27],[41,31],[41,35],[37,35]]);A.path([[32,31],[32,33],[37,35]]);A.path([[41,35],[47,36],[47,44],[56,44]]);
 for(let x=34;x<60;x++)if(A.at(x,40)!=='='&&A.at(x,40)!=='T'&&A.at(x,40)!==' '&&x!==46&&x!==48)A.put(x,40,'|');
 A.fill(50,36,57,36,'ŧ');A.fill(50,38,57,38,'ŧ');A.fill(35,37,44,37,'ŧ');A.fill(36,42,44,42,'ŧ');for(const[x,y]of[[49,36],[49,38],[45,37],[45,42]])A.put(x,y,'ṗ');A.fill(56,41,59,44,',');A.put(43,34,'ḃ');A.put(53,34,'ʂ');A.put(59,41,'Ċ');A.put(39,44,'Ḇ');
 // the lookout, east of the steps to Rowcross
 A.open(52,6,8.6,4.4,.2);A.open(45,7,3,2.4);A.path([[42,8],[46,8],[49,6],[55,6]]);A.put(56,5,'Ḟ');A.put(53,4,'Ḇ');A.put(59,3,'Ċ');
});
landOn('town',(x,y)=>{
 const hill=46*landBox(x,y,16.5,0,31.4,7.7,4.8),lane=-36*landEase((y-28)/9)*landBox(x,y,0,28,22,60,3),terr=-(18*landEase((y-30)/3.4)+18*landEase((y-39.2)/1.5))*landBox(x,y,31,28,70,60,3),w=x+.7*Math.sin(y*1.7)+.4*Math.sin(y*.6),look=54*Math.max(landBox(w,y+.5*Math.sin(x*1.1),49.6,-9,80,8.6,1.5),landEase((x-43)/7.4)*landBox(x,y,43,6.6,52,8.4,2.2));
 return hill+lane+terr+look});
landRock('town');
const VLB=()=>!!flags&&!!flags.beaconLit;
{const M=MAPS.town;Object.assign(M.legend,{'Ƀ':Object.assign({t:'bridge',path:1},ktProp('vlbridge')),'ƀ':Object.assign({t:'bridge',path:1},ktProp('vlbridge',{v:1})),'Ŵ':ktTree('willow'),'ř':gvPlant('reeds',['cattail','reeds','waterflag'],{solid:0}),'Ċ':{chest:{small:1}},'Ḇ':ktProp('seat',{as:'bench'}),'Ǥ':ktProp('barrow'),'Ḅ':ktProp('barrels'),'Ḹ':ktProp('lamppost',{as:'lamp',lamp:'w',lh:40,r:4}),
  'ŧ':gvPlant('turnips',['turnip'],{solid:0}),'ṗ':ktProp('vlpeg'),'ḃ':ktProp('barrow',{v:1}),'ʂ':ktProp('sackpile'),'Ḟ':ktProp('vlbeacon',{big:1})});
 const lane=(a,b)=>({get say(){return flags.firstBucket==='lane'?a:b}});
 M.bld.push(ktHouse('cottage',18,38,{n:'The Lower Lane, first door',lit:1,r:{cover:'thatch',win:'B',dye:{plaster:'#e6d3b0',shutA:'#8a4a3a'}},door:lane('A clean bucket, upside down on the step. Somebody has polished it.','Three buckets in a row by the step. All dry.')}),
  ktHouse('roundhouse',18,46,{n:'The Lower Lane, last door',lit:1,door:{say:'Nine pairs of boots on the step. The smallest pair is on top.'}}),
  ktHouse('cottage',4,41,{n:'The Lower Lane, over the water',w:3,r:{w:3,roof:'front',cover:'shingle',door:'P',win:'B',dye:{shingle:'#5a7a8a',plaster:'#dcdcc8'}},door:lane('Wet footprints, going in. Small ones.','A note on the door: GONE UP TO THE PUMP. BACK WHEN IT WORKS.')}),
  ktHouse('pavilion',54,43,{n:'The Judging Tent',w:3,s:'cottage',r:{w:3,like:'cottage'},door:{say:'Thirty places laid out for turnips. The winner\'s is empty. The king took it with him to announce it.'}}));
 const g0=M.ground;M.ground=function(g){g0&&g0.call(this,g);const R=rng(501);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(this.rows[y][x]==='ŧ'){const X=x*TW,Y=y*TH;for(let j=-1;j<TH+1;j++)for(let i=(this.rows[y][x-1]==='ŧ'?0:-3);i<TW+(this.rows[y][x+1]==='ŧ'?0:3);i++){if((i<0||i>=TW||j<0||j>=TH)&&R()<.5)continue;g.fillStyle=j%4===0?'#3a2618':R()<.22?'#7a5638':j%4===2?'#6a482e':'#54381f';g.fillRect(X+i,Y+j,1,1)}}}}
LIVED.town.hens.push([18,41,3]);LIVED.town.lines.push([11,14,45]);
const VLPEG=['Number nine. Grown by Pebble. Measured by Pebble.','Number twelve. Measured four times. Somebody has oiled it.','Number three. A small sign: DO NOT SING TO IT.','Number twenty. It has a neighbour\'s ribbon on it. The ribbon has been cut.','Number one. It was number two until yesterday.'];
Object.assign(FL,{vlpeg:{n:'A Numbered Peg',d:o=>VLPEG[((o&&o.tx||0)+(o&&o.ty||0)*3)%5],acts:[]},turnips:{n:'Turnips',d:'Entered for longest. They are still growing, very slowly.',acts:[]},
 vlbeacon:{n:'The Lookout Fire',d:()=>VLB()?'It is still going. You can see it from the square.':'Laid, dry, and never lit. The whole vale is under it.',renew:1,acts:[{n:'Light it',r:'safe',f:o=>{if(VLB())return'It is lit.';flags.beaconLit=1;vlFire();SFX.fire?SFX.fire():SFX.perk(1);shareXP(12);return'It takes at once. Somebody down in the square looks up.'}}]}});
function vlFire(){if(!cur||cur.id!=='town'||!VLB())return;const p=props.find(q=>q.kind==='vlbeacon');if(!p||p.lit)return;p.lit=1;p.m3o=Object.assign({},p.m3o,{v:1});p.m3M=undefined;p.img=()=>ktPic('p','vlbeacon',{v:1})||S.pile;lamps.push({x:p.x,y:p.y-34,k:'f',tx:p.tx,ty:p.ty,r:7});fov()}
{const M=MAPS.town,ol=M.onLoad;M.onLoad=function(){ol&&ol.call(this);vlFire()}}

// The apple. A boy drops it off his end of the bridge, his sister takes her time, and it hangs over the dog's nose until her hand is under it.
// Then she throws it back. They have been at it since before he came, and they go in when it gets dark.
Object.assign(PX_NPC,{appleboy:'slingboy',applegirl:'slinggirl',appledog:'lanedog'});
const vlKids=()=>!cartOn()&&!lnSet()&&dayLight()>.5;
NPCS.push({id:'appleboy',name:'A boy with an apple',map:'town',still:1,nolane:1,face:1,x:9,y:40,when:vlKids,spr:()=>S.gob[0],talk:()=>({start:'a',a:{t:pick(['She always gets it.','Watch this. No, wait. Now.'])}})},
 {id:'applegirl',name:'His sister',map:'town',still:1,nolane:1,face:-1,x:11,y:40,when:vlKids,spr:()=>S.gob[1],talk:()=>({start:'a',a:{t:pick(['I\'ve got it. I\'ve got ages.','Don\'t help.'])}})},
 {id:'appledog',name:'Their dog',map:'town',still:1,nolane:1,face:1,x:10,y:40,when:vlKids,spr:()=>S.gob[2],talk:()=>({start:'a',a:{who:'narr',t:'He does not look at you. He is looking at the apple.'}})});
// at dusk they go in: across the lane to the last door, one after another. In the morning they are out again before he looks
const VLH=['appleboy','appledog','applegirl'],VLT={t:0};
function vlTick(){const t=performance.now();if(t-VLT.t<900||cutscene||fadeT>0)return;VLT.t=t;const here=VLH.map(id=>npcs.find(n=>n.id===id&&!n.gone)),out=vlKids();
 if(!out){VLH.forEach((id,i)=>{const n=here[i];if(!n||n._home)return;n._home=1;const p=gnPath([n.x,n.y===40?39:n.y],[18,47]);later(.3+i*1.1,()=>{if(npcs.includes(n))sfGo(id,p,3.4,()=>{n.gone=1})})})}
 else if(!here.some(Boolean)&&!(vis[40]&&vis[40][10]))for(const id of VLH){npcs=npcs.filter(n=>n.id!==id);placeNpc(NPCS.find(n=>n.id===id))}}
{const M=MAPS.town,ot=M.onTick;M.onTick=function(){ot&&ot.apply(this,arguments);vlTick()}}
const vlApple=(()=>{let c;return()=>{if(c)return c;c=document.createElement('canvas');c.width=7;c.height=8;const g=c.getContext('2d'),F=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x,y,w,h)};F(1,1,5,7,'#4a1210');F(0,2,7,5,'#4a1210');F(1,2,5,5,'#c8302a');F(2,2,2,2,'#f07a5a');F(4,5,2,2,'#96201e');F(3,0,1,2,'#5a3a1c');F(4,0,2,1,'#6aa03c');return c}})();
C6.ov.push(()=>{if(!cur||cur.id!=='town'||state==='title')return;const a=npcs.find(n=>n.id==='appleboy'&&!n.gone),b=npcs.find(n=>n.id==='applegirl'&&!n.gone);if(!a||!b||a.x!==9||b.x!==11||!vis[40]||!vis[40][10])return;
 const t=(performance.now()/1000)%15,xa=TX(9)+7,xb=TX(11)-7;let x,h;if(t<1.4){x=xa;h=31}else if(t<1.9){const k=(t-1.4)/.5;x=xa+(TX(10)-xa)*k;h=31-9*k*k}else if(t<10.6){const k=(t-1.9)/8.7;x=TX(10);h=22-4.4*k}else if(t<12.4){const k=(t-10.6)/1.8;x=TX(10)+(xb-TX(10))*k;h=17.6+8*k}else if(t<13.2){x=xb;h=26}else if(t<14){const k=(t-13.2)/.8;x=xb+(xa-xb)*k;h=26+5*k+16*Math.sin(k*3.14)}else{x=xa;h=31}
 const y=FY(40)-1,p=w2s(x,y,h),z=C3.active?c3S(trnV(x,y)[1],riseAt(x,y)):SC,y1=C3.active?p[1]:p[1]-h*z,im=vlApple();ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(im,Math.round(p[0]-3.5*z),Math.round(y1-4*z),7*z,8*z);ctx.restore()});

// ---------- the Petal Road ----------
vlGrow('road',74,52,A=>{
 A.path([[20,10],[14,10],[8,9],[6,10]]);
 // the ford: a pool the brook makes, with an island in it and stones across
 A.path([[30,21],[31,25],[36,29],[40,33],[42,37],[46,40]]);A.open(40,33,4,4);A.open(47,43,16,7.6,.18);
 for(let y=36;y<50;y++)for(let x=28;x<66;x++){const m=42.6+1.5*Math.sin(x*.33)+.6*Math.sin(x*.9),w=1.15+.35*Math.sin(x*1.3),pool=Math.hypot((x-48)/7,(y-43)/3)+(hash(x*3,y*9)-.5)*.16,isle=Math.hypot((x-48)/2.6,(y-43)/1.15);if(isle<1){A.g[y][x]=',';continue}if((Math.abs(y+.5-m)<w||pool<1)&&!'='.includes(A.g[y][x]))A.g[y][x]='~'}
 for(const x of[47])for(let y=39;y<48;y++)if(A.at(x,y)==='~')A.g[y][x]='ș';A.put(48,43,'Ŵ');A.put(49,44,'Ḇ');A.put(46,43,'p');A.put(50,43,'p');A.put(56,46,'p');A.put(39,47,'Ċ');A.path([[47,48],[41,48]]);
 for(const[x,y]of[[41,40],[54,40],[42,45],[55,45],[36,41],[60,42],[40,41]])if(',.'.includes(A.at(x,y)))A.put(x,y,'ř');for(const[x,y]of[[36,44],[59,40]])if(',.'.includes(A.at(x,y)))A.put(x,y,'Ẁ');
 // the miller's rye, and the barn it goes to
 A.open(48,24,4,4);A.open(60,24,11,7,.16);A.path([[31,24],[40,25],[48,24],[56,24],[66,22]]);A.fill(52,26,63,28,'ẘ');A.fill(53,20,59,22,'ẘ');A.fill(66,17,71,21,',');A.put(58,29,'Ċ');A.put(64,23,'ḃ');A.put(65,26,'ḧ');A.put(66,26,'ḧ');A.put(68,24,'p');
});
landOn('road',(x,y)=>{const u=x+.8*Math.sin(y*1.25)+.35*Math.sin(y*2.9),v=y+.7*Math.sin(x*.95)+.3*Math.sin(x*2.3),bluff=56*Math.max(landBox(u,v,-20,-20,10.6,16.2,1.6),landBox(u,v,-20,-20,14,13.4,1.6),landEase((21.4-x)/8)*landBox(x,y,0,9.6,22,11.6,1.8)),mill=24*landBox(x,y,29,17.4,45.6,22.6,3),ford=-40*landEase((y-28.5)/8)*landBox(x,y,30,28,74,60,8),rye=16*landBox(x,y,53,18,74,31,4);
 return Math.max(bluff,mill)+ford+rye});
landRock('road');
{const M=MAPS.road;Object.assign(M.legend,{'ș':{t:'bridge',path:1,prop:Object.assign({},ktProp('vlstep').prop)},'Ŵ':ktTree('weepcherry'),'Ẁ':ktTree('willow'),'ř':gvPlant('reeds',['cattail','reeds','waterflag'],{solid:0}),'Ċ':{chest:{small:1}},'Ḇ':ktProp('seat',{as:'bench'}),'ẘ':gvPlant('rye',['wheat'],{solid:0}),'ḃ':ktProp('barrow'),'ḧ':pr(HAY,'hay')});
 M.bld=(M.bld||[]).concat([ktHouse('barn',68,20,{n:'The Miller\'s Barn',w:5,r:{w:5},door:{say:'Rye to the rafters, and a cat on top of it. The miller\'s mark is on the door.'}})])}
(LIVED.road.hens=LIVED.road.hens||[]).push([63,25,4]);(LIVED.road.stuff=LIVED.road.stuff||[]).push([57,25,'scare']);
Object.assign(FL,{rye:{n:'Rye',d:'Up to your chest. It moves a little after the wind does.',acts:[]}});
