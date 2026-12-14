from base import *
VW, VH = 840, 380
Y_HW, Y_WS, Y_NW, Y_KN, Y_BH = 120, 140, 172, 190, 150   # Hochwasser, Wasserstand jetzt, Niedrigwasser, Kartennull, Bezug Höhen
Y_GR = 300  # Meeresgrund unter dem Boot
QX = 170    # Kaimauer
s = ''
# Wasser (bis Wasserstand jetzt)
s += f'<rect x="{QX}" y="{Y_WS}" width="{VW-QX}" height="{VH-Y_WS}" fill="{WASSER}"/>'
# Meeresgrund
grund = f'M{QX},262 C230,280 260,{Y_GR} 320,{Y_GR} L{VW},{Y_GR} L{VW},{VH} L{QX},{VH} Z'
s += f'<path d="{grund}" fill="#e6dcc6" stroke="#b9ab8c" stroke-width="1.5"/>'
# Land mit Hügel und Kai
land = f'M0,{VH} L0,78 C30,62 60,52 90,56 C115,60 130,80 140,100 L{QX},100 L{QX},{VH} Z'
s += f'<path d="{land}" fill="#efe7d6" stroke="#b9ab8c" stroke-width="1.5"/>'
# Leuchtturm
lx = 70
s += f'<rect x="{lx-7}" y="22" width="14" height="36" fill="#fff" stroke="{INK}" stroke-width="1.5"/><rect x="{lx-7}" y="34" width="14" height="8" fill="{ROT}"/>'
s += f'<path d="M{lx-9},22 L{lx},12 L{lx+9},22 Z" fill="{INK}"/><circle cx="{lx}" cy="17" r="2.6" fill="{GELB}"/>' if False else f'<path d="M{lx-9},22 L{lx},12 L{lx+9},22 Z" fill="{INK}"/><circle cx="{lx}" cy="27.5" r="3" fill="#f2b705" stroke="{INK}" stroke-width="0.8"/>'
# Bezugsniveau der Höhen an Land
s += f'<line x1="0" y1="{Y_BH}" x2="{QX}" y2="{Y_BH}" stroke="{GRUEN}" stroke-width="1.5" stroke-dasharray="2 3"/>'
s += arrow(108, Y_BH, 108, 30, GRUEN, 1.5, 8, 4) + arrow(108, 30, 108, Y_BH, GRUEN, 1.5, 8, 4)
s += f'<line x1="{lx+3}" y1="27.5" x2="112" y2="27.5" stroke="{GRUEN}" stroke-width="1" stroke-dasharray="2 2"/>'
s += txt(102, 100, 'Feuerhöhe', 13.5, 700, GRUEN, 'end', True)
s += txt(8, Y_BH + 20, 'Bezugsniveau der Höhen', 12.5, 600, GRUEN) + txt(8, Y_BH + 34, '(Titelfeld der Seekarte)', 12.5, 400, GRUEN)
s += txt(40, 330, 'Land', 15, 700, INK2, 'middle')
# Niveaulinien
s += f'<line x1="{QX}" y1="{Y_HW}" x2="{VW}" y2="{Y_HW}" stroke="{INK2}" stroke-width="1.2" stroke-dasharray="7 4"/>'
s += f'<line x1="{QX}" y1="{Y_NW}" x2="{VW}" y2="{Y_NW}" stroke="{INK2}" stroke-width="1.2" stroke-dasharray="7 4"/>'
s += f'<line x1="{QX}" y1="{Y_WS}" x2="{VW}" y2="{Y_WS}" stroke="{BLAU}" stroke-width="2"/>'
s += f'<line x1="{QX}" y1="{Y_KN}" x2="{VW}" y2="{Y_KN}" stroke="{ROT}" stroke-width="2" stroke-dasharray="10 4"/>'
s += txt(206, Y_HW - 5, 'Hochwasser (HW)', 13, 600, INK2)
s += txt(206, Y_WS - 5, 'Wasserstand jetzt', 13, 700, BLAU)
s += txt(206, Y_NW - 5, 'Niedrigwasser (NW)', 13, 600, INK2)
s += txt(206, Y_KN + 15, 'Kartennull (hidrografska nula)', 13.5, 700, ROT)
# Pegel
px = QX + 10
s += f'<rect x="{px-5}" y="86" width="10" height="190" fill="#fff" stroke="{INK}" stroke-width="1.2"/>'
for i, yy in enumerate(range(86, 276, 10)):
    if i % 2 == 0: s += f'<rect x="{px-5}" y="{yy}" width="5" height="10" fill="{INK}"/>'
    else: s += f'<rect x="{px}" y="{yy}" width="5" height="10" fill="{INK}"/>'
