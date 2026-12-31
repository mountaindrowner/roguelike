// ================= real height: a map whose floor is not all on one level =================
// cur.rise=(rx,ry)=>px says how high the floor of a tile stands above the ground plane (fractions are somebody halfway between).
// The ground layer stays where it is, at the bottom: water under a quay, a lake under a city. What people walk on is models.
// People, 2D plants, marks and sparks are lifted by the floor under them, and get nearer the lens as they climb, as they should;
// models are built that much higher (o.up overrides it). The lens climbs with the hero. cur.camBox=[x0,y0,x1,y1] keeps it in bounds.
// Lamps on such a map go in C6.cold (they have a height of their own), not in the legend.
const RISE={x:0,y:0,map:''};
Object.assign(C3,{th:0,tn:.577});
const riseAt=(x,y)=>cur&&cur.rise?cur.rise((x-12)/TW,(y-10)/TH):0;
// a point whose y carries h of height above its floor -> the screen
function riseS(x,y,h){const v=trnV(x,y+h),up=riseAt(x,y+h),s=c3S(v[1],up);return[c3X(v[0],v[1],up),c3Y(v[1],up)-h*s]}
// how far a flat world layer has to be pushed for something at (x,y) to show up where its floor really is
function riseD(x,y){if(!C3.active||cur.land)return[0,0];const v=trnV(x,y),up=riseAt(x,y),g=c3Inv(c3X(v[0],v[1],up),c3Y(v[1],up));return[g[0]-x,g[1]-y]}
function riseMesh(M,D){const u=M.up,G=(D||M).g;for(const t in G){const v=G[t].v;for(let a=1;a<v.length;a+=15)v[a]+=u}if(D)return;
  for(const n of['ref','chim','hub','skull','brew'])if(M[n])M[n]=[M[n][0],M[n][1]+u,...M[n].slice(2)];for(const n of['wins','fire','flame','pane','vx'])if(M[n])M[n]=M[n].map(p=>[p[0],p[1]+u,...p.slice(2)]);
  if(M.door)M.door=[M.door[0],M.door[1],M.door[2]+u,...M.door.slice(3)]}
// the lens looks at the hero where he stands: it backs off by twice his height and aims that much further up the map
// (the box is drawn for a wide window: however narrow this one is, he is never let off the side of it, or in behind the buttons)
function riseCam(ct,real){if(!ct)return;const x=ct.rx*TW+12,y=ct.ry*TH+6,h=riseAt(x,y+4),B=cur.camBox;let X=B?clamp(x,B[0]*TW,B[2]*TW):x,Y=B?clamp(y,B[1]*TH,B[3]*TH):y;
  if(B&&!cutscene&&C3.F&&C3.D>0){const s=C3.F/C3.D,q=cw/innerWidth,a=Math.max(TW,cw/2/s-TW*2.1),pd=$('pad'),low=ch-(pd&&pd.offsetHeight?pd.offsetHeight+14:112)*q-C3.cy;X=clamp(X,x-a,x+a);if(low>20){const r=low*C3.D/(C3.F*C3.sp+low*C3.cp);Y=Math.max(Y,y+5-r/C3.k)}}
  const H=B?riseAt(X,Y+4):h,k=RISE.map!==cur.id?1:Math.min(1,real*(cutscene?3.2:7));
  RISE.map=cur.id;RISE.x+=(X-RISE.x)*k;RISE.y+=(Y-RISE.y)*k;C3.th+=(H-C3.th)*k;if(Math.abs(C3.th-H)<.05)C3.th=H;const r=C3.th*1.7320508;camX=RISE.x-r*C3.si;camY=RISE.y-r*C3.co/2}
// which tile is under the pointer: the nearest floor to the lens that covers it
// two tiles can lie under one finger where a hill hides the ground behind it: the nearer one is the one he sees
function riseTile(X,Y){let best=null,bd=1e9,nv=-1e9;const on=[];for(let y=MH-1;y>=0;y--)for(let x=0;x<MW;x++){if(map[y][x]===4&&!cur.pickAll)continue;const px=TX(x),py=y*TH+6,h=riseAt(px,py+4),v=trnV(px,py),s=c3S(v[1],h);if(s<=0)continue;const dx=(X-c3X(v[0],v[1],h))/s,dy=(Y-c3Y(v[1],h))/s,a=trnQ()&1?Math.abs(dx)/12+Math.abs(dy)/12:Math.max(Math.abs(dx)/12,Math.abs(dy)/8),t=[x,y,px+dx*.9,py+dy*.9];
    if(a<bd){bd=a;best=t}if(Math.abs(dx)<12&&Math.abs(dy)<6.5){on.push([a,v[1],t]);nv=Math.max(nv,v[1])}}
  if(on.length>1){let m=1e9;for(const[a,v,t]of on)if(v>nv-13&&a<m){m=a;best=t}}
  return bd<1.6?best:null}
