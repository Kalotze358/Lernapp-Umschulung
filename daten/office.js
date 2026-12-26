// Unterrichtspakete M2351 und M2335 · Aufgaben und Lösungen vom 01.10.2026
const officeModule = [
    {
        id:"OFF_01", version:"v01", position:51, kapitel:9, titel:"Excel-Grundlagen",
        niveau:"Einstieg", minuten:30, vorwissen:[], bezug:["Office · Kalkulation"],
        ziel:"Sage voraus, welche Zellbezüge sich beim Kopieren ändern. Berechne drei Gerätepreise mit einem gemeinsamen Rabatt.",
        quelle:{paket:"M2351",aufgabe:"A5",seite:2},
        themen:[["lf02","wirtschaftlichkeit"]], fragen:["OFF_01-Q1","OFF_01-Q2","OFF_01-Q3"],
        lektion:[
            "In B2 steht der Preis eines Notebooks. B bezeichnet die Spalte und 2 die Zeile. Der Bereich B2:B4 umfasst drei Zellen. Beginnt die Eingabe mit einem Gleichheitszeichen, kann Excel eine Formel berechnen.",
            "Wenn du die Formel =B2*2 von C2 nach C3 kopierst, wird daraus =B3*2. Ein relativer Bezug behält den Abstand zur Formelzelle. Beim Kopieren nach rechts ändert sich entsprechend die Spalte.",
            "Ein Dollarzeichen fixiert genau den Teil, vor dem es steht. In $F1 bleibt die Spalte F fest, in F$1 die Zeile 1. Der absolute Bezug $F$1 führt beim Kopieren in jede Richtung zur selben Zelle.",
            "Trage in F1 den Rabatt als Prozentwert ein. Bei 10 % zahlst du 90 % des Listenpreises. =B2*(1-$F$1) berechnet den Endpreis. Die Klammer sorgt dafür, dass zuerst der verbleibende Anteil bestimmt wird.",
            "Runde für diese Kalkulation jeden Endpreis mit RUNDEN auf zwei Nachkommastellen und addiere dann die Positionen. Eine Anzeige mit zwei Nachkommastellen allein ändert den zugrunde liegenden Wert nicht."
        ],
        karte:{frage:"Was fixiert das Dollarzeichen in B$2?",antwort:"Die Zeile 2 bleibt fest. Beim Kopieren nach rechts kann sich die Spalte B ändern."},
        offen:{
            frage:"Die Formel =B2*(1-10%) liefert zunächst den richtigen Preis. Warum würdest du den Rabatt in einer eigenen Zelle pflegen?",
            antwort:"Bei einer Preisänderung genügt eine Eingabe in F1. Alle Formeln mit dem Bezug $F$1 übernehmen den neuen Rabatt. Mit einem zweiten Satz prüfe ich, ob wirklich alle Zeilen reagieren."
        },
        praxis:{
            titel:"Drei Geräte, ein Rabatt", uebung:"rabatt",
            frage:"Kopiere den Bezug aus C2 gedanklich nach unten. Wähle einen Bezug, mit dem alle drei Geräte auf F1 zugreifen. Ändere 10 % auf 15 % und prüfe die Summe. Löse danach die Kopieraufgabe aus A5.",
            antwort:"Mit $F$1 bleibt der Rabatt in jeder Richtung fest. Bei einer Kopie nach unten genügt auch F$1. Mit den Startpreisen 800 €, 200 € und 100 € ergeben sich bei 10 % insgesamt 990 €. Bei 15 % zahlst du 680 €, 170 € und 85 €, zusammen 935 €.\n\nBei A5 wird aus =$A2*B$1 in C2 die Formel =$A2*C$1, in B3 die Formel =$A3*B$1 und in C3 die Formel =$A3*C$1.",
            kriterium:"Alle drei Endpreise ändern sich mit dem Rabatt. Du kannst erklären, warum $A2 die Spalte und B$1 die Zeile festhält."
        }
    },
    {
        id:"OFF_02", version:"v01", position:52, kapitel:9, titel:"Excel und WENN",
        niveau:"Anwendung", minuten:45, vorwissen:["OFF_01"], bezug:["Office · Bedingungen"],
        ziel:"Baue eine Freigaberegel und teste die Beträge direkt unter, auf und über der Grenze. Unterscheide eine leere Zelle von null Euro.",
        quelle:{paket:"M2335",aufgabe:"A1",seite:1},
        themen:[["lf05","bedingungen"]], fragen:["OFF_02-Q1","OFF_02-Q2","OFF_02-Q3"],
        lektion:[
            'In der deutschen Schreibweise steht in =WENN(B2>=50;"ja";"nein") zuerst die Bedingung, dann das Ergebnis für wahr und zuletzt das Ergebnis für falsch. Bei 49 erscheint „nein“, bei 50 bereits „ja“.',
            "Für den Einkauf gilt ab 500 € eine Freigabepflicht. Entscheidend ist der Betrag genau an der Grenze. Probiere einen Cent darunter, genau 500 € und einen Cent darüber. Vergleiche bei jedem Test das erwartete mit dem tatsächlichen Ergebnis.",
            'Eine leere Zelle bedeutet hier, dass der Betrag noch fehlt. Prüfe deshalb zuerst B2="". Eine eingetragene 0 ist eine Zahl und soll die Preisprüfung durchlaufen.',
            "Beim Kopieren soll die Prüfung mit der jeweiligen Zeile mitwandern. Der Grenzwert in F1 bleibt für alle Zeilen gleich. Lege vor dem Test fest, welche Meldung im jeweiligen Zweig erscheinen soll."
        ],
        karte:{frage:"Welche drei Teile hat eine WENN-Funktion?",antwort:"Bedingung, Ergebnis bei wahr, Ergebnis bei falsch. Textwerte stehen in geraden doppelten Anführungszeichen."},
        offen:{
            frage:"Im Test liefern 499,99 € und 500,01 € jeweils das erwartete Ergebnis. Welcher Fehler könnte unentdeckt bleiben?",
            antwort:"Die Bedingung >500 statt >=500 liefert für beide Beträge dasselbe Ergebnis. Erst der Test mit genau 500 € deckt den Unterschied auf."
        },
        praxis:{
            titel:"Bestellungen ab 500 € freigeben", uebung:"wenn",
            frage:"Ab 500 € muss der Einkauf die Bestellung freigeben. Baue die Regel für Spalte C. Bei leerem Betrag soll „Eingabe fehlt“ erscheinen. Teste anschließend in B6 eine Null und lösche sie wieder.",
            antwort:'Eine passende Formel ist =WENN(B2="";"Eingabe fehlt";WENN(B2>=$F$1;"Freigabe";"Direkt")). F1 enthält 500. Unter der Grenze ist eine direkte Bestellung möglich. Genau 500 € und 500,01 € erfordern eine Freigabe. Bei 0 € erscheint „Direkt“, bei leerer Eingabe „Eingabe fehlt“.',
            kriterium:"Alle vier festen Tests bestehen. Du kannst zusätzlich den Unterschied zwischen einer leeren Zelle und dem Zahlenwert 0 zeigen."
        }
    },
    {
        id:"OFF_03", version:"v01", position:53, kapitel:9, titel:"Excel-Suchfunktionen",
        niveau:"Anwendung", minuten:45, vorwissen:["OFF_02"], bezug:["Office · Inventar"],
        ziel:"Prüfe, wie oft eine Inventar-ID vorkommt. Gib einen Standort nur bei genau einem passenden Datensatz aus.",
        quelle:{paket:"M2335",aufgabe:"A8",seite:3},
        themen:[["lf05","primaerschluessel"]], fragen:["OFF_03-Q1","OFF_03-Q2","OFF_03-Q3"],
        lektion:[
            "Die Schule verwaltet Geräte mit Textkennungen. IT-0012 und IT-12 sind in diesem Bestand zwei unterschiedliche IDs. Halte beim Sortieren jede Gerätezeile zusammen, damit die Zuordnung zum Raum erhalten bleibt.",
            "In E2 steht der Suchwert. =ZÄHLENWENN($A$2:$A$5;E2) zählt die passenden IDs. Bei null Treffern fehlt ein Eintrag, bei einem Treffer ist die Zuordnung eindeutig. Ab zwei Treffern musst du die Daten klären.",
            'Mit =XVERWEIS(E2;$A$2:$A$5;$C$2:$C$5;"Nicht gefunden";0) suchst du exakt in Spalte A und liest den zugehörigen Standort aus Spalte C. Der erste Treffer kann ein Duplikat verdecken. Prüfe vorher die Anzahl.',
            "Wenn zwei Geräte dieselbe ID tragen, halte beide Zeilen fest. Vergleiche die Geräteaufkleber mit dem Inventar und kläre die gültige Kennung mit der zuständigen Stelle. Dokumentiere die Korrektur und teste die Suche erneut.",
            "Wächst die Liste, müssen Zählung, Suchbereich und Rückgabebereich dieselben Datenzeilen abdecken. Prüfe einen alten und einen neuen Eintrag sowie einen bekannten Nichttreffer."
        ],
        karte:{frage:"Warum reicht ein exakter Treffer für die Gerätezuordnung nicht aus?",antwort:"Eine zweite Zeile kann denselben Schlüssel tragen. Erst die Anzahl zeigt, ob die ID eindeutig ist."},
        offen:{
            frage:"Jemand will bei zwei verschiedenen Standorten für IT-17 einfach die zweite Zeile löschen. Wie gehst du vor?",
            antwort:"Ich sichere den Befund und prüfe beide Geräte anhand der Originaldaten. Nach Bestätigung durch die Inventarverwaltung korrigiere ich die betroffene Zuordnung nachvollziehbar und teste beide IDs erneut."
        },
        praxis:{
            titel:"Wo steht das Gerät?", uebung:"inventarsuche",
            frage:"Teste IT-99, IT-0012 und IT-17. Sage jeweils die Anzahl der Treffer voraus. Die Inventarverwaltung bestätigt danach für den Monitor in Zeile 5 die ID IT-18. Ändere A5 und teste IT-17 und IT-18 erneut.",
            antwort:"IT-99 fehlt. IT-0012 gehört zum Notebook in Raum 101. IT-17 kommt in den Zeilen 3 und 5 vor. Deshalb bleibt die Standortausgabe gesperrt. Nach der bestätigten Korrektur findet IT-17 den Switch im Serverraum und IT-18 den Monitor in Raum 103. IT-12 bleibt eine eigene Kennung.",
            kriterium:"Du erkennst fehlende, eindeutige und mehrfache IDs und kannst die Zuordnung nach einer begründeten Korrektur erneut prüfen."
        }
    }
];

