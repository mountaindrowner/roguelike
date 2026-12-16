#!/usr/bin/env python3
"""Draw the atlas map of the Hourlands (WORLD.md) into world_map.png.

The land is built as a heightmap first (noise coastlines, the twelve Spokes as real ridges with passes where
the Petal Road crosses, each Hour's own terrain), painted with relief shading, then inked over by hand-drawn
symbols: mountains, forests, dunes, towns. Lettering uses IM Fell English and Cinzel (SIL Open Font License,
in tools/fonts). Run: python3 tools/world_map.py
"""
import math,os,random
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops

ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));FD=os.path.join(ROOT,'tools','fonts')
W=1800;C=W/2;RC=600;RS=150;PR=400;S=2          # map size, coast radius, Stillwater radius, Petal Road radius, supersample
SWEEP=.35                                       # the Spokes curve clockwise by this many hours from centre to coast
rng=np.random.default_rng(7);random.seed(7)
def font(n,s):return ImageFont.truetype(os.path.join(FD,n),s)
FELL=lambda s:font('IMFeENrm28P.ttf',s);FELLI=lambda s:font('IMFeENit28P.ttf',s);FELLSC=lambda s:font('IMFeENsc28P.ttf',s)
def CINZ(s,w=700):
    f=font('Cinzel.ttf',s)
    try:f.set_variation_by_axes([w])
    except Exception:pass
    return f

# ---------------------------------------------------------------- noise
def fbm(base,octs,seed,pers=.5,size=W):
    r=np.random.default_rng(seed);out=np.zeros((size,size),np.float32);amp=1;tot=0
    for o in range(octs):
        n=base*2**o;g=r.uniform(-1,1,(n+3,n+3)).astype(np.float32)
        im=Image.fromarray(g,'F').resize((size+int(size*3/n),)*2,Image.BICUBIC)
        out+=np.asarray(im)[:size,:size]*amp;tot+=amp;amp*=pers
    return out/tot
Y,X=np.mgrid[0:W,0:W].astype(np.float32);DX,DY=X-C,Y-C;R=np.hypot(DX,DY);A=np.arctan2(DY,DX)
n1=fbm(3,5,1);n2=fbm(10,4,2);n3=fbm(6,5,3);n4=fbm(4,6,4);n5=fbm(16,3,5);ridged=1-np.abs(fbm(5,6,6))*2.2
Rw=R+30*n3                                                     # warped radius, for wobbly ridges
HF=(np.degrees(A+.10*n4)+90)%360/30                             # hours clockwise from north, warped
HFC=HF-SWEEP*np.clip((Rw-RS)/(RC-RS),0,1.2)                    # ...and swept, so the Spokes and borders curve
def hdist(hf,c):return ((hf-c+6)%12)-6

# ---------------------------------------------------------------- land, water
landval=RC+85*n1+30*n2-R                                       # >0 on the dial
CORN=[(1,-1),(1,1),(-1,1),(-1,-1)]                             # NE Ebb, SE Verdance, SW Godsbones, NW Rimeglass
cornval=np.full_like(R,-999)
for k,(sx,sy) in enumerate(CORN):
    d=np.hypot(X-(C+sx*C*1.02),Y-(C+sy*C*1.02));v=330+70*n1*(1+k%2)+35*n2-d
    if k==0:v=np.where(v>0,np.where(n5+0.35*n2>.05,v,-1),v)    # the Ebb: broken into islands in the mist
    cornval=np.maximum(cornval,v)
isles=(n5*.6+n2*.6>.52)&(R>RC+90)&(cornval<-40)                 # scattered islands in the Rim Sea
lake=RS+28*n2+14*n5-R                                          # >0 in the Stillwater
land=((landval>0)|(cornval>0)|isles)&(lake<=0)
inland=np.clip(landval/120,0,1)

# ---------------------------------------------------------------- the twelve Hours
#   name, lowland, upland, kind
HOURS=[('BRASSWATER',(122,152,108),(128,126,98),'delta'),('SALTREACH',(206,198,168),(170,160,128),'salt'),
       ('AMBRY',(152,160,88),(140,128,88),'vine'),('BRINDLE MOORS',(146,128,124),(118,108,100),'moor'),
       ('CAPWOOD',(98,138,86),(88,108,78),'cap'),('PETAL VALE',(144,168,98),(122,130,88),'petal'),
       ('OCHRE REACHES',(198,130,80),(160,98,64),'canyon'),('GLASSWASTE',(224,194,132),(200,160,110),'dune'),
       ('DEEPHOLDS',(132,130,110),(112,108,104),'peak'),('LANTERNMARSH',(84,108,82),(92,100,80),'marsh'),
       ('MISTLANDS',(118,138,118),(150,160,166),'pine'),('ASHFALL',(92,82,78),(58,50,50),'ash')]
NUM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII']
WGT=[np.clip(1.5-2*np.abs(hdist(HFC,i+1)),0,1) for i in range(12)]
def ang(i,fr,off=0):  # the screen angle (radians) of a point in Hour i at fraction fr from Stillwater to coast
    return math.radians(30*(i+1)+SWEEP*30*fr+off-90)
def pos(i,fr,off=0):
    a=ang(i,fr,off);r=RS+(RC-RS)*fr;return C+math.cos(a)*r,C+math.sin(a)*r

