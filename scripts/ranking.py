#!/usr/bin/env python3
"""Sum yesterday's and last week's kill statistics over every Tibia world
(TibiaData API) for the Bounty Task creatures listed in index.html, and write
data/ranking.json. Run daily by .github/workflows/ranking.yml after server save."""
import json, re, sys, time, urllib.request, urllib.parse
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
API = 'https://api.tibiadata.com/v4/'

def get(path, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(API + path, headers={'User-Agent': 'tibia-bounty-tracker-ranking'})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except Exception as e:
            if i == tries - 1:
                print('failed', path, e, file=sys.stderr)
                return None
            time.sleep(2 * (i + 1))

def key(s):
    return re.sub(r'[^a-z0-9]', '', s.lower())

def main():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    crea = json.loads(re.search(r'const CREA=(\{.*?\});', html).group(1))

    # singular race name -> plural name used by the kill statistics
    plural = {}
    cj = get('creatures')
    for c in (cj or {}).get('creatures', {}).get('creature_list', []):
        plural[key(c['race'])] = c['name'].lower()

    worlds = [w['name'] for w in (get('worlds') or {}).get('worlds', {}).get('regular_worlds', [])]
    if not worlds:
        sys.exit('no worlds')

    totals, ok = {}, 0
    for w in worlds:
        j = get('killstatistics/' + urllib.parse.quote(w))
        entries = (j or {}).get('killstatistics', {}).get('entries')
        if not entries:
            continue
        ok += 1
        for e in entries:
            t = totals.setdefault(e['race'].lower(), [0, 0])
            t[0] += e.get('last_day_killed') or 0
            t[1] += e.get('last_week_killed') or 0
        time.sleep(0.3)
    if ok < len(worlds) * 0.8:
        sys.exit(f'only {ok}/{len(worlds)} worlds answered, keeping the old file')

    def kills(name):
        name = re.sub(r'\s*\(.*\)$', '', name)
        l = name.lower()
        for k in (plural.get(key(name)), l + 's', re.sub(r'y$', 'ies', l), l + 'es', re.sub(r'f$', 'ves', l), re.sub(r'man$', 'men', l), re.sub(r'^(\w+)( of .*)$', r'\1s\2', l), l):
            if k and k in totals:
                return totals[k]
        return None

    tiers, missing = {}, []
    for tier, names in crea.items():
        rows = []
        for n in names:
            v = kills(n)
            if v is None:
                missing.append(n)
                continue
            rows.append([n, v[0], v[1]])
        rows.sort(key=lambda r: (-r[2], -r[1], r[0]))
        tiers[tier] = rows

    out = {
        'updated': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
        'worlds': ok,
        'tiers': tiers,
    }
    (ROOT / 'data' / 'ranking.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(f'{ok} worlds, {sum(len(r) for r in tiers.values())} creatures, missing: {missing}')

if __name__ == '__main__':
    main()
