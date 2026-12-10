import { RESTAURANTS } from './restaurants.js';
/* Fahrgebiete, Häfen, Buchten, Restaurants, Webcams und Charteryachten.
   Koordinaten gerundet, nur für Distanzen und Karte. Schutzwerte: 2 gut, 1 mittel, 0 schlecht.
   Stand Prototyp 10.12.2026: Restaurantangaben, Liegeplatzarten und Webcams vor dem Livegang vor Ort prüfen. */

export const REGIONEN = {
  mitte: { name: 'Mitteldalmatien', sub: 'Rogoznica, Trogir, Split, Šolta, Brač, Hvar, Vis', lat: 43.33, lon: 16.25, zoom: 9,
    webcams: [
      { name: 'Marina Frapa und Bucht von Rogoznica', embed: 'https://services.whatsupcams.com/wgt/hr_rogoznica01' },
      { name: 'Rogoznica', url: 'https://www.livecamcroatia.com/en/location/rogoznica' },
      { name: 'Primošten', url: 'https://www.livecamcroatia.com/en/location/primosten' },
      { name: 'Trogir', url: 'https://www.livecamcroatia.com/en/location/trogir' },
      { name: 'Kaštela und Split', url: 'https://www.livecamcroatia.com/en/location/kastela' },
      { name: 'Milna, Brač', url: 'https://www.livecamcroatia.com/en/location/milna' },
      { name: 'Hvar', url: 'https://www.livecamcroatia.com/en/location/hvar' },
      { name: 'Vis', url: 'https://www.livecamcroatia.com/en/location/vis' }
    ] },
  nord: { name: 'Norddalmatien', sub: 'Šibenik, Krka, Murter, Kornaten, Telašćica', lat: 43.78, lon: 15.55, zoom: 9,
    webcams: [
      { name: 'Marina Frapa und Bucht von Rogoznica', embed: 'https://services.whatsupcams.com/wgt/hr_rogoznica01' },
      { name: 'Šibenik', url: 'https://www.livecamcroatia.com/en/location/sibenik' },
      { name: 'Vodice', url: 'https://www.livecamcroatia.com/en/location/vodice' },
      { name: 'Skradin', url: 'https://www.livecamcroatia.com/en/location/skradin' },
      { name: 'Murter', url: 'https://www.livecamcroatia.com/en/location/murter' },
      { name: 'Biograd', url: 'https://www.livecamcroatia.com/en/location/biograd-na-moru' },
      { name: 'Zadar', url: 'https://www.livecamcroatia.com/en/location/zadar' }
    ] }
};

REGIONEN.sued = { name: 'Süddalmatien', sub: 'Dubrovnik, Elaphiten, Mljet, Korčula, Lastovo', lat: 42.78, lon: 17.65, zoom: 9,
  webcams: [
    { name: 'Dubrovnik', url: 'https://www.livecamcroatia.com/en/location/dubrovnik' },
    { name: 'Cavtat', url: 'https://www.livecamcroatia.com/en/location/cavtat' },
    { name: 'Slano', url: 'https://www.livecamcroatia.com/en/location/slano' },
    { name: 'Korčula', url: 'https://www.livecamcroatia.com/en/location/korcula' }
  ] };
REGIONEN.istrien = { name: 'Istrien und Kvarner', sub: 'Pula, Rovinj, Poreč, Unije, Lošinj, Cres', lat: 44.85, lon: 14.05, zoom: 9,
  webcams: [
    { name: 'Pula', url: 'https://www.livecamcroatia.com/en/location/pula' },
    { name: 'Medulin', url: 'https://www.livecamcroatia.com/en/location/medulin' },
    { name: 'Rovinj', url: 'https://www.livecamcroatia.com/en/location/rovinj' },
    { name: 'Vrsar', url: 'https://www.livecamcroatia.com/en/location/vrsar' },
    { name: 'Poreč', url: 'https://www.livecamcroatia.com/en/location/porec' },
    { name: 'Mali Lošinj', url: 'https://www.livecamcroatia.com/en/location/mali-losinj' },
    { name: 'Cres', url: 'https://www.livecamcroatia.com/en/location/cres' }
  ] };

