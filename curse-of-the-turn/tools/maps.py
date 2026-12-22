# Paints the handmade maps of Chapter One into src/70_rows.js.
# Each map is a grid of glyphs; the glyph meanings live in src/70_maps.js (legend) and GLYPH in 30_world.js.
import random, json, math
OUT={}
class G:
    def __init__(s,w,h,fill=','):
        s.w,s.h=w,h; s.g=[[fill]*w for _ in range(h)]
    def ok(s,x,y): return 0<=x<s.w and 0<=y<s.h
    def set(s,x,y,c):
        if s.ok(x,y): s.g[y][x]=c
    def get(s,x,y): return s.g[y][x] if s.ok(x,y) else '#'
    def rect(s,x0,y0,x1,y1,c):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): s.set(x,y,c)
    def ell(s,cx,cy,rx,ry,c,only=None):
        for y in range(s.h):
            for x in range(s.w):
                if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1 and (only is None or s.g[y][x] in only): s.g[y][x]=c
    def border(s,c,th,rnd,extra=1):
        for y in range(s.h):
            for x in range(s.w):
                d=min(x,y,s.w-1-x,s.h-1-y)
                if d<th or (d<th+extra and rnd.random()<.45): s.g[y][x]=c
    def path(s,pts,c='=',wide=0):
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
            x,y=x0,y0
            while True:
                for dx in range(-wide,wide+1):
                    for dy in range(-wide,wide+1): s.set(x+dx,y+dy,'b' if c=='=' and s.get(x+dx,y+dy)=='~' else c)
                if (x,y)==(x1,y1): break
                if x!=x1 and (y==y1 or abs(x1-x)>=abs(y1-y)): x+=1 if x1>x else -1
                else: y+=1 if y1>y else -1
    def scatter(s,c,p,rnd,on=(',','.'),avoid=None):
        for y in range(s.h):
            for x in range(s.w):
                if s.g[y][x] in on and rnd.random()<p and not (avoid and avoid(x,y)): s.g[y][x]=c
    def rows(s): return [''.join(r) for r in s.g]

def near(g,x,y,chars,r=1):
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            if g.get(x+dx,y+dy) in chars: return True
    return False

# ---------------- Tumbledown ----------------
r=random.Random(7); g=G(46,32,',')
g.scatter('.',.25,r)
g.border('T',2,r)
g.rect(17,2,27,7,'.')               # hall yard
g.rect(15,8,30,15,'.')              # plaza
g.path([(22,7),(22,31)],'=')
g.path([(0,13),(45,13)],'=')
g.path([(10,13),(10,13)])
g.path([(31,19),(31,21),(22,21)])
g.path([(35,12),(35,13)])
g.path([(15,26),(15,27),(22,27)])
g.path([(7,21),(7,22),(10,22),(10,14)])
g.rect(9,10,12,12,'.');g.rect(34,9,37,11,'.');g.rect(30,16,33,18,'.');g.rect(6,18,9,20,'.');g.rect(14,23,17,25,'.');g.rect(37,22,40,24,'.')
g.ell(8,27,4.5,2.6,'~')
for (x,y) in [(3,26),(4,25),(12,27),(11,29),(5,29),(9,24)]: g.set(x,y,'r')
for (x,y) in [(7,27),(9,28)]: g.set(x,y,'y')
for x in range(29,36): g.set(x,25,'f'); g.set(x,30,'f')
for y in range(26,30): g.set(29,y,'f'); g.set(35,y,'f')
g.set(32,30,',')
g.rect(30,26,34,29,'F')
for (x,y) in [(37,27),(37,28),(38,27)]: g.set(x,y,'h')
g.set(19,11,'W'); g.set(25,10,'N'); g.set(26,5,'K')
for (x,y) in [(16,9),(28,9),(21,15),(28,15),(11,14),(36,14)]: g.set(x,y,'l')
g.set(38,11,'w'); g.set(34,19,'c'); g.set(15,7,'k'); g.set(23,29,'g')
for (x,y) in [(19,17),(24,17),(27,17)]: g.set(x,y,'S')
for (x,y) in [(39,10),(40,10),(40,11)]: g.set(x,y,'x')
for y in range(12,15): g.set(0,y,'A'); g.set(45,y,'E')
for x in range(21,24): g.set(x,31,'R'); g.set(x,30,'=')
for y in range(11,16): g.set(1,y,'='); g.set(44,y,'=')
g.path([(1,13),(1,13)])
for x in range(20,25): g.set(x,30,'=')
def avoid(x,y): return near(g,x,y,'=.WNKlwcSxAERfFhrgk~',2)
g.scatter('T',.06,r,on=(',',),avoid=avoid)
g.scatter('m',.03,r,on=(',',),avoid=avoid)
OUT['town']=g.rows()

