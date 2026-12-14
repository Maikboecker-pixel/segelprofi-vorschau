#!/usr/bin/env python3
"""Erzeugt die Lichter-SVGs fuer Kapitel 7 (fig/lichter-*.svg).
Jede Karte: Ansicht von vorn | von Backbord | von achtern."""
import pathlib, math
FIG = pathlib.Path('/home/user/segelprofi-vorschau/lehrbuch/fig')
INK = '#1d2530'; ROT = '#c8312b'; GRUEN = '#2f7d4f'; GELB = '#f2b705'; WEISS = '#ffffff'
BLAU = '#2c5877'; ORANGE = '#ef7c00'
HULL = '#e4e7ec'; SAIL = '#ffffff'; WATER = '#eaf1f6'
FONT = 'font-family="Liberation Sans, Helvetica, Arial, sans-serif"'
COL = {'w': WEISS, 'r': ROT, 'g': GRUEN, 'y': GELB}
R = 5.5      # Lichtradius
WL = 112     # Wasserlinie (y)
W, H = 400, 140
FRONT_C, STERN_C = 42, 358
SIDE_X0, SIDE_W = 92, 216

# ---------------- Rumpf-Silhouetten (Seitenansicht, x ab Bug, z nach oben) ----------------
def side_shapes(kind, L, masts=None):
    """liefert Liste von (Polygonpunkte [(x,z)], fill) und Linien [(x1,z1,x2,z2)]"""
    polys, lines = [], []
    if masts is not None:
        p, _ = side_shapes(kind, L)
        for (x, z0, z1) in masts: lines.append((x, z0, x, z1))
        return p, lines
    if kind in ('segel', 'segel_gross', 'segel_motor', 'segel_klein'):
        d = 16 if kind != 'segel_gross' else 18
        polys.append(([(0, d + 2), (L, d), (L - 5, -4), (14, -4)], HULL))
        mx = L * 0.42
        top = 100 if kind != 'segel_klein' else 70
        lines.append((mx, d, mx, top))
        if kind in ('segel', 'segel_gross', 'segel_klein'):
            polys.append(([(mx + 2, top - 4), (mx + 2, d + 6), (L * 0.88, d + 6)], SAIL))
            polys.append(([(mx - 2, top - 10), (3, d + 3), (mx - 4, d + 5)], SAIL))
    elif kind in ('motor', 'fischer', 'lotse'):
        polys.append(([(0, 20), (L, 15), (L - 4, -4), (10, -4)], HULL))
        polys.append(([(L * .30, 17), (L * .30, 30), (L * .68, 30), (L * .68, 16)], HULL))
        polys.append(([(L * .36, 30), (L * .36, 42), (L * .58, 42), (L * .58, 30)], HULL))
        lines.append((L * .45, 42, L * .45, 72))
        if kind == 'fischer':
            lines.append((L * .9, 16, L * .97, 40)); lines.append((L * .97, 40, L * 1.0, 14))
    elif kind == 'gross':
        polys.append(([(0, 24), (L, 20), (L - 5, -6), (8, -6)], HULL))
        polys.append(([(L * .70, 20), (L * .70, 52), (L * .90, 52), (L * .90, 20)], HULL))
        lines.append((L * .18, 22, L * .18, 46))
        lines.append((L * .74, 52, L * .74, 96))
        lines.append((L - 4, 20, L - 4, 30))
    elif kind == 'leichter':
        polys.append(([(0, 9), (L, 9), (L - 3, -4), (3, -4)], HULL))
    elif kind == 'anker_klein':
        polys.append(([(0, 20), (L, 15), (L - 4, -4), (10, -4)], HULL))
        polys.append(([(L * .55, 16), (L * .55, 34), (L * .85, 34), (L * .85, 15)], HULL))
        lines.append((L * .12, 19, L * .12, 60))
    return polys, lines

def front_shapes(kind, B, mtop=None):
    polys, lines = [], []
    if mtop: lines.append((0, 30, 0, mtop))
    h = B / 2
    deck = {'gross': 24, 'segel_gross': 18, 'leichter': 9}.get(kind, 18)
    polys.append(([(-h, deck), (h, deck), (h * .55, -5), (-h * .55, -5)], HULL))
    if kind in ('motor', 'fischer', 'lotse', 'anker_klein'):
        polys.append(([(-h * .7, deck), (h * .7, deck), (h * .7, 30), (-h * .7, 30)], HULL))
        polys.append(([(-h * .45, 30), (h * .45, 30), (h * .45, 42), (-h * .45, 42)], HULL))
    if kind == 'gross':
        polys.append(([(-h * .8, deck), (h * .8, deck), (h * .8, 52), (-h * .8, 52)], HULL))
    if kind.startswith('segel'):
        lines.append((0, deck, 0, 100 if kind != 'segel_klein' else 70))
    return polys, lines

