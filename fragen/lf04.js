const lf04Fragen = [
    {
        id: "lf04q001",
        frage: "Welche Anforderungen an das Notenportal gehören zu den drei Grundwerten der CIA-Triade?",
        antworten: [
            {
                text: "Nur Berechtigte können die Noten einsehen.",
                richtig: true
            },
            {
                text: "Eingetragene Noten bleiben korrekt und vollständig.",
                richtig: true
            },
            {
                text: "Jede Eingabe lässt sich einer Lehrkraft zuordnen.",
                richtig: false
            },
            {
                text: "Das Portal ist zur Zeugnisausgabe nutzbar.",
                richtig: true
            }
        ],
        hinweis: "Leserechte betreffen die Vertraulichkeit, korrekte Werte die Integrität und rechtzeitige Nutzbarkeit die Verfügbarkeit. Die Zuordnung einer Eingabe zur Person dient der Nachvollziehbarkeit.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf04q002",
        frage: "Welches Schutzziel wurde bei dieser Einsicht verletzt?",
        beispiel: {
            titel: "Abrechnung im Intranet",
            felder: [
                ["Beobachtung", "Ein Praktikant sieht mit seinem eigenen Konto fremde Gehälter."],
                ["Kontrolle", "Die Einträge sind unverändert und die Abrechnung läuft weiter."]
            ]
        },
        antworten: [
            {
                text: "Integrität der Personalakte",
                richtig: false
            },
            {
                text: "Vertraulichkeit der Gehaltsdaten",
                richtig: true
            },
            {
                text: "Verfügbarkeit der Gehaltsabrechnung",
                richtig: false
            },
            {
                text: "Authentizität der Anmeldung",
                richtig: false
            }
        ],
        hinweis: "Eine Anmeldung mit dem eigenen Konto kann gültig sein, obwohl die Leserechte zu weit reichen. Schon der unbefugte Einblick verletzt die Vertraulichkeit.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q003",
        frage: "Beim Import fehlen in jeder Rechnung die letzten beiden Positionen. Alle Dateien lassen sich pünktlich öffnen. Welches Schutzziel betrifft der unvollständige Inhalt direkt?",
        antworten: [
            {
                text: "Verfügbarkeit der Dateien",
                richtig: false
            },
            {
                text: "Authentizität des Absenders",
                richtig: false
            },
            {
                text: "Vertraulichkeit der Positionen",
                richtig: false
            },
            {
                text: "Integrität der Rechnungsdaten",
                richtig: true
            }
        ],
        hinweis: "Zur Integrität gehört auch die Vollständigkeit. Das Öffnen funktioniert, doch der Inhalt stimmt nach dem Import nicht mehr mit der Vorlage überein.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q004",
        frage: "Welche Angaben entscheiden über den Schutzbedarf der Verfügbarkeit nach der betrieblichen Vorgabe?",
        beispiel: {
            titel: "Versandsoftware",
            felder: [
                ["Ausfallszenario", "Die Software ist am Abholtag vier Stunden lang nicht nutzbar."],
                ["Folge", "Lieferungen gehen erst am Folgetag raus. Vertragsstrafen und Auftragsverluste drohen."],
                ["Vorgabe", "Nach der Schwere der Folgen für den Betrieb einstufen."]
            ]
        },
        antworten: [
            {
                text: "Die Häufigkeit der bisherigen Ausfälle",
                richtig: false
            },
            {
                text: "Die Anschaffungskosten des Servers",
                richtig: false
            },
            {
                text: "Die Folgen für den laufenden Versand",
                richtig: true
            },
            {
                text: "Die Zahl der installierten Programme",
                richtig: false
            }
        ],
        hinweis: "Maßgeblich ist der mögliche Schaden beim Ausfall. Hier wären Vertragsstrafen und verlorene Aufträge zu bewerten. Die Häufigkeit fließt anschließend in die Risikobetrachtung ein.",
        lernfelder: ["lf04"],
        themen: ["schutzbedarf"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q005",
        frage: "Welche Objekte müssen im Abhängigkeitsplan noch ergänzt werden, damit der Weg vom Arbeitsplatz zur Anwendung und der Standort des Servers erfasst sind?",
        beispiel: {
            titel: "Bestandsaufnahme",
            felder: [
                ["Bereits erfasst", "Rechner am Wareneingang, Lageranwendung, Datenbank und Server."],
                ["Betrieb", "Der Wareneingang nutzt den Server im Technikraum der Zentrale über eine Standortleitung."]
            ]
        },
        antworten: [
            {
                text: "Die Datenbank der Lageranwendung",
                richtig: false
            },
            {
                text: "Die Leitung zwischen den Standorten",
                richtig: true
            },
            {
                text: "Der Raum mit dem Anwendungsserver",
                richtig: true
            },
            {
                text: "Der Rechner am Wareneingang",
                richtig: false
            }
        ],
        hinweis: "Der Plan enthält bereits die Endgeräte und die Datenbank. Die Verbindung und der Serverraum sind eigene Schutzobjekte. Ihr Ausfall kann den Dienst ebenfalls unterbrechen.",
        lernfelder: ["lf04"],
        themen: ["schutzobjekte", "schutzbedarf"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q006",
        frage: "Welche Einträge beschreiben mögliche schädigende Ereignisse im Serverraum?",
        antworten: [
            {
                text: "Die fehlende zweite Stromzuführung",
                richtig: false
            },
            {
                text: "Ein Ausfall der Stromversorgung",
                richtig: true
            },
            {
                text: "Eine fehlende Abdichtung am Kabelweg",
                richtig: false
            },
            {
                text: "Ein Wassereinbruch aus dem Nachbarraum",
                richtig: true
            }
        ],
        hinweis: "Stromausfall und Wassereinbruch sind Ereignisse. Eine fehlende zweite Zuleitung und eine fehlende Abdichtung beschreiben vorhandene Schwächen, die einen Ausfall begünstigen können.",
        lernfelder: ["lf04"],
        themen: ["bedrohungen"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf04q007",
        frage: "Welcher Eintrag ist die Schwachstelle in dieser Ereigniskette?",
        antworten: [
            {
                text: "Eine Person aus dem Vertrieb öffnet die Datei.",
                richtig: false
            },
            {
                text: "Eine Gehaltsliste liegt im Personalordner.",
                richtig: false
            },
            {
                text: "Die Gruppe Vertrieb hat zu breite Leserechte.",
                richtig: true
            },
            {
                text: "Die Beschäftigten verlieren das Vertrauen.",
                richtig: false
            }
        ],
        hinweis: "Die zu breite Freigabe ermöglicht die unberechtigte Einsicht. Die Liste ist das Schutzobjekt, das Öffnen das Ereignis und der Vertrauensverlust eine mögliche Folge.",
        lernfelder: ["lf04"],
        themen: ["schwachstellen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q008",
        frage: "Welche Befunde belegen eine noch bestehende Schwachstelle?",
        beispiel: {
            titel: "Prüfung der Büro-PCs",
            felder: [
                ["Herstellerangabe", "Die Altversion enthält eine bekannte Lücke. Die neue Version behebt sie."],
                ["Rechtevorgabe", "Nur die Lohnbuchhaltung darf den Lohnordner ändern."]
            ]
        },
        antworten: [
            {
                text: "Die betroffene Altversion läuft noch auf PC-7.",
                richtig: true
            },
            {
                text: "PC-8 hat die korrigierte Version im Einsatz.",
                richtig: false
            },
            {
                text: "PC-9 meldet eine abgewiesene Anmeldung.",
                richtig: false
            },
            {
                text: "PC-10 erlaubt allen Konten Änderungen am Lohnordner.",
                richtig: true
            }
        ],
        hinweis: "PC-7 benötigt die Korrektur. Auf PC-10 reichen die Rechte zu weit. Ein abgewiesener Versuch auf PC-9 belegt für sich noch keinen Mangel.",
        lernfelder: ["lf04"],
        themen: ["schwachstellen", "updates-patches"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q009",
        frage: "Welche Angaben bilden die beiden Achsen der Risikomatrix für die betroffenen Personen?",
        beispiel: {
            titel: "Bewerbungsportal",
            felder: [
                ["Szenario", "Unterlagen mit persönlichen Angaben könnten einer fremden Bewerbung zugeordnet werden."],
                ["Perspektive", "Die Datenschutzbeauftragte bewertet das Risiko für Bewerberinnen und Bewerber."]
            ]
        },
        antworten: [
            {
                text: "Wie wahrscheinlich eine unbefugte Einsicht ist",
                richtig: true
            },
            {
                text: "Wie groß der Umsatzverlust für die Firma wäre",
                richtig: false
            },
            {
                text: "Wie schwer die Nachteile für die Betroffenen wären",
                richtig: true
            },
            {
                text: "Wie viele Anwendungen die IT-Abteilung betreut",
                richtig: false
            }
        ],
        hinweis: "Bei einer Datenschutz-Folgenabschätzung zählen Eintrittswahrscheinlichkeit und Schwere möglicher Folgen für die Menschen. Die Zahl der Programme und der Umsatzverlust des Betriebs messen diese beiden Größen nicht.",
        lernfelder: ["lf04"],
        themen: ["risiko"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q010",
        frage: "Welche Zuordnungen passen zur jeweils beschriebenen Maßnahme?",
        antworten: [
            {
                text: "Technisch – eine automatische Bildschirmsperre",
                richtig: true
            },
            {
                text: "Personell – eine Schulung zum Umgang mit Fundgeräten",
                richtig: true
            },
            {
                text: "Physisch – ein schriftlicher Freigabeprozess",
                richtig: false
            },
            {
                text: "Organisatorisch – eine verbindliche Vertretungsregel",
                richtig: true
            }
        ],
        hinweis: "Die Sperre wirkt technisch, die Schulung vermittelt Fähigkeiten und die Vertretungsregel ordnet Zuständigkeiten. Ein schriftlicher Ablauf zählt zur Organisation. Eine verschlossene Tür wäre ein physischer Schutz.",
        lernfelder: ["lf04"],
        themen: ["sicherheitsmassnahmen"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf04q011",
        frage: "Wie lassen sich die drei Kontrollen am Schulserver richtig zuordnen?",
        antworten: [
            {
                text: "Zutritt – die Tür zum Technikraum öffnen",
                richtig: true
            },
            {
                text: "Zugang – den Teamordner ändern",
                richtig: false
            },
            {
                text: "Zugang – sich am Server anmelden",
                richtig: true
            },
            {
                text: "Zugriff – die Zeugnisdatei bearbeiten",
                richtig: true
            }
        ],
        hinweis: "Zutritt betrifft den Raum, Zugang die Nutzung des Systems und Zugriff die erlaubten Daten und Funktionen. Nach der Anmeldung entscheidet die Dateiberechtigung, wer die Zeugnisse ändern darf.",
        lernfelder: ["lf04"],
        themen: ["zutritt-zugang-zugriff"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q012",
        frage: "Welche Anmeldung kombiniert zwei unterschiedliche Faktorarten?",
        antworten: [
            {
                text: "Kennwort und eine zusätzliche persönliche PIN",
                richtig: false
            },
            {
                text: "Zwei getrennte, registrierte Sicherheitskarten",
                richtig: false
            },
            {
                text: "Kennwort und Nachweis über eine Chipkarte",
                richtig: true
            },
            {
                text: "Fingerabdruck und eine Gesichtserkennung",
                richtig: false
            }
        ],
        hinweis: "Kennwort und Chipkarte verbinden Wissen und Besitz. Zwei Geheimnisse bleiben Wissen, zwei Karten Besitz und zwei Körpermerkmale Biometrie.",
        lernfelder: ["lf04"],
        themen: ["passwoerter-mfa"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q013",
        frage: "Welche Zuordnungen der geforderten Nachweise stimmen?",
        beispiel: {
            titel: "Zugang zur Zeiterfassung",
            felder: [
                ["Verfahren", "Die Beschäftigten stecken ihre persönliche Karte ein und geben die PIN ein."],
                ["Vergleich", "Ein anderes Gerät prüft den Fingerabdruck."]
            ]
        },
        antworten: [
            {
                text: "Persönliche Karten-PIN – Wissen",
                richtig: true
            },
            {
                text: "Registrierte Chipkarte – Besitz",
                richtig: true
            },
            {
                text: "Eigener Fingerabdruck – Besitz",
                richtig: false
            },
            {
                text: "Kartennummer aufsagen – Biometrie",
                richtig: false
            }
        ],
        hinweis: "Eine PIN oder eine auswendig gelernte Nummer ist Wissen. Die Karte selbst belegt Besitz. Der Fingerabdruck gehört zu den körperlichen Merkmalen.",
        lernfelder: ["lf04"],
        themen: ["passwoerter-mfa"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q014",
        frage: "Welche Freigabe erfüllt den Auftrag mit den geringsten notwendigen Rechten?",
        beispiel: {
            titel: "Vertretung",
            felder: [
                ["Auftrag", "Eine Lehrkraft soll diese Woche die Unterlagen aus Kurs A ansehen. Sie ändert keine Dateien."]
            ]
        },
        antworten: [
            {
                text: "Lesen aller Kursordner für diese Woche",
                richtig: false
            },
            {
                text: "Lesen im Kursordner A für diese Woche",
                richtig: true
            },
            {
                text: "Ändern im Ordner A für diese Woche",
                richtig: false
            },
            {
                text: "Lesen im Ordner A für das Schuljahr",
                richtig: false
            }
        ],
        hinweis: "Die Freigabe sollte genau zum benötigten Ordner, zur Tätigkeit und zur Dauer passen. Schreibrechte, weitere Kurse und eine längere Laufzeit gehen über den Auftrag hinaus.",
        lernfelder: ["lf04"],
        themen: ["berechtigungen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q015",
        frage: "Welche Einträge im Bericht bezeichnen Schadsoftware?",
        antworten: [
            {
                text: "Ein Wurm, der sich selbstständig verbreitet",
                richtig: true
            },
            {
                text: "Eine Phishing-Mail mit einer falschen Rechnung",
                richtig: false
            },
            {
                text: "Ein Trojaner, der sich als Hilfsprogramm tarnt",
                richtig: true
            },
            {
                text: "Eine Ransomware, die Dateien unbrauchbar macht",
                richtig: true
            }
        ],
        hinweis: "Wurm, Trojaner und Ransomware sind Arten von Schadsoftware. Eine Phishing-Mail ist ein Täuschungsversuch und kann solche Programme transportieren.",
        lernfelder: ["lf04"],
        themen: ["malware"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf04q016",
        frage: "Welches Merkmal macht diesen Vorfall zu Social Engineering?",
        beispiel: {
            titel: "Anruf am Empfang",
            felder: [
                ["Gespräch", "„Hier ist die Geschäftsleitung. Wenn Sie jetzt noch eine zweite Freigabe einholen, verlieren wir den Auftrag.“"],
                ["Regel", "Für jeden Auftrag sind zwei Freigaben nötig."]
            ]
        },
        antworten: [
            {
                text: "Die Nebenstelle leitet externe Gespräche weiter.",
                richtig: false
            },
            {
                text: "Ein Auftrag geht außerhalb der Bürozeit ein.",
                richtig: false
            },
            {
                text: "Ein zweiter Freigabeschritt ist vorgeschrieben.",
                richtig: false
            },
            {
                text: "Der Anrufer nutzt Autorität, um Druck auszuüben.",
                richtig: true
            }
        ],
        hinweis: "Der Anrufer versucht, die Entscheidung der Mitarbeiterin gezielt zu beeinflussen. Die Uhrzeit oder das Weiterleiten eines Gesprächs zeigen diese Manipulation für sich genommen nicht.",
        lernfelder: ["lf04"],
        themen: ["social-engineering"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q017",
        frage: "Welche Beobachtungen widersprechen dem bekannten Ablauf und sprechen für eine genauere Prüfung?",
        beispiel: {
            titel: "Neue Abrechnung",
            felder: [
                ["Üblicher Ablauf", "Die Mail informiert über die Abrechnung. Die Anmeldung erfolgt über das interne Portal, ohne Link in der Mail."],
                ["Heute", "Die Nachricht enthält Personalnummer und Monat sowie einen Link zu einem externen Formular mit kurzer Frist."]
            ]
        },
        antworten: [
            {
                text: "Der Link führt zu einer fremden Anmeldeseite.",
                richtig: true
            },
            {
                text: "Die Nachricht nennt die eigene Personalnummer.",
                richtig: false
            },
            {
                text: "Der Betreff nennt den richtigen Abrechnungsmonat.",
                richtig: false
            },
            {
                text: "Die Mail fordert noch heute eine Kennworteingabe.",
                richtig: true
            }
        ],
        hinweis: "Zieladresse und Kennwortaufforderung weichen vom üblichen Verfahren ab. Stimmige persönliche Angaben sind kein Echtheitsnachweis. Öffne das bekannte Portal unabhängig von der Mail.",
        lernfelder: ["lf04"],
        themen: ["social-engineering"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q018",
        frage: "Welcher Nachweis zeigt am zuverlässigsten, dass die bekannte Lücke auf dem betroffenen PC behoben wurde?",
        antworten: [
            {
                text: "Der Rechner steht in der Liste der Zielgeräte.",
                richtig: false
            },
            {
                text: "Der Download der Korrektur ist beendet.",
                richtig: false
            },
            {
                text: "Die aktive Version enthält die Korrektur.",
                richtig: true
            },
            {
                text: "Der PC ist für den nächsten Neustart eingeplant.",
                richtig: false
            }
        ],
        hinweis: "Eine geplante Verteilung oder ein Download lässt die Installation offen. Vergleiche den tatsächlich aktiven Stand mit der vom Hersteller korrigierten Version.",
        lernfelder: ["lf04"],
        themen: ["updates-patches"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q019",
        frage: "Welche Nachweise belegen, dass die beiden Sicherungsziele im Test erreicht wurden?",
        beispiel: {
            titel: "Wiederherstellungsübung",
            felder: [
                ["Datenverlust", "Höchstens eine Stunde seit dem letzten nutzbaren Stand."],
                ["Ausfallzeit", "Höchstens zwei Stunden bis zur ersten erfolgreichen Buchung."]
            ]
        },
        antworten: [
            {
                text: "Der Datenstand liegt 35 Minuten vor dem Ausfall.",
                richtig: true
            },
            {
                text: "Das Sicherungsprogramm meldet einen erfolgreichen Lauf.",
                richtig: false
            },
            {
                text: "Das Sicherungsmedium bietet Platz für weitere 48 Stunden.",
                richtig: false
            },
            {
                text: "Nach 80 Minuten kann das Team wieder Aufträge buchen.",
                richtig: true
            }
        ],
        hinweis: "35 Minuten Datenverlust liegen innerhalb der erlaubten Stunde. Nach 80 Minuten ist die Anwendung vor Ablauf der zwei Stunden nutzbar. Protokoll und Speicherplatz allein belegen keinen gelungenen Wiederanlauf.",
        lernfelder: ["lf04"],
        themen: ["datensicherung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q020",
        frage: "Welche Zuordnung passt zu den beiden Vorgängen?",
        beispiel: {
            titel: "Konstruktionsbüro",
            felder: [
                ["Vorgang A", "Eine Zeichnung ohne personenbezogene Angaben enthält nach dem Export falsche Maße."],
                ["Vorgang B", "Die Firma möchte private Telefonnummern der Beschäftigten künftig auch für Werbeanrufe nutzen."]
            ]
        },
        antworten: [
            {
                text: "A betrifft Datenschutz, B die Verfügbarkeit.",
                richtig: false
            },
            {
                text: "B betrifft Integrität, A den Datenschutz.",
                richtig: false
            },
            {
                text: "A betrifft Integrität, B den Datenschutz.",
                richtig: true
            },
            {
                text: "B betrifft Verfügbarkeit, A die Vertraulichkeit.",
                richtig: false
            }
        ],
        hinweis: "Falsche Maße verletzen die Integrität von Informationen auch ohne Personenbezug. Die Verwendung von Beschäftigtendaten für einen weiteren Zweck erfordert eine datenschutzrechtliche Prüfung.",
        lernfelder: ["lf04"],
        themen: ["datenschutz", "schutzziele"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q021",
        frage: "Welche Bewertungen des gemeinsamen Servers folgen aus dem Maximumprinzip für die jeweiligen Schutzziele?",
        beispiel: {
            titel: "Zwei Anwendungen auf einem Server",
            felder: [
                ["Personalakte", "Vertraulichkeit hoch, Integrität hoch, Verfügbarkeit normal."],
                ["Leitstelle", "Vertraulichkeit normal, Integrität hoch, Verfügbarkeit sehr hoch."],
                ["Annahme", "Je Schutzziel den höchsten Bedarf übernehmen. Es gibt keine zusätzlichen Effekte."]
            ]
        },
        antworten: [
            {
                text: "Vertraulichkeit des Servers hoch",
                richtig: true
            },
            {
                text: "Verfügbarkeit des Servers normal",
                richtig: false
            },
            {
                text: "Integrität des Servers normal",
                richtig: false
            },
            {
                text: "Verfügbarkeit des Servers sehr hoch",
                richtig: true
            }
        ],
        hinweis: "Für jedes Schutzziel zählt der höchste Einzelwert. Die Personalakte erfordert hohe Vertraulichkeit und Integrität. Die Leitstelle erfordert sehr hohe Verfügbarkeit. Diese Stufe gilt hier nur für die Verfügbarkeit.",
        lernfelder: ["lf04"],
        themen: ["schutzobjekte", "risiko"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q022",
        frage: "Welche Aussagen begründen die Einstufung der Verfügbarkeit dieses Raums?",
        beispiel: {
            titel: "Gemeinsamer Technikraum",
            felder: [
                ["Einzeln", "Fällt einer der beiden Dienste aus, übernimmt der andere die wichtigsten Aufgaben. Die Folgen bleiben begrenzt."],
                ["Zusammen", "Ein Brand im Raum legt beide Server lahm. Das gesamte Lager steht still, mit beträchtlichem Schaden."],
                ["Einstufung", "Begrenzte Folgen zählen als normal, beträchtliche als hoch."]
            ]
        },
        antworten: [
            {
                text: "Ein einzelner Brand kann beide Dienste zugleich stoppen.",
                richtig: true
            },
            {
                text: "Die gemeinsame Unterbringung verstärkt den Gesamtschaden.",
                richtig: true
            },
            {
                text: "Das Maximum der Einzelwerte reicht für den Raum aus.",
                richtig: false
            },
            {
                text: "Der gemeinsame Ausfall rechtfertigt die Stufe hoch.",
                richtig: true
            }
        ],
        hinweis: "Ein Brand trifft beide Systeme im selben Raum. Die gebündelten Folgen können schwerer wiegen als jeder Einzelausfall. Diesen Zusammenhang nennt man Kumulationseffekt.",
        lernfelder: ["lf04"],
        themen: ["schutzobjekte", "bedrohungen"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf04q023",
        frage: "Welcher Plan verbindet das Erkennen der Täuschung im Team mit einer technischen Prüfung eingehender Dateien?",
        beispiel: {
            titel: "Gefälschte Rechnungen",
            felder: [
                ["Befund", "Mehrere Teams öffnen täuschend echte Rechnungsanhänge. Manche enthalten Schadsoftware."],
                ["Auftrag", "Vor dem Öffnen sowohl bei den Mitarbeitenden als auch am Mailübergang ansetzen."]
            ]
        },
        antworten: [
            {
                text: "Rechtevergabe üben und die Sicherung häufiger testen.",
                richtig: false
            },
            {
                text: "Phishing-Erkennung im Team üben und Anhänge filtern.",
                richtig: true
            },
            {
                text: "Wiederanlauf trainieren und eingehende Anhänge prüfen.",
                richtig: false
            },
            {
                text: "Absenderprüfung schulen und Ordnerrechte einschränken.",
                richtig: false
            }
        ],
        hinweis: "Die Besprechung trainiert den Blick für verdächtige Nachrichten. Der Filter prüft die Anhänge. Datensicherungen und knappe Rechte begrenzen andere Folgen eines Vorfalls.",
        lernfelder: ["lf04"],
        themen: ["bedrohungen", "sicherheitsmassnahmen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q024",
        frage: "Welche Änderungen schließen genau die zwei festgestellten Lücken?",
        beispiel: {
            titel: "Prüfung vor Ort",
            felder: [
                ["Technikraum", "Alle Hausausweise öffnen die Tür. Nur das Betriebsteam darf hinein."],
                ["Konsole", "Der Server meldet beim Start automatisch ein Sammelkonto an."],
                ["Dateien", "Die Abteilung hat ihre Dateiberechtigungen bereits korrekt eingerichtet."]
            ]
        },
        antworten: [
            {
                text: "Die Türfreigabe auf das Betriebsteam beschränken.",
                richtig: true
            },
            {
                text: "Für den Lohnordner eine eigene Leserolle anlegen.",
                richtig: false
            },
            {
                text: "Eine persönliche Anmeldung am Server verlangen.",
                richtig: true
            },
            {
                text: "Änderungen an den Gehaltsdateien protokollieren.",
                richtig: false
            }
        ],
        hinweis: "Die Tür regelt den Zutritt, die persönliche Anmeldung den Zugang. Dateirechte und Änderungsprotokolle wirken auf einer anderen Ebene.",
        lernfelder: ["lf04"],
        themen: ["sicherheitsmassnahmen", "zutritt-zugang-zugriff"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q025",
        frage: "Welche Kontrolle funktioniert schon und welche muss korrigiert werden?",
        beispiel: {
            titel: "Abteilungslaufwerk",
            felder: [
                ["Auftrag", "Ein Mitarbeiter darf sich am Server anmelden und nur die Dateien seines eigenen Teams lesen."],
                ["Befund", "Die persönliche Anmeldung klappt. Auch die Dateien der Nachbarabteilung lassen sich öffnen."]
            ]
        },
        antworten: [
            {
                text: "Zutritt funktioniert, Zugang zum Dateiserver korrigieren.",
                richtig: false
            },
            {
                text: "Zugriff funktioniert, Zutritt zum Raum korrigieren.",
                richtig: false
            },
            {
                text: "Zugang funktioniert, Zugriff auf Dateien korrigieren.",
                richtig: true
            },
            {
                text: "Zugang funktioniert, Zutritt zum Raum korrigieren.",
                richtig: false
            }
        ],
        hinweis: "Die Anmeldung prüft den Zugang und gelingt wie vorgesehen. Für die Dateien des fremden Teams sind zu weit gehende Zugriffsrechte vergeben. Eine Änderung am Türschloss würde daran nichts ändern.",
        lernfelder: ["lf04"],
        themen: ["zutritt-zugang-zugriff", "berechtigungen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q026",
        frage: "Welche Maßnahmen erfüllen den Auftrag, ohne zusätzliche Einsicht in die Personalakten zu erlauben?",
        beispiel: {
            titel: "Vertretung im Personalbüro",
            felder: [
                ["Auftrag", "Zehn Tage lang zugeteilte Bewerbungen lesen. Andere Bereiche der Personalakte bleiben gesperrt."],
                ["Abnahme", "Der erlaubte und der gesperrte Zugriff müssen überprüft sein."]
            ]
        },
        antworten: [
            {
                text: "Leserechte auf die zugeteilten Bewerbungen begrenzen.",
                richtig: true
            },
            {
                text: "Für die Dauer der Vertretung die ganze Personalakte freigeben.",
                richtig: false
            },
            {
                text: "Das Recht zum Fristende automatisch entziehen lassen.",
                richtig: true
            },
            {
                text: "Die wirksamen Rechte mit einem Testkonto der Rolle prüfen.",
                richtig: true
            }
        ],
        hinweis: "Die Vertretung benötigt einen begrenzten Ausschnitt für einen festen Zeitraum. Der Test zeigt, ob die Rolle auch tatsächlich nur die vorgesehenen Daten öffnet. Nach Ablauf entfällt der Bedarf.",
        lernfelder: ["lf04"],
        themen: ["berechtigungen", "datenschutz"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf04q027",
        frage: "Welche Schritte fehlen laut Vorgabe noch vor der Freigabe des wiederhergestellten Systems?",
        beispiel: {
            titel: "Rücksicherung von Kundendaten",
            felder: [
                ["Stand", "Die Sicherung vom Sonntag wurde in eine abgeschottete Umgebung eingespielt. Der Funktionstest war erfolgreich."],
                ["Seit Montag", "Zwei Vorgänge wurden gelöscht und eine Berechtigung entzogen."],
                ["Freigaberegel", "Die dokumentierten Löschungen und geltenden Rechte müssen wirksam sein."]
            ]
        },
        antworten: [
            {
                text: "Eine neue Laufzeit für alle alten Datensätze beginnen.",
                richtig: false
            },
            {
                text: "Die seit der Sicherung erfassten Löschungen nachziehen.",
                richtig: true
            },
            {
                text: "Die richtigen Zugriffsrechte mit Testkonten prüfen.",
                richtig: true
            },
            {
                text: "Den Inhalt der Sicherung als aktuellen Bestand bestätigen.",
                richtig: false
            }
        ],
        hinweis: "Eine technisch erfolgreiche Rücksicherung kann gelöschte Daten und alte Rechte zurückbringen. Gleiche die Löschliste ab und prüfe die wirksamen Rechte vor der Freigabe. Auch die Sicherung selbst braucht Zugriffsschutz und geregelte Aufbewahrung.",
        lernfelder: ["lf04"],
        themen: ["datenschutz", "datensicherung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf04q028",
        frage: "Welcher Stand ist der jüngste geeignete Ausgangspunkt für die geplante Wiederherstellung?",
        beispiel: {
            titel: "Wiederanlauf nach Ransomware",
            felder: [
                ["Vorfall", "Eine überprüfte, bereinigte Zielumgebung steht bereit."],
                ["Offline-Kopien", "Montag und Dienstag jeweils 19 Uhr. Beide Stände wurden geprüft und sind sauber und lesbar."],
                ["Mittwoch", "Die Kopie um 10 Uhr und der Produktionsstand um 11 Uhr enthalten bereits verschlüsselte Dateien."]
            ]
        },
        antworten: [
            {
                text: "Die Produktionskopie vom Mittwoch um 11 Uhr",
                richtig: false
            },
            {
                text: "Die geprüfte Sicherung von Montag um 19 Uhr",
                richtig: false
            },
            {
                text: "Die Online-Kopie von Mittwoch um 10 Uhr",
                richtig: false
            },
            {
                text: "Die geprüfte Sicherung von Dienstag um 19 Uhr",
                richtig: true
            }
        ],
        hinweis: "Die Dienstagskopie ist die jüngste geprüfte, getrennt aufbewahrte und saubere Sicherung. Der Montagsstand wäre älter. Die neueren Kopien enthalten bereits unbrauchbare Dateien.",
        lernfelder: ["lf04"],
        themen: ["datensicherung", "malware"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q029",
        frage: "Welche Priorisierung ergibt sich für das Risiko eines Ausfalls durch Schadsoftware nach der angegebenen Matrix?",
        beispiel: {
            titel: "Zwei ungepatchte Anwendungen",
            felder: [
                ["Bewertung A", "Eintrittswahrscheinlichkeit 2, Schadenshöhe 4."],
                ["Bewertung B", "Eintrittswahrscheinlichkeit 3, Schadenshöhe 3."],
                ["Betriebsregel", "Beide Werte multiplizieren. Den höheren Wert zuerst bearbeiten."]
            ]
        },
        antworten: [
            {
                text: "A zuerst, weil die mögliche Schadenshöhe größer ist.",
                richtig: false
            },
            {
                text: "B zuerst, weil der Risikowert dort höher ausfällt.",
                richtig: true
            },
            {
                text: "A und B gleich, weil beide dieselbe Lücke haben.",
                richtig: false
            },
            {
                text: "B zuerst, weil dort der Einzelschaden größer ist.",
                richtig: false
            }
        ],
        hinweis: "A erreicht 2 × 4 = 8 Punkte, B erreicht 3 × 3 = 9 Punkte. In dieser Übung hat B Vorrang. Die gleiche Schwachstelle kann je nach Umgebung zu unterschiedlichen Risiken führen.",
        lernfelder: ["lf04"],
        themen: ["malware", "risiko"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q030",
        frage: "Welche Neubewertung ist nach der Korrektur der Schwachstelle begründet?",
        beispiel: {
            titel: "Bewerbungsserver",
            felder: [
                ["Schadensbild", "Die Offenlegung der Bewerbungen hätte beträchtliche Folgen. Das entspricht einem hohen Schutzbedarf."],
                ["Nach dem Update", "Die geprüfte Korrektur senkt die Wahrscheinlichkeit einer Offenlegung. Datenbestand und Folgen bleiben gleich."]
            ]
        },
        antworten: [
            {
                text: "Schutzbedarf normal, Eintrittswahrscheinlichkeit gesunken.",
                richtig: false
            },
            {
                text: "Schutzbedarf hoch, Eintrittswahrscheinlichkeit unverändert.",
                richtig: false
            },
            {
                text: "Schutzbedarf normal, Eintrittswahrscheinlichkeit unverändert.",
                richtig: false
            },
            {
                text: "Schutzbedarf hoch, Eintrittswahrscheinlichkeit gesunken.",
                richtig: true
            }
        ],
        hinweis: "Das Schließen der Lücke macht die betrachtete Offenlegung unwahrscheinlicher. Das Schadensausmaß einer Offenlegung wäre weiterhin beträchtlich. Der Schutzbedarf für Vertraulichkeit bleibt deshalb hoch.",
        lernfelder: ["lf04"],
        themen: ["schutzbedarf", "schwachstellen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q031",
        frage: "Welche Maßnahmen adressieren jeweils eines der beiden festgestellten Probleme direkt?",
        beispiel: {
            titel: "Auswertung einer Schulungsübung",
            felder: [
                ["Beobachtung", "Beschäftigte folgten dem Link in einer fingierten Mail auf eine fremde Anmeldeseite."],
                ["Kontoschutz", "Für das echte Portal reicht bisher das Kennwort. Künftig soll ein zweiter, phishingresistenter Faktor verlangt werden."]
            ]
        },
        antworten: [
            {
                text: "Das Anmeldeportal über das bekannte Lesezeichen öffnen.",
                richtig: true
            },
            {
                text: "Das Kontokennwort um einige Zeichen verlängern.",
                richtig: false
            },
            {
                text: "Einen FIDO2-Schlüssel als zweiten Faktor einsetzen.",
                richtig: true
            },
            {
                text: "Die Zahl der Anmeldeversuche pro Minute begrenzen.",
                richtig: false
            }
        ],
        hinweis: "Das Lesezeichen vermeidet die fremde Adresse. Ein für den echten Dienst registrierter FIDO2-Schlüssel bindet die Anmeldung an diesen Dienst. Länge und Versuchslimit helfen vor allem gegen das Erraten eines Kennworts.",
        lernfelder: ["lf04"],
        themen: ["passwoerter-mfa", "social-engineering"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf04q032",
        frage: "Welche Freigabeentscheidung passt zum Befund und zum Änderungsplan?",
        beispiel: {
            titel: "Sicherheitsupdate",
            felder: [
                ["Hersteller", "Die Korrektur ist ab Version 5.4 enthalten."],
                ["Bestand", "Gruppe A nutzt 5.3, Gruppe B nutzt 5.4. Der Pilot für A war erfolgreich."],
                ["Plan", "Betroffene Geräte nach erfolgreichem Test bis heute Abend aktualisieren. Danach die aktive Version kontrollieren."]
            ]
        },
        antworten: [
            {
                text: "Beide Gruppen heute aktualisieren und die Abnahme auf morgen legen.",
                richtig: false
            },
            {
                text: "Gruppe B heute aktualisieren und die Versionsliste von A abwarten.",
                richtig: false
            },
            {
                text: "Gruppe A heute aktualisieren und den aktiven Stand nachprüfen.",
                richtig: true
            },
            {
                text: "Gruppe A im nächsten Monatslauf aktualisieren und dann prüfen.",
                richtig: false
            }
        ],
        hinweis: "Gruppe A ist betroffen und hat den Test bestanden. Für diese Gruppe läuft die Frist heute ab. Gruppe B verwendet bereits den korrigierten Stand. Die Kontrolle nach der Verteilung prüft den Erfolg.",
        lernfelder: ["lf04"],
        themen: ["updates-patches", "schwachstellen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q033",
        frage: "Welche Zuordnung zur CIA-Triade passt zum unmittelbar ausgefallenen Schutzziel?",
        beispiel: {
            titel: "Stromausfall in der Klinik",
            felder: [
                ["Folge", "Die Station kann zwei Stunden lang keine Patientenakten öffnen."],
                ["Nachprüfung", "Die Einträge sind unverändert. Es gibt keinen Hinweis auf fremde Einsicht."]
            ]
        },
        antworten: [
            {
                text: "C für Confidentiality – geschützte Einsicht",
                richtig: false
            },
            {
                text: "I für Integrity – korrekte Einträge",
                richtig: false
            },
            {
                text: "A für Availability – rechtzeitiger Abruf",
                richtig: true
            },
            {
                text: "A für Authenticity – bestätigte Herkunft",
                richtig: false
            }
        ],
        hinweis: "Die Klinik kann ihre Einträge nicht rechtzeitig abrufen. Das A der CIA-Triade steht für Availability, also Verfügbarkeit. Die Herkunft der Daten ist bei diesem Ausfall nicht das Problem.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q034",
        frage: "Welches Prüfziel gehört unmittelbar zur Vertraulichkeit eines Vertrags?",
        antworten: [
            {
                text: "Sind Anhänge und Hauptteil vollständig?",
                richtig: false
            },
            {
                text: "Wer darf den vollständigen Vertrag lesen?",
                richtig: true
            },
            {
                text: "Ist die Vertragsfassung am Stichtag abrufbar?",
                richtig: false
            },
            {
                text: "Wer hat die Vertragsfassung freigegeben?",
                richtig: false
            }
        ],
        hinweis: "Vertraulichkeit begrenzt die Einsicht auf Berechtigte. Vollständigkeit, fristgerechter Abruf und die Zuordnung einer Freigabe sind eigene Prüfziele.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q035",
        frage: "Welcher Befund belegt bereits eine Verletzung der Vertraulichkeit der Gehaltsliste?",
        antworten: [
            {
                text: "Der Personalreferent kann seine Liste nicht öffnen.",
                richtig: false
            },
            {
                text: "Ein Beschäftigter ändert seine Bankdaten fehlerhaft.",
                richtig: false
            },
            {
                text: "Ein Gast betritt ohne Erlaubnis den leeren Aktenraum.",
                richtig: false
            },
            {
                text: "Ein Gast liest die Gehaltsliste auf dem Schreibtisch.",
                richtig: true
            }
        ],
        hinweis: "Der unbefugte Zutritt ist ein eigener Mangel. Die tatsächliche Einsicht in die Liste belegt die Offenlegung der Gehaltsdaten. Der Datenträger kann dabei auch Papier sein.",
        lernfelder: ["lf04"],
        themen: ["schutzziele", "zutritt-zugang-zugriff"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q036",
        frage: "Welche Kontrolle prüft die Integrität der übernommenen Lagerbestände am direktesten?",
        antworten: [
            {
                text: "Die Öffnungszeiten beider Systeme vergleichen.",
                richtig: false
            },
            {
                text: "Artikelnummern und Mengen mit der Quelle abgleichen.",
                richtig: true
            },
            {
                text: "Die aktiven Leserechte beider Systeme abgleichen.",
                richtig: false
            },
            {
                text: "Die Benutzerkonten der beiden Standorte vergleichen.",
                richtig: false
            }
        ],
        hinweis: "Der Abgleich zeigt fehlende Artikel und veränderte Mengen. Er prüft damit die Vollständigkeit und Richtigkeit der übernommenen Daten.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q037",
        frage: "Welcher Vergleich weist eindeutig auf einen Integritätsfehler bei der Übertragung hin?",
        beispiel: {
            titel: "Rechnungsübernahme",
            felder: [
                ["Abgleich", "Die geprüfte Originalrechnung und die direkt empfangene Datei werden verglichen. Die Buchung übernimmt den empfangenen Wert unverändert."]
            ]
        },
        antworten: [
            {
                text: "Der Empfänger sieht die Rechnung erst nach dem Versandtermin.",
                richtig: false
            },
            {
                text: "Die Empfangsstelle findet keinen Eintrag für den Absender.",
                richtig: false
            },
            {
                text: "Die empfangene Summe weicht von der freigegebenen Summe ab.",
                richtig: true
            },
            {
                text: "Ein zweiter Empfänger kann die übertragene Rechnung lesen.",
                richtig: false
            }
        ],
        hinweis: "Die abweichende Summe zeigt, dass der Inhalt des Originals nicht korrekt übernommen wurde. Verspätung betrifft die Verfügbarkeit, fremde Einsicht die Vertraulichkeit.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q038",
        frage: "Welches Ergebnis zeigt, dass das Ziel für die Verfügbarkeit der Zeiterfassung erreicht ist?",
        antworten: [
            {
                text: "Die Belegschaft kann pünktlich zu Schichtbeginn buchen.",
                richtig: true
            },
            {
                text: "Nur das Personalbüro kann alle Buchungen lesen.",
                richtig: false
            },
            {
                text: "Die gebuchten Zeiten stimmen mit der Vorlage überein.",
                richtig: false
            },
            {
                text: "Jede Buchung zeigt die Kennung der verwendeten Karte.",
                richtig: false
            }
        ],
        hinweis: "Verfügbarkeit bedeutet, dass Berechtigte den benötigten Dienst zum vorgesehenen Zeitpunkt nutzen können. Die anderen Ergebnisse betreffen Einsicht, Richtigkeit und Zuordnung.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q039",
        frage: "Welche Maßnahme erfüllt die geforderte Verfügbarkeit beim Ausfall eines einzelnen Rechners?",
        beispiel: {
            titel: "Warenausgabe",
            felder: [
                ["Vorgabe", "Nach einem Rechnerausfall muss die Ausgabe spätestens nach zehn Minuten wieder arbeiten können."],
                ["Test", "Alle vier Verfahren liefern vollständige Daten. Die genannten Zeiten umfassen den gesamten Ausfall."]
            ]
        },
        antworten: [
            {
                text: "Eine getrennte Kopie mit 40 Minuten Rückspielzeit",
                richtig: false
            },
            {
                text: "Ein Ersatzgerät mit 30 Minuten Einrichtungszeit",
                richtig: false
            },
            {
                text: "Ein Ersatzsystem mit fünf Minuten Umschaltzeit",
                richtig: true
            },
            {
                text: "Eine Sicherung mit 20 Minuten Wiederanlaufzeit",
                richtig: false
            }
        ],
        hinweis: "Nur fünf Minuten liegen innerhalb der erlaubten zehn Minuten. Ein gesicherter Datenbestand allein sagt noch nichts darüber aus, wie schnell der Dienst wieder läuft.",
        lernfelder: ["lf04"],
        themen: ["schutzziele", "datensicherung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q040",
        frage: "Wie ist der Schutzbedarf der Gehaltsliste für Vertraulichkeit und Verfügbarkeit einzustufen?",
        beispiel: {
            titel: "Monatsabrechnung",
            felder: [
                ["Leserechte", "Bei Einsicht durch andere Abteilungen drohen beträchtliche Nachteile für die Beschäftigten."],
                ["Ausfall", "Die Abrechnung kann am nächsten Tag weiterlaufen. Die Folgen des betrachteten Ausfalls sind begrenzt."],
                ["Schema", "Begrenzt bedeutet normal, beträchtlich bedeutet hoch."]
            ]
        },
        antworten: [
            {
                text: "Vertraulichkeit normal, Verfügbarkeit hoch",
                richtig: false
            },
            {
                text: "Vertraulichkeit hoch, Verfügbarkeit normal",
                richtig: true
            },
            {
                text: "Vertraulichkeit hoch, Verfügbarkeit hoch",
                richtig: false
            },
            {
                text: "Vertraulichkeit normal, Verfügbarkeit normal",
                richtig: false
            }
        ],
        hinweis: "Ein zu weit vergebenes Leserecht kann beträchtliche Nachteile verursachen. Eine kurze Unterbrechung hat hier begrenzte Folgen. Die Einstufung erfolgt für jedes Schutzziel getrennt.",
        lernfelder: ["lf04"],
        themen: ["schutzziele", "berechtigungen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q041",
        frage: "Welches Schutzziel und welche Stufe passen zum festgestellten Schaden?",
        beispiel: {
            titel: "Zahlungsfreigabe",
            felder: [
                ["Befund", "Die gespeicherte IBAN weicht von der freigegebenen Rechnung ab. Alle Dateien sind rechtzeitig abrufbar."],
                ["Schaden", "Eine Fehlüberweisung hätte beträchtliche, aber keine existenzbedrohenden Folgen."],
                ["Schema", "Begrenzt bedeutet normal, beträchtlich hoch und existenzbedrohend sehr hoch."]
            ]
        },
        antworten: [
            {
                text: "Vertraulichkeit mit hohem Schutzbedarf",
                richtig: false
            },
            {
                text: "Integrität mit normalem Schutzbedarf",
                richtig: false
            },
            {
                text: "Verfügbarkeit mit hohem Schutzbedarf",
                richtig: false
            },
            {
                text: "Integrität mit hohem Schutzbedarf",
                richtig: true
            }
        ],
        hinweis: "Die falsche Kontonummer verändert den Inhalt. Der beträchtliche Verlust begründet nach der Vorgabe einen hohen Integritätsbedarf. Ob jemand die Rechnung unbefugt gelesen hat, ist nicht belegt.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q042",
        frage: "Welche Bewertung ist allein durch das Ausfallprotokoll belegt?",
        beispiel: {
            titel: "Ausfall nach Ransomware",
            felder: [
                ["Zeitfenster", "Die Einsatzplanung war von 07:30 bis 10:00 Uhr unbenutzbar. Höchstens zwei Stunden sind zulässig."],
                ["Prüfstand", "Die Untersuchung des Datenabflusses und der wiederhergestellten Inhalte läuft noch."]
            ]
        },
        antworten: [
            {
                text: "Ein Datenabfluss hat die Vertraulichkeit verletzt.",
                richtig: false
            },
            {
                text: "Die Dauer des Ausfalls verletzt das Verfügbarkeitsziel.",
                richtig: true
            },
            {
                text: "Die wiederhergestellten Dateien sind fehlerhaft.",
                richtig: false
            },
            {
                text: "Die Herkunft der verschlüsselten Daten ist ungeklärt.",
                richtig: false
            }
        ],
        hinweis: "Die tatsächliche Unterbrechung dauert länger als die erlaubten zwei Stunden. Ob Daten abgeflossen sind oder der wiederhergestellte Inhalt fehlerhaft ist, muss gesondert geprüft werden.",
        lernfelder: ["lf04"],
        themen: ["schutzziele", "malware"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q043",
        frage: "Welches Maßnahmenpaar erfüllt die beiden Anforderungen am direktesten?",
        beispiel: {
            titel: "Preisliste vor Veröffentlichung",
            felder: [
                ["Einsicht", "Vor Freigabe darf nur der Einkauf die Liste lesen."],
                ["Änderung", "Jeder neue Preis muss vor der Übernahme von einer zweiten Person bestätigt werden."]
            ]
        },
        antworten: [
            {
                text: "Ein verschlüsseltes Laufwerk und ein zweiter Server",
                richtig: false
            },
            {
                text: "Eingeschränkte Leserechte und eine Ersatzleitung",
                richtig: false
            },
            {
                text: "Begrenzte Leserechte und ein Freigabeverfahren",
                richtig: true
            },
            {
                text: "Ein Freigabeverfahren und tägliche Sicherungen",
                richtig: false
            }
        ],
        hinweis: "Die Leserolle begrenzt die Einsicht. Eine unabhängige Freigabe vor der Übernahme schützt die Integrität der Änderung. Ein Ersatzserver oder eine Sicherung deckt diese Prüfung nicht ab.",
        lernfelder: ["lf04"],
        themen: ["schutzziele", "sicherheitsmassnahmen", "berechtigungen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q044",
        frage: "Welcher Eintrag benennt in der Risikoanalyse die Bedrohung für die Stromversorgung?",
        antworten: [
            {
                text: "Die gemeinsame Zuleitung der beiden Server",
                richtig: false
            },
            {
                text: "Der finanzielle Verlust bei Betriebsstillstand",
                richtig: false
            },
            {
                text: "Die fehlende Überbrückung bei Netzausfall",
                richtig: false
            },
            {
                text: "Die mögliche Unterbrechung des Stromnetzes",
                richtig: true
            }
        ],
        hinweis: "Die Unterbrechung ist das mögliche Ereignis. Eine fehlende Überbrückung ist eine Schwäche. Der finanzielle Verlust gehört zu den Folgen.",
        lernfelder: ["lf04"],
        themen: ["bedrohungen", "risiko"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q045",
        frage: "Welche Beobachtung zeigt, dass die Konten verschiedener Dienste voneinander abhängig bleiben?",
        beispiel: {
            titel: "Zwei getrennte Portale",
            felder: [
                ["Prüfziel", "Ein offengelegtes Kennwort soll nicht zugleich das Kennwort eines zweiten Portals verraten. Die Portale verwenden keine gemeinsame Anmeldung."]
            ]
        },
        antworten: [
            {
                text: "Die Dienste nutzen dieselbe Regel zur Mindestlänge.",
                richtig: false
            },
            {
                text: "Beide Konten verwenden ein identisches Kennwort.",
                richtig: true
            },
            {
                text: "Für beide Dienste sind persönliche Konten eingerichtet.",
                richtig: false
            },
            {
                text: "Die Anmeldung verlangt bei beiden Diensten zwei Faktoren.",
                richtig: false
            }
        ],
        hinweis: "Bei wiederverwendeten Kennwörtern kann die Offenlegung eines Geheimnisses weitere Konten gefährden. Gleiche Vorgaben zur Länge sagen nichts darüber aus, ob die Kennwörter identisch sind.",
        lernfelder: ["lf04"],
        themen: ["schwachstellen", "passwoerter-mfa"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q046",
        frage: "Welche Handlung erhöht hier das Risiko, dass eine manipulierte Datei auf dem Arbeitsplatz ausgeführt wird?",
        beispiel: {
            titel: "Unbekannte Rechnung",
            felder: [
                ["Hinweis", "Eine unerwartete Nachricht fordert die Buchhaltung auf, eine angehängte Rechnung sofort zu prüfen."]
            ]
        },
        antworten: [
            {
                text: "Die Bestellung über die bekannte Durchwahl klären.",
                richtig: false
            },
            {
                text: "Die Nachricht an die betriebliche Meldestelle geben.",
                richtig: false
            },
            {
                text: "Die Rechnungsnummer im Bestellsystem vergleichen.",
                richtig: false
            },
            {
                text: "Die Anlage zur Prüfung direkt am eigenen PC öffnen.",
                richtig: true
            }
        ],
        hinweis: "Beim direkten Öffnen wird eine ungeprüfte Datei auf dem Arbeitsplatz verarbeitet. Die anderen Schritte klären den Vorgang, ohne die Anlage dort zu öffnen.",
        lernfelder: ["lf04"],
        themen: ["risiko", "social-engineering", "malware"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q047",
        frage: "Welche Kontrolle setzt diese Vorgabe bereits am Netzwerkrand durch?",
        beispiel: {
            titel: "Standortnetz",
            felder: [
                ["Vorgabe", "Eingehende Verbindungen aus dem Internet dürfen nur für freigegebene Dienste die Netzgrenze passieren."]
            ]
        },
        antworten: [
            {
                text: "Das Rollenmodell des internen Kundenportals",
                richtig: false
            },
            {
                text: "Das Regelwerk der vorgeschalteten Firewall",
                richtig: true
            },
            {
                text: "Die Kontenrichtlinie des Anmeldeservers",
                richtig: false
            },
            {
                text: "Die Freigaberechte des internen Webservers",
                richtig: false
            }
        ],
        hinweis: "Die Firewall kann Verbindungen anhand festgelegter Netzmerkmale zulassen oder sperren. Anwendungsrollen und Dateirechte entscheiden erst über die Nutzung der jeweiligen Ressourcen.",
        lernfelder: ["lf04"],
        themen: ["sicherheitsmassnahmen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q048",
        frage: "Welcher Eintrag zeigt eine rollenbasierte Vergabe von Zugriffsrechten?",
        antworten: [
            {
                text: "Die Anmeldung setzt eine persönliche Chipkarte voraus.",
                richtig: false
            },
            {
                text: "Das System schreibt jede Kundenabfrage ins Protokoll.",
                richtig: false
            },
            {
                text: "Die Rolle Vertrieb erlaubt das Lesen der Kundenstammdaten.",
                richtig: true
            },
            {
                text: "Die Mitarbeiterin öffnet den Serverraum mit ihrem Dienstausweis.",
                richtig: false
            }
        ],
        hinweis: "Bei rollenbasierter Vergabe hängen die erlaubten Aktionen an einer Funktion wie dem Vertrieb. Eine Karte weist die Identität nach, ein Protokoll dokumentiert die Nutzung.",
        lernfelder: ["lf04"],
        themen: ["berechtigungen", "zutritt-zugang-zugriff"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q049",
        frage: "Welche Sicherung liefert den jüngsten nachweislich verwendbaren Stand für den Ersatzrechner?",
        beispiel: {
            titel: "SSD-Ausfall",
            felder: [
                ["Schaden", "Die einzige SSD des Arbeitsplatzes ist nicht mehr lesbar."],
                ["Protokoll", "Die NAS-Sicherung um 08 Uhr und das Archiv vom Vortag wurden erfolgreich zurückgespielt. Der Lauf um 09 Uhr brach ab."]
            ]
        },
        antworten: [
            {
                text: "Die lokale Kopie von 10 Uhr auf der defekten SSD",
                richtig: false
            },
            {
                text: "Die begonnene Kopie von 09 Uhr auf dem NAS",
                richtig: false
            },
            {
                text: "Die geprüfte Kopie von 08 Uhr auf dem NAS",
                richtig: true
            },
            {
                text: "Die getestete Kopie vom Vortag im Archiv",
                richtig: false
            }
        ],
        hinweis: "Die Kopie von 08 Uhr ist vollständig, geprüft und vom Defekt unabhängig. Die spätere Übertragung brach ab und die lokale Kopie liegt auf dem ausgefallenen Medium.",
        lernfelder: ["lf04"],
        themen: ["datensicherung", "sicherheitsmassnahmen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q050",
        frage: "Welcher Nachweis erlaubt die genaueste Zuordnung der Änderung zu einem Konto?",
        beispiel: {
            titel: "Geänderter Artikelpreis",
            felder: [
                ["Frage der Revision", "Welches Konto hat den Preis des Artikels 17 um 14 Uhr geändert?"]
            ]
        },
        antworten: [
            {
                text: "Die Liste der um 14 Uhr angemeldeten Konten",
                richtig: false
            },
            {
                text: "Die letzte Sicherung vor der Preisänderung",
                richtig: false
            },
            {
                text: "Die zum Ändern des Preises berechtigten Benutzerrollen",
                richtig: false
            },
            {
                text: "Der protokollierte Schreibvorgang mit Kontokennung",
                richtig: true
            }
        ],
        hinweis: "Die Anmeldung belegt eine Sitzung und eine Rolle beschreibt eine Erlaubnis. Erst das Änderungsprotokoll verbindet die konkrete Aktion mit einem Konto. Wer tatsächlich vor dem Gerät saß, ist damit allein noch nicht bewiesen.",
        lernfelder: ["lf04"],
        themen: ["sicherheitsmassnahmen", "berechtigungen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q051",
        frage: "Welche Schlussfolgerung ist durch beide Befunde gedeckt?",
        beispiel: {
            titel: "Mail mit falschem Absendernamen",
            felder: [
                ["Rückmeldung", "Eine Mitarbeiterin hielt die Mail für eine Anweisung ihres Vorgesetzten und öffnete die Anlage."],
                ["Schutzsoftware", "Die Anlage enthielt Schadsoftware. Der Start des enthaltenen Programms wurde vor der Ausführung blockiert."]
            ]
        },
        antworten: [
            {
                text: "Der Anhang wurde zugestellt und der Rechner ist infiziert.",
                richtig: false
            },
            {
                text: "Die Mail wurde abgewiesen und die Datei nie geöffnet.",
                richtig: false
            },
            {
                text: "Der Anhang wurde geöffnet und der Programmstart blockiert.",
                richtig: true
            },
            {
                text: "Die Datei wurde ausgeführt und das System danach bereinigt.",
                richtig: false
            }
        ],
        hinweis: "Die Täuschung hat zum Öffnen geführt. Das Protokoll belegt die Blockade dieses Starts. Ob es weitere Aktivitäten gab, lässt sich daraus allein nicht ableiten.",
        lernfelder: ["lf04"],
        themen: ["bedrohungen", "malware", "social-engineering", "sicherheitsmassnahmen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q052",
        frage: "Welche Einstufung ergibt sich für Vertraulichkeit und Integrität des Ersatzteilkatalogs?",
        beispiel: {
            titel: "Öffentlicher Ersatzteilkatalog",
            felder: [
                ["Einsicht", "Die Veröffentlichung ist vorgesehen. Die Folgen der Einsicht sind begrenzt."],
                ["Veränderung", "Fehlerhafte Zuordnungen bei sicherheitskritischen Teilen könnten zu einem existenzbedrohenden Rückruf führen."],
                ["Skala", "Begrenzte Folgen zählen als normal, beträchtliche als hoch und existenzbedrohende als sehr hoch."]
            ]
        },
        antworten: [
            {
                text: "Vertraulichkeit normal, Integrität sehr hoch",
                richtig: true
            },
            {
                text: "Vertraulichkeit sehr hoch, Integrität normal",
                richtig: false
            },
            {
                text: "Vertraulichkeit hoch, Integrität sehr hoch",
                richtig: false
            },
            {
                text: "Vertraulichkeit normal, Integrität hoch",
                richtig: false
            }
        ],
        hinweis: "Die veröffentlichten Preise dürfen gelesen werden. Fehlerhafte Teilenummern gefährden hier die Existenz des Betriebs. Öffentliche Inhalte können deshalb einen sehr hohen Schutzbedarf für Integrität haben.",
        lernfelder: ["lf04"],
        themen: ["schutzziele"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q053",
        frage: "Welche Folgerung für einen einzelnen Server ist durch die Gegenprobe begründet?",
        beispiel: {
            titel: "Zwei unabhängige Standorte",
            felder: [
                ["Dienst", "Der Ausfall des gesamten Dienstes verursacht beträchtliche Schäden und erfordert hohe Verfügbarkeit."],
                ["Gegenprobe", "Jeder Server enthält alle Daten mit gleichen Leserechten und kann die gesamte Last tragen. Beim Ausfall eines Servers bleiben die Folgen begrenzt."],
                ["Bewertung", "Begrenzte Folgen entsprechen normalem Schutzbedarf. Bewerte nur den Ausfall eines einzelnen Servers."]
            ]
        },
        antworten: [
            {
                text: "Wegen der Kopie sinkt die Vertraulichkeit auf normal.",
                richtig: false
            },
            {
                text: "Die Integrität des Dienstes sinkt durch die zweite Kopie.",
                richtig: false
            },
            {
                text: "Für den einzelnen Server genügt normale Verfügbarkeit.",
                richtig: true
            },
            {
                text: "Für den gesamten Dienst genügt normale Verfügbarkeit.",
                richtig: false
            }
        ],
        hinweis: "Der Dienst bleibt hoch eingestuft. Die getestete Übernahme begrenzt die Folgen eines einzelnen Ausfalls. Das ist der Verteilungseffekt. Für die Vertraulichkeit der beiden vollständigen Kopien gilt diese Begründung nicht.",
        lernfelder: ["lf04"],
        themen: ["schutzziele", "datensicherung", "zutritt-zugang-zugriff"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q054",
        frage: "Welche Schlussfolgerung darf das Team nach der Nachprüfung ziehen?",
        beispiel: {
            titel: "Nachkontrolle",
            felder: [
                ["Ausgangslage", "Veraltete Version, zu breite Netzfreigabe und wiederverwendete Kennwörter."],
                ["Nachweis", "Die neue Version ist aktiv. Die Netzregel und die Kennwörter sind unverändert."]
            ]
        },
        antworten: [
            {
                text: "Der neue Programmstand bestätigt die enge Netzfreigabe.",
                richtig: false
            },
            {
                text: "Die beiden offenen Befunde erfordern eine eigene Bewertung.",
                richtig: true
            },
            {
                text: "Der aktuelle Softwarestand schließt die drei Befunde ab.",
                richtig: false
            },
            {
                text: "Die Netzfreigabe wird erst nach dem Kennwortwechsel relevant.",
                richtig: false
            }
        ],
        hinweis: "Das Update behebt die Softwarelücke. Die zu breite Netzfreigabe und die wiederverwendeten Kennwörter bleiben eigene Schwächen. Für jede braucht das Team eine passende Maßnahme und eine Gegenprobe.",
        lernfelder: ["lf04"],
        themen: ["schwachstellen", "risiko", "updates-patches", "passwoerter-mfa"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q055",
        frage: "Welches Paket deckt Vorbeugung, Erkennung und Wiederherstellung jeweils mit einer eigenen Maßnahme ab?",
        antworten: [
            {
                text: "Anmeldeschutz, Rollenprüfung und Schulung",
                richtig: false
            },
            {
                text: "Sicherungsplan, Ersatzgerät und Rückspieltest",
                richtig: false
            },
            {
                text: "Anmeldeschutz, Alarmierung und Rückspieltest",
                richtig: true
            },
            {
                text: "Alarmierung, Protokollauswertung und Meldestelle",
                richtig: false
            }
        ],
        hinweis: "Der Anmeldeschutz wirkt vorbeugend, die Alarmierung macht Auffälligkeiten sichtbar und der Rückspieltest erprobt die Wiederherstellung. Drei Maßnahmen für dieselbe Phase lassen andere Aufgaben offen.",
        lernfelder: ["lf04"],
        themen: ["sicherheitsmassnahmen", "risiko"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q056",
        frage: "Wie fällt die Abnahme für den tolerierten Datenverlust und die Wiederanlaufzeit aus?",
        beispiel: {
            titel: "Wiederanlauf der Auftragsannahme",
            felder: [
                ["Vorgaben", "Maximal 30 Minuten Datenverlust (RPO) und 60 Minuten Ausfall (RTO)."],
                ["Protokoll", "Letzter nutzbarer Datenstand 08:40 Uhr. Ausfall 09:00 Uhr. Erste erfolgreiche Buchung 10:10 Uhr."]
            ]
        },
        antworten: [
            {
                text: "RPO eingehalten, RTO eingehalten.",
                richtig: false
            },
            {
                text: "RPO eingehalten, RTO überschritten.",
                richtig: true
            },
            {
                text: "RPO überschritten, RTO eingehalten.",
                richtig: false
            },
            {
                text: "RPO überschritten, RTO überschritten.",
                richtig: false
            }
        ],
        hinweis: "Von 08:40 bis 09:00 Uhr fehlen 20 Minuten Daten. Das liegt innerhalb des RPO von 30 Minuten. Bis 10:10 Uhr vergehen ab dem Ausfall 70 Minuten. Das RTO von 60 Minuten wird um zehn Minuten verfehlt.",
        lernfelder: ["lf04"],
        themen: ["schutzziele", "datensicherung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q057",
        frage: "Welcher Eintrag verbindet Schwachstelle, mögliche Folge und passende Gegenprobe für den nächsten Test?",
        beispiel: {
            titel: "Abnahme des Lagerdienstes",
            felder: [
                ["Schutzobjekt", "Der Versand braucht den Lagerdienst an einem zweiten Standort."],
                ["Befund", "Die Umschaltung zwischen den beiden Servern klappt. Beide nutzen dieselbe Standortleitung."],
                ["Risiko", "Eine Leitungsunterbrechung würde den gesamten Versand stoppen. Die IT soll genau diesen Fall absichern."]
            ]
        },
        antworten: [
            {
                text: "Gemeinsame Leitung, falsche Lagerdaten, Prüfsummen vergleichen.",
                richtig: false
            },
            {
                text: "Zwei Server, unbefugte Einsicht, Rollenfreigaben vergleichen.",
                richtig: false
            },
            {
                text: "Fehlende Sicherung, Datenverlust, letzten Stand zurückspielen.",
                richtig: false
            },
            {
                text: "Gemeinsame Leitung, Dienstausfall, Ersatzverbindung testen.",
                richtig: true
            }
        ],
        hinweis: "Die beiden Server teilen einen Übertragungsweg. Bei dessen Ausfall hilft die Umschaltung zwischen Servern nicht. Erst eine unabhängige Verbindung und ein Test unter Ausfallbedingungen prüfen diese Schwäche.",
        lernfelder: ["lf04"],
        themen: ["schutzobjekte", "bedrohungen", "schwachstellen", "risiko", "sicherheitsmassnahmen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q058",
        frage: "Welches Anliegen betrifft unmittelbar die informationelle Selbstbestimmung der Beschäftigten?",
        antworten: [
            {
                text: "Wer ist für die Sicherung der Personalakte zuständig?",
                richtig: false
            },
            {
                text: "Wer darf meine private Telefonnummer wofür verwenden?",
                richtig: true
            },
            {
                text: "Wann steht die Personalsoftware wieder zur Verfügung?",
                richtig: false
            },
            {
                text: "Wie wird der richtige Stand der Personalakte geprüft?",
                richtig: false
            }
        ],
        hinweis: "Informationelle Selbstbestimmung betrifft die Möglichkeit, grundsätzlich über Preisgabe und Verwendung eigener personenbezogener Daten zu bestimmen. Das bedeutet kein uneingeschränktes Vetorecht gegen jede gesetzlich erlaubte Verarbeitung.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q059",
        frage: "Bei welchem Datensatz lässt sich mit dem vorhandenen Verzeichnis eine natürliche Person bestimmen?",
        beispiel: {
            titel: "Verzeichnis im Betrieb",
            felder: [
                ["Zuordnung", "Im Personalbüro gibt es eine Liste mit Namen und Personalnummern. Im Gebäuderegister stehen Räume und Standorte. Es gibt keine Belegungspläne."]
            ]
        },
        antworten: [
            {
                text: "Die Temperaturmessung im leeren Technikraum",
                richtig: false
            },
            {
                text: "Der Tagesumsatz einer Filiale ohne Einzelbelege",
                richtig: false
            },
            {
                text: "Die Personalnummer auf einem Schichtzettel",
                richtig: true
            },
            {
                text: "Die allgemeine Postanschrift einer großen GmbH",
                richtig: false
            }
        ],
        hinweis: "Die Personalnummer lässt sich einer konkreten Person zuordnen. Auch ohne ausgeschriebenen Namen liegt ein Personenbezug vor. Die DSGVO schützt die Rechte und Freiheiten natürlicher Personen.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q060",
        frage: "Welche Frage bleibt beim Datenschutz trotz der geprüften technischen Schutzmaßnahmen offen?",
        beispiel: {
            titel: "Kundendatei",
            felder: [
                ["Geprüft", "Der Betrieb hat Leserechte, Änderungskontrolle und regelmäßige Wiederherstellungstests nachgewiesen."],
                ["Änderung", "Lieferadressen sollen erstmals für eine Werbeaktion verwendet werden."]
            ]
        },
        antworten: [
            {
                text: "Wie wird die Leseberechtigung technisch durchgesetzt?",
                richtig: false
            },
            {
                text: "Wie oft wird eine Wiederherstellung erprobt?",
                richtig: false
            },
            {
                text: "Wie werden Veränderungen an den Daten erkannt?",
                richtig: false
            },
            {
                text: "Ist der neue Verwendungszweck rechtlich gedeckt?",
                richtig: true
            }
        ],
        hinweis: "Ein geschützter Datenbestand kann trotzdem für einen unzulässigen Zweck verwendet werden. Für den neuen Einsatz sind insbesondere Zweckbindung und Rechtsgrundlage zu prüfen.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q061",
        frage: "Welche Bezeichnung gehört im Quellenverzeichnis zur Abkürzung DSGVO?",
        antworten: [
            {
                text: "Datenschutz-Gesetzesverordnung",
                richtig: false
            },
            {
                text: "Datensicherheits-Grundverordnung",
                richtig: false
            },
            {
                text: "Datenschutz-Grundverordnung",
                richtig: true
            },
            {
                text: "Datenschutz-Grundvorschrift",
                richtig: false
            }
        ],
        hinweis: "Die Verordnung (EU) 2016/679 trägt die Kurzbezeichnung Datenschutz-Grundverordnung. Das BDSG ist das deutsche Bundesdatenschutzgesetz.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q062",
        frage: "Welche Aussage beschreibt das Zusammenspiel von DSGVO und BDSG für ein Unternehmen in Deutschland?",
        antworten: [
            {
                text: "Das BDSG setzt die DSGVO wie eine Richtlinie in Kraft.",
                richtig: false
            },
            {
                text: "Das BDSG ergänzt die DSGVO bei nationalen Spielräumen.",
                richtig: true
            },
            {
                text: "Die DSGVO greift erst bei einer Lücke im BDSG.",
                richtig: false
            },
            {
                text: "Das BDSG gilt vorrangig bei rein deutschen Vorgängen.",
                richtig: false
            }
        ],
        hinweis: "Die DSGVO gilt unmittelbar. Das BDSG kann die unionsrechtlichen Vorgaben dort ergänzen oder konkretisieren, wo dies zulässig ist. Der Sitz in Deutschland allein begründet keinen allgemeinen Vorrang des BDSG.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q063",
        frage: "Im Inhaltsverzeichnis der DSGVO steht „Schlussbestimmungen“. Mit welchem Kapitel endet die Verordnung in ihrer ursprünglichen Fassung?",
        antworten: [
            {
                text: "Kapitel IX (9)",
                richtig: false
            },
            {
                text: "Kapitel X (10)",
                richtig: false
            },
            {
                text: "Kapitel XII (12)",
                richtig: false
            },
            {
                text: "Kapitel XI (11)",
                richtig: true
            }
        ],
        hinweis: "Die Schlussbestimmungen stehen in Kapitel XI. Das ist das elfte Kapitel. Die Kapitelnummer und die Nummer des letzten Artikels bezeichnen unterschiedliche Gliederungsebenen.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q064",
        frage: "Welche Fundstelle führt in der ursprünglichen DSGVO zum letzten Artikel über Inkrafttreten und Anwendung?",
        antworten: [
            {
                text: "Artikel 97",
                richtig: false
            },
            {
                text: "Artikel 99",
                richtig: true
            },
            {
                text: "Artikel 98",
                richtig: false
            },
            {
                text: "Artikel 100",
                richtig: false
            }
        ],
        hinweis: "Die Artikel der ursprünglichen Verordnung laufen von 1 bis 99. Artikel 99 nennt das Inkrafttreten und den Beginn der Anwendung. Die Erwägungsgründe haben eine eigene Nummerierung.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf04q065",
        frage: "Welche Angabe bezeichnet den letzten Erwägungsgrund der ursprünglichen DSGVO?",
        antworten: [
            {
                text: "Erwägungsgrund 172",
                richtig: false
            },
            {
                text: "Erwägungsgrund 174",
                richtig: false
            },
            {
                text: "Erwägungsgrund 173",
                richtig: true
            },
            {
                text: "Erwägungsgrund 171",
                richtig: false
            }
        ],
        hinweis: "Der einleitende Teil der ursprünglichen Verordnung endet mit Erwägungsgrund 173. Erwägungsgründe helfen bei der Auslegung. Die verbindlichen Regelungen stehen in den Artikeln.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q066",
        frage: "Welchen Spielraum eröffnet diese Art von DSGVO-Vorschrift?",
        beispiel: {
            titel: "Beschäftigtendaten",
            felder: [
                ["Auszug in eigenen Worten", "Artikel 88 erlaubt den Mitgliedstaaten unter bestimmten Voraussetzungen genauere Regeln für die Verarbeitung im Arbeitsverhältnis."],
                ["Auftrag", "Ordne die Funktion dieser Öffnungsklausel ein."]
            ]
        },
        antworten: [
            {
                text: "Ein Betrieb darf vom gesetzlichen Mindestschutz abweichen.",
                richtig: false
            },
            {
                text: "Ein Mitgliedstaat darf Artikel durch eigene Vorgaben ersetzen.",
                richtig: false
            },
            {
                text: "Die Aufsicht darf die nationale Geltung zeitlich begrenzen.",
                richtig: false
            },
            {
                text: "Ein Mitgliedstaat darf die erlaubten Einzelheiten regeln.",
                richtig: true
            }
        ],
        hinweis: "Eine Öffnungsklausel lässt nationale Regelungen in einem abgegrenzten Bereich und unter den vorgegebenen Bedingungen zu. Artikel 88 ist ein Beispiel für den Beschäftigungskontext.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q067",
        frage: "Welcher Vorgang fällt nach den Angaben in den sachlichen Anwendungsbereich der DSGVO?",
        beispiel: {
            titel: "Systemhaus",
            felder: [
                ["Kontext", "Ein Systemhaus in Bremen hat für Privatkunden eine Adresskartei. Für die unverkauften Geräte und die Musterhäuser gibt es weder Käufer noch zugeordnete Beschäftigte."]
            ]
        },
        antworten: [
            {
                text: "Die Auswertung anonymer, nicht rückführbarer Besucherzahlen",
                richtig: false
            },
            {
                text: "Die Zuordnung von Aufträgen zu Privatkunden per Software",
                richtig: true
            },
            {
                text: "Die automatische Prüfung der Seriennummern unverkaufter PCs",
                richtig: false
            },
            {
                text: "Die Speicherung der Maße von noch unbebauten Musterhäusern",
                richtig: false
            }
        ],
        hinweis: "Die Auftragsdaten beziehen sich auf identifizierbare Menschen und werden automatisiert verarbeitet. Bei den übrigen Vorgängen fehlt nach den Angaben der Personenbezug.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q068",
        frage: "Welche Bearbeitung enthält einen automatisierten Verarbeitungsschritt mit personenbezogenen Daten?",
        antworten: [
            {
                text: "Ein Mitarbeiter sortiert Mitgliedskarten von Hand.",
                richtig: false
            },
            {
                text: "Eine Kollegin liest Papierformulare und markiert Fehler.",
                richtig: false
            },
            {
                text: "Eine Software sortiert erfasste Anträge nach Nachnamen.",
                richtig: true
            },
            {
                text: "Ein Team überträgt Namen mit Stift in ein Register.",
                richtig: false
            }
        ],
        hinweis: "Die Software ordnet die Namen nach einer Regel. Dass die Anträge zuvor von Hand angenommen wurden, ändert daran nichts. Auch rein manuelle Ablagen können unter anderen Voraussetzungen erfasst sein.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q069",
        frage: "Welche Begründung erklärt, warum der Vorgang bereits vor dem Anlegen des Papierregisters erfasst ist?",
        beispiel: {
            titel: "Eingangsstelle",
            felder: [
                ["Ablauf", "Eine Firma scannt unsortierte Anträge mit Namen in einzelne Bilddateien und speichert sie lokal. Eine Texterkennung ist ausgeschaltet."],
                ["Papierablage", "Ob ein Papierregister angelegt wird, ist noch offen."]
            ]
        },
        antworten: [
            {
                text: "Die Papierformulare liegen nach Eingangsmonat sortiert.",
                richtig: false
            },
            {
                text: "Die Personalabteilung hat ein späteres Register geplant.",
                richtig: false
            },
            {
                text: "Die Scans mit den Namen werden elektronisch gespeichert.",
                richtig: true
            },
            {
                text: "Der Scanner hat eine Verbindung zum Unternehmensnetz.",
                richtig: false
            }
        ],
        hinweis: "Beim Digitalisieren und elektronischen Speichern verarbeitet das Unternehmen personenbezogene Daten automatisiert. Dafür braucht es weder eine Texterkennung noch eine Verbindung zum Internet.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q070",
        frage: "Wann erfasst Artikel 2 Absatz 1 auch eine rein manuelle Bearbeitung in einem Betrieb?",
        antworten: [
            {
                text: "Wenn mehrere Beschäftigte die Unterlagen lesen können.",
                richtig: false
            },
            {
                text: "Wenn die Blätter in eine geordnete Kartei kommen sollen.",
                richtig: true
            },
            {
                text: "Wenn die Blätter in einem abschließbaren Schrank liegen.",
                richtig: false
            },
            {
                text: "Wenn der Betrieb die Unterlagen länger als ein Jahr aufhebt.",
                richtig: false
            }
        ],
        hinweis: "Bei manueller Verarbeitung können vorhandene oder geplante Dateisysteme maßgeblich sein. Entscheidend ist eine nach Kriterien zugängliche Sammlung personenbezogener Daten. Ein Schloss oder die Aufbewahrungsdauer genügt dafür nicht.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q071",
        frage: "Welcher Umstand macht die Papierablage hier zu einem Dateisystem im Sinne der DSGVO?",
        beispiel: {
            titel: "Arztpraxis",
            felder: [
                ["Ablage", "Die Praxis ordnet Papierakten nach Familiennamen und bei gleichen Namen nach Geburtsdatum."],
                ["Zugriff", "Die Beschäftigten suchen die passende Akte ohne elektronische Hilfe in einem verschlossenen Schrank."]
            ]
        },
        antworten: [
            {
                text: "Das Praxispersonal hält die Schränke verschlossen.",
                richtig: false
            },
            {
                text: "Die Praxis hat für die Akten feste Aufbewahrungsfristen.",
                richtig: false
            },
            {
                text: "Die Akten enthalten besonders sensible Gesundheitsdaten.",
                richtig: false
            },
            {
                text: "Name und Geburtsdatum ermöglichen die gezielte Suche.",
                richtig: true
            }
        ],
        hinweis: "Entscheidend ist der strukturierte Zugang nach festgelegten Kriterien. Ein solches Dateisystem kann aus Papier bestehen. Die Sensibilität der Daten und die Sicherung des Schranks sind andere Fragen.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q072",
        frage: "Welche Änderung würde die bisher unstrukturierte Sammlung eindeutig zu einem Dateisystem machen?",
        beispiel: {
            titel: "Rückrufnotizen",
            felder: [
                ["Stand", "Auf den Papierzetteln stehen Namen und Telefonnummern. Die Zettel liegen lose und unsortiert in einer Box."],
                ["Annahme", "Bisher ist weder eine strukturierte Ablage noch eine elektronische Verarbeitung geplant."]
            ]
        },
        antworten: [
            {
                text: "Die Zettel gemeinsam in einen abschließbaren Schrank legen.",
                richtig: false
            },
            {
                text: "Die Zettel in getrennte Umschläge ohne Beschriftung stecken.",
                richtig: false
            },
            {
                text: "Die Zettel nach Kundennummern ordnen und so auffindbar machen.",
                richtig: true
            },
            {
                text: "Die Zettel in einer größeren, weiterhin unsortierten Box sammeln.",
                richtig: false
            }
        ],
        hinweis: "Die Angaben sind personenbezogen. Für die Einordnung als Dateisystem kommt die gezielte Auffindbarkeit nach Kriterien hinzu. Schon die geplante Aufnahme in eine solche Kartei kann für Artikel 2 relevant sein.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q073",
        frage: "Bei welcher Nutzung eines digitalen Adressbuchs greift die Ausnahme für ausschließlich persönliche oder familiäre Tätigkeiten?",
        antworten: [
            {
                text: "Eine Trainerin führt die Mitgliederliste für ihren Verein.",
                richtig: false
            },
            {
                text: "Ein Vermieter organisiert die Kontakte seiner Mietverwaltung.",
                richtig: false
            },
            {
                text: "Ein Händler pflegt Kundenadressen auf dem Privathandy.",
                richtig: false
            },
            {
                text: "Ein Bruder verwaltet damit die Gäste der Familienfeier.",
                richtig: true
            }
        ],
        hinweis: "Für die Ausnahme nach Artikel 2 Absatz 2 Buchstabe c kommt es auf den rein privaten oder familiären Zweck an. Ein privates Gerät macht geschäftliche oder vereinsbezogene Arbeit nicht zur Familienangelegenheit.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q074",
        frage: "Welche Angaben sind hier vom Schutz der DSGVO erfasst, wenn du den Personenbezug für beide Menschen getrennt beurteilst?",
        beispiel: {
            titel: "Nachlassverwaltung",
            felder: [
                ["Datenbank", "Ein Unternehmen in Deutschland speichert den Sterbetag eines Verstorbenen und die dienstliche Telefonnummer der namentlich erfassten Ansprechpartnerin."],
                ["Abgrenzung", "Der Sterbetag enthält hier keine Angaben über weitere Personen."]
            ]
        },
        antworten: [
            {
                text: "Die Daten beider Personen wegen des gemeinsamen Vorgangs",
                richtig: false
            },
            {
                text: "Die Kontaktdaten der lebenden Ansprechpartnerin allein",
                richtig: true
            },
            {
                text: "Die Angaben zum Verstorbenen wegen der Archivierung",
                richtig: false
            },
            {
                text: "Keiner der Einträge wegen des Bezugs zum Nachlass",
                richtig: false
            }
        ],
        hinweis: "Erwägungsgrund 27 nimmt Daten Verstorbener aus dem Schutz der DSGVO aus. Angaben über die lebende Person bleiben personenbezogen. Andere Vorschriften zum Umgang mit Daten Verstorbener sind gesondert zu prüfen.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q075",
        frage: "Welcher Umstand spricht für die Anwendung von Artikel 3 Absatz 2 Buchstabe b auf diesen Dienst?",
        beispiel: {
            titel: "Analysedienst ohne EU-Niederlassung",
            felder: [
                ["Verfahren", "Der Anbieter zeichnet gezielt die Wege einzelner Nutzer in Berliner Geschäften auf und bildet daraus persönliche Interessenprofile."],
                ["Prüfauftrag", "Beurteile die Verarbeitung im Zusammenhang mit dieser Beobachtung."]
            ]
        },
        antworten: [
            {
                text: "Die Nutzerinnen besitzen die Staatsangehörigkeit eines EU-Landes.",
                richtig: false
            },
            {
                text: "Die Internetseite lässt sich über einen deutschen Anbieter aufrufen.",
                richtig: false
            },
            {
                text: "Der Dienst beobachtet gezielt das Verhalten von Personen in der EU.",
                richtig: true
            },
            {
                text: "Der Dienst speichert die Nutzungsdaten in einem Land außerhalb der EU.",
                richtig: false
            }
        ],
        hinweis: "Bei der Verhaltensbeobachtung zählt, wo sich die Menschen befinden und wo das beobachtete Verhalten stattfindet. Die Staatsangehörigkeit und der Serverstandort entscheiden das für sich allein nicht.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf04q076",
        frage: "Welche beiden Prüfungen klären zuerst, ob eine geschäftliche Verarbeitung unter Artikel 2 und 3 der DSGVO fällt?",
        antworten: [
            {
                text: "Rechtsgrundlage und zulässige Speicherdauer",
                richtig: false
            },
            {
                text: "Zweckbindung und Datenminimierung",
                richtig: false
            },
            {
                text: "Sachlicher und räumlicher Anwendungsbereich",
                richtig: true
            },
            {
                text: "Auskunftsrecht und Recht auf Löschung",
                richtig: false
            }
        ],
        hinweis: "Artikel 2 fragt nach der Art der Verarbeitung und möglichen Ausnahmen. Artikel 3 bestimmt den räumlichen Bezug. Die weiteren Fragen betreffen die zulässige Durchführung und die Rechte der Menschen.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf04q077",
        frage: "Welches Merkmal begründet hier am deutlichsten den Bezug zum Markt in der EU nach Artikel 3 Absatz 2 Buchstabe a?",
        beispiel: {
            titel: "Onlineshop aus den USA",
            felder: [
                ["Anbieter", "Das Unternehmen hat keine Niederlassung in der EU. Website und Bestellsystem laufen in den USA."],
                ["Vertrieb", "Es schaltet gezielt Werbung für Deutschland und bietet den Versand nach Deutschland an."],
                ["Bestellung", "Eine Kundin in Bremen gibt für diesen Kauf ihren Namen und ihre Lieferanschrift an."]
            ]
        },
        antworten: [
            {
                text: "Die Internetseite ist in Deutschland technisch erreichbar.",
                richtig: false
            },
            {
                text: "Der Shop wirbt gezielt in Deutschland und liefert dorthin.",
                richtig: true
            },
            {
                text: "Der Shop verwendet eine international übliche Domainendung.",
                richtig: false
            },
            {
                text: "Der Kundendienst nimmt Anfragen über das Internet an.",
                richtig: false
            }
        ],
        hinweis: "Werbung und Lieferung nach Deutschland zeigen die gezielte Ausrichtung auf Personen in der EU. Die Verarbeitung der Bestelldaten hängt mit diesem Angebot zusammen. Bloße Erreichbarkeit der Website wäre dafür zu wenig.",
        lernfelder: ["lf04"],
        themen: ["datenschutz"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    }
];
