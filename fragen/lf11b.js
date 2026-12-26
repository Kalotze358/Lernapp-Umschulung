const lf11bFragen = [
    {
        id: "lf11bq001",
        frage: "Welche Änderung verringert die Zahl der erreichbaren Dienste, ohne eine benötigte Funktion zu verlieren?",
        beispiel: {
            titel: "Bestandsaufnahme · Katalogserver",
            felder: [
                ["Auftrag", "Geräte rund um die Uhr anzeigen und Zugriffe protokollieren."],
                ["Aktiv", "Auf dem Katalogserver laufen Web-, Protokoll- und Druckdienst. Die Schule druckt inzwischen ausschließlich über einen separaten Druckserver."]
            ]
        },
        antworten: [
            {
                text: "Den Webdienst nach dem Schultag deaktivieren.",
                richtig: false
            },
            {
                text: "Den Protokolldienst nach der Abnahme abschalten.",
                richtig: false
            },
            {
                text: "Den Druckdienst auf dem Katalogserver abschalten.",
                richtig: true
            },
            {
                text: "Den Druckdienst auf dem Druckserver deaktivieren.",
                richtig: false
            }
        ],
        hinweis: "Der Katalog braucht Webzugriff und Protokollierung. Der Druckdienst hat auf diesem Server keine Aufgabe mehr. Der Druckdienst auf dem separaten Druckserver wird dagegen noch verwendet.",
        lernfelder: ["lf11b"],
        themen: ["systemhaertung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf11bq002",
        frage: "Welche Änderungen gleichen die Installation an das freigegebene Betriebsprofil an?",
        beispiel: {
            titel: "Sollprofil · Schulserver",
            felder: [
                ["Dauerbetrieb", "Täglicher Geräteimport und automatischer Zeitabgleich sind vorgeschrieben."],
                ["Nach der Einrichtung", "Die Testfreigabe und das dafür angelegte Einrichtungskonto sollen entfallen. Beide sind noch aktiv."]
            ]
        },
        antworten: [
            {
                text: "Das zeitlich begrenzte Einrichtungskonto deaktivieren.",
                richtig: true
            },
            {
                text: "Den Importdienst nach dem nächsten Lauf deaktivieren.",
                richtig: false
            },
            {
                text: "Die interne Zeitsynchronisation auf Handbetrieb umstellen.",
                richtig: false
            },
            {
                text: "Den Dateidienst aus dem früheren Testbetrieb abschalten.",
                richtig: true
            }
        ],
        hinweis: "Nach der Einrichtung entfällt das temporäre Konto. Die alte Freigabe hat keinen Zweck mehr. Für den täglichen Abgleich und vergleichbare Zeitstempel müssen Import und Zeitsynchronisation aktiv bleiben.",
        lernfelder: ["lf11b"],
        themen: ["systemhaertung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq003",
        frage: "Welcher Nachweis fehlt, bevor die Schul-IT diesen Patch als erfolgreich verteilt verbuchen kann?",
        beispiel: {
            titel: "Updatebericht · Zehn Testgeräte",
            felder: [
                ["Ziel", "Alle zehn Geräte laufen mit Version 4.2. Das Update wird nach einem Neustart wirksam."],
                ["Status", "Zehn Downloads bestätigt. Zwei Neustarts stehen noch aus."]
            ]
        },
        antworten: [
            {
                text: "Die Zahl der Geräte, denen das Update angeboten wurde",
                richtig: false
            },
            {
                text: "Die aktive Version auf allen zehn Geräten nach dem Neustart",
                richtig: true
            },
            {
                text: "Die Größe des heruntergeladenen Pakets auf dem Server",
                richtig: false
            },
            {
                text: "Die Zahl der Geräte, die den Download bestätigt haben",
                richtig: false
            }
        ],
        hinweis: "Ein bestätigter Download belegt die Übertragung. Erst der Versionsabgleich nach dem erforderlichen Neustart zeigt, welche Geräte tatsächlich mit der korrigierten Version arbeiten.",
        lernfelder: ["lf11b"],
        themen: ["patchmanagement"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf11bq004",
        frage: "Welche Schritte tragen jetzt zur Bewertung und zur späteren Erfolgskontrolle bei?",
        beispiel: {
            titel: "Schwachstellenmanagement · Meldung S17",
            felder: [
                ["Vorhanden", "Das Ticket enthält den Herstellerhinweis und eine Liste der installierten Versionen."],
                ["Noch offen", "Welche Geräte betrifft die Meldung, welche haben Vorrang und woran erkennt das Team den Erfolg?"]
            ]
        },
        antworten: [
            {
                text: "Die Versionsstände mit dem betroffenen Bereich abgleichen.",
                richtig: true
            },
            {
                text: "Die betroffenen Geräte nach ihrer betrieblichen Bedeutung ordnen.",
                richtig: true
            },
            {
                text: "Den Eingang des Herstellerhinweises im Ticketsystem erfassen.",
                richtig: false
            },
            {
                text: "Nach der Korrektur den wirksamen Versionsstand dokumentieren.",
                richtig: true
            }
        ],
        hinweis: "Der Herstellerhinweis liegt schon vor. Jetzt muss das Team Betroffenheit und Dringlichkeit je Gerät beurteilen. Nach der Behebung braucht es einen Nachweis, dass die korrigierte Version tatsächlich läuft.",
        lernfelder: ["lf11b"],
        themen: ["schwachstellenmanagement"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq005",
        frage: "Welchen Server berücksichtigt die Schul-IT nach ihrer Prioritätsregel zuerst?",
        beispiel: {
            titel: "Fiktive Meldung · Katalogsoftware",
            felder: [
                ["Herstellerangabe", "Betroffen sind die Versionen 4.0 bis einschließlich 4.2. Eine geprüfte Korrektur liegt bereit."],
                ["Regel", "Zuerst betroffene Systeme mit hoher, danach mit mittlerer und zuletzt mit niedriger Betriebspriorität einplanen."]
            ]
        },
        antworten: [
            {
                text: "Den Verwaltungsserver mit Version 4.3 und hoher Priorität",
                richtig: false
            },
            {
                text: "Den Testserver mit Version 4.1 und niedriger Priorität",
                richtig: false
            },
            {
                text: "Den Ersatzserver mit Version 4.2 und mittlerer Priorität",
                richtig: false
            },
            {
                text: "Den Katalogserver mit Version 4.0 und hoher Priorität",
                richtig: true
            }
        ],
        hinweis: "Betroffen sind die Versionen 4.0, 4.1 und 4.2. Von diesen Systemen hat der Katalogserver die höchste Betriebspriorität. Der Verwaltungsserver ist wichtig, seine Version liegt bereits außerhalb des betroffenen Bereichs.",
        lernfelder: ["lf11b"],
        themen: ["schwachstellenmanagement", "patchmanagement"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf11bq006",
        frage: "Welche Verbindungen erlaubt dieses Regelwerk?",
        beispiel: {
            titel: "Freigaben · Alle anderen Verbindungen gesperrt",
            text: "Schule → Katalog    TCP 443\nSchule → Zeitdienst UDP 123"
        },
        codeAntworten: true,
        antworten: [
            {
                text: "Schule → Katalog · TCP 443",
                richtig: true
            },
            {
                text: "Gast → Katalog · TCP 443",
                richtig: false
            },
            {
                text: "Schule → Katalog · UDP 443",
                richtig: false
            },
            {
                text: "Schule → Zeitdienst · UDP 123",
                richtig: true
            }
        ],
        hinweis: "Quelle, Ziel, Protokoll und Zielport müssen gemeinsam passen. Die Freigabe für den Katalog gilt nur aus dem Schulnetz über TCP. Der Zeitdienst ist über UDP freigegeben.",
        lernfelder: ["lf11b"],
        themen: ["firewall-regeln"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq007",
        frage: "Welche einzelne Freigabe deckt den Auftrag mit dem kleinsten zusätzlichen Zugriff ab?",
        beispiel: {
            titel: "Änderungsauftrag · Automatischer Import",
            felder: [
                ["Quelle", "Ein Importserver im Schulnetz mit weiteren Rechnern"],
                ["Ziel", "Ausschließlich der Katalogdienst über TCP 443"],
                ["Ausgangslage", "Ohne passende Freigabe bleibt eine Verbindung gesperrt."]
            ]
        },
        antworten: [
            {
                text: "Das Schulnetz darf den Katalog über TCP 443 erreichen.",
                richtig: false
            },
            {
                text: "Der Importserver darf alle Webdienste über TCP 443 erreichen.",
                richtig: false
            },
            {
                text: "Der Importserver darf den Katalog über TCP 443 erreichen.",
                richtig: true
            },
            {
                text: "Der Importserver darf den Katalog über TCP 80 und 443 erreichen.",
                richtig: false
            }
        ],
        hinweis: "Die Freigabe muss Quelle, Ziel und Dienst auf den Auftrag begrenzen. Ein ganzes Netz, weitere Ziele oder ein zusätzlicher Port würden mehr Verbindungen zulassen als benötigt.",
        lernfelder: ["lf11b"],
        themen: ["firewall-regeln"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf11bq008",
        frage: "Welche Schlussfolgerung ist durch die drei Beobachtungen belegt?",
        beispiel: {
            titel: "WLAN-Test · Derselbe Katalog, dieselbe Minute",
            felder: [
                ["Schule · VLAN 10", "Die Seite öffnet sich über IPv4."],
                ["Gast · VLAN 20", "Die Seite öffnet sich über IPv4 nicht."],
                ["Firewall", "Passender Eintrag für den Gastaufruf mit Ziel Katalog und Aktion „verwerfen“."]
            ]
        },
        antworten: [
            {
                text: "Der Katalog ist für beide WLANs vorübergehend ausgefallen.",
                richtig: false
            },
            {
                text: "Die Firewall sperrt den geprüften Gastzugriff auf den Katalog.",
                richtig: true
            },
            {
                text: "Die beiden WLAN-Namen verhindern den Zugriff auf interne Dienste.",
                richtig: false
            },
            {
                text: "Der Gastzugriff ist damit auch über IPv6 nachweislich gesperrt.",
                richtig: false
            }
        ],
        hinweis: "Der erlaubte Vergleich zeigt, dass der Katalog erreichbar ist. Der passende Sperreintrag belegt die Entscheidung für den getesteten IPv4-Zugriff. Für IPv6 braucht es eine eigene Gegenprobe. Unterschiedliche WLAN-Namen allein regeln keine Zugriffsrechte.",
        lernfelder: ["lf11b"],
        themen: ["netzsegmentierung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf11bq009",
        frage: "Welche Ergebnisse entsprechen den Vorgaben für die getrennten Netze?",
        beispiel: {
            titel: "Abnahmetest · Verbindliche Zugriffsmatrix",
            felder: [
                ["Schulnetz", "Lernportal und Katalog freigegeben"],
                ["Gastnetz", "Lernportal freigegeben, Katalog gesperrt"],
                ["Geltung", "Identische Vorgaben für IPv4 und IPv6"]
            ]
        },
        antworten: [
            {
                text: "Das Gastnetz erreicht das Lernportal über IPv6.",
                richtig: true
            },
            {
                text: "Das Gastnetz erreicht den Katalog über IPv6.",
                richtig: false
            },
            {
                text: "Das Schulnetz erreicht den Katalog über IPv4.",
                richtig: true
            },
            {
                text: "Das Gastnetz erreicht den Katalog über IPv4 nicht.",
                richtig: true
            }
        ],
        hinweis: "Die Freigabe für das Lernportal gilt in beiden Netzen. Der Katalog bleibt dem Schulnetz vorbehalten. Schon ein erfolgreicher Gastzugriff über IPv6 würde die Trennung für diesen Dienst verletzen.",
        lernfelder: ["lf11b"],
        themen: ["netzsegmentierung", "firewall-regeln"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq010",
        frage: "Welches Profil erfüllt den Auftrag mit den wenigsten Rechten?",
        beispiel: {
            titel: "Praktikum · Helpdesk",
            felder: [
                ["Aufgabe", "Die noch unbearbeiteten und laufenden Fälle der eigenen Gruppe sichten. Die Bearbeitung bleibt beim Stammpersonal."],
                ["Ticketstatus", "Unbearbeitete und laufende Fälle gelten als offen."]
            ]
        },
        antworten: [
            {
                text: "Lesen aller Tickets des eigenen Teams",
                richtig: false
            },
            {
                text: "Lesen der offenen Tickets aller Teams",
                richtig: false
            },
            {
                text: "Lesen der offenen Tickets des eigenen Teams",
                richtig: true
            },
            {
                text: "Ändern der offenen Tickets des eigenen Teams",
                richtig: false
            }
        ],
        hinweis: "Die Aufgabe ist dreifach begrenzt. Sie betrifft nur das eigene Team, nur offene Vorgänge und nur das Lesen. Geschlossene Tickets, andere Teams oder Änderungsrechte erweitern den Zugriff unnötig.",
        lernfelder: ["lf11b"],
        themen: ["berechtigungskonzepte"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf11bq011",
        frage: "Welches Ereignis belegt die erfolgreiche Authentifizierung?",
        beispiel: {
            titel: "Ablauf · Helpdesk",
            felder: [
                ["Vorgang", "Ein Teammitglied meldet sich an und verschiebt anschließend G07 in Raum 14."]
            ]
        },
        antworten: [
            {
                text: "Der Anmeldedienst bestätigt den Identitätsnachweis.",
                richtig: true
            },
            {
                text: "Die Person gibt ihre Kennung zur Anmeldung ein.",
                richtig: false
            },
            {
                text: "Der Katalog prüft die Berechtigung für einen Raumwechsel.",
                richtig: false
            },
            {
                text: "Der Katalog protokolliert die Änderung am Gerät G07.",
                richtig: false
            }
        ],
        hinweis: "Die Kennung nennt die beanspruchte Identität. Der Anmeldedienst prüft den Nachweis dafür. Erst die anschließende Autorisierung entscheidet, ob dieses Konto einen Raum ändern darf.",
        lernfelder: ["lf11b"],
        themen: ["authentifizierung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf11bq012",
        frage: "Welche Kombinationen nutzen zwei unterschiedliche Faktorarten?",
        beispiel: {
            titel: "Anmeldung · Schul-IT",
            felder: [
                ["Vorgabe", "Der Dienst prüft beide Nachweise unabhängig voneinander. Gefordert sind zwei verschiedene Arten aus Wissen, Besitz und biometrischen Merkmalen."],
                ["Geräte", "Token, Chipkarte und Sicherheitsschlüssel gelten hier jeweils als Besitznachweis."]
            ]
        },
        antworten: [
            {
                text: "Das Kontopasswort und eine zusätzliche persönliche PIN",
                richtig: false
            },
            {
                text: "Der registrierte Sicherheitsschlüssel und eine persönliche PIN",
                richtig: true
            },
            {
                text: "Das Kontopasswort und ein Code vom registrierten Hardwaretoken",
                richtig: true
            },
            {
                text: "Der registrierte Hardwaretoken und eine zweite Chipkarte",
                richtig: false
            }
        ],
        hinweis: "Passwort und PIN zählen beide zu Wissen. Zwei physische Nachweise gehören beide zu Besitz. In den passenden Kombinationen kommt zu einem persönlichen Geheimnis der Nachweis über ein registriertes Gerät hinzu.",
        lernfelder: ["lf11b"],
        themen: ["authentifizierung"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq013",
        frage: "Was schützt die Verschlüsselung in dieser Verbindung unmittelbar?",
        beispiel: {
            titel: "HTTPS · Export der Geräteliste",
            felder: [
                ["Verbindung", "Der Helpdesk ruft die Liste über eine erfolgreich geprüfte TLS-Verbindung ab."],
                ["Nach dem Abruf", "Die Datei wird lokal gespeichert und am Bildschirm geöffnet."]
            ]
        },
        antworten: [
            {
                text: "Die gespeicherte Exportdatei vor dem Lesen auf dem Zielserver",
                richtig: false
            },
            {
                text: "Die Raumangabe vor einem Eingabefehler im Helpdesk",
                richtig: false
            },
            {
                text: "Die übertragenen Gerätedaten vor Mitlesen auf dem Netzweg",
                richtig: true
            },
            {
                text: "Die angezeigte Liste vor fremden Blicken am Arbeitsplatz",
                richtig: false
            }
        ],
        hinweis: "Die Verschlüsselung schützt die Nutzdaten auf der Verbindung zwischen Client und Dienst. Am Ziel kann der Dienst sie verarbeiten. Für gespeicherte Dateien und die Anzeige am Bildschirm sind eigene Schutzmaßnahmen erforderlich.",
        lernfelder: ["lf11b"],
        themen: ["verschluesselung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf11bq014",
        frage: "Für welche Zielnamen passt der angegebene Zertifikatseintrag?",
        beispiel: {
            titel: "Zertifikatsprüfung · Schulportal",
            felder: [
                ["Einziger DNS-Eintrag im SAN", "*.schule.example"],
                ["Voraussetzungen", "Der Client unterstützt Platzhalter. Gültigkeitszeitraum und Vertrauenskette sind geprüft."]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "katalog.schule.example",
                richtig: true
            },
            {
                text: "portal.schulen.example",
                richtig: false
            },
            {
                text: "test.katalog.schule.example",
                richtig: false
            },
            {
                text: "portal.schule.example",
                richtig: true
            }
        ],
        hinweis: "Das Zertifikat ordnet den angegebenen Namen einen öffentlichen Schlüssel zu. Der Platzhalter steht hier für genau eine Namensebene. Bei portal.schulen.example stimmt die Domain nicht. Bei test.katalog.schule.example stehen vor schule.example zwei Ebenen. Zeitraum und Vertrauenskette werden zusätzlich geprüft.",
        lernfelder: ["lf11b"],
        themen: ["zertifikate-pki", "verschluesselung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq015",
        frage: "Welcher Eintrag belegt, wann der Katalog den Raumwechsel für G07 übernommen hat?",
        beispiel: {
            titel: "Protokollauswertung · Raumwechsel",
            felder: [
                ["Gesucht", "Der Zeitpunkt, an dem die Änderung im Katalog wirksam wurde."],
                ["Protokollregel", "Der Dienst meldet eine Speicherung erst nach erfolgreichem Abschluss der Datenbanktransaktion."]
            ]
        },
        antworten: [
            {
                text: "08:11 · G07 · Raumwechsel angefordert",
                richtig: false
            },
            {
                text: "08:13 · G08 · Raumwechsel gespeichert",
                richtig: false
            },
            {
                text: "08:14 · G07 · Raumwechsel gespeichert",
                richtig: true
            },
            {
                text: "08:15 · G07 · Raumangabe ausgelesen",
                richtig: false
            }
        ],
        hinweis: "Die Anforderung um 08:11 Uhr kann noch scheitern. Um 08:13 Uhr geht es um G08. Für G07 bestätigt der Dienst die Speicherung um 08:14 Uhr. Der spätere Lesezugriff ändert den Raum nicht.",
        lernfelder: ["lf11b"],
        themen: ["logging"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf11bq016",
        frage: "Bei welchen Messreihen muss das Monitoring einen Alarm auslösen?",
        beispiel: {
            titel: "Monitoring · Auslastung des Katalogservers",
            felder: [
                ["Regel", "Alarm nach drei aufeinanderfolgenden Werten über 80 %. Bei 80 % oder weniger beginnt die Zählung neu."],
                ["Messung", "Je Reihe vier Messungen im Minutentakt, Zähler zu Beginn jeweils null"]
            ]
        },
        antworten: [
            {
                text: "A · 81 %, 83 %, 86 %, 72 %",
                richtig: true
            },
            {
                text: "B · 82 %, 80 %, 84 %, 89 %",
                richtig: false
            },
            {
                text: "C · 79 %, 85 %, 84 %, 83 %",
                richtig: true
            },
            {
                text: "D · 84 %, 86 %, 76 %, 88 %",
                richtig: false
            }
        ],
        hinweis: "Bei A liegen die ersten drei Werte über 80 %, bei C die letzten drei. Genau 80 % unterbricht bei B die Folge. Bei D trennt der Wert 76 % die höheren Messungen.",
        lernfelder: ["lf11b"],
        themen: ["monitoring-sicherheit", "logging"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq017",
        frage: "Welche Aussage beschreibt die beobachtete Funktion des Sensors am genauesten?",
        beispiel: {
            titel: "Übungsprotokoll · Passives IDS",
            felder: [
                ["09:03 · Sensor", "Auffälligkeit erkannt, Alarm A12 erstellt"],
                ["09:03 · Katalog", "Anfrage vollständig beantwortet"],
                ["09:04 · Client", "Sitzung weiterhin aktiv"]
            ]
        },
        antworten: [
            {
                text: "Er hat die Verbindung vor der Auslieferung gesperrt.",
                richtig: false
            },
            {
                text: "Er hat den Katalogdienst auf den Ersatzserver verlegt.",
                richtig: false
            },
            {
                text: "Er hat den Vorgang erkannt und eine Meldung erzeugt.",
                richtig: true
            },
            {
                text: "Er hat die betroffene Sitzung nach dem Abruf beendet.",
                richtig: false
            }
        ],
        hinweis: "Ein IDS beobachtet Ereignisse und meldet Auffälligkeiten. Im Protokoll ist die Meldung belegt. Für eine Sperre oder einen Sitzungsabbruch durch den Sensor gibt es hier keinen Nachweis.",
        lernfelder: ["lf11b"],
        themen: ["ids-ips"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf11bq018",
        frage: "Welche Sicherungen werden zusammen für den Stand von Donnerstagabend benötigt?",
        beispiel: {
            titel: "Sicherungsplan · Alle Läufe geprüft",
            felder: [
                ["Montag", "Vollsicherung des Katalogs"],
                ["Dienstag und Mittwoch", "Jeweils inkrementell seit der letzten Sicherung"],
                ["Donnerstag", "Differenziell seit der Vollsicherung"]
            ]
        },
        antworten: [
            {
                text: "Die vollständige Sicherung vom Montag",
                richtig: true
            },
            {
                text: "Die inkrementelle Sicherung vom Dienstag",
                richtig: false
            },
            {
                text: "Die inkrementelle Sicherung vom Mittwoch",
                richtig: false
            },
            {
                text: "Die differenzielle Sicherung vom Donnerstag",
                richtig: true
            }
        ],
        hinweis: "Die differenzielle Sicherung enthält alle Änderungen seit der Vollsicherung. Für Donnerstag reichen daher die Vollsicherung vom Montag und die differenzielle Sicherung vom Donnerstag. Die inkrementellen Zwischenstände wären für den Stand von Mittwoch relevant.",
        lernfelder: ["lf11b"],
        themen: ["backup-wiederherstellung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq019",
        frage: "Was gehört jetzt in die erste interne Meldung zum Vorfall?",
        beispiel: {
            titel: "Vorfall · Falsch freigegebene Liste",
            felder: [
                ["10:05 Uhr", "Eine Geräteliste mit Namen war für die falsche Gruppe freigegeben."],
                ["10:08 Uhr", "Die Schul-IT sperrt den Link und sichert das Zugriffsprotokoll."],
                ["Offen", "Ob jemand die Liste abgerufen hat, wird noch geprüft."]
            ]
        },
        antworten: [
            {
                text: "Die Liste als Anhang und die Vermutung, dass sie gelesen wurde",
                richtig: false
            },
            {
                text: "Zeit, betroffener Inhalt, gesperrte Freigabe und offener Abrufstatus",
                richtig: true
            },
            {
                text: "Die Sperrzeit und die Bestätigung, dass kein Zugriff stattgefunden hat",
                richtig: false
            },
            {
                text: "Die Namen aller Betroffenen und die vermutete Ursache des Fehlers",
                richtig: false
            }
        ],
        hinweis: "Melde den Verdacht sofort über den vorgesehenen internen Weg. Trenne belegte Tatsachen von offenen Fragen. Die Sperre verhindert weitere Zugriffe über den Link, klärt aber keinen früheren Abruf. Sichere das Protokoll geschützt und verteile die Datei nicht erneut.",
        lernfelder: ["lf11b"],
        themen: ["security-incident", "logging"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf11bq020",
        frage: "Welche Nachweise decken die drei vereinbarten Betriebsziele jeweils direkt ab?",
        beispiel: {
            titel: "Betriebsziele · Gerätekatalog",
            felder: [
                ["Ausfall", "Die Suche bleibt trotz Ausfall eines Servers nutzbar."],
                ["Datenfehler", "Eine versehentliche Löschung lässt sich rückgängig machen."],
                ["Überwachung", "Eine defekte Suchfunktion löst eine Meldung an die Bereitschaft aus."]
            ]
        },
        antworten: [
            {
                text: "Beim Ausfall eines Servers übernimmt der zweite die Suchanfragen.",
                richtig: true
            },
            {
                text: "Eine gelöschte Gerätezeile lässt sich aus einem älteren Stand zurückholen.",
                richtig: true
            },
            {
                text: "Beide Server zeigen unmittelbar nach einer Löschung denselben Bestand.",
                richtig: false
            },
            {
                text: "Beim Ausfall der Gerätesuche erhält der Bereitschaftsdienst einen Alarm.",
                richtig: true
            }
        ],
        hinweis: "Die Übernahme zeigt, dass die Suche verfügbar bleibt. Die zurückgeholte Zeile belegt die Wiederherstellung und der Alarm die Benachrichtigung. Eine sofort übernommene Löschung kann beide laufenden Kopien betreffen.",
        lernfelder: ["lf11b"],
        themen: ["hochverfuegbarkeit", "backup-wiederherstellung", "monitoring-sicherheit"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq021",
        frage: "Welche Ergebnisse muss das Team als Abweichung markieren?",
        beispiel: {
            titel: "Abnahmetest · Katalogzugriff",
            felder: [
                ["Rollen", "Das Lesekonto darf suchen, die Schul-IT zusätzlich Räume ändern."],
                ["Zielname", "Der Client ruft katalog.schule.example auf. Das Portalzertifikat gilt ausschließlich für portal.schule.example."]
            ]
        },
        antworten: [
            {
                text: "Ein Lesekonto konnte den Raum für G07 speichern.",
                richtig: true
            },
            {
                text: "Die Schul-IT konnte den Raum für G07 ändern.",
                richtig: false
            },
            {
                text: "Das Lesekonto konnte den aktuellen Raum abrufen.",
                richtig: false
            },
            {
                text: "Der Katalogaufruf akzeptierte das Portalzertifikat.",
                richtig: true
            }
        ],
        hinweis: "Die Rollenprüfung und die Prüfung des Zielnamens sind getrennte Kontrollen. Das Lesekonto darf keinen Raum ändern. Ein Zertifikat ausschließlich für das Lernportal passt auch bei gültiger Vertrauenskette nicht zum Katalog.",
        lernfelder: ["lf11b"],
        themen: ["berechtigungskonzepte", "zertifikate-pki"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq022",
        frage: "Bei welchem Testlauf dürfen Verbindung und Schreibzugriff freigegeben werden?",
        beispiel: {
            titel: "Freigaberegel · Raumänderung",
            felder: [
                ["Dienst", "Zielname muss passen und die Zertifikatskette muss vertrauenswürdig sein. Alle Zertifikate liegen im Gültigkeitszeitraum."],
                ["Zugriff", "Ein zugelassenes Gerät und die Rolle Pflege sind erforderlich."]
            ]
        },
        antworten: [
            {
                text: "A · Name passt, Kette gültig, Gerät gesperrt, Rolle Pflege",
                richtig: false
            },
            {
                text: "B · Name passt, Kette unbekannt, Gerät erlaubt, Rolle Pflege",
                richtig: false
            },
            {
                text: "C · Name passt, Kette gültig, Gerät erlaubt, Rolle Pflege",
                richtig: true
            },
            {
                text: "D · Name passt, Kette gültig, Gerät erlaubt, Rolle Lesen",
                richtig: false
            }
        ],
        hinweis: "Bei C sind alle Bedingungen erfüllt. A scheitert an der Gerätefreigabe, B am fehlenden Vertrauen in die Zertifikatskette und D an der Rolle. Ein gültiges Serverzertifikat allein erteilt keine Schreibrechte.",
        lernfelder: ["lf11b"],
        themen: ["zertifikate-pki", "berechtigungskonzepte"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf11bq023",
        frage: "Welche Schritte helfen, den IDS-Alarm nachvollziehbar zu beurteilen?",
        beispiel: {
            titel: "Alarm A12 · Wartungsfenster",
            felder: [
                ["IDS", "Ab 14:02 Uhr meldet der Sensor auffällig viele Verbindungen von vier Geräten."],
                ["Auftrag", "Von 14:00 bis 14:20 Uhr ist ein Abgleich für drei Geräte genehmigt."],
                ["Offen", "Welche Geräte haben tatsächlich am Abgleich teilgenommen?"]
            ]
        },
        antworten: [
            {
                text: "Zeiten und betroffene Geräte mit dem Wartungsauftrag abgleichen.",
                richtig: true
            },
            {
                text: "Die zeitliche Überschneidung als Beleg für einen Fehlalarm werten.",
                richtig: false
            },
            {
                text: "Die Meldung mit den zugehörigen Einträgen des Katalogs vergleichen.",
                richtig: true
            },
            {
                text: "Die noch ungeklärten Abweichungen im Vorfallticket festhalten.",
                richtig: true
            }
        ],
        hinweis: "Ein Wartungsfenster kann einen Teil der Meldung erklären. Der Zeitraum allein erklärt weder das vierte Gerät noch die Art seiner Zugriffe. Dokumentiere den Alarm und gleiche ihn mit Auftrag und Protokollen ab.",
        lernfelder: ["lf11b"],
        themen: ["ids-ips", "security-incident"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq024",
        frage: "Welcher Eintrag belegt einen aktiven Eingriff des IPS in den geprüften Datenverkehr?",
        beispiel: {
            titel: "Kontrollierter Funktionstest · IPS",
            felder: [
                ["Prüfziel", "Das Team will belegen, ob der Sensor den Testverkehr selbst unterbrochen hat."],
                ["Vorgabe", "Der Sensor protokolliert Erkennung und ausgeführte Aktion getrennt."]
            ]
        },
        antworten: [
            {
                text: "14:05 · Muster zugeordnet und Warnstufe erhöht",
                richtig: false
            },
            {
                text: "14:06 · Übertragung durch den Sensor verworfen",
                richtig: true
            },
            {
                text: "14:07 · Warnung an die Bereitschaft übermittelt",
                richtig: false
            },
            {
                text: "14:08 · Vorgangsnummer für die Analyse erstellt",
                richtig: false
            }
        ],
        hinweis: "Eine Erkennung, Meldung oder Dokumentation kann auch ein IDS leisten. Das protokollierte Verwerfen zeigt im Test einen aktiven Eingriff. Ob ein IPS eingreift, hängt unter anderem von seiner Betriebsart und der Regel ab.",
        lernfelder: ["lf11b"],
        themen: ["ids-ips", "security-incident"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf11bq025",
        frage: "Welche Änderungen beseitigen die beiden beschriebenen Abhängigkeiten vom ersten Host?",
        beispiel: {
            titel: "Störung · Beide Kataloginstanzen nicht erreichbar",
            felder: [
                ["Rechenleistung", "Die virtuellen Maschinen A und B laufen auf Host 1. Host 2 ist einsatzbereit."],
                ["Zugang", "Der einzige Verteiler für alle Anfragen läuft ebenfalls auf Host 1."],
                ["Weitere Dienste", "Netz und Datenspeicher bleiben bei Ausfall eines Hosts verfügbar."]
            ]
        },
        antworten: [
            {
                text: "Die zweite Katalog-VM auf einem unabhängigen Host betreiben.",
                richtig: true
            },
            {
                text: "Eine weitere Katalog-VM auf dem ersten Host bereitstellen.",
                richtig: false
            },
            {
                text: "Den einzigen Zugang zum Katalog unabhängig vom ersten Host auslegen.",
                richtig: true
            },
            {
                text: "Die virtuellen Festplatten auf dem ersten Host zusätzlich spiegeln.",
                richtig: false
            }
        ],
        hinweis: "Zwei virtuelle Maschinen auf demselben Host fallen bei dessen Ausfall gemeinsam aus. Auch der Zugang muss ohne diesen Host funktionieren. Eine lokale Spiegelung schützt nicht vor dem Ausfall des gesamten Hosts.",
        lernfelder: ["lf11b"],
        themen: ["hochverfuegbarkeit", "security-incident"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq026",
        frage: "Welche Aussagen lassen sich aus dieser Ausfallübung ableiten?",
        beispiel: {
            titel: "Ausfallübung · Katalogdienst",
            felder: [
                ["Ziel", "Nach einem Ausfall muss die Suche binnen 10 Minuten wieder funktionieren."],
                ["09:00 Uhr", "Der erste Server fällt aus. Beide Server enthalten bereits einen falschen Raum für G07."],
                ["09:07 Uhr", "Die erste erfolgreiche Suche auf dem Ersatzserver liefert für G07 weiterhin den falschen Raum."]
            ]
        },
        antworten: [
            {
                text: "Die Suche war länger als das erlaubte Zeitfenster unterbrochen.",
                richtig: false
            },
            {
                text: "Die Suche war 3 Minuten vor Ablauf der Frist wieder nutzbar.",
                richtig: true
            },
            {
                text: "Der Fehler im Datenbestand blieb nach der Übernahme bestehen.",
                richtig: true
            },
            {
                text: "Die Übung belegt eine erfolgreiche Rücksicherung aus dem Backup.",
                richtig: false
            }
        ],
        hinweis: "Von 09:00 bis 09:07 vergehen sieben Minuten. Bis zur Grenze von zehn Minuten verbleiben drei. Der Ersatzserver hat die fehlerhafte Änderung ebenfalls übernommen. Ein verfügbarer Dienst kann weiterhin falsche Daten liefern.",
        lernfelder: ["lf11b"],
        themen: ["hochverfuegbarkeit", "security-incident"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq027",
        frage: "Welche Nacharbeiten sind vor der Freigabe erforderlich?",
        beispiel: {
            titel: "Freigabeprotokoll · Katalogserver",
            felder: [
                ["Sollprofil", "Zeitdienst aktiv, Testkonto gesperrt, Version 5.2 aktiv und Suche mit zehn Geräten geprüft"],
                ["Iststand", "Zeitdienst und Testkonto aktiv. Version 5.2 installiert, bis zum Neustart läuft 5.1. Die Suche wurde zuletzt mit 5.1 geprüft."]
            ]
        },
        antworten: [
            {
                text: "Das noch aktive Testkonto sperren und den Status kontrollieren.",
                richtig: true
            },
            {
                text: "Den benötigten Zeitdienst gemeinsam mit dem Testkonto abschalten.",
                richtig: false
            },
            {
                text: "Den vorgesehenen Neustart durchführen und die aktive Version prüfen.",
                richtig: true
            },
            {
                text: "Nach dem Neustart die Gerätesuche mit dem Testbestand prüfen.",
                richtig: true
            }
        ],
        hinweis: "Ein installiertes Paket ist noch kein Beleg für den aktiven Versionsstand. Nach dem Neustart sind Versions- und Funktionstest erforderlich. Das überzählige Konto muss gesperrt werden. Der Zeitdienst ist Teil des Sollprofils.",
        lernfelder: ["lf11b"],
        themen: ["systemhaertung", "patchmanagement"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq028",
        frage: "Welche Maßnahmen decken die beiden noch offenen Punkte des Maßnahmenplans ab?",
        beispiel: {
            titel: "Betriebsplan · Drei betroffene Schulgeräte",
            felder: [
                ["Übergang", "Bis zur Korrektur sind nur die Wartungsdienste zulässig. Das vorbereitete Wartungsnetz setzt diese Beschränkung um."],
                ["Rückkehr", "Das Team hat das Update eingeplant. Die Rückkehr ist erst nach bestätigter korrigierter Version erlaubt."]
            ]
        },
        antworten: [
            {
                text: "Die drei Geräte im normalen Schulnetz mit einer eigenen Bezeichnung versehen.",
                richtig: false
            },
            {
                text: "Bis zur Korrektur die Geräte im vorgesehenen Wartungsnetz betreiben.",
                richtig: true
            },
            {
                text: "Den erfolgreichen Wechsel ins Wartungsnetz als Abschluss der Korrektur buchen.",
                richtig: false
            },
            {
                text: "Nach dem Update den tatsächlich aktiven Versionsstand je Gerät prüfen.",
                richtig: true
            }
        ],
        hinweis: "Das Wartungsnetz begrenzt vorübergehend die erlaubten Verbindungen. Der Wechsel behebt den Softwarefehler nicht. Vor der Rückkehr muss die wirksame Korrektur für jedes Gerät nachgewiesen sein.",
        lernfelder: ["lf11b"],
        themen: ["schwachstellenmanagement", "netzsegmentierung"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf11bq029",
        frage: "Welche Anmeldung erfüllt beide Vorgaben für die Fernwartung?",
        beispiel: {
            titel: "Fernwartung · Schul-IT",
            felder: [
                ["Verbindung", "Der Client muss die verschlüsselte Verbindung einschließlich Zielname und Vertrauenskette prüfen."],
                ["Anmeldung", "Ein Wissens- und ein Besitznachweis sind Pflicht. Die genannten Karten und Token dienen jeweils ausschließlich als Besitznachweis."]
            ]
        },
        antworten: [
            {
                text: "Geprüfte TLS-Verbindung mit Kontopasswort und persönlicher PIN",
                richtig: false
            },
            {
                text: "TLS ohne Namensprüfung mit Kontopasswort und Hardwaretoken",
                richtig: false
            },
            {
                text: "Geprüfte TLS-Verbindung mit Chipkarte und zweitem Hardwaretoken",
                richtig: false
            },
            {
                text: "Geprüfte TLS-Verbindung mit Kontopasswort und einem Hardwaretoken",
                richtig: true
            }
        ],
        hinweis: "Die geprüfte TLS-Verbindung schützt die Daten auf dem Weg zum vorgesehenen Dienst. Passwort und Hardwaretoken kombinieren Wissen und Besitz. Zwei Geheimnisse zählen hier beide als Wissen, zwei Geräte beide als Besitz.",
        lernfelder: ["lf11b"],
        themen: ["authentifizierung", "verschluesselung"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf11bq030",
        frage: "Welche Wiederherstellungspläne erfüllen beide Ziele der Schule?",
        beispiel: {
            titel: "Wiederanlauf · Ausfall um 10:00 Uhr",
            felder: [
                ["Datenverlust (RPO)", "Maximal 15 Minuten seit dem letzten wiederherstellbaren Stand"],
                ["Ausfallzeit (RTO)", "Höchstens 30 Minuten ab Ausfall bis zur nutzbaren Suche einschließlich Funktionstest"]
            ]
        },
        antworten: [
            {
                text: "A · Stand 09:45 Uhr, wieder nutzbar um 10:30 Uhr",
                richtig: true
            },
            {
                text: "B · Stand 09:40 Uhr, wieder nutzbar um 10:20 Uhr",
                richtig: false
            },
            {
                text: "C · Stand 09:55 Uhr, wieder nutzbar um 10:35 Uhr",
                richtig: false
            },
            {
                text: "D · Stand 09:50 Uhr, wieder nutzbar um 10:25 Uhr",
                richtig: true
            }
        ],
        hinweis: "Der Stand darf höchstens 15 Minuten vor dem Ausfall liegen, also frühestens bei 09:45 Uhr. Die geprüfte Suche muss spätestens um 10:30 Uhr bereitstehen. A trifft beide Grenzen genau. B verliert zu viele Daten, C braucht zu lange.",
        lernfelder: ["lf11b"],
        themen: ["monitoring-sicherheit", "backup-wiederherstellung"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    }
];