# ---------------- The Petal Road ----------------
r=random.Random(11); g=G(50,34,',')
g.scatter('.',.2,r)
g.border('T',2,r,2)
# the stream: from the north-east down to the south-west, crossed by bridges
st=[(49,4),(40,8),(31,10),(25,13),(19,15),(13,19),(6,22),(0,24)]
g.path(st,'~',0)
for (x,y) in st: pass
for y in range(g.h):
    for x in range(g.w):
        if g.g[y][x]=='~' and r.random()<.5:
            for dx,dy in ((1,0),(0,1)):
                if g.get(x+dx,y+dy) in ',.T': g.set(x+dx,y+dy,'~')
road=[(12,33),(12,27),(16,22),(16,16),(22,10),(22,5),(23,0)]
g.path(road,'=')
g.path([(16,16),(30,14),(40,12),(49,12)],'=')
g.path([(30,14),(33,19)],'=')
g.rect(31,16,38,23,'.')            # mill yard
g.set(34,19,'M')                   # the windmill
g.set(35,21,'H')                   # the mill cellar crack
g.rect(9,22,19,28,'.'); g.path([(12,27),(16,22)],'=')
g.set(15,24,'C')                   # the broken cart
for (x,y) in [(13,25),(17,23)]: g.set(x,y,'s')
g.set(10,21,'1'); g.set(18,21,'2')   # the ambush
g.rect(42,9,47,15,'.'); g.path([(40,12),(49,12)],'=')
for y in range(9,16): g.set(45,y,'Z')       # the barricade line
g.set(45,12,'X')                             # the toll gate
g.set(44,11,'3'); g.set(44,13,'4'); g.set(43,12,'5')   # Snag and his toll-takers
for y in range(10,15): g.set(49,y,'Q')       # exit to the keep
for x in range(21,25): g.set(x,0,'N')
for x in range(10,15): g.set(x,33,'.')
g.rect(3,6,9,11,'.'); g.set(5,8,'6'); g.set(7,9,'s'); g.set(4,10,'c'); g.path([(9,9),(16,16)],'.')
g.rect(36,26,44,31,','); g.set(38,27,'7'); g.set(41,28,'8'); g.set(40,30,'9')   # wolves
for (x,y) in [(26,24),(27,25),(25,26),(6,15),(30,30)]: g.set(x,y,'p')
g.set(27,25,'o'); g.set(25,24,'r')
g.set(13,30,'g'); g.set(17,15,'g')
def avoid(x,y): return near(g,x,y,'=.~MHCs123456789XZQNgcpo',1)
g.scatter('T',.09,r,on=(',',),avoid=avoid)
g.scatter('b',.0,r)
g.scatter('v',.03,r,on=(',',),avoid=avoid)
# bridges: water tiles touching a road on both sides
for y in range(g.h):
    for x in range(g.w):
        if g.g[y][x]=='~':
            if (g.get(x,y-1) in '=b' or g.get(x,y+1) in '=b') and any(g.get(x,y+k) in '=' for k in (-2,-1,1,2)) and any(g.get(x+k,y) in '=' for k in (-1,1,0)) : pass
