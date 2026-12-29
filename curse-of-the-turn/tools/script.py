#!/usr/bin/env python3
"""Writes the script down: every line the game has, every line the story gives, and what is still to write.

    node tools/lines.js        reads src/*.js            -> script/lines.json   (every piece of text in the game)
    python3 tools/script.py    reads the three records   -> script/*.md, and counts each draft in script/drafts/

Kept by hand: script/people.json (who each speaker id is, what part they play, whether they are voiced)
and script/story.json (every quoted line in STORY.md, with who says it and what each section still needs).
STORY.md is the master; if it changes, story.json is read again from it.
"""
import json, os, re, difflib, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = lambda *a: os.path.join(ROOT, *a)
load = lambda *a: json.load(open(J(*a), encoding='utf-8'))

LINES = load('script', 'lines.json')['lines']
STORY = load('script', 'story.json')['acts']
PEOPLE = load('script', 'people.json')
CAST = load('voice', 'cast.json')
VSCRIPT = load('voice', 'script.json')['lines']

# ---------------------------------------------------------------- the scenes, in the order they are played
SCENES = [
    ('Prologue', 'The Last Turn: the white tower (C01.1)', ['97b_lastturn.js', '97c_lasthand.js']),
    ('C01', 'The Hollow: he wakes (C01.2)', ['90zo_hollow.js']),
    ('C01', 'One more passenger: the cart (C01.2 and the ride of C01.3)', ['75b_cart.js']),
    ('C01', 'First steps: what he is told to do, the gear, the first Knot', ['75_tutor.js']),
    ('C01', 'The Watch (C01.3)', ['90n_watch.js']),
    ('C02', "Tobin's pump (C02.1)", ['90q_tobin.js']),
    ('C02', "The missing hand: Tess's clock (C02.1)", ['90u_clock.js']),
    ('C02', "Bramble's stew (C02.2)", ['90r_stew.js']),
    ('C02', "Dunnet's mill (C02.2 and the way home in C02.3)", ['90s_mill.js']),
    ('C02', 'A shift changes (C02.2)', ['90t_shift.js']),
    ('C02', 'Rowcross and the washing green (C02.3)', ['90p_rowcross.js']),
    ('C03', 'The shrine road (C03.1)', ['90v_shrine.js']),
    ('C03', 'The house with the second cup (C03.1, C03.2)', ['90w_ashlow.js']),
    ('C03', 'The stone garden (C03.3)', ['90x_garden.js']),
    ('C03', 'The Sunken Dial (C03.3)', ['90y_sunk.js']),
    ('C03', 'His Majesty resumes (C03.3)', ['90z_king.js']),
    ('C04', 'The toll road (C04.1)', ['90zb_toll.js']),
    ('C04', 'Under the roots (C04.1)', ['90zc_roots.js']),
    ('C04', "Mudgrin's Keep (C04.1, C04.2)", ['90zd_keep.js']),
    ('C05', 'Lantern Night (C05.1)', ['90ze_lantern.js']),
    ('C05', 'Something enormous (C05.2)', ['90zf_eye.js']),
    ('Any time', 'People of the Vale: what they say when he talks to them', ['71_npcs.js']),
    ('Any time', 'Shops, the inn, the bench and the notice board', ['65_dialog.js']),
    ('Any time', "Bosses, and Inch's hints", ['72_quests.js']),
    ('Any time', 'Places: first visits and the old dungeons', ['70_maps.js', '90l_grove.js']),
    ('Any time', 'Knots', ['73_winding.js']),
]
PLACED = {f for _, _, fs in SCENES for f in fs}
SPOKEN = ('line', 'narr', 'pass', 'tip', 'choice', 'other')
TEXT = ('look', 'journal', 'card', 'sys', 'desc')
KIND = {'look': 'What he sees when he looks at things', 'journal': 'The journal', 'card': 'Cards: the big words across the screen',
        'sys': 'Notes and refusals: the small words the game says', 'desc': 'Descriptions: abilities, jobs, gear, monsters, Knot gifts'}

