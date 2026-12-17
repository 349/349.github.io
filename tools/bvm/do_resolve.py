"""Minimal re-implementation (in Python, as a data parser) of Divinum Officium's
SetupString.pl: section parsing, conditional directives, @-inclusions with
line selection and s/// substitutions.  Never runs DO's Perl.

Usage:
    ctx = Ctx(season='per_annum', hora='Laudes')
    sec = setupstring('Commune/C12', ctx)   # dict section -> resolved text
"""
import os
import re

DATA = '/tmp/do/repo/web/www/horas/Latin'
VERSION = 'Rubrics 1960 - 1960'

TEMPUS = {
    'per_annum': 'post Pentecosten',
    'adventus': 'Adventus',
    'nativitas': 'Nativitatis',
    'septuagesima': 'Quadragesimæ',
    'paschale': 'post Octavam Paschæ',
}


class Ctx:
    def __init__(self, season='per_annum', hora='Laudes', dayofweek=1,
                 tempus=None, month=7, day=1):
        self.season = season
        self.hora = hora
        self.dayofweek = dayofweek
        self.tempus = tempus or TEMPUS[season]
        self.month = month
        self.day = day

    def key(self):
        return (self.season, self.hora, self.dayofweek, self.tempus, self.month, self.day)


# ---------------------------------------------------------------- conditionals
STOP_WEIGHTS = {'sed': 1, 'vero': 1, 'atque': 2, 'attamen': 3, 'si': 0, 'deinde': 1}
BACKSCOPED = {'sed', 'vero', 'atque', 'attamen'}
STOP_RE = 'sed|vero|atque|attamen|si|deinde'
SCOPE_RE = (r'(?:\bloco\s+(?:hu[ij]us\s+versus|horum\s+versuum)\b)?\s*'
            r'(?:\b(?:(?:dicitur|dicuntur)(?:\s+semper)?|(?:hic\s+versus\s+)?omittitur|'
            r'(?:hoc\s+versus\s+)?omittitur|(?:hæc\s+versus\s+)?omittuntur|'
            r'(?:hi\s+versus\s+)?omittuntur|(?:haec\s+versus\s+)?omittuntur)\b)?')
COND_RE = r'\(\s*((?:(?:' + STOP_RE + r')\b)*)(.*?)(' + SCOPE_RE + r')?\s*\)'
COND_LINE = re.compile(r'^\s*' + COND_RE + r'\s*(.*)$', re.I | re.S)
COND_ANY = re.compile(COND_RE, re.I)

SCOPE_NULL, SCOPE_LINE, SCOPE_CHUNK, SCOPE_NEST = 0, 1, 2, 3


def subjects(ctx):
    return {
        'rubricis': VERSION, 'rubrica': VERSION, 'communi': VERSION,
        'tempore': ctx.tempus, 'missa': '', 'die': '',
        'feria': str(ctx.dayofweek + 1), 'commune': 'Commune/C11.txt',
        'votiva': 'C12', 'officio': '', 'ad': ctx.hora, 'mense': str(ctx.month),
        'anno': 'communi', 'dioecesis': '', 'tonus': '', 'toni': '',
    }


PREDICATES = {
    'tridentina': lambda s: re.search('Trident', s),
    'monastica': lambda s: re.search('Monastic', s),
    'innovata': lambda s: re.search('2020 USA|NewCal', s, re.I),
    'innovatis': lambda s: re.search('2020 USA|NewCal', s, re.I),
    'paschali': lambda s: re.search('Paschæ|Ascensionis|Octava Pentecostes', s, re.I),
    'post septuagesimam': lambda s: re.search('Septua|Quadra|Passio', s, re.I),
    'prima': lambda s: s == '1', 'secunda': lambda s: s == '2', 'tertia': lambda s: s == '3',
    'longior': lambda s: s == '1', 'brevior': lambda s: s == '2',
    'summorum pontificum': lambda s: re.search(r'194[2-9]]|195[45]|196', s),
    'feriali': lambda s: re.search('feria|vigilia', s, re.I),
}


def vero(cond, ctx):
    cond = cond.strip()
    if not cond:
        return True
    subj = subjects(ctx)
    for alt in re.split(r'\baut\b', cond):
        negation = False
        ok = True
        for part in re.split(r'\b(et|nisi)\b', alt):
            if part is None:
                continue
            if re.fullmatch(r'\s*nisi\s*', part):
                negation = True
                continue
            if re.fullmatch(r'\s*et\s*', part):
                continue
            part = re.sub(r'\s+', ' ', part.strip())
            if not part:
                # Perl would evaluate an empty subject/predicate => regex '' matches
                continue
            bits = part.split(' ', 1)
            s, p = (bits[0], bits[1]) if len(bits) == 2 else ('', bits[0])
            if s and s.lower() not in subj:
                p = s + ' ' + p
                s = ''
            s = s or 'tempore'
            pf = PREDICATES.get(p.lower())
            if pf is None:
                pt = p
                pf = (lambda pt: (lambda x: re.search(pt, x, re.I)))(pt)
            val = subj.get(s.lower())
            if val is None or not (bool(pf(val)) ^ negation):
                ok = False
                break
        if ok:
            return True
    return False