rows=g.rows()
OUT['road']=rows

# ---------------- Petalfall Grove ----------------
r=random.Random(21); g=G(46,34,',')
g.scatter('.',.15,r)
g.border('T',2,r,2)
g.path([(45,16),(30,16),(24,12),(12,10)],'=')
g.path([(24,12),(23,19)],'=')
g.rect(6,4,15,12,'.')                 # shrine clearing
g.set(10,6,'Y')                       # the petal shrine
for (x,y) in [(7,5),(13,5)]: g.set(x,y,'l')
g.ell(36,7,5,3,'~'); g.set(34,7,'y'); g.set(37,6,'y'); g.set(31,9,'r'); g.set(40,9,'r')
g.set(38,25,'O')                      # fairy ring
g.rect(34,22,42,28,'.')
# the Garden of Sleeping Stones
g.rect(13,19,33,31,'#'); g.rect(14,20,32,30,'.')
g.rect(22,19,24,19,'.')               # gate in
for (x,y) in [(18,23),(28,23),(23,26),(17,28),(29,28)]: g.set(x,y,'#')
for (x,y) in [(16,22),(30,22),(23,29)]: g.set(x,y,'P')
g.set(23,30,'.'); g.rect(22,31,24,31,'#')
g.set(23,31,'D')                      # the sealed rune door to the Sunken Dial
g.set(23,32,'H'); g.rect(21,32,25,33,'.'); g.set(23,32,'H')
g.set(31,20,'U')                      # the waking bell
for (x,y) in [(5,20),(7,24),(4,27),(9,15)]: g.set(x,y,'j')   # standing stones
g.set(6,28,'u'); g.set(5,26,'s')      # the lost goat's patch
g.rect(36,12,42,18,','); g.set(39,14,'1'); g.set(41,16,'2'); g.set(37,17,'3')   # wolf pack
g.set(8,17,'4')                       # champion
g.set(27,7,'5'); g.set(20,5,'6')
for (x,y) in [(18,14),(30,20),(11,22)]: g.set(x,y,'p')
for y in range(15,18): g.set(45,y,'E')
def avoid(x,y): return near(g,x,y,'=.~#PDHUYlOjus123456pE',1)
g.scatter('T',.10,r,on=(',',),avoid=avoid)
g.scatter('v',.03,r,on=(',',),avoid=avoid)
OUT['grove']=g.rows()

# ---------------- The Capwood ----------------
r=random.Random(31); g=G(46,34,',')
g.scatter('.',.3,r)
g.border('T',2,r,2)
g.path([(0,16),(14,16),(22,11),(23,6)],'=')
g.path([(14,16),(23,24),(23,33)],'=')
g.rect(18,3,29,10,'.'); g.set(23,5,'Y')        # Rosecap's ring (Rosecap stands here)
for (x,y) in [(19,4),(28,4),(19,9),(28,9)]: g.set(x,y,'l')
g.ell(36,25,7,5,'.')                            # the grey rot
g.set(37,26,'H')
for (x,y) in [(32,23),(34,28),(39,22),(41,27),(36,30),(31,26)]: g.set(x,y,'o')
for (x,y) in [(33,25),(40,25),(37,22),(35,29)]: g.set(x,y,'Z')     # grey stilled caps
g.ell(9,26,4,3,'~'); g.set(8,26,'y')
for (x,y) in [(12,8),(14,10),(9,11)]: g.set(x,y,'1')               # slimes
for (x,y) in [(30,15),(33,17)]: g.set(x,y,'2')                     # sporelings
for (x,y) in [(38,9),(40,11),(36,12)]: g.set(x,y,'3')              # bats
g.set(10,20,'4')                                                   # champion
g.set(28,28,'2'); g.set(17,27,'1')
for x in range(21,26): g.set(x,33,'S')
for x in range(21,26): g.set(x,32,'=')
g.rect(21,31,25,31,'R')                                            # the root knot
for y in range(15,18): g.set(0,y,'W')
def avoid(x,y): return near(g,x,y,'=.~YlHoZRSW1234',1)
g.scatter('T',.12,r,on=(',','.'),avoid=avoid)
g.scatter('m',.06,r,on=(',','.'),avoid=avoid)
g.scatter('q',.02,r,on=(',','.'),avoid=avoid)
OUT['capwood']=g.rows()

