#!/usr/bin/env python3
"""Build the pre-made layouts for each Winding and check them. Writes src/72a_wrows.js.

Nothing here runs while you play: the game only loads what this tool wrote (SYSTEMS.md section 8).
A layout is one whole run: three floors. Each floor is hand-made 9x9 rooms set in a 3x2 grid of cells.
 - the critical path from the entrance to the stairs is laid first (Spelunky);
 - the cell left over becomes the loop room, joined to every path room beside it, and holds the champion and the chest (Unexplored);
 - arenas are 9x9 with no sealed corners and enemies start away from the edges (Into the Breach).
Every layout is walked before it is written: the build fails if any room, slot, chest or the stairs cannot be reached,
if two rooms in a row use the same piece, or if two layouts are the same.

Room glyphs: . floor  # pillar  x crate  B powder barrel  r rubble (cover)  ^ spikes
             m enemy slot  E champion slot  N rat nest  c chest  k sacks  M millstone  g gears  b bones  l candle
"""
import random, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src', '72a_wrows.js')
R = 9          # room size
GAP = 2        # wall thickness between rooms (the corridor length)
COLS, ROWS_ = 3, 2
MX, MY = 2, 3  # margins: left/right and top (walls stand tall, so the top needs room)
W = MX * 2 + COLS * R + (COLS - 1) * GAP
H = MY + ROWS_ * R + (ROWS_ - 1) * GAP + 2

def T(s):
    rows = [r for r in s.strip('\n').split('\n')]
    assert len(rows) == R and all(len(r) == R for r in rows), s
    return rows

ROOMS = {
 'start': [T("""
.........
.k.....l.
.........
...b.....
.........
.....x...
.........
.l.....k.
.........
"""), T("""
.........
.xx...l..
.........
.........
....b....
.........
.........
..l...kk.
.........
""")],
 'fight': [T("""
.........
.#.....#.
...m.m...
.........
..m.N.m..
.........
...r.r...
.#.....#.
.........
"""), T("""
.........
..xx.....
..m...m..
.....B...
.r..m....
......xx.
..m...m..
.....r...
.........
"""), T("""
.........
.k.....N.
...m.....
..###.m..
....m....
..m.###..
.....m...
.N.....k.
.........
"""), T("""
.........
..r...r..
.m..#..m.
....#....
..##M##..
....#....
.m..#..m.
..B...r..
.........
"""), T("""
.........
.g..m..x.
....B....
.m.....m.
...r.r...
.m.....m.
.........
.x..N..g.
.........
"""), T("""
.........
.#..r..#.
..m...m..
.........
.r.mNm.r.
.........
..m...m..
.#..r..#.
.........
""")],
 'trap': [T("""
.........
.^.^.^.^.
....m....
.^.....^.
..m.b.m..
.^.....^.
....m....
.^.^.^.^.
.........
"""), T("""
.........
..^^.^^..
.^..m..^.
.^.....^.
..m.B.m..
.^.....^.
.^..m..^.
..^^.^^..
.........
""")],
 'loop': [T("""
.........
.#.k.k.#.
...m.m...
.........
.r..E..r.
....c....
...m.m...
.#.....#.
.........
"""), T("""
.........
..b...b..
.x.m.m.x.
.........
..r.E.r..
....c....
.x.m.m.x.
..N...b..
.........
""")],
 'stairs': [T("""
.........
.l..N..l.
...m.m...
.........
.m.r>r.m.
.........
...m.m...
.#.....#.
.........
"""), T("""
.........
.#.....#.
..m.r.m..
....>....
..m.r.m..
.........
.N.....N.
.#.....#.
.........
"""), T("""
.........
..xx.xx..
.m.....m.
...r>r...
.m.....m.
....B....
..m...m..
.l.....l.
.........
""")],
}

