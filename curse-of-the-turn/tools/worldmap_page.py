# The map of everything built: world_map.png lit where there is something to walk in, and a plan of each region.
# Pictures come from tools/check/worldmap_shots.js. Writes dist/worldpage/.
import json,os,re
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CAM=R+'/tools/check/cam/';OUT=R+'/dist/worldpage/';os.makedirs(OUT+'p',exist_ok=True)
D={m['id']:m for m in json.load(open(CAM+'wm.json'))};A={}
for i in D:
    f=CAM+'wm_'+i+'.jpg'
    if not os.path.exists(f):print('no picture',i);continue
    im=Image.open(f).convert('RGB')
    if i=='capwood':im=im.crop((360,150,985,660))
    k=im.width/1280;x0,y1=int(1120*k),int(120*k);sp=im.crop((x0-(im.width-x0),0,x0,y1)).transpose(Image.FLIP_LEFT_RIGHT)# the little map in the corner
    if i!='capwood' and np.asarray(sp.convert('L')).std()<14:im.paste(sp,(x0,0))
    g=np.asarray(im.convert('L')).astype(float)
    e=ndimage.uniform_filter(np.hypot(ndimage.sobel(g,0),ndimage.sobel(g,1)),21);m=e>max(9,e.max()*.09)
    lab,n=ndimage.label(m);sz=ndimage.sum(m,lab,range(1,n+1));k=np.argmax(sz)+1;ys,xs=np.where(lab==k)
    if i!='capwood':im=im.crop((max(0,xs.min()-14),max(0,ys.min()-14),min(im.width,xs.max()+14),min(im.height,ys.max()+14)))
    a=np.asarray(im).astype(float)/255;p=np.percentile(a.max(2),93);a=np.clip(a*min(1.9,max(1,.82/p)),0,1)
    im=Image.fromarray((a**.86*255).astype(np.uint8));w=900 if not D[i]['indoor'] else 560;im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS);im.save(OUT+'p/'+i.replace('#','')+'.jpg',quality=84);A[i.replace('#','')]=round(im.height/im.width,3)
Image.open(R+'/world_map.png').convert('RGB').save(OUT+'map.jpg',quality=88)
t=open(R+'/tools/worldpage/index.html').read()
names={i.replace('#',''):m['n'] for i,m in D.items()}
open(OUT+'index.html','w').write(t.replace('/*DATA*/','const A='+json.dumps(A)+',N='+json.dumps(names)+',COUNT='+str(len(A))+';'))
print(len(A),'places')
