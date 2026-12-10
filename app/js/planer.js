/* Törnplaner: baut aus Fragebogen, Hafendaten und Windvorhersage eine Wochenroute.
   Annahmen: Charterwoche Samstag bis Samstag, erste und letzte Nacht in der Basis,
   Freitag zurück in der Basis. Distanzen = Luftlinie x 1,2 (Umwege um Inseln und Kaps). */

import { HAEFEN } from './revier.js';

const RAD = Math.PI / 180;
export function sm(a, b) {
  const dLat = (b.lat - a.lat) * RAD, dLon = (b.lon - a.lon) * RAD;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * 3440.07 * Math.asin(Math.sqrt(x)) * 1.2;
}

/* Windlage eines Tages einordnen. */
export function windLage(w) {
  if (!w) return { art: 'unbekannt', stark: false, sehrStark: false };
  const d = w.dir, kn = w.kn, boe = w.boe;
  let art = 'normal';
  if (d >= 10 && d <= 100) art = 'bora';
  else if (d > 100 && d <= 200) art = 'jugo';
  else if (d >= 285 && d <= 335) art = 'maestral';
  const stark = kn >= 20 || boe >= 30;
  const sehrStark = kn >= 27 || boe >= 40;
  return { art, stark, sehrStark };
}

export function windName(w) {
  if (!w) return '';
  const r = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'][Math.round(w.dir / 45) % 8];
  const l = windLage(w);
  const name = l.art === 'bora' && l.stark ? 'Bora' : l.art === 'jugo' && l.stark ? 'Jugo' : l.art === 'maestral' && w.kn >= 8 && w.kn <= 22 ? 'Maestral' : '';
  return name ? `${name} aus ${r}` : `Wind aus ${r}`;
}

function schutz(h, lage) {
  if (lage.art === 'bora') return h.bora;
  if (lage.art === 'jugo') return h.jugo;
  return 2;
}

function knotenWert(h, p, lage) {
  let s = 0;
  const m = h.merkmale;
  if (h.typ === 'bucht' || h.typ === 'boje') {
    if (p.buchten.has('einsam') && (m.includes('einsam') || m.includes('ruhig'))) s += 3;
    if (p.buchten.has('belebt') && m.includes('belebt')) s += 3;
    if (p.buchten.has('boje') && h.typ === 'boje') s += 3;
    if (!p.buchten.size) s -= 2;
  } else {
    if (p.haefen.has('klein') && (h.typ === 'klein' || (h.typ === 'marina' && m.includes('idyllisch')))) s += 3;
    if (p.haefen.has('stadt') && h.typ === 'stadt') s += 3;
    if (p.buchten.has('einsam') && m.includes('einsam')) s += 2;
    if (h.typ === 'marina') s += 0.5;
  }
  if (m.includes('idyllisch') && p.haefen.has('klein')) s += 1;
  // Küche
  let treffer = 0;
  for (const r of h.essen) {
    const t = r.tags.filter(x => p.kueche.has(x)).length;
    if (t) treffer = Math.max(treffer, t + (r.allgemein ? 0 : 0.5));
  }
  s += Math.min(treffer, 3) * 1.5;
  // Wetter in der Nacht
  if (lage.stark) {
    const sch = schutz(h, lage);
    if (sch === 0) s -= 400;
    else if (sch === 1) s -= lage.sehrStark ? 60 : 6;
    if ((h.typ === 'bucht' || h.typ === 'boje') && lage.sehrStark && sch < 2) s -= 200;
  }
  return s;
}

