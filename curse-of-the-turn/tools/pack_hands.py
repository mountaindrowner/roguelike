#!/usr/bin/env python3
"""Pack the prologue's hands (art/px_hands/*.png) into px/lthands.png and print where each one sits.

An arm must run off the edge of its panel, so each is carried on past its cut by a mirrored strip of itself.
Paste the printed line into LH_AT in src/97c_lasthand.js: x, y, w, h, and how far the picture starts from the left.
"""
import os
from PIL import Image,ImageOps
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));A=os.path.join(ROOT,'art','px_hands')
L=lambda n:Image.open(os.path.join(A,n+'.png')).convert('RGBA')
T={}
for n in('hero_open','hero_shut'):
    i=L(n);e=30;c=Image.new('RGBA',(i.width+e,i.height));c.paste(ImageOps.mirror(i.crop((0,0,e,i.height))),(0,0));c.paste(i,(e,0));b=c.getbbox();T[n]=(c.crop((0,0,b[2],i.height)),-e)
for n in('grell','tobin','ashlow'):
    i=L(n);b=i.getbbox();e=60;c=Image.new('RGBA',(i.width+e,i.height));c.paste(i,(0,0));c.paste(ImageOps.mirror(i.crop((i.width-e,0,i.width,i.height))),(i.width,0));T[n]=(c.crop((b[0],0,c.width,i.height)),0)
for n in('light_open','light_shut'):T[n]=(L(n),0)
W=520;x=y=sh=0;at={}
for n,(i,o) in T.items():
    if x+i.width>W:x=0;y+=sh+1;sh=0
    at[n]=(x,y,i.width,i.height,o);x+=i.width+1;sh=max(sh,i.height)
S=Image.new('RGBA',(W,y+sh))
for n,(i,o) in T.items():S.paste(i,at[n][:2])
S.putalpha(S.split()[3].point(lambda v:255 if v>=128 else 0))
S=S.quantize(200,method=Image.Quantize.FASTOCTREE,dither=0) if S.getcolors(256) is None else S
p=os.path.join(ROOT,'px','lthands.png');S.save(p,optimize=True)
print('const LH_AT={'+','.join(f"{n}:{list(v)}".replace(' ','') for n,v in at.items())+'};',os.path.getsize(p),'bytes')
