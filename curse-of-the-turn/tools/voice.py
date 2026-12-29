#!/usr/bin/env python3
"""The voice records. See VOICES.md.

  voice/cast.json    who has a voice, how the voice was designed, its id and settings
  script/people.json which speaker ids are whose (the roster): a voice gets its ids from there
  voice/script.json  every line to be spoken: who, the words as shown, the words as sent (with direction), where, and the take kept
  voice/<voice>/<key>.mp3   one clip per line.  key = fnv1a32(voice + '|' + words)   (the game finds a clip the same way)
  voice/hero/<kind>_<n>.mp3 the hero's breath in a fight

  python3 tools/voice.py who  <capture.json>            who speaks in a captured play-through, and how much
  python3 tools/voice.py add  <capture.json> --ch C01   put the captured lines of voiced speakers into the script
  python3 tools/voice.py todo [voice]                   lines with no clip yet, with the words to send
  python3 tools/voice.py take <key> <file.mp3> [--gen ID --flow ID --take N]   trim, level and file a downloaded take
  python3 tools/voice.py fx   <kind> <n> <file.mp3> [--gen ID] [--cut a:b]     the same for one of the hero's sounds
  python3 tools/voice.py build                          write src/03v_vcdata.js and say what is missing or orphaned
  python3 tools/voice.py page                           write voice/index.html, the page where every voice can be heard
"""
import array, json, math, os, re, sys, subprocess, datetime, glob, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, 'voice')
CAST, SCRIPT = os.path.join(V, 'cast.json'), os.path.join(V, 'script.json')


def norm(t): return re.sub(r'\s+', ' ', str(t).replace('*', '')).strip()


def key(voice, text):
    h = 0x811c9dc5
    for b in (voice + '|' + norm(text)).encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xffffffff
    return '%08x' % h


def load(p, d):
    return json.load(open(p)) if os.path.exists(p) else d


def save(p, o):
    json.dump(o, open(p, 'w'), indent=1, ensure_ascii=False)
    open(p, 'a').write('\n')


def cast(): return load(CAST, {'voices': {}})
def script(): return load(SCRIPT, {'lines': []})


def who_map(c, warn=None):
    """speaker id -> voice. The roster (script/people.json) says whose voice each speaker id uses, so there is one list of people.
    A line said in passing arrives as a note with the speaker's name on it; the game looks it up as toast:NAME, so each name
    the code gives an id is added too. cast.json may still list ids of its own; the roster wins where they disagree."""
    m = {}
    P = load(os.path.join(ROOT, 'script', 'people.json'), {'people': []})
    N = load(os.path.join(ROOT, 'script', 'lines.json'), {}).get('npcs', {})
    for p in P['people']:
        v = p.get('voice')
        if not v or v not in c['voices'] or p.get('voiced') not in ('yes', 'as'):
            continue
        ids = []
        for i in p['ids']:
            ids += [k for k in N if re.match('^' + re.escape(i).replace(r'\*', '.*') + '$', k)] if '*' in i else [i]
        for i in ids:
            m[i] = v
            for e in N.get(i, []):
                for nm in e.get('names', []):
                    if nm.strip():
                        m.setdefault('toast:' + nm.upper(), v)
        if p['voiced'] == 'yes' and p.get('role') != 'narration':
            m.setdefault('toast:' + p['name'].upper(), v)
    for k, v in c['voices'].items():
        for i in v.get('ids', []):
            if i in m and m[i] != k and warn is not None:
                warn.append('%s: cast.json says %s, the roster says %s' % (i, k, m[i]))
            m.setdefault(i, k)
    return m


def dur(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True)
    return round(float(r.stdout.strip() or 0), 2)


def level(src, dst, cut=None, tail=.06, target=None):
    """Trim the silence off both ends, bring the clip to the cast's level, short fades, mono mp3."""
    post = cast().get('post', {})
    target = target if target is not None else post.get('mean_db', -21.0)
    peak_max = post.get('peak_db', -1.5)
    pre = []
    if cut:
        a, b = cut.split(':')
        pre = ['atrim=%s:%s' % (a, b), 'asetpts=PTS-STARTPTS']
    trim = pre + ['silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.015', 'areverse',
                  'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=%s' % tail, 'areverse']
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', src, '-af', ','.join(trim + ['volumedetect']), '-f', 'null', '-'], capture_output=True, text=True)
    mean = float(re.search(r'mean_volume: (-?[\d.]+)', r.stderr).group(1))
    peak = float(re.search(r'max_volume: (-?[\d.]+)', r.stderr).group(1))
    gain = min(target - mean, peak_max - peak)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    tmp = dst + '.tmp.wav'
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-af', ','.join(trim + ['volume=%.2fdB' % gain]), '-ac', '1', '-ar', '44100', tmp], check=True)
    d = dur(tmp)
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-af', 'afade=t=in:d=0.006,afade=t=out:st=%.3f:d=0.04' % max(0, d - .04),
                    '-ac', '1', '-ar', '44100', '-b:a', post.get('bitrate', '80k'), dst], check=True)
    os.remove(tmp)
    return dur(dst), round(gain, 1)


