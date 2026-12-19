// ---------- the threshold: a Winding's way in is a standing veil of stopped time, and going through it is a moment ----------
// (playtest 2: "make it obvious that we're entering this space, like going through the fog: big text, a sound, a cue")
SFXF.thresh=4;
const THR={cross:0,v:0,lt:0};
// the veil over every way into a Winding: a column of violet light with drifting strands, a turning ring of runes on
// the floor and motes rising through it; it brightens as you come closer. Drawn after the lighting so it glows in the dark.
function thVeil(){if(!items||!P)return;
  for(const it of items){if(it.k!=='hole'||!WINDINGS[it.to])continue;if(!(vis[it.y]&&(vis[it.y][it.x]||seen[it.y][it.x])))continue;
    const X=TX(it.x),Y=FY(it.y)+1,near=Math.max(0,1-cheb(P.x,P.y,it.x,it.y)/6),H=56+near*12,pul=.85+.15*Math.sin(T*2.2);
    ctx.save();ctx.globalCompositeOperation='lighter';
    const g=ctx.createLinearGradient(0,Y-H,0,Y);g.addColorStop(0,'rgba(140,90,255,0)');g.addColorStop(.55,'rgba(140,100,255,'+((.14+.12*near)*pul).toFixed(3)+')');g.addColorStop(1,'rgba(205,175,255,'+((.32+.22*near)*pul).toFixed(3)+')');
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-H/2,13,H/2,0,0,Math.PI*2);ctx.fill();
    ctx.lineWidth=1;for(let i=0;i<9;i++){const u=(i/8-.5)*2,x0=X+u*11,ph=T*1.6+i*1.7,h=H*(.5+.5*Math.sin(i*2.3+T*.7)**2);
      ctx.strokeStyle='rgba(215,195,255,'+((.22+.28*near)*(1-Math.abs(u)*.5)).toFixed(3)+')';ctx.beginPath();
      for(let k=0;k<=10;k++){const yy=Y-k/10*h;ctx[k?'lineTo':'moveTo'](x0+Math.sin(ph+k*.7)*1.8*(k/10),yy)}ctx.stroke()}
    for(let i=0;i<12;i++){const p=(T*.32+i*.137)%1,x=X+Math.sin(i*12.9+T*.8)*10*(1-p*.4),y=Y-p*H;ctx.fillStyle='rgba(235,220,255,'+((1-p)*(.5+.4*near)).toFixed(3)+')';ctx.fillRect(x-.75,y-.75,1.5,1.5)}
    ctx.translate(X,Y);ctx.scale(1,.42);ctx.strokeStyle='rgba(205,175,255,'+(.35+.35*near).toFixed(3)+')';ctx.lineWidth=1.5;
    ctx.save();ctx.rotate(T*.5);ctx.setLineDash([3,4]);ctx.beginPath();ctx.arc(0,0,17,0,Math.PI*2);ctx.stroke();ctx.restore();
    ctx.rotate(-T*.3);ctx.beginPath();ctx.arc(0,0,11,0,Math.PI*2);ctx.stroke();for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.fillStyle='rgba(225,205,255,.8)';ctx.fillRect(Math.cos(a)*14-1,Math.sin(a)*14-1,2,2)}
    ctx.restore()}}
// going through: the sound swells, rings close in on the hero, the screen floods violet, and on the boom the map changes;
// then the place's name comes up in big letters. go() makes the move; card is {k,t,s,col}.
function thCross(go,card){if(THR.cross)return;THR.cross=1;cutscene=true;const h=leader(),x=wx(h),y=wy(h);
  if(!sfxf('thresh',1)){tone(110,.9,'sine',.22,440);noise(.9,.12,1800,.02);later(.85,()=>{tone(45,1.2,'sine',.42,28);noise(.6,.3,300)})}
  for(let i=0;i<5;i++)later(i*.16,()=>ring(x,y-8,'#c8a8ff',70-i*12,2));
  later(.3,()=>{burst(x,y-8,'#d8c4ff',30,60,-90,1.6,1.1);if(typeof jSq==='function')jSq(h,-.25,0)});
  later(.85,()=>{flash('#e0d0ff',.55);shake(7);THR.cross=2;THR.sub='';cutscene=false;go();later(1.15,()=>{THR.cross=0;if(card){card.r=THR.sub;areaCard(card)}})})}
