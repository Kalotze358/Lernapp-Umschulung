const lf02Fragen = [
    {
        id: "lf02q001",
        frage: "Welche Rückfrage klärt die entscheidende Muss-Anforderung vor dem Angebotsvergleich?",
        beispiel: {
            titel: "Schulsekretariat",
            felder: [
                ["Auftrag", "Zwei neue PCs für die Anmeldung beschaffen. Budget, Liefertermin und Wartungsdauer sind bereits vereinbart."],
                ["Offen", "Die Schule hat den Ablauf einer Anmeldung noch nicht beschrieben."]
            ]
        },
        antworten: [
            {
                text: "Wie viele Jahre soll der Wartungsvertrag laufen?",
                richtig: false
            },
            {
                text: "Welche Programme müssen am Schalter parallel laufen?",
                richtig: true
            },
            {
                text: "Wie schnell kann der Anbieter die PCs ausliefern?",
                richtig: false
            },
            {
                text: "Wie viel Gewicht soll der Kaufpreis bei der Auswahl haben?",
                richtig: false
            }
        ],
        hinweis: "Erst der Arbeitsablauf zeigt, welche Anwendungen und Geräte zusammen funktionieren müssen. Daraus leitest du Muss-Kriterien ab. Anschließend kannst du die geeigneten Angebote gewichten.",
        lernfelder: ["lf02"],
        themen: ["kundenanforderungen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q002",
        frage: "Welche Angaben fehlen noch, um die Checkliste zu vervollständigen?",
        beispiel: {
            titel: "Materialausgabe",
            felder: [
                ["Checkliste", "Einsatzzweck, Zahl der gleichzeitig genutzten Plätze, Programme mit Version und Budget."],
                ["Gespräch", "Drei Personen buchen gleichzeitig die Ausgabe und Rücknahme von Geräten. Die bisherige Software soll bleiben."]
            ]
        },
        antworten: [
            {
                text: "Die benötigten Programme und deren Versionen",
                richtig: true
            },
            {
                text: "Die Zahl der gleichzeitig besetzten Plätze",
                richtig: false
            },
            {
                text: "Die Obergrenze für die Anschaffungskosten",
                richtig: true
            },
            {
                text: "Die Tätigkeit des Teams am Ausgabeschalter",
                richtig: false
            }
        ],
        hinweis: "Die Materialausgabe und drei besetzte Plätze sind bereits beschrieben. Für die Softwareauswahl fehlen die Programmversionen. Ohne Kostenrahmen kannst du kein Angebot auf das Budget prüfen.",
        lernfelder: ["lf02"],
        themen: ["kundenanforderungen"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf02q003",
        frage: "Welche Komponente führt die Rechenbefehle der Tabellenkalkulation in diesem Fall aus?",
        beispiel: {
            titel: "Kalkulation im Einkauf",
            felder: [
                ["Ablauf", "Eine lokal geöffnete Tabelle berechnet neue Summen. Die Grafikeinheit ist nur für die Anzeige zuständig."]
            ]
        },
        antworten: [
            {
                text: "Der Arbeitsspeicher mit der Tabelle",
                richtig: false
            },
            {
                text: "Das Systemlaufwerk mit der gespeicherten Datei",
                richtig: false
            },
            {
                text: "Der Prozessor mit seinen Rechenkernen",
                richtig: true
            },
            {
                text: "Die Grafikeinheit mit dem angeschlossenen Monitor",
                richtig: false
            }
        ],
        hinweis: "Die CPU führt die Programmbefehle aus. Der RAM hält die aktuellen Daten bereit, die SSD speichert die Datei dauerhaft und die Grafikeinheit übernimmt hier die Darstellung.",
        lernfelder: ["lf02"],
        themen: ["hardwarekomponenten", "prozessor"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q004",
        frage: "Welche Prozessoren kommen nach den verbindlichen Vorgaben infrage?",
        beispiel: {
            titel: "Rechner für ein Testlabor",
            felder: [
                ["Mindestprofil", "Mindestens 6 Kerne und die für das Labor erforderliche Prozessorfunktion V."],
                ["Abnahme", "Der identische Testlauf darf höchstens 50 Sekunden dauern. Alle Modelle passen zum Mainboard."]
            ]
        },
        antworten: [
            {
                text: "Modell A mit 8 Kernen, Funktion V und 48 Sekunden",
                richtig: true
            },
            {
                text: "Modell B mit 12 Kernen, ohne Funktion V und 38 Sekunden",
                richtig: false
            },
            {
                text: "Modell C mit 8 Kernen, Funktion V und 52 Sekunden",
                richtig: false
            },
            {
                text: "Modell D mit 6 Kernen, Funktion V und 50 Sekunden",
                richtig: true
            }
        ],
        hinweis: "A und D erfüllen alle drei Bedingungen. D liegt genau auf beiden Zahlengrenzen. Bei B fehlt die benötigte Funktion und C ist im Praxistest zu langsam. Die Kernzahl allein entscheidet den Vergleich nicht.",
        lernfelder: ["lf02"],
        themen: ["prozessor"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q005",
        frage: "Wo hält ein PC die aktuell geöffneten Bilddaten für die laufende Bearbeitung hauptsächlich bereit?",
        beispiel: {
            titel: "Bildbearbeitung",
            felder: [
                ["Annahme", "Die Datei ist lokal geöffnet. Es gibt genügend freien RAM. Das Programm lagert die Bilddaten nicht auf ein Laufwerk aus."]
            ]
        },
        antworten: [
            {
                text: "Im Speicher der installierten Firmware",
                richtig: false
            },
            {
                text: "Im Arbeitsspeicher des laufenden Systems",
                richtig: true
            },
            {
                text: "Auf dem Datenträger der letzten Sicherung",
                richtig: false
            },
            {
                text: "Im Speicher der angeschlossenen Kamera",
                richtig: false
            }
        ],
        hinweis: "Die Anwendung nutzt den RAM als schnellen Arbeitsbereich. Das Original und eine Sicherung können unabhängig davon auf dauerhaften Speichern liegen.",
        lernfelder: ["lf02"],
        themen: ["arbeitsspeicher"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q006",
        frage: "Welcher Stand ist nach dem Neustart auf der SSD zu erwarten?",
        beispiel: {
            titel: "Stromausfall im Büro",
            felder: [
                ["09:15 Uhr", "Die Datei wurde vollständig auf der SSD gespeichert."],
                ["09:17 Uhr", "Zwei Zeilen wurden ergänzt, aber noch nicht gespeichert. Es gibt keine automatische Sicherung."],
                ["09:18 Uhr", "Der Strom fällt aus. Die SSD bleibt intakt."]
            ]
        },
        antworten: [
            {
                text: "Die Fassung von 09:17 Uhr mit beiden Ergänzungen",
                richtig: false
            },
            {
                text: "Die Fassung vor dem Speichervorgang um 09:15 Uhr",
                richtig: false
            },
            {
                text: "Die Fassung von 09:15 Uhr ohne die Ergänzungen",
                richtig: true
            },
            {
                text: "Die Fassung von 09:15 Uhr mit einer neuen Zeile",
                richtig: false
            }
        ],
        hinweis: "Der abgeschlossene Speichervorgang hat die erste Fassung auf die SSD geschrieben. Die beiden neuen Zeilen lagen nur im flüchtigen RAM. Ohne Strom geht dieser Arbeitsstand verloren.",
        lernfelder: ["lf02"],
        themen: ["arbeitsspeicher", "massenspeicher"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q007",
        frage: "Welche Aussagen folgen aus dem Vergleich der beiden Laufwerke?",
        beispiel: {
            titel: "Rechner im Fotoarchiv",
            felder: [
                ["SSD", "1 TB, mittlere Zugriffszeit 0,1 ms, große Datei mit 300 MB/s lesen."],
                ["HDD", "2 TB, mittlere Zugriffszeit 9 ms, große Datei mit 200 MB/s lesen."],
                ["Annahme", "Beim Kopieren begrenzt nur die Leserate des Quelllaufwerks die Geschwindigkeit."]
            ]
        },
        antworten: [
            {
                text: "Die SSD reagiert bei den kleinen Zugriffen schneller.",
                richtig: true
            },
            {
                text: "Die SSD halbiert hier die reine Kopierdauer.",
                richtig: false
            },
            {
                text: "Die HDD bietet hier doppelt so viel Speicherplatz.",
                richtig: true
            },
            {
                text: "Die SSD benötigt keinen beweglichen Lesekopf.",
                richtig: true
            }
        ],
        hinweis: "Die kürzere Zugriffszeit hilft bei vielen kleinen Dateien. Die HDD bietet mehr Platz. Bei 300 statt 200 MB/s dauert dieselbe Kopie unter den genannten Bedingungen zwei Drittel der Zeit. Die SSD arbeitet ohne beweglichen Lesekopf.",
        lernfelder: ["lf02"],
        themen: ["massenspeicher"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q008",
        frage: "Du willst das Dock über ein Kupfer-Patchkabel direkt mit der Ethernet-Dose verbinden. Welche Buchse passt?",
        antworten: [
            {
                text: "Die mit USB-A beschriftete Buchse",
                richtig: false
            },
            {
                text: "Die mit HDMI beschriftete Buchse",
                richtig: false
            },
            {
                text: "Die mit USB-C beschriftete Buchse",
                richtig: false
            },
            {
                text: "Die als RJ45 ausgewiesene Buchse",
                richtig: true
            }
        ],
        hinweis: "Das Patchkabel gehört hier in die RJ45-Buchse des Ethernet-Anschlusses. Auch über USB lässt sich ein Netzwerkadapter betreiben. Der Stecker des vorhandenen Kabels passt dort aber nicht direkt hinein.",
        lernfelder: ["lf02"],
        themen: ["schnittstellen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q009",
        frage: "Über welche Anschlüsse des Notebooks kann der Monitor ohne zusätzlichen Adapter ein digitales Bild erhalten?",
        beispiel: {
            titel: "Monitor im Lehrerzimmer",
            felder: [
                ["Notebook", "HDMI und DisplayPort mit Bildausgabe. USB-A und USB-C unterstützen hier ausschließlich Datenübertragung."],
                ["Monitor", "HDMI und DisplayPort sind vorhanden. Beide passenden Kabel liegen bereit."]
            ]
        },
        antworten: [
            {
                text: "Über den HDMI-Ausgang des Notebooks",
                richtig: true
            },
            {
                text: "Über die USB-C-Buchse des Notebooks",
                richtig: false
            },
            {
                text: "Über den DisplayPort des Notebooks",
                richtig: true
            },
            {
                text: "Über den USB-A-Anschluss des Notebooks",
                richtig: false
            }
        ],
        hinweis: "HDMI und DisplayPort liefern hier ein Bildsignal an passende Eingänge. Die Form einer USB-C-Buchse sagt allein nichts über die Bildausgabe aus. Bei diesem Gerät ist sie ausdrücklich ausgeschlossen.",
        lernfelder: ["lf02"],
        themen: ["schnittstellen", "peripherie"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf02q010",
        frage: "Welche Peripheriegeräte liefern die beiden noch fehlenden Eingaben für die Videokonferenz?",
        beispiel: {
            titel: "Besprechungsraum",
            felder: [
                ["Stand", "Die Kollegin sieht und hört die Gegenstelle. Von ihrem eigenen Platz sollen nun Bild und Sprache übertragen werden."]
            ]
        },
        antworten: [
            {
                text: "Der zweite Monitor am Arbeitsplatz",
                richtig: false
            },
            {
                text: "Die Webcam oberhalb des Monitors",
                richtig: true
            },
            {
                text: "Die Lautsprecher neben der Tastatur",
                richtig: false
            },
            {
                text: "Das Mikrofon im USB-Headset",
                richtig: true
            }
        ],
        hinweis: "Die Kamera nimmt das lokale Bild auf, das Mikrofon den Ton. Monitor und Lautsprecher geben Signale aus. Bei einem Headset kommen Ein- und Ausgabe in einem Gerät zusammen.",
        lernfelder: ["lf02"],
        themen: ["peripherie"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf02q011",
        frage: "Welche Aufgabe übernimmt das Betriebssystem beim parallelen Betrieb zweier Anwendungen?",
        antworten: [
            {
                text: "Die Formeln im offenen Arbeitsblatt berechnen.",
                richtig: false
            },
            {
                text: "Den Programmen Rechenzeit und Arbeitsspeicher zuteilen.",
                richtig: true
            },
            {
                text: "Das Layout der Präsentationsfolien zusammenstellen.",
                richtig: false
            },
            {
                text: "Die Rechtschreibung im geöffneten Dokument prüfen.",
                richtig: false
            }
        ],
        hinweis: "Das Betriebssystem verwaltet die Hardware und teilt den Anwendungen Ressourcen zu. Die konkreten Formeln, Folien und Texte bearbeiten die jeweiligen Programme.",
        lernfelder: ["lf02"],
        themen: ["betriebssysteme"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q012",
        frage: "Welche Produkte erfüllen das gesamte Anforderungsprofil auf dem vorhandenen Gerät?",
        beispiel: {
            titel: "Software für das Sekretariat",
            felder: [
                ["Vorgaben", "PDF-Export ist Pflicht. Das Gerät behält System S und 8 GB RAM."],
                ["Angebote", "Alle Produkte sind für System S freigegeben und liegen im Budget. Entscheidend sind Funktion und Speicherbedarf."]
            ]
        },
        antworten: [
            {
                text: "Produkt A mit PDF-Export, ab 8 GB RAM",
                richtig: true
            },
            {
                text: "Produkt B mit PDF-Export, ab 16 GB RAM",
                richtig: false
            },
            {
                text: "Produkt C ohne PDF-Export, ab 8 GB RAM",
                richtig: false
            },
            {
                text: "Produkt D mit PDF-Export, ab 4 GB RAM",
                richtig: true
            }
        ],
        hinweis: "A und D unterstützen das installierte System, exportieren PDF und kommen mit dem vorhandenen RAM aus. B benötigt mehr Arbeitsspeicher. Bei C fehlt die Exportfunktion.",
        lernfelder: ["lf02"],
        themen: ["softwareauswahl"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q013",
        frage: "Was ist vor der Installation auf dem zweiten Gerät noch zu klären?",
        beispiel: {
            titel: "Zusätzliches Notebook",
            felder: [
                ["Technik", "Die Anwendung läuft auf beiden Geräten. Die Verteilung ist getestet."],
                ["Nutzung", "Eine Mitarbeiterin möchte die Software auf PC und Notebook verwenden. Der Einkauf hat eine Lizenz gemeldet, das Lizenzmodell ist noch offen."]
            ]
        },
        antworten: [
            {
                text: "Ob das Notebook denselben Dateityp öffnen kann.",
                richtig: false
            },
            {
                text: "Ob der Installationsdienst das Programm verteilt.",
                richtig: false
            },
            {
                text: "Ob die Mitarbeiterin beide Geräte im Büro nutzt.",
                richtig: false
            },
            {
                text: "Ob die Lizenz die Nutzung auf beiden Geräten umfasst.",
                richtig: true
            }
        ],
        hinweis: "Die technische Freigabe und eine erfolgreiche Installation sagen nichts über die Zahl erlaubter Geräte aus. Prüfe, worauf sich die Lizenz bezieht und ob sie den zweiten Rechner einschließt.",
        lernfelder: ["lf02"],
        themen: ["softwarelizenzen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q014",
        frage: "Welche Änderungen passen zu den drei Beobachtungen am Bildschirmarbeitsplatz?",
        beispiel: {
            titel: "Arbeitsplatz am Fenster",
            felder: [
                ["Beobachtung", "Die Füße hängen frei. Beim Lesen dreht die Kollegin den Kopf zum seitlichen Hauptmonitor. Das helle Fenster direkt dahinter blendet."]
            ]
        },
        antworten: [
            {
                text: "Die Sitzhöhe prüfen und die Füße sicher abstützen.",
                richtig: true
            },
            {
                text: "Den Hauptmonitor mittig und passend zur Blickhöhe ausrichten.",
                richtig: true
            },
            {
                text: "Den Hauptmonitor direkt vor dem Fenster höher stellen.",
                richtig: false
            },
            {
                text: "Die Blickrichtung parallel zur Fensterfront wählen.",
                richtig: true
            }
        ],
        hinweis: "Ein sicherer Fußkontakt und eine passende Bildschirmhöhe erleichtern eine entspannte Haltung. Seitlicher Lichteinfall kann Blendung und Spiegelungen verringern. Prüfe die Wirkung am eingerichteten Platz gemeinsam mit der Person.",
        lernfelder: ["lf02"],
        themen: ["ergonomie"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf02q015",
        frage: "Wie viel Strom spart der neue PC pro Jahr während der angegebenen Betriebszeit?",
        beispiel: {
            titel: "Verbrauchsmessung",
            felder: [
                ["Alter PC", "60 W mittlere Leistungsaufnahme im Betrieb."],
                ["Neuer PC", "40 W mittlere Leistungsaufnahme bei gleicher Arbeit."],
                ["Nutzung", "8 Stunden an 250 Tagen im Jahr. Außerhalb dieser Zeit ist der Verbrauch gleich."]
            ]
        },
        antworten: [
            {
                text: "20 kWh pro Jahr",
                richtig: false
            },
            {
                text: "120 kWh pro Jahr",
                richtig: false
            },
            {
                text: "40 kWh pro Jahr",
                richtig: true
            },
            {
                text: "80 kWh pro Jahr",
                richtig: false
            }
        ],
        hinweis: "Die Leistungsdifferenz beträgt 20 W oder 0,020 kW. An 250 Tagen mit je acht Stunden ergeben sich 2.000 Stunden. 0,020 kW × 2.000 h ergibt 40 kWh. Die Wattzahl auf dem Netzteil beschreibt keine Verbrauchsmessung.",
        lernfelder: ["lf02"],
        themen: ["energieeffizienz", "wirtschaftlichkeit"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q016",
        frage: "Welche Beträge müssen noch zum erfassten Kaufpreis addiert werden?",
        beispiel: {
            titel: "Vergleich über drei Jahre",
            felder: [
                ["Bereits erfasst", "750 € Kaufpreis einschließlich Einrichtung im Wert von 80 €."],
                ["Strom", "160 kWh pro Jahr zu 0,30 €/kWh."],
                ["Wartung", "60 € je Jahr ab dem ersten Jahr. Weitere Kosten fallen nicht an."]
            ]
        },
        antworten: [
            {
                text: "144 € für den Strom über drei Jahre",
                richtig: true
            },
            {
                text: "80 € für die Einrichtung vor Ort",
                richtig: false
            },
            {
                text: "180 € für die Wartung über drei Jahre",
                richtig: true
            },
            {
                text: "60 € für die Wartung über drei Jahre",
                richtig: false
            }
        ],
        hinweis: "Der Strom kostet 160 kWh × 0,30 € × 3 = 144 €. Die Wartung kostet 60 € × 3 = 180 €. Die Einrichtung ist im Kaufpreis enthalten. 60 € decken nur ein Wartungsjahr ab. Zusammen sind es 1.074 €.",
        lernfelder: ["lf02"],
        themen: ["wirtschaftlichkeit", "energieeffizienz"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q017",
        frage: "Welches Angebot kostet über die vereinbarten 36 Monate weniger und wie groß ist der Vorteil?",
        beispiel: {
            titel: "Zwei gleichwertige PCs",
            felder: [
                ["Angebot A", "650 € Kaufpreis und 12 € Betriebskosten pro Monat."],
                ["Angebot B", "740 € Kaufpreis und 8 € Betriebskosten pro Monat."],
                ["Vergleich", "36 Monate Nutzung. Support und Einrichtung sind enthalten. Keine Restwerte oder weiteren Kosten."]
            ]
        },
        antworten: [
            {
                text: "Angebot A spart insgesamt 90 €.",
                richtig: false
            },
            {
                text: "Angebot B spart insgesamt 54 €.",
                richtig: true
            },
            {
                text: "Angebot A spart insgesamt 42 €.",
                richtig: false
            },
            {
                text: "Angebot B spart insgesamt 90 €.",
                richtig: false
            }
        ],
        hinweis: "A kostet 650 € + 36 × 12 € = 1.082 €. B kostet 740 € + 36 × 8 € = 1.028 €. Der Kaufpreis von B liegt 90 € höher. Die monatliche Ersparnis summiert sich auf 144 € und gleicht das mehr als aus.",
        lernfelder: ["lf02"],
        themen: ["wirtschaftlichkeit"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf02q018",
        frage: "Welche Arbeiten sind nach dem Einspielen des Standardabbilds noch offen?",
        beispiel: {
            titel: "Ausleihe der Schulbibliothek",
            felder: [
                ["Enthalten", "Betriebssystem, aktuelle Updates und Office sind installiert und getestet."],
                ["Noch benötigt", "Der Scanner wird ohne Zusatztreiber nicht erkannt. Das Ausleihprogramm und die Druckerzuordnung sind im Abbild nicht enthalten."]
            ]
        },
        antworten: [
            {
                text: "Den freigegebenen Scannertreiber installieren.",
                richtig: true
            },
            {
                text: "Die Grundinstallation des Betriebssystems starten.",
                richtig: false
            },
            {
                text: "Die Fachanwendung für die Ausleihe einrichten.",
                richtig: true
            },
            {
                text: "Die Zuordnung zum vorgesehenen Drucker herstellen.",
                richtig: true
            }
        ],
        hinweis: "Das geprüfte Abbild enthält bereits das Betriebssystem. Treiber, Fachanwendung und Druckerzuordnung fehlen. Prüfe anschließend den vollständigen Ablauf vom Einlesen bis zum Druck.",
        lernfelder: ["lf02"],
        themen: ["installation-konfiguration"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf02q019",
        frage: "Welcher einzelne Test deckt die vereinbarte Funktion vollständig ab?",
        beispiel: {
            titel: "Abnahme im Versand",
            felder: [
                ["Anforderung", "Das Versandteam soll mit dem normalen Benutzerkonto ein Etikett aus der Fachanwendung auf dem neuen Drucker ausgeben."],
                ["Testumgebung", "Alle Tests erfolgen am eingerichteten Arbeitsplatz mit dem vorgesehenen Konto."]
            ]
        },
        antworten: [
            {
                text: "Eine Testseite direkt am Drucker ausgeben.",
                richtig: false
            },
            {
                text: "Den Drucker im Geräteverzeichnis überprüfen.",
                richtig: false
            },
            {
                text: "Die Druckvorschau der Fachanwendung aufrufen.",
                richtig: false
            },
            {
                text: "Ein Testetikett aus der Fachanwendung drucken.",
                richtig: true
            }
        ],
        hinweis: "Der Druck aus der Fachanwendung prüft den gesamten vereinbarten Weg. Eine lokale Testseite zeigt nur, dass das Gerät selbst drucken kann. Bei der Vorschau fehlt die tatsächliche Ausgabe.",
        lernfelder: ["lf02"],
        themen: ["installation-konfiguration"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf02q020",
        frage: "Welche Einträge fehlen, damit der Support den eingerichteten Stand nach einem Gerätetausch wiederherstellen kann?",
        beispiel: {
            titel: "Übergabeprotokoll",
            felder: [
                ["Vorhanden", "Inventarnummer, Modell, Betriebssystem und Verweis auf den Standardplan mit allen Installationspfaden."],
                ["Besonderheit", "Die Abteilung nutzt eine ältere Fachversion und legt Scans in einem anderen Ordner ab."]
            ]
        },
        antworten: [
            {
                text: "Die Inventarnummer und das Gerätemodell eintragen.",
                richtig: false
            },
            {
                text: "Die eingesetzte Version der Fachanwendung ergänzen.",
                richtig: true
            },
            {
                text: "Den standardmäßigen Installationspfad des Systems erfassen.",
                richtig: false
            },
            {
                text: "Das abweichende Scanprofil mit Zielordner festhalten.",
                richtig: true
            }
        ],
        hinweis: "Das Inventar identifiziert den Rechner, der Standardplan enthält die üblichen Pfade. Für diesen Arbeitsplatz fehlen die konkrete Programmversion und die Einstellungen des abweichenden Scanprofils.",
        lernfelder: ["lf02"],
        themen: ["dokumentation-uebergabe"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q021",
        frage: "Welche Punkte muss die IT vor dem Betriebssystemwechsel noch prüfen?",
        beispiel: {
            titel: "Migration im Planungsbüro",
            felder: [
                ["Vorgabe", "Prozessor auf der Freigabeliste, mindestens 16 GB RAM, 100 GB frei und ein unterstützter Plottertreiber."],
                ["Bestand", "32 GB RAM, 180 GB frei. Der Plotter funktioniert bisher. CPU-Liste und Treiber für das Zielsystem wurden noch nicht geprüft."]
            ]
        },
        antworten: [
            {
                text: "Die Freigabe des Prozessormodells für das Zielsystem",
                richtig: true
            },
            {
                text: "Die verfügbare RAM-Kapazität des Arbeitsplatzes",
                richtig: false
            },
            {
                text: "Die Verfügbarkeit eines passenden Plottertreibers",
                richtig: true
            },
            {
                text: "Den freien Speicherplatz auf dem Systemlaufwerk",
                richtig: false
            }
        ],
        hinweis: "RAM und freier Speicher sind bereits ausreichend. Der Abgleich des Prozessormodells mit der Freigabeliste fehlt noch. Dass der Plotter unter dem bisherigen System läuft, belegt keine Treiberunterstützung für das neue System.",
        lernfelder: ["lf02"],
        themen: ["hardwarekomponenten", "betriebssysteme"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q022",
        frage: "Welches Angebot gewinnt nach Anwendung der Muss-Kriterien und der Gewichtung?",
        beispiel: {
            titel: "Arbeitsplatz für wechselnde Personen",
            felder: [
                ["Pflicht", "Höchstens 900 € und ein höhenverstellbarer Monitor. Nur A hat einen festen Standfuß. Alle Rechner erfüllen die Mindestleistung."],
                ["Bewertung", "Leistung zählt 40 %, Bedienbarkeit 60 %. Jeweils maximal 10 Punkte. Der höhere Gesamtwert gewinnt."],
                ["Leistung", "A 8 · B 10 · C 7 · D 9"],
                ["Bedienbarkeit", "A 10 · B 8 · C 9 · D 7"]
            ]
        },
        antworten: [
            {
                text: "Paket A für 860 €",
                richtig: false
            },
            {
                text: "Paket B für 910 €",
                richtig: false
            },
            {
                text: "Paket C für 880 €",
                richtig: true
            },
            {
                text: "Paket D für 850 €",
                richtig: false
            }
        ],
        hinweis: "A scheidet wegen des festen Standfußes aus, B überschreitet das Budget. Für C ergeben sich 7 × 0,4 + 9 × 0,6 = 8,2 Punkte. D erreicht 9 × 0,4 + 7 × 0,6 = 7,8 Punkte. Unter den zulässigen Paketen gewinnt C.",
        lernfelder: ["lf02"],
        themen: ["hardwarekomponenten", "ergonomie"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf02q023",
        frage: "Welche Nachweise fehlen noch, bevor die IT den Rollout für beide Gruppen freigeben kann?",
        beispiel: {
            titel: "Datenaustausch mit einer Außenstelle",
            felder: [
                ["Abnahme", "Je Gruppe sind eine Systemfreigabe, mindestens 8 GB RAM sowie ein geprüfter CSV-Import und CSV-Export gefordert."],
                ["Büro", "Nord 5, 16 GB RAM. Beide CSV-Tests bestanden."],
                ["Lager", "Nord 4, 8 GB RAM. Der Import ist getestet, der Export steht noch aus."],
                ["Hersteller", "Die Freigabe liegt bislang für Nord 5 vor. Die Systemnamen sind fiktiv."]
            ]
        },
        antworten: [
            {
                text: "Eine Freigabe für die Betriebssystemversion im Lager",
                richtig: true
            },
            {
                text: "Eine Bestätigung der RAM-Größe auf den Bürorechnern",
                richtig: false
            },
            {
                text: "Ein erfolgreicher CSV-Export auf einem Lager-PC",
                richtig: true
            },
            {
                text: "Ein Nachweis für das Einlesen im Büro und im Lager",
                richtig: false
            }
        ],
        hinweis: "Die Freigabe für Nord 5 deckt die ältere Version Nord 4 nicht ab. Im Lager fehlt auch der Exporttest. Genügend RAM und erfolgreiche Importe sind für beide Gruppen belegt.",
        lernfelder: ["lf02"],
        themen: ["betriebssysteme", "softwareauswahl"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q024",
        frage: "Welches Modell deckt den Einsatz mit den niedrigsten Jahreskosten ab?",
        beispiel: {
            titel: "Schichtbetrieb am Empfang",
            felder: [
                ["Nutzung", "6 Beschäftigte teilen sich 4 PCs. Bis zu 4 Personen nutzen die Software gleichzeitig."],
                ["Jahrespreise", "80 € je benannter Person, 100 € je installiertem Gerät oder 120 € je gleichzeitigem Nutzer."],
                ["Modellregeln", "Personen dürfen alle PCs nutzen. Gerätelizenzen erlauben wechselnde Nutzer. Alle Programme erfüllen die gleichen Funktionen."]
            ]
        },
        antworten: [
            {
                text: "Sechs Personenlizenzen für insgesamt 480 €",
                richtig: false
            },
            {
                text: "Vier Gerätelizenzen für insgesamt 400 €",
                richtig: true
            },
            {
                text: "Drei Lizenzen für parallele Nutzung für 360 €",
                richtig: false
            },
            {
                text: "Sechs Gerätelizenzen für insgesamt 600 €",
                richtig: false
            }
        ],
        hinweis: "Sechs Personen brauchen sechs Personenlizenzen. Bei vier PCs reichen vier Gerätelizenzen. Für die Spitze von vier gleichzeitigen Nutzern wären vier parallele Lizenzen zu je 120 € nötig. Mit 400 € ist die Lizenzierung pro Gerät am günstigsten.",
        lernfelder: ["lf02"],
        themen: ["softwareauswahl", "softwarelizenzen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf02q025",
        frage: "Welche Ergänzungen schließen die Lücken im Lizenznachweis für diesen PC?",
        beispiel: {
            titel: "Softwareinventar",
            felder: [
                ["Bekannt", "Gerätekennung, Programmname und zuständiges Team."],
                ["Prüfauftrag", "Welche Ausgabe läuft nach dem Wechsel? Welcher Kauf deckt sie ab? Wann und warum wurde gewechselt?"]
            ]
        },
        antworten: [
            {
                text: "Die installierte Ausgabe mit Versionsnummer",
                richtig: true
            },
            {
                text: "Das Ablaufdatum des Hardware-Servicevertrags",
                richtig: false
            },
            {
                text: "Die Zuordnung zum erworbenen Lizenzpaket",
                richtig: true
            },
            {
                text: "Das Datum und der Anlass des Versionswechsels",
                richtig: true
            }
        ],
        hinweis: "Ausgabe und Paket verknüpfen die Installation mit dem Nutzungsrecht. Datum und Anlass erklären den Wechsel. Der Hardware-Servicevertrag beantwortet keine der offenen Fragen zum Softwarebestand.",
        lernfelder: ["lf02"],
        themen: ["softwarelizenzen", "dokumentation-uebergabe"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q026",
        frage: "Welche Schritte fehlen laut Übergabeplan nach der technischen Abnahme noch?",
        beispiel: {
            titel: "Barrierearmer Arbeitsplatz",
            felder: [
                ["Abgenommen", "Dock, externe Tastatur, Fachprogramm und beide Monitore funktionieren auch unter Last."],
                ["Anpassung", "Die Nutzerin arbeitet mit vergrößerter Darstellung und angepassten Tastenkürzeln."],
                ["Übergabeplan", "Abweichungen festhalten und prüfen, ob die Nutzerin nach einem Profilwechsel ihre Ansicht selbst herstellen kann."]
            ]
        },
        antworten: [
            {
                text: "Die Nutzerin ihre gewohnte Ansicht selbst einstellen lassen.",
                richtig: true
            },
            {
                text: "Die Stabilität der Dockingstation unter Last nachweisen.",
                richtig: false
            },
            {
                text: "Die gewählte Skalierung und Tastenbelegung dokumentieren.",
                richtig: true
            },
            {
                text: "Den Parallelbetrieb beider Bildschirme bestätigen lassen.",
                richtig: false
            }
        ],
        hinweis: "Der technische Test ist abgeschlossen. Offen sind die persönliche Einweisung und die Dokumentation der abweichenden Einstellungen. Eine eigene Demonstration zeigt, ob die Nutzerin die Ansicht wiederherstellen kann.",
        lernfelder: ["lf02"],
        themen: ["ergonomie", "dokumentation-uebergabe"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf02q027",
        frage: "Welche Konfiguration erreicht beide Ziele innerhalb des Budgets?",
        beispiel: {
            titel: "Datenanalyse im Labor",
            felder: [
                ["Speicher", "Anwendung und System belegen zusammen 24 GB. Mindestens 8 GB RAM sollen zusätzlich frei bleiben."],
                ["Zeit und Kosten", "Der CPU-Test darf höchstens 75 Sekunden dauern. Budget maximal 1.000 €. Alle Prozessoren haben dieselbe Testaufgabe bearbeitet."]
            ]
        },
        antworten: [
            {
                text: "A mit 32 GB RAM, 74 Sekunden und 980 €",
                richtig: true
            },
            {
                text: "B mit 16 GB RAM, 58 Sekunden und 920 €",
                richtig: false
            },
            {
                text: "C mit 32 GB RAM, 82 Sekunden und 890 €",
                richtig: false
            },
            {
                text: "D mit 64 GB RAM, 64 Sekunden und 1.040 €",
                richtig: false
            }
        ],
        hinweis: "A erfüllt alle Bedingungen. B hat trotz schneller CPU zu wenig RAM. C verfehlt das Zeitlimit und D die Preisgrenze. Ein schnellerer Prozessor kann fehlenden Arbeitsspeicher hier nicht ausgleichen.",
        lernfelder: ["lf02"],
        themen: ["prozessor", "arbeitsspeicher"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf02q028",
        frage: "Welche Ausstattungen erfüllen den Bedarf ohne Hub, Adapter oder Umstecken?",
        beispiel: {
            titel: "Arbeitsplatz im Archiv",
            felder: [
                ["Lokaler Speicher", "1,4 TB Daten plus 0,6 TB erwarteter Zuwachs. Die Angebote nennen nutzbare Kapazitäten."],
                ["Peripherie", "Scanner, Kartenleser und externes Laufwerk benötigen gleichzeitig je einen USB-A-Anschluss."],
                ["Datenrate", "Für das Laufwerk ist ein Anschluss mit mindestens 5 Gbit/s Nennrate nötig. Angegeben ist die höchste Nennrate einer freien USB-A-Buchse."]
            ]
        },
        antworten: [
            {
                text: "A mit 1 TB, 3 USB-A-Buchsen und 2,5 Gbit/s",
                richtig: false
            },
            {
                text: "B mit 2 TB, 3 USB-A-Buchsen und 5 Gbit/s",
                richtig: true
            },
            {
                text: "C mit 4 TB, 2 USB-A-Buchsen und 10 Gbit/s",
                richtig: false
            },
            {
                text: "D mit 3 TB, 4 USB-A-Buchsen und 10 Gbit/s",
                richtig: true
            }
        ],
        hinweis: "Der Bestand und der Zuwachs ergeben 2 TB. Für Scanner, Lesegerät und externes Laufwerk sind drei Buchsen nötig. B und D erfüllen auch die Vorgabe für den schnellsten Anschluss. C fehlt eine Buchse, A verfehlt die Vorgaben für Kapazität und Datenrate.",
        lernfelder: ["lf02"],
        themen: ["massenspeicher", "schnittstellen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q029",
        frage: "Welches Paket ergänzt den vorhandenen Arbeitsplatz vollständig, ohne ein bereits nutzbares Gerät zu ersetzen?",
        beispiel: {
            titel: "Ausgabeschalter",
            felder: [
                ["Vorhanden", "Monitor ohne Kamera, Tastatur, Maus und A4-Drucker ohne Rollenaufnahme. Audiozubehör fehlt."],
                ["Auftrag", "Videochats mit Mikrofon und Kopfhörern führen und Versandetiketten von der Rolle drucken. Alle nötigen Anschlüsse sind frei."]
            ]
        },
        antworten: [
            {
                text: "Webcam, Standmikrofon und USB-Lesegerät",
                richtig: false
            },
            {
                text: "Webcam, Kopfhörer und Etikettendrucker",
                richtig: false
            },
            {
                text: "USB-Headset, Webcam und Dokumentenscanner",
                richtig: false
            },
            {
                text: "USB-Headset, Webcam und Etikettendrucker",
                richtig: true
            }
        ],
        hinweis: "Das Headset vereint Mikrofon und Kopfhörer, die Webcam liefert das Bild und der Etikettendrucker die geforderten Aufkleber. Ein normales Ausgabefach für A4-Papier deckt den Endlosdruck auf Rollen hier nicht ab.",
        lernfelder: ["lf02"],
        themen: ["kundenanforderungen", "peripherie"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf02q030",
        frage: "Welche Aussagen zur Einführung und zur jährlichen Einsparung stimmen?",
        beispiel: {
            titel: "Energiesparprofil im Schulungsraum",
            felder: [
                ["Bestand", "50 gleichartige PCs mit identischem Stundenplan."],
                ["Messung", "In den täglichen Pausen sinkt die Leistung je PC von 60 W auf 5 W. Das betrifft 4 Stunden an 220 Tagen im Jahr."],
                ["Vorgabe", "Ein gemeinsames Profil vor der Verteilung erproben. Zum Unterrichtsbeginn müssen alle Rechner einsatzbereit sein."]
            ]
        },
        antworten: [
            {
                text: "Ein geprüftes Profil kann auf die 50 gleichartigen PCs verteilt werden.",
                richtig: true
            },
            {
                text: "Pro PC werden in den betroffenen Zeiten 48,4 kWh eingespart.",
                richtig: true
            },
            {
                text: "Für alle 50 PCs sinkt der Jahresverbrauch zusammen um 242 kWh.",
                richtig: false
            },
            {
                text: "Im Pilotbetrieb sollte auch das Aufwachen vor Arbeitsbeginn geprüft werden.",
                richtig: true
            }
        ],
        hinweis: "Die Differenz von 55 W entspricht 0,055 kW. 0,055 × 4 × 220 ergibt 48,4 kWh je PC und 2.420 kWh für 50 PCs. Im Pilotversuch prüfst du, ob die Geräte rechtzeitig wieder einsatzbereit sind.",
        lernfelder: ["lf02"],
        themen: ["energieeffizienz", "installation-konfiguration"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf02q031",
        frage: "Welche Rückfrage entscheidet, ob das angebotene Notebook ohne Zusatzhardware beide Bildschirme wie gewünscht nutzen kann?",
        beispiel: {
            titel: "Büro mit zwei Monitoren",
            felder: [
                ["Bedarf", "Office und Videokonferenzen auf zwei getrennten externen QHD-Anzeigen mit je 60 Hz."],
                ["Schon geprüft", "Programme, Leistung, Budget, Kabel und passende Buchsen. Im Datenblatt steht bisher die maximale Auflösung für einen einzelnen Monitor."]
            ]
        },
        antworten: [
            {
                text: "Wie viel Speicher belegen die Videokonferenzen im Monat?",
                richtig: false
            },
            {
                text: "Wie viele USB-Geräte sind insgesamt am Arbeitsplatz geplant?",
                richtig: false
            },
            {
                text: "Wie viele externe QHD-Anzeigen laufen parallel mit 60 Hz?",
                richtig: true
            },
            {
                text: "Welche maximale Auflösung erreicht ein einzelnes Display?",
                richtig: false
            }
        ],
        hinweis: "Die Einzelauflösung sagt wenig über den gleichzeitigen Betrieb zweier Ausgänge aus. Entscheidend ist, ob das Notebook beide externen Anzeigen parallel im geforderten Modus ansteuert.",
        lernfelder: ["lf02"],
        themen: ["kundenanforderungen", "hardwarekomponenten"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf02q032",
        frage: "Welche Änderung sollte als erste im Vergleichstest geprüft werden?",
        beispiel: {
            titel: "Verzögerungen beim Wechseln von Fenstern",
            felder: [
                ["Messung", "8 GB RAM, davon dauerhaft 95 % belegt. Häufige Auslagerungen beim Wechsel zwischen drei benötigten Programmen."],
                ["Gegenprobe", "Nach dem Schließen eines Programms verschwinden die Verzögerungen. CPU und SSD haben Reserven, 200 GB sind frei."],
                ["Gerät", "16 GB RAM werden unterstützt. Alle drei Programme sollen gleichzeitig nutzbar bleiben."]
            ]
        },
        antworten: [
            {
                text: "Eine SSD mit höherer sequenzieller Leserate einsetzen.",
                richtig: false
            },
            {
                text: "Den Arbeitsspeicher von 8 GB auf 16 GB erweitern.",
                richtig: true
            },
            {
                text: "Eine CPU mit höherer Leistung pro Kern einsetzen.",
                richtig: false
            },
            {
                text: "Den freien Platz auf der System-SSD verdoppeln.",
                richtig: false
            }
        ],
        hinweis: "Der knappe RAM und die häufigen Auslagerungen passen zu den Verzögerungen. Bei der Gegenprobe bleibt die Arbeitslast gleich. Vergleiche danach Antwortzeiten und Auslagerungen. Eine hohe Prozentanzeige allein wäre noch kein ausreichender Nachweis.",
        lernfelder: ["lf02"],
        themen: ["arbeitsspeicher", "hardwarekomponenten"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf02q033",
        frage: "Welche Aussagen erklären, warum nach dem Ausschalten unterschiedliche Datenstände vorliegen?",
        beispiel: {
            titel: "Entwurf im Technikbüro",
            felder: [
                ["SSD", "Die letzte gespeicherte Fassung liegt auf dem Systemlaufwerk."],
                ["HDD", "Eine ältere Kopie liegt im Archiv."],
                ["RAM", "Der neue Entwurf ist ausschließlich im Arbeitsspeicher. Es gibt keine automatische Sicherung und keinen Ruhezustand."]
            ]
        },
        antworten: [
            {
                text: "Der zuletzt gespeicherte Stand bleibt auf der SSD erhalten.",
                richtig: true
            },
            {
                text: "Der neueste Entwurf erscheint beim Start aus dem RAM erneut.",
                richtig: false
            },
            {
                text: "Das Archiv auf der HDD bleibt ohne Strom erhalten.",
                richtig: true
            },
            {
                text: "Der freie Platz auf der SSD sichert den offenen Entwurf mit.",
                richtig: false
            }
        ],
        hinweis: "SSD und HDD behalten die geschriebenen Daten ohne Strom. Normaler RAM verliert seinen Inhalt. Freie Kapazität auf der SSD löst keinen Speichervorgang aus.",
        lernfelder: ["lf02"],
        themen: ["arbeitsspeicher", "massenspeicher"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q034",
        frage: "Welche Belege zusammen weisen nach, dass das geplante Dock die Anforderung erfüllt?",
        beispiel: {
            titel: "Abnahme einer Dockingstation",
            felder: [
                ["Ziel", "Zwei getrennte externe Anzeigen mit je 2.560 × 1.440 Pixeln bei 60 Hz."],
                ["Technik", "Dieses Dock bezieht das Bild ausschließlich über DisplayPort Alt Mode am USB-C-Anschluss. Monitore und Monitorkabel sind geprüft."],
                ["Stand", "Die Ladefunktion ist abgenommen. Geprüft wird die gleichzeitige Bildausgabe."]
            ]
        },
        antworten: [
            {
                text: "Der verwendete USB-C-Port liefert DisplayPort Alt Mode.",
                richtig: true
            },
            {
                text: "Ein einzelner Ausgang erreicht mit nur einem Monitor 4K.",
                richtig: false
            },
            {
                text: "Das Dock unterstützt zwei getrennte QHD-Bilder bei 60 Hz.",
                richtig: true
            },
            {
                text: "Notebook und Kabel sind für diesen Doppelbetrieb freigegeben.",
                richtig: true
            }
        ],
        hinweis: "Für dieses Dock muss der Anschluss Bildsignale liefern. Außerdem müssen Notebook, Kabel und Dock die beiden Anzeigen gleichzeitig im gewünschten Modus unterstützen. Die maximale Auflösung an nur einem Ausgang belegt den Doppelbetrieb nicht.",
        lernfelder: ["lf02"],
        themen: ["schnittstellen", "peripherie", "kundenanforderungen"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf02q035",
        frage: "Welches System ist über fünf Jahre günstiger und wie groß ist der Kostenvorteil?",
        beispiel: {
            titel: "Beschaffung für fünf Jahre",
            felder: [
                ["System A", "650 € Kaufpreis, im Mittel 60 W. Für das vierte und fünfte Jahr fallen jeweils 20 € Support an."],
                ["System B", "720 € Kaufpreis, im Mittel 30 W. Fünf Jahre Support sind enthalten."],
                ["Annahmen", "2.000 Betriebsstunden pro Jahr bei 0,30 €/kWh. Beide erfüllen die Anforderungen. Alle übrigen Kosten sind gleich."]
            ]
        },
        antworten: [
            {
                text: "A spart 70 € je Arbeitsplatz.",
                richtig: false
            },
            {
                text: "B spart 90 € je Arbeitsplatz.",
                richtig: false
            },
            {
                text: "B spart 60 € je Arbeitsplatz.",
                richtig: true
            },
            {
                text: "A spart 20 € je Arbeitsplatz.",
                richtig: false
            }
        ],
        hinweis: "A kostet 650 € + 0,060 kW × 10.000 h × 0,30 €/kWh + 40 € = 870 €. B kostet 720 € + 0,030 kW × 10.000 h × 0,30 €/kWh = 810 €. Der Vorteil von B beträgt 60 € einschließlich Support.",
        lernfelder: ["lf02"],
        themen: ["wirtschaftlichkeit", "energieeffizienz", "kundenanforderungen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf02q036",
        frage: "Wie viele zusätzliche Gerätelizenzen müssen für die vollständige Verteilung beschafft werden?",
        beispiel: {
            titel: "Softwareverteilung",
            felder: [
                ["Bestand", "40 PCs, 32 Beschäftigte, höchstens 20 gleichzeitige Nutzer. Alle PCs benötigen die Software."],
                ["Vertrag", "Eine Lizenz je installiertem Gerät. 12 gültige Gerätelizenzen sind diesen PCs bereits zugeordnet."]
            ]
        },
        antworten: [
            {
                text: "8 zusätzliche Lizenzen",
                richtig: false
            },
            {
                text: "28 zusätzliche Lizenzen",
                richtig: true
            },
            {
                text: "20 zusätzliche Lizenzen",
                richtig: false
            },
            {
                text: "40 zusätzliche Lizenzen",
                richtig: false
            }
        ],
        hinweis: "Bei diesem Modell zählt jede Installation auf einem PC. Von 40 Geräten sind 12 schon abgedeckt. Es fehlen 28 Rechte. Die Zahl der Personen und die höchste parallele Nutzung gehören zu anderen Lizenzmodellen.",
        lernfelder: ["lf02"],
        themen: ["softwarelizenzen", "softwareauswahl"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf02q037",
        frage: "Welche Anpassungen beheben die beiden beschriebenen Probleme am ehesten?",
        beispiel: {
            titel: "Benutzerprobe im Büro",
            felder: [
                ["Beobachtung", "Für die Maus muss der Mitarbeiter über einen Papierstapel greifen. Im mittig ausgerichteten Hauptmonitor spiegelt sich ein Fenster."],
                ["Ziel", "Die entspannte Kopfhaltung beibehalten, den Greifweg verkürzen und Reflexionen verringern."]
            ]
        },
        antworten: [
            {
                text: "Die Maus direkt neben die Tastatur legen.",
                richtig: true
            },
            {
                text: "Die Helligkeit des Monitors auf den Höchstwert setzen.",
                richtig: false
            },
            {
                text: "Den Monitor weiter seitlich am Tisch aufstellen.",
                richtig: false
            },
            {
                text: "Den Monitor frei von Fensterspiegelungen ausrichten.",
                richtig: true
            }
        ],
        hinweis: "Eine nahe Maus verkürzt den Greifweg. Gegen die Spiegelung helfen eine passende Ausrichtung zur Lichtquelle und bei Bedarf ein Blendschutz. Maximale Helligkeit beseitigt die Reflexion nicht.",
        lernfelder: ["lf02"],
        themen: ["ergonomie", "peripherie"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf02q038",
        frage: "Welche Schritte schließen die beiden offenen Abnahmepunkte?",
        beispiel: {
            titel: "Arbeitsplatz in der Schulverwaltung",
            felder: [
                ["Bestätigt", "Betriebssystem, Fachprogramm, Drucker und Treiber sind eingerichtet und dokumentiert. Ein Testdruck als Administrator war erfolgreich."],
                ["Änderung", "Das Scanprofil schreibt seit heute in einen neuen Teamordner. Die Änderung fehlt im Protokoll."],
                ["Abnahme", "Eine Sachbearbeiterin muss aus der Fachanwendung scannen und die Datei mit ihrem normalen Konto im Teamordner öffnen können."]
            ]
        },
        antworten: [
            {
                text: "Einen Scan als Administrator im lokalen Profil speichern.",
                richtig: false
            },
            {
                text: "Den kompletten Scanablauf mit dem Benutzerkonto prüfen.",
                richtig: true
            },
            {
                text: "Den Zugriff auf den Zielordner als Administrator prüfen.",
                richtig: false
            },
            {
                text: "Das Ergebnis und die abweichende Scan-Konfiguration festhalten.",
                richtig: true
            }
        ],
        hinweis: "Der Test mit dem vorgesehenen Konto prüft den Weg vom Scanner bis zur Ablage. Das Protokoll muss die Abweichung und das Ergebnis nachvollziehbar machen. Ein Test mit Administratorrechten kann fehlende Rechte der Sachbearbeiterin verdecken. Eine lokale Datei sagt nichts über den Teamordner aus.",
        lernfelder: ["lf02"],
        themen: ["installation-konfiguration", "dokumentation-uebergabe", "betriebssysteme", "peripherie"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    }
];
