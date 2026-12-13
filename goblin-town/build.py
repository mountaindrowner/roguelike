#!/usr/bin/env python3
"""Assemble gallery.html, world.html and dungeon.html from their .src.html templates.
Shared sprite code comes from index.html (helpers -> world marker) and the kit/ground
sections of gallery.src.html."""
import pathlib
here = pathlib.Path(__file__).parent
idx = (here / 'index.html').read_text()
core = idx[idx.index('// ---------- helpers ----------'):idx.index('// ---------- world ----------')]
core += "\nfunction segD(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=((px-x1)*dx+(py-y1)*dy)/l;t=clamp(t,0,1);return Math.hypot(x1+t*dx-px,y1+t*dy-py)}\n"
gal = (here / 'gallery.src.html').read_text()
kit_start = gal.index('const E=(P,cx,cy')
kit = gal[kit_start:gal.index('// ===== registry =====')]
ground = gal[gal.index('// ===== ground ====='):gal.index('// ===== render =====')]
(here / 'gallery.html').write_text(gal.replace('/*SPRITES*/', core))
w = (here / 'world.src.html').read_text()
(here / 'world.html').write_text(w.replace('/*SPRITES*/', core).replace('/*KIT*/', kit).replace('/*GROUND*/', ground))
d = (here / 'dungeon.src.html').read_text()
dungeon = d.replace('/*SPRITES*/', core).replace('/*KIT*/', kit).replace('/*GROUND*/', ground)
(here / 'dungeon.html').write_text(dungeon)
(here.parent / 'mini-rogue' / 'index.html').write_text(dungeon)
print('built gallery.html, world.html, dungeon.html (+ mini-rogue/index.html)')
