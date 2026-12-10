import { WISSEN } from './wissen.js';
import { REGIONEN, HAEFEN, TYPEN, KUECHE, YACHTEN, YACHTTYP, AUSGANGSHAEFEN } from './revier.js';
import { planeToern, windName, windLage, sm } from './planer.js';
import { CHARTER } from './charter-adapter.js';
import { RESTAURANT_STAND } from './restaurants.js';
import { PLACES, bewertung } from './google-places.js';

/* ---------- Zustand (nur auf dem Gerät) ---------- */
const KEY = 'segelprofi-app-v2';
const S = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
S.gelesen ||= {}; S.quiz ||= {}; S.ausgang ||= 'rogoznica';
const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const view = $('#view');
const fmtDatum = d => d.toLocaleDateString('de-AT', { weekday: 'short', day: 'numeric', month: 'short' });
const euro = n => n.toLocaleString('de-AT') + ' €';
const hafen = id => HAEFEN.find(h => h.id === id);
/* Restaurant: Google-Bewertung und Link zu Google Maps */
const mapsUrl = (r, h) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.name + ', ' + h.name.split(',')[0]);
const sterneHtml = (g, n) => g ? `★ ${g.toLocaleString('de-AT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}${n ? ` <span class="muted">(${n.toLocaleString('de-AT')})</span>` : ''}` : '';
/* Feste Werte sofort zeigen; mit Places-Schlüssel danach live ersetzen (siehe livebewertungen) */
const sterne = (r, h) => r.allgemein ? '' : `<span class="bew" data-name="${esc(r.name)}" data-lat="${h.lat}" data-lon="${h.lon}" title="Google-Bewertung, Stand ${RESTAURANT_STAND}">${sterneHtml(r.g, r.n)}</span>`;
function livebewertungen(root = view) {
  if (!PLACES.aktiv) return;
  root.querySelectorAll('.bew[data-name]').forEach(async el => {
    const b = await bewertung(el.dataset.name, +el.dataset.lat, +el.dataset.lon);
    if (!b || !el.isConnected) return;
    if (b.g) { el.innerHTML = sterneHtml(b.g, b.n); el.title = 'Google-Bewertung, live'; }
    if (b.status === 'CLOSED_PERMANENTLY') el.innerHTML = '<span class="muted">laut Google geschlossen</span>';
    const link = el.closest('li, .tag__essen')?.querySelector(`a[data-maps="${CSS.escape(el.dataset.name)}"]`);
    if (link && b.uri) link.href = b.uri;
  });
  const q = root.querySelector('.quelle-bew');
  if (q) q.textContent = 'Bewertungen: Google Maps, live geladen.';
}
const ausgang = id => AUSGANGSHAEFEN.find(a => a.id === id) || AUSGANGSHAEFEN[3];
const basisVon = a => hafen(a.basen[0]);
const FRAPA_CAM = 'https://services.whatsupcams.com/wgt/hr_rogoznica01'; // Panorama-Drehkamera Marina Frapa (Whatsupcams)
/* Auswahl des Ausgangshafens: beliebte zuerst, dann die übrigen */
const hafenWahl = (name, gewaehlt, mitAlle = false) => `
  <div class="chips">${mitAlle ? `<label class="chip"><input type="radio" name="${name}" value="alle" ${gewaehlt === 'alle' ? 'checked' : ''}><span>Alle</span></label>` : ''}${AUSGANGSHAEFEN.filter(a => a.beliebt).map(a => `<label class="chip"><input type="radio" name="${name}" value="${a.id}" ${a.id === gewaehlt ? 'checked' : ''}><span>${esc(a.name)}</span></label>`).join('')}</div>
  <details class="weitere" ${AUSGANGSHAEFEN.some(a => !a.beliebt && a.id === gewaehlt) ? 'open' : ''}><summary>Weitere Häfen</summary>
  <div class="chips">${AUSGANGSHAEFEN.filter(a => !a.beliebt).map(a => `<label class="chip"><input type="radio" name="${name}" value="${a.id}" ${a.id === gewaehlt ? 'checked' : ''}><span>${esc(a.name)}</span></label>`).join('')}</div></details>`;

