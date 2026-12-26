const lf12bFragen = [
    {
        id: "lf12bq001",
        frage: "Welche Rückfrage klärt zuerst das Ziel des Auftrags?",
        beispiel: {
            titel: "Anfrage der Schule",
            felder: [
                ["Wunsch", "„Wir brauchen eine zentrale Geräteverwaltung.“"],
                ["Umfang", "Zehn Testgeräte in zwei Wochen"]
            ]
        },
        antworten: [
            {
                text: "Welche Datenbank betreibt die Schule bereits?",
                richtig: false
            },
            {
                text: "Wie viele Stunden kann der Helpdesk einplanen?",
                richtig: false
            },
            {
                text: "Welche Aufgabe soll dem Helpdesk leichter fallen?",
                richtig: true
            },
            {
                text: "Welche Abteilung übernimmt später die Wartung?",
                richtig: false
            }
        ],
        hinweis: "Die Bestandsverwaltung ist ein Mittel zum Zweck. Erst mit der konkreten Aufgabe, etwa beim Anruf den aktuellen Raum zu finden, lässt sich der Erfolg prüfen. Technik, Zeit und Betrieb begrenzen die Auswahl.",
        lernfelder: ["lf12b"],
        themen: ["kundenauftrag", "anforderungsanalyse"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq002",
        frage: "Welche Fragen musst du noch klären, um einen eindeutigen Abnahmetest für die Suche zu schreiben?",
        beispiel: {
            titel: "Gesprächsnotiz · Gerätesuche",
            felder: [
                ["Vorgabe", "Der Helpdesk soll für jedes der zehn Testgeräte schnell den aktuellen Raum finden."]
            ]
        },
        antworten: [
            {
                text: "Nach welchem Merkmal sucht der Helpdesk ein Gerät?",
                richtig: true
            },
            {
                text: "Wie viele Geräte umfasst der vereinbarte Testbestand?",
                richtig: false
            },
            {
                text: "Wie lange darf es bis zur Anzeige des Raums dauern?",
                richtig: true
            },
            {
                text: "Welche Angabe soll als Suchergebnis erscheinen?",
                richtig: false
            }
        ],
        hinweis: "Umfang und Ergebnis stehen fest. Für einen wiederholbaren Test fehlen noch die Eingabe, etwa die Inventarnummer, und eine messbare Zeitgrenze für „schnell“.",
        lernfelder: ["lf12b"],
        themen: ["anforderungsanalyse"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq003",
        frage: "Welche Zeile gehört als belegter Befund in die Ist-Analyse?",
        beispiel: {
            titel: "Bestandsaufnahme · Gerät G07",
            felder: [
                ["Liste des Sekretariats", "Raum 12"],
                ["Liste des Helpdesks", "Raum 14"]
            ]
        },
        antworten: [
            {
                text: "Die Schule benötigt künftig eine gemeinsame Datenquelle.",
                richtig: false
            },
            {
                text: "Der Helpdesk soll den Gerätestandort direkt pflegen.",
                richtig: false
            },
            {
                text: "Die Listen werden beim nächsten Import abgeglichen.",
                richtig: false
            },
            {
                text: "Für G07 sind zwei verschiedene Räume eingetragen.",
                richtig: true
            }
        ],
        hinweis: "Die beiden Einträge lassen sich heute nachprüfen. Welcher Raum stimmt, ist noch offen. Das gemeinsame Verzeichnis ist bereits ein Lösungsvorschlag.",
        lernfelder: ["lf12b"],
        themen: ["ist-soll-analyse"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq004",
        frage: "Welches Soll-Kriterium bildet die Vorgabe der Schule vollständig ab?",
        beispiel: {
            titel: "Zielvereinbarung · Suche",
            felder: [
                ["Abnahme", "Je Testgerät eine Suche nach Inventarnummer. Jede muss den aktuellen Raum in höchstens 5 Sekunden liefern."],
                ["Umfang", "10 Testgeräte"]
            ]
        },
        antworten: [
            {
                text: "Alle zehn Suchläufe liefern im Mittel nach fünf Sekunden den richtigen Raum.",
                richtig: false
            },
            {
                text: "Alle zehn Suchläufe zeigen jeweils binnen fünf Sekunden den richtigen Raum.",
                richtig: true
            },
            {
                text: "Neun von zehn Suchen liefern binnen fünf Sekunden den richtigen Raum.",
                richtig: false
            },
            {
                text: "Alle zehn Suchläufe zeigen binnen fünf Sekunden eine gültige Inventarnummer.",
                richtig: false
            }
        ],
        hinweis: "Die Grenze gilt für jedes Gerät einzeln. Ein guter Durchschnitt kann einen langsamen Treffer verdecken. Auch ein schneller Treffer muss den richtigen Raum nennen.",
        lernfelder: ["lf12b"],
        themen: ["ist-soll-analyse"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq005",
        frage: "Welche Angaben fehlen noch, damit das Team dieses Arbeitspaket einplanen und das Ergebnis prüfen kann?",
        beispiel: {
            titel: "Projektplan · Zwei Wochen für zehn Testgeräte",
            felder: [
                ["Aufgabe", "Raumangaben für den Import abgleichen"],
                ["Quellen", "Gerätelisten von Sekretariat und Helpdesk"]
            ]
        },
        antworten: [
            {
                text: "Wer den Abgleich übernimmt und wann die Person Zeit hat",
                richtig: true
            },
            {
                text: "Welche beiden Listen als Grundlage für den Abgleich dienen",
                richtig: false
            },
            {
                text: "Wie viele Arbeitsstunden der Abgleich voraussichtlich bindet",
                richtig: true
            },
            {
                text: "Woran der Helpdesk einen vollständigen Abgleich erkennt",
                richtig: true
            }
        ],
        hinweis: "Die Datenquellen stehen bereits fest. Verantwortung und Verfügbarkeit, geschätzter Aufwand und ein prüfbares Ergebnis machen aus der Aufgabe ein planbares Arbeitspaket. Ein mögliches Ergebnis sind zehn eindeutig bestätigte Raumangaben.",
        lernfelder: ["lf12b"],
        themen: ["projektplanung", "zeitplanung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq006",
        frage: "In welcher Reihenfolge kann die Schule diese vier Schritte durchführen?",
        beispiel: {
            titel: "Ablauf im Schulprojekt",
            felder: [
                ["Daten", "Vor dem ersten Import gibt die Schule die Datenfelder frei."],
                ["Termine", "Die Abnahme erfordert einen Testimport. Die Einweisung folgt auf die Abnahme."]
            ]
        },
        antworten: [
            {
                text: "Testimport → Feldfreigabe → Abnahme → Einweisung",
                richtig: false
            },
            {
                text: "Feldfreigabe → Abnahme → Testimport → Einweisung",
                richtig: false
            },
            {
                text: "Feldfreigabe → Testimport → Abnahme → Einweisung",
                richtig: true
            },
            {
                text: "Feldfreigabe → Testimport → Einweisung → Abnahme",
                richtig: false
            }
        ],
        hinweis: "Die Freigabe legt fest, welche Daten eingelesen werden. Der Testimport liefert den Nachweis für die Abnahme. Für diesen Auftrag hat die Schule die Einweisung danach vereinbart.",
        lernfelder: ["lf12b"],
        themen: ["projektphasen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq007",
        frage: "Welche Zeitfenster kommen für den gemeinsamen Test infrage?",
        beispiel: {
            titel: "Terminplanung · 60 Minuten am Stück",
            felder: [
                ["Schul-IT", "09:00 bis 11:30 Uhr"],
                ["Helpdesk", "09:00 bis 11:00 Uhr"],
                ["Testraum", "09:30 bis 12:00 Uhr"]
            ]
        },
        antworten: [
            {
                text: "09:00 bis 10:00 Uhr",
                richtig: false
            },
            {
                text: "09:30 bis 10:30 Uhr",
                richtig: true
            },
            {
                text: "10:00 bis 11:00 Uhr",
                richtig: true
            },
            {
                text: "10:30 bis 11:30 Uhr",
                richtig: false
            }
        ],
        hinweis: "Die gemeinsame Zeit beginnt mit der Freigabe des Testraums um 09:30 Uhr und endet mit dem Dienst des Helpdesks um 11:00 Uhr. Beide ausgewählten Stunden liegen vollständig darin.",
        lernfelder: ["lf12b"],
        themen: ["zeitplanung", "projektplanung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq008",
        frage: "Was gehört als noch offenes Risiko in den Projektstatus?",
        beispiel: {
            titel: "Status der Geräteverwaltung",
            felder: [
                ["Daten", "Zwei Inventarnummern fehlen. Der erste Import brach deshalb ab."],
                ["Technik", "Der Switch ist zwei Tage überfällig. Ein Ersatz ist angefragt."]
            ]
        },
        antworten: [
            {
                text: "Bei zwei Geräten fehlt die Inventarnummer.",
                richtig: false
            },
            {
                text: "Der erste Import ist mit einem Fehler abgebrochen.",
                richtig: false
            },
            {
                text: "Die Lieferung des Switches ist zwei Tage in Verzug.",
                richtig: false
            },
            {
                text: "Der Ersatzswitch könnte zum Testtermin fehlen.",
                richtig: true
            }
        ],
        hinweis: "Der Ersatz ist angefragt, die rechtzeitige Lieferung bleibt unsicher. Fehlende Nummern, der Importfehler und der Lieferverzug sind bereits eingetretene Probleme.",
        lernfelder: ["lf12b"],
        themen: ["risikomanagement"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq009",
        frage: "Welche Aussagen folgen aus der vereinbarten Risikobewertung?",
        beispiel: {
            titel: "Planung · Ein möglicher Vorfall je Risiko",
            felder: [
                ["Lieferverzug", "20 % Wahrscheinlichkeit, 10 Stunden Zusatzarbeit"],
                ["Datenfehler", "50 % Wahrscheinlichkeit, 6 Stunden Zusatzarbeit"],
                ["Regel", "Je höher der erwartete Zusatzaufwand, desto früher die Vorsorge."]
            ]
        },
        antworten: [
            {
                text: "Der Lieferverzug bindet rechnerisch 2 Stunden je Projekt.",
                richtig: true
            },
            {
                text: "Der Datenfehler bindet rechnerisch 3 Stunden je Projekt.",
                richtig: true
            },
            {
                text: "Der Lieferverzug hat wegen der längeren Störung Vorrang.",
                richtig: false
            },
            {
                text: "Die erste Vorsorgemaßnahme gilt dem Datenfehler.",
                richtig: true
            }
        ],
        hinweis: "Multipliziere Eintrittswahrscheinlichkeit und Zusatzaufwand. Der Lieferverzug ergibt 0,20 × 10 = 2 Stunden, der Datenfehler 0,50 × 6 = 3 Stunden. Das Team priorisiert den höheren Erwartungswert.",
        lernfelder: ["lf12b"],
        themen: ["risikomanagement"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq010",
        frage: "Welche technische Festlegung setzt die Vorgabe auch bei einem Raumwechsel um?",
        beispiel: {
            titel: "Datenmodell · Schulgeräte",
            felder: [
                ["Vorgabe", "Jedes Gerät braucht einen eindeutigen, unveränderlichen Schlüssel."],
                ["Bestand", "Zehn baugleiche Geräte mit je eigener fester Inventarnummer können den Raum wechseln."]
            ]
        },
        antworten: [
            {
                text: "Die Raumnummer dient als Schlüssel, die Inventarnummer als Suchfeld.",
                richtig: false
            },
            {
                text: "Die Inventarnummer dient als Schlüssel, der Raum als änderbares Feld.",
                richtig: true
            },
            {
                text: "Raum und Inventarnummer bilden gemeinsam den Schlüssel des Datensatzes.",
                richtig: false
            },
            {
                text: "Die Modellbezeichnung dient als Schlüssel, der Raum als änderbares Feld.",
                richtig: false
            }
        ],
        hinweis: "Die Inventarnummer ist eindeutig und bleibt beim Umzug erhalten. Ein Schlüssel mit Raumanteil würde sich ändern. Die Modellbezeichnung kommt mehrfach vor.",
        lernfelder: ["lf12b"],
        themen: ["loesungskonzept"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq011",
        frage: "Welche Angebote kommen in die engere Wahl?",
        beispiel: {
            titel: "Vorauswahl · Geräteverwaltung",
            felder: [
                ["Pflichtfunktionen", "Suche, Raumwechsel und Export"],
                ["Kostenrahmen", "Höchstens 1.200 € im ersten Jahr, einschließlich Einrichtung"],
                ["Angebote", "Die Preise decken jeweils das erste Jahr ab."]
            ]
        },
        antworten: [
            {
                text: "A · Suche, Raumwechsel und Fotos für 950 €",
                richtig: false
            },
            {
                text: "B · Suche, Raumwechsel und Export für 1.200 €",
                richtig: true
            },
            {
                text: "C · Suche, Raumwechsel und Export für 1.220 €",
                richtig: false
            },
            {
                text: "D · Suche, Raumwechsel und Export für 1.150 €",
                richtig: true
            }
        ],
        hinweis: "Prüfe zuerst alle Muss-Kriterien und die Budgetgrenze. A fehlt der Export, C liegt 20 € über dem Limit. B schöpft das erlaubte Budget genau aus und D bleibt darunter.",
        lernfelder: ["lf12b"],
        themen: ["loesungskonzept", "wirtschaftlichkeit-projekt"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq012",
        frage: "Welche Gesamtkosten entstehen der Schule über die geplante Laufzeit?",
        beispiel: {
            titel: "Angebot · Betrieb für 36 Monate",
            felder: [
                ["Einrichtung", "360 € einmalig"],
                ["Betrieb", "40 € je Monat"],
                ["Wartung", "Im ersten Jahr enthalten, danach 180 € pro Jahr"]
            ]
        },
        antworten: [
            {
                text: "1.440 €",
                richtig: false
            },
            {
                text: "2.520 €",
                richtig: false
            },
            {
                text: "2.160 €",
                richtig: true
            },
            {
                text: "1.980 €",
                richtig: false
            }
        ],
        hinweis: "Die Einrichtung fällt einmal an. Hinzu kommen 36 × 40 € für den Betrieb und 2 × 180 € für die Wartung ab Jahr zwei. Zusammen sind das 360 € + 1.440 € + 360 € = 2.160 €.",
        lernfelder: ["lf12b"],
        themen: ["wirtschaftlichkeit-projekt"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf12bq013",
        frage: "Welche Einstellungen entsprechen dem freigegebenen Konzept?",
        beispiel: {
            titel: "Servereinrichtung · Gerätekatalog",
            felder: [
                ["Rollen", "Der Helpdesk pflegt Räume. Das Sekretariat darf die Daten nur einsehen."],
                ["Import", "Pro Inventarnummer bleibt genau ein Eintrag erhalten."]
            ]
        },
        antworten: [
            {
                text: "Die Helpdesk-Gruppe erhält das Recht, den Raum zu ändern.",
                richtig: true
            },
            {
                text: "Die Importregel gleicht Geräte über Raum und Modell ab.",
                richtig: false
            },
            {
                text: "Die Gruppe Sekretariat erhält Lesezugriff auf die Gerätedaten.",
                richtig: true
            },
            {
                text: "Die Importregel gleicht Geräte über die Inventarnummer ab.",
                richtig: true
            }
        ],
        hinweis: "Der Import muss dasselbe Gerät auch nach einem Umzug erkennen. Eine neue Raumangabe aktualisiert den vorhandenen Eintrag. Die beiden Gruppen brauchen dafür unterschiedliche Rechte.",
        lernfelder: ["lf12b"],
        themen: ["projektdurchfuehrung", "loesungskonzept"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq014",
        frage: "Welcher Test deckt einen möglichen Verlust der Änderung nach dem Abmelden auf?",
        beispiel: {
            titel: "Funktionstest · Raumwechsel",
            felder: [
                ["Schritt", "Der Helpdesk verschiebt G07 von Raum 12 nach Raum 14 und speichert."],
                ["Anforderung", "Der neue Raum ist auch nach erneuter Anmeldung sichtbar."]
            ]
        },
        antworten: [
            {
                text: "Den neuen Raum im noch geöffneten Eingabeformular ablesen.",
                richtig: false
            },
            {
                text: "Die Erfolgsmeldung direkt nach dem Speichern kontrollieren.",
                richtig: false
            },
            {
                text: "Nach erneuter Anmeldung den Raum für G07 neu abrufen.",
                richtig: true
            },
            {
                text: "Die Liste der verfügbaren Räume vor dem Speichern prüfen.",
                richtig: false
            }
        ],
        hinweis: "Eine Meldung oder das offene Formular kann den eingegebenen Wert zeigen, obwohl er später fehlt. Erst der erneute Abruf nach der Anmeldung prüft genau den geforderten Zustand.",
        lernfelder: ["lf12b"],
        themen: ["tests"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq015",
        frage: "Welche Einträge dokumentieren den Test so, dass die Schule die Abweichung nachvollziehen kann?",
        beispiel: {
            titel: "Abnahmetest · G07",
            felder: [
                ["Vorgabe", "Nach dem Wechsel von Raum 12 in Raum 14 muss Raum 14 nach erneuter Anmeldung erscheinen."],
                ["Probelauf", "Die Anwendung bestätigt das Speichern. Nach erneuter Anmeldung als Helpdesk erscheint Raum 12."]
            ]
        },
        antworten: [
            {
                text: "Vor dem Test Raum 14 als erwarteten Wert für G07 eintragen.",
                richtig: true
            },
            {
                text: "Den Test aufgrund der Bestätigung beim Speichern als bestanden werten.",
                richtig: false
            },
            {
                text: "Raum 12 als Ist-Wert nach der erneuten Anmeldung protokollieren.",
                richtig: true
            },
            {
                text: "Die Abweichung mit Testkonto und Schritten zur Wiederholung melden.",
                richtig: true
            }
        ],
        hinweis: "Entscheidend ist der gespeicherte Raum nach erneuter Anmeldung. Der Vergleich von Soll 14 mit Ist 12 zeigt den Fehler trotz Erfolgsmeldung. Konto und Ablauf ermöglichen einen gezielten Nachtest.",
        lernfelder: ["lf12b"],
        themen: ["tests"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq016",
        frage: "Welcher Eintrag hält die vereinbarte Abnahmeentscheidung fest?",
        beispiel: {
            titel: "Abnahmetermin · Geräteverwaltung",
            felder: [
                ["Zuständigkeit", "Das Projektteam prüft die Lösung. Die Schulleitung entscheidet über die Abnahme."],
                ["Befund", "Alle vereinbarten Kriterien sind erfüllt."]
            ]
        },
        antworten: [
            {
                text: "Die Schul-IT bestätigt den Erhalt der aktuellen Betriebsanleitung.",
                richtig: false
            },
            {
                text: "Der Helpdesk bestätigt den Abschluss der Einweisung.",
                richtig: false
            },
            {
                text: "Die Schulleitung bestätigt die Erfüllung der Prüfkriterien.",
                richtig: true
            },
            {
                text: "Das Projektteam bestätigt den Abschluss aller Testläufe.",
                richtig: false
            }
        ],
        hinweis: "Das Team liefert die Prüfergebnisse. Die beauftragte Schulleitung entscheidet anhand dieser Ergebnisse über die Abnahme. Empfang und Einweisung belegen andere Schritte der Übergabe.",
        lernfelder: ["lf12b"],
        themen: ["abnahme"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf12bq017",
        frage: "Welche Aussagen belegen deinen eigenen fachlichen Beitrag im Projektbericht?",
        beispiel: {
            titel: "Aufgabenteilung · Geräteverwaltung",
            felder: [
                ["Schule", "Pflichtfunktionen festlegen"],
                ["Schul-IT", "Server bereitstellen und einrichten"],
                ["Dein Anteil", "Angebote nach Preis und Funktionen bewerten, Raumwechsel testen und Befund protokollieren"]
            ]
        },
        antworten: [
            {
                text: "Ich begründete die Auswahl mit den Kosten und den Pflichtfunktionen.",
                richtig: true
            },
            {
                text: "Ich richtete den Server für die zentrale Geräteverwaltung ein.",
                richtig: false
            },
            {
                text: "Ich legte die verbindlichen Pflichtfunktionen für die Schule fest.",
                richtig: false
            },
            {
                text: "Ich prüfte den Raumwechsel und dokumentierte die Abweichung.",
                richtig: true
            }
        ],
        hinweis: "Die Schule gab die Anforderungen vor und die Schul-IT übernahm den Server. Dein Bericht sollte zeigen, wie du die Varianten bewertet und die Funktion anhand eines konkreten Tests geprüft hast.",
        lernfelder: ["lf12b"],
        themen: ["projektdokumentation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq018",
        frage: "Welche Unterlagen helfen der Schul-IT direkt bei ihren beiden Betriebsaufgaben?",
        beispiel: {
            titel: "Übergabe · Schul-IT",
            felder: [
                ["Aufgaben", "Nach der Übergabe führt die Schul-IT den monatlichen Import durch und stellt bei Bedarf den letzten gesicherten Stand wieder her."]
            ]
        },
        antworten: [
            {
                text: "Die Bewertungsmatrix der verglichenen Angebote",
                richtig: false
            },
            {
                text: "Eine Anleitung zum Wiederholen des Geräteimports",
                richtig: true
            },
            {
                text: "Ein Ablaufplan für die Rücksicherung mit Prüfschritten",
                richtig: true
            },
            {
                text: "Der Zeitplan für die Auswahl der Pilotgeräte",
                richtig: false
            }
        ],
        hinweis: "Die Schul-IT muss Import und Wiederherstellung selbst ausführen und das Ergebnis kontrollieren können. Preisvergleich und ursprüngliche Terminplanung erläutern die Projektentscheidung.",
        lernfelder: ["lf12b"],
        themen: ["kundenuebergabe"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq019",
        frage: "Welcher Eintrag beschreibt die Abweichung im Abschlussbericht zutreffend?",
        beispiel: {
            titel: "Projektabschluss · Schulauftrag",
            felder: [
                ["Plan", "Fertigstellung an Tag 10 mit 32 Personenstunden"],
                ["Ist", "Fertigstellung an Tag 12 mit 32 Personenstunden"],
                ["Ursache", "Zwei Tage Wartezeit auf die Freigabe"]
            ]
        },
        antworten: [
            {
                text: "Das Projekt blieb im Termin, der Aufwand stieg um zwei Personenstunden.",
                richtig: false
            },
            {
                text: "Der Aufwand stieg um zwei Personentage bei unverändertem Termin.",
                richtig: false
            },
            {
                text: "Das Projekt endete zwei Tage später und kostete 20 % mehr Arbeit.",
                richtig: false
            },
            {
                text: "Der Termin verschob sich um zwei Tage bei gleichem Arbeitsaufwand.",
                richtig: true
            }
        ],
        hinweis: "Kalendertage und geleistete Arbeit messen Verschiedenes. Die Wartezeit verschob den Abschluss von Tag 10 auf Tag 12. Die 32 Personenstunden blieben unverändert.",
        lernfelder: ["lf12b"],
        themen: ["projektabschluss"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf12bq020",
        frage: "Welche Zuordnungen passen zu den vereinbarten Meilensteinen?",
        beispiel: {
            titel: "Ablauf · Geräteimport",
            felder: [
                ["Vor der Planung", "Die Schule legt den Umfang der Daten fest."],
                ["Vor der Abnahme", "Das Team belegt, dass die Raumangaben stimmen."],
                ["Nach der Abnahme", "Das Betriebsteam lernt den Import im Rahmen der Übergabe."]
            ]
        },
        antworten: [
            {
                text: "Auftragsklärung · Die Schule legt die Pflichtfelder fest.",
                richtig: true
            },
            {
                text: "Test · Das Team vergleicht importierte und freigegebene Räume.",
                richtig: true
            },
            {
                text: "Test · Die Schul-IT übt den Import für den späteren Betrieb.",
                richtig: false
            },
            {
                text: "Übergabe · Die Schul-IT führt den Import unter Anleitung durch.",
                richtig: true
            }
        ],
        hinweis: "Die Pflichtfelder stehen vor dem ersten Import fest. Der Vergleich mit den freigegebenen Daten belegt die Funktion. Beim angeleiteten Import zeigt die Schul-IT, dass sie die Aufgabe übernehmen kann.",
        lernfelder: ["lf12b"],
        themen: ["anforderungsanalyse", "projektplanung", "tests", "kundenuebergabe"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq021",
        frage: "Welche Aufgabe gehört in den vereinbarten Projektumfang?",
        beispiel: {
            titel: "Projektgrenze · Schulpilot",
            felder: [
                ["Auftrag", "In zwei Wochen soll ein zentraler Katalog mit zehn Testgeräten einsatzbereit sein."],
                ["Nach der Übergabe", "Der Helpdesk pflegt den Bestand. Die Schule entscheidet später über die Ausweitung."]
            ]
        },
        antworten: [
            {
                text: "Die monatliche Prüfung der Raumlisten im laufenden Betrieb",
                richtig: false
            },
            {
                text: "Die Erfassung weiterer Klassensätze nach dem Pilotbetrieb",
                richtig: false
            },
            {
                text: "Die einmalige Übernahme der zehn Geräte in den Katalog",
                richtig: true
            },
            {
                text: "Die Bearbeitung späterer Standortmeldungen im Helpdesk",
                richtig: false
            }
        ],
        hinweis: "Der Erstimport ist für den vereinbarten Start erforderlich. Die laufende Pflege übernimmt danach der Helpdesk. Weitere Klassensätze brauchen einen Folgeauftrag.",
        lernfelder: ["lf12b"],
        themen: ["kundenauftrag", "projektphasen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf12bq022",
        frage: "Welche Schritte verlangt der freigegebene Umstellungsplan jetzt?",
        beispiel: {
            titel: "Umstellung · Geräteimport",
            felder: [
                ["Freigabe", "Fehlt um 15:40 Uhr ein Gerät, beginnt der Rückfall auf den letzten geprüften Stand. Die Schul-IT erhält eine Meldung."],
                ["Zeitfenster", "Bis 16:00 Uhr einschließlich 20 Minuten für Rücksicherung und Kontrolle"],
                ["Stand um 15:40 Uhr", "8 von 10 Geräten sind sichtbar."]
            ]
        },
        antworten: [
            {
                text: "Den Import bis zum Ende des Zeitfensters erneut versuchen.",
                richtig: false
            },
            {
                text: "Den letzten gesicherten Stand wieder einspielen und prüfen.",
                richtig: true
            },
            {
                text: "Die Schul-IT über den Abbruch und den Datenstand informieren.",
                richtig: true
            },
            {
                text: "Die beiden fehlenden Geräte bis 16:00 Uhr von Hand ergänzen.",
                richtig: false
            }
        ],
        hinweis: "Um 15:40 Uhr greift die Abbruchregel. Die restlichen 20 Minuten sind für Rücksicherung und Kontrolle reserviert. Ein weiterer Importversuch würde diese Reserve verbrauchen.",
        lernfelder: ["lf12b"],
        themen: ["projektphasen", "projektdurchfuehrung"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq023",
        frage: "Welcher Nachweis fehlt für die Abnahme des Imports?",
        beispiel: {
            titel: "Abnahmecheck · Import",
            felder: [
                ["Kriterium", "Ein erneuter Import derselben Liste darf weder Duplikate erzeugen noch Räume verändern."],
                ["Vorliegender Nachweis", "Nach dem ersten Lauf stimmen alle zehn Einträge mit der Quelldatei überein."]
            ]
        },
        antworten: [
            {
                text: "Der Helpdesk findet alle zehn Nummern nach dem Erstimport.",
                richtig: false
            },
            {
                text: "Die Schul-IT zählt alle gültigen Zeilen der Quelldatei.",
                richtig: false
            },
            {
                text: "Das Sekretariat vergleicht die Räume nach dem Erstimport.",
                richtig: false
            },
            {
                text: "Die Schul-IT prüft die Einträge nach erneutem Einlesen der Datei.",
                richtig: true
            }
        ],
        hinweis: "Ein vollständiger Erstimport sagt wenig über eine Wiederholung aus. Nach dem zweiten Lauf müssen weiterhin genau zehn Einträge mit denselben Inventarnummern und Räumen vorhanden sein.",
        lernfelder: ["lf12b"],
        themen: ["projektdurchfuehrung", "abnahme"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf12bq024",
        frage: "Welche Einträge gehören nach diesen Regeln ins Abnahmeprotokoll?",
        beispiel: {
            titel: "Abnahmetermin · Offener Punkt",
            felder: [
                ["Befund", "G07 ist vorhanden. Die Suche liefert Raum 12, vereinbart ist Raum 14."],
                ["Vereinbarung", "Der Fall bleibt bis zum Nachtest offen. Die Schul-IT behebt den Fehler. Der Helpdesk kontrolliert am Freitag."]
            ]
        },
        antworten: [
            {
                text: "G07 zeigt Raum 12 statt 14. Der Prüffall bleibt offen.",
                richtig: true
            },
            {
                text: "G07 ist erfasst. Der Prüffall für die Raumsuche ist bestanden.",
                richtig: false
            },
            {
                text: "Die Schul-IT korrigiert G07, der Helpdesk prüft am Freitag nach.",
                richtig: true
            },
            {
                text: "Der Helpdesk bestätigt den Abschluss nach der Korrektur am Donnerstag.",
                richtig: false
            }
        ],
        hinweis: "Der Datensatz existiert, sein Raum ist falsch. Das Protokoll trennt Befund, Zuständigkeit und Nachtest. Erst der erfolgreiche Nachtest schließt den Prüffall.",
        lernfelder: ["lf12b"],
        themen: ["abnahme", "projektdokumentation"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq025",
        frage: "Welche Ergänzungen schließen die beiden Lücken in der Dokumentation?",
        beispiel: {
            titel: "Dokumentenprüfung · Nachbesserung",
            felder: [
                ["Betrieb", "Der Import läuft mit Version 2. Die Anleitung beschreibt Version 1."],
                ["Nachweis", "Der fehlerhafte Test ist abgelegt. Der erfolgreiche Nachtest fehlt in der Projektakte."]
            ]
        },
        antworten: [
            {
                text: "Das ursprüngliche Angebot als Anleitung für den Import ablegen.",
                richtig: false
            },
            {
                text: "Den freigegebenen Importablauf auf Version 2 aktualisieren.",
                richtig: true
            },
            {
                text: "Den ersten Fehlerbericht als Beleg für die Korrektur ablegen.",
                richtig: false
            },
            {
                text: "Das Ergebnis des Nachtests mit der Korrektur verknüpfen.",
                richtig: true
            }
        ],
        hinweis: "Der Betrieb benötigt den tatsächlich eingesetzten Ablauf. Der ursprüngliche Fehlerbericht erklärt den Anlass der Änderung. Erst der Nachtest belegt ihre Wirkung.",
        lernfelder: ["lf12b"],
        themen: ["projektdokumentation", "projektabschluss"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq026",
        frage: "Welche Maßnahmen greifen die belegte Ursache der Verzögerung bei der nächsten Schule auf?",
        beispiel: {
            titel: "Rückblick · Zwei Tage Wartezeit",
            felder: [
                ["Befund", "Zwei Listen nannten verschiedene Räume. Zunächst war unklar, wer den richtigen Wert freigibt."],
                ["Weitere Schritte", "Technischer Import und Einweisung blieben im Zeitplan."]
            ]
        },
        antworten: [
            {
                text: "Vor dem Import widersprüchliche Raumangaben ermitteln.",
                richtig: true
            },
            {
                text: "Für das Einlesen jeder Geräteliste mehr Rechenzeit einplanen.",
                richtig: false
            },
            {
                text: "Die Einweisung des Helpdesks auf zwei Termine verteilen.",
                richtig: false
            },
            {
                text: "Vorab klären, wer verbindlich über den Raum entscheidet.",
                richtig: true
            }
        ],
        hinweis: "Der Engpass war die Entscheidung über widersprüchliche Daten. Ein früher Abgleich macht den Klärungsbedarf sichtbar. Eine zuständige Person kann die Werte rechtzeitig bestätigen.",
        lernfelder: ["lf12b"],
        themen: ["projektabschluss", "kundenauftrag"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq027",
        frage: "Nach wie vielen Arbeitsstunden kann der Abnahmetest frühestens beginnen, wenn beide Teams jetzt starten?",
        beispiel: {
            titel: "Vom Ist zum Soll · Zwei Listen, ein Katalog",
            felder: [
                ["Datenabgleich", "Team A benötigt 5 Stunden."],
                ["Servereinrichtung", "Team B benötigt parallel 3 Stunden."],
                ["Import", "Dauert 2 Stunden und beginnt, sobald beide Teams fertig sind. Danach ist der Abnahmetest möglich."]
            ]
        },
        antworten: [
            {
                text: "Nach 5 Stunden",
                richtig: false
            },
            {
                text: "Nach 7 Stunden",
                richtig: true
            },
            {
                text: "Nach 8 Stunden",
                richtig: false
            },
            {
                text: "Nach 10 Stunden",
                richtig: false
            }
        ],
        hinweis: "Die parallelen Arbeiten dauern zusammen 5 Stunden, weil der Import auf den längeren Zweig wartet. Danach folgen 2 Stunden für den Import. Die Summe von 10 Stunden ergäbe sich bei rein serieller Arbeit.",
        lernfelder: ["lf12b"],
        themen: ["ist-soll-analyse", "zeitplanung"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf12bq028",
        frage: "Welche Aussagen zu den erwarteten Jahreskosten treffen zu?",
        beispiel: {
            titel: "Varianten für den Schulbetrieb · Ein Jahr",
            felder: [
                ["Angebot A", "900 € Grundkosten, 20 % Ausfallwahrscheinlichkeit"],
                ["Angebot B", "1.100 € Grundkosten, 5 % Ausfallwahrscheinlichkeit"],
                ["Modell", "Höchstens ein Ausfall mit 2.000 € Folgekosten. Verglichen werden Grundkosten plus erwartete Ausfallkosten."]
            ]
        },
        antworten: [
            {
                text: "Für A ergeben sich erwartete Gesamtkosten von 1.300 €.",
                richtig: true
            },
            {
                text: "Für B liegen die erwarteten Ausfallkosten bei 55 €.",
                richtig: false
            },
            {
                text: "Schon bei 1.000 € Schaden wäre B im Erwartungswert günstiger.",
                richtig: false
            },
            {
                text: "B hat bei den erwarteten Gesamtkosten einen Vorteil von 100 €.",
                richtig: true
            }
        ],
        hinweis: "Bei A kommen 0,20 × 2.000 € = 400 € zu 900 € hinzu. Bei B sind es 0,05 × 2.000 € = 100 € zusätzlich zu 1.100 €. Bei 1.000 € Schaden würden 15 Prozentpunkte weniger Risiko nur 150 € sparen, bei 200 € Aufpreis.",
        lernfelder: ["lf12b"],
        themen: ["risikomanagement", "wirtschaftlichkeit-projekt"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq029",
        frage: "Welche Übungen passen jeweils zur späteren Zuständigkeit?",
        beispiel: {
            titel: "Einweisung · Schulbetrieb",
            felder: [
                ["Sekretariat", "Standorte nachschlagen"],
                ["Helpdesk", "Raumwechsel einzelner Geräte pflegen und kontrollieren"],
                ["Schul-IT", "Importdateien pflegen und einlesen"]
            ]
        },
        antworten: [
            {
                text: "Sekretariat · Einen gemeldeten Umzug im Katalog speichern",
                richtig: false
            },
            {
                text: "Helpdesk · Den gespeicherten Raum nach einem Umzug prüfen",
                richtig: true
            },
            {
                text: "Schul-IT · Eine fehlerhafte Importdatei korrigieren und einlesen",
                richtig: true
            },
            {
                text: "Helpdesk · Einen fehlerhaften Gesamtdatenimport neu starten",
                richtig: false
            }
        ],
        hinweis: "Ein Umzug ist eine einzelne Änderung und gehört zum Helpdesk. Die Schul-IT betreut den gesamten Datenimport. Das Sekretariat darf die Standortdaten nachschlagen.",
        lernfelder: ["lf12b"],
        themen: ["kundenuebergabe"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq030",
        frage: "Welche Rückfrage klärt vor der Produktauswahl den fachlichen Bedarf hinter dem neuen Wunsch?",
        beispiel: {
            titel: "Nachtrag der Schule",
            felder: [
                ["Wunsch", "„Beim Rundgang im Schulgebäude möchten wir den Gerätekatalog auch auf Tablets nutzen.“"]
            ]
        },
        antworten: [
            {
                text: "Welche Aufgabe wollt ihr beim Rundgang konkret erledigen?",
                richtig: true
            },
            {
                text: "Welche Bildschirmgröße sollen die neuen Tablets haben?",
                richtig: false
            },
            {
                text: "Welche App soll auf den Tablets vorinstalliert werden?",
                richtig: false
            },
            {
                text: "Wie viele Lizenzen sollen wir für die Tablet-App bestellen?",
                richtig: false
            }
        ],
        hinweis: "Der Rundgang könnte eine reine Suche oder eine Änderung direkt vor Ort erfordern. Erst wenn der Ablauf klar ist, lassen sich Geräte, Software und Lizenzbedarf sinnvoll vergleichen.",
        lernfelder: ["lf12b"],
        themen: ["kundenauftrag", "anforderungsanalyse"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf12bq031",
        frage: "Welche Zuordnung trennt den belegten Ist-Zustand vom gewünschten Soll-Zustand?",
        beispiel: {
            titel: "Speicherort · Gerätekatalog",
            felder: [
                ["Rundgang", "Eine Sicherungskopie liegt auf dem Katalogserver. Weitere Kopien gibt es derzeit nicht."],
                ["Ziel der Schule", "Die Daten sollen jeden Abend auf einem separaten Speichersystem gesichert werden."]
            ]
        },
        antworten: [
            {
                text: "Ist · zwei getrennte Kopien. Soll · tägliche Sicherung auf dem Server.",
                richtig: false
            },
            {
                text: "Ist · tägliche Sicherung. Soll · zweite Kopie auf demselben Server.",
                richtig: false
            },
            {
                text: "Ist · lokale Kopie. Soll · tägliche Sicherung auf separatem Speicher.",
                richtig: true
            },
            {
                text: "Ist · getrennte Sicherung. Soll · tägliche Kopie der lokalen Daten.",
                richtig: false
            }
        ],
        hinweis: "Belegt ist eine Kopie auf dem Server. Ob bereits täglich gesichert wird, lässt sich daraus nicht ableiten. Für das Ziel sind Rhythmus und getrennter Speicherort verbindlich.",
        lernfelder: ["lf12b"],
        themen: ["ist-soll-analyse", "anforderungsanalyse"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf12bq032",
        frage: "Welche Anpassungen sind bei unveränderter Arbeitsdauer begründet?",
        beispiel: {
            titel: "Terminänderung · Schulnetz",
            felder: [
                ["Lieferung", "Der Switch kommt 2 Arbeitstage später. Die Montage kann erst nach der Lieferung beginnen."],
                ["Montage", "1 Arbeitstag Gesamtpuffer. Eine Beschleunigung ist ausgeschlossen."],
                ["Schulung", "Am Testgerät mit eigenem Team, unabhängig vom Switch"]
            ]
        },
        antworten: [
            {
                text: "Die Abhängigkeit der Montage von der Lieferung im Plan berücksichtigen.",
                richtig: true
            },
            {
                text: "Anhand der Zeitpuffer den Endtermin um einen Arbeitstag verschieben.",
                richtig: true
            },
            {
                text: "Die Schulung am Testgerät ebenfalls um zwei Arbeitstage verschieben.",
                richtig: false
            },
            {
                text: "Den neuen Liefertermin in den Ablaufplan für die Montage übernehmen.",
                richtig: true
            }
        ],
        hinweis: "Ein Tag Gesamtpuffer fängt einen der zwei verlorenen Arbeitstage auf. Ein Tag schlägt auf den Endtermin durch. Die unabhängige Schulung kann wie geplant stattfinden.",
        lernfelder: ["lf12b"],
        themen: ["projektplanung", "zeitplanung", "risikomanagement"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq033",
        frage: "Welche Maßnahme hält die Rücksicherung auch bei einem kurzfristigen Personalausfall durchführbar?",
        beispiel: {
            titel: "Umstellung · Schulserver",
            felder: [
                ["Risiko", "Eine einzige Fachkraft beherrscht die Rücksicherung und könnte am Umstellungstag fehlen."],
                ["Ziel", "Ein zweites Teammitglied soll den bisherigen Datenstand eigenständig wiederherstellen können."]
            ]
        },
        antworten: [
            {
                text: "Das Team verschiebt die Datensicherung auf den Vortag der Umstellung.",
                richtig: false
            },
            {
                text: "Die Fachkraft reserviert ein zweites Zeitfenster am Umstellungstag.",
                richtig: false
            },
            {
                text: "Eine Vertretung führt vorab eine vollständige Rücksicherung im Testsystem durch.",
                richtig: true
            },
            {
                text: "Die Fachkraft prüft vorab, ob sich die letzte Sicherungsdatei öffnen lässt.",
                richtig: false
            }
        ],
        hinweis: "Eine geübte Vertretung kann bei Ausfall der Fachkraft selbst handeln. Ein zweites Zeitfenster oder eine geprüfte Datei lässt die Abhängigkeit von dieser einen Person bestehen.",
        lernfelder: ["lf12b"],
        themen: ["risikomanagement", "projektplanung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf12bq034",
        frage: "Welche Variante gewinnt nach der vereinbarten Auswahlregel und mit welchem Kostenvorteil?",
        beispiel: {
            titel: "Beschaffung · Fünf Jahre",
            felder: [
                ["Muss-Kriterien", "Beide Varianten erfüllen alle Pflichtfunktionen für zehn Geräte. Zusätzliche Kapazität bringt keine Wertungspunkte."],
                ["Angebot A", "600 € Einrichtung, 240 € Betrieb pro Jahr"],
                ["Angebot B", "300 € Einrichtung, 360 € Betrieb pro Jahr"],
                ["Auswahl", "Niedrigste Gesamtkosten über 5 Jahre"]
            ]
        },
        antworten: [
            {
                text: "B mit 300 € Vorteil über fünf Jahre",
                richtig: false
            },
            {
                text: "A mit 180 € Vorteil über fünf Jahre",
                richtig: false
            },
            {
                text: "B mit 180 € Vorteil über fünf Jahre",
                richtig: false
            },
            {
                text: "A mit 300 € Vorteil über fünf Jahre",
                richtig: true
            }
        ],
        hinweis: "A kostet 600 € + 5 × 240 € = 1.800 €. Für B sind es 300 € + 5 × 360 € = 2.100 €. Der günstigere Einstieg von B gleicht die höheren Betriebskosten über fünf Jahre nicht aus.",
        lernfelder: ["lf12b"],
        themen: ["wirtschaftlichkeit-projekt", "loesungskonzept", "anforderungsanalyse"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf12bq035",
        frage: "Welcher zusätzliche Test weist die noch offene Einschränkung der Rolle nach?",
        beispiel: {
            titel: "Rollentest · Katalog",
            felder: [
                ["Soll", "Das Sekretariat darf Standorte lesen, aber keine Raumänderungen speichern."],
                ["Bisher geprüft", "Administrator kann sich anmelden. Sekretariat kann G07 lesen. Helpdesk kann G07 ändern."]
            ]
        },
        antworten: [
            {
                text: "Der Administrator prüft die hinterlegte Raumliste auf Vollständigkeit.",
                richtig: false
            },
            {
                text: "Das Sekretariat versucht zu speichern und prüft danach den Raum.",
                richtig: true
            },
            {
                text: "Der Helpdesk meldet sich neu an und liest die geänderte Raumangabe aus.",
                richtig: false
            },
            {
                text: "Das Sekretariat öffnet die Suche und prüft die angezeigte Raumangabe.",
                richtig: false
            }
        ],
        hinweis: "Der Lesezugriff ist belegt. Für die Einschränkung muss das Team mit der Rolle des Sekretariats prüfen, dass eine Änderung verhindert wird und der gespeicherte Raum unverändert bleibt.",
        lernfelder: ["lf12b"],
        themen: ["projektdurchfuehrung", "tests"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf12bq036",
        frage: "Welche Nachweise stehen vor der Übergabe noch aus?",
        beispiel: {
            titel: "Freigabeliste · Schulpilot",
            felder: [
                ["Voraussetzungen", "Erfolg der Korrektur belegen, Entscheidung der Schule einholen, Betriebshandbuch auf Stand bringen und Schulung dokumentieren"],
                ["Stand", "Die Korrektur für G07 ist eingespielt. Prüftermin und Abnahme sind morgen. Das Handbuch beschreibt den alten Import. Die Einweisung ist abgezeichnet."]
            ]
        },
        antworten: [
            {
                text: "Das Ergebnis des erneuten Tests für G07",
                richtig: true
            },
            {
                text: "Das Protokoll der Einweisung für die Schul-IT",
                richtig: false
            },
            {
                text: "Die Bestätigung der Abnahme durch die Schule",
                richtig: true
            },
            {
                text: "Die aktualisierte Anleitung für den Geräteimport",
                richtig: true
            }
        ],
        hinweis: "Die Einweisung ist bereits belegt. Für die Abnahme fehlt der erfolgreiche Nachtest. Danach kann die Schule die Abnahme bestätigen. Für den Betrieb braucht die Schul-IT außerdem die aktuelle Anleitung.",
        lernfelder: ["lf12b"],
        themen: ["tests", "abnahme", "projektdokumentation", "kundenuebergabe"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf12bq037",
        frage: "Wie viele Personenstunden sollte das Team für den nächsten Abgleich ansetzen, wenn die Arbeitsweise gleich bleibt?",
        beispiel: {
            titel: "Abschlussbericht · Datenabgleich",
            felder: [
                ["Pilot mit 10 Geräten", "8 Personenstunden geplant, 12 tatsächlich benötigt"],
                ["Auswertung", "4 Personenstunden davon fallen einmal je Auftrag an. Der Rest wächst proportional zur Gerätezahl."],
                ["Folgeauftrag", "20 Geräte in einem Auftrag"]
            ]
        },
        antworten: [
            {
                text: "16 Personenstunden",
                richtig: false
            },
            {
                text: "24 Personenstunden",
                richtig: false
            },
            {
                text: "20 Personenstunden",
                richtig: true
            },
            {
                text: "22 Personenstunden",
                richtig: false
            }
        ],
        hinweis: "Von den 12 Stunden entfielen 4 auf die einmalige Vorbereitung. Für zehn Geräte blieben 8 Stunden. Bei zwanzig Geräten sind das 16 Stunden plus einmalig 4 Stunden Vorbereitung. Wer den gesamten Ist-Aufwand verdoppelt, zählt die Vorbereitung doppelt.",
        lernfelder: ["lf12b"],
        themen: ["projektabschluss", "projektdokumentation", "zeitplanung"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    }
];
