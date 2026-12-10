/* Live-Bewertungen über die Google Places API (New).
 *
 * Ohne Schlüssel bleibt alles aus: Die App zeigt dann die festen Werte aus restaurants.js.
 * Mit Schlüssel holt sie Sterne, Anzahl und den Google-Maps-Link live.
 *
 * Einrichtung (siehe LIESMICH.md):
 *   1. Google Cloud: Projekt anlegen, Abrechnung aktivieren, "Places API (New)" einschalten.
 *   2. API-Schlüssel erzeugen und beschränken: nur Places API (New), nur die Domain der App.
 *   3. Schlüssel unten bei `schluessel` eintragen.
 *
 * Regeln von Google, die hier eingehalten werden:
 *   - Place IDs dürfen dauerhaft gespeichert werden (localStorage).
 *   - Sterne und Anzahl werden nicht dauerhaft gespeichert, nur für die laufende Sitzung.
 *   - Bei Live-Werten steht der Hinweis "Bewertungen: Google Maps".
 */
export const PLACES = {
  schluessel: '',          // API-Schlüssel von Segelprofi eintragen
  radius: 3000,            // Suchradius in Metern um den Hafen
  get aktiv() { return !!this.schluessel; }
};

const ID_KEY = 'segelprofi-place-ids';
const ids = (() => { try { return JSON.parse(localStorage.getItem(ID_KEY)) || {}; } catch { return {}; } })();
const sitzung = new Map();   // Ergebnisse nur im Speicher

const FELDER = 'id,rating,userRatingCount,googleMapsUri,businessStatus';

async function holeDetails(id) {
  const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, {
    headers: { 'X-Goog-Api-Key': PLACES.schluessel, 'X-Goog-FieldMask': FELDER }
  });
  if (!r.ok) throw new Error('Places ' + r.status);
  return r.json();
}

async function suche(name, lat, lon) {
  const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': PLACES.schluessel, 'X-Goog-FieldMask': FELDER.split(',').map(f => 'places.' + f).join(',') },
    body: JSON.stringify({ textQuery: name, maxResultCount: 1, languageCode: 'de',
      locationBias: { circle: { center: { latitude: lat, longitude: lon }, radius: PLACES.radius } } })
  });
  if (!r.ok) throw new Error('Places ' + r.status);
  return (await r.json()).places?.[0] || null;
}

/* Liefert { g, n, uri, status } oder null. Schlüssel = Restaurantname + Hafen. */
export async function bewertung(name, lat, lon) {
  if (!PLACES.aktiv) return null;
  const k = `${name}|${lat.toFixed(3)},${lon.toFixed(3)}`;
  if (sitzung.has(k)) return sitzung.get(k);
  const p = (async () => {
    try {
      let place = ids[k] ? await holeDetails(ids[k]).catch(() => null) : null;
      if (!place) {
        place = await suche(name, lat, lon);
        if (place?.id) { ids[k] = place.id; try { localStorage.setItem(ID_KEY, JSON.stringify(ids)); } catch {} }
      }
      return place ? { g: place.rating ?? null, n: place.userRatingCount ?? null, uri: place.googleMapsUri || '', status: place.businessStatus || '' } : null;
    } catch { return null; }
  })();
  sitzung.set(k, p);
  return p;
}
