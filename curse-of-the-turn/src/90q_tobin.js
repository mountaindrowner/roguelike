// ================= Tobin's pump: C02.1, A place at the table (STORY.md) =================
// The pump is in the workshop, behind a door that was already in town. Nothing on the town's map is changed.
// A pull of the handle is four clicks. On one of them the water comes. The return wheel lets it through to the trough on the
// click its tooth is set to: too early and it falls back down the grate, too late and it goes up through the floor to a boot.
// The loose tooth makes the water a click late for as long as it sits on the delivery wheel. So the click you counted
// the first time is wrong once the tooth is out, and the boot tells you so.
// flags.tooth: unset on the delivery wheel · 0 in his hand · 1 to 4 the gap it fills. flags.firstBucket: 'kitchen' or 'lane'.
C3MAPS.add('tobinshop');
const TBS={n:0,rot:0,lever:0,out:null,flow:0,w:0,t:0,seq:null,fill:0,pud:0,wake:0,said:0};
const tbTooth=()=>flags&&flags.tooth!=null?flags.tooth:flags&&flags.pip_done?2:'d';

// ---------- the paint ----------
function tbTextures(){const T=(n,c,r)=>b3Tex(n,c,r),B=b3Paint;
  T('tb_flow',B(16,16,801,({F,R})=>{F(0,0,16,16,'#6ab4e4');for(let i=0;i<9;i++)F(R()*15|0,R()*12|0,1,4+(R()*4|0),R()<.6?'#c8ecff':'#4a90c8')}),1);
  T('tb_pool',B(32,16,809,({F,R})=>{F(0,0,32,16,'#3f8fc4');for(let i=0;i<22;i++)F(R()*28|0,R()*16|0,2+(R()*4|0),1,R()<.35?'#d4f0ff':R()<.5?'#6ab8e4':'#2f78ac')}),1);
  T('tb_tooth',B(8,8,802,({F})=>{F(0,0,8,8,'#ff8a3a');F(0,0,8,2,'#ffd08a');F(0,6,8,2,'#a8441a')}));
  T('tb_blue',B(8,8,803,({F})=>{F(0,0,8,8,'#4aa8f0');F(0,0,8,2,'#c0e8ff');F(0,6,8,2,'#2060a0')}));
  T('tb_tin',B(8,8,804,({F})=>{F(0,0,8,8,'#8a7a5a');F(0,0,8,1,'#c0ac80');F(0,7,8,1,'#4a3e2a')}));
  const wheel=(seed,gaps)=>B(40,40,seed,({g,P,F})=>{g.clearRect(0,0,40,40);for(let y=0;y<40;y++)for(let x=0;x<40;x++){const X=x-19.5,Y=y-19.5,r=Math.hypot(X,Y),a=Math.atan2(Y,X);if(r>19.4)continue;const sp=Math.abs(((a/(Math.PI/3))%1+1)%1-.5)>.36||r<6;if(r<13.4&&!sp)continue;
      const l=1+(-X-Y)/60;P(x,y,b3C(r>18.2?'#5e4416':r>13.4?(r<14.6?'#7a5a20':'#d8a63c'):r<3.4?'#4a3a2a':r<6?'#e8c060':'#b4862c',l))}
      if(gaps)for(let k=0;k<4;k++){const a=-Math.PI/2+k*Math.PI/2,cx=19.5+Math.cos(a)*15.8,cy=19.5+Math.sin(a)*15.8;for(let i=0;i<=k;i++){const o=(i-k/2)*2.6;F(Math.round(cx-Math.sin(a)*o-.5),Math.round(cy+Math.cos(a)*o-.5),1.6,1.6,'#2a1808')}}});
  T('tb_whD',wheel(805,0));T('tb_whR',wheel(806,1));
  T('tb_boot',B(8,8,807,({F})=>{F(0,0,8,8,'#a82a34');F(0,0,8,2,'#e0606a');F(0,6,8,2,'#6a141e')}));
  T('tb_board',B(40,8,808,({F})=>{F(0,0,40,8,'#5a3a22');F(0,0,40,1,'#8a6038');for(let k=0;k<4;k++)for(let i=0;i<=k;i++)F(5+k*10-(k*2.4)/2+i*2.4-.5|0,3,1.4,2,'#f0dca8')}))}
{const t0=p3Textures;p3Textures=function(){t0();tbTextures()}}
Object.assign(B3MAT,{tb_flow:0,tb_pool:0,tb_tooth:0,tb_blue:0,tb_tin:6,tb_whD:1,tb_whR:1,tb_boot:6,tb_board:6});

