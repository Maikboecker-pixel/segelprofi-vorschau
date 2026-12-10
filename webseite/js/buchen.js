import { KURSE, AUSBILDER, ZIMMER, termineFuer, istHauptsaison, fmtDatum, fmtKurz, euro } from './data.js';
import { ladeTermine, sendeBuchung } from './booking-adapter.js';

const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
const MONATE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const STATUS = { frei: ['Plätze frei', 'status--frei', '#2e7d4f'], gut: ['gut gebucht', 'status--gut', '#d08a16'], voll: ['ausgebucht, Warteliste', 'status--voll', '#b3372d'] };

const state = {
  kurs: KURSE[params.get('kurs')] ? params.get('kurs') : 'fb2',
  ausbilder: AUSBILDER[params.get('ausbilder')] ? params.get('ausbilder') : 'egal',
  zimmer: 'keins', termin: null, termine: [], monat: null
};

function chips(el, name, items, current, onPick) {
  el.innerHTML = Object.entries(items).map(([id, it]) =>
    `<label class="chip"><input type="radio" name="${name}" value="${id}" ${id === current ? 'checked' : ''}><span>${it.kurz || it.name}</span></label>`).join('');
  el.addEventListener('change', e => onPick(e.target.value));
}

async function ladeKurs() {
  state.termin = null;
  $('[data-warteliste]').hidden = true;
  $('[data-submit]').textContent = 'Kurs verbindlich buchen';
  const wunsch = KURSE[state.kurs].rhythmus === 'anfrage';
  $('[data-termin-bereich]').hidden = wunsch;
  $('[data-wunschtermin]').hidden = !wunsch;
  state.termine = wunsch ? [] : await ladeTermine(state.kurs, termineFuer(state.kurs));
  const erster = state.termine.find(t => t.status !== 'voll') || state.termine[0];
  state.monat = erster ? erster.von.slice(0, 7) : '2027-04';
  zeichneKalender(); zeichneListe(); zusammenfassung();
}

function monate() { return [...new Set(state.termine.map(t => t.von.slice(0, 7)))].sort(); }

