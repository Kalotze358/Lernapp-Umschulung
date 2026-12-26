const lf01Fragen = [
    {
        id: "lf001",
        frage: "Welche Zuordnungen treffen jeweils den Schwerpunkt des Ziels?",
        beispiel: {
            titel: "Jahresplanung · IT-Systemhaus",
            felder: [
                ["Auftrag", "Ordne die Ziele nach der jeweils gemessenen Größe ein. Die Leitung bewertet Kosten, Arbeitsbelastung und Ressourcenverbrauch getrennt."]
            ]
        },
        antworten: [
            {
                text: "Kosten je Auftrag senken · wirtschaftliches Ziel",
                richtig: true
            },
            {
                text: "Überstunden im Team abbauen · soziales Ziel",
                richtig: true
            },
            {
                text: "Gewinn je Auftrag steigern · soziales Ziel",
                richtig: false
            },
            {
                text: "Strombedarf je Gerät senken · ökologisches Ziel",
                richtig: true
            }
        ],
        hinweis: "Kosten und Gewinn betreffen die Wirtschaftlichkeit, die Überstunden die Arbeitsbedingungen. Der Strombedarf misst hier den Ressourcenverbrauch. Weniger Strom kann zusätzlich Kosten sparen.",
        lernfelder: ["lf01"],
        themen: ["unternehmensziele"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf002",
        frage: "Welche Information über den neuen Schulauftrag findest du im Plan der Aufbauorganisation?",
        beispiel: {
            titel: "Einstieg ins Praktikum",
            felder: [
                ["Unterlagen", "Die Betreuung zeigt dir einen Stellenplan mit Leitungsfunktionen und einen Ablaufplan für die Einrichtung der Schul-PCs."]
            ]
        },
        antworten: [
            {
                text: "Wann die Technik den ersten Schul-PC einrichtet",
                richtig: false
            },
            {
                text: "Wie lange der Einkauf für die Bestellung braucht",
                richtig: false
            },
            {
                text: "Wer die fachliche Leitung des Serviceteams hat",
                richtig: true
            },
            {
                text: "Wann das Serviceteam den Auftrag weiterreicht",
                richtig: false
            }
        ],
        hinweis: "Die Aufbauorganisation beschreibt Stellen, Zuständigkeiten und Leitungsbeziehungen. Termine, Bearbeitungsdauer und Reihenfolge stehen in der Ablaufplanung.",
        lernfelder: ["lf01"],
        themen: ["aufbauorganisation"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf003",
        frage: "Welcher Ablauf hält alle vereinbarten Abhängigkeiten ein?",
        beispiel: {
            titel: "Arbeitsauftrag · Zehn Schul-PCs",
            felder: [
                ["Werkstatt", "Vor dem Einrichten prüft das Team die angelieferten Geräte auf Schäden. Ausgeliefert werden nur fertig eingerichtete PCs."],
                ["Schule", "Die Schule nimmt die Geräte nach der Lieferung vor Ort ab."]
            ]
        },
        antworten: [
            {
                text: "Prüfen → Ausliefern → Einrichten → Abnehmen",
                richtig: false
            },
            {
                text: "Prüfen → Einrichten → Ausliefern → Abnehmen",
                richtig: true
            },
            {
                text: "Einrichten → Prüfen → Ausliefern → Abnehmen",
                richtig: false
            },
            {
                text: "Prüfen → Einrichten → Abnehmen → Ausliefern",
                richtig: false
            }
        ],
        hinweis: "Der Wareneingang muss vor der Einrichtung geprüft sein. Erst danach gehen die fertig eingerichteten Geräte an die Schule. Dort findet die Abnahme statt.",
        lernfelder: ["lf01"],
        themen: ["ablauforganisation"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf004",
        frage: "Welche Einzahlungen erfüllen beide Kapitalvorgaben für die Anmeldung dieser GmbH?",
        beispiel: {
            titel: "Gründungsbeispiel · Reine Bargründung in Deutschland",
            felder: [
                ["Geschäftsanteile", "A übernimmt 16.000 €, B übernimmt 9.000 €. Beide haben je einen Anteil."],
                ["Prüfregel", "Vor der Anmeldung mindestens ein Viertel jedes Anteils und zusammen mindestens 12.500 € einzahlen. Prüfe nur diese beiden Bedingungen."]
            ]
        },
        antworten: [
            {
                text: "A zahlt 10.250 €, B zahlt 2.250 €",
                richtig: true
            },
            {
                text: "A zahlt 11.000 €, B zahlt 1.500 €",
                richtig: false
            },
            {
                text: "A zahlt 4.000 €, B zahlt 8.500 €",
                richtig: true
            },
            {
                text: "A zahlt 8.750 €, B zahlt 3.500 €",
                richtig: false
            }
        ],
        hinweis: "A muss mindestens 4.000 € und B mindestens 2.250 € einzahlen. Zusätzlich sind insgesamt mindestens 12.500 € nötig. Bei 11.000 € und 1.500 € fehlt der Mindestanteil von B. Bei 8.750 € und 3.500 € fehlen insgesamt 250 €.",
        lernfelder: ["lf01"],
        themen: ["rechtsformen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf005",
        frage: "Welche Anliegen stammen von externen Interessengruppen des Systemhauses?",
        beispiel: {
            titel: "Auftragsrunde · Schul-PCs",
            felder: [
                ["Beteiligte", "Das Systemhaus kauft bei einem Großhändler ein und liefert an die Schule. Es betreibt ein eigenes Lager."]
            ]
        },
        antworten: [
            {
                text: "Die Schule möchte einen festen Liefertermin.",
                richtig: true
            },
            {
                text: "Das Lagerteam möchte eine zweite Schichtkraft.",
                richtig: false
            },
            {
                text: "Die Geschäftsführung möchte weniger Rückfragen.",
                richtig: false
            },
            {
                text: "Der Großhändler möchte frühere Bestellungen.",
                richtig: true
            }
        ],
        hinweis: "Die Schule ist Kundin und der Großhändler ist Lieferant. Beide haben ein Interesse am Auftrag und gehören anderen Organisationen an. Lagerteam und Geschäftsführung gehören zum Systemhaus.",
        lernfelder: ["lf01"],
        themen: ["interessengruppen"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf006",
        frage: "Wie hoch ist die Bruttowertschöpfung des Systemhauses in diesem vereinfachten Auftrag?",
        beispiel: {
            titel: "Schulauftrag · Fertig eingerichtete Geräte",
            felder: [
                ["Produktionswert", "8.000 € für die erbrachte Gesamtleistung"],
                ["Vorleistungen", "4.800 € für eingekaufte Komponenten und externe Leistungen"],
                ["Eigene Arbeit", "2.000 € Lohnkosten im Systemhaus"]
            ]
        },
        antworten: [
            {
                text: "1.200 €",
                richtig: false
            },
            {
                text: "4.800 €",
                richtig: false
            },
            {
                text: "3.200 €",
                richtig: true
            },
            {
                text: "8.000 €",
                richtig: false
            }
        ],
        hinweis: "Vom Produktionswert ziehst du nur die eingekauften Vorleistungen ab. 8.000 € − 4.800 € ergeben 3.200 €. Die eigenen Löhne sind Teil der Wertschöpfung. Wer sie ebenfalls abzieht, berechnet eine andere Größe.",
        lernfelder: ["lf01"],
        themen: ["wertschoepfung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf007",
        frage: "Welche Rückmeldung darfst du der Schule im Praktikum selbst geben?",
        beispiel: {
            titel: "Telefonat · Zusätzlicher Arbeitsplatz",
            felder: [
                ["Dein Auftrag", "Anfragen erfassen und den Eingang bestätigen"],
                ["Vertrieb", "Preise, Aufträge und Liefertermine verbindlich zusagen"]
            ]
        },
        antworten: [
            {
                text: "„Ich bestätige die Lieferung für Freitag.“",
                richtig: false
            },
            {
                text: "„Ich gebe den Zusatzauftrag heute frei.“",
                richtig: false
            },
            {
                text: "„Ich sichere Ihnen den bisherigen Preis zu.“",
                richtig: false
            },
            {
                text: "„Ich bestätige den Eingang Ihrer Anfrage.“",
                richtig: true
            }
        ],
        hinweis: "Du darfst die Anfrage aufnehmen und den Eingang bestätigen. Ein gewünschter Termin ist noch keine Zusage. Verbindliche Aussagen über Preis, Auftrag und Lieferung liegen hier beim Vertrieb.",
        lernfelder: ["lf01"],
        themen: ["eigene-rolle"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf008",
        frage: "Welche Aussagen kannst du beim Rückruf als gesicherte Information weitergeben?",
        beispiel: {
            titel: "Ticket · Drucker im Sekretariat",
            felder: [
                ["09:10 Uhr", "Technik hat übernommen. Ursache und Reparaturdauer sind offen."],
                ["Vereinbarung", "Rückmeldung bis 10:00 Uhr, auch wenn die Untersuchung noch läuft"]
            ]
        },
        antworten: [
            {
                text: "„Die Technik hat die Meldung um 09:10 Uhr übernommen.“",
                richtig: true
            },
            {
                text: "„Der Austausch des Druckers ist für 10:00 Uhr angesetzt.“",
                richtig: false
            },
            {
                text: "„Wir melden uns spätestens um 10:00 Uhr wieder.“",
                richtig: true
            },
            {
                text: "„Ein Defekt am Drucker hat die Störung verursacht.“",
                richtig: false
            }
        ],
        hinweis: "Die Übernahme und der nächste Kontakt sind dokumentiert. Ein Rückruftermin ist keine Zusage für einen Austausch. Für die Ursache liegt noch kein Befund vor.",
        lernfelder: ["lf01"],
        themen: ["kommunikation"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf009",
        frage: "Welche Messgrößen belegen jeweils das genannte Nachhaltigkeitsziel?",
        beispiel: {
            titel: "Nachhaltigkeitsbericht · Vereinbarte Ziele",
            felder: [
                ["Umwelt", "Weniger Strom pro Arbeitsplatz verbrauchen"],
                ["Team", "Die Mehrarbeit pro Person verringern"],
                ["Betrieb", "Die laufenden Kosten pro Arbeitsplatz senken"]
            ]
        },
        antworten: [
            {
                text: "Ökologisch · Stromverbrauch je Arbeitsplatz in kWh",
                richtig: true
            },
            {
                text: "Sozial · Überstunden pro Person im Rolloutteam",
                richtig: true
            },
            {
                text: "Wirtschaftlich · Zahl der reparierten Geräte pro Monat",
                richtig: false
            },
            {
                text: "Wirtschaftlich · Betriebskosten je Arbeitsplatz in Euro",
                richtig: true
            }
        ],
        hinweis: "Stromverbrauch, Überstunden und Betriebskosten passen direkt zu den drei vereinbarten Zielen. Die Zahl der Reparaturen kann die Kosten beeinflussen. Sie zeigt für sich allein keine Kostensenkung.",
        lernfelder: ["lf01"],
        themen: ["nachhaltigkeit"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf010",
        frage: "Welches Angebot erfüllt die Pflichtbedingungen und verwendet dabei die meisten vorhandenen Geräte weiter?",
        beispiel: {
            titel: "Beschaffung · Zehn Schul-PCs",
            felder: [
                ["Pflicht", "Höchstens 2.000 € Gesamtkosten und mindestens drei Jahre zugesicherte Softwarepflege für alle zehn Geräte"],
                ["Auswahl", "Bei gleicher Funktion möglichst viele vorhandene Geräte weiterverwenden"]
            ]
        },
        antworten: [
            {
                text: "A · 8 Geräte weiterverwenden, 1.900 €, 36 Monate Pflege",
                richtig: true
            },
            {
                text: "B · 9 Geräte weiterverwenden, 2.100 €, 36 Monate Pflege",
                richtig: false
            },
            {
                text: "C · 10 Geräte weiterverwenden, 1.800 €, 24 Monate Pflege",
                richtig: false
            },
            {
                text: "D · 7 Geräte weiterverwenden, 1.700 €, 48 Monate Pflege",
                richtig: false
            }
        ],
        hinweis: "B scheitert am Budget und C an der Pflegezeit. A und D erfüllen beide Pflichtbedingungen. Mit A kann die Schule ein Gerät mehr weiterverwenden als mit D.",
        lernfelder: ["lf01"],
        themen: ["nachhaltigkeit"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf011",
        frage: "Welche Tätigkeiten gehören bei diesem Pilotversuch zur Phase „Check“ im PDCA-Zyklus?",
        beispiel: {
            titel: "Qualitätsrunde · Fehlende Raumnummern",
            felder: [
                ["Ausgangslage", "Im Helpdesk fehlt häufig der Raum im Ticket. Die Zielquote ist festgelegt, eine neue Maske wurde eine Woche lang getestet."],
                ["Aufgabe", "Die Leitung möchte wissen, ob der Versuch das Ziel erreicht hat."]
            ]
        },
        antworten: [
            {
                text: "Das neue Pflichtfeld in der Testmaske einrichten.",
                richtig: false
            },
            {
                text: "Den Anteil unvollständiger Tickets nach dem Test berechnen.",
                richtig: true
            },
            {
                text: "Den gemessenen Anteil mit der Zielquote vergleichen.",
                richtig: true
            },
            {
                text: "Die geprüfte Maske als neuen Standard einführen.",
                richtig: false
            }
        ],
        hinweis: "In der Prüfphase misst das Team die Wirkung und vergleicht sie mit dem Ziel. Die Einrichtung gehört zur Erprobung. Über die Übernahme als Standard entscheidet das Team nach der Auswertung.",
        lernfelder: ["lf01"],
        themen: ["qualitaet"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf012",
        frage: "Welche Änderung betrifft ausschließlich die Aufbauorganisation?",
        beispiel: {
            titel: "Umorganisation · Systemhaus",
            felder: [
                ["Entscheidung", "Die Geschäftsführung trennt Änderungen am Stellengefüge von Änderungen am Bestellablauf."]
            ]
        },
        antworten: [
            {
                text: "Das Lager meldet Fehlmengen vor dem Verpacken.",
                richtig: false
            },
            {
                text: "Der Vertrieb prüft Aufträge künftig zweimal täglich.",
                richtig: false
            },
            {
                text: "Das Lager untersteht künftig der Technikleitung.",
                richtig: true
            },
            {
                text: "Die Technik testet die Geräte vor der Auslieferung.",
                richtig: false
            }
        ],
        hinweis: "Die neue Berichtslinie ändert die organisatorische Zuordnung des Lagers. Die anderen Vorschläge verändern Zeitpunkt, Häufigkeit oder Reihenfolge von Tätigkeiten.",
        lernfelder: ["lf01"],
        themen: ["aufbauorganisation", "ablauforganisation"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf01q013",
        frage: "An wen berichtest du laut Organigramm unmittelbar, wenn du im Helpdesk eingesetzt bist?",
        beispiel: {
            titel: "Organigramm · Direkte Unterstellung",
            felder: [
                ["Geschäftsführung", "Leitet Vertrieb und Technik."],
                ["Technikleitung", "Leitet die Verantwortlichen für Helpdesk und Werkstatt."],
                ["Helpdeskleitung", "Führt das Helpdeskteam einschließlich der Praktikumsplätze."]
            ]
        },
        antworten: [
            {
                text: "An die Leitung der Werkstatt",
                richtig: false
            },
            {
                text: "An die Leitung des Helpdesks",
                richtig: true
            },
            {
                text: "An die Leitung der Technik",
                richtig: false
            },
            {
                text: "An die Geschäftsführung",
                richtig: false
            }
        ],
        hinweis: "Du berichtest direkt an die Helpdeskleitung. Die Technikleitung ist eine Ebene darüber angesiedelt. Die Werkstatt steht neben dem Helpdesk.",
        lernfelder: ["lf01"],
        themen: ["organigramm", "aufbauorganisation"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf01q014",
        frage: "Welche Aussagen folgen aus den eingezeichneten Berichtslinien?",
        beispiel: {
            titel: "Auszug aus dem Organigramm · Links steht die übergeordnete Stelle",
            text: "Geschäftsführung → Vertrieb, Technik\nVertrieb → Einkauf\nTechnik → Helpdesk, Werkstatt"
        },
        antworten: [
            {
                text: "Helpdesk und Werkstatt sind auf derselben Ebene angesiedelt.",
                richtig: true
            },
            {
                text: "Die Werkstatt ist der Leitung des Helpdesks unterstellt.",
                richtig: false
            },
            {
                text: "Vertrieb und Technik berichten an die Geschäftsführung.",
                richtig: true
            },
            {
                text: "Der Einkauf berichtet unmittelbar an die Geschäftsführung.",
                richtig: false
            }
        ],
        hinweis: "Die erste Ebene unter der Geschäftsführung besteht aus Vertrieb und Technik. Einkauf gehört zum Vertrieb. Helpdesk und Werkstatt sind der Technik direkt zugeordnet.",
        lernfelder: ["lf01"],
        themen: ["organigramm"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf01q015",
        frage: "Welches Zielpaar steht unter diesen Bedingungen in einem direkten Konflikt?",
        beispiel: {
            titel: "Tagesplanung · Einrichtungsteam",
            felder: [
                ["Verfügbar", "12 Personenstunden ohne Mehrarbeit. Die Zeitangaben für Einrichtung, Tests und Schulung zählen getrennt."],
                ["Bedarf", "Einrichtung je PC 1 Personenstunde, Schulung 3 Personenstunden, zusätzliche Tests 2 Personenstunden"]
            ]
        },
        antworten: [
            {
                text: "Alle zehn PCs heute fertigstellen und die Schulung heute durchführen.",
                richtig: true
            },
            {
                text: "Acht PCs heute fertigstellen und die Schulung heute durchführen.",
                richtig: false
            },
            {
                text: "Alle zehn PCs heute fertigstellen und zwei Stunden für Tests nutzen.",
                richtig: false
            },
            {
                text: "Acht PCs heute fertigstellen und zwei Personenstunden als Reserve lassen.",
                richtig: false
            }
        ],
        hinweis: "Zehn PCs beanspruchen zehn Personenstunden. Zusammen mit der dreistündigen Schulung wären es 13 Stunden bei nur 12 verfügbaren. Acht PCs und Schulung benötigen 11 Stunden. Zehn PCs und Tests passen genau.",
        lernfelder: ["lf01"],
        themen: ["zielkonflikte", "unternehmensziele"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf01q016",
        frage: "Welche Entscheidung erfüllt das Umweltziel, verfehlt aber das Terminziel?",
        beispiel: {
            titel: "Auslieferung · Zwei Klassenräume",
            felder: [
                ["Umweltziel", "Beide Räume mit einer gemeinsamen Fahrt beliefern."],
                ["Terminziel", "Die Lieferung bis spätestens Freitag abschließen. Montag ist der nächste Werktag danach."]
            ]
        },
        antworten: [
            {
                text: "Zwei Fahrten mit Abschluss am Freitag",
                richtig: false
            },
            {
                text: "Eine Fahrt mit Abschluss am Freitag",
                richtig: false
            },
            {
                text: "Zwei Fahrten mit Abschluss am Montag",
                richtig: false
            },
            {
                text: "Eine Fahrt mit Abschluss am Montag",
                richtig: true
            }
        ],
        hinweis: "Eine gebündelte Fahrt erfüllt hier das Ziel, die Transportwege zu reduzieren. Der Montag liegt nach der Freitagsfrist. Zwei Fahrten am Freitag wären der umgekehrte Zielkonflikt.",
        lernfelder: ["lf01"],
        themen: ["zielkonflikte", "nachhaltigkeit"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf01q017",
        frage: "Wann ist der vereinbarte Geschäftsprozess aus Sicht der Schule abgeschlossen?",
        beispiel: {
            titel: "Prozessgrenze · Auftrag der Schule",
            felder: [
                ["Start", "Die Schule bestellt zehn Arbeitsplätze."],
                ["Vereinbartes Ergebnis", "Alle zehn Plätze sind eingerichtet und die Schule hat die erfolgreiche Nutzung vor Ort bestätigt."]
            ]
        },
        antworten: [
            {
                text: "Wenn das Lager den letzten PC ausgebucht hat",
                richtig: false
            },
            {
                text: "Wenn die Technik die Geräte fertig eingerichtet hat",
                richtig: false
            },
            {
                text: "Wenn die Schule die Einsatzbereitschaft bestätigt hat",
                richtig: true
            },
            {
                text: "Wenn der Vertrieb den Liefertermin eingetragen hat",
                richtig: false
            }
        ],
        hinweis: "Der vereinbarte Endpunkt ist die Bestätigung der Schule. Beschaffung, Einrichtung und Lieferung sind notwendige Zwischenschritte. Der Nutzen für die Schule entsteht durch einsatzbereite Arbeitsplätze.",
        lernfelder: ["lf01"],
        themen: ["geschaeftsprozesse", "wertschoepfung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf01q018",
        frage: "Welche Zuordnungen passen zu den Grenzen dieses Helpdesk-Prozesses?",
        beispiel: {
            titel: "Prozessblatt · Drucken wieder ermöglichen",
            felder: [
                ["Ablauf", "Eine Schule meldet den ausgefallenen Drucker mit Raum und Fehlerbild. Der Helpdesk übergibt den Fall an die Technik. Der Vorgang endet mit dem von der Schule bestätigten Testdruck."]
            ]
        },
        antworten: [
            {
                text: "Auslöser · Die Schule meldet die Störung.",
                richtig: true
            },
            {
                text: "Ergebnis · Das Ticket liegt bei der Technik.",
                richtig: false
            },
            {
                text: "Eingabe · Raumnummer und Beschreibung der Störung.",
                richtig: true
            },
            {
                text: "Ergebnis · Die Schule bestätigt den erfolgreichen Testdruck.",
                richtig: true
            }
        ],
        hinweis: "Die Meldung stößt den Ablauf an und enthält die erforderlichen Angaben. Die Übergabe an die Technik ist ein interner Schritt. Der bestätigte Ausdruck belegt das vereinbarte Ergebnis.",
        lernfelder: ["lf01"],
        themen: ["geschaeftsprozesse"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q019",
        frage: "Welche Tätigkeit erfüllt hier die vereinbarte Hauptpflicht des angestellten Technikers?",
        beispiel: {
            titel: "Arbeitsverhältnis · Angestellter Techniker in Deutschland",
            felder: [
                ["Vereinbarte Aufgabe", "Schul-PCs installieren und die Ergebnisse des Funktionstests dokumentieren."],
                ["Zuständigkeiten", "Die Teamleitung plant die Einsätze. Die Schulleitung nimmt die Geräte ab."]
            ]
        },
        antworten: [
            {
                text: "Den Einsatzplan für das gesamte Team genehmigen",
                richtig: false
            },
            {
                text: "Die bestellten PCs einrichten und den Test festhalten",
                richtig: true
            },
            {
                text: "Die Vergütung des Montageteams zur Auszahlung anweisen",
                richtig: false
            },
            {
                text: "Die Abnahme für die Schulleitung unterschreiben",
                richtig: false
            }
        ],
        hinweis: "Nach § 611a BGB schuldet der Arbeitnehmer die vereinbarte Arbeitsleistung. Im Beispiel sind das Einrichtung und Testprotokoll. Die Vergütung schuldet der Arbeitgeber. Die Schule entscheidet über ihre Abnahme.",
        lernfelder: ["lf01"],
        themen: ["rechte-pflichten"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf01q020",
        frage: "Welche Punkte muss das Systemhaus als Arbeitgeber in diesem Fall sicherstellen?",
        beispiel: {
            titel: "Arbeitsverhältnis · Neue Arbeitsmittel in Deutschland",
            felder: [
                ["Einsatz", "Angestellte des Systemhauses nutzen morgen erstmals einen neuen Transportlift. Die nötige Unterweisung steht noch aus."],
                ["Termine", "Die nächste jährliche Teamsitzung ist in sechs Wochen. Die reguläre Monatsvergütung wird diese Woche fällig."]
            ]
        },
        antworten: [
            {
                text: "Die vereinbarte Vergütung für die geleistete Arbeit zahlen.",
                richtig: true
            },
            {
                text: "Vor dem ersten Einsatz die passende Sicherheitsunterweisung durchführen.",
                richtig: true
            },
            {
                text: "Die Einweisung auf die nächste jährliche Teamsitzung verschieben.",
                richtig: false
            },
            {
                text: "Die Sicherheitsunterweisung während der Arbeitszeit ermöglichen.",
                richtig: true
            }
        ],
        hinweis: "Die Vergütung folgt aus § 611a Abs. 2 BGB. Bei neuen Arbeitsmitteln verlangt § 12 ArbSchG eine angemessene, tätigkeitsbezogene Unterweisung vor Aufnahme der Tätigkeit und während der Arbeitszeit. Die nächste Teamsitzung wäre hier zu spät.",
        lernfelder: ["lf01"],
        themen: ["rechte-pflichten"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q021",
        frage: "Welche Finanzierungspläne erfüllen die genannten Einlagebedingungen für diese UG und decken den ersten Einkauf?",
        beispiel: {
            titel: "Gründungsbeispiel · UG (haftungsbeschränkt) in Deutschland",
            felder: [
                ["Stammkapital", "6.000 €. Vor der Anmeldung vollständig in Geld einzuzahlen. Sacheinlagen sind ausgeschlossen."],
                ["Einkauf", "Nach der Eintragung steht ausschließlich das eingezahlte Geld für den ersten Einkauf zur Verfügung. Weitere Kosten bleiben im Beispiel außen vor."]
            ]
        },
        antworten: [
            {
                text: "A · 6.000 € Geldeinlage, Einkauf für 5.800 €",
                richtig: true
            },
            {
                text: "B · 5.500 € in Geld und 500 € in Geräten, Einkauf für 5.000 €",
                richtig: false
            },
            {
                text: "C · 6.000 € Geldeinlage, Einkauf für 6.200 €",
                richtig: false
            },
            {
                text: "D · 6.000 € Geldeinlage, Einkauf für 6.000 €",
                richtig: true
            }
        ],
        hinweis: "Die UG braucht hier vor der Anmeldung die vollen 6.000 € in Geld. Die Geräte bei B sind als Sacheinlage ausgeschlossen. Bei C fehlen für den Einkauf 200 €. D reicht genau, lässt aber keine Reserve.",
        lernfelder: ["lf01"],
        themen: ["rechtsformen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q022",
        frage: "Welche Einschätzung trennt die beiden Forderungen rechtlich zutreffend?",
        beispiel: {
            titel: "Haftungsfall · Eingetragene GmbH in Deutschland",
            felder: [
                ["Gesellschaft", "25.000 € Stammkapital, vollständig eingezahlt. Die GmbH schuldet dem Lieferanten 8.000 € und der Bank 40.000 €."],
                ["Zusatzvereinbarung", "Eine Gesellschafterin hat ausschließlich für den Bankkredit wirksam persönlich gebürgt. Weitere persönliche Haftungsgründe bestehen im Fall nicht."]
            ]
        },
        antworten: [
            {
                text: "Die Bürgschaft sichert den Kredit und die offene Lieferantenrechnung.",
                richtig: false
            },
            {
                text: "Die persönliche Haftung für beide Schulden endet bei 25.000 €.",
                richtig: false
            },
            {
                text: "Für den Bankkredit besteht eine zusätzliche persönliche Verpflichtung.",
                richtig: true
            },
            {
                text: "Für die Lieferantenrechnung haftet die Gründerin wegen ihrer Beteiligung.",
                richtig: false
            }
        ],
        hinweis: "Für Gesellschaftsschulden haftet grundsätzlich das Vermögen der eingetragenen GmbH. Die wirksame persönliche Bürgschaft begründet daneben eine eigene Verpflichtung gegenüber der Bank. Sie erfasst hier keine Lieferantenrechnung. Das Stammkapital ist keine allgemeine Haftungsobergrenze.",
        lernfelder: ["lf01"],
        themen: ["rechtsformen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf01q023",
        frage: "Welche Interessen hat das Projektteam im Gesprächsprotokoll richtig zugeordnet?",
        beispiel: {
            titel: "Terminrunde · Aussagen der Beteiligten",
            felder: [
                ["Schule", "„Von 8 bis 13 Uhr müssen die Räume für den Unterricht frei bleiben.“"],
                ["Serviceteam", "„Wir wollen kurzfristige Abenddienste vermeiden.“"],
                ["Lieferant", "„Bitte sagt uns bis Mittwoch verbindlich, wie viele Geräte ihr braucht.“"]
            ]
        },
        antworten: [
            {
                text: "Schule · Unterricht ohne Unterbrechung fortsetzen",
                richtig: true
            },
            {
                text: "Lieferant · Keine zusätzlichen Abenddienste übernehmen",
                richtig: false
            },
            {
                text: "Serviceteam · Den Feierabend verlässlich planen können",
                richtig: true
            },
            {
                text: "Schule · Eine verbindliche Bestellmenge bis Mittwoch erhalten",
                richtig: false
            }
        ],
        hinweis: "Die Schule möchte Störungen im Unterricht vermeiden. Dem Serviceteam geht es um verlässliche Einsatzzeiten. Die feste Bestellmenge benötigt der Lieferant für seine Planung.",
        lernfelder: ["lf01"],
        themen: ["interessengruppen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q024",
        frage: "Welches Angebot berücksichtigt alle drei Interessen gleichzeitig?",
        beispiel: {
            titel: "Verhandlung · Einrichtung von zehn PCs",
            felder: [
                ["Schule", "Höchstens 2.400 € für den Auftrag"],
                ["Serviceteam", "Keine Abenddienste"],
                ["Geschäftsführung", "Mindestens 300 € Überschuss aus Preis abzüglich aller Auftragskosten"]
            ]
        },
        antworten: [
            {
                text: "A · Preis 2.350 €, Kosten 2.100 €, kein Abenddienst",
                richtig: false
            },
            {
                text: "B · Preis 2.400 €, Kosten 2.100 €, kein Abenddienst",
                richtig: true
            },
            {
                text: "C · Preis 2.300 €, Kosten 1.950 €, ein Abenddienst",
                richtig: false
            },
            {
                text: "D · Preis 2.450 €, Kosten 2.100 €, kein Abenddienst",
                richtig: false
            }
        ],
        hinweis: "Bei B bleiben 2.400 € − 2.100 € = 300 €. Preisgrenze und Arbeitszeitwunsch passen ebenfalls. A bringt nur 250 €, C braucht einen Abenddienst und D liegt über dem Budget der Schule.",
        lernfelder: ["lf01"],
        themen: ["interessengruppen", "zielkonflikte"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf01q025",
        frage: "Welche Schritte kannst du nach dem vereinbarten Praktikumsplan selbst übernehmen?",
        beispiel: {
            titel: "Praktikum · Druckerprojekt",
            felder: [
                ["Dein Aufgabenbereich", "Tickets aufnehmen, am Übungsdrucker testen und der Betreuung das Ergebnis melden."],
                ["Fachkraft", "Änderungen an produktiven Systemen genehmigen und durchführen."]
            ]
        },
        antworten: [
            {
                text: "Die gemeldete Störung mit der Raumnummer erfassen.",
                richtig: true
            },
            {
                text: "Die Änderung am produktiven Druckserver freigeben.",
                richtig: false
            },
            {
                text: "Eine Testseite am freigegebenen Übungsgerät drucken.",
                richtig: true
            },
            {
                text: "Das Testergebnis der betreuenden Fachkraft übergeben.",
                richtig: true
            }
        ],
        hinweis: "Erfassung, Test am Übungsgerät und Dokumentation sind freigegeben. Die Verantwortung für eine produktive Änderung bleibt bei der Fachkraft. Auch ein erfolgreicher Übungstest erweitert deine Befugnisse nicht.",
        lernfelder: ["lf01"],
        themen: ["eigene-rolle"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q026",
        frage: "Was ist der nächste Schritt nach der erfolglosen Vorprüfung?",
        beispiel: {
            titel: "Praktikum · Störung vor Unterrichtsbeginn",
            felder: [
                ["Befund", "Der Test ist dokumentiert. Die Behebung erfordert eine Änderung außerhalb deiner Befugnisse."],
                ["Eskalationsregel", "Droht in der nächsten Stunde Unterrichtsausfall, sofort den technischen Bereitschaftsdienst einschalten. Sonst übernimmt die Betreuung."],
                ["Lage", "Ohne Behebung fällt der Unterricht in 30 Minuten aus. Die Betreuung ist in zwei Stunden zurück."]
            ]
        },
        antworten: [
            {
                text: "Den Vorgang der Betreuung zur Entscheidung bei ihrer Rückkehr vorlegen.",
                richtig: false
            },
            {
                text: "Den Vorgang zur Beschaffung eines Ersatzgeräts an den Einkauf geben.",
                richtig: false
            },
            {
                text: "Den Befund mit der Frist an den zuständigen Bereitschaftsdienst geben.",
                richtig: true
            },
            {
                text: "Den Vorgang bis zur Bestätigung des Unterrichtsausfalls offenhalten.",
                richtig: false
            }
        ],
        hinweis: "Die Frist ist kürzer als die Wartezeit bis zur Rückkehr der Betreuung. Der Bereitschaftsdienst kann rechtzeitig über den Eingriff entscheiden. Gib Befund, Auswirkung und Frist weiter und halte die Übergabe im Ticket fest.",
        lernfelder: ["lf01"],
        themen: ["eigene-rolle"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf01q027",
        frage: "Welche Angaben fehlen noch für eine vollständige Schichtübergabe?",
        beispiel: {
            titel: "Übergabeprotokoll · Spätschicht",
            felder: [
                ["Pflichtangaben", "Gerät und Ort, letzter Test mit Ergebnis, zuständige Person und Zeitpunkt der nächsten Kundeninformation"],
                ["Bisheriger Eintrag", "„Drucker D04, Raum 12. Testdruck um 14:15 Uhr ohne Ausgabe.“"]
            ]
        },
        antworten: [
            {
                text: "Wer die weitere Bearbeitung verbindlich übernimmt",
                richtig: true
            },
            {
                text: "Welches Gerät in welchem Raum betroffen ist",
                richtig: false
            },
            {
                text: "Wie der zuletzt ausgeführte Test ausgegangen ist",
                richtig: false
            },
            {
                text: "Bis wann die Schule die nächste Rückmeldung erhält",
                richtig: true
            }
        ],
        hinweis: "Gerät, Ort und Testergebnis sind dokumentiert. Die nächste Schicht muss noch wissen, wer den offenen Fall übernimmt und welche Rückmeldefrist gegenüber der Schule gilt.",
        lernfelder: ["lf01"],
        themen: ["kommunikation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q028",
        frage: "Welche Mitteilung kann das Sekretariat direkt für seine Arbeitsplanung nutzen?",
        beispiel: {
            titel: "Kundeninformation · Druckerumstellung",
            felder: [
                ["Wartung", "Freitag von 14 bis 15 Uhr. In dieser Zeit ist im Sekretariat kein Ausdruck möglich."],
                ["Bedarf", "Die Klassenlisten werden um 14:30 Uhr auf Papier benötigt. Die Mitteilung soll Ausfallzeit, Auswirkung und Vorbereitung nennen."]
            ]
        },
        antworten: [
            {
                text: "„Am Freitag von 14 bis 15 Uhr werden die Warteschlangen des Druckservers umgestellt. Die Technik ist informiert.“",
                richtig: false
            },
            {
                text: "„Am Freitag von 14 bis 15 Uhr können Sie nicht drucken. Öffnen Sie Ihre Unterlagen nach dem Termin erneut.“",
                richtig: false
            },
            {
                text: "„Bitte drucken Sie die Klassenlisten am Freitag vor 14 Uhr. Die Technik erprobt danach die neue Druckerzuordnung.“",
                richtig: false
            },
            {
                text: "„Am Freitag von 14 bis 15 Uhr können Sie nicht drucken. Bitte drucken Sie die Klassenlisten vorher aus.“",
                richtig: true
            }
        ],
        hinweis: "Die passende Nachricht nennt das vollständige Zeitfenster, die konkrete Auswirkung und eine umsetzbare Vorbereitung. Der technische Hintergrund allein hilft dem Sekretariat bei den um 14:30 Uhr benötigten Listen wenig.",
        lernfelder: ["lf01"],
        themen: ["kommunikation"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf01q029",
        frage: "Welche Aussagen stimmen mit der Auswertung überein?",
        beispiel: {
            titel: "Qualitätsbericht · Geprüfte Tickets",
            felder: [
                ["Vorher", "16 unvollständige von 200 geprüften Tickets"],
                ["Nachher", "6 unvollständige von 200 geprüften Tickets nach derselben Prüfmethode"],
                ["Ziel", "Höchstens 2 % unvollständige Tickets"]
            ]
        },
        antworten: [
            {
                text: "Vor dem Pilotversuch waren 8 % der Tickets unvollständig.",
                richtig: true
            },
            {
                text: "Nach dem Pilotversuch waren 3 % der Tickets unvollständig.",
                richtig: true
            },
            {
                text: "Die Fehlerquote sank relativ zum Ausgangswert um 5 %.",
                richtig: false
            },
            {
                text: "Das Team verfehlte den Zielwert um einen Prozentpunkt.",
                richtig: true
            }
        ],
        hinweis: "16 von 200 ergeben 8 %, 6 von 200 ergeben 3 %. Der Rückgang beträgt 5 Prozentpunkte oder relativ 5 ÷ 8 = 62,5 %. Zur Zielgrenze von 2 % fehlt noch ein Prozentpunkt.",
        lernfelder: ["lf01"],
        themen: ["qualitaet"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q030",
        frage: "Welche Empfehlung entspricht der vereinbarten Abbruchregel?",
        beispiel: {
            titel: "Abnahme · Druckerwechsel in Raum 2",
            felder: [
                ["Regel", "Jeder der vier Pilot-PCs muss nach der Anmeldung binnen 30 Sekunden am eigenen Drucker ausgeben. Bei einem Verstoß gilt der geprüfte Rückfallplan für den gesamten Pilotbereich."],
                ["Messwerte", "22, 24, 26 und 36 Sekunden. Alle Ausdrucke kamen im richtigen Raum an."],
                ["Kontrolle", "Der Drucker in Raum 3 blieb unverändert."]
            ]
        },
        antworten: [
            {
                text: "Die Einführung fortsetzen, weil alle Ausdrucke am richtigen Drucker ankamen.",
                richtig: false
            },
            {
                text: "Nur den langsamen PC zurückstellen und die übrigen Räume jetzt umstellen.",
                richtig: false
            },
            {
                text: "Den Pilotversuch stoppen, die alte Zuordnung wiederherstellen und prüfen.",
                richtig: true
            },
            {
                text: "Die Umstellung abnehmen, weil die mittlere Druckdauer unter 30 Sekunden lag.",
                richtig: false
            }
        ],
        hinweis: "Ein einzelner Ausdruck brauchte 36 Sekunden. Der Durchschnitt von 27 Sekunden verdeckt den Verstoß. Nach dem vereinbarten Rückfall prüft das Team die alte Zuordnung, untersucht die Ursache und wiederholt den Test nach der Korrektur.",
        lernfelder: ["lf01"],
        themen: ["qualitaet"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf01q031",
        frage: "Welche Aussagen über die beiden Ziele sind durch die Daten gedeckt?",
        beispiel: {
            titel: "Monatsbericht · Arbeitsplätze einsatzbereit übergeben",
            felder: [
                ["Ziele", "Mindestens 90 % pünktliche Lieferungen und mindestens 90 % zufriedene Kunden"],
                ["Ergebnis", "18 von 20 Lieferungen waren pünktlich. 17 der 20 befragten Kunden waren zufrieden. Ein früherer Vergleichswert liegt nicht vor."]
            ]
        },
        antworten: [
            {
                text: "Der Anteil pünktlicher Lieferungen erreicht die Vorgabe genau.",
                richtig: true
            },
            {
                text: "Die Zahl unzufriedener Kunden ist um fünf Personen gesunken.",
                richtig: false
            },
            {
                text: "Die Zufriedenheitsquote liegt fünf Prozentpunkte unter dem Ziel.",
                richtig: true
            },
            {
                text: "Die pünktliche Lieferung hat die Zufriedenheit nachweislich erhöht.",
                richtig: false
            }
        ],
        hinweis: "18 von 20 Lieferungen sind 90 % und erfüllen die Terminvorgabe. 17 von 20 zufriedenen Kunden entsprechen 85 %. Für eine Aussage über Veränderungen fehlen frühere Werte. Einen ursächlichen Zusammenhang belegen die beiden Quoten ebenfalls nicht.",
        lernfelder: ["lf01"],
        themen: ["unternehmensziele", "wertschoepfung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q032",
        frage: "Welche Aussagen zum frühestmöglichen Abschluss stimmen?",
        beispiel: {
            titel: "Bestellprozess · Ohne Wartezeiten zwischen den Schritten",
            text: "Vertrieb erfasst Auftrag     10 min\nDanach parallel\n  Lager prüft Bestand       25 min\n  Buchhaltung prüft Bonität  10 min\nNach beiden Prüfungen\n  Versand                   20 min\nDanach Rechnung              10 min"
        },
        antworten: [
            {
                text: "Der Auftrag dauert mit der Rechnungsstellung 75 Minuten.",
                richtig: false
            },
            {
                text: "Die Rechnung kann nach 55 Minuten begonnen werden.",
                richtig: true
            },
            {
                text: "Der Auftrag ist nach 65 Minuten vollständig bearbeitet.",
                richtig: true
            },
            {
                text: "Fünf Minuten weniger Bonitätsprüfung sparen insgesamt fünf Minuten.",
                richtig: false
            }
        ],
        hinweis: "Nach der Erfassung laufen die beiden Prüfungen parallel. Die längere dauert 25 Minuten. Damit beginnt der Versand nach 35 Minuten und die Rechnung nach 55 Minuten. Nach insgesamt 65 Minuten ist der Auftrag abgeschlossen. Die kürzere Prüfung hat hier Zeitreserve.",
        lernfelder: ["lf01"],
        themen: ["ablauforganisation", "geschaeftsprozesse"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf01q033",
        frage: "Welche Aussagen kann die neue Mitarbeiterin aus den jeweils genannten Unterlagen ableiten?",
        beispiel: {
            titel: "Einarbeitung · Angestellte im Systemhaus",
            felder: [
                ["Organigramm", "Die Mitarbeiterin berichtet unmittelbar an die Helpdeskleitung."],
                ["Arbeitsvertrag", "Anfragen erfassen und Supporttickets bearbeiten."],
                ["Projektauftrag", "Die technische Projektleitung koordiniert den Schulauftrag. Die disziplinarische Zuordnung bleibt bestehen."]
            ]
        },
        antworten: [
            {
                text: "Die Mitarbeiterin berichtet direkt an die Helpdeskleitung.",
                richtig: true
            },
            {
                text: "Die Projektleitung entscheidet über ihre Vergütung.",
                richtig: false
            },
            {
                text: "Zur vereinbarten Tätigkeit gehört das Bearbeiten von Tickets.",
                richtig: true
            },
            {
                text: "Die technische Projektkoordination ersetzt ihre Berichtslinie.",
                richtig: false
            }
        ],
        hinweis: "Die formale Unterstellung folgt aus dem Organigramm. Der Arbeitsvertrag nennt die vereinbarte Tätigkeit. Die Koordination eines Projekts ändert laut Fall die Berichtslinie nicht. Eine Zuständigkeit für Gehaltsentscheidungen ist daraus nicht ersichtlich.",
        lernfelder: ["lf01"],
        themen: ["organigramm", "rechte-pflichten"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    }
];
