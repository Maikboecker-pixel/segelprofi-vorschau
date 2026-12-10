// Fragen-Baukasten: vorgegebene Fragen mit Sofort-Antwort, daraus eine fertige Nachricht
import { KONTAKT } from './data.js';
const $ = s => document.querySelector(s);

/* Antworten bitte von Helmut gegenlesen lassen. id wird als ?thema=… vorausgewählt. */
const FRAGEN = [
  ['Kurse und Prüfung', [
    ['welcherkurs', 'Welcher Kurs passt zu mir?', 'Für Kroatien reicht das Küstenpatent. Zum Chartern im Mittelmeer empfehlen wir FB 2 mit IC. Der Kursfinder auf der Kursseite hilft in drei Fragen.'],
    ['anerkennung', 'Wird der österreichische Schein in Kroatien und beim Charter anerkannt?', 'Ja. FB 2 und FB 3 führen zum amtlichen International Certificate (IC). Ab 2027 beantragst du das IC direkt über Segelprofi und bekommst zusätzlich das kroatische Küstenpatent.'],
    ['kuestenpatent', 'Wie läuft die Küstenpatent-Prüfung in Šibenik ab?', 'Eine Prüfung vor der Kommission im Hafenamt Šibenik, vor allem mündlich: Navigation, Vorschriften, Wetter, Seemannschaft, dazu Kartenarbeit und Knoten. Wir bereiten dich vor und fahren gemeinsam hin.'],
    ['vorkenntnisse', 'Brauche ich Vorkenntnisse?', 'Für Küstenpatent und Skipperstart nicht. Für FB 2 solltest du schon ein paar Tage auf einer Yacht verbracht haben, die Voraussetzungen stehen im Infoblatt.'],
    ['durchfallen', 'Was passiert, wenn ich die Prüfung nicht bestehe?', 'Du kannst die Prüfung wiederholen. Wann und zu welchen Kosten, besprechen wir persönlich mit dir.'],
    ['fb4', 'Bietet ihr FB 1, FB 4 oder Spezialkurse an?', 'Ja, FB 4 Hochsee sowie Funk, Sicherheit, Radar und GPS. Termine und Preise vereinbaren wir individuell.']
  ]],
  ['Unterkunft und Anreise', [
    ['schlafen', 'Schlafe ich an Bord oder an Land?', 'An Land im Marina Frapa Resort, mit Frühstück, Pool und Restaurants direkt an der Marina.'],
    ['zimmerpreis', 'Was kostet das Zimmer?', 'Pro Person und Nacht mit Frühstück: 75 € im Doppelzimmer und 95 € im Einzelzimmer (April bis Juni, September, Oktober), im Juli und August 100 € und 165 €.'],
    ['anreise', 'Wie komme ich nach Rogoznica?', 'Mit dem Auto über Split oder Šibenik, oder per Flug nach Split. Vom Flughafen bringt dich unser Shuttle für 50 € pro Strecke.'],
    ['familie', 'Kann meine Familie oder mein Hund mitkommen?', 'Ja. Begleitpersonen wohnen im selben Hotel, ein Hund kostet 17 € pro Nacht.']
  ]],
  ['Buchung und Zahlung', [
    ['zahlung', 'Wann und wie bezahle ich?', 'Nach der Buchung bekommst du die Rechnung per E-Mail mit allen Zahlungsdaten.'],
    ['storno', 'Was passiert, wenn ich absagen muss?', 'Es gelten unsere AGB. Ruf uns bitte so früh wie möglich an, oft finden wir einen anderen Termin.'],
    ['gutschein', 'Kann ich einen Kurs verschenken?', 'Ja, wir stellen dir einen Gutschein über einen Kurs oder einen Betrag aus.'],
    ['ausbilder', 'Kann ich mir meinen Ausbilder aussuchen?', 'Ja. Wir sind vier Ausbilder. Warst du schon einmal mit einem von uns auf dem Wasser, trag ihn beim Buchen als Wunschausbilder ein. Wir bestätigen das, sobald der Einsatzplan für deine Woche steht.']
  ]]
];

