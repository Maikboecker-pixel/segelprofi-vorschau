# Vorgaben für das neu gesetzte Lehrbuch FB 2 / FB 3

Projektordner: `/home/user/segelprofi-vorschau/lehrbuch`
Altes Buch (Quelle): `/home/user/segelprofi-vorschau/lernunterlagen/Lernunterlagen_FB2_FB3.pdf`
**Buchseite n = PDF-Seite n+2.** Volltext: `pdftotext -f P -l P -layout <pdf> -`.
Prüfbericht mit den Korrekturen: `/home/user/segelprofi-vorschau/lernunterlagen/Pruefbericht_FB2_FB3.md`

Das Buch wird komplett neu gesetzt, in einem modernen Design ("Orange modernisiert"). Das Design steckt
vollständig in `design/book.css`. **Du schreibst nur semantisches HTML** mit den Bausteinen unten, keine
eigenen Farben, keine Inline-Styles (Ausnahme: `style="width:…"` an `<th>` und `--n` an `.fig-grid`).
`design/book.css`, `build.py` und fremde Kapiteldateien nicht ändern.

## Was du lieferst

1. Eine Datei pro Kapitel: `kapitel/NN-id.html` (Nummern und IDs stehen in deinem Auftrag).
2. Abbildungen in `fig/<id>-<name>.png` (bzw. `.svg`).
3. Am Ende eine kurze Liste: was du korrigiert hast, was offen ist ("prüfen"), welche Abbildungen fehlen oder noch neu gezeichnet werden müssen.

Vorschau eines Kapitels: `python3 build.py --nur <id>` → `out/vorschau-<id>.pdf`.
Anschauen: `pdftoppm -r 50 -png out/vorschau-<id>.pdf out/pv-<id>` und die PNGs mit dem Read-Tool ansehen.
**Sieh dir deine Seiten wirklich an** (Überlauf, leere Seiten, abgeschnittene Tabellen, zu große Bilder) und korrigiere.

## Inhaltliche Regeln

- **Vollständig:** Aller Lernstoff des alten Kapitels kommt mit, auch Tabellen, Übungen, Abbildungen.
- **Korrekt:** Alle Punkte aus dem Prüfbericht (und aus deinem Auftrag) für dein Kapitel einarbeiten. Neues/aktualisiertes Wissen bei Bedarf mit `<span class="stand">Stand 2026</span>` markieren.
- **Neu formuliert, nicht abgetippt:** klar, kurz, aktiv, Sie-Form wie im Original. Neue Rechtschreibung (muss, Kompass, dass). Keine Floskeln, keine Gedankenstriche als Satzzeichen (stattdessen Punkt, Komma oder Doppelpunkt), gerade Anführungszeichen "…". Zahlen mit Einheiten: kn, sm, m, kW, hPa, °.
- **Keine Seitenverweise** ("siehe Seite 22") – das Layout ändert sich. Stattdessen auf Kapitel, Abschnitt oder Übungsnummer verweisen ("siehe Übung N3").
- Nichts zum Seesprechfunk (das Kapitel ist entfallen). Funk nur, wo sicherheitsnötig (MAYDAY auf Kanal 16, DSC-Taste), mit Hinweis auf den SRC-Kurs.
- Erfinde keine Fakten. Unsichere Punkte mit dem Wort "prüfen" in deiner Abschlussliste melden, im Text vorsichtig formulieren.

## Kapitelgerüst

```html
<section class="kapitel" id="wetter" data-nr="2" data-teil="B · Wetter"
  data-titel="Wind, Wetter und Gezeiten" data-kurz="Wetter" data-bild="segeln-am-wind.jpg"
  data-unter="Kurzbeschreibung für das Inhaltsverzeichnis, eine Zeile">
<p class="lead">Ein bis zwei Sätze Einstieg (kommt auf die Eröffnungsseite).</p>
<ul class="ziele"><li>4 bis 6 Lernziele, kurz</li></ul>
<h2>Abschnitt</h2> … <h3>Unterabschnitt</h3> … <h4>kleine Überschrift</h4>
</section>
```
`data-bild`: ein Foto aus `bilder/` (ls bilder/). Jedes Kapitel ein anderes, passend zum Thema.

## Bausteine

| Zweck | HTML |
|---|---|
| Merksatz | `<aside class="merke"><h4>Merke</h4><p>…</p></aside>` |
| Prüfungstipp | `<aside class="tipp"><h4>Prüfungstipp</h4><p>…</p></aside>` |
| Sicherheit/Warnung | `<aside class="achtung"><h4>Achtung</h4><p>…</p></aside>` |
| Hintergrund | `<aside class="info"><h4>Gut zu wissen</h4><p>…</p></aside>` |
| Übung | `<div class="uebung" id="N3"><h4><span class="nr">N3</span>Kurs bestimmen</h4><p>…</p></div>` |
| Lösung (Anhang) | `<div class="loesung"><h4>Übung N3 · Kurs bestimmen</h4><p>…</p></div>` |
| Formel | `<div class="formel">Fahrt (kn) = Distanz (sm) ÷ Zeit (h)</div>` |
| Begriffsliste | `<dl class="begriffe"><dt>Luv</dt><dd>…</dd></dl>` |
| Tabelle | `<table><thead><tr><th>…</th></tr></thead><tbody>…</tbody><caption>Hinweis</caption></table>` (`td.z` zentriert) |
| Abbildung | `<figure><img src="../fig/x.png" alt="…"><figcaption><b>Abb.</b> Text</figcaption></figure>` (`figure.halb`, `figure.drittel` für kleiner, `figure.rand` mit Rahmen) |
| Bildraster | `<div class="fig-grid" style="--n:3"><figure>…</figure>…</div>` |
| Zwei Spalten Text | `<div class="spalten">…</div>` |
| Quelle | `<p class="quelle">Quelle: …</p>` |
| erzwungener Umbruch (sparsam!) | `<div class="seitenumbruch"></div>` |

## Abbildungen

- Werkzeuge: `python3 tools/seite.py <Buchseite>` erzeugt `out/raster-NNN.png` mit mm-Raster (zum Ablesen der Koordinaten).
  `python3 tools/crop.py <Buchseite> x0 y0 x1 y1 fig/<id>-name.png --weiss` schneidet in 300 dpi aus (mm ab oben links).
- Keine Kopf-/Fußzeilen und keine alten Rahmen mitschneiden. Bildtext, der als Bild im Original steht, wenn möglich als echten Text setzen.
- **Fachlich falsche Abbildungen nicht übernehmen.** Einfache Grafiken (Lichter-Draufsichten, Tonnen, Ausweichskizzen, Diagramme) als **SVG neu zeichnen** (`fig/<id>-name.svg`, sauber, Farben: Orange #ef7c00, Ink #1d2530, Rot #c8312b, Grün #2f7d4f, Gelb #f2b705, Blau #2c5877, Linien 1.5 px). Wenn das zu aufwendig ist: Original weglassen, Platzhalter `<figure><div class="kasten info">Abbildung neu zeichnen: …</div></figure>` und in deiner Abschlussliste melden.
- Fotos (Knoten, Anker, Geräte) aus dem Original ausschneiden, als `.jpg` wenn fotografisch.
