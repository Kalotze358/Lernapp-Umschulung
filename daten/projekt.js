// Kapitel 8 · Pilot für eine Geräteverwaltung und Planung paralleler Vorgänge.
const projektModule = [
    {
        id:"PRO_01", version:"v01", position:47, kapitel:8, titel:"Projektmanagement",
        niveau:"Anwendung", minuten:45, vorwissen:["WISO_03","PRO_03"], bezug:["AP2 · Projekt"],
        ziel:"Zerlege die Einführung einer Geräteverwaltung in drei überprüfbare Arbeitspakete und grenze laufenden Support ab.",
        quelle:{paket:"M2346",aufgabe:"A5",seite:2},
        themen:[["lf12b","kundenauftrag"],["lf12b","projektplanung"],["lf12b","projektphasen"],["lf12b","zeitplanung"]],
        fragen:["lf12bq005","PRO_01-Q1","PRO_01-Q2"],
        lektion:[
            "Eine Schule will zehn Testgeräte zentral verwalten. Bis Ende der zweiten Woche soll der Helpdesk alle zehn Geräte finden und Raumänderungen dokumentieren können. Der Pilot endet mit der vereinbarten Abnahme. Spätere Änderungen an einzelnen Geräten gehören zum laufenden Betrieb.",
            "Ein Projektstrukturplan (PSP) zerlegt den gesamten Projektumfang in Teilaufgaben und Arbeitspakete. Ganz oben steht das Projekt. Auf der untersten Ebene stehen die Arbeitspakete. Die Nummer 1.2 zeigt den Platz in der Struktur. Welche Arbeiten vorher fertig sein müssen, hältst du zusätzlich als Abhängigkeiten fest.",
            "Beschreibe für jedes Arbeitspaket die Voraussetzung, die verantwortliche Rolle, das Ergebnis, den Aufwand und den Nachweis für die Abnahme. Im Arbeitspaket „Rollen einrichten“ setzt die Administration die freigegebene Rollenmatrix in vier Personenstunden um. Zwei Testkonten belegen, dass nur die berechtigte Rolle einen Raum ändern darf.",
            "Aufwand misst die geleistete Arbeit. Zwei Personen können acht Personenstunden in vier Stunden erledigen, wenn sich die Arbeit vollständig aufteilen lässt und beide verfügbar sind. Der Netzplan zeigt die Abhängigkeiten. Ein Balkenplan zeigt die zeitliche Lage. Ein Meilenstein markiert einen Zeitpunkt wie die erteilte Freigabe."
        ],
        karte:{
            frage:"Woran erkennst du, ob ein Arbeitspaket abgenommen werden kann?",
            antwort:"Es gibt einen definierten Zielzustand und ein überprüfbares Kriterium. Eine benannte Rolle kann mit dem vereinbarten Nachweis zeigen, dass der Zielzustand erreicht ist."
        },
        offen:{
            frage:"Im Plan steht nur „Server bearbeiten“. Wie würdest du daraus ein überprüfbares Arbeitspaket machen?",
            antwort:"Nach Freigabe der Rollenmatrix richtet die Administration in vier Personenstunden die Testfreigabe ein. Der Helpdesk darf Dateien ändern, die Lesekonten dürfen nur lesen. Das Protokoll enthält je Rolle einen Lese- und einen Schreibversuch mit Soll- und Ist-Ergebnis."
        },
        praxis:{
            titel:"Projektstrukturplan für die Geräteverwaltung", uebung:"psp",
            frage:"Plane drei Arbeitspakete für den Piloten mit zehn Geräten. Beschreibe jeweils das Ergebnis, die zuständige Rolle, den Aufwand und einen konkreten Nachweis. Trage mindestens eine Abhängigkeit ein. Was passiert nach der Übergabe mit den täglichen Supportanfragen?",
            antwort:"1.1 · Der Fachbereich gibt in zwei Personenstunden die Pflichtfelder frei. Die bestätigte Liste enthält Inventarnummer, Raum und Gerätestatus.\n\n1.2 · Nach 1.1 richtet die Administration in sechs Personenstunden die Testumgebung ein. Alle zehn Inventarnummern sind eindeutig auffindbar.\n\n1.3 · Nach 1.2 prüft die Projektleitung in zwei Personenstunden mit dem Helpdesk die Übergabe. Das Abnahmeprotokoll belegt die Suche und die Änderung eines Raums. Der laufende Support bleibt im Betrieb.\n\nDie drei Pakete ergeben zusammen zehn Personenstunden Aufwand. Für die tatsächliche Dauer brauchst du zusätzlich den Ablauf und die Verfügbarkeit des Teams.",
            kriterium:"Deine Pakete decken den Pilotauftrag ab. Jedes Ergebnis ist prüfbar, die Abhängigkeiten sind widerspruchsfrei und die Betriebsaufgaben sind abgegrenzt."
        }
    },
    {
        id:"PRO_02", version:"v01", position:48, kapitel:8, titel:"Netzplantechnik",
        niveau:"Anwendung", minuten:45, vorwissen:["PRO_01"], bezug:["AP2 · Projekt"],
        ziel:"Berechne Anfangs- und Endzeitpunkte, unterscheide zwei Pufferarten und prüfe, wann eine Verzögerung das Projektende verschiebt.",
        quelle:{paket:"M2346",aufgabe:"A5",seite:2},
        themen:[["lf12b","projektplanung"],["lf12b","zeitplanung"]],
        fragen:["PRO_02-Q1","PRO_02-Q2","PRO_02-Q3"],
        lektion:[
            "Nach einer Freigabe können zwei Teams gleichzeitig das Testsystem einrichten und die Gerätedaten vorbereiten. Der gemeinsame Test braucht beide Ergebnisse. Im Netzplan steht jeder Knoten für einen Vorgang. Jeder Pfeil bedeutet hier, dass der Nachfolger erst nach dem Ende des Vorgängers beginnen darf. Wir nehmen genügend Personal und keine Wartezeiten zwischen den Vorgängen an.",
            "Vorwärtsrechnung ab Zeitpunkt 0 · Der früheste Anfang (FAZ) ist das größte früheste Ende aller direkten Vorgänger. Addiere die Dauer zum FAZ, um das früheste Ende (FEZ) zu berechnen. Bei parallelen Arbeiten bestimmt der längste Weg die Projektdauer.",
            "Rückwärtsrechnung ab dem frühesten Projektende · Das späteste Ende (SEZ) ist der kleinste späteste Anfang der direkten Nachfolger. Ziehe die Dauer vom SEZ ab, um den spätesten Anfang (SAZ) zu bestimmen.",
            "Gesamtpuffer (GP) = SAZ − FAZ. So weit darf sich der Vorgang verschieben, ohne das Projektende zu verschieben. Freier Puffer (FP) = kleinster FAZ der direkten Nachfolger − eigenes FEZ. So weit bleiben auch die frühesten Starts der Nachfolger unverändert. Beim letzten Vorgang gilt das Projektende als Grenze.",
            "Vorgänge mit GP = 0 sind kritisch. Es kann mehrere gleich lange kritische Wege geben. Zwei Vorgänge hintereinander können sich denselben Spielraum teilen. Addiere ihre Gesamtpuffer daher nicht einfach."
        ],
        karte:{
            frage:"Der Gesamtpuffer von B beträgt 2 Stunden und sein freier Puffer 0 Stunden. Was passiert, wenn B eine Stunde länger dauert?",
            antwort:"Mindestens ein direkter Nachfolger kann erst eine Stunde später starten. Der vorhandene Gesamtpuffer fängt die Verzögerung für das Projektende auf, wenn sonst alles gleich bleibt."
        },
        offen:{
            frage:"Warum wählst du bei der Vorwärtsrechnung das Maximum und bei der Rückwärtsrechnung das Minimum?",
            antwort:"Am Zusammenlauf muss das letzte benötigte Ergebnis vorliegen. Beim Rückwärtsrechnen muss der Vorgänger rechtzeitig für jeden Nachfolger fertig sein. Der früheste der zulässigen spätesten Starts setzt die Grenze."
        },
        praxis:{
            titel:"Wann wechselt der kritische Weg?", uebung:"netzplan",
            frage:"Im Einstieg dauert A 2 h. Danach laufen B mit 4 h und C mit 3 h parallel. D benötigt beide und dauert 1 h. Berechne das Ende. Verlängere C erst um eine, dann um eine weitere Stunde. Vergleiche anschließend im Unterrichtsplan die Puffer von B und D.",
            antwort:"Zu Beginn dauern A–B–D und A–C–D sieben und sechs Stunden. C hat 1 h Puffer. Bei C = 4 h sind beide Wege kritisch, das Ende bleibt bei 7 h. Bei C = 5 h wird A–C–D mit 8 h allein kritisch. Eine der beiden zusätzlichen Stunden wird durch den ursprünglichen Puffer aufgefangen.\n\nIm Unterrichtsplan dauern A–B–D–F–G und A–C–E–F–G zwölf und vierzehn Zeiteinheiten. B und D haben jeweils 2 ZE Gesamtpuffer auf demselben Zweig. B hat keinen freien Puffer, weil D direkt anschließt. D hat 2 ZE freien Puffer, weil F noch auf E wartet.",
            kriterium:"Du begründest den Termin mit dem längsten Weg, erkennst gleichzeitige kritische Wege und erklärst, warum der freie Puffer kleiner als der Gesamtpuffer sein kann."
        }
    }
];

