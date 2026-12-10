/* Gutscheine: Kurs- oder Wertgutschein verschenken. Gleiche Kurse, Preise und Regeln wie auf der Webseite
   (05_Webseite-Neu/js/data.js und js/gutschein.js). Preise hier mitziehen, wenn sie sich dort ändern.

   modus 'demo' : nichts wird verschickt, die App zeigt nur die Bestätigung (jetzt aktiv).
   modus 'mail' : öffnet eine fertig ausgefüllte Bestellung an GUTSCHEIN.mail.
   paypalMe     : PayPal.me-Name von Segelprofi. Gesetzt erscheint nach der Bestellung ein Zahlungsknopf. */

export const GUTSCHEIN = {
  modus: 'demo',
  mail: 'office@segelprofi.at',
  paypalMe: '',
  gueltig: '5 Jahre ab Kauf',
  betraege: [100, 250, 500],
  mindest: 50,
  hoechst: 5000
};

export const KURSE = {
  kp:  { name: 'Kroatisches Küstenpatent', kurz: 'Küstenpatent', preis: 790, info: '3 Tage, Prüfung beim Hafenamt Šibenik' },
  ss:  { name: 'Skipperstart International (Segel und Motor)', kurz: 'Skipperstart', preis: 1699, info: '5 Tage, SRC-Funkkurs, Küstenpatent und FB 3 inklusive' },
  ssm: { name: 'Skipperstart International (nur Motor)', kurz: 'Skipperstart Motor', preis: 1499, info: '5 Tage, SRC-Funkkurs, Küstenpatent und FB 3 inklusive' },
  fb2: { name: 'FB 2 Segel und Motor mit IC', kurz: 'FB 2', preis: 1999, info: '4 Tage, International Certificate, SRC-Funkkurs inklusive' },
  fb3: { name: 'FB 3 Segel und Motor', kurz: 'FB 3', preis: 1099, info: '4,5 Tage, Theorieprüfung vor Ort' },
  tr:  { name: 'Skipper-Training (2 Tage)', kurz: 'Skipper-Training', preis: 380, info: 'Hafenmanöver, An- und Ablegen, Segeltrimm' }
};

export const ZAHLUNG = { paypal: 'PayPal', rechnung: 'Rechnung, Überweisung vorab' };

export const gutscheinWert = d => d.art === 'kurs' ? KURSE[d.kurs].preis : d.betrag === 'frei' ? (+d.frei || 0) : +d.betrag;

export function gutscheinTitel(d, euro) {
  return d.art === 'kurs' ? `Kursgutschein ${KURSE[d.kurs].name}` : `Wertgutschein über ${euro(gutscheinWert(d))}`;
}

export function bestellen(d, euro) {
  const wert = gutscheinWert(d);
  const text = [
    'Hallo Segelprofi-Team,', '', 'ich möchte über die Segelprofi-App einen Gutschein bestellen:', '',
    `Gutschein: ${gutscheinTitel(d, euro)}`, `Wert: ${euro(wert)}`, `Gültigkeit: ${GUTSCHEIN.gueltig}`, `Für: ${d.fuer}`,
    `Gruß auf dem Gutschein: ${d.gruss?.trim() || '-'}`,
    `Zustellung: ${d.zustellung === 'post' ? `per Post an\n${d.adresse}` : 'zum Download (PDF)'}`,
    `Zahlung: ${ZAHLUNG[d.zahlung]}`, '',
    `Name: ${d.name}`, `E-Mail: ${d.email}`, '', 'AGB und Datenschutz akzeptiert.', '', 'Viele Grüße', d.name
  ].join('\n');
  const paypal = GUTSCHEIN.paypalMe && d.zahlung === 'paypal' ? `https://www.paypal.me/${GUTSCHEIN.paypalMe}/${wert}EUR` : '';
  if (GUTSCHEIN.modus === 'mail' && GUTSCHEIN.mail) {
    location.href = `mailto:${GUTSCHEIN.mail}?subject=${encodeURIComponent('Gutscheinbestellung: ' + gutscheinTitel(d, euro))}&body=${encodeURIComponent(text)}`;
    return { ok: true, paypal };
  }
  return { ok: true, demo: true, paypal, text };
}