// ---------- the models ----------
// a wheel on the wall, turned by a: its face, its rim teeth, and the loose tooth if it is here (gap k is at the top on click k)
function tbWheel(D,tex,x,b,a,tooth,gaps){const h=31,z=b+8,R=15.4,Q=(X,Y,d)=>[x+X*Math.cos(a)+Y*Math.sin(a),h-X*Math.sin(a)+Y*Math.cos(a),z+(d||0)],ref=[x,h,z-20];
  p3Q(D,tex,Q(-R,-R),Q(R,-R),Q(R,R),Q(-R,R),{ref});
  const out=(t,l,w,c,d)=>p3Beam(D,c,Q(Math.sin(t)*(R-1.5),Math.cos(t)*(R-1.5),d||-1.4),Q(Math.sin(t)*(R+l),Math.cos(t)*(R+l),d||-1.4),w);
  for(let i=0;i<12;i++)if(!gaps||i%3)out(i*Math.PI/6,2.6,3.4,'k_gold');
  if(tooth!=null&&tooth!==0){const k=tooth==='d'?0:tooth-1,t=k*Math.PI/2+(tooth==='d'?.17+Math.sin(T*7)*.05*(TBS.seq?1:0):0);out(t,5,5,'tb_tooth',.6)}}
const tbDots=[-15,-5,5,15];
ktMore({
 tbdel:{n:'Delivery wheel',g:'Market & work',f(M,{x,z}){const b=z-23;M.ref=[x,30,b-20];p3LogZ(M,'p_iron','p_iron',x,31,b,b+6,3.4);kbx(M,'wood',x,b+2.4,9,4,0,31);M.vx=[[x-23,54,b+9],[x+23,8,b+9]];M.dyn=D=>{D.ref=[x,30,b-20];tbWheel(D,'tb_whD',x,b,TBS.rot,tbTooth()==='d'?'d':null,0);p3LogZ(D,'p_iron','p_iron',x,31,b+8,b+10.4,2.6)}}},
 tbret:{n:'Return wheel',g:'Market & work',f(M,{x,z}){const b=z-23;M.ref=[x,30,b-20];p3LogZ(M,'p_iron','p_iron',x,31,b,b+6,3.4);kbx(M,'wood',x,b+2.4,9,4,0,31);p3Tip(M,'p_iron',x,b+8,5,55,50);M.vx=[[x-23,56,b+9],[x+23,8,b+9]];M.dyn=D=>{const t=tbTooth();D.ref=[x,30,b-20];tbWheel(D,'tb_whR',x,b,-TBS.rot,t==='d'?null:t,1);p3LogZ(D,'p_iron','p_iron',x,31,b+8,b+10.4,2.6)}}},
 // the handle, and over it four flags: the one the water came on goes blue, the one the tooth is on is copper
 tbhandle:{n:'Pump handle',g:'Market & work',f(M,{x,z}){const b=z-23;M.ref=[x,20,b-20];b3Box(M,'planks',x-20,x+20,31,43,b,b+2,{});p3Q(M,'tb_board',[x-20,32,b+2.4],[x+20,32,b+2.4],[x+20,40,b+2.4],[x-20,40,b+2.4],{ref:[x,38,b-20]});
   kbx(M,'stoneD',x,b+12,17,14,0,4,{top:'stone'});for(const a of[-4,4])kbx(M,'p_iron',x+a,b+12,2.4,6,4,20);p3LogX(M,'k_gold','k_gold',x-6,x+6,17,b+12,2);
   M.vx=[[x-21,56,b+4],[x+21,0,b+34]];M.dyn=D=>{D.ref=[x,20,b-20];const a=1.15-TBS.lever*1.5,L=25,e=[x,17+Math.sin(a)*L,b+12+Math.cos(a)*L*.62];p3Beam(D,'p_iron',[x,17,b+12],e,2.8);p3LogX(D,'woodL','p_logE',x-7,x+7,e[1],e[2],2.2);
     const t=tbTooth();for(let k=1;k<=4;k++){const X=x+tbDots[k-1],on=TBS.seq?TBS.n>=k:TBS.w>0,wet=TBS.w===k&&on,has=t===k;if(!on){kbx(D,'tb_tin',X,b+3.4,7,1.4,42.6,44);continue}
       if(wet&&has){kbx(D,'tb_blue',X-1.8,b+3,3.6,1.4,43,52);kbx(D,'tb_tooth',X+1.8,b+3,3.6,1.4,43,52)}else kbx(D,wet?'tb_blue':has?'tb_tooth':'tb_tin',X,b+3,7.2,1.4,43,52)}}}},
 // spout and trough
 tbtrough:{n:'Trough and spout',g:'Market & work',f(M,{x,z}){const b=z-23;M.ref=[x,20,b-20];b3Walls(M,'planks',x-17,x+17,0,11,b+8,b+23);kbx(M,'soot',x,b+15.5,31,12,1,2);for(const a of[-13,13])kbx(M,'p_iron',x+a,b+15.5,2,16,0,11.4,{top:false});
   p3LogZ(M,'k_copper','p_iron',x,36,b,b+15,2.6);p3Drum(M,'k_copper',null,x,b+15,3,2.6,29,38.6);p3LogZ(M,'k_rug','k_rug',x,36,b+17,b+19,2.4);
   M.vx=[[x-18,40,b+15],[x+18,0,b+24]];M.dyn=D=>{D.ref=[x,20,b-20];if(TBS.fill>0)kbx(D,'tb_pool',x,b+15.5,31,12,1,2+TBS.fill*7.4);if(TBS.out==='trough'&&TBS.flow>0)tbFall(D,x,b+15,29,3+TBS.fill*6,3)}}},
 // the hole in the floor that Tobin is in, its grate leaning by
 tbgrate:{n:'Open grate',g:'Market & work',flat:1,f(M,{x,z}){const c=z-12;M.ref=[x,-20,c];p3Q(M,'soot',[x-17,.5,c+11],[x+17,.5,c+11],[x+17,.5,c-11],[x-17,.5,c-11],{sh:.12,ol:false,ref:[x,-9,c]});for(const a of[-1,1]){kbx(M,'p_iron',x+a*17.5,c,3,25,0,2);kbx(M,'p_iron',x,c+a*11.5,38,3,0,2)}
   M.vx=[[x-19,60,c-6],[x+19,0,c+13]];M.dyn=D=>{D.ref=[x,20,c-30];if(TBS.out==='grate'&&TBS.flow>0){const h=44*Math.min(1,TBS.flow*2);tbFall(D,x+7,c-8,h,1,5);kbx(D,'tb_flow',x+7,c-8,13+Math.sin(T*23)*2,8,h-3,h+1,{sh:1.6})}}}},
 // the pipes, and the rooms above: a floor on brackets with a bed, a rug and a very expensive pair of boots
 tbloft:{n:'The rooms above',g:'Indoors',big:1,f(M,{x,z}){const b=z-23,f=b+22,L=x-154,R=x+90,H=66;M.ref=[x,40,b-20];
   b3Box(M,'planks',L,R,H,H+3,b,f,{top:'planks'});b3Box(M,'woodL',L,R,H-3.4,H+3.6,f-1.4,f+1.4,{});for(let X=L+14;X<R;X+=46){p3Beam(M,'wood',[X,H-14,b+2],[X,H-2,b+14],2.8);b3Box(M,'wood',X-1.6,X+1.6,H-3,H,b,f-1,{})}
   // copper: along behind the wheels, down to the grate, on to the spout, and one pipe that ought not to go up
   p3LogX(M,'k_copper','k_copper',x-101,x+72,52,b+3,2.2);p3Drum(M,'k_copper',null,x-101,b+3,2.2,2.2,0,52);p3Drum(M,'k_copper',null,x+72,b+3,2.2,2.2,36,52);p3Drum(M,'k_copper',null,x+22,b+3,2.2,2.2,52,H+3);for(const X of[x-101,x-46,x+22,x+72])kbx(M,'k_gold',X,b+3,6,6,49.6,54.4);
   // upstairs
   const h=H+3;kbx(M,'wood',x+64,b+11,40,17,h,h+5);kbx(M,'canvas',x+64,b+11,38,15,h+5,h+8);kbx(M,'k_quilt',x+58,b+11,27,15.6,h+6,h+9);kbx(M,'canvas',x+79,b+11,8,11,h+8,h+11);kbx(M,'woodL',x+84.4,b+11,2,17,h,h+15);
   kbx(M,'wood',x-20,b+7,17,9,h,h+13);for(const q of[3,8])kbx(M,'woodL',x-20,b+12,14,1,h+q-1.6,h+q+2);kcandle(M,x-23,b+7,h+13);kbx(M,'p_pot',x-15,b+7,4,4,h+13,h+16);
   for(let X=L+4;X<x-52;X+=14)p3Post(M,'wood',X,f-2,1.8,h,h+13);b3Box(M,'woodL',L+3,x-54,h+12,h+14,f-3,f-1,{});kbx(M,'p_crate',x-112,b+9,14,12,h,h+11);kbx(M,'p_crate',x-98,b+8,10,10,h,h+8);kbx(M,'p_wicker',x-78,b+9,13,9,h,h+8);kbx(M,'canvas',x-78,b+9,10,6,h+8,h+10);
   for(const[X,Z]of[[x+20,f-7],[x+33,f-9]]){kbx(M,'tb_boot',X,Z-1,6.4,7,h+1.4,h+15);kbx(M,'tb_boot',X,Z+3,6.4,8,h+1.4,h+6);kbx(M,'soot',X,Z+1.6,7.2,12,h,h+1.4);kbx(M,'k_gold',X,Z-1,7.4,8,h+12,h+14.4);kbx(M,'k_gold',X,Z+6.8,3.4,1,h+3,h+5.4)}
   M.vx=[[L,100,b],[R,0,f+22]];M.dyn=D=>{D.ref=[x,40,b-20];const X=x+20;if(TBS.pud>0)b3OctLid(D,'tb_pool',X,f+13,4+TBS.pud*13,.6);if(TBS.out==='boot'&&TBS.flow>0){const P=[[X,h+15,f-8],[X,h+21,f-3],[X,h+17,f+4],[X,h+2,f+9],[X,h-24,f+12],[X,1,f+13]],n=Math.max(1,Math.ceil(Math.min(1,TBS.flow*2.2)*5));for(let i=0;i<n;i++)p3Beam(D,'tb_flow',P[i],P[i+1],5+Math.sin(T*26+i*2)*1.2,{sh:1.5})}}}},
 tbladder:{n:'Loft ladder',g:'Indoors',f(M,{x,z}){const b=z-23;for(const a of[-6,6])p3Beam(M,'wood',[x+a,0,b+36],[x+a,80,b+21],2.4);for(let i=0;i<9;i++){const k=(i+.6)/9.2;p3Beam(M,'woodL',[x-6,80*k,b+36-15*k],[x+6,80*k,b+36-15*k],1.8)}}},
 tbtins:{n:'Baking tins',g:'Indoors',f(M,{x,z}){const b=z-23;kbx(M,'wood',x,b+7,30,12,0,2.4);for(const a of[-14,14])kbx(M,'wood',x+a,b+7,2.4,12,0,38);for(const h of[13,25,36.6])kbx(M,'woodL',x,b+7,30,12,h,h+1.8);
   for(let i=0;i<3;i++)kbx(M,'p_iron',x-7+i*.6,b+7,11-i,8,14.8+i*2.4,16.6+i*2.4);kbx(M,'k_bread',x+7,b+8,8,6,14.8,18.6);kbx(M,'k_bread',x+7,b+7,6,5,18.6,21.6);for(let i=0;i<3;i++)p3Drum(M,i%2?'k_copper':'p_pot',null,x-9+i*9,b+7,3,3.4,26.8,32.4);kbx(M,'p_sack',x-5,b+7,14,9,2.4,11);kbx(M,'k_gold',x+8,b+7,5,5,38.4,40);kbx(M,'p_iron',x-6,b+7,10,7,38.4,41)}}});