# Words still in the code that a later file replaces, so they are never said: (file, function, first line, last line).
# None now: the first keep fight and the first Lantern Night were taken out of 72_quests.js on 25 Dec 2026.
DEAD = []
def dead(l):
    fn = l.get('fn', '').split('>')[0]
    return any(l['file'] == f and fn == n and a <= l['line'] <= b for f, n, a, b in DEAD)

# ---------------------------------------------------------------- who is who
BYID, PAT = {}, []
for p in PEOPLE['people']:
    for i in p['ids']:
        (PAT.append((re.compile('^' + re.escape(i).replace(r'\*', '.*') + '$'), p)) if '*' in i else BYID.__setitem__(i, p))
def person(w):
    if w in BYID: return BYID[w]
    for r, p in PAT:
        if r.match(w): return p
    return None
def people_of(l): return [person(w) for w in l['who'].split('|')]
def name_of(l):
    ps = [p for p in people_of(l) if p]
    if not ps: return l.get('name') or l['who']
    if len(ps) == 1 and ps[0]['key'] in ('riders', 'customers', 'buckets', 'conscripts', 'travellers', 'patrol', 'trayman', 'lnkids', 'lwv', 'onions') and (l.get('name2') or l.get('name')):
        return l.get('name2') or l['name']
    return ' / '.join(dict.fromkeys(p['name'] for p in ps))
VOICED = lambda p: p and p['voiced'] in ('yes', 'as')
def to_voice(l):
    return l['kind'] in ('line', 'narr', 'pass', 'tip', 'other') and not dead(l) and any(VOICED(p) for p in people_of(l))
plain = lambda t: re.sub(r'\s+', ' ', t.replace('*', '')).strip()
def md(t): return t.replace('|', '\\|').replace('<', '&lt;').replace('\n', ' ')
FILES = sorted({l['file'] for l in LINES})
for n, l in enumerate(LINES): l['_n'] = n
order = lambda l: (l['file'], l['line'], l['_n'])
import voice as VOICE
WM = VOICE.who_map(CAST)          # speaker id -> voice, exactly as tools/voice.py build gives it to the game
HAVE = {plain(v['text']) for v in VSCRIPT}
CLIPS = {v['key'] for v in VSCRIPT if os.path.exists(J('voice', v['voice'], v['key'] + '.mp3'))}

def write(name, parts):
    s = '\n'.join(parts).rstrip() + '\n'
    open(J('script', name), 'w', encoding='utf-8').write(s)
    return len(s)

HEAD = '> Written by `python3 tools/script.py`. Do not edit by hand: change the game or `script/people.json`, then run it again.\n'

# ---------------------------------------------------------------- 1. the spoken script of what is built
def bullets(ls):
    out, last, lastfn = [], None, None
    for l in ls:
        fn = l.get('fn', '').split('>')[0]
        if fn != lastfn or last is None or l['file'] != last['file']:
            out.append('\n`%s:%d%s`\n' % (l['file'], l['line'], ' ' + fn if fn else '')); lastfn = fn
        k, t, alt = l['kind'], md(l['text']), l.get('alt')
        same = last is not None and alt and l.get('how') == 'or' and last.get('alt') == alt and last['who'] == l['who'] and last['kind'] == k
        if same: out.append('  - or: %s' % t)
        elif k == 'choice' or l['who'] == 'you': out.append('- ▸ *He says:* %s' % t)
        elif l['who'] == 'narr' and k in ('narr', 'line', 'other'): out.append('- *%s*' % t)
        else:
            tag = {'pass': ' *(in passing)*', 'tip': ' *(a note on screen)*'}.get(k, '')
            if l['file'] == '65_dialog.js' and l.get('key') in VENDK: tag = ' *(%s)*' % VENDK[l['key']]
            out.append('- **%s**%s: %s' % (md(name_of(l)), tag, t))
        last = l
    return out

def count(ls):
    c = collections.Counter(l['kind'] for l in ls)
    v = [l for l in ls if to_voice(l)]
    bits = ['%d spoken' % (c['line'] + c['pass'] + c['tip'] + c['other']), '%d narration' % c['narr'], '%d things he can say' % c['choice']]
    return ', '.join(b for b in bits if not b.startswith('0 ')) + '. To voice: %d lines, %d characters.' % (len(v), sum(len(plain(l['text'])) for l in v))

