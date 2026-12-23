#!/usr/bin/env python3
"""The library page: library/index.html (written by hand) shows everything the game's kit can build.
This packs the few game files it needs into library/kit.js, so the page always draws with the game's own code."""
import pathlib,re,base64,io
from PIL import Image
here=pathlib.Path(__file__).parent.parent;gt=here.parent/'goblin-town'
idx=(gt/'index.html').read_text();gal=(gt/'gallery.src.html').read_text();cut=lambda s,a,b:s[s.index(a):s.index(b)]
pre=cut(idx,'// ---------- helpers ----------','// ---------- world ----------')+"\nfunction segD(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=((px-x1)*dx+(py-y1)*dy)/l;t=clamp(t,0,1);return Math.hypot(x1+t*dx-px,y1+t*dy-py)}\n"+cut(gal,'const E=(P,cx,cy','// ===== registry =====')+cut(gal,'// ===== ground =====','// ===== render =====')
FILES='00_sound 02_sprites 10_core 30_world 60_interact 65_dialog 69_rows 70_maps 72b_wprops 89_lived 89a_depth 89b_assets 89f_trees 90a_gx 90b_cam3d 90c_bld3d 90d_road3d 90f_props3d 90h_kit 90i_kitprops 90j_green 90k_sacred'.split()
stub="const ICO_COLS=16,ICO_KEYS=[],ICO_SRC='',ICO='';const PXD={};\n"  # the page shows no icons and no people
src=(here/'src'/'03a_pxdata.js').read_text();who='fighter'  # someone to stand beside the models, for size
at=src.index('"%s":{'%who);x,y,w,h=map(int,re.search(r'"rot\|s":\[\[(\d+),(\d+),(\d+),(\d+)',src[at:]).groups())
b=io.BytesIO();Image.open(here/'px'/(who+'.png')).convert('RGBA').crop((x,y,x+w,y+h)).save(b,'PNG',optimize=True)
out=pre+stub+'\n'.join((here/'src'/(f+'.js')).read_text() for f in FILES)+"\nconst KTMAN='data:image/png;base64,"+base64.b64encode(b.getvalue()).decode()+"';\n"
(here/'library'/'kit.js').write_text(out);print('library/kit.js',len(out)//1024,'KB; person',who,w,h)
