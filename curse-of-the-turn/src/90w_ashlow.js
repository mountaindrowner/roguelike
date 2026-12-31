// ================= The house with the second cup (C03.1 "The order's work" and C03.2, STORY.md) =================
// Inside Sister Ashlow's house. The room does most of the talking: the letter drawers, the slip stamped ANSWERED, the broken pane
// over the stove, the second cup in the window. What she says comes in three short turns, each begun by him.
// flags.ashPane: she has rubbed the pane clean. flags.ashCup: she has told him who he is, and the cup can come down.
// flags.ashTea: they have sat down; the cup is on the table. flags.ashTold: she has told him about the garden.
// flags.joined_ashlow (she travels) or flags.ashStay (she stays and sends word).
C3MAPS.add('ashhouse');
{const t0=p3Textures;p3Textures=function(){t0();const P=b3Paint;
  // the pane of shrine glass: sooted over, then with one corner rubbed clean
  const pane=clean=>P(24,24,881,({g,F,P:p,R})=>{F(0,0,24,24,'#3a3026');for(let i=0;i<150;i++)p(R()*24|0,R()*24|0,R()<.5?'#463a2c':'#2e261e');
    if(clean){g.fillStyle='#4e5a4c';g.beginPath();g.ellipse(9,15,10.5,10.5,0,0,6.3);g.fill();g.fillStyle='#5e6c5a';g.beginPath();g.ellipse(9,15,8.5,9,0,0,6.3);g.fill();
      const k='#e6d8a8';// a horned woman, carrying a parcel
      F(8,7,4,4,k);p(7,6,k);p(6,5,k);p(5,5,k);p(12,6,k);p(13,5,k);p(14,5,k);F(7,11,6,6,k);F(6,17,8,5,k);F(13,12,2,2,k);F(15,11,5,5,k);p(17,13,'#5e6c5a');F(5,12,2,4,k)}
    // the break, and the lead that holds it
    for(const[x,y]of[[23,0],[22,1],[21,2],[20,2],[19,3],[18,5],[18,6],[17,7],[23,8],[22,8],[21,7],[20,6],[19,6]])p(x,y,'#14100c');F(20,0,4,2,'#14100c');F(22,2,2,5,'#14100c');F(0,0,24,1,'#5a5248');F(0,23,24,1,'#1e1a14')});
  b3Tex('ah_pane0',pane(0));b3Tex('ah_pane1',pane(1));
  // the letter drawers. One label has a bell in the snow
  b3Tex('ah_drw',P(32,32,883,({F,P:p,R})=>{F(0,0,32,32,'#5a3a22');for(let r=0;r<4;r++)for(let c=0;c<4;c++){const x=c*8,y=r*8;F(x+1,y+1,7,7,'#7a5230');F(x+1,y+1,7,1,'#94683e');F(x+1,y+7,7,1,'#4a2e1a');F(x+2,y+2,5,3,'#e8dcc0');p(x+4,y+6,'#c8a050');
      if(r===1&&c===2){p(x+4,y+2,'#3a3a44');F(x+3,y+3,3,1,'#3a3a44');p(x+2,y+4,'#fff');p(x+6,y+4,'#fff');p(x+6,y+2,'#fff');p(x+2,y+2,'#fff')}else for(let i=0;i<2;i++)F(x+2+(R()*2|0),y+2+i*2,2+(R()*2|0),1,'#8a7a66')}}));
  b3Tex('ah_sq',P(16,16,885,({F,P:p})=>{F(0,0,16,16,'#f8f0dc');F(0,0,16,1,'#c8b89c');F(0,0,1,16,'#c8b89c');F(15,0,1,16,'#d8cab0');F(0,15,16,1,'#d8cab0');p(8,2,'#5a4a3a');p(8,3,'#8a7a66')}));
  b3Tex('ah_sock',P(8,16,887,({g,F})=>{g.clearRect(0,0,8,16);F(2,0,4,11,'#9a9488');F(2,0,4,2,'#c4beb0');F(2,10,6,4,'#6e685e');F(2,12,6,2,'#585248');F(3,4,2,1,'#b05a4a')}));
  b3Tex('ah_stamp',P(10,7,889,({F})=>{F(0,0,10,7,'#efe8d6');F(0,6,10,1,'#c8bfa8');F(2,2,6,3,'#3a6ac8');F(3,3,4,1,'#efe8d6')}));
  b3Tex('ah_form',P(12,8,891,({F})=>{F(0,0,12,8,'#e8dfc8');F(1,1,5,1,'#6a5a4a');F(1,3,8,1,'#8a7a66');F(1,5,6,1,'#8a7a66');F(9,1,2,2,'#c8a050')}))}}
