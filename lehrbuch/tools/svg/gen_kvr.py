#!/usr/bin/env python3
"""Ausweichskizzen fuer Kapitel 6 (fig/kvr-*.svg). Orange = ausweichpflichtig, Ink = Kurshalter."""
import math, pathlib
FIG = pathlib.Path('/home/user/segelprofi-vorschau/lehrbuch/fig')
INK = '#1d2530'; OR = '#ef7c00'; BLAU = '#2c5877'; GELB = '#f2b705'; GRAU = '#9aa3ad'
FONT = 'font-family="Liberation Sans, Helvetica, Arial, sans-serif"'
W, H = 260, 230
COLR = {'aus': OR, 'kurs': INK}

def defs():
    m = ''
    for k, c in (('o', OR), ('k', INK), ('b', BLAU), ('g', GRAU)):
        m += (f'<marker id="a{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">'
              f'<path d="M0,0 L10,5 L0,10 Z" fill="{c}"/></marker>')
    return f'<defs>{m}</defs>'

HULL = 'M-17,-6 C-6,-8 9,-7 18,0 C9,7 -6,8 -17,6 Z'

def boot(x, y, hdg, role, art='motor', wind=0, label=None, lpos=(0, -16), gross=1.0, sail=True, zweifel=False):
    c = COLR[role]
    rot = hdg - 90
    g = [f'<g transform="translate({x},{y}) rotate({rot}) scale({gross})">',
         f'<path d="{HULL}" fill="{c}" stroke="{INK}" stroke-width="1"/>']
    if art == 'motor':
        g.append('<rect x="-8" y="-3.2" width="8" height="6.4" fill="#fff" opacity=".85"/>')
    elif art == 'segel' and sail:
        rel = (wind - hdg) % 360          # Windeinfall relativ zum Bug
        ab = rel if rel <= 180 else 360 - rel
        ang = max(10, min(80, (ab - 30) * 0.6))
        side = -1 if rel < 180 else 1       # Wind von Stb -> Baum nach Bb (-y)
        if zweifel:
            side = 0
        a = math.radians(ang) * side
        bx, by = 5 - 26 * math.cos(a), 26 * math.sin(a)
        g.append(f'<line x1="5" y1="0" x2="{bx:.1f}" y2="{by:.1f}" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/>')
        g.append(f'<line x1="5" y1="0" x2="{bx:.1f}" y2="{by:.1f}" stroke="{c}" stroke-width="2.4" stroke-linecap="round"/>')
        g.append(f'<circle cx="5" cy="0" r="2" fill="#fff" stroke="{INK}" stroke-width=".8"/>')
    g.append('</g>')
    if label:
        g.append(f'<text x="{x + lpos[0]}" y="{y + lpos[1]}" text-anchor="middle" font-weight="bold" font-size="13" fill="{INK}">{label}</text>')
    return ''.join(g)

def bahn(d, role, dash=False, mk=True):
    c = COLR.get(role, role)
    k = {OR: 'o', INK: 'k', GRAU: 'g', BLAU: 'b'}[c]
    da = ' stroke-dasharray="5 4"' if dash else ''
    m = f' marker-end="url(#a{k})"' if mk else ''
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="1.6"{da}{m}/>'

def wind(x=228, y=14, hdg=180):
    # Pfeil in Windrichtung (Wind weht nach hdg)
    r = math.radians(hdg)
    x2, y2 = x + 28 * math.sin(r), y - 28 * math.cos(r)
    return (f'<line x1="{x}" y1="{y}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{BLAU}" stroke-width="2.5" marker-end="url(#ab)"/>'
            f'<text x="{x - 8}" y="{y + 12}" text-anchor="end" font-size="11" fill="{BLAU}" font-weight="bold">Wind</text>')

def legende():
    y = H - 12
    return (f'<line x1="0" y1="{H - 26}" x2="{W}" y2="{H - 26}" stroke="#e2e4e8" stroke-width="1"/>'
            f'<g transform="translate(14,{y - 4}) scale(.6)"><path d="{HULL}" fill="{OR}" stroke="{INK}" stroke-width="1.4"/></g>'
            f'<text x="28" y="{y}" font-size="10.5" fill="{INK}">ausweichpflichtig</text>'
            f'<g transform="translate(140,{y - 4}) scale(.6)"><path d="{HULL}" fill="{INK}" stroke="{INK}" stroke-width="1.4"/></g>'
            f'<text x="154" y="{y}" font-size="10.5" fill="{INK}">Kurshalter</text>')

