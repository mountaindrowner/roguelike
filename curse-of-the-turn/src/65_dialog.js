// ================= conversations =================
// A conversation is a set of nodes: {t:text, who:speaker, do:fn, o:[[label, next|fn, cond?], ...], go:next}.
// next is a node id, a function (run it, it may return a node id), or null to end.
// tail: words on the card that nobody says (a count of gold). mute: words that are only read, never spoken.
let dlgNode=null,dlgTxt='',dlgSay='',dlgShown=0,dlgDone=false;
function talkTo(n){if(!canAct()&&!dlg)return;if(CSC.fight){cartTurn(Math.sign(n.x-P.x),Math.sign(n.y-P.y));return}const d=n.def;if(d.stone&&d.stone()&&!d.talkStone){showLine(d.stoneTxt||d.name+' has gone Still. Stone creeps over them, caught in the middle of a turn they never finished.');return}
  if(!(d.stone&&d.stone()))turnTo(n,P.x-n.x,P.y-n.y);turnTo(P,n.x-P.x,n.y-P.y);openDlg(d,n)}
function openDlg(def,obj,after){if($('perks').classList.contains('on')&&perkCur){$('perks').classList.remove('on');modal=false;perkQ.unshift(perkCur);perkCur=null}const conv=def.talk?def.talk(obj):{start:'a',a:{t:'...'}};dlg={def,obj,conv,after};SFX.info();hideInfo();targeting=null;travel=null;showNode(conv.start||'a')}
function showNode(id){if(!dlg)return;if(id==null){closeDlg();return}const node=typeof id==='object'?id:dlg.conv[id];if(!node){closeDlg();return}
  if(node.do){const r=node.do();if(typeof r==='string'&&r!==id){showNode(r);return}}
  dlgNode=node;const sp=dlgWho();
  $('dlgN').textContent=typeof sp.name==='function'?sp.name():sp.name;dlgSay=fill(typeof node.t==='function'?node.t():node.t||'');dlgTxt=dlgSay+(node.tail?' '+fill(typeof node.tail==='function'?node.tail():node.tail):'');dlgShown=0;dlgDone=false;$('dlgT').innerHTML='';
  dlgPort();$('dlg').classList.add('on');document.body.classList.add('talking');$('dlgO').innerHTML='';hud()}
function dlgWho(){const who=dlgNode.who||dlg.def.id;return SPEAK[who]||npcSpeak(who)||{name:dlg.def.name,img:()=>dlg.def.spr()}}
function dlgPort(){const sp=dlgWho();drawPortrait($('dlgP'),typeof sp.img==='function'?sp.img():sp.img,sp.tint)}
function fill(t){return t.replace(/\{name\}/g,party[0]?party[0].name:'Traveller').replace(/\{cls\}/g,party[0]?hdOf(party[0]).cls:'')}
function dlgOpts(){$('dlgP').classList.remove('speak');const node=dlgNode;if(!node)return;let opts=(node.o||[]).filter(o=>!o[2]||o[2]());if(!opts.length)opts=[[node.go!=null||dlg.def.id==='narr'?'Continue':'Goodbye',node.go!=null?node.go:null]];
  $('dlgO').innerHTML=opts.map((o,i)=>'<button class="dopt" data-i="'+i+'"><span class="k">'+(i+1)+'</span>'+fill(typeof o[0]==='function'?o[0]():o[0])+'</button>').join('');
  $('dlgO').querySelectorAll('.dopt').forEach(b=>b.onclick=e=>{e.stopPropagation();choose(+b.dataset.i)});dlgDone=true;dlg.opts=opts;navFresh()}
function choose(i){if(!dlg)return;if(!dlgDone){finishType();return}const o=dlg.opts&&dlg.opts[i];if(!o)return;SFX.click();const nx=o[1];
  if(typeof nx==='function'){const r=nx();if(!dlg)return;if(r===undefined||r===null){closeDlg();return}showNode(r);return}showNode(nx)}
