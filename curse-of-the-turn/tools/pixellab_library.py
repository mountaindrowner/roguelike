#!/usr/bin/env python3
"""The PixelLab library: library/pixellab/ shows everything PixelLab made for the game, used or not.

Run: python3 tools/pixellab_library.py <work folder>
The finished characters come from art/px. The work folder is where the raw exports were kept while they were made (the unused
monsters, first tries, icon variants, hand takes, outfit layers). If it is gone, what is already in library/pixellab/ stays as it
is: every sheet there is lossless, so nothing is lost. After adding characters to art/px, add their names below and run again.
Writes dist/pixellab/ (what goes on the web page) and: sheets/<id>.png (every frame), rows/<section>.png (the line-ups), icons/<key>.png (64 variants), data.json."""
import os,sys,re,json,glob,shutil,subprocess,io
import numpy as np
from PIL import Image
from multiprocessing import Pool
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=ROOT+'/library/pixellab'
W=(sys.argv[1].rstrip('/')+'/') if len(sys.argv)>1 else '/nonexistent/'
D8=['south','south-east','east','north-east','north','north-west','west','south-west']
RX=re.compile(r'^(.*)_('+'|'.join(sorted(D8,key=len,reverse=True))+r')_(\d+)\.png$')
ORD=['still','idle','walk','attack','cast','revoke','wait1','wait2','wait3','wait4','hurt','down']
# section > group > "id|name|note". A leading - means: made, but not in the game.
S=[('cast','People','Everyone who walks, talks or sits still in the game.',[
 ('The hero',['fighter|Warrior','hero_archer|Archer','hero_thief|Thief','hero_mage|Mage','fighter_rags|In rags','fighter_legend|The legend']),
 ('The company',['tiefling|Ashlow','dwarf|Tobin','orc|Grell','firbolg|Moss','bear|Moss, as a bear','gnome|Professor Tinwhistle','ranger|Wood elf archer','rogue|Halfling thief','tiefling_legend|Ashlow, legend','dwarf_legend|Tobin, legend','orc_legend|Grell, legend','ranger_legend|Archer, legend','rogue_legend|Thief, legend','ranger_rags|Archer in rags','rogue_rags|Thief in rags','sov|The hooded sovereign']),
 ('Tumbledown',['grub|King Grubnose','nettle|Nell','bramble|Bramble','fennel|Fennel','marigold|Marigold','sorrel|Sorrel','tess|Tess Ratchet','apprentice|The apprentice','snout|Snout','watchman|The watchman','bootgirl|The girl on the step','pebble|Pebble','wick|Old Wick','dimble|Dimble','dunnet|Old Dunnet','cook|The cook','villager1|Woman in a red scarf','villager2|Old farmer','lark|Lark','quill|Quill','thorne|Ser Thorne','vale|Vale','queuer|Woman in the queue','bowlman|Old man in the queue','bucketman|Man with a bucket','bucketgirl|Woman with a bucket','roadwoman|A tired woman','onionsis|The girl with onions','onionboy|Her brother','slinggirl|Girl on the seat','slingboy|Boy on the seat','nearkeep|The near keeper','farkeep|The far keeper','lunchman|Old man with his lunch','turnip|Turnip, the goat']),
 ('The cart and the toll road',['carter|The driver','cartgirl|The girl on the cart','cartdog|The dog','cartpony|The pony','brassfist|Brass Fist','clerk|The toll clerk','debtor1|Young labourer','debtor2|Strong labourer','debtor3|Old labourer','pedlar|The pedlar','lame|The lame traveller','tollboy|Thin conscript','tollorc|Big conscript','tollserg|The sergeant']),
 ('The north',['linn|Linn','prior|The Bell Prior','rbellg|Bell student','rbellb|Bell student','rfox|The white fox','rfolkw|Woman of Rimehollow','rfolkm|Man of Rimehollow','rfolkc|Child of Rimehollow','rguard|The stone guard','rteacher|The stone teacher','rmonk|The kneeling monk']),
 ('The coast',['sella|Sella','dema|Dema','pilota|The packet\'s master','mailman|The purser','sailora|Tug sailor','sailorb|Tug sailor','sailorc|Tug sailor','appra|Tug apprentice','apprb|Tug apprentice','dockhand|The dockhand','pilotb|Harbour pilot','pilotc|Coast pilot','oldpilot|The retired pilot','pieseller|The pie seller','fathera|The father','fatherb|The father, carrying him','seaboy|The wet boy','seamum|The mother pilot','potgirl|Girl from the potato village','potboy|Boy from the potato village','carer|The abbey nurse','dispenser|The dispenser','spoongirl|The girl with a spoon','birdman|Old man in a blanket','winboy|The boy at the window','wkeeper|The Keeper of Replies','wclerk|A young clerk']),
 ('The Anvil Deeps and Hemmer\'s Rest',['master|The Master of Seconds','minera|The old miner','minerb|A miner','minerc|A miner, eating','handla|Forge handler','handlb|Forge handler','foclerk|The wages clerk','frclerk|The freight clerk','wagea|Man with an envelope','wageb|Woman with a ledger','wagec|Man in an apron','waged|Woman with a ladle','hema|Man with a ladle','hemb|Woman on the step','hemc|Man mending a wheel','hemd|Child in a blue hat']),
 ('The Western Stair and Hollowhearth',['beren|Beren','wfather|The girl\'s father','grazer|The grazer','dappa|Forge apprentice','dappb|Forge apprentice','dappc|Forge apprentice','qporter|The porter','qflour|The flour carrier','qgran|Grandmother on her case','umbrella|Lady with an umbrella','hcook|The cook of the pipe kitchen','hcrew|Kitchen hand','valvew|The gauge hand','tmum|The mother','tdad|The father','tubeboy|The boy at the tube','tgran|The old tenant','airman|The air clerk','liftman|The liftman','peggirl|The laundry girl'])]),
('foes','Monsters','What he has to fight.',[
 ('The Seam of Hours',['gearmite|Gear-mite','windup|Wind-up soldier','pendulum|Pendulum automaton','cuckoo|Cuckoo turret']),
 ('Under the mill',['rat|Hollow Rat','spitrat|Spitting Rat','ratpiper|Rat Piper','spider|Cellar Spider','roach|Iron Roach','ratking|The Rat King']),
 ('Bandits and the keep',['bandit|Mudgrin Cutthroat','slinger|Mudgrin Slinger','snag|Lieutenant Snag','baron|Baron Verek Mudgrin','brute|Ogre Brute']),
 ('Woods, bogs and caves',['wolf|Grey Wolf','bat|Cave Bat','slime|Bog Slime','mslime|Slimelet','spore|Sporeling','rotmother|The Rot Mother','stalker|Reed Stalker','imp|Ember Imp','mimic|Mimic']),
 ('Bone and stone',['skel|Skeleton','archer|Bone Archer','knight|Stilled Knight','stonemonk|A Stone Attendant'])]),
('spare','Not used yet','Finished and animated, waiting for a chapter that needs them.',[
 ('The dragon',['-cindermaw|The dragon']),
 ('Clockwork',['-bellgolem|Bell golem','-escapement|The Escapement']),
 ('Deep in the Capwood',['-shambler|Capcap shambler','-puffball|Puffball floater','-creeper|Mycelium creeper','-fungalstag|Fungal stag']),
 ('Night',['-wisp|Unbound wisp','-lanternmoth|Lantern moth','-shade|Hour-shade','-wraith|Hour-hand wraith']),
 ('Turned to stone',['-statue|Stilled soldier','-gargoyle|Stone gargoyle','-mossgolem|Moss golem','-cherub|Cracked cherub']),
 ('High wind',['-harpy|Mountain harpy','-galesprite|Gale sprite','-ram|Crag ram','-cloudeel|Cloud eel']),
 ('The bog',['-bogfrog|Bog bruiser','-leech|Marsh leech','-bogwitch|Bog witch','-reedstalker|Reed stalker, first version']),
 ('More bandits',['-bomber|Bomber','-shieldgob|Shieldbearer','-houndmaster|Houndmaster','-hexer|Hexer','-hound|Bandit hound'])]),
('tries','First tries','Versions that lost out to the ones above, kept for reference.',[
 ('The hero',['-fighter_scarf|Swordsman with a scarf','-try_v1|Large study','-try_v2|Small study','-try_v3|Smallest study','-try_p2|Scarf, second version','-try_p3|Scarf, third version','-try_pro|Warrior, first size','-try_v3w|Warrior, another method']),
 ('The hero\'s other jobs, first outfits',['-old_archer|Archer in blue','-old_thief|Thief in blue','-old_mage|Mage in blue']),
 ('The dragon',['-drg_a|Dragon A','-drg_b|Dragon B, the serpent','-drg_d|Dragon D','-drg_e|Dragon E','-drg_f|Dragon F']),
 ('The hooded sovereign',['-sov96|Larger canvas'])]),
('looks','Outfits and changes','Tests of changing a finished character: other clothes, stone, frost, poison.',[
 ('Stone versions',['-st_grub|King Grubnose','-st_wick|Old Wick','-st_dimble|Dimble','-st_baron|Baron Verek']),
 ('Changed animations',['-ed_elite_rat|Elite rat','-ed_poisoned_rat|Poisoned rat','-ed_frozen_warrior|Frozen warrior','-ed_thief_on_warrior|Thief\'s clothes on the warrior']),
 ('The dressing doll',['-doll|Bare body','-dressed|Dressed again']),
 ('Clothes, each a layer of its own',[])])]
