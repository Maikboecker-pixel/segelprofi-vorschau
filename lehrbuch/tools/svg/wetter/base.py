import math, numpy as np, pathlib
FIG = pathlib.Path('/home/user/segelprofi-vorschau/lehrbuch/fig')
OR, INK, INK2, MUT, LINE, BLAU, ROT, GRUEN = '#ef7c00','#1d2530','#4a5462','#7a828d','#e2e4e8','#2c5877','#c8312b','#2f7d4f'
WASSER, LAND, LANDS = '#e3eef5', '#f7f5f1', '#c9c2b4'
FONT = "'SP Inter', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif"

LON0, LON1, LAT0, LAT1 = 12.0, 19.6, 41.75, 46.2
K = 600 / ((LON1 - LON0) * math.cos(math.radians(44)))
W = 600; H = round((LAT1 - LAT0) * K)
def P(lon, lat):
    return ((lon - LON0) * K * math.cos(math.radians(44)), (LAT1 - lat) * K)

SEA = [(11.0,40.5),(15.0,40.5),(16.5,41.5),(15.92,41.63),(16.05,41.70),(16.18,41.82),(16.18,41.88),(15.88,41.93),(15.4,41.92),(15.0,42.0),
 (14.72,42.12),(14.41,42.35),(14.21,42.46),(13.97,42.75),(13.89,42.95),(13.8,43.18),(13.73,43.31),(13.62,43.55),(13.50,43.62),(13.22,43.72),
 (13.02,43.84),(12.91,43.92),(12.74,43.97),(12.57,44.07),(12.40,44.20),(12.28,44.45),(12.25,44.70),(12.42,44.85),(12.55,44.95),(12.42,45.05),(12.28,45.22),
 (12.38,45.40),(12.65,45.50),(12.88,45.60),(13.10,45.66),(13.38,45.68),(13.55,45.78),(13.62,45.77),(13.76,45.65),(13.75,45.60),(13.73,45.55),
 (13.57,45.53),(13.49,45.49),(13.52,45.43),(13.56,45.32),(13.59,45.23),(13.63,45.08),(13.80,44.93),(13.84,44.87),(13.91,44.76),(13.94,44.82),
 (14.05,44.92),(14.08,45.03),(14.16,45.08),(14.20,45.15),(14.25,45.20),(14.31,45.34),(14.44,45.33),(14.53,45.30),(14.57,45.27),(14.69,45.17),
 (14.79,45.12),(14.90,44.99),(14.90,44.70),(15.07,44.53),(15.25,44.38),(15.44,44.29),(15.53,44.23),(15.35,44.20),(15.18,44.24),(15.23,44.12),
 (15.44,43.94),(15.67,43.82),(15.78,43.76),(15.89,43.72),(15.92,43.58),(15.97,43.53),(16.25,43.51),(16.44,43.50),(16.69,43.44),(17.02,43.29),
 (17.35,43.10),(17.43,43.05),(17.62,42.92),(17.70,42.84),(17.89,42.78),(18.09,42.65),(18.22,42.58),(18.43,42.45),(18.53,42.45),(18.70,42.38),
 (18.84,42.28),(18.94,42.20),(19.09,42.09),(19.21,41.92),(19.40,41.85),(19.50,41.60),(19.45,41.30),(20.5,41.0),(20.5,40.0),(11.0,40.0)]
ISL = [((14.45,45.22),(14.78,44.98),.11),((14.33,45.17),(14.40,44.85),.07),((14.40,44.85),(14.48,44.52),.06),((14.68,44.83),(14.85,44.70),.06),
 ((14.72,44.66),(15.30,44.30),.06),((14.85,44.10),(15.22,43.88),.045),((15.07,44.17),(15.45,43.90),.05),((15.25,43.82),(15.42,43.74),.035),
 ((16.35,43.38),(16.92,43.30),.10),((16.35,43.18),(17.20,43.12),.06),((16.18,43.39),(16.38,43.36),.04),((16.05,43.05),(16.25,43.05),.06),
 ((16.65,42.96),(17.20,42.93),.06),((16.80,42.76),(16.95,42.74),.045),((17.30,42.80),(17.75,42.70),.05),((17.0,42.98),(17.68,42.86),.07)]

def pts(seq):
    return ' '.join(f'{x:.1f},{y:.1f}' for x, y in (P(*p) for p in seq))

def capsule(a, b, w):
    (x0, y0), (x1, y1) = P(*a), P(*b)
    r = w * K / 2
    ang = math.degrees(math.atan2(y1 - y0, x1 - x0)); L = math.hypot(x1 - x0, y1 - y0)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    return f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{L/2 + r:.1f}" ry="{r:.1f}" transform="rotate({ang:.1f} {cx:.1f} {cy:.1f})"/>'

def basemap(seafill=WASSER):
    s = f'<defs><clipPath id="rahmen"><rect x="0" y="0" width="{W}" height="{H}"/></clipPath></defs>'
    s += f'<g clip-path="url(#rahmen)"><rect x="0" y="0" width="{W}" height="{H}" fill="{LAND}"/>'
    s += f'<polygon points="{pts(SEA)}" fill="{seafill}" stroke="{LANDS}" stroke-width="1" stroke-linejoin="round"/>'
    s += f'<g fill="{LAND}" stroke="{LANDS}" stroke-width="1">' + ''.join(capsule(*i) for i in ISL) + '</g></g>'
    return s

def frame():
    return f'<rect x="0.5" y="0.5" width="{W-1}" height="{H-1}" fill="none" stroke="{MUT}" stroke-width="1"/>'

def txt(x, y, t, size=12, weight=400, fill=INK, anchor='start', halo=False, extra=''):
    h = ' stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"' if halo else ''
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}{extra}>{t}</text>'

def arrow(x0, y0, x1, y1, col, sw=2, head=9, hw=None):
    hw = hw or head * 0.6
    a = math.atan2(y1 - y0, x1 - x0); c, s_ = math.cos(a), math.sin(a)
    bx, by = x1 - head * c, y1 - head * s_
    return (f'<line x1="{x0:.1f}" y1="{y0:.1f}" x2="{bx:.1f}" y2="{by:.1f}" stroke="{col}" stroke-width="{sw}" stroke-linecap="round"/>'
            f'<polygon points="{x1:.1f},{y1:.1f} {bx - hw*s_:.1f},{by + hw*c:.1f} {bx + hw*s_:.1f},{by - hw*c:.1f}" fill="{col}"/>')

def save(name, w, h, body, width=None):
    width = width or w
    height = round(h * width / w)
    (FIG / name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{width}" height="{height}" font-family="{FONT}">{body}</svg>\n', encoding='utf-8')
