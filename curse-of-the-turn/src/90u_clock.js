// ================= The missing hand: Tess's clock (C02.1, STORY.md) =================
// Tess opens the side of the clock. Under the dial a little model of the town turns. The model watchman goes all the way round,
// then stops and waits for a second man to walk the short stretch they should cover together. The brass relief man lies on his
// side in the socket where the Hour-Stone belongs. In the cupboard is the permit that let the toll guard in.
// flags.clockSeen: he has been shown the model. flags.permit: he has read the permit (the king is asked about it, C03).
C3MAPS.add('clockroom');
const CKS={tick:0};
{const t0=p3Textures;p3Textures=function(){t0();b3Tex('ck_green',b3Paint(16,16,871,({F,R})=>{F(0,0,16,16,'#4e7a3a');for(let i=0;i<40;i++)F(R()*16|0,R()*16|0,1,1,R()<.5?'#5c8a44':'#44702f')}),1)}}
Object.assign(B3MAT,{ck_green:6});
// where the model watchman is on his round (0..1 of the circle), and whether he is waiting
function ckWalk(t){const u=t%15,S=.6;return u<9?{a:S+(6.283-S)*u/9}:u<13?{a:0,wait:u-9}:{a:S*(u-13)/2,str:1}}
ktMore({
 ckmodel:{n:'The model under the dial',g:'Indoors',big:1,f(M,{x,z}){const c=z-12,K=1.5,H=24;M.ref=[x,40,c-40];
   // the stand, the wheel that turns it, and the town's plate
   p3Drum(M,'wood','woodL',x,c,16,19,0,4);p3Drum(M,'wood',null,x,c,7,7,4,18);p3Drum(M,'p_iron','p_iron',x,c,31,31,13,16);p3Drum(M,'k_copper','k_copper',x,c,13,13,16,20);p3Drum(M,'k_gold',null,x,c,46,46,20,H+.8);b3OctLid(M,'ck_green',x,c,44.4,H);b3OctLid(M,'stoneD',x,c,12,H+.2);
   // the socket where the Hour-Stone goes
   p3Drum(M,'k_gold','soot',x,c,6.6,6.6,H,H+2);
   // four posts carry the dial over it
   for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])p3Post(M,'wood',x+a*42,c+b*42,3,0,84);
   for(const b of[-1,1]){b3Box(M,'woodL',x-44,x+44,81,84,c+b*42-1.4,c+b*42+1.4,{});b3Box(M,'woodL',x+b*42-1.4,x+b*42+1.4,81,84,c-44,c+44,{})}
   const pt=(i,r)=>[x+Math.cos(i*.7854+.3927)*r,86,c+Math.sin(i*.7854+.3927)*r];for(let i=0;i<8;i++)p3Beam(M,'k_gold',pt(i,43),pt(i+1,43),4.4,{sh:1.3});
   for(let i=0;i<12;i++){const a=i*.5236;kbx(M,'p_iron',x+Math.cos(a)*36,c+Math.sin(a)*36,i%3?1.8:3.2,i%3?1.8:3.2,85,87)}
   // the hands, stopped
   p3Beam(M,'p_iron',[x,86.4,c],[x-23,86.4,c-16],2.6);p3Beam(M,'p_iron',[x,87,c],[x+10,87,c-14],3.4);kbx(M,'k_gold',x,c,5,5,85,88.4);
   // the side Tess opened: a panel lifted off and stood against the post
   p3Q(M,'woodL',[x+47,0,c+46],[x+64,0,c+38],[x+64,40,c+32],[x+47,40,c+40],{ref:[x+50,10,c-20]});
   M.vx=[[x-66,92,c-48],[x+66,0,c+48]];
   M.dyn=D=>{D.ref=[x,40,c-40];const done=!!(flags&&flags.hour_home&&!flags.hour_taken),a0=T*.09,at=(a,r)=>[x+Math.cos(a)*r,c+Math.sin(a)*r];
     // the houses go round with the town
     for(let i=0;i<11;i++){const[hx,hz]=at(a0+i*.571+(i%2)*.16,i%3===0?15:31-(i%2)*5),w=5+(i%3),h=4+(i%2)*2;kbx(D,'plaster',hx,hz,w,w,H,H+h);kbx(D,i%4===1?'slate':i%2?'tile':'thatch',hx,hz,w+1.6,w+1.6,H+h,H+h+2.2)}
     // the stretch that takes two, between two little posts
     for(const s of[0,.6]){const[px,pz]=at(a0+s,43.4);kbx(D,'k_copper',px,pz,1.8,1.8,H,H+6)}
     const W=ckWalk(T),man=(a,r,lamp)=>{const[mx,mz]=at(a0+a,r);kbx(D,'k_gold',mx,mz,2.6,2.6,H,H+6,{sh:1.5});kbx(D,'k_gold',mx,mz,3.2,3.2,H+6,H+8.8,{sh:1.7});if(lamp){const[lx,lz]=at(a0+a+.09,r);kbx(D,'winS',lx,lz,1.7,1.7,H+3,H+5.2,{sh:2})}};
     man(W.a,40,1);if(done&&(W.str||W.wait!=null))man(W.a,35.4,0);
     // the relief man: on his side in the socket, until there is a stone to stand beside
     if(done){kbx(D,'winS',x,c,6,6,H+2,H+7.4,{sh:2.2})}else{kbx(D,'k_gold',x-.6,c,6.6,2.7,H+2,H+4.7,{sh:1.5});kbx(D,'k_gold',x+3.9,c,3,3,H+2,H+5,{sh:1.7})}}}}});