function zeichneKalender() {
  const [y, m] = state.monat.split('-').map(Number);
  $('[data-cal-month]').textContent = `${MONATE[m - 1]} ${y}`;
  const ms = monate();
  $('[data-cal-prev]').disabled = ms.indexOf(state.monat) <= 0;
  $('[data-cal-next]').disabled = ms.indexOf(state.monat) >= ms.length - 1;
  const first = new Date(Date.UTC(y, m - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const tage = new Date(Date.UTC(y, m, 0)).getUTCDate();
  let html = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d => `<span class="cal__dow">${d}</span>`).join('');
  for (let i = 0; i < offset; i++) html += '<span></span>';
  for (let d = 1; d <= tage; d++) {
    const iso = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const start = state.termine.find(t => t.von === iso);
    const inKurs = state.termine.find(t => iso >= t.von && iso <= t.bis);
    const sel = state.termin && iso >= state.termin.von && iso <= state.termin.bis;
    if (start) {
      const [label, , farbe] = STATUS[start.status] || STATUS.frei;
      html += `<button type="button" class="cal__day is-course is-start ${sel ? 'is-sel' : ''} ${start.status === 'voll' ? 'is-full' : ''}" style="--st:${farbe}" data-pick="${start.von}" aria-label="Kursbeginn ${fmtDatum(iso)}, ${label}">${d}</button>`;
    } else {
      html += `<span class="cal__day ${inKurs ? 'is-course' : ''} ${sel ? 'is-sel' : ''}">${d}</span>`;
    }
  }
  $('[data-cal-grid]').innerHTML = html;
}

function zeichneListe() {
  $('[data-dates]').innerHTML = state.termine.map(t => {
    const [label, cls] = STATUS[t.status] || STATUS.frei;
    const on = state.termin && state.termin.von === t.von;
    return `<li><button type="button" class="date-opt" data-pick="${t.von}" aria-pressed="${on}">
      <span>${fmtKurz(t.von)} bis ${fmtDatum(t.bis)}${t.hinweis ? `<small>${t.hinweis}</small>` : ''}</span>
      <span class="status ${cls}">${label}</span></button></li>`;
  }).join('');
}

function waehle(von) {
  state.termin = state.termine.find(t => t.von === von);
  state.monat = von.slice(0, 7);
  $('#err-termin').hidden = true;
  const wl = istWarteliste();
  $('[data-warteliste]').hidden = !wl;
  $('[data-submit]').textContent = wl ? 'Auf die Warteliste setzen' : 'Kurs verbindlich buchen';
  zeichneKalender(); zeichneListe(); zusammenfassung();
}

const istWarteliste = () => state.termin?.status === 'voll';

const naechteVon = t => Math.round((Date.parse(t.bis) - Date.parse(t.von)) / 864e5);
// Ohne gewählten Termin: Nächte wie beim ersten Termin des Kurses (ganze Nächte), sonst die Kurstage aufgerundet
function naechte() {
  if (state.termin) return naechteVon(state.termin);
  return state.termine[0] ? naechteVon(state.termine[0]) : Math.ceil(KURSE[state.kurs].tage);
}

function rechne() {
  const k = KURSE[state.kurs];
  const n = +$('#f-anzahl').value || 1;
  const z = ZIMMER[state.zimmer];
  const nights = naechte();
  const proNacht = state.termin && istHauptsaison(state.termin.von) ? z.haupt : z.vor;
  const zimmer = proNacht * nights * n;
  return { n, nights, proNacht, kurs: k.preis * n, zimmer, total: k.preis * n + zimmer };
}

function zusammenfassung() {
  const k = KURSE[state.kurs], r = rechne();
  const termin = state.termin ? `${fmtKurz(state.termin.von)} bis ${fmtDatum(state.termin.bis)}`
    : (k.rhythmus === 'anfrage' ? ($('#f-wunsch').value || 'Wunschtermin') : 'noch nicht gewählt');
  const rows = [
    ['Kurs', `${k.name}<br><span class="note">${k.info}</span>`],
    ['Termin', istWarteliste() ? `${termin}<br><span class="note">ausgebucht, du kommst auf die Warteliste</span>` : termin],
    ['Ausbilder', ausbilderText()],
    ['Teilnehmer', `${r.n} × ${euro(k.preis)}`],
    ['Unterkunft', state.zimmer === 'keins' ? 'keine' : `${ZIMMER[state.zimmer].name}, ${r.nights} Nächte × ${euro(r.proNacht)}${r.n > 1 ? ` × ${r.n}` : ''}`]
  ];
  $('[data-summary]').innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  $('[data-total]').textContent = euro(r.total);
}

function mailText(d) {
  const k = KURSE[state.kurs], r = rechne();
  return [
    'Hallo Segelprofi-Team,', '', istWarteliste() ? 'dieser Termin ist ausgebucht. Bitte setzt mich auf die Warteliste und meldet euch, sobald ein Platz frei wird:' : 'ich möchte folgenden Kurs buchen:', '',
    `Kurs: ${k.name}`,
    `Termin: ${state.termin ? `${fmtDatum(state.termin.von)} bis ${fmtDatum(state.termin.bis)}` : d.wunschtermin || 'nach Absprache'}`,
    `Wunschausbilder: ${ausbilderText()}`,
    `Teilnehmer: ${r.n}`,
    `Unterkunft: ${state.zimmer === 'keins' ? 'keine' : `${ZIMMER[state.zimmer].name}, ${r.nights} Nächte`}`,
    `Gesamtpreis laut Website: ${euro(r.total)}`, '',
    `Name: ${d.name}`, `E-Mail: ${d.email}`, `Telefon: ${d.telefon || '-'}`, '',
    d.anmerkung ? `Anmerkung: ${d.anmerkung}\n` : '', 'AGB und Datenschutz akzeptiert.', '', 'Viele Grüße', d.name
  ].join('\n');
}

chips($('[data-kurse]'), 'kurs', KURSE, state.kurs, v => { state.kurs = v; ladeKurs(); });
chips($('[data-ausbilder]'), 'ausbilder', AUSBILDER, state.ausbilder, v => { state.ausbilder = v; $('[data-ausbilder-feld]').hidden = v !== 'wunsch'; if (v === 'wunsch') $('#f-ausbilder').focus(); zusammenfassung(); });
$('[data-ausbilder-feld]').hidden = state.ausbilder !== 'wunsch';
$('#f-ausbilder').addEventListener('input', zusammenfassung);
const ausbilderText = () => state.ausbilder === 'wunsch' ? ($('#f-ausbilder').value.trim() || 'Wunsch folgt') : 'kein Wunsch';
chips($('[data-zimmer]'), 'zimmer', ZIMMER, state.zimmer, v => { state.zimmer = v; zusammenfassung(); });

document.addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if (b && !b.disabled) waehle(b.dataset.pick);
  if (e.target.closest('[data-cal-prev], [data-cal-next]')) {
    const ms = monate(), i = ms.indexOf(state.monat) + (e.target.closest('[data-cal-next]') ? 1 : -1);
    if (ms[i]) { state.monat = ms[i]; zeichneKalender(); }
  }
});
$('#f-anzahl').addEventListener('change', zusammenfassung);
$('#f-wunsch').addEventListener('input', zusammenfassung);

$('#buchung').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, d = Object.fromEntries(new FormData(form));
  const fehler = [];
  const setErr = (id, bad) => { const f = $('#' + id), err = $('#' + id + '-err'); f.setAttribute('aria-invalid', bad); err.hidden = !bad; if (bad) fehler.push(f); };
  setErr('f-name', !d.name?.trim());
  setErr('f-email', !/^\S+@\S+\.\S+$/.test(d.email || ''));
  setErr('f-agb', !d.agb);
  setErr('f-ausbilder', state.ausbilder === 'wunsch' && !d.wunschausbilder?.trim());
  const ohneTermin = KURSE[state.kurs].rhythmus !== 'anfrage' && !state.termin;
  $('#err-termin').hidden = !ohneTermin;
  const status = $('[data-status]');
  if (ohneTermin || fehler.length) {
    status.textContent = `Bitte prüfe ${ohneTermin + fehler.length} ${ohneTermin + fehler.length === 1 ? 'Angabe' : 'Angaben'}.`;
    (ohneTermin ? $('[data-termin-bereich]') : fehler[0]).scrollIntoView({ behavior: 'smooth', block: 'center' });
    fehler[0]?.focus({ preventScroll: true });
    return;
  }
  status.textContent = 'Wird gesendet';
  const buchung = { warteliste: istWarteliste(), kurs: KURSE[state.kurs].name, kursId: state.kurs, termin: state.termin ? `${state.termin.von}/${state.termin.bis}` : d.wunschtermin, ausbilder: state.ausbilder, zimmer: state.zimmer, ...d, preis: rechne().total };
  const res = await sendeBuchung(buchung, mailText(d));
  status.textContent = res.nachricht;
});

ladeKurs();