def treated(src, tr):
    """A voice made smaller and given a buzz: pitched up whole, with itself driven hard, thinned to a reed and fluttered like wings underneath."""
    out = os.path.join(tempfile.mkdtemp(), 'treated.wav')
    g = ('rubberband=pitch=%.3f:formant=shifted:pitchq=quality,asplit[a][b];'
         '[b]highpass=f=250,volume=24dB,asoftclip=type=tanh,highpass=f=1100,lowpass=f=5200,tremolo=f=%g:d=0.85,volume=%.1fdB[z];'
         '[a][z]amix=inputs=2:normalize=0,alimiter=limit=0.9') % (tr['pitch'], tr['flutter_hz'], tr['buzz_db'])
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-filter_complex', g, '-ac', '1', '-ar', '44100', out], check=True)
    return out


def peaks(f, per=5):
    """The loudness of a clip, `per` bars to the second, each 0 to 100: the picture of it on the voices page."""
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    a = array.array('h')
    a.frombytes(raw[:len(raw) // 2 * 2])
    n, db = 8000 // per, []
    for i in range(0, len(a), n):
        seg = a[i:i + n]
        rms = math.sqrt(sum(x * x for x in seg) / len(seg))
        db.append(20 * math.log10(rms / 32768) if rms > 1 else -99)
    top = max(db) if db else 0
    return [max(0, min(100, round((d - top + 36) / 36 * 100))) for d in db]   # 36 dB under the loudest bar is the floor


def page_data(c, s):
    """What the voices page shows: the takes still to choose between, then everything already recorded."""
    cap = lambda t: t[:1].upper() + t[1:]
    clip = lambda i, rel, **more: dict({'id': i, 'src': rel, 'secs': dur(os.path.join(V, rel)), 'w': peaks(os.path.join(V, rel))}, **more)
    brief = lambda d: re.sub(r'\s*Clean studio recording[^.]*\.', '', d).strip()
    role = lambda r: cap(r.replace(': ', ' \u00b7 '))
    V_ = c['voices']
    slot_of = lambda k: V_[k].get('slot', k)
    settled = {slot_of(k) for k, v in V_.items() if v.get('voice_id')}
    pick, at = [], {}
    # a voice with previews and nobody chosen is still to choose. Two candidates for one part share a slot.
    for k in sorted(V_, key=lambda k: (slot_of(k) != k, list(V_).index(k))):
        v, d = V_[k], V_[k].get('design') or {}
        pv = [x for x in d.get('previews') or [] if os.path.exists(os.path.join(ROOT, x['file'])) and x['n'] in d.get('show', [x['n']])]
        if not pv or slot_of(k) in settled:
            continue
        g = {'label': cap(v.get('candidate', '')), 'brief': brief(d['description']),
             'takes': [clip('%s_%d' % (k, x['n']), os.path.relpath(os.path.join(ROOT, x['file']), V), n=x['n'], hz=x['f0_hz'], label=x.get('label', '')) for x in pv]}
        if slot_of(k) not in at:
            at[slot_of(k)] = {'slot': slot_of(k), 'name': v['name'], 'role': role(v['role']), 'line': d['text'], 'round': V_[slot_of(k)].get('round', ''), 'groups': []}
            pick.append(at[slot_of(k)])
        at[slot_of(k)]['groups'].append(g)
    for p in pick:   # a label is only needed where there are two candidates
        if len(p['groups']) == 1:
            p['groups'][0]['label'] = ''
    # ???: the lines are matched by their words in src/97b_lastturn.js
    js = open(os.path.join(ROOT, 'src', '97b_lastturn.js')).read()
    vox = re.search(r'const VOX=\{(.*?)\};', js, re.S).group(1)
    said = [{'name': '???', 'id': 'vox', 'role': 'The prologue', 'note': 'Recorded, and in the game.', 'lines': [
        clip('q%02d' % int(n), 'q%02d.mp3' % int(n), text=t.replace('\\n', ' ').replace("\\'", "'"))
        for t, n in re.findall(r"'((?:[^'\\]|\\.)*)':\[(\d+),[\d.]+\]", vox)]}]
    # a voice that has been chosen: the take that won, then every line recorded in it
    for k, v in V_.items():
        if not v.get('voice_id'):
            continue
        d, lines = v.get('design') or {}, []
        won = [x for x in d.get('previews') or [] if x['n'] == d.get('picked') and os.path.exists(os.path.join(ROOT, x['file']))]
        for x in won:
            lines.append(clip('%s_%d' % (k, x['n']), os.path.relpath(os.path.join(ROOT, x['file']), V), text=d['text']))
        for l in s['lines']:
            if l['voice'] == k and os.path.exists(os.path.join(V, k, l['key'] + '.mp3')):
                lines.append(clip('%s_%s' % (k, l['key']), '%s/%s.mp3' % (k, l['key']), text=l['text']))
        if lines:
            said.append({'name': v['name'], 'id': k, 'role': role(v['role']), 'lines': lines,
                         'note': 'The take that was chosen, then %d recorded line%s.' % (len(lines) - len(won), '' if len(lines) - len(won) == 1 else 's') if won else ''})
    h = c.get('hero') or {}
    kinds = []
    for kind, x in (h.get('kinds') or {}).items():
        fs = sorted(glob.glob(os.path.join(V, 'hero', kind + '_*.mp3')), key=lambda f: int(re.search(r'_(\d+)\.mp3$', f).group(1)))
        if fs:
            tk = {int(re.search(r'_(\d+)\.mp3$', f).group(1)): f for f in fs}
            sets = [(s['label'], s['takes']) for s in x.get('sets', [])]
            new = {n for _, ns in sets for n in ns}
            sets = [('', [n for n in tk if n not in new])] + sets
            kinds.append({'kind': kind, 'label': x.get('name', cap(kind)), 'when': cap(x.get('when', '')), 'sets': [
                {'label': lb, 'takes': [{'id': 'hero_%s_%d' % (kind, n), 'src': os.path.relpath(tk[n], V), 'secs': dur(tk[n]), 'n': n} for n in ns if n in tk]} for lb, ns in sets]})
    return {'pick': pick, 'said': said, 'hero': {'note': 'He never speaks a line. In a fight he makes these. Tap a number to hear it. Anything you do not like can be left out.', 'kinds': kinds}}


def page_files(d):
    """Every file the page plays, as it is named from voice/."""
    out = [t['src'] for p in d['pick'] for g in p['groups'] for t in g['takes']]
    out += [l['src'] for v in d['said'] for l in v['lines']]
    out += [t['src'] for k in d['hero']['kinds'] for g in k['sets'] for t in g['takes']]
    return sorted(set(out))


def opt(args, name, d=None):
    if name in args:
        i = args.index(name)
        v = args[i + 1]
        del args[i:i + 2]
        return v
    return d


def main():
    a = sys.argv[1:]
    cmd = a.pop(0) if a else 'build'
    c, s = cast(), script()
    clash = []
    wm = who_map(c, clash)
    for x in clash:
        print('  check:', x)
    if cmd == 'who':
        rec = json.load(open(a[0]))
        n = {}
        for r in rec:
            e = n.setdefault(r['who'], [0, 0, set(), ''])
            e[0] += 1
            e[1] += len(r['text'])
            e[2].add(r['map'])
            e[3] = e[3] or r['text'][:50]
        for w, e in sorted(n.items(), key=lambda x: -x[1][0]):
            print('%-14s %-9s %3d lines %5d ch  %-22s %s' % (w, wm.get(w, '-'), e[0], e[1], ','.join(sorted(e[2]))[:22], e[3]))
    elif cmd == 'add':
        ch = opt(a, '--ch', '')
        hero = opt(a, '--hero', 'Wren')
        rec = json.load(open(a[0]))
        have = {l['key'] for l in s['lines']}
        new = skip = 0
        for r in rec:
            v = wm.get(r['who'])
            if not v or not r['text'] or r['text'].strip('. ') == '':
                continue
            if hero and hero in r['text']:
                skip += 1
                print('  has the hero\'s name, left silent:', r['text'][:70])
                continue
            k = key(v, r['text'])
            if k in have:
                continue
            have.add(k)
            new += 1
            s['lines'].append({'key': k, 'voice': v, 'who': r['who'], 'text': r['text'], 'say': r['text'], 'ch': ch, 'place': r['map'], 'kind': r['kind']})
        save(SCRIPT, s)
        print('added', new, 'lines; skipped', skip)
    elif cmd == 'todo':
        for l in s['lines']:
            if (not a or l['voice'] == a[0]) and not os.path.exists(os.path.join(V, l['voice'], l['key'] + '.mp3')):
                print(l['key'], l['voice'], '|', l['say'])
    elif cmd == 'take':
        gen, flow, take = opt(a, '--gen'), opt(a, '--flow'), opt(a, '--take')
        k, src = a[0], a[1]
        l = next(x for x in s['lines'] if x['key'] == k)
        vv = c['voices'][l['voice']]
        d, g = level(treated(src, vv['treat']) if vv.get('treat') else src, os.path.join(V, l['voice'], k + '.mp3'))
        l.update({'dur': d, 'gen': {'generation': gen, 'flow': flow, 'take': take, 'voice_id': vv.get('voice_id'), 'model': c.get('model'), 'settings': vv.get('settings', c.get('settings')), 'gain_db': g, 'date': str(datetime.date.today())}})
        save(SCRIPT, s)
        print(k, l['voice'], d, 's', g, 'dB')
    elif cmd == 'fx':
        gen, cut, db, frm = opt(a, '--gen'), opt(a, '--cut'), opt(a, '--db'), opt(a, '--from')
        kind, n, src = a[0], a[1], a[2]
        d, g = level(src, os.path.join(V, 'hero', '%s_%s.mp3' % (kind, n)), cut=cut, tail=.03, target=float(db) if db else cast().get('post', {}).get('fx_mean_db', -22.0))
        fx = s.setdefault('fx', {})
        fx['%s_%s' % (kind, n)] = {'dur': d, 'gen': gen, 'take': frm, 'cut': cut, 'gain_db': g, 'date': str(datetime.date.today())}
        save(SCRIPT, s)
        print(kind, n, d, 's', g, 'dB')
    elif cmd == 'build':
        voices = sorted(c['voices'])
        places, K, miss, tot = [], {}, {}, {}
        for l in s['lines']:
            tot[l['voice']] = tot.get(l['voice'], 0) + 1
            f = os.path.join(V, l['voice'], l['key'] + '.mp3')
            if not os.path.exists(f):
                miss.setdefault(l['voice'], []).append(l)
                continue
            if l['place'] not in places:
                places.append(l['place'])
            K[l['key']] = [voices.index(l['voice']), l.get('dur') or dur(f), places.index(l['place'])]
        keys = {l['key'] for l in s['lines']}
        orphan = [f for v in voices for f in glob.glob(os.path.join(V, v, '*.mp3')) if os.path.basename(f)[:-4] not in keys]
        fx = {}
        for f in glob.glob(os.path.join(V, 'hero', '*_*.mp3')):
            kind, n = os.path.basename(f)[:-4].rsplit('_', 1)
            if int(n) not in c.get('hero', {}).get('kinds', {}).get(kind, {}).get('out', []):   # the ones the user asked to leave out
                fx.setdefault(kind, []).append(int(n))
        fx = {k: sorted(v) for k, v in sorted(fx.items())}
        out = {'w': wm, 'v': voices, 'p': places, 'k': K, 'fx': fx}
        open(os.path.join(ROOT, 'src', '03v_vcdata.js'), 'w').write('// written by tools/voice.py build: do not edit\nconst VCD=' + json.dumps(out, separators=(',', ':'), ensure_ascii=False) + ';\n')
        size = sum(os.path.getsize(f) for v in voices + ['hero'] for f in glob.glob(os.path.join(V, v, '*.mp3')))
        print('voices %d, lines %d, with a clip %d, hero sounds %s, %.1f MB' % (len(voices), len(s['lines']), len(K), sum(map(len, fx.values())), size / 1e6))
        for v in voices:
            m = miss.get(v, [])
            print('  %-10s %3d lines, %3d to record%s' % (v, tot.get(v, 0), len(m), '' if c['voices'][v].get('voice_id') else '   (no voice chosen yet)'))
        for f in orphan:
            print('  no line for', os.path.relpath(f, ROOT), '(the words were changed, or the line was cut)')
    elif cmd == 'page':
        d = page_data(c, s)
        t = open(os.path.join(ROOT, 'tools', 'voice_page.html')).read()
        assert t.count('/*DATA*/null') == 1, 'the page template has lost its /*DATA*/null mark'
        open(os.path.join(V, 'index.html'), 'w').write(t.replace('/*DATA*/null', json.dumps(d, ensure_ascii=False).replace('<', '\\u003c')))
        fs = page_files(d)
        os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)   # the list of what to send with the page, for whoever publishes it
        json.dump([{'as': f, 'path': os.path.join(V, f)} for f in ['index.html'] + fs], open(os.path.join(ROOT, 'dist', 'voices_page_files.json'), 'w'), indent=1)
        print('voice/index.html: %d voices to choose, %d already recorded, %d fight sounds, %d clips, %.1f MB' % (
            len(d['pick']), len(d['said']), sum(len(g['takes']) for k in d['hero']['kinds'] for g in k['sets']), len(fs), sum(os.path.getsize(os.path.join(V, f)) for f in fs) / 1e6))
    else:
        print(__doc__)


if __name__ == '__main__':
    main()
