from base import *
VW, VH = 820, 356
X0, X1, Y0, Y1 = 78, 800, 292, 50   # Plotfläche: Y0 = 0 m, Y1 = 1,0 m
def X(t): return X0 + (X1 - X0) * t / 72
def Yv(h): return Y0 + (Y1 - Y0) * h / 1.0
def h(t):
    return 0.47 + 0.17 * math.cos(2*math.pi*(t - 4.5)/12.42) + 0.16 * math.cos(2*math.pi*(t - 7.0)/23.93) + 0.02*math.cos(2*math.pi*(t-1)/12.0)
s = ''
# Raster
for i in range(0, 6):
    y = Yv(i*0.2)
    s += f'<line x1="{X0}" y1="{y:.1f}" x2="{X1}" y2="{y:.1f}" stroke="{LINE}" stroke-width="1"/>'
    s += txt(X0 - 8, y + 4.5, f'{i*0.2:.1f}'.replace('.', ','), 12.5, 400, INK2, 'end')
for hh in range(0, 73, 3):
    x = X(hh)
    major = hh % 24 == 0
    s += f'<line x1="{x:.1f}" y1="{Y1}" x2="{x:.1f}" y2="{Y0}" stroke="{INK2 if major else LINE}" stroke-width="{1.2 if major else 1}"/>'
    if hh % 6 == 0:
        s += txt(x, Y0 + 17, f'{hh % 24:02d}', 12, 400, INK2, 'middle')
for d in range(3):
    s += txt(X(12 + 24*d), Y0 + 36, f'{d+1}. Tag', 13, 700, INK, 'middle')
# Kartennull
s += f'<line x1="{X0}" y1="{Y0}" x2="{X1}" y2="{Y0}" stroke="{ROT}" stroke-width="1.8"/>'
s += txt(X1 - 6, Y0 - 6, 'Kartennull', 12.5, 700, ROT, 'end')
# Kurve
N = 720
pts_ = [(X(72*i/N), Yv(h(72*i/N))) for i in range(N+1)]
s += '<path d="M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts_) + f'" fill="none" stroke="{BLAU}" stroke-width="2.6" stroke-linejoin="round"/>'
# Extrema
ts = [72*i/N for i in range(N+1)]; hs = [h(t) for t in ts]
for i in range(1, N):
    if hs[i] > hs[i-1] and hs[i] >= hs[i+1]: kind = 'HW'
    elif hs[i] < hs[i-1] and hs[i] <= hs[i+1]: kind = 'NW'
    else: continue
    t, v = ts[i], hs[i]; x, y = X(t), Yv(v)
    if t < 1.5 or t > 70.5: continue
    tt = t % 24; zeit = f'{int(tt):02d}:{int(round((tt % 1)*60)) % 60:02d}'
    col = OR if kind == 'HW' else BLAU
    s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4" fill="{col}" stroke="#fff" stroke-width="1.2"/>'
    hv = f'{v:.2f}'.replace('.', ',') + ' m'
    if kind == 'HW':
        s += txt(x, y - 22, f'HW {zeit}', 12, 700, OR, 'middle', True) + txt(x, y - 9, hv, 12, 400, INK, 'middle', True)
    else:
        s += txt(x, y + 20, f'NW {zeit}', 12, 700, BLAU, 'middle', True) + txt(x, y + 33, hv, 12, 400, INK, 'middle', True)
    print(kind, round(t, 2), round(v, 3))
# Achsentitel
s += txt(18, (Y0 + Y1)/2, 'Wasserstand über Kartennull in m', 12.5, 600, INK, 'middle', extra=f' transform="rotate(-90 18 {(Y0+Y1)/2})"')
s += txt((X0 + X1)/2, VH - 6, 'Zeit in MEZ (Uhr)', 12.5, 600, INK, 'middle')
s += f'<rect x="{X1-232}" y="10" width="232" height="26" rx="4" fill="#fff" stroke="{OR}" stroke-width="1.5"/>' + txt(X1-116, 28, 'schematisch, kein bestimmter Ort', 12.5, 700, OR, 'middle')
save('wetter-tidenkurve.svg', VW, VH, s, width=640)