const officeFragen = [
    {
        id: "OFF_01-Q1", modul: "OFF_01",
        codeAntworten: true,
        frage: "Welche Formel steht nach dem Kopieren in D5?",
        beispiel: {
            titel: "Preismatrix · Mengen und Stückpreise",
            felder: [
                ["Aufbau", "Spalte A enthält die Mengen. In Zeile 1 stehen die Preise der verschiedenen Anbieter."],
                ["B2", "=$A2*B$1"],
                ["Aktion", "Kopiere B2 zwei Spalten nach rechts und drei Zeilen nach unten."]
            ]
        },
        richtig: "=$A5*D$1",
        falsch: [
            "=$A2*D$1",
            "=$C5*D$1",
            "=$A5*B$1"
        ],
        hinweis: "Das Dollarzeichen vor A hält die Mengenspalte fest. Die Zeile wandert von 2 auf 5. Beim Preis bleibt Zeile 1 fest und die Spalte wandert von B nach D. Du rechnest also mit der Menge aus A5 und dem Preis aus D1."
    },
    {
        id: "OFF_01-Q2", modul: "OFF_01",
        codeAntworten: true,
        frage: "Welche Ausgangsformel hält den Rabatt bei beiden Kopiertests fest?",
        beispiel: {
            titel: "Angebotsvergleich · Ein gemeinsamer Rabatt",
            felder: [
                ["Daten", "In F1 steht der Rabatt für alle Geräte und alle Anbieter."],
                ["Probe 1", "Beim Kopieren von C2 nach C3 soll der Bezug auf F1 erhalten bleiben."],
                ["Probe 2", "Auch beim Kopieren von C2 nach D2 muss die Formel den Rabatt aus F1 nutzen."]
            ]
        },
        richtig: "=B2*(1-$F$1)",
        falsch: [
            "=B2*(1-F$1)",
            "=B2*(1-$F1)",
            "=B2*(1-F1)"
        ],
        hinweis: "Beim Kopieren nach unten schützt $1 die Zeile. Nach rechts schützt $F die Spalte. F$1 reicht nur für die erste Probe und $F1 nur für die zweite. Mit $F$1 bleibt beides fest."
    },
    {
        id: "OFF_01-Q3", modul: "OFF_01",
        frage: "Welchen Gesamtbetrag übernimmst du in die Bestellung?",
        beispiel: {
            titel: "Beschaffung · Zwei getrennte Positionen",
            felder: [
                ["Listenpreise", "B2 und B3 enthalten jeweils 19,95 €."],
                ["Rabatt", "F1 enthält 10 % für beide Positionen."],
                ["Vorgabe", "Runde jeden rabattierten Endpreis auf Cent und addiere erst danach."]
            ]
        },
        richtig: "35,92 €",
        falsch: [
            "35,91 €",
            "35,90 €",
            "39,90 €"
        ],
        hinweis: "Pro Position ergeben 19,95 € mal 0,90 zunächst 17,955 €. Mit =RUNDEN(B2*(1-$F$1);2) werden daraus 17,96 €. Zweimal 17,96 € sind 35,92 €. Wer erst die Gesamtsumme rundet, erhält 35,91 €."
    },
    {
        id: "OFF_02-Q1", modul: "OFF_02",
        frage: "Welches zusätzliche Testpaar deckt beide möglichen Fehler sicher auf?",
        beispiel: {
            titel: "Freigabe · Test der 500-Euro-Grenze",
            felder: [
                ["Soll", "Ab 500,00 € einschließlich ist eine Freigabe nötig. Darunter darf direkt bestellt werden."],
                ["Schon getestet", "499,99 € ergibt „Direkt“."],
                ["Fehlerverdacht", "Die Bedingung könnte B2>500 oder B2=500 lauten. Die Ausgabetexte sind richtig zugeordnet."]
            ]
        },
        richtig: "500,00 € und 500,01 €",
        falsch: [
            "499,98 € und 500,00 €",
            "499,99 € und 500,01 €",
            "500,01 € und 500,02 €"
        ],
        hinweis: "Bei genau 500,00 € übersieht > die Freigabe. Bei 500,01 € versagt die Prüfung auf Gleichheit. Erst die Kombination aus Grenze und höherem Betrag trennt beide Fehler von der richtigen Bedingung B2>=500."
    },
    {
        id: "OFF_02-Q2", modul: "OFF_02",
        frage: "Welche Ausgaben erscheinen in der Reihenfolge B2, B3, B4?",
        beispiel: {
            titel: "Einkauf · Kostenlose Ersatzlieferung",
            felder: [
                ["Beträge", "B2 ist leer, B3 enthält die Zahl 0 und B4 den Betrag 500,00 €."],
                ["Formel in C2", "=WENN(B2=\"\";\"fehlt\";WENN(B2>=500;\"prüfen\";\"direkt\"))"],
                ["Kopie", "Die Formel wird bis C4 nach unten kopiert."]
            ]
        },
        richtig: "fehlt · direkt · prüfen",
        falsch: [
            "fehlt · fehlt · prüfen",
            "direkt · direkt · prüfen",
            "fehlt · direkt · direkt"
        ],
        hinweis: "Nur B2 ist leer. Die eingetragene Null ist ein gültiger Betrag unter 500 € und führt zu „direkt“. Bei genau 500 € greift bereits der Zweig „prüfen“. Beim Kopieren wandert der Bezug auf die jeweilige Zeile mit."
    },
    {
        id: "OFF_02-Q3", modul: "OFF_02",
        codeAntworten: true,
        frage: "Welche Formel erfüllt für jeden eingetragenen Betrag die Vorgabe?",
        beispiel: {
            titel: "Einkauf · Verwechselte Ausgaben",
            felder: [
                ["Regel", "Unter dem Grenzwert in F1 direkt bestellen, ab dem Grenzwert eine Freigabe einholen. F1 bleibt beim Kopieren fest."],
                ["Befund", "Bei 700 € und einer Grenze von 500 € liefert =WENN(B2<$F$1;\"Freigabe\";\"Direkt\") das Ergebnis „Direkt“."],
                ["Auftrag", "B2 enthält den Betrag der aktuellen Zeile. Die Formel in C2 soll nach unten kopierbar sein."]
            ]
        },
        richtig: "=WENN(B2<$F$1;\"Direkt\";\"Freigabe\")",
        falsch: [
            "=WENN(B2<=$F$1;\"Direkt\";\"Freigabe\")",
            "=WENN(B2<$F$1;\"Freigabe\";\"Direkt\")",
            "=WENN(B$2<$F$1;\"Direkt\";\"Freigabe\")"
        ],
        hinweis: "Unterhalb der Grenze muss der erste Zweig „Direkt“ liefern. Bei Gleichheit gilt bereits „Freigabe“. B$2 könnte den Test in Zeile 2 bestehen, würde beim Kopieren aber in jeder Zeile denselben Betrag prüfen."
    },
    {
        id: "OFF_03-Q1", modul: "OFF_03",
        frage: "Was liefert die Suche und was darfst du in die Übergabe übernehmen?",
        beispiel: {
            titel: "Inventar · Doppelte Gerätekennung",
            felder: [
                ["Spalten", "A für Geräte-ID und C für Standort"],
                ["Zeile 2", "IT-0012 · Raum 101"],
                ["Zeile 3", "IT-17 · Serverraum"],
                ["Zeile 4", "IT-12 · Raum 102"],
                ["Zeile 5", "IT-17 · Raum 103"],
                ["Suchwert", "In E2 steht IT-17."],
                ["Formel", "=XVERWEIS(E2;A2:A5;C2:C5;\"fehlt\";0)"],
                ["Freigabe", "Eine Raumangabe darf nur bei genau einem passenden Datensatz übernommen werden."]
            ]
        },
        richtig: "Serverraum gefunden, Zuordnung offenlassen.",
        falsch: [
            "Raum 103 gefunden, Zuordnung offenlassen.",
            "Serverraum gefunden, Standort direkt übernehmen.",
            "Raum 103 gefunden, Standort direkt übernehmen."
        ],
        hinweis: "XVERWEIS findet bei der normalen Suchrichtung zuerst Zeile 3 und liefert den Serverraum. =ZÄHLENWENN(A2:A5;E2) ergibt aber 2. Auch Zeile 5 trägt IT-17. Kläre zuerst, welche Kennung berichtigt werden muss."
    },
    {
        id: "OFF_03-Q2", modul: "OFF_03",
        frage: "Wie oft findet die Prüfung IT-12 vor und nach dem fehlerhaften Import?",
        beispiel: {
            titel: "Inventar · Führende Nullen",
            felder: [
                ["Original", "A2 bis A4 enthalten die Textkennungen IT-0012, IT-12 und IT-120."],
                ["Import", "Der Import wandelt den Teil hinter IT- in eine ganze Zahl um und stellt IT- wieder voran."],
                ["Prüfung", "=ZÄHLENWENN(A2:A4;\"IT-12\")"]
            ]
        },
        richtig: "Vorher einmal, danach zweimal.",
        falsch: [
            "Vorher zweimal, danach zweimal.",
            "Vorher einmal, danach einmal.",
            "Vorher einmal, danach dreimal."
        ],
        hinweis: "Als vollständige Textkennungen sind IT-0012 und IT-12 verschieden. Nach der Umwandlung wird aus beiden IT-12. IT-120 bleibt verschieden. Lies die Kennung von Anfang an als Text ein, damit die beiden Geräte unterscheidbar bleiben."
    },
    {
        id: "OFF_03-Q3", modul: "OFF_03",
        codeAntworten: true,
        frage: "Welche drei Bereiche passen nach dem Ergänzen der Liste zusammen?",
        beispiel: {
            titel: "Inventar · Neues Gerät in Zeile 6",
            felder: [
                ["Spalten", "A enthält die ID, B den Gerätetyp und C den Standort. Zeile 1 enthält die Überschriften."],
                ["Daten", "Bisherige Geräte in Zeile 2 bis 5, neues Gerät in Zeile 6. Alle fünf Geräte sollen geprüft werden."],
                ["Reihenfolge", "Zählbereich für ZÄHLENWENN, Suchbereich für XVERWEIS, Rückgabebereich für den Standort."]
            ]
        },
        richtig: "A2:A6 · A2:A6 · C2:C6",
        falsch: [
            "A2:A5 · A2:A6 · C2:C6",
            "A2:A6 · A2:A5 · C2:C5",
            "A2:A6 · A2:A6 · C3:C7"
        ],
        hinweis: "Zählen und Suchen müssen dieselben fünf IDs erfassen. Der Rückgabebereich muss dieselben Zeilen in Spalte C verwenden. C3:C7 hat zwar die richtige Länge, verschiebt aber alle Zuordnungen um eine Zeile."
    }
];
