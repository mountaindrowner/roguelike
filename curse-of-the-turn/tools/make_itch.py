#!/usr/bin/env python3
"""Build the game and zip it for itch.io: python3 tools/make_itch.py -> dist/curse-of-the-turn-itch.zip

index.html sits at the top of the zip, as itch.io needs, with every file the game fetches while it runs.
"""
import os,re,subprocess,sys,zipfile
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT)
subprocess.run([sys.executable,'build.py'],check=True)
KEEP={'px':'.png','music':'.mp3','sfx':'.mp3','voice':'.mp3'}
files=['index.html']+[f'{d}/{f}' for d,e in KEEP.items() for f in sorted(os.listdir(d)) if f.endswith(e)]
# each voice has a folder of its own; the auditions are not part of the game
files+=sorted(os.path.join(r,f) for r,_,fs in os.walk('voice') if r!='voice' and 'audition' not in r for f in fs if f.endswith('.mp3'))
# stop if the page names a folder this script does not know about (a folder inside a kept one, such as voice/hero, is known)
known=set(KEEP)|{d for k in KEEP for d in os.listdir(k) if os.path.isdir(os.path.join(k,d))}
page=open('index.html').read();new={m for m in re.findall(r"['\"`]([a-z]+)/(?:[\w-]*['\"`]\s*\+|[\w-]+\.(?:png|mp3|ogg|json))",page)}-known
if new:sys.exit('the page also fetches from: '+', '.join(sorted(new)))
os.makedirs('dist',exist_ok=True);out='dist/curse-of-the-turn-itch.zip'
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for f in files:z.write(f)
print(out,len(files),'files',round(os.path.getsize(out)/1e6,1),'MB')
