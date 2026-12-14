/* Bereich Funk: Kapitel nach den Segelprofi-Lernunterlagen zum Short Range Certificate (SRC, GMDSS/UKW).
   Jedes Kapitel: Abschnitte, optional Tabellen und Funksprüche zum Mitsprechen, ein Tipp und drei Prüffragen.
   Funkspruch-Zeilen: Text in [eckigen Klammern] ist ein Platzhalter, alles andere wird so gesprochen. */

export const FUNK = [
  {
    id: 'funkregeln', titel: 'Rangfolge und Funkerregeln', kurz: 'Wer hat Vorrang?', min: 3,
    abschnitte: [
      ['Rangfolge im Funkverkehr', [
        'Was das Leben auf See betrifft, geht immer vor. Vor jeder Aussendung prüfst du, dass du keinen Verkehr mit höherem Rang störst.'
      ]]
    ],
    tabellen: [{ titel: 'Die vier Stufen', kopf: ['Rang', 'Verkehr', 'Zeichen'], zeilen: [
      ['1', 'Notverkehr', 'MAYDAY'], ['2', 'Dringlichkeitsverkehr', 'PAN PAN'], ['3', 'Sicherheitsverkehr', 'SECURITE'], ['4', 'Sonstiger Verkehr', 'Routine']
    ] }],
    abschnitte2: [
      ['Die drei Funkerregeln', [
        'Erst hören, dann senden. Kein laufender Verkehr darf gestört werden.',
        'Keine Aussendung ohne Stationsnamen. Auch ein Test braucht Namen oder Callsign.',
        'Keine unnötigen Aussendungen. Kurz halten, die Kanäle sind oft überlastet.'
      ]],
      ['Gut zu wissen', [
        'Ein Anruf, der nicht beantwortet wird, darf frühestens nach drei Minuten wiederholt werden.',
        'Anrufe auf Kanal 16 dauern höchstens eine Minute. Notmeldungen sind ausgenommen.',
        'Ein Test dauert höchstens 10 Sekunden, mit dem Wort „Test“, dem Callsign und möglichst wenig Leistung.',
        'Die Funkdisziplin wird überwacht. Verstöße können bis zum Entzug des Funkzeugnisses führen.'
      ]]
    ],
    tipp: 'Bevor du die Sprechtaste drückst: kurz hinhören und überlegen, was du sagen willst. Wer erst beim Sprechen nachdenkt, blockiert den Kanal.',
    quiz: [
      ['Was hat im Funkverkehr den höchsten Rang?', ['SECURITE', 'MAYDAY', 'PAN PAN'], 1],
      ['Wie lautet die erste Funkerregel?', ['Erst hören, dann senden', 'Immer mit voller Leistung senden', 'Immer auf Englisch funken'], 0],
      ['Nach wie vielen Minuten darfst du einen unbeantworteten Anruf wiederholen?', ['Nach 1 Minute', 'Nach 3 Minuten', 'Nach 10 Minuten'], 1]
    ]
  },
  {
    id: 'kanaele', titel: 'Wichtige UKW-Kanäle', kurz: '16, 70, 06, 13, 72', min: 4,
    abschnitte: [
      ['UKW auf einen Blick', [
        'Im UKW-Seefunk spricht man von Kanälen statt Frequenzen: Kanal 1 bis 28 und 60 bis 88.',
        'UKW reicht nur so weit, wie die Antennen einander „sehen“. Mit der Antenne im Masttopp sind bis etwa 30 sm möglich, per DSC fast doppelt so viel.',
        'Handfunkgeräte senden mit 1 Watt und reichen deutlich weniger weit. Sie müssen wasserdicht sein und Kanal 16 haben. Empfohlen sind 06, 13, 15, 16 und 17.'
      ]]
    ],
    tabellen: [{ titel: 'Diese Kanäle musst du kennen', kopf: ['Kanal', 'Wofür'], zeilen: [
      ['16', 'Not-, Sicherheits- und Anrufkanal (156,8 MHz). Wird an der Küste ständig abgehört.'],
      ['70', 'Nur DSC: digitaler Notalarm und Anrufe. Hier wird nie gesprochen.'],
      ['06', 'Schiff-Schiff, auch für Suche und Rettung (SAR) mit Flugzeugen. Arbeitskanal bei PAN PAN.'],
      ['10', 'SAR-Verkehr mit Luftfahrzeugen.'],
      ['13', 'Sicherheit der Schifffahrt, Schiff-Schiff. Arbeitskanal bei SECURITE.'],
      ['69, 72', 'Für Sportboote: private Gespräche, zum Beispiel unter Crews in der Flottille.']
    ] }],
    tabellen2: [{ titel: 'Arbeitskanäle beim DSC-Anruf', kopf: ['Verkehr', 'Kanal'], zeilen: [
      ['Routine', '72 oder 69'], ['Sicherheit', '13 oder 16'], ['Dringlichkeit', '06 oder 16'], ['Not', '16']
    ] }],
    tipp: 'Kleb dir einen Zettel mit 16, 70, 06, 13 und 72 neben das Funkgerät. In der Aufregung ist der Kopf sonst leer.',
    quiz: [
      ['Auf welchem Kanal darf nie gesprochen werden?', ['Kanal 16', 'Kanal 70', 'Kanal 72'], 1],
      ['Welcher Kanal ist für private Gespräche zwischen Yachten gedacht?', ['Kanal 72', 'Kanal 13', 'Kanal 10'], 0],
      ['Wie weit reicht UKW mit Antenne im Masttopp ungefähr?', ['Bis etwa 5 sm', 'Bis etwa 30 sm', 'Weltweit'], 1]
    ]
  },
  {
    id: 'geraet', titel: 'Funkgerät bedienen', kurz: 'In sechs Schritten senden', min: 3,
    abschnitte: [
      ['So funkst du', [
        'Gerät einschalten (POWER).',
        'Kanal einstellen (CHANNEL).',
        'Rauschsperre aufdrehen (SQL). Rauscht es, ist der Kanal frei. Dann zurückdrehen, bis das Rauschen gerade verschwindet. Rauscht es nicht, wird gesendet: Finger weg von der Taste.',
        'Lautstärke einstellen (VOL). Sie wirkt nur auf den Lautsprecher, nicht auf den Handhörer.',
        'Sendeleistung wählen (HI/LO): 25 Watt oder 1 Watt.',
        'Sprechtaste am Mikrofon drücken, sprechen, mit „Over“ enden und die Taste sofort loslassen.'
      ]],
      ['Nützliche Tasten', [
        'Die Taste 16 springt sofort auf Kanal 16, egal welcher Kanal eingestellt ist.',
        'DUAL überwacht zwei Kanäle im Wechsel. Einer davon ist immer Kanal 16.',
        'Beim Abnehmen des Mikrofons nicht schon die Sprechtaste drücken. Sonst sendest du den Träger und blockierst den Kanal.'
      ]]
    ],
    tipp: 'Lass dir bei der Yachtübernahme das Funkgerät zeigen. Jedes Modell ist etwas anders, und die Distress-Taste suchst du im Notfall nicht gern.',
    quiz: [
      ['Die Rauschsperre ist aufgedreht und du hörst kein Rauschen. Was heißt das?', ['Der Kanal ist frei', 'Auf dem Kanal wird gesendet', 'Das Gerät ist kaputt'], 1],
      ['Welche Sendeleistung hat die Stellung HI?', ['1 Watt', '5 Watt', '25 Watt'], 2],
      ['Was überwacht die DUAL-Funktion immer mit?', ['Kanal 70', 'Kanal 16', 'Kanal 72'], 1]
    ]
  },
  {
    id: 'gmdss', titel: 'GMDSS, DSC und MMSI', kurz: 'Das digitale Notrufsystem', min: 5,
    abschnitte: [
      ['GMDSS', [
        'Das Global Maritime Distress and Safety System ist das weltweite Seenot- und Sicherheitsfunksystem, voll in Kraft seit 1999.',
        'Dazu gehören Sprechfunk, der digitale Selektivruf DSC, Satellitenfunk (Inmarsat, Cospas-Sarsat) und NAVTEX.'
      ]],
      ['DSC und die Distress-Taste', [
        'DSC sendet digitale Anrufe und Notalarme auf Kanal 70.',
        'Die Distress-Taste sendet einen Notalarm mit deiner MMSI, der GPS-Position und der Uhrzeit. Im Menü kannst du die Art des Notfalls wählen, zum Beispiel Feuer, Wassereinbruch, Kollision, Sinken oder Mann über Bord.',
        'Ohne Bestätigung wiederholt das Gerät den Alarm nach 3,5 bis 4,5 Minuten von selbst.',
        'Nach dem DSC-Anruf folgt die eigentliche Meldung immer im Sprechfunk. Nur der Notalarm selbst trägt schon die wichtigsten Angaben.'
      ]],
      ['MMSI', [
        'Die MMSI ist die neunstellige Rufnummer deiner Funkstelle. Die ersten drei Ziffern (MID) nennen das Land, Österreich ist 203.',
        'Küstenfunkstellen beginnen mit 00, zum Beispiel Split Radio 00 238 0100.',
        'Gruppen beginnen mit einer 0, so lassen sich mehrere Schiffe auf einmal rufen.'
      ]],
      ['Weitere Helfer im Notfall', [
        'EPIRB: Seenotfunkbake. Sie löst im Wasser selbst aus und sendet über Satellit an die Rettungsleitstelle (406 MHz und 121,5 MHz).',
        'SART: Radartransponder für die Suche nach Schiffbrüchigen. Auf dem Radar erscheint eine Kette aus 12 Punkten. Wer das sieht, muss Notverkehr einleiten.',
        'NAVTEX: Warnungen und Wetter als Text, auf 518 kHz in Englisch und 490 kHz in Landessprache.'
      ]]
    ],
    tipp: 'Prüf bei der Übernahme, ob das Funkgerät ein GPS-Signal hat. Ohne GPS sendet der Notalarm keine Position.',
    quiz: [
      ['Auf welchem Kanal arbeitet DSC?', ['Kanal 16', 'Kanal 70', 'Kanal 06'], 1],
      ['Wie viele Stellen hat eine MMSI?', ['Sechs', 'Neun', 'Zwölf'], 1],
      ['Womit beginnt die MMSI einer Küstenfunkstelle?', ['Mit 00', 'Mit 203', 'Mit 9'], 0]
    ]
  },
  {
    id: 'mayday', titel: 'Notverkehr: MAYDAY', kurz: 'Wenn Leben in Gefahr ist', min: 6,
    abschnitte: [
      ['Wann MAYDAY?', [
        'Wenn Schiff oder Menschen in unmittelbarer Gefahr sind und sofort Hilfe brauchen. Dazu zählen auch Mann über Bord, Piratenüberfall und lebensgefährliche Verletzungen.',
        'Nur der Schiffsführer ordnet eine Notmeldung an.',
        'Bei MAYDAY musst du nicht prüfen, ob Kanal 16 frei ist. Bei allen anderen Meldungen schon.',
        'Gesprochen wird es französisch: „mädeh“, von „m’aidez“, helft mir.'
      ]],
      ['So läuft es ab', [
        'Distress-Taste drücken: Der DSC-Notalarm geht raus.',
        'Auf Kanal 16 die Notmeldung sprechen.',
        'Auf Antwort warten. Bleibt sie aus, darfst du jederzeit wiederholen und auch jeden anderen Kanal nutzen.'
      ]]
    ],
    sprueche: [
      { titel: 'Notmeldung', dsc: 'Distress-Taste (Kanal 70)', kanal: '16', zeilen: [
        'MAYDAY MAYDAY MAYDAY', 'THIS IS', '[Schiffsname] [Schiffsname] [Schiffsname]', '[Callsign] [MMSI]',
        'MAYDAY', '[Schiffsname] [Callsign] [MMSI]', 'POSITION [Breite und Länge]', '[Art des Notfalls]', '[Art der erbetenen Hilfe]', '[weitere Angaben, z. B. Personen an Bord]', 'OVER'
      ] },
      { titel: 'Empfang bestätigen (andere Schiffe)', dsc: 'Kein DSC. Warten, bis die Küstenfunkstelle bestätigt hat.', kanal: '16', zeilen: [
        'MAYDAY', '[Name, Callsign oder MMSI des Havaristen]', 'THIS IS', '[eigener Schiffsname] [Callsign]', 'RECEIVED MAYDAY', 'OVER'
      ] }
    ],
    tabellen2: [{ titel: 'Notrufnummern im Mittelmeer', kopf: ['Land', 'Telefon', 'MRCC (MMSI)'], zeilen: [
      ['Kroatien', '195', 'Rijeka 00 238 7010 / 00 238 7020'],
      ['Italien', '1530', 'Rom 00 247 0013'],
      ['Slowenien', '080 18 00', ''],
      ['Griechenland', '+30 210 600 1799', 'Olympia 00 237 1000'],
      ['Türkei', '+90 312 158 00 00', 'Istanbul 00 271 1000']
    ] }],
    tipp: 'Schreib Schiffsname, Callsign und MMSI auf einen Zettel neben das Funkgerät, die Position trägst du bei Bedarf dazu. Im Notfall liest du nur noch ab.',
    quiz: [
      ['Wer ordnet eine Notmeldung an?', ['Jedes Crewmitglied', 'Der Schiffsführer', 'Die Küstenfunkstelle'], 1],
      ['Musst du vor MAYDAY prüfen, ob Kanal 16 frei ist?', ['Ja, immer', 'Nein', 'Nur nachts'], 1],
      ['Wie bestätigt ein anderes Schiff deinen Notruf?', ['Per DSC', 'Im Sprechfunk auf Kanal 16', 'Gar nicht'], 1]
    ]
  },
  {
    id: 'relay', titel: 'MAYDAY RELAY und Funkstille', kurz: 'Notrufe weitergeben', min: 5,
    abschnitte: [
      ['Wann weitergeben?', [
        'Du hast einen Notruf gehört, kannst selbst nicht helfen und niemand hat bestätigt.',
        'Der Funkkontakt zum Havaristen ist abgerissen.',
        'Du beobachtest einen Notfall, zum Beispiel rote Raketen. Dann musst du annehmen, dass das Schiff selbst nicht funken kann.',
        'Ein Notruf, den schon andere bestätigt haben, wird nicht weitergegeben.'
      ]],
      ['Während des Notverkehrs', [
        'Kanal 16 ist für alle anderen gesperrt, laufender Verkehr wird sofort beendet.',
        'SILENCE MAYDAY („ßilaanß mädeh“): Funkstille, ausgesprochen von der Leitstelle.',
        'SILENCE DETRESSE („ßilaanß dehtreß“): Funkstille, ausgesprochen von einer anderen Funkstelle.',
        'PRUDENCE („prüdaanß“): Eingeschränkter Funkbetrieb ist wieder erlaubt.',
        'SILENCE FINI („ßilaanß finih“): Der Notverkehr ist beendet.',
        'Für diese Meldungen gibt es keinen DSC-Anruf vorher.'
      ]]
    ],
    sprueche: [
      { titel: 'Notruf gehört und weitergeben', dsc: 'All Ships Call oder Individual Call an Küstenfunkstelle, Kategorie Distress', kanal: '16', zeilen: [
        'MAYDAY RELAY MAYDAY RELAY MAYDAY RELAY', 'ALL STATIONS ALL STATIONS ALL STATIONS', 'THIS IS', '[eigener Schiffsname] ×3 [Callsign] [MMSI]',
        'AT [Uhrzeit] UTC ON CHANNEL [Kanal] FOLLOWING RECEIVED:', 'MAYDAY', '[Name, Callsign, MMSI des Havaristen]', 'POSITION [Position]', '[Art des Notfalls]', '[Art der erbetenen Hilfe]', 'OVER'
      ] },
      { titel: 'Notfall beobachtet', dsc: 'All Ships Call oder Individual Call an Küstenfunkstelle, Kategorie Distress', kanal: '16', zeilen: [
        'MAYDAY RELAY MAYDAY RELAY MAYDAY RELAY', 'ALL STATIONS ALL STATIONS ALL STATIONS', 'THIS IS', '[eigener Schiffsname] ×3 [Callsign] [MMSI]',
        'AT [Uhrzeit] UTC FOLLOWING OBSERVED:', '[Beschreibung, z. B. rote Raketen]', 'MAYDAY', '[Beschreibung des Schiffs: Form, Farbe]', 'POSITION [Position oder Peilung und Abstand]', 'OVER'
      ] }
    ],
    tipp: 'Notier sofort die Uhrzeit und den Wortlaut, wenn du einen Notruf hörst. Beim Weitergeben brauchst du beides.',
    quiz: [
      ['Du siehst rote Raketen, aber niemand funkt. Was tust du?', ['Nichts, das regelt die Küstenwache', 'MAYDAY RELAY senden', 'PAN PAN senden'], 1],
      ['Was bedeutet SILENCE FINI?', ['Funkstille', 'Der Notverkehr ist beendet', 'Eingeschränkter Betrieb erlaubt'], 1],
      ['Darfst du einen bereits bestätigten Notruf weitergeben?', ['Ja', 'Nein', 'Nur auf Kanal 70'], 1]
    ]
  },
  {
    id: 'fehlalarm', titel: 'Fehlalarm widerrufen', kurz: 'Aus Versehen gedrückt?', min: 2,
    abschnitte: [
      ['Sofort widerrufen', [
        'Rund 90 Prozent aller DSC-Notalarme sind Fehlalarme. Trotzdem läuft jedes Mal eine Rettungsaktion an.',
        'Erst am Gerät abbrechen (CLR-Taste), dann auf Kanal 16 im Sprechfunk widerrufen.',
        'Ohne das Wort MAYDAY, es ist ja kein Notfall.',
        'Die Kosten einer schon gestarteten Rettungsaktion trägt Eigner oder Schiffsführer. Über die MMSI bist du schnell gefunden.'
      ]]
    ],
    sprueche: [
      { titel: 'Widerruf', dsc: 'Am Gerät mit CLR abbrechen', kanal: '16', zeilen: [
        'ALL STATIONS ALL STATIONS ALL STATIONS', 'THIS IS', '[Schiffsname] ×3 [Callsign] [MMSI]', 'POSITION [Position]',
        'CANCEL MY DISTRESS ALERT OF TODAY [Uhrzeit] UTC', '[Datum und Uhrzeit, Name des Skippers]', 'OVER'
      ] }
    ],
    tipp: 'Die Distress-Taste hat meist eine Klappe. Bring Kindern und Gästen an Bord bei, dass sie da nicht drangehen.',
    quiz: [
      ['Sagst du beim Widerruf MAYDAY?', ['Ja, dreimal', 'Nein', 'Nur einmal'], 1],
      ['Welche Taste bricht den Alarm am Gerät ab?', ['CLR', 'DUAL', 'SCAN'], 0],
      ['Wer zahlt eine Rettungsaktion nach einem Fehlalarm?', ['Die Küstenwache', 'Eigner oder Schiffsführer', 'Der Vercharterer'], 1]
    ]
  },
  {
    id: 'panpan', titel: 'Dringlichkeit: PAN PAN', kurz: 'Ernst, aber noch kein Notfall', min: 4,
    abschnitte: [
      ['Wann PAN PAN?', [
        'Wenn die Sicherheit einer Person oder des Schiffs betroffen ist, aber noch keine unmittelbare Lebensgefahr besteht.',
        'Typisch: Motor ausgefallen und Schleppen nötig, Ruderbruch, medizinische Hilfe dringend nötig.',
        'Gesprochen „pann pann“, vom französischen „la panne“.'
      ]],
      ['So läuft es ab', [
        'DSC-Anruf mit Kategorie Urgency, an alle oder an eine Küstenfunkstelle.',
        'Auf Kanal 16 ankündigen. Kurze Meldungen bis eine Minute dürfen ganz auf 16 laufen.',
        'Lange Meldungen, funkärztliche Beratung und Wiederholungen gehören auf einen Arbeitskanal. In der Prüfung ist das Kanal 06.',
        'Wenn die Hilfe nicht mehr nötig ist, die Meldung aufheben.'
      ]]
    ],
    sprueche: [
      { titel: 'Dringlichkeitsmeldung', dsc: 'All Ships Call, Kategorie Urgency', kanal: '16, dann 06', zeilen: [
        'PAN PAN PAN PAN PAN PAN', 'ALL STATIONS ALL STATIONS ALL STATIONS', 'THIS IS', '[Schiffsname] ×3 [Callsign] [MMSI]',
        'POSITION [Position]', '[Was ist passiert?]', '[Welche Hilfe wird gebraucht?]', 'OVER'
      ] },
      { titel: 'Dringlichkeit aufheben', dsc: 'Kein DSC', kanal: 'Kanal der ersten Meldung', zeilen: [
        'PAN PAN PAN PAN PAN PAN', 'ALL STATIONS ALL STATIONS ALL STATIONS', 'THIS IS', '[Schiffsname] ×3 [Callsign] [MMSI]',
        'CANCEL MY URGENCY MESSAGE OF [Uhrzeit] UTC', 'OVER'
      ] }
    ],
    tipp: 'Lieber früh PAN PAN als spät MAYDAY. Wer bei Motorausfall vor einer Leeküste rechtzeitig funkt, bekommt Hilfe, bevor es eng wird.',
    quiz: [
      ['Motor ausgefallen, keine akute Gefahr, du brauchst einen Schlepper. Was funkst du?', ['MAYDAY', 'PAN PAN', 'SECURITE'], 1],
      ['Welcher Arbeitskanal gilt in der Prüfung bei PAN PAN?', ['Kanal 06', 'Kanal 13', 'Kanal 72'], 0],
      ['Welche DSC-Kategorie wählst du für PAN PAN?', ['Distress', 'Urgency', 'Safety'], 1]
    ]
  },
  {
    id: 'securite', titel: 'Sicherheit: SECURITE', kurz: 'Warnungen für alle', min: 3,
    abschnitte: [
      ['Wann SECURITE?', [
        'Für wichtige nautische Warnungen und Wetterwarnungen.',
        'Meist senden Küstenfunkstellen. Als Yacht zum Beispiel bei treibendem Container, Baumstamm oder einer Tonne, die nicht mehr an ihrem Platz ist.',
        'Gesprochen „ßehküriteh“.'
      ]],
      ['So läuft es ab', [
        'DSC-Anruf mit Kategorie Safety.',
        'Auf Kanal 16 ankündigen und dabei den Arbeitskanal nennen. Gesendet wird auf Kanal 13.',
        'Wer nur auf einem Schiff-Schiff-Kanal gewarnt hat, gibt die Meldung auch an die nächste Küstenfunkstelle weiter.'
      ]]
    ],
    sprueche: [
      { titel: 'Ankündigung', dsc: 'All Ships Call, Kategorie Safety', kanal: '16', zeilen: [
        'SECURITE SECURITE SECURITE', 'ALL STATIONS ALL STATIONS ALL STATIONS', 'THIS IS', '[Schiffsname] ×3 [Callsign] [MMSI]', 'TO SEND, I CHANGE TO CHANNEL 13', 'OVER'
      ] },
      { titel: 'Meldung', dsc: 'Kein weiterer DSC-Anruf', kanal: '13', zeilen: [
        'SECURITE SECURITE SECURITE', 'ALL STATIONS ALL STATIONS ALL STATIONS', 'THIS IS', '[Schiffsname] ×3 [Callsign] [MMSI]', '[Text der Warnung mit Position]', 'OVER'
      ] }
    ],
    tipp: 'Läuft auf Kanal 16 gerade Notverkehr, darfst du in einer Pause nur kurz ankündigen: „SECURITE, THIS IS [Name], I CHANGE TO CHANNEL 13.“',
    quiz: [
      ['Du siehst einen treibenden Container. Was funkst du?', ['MAYDAY', 'PAN PAN', 'SECURITE'], 2],
      ['Auf welchem Kanal sendest du die eigentliche Sicherheitsmeldung?', ['Kanal 13', 'Kanal 70', 'Kanal 69'], 0],
      ['Welche DSC-Kategorie gehört zu SECURITE?', ['Safety', 'Routine', 'Urgency'], 0]
    ]
  },
  {
    id: 'routine', titel: 'Anrufen und Routineverkehr', kurz: 'Hafen, Marina, andere Yacht', min: 4,
    abschnitte: [
      ['Aufbau eines Anrufs', [
        'Name der gerufenen Funkstelle (höchstens dreimal), bei Schiffen einmal das Callsign.',
        '„Hier ist“ oder „This is“.',
        'Eigener Name (höchstens dreimal) und einmal das Callsign.',
        'Bei einem Schiff: Grund und Arbeitskanal vorschlagen. Eine Küstenfunkstelle gibt den Kanal selbst vor.',
        'Bei guter Verbindung reicht der kurze Anruf: gerufene Station einmal, eigener Name zweimal.'
      ]],
      ['Küstenfunkstellen', [
        'Öffentliche Küstenfunkstellen ruft man mit „Ortsname Radio“, zum Beispiel „Split Radio“ oder „Rijeka Radio“.',
        'Den Anweisungen der Küstenfunkstelle wird gefolgt, zum Beispiel beim Kanalwechsel.',
        'Häfen, Lotsen oder Verkehrszentralen ruft man ohne „Radio“, zum Beispiel „... Port“, „... Traffic“ oder „... Pilot“.'
      ]]
    ],
    sprueche: [
      { titel: 'Andere Yacht anrufen', dsc: 'Optional: Individual Call, Kategorie Routine', kanal: '16, dann 72', zeilen: [
        'PINTA PINTA PINTA', 'THIS IS', 'TINA TINA TINA [Callsign]', 'BITTE KANAL 72', 'OVER',
        '— Antwort —', 'TINA TINA TINA', 'THIS IS', 'PINTA PINTA PINTA', 'KANAL 72', 'OVER'
      ] }
    ],
    tipp: 'Viele Marinas in Kroatien hören auf Kanal 17 oder einem eigenen Kanal. Schau vorher ins Hafenhandbuch, dann musst du Kanal 16 nicht belegen.',
    quiz: [
      ['Wie oft nennst du den Namen der gerufenen Station höchstens?', ['Einmal', 'Dreimal', 'Fünfmal'], 1],
      ['Wie rufst du eine öffentliche Küstenfunkstelle?', ['Mit „Ortsname Radio“', 'Mit „Ortsname Port“', 'Mit MAYDAY'], 0],
      ['Wer legt beim Anruf an eine Küstenfunkstelle den Arbeitskanal fest?', ['Du', 'Die Küstenfunkstelle', 'Das DSC-Gerät'], 1]
    ]
  },
  {
    id: 'buchstabieren', titel: 'Buchstabieren und Zahlen', kurz: 'Alfa, Bravo, Charlie …', min: 4,
    abschnitte: [
      ['Zahlen, Positionen, Zeit', [
        'Ziffern einzeln sprechen: 150 heißt „one-five-zero“, 2,5 heißt „two-point-five“.',
        'Lange Zahlen in Zweiergruppen, die MMSI aber in Dreiergruppen: „203 462 345“.',
        'Längengrade immer dreistellig: 007° 20′ E heißt „zero zero seven degrees two zero minutes east“.',
        'Entfernungen immer mit Einheit: nautical miles oder cables. Geschwindigkeit in knots.',
        'Uhrzeiten immer im 24-Stunden-Format und in UTC. Kroatien ist im Sommer UTC +2, im Winter UTC +1.'
      ]]
    ],
    alphabet: true,
    tipp: 'Übe das Alphabet mit dem Namen deiner Yacht und deinem Callsign, bis es flüssig klappt. Genau das brauchst du in jedem Funkspruch.',
    quiz: [
      ['Wie sprichst du die Zahl 150?', ['Hundertfünfzig', 'One-five-zero', 'Fifteen-zero'], 1],
      ['In welcher Zeit gibst du Uhrzeiten im Funk an?', ['Ortszeit', 'UTC', 'MEZ'], 1],
      ['Welches Wort steht für den Buchstaben Q?', ['Quebec', 'Queen', 'Quatro'], 0]
    ]
  },
  {
    id: 'englisch', titel: 'Englisch im Funk', kurz: 'Standardsätze nach SMCP', min: 3,
    abschnitte: [
      ['Einfach und eindeutig', [
        'Die IMO hat einfache Standardsätze festgelegt, die Standard Marine Communication Phrases. Sie verzichten bewusst auf schwammige Wörter wie may, might oder could.',
        'Ein vorangestelltes Signalwort sagt, was folgt: INSTRUCTION, ADVICE, WARNING, INFORMATION, QUESTION, ANSWER, REQUEST oder INTENTION.'
      ]]
    ],
    tabellen: [{ titel: 'Die wichtigsten Wendungen', kopf: ['Englisch', 'Deutsch'], zeilen: [
      ['ALL STATIONS', 'An alle Funkstellen'], ['THIS IS', 'Hier ist'], ['OVER', 'Bitte kommen'], ['STANDBY', 'Warten'],
      ['SAY AGAIN', 'Wiederholen Sie'], ['I REQUIRE', 'Ich benötige'], ['CHANGE TO CHANNEL …', 'Wechseln Sie auf Kanal …'],
      ['I AM STANDBY ON CHANNEL …', 'Bin hörbereit auf Kanal …'], ['RECEIVED MAYDAY', 'Notruf erhalten'],
      ['FOLLOWING RECEIVED', 'Habe Folgendes empfangen'], ['FOLLOWING OBSERVED', 'Habe Folgendes beobachtet'],
      ['CANCEL MY DISTRESS ALERT OF …', 'Widerrufe meinen Notalarm von …'], ['URGENCY TRAFFIC ENDED', 'Dringlichkeitsverkehr beendet']
    ] }],
    tipp: 'Mit diesen zehn Sätzen kommst du in fast jeder Lage durch. Lies sie vor dem Törn einmal laut.',
    quiz: [
      ['Was bedeutet SAY AGAIN?', ['Wiederholen Sie', 'Warten Sie', 'Ende'], 0],
      ['Was sagst du, wenn du einen Notruf bestätigst?', ['RECEIVED MAYDAY', 'STANDBY', 'I REQUIRE'], 0],
      ['Wofür steht SMCP?', ['Standard Marine Communication Phrases', 'Safety Maritime Call Procedure', 'Short Message Control Panel'], 0]
    ]
  },
  {
    id: 'abkuerzungen', titel: 'Abkürzungen', kurz: 'Von DSC bis UTC', min: 2,
    abschnitte: [],
    tabellen: [{ titel: 'Die wichtigsten Abkürzungen', kopf: ['Kürzel', 'Bedeutung'], zeilen: [
      ['AIS', 'Automatisches Identifikationssystem'], ['DSC', 'Digital Selective Calling, digitaler Selektivruf'],
      ['EPIRB', 'Seenotfunkbake'], ['ETA / ETD', 'Voraussichtliche Ankunft / Abfahrt'],
      ['GMDSS', 'Weltweites Seenot- und Sicherheitsfunksystem'], ['IMO', 'Internationale Seeschifffahrts-Organisation'],
      ['KüFSt', 'Küstenfunkstelle'], ['SeeFSt', 'Seefunkstelle (Schiff)'], ['MID', 'Landeskennung in der MMSI'],
      ['MMSI', 'Neunstellige Rufnummer der Funkstelle'], ['MRCC', 'Seenotleitstelle'], ['MSI', 'Sicherheitsinformationen für die Schifffahrt'],
      ['NAVTEX', 'Warnungen und Wetter per Funkfernschreiben'], ['SAR', 'Suche und Rettung'], ['SART', 'Radartransponder für Schiffbrüchige'],
      ['SOLAS', 'Übereinkommen zum Schutz des Lebens auf See'], ['UTC', 'Weltzeit'], ['VHF', 'UKW'], ['WX', 'Wetterbericht']
    ] }],
    tipp: 'In der Prüfung kommen DSC, MMSI, MRCC, EPIRB und SART fast immer vor.',
    quiz: [
      ['Was ist ein MRCC?', ['Eine Seenotleitstelle', 'Ein Funkgerät', 'Ein Kanal'], 0],
      ['Was ist eine EPIRB?', ['Eine Seenotfunkbake', 'Eine Wetterkarte', 'Ein Radar'], 0],
      ['Wofür steht SAR?', ['Search and Rescue', 'Safety and Radio', 'Sea Alarm Relay'], 0]
    ]
  }
];

