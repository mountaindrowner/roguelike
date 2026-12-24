// ================= Petalfall Grove, in 3D, from the library =================
// The Petal Shrine and Ashlow's house in the north-west; an orchard; a pond with a jetty, and its brook under two bridges;
// the wolf wood along the east; and in the middle the dial-keepers' garden, which is one great sundial: the paving is its face,
// the bronze blade throws no true shadow, and the Dial House holds the sealed door. Sorrel camps by the standing stones.
// The plan of it is painted by tools/maps.py ("Petalfall Grove"); this file says what each letter is.
C3MAPS.add('grove');
// a plant from the library with a part to play in the game (as: what a click on it says and does)
const gvPlant=(as,k,o)=>{const e=ktPlant(k,o);e.prop.kind=as;return e};
// ---- a round stone face let into the ground: numerals round the rim, worn away where the grass has come back ----
function gvDial(g,cx,cy,R,o){const x0=Math.max(0,cx-R|0),y0=Math.max(0,cy-R/2|0),w=R*2|0,h=R|0,I=g.getImageData(x0,y0,w,h),d=I.data,nz=gnoise(rng(o.seed),11,w,h),nf=gnoise(rng(o.seed+1),4,w,h),TAU=Math.PI*2,N=o.marks||12;
  const S=o.stone||[[168,160,142],[156,148,131],[178,170,152],[146,139,124]],put=(i,c,k)=>{d[i]=c[0]*k;d[i+1]=c[1]*k;d[i+2]=c[2]*k};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x0+x+.5-cx)/R,v=(y0+y+.5-cy)/(R/2),r=Math.hypot(u,v);if(r>=1)continue;const n=nz(x,y),f=nf(x,y),i=(y*w+x)*4;
    if(n*.62+f*.38>o.wear-(r>.86?.05:0)-(r>.96?.05:0))continue;
    const a=(Math.atan2(v,u)+TAU*1.25)%TAU,px=1/R;let c,k=1;
    const ring=(b,t)=>Math.abs(r-b)<t*px;
    if(r>.9){const s=a/TAU*N*4;c=S[(s|0)*7%4];if((s%1)*TAU*r*R/(N*4)<1.1||ring(.905,.9))k=.62}
    else if(r>.64){const s=a/TAU*N,q=(s+.5)%1-.5,arc=q*TAU*r*R/N,big=(Math.round(s)%N)%(N/4)===0;c=S[(s*2|0)*3%4];k=1.08;if(ring(.645,1)||ring(.895,.9))k=.6;
      // the marks of the hours: inlaid, long at the quarters
      if(Math.abs(arc)<(big?2.6:1.5)&&r>(big?.69:.75)&&r<.85){c=o.inlay;k=1+.18*(f-.5)}}
    else if(r>.6){c=o.inlay;k=.82+.3*f}
    else if(o.rays&&r>.14){const s=a/TAU*N,q=Math.abs((s+.5)%1-.5)*2,t=(r-.14)/.46;if(q<.8*(1-t)){c=o.inlay;k=.92+.25*(f-.5)}else{c=S[1+(s|0)%2];k=.96}if(Math.abs(q-.8*(1-t))<.05)k*=.75}
    else{const b=r>.36?1:r>.14?2:3,m=b===1?24:b===2?12:4,s=a/TAU*m;c=S[((s|0)*5+b)%4];if((s%1)*TAU*r*R/m<1||ring(.36,.9)||ring(.14,.9))k=.62}
    // the shadow that has not moved since the Hour
    if(o.hour!=null&&r<.88&&r>.05){let q=Math.abs(a-o.hour);q=Math.min(q,TAU-q);if(q*r*R<7-5*r)k*=.52}
    k*=.9+.2*f;const lift=n>o.wear*.93?.8:1;put(i,c,k*lift)}
  g.putImageData(I,x0,y0)}
const gvFeet=()=>({m:5});
// the wood goes on past the edge of the map, so the lens never sees where the ground stops; `skip` leaves the way out open
function gvBeyond(kinds,skip){const n0=trees.length,add=(x,y)=>{const t=treeOf(kinds[x<8||x>MW-9?0:1].tree,x+40,y+40),h=hash(x+90,y+70);if(t)trees.push({raw:t,img:treeAged(t),x:TX(x)+(h*8|0)-4,y:FY(y)+2,tx:x,ty:y,ph:h*6,out:1})};
  for(let y=1;y<MH;y++)for(const x of[-4,-3,-2,-1,MW,MW+1,MW+2,MW+3])if((x*3+y)%2&&!(x>=MW&&y>=skip[0]&&y<=skip[1]))add(x,y);return trees.length-n0}