def parse_conditional(stopwords, condition, scope, ctx):
    words = (stopwords or '').lower().split()
    strength = sum(STOP_WEIGHTS.get(w, 0) for w in words)
    result = vero(condition, ctx)
    implicit = any(w in BACKSCOPED for w in words)
    scope = scope or ''
    if re.search('versuum|omittuntur', scope, re.I):
        back = SCOPE_NEST
    elif re.search('versus|omittitur', scope, re.I):
        back = SCOPE_CHUNK
    elif not re.search('semper', scope, re.I) and implicit:
        back = SCOPE_LINE
    else:
        back = SCOPE_NULL
    if re.search('omittitur|omittuntur', scope, re.I):
        fwd = SCOPE_NULL
    elif re.search('dicuntur', scope, re.I):
        fwd = SCOPE_CHUNK if back == SCOPE_CHUNK else SCOPE_NEST
    else:
        fwd = SCOPE_CHUNK if back in (SCOPE_CHUNK, SCOPE_NEST) else SCOPE_LINE
    return strength, result, back, fwd


BLANK = re.compile(r'^\s*_?\s*$')
AFF, NOTYET, DUMMY = 1, 0, 2


def process_conditional_lines(lines, ctx):
    output = []
    stack = [[AFF, SCOPE_NEST]]
    offsets = [-1]
    for line in lines:
        m = COND_LINE.match(line)
        if m:
            strength, result, back, fwd = parse_conditional(m.group(1), m.group(2), m.group(3), ctx)
            line = m.group(4)
            nofs = len(offsets) - 1  # $#conditional_offsets
            if stack[-1][0] == AFF or strength >= nofs:
                if strength >= nofs:
                    stack = []
                elif strength >= nofs - (len(stack) - 1):
                    del stack[nofs - strength:]  # $#stack = nofs-strength-1
                if result:
                    fence = offsets[strength] if nofs >= strength else -1
                    if back == SCOPE_LINE:
                        if len(output) - 1 > fence:
                            output.pop()
                    elif back == SCOPE_CHUNK:
                        while len(output) - 1 > fence and not BLANK.match(output[-1]):
                            output.pop()
                        while len(output) - 1 > fence and BLANK.match(output[-1]):
                            output.pop()
                    elif back == SCOPE_NEST:
                        del output[fence + 1:]
                if fwd == SCOPE_NULL:
                    fwd = SCOPE_NEST
                    result = True
                if result:
                    while len(offsets) <= strength:
                        offsets.append(-1)
                    for i in range(strength + 1):
                        offsets[i] = len(output) - 1
                while strength < (len(offsets) - 1) - (len(stack) - 1) - 1:
                    stack.append([DUMMY, fwd])
                stack.append([AFF if result else NOTYET, fwd])
            if not line:
                continue
        if line.startswith('~'):
            line = line[1:]
        if stack[-1][0] == AFF:
            output.append(line)
        while stack[-1][1] == SCOPE_LINE or (stack[-1][1] == SCOPE_CHUNK and BLANK.match(line)):
            stack.pop()
            while stack and stack[-1][0] == DUMMY:
                stack.pop()
            if not stack:
                stack.append([AFF, SCOPE_NEST])
    return output


# ------------------------------------------------------------------- parsing
SECTION_RE = re.compile(r'^\s*\[([\w #,:-]+)\](?:\s*' + COND_RE + r')?', re.I)
INCL_RE = re.compile(r'^\s*@([^\n:]+)?(?::([^\n:]+?))?[^\S\n\r]*(?::(.*))?$\n?', re.M)

_parse_cache = {}


