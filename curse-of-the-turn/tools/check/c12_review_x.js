// questions asked of the game, one at a time
const R=require('./c12_review_lib.js');const w=process.argv[2],from=process.argv[3];
const M={async exits(h){h.L(await h.ev(()=>JSON.stringify([cur.id,exits.map(e=>[e.x,e.y,e.to]),goalPoint()])))},
 async out(h){const go=async(to)=>{const e=await h.ev(to=>{const e=exits.find(e=>e.to===to);return[e.x,e.y]},to);await h.walk(e[0],e[1],30);await h.free(20);await h.zz(600);h.L(await h.S(),await h.ev(()=>JSON.stringify([goalPoint(),exits.map(e=>[e.x,e.y,e.to])])));await h.shot(to);await h.drain()};for(const t of process.argv.slice(4))await go(t)}};
R.go('rvx_'+w,{from,max:110},M[w]);