# ---------------------------------------------------------------- elevation
spokes=np.zeros_like(R)
for j in range(12):
    db=np.abs(hdist(HFC,j+.5))*math.pi/6*Rw
    wid=19+9*n3
    env=np.clip((Rw-RS-25)/40,0,1)*np.clip((landval-25)/70,0,1)
    gap=1-.92*np.exp(-((Rw-PR)/26)**2)                          # the pass where the Petal Road crosses
    if j%3==1:gap*=1-.8*np.exp(-((Rw-(RS+80+j*9))/22)**2)        # and a second pass on some Spokes
    spokes=np.maximum(spokes,np.exp(-(db/wid)**2)*(.55+.45*ridged)*env*gap)
reg=[-.10,-.12,.10+.08*n4,.08+.05*n2,.04,.02,.16-.10*np.clip(np.abs(np.sin(R*.06+n4*9)),0,1)**8,
     -.02+.025*np.sin(R*.35+n2*12),.28+.36*np.clip(ridged,0,1),-.14,.10+.20*np.clip(ridged,0,1),.12]
E=.16+.20*inland+.10*n4+.78*spokes
for i in range(12):E=E+WGT[i]*reg[i]
CONES=[pos(11,.55,-9),pos(11,.72,7),pos(11,.42,9),pos(11,.85,-3),pos(10,.9,9)]  # Ashfall volcanoes
for cx,cy in CONES:E+=.55*np.exp(-((X-cx)**2+(Y-cy)**2)/(2*30**2))
E=E*np.clip(landval/45,0,1)**.6*np.clip(-lake/30,0,1)**.5
E=np.where(cornval>0,.18+.15*n4+.12*np.clip(cornval/150,0,1),E);E=np.where(isles,.2+.1*n4,E)
E=np.clip(E,0,1)

# ---------------------------------------------------------------- colour
col=np.zeros((W,W,3),np.float32)
for i,(nm,lo,hi,k) in enumerate(HOURS):
    t=np.clip((E-.25)/.45,0,1)[...,None];c=np.array(lo)*(1-t)+np.array(hi)*t
    col+=WGT[i][...,None]*c
col*=(1+.06*n5)[...,None]
rock=np.clip((E-.62)/.18,0,1)[...,None];rc=np.array((128,116,104))*(1-WGT[11][...,None])+np.array((64,54,52))*WGT[11][...,None];col=col*(1-rock)+rc*rock
snowy=np.clip((E-.86)/.08,0,1)*np.clip(WGT[10],0,1);col=col*(1-snowy[...,None])+np.array((236,236,232))*snowy[...,None]
pools=(WGT[9]>.5)&(n5+.4*n2>.12)&(E<.45);col[pools]=(78,104,104)          # marsh pools
salt=(WGT[1]>.5)&(n2+.3*n5>.2);col[salt]=col[salt]*.4+np.array((240,236,220))*.6   # salt pans
# the four corners
CC=[(76,104,110),(46,92,52),(176,164,130),(206,222,230)]
for k,(sx,sy) in enumerate(CORN):
    d=np.hypot(X-(C+sx*C*1.02),Y-(C+sy*C*1.02));m=(d<520)&(cornval>0)
    col[m]=np.array(CC[k])*(1+.08*n5[m,None])
col[isles]=np.array((150,156,112))*(1+.06*n5[isles,None])
# relief shading, light from the north-west
gy,gx=np.gradient(E*260);nx,ny=-gx,-gy;nz=np.ones_like(E);L=np.array([-1,-1,1.6]);L/=np.linalg.norm(L)
sh=(nx*L[0]+ny*L[1]+nz*L[2])/np.sqrt(nx*nx+ny*ny+1);sh=np.clip(sh/(L[2]),0,1.6)
col*=(.55+.45*sh)[...,None]
# the sea: deep to shallow, with drawn shore-lines
lm=Image.fromarray((land*255).astype(np.uint8));near=np.asarray(lm.filter(ImageFilter.GaussianBlur(34)),np.float32)/255
sea=np.array((54,86,108))*(1-np.clip(near*2.2,0,1)[...,None])+np.array((108,146,150))*np.clip(near*2.2,0,1)[...,None]
sea*=(1+.04*n5)[...,None]
col=np.where(land[...,None],col,sea)
nb=np.asarray(lm.filter(ImageFilter.GaussianBlur(10)),np.float32)/255
for v in(.30,.16,.07):col[(~land)&(np.abs(nb-v)<.012)]*=.8                    # ripple lines along the coasts
# the Stillwater: glassy, pale, frozen
inl=lake>0;col[inl]=np.array((196,214,220))*(1+.05*n5[inl,None]+.06*np.sin((X[inl]+Y[inl])*.25)[...,None])
er=Image.fromarray((land*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3));coast=land&(np.asarray(er)<128)
col[coast]=(70,56,44)
lk=Image.fromarray((inl*255).astype(np.uint8));hem=(np.asarray(lk.filter(ImageFilter.MaxFilter(5)))>128)&~inl
col[hem]=(246,248,250)
base=Image.fromarray(np.clip(col,0,255).astype(np.uint8)).resize((W*S,W*S),Image.BICUBIC).convert('RGBA')
def at(x,y):return tuple(int(v) for v in np.clip(col[int(min(W-1,max(0,y))),int(min(W-1,max(0,x)))],0,255))

# ---------------------------------------------------------------- overlays: the Shadowline, mist, lava light
ov=Image.new('RGBA',base.size,(0,0,0,0));od=ImageDraw.Draw(ov)
a0=ang(6,.0);pts=[]
for t in np.linspace(0,1,40):
    a=a0+math.radians(SWEEP*30*t);r=RS+(RC+40-RS)*t;w=math.radians(1.5+3.8*t)
    pts.append(((C+math.cos(a-w)*r)*S,(C+math.sin(a-w)*r)*S))
