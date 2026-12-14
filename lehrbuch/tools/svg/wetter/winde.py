from base import *
body = basemap()
def big(lon0, lat0, lon1, lat1, col):
    x0, y0 = P(lon0, lat0); x1, y1 = P(lon1, lat1)
    return arrow(x0, y0, x1, y1, col, sw=6, head=17, hw=11)
GELB = '#f2b705'
winds = [
 (15.62, 45.10, 15.00, 44.62, BLAU, 'Bora', '(NO)', (15.70, 45.12, 'start')),
 (16.95, 43.80, 16.35, 43.33, BLAU, 'Bora', '(NO)', (17.02, 43.82, 'start')),
 (17.05, 42.55, 17.05, 41.92, INK, 'Tramontana', '(N)', (16.95, 42.30, 'end')),
 (18.75, 41.88, 17.95, 42.36, ROT, 'Jugo', '(SO)', (18.80, 41.98, 'start')),
 (14.00, 44.42, 13.05, 44.42, GRUEN, 'Levante', '(O)', (13.50, 44.25, 'middle2')),
 (14.55, 43.65, 15.30, 43.08, OR, 'Maestral', '(NW)', (14.50, 43.70, 'end')),
 (12.80, 44.98, 13.45, 45.30, INK2, 'Nevera', '(W bis SW)', (12.95, 44.80, 'middle2')),
]
for lon0, lat0, lon1, lat1, col, name, rich, (llon, llat, anc) in winds:
    body += big(lon0, lat0, lon1, lat1, col)
for lon0, lat0, lon1, lat1, col, name, rich, (llon, llat, anc) in winds:
    x, y = P(llon, llat)
    if anc == 'middle2': anc = 'middle'
    body += txt(x, y, name, 13, 700, col if col != MUT else INK2, anc, True) + txt(x, y + 14, rich, 11.5, 400, INK, anc, True)
for (lon, lat, t) in [(13.25, 42.95, 'ITALIEN'), (14.6, 46.08, 'SLOWENIEN'), (15.95, 44.45, 'KROATIEN'), (18.0, 44.22, 'BOSNIEN UND'), (18.0, 44.06, 'HERZEGOWINA'), (19.25, 42.62, 'MONTE-'), (19.25, 42.47, 'NEGRO')]:
    x, y = P(lon, lat); body += txt(x, y, t, 11, 600, MUT, 'middle', True, ' letter-spacing="1.2"')
x, y = P(14.7, 42.7); body += txt(x, y, 'Adria', 15, 400, BLAU, 'middle', True, ' font-style="italic"')
# Orte
for (lon, lat, t, a, dx, dy) in [(14.44, 45.33, 'Rijeka', 'start', 5, -5), (15.23, 44.12, 'Zadar', 'end', -5, -3), (16.44, 43.50, 'Split', 'start', 6, 12), (18.09, 42.65, 'Dubrovnik', 'start', 5, -4), (13.50, 43.62, 'Ancona', 'end', -6, 4), (12.33, 45.44, 'Venedig', 'start', 6, 4)]:
    x, y = P(lon, lat); body += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.6" fill="{INK}"/>' + txt(x + dx, y + dy, t, 11, 400, INK, a, True)
# Windrose
cx, cy, r = 486, 102, 30
names = [('Tramontana', 'N', INK), ('Bora', 'NO', BLAU), ('Levante', 'O', GRUEN), ('Jugo', 'SO', ROT), ('Oštro', 'S', INK2), ('Lebić', 'SW', INK2), ('Pulenat', 'W', INK2), ('Maestral', 'NW', OR)]
body += f'<rect x="{cx-110}" y="{cy-80}" width="220" height="160" rx="6" fill="#fff" fill-opacity="0.92" stroke="{LINE}"/>'
body += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK2}" stroke-width="1"/>'
for i, (nm, d, col) in enumerate(names):
    a = math.radians(i * 45)
    sx, sy = math.sin(a), -math.cos(a)
    L = r if i % 2 == 0 else r * 0.72
    w = 6 if i % 2 == 0 else 4.5
    # Strahl als schmale Raute
    tip = (cx + sx * L, cy + sy * L); l = (cx - sy * w, cy + sx * w); rr = (cx + sy * w, cy - sx * w)
    body += f'<polygon points="{tip[0]:.1f},{tip[1]:.1f} {l[0]:.1f},{l[1]:.1f} {cx},{cy} " fill="{INK}"/><polygon points="{tip[0]:.1f},{tip[1]:.1f} {rr[0]:.1f},{rr[1]:.1f} {cx},{cy}" fill="#fff" stroke="{INK}" stroke-width="0.8"/>'
    dr = r + 11
    body += txt(cx + sx * dr, cy + sy * dr + 4, d, 10.5, 700, INK, 'middle')
    nr = (r + 30 if i % 4 else r + 27) + (8 if i in (2, 6) else 0)
    nx, ny = cx + sx * nr, cy + sy * nr + 4
    anc = 'middle' if abs(sx) < 0.3 else ('start' if sx > 0 else 'end')
    if anc != 'middle': nx -= sx * 12
    body += txt(nx, ny, nm, 11, 600, col, anc)
body += frame()
save('wetter-windrichtungen-adria.svg', W, H, body, width=560)
