#!/usr/bin/env python3
"""The Rot Below for the new fights: two floors made by hand, always the same. Writes src/72d_rot.js.

Nothing in it is straight. It is a thing that grew: a mouth, a gut that winds, a stomach round a root, and at the bottom a heart.
Uses the floor tools and the checks in cellar.py. Glyphs: . soft floor  ~ grey water  T rotcap (lit)  q pink cap (lit)  P pod  m small caps  b bones
"""
import json, os
import cellar as C
OUT = os.path.join(os.path.dirname(C.OUT), '72d_rot.js')
def at(f, d):  # what the checks call solid is written in the cellar's letters, so lend them for a moment
    swap = {'T': 'l', 'q': 'k', 'P': 'x', 'm': 'r', 'b': 'r'}; keep = [r[:] for r in f.g]
    f.g = [[swap.get(c, c) for c in r] for r in f.g]; C.check(f, d); f.g = keep

def soft():  # 1. the soft floor: a mouth, a gut round the back of a great root, and a pool it all drains to
    f = C.F(40, 32)
    f.round(7, 8, 4.6, 3.6); f.round(12, 11, 4.2, 2.8)                       # the mouth
    f.round(20, 13, 9.4, 6.6); f.round(20.5, 12.6, 3.2, 2.1, '#')            # the stomach, and the root it grew round
    f.round(30, 9, 3.6, 2.6); f.round(33.5, 7.4, 3.6, 2.8)                   # a pocket, up and to the right
    f.round(12, 20, 4, 3.4); f.round(8.5, 24, 4.6, 3.6); f.round(16, 26, 5.4, 2.8)   # the gut, going round
    f.round(25, 25, 6.6, 4.2); f.round(33, 24, 4, 3)                         # where it drains
    f.round(25, 27.4, 3.4, 1.3, '~')
    f.put('T', (4, 7), (13, 9), (17, 17), (28, 14), (7, 22), (22, 22), (35, 22)); f.put('q', (10, 6), (25, 8), (31, 6), (13, 27), (30, 27))
    f.put('P', (14, 14), (5, 25), (28, 22)); f.put('m', (9, 9), (22, 17), (11, 22), (18, 25), (32, 25), (34, 9)); f.put('b', (16, 10), (23, 23))
    return f, dict(n='The soft floor', start=(6, 9), stairs=(33, 23), chest=(34, 7),
      packs=[[('slime', 15, 12), ('spore', 17, 9), ('slime', 15, 15)], [('bat', 25, 13), ('bat', 26, 11), ('spore', 26, 15)], [('mslime', 9, 24), ('mslime', 10, 25), ('slime', 8, 26), ('spore', 12, 21)], [('spore', 24, 24, 1), ('slime', 22, 25), ('bat', 27, 24)]])

def heart():  # 2. the heart: a long throat going up, a bulge either side of it, and the room she fills
    f = C.F(36, 36)
    f.round(17, 31, 4.4, 2.8); f.round(15, 27, 3, 3.4); f.round(17, 22.5, 3.2, 3.6); f.round(9.5, 23, 4.6, 3); f.round(25, 24, 4.8, 3.2); f.round(20.5, 23.5, 3, 2)
    f.round(18, 17.5, 3, 3.4); f.round(18, 10, 12, 6.2); f.round(6.6, 12, 3.2, 2.6); f.round(29.4, 12, 3.2, 2.6)
    f.round(10, 7.4, 2.2, 1.2, '~'); f.round(26, 7.4, 2.2, 1.2, '~')
    f.put('T', (14, 31), (21, 30), (13, 25), (7, 22), (27, 26), (9, 11), (27, 11), (14, 5), (22, 5)); f.put('q', (28, 23), (16, 14), (20, 14), (6, 13), (30, 13))
    f.put('P', (12, 8), (24, 8), (8, 24)); f.put('m', (16, 29), (18, 24), (24, 25), (12, 12), (23, 12), (18, 16)); f.put('b', (26, 23), (15, 22))
    return f, dict(n='The heart of it', start=(17, 32), stairs=(18, 12), chest=(18, 5),
      packs=[[('spore', 9, 22), ('spore', 11, 24), ('slime', 10, 23)], [('slime', 24, 23), ('mslime', 25, 25), ('bat', 23, 24), ('spore', 27, 24)]], boss=(18, 8))

if __name__ == '__main__':
    out = []
    for fn in (soft, heart):
        f, d = fn(); rows = [''.join(r) for r in f.g]
        print(d['n']); print('\n'.join('%2d %s' % (i, r) for i, r in enumerate(rows)))
        at(f, d); d['rows'] = rows; out.append(d)
    open(OUT, 'w').write('// Written by tools/rot.py: the Rot Below for the new fights. Do not edit by hand.\nconst BTROT=[\n' + ',\n'.join(json.dumps(d) for d in out) + '];\n')
    print('written', OUT)
