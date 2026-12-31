#!/usr/bin/env python3
"""Stand-in people, made here and not by PixelLab.

Each one starts from the frames of a finished figure in art/px/, and is redrawn: new skin, hair and cloth colours,
and new clothes (robes, coats, hats, towels, badges, soot) painted onto every frame, following the head as it moves.
The result goes to art/px/<id>/ in the same layout as a PixelLab export, so replacing one with a real character is only
putting its export in that folder and taking its name out of CAST below. Run this, then tools/pack_px.py.

  python3 tools/standins.py            all of them
  python3 tools/standins.py bathk      one
"""
import os,sys,glob,re,shutil,colorsys
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));PX=os.path.join(ROOT,'art','px')
VIEW={'south':'s','south-east':'se','east':'e','north-east':'ne','north':'n'}
hexc=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4))
DARK=(20,15,19)
class F:
    """One frame: pixels, the view it is seen from, and where the head is."""
    def __init__(s,im,v):
        s.im=im;s.v=v;s.p=im.load();s.w,s.h=im.size;s.find()
    def find(s):
        b=s.im.getbbox();s.top=b[1];xs=[x for y in range(b[1]+3,min(b[1]+9,s.h)) for x in range(s.w) if s.p[x,y][3]>127]
        s.cx=round(sum(xs)/len(xs));s.bot=b[3]
        s.front=s.v in('s','se','e');s.f={'s':0,'se':2,'e':3,'ne':1,'n':0}[s.v]   # which way the face is turned
    def on(s,x,y):return 0<=x<s.w and 0<=y<s.h and s.p[x,y][3]>127
    def put(s,x,y,c):
        if 0<=x<s.w and 0<=y<s.h:s.p[x,y]=(*c[:3],255)
    def cut(s,x,y):
        if 0<=x<s.w and 0<=y<s.h:s.p[x,y]=(0,0,0,0)
    def recol(s,rules):
        """rules: (test(h,s,v,y,x), (ramp)) with a ramp of 3 or more hex colours from dark to light, matched by brightness between lo and hi"""
        for y in range(s.h):
            for x in range(s.w):
                r,g,b,a=s.p[x,y]
                if a<128:continue
                h,q,v=colorsys.rgb_to_hsv(r/255,g/255,b/255);h*=360;q*=100;v*=100
                for t,ramp,lo,hi in rules:
                    if t(h,q,v,y-s.top,x-s.cx):
                        c=ramp_at(ramp,(v-lo)/max(1,hi-lo));s.p[x,y]=(*c,a);break
    def run(s,y):
        """the body's own stretch of pixels on this row"""
        xs=[x for x in range(s.w) if s.on(x,y)]
        if not xs:return None
        best=None;cur=[xs[0],xs[0]];rs=[]
        for x in xs[1:]:
            if x-cur[1]<=2:cur[1]=x
            else:rs.append(cur);cur=[x,x]
        rs.append(cur)
        return min(rs,key=lambda r:abs((r[0]+r[1])/2-s.cx))
def ramp_at(ramp,t):
    if isinstance(ramp,str):ramp=ramp.split()
    t=max(0,min(1,t))*(len(ramp)-1);i=min(int(t),len(ramp)-2) if len(ramp)>1 else 0
    if len(ramp)==1:return hexc(ramp[0])
    # steps, not a blend: it keeps the few flat tones of pixel art, with one half step between
    k=round((t-i)*2)/2;a,b=hexc(ramp[i]),hexc(ramp[i+1]);return tuple(round(a[j]+(b[j]-a[j])*k) for j in range(3))
