#!/usr/bin/env python3
"""Draw the atlas map of the Hourlands (WORLD.md) into world_map.png.

The continent is built as a heightmap: overlapping landmasses roughened by noise for the coast, named
mountain ranges raised along their spines, the Stillwater as an inland sea. Rivers find their own way
downhill (priority-flood drainage), the Petal Road is routed around mountains and water (A*), and the
twelve Hours are carved out by warped Voronoi borders. Then it's painted with relief shading and inked
with hand-drawn symbols. Lettering: IM Fell English and Cinzel (SIL Open Font License, tools/fonts).
Run: python3 tools/world_map.py
"""
import math,os,random,heapq
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops

ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));FD=os.path.join(ROOT,'tools','fonts')
W,H=2000,1400;S=2;random.seed(11)
def font(n,s):return ImageFont.truetype(os.path.join(FD,n),s)
FELLI=lambda s:font('IMFeENit28P.ttf',s)
def CINZ(s,w=700):
    f=font('Cinzel.ttf',s)
    try:f.set_variation_by_axes([w])
    except Exception:pass
    return f
P=lambda x,y:(x*W,y*H)          # normalised map coords -> pixels

# ---------------------------------------------------------------- noise
def fbm(base,octs,seed,pers=.5,w=W,h=H):
    r=np.random.default_rng(seed);out=np.zeros((h,w),np.float32);amp=1;tot=0
    for o in range(octs):
        n=base*2**o;g=r.uniform(-1,1,(int(n*h/w)+3,n+3)).astype(np.float32)
        cell=w/n;im=Image.fromarray(g,'F').resize((int(cell*(n+3)),int(cell*(int(n*h/w)+3))),Image.BICUBIC)
        out+=np.asarray(im)[:h,:w]*amp;tot+=amp;amp*=pers
    return out/tot
Y,X=np.mgrid[0:H,0:W].astype(np.float32)
n1=fbm(4,6,1);n2=fbm(12,4,2);n3=fbm(6,5,3);n4=fbm(5,6,4);n5=fbm(20,3,5);ridged=1-np.abs(fbm(6,6,6))*2.2
wx=X+85*fbm(3,5,21);wy=Y+85*fbm(3,5,22)      # domain warp, so blobs read as coastlines

# ---------------------------------------------------------------- land
def blob(cx,cy,rx,ry,wt):
    x,y=P(cx,cy);return wt*np.exp(-(((wx-x)/(rx*W))**2+((wy-y)/(ry*H))**2)*1.6)
LAND=[(.50,.53,.34,.32,1.0),(.52,.22,.20,.12,.9),(.25,.25,.13,.13,.9),(.17,.50,.11,.19,.9),(.27,.74,.15,.11,.9),
      (.47,.80,.14,.10,.9),(.69,.76,.12,.10,.9),(.85,.59,.10,.065,.85),(.93,.62,.05,.04,.75),(.80,.30,.10,.09,.9),
      (.36,.88,.05,.05,.6),(.12,.30,.05,.06,.7),
      (.72,.42,.09,.12,.9),(.78,.55,.07,.06,.8),(.74,.28,.07,.07,.8),(.66,.62,.08,.08,.8),(.14,.83,.07,.045,.8),(.44,.91,.035,.06,.75),(.86,.66,.04,.03,.6)]
CUT=[(.605,.85,.04,.08,-1.5),(.06,.44,.06,.06,-1.2),(.20,.10,.018,.06,-.9),(.30,.09,.02,.05,-.9),(.33,.86,.03,.04,-.8),(.665,.10,.035,.065,-1.0),(.83,.47,.04,.035,-.9),(.40,.10,.05,.05,-.7),(.94,.40,.05,.07,-.8)]
lv=sum(blob(*b) for b in LAND+CUT)+.35*n1+.16*n2+.09*n5+.05*fbm(48,2,7)
land0=lv>.55
from scipy import ndimage
lab,_=ndimage.label(~land0);edgelab=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))
inland=~land0&~np.isin(lab,list(edgelab))          # water cut off from the sea: lakes
sizes=ndimage.sum(np.ones_like(lab),lab,index=np.arange(lab.max()+1))
tiny=inland&(sizes[lab]<1500);land0|=tiny;inland&=~tiny
# the four Unmeasured lands, cut off by the map's edge
CORN=[('THE EBB',(1.0,0.0)),('THE VERDANCE',(1.0,1.0)),('THE GODSBONES',(0.0,1.0)),('RIMEGLASS',(0.0,0.0))]
cornmask=[]
for k,(nm,(cx,cy)) in enumerate(CORN):
    v=blob(cx,cy,.17,.20,1.0)+.35*n1+.15*n2
    m=v>.55
    if k==0:m&=(n5+.4*n2>-.02)             # the Ebb: broken into islets in the mist
    cornmask.append(m)
isles=(n5*.7+n2*.6>.55)&(lv<.3)&(lv>.05)
# the Stillwater, and the Gnomon's island
sx,sy=P(.565,.49)
still=(blob(.565,.49,.13,.11,1)+blob(.63,.43,.06,.05,.6)+blob(.50,.56,.05,.04,.55)+blob(.60,.58,.04,.04,.4)+.3*n2+.15*n5)>.6
island=np.hypot(X-sx,Y-sy)<16+5*n5
lake=still&~island&land0
mere=inland
land=(land0&~lake)|isles|np.any(cornmask,axis=0)
land&=~mere
mainland=land0&~lake

# ---------------------------------------------------------------- elevation
def seg_dist(px,py,pts):
    d=np.full(px.shape,1e9,np.float32)
    for (ax,ay),(bx,by) in zip(pts,pts[1:]):
        ax,ay=P(ax,ay);bx,by=P(bx,by);vx,vy=bx-ax,by-ay;l2=vx*vx+vy*vy
        t=np.clip(((px-ax)*vx+(py-ay)*vy)/l2,0,1);d=np.minimum(d,np.hypot(px-(ax+t*vx),py-(ay+t*vy)))
    return d
RANGES=[('THE ANVIL RANGE',[(.33,.29),(.29,.38),(.31,.47),(.28,.56),(.31,.64)],46,.82),
        ('THE CINDER CROWN',[(.36,.17),(.43,.13),(.50,.15),(.56,.21)],36,.8),
        ('THE HUSHPINE HILLS',[(.15,.17),(.19,.24),(.24,.31)],30,.48),
        ('THE SUNDER RIDGE',[(.43,.60),(.445,.70),(.435,.80)],22,.55),
        ('AMBRY HEIGHTS',[(.70,.36),(.755,.43),(.73,.53)],30,.46),
        ('THE BRINDLE FELLS',[(.81,.56),(.87,.585),(.93,.61)],26,.38),
        ('THE GLASS TEETH',[(.17,.66),(.21,.70)],18,.5)]