PROPS=['Millstone','Grain sacks','Rat nest','Broken barrel','Small chest','Crates and cobwebs','Ladder','Cage trap','Rusty gears','Chain and hook','Stone well','Broken barrow','Workbench','Rotten timber','Pulley frame','Bundled logs',"The Rat King's throne",'Open chest of gold','Hoard of clocks and spoons','Wheel of old cheese']
VFX=[('bite','Bite'),('hit','Hit'),('whirlwind','Whirlwind'),('timebolt','Time bolt'),('stasis','Stasis'),('undo','Undo'),('heal','Healing'),('portal','Portal'),('stonecurse','The stone curse'),('screech','Screech'),('plague2','Plague cloud'),('plague','Plague cloud, first try'),('swarm','Rat swarm')]
HANDS=[('hero','His hand, open'),('heroc','His hand, closing'),('grell',"Grell's hand"),('tobin',"Tobin's hand"),('ashlow',"Ashlow's hand"),('light','The hand of light, open'),('lightc','The hand of light, closed'),('gripg','Two hands, clasped')]
HPICK={'hero_open':'His hand, open','hero_shut':'His hand, shut','grell':"Grell's hand",'tobin':"Tobin's hand",'ashlow':"Ashlow's hand",'light_open':'The hand of light, open','light_shut':'The hand of light, shut'}
SFX=[('clock_tick','Clock tick and tock',1),('rat_squeak','Rat squeak',0),('rat_scurry','Rats scurrying',0),('rat_bite','Rat bite',0),('rat_death','Rat death',0),('ratking_screech','Rat King screech',0),('ratking_step','Rat King step',0),('mill_grind','Millstone grinding',0),('cellar_ambience','Cellar air',0),('chest_open','Chest opening',0),('coins','Coins',0),('portal_enter','Into the portal',0),('rewind','Time rewinding',0),('stone_creep','Stone creeping',0),('sword_slash','Sword slash',0),('shield_bash','Shield bash',0),('plague_hiss','Plague hiss',0)]

