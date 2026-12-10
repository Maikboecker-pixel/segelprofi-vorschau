// Gutschein bestellen: Kurs- oder Wertgutschein, Bestellung als fertige Mail ans Büro
import { KURSE, KONTAKT, euro } from './data.js';

const $ = s => document.querySelector(s);
const form = $('#gutschein');
/* PayPal: hier den PayPal.me-Namen von Segelprofi eintragen (z. B. 'segelprofi').
   Dann erscheint nach der Bestellung ein Zahlungsknopf mit dem richtigen Betrag.
   Leer lassen: das Büro schickt den PayPal-Zahlungslink per E-Mail. */
const PAYPAL_ME = '';
const ZAHLUNG = { paypal: 'PayPal', rechnung: 'Rechnung, Überweisung vorab' };
const params = new URLSearchParams(location.search);
const startKurs = KURSE[params.get('kurs')] ? params.get('kurs') : 'fb2';

$('[data-kurse]').innerHTML = Object.entries(KURSE).map(([id, k]) =>
  `<label class="chip"><input type="radio" name="kurs" value="${id}" ${id === startKurs ? 'checked' : ''}><span>${k.kurz}, ${euro(k.preis)}</span></label>`).join('');

const daten = () => Object.fromEntries(new FormData(form));
function wert(d) {
  if (d.art === 'kurs') return KURSE[d.kurs].preis;
  return d.betrag === 'frei' ? (+d.frei || 0) : +d.betrag;
}
function titel(d) {
  return d.art === 'kurs' ? `Kursgutschein ${KURSE[d.kurs].name}` : `Wertgutschein über ${euro(wert(d))}`;
}

function update() {
  const d = daten();
  $('[data-art-kurs]').hidden = d.art !== 'kurs';
  $('[data-art-wert]').hidden = d.art !== 'wert';
  $('[data-frei]').hidden = !(d.art === 'wert' && d.betrag === 'frei');
  $('[data-post]').hidden = d.zustellung !== 'post';
  const rows = [
    ['Gutschein', d.art === 'kurs' ? `${KURSE[d.kurs].name}<br><span class="note">Termin frei wählbar, ${KURSE[d.kurs].info}</span>` : 'Wertgutschein für Kurse, Trainings und Zimmer'],
    ['Für', d.fuer?.trim() || 'noch offen'],
    ['Gruß', d.gruss?.trim() || 'ohne'],
    ['Zustellung', d.zustellung === 'post' ? 'gedruckt per Post' : 'zum Download, selbst ausdrucken'],
    ['Zahlung', ZAHLUNG[d.zahlung]],
    ['Gültig', '5 Jahre ab Kauf']
  ];
  $('[data-summary]').innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  $('[data-total]').textContent = euro(wert(d));
}

function mailText(d) {
  return [
    'Hallo Segelprofi-Team,', '', 'ich möchte einen Gutschein bestellen:', '',
    `Gutschein: ${titel(d)}`, `Wert: ${euro(wert(d))}`, 'Gültigkeit: 5 Jahre ab Kauf', `Für: ${d.fuer}`,
    `Gruß auf dem Gutschein: ${d.gruss?.trim() || '-'}`,
    `Zustellung: ${d.zustellung === 'post' ? `per Post an\n${d.adresse}` : 'zum Download (PDF)'}`,
    `Zahlung: ${ZAHLUNG[d.zahlung]}`, '',
    `Name: ${d.name}`, `E-Mail: ${d.email}`, '', 'AGB und Datenschutz akzeptiert.', '', 'Viele Grüße', d.name
  ].join('\n');
}

form.addEventListener('input', update);
form.addEventListener('change', update);
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = daten(), errs = [];
  const set = (id, bad) => { const f = $('#' + id); f.setAttribute('aria-invalid', bad); $('#' + id + '-err').hidden = !bad; if (bad) errs.push(f); };
  if (d.art === 'wert' && d.betrag === 'frei') set('g-frei', !(+d.frei >= 50));
  set('g-fuer', !d.fuer?.trim());
  if (d.zustellung === 'post') set('g-adresse', !d.adresse?.trim());
  set('g-name', !d.name?.trim());
  set('g-email', !/^\S+@\S+\.\S+$/.test(d.email || ''));
  set('g-agb', !d.agb);
  if (errs.length) {
    $('[data-status]').textContent = `Bitte prüfe ${errs.length} ${errs.length === 1 ? 'Angabe' : 'Angaben'}.`;
    errs[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); errs[0].focus({ preventScroll: true });
    return;
  }
  location.href = `mailto:${KONTAKT.email}?subject=${encodeURIComponent('Gutscheinbestellung: ' + titel(d))}&body=${encodeURIComponent(mailText(d))}`;
  const pp = $('[data-paypal]');
  pp.hidden = !(PAYPAL_ME && d.zahlung === 'paypal');
  if (!pp.hidden) pp.href = `https://www.paypal.me/${PAYPAL_ME}/${wert(d)}EUR`;
  $('[data-status]').textContent = d.zahlung === 'rechnung'
    ? 'Dein E-Mail-Programm öffnet sich mit der fertigen Bestellung. Schick sie ab, die Rechnung kommt per E-Mail.'
    : (PAYPAL_ME ? 'Schick die Bestellung in deinem E-Mail-Programm ab und zahl dann hier mit PayPal.'
                 : 'Dein E-Mail-Programm öffnet sich mit der fertigen Bestellung. Schick sie ab, den PayPal-Zahlungslink bekommst du per E-Mail.');
});
update();