// falling water: a bright column that never holds still
function tbFall(D,x,z,h1,h0,w){for(let i=0;i<4;i++){const a=h0+(h1-h0)*i/4,c=h0+(h1-h0)*(i+1)/4,q=Math.sin(T*24+i*2.1)*.7;kbx(D,'tb_flow',x+q*.6,z,w+q,w*.8,a,c,{sh:1.5})}}

// ---------- the room ----------
MAPS.tobinshop={id:'tobinshop',sharpTop:1,name:'Tobin\'s Workshop',sub:'Repairs, light baking',bio:'inside',indoor:1,tier:1,key:5,wisps:0,
 rows:["####################","####################","#ls.V.HfR.U.h#######","#............#######","#.G..........#..h.s#","#..........a.......#","#..................#","##.........t.#..T..#","###.........##....##","###...dd...#########","####......##########"],
 legend:{h:pr(HEARTH,'hearth',{anim:1,lamp:'f',lh:8,r:4}),l:ktProp('tbladder'),s:ktProp('tbtins'),V:ktProp('tbdel',{big:1}),H:ktProp('tbhandle',{big:1}),R:ktProp('tbret',{big:1}),U:ktProp('tbtrough',{big:1}),G:ktProp('tbgrate',{solid:0,big:1}),f:ktProp('tbloft',{solid:0,big:1}),
  a:ktProp('anvil'),t:ktProp('table'),T:ktProp('table'),c:ktProp('crates'),d:exitTo('town','tobin')},
 spawns:{start:[6,8]},
 firstVisit(){},
 onLoad(){document.body.classList.remove('pumping');Object.assign(TBS,{n:0,rot:0,lever:0,out:null,flow:0,seq:null,wake:3,fill:flags.pip_done?1:0,pud:0});if(!flags.pip_done&&tbTooth()==='d')TBS.w=0;for(const n of npcs)if(n.id==='pipunder')n.cut=17}};
