#!/usr/bin/env python3
"""The Mill Cellar for the new fights: three floors made by hand, always the same. Writes src/72c_cellar.js.

Each floor is a list of shapes cut out of the rock (boxes, rounds, slants), then furniture, then who lives there.
It fails if anything cannot be reached, or if any way through is less than three tiles wide: he has friends behind him,
and a near wall always hides a little of the floor in front of it.
Glyphs: . floor  # wall or pillar  ~ water  _ planks  x crate  r rubble  k sacks  M millstone  g gears  b bones  l candle
"""
import json, os
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', '72c_cellar.js')

class F:
    def __init__(s, w, h): s.w, s.h, s.g = w, h, [['#'] * w for _ in range(h)]; s.keep = {}
    def box(s, x0, y0, x1, y1, c='.'):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1): s.g[y][x] = c
    def round(s, cx, cy, rx, ry, c='.'):
        for y in range(s.h):
            for x in range(s.w):
                if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1: s.g[y][x] = c
    def cut(s, x, y, n, dx, dy):  # fill a corner back in, stepped: the corner tile and the way into the room from it
        for i in range(n):
            for j in range(n - i): s.g[y + dy * i][x + dx * j] = '#'
    def put(s, c, *at):
        if not s.keep: smooth(s); s.keep[1] = 1
        for x, y in at: assert s.g[y][x] in '.#~', (c, x, y, s.g[y][x]); s.g[y][x] = c

def grain():  # 1. the grain store: a round landing, a long crooked hall, a low store round the corner, and a closet
    f = F(38, 30)
    f.round(29, 10, 6.4, 4.6); f.box(19, 9, 25, 12)                       # the landing, and the arch out of it
    f.box(5, 7, 20, 12); f.box(8, 5, 14, 7); f.cut(5, 7, 2, 1, 1); f.cut(5, 12, 2, 1, -1); f.cut(20, 7, 2, -1, 1)
    f.box(8, 12, 12, 20); f.box(6, 19, 20, 25); f.cut(6, 25, 3, 1, -1); f.cut(20, 19, 2, -1, 1)   # down, and round
    f.box(20, 21, 24, 24); f.round(26, 22.5, 4.4, 3.2)                    # the stair's own round
    f.box(28, 14, 31, 17); f.round(31, 18.5, 3.6, 2.6)                    # the closet off the landing
    f.put('#', (11, 9), (16, 9), (13, 22))
    f.put('k', (9, 5), (10, 5), (33, 8), (7, 21)); f.put('l', (25, 8), (18, 7), (14, 5), (18, 19), (29, 20), (6, 10))
    f.put('x', (13, 5), (7, 8), (19, 25), (33, 12)); f.put('b', (15, 11), (10, 15)); f.put('r', (17, 11), (9, 24), (15, 21)); f.put('M', (26, 20))
    return f, dict(n='The grain store', start=(30, 10), stairs=(28, 22), chest=(32, 18),
      packs=[[('rat', 16, 11), ('rat', 14, 10), ('spitrat', 13, 8), ('rat', 15, 12)],
             [('spider', 10, 22), ('spider', 8, 20), ('rat', 12, 24)],
             [('rat', 17, 22), ('spider', 18, 23), ('spitrat', 20, 22)]])

def gears():  # 2. the gear pit: a great round room built round a pier of stopped gears, with alcoves let into it
    f = F(36, 31)
    f.round(18, 15.5, 11.5, 8.6); f.box(5, 5, 10, 10); f.cut(5, 5, 2, 1, 1); f.box(8, 8, 12, 11)
    f.round(18, 15.5, 3.8, 2.5, '#')
    f.box(27, 14, 32, 17); f.cut(32, 14, 1, -1, 1); f.cut(32, 17, 1, -1, -1)
    f.box(16, 22, 20, 26); f.round(18, 25.5, 4.2, 2.4)
    f.box(4, 17, 8, 21); f.cut(4, 21, 2, 1, -1); f.cut(4, 17, 1, 1, 1)
    f.put('g', (18, 19), (14, 18), (22, 13)); f.put('l', (6, 6), (12, 11), (24, 11), (31, 14), (15, 26), (21, 26), (5, 17))
    f.put('x', (26, 20), (10, 21)); f.put('b', (23, 18), (13, 13)); f.put('r', (12, 15), (24, 16), (18, 22)); f.put('k', (9, 5), (6, 20))
    return f, dict(n='The gear pit', start=(7, 7), stairs=(18, 26), chest=(31, 16),
      packs=[[('roach', 18, 10), ('rat', 16, 9), ('rat', 20, 9), ('spitrat', 21, 8)],
             [('roach', 27, 15, 1), ('spider', 26, 14), ('spider', 26, 17), ('rat', 25, 18)],
             [('nest', 12, 20), ('rat', 13, 21), ('rat', 11, 18), ('spitrat', 14, 22), ('spider', 10, 17)]])