Object.assign(MAPS.grove,{
 legend:{E:exitTo('town','west'),T:ktTree('blossom','plum','blossom','cherry','blossom','spring'),C:ktTree('weepcherry','cherry','blossom'),W:ktTree('willow','goldwillow','willow'),V:ktTree('oak','twinoak','birch','oldoak','fir','hazel','mossoak'),A:ktTree('apple','pear','plum'),X:ktTree('wisteria','blossom','wisteria'),S:ktTree('stopwood','bone'),
  // the shrine
  Y:ktProp('altar',{as:'shrine',lamp:'w',lh:18,r:4,big:1}),l:ktProp('stonelamp',{as:'lamp',v:1,lamp:'r',lh:22,r:3}),
  // Ashlow's yard
  B:ktProp('beehive'),w:ktProp('wellold'),z:{},
  // the water
  N:Object.assign({t:'bridge',path:1},ktProp('bridge')),J:Object.assign({t:'bridge',path:1},ktProp('dock')),y:Object.assign(gvPlant('lily',['lotus','lilypad','lotus']),{m:3}),q:Object.assign(ktProp('boat',{solid:0}),{m:3}),r:gvPlant('reeds',['cattail','reeds','waterflag'],{solid:0}),h:ktProp('crates'),
  // the stone garden
  G:ktProp('gardenwall'),g:ktProp('gardenwall',{v:1}),k:ktProp('gardenwall',{v:2}),M:ktProp('moongate',{solid:0,big:1}),'%':gvFeet(),n:ktProp('pillar'),m:ktProp('pillar',{v:1}),I:ktProp('gnomon',{as:'dialblade'}),
  c:ktProp('stonelamp',{as:'lamp',v:2,lamp:'i',lh:22,r:3}),P:ktProp('floorplate',{as:'plate',solid:0}),U:ktProp('bell',{as:'bell',big:1}),H:{hole:{to:'dial'}},s:ktProp('statue',{big:1}),F:ktProp('fallencol'),
  get D(){return flags.stones_done?{path:1}:ktProp('runedoor',{as:'sealdoor',big:1})},
  // the standing stones and the camp
  j:ktProp('runestone',{as:'stone'}),t:ktProp('tent'),f:ktProp('campfire',{lamp:'f',lh:6,r:3}),b:ktProp('bedroll',{solid:0}),e:ktProp('log'),u:{},O:gvPlant('ring','fairyring',{solid:0}),v:gvPlant('bush',['azalea','rose','bramble','hydrangea'],{solid:1}),
  $:{item:{k:'gold',v:14}},p:{item:{k:'mat',m:'petal'}},
  '1':mon('wolf',{pack:'gw'}),'2':mon('wolf',{pack:'gw'}),'3':mon('wolf',{pack:'gw'}),'4':mon('wolf',{elite:1,unique:1}),'5':mon('rat'),'6':mon('bat')},
 bld:[{s:'cottage',m3:'rotunda',x:10,y:6,w:5,dep:4,lit:1,n:'The Petal Shrine'},
  ktHouse('cottage',19,8,{n:'Sister Ashlow\'s House',lit:1,r:{cover:'shingle',win:'R',box:0,shut:0,door:'R',dye:{shingle:'#8a5a78',doorR:'#b05a7a',plaster:'#ecdcd0'}},door:{say:'Eleven brooms lean by the door, in order of how worn they are.'}}),
  ktHouse('ruin',41,23,{w:4,dep:3,n:'The Old Woodhouse',r:{w:4,dep:3}}),
  {s:'cottage',m3:'dialhouse',x:23,y:18,w:7,dep:3,n:'The Dial House',door:{hole:'dial',when:()=>flags.stones_done,no:'Three sleeping faces are cut into the door. None of them stirs.'}}],
 grow:[['garden',6,8,3,4,1.3],['garden',12,8,3,4,1.3],['garden',15,6,3,3],['kitchen',22,7,4,3,1.5],['meadow',20,9,9,4],['meadow',15,10,5,4],
  ['marsh',30,4,4,8,1.4],['marsh',40,8,4,5,1.4],['marsh',31,12,5,8,1.2],['marsh',33,20,4,22,1.3],
  ['meadow',2,14,9,14,1.3],['meadow',2,24,9,10,1.1],['meadow',11,15,9,4,1.2],['meadow',26,16,8,3,1.2],
  ['woodfloor',36,17,8,24,1.5],['night',39,27,5,4,1.2],['woodfloor',2,31,9,6,1.2],
  ['still',14,20,4,11,.8],['still',29,20,4,10,.8],['graveyard',17,20,12,3,.7],['garden',18,32,5,2,1.2],['garden',24,32,5,2,1.2],['meadow',10,35,23,5,1.5]],
 // the paving: the shrine's court, with the Morning's rays, and the garden's great dial with its one stuck shadow
 ground(g){gvDial(g,TX(10),TY(9)+2,108,{seed:5,wear:.74,marks:16,rays:1,inlay:[206,132,150],stone:[[196,184,170],[184,172,158],[206,194,180],[176,164,151]]});gvDial(g,TX(23),TY(25)-2,126,{seed:9,wear:.71,marks:12,inlay:[96,128,116],hour:Math.PI*1.32})},
 // how many faces on the door are lit, which plates are pressed, and whether the door is there at all
 sync(){const n=STONES.filter(s=>flags[s.id]).length,put=(p,v)=>{if((p.m3o.v||0)===v)return;p.m3o=Object.assign({},p.m3o,{v});p.m3M=undefined;p.img=()=>ktPic('p',p.m3k,{v})||S.pile};
  const d=props.find(p=>p.kind==='sealdoor');if(d){if(flags.stones_done){props=props.filter(p=>p!==d);map[d.ty][d.tx]=0}else{put(d,n);d.fw=bldgs.find(b=>b.m3==='dialhouse')}}// the door thins out with the house it is set in

  for(const p of props)if(p.kind==='plate')put(p,npcs.some(q=>q.def.puzzle&&q.x===p.tx&&q.y===p.ty)?1:0)},
 onLoad(){this.sync();if(state!=='title')gvBeyond([ktTree('blossom','cherry','plum'),ktTree('oak','fir','birch')],[13,18])},onWait(){stonesStep()},
 firstVisit(){later(1,()=>tockSay('Petalfall Grove. The petals here never finish falling. The shrine is at the end of the path, north-west. Mind the wolves: packs wake together.'))}});
Object.assign(LIVED,{grove:{lines:[[22,10,25]]}});
Object.assign(FL,{dialblade:{n:'The Great Sundial',d:'The shadow on the paving does not match the blade. It has pointed at the same hour for two hundred and forty years.',acts:[]}});
