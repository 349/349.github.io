#!/usr/bin/env python3
"""Validate bvm_office.json: filter every Hour for season x weekday x role (with
the te_deum/alleluia/marian flags each season implies) and check the outline."""
import json
import re
import sys

path = sys.argv[1] if len(sys.argv) > 1 else '/tmp/bvmwork/out/bvm_office.json'
verbose = '-v' in sys.argv
D = json.load(open(path, encoding='utf-8'))

COMBOS = [  # season, te_deum, alleluia, marian
    ('per_annum', True, True, 'salve'),
    ('per_annum', True, True, 'ave_regina'),
    ('adventus', False, True, 'alma'),
    ('nativitas', True, True, 'alma'),
    ('nativitas', False, False, 'alma'),      # Septuagesima before 3 Feb
    ('nativitas', True, True, 'ave_regina'),  # Compline of 2 Feb
    ('septuagesima', False, False, 'ave_regina'),
    ('paschale', True, True, 'regina_caeli'),
]

BAD = re.compile(r'[@$&#_~{}]|(?<![A-Za-z])!|\(sed\b|/:|:/|\bv\. |\br\. |missing|\[e\]|;;|\(Allel')


def match(w, env):
    for k, v in (w or {}).items():
        if k == 'seasons':
            if env['season'] not in v:
                return False
        elif k == 'weekdays':
            if env['weekday'] not in v:
                return False
        elif k in ('role', 'te_deum', 'alleluia', 'marian'):
            if env[k] != v:
                return False
        else:
            raise ValueError('unknown condition ' + k)
    return True


def strings(it):
    for k, v in it.items():
        if k in ('type', 'when', 'pattern', 'key'):
            continue
        if isinstance(v, str):
            yield v
        elif isinstance(v, list):
            for x in v:
                if isinstance(x, str):
                    yield x
                elif isinstance(x, list):
                    yield from (y for y in x if isinstance(y, str))


errors = []
for hour, H in D['hours'].items():
    for it in H['items']:
        for s in strings(it):
            if BAD.search(s):
                errors.append(f'{hour}: markup leak in {it["type"]}: {s[:90]}')
    for season, td, al, mar in COMBOS:
        for wd in range(7):
            for role in ('priest', 'lay'):
                env = dict(season=season, weekday=wd, role=role, te_deum=td, alleluia=al, marian=mar)
                items = [i for i in H['items'] if match(i.get('when'), env)]
                cnt = {}
                for i in items:
                    cnt[i['type']] = cnt.get(i['type'], 0) + 1
                tag = f'{hour}/{season}/td={td}/al={al}/{mar}/wd{wd}/{role}'
                if cnt.get('hymn', 0) != 1:
                    errors.append(f'{tag}: {cnt.get("hymn", 0)} hymns')
                if cnt.get('oratio', 0) != (1 if hour != 'matutinum' else 1):
                    errors.append(f'{tag}: {cnt.get("oratio", 0)} orations')
                if hour != 'matutinum' and cnt.get('chapter', 0) != 1:
                    errors.append(f'{tag}: {cnt.get("chapter", 0)} chapters')
                ps = [i for i in items if i['type'] in ('psalm', 'canticle') and i.get('name') not in ('Te Deum',)]
                exp = {'matutinum': 3, 'laudes': 6, 'vesperae': 6, 'completorium': 4}.get(hour, 3)
                if len(ps) != exp:
                    errors.append(f'{tag}: {len(ps)} psalms/canticles, expected {exp}')
                # antiphons: every psalm group opens and closes with an antiphon (Compline psalms excepted)
                grp = [i for i in ps if not (hour == 'completorium' and i['type'] == 'psalm')]
                if grp and not grp[0].get('ant_before'):
                    errors.append(f'{tag}: first psalm without antiphon')
                if grp and not grp[-1].get('ant_after'):
                    errors.append(f'{tag}: last psalm without closing antiphon')
                inc = [i for i in items if i['type'] == 'versicle' and any('adjutórium' in l for l in i['lines'])]
                if len(inc) != 1:
                    errors.append(f'{tag}: {len(inc)} Deus in adjutorium')
                if hour == 'matutinum':
                    les = [i for i in items if i['type'] == 'lesson']
                    rs = [i for i in items if i['type'] == 'responsory']
                    td_ = [i for i in items if i.get('name') == 'Te Deum']
                    if len(les) != 3:
                        errors.append(f'{tag}: {len(les)} lessons')
                    if len(rs) + len(td_) != 3 or len(td_) > 1:
                        errors.append(f'{tag}: {len(rs)} responsories + {len(td_)} Te Deum')
                    if cnt.get('invitatory') != 1:
                        errors.append(f'{tag}: invitatory count {cnt.get("invitatory")}')
                if hour == 'completorium' and cnt.get('marian_antiphon') != 1:
                    errors.append(f'{tag}: {cnt.get("marian_antiphon")} marian antiphons')
                vr = [i for i in items if i['type'] in ('oratio', 'versicle') and
                      any(('vobíscum' in l) for l in i.get('lines', []))]
                if role == 'lay' and vr:
                    errors.append(f'{tag}: Dominus vobiscum in lay form')

        if verbose:
            pass