function finishType(){dlgShown=dlgTxt.length;$('dlgT').innerHTML=fmt(dlgTxt);dlgOpts()}
function fmt(t){return esc(t).replace(/\*(.+?)\*/g,'<b>$1</b>').replace(/\n/g,'<br>')}
function closeDlg(){if(!dlg)return;const after=dlg.after;dlg=null;dlgNode=null;$('dlg').classList.remove('on');document.body.classList.remove('talking');questTick();hud();if(after)after();if(perkQ.length&&!dlg&&!modal)later(.35,nextPerk)}
function typeTick(dt){if(!dlg||dlgDone)return;$('dlgP').classList.add('speak');dlgShown=Math.min(dlgTxt.length,dlgShown+dt*vcRate());$('dlgT').innerHTML=fmt(dlgTxt.slice(0,Math.floor(dlgShown)));if(dlgShown>=dlgTxt.length)dlgOpts();else if(Math.floor(dlgShown)%3===0&&!VC.rate)tone(600+fr()*200,.012,'square',.012)}
// what he sees or cannot do (showLine), a line from Inch, or a yes/no question. The first and the last are read, not spoken:
// the narrator is only heard telling the story.
function showLine(t,after){const def={id:'narr',name:'',talk:()=>({start:'a',a:{who:'narr',t,mute:1}})};openDlg(def,null,after)}
function tockSay(t,after){if(dlg){(pendingTock=pendingTock||[]).push([t,after]);return}const def={id:'tock',name:WISP,talk:()=>({start:'a',a:{who:'tock',t}})};openDlg(def,null,after)}
let pendingTock=null;
function ask(title,t,opts){const def={id:'narr',name:title,talk:()=>({start:'a',a:{who:'narr',t,mute:1,o:opts.map(o=>[o[0],()=>{if(o[1])o[1]();return null}])}})};openDlg(def,null);$('dlgN').textContent=title}
// who is speaking: portrait sprites for the special voices
const SPEAK={
 narr:{name:'',img:()=>SCROLL},
 tock:{name:WISP,img:()=>TOCKP,tint:'#9cf'},
 you:{name:()=>party[0].name,img:()=>hsprOf(party[0])}};
function drawPortrait(c,img,tint){const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.fillStyle='#120c08';g.fillRect(0,0,c.width,c.height);if(tint){g.fillStyle=tint;g.globalAlpha=.18;g.fillRect(0,0,c.width,c.height);g.globalAlpha=1}
  if(!img)return;img=Array.isArray(img)?img[0]:img;if(img.port)img=img.port;g.imageSmoothingEnabled=false;const s=Math.max(1,Math.floor(Math.min((c.width-8)/img.width,(c.height-8)/img.height)));g.drawImage(img,(c.width-img.width*s)/2|0,(c.height-img.height*s)/2|0,img.width*s,img.height*s)}

// ================= shops, the workbench, beds =================
// What a seller says around a sale. back: he has been here before. ok: sold. no: not enough gold. bye: called after him as he goes.
// Marigold's beds are free, so hers are the two wakings (morn, eve). Sorrel lends her bowl, so she has no sale to speak of.
const VEND={
 bramble:{back:'Back again. I kept your bowl.',ok:'There. Don\'t waste it.',no:'Count again. I\'ll wait.',bye:'Go on. Eat something.'},
 fennel:{back:'The walker returns! With coin, I trust.',ok:'Sold. Don\'t look too closely.',no:'You\'re short. The price isn\'t.',bye:'Come back richer!'},
 marigold:{back:'Your bed\'s as you left it, love. Everything is.',morn:'Morning, love. Kettle\'s on.',eve:'There. Told you I\'d wake you.',bye:'Door sticks, love. Shove it.'},
 sorrelm:{back:'Still got the bowl? Good.',bye:'Mind your teeth.'}};
// has he been to this one before? Asked once each time he comes up to talk.
function vendBack(id){const k='met_'+id,was=!!flags[k];flags[k]=1;return was}
// the last word is called after him: nothing more to click
function vendBye(id){const v=VEND[id];if(v&&v.bye)later(.35,()=>{if(!dlg&&state==='play')cartBark(id,v.bye,3.4)});return null}
// Marigold, once he is up again
function vendWake(id,k){later(2.6,()=>{if(cur&&cur.id==='inn'&&!dlg&&!combat&&state==='play'&&cnpc(id))cartBark(id,VEND[id][k],4)})}
const shopGold=()=>'*You have '+inv.gold+' gold.*';
function shopNode(back,list,greet,id){const says=VEND[id]||{},o=[];
  for(const[k,price]of list)o.push([()=>shopLabel(k,price),()=>{const l=says[buyThing(k,price)?'ok':'no'];return l?{t:l,tail:shopGold,o}:'shop'},()=>!(GEAR[k]&&ownsGear(k))]);
  o.push(['That is all',back]);return{t:greet||'Take a look.',tail:shopGold,o}}
