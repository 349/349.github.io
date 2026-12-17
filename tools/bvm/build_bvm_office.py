#!/usr/bin/env python3
"""Build bvm_office.json (Officium parvum B.M.V., Rubrics 1960) from the
Divinum Officium data files (parsed as data; DO's Perl is never run).

Run:  python3 -I build_bvm_office.py [outdir ...]
Needs do_resolve.py next to it and the DO sparse clone at /tmp/do/repo.

Structure follows DO's logic (read, not run): Ordinarium/{Matutinum,Laudes,
Vespera}.txt for the three major Hours, the C12 "Special Prima/Tertia/Sexta/
Nona/Completorium" sections for the others; rules "Votive nocturn",
"Special Benedictio", "Psalmi Dominica", "Feria Te Deum / no Te Deum",
alleluia_required() == false for C12 (no paschal alleluias are added).
"""
import copy
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from do_resolve import Ctx, section, setupstring, parse_file  # noqa: E402

SEASONS = ['per_annum', 'adventus', 'nativitas', 'septuagesima', 'paschale']
WINNER = {'per_annum': 'Commune/C12', 'adventus': 'Commune/C12A', 'nativitas': 'Commune/C12N',
          'septuagesima': 'Commune/C12Q', 'paschale': 'Commune/C12'}
HORA = {'matutinum': 'Matutinum', 'laudes': 'Laudes', 'prima': 'Prima', 'tertia': 'Tertia',
        'sexta': 'Sexta', 'nona': 'Nona', 'vesperae': 'Vespera', 'completorium': 'Completorium'}
TITLES = {'matutinum': 'Ad Matutinum', 'laudes': 'Ad Laudes', 'prima': 'Ad Primam',
          'tertia': 'Ad Tertiam', 'sexta': 'Ad Sextam', 'nona': 'Ad Nonam',
          'vesperae': 'Ad Vesperas', 'completorium': 'Ad Completorium'}

R3_RUBRIC = 'The Te Deum is omitted in Advent and from Septuagesima to Easter; the third responsory is said instead.'
PRIEST = ['V. Dóminus vobíscum.', 'R. Et cum spíritu tuo.']
LAY = ['V. Dómine, exáudi oratiónem meam.', 'R. Et clamor meus ad te véniat.']


# ------------------------------------------------------------------ helpers
def ctx(season, hora):
    return Ctx(season=season, hora=hora)


def prop(season, name, hora):
    """getproprium: winner first, then the commune (C11)."""
    c = ctx(season, hora)
    v = section(WINNER[season], name, c)
    if v and v.strip():
        return v
    v = section('Commune/C11', name, c)
    return v


def prayer(name, hora='Laudes', season='per_annum'):
    v = section('Psalterium/Common/Prayers', name, ctx(season, hora))
    if v is None:
        raise KeyError(name)
    return v