def spoken():
    o = ['# The script of what is built: everything said', '', HEAD,
         'Every line the game can say, in the order it is played. Read from the code by `tools/lines.js`.', '',
         '- **Name**: a spoken line. *Italics alone*: narration. ▸ *He says*: a choice on screen; the courier has no voice.',
         '- *or*: another wording of the same line; the game picks one, by what has happened or by chance.',
         '- `{name}` and the like are filled in by the game. The grey line gives the file and line in `src/`.', '']
    ch = None
    for c, title, fs in SCENES:
        ls = sorted([l for l in LINES if l['file'] in fs and l['kind'] in SPOKEN and not dead(l)], key=order)
        if not ls: continue
        if c != ch: o += ['', '## ' + {'Any time': 'Any time: not tied to one chapter'}.get(c, c), '']; ch = c
        o += ['### ' + title, '', '*' + count(ls) + '*']
        if fs == ['71_npcs.js']:
            by = collections.OrderedDict()
            for l in ls: by.setdefault(name_of(l) if l['kind'] != 'choice' else None, []).append(l)
            cur = None; groups = collections.OrderedDict()
            for l in ls:          # a choice belongs to the person he is talking to: the last one who spoke on that source line
                if l['kind'] != 'choice' and l['who'] != 'narr': cur = name_of(l)
                groups.setdefault(cur or 'Narration', []).append(l)
            for n, g in groups.items(): o += ['', '#### ' + n] + bullets(g)
        else: o += bullets(ls)
    d = sorted([l for l in LINES if dead(l) and l['kind'] in SPOKEN], key=order)
    if d: o += ['', '## Left over: in the code, never said', '', 'Later files replace these functions whole. %d lines.' % len(d), ''] + bullets(d)
    rest = sorted([l for l in LINES if l['file'] not in PLACED and l['kind'] in SPOKEN], key=order)
    if rest: o += ['', '## Elsewhere in the code', ''] + bullets(rest)
    return write('ACT1_SPOKEN.md', o)

# ---------------------------------------------------------------- 2. everything read, not said
def text():
    o = ['# The script of what is built: everything read', '', HEAD,
         'Words on screen that nobody says: what he sees when he looks at a thing, the journal, the cards, the small notes, and the descriptions in the menus.',
         'None of this is voiced.', '']
    for k in TEXT:
        ls = sorted([l for l in LINES if l['kind'] == k], key=order)
        o += ['', '## %s (%d)' % (KIND[k], len(ls)), '']
        f = None
        for l in ls:
            if l['file'] != f:
                f = l['file']; sc = [t for _, t, fs in SCENES if f in fs]
                o += ['', '### `%s`%s' % (f, ': ' + sc[0] if sc else ''), '']
            of = l.get('of') or l.get('title')
            o.append('- %s%s' % ('**%s**: ' % md(of) if of else '', md(l['text'])))
    return write('ACT1_TEXT.md', o)

# ---------------------------------------------------------------- 3. the cast
def roster():
    rows = []
    for p in PEOPLE['people']:
        ls = [l for l in LINES if l['kind'] in ('line', 'narr', 'pass', 'tip', 'other') and not dead(l) and p in people_of(l)]
        ch = [l for l in LINES if l['kind'] == 'choice'] if p['key'] == 'hero' else []
        maps = list(dict.fromkeys(l['map'] for l in ls if l.get('map')))
        rows.append((p, len(ls) or len(ch), sum(len(plain(l['text'])) for l in ls), maps))
    return rows

ROLE = ['narration', 'main', 'companion', 'antagonist', 'boss', 'vendor', 'quest', 'hero', 'background', 'object']
ROLEN = {'narration': 'Narration', 'main': 'Main', 'companion': 'Companion', 'antagonist': 'Antagonist', 'boss': 'Boss', 'vendor': 'Vendor',
         'quest': 'Quest giver', 'hero': 'The hero', 'background': 'Background', 'object': 'A thing'}