// repairs on the left, light baking on the right: a brick bakehouse built on at the side, with its own oven
RMSET.tobinshop={H:114,rail:22,low:'stone',up:'plaster',post:[1,13.4,18.6],beams:1,floor:'board',win:[],hang:[['rm_win',4.6,80,20,24],['rm_clock',7,86,16,16],['rm_win',[19,6,'e'],50,20,24]],lamps:[[15.8,6.6,1]],zone:[[14,4,18,8,'brick']],cut:[[1,7],[2,8],[13,7],[11,9],[18,8]]};
INDOOR.tobinshop={rugs:[],windows:[],lanes:[[6.5,9,6.5,4],[3,3,11,3],[8,6,16,6]]};
TONE.tobinshop=.95;OST_PLACE.tobinshop='town';
// the way back out
{const M=MAPS.town,b=M.bld.find(b=>b.m3==='smelter');M.spawns.tobin=[b.x,b.y+1];M.nolane=[...(M.nolane||[]),'tobin']}

// ---------- who is here ----------
Object.assign(PX_NPC,{pipunder:'dwarf',apprentice:'apprentice',cook:'cook'});
const tbNight=k=>!!flags&&flags.firstBucket===k&&dayNum()>flags.bucketDay&&!flags.hour_home;
NPCS.push(
{id:'pipunder',name:'Tobin',map:'tobinshop',still:1,x:2,y:4,when:()=>!flags.pip_done,spr:()=>look('dwarf'),talk(){
  const t=tbTooth();if(!flags.met_tobin)return{start:'a',a:{t:'Mind the grate. The water came out of the wrong end last time. I\'d like to see it happen again.',o:[['What do I do?','b'],['Goodbye',null]]},b:{t:'Pull the handle. Four clicks. Tell me which one\'s wet.',do:()=>{if(Q('pip')<0)qset('pip',0);flags.met_tobin=1}}};
  return{start:'a',a:{t:!TBS.w&&t==='d'?'Four clicks to a pull. Water comes on one of them.':t==='d'?'That loose tooth on the delivery wheel. It makes the water late.':t===0?'There are four gaps on the return wheel. One of them wants that tooth.':'Blue flag\'s the water. Copper flag\'s the tooth. I\'d like them to meet.'}}}},
{id:'apprentice',name:'The apprentice',map:'tobinshop',still:1,face:-1,x:11,y:3,when:()=>!flags.pip_done,spr:()=>S.gob[1],talk(){
  return{start:'a',a:{t:flags.tbTries?'I\'m ready for it wherever it comes.':'It came up last time. So I\'m holding it upside down.'}}}},
{id:'cook',name:'A cook',map:'town',still:1,nolane:1,face:-1,x:34,y:12,when:()=>tbNight('kitchen')&&!flags.rolls,spr:()=>S.gob[0],talk(){
  return{start:'a',a:{t:'You sent us the first bucket. These are for you.',do:()=>{flags.rolls=1;for(const h of party){h.down=false;h.hp=h.max}inv.pot+=2;SFX.heal();toast('A PACKET OF ROLLS','Everyone eats. And 2 potions in the bottom.','gold',5);hud()}}}}});
