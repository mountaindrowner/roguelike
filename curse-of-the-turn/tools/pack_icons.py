# Packs the chosen PixelLab icons into src/80a_icodata.js.
# tools/icons/list.txt: glyph|key|prompt ; picks.json: key -> chosen variant ; raw variants in RAW/<key>_NN.png
import json,base64,io,sys
from PIL import Image
RAW=sys.argv[1] if len(sys.argv)>1 else 'raw'
L=[l.split('|') for l in open('tools/icons/list.txt',encoding='utf8').read().strip().split('\n')];p=json.load(open('tools/icons/picks.json'))
C=16;A=Image.new('RGBA',(C*32,((len(L)+C-1)//C)*32),(0,0,0,0))
for i,(e,k,_) in enumerate(L):A.alpha_composite(Image.open(f'{RAW}/{k}_{p[k]:02d}.png').convert('RGBA'),((i%C)*32,(i//C)*32))
A.save('tools/icons/atlas.png',optimize=True);b=io.BytesIO();A.save(b,'PNG',optimize=True)
open('src/80a_icodata.js','w',encoding='utf8').write("// pixel icon atlas (PixelLab, 32px cells), made by tools/pack_icons.py\nconst ICO_COLS=%d;const ICO_KEYS=%s;\nconst ICO_SRC='data:image/png;base64,%s';\n"%(C,json.dumps([e for e,_,_ in L],ensure_ascii=False),base64.b64encode(b.getvalue()).decode()))
