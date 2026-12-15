#!/usr/bin/env python3
"""Pixel-art 9-slice frames for the HTML interface, in the prologue's style: obsidian glass in a gold frame with
cut corners, a glass highlight, gold diamonds on the head rail, and (on the big frames) a clock-dial ruler along the foot.
Writes the CSS custom properties between the /* frames:begin */ and /* frames:end */ markers in src/shell.html."""
import base64, io, re, os
from PIL import Image

EDGE = (5, 2, 8, 255)
FILL = (22, 13, 30, 240)
GLASS = (58, 42, 76, 255)
TICK = (90, 68, 38, 255)
TICK2 = (122, 92, 48, 255)


def frame(gold, gem, ticks=False, fill=FILL, cut=3, unit=10, glass=GLASS):
    """Returns (png bytes, slice). The middle of each edge is `unit` px, so `round` repeats the ruler cleanly."""
    s = cut + 4 if ticks else cut + 3          # slice: edge + cut + room for the gems / ruler (gems stay in the corners)
    w, h = s * 2 + unit, s * 2 + 2
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    px = im.load()

    def inset(y):   # how far the cut corner pulls a row in
        if y < cut: return cut - y
        if y >= h - cut: return y - (h - cut - 1)
        return 0
    # dark edge one pixel outside the gold
    for y in range(h):
        k = inset(y)
        for x in range(k, w - k): px[x, y] = EDGE
    # fill
    for y in range(1, h - 1):
        k = inset(y) if 0 < y < h - 1 else 0
        k = max(1, k + (1 if y < cut or y >= h - cut else 0))
        for x in range(k, w - k): px[x, y] = fill
    # gold line, inset by one (the edge is outside it), with cut corners
    g0, g1 = 1, w - 2
    t0, t1 = 1, h - 2
    c = cut - 1
    for x in range(g0 + c, g1 - c + 1): px[x, t0] = gold; px[x, t1] = gold
    for y in range(t0 + c, t1 - c + 1): px[g0, y] = gold; px[g1, y] = gold
    for i in range(1, c + 1):
        px[g0 + c - i, t0 + i] = gold; px[g1 - c + i, t0 + i] = gold
        px[g0 + c - i, t1 - i] = gold; px[g1 - c + i, t1 - i] = gold
    # glass highlight under the head rail and inside the left rail
    if glass:
        for x in range(g0 + c + 1, g1 - c): px[x, t0 + 1] = glass
        for y in range(t0 + c + 1, t1 - c): px[g0 + 1, y] = glass
    # a gold gem at each end of the head rail
    if gem:
        for gx in (g0 + c + 1, g1 - c - 1):
            for dx, dy in ((0, -1), (-1, 0), (0, 0), (1, 0), (0, 1)):
                px[gx + dx, t0 + dy] = gem
    # the ruler: one long tick and one short per unit, in the foot's middle slice
    if ticks:
        for x in range(s, s + unit):
            n = x - s
            if n == 0:
                for y in range(t1 - 3, t1): px[x, y] = TICK2
            elif n == 5:
                for y in range(t1 - 2, t1): px[x, y] = TICK
    b = io.BytesIO(); im.save(b, 'PNG', optimize=True)
    return b.getvalue(), s


def uri(png): return 'url(data:image/png;base64,' + base64.b64encode(png).decode() + ')'


GOLD = (176, 138, 76, 255)
GOLD2 = (232, 196, 122, 255)
DIM = (90, 68, 38, 255)
frames = {
    'fr': frame(GOLD, GOLD2),                               # panels
    'frt': frame(GOLD, GOLD2, ticks=True),                  # big windows: dialogue, books, the hotbar
    'fron': frame(GOLD2, (255, 240, 200, 255)),             # the one whose turn it is, pinned cards
    'sock': frame(DIM, None, cut=2, fill=(10, 6, 14, 150), glass=None),            # slots, rows, tabs
    'sockon': frame(GOLD2, None, cut=2, fill=(40, 26, 22, 200), glass=None),
    'plate': frame((255, 216, 119, 255), None, cut=2, fill=(214, 160, 62, 255), glass=(255, 226, 150, 255)),  # gold buttons
    'plateoff': frame(GOLD, None, cut=2, fill=(36, 24, 44, 245)),                  # quiet buttons
}
css = []
for k, (png, s) in frames.items():
    css.append(f' --{k}:{uri(png)};--{k}-s:{s};')
block = '/* frames:begin (tools/make_frames.py) */\n:root{\n' + '\n'.join(css) + '\n}\n/* frames:end */'
p = os.path.join(os.path.dirname(__file__), '..', 'src', 'shell.html')
src = open(p).read()
if '/* frames:begin' in src:
    src = re.sub(r'/\* frames:begin.*?/\* frames:end \*/', lambda m: block, src, flags=re.S)
else:
    src = src.replace('</style>', block + '\n</style>', 1)
open(p, 'w').write(src)
print({k: (len(v[0]), v[1]) for k, v in frames.items()})
for k, (png, s) in frames.items():
    Image.open(io.BytesIO(png)).resize((Image.open(io.BytesIO(png)).width * 8, Image.open(io.BytesIO(png)).height * 8), Image.NEAREST).save(f'/tmp/claude-0/s/651263914179/scratchpad/lt/fr_{k}.png')
