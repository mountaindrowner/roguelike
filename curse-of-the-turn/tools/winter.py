#!/usr/bin/env python3
"""The two small things that live in the northern snow, redrawn from our own finished creatures with no PixelLab calls.

 frostbat : the cave bat, gone white, with ice along the leading edge of the wings.
 drift    : the bog slime as a heap of snow that gets up: a blue shade below, a crust on top, two dark eyes.
   python3 tools/winter.py      (then: python3 tools/pack_px.py)
"""
import os,glob,colorsys
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));PX=os.path.join(ROOT,'art','px')
H=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4))
def ramp(R,t):
    t=max(0,min(.999,t))*len(R);return H(R[int(t)])
RAMP={'frostbat':['10162c','2c3c66','54709c','86a4c8','b8d0e6','e6f2fc'],'drift':['16203c','4c6490','7890b8','a4bcd8','ccdcee','eaf2fa','ffffff']}
def make(src,dst):
    n=0;R=RAMP[dst]
    for f in glob.glob(f'{PX}/{src}/**/*',recursive=True):
        o=f.replace(f'{PX}/{src}',f'{PX}/{dst}')
        if os.path.isdir(f):os.makedirs(o,exist_ok=True);continue
        os.makedirs(os.path.dirname(o),exist_ok=True)
        if not f.endswith('.png'):open(o,'wb').write(open(f,'rb').read());continue
        im=Image.open(f).convert('RGBA');p=im.load();w,h=im.size;on=lambda x,y:0<=x<w and 0<=y<h and p[x,y][3]>127
        L={}
        for y in range(h):
            for x in range(w):
                if p[x,y][3]>127:
                    r,g,b,_=p[x,y];hh,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255);L[x,y]=(.3*r+.59*g+.11*b)/255,hh,s,v
        vs=sorted(v[0] for v in L.values());lo,hi=vs[len(vs)//20],vs[-max(1,len(vs)//14)]
        bb=im.getbbox()
        for(x,y),(l,hh,s,v) in L.items():
            if src=='bat' and(hh<.06 or hh>.95) and s>.6 and v>.5:continue          # its eyes stay as they are
            t=(l-lo)/max(.01,hi-lo);c=ramp(R,t*.92 if dst=='frostbat' else .1+t*.8)
            edge=not(on(x,y-1))
            if dst=='drift':
                u=(y-bb[1])/max(1,bb[3]-bb[1])
                if l>.14 and not edge:c=ramp(R,.1+t*.72+(.5-u)*.34)
                if edge or(not on(x,y-2) and (x*7+y)%3):c=H('ffffff') if u<.55 else H('dce8f6')
            elif not on(x,y-2) and l>.1:c=H('f4fbff')
            p[x,y]=(*c,255)
        im.save(o);n+=1
    return n
if __name__=='__main__':print('frostbat',make('bat','frostbat'),'drift',make('slime','drift'))
