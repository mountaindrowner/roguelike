import sys
from PIL import Image
# python3 rm_sheet.py out cols a b c ... : pictures from cam/ side by side
out,c=sys.argv[1],int(sys.argv[2]);n=sys.argv[3:];w=1600//c;h=w*9//16
im=Image.new('RGB',(1600,h*-(-len(n)//c)))
for i,k in enumerate(n):im.paste(Image.open(f'cam/rm_{k}.png').convert('RGB').resize((w,h)),(i%c*w,i//c*h))
im.save(f'cam/{out}.png')
