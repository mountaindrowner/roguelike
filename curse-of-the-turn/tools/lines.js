#!/usr/bin/env node
// Reads every line of text out of src/*.js: who says it, where, and what kind of line it is.
// It reads the code itself, so it also finds the branches that one playthrough never reaches.
//   node tools/lines.js            writes script/lines.json and prints a summary
//   node tools/lines.js --left     also lists text that no rule placed (to check nothing was missed)
// Needs acorn and acorn-walk:  npm i --prefix tools acorn acorn-walk   (tools/node_modules is not kept in git)
const fs=require('fs'),path=require('path');
const need=n=>{for(const p of [path.join(__dirname,'node_modules',n),n]){try{return require(p)}catch(e){}}console.error('needs '+n+': npm i --prefix tools acorn acorn-walk');process.exit(1)};
const acorn=need('acorn'),walk=need('acorn-walk');
const ROOT=path.dirname(__dirname),SRC=path.join(ROOT,'src');
const SKIP=/03a_pxdata|80a_icodata|03v_vcdata|89c_decor/;
const ID=/^[a-z][a-zA-Z0-9_]{1,15}$/;
const wordy=s=>typeof s==='string'&&/[A-Za-z]{2}/.test(s);
const texty=s=>wordy(s)&&(/[a-z] [A-Za-z]/.test(s)||/[.!?…]$/.test(s.trim()))&&(!/^[#.\w-]+$/.test(s)||/^(\.\.\.|…)?[A-Za-z]+[.!?…]$/.test(s))&&!/[<>;=]|\brgba?\(|px\b/.test(s);
// text that is part of the screen and not of the story: names of things, buttons, rules
const UIKEY=new Set(['n','name','label','sub','ed','pas','rule','pro','con','unlock','tag','mast','src','g','main','race','support','reaction','movement','keeperName','title','kick','hint','key','tip']);
const files=fs.readdirSync(SRC).filter(f=>f.endsWith('.js')&&!SKIP.test(f)).sort().map(f=>{const src=fs.readFileSync(path.join(SRC,f),'utf8');return{f,src,ast:acorn.parse(src,{ecmaVersion:'latest',allowReturnOutsideFunction:true,locations:true})}});
const prop=(o,k)=>o&&o.type==='ObjectExpression'?o.properties.find(p=>p.type==='Property'&&!p.computed&&(p.key.name===k||p.key.value===k)):null;
const lit=p=>p&&p.value&&p.value.type==='Literal'&&typeof p.value.value==='string'?p.value.value:null;
const star=t=>t?t.replace(/\{[^}]*\}/g,'*'):t;
// ---- first pass: every name declared anywhere, and everyone who can be talked to
const G={},npcs={},fnNpc={},people=new Set(['tock','narr','you','tobin','pip','ashlow','moss','grell','tin','nell']);
for(const F of files){F.consts={};
  walk.simple(F.ast,{VariableDeclarator(n){if(n.id.type==='Identifier'&&n.init){F.consts[n.id.name]=n.id.name in F.consts?null:n.init}},FunctionDeclaration(n){if(n.id)F.consts[n.id.name]=n}});
  for(const s of F.ast.body){if(s.type==='VariableDeclaration')for(const d of s.declarations){if(d.id.type==='Identifier'&&d.init)G[d.id.name]=d.id.name in G?null:{n:d.init,F}}else if(s.type==='FunctionDeclaration'&&s.id)G[s.id.name]=s.id.name in G?null:{n:s,F}}
  walk.simple(F.ast,{ObjectExpression(n){const id=lit(prop(n,'id'));if(id&&prop(n,'talk'))people.add(id)},CallExpression(n){if(n.callee.type==='Identifier'&&['tlLine','swLine','cartNpc'].includes(n.callee.name)&&n.arguments[0]&&n.arguments[0].type==='Literal')people.add(n.arguments[0].value)}});
  // "const n=NPCS.find(q=>q.id==='x')": later lines hung on n belong to x
  F.found=[];const re=/\b(\w+)=NPCS\.find\(\w+=>\w+\.id===['"](\w+)['"]\)/g;let m;while((m=re.exec(F.src)))F.found.push({at:m.index,v:m[1],id:m[2]})}
const out=[],left=[],tails=new Set();
// the names people go by, in capitals, as they appear on a note said in passing
const NAMES=new Set(['INCH','THE DRIVER','THE GIRL','THE WATCHMAN']);
for(const F of files){const re=/name:'([^']+)'/g;let m;while((m=re.exec(F.src)))if(/talk|spr:/.test(F.src.slice(m.index,m.index+400)))NAMES.add(m[1].replace(/\\/g,'').toUpperCase())}
// tables of lines whose speaker is only known where they are used
const HAND={WKBITES:['watchman','pass']};
for(const F of files){const f=F.f;const used=new Set();
  const code=(n,S)=>(S||F).src.slice(n.start,n.end);
  const use=n=>{if(!n)return;walk.simple(n,{Literal(q){used.add(q.start)},TemplateElement(q){used.add(q.start)}})};
  const cross=(a,b)=>{const r=[];for(const x of a)for(const y of b){r.push(x+y);if(r.length>=12)return r}return r};
  const look=(name,S)=>{const c=S.consts[name];if(c)return{n:c,S};if(c===null)return null;const g=G[name];return g?{n:g.n,S:g.F}:null};
  // every form the words of an expression can take
  function texts(n,d=0,S=F){if(!n||d>8)return[];switch(n.type){
    case'Literal':return typeof n.value==='string'?[n.value]:[];
    case'TemplateLiteral':{let r=[''];n.quasis.forEach((q,i)=>{r=r.map(x=>x+q.value.cooked);if(i<n.expressions.length){const e=n.expressions[i],t=texts(e,d+1,S);r=cross(r,t.length&&t.length<=4?t:['{'+code(e,S)+'}'])}});return r}
    case'BinaryExpression':{if(n.operator!=='+')return[];const a=texts(n.left,d+1,S),b=texts(n.right,d+1,S);if(!a.length&&!b.length)return[];return cross(a.length?a:['{'+code(n.left,S)+'}'],b.length?b:['{'+code(n.right,S)+'}'])}
    case'ConditionalExpression':return[...texts(n.consequent,d+1,S),...texts(n.alternate,d+1,S)];
    case'LogicalExpression':return[...texts(n.left,d+1,S),...texts(n.right,d+1,S)];
    case'SequenceExpression':return texts(n.expressions[n.expressions.length-1],d+1,S);
    case'ArrayExpression':return n.elements.flatMap(e=>e&&e.type!=='SpreadElement'?texts(e,d+1,S):e?texts(e.argument,d+1,S):[]);
    case'ObjectExpression':return[];
    case'CallExpression':{const c=n.callee,nm=c.type==='Identifier'?c.name:c.type==='MemberExpression'&&c.property?c.property.name:'';
      if(['pick','cartSay','fill','rnd'].includes(nm))return n.arguments.flatMap(a=>texts(a,d+1,S));
      if(c.type==='MemberExpression'&&['replace','trim','toUpperCase','toLowerCase','join','concat','slice','filter'].includes(nm))return texts(c.object,d+1,S);
      if(c.type==='ArrowFunctionExpression'||c.type==='FunctionExpression')return texts(c,d+1,S);
      if(c.type==='Identifier'){const g=look(nm,S);if(g&&/Function/.test(g.n.type))return texts(g.n,d+1,g.S)}return[]}
    case'ArrowFunctionExpression':case'FunctionExpression':case'FunctionDeclaration':{if(n.body.type!=='BlockStatement')return texts(n.body,d+1,S);const r=[];
      walk.recursive(n.body,null,{ReturnStatement(q){if(q.argument)r.push(...texts(q.argument,d+1,S))},FunctionDeclaration(){},FunctionExpression(){},ArrowFunctionExpression(){}});return r}
    case'Identifier':{if(n.name==='WISP')return['Inch'];const g=look(n.name,S);return g&&!/Function/.test(g.n.type)?texts(g.n,d+1,g.S):[]}
    case'MemberExpression':{if(!n.computed)return[];const o=n.object.type==='Identifier'?look(n.object.name,S):{n:n.object,S};if(!o)return[];
      if(o.n.type==='ObjectExpression')return o.n.properties.flatMap(p=>p.value?texts(p.value,d+1,o.S):[]);return texts(o.n,d+1,o.S)}
    default:return[]}}
  const fname=(n,par)=>n.type==='FunctionDeclaration'?n.id&&n.id.name:par&&par.type==='VariableDeclarator'&&par.id.type==='Identifier'?par.id.name:par&&par.type==='Property'&&!par.computed?(par.key.name||par.key.value):par&&par.type==='AssignmentExpression'?code(par.left):null;
  function ctx(anc){let who=null,name=null,map=null;const fns=[];
    for(let i=anc.length-1;i>=0;i--){const a=anc[i];
      if(/Function/.test(a.type)){const nm=fname(a,anc[i-1]);if(nm){fns.unshift(nm);const m=/^(\w+)\.(talk|at|when|spr)$/.exec(nm);if(m&&!who){const hit=F.found.filter(x=>x.v===m[1]&&x.at<a.start).pop();if(hit)who=hit.id}}}
      if(a.type==='ObjectExpression'&&!who){const ip=prop(a,'id'),id=lit(ip)||(ip&&ip.value.type!=='Identifier'&&prop(a,'talk')?star(texts(ip.value)[0]):null);if(id&&(prop(a,'talk')||prop(a,'name'))){who=id;const np=prop(a,'name');name=np?texts(np.value)[0]||null:null;map=lit(prop(a,'map'))}}
      if(a.type==='CallExpression'&&!who&&a.callee.type==='Identifier'&&['tlLine','swLine','cartNpc'].includes(a.callee.name)){const t=texts(a.arguments[0]);if(t[0]&&ID.test(t[0])){who=t[0];name=texts(a.arguments[1])[0]||null}}}
    return{who,name,map,fn:fns.join('>')}}
  let grp=0;
  const emit=(kind,who,ts,node,anc,extra)=>{ts=[...new Set(ts.map(s=>s.replace(/\s+/g,' ').trim()).filter(wordy))];if(!ts.length)return;const c=ctx(anc),g=ts.length>1?f+':'+(++grp):null;const b0=node&&(node.value||node),b1=b0&&b0.type==='Identifier'?(look(b0.name,F)||{}).n:b0,how=g?(b1&&(b1.type==='ArrayExpression'||b1.type==='MemberExpression')?'list':'or'):null;
    for(const t of ts)out.push(Object.assign({file:f,line:node.loc.start.line,kind,who:who||c.who||'?',name:c.name,map:c.map,fn:c.fn,text:t,alt:g},how?{how}:null,who&&c.who&&who!==c.who?{in:c.who}:null,extra||null))};
  const whoOf=n=>{if(!n)return null;const t=texts(n);if(t.length&&t.every(x=>ID.test(x)||x==='???'))return[...new Set(t)].join('|');return null};
  const choices=(arr,anc,d=0)=>{if(!arr||d>3)return;walk.simple(arr,{Identifier(q){const g=look(q.name,F);if(g&&g.S===F&&g.n.type==='ArrayExpression')choices(g.n,anc,d+1)},ArrayExpression(q){const e=q.elements[0];if(e&&q.elements.length>=2&&e.type!=='ArrayExpression'&&e.type!=='SpreadElement'){const l=texts(e);if(l.some(wordy)){emit('choice','you',l,q,anc);use(e)}}}})};
  const isNode=(n,par,gp)=>!!(prop(n,'who')||prop(n,'o')||prop(n,'go')||prop(n,'do')||(par&&par.type==='Property'&&gp&&gp.type==='ObjectExpression'&&prop(gp,'start'))||(par&&par.type==='AssignmentExpression'&&/^\w+(\.\w+)?\.\w+$/.test(code(par.left))&&/^(c|conv|a)\b/.test(code(par.left))));
  walk.fullAncestor(F.ast,(n,anc0)=>{const anc=anc0.slice(0,-1),par=anc[anc.length-1],gp=anc[anc.length-2];
    if(n.type==='ObjectExpression'){
      const ip0=prop(n,'id'),id=lit(ip0)||(ip0&&ip0.value.type!=='Identifier'&&prop(n,'talk')?star(texts(ip0.value)[0]):null);if(id&&prop(n,'talk')){const np=prop(n,'name'),nm=np?texts(np.value):[];(npcs[id]=npcs[id]||[]).push({file:f,line:n.loc.start.line,names:[...new Set(nm)],map:lit(prop(n,'map'))});
        const tk=prop(n,'talk').value;walk.simple(tk,{CallExpression(q){if(q.callee.type==='Identifier')(fnNpc[q.callee.name]=fnNpc[q.callee.name]||new Set()).add(id)}});if(tk.type==='Identifier')(fnNpc[tk.name]=fnNpc[tk.name]||new Set()).add(id)}
      // a line of a conversation
      const t=prop(n,'t');if(t){const ts=texts(t.value);if(ts.some(wordy)&&!ts.every(x=>/^[a-z]+$/.test(x))){if(isNode(n,par,gp)){const wp=prop(n,'who');emit('line',wp?whoOf(wp.value)||'{'+code(wp.value)+'}':null,ts,t,anc0);use(t.value);const o=prop(n,'o');if(o)choices(o.value,anc0)}
          else if(ts.some(texty)){const k=/lastturn|lasthand/.test(f)?['narr','narr']:/tutor/.test(f)?['sys','sys']:['journal','journal'];emit(k[0],k[1],ts.filter(texty),t,anc0,k[0]==='sys'?{key:'tutorial'}:null);use(t.value)}}}
      // one line each for the people who travel with him: {ashlow:'…', grell:'…'}
      const ks=n.properties.filter(p=>p.type==='Property'&&!p.computed).map(p=>p.key.name||p.key.value);
      if(ks.length>=2&&ks.every(k=>people.has(k))&&!prop(n,'t')&&n.properties.every(p=>texts(p.value).some(texty)||!texts(p.value).length)&&n.properties.some(p=>texts(p.value).some(texty)))for(const p of n.properties){const ts=texts(p.value);if(ts.length){emit('line',p.key.name||p.key.value,ts,p,anc0);use(p.value)}}
      // what a thing says when it is looked at
      {const p=prop(n,'n'),v=lit(p);if(v&&/^"/.test(v)&&(prop(n,'f')||prop(n,'r'))){out.push({file:f,line:p.loc.start.line,kind:'choice',who:'you',name:null,map:null,fn:ctx(anc0).fn,text:v.replace(/"/g,''),alt:null});use(p.value)}}
      if(!anc0.some(a=>a.type==='VariableDeclarator'&&a.id.type==='Identifier'&&a.id.name==='VEND'))for(const k of['d','say','no','stoneTxt','desc','lock','text']){const p=prop(n,k);if(p){const ts=texts(p.value).filter(texty);if(ts.length){const thing=!!prop(n,'acts')||k!=='d'||/interact|kitprops|rooms|maps/.test(f);emit(thing?'look':'desc',thing?'narr':'ui',ts,p,anc0,{key:k,of:lit(prop(n,'n'))||lit(prop(n,'name'))||(par&&par.type==='Property'?(par.key.name||par.key.value):null)});use(p.value)}}}}
    if(n.type==='ArrayExpression'&&n.elements.length>=2&&n.elements[0]&&n.elements[1]&&n.elements[0].type!=='SpreadElement'&&par&&(par.type==='ArrayExpression'||par.type==='ConditionalExpression'||par.type==='CallExpression'&&/push|unshift|story|Say$/.test(code(par.callee)))){
      // [who, what they say] in a list of lines
      const inO=anc.some(a=>a.type==='Property'&&(a.key.name==='o'||a.key.name==='acts'));const w=whoOf(n.elements[0]),ts=texts(n.elements[1]);
      const rows=par.type==='ArrayExpression'?par.elements.filter(e=>e&&e.type==='ArrayExpression'&&e.elements.length>=2&&whoOf(e.elements[0])&&texts(e.elements[1]).some(texty)).length:0;
      const inStory=anc.slice(-4).some(a=>a.type==='CallExpression'&&a.callee.type==='Identifier'&&/^(story|\w*Say|\w*Narr)$/.test(a.callee.name));
      if(!inO&&w&&(w.split('|').every(x=>people.has(x)||x==='???')||inStory||rows>=2&&rows===par.elements.length)&&ts.some(texty)){emit(w==='narr'?'narr':'line',w,ts,n,anc0);use(n.elements[0]);use(n.elements[1])}}
    if(n.type==='ArrayExpression'&&par&&par.type==='ArrayExpression'&&n.elements.length>=2&&n.elements.every(e=>e&&e.type!=='SpreadElement')){
      const tx=n.elements.filter(e=>texts(e).some(texty)&&!(e.type==='Literal'&&used.has(e.start)));const w0=whoOf(n.elements[0]);
      if(tx.length&&!(n.elements.length<=3&&n.elements[1].type==='Literal'&&/^[a-z0-9_]{1,12}$/.test(String(n.elements[1].value)))&&!(n.elements[0].type==='Literal'&&used.has(n.elements[0].start))&&!anc.some(a=>a.type==='Property'&&(a.key.name==='o'||a.key.name==='acts'))){let who=null,name=null,kind='line';
        const call=anc.slice(-4).find(a=>a.type==='CallExpression'&&a.callee.type==='MemberExpression'&&a.callee.property.name==='map'&&a.arguments[0]&&/Function/.test(a.arguments[0].type));
        const holder=anc.slice(-3).find(a=>a.type==='VariableDeclarator');
        if(call){const cb=call.arguments[0],pat=cb.params[0];let ob=null;walk.simple(cb,{ObjectExpression(q){if(!ob&&prop(q,'id'))ob=q}});
          if(ob&&pat&&pat.type==='ArrayPattern'){const ix=k=>{const p=prop(ob,k);if(!p)return null;if(p.value.type==='Identifier'){const i=pat.elements.findIndex(e=>e&&e.name===p.value.name);if(i>=0)return texts(n.elements[i])[0]||null}const t=texts(p.value)[0];return t?t.replace(/\{[^}]*\}/g,'*'):null};who=ix('id');name=ix('name')}}
        if(!who&&holder){const m=new RegExp('for\\(const\\[([^\\]]+)\\]of '+holder.id.name+'\\)').exec(F.src);if(m){const ns=m[1].split(',').map(x=>x.trim()),i=ns.indexOf('id'),k=ns.indexOf('name');if(i>=0)who=texts(n.elements[i])[0]||null;if(k>=0)name=texts(n.elements[k])[0]||null;if(who&&!name){const q=new RegExp('for\\(const\\[[^\\]]+\\]of '+holder.id.name+"\\)[^]{0,200}?name:'([^']+)'").exec(F.src);if(q)name=q[1]}}}
        if(who){people.add(who);(npcs[who]=npcs[who]||[]).push({file:f,line:n.loc.start.line,names:name?[name]:[],map:null})}
        if(!who&&w0&&people.has(w0))who=w0;
        if(!who&&holder&&HAND[holder.id.name]){who=HAND[holder.id.name][0];kind=HAND[holder.id.name][1]}
        if(who||texts(tx[0]).some(t=>/[.!?]$/.test(t))){for(const e of tx){emit(kind,who,texts(e),e,anc0,name?{name2:name}:null);use(e)}}}}
    if(n.type==='CallExpression'&&n.callee.type==='Identifier'){const a=n.arguments,nm=n.callee.name,T=i=>a[i]?texts(a[i]):[];
      const put=(kind,who,i,extra)=>{const ts=T(i);if(ts.some(wordy)){emit(kind,who,ts,n,anc0,extra);use(a[i])}};
      if(nm==='tockSay')put('line','tock',0);else if(nm==='tockTip')put('tip','tock',0);else if(nm==='showLine')put('look','narr',0,{key:'seen'});
      else if(nm==='cartBark'){put('pass',whoOf(a[0])||'{'+code(a[0])+'}',1);use(a[0])}
      else if(nm==='cartSay'){const ts=a.flatMap(x=>texts(x));if(ts.some(wordy)){emit('line',null,ts,n,anc0);a.forEach(use)}}
      else if(nm==='toast'){const k=T(0);const sys=!k.length||!k.every(x=>NAMES.has(x.toUpperCase()));put(sys?'sys':'pass',sys?'sys':'toast:'+k.join('|'),1,sys?{key:'note',title:k[0]||'{'+code(a[0])+'}'}:null);use(a[0])}
      else if(nm==='ask'){put('look','narr',1,{key:'asked',title:T(0)[0]});use(a[0]);choices(a[2],anc0)}
      else if(nm==='say')put('sys','sys',0,{key:'refusal'});else if(nm==='log')put('sys','sys',0,{key:'log'});
      else if(nm==='bigText'){put('card','card',0);put('card','card',2,{key:'sub'});put('card','card',3,{key:'kick'})}
      else if(nm==='ltSay')put('line',whoOf(a[1])||'???',0);
      else if(nm==='tlLine'){put('line',T(0)[0],5);use(a[0]);use(a[1])}else if(nm==='swLine'){put('line',T(0)[0],2);use(a[0]);use(a[1])}
      else if(nm==='shopNode')put('line',null,2,{key:'greet'});else if(nm==='reveal')put('look','narr',1);else if(nm==='outcome'){for(let i=0;i<a.length;i++)if(T(i).some(texty))put('look','narr',i,{key:'act'})}
      else if(nm==='ftext')put('sys','sys',2,{key:'float'})}
    // the sellers' table: VEND={bramble:{back:'…',ok:'…',no:'…',bye:'…'}}. The last word is called after him, so it is said in passing.
    if(n.type==='VariableDeclarator'&&n.id.type==='Identifier'&&n.id.name==='VEND'&&n.init&&n.init.type==='ObjectExpression')for(const p of n.init.properties)if(p.value.type==='ObjectExpression')for(const q of p.value.properties){
      const ts=texts(q.value),k=q.key.name||q.key.value;if(ts.length){emit(['bye','morn','eve'].includes(k)?'pass':'line',p.key.name||p.key.value,ts,q,anc0,{key:k});use(q.value)}}
    // words on a conversation card that nobody says: a count of gold
    if(n.type==='Property'&&!n.computed&&n.key.name==='tail'){const g=n.value.type==='Identifier'?look(n.value.name,F):null,v=g?g.n:n.value,ts=texts(v,0,g?g.S:F).filter(t=>wordy(t)&&!tails.has(t));if(ts.length){ts.forEach(t=>tails.add(t));emit('sys','sys',ts,n,anc0,{key:'tail'});if(!g||g.S===F)use(v)}}
    // words put on a conversation after it is made: c.a.t='…', c.a.o=[…], a.o.push([…])
    if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&!n.left.computed){const k=n.left.property.name;
      if(k==='t'){const ts=texts(n.right);if(ts.some(texty)){const q=/^(s|q|l)\b/.test(code(n.left));emit(q?'journal':'line',q?'journal':null,ts,n,anc0);use(n.right)}}
      else if(k==='o')choices(n.right,anc0);
      else if(['d','no','say'].includes(k)){const ts=texts(n.right).filter(texty);if(ts.length){emit('look','narr',ts,n,anc0,{key:k,of:code(n.left.object)});use(n.right)}}}
    if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&/(^|\.)o\.(push|unshift|splice)$/.test(code(n.callee)))n.arguments.forEach(a=>{if(a.type==='ArrayExpression'){const l=texts(a.elements[0]);if(l.some(wordy)){emit('choice','you',l,a,anc0);use(a.elements[0])}}});
    // words given back by something you can do to a thing
    if(n.type==='Property'&&!n.computed&&['f','use','h'].includes(n.key.name)&&/Function/.test(n.value.type)){const ts=texts(n.value).filter(texty);if(ts.length){emit('look','narr',ts,n,anc0,{key:'act'});
      walk.recursive(n.value.body,null,{ReturnStatement(q){if(q.argument)use(q.argument)},FunctionDeclaration(){},FunctionExpression(){},ArrowFunctionExpression(){}});if(n.value.body.type!=='BlockStatement')use(n.value.body)}}
  });
  F.used=used;F.ctx=ctx;F.code=code}
