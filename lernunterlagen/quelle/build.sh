#!/bin/bash
# Baut das Lehrbuch: rendert einmal, liest die Seitenzahlen der Kapitel und rendert mit Inhaltsverzeichnis neu.
set -e
cd "$(dirname "$0")"
OUT=../Segelprofi_Lehrbuch_Funk_SRC_2027.pdf
node render.js lehrbuch-funk.html /tmp/lb-pass1.pdf
python3 -I - <<'PY'
import re, subprocess
n=int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo','/tmp/lb-pass1.pdf'],capture_output=True,text=True).stdout).group(1))
seiten={}
for p in range(1,n+1):
    t=subprocess.run(['pdftotext','-f',str(p),'-l',str(p),'/tmp/lb-pass1.pdf','-'],capture_output=True,text=True).stdout
    for m in re.finditer(r'^(KAPITEL \d+|ANHANG [AB])\s*$', t, re.M):
        seiten.setdefault(m.group(1).title(), p)
s=open('lehrbuch-funk.html').read()
s=re.sub(r'<span class="pn" data-k="([^"]+)">\d*</span>', lambda m: f'<span class="pn" data-k="{m.group(1)}">{seiten.get(m.group(1),"")}</span>', s)
open('/tmp/lb-pass2.html','w').write(s)
print('Kapitel gefunden:', len(seiten))
PY
cp logo.png cover-*.png cover-*.jpg cover.css /tmp/
node render.js /tmp/lb-pass2.html "$OUT"
python3 -I merge.py "$OUT"
pdfinfo "$OUT" | grep Pages