def race():  # 3. the old race: the mill's own water, gone slack, and the banks either side of it
    f = F(40, 30)
    f.box(4, 6, 11, 12); f.cut(4, 6, 2, 1, 1); f.cut(11, 6, 1, -1, 1); f.cut(4, 12, 3, 1, -1)
    f.box(11, 8, 17, 11)
    f.round(22, 11, 7.2, 5.4); f.box(20, 14, 34, 21); f.cut(34, 14, 3, -1, 1); f.cut(34, 21, 2, -1, -1)
    f.box(15, 14, 22, 17); f.cut(15, 14, 2, 1, 1)
    f.box(5, 17, 22, 26); f.cut(5, 17, 2, 1, 1); f.cut(5, 26, 3, 1, -1); f.cut(22, 26, 3, -1, -1)
    f.box(30, 9, 34, 15); f.round(32, 9, 3.4, 2.6)
    # the water comes in at the east, bends, and goes out under the west wall
    f.box(22, 17, 35, 18, '~'); f.box(20, 17, 21, 22, '~'); f.box(5, 21, 21, 22, '~'); f.box(22, 19, 23, 26, '#')
    f.box(26, 17, 28, 18, '_'); f.box(11, 21, 13, 22, '_')
    f.put('l', (5, 9), (16, 8), (19, 7), (30, 10), (33, 15), (7, 18), (18, 18), (6, 24), (17, 25)); f.put('k', (10, 6), (33, 20)); f.put('x', (26, 8), (18, 23), (30, 21))
    f.put('b', (23, 10), (15, 23)); f.put('r', (21, 13), (28, 15), (16, 18), (12, 24)); f.put('g', (24, 7))
    return f, dict(n='The old race', start=(7, 9), stairs=(8, 25), chest=(32, 20),
      packs=[[('roach', 22, 9), ('roach', 24, 12), ('spitrat', 25, 10), ('spider', 20, 12), ('rat', 22, 12)],
             [('ratpiper', 13, 18), ('rat', 15, 19), ('rat', 11, 19), ('spider', 10, 18), ('rat', 16, 20)],
             [('spider', 30, 13, 1), ('roach', 31, 14), ('spitrat', 32, 12), ('spider', 29, 15)]])

def narrow(f):
    g = f.g; wall = lambda x, y: g[y][x] in '#~'
    lone = lambda x, y: all(not wall(x + a, y + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
    bad = []
    for y in range(1, f.h - 1):
        for x in range(1, f.w - 1):
            if wall(x, y) or g[y][x] in 'xkMgl': continue
            for a, b in ((1, 0), (0, 1)):
                n = 1; ends = []
                for s in (1, -1):
                    i = 1
                    while not wall(x + a * i * s, y + b * i * s): i += 1
                    n += i - 1; ends.append((x + a * i * s, y + b * i * s))
                if n < 3 and not any(lone(*e) for e in ends): bad.append((x, y, n))
    return bad

def smooth(f):  # nibs at the ends of round rooms are filled in; a real way through that is too narrow then shows up as cut off
    while True:
        b = narrow(f)
        if not b: return
        for x, y, n in b: f.g[y][x] = '#'

def check(f, d):
    g = f.g; solid = lambda x, y: g[y][x] in '#~xkMgl'
    seen = {d['start']}; todo = [d['start']]
    while todo:
        x, y = todo.pop()
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = (x + a, y + b)
            if q not in seen and not solid(*q): seen.add(q); todo.append(q)
    for q in [d['stairs'], d['chest']] + [m[1:3] for p in d['packs'] for m in p]:
        assert tuple(q) in seen, (d['n'], 'cannot reach', q)
        assert g[q[1]][q[0]] in '._r', (d['n'], 'something stands at', q, g[q[1]][q[0]])
    assert not narrow(f), (d['n'], 'too narrow', narrow(f)[:9])
    left = [(x, y) for y in range(f.h) for x in range(f.w) if g[y][x] in '._' and (x, y) not in seen]
    assert not left, (d['n'], 'cut off', left[:8])

if __name__ == "__main__":
    out = []
    for fn in (grain, gears, race):
        f, d = fn(); rows = [''.join(r) for r in f.g]
        print(d['n']); print('\n'.join('%2d %s' % (i, r) for i, r in enumerate(rows)))
        check(f, d); d['rows'] = rows; out.append(d)
    open(OUT, 'w').write('// Written by tools/cellar.py: the Mill Cellar for the new fights. Do not edit by hand.\nconst BTCEL=[\n' + ',\n'.join(json.dumps(d) for d in out) + '];\n')
    print('written', OUT)
