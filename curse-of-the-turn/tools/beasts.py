#!/usr/bin/env python3
"""The big ones, made out of the finished dragon (art/px/cindermaw), with no PixelLab calls.

 rauth : him at his real size. The front view, drawn three times as large with smooth edges, then given back the detail a
         creature that size would have: scales, rivets, scratches, veins in the wings. Cut into layers the game moves
         by itself (90zz_k_heart.js): 0 body, 1 left wing, 2 right wing, 3 head, 4 jaw, 5 left arm, 6 right arm.
         They are stored as the frames of one clip, so every layer shares one canvas and one anchor.
 drake : the scarred one that circles the tool sled. The same bones at a little over half the size: ash hide, a torn
         rust-coloured wing, a white scar.
 fbeetle : the brass beetle of the Seam, black, carrying a rivet.
 sitters : the stone people in Rauth's chairs, from finished figures: heads and shoulders, a lap, two shins.
   python3 tools/beasts.py [name]     all of them (then: python3 tools/pack_px.py)
"""
import os,sys,glob,math,random,shutil,colorsys
from PIL import Image,ImageDraw
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));PX=os.path.join(ROOT,'art','px');SRC=os.path.join(PX,'cindermaw')
def load(p):
    im=Image.open(p).convert('RGBA');im.putalpha(im.split()[3].point(lambda v:255 if v>=128 else 0));return im
def near(a,b):return a[3]==b[3] and (a[3]==0 or abs(a[0]-b[0])+abs(a[1]-b[1])+abs(a[2]-b[2])<26)
def scale3(im):
    """Scale3x: whole pixels, but slopes come out as slopes"""
    w,h=im.size;s=im.load();o=Image.new('RGBA',(w*3,h*3),(0,0,0,0));p=o.load();z=(0,0,0,0);G=lambda x,y:s[x,y] if 0<=x<w and 0<=y<h else z
    for y in range(h):
        for x in range(w):
            A,B,C,D,E,F,H0,H,I=[G(x+i,y+j) for j in(-1,0,1) for i in(-1,0,1)];n=near;e=[E]*9
            if not n(B,H) and not n(D,F):
                if n(D,B):e[0]=D
                if n(D,B) and not n(E,C) or n(B,F) and not n(E,A):e[1]=B
                if n(B,F):e[2]=F
                if n(D,B) and not n(E,H0) or n(D,H) and not n(E,A):e[3]=D
                if n(B,F) and not n(E,I) or n(H,F) and not n(E,C):e[5]=F
                if n(D,H):e[6]=D
                if n(D,H) and not n(E,I) or n(H,F) and not n(E,H0):e[7]=H
                if n(H,F):e[8]=F
            for i in range(9):p[x*3+i%3,y*3+i//3]=e[i]
    return o
def kind(c):
    r,g,b=c[:3];h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255);h*=360;s*=100;v*=100
    if v<13:return'line'
    if s>=72 and v>=45 and h<56:return'fire'
    if 30<=h<=50 and s>=36 and v>=30:return'brass'
    if (h<30 or h>345) and s>=60:return'ember'
    if h<34 and s>=16:return'skin'
    return'iron'
