# every word the game says to its pen has to be known to the chip's pen too (src/90a_gx.js). Lists those that are not.
import re,glob,sys
src={f:open(f).read() for f in sorted(glob.glob('src/*.js'))}
g=src['src/90a_gx.js'];cls=g[g.index('class GxPen{'):]
know=set(re.findall(r'^\s+(?:get )?(\w+)\(',cls,re.M))|set(re.findall(r'\bGxPen\.prototype\.(\w+)\s*=',g))
# these two run only when the plain pen draws
ONLYPEN={('90ba_turn.js','clip'),('96_intro.js','createImageData')}
bad=[(f,m.group(1),t[:m.start()].count('\n')+1) for f,t in src.items() if '90a_gx' not in f for m in re.finditer(r'\bctx\.(\w+)\(',t) if m.group(1) not in know and (f[4:],m.group(1)) not in ONLYPEN]
for b in bad:print('%s:%d  ctx.%s'%(b[0],b[2],b[1]))
print('pen words unknown to the chip:',len(bad));sys.exit(bool(bad))
