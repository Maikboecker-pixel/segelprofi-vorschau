/* Lichterführung und Tagsignale auf einen Blick (nach KVR / COLREGs).
   Jedes Bild zeigt das Fahrzeug von vorn gesehen: links siehst du sein grünes Steuerbordlicht, rechts sein rotes Backbordlicht.
   Koordinaten im Feld 100 x 100. Lichtfarben: w = weiß, r = rot, g = grün, y = gelb.
   Tagsignale: ball, kegel_ab (Spitze unten), kegel_auf, rhombus, zylinder, fischer (zwei Kegel, Spitzen zusammen). */

const SEITE = [[36, 72, 'g'], [64, 72, 'r']];
const TOPP = y => [50, y, 'w'];

export const LICHTER = [
  {
    titel: 'Segelyacht in Fahrt',
    nacht: 'Seitenlichter und Hecklicht. Bis 20 m auch als Dreifarbenlaterne im Masttopp.',
    lichter: [...SEITE],
    tag: [], tagText: 'kein Signal'
  },
  {
    titel: 'Segelyacht mit Dreifarbenlaterne',
    nacht: 'Rot, grün und weiß in einer Laterne ganz oben am Mast. Nur unter Segeln, nie unter Motor.',
    lichter: [[46, 14, 'g'], [54, 14, 'r']],
    tag: [], tagText: 'kein Signal'
  },
  {
    titel: 'Maschinenfahrzeug unter 50 m',
    nacht: 'Topplicht, Seitenlichter und Hecklicht. So fährt auch deine Yacht unter Motor.',
    lichter: [TOPP(30), ...SEITE],
    tag: ['kegel_ab'], tagText: 'Segler unter Motor: Kegel, Spitze unten'
  },
  {
    titel: 'Maschinenfahrzeug ab 50 m',
    nacht: 'Zwei Topplichter, das hintere höher. Seitenlichter und Hecklicht. Großes Schiff: früh Abstand halten.',
    lichter: [TOPP(16), TOPP(36), ...SEITE],
    tag: [], tagText: 'kein Signal'
  },
  {
    titel: 'Vor Anker unter 50 m',
    nacht: 'Ein weißes Rundumlicht, gut sichtbar. Keine Seitenlichter.',
    lichter: [TOPP(22)],
    tag: ['ball'], tagText: 'ein Ball'
  },
  {
    titel: 'Vor Anker ab 50 m',
    nacht: 'Zwei weiße Rundumlichter: vorn höher, achtern tiefer. Große Schiffe beleuchten zusätzlich das Deck.',
    lichter: [[40, 20, 'w'], [60, 46, 'w']],
    tag: ['ball'], tagText: 'ein Ball'
  },
  {
    titel: 'Manövrierunfähig',
    nacht: 'Zwei rote Rundumlichter übereinander. Macht es Fahrt, auch Seitenlichter und Hecklicht.',
    merk: 'Rot über Rot, der Kapitän ist tot.',
    lichter: [[50, 18, 'r'], [50, 34, 'r'], ...SEITE],
    tag: ['ball', 'ball'], tagText: 'zwei Bälle'
  },
  {
    titel: 'Manövrierbehindert',
    nacht: 'Rot, weiß, rot übereinander. In Fahrt zusätzlich Topplicht, Seitenlichter und Hecklicht. Zum Beispiel Bagger, Kabelleger, Taucherboot.',
    lichter: [[50, 12, 'r'], [50, 26, 'w'], [50, 40, 'r'], ...SEITE],
    tag: ['ball', 'rhombus', 'ball'], tagText: 'Ball, Rhombus, Ball'
  },
  {
    titel: 'Tiefgangbehindert',
    nacht: 'Drei rote Rundumlichter übereinander, dazu die Lichter eines Maschinenfahrzeugs. Es kann das Fahrwasser nicht verlassen.',
    lichter: [[50, 10, 'r'], [50, 24, 'r'], [50, 38, 'r'], ...SEITE],
    tag: ['zylinder'], tagText: 'Zylinder'
  },
  {
    titel: 'Fischer beim Fischen',
    nacht: 'Rot über weiß. Macht er Fahrt, auch Seitenlichter und Hecklicht. Netze können weit draußen liegen.',
    merk: 'Rot über Weiß: Fischer bei der Arbeit.',
    lichter: [[50, 22, 'r'], [50, 38, 'w'], ...SEITE],
    tag: ['fischer'], tagText: 'zwei Kegel, Spitzen zusammen'
  },
  {
    titel: 'Trawler beim Schleppen',
    nacht: 'Grün über weiß. Macht er Fahrt, auch Seitenlichter und Hecklicht.',
    merk: 'Grün über Weiß: Trawler mit Netz.',
    lichter: [[50, 22, 'g'], [50, 38, 'w'], ...SEITE],
    tag: ['fischer'], tagText: 'zwei Kegel, Spitzen zusammen'
  },
  {
    titel: 'Lotsenfahrzeug im Dienst',
    nacht: 'Weiß über rot. In Fahrt zusätzlich Seitenlichter und Hecklicht.',
    merk: 'Weiß über Rot: Lotse im Boot.',
    lichter: [[50, 22, 'w'], [50, 38, 'r'], ...SEITE],
    tag: [], tagText: 'Flagge H'
  },
  {
    titel: 'Festgekommen',
    nacht: 'Ankerlicht und zwei rote Rundumlichter übereinander.',
    lichter: [[40, 16, 'w'], [50, 30, 'r'], [50, 46, 'r']],
    tag: ['ball', 'ball', 'ball'], tagText: 'drei Bälle'
  },
  {
    titel: 'Schleppverband',
    nacht: 'Schlepper mit zwei Topplichtern übereinander, ab 200 m Schlepplänge drei. Achtern ein gelbes Schlepplicht über dem Hecklicht. Nie zwischen Schlepper und Anhang durchfahren.',
    lichter: [TOPP(20), TOPP(36), ...SEITE],
    tag: ['rhombus'], tagText: 'ab 200 m: Rhombus'
  }
];