/* Ausgangshäfen, wie Gäste sie kennen. basen = Charterbasen dort, region = Webcams und Windkarte. */
export const AUSGANGSHAEFEN = [
  { id: 'dubrovnik', name: 'Dubrovnik', basen: ['dubrovnik'], region: 'sued', beliebt: true },
  { id: 'split', name: 'Split', basen: ['split', 'kastela'], region: 'mitte', beliebt: true },
  { id: 'trogir', name: 'Trogir', basen: ['trogir'], region: 'mitte', beliebt: true },
  { id: 'rogoznica', name: 'Rogoznica', basen: ['frapa'], region: 'mitte', beliebt: true },
  { id: 'biograd', name: 'Biograd', basen: ['biograd'], region: 'nord', beliebt: true },
  { id: 'pula', name: 'Pula', basen: ['pula', 'veruda'], region: 'istrien', beliebt: true },
  { id: 'primosten', name: 'Primošten', basen: ['primosten'], region: 'mitte' },
  { id: 'sibenik', name: 'Šibenik', basen: ['mandalina'], region: 'nord' },
  { id: 'murter', name: 'Murter, Vodice, Tribunj', basen: ['jezera', 'vodice', 'tribunj'], region: 'nord' },
  { id: 'zadar', name: 'Zadar (Sukošan)', basen: ['sukosan'], region: 'nord' }
];

export const TYPEN = {
  marina: 'Marina', stadt: 'Stadthafen', klein: 'Kleiner Hafen', bucht: 'Ankerbucht', boje: 'Bojenfeld'
};

export const KUECHE = {
  fisch: 'Fisch und Meeresfrüchte', peka: 'Fleisch und Peka', veg: 'Vegetarisch', pizza: 'Pizza und Familie',
  urig: 'Urige Konoba', gehoben: 'Gehobene Küche'
};

const H = (id, regionen, name, typ, lat, lon, bora, jugo, merkmale, text, essen = [], extra = {}) =>
  ({ id, regionen, name, typ, lat, lon, bora, jugo, merkmale, text, essen, ...extra });
const R = (name, tags, hinweis = '') => ({ name, tags, hinweis });
const LOKAL = (tags) => ({ name: 'Mehrere Lokale am Hafen', tags, hinweis: 'Tisch für den Abend am besten mittags reservieren.', allgemein: true });