E=.12+.16*np.clip((lv-.55)/.6,0,1)+.10*n4
for nm,pts,w,h in RANGES:
    d=seg_dist(wx,wy,pts);E+=h*np.exp(-(d/(w*(1+.35*n3)))**2)*(.72+.28*np.clip(ridged,0,1))
OCH=np.exp(-(((X-P(.38,.68)[0])/150)**2+((Y-P(.38,.68)[1])/110)**2));E+=.22*OCH-.12*OCH*np.clip(np.abs(np.sin(Y*.05+n4*9)),0,1)**10
MARSH=np.exp(-(((X-P(.12,.51)[0])/120)**2+((Y-P(.12,.51)[1])/170)**2));E-=.10*MARSH
CONES=[P(.40,.15),P(.47,.13),P(.53,.17),P(.44,.22),P(.50,.25)]
for cx,cy in CONES:E+=.5*np.exp(-((X-cx)**2+(Y-cy)**2)/(2*24**2))
E=np.where(mainland,E*np.clip((lv-.55)/.08,0,1)**.5,E)
E=np.where(isles|np.any(cornmask,axis=0),.18+.12*n4,E);E=np.where(island,.5,E)
E=np.clip(np.where(land,E,0),0,1)

# ---------------------------------------------------------------- the twelve Hours: warped Voronoi
#   name, seed, lowland, upland, kind, rainfall
HOURS=[('BRASSWATER',(.64,.20),(122,152,108),(128,126,98),'delta',1.2),('THE SALTREACH',(.81,.29),(206,198,168),(170,160,128),'salt',.6),
 ('AMBRY',(.74,.48),(152,160,88),(140,128,88),'vine',1),('THE BRINDLE MOORS',(.87,.60),(146,128,124),(118,108,100),'moor',1.1),
 ('THE CAPWOOD',(.70,.75),(98,138,86),(88,108,78),'cap',1.4),('THE PETAL VALE',(.50,.75),(144,168,98),(122,130,88),'petal',1.1),
 ('THE OCHRE REACHES',(.37,.68),(198,130,80),(160,98,64),'canyon',.35),('THE GLASSWASTE',(.24,.77),(224,194,132),(200,160,110),'dune',.12),
 ('THE DEEPHOLDS',(.29,.45),(132,130,110),(112,108,104),'peak',.8),('THE LANTERNMARSH',(.12,.50),(84,108,82),(92,100,80),'marsh',1.5),
 ('THE MISTLANDS',(.22,.25),(118,138,118),(150,160,166),'pine',1.2),('THE ASHFALL',(.46,.20),(92,82,78),(58,50,50),'ash',.5)]
NUM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII']
wx2=X+90*fbm(4,4,31);wy2=Y+90*fbm(4,4,32)
dist=np.stack([np.hypot(wx2-P(*h[1])[0],(wy2-P(*h[1])[1])*1.0) for h in HOURS])
REG=np.argmin(dist,0)
sd=np.sort(dist,0);edge=(sd[1]-sd[0])                         # distance to the nearest border
WGT=[np.clip(.5+(sd[1]-dist[i])/60,0,1)*np.clip(.5-(dist[i]-sd[0])/60,0,1)*2 for i in range(12)]
tot=sum(WGT)+1e-6;WGT=[w/tot for w in WGT]

# ---------------------------------------------------------------- colour
col=np.zeros((H,W,3),np.float32)
for i,h in enumerate(HOURS):
    t=np.clip((E-.25)/.45,0,1)[...,None];col+=WGT[i][...,None]*(np.array(h[2])*(1-t)+np.array(h[3])*t)
col*=(1+.06*n5)[...,None]
rock=np.clip((E-.6)/.18,0,1)[...,None];rc=np.array((128,116,104))*(1-WGT[11][...,None])+np.array((64,54,52))*WGT[11][...,None];col=col*(1-rock)+rc*rock
snowy=np.clip((E-.82)/.08,0,1)*np.clip(WGT[10]+WGT[8]*.6+(Y<H*.3)*.4,0,1);col=col*(1-snowy[...,None])+np.array((238,238,234))*snowy[...,None]
pools=(WGT[9]>.5)&(n5+.4*n2>.12)&(E<.3);col[pools]=(78,104,104)
salt=(WGT[1]>.5)&(n2+.3*n5>.2);col[salt]=col[salt]*.4+np.array((240,236,220))*.6
CC=[(76,104,110),(46,92,52),(182,170,136),(210,224,232)]
for k,m in enumerate(cornmask):col[m]=np.array(CC[k])*(1+.08*n5[m,None])
col[isles]=np.array((150,156,112))*(1+.06*n5[isles,None])
gy,gx=np.gradient(E*300);L=np.array([-1,-1,1.6]);L/=np.linalg.norm(L)
sh=(-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx*gx+gy*gy+1);sh=np.clip(sh/L[2],0,1.6);col*=(.55+.45*sh)[...,None]
lm=Image.fromarray((land*255).astype(np.uint8));near=np.asarray(lm.filter(ImageFilter.GaussianBlur(36)),np.float32)/255
sea=np.array((54,86,108))*(1-np.clip(near*2.2,0,1)[...,None])+np.array((108,146,150))*np.clip(near*2.2,0,1)[...,None];sea*=(1+.04*n5)[...,None]
col=np.where(land[...,None],col,sea)
col[mere]=np.array((92,132,150))*(1+.04*n5[mere,None])
nb=np.asarray(lm.filter(ImageFilter.GaussianBlur(10)),np.float32)/255
for v in(.30,.16,.07):col[(~land)&(~lake)&(np.abs(nb-v)<.012)]*=.8
col[lake]=np.array((170,198,210))*(1+.05*n5[lake,None]+.06*np.sin((X[lake]+Y[lake])*.25)[...,None])
er=np.asarray(lm.filter(ImageFilter.MinFilter(3)));coast=land&(er<128)&~np.isin(0,[0]);col[coast&~(np.asarray(Image.fromarray((lake*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)))>128)]=(70,56,44)
lk=Image.fromarray((lake*255).astype(np.uint8));hem=(np.asarray(lk.filter(ImageFilter.MaxFilter(5)))>128)&~lake;col[hem]=(246,248,250)
# borders between the Hours: a faint dotted line
bord=mainland&(edge<2.2)&((X+Y)%7<3.5);col[bord]=col[bord]*.55+np.array((120,40,40))*.45
base=Image.fromarray(np.clip(col,0,255).astype(np.uint8)).resize((W*S,H*S),Image.BICUBIC).convert('RGBA')
def at(x,y):return tuple(int(v) for v in np.clip(col[int(min(H-1,max(0,y))),int(min(W-1,max(0,x)))],0,255))