s += txt(px, 80, 'Pegel', 13.5, 700, INK, 'middle', True)
# Boot
bx = 505
hull = f'M{bx-110},{Y_WS-16} L{bx+110},{Y_WS-16} C{bx+100},{Y_WS+2} {bx+80},{Y_WS+14} {bx+40},{Y_WS+16} L{bx-80},{Y_WS+16} C{bx-100},{Y_WS+10} {bx-108},{Y_WS-2} {bx-110},{Y_WS-16} Z'
keel = f'M{bx-18},{Y_WS+15} L{bx+12},{Y_WS+15} L{bx+4},{Y_WS+78} L{bx-14},{Y_WS+78} Z'
rudder = f'M{bx-78},{Y_WS+12} L{bx-66},{Y_WS+12} L{bx-70},{Y_WS+42} L{bx-80},{Y_WS+40} Z'
s += f'<path d="{keel}" fill="{INK}"/><path d="{rudder}" fill="{INK}"/><path d="{hull}" fill="#fff" stroke="{INK}" stroke-width="1.5"/>'
s += f'<rect x="{bx-50}" y="{Y_WS-26}" width="70" height="10" rx="3" fill="#fff" stroke="{INK}" stroke-width="1.2"/>'
s += f'<line x1="{bx+5}" y1="{Y_WS-16}" x2="{bx+5}" y2="12" stroke="{INK}" stroke-width="2"/>'
s += f'<path d="M{bx+1},18 L{bx+1},{Y_WS-34} L{bx-80},{Y_WS-34} Z" fill="#fff" stroke="{INK2}" stroke-width="1.2"/>'
s += f'<path d="M{bx+9},22 L{bx+9},{Y_WS-24} L{bx+96},{Y_WS-24} Z" fill="#fff" stroke="{INK2}" stroke-width="1.2"/>'
s += f'<line x1="{bx+5}" y1="12" x2="{bx+108}" y2="{Y_WS-16}" stroke="{INK2}" stroke-width="0.8"/>'
KIEL = Y_WS + 78
# Maßpfeile
def mass(x, y0, y1, col, sw=1.6):
    return arrow(x, (y0+y1)/2, x, y0, col, sw, 8, 4) + arrow(x, (y0+y1)/2, x, y1, col, sw, 8, 4) + \
        f'<line x1="{x-6}" y1="{y0}" x2="{x+6}" y2="{y0}" stroke="{col}" stroke-width="1.2"/><line x1="{x-6}" y1="{y1}" x2="{x+6}" y2="{y1}" stroke="{col}" stroke-width="1.2"/>'
# Tiefgang und Wasser unterm Kiel (links vom Kiel)
s += f'<line x1="{bx+4}" y1="{KIEL}" x2="{bx+50}" y2="{KIEL}" stroke="{INK}" stroke-width="0.8" stroke-dasharray="3 2"/>'
s += mass(bx + 42, Y_WS, KIEL, INK)
s += txt(bx + 50, Y_WS + 38, 'Tiefgang', 13.5, 700, INK, 'start', True)
s += mass(bx + 42, KIEL, Y_GR, OR)
s += txt(bx + 50, KIEL + 34, 'Wasser', 13.5, 700, OR, 'start', True) + txt(bx + 50, KIEL + 49, 'unterm Kiel', 13.5, 700, OR, 'start', True)
# Höhe der Gezeit, Kartentiefe, Wassertiefe (rechts)
x1 = 668
s += mass(x1, Y_WS, Y_KN, BLAU)
s += txt(x1 + 10, Y_WS + 22, 'Höhe der Gezeit', 13.5, 700, BLAU, 'start', True)
s += mass(x1, Y_KN, Y_GR, ROT)
s += txt(x1 + 10, Y_KN + 45, 'Kartentiefe', 13.5, 700, ROT, 'start', True) + txt(x1 + 10, Y_KN + 59, '(in der Seekarte)', 12.5, 400, INK, 'start', True)
x2 = 800
s += mass(x2, Y_WS, Y_GR, INK, 2)
s += txt(x2 - 8, Y_GR - 22, 'tatsächliche', 13.5, 700, INK, 'end', True) + txt(x2 - 8, Y_GR - 8, 'Wassertiefe', 13.5, 700, INK, 'end', True)
# Tidenhub
x3 = 340
s += mass(x3, Y_HW, Y_NW, INK2, 1.3)
s += txt(x3 + 6, Y_HW - 5, 'Tidenhub', 13, 600, INK2)
s += txt(560, 340, 'Meeresgrund', 14, 700, '#8a7b5c', 'middle')
s += txt(VW - 8, VH - 8, 'nicht maßstäblich', 12.5, 400, MUT, 'end')
s += f'<rect x="0.5" y="0.5" width="{VW-1}" height="{VH-1}" fill="none" stroke="{MUT}" stroke-width="1"/>'
save('wetter-gezeiten-pegel.svg', VW, VH, s, width=640)