function tbJoin(){later(.3,()=>{for(const id of['pip','pipunder']){const n=npcs.find(q=>q.id===id);if(n)n.gone=1}joinParty('pip')})}
// the girl at the pear house, if the lower lane had the first bucket
{const n=NPCS.find(q=>q.id==='bootgirl'),t0=n.talk;n.talk=function(o){if(tbNight('lane')&&!flags.keepmark&&flags.watch!==2)return{start:'a',a:{t:'There was water, so I washed Dad\'s lantern. Look what was under the soot.',go:'b'},b:{who:'narr',t:'A mark, stamped in the brass: a fist over a gate.',do:()=>{flags.keepmark=1;shareXP(14)}}};return t0.call(this,o)}}
function tbMark(id){if(id==='pipunder')return !flags.met_tobin?['ex','#ffd23a',1]:['q','#ffd23a',0];if(id==='cook')return['ex','#f0e6c8',0];if(id==='bootgirl'&&tbNight('lane')&&!flags.keepmark&&flags.watch!==2)return['ex','#f0e6c8',0];return null}
QUESTS.pip={n:'Tobin\'s Pump',st:[{t:()=>tbTooth()==='d'?'Pull the pump handle in Tobin\'s workshop. Count the clicks.':'Get the water into the trough.'},{t:()=>flags.firstBucket==='lane'?'The pump runs. The lower lane had the first bucket.':flags.firstBucket?'The pump runs. The kitchen had the first bucket.':'The pump runs again.'}]};

