# a contact sheet of a test's pictures: python3 cam_sheet.py <prefix> [first] [count] [columns]
import sys,glob,re
from PIL import Image
p=sys.argv[1];a=int(sys.argv[2]) if len(sys.argv)>2 else 0;n=int(sys.argv[3]) if len(sys.argv)>3 else 6;c=int(sys.argv[4]) if len(sys.argv)>4 else 2
f=sorted(glob.glob('cam/'+p+'_*.png'),key=lambda s:int(re.search(r'_(\d+)_[^_/]*\.png$',s).group(1)))[a:a+n]
I=[Image.open(x).convert('RGB') for x in f];w,h=I[0].size;k=960/w if w>h else 480/w;w,h=int(w*k),int(h*k)
W=Image.new('RGB',(w*c,h*((len(I)+c-1)//c)))
for i,x in enumerate(I):W.paste(x.resize((w,h)),((i%c)*w,(i//c)*h))
W.save('cam/sheet.png');print([x.split('/')[-1] for x in f])