# ---------------- Zeichenhilfen ----------------
def poly(pts, fill, tx):
    s = ' '.join(f'{tx(x, z)[0]:.1f},{tx(x, z)[1]:.1f}' for x, z in pts)
    return f'<polygon points="{s}" fill="{fill}" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/>'

def line(x1, z1, x2, z2, tx, w=1.8):
    a, b = tx(x1, z1), tx(x2, z2)
    return f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{INK}" stroke-width="{w}" stroke-linecap="round"/>'

def lamp(x, y, c):
    if c == 'gr':   # Zweifarbig: gruen links, rot rechts (Ansicht von vorn)
        return (f'<path d="M{x:.1f},{y - R:.1f} A{R},{R} 0 0 0 {x:.1f},{y + R:.1f} Z" fill="{GRUEN}"/>'
                f'<path d="M{x:.1f},{y - R:.1f} A{R},{R} 0 0 1 {x:.1f},{y + R:.1f} Z" fill="{ROT}"/>'
                f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{R}" fill="none" stroke="{INK}" stroke-width="1.2"/>')
    glow = '' if c == 'w' else f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{R + 3}" fill="{COL[c]}" opacity=".22"/>'
    return glow + f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{R}" fill="{COL[c]}" stroke="{INK}" stroke-width="1.2"/>'

# Licht: (x ab Bug, y quer [+ = Stb], z Hoehe, typ)
# typen: top (225 vorn), sb, bb, heck, schlepp, rund-<farbe>, zwei (Zweifarben am Bug), drei (Dreifarben Masttopp)
def visible(typ, view):
    if typ.startswith('rund'): return True
    return {'vorn': typ in ('top', 'sb', 'bb', 'zwei', 'drei'),
            'seite': typ in ('top', 'bb', 'zwei', 'drei'),
            'achtern': typ in ('heck', 'schlepp', 'drei')}[view]

def color(typ, view):
    if typ.startswith('rund'): return typ.split('-')[1]
    if typ == 'top' or typ == 'heck': return 'w'
    if typ == 'schlepp': return 'y'
    if typ == 'sb': return 'g'
    if typ == 'bb': return 'r'
    if typ == 'zwei': return 'gr' if view == 'vorn' else 'r'
    if typ == 'drei': return {'vorn': 'gr', 'seite': 'r', 'achtern': 'w'}[view]

def card(fahrzeuge, name, labels=('von vorn', 'von Backbord', 'von achtern')):
    """fahrzeuge: Liste von dicts {kind, L, B, lights, offset}; das erste ist das vordere (Ansicht von vorn),
    das letzte das achterste (Ansicht von achtern)."""
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" {FONT}>']
    # Wasser
    for x0, x1 in ((4, 80), (SIDE_X0 - 6, SIDE_X0 + SIDE_W + 6), (320, 396)):
        out.append(f'<rect x="{x0}" y="{WL}" width="{x1 - x0}" height="10" fill="{WATER}"/>')
        out.append(f'<line x1="{x0}" y1="{WL}" x2="{x1}" y2="{WL}" stroke="{BLAU}" stroke-width="1.5"/>')
    # Trennlinien
    for x in (84, 316):
        out.append(f'<line x1="{x}" y1="10" x2="{x}" y2="{H - 4}" stroke="#d5d9df" stroke-width="1" stroke-dasharray="3 3"/>')
    total = max(f.get('offset', 0) + f['L'] for f in fahrzeuge)
    s = min(1.0, SIDE_W / total)
    x_start = SIDE_X0 + (SIDE_W - total * s) / 2
    # Seitenansicht
    for f in fahrzeuge:
        off = f.get('offset', 0)
        tx = lambda x, z, off=off: (x_start + (off + x) * s, WL - z)
        polys, lines = side_shapes(f['kind'], f['L'], f.get('masts'))
        for p, fill in polys:
            if fill == SAIL:
                continue
            out.append(poly(p, fill, tx))
        for l in lines: out.append(line(*l, tx))
        for p, fill in polys:
            if fill == SAIL:
                out.append(poly(p, fill, tx).replace('stroke-width="1.5"', 'stroke-width="1.2"'))
        if f.get('trosse_zu') is not None:
            pass
    # Schlepptrosse
    for f in fahrzeuge:
        if 'trosse' in f:
            a, b = f['trosse']
            out.append(f'<path d="M{x_start + a * s:.1f},{WL - 10} Q{x_start + (a + b) / 2 * s:.1f},{WL + 2} {x_start + b * s:.1f},{WL - 8}" fill="none" stroke="{INK}" stroke-width="1.3"/>')
    # Lichter seitlich (Reihenfolge: niedrig zuerst)
    for f in fahrzeuge:
        off = f.get('offset', 0)
        for (x, y, z, typ) in f['lights']:
            if visible(typ, 'seite'):
                out.append(lamp(x_start + (off + x) * s, WL - z, color(typ, 'seite')))
    # vorn
    f = fahrzeuge[0]
    polys, lines = front_shapes(f['kind'], f['B'], f.get('mtop'))
    txf = lambda y, z: (FRONT_C + y, WL - z)
    for p, fill in polys: out.append(poly(p, fill, txf))
    for l in lines: out.append(line(*l, txf))
    for (x, y, z, typ) in sorted(f['lights'], key=lambda t: t[0], reverse=True):
        if visible(typ, 'vorn'):
            out.append(lamp(FRONT_C - y, WL - z, color(typ, 'vorn')))
    # achtern: hinterstes Fahrzeug zeichnen, Lichter aller Fahrzeuge (vordere dahinter)
    f = fahrzeuge[-1]
    polys, lines = front_shapes(f['kind'], f['B'], f.get('mtop'))
    txs = lambda y, z: (STERN_C + y, WL - z)
    shown = []
    for g in fahrzeuge:
        for (x, y, z, typ) in g['lights']:
            if visible(typ, 'achtern'):
                shown.append((g.get('offset', 0) + x, y, z, typ, g is f))
    for (x, y, z, typ, own) in shown:
        if not own: out.append(lamp(STERN_C + y, WL - z, color(typ, 'achtern')))
    for p, fill in polys: out.append(poly(p, fill, txs))
    for l in lines: out.append(line(*l, txs))
    for (x, y, z, typ, own) in shown:
        if own: out.append(lamp(STERN_C + y, WL - z, color(typ, 'achtern')))
    # Beschriftung
    for cx, t in ((FRONT_C, labels[0]), (SIDE_X0 + SIDE_W / 2, labels[1]), (STERN_C, labels[2])):
        out.append(f'<text x="{cx}" y="{H - 4}" text-anchor="middle" font-size="11" fill="#4a5462">{t}</text>')
    out.append('</svg>')
    (FIG / f'lichter-{name}.svg').write_text('\n'.join(out), encoding='utf-8')

# ---------------- Fahrzeugdefinitionen ----------------
def segel(L=120, B=34, lights=(), kind='segel'):
    return dict(kind=kind, L=L, B=B, lights=list(lights))

S_SEITE = [(10, 15, 18, 'sb'), (10, -15, 18, 'bb'), (118, 0, 16, 'heck')]
mx = 120 * .42
card([segel(lights=S_SEITE)], 'segler-seitenlichter')
card([segel(lights=[(4, 0, 22, 'zwei'), (118, 0, 16, 'heck')])], 'segler-zweifarben')
card([segel(lights=[(mx, 0, 104, 'drei')])], 'segler-dreifarben')
card([segel(lights=S_SEITE + [(mx, 0, 104, 'rund-r'), (mx, 0, 91, 'rund-g')], kind='segel_gross')], 'segler-rotgruen')
card([segel(lights=S_SEITE + [(mx, 0, 62, 'top')], kind='segel_motor')], 'segler-maschine')
card([segel(L=80, B=26, lights=[(70, 6, 30, 'rund-w')], kind='segel_klein')], 'segler-klein')

# Maschinenfahrzeuge
L = 120; mxm = L * .45
M_SEITE = [(14, 19, 22, 'sb'), (14, -19, 22, 'bb'), (L - 1, 0, 18, 'heck')]
def motor(lights, kind='motor', L=120, B=40, top=None, mx=None):
    d = dict(kind=kind, L=L, B=B, lights=list(lights))
    if top:
        d['masts'] = [((mx if mx is not None else L * .45), 42, top)]; d['mtop'] = top
    else:
        d['mtop'] = 72
    return d
card([motor([(4, 0, 24, 'zwei'), (100 * .45, 0, 76, 'rund-w')], L=100, B=36)], 'motor-unter12')
card([motor(M_SEITE + [(mxm, 0, 76, 'top')])], 'motor-unter50')
G = 200
G_SEITE = [(60, 29, 28, 'sb'), (60, -29, 28, 'bb'), (G - 1, 0, 24, 'heck')]
G_TOP = [(G * .18, 0, 50, 'top'), (G * .74, 0, 100, 'top')]
def gross(extra=(), lights=None, masts=None, mtop=None):
    d = dict(kind='gross', L=G, B=60, lights=(lights if lights is not None else G_SEITE + G_TOP) + list(extra))
    if masts: d['masts'] = masts + [(G - 4, 20, 30)]
    d['mtop'] = mtop or 96
    return d
card([gross()], 'motor-ueber50')

# Schleppverband
T = 70; TB = 90
def schlepp(n_top):
    tops = [74 + 13 * i for i in range(n_top)]
    tug = dict(kind='motor', L=T, B=36, masts=[(T * .45, 42, tops[-1] - 4), (T - 1, 15, 36)], mtop=tops[-1] - 4,
               lights=[(10, 17, 22, 'sb'), (10, -17, 22, 'bb'), (T - 1, 0, 27, 'heck'),
                       (T - 1, 0, 40, 'schlepp')] + [(T * .45, 0, z, 'top') for z in tops],
               trosse=(T, T + 46))
    tow = dict(kind='leichter', L=TB, B=40, offset=T + 46,
               lights=[(6, 17, 14, 'sb'), (6, -17, 14, 'bb'), (TB - 2, 0, 13, 'heck')])
    return [tug, tow]
card(schlepp(2), 'schlepp-200')
card(schlepp(3), 'schlepp-ueber200')

# Fischer
FL = 110; fm = FL * .45
F_SEITE = [(14, 19, 22, 'sb'), (14, -19, 22, 'bb'), (FL - 1, 0, 18, 'heck')]
card([motor(F_SEITE + [(fm, 0, 74, 'rund-g'), (fm, 0, 60, 'rund-w')], kind='fischer', L=FL)], 'fischer-trawler')
card([motor(F_SEITE + [(fm, 0, 74, 'rund-r'), (fm, 0, 60, 'rund-w')], kind='fischer', L=FL)], 'fischer-nicht-trawlend')
card([motor(F_SEITE + [(fm, 0, 74, 'rund-r'), (fm, 0, 60, 'rund-w'), (fm + 14, -14, 40, 'rund-w')], kind='fischer', L=FL)], 'fischer-geraet')

# Lotse, manoevrierunfaehig, -behindert
card([motor(M_SEITE + [(mxm, 0, 76, 'rund-w'), (mxm, 0, 62, 'rund-r')], kind='lotse')], 'lotse')
card([motor(M_SEITE + [(mxm, 0, 76, 'rund-r'), (mxm, 0, 62, 'rund-r')])], 'manoevrierunfaehig')
card([motor(M_SEITE + [(mxm, 0, 100, 'top'), (mxm, 0, 84, 'rund-r'), (mxm, 0, 71, 'rund-w'), (mxm, 0, 58, 'rund-r')], top=96)],
     'manoevrierbehindert')
card([gross(extra=[(G * .74, 0, 86, 'rund-r'), (G * .74, 0, 73, 'rund-r'), (G * .74, 0, 60, 'rund-r')])], 'tiefgang')
card([gross(lights=G_SEITE + [(G * .18, 0, 50, 'top'), (G * .74, 0, 100, 'top'),
                              (G * .18, 0, 76, 'rund-g'), (G * .18, 15, 64, 'rund-g'), (G * .18, -15, 64, 'rund-g')],
            masts=[(G * .18, 22, 72), (G * .74, 52, 96)])], 'minenraeumer')
# Anker / Grund
def klein_anker(extra=()):
    return dict(kind='motor', L=110, B=40, lights=[(110 * .45, 0, 76, 'rund-w')] + list(extra), mtop=72)
card([klein_anker()], 'anker-unter50')
GA = [(G * .18, 0, 74, 'rund-w'), (G - 4, 0, 60, 'rund-w')]
GM = [(G * .18, 22, 70), (G * .74, 52, 96), (G - 4, 20, 56)]
card([gross(lights=GA, masts=GM)], 'anker-ueber50')
card([klein_anker([(110 * .45, 0, 62, 'rund-r'), (110 * .45, 0, 49, 'rund-r')])], 'grund-unter50')
card([gross(lights=GA + [(G * .74, 0, 100, 'rund-r'), (G * .74, 0, 87, 'rund-r')], masts=GM)], 'grund-ueber50')
print('ok')
