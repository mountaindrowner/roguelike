#!/usr/bin/env python3
"""Assemble index.html for The Curse of the Turn.
The pixel art is shared with goblin-town: the sprite core comes from goblin-town/index.html,
the kit and ground textures from goblin-town/gallery.src.html. Game code lives in src/*.js
(concatenated in name order) and the page shell in src/shell.html."""
import pathlib
here = pathlib.Path(__file__).parent
gt = here.parent / 'goblin-town'
idx = (gt / 'index.html').read_text()
core = idx[idx.index('// ---------- helpers ----------'):idx.index('// ---------- world ----------')]
core += "\nfunction segD(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=((px-x1)*dx+(py-y1)*dy)/l;t=clamp(t,0,1);return Math.hypot(x1+t*dx-px,y1+t*dy-py)}\n"
gal = (gt / 'gallery.src.html').read_text()
kit = gal[gal.index('const E=(P,cx,cy'):gal.index('// ===== registry =====')]
ground = gal[gal.index('// ===== ground ====='):gal.index('// ===== render =====')]
game = '\n'.join(p.read_text() for p in sorted((here / 'src').glob('*.js')))
shell = (here / 'src' / 'shell.html').read_text()
out = shell.replace('/*SPRITES*/', core).replace('/*KIT*/', kit).replace('/*GROUND*/', ground).replace('/*GAME*/', game)
(here / 'index.html').write_text(out)
print('built index.html', len(out), 'bytes')