// ---------- things to use ----------
const tbBusy=()=>!!TBS.seq;
const tbDot=['','one dot','two dots','three dots','four dots'];
Object.assign(FL,{
 tbdel:{n:'Delivery Wheel',d:()=>tbTooth()==='d'?'One tooth is loose. It wobbles a click behind the others.':'Every tooth that is left is tight.',renew:1,get acts(){return tbTooth()==='d'?[{n:'Take out the loose tooth',r:'safe',cond:()=>flags.met_tobin&&!tbBusy(),no:'Tobin would like to be asked first.',f:()=>{flags.tooth=0;TBS.wake=1;SFX.step('stone',0);toast('A LOOSE TOOTH','From the delivery wheel','gold',3);return'It comes away in your hand.'}}]:[]}},
 tbret:{n:'Return Wheel',d:()=>{const t=tbTooth();return t==='d'?'Four gaps, marked with dots. All four are empty.':t===0?'Four gaps, marked with dots. The tooth would fit any of them.':'The tooth is in the gap with '+tbDot[t]+'.'},renew:1,get acts(){const t=tbTooth();if(t==='d'||flags.pip_done)return[];return[1,2,3,4].filter(k=>k!==t).map(k=>({n:'Tooth in gap '+k,r:'safe',cond:()=>!tbBusy(),no:'Wait for the water.',f:()=>{flags.tooth=k;TBS.wake=1;tbClick(k,1);return'It clicks into the gap with '+tbDot[k]+'.'}}))}},
 tbhandle:{n:'Pump Handle',d:()=>TBS.w?'Four clicks to a pull. The water came on click '+TBS.w+'.':'Four clicks to a pull. A flag goes up on each.',renew:1,acts:[{n:'Pull it',r:'safe',cond:()=>!tbBusy(),no:'Wait for the water.',f:()=>{later(.05,tbPull);return'Click.'}}]},
 tbtrough:{n:'The Trough',d:()=>flags.pip_done?'Clean water, all the way up to the mark.':'Dry as a biscuit.',acts:[]},
 tbtins:{n:'Baking Tins',d:'There is a small stamp in the bottom of each: a bite, with the teeth marks drawn in.',acts:[]}});

