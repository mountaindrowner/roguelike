#!/usr/bin/env python3
"""The battle trial as a page of its own: python3 tools/battle_page.py <folder>   (run tools/make_itch.py first)

The same game with the trial's front door switched on (src/92e_btstart.js); it never writes to a saved game.
"""
import os,re,sys,zipfile
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=sys.argv[1];os.makedirs(out,exist_ok=True)
T='Under the Mill: a battle trial'
S='A playable trial of turn-based battles for The Curse of the Turn: pick a job, go down three cellar floors, meet roaming rats and spiders, fight on a turning clock-face arena, and face the Rat King.'
# only what the cellar can ask for (from the server log of whole trips with every job), not the whole game's art
PX='bandit bat brassfist cartdog carter cartgirl cartpony dwarf dwarf_legend fighter fighter_legend fighter_rags ranger ranger_legend ranger_rags rogue rogue_legend rogue_rags tiefling tiefling_legend hero_archer hero_mage hero_thief imp mimic nettle orc orc_legend rat ratking ratpiper roach skel slime mslime gearmite pendulum sov spider spitrat thorne vale wolf'.split()
MU='battle boss knot sting_battle sting_knot sting_win title'.split()
def keep(n):
    d,_,f=n.partition('/');f=f[:-4]
    return d=='index.html' or d=='sfx' or n.startswith('voice/hero/') or(d=='px' and f in PX)or(d=='music' and f in MU)
with zipfile.ZipFile(os.path.join(ROOT,'dist/curse-of-the-turn-itch.zip')) as z:
    for n in z.namelist():
        if keep(n):z.extract(n,out)
p=os.path.join(out,'index.html');s=open(p).read()
s,a=re.subn(r'<title>.*?</title>','<title>'+T+'</title>',s,count=1);s,b=re.subn(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="'+S+'"><script>window.COTT_BATTLE=1</script>',s,count=1)
assert a and b;open(p,'w').write(s);print(sum(len(f) for _,_,f in os.walk(out)),'files')