for t in np.linspace(1,0,40):
    a=a0+math.radians(SWEEP*30*t);r=RS+(RC+40-RS)*t;w=math.radians(1.5+3.8*t)
    pts.append(((C+math.cos(a+w)*r)*S,(C+math.sin(a+w)*r)*S))
od.polygon(pts,fill=(18,14,40,165));ov=ov.filter(ImageFilter.GaussianBlur(6*S))
lmS=Image.fromarray((land*255).astype(np.uint8)).resize(base.size,Image.BILINEAR);ov.putalpha(ImageChops.multiply(ov.getchannel('A'),lmS));base=Image.alpha_composite(base,ov)
mist=np.clip((WGT[10]*(.55+.6*n3)-.25),0,1)*land
for k in [0]:
    d=np.hypot(X-(C+C*1.02),Y-(C-C*1.02));mist=np.maximum(mist,np.clip((520-d)/300,0,1)*np.clip(.5+n3,0,1)*.9)
mi=Image.fromarray((np.clip(mist,0,1)*150).astype(np.uint8)).resize(base.size,Image.BICUBIC).filter(ImageFilter.GaussianBlur(8))
base=Image.alpha_composite(base,Image.merge('RGBA',(Image.new('L',base.size,240),Image.new('L',base.size,242),Image.new('L',base.size,244),mi)))
glow=Image.new('RGBA',base.size,(0,0,0,0));gd=ImageDraw.Draw(glow)
for cx,cy in CONES:gd.ellipse(((cx-26)*S,(cy-26)*S,(cx+26)*S,(cy+26)*S),fill=(255,90,30,90))
base=Image.alpha_composite(base,glow.filter(ImageFilter.GaussianBlur(14*S)))
D=ImageDraw.Draw(base)
INK=(58,44,34,255)

# ---------------------------------------------------------------- rivers
def wander(p0,p1,rough,depth=7):
    pts=[p0,p1]
    for dd in range(depth):
        out=[pts[0]]
        for a,b in zip(pts,pts[1:]):
            mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2;l=math.hypot(b[0]-a[0],b[1]-a[1]);nx,ny=-(b[1]-a[1])/(l+1e-6),(b[0]-a[0])/(l+1e-6)
            o=random.uniform(-1,1)*l*rough;out+=[(mx+nx*o,my+ny*o),b]
        pts=out;rough*=.8
    return pts
rmask=Image.new('L',(W,W),0);RD=ImageDraw.Draw(rmask)
def river(pts,w0=1.2,w1=3.6,col=(78,118,146,255)):
    n=len(pts)
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        w=(w0+(w1-w0)*i/n)
        D.line((a[0]*S,a[1]*S,b[0]*S,b[1]*S),fill=(60,48,38,255),width=int((w+1.4)*S))
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        w=(w0+(w1-w0)*i/n);D.line((a[0]*S,a[1]*S,b[0]*S,b[1]*S),fill=col,width=max(1,int(w*S)))
        RD.line((a[0],a[1],b[0],b[1]),fill=255,width=int(w+8))
RIV=[]
for i in range(12):
    if i in(11,):continue                                        # no rivers run out of the Ashfall: lava does
    off=random.uniform(-6,6);RIV.append(wander(pos(i,.88,off),pos(i,-.02,off*.3),.22))
for i,fr0,off,fr1 in[(1,.45,4,1.02),(6,.5,-5,1.03),(9,.5,6,1.02),(3,.55,-6,1.02),(10,.6,-7,1.02)]:
    RIV.append(wander(pos(i,fr0,off),pos(i,fr1,off+3),.25))
for p in RIV:river(p)
for k in range(4):river(wander(pos(0,.55,2),pos(0,1.04,-8+k*5),.2),1.5,2.6)   # Brasswater's delta
lava=[]
for cx,cy in CONES[:4]:
    for k in range(2):
        a=random.uniform(0,6.28);p=wander((cx,cy),(cx+math.cos(a)*70,cy+math.sin(a)*70),.3,5);river(p,2.4,1.2,(240,110,40,255))

# ---------------------------------------------------------------- the Petal Road
road=[]
for t in np.linspace(0,2*math.pi,900):
    r=PR+10*math.sin(t*7+1)+6*math.sin(t*17);road.append((C+math.cos(t)*r,C+math.sin(t)*r))
