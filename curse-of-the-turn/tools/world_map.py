#!/usr/bin/env python3
"""Draw the overview map of the Hourlands (WORLD.md) into world_map.png.
The land is painted at low resolution with hard pixels, then scaled up; the lettering goes on at full size."""
import math,random,os
from PIL import Image,ImageDraw,ImageFont
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N=520;K=2;C=N/2;R=212;SR=56
random.seed(12)
def noise(a,seed,amp,freqs=(3,5,9,17)):
    return sum(math.sin(a*f+seed*1.7+i*2.3)*amp/(i+1) for i,f in enumerate(freqs))
HOURS=[ # numeral, name, colour, texture, sites (name, radius 0..1 between Stillwater and coast, angle offset deg)
 ('I','BRASSWATER',(86,128,112),'canal',[('The Escapement',.62,-3)]),
 ('II','THE SALTREACH',(196,188,158),'salt',[('Gullhaven',.86,4)]),
 ('III','AMBRY',(134,146,72),'vine',[('The Still Court',.55,0)]),
 ('IV','THE BRINDLE MOORS',(122,104,112),'stone',[('Kiteholm',.66,4)]),
 ('V','THE CAPWOOD',(98,136,80),'cap',[('Gill Cathedral',.55,-2)]),
 ('VI','THE PETAL VALE',(128,158,88),'petal',[('Tumbledown',.58,-4)]),
 ('VII','THE OCHRE REACHES',(170,96,58),'canyon',[('Rattlegulch',.7,5)]),
 ('VIII','THE GLASSWASTE',(204,166,98),'glass',[('Shimmerfall',.62,-4)]),
 ('IX','THE DEEPHOLDS',(104,102,110),'peak',[('Hollowhearth',.6,0)]),
 ('X','THE LANTERNMARSH',(60,84,70),'marsh',[('Glimmerhold',.6,3)]),
 ('XI','THE MISTLANDS',(150,166,174),'pine',[('Frostbell',.6,-3)]),
 ('XII','THE ASHFALL',(62,50,52),'lava',[('Heartfall Crater',.5,0)]),
]
CORNERS=[('THE EBB','time runs backwards',(34,52,78),(1,-1)),('THE VERDANCE','time runs too fast',(34,66,40),(1,1)),
         ('THE GODSBONES','time has ended',(78,72,58),(-1,1)),('RIMEGLASS','time runs too slow',(86,104,120),(-1,-1))]