/* Prüfungsübungen aus dem Skript. Die Lösungen sind ein Vorschlag nach den Regeln oben. */
export const UEBUNGEN = [
  ['DREAMCRUISER/DAGH · 0733 UTC · 53-17.3N 007-24.6E', 'Kollision mit unbekanntem Fahrzeug, sofortige Hilfe nötig', 'MAYDAY', 'Distress-Taste, Notmeldung auf Kanal 16'],
  ['BLUE STEAM/DA3456 · 1435 UTC · 51-25.8N 002-40.5W', 'Gelber Container treibt, Gefahr für die Schifffahrt', 'SECURITE', 'All Ships Call Safety, auf 16 ankündigen, auf 13 senden'],
  ['STELLA/DSRT · 1240 UTC · 54-23.9N 002-45.1E', 'Mann über Bord, Schiffe in der Nähe sollen Ausschau halten', 'MAYDAY', 'Distress-Taste (Man overboard), Kanal 16'],
  ['DESTINY/DSWZ · 1330 UTC · nahe Feuerschiff Elbe', 'Ruder gebrochen, manövrierunfähig, Strandungsgefahr, Schlepper nötig', 'PAN PAN', 'All Ships Call Urgency, auf 16 ankündigen, Arbeitskanal 06'],
  ['BOCHUM/BLCH · 2236 UTC · 54-30.5N 007-23.7E', 'Um 2330 UTC rote Raketen beobachtet, Peilung 030°, etwa 3 sm', 'MAYDAY RELAY', 'Distress Relay an alle, Kanal 16, FOLLOWING OBSERVED'],
  ['PALAGRUZA/PHZA · 0005 UTC', 'Ruft Oostende Radio, medizinische Hilfe für verletztes Crewmitglied', 'PAN PAN', 'Individual Call Urgency an die Küstenfunkstelle, Kanal gibt sie vor'],
  ['AMORE/DB8643 · 1236 MEZ · 43-23.5N 009-23.9E', 'Wassereinbruch, starke Schlagseite, Kentergefahr, sofortige Hilfe', 'MAYDAY', 'Distress-Taste (Flooding), Kanal 16, Zeit in UTC umrechnen: 1136 UTC'],
  ['WALKÜRE/DL2346 · 1430 UTC · Straße von Dover', 'Leuchttonne GARDEN CITY nicht auf Position', 'SECURITE', 'All Ships Call Safety, auf 16 ankündigen, auf 13 senden'],
  ['THE BEAST/GFAC · 2210 UTC · nahe Leuchttonne ELBE', 'Maschinenausfall, Schlepper nötig', 'PAN PAN', 'All Ships Call Urgency, 16 ankündigen, Arbeitskanal 06'],
  ['SEADANCER/D86316 · 1940 UTC · östlich Feuerschiff Texel', 'Medizinische Hilfe a) von einem Schiff in der Nähe, b) von einem Arzt an Land über Borkum Radio', 'PAN PAN', 'a) All Ships Call Urgency, Kanal 06; b) Individual Call Urgency an Borkum Radio'],
  ['IRONROCK/DFZU · 2145 UTC · 50-12.3N 002-34.9W', 'Schiff wird nach Kollision verlassen, 6 Personen in der Rettungsinsel', 'MAYDAY', 'Distress-Taste (Abandoning ship), Kanal 16'],
  ['BLUE RIVER/DA5432 · 2312 UTC · Tonne 23 Harlingen', 'Maschinenausfall, Gefahr für die Schifffahrt, Schlepper nötig', 'PAN PAN', 'All Ships Call Urgency, 16 ankündigen, Arbeitskanal 06'],
  ['ADAGIO/DFXC · 1450 UTC', 'Tonne 69 Elbe nicht auf Position, vorsichtig navigieren', 'SECURITE', 'All Ships Call Safety, auf 16 ankündigen, auf 13 senden'],
  ['ARIES/DA2345 · 2055 UTC', 'Möchte über Oostende Radio ein Telefonat nach Köln', 'Routine', 'Individual Call Routine an die Küstenfunkstelle'],
  ['RELAX/DANM · 1210 UTC', 'Travel Report an Borkum Radio: ab Wangerooge 1430 UTC, Ziel Ramsgate, ETA morgen Nachmittag', 'Routine', 'Individual Call Routine an die Küstenfunkstelle'],
  ['CHIARA/DA2878 · 2038 UTC · Position unsicher, westlich Mittelgrund', 'Maschinenausfall, Schlepper sofort nötig', 'PAN PAN', 'All Ships Call Urgency, 16 ankündigen, Arbeitskanal 06'],
  ['GRAZIA/PALX · 1430 MESZ · 34-23.5N 012-53.9E', 'Feuer an Bord, Schiff wird verlassen, sofortige Hilfe', 'MAYDAY', 'Distress-Taste (Fire), Kanal 16, Zeit in UTC: 1230 UTC'],
  ['PERSEUS 1/DR321B', 'Notruf der RHEINTOCHTER um 1220 UTC auf Kanal 16 gehört, niemand hat geantwortet', 'MAYDAY RELAY', 'Distress Relay, Kanal 16, FOLLOWING RECEIVED'],
  ['CARPE DIEM/DA2378 · 0420 UTC · 51-14.6S 023-43.6W', 'Großer treibender Baumstamm, Schiffe sollen Ausschau halten', 'SECURITE', 'All Ships Call Safety, auf 16 ankündigen, auf 13 senden'],
  ['HIT/PHSR · 0912 UTC · 34-43.5S 123-53.4W', 'Ruder gebrochen, manövrierunfähig, Schlepper nötig', 'PAN PAN', 'All Ships Call Urgency, 16 ankündigen, Arbeitskanal 06'],
  ['NEW STYLE/PHSR · 0230 MEZ', 'Schlepper ist da, keine weitere Hilfe nötig', 'PAN PAN aufheben', 'Kein DSC, CANCEL MY URGENCY MESSAGE auf dem Kanal der ersten Meldung'],
  ['HOLIDAY/GBLA · 0140 UTC · 41-14.6S 023-03.6W', 'Sinkt nach Kollision mit unbekanntem Objekt', 'MAYDAY', 'Distress-Taste (Sinking), Kanal 16'],
  ['ROYAL/PATN · 2035 UTC · 23-45.1N 007-23.1W', 'Wassereinbruch, sofortige Hilfe', 'MAYDAY', 'Distress-Taste (Flooding), Kanal 16'],
  ['CRYSTAL/DAFT · 1638 UTC · nahe Feuerschiff Elbe', 'Maschinenausfall, Schlepper nötig. Achtung: Auf Kanal 16 läuft Notverkehr!', 'PAN PAN (Kurzanruf)', 'Kein DSC. In einer Pause kurz auf 16: PAN PAN, THIS IS …, I CHANGE TO CHANNEL 06'],
  ['COOL/DA1987 · 1730 UTC · 61-54.6N 004-54.6W', 'Mann über Bord, Schiffe in der Nähe sollen Ausschau halten', 'MAYDAY', 'Distress-Taste (Man overboard), Kanal 16'],
  ['VICTORIA/GBLF · 0015 UTC · 41-46N 050-14W', 'Sinkt nach Kollision mit Eisberg', 'MAYDAY', 'Distress-Taste (Sinking), Kanal 16'],
  ['ANNA-SOPHIE/GBLF · 0015 MESZ · 41-46N 015-14W', 'Notalarm von heute 0015 widerrufen, Smith, Master', 'Fehlalarm widerrufen', 'CLR am Gerät, dann Kanal 16 ohne MAYDAY: CANCEL MY DISTRESS ALERT']
];

export const ALPHABET = [
  ['A', 'Alfa'], ['B', 'Bravo'], ['C', 'Charlie'], ['D', 'Delta'], ['E', 'Echo'], ['F', 'Foxtrot'], ['G', 'Golf'],
  ['H', 'Hotel'], ['I', 'India'], ['J', 'Juliett'], ['K', 'Kilo'], ['L', 'Lima'], ['M', 'Mike'], ['N', 'November'],
  ['O', 'Oscar'], ['P', 'Papa'], ['Q', 'Quebec'], ['R', 'Romeo'], ['S', 'Sierra'], ['T', 'Tango'], ['U', 'Uniform'],
  ['V', 'Victor'], ['W', 'Whiskey'], ['X', 'X-Ray'], ['Y', 'Yankee'], ['Z', 'Zulu']
];
