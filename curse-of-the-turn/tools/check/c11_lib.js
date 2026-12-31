// what every C11 test needs: the state at the end of C10, and hands
const{B,kit}=require('./c10_lib.js');
exports.B=B+"flags.emb=1;flags.barn=1;flags.coats=flags.coats||'theirs';flags.badge='saw';flags.dupe=1;flags.knots='post';flags.bathPress=flags.bathPress||'press';flags.bridge=1;flags.askedAfter=1;flags.tut_battle=1;flags.c10end=1;qs.ember=5;P.lv=12;P.max=P.hp=80;";
exports.kit=h=>{const K=kit(h);K.S=()=>h.ev(()=>JSON.stringify({map:cur.id,P:[P.x,P.y,P.hp],cs:cutscene,q:qs.crown,cb:combat,f:['bw','bwEat','bwN','drake','hook','climb','lip','fork','hf','cradle','c11end'].map(k=>k+':'+flags[k]).filter(s=>!/undefined/.test(s)).join(),hud:$('quest').innerText.split('\n')[1]}));return K};