def svg(name, body, leg=True):
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" {FONT}>' + defs()
         + f'<rect x="0" y="0" width="{W}" height="{H - 26}" fill="#f3f7fa"/>' + ''.join(body) + (legende() if leg else '') + '</svg>')
    (FIG / f'kvr-{name}.svg').write_text(s, encoding='utf-8')

# 1 Begegnung zweier Maschinenfahrzeuge (R14)
svg('begegnung', [
    bahn('M58,96 L100,96', GRAU, dash=True, mk=False),
    bahn('M58,96 C95,96 105,132 145,136 L170,136', 'aus'),
    bahn('M202,104 C165,104 155,68 115,64 L90,64', 'aus'),
    boot(38, 96, 90, 'aus', label='A'), boot(222, 104, 270, 'aus', label='B', lpos=(0, 24)),
    '<text x="130" y="186" text-anchor="middle" font-size="11" fill="#4a5462">beide nach Steuerbord, Bb an Bb</text>'])

# 2 Kreuzende Maschinenfahrzeuge (R15)
svg('kreuzen', [
    bahn('M175,132 L175,30', 'kurs'),
    bahn('M60,70 L140,70', GRAU, dash=True, mk=False),
    bahn('M60,70 C110,70 130,150 155,178 C170,195 205,192 240,176', 'aus'),
    boot(40, 70, 90, 'aus', label='A'), boot(175, 150, 0, 'kurs', label='B', lpos=(20, 6)),
    '<text x="12" y="190" font-size="11" fill="#4a5462">A hat B an Stb</text>'])

# 3 Ueberholen (R13)
def sektor(cx, cy, r, a0, a1):
    pts = [f'{cx},{cy}'] + [f'{cx + r * math.cos(math.radians(t)):.1f},{cy - r * math.sin(math.radians(t)):.1f}' for t in [a0 + (a1 - a0) * i / 30 for i in range(31)]]
    return f'<polygon points="{" ".join(pts)}" fill="{GELB}" fill-opacity=".2" stroke="{GELB}" stroke-width="1.2" stroke-dasharray="3 3"/>'
svg('ueberholen', [
    sektor(133, 110, 100, 180 - 67.5, 180 + 67.5),
    bahn('M168,110 L245,110', 'kurs'),
    bahn('M58,110 C95,110 105,72 150,72 L240,72', 'aus'),
    bahn('M58,110 C95,110 105,148 150,148 L240,148', 'aus', dash=True),
    boot(150, 110, 90, 'kurs', label='B', lpos=(0, -14)), boot(38, 110, 90, 'aus', label='A', lpos=(0, -14)),
    '<text x="250" y="182" text-anchor="end" font-size="10.5" fill="#4a5462">gelb: Sektor des Hecklichts von B</text>',
    '<text x="250" y="196" text-anchor="end" font-size="10.5" fill="#4a5462">(135°, mehr als 22,5° achterlicher als querab)</text>'])

# 4 Segler, Wind von verschiedenen Seiten (R12 a i)
svg('segler-bugs', [wind(),
    bahn('M188,138 L110,60', 'kurs'),
    bahn('M62,158 L112,108', GRAU, dash=True, mk=False),
    bahn('M62,158 C90,135 150,165 200,186 L240,194', 'aus'),
    boot(50, 170, 45, 'aus', 'segel', label='A', lpos=(-8, -16)), boot(200, 150, 315, 'kurs', 'segel', label='B', lpos=(18, -8)),
    '<text x="12" y="24" font-size="11" fill="#4a5462">A: Wind von Bb</text><text x="12" y="38" font-size="11" fill="#4a5462">B: Wind von Stb</text>'])

# 5 Gleicher Bug: Luv vor Lee (R12 a ii)
svg('luv-lee', [wind(),
    bahn('M78,140 L240,128', 'kurs'),
    bahn('M78,72 L130,90', GRAU, dash=True, mk=False),
    bahn('M78,72 C120,76 160,70 240,62', 'aus'),
    boot(58, 70, 100, 'aus', 'segel', label='A', lpos=(0, -16)), boot(58, 141, 87, 'kurs', 'segel', label='B', lpos=(0, 24)),
    '<text x="160" y="112" font-size="11" fill="#4a5462" text-anchor="middle">A in Luv, B in Lee</text>'])

