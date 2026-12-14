import re
#!/usr/bin/env python3
"""Setzt das Segelprofi-Lehrbuch FB 2 / FB 3 aus kapitel/*.html als PDF.

  python3 build.py                 ganzes Buch  -> out/Lehrbuch_FB2_FB3.pdf
  python3 build.py --nur wetter    nur ein Kapitel (Vorschau) -> out/vorschau-wetter.pdf

Jede Kapiteldatei enthält genau ein
  <section class="kapitel" id="wetter" data-nr="2" data-teil="B · Wetter"
           data-titel="Wind, Wetter und Gezeiten" data-kurz="Wetter" data-bild="segeln-am-wind.jpg">
    <p class="lead">…</p>                 (Einleitungssatz, kommt auf die Eröffnungsseite)
    <ul class="ziele"><li>…</li></ul>      (Lernziele, kommen auf die Eröffnungsseite)
    … Inhalt …
  </section>
"""
import argparse, base64, pathlib, re, subprocess, sys
from bs4 import BeautifulSoup

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / 'out'

MAXPX = 1400

def data_uri(p):
    p = ROOT / p
    if p.suffix.lower() in ('.png', '.jpg', '.jpeg') and 'design' not in p.parts:
        from PIL import Image
        import io
        im = Image.open(p)
        if im.mode in ('RGB', 'L', 'P') and not (im.mode == 'P' and 'transparency' in im.info):
            im = im.convert('RGB')
            if max(im.size) > MAXPX:
                im.thumbnail((MAXPX, MAXPX), Image.LANCZOS)
            buf = io.BytesIO(); im.save(buf, 'JPEG', quality=84, optimize=True)
            if buf.tell() < p.stat().st_size:
                return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()
    mime = {'.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml'}[p.suffix.lower()]
    return f'data:{mime};base64,' + base64.b64encode(p.read_bytes()).decode()

def load_chapters():
    caps = []
    for f in sorted((ROOT / 'kapitel').glob('*.html')):
        soup = BeautifulSoup(f.read_text(encoding='utf-8'), 'html.parser')
        sec = soup.find('section', class_='kapitel')
        if sec is None:
            print('WARN: kein <section class="kapitel"> in', f.name, file=sys.stderr); continue
        caps.append(sec)
    return caps

def opener(sec):
    lead = sec.find('p', class_='lead', recursive=False)
    ziele = sec.find('ul', class_='ziele', recursive=False)
    lead_html = str(lead.extract()) if lead else ''
    ziele_html = ''
    if ziele:
        ziele.extract(); ziele['class'] = []
        ziele_html = f'<div class="ziele"><h4>In diesem Kapitel</h4>{ziele}</div>'
    bild = sec.get('data-bild', 'segeln-am-wind.jpg')
    foto = f'<div class="foto" style="background-image:url({data_uri("bilder/" + bild)})"></div>'
    return (f'<div class="opener" data-kapitel="{sec["id"]}">{foto}'
            f'<div class="nr">{sec.get("data-nr", "")}</div>'
            f'<div class="teil">{teil_label(sec.get("data-teil", ""))} · Kapitel {sec.get("data-nr", "")}</div>'
            f'<h1>{sec.get("data-titel", "")}</h1>'
            f'<div class="text">{lead_html}{ziele_html}</div>'
            f'<img class="logo" src="{data_uri("design/segelprofi-logo.png")}"></div>')

def inline_images(html):
    def rep(m):
        src = m.group(2)
        if src.startswith('data:') or src.startswith('http'):
            return m.group(0)
        p = src.replace('../', '')
        if not (ROOT / p).exists():
            print('WARN: Bild fehlt:', p, file=sys.stderr); return m.group(0)
        return f'{m.group(1)}{data_uri(p)}"'
    return re.sub(r'(<img[^>]*?src=")([^"]+)"', rep, html)

def chapter_html(sec):
    cid = sec['id']
    op = opener(sec)
    inner = ''.join(str(c) for c in sec.contents)
    css = (f'@page k-{cid}:left {{ @top-left {{ content: "{sec.get("data-kurz", "")}"; font: 600 7.5pt var(--font); color: var(--muted); letter-spacing: .6pt; text-transform: uppercase; }} }}\n'
           f'@page k-{cid}:right {{ @top-right {{ content: "{sec.get("data-kurz", "")}"; font: 600 7.5pt var(--font); color: var(--muted); letter-spacing: .6pt; text-transform: uppercase; }} }}\n')
    body = f'{op}<div class="kapitel-inhalt" id="inhalt-{cid}" style="page: k-{cid}">{inner}</div>'
    return css, body

def cover():
    return (f'<div class="cover"><div class="foto" style="background-image:url({data_uri("bilder/hero-steuer.jpg")})"></div>'
            f'<img class="logo" src="{data_uri("design/segelprofi-logo.png")}">'
            '<div class="band"><div class="kicker">Lernunterlagen · Ausgabe 2027</div>'
            '<h1>Bootsführerschein<br><span>FB 2 / FB 3</span></h1>'
            '<div class="sub">Das Lehrbuch zum österreichischen Befähigungsausweis für Segel- und Motorjachten, mit allem zum International Certificate (IC).</div>'
            '<div class="chips"><span class="o">Fahrtbereich 2 · 20 sm</span><span class="o">Fahrtbereich 3 · 200 sm</span><span>Segel &amp; Motor</span><span>Revier Kroatien</span></div></div>'
            '<div class="fuss"><span>Segelprofi · Näher am Wind</span><span>www.segelprofi.at</span></div></div>')