def pal(im):
    """lossless PNG, with a palette when there are 256 colours or fewer"""
    a=np.asarray(im.convert('RGBA')).copy();a[a[...,3]==0]=0;u,inv=np.unique(a.reshape(-1,4),axis=0,return_inverse=True);b=io.BytesIO()
    if len(u)<=256:
        P=Image.fromarray(inv.reshape(a.shape[:2]).astype(np.uint8),'P');P.putpalette([int(v) for c in u for v in c[:3]]);P.save(b,'PNG',optimize=True,transparency=bytes(int(c[3]) for c in u))
    else:Image.fromarray(a).save(b,'PNG',optimize=True)
    return b.getvalue()
def put(p,im):
    os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'wb').write(pal(im))
def flat(d,C):
    for f in glob.glob(d+'/*.png'):
        m=RX.match(os.path.basename(f))
        if m:C.setdefault(m[1],{}).setdefault(m[2],{})[int(m[3])]=f
def rots(d,C):
    for k in D8:
        if os.path.exists(f'{d}/{k}.png'):C.setdefault('still',{})[k]={0:f'{d}/{k}.png'}
def nested(d,C):  # <clip>[-hash]/<direction>/frame_000.png
    for f in glob.glob(d+'/*/*/frame_*.png'):
        q=f.split('/');C.setdefault(re.sub(r'-[0-9a-f]{8}$','',q[-3]),{}).setdefault(q[-2],{})[int(q[-1][6:-4])]=f