# The Keeper's court is fully hand-made. K the Rat King, T his junk throne, N nests, < the way back up.
KEEPER = [r for r in """
###################
###################
###################
###l....T....l#####
###.N.......N.#####
###.....K.....#####
###...........#####
###..r.....r..#####
###...........#####
###.N.......N.#####
###..b.....b..#####
###...........#####
###l....<....l#####
###################
""".strip('\n').split('\n')]

def cell_origin(cx, cy):
    return MX + cx * (R + GAP), MY + cy * (R + GAP)

def build_floor(rng, used):
    cells = [(x, y) for y in range(ROWS_) for x in range(COLS)]
    # 1. the critical path: a walk through five of the six cells
    for _ in range(200):
        path = [rng.choice(cells)]
        while len(path) < 5:
            x, y = path[-1]
            nb = [(x + dx, y + dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if (x + dx, y + dy) in cells and (x + dx, y + dy) not in path]
            if not nb: break
            path.append(rng.choice(nb))
        if len(path) == 5: break
    else:
        raise SystemExit('no path found')
    loop = [c for c in cells if c not in path][0]
    # 2. what each room is: start, then fights with one trap room in the middle, the stairs at the end
    kinds = ['start', 'fight', 'trap', 'fight', 'stairs']
    if rng.random() < .5: kinds[1], kinds[2] = kinds[2], kinds[1]
    grid = [['#'] * W for _ in range(H)]
    rooms = []; prev = None
    def stamp(cell, kind):
        nonlocal prev
        pool = [i for i in range(len(ROOMS[kind])) if (kind, i) != prev]
        fresh = [i for i in pool if (kind, i) not in used] or pool
        i = rng.choice(fresh); prev = (kind, i); used.add((kind, i))
        tpl = [list(r) for r in ROOMS[kind][i]]
        if rng.random() < .5: tpl = [r[::-1] for r in tpl]          # mirror: more variety from the same piece
        if rng.random() < .5 and kind != 'start': tpl = tpl[::-1]
        ox, oy = cell_origin(*cell)
        room = {'kind': kind, 'piece': i, 'x': ox, 'y': oy, 'w': R, 'h': R, 'slots': [], 'nests': []}
        for y in range(R):
            for x in range(R):
                ch = tpl[y][x]; gx, gy = ox + x, oy + y
                if ch == 'm': room['slots'].append([gx, gy]); ch = '.'
                elif ch == 'E': room['elite'] = [gx, gy]; ch = '.'
                elif ch == 'N': room['nests'].append([gx, gy]); ch = '.'
                elif ch == 'c': room['chest'] = [gx, gy]; ch = '.'
                elif ch == '>': room['stairs'] = [gx, gy]; ch = '.'
                grid[gy][gx] = ch
        rooms.append(room); return room
    for cell, kind in zip(path, kinds): stamp(cell, kind)
    stamp(loop, 'loop')
    # 3. corridors: the path first, then the loop room to every path room beside it
    def door(a, b):
        (ax, ay), (bx, by) = a, b; aox, aoy = cell_origin(ax, ay); box, boy = cell_origin(bx, by)
        off = rng.choice([2, 4, 6])
        if ay == by:
            x0 = min(aox, box) + R
            for x in range(x0, x0 + GAP): grid[aoy + off][x] = '.'
            for ox in (x0 - 1, x0 + GAP): grid[aoy + off][ox] = '.'   # clear anything a room piece put in the doorway
        else:
            y0 = min(aoy, boy) + R
            for y in range(y0, y0 + GAP): grid[y][aox + off] = '.'
            for oy in (y0 - 1, y0 + GAP): grid[oy][aox + off] = '.'
    for a, b in zip(path, path[1:]): door(a, b)
    links = [c for c in path if abs(c[0] - loop[0]) + abs(c[1] - loop[1]) == 1]
    for c in links: door(loop, c)
    # the entrance: the middle of the start room
    s = rooms[0]; sx, sy = s['x'] + 4, s['y'] + 4; grid[sy][sx] = '.'
    st = rooms[4]['stairs']
    return {'rows': [''.join(r) for r in grid], 'rooms': rooms, 'start': [sx, sy], 'stairs': st, 'loops': len(links)}

SOLID = set('#xBkMglN')
def check_floor(fl, name):
    rows = fl['rows']; sx, sy = fl['start']
    blocked = {tuple(n) for r in fl['rooms'] for n in r['nests']}
    assert len(rows) == H and all(len(r) == W for r in rows), name + ': wrong size'
    seen = {(sx, sy)}; q = [(sx, sy)]
    while q:
        x, y = q.pop()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < W and 0 <= ny < H and (nx, ny) not in seen and rows[ny][nx] not in SOLID and (nx, ny) not in blocked:
                seen.add((nx, ny)); q.append((nx, ny))
    def need(p, what):
        if tuple(p) not in seen: raise SystemExit(f'{name}: {what} at {p} cannot be reached')
    need(fl['stairs'], 'the stairs')
    for i, r in enumerate(fl['rooms']):
        for s in r['slots']: need(s, f'enemy slot in room {i} ({r["kind"]})')
        if 'elite' in r: need(r['elite'], 'the champion')
        if 'chest' in r:
            cx, cy = r['chest']
            if not any((cx + dx, cy + dy) in seen for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): raise SystemExit(f'{name}: the chest cannot be reached')
        for n in r['nests']:
            if not any((n[0] + dx, n[1] + dy) in seen for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): raise SystemExit(f'{name}: a nest cannot be reached')
        # no sealed corners: every floor tile of the room is reachable
        for y in range(r['y'], r['y'] + R):
            for x in range(r['x'], r['x'] + R):
                if rows[y][x] not in SOLID and (x, y) not in blocked and (x, y) not in seen: raise SystemExit(f'{name}: sealed tile at {x},{y}')
    kinds = [r['kind'] + str(r['piece']) for r in fl['rooms'][:5]]
    for a, b in zip(kinds, kinds[1:]):
        if a == b: raise SystemExit(f'{name}: two rooms in a row use the same piece ({a})')
    if fl['loops'] < 2: raise SystemExit(f'{name}: the loop room does not close a loop')

def check_keeper(rows):
    w = len(rows[0]); assert all(len(r) == w for r in rows)
    pos = {ch: (x, y) for y, r in enumerate(rows) for x, ch in enumerate(r) if ch in '<K'}
    sx, sy = pos['<']; seen = {(sx, sy)}; q = [(sx, sy)]
    while q:
        x, y = q.pop()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= ny < len(rows) and 0 <= nx < w and (nx, ny) not in seen and rows[ny][nx] not in '#TNl':
                seen.add((nx, ny)); q.append((nx, ny))
    if pos['K'] not in seen: raise SystemExit('keeper court: the Keeper cannot be reached')

def build(winding, n, seed0):
    layouts = []; sigs = set()
    for i in range(n):
        rng = random.Random(seed0 + i * 7919); used = set(); floors = []
        for f in range(3):
            fl = build_floor(rng, used); check_floor(fl, f'{winding} layout {i + 1} floor {f + 1}'); floors.append(fl)
        sig = '|'.join('/'.join(fl['rows']) for fl in floors)
        if sig in sigs: raise SystemExit(f'{winding}: layout {i + 1} repeats an earlier one')
        sigs.add(sig); layouts.append(floors)
    return layouts

def main():
    check_keeper(KEEPER)
    out = {'cellar': {'normal': build('cellar', 8, 4101), 'keeper': KEEPER}}
    js = '// generated by tools/windings.py: the pre-made, pre-checked layouts of every Winding. Do not edit by hand.\nconst WROWS=' + json.dumps(out, separators=(',', ':')) + ';\n'
    open(OUT, 'w').write(js)
    for w, d in out.items():
        print(f'{w}: {len(d["normal"])} normal layouts x 3 floors, all rooms reachable; keeper court ok; {len(js) // 1024} KB')
    if '--show' in sys.argv:
        for fl in out['cellar']['normal'][0]: print('\n'.join(fl['rows']), '\n')

if __name__ == '__main__': main()