def toc(caps, pages):
    rows, last = [], None
    for sec in caps:
        teil = sec.get('data-teil', '')
        if teil != last:
            rows.append(f'<div class="teil">{teil_label(teil)}</div>'); last = teil
        neu = '<span class="neu">NEU</span>' if sec.get('data-neu') else ''
        sub = sec.get('data-unter', '')
        sub = f'<small>{sub}</small>' if sub else ''
        rows.append(f'<div class="eintrag"><span class="n">{sec.get("data-nr", "")}</span>'
                    f'<span class="t">{sec.get("data-titel", "")}{neu}{sub}</span><span class="s">{pages.get(sec["id"], "")}</span></div>')
    return '<div class="toc" style="break-before: page"><h1>Inhalt</h1>' + ''.join(rows) + '</div>'

def impressum():
    return ('<div style="break-before: page" class="impressum">'
            '<h2>Liebe Kursteilnehmerin, lieber Kursteilnehmer</h2>'
            '<p>Dieses Lehrbuch begleitet Sie durch die Theorie zum österreichischen Befähigungsausweis für die Fahrtbereiche 2 und 3. '
            'Es ist so aufgebaut, dass Sie sich vor dem Kurs vorbereiten und es später an Bord als Nachschlagewerk nutzen können.</p>'
            '<p>Für die Übungen brauchen Sie die kroatische Seekarte <b>100-17 (Lošinj – Molat)</b>, einen Navigationszirkel sowie ein Kurs- und ein Anlegedreieck.</p>'
            '<p>Theorie- und Praxisprüfung finden in Kroatien statt. Die Prüferinnen und Prüfer des Yachtsportverbands Österreichs nehmen die Prüfungen nach der Jachtverordnung ab. '
            'Damit können Sie im Anschluss das amtliche <b>International Certificate (IC)</b> beantragen (siehe Kapitel IC).</p>'
            '<p class="quelle" style="margin-top:40mm">© Edwin Dolak. Überarbeitete Neuausgabe 2027 als Lizenzdruck für SEGEL PROFI d.o.o., mit Erlaubnis des Rechteinhabers. '
            'Reproduktion, auch auszugsweise, nur mit ausdrücklicher Erlaubnis. Die Verwendung ist an die Teilnahme an einem Kurs von Segelprofi gebunden. '
            'Rechtsstand Dezember 2026. Änderungen und Irrtümer vorbehalten.</p></div>')

def rueckseite():
    return (f'<div class="rueckseite"><div class="inner"><h2>Mast- und Schotbruch!</h2>'
            '<p>Wir wünschen Ihnen für Ihre Törns immer eine Handbreit Wasser unter dem Kiel.</p>'
            '<p>Segelprofi ist eine vom Yachtsportverband Österreichs lizenzierte Ausbildungsstätte. Nach bestandener Prüfung nach der Jachtverordnung '
            'beantragen Sie das amtliche International Certificate (IC), ausgestellt von der via donau.</p></div>'
            f'<img class="logo" src="{data_uri("design/segelprofi-logo.png")}">'
            '<div class="kontakt">Segelprofi · Näher am Wind<br>Tel. +43 676 938 07 77<br>office@segelprofi.at<br>www.segelprofi.at</div></div>')

def render(html, pdf):
    tmp = OUT / (pdf.stem + '.html')
    tmp.write_text(html, encoding='utf-8')
    subprocess.run(['node', str(ROOT / 'render.js'), str(tmp), str(pdf)], check=True)
    return tmp

def teil_label(t):
    return t if t == "Anhang" else f"Teil {t}"

def page_of_openers(pdf, caps):
    txt = subprocess.run(['pdftotext', '-layout', str(pdf), '-'], capture_output=True, text=True).stdout.split('\f')
    res = {}
    for sec in caps:
        key = f'KAPITEL{sec.get("data-nr", "")}(?!\\d)'
        for i, t in enumerate(txt):
            T = t.upper().replace(' ', '')
            if re.search(key, T) and sec.get('data-titel', '').split()[0].upper() in T and 'INDIESEMKAPITEL' in T:
                res[sec['id']] = i + 1; break
    return res

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--nur'); ap.add_argument('--name', default='Lehrbuch_FB2_FB3')
    a = ap.parse_args()
    OUT.mkdir(exist_ok=True)
    css = (ROOT / 'design' / 'book.css').read_text(encoding='utf-8')
    caps = load_chapters()
    if a.nur:
        caps = [c for c in caps if c['id'] == a.nur]
        if not caps: sys.exit(f'Kapitel {a.nur} nicht gefunden')
    parts = [chapter_html(c) for c in caps]
    kcss = ''.join(p[0] for p in parts); body = ''.join(p[1] for p in parts)
    head = f'<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>{css}\n{kcss}</style></head><body>'
    if a.nur:
        pdf = OUT / f'vorschau-{a.nur}.pdf'
        render(inline_images(head + body + '</body></html>'), pdf)
        print('ok', pdf); return
    pdf = OUT / f'{a.name}.pdf'
    def full(pages):
        return inline_images(head + cover() + impressum() + toc(caps, pages) + body + rueckseite() + '</body></html>')
    render(full({}), pdf)
    pages = page_of_openers(pdf, caps)
    render(full(pages), pdf)
    print('ok', pdf, pages)

if __name__ == '__main__':
    main()
