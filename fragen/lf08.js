const lf08Fragen = [
    {
        id: "lf08q001",
        frage: "Welche Zeile übernimmt beide Angaben an die richtige Stelle im neuen Katalog?",
        beispiel: {
            titel: "Feldzuordnung · Schulgeräte",
            felder: [
                ["Quelldaten", "Bisheriger Raum 12, neuer Raum 14, Inventarnummer 007"],
                ["Zieldatei", "Inventarnummer und aktueller Raum, getrennt durch ein Semikolon"]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "007;14",
                richtig: true
            },
            {
                text: "14;007",
                richtig: false
            },
            {
                text: "007;12",
                richtig: false
            },
            {
                text: "12;007",
                richtig: false
            }
        ],
        hinweis: "Die erste Zielspalte braucht die Inventarnummer mit beiden führenden Nullen. In die zweite gehört der aktuelle Raum 14. Der bisherige Raum 12 dient hier nur dem Vergleich.",
        lernfelder: ["lf08"],
        themen: ["datenaustausch"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q002",
        frage: "Welche Angaben muss das Team noch festlegen, damit beide Programme dieselbe Datei gleich interpretieren?",
        beispiel: {
            titel: "Schnittstellenentwurf · Bestandsabgleich",
            felder: [
                ["Lieferung", "Täglich eine CSV-Datei mit allen zehn Testgeräten in UTF-8"],
                ["Spalten", "Inventarnummer, Raum, Datum des letzten Raumwechsels"]
            ]
        },
        antworten: [
            {
                text: "Welche Geräte täglich zum vereinbarten Export gehören",
                richtig: false
            },
            {
                text: "Welches Zeichen die einzelnen Spalten voneinander trennt",
                richtig: true
            },
            {
                text: "Wie oft die Schule ihren Gesamtbestand bereitstellt",
                richtig: false
            },
            {
                text: "Welches Datumsformat für den letzten Raumwechsel gilt",
                richtig: true
            }
        ],
        hinweis: "CSV allein legt die Vereinbarungen der beiden Programme hier nicht vollständig fest. Ein falsches Trennzeichen verschiebt die Spalten. Bei 03/04/2026 ist ohne Datumsregel sogar der Monat unklar. Umfang und Turnus sind bereits bekannt.",
        lernfelder: ["lf08"],
        themen: ["schnittstellen", "datenaustausch"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q003",
        frage: "Welchen Zugang meint die Schule mit der Programmierschnittstelle (API) für den direkten Abruf?",
        beispiel: {
            titel: "Anforderung · Raumabfrage",
            felder: [
                ["Ablauf", "Die Helpdesk-Software soll bei einem Anruf den aktuellen Raum direkt beim Katalogdienst abfragen. Die Eingabe erfolgt einmal im Helpdesk."]
            ]
        },
        antworten: [
            {
                text: "Die Suchmaske für die manuelle Abfrage im Browser",
                richtig: false
            },
            {
                text: "Die tägliche Bestandsdatei im Austauschordner",
                richtig: false
            },
            {
                text: "Die dokumentierte Abruffunktion für den Helpdesk-Client",
                richtig: true
            },
            {
                text: "Die Bildschirmansicht mit dem aktuellen Raumplan",
                richtig: false
            }
        ],
        hinweis: "API steht für Application Programming Interface. Hier ruft ein Programm eine festgelegte Funktion eines anderen Programms auf. Die tägliche Datei liefert dagegen einen älteren Stand.",
        lernfelder: ["lf08"],
        themen: ["api"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q004",
        frage: "Welche Änderung braucht der Helpdesk-Client nach diesem Umbau?",
        beispiel: {
            titel: "Umbau · Gerätekatalog",
            felder: [
                ["Intern", "Die Schul-IT verteilt die Daten auf zwei Tabellen und ändert den internen Schlüssel."],
                ["Nach außen", "Die API nimmt weiterhin dieselbe Inventarnummer an und liefert dieselben Felder."]
            ]
        },
        antworten: [
            {
                text: "Er muss den neuen Tabellennamen in die Abfrage eintragen.",
                richtig: false
            },
            {
                text: "Er kann die bisherige Anfrage und Auswertung beibehalten.",
                richtig: true
            },
            {
                text: "Er muss den Raum künftig aus zwei Tabellen zusammenführen.",
                richtig: false
            },
            {
                text: "Er muss die Inventarnummer durch den neuen Schlüssel ersetzen.",
                richtig: false
            }
        ],
        hinweis: "Der Client kennt den vereinbarten Aufruf und die Antwortfelder. Der Katalogdienst übernimmt die Zuordnung zur neuen Datenbankstruktur. Solange das vereinbarte Verhalten gleich bleibt, kann der Client weiterarbeiten.",
        lernfelder: ["lf08"],
        themen: ["api", "schnittstellen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q005",
        frage: "Welche Anfrage ruft über die REST-API den Datensatz von Gerät 42 samt Inhalt ab?",
        beispiel: {
            titel: "API-Auszug · Einzelgerät",
            felder: [
                ["Pfad", "/geraete/{id} mit der internen Geräte-ID"],
                ["Datensatz", "Geräte-ID 42, Raum 24"]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "HEAD /geraete/42",
                richtig: false
            },
            {
                text: "GET /geraete/24",
                richtig: false
            },
            {
                text: "POST /geraete/42",
                richtig: false
            },
            {
                text: "GET /geraete/42",
                richtig: true
            }
        ],
        hinweis: "GET fordert die Darstellung der angegebenen Ressource an. HEAD liefert keinen Antwortinhalt. Der Pfad muss die interne ID 42 enthalten, auch wenn das Gerät in Raum 24 steht.",
        lernfelder: ["lf08"],
        themen: ["rest-api", "http-methoden"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q006",
        frage: "Welche Aufrufe passen zum Vertrag dieser Geräte-API?",
        beispiel: {
            titel: "Auszug · Unterstützte Aktionen",
            felder: [
                ["Sammlung /geraete", "Neue Geräte anlegen, die ID vergibt der Dienst."],
                ["Eintrag /geraete/{id}", "Abrufen, vollständig ersetzen oder entfernen. Teiländerungen sind gesperrt."]
            ]
        },
        antworten: [
            {
                text: "GET /geraete/42 zum Lesen des Geräts",
                richtig: true
            },
            {
                text: "PUT /geraete/42 zum Ändern nur des Raums",
                richtig: false
            },
            {
                text: "POST /geraete zum Anlegen eines Geräts",
                richtig: true
            },
            {
                text: "DELETE /geraete/42 zum Entfernen des Geräts",
                richtig: true
            }
        ],
        hinweis: "GET liest hier ein Gerät. POST an die Sammlung legt eines an, DELETE entfernt es unter der angegebenen Adresse. Für PUT verlangt dieser Dienst den vollständigen Zustand. Eine einzelne Raumangabe reicht dafür nicht.",
        lernfelder: ["lf08"],
        themen: ["http-methoden", "rest-api"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q007",
        frage: "Welchen Datentyp hat der Wert von „raum“ in dieser JSON-Antwort?",
        beispiel: {
            titel: "Antwort · Gerät 42",
            text: "{\n  \"id\": 42,\n  \"raum\": \"14\",\n  \"ports\": [1, 2]\n}"
        },
        antworten: [
            {
                text: "Eine ganze Zahl mit dem Wert 14",
                richtig: false
            },
            {
                text: "Eine Zeichenkette mit dem Inhalt 14",
                richtig: true
            },
            {
                text: "Eine Liste mit dem Eintrag 14",
                richtig: false
            },
            {
                text: "Ein Objekt mit dem Schlüssel 14",
                richtig: false
            }
        ],
        hinweis: "Die doppelten Anführungszeichen machen „14“ zu einer Zeichenkette. Der Wert von „id“ steht ohne Anführungszeichen und ist eine Zahl. Die eckigen Klammern gehören zur Liste der Anschlüsse.",
        lernfelder: ["lf08"],
        themen: ["json"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q008",
        frage: "Welches JSON-Objekt erfüllt beide Typvorgaben für das Testgerät?",
        beispiel: {
            titel: "Importvertrag · Gerät 007",
            felder: [
                ["nr", "Exakt drei Ziffern als Text"],
                ["aktiv", "Das Gerät ist aktiv. Der Dienst erwartet einen booleschen Wert."]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "{\"nr\":7,\"aktiv\":true}",
                richtig: false
            },
            {
                text: "{\"nr\":\"007\",\"aktiv\":\"true\"}",
                richtig: false
            },
            {
                text: "{\"nr\":\"007\",\"aktiv\":true}",
                richtig: true
            },
            {
                text: "{\"nr\":\"007\",\"aktiv\":1}",
                richtig: false
            }
        ],
        hinweis: "Alle vier Beispiele lassen sich als JSON lesen. Nur die Zeichenkette \"007\" bewahrt beide Nullen. Der Wahrheitswert true steht ohne Anführungszeichen. Die Zahl 1 und der Text \"true\" haben andere Datentypen.",
        lernfelder: ["lf08"],
        themen: ["json"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf08q009",
        frage: "Wo steht der aktuelle Raum des Geräts in diesem XML-Auszug?",
        beispiel: {
            titel: "Bestandsmeldung · XML",
            text: "<geraet id=\"42\">\n  <raum>\n    <vorher>12</vorher>\n    <aktuell>14</aktuell>\n  </raum>\n</geraet>"
        },
        antworten: [
            {
                text: "Im Attribut id des Elements geraet",
                richtig: false
            },
            {
                text: "Im Text des Elements vorher",
                richtig: false
            },
            {
                text: "Im Attribut nr des Elements raum",
                richtig: false
            },
            {
                text: "Im Text des Elements aktuell",
                richtig: true
            }
        ],
        hinweis: "Das Element raum enthält die beiden untergeordneten Elemente vorher und aktuell. Der Text 14 steht zwischen dem Start- und End-Tag von aktuell. Das Attribut id bezeichnet das Gerät.",
        lernfelder: ["lf08"],
        themen: ["xml"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q010",
        frage: "Welche CSV-Zeile ergibt genau die drei vorgegebenen Feldwerte?",
        beispiel: {
            titel: "CSV-Import · Komma als Trennzeichen",
            felder: [
                ["Spalte 1", "007"],
                ["Spalte 2", "PC, West"],
                ["Spalte 3", "14"]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "007,PC, West,14",
                richtig: false
            },
            {
                text: "007,\"PC, West\",14",
                richtig: true
            },
            {
                text: "007,\"PC, West,14\"",
                richtig: false
            },
            {
                text: "\"007,PC\", West,14",
                richtig: false
            }
        ],
        hinweis: "Das Komma im Gerätenamen gehört zum Text. Doppelte Anführungszeichen um PC, West halten den Namen in einem Feld. Ohne diese Begrenzung entstehen vier Spalten.",
        lernfelder: ["lf08"],
        themen: ["csv"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q011",
        frage: "Welche Darstellungen bewahren die Zuordnung beider Netzanschlüsse zu Gerät 42?",
        beispiel: {
            titel: "Formatauswahl · Netzwerkanschlüsse",
            felder: [
                ["Bestand", "Gerät 42 hat zwei Anschlüsse. Im selben Raum stehen weitere Geräte."],
                ["Eindeutige Zuordnung", "Nur die Geräte-ID identifiziert das Gerät."]
            ]
        },
        antworten: [
            {
                text: "JSON mit einer Liste beider Anschlüsse im Geräteobjekt",
                richtig: true
            },
            {
                text: "CSV mit je einer Zeile pro Anschluss und der Raumnummer als Schlüssel",
                richtig: false
            },
            {
                text: "XML mit zwei Anschluss-Elementen im selben Geräte-Element",
                richtig: true
            },
            {
                text: "CSV mit je einer Zeile pro Anschluss und derselben Geräte-ID",
                richtig: true
            }
        ],
        hinweis: "JSON und XML können die Anschlüsse direkt unter dem Gerät gruppieren. In einer flachen Tabelle erhält jede Anschlusszeile die Geräte-ID. Ein Raum kann mehrere Geräte enthalten und reicht für die Zuordnung nicht aus.",
        lernfelder: ["lf08"],
        themen: ["datenformate-vergleich", "json", "xml", "csv"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q012",
        frage: "Welcher Schritt ist aus Sicht des neuen Katalogs der Datenimport?",
        beispiel: {
            titel: "Datenweg · Schulprojekt",
            felder: [
                ["Ablauf", "Altprogramm → Austauschordner → neuer Katalog → Kontrollausgabe"]
            ]
        },
        antworten: [
            {
                text: "Das Altprogramm schreibt die Geräteliste in eine Datei.",
                richtig: false
            },
            {
                text: "Die Schul-IT kopiert die Liste in den Austauschordner.",
                richtig: false
            },
            {
                text: "Der Katalog liest die Zeilen in den eigenen Bestand ein.",
                richtig: true
            },
            {
                text: "Der Katalog schreibt seinen Bestand in eine neue Datei.",
                richtig: false
            }
        ],
        hinweis: "Die Richtung hängt vom betrachteten System ab. Das Altprogramm exportiert die Daten. Erst beim Einlesen in den eigenen Bestand importiert der Katalog sie. Der Transport der Datei liegt dazwischen.",
        lernfelder: ["lf08"],
        themen: ["import-export"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q013",
        frage: "Welche Einstellungen müssen für den nächsten Import geändert werden?",
        beispiel: {
            titel: "Importprofil · Gerätebestand",
            felder: [
                ["Export", "UTF-8 mit Kopfzeile und Semikolon. Die erste Gerätenummer lautet 007."],
                ["Bisheriges Profil", "Windows-1252, Komma, erste Zeile als Überschrift, nr als Text"]
            ]
        },
        antworten: [
            {
                text: "Die Datei beim Einlesen als UTF-8 decodieren.",
                richtig: true
            },
            {
                text: "Die erste Zeile als Gerätezeile übernehmen.",
                richtig: false
            },
            {
                text: "Die Spalte nr als ganze Zahl behandeln.",
                richtig: false
            },
            {
                text: "Das Semikolon als Feldtrenner auswählen.",
                richtig: true
            }
        ],
        hinweis: "Die Codierung und das Trennzeichen müssen mit dem Export übereinstimmen. Die erste Zeile enthält Überschriften. Als Text behält 007 beide führenden Nullen.",
        lernfelder: ["lf08"],
        themen: ["import-export", "zeichencodierung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q014",
        frage: "Welche Ursache erklärt, dass die beiden Vorschauen bei gleichem Dateiinhalt unterschiedliche Raumnamen zeigen?",
        beispiel: {
            titel: "Fehlersuche · Vorschau derselben Datei",
            felder: [
                ["Programm A", "007 · Küche · 14"],
                ["Programm B", "007 · KÃ¼che · 14"],
                ["Abgleich", "Beide lesen dieselben drei Felder in derselben Reihenfolge."]
            ]
        },
        antworten: [
            {
                text: "Die Programme trennen die Spalten an verschiedenen Zeichen.",
                richtig: false
            },
            {
                text: "Die Programme ordnen die Felder in anderer Reihenfolge zu.",
                richtig: false
            },
            {
                text: "Die Programme deuten dieselben Bytes als verschiedene Zeichen.",
                richtig: true
            },
            {
                text: "Die Programme verwenden unterschiedliche Zeichen für Textfelder.",
                richtig: false
            }
        ],
        hinweis: "Eine Zeichencodierung legt fest, wie Bytes in Zeichen übersetzt werden. Wenn dieselbe Datei bei gleicher Feldaufteilung einmal Küche und einmal KÃ¼che zeigt, prüfe die beim Lesen gewählte Codierung.",
        lernfelder: ["lf08"],
        themen: ["zeichencodierung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf08q015",
        frage: "Wie viele Bytes belegt der Raumname in UTF-8 ohne Anführungszeichen und Zeilenumbruch?",
        beispiel: {
            titel: "Speicherbedarf · UTF-8",
            felder: [
                ["Raumname", "Küche"],
                ["Vorgabe", "K, c, h und e benötigen je 1 Byte. Das ü belegt 2 Bytes."]
            ]
        },
        antworten: [
            {
                text: "5 Byte",
                richtig: false
            },
            {
                text: "7 Byte",
                richtig: false
            },
            {
                text: "8 Byte",
                richtig: false
            },
            {
                text: "6 Byte",
                richtig: true
            }
        ],
        hinweis: "K, c, h und e belegen zusammen vier Bytes. Für ü kommen zwei hinzu. Der Name hat fünf Zeichen und benötigt sechs Bytes. Ein Feld mit einer Grenze von fünf Bytes wäre zu klein.",
        lernfelder: ["lf08"],
        themen: ["zeichencodierung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q016",
        frage: "Welches einzelne Datenbankrecht genügt für die Anzeige und begrenzt den Zugriff am stärksten?",
        beispiel: {
            titel: "Datenbankzugriff · Helpdesk",
            felder: [
                ["Anmeldung", "Das Konto kann sich bereits mit beiden Datenbanken verbinden."],
                ["Anzeige", "Inventar.dbo.geraete_anzeige liefert die aktuellen Nummern und Räume. Test.dbo.geraete_anzeige enthält Übungsdaten."]
            ]
        },
        antworten: [
            {
                text: "Lesen aller Tabellen der Datenbank Inventar",
                richtig: false
            },
            {
                text: "Lesen der Ansicht dbo.geraete_anzeige in Inventar",
                richtig: true
            },
            {
                text: "Lesen und Ändern von dbo.geraete_anzeige in Inventar",
                richtig: false
            },
            {
                text: "Lesen der Ansicht dbo.geraete_anzeige in Test",
                richtig: false
            }
        ],
        hinweis: "Die Ansicht in Inventar stellt genau die benötigten Felder bereit. Ein Leserecht darauf genügt für die Abfrage. Die gleichnamige Ansicht in Test liefert andere Daten. Zusätzliche Tabellen und Schreibrechte sind für die Anzeige unnötig.",
        lernfelder: ["lf08"],
        themen: ["datenbankzugriff", "sicherheit-datenaustausch"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf08q017",
        frage: "Welche Meldung erfüllt alle Bedingungen für einen Raumwechsel?",
        beispiel: {
            titel: "Prüfregel · Gerät, alter Raum, neuer Raum",
            felder: [
                ["Gerät", "G gefolgt von genau zwei Ziffern"],
                ["Raumwechsel", "Zulässig sind die Räume 12 bis 16. Der neue Raum muss vom alten abweichen."]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "G07;12;12",
                richtig: false
            },
            {
                text: "G7;12;14",
                richtig: false
            },
            {
                text: "G07;12;18",
                richtig: false
            },
            {
                text: "G07;12;14",
                richtig: true
            }
        ],
        hinweis: "G07 erfüllt das Format und beide Räume sind freigegeben. Bei einem Wechsel müssen sie verschieden sein. G7 ist zu kurz, Raum 18 ist im Pilotbetrieb noch gesperrt.",
        lernfelder: ["lf08"],
        themen: ["datenvalidierung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q018",
        frage: "Welche Zeilen bestehen die Prüfung für die Importtabelle?",
        beispiel: {
            titel: "Spaltenregeln · Katalog",
            felder: [
                ["Nummer", "Drei Ziffern als Text"],
                ["Raum", "Ganze Zahl von 12 bis einschließlich 16"],
                ["Aktivstatus", "0 oder 1"]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "007;12;1",
                richtig: true
            },
            {
                text: "042;16;0",
                richtig: true
            },
            {
                text: "108;17;1",
                richtig: false
            },
            {
                text: "190;14;1",
                richtig: true
            }
        ],
        hinweis: "Die Grenzen 12 und 16 sind eingeschlossen. Auch der Wert 0 ist als Status gültig. Bei Gerät 108 liegt der Raum eine Nummer über der Obergrenze.",
        lernfelder: ["lf08"],
        themen: ["datenvalidierung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q019",
        frage: "Was sollte der Importdienst nach der Prüfung mit dieser Datei tun?",
        beispiel: {
            titel: "Importprotokoll · Zehn unabhängige Geräte",
            felder: [
                ["Befund", "In Datenzeile 6 fehlt der Raum. Die übrigen neun Zeilen sind gültig."],
                ["Vereinbarung", "Gültige Zeilen sofort übernehmen. Fehlerhafte Zeilen mit Nummer und Ursache zurückmelden."]
            ]
        },
        antworten: [
            {
                text: "Alle zehn Zeilen einlesen und das leere Feld als Raum 0 führen.",
                richtig: false
            },
            {
                text: "Neun Zeilen übernehmen und die fehlerhafte Zeile zur Klärung melden.",
                richtig: true
            },
            {
                text: "Alle zehn Zeilen zurückstellen und eine neue Gesamtdatei anfordern.",
                richtig: false
            },
            {
                text: "Neun Zeilen übernehmen und die fehlende Raumangabe aus Zeile 5 kopieren.",
                richtig: false
            }
        ],
        hinweis: "Der vereinbarte Teilimport übernimmt neun gültige Datensätze. Zeile 6 bleibt außerhalb des Katalogs. Ihre Nummer und der Fehlergrund gehören in die Meldung. Ein geschätzter Raum würde aus einer Lücke einen falschen Standort machen.",
        lernfelder: ["lf08"],
        themen: ["fehlerbehandlung-daten"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf08q020",
        frage: "Welche Änderungen schließen die beiden festgestellten Lücken?",
        beispiel: {
            titel: "Abnahmetest · Geräte-API",
            felder: [
                ["Verbindung", "Der Client nutzt HTTPS, überspringt aber die Prüfung des Serverzertifikats."],
                ["Berechtigung", "Ein reines Lesekonto konnte über die API einen Raum ändern."]
            ]
        },
        antworten: [
            {
                text: "Der Client prüft die Identität des Servers anhand seines Zertifikats.",
                richtig: true
            },
            {
                text: "Der Client blendet die Schaltfläche für Raumänderungen aus.",
                richtig: false
            },
            {
                text: "Der Dienst prüft beim Lesen zusätzlich das Format der Inventarnummer.",
                richtig: false
            },
            {
                text: "Der Dienst prüft bei jedem Änderungsversuch die Rechte des Kontos.",
                richtig: true
            }
        ],
        hinweis: "Die Zertifikatsprüfung hilft dem Client, den richtigen Dienst zu erkennen. Über die Änderungsrechte muss der Dienst selbst entscheiden. Eine ausgeblendete Schaltfläche ändert die auf dem Server vergebenen Rechte nicht.",
        lernfelder: ["lf08"],
        themen: ["sicherheit-datenaustausch"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q021",
        frage: "Was passt zur vereinbarten Erfassung der neuen Geräte?",
        beispiel: {
            titel: "Datenbankimport · Vorprüfung",
            felder: [
                ["Datei", "Je Gerät eine CSV-Zeile mit Nummer und Raum. Die Nummer 007 muss erhalten bleiben."],
                ["Aufgabenteilung", "Der Dienst schreibt neue Zeilen in die Prüftabelle. Die Schul-IT übernimmt freigegebene Zeilen in den Livebestand."]
            ]
        },
        antworten: [
            {
                text: "Die flache Liste im vereinbarten CSV-Format einlesen.",
                richtig: true
            },
            {
                text: "Dem Importkonto Änderungsrechte auf dem Livebestand geben.",
                richtig: false
            },
            {
                text: "Das Importkonto zum Einfügen in die Prüftabelle berechtigen.",
                richtig: true
            },
            {
                text: "Die Gerätenummer beim Einlesen als Text in die Prüftabelle schreiben.",
                richtig: true
            }
        ],
        hinweis: "Für eine flache Liste genügt das unterstützte CSV-Format. Die Nummer ist ein Kennzeichen, deshalb bleibt 007 als Text erhalten. Das Importkonto fügt Zeilen in die Prüftabelle ein. Die Freigabe für den Livebestand erfolgt getrennt.",
        lernfelder: ["lf08"],
        themen: ["datenformate-vergleich", "datenbankzugriff"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q022",
        frage: "Was ist der erste sinnvolle Schritt nach dem Wiederverbinden, um einen doppelten Import auszuschließen?",
        beispiel: {
            titel: "Datenbankausfall · Import A17",
            felder: [
                ["Ablauf", "Geräte und eindeutige Auftragsnummer werden in derselben Transaktion gespeichert."],
                ["Störung", "Direkt nach dem Senden von COMMIT bricht die Verbindung ab. Der Server hat die Transaktion inzwischen beendet. Die Antwort fehlt."]
            ]
        },
        antworten: [
            {
                text: "Den Auftrag als abgebrochen markieren und mit neuer Nummer wiederholen.",
                richtig: false
            },
            {
                text: "Die Zeilenzahl des Gesamtbestands mit der Größe der Lieferung vergleichen.",
                richtig: false
            },
            {
                text: "Im Importjournal prüfen, ob der Auftrag A17 bereits bestätigt wurde.",
                richtig: true
            },
            {
                text: "Den Eingang der Datei im Austauschordner als Abschlussnachweis werten.",
                richtig: false
            }
        ],
        hinweis: "Wenn die Verbindung nach dem Absenden von COMMIT abbricht, kann die Bestätigung verloren gegangen sein. Der Journaleintrag für A17 wird zusammen mit den Geräten gespeichert. Prüfe deshalb zuerst diesen Eintrag, bevor du über einen weiteren Versuch entscheidest.",
        lernfelder: ["lf08"],
        themen: ["datenbankzugriff", "fehlerbehandlung-daten"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf08q023",
        frage: "Welche Einträge darf der Import nach den vereinbarten Regeln übernehmen?",
        beispiel: {
            titel: "JSON · ort.raum muss eine Zahl sein, Zusatzfelder sind erlaubt",
            text: "[\n  {\"id\":7,\"ort\":{\"raum\":12}},\n  {\"id\":8,\"ort\":{\"raum\":\"14\"}},\n  {\"id\":9,\"ort\":{\"raum\":16},\"neu\":true},\n  {\"id\":10,\"ort\":{},\"raum\":12}\n]"
        },
        antworten: [
            {
                text: "Gerät 7 mit dem Raum 12",
                richtig: true
            },
            {
                text: "Gerät 8 mit dem Raum 14",
                richtig: false
            },
            {
                text: "Gerät 9 mit dem Raum 16",
                richtig: true
            },
            {
                text: "Gerät 10 mit dem Raum 12",
                richtig: false
            }
        ],
        hinweis: "Bei 7 und 9 liegt die Raumnummer als Zahl unter ort.raum. Bei 8 ist sie eine Zeichenkette. Bei 10 fehlt sie unter ort, obwohl ein gleichnamiges Feld auf der obersten Ebene steht. Gültiges JSON allein genügt hier nicht.",
        lernfelder: ["lf08"],
        themen: ["fehlerbehandlung-daten", "datenformate-vergleich"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf08q024",
        frage: "Welche Entscheidungen fehlen, damit beide Dienste bei einem erneuten Lauf zum gleichen Bestand kommen?",
        beispiel: {
            titel: "Schnittstellenbesprechung · Wiederholung",
            felder: [
                ["Vereinbart", "Der Katalog liefert alle 15 Minuten eine CSV-Datei in UTF-8. Der Helpdesk darf Räume ebenfalls ändern."],
                ["Offen", "Nach erneutem Einlesen erscheinen Geräte doppelt. Zwei Quellen melden verschiedene Räume."]
            ]
        },
        antworten: [
            {
                text: "An welchem stabilen Merkmal beide Dienste dasselbe Gerät erkennen",
                richtig: true
            },
            {
                text: "In welchem Zeitabstand der Katalog die Datei bereitstellt",
                richtig: false
            },
            {
                text: "Welche Version bei widersprüchlichen Raumangaben Vorrang hat",
                richtig: true
            },
            {
                text: "In welcher Zeichencodierung der Helpdesk die Datei einliest",
                richtig: false
            }
        ],
        hinweis: "Ein stabiler Schlüssel verbindet eine Meldung mit dem vorhandenen Gerät. Eine Konfliktregel bestimmt, welche Raumangabe gilt. Das Übertragungsintervall und die Codierung sind bereits festgelegt.",
        lernfelder: ["lf08"],
        themen: ["datenaustausch", "schnittstellen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q025",
        frage: "Welche Schritte braucht der Client, um den vollständigen Bestand genau einmal einzulesen?",
        beispiel: {
            titel: "GET /geraete · Erste Seite, next enthält den Folgepfad oder null am Ende",
            text: "{\n  \"ids\": [7, 42],\n  \"next\": \"/geraete?seite=2\"\n}"
        },
        antworten: [
            {
                text: "Die beiden Geräte aus der aktuellen Antwort übernehmen.",
                richtig: true
            },
            {
                text: "Für die nächste Seite den letzten Gerätewert 42 als Seitenzahl einsetzen.",
                richtig: false
            },
            {
                text: "Für die nächste Abfrage den angegebenen Pfad aus next übernehmen.",
                richtig: true
            },
            {
                text: "Nach einer Seite mit next gleich null den Abruf beenden.",
                richtig: true
            }
        ],
        hinweis: "Die erste Seite liefert die Geräte 7 und 42. Der Dienst legt die Folgeadresse fest, die ID 42 ist keine Seitenzahl. Auch die letzte Seite enthält möglicherweise Geräte. Werte sie aus, bevor der Abruf endet.",
        lernfelder: ["lf08"],
        themen: ["api", "rest-api"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf08q026",
        frage: "Welche Schlüsse erlaubt diese HTTP-Antwort?",
        beispiel: {
            titel: "Aufruf · Schulgerät aus dem Katalog entfernen",
            text: "DELETE /geraete/42\nHTTP/1.1 204 No Content"
        },
        antworten: [
            {
                text: "Der Server meldet, dass er die Löschanfrage ausgeführt hat.",
                richtig: true
            },
            {
                text: "Die Anfrage wartet beim Dienst noch auf die Bearbeitung.",
                richtig: false
            },
            {
                text: "Die Antwort enthält keinen Datensatz im Antwortkörper.",
                richtig: true
            },
            {
                text: "Die Antwort bestätigt das Löschen aller archivierten Kopien.",
                richtig: false
            }
        ],
        hinweis: "204 No Content signalisiert erfolgreiche Ausführung ohne Antwortinhalt. Der Client braucht hier keinen JSON-Datensatz zu lesen. Was mit Sicherungen oder Archivkopien geschieht, geht aus der Antwort nicht hervor.",
        lernfelder: ["lf08"],
        themen: ["http-methoden", "rest-api"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q027",
        frage: "Welche Schritte erhalten beim Umwandeln in die Zieltabelle alle Zuordnungen?",
        beispiel: {
            titel: "XML-Quelle · Ziel ist ein CSV-Paar aus Geräte-ID und genau einem Anschluss je Zeile",
            text: "<geraet id=\"42\">\n  <port>A</port>\n  <port>B</port>\n</geraet>"
        },
        antworten: [
            {
                text: "Pro Anschluss eine eigene CSV-Datenzeile erzeugen.",
                richtig: true
            },
            {
                text: "Die Geräte-ID in der zweiten Anschlusszeile leer lassen.",
                richtig: false
            },
            {
                text: "Beide Anschlüsse in einem gemeinsamen CSV-Feld ablegen.",
                richtig: false
            },
            {
                text: "Die Geräte-ID aus dem übergeordneten Element in jede Zeile übernehmen.",
                richtig: true
            }
        ],
        hinweis: "Die Tabelle benötigt die Paare 42 und A sowie 42 und B. Jede Zeile muss auch nach dem Sortieren allein verständlich sein. Deshalb wird die ID wiederholt, während der jeweilige Anschluss wechselt.",
        lernfelder: ["lf08"],
        themen: ["xml", "csv", "import-export"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf08q028",
        frage: "Welche Meldungen muss der Dienst zurückweisen?",
        beispiel: {
            titel: "Externe Quelle · Raumänderungen",
            felder: [
                ["Berechtigung", "Das angemeldete Konto darf G06, G07 und G09 bearbeiten."],
                ["Gültige Räume", "12 bis einschließlich 16. Andere Räume sind im Pilotprojekt gesperrt."]
            ]
        },
        antworten: [
            {
                text: "G09 wechselt in Raum 12.",
                richtig: false
            },
            {
                text: "G07 wechselt in Raum 18.",
                richtig: true
            },
            {
                text: "G08 wechselt in Raum 14.",
                richtig: true
            },
            {
                text: "G06 wechselt in Raum 16.",
                richtig: false
            }
        ],
        hinweis: "Zwei Bedingungen müssen gleichzeitig erfüllt sein. Für G07 ist das Konto zuständig, aber Raum 18 liegt außerhalb der Vorgabe. Bei G08 ist der Raum gültig, dem Konto fehlt jedoch die Berechtigung. G09 und G06 erfüllen beide Bedingungen.",
        lernfelder: ["lf08"],
        themen: ["datenvalidierung", "sicherheit-datenaustausch", "import-export"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf08q029",
        frage: "Welcher Aufruf ersetzt den vollständigen Zustand des vorhandenen Geräts an seiner bisherigen Adresse?",
        beispiel: {
            titel: "REST-API · Gerätebestand",
            felder: [
                ["Eintrag", "Gerät 42 ist unter /geraete/42 erreichbar. Der neue Raum ist 14."],
                ["Vertrag", "Neue Einträge per POST an die Sammlung, Teiländerungen per PATCH. Für das Ersetzen gilt die HTTP-Standardmethode."]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "PATCH /geraete/42",
                richtig: false
            },
            {
                text: "POST /geraete",
                richtig: false
            },
            {
                text: "PUT /geraete/42",
                richtig: true
            },
            {
                text: "PUT /geraete/14",
                richtig: false
            }
        ],
        hinweis: "PUT gibt hier den neuen vollständigen Zustand für die Zieladresse vor. PATCH ist bei diesem Dienst für Teiländerungen vorgesehen. Die 14 bezeichnet den Raum, die 42 das Gerät.",
        lernfelder: ["lf08"],
        themen: ["rest-api", "http-methoden", "api"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf08q030",
        frage: "Welcher Importer passt zur Struktur dieser vollständigen Antwort?",
        beispiel: {
            titel: "Antworttext · Katalogdienst",
            text: "{\n  \"nr\": \"007\",\n  \"ports\": [\"A\", \"B\"]\n}"
        },
        antworten: [
            {
                text: "Ein CSV-Importer mit einer Kopfzeile",
                richtig: false
            },
            {
                text: "Ein XML-Importer mit einem Wurzelelement",
                richtig: false
            },
            {
                text: "Ein JSON-Importer für eine Liste von Geräten",
                richtig: false
            },
            {
                text: "Ein JSON-Importer für ein einzelnes Objekt",
                richtig: true
            }
        ],
        hinweis: "Die äußeren geschweiften Klammern umschließen ein JSON-Objekt. Nur das Feld ports enthält eine Liste. Für eine Liste von Geräten müssten bereits die äußersten Klammern eckig sein.",
        lernfelder: ["lf08"],
        themen: ["json", "datenformate-vergleich", "datenaustausch"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf08q031",
        frage: "Welcher erste Korrekturversuch nutzt die vorhandenen Originaldaten und behebt den Fehler an seiner Ursache?",
        beispiel: {
            titel: "Importfehler · Kontrollwert Küche",
            felder: [
                ["Export", "UTF-8. Das Original zeigt im UTF-8-Editor Küche."],
                ["Importprofil", "Windows-1252. Die Spalten stimmen, aber der Raum erscheint als KÃ¼che."]
            ]
        },
        antworten: [
            {
                text: "Die fehlerhafte Vorschau als neue UTF-8-Datei speichern.",
                richtig: false
            },
            {
                text: "Die Originaldatei mit einem anderen Spaltentrenner lesen.",
                richtig: false
            },
            {
                text: "Die Originaldatei im Importprofil mit UTF-8 neu einlesen.",
                richtig: true
            },
            {
                text: "Den exportierten Raumnamen vor dem Import in Kueche ändern.",
                richtig: false
            }
        ],
        hinweis: "Die UTF-8-Bytes des Originals sind intakt. Beim Einlesen als Windows-1252 entstehen aus den zwei Bytes für ü zwei Zeichen. Wenn du die fehlerhafte Vorschau speicherst, übernimmst du diese falsche Deutung.",
        lernfelder: ["lf08"],
        themen: ["zeichencodierung", "import-export", "fehlerbehandlung-daten"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf08q032",
        frage: "Welche Zeilen darf der Dienst als neue Geräte übernehmen?",
        beispiel: {
            titel: "Erstimport · Nummer und Raum",
            felder: [
                ["Vorhandene Nummern", "042 und 105"],
                ["Regeln", "Nur neue dreistellige Nummern. Räume von 12 bis einschließlich 16. Jede Nummer darf einmal vorkommen."]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "007;14",
                richtig: true
            },
            {
                text: "042;12",
                richtig: false
            },
            {
                text: "108;16",
                richtig: true
            },
            {
                text: "109;18",
                richtig: false
            }
        ],
        hinweis: "Die 042 ist schon belegt. Raum 18 ist nicht zugelassen. 007 und 108 sind noch frei und ihre Räume liegen im erlaubten Bereich. Die Nullen sind Teil der Kennung.",
        lernfelder: ["lf08"],
        themen: ["datenvalidierung", "datenaustausch"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf08q033",
        frage: "Welche Konfiguration erfüllt alle drei Vorgaben für den Zugriff des Sekretariats?",
        beispiel: {
            titel: "Freigabe · Lesender Zugriff auf den Gerätekatalog",
            felder: [
                ["Transport", "Daten verschlüsselt an den verifizierten Dienst senden."],
                ["Zuordnung", "Jede Anwendung muss an ihrem eigenen Konto erkennbar sein."],
                ["Rolle", "Das Sekretariat darf Räume abfragen, aber nicht ändern."]
            ]
        },
        antworten: [
            {
                text: "HTTPS mit Zertifikatsprüfung und einem Sammelkonto für Lesezugriffe",
                richtig: false
            },
            {
                text: "HTTPS mit Zertifikatsprüfung und einem eigenen Konto für Raumwechsel",
                richtig: false
            },
            {
                text: "HTTPS ohne Zertifikatsprüfung und einem eigenen Konto für Lesezugriffe",
                richtig: false
            },
            {
                text: "HTTPS mit Zertifikatsprüfung und einem eigenen Konto für Lesezugriffe",
                richtig: true
            }
        ],
        hinweis: "Die geprüfte HTTPS-Verbindung schützt die Übertragung zum vorgesehenen Dienst. Das eigene Konto ordnet Abrufe der richtigen Anwendung zu. Ein Leserecht genügt. Ein gemeinsames Konto erschwert die Zuordnung, Änderungsrechte gehen über die Aufgabe hinaus.",
        lernfelder: ["lf08"],
        themen: ["sicherheit-datenaustausch", "schnittstellen", "datenaustausch"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    }
];
