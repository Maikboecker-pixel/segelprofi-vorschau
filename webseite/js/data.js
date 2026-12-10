/* Segelprofi: alle Kurs-, Termin-, Ausbilder- und Preisdaten an einer Stelle.
   Sobald ein Buchungssystem angebunden ist, lädt js/booking-adapter.js Termine und freie Plätze live
   und überschreibt TERMINE. Bis dahin pflegt das Büro die Liste hier (Stand: segelprofi.at, 10.12.2026). */

export const KURSE = {
  kp:  { name: 'Kroatisches Küstenpatent', kurz: 'Küstenpatent', tage: 3, preis: 790, statt: 1010,
         info: 'Sonntag bis Mittwoch, Prüfung beim Hafenamt Šibenik (Boat Skipper B)', rhythmus: 'woechentlich' },
  ss:  { name: 'Skipperstart International (Segel und Motor)', kurz: 'Skipperstart', tage: 5, preis: 1699, statt: 1884,
         info: 'Segel und Motor, SRC-Funkkurs, Küstenpatent und FB 3 Prüfungsgebühren inklusive', rhythmus: 'kurswochen' },
  ssm: { name: 'Skipperstart International (nur Motor)', kurz: 'Skipperstart Motor', tage: 5, preis: 1499, statt: 1624,
         info: 'Motor, SRC-Funkkurs, Küstenpatent und FB 3 Prüfungsgebühren inklusive', rhythmus: 'kurswochen' },
  fb2: { name: 'FB 2 Segel und Motor mit IC', kurz: 'FB 2', tage: 4, preis: 1999, statt: 2164,
         info: 'Amtliches International Certificate bis 20 Seemeilen, SRC-Funkkurs und ab 2027 Küstenpatent inklusive', rhythmus: 'kurswochen' },
  fb3: { name: 'FB 3 Segel und Motor', kurz: 'FB 3', tage: 4.5, preis: 1099, statt: null,
         info: 'Theorieprüfung vor Ort, Praxis über Seemeilennachweis, ab 2027 Küstenpatent inklusive', rhythmus: 'kurswochen' },
  tr:  { name: 'Skipper-Training (2 Tage)', kurz: 'Skipper-Training', tage: 2, preis: 380, statt: null,
         info: 'Hafenmanöver, An- und Ablegen, Segeltrimm, Wunschtermin nach Absprache', rhythmus: 'anfrage' }
};

/* Kurswochen 2027 für FB 1 bis FB 4 Segel und Motor (Anreise 16:30).
   status: frei | gut (gut gebucht) | voll. Ampel bitte täglich im Büro pflegen, bis das Buchungssystem sie liefert. */
const W = (von, bis, hinweis = '', status = 'frei') => ({ von, bis, hinweis, status });
export const KURSWOCHEN = [
  W('2027-03-24','2027-03-29','Ostern'), W('2027-04-02','2027-04-07'), W('2027-04-09','2027-04-14'),
  W('2027-04-16','2027-04-21'), W('2027-04-23','2027-04-28'), W('2027-04-30','2027-05-05','Feiertag 1. Mai'),
  W('2027-05-05','2027-05-10','Christi Himmelfahrt'), W('2027-05-14','2027-05-19','Pfingsten'), W('2027-05-21','2027-05-26'),
  W('2027-05-26','2027-05-31','Fronleichnam'), W('2027-06-04','2027-06-09'), W('2027-06-11','2027-06-16'),
  W('2027-06-18','2027-06-23'), W('2027-06-25','2027-06-30'), W('2027-07-02','2027-07-07'), W('2027-07-09','2027-07-14'),
  W('2027-07-16','2027-07-21'), W('2027-07-23','2027-07-28'), W('2027-07-30','2027-08-04'), W('2027-08-06','2027-08-11'),
  W('2027-08-13','2027-08-18','Mariä Himmelfahrt'), W('2027-08-20','2027-08-25'), W('2027-08-27','2027-09-01'),
  W('2027-09-03','2027-09-08'), W('2027-09-10','2027-09-15'), W('2027-09-17','2027-09-22'), W('2027-09-24','2027-09-29'),
  W('2027-10-01','2027-10-06'), W('2027-10-08','2027-10-13'), W('2027-10-15','2027-10-20'), W('2027-10-22','2027-10-27','Nationalfeiertag')
];

/* Küstenpatent: jeden Sonntag bis Mittwoch, ab Ostersonntag 28.3.2027 bis Oktober */
export function kuestenpatentTermine() {
  const out = [];
  const d = new Date(Date.UTC(2027, 2, 28));
  while (d.getUTCMonth() <= 9) {
    const end = new Date(d); end.setUTCDate(end.getUTCDate() + 3);
    out.push(W(iso(d), iso(end)));
    d.setUTCDate(d.getUTCDate() + 7);
  }
  return out;
}
export const iso = d => d.toISOString().slice(0, 10);

export function termineFuer(kursId) {
  const k = KURSE[kursId];
  if (!k) return [];
  if (k.rhythmus === 'woechentlich') return kuestenpatentTermine();
  if (k.rhythmus === 'kurswochen') return KURSWOCHEN;
  return [];
}

/* Vier Ausbilder, auf Wunsch ohne Namen auf der Website: Der Kunde trägt seinen Wunschausbilder selbst ein. */
export const AUSBILDER = {
  egal:   { name: 'Kein Wunsch' },
  wunsch: { name: 'Ich habe einen Wunschausbilder' }
};

/* Marina Frapa Resort 2027, pro Person und Nacht mit Frühstück */
export const ZIMMER = {
  keins: { name: 'Keine Unterkunft', vor: 0, haupt: 0 },
  dz:    { name: 'Doppelzimmer (pro Person)', vor: 75, haupt: 100 },
  ez:    { name: 'Einzelzimmer', vor: 95, haupt: 165 }
};
export const istHauptsaison = isoDate => { const m = +isoDate.slice(5, 7); return m === 7 || m === 8; };

export const KONTAKT = { email: 'office@segelprofi.at', whatsapp: '436769380777', telefon: '+43 676 9380777' };

export const fmtDatum = s => { const [y, m, d] = s.split('-'); return `${+d}.${+m}.${y}`; };
export const fmtKurz = s => { const [, m, d] = s.split('-'); return `${+d}.${+m}.`; };
export const euro = n => n.toLocaleString('de-DE') + ' €';