/* p = { basis, region, start: Date, maxSm, buchten:Set, haefen:Set, kueche:Set, wetter:[{kn,boe,dir,code,temp}|null] x 8 } */
export function planeToern(p) {
  const basis = HAEFEN.find(h => h.id === p.basis);
  // Alle Häfen in Reichweite der Basis, egal welches Fahrgebiet
  const kandidaten = HAEFEN.filter(h => h.id !== basis.id && sm(basis, h) <= p.maxSm * 3);
  const lagen = [];
  for (let d = 0; d < 8; d++) lagen.push(windLage(p.wetter ? p.wetter[d] : null));

  // Sechs Segeltage: So bis Fr. Nächte So bis Do woanders, Fr in der Basis.
  let beam = [{ pfad: [basis], score: 0, besucht: new Set([basis.id]) }];
  for (let tag = 1; tag <= 5; tag++) {
    const lage = lagen[tag];
    const maxLeg = lage.sehrStark ? 10 : lage.stark ? p.maxSm * 0.6 : p.maxSm;
    const ideal = lage.stark ? 6 : p.maxSm * 0.7;
    const next = [];
    for (const z of beam) {
      const von = z.pfad[z.pfad.length - 1];
      // Hafentag erlaubt, wenn es stark weht
      if (lage.sehrStark && schutz(von, lage) === 2 && (tag < 5 || sm(von, basis) <= p.maxSm * 1.15)) {
        next.push({ pfad: [...z.pfad, von], score: z.score + 2, besucht: z.besucht, hafentag: [...(z.hafentag || []), tag] });
      }
      for (const h of kandidaten) {
        if (z.besucht.has(h.id)) continue;
        const d = sm(von, h);
        if (d > maxLeg || d < 4) continue;
        let s = knotenWert(h, p, lage) - Math.abs(d - ideal) / 3;
        const vor = z.pfad[z.pfad.length - 1];
        if (vor.typ === 'stadt' && h.typ === 'stadt') s -= 2;
        if ((vor.typ === 'bucht' || vor.typ === 'boje') && (h.typ === 'bucht' || h.typ === 'boje')) s -= 1;
        // Am Donnerstag muss die Basis am Freitag erreichbar sein
        if (tag === 5) {
          const zur = sm(h, basis);
          const maxFr = lagen[6].stark ? p.maxSm * 0.7 : p.maxSm * 1.15;
          if (zur > maxFr) continue;
          s -= zur / 6;
          if (zur < 8) s -= (8 - zur) * 1.5; // Freitag nicht nur ums Eck
        }
        const besucht = new Set(z.besucht); besucht.add(h.id);
        next.push({ pfad: [...z.pfad, h], score: z.score + s, besucht, hafentag: z.hafentag });
      }
    }
    next.sort((a, b) => b.score - a.score);
    beam = next.slice(0, 400);
    if (!beam.length) break;
  }

  if (!beam.length || beam[0].pfad.length < 6) {
    return { fehler: 'Mit dieser Tagesetappe findet der Planer keine Runde. Erhöhe die Seemeilen pro Tag oder wähle eine andere Basis.' };
  }
  const best = beam[0];
  const route = [...best.pfad, basis];
  const tage = [];
  for (let i = 1; i < route.length; i++) {
    const von = route[i - 1], nach = route[i];
    const dist = von === nach ? 0 : sm(von, nach);
    const datum = new Date(p.start); datum.setDate(datum.getDate() + i);
    const w = p.wetter ? p.wetter[i] : null;
    const lage = lagen[i];
    tage.push({
      nr: i, datum, von, nach, sm: dist, std: dist / 5.5, wetter: w, lage,
      hafentag: von === nach,
      badestopp: (!lage.stark && dist >= 8) ? badestopp(von, nach, best.besucht, p) : null,
      essen: essenFuer(nach, p),
      hinweis: hinweis(nach, lage, w, i === route.length - 1)
    });
  }
  const gesamt = tage.reduce((a, t) => a + t.sm, 0);
  return { basis, tage, gesamt, mitWetter: !!(p.wetter && p.wetter.some(Boolean)) };
}

function badestopp(a, c, besucht, p) {
  let best = null, bestUmweg = 4;
  for (const b of HAEFEN) {
    if (b.id === a.id || b.id === c.id || besucht.has(b.id)) continue;
    if (b.typ !== 'bucht' && b.typ !== 'boje') continue;
    const umweg = sm(a, b) + sm(b, c) - sm(a, c);
    if (umweg < bestUmweg) { bestUmweg = umweg; best = b; }
  }
  return best;
}

function essenFuer(h, p) {
  const passend = h.essen.filter(r => r.tags.some(t => p.kueche.has(t)));
  return { passend, alle: h.essen };
}

function hinweis(h, lage, w, letzter) {
  if (letzter) return 'Rückgabe vorbereiten: Tanken, Fäkalientank leeren, bis 17 Uhr in der Basis sein.';
  if (lage.sehrStark) return 'Starker Wind angesagt. Früh im Hafen sein und gut festmachen. Vorher den Hafenmeister anfunken.';
  if (lage.stark && lage.art === 'bora') return 'Bora möglich. Liegeplatz mit Schutz nach Nordosten, Leinen doppelt.';
  if (lage.stark && lage.art === 'jugo') return 'Jugo möglich. Mit Schwell aus Süden rechnen.';
  if (h.typ === 'stadt') return 'Im Sommer voll. Bis 14 Uhr da sein oder vorher reservieren.';
  if (h.typ === 'boje' || h.typ === 'bucht') return 'Wasser und Strom gibt es hier nicht. Am Vortag Tanks füllen.';
  return '';
}
