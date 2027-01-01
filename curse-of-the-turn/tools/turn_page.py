#!/usr/bin/env python3
"""The whole game with the new fights switched on, as a page of its own: python3 tools/turn_page.py <folder>   (run tools/make_itch.py first)

It keeps its own saved game, apart from the public page's (SAVE_KEY).
"""
import json,os,re,sys,zipfile
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=sys.argv[1];os.makedirs(out,exist_ok=True)
T='The Curse of the Turn: the new fights, from the start'
S='A private test build of The Curse of the Turn, a 2.5D pixel RPG: play Act I from the waking stone with free walking, roaming creatures and turn-based battles in arenas. Chapters 1 to 5 use the new fights.'
with zipfile.ZipFile(os.path.join(ROOT,'dist/curse-of-the-turn-itch.zip')) as z:z.extractall(out)
p=os.path.join(out,'index.html');s=open(p).read()
s,a=re.subn(r'<title>.*?</title>','<title>'+T+'</title>',s,count=1);s,b=re.subn(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="'+S+'"><script>window.COTT_TURN=1</script>',s,count=1)
assert a and b;open(p,'w').write(s)
L=sorted((os.path.relpath(os.path.join(r,f),out) for r,_,fs in os.walk(out) for f in fs),key=lambda n:(n!='index.html',n))
# in lots that one call can take: 250 files, 60 MB
lots=[[]];size=0
for n in L:
    k=os.path.getsize(os.path.join(out,n))
    if len(lots[-1])>=250 or size+k>60e6:lots.append([]);size=0
    lots[-1].append({'as':n,'path':os.path.join(out,n)});size+=k
for i,l in enumerate(lots):json.dump(l,open(out.rstrip('/')+f'_{i}.json','w'));print(i,len(l),round(sum(os.path.getsize(q['path']) for q in l)/1e6,1),'MB')