function shopLabel(k,p){const name=GEAR[k]?GEAR[k].ic+' '+GEAR[k].n+' ('+GEAR[k].d.replace(/\.$/,'')+')':k==='pot'?'⚱ Potion':STRAT[k]?STRAT[k].i+' '+STRAT[k].n:MAT[k]?MAT[k][0]:k;return name+' · '+p+' gold'+(inv.gold<p?' (you have '+inv.gold+')':'')}
function ownsGear(k){return inv.gear.includes(k)||party.some(h=>Object.values(h.gear).includes(k))||inv.bench.some(h=>Object.values(h.gear).includes(k))}
function buyThing(k,p){if(inv.gold<p){SFX.deny();log('Not enough gold.','#ff8a7a');return false}inv.gold-=p;dispGold=inv.gold;SFX.buy();
  if(GEAR[k]){inv.gear.push(k);log('Bought '+GEAR[k].n+'. Equip it from the party screen (I).','#9cf')}else if(k==='pot')inv.pot++;else if(STRAT[k])inv[k]++;else if(MAT[k])inv.mat[k]=(inv.mat[k]||0)+1;hud();return true}
function craftNode(back){return{t:'Tobin\'s workbench. Tools hang in neat rows, except the ones that are on fire.',o:[...RECIPES.map(r=>[()=>r.n+' ← '+Object.entries(r.need).map(([k,n])=>n+' '+MAT[k][0]+' ('+(inv.mat[k]||0)+')').join(', ')+(canCraft(r)?'':' ✗'),()=>{craft(r);return'craft'}]),['Done',back]]}}
const canCraft=r=>Object.entries(r.need).every(([k,n])=>(inv.mat[k]||0)>=n);
function craft(r){if(!canCraft(r)){SFX.deny();log('Not enough materials.','#ff8a7a');return}for(const[k,n]of Object.entries(r.need))inv.mat[k]-=n;inv[r.out[0]]=(inv[r.out[0]]||0)+r.out[1];SFX.grow();log('Crafted: '+r.n+'.','#9aff9a');stats.crafted++;questTick();hud()}
// sleeping: the hour moves on, wounds close, the Turn-Stone drinks your rest and fills again. The world restocks its monsters.
function sleep(why){if(combat){showLine('You cannot sleep with enemies this close.');return}
  fadeT=1;fadeFn=()=>{const m=minuteOf()%1440,add=((24*60+6*60)-m)%(24*60)||24*60;clock+=add*100;nextTick=Math.ceil(clock/100)*100+100;
    for(const h of [...party,...inv.bench]){h.down=false;h.hp=h.max;h.burn=h.poison=h.blind=0;h.buffAtk=h.buffDef=0;h.buffDodge=0;h.rage=h.bear=h.temp=0;for(const a of h.abs)a.cd=0;if(h.hid==='orc')h.relent=1}
    inv.stones=inv.stoneMax;for(const k in mstates){const st=mstates[k];if(!st)continue;for(const d in st.dead)if(st.dead[d]!==2)delete st.dead[d];for(const u in st.used)if(u[0]!=='!')delete st.used[u]}
    stats.nights++;const here=cur.id,at=[leader().x,leader().y];loadMap(here,at);autoSave();
    later(.5,()=>bigText('DAY '+dayNum(),'#ffd23a','You wake rested. The Turn-Stone glows again ('+inv.stones+').'));if(cur.onWake)later(1,cur.onWake);questTick()};SFX.level()}
const bedFL={n:'Bed',d:'A real bed. The Turn-Stone in your pocket hums when you look at it: it wants you to sleep.',acts:[{n:'Sleep until morning',r:'safe',f:o=>{later(.1,()=>sleep());return'You lie down...'}}],renew:1};

// ================= the notice board: bounties on champions =================
const BOUNTY=[{id:'b_road',map:'road',n:'Champion on the Petal Road',t:'A Champion bandit has been robbing carts on the Petal Road.',gold:40},
 {id:'b_grove',map:'grove',n:'Champion in Petalfall Grove',t:'Something big prowls the Grove at dusk. Pilgrims are scared to go.',gold:50},
 {id:'b_cap',map:'capwood',n:'Champion of the Capwood',t:'A Champion beast has made the Capwood its own.',gold:60}];
function boardNode(){const open=BOUNTY.filter(b=>!flags[b.id+'_paid']);return{t:open.length?'Notices flap in a wind that keeps no turns. Most are about lost goats. Three are bounties:':'The board is full of thank-you notes. Somebody has drawn you, badly, with a crown.',
  o:[...open.map(b=>[()=>b.n+' · '+b.gold+' gold'+((flags['champ_'+b.map]||0)>0?' ✔ (claim)':''),()=>{if((flags['champ_'+b.map]||0)>0){flags[b.id+'_paid']=1;inv.gold+=b.gold;SFX.buy();log('Bounty claimed: +'+b.gold+' gold.','#ffd23a');return'b'}return{t:b.t+' Look for the golden glow. Beat it, then come back.',go:'b'}}]),['Walk away',null]]}}
