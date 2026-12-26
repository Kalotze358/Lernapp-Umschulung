// Neue Auswahlaufgaben sind ausschließlich für die angegebenen Lernmodule bestimmt.
const eigeneModulfragen = [
    ...serviceFragen,
    ...betriebsFragen,
    ...datenschutzFragen,
    ...datenbankFragen,
    ...wirtschaftFragen,
    ...projektFragen,
    ...projektAbschlussFragen,
    ...officeFragen,
    ...wordFragen,
    ...officeAbschlussFragen,
    {
        id: "PRO_07-Q1",
        modul: "PRO_07",
        frage: "Welches Lernziel passt zur vereinbarten Kontrolle am Freitag?",
        beispiel: {
            titel: "Lernplanung · Dienste und Ports",
            felder: [
                ["Aufgabe", "Du siehst fünf Dienstnamen in zufälliger Reihenfolge und schreibst zu jedem die vereinbarte Portnummer aus dem Gedächtnis auf."],
                ["Bewertung", "Um 18 Uhr zählt der erste Durchgang. Mindestens 80 % müssen stimmen. Danach darfst du in der Tabelle nachsehen."]
            ]
        },
        richtig: "Bis Freitag um 18 Uhr nenne ich zu vier von fünf Diensten im ersten Versuch den richtigen Port.",
        falsch: [
            "Bis Freitag um 18 Uhr nenne ich zu vier von fünf Ports im ersten Versuch den richtigen Dienst.",
            "Bis Freitag um 18 Uhr ordne ich vier von fünf Diensten mit der Porttabelle den richtigen Port zu.",
            "Bis Freitag um 18 Uhr ordne ich vier von fünf Diensten nach einer Korrekturrunde den richtigen Port zu."
        ],
        hinweis: "80 % von fünf sind vier. Die Aufgabe gibt die Dienste vor. Geprüft wird, ob du die Portnummern in der ersten Runde ohne Hilfsmittel abrufst. Die umgekehrte Zuordnung und eine Korrekturrunde prüfen etwas anderes."
    },
    {
        id: "PRO_07-Q2",
        modul: "PRO_07",
        frage: "Welche beiden Werte gehören in den Wochenrückblick?",
        beispiel: {
            titel: "Lernprotokoll · Aufwand und Ergebnis",
            felder: [
                ["Kennzahlen", "Erfasse die gesamte aktive Lernzeit ohne Pausen und die Trefferquote beim ersten Versuch ohne Hilfe."],
                ["Ablauf", "15 Minuten lesen, 5 Minuten Pause, 10 Minuten Selbsttest und 5 Minuten Fehlerkorrektur."],
                ["Ergebnis", "Im Selbsttest löst du 7 von 10 Aufgaben auf Anhieb. Mit den Unterlagen korrigierst du anschließend zwei weitere."]
            ]
        },
        richtig: "30 Minuten Lernzeit und 70 % Trefferquote.",
        falsch: [
            "35 Minuten Lernzeit und 70 % Trefferquote.",
            "30 Minuten Lernzeit und 90 % Trefferquote.",
            "25 Minuten Lernzeit und 90 % Trefferquote."
        ],
        hinweis: "Lesen, Test und Korrektur ergeben 15 + 10 + 5 = 30 aktive Minuten. Die Pause entfällt. Sieben von zehn Aufgaben waren im ersten Versuch richtig. Die beiden Korrekturen gehören zur Lernzeit, verändern aber die erste Trefferquote nicht."
    },
    {
        id: "PRO_07-Q3",
        modul: "PRO_07",
        frage: "Welcher Ablauf liefert einen verwertbaren Nachweis für das Lernziel?",
        beispiel: {
            titel: "Inventar · Kontrolle am nächsten Morgen",
            felder: [
                ["Lernziel", "Du willst alle vier Spaltenüberschriften von gestern frei abrufen und danach drei Geräte mit unterschiedlichen Inventarnummern eintragen."],
                ["Nachweis", "Das Protokoll soll getrennt zeigen, welche Überschriften dir vor dem ersten Hinweis einfielen und ob die Nummern eindeutig sind."]
            ]
        },
        richtig: "Leere Tabelle beschriften, ersten Entwurf sichern, Vorlage vergleichen und drei Nummern auf Doppelungen prüfen.",
        falsch: [
            "Überschriften aus einer Liste wählen, ersten Entwurf sichern, Vorlage vergleichen und drei Nummern auf Doppelungen prüfen.",
            "Leere Tabelle beschriften, per Vorlage ergänzen, Endstand sichern und drei Nummern auf Doppelungen prüfen.",
            "Leere Tabelle beschriften, ersten Entwurf sichern, Vorlage vergleichen und die Zahl der ausgefüllten Nummernfelder prüfen."
        ],
        hinweis: "Die leere Tabelle ermöglicht freien Abruf. Der gesicherte erste Stand macht spätere Ergänzungen erkennbar. Eine Auswahlliste gibt Hinweise. Drei ausgefüllte Felder können dieselbe Nummer enthalten, deshalb musst du auch die Werte vergleichen."
    },
    {
        id: "REC_04-Q1",
        modul: "REC_04",
        frage: "Welcher vollständig gekürzte Bruch beschreibt den Anteil der belegten Ports an allen Ports beider Switches zusammen?",
        beispiel: {
            titel: "Netzwerkschrank · Zwei unterschiedlich große Switches",
            felder: [
                ["Messwerte", "Die Belegung ist für jeden Switch als exakte Dezimalzahl angegeben."]
            ],
            tabelle: {
                spalten: ["Switch","Ports","Belegung"],
                zeilen: [
                    ["A",24,"0,375"],
                    ["B",48,"0,5"]
                ]
            }
        },
        richtig: "11/24",
        falsch: [
            "13/24",
            "7/16",
            "9/16"
        ],
        hinweis: "Bei A sind 24 × 0,375 = 9 Ports belegt, bei B sind es 48 × 0,5 = 24. Insgesamt ergibt das 33 von 72 Ports. Kürze 33/72 durch 3 zu 11/24. Der einfache Mittelwert 7/16 würde beide Switches gleich gewichten, obwohl B doppelt so viele Ports hat."
    },
    {
        id: "REC_04-Q2",
        modul: "REC_04",
        frage: "Wie viele Ports kann das Team heute für zusätzliche Arbeitsplätze nutzen, wenn die Reserve frei bleiben soll?",
        beispiel: {
            titel: "Erweiterung · Anschlüsse im Schulungsraum",
            felder: [
                ["Belegung", "Der Switch hat 48 Ports. Davon sind 62,5 % belegt."],
                ["Planung", "Ein Drittel der derzeit unbelegten Ports bleibt für neue Access Points reserviert. Jeder weitere Arbeitsplatz benötigt einen Port."]
            ]
        },
        richtig: "12 Ports",
        falsch: [
            "6 Ports",
            "18 Ports",
            "20 Ports"
        ],
        hinweis: "62,5 % entsprechen 5/8. Von 48 Ports sind also 30 belegt und 18 frei. Ein Drittel der 18 freien Anschlüsse ist reserviert, also 6 Ports. Für neue Arbeitsplätze bleiben 18 − 6 = 12 Ports."
    },
    {
        id: "REC_04-Q3",
        modul: "REC_04",
        frage: "Wie viel Speicher bleibt nach der exakten Aufteilung für die Testumgebung übrig?",
        beispiel: {
            titel: "Speicherpool · Gerundete Anzeige",
            felder: [
                ["Gesamtkapazität", "1.200 GB stehen zur Verfügung."],
                ["Vorgabe", "Die produktiven Systeme erhalten genau ein Drittel des Pools. Für Sicherungen ist ein Viertel des danach verbleibenden Speichers vorgesehen."],
                ["Anzeige", "Das Dashboard rundet den Anteil der produktiven Systeme auf 33 %."]
            ]
        },
        richtig: "600 GB",
        falsch: [
            "603 GB",
            "500 GB",
            "504 GB"
        ],
        hinweis: "Ein Drittel von 1.200 GB sind genau 400 GB. Von den übrigen 800 GB gehen 200 GB an die Sicherungen. Für Tests bleiben 600 GB. Mit gerundeten 33 % käme man auf 603 GB. Wer das Viertel vom gesamten Pool abzieht, erhält bei exakter Rechnung 500 GB."
    },
    {
        id: "REC_02-Q1",
        modul: "REC_02",
        frage: "Wie viel kostet das größere Lizenzpaket insgesamt?",
        beispiel: {
            titel: "Schulungssoftware · Angebot erweitern",
            felder: [
                ["Bisheriges Angebot", "12 Lizenzen kosten zusammen 660 €. Darin sind 120 € für die Einrichtung enthalten."],
                ["Neues Angebot", "Stattdessen werden 24 Lizenzen bestellt. Der Stückpreis bleibt gleich. Die Einrichtung fällt auch hier nur einmal an."]
            ]
        },
        richtig: "1.200 €",
        falsch: [
            "1.080 €",
            "1.320 €",
            "1.440 €"
        ],
        hinweis: "Ziehe zuerst die Einrichtung ab. Die Lizenzen allein kosten 660 € − 120 € = 540 €, also 45 € pro Stück. Für 24 Lizenzen zahlst du 24 × 45 € + 120 € = 1.200 €. Wer die gesamte erste Summe verdoppelt, berechnet die Einrichtung zweimal."
    },
    {
        id: "REC_02-Q2",
        modul: "REC_02",
        frage: "Welchen Gesamtbetrag muss die Schule für die Bestellung einschließlich Versand einplanen?",
        beispiel: {
            titel: "Switches · Zwei Rabatte und Versand",
            tabelle: {
                spalten: ["Posten","Kondition"],
                zeilen: [
                    ["Switches","1.200 €"],
                    ["1. Rabatt","10 % auf die Ware"],
                    ["2. Rabatt","5 % auf den Restpreis"],
                    ["Versand","40 € ohne Rabatt"]
                ]
            }
        },
        richtig: "1.066 €",
        falsch: [
            "1.060 €",
            "1.064 €",
            "1.026 €"
        ],
        hinweis: "Nach dem ersten Rabatt bleiben 1.200 € × 0,90 = 1.080 €. Die weiteren 5 % beziehen sich auf diese 1.080 €. Damit kosten die Switches 1.026 €. Erst jetzt kommen 40 € Versand hinzu. Zusammen sind es 1.066 €. Das Addieren der Rabattsätze ergäbe fälschlich 1.060 €."
    },
    {
        id: "REC_02-Q3",
        modul: "REC_02",
        frage: "Welcher Listenpreis pro Monitor stand vor dem Rabatt im Angebot?",
        beispiel: {
            titel: "Arbeitsplätze · Rechnung prüfen",
            felder: [
                ["Rechnung", "Für 4 gleiche Monitore einschließlich Montage berechnet der Händler insgesamt 1.024 €."],
                ["Konditionen", "Die Montage kostet einmalig 64 €. Nur auf die Monitore gab es 20 % Rabatt."]
            ]
        },
        richtig: "300 €",
        falsch: [
            "240 €",
            "288 €",
            "320 €"
        ],
        hinweis: "Ohne Montage bleiben 1.024 € − 64 € = 960 €, also 240 € je Monitor. Dieser Preis entspricht 80 % des Listenpreises. 240 € ÷ 0,80 = 300 €. Ein Aufschlag von 20 % auf den reduzierten Preis führt zu 288 € und verwendet den falschen Grundwert."
    },
    {
        id: "PC_01-Q3",
        modul: "PC_01",
        frage: "Ein Inventarprogramm liest jedes Statusbyte als vorzeichenlose Binärzahl. Bei welchen beiden Geräten stimmt der exportierte Dezimalwert?",
        beispiel: {
            titel: "Gerätediagnose · Vergleich mit dem Rohwert",
            tabelle: {
                spalten: ["Gerät","Statusbyte","Dezimalwert"],
                zeilen: [
                    ["A","00101101",45],
                    ["B","00110101",57],
                    ["C","10000001",131],
                    ["D","10100101",165]
                ]
            }
        },
        richtig: "Bei den Geräten A und D.",
        falsch: [
            "Bei den Geräten A und C.",
            "Bei den Geräten B und D.",
            "Bei den Geräten B und C."
        ],
        hinweis: "Von rechts zählen die Stellen 1, 2, 4, 8, 16, 32, 64 und 128. A ergibt 32 + 8 + 4 + 1 = 45. D ergibt 128 + 32 + 4 + 1 = 165. Bei B ergeben die gesetzten Bits 53, bei C sind es 129. Führende Nullen verändern den Wert nicht."
    },
    {
        id: "REC_01-Q1",
        modul: "REC_01",
        frage: "Wie viele Megabit an Nutzdaten sendet der Schulserver insgesamt an die PCs?",
        beispiel: {
            titel: "Softwareverteilung · Zwei Paketgrößen",
            felder: [
                ["Auftrag", "Jeder der 12 PCs lädt genau ein Paket direkt vom Server. Rechne mit dezimalen Einheiten."]
            ],
            tabelle: {
                spalten: ["Paket","PCs","Je PC"],
                zeilen: [
                    ["Vollversion",8,"250 MB"],
                    ["Update",4,"50 MB"]
                ]
            }
        },
        richtig: "17.600 Mbit",
        falsch: [
            "16.000 Mbit",
            "24.000 Mbit",
            "25.600 Mbit"
        ],
        hinweis: "Die Vollversionen benötigen 8 × 250 MB = 2.000 MB. Die Updates kommen mit 4 × 50 MB = 200 MB hinzu. Zusammen sind das 2.200 MB × 8 = 17.600 Mbit. Bei 24.000 Mbit hätte jeder PC die Vollversion geladen."
    },
    {
        id: "REC_01-Q2",
        modul: "REC_01",
        frage: "Wie lange dauert der Transfer des Systemabbilds, wenn Quelle und Netzwerk gleichzeitig arbeiten?",
        beispiel: {
            titel: "Rechnerraum · Systemabbild verteilen",
            felder: [
                ["Datei", "4,8 GB, dezimal gerechnet. Das Ziel schreibt schneller, als die Quelle lesen kann."],
                ["Bedingungen", "Die Raten bleiben konstant. Es gibt keine zusätzlichen Wartezeiten."]
            ],
            tabelle: {
                spalten: ["Messgröße","Wert"],
                zeilen: [
                    ["Nennrate des Netzes","240 Mbit/s"],
                    ["Nutzanteil im Netz","80 %"],
                    ["Leserate der Quelle","20 MB/s"]
                ]
            }
        },
        richtig: "240 Sekunden",
        falsch: [
            "160 Sekunden",
            "200 Sekunden",
            "300 Sekunden"
        ],
        hinweis: "Im Netz sind 240 × 0,8 = 192 Mbit/s nutzbar, also 24 MB/s. Die Quelle liefert nur 20 MB/s und bestimmt damit das Tempo. 4.800 MB ÷ 20 MB/s = 240 Sekunden. Die 200 Sekunden wären nur mit einer ausreichend schnellen Quelle erreichbar."
    },
    {
        id: "REC_01-Q3",
        modul: "REC_01",
        frage: "Welche Nutzdatenrate steht für eine dritte Sicherung noch zur Verfügung, wenn die beiden laufenden Aufträge ihr Tempo halten?",
        beispiel: {
            titel: "Datensicherung · Gemeinsame Leitung",
            felder: [
                ["Leitung", "Die Nennrate beträgt 500 Mbit/s. Der Protokollaufwand belegt 10 % der gesamten Nennrate."],
                ["Auslastung", "Die Tabelle zeigt die laufenden Nutzdatenraten in derselben Richtung. Es gibt keinen weiteren Verkehr."]
            ],
            tabelle: {
                spalten: ["Auftrag","Nutzdatenrate"],
                zeilen: [
                    ["Dateiserver","25 MB/s"],
                    ["Datenbank","100 Mbit/s"]
                ]
            }
        },
        richtig: "150 Mbit/s",
        falsch: [
            "180 Mbit/s",
            "200 Mbit/s",
            "325 Mbit/s"
        ],
        hinweis: "Nach Abzug des Protokollaufwands bleiben 500 × 0,9 = 450 Mbit/s. Der Dateiserver braucht 25 × 8 = 200 Mbit/s. Übrig bleiben 450 − 200 − 100 = 150 Mbit/s. Die 180 Mbit/s ergeben sich, wenn du den Aufwand erst vom Rest abziehst."
    },
    {
        id: "PC_02-Q2",
        modul: "PC_02",
        frage: "Wie viel Energie verbrauchen alle 20 PCs zusammen an 5 Schultagen mit dem neuen Energiesparplan?",
        beispiel: {
            titel: "Computerraum · Messung je PC und Schultag",
            felder: [
                ["Tagesablauf", "Jeder PC läuft 5 Stunden im Unterricht. Danach folgt eine einzige Pause von 3 Stunden. Außerhalb dieser 8 Stunden ist die Leistungsaufnahme im Modell null."],
                ["Neuer Plan", "Nach 30 Minuten Leerlauf wechselt der PC für den Rest der Pause in den Energiesparmodus."]
            ],
            tabelle: {
                spalten: ["Zustand","Leistung in W"],
                zeilen: [
                    ["Unterricht",80],
                    ["Leerlauf",10],
                    ["Energiesparmodus",2]
                ]
            }
        },
        richtig: "41,0 kWh",
        falsch: [
            "40,0 kWh",
            "40,6 kWh",
            "43,0 kWh"
        ],
        hinweis: "Pro PC und Tag sind es 80 W × 5 h = 400 Wh im Unterricht, 10 W × 0,5 h = 5 Wh im Leerlauf und 2 W × 2,5 h = 5 Wh im Energiesparmodus. Das sind 410 Wh. Für 20 PCs an fünf Tagen erhältst du 41.000 Wh oder 41,0 kWh. Würden die PCs sofort in den Energiesparmodus wechseln, wären es 40,6 kWh."
    },
    {
        id: "PC_02-Q3",
        modul: "PC_02",
        frage: "Welche Version des Ticketportals besteht nach dem Aufwecken beide Tests? Bei jeder Aufgabe muss die Bedienung allein per Tastatur gelingen und der Fokus durchgehend sichtbar bleiben.",
        beispiel: {
            titel: "Abnahme · Erfolgreiche Versionen je Prüfkriterium",
            tabelle: {
                spalten: ["Aufgabe","Nur Tastatur","Fokus immer sichtbar"],
                zeilen: [
                    ["Anmelden","A, B, D","A, B, C"],
                    ["Ticket senden","A, B, C","B, C, D"]
                ]
            }
        },
        richtig: "Version B besteht beide Tests.",
        falsch: [
            "Version A besteht beide Tests.",
            "Version C besteht beide Tests.",
            "Version D besteht beide Tests."
        ],
        hinweis: "Nur B steht in allen vier Ergebnisfeldern. A lässt sich beim Senden mit der Tastatur bedienen, der Fokus ist dabei aber zeitweise unsichtbar. Bei C scheitert die Anmeldung per Tastatur. D scheitert an der Fokusprüfung beim Anmelden und an der Tastaturbedienung beim Senden."
    },
    {
        id: "PC_03-Q3",
        modul: "PC_03",
        frage: "Welche zwei Belege zeigen zusammen, dass beide Mängel behoben sind?",
        beispiel: {
            titel: "Schul-IT · Begehung vor einem Wartungstermin",
            felder: [
                ["Laufweg", "Eine lose Netzwerkleitung quer über den Besucherweg war eine Stolperstelle. Bei der Nachkontrolle muss der Weg frei sein."],
                ["Zutritt", "Der abgelaufene Wartungsausweis W17 öffnete noch die Tür zum Technikraum. Prüfe, ob die Sperre an dieser Tür wirkt."]
            ],
            tabelle: {
                spalten: ["ID","Ergebnis der Nachkontrolle"],
                zeilen: [
                    ["A","W17 wird am Haupteingang abgewiesen."],
                    ["B","Die Leitung im Besucherweg hat den Verbindungstest bestanden."],
                    ["C","W17 wird an der Tür zum Technikraum abgewiesen."],
                    ["D","Die Leitung liegt im Kabelkanal. Der Besucherweg ist frei."]
                ]
            }
        },
        richtig: "Die Belege C und D.",
        falsch: [
            "Die Belege A und B.",
            "Die Belege A und D.",
            "Die Belege B und C."
        ],
        hinweis: "C prüft den betroffenen Ausweis an der gemeldeten Tür. Die Sperre am Haupteingang allein würde das nicht belegen. D bestätigt den freien Weg. Ein erfolgreicher Verbindungstest sagt nur etwas über die Funktion der Leitung aus."
    },
    {
        id: "SEC_01-Q3", modul: "SEC_01",
        frage: "Welche beiden Schutzziele sind in dieser Reihenfolge unmittelbar verletzt?",
        beispiel: {
            titel: "Dateidienst · Zwei Meldungen am Vormittag",
            felder: [
                ["08:10 Uhr", "Eine berechtigte Person lädt die Preisliste. Ein Fehler beim Speichern hat zwei Preise in der Datei verändert."],
                ["09:20 Uhr", "Die korrigierte Liste ist gespeichert. Wegen eines Dienstausfalls kann das Einkaufsteam sie für 20 Minuten nicht öffnen."],
                ["Kontrolle", "In beiden Fällen konnten nur Befugte auf die Daten zugreifen."]
            ]
        },
        richtig: "Zuerst Integrität, dann Verfügbarkeit.",
        falsch: [
            "Zuerst Verfügbarkeit, dann Integrität.",
            "Zuerst Vertraulichkeit, dann Verfügbarkeit.",
            "Zuerst Integrität, dann Vertraulichkeit."
        ],
        hinweis: "Um 08:10 Uhr sind die Werte verfälscht. Das verletzt die Integrität, auch wenn die Datei lesbar ist. Um 09:20 Uhr fehlen den Berechtigten die Zugriffsmöglichkeiten. Das betrifft die Verfügbarkeit. Eine Offenlegung ist in beiden Fällen ausgeschlossen."
    },
    {
        id: "WISO_01-Q1",
        modul: "WISO_01",
        frage: "Wie hoch ist der Gewinn aus den Servicepaketen in diesem Monat?",
        beispiel: {
            titel: "Systemhaus · Abrechnung der Fernwartung",
            felder: [
                ["Verkauf", "80 Pakete zum Listenpreis von je 120 €. Für 20 dieser Pakete erhält der Schulträger 10 % Rabatt. Alle Beträge sind netto."],
                ["Kosten", "Im selben Monat fallen insgesamt 7.200 € an. Darin sind bereits 600 € für die Fernwartungssoftware enthalten. Weitere Erlöse oder Kosten gibt es nicht."]
            ]
        },
        richtig: "2.160 €",
        falsch: [
            "2.400 €",
            "1.440 €",
            "1.560 €"
        ],
        hinweis: "Zum Listenpreis wären es 80 × 120 € = 9.600 €. Der Rabatt betrifft nur 20 Pakete und beträgt 20 × 120 € × 0,10 = 240 €. Vom Umsatz von 9.360 € bleiben nach Abzug der gesamten Kosten 2.160 € Gewinn. Die Software ist schon eingerechnet."
    },
    {
        id: "WISO_01-Q2",
        modul: "WISO_01",
        frage: "Was ergibt sich für den Monatsgewinn und die Zahlung am Freitag?",
        beispiel: {
            titel: "Einrichtungsauftrag · Zahlungsziel des Kunden",
            felder: [
                ["Monat", "Das Systemhaus hat den Auftrag vollständig erbracht. Die Erlöse betragen 8.800 €, die gesamten Kosten 6.600 €. Weitere Geschäftsvorfälle gibt es nicht."],
                ["Konto", "Zu Beginn stehen 500 € zur Verfügung. Am Donnerstag gehen 5.500 € vom Kunden ein. Der Rest kommt erst im Folgemonat."],
                ["Fälligkeit", "Alle Kosten sind am Freitag zu bezahlen. Eine Kreditlinie besteht nicht."]
            ]
        },
        richtig: "2.200 € Gewinn, am Freitag fehlen noch 600 €.",
        falsch: [
            "2.200 € Gewinn, am Freitag fehlen 1.100 €.",
            "1.100 € Verlust, am Freitag fehlen 1.100 €.",
            "1.100 € Verlust, am Freitag fehlen noch 600 €."
        ],
        hinweis: "Der Gewinn beträgt 8.800 € − 6.600 € = 2.200 €. Für die Zahlung stehen erst 500 € + 5.500 € = 6.000 € bereit. Trotz des Gewinns fehlen am Freitag 600 €. Die offene Forderung hilft erst bei Geldeingang. Wer hier nur die bereits eingegangenen 5.500 € als Erlös ansetzt, käme fälschlich auf einen Verlust."
    },
    {
        id: "WISO_02-Q1",
        modul: "WISO_02",
        frage: "Welche Marktformen liegen auf der Angebotsseite vor?",
        beispiel: {
            titel: "Schul-IT · Zwei getrennte Märkte",
            felder: [
                ["Abgrenzung", "In der betrachteten Region gibt es für beide Leistungen viele Nachfrager. Die Anbieterlisten sind vollständig. Entscheidend sind wirtschaftlich unabhängige Unternehmen."],
                ["Reparatur", "Drei unabhängige Werkstätten bieten die Reparatur der Schulgeräte an. Jede betreibt mehrere Annahmestellen."],
                ["Lizenzverlängerung", "Die benötigte Lizenz ist über drei Portale erhältlich. Auf allen drei Portalen ist derselbe Hersteller der einzige Vertragspartner der Käufer."]
            ]
        },
        richtig: "Reparatur im Oligopol, Lizenzverlängerung im Monopol.",
        falsch: [
            "Reparatur im Polypol, Lizenzverlängerung im Oligopol.",
            "Reparatur im Oligopol, Lizenzverlängerung im Oligopol.",
            "Reparatur im Polypol, Lizenzverlängerung im Monopol."
        ],
        hinweis: "Drei unabhängige Werkstätten bilden bei vielen Nachfragern ein Angebotsoligopol. Die Annahmestellen gehören zu diesen Betrieben. Für die Lizenz gibt es drei Vertriebswege, aber nur einen Anbieter und damit ein Angebotsmonopol."
    },
    {
        id: "WISO_02-Q2",
        modul: "WISO_02",
        frage: "Wie hoch ist die Angebotsquote unter den angefragten Betrieben und wie viele geeignete Anbieter sind bisher bekannt?",
        beispiel: {
            titel: "Einkauf · Wartung von Schulservern",
            felder: [
                ["Anfrage", "Fünf geeignete Betriebe werden um ein Angebot gebeten. Drei geben je ein Angebot ab. Die übrigen beiden reagieren nicht."],
                ["Marktrecherche", "Die Recherche belegt die Eignung von zwei weiteren Betrieben, die keine Anfrage erhalten haben. Alle genannten Betriebe sind unabhängig. Die Suche läuft noch."],
                ["Rundung", "Gib die Quote auf eine Nachkommastelle gerundet an."]
            ]
        },
        richtig: "60,0 % Angebotsquote und 7 bekannte Anbieter.",
        falsch: [
            "60,0 % Angebotsquote und 5 bekannte Anbieter.",
            "42,9 % Angebotsquote und 7 bekannte Anbieter.",
            "42,9 % Angebotsquote und 5 bekannte Anbieter."
        ],
        hinweis: "Drei von fünf angefragten Betrieben haben ein Angebot abgegeben. Das ergibt 60,0 %. Für die Marktübersicht zählen alle fünf geeigneten Betriebe und die zwei weiteren. Die sieben sind eine Untergrenze. Wie viele Anbieter es insgesamt gibt, bleibt offen."
    },
    {
        id: "WISO_02-Q3",
        modul: "WISO_02",
        frage: "Welcher Import erfüllt beide Anforderungen für den Anbieterwechsel?",
        beispiel: {
            titel: "Ticketsystem · Probeübernahme in das Zielsystem",
            felder: [
                ["Vorgabe", "Die beiden Gerätekennungen müssen einschließlich führender Nullen erhalten bleiben. Auch die Zuordnung jedes Tickets zum Gerät muss stimmen."],
                ["Inventar", "Der Drucker im Sekretariat hat die Kennung 042. Der Drucker in der Bibliothek hat die Kennung 0042."],
                ["Tickets", "T1 betrifft die Bibliothek, T2 das Sekretariat und T3 wieder die Bibliothek. Alle Testimporte melden drei übernommene Tickets."]
            ]
        },
        richtig: "0042 mit T1 und T3, 042 mit T2.",
        falsch: [
            "0042 mit T1 und T2, 042 mit T3.",
            "0042 mit T1 und T3, 42 mit T2.",
            "042 mit T1 und T3, 0042 mit T2."
        ],
        hinweis: "Zur Bibliothek gehören 0042 und die Tickets T1 und T3. Für das Sekretariat muss 042 mit T2 erhalten bleiben. Die reine Ticketzahl stimmt in allen vier Varianten. Beim Import als Zahl könnten aus beiden Kennungen dieselben Ziffern 42 werden."
    },
    {
        id: "WISO_03-Q2",
        modul: "WISO_03",
        frage: "Welches Angebot erhält nach den festgelegten Regeln den Zuschlag?",
        beispiel: {
            titel: "Notebookkauf · Vergleich für den Helpdesk",
            felder: [
                ["Muss-Kriterien", "Zwei externe Bildschirme müssen gleichzeitig mit je 60 Hz laufen. Ein Ersatzgerät muss spätestens nach 3 Arbeitstagen eintreffen."],
                ["Wertung", "Unter allen geeigneten Angeboten gewinnt die höchste Punktzahl. Die Punkte für Preis und Ausstattung sind bereits gewichtet."],
                ["Angebote A und B", "A · 94 Punkte, beide Bildschirme mit 60 Hz, Ersatz nach 4 Tagen. B · 91 Punkte, ein Bildschirm mit 60 Hz und einer mit 30 Hz, Ersatz nach 2 Tagen."],
                ["Angebote C und D", "C · 86 Punkte, beide mit 60 Hz, Ersatz nach 3 Tagen. D · 84 Punkte, beide mit 60 Hz, Ersatz nach 2 Tagen. Alle Tagesangaben sind Arbeitstage."]
            ]
        },
        richtig: "Angebot C mit 86 Punkten.",
        falsch: [
            "Angebot A mit 94 Punkten.",
            "Angebot B mit 91 Punkten.",
            "Angebot D mit 84 Punkten."
        ],
        hinweis: "A verfehlt die Ersatzfrist. Bei B erreicht der zweite Bildschirm nur 30 Hz. C erfüllt beide Mindestanforderungen genau. D liefert den Ersatz früher, hat in der vereinbarten Wertung aber zwei Punkte weniger als C."
    },
    {
        id: "WISO_03-Q3",
        modul: "WISO_03",
        frage: "Wer liegt jeweils vorn, wenn das Team die Gewichtung wie angegeben ändert?",
        beispiel: {
            titel: "Nutzwertanalyse · Zwei geeignete PCs",
            felder: [
                ["Punkte", "Für Preis, Leistung und Service erhält A der Reihe nach 9, 6 und 6 Punkte. B erhält 6, 8 und 9 Punkte. Ein höherer Wert ist jeweils besser."],
                ["Ausgangslage", "Preis 50 %, Leistung 30 %, Service 20 %."],
                ["Zweite Wertung", "Vom Preis gehen 10 Prozentpunkte an den Service. Das Gewicht der Leistung bleibt gleich."]
            ]
        },
        richtig: "Zuerst A um 0,3 Punkte, danach B um 0,3 Punkte.",
        falsch: [
            "Zuerst A um 0,3 Punkte, danach A um 0,3 Punkte.",
            "Zuerst B um 0,3 Punkte, danach B um 0,3 Punkte.",
            "Zuerst B um 0,3 Punkte, danach A um 0,3 Punkte."
        ],
        hinweis: "Zunächst erreicht A 7,5 Punkte und B 7,2. Bei 40 % für Preis, 30 % für Leistung und 30 % für Service kommt A auf 3,6 + 1,8 + 1,8 = 7,2 und B auf 2,4 + 2,4 + 2,7 = 7,5. A verliert 0,3 Punkte und B gewinnt 0,3 Punkte. Dadurch liegt B zum Schluss 0,3 Punkte vor A."
    },
    {
        id: "WISO_04-Q3",
        modul: "WISO_04",
        frage: "Welchen Verkaufserlös muss die Schule am Ende für alle Geräte zusammen erzielen, damit Kauf und Leasing gleich viel kosten?",
        beispiel: {
            titel: "Geräteflotte · Vergleich über 36 Monate",
            felder: [
                ["Kauf", "20 Geräte zu je 1.180 € und einmalig 4.000 € für die Einrichtung der gesamten Flotte. Beim späteren Verkauf fallen 25 € je Gerät für die Aufbereitung an."],
                ["Leasing", "35 € pro Gerät und Monat für dieselben 20 Geräte über 36 Monate. Einmalig kommen 1.200 € für die gesamte Flotte hinzu. Die Rückgabe ist enthalten."],
                ["Vergleich", "Alle Beträge sind netto. Gesucht ist der Verkaufserlös vor Abzug der Aufbereitung. Weitere Kosten und Zinsen bleiben außer Betracht."]
            ]
        },
        richtig: "1.700 €",
        falsch: [
            "1.200 €",
            "2.900 €",
            "2.400 €"
        ],
        hinweis: "Der Kauf kostet 20 × 1.180 € + 4.000 € = 27.600 €. Dazu kommen 20 × 25 € = 500 € für die Aufbereitung. Leasing kostet 20 × 35 € × 36 + 1.200 € = 26.400 €. Der Verkauf muss 28.100 € − 26.400 € = 1.700 € einbringen."
    },
    {
        id: "SEC_04-Q2", modul: "SEC_04",
        frage: "Welche zwei zusätzlichen Pflichtangaben braucht der Helpdesk für die erste Diagnose?",
        beispiel: {
            titel: "Supportportal · Druckauftrag bleibt hängen",
            felder: [
                ["Bereits vorhanden", "Der Login liefert den Rückkanal. Die gewählte Geräte-ID bestimmt Standort und Warteschlange eindeutig."],
                ["Diagnose", "Der Helpdesk muss das Fehlerbild unterscheiden und im Protokoll den passenden Druckversuch finden. Das Protokoll ist nach Warteschlange und Uhrzeit sortiert."],
                ["Abgrenzung", "Eine Minute genügt zur Zuordnung. Dateiname und Dokumentinhalt spielen für die Störung keine Rolle."]
            ]
        },
        richtig: "Fehlerbild und Uhrzeit des Druckversuchs.",
        falsch: [
            "Fehlerbild und Name der Warteschlange.",
            "Uhrzeit des Druckversuchs und Raumangabe.",
            "Name der Druckdatei und Fehlerbeschreibung."
        ],
        hinweis: "Die Geräte-ID liefert schon die Warteschlange. Die Uhrzeit führt zum Protokolleintrag, das Fehlerbild hilft bei der Diagnose. Ein Dateiname könnte zusätzliche Informationen offenlegen und erfüllt hier keinen erforderlichen Zweck."
    },
    {
        id: "SEC_04-Q3", modul: "SEC_04",
        frage: "Welche Pflichtfeldregel passt in beiden Fällen zur Datenminimierung?",
        beispiel: {
            titel: "Ticketformular · Rückfragen und Vor-Ort-Termine",
            felder: [
                ["Alle Tickets", "Für jede Meldung sind Geräte-ID und Fehlerbild erforderlich. Rückfragen laufen über das Portal."],
                ["Vor Ort", "Nur bei vereinbarter Anfahrt wird zusätzlich ein Zeitfenster benötigt. Den Raum liefert bereits das Geräteverzeichnis."]
            ]
        },
        richtig: "Geräte-ID und Fehlerbild immer, Zeitfenster nur bei Anfahrt.",
        falsch: [
            "Geräte-ID und Fehlerbild immer, Zeitfenster bei jeder Meldung.",
            "Geräte-ID und Zeitfenster immer, Fehlerbild nur bei Anfahrt.",
            "Geräte-ID und Fehlerbild immer, Raum und Zeitfenster bei Anfahrt."
        ],
        hinweis: "Für die Ferndiagnose genügen Geräte-ID und Fehlerbild. Erst die Anfahrt erfordert ein Zeitfenster. Der Raum ist schon bekannt. Art. 5 Abs. 1 Buchst. c DSGVO begrenzt die Daten auf das für den jeweiligen Zweck notwendige Maß."
    },
    {
        id: "SEC_05-Q1", modul: "SEC_05",
        frage: "Welche Lizenz erlaubt die geplante Veröffentlichung unter den genannten Bedingungen?",
        beispiel: {
            titel: "Systemhaus · Schaubild für eine Verkaufsbroschüre",
            felder: [
                ["Vorhaben", "Das Systemhaus will eine urheberrechtlich relevante Bearbeitung eines fremden Schaubilds in seiner kommerziellen Broschüre verbreiten."],
                ["Rahmen", "Die geforderten Angaben zu Urheber, Quelle, Lizenz und Änderungen bleiben erhalten. Weitere Erlaubnisse oder gesetzliche Ausnahmen kommen im Fall nicht infrage."]
            ]
        },
        richtig: "CC BY 4.0 mit Angabe der Urheberschaft.",
        falsch: [
            "CC BY-NC 4.0 mit Angabe der Urheberschaft.",
            "CC BY-ND 4.0 mit Angabe der Urheberschaft.",
            "CC BY-NC-ND 4.0 mit Namensnennung."
        ],
        hinweis: "CC BY 4.0 lässt die kommerzielle Weitergabe einer Bearbeitung unter den Lizenzbedingungen zu. NC schließt die hier geplante kommerzielle Nutzung aus. ND erlaubt unter dieser Lizenz keine Weitergabe des bearbeiteten Materials."
    },
    {
        id: "SEC_05-Q2", modul: "SEC_05",
        frage: "Welcher Änderungshinweis ist für die Weitergabe richtig?",
        beispiel: {
            titel: "Schulungsfolie · Bearbeitung in zwei Schritten",
            felder: [
                ["Vorlage", "Das Schaubild steht unter CC BY 4.0. Die Vorlage trägt bereits den Hinweis „Beschriftung übersetzt durch Studio Nord“."],
                ["Neue Fassung", "Du änderst die Farben. Alle übrigen erforderlichen Urheber-, Quellen- und Lizenzangaben bleiben erhalten."]
            ]
        },
        richtig: "Die Übersetzung durch Studio Nord und die eigene Farbänderung nennen.",
        falsch: [
            "Nur die eigene Farbänderung nennen und den Übersetzungshinweis ersetzen.",
            "Nur die Übersetzung nennen und die Farbänderung intern dokumentieren.",
            "Beide Änderungen zusammenfassen und Studio Nord als Bearbeiter beider nennen."
        ],
        hinweis: "Die frühere Änderungsangabe bleibt erhalten. Hinzu kommt der Hinweis auf die geänderten Farben. Damit ist erkennbar, welche Bearbeitung bereits vorlag und was du selbst angepasst hast."
    },
    {
        id: "SEC_05-Q3", modul: "SEC_05",
        codeAntworten: true,
        frage: "Welcher Lizenzlink gehört in den Nachweis für das ursprüngliche Schaubild?",
        beispiel: {
            titel: "Bildnachweis · Original und eigene Beiträge",
            felder: [
                ["Vorlage", "Für die Broschüre wurde die Ausgabe 2025 verwendet. Sie trägt die Lizenz „Namensnennung 4.0 International“. Das Archiv enthält auch die Ausgabe 2023 unter „Namensnennung 3.0“."],
                ["Redaktion", "Die eigenen Begleittexte stehen unter „Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 International“. Der Bildnachweis erhält ein eigenes Lizenzfeld."],
                ["Auswahl", "Alle Pfade beziehen sich auf die Website creativecommons.org."]
            ]
        },
        richtig: "/licenses/by/4.0/",
        falsch: [
            "/licenses/by/3.0/",
            "/licenses/by-sa/4.0/",
            "/licenses/by-nc/4.0/"
        ],
        hinweis: "„Namensnennung“ entspricht BY. Für das verwendete Bild gilt die Version 4.0. Das zusätzliche SA gehört zu den Begleittexten, die Version 3.0 zum Archivbild. NC würde die kommerzielle Nutzung beschränken."
    },
    {
        id: "SEC_06-Q3", modul: "SEC_06",
        frage: "Wie viele gleichzeitige Nutzungsrechte fehlen in der Spitzenzeit?",
        beispiel: {
            titel: "Lizenzplanung · Schichtwechsel im Helpdesk",
            felder: [
                ["Vertrag", "Eine Lizenz je gleichzeitig aktiver Sitzung. Fünf Lizenzen sind vorhanden. Abgemeldete Sitzungen geben die Lizenz sofort frei."],
                ["Frühschicht", "Vier Sitzungen von 08:00 bis 12:15 Uhr."],
                ["Spätschicht", "Drei weitere Sitzungen von 12:00 bis 16:00 Uhr."],
                ["Schulung", "Zwei weitere Sitzungen von 12:20 bis 12:50 Uhr. Es gibt keine weiteren Zugriffe."]
            ]
        },
        richtig: "Es fehlen zwei Lizenzen.",
        falsch: [
            "Es fehlt eine Lizenz.",
            "Es fehlen drei Lizenzen.",
            "Es fehlen vier Lizenzen."
        ],
        hinweis: "Zwischen 12:00 und 12:15 Uhr laufen vier plus drei, also sieben Sitzungen. Bei fünf vorhandenen Lizenzen fehlen zwei. Während der Schulung ist die Frühschicht schon abgemeldet. Dann reichen fünf Lizenzen genau aus. Maßgeblich ist hier das vereinbarte Concurrent-Modell."
    },
    {
        id: "PC_04-Q1",
        modul: "PC_04",
        frage: "Eine KI verweist auf Abschnitt 4 und verspricht bei Firmware 2.1 je 60 Hz für zwei UHD-Monitore. Welcher Abschnitt belegt den Höchstwert für diese Konfiguration?",
        beispiel: {
            titel: "Fiktives Herstellerhandbuch · Dock K2",
            felder: [
                ["Prüfauftrag", "Das Dock nutzt Firmware 2.1. Die Tabelle nennt je Version die Anzahl der gleichzeitig betriebenen UHD-Monitore und die Höchstfrequenz pro Bildschirm."]
            ],
            tabelle: {
                spalten: ["Abs.","Version","Anzahl","Max. Hz"],
                zeilen: [
                    [3,"2.0",2,30],
                    [4,"2.1",1,60],
                    [5,"2.1",2,30],
                    [6,"2.2",2,60]
                ]
            }
        },
        richtig: "Abschnitt 5 belegt je 30 Hz.",
        falsch: [
            "Abschnitt 3 belegt je 30 Hz.",
            "Abschnitt 4 belegt je 60 Hz.",
            "Abschnitt 6 belegt je 60 Hz."
        ],
        hinweis: "Abschnitt 4 existiert, gilt aber nur für einen Bildschirm. Für zwei gleichzeitig betriebene UHD-Monitore mit Firmware 2.1 nennt Abschnitt 5 je 30 Hz. Abschnitt 3 nennt zwar denselben Wert, gehört aber zu Version 2.0. Die 60 Hz in Abschnitt 6 gelten für Version 2.2."
    },
    {
        id: "PC_04-Q2",
        modul: "PC_04",
        frage: "Wie viele neue Geräte muss das Team mindestens beschaffen, damit die Reserve nach dem Kauf das Ziel erreicht?",
        beispiel: {
            titel: "KI-Vorschlag · Reserve für den Notebookpool",
            felder: [
                ["Bestand", "Von insgesamt 150 Notebooks sind 25 in Reserve. Alle übrigen bleiben im Einsatz."],
                ["Ziel", "Mindestens 20 % des gesamten Bestands nach dem Kauf sollen Reservegeräte sein. Alle neuen Geräte kommen in die Reserve."],
                ["KI-Vorschlag", "„20 % von 150 sind 30. Kauft fünf weitere Notebooks, dann sind 30 in Reserve.“"]
            ]
        },
        richtig: "7 neue Geräte",
        falsch: [
            "5 neue Geräte",
            "6 neue Geräte",
            "8 neue Geräte"
        ],
        hinweis: "Der Kauf vergrößert auch den Gesamtbestand. Mit fünf neuen Geräten wären 30 von 155 in Reserve, also nur rund 19,35 %. Sechs ergeben 31 von 156 oder rund 19,87 %. Erst sieben ergeben 32 von 157 oder rund 20,38 %. Damit ist die Mindestquote erreicht."
    },
    {
        id: "PC_04-Q3",
        modul: "PC_04",
        frage: "Eine KI sagt drei Minuten für die gesamte Übertragung voraus. Du prüfst die Schätzung nach zwei Minuten. Welche Datenmenge ist schon übertragen und welche Restzeit ergibt sich aus den Messwerten?",
        beispiel: {
            titel: "Dateiübertragung · Gegenprobe zur KI-Schätzung",
            felder: [
                ["Auftrag", "Die Datei umfasst 3.000 MB. Rechne mit dezimalen Einheiten und den gemessenen Nutzdatenraten."],
                ["Prognose", "Die Rate aus der zweiten Minute bleibt bis zum Ende konstant."]
            ],
            tabelle: {
                spalten: ["Zeitraum","Nutzdatenrate"],
                zeilen: [
                    ["Erste Minute","160 Mbit/s"],
                    ["Zweite Minute","120 Mbit/s"]
                ]
            }
        },
        richtig: "2.100 MB übertragen, noch 60 Sekunden.",
        falsch: [
            "2.100 MB übertragen, noch 45 Sekunden.",
            "2.400 MB übertragen, noch 40 Sekunden.",
            "1.800 MB übertragen, noch 60 Sekunden."
        ],
        hinweis: "Die erste Minute liefert 160 × 60 ÷ 8 = 1.200 MB, die zweite 120 × 60 ÷ 8 = 900 MB. Von 3.000 MB bleiben 900 MB. Bei 120 Mbit/s oder 15 MB/s dauert der Rest 60 Sekunden. Die KI-Schätzung stimmt unter der vorgegebenen Annahme."
    },
    {
        id: "SEC_12-Q1", modul: "SEC_12",
        frage: "Welcher Entwurf erfüllt die Übungsregel und erhält den entscheidenden Vergleich?",
        beispiel: {
            titel: "KI-Übung · Druckfehler eingrenzen",
            felder: [
                ["Aufgabe", "Ein erfundener Supportfall soll zeigen, dass derselbe Drucker von einem zweiten Arbeitsplatz aus funktioniert. Die KI soll dazu eine Rückfrage formulieren."],
                ["Regel", "Nur vollständig erfundene Angaben sind freigegeben. Keine echten Ticketnummern, Kennungen oder Anhänge."],
                ["Entwürfe", "PC A, PC B und Drucker X sind erfundene Bezeichnungen."]
            ]
        },
        richtig: "PC A scheitert an Drucker X, PC B druckt auf X. Alle Angaben sind erfunden.",
        falsch: [
            "PC A scheitert an Drucker X, PC B druckt auf Y. Alle Angaben sind erfunden.",
            "PC A scheitert an Drucker X, PC B druckt auf X. Die echte Ticketnummer bleibt.",
            "PC A druckt erst nach einem Neustart auf Drucker X. Alle Angaben sind erfunden."
        ],
        hinweis: "Der Vergleich braucht zwei Arbeitsplätze und denselben Drucker. Ein anderer Drucker oder ein Neustart beantwortet eine andere Frage. Die echte Ticketnummer wäre ein unnötiger Bezug zum Ausgangsfall und ist nach der Übungsregel ausgeschlossen."
    },
    {
        id: "SEC_12-Q2", modul: "SEC_12",
        frage: "Welche Kombination würde trotz entferntem Namen genau eine Person im Team erkennen lassen?",
        beispiel: {
            titel: "Übungsdaten · Kleine Standorte",
            felder: [
                ["Nord", "Zwei Personen im Support, eine in der Disposition."],
                ["Süd", "Zwei Personen im Support, zwei in der Disposition."],
                ["Zusatzwissen", "Die Empfänger kennen den vollständigen Dienstplan. Jede Person hat genau eine Rolle und arbeitet an einem Standort."]
            ]
        },
        richtig: "Standort Nord und Rolle Disposition.",
        falsch: [
            "Standort Süd und Rolle Disposition.",
            "Standort Nord und Rolle Support.",
            "Standort Süd und Rolle Support."
        ],
        hinweis: "Nur in Nord gibt es genau eine Person in der Disposition. Wer den Dienstplan kennt, kann sie anhand beider Angaben erkennen. Bei den übrigen Kombinationen passen hier jeweils zwei Personen. Auch zwei Treffer garantieren noch keine Anonymität."
    },
    {
        id: "SEC_12-Q3", modul: "SEC_12",
        frage: "Welche beiden Bestandteile müssen vor der Weitergabe noch bereinigt oder entfernt werden?",
        beispiel: {
            titel: "KI-Übung · Kontrolle eines Beispielpakets",
            felder: [
                ["Freigaberegel", "Vor der Weitergabe müssen alle realen Kennungen entfernt sein. Die inhaltlich erforderlichen Teile sollen erhalten bleiben."],
                ["A und B", "A ist der frei erfundene Fragetext. B ist ein Bildschirmfoto mit erfundenem Inhalt, aber einem echten Benutzernamen im sichtbaren Dateipfad."],
                ["C und D", "C ist ein Testprotokoll mit erfundenen Zeitwerten und einer echten Ticketkennung im Dateinamen. D ist eine eigens erstellte Skizze mit fiktiven Geräten."]
            ]
        },
        richtig: "B und C · Bildschirmfoto und Testprotokoll.",
        falsch: [
            "A und B · Fragetext und Bildschirmfoto.",
            "A und C · Fragetext und Testprotokoll.",
            "B und D · Bildschirmfoto und technische Skizze."
        ],
        hinweis: "Beim Bildschirmfoto verrät der sichtbare Pfad eine echte Kennung. Beim Testprotokoll steckt sie im Dateinamen. Kontrolliere nach der Bereinigung die tatsächliche Weitergabefassung einschließlich Dateinamen und Anhängen."
    }
];
