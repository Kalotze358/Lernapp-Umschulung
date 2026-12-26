const lf07Fragen = [
    {
        id: "lf07q001",
        frage: "Welche Abfolge verbindet die gemessene Helligkeit über eine digitale Entscheidung mit einer Änderung des Lichteinfalls?",
        antworten: [
            {
                text: "Licht messen, Helligkeit speichern, Tageskurve anzeigen",
                richtig: false
            },
            {
                text: "Licht messen, Grenzwert prüfen, Rollladen absenken",
                richtig: true
            },
            {
                text: "Uhrzeit lesen, Zeitplan prüfen, Rollladen absenken",
                richtig: false
            },
            {
                text: "Licht messen, Messwert senden, Grenzwert speichern",
                richtig: false
            }
        ],
        hinweis: "Die Helligkeit ist die Eingabe. Die Software entscheidet anhand des Grenzwerts, und der Motor verändert den Lichteinfall. Ein reiner Zeitplan nutzt keinen Messwert aus dem Raum.",
        lernfelder: ["lf07"],
        themen: ["cps-grundlagen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf07q002",
        frage: "Welche Bauteile liefern der Zentrale einen gemessenen Zustand der Wohnung?",
        antworten: [
            {
                text: "Der Magnetkontakt am Küchenfenster",
                richtig: true
            },
            {
                text: "Der Stellmotor am Heizkörperventil",
                richtig: false
            },
            {
                text: "Der Bewegungsmelder an der Flurdecke",
                richtig: true
            },
            {
                text: "Das Schaltrelais für die Flurlampe",
                richtig: false
            }
        ],
        hinweis: "Der Kontakt meldet die Fensterstellung und der Melder eine Bewegung. Stellmotor und Relais führen die Schaltbefehle aus. Entscheidend ist die Aufgabe des Bauteils.",
        lernfelder: ["lf07"],
        themen: ["sensoren"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf07q003",
        frage: "Welche Aufgabe übernimmt der Aktor bei diesem Vorgang?",
        beispiel: {
            titel: "Lüftung im Bad",
            felder: [
                ["Messung", "Der Sensor meldet 71 % relative Luftfeuchte."],
                ["Ablauf", "Oberhalb von 65 % sendet die Zentrale über ein Gateway einen Öffnungsbefehl an den Klappenantrieb."]
            ]
        },
        antworten: [
            {
                text: "Die relative Luftfeuchte im Bad messen.",
                richtig: false
            },
            {
                text: "Den Messwert mit 65 % vergleichen.",
                richtig: false
            },
            {
                text: "Den Einschaltbefehl weiterleiten.",
                richtig: false
            },
            {
                text: "Die Lüfterklappen elektrisch öffnen.",
                richtig: true
            }
        ],
        hinweis: "Ein Aktor setzt ein Steuersignal in eine physische Wirkung um. Hier bewegt der Antrieb die Klappen. Messen, Vergleichen und Übermitteln liegen davor.",
        lernfelder: ["lf07"],
        themen: ["aktoren"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf07q004",
        frage: "Welche Bauteile wirken im Modell als Aktoren?",
        beispiel: {
            titel: "Gewächshaus",
            felder: [
                ["Aufbau", "Am Tank meldet ein Schalter den Füllstand. Die Anlage regelt Wasserzufuhr und Belüftung."]
            ]
        },
        antworten: [
            {
                text: "Das Motorventil für den Wasserzulauf",
                richtig: true
            },
            {
                text: "Der Schwimmerschalter für den Füllstand",
                richtig: false
            },
            {
                text: "Die Förderpumpe für das Gießwasser",
                richtig: true
            },
            {
                text: "Der Antrieb für das Dachfenster",
                richtig: true
            }
        ],
        hinweis: "Ventil, Pumpe und Fensterantrieb verändern den Wasserfluss oder die Fensterstellung. Der Schwimmerschalter meldet hier den Füllstand als Eingangssignal.",
        lernfelder: ["lf07"],
        themen: ["aktoren"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf07q005",
        frage: "Welcher Baustein kann alle drei Aufgaben auf einem Chip übernehmen?",
        beispiel: {
            titel: "Funkthermometer",
            felder: [
                ["Auftrag", "Ein Programm ausführen, den letzten Messwert speichern und eine Statusanzeige ansteuern."]
            ]
        },
        antworten: [
            {
                text: "Ein Speicherchip mit serieller Schnittstelle",
                richtig: false
            },
            {
                text: "Ein Wandler mit mehreren analogen Eingängen",
                richtig: false
            },
            {
                text: "Ein Mikrocontroller mit Speicher und GPIO",
                richtig: true
            },
            {
                text: "Ein Schieberegister mit mehreren digitalen Ausgängen",
                richtig: false
            }
        ],
        hinweis: "Der Mikrocontroller führt das Programm auf seinem Prozessor aus, hält Werte im Speicher und kann die Ein- und Ausgänge ansteuern. Die übrigen Bausteine übernehmen jeweils Teilaufgaben.",
        lernfelder: ["lf07"],
        themen: ["mikrocontroller"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf07q006",
        frage: "Woran erkennst du hier ein eingebettetes System?",
        beispiel: {
            titel: "Waschmaschine",
            felder: [
                ["Funktion", "Eine eingebaute Platine wertet den Wasserstand aus und koordiniert Pumpe und Trommel. Per WLAN meldet sie das Programmende."]
            ]
        },
        antworten: [
            {
                text: "Der Rechner führt die Waschprogramme im Gerät aus.",
                richtig: true
            },
            {
                text: "Der Rechner besitzt eine eigene Netzwerkschnittstelle.",
                richtig: false
            },
            {
                text: "Der Rechner speichert mehrere Messwerte gleichzeitig.",
                richtig: false
            },
            {
                text: "Der Rechner erhält regelmäßig Updates.",
                richtig: false
            }
        ],
        hinweis: "Das Rechnersystem ist in die Waschmaschine integriert und führt dort den Waschablauf aus. Vernetzung, Speichergröße und Updates allein sagen wenig über seinen Einsatzzweck aus.",
        lernfelder: ["lf07"],
        themen: ["embedded-systeme"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf07q007",
        frage: "Welche Funktionen bleiben nach dem beschriebenen Ausfall technisch möglich?",
        beispiel: {
            titel: "Home Assistant im Heimnetz",
            felder: [
                ["Lokal", "Temperaturfühler, Home Assistant und Lüfter kommunizieren im Hausnetz. Die Automatisierung läuft auf dem lokalen Server."],
                ["Störung", "Die einzige Internetverbindung ist ausgefallen. LAN und WLAN funktionieren."]
            ]
        },
        antworten: [
            {
                text: "Die Temperatur im lokalen Dashboard anzeigen.",
                richtig: true
            },
            {
                text: "Die Messreihe an das externe Cloudarchiv senden.",
                richtig: false
            },
            {
                text: "Bei Hitze die Lüftung im Haus einschalten.",
                richtig: true
            },
            {
                text: "Den Gerätestatus von unterwegs per Internet abrufen.",
                richtig: false
            }
        ],
        hinweis: "Sensor, Zentrale und Lüfter erreichen einander weiterhin im Hausnetz. Cloudarchiv und Fernzugriff brauchen den unterbrochenen Internetweg. Bei IoT-Geräten entscheidet der tatsächliche Kommunikationsweg.",
        lernfelder: ["lf07"],
        themen: ["iot"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf07q008",
        frage: "Welche Zuordnung beschreibt die Signale direkt an den beiden Ausgängen?",
        beispiel: {
            titel: "Zwei Ausgänge am Messgerät",
            felder: [
                ["Ausgang A", "Die Spannung folgt der Helligkeit stufenlos von 0 bis 3 V."],
                ["Ausgang B", "Der Ausgang meldet über zwei Pegel, ob die Schwelle erreicht ist."]
            ]
        },
        antworten: [
            {
                text: "A und B liefern beide analoge Signale.",
                richtig: false
            },
            {
                text: "A liefert ein digitales Signal, B ein analoges.",
                richtig: false
            },
            {
                text: "A liefert ein analoges Signal, B ein digitales.",
                richtig: true
            },
            {
                text: "A und B liefern beide digitale Signale.",
                richtig: false
            }
        ],
        hinweis: "Am Ausgang A kann die Spannung stufenlos variieren. Bei B haben nur zwei Zustände eine Bedeutung. Auch ein digitales Signal kann durch elektrische Spannungen dargestellt werden.",
        lernfelder: ["lf07"],
        themen: ["digitale-analoge-signale"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf07q009",
        frage: "Welche Zuordnungen passen zu den Signalwegen des Prüfstands?",
        beispiel: {
            titel: "Prüfstand",
            felder: [
                ["Eingang", "Der Rechner soll die analoge Messspannung als Zahlenwert verarbeiten."],
                ["Ausgang", "Ein Antrieb benötigt den berechneten Stellwert als analoge Spannung."]
            ]
        },
        antworten: [
            {
                text: "Ein ADC liefert aus der Messspannung eine Zahl.",
                richtig: true
            },
            {
                text: "Ein DAC liefert aus der Messspannung eine Zahl.",
                richtig: false
            },
            {
                text: "Ein ADC erzeugt aus dem Stellwert eine Spannung.",
                richtig: false
            },
            {
                text: "Ein DAC erzeugt aus dem Stellwert eine Spannung.",
                richtig: true
            }
        ],
        hinweis: "Beim ADC geht es von analog nach digital, beim DAC in die Gegenrichtung. Lies dafür die ersten beiden Buchstaben als Richtung. Das C steht für Converter.",
        lernfelder: ["lf07"],
        themen: ["adc-dac"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q010",
        frage: "Welcher Eingang liefert dem Programm die nötige Information, um die beiden Temperaturen zu unterscheiden?",
        beispiel: {
            titel: "Temperaturfühler",
            felder: [
                ["Messpunkte", "Bei 20 °C liegen konstant 1,50 V an, bei 21 °C konstant 1,55 V."],
                ["Annahme", "Die Spannungen liegen im zulässigen Messbereich. Rauschen und Messfehler werden vernachlässigt."]
            ]
        },
        antworten: [
            {
                text: "Ein Digitaleingang mit einer Schwelle bei 1,0 V",
                richtig: false
            },
            {
                text: "Ein ADC mit 0,01 V Abstand zwischen zwei Stufen",
                richtig: true
            },
            {
                text: "Ein Zählereingang für die Zahl der Pegelwechsel",
                richtig: false
            },
            {
                text: "Ein Digitaleingang mit einer Schwelle bei 2,0 V",
                richtig: false
            }
        ],
        hinweis: "Die Spannungen liegen beide über 1,0 V und beide unter 2,0 V. Die Digitaleingänge liefern daher jeweils denselben Zustand. Mit einer Schrittweite von 0,01 V entspricht der Unterschied von 0,05 V fünf Stufen.",
        lernfelder: ["lf07"],
        themen: ["sensoren", "adc-dac"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q011",
        frage: "Welche Zuordnungen der Anschlüsse passen zu den Schnittstellen auf dieser Platine?",
        beispiel: {
            titel: "Beschriftung der Platine",
            felder: [
                ["Stecker A", "SDA, SCL"],
                ["Stecker B", "TX, RX, asynchrone Übertragung"],
                ["Stecker C", "SCK, MOSI, MISO, CS"]
            ]
        },
        antworten: [
            {
                text: "SDA und SCL gehören zum I²C-Bus.",
                richtig: true
            },
            {
                text: "TX und RX gehören hier zur UART.",
                richtig: true
            },
            {
                text: "SCK und CS gehören hier zur UART.",
                richtig: false
            },
            {
                text: "SCK und CS gehören hier zu SPI.",
                richtig: true
            }
        ],
        hinweis: "I²C nutzt SDA für Daten und SCL für den Takt. Die asynchrone UART sendet und empfängt über TX und RX. Bei SPI geben SCK und CS hier den Takt und die Auswahl des Bausteins vor.",
        lernfelder: ["lf07"],
        themen: ["schnittstellen-cps"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q012",
        frage: "Welche Langform von GPIO passt zur frei wählbaren Richtung eines digitalen Anschlusses?",
        antworten: [
            {
                text: "General Peripheral Interface Output",
                richtig: false
            },
            {
                text: "General Purpose Internal Operation",
                richtig: false
            },
            {
                text: "Global Pin Input/Output",
                richtig: false
            },
            {
                text: "General Purpose Input/Output",
                richtig: true
            }
        ],
        hinweis: "General Purpose bedeutet allgemein verwendbar. Input und Output beschreiben die beiden Richtungen. Welche Funktionen ein bestimmter Pin unterstützt, steht im Datenblatt.",
        lernfelder: ["lf07"],
        themen: ["gpio"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf07q013",
        frage: "Welche Aussagen folgen aus der Belegung und den beiden gelesenen Pegeln?",
        beispiel: {
            titel: "Fensteranzeige",
            felder: [
                ["Pin A", "Eingang vom Fensterkontakt. LOW bedeutet offen, HIGH bedeutet geschlossen."],
                ["Pin B", "Ausgang zum Lampentreiber. HIGH fordert Licht an, LOW schaltet es ab."],
                ["Messung", "A ist LOW und B ist HIGH. Eine Rückmeldung der Lampe fehlt."]
            ]
        },
        antworten: [
            {
                text: "Der Fensterkontakt wird als Eingang gelesen.",
                richtig: true
            },
            {
                text: "Das Fenster ist laut Kontakt geschlossen.",
                richtig: false
            },
            {
                text: "Die Steuerung fordert die Lampe zum Einschalten auf.",
                richtig: true
            },
            {
                text: "Der Ausgang bestätigt, dass die Lampe wirklich leuchtet.",
                richtig: false
            }
        ],
        hinweis: "LOW am Eingang steht hier für ein offenes Fenster. HIGH am Ausgang ist der Einschaltbefehl an den Treiber. Für einen Nachweis der tatsächlichen Wirkung bräuchte man eine Rückmeldung.",
        lernfelder: ["lf07"],
        themen: ["gpio", "aktoren", "sensoren"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q014",
        frage: "Welche Änderung macht aus dem zeitgesteuerten Gießen eine Regelung der Bodenfeuchte?",
        beispiel: {
            titel: "Pflanzkasten",
            felder: [
                ["Bisher", "Eine Zeitschaltuhr lässt die Pumpe jeden Morgen zwei Minuten laufen."],
                ["Ziel", "Die Bodenfeuchte soll trotz unterschiedlich warmer Tage um einen vorgegebenen Sollwert bleiben."]
            ]
        },
        antworten: [
            {
                text: "Die Pumpe jeden Morgen zur selben Uhrzeit starten.",
                richtig: false
            },
            {
                text: "Die Laufzeit nach dem Wochentag auswählen.",
                richtig: false
            },
            {
                text: "Gießen, bis die gemessene Feuchte den Sollwert erreicht.",
                richtig: true
            },
            {
                text: "Die Feuchte nach jedem Gießen im Verlauf speichern.",
                richtig: false
            }
        ],
        hinweis: "Bei der Regelung beeinflusst der zurückgemeldete Istwert die nächste Entscheidung. Das reine Speichern der Feuchte schließt den Regelkreis noch nicht.",
        lernfelder: ["lf07"],
        themen: ["steuerung-regelung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q015",
        frage: "Welchen Zustand hat die Heizung nach jedem der drei Messwerte in zeitlicher Reihenfolge?",
        beispiel: {
            titel: "Raumthermostat im Wohnzimmer",
            felder: [
                ["Start", "Heizung AUS, Sollwert 21,0 °C."],
                ["Regel", "Unter 20,8 °C einschalten, über 21,2 °C ausschalten. Dazwischen den letzten Zustand behalten."],
                ["Messreihe", "20,6 °C → 21,1 °C → 21,4 °C"]
            ]
        },
        antworten: [
            {
                text: "EIN → AUS → AUS",
                richtig: false
            },
            {
                text: "EIN → EIN → AUS",
                richtig: true
            },
            {
                text: "AUS → EIN → AUS",
                richtig: false
            },
            {
                text: "EIN → EIN → EIN",
                richtig: false
            }
        ],
        hinweis: "20,6 °C unterschreitet die Einschaltschwelle. Bei 21,1 °C bleibt die Heizung an. Erst 21,4 °C überschreitet die Ausschaltschwelle. Die unterschiedlichen Schwellen für das Ein- und Ausschalten erzeugen eine Hysterese.",
        lernfelder: ["lf07"],
        themen: ["steuerung-regelung", "sensoren", "aktoren"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q016",
        frage: "Bei welchen Ereignissen sendet die Automatisierung einen neuen Einschaltbefehl?",
        beispiel: {
            titel: "Flurlicht in Home Assistant",
            felder: [
                ["Regel", "Bei neu erkannter Bewegung und einer Beleuchtungsstärke unter 30 lx die Lampe einschalten."],
                ["Test", "Vier unabhängige Versuche. Vor jedem Versuch ist die Lampe aus und es liegt keine Bewegung vor."]
            ]
        },
        antworten: [
            {
                text: "Bei Bewegung und 30 lx um 17:00 Uhr",
                richtig: false
            },
            {
                text: "Bei Bewegung und 29 lx um 17:30 Uhr",
                richtig: true
            },
            {
                text: "Ohne Bewegung und 12 lx um 18:00 Uhr",
                richtig: false
            },
            {
                text: "Bei Bewegung und 12 lx um 18:30 Uhr",
                richtig: true
            }
        ],
        hinweis: "Bewegung und weniger als 30 Lux müssen gleichzeitig vorliegen. Bei genau 30 Lux ist die Bedingung nicht erfüllt. Ohne Bewegung bleibt der Schaltbefehl auch im Dunkeln aus.",
        lernfelder: ["lf07"],
        themen: ["automatisierung", "sensoren", "aktoren"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q017",
        frage: "Welche Funkmodule erfüllen alle drei Anforderungen am Montageort?",
        beispiel: {
            titel: "Funkstrecke zum Gartenhaus",
            felder: [
                ["Anforderung", "Mindestens 80 m Reichweite, mindestens 6 kbit/s Nutzdatenrate und höchstens 7 mW mittlere Leistungsaufnahme."],
                ["Vergleich", "Die Messwerte gelten für dieselben Hindernisse und dasselbe Sendeintervall."]
            ]
        },
        antworten: [
            {
                text: "A mit 90 m, 8 kbit/s und 6 mW",
                richtig: true
            },
            {
                text: "B mit 120 m, 4 kbit/s und 4 mW",
                richtig: false
            },
            {
                text: "C mit 75 m, 12 kbit/s und 5 mW",
                richtig: false
            },
            {
                text: "D mit 80 m, 6 kbit/s und 7 mW",
                richtig: true
            }
        ],
        hinweis: "A übertrifft die Mindestwerte und bleibt unter dem Verbrauchslimit. D liegt genau auf allen drei Grenzen. B ist zu langsam, C erreicht den Montageort nicht.",
        lernfelder: ["lf07"],
        themen: ["kommunikation-iot", "iot"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q018",
        frage: "Welcher Nachrichtenweg versorgt beide Anzeigen über MQTT mit derselben neuen Temperatur?",
        beispiel: {
            titel: "Zwei Anzeigen",
            felder: [
                ["Aufbau", "Fühler, Home Assistant und Wanddisplay sind MQTT-Clients. Beide Anzeigen haben das Topic haus/flur/temperatur beim Broker abonniert."],
                ["Zeitpunkt", "Alle drei Clients sind verbunden, bevor der Fühler seinen neuen Wert sendet."]
            ]
        },
        antworten: [
            {
                text: "Der Broker fragt den Wert beim Fühler für jede Anzeige einzeln ab.",
                richtig: false
            },
            {
                text: "Die Anzeigen abonnieren beim Fühler und melden das Abo dem Broker.",
                richtig: false
            },
            {
                text: "Der Fühler sendet an den Broker, der den Wert an beide Anzeigen verteilt.",
                richtig: true
            },
            {
                text: "Der Fühler fragt die Abos ab und sendet direkt an beide Anzeigen.",
                richtig: false
            }
        ],
        hinweis: "Der Fühler ist der Publisher. Er veröffentlicht den Wert unter einem Topic. Der Broker vermittelt die Nachricht an die beiden verbundenen Subscriber mit passendem Abonnement.",
        lernfelder: ["lf07"],
        themen: ["mqtt"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q019",
        frage: "Wer veröffentlicht die MQTT-Nachricht und aus welchem JSON-Feld liest Home Assistant die Raumtemperatur?",
        beispiel: {
            titel: "Temperatur im Wohnzimmer",
            felder: [
                ["Funkstrecke", "Der Raumfühler meldet die Temperatur per Zigbee an die Bridge."],
                ["MQTT-Protokoll", "Die Bridge heißt Zigbee2MQTT. Am Broker kommt eine Nachricht auf zigbee2mqtt/wohnzimmer an. Home Assistant hat dieses Topic abonniert."],
                ["Nutzdaten", "{\"temperature\":20.8,\"humidity\":54}"]
            ]
        },
        antworten: [
            {
                text: "Der Raumfühler mit dem Feld temperature",
                richtig: false
            },
            {
                text: "Zigbee2MQTT mit dem Feld humidity",
                richtig: false
            },
            {
                text: "Home Assistant mit dem Feld temperature",
                richtig: false
            },
            {
                text: "Zigbee2MQTT mit dem Feld temperature",
                richtig: true
            }
        ],
        hinweis: "Der Fühler liefert den Messwert per Zigbee. Erst die Bridge veröffentlicht ihn als MQTT-Nachricht. Home Assistant empfängt sie als Subscriber. Das Feld temperature enthält 20,8 °C, humidity die relative Luftfeuchte.",
        lernfelder: ["lf07"],
        themen: ["mqtt", "sensoren"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q020",
        frage: "Welche Änderungen schließen die beiden festgestellten Lücken direkt?",
        beispiel: {
            titel: "Fühler im Schulnetz",
            felder: [
                ["Befund", "Alle Geräte nutzen dasselbe werkseitige Kennwort. Schülergeräte erreichen auch die Wartungsoberfläche."],
                ["Ziel", "Aus dem Schülernetz soll nur der Messdienst erreichbar sein. Die Wartung läuft über ein getrenntes Verwaltungsnetz."]
            ]
        },
        antworten: [
            {
                text: "Für jedes Gerät eigene sichere Zugangsdaten einrichten.",
                richtig: true
            },
            {
                text: "Die Aufbewahrungszeit der Ereignisprotokolle erhöhen.",
                richtig: false
            },
            {
                text: "Den Zugriff per Netzregel auf den Messdienst begrenzen.",
                richtig: true
            },
            {
                text: "Den Wartungszugang in der Geräteübersicht ausblenden.",
                richtig: false
            }
        ],
        hinweis: "Eigene Zugangsdaten ersetzen das gemeinsame Herstellerkennwort. Eine Netzregel begrenzt die erreichbaren Dienste. Längere Protokollierung und ein ausgeblendeter Eintrag verhindern den Zugriff nicht.",
        lernfelder: ["lf07"],
        themen: ["cps-sicherheit", "iot"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q021",
        frage: "Welchen Abschnitt der Wirkungskette solltest du nach diesen Befunden als Nächstes prüfen?",
        beispiel: {
            titel: "Gewächshaus ohne Wasserfluss",
            felder: [
                ["Sensor", "Bodenfeuchte 18 %. Eine unabhängige Messung bestätigt den Wert."],
                ["Logik", "Unter 25 % soll die Pumpe laufen. Der Mikrocontroller protokolliert EIN."],
                ["Gegenprobe", "Der Befehl liegt am Pumpenantrieb an. Bei gefülltem Tank kommt am Auslass kein Wasser an."]
            ]
        },
        antworten: [
            {
                text: "Die Umrechnung des Feuchtesignals im Sensor",
                richtig: false
            },
            {
                text: "Den Vergleich der Messwerte im Mikrocontroller",
                richtig: false
            },
            {
                text: "Den Pumpenantrieb und den Durchfluss im Schlauch",
                richtig: true
            },
            {
                text: "Die Datenübertragung zur zentralen Anzeige",
                richtig: false
            }
        ],
        hinweis: "Der Boden ist laut Gegenmessung trocken, der Mikrocontroller entscheidet korrekt und das Einschaltsignal liegt am Antrieb an. Die Wirkung bleibt aus. Pumpe und Wasserweg sind die nächsten Prüfpunkte, eine genaue Ursache steht noch aus.",
        lernfelder: ["lf07"],
        themen: ["cps-grundlagen", "mikrocontroller"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf07q022",
        frage: "Welche Aussagen über die Rolle des Mikrocontrollers sind durch den Aufbau belegt?",
        beispiel: {
            titel: "Förderband",
            felder: [
                ["Maschine", "Der Mikrocontroller auf der eingebauten Platine zählt die Geberimpulse. Er berechnet daraus laufend eine Vorgabe für den Antrieb und sendet sie an den Motorregler."],
                ["Leitrechner", "Die Netzwerkverbindung überträgt ausschließlich die fertige Tagesstatistik zum Leitrechner."]
            ]
        },
        antworten: [
            {
                text: "Er verarbeitet die Impulse des Drehzahlgebers.",
                richtig: true
            },
            {
                text: "Er übernimmt eine feste Aufgabe in der Maschine.",
                richtig: true
            },
            {
                text: "Er erhält den nächsten Stellwert vom Leitrechner.",
                richtig: false
            },
            {
                text: "Er gibt die berechnete Vorgabe an den Antrieb aus.",
                richtig: true
            }
        ],
        hinweis: "Ein Mikrocontroller führt die spezialisierte Software direkt in der Maschine aus. Das ist ein eingebettetes System. Der Leitrechner erhält die Statistik, die Stellwerte entstehen vor Ort.",
        lernfelder: ["lf07"],
        themen: ["mikrocontroller", "embedded-systeme"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q023",
        frage: "Welches Ergebnis ist bei diesem Versuch zu erwarten?",
        beispiel: {
            titel: "Eingebetteter Datenlogger",
            felder: [
                ["Wandler", "Für Spannungen von einschließlich 1,20 V bis unter 1,21 V gilt der Code 120."],
                ["Messung", "Zuerst 1,202 V, dann 1,208 V. Der Wandler verarbeitet beide Werte einzeln und störungsfrei."]
            ]
        },
        antworten: [
            {
                text: "Der ADC liefert zwei Codes, weil die Spannungen verschieden sind.",
                richtig: false
            },
            {
                text: "Der ADC liefert für beide Spannungen denselben digitalen Code.",
                richtig: true
            },
            {
                text: "Der ADC mittelt die beiden Spannungen vor der ersten Ausgabe.",
                richtig: false
            },
            {
                text: "Der ADC meldet den zweiten Wert als Überschreitung des Bereichs.",
                richtig: false
            }
        ],
        hinweis: "Der Wandler ordnet jeder Stufe einen Code zu. Beide Messwerte fallen in dieselbe Stufe und ergeben 120. Durch die Quantisierung geht hier der kleine Unterschied verloren.",
        lernfelder: ["lf07"],
        themen: ["embedded-systeme", "digitale-analoge-signale"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf07q024",
        frage: "Welche Aussagen über die Auswertung der beiden Anschlüsse stimmen?",
        beispiel: {
            titel: "Helligkeitsmodul",
            felder: [
                ["A", "Die Spannung folgt der Beleuchtungsstärke stufenlos."],
                ["B", "Der Pegel wechselt beim Erreichen der eingestellten Helligkeit zwischen LOW und HIGH."],
                ["Auftrag", "Helligkeitsverlauf speichern und den Grenzzustand anzeigen."]
            ]
        },
        antworten: [
            {
                text: "Für den Verlauf an A ist ein passender ADC geeignet.",
                richtig: true
            },
            {
                text: "B liefert die Helligkeit in einzelnen Lux-Schritten.",
                richtig: false
            },
            {
                text: "A enthält bereits ein serielles Datenwort in Lux.",
                richtig: false
            },
            {
                text: "Für das Grenzsignal an B reicht ein digitaler Eingang.",
                richtig: true
            }
        ],
        hinweis: "Am analogen Ausgang lässt sich die Helligkeit abgestuft messen. Das digitale Grenzsignal unterscheidet lediglich zwei Fälle. Wie weit der Messwert über der Schwelle liegt, bleibt bei B offen.",
        lernfelder: ["lf07"],
        themen: ["digitale-analoge-signale", "schnittstellen-cps"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q025",
        frage: "Welche Änderungen erlauben es, beide Fühler einzeln abzufragen? Beurteile jede Möglichkeit für sich.",
        beispiel: {
            titel: "Zwei I²C-Fühler",
            felder: [
                ["Aufbau", "Zwei baugleiche Fühler sind gemeinsam am ersten I²C-Bus angeschlossen. Beide sind auf 0x44 eingestellt."],
                ["Möglichkeiten", "Jeder Fühler unterstützt auch 0x45. Auf der Platine steht ein zweiter unabhängiger I²C-Bus bereit."]
            ]
        },
        antworten: [
            {
                text: "Beide am selben Bus belassen und nacheinander 0x44 abfragen.",
                richtig: false
            },
            {
                text: "Einen Fühler auf 0x45 umstellen und beide Adressen abfragen.",
                richtig: true
            },
            {
                text: "Je einen Fühler an einen der beiden getrennten Busse legen.",
                richtig: true
            },
            {
                text: "Beide am selben Bus belassen und die Softwarevariablen umbenennen.",
                richtig: false
            }
        ],
        hinweis: "Auf einem gemeinsamen I²C-Bus reagieren beide Fühler auf dieselbe Adresse. Eine andere Geräteadresse oder zwei getrennte Busse ermöglichen die gezielte Auswahl. Ein Variablenname ändert die Zuordnung auf dem Bus nicht.",
        lernfelder: ["lf07"],
        themen: ["schnittstellen-cps", "automatisierung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q026",
        frage: "Welche Aussagen lassen sich aus der Messreihe und der Senderegel ableiten?",
        beispiel: {
            titel: "Temperaturalarm im Serverschrank",
            felder: [
                ["Senderegel", "Bei zwei Messungen in Folge über 28,0 °C einmal melden. Erst bei 28,0 °C oder weniger zurücksetzen. Start ohne Alarm."],
                ["12:00 bis 12:03", "Je Minute ein Wert in °C, der Reihe nach 27,9 · 28,1 · 28,2 · 28,5"],
                ["12:04 bis 12:06", "28,0 · 28,3 · 28,4"]
            ]
        },
        antworten: [
            {
                text: "Um 12:02 Uhr ist die Bedingung erstmals erfüllt.",
                richtig: true
            },
            {
                text: "Um 12:03 Uhr löst der hohe Wert eine zweite Warnung aus.",
                richtig: false
            },
            {
                text: "Der Wert um 12:04 Uhr zählt als erste Überschreitung.",
                richtig: false
            },
            {
                text: "Um 12:06 Uhr wird eine weitere Warnung gesendet.",
                richtig: true
            }
        ],
        hinweis: "Um 12:01 und 12:02 Uhr liegen zwei Werte in Folge über 28 °C. Danach bleibt die Warnung gesperrt. Genau 28,0 °C hebt die Sperre auf. Erst 28,3 und 28,4 °C bilden das nächste Paar.",
        lernfelder: ["lf07"],
        themen: ["automatisierung", "kommunikation-iot"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf07q027",
        frage: "Welche Varianten erfüllen Reichweite, Energiebudget und die Vorgabe zur Übertragung?",
        beispiel: {
            titel: "Batteriesensor am Außentor",
            felder: [
                ["Funkstrecke", "Mindestens 800 m. Alle Varianten übertragen die benötigte Datenmenge rechtzeitig."],
                ["Budget", "100 Meldungen pro Tag, zusammen höchstens 300 mJ für die Übertragung. Die Optionen nennen den Bedarf pro Meldung."],
                ["Schutz", "Die Verbindung muss verschlüsselt und die Gegenstelle authentisiert sein. Nur dann gilt sie hier als geschützt."]
            ]
        },
        antworten: [
            {
                text: "A mit 900 m, 2 mJ und geschützter Verbindung",
                richtig: true
            },
            {
                text: "B mit 850 m, 4 mJ und geschützter Verbindung",
                richtig: false
            },
            {
                text: "C mit 800 m, 3 mJ und geschützter Verbindung",
                richtig: true
            },
            {
                text: "D mit 950 m, 1 mJ und ungeschützter Verbindung",
                richtig: false
            }
        ],
        hinweis: "Bei 100 Meldungen braucht A 200 mJ und C genau 300 mJ. Beide erreichen die Gegenstelle. B benötigt 400 mJ und D verfehlt trotz niedrigen Verbrauchs die Schutzvorgabe.",
        lernfelder: ["lf07"],
        themen: ["kommunikation-iot", "cps-sicherheit"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q028",
        frage: "Welche Nachweise erfüllen jeweils einen eigenen Punkt der Abnahme?",
        beispiel: {
            titel: "Elektronisches Schloss am Modell",
            felder: [
                ["Abnahme", "Unberechtigte Befehle abweisen, die tatsächliche Türstellung anzeigen und die freigegebene Firmware nachweisen."],
                ["Aufbau", "Das Übungsmodell hat ein Schloss mit Antrieb und einen getrennten Türkontakt."]
            ]
        },
        antworten: [
            {
                text: "Ein Konto ohne Schaltrecht erhält beim Öffnungsbefehl eine Ablehnung.",
                richtig: true
            },
            {
                text: "Der letzte Öffnungsbefehl wird im Bedienfeld als Türstellung angezeigt.",
                richtig: false
            },
            {
                text: "Die Rückmeldung des Türkontakts wird mit der echten Stellung verglichen.",
                richtig: true
            },
            {
                text: "Die aktive Firmwareversion wird mit dem freigegebenen Stand abgeglichen.",
                richtig: true
            }
        ],
        hinweis: "Ein abgelehnter Befehl prüft die Berechtigung. Der Kontakt belegt die physische Stellung und der Versionsabgleich den Softwarestand. Der zuletzt gesendete Befehl sagt nichts darüber aus, ob sich die Tür bewegt hat.",
        lernfelder: ["lf07"],
        themen: ["cps-sicherheit", "cps-grundlagen"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf07q029",
        frage: "Welche Aussagen passen zur Konfiguration und zum Messwert?",
        beispiel: {
            titel: "Nachtlicht mit aktivem LOW-Signal",
            felder: [
                ["Eingang", "Der Helligkeitssensor liefert eine analoge Spannung. Der ADC meldet 380."],
                ["Regel", "Bei einem Wert unter 400 soll die LED leuchten."],
                ["Ausgang", "Ein digitaler GPIO steuert einen LED-Treiber. LOW schaltet ihn ein, HIGH schaltet ihn aus."]
            ]
        },
        antworten: [
            {
                text: "Der ADC übersetzt die Sensorspannung in einen Zahlenwert.",
                richtig: true
            },
            {
                text: "Die LED bleibt aus, weil der Messwert kleiner als 400 ist.",
                richtig: false
            },
            {
                text: "Der GPIO-Ausgang muss für diesen Messwert LOW liefern.",
                richtig: true
            },
            {
                text: "HIGH am Ausgang würde hier den LED-Treiber einschalten.",
                richtig: false
            }
        ],
        hinweis: "Der ADC liefert 380 und damit einen Wert unter 400. Die LED soll leuchten. Bei diesem Treiber ist LOW der aktive Pegel. Die Programmentscheidung und der elektrische Pegel sind zwei verschiedene Dinge.",
        lernfelder: ["lf07"],
        themen: ["adc-dac", "gpio"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf07q030",
        frage: "Welche Aussagen erklären, warum die Anzeige und die Raumtemperatur auseinanderlaufen können?",
        beispiel: {
            titel: "Wohnzimmer in Home Assistant",
            felder: [
                ["Thermostat", "Der lokale Regler vergleicht den Raumfühler mit dem Sollwert und bewegt das Ventil. Zusätzlich sendet er jede Minute an haus/wohnzimmer/temperatur."],
                ["Anzeige", "Home Assistant hat genau dieses Topic abonniert. Letzter Empfang um 09:59 Uhr mit 20,5 °C."],
                ["Störung", "Seit 10:00 Uhr ist der MQTT-Broker offline. Regler, Fühler und Ventil sind vor Ort funktionsfähig."]
            ]
        },
        antworten: [
            {
                text: "Das Thermostat regelt mit seinem lokalen Messwert weiter.",
                richtig: true
            },
            {
                text: "Der Broker übernimmt während des Ausfalls den Sollwertvergleich.",
                richtig: false
            },
            {
                text: "Home Assistant erhält über das Abo keine neuen Messwerte.",
                richtig: true
            },
            {
                text: "Der angezeigte Wert bestätigt die aktuelle Raumtemperatur.",
                richtig: false
            }
        ],
        hinweis: "Der Vergleich von Soll- und Istwert läuft im Thermostat. Die Veröffentlichung per MQTT ist hier ein eigener Übertragungsweg. Der alte Anzeigewert belegt nur, was zuletzt empfangen wurde.",
        lernfelder: ["lf07"],
        themen: ["steuerung-regelung", "mqtt"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf07q031",
        frage: "Welche Zuordnung von Sensor und Aktor erklärt den beobachteten Ablauf?",
        beispiel: {
            titel: "Lüftung im PC-Raum",
            felder: [
                ["Eingabe", "Der Raumfühler meldet erst 28,0 °C und dann 28,1 °C."],
                ["Ablauf", "Der Mikrocontroller startet bei mehr als 28,0 °C den Lüfter. Er läuft ab der zweiten Messung."]
            ]
        },
        antworten: [
            {
                text: "Sensor ist der Raumfühler, Aktor ist der Mikrocontroller.",
                richtig: false
            },
            {
                text: "Sensor ist der Mikrocontroller, Aktor ist der Lüftermotor.",
                richtig: false
            },
            {
                text: "Sensor ist der Raumfühler, Aktor ist der Lüftermotor.",
                richtig: true
            },
            {
                text: "Sensor ist der Lüftermotor, Aktor ist der Raumfühler.",
                richtig: false
            }
        ],
        hinweis: "Der Fühler misst, der Mikrocontroller vergleicht und der Motor bewegt die Luft. Erst 28,1 °C liegt über dem Grenzwert. Genau 28,0 °C löst noch keinen Start aus.",
        lernfelder: ["lf07"],
        themen: ["cps-grundlagen", "sensoren", "aktoren", "mikrocontroller", "automatisierung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q032",
        frage: "Wie viele verschiedene Digitalwerte stehen für die Helligkeit zur Verfügung, wenn der Wandler alle 10 Bit nutzt?",
        beispiel: {
            titel: "Lichtsensor",
            felder: [
                ["Datenblatt", "Idealer 10-Bit-ADC mit vorzeichenlosen Codes, beginnend bei 0. Kein Code ist reserviert."]
            ]
        },
        antworten: [
            {
                text: "1.023 Werte",
                richtig: false
            },
            {
                text: "1.025 Werte",
                richtig: false
            },
            {
                text: "512 Werte",
                richtig: false
            },
            {
                text: "1.024 Werte",
                richtig: true
            }
        ],
        hinweis: "Zehn Bit ergeben 2¹⁰ = 1.024 Bitmuster. Bei einer Zählung ab null ist 1.023 der höchste Code. Die Null gehört als eigener Wert dazu.",
        lernfelder: ["lf07"],
        themen: ["digitale-analoge-signale", "adc-dac", "sensoren"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q033",
        frage: "Welche Aussagen erklären den Fehler und die passende Korrektur?",
        beispiel: {
            titel: "Mehrfach belegter Pin",
            felder: [
                ["Datenblatt", "Pin P kann entweder als GPIO oder als UART-TX arbeiten. Der Pin unterstützt keinen Parallelbetrieb beider Funktionen."],
                ["Diagnose", "Aktiv ist UART-TX. Ein geplanter Fensterkontakt soll künftig an P eingelesen werden."]
            ]
        },
        antworten: [
            {
                text: "TX kennzeichnet hier die Senderichtung des Anschlusses.",
                richtig: true
            },
            {
                text: "Ein Programm kann P gleichzeitig als TX und GPIO nutzen.",
                richtig: false
            },
            {
                text: "Für den Kontakt muss der Pin als GPIO-Eingang arbeiten.",
                richtig: true
            },
            {
                text: "Die bisherige TX-Funktion muss an P deaktiviert werden.",
                richtig: true
            }
        ],
        hinweis: "Der Pin hat mehrere mögliche Funktionen, von denen hier jeweils eine aktiv ist. Für den Kontakt braucht die Software den digitalen Eingang. Soll die UART weiter senden, muss ihre Ausgabe auf einen geeigneten anderen Pin wechseln.",
        lernfelder: ["lf07"],
        themen: ["gpio", "schnittstellen-cps", "mikrocontroller"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q034",
        frage: "Wie ist der Heizbetrieb in Bezug auf die Raumtemperatur einzuordnen?",
        beispiel: {
            titel: "Heizung mit Wandtaster",
            felder: [
                ["Taster", "Jeder Tastendruck startet fünf Minuten Heizbetrieb."],
                ["Anzeige", "Ein Fühler schreibt die Raumtemperatur ins Dashboard. Das Zeitprogramm liest diese Werte nicht."]
            ]
        },
        antworten: [
            {
                text: "Eine Regelung, weil der Zeitgeber die Laufzeit begrenzt.",
                richtig: false
            },
            {
                text: "Eine Steuerung, weil der Raumwert den Ablauf nicht ändert.",
                richtig: true
            },
            {
                text: "Eine Regelung, weil der Fühler die Temperatur meldet.",
                richtig: false
            },
            {
                text: "Eine Steuerung, weil der Taster ein digitales Signal liefert.",
                richtig: false
            }
        ],
        hinweis: "Für eine Temperaturregelung müsste die gemessene Raumtemperatur die Heizentscheidung beeinflussen. Die Anzeige allein bewirkt keine Rückkopplung, und die Laufzeit bleibt hier fest.",
        lernfelder: ["lf07"],
        themen: ["steuerung-regelung", "automatisierung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q035",
        frage: "Welche Schaltfolge ergibt sich aus der Regelung mit Fensterkontakt?",
        beispiel: {
            titel: "Fensterlüftung im Arbeitszimmer",
            felder: [
                ["Vorrang", "Bei offenem Fenster sofort AUS. Dieser Zustand bleibt für die nächste Entscheidung gespeichert."],
                ["Geschlossen", "Unter 20,5 °C auf EIN, über 21,5 °C auf AUS. Sonst den letzten Zustand behalten. Start mit AUS."],
                ["Messfolge", "20,4 °C geschlossen → 20,2 °C offen → 20,8 °C geschlossen → 20,3 °C geschlossen"]
            ]
        },
        antworten: [
            {
                text: "EIN → AUS → AUS → EIN",
                richtig: true
            },
            {
                text: "EIN → EIN → AUS → EIN",
                richtig: false
            },
            {
                text: "EIN → AUS → EIN → EIN",
                richtig: false
            },
            {
                text: "AUS → AUS → AUS → EIN",
                richtig: false
            }
        ],
        hinweis: "Bei 20,4 °C wird geheizt. Das offene Fenster schaltet die Heizung aus. Nach dem Schließen liegt 20,8 °C zwischen den Schwellen, deshalb bleibt sie aus. Bei 20,3 °C schaltet sie wieder ein.",
        lernfelder: ["lf07"],
        themen: ["steuerung-regelung", "sensoren", "aktoren", "automatisierung"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf07q036",
        frage: "Mit welchem einzelnen MQTT-Filter empfängt Home Assistant aus dieser Liste genau die beiden gewünschten Temperaturen?",
        beispiel: {
            titel: "Messwerte im Haus",
            felder: [
                ["Gesucht", "haus/flur/temperatur und haus/wohnzimmer/temperatur"],
                ["Auszuschließen", "haus/wohnzimmer/feuchte und haus/wohnzimmer/balkon/temperatur"],
                ["Annahme", "Alle vier Topics senden nach dem Abonnieren neue Nachrichten."]
            ]
        },
        antworten: [
            {
                text: "haus/wohnzimmer/+",
                richtig: false
            },
            {
                text: "haus/+/feuchte",
                richtig: false
            },
            {
                text: "haus/+/temperatur",
                richtig: true
            },
            {
                text: "haus/+/+/temperatur",
                richtig: false
            }
        ],
        hinweis: "Das Pluszeichen steht im MQTT-Filter für genau eine Topic-Ebene. Zwischen haus und temperatur passt damit entweder flur oder wohnzimmer. Der Balkon liegt eine Ebene tiefer. Der Filter haus/wohnzimmer/+ würde auch die Feuchte liefern und den Flur verfehlen.",
        lernfelder: ["lf07"],
        themen: ["iot", "kommunikation-iot", "mqtt"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf07q037",
        frage: "Was ändert sich durch das Bündeln im laufenden Betrieb?",
        beispiel: {
            titel: "Funksensor in der Werkstatt",
            felder: [
                ["Bisher", "Jede Minute ein Messwert, sofort als eigenes Paket gesendet."],
                ["Neu", "Weiter jede Minute messen. Direkt nach jeder fünften Messung alle fünf Werte zusammen senden."],
                ["Beispiel", "Erste Gruppe von 08:00 bis 08:04 Uhr. Übertragungsdauer und Wiederholungen bleiben unberücksichtigt."]
            ]
        },
        antworten: [
            {
                text: "Die Zahl der gesendeten Pakete sinkt von 60 auf 12 pro Stunde.",
                richtig: true
            },
            {
                text: "Der zeitliche Abstand zwischen zwei Messungen steigt auf fünf Minuten.",
                richtig: false
            },
            {
                text: "Die Wartezeit des letzten Werts jeder Gruppe beträgt eine Minute.",
                richtig: false
            },
            {
                text: "Für den ersten Wert jeder Gruppe kommen vier Minuten Wartezeit hinzu.",
                richtig: true
            }
        ],
        hinweis: "Es bleiben 60 Messungen je Stunde. Pro Paket gehen fünf Werte auf die Reise, also 60 ÷ 5 = 12 Pakete. Beim ersten Paket wartet der Wert von 08:00 bis 08:04 Uhr. Der letzte Wert wird sofort gesendet.",
        lernfelder: ["lf07"],
        themen: ["kommunikation-iot", "iot"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf07q038",
        frage: "Welche Maßnahmen beheben jeweils einen der festgestellten Mängel?",
        beispiel: {
            titel: "Abnahme einer vernetzten Anlage",
            felder: [
                ["Anmeldung", "Alle Gateways verwenden dieselben werkseitigen Zugangsdaten."],
                ["Übertragung", "Die Verbindung zum MQTT-Broker ist unverschlüsselt und prüft dessen Identität nicht."],
                ["Wartung", "Freigegebene Korrekturen für bekannte Firmwarefehler fehlen."]
            ]
        },
        antworten: [
            {
                text: "Jedes Gateway erhält eigene sichere Zugangsdaten.",
                richtig: true
            },
            {
                text: "Die Gateways verwenden TLS mit geprüfter Brokeridentität.",
                richtig: true
            },
            {
                text: "Die Leserechte am Broker werden je Topic eingeschränkt.",
                richtig: false
            },
            {
                text: "Die freigegebenen Firmwarekorrekturen werden installiert.",
                richtig: true
            }
        ],
        hinweis: "Eigene Zugangsdaten beseitigen das gemeinsame Kennwort. TLS mit Identitätsprüfung schützt den Übertragungsweg. Die geprüften Updates beheben bekannte Softwaremängel. Begrenzte Leserechte sind sinnvoll, schließen aber keine der drei genannten Lücken.",
        lernfelder: ["lf07"],
        themen: ["cps-sicherheit", "iot", "kommunikation-iot"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    }
];
