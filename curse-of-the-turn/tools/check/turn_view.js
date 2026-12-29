// the turned view: keys go the way they point, a tap lands on its tile, people keep facing where they faced, fights and scenes hold up
const H=require('./H.js');
H.run('turn_view',async h=>{
  await h.start('','town',[22,16]);const no=[];const ok=(c,w)=>{if(!c)no.push(w)};
  const shut=()=>h.ev(()=>{for(let i=0;i<9&&dlg;i++)closeDlg();cutscene=null});await h.sleep(900);await shut();
  ok(await h.ev(()=>trnCan()&&!trnScene()),'town will not turn');
  for(let q=0;q<4;q++){
    await h.ev(q=>{while(TRN.q!==q)trnGo(1)},q);await h.sleep(300);await h.wait(()=>TRN.t>=1);
    const r=await h.ev(()=>{const bad=[];for(let y=P.y-2;y<=P.y+2;y++)for(let x=P.x-3;x<=P.x+3;x++){const s=w2s(TX(x),TY(y)),t=screenTile(s[0]/dpr,s[1]/dpr);if(!t||t[0]!==x||t[1]!==y)bad.push(x+','+y+'>'+t)}return[C3.a,bad.length,bad.slice(0,3).join(' ')]});
    ok(Math.abs(r[0]-q*Math.PI/2)<.01,'angle '+q+' is '+r[0]);ok(!r[1],'q'+q+' taps miss: '+r[1]+' '+r[2]);
    for(const[k,dx,dy]of[['ArrowUp',0,-1],['ArrowRight',1,0],['ArrowDown',0,1],['ArrowLeft',-1,0]]){
      const a=await h.ev(()=>{const f=trnV(TX(P.x),FY(P.y));return[P.x,P.y,...w2s(TX(P.x),FY(P.y)),...f]});await h.p.keyboard.press(k);await h.sleep(260);
      const b=await h.ev(a=>{const t=trnFace(P);return[P.x-a[0],P.y-a[1],t._ax,t.face,t._fy]},a);
      if(!b[0]&&!b[1])continue;const s=await h.ev(([x,y])=>trnSee(x,y),b);ok(s[0]===dx&&s[1]===dy,'q'+q+' '+k+' went '+s);
      ok(dx?b[2]==='h'&&b[3]===dx:b[2]==='v'&&b[4]===dy,'q'+q+' '+k+' he looks '+b.slice(2))}
    await shut()}
  // someone who faces north, seen from the east side, shows his side
  ok(await h.ev(()=>{const e={};turnTo(e,0,-1);trnSet(Math.PI/2);const f={...trnFace(e)};trnSet(Math.PI);const g={...trnFace(e)};return f._ax==='h'&&f.face===1&&g._ax==='v'&&g._fy===1}),'facing');
  // a house is seen straight; outside again the turn is kept
  await h.ev(()=>{TRN.q=1;loadMap('inn','start')});await h.sleep(900);ok(await h.ev(()=>C3.a===0),'inn is turned');await shut();
  await h.ev(()=>loadMap('town','start'));await h.sleep(900);ok(await h.ev(()=>TRN.q===1&&Math.abs(C3.a-Math.PI/2)<.01),'turn not kept');await shut();
  await h.ev(()=>{cutscene='x'});await h.sleep(200);await h.wait(()=>TRN.t>=1);ok(await h.ev(()=>C3.a===0),'a scene is turned');await h.ev(()=>{cutscene=null});await h.sleep(900);
  // a Knot, a fight in it from each side
  await h.ev(()=>{loadMap(genHole(HOLES.cellar,2),'start');for(const r of seen)r.fill(true)});await h.sleep(900);await shut();
  for(let q=0;q<4;q++){await h.ev(q=>{while(TRN.q!==q)trnGo(1);P.hp=P.max=400;let n=0;for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1],[2,0],[0,2]]){const x=P.x+dx,y=P.y+dy;if(n<2&&!solid(x,y)&&!monAt(x,y)){const m=spawn('rat',x,y);m.awake=1;m.hp=m.max=60;n++}}},q);await h.sleep(700);
    const n=await h.ev(()=>mons.filter(m=>m.k==='rat'&&!m.dead).length);ok(n>0,'no rats q'+q);for(let i=0;i<3;i++){await h.p.keyboard.press('f');await h.sleep(130)}await h.shot('turn_fight'+q);await h.p.keyboard.press('2');await h.sleep(120);await h.shot('turn_spin'+q);await h.sleep(500);await h.ev(()=>{for(const m of mons)if(m.k==='rat')m.hp=0,m.dead=1;mons=mons.filter(m=>!m.dead);targeting=null})}
  h.log(no.length?'FAIL '+no.join('\n   '):'PASS');
});
