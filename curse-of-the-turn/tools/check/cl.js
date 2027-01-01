const{chromium,devices}=require('playwright');const S='cam/';
module.exports=async(fn,o={})=>{const b=await chromium.launch(),cx=await b.newContext(o.phone?{...devices['iPhone 13'],defaultBrowserType:undefined}:{viewport:{width:1280,height:720}}),p=await cx.newPage();const er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,400)));
const open=async()=>{await p.goto('http://localhost:8771/'+(o.q||process.env.PAGE||''));await p.waitForFunction(()=>typeof state!=='undefined'&&state==='title',null,{timeout:20000})};
const adv=async(all)=>{for(let i=0;i<40;i++){if(!await p.evaluate(()=>{if(!dlg)return false;finishType();choose(0);return true}))break;await p.waitForTimeout(30)}};
const wd=()=>p.waitForFunction(()=>dlg,null,{timeout:9000});
const go=async(x,y)=>{await p.evaluate(([x,y])=>startTravel(x,y),[x,y]);await p.waitForFunction(()=>!travel||dlg||CSC.fight,null,{timeout:12000});await p.waitForTimeout(250)};
// out of the Hollow and up to the road, once he is awake
const upTo=async()=>{await p.waitForFunction(()=>canAct(),null,{timeout:9000});await p.evaluate(()=>startTravel(25,0));await p.waitForFunction(()=>cur.id==='road'&&canAct(),null,{timeout:25000});await p.waitForTimeout(300)};
const quick=()=>p.waitForFunction(()=>HLW.t>=2,null,{timeout:20000}).then(()=>p.evaluate(()=>hlwHurry()));
const start=async()=>{await open();await p.evaluate(()=>{hideTitle();startChapter('Wren')});await quick();await wd();await adv();await wd();await adv();await upTo()};
const fight=async()=>{await go(14,26);await p.waitForFunction(()=>CSC.fight,null,{timeout:5000});await p.waitForTimeout(150);await p.evaluate(()=>{lastAct=0;act(0,0)});await wd();await adv();await p.waitForFunction(()=>flags.tut===3&&!cutscene,null,{timeout:6000})};
const stone=async()=>{await p.evaluate(()=>startTravel(...CSC.chip));await wd();await adv();await p.waitForTimeout(200);await p.evaluate(()=>{for(const[dx,dy]of D4){if(!solid(P.x+dx,P.y+dy)&&!npcAt(P.x+dx,P.y+dy)){lastAct=0;act(dx,dy);return}}});await p.waitForTimeout(200);await p.keyboard.press('u');await wd();await adv();await p.waitForFunction(()=>flags.tut===5,null,{timeout:4000})};
const dog=async()=>{await go(14,24);await p.evaluate(()=>{lastAct=0;act(1,0)});await wd();await adv();await p.waitForFunction(()=>flags.tut===7&&dlg,null,{timeout:9000});await adv();await p.waitForTimeout(200)};
const ride=async(cb)=>{for(let i=0;i<60;i++){await adv();const r=await p.evaluate(()=>{if(cur.id!=='road')return 1;if(!travel&&canAct())startTravel(22,2);return 0});if(r)break;if(cb)await cb(i);await p.waitForTimeout(400)}await p.waitForFunction(()=>cur.id==='town',null,{timeout:9000})};
const snap=()=>p.evaluate(()=>JSON.stringify({tut:flags.tut,done:flags.tut_done,S:flags.cartS,at:[P.x,P.y],cs:cutscene,combat,map:cur.id,npc:npcs.filter(n=>!n.gone).map(n=>n.id).join(),st:inv.stones+'/'+inv.stoneMax,rags:P.rags,live:CSC.live}));
try{await fn({p,open,upTo,quick,adv,wd,go,start,fight,stone,dog,ride,snap,S,shot:n=>p.screenshot({path:S+n+'.png'}),log:(...a)=>console.log(o.n,...a)})}catch(e){console.log(o.n,'FAIL',e.message.slice(0,200),await snap().catch(()=>''));await p.screenshot({path:S+'fail_'+o.n+'.png'}).catch(()=>{})}
console.log(o.n,er.length?'ERR '+er.slice(0,3).join('\n'):'no page errors');await b.close()};