# ---------------------------------------------------------------- overlays: the Shadowline, mist, lava glow
ov=Image.new('RGBA',base.size,(0,0,0,0));od=ImageDraw.Draw(ov)
ga=math.atan2(P(.38,.68)[1]-sy,P(.38,.68)[0]-sx);pts=[]
for side in(1,-1):
    rng=np.linspace(0,1,30) if side==1 else np.linspace(1,0,30)
    for t in rng:
        r=20+390*t;w=side*math.radians(1.2+3.2*t);pts.append(((sx+math.cos(ga+w)*r)*S,(sy+math.sin(ga+w)*r)*S))
od.polygon(pts,fill=(18,14,40,150));ov=ov.filter(ImageFilter.GaussianBlur(6*S));base=Image.alpha_composite(base,ov)
mist=np.clip(WGT[10]*(.5+.6*n3)-.3,0,1)*land+cornmask[0]*np.clip(.4+n3,0,1)*.8+np.clip(.45+n3-((X-W)**2+Y**2)/(500**2),0,1)*.6
mi=Image.fromarray((np.clip(mist,0,1)*150).astype(np.uint8)).resize(base.size,Image.BICUBIC).filter(ImageFilter.GaussianBlur(8))
base=Image.alpha_composite(base,Image.merge('RGBA',(Image.new('L',base.size,240),Image.new('L',base.size,242),Image.new('L',base.size,244),mi)))
glow=Image.new('RGBA',base.size,(0,0,0,0));gd=ImageDraw.Draw(glow)
for cx,cy in CONES:gd.ellipse(((cx-24)*S,(cy-24)*S,(cx+24)*S,(cy+24)*S),fill=(255,90,30,90))
base=Image.alpha_composite(base,glow.filter(ImageFilter.GaussianBlur(14*S)))
D=ImageDraw.Draw(base);INK=(58,44,34,255)

# ---------------------------------------------------------------- rivers: priority-flood drainage on a coarse grid
G=5;gw,gh=W//G,H//G
Ec=np.asarray(Image.fromarray(E).resize((gw,gh),Image.BILINEAR))
Lc=np.asarray(Image.fromarray((land*255).astype(np.uint8)).resize((gw,gh),Image.NEAREST))>128
Rain=np.zeros((gh,gw),np.float32)
for i,h in enumerate(HOURS):Rain+=np.asarray(Image.fromarray(WGT[i].astype(np.float32)).resize((gw,gh),Image.BILINEAR))*h[5]
done=np.zeros((gh,gw),bool);down=-np.ones((gh,gw,2),int);order=[];hp=[]
for y in range(gh):
    for x in range(gw):
        if not Lc[y,x]:done[y,x]=True;heapq.heappush(hp,(0.0,y,x))
NB=[(-1,0),(1,0),(0,-1),(0,1),(-1,-1),(1,1),(-1,1),(1,-1)]
while hp:
    e,y,x=heapq.heappop(hp)
    for dy,dx in NB:
        ny,nx=y+dy,x+dx
        if 0<=ny<gh and 0<=nx<gw and not done[ny,nx]:
            done[ny,nx]=True;down[ny,nx]=(y,x);order.append((ny,nx));heapq.heappush(hp,(max(float(Ec[ny,nx]),e+1e-4),ny,nx))
acc=Rain.copy()
for y,x in reversed(order):
    dy,dx=down[y,x];acc[dy,dx]+=acc[y,x]
jit=np.random.default_rng(5).uniform(-1.6,1.6,(gh,gw,2))
def cpt(y,x):return ((x+.5+jit[y,x,1])*G,(y+.5+jit[y,x,0])*G)
rmask=Image.new('L',(W,H),0);RD=ImageDraw.Draw(rmask)
RT=110
isriv=(acc>RT)&Lc;up=np.zeros((gh,gw),int)
for y,x in order:
    if isriv[y,x]:dy,dx=down[y,x];up[dy,dx]+=1
seen=np.zeros((gh,gw),bool);paths=[]
for y,x in order:
    if not isriv[y,x] or up[y,x]:continue
    pts=[];c=(y,x)
    while True:
        pts.append(c)
        if seen[c] or not Lc[c]:break
        seen[c]=True;c=tuple(down[c])
        if c[0]<0:break
    paths.append(pts)
def chaikin(p,n=3):
    for _ in range(n):
        q=[p[0]]
        for a,b in zip(p,p[1:]):q+=[(a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25,a[2]*.75+b[2]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75,a[2]*.25+b[2]*.75)]
        q.append(p[-1]);p=q
    return p
RIV=[]
for pts in paths:
    pp=[(*cpt(y,x),min(5.5,.9+math.log(acc[y,x]/RT+1)*1.3)) for y,x in pts]
    if len(pp)>1:RIV.append(chaikin(pp))
for col_,extra in(((60,48,38,255),1.4),((78,118,146,255),0)):
    for p in RIV:
        for a,b in zip(p,p[1:]):
            w=(a[2]+extra)*S;D.line((a[0]*S,a[1]*S,b[0]*S,b[1]*S),fill=col_,width=max(1,int(w)))
            D.ellipse((b[0]*S-w/2,b[1]*S-w/2,b[0]*S+w/2,b[1]*S+w/2),fill=col_)
for p in RIV:RD.line([(a[0],a[1]) for a in p],fill=255,width=10)
def wander(p0,p1,rough,depth=5):
    pts=[p0,p1]
    for dd in range(depth):
        out=[pts[0]]
        for a,b in zip(pts,pts[1:]):
            mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2;l=math.hypot(b[0]-a[0],b[1]-a[1]);nx,ny=-(b[1]-a[1])/(l+1e-6),(b[0]-a[0])/(l+1e-6)
            o=random.uniform(-1,1)*l*rough;out+=[(mx+nx*o,my+ny*o),b]
        pts=out;rough*=.8
    return pts