function areaCard(c){let e=$('areaCard');if(!e){e=document.createElement('div');e.id='areaCard';document.body.appendChild(e)}
  e.innerHTML=(c.k?'<div class="k">'+c.k+'</div>':'')+'<div class="t">'+c.t+'</div><div class="ln"></div>'+(c.s?'<div class="s">'+c.s+'</div>':'')+(c.r?'<div class="r">'+c.r+'</div>':'');
  e.style.setProperty('--ac',c.col||'#dccbff');e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}
// screen space: the violet flood while crossing, and a faint violet edge for as long as you are inside a Winding
function thScreen(){const now=performance.now()/1000,dt=Math.min(.1,now-(THR.lt||now));THR.lt=now;
  THR.v=THR.cross===1?Math.min(1,THR.v+dt/.85):Math.max(0,THR.v-dt/1.4);
  const inW=WND&&!WND.over&&state==='play',base=inW?.17+.05*Math.sin(now*1.3):0,v=Math.max(base,THR.v);if(v<.01)return;
  const r=Math.max(cw,ch)*.8,g=ctx.createRadialGradient(cw/2,ch/2,r*(.5-THR.v*.35),cw/2,ch/2,r);
  g.addColorStop(0,'rgba(110,60,220,0)');g.addColorStop(1,'rgba(120,70,230,'+Math.min(.85,v*.9).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
  if(THR.v>.02){ctx.fillStyle='rgba(225,210,255,'+(THR.v**3*.55).toFixed(3)+')';ctx.fillRect(0,0,cw,ch);
    ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const yy=((i*97+now*260*(1+i%3))%(ch+40))-20;ctx.fillStyle='rgba(190,160,255,'+(THR.v*.18).toFixed(3)+')';ctx.fillRect(0,ch-yy,cw,2+i%3)}ctx.globalCompositeOperation='source-over'}}
{const st=document.createElement('style');st.textContent=`
#areaCard{position:fixed;left:0;right:0;top:30%;text-align:center;z-index:40;pointer-events:none;opacity:0;color:var(--ac);padding:22px 0;
 background:radial-gradient(ellipse 60% 50% at 50% 50%,rgba(8,4,18,.62),rgba(8,4,18,0) 70%)}
#areaCard.go{animation:acIn 5.4s ease forwards}
#areaCard .k{font-family:var(--serif);font-size:12px;letter-spacing:.55em;padding-left:.55em;text-transform:uppercase;opacity:.75;margin-bottom:8px}
#areaCard .t{font-family:var(--serif);font-size:clamp(26px,6.4vw,56px);letter-spacing:.3em;padding-left:.3em;text-transform:uppercase;line-height:1.1;
 text-shadow:0 0 22px rgba(150,100,255,.85),0 0 4px rgba(150,100,255,.6),0 2px 0 #000}
#areaCard .ln{width:min(64vw,440px);height:1px;margin:12px auto 10px;background:linear-gradient(90deg,transparent,var(--ac),transparent);transform:scaleX(0)}
#areaCard.go .ln{animation:acLn 1.2s .25s ease-out forwards}
#areaCard .s{font-family:var(--serif);font-style:italic;font-size:15px;color:#ece2fb;text-shadow:0 1px 0 #000;opacity:.9}
#areaCard .r{font-size:12.5px;color:#cfc2e6;max-width:min(86vw,520px);margin:8px auto 0;line-height:1.4;text-shadow:0 1px 0 #000;opacity:.85}
@keyframes acIn{0%{opacity:0;transform:scale(1.07);filter:blur(7px)}14%{opacity:1;transform:scale(1);filter:blur(0)}74%{opacity:1}100%{opacity:0;transform:scale(.985)}}
@keyframes acLn{to{transform:scaleX(1)}}`;document.head.appendChild(st)}
