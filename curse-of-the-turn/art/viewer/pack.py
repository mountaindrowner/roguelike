import os,re,json,glob,sys
from PIL import Image
S='/tmp/claude-0/s/651263914179/scratchpad/'
sys.path.insert(0,S+'pl')
from roster3 import R as R3
from roster import R as R1
DIRS=['south','south-east','east','north-east','north','north-west','west','south-west']
FAM=[('The hero',['fighter','hero_archer','hero_mage','hero_thief']),
 ('Cellar vermin (new)',['spitrat','ratpiper','spider','roach','ratking']),
 ('Clockwork (new)',['gearmite','windup','pendulum','cuckoo','bellgolem','escapement']),
 ('Capwood fungal (new)',['shambler','puffball','creeper','fungalstag']),
 ('The Unbound, night (new)',['wisp','lanternmoth','shade','wraith']),
 ('The Stilled, stone (new)',['statue','gargoyle','mossgolem','cherub']),
 ('High wind (new)',['harpy','galesprite','ram','cloudeel']),
 ('The bog (new)',['bogfrog','leech','bogwitch','reedstalker']),
 ('Bandits (new)',['bomber','shieldgob','houndmaster','hexer','hound']),
 ('Party heroes (earlier)',['ranger','rogue','dwarf','tiefling','orc','firbolg','gnome','bear']),
 ('Monsters (earlier)',['rat','bat','slime','mslime','spore','bandit','slinger','snag','archer','skel','knight','wolf','brute','imp','mimic','baron','rotmother']),
 ('People of Tumbledown (earlier)',['grub','nettle','bramble','fennel','villager1','villager2','snout','pebble','wick','dimble','marigold','dunnet']),
]
EXTRA=[('Prologue cast (earlier)',[(n,S+'ref/out/'+n) for n in ['lark','quill','sorrel','tess','thorne','sov80','sov96','pro1','pro2','pro3','v3_1','a1']]),
 ('Cindermaw, the dragon (earlier)',[('cindermaw',S+'pl/cinder/c')]+[('cindermaw_'+x,S+'pl/cinder/'+x) for x in 'abdef']),
 ('Style tests (earlier)',[('style_pro',S+'pl/pro'),('style_pro48',S+'pl/pro48'),('style_v3',S+'pl/v3')])]
def desc(root,name):
    try:return json.load(open(root+'/metadata.json'))['states'][0]['character']['prompt']
    except Exception:
        for R in (R3,R1):
            if name in R:return R[name][3]
    return ''
rx=re.compile(r'^(.*)_('+'|'.join(sorted(DIRS,key=len,reverse=True))+r')_(\d+)\.png$')
def collect(name,root):
    clips={}
    rot=root+'/Idle/rotations'
    if os.path.isdir(rot):
        fr=[(d,rot+f'/{d}.png') for d in DIRS if os.path.exists(rot+f'/{d}.png')]
        for d,f in fr:clips.setdefault('standing',{})[d]=[f]
    for sub in ['anim','anim2']:
        for f in glob.glob(root+f'/{sub}/*.png'):
            m=rx.match(os.path.basename(f))
            if not m:continue
            an=m[1];clips.setdefault(an,{}).setdefault(m[2],[]).append((int(m[3]),f))
    if name=='fighter':
        for f in glob.glob(S+'ref/wait/fighter/*.png'):
            m=rx.match(os.path.basename(f))
            if m:clips.setdefault(m[1],{}).setdefault(m[2],[]).append((int(m[3]),f))
    for an,ds in clips.items():
        for d,v in ds.items():
            if v and isinstance(v[0],tuple):v.sort();ds[d]=[f for _,f in v]
    return clips
out=[];tot=0
def pack(name,root,group):
    global tot
    clips=collect(name,root)
    if not clips:return
    ims={};W=H=0
    for an,ds in clips.items():
        for d,fs in ds.items():
            for f in fs:
                im=Image.open(f).convert('RGBA');ims[f]=im;W=max(W,im.width);H=max(H,im.height)
    rows=[(an,d) for an in clips for d in DIRS if d in clips[an]]
    cols=max(len(clips[an][d]) for an,d in rows)
    sh=Image.new('RGBA',(cols*W,len(rows)*H),(0,0,0,0));meta={}
    for r,(an,d) in enumerate(rows):
        for i,f in enumerate(clips[an][d]):
            im=ims[f];sh.alpha_composite(im,(i*W+(W-im.width)//2,r*H+(H-im.height)))
        meta.setdefault(an,{})[d]=[r,len(clips[an][d])]
    fn=f'sheets/{name}.png';sh.save(S+'viewer/'+fn,optimize=True);tot+=os.path.getsize(S+'viewer/'+fn)
    order=['standing','idle','walk','attack','cast','hurt','down']
    clipsorted={k:meta[k] for k in sorted(meta,key=lambda k:(order.index(k) if k in order else 50,k))}
    out.append({'id':name,'group':group,'w':W,'h':H,'src':fn,'clips':clipsorted,'desc':desc(root,name)})
for g,names in FAM:
    for n in names:pack(n,S+'pl/chars/'+n,g)
for g,lst in EXTRA:
    for n,root in lst:pack(n,root,g)
json.dump(out,open(S+'viewer/data.json','w'))
print(len(out),'characters',sum(len(c['clips']) for c in out),'clips',sum(sum(v[1] for d in c['clips'].values() for v in d.values()) for c in out),'frames',tot//1024,'KB')
missing=[n for g,ns in FAM for n in ns if not any(c['id']==n for c in out)];print('missing',missing)