for cx,cy in CONES[:4]:                                          # lava runs from the Ashfall cones
    for k in range(2):
        a=random.uniform(0,6.28);p=wander((cx,cy),(cx+math.cos(a)*60,cy+math.sin(a)*60),.3)
        D.line([(x*S,y*S) for x,y in p],fill=INK,width=int(3.6*S));D.line([(x*S,y*S) for x,y in p],fill=(240,110,40,255),width=int(2.2*S))

# ---------------------------------------------------------------- places
SITES=[(0,'The Escapement',.635,.175,'city'),(0,'The Hundred Locks',.69,.13,'town'),(0,'The Mainspring',.60,.29,'mill'),
 (1,'Gullhaven',.865,.255,'port'),(1,'Saltstair',.80,.37,'town'),(1,'The Drowned Bell',.925,.32,'ruin'),
 (2,'The Still Court',.735,.465,'castle'),(2,'Winepress Gate',.78,.525,'tower'),
 (3,'Kiteholm',.86,.61,'town'),(3,'The Thousand Stones',.92,.625,'stones'),(3,'Wind Gap',.80,.575,'pass'),
 (4,'Gill Cathedral',.70,.735,'temple'),(4,'Sporemoot',.755,.80,'town'),(4,'The Rot Below',.645,.685,'ruin'),
 (5,'Tumbledown',.50,.74,'town'),(5,'Mudgrin Keep',.545,.835,'castle'),(5,'The Sunken Dial',.475,.665,'ruin'),
 (6,'Rattlegulch',.365,.735,'town'),(6,"Red Mother's Mesa",.39,.64,'mesa'),
 (7,'Shimmerfall',.225,.79,'oasis'),(7,'The Sunscar',.285,.72,'crater'),(7,'Glass Cathedral',.17,.735,'temple'),
 (8,'Hollowhearth',.305,.45,'hold'),(8,'The Anvil Deeps',.285,.545,'hold'),(8,'The Western Stair',.335,.34,'tower'),
 (9,'Glimmerhold',.12,.53,'wisp'),(9,'Ferrymoor',.155,.42,'port'),(9,'The Sunk Abbey',.175,.60,'ruin'),
 (10,'Frostbell',.235,.215,'temple'),(10,'Rimehollow',.175,.31,'town'),(10,'The Wolfgate',.31,.20,'tower'),
 (11,'Heartfall Crater',.465,.19,'crater'),(11,'Emberstead',.425,.275,'town')]
AREAS=[('Petalfall Grove',.455,.79),('Bleaching Flats',.77,.28),('Lantern Terraces',.70,.41),('the Hundred Lanterns',.085,.48),('Hushpine Forest',.29,.31),('The Bellows',.495,.115)]
SP=[(P(x,y),nm,ic) for i,nm,x,y,ic in SITES]
def near_site(x,y,rr=30):return any(math.hypot(x-p[0][0],y-p[0][1])<rr for p in SP)

# ---------------------------------------------------------------- the Petal Road: A* from town to town around the Stillwater
cost=1+40*np.clip(Ec-.42,0,1)**1.2*10+np.where(Lc,0,999)
cost+=np.where(np.asarray(Image.fromarray((np.asarray(rmask)>0).astype(np.uint8)*255).resize((gw,gh),Image.NEAREST))>0,3,0)
def astar(a,b):
    a=(int(a[1]/G),int(a[0]/G));b=(int(b[1]/G),int(b[0]/G));gs={a:0};came={};hq=[(0,a)]
    while hq:
        _,c=heapq.heappop(hq)
        if c==b:break
        for dy,dx in NB:
            n=(c[0]+dy,c[1]+dx)
            if not(0<=n[0]<gh and 0<=n[1]<gw):continue
            g=gs[c]+cost[n]*(1.414 if dy and dx else 1)
            if g<gs.get(n,1e18):gs[n]=g;came[n]=c;heapq.heappush(hq,(g+math.hypot(n[0]-b[0],n[1]-b[1])*1.0,n))
    path=[b]
    while path[-1]!=a and path[-1] in came:path.append(came[path[-1]])
    return [((x+.5)*G,(y+.5)*G) for y,x in reversed(path)]
STOPS=['Tumbledown','Rattlegulch','Shimmerfall','The Anvil Deeps','Glimmerhold','Rimehollow','Emberstead','The Escapement','Saltstair','The Still Court','Kiteholm','Gill Cathedral','Tumbledown']
road=[]
for a,b in zip(STOPS,STOPS[1:]):
    pa=next(p for p,n,i in SP if n==a);pb=next(p for p,n,i in SP if n==b);road+=astar(pa,pb)