// ---------- the pull ----------
function tbClick(k,soft){noise(.05,soft?.08:.16,1800);tone(300+k*70,.07,'square',soft?.03:.05,180)}
const tbWet=()=>tbTooth()==='d'?3:2;
function tbOut(){const t=tbTooth(),w=tbWet();return t==='d'?'grate':t===0?'boot':t===w?'trough':t<w?'grate':'boot'}
function tbPull(){if(TBS.seq||flags.pip_done||!cur||cur.id!=='tobinshop'){if(flags.pip_done){tbClick(1);floats.push({x:TX(6),y:FY(2)-40,text:'It runs.',col:'#9ad8ff',size:1,t:0,dur:1,vy:-38})}return}
  if(Q('pip')<0)qset('pip',0);flags.met_tobin=1;travel=null;hideInfo();cutscene='pump';document.body.classList.add('pumping');flags.tbTries=(flags.tbTries||0)+1;Object.assign(TBS,{n:0,w:tbWet(),out:tbOut(),flow:0,pud:0,seq:{t:0,wet:0}});turnTo(P,TX(6)-TX(P.x),-1)}
function tbFrame(dt){if(!cur||cur.id!=='tobinshop')return;const S=TBS.seq;TBS.wake=Math.max(0,TBS.wake-dt);
  // the wheels, the handle and the water are drawn afresh only while they move
  for(const p of props){if(!/^tb(del|ret|handle|trough|grate|loft)$/.test(p.kind))continue;const I=p.m3M;if(!I)continue;I.dyn=S||TBS.wake>0||!I.mesh.druns?I.mesh.dyn:null}
  if(!S||state!=='play')return;S.t+=dt;const B=.62,n=Math.min(4,Math.floor((S.t-.1)/B));
  if(n>TBS.n){TBS.n=n;tbClick(n);const wet=n===TBS.w;floats.push({x:TX(6)+tbDots[n-1]*1.1,y:FY(2)-52,text:''+n,col:wet?'#8ad0ff':n===tbTooth()?'#ffa050':'#e8dcc0',size:wet?1.5:1,t:0,dur:.9,vy:-20});if(wet){S.wet=S.t;noise(2.2,.11,TBS.out==='boot'?900:520);shake(1.5)}}
  TBS.rot=Math.min(4,Math.max(0,(S.t-.1)/B-1))*Math.PI/2;if(S.t>.1+B*4)TBS.rot=0;TBS.lever=S.t<B*4?Math.min(1,S.t/(B*4)):Math.max(0,1-(S.t-B*4)*2);
  if(S.wet){const q=S.t-S.wet;TBS.flow=q<2.5?q:0;if(q<2.5){const X=TBS.out==='grate'?TX(2)+7:TBS.out==='boot'?TX(7)+20:TX(10),Y=TBS.out==='grate'?FY(4)-6:TBS.out==='boot'?FY(3)+2:FY(2)-2;if((S.p=(S.p||0)+dt)>.07){S.p=0;burst(X,Y-(TBS.out==='grate'?30:TBS.out==='boot'?3:8),fr()<.5?'#bfe6ff':'#6ab4e4',TBS.out==='grate'?5:3,60,220,1.6,.5)}
      if(TBS.out==='boot')TBS.pud=Math.min(1,q/2);if(TBS.out==='trough')TBS.fill=Math.min(1,q/2.2)}
    if(!S.said&&q>.5){S.said=1;tbBark()}
    if(q>3.1&&S.t>B*4+.7){TBS.seq=null;TBS.n=4;TBS.flow=0;TBS.wake=.6;cutscene=null;document.body.classList.remove('pumping');tbAfter()}}}
