/* Restaurants je Hafen. g = Google-Sterne, n = Anzahl Google-Bewertungen (null = nicht gefunden).
 * Quellen: Wanderlog (Google-Werte), restaurantguru, mySea, Guide Michelin, Gault&Millau. Stand Dezember 2026.
 * Wird von revier.js eingelesen und ersetzt dort die Platzhalter. */
export const RESTAURANT_STAND = 'Dezember 2026';
export const RESTAURANTS = {
  frapa: [
    {"name": "Marina Frapa Konoba", "tags": ["urig", "fisch"], "hinweis": "Konoba direkt in der Marina, dalmatinische Küche", "g": null, "n": null},
    {"name": "Restoran Mario", "tags": ["fisch", "gehoben"], "hinweis": "Direkt am Wasser in Rogoznica, zu Fuß über den Damm", "g": 4.7, "n": 1237},
    {"name": "Restaurant Botinero", "tags": ["fisch", "veg"], "hinweis": "Meerblick, kurzer Fußweg von der Marina", "g": 4.4, "n": 955},
  ],
  primosten: [
    {"name": "Restaurant Domina Kremik", "tags": ["fisch"], "hinweis": "Direkt in der Marina Kremik", "g": 4.2, "n": 133},
    {"name": "Konoba Toni", "tags": ["fisch", "urig"], "hinweis": "Am Wasser in Primošten, 3,5 km ab Marina, Taxi", "g": 4.7, "n": 1620},
    {"name": "Restaurant Kamenar", "tags": ["fisch"], "hinweis": "Altstadt Primošten, schattige Terrasse, Taxi ab Marina", "g": 4.6, "n": 826},
  ],
  kastela: [
    {"name": "Restoran Spinnaker Marina Kaštela", "tags": ["fisch", "gehoben"], "hinweis": "Direkt in der Marina, Montag und Dienstag zu", "g": 4.9, "n": 2591},
    {"name": "Pizzeria & Caffe Bar Veseli Mate", "tags": ["pizza", "fisch"], "hinweis": "Bei der Marina in Gomilica, sonntags zu", "g": 4.3, "n": 268},
  ],
  trogir: [
    {"name": "Queen Teuta restaurant", "tags": ["fisch"], "hinweis": "Terrasse mit Blick auf den Altstadthafen", "g": 4.8, "n": 1775},
    {"name": "Restoran Sv. Dominik", "tags": ["fisch", "veg"], "hinweis": "An der Uferpromenade, über die Brücke von der ACI-Marina", "g": 4.8, "n": 495},
    {"name": "Mirkec", "tags": ["pizza"], "hinweis": "Pizza und Pasta an der Hafenpromenade", "g": 4.5, "n": 2397},
  ],
  split: [
    {"name": "Restaurant Zrno Soli", "tags": ["fisch", "gehoben"], "hinweis": "In der ACI-Marina Split, Blick auf den Hafen", "g": 4.5, "n": 1107},
    {"name": "Konoba Fetivi", "tags": ["fisch", "urig"], "hinweis": "Familienbetrieb in Veli Varoš, 10 Min. zu Fuß ab ACI", "g": 4.6, "n": 1882},
    {"name": "Konoba Matejuska", "tags": ["fisch", "urig"], "hinweis": "Klein, beim Fischerhafen Matejuška, reservieren", "g": 4.4, "n": 1089},
  ],
  vinisce: [
    {"name": "Restaurant Kupinica", "tags": ["fisch"], "hinweis": "Am Wasser, der Wirt fischt selbst und holt Gäste teils mit dem Beiboot", "g": 4.5, "n": 844},
    {"name": "Konoba-pizzeria Porat", "tags": ["pizza", "fisch"], "hinweis": "Im Ort, Fisch, Grill und Pizza", "g": null, "n": null},
  ],
  krknjasi: [
    {"name": "Konoba Krknjaši", "tags": ["fisch", "urig"], "hinweis": "Traditionelle Konoba in der Bucht, eigener Fang, eher teuer", "g": 4.0, "n": 279},
    {"name": "Skoy Restaurant & Beach", "tags": ["fisch"], "hinweis": "Strandrestaurant, mit dem Dingi erreichbar", "g": 4.6, "n": 183},
  ],
  necujam: [
    {"name": "Konoba Mareta", "tags": ["fisch", "veg"], "hinweis": "Eigene Bojen für Gäste, nur abends ab 18 Uhr", "g": 4.4, "n": 311},
    {"name": "Sveti Petar", "tags": ["fisch", "pizza"], "hinweis": "5 Gästebojen, Mindestverzehr etwa 50 € pro Person", "g": null, "n": null},
    {"name": "Konoba Tamaris", "tags": ["fisch", "urig"], "hinweis": "Einfache Konoba im Ort, durchgehend offen", "g": 4.1, "n": 96},
  ],
  stomorska: [
    {"name": "Konoba Škoj", "tags": ["fisch", "gehoben"], "hinweis": "Bib Gourmand im Guide Michelin, wenige Tische, reservieren", "g": null, "n": null},
    {"name": "Konoba - Pizzeria Volat", "tags": ["pizza", "fisch", "veg"], "hinweis": "An der Riva beim Stadtkai", "g": 4.6, "n": 1418},
    {"name": "Restoran Turanj", "tags": ["fisch", "veg"], "hinweis": "Am Hafen, 12 bis 24 Uhr offen", "g": 4.4, "n": 496},
  ],
  milna: [
    {"name": "Restaurant Navigare", "tags": ["fisch"], "hinweis": "Direkt an der ACI-Marina Milna", "g": 4.7, "n": 467},
    {"name": "Konoba Gajeta", "tags": ["pizza", "urig"], "hinweis": "An der Riva, dalmatinische Küche und Pizza", "g": 4.7, "n": 584},
    {"name": "Restaurant OmO", "tags": ["fisch"], "hinweis": "Im Ort, Fisch und Meeresfrüchte", "g": 4.5, "n": 367},
  ],
  bobovisca: [
    {"name": "Konoba Vala", "tags": ["fisch", "urig"], "hinweis": "Nahe dem Bojenfeld, Tisch telefonisch reservieren", "g": null, "n": null},
    {"name": "Pizza bar Maja JET", "tags": ["pizza"], "hinweis": "Einfache Pizzeria im Ort, lange offen", "g": 4.7, "n": 142},
  ],
  palmizana: [
    {"name": "Zori Timeless Hotel & Restaurant", "tags": ["fisch", "gehoben"], "hinweis": "Familienrestaurant seit 1947, Fußweg von der ACI-Marina", "g": 4.5, "n": 724},
    {"name": "TOTO'S", "tags": ["fisch"], "hinweis": "Steinterrasse über dem Meer", "g": 4.0, "n": 870},
    {"name": "Ristorante Palmizana Meneghello", "tags": ["fisch", "gehoben"], "hinweis": "Am Hang über der Bucht, bekannt für Gregada", "g": 4.5, "n": 482},
  ],
  hvar: [
    {"name": "Dalmatino", "tags": ["fisch", "gehoben"], "hinweis": "Sehr gefragt, abends reservieren", "g": 4.8, "n": 3143},
    {"name": "Konoba Menego", "tags": ["urig", "veg"], "hinweis": "Kleine Konoba in der Altstadt, günstiger als an der Riva", "g": 4.6, "n": 777},
    {"name": "Gariful", "tags": ["fisch", "gehoben"], "hinweis": "An der Riva am Hafen, hohes Preisniveau", "g": 4.0, "n": 750},
  ],
  starigrad: [
    {"name": "Restaurant Kod Barba Luke", "tags": ["fisch", "urig"], "hinweis": "Familienbetrieb in einem Steinhaus von 1643, nahe dem Stadtkai", "g": 4.6, "n": 805},
    {"name": "Eremitaž", "tags": ["fisch"], "hinweis": "Am Nordufer der Bucht, zu Fuß über die Promenade", "g": 4.7, "n": 760},
    {"name": "Antika", "tags": ["fisch", "veg"], "hinweis": "Altstadtgasse, auch Weinbar, wenige Schritte vom Hafen", "g": 4.8, "n": 817},
  ],
  vrboska: [
    {"name": "Trica Gardelin", "tags": ["fisch"], "hinweis": "Terrasse am Wasser beim Hafen", "g": 4.8, "n": 1119},
    {"name": "Konoba Lem", "tags": ["urig", "fisch", "peka"], "hinweis": "Holzfeuergrill, Peka auf Vorbestellung", "g": null, "n": null},
  ],
  vis: [
    {"name": "Pojoda Restaurant", "tags": ["fisch"], "hinweis": "Gartenhof in Kut, reservieren", "g": 4.6, "n": 1340},
    {"name": "Restaurant Villa Kaliopa", "tags": ["gehoben", "fisch"], "hinweis": "Im Garten einer Renaissance-Villa", "g": 4.3, "n": 358},
    {"name": "Restaurant Vatrica", "tags": ["fisch"], "hinweis": "Am Ufer in Kut", "g": 4.4, "n": 564},
  ],
  stoncica: [
    {"name": "Konoba Stončica", "tags": ["fisch", "urig"], "hinweis": "Eigener Steg für Gäste, die Bojen sind nicht reservierbar", "g": 4.5, "n": 398},
    {"name": "KONOBA MAGIĆ VIS", "tags": ["peka", "urig"], "hinweis": "Lamm und Oktopus aus der Peka", "g": 4.4, "n": 292},
  ],
  komiza: [
    {"name": "Konoba Bako", "tags": ["fisch", "urig"], "hinweis": "Tische direkt am Wasser, Hummer", "g": 4.3, "n": 821},
    {"name": "Jastožera Tavern", "tags": ["fisch", "gehoben"], "hinweis": "In einer alten Hummerhalle, teuer", "g": 4.4, "n": 899},
    {"name": "Konoba Barba", "tags": ["fisch", "peka"], "hinweis": "Peka, gegrillter Fisch und Tintenfisch", "g": 4.5, "n": 710},
  ],
  mandalina: [
    {"name": "Restaurant Uzorita", "tags": ["fisch"], "hinweis": "Gartenterrasse, an der Straße von der Marina in die Altstadt", "g": 4.6, "n": 400},
    {"name": "Pelegrini", "tags": ["gehoben", "fisch"], "hinweis": "Altstadt beim Dom, Reservierung nötig, sonntags zu", "g": 4.7, "n": 829},
    {"name": "Bistro More", "tags": ["fisch"], "hinweis": "An der Riva in der Altstadt, etwa 30 Min. zu Fuß", "g": 4.5, "n": 1551},
  ],
  skradin: [
    {"name": "Konoba Dalmatino", "tags": ["fisch", "urig"], "hinweis": "Sehr gefragt, früh reservieren, wenige Schritte vom Hafen", "g": 4.8, "n": 2551},
    {"name": "Restaurant Zlatne Skoljke", "tags": ["fisch"], "hinweis": "Seit 1974, bekannt für Skradiner Risotto", "g": 4.4, "n": 654},
    {"name": "Family Restaurant Bonaca", "tags": ["fisch", "urig"], "hinweis": "Familienbetrieb, der Wirt fängt selbst Fisch, reservieren", "g": 4.7, "n": 450},
  ],
  zlarin: [
    {"name": "Konoba Aldura", "tags": ["fisch"], "hinweis": "Terrasse direkt am Wasser an der Hafenpromenade", "g": 4.5, "n": 635},
    {"name": "Prslika", "tags": ["fisch", "gehoben"], "hinweis": "Im Gault&Millau, Reservierung empfohlen", "g": null, "n": null},
    {"name": "Restoran Ivana", "tags": ["pizza", "fisch"], "hinweis": "Einzige Pizza auf der Insel, dazu Fisch und Fleisch", "g": null, "n": null},
  ],
  kaprije: [
    {"name": "Konoba Adriana", "tags": ["fisch", "urig"], "hinweis": "Familienbetrieb im Ort, mittags bis Mitternacht offen", "g": 4.7, "n": 548},
    {"name": "Konoba Kunjka", "tags": ["urig", "fisch"], "hinweis": "Ruhige Bucht Medoš, Grill, Schinken und Käse", "g": null, "n": null},
  ],
  vodice: [
    {"name": "Strikoman's Bistro", "tags": ["fisch"], "hinweis": "An der Uferpromenade, oft ausgebucht, reservieren", "g": 4.7, "n": 486},
    {"name": "Konoba Tri Piruna", "tags": ["urig", "fisch"], "hinweis": "Traditionelle Konoba, im Guide Michelin, sonntags zu", "g": 4.7, "n": null},
  ],
  tribunj: [
    {"name": "Konoba Markiolac", "tags": ["fisch", "urig"], "hinweis": "Am Platz Pijaca, sehr gefragt, reservieren", "g": 4.7, "n": 1609},
    {"name": "Restaurant Tople", "tags": ["fisch"], "hinweis": "Gegenüber der Marina Tribunj", "g": 4.7, "n": 187},
  ],
  jezera: [
    {"name": "Konoba Denis", "tags": ["urig", "fisch"], "hinweis": "Am Platz Rudina, Fischsuppe und Thunfischsteak", "g": 4.6, "n": 717},
    {"name": "Restaurant & Tuna Bar TONI", "tags": ["fisch"], "hinweis": "Thunfisch an der Uferpromenade Sv. Ivan", "g": 4.6, "n": 192},
  ],
  piskera: [
    {"name": "N20 Piškera", "tags": ["fisch"], "hinweis": "In der ACI-Marina, Tisch online reservieren, April bis Oktober", "g": null, "n": null},
    {"name": "Konoba Jadra", "tags": ["fisch", "urig"], "hinweis": "300 m gegenüber der Marina, mit dem Dingi, kleiner Steg", "g": null, "n": null},
  ],
  zut: [
    {"name": "Restoran Fešta", "tags": ["fisch", "gehoben"], "hinweis": "Bucht Golubovac, Liegeplatz für Gäste, ohne Essen Gebühr", "g": 4.2, "n": 1832},
    {"name": "Konoba Žmara", "tags": ["fisch", "urig"], "hinweis": "Eigener Steg mit Ponton, kein Zuchtfisch", "g": 4.5, "n": 398},
    {"name": "N20 Žut", "tags": ["fisch"], "hinweis": "Direkt in der ACI-Marina Žut", "g": 3.8, "n": 250},
  ],
  telascica: [
    {"name": "Taverna GO-RO", "tags": ["peka", "urig", "fisch"], "hinweis": "Bucht Magrovica, Oktopus aus der Peka, reservieren", "g": 4.7, "n": 371},
    {"name": "Gospoja Konoba Bar & More", "tags": ["fisch"], "hinweis": "Bucht Mir, Dingi-Steg am Ende der Bucht", "g": 4.5, "n": 1101},
    {"name": "Konoba Kršovica", "tags": ["fisch", "urig"], "hinweis": "Bucht im Naturpark, nur in der Saison offen", "g": 4.3, "n": 347},
  ],
  sali: [
    {"name": "Trapula - Sali", "tags": ["fisch"], "hinweis": "Gleich hinter dem Hafen, Thunfischsteak", "g": 4.7, "n": 926},
    {"name": "Spageritimo", "tags": ["fisch"], "hinweis": "Taverne direkt am Hafen", "g": 4.7, "n": 538},
    {"name": "Konoba Marinov Magazin", "tags": ["urig", "fisch"], "hinweis": "Hafenblick vom ersten Stock, Thunfischpastete", "g": 4.7, "n": 498},
  ],
  sukosan: [
    {"name": "Rooms & Restaurant Matanovi Dvori", "tags": ["fisch", "peka", "gehoben"], "hinweis": "Terrasse mit Blick auf die Marina, reservieren", "g": 4.8, "n": 1201},
    {"name": "Konoba kod Guste", "tags": ["fisch"], "hinweis": "Im Ort, Tische neben den Booten, sonntags zu", "g": 4.5, "n": 1239},
  ],
  biograd: [
    {"name": "Konoba Kaciol", "tags": ["fisch"], "hinweis": "Ab 17 Uhr offen, oft voll, reservieren", "g": 4.7, "n": 837},
    {"name": "Restaurant Riva", "tags": ["fisch"], "hinweis": "An der Uferpromenade, große Portionen", "g": 4.5, "n": 987},
  ],
  dubrovnik: [
    {"name": "Zephyrus Restaurant & Pool Bar", "tags": ["fisch"], "hinweis": "In Komolac direkt an der ACI-Marina, mit Pool", "g": 4.0, "n": 189},
    {"name": "Restoran Vimbula", "tags": ["fisch", "gehoben"], "hinweis": "Hotelrestaurant am Fluss, 5 Min. zu Fuß von der Marina", "g": null, "n": null},
    {"name": "Fish Restaurant Proto", "tags": ["fisch", "gehoben"], "hinweis": "Altstadt, mit dem Bus ab Marina, reservieren", "g": 4.4, "n": 1720},
  ],
  cavtat: [
    {"name": "Leut", "tags": ["fisch", "gehoben"], "hinweis": "Seit 1971 an der Promenade, Fisch von örtlichen Fischern", "g": 4.3, "n": 1159},
    {"name": "Bugenvila in Cavtat", "tags": ["gehoben", "veg"], "hinweis": "An der Promenade, eigene Mittags- und Abendkarte", "g": 4.5, "n": 1355},
    {"name": "Ivan Restaurant", "tags": ["fisch"], "hinweis": "Blick über die Bucht, Muscheln buzara", "g": 4.5, "n": 1888},
  ],
  lopud: [
    {"name": "Restaurant Dubrovnik, Lopud", "tags": ["fisch"], "hinweis": "Eigene Bojen für Gäste, 4 bis 5 m Wassertiefe", "g": 4.4, "n": 593},
    {"name": "Obala", "tags": ["fisch", "veg"], "hinweis": "An der Uferstraße unter Palmen", "g": 4.5, "n": 721},
    {"name": "Mandrac Seafood Restaurant", "tags": ["fisch"], "hinweis": "Im Ort, zu Fuß vom Anleger", "g": 4.2, "n": 403},
  ],
  sipan: [
    {"name": "Konoba Kod Marka", "tags": ["fisch", "urig"], "hinweis": "Bojen vor dem Lokal, Tisch reservieren", "g": null, "n": null},
    {"name": "Konoba Tauris", "tags": ["fisch"], "hinweis": "Fisch und Gemüse aus dem eigenen Garten", "g": null, "n": null},
  ],
  slano: [
    {"name": "Kolarin", "tags": ["fisch"], "hinweis": "Am Ufer nahe der ACI-Marina", "g": null, "n": null},
    {"name": "Gastro Vista", "tags": ["urig"], "hinweis": "Kleiner Familienbetrieb oberhalb der Bucht", "g": null, "n": null},
  ],
  okuklje: [
    {"name": "Restoran Maestral", "tags": ["fisch", "gehoben"], "hinweis": "Gäste liegen nachts kostenlos am Steg", "g": 4.8, "n": 561},
    {"name": "Apartments & Konoba Lampalo", "tags": ["fisch", "urig"], "hinweis": "Familienkonoba mit Zimmern, faire Preise", "g": 4.9, "n": 162},
    {"name": "Konoba Baro", "tags": ["urig"], "hinweis": "Blick auf die Bucht, schön bei Sonnenuntergang", "g": 4.5, "n": 178},
  ],
  polace: [
    {"name": "Stella Maris", "tags": ["fisch"], "hinweis": "Anlegen am Kai kostenlos, wenn man dort isst", "g": 4.5, "n": 205},
    {"name": "Konoba Antika", "tags": ["fisch", "peka", "urig"], "hinweis": "Oktopus aus der Peka vorbestellen", "g": 4.3, "n": 379},
    {"name": "Konoba Calypso", "tags": ["fisch"], "hinweis": "Eigener Kai für Gäste", "g": 4.1, "n": 299},
  ],
  korcula: [
    {"name": "Restaurant Filippi", "tags": ["fisch", "gehoben"], "hinweis": "An der Stadtmauer am Wasser, abends reservieren", "g": 4.3, "n": 586},
    {"name": "LD Restaurant", "tags": ["gehoben"], "hinweis": "Fine Dining im Lešić Dimitri Palace", "g": 4.7, "n": 186},
    {"name": "Konoba Adio Mare", "tags": ["fisch", "urig"], "hinweis": "Klassische Altstadtkonoba, kurz von der Marina", "g": 4.4, "n": 834},
  ],
  lumbarda: [
    {"name": "Gavuni Restaurant & Konoba", "tags": ["fisch", "urig"], "hinweis": "An einer kleinen Bucht, mit dem Dingi erreichbar", "g": 4.7, "n": 1271},
    {"name": "Konoba Feral", "tags": ["fisch", "urig"], "hinweis": "Gegrillter Fisch, nur Barzahlung", "g": 4.4, "n": 456},
    {"name": "Pizzeria Torkul", "tags": ["pizza"], "hinweis": "Pizzeria im Ort", "g": 4.7, "n": 1215},
  ],
  pula: [
    {"name": "Epulon Food & Wine", "tags": ["fisch", "gehoben"], "hinweis": "Nahe der Altstadt, Oktopus aus dem Ofen", "g": 4.6, "n": 1094},
    {"name": "Kantina", "tags": ["veg"], "hinweis": "Altstadt beim Sergierbogen", "g": 4.4, "n": 1794},
    {"name": "Pizzeria Jupiter", "tags": ["pizza"], "hinweis": "Einfach und günstig, unterhalb des Kastells", "g": 4.7, "n": 14836},
  ],
  veruda: [
    {"name": "Ribarska Koliba restaurant", "tags": ["fisch"], "hinweis": "Direkt an der Marina, Blick auf die Boote", "g": 4.4, "n": 543},
  ],
  pomer: [
    {"name": "Konoba Istriana", "tags": ["fisch", "peka", "urig"], "hinweis": "Peka einen Tag vorher bestellen", "g": 4.3, "n": 1193},
    {"name": "Sopravento", "tags": ["fisch"], "hinweis": "In der ACI-Marina, Terrasse zum Hafen", "g": null, "n": null},
  ],
  rovinj: [
    {"name": "Puntulina Restaurant, Rovinj", "tags": ["fisch", "gehoben"], "hinweis": "Terrassen auf den Felsen am Wasser, reservieren", "g": 4.5, "n": 4053},
    {"name": "Kantinon Tavern", "tags": ["fisch", "urig"], "hinweis": "Einfache Fischerküche am Hafen", "g": 4.3, "n": 1322},
    {"name": "Brasserie Adriatic", "tags": ["fisch"], "hinweis": "An der Hafenpromenade", "g": 4.6, "n": 571},
  ],
  vrsar: [
    {"name": "Restoran Trošt", "tags": ["fisch"], "hinweis": "Direkt am Hafen, eher teuer", "g": 4.7, "n": 2497},
    {"name": "Konoba Pjaca Vrsar", "tags": ["fisch", "urig"], "hinweis": "Ruhiger, am Trg Degrassi", "g": 4.6, "n": 393},
    {"name": "IL SEGRETO Restaurant & beach bar", "tags": ["fisch"], "hinweis": "Tische am Wasser früh reservieren", "g": 4.7, "n": 1940},
  ],
  porec: [
    {"name": "Restaurant Sveti Nikola", "tags": ["fisch", "gehoben"], "hinweis": "Direkt am Hafen", "g": 4.6, "n": 1431},
    {"name": "Restaurant Divino", "tags": ["fisch"], "hinweis": "An der Uferpromenade", "g": 4.5, "n": 779},
    {"name": "Restaurant Spinnaker", "tags": ["fisch"], "hinweis": "An der Uferpromenade", "g": 4.8, "n": 400},
  ],
  unije: [
    {"name": "Konoba kod Joze", "tags": ["fisch", "urig"], "hinweis": "Einfache Konoba am Ufer, Fisch und Grill", "g": null, "n": null},
    {"name": "BaraBar", "tags": ["pizza"], "hinweis": "Bar mit Pizza im Dorf", "g": null, "n": null},
  ],
  ilovik: [
    {"name": "Casa Esempio Bar & Bites", "tags": ["fisch"], "hinweis": "Am Hafen", "g": 4.7, "n": 491},
    {"name": "Konoba Oliva Ilovik", "tags": ["fisch", "urig"], "hinweis": "Kurz vom Ufer im Ort", "g": 4.7, "n": 607},
    {"name": "Restaurant PORTO", "tags": ["fisch"], "hinweis": "Der Wirt bringt Gäste mit dem Boot zurück", "g": 4.1, "n": 241},
  ],
  malilosinj: [
    {"name": "Bocca Vera", "tags": ["pizza", "fisch"], "hinweis": "An der Riva im Hafen", "g": 4.6, "n": 2851},
    {"name": "Nostromo", "tags": ["fisch"], "hinweis": "Fischrestaurant im Ort, abends reservieren", "g": 4.7, "n": 778},
    {"name": "Konoba Corrado", "tags": ["peka", "urig"], "hinweis": "Lamm und Fisch aus der Peka, vorbestellen", "g": 4.5, "n": 690},
  ],
  cres: [
    {"name": "Bistro Melin", "tags": ["fisch"], "hinweis": "Familienbetrieb, wenige Minuten vom Hafen", "g": 4.7, "n": 941},
    {"name": "Ante Kurtović", "tags": ["fisch"], "hinweis": "Im Zentrum am Hafen", "g": 4.5, "n": 165},
    {"name": "Bistro-pizzeria Krusija", "tags": ["pizza", "fisch", "veg"], "hinweis": "Am Hafen, günstig", "g": 4.5, "n": 522},
  ],
  rabac: [
    {"name": "Restoran Capitano Rabac", "tags": ["fisch"], "hinweis": "An der Uferpromenade", "g": 4.5, "n": 880},
    {"name": "La Pentola Trattoria Rabac", "tags": ["fisch", "pizza"], "hinweis": "Am Ufer an der Hauptstraße", "g": 4.3, "n": 2119},
    {"name": "Restaurant Marina", "tags": ["fisch"], "hinweis": "Am Ufer im Ort", "g": 4.4, "n": 427},
  ],
};