mul=lambda c,k:tuple(max(0,min(255,int(v*k))) for v in c[:3])
def mix(a,b,t):return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
def soften(im):
    """average the flat blocks a little so that three-pixel steps of shading become slopes; edges between materials stay sharp"""
    w,h=im.size;s=im.load();o=im.copy();p=o.load();K=[[kind(s[x,y]) if s[x,y][3] else None for x in range(w)] for y in range(h)]
    for y in range(h):
        for x in range(w):
            k=K[y][x]
            if k in(None,'line','fire'):continue
            t=[0,0,0];n=0
            for j in range(-2,3):
                for i in range(-2,3):
                    a,b=x+i,y+j
                    if 0<=a<w and 0<=b<h and K[b][a]==k:c=s[a,b];t[0]+=c[0];t[1]+=c[1];t[2]+=c[2];n+=1
            p[x,y]=(t[0]//n,t[1]//n,t[2]//n,255)
    return o,K
def detail(im,seed=5):
    im,K=soften(im);w,h=im.size;p=im.load();R=random.Random(seed);on=lambda x,y:0<=x<w and 0<=y<h and p[x,y][3]>0
    src=im.copy().load();on0=lambda x,y:0<=x<w and 0<=y<h and src[x,y][3]>0
    for y in range(h):
        for x in range(w):
            k=K[y][x]
            if k is None:continue
            c=src[x,y][:3]
            if k=='line':
                # the thick black line: only its outermost pixel stays black, and the inside takes a cold edge
                out=any(not on0(x+i,y+j) for i,j in((1,0),(-1,0),(0,1),(0,-1)))
                c=(8,6,10) if out else mul((30,25,34),.8+.5*((x*7+y*13)%5)/5) if not any(not on0(x+i,y+j) for i in(-2,0,2) for j in(-2,0,2)) else (17,14,20)
            elif k=='iron':
                # scales: rows of small shields, each lit along its top, dark where the next one starts
                L=sum(c)/3;sw,sh=9,6;r=y//sh;u=(x+(r%2)*(sw//2))%sw;q=y%sh;arc=abs(u-sw//2)
                e=q>=sh-1-(1 if arc>=3 else 0)-(1 if arc>=4 else 0)
                f=1.0
                if e:f=.62
                elif q<=1 and arc<=2:f=1.34
                elif q==2 and arc<=1:f=1.16
                if (x//sw*31+r*17)%11==0:f*=.86
                if (x//sw*13+r*29)%17==0:f*=1.18
                c=mul(c,f if L>34 else 1+(f-1)*.6);c=(c[0],c[1],min(255,int(c[2]*1.05)))
            elif k=='brass':
                up=not on0(x,y-1) or K[y-1][x] not in('brass',);dn=y+1<h and K[y+1][x]!='brass'
                if up:c=mix(c,(255,232,160),.55)
                elif dn:c=mul(c,.55)
                elif (x*3+y*5)%23<2:c=mul(c,.72)
                elif (x*5+y*2)%31==0:c=mix(c,(110,170,140),.5)
            elif k=='skin':
                if (x+y*2)%13==0 or (x*2-y)%29==0:c=mul(c,.7)
                elif (x*5+y*11)%37<2:c=mul(c,1.3)
            elif k=='ember':
                c=mix(c,(255,120,40),.25*((x*7+y*3)%5==0))
            p[x,y]=(*c,255)
    # rivets along every brass band
    n=0
    for y in range(3,h-3):
        for x in range(3,w-3):
            if (x*7+y*3)%19==0 and all(K[y+j][x+i]=='brass' for i in(-1,0,1,2) for j in(-1,0,1,2)):
                p[x,y]=(255,238,178,255);p[x+1,y]=(226,186,104,255);p[x,y+1]=(196,150,76,255);p[x+1,y+1]=(92,62,26,255);p[x+2,y+1]=(70,46,20,255);n+=1
    # light from above on everything that has the sky over it
    for x in range(w):
        for y in range(1,h):
            if on(x,y) and not on(x,y-1) and y+2<h:
                for j,t in((1,.34),(2,.16)):
                    if on(x,y+j) and K[y+j][x] in('iron','line','skin'):p[x,y+j]=(*mix(p[x,y+j][:3],(176,150,160),t),255)
    # old damage: long scratches across the plates
    d=ImageDraw.Draw(im)
    for _ in range(26):
        x,y=R.randrange(w),R.randrange(h)
        if K[y][x]!='iron':continue
        a=R.uniform(-.9,.9)+(1.57 if R.random()<.3 else 0);L=R.randrange(8,26)
        for i in range(L):
            X,Y=int(x+math.cos(a)*i),int(y+math.sin(a)*i)
            if on(X,Y) and K[Y][X]=='iron':p[X,Y]=(*mix(p[X,Y][:3],(190,186,196),.5),255);
            if on(X,Y+1) and K[Y+1][X]=='iron':p[X,Y+1]=(*mul(p[X,Y+1],.6),255)
    return im
POLY={'wingL':[(0,12),(50,12),(50,49),(44,55),(38,60),(35,63),(35,69),(24,79),(12,92),(0,92)],
 'wingR':[(143,12),(94,12),(94,49),(99,55),(105,60),(108,63),(108,67),(120,79),(132,92),(143,92)],
 'head':[(52,27),(91,27),(91,58),(87,64),(83,70),(77,77),(66,77),(61,70),(57,64),(52,58)],
 'armL':[(27,79),(49,79),(49,108),(57,110),(57,130),(27,130)],
 'armR':[(94,79),(112,79),(115,84),(114,96),(113,130),(86,130),(86,112),(94,108)]}
def cut(im,poly,sc):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon([(x*sc+sc//2,y*sc+sc//2) for x,y in poly],fill=255);o=Image.new('RGBA',im.size,(0,0,0,0));o.paste(im,(0,0),m);a=o.split()[3];o.putalpha(Image.composite(im.split()[3],Image.new('L',im.size,0),m));return o
def rauth():
    d=os.path.join(PX,'rauth');shutil.rmtree(d,ignore_errors=True);os.makedirs(d+'/anim');os.makedirs(d+'/rotations')
    s=load(SRC+'/rotations/south.png');q=s.load()
    for x,y in[(25,61),(25,63),(117,61),(118,61),(117,62),(118,62),(117,63),(118,63),(35,110)]:q[x,y]=(74,52,48,255) if y<100 else (0,0,0,0)
    big=detail(scale3(s));S=3
    L={k:cut(big,P,S) for k,P in POLY.items()}
    # two teeth either side of the chin; the left one is broken off short
    h=L['head'];g=ImageDraw.Draw(h)
    for x0,ln,broke in((195,15,1),(235,17,0),(207,8,0),(226,8,0)):
        y0=203 if x0 in(195,235) else 208;ln=8 if broke else ln
        for i in range(ln):
            w=max(1,round(5*(1-i/(ln if not broke else 18))*(1 if ln>8 or broke else .7)));g.line([(x0-w//2-1,y0+i),(x0+w//2+1,y0+i)],fill=(16,12,16,255));g.line([(x0-w//2,y0+i),(x0+w//2,y0+i)],fill=(226,214,190,255) if i<ln-2 else (178,158,132,255));h.putpixel((x0-w//2,y0+i),(250,244,226,255))
        if broke:g.line([(x0-3,y0+ln),(x0+1,y0+ln-2)],fill=(120,96,80,255));g.line([(x0+1,y0+ln-2),(x0+3,y0+ln)],fill=(120,96,80,255))
        else:g.point((x0,y0+ln),fill=(16,12,16,255))
    # the jaw comes away along the line of the mouth
    jaw=h.copy();jp=jaw.load();hp=h.load()
    for y in range(h.height):
        for x in range(h.width):
            line=207+int(abs(x-216)*-.28)+(3 if abs(x-216)<14 else 0)
            t=(x in range(188,243)) and y>=203 and hp[x,y][3] and (hp[x,y][0]>150 and hp[x,y][2]>110)
            if y<line or t:jp[x,y]=(0,0,0,0)
            elif abs(x-216)<46:hp[x,y]=(0,0,0,0)
    # what is left when the moving parts are taken off: their own shadow, so nothing shows through
    body=big.copy();b=body.load()
    for k in('head','armL','armR'):
        l=L[k].load()
        for y in range(big.height):
            for x in range(big.width):
                if l[x,y][3] and b[x,y][3] and not(k!='head' and y>116*S):b[x,y]=(*mul(b[x,y],.34),255)
                elif l[x,y][3] and k!='head':b[x,y]=(0,0,0,0)
    # the chimneys and the top of his head are above his shoulders: nothing behind those
    for y in range(0,50*S):
        for x in range(50*S,94*S):b[x,y]=(0,0,0,0)
    for k in('wingL','wingR'):
        l=L[k].load()
        for y in range(big.height):
            for x in range(big.width):
                if l[x,y][3]:b[x,y]=(0,0,0,0)
    for i,im in enumerate([body,L['wingL'],L['wingR'],h,jaw,L['armL'],L['armR']]):im.save(f'{d}/anim/attack_south_{i}.png')
    big.save(d+'/rotations/south.png');big.save(d+'/rotations/south-east.png');return 7
def small(im,k):
    """a smaller copy with whole pixels: enlarge smoothly, then take the commonest colour under each new pixel"""
    b=scale3(im);w,h=int(im.width*k),int(im.height*k);o=Image.new('RGBA',(w,h),(0,0,0,0));p=o.load();s=b.load();f=3/k
    for y in range(h):
        for x in range(w):
            C=[s[min(b.width-1,int((x+i/3+.16)*f)),min(b.height-1,int((y+j/3+.16)*f))] for i in range(3) for j in range(3)];a=[c for c in C if c[3]]
            if len(a)<5:continue
            a.sort(key=lambda c:c[0]+c[1]+c[2]);p[x,y]=(*a[len(a)//2 if a[-1][0]<200 else len(a)*2//3][:3],255)
    # one dark line round the outside
    q=o.copy().load()
    for y in range(h):
        for x in range(w):
            if q[x,y][3] and any(not(0<=x+i<w and 0<=y+j<h) or not q[x+i,y+j][3] for i,j in((1,0),(-1,0),(0,1),(0,-1))):p[x,y]=(20,14,16,255)
    return o
def scar(o,nm):
    """an old white cut down the shoulder"""
    p=o.load();b=o.getbbox()
    if 'south-east' in nm or nm=='south':
        x0=b[0]+int((b[2]-b[0])*(.50 if nm=='south' else .40));y0=b[1]+int((b[3]-b[1])*.42)
        for i in range(13):
            x,y=x0-9+i//2,y0+i
            for j,c in((0,(244,238,228)),(1,(150,92,82))):
                if 0<=x+j<o.width and y<o.height and p[x+j,y][3]:p[x+j,y]=(*c,255)
def drake(k=.62):
    d=os.path.join(PX,'drake');shutil.rmtree(d,ignore_errors=True);os.makedirs(d+'/anim');os.makedirs(d+'/rotations');n=0
    ramp=lambda t,R:R[max(0,min(len(R)-1,int(t*len(R))))]
    HIDE=[(44,34,36),(74,60,60),(108,92,88),(142,126,118),(178,164,152),(208,198,184)];BONE=[(92,74,58),(150,128,98),(206,188,150),(238,226,196)];WING=[(58,24,22),(96,38,30),(134,56,40),(166,78,54)]
    for f in sorted(glob.glob(SRC+'/rotations/*.png'))+sorted(glob.glob(SRC+'/anim/*.png')):
        rot='rotations' in f;nm=os.path.basename(f)[:-4]
        if rot and nm not in('south','south-east','north-east','north','east') or 'idle_south_' in nm:continue
        im=load(f);p=im.load();p0=im.copy().load();cx=im.width/2;top=im.getbbox()[1];se='south-east' in nm;so=nm=='south';off=(im.width-144)//2
        # he has no grate: the same place on this one is belly, banded like a lizard's
        chest=lambda x,y:(se and 76<=x-off<111 and 76<=y-off-(0 if rot else 0)<112) or (so and 53<=x<=91 and 77<=y<=111)
        for y in range(im.height):
            for x in range(im.width):
                c=p[x,y]
                if not c[3]:continue
                k0=kind(c);v=max(c[:3])/255
                if chest(x,y) and (k0 in('fire','skin','ember') or k0=='line' and any(kind(p0[x+i,y])=='fire' for i in(-3,-2,-1,1,2,3))):
                    b=(y-off+(x-off)//9)%6;u=ramp((v-.2)/.75,[1,2,2]) if k0!='line' else 1;p[x,y]=(*[(98,70,58),(150,114,86),(192,158,118)][0 if b==0 else min(2,u+(b==1))],255);continue
                if k0=='iron':r=ramp((v-.12)/.34,HIDE)
                elif k0=='brass':r=ramp((v-.3)/.5,BONE)
                elif k0=='skin':r=ramp((v-.13)/.3,WING)
                elif k0=='ember':r=ramp((v-.3)/.5,[(120,34,20),(170,58,30),(210,92,48)])
                else:continue
                p[x,y]=(*r,255)
        o=small(im,k);scar(o,nm);o.save(os.path.join(d,'rotations' if rot else 'anim',nm+'.png'));n+=1
    return n
def beetle():
    """a furnace beetle: the brass one from the Seam, gone black in the heat, with a rivet held up over its back"""
    d=os.path.join(PX,'fbeetle');shutil.rmtree(d,ignore_errors=True);n=0
    for f in sorted(glob.glob(PX+'/gearmite/rotations/*.png'))+sorted(glob.glob(PX+'/gearmite/anim/*.png')):
        im=load(f);p=im.load();rot='rotations' in f
        for y in range(im.height):
            for x in range(im.width):
                c=p[x,y]
                if not c[3]:continue
                r,g,b=c[:3];h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
                if v<.14:continue
                R=[(30,22,28),(52,40,46),(82,64,68),(120,94,92),(176,140,124)] if not(s>.62 and v>.78) else [(200,72,24),(255,132,48),(255,206,110)]
                p[x,y]=(*R[min(len(R)-1,int((v-.14)/.86*len(R)))],255)
        o=Image.new('RGBA',(im.width+16,im.height+16),(0,0,0,0));o.paste(im,(8,8));q=os.path.join(d,'rotations' if rot else 'anim',os.path.basename(f));os.makedirs(os.path.dirname(q),exist_ok=True)
        bb=o.getbbox();cx=(bb[0]+bb[2])//2;t=bb[1]-5
        if not os.path.basename(f).startswith('attack'):
            for i,(w,c) in enumerate([(3,(226,190,120)),(4,(250,222,150)),(4,(186,140,72)),(1,(210,170,98)),(1,(170,124,62)),(1,(130,92,44)),(1,(110,76,36))]):
                for x in range(-w-1,w+1):
                    if 0<=t+i<o.height:o.putpixel((cx+x,t+i),(*((24,16,16) if x in(-w-1,w) else c),255))
        o.save(q);n+=1
    return n
SIT=['potboy','potgirl','wagea','tgran','minera','debtor2','fathera','carer','clerk','tmum','oldpilot','peggirl','villager2','queuer','roadwoman','sailora','hema','stonemonk','lunchman','bootgirl']
def stone(c,x,y):
    r,g,b=c[:3];v=(r*.35+g*.5+b*.15)/255;R=[(40,38,46),(66,63,72),(94,90,98),(124,119,124),(154,149,150),(186,181,176),(214,209,200)];t=v**.8*1.08*len(R);i=int(max(0,min(len(R)-1,t)))
    if (x*7+y*11)%29==0:i=max(0,i-1)
    return R[i]
def sitters():
    """the people in his chairs, all of them stone. attack_south: from in front; attack_south-east: turned; attack_north: from behind"""
    d=os.path.join(PX,'sitters');shutil.rmtree(d,ignore_errors=True);os.makedirs(d+'/anim');os.makedirs(d+'/rotations');n=0
    for vi,view in enumerate(('south','south-east','north')):
        for i,c in enumerate(SIT):
            f=f'{PX}/{c}/rotations/{view}.png'
            if not os.path.exists(f):f=f'{PX}/{c}/rotations/'+{'south':'south-east','north':'north-east'}.get(view,view)+'.png'
            im=load(f);b=im.getbbox();im=im.crop(b);w,h=im.size;s=im.load();small_=i<2 or h<30;hip=int(h*(.64 if h>30 else .68));lap=4;sh=7;W,H=64,72;o=Image.new('RGBA',(W,H),(0,0,0,0));p=o.load();cx=W//2;fy=H-4
            # which column the body stands on: the middle of the feet
            fx=[x for x in range(w) for y in range(h-4,h) if s[x,y][3]];mid=(min(fx)+max(fx))//2 if fx else w//2;top=fy-sh-lap-hip;seg=[x for x in range(w) if s[x,hip-1][3]];l,r=max(min(seg),mid-7),min(max(seg),mid+7)
            for y in range(hip):
                for x in range(w):
                    if s[x,y][3]:
                        X=cx+x-mid
                        if 0<=X<W and top+y>=0:p[X,top+y]=(*stone(s[x,y],x,y),255)
            if view!='north':
                dx=3 if view=='south-east' else 0
                for j in range(lap):
                    for x in range(l,r+1):
                        g=x==(l+r)//2;X=cx+x-mid+(dx*(j+1)//lap);p[X,fy-sh-lap+j]=(*((66,63,72) if g or x in(l,r) else (176,171,166) if j<2 else (140,135,137)),255)
                for j in range(sh):
                    for x in range(l,r+1):
                        g=abs(x-(l+r)/2)<1.2;X=cx+x-mid+dx
                        if g:continue
                        p[X,fy-sh+j]=(*((40,38,46) if x in(l,r) or j==sh-1 else (110,105,112) if (x-l)<(r-l)/2 else (92,88,96)),255)
            # ash where it would settle, a crack or two
            R=random.Random(i*7+vi)
            for x in range(W):
                for y in range(1,H):
                    if p[x,y][3] and not p[x,y-1][3]:
                        if R.random()<.7:p[x,y]=(206,198,192,255)
                        break
            x,y=cx+R.randrange(-5,5),top+int(hip*.45)
            for _ in range(9):
                if 0<=x<W and p[x,y][3]:p[x,y]=(48,45,54,255)
                x+=R.choice((-1,0,1));y+=1
            if i==0 and view!='north':        # somebody has put spectacles on a child
                ey=top+int(hip*.5);ex=cx+(2 if view=='south-east' else 0)
                for q in(-4,1):
                    for a,c2 in(((0,0),0),((1,0),0),((2,0),0),((0,1),0),((2,1),0),((0,2),0),((1,2),0),((2,2),0),((1,1),1)):p[ex+q+a[0],ey+a[1]]=((240,196,96,255),(214,236,244,255))[c2]
                p[ex-1,ey+1]=p[ex,ey+1]=(240,196,96,255)
            o.save(f'{d}/anim/attack_{view}_{i}.png');n+=1
            if i==0:o.save(f'{d}/rotations/{view}.png')
    return n
if __name__=='__main__':
    for c in sys.argv[1:] or('rauth','drake','fbeetle','sitters'):print(c,{'rauth':rauth,'drake':drake,'fbeetle':beetle,'sitters':sitters}[c]())
