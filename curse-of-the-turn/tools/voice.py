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
"""
import json, os, re, sys, subprocess, datetime, glob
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
        d, g = level(src, os.path.join(V, l['voice'], k + '.mp3'))
        vv = c['voices'][l['voice']]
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
            kind = os.path.basename(f).rsplit('_', 1)[0]
            fx[kind] = fx.get(kind, 0) + 1
        out = {'w': wm, 'v': voices, 'p': places, 'k': K, 'fx': fx}
        open(os.path.join(ROOT, 'src', '03v_vcdata.js'), 'w').write('// written by tools/voice.py build: do not edit\nconst VCD=' + json.dumps(out, separators=(',', ':'), ensure_ascii=False) + ';\n')
        size = sum(os.path.getsize(f) for v in voices + ['hero'] for f in glob.glob(os.path.join(V, v, '*.mp3')))
        print('voices %d, lines %d, with a clip %d, hero sounds %s, %.1f MB' % (len(voices), len(s['lines']), len(K), sum(fx.values()), size / 1e6))
        for v in voices:
            m = miss.get(v, [])
            print('  %-10s %3d lines, %3d to record%s' % (v, tot.get(v, 0), len(m), '' if c['voices'][v].get('voice_id') else '   (no voice chosen yet)'))
        for f in orphan:
            print('  no line for', os.path.relpath(f, ROOT), '(the words were changed, or the line was cut)')
    else:
        print(__doc__)


if __name__ == '__main__':
    main()