/* ---------- Wetter (Open-Meteo, ohne Schlüssel) ---------- */
const wetterCache = {};
async function ladeWetter(lat, lon) {
  const k = lat + ',' + lon;
  if (wetterCache[k]) return wetterCache[k];
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,weather_code,temperature_2m_max&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,temperature_2m&wind_speed_unit=kn&timezone=Europe%2FZagreb&forecast_days=16`;
  const r = await fetch(url);
  if (!r.ok) throw new Error('Wetter ' + r.status);
  const j = await r.json();
  const tage = j.daily.time.map((t, i) => ({
    datum: t, kn: Math.round(j.daily.wind_speed_10m_max[i]), boe: Math.round(j.daily.wind_gusts_10m_max[i]),
    dir: j.daily.wind_direction_10m_dominant[i], code: j.daily.weather_code[i], temp: Math.round(j.daily.temperature_2m_max[i])
  }));
  return (wetterCache[k] = { jetzt: j.current, tage });
}
const himmel = c => c === 0 ? 'klar' : c <= 3 ? 'wolkig' : c <= 48 ? 'Nebel' : c <= 67 ? 'Regen' : c <= 77 ? 'Schnee' : c <= 82 ? 'Schauer' : 'Gewitter';
const pfeil = dir => `<svg class="pfeil" viewBox="0 0 16 16" style="transform:rotate(${dir + 180}deg)" aria-hidden="true"><path d="M8 2v12M4 6l4-4 4 4"/></svg>`;

/* ---------- Icons ---------- */
const I = {
  start: '<path d="M3 10.5 10 4l7 6.5M5 9v7h10V9"/>',
  wissen: '<path d="M4 4h5a2 2 0 0 1 2 2v10a2 2 0 0 0-2-2H4zM16 4h-5a2 2 0 0 0-2 2v10a2 2 0 0 1 2-2h5z"/>',
  toern: '<path d="M3 15c2-1 3-1 5 0s3 1 5 0 3-1 4 0M10 3v9M10 3l5 7h-5"/>',
  charter: '<path d="M3 13h14l-2 3H5zM10 3v10M10 4l5 7h-5M10 6 6 11h4"/>',
  revier: '<circle cx="10" cy="8" r="2.5"/><path d="M10 17s-5-4.5-5-9a5 5 0 0 1 10 0c0 4.5-5 9-5 9z"/>',
  pdf: '<path d="M6 3h6l4 4v10H6zM12 3v4h4M9 11v4M7 13l2 2 2-2"/>',
  pfeil: '<path d="M4 10h11M11 6l4 4-4 4"/>',
  zurueck: '<path d="M16 10H5M9 6l-4 4 4 4"/>',
  extern: '<path d="M8 4H4v12h12v-4M11 4h5v5M16 4l-7 7"/>'
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 20 20" aria-hidden="true">${I[n]}</svg>`;

/* ---------- Router ---------- */
const routes = [
  [/^#\/?$|^#\/start$/, start, 'start'],
  [/^#\/wissen$/, wissenListe, 'wissen'],
  [/^#\/wissen\/(\w+)$/, wissenThema, 'wissen'],
  [/^#\/toern$/, toern, 'toern'],
  [/^#\/charter$/, charter, 'charter'],
  [/^#\/charter\/(\w+)$/, yachtDetail, 'charter'],
  [/^#\/revier$/, revier, 'revier'],
  [/^#\/hafen\/(\w+)$/, hafenDetail, 'revier']
];
let karte = null;
function route() {
  const h = location.hash || '#/start';
  if (karte) { karte.remove(); karte = null; }
  for (const [re, fn, tab] of routes) {
    const m = h.match(re);
    if (m) {
      document.querySelectorAll('.tabbar a').forEach(a => a.setAttribute('aria-current', a.dataset.tab === tab ? 'page' : 'false'));
      view.innerHTML = '';
      fn(...m.slice(1));
      window.scrollTo(0, 0);
      return;
    }
  }
  location.hash = '#/start';
}
window.addEventListener('hashchange', route);

/* ---------- Start ---------- */
function start() {
  const datum = S.toernDatum ? new Date(S.toernDatum) : null;
  const tage = datum ? Math.ceil((datum - new Date().setHours(0, 0, 0, 0)) / 864e5) : null;
  const offen = WISSEN.filter(w => !S.gelesen[w.id]);
  view.innerHTML = `
  <section class="hero">
    <img src="img/hero-steuer.webp" alt="Ausbilder und Kursteilnehmer am Steuerrad einer Segelyacht">
    <div class="hero__text">
      <p class="kicker">Für Absolventen von Segelprofi</p>
      <h1>Gut vorbereitet auf den nächsten Törn</h1>
    </div>
  </section>

  <section class="card toerncard">
    <label class="lbl" for="toern-datum">Mein nächster Törn beginnt am</label>
    <input type="date" id="toern-datum" value="${S.toernDatum || ''}">
    <p class="toerncard__info">${tage === null ? 'Trag dein Datum ein. Die App zeigt dir dann, was du bis dahin auffrischen solltest.'
      : tage < 0 ? 'Dieser Törn liegt hinter dir. Trag den nächsten ein.'
      : `<strong class="zahl">${tage}</strong> ${tage === 1 ? 'Tag' : 'Tage'} bis zum Ablegen. ${offen.length ? `Noch ${offen.length} von ${WISSEN.length} Themen offen.` : 'Alle Themen aufgefrischt.'}`}</p>
    ${tage !== null && tage >= 0 && tage <= 15 ? `<a class="btn btn--primary" href="#/toern">${icon('toern')}Wochenplan mit Wetter erstellen</a>` : ''}
  </section>

  <section class="sec">
    <div class="sec__head"><h2>Wind in Rogoznica</h2><a class="link" href="#/revier">Revier</a></div>
    <div class="card wind" id="wind-jetzt"><p class="muted">Wird geladen …</p></div>
    <figure class="cam cam--start"><iframe title="Live-Webcam Marina Frapa und Bucht von Rogoznica" loading="lazy" allowfullscreen scrolling="no" src="${FRAPA_CAM}"></iframe><figcaption>Marina Frapa und Bucht von Rogoznica · live</figcaption></figure>
  </section>

  <section class="sec">
    <div class="sec__head"><h2>Als Nächstes auffrischen</h2><a class="link" href="#/wissen">Alle ${WISSEN.length}</a></div>
    <ul class="rows">${(offen.length ? offen : WISSEN).slice(0, 3).map(zeileThema).join('')}</ul>
  </section>

  <section class="sec kacheln">
    <a class="kachel" href="#/toern"><img src="img/cockpit-bucht.webp" alt=""><span><strong>Törnplaner</strong>Route für eine Woche, nach Wetter und Geschmack</span></a>
    <a class="kachel" href="#/charter"><img src="img/yacht-marina.webp" alt=""><span><strong>Yacht chartern</strong>Segelyacht, Katamaran oder Motorboot</span></a>
  </section>`;

  $('#toern-datum').addEventListener('change', e => { S.toernDatum = e.target.value; speichern(); start(); });
  ladeWetter(43.526, 15.963).then(w => {
    const j = w.jetzt, heute = w.tage[0];
    $('#wind-jetzt').innerHTML = `
      <div class="wind__now">${pfeil(j.wind_direction_10m)}<span class="zahl">${Math.round(j.wind_speed_10m)}</span><span>kn<br><small>Böen ${Math.round(j.wind_gusts_10m)} kn</small></span></div>
      <div class="wind__txt"><strong>${windName({ dir: j.wind_direction_10m, kn: j.wind_speed_10m, boe: j.wind_gusts_10m })}</strong>
      <span class="muted">Heute bis ${heute.kn} kn, Böen ${heute.boe} kn, ${heute.temp} °C</span></div>`;
  }).catch(() => { $('#wind-jetzt').innerHTML = '<p class="muted">Wetter gerade nicht erreichbar.</p>'; });
}

const zeileThema = w => `
  <li><a class="row row--thema" href="#/wissen/${w.id}">
    <span class="row__bild"><img src="img/klein/${w.bild}" alt="" loading="lazy"><span>${w.nr}</span></span>
    <span class="row__name">${esc(w.titel)}<small>${esc(w.kurz)} · ${w.min} Min.</small></span>
    <span class="row__state">${S.gelesen[w.id] ? '<span class="tick" title="aufgefrischt">✓</span>' : icon('pfeil')}</span>
  </a></li>`;

/* ---------- Wissen ---------- */
function wissenListe() {
  const n = Object.keys(S.gelesen).length;
  view.innerHTML = `
  <header class="pagehead">
    <h1>Wissen</h1>
    <p class="lead">Das Wichtigste aus dem Kurs, kurz zum Nachlesen. Jedes Thema gibt es auch als PDF für die Bordmappe.</p>
    <div class="progress" role="progressbar" aria-valuenow="${n}" aria-valuemax="${WISSEN.length}"><span style="width:${n / WISSEN.length * 100}%"></span></div>
    <p class="muted small">${n} von ${WISSEN.length} aufgefrischt</p>
  </header>
  <ul class="rows">${WISSEN.map(zeileThema).join('')}</ul>
  <a class="card pdfall" href="pdf/Segelprofi-Bordmappe.pdf" download>${icon('pdf')}<span><strong>Ganze Bordmappe als PDF</strong><small>Alle ${WISSEN.length} Themen in einer Datei zum Ausdrucken</small></span></a>`;
}

function wissenThema(id) {
  const w = WISSEN.find(x => x.id === id);
  if (!w) return (location.hash = '#/wissen');
  const i = WISSEN.indexOf(w), next = WISSEN[i + 1];
  view.innerHTML = `
  <a class="back" href="#/wissen">${icon('zurueck')}Wissen</a>
  <figure class="themabild"><img src="img/${w.bild}" alt=""></figure>
  <header class="pagehead pagehead--tight">
    <p class="kicker">Thema ${w.nr} von ${WISSEN.length} · ${w.min} Min.</p>
    <h1>${esc(w.titel)}</h1>
  </header>
  ${w.abschnitte.map(([t, punkte]) => `<section class="abschnitt"><h2>${esc(t)}</h2><ul>${punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul></section>`).join('')}
  <aside class="tipp"><p class="tipp__kopf">Tipp vom Ausbilder</p><p>${esc(w.tipp)}</p></aside>
  <section class="quiz" id="quiz"><h2>Drei Fragen zur Kontrolle</h2>
    ${w.quiz.map(([f, opts, ok], qi) => `<fieldset class="frage" data-ok="${ok}"><legend>${qi + 1}. ${esc(f)}</legend>
      ${opts.map((o, oi) => `<button type="button" class="antwort" data-i="${oi}">${esc(o)}</button>`).join('')}</fieldset>`).join('')}
    <p class="quiz__ergebnis" aria-live="polite"></p>
  </section>
  <div class="aktionen">
    <a class="btn btn--secondary" href="pdf/${String(w.nr).padStart(2, '0')}-${w.id}.pdf" download>${icon('pdf')}PDF laden</a>
    ${next ? `<a class="btn btn--primary" href="#/wissen/${next.id}">Weiter: ${esc(next.titel)}</a>` : `<a class="btn btn--primary" href="#/toern">Zum Törnplaner</a>`}
  </div>`;
  let richtig = 0, beantwortet = 0;
  view.querySelectorAll('.frage').forEach(fs => {
    fs.addEventListener('click', e => {
      const b = e.target.closest('.antwort');
      if (!b || fs.dataset.done) return;
      fs.dataset.done = 1; beantwortet++;
      const ok = +fs.dataset.ok;
      fs.querySelectorAll('.antwort').forEach(x => { x.disabled = true; if (+x.dataset.i === ok) x.classList.add('is-ok'); });
      if (+b.dataset.i === ok) richtig++; else b.classList.add('is-falsch');
      if (beantwortet === w.quiz.length) {
        S.gelesen[w.id] = true; S.quiz[w.id] = richtig; speichern();
        $('.quiz__ergebnis').textContent = richtig === 3 ? 'Alle drei richtig. Thema abgehakt.' : `${richtig} von 3 richtig. Lies die markierten Punkte oben noch einmal.`;
      }
    });
  });
}

/* ---------- Törnplaner ---------- */
function naechsterSamstag() {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const chips = (name, obj, gewaehlt, typ = 'checkbox') => Object.entries(obj).map(([k, v]) =>
  `<label class="chip"><input type="${typ}" name="${name}" value="${k}" ${gewaehlt.includes(k) ? 'checked' : ''}><span>${esc(v)}</span></label>`).join('');

function toern() {
  const f = S.fragen || { ausgang: S.ausgang, start: S.toernDatum || naechsterSamstag(), maxSm: '25',
    buchten: ['einsam', 'boje'], haefen: ['klein'], kueche: ['fisch', 'urig'] };
  view.innerHTML = `
  <header class="pagehead">
    <h1>Törnplaner</h1>
    <p class="lead">Sechs Fragen, dann bekommst du einen Vorschlag für die ganze Woche. Liegt dein Start in den nächsten 15 Tagen, rechnet der Planer die Windvorhersage mit ein.</p>
  </header>
  <form id="fragen" class="form">
    <fieldset><legend><span class="q">1</span>Von wo startest du?</legend>
      ${hafenWahl('ausgang', f.ausgang)}
      <label>Anreise (meist Samstag)<input type="date" name="start" value="${f.start}" required></label>
    </fieldset>
    <fieldset><legend><span class="q">2</span>Wie weit pro Tag?</legend>
      <div class="chips">${chips('maxSm', { 15: 'Gemütlich, bis 15 sm', 25: 'Normal, bis 25 sm', 35: 'Sportlich, bis 35 sm' }, [f.maxSm], 'radio')}</div>
    </fieldset>
    <fieldset><legend><span class="q">3</span>Welche Buchten?</legend>
      <div class="chips">${chips('buchten', { einsam: 'Ruhig und einsam', belebt: 'Belebt, mit Strandbar', boje: 'Mit Bojenfeld' }, f.buchten)}</div>
    </fieldset>
    <fieldset><legend><span class="q">4</span>Welche Häfen?</legend>
      <div class="chips">${chips('haefen', { klein: 'Kleine, idyllische Häfen', stadt: 'Stadthäfen wie Split, Trogir, Hvar' }, f.haefen)}</div>
    </fieldset>
    <fieldset><legend><span class="q">5</span>Was esst ihr gern?</legend>
      <div class="chips">${chips('kueche', KUECHE, f.kueche)}</div>
    </fieldset>
    <fieldset><legend><span class="q">6</span>Fertig</legend>
      <button class="btn btn--primary btn--wide" type="submit">${icon('toern')}Woche planen</button>
    </fieldset>
  </form>
  <div id="plan"></div>`;

  const form = $('#fragen');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(form);
    S.fragen = { ausgang: fd.get('ausgang'), start: fd.get('start'), maxSm: fd.get('maxSm'),
      buchten: fd.getAll('buchten'), haefen: fd.getAll('haefen'), kueche: fd.getAll('kueche') };
    S.ausgang = S.fragen.ausgang; speichern();
    await zeigePlan(S.fragen);
  });
  if (S.fragen) zeigePlan(S.fragen);
}

async function zeigePlan(f) {
  const box = $('#plan');
  box.innerHTML = '<p class="muted center">Route wird berechnet …</p>';
  const start = new Date(f.start + 'T00:00');
  const a = ausgang(f.ausgang), b0 = basisVon(a);
  const reg = { lat: b0.lat, lon: b0.lon, zoom: 9 };
  let wetter = null, wetterHinweis = '';
  try {
    const w = await ladeWetter(+b0.lat.toFixed(2), +b0.lon.toFixed(2));
    const idx = w.tage.findIndex(t => t.datum === f.start);
    if (idx >= 0) {
      wetter = Array.from({ length: 8 }, (_, i) => w.tage[idx + i] || null);
      const bis = wetter.filter(Boolean).length;
      wetterHinweis = bis >= 8 ? 'Windvorhersage für alle Tage eingerechnet (Modell über Open-Meteo).'
        : `Windvorhersage für die ersten ${bis} Tage eingerechnet. Die übrigen Tage plant die App nach typischem Sommerwetter.`;
    } else {
      wetterHinweis = new Date(f.start) < new Date() ? 'Das Datum liegt in der Vergangenheit. Geplant ohne Wetter.'
        : 'Für dieses Datum gibt es noch keine Vorhersage. Geplant nach typischem Sommerwetter. Öffne den Planer 5 bis 7 Tage vor dem Start noch einmal, dann rechnet er mit dem echten Wind.';
    }
  } catch { wetterHinweis = 'Wetterdienst nicht erreichbar. Geplant ohne Vorhersage.'; }

  const eingabe = { basis: b0.id, start, maxSm: +f.maxSm,
    buchten: new Set(f.buchten), haefen: new Set(f.haefen), kueche: new Set(f.kueche), wetter };
  let plan = planeToern(eingabe);
  if (plan.fehler && eingabe.maxSm < 35) {
    plan = planeToern({ ...eingabe, maxSm: eingabe.maxSm + 10 });
    if (!plan.fehler) wetterHinweis += ` Von dieser Basis aus reichen ${f.maxSm} sm pro Tag nicht für eine Runde. Der Plan rechnet mit bis zu ${+f.maxSm + 10} sm.`;
  }
  if (plan.fehler) { box.innerHTML = `<p class="card warn">${plan.fehler}</p>`; return; }

  box.innerHTML = `
  <section class="planhead">
    <h2>Dein Wochenplan</h2>
    <p class="lead">${esc(plan.basis.name)} · ${fmtDatum(start)} bis ${fmtDatum(new Date(start.getTime() + 7 * 864e5))} · rund ${Math.round(plan.gesamt)} sm</p>
    <p class="small ${wetter ? '' : 'muted'}">${wetterHinweis}${start.getDay() !== 6 ? ' Hinweis: Die meisten Charterwochen beginnen am Samstag.' : ''}</p>
  </section>
  <div class="map" id="plankarte" aria-label="Karte der Route"></div>
  <ol class="tage">
    <li class="tag tag--basis"><div class="tag__datum">${fmtDatum(start)}</div><div class="tag__body"><h3>Anreise in ${esc(plan.basis.name)}</h3><p class="muted">Check-in meist ab 17 Uhr. Erst Einweisung, dann Einkauf. Am Abend Crew-Briefing: Rettungsmittel, Funk, MOB.</p></div></li>
    ${plan.tage.map(tagKarte).join('')}
    <li class="tag tag--basis"><div class="tag__datum">${fmtDatum(new Date(start.getTime() + 7 * 864e5))}</div><div class="tag__body"><h3>Check-out</h3><p class="muted">Rückgabe meist bis 9 Uhr. Schäden ehrlich melden, Kaution klären.</p></div></li>
  </ol>
  <div class="aktionen">
    <button class="btn btn--secondary" type="button" id="drucken">${icon('pdf')}Plan als PDF</button>
    <a class="btn btn--primary" href="#/charter">Passende Yacht finden</a>
  </div>
  <p class="small muted">Der Plan ist ein Vorschlag. Entscheide jeden Morgen neu nach dem aktuellen Wetterbericht und dem Zustand deiner Crew. Distanzen sind grob geschätzt.</p>`;
  $('#drucken').addEventListener('click', () => window.print());
  livebewertungen();
  zeichneKarte('plankarte', reg, [plan.basis, ...plan.tage.map(t => t.nach)], plan.tage.map(t => t.badestopp).filter(Boolean));
}

function tagKarte(t) {
  const w = t.wetter;
  const typ = TYPEN[t.nach.typ];
  const essen = t.essen.passend.length ? t.essen.passend : t.essen.alle;
  return `<li class="tag ${t.lage.stark ? 'tag--wind' : ''}">
    <div class="tag__datum">${fmtDatum(t.datum)}</div>
    <div class="tag__body">
      <h3>${t.hafentag ? `Hafentag in ${esc(t.nach.name)}` : `${esc(t.von.name.split(',')[0])} → <a href="#/hafen/${t.nach.id}">${esc(t.nach.name)}</a>`}</h3>
      <p class="tag__meta">${t.hafentag ? 'Kein Schlag, Wind abwarten' : `ca. ${Math.round(t.sm)} sm · ${fmtStd(t.std)} bei 5,5 kn`} · ${typ}${t.nach.liegen ? ', ' + t.nach.liegen : ''}</p>
      ${w ? `<p class="tag__wind">${pfeil(w.dir)}<strong>${w.kn} kn</strong>, Böen ${w.boe} kn · ${windName(w)} · ${himmel(w.code)}, ${w.temp} °C</p>` : ''}
      ${t.badestopp ? `<p>Badestopp unterwegs: <a href="#/hafen/${t.badestopp.id}">${esc(t.badestopp.name)}</a></p>` : ''}
      <p>${esc(t.nach.text)}</p>
      ${essen.length ? `<p class="tag__essen"><strong>Essen:</strong> ${essen.map(r => r.allgemein ? esc(r.name) : `<a href="${mapsUrl(r, t.nach)}" data-maps="${esc(r.name)}" target="_blank" rel="noopener">${esc(r.name)}</a> ${sterne(r, t.nach)}`).join(' · ')}</p>` : ''}
      ${t.hinweis ? `<p class="tag__hinweis">${esc(t.hinweis)}</p>` : ''}
    </div></li>`;
}
const fmtStd = h => { const m = Math.round(h * 60 / 15) * 15; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} h`; };

/* ---------- Karte (Leaflet, OpenStreetMap) ---------- */
function zeichneKarte(elId, reg, route = null, extra = []) {
  if (!window.L) { $('#' + elId).innerHTML = '<p class="muted center">Karte nicht verfügbar.</p>'; return; }
  karte = L.map(elId, { scrollWheelZoom: false, attributionControl: true }).setView([reg.lat, reg.lon], reg.zoom);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 15, attribution: '© OpenStreetMap' }).addTo(karte);
  const punkt = (h, cls) => L.circleMarker([h.lat, h.lon], { radius: cls === 'basis' ? 8 : 6, weight: 2, color: '#1d2530', fillColor: cls === 'basis' ? '#2c5877' : cls === 'bade' ? '#f3f1ec' : '#ffffff', fillOpacity: 1 })
    .bindTooltip(h.name).on('click', () => { location.hash = '#/hafen/' + h.id; });
  if (route) {
    L.polyline(route.map(h => [h.lat, h.lon]), { color: '#2c5877', weight: 3, dashArray: '6 6' }).addTo(karte);
    route.forEach((h, i) => punkt(h, i === 0 ? 'basis' : '').addTo(karte));
    extra.forEach(h => punkt(h, 'bade').addTo(karte));
    karte.fitBounds(L.latLngBounds(route.map(h => [h.lat, h.lon])).pad(0.15));
  } else {
    extra.forEach(h => punkt(h, h.basis ? 'basis' : '').addTo(karte));
    if (extra.length > 1) karte.fitBounds(L.latLngBounds(extra.map(h => [h.lat, h.lon])).pad(0.1));
  }
}

/* ---------- Revier: Wetter, Webcams, Hafenführer ---------- */
function revier() {
  const a = ausgang(S.ausgang), b0 = basisVon(a);
  const reg = { ...REGIONEN[a.region], lat: b0.lat, lon: b0.lon };
  const filter = S.hafenFilter || 'alle';
  const nah = HAEFEN.map(h => [h, sm(b0, h)]).filter(([, d]) => d <= 45).sort((x, y) => x[1] - y[1]);
  const liste = nah.filter(([h]) => filter === 'alle' || (filter === 'hafen' && ['marina', 'klein', 'stadt'].includes(h.typ)) || (filter === 'bucht' && ['bucht', 'boje'].includes(h.typ)));
  view.innerHTML = `
  <header class="pagehead">
    <h1>Revier</h1>
    <p class="lead">Wetter, Webcams und Häfen rund um deinen Ausgangshafen.</p>
    <form id="revierwahl">${hafenWahl('ausgang', a.id)}</form>
    <p class="muted small">Fahrgebiet ${esc(reg.name)}: ${esc(reg.sub)}</p>
  </header>

  <section class="sec"><div class="sec__head"><h2>Wind diese Woche</h2></div>
    <div class="woche" id="woche"><p class="muted">Wird geladen …</p></div>
    <div class="windy"><iframe title="Windkarte von Windy für ${esc(reg.name)}" loading="lazy"
      src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=kt&zoom=${reg.zoom}&overlay=wind&product=ecmwf&level=surface&lat=${reg.lat}&lon=${reg.lon}&detailLat=${reg.lat}&detailLon=${reg.lon}&marker=true&message=true"></iframe></div>
  </section>

  <section class="sec"><div class="sec__head"><h2>Webcams</h2></div>
    ${reg.webcams.filter(c => c.embed).map(c => `<figure class="cam"><iframe title="Webcam ${esc(c.name)}" loading="lazy" allowfullscreen scrolling="no" src="${c.embed}"></iframe><figcaption>${esc(c.name)} · live</figcaption></figure>`).join('')}
    <ul class="camlist">${reg.webcams.filter(c => c.url).map(c => `<li><a href="${c.url}" target="_blank" rel="noopener">${esc(c.name)}${icon('extern')}</a></li>`).join('')}</ul>
  </section>

  <section class="sec"><div class="sec__head"><h2>Hafenführer</h2><span class="muted small">bis 45 sm von ${esc(a.name)}</span></div>
    <div class="map" id="revierkarte"></div>
    <div class="seg seg--small">${[['alle', 'Alle'], ['hafen', 'Häfen'], ['bucht', 'Buchten']].map(([k, v]) => `<button data-filter="${k}" aria-selected="${k === filter}">${v}</button>`).join('')}</div>
    <ul class="rows">${liste.map(([h, d]) => `<li><a class="row" href="#/hafen/${h.id}"><span class="row__name">${esc(h.name)}<small>${d < 1 ? 'Ausgangshafen' : `ca. ${Math.round(d)} sm`} · ${TYPEN[h.typ]} · Bora ${schutzTxt(h.bora)}, Jugo ${schutzTxt(h.jugo)}</small></span>${icon('pfeil')}</a></li>`).join('')}</ul>
  </section>`;

  $('#revierwahl').addEventListener('change', e => { S.ausgang = e.target.value; speichern(); route(); });
  view.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => { S.hafenFilter = b.dataset.filter; speichern(); route(); }));
  zeichneKarte('revierkarte', { lat: b0.lat, lon: b0.lon, zoom: 9 }, null, nah.map(([h]) => h));
  ladeWetter(+b0.lat.toFixed(2), +b0.lon.toFixed(2)).then(w => {
    $('#woche').innerHTML = w.tage.slice(0, 7).map(t => {
      const l = windLage(t);
      return `<div class="wtag ${l.sehrStark ? 'is-sehrstark' : l.stark ? 'is-stark' : ''}"><span class="wtag__d">${new Date(t.datum + 'T00:00').toLocaleDateString('de-AT', { weekday: 'short' })}</span>${pfeil(t.dir)}<span class="wtag__kn">${t.kn}</span><span class="wtag__b">${t.boe}</span></div>`;
    }).join('') + '<p class="small muted woche__legende">Wind und Böen in Knoten, Tageshöchstwerte</p>';
  }).catch(() => { $('#woche').innerHTML = '<p class="muted">Wetter gerade nicht erreichbar.</p>'; });
}
const schutzTxt = n => ['offen', 'mäßig', 'geschützt'][n];

function hafenDetail(id) {
  const h = hafen(id);
  if (!h) return (location.hash = '#/revier');
  const naechste = HAEFEN.filter(x => x.id !== h.id)
    .map(x => [x, sm(h, x)]).sort((a, b) => a[1] - b[1]).slice(0, 4);
  view.innerHTML = `
  <a class="back" href="#/revier">${icon('zurueck')}Revier</a>
  <header class="pagehead pagehead--tight">
    <p class="kicker">${TYPEN[h.typ]}${h.basis ? ' · Charterbasis' : ''}</p>
    <h1>${esc(h.name)}</h1>
    <p class="lead">${esc(h.text)}</p>
  </header>
  <dl class="facts">
    <div><dt>Liegen</dt><dd>${esc(h.liegen || '–')}</dd></div>
    <div><dt>Bei Bora</dt><dd>${schutzTxt(h.bora)}</dd></div>
    <div><dt>Bei Jugo</dt><dd>${schutzTxt(h.jugo)}</dd></div>
    <div><dt>Position</dt><dd>${h.lat.toFixed(3)} N, ${h.lon.toFixed(3)} E</dd></div>
  </dl>
  <div class="map map--small" id="hafenkarte"></div>
  <section class="sec"><h2>Essen</h2>
    <ul class="essen">${h.essen.map(r => `<li><span class="essen__kopf"><strong>${esc(r.name)}</strong>${sterne(r, h)}</span><span class="muted">${r.tags.map(x => KUECHE[x]).join(', ')}</span>${r.hinweis ? `<small>${esc(r.hinweis)}</small>` : ''}${r.allgemein ? '' : `<a class="essen__maps" href="${mapsUrl(r, h)}" data-maps="${esc(r.name)}" target="_blank" rel="noopener">In Google Maps öffnen</a>`}</li>`).join('')}</ul>
    ${h.essen.some(r => r.g) || PLACES.aktiv ? `<p class="small muted quelle-bew">Sterne: Google-Bewertung mit Anzahl der Bewertungen, Stand ${RESTAURANT_STAND}. Aktuelle Werte in Google Maps.</p>` : ''}
  </section>
  <section class="sec"><h2>In der Nähe</h2>
    <ul class="rows">${naechste.map(([x, d]) => `<li><a class="row" href="#/hafen/${x.id}"><span class="row__name">${esc(x.name)}<small>${TYPEN[x.typ]} · ca. ${Math.round(d)} sm</small></span>${icon('pfeil')}</a></li>`).join('')}</ul>
  </section>
  <p class="small muted">Angaben ohne Gewähr. Hafenhandbuch und Seekarte gehen vor.</p>`;
  livebewertungen();
  karte = L.map('hafenkarte', { scrollWheelZoom: false, zoomControl: false }).setView([h.lat, h.lon], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 16, attribution: '© OpenStreetMap' }).addTo(karte);
  L.circleMarker([h.lat, h.lon], { radius: 8, weight: 2, color: '#1d2530', fillColor: '#2c5877', fillOpacity: 1 }).addTo(karte);
}

/* ---------- Charter ---------- */
function charter() {
  const f = S.charterFilter || { ausgang: S.ausgang, start: S.toernDatum || naechsterSamstag(), typ: 'alle', kabinen: '0', budget: '0' };
  view.innerHTML = `
  <header class="pagehead">
    <h1>Yacht chartern</h1>
    <p class="lead">Wähl Ausgangshafen, Woche und Bootstyp. Wir prüfen die Verfügbarkeit und schicken dir ein festes Angebot.</p>
  </header>
  <form id="cfilter" class="form form--filter">
    <div><p class="lbl">Ausgangshafen</p>${hafenWahl('ausgang', f.ausgang, true)}</div>
    <label>Woche ab<input type="date" name="start" value="${f.start}"></label>
    <div class="seg" role="radiogroup">${[['alle', 'Alle'], ...Object.entries(YACHTTYP)].map(([k, v]) => `<label class="segopt"><input type="radio" name="typ" value="${k}" ${k === f.typ ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div>
    <div class="two">
      <label>Kabinen<select name="kabinen">${[['0', 'egal'], ['2', 'ab 2'], ['3', 'ab 3'], ['4', 'ab 4']].map(([k, v]) => `<option value="${k}" ${k === f.kabinen ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label>Budget pro Woche<select name="budget">${[['0', 'egal'], ['3500', 'bis 3.500 €'], ['5500', 'bis 5.500 €'], ['8000', 'bis 8.000 €']].map(([k, v]) => `<option value="${k}" ${k === f.budget ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    </div>
  </form>
  <p class="small muted" id="ctreffer"></p>
  <div class="yachten" id="yachten"></div>`;
  const form = $('#cfilter');
  const render = () => {
    const fd = new FormData(form);
    const g = Object.fromEntries(fd); S.charterFilter = g; speichern();
    const saison = saisonFaktor(g.start);
    const basen = g.ausgang === 'alle' ? null : ausgang(g.ausgang).basen;
    const list = YACHTEN.filter(y => !basen || basen.includes(y.basis))
      .filter(y => g.typ === 'alle' || y.typ === g.typ)
      .filter(y => y.kabinen >= +g.kabinen)
      .map(y => ({ ...y, preis: Math.round((y.preisVon + (y.preisBis - y.preisVon) * saison) / 50) * 50 }))
      .filter(y => !+g.budget || y.preis <= +g.budget)
      .sort((a, b) => a.preis - b.preis);
    $('#ctreffer').textContent = `${list.length} ${list.length === 1 ? 'Yacht' : 'Yachten'} · Richtpreise für die Woche ab ${fmtDatum(new Date(g.start + 'T00:00'))}, ohne Kaution und Nebenkosten`;
    $('#yachten').innerHTML = list.map(y => `
      <a class="yacht" href="#/charter/${y.id}">
        <img src="img/${y.bild}" alt="" loading="lazy">
        <div class="yacht__body">
          <p class="kicker">${YACHTTYP[y.typ]} · ${y.jahr}</p>
          <h3>${esc(y.modell)}</h3>
          <p class="muted small">${y.laenge.toFixed(1).replace('.', ',')} m · ${y.kabinen} Kabinen · ${y.kojen} Kojen · ${esc(hafen(y.basis).name)}</p>
          <p class="yacht__preis">ab ${euro(y.preis)} <small>/ Woche</small></p>
        </div></a>`).join('') || `<p class="card">In ${g.ausgang === 'alle' ? 'der Auswahl' : esc(ausgang(g.ausgang).name)} zeigt die App gerade keine passende Yacht. Lass Budget und Kabinen offen oder frag uns direkt: Für fast jeden Hafen finden wir ein Boot.</p>`;
  };
  form.addEventListener('change', render); render();
}
/* Grobe Saisonkurve: 0 Vor-/Nachsaison bis 1 Hochsommer */
function saisonFaktor(iso) {
  const m = new Date(iso + 'T00:00').getMonth() + 1;
  return ({ 4: .1, 5: .3, 6: .6, 7: 1, 8: 1, 9: .5, 10: .1 })[m] ?? 0;
}

function yachtDetail(id) {
  const y = YACHTEN.find(x => x.id === id);
  if (!y) return (location.hash = '#/charter');
  const g = S.charterFilter || { start: naechsterSamstag() };
  const preis = Math.round((y.preisVon + (y.preisBis - y.preisVon) * saisonFaktor(g.start)) / 50) * 50;
  const b = hafen(y.basis);
  view.innerHTML = `
  <a class="back" href="#/charter">${icon('zurueck')}Alle Yachten</a>
  <div class="galerie" tabindex="0" aria-label="Fotos der ${esc(y.modell)}">${y.fotos.map((f, i) => `<img src="img/${f}" alt="${esc(y.modell)}, Foto ${i + 1}" ${i ? 'loading="lazy"' : ''}>`).join('')}</div>
  ${y.fotos.length > 1 ? `<p class="galerie__hinweis small muted">${y.fotos.length} Fotos, zum Blättern wischen</p>` : ''}
  <header class="pagehead pagehead--tight">
    <p class="kicker">${YACHTTYP[y.typ]} · Baujahr ${y.jahr}</p>
    <h1>${esc(y.modell)}</h1>
  </header>
  <dl class="facts">
    <div><dt>Länge</dt><dd>${y.laenge.toFixed(1).replace('.', ',')} m</dd></div>
    <div><dt>Kabinen</dt><dd>${y.kabinen}</dd></div>
    <div><dt>Kojen</dt><dd>${y.kojen}</dd></div>
    <div><dt>Basis</dt><dd><a href="#/hafen/${b.id}">${esc(b.name)}</a></dd></div>
  </dl>
  <p class="yacht__preis yacht__preis--gross">ab ${euro(preis)} <small>pro Woche ab ${fmtDatum(new Date(g.start + 'T00:00'))}</small></p>
  <p class="small muted">Richtpreis. Das verbindliche Angebot enthält Kaution, Endreinigung, Transitlog und Extras.</p>

  <form class="form" id="anfrage">
    <h2>Unverbindlich anfragen</h2>
    <div class="two">
      <label>Woche ab<input type="date" name="start" value="${g.start}" required></label>
      <label>Personen<input type="number" name="personen" min="1" max="${y.kojen}" value="${Math.min(4, y.kojen)}" required></label>
    </div>
    <div class="chips">${chips('extras', { skipper: 'Skipper', hostess: 'Hostess', sup: 'SUP-Board', aussenborder: 'Außenborder fürs Beiboot' }, [])}</div>
    <label>Name<input name="name" autocomplete="name" required></label>
    <div class="two">
      <label>E-Mail<input type="email" name="email" autocomplete="email" required></label>
      <label>Telefon<input type="tel" name="tel" autocomplete="tel"></label>
    </div>
    <label>Nachricht<textarea name="nachricht" rows="3" placeholder="Erfahrung der Crew, Wünsche, Fragen"></textarea></label>
    <label class="check"><input type="checkbox" name="ok" required><span>Ich bin einverstanden, dass Segelprofi meine Anfrage zur Bearbeitung an den Charterpartner ${esc(CHARTER.partner)} weitergibt. Mehr dazu in der <a href="https://www.segelprofi.at/datenschutz" target="_blank" rel="noopener">Datenschutzerklärung</a>.</span></label>
    <button class="btn btn--primary btn--wide" type="submit">Anfrage senden</button>
  </form>`;
  $('#anfrage').addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.extras = new FormData(e.target).getAll('extras');
    const res = await CHARTER.anfrage({ yacht: y, basis: b.name, ...d });
    view.innerHTML = `
    <section class="danke">
      <h1>Danke, ${esc(d.name.split(' ')[0])}.</h1>
      <p class="lead">Deine Anfrage für die ${esc(y.modell)} ab ${fmtDatum(new Date(d.start + 'T00:00'))} ist angekommen.</p>
      <p>Unser Charterpartner <strong>${esc(CHARTER.partner)}</strong> prüft die Verfügbarkeit und schickt dir innerhalb von 24 Stunden ein verbindliches Angebot an ${esc(d.email)}. Gezahlt wird erst, wenn du das Angebot annimmst.</p>
      ${res.demo ? '<p class="card small">Prototyp: Es wurde nichts verschickt. Im Livebetrieb geht die Anfrage direkt an den Charterpartner.</p>' : ''}
      <div class="aktionen"><a class="btn btn--secondary" href="#/wissen/uebernahme">Checkliste Yachtübernahme</a><a class="btn btn--primary" href="#/toern">Route planen</a></div>
    </section>`;
    window.scrollTo(0, 0);
  });
}

route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