SAYV = {'done': 'yes, recorded', 'yes': 'yes', 'no': 'text', 'blocked': 'text (a child)', 'decide': '**to decide**', 'as': "yes, in the companion's voice"}
def sayv(p): return 'yes, in the voice of `%s`' % p['voice'] if p['voiced'] == 'as' and p.get('voice') else SAYV[p['voiced']]
# when a seller says it (the keys of VEND in src/65_dialog.js)
VENDK = {'back': 'when he comes back', 'ok': 'after a sale', 'no': 'not enough gold', 'bye': 'called after him as he goes', 'morn': 'when he wakes in the morning', 'eve': 'when she wakes him at evening'}

def cast():
    rows = roster()
    o = ['# The cast', '', HEAD,
         'The rule: ' + PEOPLE['rule'], '',
         '## Everyone who speaks in the game as built (Act I)', '',
         '| Who | Part | Voiced | Voice | Lines | Characters | Where | Note |', '|---|---|---|---|---:|---:|---|---|']
    tot = collections.Counter()
    for p, n, c, maps in sorted(rows, key=lambda r: (ROLE.index(r[0]['role']), -r[1])):
        v = p['voice']
        st = CAST['voices'].get(v, {}).get('status') if v else None
        voice = ('`%s` (%s)' % (v, st or '?')) if v else ('**none yet**' if p['voiced'] == 'yes' else '')
        o.append('| %s | %s | %s | %s | %d | %s | %s | %s |' % (md(p['name']), ROLEN[p['role']], sayv(p), voice, n, c or '', ', '.join(maps[:4]), md(p['note'])))
        if p['voiced'] in ('yes', 'as'): tot['lines'] += n; tot['ch'] += c; tot['have' if v else 'need'] += c; tot['nv' if v else 'nn'] += 1
    o += ['', 'The hero\'s count is the things he can choose to say. Characters are what a voice would have to read; lines the game can no longer reach are left out.', '',
          '**To voice in Act I: %d lines, %d characters.** %d characters belong to the %d voices already designed; %d characters belong to %d people who have no voice yet.'
          % (tot['lines'], tot['ch'], tot['have'], tot['nv'], tot['need'], tot['nn']),
          'In the recording script so far (`voice/script.json`, Chapter 1 only): %d lines, %d characters; %d recorded.'
          % (len(VSCRIPT), sum(len(v['text']) for v in VSCRIPT), len(CLIPS)), '']
    # the story's whole cast
    built = {s: p for p in PEOPLE['people'] for s in p['story']}
    C = collections.OrderedDict()
    for a in STORY:
        for c in a['chapters']:
            for s in c['sections']:
                for q in s['cast']:
                    e = C.setdefault(q['name'].replace('’', "'"), {'roles': collections.Counter(), 'ch': [], 'sp': 0, 'q': 0, 'act': a['act'], 'what': q.get('what', '')})
                    e['roles'][q['role']] += 1; e['sp'] += bool(q.get('speaks'))
                    if c['id'] not in e['ch']: e['ch'].append(c['id'])
                for l in s['lines']:
                    e = C.setdefault(l['speaker'].replace('’', "'"), {'roles': collections.Counter(), 'ch': [c['id']], 'sp': 0, 'q': 0, 'act': a['act'], 'what': ''})
                    e['q'] += 1
    VR = ('main', 'companion', 'antagonist', 'boss', 'vendor', 'quest')
    o += ['## Everyone in the story, all four acts', '',
          'From `STORY.md`, by the part they play. "Lines given" is how many of their lines the story writes out word for word; everything else they say is still to be written.',
          '"Built" means they already speak in the game.', '']
    def table(pred, title, note):
        rs = [(n, e) for n, e in C.items() if pred(e)]
        o.extend(['### %s (%d)' % (title, len(rs)), '', note, '', '| Who | Part | Chapters | Lines given | Speaks in | Built |', '|---|---|---|---:|---:|---|'])
        for n, e in rs:
            roles = ', '.join(r for r, _ in e['roles'].most_common(2)) or 'named only on a document'
            o.append('| %s | %s | %s | %s | %s | %s |' % (md(n), roles, ' '.join(e['ch']), e['q'] or '', ('%d sections' % e['sp']) if e['sp'] else '', 'yes' if n in built else ''))
        o.append('')
    table(lambda e: any(r in VR for r in e['roles']) , 'Voiced by the rule: main people, companions, antagonists, bosses, vendors, quest givers',
          'Children among them stay text: ElevenLabs will not make a child\'s voice.')
    table(lambda e: e['roles'].get('hero'), 'The hero', 'No voice. His lines in the story become choices on screen.')
    bg = [(n, e) for n, e in C.items() if not any(r in VR for r in e['roles']) and not e['roles'].get('hero')]
    o += ['### Background and crowds: text only (%d)' % len(bg), '']
    for a in STORY:
        names = ['%s%s' % (n, ' (speaks)' if e['sp'] or e['q'] else '') for n, e in bg if e['act'] == a['act']]
        o += ['**Act %s** (first seen): %s' % (a['act'], '; '.join(names)), '']
    return write('CAST.md', o), tot, C

