const lf09Fragen = [
    {
        id: "lf09q001",
        frage: "Wie viele Notebooks können gleichzeitig eine Adresse aus dem DHCP-Pool erhalten?",
        beispiel: {
            titel: "Medienraum · IPv4-Adressplan",
            felder: [
                ["Teilnetz", "10.24.20.96/27, gewöhnliches LAN"],
                ["Fest vergeben", "Gateway 10.24.20.97, Drucker 10.24.20.98 und Access Point 10.24.20.99"],
                ["Vergabe", "Alle übrigen nutzbaren Adressen stehen für die Notebooks bereit."]
            ]
        },
        antworten: [
            {
                text: "30 Notebooks",
                richtig: false
            },
            {
                text: "27 Notebooks",
                richtig: true
            },
            {
                text: "29 Notebooks",
                richtig: false
            },
            {
                text: "28 Notebooks",
                richtig: false
            }
        ],
        hinweis: "Bei /27 bleiben fünf Hostbits und damit 32 Adressen. Netzadresse .96 und Broadcast .127 fallen weg. Von 30 nutzbaren Adressen sind drei belegt. Der Pool reicht von .100 bis .126, also für 27 Notebooks.",
        lernfelder: ["lf09"],
        themen: ["subnetting", "ipv4"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q002",
        frage: "Welches Paar aus Netzadresse und Broadcast gehört zum Anschluss der Bibliothek?",
        beispiel: {
            titel: "Bibliothek · Eintrag im Adressplan",
            felder: [
                ["Client", "192.168.10.70 mit der Maske 255.255.255.192"],
                ["Format", "Jeweils zuerst die Netzadresse und dann die Broadcastadresse angeben."]
            ]
        },
        antworten: [
            {
                text: "192.168.10.64 und 192.168.10.95",
                richtig: false
            },
            {
                text: "192.168.10.65 und 192.168.10.126",
                richtig: false
            },
            {
                text: "192.168.10.64 und 192.168.10.127",
                richtig: true
            },
            {
                text: "192.168.10.0 und 192.168.10.127",
                richtig: false
            }
        ],
        hinweis: "Die Maske entspricht /26. Die Schrittweite ist 256 − 192 = 64. Die .70 liegt im Block von .64 bis .127. Die beiden Grenzen gehören dem Netz und dem Broadcast. Nur .65 bis .126 sind Hostadressen.",
        lernfelder: ["lf09"],
        themen: ["subnetting", "ipv4"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q003",
        frage: "Welches ist das kleinste IPv4-Teilnetz, das den Bedarf einschließlich Reserve deckt?",
        beispiel: {
            titel: "Neubau · Ein gemeinsames LAN",
            felder: [
                ["Unterricht", "26 PCs und zwei Netzwerkdrucker"],
                ["Infrastruktur", "Ein Gateway mit einer eigenen Adresse in diesem Netz"],
                ["Reserve", "Zwei weitere Geräte sollen später ohne Umadressierung Platz finden."]
            ]
        },
        antworten: [
            {
                text: "/27 mit 30 Hostadressen",
                richtig: false
            },
            {
                text: "/25 mit 126 Hostadressen",
                richtig: false
            },
            {
                text: "/28 mit 14 Hostadressen",
                richtig: false
            },
            {
                text: "/26 mit 62 Hostadressen",
                richtig: true
            }
        ],
        hinweis: "26 + 2 + 1 + 2 ergibt 31 benötigte Hostadressen. Ein /27 hätte zwar 32 Adressen insgesamt, aber nur 30 für Hosts. Das nächstgrößere Netz /26 liefert 62 nutzbare Adressen. Ein /25 wäre größer als nötig.",
        lernfelder: ["lf09"],
        themen: ["subnetting", "netzwerkplanung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q004",
        frage: "Welche einzelne Änderung stellt den vorgesehenen Weg zum Druckserver her?",
        beispiel: {
            titel: "Schulnetz · Zwei VLANs am selben Switch",
            felder: [
                ["Netze", "PC in VLAN 20 und Druckserver in VLAN 40, jeweils in einem eigenen IPv4-Subnetz"],
                ["Befund", "Beide erreichen ihr jeweiliges Gateway auf dem zentralen Layer-3-Switch. Die Ports sind richtig zugeordnet und die Filter erlauben den Druckverkehr."],
                ["Switch", "Beide VLAN-Schnittstellen sind aktiv. Der Switch ist als einziger Router vorgesehen, bisher leitet er nur Frames innerhalb der VLANs weiter."]
            ]
        },
        antworten: [
            {
                text: "Auf dem zentralen Switch die IPv4-Weiterleitung aktivieren.",
                richtig: true
            },
            {
                text: "Den PC-Port als Trunk für beide VLANs konfigurieren.",
                richtig: false
            },
            {
                text: "Den Druckserver auf das Gateway von VLAN 20 umstellen.",
                richtig: false
            },
            {
                text: "Auf dem PC eine Route über das Gateway in VLAN 40 setzen.",
                richtig: false
            }
        ],
        hinweis: "Der Switch erreicht beide Netze direkt über seine VLAN-Schnittstellen. Erst mit aktivem IP-Routing leitet er die Pakete zwischen ihnen weiter. Die Endgeräte behalten jeweils das Gateway im eigenen Netz.",
        lernfelder: ["lf09"],
        themen: ["vlan", "routing"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q005",
        frage: "Welche Änderung behebt den Fehler, ohne den Verkehr im Unterrichtsnetz zu verändern?",
        beispiel: {
            titel: "Neuer Gebäudeflügel · Einziger 802.1Q-Trunk",
            felder: [
                ["Auftrag", "VLAN 20 für Unterricht und VLAN 30 für Gäste auf beiden Seiten getaggt übertragen."],
                ["Hauptgebäude", "VLANs 20 und 30 auf dem Trunk zugelassen"],
                ["Neubau", "Nur VLAN 20 auf dem Trunk zugelassen. Beide VLANs existieren und die Access-Ports sind korrekt zugeordnet."]
            ]
        },
        antworten: [
            {
                text: "Im Neubau VLAN 30 anstelle von VLAN 20 zulassen.",
                richtig: false
            },
            {
                text: "Im Hauptgebäude VLAN 30 ungetaggt übertragen.",
                richtig: false
            },
            {
                text: "Im Neubau VLAN 30 zusätzlich getaggt zulassen.",
                richtig: true
            },
            {
                text: "Im Neubau den Uplink auf Access-VLAN 30 setzen.",
                richtig: false
            }
        ],
        hinweis: "Ein 802.1Q-Tag kennzeichnet das VLAN im Frame. Beide Enden müssen VLAN 30 auch zulassen. Ergänze es am Neubau-Trunk und behalte VLAN 20 bei. Ein Access-Port für VLAN 30 würde den Unterrichtsverkehr unterbrechen.",
        lernfelder: ["lf09"],
        themen: ["trunking", "vlan"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q006",
        frage: "Welche Portkonfigurationen erfüllen den Anschlussplan?",
        beispiel: {
            titel: "Verkabelung · Medienraum",
            felder: [
                ["Port 3", "Ein PC sendet und empfängt ungetaggte Frames und soll ausschließlich in VLAN 20 arbeiten."],
                ["Port 8", "Der einzige Uplink zum nächsten Switch muss den Verkehr beider Gruppen für VLAN 20 und 30 tragen."],
                ["Gegenstelle", "Der Nachbarswitch akzeptiert am Uplink für beide VLANs nur Frames mit 802.1Q-Tag."]
            ]
        },
        antworten: [
            {
                text: "Port 3 als Access-Port für VLAN 20 betreiben.",
                richtig: true
            },
            {
                text: "Port 8 als Trunk nur für VLAN 30 betreiben.",
                richtig: false
            },
            {
                text: "Port 3 als Trunk für VLAN 20 und 30 betreiben.",
                richtig: false
            },
            {
                text: "Port 8 als Trunk für VLAN 20 und 30 betreiben.",
                richtig: true
            }
        ],
        hinweis: "An Port 3 ordnet der Switch die ungetaggten Frames des PCs dem VLAN 20 zu. Port 8 muss beide VLANs zum Nachbarswitch transportieren. Dafür braucht er den Trunk mit den beiden erlaubten VLANs.",
        lernfelder: ["lf09"],
        themen: ["trunking", "vlan"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf09q007",
        frage: "An welchen nächsten Router geht das Paket nach dem Ausfall?",
        beispiel: {
            titel: "Routingtabelle · Ziel 10.24.8.190",
            text: "Zielnetz          Weg  Status\n10.24.0.0/16      A    aktiv\n10.24.8.0/24      B    aktiv\n10.24.8.128/26    C    aus\n10.24.8.192/26    D    aktiv"
        },
        antworten: [
            {
                text: "Router A über 10.24.0.0/16",
                richtig: false
            },
            {
                text: "Router B über 10.24.8.0/24",
                richtig: true
            },
            {
                text: "Router C über 10.24.8.128/26",
                richtig: false
            },
            {
                text: "Router D über 10.24.8.192/26",
                richtig: false
            }
        ],
        hinweis: "Das passende /26 von .128 bis .191 ist ausgefallen. Die aktive Route über D beginnt erst bei .192. Von den verbleibenden Treffern ist /24 länger als /16. Das Paket geht deshalb an B.",
        lernfelder: ["lf09"],
        themen: ["routing"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q008",
        frage: "Welcher Eintrag dient als Standardroute für alle übrigen IPv4-Ziele?",
        beispiel: {
            titel: "Lehrerzimmer · Auszug aus der Routingtabelle",
            felder: [
                ["Lokales Netz", "10.24.10.0/24"],
                ["Auftrag", "Alle Ziele ohne speziellere Route sollen über 10.24.10.1 erreichbar sein."]
            ]
        },
        antworten: [
            {
                text: "10.24.0.0/16 über 10.24.10.1",
                richtig: false
            },
            {
                text: "0.0.0.0/32 über 10.24.10.1",
                richtig: false
            },
            {
                text: "0.0.0.0/0 über 10.24.10.1",
                richtig: true
            },
            {
                text: "10.24.10.0/24 über 10.24.10.1",
                richtig: false
            }
        ],
        hinweis: "Das Präfix /0 verlangt keine übereinstimmenden Adressbits und passt damit auf jedes IPv4-Ziel. Eine speziellere Route hat Vorrang. Mit /32 wäre der Eintrag nur für genau eine Adresse gültig.",
        lernfelder: ["lf09"],
        themen: ["routing"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf09q009",
        frage: "Welche Werte hat das Notebook laut DHCP-Bestätigung korrekt übernommen?",
        beispiel: {
            titel: "Medienraum · Vergleich nach dem ersten Adressbezug",
            felder: [
                ["Bestätigung", "Adresse 10.24.20.112/27, Router 10.24.20.97, DNS-Server 10.24.40.53"],
                ["Notebook", "Adresse 10.24.20.112, Maske 255.255.255.224, Gateway 10.24.20.97, DNS-Server 10.24.20.97"]
            ]
        },
        antworten: [
            {
                text: "Die IPv4-Adresse des Notebooks",
                richtig: true
            },
            {
                text: "Die Maske des lokalen Subnetzes",
                richtig: true
            },
            {
                text: "Die Adresse des DNS-Servers",
                richtig: false
            },
            {
                text: "Die Adresse des Standardgateways",
                richtig: true
            }
        ],
        hinweis: "Die Adresse stimmt und /27 entspricht 255.255.255.224. Der Router ist das Standardgateway .97. Als DNS-Server nennt die Bestätigung dagegen 10.24.40.53. Das Notebook verwendet dafür die Gateway-Adresse. Der Vergleich zeigt die Abweichung, aber noch nicht ihre Ursache.",
        lernfelder: ["lf09"],
        themen: ["dhcp"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf09q010",
        frage: "Welche Anpassung behebt die falsche Bereichsauswahl beim ersten Adressbezug?",
        beispiel: {
            titel: "DHCPv4 · Neuer Raum in VLAN 30",
            felder: [
                ["Netzplan", "VLAN 30 nutzt 10.24.30.0/24 mit Gateway 10.24.30.1. Die PCs sind im richtigen VLAN."],
                ["Server", "Der zentrale Server hat freie Adressen in beiden Bereichen. Er wählt den Bereich allein anhand der vom Relay gemeldeten Adresse im Feld giaddr."],
                ["Protokoll", "Die Anfrage aus VLAN 30 erreicht den Server mit giaddr 10.24.20.1. Er bietet eine Adresse aus 10.24.20.0/24 an."]
            ]
        },
        antworten: [
            {
                text: "Im Bereich für VLAN 20 den Router auf 10.24.30.1 ändern.",
                richtig: false
            },
            {
                text: "Das Relay für VLAN 30 die Adresse 10.24.30.1 melden lassen.",
                richtig: true
            },
            {
                text: "Im Bereich für VLAN 30 die Startadresse auf 10.24.30.2 setzen.",
                richtig: false
            },
            {
                text: "Im Bereich für VLAN 20 die Lease-Dauer deutlich verkürzen.",
                richtig: false
            }
        ],
        hinweis: "Das Relay übermittelt die lokale DHCP-Anfrage an den entfernten Server. Dieser ordnet sie hier anhand von giaddr einem Netz zu. Mit 10.24.30.1 erkennt er den Bereich von VLAN 30. Die Router-Option käme erst nach der Bereichsauswahl zum Einsatz.",
        lernfelder: ["lf09"],
        themen: ["dhcp", "routing"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf09q011",
        frage: "Welche DNS-Einträge setzen die Vorgaben unmittelbar um?",
        beispiel: {
            titel: "Schulportal · Auszug aus dem Änderungsauftrag",
            felder: [
                ["Webserver", "web.schule.example soll direkt auf die IPv4-Adresse 10.24.40.12 zeigen."],
                ["Zweiter Name", "portal.schule.example soll dem Namen des Webservers als Alias folgen, auch wenn dessen Adresse wechselt."],
                ["Kurzschreibweise", "web und portal stehen für die jeweiligen Namen in der Schulzone."]
            ]
        },
        antworten: [
            {
                text: "web mit einem A-Eintrag auf 10.24.40.12",
                richtig: true
            },
            {
                text: "portal mit einem A-Eintrag auf 10.24.40.12",
                richtig: false
            },
            {
                text: "portal mit einem CNAME-Eintrag auf web",
                richtig: true
            },
            {
                text: "web mit einem CNAME-Eintrag auf portal",
                richtig: false
            }
        ],
        hinweis: "Der A-Eintrag speichert die IPv4-Adresse des Webservers. Der CNAME-Eintrag lässt portal dem Namen web folgen. Zwei gleiche A-Einträge würden heute dasselbe Ziel liefern, müssten bei einem Umzug aber beide gepflegt werden.",
        lernfelder: ["lf09"],
        themen: ["dns"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf09q012",
        frage: "Ab wann braucht der Resolver bei der nächsten Anfrage wieder eine aktuelle Antwort des Nameservers?",
        beispiel: {
            titel: "DNS-Cache · Umzug des Schulportals",
            felder: [
                ["09:00 Uhr", "Der Resolver speichert die bisherige IPv4-Adresse mit 600 Sekunden TTL."],
                ["09:04 Uhr", "Die Schule ändert den A-Eintrag auf dem zuständigen Nameserver."],
                ["09:06 Uhr", "Ein PC erhält noch die bisherige Adresse. Der Resolver nutzt die gesamte TTL, ohne vorzeitiges Auffrischen oder Leeren des Caches."]
            ]
        },
        antworten: [
            {
                text: "Um 09:10 Uhr",
                richtig: true
            },
            {
                text: "Um 09:14 Uhr",
                richtig: false
            },
            {
                text: "Um 09:16 Uhr",
                richtig: false
            },
            {
                text: "Um 09:06 Uhr",
                richtig: false
            }
        ],
        hinweis: "600 Sekunden entsprechen zehn Minuten ab dem Speichern um 09:00 Uhr. Um 09:06 Uhr bleiben vier Minuten. Weder die Änderung auf dem Nameserver noch ein Treffer im Cache startet die Frist in diesem Fall neu.",
        lernfelder: ["lf09"],
        themen: ["dns", "netzwerkdienste"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q013",
        frage: "Welche Übersetzung passt zur Vorgabe für die zweite Verbindung?",
        beispiel: {
            titel: "Internetgateway · Zwei gleichzeitige Verbindungen",
            felder: [
                ["Ziel", "Zwei PCs erreichen denselben Server 198.51.100.9 auf TCP-Port 443. Es gibt eine gemeinsame Außenadresse 203.0.113.8."],
                ["Bisher", "PC 1 nutzt intern 10.24.20.101:52100 und außen 203.0.113.8:41001."],
                ["Neu", "PC 2 nutzt intern 10.24.20.102:52100. Der Router vergibt den ersten freien Außenport ab 41001. Alle höheren Ports sind frei."],
                ["Vorgabe", "Nur die Quelle übersetzen. Die erste Verbindung bleibt bestehen."]
            ]
        },
        antworten: [
            {
                text: "Außenport 41001 und Serverport 443",
                richtig: false
            },
            {
                text: "Außenport 41001 und Serverport 444",
                richtig: false
            },
            {
                text: "Außenport 41002 und Serverport 443",
                richtig: true
            },
            {
                text: "Außenport 52100 und Serverport 443",
                richtig: false
            }
        ],
        hinweis: "Beide Verbindungen nutzen dasselbe Ziel und dieselbe Außenadresse. Reines Quell-NAT mit identischem Port würde dafür nicht reichen. PAT unterscheidet die Quellen über ihre Außenports. Nach der Vergaberegel folgt auf 41001 der freie Port 41002. Der Zielport bleibt 443.",
        lernfelder: ["lf09"],
        themen: ["nat"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q014",
        frage: "An welches interne Ziel liefert das Gateway die Antwort nach der Rückübersetzung?",
        beispiel: {
            titel: "PAT · Zwei PCs laden dasselbe Update",
            felder: [
                ["Verbindungen", "Beide PCs verwenden TCP zum selben Server 198.51.100.9 auf Port 443."],
                ["PC 1", "10.24.20.101:53211 wird außen zu 203.0.113.8:41802."],
                ["PC 2", "10.24.20.102:53211 wird außen zu 203.0.113.8:41801."],
                ["Antwort", "Vom Updateserver an 203.0.113.8:41801"]
            ]
        },
        antworten: [
            {
                text: "10.24.20.101:41801",
                richtig: false
            },
            {
                text: "10.24.20.102:41801",
                richtig: false
            },
            {
                text: "10.24.20.101:53211",
                richtig: false
            },
            {
                text: "10.24.20.102:53211",
                richtig: true
            }
        ],
        hinweis: "Der Zielport 41801 der Antwort gehört in der PAT-Tabelle zu PC 2. Das Gateway setzt Zieladresse und Zielport auf die ursprüngliche Quelle 10.24.20.102:53211 zurück. Der Serverport 443 ist bei der Antwort der Quellport.",
        lernfelder: ["lf09"],
        themen: ["nat"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q015",
        frage: "Welche einzelne Freigabe deckt den Auftrag exakt ab?",
        beispiel: {
            titel: "Firewall · Neues Notenportal",
            felder: [
                ["Quelle", "Nur das Lehrerzimmer 10.24.10.0/26"],
                ["Ziel", "Nur der Server 10.24.40.12, ausschließlich TCP auf Zielport 443"],
                ["Richtung", "Neue Verbindungen vom Lehrerzimmer zum Portal. Eine zustandsbehaftete Firewall lässt zugehörige Antworten passieren und sperrt alles Übrige."]
            ]
        },
        antworten: [
            {
                text: "10.24.10.0/24 an 10.24.40.12, TCP-Zielport 443",
                richtig: false
            },
            {
                text: "10.24.10.0/26 an 10.24.40.12, TCP-Zielport 443",
                richtig: true
            },
            {
                text: "10.24.10.0/26 an 10.24.40.12, TCP-Quellport 443",
                richtig: false
            },
            {
                text: "10.24.10.0/26 an 10.24.40.0/24, TCP-Zielport 443",
                richtig: false
            }
        ],
        hinweis: "Das /26 begrenzt die Quelle auf das Lehrerzimmer. Als Ziel ist nur der einzelne Server zugelassen. Bei der Anfrage liegt der Dienst auf dem Zielport 443. Ein /24 auf der Quell- oder Zielseite würde weitere Geräte einschließen.",
        lernfelder: ["lf09"],
        themen: ["firewall"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q016",
        frage: "Welche neuen Verbindungen lässt die Firewall nach diesen Regeln durch?",
        beispiel: {
            titel: "Filter für den Druckserver · Erste passende Regel entscheidet",
            felder: [
                ["Regel 1", "Sperre 10.24.20.105 zum Druckserver auf TCP-Zielport 631."],
                ["Regel 2", "Erlaube 10.24.20.96/27 zum Druckserver auf TCP-Zielport 631."],
                ["Regel 3", "Erlaube 10.24.20.105 zum Druckserver auf TCP-Zielport 443."],
                ["Sonst", "Alle übrigen Verbindungen sind gesperrt. Alle Beispiele haben denselben Druckserver als Ziel."]
            ]
        },
        antworten: [
            {
                text: "10.24.20.105 an TCP-Port 631",
                richtig: false
            },
            {
                text: "10.24.20.126 an TCP-Port 631",
                richtig: true
            },
            {
                text: "10.24.20.105 an TCP-Port 443",
                richtig: true
            },
            {
                text: "10.24.20.129 an TCP-Port 631",
                richtig: false
            }
        ],
        hinweis: "Die erste Regel sperrt .105 für Port 631 trotz der folgenden Netzfreigabe. Die .126 liegt noch im erlaubten Bereich von .96 bis .127, die .129 außerhalb. Für .105 auf Port 443 trifft erst Regel 3 zu.",
        lernfelder: ["lf09"],
        themen: ["firewall"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf09q017",
        frage: "Welche beiden Endpunkte sollen den VPN-Tunnel aufbauen?",
        beispiel: {
            titel: "Zwei Schulstandorte · Dauerhafte Kopplung",
            felder: [
                ["Auftrag", "Mehrere erlaubte Dienste sollen zwischen Hauptgebäude und Außenstelle auch ohne angemeldete Benutzer erreichbar sein."],
                ["Technik", "An beiden Standorten gibt es ein VPN-Gateway. Endgeräte und Server sollen keine Tunnel verwalten."]
            ]
        },
        antworten: [
            {
                text: "Das Gateway der Außenstelle und der zentrale Dateiserver",
                richtig: false
            },
            {
                text: "Das Gateway der Außenstelle und das Gateway der Zentrale",
                richtig: true
            },
            {
                text: "Der lokale Schulserver und das Gateway der Zentrale",
                richtig: false
            },
            {
                text: "Der lokale Schulserver und der zentrale Dateiserver",
                richtig: false
            }
        ],
        hinweis: "Ein Standort-VPN (Site-to-Site) verbindet hier die beiden Gateways. Sie verwalten den Tunnel für die freigegebenen Netze. Bei den anderen Varianten müsste mindestens ein Server selbst als Tunnelendpunkt arbeiten.",
        lernfelder: ["lf09"],
        themen: ["vpn"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf09q018",
        frage: "Welche Verbindung passt zum genehmigten Fernzugriff?",
        beispiel: {
            titel: "Mobiler Support · Einzelner Dienstlaptop",
            felder: [
                ["Situation", "Eine Technikerin wechselt zwischen verschiedenen Einsatzorten. Sie verwaltet die dortigen Router nicht."],
                ["Freigabe", "Nur ihr Dienstlaptop ist für die persönliche Anmeldung freigegeben. Die Schule nimmt VPN-Verbindungen zentral am Gateway an."]
            ]
        },
        antworten: [
            {
                text: "Standort-VPN vom jeweiligen Router zur Schule",
                richtig: false
            },
            {
                text: "Host-VPN vom Laptop direkt zum Dateiserver",
                richtig: false
            },
            {
                text: "Standort-VPN vom jeweiligen Router zum Server",
                richtig: false
            },
            {
                text: "Fernzugriffs-VPN vom Laptop zum Schul-Gateway",
                richtig: true
            }
        ],
        hinweis: "Beim Fernzugriffs-VPN (Remote Access) ist der Dienstlaptop selbst der Client. Der Tunnel endet am Schul-Gateway. Ein Standort-VPN würde einen zweiten verwalteten Netzendpunkt voraussetzen.",
        lernfelder: ["lf09"],
        themen: ["vpn"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf09q019",
        frage: "Welche Aussagen über das Messintervall sind durch die Werte belegt?",
        beispiel: {
            titel: "Monitoring · Uplink der Bibliothek",
            text: "Messzeit         08:00  08:05\nFehlerzähler       120    128\nAuslastung          35 %   80 %\nStatus              an     an\n\nKein Zählerneustart.\nAuslastung als Momentaufnahme."
        },
        antworten: [
            {
                text: "Der Fehlerzähler stieg um acht an.",
                richtig: true
            },
            {
                text: "Die Auslastung lag durchgehend über 30 %.",
                richtig: false
            },
            {
                text: "Die zweite Messung zeigt 80 % Auslastung.",
                richtig: true
            },
            {
                text: "Beide Statusabfragen meldeten einen aktiven Link.",
                richtig: true
            }
        ],
        hinweis: "128 − 120 ergibt acht neue Fehler. Die zweite Momentaufnahme zeigt 80 % Auslastung. Der Link war an beiden Messpunkten aktiv. Was in den fünf Minuten dazwischen geschah, lässt sich aus zwei Einzelmessungen nicht vollständig ablesen.",
        lernfelder: ["lf09"],
        themen: ["netzwerkmonitoring"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf09q020",
        frage: "Welche beiden Einträge können so in die Bestandsdokumentation übernommen werden?",
        beispiel: {
            titel: "Abnahme · Bibliothek nach dem Umzug",
            felder: [
                ["Bestand", "Die Dose B-12 endet an Switch SW-2, Port 18. Dieser Port führt VLAN 40 ungetaggt."],
                ["Netzplan", "VLAN 40 nutzt 10.24.40.64/26. Das Gateway hat die erste nutzbare Adresse."],
                ["Altbestand", "Vor dem Umzug war B-12 mit Port 16 verbunden."]
            ]
        },
        antworten: [
            {
                text: "B-12 liegt an SW-2, Port 18, im Access-VLAN 40.",
                richtig: true
            },
            {
                text: "B-12 liegt an SW-2, Port 16, im Access-VLAN 40.",
                richtig: false
            },
            {
                text: "Das Gateway für VLAN 40 nutzt 10.24.40.64/26.",
                richtig: false
            },
            {
                text: "Das Gateway für VLAN 40 nutzt 10.24.40.65/26.",
                richtig: true
            }
        ],
        hinweis: "Die Abnahme bestätigt den neuen Anschluss an Port 18. Port 16 gehört zum alten Stand. Die .64 bezeichnet das Netz. Erst die .65 kann das Gateway als erste nutzbare Adresse verwenden.",
        lernfelder: ["lf09"],
        themen: ["netzwerkdokumentation", "netzwerkplanung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf09q021",
        frage: "Welcher Befund gehört in den Störungsbericht?",
        beispiel: {
            titel: "Uplink · Messwerte eines Fünf-Minuten-Intervalls",
            felder: [
                ["Verbindung", "1 Gbit/s Vollduplex, also 1 Gbit/s je Richtung. Dezimale Einheiten."],
                ["Volumen", "31,5 GB gesendet und 12 GB empfangen in 300 Sekunden."],
                ["Alarmregel", "Warnung bei einem Mittelwert über 80 % in mindestens einer Richtung. Jede Richtung getrennt auswerten."]
            ]
        },
        antworten: [
            {
                text: "Summierte Last 116 %, die Alarmschwelle ist überschritten.",
                richtig: false
            },
            {
                text: "Senden 84 %, Empfangen 32 %, die Senderichtung löst aus.",
                richtig: true
            },
            {
                text: "Mittlere Last 58 %, die Alarmschwelle wird nicht erreicht.",
                richtig: false
            },
            {
                text: "Senden 10,5 %, Empfangen 4 %, beide Werte liegen darunter.",
                richtig: false
            }
        ],
        hinweis: "Multipliziere die Gigabyte mit acht und teile durch 300 Sekunden. Das ergibt 0,84 und 0,32 Gbit/s. Nur die Senderichtung überschreitet die Schwelle. Summieren oder Mitteln über beide Richtungen widerspricht der Alarmregel. Der Befund allein erklärt noch keine Ursache.",
        lernfelder: ["lf09"],
        themen: ["netzwerkmonitoring", "netzwerkdokumentation"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf09q022",
        frage: "Welche Arbeiten fehlen für die vereinbarte Übergabe?",
        beispiel: {
            titel: "Switchtausch · Checkliste der Schul-IT",
            felder: [
                ["Erledigt", "Der neue Switch läuft. Gerätekennung und Standort sind aktualisiert. Der Uplink wechselte von Port 24 auf Port 48. Port 24 bleibt frei."],
                ["Noch im System", "Der Portplan und der Alarm verweisen auf Port 24. Eine Testmeldung für Port 48 wurde ausgelöst, der Empfang ist noch unbestätigt."],
                ["Abnahme", "Aktueller Portplan, Überwachung des produktiven Uplinks und bestätigte Alarmzustellung sind Pflicht."]
            ]
        },
        antworten: [
            {
                text: "Den Uplink im Portplan auf Port 48 umtragen.",
                richtig: true
            },
            {
                text: "Den Uplink-Alarm für Port 24 als Reserve aktiv lassen.",
                richtig: false
            },
            {
                text: "Die Uplink-Überwachung auf Port 48 umstellen.",
                richtig: true
            },
            {
                text: "Die Zustellung der Testmeldung prüfen und festhalten.",
                richtig: true
            }
        ],
        hinweis: "Portplan und Überwachung müssen auf den tatsächlich genutzten Port 48 zeigen. Ein Alarm am freien Port 24 überwacht keinen Ersatzweg. Erst die Empfangsbestätigung belegt, dass die Testmeldung beim Bereitschaftsdienst angekommen ist.",
        lernfelder: ["lf09"],
        themen: ["netzwerkmonitoring", "netzwerkdokumentation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf09q023",
        frage: "Welche Teilpläne erfüllen jeweils die Vorgaben für den genannten Bereich?",
        beispiel: {
            titel: "Neubau · Kapazität und Uplink",
            felder: [
                ["Unterricht", "VLAN 20 für 30 PCs und zusätzlich ein Gateway"],
                ["Gäste", "VLAN 30 für 13 Geräte und zusätzlich ein Gateway"],
                ["Verbindung", "Genau ein Uplink führt beide VLANs getaggt zum zentralen Switch. Sonstige VLANs dürfen ihn nicht nutzen."],
                ["Planung", "Je VLAN das kleinste passende gewöhnliche IPv4-Subnetz ohne Reserve vorsehen."]
            ]
        },
        antworten: [
            {
                text: "Für den Unterricht VLAN 20 mit 10.24.20.0/27 einrichten.",
                richtig: false
            },
            {
                text: "Für die Gäste VLAN 30 mit 10.24.30.0/28 einrichten.",
                richtig: true
            },
            {
                text: "Am Trunk nur VLAN 20 und 30 getaggt zulassen.",
                richtig: true
            },
            {
                text: "Am Trunk VLAN 20 ungetaggt und VLAN 30 getaggt führen.",
                richtig: false
            }
        ],
        hinweis: "Für 30 PCs plus Gateway reichen die 30 Hostadressen eines /27 nicht. Hier ist /26 nötig. Im Gästenetz passen 13 Geräte plus Gateway genau in ein /28. Der Trunk muss beide VLANs getaggt führen, weil der Auftrag keine ungetaggte Übertragung vorsieht.",
        lernfelder: ["lf09"],
        themen: ["netzwerkplanung", "trunking"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf09q024",
        frage: "Welche Regel setzt die Freigabe am VPN-Gateway mit dem kleinsten Rechteumfang um?",
        beispiel: {
            titel: "Fernwartung · Zugriff auf das Inventar",
            felder: [
                ["Anmeldung", "Im VPN sind die Gruppen Support und Verwaltung angemeldet. Beide nutzen denselben Adresspool. Das Gateway kann Gruppen unterscheiden."],
                ["Auftrag", "Nur Support darf im Tunnel die Inventar-Weboberfläche auf 10.24.40.18 über TCP 443 erreichen. Andere Ziele und Dienste sind nicht freigegeben."],
                ["Regeln", "Die neue Regel gilt für eingehenden Tunnelverkehr. Alles Übrige bleibt gesperrt."]
            ]
        },
        antworten: [
            {
                text: "VPN-Pool an 10.24.40.18 auf TCP-Port 443 erlauben.",
                richtig: false
            },
            {
                text: "Gruppe Support an 10.24.40.0/24 auf TCP-Port 443 erlauben.",
                richtig: false
            },
            {
                text: "Gruppe Support an 10.24.40.18 auf TCP-Port 443 erlauben.",
                richtig: true
            },
            {
                text: "Gruppe Support an 10.24.40.18 auf allen TCP-Ports erlauben.",
                richtig: false
            }
        ],
        hinweis: "Die Anmeldung allein unterscheidet die erlaubten Ziele noch nicht. Der gemeinsame Pool umfasst auch die Verwaltung. Nur die Kombination aus Support-Gruppe, Einzeladresse und Zielport 443 erfüllt alle drei Einschränkungen.",
        lernfelder: ["lf09"],
        themen: ["firewall", "vpn"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf09q025",
        frage: "Welche Befunde stützen die Abnahme des Gäste-WLANs?",
        beispiel: {
            titel: "Abnahmetest · Schule und Gäste",
            felder: [
                ["Auftrag", "Die SSID Gast gehört in VLAN 30. Das Schulportal muss für Gäste über IPv4 und IPv6 gesperrt sein. Das Internet soll erreichbar bleiben."],
                ["Prüfmaßstab", "Jeder Befund darf einen Teil des Auftrags belegen. Für eine Sperre zählen nur ein Gegencheck aus dem Schulnetz und der passende Sperreintrag der Firewall."],
                ["Gegencheck", "Das Portal antwortet im Schulnetz während der Tests über beide IP-Versionen."]
            ]
        },
        antworten: [
            {
                text: "Der Switch ordnet die MAC-Adresse des Gastclients dem VLAN 30 zu.",
                richtig: true
            },
            {
                text: "Der Gastclient lädt eine externe Testseite über das Gäste-WLAN.",
                richtig: true
            },
            {
                text: "Der IPv6-Aufruf des Portals scheitert ohne Eintrag im Firewall-Protokoll.",
                richtig: false
            },
            {
                text: "Der IPv4-Aufruf des Portals scheitert mit passendem Firewall-Sperreintrag.",
                richtig: true
            }
        ],
        hinweis: "Die VLAN-Zuordnung, der externe Abruf und die IPv4-Sperre mit Gegencheck sind belegt. Ein Timeout allein lässt auch einen Fehler auf dem Übertragungsweg zu. Für die vollständige Abnahme fehlt der passende Nachweis der IPv6-Sperre.",
        lernfelder: ["lf09"],
        themen: ["wlan-sicherheit", "firewall"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    }
];