def short(s,n=420):  # whole phrases only
    return s if len(s)<=n else s[:max(s.rfind(', ',0,n),s.rfind('. ',0,n))]
def meta(d):
    try:return json.load(open(d+'/metadata.json'))['states'][0]['character']
    except Exception:return {}
def find(i):
    """(clips, account id) for one entry"""
    C={};m={}
    alias={'try_v1':'ref/out/v3_1','try_v2':'ref/out/v3_2','try_v3':'ref/out/v3_3','try_p2':'ref/out/pro2','try_p3':'ref/out/pro3','try_pro':'pl/pro','try_v3w':'pl/v3','sov96':'ref/out/sov96','cindermaw':'pl/cinder/c'}
    if i.startswith('drg_'):src=W+'pl/cinder/'+i[4:]
    elif i.startswith('old_'):src=W+'pl/chars/hero_'+i[4:]
    elif i in alias:src=W+alias[i]
    elif i=='doll':src=W+'plapi/ex/bb34940c';nested(src+'/Idle/animations',C)
    elif i=='dressed':rots(W+'pl/eq/export/dressed/rotations',C);nested(W+'pl/eq/export/dressed/animations',C);return C,{}
    elif i.startswith('st_'):rots(W+'pl/stone/'+i[3:],C);return C,{}
    elif i.startswith('ed_'):
        for f in glob.glob(f'{ROOT}/art/pixellab_batch4/edits/{i[3:]}_walk_*.png'):C.setdefault('walk',{}).setdefault('south-east',{})[int(f[:-4].split('_')[-1])]=f
        return C,{}
    elif i.startswith('eq_'):rots(W+'pl/eq/export/items/'+i[3:]+'/rotations',C);nested(W+'pl/eq/export/items/'+i[3:]+'/animations',C);return C,{}
    else:
        src=W+'pl/chars/'+i
        if not os.path.isdir(src):src=W+'ref/out/'+('sov80' if i=='sov' else i)
    m=meta(src)
    if i not in('hero_archer','hero_thief','hero_mage'):  # those three were drawn again: the first ones are old_*
        for s in('anim','anim2'):flat(f'{src}/{s}',C)
        rots(src+'/Idle/rotations',C)
    else:m={}
    for base in(f'{ROOT}/art/px/{i}',f'{ROOT}/art/px_unused/{i}'):
        flat(base+'/anim',C);rots(base+'/rotations',C)
    for k in list(C):
        if re.match(r'[ai]\d_',k):C['take '+k[1]+', '+k[3:]]=C.pop(k)
    return C,m