# ---------------------------------------------------------------- 4. the story's lines, and what is still to write
norm = lambda t: re.sub(r'[^a-z0-9 ]', '', t.lower().replace('’', '').replace("'", '')).strip()
GAME = [(norm(l['text']), l) for l in LINES if l['kind'] in SPOKEN + ('look', 'card', 'sys') and not dead(l)]
def in_game(t, whole=True):
    if whole:      # the game often says one of the story's paragraphs as two or three lines
        parts = [x for x in re.split(r'(?<=[.!?…])\s+', t.replace(' … ', ' ')) if norm(x)]
        if len(parts) > 1 and all(in_game(x, False)[0] == 1 for x in parts): return 1, None
    t = norm(t); best, br = None, 0
    for g, gl in GAME:
        if t == g or (len(t) > 3 and re.search(r'(^| )' + re.escape(t) + r'( |$)', g) and len(g) < len(t) + 60): return 1, gl
        if abs(len(t) - len(g)) < max(20, len(t) * .6):
            r = difflib.SequenceMatcher(None, t, g).ratio()
            if r > br: br, best = r, gl
    return br, best

def story():
    o = ['# The story\'s lines, and what is still to write', '', HEAD,
         'Section by section through `STORY.md`: where it is, who is there, what happens, every line the story writes out word for word, and what nobody has written yet.',
         'The story gives the key lines only. Shop talk, passing remarks, hints, second visits and boss lines are ours to write in its voice (`STORY_GUIDE.md`, gap 13).', '',
         'Names follow the game: Ivalis is Inch. The man in the hood is listed as Vigil throughout, though nobody calls him that before C23.', '']
    stat = collections.Counter(); gaps = []
    for a in STORY:
        o += ['', '## Act %s' % a['act'], '']
        for c in a['chapters']:
            o += ['### %s  %s' % (c['id'], c['title']), '']
            for s in c['sections']:
                o += ['#### %s  %s' % (s['id'], s['title']), '', '*Where:* ' + md(s.get('place') or ''), '']
                sp = [q for q in s['cast'] if q.get('speaks')]; ns = [q for q in s['cast'] if not q.get('speaks')]
                o += ['**Who speaks:** ' + ('; '.join('%s (%s)' % (q['name'], q['role']) for q in sp) or 'nobody'), '']
                if ns: o += ['**Also there:** ' + '; '.join('%s (%s)' % (q['name'], q['role']) for q in ns), '']
                if s.get('beats'): o += ['**What happens:**', ''] + ['%d. %s' % (i + 1, md(b)) for i, b in enumerate(s['beats'])] + ['']
                if s['lines']:
                    o += ['**Lines the story gives (%d):**' % len(s['lines']), '']
                    for l in s['lines']:
                        st = ''
                        if a['act'] in (1, '1', 'I'):
                            r, g = in_game(l['text']); k = 'same' if r == 1 else 'near' if r > .72 else 'missing'; stat[k] += 1
                            st = {'same': ' ✓', 'near': ' ≈ in the game as: "%s"' % (g['text'] if g else ''), 'missing': ' ✗ **not in the game**'}[k]
                            if k != 'same': gaps.append((s['id'], l, k, g))
                        o.append('- **%s**%s%s: “%s” `%d`%s' % (l['speaker'], ' → ' + l['to'] if l.get('to') else '', '' if l['kind'] == 'spoken' else ' *(%s)*' % l['kind'], md(l['text']), l['n'], st))
                    o.append('')
                else: o += ['**Lines the story gives:** none.', '']
                if s.get('needs'): o += ['**Still to write:**', ''] + ['- ' + md(n) for n in s['needs']] + ['']
    return write('STORY_LINES.md', o), stat, gaps