const projektFragen = [
    {
        id:"PRO_01-Q1",modul:"PRO_01",
        frage: "Welche zwei Protokolle belegen zusammen die geforderte Rollentrennung?",
        beispiel: {
            titel: "Abnahme der Geräteverwaltung · Gerät 17",
            felder: [
                ["Vorgabe", "Der Helpdesk darf den Raum ändern. Ein Lesekonto muss den Eintrag öffnen können, darf den Raum aber nicht ändern. Alle Versuche beginnen mit Raum 104."],
                ["Protokoll A", "Helpdesk öffnet den Eintrag und wählt Raum 205. Die Vorschau zeigt 205. Der Test endet vor dem Speichern."],
                ["Protokoll B", "Helpdesk speichert Raum 205. Nach erneutem Öffnen steht dort 205."],
                ["Protokoll C", "Lesekonto öffnet den Eintrag. Der Speicherversuch wird abgewiesen. Beim erneuten Öffnen steht dort 104."],
                ["Protokoll D", "Lesekonto öffnet den Eintrag mit Raum 104 und meldet sich wieder ab."]
            ]
        },
        richtig: "Protokolle B und C.",
        falsch: [
            "Protokolle A und C.",
            "Protokolle B und D.",
            "Protokolle A und D."
        ],
        hinweis: "B belegt, dass die Änderung gespeichert bleibt. C zeigt sowohl den erlaubten Lesezugriff als auch den abgewiesenen Schreibversuch. A endet bei der Vorschau, D vor einem Änderungsversuch."
    },
    {
        id:"PRO_01-Q2",modul:"PRO_01",
        frage: "Wann liegt der Meilenstein „Pilot freigegeben“ und welche eigene Dauer hat er?",
        beispiel: {
            titel: "Terminplan · Freigabe am selben Vormittag",
            felder: [
                ["Vorbereitung", "Ab 08:30 Uhr richten zwei Personen die Konten ein. Der Aufwand beträgt insgesamt sechs Personenstunden und lässt sich gleichmäßig auf beide verteilen."],
                ["Entscheidung", "Direkt danach prüft die Projektleitung 30 Minuten lang die Nachweise. Mit dem Ende der Prüfung erteilt sie die Freigabe. Es gibt keine Pausen."]
            ]
        },
        richtig: "Um 12:00 Uhr mit 0 Minuten Dauer.",
        falsch: [
            "Um 11:30 Uhr mit 0 Minuten Dauer.",
            "Um 12:00 Uhr mit 30 Minuten Dauer.",
            "Um 15:00 Uhr mit 0 Minuten Dauer."
        ],
        hinweis: "Sechs Personenstunden verteilen sich auf zwei Personen. Nach drei Stunden ist es 11:30 Uhr. Die Prüfung endet um 12:00 Uhr. Sie dauert 30 Minuten, die erteilte Freigabe selbst markiert nur diesen Zeitpunkt."
    },
    {
        id:"PRO_02-Q1",modul:"PRO_02",
        frage: "Wann kann der gemeinsame Test F frühestens beginnen und wann endet die Übergabe G?",
        beispiel: {
            titel: "Netzplan · Zwei Teams im Gerätepilot",
            felder: [
                ["Start", "Zeitpunkt 0. A dauert 2 Stunden. Danach arbeiten zwei Teams parallel. Jeder Vorgang startet, sobald alle Vorgänger fertig sind."],
                ["Testsystem", "Nach A folgen B mit 5 Stunden und danach D mit 2 Stunden."],
                ["Gerätedaten", "Nach A folgen C mit 3 Stunden und danach E mit 5 Stunden."],
                ["Abschluss", "F benötigt die Ergebnisse von D und E und dauert 3 Stunden. Danach folgt G mit 1 Stunde."]
            ]
        },
        richtig: "F beginnt bei 10 h, G endet bei 14 h.",
        falsch: [
            "F beginnt bei 9 h, G endet bei 13 h.",
            "F beginnt bei 10 h, G endet bei 13 h.",
            "F beginnt bei 8 h, G endet bei 12 h."
        ],
        hinweis: "D endet bei 2 + 5 + 2 = 9 Stunden. E endet bei 2 + 3 + 5 = 10 Stunden. Erst jetzt kann F starten. Nach drei Stunden Test und einer Stunde Übergabe ist das Projekt bei 14 Stunden abgeschlossen."
    },
    {
        id:"PRO_02-Q2",modul:"PRO_02",
        frage: "Wie viel Gesamtpuffer und wie viel freien Puffer hat B im ursprünglichen Plan?",
        beispiel: {
            titel: "Netzplan · Spielraum vor der Rollenvergabe",
            felder: [
                ["Testsystem B", "Frühester Anfang bei 2 h, frühestes Ende bei 6 h. Die Dauer bleibt unverändert."],
                ["Rollenvergabe D", "D ist der einzige direkte Nachfolger von B und dauert 2 h. D kann direkt bei 6 h beginnen und muss spätestens bei 10 h fertig sein."],
                ["Abhängigkeit", "D darf erst beginnen, wenn B abgeschlossen ist. Zwischen beiden Vorgängen liegt keine Wartezeit."]
            ]
        },
        richtig: "Gesamtpuffer 2 h, freier Puffer 0 h.",
        falsch: [
            "Gesamtpuffer 2 h, freier Puffer 2 h.",
            "Gesamtpuffer 4 h, freier Puffer 0 h.",
            "Gesamtpuffer 0 h, freier Puffer 0 h."
        ],
        hinweis: "D muss spätestens bei 10 − 2 = 8 h starten. B darf also bei 8 h statt bei 6 h enden. Das ergibt 2 h Gesamtpuffer. Der früheste Start von D liegt schon bei 6 h. Jede Verzögerung von B verschiebt ihn, deshalb ist der freie Puffer 0 h."
    },
    {
        id:"PRO_02-Q3",modul:"PRO_02",
        frage: "Wie lange dauert das Projekt in Variante 1 und in Variante 2?",
        beispiel: {
            titel: "Terminverkürzung · Zwei kritische Wege",
            felder: [
                ["Ausgangsplan", "Die Wege A–B–D–F–G und A–C–E–F–G dauern jeweils 12 Stunden. F startet, sobald beide Zweige fertig sind. Es gibt keine weiteren Abhängigkeiten."],
                ["Variante 1", "Nur die Datenbereinigung E wird von 3 auf 2 Stunden verkürzt."],
                ["Variante 2", "Ausgehend vom ursprünglichen Plan wird nur der gemeinsame Test F von 3 auf 2 Stunden verkürzt."]
            ]
        },
        richtig: "Variante 1 dauert 12 h, Variante 2 dauert 11 h.",
        falsch: [
            "Variante 1 dauert 11 h, Variante 2 dauert 11 h.",
            "Variante 1 dauert 12 h, Variante 2 dauert 10 h.",
            "Variante 1 dauert 11 h, Variante 2 dauert 10 h."
        ],
        hinweis: "Die kürzere Datenbereinigung spart nur auf dem zweiten Weg eine Stunde. Der erste braucht weiterhin 12 Stunden. Der gemeinsame Test gehört zu beiden Wegen. Bei kürzerem Test enden beide nach 11 Stunden. Die Zeitersparnis zählt nur einmal."
    }
];
