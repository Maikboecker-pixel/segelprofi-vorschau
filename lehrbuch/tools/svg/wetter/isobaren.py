from base import *
HX, HY = P(13.1, 42.55); TX, TY = P(14.5, 45.95)
def p(x, y):
    dh = np.hypot(x - HX, (y - HY) * 1.15); dt = np.hypot(x - TX, y - TY)
    return 1012 + 15 * np.exp(-(dh / 250) ** 2) - 21 * np.exp(-(dt / 160) ** 2)
step = 4
xs = np.arange(-40, W + 41, step); ys = np.arange(-40, H + 41, step)
X, Y = np.meshgrid(xs, ys); Z = p(X, Y)

def contour(lv):
    segs = []
    ny, nx = Z.shape
    for j in range(ny - 1):
        for i in range(nx - 1):
            c = [(xs[i], ys[j], Z[j, i]), (xs[i+1], ys[j], Z[j, i+1]), (xs[i+1], ys[j+1], Z[j+1, i+1]), (xs[i], ys[j+1], Z[j+1, i])]
            cr = []
            for k in range(4):
                (xa, ya, za), (xb, yb, zb) = c[k], c[(k+1) % 4]
                if (za - lv) * (zb - lv) < 0:
                    t = (lv - za) / (zb - za); cr.append((round(xa + t*(xb-xa), 3), round(ya + t*(yb-ya), 3)))
            if len(cr) == 2: segs.append(tuple(cr))
            elif len(cr) == 4: segs += [(cr[0], cr[1]), (cr[2], cr[3])]
    # verketten
    from collections import defaultdict
    adj = defaultdict(list)
    for a, b in segs: adj[a].append(b); adj[b].append(a)
    used = set(); lines = []
    for a, b in segs:
        if (a, b) in used or (b, a) in used: continue
        line = [a, b]; used.add((a, b))
        for direction in (0, 1):
            while True:
                end = line[-1]; nxt = None
                for n in adj[end]:
                    if (end, n) not in used and (n, end) not in used: nxt = n; break
                if nxt is None: break
                used.add((end, nxt)); line.append(nxt)
            line.reverse()
        lines.append(line)
    return lines

def smooth(line, n=2):
    for _ in range(n):
        out = [line[0]]
        for a, b in zip(line, line[1:]):
            out += [(0.75*a[0]+0.25*b[0], 0.75*a[1]+0.25*b[1]), (0.25*a[0]+0.75*b[0], 0.25*a[1]+0.75*b[1])]
        out.append(line[-1]); line = out
    return line

body = basemap()
body += '<g clip-path="url(#rahmen)">'
levels = list(range(995, 1030, 5))
# Label-Positionen: Punkt auf der Isobare, der einem Zielpunkt am nächsten liegt
targets = {995: (195, 20), 1000: (250, 135), 1005: (318, 168), 1010: (395, 200), 1015: (468, 250), 1020: (300, 395), 1025: (162, 345)}
labels = []
for lv in levels:
    for line in contour(lv):
        if len(line) < 6: continue
        line = smooth(line)
        d = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in line[::2] + [line[-1]])
        body += f'<path d="{d}" fill="none" stroke="{INK2}" stroke-width="1.5" stroke-linejoin="round"/>'
        cx, cy, dx_, dy_ = (TX, TY, 0.62, 0.78) if lv <= 1010 else (HX, HY, 0.88, -0.47)
        def score(q):
            vx, vy = q[0]-cx, q[1]-cy; pr = vx*dx_ + vy*dy_
            return abs(vx*dy_ - vy*dx_) if pr > 0 else 1e9
        k = min(range(len(line)), key=lambda i: score(line[i]))
        if score(line[k]) < 8 and 8 < line[k][0] < W-8 and 8 < line[k][1] < H-8:
            a = line[max(k-4, 0)]; b = line[min(k+4, len(line)-1)]
            ang = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0]))
            if ang > 90: ang -= 180
            if ang < -90: ang += 180
            labels.append((line[k][0], line[k][1], ang, lv))
