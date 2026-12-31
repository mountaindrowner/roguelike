# How much of the world is a plain box? Reads tools/check/cam/shape.json (from tools/check/shape_data.js).
#  fill   how much of its own bounding rectangle the floor covers, furniture and buildings counted as floor (1 = a perfect rectangle)
#  areas  separate open spaces, joined only by something narrow (outdoors under 5 tiles, indoors under 3)
#  loops  ways round something big (a hole of 12 tiles or more in the floor)
#  drop   difference between the highest and lowest floor, in tiles
import json,os
import numpy as np
from scipy import ndimage as nd
R=os.path.dirname(os.path.abspath(__file__));D=json.load(open(R+'/check/cam/shape.json'));out=[]
for m in D:
    w=np.array([[int(c) for c in r] for r in m['walk']])>0;raw=w;h2=nd.binary_fill_holes(nd.binary_closing(np.pad(w,3),np.ones((3,3)))[3:-3,3:-3]|w)
    core=nd.binary_opening(np.pad(h2,2),np.ones((3,3)))[2:-2,2:-2];ys,xs=np.where(core);bh,bw=np.ptp(ys)+1,np.ptp(xs)+1;fill=core.sum()/(bh*bw)
    holes,n=nd.label(h2&~nd.binary_closing(np.pad(w,2),np.ones((2,2)))[2:-2,2:-2]);loops=sum((holes==k).sum()>=12 for k in range(1,n+1))
    k=3 if m['indoor'] else 5;er=nd.binary_erosion(np.pad(h2,2),np.ones((k,k)))[2:-2,2:-2];l,n=nd.label(er);areas=sum((l==i).sum()>=(3 if m['indoor'] else 8) for i in range(1,n+1))
    hs=[v for r in (m['h'] or []) for v in r if v is not None];drop=round((max(hs)-min(hs))/12,1) if hs else 0
    out.append(dict(id=m['id'],n=m['n'],indoor=m['indoor'],bw=int(bw),bh=int(bh),floor=int(raw.sum()),fill=round(float(fill),2),areas=int(areas),loops=int(loops),drop=drop,ex=len({e[2] for e in m['exits']})))
json.dump(out,open(R+'/check/cam/shape_out.json','w'))
for o in sorted(out,key=lambda o:(o['indoor'],-o['fill'])):print('%-11s %-22s %s %2dx%-2d floor %4d fill %.2f areas %d loops %d drop %4.1f exits %d'%(o['id'],o['n'],'in ' if o['indoor'] else 'out',o['bw'],o['bh'],o['floor'],o['fill'],o['areas'],o['loops'],o['drop'],o['ex']))

# ---- read by eye with the numbers beside it: a plain box / a box with something done to it / a shape of its own
ROOMS='hall inn millhouse nellhouse tobinshop millfloor clockroom ashhouse culvert laundry mess sorting rimeschool rimedry frostbell dispatch abbey replies hhkitch hhrooms hhair embaths anvilr sunk#1 sunk#2 sunk#3'.split()
SOME='sunk#1 hhrooms abbey mess hhair anvilr heartfall bellows rimehollow ferrymoor seam wolfgate rowcross'.split()
OWN='town road hall inn millhouse nellhouse tobinshop millfloor clockroom ashhouse culvert laundry sorting rimeschool rimedry frostbell dispatch replies hhkitch embaths sunk#2 sunk#3 crlip stair roots reedcuts hollow landing hhearth hhledge hushpine crpath'.split()
O={o['id']:o for o in out};M={m['id']:m for m in D};G=[('A plain box',[i for i in O if i not in SOME+OWN],(226,92,72)),('A box with something done to it',SOME,(238,190,92)),('A shape of its own',OWN,(112,190,150))]
assert sum(len(g[1]) for g in G)==len(O)
for t,ids,_ in G:
    r=[i for i in ids if i in ROOMS];print('%-34s %2d of %d (%d%%)   rooms %d of %d   outdoors and caverns %d of %d'%(t,len(ids),len(O),round(100*len(ids)/len(O)),len(r),len(ROOMS),len(ids)-len(r),len(O)-len(ROOMS)))
print('same 12x7 room:',[o['n'] for o in out if o['id'] in ROOMS and (o['bw'],o['bh'])==(12,7)]);print('floor goes up or down:',[o['n'] for o in out if o['drop']>0])
from PIL import Image,ImageDraw,ImageFont
import glob
F=lambda s:ImageFont.truetype(next(iter(glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf',recursive=True))),s)
S=5;W=2000;im=Image.new('RGB',(W,4000),(24,36,48));d=ImageDraw.Draw(im);y=30
for t,ids,c in G:
    d.text((40,y),f'{t}: {len(ids)} of {len(O)} ({round(100*len(ids)/len(O))}%)',font=F(34),fill=c);y+=64;x=40;row=0
    for i in sorted(ids,key=lambda i:(i in ROOMS,-M[i]['H'],-M[i]['W'])):
        m=M[i];w=np.array([[int(v) for v in r] for r in m['walk']])>0;ys,xs=np.where(w);w=w[ys.min():ys.max()+1,xs.min():xs.max()+1];cw=max(w.shape[1]*S,int(d.textlength(O[i]['n'],font=F(15))))
        if x+cw>W-40:x=40;y+=row+34;row=0
        for yy,xx in zip(*np.where(w)):d.rectangle((x+xx*S,y+yy*S,x+xx*S+S-1,y+yy*S+S-1),fill=c)
        d.text((x,y+w.shape[0]*S+4),O[i]['n'],font=F(15),fill=(230,226,214));x+=cw+34;row=max(row,w.shape[0]*S+24)
    y+=row+60
im.crop((0,0,W,y)).save(R+'/check/cam/shapes.png')