def outline(hour, env):
    H = D['hours'][hour]
    out = []
    for i in H['items']:
        if not match(i.get('when'), env):
            continue
        t = i['type']
        if t == 'heading':
            out.append(f'== {i["text"]}')
        elif t == 'rubric':
            out.append(f'   [{i["text"]}]')
        elif t == 'psalm':
            out.append(f'   Ps {i["num"]}' + (f'  ant< {i["ant_before"][:40]}' if i.get('ant_before') else '') +
                       (f'  ant> {i["ant_after"][:30]}' if i.get('ant_after') else ''))
        elif t == 'canticle':
            out.append(f'   Cant. {i["name"]}' + (f'  ant< {i["ant_before"][:40]}' if i.get('ant_before') else ''))
        elif t == 'hymn':
            out.append(f'   Hymn {i["title"]} ({len(i["stanzas"])} st.)')
        elif t in ('versicle',):
            out.append('   ' + ' | '.join(l[:38] for l in i['lines']))
        elif t == 'oratio':
            out.append(f'   Oratio [{i["lines"][0][:22]}] {i["text"][:50]}')
        elif t == 'chapter':
            out.append(f'   Cap. {i["ref"]}: {i["text"][:50]}')
        elif t == 'lesson':
            out.append(f'   Lectio {i["n"]} ({i["ref"]}) ben: {i["benedictio"][:30]}')
        elif t == 'responsory':
            out.append(f'   R{i["n"]}: {i["lines"][0][:50]} ({len(i["lines"])} lines)')
        elif t == 'invitatory':
            out.append(f'   Invit. {i["ant"]} Ps {i["psalm"]}')
        elif t == 'marian_antiphon':
            out.append(f'   Marian: {i["title"]} / {i["versicle"][0]}')
        else:
            out.append(f'   {t}: {str(i.get("label", ""))} {str(i.get("text", ""))[:50]}')
    return out


if '-o' in sys.argv:
    for season, td, al, mar in COMBOS:
        for wd in (0, 2, 3) if True else range(7):
            for role in ('priest', 'lay'):
                env = dict(season=season, weekday=wd, role=role, te_deum=td, alleluia=al, marian=mar)
                for hour in D['hours']:
                    if hour != 'matutinum' and wd != 0:
                        continue
                    if role == 'lay' and not (season == 'per_annum' and wd == 0):
                        continue
                    print(f'\n######## {hour} {season} td={td} al={al} {mar} weekday={wd} {role}')
                    print('\n'.join(outline(hour, env)))

print(f'{len(errors)} errors')
for e in errors[:60]:
    print(' ', e)
sys.exit(1 if errors else 0)
