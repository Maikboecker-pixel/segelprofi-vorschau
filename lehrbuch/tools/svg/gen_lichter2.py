import math, pathlib
FIG = pathlib.Path('/home/user/segelprofi-vorschau/lehrbuch/fig')
INK='#1d2530'; ROT='#c8312b'; GRUEN='#2f7d4f'; GELB='#f2b705'; BLAU='#2c5877'; HULL='#e4e7ec'
FONT='font-family="Liberation Sans, Helvetica, Arial, sans-serif"'
def pt(cx,cy,r,a):
    a=math.radians(a); return cx+r*math.sin(a), cy-r*math.cos(a)
def wedge(cx,cy,r,a0,a1,fill,op=.45,stroke=None,dash=''):
    x0,y0=pt(cx,cy,r,a0); x1,y1=pt(cx,cy,r,a1); large=1 if (a1-a0)%360>180 else 0
    st=f' stroke="{stroke}" stroke-width="1.2"{dash}' if stroke else ''
    return f'<path d="M{cx},{cy} L{x0:.1f},{y0:.1f} A{r},{r} 0 {large} 1 {x1:.1f},{y1:.1f} Z" fill="{fill}" fill-opacity="{op}"{st}/>'
# --- Sektoren-Draufsicht ---
W,H=600,420; cx=300
by=105; sy=320; hw=30
o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" {FONT} font-size="14" fill="{INK}">']
mast=(cx,175); sb=(cx+23,150); bb=(cx-23,150); hk=(cx,sy-2)
o.append(wedge(*mast,150,-112.5,112.5,'#fff3c4',.9,INK,' stroke-dasharray="4 3"'))
o.append(wedge(*hk,88,112.5,247.5,'#fff3c4',.9,INK,' stroke-dasharray="4 3"'))
o.append(wedge(*sb,110,0,112.5,GRUEN,.45,GRUEN))
o.append(wedge(*bb,110,-112.5,0,ROT,.45,ROT))
o.append(f'<path d="M{cx},{by} C{cx+hw+8},{by+50} {cx+hw},{sy-60} {cx+hw-6},{sy} L{cx-hw+6},{sy} C{cx-hw},{sy-60} {cx-hw-8},{by+50} {cx},{by} Z" fill="{HULL}" stroke="{INK}" stroke-width="1.5"/>')
o.append(f'<line x1="{cx}" y1="22" x2="{cx}" y2="{H-6}" stroke="{INK}" stroke-width="1" stroke-dasharray="2 4"/>')
o.append(f'<line x1="{cx-200}" y1="{mast[1]}" x2="{cx+200}" y2="{mast[1]}" stroke="{INK}" stroke-width="1" stroke-dasharray="2 4"/>')
o.append(f'<text x="{cx+206}" y="{mast[1]+5}">querab</text><text x="{cx-206}" y="{mast[1]+5}" text-anchor="end">querab</text>')
o.append(f'<text x="{cx}" y="16" text-anchor="middle" font-weight="bold">voraus</text>')
for p,c in ((mast,'#fff'),(hk,'#fff'),(sb,GRUEN),(bb,ROT)):
    o.append(f'<circle cx="{p[0]}" cy="{p[1]}" r="6" fill="{c}" stroke="{INK}" stroke-width="1.3"/>')
o.append(f'<text x="{cx+150}" y="250" font-size="13">22,5° achterlicher</text><text x="{cx+150}" y="266" font-size="13">als querab</text>')
o.append(f'<text x="{cx-150}" y="250" font-size="13" text-anchor="end">22,5° achterlicher</text><text x="{cx-150}" y="266" font-size="13" text-anchor="end">als querab</text>')
o.append(f'<text x="{W-10}" y="40" text-anchor="end" font-weight="bold" fill="{GRUEN}">Steuerbord-Seitenlicht</text><text x="{W-10}" y="57" text-anchor="end" fill="{GRUEN}">grün, 112,5°</text>')
o.append(f'<text x="10" y="40" font-weight="bold" fill="{ROT}">Backbord-Seitenlicht</text><text x="10" y="57" fill="{ROT}">rot, 112,5°</text>')
o.append(f'<text x="{W-10}" y="330" text-anchor="end" font-weight="bold">Topplicht</text><text x="{W-10}" y="347" text-anchor="end">weiß, 225° nach vorn</text>')
o.append(f'<line x1="{W-150}" y1="326" x2="{cx+8}" y2="{mast[1]+6}" stroke="{INK}" stroke-width="1"/>')
o.append(f'<text x="10" y="345" font-weight="bold">Hecklicht</text><text x="10" y="362">weiß, 135° nach achtern</text><text x="10" y="379">Schlepplicht: gelb, ebenso</text>')
o.append(f'<line x1="170" y1="356" x2="{cx-8}" y2="{hk[1]+2}" stroke="{INK}" stroke-width="1"/>')
o.append(f'<text x="{W-10}" y="395" text-anchor="end" font-size="13">Rundumlicht: 360°</text>')
o.append('</svg>')
(FIG/'lichter-sektoren.svg').write_text('\n'.join(o),encoding='utf-8')

# --- Tagzeichen ---
def ball(x,y,r=11): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}"/>'
def kegel(x,y,up=True,d=22):
    h=d; 
    return (f'<polygon points="{x},{y-h/2} {x+d/2},{y+h/2} {x-d/2},{y+h/2}" fill="{INK}"/>' if up else
            f'<polygon points="{x},{y+h/2} {x+d/2},{y-h/2} {x-d/2},{y-h/2}" fill="{INK}"/>')
def raute(x,y,d=22): return f'<polygon points="{x},{y-d} {x+d/2},{y} {x},{y+d} {x-d/2},{y}" fill="{INK}"/>'
def zyl(x,y,d=22): return f'<rect x="{x-d/2}" y="{y-d}" width="{d}" height="{2*d}" fill="{INK}"/>'
def tile(name, body, rah=False):
    o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 128" width="120" height="128">',
       f'<line x1="60" y1="4" x2="60" y2="124" stroke="#b9c0c9" stroke-width="2"/>']
    if rah: o.append(f'<line x1="22" y1="62" x2="98" y2="62" stroke="#b9c0c9" stroke-width="2"/>')
    o+=body; o.append('</svg>')
    (FIG/f'lichter-tag-{name}.svg').write_text('\n'.join(o),encoding='utf-8')
tile('kegel-unten',[kegel(60,40,up=False)])
tile('ball',[ball(60,40)])
tile('zwei-baelle',[ball(60,40),ball(60,76)])
tile('ball-raute-ball',[ball(60,22),raute(60,64),ball(60,106)])
tile('drei-baelle',[ball(60,24),ball(60,58),ball(60,92)])
tile('doppelkegel',[kegel(60,40,up=False),kegel(60,62,up=True)])
tile('fanggeraet',[kegel(60,40,up=False),kegel(60,62,up=True),
     f'<line x1="60" y1="96" x2="100" y2="96" stroke="#b9c0c9" stroke-width="2"/>',kegel(100,110,up=True)])
tile('raute',[raute(60,50)])
tile('zylinder',[zyl(60,50)])
tile('minen',[ball(60,30),ball(26,78),ball(94,78)],rah=True)
print('ok')
