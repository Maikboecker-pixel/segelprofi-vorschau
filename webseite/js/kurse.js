// Kursfinder: drei Fragen, eine Empfehlung mit Link zur Buchung
const form = document.querySelector('[data-finder]');
const out = document.querySelector('[data-finder-result]');
const EMP = {
  kp:  ['Kroatisches Küstenpatent', 'Drei Tage, 790 €. Reicht für Motorboote und Yachten in kroatischen Gewässern.', 'kp'],
  ss:  ['Skipperstart International', 'Fünf Tage Segel und Motor mit Funkkurs und Küstenpatent, 1.699 €. Der schnellste Weg zum ersten eigenen Törn.', 'ss'],
  fb2: ['FB 2 Segel und Motor mit IC', 'Vier Tage, 1.999 €. Amtliches International Certificate, das jede Charterfirma im Mittelmeer kennt.', 'fb2'],
  fb3: ['FB 3 Segel und Motor', 'Viereinhalb Tage, 1.099 €. Für küstennahes Fahren, Praxis über deinen Seemeilennachweis.', 'fb3'],
  ssm: ['Skipperstart International Motor', 'Fünf Tage Motorboot mit Funkkurs und Küstenpatent, 1.499 €.', 'ssm'],
  tr:  ['Skipper-Training', 'Zwei Tage reine Praxis, 380 €. Hafenmanöver und Segeltrimm, bis es sitzt.', 'tr'],
  fb4: ['FB 4 Hochsee', 'Für Überfahrten und Hochsee. Wir planen Termin und Ablauf mit dir persönlich.', null]
};
function empfehlung({ boot, erf, ziel }) {
  if (erf === 'schein' && ziel === 'weit') return 'fb4';
  if (erf === 'schein') return 'tr';
  if (ziel === 'kroatien') return boot === 'motor' ? 'kp' : 'ss';
  if (ziel === 'weit' || ziel === 'charter') return 'fb2'; // Chartern im Mittelmeer: nur mit IC
  if (erf === 'keine') return boot === 'motor' ? 'ssm' : 'ss';
  return boot === 'motor' ? 'fb3' : 'fb2';
}
form?.addEventListener('change', () => {
  const d = Object.fromEntries(new FormData(form));
  if (!d.boot || !d.erf || !d.ziel) return;
  const [name, text, id] = EMP[empfehlung(d)];
  const link = id ? `<a class="btn btn--primary" href="buchen.html?kurs=${id}">Termin für ${name} wählen</a>`
                  : `<a class="btn btn--secondary" href="fragen.html?thema=fb4">Termin anfragen</a>`;
  out.innerHTML = `<p class="t-label muted">Unsere Empfehlung</p><h3 style="margin:4px 0 8px">${name}</h3><p>${text}</p><div style="margin-top:16px">${link}</div>`;
});