const FARBE = { w: '#fffdf2', r: '#ff4d4d', g: '#3ee07a', y: '#ffd23e' };
const NAME = { w: 'weiß', r: 'rot', g: 'grün', y: 'gelb' };

function nachtBild(e, i) {
  const glow = `lg${i}`;
  const punkte = e.lichter.map(([x, y, c]) =>
    `<circle cx="${x}" cy="${y}" r="9" fill="${FARBE[c]}" opacity=".28" filter="url(#${glow})"/><circle cx="${x}" cy="${y}" r="4.2" fill="${FARBE[c]}"/>`).join('');
  const label = `Nachts von vorn: ${e.lichter.map(([, , c]) => NAME[c]).join(', ')}`;
  return `<svg class="licht__nacht" viewBox="0 0 100 100" role="img" aria-label="${label}">
    <defs><filter id="${glow}" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="3"/></filter></defs>
    <rect width="100" height="100" rx="12" fill="#0f1a2b"/>
    <path d="M10 92c12-3 22-3 40 0s28 3 40 0" stroke="#24364f" stroke-width="2" fill="none"/>
    <line x1="50" y1="8" x2="50" y2="78" stroke="#2f4562" stroke-width="2"/>
    <path d="M30 78h40l-6 10H36z" fill="#2a3c56"/>
    ${punkte}
  </svg>`;
}

function form(t, y) {
  switch (t) {
    case 'ball': return `<circle cx="20" cy="${y}" r="6"/>`;
    case 'kegel_ab': return `<path d="M13 ${y - 6}h14l-7 12z"/>`;
    case 'kegel_auf': return `<path d="M20 ${y - 6}l7 12H13z"/>`;
    case 'rhombus': return `<path d="M20 ${y - 7}l6 7-6 7-6-7z"/>`;
    case 'zylinder': return `<rect x="15" y="${y - 7}" width="10" height="14"/>`;
    case 'fischer': return `<path d="M13 ${y - 12}h14l-7 11zM20 ${y + 1}l7 11H13z"/>`;
  }
  return '';
}

function tagBild(e) {
  if (!e.tag.length) return '';
  const schritt = 15, hoehe = e.tag.reduce((s, t) => s + (t === 'fischer' ? 2 : 1), 0) * schritt;
  let y = 50 - hoehe / 2 + schritt / 2, out = '';
  for (const t of e.tag) {
    if (t === 'fischer') { y += schritt / 2; out += form(t, y); y += schritt * 1.5; }
    else { out += form(t, y); y += schritt; }
  }
  return `<svg class="licht__tag" viewBox="0 0 40 100" role="img" aria-label="Tagsignal: ${e.tagText}">
    <rect width="40" height="100" rx="8" fill="#e6e2d9"/>
    <line x1="20" y1="6" x2="20" y2="94" stroke="#b9b2a4" stroke-width="1.5"/>
    <g fill="#1d2530">${out}</g>
  </svg>`;
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function lichterListe() {
  return `<section class="lichter" id="lichter-liste">
    <h2>Lichter und Tagsignale auf einen Blick</h2>
    <p class="muted small">Alle Bilder zeigen das Fahrzeug von vorn. Links siehst du sein grünes Steuerbordlicht, rechts sein rotes Backbordlicht. Daneben das Signal, das am Tag gezeigt wird.</p>
    <ul class="lichter__liste">
      ${LICHTER.map((e, i) => `<li class="licht">
        <div class="licht__bilder">${nachtBild(e, i)}${tagBild(e)}</div>
        <div class="licht__text">
          <h3>${esc(e.titel)}</h3>
          <p>${esc(e.nacht)}</p>
          <p class="licht__tagtext"><strong>Am Tag:</strong> ${esc(e.tagText)}</p>
          ${e.merk ? `<p class="licht__merk">${esc(e.merk)}</p>` : ''}
        </div>
      </li>`).join('')}
    </ul>
  </section>`;
}
