import sys
from PIL import Image
o=sys.argv[1];f=sys.argv[2:];c=2;W,H=800,450
im=Image.new('RGB',(W*c,H*((len(f)+c-1)//c)))
for i,k in enumerate(f):im.paste(Image.open(k).convert('RGB').resize((W,H)),((i%c)*W,(i//c)*H))
im.save(o)
