# any pictures, side by side: python3 sheet4.py out.png a.png b.png ..  (env C=columns W=width of each)
import sys,os
from PIL import Image
I=[Image.open(x).convert('RGB') for x in sys.argv[2:]];c=int(os.environ.get('C',2));W=int(os.environ.get('W',960));H=max(round(i.height*W/i.width) for i in I)
S=Image.new('RGB',(W*min(c,len(I)),H*-(-len(I)//c)))
for n,i in enumerate(I):S.paste(i.resize((W,round(i.height*W/i.width)),Image.LANCZOS),(n%c*W,n//c*H))
S.save(sys.argv[1])
