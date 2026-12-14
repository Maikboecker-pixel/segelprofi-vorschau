#!/bin/bash
# Baut ein Lehrbuch: rendert einmal, liest die Seitenzahlen der Kapitel und rendert mit Inhaltsverzeichnis neu.
# ./build.sh            -> Lehrbuch Funk
# ./build.sh fb         -> Lehrbuch FB 2 / FB 3
set -e
cd "$(dirname "$0")"
if [ "$1" = fb ]; then
  SRC=lehrbuch-fb.html; OUT=../Segelprofi_Lehrbuch_FB2_FB3_2027.pdf; TITEL='Segelprofi · Lehrbuch FB 2 / FB 3'
else
  SRC=lehrbuch-funk.html; OUT=../Segelprofi_Lehrbuch_Funk_SRC_2027.pdf; TITEL='Segelprofi · Lehrbuch Funk (SRC)'
fi
node render.js "$SRC" /tmp/lb-pass1.pdf
python3 -I - "$SRC" <<'PY'
import re, subprocess, sys
n=int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo','/tmp/lb-pass1.pdf'],capture_output=True,text=True).stdout).group(1))
seiten={}
for p in range(1,n+1):
    t=subprocess.run(['pdftotext','-f',str(p),'-l',str(p),'/tmp/lb-pass1.pdf','-'],capture_output=True,text=True).stdout
    for m in re.finditer(r'^(KAPITEL \d+|ANHANG [A-C])\s*$', t, re.M):
        seiten.setdefault(m.group(1).title(), p)
s=open(sys.argv[1]).read()
s=re.sub(r'<span class="pn" data-k="([^"]+)">\d*</span>', lambda m: f'<span class="pn" data-k="{m.group(1)}">{seiten.get(m.group(1),"")}</span>', s)
open('/tmp/lb-pass2.html','w').write(s)
print('Kapitel gefunden:', len(seiten))
PY
cp logo.png cover-*.png cover-*.jpg cover.css /tmp/
rm -rf /tmp/fb-bilder && cp -r fb-bilder /tmp/
node render.js /tmp/lb-pass2.html "$OUT" "$TITEL"
python3 -I merge.py "$OUT" "${TITEL/ · / }"
pdfinfo "$OUT" | grep Pages
