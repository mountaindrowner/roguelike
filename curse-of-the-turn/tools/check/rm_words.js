// things in the rooms that say nothing when they are clicked: node rm_words.js   (every RMSET room, plus the baths, the receiver and the Iron Lip)
const H=require('./H.js'),{B,AT}=require('./c12_lib.js');
H.run('words',async h=>{await h.start(B+AT.stew+"flags.c12end=1;clock=30000;",'town','start');
 h.log(await h.ev(()=>[...Object.keys(RMSET),'embaths','anvilr','crlip'].map(id=>{try{loadMap(id,Object.keys(MAPS[id].spawns)[0])}catch(e){return id+' ERR '+e}cutscene=null;const s=new Set(props.concat(fprops).filter(p=>p.kind&&!FL[p.kind]&&!p.up&&!p.all).map(p=>p.kind));return s.size?id+': '+[...s].join(','):''}).filter(Boolean).join('\n')))},{max:60000});