# Windpfeile
dx = 1e-2
def wind(x, y):
    gx = (p(x+dx, y) - p(x-dx, y)) / (2*dx); gy = (p(x, y+dx) - p(x, y-dx)) / (2*dx)
    # Mathe-Koordinaten (y nach Norden): g_m = (gx, -gy)
    gmx, gmy = gx, -gy
    vg = (-gmy, gmx)            # k x grad p : Tief links
    n = math.hypot(*vg)
    if n == 0: return None
    vg = (vg[0]/n, vg[1]/n); inw = (-gmx/n, -gmy/n)
    al = math.radians(25)
    vx, vy = vg[0]*math.cos(al) + inw[0]*math.sin(al), vg[1]*math.cos(al) + inw[1]*math.sin(al)
    return vx, -vy, n
arr = ''
for (x, y) in [(95,60),(330,40),(380,120),(60,150),(190,190),(300,215),(560,240),(250,290),(170,265),(360,330),(470,380),(30,300),(200,360),(330,440),(150,460),(560,150),(470,150)]:
    w = wind(x, y)
    if not w: continue
    vx, vy, n = w
    L = max(16, min(46, n * 330))
    arr += arrow(x - vx*L/2, y - vy*L/2, x + vx*L/2, y + vy*L/2, BLAU, sw=2.4, head=9, hw=5.5)
body += arr
for x, y, ang, lv in labels:
    body += txt(x, y + 4, str(lv), size=11.5, weight=600, fill=INK, anchor='middle', halo=True, extra=f' transform="rotate({ang:.1f} {x:.1f} {y:.1f})"').replace('stroke-width="3"', 'stroke-width="4"')
body += txt(HX, HY + 14, 'H', size=40, weight=700, fill=BLAU, anchor='middle', halo=True)
body += txt(TX, TY + 14, 'T', size=40, weight=700, fill=ROT, anchor='middle', halo=True)
body += '</g>'
# Hinweise
body += txt(120, 135, 'enge Isobaren:', 12, 700, ROT, 'start', True) + txt(120, 150, 'viel Wind', 12, 700, ROT, 'start', True)
body += txt(470, 285, 'weite Isobaren:', 12, 700, BLAU, 'middle', True) + txt(470, 300, 'wenig Wind', 12, 700, BLAU, 'middle', True)
# Länder
for (lon, lat, t, a) in [(13.2, 42.9, 'ITALIEN', 'middle'), (15.45, 46.1, 'SLOWENIEN', 'middle'), (15.9, 44.75, 'KROATIEN', 'middle'), (17.9, 44.1, 'BOSNIEN UND', 'middle'), (17.9, 43.93, 'HERZEGOWINA', 'middle')]:
    x, y = P(lon, lat); body += txt(x, y, t, 11, 600, MUT, a, True, ' letter-spacing="1.5"')
x, y = P(15.75, 42.48); body += txt(x, y, 'Adria', 14, 400, BLAU, 'middle', True, ' font-style="italic"')
# Kennzeichnung Beispiel
body += f'<rect x="{W-150}" y="10" width="140" height="26" rx="4" fill="#fff" stroke="{OR}" stroke-width="1.5"/>' + txt(W-80, 28, 'Beispiel, ausgedacht', 12, 700, OR, 'middle')
# Legende
lx, ly = W - 248, H - 64
body += f'<rect x="{lx}" y="{ly}" width="236" height="54" rx="4" fill="#fff" fill-opacity="0.92" stroke="{LINE}"/>'
body += f'<line x1="{lx+10}" y1="{ly+18}" x2="{lx+40}" y2="{ly+18}" stroke="{INK2}" stroke-width="1.5"/>' + txt(lx+48, ly+22, 'Isobare, Abstand 5 hPa', 11.5)
body += arrow(lx+10, ly+40, lx+40, ly+40, BLAU, 2.4, 9, 5.5) + txt(lx+48, ly+44, 'Wind (Länge: Stärke)', 11.5)
body += frame()
save('wetter-isobarenkarte.svg', W, H, body, width=560)
print(W, H)
