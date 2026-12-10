/* Buchungs-Anbindung. Ein Ort, an dem die Website mit dem Buchungssystem spricht.

   Modus "mail" (jetzt aktiv): Die Buchung wird als vollständig ausgefüllte E-Mail an das Büro übergeben.
   Modus "api": Termine, freie Plätze und Ausbilder kommen live aus dem Buchungssystem, die Buchung wird
   dort direkt angelegt. Dafür nur PROVIDER, ENDPOINT und KEY setzen und die zwei Funktionen unten
   an die Schnittstelle des gewählten Systems anpassen (z. B. Regiondo, bookingkit, SimplyBook.me oder
   ein eigenes Formular-Backend). Der Schlüssel gehört auf den Server, nie in diese Datei: ENDPOINT ist
   deshalb ein kleiner Proxy auf dem eigenen Webspace. */

export const CONFIG = {
  modus: 'mail',            // 'mail' | 'api'
  provider: '',             // z. B. 'regiondo' | 'bookingkit' | 'simplybook'
  endpoint: '',             // z. B. '/api/buchung' (Proxy auf dem eigenen Server)
  mail: 'office@segelprofi.at'
};

/* Liefert die Termine mit Status. Im API-Modus live, sonst die gepflegte Liste aus data.js. */
export async function ladeTermine(kursId, fallback) {
  if (CONFIG.modus !== 'api' || !CONFIG.endpoint) return fallback;
  try {
    const r = await fetch(`${CONFIG.endpoint}/termine?kurs=${encodeURIComponent(kursId)}`, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(r.status);
    const data = await r.json();               // erwartet: [{von, bis, status, freiePlaetze, ausbilder:[...]}]
    return Array.isArray(data) && data.length ? data : fallback;
  } catch (e) {
    console.warn('Buchungssystem nicht erreichbar, nutze gepflegte Terminliste', e);
    return fallback;
  }
}

/* Legt die Buchung an. Gibt {ok, nachricht} zurück. */
export async function sendeBuchung(buchung, mailText) {
  if (CONFIG.modus === 'api' && CONFIG.endpoint) {
    const r = await fetch(`${CONFIG.endpoint}/buchung`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(buchung)
    });
    if (!r.ok) return { ok: false, nachricht: 'Die Buchung ist nicht angekommen. Bitte versuche es noch einmal oder ruf uns an.' };
    return { ok: true, nachricht: buchung.warteliste ? 'Du stehst auf der Warteliste. Wird ein Platz frei, melden wir uns per E-Mail.' : 'Deine Buchung ist eingegangen. Die Bestätigung kommt per E-Mail.' };
  }
  const termin = String(buchung.termin || '').replace(/(\d{4})-(\d{2})-(\d{2})/g, (_, y, m, d) => `${+d}.${+m}.${y}`).replace('/', ' bis ');
  const betreff = `${buchung.warteliste ? 'Warteliste' : 'Kursbuchung'} ${buchung.kurs}${termin ? ' ' + termin : ''}`;
  window.location.href = `mailto:${CONFIG.mail}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(mailText)}`;
  return { ok: null, nachricht: 'Dein E-Mail-Programm öffnet sich mit der fertigen Buchung. Du musst sie dort nur noch absenden.' };
}