// a name that was followed into another file counts as placed there too
for(const F of files){walk.fullAncestor(F.ast,(n,anc)=>{const v=n.type==='Literal'?n.value:n.type==='TemplateElement'?n.value.cooked:null;if(!texty(v)||F.used.has(n.start))return;const t=v.replace(/\s+/g,' ').trim();
    let i=anc.length-2;while(i>0&&['ConditionalExpression','BinaryExpression','LogicalExpression','TemplateLiteral','ArrayExpression','ReturnStatement','BlockStatement','ArrowFunctionExpression','FunctionExpression','IfStatement','ExpressionStatement','SequenceExpression'].includes(anc[i].type))i--;const p=anc[i];
    const where=p.type==='CallExpression'?F.code(p.callee).slice(0,24)+'()':p.type==='Property'?'.'+(p.key.name||p.key.value):p.type==='VariableDeclarator'?'const '+p.id.name:p.type==='AssignmentExpression'?F.code(p.left).slice(0,24)+'=':p.type==='FunctionDeclaration'?'fn '+p.id.name:p.type;
    const ui=p.type==='Property'&&UIKEY.has(p.key.name||p.key.value);const seen=out.some(l=>l.text===t||l.text.includes(t)&&t.length>14);
    if(seen)return;const c=F.ctx(anc);
    // words in the story files that no rule placed are kept, marked, so that nothing is lost
    if(!ui&&/^(7[0-25]|90[j-z]|97)/.test(F.f)&&!/console|cartNpc|damageEnt|querySelector|closest|^new |NewExpression|\.find\(\)|indexOf|cartWaitKey|ltSkipLabel|^\.(cmds|fighter|rogue|ranger|tiefling|mill|pump|stew)$|^M\.|b3Fade|tbDot/.test(where)&&!/^[A-Z][a-z]+('s)? [A-Z]?[a-z]+$/.test(t)){out.push({file:F.f,line:n.loc.start.line,kind:'other',who:c.who||'narr',name:c.name,map:c.map,fn:c.fn,text:t,alt:null,where});return}
    left.push({file:F.f,line:n.loc.start.line,where,ui,text:t,fn:c.fn,who:c.who})})}
// lines written in a function that a person's talk() calls belong to that person
for(const l of out)if(l.who==='?'){const hit=l.fn.split('>').map(x=>fnNpc[x]).filter(Boolean)[0];if(hit){l.who=[...hit].join('|');l.via='fn'}}
for(const l of out){const d=npcs[l.who];if(d){if(!l.map)l.map=d.map(x=>x.map).filter(Boolean)[0]||null;if(!l.name)l.name=d.flatMap(x=>x.names)[0]||null}}
// by hand: the few places where the code alone does not say who is speaking, or what kind of words they are
const FIX=[[l=>l.file==='90zd_keep.js'&&/^kpHome/.test(l.fn),{who:'grell',name:'Grell'}],
 [l=>l.file==='90t_shift.js'&&['pump','stew','mill'].includes(l.who),null],
 [l=>l.kind==='other'&&(l.text.split(' ').length<3&&!/[.!?]$/.test(l.text)||/^: /.test(l.text)||/^Nib,/.test(l.text)),null],
 [l=>l.kind==='other'&&/^97b/.test(l.file),{kind:'narr',who:'narr'}],
 [l=>l.kind==='other'&&(l.text==='I will.'||l.text==='Move a finger'),{kind:'choice',who:'you',name:null}],
 [l=>l.kind==='other'&&l.text==='King. He wanted a moon as well.',{kind:'line',who:'nellrow',name:'Nell'}],
 [l=>l.kind==='other'&&l.text==='Cheers!',{kind:'line',who:'pip|ashlow|moss|grell|tin'}],
 [l=>l.kind==='other'&&l.who==='narr',{kind:'look'}]];
for(let i=0;i<out.length;i++)for(const[t,c]of FIX)if(t(out[i])){if(c)Object.assign(out[i],c);else{out.splice(i--,1);break}}
{const seen=new Set();for(let i=0;i<out.length;i++){const l=out[i],k=[l.file,l.line,l.kind,l.who,l.text].join('|');if(seen.has(k)){out.splice(i--,1)}else seen.add(k)}}
fs.mkdirSync(path.join(ROOT,'script'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'script','lines.json'),JSON.stringify({lines:out,npcs,left},null,1));
const by={};for(const l of out)by[l.kind]=(by[l.kind]||0)+1;const story=left.filter(l=>!l.ui);
console.log(out.length,'lines',JSON.stringify(by),'| people',Object.keys(npcs).length,'| unplaced',story.length,'(and',left.length-story.length,'names and labels) | no speaker',out.filter(l=>l.who==='?').length);
if(process.argv.includes('--left')){const g={};for(const l of story)(g[l.file+' '+l.where]=g[l.file+' '+l.where]||[]).push(l);for(const[k,v]of Object.entries(g).sort((a,b)=>b[1].length-a[1].length))console.log(String(v.length).padStart(4),k.padEnd(44),'|',v[0].text.slice(0,70))}