const ziel = new URLSearchParams(location.search).get('thema');
$('[data-fragen]').innerHTML = FRAGEN.map(([gruppe, liste], gi) => `
  <div class="step">
    <p class="step__num">Thema ${gi + 1} von ${FRAGEN.length}</p>
    <h2>${gruppe}</h2>
    <div class="qlist">${liste.map(([id, frage, antwort]) => `
      <label class="q"><input type="checkbox" name="q" value="${id}" ${id === ziel ? 'checked' : ''}>
        <span>${frage}<span class="q__answer">${antwort}</span></span></label>`).join('')}
    </div>
  </div>`).join('');

const alle = Object.fromEntries(FRAGEN.flatMap(([, l]) => l.map(([id, f, a]) => [id, f])));
const form = $('#fragen');

function text() {
  const d = new FormData(form);
  const fragen = d.getAll('q').map(id => '- ' + alle[id]);
  const an = d.get('an') === 'helmut' ? 'Hallo Helmut,' : 'Hallo Segelprofi-Team,';
  const teile = [an, ''];
  if (fragen.length) teile.push('ich habe die Antworten auf der Website gelesen und möchte zu diesen Punkten noch mehr wissen:', ...fragen, '');
  if (d.get('text')?.trim()) teile.push(d.get('text').trim(), '');

  teile.push('Viele Grüße', d.get('name') || '', d.get('email') || '');
  return teile.join('\n');
}
function betreff() {
  return new FormData(form).get('an') === 'helmut' ? 'Persönliche Frage an Helmut Blaschek' : 'Frage zu den Kursen';
}
const leer = () => { const d = new FormData(form); return !d.getAll('q').length && !d.get('text')?.trim(); };
function update() {
  const t = text();
  $('[data-preview]').textContent = leer() ? 'Hake oben Fragen an oder schreib deine eigene.' : t;
  $('[data-wa]').toggleAttribute('aria-disabled', leer());
  $('[data-wa]').href = `https://wa.me/${KONTAKT.whatsapp}?text=${encodeURIComponent(t)}`;
  $('[data-an-hinweis]').textContent = new FormData(form).get('an') === 'helmut'
    ? 'Helmut liest persönliche Nachrichten selbst. Auf dem Wasser kann die Antwort ein, zwei Tage dauern.'
    : 'Das Büro beantwortet Fragen zu Terminen, Zimmern und Rechnungen meist am selben Werktag.';
}
$('[data-wa]').addEventListener('click', e => { if (leer()) { e.preventDefault(); $('[data-status]').textContent = 'Hake mindestens eine Frage an oder schreib deine eigene.'; } });
form.addEventListener('input', update);
form.addEventListener('change', update);
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const errs = [];
  const set = (id, bad) => { const f = $('#' + id); f.setAttribute('aria-invalid', bad); $('#' + id + '-err').hidden = !bad; if (bad) errs.push(f); };
  if (leer()) { $('[data-status]').textContent = 'Hake mindestens eine Frage an oder schreib deine eigene.'; return; }
  set('q-name', !d.name?.trim());
  set('q-email', !/^\S+@\S+\.\S+$/.test(d.email || ''));
  if (errs.length) { $('[data-status]').textContent = `Bitte prüfe ${errs.length} ${errs.length === 1 ? 'Angabe' : 'Angaben'}.`; errs[0].focus(); return; }
  // Persönliche Nachrichten an Helmut laufen über dieselbe Büroadresse, mit eigenem Betreff (eigene Adresse hier eintragen, falls gewünscht).
  location.href = `mailto:${KONTAKT.email}?subject=${encodeURIComponent(betreff())}&body=${encodeURIComponent(text())}`;
  $('[data-status]').textContent = 'Dein E-Mail-Programm öffnet sich mit der fertigen Nachricht. Du musst sie dort nur noch absenden.';
});
update();
