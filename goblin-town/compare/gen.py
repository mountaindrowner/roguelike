import json,re,struct,html
L=json.load(open('list.json'))
D='/home/user/roguelike/goblin-town/compare/img/a/'
def size(p):
    b=open(p,'rb').read(24);return struct.unpack('>II',b[16:24])
NAMES={'village':'Goblin village','blossom':'Blossom grove','mist':'The Mistlands','shroom':'Mushroom wood','lava':"Cindermaw's lair",'cave':'Puzzle cave & hidden room','temple':'Drowned temple'}
TIME={'0.3':'0:00','6.4':'0:06','8.2':'0:08','9.4':'0:09','11.0':'0:11','14.2':'0:14','15.6':'0:15','17.6':'0:17','20.3':'0:20','21.6':'0:21','23.6':'0:23'}
cnt={'ok':0,'diff':0,'miss':0};secs=[];fixed=0
for area in NAMES:
    cards=[]
    for a,name,t,box,oa,oi,note,rt,bf in L:
        if a!=area:continue
        slug=re.sub(r'[^a-z0-9]+','_',(a+' '+name).lower()).strip('_')
        vw,vh=size(D+'v_'+slug+'.png')
        k={'c':'ok','d':'diff','m':'miss'}[rt]
        cnt[k]+=1
        lab={'ok':'Close match','diff':'Differs','miss':'Missing'}[k]
        if oi:
            ow,oh=size(D+'o_'+slug+'.png')
            ours=f'<div class="pane"><div class="box"><img src="img/a/o_{slug}.png" alt="Our sprite: {html.escape(oi)}" loading="lazy"></div><small>Ours · {html.escape(oi)} · {ow}×{oh}px</small></div>'
        else:
            ours='<div class="pane"><div class="box empty">Not built yet</div><small>Ours · none</small></div>'
        bef=''
        if bf=='b':
            bw,bh=size(D+'b_'+slug+'.png');bef=f'<div class="pane old"><div class="box"><img src="img/a/b_{slug}.png" alt="Our earlier sprite: {html.escape(name)}" loading="lazy"></div><small>Before · {bw}×{bh}px</small></div>'
        elif bf=='none':bef='<div class="pane old"><div class="box empty">Didn\'t exist</div><small>Before · none</small></div>'
        if bf: fixed+=1; ours=ours.replace('<small>Ours ·','<small>Now ·')
        cards.append(f'''<article class="pair {k}{' fixed' if bf else ''}"><header><h3>{html.escape(name)}</h3><span class="tag {k}">{lab}</span>{'<span class="tag new">Redrawn</span>' if bf else ''}</header>
<div class="panes{' three' if bf else ''}"><div class="pane vid"><div class="box"><img src="img/a/v_{slug}.png" alt="Trailer crop: {html.escape(name)}" loading="lazy"></div><small>Video · {TIME[t]} · {vw}×{vh}px</small></div>{bef}{ours}</div>
<p>{html.escape(note)}</p></article>''')
    secs.append(f'<section id="{area}"><h2>{NAMES[area]}</h2><div class="pairs">{"".join(cards)}</div></section>')