Object.assign(B3MAT,{ah_pane0:1,ah_pane1:1,ah_drw:6,ah_sq:5,ah_sock:8,ah_stamp:8,ah_form:8});
ktMore({
 ahstove:{n:'Ashlow\'s stove and the pane',g:'Indoors',big:1,vs:2,f(M,{x,z,v}){const c=z-9,w=z-21;M.ref=[x,30,w-40];
   for(const a of[-1,1])for(const b of[-1,1])p3Post(M,'p_iron',x+a*7,c+b*4.5,2,0,5);kbx(M,'p_iron',x,c,19,13,5,20);kbx(M,'p_iron',x,c,21,15,20,21.6);kbx(M,'winS',x-2,c+6.7,8,.8,8,14,{sh:2});
   p3Drum(M,'p_iron',null,x-6,c-2,2.2,2.2,21.6,58);p3Beam(M,'p_iron',[x-6,57,c-2],[x-6,57,w],4.4);p3Drum(M,'k_copper','k_copper',x+4,c,3.6,4.2,21.6,26.5);kbx(M,'k_copper',x+4,c,1.6,1.6,26.5,28);
   // wet stockings on a line
   p3Beam(M,'p_rope',[x-20,39,w+5],[x+20,39,w+5],.8);for(const[a,d]of[[-14,0],[-9,1],[8,0],[13,1]])p3Q(M,'ah_sock',[x+a-2.4,28-d,w+5.2],[x+a+2.4,28-d,w+5.2],[x+a+2.4,39,w+5.2],[x+a-2.4,39,w+5.2],{ref:[x,30,w-40]});
   // the pane, in a frame, a little crooked
   const t=v?'ah_pane1':'ah_pane0',a=x+2,b=x+24;p3Q(M,t,[a,44,w+1.4],[b,45,w+1.4],[b,67,w+1.4],[a,66,w+1.4],{ref:[x,50,w-40]});
   p3Beam(M,'woodL',[a-1,43.2,w+1.6],[b+1,44.2,w+1.6],2);p3Beam(M,'woodL',[a-1,66.8,w+1.6],[b+1,67.8,w+1.6],2);p3Beam(M,'woodL',[a-1,43,w+1.6],[a-1,67,w+1.6],2);p3Beam(M,'woodL',[b+1,44,w+1.6],[b+1,68,w+1.6],2);
   (M.fire||(M.fire=[])).push([x-2,10,c+9])}},
 ahdrawers:{n:'Letter drawers',g:'Indoors',big:1,f(M,{x,z}){const w=z-21,f=w+11;M.ref=[x,20,w-30];b3Box(M,'wood',x-17,x+17,0,36,w,f,{top:'woodL'});p3Q(M,'ah_drw',[x-16,2,f+.3],[x+16,2,f+.3],[x+16,34,f+.3],[x-16,34,f+.3],{ref:[x,18,w-40]});
   // on top: a dish with one slip kept apart, and a stack of claim forms
   kbx(M,'k_copper',x-9,w+5.5,8,6,36,36.8);kbx(M,'ah_stamp',x-9,w+5.5,5.6,4,36.8,37.2);for(let i=0;i<4;i++)kbx(M,'ah_form',x+7+i*.6,w+5.5-i*.4,8,5.6,36+i*.5,36.5+i*.5)}},
 ahcup:{n:'The window and the second cup',g:'Indoors',vs:2,f(M,{x,z,v}){const w=z-21;M.ref=[x,36,w+40];b3Box(M,'woodL',x-13,x+13,33.4,35.4,w,w+7,{});
   if(!v){p3Drum(M,'sr_linen','sr_linen',x+5,w+3.6,1.7,2.1,35.4,39.2);kbx(M,'sr_linen',x+7.6,w+3.6,1,.8,36.4,38.4)}p3Drum(M,'p_pot','p_leaf',x-7,w+3.6,1.8,2.3,35.4,38.6)}},
 ahtable:{n:'Ashlow\'s table',g:'Indoors',big:1,vs:2,f(M,{x,z,v}){const c=z-8;M.ref=[x,20,c-30];for(const a of[-1,1])for(const b of[-1,1])p3Post(M,'wood',x+a*19,c+b*6,2.2,0,13);kbx(M,'woodL',x,c,44,17,13,15);
   // the loaf, the sugar bowl with a patient's spectacles in it, the pot
   kbx(M,'k_bread',x-12+(v?1.5:0),c-2,v?8:11,5.4,15,19);p3Drum(M,'sr_linen','sr_linen',x+2,c-3,2.4,2.9,15,18);for(const a of[-1,1])kbx(M,'p_iron',x+2+a*1.2,c-3,1.6,.5,18,19.4);
   p3Drum(M,'p_pot','p_pot',x+13,c-2,3,3.6,15,20);kbx(M,'p_pot',x+17,c-2,2.4,1,17.4,18.6);
   if(v){for(const a of[-9,7]){p3Drum(M,'sr_linen','p_brew',x+a,c+4.5,1.7,2.1,15,18.4)}kbx(M,'sr_linen',x-17,c+3,6,5,15,15.6);kbx(M,'k_bread',x-17,c+3,2.6,3.4,15.6,18.2)}}},
 ahsquare:{n:'A clean square of wall',g:'Indoors',f(M,{x,z}){const w=z-21;p3Q(M,'ah_sq',[x-7,42,w+1],[x+7,42,w+1],[x+7,58,w+1],[x-7,58,w+1],{ref:[x,50,w-40]})}},
 ahbroom:{n:'A broom',g:'Indoors',f(M,{x,z}){const c=z-8;p3Beam(M,'wood',[x-4,3,c+3],[x+3,38,c-9],1.4);kbx(M,'p_straw',x-4.6,c+3.4,6,3,0,7)}},
 ahbrooms:{n:'Eleven brooms',g:'Sacred',f(M,{x,z}){const c=z-17;for(let i=0;i<11;i++){const a=x-32+i*3,h=6.5-i*.45,l=27-i*.4;p3Beam(M,'woodL',[a,h-1,c+2],[a+.6,l,c-5],1.1,{sh:1.1});kbx(M,i>7?'p_hay':'p_straw',a-.1,c+2.3,2.6,2.2,0,h,{sh:1.1})}}}});