# ---------------- Knuckle's Keep ----------------
r=random.Random(41); g=G(44,36,'.')
g.scatter(',',.15,r)
g.border('#',1,r,1)
g.rect(1,1,42,2,'#')
# outer wall with the courtyard below, throne hall above
g.rect(4,13,39,14,'#')
g.rect(21,13,23,14,'G')                    # the Tolling Gate (3 wide, 2 deep: inner row is the gate)
g.rect(21,13,23,13,'.')
g.rect(4,3,39,12,'.'); g.rect(4,3,5,12,'#'); g.rect(38,3,39,12,'#'); g.rect(4,3,39,3,'#')
g.set(22,5,'K')                            # Knuckles on his throne
for (x,y) in [(18,5),(26,5)]: g.set(x,y,'t')  # torches/braziers
for (x,y) in [(17,8),(27,8),(12,6),(32,6)]: g.set(x,y,'n')  # stilled knights
g.set(9,5,'C'); g.set(34,5,'C')
for (x,y) in [(14,10),(30,10),(20,9),(24,9)]: g.set(x,y,'B')
# courtyard
for (x,y) in [(10,18),(33,18),(15,24),(28,24),(22,20),(19,28),(26,28)]: g.set(x,y,'1')
for (x,y) in [(8,22),(36,22),(22,17)]: g.set(x,y,'2')
for (x,y) in [(12,20),(31,20),(20,24),(24,24),(17,30),(30,30)]: g.set(x,y,'B')
g.rect(6,25,11,30,'#'); g.rect(7,26,10,29,'.'); g.set(8,25,'.')
g.set(9,27,'J')                            # Grell's cell
g.set(8,25,'.')
g.rect(33,25,38,30,'#'); g.rect(34,26,37,29,'.'); g.set(35,25,'.'); g.set(36,28,'c')   # armory
g.set(35,27,'x'); g.set(34,28,'x')
for (x,y) in [(16,16),(28,16),(5,17),(38,17)]: g.set(x,y,'t')
for y in range(31,34): g.set(0,y,'W')
g.rect(1,30,6,34,'.')
for x in range(20,25): g.set(x,35,'.')
for x in range(20,25): g.set(x,34,'.')
g.rect(1,34,42,35,'#')
for x in range(20,25): g.set(x,35,'N'); g.set(x,34,'.')
g.rect(1,1,3,14,'#'); g.rect(40,1,42,14,'#')
OUT['keep']=g.rows()

# ---------------- interiors ----------------
OUT['hall']=[
'################',
'################',
'#..b...TT...b..#',
'#..............#',
'#.h..........h.#',
'#..t.t....t.t..#',
'#..............#',
'#..t.t....t.t..#',
'#..............#',
'#l............l#',
'#......dd......#',
'#######..#######']
OUT['inn']=[
'##################',
'##################',
'#.e.e.e.....s.s.h#',
'#...............l#',
'#................#',
'#..t...t...t.....#',
'#.......c........#',
'#..t...t...t.....#',
'#l...............#',
'#....x......x..l.#',
'#........dd......#',
'########....######']
import os
os.makedirs('src',exist_ok=True)
with open('src/69_rows.js','w') as f:
    f.write('// generated by tools/maps.py: the handmade maps as glyph rows\nconst ROWS='+json.dumps(OUT,indent=0)+';\n')
for k,v in OUT.items():
    assert all(len(x)==len(v[0]) for x in v),k
    print(k,len(v[0]),'x',len(v))