# ---------------------------------------------------------------- 5. the gaps
def gaps(tot, stat, sg):
    o = ['# Gaps', '', HEAD, 'What the two readings turn up when they are laid side by side. Counted, not judged: `SCRIPT.md` says what to do about each.', '']
    o += ['## 1. Act I: the story\'s lines against the game', '',
          'Of the %d lines `STORY.md` writes out for Act I: %d are in the game word for word, %d nearly, %d not at all.' % (sum(stat.values()), stat['same'], stat['near'], stat['missing']), '']
    for sid, l, k, g in sg:
        o.append('- %s `%d` **%s**: “%s” — %s' % (sid, l['n'], l['speaker'], md(l['text']), 'not found' if k == 'missing' else 'the game says "%s" (`%s:%d`)' % (md(g['text']), g['file'], g['line'])))
    old = re.compile(r'\b(Cindermaw|Nettle|Wickfuse|Knuckles?|Ivalis|Windings?)\b')
    hits = [l for l in LINES if old.search(l['text']) and not dead(l)]
    o += ['', '## 2. Old names still on screen', '', '%d places. `STORY_GUIDE.md` section 3 has the names that changed.' % len(hits), '']
    o += ['- `%s:%d` (%s): %s' % (l['file'], l['line'], l['kind'], md(l['text'])) for l in hits]
    d = [l for l in LINES if dead(l)]
    o += ['', '## 3. Lines in the code that are never said', '',
          ('%d entries. They are listed at the end of `ACT1_SPOKEN.md`.' % len(d)) if d else 'None. The first keep fight and the first Lantern Night (31 entries in `src/72_quests.js`) were taken out on 25 Dec 2026.', '']
    # speakers nobody has classed, and voices that do not know all their ids
    un = sorted({w for l in LINES if l['kind'] in SPOKEN for w in l['who'].split('|') if not person(w)})
    o += ['## 4. Speakers', '', 'Speaker ids in the code with no entry in `script/people.json`: %s.' % (', '.join('`%s`' % u for u in un) or 'none'), '']
    miss = []
    for p in PEOPLE['people']:
        if p['voice'] and p['voice'] in CAST['voices'] and p['voiced'] in ('yes', 'as'):
            m = [i for i in p['ids'] if '*' not in i and WM.get(i) != p['voice']]
            if m: miss.append('%s: %s' % (p['name'], ', '.join('`%s`' % i for i in m)))
    o += ['Speaker ids the game would not find a voice for, though the roster gives them one: ' + ('; '.join(miss) or 'none') + '. (The game\'s list of who has which voice is made from the roster by `tools/voice.py build`.)', '']
    need = sorted([r for r in roster() if r[0]['voiced'] == 'yes' and not r[0]['voice']], key=lambda r: -r[2])
    o += ['## 5. Voiced by the rule, no voice yet', '', '| Who | Part | Lines | Characters |', '|---|---|---:|---:|']
    o += ['| %s | %s | %d | %d |' % (p['name'], ROLEN[p['role']], n, c) for p, n, c, _ in need]
    dec = [r for r in roster() if r[0]['voiced'] == 'decide']
    o += ['', '## 6. To decide: voiced or text', '', '| Who | Lines | Characters | Why it is a question |', '|---|---:|---:|---|']
    o += ['| %s | %d | %d | %s |' % (p['name'], n, c, md(p['note'])) for p, n, c, _ in dec] or ['| nobody | | | Settled 25 Dec 2026: see the notes in `CAST.md`. |']
    # vendors: what a shop has to say
    o += ['', '## 7. Vendors: what each one says around a sale', '', '| Vendor | Lines | Sells | Coming back | After a sale | Not enough gold | Called after him |', '|---|---:|---|---|---|---|---|']
    for p, n, c, _ in roster():
        if p['role'] != 'vendor': continue
        ls = [l for l in LINES if l['kind'] in ('line', 'pass') and p in people_of(l)]
        vk = {l['key']: l['text'] for l in ls if l['file'] == '65_dialog.js' and l.get('key') in VENDK}
        shop = bool(vk.get('ok'))
        cell = lambda *ks: md('; '.join(vk[k] for k in ks if k in vk)) or '—'
        o.append('| %s | %d | %s | %s | %s | %s | %s |' % (p['name'], n, 'yes' if shop else 'no', cell('back'), cell('ok', 'morn', 'eve'), cell('no'), cell('bye')))
    o += ['', 'Marigold\'s beds are free, so in place of a sale she has what she says when he wakes. Sorrel lends her bowl and sells nothing. The salve woman and the wick man sell nothing yet and stay text.', '']
    # later acts
    o += ['## 8. Chapter by chapter: lines given, and kinds of line to write', '', 'C01 to C05 are built, so their last column is mostly written already; it is there to check the script against. From C06 on it is the work ahead.', '', '| Chapter | Sections | People who speak | Lines given | Kinds of line still to write |', '|---|---:|---:|---:|---:|']
    T = collections.Counter()
    for a in STORY:
        for c in a['chapters']:
            sp = {q['name'] for s in c['sections'] for q in s['cast'] if q.get('speaks')}
            g = sum(len(s['lines']) for s in c['sections']); n = sum(len(s.get('needs') or []) for s in c['sections'])
            o.append('| %s %s | %d | %d | %d | %d |' % (c['id'], md(c['title']), len(c['sections']), len(sp), g, n))
            T['g'] += g; T['n'] += n
    o += ['', 'All four acts: %d lines given word for word, %d kinds of line still to write (each is a person and a purpose, usually several lines).' % (T['g'], T['n']), '']
    return write('GAPS.md', o)

