"""Baut geminfo.en.json und geminfo.de.json: was jedes Gem macht und aus welchem Uncut Gem es kommt.
Aufruf: build_gems.py <Ordner mit skill_gems.json, skills.json, base_items.json, de_gems.json, de_skills.json> (Daten: repoe-fork/poe2)"""
import json, re, sys
D = sys.argv[1]; L = lambda f: json.load(open(f'{D}/{f}'))
want = {g[0] for g in json.load(open('gems.json'))}; base = L('base_items.json')
plain = lambda t: re.sub(r'\[([^\]|]*\|)?([^\]]*)\]', r'\2', t or '').strip()
for lang, gf, sf in (('en', 'skill_gems.json', 'skills.json'), ('de', 'de_gems.json', 'de_skills.json')):
    G, S, out = L(gf), L(sf), {}
    for k, g in G.items():
        i = k.split('/')[-1]
        if i not in want: continue
        sk = [S[x] for x in g.get('grants_skills') or [] if x in S]
        sup = g['gem_type'] == 'support'; lin = bool(g.get('is_lineage'))
        desc = plain(g.get('support_text')) or next((plain((s.get('active_skill') or {}).get('description')) for s in sk if s.get('active_skill')), '')
        st, cost = [], 100
        if sup and sk:
            s = sk[0]; cost = (s.get('static') or {}).get('cost_multiplier') or 100
            for x in s.get('stat_sets') or []:
                one = dict((x.get('static') or {}).get('stat_text') or {}); one.update(((x.get('per_level') or {}).get('1') or {}).get('stat_text') or {})
                st += [p for t in one.values() for p in re.split(r'\n(?![a-zäöü(])', plain(t)) if p and p not in st]
            st = [re.sub(r'\s*\n\s*', ' ', p) for p in st]
        # Art: l Lineage, s Support, p Spirit, a aktiver Skill
        kind = 'l' if lin else 's' if sup else 'p' if 'persistent' in (g.get('tags') or []) or g['gem_type'] == 'spirit' else 'a'
        out[i] = [kind, g.get('crafting_level') or 0, (g['base_item'] or {}).get('display_name', ''), desc, st, cost, (base.get(k) or {}).get('drop_level') or 0]
    json.dump(out, open(f'geminfo.{lang}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print(lang, len(out), 'ohne Text', sum(not v[3] for v in out.values()))
