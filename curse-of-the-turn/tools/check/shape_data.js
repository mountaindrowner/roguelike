// the floor plan of every place, as the game has it: node shape_data.js  -> cam/shape.json (read by ../shape_review.py)
const H=require('./H.js'),{B,AT}=require('./c12_lib.js'),fs=require('fs');
H.run('shape',async h=>{await h.start(B+AT.stew+"flags.c12end=1;clock=30000;",'town','start');const L=JSON.parse(fs.readFileSync('cam/wm.json')).map(m=>m.id),out=[];
 for(const id of L){const r=await h.ev(id=>{for(let i=0;i<9&&dlg;i++)closeDlg();cutscene=null;try{loadMap(id,'start')}catch(e){return{id,err:String(e)}}
   const S=[[P.x,P.y],...exits.map(e=>[e.x,e.y])];const d=grid(0),q=S.filter(s=>inb(s[0],s[1]));for(const s of q)d[s[1]][s[0]]=1;while(q.length){const[x,y]=q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(inb(X,Y)&&!d[Y][X]&&(map[Y][X]===0||map[Y][X]===3&&ter[Y][X]==='bridge')){d[Y][X]=1;q.push([X,Y])}}}
   return{id,n:cur.name,indoor:!!cur.indoor,W:MW,H:MH,rise:!!cur.rise,turn:!cur.noTurn,walk:d.map(r=>r.join('')),map:map.map(r=>r.map(v=>v>9?9:v).join('')),h:cur.rise?d.map((r,y)=>r.map((v,x)=>v?Math.round(riseAt(x*TW+12,y*TH+10)):null)):null,exits:exits.map(e=>[e.x,e.y,e.to])}},id);out.push(r);await h.sleep(60)}
 fs.writeFileSync('cam/shape.json',JSON.stringify(out));h.log(out.length,out.filter(o=>o.err).map(o=>o.id+o.err).join())},{max:110000});