def sheet(i):
    """pack one entry: every clip and direction on one picture, and the crop for the line-up"""
    C,m=find(i)
    if not C:return i,None
    ims={f:Image.open(f).convert('RGBA') for c in C.values() for d in c.values() for f in d.values()}
    w=max(x.width for x in ims.values());h=max(x.height for x in ims.values());ks=sorted(C,key=lambda k:(ORD.index(k) if k in ORD else 50,k))
    rows=[(k,d) for k in ks for d in D8 if d in C[k] and k!='still'];cols=max([len(C[k][d]) for k,d in rows]+[len(C.get('still',{}))])
    R=(1 if 'still' in C else 0);sh=Image.new('RGBA',(cols*w,(len(rows)+R)*h));cl={}
    def paste(f,cx,cy):x=ims[f];sh.paste(x,(cx*w+(w-x.width)//2,cy*h+(h-x.height)//2))
    if R:
        for q,d in enumerate([d for d in D8 if d in C['still']]):paste(C['still'][d][0],q,0);cl.setdefault('still',{})[d]=[0,1,q]
    for r,(k,d) in enumerate(rows):
        F=[C[k][d][t] for t in sorted(C[k][d])]
        for q,f in enumerate(F):paste(f,q,r+R)
        cl.setdefault(k,{})[d]=[r+R,len(F),0]
    put(f'{OUT}/sheets/{i}.png',sh)
    # the line-up: idle, facing the front right, or whatever is nearest and not empty
    for k,d in [(k,d) for k in('idle','walk','still') for d in('south-east','south','south-west','east')]+[(k,d) for k in cl for d in cl[k]]:
        if k not in cl or d not in cl[k]:continue
        r,c,q=cl[k][d];fr=[sh.crop(((q+t)*w,r*h,(q+t+1)*w,(r+1)*h)) for t in range(c)];bb=[x.getbbox() for x in fr if x.getbbox()]
        if bb:break
    else:return i,None
    bx=(min(b[0] for b in bb),min(b[1] for b in bb),max(b[2] for b in bb),max(b[3] for b in bb))
    return i,dict(m=m,w=w,h=h,cl=cl,n=len(ims),rows=len(rows),F=[x.crop(bx) for x in fr],show=[k,d],foot=bx[3])
def grid(src,k):
    A=Image.new('RGBA',(16*32,4*32));n=0
    for t in range(64):
        f=f'{src}/{k}_{t:02d}.png'
        if os.path.exists(f):A.paste(Image.open(f).convert('RGBA').resize((32,32),0),((t%16)*32,t//16*32));n+=1
    if n:put(f'{OUT}/icons/{k if src.endswith("ic2/raw") else "test_"+k}.png',A)
def main():
    try:acc={x['id']:x for x in json.load(open(W+'plapi/characters.json'))}
    except Exception:acc={}
    st={}
    for f,a in(('pl/looks_state.json',''),('pl/legend_state.json','_legend'),('pl/rags_state.json','_rags')):
        try:
            for k,v in json.load(open(W+f)).items():
                if isinstance(v,dict) and 'cid' in v:st[k+a]=v['cid']
        except Exception:pass
    st['doll']='bb34940c-2209-4557-933b-4b56c308c9d9'
    try:old={x['id']:x for s in json.load(open(OUT+'/data.json'))['sections'] for g in s.get('groups',[]) for x in g['items']}
    except Exception:old={}
    seen={}
    for d in sorted(glob.glob(W+'pl/eq/export/items/*')):
        b=os.path.basename(d);slot,rest=b.split('-',1);rest=re.sub(r'-[0-9a-f]{8}$','',rest).replace('-',' ');rest=re.sub(r'^a (simple )?','',rest)
        n=len(glob.glob(d+'/animations/*'));k=slot+rest
        if k not in seen or n>seen[k][0]:seen[k]=(n,b,rest[0].upper()+rest[1:])
    S[4][3][3][1].extend(f'-eq_{b}|{n}' for _,b,n in sorted(seen.values(),key=lambda v:v[1]))
    with Pool() as pool:B=dict(pool.imap_unordered(sheet,[e.lstrip('-').split('|')[0] for _,_,_,g in S for _,L in g for e in L]))
    secs=[];tot=dict(chars=0,frames=0,clips=0)
    for sid,sn,note,groups in S:
        row=[];gs=[]
        for gn,items in groups:
            L=[]
            for e in items:
                used=0 if e[0]=='-' else 1;i,n=e.lstrip('-').split('|')[:2]
                if not B[i]:
                    if i in old and os.path.exists(f'{OUT}/sheets/{i}.png'):L.append(old[i]);print('kept',i)
                    else:print('MISSING',i)
                    continue
                q=B[i];m=q['m'];w,h,cl=q['w'],q['h'],q['cl']
                a=acc.get(st.get(i) or m.get('id'),{})
                desc=(a.get('prompt') or m.get('prompt') or '').strip();desc=desc.split('. '+'hand-pixelled')[0]
                it=dict(id=i,n=n,used=used,w=w,h=h,clips=cl,desc=short(desc),made=(a.get('created_at') or m.get('created_at') or '')[:10])
                it['show']=q['show'];it['foot']=q['foot'];row.append((it,q['F']));L.append(it);tot['chars']+=1;tot['frames']+=q['n'];tot['clips']+=q['rows']
            gs.append(dict(n=gn,items=L))
        # one picture for the whole line-up
        Wd=2048;x=y=hh=0;pl=[]
        for it,F in row:
            fw,fh=F[0].size;n=len(F)
            if x+(fw+1)*n>Wd:x=0;y+=hh+1;hh=0
            it['row']=[x,y,fw,fh,n];pl+=[(f,x+t*(fw+1),y) for t,f in enumerate(F)];x+=(fw+1)*n;hh=max(hh,fh)
        if pl:
            A=Image.new('RGBA',(Wd,y+hh))
            for f,px,py in pl:A.paste(f,(px,py))
            put(f'{OUT}/rows/{sid}.png',A)
        secs.append(dict(id=sid,n=sn,note=note,groups=gs))
        print(sid,sum(len(g['items']) for g in gs))
    # icons: the one chosen, and the 64 it was chosen from
    T=ROOT+'/tools/icons/';picks=json.load(open(T+'picks.json'));ic=[]
    for l in open(T+'list.txt',encoding='utf8').read().strip().split('\n'):
        _,k,p=l.split('|');ic.append(dict(id=k,p=p,pick=picks[k]))
    with Pool() as pool:pool.starmap(grid,[(W+'pl/ic2/raw',x['id']) for x in ic]+[(W+'pl/icons/raw',k) for k in('heart','shield','sword')])
    shutil.copy(T+'atlas.png',OUT+'/icons/_chosen.png')
    # props, effects, hands, sound
    os.makedirs(OUT+'/props',exist_ok=True);os.makedirs(OUT+'/fx',exist_ok=True);os.makedirs(OUT+'/hands',exist_ok=True);os.makedirs(OUT+'/sound',exist_ok=True);pr=[]
    for t,n in enumerate(PROPS):
        f=f'{ROOT}/art/pixellab_batch4/props/'+(f'a_frame_{t}.png' if t<16 else f'b_frame_{t-16}.png');im=Image.open(f);put(f'{OUT}/props/{t}.png',im);pr.append(dict(id=str(t),n=n,w=im.width,h=im.height))
    fx=[]
    for k,n in VFX:
        d=f'{ROOT}/art/pixellab_batch4/vfx/{k}' if os.path.isdir(f'{ROOT}/art/pixellab_batch4/vfx/{k}') else W+'pl/vfx/'+k;js=glob.glob(d+'/*.json')
        if not js:print('MISSING fx',k);continue
        F=json.load(open(js[0]))['frames'];F=list(F.values()) if isinstance(F,dict) else F;put(f'{OUT}/fx/{k}.png',Image.open(js[0][:-5]+'.png').convert('RGBA'))
        fx.append(dict(id=k,n=n,f=[[q['frame'][z] for z in 'xywh']+[q.get('duration',83)] for q in F]))
    hd=[]
    for k,n in HPICK.items():
        im=Image.open(f'{ROOT}/art/px_hands/{k}.png');put(f'{OUT}/hands/{k}.png',im);hd.append(dict(id=k,n=n,used=1,w=im.width,h=im.height))
    for k,n in HANDS:
        for t,f in enumerate(sorted(glob.glob(f'{W}pl/hands/{k}_*[0-9].png'))):
            im=Image.open(f);o=os.path.basename(f)[:-4];put(f'{OUT}/hands/t_{o}.png',im);hd.append(dict(id='t_'+o,n=f'{n}, take {t+1}',used=0,w=im.width,h=im.height))
    sd=[]
    for k,n,u in SFX:shutil.copy(f'{ROOT}/art/viewer/kit/sfx/{k}.mp3',OUT+'/sound/');sd.append(dict(id=k,n=n,used=u))
    for t in(1,2):
        f=f'{W}plapi/mus/title_{t}.mp3'
        if os.path.exists(f):subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-map','0:a','-map_metadata','-1','-c','copy',f'{OUT}/sound/title_{t}.mp3'],check=True)
        sd.append(dict(id=f'title_{t}',n=f'Title theme, take {t}',used=0,music=1))
    data=dict(sections=secs,icons=ic,tests=['heart','shield','sword'],props=pr,fx=fx,hands=hd,sound=sd,total=tot)
    json.dump(data,open(OUT+'/data.json','w',encoding='utf8'),separators=(',',':'),ensure_ascii=False)
    print(tot,'icons',len(ic),'hands',len(hd),'fx',len(fx),'sound',len(sd))
def originals(z):
    """the untouched files in named folders, for keeping: python3 tools/pixellab_library.py <work folder> <out.zip>"""
    import zipfile
    data=json.load(open(OUT+'/data.json'));bad=lambda n:re.sub(r'[\\/:*?"<>|]','',n);B4=ROOT+'/art/pixellab_batch4/'
    with zipfile.ZipFile(z,'w',zipfile.ZIP_STORED) as Z:
        done=set()
        def add(f,n):
            if n in done:print('twice',n);return
            done.add(n);Z.write(f,'PixelLab library/'+n)
        for s in data['sections']:
            for g in s['groups']:
                names=set()
                for i in g['items']:
                    n=bad(i['n']);t=2
                    while n in names:n=bad(i['n'])+f' {t}';t+=1
                    names.add(n)
                    for k,ds in find(i['id'])[0].items():
                        for d,F in ds.items():
                            for t,f in F.items():add(f,f"{s['n']}/{bad(g['n'])}/{n}/{bad(k)}/{d}"+('' if k=='still' else f'_{t:02d}')+'.png')
        for i in data['icons']:
            for t in range(64):add(f"{W}pl/ic2/raw/{i['id']}_{t:02d}.png",f"Icons/{i['id']}/{t+1:02d}{' (in the game)' if t==i['pick'] else ''}.png")
        for k in data['tests']:
            for t in range(64):
                f=f'{W}pl/icons/raw/{k}_{t:02d}.png'
                if os.path.exists(f):add(f,f'Icons/first test, {k}/{t+1:02d}.png')
        for p in data['props']:t=int(p['id']);add(B4+'props/'+(f'a_frame_{t}.png' if t<16 else f'b_frame_{t-16}.png'),f"Props/{bad(p['n'])}.png")
        for x in data['fx']:
            d=B4+'vfx/'+x['id'] if os.path.isdir(B4+'vfx/'+x['id']) else W+'pl/vfx/'+x['id']
            for f in glob.glob(d+'/*'):
                if f.endswith(('.png','.gif','.json')):add(f,f"Effects/{x['n']}/"+os.path.basename(f))
        for h in data['hands']:add(f'{ROOT}/art/px_hands/{h["id"]}.png' if h['used'] else f'{W}pl/hands/{h["id"][2:]}.png',f"Hands/{bad(h['n'])}.png")
        for x in data['sound']:
            f=B4+f'sfx/{x["id"]}.wav';e='.wav'
            if not os.path.exists(f):f=f'{OUT}/sound/{x["id"]}.mp3';e='.mp3'
            add(f,f"{'Music' if x.get('music') else 'Sounds'}/{bad(x['n'])}{e}")
        print(len(done),'files')
def web():
    """dist/pixellab/: the same page with its pictures bundled by group, so it goes up as a few dozen files"""
    import base64
    data=json.load(open(OUT+'/data.json'));O=ROOT+'/dist/pixellab';shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'/packs');where={}
    def pack(n,L):
        L=[f for f in L if f not in where]
        if L:json.dump({f:base64.b64encode(open(f'{OUT}/{f}','rb').read()).decode() for f in L},open(f'{O}/packs/{n}.json','w'),separators=(',\n',':'))
        for f in L:where[f]=n
    for s in data['sections']:
        for t,g in enumerate(s['groups']):pack(f"{s['id']}{t}",[f"sheets/{i['id']}.png" for i in g['items']])
    for d in('icons','props','fx','hands'):pack(d,sorted(d+'/'+f for f in os.listdir(f'{OUT}/{d}') if f!='_chosen.png'))
    for f in ['index.html','icons/_chosen.png']+['rows/'+f for f in os.listdir(OUT+'/rows')]+['sound/'+f for f in os.listdir(OUT+'/sound')]:
        os.makedirs(os.path.dirname(f'{O}/{f}'),exist_ok=True);shutil.copy(f'{OUT}/{f}',f'{O}/{f}')
    data['packs']=where;json.dump(data,open(O+'/data.json','w',encoding='utf8'),separators=(',',':'),ensure_ascii=False)
if __name__=='__main__':
    if len(sys.argv)>2:originals(sys.argv[2])
    else:main();web()
