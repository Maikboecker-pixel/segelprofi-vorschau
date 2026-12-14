INK='#1d2530'; ROT='#c8312b'; GRUEN='#2f7d4f'; ORANGE='#ef7c00'; BLAU='#2c5877'; MUTED='#7a828d'
W,H=400,520
o=[]
cid=[0]
def clip(path, rects):
    cid[0]+=1; i=f'h{cid[0]}'
    return f'<clipPath id="{i}"><path d="{path}"/></clipPath><g clip-path="url(#{i})">{rects}</g><path d="{path}" fill="none" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/>'
def wave(w):
    n=int(w/8); d=f'M{-n*4},0 '+''.join('q2,-2 4,0 q2,2 4,0 ' for _ in range(n))
    return f'<path d="{d}" fill="none" stroke="{BLAU}" stroke-width="1.5"/>'
def stumpf(x,y,s=0.75):
    p='M-20,0 L20,0 L17,-32 L-17,-32 Z'
    g=clip(p,f'<rect x="-20" y="-32" width="40" height="32" fill="{ROT}"/>')
    g+=f'<line x1="0" y1="-32" x2="0" y2="-38" stroke="{INK}" stroke-width="1.5"/><rect x="-8" y="-54" width="16" height="16" fill="{ROT}" stroke="{INK}" stroke-width="1.5"/>'
    g+=wave(44)
    return f'<g transform="translate({x},{y}) scale({s})">{g}</g>'
def spitz(x,y,s=0.75):
    p='M-22,0 L22,0 L3,-42 L-3,-42 Z'
    g=clip(p,f'<rect x="-22" y="-42" width="44" height="42" fill="{GRUEN}"/>')
    g+=f'<line x1="0" y1="-42" x2="0" y2="-48" stroke="{INK}" stroke-width="1.5"/><path d="M-9,-48 L9,-48 L0,-61 Z" fill="{GRUEN}" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/>'
    g+=wave(48)
    return f'<g transform="translate({x},{y}) scale({s})">{g}</g>'
def mitte(x,y,s=1.0):
    p='M-22,0 A22,22 0 0 1 22,0 Z'
    rects=''.join(f'<rect x="{-22+i*8.8:.1f}" y="-22" width="9.1" height="22" fill="{ROT if i%2==0 else "#ffffff"}"/>' for i in range(5))
    g=clip(p,rects)
    g+=f'<line x1="0" y1="-22" x2="0" y2="-28" stroke="{INK}" stroke-width="1.5"/><circle cx="0" cy="-35.5" r="7.5" fill="{ROT}" stroke="{INK}" stroke-width="1.5"/>'
    g+=wave(56)
    return f'<g transform="translate({x},{y}) scale({s})">{g}</g>'
def feuer(x,y,c):
    # kleiner Turm auf dem Molenkopf mit Lichtschein
    rays=''.join(f'<line x1="{x+dx*9:.1f}" y1="{y-20+dy*9:.1f}" x2="{x+dx*14:.1f}" y2="{y-20+dy*14:.1f}" stroke="{c}" stroke-width="1.5" stroke-linecap="round"/>' for dx,dy in [(-1,0),(1,0),(-.7,-.7),(.7,-.7),(0,-1)])
    return (f'<circle cx="{x}" cy="{y-20}" r="9" fill="{c}" fill-opacity="0.18"/>'
            f'<rect x="{x-4}" y="{y-16}" width="8" height="14" fill="{c}" stroke="{INK}" stroke-width="1.2"/>'
            f'<circle cx="{x}" cy="{y-20}" r="4" fill="{c}" stroke="{INK}" stroke-width="1.2"/>'+rays)
def text(x,y,t,anchor='start',size=13,weight='normal',fill=INK):
    w='' if weight=='normal' else f' font-weight="{weight}"'
    a='' if anchor=='start' else f' text-anchor="{anchor}"'
    f='' if fill==INK else f' fill="{fill}"'
    sz='' if size==13 else f' font-size="{size}"'
    return f'<text x="{x}" y="{y}"{a}{sz}{w}{f}>{t}</text>'

o.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="\'SP Inter\', Inter, Helvetica, Arial, sans-serif" font-size="13" fill="{INK}">')
# Land
o.append(f'<rect x="0" y="0" width="{W}" height="{H}" fill="#f7f5f1"/>')
# Wasser: Hafenbecken + Fahrwasser + See
water=('M118,100 C112,170 104,240 86,292 C74,326 40,348 -2,362 L-2,522 L402,522 L402,348 '
       'C362,338 327,318 316,288 C298,240 288,170 282,100 '
       'L380,100 L380,22 L20,22 L20,100 Z')
o.append(f'<path d="{water}" fill="#e3eef5" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/>')
# Molen
o.append(f'<path d="M116,93 L178,93 Q183,98 178,103 L116,103 Z" fill="#d9d4c7" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/>')
o.append(f'<path d="M284,93 L222,93 Q217,98 222,103 L284,103 Z" fill="#d9d4c7" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/>')
# Verdeckt die Uferlinie unter den Molen
o.append(f'<line x1="21" y1="100" x2="117" y2="100" stroke="{INK}" stroke-width="1.5"/>')
o.append(feuer(172,95,ROT)); o.append(feuer(228,95,GRUEN))
o.append(text(200,52,'Hafen','middle',15,'bold'))
o.append(text(146,86,'Molenfeuer rot','end',12.5,'normal',ROT))
o.append(text(254,86,'Molenfeuer grün','start',12.5,'normal',GRUEN))
# Pfeil Betonnungsrichtung
o.append(f'<line x1="200" y1="402" x2="200" y2="140" stroke="{ORANGE}" stroke-width="2.5" stroke-dasharray="8 5"/>')
o.append(f'<path d="M191,146 L200,128 L209,146 Z" fill="{ORANGE}"/>')
# Tonnen
for x,y in [(140,178),(130,258),(112,334)]: o.append(stumpf(x,y))
for x,y in [(260,178),(270,258),(292,334)]: o.append(spitz(x,y))
o.append(mitte(200,462))
# Beschriftungen
o.append(text(8,190,'rote','start',12.5,'bold',ROT))
o.append(text(8,205,'Stumpf-','start',12.5,'normal',ROT))
o.append(text(8,220,'tonnen','start',12.5,'normal',ROT))
o.append(text(8,235,'an Backbord','start',12.5,'normal',ROT))
o.append(text(392,190,'grüne','end',12.5,'bold',GRUEN))
o.append(text(392,205,'Spitz-','end',12.5,'normal',GRUEN))
o.append(text(392,220,'tonnen','end',12.5,'normal',GRUEN))
o.append(text(392,235,'an Steuerbord','end',12.5,'normal',GRUEN))
o.append(text(190,388,'von See kommend','end',13,'bold',ORANGE))
o.append(text(190,403,'= Betonnungsrichtung','end',12.5,'normal',ORANGE))
o.append(text(232,440,'Ansteuerungstonne','start',12.5,'bold'))
o.append(text(232,455,'Mitte-Fahrwasser','start',12.5))
o.append(text(232,470,'rot-weiß, roter Ball','start',12.5))
o.append(text(14,505,'See','start',13,'bold',BLAU))
o.append('</svg>')
open('/home/user/segelprofi-vorschau/lehrbuch/fig/betonnung-hafeneinfahrt.svg','w').write('\n'.join(o)+'\n')