def parse_file(fname, ctx):
    k = (fname, ctx.key())
    if k in _parse_cache:
        return _parse_cache[k]
    path = os.path.join(DATA, fname + '.txt')
    if not os.path.exists(path):
        raise FileNotFoundError(path)
    with open(path, encoding='utf-8') as f:
        lines = f.read().replace('\r', '').split('\n')
    sections = {}
    key = '__preamble'
    sections[key] = []
    use = True
    for line in lines:
        if line[:1] == '[':
            m = SECTION_RE.match(line)
            if m:
                cond = m.group(3)
                if not cond or vero(cond, ctx):
                    use = True
                    key = m.group(1)
                    sections[key] = []
                else:
                    use = False
                continue
        if use:
            if line[:1] == '@' and key != '__preamble':
                mm = re.match(r'^\s*@([^\n:]+)?(?::([^\n:]+?))?[^\S\n\r]*(?::(.*))?$', line)
                if mm:
                    line = '@' + (mm.group(1) or fname) + ':' + (mm.group(2) or key) + \
                        (':' + mm.group(3) if mm.group(3) else '')
            sections[key].append(line)
    out = {}
    for k2, v in sections.items():
        out[k2] = '\n'.join(process_conditional_lines(v, ctx) + [''])
    _parse_cache[k] = out
    return out


def perl_sub(text, pat, repl, flags):
    """Apply a Perl s/pat/repl/flags to text."""
    f = 0
    if 'i' in flags:
        f |= re.I
    if 's' in flags:
        f |= re.S
    if 'm' in flags:
        f |= re.M
    # Perl $ without /m matches at end or before final newline
    py = pat
    if 'm' not in flags:
        py = re.sub(r'(?<!\\)\$(?=\)|$|\|)', r'(?=\\n?\\Z)', py)
    py = py.replace(r'\Z', r'\Z')
    r = repl.replace('\\$', '\x00DOLLAR\x00')
    r = re.sub(r'\$(\d)', r'\\g<\1>', r)
    r = r.replace('\\n', '\n').replace('\x00DOLLAR\x00', '$')
    r = r.replace('\\*', '*')
    count = 0 if 'g' in flags else 1
    return re.sub(py, lambda m: m.expand(r), text, count=count, flags=f)


def do_inclusion_substitutions(text, subs):
    if not subs:
        return text
    for m in re.finditer(r'(?:s/(?P<s>[^/]*)/(?P<r>[^/]*)/(?P<f>[gism]*))|(?:(?P<n>!?)(?P<b>\d+)(-(?P<e>\d+))?)', subs):
        if m.group('b'):
            s = int(m.group('b')) - 1
            l = int(m.group('e')) - s if m.group('e') else 1
            t1 = text.split('\n')
            if text.endswith('\n'):
                t1 = t1[:-1]  # Perl split drops trailing empty fields
            t2 = t1[s:s + l]
            rest = t1[:s] + t1[s + l:]
            text = '\n'.join(rest if m.group('n') else t2) + '\n'
        else:
            text = perl_sub(text, m.group('s'), m.group('r'), m.group('f'))
    return text


_full_cache = {}


def wholefile(fname, ctx):
    """setupstring with RESOLVE_WHOLEFILE: preamble inclusions merged, @ in sections unresolved."""
    k = ('W', fname, ctx.key())
    if k in _full_cache:
        return _full_cache[k]
    sec = dict(parse_file(fname, ctx))
    pre = sec.get('__preamble', '')
    for m in re.finditer(r'^\s*@([^\n:]+)', pre, re.M):
        inc = m.group(1).strip()
        if inc == fname:
            break
        other = wholefile(inc, ctx)
        for kk, vv in other.items():
            if not sec.get(kk):
                sec[kk] = vv
    sec.pop('__preamble', None)
    _full_cache[k] = sec
    return sec


def get_inclusion(ftitle, section, subs, ctx):
    inc = wholefile(ftitle, ctx)
    if section in inc and inc[section]:
        text = re.sub(r'\n+$', '\n', inc[section])
        if text:
            return do_inclusion_substitutions(text, subs)
    return f'{ftitle}:{section} is missing!'


def setupstring(fname, ctx):
    k = ('R', fname, ctx.key())
    if k in _full_cache:
        return _full_cache[k]
    sec = dict(wholefile(fname, ctx))
    for key in list(sec.keys()):
        if 'Commemoratio' in key:
            continue
        n = 0
        while '@' in sec[key]:
            new = INCL_RE.sub(lambda m: get_inclusion(m.group(1), m.group(2) or key, m.group(3), ctx), sec[key])
            if new == sec[key]:
                break
            sec[key] = new
            n += 1
            if n > 7:
                sec[key] = 'Cannot resolve too deeply nested Hashes'
                break
    _full_cache[k] = sec
    return sec


def section(fname, name, ctx):
    return setupstring(fname, ctx).get(name)


if __name__ == '__main__':
    import sys
    c = Ctx(season=sys.argv[3] if len(sys.argv) > 3 else 'per_annum',
            hora=sys.argv[4] if len(sys.argv) > 4 else 'Laudes')
    print(section(sys.argv[1], sys.argv[2], c))
