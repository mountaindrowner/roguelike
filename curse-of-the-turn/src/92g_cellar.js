// ================= the new battles, on trial: a Knot with nothing of the dice left in it =================
// A Knot is a place now, not a run: the same three floors every time, made by hand (tools/cellar.py), with the same creatures in them.
// No boons, no Echoes, no level that is taken away at the door. He keeps what he earns, and his own level is the only one there is.
// Falling puts him back at the top of the stairs he last came down, as he was then, with everything he has learned.
const btKnot=(id,fl)=>({id,layout:0,fl:fl||1,boons:[],fights:0,cleared:0,wl:1,wxp:0,wnext:8,wg:{max:0,atk:0},falls:0});
const btNextXp=n=>n+BTGR.more;
// what a level is: 92l_growth.js
// what he had in the bag when he came down these stairs
function btKeep(){WND.bag={};for(const k in BTITEM)WND.bag[k]=inv[k]||0}
function btLanding(w,fl){const last=fl>wFl(w);ask(last?'The last stair':'The stair down',last?'Something large is breathing down there.':'It goes on down.',[[last?'Go down to the Rat King':'Go down',()=>{for(const h of party)if(h.down){h.down=false;h.hp=1}WND.fl=fl;btKeep();thCross(()=>goMap(last?windKeeper(w):windFloor(w,fl),'start','stairs',.15),last?{t:w.keeperName,col:'#ffb8a8'}:{t:BTCEL[fl-1].n})}],['Not yet',null]])}
function btFloorMap(w,fl){const id=w.id+'#'+fl,L=BTCEL[fl-1],tiles=L.rows.map(r=>r.split(''));mstates[id]=null;
 const legend={'<':{exit:{to:'@back',label:'Climb back out'}},'>':{hole:{to:w.id,fl:fl+1,look:'stairs',label:fl>=wFl(w)?'Down to the Keeper':'Go deeper'}},
  k:pr(WP.sacks,'sacks'),M:pr(WP.millstone,'millstone',{big:1}),g:pr(WP.gears,'gears'),b:fl_(WP.bones,'wbones'),l:{prop:{img:candlePillar,kind:'candle',lamp:'w',lh:28,solid:1,r:4}}};
 let gi=0;const put=(x,y,def)=>{const ch=String.fromCharCode(0x2500+gi++);legend[ch]=def;tiles[y][x]=ch};put(L.chest[0],L.chest[1],{chest:{small:1}});tiles[L.start[1]][L.start[0]]='<';tiles[L.stairs[1]][L.stairs[0]]='>';
 L.packs.forEach((p,i)=>{for(const[k,x,y,e]of p)put(x,y,{mon:k,pack:'r'+i,elite:e})});
 MAPS[id]={id,name:L.n,sub:'',bio:w.bio,tier:fl,dark:1,key:38,rows:tiles.map(r=>r.join('')),legend,spawns:{start:L.start.slice()},wisps:1,hole:HOLES[w.id]||w,wind:w,fl,decor:[],onLoad(){for(const m of mons)if(!m.obj)m.aggro=5;windToughen();windHud()},onBattleEnd:windBattleEnd,onTick:windTick};return id}
function btFall(){state='play';combat=false;$('order').style.display='none';targeting=null;travel=null;perkQ=[];WND.falls++;const w=WINDINGS[WND.id],last=WND.fl>wFl(w);
 fadeT=1;fadeFn=()=>{for(const h of party){h.down=false;h.hp=h.max;h.poison=h.burn=h.blind=0;h.tele=null}setActor(party[0]);for(const k in WND.bag||{})inv[k]=Math.max(inv[k]||0,WND.bag[k]);cutscene=null;loadMap(last?windKeeper(w):windFloor(w,WND.fl),'start');
  later(.9,()=>bigText('THE HOUR LETS YOU GO','#b8b8c8','Back at the stairs. What you learned, you keep.'))}}
// the lens looks down at 45 degrees in every dungeon and out of doors, so the ground can be read; 30 in rooms, and on the title. (A fight has its own lens.)
const BTDEEP=new Set(['culvert','seam','anvil','anvilr','junction']),btDeepIn=()=>cur.id.includes('#')||BTDEEP.has(cur.id)||!cur.indoor&&state!=='title'&&state!=='prologue';
C6.fr.push(()=>{const on=BTL.on&&cur&&btDeepIn()&&!btHere();if(on&&!BTC.on){C3.pit=BTX.pit*btDeg;BTC.low=1}else if(BTC.low&&!on){BTC.low=0;if(!btHere())C3.pit=null}});
