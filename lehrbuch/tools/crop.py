#!/usr/bin/env python3
"""Schneidet einen Bereich (in mm, ab oben links) aus einer Buchseite des alten Lehrbuchs aus, 300 dpi.
   python3 tools/crop.py 62 20 40 190 120 fig/lichter-segler.png [--weiss]
   --weiss: weißen Rand automatisch wegschneiden"""
import sys, subprocess, pathlib
from PIL import Image, ImageChops
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT.parent / 'lernunterlagen' / 'Lernunterlagen_FB2_FB3.pdf'
b, x0, y0, x1, y1 = int(sys.argv[1]), *map(float, sys.argv[2:6]); out = ROOT / sys.argv[6]
p = b + 2; tmp = ROOT / 'out' / f'_c{p}'
subprocess.run(['pdftoppm', '-f', str(p), '-l', str(p), '-r', '300', '-png', '-singlefile', str(SRC), str(tmp)], check=True)
im = Image.open(str(tmp) + '.png').convert('RGB'); k = 300 / 25.4
im = im.crop((round(x0*k), round(y0*k), round(x1*k), round(y1*k)))
if '--weiss' in sys.argv:
    bg = Image.new('RGB', im.size, (255, 255, 255)); bb = ImageChops.difference(im, bg).point(lambda v: 255 if v > 18 else 0).getbbox()
    if bb: im = im.crop((max(bb[0]-12, 0), max(bb[1]-12, 0), min(bb[2]+12, im.width), min(bb[3]+12, im.height)))
out.parent.mkdir(parents=True, exist_ok=True)
if out.suffix.lower() in ('.jpg', '.jpeg'): im.save(out, quality=88)
else: im.save(out, optimize=True)
pathlib.Path(str(tmp) + '.png').unlink(); print(out, im.size)