def hour_of(a):  # a: screen angle in radians, 0 = east; XII is north
    d=(math.degrees(a)+90)%360;return int(((d+15)%360)//30)  # 0..11 where 0 = XII
def col_of(i):return HOURS[(i-1)%12]
img=Image.new('RGB',(N,N),(16,22,32));px=img.load()
coast=lambda a:R+noise(a,1,7)
still=lambda a:SR+noise(a,4,3,(4,7,11))
for y in range(N):
    for x in range(N):
        dx,dy=x-C,y-C;r=math.hypot(dx,dy);a=math.atan2(dy,dx)
        # the sea between the dial and the corners, with a little sparkle
        if r>coast(a)+2:
            c=(16,22,32)
            for nm,_,cc,(sx,sy) in CORNERS:
                cx,cy=C+sx*C*.98,C+sy*C*.98;d=math.hypot(x-cx,y-cy);ang=math.atan2(y-cy,x-cx)
                if d<118+noise(ang,sx*3+sy,9):c=cc;break
            if c==(16,22,32) and random.random()<.012:c=(40,56,74)
            px[x,y]=c;continue
        if r>coast(a):px[x,y]=(214,200,160);continue           # beach / coast line
        if r<still(a):
            # the Stillwater: frozen waves in hard stripes
            w=(math.sin((x+y)*.35)+math.sin(x*.21-y*.13))>1.1;px[x,y]=(176,196,206) if w else (128,150,166);continue
        if r<still(a)+2:px[x,y]=(230,236,240);continue        # the Hemline
        h=hour_of(a);nm=HOURS[(h-1)%12];base=list(nm[2]);t=nm[3];rnd=random.random()
        f=(r-SR)/(R-SR)
        v=noise(a*3+r*.05,h,1,(2,5));base=[max(0,min(255,int(c*(.92+v*.05)))) for c in base]
        if t=='canal' and (int(r)%14==0 or abs(math.sin(a*40))<.04):base=[70,120,150]
        elif t=='salt' and rnd<.06:base=[236,232,214]
        elif t=='vine' and (int(r)%6==0):base=[104,116,54]
        elif t=='stone' and rnd<.012:base=[190,184,176]
        elif t=='cap' and rnd<.03:base=[226,140,160]
        elif t=='petal' and rnd<.04:base=[244,196,210]
        elif t=='canyon' and (abs(math.sin(r*.22+a*6))<.12):base=[120,60,36]
        elif t=='glass' and rnd<.025:base=[255,236,170]
        elif t=='peak' and rnd<.05:base=[150,148,158]
        elif t=='marsh' and rnd<.02:base=[255,220,110]
        elif t=='pine' and rnd<.06:base=[70,96,90]
        elif t=='lava' and rnd<.03:base=[230,90,40]
        px[x,y]=tuple(base)
d=ImageDraw.Draw(img)
# the Spokes: ridges between the Hours, drawn as little mountains
for j in range(12):
    a=math.radians(-90+15+30*j)
    for k in range(10):
        rr=still(a)+10+k*((R-SR-18)/10);x,y=C+math.cos(a)*rr+random.uniform(-2,2),C+math.sin(a)*rr+random.uniform(-2,2);s=4+random.randint(0,2)
        d.polygon([(x-s,y+s*.7),(x,y-s),(x+s,y+s*.7)],fill=(70,58,48));d.line([(x,y-s),(x+s,y+s*.7)],fill=(40,32,28));d.point((x,y-s+1),fill=(230,226,220))
# the Petal Road: a dashed pink ring
PR=152
for i in range(0,720):
    if (i//6)%2:continue
    a=math.radians(i/2);d.point((C+math.cos(a)*PR,C+math.sin(a)*PR),fill=(250,190,206));d.point((C+math.cos(a)*(PR+1),C+math.sin(a)*(PR+1)),fill=(200,130,150))
# the Gnomon and the broken ring of the Sun-Clock
d.ellipse((C-16,C-16,C+16,C+16),outline=(200,160,80));d.arc((C-21,C-21,C+21,C+21),200,520,fill=(160,124,60))
d.polygon([(C-3,C+6),(C,C-26),(C+3,C+6)],fill=(240,236,228),outline=(120,110,100))
big=img.resize((N*K,N*K),Image.NEAREST);D=ImageDraw.Draw(big)
F=lambda s,b=1:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf' if b else '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf',s)
def label(x,y,s,f,fill,sh=(10,8,10),anchor='mm'):
    for ox,oy in((-2,0),(2,0),(0,-2),(0,2),(-1,-1),(1,1),(-1,1),(1,-1)):D.text((x+ox,y+oy),s,font=f,fill=sh,anchor=anchor)
    D.text((x,y),s,font=f,fill=fill,anchor=anchor)
S=lambda v:v*K
for i,(num,name,colr,t,sites) in enumerate(HOURS):
    a=math.radians(-90+30*(i+1))
    label(S(C+math.cos(a)*(R-11)),S(C+math.sin(a)*(R-11)),num,F(22),(232,196,110))
    words=name.split(' ');lines=[' '.join(words[:-1]),words[-1]] if len(name)>11 and len(words)>1 else [name]
    for li,ln in enumerate(lines):label(S(C+math.cos(a)*(R-50)),S(C+math.sin(a)*(R-50))+(li-(len(lines)-1)/2)*17,ln,F(14),(246,238,222))
    for sn,fr,off in sites:
        aa=a+math.radians(off);rr=SR+(R-SR)*.3+8;x,y=S(C+math.cos(aa)*rr),S(C+math.sin(aa)*rr)
        D.rectangle((x-4,y-4,x+4,y+4),fill=(250,230,170),outline=(30,20,10),width=2);label(x,y+15,sn,F(12,0),(240,230,210))
label(S(C),S(C)+66,'THE GNOMON',F(13),(250,240,220));label(S(C),S(C)+84,'the Stillwater',F(12,0),(220,232,240))
for nm,sub,cc,(sx,sy) in CORNERS:
    x,y=S(C+sx*C*.80),S(C+sy*C*.83);label(x,y,nm,F(17),(236,226,206));label(x,y+20,sub,F(12,0),(200,196,186))
# legend strip, compass, title, frame
LH=78;out=Image.new('RGB',(N*K,N*K+LH),(16,22,32));out.paste(big,(0,0));big=out;D=ImageDraw.Draw(big)
y=N*K+LH//2-4;x=60
for i in range(5):D.rectangle((x+i*10,y-2,x+i*10+5,y+2),fill=(250,190,206))
D.text((x+58,y),'the Petal Road',font=F(13,0),fill=(230,220,200),anchor='lm');x+=230
D.polygon([(x-8,y+6),(x,y-8),(x+8,y+6)],fill=(70,58,48),outline=(30,24,20));D.text((x+16,y),'the Spokes (ridges between the Hours)',font=F(13,0),fill=(230,220,200),anchor='lm');x+=330
D.rectangle((x-4,y-4,x+4,y+4),fill=(250,230,170),outline=(30,20,10),width=2);D.text((x+14,y),'a chief town or site',font=F(13,0),fill=(230,220,200),anchor='lm');x+=230
D.polygon([(x,y-22),(x+6,y),(x,y+22),(x-6,y)],fill=(230,220,200),outline=(40,30,20));D.text((x+14,y),'N',font=F(15),fill=(232,196,110),anchor='lm')
D.rectangle((6,6,N*K-7,N*K+LH-7),outline=(184,144,74),width=3);D.rectangle((14,14,N*K-15,N*K+LH-15),outline=(90,70,40),width=1);D.line((14,N*K+4,N*K-15,N*K+4),fill=(90,70,40))
label(N*K//2,40,'THE HOURLANDS',F(30),(232,196,110));label(N*K//2,72,'the Twelvefold Dial',F(14,0),(200,186,160))
big.save(os.path.join(ROOT,'world_map.png'));print('ok',big.size)