MAPS.ashhouse={id:'ashhouse',name:'Sister Ashlow\'s House',sub:'',bio:'inside',indoor:1,tier:1,key:5,wisps:0,
 rows:["################","################","#L%S.q..W.kB####","#............###","#.............##","#..r.iT%j.....e#","#b............##","##...........###","####..dd..######","####......######"],
 legend:{'%':{m:5},L:ktProp('ahdrawers',{big:1,dx:12}),S:ktProp('ahstove',{big:1,lamp:'f',lh:8,r:4}),q:ktProp('ahsquare',{solid:1}),W:ktProp('ahcup'),k:ktProp('candles',{lamp:'w',lh:18,r:3}),B:ktProp('bookcase',{as:'ahbooks'}),e:ktProp('bed',{as:'ahbed'}),
  r:ktProp('rackdry',{as:'ahrack'}),i:ktProp('stool'),j:ktProp('stool'),T:ktProp('ahtable',{big:1,dx:12}),b:ktProp('ahbroom'),d:exitTo('grove','ashdoor')},
 spawns:{start:[6,7]},firstVisit(){},
 onLoad(){if(flags.joined_ashlow&&!flags.ashTea)flags.ashPane=flags.ashCup=flags.ashTea=flags.ashTold=1;// a save from before this house had an inside
  for(const p of props){if(p.kind==='ahstove'&&flags.ashPane)rwLook(p,1);if(p.kind==='ahcup'&&flags.ashTea)rwLook(p,1);if(p.kind==='ahtable'&&flags.ashTea)rwLook(p,1)}}};