total=sum(cnt.values())
nav=''.join(f'<a href="#{k}">{v}</a>' for k,v in NAMES.items())
page=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Goblin Hollow: asset for asset</title>
<meta name="claude:search" content="Asset-by-asset comparison of a pixel-art goblin village and dungeon trailer: {total} objects cropped from the video, each next to the code-drawn sprite made to match it, with notes on what matches and what is missing.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:dark;--bg:#16121a;--ink:#eadfc4;--gold:#f0c860;--line:#3a3040;--card:#211b26;--ok:#7ad06a;--diff:#f0c860;--miss:#e0704a}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 'Pixelify Sans',system-ui,sans-serif;overflow-x:clip}}
.wrap{{max-width:1240px;margin:0 auto;padding:0 16px}}
header.top{{padding:28px 0 8px}}
h1{{font-size:44px;line-height:1.05;margin:0 0 10px;color:var(--gold);font-weight:600;text-shadow:3px 3px 0 #000;text-wrap:balance}}
h2{{font-size:30px;line-height:1.1;margin:40px 0 12px;font-weight:600}}
p{{max-width:72ch}}
a{{color:var(--gold)}}
nav{{position:sticky;top:0;z-index:3;background:#16121af0;border-bottom:2px solid #2a2230}}
nav .wrap{{display:flex;gap:6px;overflow-x:auto;padding:8px 16px}}
nav a{{flex:none;color:var(--ink);text-decoration:none;padding:6px 10px;border:2px solid var(--line);background:var(--card);font-size:14px}}
nav a:hover,nav a:focus-visible{{border-color:var(--gold);outline:none}}
html{{scroll-padding-top:64px}}
.tally{{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}}
.tally div{{background:var(--card);border:2px solid var(--line);padding:8px 14px;font-size:15px}}
.tally b{{font-size:26px;display:block;line-height:1;font-variant-numeric:tabular-nums}}
.tally .ok b{{color:var(--ok)}}.tally .diff b{{color:var(--diff)}}.tally .miss b{{color:var(--miss)}}
.pairs{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr));gap:12px}}
.pair{{background:var(--card);border:2px solid var(--line);padding:10px 12px 4px}}
.pair header{{display:flex;justify-content:space-between;align-items:center;gap:8px}}
.pair h3{{margin:0;font-size:19px;font-weight:600}}
.tag{{font-size:13px;padding:2px 8px;border:2px solid;flex:none}}
.pair header h3{{margin-right:auto}}
.tag.ok{{color:var(--ok)}}.tag.diff{{color:var(--diff)}}.tag.miss{{color:var(--miss)}}
.panes{{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}}
.panes.three{{grid-template-columns:1fr 1fr 1fr;gap:6px}}.panes.three .box{{height:140px}}
.old .box{{border-style:dashed;opacity:.8}}
.tag.new{{color:#9ad0ff;margin-left:auto}}.pair header .tag.new+.tag{{margin-left:0}}
.pair header{{flex-wrap:wrap}}
.filter{{display:flex;gap:8px;align-items:center;margin:4px 0 0;font-size:15px}}
body.only-fixed .pair:not(.fixed){{display:none}}
.box{{height:170px;position:relative;display:grid;place-items:center;background:#0e0b12;border:2px solid var(--line);overflow:hidden}}
.vid .box{{border-color:#7a5434}}
.box img{{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);object-fit:contain;image-rendering:pixelated}}
.box.empty{{color:var(--miss);font-size:15px;opacity:.85}}
small{{display:block;font-size:13px;opacity:.7;padding-top:4px;font-variant-numeric:tabular-nums}}
.pair p{{font-size:15px;margin:8px 0}}
footer{{margin:48px 0 32px;font-size:14px;opacity:.7}}
@media (max-width:520px){{h1{{font-size:32px}}.box{{height:130px}}}}
</style></head><body>
<div class="wrap"><header class="top"><h1>Asset for asset: video vs ours</h1>
<p>Every object here is cropped from the trailer and set beside the sprite we drew in code to match it. In this round we redrew {fixed} of them after studying the trailer's style: separate planks, brick and tile courses, straw strokes, warm-lit windows and light snow dusting. Those show three panes: <b>video</b>, our <b>before</b> sprite (dashed) and what we have <b>now</b>. Everything is scaled to fit the same box; the real pixel size is listed under each image. <a href="index.html">Back to the area-by-area comparison</a>.</p>
<div class="tally"><div><b>{total}</b>assets checked</div><div class="ok"><b>{cnt['ok']}</b>close match</div><div class="diff"><b>{cnt['diff']}</b>differ in a visible way</div><div class="miss"><b>{cnt['miss']}</b>not built yet</div><div><b style="color:#9ad0ff">{fixed}</b>redrawn this round</div></div>
<label class="filter"><input type="checkbox" onchange="document.body.classList.toggle('only-fixed',this.checked)"> Show only the redrawn assets</label>
</header></div>
<nav><div class="wrap">{nav}</div></nav>
<main class="wrap">{"".join(secs)}</main>
<div class="wrap"><footer>Video crops are taken from the uploaded trailer at the times shown, with no smoothing. Our sprites come straight from the gallery build, unlit and at frame 1.</footer></div>
</body></html>'''
open('/home/user/roguelike/goblin-town/compare/assets.html','w').write(page)
print(cnt,total)