sm=[(sum(p[0] for p in road[max(0,i-3):i+4])/len(road[max(0,i-3):i+4]),sum(p[1] for p in road[max(0,i-3):i+4])/len(road[max(0,i-3):i+4])) for i in range(len(road))]
for i,(a,b) in enumerate(zip(sm,sm[1:])):
    if (i//3)%2==0:D.line((a[0]*S,a[1]*S,b[0]*S,b[1]*S),fill=(150,60,58,255),width=int(2.2*S))
RD.line(sm,fill=255,width=10)

# ---------------------------------------------------------------- the Stillwater: crests stopped mid-fall, and cracks
lakepts=np.argwhere(lake[::6,::6])*6
for k in range(110):
    y,x=lakepts[random.randrange(len(lakepts))]
    if np.hypot(x-sx,y-sy)<40:continue
    w=random.uniform(8,14);D.arc(((x-w)*S,(y-w*.5)*S,(x+w)*S,(y+w*.5)*S),200,340,fill=(120,150,168,255),width=int(1.4*S))
    D.arc(((x-w*.6)*S,(y-w*.45)*S,(x+w*.4)*S,(y+w*.2)*S),220,320,fill=(250,252,255,255),width=int(1*S))
for k in range(10):
    a=random.uniform(0,6.283);p=wander((sx+math.cos(a)*24,sy+math.sin(a)*24),(sx+math.cos(a)*200,sy+math.sin(a)*150),.2)
    p=[q for q in p if 0<=int(q[1])<H and 0<=int(q[0])<W and lake[int(q[1]),int(q[0])]]
    if len(p)>1:D.line([(x*S,y*S) for x,y in p],fill=(90,118,138,255),width=int(1*S))

# ---------------------------------------------------------------- symbols
def shade(c,f):return tuple(int(max(0,min(255,v*f))) for v in c[:3])+(255,)
def mountain(x,y,s,c,snow=False,volc=False):
    X0,Y0,s=x*S,y*S,s*S;h=s*1.05;pk=(X0+s*.06,Y0-h)
    D.polygon([pk,(X0-s*.62,Y0),(X0+s*.02,Y0)],fill=shade(c,1.1));D.polygon([pk,(X0+s*.02,Y0),(X0+s*.6,Y0)],fill=shade(c,.66))
    for k in range(1,4):D.line((pk[0]+s*.08*k,pk[1]+h*.22*k,pk[0]+s*.15*k,Y0),fill=shade(c,.45),width=max(1,int(S*.8)))
    if snow:D.polygon([pk,(pk[0]-s*.2,pk[1]+h*.3),(pk[0]-s*.05,pk[1]+h*.24),(pk[0]+s*.05,pk[1]+h*.33),(pk[0]+s*.18,pk[1]+h*.28)],fill=(244,244,240,255))
    if volc:D.polygon([(pk[0]-s*.14,pk[1]+h*.08),(pk[0]+s*.14,pk[1]+h*.08),(pk[0]+s*.06,pk[1]+h*.18),(pk[0]-s*.08,pk[1]+h*.18)],fill=(240,96,34,255))
    D.line((X0-s*.62,Y0,pk[0],pk[1],X0+s*.6,Y0),fill=INK,width=int(1.3*S),joint='curve')
def hill(x,y,s,c):
    X0,Y0,s=x*S,y*S,s*S;D.chord((X0-s,Y0-s*.7,X0+s,Y0+s*.7),180,360,fill=shade(c,1.06));D.arc((X0-s,Y0-s*.7,X0+s,Y0+s*.7),180,360,fill=INK,width=int(1.1*S))
    D.arc((X0-s*.6,Y0-s*.4,X0+s*.9,Y0+s*.5),230,330,fill=shade(c,.65),width=int(1*S))
def pine(x,y,s,c=(46,74,60)):
    X0,Y0,s=x*S,y*S,s*S;D.line((X0,Y0,X0,Y0-s*.3),fill=INK,width=int(1.2*S))
    for k,f in enumerate((1,.78,.56)):
        yy=Y0-s*.25-k*s*.34;D.polygon([(X0,yy-s*.55*f),(X0-s*.36*f,yy),(X0+s*.36*f,yy)],fill=c+(255,),outline=INK)
def blob_tree(x,y,s,c):
    X0,Y0,s=x*S,y*S,s*S;D.line((X0,Y0,X0,Y0-s*.35),fill=INK,width=int(1.3*S))
    D.ellipse((X0-s*.42,Y0-s*1.05,X0+s*.42,Y0-s*.3),fill=c+(255,),outline=INK,width=int(1*S));D.ellipse((X0-s*.05,Y0-s*.78,X0+s*.3,Y0-s*.42),fill=shade(c,.78))
def mushroom(x,y,s,c):
    X0,Y0,s=x*S,y*S,s*S;D.rectangle((X0-s*.09,Y0-s*.55,X0+s*.09,Y0),fill=(232,222,196,255),outline=INK)
    D.chord((X0-s*.5,Y0-s*.95,X0+s*.5,Y0-s*.25),180,360,fill=c+(255,),outline=INK,width=int(1*S))
    for k in(-1,1):D.ellipse((X0+k*s*.2-s*.05,Y0-s*.78,X0+k*s*.2+s*.05,Y0-s*.68),fill=(250,240,230,255))
def reeds(x,y,s):
    X0,Y0,s=x*S,y*S,s*S
    for k in(-1,0,1):D.line((X0+k*s*.12,Y0,X0+k*s*.32,Y0-s*.7),fill=(60,74,52,255),width=int(1.1*S))
    if random.random()<.25:D.ellipse((X0-s*.1+s*.4,Y0-s*.95,X0+s*.1+s*.4,Y0-s*.75),fill=(255,226,120,255))
def dune(x,y,s,c):
    X0,Y0,s=x*S,y*S,s*S;D.arc((X0-s,Y0-s*.5,X0+s,Y0+s*.5),200,340,fill=shade(c,.62),width=int(1.4*S));D.arc((X0-s*.9,Y0-s*.35,X0+s*.7,Y0+s*.5),210,300,fill=shade(c,1.1),width=int(1*S))
def mesa(x,y,s,c):
    X0,Y0,s=x*S,y*S,s*S;D.polygon([(X0-s*.6,Y0),(X0-s*.38,Y0-s*.55),(X0+s*.38,Y0-s*.55),(X0+s*.6,Y0)],fill=shade(c,1.05),outline=INK)
    for k in(.2,.36):D.line((X0-s*.48,Y0-s*k,X0+s*.48,Y0-s*k),fill=shade(c,.7),width=int(1*S))
    D.polygon([(X0+s*.38,Y0-s*.55),(X0+s*.6,Y0),(X0+s*.3,Y0)],fill=shade(c,.6))
def stone(x,y,s):
    X0,Y0,s=x*S,y*S,s*S;D.rounded_rectangle((X0-s*.14,Y0-s*.6,X0+s*.14,Y0),radius=int(s*.1),fill=(170,166,160,255),outline=INK)
def vines(x,y,s):
    X0,Y0,s=x*S,y*S,s*S
    for k in range(3):
        for m in range(4):D.ellipse((X0-s*.5+m*s*.3,Y0-k*s*.25-1.5*S,X0-s*.5+m*s*.3+2.4*S,Y0-k*s*.25+1*S),fill=(80,96,44,255))
def ashpuff(x,y,s):
    X0,Y0,s=x*S,y*S,s*S
    for k in range(3):D.ellipse((X0-s*.3+k*s*.2,Y0-s*(.9+.25*k),X0+s*.1+k*s*.25,Y0-s*(.55+.25*k)),fill=(120,112,110,150))
def bones(x,y,s):
    X0,Y0,s=x*S,y*S,s*S
    for k in range(4):D.arc((X0-s*.6+k*s*.3,Y0-s*.8,X0-s*.2+k*s*.3,Y0),200,340,fill=(240,232,210,255),width=int(2*S))
    D.line((X0-s*.6,Y0-s*.05,X0+s*.6,Y0-s*.05),fill=(240,232,210,255),width=int(2*S))
def jungle(x,y,s):
    X0,Y0,s=x*S,y*S,s*S
    for k,(ox,oy) in enumerate(((-.3,0),(.3,-.05),(0,-.35))):D.ellipse((X0+ox*s-s*.4,Y0+oy*s-s*.7,X0+ox*s+s*.4,Y0+oy*s),fill=(36+k*8,86+k*6,44,255),outline=INK)
def ice(x,y,s):
    X0,Y0,s=x*S,y*S,s*S;D.line((X0-s*.5,Y0,X0,Y0-s*.3,X0+s*.4,Y0-s*.05),fill=(150,176,196,255),width=int(1.2*S))
marks=[];g=11
for y in range(8,H-8,g):
    for x in range(8,W-8,g):
        x2=x+random.uniform(-4,4);y2=y+random.uniform(-4,4);xi,yi=int(x2),int(y2)
        if not land[yi,xi] or near_site(x2,y2) or rmask.getpixel((xi,yi)) or (island[yi,xi]):continue
        e=E[yi,xi];c=at(x2,y2)
        ck=next((k for k,m in enumerate(cornmask) if m[yi,xi]),None)
        if ck is not None:
            if ck==1 and random.random()<.55:marks.append((y2,jungle,(x2,y2,13)))
            elif ck==2 and random.random()<.08:marks.append((y2,bones,(x2,y2,16)))
            elif ck==3 and random.random()<.18:marks.append((y2,ice,(x2,y2,12)))
            continue
        if isles[yi,xi]:
            if random.random()<.2:marks.append((y2,blob_tree,(x2,y2,10,(110,140,90))))
            continue
        hi=int(REG[yi,xi])
        if e>.52 and (x//g+y//g)%2==0:
            s=12+22*min(1,(e-.52)/.38);marks.append((y2,mountain,(x2,y2,s,c,e>.84 and (hi==10 or y2<H*.3),any(math.hypot(x2-cx,y2-cy)<30 for cx,cy in CONES))));continue
        if e>.42 and random.random()<.22:marks.append((y2,hill,(x2,y2,10,c)));continue
        kind=HOURS[hi][4];r=random.random();f=n3[yi,xi]
        if kind=='petal' and f>.0 and r<.3:marks.append((y2,blob_tree,(x2,y2,13,random.choice([(236,176,196),(246,214,222),(222,150,176)]))))
        elif kind=='cap' and f>-.4 and r<.62:marks.append((y2,mushroom,(x2,y2,14,random.choice([(196,72,80),(220,120,140),(180,96,150)]))))
        elif kind=='pine' and f>-.25 and r<.6:marks.append((y2,pine,(x2,y2,15)))
        elif kind=='marsh' and r<.5:marks.append((y2,reeds,(x2,y2,12)))
        elif kind=='dune' and r<.2:marks.append((y2,dune,(x2,y2,12,c)))
        elif kind=='canyon' and r<.07:marks.append((y2,mesa,(x2,y2,16,c)))
        elif kind=='moor' and r<.05:marks.append((y2,stone,(x2,y2,14)))
        elif kind=='vine' and f>.0 and r<.2:marks.append((y2,vines,(x2,y2,14)))
        elif kind=='delta' and f>.15 and r<.25:marks.append((y2,blob_tree,(x2,y2,11,(96,130,84))))
        elif kind=='ash' and r<.06:marks.append((y2,hill,(x2,y2,8,(70,62,60))))
        elif kind=='salt' and f>.25 and r<.06:marks.append((y2,blob_tree,(x2,y2,9,(140,150,100))))
        elif kind=='peak' and f>.1 and r<.25:marks.append((y2,pine,(x2,y2,13,(60,84,64))))
        elif kind=='peak' and r<.08:marks.append((y2,hill,(x2,y2,8,c)))
for _,fn,args in sorted(marks,key=lambda m:m[0]):fn(*args)

# ---------------------------------------------------------------- the Gnomon and the broken Sun-Clock
gx,gy=sx*S,sy*S
D.polygon([(gx-9*S,gy+12*S),(gx-2*S,gy-76*S),(gx+2*S,gy-76*S),(gx+9*S,gy+12*S)],fill=(242,238,228,255),outline=INK)
D.polygon([(gx+1*S,gy-76*S),(gx+9*S,gy+12*S),(gx+1*S,gy+12*S)],fill=(200,192,180,255))
for a0,a1 in((200,250),(262,330),(342,380),(400,470),(482,520)):D.arc((gx-46*S,gy-110*S,gx+46*S,gy-40*S),a0,a1,fill=(196,152,72,255),width=int(3*S))

# ---------------------------------------------------------------- town icons
def icon(x,y,k):
    X0,Y0=x*S,y*S;u=S
    def house(hx,hy,s=1):
        D.rectangle((hx-4*u*s,hy-6*u*s,hx+4*u*s,hy),fill=(232,220,196,255),outline=INK);D.polygon([(hx-5.5*u*s,hy-6*u*s),(hx,hy-11*u*s),(hx+5.5*u*s,hy-6*u*s)],fill=(168,64,52,255),outline=INK)
    if k in('town','port','oasis'):
        house(X0-7*u,Y0+2*u);house(X0+6*u,Y0+3*u);house(X0,Y0-3*u,1.2)
        if k=='port':D.line((X0+14*u,Y0-2*u,X0+14*u,Y0+8*u),fill=INK,width=int(1.2*u));D.polygon([(X0+14*u,Y0-2*u),(X0+21*u,Y0+4*u),(X0+14*u,Y0+4*u)],fill=(240,236,224,255),outline=INK)
        if k=='oasis':D.ellipse((X0-14*u,Y0+3*u,X0+14*u,Y0+11*u),fill=(90,150,160,255),outline=INK)
    elif k=='city':
        D.ellipse((X0-20*u,Y0-12*u,X0+20*u,Y0+12*u),fill=(214,202,176,255),outline=INK,width=int(2*u))
        for ox in(-9,0,9):house(X0+ox*u,Y0+4*u-abs(ox)*.3*u)
        for ox in(-20,20):D.rectangle((X0+ox*u-3*u,Y0-10*u,X0+ox*u+3*u,Y0+2*u),fill=(200,190,170,255),outline=INK)
    elif k=='castle':
        D.rectangle((X0-12*u,Y0-10*u,X0+12*u,Y0+4*u),fill=(222,214,198,255),outline=INK)
        for ox in(-12,12):D.rectangle((X0+ox*u-4*u,Y0-18*u,X0+ox*u+4*u,Y0+4*u),fill=(210,202,186,255),outline=INK);D.polygon([(X0+ox*u-5*u,Y0-18*u),(X0+ox*u,Y0-25*u),(X0+ox*u+5*u,Y0-18*u)],fill=(70,80,130,255),outline=INK)
        D.line((X0,Y0-10*u,X0,Y0-22*u),fill=INK,width=int(u));D.polygon([(X0,Y0-22*u),(X0+8*u,Y0-19*u),(X0,Y0-16*u)],fill=(190,40,40,255))
    elif k=='pass':D.arc((X0-10*u,Y0-8*u,X0+10*u,Y0+8*u),180,360,fill=INK,width=int(2*u))
    elif k=='tower':
        D.rectangle((X0-4*u,Y0-18*u,X0+4*u,Y0+2*u),fill=(214,206,190,255),outline=INK);D.polygon([(X0-6*u,Y0-18*u),(X0,Y0-26*u),(X0+6*u,Y0-18*u)],fill=(120,60,50,255),outline=INK)
    elif k=='ruin':
        for ox,h in((-7,12),(0,7),(7,15)):D.rectangle((X0+ox*u-2*u,Y0-h*u,X0+ox*u+2*u,Y0),fill=(206,198,184,255),outline=INK)
        D.line((X0-11*u,Y0+1*u,X0+11*u,Y0+1*u),fill=INK,width=int(1.2*u))
    elif k=='temple':
        D.rectangle((X0-9*u,Y0-8*u,X0+9*u,Y0+2*u),fill=(236,228,212,255),outline=INK);D.chord((X0-7*u,Y0-17*u,X0+7*u,Y0-1*u),180,360,fill=(196,160,90,255),outline=INK)
    elif k=='hold':
        D.polygon([(X0-14*u,Y0+2*u),(X0,Y0-16*u),(X0+14*u,Y0+2*u)],fill=(130,124,118,255),outline=INK);D.chord((X0-5*u,Y0-8*u,X0+5*u,Y0+6*u),180,360,fill=(40,30,24,255))
        D.rectangle((X0-5*u,Y0-1*u,X0+5*u,Y0+2*u),fill=(40,30,24,255))
    elif k=='crater':
        D.ellipse((X0-18*u,Y0-10*u,X0+18*u,Y0+10*u),fill=(48,36,34,255),outline=INK,width=int(2*u));D.ellipse((X0-9*u,Y0-4*u,X0+9*u,Y0+5*u),fill=(255,140,50,255) if y<H*.4 else (255,250,220,255))
    elif k=='mill':
        D.rectangle((X0-4*u,Y0-12*u,X0+4*u,Y0+2*u),fill=(222,212,190,255),outline=INK)
        for a in range(4):aa=a*math.pi/2+.4;D.line((X0,Y0-12*u,X0+math.cos(aa)*13*u,Y0-12*u+math.sin(aa)*13*u),fill=INK,width=int(2*u))
    elif k=='stones':
        for ox in(-9,-3,3,9):stone(x+ox,y+2,12)
    elif k=='mesa':mesa(x,y+4,26,(196,120,74))
    elif k=='wisp':
        for ox,oy in((-6,0),(5,-5),(2,6),(-2,-9)):D.ellipse((X0+ox*u-3*u,Y0+oy*u-3*u,X0+ox*u+3*u,Y0+oy*u+3*u),fill=(255,232,140,255),outline=(120,90,30,255))
for (x,y),nm,ic in SP:icon(x,y,ic)

# ---------------------------------------------------------------- lettering
PAPER=(244,232,204,255)
def text(x,y,s,f,fill=INK,stroke=PAPER,sw=4,anchor='mm'):
    D.text((x*S,y*S),s,font=f,fill=fill,anchor=anchor,stroke_width=int(sw),stroke_fill=stroke)
def spaced(x,y,s,f,fill,track,sw=5,rot=0):
    """Capitals spread out along a gentle line (rot in degrees), the way atlases letter a region."""
    wd=[f.getlength(ch)+track*S for ch in s];tot=sum(wd);acc=0;ra=math.radians(rot)
    for i,ch in enumerate(s):
        m=(acc+wd[i]/2-tot/2)/S;acc+=wd[i]
        px,py=x+math.cos(ra)*m,y+math.sin(ra)*m
        im=Image.new('RGBA',(int(f.size*2.2),)*2,(0,0,0,0));ImageDraw.Draw(im).text((im.width/2,im.height/2),ch,font=f,fill=fill,anchor='mm',stroke_width=int(f.size*.12),stroke_fill=PAPER)
        if rot:im=im.rotate(-rot,resample=Image.BICUBIC)
        base.alpha_composite(im,(int(px*S-im.width/2),int(py*S-im.height/2)))
LABEL={0:(.61,.23,-8),1:(.80,.32,8),2:(.74,.57,-70),3:(.87,.66,8),4:(.70,.80,-6),5:(.49,.785,0),6:(.33,.655,-30),7:(.235,.66,0),8:(.245,.395,-78),9:(.10,.585,-70),10:(.265,.262,0),11:(.43,.24,6)}
for i,h in enumerate(HOURS):
    lx,ly,rot=LABEL[i];x,y=P(lx,ly);nm=h[0].replace('THE ','')
    spaced(x,y,nm,CINZ(int(22*S)),(70,40,28,255),6 if len(nm)<10 else 4,rot=rot)
    ra=math.radians(rot+90);spaced(x+math.cos(ra)*-24,y+math.sin(ra)*-24,NUM[i],CINZ(int(15*S)),(150,40,34,255),2,rot=rot)
for (x,y),nm,ic in SP:text(x,y+20,nm,FELLI(int(16*S)),sw=4)
for nm,x,y in AREAS:x,y=P(x,y);text(x,y,nm,FELLI(int(15*S)),fill=(84,60,44,255),sw=4)
RLAB={'THE ANVIL RANGE':(.348,.48,-84),'THE CINDER CROWN':(.40,.116,4),'THE HUSHPINE HILLS':(.135,.235,-58),'THE SUNDER RIDGE':(.418,.72,88),
      'AMBRY HEIGHTS':(.79,.43,62),'THE BRINDLE FELLS':(.885,.54,12),'THE GLASS TEETH':(.15,.70,40)}
for nm,(x,y,rot) in RLAB.items():spaced(*P(x,y),nm,FELLI(int(14*S)),(60,44,34,255),3,rot=rot)
text(sx,sy+32,'THE GNOMON',CINZ(int(16*S)),sw=5);text(*P(.62,.435),'the Stillwater',FELLI(int(20*S)),fill=(60,86,104,255),sw=4)
x,y=P(.43,.61);text(x,y,'the Shadowline',FELLI(int(14*S)),fill=(48,36,60,255),sw=3)
x,y=P(.53,.70);text(x,y,'the Petal Road',FELLI(int(14*S)),fill=(130,44,44,255),sw=4)
SUB={'THE EBB':'where time runs backwards','THE VERDANCE':'where time runs too fast','THE GODSBONES':'where time has ended','RIMEGLASS':'where time runs too slow'}
CPOS={'THE EBB':(.91,.08),'THE VERDANCE':(.92,.92),'THE GODSBONES':(.085,.92),'RIMEGLASS':(.085,.08)}
for nm,(cx,cy) in CORN:
    x,y=P(*CPOS[nm]);text(x,y,nm,CINZ(int(21*S)),sw=5);text(x,y+25,SUB[nm],FELLI(int(15*S)),sw=4)
for t,(x,y),sz,rot in(('THE RIM SEA',(.235,.065),24,0),('THE RIM SEA',(.875,.79),24,0),('The Gulf of Petals',(.615,.885),17,0),('Lantern Bay',(.06,.40),16,0),('the Firth of Locks',(.69,.06),16,0)):
    spaced(*P(x,y),t,FELLI(int(sz*S)),(40,62,82,255),3 if t.isupper() else 1,sw=2,rot=rot)

# ---------------------------------------------------------------- sea serpent, ship, compass, cartouche, scale, border
zx,zy=P(.70,.93);zx*=S;zy*=S
for k in range(4):D.arc((zx+k*40*S,zy-20*S,zx+k*40*S+36*S,zy+20*S),180,360,fill=INK,width=int(10*S));D.arc((zx+k*40*S,zy-20*S,zx+k*40*S+36*S,zy+20*S),180,360,fill=(64,100,86,255),width=int(7*S))
D.ellipse((zx-26*S,zy-30*S,zx+4*S,zy-4*S),fill=(64,100,86,255),outline=INK,width=int(2*S));D.ellipse((zx-19*S,zy-24*S,zx-12*S,zy-17*S),fill=(240,220,120,255))
bx,by=P(.06,.62);bx*=S;by*=S
D.chord((bx-26*S,by-10*S,bx+26*S,by+12*S),0,180,fill=(120,80,50,255),outline=INK);D.line((bx,by-40*S,bx,by),fill=INK,width=int(2*S))
D.polygon([(bx+2*S,by-38*S),(bx+22*S,by-8*S),(bx+2*S,by-6*S)],fill=(240,234,220,255),outline=INK);D.polygon([(bx-2*S,by-30*S),(bx-18*S,by-8*S),(bx-2*S,by-8*S)],fill=(232,226,210,255),outline=INK)
cx,cy=P(.955,.47);cx*=S;cy*=S
for k in range(16):
    a=k*math.pi/8-math.pi/2;l=(70 if k%4==0 else 46 if k%2==0 else 30)*S;w=(9 if k%4==0 else 6)*S
    p=(cx+math.cos(a)*l,cy+math.sin(a)*l);q1=(cx+math.cos(a+math.pi/2)*w,cy+math.sin(a+math.pi/2)*w);q2=(cx+math.cos(a-math.pi/2)*w,cy+math.sin(a-math.pi/2)*w)
    D.polygon([p,q1,(cx,cy)],fill=(236,226,200,255),outline=INK);D.polygon([p,q2,(cx,cy)],fill=(150,40,34,255) if k%4==0 else (120,100,80,255),outline=INK)
D.ellipse((cx-26*S,cy-26*S,cx+26*S,cy+26*S),outline=INK,width=int(1.5*S));text(cx/S,cy/S-88,'N',CINZ(int(24*S)),fill=(150,40,34,255),sw=4)
tx0,tx1,ty=P(.33,0)[0]*S,P(.67,0)[0]*S,62*S
D.rounded_rectangle((tx0,ty-44*S,tx1,ty+44*S),radius=int(12*S),fill=(240,228,198,255),outline=INK,width=int(2*S))
D.rounded_rectangle((tx0+7*S,ty-37*S,tx1-7*S,ty+37*S),radius=int(9*S),outline=(150,110,60,255),width=int(1*S))
for xx in(tx0,tx1):D.ellipse((xx-15*S,ty-44*S,xx+15*S,ty+44*S),fill=(226,210,176,255),outline=INK,width=int(2*S))
text(W/2,52,'THE HOURLANDS',CINZ(int(40*S)),fill=(70,40,28,255),sw=0)
text(W/2,88,'a true map of the Twelve Hours, drawn in the Hundredth Count',FELLI(int(17*S)),fill=(84,60,44,255),sw=0)
L=180;x0,y0=W/2-L/2,H-46
for k in range(4):D.rectangle(((x0+k*L/4)*S,(y0-5)*S,(x0+(k+1)*L/4)*S,(y0+5)*S),fill=(70,40,28,255) if k%2==0 else (244,232,204,255),outline=INK)
text(W/2,y0-20,"Ten days' walk, in the old days",FELLI(int(15*S)),sw=3)
D.rectangle((10*S,10*S,(W-10)*S,(H-10)*S),outline=INK,width=int(4*S));D.rectangle((22*S,22*S,(W-22)*S,(H-22)*S),outline=INK,width=int(1.5*S))
for k in range(0,int(W-44),40):
    for yy,yy2 in((22,10),(H-22,H-10)):D.line(((22+k)*S,yy*S,(22+k)*S,yy2*S),fill=INK,width=int(1.2*S))
for k in range(0,int(H-44),40):
    for xx,xx2 in((22,10),(W-22,W-10)):D.line((xx*S,(22+k)*S,xx2*S,(22+k)*S),fill=INK,width=int(1.2*S))

# ---------------------------------------------------------------- paper
out=base.convert('RGB').resize((W,H),Image.LANCZOS);a=np.asarray(out,np.float32)
a=a*.86+np.array((236,224,194),np.float32)*.14;a+=(fbm(40,3,9)*10+fbm(160,1,10)*5)[...,None]
R2=np.hypot((X-W/2)/(W*.62),(Y-H/2)/(H*.62));a*=np.clip(1-(R2**4)*.4,0,1)[...,None]
Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(os.path.join(ROOT,'world_map.png'));print('ok')