# ---------------------------------------------------------------- cloth
def robe(f,y0,y1,ramp,wide=1,flare=1,sash=None,open_=None,collar=None,maxw=99):
    """Cover the body from y0 to y1 (measured from the top of the head) with one garment, a little wider than whoever is in it."""
    R=[hexc(c) for c in ramp.split()];n=y1-y0;edge=[]
    for k in range(n+1):
        y=f.top+y0+k;r=f.run(y)
        if not r:
            if edge:r=[edge[-1][0]+1,edge[-1][1]-1]
            else:continue
        a=min(wide,k)+(flare if k>n*.55 else 0);l,q=r[0]-(a if a>0 else 0)+(1 if a<0 else 0),r[1]+a
        l=max(l,f.cx-maxw//2);q=min(q,f.cx+maxw//2)
        if edge:l=max(min(l,edge[-1][0]+1),edge[-1][0]-1);q=min(max(q,edge[-1][1]-1),edge[-1][1]+1)
        edge.append((l,q));lit=f.v!='ne'
        for x in range(l,q+1):
            t=(x-l)/max(1,q-l);i=1 if t<.24 else 3 if .5<t<.72 else 2
            fold=(x-f.cx-(k//5))%5==0 and k>n*.35
            if fold:i-=1
            if t>.86:i=1
            if k>=n-1:i=max(0,i-1)
            f.put(x,y,R[max(0,min(len(R)-1,i))])
        f.put(l,y,DARK);f.put(q,y,DARK)
        if sash and k in(round(n*.4),round(n*.4)+1):
            S=[hexc(c) for c in sash.split()]
            for x in range(l+1,q):f.put(x,y,S[1 if k==round(n*.4) else 0])
    l,q=edge[-1];y=f.top+y1+1
    for x in range(l+1,q):
        if not f.on(x,y) or f.p[x,y][0]+f.p[x,y][1]+f.p[x,y][2]>60:f.put(x,y,DARK)
    if f.front and open_:
        O=[hexc(c) for c in open_.split()];mx=f.cx+f.f
        for k in range(1,n):
            if sash and k>n*.4+2:break
            w=1 if k>3 else 2-k//3
            for x in range(mx-w+1,mx+w):f.put(x,f.top+y0+k,O[min(len(O)-1,k%2)])
    if collar and edge:
        C=[hexc(c) for c in collar.split()]
        for k in(0,1):
            l,q=edge[min(k,len(edge)-1)]
            for x in range(l+1,q):
                if f.front and abs(x-f.cx-f.f)<1+k*0:continue
                f.put(x,f.top+y0+k,C[(x+k)%len(C)])
    return edge
def gown(f,y1,ramp,sh=6,hem=7,sash=None,open_=None,collar=None,cuff=None,sl=13,hands=True):
    """A whole garment with sleeves, in its own shape: whatever stood out past it (a bowl, an elbow) is taken away."""
    R=[hexc(c) for c in ramp.split()];y0=12;n=y1-y0;side=f.v=='e';cx=f.cx
    sk=[p for p in(f.p[x,y] for y in range(f.top+7,f.top+12) for x in range(f.w)) if p[3]>127 and p[0]>90 and p[0]>p[2]+30];sk=sorted(sk)[len(sk)*2//3] if sk else (190,130,100,255)
    for y in range(f.top+y0,f.top+y1+1):
        for x in range(f.w):f.cut(x,y)
    if side:sh-=2;hem-=2
    for k in range(n+1):
        y=f.top+y0+k;w=sh-2+min(2,k) if k<3 else round(sh+(hem-sh)*(k/n));l,q=cx-w,cx+w
        for x in range(l,q+1):
            t=(x-l)/max(1,q-l);i=1 if t<.2 else 3 if .42<t<.62 else 2
            if (x-cx-(k//6))%4==0 and k>n*.45:i-=1
            if t>.84:i=1
            if k>=n-1:i-=1
            f.put(x,y,R[max(0,min(len(R)-1,i))])
        f.put(l,y,DARK);f.put(q,y,DARK)
    if sash:
        S=[hexc(c) for c in sash.split()];ky=f.top+y0+10
        for x in range(cx-sh+1,cx+sh):f.put(x,ky,S[1]);f.put(x,ky+1,S[0])
        if f.front:
            for a,b in[(1,2),(1,3),(2,3),(1,4),(2,4),(2,5)]:f.put(cx+f.f+a,ky+b,S[1 if a==1 else 0])
    if open_ and f.front:
        O=[hexc(c) for c in open_.split()];mx=cx+f.f
        for k in range(0,10):
            for x in range(-max(0,2-k//3),max(0,2-k//3)+1):f.put(mx+x,f.top+y0+k,O[k%2])
    if collar:
        C=[hexc(c) for c in collar.split()]
        for k in(0,1):
            for x in range(-(sh-2+k)+1,sh-2+k):f.put(cx+x,f.top+y0+k,C[(x+k)%len(C)])
    U=hexc(cuff) if cuff else R[-1]
    for s0 in((-1,1) if not side else (0,)):          # the sleeves lie over the sides
        for k in range(2,sl+1):
            c=cx+s0*(sh-1) if not side else cx+1;y=f.top+y0+k
            for x in(-1,0,1):f.put(c+x,y,R[2 if x*(1 if s0<=0 else -1)<=0 else 1] if k<sl-1 else U)
            f.put(c-2 if s0<=0 else c+2,y,DARK)
            f.put(c+2 if s0<=0 else c-2,y,R[0])
        y=f.top+y0+sl+1
        for x in(-1,0,1):f.put((cx+s0*(sh-1) if not side else cx+1)+x,y,sk[:3] if hands and x!=1 else DARK)
    for x in range(cx-hem+1,cx+hem):
        if not f.on(x,f.top+y1+1):f.put(x,f.top+y1+1,DARK)
def dots(f,pts,c):
    for x,y in pts:f.put(f.cx+x,f.top+y,hexc(c))
# ---------------------------------------------------------------- things on heads
def turban(f,ramp):
    """a towel wound round wet hair: low on the brow, crossed over, tucked at one side"""
    R=[hexc(c) for c in ramp.split()];cx=f.cx;t=f.top;tw={'s':3,'se':3,'e':2,'ne':-3,'n':-3}[f.v]
    for y,w in[(-3,3),(-2,5),(-1,6),(0,7),(1,7),(2,7),(3,6),(4,6)]:
        for x in range(-w,w+1):
            i=2 if x<w*.25 else 1
            if abs((x-tw)*1.0-(y-4)*1.7)<.9 or abs((x-tw)*1.0+(y-4)*1.5)<.8:i=0      # the two folds, crossing over the brow
            elif y==4:i=max(0,i-1)
            f.put(cx+x,t+y,R[i])
        f.put(cx-w,t+y,DARK);f.put(cx+w,t+y,DARK)
    for x in range(-2,3):f.put(cx+x,t-4,DARK)
    k=cx+(-6 if f.v!='n' else 6);q=-1 if f.v!='n' else 1       # the tucked end, hanging behind the ear
    for a,b,i in[(0,3,2),(0,4,2),(0,5,1),(0,6,1),(0,7,0),(q,4,1),(q,5,1),(q,6,0)]:f.put(k+a,t+b,R[i])
    for a,b in[(2*q,4),(2*q,5),(2*q,6),(q,7),(q,3),(0,8)]:f.put(k+a,t+b,DARK)
def helmet(f,ramp,lamp=True):
    R=[hexc(c) for c in ramp.split()];t=f.top;cx=f.cx
    for y,w in[(-2,4),(-1,6),(0,7),(1,7),(2,7)]:
        for x in range(-w,w+1):f.put(cx+x,t+y,R[3 if -w*.6<x<0 and y<1 else 2 if x<w*.5 else 1])
        f.put(cx-w,t+y,DARK);f.put(cx+w,t+y,DARK)
    for x in range(-4,5):f.put(cx+x,t-3,DARK)
    for x in range(-9,10):f.put(cx+x,t+3,R[2 if x<4 else 1]);f.put(cx+x,t+4,DARK if abs(x)<9 else R[0])
    f.put(cx-9,t+3,DARK);f.put(cx+9,t+3,DARK)
    if lamp and f.front:
        x=cx+(4 if f.v!='s' else 0)
        for a,b,c in[(0,-1,'e8dcb8'),(0,0,'d8c898'),(1,0,'a89868'),(0,-2,'e8dcb8'),(0,-3,'ffb040'),(0,-4,'ffe9a0'),(-1,1,'6a4a28'),(0,1,'8a6236'),(1,1,'6a4a28')]:f.put(x+a,t+b,hexc(c))
def tophat(f,ramp,band):
    R=[hexc(c) for c in ramp.split()];B=[hexc(c) for c in band.split()];t=f.top;cx=f.cx
    for y in range(-8,2):
        w=5 if y>-6 else 6
        for x in range(-w,w+1):f.put(cx+x,t+y,R[2 if -w*.7<x<-1 else 1 if x<w*.6 else 0])
        if y in(-1,0):
            for x in range(-w,w+1):f.put(cx+x,t+y,B[1 if x<2 else 0])
        f.put(cx-w,t+y,DARK);f.put(cx+w,t+y,DARK)
    for x in range(-5,6):f.put(cx+x,t-9,DARK)
    for x in range(-9,10):f.put(cx+x,t+2,R[2 if x<0 else 1]);f.put(cx+x,t+3,DARK)
    f.put(cx-9,t+2,DARK);f.put(cx+9,t+2,DARK)
    if f.front:                                    # a lot ticket in the band
        for a,b in[(3,-3),(4,-3),(3,-2),(4,-2),(3,-4),(4,-4)]:f.put(cx+a,t+b,hexc('e8dfc4'))
        f.put(cx+3,t-3,hexc('8a3030'))
def visor(f,c):
    R=[hexc(x) for x in c.split()];t=f.top;cx=f.cx
    if f.v=='n':
        for x in range(-6,7):f.put(cx+x,t+5,R[0])
        return
    o={'s':0,'se':2,'e':4,'ne':3}[f.v]
    for x in range(-6,7):f.put(cx+x,t+5,R[0])
    for x in range(-5+o,7+o):f.put(cx+x,t+6,R[2 if x<2+o else 1])
    for x in range(-4+o,7+o):f.put(cx+x,t+7,R[0])
def skullcap(f,ramp):
    R=[hexc(c) for c in ramp.split()];t=f.top;cx=f.cx
    for y,w in[(-1,4),(0,6),(1,6),(2,7)]:
        for x in range(-w,w+1):f.put(cx+x,t+y,R[2 if x<-1 else 1])
        f.put(cx-w,t+y,DARK);f.put(cx+w,t+y,DARK)
    for x in range(-3,4):f.put(cx+x,t-2,DARK)
def flatcap(f,ramp):
    R=[hexc(c) for c in ramp.split()];t=f.top;cx=f.cx;o=f.f
    for y,w in[(-1,5),(0,7),(1,7),(2,7)]:
        for x in range(-w,w+1):f.put(cx+x,t+y,R[2 if x<0 else 1])
        f.put(cx-w,t+y,DARK);f.put(cx+w,t+y,DARK)
    for x in range(-4,5):f.put(cx+x,t-2,DARK)
    if f.front:
        for x in range(-3+o,8+o):f.put(cx+x,t+3,R[0]);
        for x in range(-2+o,8+o):f.put(cx+x,t+4,DARK)
def scarf(f,ramp,y=13,ends=True):
    """a towel or a neckerchief round the neck"""
    R=[hexc(c) for c in ramp.split()]
    for k in(0,1,2):
        r=f.run(f.top+y+k)
        if not r:continue
        l,q=max(r[0]+1,f.cx-6+k//2),min(r[1]-1,f.cx+6-k//2)
        for x in range(l,q+1):f.put(x,f.top+y+k,R[2 if k==0 else 1 if (x+k)%4 else 0])
        f.put(l-1,f.top+y+k,DARK);f.put(q+1,f.top+y+k,DARK)
    if ends and f.v!='n':
        for s,n in((-4+f.f//2,8),(3+f.f//2,6)):
            if f.v in('ne',) and s>0:continue
            for k in range(n):
                for x in(0,1,2):f.put(f.cx+s+x,f.top+y+3+k,R[2 if x==0 else 1 if x==1 else 0])
            for x in(0,1,2):f.put(f.cx+s+x,f.top+y+3+n,DARK)
# ---------------------------------------------------------------- wear
def wet_hair(f,ramp,drop=2):
    """lie the hair flat: take the top rows off and leave it hanging"""
    for y in range(f.top,f.top+drop):
        for x in range(f.w):
            if f.on(x,y):f.cut(x,y)
    y=f.top+drop
    for x in range(f.w):
        if f.on(x,y):f.put(x,y,DARK)
    r=f.run(y)
    for k,c in((0,3),(1,1)):
        r=f.run(y+k)
        for x in list(range(r[0],r[0]+c))+list(range(r[1]-c+1,r[1]+1)):f.cut(x,y+k)
    r=f.run(y+1)
    for x in(r[0],r[0]+1,r[1]-1,r[1]):f.put(x,y+1,DARK)
    r=f.run(y+2);f.put(r[0],y+2,DARK);f.put(r[1],y+2,DARK)
    f.top+=drop;t=f.top;R=[hexc(c) for c in ramp.split()]
    if f.v!='n':dots(f,[(-3+f.f,5),(-3+f.f,6),(0+f.f,5),(3+f.f,5),(3+f.f,6)],ramp.split()[1])
    for x in(-2,1):f.put(f.cx+x,t+2,R[-1])
def soot(f,k=1,seed=3):
    """smudges on the face and the shoulders, always in the same places"""
    if f.v in('s','se','e'):
        for x,y in[(-1+f.f,10),(0+f.f,10),(3+f.f,9)][:2+k]:
            if f.on(f.cx+x,f.top+y):r,g,b,_=f.p[f.cx+x,f.top+y];f.put(f.cx+x,f.top+y,(r*62//100,g*58//100,b*60//100))
    for x,y in[(-5,15),(-3,14),(4,15),(-6,18),(2,22),(-2,26)]:
        if f.on(f.cx+x,f.top+y):r,g,b,_=f.p[f.cx+x,f.top+y];f.put(f.cx+x,f.top+y,(r*66//100,g*62//100,b*64//100))
def ashy(f,c='b9b0ae'):
    """soot settled along the shoulders and the top of the head"""
    C=hexc(c)
    for x in range(f.w):
        col=[y for y in range(f.top-9,f.top+16) if f.on(x,y)]
        if col and (x*7+3)%5<2:
            y=col[0]+1
            if f.on(x,y):f.put(x,y,C)
def shorter(im,rows):
    """a smaller person: take out rows of the body (counted from the feet), so the pixels stay whole"""
    b=im.getbbox();ys=sorted(b[3]-1-r for r in rows);o=Image.new('RGBA',im.size,(0,0,0,0));dy=len(ys);dst=b[3]-1
    for y in range(b[3]-1,-1,-1):
        if y in ys:continue
        if dst<0:break
        o.paste(im.crop((0,y,im.width,y+1)),(0,dst));dst-=1
    return o
SKIN=lambda h,s,v,y,x:8<=h<=26 and s>=40 and v>=54
skin=lambda ramp:(lambda h,s,v,y,x:8<=h<=30 and s>=38 and v>=62,ramp,62,92)
TAWNY='6e3f2c 9a5f42 c0835c d9a077 ebbb92';BROWN='3e2018 5f3524 7d4a32 98603f b27850';PALE='8a5648 b87c66 d8a088 ecbfa4 f6d4bc';DEEP='2c1712 45261b 5e3727 754a34 8c5d42'
# ---------------------------------------------------------------- the cast
def bathk(f):   # the bath attendant: towel round her hair, sea-green dress, white apron, copper badge, towels over her arm
    t=f.top
    f.recol([(lambda h,s,v,y,x:200<=h<=250 and s<=9 and v>=45 and y>=13 or (h==0 and s<=1 and v>=45 and y>=13 and x>1),'8f9a98 c4cdc6 e9ece0 fbfaf0',44,64),
             (lambda h,s,v,y,x:y>=12 and s<=17 and 15<=v<=44,'16323a 1f4a52 2f666c 43827f',15,38),
             (lambda h,s,v,y,x:8<=h<=26 and s>=54 and v<=42 and y<=26,'1c1418 33232a 4a3138 63434a',20,42),
             (lambda h,s,v,y,x:30<=h<=46 and s<=30 and y>=12,'8e8a80 bcb8aa dedacb f3f0e2',55,86)])
    for y in range(t+13,t+28):
        for x in range(f.w):
            dx=x-f.cx
            if not f.on(x,y) or not (dx>=5 if f.v!='s' else abs(dx)<=5 and 17<=y-t<=24):continue
            r,g,b,_=f.p[x,y]
            if r<g+4 and g>45:f.put(x,y,ramp_at('8f9a98 c4cdc6 e9ece0 fbfaf0',.95 if (y-t)%3 else .25))
    turban(f,'9fb0ae d3dcd4 f2f3e8')
    if f.v in('s','se','e'):
        x=f.cx+{'s':-3,'se':0,'e':1}[f.v]
        for a,b,c in[(0,16,'f0a060'),(1,16,'d47a3c'),(0,17,'c86a30'),(1,17,'9a4a20'),(0,18,'7a3818'),(1,18,'7a3818'),(-1,17,'5a2812'),(2,17,'5a2812')]:f.put(x+a,f.top+b,hexc(c))
def boy(f,hair,shirt,trow,small=0,coat=None,sk=PALE):
    # take the bowl and its steam away, with the arms that held it, and hang a plain arm each side
    arm=f.v
    for y in range(f.top+6,f.top+24):
        for x in range(f.w):
            if not f.on(x,y):continue
            ry=y-f.top;dx=x-f.cx
            if ry<13 and dx>=8 or ry>=13 and dx>=(6 if f.v!='s' else 9):f.cut(x,y)
    st=['51698c','d6d2be']
    for y in range(f.top+14,f.top+25):
        ry=y-f.top;w=5
        for x in range(-w,w+1):
            r,g,b,a=f.p[f.cx+x,y] if f.on(f.cx+x,y) else (0,0,0,0);h,q,v=colorsys.rgb_to_hsv(r/255,g/255,b/255);h*=360
            if a<128 or h<50 and q>.3:f.put(f.cx+x,y,hexc(st[(ry//2)%2]))
        f.put(f.cx-w-1,y,DARK);f.put(f.cx+w+1,y,DARK)
    for s0 in((-1,1) if f.v!='e' else(0,)):
        c=f.cx+s0*5
        for k in range(15,25):
            for x in(-1,0,1):f.put(c+x,f.top+k,hexc(st[(k//2)%2] if k<20 else 'e9ac8a' if x<1 else 'c68061'))
            f.put(c+(2 if s0>0 else -2),f.top+k,DARK);f.put(c+(-2 if s0>0 else 2),f.top+k,hexc('1e2536'))
        for x in(-1,0,1):f.put(c+x,f.top+25,DARK)
    f.recol([(lambda h,s,v,y,x:y<=12 and (26<=h<=52 and s>=46 or 23.5<=h<26 and s>=54 or (17<=h<24 and s>=52 and v<=42)),hair,20,80),
             skin(sk),
             (lambda h,s,v,y,x:y>=13 and (205<=h<=235 or (s<=14 and v>=55)),shirt,12,84),
             (lambda h,s,v,y,x:y>=24 and (v<=42) and s<=60 and v>=12,trow,14,40)])
    wet_hair(f,hair)
def ashboya(f):boy(f,'120f16 241c26 3a2c38 574453','1c2630 324250 52656e 7d8d8e','18141a 2a242a 40383c')
def ashboyb(f):boy(f,'2c0f0c 57200f 8a3a18 b85a26','251a26 45303c 6d4e56 96767a','141820 222a36 364250',sk=PALE)
def coated(base,ramp,y1,col,sh,hem,pins,sl=16):
    def g(f):
        base(f);gown(f,y1,ramp,sh=sh,hem=hem,collar=col,sl=sl,hands=False)
        if f.front:
            mx=f.cx+f.f
            for k in range(14,y1,1):f.put(mx,f.top+k,hexc(ramp.split()[0]))
            for k in pins:                           # big safety pins down the front
                for a,c in((-1,'c9ced2'),(0,'f4f6f8'),(1,'c9ced2')):f.put(mx+a,f.top+k,hexc(c))
    return g
GCOAT='241a12 3e2d1e 5a4530 78603f 8f7650';SCOAT='121b2c 1c2c48 2a4166 3b5882 4d6e9a'
LOSTA='1d2420 2f3d34 47594a 61755f 78906f';LOSTB='2e1418 4c2026 6e3036 8f4648 a85c58'
def auct(f):   # the auctioneer: silver hair, plum coat, a tall hat with a lot ticket
    f.recol([(lambda h,s,v,y,x:195<=h<=212 and s>=36,'26121f 40202f 5e3042 7a4256 965a6a',12,60),
             (lambda h,s,v,y,x:y<=12 and (0<=h<=22) and s>=40 and v<=34 and v>=8,'5a5860 85828a aeabae d2cfcb',10,32),
             (lambda h,s,v,y,x:40<=h<=50 and y>=12,'7a5a22 b08430 d6aa48 f0ce78',60,88),
             (lambda h,s,v,y,x:s<=3 and 22<=v<=38 and y>=22,'1e1c26 302e3c 44425a',22,37)])
    tophat(f,'141018 251d2c 3c3044','6e2030 a83a42')
def ashmin(f):   # the miner with the box: brim helmet and candle, rust-red neckerchief, soot to the elbows
    f.recol([(lambda h,s,v,y,x:20<=h<=36 and 14<=s<=34 and y>=13,'1f1c22 37323a 565058 7a7272 9a908a',14,58),
             (lambda h,s,v,y,x:y<=13 and v<=26 and v>=8 and (s<=22),'2e2a2c 4c4644 6e6660 8c847a',10,26),
             skin('4e2c22 80503a a8704f c88e68 dba57e')])
    helmet(f,'2a221e 4e4038 75614e 97826a')
    scarf(f,'6e1c16 a83426 cf5638',12,False);soot(f,2)
def weighc(f):   # the weighing clerk: eyeshade, ink-blue long skirt, sleeve garters, a pencil behind her ear
    f.recol([(lambda h,s,v,y,x:325<=h<=345 and s>=28 and v>=30,'a89c84 cfc6ae ebe4d0 f8f4e6',36,58),
             (lambda h,s,v,y,x:y>=12 and 14<=h<=26 and s>=57 and v<=42,'1c2c26 2c4438 40604c 567c60',20,42),
             (lambda h,s,v,y,x:28<=h<=40 and 38<=s<=60 and y<23,'1c2c26 2c4438 40604c 567c60',22,68),
             (lambda h,s,v,y,x:28<=h<=38 and 38<=s<=60 and y>=23,'141a2e 222c48 34426a 4a5c8a',22,68)])
    robe(f,24,33,'141a2e 222c48 34426a 4a5c8a',wide=0,flare=0)
    visor(f,'123a24 1f6a3c 3fa060')
    if f.v in('se','e'):dots(f,[(-3,8),(-2,8),(-1,8)],'d8a83a');dots(f,[(0,8)],'f0dcc0')
def jewel(f):   # the jeweller: black velvet, a skullcap, silver at the cuffs and a glass in one eye
    f.recol([(lambda h,s,v,y,x:170<=h<=210,'120e1a 221a30 372b4a 4f4066 6a5a84',13,60),
             (lambda h,s,v,y,x:29<=h<=36 and s>=50 and 50<=v<=62,'9aa4ac dfe6ea',50,60)])
    skullcap(f,'1a1226 32244a 4a3868')
    if f.front:
        x=f.cx+{'s':2,'se':5,'e':5}[f.v]
        for a,b,c in[(0,6,'c9a24a'),(1,6,'8a6a28'),(0,7,'dff6ff'),(1,7,'8a6a28'),(-1,7,'c9a24a'),(0,8,'8a6a28')]:f.put(x+a,f.top+b,hexc(c))
def tear(f,y=19):
    if f.front:
        x=f.cx+f.f
        for a,b,c in[(0,-2,'8a8e94'),(0,-1,'b8bec4'),(0,0,'ff9a40'),(-1,0,'c9ced2'),(1,0,'9aa0a6'),(0,1,'c04a18')]:f.put(x+a,f.top+y+b,hexc(c))
def pilga(f):   # a pilgrim of the Abeyance: hooded, ash white, rust hem, a "tear of the last god" at the neck
    f.recol([(lambda h,s,v,y,x:y>=26 and v>=36,'5a2a20 7e3c2a a0533a b8694a',36,78),
             (lambda h,s,v,y,x:(h>=200 and v>=60) or (56<=h<=70 and s>=35),'8a8488 b0aaaa cbc5c2',45,90),
             (lambda h,s,v,y,x:v>=36,'6a6268 948a8c b9b0ae d6cfca e9e4de',36,78)]);tear(f)
def pilgb(f):   # the one who has walked a long way: pale hood, pack, ember scarf
    f.recol([(lambda h,s,v,y,x:35<=h<=46 and 30<=s<=45,'56505a 7c747a a29a9c c6bfbd e0dad4',26,68),
             (lambda h,s,v,y,x:s>=69 and v>=30,'5a1c14 8e3020 b84a2c d86c3e',30,75),
             (lambda h,s,v,y,x:28<=h<=34 and 46<=s<=56 and y>=18,'3c3640 5a525a 7a7074 958a8a',22,58)]);tear(f,20)
def bathroba(f):   # an old man in a striped robe, holding his place in the queue
    f.recol([(lambda h,s,v,y,x:170<=h<=210,'3a2620 6a4434 a87458 d8b490 efdcbc',12,60)])
    for y in range(f.top+13,f.top+33):
        for x in range(f.w):
            if f.on(x,y) and (x-f.cx)%4==1:
                r,g,b,_=f.p[x,y]
                if r>150 and g>100:f.put(x,y,(r*74//100,g*48//100,b*46//100))
    scarf(f,'a4acb0 d8dcda f4f3ea',12)
def bathrobb(f):   # a stoker, clean to the neck and black above it
    gown(f,30,'3c4a44 5c6e62 84977f 9fb094 b8c7a8',sh=7,hem=7,sash='b8b298 e6e0c8',cuff='d8dcc4')
    scarf(f,'b0a48c ded4bc f6f0de',12)
def bathrobc(f):   # someone with their hair up already
    f.recol([(lambda h,s,v,y,x:195<=h<=212,'5a2438 86384e b25a68 d08488',12,60)])
    gown(f,31,'5a2438 86384e a94c5c c06a70 d08a88',sh=6,hem=7,sash='d8c4b8 f4e8dc',open_='f4e8dc dccabc',cuff='f0dcd0')
    turban(f,'c09a58 e6c684 f8e6b4')
def beads(f,x0,y0,w):
    G=['8a2c10','d8581c','ffa63c','ffe08a','b8400f'];
    for k in range(w):
        f.put(x0+k,y0,hexc(G[(k*2+1)%5]));
        if k%2==0:f.put(x0+k,y0-1,hexc(G[(k+2)%4]))
def beadg(f):   # sells beads out of a basket: yellow shawl, black hair
    # the steam off the basket goes
    for y in range(f.top+6,f.top+19):
        for x in range(f.w):
            if f.on(x,y) and abs(x-f.cx)>=7:
                r,g,b,_=f.p[x,y];h,q,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
                if q<.42 and v>.36:f.cut(x,y)
    f.recol([(lambda h,s,v,y,x:(h<=8 or h>=355) and s>=58 and v>=24 and y>=13,'6a4312 9e6a1c cf962e ecbe54',26,67),
             (lambda h,s,v,y,x:y<=13 and 12<=h<=25 and s>=54 and v<=56,'0e0c14 1e1a28 332c40 4c4258',10,48),
             (lambda h,s,v,y,x:y>=24 and 18<=h<=29 and 40<=s<=67 and v<=50 and abs(x)<8,'1c2430 2e3a4c 46566c',18,46)])
    # find the rim of the basket: the topmost basket-coloured pixel on the far side
    best=None
    for y in range(f.top+17,f.top+27):
        xs=[x for x in range(f.w) if f.on(x,y) and isb(f.p[x,y]) and x-f.cx>=5]
        if len(xs)>=4:best=(min(xs),y,len(xs));break
    if best and f.front:beads(f,best[0],best[1],min(9,max(xs)-min(xs)+1))
def isb(p):
    h,q,v=colorsys.rgb_to_hsv(*[c/255 for c in p[:3]]);return 28<=h*360<=44 and q>.58 and v>.45
def beadb(f):   # her partner: flat cap, waistcoat, a tray of beads
    hold=[]
    for y in range(f.top+8,f.top+24):
        for x in range(f.w):
            if not f.on(x,y):continue
            r,g,b,_=f.p[x,y];h,q,v=colorsys.rgb_to_hsv(r/255,g/255,b/255);h*=360
            if y-f.top<16 and q<.12 and v>.45 and x-f.cx>5:f.cut(x,y)
            elif y-f.top>=13 and 26<=h<=48 and q>=.54 and v>=.45:hold.append((x,y))
    f.recol([(lambda h,s,v,y,x:y>=13 and (205<=h<=235),'2a1712 4a2a1e 6e4430',12,55),
             (lambda h,s,v,y,x:y>=13 and s<=14 and v>=55,'8a7c64 b8a98a d8ccac',55,84),
             (lambda h,s,v,y,x:y<=12 and (26<=h<=52 and s>=46 or 22<=h<26 and s>=54),'3a2014 6a3c1e 9a6030',20,74),skin(TAWNY)])
    flatcap(f,'2e2620 57483a 7c6a52')
    if hold and f.v!='n':
        y=min(p[1] for p in hold);xs=[p[0] for p in hold];x0=min(xs)-2
        for k in range(9):f.put(x0+k,y+1,hexc('8a6236'));f.put(x0+k,y+2,hexc('5a3c20'));f.put(x0+k,y+3,DARK)
        beads(f,x0+1,y,7)
def stoker(f):   # shovels under the baths: bare arms, leather apron, a wet cloth on his head
    f.recol([(lambda h,s,v,y,x:20<=h<=40 and s<=30 and y>=12 and v>=14,'2a1c16 4a3224 6e4c34 8e6648',14,50),
             (lambda h,s,v,y,x:s>=70 and v>=26,'50585c 7c868a a8b2b2 ccd4d0',26,76)])
    scarf(f,'8a9496 c0c8c4 e6e8de',12,False);soot(f,2)
# C11, the Bellows: people who live on runners. Charcoal, leather and one hot colour each; ash on every shoulder
def bwfore(f):   # the forewoman: brim helmet, brass goggles pushed up on it, a leather apron, an orange kerchief
    f.recol([(lambda h,s,v,y,x:y>=13 and 185<=h<=220,'7a2c10 b04a18 dc7428 f49a48',14,70),
             (lambda h,s,v,y,x:y>=13 and 10<=h<=32 and s>=40 and v<=62 and abs(x)<7,'2a1a14 4a3022 6a4830 8a6442',14,60)])
    helmet(f,'3a1c12 6e3420 a4512c c87844',False);ashy(f)
    if f.front:
        x=f.cx+f.f
        for a in(-3,2):
            for i,j,c in[(0,0,'ffe6a0'),(1,0,'d8a040'),(0,1,'c08830'),(1,1,'7a5218')]:f.put(x+a+i,f.top+0+j,hexc(c))
        for a in(-1,0,1):f.put(x+a,f.top+0,hexc('5a3c18'))
    soot(f,1)
def bwsoup(f):   # the woman who reads the soup: grey plait tied up in a rag, brick-red dress, the bowl
    f.recol([(lambda h,s,v,y,x:y<=13 and 10<=h<=32 and s>=36 and v<=52,'4e4a50 77727a a29ca2 cbc5c6',12,50),
             (lambda h,s,v,y,x:y>=13 and 190<=h<=250 or y>=13 and s<=12 and 12<=v<=40,'4a1814 74281c 9c3e28 bc5c3c',12,44)])
    turban(f,'6a2418 a43c22 d0603a');ashy(f)
def orris(f):   # Orris: hair going grey, a long bottle-green coat with every button one hole out, a leather case with a torn strap
    f.recol([(lambda h,s,v,y,x:195<=h<=225 and s>=30 and y>=31,'1c120e 38241a 543828 6e4c36',12,62),
             (lambda h,s,v,y,x:195<=h<=225 and s>=30,'101f1c 1d3a32 2f5748 48775f 6a977a',12,62),
             (lambda h,s,v,y,x:y<=12 and v<=36 and v>=5 and s<=75,'3a322e 5c5149 857a70 b3aaa0',5,36)])
    robe(f,22,31,'101f1c 1d3a32 2f5748 48775f',wide=0,flare=1)
    x0=f.cx+f.f
    if f.v in('s','se'):
        for k in range(13,31):f.put(x0+(k%7==0)-(k>22),f.top+k,hexc('16302a'))          # the edge of the coat, which wanders
        for i,(a,b) in enumerate([(-2,15),(-1,19),(-2,23),(-1,27)]):f.put(x0+a,f.top+b,hexc('e2b75a'));f.put(x0+a+3,f.top+b+2,hexc('0c1614'))   # a button, and the empty hole beside it
        for a in(0,1,2):f.put(x0-4+a,f.top+32,hexc('2f5748'))                          # one side hangs lower
        for a in(2,3):f.put(x0+a,f.top+15,hexc('b98d3e'))                               # the badge
        for a,b,c in[(-2,13,'d8d0bc'),(-1,13,'f0ead8'),(0,13,'d8d0bc')]:f.put(x0+a,f.top+b,hexc(c))
    X=f.cx+({'s':-9,'se':-8,'e':1,'ne':5,'n':5}[f.v]);Y=f.top+25
    if f.v in('s','se','e'):
        for j in range(7):
            for i in range(9):f.put(X+i,Y+j,hexc(('3a1c0e' if i in(0,8) or j in(0,6) else 'b3723c' if j==1 else '8a4e26' if j<4 else '6e3c1c')))
        for i in(2,6):
            for j in range(1,6):f.put(X+i,Y+j,hexc('4a2612'))
        f.put(X+4,Y+3,hexc('f0c868'));f.put(X+4,Y+4,hexc('a8782c'))
        for i in(3,4,5):f.put(X+i,Y-1,hexc('4a2612'))
        for a,b in[(0,7),(-1,8),(-1,9),(0,10)]:f.put(X+a,Y+b,hexc('8a4e26'))            # what is left of the strap
    elif f.v=='ne':
        for j in range(6):
            for i in range(5):f.put(X+i,Y+j,hexc('3a1c0e' if i==4 or j in(0,5) else '8a4e26'))
def tow(cloth,ker,hat=None,trow='1c1a20 2e2a30 443e42 5c5456'):
    def g(f):
        f.recol([(lambda h,s,v,y,x:13<=y<25 and not(8<=h<=26 and s>=36 and v>=48),cloth,14,72),
                 (lambda h,s,v,y,x:y>=25 and v>=14,trow,12,46)])
        if hat:hat(f)
        scarf(f,ker,12,False);ashy(f);soot(f,1)
    return g
CAST={ # id: (base figure, painter, rows taken out, what it is)
 'bathk':('carer',bathk,(),'the bath attendant'),
 'ashboya':('potboy',ashboya,(),'the bigger wet boy'),
 'ashboyb':('potboy',ashboyb,(4,9,14,17),'the smaller wet boy'),
 'ashboyga':('potboy',coated(ashboya,SCOAT,31,'d8cdb4 b8ad94',7,8,()),(),"the bigger boy in Sella's coat"),
 'ashboygb':('potboy',coated(ashboyb,GCOAT,31,'8a7656 6a5638',8,10,(),19),(4,9,14,17),"the smaller boy in Grell's coat"),
 'ashboyla':('potboy',coated(ashboya,LOSTA,30,'3c4a40 2c382e',7,8,(16,20,24)),(),'the bigger boy in a coat from lost property'),
 'ashboylb':('potboy',coated(ashboyb,LOSTB,31,'c9b89a a8987a',7,9,(16,20,24),18),(4,9,14,17),'the smaller boy in a coat from lost property'),
 'auct':('wagea',auct,(),'the auctioneer'),
 'ashmin':('minera',ashmin,(),'the miner with lots forty to forty-three'),
 'weighc':('dema',weighc,(),'the weighing clerk'),
 'jewel':('frclerk',jewel,(),'the jeweller'),
 'pilga':('stonemonk',pilga,(),'a pilgrim'),
 'pilgb':('hemb',pilgb,(),'a pilgrim with a pack'),
 'bathroba':('frclerk',bathroba,(),'in the bath queue'),
 'bathrobb':('sailorc',bathrobb,(),'in the bath queue'),
 'bathrobc':('wagea',bathrobc,(),'in the bath queue'),
 'beadg':('potgirl',beadg,(),'sells beads'),
 'beadb':('potboy',beadb,(2,10),'sells beads'),
 'stoker':('sailorc',stoker,(),'stokes the baths'),
 'orris':('wagea',orris,(),'Orris, with the leather case'),
 'bwfore':('seamum',bwfore,(),'the forewoman at the Bellows'),
 'bwsoup':('carer',bwsoup,(),'reads the soup'),
 'bwtowa':('sailora',tow('2a1c18 4a3228 6e4c38 8e6a4e','7a2c10 b8501c e07c30'),(),'tows the kitchen'),
 'bwtowb':('minera',tow('22242a 383c44 545a64 747c86','6a1c18 a03028 c84c3c',lambda f:helmet(f,'26221f 443c36 665a4e 857664',False)),(),'tows the kitchen'),
 'bwtowc':('sailorb',tow('3a2418 6a3e22 96592e bc7a42','2c3c44 4a626c 6e8a92'),(),'tows the kitchen'),
 'bwtowd':('roadwoman',tow('2c2620 4a4034 6a5c4a 8a7a62','8a5a14 c08a24 e4b84a'),(),'tows the kitchen'),
 'bwtowe':('waged',tow('40201c 6a342a 90503c b07054','a89878 d0c4a4 eee6cc',lambda f:turban(f,'8a5a14 bc8622 e2b448')),(),'tows the kitchen'),
 'bwtowf':('peggirl',tow('2a2e2c 444a46 626a64 848c82','7a2c10 b8501c e07c30'),(),'cooks, and tows'),
}
def specks(im,least=5):
    p=im.load();seen=set()
    for y in range(im.height):
        for x in range(im.width):
            if p[x,y][3]<128 or (x,y) in seen:continue
            st=[(x,y)];seen.add((x,y));g=[]
            while st:
                a=st.pop();g.append(a)
                for i in(-1,0,1):
                    for j in(-1,0,1):
                        q=(a[0]+i,a[1]+j)
                        if q not in seen and 0<=q[0]<im.width and 0<=q[1]<im.height and p[q][3]>127:seen.add(q);st.append(q)
            if len(g)<least:
                for a in g:p[a]=(0,0,0,0)
def make(cid):
    base,fn,rows,_=CAST[cid];src=os.path.join(PX,base);dst=os.path.join(PX,cid);shutil.rmtree(dst,ignore_errors=True)
    n=0
    for p in sorted(glob.glob(os.path.join(src,'rotations','*.png')))+sorted(glob.glob(os.path.join(src,'anim','*.png'))):
        nm=os.path.basename(p)[:-4];rot='rotations' in p;dn=nm if rot else nm.split('_')[1]
        if dn not in VIEW or nm.startswith('attack'):continue
        im=Image.open(p).convert('RGBA');im.putalpha(im.split()[3].point(lambda v:255 if v>=128 else 0))
        # room above for hats
        o=Image.new('RGBA',(im.width+12,im.height+12),(0,0,0,0));o.paste(im,(6,6))
        if rows:o=shorter(o,rows)
        f=F(o,VIEW[dn]);fn(f);specks(f.im);q=os.path.join(dst,'rotations' if rot else 'anim',nm+'.png');os.makedirs(os.path.dirname(q),exist_ok=True);f.im.save(q);n+=1
    return n
if __name__=='__main__':
    for c in sys.argv[1:] or CAST:print(c,make(c))