def clean(s, keep_star=True):
    """Strip DO markup from a line of text."""
    s = re.sub(r'\{:[^{}]*:\}', '', s)          # chant / anchor markers {:H-..:} {::}
    s = re.sub(r'/:.*?:/', '', s)                 # inline rubrics /:...:/
    s = re.sub(r'^\s*[vr]\.\s+', '', s)           # v. / r. (verse start / red initial)
    s = s.replace('[e]', 'e')                     # elision marker Patr[e]
    s = re.sub(r'\s*\(Allel[uú][ij]a\.?\)', '', s)  # (Allelúja.) only in paschaltide; C12A is not
    s = re.sub(r'\s+\+{1,3}\s+', ' ✠ ', s)        # sign of the cross
    s = s.replace('~', '')
    if not keep_star:
        s = re.sub(r'\s*\*\s*', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def lines_of(text):
    return [l for l in (text or '').split('\n')]


def nonblank(text):
    return [l.strip() for l in lines_of(text) if l.strip()]


def conclusion(name):
    """$Per Dominum etc. -> 'Per Dóminum ... R. Amen.'"""
    t = nonblank(prayer(name))
    return ' '.join(clean(l) for l in t)


CONCL_RE = re.compile(r'^\$(Per Dominum|Per eumdem|Qui vivis|Qui tecum|Per Christum|Per eumdem Christum)\s*$')


def oratio_items(text, oremus=True, extra=None):
    """Turn an oration section (text + $Conclusion) into priest/lay oratio items."""
    body, concl = [], None
    for l in nonblank(text):
        m = CONCL_RE.match(l)
        if m:
            concl = conclusion(m.group(1))
        elif l.startswith('$Oremus') or l.startswith('&Dominus_vobiscum'):
            continue
        else:
            body.append(clean(l))
    out = []
    for role, vr in (('priest', PRIEST), ('lay', LAY)):
        it = {'type': 'oratio', 'lines': list(vr), 'oremus': oremus, 'text': ' '.join(body),
              'conclusion': concl, 'when': {'role': role}}
        out.append(it)
    return out


def incipit_items(with_domine_labia=False, with_converte=False):
    items = []
    if with_domine_labia:
        items.append({'type': 'versicle', 'lines': [clean(l) for l in nonblank(prayer('Domine labia'))]})
    if with_converte:
        items.append({'type': 'versicle', 'lines': [clean(l) for l in nonblank(prayer('Converte nos'))]})
    deus = [clean(l) for l in nonblank(prayer('Deus in adjutorium'))]
    al = [clean(l) for l in nonblank(prayer('Alleluia'))]
    items.append({'type': 'versicle', 'lines': deus + [al[0]], 'when': {'alleluia': True}})
    items.append({'type': 'versicle', 'lines': deus + [al[1]], 'when': {'alleluia': False}})
    return items


def conclusio_items(final_lines):
    """&Dominus_vobiscum + &Benedicamus_Domino + final lines (Fidelium animae ...)."""
    ben = [clean(l) for l in nonblank(prayer('Benedicamus Domino'))]
    out = []
    for role, vr in (('priest', PRIEST), ('lay', LAY)):
        out.append({'type': 'versicle', 'lines': list(vr) + ben + final_lines, 'when': {'role': role}})
    return out


FIDELIUM = None


def fidelium():
    return [clean(l) for l in nonblank(prayer('Fidelium animae'))]


def hymn_item(text, title=None, dox='Nat'):
    stanzas, cur = [], []
    for l in lines_of(text):
        l = l.strip()
        if not l:
            continue
        if l == '_':
            if cur:
                stanzas.append(cur)
            cur = []
            continue
        if l.startswith('#') or l.startswith('/:') and l.endswith(':/'):
            continue
        l = re.sub(r'^\{:[^{}]*:\}', '', l)
        l = re.sub(r'^[vr]\.\s+', '', l)
        l = re.sub(r'^\*\s+', '', l)          # doxology marker
        cur.append(clean(l))
    if cur:
        stanzas.append(cur)
    it = {'type': 'hymn', 'title': title or stanzas[0][0].rstrip(',;:.'), 'stanzas': stanzas}
    if dox:
        it['doxology_variant'] = dox
    return it


def chapter_item(text):
    ref, body, resp = None, [], 'R. Deo grátias.'
    for l in nonblank(text):
        if l.startswith('!'):
            ref = l[1:].strip()
        elif l.startswith('$Deo gratias'):
            resp = 'R. Deo grátias.'
        elif l == '_':
            break
        else:
            body.append(clean(l))
    return {'type': 'chapter', 'ref': ref, 'text': ' '.join(body), 'response': resp}


def vr_item(text):
    return {'type': 'versicle', 'lines': [clean(l) for l in nonblank(text) if re.match(r'^[VR]\.', clean(l))]}


def ant_text(a):
    a = re.sub(r';;.*$', '', a.strip())
    a = re.sub(r'^Ant\.\s*', '', a)
    return clean(a)


def ant_after(a):
    return re.sub(r'\s*\*\s*', ' ', a).strip()


def psalm_item(num, ant_b=None, ant_a=None, gloria=True):
    it = {'type': 'psalm', 'num': str(num), 'from': None, 'to': None}
    if ant_b:
        it['ant_before'] = ant_b
    if ant_a:
        it['ant_after'] = ant_after(ant_a)
    it['gloria'] = gloria
    return it


def canticle_item(name, ant=None, verses=None, gloria=True):
    it = {'type': 'canticle', 'name': name}
    if verses:
        it['verses'] = verses
    if ant:
        it['ant_before'] = ant
        it['ant_after'] = ant_after(ant)
    it['gloria'] = gloria
    return it


def psalm_or_canticle(num, ant_b=None, ant_a=None):
    num = str(num)
    if num == '210':
        it = canticle_item('Trium Puerorum', gloria=False)
        if ant_b:
            it['ant_before'] = ant_b
        if ant_a:
            it['ant_after'] = ant_after(ant_a)
        return it
    return psalm_item(num, ant_b, ant_a)


def canticle_verses(fname):
    # DO's &psalm() reads psalm files raw (no conditional processing)
    from do_resolve import DATA
    with open(os.path.join(DATA, 'Psalterium', 'Psalmorum', fname + '.txt'), encoding='utf-8') as f:
        t = f.read()
    out = []
    for l in nonblank(t):
        if l.startswith('('):
            continue
        l = re.sub(r'^\d+:\d+[a-z]?\s+', '', l)
        l = re.sub(r'\s+\+\s+', ' ', l)
        out.append(clean(l))
    return out


def te_deum_verses():
    out = []
    for l in nonblank(prayer('Te Deum', 'Matutinum')):
        l = re.sub(r'/:.*?:/', '', l).strip()
        if not l or l == '~':
            continue
        out.append(clean(l))
    return out


def rubric(text, when=None):
    it = {'type': 'rubric', 'text': text}
    if when:
        it['when'] = when
    return it


def heading(text, when=None):
    it = {'type': 'heading', 'text': text}
    if when:
        it['when'] = when
    return it


def with_when(item, **w):
    item = copy.deepcopy(item)
    item.setdefault('when', {}).update(w)
    return item


# ------------------------------------------------------------- the Hours
def invitatory_item(season):
    ant = clean(prop(season, 'Invit', 'Matutinum').strip())
    half = clean(ant.split('*', 1)[1]) if '*' in ant else ant
    raw = parse_file('Psalterium/Invitatorium', ctx(season, 'Matutinum'))['__preamble']
    sections, pattern = [], []
    for l in nonblank(raw):
        if l.startswith('$ant2'):
            pattern.append('B')
        elif l.startswith('$ant'):
            pattern.append('A')
        elif l.startswith('&Gloria'):
            pattern.append('G')
        else:
            t = re.sub(r'[+*^=_] ', '', l)        # DO: s{[+*^=_] }{}g
            t = clean(t)
            sections.append(t)
            pattern.append(len(sections))
    return {'type': 'invitatory', 'ant': ant, 'ant_half': half, 'psalm': '94', 'text': sections,
            'pattern': pattern}


def build_matutinum(season):
    S = []   # list of (slot, item)
    H = 'Matutinum'
    S.append(('h-incipit', heading('Incipit')))
    for i, it in enumerate(incipit_items(with_domine_labia=True)):
        S.append((f'incipit{i}', it))
    S.append(('h-invit', heading('Invitatorium')))
    S.append(('r-invit', rubric('The invitatory antiphon is intoned and repeated after each strophe of the Venite.')))
    S.append(('invit', invitatory_item(season)))
    S.append(('h-hymn', heading('Hymnus')))
    S.append(('hymn', hymn_item(prop(season, 'Hymnus Matutinum', H))))

    # Votive nocturn: psalm indices by dayofweek2i (Sun/Mon/Thu=1, Tue/Fri=2, Wed/Sat=3)
    ants = [l for l in nonblank(prop(season, 'Ant Matutinum', H))]
    S.append(('h-noct', heading('Ad Nocturnum')))
    S.append(('r-noct', rubric('One nocturn is said; its psalms change with the day of the week.')))
    groups = {1: [0, 1, 4], 2: [2, 5], 3: [3, 6]}
    for g, wds in groups.items():
        trio = ants[(g - 1) * 3:(g - 1) * 3 + 3]
        for j, a in enumerate(trio):
            num = a.split(';;')[1].strip()
            at = ant_text(a)
            S.append((f'noct{g}-ps{j}', with_when(psalm_item(num, at, at), weekdays=wds)))
    vers = prop(season, 'Nocturn 1 Versum', H)
    S.append(('noct-v', vr_item(vers)))

    # Pater noster secreto, Absolutio, Benedictiones (Special Benedictio: C12 [Benedictio])
    ben = nonblank(section('Commune/C12', 'Benedictio', ctx(season, H)))
    pater = nonblank(prayer('Pater noster Et'))
    S.append(('h-lect', heading('Lectiones')))
    S.append(('r-pater', rubric('The Pater noster is said silently; then the absolution and, before each lesson, a blessing.')))
    S.append(('pater', {'type': 'prayer', 'label': 'Pater noster', 'text': clean(pater[0]), 'secreto': True}))
    S.append(('pater-vr', {'type': 'versicle', 'lines': [clean(l) for l in pater[1:]]}))
    S.append(('absolutio', {'type': 'prayer', 'label': 'Absolutio', 'text': clean(ben[0]) + ' R. Amen.'}))
    jube = [clean(l) for l in nonblank(prayer('Jube domne', H))]
    tu_autem = ' '.join(clean(l) for l in nonblank(prayer('Tu autem', H)))
    gloria1 = clean(nonblank(prayer('Gloria1', H))[0])

    for n in (1, 2, 3):
        S.append((f'jube{n}', {'type': 'versicle', 'lines': jube}))
        lt = prop(season, f'Lectio{n}', H)
        ref, body = None, []
        for l in nonblank(lt):
            if l.startswith('!'):
                ref = l[1:].strip()
            elif l.startswith('&teDeum'):
                continue
            else:
                body.append(clean(re.sub(r'^\d+\s+', '', l)))
        S.append((f'lect{n}', {'type': 'lesson', 'n': n, 'ref': ref, 'benedictio': clean(ben[n]) + ' R. Amen.',
                               'text': ' '.join(body), 'tu_autem': tu_autem}))
        resp = prop(season, f'Responsory{n}', H)
        rl = []
        for l in nonblank(resp):
            if l.startswith('&Gloria'):
                rl.append(gloria1)
            else:
                rl.append(clean(l))
        # responsory_gloria(): Gloria after the last responsory of the nocturn (n == 3),
        # and after the 2nd when the Te Deum follows the 3rd lesson.
        def with_gloria(lines):
            if any(x.startswith('V. Glória Patri') for x in lines):
                return lines
            last_r = [x for x in lines if x.startswith('R.')][-1]
            return lines + [gloria1, last_r]
        if season == 'adventus':          # rule "no Te Deum": always the 3rd responsory
            if n == 3:
                rl = with_gloria(rl)
                S.append(('r-resp3', rubric(R3_RUBRIC)))
            S.append((f'resp{n}', {'type': 'responsory', 'n': n, 'lines': rl}))
            continue
        if season == 'septuagesima':      # C12Q: no Te Deum
            if n == 3:
                rl = with_gloria(rl)
                S.append(('r-resp3', rubric(R3_RUBRIC)))
            S.append((f'resp{n}', {'type': 'responsory', 'n': n, 'lines': rl}))
            continue
        # per_annum / nativitas / paschale: "Feria Te Deum (sed tempore post septuagesimam) no Te Deum"
        if n == 1:
            S.append((f'resp{n}', {'type': 'responsory', 'n': n, 'lines': rl}))
        elif n == 2:
            S.append((f'resp{n}', {'type': 'responsory', 'n': n, 'lines': with_gloria(rl), 'when': {'te_deum': True}}))
            S.append((f'resp{n}b', {'type': 'responsory', 'n': n, 'lines': rl, 'when': {'te_deum': False}}))
        else:
            S.append(('r-resp3', rubric(R3_RUBRIC, {'te_deum': False})))
            S.append((f'resp{n}', {'type': 'responsory', 'n': n, 'lines': with_gloria(rl), 'when': {'te_deum': False}}))
    if season not in ('adventus', 'septuagesima'):
        S.append(('h-tedeum', heading('Te Deum', {'te_deum': True})))
        S.append(('r-tedeum', rubric('All kneel for the verse Te ergo quǽsumus.', {'te_deum': True})))
        S.append(('tedeum', canticle_item('Te Deum', verses=te_deum_verses(), gloria=False) | {'when': {'te_deum': True}}))

    # Ordinarium Matutinum: #Oratio (the Lauds collect) and #Conclusio
    S.append(('r-end', rubric('If Lauds follows at once, Matins ends here; otherwise the collect and conclusion below are said.')))
    S.append(('h-oratio', heading('Oratio')))
    orat = prop(season, 'Oratio', H) if season == 'adventus' else section(WINNER[season], 'Oratio 2', ctx(season, H))
    for i, it in enumerate(oratio_items(orat)):
        S.append((f'oratio{i}', it))
    S.append(('h-concl', heading('Conclusio')))
    for i, it in enumerate(conclusio_items(fidelium())):
        S.append((f'concl{i}', it))
    return S


def major_psalms(season, hora, antsec):
    """psalmi_major() with 'Psalmi Dominica': psalm numbers from ;; or Day0 Laudes1/Vespera."""
    ants = nonblank(prop(season, antsec, hora))
    day0 = nonblank(section('Psalterium/Psalmi/Psalmi major', 'Day0 Laudes1' if hora == 'Laudes' else 'Day0 Vespera',
                            ctx(season, hora)))
    out = []
    for i in range(5):
        a = ants[i]
        num = a.split(';;')[1].strip() if ';;' in a else day0[i].split(';;')[1].strip()
        at = ant_text(a)
        out.append(psalm_or_canticle(num, at, at))
    return out


def build_major(season, hour):
    hora = HORA[hour]
    S = []
    S.append(('h-incipit', heading('Incipit')))
    S.append(('r-incipit', rubric('At ✠ Deus, in adiutórium, all make the sign of the cross.')))
    for i, it in enumerate(incipit_items()):
        S.append((f'incipit{i}', it))
    S.append(('h-psalmi', heading('Psalmi')))
    for i, it in enumerate(major_psalms(season, hora, 'Ant Laudes' if hora == 'Laudes' else 'Ant Vespera')):
        S.append((f'ps{i}', it))
    S.append(('h-cap', heading('Capitulum')))
    cap = prop(season, 'Capitulum Laudes' if hora == 'Laudes' else 'Capitulum Vespera', hora)
    S.append(('cap', chapter_item(cap)))
    S.append(('h-hymn', heading('Hymnus')))
    if hora == 'Laudes':
        S.append(('hymn', hymn_item(prop(season, 'Hymnus Laudes', hora))))
        vers = prop(season, 'Versum 2', hora)
    else:
        S.append(('r-hymn', rubric('The first stanza is said kneeling.')))
        S.append(('hymn', hymn_item(prop(season, 'Hymnus Vespera', hora), dox=None)))
        vers = prop(season, 'Versum 1', hora)
    S.append(('vers', vr_item(vers)))
    name = 'Benedictus' if hora == 'Laudes' else 'Magnificat'
    S.append(('h-cant', heading('Canticum Zacharíæ' if hora == 'Laudes' else 'Canticum B. Maríæ Vírginis')))
    S.append(('r-cant', rubric('Said standing; the sign of the cross is made at the opening words.')))
    ant = ant_text(nonblank(prop(season, 'Ant 2' if hora == 'Laudes' else 'Ant 1', hora))[0])
    S.append(('cant', canticle_item(name, ant)))
    S.append(('h-oratio', heading('Oratio')))
    if season == 'adventus':
        orat = prop(season, 'Oratio', hora)
    else:
        orat = section(WINNER[season], 'Oratio 2' if hora == 'Laudes' else 'Oratio 1', ctx(season, hora))
    for i, it in enumerate(oratio_items(orat)):
        S.append((f'oratio{i}', it))
    S.append(('h-concl', heading('Conclusio')))
    for i, it in enumerate(conclusio_items(fidelium())):
        S.append((f'concl{i}', it))
    return S


def split_hashes(text):
    """Split a Special section into [(heading, [lines])]; text before the first # is 'Incipit'."""
    blocks, cur, name = [], [], 'Incipit'
    for l in lines_of(text):
        if l.startswith('#'):
            blocks.append((name, cur))
            name, cur = l[1:].strip(), []
        else:
            cur.append(l)
    blocks.append((name, cur))
    return [(n, c) for n, c in blocks if any(x.strip() for x in c)]


MARIAN = [
    ('alma', 'Advent', 'Alma Redemptóris Mater', {'marian': 'alma', 'seasons': ['adventus']}),
    ('alma', 'Nativiti', 'Alma Redemptóris Mater', {'marian': 'alma', 'seasons': ['nativitas', 'per_annum', 'septuagesima', 'paschale']}),
    ('ave_regina', 'Quadragesimae', 'Ave, Regína cælórum', {'marian': 'ave_regina'}),
    ('regina_caeli', 'Paschalis', 'Regína cæli', {'marian': 'regina_caeli'}),
    ('salve', 'Postpentecost', 'Salve, Regína', {'marian': 'salve'}),
]


def marian_items():
    out = []
    for key, sec, title, when in MARIAN:
        t = section('Psalterium/Mariaant', sec, ctx('per_annum', 'Completorium'))
        parts, cur = [], []
        for l in lines_of(t):
            if l.strip() == '_':
                parts.append(cur)
                cur = []
            elif l.strip():
                cur.append(l)
        parts.append(cur)
        parts = [p for p in parts if p]
        vi = next(i for i, p in enumerate(parts) if p[0].lstrip().startswith('V.'))
        ant_lines = [clean(l) for p in parts[:vi] for l in p]
        vers = [clean(l) for l in parts[vi]]
        orat = ' '.join(clean(l) for l in parts[vi + 1] if not l.startswith('$Oremus'))
        orat = re.sub(r'\s*Amen\.$', ' R. Amen.', orat)
        out.append({'type': 'marian_antiphon', 'key': key, 'title': title, 'ant': ' '.join(ant_lines),
                    'ant_lines': ant_lines, 'versicle': vers, 'oremus': True, 'oratio': orat, 'when': when})
    return out


def build_special(season, hour):
    hora = HORA[hour]
    text = section(WINNER[season], 'Special ' + hora, ctx(season, hora))
    S = []
    pending_ant = None
    for name, block in split_hashes(text):
        nb = [l.strip() for l in block if l.strip()]
        if name == 'Incipit':
            S.append(('h-incipit', heading('Incipit')))
            S.append(('r-incipit', rubric('At ✠ Deus, in adiutórium, all make the sign of the cross.')))
            items = incipit_items(with_converte=any(l.startswith('$Converte nos') for l in nb))
            for i, it in enumerate(items):
                S.append((f'incipit{i}', it))
        elif name == 'Hymnus':
            S.append(('h-hymn', heading('Hymnus')))
            S.append(('hymn', hymn_item('\n'.join(block))))
        elif name == 'Psalmi':
            S.append(('h-psalmi', heading('Psalmi')))
            ants = [ant_text(l) for l in nb if l.startswith('Ant.')]
            nums = [re.match(r'&psalm\((\d+)\)', l).group(1) for l in nb if l.startswith('&psalm')]
            if ants:
                S.append(('r-psalmi', rubric('The psalms are sung under a single antiphon, repeated at the end.')))
            else:
                S.append(('r-psalmi', rubric('The psalms are said without an antiphon.')))
            for i, n in enumerate(nums):
                it = psalm_item(n, ants[0] if ants and i == 0 else None,
                                ants[-1] if ants and i == len(nums) - 1 else None)
                S.append((f'ps{i}', it))
        elif name.startswith('Capitulum'):
            S.append(('h-cap', heading('Capitulum')))
            S.append(('cap', chapter_item('\n'.join(block))))
            after = '\n'.join(block).split('\n_\n', 1)
            if len(after) > 1:
                S.append(('vers', vr_item(after[1])))
        elif name.startswith('Canticum'):
            S.append(('h-cant', heading('Canticum Simeónis')))
            S.append(('r-cant', rubric('Said standing; the sign of the cross is made at the opening words.')))
            ant = ant_text([l for l in nb if l.startswith('Ant.')][0])
            S.append(('cant', canticle_item('Nunc dimittis', ant, verses=canticle_verses('Psalm233'))))
        elif name == 'Oratio':
            S.append(('h-oratio', heading('Oratio')))
            for i, it in enumerate(oratio_items('\n'.join(block))):
                S.append((f'oratio{i}', it))
        elif name == 'Conclusio':
            S.append(('h-concl', heading('Conclusio')))
            if any('Benedictio Completorium2' in l for l in nb):
                for i, it in enumerate(conclusio_items([])):
                    S.append((f'concl{i}', it))
                S.append(('r-bened-p', rubric('The priest gives the blessing, making the sign of the cross over those present.', {'role': 'priest'})))
                S.append(('r-bened-l', rubric('Said by all, each signing himself with the sign of the cross.', {'role': 'lay'})))
                b = clean(nonblank(prayer('Benedictio Completorium2', hora))[0])
                b = re.sub(r'^Benedictio\.\s*', '', b)
                S.append(('bened', {'type': 'prayer', 'label': 'Benedictio', 'text': b + ' R. Amen.'}))
            else:
                for i, it in enumerate(conclusio_items(fidelium())):
                    S.append((f'concl{i}', it))
        elif name.startswith('Antiphona finalis'):
            S.append(('h-marian', heading('Antíphona finális B.M.V.')))
            S.append(('r-marian', rubric('The seasonal antiphon of the Blessed Virgin Mary concludes the day.')))
            for i, it in enumerate(marian_items()):
                S.append((f'marian{i}', it))
            da = nonblank(prayer('Divinum auxilium', hora))
            S.append(('divinum', {'type': 'versicle', 'lines': ['V. ' + clean(da[-2]),
                                                                'R. ' + re.sub(r'.*\. ', '', clean(da[-1]))]}))
        else:
            raise ValueError(f'unhandled block {name} in {hour}/{season}')
    return S


def build(hour, season):
    if hour == 'matutinum':
        return build_matutinum(season)
    if hour in ('laudes', 'vesperae'):
        return build_major(season, hour)
    return build_special(season, hour)


# ------------------------------------------------------------- merging
def merge(per_season):
    order = []
    for s in SEASONS:
        prev = None
        for slot, _ in per_season[s]:
            if slot not in order:
                if prev is None:
                    order.insert(0, slot)
                else:
                    order.insert(order.index(prev) + 1, slot)
            prev = slot
    items = []
    for slot in order:
        groups = []   # [(json, item, [seasons])]
        for s in SEASONS:
            for sl, it in per_season[s]:
                if sl != slot:
                    continue
                key = json.dumps(it, ensure_ascii=False, sort_keys=True)
                for g in groups:
                    if g[0] == key:
                        g[2].append(s)
                        break
                else:
                    groups.append([key, it, [s]])
        for key, it, ss in groups:
            it = copy.deepcopy(it)
            w = dict(it.get('when', {}))
            if 'seasons' in w:
                w['seasons'] = [x for x in w['seasons'] if x in ss]
                if not w['seasons']:
                    continue
                if set(w['seasons']) == set(SEASONS):
                    del w['seasons']
            elif set(ss) != set(SEASONS):
                w['seasons'] = ss
            if w:
                it['when'] = w
            else:
                it.pop('when', None)
            items.append(it)
    return items


SEASON_DOC = {
    'per_annum': {'label': 'Per annum', 'rule': 'All times not covered by the other seasons (from 3 February to Septuagesima, and from Vespers of the Saturday after Pentecost to the Saturday before Advent). DO file Commune/C12.'},
    'adventus': {'label': 'Tempore Adventus', 'rule': 'From Vespers of the Saturday before the First Sunday of Advent until None of 24 December. DO also uses this form (Commune/C12A) on the feast of the Annunciation (25 March, or the day to which it is transferred) outside Christmastide.'},
    'nativitas': {'label': 'Tempore Nativitatis (post partum)', 'rule': 'From Vespers of 24 December through 2 February (Purification) inclusive, Vespers and Compline of 2 February included. Takes precedence over Septuagesima when Septuagesima Sunday falls before 3 February (then te_deum=false and alleluia=false still apply). DO file Commune/C12N.'},
    'septuagesima': {'label': 'A Septuagesima usque ad Pascha', 'rule': 'From Septuagesima Sunday (Easter - 63 days) to Holy Saturday, but only from 3 February onward (before that the nativitas form is kept). DO file Commune/C12Q (texts as per annum; no Te Deum).'},
    'paschale': {'label': 'Tempore Paschali', 'rule': 'From Easter Sunday until None of the Saturday after Pentecost (DO tempus Octava Paschae ... Octava Pentecostes). DO uses Commune/C12 with its "tempore paschali" variants: Regina caeli as antiphon at the Benedictus, Magnificat and Nunc dimittis. DO adds no other Alleluias to this office (alleluia_required() is false for C12).'},
}

FLAGS_DOC = {
    'te_deum': 'true except in Advent and from Septuagesima Sunday to Holy Saturday (C12 rule "Feria Te Deum (sed tempore post septuagesimam) no Te Deum"; C12A/C12Q "no Te Deum"). When false the 3rd responsory is said instead.',
    'alleluia': 'false from Septuagesima Sunday (strictly: from Compline of the Saturday before it) until Easter: "Laus tibi, Domine, Rex aeternae gloriae" replaces "Alleluja" after Deus in adjutorium (DO &Alleluia). true otherwise.',
    'marian': 'Compline Marian antiphon key, same keys as office.js li.marian: alma = from Compline of the Saturday before Advent I through 1 February (DO: through 2 Feb until None); ave_regina = from Compline of 2 February until Holy Saturday; regina_caeli = Easter Sunday until the Friday after Pentecost (Compline of the Saturday after Pentecost has Salve); salve = otherwise. The Alma Redemptoris item has two forms: Advent (V. Angelus Domini) when season=adventus, otherwise (Christmastide, V. Post partum).',
    'weekdays': 'Matins: one nocturn chosen by weekday (DO rule "Votive nocturn", dayofweek2i): Sunday/Monday/Thursday = Ps 8, 18, 23; Tuesday/Friday = Ps 44, 45, 86; Wednesday/Saturday = Ps 95, 96, 97.',
    'role': 'priest = Dominus vobiscum / Et cum spiritu tuo; lay = Domine exaudi orationem meam / Et clamor meus ad te veniat (DO &Dominus_vobiscum).',
}


def main(outdirs):
    data = {
        '_note': ('Officium parvum Beatae Mariae Virginis, Rubrics 1960, all eight Hours. Each Hour is a flat list; an item '
                  'with "when" is shown only if every condition matches (seasons, weekdays, role, te_deum, alleluia, '
                  'marian). Psalms are referenced by Vulgate number; Benedictus, Magnificat and Trium Puerorum by '
                  'name (data/canticles.json); Nunc dimittis and Te Deum carry their own verses. Latin as in '
                  'Divinum Officium (accents and j kept). Generated by tools/build_bvm_office.py.'),
        '_source': 'Divinum Officium, Commune/C12*.txt (Rubrics 1960)',
        'seasons': SEASON_DOC,
        'conditions': FLAGS_DOC,
        'hours': {},
    }
    for hour in HORA:
        per = {s: build(hour, s) for s in SEASONS}
        data['hours'][hour] = {'title': TITLES[hour], 'items': merge(per)}
    js = json.dumps(data, ensure_ascii=False, indent=1)
    for d in outdirs:
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, 'bvm_office.json'), 'w', encoding='utf-8') as f:
            f.write(js + '\n')
    return data


if __name__ == '__main__':
    main(sys.argv[1:] or ['/tmp/bvmwork/out'])
