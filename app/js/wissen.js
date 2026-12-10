/* Wissensgebiete der Segelprofi-App.
   Jedes Thema: kurze Abschnitte zum Auffrischen, drei Prüffragen und eine PDF-Datei in /pdf.
   Inhalte nach den Kursunterlagen und den Methoden der Ausbilder (Stand 10.12.2026). */

export const WISSEN = [
  {
    id: 'ausweichen', nr: 1, titel: 'Ausweichregeln', kurz: 'Wer weicht wem aus?', bild: 'segeln-am-wind.webp', min: 6,
    abschnitte: [
      ['Segler unter sich', [
        'Wind von verschiedenen Seiten: Backbordbug weicht Steuerbordbug. Merksatz aus dem Kurs: rechts vor links.',
        'Wind von derselben Seite: Luv weicht Lee. Das Boot, das näher am Wind liegt, hält sich frei.',
        'Kannst du nicht sicher sagen, von welcher Seite der andere den Wind hat, weichst du aus.'
      ]],
      ['Maschine gegen Segel', [
        'Ein Maschinenfahrzeug weicht einem Segelfahrzeug aus.',
        'Ausnahmen: im engen Fahrwasser, im Verkehrstrennungsgebiet und gegenüber Fahrzeugen, die nur eingeschränkt manövrieren können (Fischer beim Fischen, Berufsschifffahrt im Fahrwasser).',
        'Läuft dein Motor, bist du ein Maschinenfahrzeug, auch mit gesetzten Segeln. Am Tag zeigt das ein schwarzer Kegel mit der Spitze nach unten.'
      ]],
      ['Maschine gegen Maschine', [
        'Kreuzende Kurse: Wer den anderen an seiner Steuerbordseite sieht, weicht aus.',
        'Entgegengesetzte Kurse: Beide ändern den Kurs nach Steuerbord.',
        'Der Überholer weicht immer aus, egal ob Segel oder Motor.'
      ]]
    ],
    tipp: 'Weiche früh und deutlich aus. Eine kleine Kursänderung sieht der andere nicht. Lieber 30 Grad und sofort, als 5 Grad im letzten Moment.',
    quiz: [
      ['Zwei Segelyachten, beide Wind von Backbord. Wer weicht?', ['Die Yacht in Luv', 'Die Yacht in Lee', 'Die größere Yacht'], 0],
      ['Du segelst mit laufendem Motor. Was bist du nach den Regeln?', ['Segelfahrzeug', 'Maschinenfahrzeug', 'Je nach Geschwindigkeit'], 1],
      ['Zwei Motorboote auf entgegengesetztem Kurs. Was tun beide?', ['Nach Backbord ausweichen', 'Nach Steuerbord ausweichen', 'Der Schnellere weicht'], 1]
    ]
  },
  {
    id: 'lichter', nr: 2, titel: 'Lichterführung', kurz: 'Was du nachts siehst', bild: 'mond-marina.webp', min: 5,
    abschnitte: [
      ['Die Grundlichter', [
        'Seitenlichter: rot an Backbord, grün an Steuerbord, je 112,5 Grad.',
        'Hecklicht: weiß, 135 Grad nach achtern.',
        'Topplicht: weiß, 225 Grad nach vorn. Es zeigt Maschinenfahrt.'
      ]],
      ['Segeln oder motoren', [
        'Unter Segeln: Seitenlichter und Hecklicht. Bis 20 m darf das als Dreifarbenlaterne im Masttopp brennen.',
        'Unter Motor: zusätzlich das Topplicht. Die Dreifarbenlaterne bleibt dann aus.',
        'Vor Anker: weißes Rundumlicht, dort wo man es gut sieht.'
      ]],
      ['Lesen, was entgegenkommt', [
        'Siehst du rot und grün zugleich, kommt das Fahrzeug direkt auf dich zu.',
        'Siehst du nur rot, fährt es von links nach rechts vor dir vorbei. Bei Maschinenfahrt musst du dann ausweichen.',
        'Zwei Topplichter, das hintere höher als das vordere: Maschinenfahrzeug ab 50 m Länge. Abstand halten.'
      ]]
    ],
    tipp: 'Prüf bei der Übernahme alle Lichter, auch das Ankerlicht. Eine durchgebrannte Birne fällt sonst erst in der Nacht auf.',
    quiz: [
      ['Welche Farbe hat das Seitenlicht an Steuerbord?', ['Rot', 'Grün', 'Weiß'], 1],
      ['Darfst du unter Motor die Dreifarbenlaterne einschalten?', ['Ja', 'Nein', 'Nur unter 12 m'], 1],
      ['Welches Licht zeigt eine Yacht vor Anker?', ['Weißes Rundumlicht', 'Rotes Rundumlicht', 'Nur das Hecklicht'], 0]
    ]
  },
  {
    id: 'betonnung', nr: 3, titel: 'Betonnung und Kardinalzeichen', kurz: 'Tonnen richtig lesen', bild: 'yacht-bucht.webp', min: 7,
    abschnitte: [
      ['Lateralzeichen in der Adria (System A)', [
        'Von See kommend liegt Rot an Backbord und Grün an Steuerbord.',
        'Rote Zeichen sind meist Stumpftonnen oder Spieren, grüne Spitztonnen.',
        'Beim Auslaufen dreht sich das um.'
      ]],
      ['Kardinalzeichen', [
        'Sie markieren eine Gefahr, oft eine Untiefe. Du fährst auf der Seite vorbei, nach der das Zeichen benannt ist. Nordzeichen heißt: nördlich davon ist es sicher.',
        'Häufig liegt nur eine Tonne, nicht vier.',
        'Die Kegelspitzen zeigen auf Schwarz. Nord: beide nach oben. Süd: beide nach unten. Ost: wie ein O um die Kegel. West: wie ein W durch die Kegel.',
        'Nachts hilft das Zifferblatt: Ost 3 Blitze, Süd 6 (mit langem Blitz), West 9, Nord funkelt durchgehend.'
      ]],
      ['Weitere Zeichen', [
        'Einzelgefahrenzeichen: schwarz-rot mit zwei schwarzen Kugeln. Rundum passierbar, mit gebührendem Abstand.',
        'Zeichen für sicheres Wasser: rot-weiß senkrecht gestreift, rote Kugel.',
        'Sonderzeichen: gelb, zum Beispiel für Badezonen.'
      ]]
    ],
    tipp: 'Fang beim Lernen mit dem Nordzeichen an. Wenn du das sicher kannst, kommen die anderen drei fast von selbst.',
    quiz: [
      ['Du siehst ein Westzeichen. Wo ist das sichere Wasser?', ['Östlich', 'Westlich', 'Rundum'], 1],
      ['Wie zeigen die Kegel beim Südzeichen?', ['Beide nach oben', 'Beide nach unten', 'Spitzen zueinander'], 1],
      ['Wie umfährst du ein Einzelgefahrenzeichen?', ['Nur nördlich', 'Rundum mit Abstand', 'Gar nicht, es ist gesperrt'], 1]
    ]
  },
  {
    id: 'ablegen', nr: 4, titel: 'Ablegen aus der Box', kurz: 'Mooring und Heckleinen', bild: 'leine.webp', min: 6,
    abschnitte: [
      ['Vorher im Cockpit', [
        'Alle kommen zum Team-Meeting ins Cockpit. Niemand ist unter Deck oder schon auf dem Vorschiff.',
        'Windrichtung an den Fähnchen in den Wanten ablesen, nicht am Verklicker im Masttopp.',
        'Der Skipper zeigt mit ausgestrecktem Arm in den Wind. Die Gefahrenseite ist die Seite in Lee. Dort steht jemand mit einem losen Fender.'
      ]],
      ['Positionen und Klampen-Code', [
        'Eine Person je Heckleine, eine an der Mooring. Sie ist gleichzeitig Ausguck.',
        'Klampen-Code: 0 heißt eine Runde um die Klampe. 8 heißt Kreuzschlag. 9 heißt Kopfschlag.',
        'Kein Knoten wird ohne Kommando gelöst.'
      ]],
      ['Kommandos mit Rückmeldung', [
        'Motor in Leerlauf starten, sofort Kühlwasser prüfen, zwei Minuten warmlaufen lassen.',
        '"Alle Leinen auf 0!" Jede Position meldet zurück.',
        '"Ich dampfe ein!" Dann "Boxengasse frei?" an den Ausguck.',
        '"Mooring fallen lassen!" Antwort: "Mooring abgesunken!"',
        '"Achterleinen fieren!" Wenn das Boot Fahrt hat: "Achterleinen einholen!"'
      ]],
      ['Nach dem Ablegen', [
        'Radarblick: Niemand schießt Leinen auf. Alle schauen, bis ihr aus dem Hafen seid.',
        'Leinen und Fender kommen erst draußen weg.'
      ]]
    ],
    tipp: 'So langsam wie möglich, so schnell wie nötig.',
    quiz: [
      ['Wo liest du die Windrichtung im Hafen ab?', ['Am Verklicker', 'An den Fähnchen in den Wanten', 'In der Wetter-App'], 1],
      ['Was bedeutet "auf 0"?', ['Leine los', 'Eine Runde um die Klampe', 'Kopfschlag'], 1],
      ['Wann holt ihr die Achterleinen ein?', ['Sofort nach dem Fallenlassen der Mooring', 'Wenn das Boot Fahrt hat und steuerbar ist', 'Erst außerhalb des Hafens'], 1]
    ]
  },
  {
    id: 'anlegen', nr: 5, titel: 'Anlegen mit Mooring', kurz: 'Rückwärts in die Box', bild: 'yacht-marina.webp', min: 6,
    abschnitte: [
      ['Vorbereitung', [
        'Fender auf beiden Seiten, Heckleinen klar, Bootshaken bereit.',
        'Rollen verteilen und laut ansagen. Einer übernimmt die Mooring.'
      ]],
      ['Der Ablauf', [
        'Heckleinen an Land auf Slip legen.',
        'Motor vorwärts gegen die Heckleinen eindampfen. Nie im Leerlauf, während die Mooring aufgenommen wird.',
        'Mooring außen am Rumpf entlang nach vorn führen.',
        'Heckleinen fieren, bis das Boot etwa einen Meter weiter weg liegt als gewünscht.',
        'Mooring belegen, dann rückwärts in die Mooring eindampfen.',
        'Zum Schluss Heckleinen dichtholen und belegen. Der Rückwärtsgang bleibt drin, bis beide Leinen fest sind.'
      ]],
      ['Abbruch', [
        'Ruft der Rudergänger "Abbruch!", lassen alle sofort Leinen und Mooring los, auch wenn sie schon auf 0 waren.',
        'Das Boot muss frei sein, damit es wieder herausfahren kann.'
      ]]
    ],
    tipp: 'Die Mooringleine immer außen am Rumpf nach vorn führen. Zwischen Rumpf und Leine darf nichts hängen, sonst landet sie in der Schraube.',
    quiz: [
      ['Welcher Gang ist eingelegt, während die Mooring aufgenommen wird?', ['Leerlauf', 'Vorwärts in die Heckleinen', 'Rückwärts'], 1],
      ['Was passiert bei "Abbruch!"?', ['Alle halten fest', 'Alle lassen Leinen und Mooring los', 'Nur die Mooring wird losgelassen'], 1],
      ['Wie wird die Mooring nach vorn geführt?', ['Innen über Deck', 'Außen am Rumpf', 'Unter dem Boot durch'], 1]
    ]
  },
  {
    id: 'ankern', nr: 6, titel: 'Ankern und Landleine', kurz: 'Der Anker hält, wenn er eingefahren ist', bild: 'cockpit-bucht.webp', min: 7,
    abschnitte: [
      ['Grundlagen', [
        'Der Anker hält nicht wegen des Gewichts der Kette. Er hält so gut, wie er eingefahren ist.',
        'Seegras meiden. Es steht unter Schutz und der Anker gräbt sich dort schlecht ein.',
        'Kettenlänge: mindestens dreimal die Wassertiefe, bei mehr Wind fünf- bis siebenmal.'
      ]],
      ['Ablauf', [
        'Langsam gegen den Wind anfahren und aufstoppen.',
        'Der Rudergänger zeigt dem Crewmitglied an der Ankerwinsch per Handzeichen, wie viele Meter Kette es werden.',
        '"Anker fallen lassen!" Dabei fährt das Boot ganz langsam rückwärts, sonst landet die Kette auf dem Anker.',
        'Ist die Kette draußen: "Anker ausgelegt." Dann "Ich fahre den Anker ein!", erst wenig, dann mehr Gas.',
        'Haltetest: Kette straff, kein Rumpeln, Peilungen bleiben gleich. 15 bis 20 Sekunden mit erhöhter Drehzahl halten. Dann "Maschine aus!".'
      ]],
      ['Anker auf', [
        'Die Winsch nicht das Boot zum Anker ziehen lassen. Sonst fliegt die Sicherung.',
        'Vorn zeigt jemand mit ausgestrecktem Arm, wohin die Kette läuft. Der Rudergänger fährt langsam hinterher, die Winsch holt nur die lose Kette ein.'
      ]],
      ['Landleine', [
        'Mit Landleine mindestens viermal die Wassertiefe Kette.',
        'Leine um Felsen oder Ring und doppelt zurück an Bord. Nicht ungeschützt um Bäume.',
        'In die Mitte der Leine einen Fender hängen, damit andere Skipper sie sehen.'
      ]]
    ],
    tipp: 'Lass dir bei der Übernahme zeigen, wo die Sicherung der Ankerwinsch sitzt. Sie ist größer als die anderen und oft gut versteckt.',
    quiz: [
      ['Wie viel Kette mindestens bei 6 m Wassertiefe?', ['6 m', '18 m', '30 m'], 1],
      ['Was macht das Boot beim Fallenlassen des Ankers?', ['Steht still', 'Fährt ganz langsam rückwärts', 'Fährt vorwärts'], 1],
      ['Wie lange dauert der Haltetest mit erhöhter Drehzahl?', ['2 bis 3 Sekunden', '15 bis 20 Sekunden', '5 Minuten'], 1]
    ]
  },
  {
    id: 'boje', nr: 7, titel: 'An die Boje', kurz: 'Auch bei hoher Bordwand', bild: 'navigation.webp', min: 4,
    abschnitte: [
      ['Klassisch mit Bootshaken', [
        'Langsam gegen den Wind auf die Boje zufahren. Vorn zeigt jemand mit dem Arm, wo die Boje gerade ist.',
        'Leine durch die Öse fädeln und doppelt zurück an Bord nehmen.'
      ]],
      ['V-Wurf bei hoher Bordwand', [
        'Auf dem Katamaran kommt man mit dem Haken oft nicht an die Boje.',
        'Ein Leinenende auf der Klampe belegen, das andere in der Hand. Die Leine im V über die Boje werfen.',
        'Beim Anziehen zieht sie sich wie eine Schlinge unter der Boje zu. Das Boot ist in Sekunden gesichert, auch bei Wind und Welle.'
      ]],
      ['Danach sichern', [
        'In Ruhe eine zweite Leine anbringen.',
        'Nicht an den Kunststoffösen oben auf der Boje. Sonne und Salz machen sie spröde.',
        'Immer an die Öse unter der Boje, wo die Leine zum Grund geht. Bei Bedarf per Beiboot, vorher Maschine aus.'
      ]]
    ],
    tipp: 'Übe den V-Wurf einmal im Hafen an einer Klampe am Steg. Dann klappt er auch, wenn es draußen weht.',
    quiz: [
      ['Wo befestigst du die zweite Leine an der Boje?', ['An der Öse oben', 'An der Öse unter der Boje', 'Am Bojenkörper'], 1],
      ['Wofür eignet sich der V-Wurf besonders?', ['Für hohe Bordwände', 'Für Schlauchboote', 'Nur bei Flaute'], 0],
      ['Was gilt vor dem Schwimmen zur Boje?', ['Maschine aus', 'Anker fallen lassen', 'Licht an'], 0]
    ]
  },
  {
    id: 'mob', nr: 8, titel: 'Mensch über Bord', kurz: 'Die ersten Sekunden zählen', bild: 'vorschiff.webp', min: 6,
    abschnitte: [
      ['Sofort', [
        'Laut rufen: "Mensch über Bord an Steuerbord" oder "an Backbord".',
        'Der Skipper bestimmt eine Person, die ununterbrochen mit ausgestrecktem Arm auf die Person im Wasser zeigt.',
        'Rettungsring oder Rettungskragen hinterherwerfen, nachts mit Licht.',
        'MOB-Taste am Plotter oder Funkgerät drücken.'
      ]],
      ['Notruf', [
        'Mayday per DSC-Notalarm, wenn die Person aus dem Blick ist, wenn es Nacht ist, das Wasser kalt ist oder die Bergung nicht in wenigen Minuten gelingt.'
      ]],
      ['Zurück zur Person', [
        'Motor starten. Vor dem Einkuppeln prüfen, dass keine Leine im Wasser hängt.',
        'Je nach Können: Q-Wende unter Segeln oder alle Schoten los und unter Motor zurück. Vorsicht vor schlagenden Schoten.',
        'Die Person in Lee aufnehmen. Dort liegt sie im Wellenschatten und das Boot treibt auf sie zu.',
        'In unmittelbarer Nähe auskuppeln, wegen der Schraube.'
      ]],
      ['Bergen', [
        'Badeleiter, wenn die Person klettern kann.',
        'Sonst Rettungskragen mit Fall über die Winsch, Großschot als Flaschenzug oder Vorsegel als Schlinge.',
        'Nach langer Zeit im kalten Wasser möglichst waagerecht bergen.'
      ]]
    ],
    tipp: 'Sprecht das Manöver am ersten Tag einmal mit der ganzen Crew durch. Jeder sollte wissen, wo Rettungsring und MOB-Taste sind.',
    quiz: [
      ['Was ist der erste Schritt?', ['Funkgerät einschalten', 'Laut rufen und Seite nennen', 'Segel bergen'], 1],
      ['Auf welcher Seite nimmst du die Person auf?', ['In Luv', 'In Lee', 'Egal'], 1],
      ['Was prüfst du vor dem Einkuppeln?', ['Kühlwasser', 'Keine Leine im Wasser', 'Tankanzeige'], 1]
    ]
  },
  {
    id: 'funk', nr: 9, titel: 'Funk und Notruf', kurz: 'Mayday, Pan-Pan, Sécurité', bild: 'funk.webp', min: 5,
    abschnitte: [
      ['Die drei Stufen', [
        'Mayday: unmittelbare Gefahr für Menschen oder Schiff.',
        'Pan-Pan: dringend, aber keine unmittelbare Lebensgefahr. Zum Beispiel Motorausfall vor einer Küste.',
        'Sécurité: Sicherheitsmeldung, etwa Treibgut oder ein Wetterhinweis.',
        'Hochstufen geht. Von Mayday zurück auf Pan-Pan ist nicht erlaubt.'
      ]],
      ['So setzt du Mayday ab', [
        'Funkgerät einschalten, Kanal 16. Wenn möglich zuerst DSC-Notalarm über die rote Taste.',
        'Dreimal Mayday, dreimal der Schiffsname, Rufzeichen und MMSI.',
        'Position, Art des Notfalls, Personen an Bord, welche Hilfe du brauchst. Mit "Over" abschließen.'
      ]],
      ['Nummern in Kroatien', [
        'Seenotrettung (MRCC Rijeka): 195',
        'Europäischer Notruf: 112',
        'Wetterberichte kündigt die Küstenfunkstelle per DSC an und nennt dann den Arbeitskanal.'
      ]]
    ],
    tipp: 'Zeig deiner Crew vor dem Ablegen, wie man das Funkgerät einschaltet. Im Notfall bist vielleicht du derjenige, der nicht funken kann.',
    quiz: [
      ['Welcher Kanal ist der Not- und Anrufkanal?', ['Kanal 9', 'Kanal 16', 'Kanal 72'], 1],
      ['Darfst du von Mayday auf Pan-Pan zurückstufen?', ['Ja', 'Nein', 'Nur mit Erlaubnis der Küstenfunkstelle'], 1],
      ['Welche Nummer hat die Seenotrettung in Kroatien?', ['195', '911', '122'], 0]
    ]
  },
  {
    id: 'wetter', nr: 10, titel: 'Wetter in der Adria', kurz: 'Bora, Jugo, Maestral', bild: 'sonnenuntergang.webp', min: 6,
    abschnitte: [
      ['Maestral', [
        'Die Schönwetterbrise im Sommer aus Nordwest.',
        'Setzt meist ab Mittag ein und schläft am Abend wieder ein. Oft 10 bis 20 Knoten.',
        'Plan die längeren Strecken so, dass du mit ihm segelst.'
      ]],
      ['Bora', [
        'Fallwind aus Nordost, kalt und trocken. Kommt in starken Böen von den Bergen.',
        'Die Bora kommt fast nie unangekündigt. Der Wetterdienst, der Hafenmeister und die Leute vor Ort warnen früh.',
        'Für die Nacht einen Platz suchen, der nach Nordosten geschützt ist.'
      ]],
      ['Jugo', [
        'Warmer, feuchter Wind aus Südost. Baut sich über Tage auf und bringt lange Welle.',
        'Fallender Luftdruck und diesige Sicht sind typische Vorzeichen.',
        'Buchten und Häfen, die nach Süden offen sind, werden dann ungemütlich.'
      ]],
      ['Quellen', [
        'Kroatischer Wetterdienst DHMZ (meteo.hr), Windy, die Wetterberichte über Funk.',
        'Morgens und abends prüfen, nicht nur einmal am Tag.'
      ]]
    ],
    tipp: 'Frag im Hafen nach. Hafenmeister und Fischer kennen ihr Revier besser als jede App.',
    quiz: [
      ['Aus welcher Richtung kommt die Bora?', ['Nordost', 'Südost', 'Nordwest'], 0],
      ['Welcher Wind bringt lange Welle aus Süden?', ['Maestral', 'Jugo', 'Bora'], 1],
      ['Wann setzt der Maestral meist ein?', ['Nachts', 'Ab Mittag', 'Bei Sonnenaufgang'], 1]
    ]
  },
  {
    id: 'uebernahme', nr: 11, titel: 'Yachtübernahme', kurz: 'Was du am ersten Tag prüfst', bild: 'praxis-steuer.webp', min: 6,
    abschnitte: [
      ['Organisation', [
        'Gepäck bleibt erst am Steg. Die Crew geht Kaffee trinken, während Skipper und Co-Skipper übernehmen.',
        'Zu zweit prüfen und alles fotografieren, was schon beschädigt ist.'
      ]],
      ['Technik', [
        'Motor: Ölstand, Kühlwasser, Keilriemen. Ersatz-Impeller an Bord?',
        'Wo sitzt die Sicherung der Ankerwinsch?',
        'Echolot: Zeigt es die Tiefe ab Wasseroberfläche oder ab Kiel?',
        'Lichter, Bilgepumpe, Gas, Toiletten.'
      ]],
      ['Ausrüstung', [
        'Fender und Leinen gegen die Inventarliste zählen.',
        'Rettungswesten: Prüfdatum ansehen, Größen für alle, auch für Kinder.',
        'Rollgroß: Ratsche an der Trommel am Mast, frei oder gesperrt?',
        'Mit Kleinkindern oder Hund: Reelingnetz anfragen.'
      ]],
      ['Versicherung', [
        'Skipper-Haftpflicht und Kautionsversicherung vorher abschließen.',
        'Die Kosten kann die Crew über die Bordkasse teilen.'
      ]]
    ],
    tipp: 'Fotos von jedem Kratzer mit Datum. Das spart bei der Rückgabe jede Diskussion.',
    quiz: [
      ['Was macht die Crew während der Übernahme?', ['Gepäck verstauen', 'Kaffee trinken gehen', 'Einkaufen auf dem Boot verstauen'], 1],
      ['Was zählst du gegen die Inventarliste?', ['Fender und Leinen', 'Teller', 'Kissen'], 0],
      ['Welche Versicherungen sind sinnvoll?', ['Skipper-Haftpflicht und Kaution', 'Nur Reiserücktritt', 'Keine'], 0]
    ]
  },
  {
    id: 'kroatien', nr: 12, titel: 'Regeln in Kroatien', kurz: 'Papiere und Vorschriften', bild: 'frapa-luftbild.webp', min: 4,
    abschnitte: [
      ['Papiere an Bord', [
        'Bootsführerschein des Skippers und ein UKW-Funkzeugnis (SRC) von mindestens einer Person an Bord.',
        'Reisepass oder Ausweis aller Crewmitglieder. Die Crewliste stellt die Charterbasis aus.',
        'Jedes Motorboot braucht in Kroatien einen Führerschein, auch mit kleinem Motor.'
      ]],
      ['Gebühren', [
        'Kurtaxe für die Crew wird meist beim Check-in abgerechnet.',
        'Nationalparks wie Kornati und Krka sowie der Naturpark Telašćica kosten Eintritt. Am günstigsten vorher online.'
      ]],
      ['Unterwegs', [
        'Promillegrenze für den Skipper: 0,5.',
        'Nicht über Seegras ankern.',
        'Landleinen nicht ungeschützt um Bäume legen.'
      ]]
    ],
    tipp: 'Fotografier alle Papiere und leg die Fotos offline aufs Handy. Im Hafenamt geht so vieles schneller.',
    quiz: [
      ['Wer an Bord braucht ein Funkzeugnis?', ['Niemand', 'Mindestens eine Person', 'Alle'], 1],
      ['Welche Promillegrenze gilt für den Skipper?', ['0,0', '0,5', '0,8'], 1],
      ['Wo kaufst du Nationalpark-Tickets am günstigsten?', ['Vorher online', 'Beim Ranger auf dem Wasser', 'Im Supermarkt'], 0]
    ]
  }
];