// a long room that comes to a point: the bed is in the bow, with light on it from both sides
RMSET.ashhouse={H:84,rail:22,low:'rm_panel',up:'plaster',post:[1,4.6,7.2,10],beams:1,floor:'board',win:[[8.5],[[13,3,'ne']],[[14,4,'ne']]],lamps:[],zone:[[1,2,4,3,'tile']],cut:[[13,3],[14,4],[14,6],[13,7],[1,7]]};
INDOOR.ashhouse={rugs:[[8,3,4,2,'#7a4a5a','#e0b8a0']],windows:[],lanes:[[6.5,8,6.5,6],[2,4,11,4]]};
TONE.ashhouse=.9;OST_PLACE.ashhouse=OST_PLACE.grove||'field';
{const M=MAPS.grove,ol=M.onLoad;M.spawns.ashdoor=[19,9];M.nolane=[...(M.nolane||[]),'ashdoor'];M.onLoad=function(){ol&&ol.call(this);if(state!=='title')mwPlace('ahbrooms',18,9,{as:'ahbrooms'})}}

// ---------- Ashlow, indoors ----------
Object.assign(PX_NPC,{ashin:'tiefling'});
const ahN=()=>npcs.find(n=>n.id==='ashin'&&!n.gone);
const ahLook=(k,v)=>{const p=props.find(p=>p.kind===k);if(p)rwLook(p,v)};
NPCS.push({id:'ashin',name:'Sister Ashlow',map:'ashhouse',still:1,x:9,y:4,when:()=>!flags.joined_ashlow,spr:()=>look('tiefling'),talk(){
  // the order's work
  if(!flags.ashPane)return{start:'a',a:{t:'By the stove. Thank you.',go:'b'},
   b:{t:'Some come twice a day to talk to someone who\'s gone Still. Some pay us to come instead.',go:'c'},
   c:{t:'One man pays us to leave the room empty on Wednesdays. His wife liked a quiet house.',o:[['Has anyone ever come back?','d']]},
   d:{who:'narr',t:'She takes a dry cloth off the rack and rubs a corner of the broken pane over the stove.',do:()=>{const n=ahN();if(n)swing(n,-1,-1,0,3);noise(.25,.03,1800);later(.5,()=>{flags.ashPane=1;ahLook('ahstove',1);tone(1320,.6,'sine',.018,1300)})},go:'e'},
   e:{t:'That one did.'}};
  // the second cup
  if(!flags.ashCup)return{start:'a',a:{who:'narr',t:'She taps her broom on the boards, twice. You have ducked before the second.',do:()=>{tone(150,.05,'square',.05,90);later(.16,()=>swing(P,0,1,4,0));tone(150,.05,'square',.05,90,.42)},go:'b'},
   b:{t:'A caravan carried me out of the Godsbones, in stone. I woke knowing nobody.',go:'c'},
   c:{t:'That pane had me in it, handing a parcel to a man with most of his face missing.',go:'d'},
   d:{t:'So I paid drivers to bring me stone travellers nobody had claimed.',go:'e'},
   e:{t:'Tobin, out of the Ebb. Grell, off a ferry. And a fourth, washed down from Rimeglass.',go:'f'},
   f:{who:'narr',t:'Four claim forms. Three have a name and a date. The fourth has no place for a name.',o:[['Who called me back?','g']]},
   g:{who:'tock',t:'I asked. You moved.',go:'h'},
   h:{who:'narr',t:'She holds an old drawing sideways against your face. "Gloves off." There is a small crescent cut at the edge of your palm.',go:'i'},
   i:{t:'I had a speech.',o:[['Wait','j']]},
   j:{t:'Eleven years. You\'d think I\'d have written it down.',do:()=>{flags.ashCup=1}}};
  if(!flags.ashTea)return{start:'a',a:{t:pick(['The cup\'s in the window.','Sit down. It\'s hot.'])}};
  // under the garden
  const stay=flags.ashStay;return{start:'a',a:{t:stay?'The faces in the garden. Wait, and watch what they do.':'Your king needs what you were given on the road. A petal with one moment of true morning in it.',go:stay?null:'b',o:stay?[['Come with me after all','t'],['Goodbye',null]]:null},
   b:{t:'They grow under the old dial. The light gets down through three stone faces, and they are not speaking to each other.',do:()=>{flags.ashTold=1;questTick()},o:[['Come with me','t'],['Stay. Send word','s']]},
   s:{t:'Then the Order will find you. Take these.',do:()=>{flags.ashStay=1;inv.pot+=2;log('Sister Ashlow gives you 2 potions.','#9f9')}},
   t:{t:'I\'ll get my other broom.',do:()=>{flags.ashStay=0;later(.3,()=>{const n=ahN();if(n)n.gone=1;joinParty('ashlow')})}}}}});
