// Firmenanfrage: kurzer Fragebogen, daraus eine fertige Anfrage-Mail ans Büro
import { KONTAKT } from './data.js';

const $ = s => document.querySelector(s);
const form = $('#firma');
const PRO_YACHT = 6;

const daten = () => {
  const f = new FormData(form);
  return { ...Object.fromEntries(f), anlass: f.getAll('anlass'), baustein: f.getAll('baustein') };
};
const yachten = n => Math.max(1, Math.ceil(n / PRO_YACHT));

const mitKurs = d => d.baustein.includes('Regulärer Kurs mit Prüfung');

function update() {
  const d = daten(), n = Math.max(0, +d.anzahl || 0);
  $('[data-kurswahl]').hidden = !mitKurs(d);
  $('[data-yachten]').textContent = n >= 2
    ? `${n} Personen: ${yachten(n)} ${yachten(n) === 1 ? 'Yacht' : 'Yachten'} mit je einem Skipper, höchstens 6 Personen pro Yacht.`
    : 'Höchstens 6 Personen pro Yacht.';
  const rows = [
    ['Team', n >= 2 ? `${n} Personen, ${yachten(n)} ${yachten(n) === 1 ? 'Yacht' : 'Yachten'}` : 'noch offen'],
    ['Dauer', d.dauer + (d.katamaran ? ' plus Chill-out-Tag auf unserem Katamaran' : '')],
    ['Zeitraum', d.zeitraum?.trim() || 'noch offen'],
    ['Anlass', d.anlass.join(', ') || 'noch offen'],
    ['Bausteine', d.baustein.join(', ') || 'keine gewählt'],
    ...(mitKurs(d) ? [['Kurs', d.teamkurs]] : []),
    ['Unterkunft', d.unterkunft + (d.shuttle ? ', Shuttle Split' : '')]
  ];
  $('[data-summary]').innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
}

function mailText(d) {
  const n = +d.anzahl;
  return [
    'Hallo Segelprofi-Team,', '', 'wir interessieren uns für ein Firmenevent und bitten um ein individuelles Angebot.', '',
    `Firma: ${d.firma}`,
    `Teilnehmer: ${n} (${yachten(n)} ${yachten(n) === 1 ? 'Yacht' : 'Yachten'})`,
    `Segelerfahrung im Team: ${d.erfahrung}`,
    `Dauer: ${d.dauer}`,
    `Chill-out-Tag auf dem Katamaran: ${d.katamaran ? 'ja' : 'nein'}`,
    `Wunschzeitraum: ${d.zeitraum?.trim() || 'offen'} (${d.flexibel})`,
    `Anlass: ${d.anlass.join(', ') || '-'}`,
    `Bausteine: ${d.baustein.join(', ') || '-'}`,
    ...(mitKurs(d) ? [`Kurs für das Team: ${d.teamkurs}`] : []),
    `Unterkunft: ${d.unterkunft}`,
    `Shuttle Flughafen Split: ${d.shuttle ? 'ja' : 'nein'}`, '',
    d.anmerkung?.trim() ? `Anmerkung: ${d.anmerkung.trim()}\n` : '',
    `Ansprechperson: ${d.name}`, `E-Mail: ${d.email}`, `Telefon: ${d.telefon || '-'}`, '', 'Viele Grüße', d.name
  ].join('\n');
}

form.addEventListener('input', update);
form.addEventListener('change', update);
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = daten(), errs = [];
  const set = (id, bad) => { const f = $('#' + id); f.setAttribute('aria-invalid', bad); $('#' + id + '-err').hidden = !bad; if (bad) errs.push(f); };
  set('fi-anzahl', !(+d.anzahl >= 2));
  set('fi-firma', !d.firma?.trim());
  set('fi-name', !d.name?.trim());
  set('fi-email', !/^\S+@\S+\.\S+$/.test(d.email || ''));
  if (errs.length) {
    $('[data-status]').textContent = `Bitte prüfe ${errs.length} ${errs.length === 1 ? 'Angabe' : 'Angaben'}.`;
    errs[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); errs[0].focus({ preventScroll: true });
    return;
  }
  const betreff = `Firmenanfrage Teambuilding: ${d.firma}, ${d.anzahl} Personen`;
  location.href = `mailto:${KONTAKT.email}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(mailText(d))}`;
  $('[data-status]').textContent = 'Euer E-Mail-Programm öffnet sich mit der fertigen Anfrage. Ihr müsst sie dort nur noch absenden.';
});
update();
