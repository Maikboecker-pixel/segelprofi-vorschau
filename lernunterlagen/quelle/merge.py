# Ersetzt Seite 1 eines PDFs durch das Cover ohne Fußzeile: python3 merge.py <pdf>
import sys, pymupdf
out = sys.argv[1]; cov = out[:-4] + '.cover.pdf'
d = pymupdf.open(out); c = pymupdf.open(cov)
d.delete_page(0); d.insert_pdf(c, from_page=0, to_page=0, start_at=0)
d.set_metadata({'title': 'Segelprofi Lehrbuch Funk (SRC)', 'author': 'Segelprofi'})
d.save(out + '.tmp', garbage=3, deflate=True); d.close()
import os; os.replace(out + '.tmp', out); os.remove(cov)