const tbCam=()=>TBS.seq&&cur&&cur.id==='tobinshop'?{rx:6.5,ry:2.2}:null;
function tbBark(){const o=TBS.out,t=tbTooth();if(o==='grate')cartBark('pipunder',t==='d'?'Wrong end!':'Too soon. It came back down.',2.6);else if(o==='boot')cartBark('apprentice',flags.tbBoot?'Boot!':'It\'s coming out of your good boot!',2.6);else cartBark('apprentice','It\'s in the trough!',2.6)}
function tbAfter(){const o=TBS.out,t=tbTooth();if(o==='trough')return tbDone();
  if(t==='d'&&!flags.tbTold){flags.tbTold=1;return story([['pipunder','Click '+TBS.w+'. Did you count?'],['pipunder','There\'s a loose tooth on the delivery wheel. It makes the water late. The return wheel could use one.']])}
  if(o==='boot'&&!flags.tbBoot){flags.tbBoot=1;return story([['pipunder','Those cost more than the pump.'],['pipunder','Look at the blue flag. It isn\'t late any more.']])}
  if(flags.tbTries>5)cartBark('pipunder','Water on click '+TBS.w+'. Put the tooth there.',5)}
function tbDone(){const first=k=>()=>{flags.firstBucket=k;flags.bucketDay=dayNum();flags.pip_done=1;flags.tooth=2;qset('pip',1);shareXP(20);SFX.grow();const n=npcs.find(q=>q.id==='apprentice');if(n)rwGone('apprentice')};
  story([['narr','Clean water, right up to the mark. Upstairs, the boot gives back one last cupful.'],['narr','A hand comes out from under the grate. You pass it a tool.'],['pipunder','That\'s the exact one I wanted.']].concat(flags.hand==='tobin'?[['narr','He turns your wrist over and looks at it for a while.']]:[]),()=>{
    const def=NPCS.find(q=>q.id==='pipunder');openDlg({id:'pipunder',name:'Tobin',spr:def.spr,talk:()=>({start:'a',
      a:{t:'Do you remember me?',o:[['No.','b']]},b:{t:'Good. I owe somebody an awful lot of money.',go:'c'},
      c:{who:'narr',t:'The first clean bucket is full. Who gets it?',o:[['The kitchen','k'],['The families on the lower lane','l']]},
      k:{who:'apprentice',t:'Kitchen! Right way up!',do:first('kitchen'),go:'d'},l:{who:'apprentice',t:'Lower lane! Right way up!',do:first('lane'),go:'d'},
      d:{t:'I always know what\'s wrong with a machine. I don\'t know who taught me. Want company?',o:[['Come along','j'],['Stay with the pump','s']]},
      j:{t:'I\'ll bring something that explodes.',do:tbJoin},s:{t:'I\'ll be out front. Use the bench whenever you like.',do:()=>rwGone('pipunder')}})},null)})}