export const HAEFEN = [
  // Mitteldalmatien und Grenze zum Norden
  H('frapa', ['mitte', 'nord'], 'Marina Frapa, Rogoznica', 'marina', 43.526, 15.963, 2, 2, ['ruhig'],
    'Heimathafen der Segelschule. Gut geschützt, Mooring, Restaurant, Pool und Supermarkt in der Anlage.',
    [R('Restaurant der Marina Frapa', ['fisch', 'gehoben', 'pizza']), R('Konoba Maslina, Rogoznica', ['urig', 'fisch'])],
    { basis: true, liegen: 'Mooring' }),
  H('primosten', ['mitte', 'nord'], 'Primošten, Marina Kremik', 'marina', 43.568, 15.937, 2, 2, ['idyllisch'],
    'Tief eingeschnittene Bucht mit großer Marina. Mit dem Taxiboot oder zu Fuß in die Altstadt von Primošten.',
    [LOKAL(['fisch', 'pizza', 'urig'])], { basis: true, liegen: 'Mooring' }),
  H('kastela', ['mitte'], 'Marina Kaštela', 'marina', 43.547, 16.394, 1, 2, ['ruhig'],
    'Große Charterbasis in der Bucht von Kaštela zwischen Split und Trogir. Nah am Flughafen Split.',
    [LOKAL(['fisch', 'pizza'])], { basis: true, liegen: 'Mooring' }),
  H('trogir', ['mitte'], 'Trogir', 'stadt', 43.514, 16.249, 2, 2, ['kultur', 'belebt'],
    'Altstadt auf einer Insel, UNESCO-Welterbe. ACI-Marina gegenüber der Riva, Stadtkai direkt an der Altstadt.',
    [R('Konoba Trs', ['urig', 'peka', 'gehoben'])], { basis: true, liegen: 'Mooring' }),
  H('split', ['mitte'], 'Split', 'stadt', 43.503, 16.428, 1, 1, ['kultur', 'belebt'],
    'Großer Stadthafen mit ACI-Marina. Diokletianpalast zu Fuß. Viel Verkehr durch Fähren, Einfahrt mit Ausguck.',
    [R('Konoba Fetivi', ['fisch', 'urig']), R('Bokeria Kitchen & Wine', ['gehoben', 'veg'])], { basis: true, liegen: 'Mooring' }),
  H('vinisce', ['mitte'], 'Uvala Vinišće', 'bucht', 43.478, 16.117, 2, 1, ['ruhig', 'baden'],
    'Lange Bucht westlich von Trogir. Ruhig, gut zum ersten Ankern nach dem Ablegen.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Anker oder Boje' }),
  H('krknjasi', ['mitte'], 'Krknjaši, Drvenik Veli', 'boje', 43.437, 16.180, 1, 1, ['baden', 'belebt'],
    'Türkise Lagune zwischen Drvenik Veli und der kleinen Insel Krknjaš. Bojenfeld, tagsüber viele Ausflugsboote.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Boje' }),
  H('necujam', ['mitte'], 'Nečujam, Šolta', 'boje', 43.383, 16.313, 0, 2, ['ruhig', 'baden'],
    'Große, verzweigte Bucht im Norden von Šolta. Bojen und Ankerplätze. Bei Bora nicht geeignet.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Boje oder Anker' }),
  H('stomorska', ['mitte'], 'Stomorska, Šolta', 'klein', 43.371, 16.358, 0, 2, ['idyllisch', 'ruhig'],
    'Kleiner ruhiger Hafen mit Konobas direkt am Wasser. Liegen an der Mole mit Mooring. Bei Bora besser meiden.',
    [LOKAL(['fisch', 'urig', 'peka'])], { liegen: 'Mooring' }),
  H('milna', ['mitte'], 'Milna, Brač', 'klein', 43.327, 16.449, 2, 2, ['idyllisch'],
    'Einer der sichersten Häfen der Gegend. Tiefe Bucht, ACI-Marina und Stadtkai, kleiner Ort mit Kirche am Wasser.',
    [LOKAL(['fisch', 'pizza', 'urig'])], { liegen: 'Mooring' }),
  H('bobovisca', ['mitte'], 'Bobovišća na Moru, Brač', 'klein', 43.356, 16.456, 1, 2, ['idyllisch', 'ruhig'],
    'Kleiner Ort am Ende einer schmalen Bucht. Wenige Plätze an der Mole, sonst Bojen.',
    [LOKAL(['urig', 'fisch', 'peka'])], { liegen: 'Mooring oder Boje' }),
  H('palmizana', ['mitte'], 'Palmižana, Pakleni-Inseln', 'marina', 43.163, 16.398, 2, 0, ['belebt', 'baden'],
    'ACI-Marina gegenüber von Hvar. Mit dem Wassertaxi in die Stadt. Bei Jugo läuft Schwell hinein.',
    [R('Zori', ['gehoben', 'fisch'])], { liegen: 'Mooring' }),
  H('hvar', ['mitte'], 'Hvar-Stadt', 'stadt', 43.172, 16.441, 1, 0, ['kultur', 'belebt'],
    'Bekanntester Hafen der Region, im Sommer sehr voll. Früh da sein. Bei Jugo unruhig.',
    [R('Gariful', ['gehoben', 'fisch'])], { liegen: 'Mooring oder Boje' }),
  H('starigrad', ['mitte'], 'Stari Grad, Hvar', 'klein', 43.184, 16.598, 2, 2, ['kultur', 'idyllisch'],
    'Älteste Stadt der Insel am Ende einer langen Bucht. Ruhiger als Hvar-Stadt, Stadtkai mit Mooring.',
    [LOKAL(['fisch', 'urig', 'veg', 'pizza'])], { liegen: 'Mooring' }),
  H('vrboska', ['mitte'], 'Vrboska, Hvar', 'klein', 43.180, 16.675, 2, 2, ['idyllisch', 'ruhig'],
    'Kleiner Ort an einem schmalen Kanal, ACI-Marina. Sehr gut geschützt.',
    [LOKAL(['urig', 'fisch', 'peka'])], { liegen: 'Mooring' }),
  H('vis', ['mitte'], 'Vis-Stadt', 'klein', 43.062, 16.185, 0, 2, ['kultur', 'idyllisch'],
    'Große Bucht im Nordosten der Insel. Stadtkai und Bojen. Bei Bora kann es unruhig werden.',
    [R('Pojoda', ['fisch', 'veg'])], { liegen: 'Mooring oder Boje' }),
  H('stoncica', ['mitte'], 'Stončica, Vis', 'boje', 43.072, 16.253, 0, 2, ['baden', 'ruhig'],
    'Sandige Bucht mit Leuchtturm. Bojen, Konoba am Strand. Nach Norden offen.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Boje' }),
  H('komiza', ['mitte'], 'Komiža, Vis', 'klein', 43.044, 16.091, 2, 0, ['idyllisch', 'kultur'],
    'Fischerort im Westen von Vis, Ausgangspunkt zur Blauen Grotte auf Biševo. Bei Wind aus Süd bis West unruhig.',
    [R('Konoba Bako', ['fisch', 'urig'])], { liegen: 'Mooring oder Anker' }),

  // Norddalmatien
  H('mandalina', ['nord'], 'Šibenik, Marina Mandalina', 'stadt', 43.723, 15.897, 2, 2, ['kultur', 'belebt'],
    'Große Marina am Rand der Stadt. Altstadt mit Kathedrale (UNESCO) zu Fuß oder per Taxi.',
    [R('Pelegrini', ['gehoben', 'veg']), LOKAL(['pizza', 'fisch'])], { basis: true, liegen: 'Mooring' }),
  H('skradin', ['nord'], 'Skradin, Krka', 'klein', 43.818, 15.923, 2, 2, ['idyllisch', 'kultur'],
    'Am Fluss Krka, Eingang zum Nationalpark. Ausflugsboot zu den Wasserfällen. Ruhig auch bei Wind.',
    [R('Zlatne školjke', ['fisch', 'urig'])], { liegen: 'Mooring' }),
  H('zlarin', ['nord'], 'Zlarin', 'klein', 43.699, 15.840, 1, 1, ['idyllisch', 'ruhig'],
    'Autofreie Insel vor Šibenik, kleiner Hafen und Bojen. Ruhiger Abend nach dem Stadttrubel.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Mooring oder Boje' }),
  H('kaprije', ['nord'], 'Kaprije', 'klein', 43.688, 15.707, 1, 2, ['idyllisch', 'ruhig'],
    'Kleine Insel mit Bucht und Bojen, wenige Konobas.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Boje oder Mooring' }),
  H('vodice', ['nord'], 'Vodice', 'stadt', 43.756, 15.781, 1, 0, ['belebt'],
    'Lebhafter Ferienort mit ACI-Marina. Bars, Promenade, gute Versorgung.',
    [LOKAL(['pizza', 'fisch', 'veg'])], { basis: true, liegen: 'Mooring' }),
  H('tribunj', ['nord'], 'Tribunj', 'klein', 43.753, 15.748, 2, 1, ['idyllisch'],
    'Kleiner Ort auf einer Halbinsel mit moderner Marina.',
    [LOKAL(['fisch', 'urig'])], { basis: true, liegen: 'Mooring' }),
  H('jezera', ['nord'], 'Jezera, Murter', 'klein', 43.786, 15.649, 2, 1, ['idyllisch', 'ruhig'],
    'ACI-Marina in einem Fischerort. Guter Absprung in die Kornaten.',
    [LOKAL(['fisch', 'urig', 'pizza'])], { basis: true, liegen: 'Mooring' }),
  H('piskera', ['nord'], 'Piškera, Kornaten', 'marina', 43.761, 15.357, 1, 1, ['einsam'],
    'Kleine Saisonmarina im Nationalpark Kornati. Kein Ort, nur Natur. Nationalpark-Ticket nötig.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Mooring' }),
  H('zut', ['nord'], 'Žut, Kornaten', 'marina', 43.887, 15.300, 2, 1, ['einsam', 'ruhig'],
    'ACI-Marina auf einer fast unbewohnten Insel. Ruhige Nacht, Restaurant an der Marina.',
    [LOKAL(['fisch', 'peka'])], { liegen: 'Mooring' }),
  H('telascica', ['nord'], 'Telašćica, Dugi Otok', 'boje', 43.895, 15.175, 2, 2, ['einsam', 'baden'],
    'Große Naturpark-Bucht mit Bojenfeldern. Salzsee Mir und Klippen zur offenen See. Eintritt nötig.',
    [LOKAL(['fisch', 'peka'])], { liegen: 'Boje' }),
  H('sali', ['nord'], 'Sali, Dugi Otok', 'klein', 43.936, 15.169, 2, 2, ['idyllisch'],
    'Größter Ort auf Dugi Otok, Fischerhafen mit Liegeplätzen an der Mole.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Mooring' }),
  H('sukosan', ['nord'], 'Sukošan, Marina Dalmacija', 'marina', 44.045, 15.302, 2, 1, ['ruhig'],
    'Eine der größten Marinas der Adria, südlich von Zadar. Viele Charterfirmen, Supermarkt und Restaurants in der Anlage.',
    [LOKAL(['fisch', 'pizza'])], { basis: true, liegen: 'Mooring' }),
  H('biograd', ['nord'], 'Biograd na Moru', 'stadt', 43.937, 15.443, 1, 0, ['belebt'],
    'Großer Charterstandort mit zwei Marinas und Altstadt.',
    [LOKAL(['pizza', 'fisch', 'veg'])], { basis: true, liegen: 'Mooring' }),
  // Süddalmatien
  H('dubrovnik', ['sued'], 'Dubrovnik, ACI-Marina Komolac', 'marina', 42.671, 18.124, 2, 2, ['ruhig'],
    'Charterbasis im Flusstal der Rijeka Dubrovačka, sehr gut geschützt. In die Altstadt mit Bus oder Taxi.',
    [R('Proto, Altstadt', ['fisch', 'gehoben']), R('Restaurant 360, Altstadt', ['gehoben'])], { basis: true, liegen: 'Mooring' }),
  H('cavtat', ['sued'], 'Cavtat', 'klein', 42.581, 18.217, 1, 2, ['idyllisch', 'kultur'],
    'Hübscher Ort südlich von Dubrovnik mit Stadtkai und Promenade.',
    [LOKAL(['fisch', 'pizza', 'urig'])], { liegen: 'Mooring oder Anker' }),
  H('lopud', ['sued'], 'Lopud, Elaphiten', 'boje', 42.684, 17.940, 1, 2, ['ruhig', 'baden'],
    'Autofreie Insel mit Bojen vor dem Ort. Zu Fuß über die Insel zum Sandstrand Šunj.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Boje' }),
  H('sipan', ['sued'], 'Šipanska Luka, Šipan', 'klein', 42.730, 17.866, 2, 1, ['idyllisch', 'ruhig'],
    'Ruhiger Ort am Ende einer langen Bucht, kleine Mole und Bojen.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Mooring oder Boje' }),
  H('slano', ['sued'], 'Slano', 'klein', 42.785, 17.885, 2, 1, ['ruhig'],
    'Tiefe Bucht nordwestlich von Dubrovnik mit kleiner ACI-Marina.',
    [LOKAL(['fisch', 'pizza'])], { liegen: 'Mooring' }),
  H('okuklje', ['sued'], 'Okuklje, Mljet', 'bucht', 42.729, 17.672, 2, 2, ['einsam', 'idyllisch'],
    'Kleine, gut geschützte Bucht im Osten von Mljet. Die Konobas haben eigene Liegeplätze und Bojen für Gäste.',
    [LOKAL(['fisch', 'urig', 'peka'])], { liegen: 'Boje oder Mooring' }),
  H('polace', ['sued'], 'Polače, Mljet', 'klein', 42.790, 17.440, 2, 2, ['idyllisch', 'kultur'],
    'Im Nationalpark Mljet. Von hier zu den Salzseen und zur Klosterinsel. Nationalpark-Ticket nötig.',
    [LOKAL(['fisch', 'urig', 'peka'])], { liegen: 'Mooring oder Boje' }),
  H('korcula', ['sued'], 'Korčula-Stadt', 'stadt', 42.960, 17.137, 1, 1, ['kultur', 'belebt'],
    'Mittelalterliche Altstadt auf einer Halbinsel, ACI-Marina direkt daneben. Im Kanal kann die Bora kräftig blasen.',
    [R('LD Restaurant', ['gehoben', 'fisch']), LOKAL(['pizza', 'urig'])], { liegen: 'Mooring' }),
  H('lumbarda', ['sued'], 'Lumbarda, Korčula', 'klein', 42.925, 17.170, 1, 1, ['idyllisch', 'baden'],
    'Weinort mit Sandstränden im Osten von Korčula.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Mooring oder Anker' }),

  // Istrien und Kvarner
  H('pula', ['istrien'], 'Pula, ACI-Marina', 'stadt', 44.876, 13.846, 1, 2, ['kultur', 'belebt'],
    'Stadthafen gegenüber der Werft, das römische Amphitheater ist zu Fuß erreichbar.',
    [LOKAL(['fisch', 'pizza', 'veg'])], { basis: true, liegen: 'Mooring' }),
  H('veruda', ['istrien'], 'Pula, Marina Veruda', 'marina', 44.840, 13.838, 2, 2, ['ruhig'],
    'Große Charterbasis im Süden von Pula, sehr gut geschützt.',
    [LOKAL(['fisch', 'pizza'])], { basis: true, liegen: 'Mooring' }),
  H('pomer', ['istrien'], 'Pomer, Medulin-Bucht', 'marina', 44.823, 13.900, 1, 1, ['ruhig'],
    'Kleine ACI-Marina in der weiten Bucht von Medulin.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Mooring' }),
  H('rovinj', ['istrien'], 'Rovinj', 'stadt', 45.078, 13.636, 1, 1, ['kultur', 'belebt'],
    'Altstadt mit Kirche auf dem Hügel, eine der schönsten Städte Istriens. ACI-Marina südlich der Altstadt.',
    [R('Monte', ['gehoben']), LOKAL(['fisch', 'pizza', 'veg'])], { liegen: 'Mooring' }),
  H('vrsar', ['istrien'], 'Vrsar', 'klein', 45.150, 13.603, 2, 1, ['idyllisch'],
    'Kleiner Ort am Hang mit Marina, nah am Limski-Kanal.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Mooring' }),
  H('porec', ['istrien'], 'Poreč', 'stadt', 45.227, 13.592, 1, 0, ['kultur', 'belebt'],
    'Altstadt mit der Euphrasius-Basilika (UNESCO). Stadthafen bei Wind aus Süd bis West unruhig.',
    [LOKAL(['fisch', 'pizza', 'veg'])], { liegen: 'Mooring' }),
  H('unije', ['istrien'], 'Unije', 'boje', 44.638, 14.244, 1, 1, ['einsam', 'ruhig'],
    'Kleine Insel westlich von Lošinj, Bojen vor dem einzigen Ort. Nach Westen offen.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Boje' }),
  H('ilovik', ['istrien'], 'Ilovik', 'boje', 44.460, 14.556, 1, 2, ['idyllisch', 'baden'],
    'Bojenfeld im Kanal zwischen Ilovik und Sveti Petar. Die Insel der Blumen.',
    [LOKAL(['fisch', 'urig'])], { liegen: 'Boje' }),
  H('malilosinj', ['istrien'], 'Mali Lošinj', 'stadt', 44.534, 14.468, 2, 2, ['kultur', 'belebt'],
    'Größte Stadt des Archipels am Ende einer tiefen, geschützten Bucht.',
    [LOKAL(['fisch', 'pizza', 'veg'])], { liegen: 'Mooring' }),
  H('cres', ['istrien'], 'Cres-Stadt', 'klein', 44.960, 14.408, 2, 1, ['idyllisch'],
    'Venezianisch geprägter Ort mit ACI-Marina in einer großen Bucht.',
    [LOKAL(['fisch', 'urig', 'peka'])], { liegen: 'Mooring' }),
  H('rabac', ['istrien'], 'Rabac', 'klein', 45.078, 14.149, 1, 0, ['belebt', 'baden'],
    'Ferienort an der Ostküste Istriens. Bei Jugo unruhig.',
    [LOKAL(['fisch', 'pizza'])], { liegen: 'Mooring' })
];
/* Echte Restaurants aus restaurants.js ersetzen die Platzhalter */
HAEFEN.forEach(h => { if (RESTAURANTS[h.id]?.length) h.essen = RESTAURANTS[h.id]; });

