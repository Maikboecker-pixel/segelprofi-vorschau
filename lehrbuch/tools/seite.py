#!/usr/bin/env python3
"""Rendert eine Buchseite des alten Lehrbuchs mit mm-Raster, um Ausschnitte zu finden.
   python3 tools/seite.py 62   -> out/raster-062.png  (Buchseite 62 = PDF-Seite 64)"""
import sys, subprocess, pathlib
from PIL import Image, ImageDraw
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT.parent / 'lernunterlagen' / 'Lernunterlagen_FB2_FB3.pdf'
b = int(sys.argv[1]); p = b + 2
tmp = ROOT / 'out' / f'_r{p}'
subprocess.run(['pdftoppm', '-f', str(p), '-l', str(p), '-r', '100', '-png', '-singlefile', str(SRC), str(tmp)], check=True)
im = Image.open(str(tmp) + '.png').convert('RGB'); d = ImageDraw.Draw(im)
mm = 100 / 25.4
for x in range(0, 211, 10):
    d.line([(x*mm, 0), (x*mm, im.height)], fill=(255, 0, 255) if x % 50 == 0 else (255, 170, 255), width=1)
    d.text((x*mm + 2, 2), str(x), fill=(200, 0, 200))
for y in range(0, 298, 10):
    d.line([(0, y*mm), (im.width, y*mm)], fill=(255, 0, 255) if y % 50 == 0 else (255, 170, 255), width=1)
    d.text((2, y*mm + 2), str(y), fill=(200, 0, 200))
out = ROOT / 'out' / f'raster-{b:03d}.png'; im.save(out); pathlib.Path(str(tmp) + '.png').unlink()
print(out)
