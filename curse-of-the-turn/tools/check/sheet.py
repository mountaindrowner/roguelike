# python3 tools/check/sheet.py out.png prefix name name ...   (six to a sheet, half size)
import sys
from PIL import Image
o,p,L=sys.argv[1],sys.argv[2],sys.argv[3:]
S=Image.new('RGB',(1920,540*((len(L)+1)//2)))
for k,i in enumerate(L):
    try:S.paste(Image.open('cam/%s_%s.png'%(p,i)).convert('RGB').resize((960,540)),(k%2*960,k//2*540))
    except Exception as e:print(i,e)
S.save('cam/'+o)
