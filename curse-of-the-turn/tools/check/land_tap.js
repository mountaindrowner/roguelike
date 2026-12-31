// does a tap land on the tile it is over, on every hill and hollow, from all four sides? node land_tap.js town x,y x,y ...
const H=require('./H.js'),[M,...A]=process.argv.slice(2);
H.run('tap_'+M,async h=>{await h.start('',M,null);await h.sleep(900);
  if(!A.length)A.push(...await h.ev(()=>{const o=[];for(let y=4;y<MH;y+=4)for(let x=4;x<MW;x+=7)if(!solid(x,y))o.push(x+','+y);return o.filter((_,i)=>i%Math.ceil(o.length/3)===0)}));
  for(const a of A){const[x,y]=a.split(',').map(Number);for(let q=0;q<(await h.ev(()=>trnCan())?4:1);q++){
    await h.ev(([x,y,q])=>{for(let i=0;i<9&&dlg;i++)closeDlg();cutscene=null;P.x=P.rx=x;P.y=P.ry=y;fov();while(TRN.q!==q)trnGo(1)},[x,y,q]);await h.sleep(350);await h.wait(()=>TRN.t>=1);await h.sleep(500);
    const r=await h.ev(()=>{const bad=[];let n=0,hid=0;for(let y=P.y-3;y<=P.y+3;y++)for(let x=P.x-5;x<=P.x+5;x++){if(!map[y]||map[y][x]!==0)continue;const s=w2s(TX(x),TY(y));if(s[0]<0||s[1]<0||s[0]>cw||s[1]>ch)continue;n++;const t=screenTile(s[0]/dpr,s[1]/dpr);const v=(x,y)=>trnV(TX(x),y*TH+6)[1];if(t&&v(t[0],t[1])>v(x,y)+8){hid++;continue}if(!t||t[0]!==x||t[1]!==y)bad.push(x+','+y+'>'+t.slice(0,2))}
      const t0=performance.now();for(let i=0;i<50;i++)screenTile(300+i,300);return[C3.active&&!!cur.rise?'hills':'FLAT, use GX=1',Math.round(riseAt(TX(P.x),TY(P.y))),n,hid+' hidden',bad.length,bad.slice(0,5).join(' '),((performance.now()-t0)/50).toFixed(2)+'ms']});
    h.log(a+' q'+q+' '+JSON.stringify(r))}}
},{max:60000});