# 6 Ueberholer in Lee (R13 vor R12)
svg('ueberholer-lee', [wind(),
    bahn('M168,80 L245,80', 'kurs'),
    bahn('M58,128 C120,130 170,150 245,150', 'aus'),
    boot(150, 80, 90, 'kurs', 'segel', label='B', lpos=(0, -16)), boot(38, 126, 88, 'aus', 'segel', label='A', lpos=(0, 26)),
    '<text x="12" y="186" font-size="11" fill="#4a5462">A ist schneller und überholt in Lee</text>'])

# 7 Maschinenfahrzeug gegenueber Segler (R18 a)
svg('motor-segler', [wind(),
    bahn('M58,80 L235,80', 'kurs'),
    bahn('M150,165 L150,140', 'aus', mk=False),
    f'<circle cx="168" cy="132" r="18" fill="none" stroke="{OR}" stroke-width="1.6" stroke-dasharray="4 3"/>',
    bahn('M150,124 L150,40', 'aus', dash=True),
    boot(38, 80, 90, 'kurs', 'segel', label='B', lpos=(0, -16)), boot(150, 180, 0, 'aus', label='A', lpos=(-18, 6)),
    '<text x="12" y="186" font-size="11" fill="#4a5462">auch wenn der Segler</text><text x="12" y="199" font-size="11" fill="#4a5462">von Bb kommt</text>'])

# 8 Manoevrierbehindert (Kabelleger) (R18)
svg('manoevrierbehindert', [
    bahn('M80,78 L240,78', 'kurs'),
    f'<path d="M20,82 C40,90 50,84 58,80" fill="none" stroke="{INK}" stroke-width="1.2" stroke-dasharray="2 2"/>',
    bahn('M150,165 L150,140', 'aus', mk=False),
    f'<circle cx="168" cy="132" r="18" fill="none" stroke="{OR}" stroke-width="1.6" stroke-dasharray="4 3"/>',
    bahn('M150,124 L150,40', 'aus', dash=True),
    boot(70, 78, 90, 'kurs', label='Kabelleger', lpos=(0, -18), gross=1.5),
    boot(150, 180, 0, 'aus', label='B', lpos=(-18, 6)),
    '<text x="12" y="186" font-size="11" fill="#4a5462">auch wenn der Kabel-</text><text x="12" y="199" font-size="11" fill="#4a5462">leger von Bb kommt</text>'])

# 9 Engstelle (R9)
svg('engstelle', [
    f'<path d="M0,0 L260,0 L260,34 C200,40 120,30 60,38 C30,42 10,36 0,38 Z" fill="{GELB}" fill-opacity=".35" stroke="{INK}" stroke-width="1"/>',
    f'<path d="M0,204 L260,204 L260,166 C200,160 120,172 60,164 C30,160 10,168 0,166 Z" fill="{GELB}" fill-opacity=".35" stroke="{INK}" stroke-width="1"/>',
    f'<line x1="0" y1="102" x2="260" y2="102" stroke="{GRAU}" stroke-dasharray="6 5"/>',
    bahn('M150,70 L20,70', 'kurs'),
    bahn('M60,148 L240,148', 'aus'),
    boot(196, 70, 270, 'kurs', label='Großschiff', lpos=(-120, -10), gross=2.6),
    boot(42, 148, 90, 'aus', 'segel', wind=0, label='Yacht', lpos=(0, -14)),
    '<text x="130" y="119" text-anchor="middle" font-size="10.5" fill="#4a5462">jeder hält sich an seine Stb-Seite</text>'])

# 10 Zweifelsregel (R12 a iii)
svg('zweifel', [wind(),
    bahn('M150,110 L150,196', 'kurs'),
    bahn('M70,152 L118,124', GRAU, dash=True, mk=False),
    bahn('M70,152 C96,118 118,62 150,52 L192,42', 'aus'),
    boot(150, 92, 180, 'kurs', 'segel', zweifel=True, label='B ?', lpos=(28, 2)),
    boot(56, 160, 60, 'aus', 'segel', label='A', lpos=(-14, -10)),
    '<text x="12" y="24" font-size="11" fill="#4a5462">A: Wind von Bb</text><text x="12" y="38" font-size="11" fill="#4a5462">B: Bug unklar</text>'])
print('ok')