for i,(a,b) in enumerate(zip(road,road[1:])):
    if (i//5)%2==0:D.line((a[0]*S,a[1]*S,b[0]*S,b[1]*S),fill=(150,60,58,255),width=int(2.2*S))
RD.line(road,fill=255,width=10)

# ---------------------------------------------------------------- places
#  Hour, name, fraction out from the Stillwater, angle offset (deg), icon
SITES=[(0,'The Escapement',.5,-2,'city'),(0,'The Hundred Locks',.9,8,'town'),(0,'The Mainspring',.26,7,'mill'),
 (1,'Gullhaven',.9,-5,'port'),(1,'Saltstair',.9,9,'town'),(1,'The Drowned Bell',1.16,1,'ruin'),
 (2,'The Still Court',.48,2,'castle'),(2,'Winepress Gate',.9,7,'tower'),
 (3,'Kiteholm',.55,-6,'town'),(3,'The Thousand Stones',.9,6,'stones'),(3,'Wind Gap',.28,8,'pass'),
 (4,'Gill Cathedral',.5,4,'temple'),(4,'Sporemoot',.9,-6,'town'),(4,'The Rot Below',.27,-5,'ruin'),
 (5,'Tumbledown',.52,3,'town'),(5,'Mudgrin Keep',.88,8,'castle'),(5,'The Sunken Dial',.3,-6,'ruin'),
 (6,'Rattlegulch',.88,-6,'town'),(6,"Red Mother's Mesa",.38,8,'mesa'),
 (7,'Shimmerfall',.88,5,'oasis'),(7,'The Sunscar',.38,-5,'crater'),(7,'Glass Cathedral',.86,-7,'temple'),
 (8,'Hollowhearth',.52,-2,'hold'),(8,'The Anvil Deeps',.3,7,'hold'),(8,'The Western Stair',.86,-7,'tower'),
 (9,'Glimmerhold',.52,3,'wisp'),(9,'Ferrymoor',.9,-8,'port'),(9,'The Sunk Abbey',.28,7,'ruin'),
 (10,'Frostbell',.5,5,'temple'),(10,'Rimehollow',.88,-6,'town'),(10,'The Wolfgate',.92,8,'tower'),
 (11,'Heartfall Crater',.5,1,'crater'),(11,'Emberstead',.86,-7,'town')]
AREAS=[(5,'Petalfall Grove',.42,-9),(1,'Bleaching Flats',.5,-6),(2,'Lantern Terraces',.9,-8),(9,'the Hundred Lanterns',.9,-4),(10,'Hushpine Forest',.32,-7)]
SP=[(pos(i,fr,off),nm,ic) for i,nm,fr,off,ic in SITES]
def near_site(x,y,rr=34):return any(math.hypot(x-p[0][0],y-p[0][1])<rr for p in SP)

# ---------------------------------------------------------------- symbols
def shade(c,f):return tuple(int(max(0,min(255,v*f))) for v in c[:3])+(255,)
def mountain(x,y,s,c,snow=False,volc=False):
    X,Y,s=x*S,y*S,s*S;h=s*1.05;pk=(X+s*.06,Y-h)
    D.polygon([pk,(X-s*.62,Y),(X+s*.02,Y)],fill=shade(c,1.1))
    D.polygon([pk,(X+s*.02,Y),(X+s*.6,Y)],fill=shade(c,.66))
    for k in range(1,4):D.line((pk[0]+s*.08*k,pk[1]+h*.22*k,pk[0]+s*.15*k,Y),fill=shade(c,.45),width=max(1,int(S*.8)))
    if snow:D.polygon([pk,(pk[0]-s*.2,pk[1]+h*.3),(pk[0]-s*.05,pk[1]+h*.24),(pk[0]+s*.05,pk[1]+h*.33),(pk[0]+s*.18,pk[1]+h*.28)],fill=(244,244,240,255))
    if volc:D.polygon([(pk[0]-s*.14,pk[1]+h*.08),(pk[0]+s*.14,pk[1]+h*.08),(pk[0]+s*.06,pk[1]+h*.18),(pk[0]-s*.08,pk[1]+h*.18)],fill=(240,96,34,255))
    D.line((X-s*.62,Y,pk[0],pk[1],X+s*.6,Y),fill=INK,width=int(1.3*S),joint='curve')
def hill(x,y,s,c):
    X,Y,s=x*S,y*S,s*S;D.chord((X-s,Y-s*.7,X+s,Y+s*.7),180,360,fill=shade(c,1.08));D.arc((X-s,Y-s*.7,X+s,Y+s*.7),180,360,fill=INK,width=int(1.1*S))
    D.arc((X-s*.6,Y-s*.4,X+s*.9,Y+s*.5),230,330,fill=shade(c,.65),width=int(1*S))
def pine(x,y,s,c=(46,74,60)):
    X,Y,s=x*S,y*S,s*S;D.line((X,Y,X,Y-s*.3),fill=INK,width=int(1.2*S))
    for k,f in enumerate((1,.78,.56)):
        yy=Y-s*.25-k*s*.34;D.polygon([(X,yy-s*.55*f),(X-s*.36*f,yy),(X+s*.36*f,yy)],fill=c+(255,),outline=INK)
def blob_tree(x,y,s,c):
    X,Y,s=x*S,y*S,s*S;D.line((X,Y,X,Y-s*.35),fill=INK,width=int(1.3*S))
    D.ellipse((X-s*.42,Y-s*1.05,X+s*.42,Y-s*.3),fill=c+(255,),outline=INK,width=int(1*S))
    D.ellipse((X-s*.05,Y-s*.78,X+s*.3,Y-s*.42),fill=shade(c,.78))
def mushroom(x,y,s,c):
    X,Y,s=x*S,y*S,s*S;D.rectangle((X-s*.09,Y-s*.55,X+s*.09,Y),fill=(232,222,196,255),outline=INK)
    D.chord((X-s*.5,Y-s*.95,X+s*.5,Y-s*.25),180,360,fill=c+(255,),outline=INK,width=int(1*S))
    for k in(-1,1):D.ellipse((X+k*s*.2-s*.05,Y-s*.78,X+k*s*.2+s*.05,Y-s*.68),fill=(250,240,230,255))
def reeds(x,y,s):
    X,Y,s=x*S,y*S,s*S
    for k in(-1,0,1):D.line((X+k*s*.12,Y,X+k*s*.32,Y-s*.7),fill=(60,74,52,255),width=int(1.1*S))
    if random.random()<.25:D.ellipse((X-s*.1+s*.4,Y-s*.95,X+s*.1+s*.4,Y-s*.75),fill=(255,226,120,255))
def dune(x,y,s,c):
    X,Y,s=x*S,y*S,s*S;D.arc((X-s,Y-s*.5,X+s,Y+s*.5),200,340,fill=shade(c,.62),width=int(1.4*S));D.arc((X-s*.9,Y-s*.35,X+s*.7,Y+s*.5),210,300,fill=shade(c,1.1),width=int(1*S))
def mesa(x,y,s,c):
    X,Y,s=x*S,y*S,s*S;D.polygon([(X-s*.6,Y),(X-s*.38,Y-s*.55),(X+s*.38,Y-s*.55),(X+s*.6,Y)],fill=shade(c,1.05),outline=INK)
    for k in(.2,.36):D.line((X-s*.48,Y-s*k,X+s*.48,Y-s*k),fill=shade(c,.7),width=int(1*S))
    D.polygon([(X+s*.38,Y-s*.55),(X+s*.6,Y),(X+s*.3,Y)],fill=shade(c,.6))
def stone(x,y,s):
    X,Y,s=x*S,y*S,s*S;D.rounded_rectangle((X-s*.14,Y-s*.6,X+s*.14,Y),radius=int(s*.1),fill=(170,166,160,255),outline=INK)
def vines(x,y,s):
    X,Y,s=x*S,y*S,s*S
    for k in range(3):
        for m in range(4):D.ellipse((X-s*.5+m*s*.3,Y-k*s*.25-1.5*S,X-s*.5+m*s*.3+2.4*S,Y-k*s*.25+1*S),fill=(80,96,44,255))
def ashpuff(x,y,s):
    X,Y,s=x*S,y*S,s*S
    for k in range(3):D.ellipse((X-s*.3+k*s*.2,Y-s*(.9+.25*k),X+s*.1+k*s*.25,Y-s*(.55+.25*k)),fill=(120,112,110,150))
def bones(x,y,s):
    X,Y,s=x*S,y*S,s*S
    for k in range(4):D.arc((X-s*.6+k*s*.3,Y-s*.8,X-s*.2+k*s*.3,Y),200,340,fill=(236,228,206,255),width=int(2*S))
    D.line((X-s*.6,Y-s*.05,X+s*.6,Y-s*.05),fill=(236,228,206,255),width=int(2*S))
def jungle(x,y,s):
    X,Y,s=x*S,y*S,s*S
    for k,(ox,oy) in enumerate(((-.3,0),(.3,-.05),(0,-.35))):D.ellipse((X+ox*s-s*.4,Y+oy*s-s*.7,X+ox*s+s*.4,Y+oy*s),fill=(36+k*8,86+k*6,44,255),outline=INK)
def ice(x,y,s):
    X,Y,s=x*S,y*S,s*S;D.line((X-s*.5,Y,X,Y-s*.3,X+s*.4,Y-s*.05),fill=(150,176,196,255),width=int(1.2*S))

marks=[]
g=11
for y in range(10,W-10,g):
    for x in range(10,W-10,g):
        x2=x+random.uniform(-4,4);y2=y+random.uniform(-4,4);xi,yi=int(x2),int(y2)
        if not land[yi,xi] or near_site(x2,y2) or rmask.getpixel((xi,yi)):continue
        e=E[yi,xi];c=at(x2,y2);rr=R[yi,xi]
        hi=int(np.argmax([WGT[i][yi,xi] for i in range(12)]));wcorn=cornval[yi,xi]>0
        if abs(rr-PR)<14 and not wcorn:continue
        if wcorn:
            k=0 if X[yi,xi]>C and Y[yi,xi]<C else 1 if X[yi,xi]>C else 2 if Y[yi,xi]>C else 3
            if k==1 and random.random()<.55:marks.append((y2,jungle,(x2,y2,13)))
            elif k==2 and random.random()<.07:marks.append((y2,bones,(x2,y2,16)))
            elif k==3 and random.random()<.16:marks.append((y2,ice,(x2,y2,12)))
            continue
        if e>.6 and (x+y)%2==0:
            s=15+30*min(1,(e-.6)/.35);marks.append((y2,mountain,(x2,y2,s,c,e>.88 and hi==10,any(math.hypot(x2-cx,y2-cy)<34 for cx,cy in CONES))));continue
        if e>.5 and random.random()<.22:marks.append((y2,hill,(x2,y2,10,c)));continue
        kind=HOURS[hi][3];r=random.random();f=n3[yi,xi]
        if kind=='petal' and f>-.05 and r<.5:marks.append((y2,blob_tree,(x2,y2,13,random.choice([(236,176,196),(246,214,222),(222,150,176)]))))
        elif kind=='cap' and f>-.45 and r<.62:marks.append((y2,mushroom,(x2,y2,14,random.choice([(196,72,80),(220,120,140),(180,96,150)]))))
        elif kind=='pine' and f>-.2 and r<.6:marks.append((y2,pine,(x2,y2,15)))
        elif kind=='marsh' and r<.5:marks.append((y2,reeds,(x2,y2,12)))
        elif kind=='dune' and r<.18:marks.append((y2,dune,(x2,y2,12,c)))
        elif kind=='canyon' and r<.07:marks.append((y2,mesa,(x2,y2,16,c)))
        elif kind=='moor' and r<.04:marks.append((y2,stone,(x2,y2,14)))
        elif kind=='vine' and f>.05 and r<.18:marks.append((y2,vines,(x2,y2,14)))
        elif kind=='delta' and f>.2 and r<.25:marks.append((y2,blob_tree,(x2,y2,11,(96,130,84))))
        elif kind=='ash' and r<.05:marks.append((y2,ashpuff,(x2,y2,14)))
        elif kind=='salt' and f>.25 and r<.06:marks.append((y2,blob_tree,(x2,y2,9,(140,150,100))))
for _,fn,args in sorted(marks,key=lambda m:m[0]):fn(*args)

# ---------------------------------------------------------------- the Stillwater: crests stopped mid-fall, and cracks
for k in range(70):
    a=random.uniform(0,6.283);r=random.uniform(46,RS-14);x,y=C+math.cos(a)*r,C+math.sin(a)*r
    if math.hypot(x-C,y-C+20)<40 or lake[int(y),int(x)]<10:continue
    w=random.uniform(9,16);D.arc(((x-w)*S,(y-w*.5)*S,(x+w)*S,(y+w*.5)*S),200,340,fill=(120,150,168,255),width=int(1.4*S))
    D.arc(((x-w*.6)*S,(y-w*.45)*S,(x+w*.4)*S,(y+w*.2)*S),220,320,fill=(250,252,255,255),width=int(1*S))
for k in range(9):
    a=random.uniform(0,6.283);p=wander((C+math.cos(a)*30,C+math.sin(a)*30),(C+math.cos(a)*(RS-6),C+math.sin(a)*(RS-6)),.18,5)
    D.line([(x*S,y*S) for x,y in p],fill=(90,118,138,255),width=int(1*S))
# ---------------------------------------------------------------- the Gnomon and the broken Sun-Clock
gx,gy=C*S,C*S
D.polygon([(gx-9*S,gy+18*S),(gx-2*S,gy-70*S),(gx+2*S,gy-70*S),(gx+9*S,gy+18*S)],fill=(242,238,228,255),outline=INK)
D.polygon([(gx+1*S,gy-70*S),(gx+9*S,gy+18*S),(gx+1*S,gy+18*S)],fill=(200,192,180,255))
for a0,a1 in((200,250),(262,330),(342,380),(400,470),(482,520)):D.arc((gx-46*S,gy-104*S,gx+46*S,gy-34*S),a0,a1,fill=(196,152,72,255),width=int(3*S))
D.ellipse((gx-20*S,gy+12*S,gx+20*S,gy+24*S),outline=INK,width=int(1*S))

# ---------------------------------------------------------------- town icons
def icon(x,y,k):
    X,Y=x*S,y*S;u=S
    def house(hx,hy,s=1):
        D.rectangle((hx-4*u*s,hy-6*u*s,hx+4*u*s,hy),fill=(232,220,196,255),outline=INK);D.polygon([(hx-5.5*u*s,hy-6*u*s),(hx,hy-11*u*s),(hx+5.5*u*s,hy-6*u*s)],fill=(168,64,52,255),outline=INK)
    if k in('town','port','oasis'):
        house(X-7*u,Y+2*u);house(X+6*u,Y+3*u);house(X,Y-3*u,1.2)
        if k=='port':D.line((X+14*u,Y-2*u,X+14*u,Y+8*u),fill=INK,width=int(1.2*u));D.polygon([(X+14*u,Y-2*u),(X+21*u,Y+4*u),(X+14*u,Y+4*u)],fill=(240,236,224,255),outline=INK)
        if k=='oasis':D.ellipse((X-14*u,Y+3*u,X+14*u,Y+11*u),fill=(90,150,160,255),outline=INK)
    elif k=='city':
        D.ellipse((X-20*u,Y-12*u,X+20*u,Y+12*u),fill=(214,202,176,255),outline=INK,width=int(2*u))
        for ox in(-9,0,9):house(X+ox*u,Y+4*u-abs(ox)*.3*u)
        for ox in(-20,20):D.rectangle((X+ox*u-3*u,Y-10*u,X+ox*u+3*u,Y+2*u),fill=(200,190,170,255),outline=INK)
    elif k=='castle':
        D.rectangle((X-12*u,Y-10*u,X+12*u,Y+4*u),fill=(222,214,198,255),outline=INK)
        for ox in(-12,12):D.rectangle((X+ox*u-4*u,Y-18*u,X+ox*u+4*u,Y+4*u),fill=(210,202,186,255),outline=INK);D.polygon([(X+ox*u-5*u,Y-18*u),(X+ox*u,Y-25*u),(X+ox*u+5*u,Y-18*u)],fill=(70,80,130,255),outline=INK)
        D.line((X,Y-10*u,X,Y-22*u),fill=INK,width=int(u));D.polygon([(X,Y-22*u),(X+8*u,Y-19*u),(X,Y-16*u)],fill=(190,40,40,255))
    elif k in('tower','pass'):
        if k=='pass':D.arc((X-10*u,Y-8*u,X+10*u,Y+8*u),180,360,fill=INK,width=int(2*u));return
        D.rectangle((X-4*u,Y-18*u,X+4*u,Y+2*u),fill=(214,206,190,255),outline=INK);D.polygon([(X-6*u,Y-18*u),(X,Y-26*u),(X+6*u,Y-18*u)],fill=(120,60,50,255),outline=INK)
    elif k=='ruin':
        for ox,h in((-7,12),(0,7),(7,15)):D.rectangle((X+ox*u-2*u,Y-h*u,X+ox*u+2*u,Y),fill=(206,198,184,255),outline=INK)
        D.line((X-11*u,Y+1*u,X+11*u,Y+1*u),fill=INK,width=int(1.2*u))
    elif k=='temple':
        D.rectangle((X-9*u,Y-8*u,X+9*u,Y+2*u),fill=(236,228,212,255),outline=INK);D.chord((X-7*u,Y-17*u,X+7*u,Y-1*u),180,360,fill=(196,160,90,255),outline=INK)
    elif k=='hold':
        D.polygon([(X-14*u,Y+2*u),(X,Y-16*u),(X+14*u,Y+2*u)],fill=(130,124,118,255),outline=INK);D.chord((X-5*u,Y-8*u,X+5*u,Y+6*u),180,360,fill=(40,30,24,255))
        D.rectangle((X-5*u,Y-1*u,X+5*u,Y+2*u),fill=(40,30,24,255))
    elif k=='crater':
        D.ellipse((X-18*u,Y-10*u,X+18*u,Y+10*u),fill=(48,36,34,255),outline=INK,width=int(2*u));D.ellipse((X-9*u,Y-4*u,X+9*u,Y+5*u),fill=(255,140,50,255) if y<C else (255,250,220,255))
    elif k=='mill':
        D.rectangle((X-4*u,Y-12*u,X+4*u,Y+2*u),fill=(222,212,190,255),outline=INK)
        for a in range(4):aa=a*math.pi/2+.4;D.line((X,Y-12*u,X+math.cos(aa)*13*u,Y-12*u+math.sin(aa)*13*u),fill=INK,width=int(2*u))
    elif k=='stones':
        for ox in(-9,-3,3,9):stone(x+ox,y+2,12)
    elif k=='mesa':mesa(x,y+4,26,(196,120,74))
    elif k=='wisp':
        for ox,oy in((-6,0),(5,-5),(2,6),(-2,-9)):D.ellipse((X+ox*u-3*u,Y+oy*u-3*u,X+ox*u+3*u,Y+oy*u+3*u),fill=(255,232,140,255),outline=(120,90,30,255))
for (x,y),nm,ic in SP:icon(x,y,ic)

# ---------------------------------------------------------------- lettering
PAPER=(244,232,204,255)
def text(x,y,s,f,fill=INK,stroke=PAPER,sw=4,anchor='mm'):
    D.text((x*S,y*S),s,font=f,fill=fill,anchor=anchor,stroke_width=int(sw),stroke_fill=stroke)
def arc_text(s,r,ac,f,fill,spacing,stroke=PAPER):
    # ac: screen angle (radians) of the word's centre; letters face outward on the top half, inward on the bottom
    top=math.sin(ac)<0.05;dirn=1 if top else -1
    track=spacing*S*.32;wd=[f.getlength(ch)+track for ch in s];tot=sum(wd);acc=0
    for i,ch in enumerate(s):
        mid=(acc+wd[i]/2-tot/2)/S;acc+=wd[i]
        a=ac+dirn*mid/r;x,y=C+math.cos(a)*r,C+math.sin(a)*r
        im=Image.new('RGBA',(int(f.size*2.2),)*2,(0,0,0,0));ImageDraw.Draw(im).text((im.width/2,im.height/2),ch,font=f,fill=fill,anchor='mm',stroke_width=int(f.size*.12),stroke_fill=stroke)
        rot=-(math.degrees(a)+90) if top else -(math.degrees(a)-90);im=im.rotate(rot,resample=Image.BICUBIC)
        base.alpha_composite(im,(int(x*S-im.width/2),int(y*S-im.height/2)))
for i,(nm,lo,hi,k) in enumerate(HOURS):
    fr=.69;r=RS+(RC-RS)*fr;ac=ang(i,fr);sp=min(21,r*math.radians(25)/len(nm))
    arc_text(nm,r,ac,CINZ(int(min(23,sp*1.12)*S)),(70,40,28,255),sp)
    arc_text(NUM[i],r-(30 if math.sin(ac)<0.05 else -30),ac,CINZ(int(17*S)),(150,40,34,255),15)
for (x,y),nm,ic in SP:text(x,y+20,nm,FELLI(int(17*S)),sw=4)
for i,nm,fr,off in AREAS:x,y=pos(i,fr,off);text(x,y,nm,FELLI(int(16*S)),fill=(84,60,44,255),sw=4)
text(C,C+44,'THE GNOMON',CINZ(int(17*S)),sw=5);text(C,C+64,'the Stillwater',FELLI(int(17*S)),sw=4)
x,y=pos(6,.62,-1);text(x,y-12,'the Shadowline',FELLI(int(15*S)),fill=(48,36,60,255),sw=3)
x,y=pos(5,(PR-RS)/(RC-RS),-12.5);text(x+14,y+16,'the Petal Road',FELLI(int(15*S)),fill=(130,44,44,255),sw=4)
CN=[('THE EBB','where time runs backwards',(1,-1)),('THE VERDANCE','where time runs too fast',(1,1)),('THE GODSBONES','where time has ended',(-1,1)),('RIMEGLASS','where time runs too slow',(-1,-1))]
for nm,sub,(sx,sy) in CN:
    x,y=C+sx*C*.80,C+sy*C*.83;text(x,y,nm,CINZ(int(22*S)),sw=5);text(x,y+26,sub,FELLI(int(16*S)),sw=4)
for t,a,r,sz in(('The Rim Sea',-2.35,700,22),('The Rim Sea',.8,705,22),('Here the dial ends',2.4,690,15)):
    text(C+math.cos(a)*r,C+math.sin(a)*r,t,FELLI(int(sz*S)),fill=(40,60,80,255),stroke=(150,180,190,255),sw=2)

# ---------------------------------------------------------------- sea serpent, ship, compass, cartouche, scale, border
sx,sy=1560*S,1160*S
for k in range(4):D.arc((sx+k*40*S,sy-20*S,sx+k*40*S+36*S,sy+20*S),180,360,fill=INK,width=int(10*S));D.arc((sx+k*40*S,sy-20*S,sx+k*40*S+36*S,sy+20*S),180,360,fill=(64,100,86,255),width=int(7*S))
D.ellipse((sx-26*S,sy-30*S,sx+4*S,sy-4*S),fill=(64,100,86,255),outline=INK,width=int(2*S));D.ellipse((sx-19*S,sy-24*S,sx-12*S,sy-17*S),fill=(240,220,120,255))
D.polygon([(sx-26*S,sy-14*S),(sx-40*S,sy-10*S),(sx-26*S,sy-8*S)],fill=(170,50,40,255))
bx,by=210*S,1250*S
D.chord((bx-26*S,by-10*S,bx+26*S,by+12*S),0,180,fill=(120,80,50,255),outline=INK);D.line((bx,by-40*S,bx,by),fill=INK,width=int(2*S))
D.polygon([(bx+2*S,by-38*S),(bx+22*S,by-8*S),(bx+2*S,by-6*S)],fill=(240,234,220,255),outline=INK);D.polygon([(bx-2*S,by-30*S),(bx-18*S,by-8*S),(bx-2*S,by-8*S)],fill=(232,226,210,255),outline=INK)
cx,cy=1650*S,900*S
for k in range(16):
    a=k*math.pi/8-math.pi/2;l=(78 if k%4==0 else 52 if k%2==0 else 34)*S;w=(10 if k%4==0 else 7)*S
    p=(cx+math.cos(a)*l,cy+math.sin(a)*l);q1=(cx+math.cos(a+math.pi/2)*w,cy+math.sin(a+math.pi/2)*w);q2=(cx+math.cos(a-math.pi/2)*w,cy+math.sin(a-math.pi/2)*w)
    D.polygon([p,q1,(cx,cy)],fill=(236,226,200,255),outline=INK);D.polygon([p,q2,(cx,cy)],fill=(150,40,34,255) if k%4==0 else (120,100,80,255),outline=INK)
D.ellipse((cx-30*S,cy-30*S,cx+30*S,cy+30*S),outline=INK,width=int(1.5*S))
text(1650,900-98,'N',CINZ(int(26*S)),fill=(150,40,34,255),sw=4)
# the cartouche: a scroll across the top
tx0,tx1,ty=520*S,1280*S,108*S
D.rounded_rectangle((tx0,ty-62*S,tx1,ty+62*S),radius=int(14*S),fill=(240,228,198,255),outline=INK,width=int(2*S))
D.rounded_rectangle((tx0+8*S,ty-54*S,tx1-8*S,ty+54*S),radius=int(10*S),outline=(150,110,60,255),width=int(1*S))
for xx in(tx0,tx1):D.ellipse((xx-18*S,ty-62*S,xx+18*S,ty+62*S),fill=(226,210,176,255),outline=INK,width=int(2*S))
text(900,96,'THE HOURLANDS',CINZ(int(46*S)),fill=(70,40,28,255),sw=0)
text(900,140,'a true map of the Twelvefold Dial, drawn in the Hundredth Count',FELLI(int(19*S)),fill=(84,60,44,255),sw=0)
# scale: one Hour's walk on the Petal Road, in the old days
L=2*math.pi*PR/12;x0,y0=900-L/2,1735
for k in range(4):D.rectangle(((x0+k*L/4)*S,(y0-5)*S,(x0+(k+1)*L/4)*S,(y0+5)*S),fill=(70,40,28,255) if k%2==0 else (244,232,204,255),outline=INK)
text(900,y0-22,"One Hour's walk upon the Petal Road, in the old days: a month",FELLI(int(15*S)),sw=3)
# the frame: a clock's bezel, ticks all round
D.rectangle((10*S,10*S,(W-10)*S,(W-10)*S),outline=INK,width=int(4*S));D.rectangle((24*S,24*S,(W-24)*S,(W-24)*S),outline=INK,width=int(1.5*S))
per=4*(W-48);n=240
for k in range(n):
    t=k/n*per;side=int(t//(W-48));u=t%(W-48)+24
    x,y=[(u,24),(W-24,u),(W-u,W-24),(24,W-u)][side];x2,y2=[(u,10),(W-10,u),(W-u,W-10),(10,W-u)][side]
    if k%5==0:D.line((x*S,y*S,x2*S,y2*S),fill=INK,width=int((2.4 if k%20==0 else 1.2)*S))
D.rectangle((24*S,24*S,(W-24)*S,(W-24)*S),outline=INK,width=int(1.5*S))

# ---------------------------------------------------------------- paper
out=base.convert('RGB').resize((W,W),Image.LANCZOS)
a=np.asarray(out,np.float32)
paper=np.array((236,224,194),np.float32);a=a*.86+paper*.14
grain=fbm(40,3,9)*10+fbm(160,1,10,size=W)*5;a+=grain[...,None]
vig=np.clip(1-((R/(W*.72))**4)*.45,0,1);a*=vig[...,None]
Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(os.path.join(ROOT,'world_map.png'));print('ok')