# ---------------------------------------------------------------- drafts: a chapter's lines before it is built
DTAG = r'\s+`(story \d+|prose|new)`(?:\s+\*\(.*?\)\*)?\s*$'
DKIND = [('narr', 'Narration'), ('line', 'Spoken lines'), ('pass', 'Passing remarks'), ('tip', "Inch's notes")]
def draft_rows(f):
    """One draft, read: (kind, who, text, where it came from) for every line, and who is voiced in which voice."""
    s = open(f, encoding='utf-8').read(); name = os.path.basename(f)
    voiced, voice = {}, {}
    for m in re.finditer(r'^\| ([^|\n]+?) \| [^|\n]* \| (yes|text) \| ([^|\n]*)\|', s, re.M):
        voiced[m.group(1).strip()] = m.group(2) == 'yes'
        v = re.search(r'`(\w+)`', m.group(3)); voice[m.group(1).strip()] = v.group(1) if v else None
    rows, read = [], False
    for l in s.split('<!-- /counts -->', 1)[-1].split('\n'):          # the lines start after the count
        if l.startswith('#') or l.startswith('---'): read = False
        if l.strip() == '**Read**': read = True; continue
        if not l.startswith('- '): continue
        t = re.search(DTAG, l)
        if not t: raise SystemExit('%s: a line with no tag: %s' % (name, l[:90]))
        src, body = t.group(1).split()[0], l[2:t.start()]
        if read: rows.append(('read', None, body.split(': ', 1)[-1], src)); continue
        m = re.match(r'▸ \*He (says|can):\* (.+)', body)
        if m: rows.append(('say' if m.group(1) == 'says' else 'can', None, m.group(2), src)); continue
        m = re.match(r'\*\*(.+?)\*\*(?: \*\((in passing|a note on screen)\)\*)?: (.+)', body)
        if m:
            if m.group(1) not in voiced: raise SystemExit('%s: %s is not in the "Who speaks" table' % (name, m.group(1)))
            rows.append(({'in passing': 'pass', 'a note on screen': 'tip', None: 'line'}[m.group(2)], m.group(1), m.group(3), src)); continue
        m = re.match(r'\*(.+)\*$', body)
        if m: rows.append(('narr', 'The narrator', m.group(1), src)); continue
        raise SystemExit('%s: cannot read: %s' % (name, l[:90]))
    return s, rows, voiced, voice

