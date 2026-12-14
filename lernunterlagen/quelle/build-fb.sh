#!/bin/bash
# Setzt das neue Cover vor die FB 2 / FB 3-Lernunterlagen (Innenteil bleibt das InDesign-PDF).
# Aufruf: ./build-fb.sh [Original-PDF]. Ohne Angabe wird das Original aus dem Git-Verlauf genommen.
set -e
cd "$(dirname "$0")"
ORIG=${1:-/tmp/fb-original.pdf}
[ -f "$ORIG" ] || git show f4ff242:lernunterlagen/Lernunterlagen_FB2_FB3.pdf > "$ORIG"
OUT=../Segelprofi_Lernunterlagen_FB2_FB3_2027.pdf
node render.js cover-fb.html /tmp/fb-cover.pdf
python3 -I - "$ORIG" "$OUT" <<'PY'
import sys, pymupdf
orig, out = sys.argv[1], sys.argv[2]
d = pymupdf.open(orig); c = pymupdf.open('/tmp/fb-cover.cover.pdf')
d.delete_page(0); d.insert_pdf(c, from_page=0, to_page=0, start_at=0)
d.save(out, garbage=3, deflate=True)
print('Seiten', d.page_count)
PY