// she comes to the table when the cup does
function ahTea(){if(flags.ashTea||!flags.ashCup||cur.id!=='ashhouse')return;cutscene='tea';travel=null;const n=ahN();
  story([['narr','She takes the cup out of the window.',()=>{flags.ashTea=1;ahLook('ahcup',1);ahLook('ahtable',1);tone(880,.08,'sine',.03);tone(1100,.1,'sine',.025,1090,.12);if(n){n.x=n.rx=7;n.y=n.ry=4;turnTo(n,0,1)}}],
   ['narr','It is very thoroughly stewed. You have to ask if it was tea.'],['narr','You bring out the three squares. She puts her finger in the first.'],['ashin','Where was home?'],['you','I thought you\'d know.'],
   ['narr','She looks round the room. Wet stockings over the stove. A patient\'s spectacles in the sugar bowl. A square of clean wall.'],['ashin','I know where it is now.'],
   ['narr','She peels the heel off the loaf while it is hot. Your plate is halfway across the table before she asks.']].concat(flags.hand==='ashlow'?[['narr','You reach again. This time she works her sleeve free first.']]:[]),()=>{if(cutscene==='tea')cutscene=null;autoSave()})}
{const f=loadMap;loadMap=function(...a){if(cutscene==='tea')cutscene=null;return f.apply(this,a)}}
const ahMark=id=>id==='ashin'&&Q('main')===4&&(!flags.ashCup||flags.ashTea)?['ex','#ffd23a',1]:null;
const ahGoal=()=>!flags.met_ashlow?{map:'grove',npc:'ashlow',label:'Sister Ashlow'}:!flags.basket?{map:'grove',x:14,y:11,label:'Her basket'}:flags.ashCup&&!flags.ashTea?{map:'ashhouse',x:8,y:3,label:'The second cup'}:{map:'ashhouse',npc:'ashin',label:'Sister Ashlow'};

// ---------- things to look at ----------
Object.assign(FL,{
 ahdrawers:{n:'Letter Drawers',d:'Letters, by the drawer. One label is a little sketch of a bell in the snow.',acts:[{n:'Look at the dish on top',r:'safe',renew:1,f:()=>'One slip, kept apart. Blank, but for a blue stamp: ANSWERED.'},{n:'Look at the forms',r:'safe',renew:1,cond:()=>!!flags.ashCup,no:'They are hers.',f:()=>'Three have a date, from when a brass pointer beside a name began to twitch.'}]},
 ahstove:{n:'The Stove',d:()=>'Wet stockings on a line. '+(flags.ashPane?'In the corner of the pane, a horned woman is carrying a parcel.':'Above it, a broken pane of shrine glass, black with soot.'),acts:[]},
 ahcup:{n:'The Window',d:()=>flags.ashTea?'The sill is bare, but for the plant. There is a ring where a cup stood.':'A second cup stands upright in the window. Among her people that means someone is expected.',
  acts:[{n:'Reach for the cup',r:'safe',renew:1,cond:()=>!flags.ashTea,no:'It is on the table.',f:()=>{if(!flags.ashCup)return'It is spotless. She is watching you. You put it back.';later(.05,ahTea);return'She gets there first.'}}]},
 ahtable:{n:'The Table',d:()=>flags.ashTea?'Two cups. The heel is off the loaf.':'A loaf, still hot. A pair of spectacles in the sugar bowl.',acts:[]},
 ahsquare:{n:'A Clean Square of Wall',d:'Something hung here for a long time.',acts:[]},
 ahbroom:{n:'A Broom',d:'The twelfth. The good one.',acts:[]},ahbrooms:{n:'Eleven Brooms',d:'In order of wear.',acts:[]},
 ahbooks:{n:'The Order\'s Books',d:'Who is Still, where, and who comes to talk to them. The Wednesdays are marked.',acts:[]},ahbed:{n:'Her Bed',d:'Made. A second blanket, folded, never used.',acts:[]},ahrack:{n:'The Rack',d:'Dry cloths. One has soot on it.',acts:[]}});
