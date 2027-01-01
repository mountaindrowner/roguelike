// the cellar's floors as he walks them: GX=1 node bt_cellar.js <floor> "x,y x,y .."  (fog lifted unless FOG=1)
const[,,FL='1',AT='']=process.argv;require('./H.js').run('btc'+FL,async h=>{await h.ev(()=>{BTL.on=true});await h.start('','road');
 await h.ev(f=>{btParty('fighter',true);const w=btDown();WND=btKnot('cellar',+f);btKeep();loadMap(+f>3?windKeeper(w):windFloor(w,+f),'start');BTW.calm=1e9;dlg&&closeDlg()},FL);await h.sleep(1800);let n=0;
 for(const q of AT?AT.split(' '):[null]){await h.ev(([q,fog])=>{if(q){const[x,y]=q.split(',').map(Number);party.forEach((e,i)=>{e.x=e.rx=x-(e===P?0:i);e.y=e.ry=y;e._g=null})}if(!fog)for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)seen[y][x]=1;fov();$('toasts').style.display='none'},[q,process.env.FOG]);await h.sleep(900);await h.shot(n++)}},{max:60000});