MAPS.clockroom={id:'clockroom',sharpTop:1,name:'Under the Dial',sub:'',bio:'inside',indoor:1,tier:1,key:5,wisps:0,
 rows:["###############","#####%%%%%#####","###C.%%%%%.b###","##...%%M%%..k##","#....%%%%%....#","#.............#","#.............#","##...........##","###...dd....###","####......#####"],
 legend:{'%':{m:5},M:ktProp('ckmodel',{big:1}),C:ktProp('wardrobe',{as:'ckcup'}),b:ktProp('bookcase',{as:'ckbooks'}),k:ktProp('grindstone',{as:'ckstone'}),d:exitTo('town','clock')},
 spawns:{start:[7,7]},firstVisit(){},
 onLoad(){CKS.tick=0;if(state!=='title'&&!flags.clockSeen)later(.9,ckShow)}};
// the inside of a tower: as near to round as goblins build
RMSET.clockroom={H:112,rail:24,low:'stone',up:'rm_panel',post:[],beams:0,floor:'parq',win:[],hang:[['rm_win',[2,2,'nw'],62,20,24],['rm_win',[12,2,'ne'],62,20,24]],lamps:[[11.5,5.4]],cut:[[4,1],[10,1],[2,2],[12,2],[1,3],[13,3],[1,7],[13,7],[2,8],[12,8]]};
INDOOR.clockroom={rugs:[],windows:[],lanes:[[6.5,8,6.5,5],[2,5,12,5]]};
TONE.clockroom=.95;OST_PLACE.clockroom='town';
{const M=MAPS.town;M.spawns.clock=[28,8];M.nolane=[...(M.nolane||[]),'clock']}

// ---------- who is here ----------
Object.assign(PX_NPC,{tessin:'tess'});
NPCS.push({id:'tessin',name:'Tess Ratchet',map:'clockroom',still:1,face:-1,x:11,y:5,spr:()=>look('ranger'),talk(){
  if(flags.hour_home)return{start:'a',a:{t:'Two of them now. Look at him go.'}};
  return{start:'a',a:{t:flags.permit?'Only the king can say if he signed it. At present he is holding a vegetable.':pick(['That stretch takes two. He waits every time.','The cupboard. Go on, have a look.'])}}}});
{const n=NPCS.find(q=>q.id==='tess'),t0=n.talk;n.talk=function(o){const c=t0.call(this,o);if(cur.id!=='town'||tutOn())return c;
  c.a.o=[[flags.clockSeen?'Show me the clock again':'What\'s wrong with the clock?','ck'],['Goodbye',null]];c.ck={t:flags.clockSeen?'Mind your head on the dial.':'Nothing. Come and look.',do:()=>{later(.15,()=>goMap('clockroom','start'))}};return c}}
const ckMark=id=>id==='tess'&&flags.met_nettle&&!flags.clockSeen&&!flags.hour_home?['ex','#f0e6c8',0]:null;
function ckShow(){if(!cur||cur.id!=='clockroom'||flags.clockSeen||dlg)return;if(!canAct()){later(.4,ckShow);return}cutscene='clock';travel=null;
  story([['narr','Tess lifts a panel off the side of the clock. Under the dial, a little model of the town is turning.'],['tessin','He goes all the way round. Then he stops there.'],['tessin','That stretch takes two. He\'s waiting for the other one.']],()=>{cutscene=null;flags.clockSeen=1})}

// ---------- every frame: the model ticks when he stops, and when he goes on ----------
function ckFrame(dt){if(!cur||cur.id!=='clockroom'||state!=='play')return;const W=ckWalk(T),k=W.wait!=null?1:W.str?2:0;
  if(k!==CKS.k){CKS.k=k;if(k===1){tone(1500,.03,'square',.03);tone(900,.05,'triangle',.03,700,.05)}else if(k===2)tone(1200,.03,'square',.025)}
  CKS.tick-=dt;if(CKS.tick<0&&k!==1){CKS.tick=.5;tone(2400,.012,'square',.008)}}

Object.assign(FL,{
 ckbooks:{n:'The Clock\'s Logbooks',d:'Forty years of them. The last entry is three days old: "Stone out on permit. One circuit."',acts:[]},
 ckstone:{n:'Grindstone',d:'For truing gear teeth. There is nothing left to true.',acts:[]},
 ckmodel:{n:'The Model',d:()=>flags.hour_home?'Two brass watchmen walk the short stretch together. The stone is back in its socket.':'A brass watchman no bigger than a thumb. In the socket in the middle, where the Hour-Stone goes, another lies on his side.',
  acts:[{n:'Reach for the one in the socket',r:'safe',renew:1,cond:()=>!flags.hour_home,no:'He is standing up.',f:()=>'Too far down. He rattles. Tess says her fingers don\'t fit either.'}]},
 ckcup:{n:'Tess\'s Cupboard',d:()=>flags.permit?'The permit, back on its nail.':'Oil, rags, and one sheet of paper on a nail.',
  acts:[{n:'Read the paper',r:'safe',renew:1,f:()=>{later(.05,()=>story([['narr','A copy of a permit. It let the toll guard into the tower, three days ago. One circuit, it says.'],['narr','At the bottom is a thumbprint in royal purple.'],['tessin','Only the king can say if he signed it. At present he is holding a vegetable.']],()=>{flags.permit=1}));return''}}]}});