def drafts():
    """Counts each draft in script/drafts/ and writes the numbers into it, between the two count marks."""
    import glob
    res = []
    for f in sorted(glob.glob(J('script', 'drafts', '*.md'))):
        s, rows, voiced, voice = draft_rows(f)
        if '<!-- counts -->' not in s: continue
        n = lambda k: sum(1 for r in rows if r[0] == k)
        ch = lambda k: sum(len(plain(r[2])) for r in rows if r[0] == k)
        said = [r for r in rows if r[0] in ('narr', 'line', 'pass', 'tip')]
        o = ['| | Lines | Characters |', '|---|---:|---:|']
        o += ['| %s | %d | %d |' % (lab, n(k), ch(k)) for k, lab in DKIND]
        o += ['| **Said** | **%d** | **%d** |' % (len(said), sum(len(plain(r[2])) for r in said)),
              '| What the courier says | %d | %d |' % (n('say'), ch('say')), '| What he can do | %d | |' % n('can'), '| Read, never spoken | %d | %d |' % (n('read'), ch('read')), '']
        own = said + [r for r in rows if r[0] == 'say']; src = collections.Counter(r[3] for r in own)
        o += ['Of the %d lines that are said, his own included: %d are the story word for word, %d are cut from the story\'s telling, and %d are new.' % (len(own), src['story'], src['prose'], src['new']), '']
        tv = [r for r in said if voiced.get(r[1])]; by = collections.OrderedDict()
        for r in tv:
            k = voice.get(r[1]) or r[1]; e = by.setdefault(k, [set(), 0, 0]); e[0].add(r[1]); e[1] += 1; e[2] += len(plain(r[2]))
        o += ['**To voice: %d lines, %d characters.** The rest of what is said is background and stays text.' % (len(tv), sum(len(plain(r[2])) for r in tv)), '',
              '| Voice | Who | Lines | Characters |', '|---|---|---:|---:|']
        o += ['| %s | %s | %d | %d |' % ('`%s`' % k if voice.get(sorted(e[0])[0]) else 'none yet', ', '.join(sorted(e[0])), e[1], e[2]) for k, e in sorted(by.items(), key=lambda x: -x[1][2])]
        s = re.sub(r'<!-- counts -->.*?<!-- /counts -->', lambda _: '<!-- counts -->\n' + '\n'.join(o) + '\n<!-- /counts -->', s, flags=re.S)
        open(f, 'w', encoding='utf-8').write(s)
        res.append('%s: %d said (%d to voice, %d characters), %d read' % (os.path.basename(f), len(said), len(tv), sum(len(plain(r[2])) for r in tv), n('read')))
    return res

if __name__ == '__main__':
    a = spoken(); b = text(); (c, tot, C) = cast(); (d, stat, sg) = story(); e = gaps(tot, stat, sg)
    k = collections.Counter(l['kind'] for l in LINES)
    print('script/: ACT1_SPOKEN.md %d, ACT1_TEXT.md %d, CAST.md %d, STORY_LINES.md %d, GAPS.md %d bytes' % (a, b, c, d, e))
    print('in the game: %d entries; said %d (lines %d, narration %d, passing %d, tips %d), choices %d; read %d' % (
        len(LINES), k['line'] + k['narr'] + k['pass'] + k['tip'] + k['other'], k['line'] + k['other'], k['narr'], k['pass'], k['tip'], k['choice'], sum(k[x] for x in TEXT)))
    print('to voice in Act I: %d lines, %d characters (%d with a voice designed, %d without)' % (tot['lines'], tot['ch'], tot['have'], tot['need']))
    for d in drafts(): print('draft ' + d)
    print('story: %d lines given; Act I against the game: %s' % (sum(len(s['lines']) for a in STORY for c in a['chapters'] for s in c['sections']), dict(stat)))
