// the small games by real keys or real fingers (a hold, swipes, taps): node bt_hands.js <fighter|rogue|ranger|tiefling> ; PHONE=1 for touch. Also: take back after it, and with the ring turned off
const[,,J='fighter']=process.argv,PH=process.env.PHONE;
require('./H.js').run('bth_'+J+(PH||''),async h=>{await h.ev(()=>{BTL.on=true});await h.start("",'road');
 await h.ev(([J,PH])=>{btParty(J,false);flags.bt_line=flags.bt_twelve=1;for(const k of['hold','marks','ways','mash'])flags['bt_mg_'+k]=1;if(PH)BTG.touch=true;P.sp=100;P.hp=P.max=90;inv.stones=inv.stoneMax=2;window.LOG=[];clock=60000;const foes=['rat','spider'].map(k=>{const m=spawn(k,9,9,false);m.hp=m.max=90;return m});btStage({arena:'meadow',foes,first:'hero',done(){}});btFight().catch(e=>{window.__err=e});const f=btMiniEnd;btMiniEnd=function(s){LOG.push(BTM.g.k+' '+(+s).toFixed(2)+' keys '+JSON.stringify(BTM.g.hit||BTM.g.u));f(s)}},[J,PH]);
 const cdp=PH?await h.p.context().newCDPSession(h.p):null,tc=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
 const dn=()=>PH?tc('touchStart',190,300):h.p.keyboard.down(' '),up=()=>PH?tc('touchEnd'):h.p.keyboard.up(' ');
 const menu=()=>h.wait(()=>btU.mode==='menu'&&!!btU.ask,120),foes=()=>h.ev(()=>btFoes().map(m=>m.hp).join(' ')+' sp'+(P.sp|0)+' stones'+inv.stones);
 const pick=k=>h.ev(k=>{const i=btU.cmds.findIndex(c=>c.k===k);if(i<0)return btU.cmds.map(c=>c.k).join();btPickCmd(i);if(btU.mode==='aim')btFire();return'ok'},k);
 await menu();h.log('before',await foes(),await pick('sp'));await h.wait(()=>!!BTM.g,60);const g=()=>h.ev(()=>{const g=BTM.g;return g&&!g.end?{k:g.k,t:g.t,u:g.u,n:g.hit?g.hit.length:0,w:g.w,at:g.at,D:g.D}:null});
 let q=await g(),held=0,done=0;const W=[[0,-50],[50,0],[0,50],[-50,0]],K=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'];
 for(let i=0;i<500&&(q=await g());i++){if(q.t<0){await h.sleep(20);continue}
  if(q.k==='hold'){if(!held){held=1;await dn()}else if(held===1&&q.u>=.84){held=2;await up()}}
  else if(q.k==='mash'){await dn();await up();await h.sleep(40)}
  else if(q.k==='ways'){const w=q.w[q.n];if(w==null)break;if(PH){await tc('touchStart',190,300);await tc('touchMove',190+W[w][0],300+W[w][1]);await tc('touchEnd')}else await h.p.keyboard.press(K[w]);await h.sleep(60)}
  else if(q.k==='marks'){if(done<q.at.length&&q.t>=q.at[done]*q.D-.035){done++;await dn();await up()}}
  await h.sleep(8)}
 if(held===1)await up();await menu();h.log('after',await foes(),await h.ev(()=>LOG.join(' | ')));
 h.log('take back',await pick('stone'));await h.sleep(600);await menu();h.log('back',await foes());
 await h.ev(()=>{P.sp=100;GOPT.ring=false});h.log('ring opt',await h.ev(()=>JSON.stringify(GOPT)));
 await h.ev(()=>{BTL.noring=1;btMenu(btU.h)});h.log('no ring',await pick('sp'));await h.sleep(900);await menu();h.log('no ring after',await foes(),await h.ev(()=>LOG.length));
},{max:80000,ctx:PH?{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true}:undefined});