/* Charteryachten. Platzhalter: echte Yachten aus dem Angebot von instantsailing.com (Fotos mit Tonka abgestimmt),
   Daten Stand 10.12.2026. Preise sind grobe Richtwerte je Woche (Vor- bis Hauptsaison), keine Angebote.
   Später kommen Verfügbarkeit und Preise live über den Buchungsadapter (Booking Manager / NauSYS). */
const Y = (id, modell, typ, jahr, laenge, kabinen, kojen, basis, preisVon, preisBis, fotos) =>
  ({ id, modell, typ, jahr, laenge, kabinen, kojen, basis, preisVon, preisBis, fotos, bild: fotos[0] });
export const YACHTEN = [
  Y('is7488', 'Lagoon 450 F', 'kat', 2015, 13.96, 4, 12, 'trogir', 5700, 11400, ["yachten/7488-0.webp", "yachten/7488-3.webp", "yachten/7488-4.webp", "yachten/7488-5.webp"]),
  Y('is11478', 'Lagoon 42 OW', 'kat', 2018, 12.8, 3, 9, 'frapa', 5600, 11250, ["yachten/11478-3.webp", "yachten/11478-0.webp", "yachten/11478-4.webp", "yachten/11478-5.webp"]),
  Y('is23442', 'Lagoon 40', 'kat', 2020, 12.75, 4, 12, 'biograd', 5850, 11700, ["yachten/23442-0.webp", "yachten/23442-3.webp", "yachten/23442-4.webp", "yachten/23442-5.webp"]),
  Y('is2035', 'Lagoon 421', 'kat', 2014, 12.61, 4, 11, 'mandalina', 5150, 10300, ["yachten/2035-0.webp", "yachten/2035-3.webp", "yachten/2035-4.webp", "yachten/2035-5.webp"]),
  Y('is15579', 'Fountaine Pajot Lucia 40', 'kat', 2019, 11.73, 3, 8, 'frapa', 5250, 10550, ["yachten/15579-5.webp", "yachten/15579-0.webp", "yachten/15579-3.webp", "yachten/15579-4.webp"]),
  Y('is23757', 'Adriana 44', 'motor', 2020, 13.5, 3, 7, 'sukosan', 4350, 8650, ["yachten/23757-0.webp", "yachten/23757-3.webp"]),
  Y('is22765', 'Fountaine Pajot MY 37', 'motor', 2020, 11.0, 4, 9, 'biograd', 3550, 7050, ["yachten/22765-0.webp", "yachten/22765-3.webp", "yachten/22765-4.webp", "yachten/22765-5.webp"]),
  Y('is13785', 'Adria 1002 Vektor', 'motor', 2011, 10.8, 3, 7, 'sukosan', 3100, 6150, ["yachten/13785-0.webp", "yachten/13785-3.webp", "yachten/13785-4.webp", "yachten/13785-5.webp"]),
  Y('is28741', 'Merry Fisher 895', 'motor', 2021, 8.9, 2, 6, 'biograd', 2900, 5850, ["yachten/28741-0.webp", "yachten/28741-3.webp", "yachten/28741-4.webp", "yachten/28741-5.webp"]),
  Y('is24989', 'Oceanis 51.1', 'segel', 2020, 15.94, 3, 9, 'frapa', 3900, 7850, ["yachten/24989-5.webp", "yachten/24989-0.webp", "yachten/24989-3.webp", "yachten/24989-4.webp"]),
  Y('is15586', 'Sun Odyssey 419', 'segel', 2019, 12.76, 3, 8, 'frapa', 3050, 6150, ["yachten/15586-4.webp", "yachten/15586-0.webp", "yachten/15586-3.webp", "yachten/15586-5.webp"]),
  Y('is21770', 'Oceanis 41.1', 'segel', 2021, 12.43, 3, 8, 'frapa', 3100, 6250, ["yachten/21770-0.webp", "yachten/21770-3.webp", "yachten/21770-4.webp", "yachten/21770-5.webp"]),
  Y('is27698', 'Hanse 418', 'segel', 2018, 12.4, 3, 7, 'frapa', 2900, 5850, ["yachten/27698-0.webp", "yachten/27698-3.webp", "yachten/27698-4.webp", "yachten/27698-5.webp"]),
  Y('is11477', 'Sun Odyssey 389', 'segel', 2018, 11.75, 3, 8, 'frapa', 2750, 5500, ["yachten/11477-3.webp", "yachten/11477-0.webp", "yachten/11477-4.webp", "yachten/11477-5.webp"]),
  Y('is11436', 'Oceanis 38', 'segel', 2018, 11.5, 3, 7, 'mandalina', 2700, 5400, ["yachten/11436-0.webp", "yachten/11436-3.webp", "yachten/11436-4.webp", "yachten/11436-5.webp"]),
  Y('is12023', 'Hanse 388', 'segel', 2018, 11.4, 3, 8, 'kastela', 2700, 5350, ["yachten/12023-3.webp", "yachten/12023-0.webp", "yachten/12023-4.webp", "yachten/12023-5.webp"]),
  Y('is1313', 'Bavaria Cruiser 36', 'segel', 2013, 11.3, 3, 8, 'primosten', 2450, 4950, ["yachten/1313-0.webp", "yachten/1313-3.webp", "yachten/1313-4.webp", "yachten/1313-5.webp"]),
  Y('is7929', 'Bavaria Cruiser 37', 'segel', 2017, 11.3, 3, 7, 'trogir', 2600, 5200, ["yachten/7929-0.webp", "yachten/7929-3.webp", "yachten/7929-4.webp", "yachten/7929-5.webp"]),
  Y('is22767', 'Lagoon 400 S2', 'kat', 2014, 11.97, 4, 12, 'pula', 4900, 9800, ["yachten/22767-0.webp", "yachten/22767-3.webp", "yachten/22767-4.webp", "yachten/22767-5.webp"]),
  Y('is8184', 'Bavaria C57', 'segel', 2017, 16.73, 3, 10, 'split', 3850, 7700, ["yachten/8184-4.webp", "yachten/8184-0.webp", "yachten/8184-3.webp", "yachten/8184-5.webp"]),
  Y('is12327', 'Bavaria Cruiser 51', 'segel', 2018, 15.59, 5, 11, 'split', 3650, 7300, ["yachten/12327-0.webp", "yachten/12327-3.webp", "yachten/12327-4.webp", "yachten/12327-5.webp"]),
  Y('is7196', 'Hanse 455', 'segel', 2017, 13.95, 4, 10, 'dubrovnik', 3200, 6400, ["yachten/7196-0.webp", "yachten/7196-3.webp", "yachten/7196-4.webp", "yachten/7196-5.webp"]),
  Y('is11998', 'Oceanis 38.1', 'segel', 2018, 11.5, 3, 8, 'split', 2700, 5400, ["yachten/11998-0.webp", "yachten/11998-3.webp", "yachten/11998-4.webp", "yachten/11998-5.webp"]),
  Y('is13722', 'Bavaria Cruiser 37', 'segel', 2018, 11.3, 3, 7, 'split', 2650, 5300, ["yachten/13722-0.webp", "yachten/13722-3.webp", "yachten/13722-4.webp", "yachten/13722-5.webp"]),
  Y('is12167', 'Sun Odyssey 349', 'segel', 2018, 10.34, 2, 5, 'pula', 2450, 4850, ["yachten/12167-0.webp", "yachten/12167-3.webp", "yachten/12167-4.webp", "yachten/12167-5.webp"]),
  Y('is9355', 'Oceanis 34.2', 'segel', 2014, 10.34, 2, 6, 'pula', 2250, 4500, ["yachten/9355-5.webp", "yachten/9355-0.webp", "yachten/9355-3.webp", "yachten/9355-4.webp"]),
  Y('is22745', 'Bavaria Cruiser 34', 'segel', 2020, 9.99, 2, 6, 'pula', 2450, 4900, ["yachten/22745-0.webp", "yachten/22745-3.webp", "yachten/22745-4.webp", "yachten/22745-5.webp"]),
];

export const YACHTTYP = { segel: 'Segelyacht', kat: 'Katamaran', motor: 'Motoryacht' };
