// walks every floor tile of a dungeon from all four sides and finds where somebody is hidden; takes pictures of the worst, hole shut and open.
// node bt_phase.js <cellar|rot|map> <floor> <quarter turns>
const[,,K='cellar',FL='1',Q='0']=process.argv;require('./H.js').run('ph_'+K+FL+'q'+Q,async h=>{await h.ev(()=>{BTL.on=true});await h.start('','road');
 await h.ev(([K,f])=>{btParty('fighter',true);party.forEach(p=>{p.hp=p.max});if(K==='rot'){holeRet={map:'capwood',x:30,y:25};loadMap(genHole(HOLES.rot,+f),'start')}else if(K==='cellar'){const w=btDown();WND=btKnot('cellar',+f);btKeep();loadMap(+f>3?windKeeper(w):windFloor(w,+f),'start')}else loadMap(K,'start');BTW.calm=1e9;dlg&&closeDlg();cutscene=null;mons=mons.filter(m=>m.obj);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)seen[y][x]=1},[K,FL]);await h.sleep(1500);await h.say([]);
 for(let i=0;i<+Q;i++)await h.key('e',1,900);
 const T0=Date.now();const T=await h.ev(()=>{const o=[];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(!solid(x,y)&&map[y][x]===0)o.push([x,y]);return o});const hid=[];
 const put=(q)=>h.ev(([x,y])=>{party.forEach((e,i)=>{const z=i?freeNear(x-i,y)||[x,y]:[x,y];e.x=e.rx=z[0];e.y=e.ry=z[1];e._g=null});fov();for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)seen[y][x]=1;dlg&&closeDlg()},q);
 const step=Math.max(1,Math.ceil(T.length/90));for(let i=0;i<T.length&&Date.now()-T0<42000;i+=step){await put(T[i]);await h.sleep(260);const n=await h.ev(()=>party.map(e=>e._phOn?1:0).join(''));if(/1/.test(n))hid.push([T[i],n+' '+await h.ev(()=>party.map(e=>e._phBy||'').join('/'))])}
 h.log('tiles',T.length,'looked every',step,'hidden at',hid.length,JSON.stringify(hid.slice(0,12)));
 let n=0;for(const[q]of hid.filter((v,i)=>i%Math.max(1,hid.length>>1)===0).slice(0,2)){await put(q);await h.ev(()=>{$('toasts').style.display='none';$('big').style.display='none';window._ps=phsSpots;phsSpots=()=>[]});await h.sleep(900);await h.shot(n+'a');await h.ev(()=>{phsSpots=window._ps});await h.sleep(900);await h.shot(n+'b');n++}
},{max:85000});
