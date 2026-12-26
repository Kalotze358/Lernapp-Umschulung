const netzwerkFragen = [
    {
        id: "netz001",
        frage: "Wie viele Adressen eines gewöhnlichen IPv4-/24-Netzes sind für Geräte nutzbar, wenn noch keine Adresse vergeben ist?",
        antworten: [
            {
                text: "252",
                richtig: false
            },
            {
                text: "254",
                richtig: true
            },
            {
                text: "255",
                richtig: false
            },
            {
                text: "256",
                richtig: false
            }
        ],
        hinweis: "Bei /24 bleiben 8 Hostbits. Von 2⁸ = 256 Adressen entfallen zwei auf die Netzadresse und den Broadcast. Auch ein später eingerichtetes Gateway belegt eine der 254 nutzbaren Adressen.",
        lernfelder: ["lf03", "lf09"],
        themen: ["ipv4", "subnetting"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz002",
        frage: "Im Netzwerkplan steht „DHCP“. Wie lautet der vollständige Name dieses Protokolls?",
        antworten: [
            {
                text: "Dynamic Host Configuration Protocol",
                richtig: true
            },
            {
                text: "Dynamic Host Control Protocol",
                richtig: false
            },
            {
                text: "Domain Host Configuration Protocol",
                richtig: false
            },
            {
                text: "Dynamic Host Connectivity Protocol",
                richtig: false
            }
        ],
        hinweis: "DHCP steht für Dynamic Host Configuration Protocol. Ein Client kann darüber neben der IP-Adresse zum Beispiel Netzmaske und Standardgateway erhalten.",
        lernfelder: ["lf03", "lf09", "lf10b"],
        themen: ["dhcp", "netzwerkdienste"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz003",
        frage: "Ein Browser öffnet https://portal.example ohne Portangabe über TCP. Welchen Zielport verwendet er standardmäßig?",
        antworten: [
            {
                text: "80",
                richtig: false
            },
            {
                text: "8080",
                richtig: false
            },
            {
                text: "8443",
                richtig: false
            },
            {
                text: "443",
                richtig: true
            }
        ],
        hinweis: "Der Standardport für HTTPS ist 443. Für einen abweichenden Port wie 8443 müsste er in der URL angegeben sein. Port 80 ist der Standard für HTTP.",
        lernfelder: ["lf03", "lf09", "lf11b"],
        themen: ["ports-protokolle"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz004",
        frage: "Ein Client fragt bei seinem Resolver die IPv4-Adresse zu portal.example ab. Welcher Dienst beantwortet diese Namensanfrage?",
        antworten: [
            {
                text: "DHCP",
                richtig: false
            },
            {
                text: "DNS",
                richtig: true
            },
            {
                text: "ARP",
                richtig: false
            },
            {
                text: "WINS",
                richtig: false
            }
        ],
        hinweis: "Der DNS-Resolver ermittelt die Adresse zum Namen. DHCP kann dem Client die Adresse des Resolvers mitteilen. ARP ermittelt zu einer lokalen IPv4-Adresse die MAC-Adresse.",
        lernfelder: ["lf03", "lf09", "lf10b"],
        themen: ["dns", "netzwerkdienste"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz005",
        frage: "Das Internet fällt aus. PC und Dateiserver hängen im selben IPv4-Subnetz an einem Switch. Welchen Weg nehmen die Daten beim Zugriff über die Server-IP?",
        antworten: [
            {
                text: "PC → Router → Server",
                richtig: false
            },
            {
                text: "PC → DNS-Server → Server",
                richtig: false
            },
            {
                text: "PC → Switch → Server",
                richtig: true
            },
            {
                text: "PC → DHCP-Server → Server",
                richtig: false
            }
        ],
        hinweis: "Ein LAN ermöglicht den Datenaustausch zwischen lokalen Geräten. Für eine Freigabe im selben Subnetz genügt der lokale Weg. Die direkte IP-Angabe macht eine Namensabfrage überflüssig.",
        lernfelder: ["lf03"],
        themen: ["netzwerkgrundlagen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz006",
        frage: "Acht PCs sind jeweils mit einem eigenen Kabel an denselben zentralen Switch angeschlossen. Welche physische Topologie zeigt der Verkabelungsplan?",
        antworten: [
            {
                text: "Stern",
                richtig: true
            },
            {
                text: "Bus",
                richtig: false
            },
            {
                text: "Ring",
                richtig: false
            },
            {
                text: "Vollvermaschung",
                richtig: false
            }
        ],
        hinweis: "Beim Stern hat jedes Endgerät eine eigene Leitung zum Mittelpunkt. Beim Bus teilen sich die Stationen ein Medium, im Ring sind sie mit ihren Nachbarn verbunden.",
        lernfelder: ["lf03"],
        themen: ["netzwerktopologien"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz007",
        frage: "Wie viele Schichten umfasst das vollständige OSI-Referenzmodell, von der Bitübertragung bis zur Anwendung?",
        antworten: [
            {
                text: "4",
                richtig: false
            },
            {
                text: "5",
                richtig: false
            },
            {
                text: "7",
                richtig: true
            },
            {
                text: "8",
                richtig: false
            }
        ],
        hinweis: "OSI unterscheidet sieben Schichten. Die vier Schichten des üblichen TCP/IP-Modells fassen mehrere Aufgaben des OSI-Modells zusammen.",
        lernfelder: ["lf03"],
        themen: ["osi-modell"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz008",
        frage: "Im vierschichtigen TCP/IP-Modell werden mehrere OSI-Schichten zusammengefasst. Welche Schicht umfasst auch die Aufgaben von Darstellung und Sitzung?",
        antworten: [
            {
                text: "Transportschicht",
                richtig: false
            },
            {
                text: "Internetschicht",
                richtig: false
            },
            {
                text: "Netzzugangsschicht",
                richtig: false
            },
            {
                text: "Anwendungsschicht",
                richtig: true
            }
        ],
        hinweis: "Die TCP/IP-Anwendungsschicht umfasst die Aufgaben der OSI-Schichten 5 bis 7. Die Transportschicht darunter stellt die Kommunikation zwischen den Endpunkten bereit.",
        lernfelder: ["lf03"],
        themen: ["tcp-ip-modell"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz009",
        frage: "Welche Dateneinheit leitet ein Layer-2-Switch innerhalb eines VLANs anhand der Ziel-MAC weiter?",
        antworten: [
            {
                text: "Ethernet-Frame",
                richtig: true
            },
            {
                text: "IPv4-Paket",
                richtig: false
            },
            {
                text: "TCP-Segment",
                richtig: false
            },
            {
                text: "UDP-Datagramm",
                richtig: false
            }
        ],
        hinweis: "Auf Schicht 2 betrachtet der Switch den Frame mit seinen MAC-Adressen. Ein IP-Paket liegt innerhalb des Frames und kann seinerseits ein TCP-Segment oder UDP-Datagramm enthalten.",
        lernfelder: ["lf03"],
        themen: ["ethernet"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz010",
        frage: "PC (…:10), Drucker (…:20), Switch (…:30) und Router (…:40) sind im selben LAN. Wie endet die Ziel-MAC beim direkten Druckauftrag vom PC an den Drucker?",
        antworten: [
            {
                text: "…:10",
                richtig: false
            },
            {
                text: "…:20",
                richtig: true
            },
            {
                text: "…:30",
                richtig: false
            },
            {
                text: "…:40",
                richtig: false
            }
        ],
        hinweis: "Im selben LAN trägt der Frame die MAC des Druckers mit der Endung …:20. Die MAC des Gateways käme bei einer Weiterleitung über diesen Router zum Einsatz.",
        lernfelder: ["lf03"],
        themen: ["mac-adressen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz011",
        frage: "Ein Rechner sendet ein Paket an eine der folgenden IPv4-Adressen. Welche gehört zum Loopback-Bereich und bleibt damit auf dem Rechner?",
        antworten: [
            {
                text: "169.254.8.7",
                richtig: false
            },
            {
                text: "172.16.8.7",
                richtig: false
            },
            {
                text: "127.12.8.7",
                richtig: true
            },
            {
                text: "192.168.8.7",
                richtig: false
            }
        ],
        hinweis: "Der gesamte Bereich 127.0.0.0/8 ist für Loopback reserviert. 127.0.0.1 ist das bekannteste Beispiel. Eine Link-Local-Adresse aus 169.254.0.0/16 hat dagegen Bezug zum lokalen Netzsegment.",
        lernfelder: ["lf03"],
        themen: ["ipv4"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz012",
        frage: "Eine IPv6-Adresse wird in der Konfiguration als 2001:db8::17/64 angezeigt. Wie lang ist die vollständige Adresse ohne die Präfixangabe?",
        antworten: [
            {
                text: "32 Bit",
                richtig: false
            },
            {
                text: "64 Bit",
                richtig: false
            },
            {
                text: "128 Bit",
                richtig: true
            },
            {
                text: "256 Bit",
                richtig: false
            }
        ],
        hinweis: "Die acht Gruppen zu je 16 Bit ergeben 128 Bit. Die Angabe /64 beschreibt die Länge des Netzpräfixes. Das Kürzen von Nullgruppen ändert die Adresslänge nicht.",
        lernfelder: ["lf03"],
        themen: ["ipv6"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz013",
        frage: "Ein IPv4-/26-Netz enthält bereits ein Gateway und einen Drucker mit je einer eigenen Adresse. Wie viele weitere Geräte mit je einer IPv4-Adresse passen noch hinein?",
        antworten: [
            {
                text: "58",
                richtig: false
            },
            {
                text: "60",
                richtig: true
            },
            {
                text: "62",
                richtig: false
            },
            {
                text: "64",
                richtig: false
            }
        ],
        hinweis: "Bei /26 bleiben 6 Hostbits, also 64 Adressen. Nach Abzug von Netzadresse und Broadcast bleiben 62 nutzbare Adressen. Zwei davon sind bereits belegt.",
        lernfelder: ["lf03"],
        themen: ["ipv4", "subnetting"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz014",
        frage: "Ein DHCPv4-Client hat beim ersten Adressbezug ein Angebot ausgewählt. Welche zwei Nachrichten schließen den erfolgreichen DORA-Ablauf in dieser Reihenfolge ab?",
        antworten: [
            {
                text: "Client sendet Request, Server sendet ACK",
                richtig: true
            },
            {
                text: "Client sendet Discover, Server sendet Offer",
                richtig: false
            },
            {
                text: "Client sendet Request, Server sendet Offer",
                richtig: false
            },
            {
                text: "Client sendet Discover, Server sendet ACK",
                richtig: false
            }
        ],
        hinweis: "Auf Discover und Offer folgt der Request des Clients für das gewählte Angebot. Der Server bestätigt die Zuweisung mit einem ACK.",
        lernfelder: ["lf03", "lf09", "lf10b"],
        themen: ["dhcp", "netzwerkdienste"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz015",
        frage: "Im DNS soll der Name drucker.example direkt auf die IPv4-Adresse 192.0.2.18 zeigen. Welcher Eintrag speichert diese Zuordnung?",
        antworten: [
            {
                text: "AAAA",
                richtig: false
            },
            {
                text: "PTR",
                richtig: false
            },
            {
                text: "A",
                richtig: true
            },
            {
                text: "CNAME",
                richtig: false
            }
        ],
        hinweis: "Ein A-Eintrag enthält eine IPv4-Adresse, ein AAAA-Eintrag eine IPv6-Adresse. Ein CNAME verweist auf einen anderen Namen. Ein PTR dient etwa der Rückwärtsauflösung.",
        lernfelder: ["lf03", "lf09", "lf10b"],
        themen: ["dns", "netzwerkdienste"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz016",
        frage: "Ein PC hat 192.168.10.20/24 und als einzige weitere Route die Standardroute über 192.168.10.1. Für welches Ziel nutzt er diese Route?",
        antworten: [
            {
                text: "192.168.10.5",
                richtig: false
            },
            {
                text: "192.168.10.129",
                richtig: false
            },
            {
                text: "192.168.10.254",
                richtig: false
            },
            {
                text: "192.168.11.20",
                richtig: true
            }
        ],
        hinweis: "Bei /24 gehören alle hier genannten Ziele mit 192.168.10 am Anfang zum direkt erreichbaren Netz. Für 192.168.11.20 greift mangels speziellerer Route die Standardroute.",
        lernfelder: ["lf03", "lf09"],
        themen: ["standardgateway"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz017",
        frage: "An einem Layer-2-Switch kommt ein Unicast-Frame an. Womit bestimmt der Switch bei bekanntem Ziel im selben VLAN den Ausgangsport?",
        antworten: [
            {
                text: "Mit der Ziel-MAC im Ethernet-Frame",
                richtig: true
            },
            {
                text: "Mit der Quell-MAC im Ethernet-Frame",
                richtig: false
            },
            {
                text: "Mit der Ziel-IP im inneren Paket",
                richtig: false
            },
            {
                text: "Mit dem Zielport im TCP-Segment",
                richtig: false
            }
        ],
        hinweis: "Der Switch sucht die Ziel-MAC in der Tabelle des VLANs. Die Quell-MAC hilft ihm, den Eingangsport des Absenders zu lernen. Ein TCP-Port bezeichnet keinen physischen Switch-Port.",
        lernfelder: ["lf03", "lf09"],
        themen: ["netzwerkkomponenten"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz018",
        frage: "Ein Medienkonverter verbindet Kupfer-Ethernet mit Glasfaser-Ethernet. Welche Signale liegen auf den beiden Leitungen an?",
        antworten: [
            {
                text: "Kupfer optisch, Glasfaser elektrisch",
                richtig: false
            },
            {
                text: "Kupfer elektrisch, Glasfaser elektrisch",
                richtig: false
            },
            {
                text: "Kupfer optisch, Glasfaser optisch",
                richtig: false
            },
            {
                text: "Kupfer elektrisch, Glasfaser optisch",
                richtig: true
            }
        ],
        hinweis: "Kupfer überträgt elektrische Signale. In der Glasfaser wird die Information durch Licht übertragen. Der Medienkonverter setzt die Signalarten ineinander um.",
        lernfelder: ["lf03"],
        themen: ["uebertragungsmedien"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz019",
        frage: "Ein Notebook soll per WLAN in ein bestehendes kabelgebundenes LAN gelangen. Welche Funktion übernimmt dabei ein Access Point im Bridge-Modus?",
        antworten: [
            {
                text: "Er routet zwischen den IP-Netzen der Standorte.",
                richtig: false
            },
            {
                text: "Er verbindet die Funkstation mit dem lokalen LAN.",
                richtig: true
            },
            {
                text: "Er teilt der Funkstation eine IP-Konfiguration zu.",
                richtig: false
            },
            {
                text: "Er übersetzt private in öffentliche IP-Adressen.",
                richtig: false
            }
        ],
        hinweis: "Der Access Point verbindet das Funknetz auf Schicht 2 mit dem LAN. Routing, DHCP und NAT sind eigene Funktionen, auch wenn ein Heimrouter sie im selben Gerät anbietet.",
        lernfelder: ["lf03", "lf09"],
        themen: ["wlan", "netzwerkkomponenten"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz020",
        frage: "Mit welchem Windows-Befehl liest du die IP-Konfiguration aller Adapter einschließlich der eingetragenen DNS-Server aus?",
        antworten: [
            {
                text: "route print",
                richtig: false
            },
            {
                text: "nslookup",
                richtig: false
            },
            {
                text: "arp -a",
                richtig: false
            },
            {
                text: "ipconfig /all",
                richtig: true
            }
        ],
        hinweis: "ipconfig /all listet die Adapterkonfiguration einschließlich der DNS-Server auf. route print zeigt Routen, arp -a zeigt Nachbarzuordnungen und nslookup dient gezielten DNS-Abfragen.",
        lernfelder: ["lf03"],
        themen: ["netzwerkbefehle"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz021",
        frage: "Direkt nach einem Tischumzug meldet Windows am einzigen LAN-Adapter „Netzwerkkabel wurde entfernt“. Welche Prüfung grenzt den Fehler zuerst ein?",
        antworten: [
            {
                text: "Stecker und Link-LED am Port prüfen",
                richtig: true
            },
            {
                text: "DHCP-Lease und Netzmaske vergleichen",
                richtig: false
            },
            {
                text: "Standardroute und Gateway prüfen",
                richtig: false
            },
            {
                text: "DNS-Server und Suchsuffix vergleichen",
                richtig: false
            }
        ],
        hinweis: "Die Meldung weist auf einen fehlenden Link hin. Prüfe Kabel, Steckverbindungen und Portstatus. Adressvergabe und Namensauflösung setzen eine funktionierende Verbindung voraus.",
        lernfelder: ["lf03"],
        themen: ["fehlersuche"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz022",
        frage: "Zur Dose B-12 soll der Techniker im Verteilerschrank den angeschlossenen Switch-Port finden. Welcher Eintrag hilft dabei direkt?",
        antworten: [
            {
                text: "Gerätename, IPv4-Adresse und Netzmaske",
                richtig: false
            },
            {
                text: "VLAN-ID, Netzadresse und Standardgateway",
                richtig: false
            },
            {
                text: "Dosennummer, Patchfeldport und Switch-Port",
                richtig: true
            },
            {
                text: "Host-MAC, DHCP-Reservierung und Laufzeit",
                richtig: false
            }
        ],
        hinweis: "Die Zuordnung von Dose über Patchfeld zum Switch-Port beschreibt den physischen Leitungsweg. Adress- und VLAN-Listen dokumentieren die logische Anbindung.",
        lernfelder: ["lf03"],
        themen: ["netzwerkdokumentation"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz023",
        frage: "Welche Protokolle gehören im vierschichtigen TCP/IP-Modell zur Transportschicht?",
        antworten: [
            {
                text: "ICMP",
                richtig: false
            },
            {
                text: "TCP",
                richtig: true
            },
            {
                text: "UDP",
                richtig: true
            },
            {
                text: "IPv4",
                richtig: false
            }
        ],
        hinweis: "TCP und UDP transportieren Daten zwischen Anwendungen und verwenden Ports. IPv4 und ICMP gehören zur Internetschicht.",
        lernfelder: ["lf03", "lf09"],
        themen: ["tcp-ip-modell", "tcp-udp"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz024",
        frage: "Ein IPv4-Client hat den nächsten Hop im Ethernet bestimmt. Welche Zuordnung kann er per ARP ermitteln?",
        antworten: [
            {
                text: "DNS-Hostname → IPv4-Adresse",
                richtig: false
            },
            {
                text: "MAC-Adresse → Switch-Port",
                richtig: false
            },
            {
                text: "IPv4-Adresse → DNS-Hostname",
                richtig: false
            },
            {
                text: "IPv4-Adresse → MAC-Adresse",
                richtig: true
            }
        ],
        hinweis: "ARP ermittelt die MAC-Adresse zur IPv4-Adresse des nächsten Hops auf dem lokalen Link. DNS kann Namen und IP-Adressen zuordnen. Die Portzuordnung lernt der Switch.",
        lernfelder: ["lf03"],
        themen: ["arp"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz025",
        frage: "Welches IPv4-Präfix ist für Link-Local-Adressen reserviert, wie sie Windows bei APIPA verwendet?",
        antworten: [
            {
                text: "169.255.0.0/16",
                richtig: false
            },
            {
                text: "169.254.0.0/16",
                richtig: true
            },
            {
                text: "172.16.0.0/12",
                richtig: false
            },
            {
                text: "192.168.0.0/16",
                richtig: false
            }
        ],
        hinweis: "IPv4 Link-Local verwendet das Präfix 169.254.0.0/16. Für die automatische Auswahl sind der erste und der letzte /24-Block dieses Bereichs ausgenommen.",
        lernfelder: ["lf03"],
        themen: ["apipa", "ipv4"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz026",
        frage: "Ein Windows-PC mit automatischer IPv4-Konfiguration meldet 169.254.15.27/16 als Autokonfigurationsadresse. Welcher Befund passt dazu?",
        antworten: [
            {
                text: "Der PC hat keine nutzbare DHCP-Lease erhalten.",
                richtig: true
            },
            {
                text: "Der PC hat eine Lease mit falscher DNS-Adresse erhalten.",
                richtig: false
            },
            {
                text: "Der PC hat eine Lease ohne Standardgateway erhalten.",
                richtig: false
            },
            {
                text: "Der PC hat seine bisherige DHCP-Lease verlängert.",
                richtig: false
            }
        ],
        hinweis: "Windows kann sich bei ausbleibender DHCP-Konfiguration selbst eine Link-Local-Adresse geben. Die Adresse allein zeigt noch nicht, ob die Ursache am Client, im Netz oder am Server liegt.",
        lernfelder: ["lf03"],
        themen: ["apipa", "dhcp", "fehlersuche"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz027",
        frage: "Welche Adresse liegt in einem der privaten IPv4-Bereiche nach RFC 1918?",
        antworten: [
            {
                text: "172.15.10.25",
                richtig: false
            },
            {
                text: "172.16.10.25",
                richtig: true
            },
            {
                text: "172.32.10.25",
                richtig: false
            },
            {
                text: "172.33.10.25",
                richtig: false
            }
        ],
        hinweis: "Im Netz 172.16.0.0/12 reicht das zweite Oktett von 16 bis einschließlich 31. Die führende 172 allein kennzeichnet noch keine private Adresse.",
        lernfelder: ["lf03"],
        themen: ["private-ip-adressen", "ipv4"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz028",
        frage: "Welche Präfixe bezeichnen jeweils einen vollständigen privaten IPv4-Block nach RFC 1918?",
        antworten: [
            {
                text: "10.0.0.0/8",
                richtig: true
            },
            {
                text: "172.16.0.0/12",
                richtig: true
            },
            {
                text: "100.64.0.0/10",
                richtig: false
            },
            {
                text: "192.168.0.0/16",
                richtig: true
            }
        ],
        hinweis: "RFC 1918 definiert die drei privaten Blöcke 10/8, 172.16/12 und 192.168/16. Der Bereich 100.64.0.0/10 ist ein gesonderter gemeinsamer Adressraum für Provider.",
        lernfelder: ["lf03"],
        themen: ["private-ip-adressen", "ipv4"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz029",
        frage: "Ein PC (02:00:00:00:00:10) sucht einen Nachbarn im selben Subnetz. An welche Ethernet-Zieladresse geht seine erste ARP-Anfrage bei leerem Cache?",
        antworten: [
            {
                text: "02:00:00:00:00:01",
                richtig: false
            },
            {
                text: "02:00:00:00:00:10",
                richtig: false
            },
            {
                text: "00:00:00:00:00:00",
                richtig: false
            },
            {
                text: "ff:ff:ff:ff:ff:ff",
                richtig: true
            }
        ],
        hinweis: "Die Anfrage geht als Ethernet-Broadcast an alle Stationen der Broadcast-Domäne. Das noch unbekannte Hardwareziel im ARP-Inhalt ist ein anderes Feld als die Ziel-MAC des Frames.",
        lernfelder: ["lf03"],
        themen: ["arp"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz030",
        frage: "Eine Inventarliste markiert alle vier Einträge als privat nach RFC 1918. Welche Adresse ist falsch markiert?",
        antworten: [
            {
                text: "192.169.10.4",
                richtig: true
            },
            {
                text: "10.255.10.4",
                richtig: false
            },
            {
                text: "172.31.10.4",
                richtig: false
            },
            {
                text: "192.168.10.4",
                richtig: false
            }
        ],
        hinweis: "Der private Block 192.168.0.0/16 endet bei 192.168.255.255. Die anderen Adressen liegen in den privaten Bereichen 10/8, 172.16/12 und 192.168/16.",
        lernfelder: ["lf03"],
        themen: ["private-ip-adressen", "ipv4"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz031",
        frage: "Ein Client ruft http://intranet.example ohne Portangabe und ohne Proxy auf. Welcher TCP-Zielport ist dafür der Standard?",
        antworten: [
            {
                text: "8080",
                richtig: false
            },
            {
                text: "443",
                richtig: false
            },
            {
                text: "80",
                richtig: true
            },
            {
                text: "8000",
                richtig: false
            }
        ],
        hinweis: "Für HTTP gilt standardmäßig Port 80. Alternative Ports wie 8080 oder 8000 müssen beim direkten Aufruf ausdrücklich angegeben werden. HTTPS nutzt üblicherweise 443.",
        lernfelder: ["lf03", "lf09"],
        themen: ["ports-protokolle"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz032",
        frage: "Welche Zuordnungen von Dienst und Standardport stimmen?",
        antworten: [
            {
                text: "DNS – UDP 67",
                richtig: false
            },
            {
                text: "SSH – TCP 22",
                richtig: true
            },
            {
                text: "HTTPS – TCP 8443",
                richtig: false
            },
            {
                text: "HTTP – TCP 80",
                richtig: true
            }
        ],
        hinweis: "SSH verwendet standardmäßig TCP 22 und HTTP TCP 80. DNS-Anfragen gehen üblicherweise an Port 53, DHCPv4-Server nutzen UDP 67. 8443 ist eine verbreitete Alternative zum HTTPS-Standardport 443.",
        lernfelder: ["lf03", "lf09"],
        themen: ["ports-protokolle"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz033",
        frage: "Ein Router führt bei einem ausgehenden IPv4-Paket reines Quell-NAT ohne Portübersetzung durch. Welches Feld wird dabei übersetzt?",
        antworten: [
            {
                text: "Die IPv4-Quelladresse",
                richtig: true
            },
            {
                text: "Der TCP-Quellport",
                richtig: false
            },
            {
                text: "Die IPv4-Zieladresse",
                richtig: false
            },
            {
                text: "Der TCP-Zielport",
                richtig: false
            }
        ],
        hinweis: "Quell-NAT ersetzt die Absenderadresse im IP-Kopf. Die Portnummern bleiben bei dieser Form erhalten. Ziel-NAT würde stattdessen die Empfängeradresse ändern.",
        lernfelder: ["lf03", "lf09"],
        themen: ["nat"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz034",
        frage: "Zwei PCs verbinden sich vom gleichen TCP-Quellport aus mit demselben Server auf Port 443. Wie trennt PAT die Verbindungen bei nur einer öffentlichen IP?",
        antworten: [
            {
                text: "Durch verschiedene externe Zielports",
                richtig: false
            },
            {
                text: "Durch verschiedene externe Quellports",
                richtig: true
            },
            {
                text: "Durch verschiedene interne Zieladressen",
                richtig: false
            },
            {
                text: "Durch verschiedene externe Quelladressen",
                richtig: false
            }
        ],
        hinweis: "PAT bildet die beiden internen Verbindungen auf unterschiedliche äußere Quellports ab. Über diese Zuordnung gelangen die Antworten an den jeweiligen PC. Zieladresse und Serverport bleiben gleich.",
        lernfelder: ["lf03", "lf09"],
        themen: ["nat", "private-ip-adressen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz035",
        frage: "Welche Entscheidung trifft ein Router beim Weiterleiten eines IPv4-Pakets zwischen zwei Netzen?",
        antworten: [
            {
                text: "Welchem VLAN ein ungetaggter Frame am Access-Port angehört",
                richtig: false
            },
            {
                text: "An welchem Switch-Port die Quell-MAC gelernt wird",
                richtig: false
            },
            {
                text: "Welche IPv4-Adresse ein Client als Lease erhält",
                richtig: false
            },
            {
                text: "Über welchen nächsten Hop die Ziel-IP erreichbar ist",
                richtig: true
            }
        ],
        hinweis: "Ein Router vergleicht die Zieladresse mit seinen Routen und bestimmt dadurch Ausgangsschnittstelle und gegebenenfalls nächsten Hop. Die Zuordnung von MAC-Adressen zu Ports ist Aufgabe des Switches.",
        lernfelder: ["lf03", "lf09"],
        themen: ["routing", "netzwerkkomponenten"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz036",
        frage: "Für das Ziel 10.20.5.70 sind vier Routen aktiv. Welche wählt ein IPv4-Router nach dem längsten passenden Präfix?",
        antworten: [
            {
                text: "10.20.0.0/16",
                richtig: false
            },
            {
                text: "10.20.5.0/24",
                richtig: false
            },
            {
                text: "10.20.5.64/26",
                richtig: true
            },
            {
                text: "10.20.5.96/27",
                richtig: false
            }
        ],
        hinweis: "Das /26-Netz umfasst .64 bis .127 und enthält .70. Die /27-Route ist länger, beginnt aber erst bei .96. Unter den passenden Routen ist /26 die spezifischste.",
        lernfelder: ["lf03", "lf09"],
        themen: ["routing"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz037",
        frage: "PC A liegt in VLAN 10, PC B in VLAN 20. Jedes VLAN hat ein eigenes IPv4-Subnetz. Welche Aussagen treffen zu?",
        antworten: [
            {
                text: "Beide PCs können am selben Switch angeschlossen sein.",
                richtig: true
            },
            {
                text: "Die VLANs bilden getrennte Broadcast-Domänen.",
                richtig: true
            },
            {
                text: "Für IP-Verkehr zwischen den Netzen ist Routing nötig.",
                richtig: true
            },
            {
                text: "Ein gemeinsamer Trunk übernimmt das IP-Routing.",
                richtig: false
            }
        ],
        hinweis: "VLANs trennen die Layer-2-Domänen auf gemeinsamer Hardware. Ein Trunk transportiert VLANs. Das Routing zwischen ihren IP-Netzen übernimmt ein Router oder ein Layer-3-Switch.",
        lernfelder: ["lf03", "lf09"],
        themen: ["vlan", "routing"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz038",
        frage: "Zwei Abteilungen nutzen denselben Switch. Was erreicht die Aufteilung ihrer Access-Ports auf zwei VLANs unmittelbar?",
        antworten: [
            {
                text: "Eine höhere Datenrate je Anschluss",
                richtig: false
            },
            {
                text: "Getrennte Broadcast-Domänen",
                richtig: true
            },
            {
                text: "Eine zusätzliche Route ins Nachbarnetz",
                richtig: false
            },
            {
                text: "Getrennte DHCP-Adressbereiche",
                richtig: false
            }
        ],
        hinweis: "Mit VLANs werden Layer-2-Broadcasts auf das jeweilige VLAN begrenzt. Passende DHCP-Bereiche und Routen müssen bei Bedarf zusätzlich eingerichtet werden.",
        lernfelder: ["lf03", "lf09"],
        themen: ["vlan"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz039",
        frage: "Ein PC sendet an einen Server in einem fremden IPv4-Netz. Es gibt keine speziellere Route. Welche Zieladressen trägt die Übertragung vom PC zum Standardgateway?",
        antworten: [
            {
                text: "MAC des Gateways und IP des Servers",
                richtig: true
            },
            {
                text: "MAC des Servers und IP des Gateways",
                richtig: false
            },
            {
                text: "MAC des Servers und IP des Servers",
                richtig: false
            },
            {
                text: "MAC des Gateways und IP des Gateways",
                richtig: false
            }
        ],
        hinweis: "Der erste Ethernet-Frame adressiert das Gateway als nächsten Hop. Das enthaltene IP-Paket bleibt an den entfernten Server adressiert.",
        lernfelder: ["lf03", "lf09"],
        themen: ["routing", "standardgateway"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz040",
        frage: "Eine DNS-Anfrage geht per UDP von 192.0.2.8:53012 an 192.0.2.53:53. Welche Felder trägt die direkte Antwort ohne NAT?",
        antworten: [
            {
                text: "UDP-Quellport 53",
                richtig: true
            },
            {
                text: "UDP-Quellport 53012",
                richtig: false
            },
            {
                text: "UDP-Zielport 53",
                richtig: false
            },
            {
                text: "UDP-Zielport 53012",
                richtig: true
            }
        ],
        hinweis: "In der Antwort wechseln die Endpunkte ihre Rollen. Der DNS-Server sendet von seinem Port 53 an den ursprünglichen Client-Port 53012.",
        lernfelder: ["lf03", "lf09"],
        themen: ["ports-protokolle", "tcp-ip-modell"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz041",
        frage: "Eine Anwendung liest Daten über eine aufgebaute TCP-Verbindung. In welcher Form stellt TCP die empfangenen Nutzdaten bereit?",
        antworten: [
            {
                text: "Als einzelne Nachrichten in Sendereihenfolge",
                richtig: false
            },
            {
                text: "Als geordneten Strom von Bytes",
                richtig: true
            },
            {
                text: "Als einzelne Datagramme in Ankunftsreihenfolge",
                richtig: false
            },
            {
                text: "Als Folge unveränderter IP-Pakete",
                richtig: false
            }
        ],
        hinweis: "TCP liefert die Bytes in der richtigen Reihenfolge. Gehen Daten verloren, kann der Sender sie erneut übertragen. Die Grenzen einzelner Schreibvorgänge bleiben für die Anwendung dabei nicht erhalten.",
        lernfelder: ["lf03"],
        themen: ["tcp-udp", "ports-protokolle"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz042",
        frage: "Eine Messstation verschickt Werte per UDP. Welche Eigenschaften bietet UDP selbst, ohne zusätzliche Logik der Anwendung?",
        antworten: [
            {
                text: "Der Empfänger bestätigt jedes Datagramm.",
                richtig: false
            },
            {
                text: "Der Empfänger ordnet die Werte nach Sendefolge.",
                richtig: false
            },
            {
                text: "Die Messstation kann ohne Verbindungsaufbau senden.",
                richtig: true
            },
            {
                text: "Die Grenzen einzelner Datagramme bleiben erhalten.",
                richtig: true
            }
        ],
        hinweis: "UDP überträgt einzelne Datagramme ohne vorherigen Verbindungsaufbau. Wer Empfangsbestätigungen oder eine Sortierung benötigt, muss diese zusätzlich vorsehen.",
        lernfelder: ["lf03"],
        themen: ["tcp-udp", "ports-protokolle"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz043",
        frage: "Ein Windows-PC führt ping -4 mit einer numerischen Zieladresse aus. Welches Protokoll transportiert die Echo-Anfrage?",
        antworten: [
            {
                text: "ARP",
                richtig: false
            },
            {
                text: "TCP",
                richtig: false
            },
            {
                text: "ICMP",
                richtig: true
            },
            {
                text: "UDP",
                richtig: false
            }
        ],
        hinweis: "ping -4 verwendet ICMP Echo Request und Echo Reply. ARP kann zuvor im lokalen Netz die MAC-Adresse des nächsten Hops ermitteln.",
        lernfelder: ["lf03"],
        themen: ["icmp", "netzwerkbefehle"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz044",
        frage: "Ein Router verwirft ein IPv4-Paket, weil dessen TTL beim Weiterleiten auf null sinkt. Welche ICMP-Meldung beschreibt diesen Fall?",
        antworten: [
            {
                text: "Destination Unreachable",
                richtig: false
            },
            {
                text: "Echo Reply",
                richtig: false
            },
            {
                text: "Redirect",
                richtig: false
            },
            {
                text: "Time Exceeded",
                richtig: true
            }
        ],
        hinweis: "Jeder Router verringert die TTL. Läuft sie unterwegs ab, passt Time Exceeded. Destination Unreachable kennzeichnet dagegen etwa ein unerreichbares Netz oder einen unerreichbaren Port.",
        lernfelder: ["lf03"],
        themen: ["icmp"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz045",
        frage: "Welche Zuordnungen zwischen Übertragungsart und Empfängern stimmen im Ethernet-LAN?",
        antworten: [
            {
                text: "Unicast – eine einzelne Zielschnittstelle",
                richtig: true
            },
            {
                text: "Multicast – die Mitglieder einer adressierten Gruppe",
                richtig: true
            },
            {
                text: "Broadcast – die Mitglieder einer ausgewählten Gruppe",
                richtig: false
            },
            {
                text: "Unicast – alle Schnittstellen eines VLANs",
                richtig: false
            }
        ],
        hinweis: "Ein Unicast hat ein einzelnes Ziel, ein Multicast richtet sich an eine Gruppe. Ein Broadcast ist an alle Teilnehmer der Broadcast-Domäne gerichtet.",
        lernfelder: ["lf03"],
        themen: ["unicast-broadcast-multicast"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz046",
        frage: "An Port 3 in VLAN 20 empfängt ein Switch einen Frame von MAC A an MAC B. B ist an Port 7 bekannt. Welchen Eintrag lernt der Switch aus dem Empfang?",
        antworten: [
            {
                text: "MAC A an Port 3 in VLAN 20",
                richtig: true
            },
            {
                text: "MAC B an Port 3 in VLAN 20",
                richtig: false
            },
            {
                text: "MAC A an Port 7 in VLAN 20",
                richtig: false
            },
            {
                text: "MAC B an Port 7 in VLAN 20",
                richtig: false
            }
        ],
        hinweis: "Der Switch lernt die Quell-MAC A am Eingangsport 3 im jeweiligen VLAN. Den bereits bekannten Eintrag für B an Port 7 nutzt er für die Weiterleitung.",
        lernfelder: ["lf03"],
        themen: ["switching", "mac-adressen", "netzwerkkomponenten"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz047",
        frage: "Ein Switch empfängt in VLAN 10 einen Unicast-Frame an eine unbekannte Ziel-MAC. Wie behandelt er ihn beim üblichen Switching ohne zusätzliche Filter?",
        antworten: [
            {
                text: "Er sendet ihn an den Port des Standardgateways.",
                richtig: false
            },
            {
                text: "Er flutet ihn über die übrigen Ports im VLAN.",
                richtig: true
            },
            {
                text: "Er puffert ihn bis zur nächsten ARP-Antwort.",
                richtig: false
            },
            {
                text: "Er leitet ihn über die aktiven Ports aller VLANs weiter.",
                richtig: false
            }
        ],
        hinweis: "Bei einem unbekannten Unicast verteilt der Switch den Frame über die anderen zur Weiterleitung freigegebenen Ports desselben VLANs. Der Eingangsport bleibt ausgenommen.",
        lernfelder: ["lf03"],
        themen: ["switching", "mac-adressen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz048",
        frage: "Welche Kurzschreibweise gibt die IPv6-Adresse 2001:0db8:0000:0000:0000:0000:0010:0001 korrekt wieder?",
        antworten: [
            {
                text: "2001:db8::1:1",
                richtig: false
            },
            {
                text: "2001:db8::10:1",
                richtig: true
            },
            {
                text: "2001:db8::10:0:1",
                richtig: false
            },
            {
                text: "2001:db8:10::1",
                richtig: false
            }
        ],
        hinweis: "Führende Nullen einer Gruppe dürfen entfallen. Aus 0010 wird daher 10, aus 0001 wird 1. Die vier zusammenhängenden Nullgruppen in der Mitte lassen sich als „::“ schreiben.",
        lernfelder: ["lf03"],
        themen: ["ipv6", "ipv6-vertiefung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "netz049",
        frage: "Welche dieser IPv6-Adressen ist eine Link-Local-Unicast-Adresse?",
        antworten: [
            {
                text: "fd80::25",
                richtig: false
            },
            {
                text: "ff02::25",
                richtig: false
            },
            {
                text: "fe80::25",
                richtig: true
            },
            {
                text: "2001:db8::25",
                richtig: false
            }
        ],
        hinweis: "fe80::25 liegt im Link-Local-Bereich fe80::/10. fd80::25 ist eine Unique-Local-Adresse. ff02::25 ist Multicast mit Link-Reichweite, 2001:db8::25 eine Dokumentationsadresse.",
        lernfelder: ["lf03"],
        themen: ["ipv6", "ipv6-vertiefung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz050",
        frage: "Ein Router verbindet zwei IPv6-Netze. Welche Aussagen zu Adresstypen und Reichweite stimmen?",
        antworten: [
            {
                text: "Bei einem /64-Präfix besteht die Adresse aus vier 16-Bit-Gruppen.",
                richtig: false
            },
            {
                text: "Ein Paket an fe80::25 bleibt auf dem lokalen Netzwerkabschnitt.",
                richtig: true
            },
            {
                text: "Mehrere Empfänger einer Gruppe lassen sich per Multicast erreichen.",
                richtig: true
            },
            {
                text: "Für alle Knoten auf einem Link gibt es eine IPv6-Broadcast-Adresse.",
                richtig: false
            }
        ],
        hinweis: "IPv6-Adressen haben 128 Bit, auch mit einem /64-Präfix. Link-Local bleibt auf dem jeweiligen Link. Für Gruppen gibt es Multicast. Einen Broadcast wie bei IPv4 gibt es nicht.",
        lernfelder: ["lf03"],
        themen: ["ipv6", "ipv6-vertiefung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz051",
        frage: "Ein kleines WLAN soll ein gemeinsames Kennwort verwenden. Welche Profile ermöglichen das ohne zentralen Anmeldeserver?",
        antworten: [
            {
                text: "WPA2-Personal",
                richtig: true
            },
            {
                text: "WPA2-Enterprise",
                richtig: false
            },
            {
                text: "WPA3-Personal",
                richtig: true
            },
            {
                text: "WPA3-Enterprise",
                richtig: false
            }
        ],
        hinweis: "Die Personal-Profile verwenden ein gemeinsames WLAN-Kennwort. Die Enterprise-Profile nutzen 802.1X und EAP für die individuelle Anmeldung, etwa mit Zertifikaten.",
        lernfelder: ["lf03", "lf09", "lf11b"],
        themen: ["wlan", "wlan-sicherheit"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "netz052",
        frage: "Ein Zugangspunkt verwendet ausschließlich WPA3-Personal. Welches Verfahren dient der passwortbasierten Authentifizierung?",
        antworten: [
            {
                text: "EAP-TLS",
                richtig: false
            },
            {
                text: "PSK",
                richtig: false
            },
            {
                text: "OWE",
                richtig: false
            },
            {
                text: "SAE",
                richtig: true
            }
        ],
        hinweis: "WPA3-Personal verwendet SAE. WPA2-Personal nutzt klassisch PSK. EAP-TLS gehört zu den Enterprise-Verfahren. OWE verschlüsselt offene WLANs ohne gemeinsames Kennwort.",
        lernfelder: ["lf03", "lf09", "lf11b"],
        themen: ["wlan-sicherheit", "wlan"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz053",
        frage: "Zwei sternförmig verkabelte Etagen A und B teilen sich ein Subnetz. Der Router hängt an A. Die einzige Verbindung A–B fällt aus. Was erreicht ein PC an B noch per IP?",
        antworten: [
            {
                text: "Die übrigen PCs direkt am Switch B",
                richtig: true
            },
            {
                text: "Die PCs an B und den Router an A",
                richtig: false
            },
            {
                text: "Die PCs an A und die PCs an B",
                richtig: false
            },
            {
                text: "Den Router an A und die PCs am Switch A",
                richtig: false
            }
        ],
        hinweis: "Der Switch auf Etage B kann die eigenen PCs im selben Subnetz weiter verbinden. Alle Wege von B zu Etage A und zum dortigen Router sind durch die unterbrochene Leitung getrennt.",
        lernfelder: ["lf03"],
        themen: ["netzwerkgrundlagen", "netzwerktopologien"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "netz054",
        frage: "PC A (192.168.4.20/24) sendet an PC B (192.168.4.90/24) im selben Ethernet-VLAN. Beide nutzen 192.168.4.1 als Gateway. Welche Angaben gelten für den Datenversand?",
        antworten: [
            {
                text: "Die Ziel-MAC des Frames gehört zum Gateway.",
                richtig: false
            },
            {
                text: "Das IP-Paket ist an 192.168.4.90 adressiert.",
                richtig: true
            },
            {
                text: "Der Switch wählt den Port anhand der Ziel-IP.",
                richtig: false
            },
            {
                text: "Die Quell-MAC des Frames gehört zu PC A.",
                richtig: true
            }
        ],
        hinweis: "Beide PCs liegen im selben /24-Netz. A sendet den Frame von seiner eigenen MAC direkt an die MAC von B. Der Switch entscheidet anhand der Ziel-MAC, wohin er ihn weiterleitet.",
        lernfelder: ["lf03"],
        themen: ["netzwerkgrundlagen", "ethernet"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz055",
        frage: "Zwei Etagen haben je einen zentralen Switch für die Arbeitsplatzanschlüsse. Die Switches verbindet eine Glasfaser. Welche Angaben passen in den physischen Netzplan?",
        antworten: [
            {
                text: "Die PCs jeder Etage bilden mit ihrem Switch einen Stern.",
                richtig: true
            },
            {
                text: "Die beiden Switches bilden mit einer Verbindung einen Ring.",
                richtig: false
            },
            {
                text: "Die Glasfaser trennt die Etagen in zwei Broadcast-Domänen.",
                richtig: false
            },
            {
                text: "Die Verbindung zwischen den Etagen ist eine optische Strecke.",
                richtig: true
            }
        ],
        hinweis: "Die Einzelanschlüsse laufen sternförmig zusammen. Glasfaser ist ein optisches Medium. Eine einzelne Verbindung schließt keinen Ring. Die logische VLAN-Aufteilung ergibt sich nicht aus dem Kabeltyp.",
        lernfelder: ["lf03"],
        themen: ["netzwerktopologien", "uebertragungsmedien"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz056",
        frage: "Ein Multilayer-Switch verbindet VLANs und schaltet auch Frames innerhalb eines VLANs. Welcher OSI-Schicht gehört die Auswahl des Ausgangsports anhand der Ziel-MAC an?",
        antworten: [
            {
                text: "Schicht 1 – Bitübertragung",
                richtig: false
            },
            {
                text: "Schicht 2 – Sicherung",
                richtig: true
            },
            {
                text: "Schicht 3 – Vermittlung",
                richtig: false
            },
            {
                text: "Schicht 4 – Transport",
                richtig: false
            }
        ],
        hinweis: "Entscheidend ist die gerade ausgeführte Funktion. MAC-basierte Weiterleitung gehört zu Schicht 2. Beim Routing zwischen VLANs arbeitet dasselbe Gerät auf Schicht 3.",
        lernfelder: ["lf03"],
        themen: ["osi-modell", "ethernet"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "netz057",
        frage: "Ein Broadcast kommt an Port 1 in VLAN 10 an. Access-Port 2 liegt in VLAN 10, Access-Port 3 in VLAN 20. Trunk 4 führt beide VLANs getaggt. Was trifft zu?",
        antworten: [
            {
                text: "Port 3 erhält eine Kopie mit der Kennung von VLAN 20.",
                richtig: false
            },
            {
                text: "Port 2 erhält den Frame ungetaggt als Access-Port.",
                richtig: true
            },
            {
                text: "Port 4 führt den Frame mit der Kennung von VLAN 10.",
                richtig: true
            },
            {
                text: "Die Verteilung des Frames erfolgt auf OSI-Schicht 2.",
                richtig: true
            }
        ],
        hinweis: "Der Switch verteilt den Broadcast innerhalb von VLAN 10. Der Access-Port sendet ungetaggt, der Trunk kennzeichnet VLAN 10. Der Port von VLAN 20 bleibt außen vor.",
        lernfelder: ["lf03"],
        themen: ["osi-modell", "unicast-broadcast-multicast"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "netz058",
        frage: "Zwei Module erfordern Singlemode-Fasern und LC-Stecker. Welcher dokumentierte Glasfaserweg passt an beiden Enden ohne Adapter oder Modultausch?",
        antworten: [
            {
                text: "OM3 mit LC an beiden Enden",
                richtig: false
            },
            {
                text: "OS2 mit SC an beiden Enden",
                richtig: false
            },
            {
                text: "OM4 mit SC an beiden Enden",
                richtig: false
            },
            {
                text: "OS2 mit LC an beiden Enden",
                richtig: true
            }
        ],
        hinweis: "Fasertyp und Steckverbinder müssen zusammenpassen. OS2 ist Singlemode, OM3 und OM4 sind Multimode. Ein SC-Stecker passt nicht direkt in eine LC-Buchse.",
        lernfelder: ["lf03"],
        themen: ["uebertragungsmedien", "netzwerkdokumentation"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "netz059",
        frage: "Ein Netzwerkplan soll erklären, warum ein lokaler Broadcast und ein Multicast-Datenstrom unterschiedliche Empfänger erreichen. Welche Einträge helfen bei dieser Unterscheidung?",
        antworten: [
            {
                text: "VLAN-Zuordnung der beteiligten Switch-Ports",
                richtig: true
            },
            {
                text: "Gruppenadresse des Multicast-Datenstroms",
                richtig: true
            },
            {
                text: "Mitgliedschaften der Empfänger in der Gruppe",
                richtig: true
            },
            {
                text: "DHCP-Lease-Dauer der einzelnen Empfänger",
                richtig: false
            }
        ],
        hinweis: "Die VLAN-Grenzen bestimmen die Reichweite des lokalen Broadcasts. Beim Multicast sind die Gruppe und ihre Mitglieder entscheidend. Die Gültigkeitsdauer einer DHCP-Lease beschreibt die Adressvergabe.",
        lernfelder: ["lf03"],
        themen: ["netzwerkdokumentation", "unicast-broadcast-multicast"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "netz060",
        frage: "Ein PC hat 192.168.20.130/26. Welche der folgenden Adressen wäre als direkt erreichbares Standardgateway im selben Subnetz nutzbar?",
        antworten: [
            {
                text: "192.168.20.128",
                richtig: false
            },
            {
                text: "192.168.20.129",
                richtig: true
            },
            {
                text: "192.168.20.191",
                richtig: false
            },
            {
                text: "192.168.20.192",
                richtig: false
            }
        ],
        hinweis: "Ein /26-Netz umfasst 64 Adressen. Die .130 liegt im Block von .128 bis .191. Netzadresse .128 und Broadcast .191 fallen weg, .192 beginnt das nächste Netz. Damit passt .129.",
        lernfelder: ["lf03"],
        themen: ["subnetting", "standardgateway"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "netz061",
        frage: "Der Server für portal.example ist per IP erreichbar. Als DNS-Server ist 192.0.2.53 vorgesehen. Was prüft unter Windows die DNS-Konfiguration oder die Namensauflösung?",
        antworten: [
            {
                text: "Mit ipconfig /all die eingetragenen DNS-Server prüfen.",
                richtig: true
            },
            {
                text: "Mit ping 192.0.2.53 die Antwort auf ICMP Echo prüfen.",
                richtig: false
            },
            {
                text: "Mit nslookup portal.example den Standard-DNS-Server befragen.",
                richtig: true
            },
            {
                text: "Mit nslookup portal.example 192.0.2.53 gezielt nachfragen.",
                richtig: true
            }
        ],
        hinweis: "Vergleiche den eingetragenen Resolver mit dem vorgesehenen Server und beide DNS-Antworten. Ein Ping an die IP prüft die ICMP-Erreichbarkeit. Er zeigt nicht, ob der DNS-Dienst eine Antwort liefert.",
        lernfelder: ["lf03"],
        themen: ["dns", "netzwerkbefehle"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "netz062",
        frage: "Um 10 Uhr hat Windows-PC A die Autokonfigurationsadresse 169.254.45.12/16. PC B im selben VLAN nutzt eine DHCP-Lease von 8 bis 16 Uhr. Welche Aussagen stimmen?",
        antworten: [
            {
                text: "Die Adresse von A gehört zum IPv4-Link-Local-Bereich.",
                richtig: true
            },
            {
                text: "B darf die noch gültige Lease bei einem Serverausfall weiter nutzen.",
                richtig: true
            },
            {
                text: "Die Lease von B belegt eine erfolgreiche DHCP-Anfrage um 10 Uhr.",
                richtig: false
            },
            {
                text: "A hat eine kurzfristige DHCP-Lease aus einem Ersatzbereich erhalten.",
                richtig: false
            }
        ],
        hinweis: "A hat sich eine Link-Local-Adresse gegeben. B darf seine Adresse bis zum Ablauf der Lease nutzen. Der Zustand um 8 Uhr sagt wenig über die Erreichbarkeit des DHCP-Servers um 10 Uhr aus.",
        lernfelder: ["lf03"],
        themen: ["apipa", "fehlersuche"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "netz063",
        frage: "Ein PC greift über einen NAT-Router auf einen externen Server zu. Welche Zuordnung ermittelt er per ARP bei leerem Cache vor dem ersten Datenframe?",
        antworten: [
            {
                text: "Externe Server-IP → MAC des Servers",
                richtig: false
            },
            {
                text: "Private Client-IP → öffentliche Router-IP",
                richtig: false
            },
            {
                text: "Externe Server-IP → MAC des Routerports",
                richtig: false
            },
            {
                text: "Lokale Router-IP → MAC des Routerports",
                richtig: true
            }
        ],
        hinweis: "ARP löst auf dem lokalen Link die Adresse des nächsten Hops auf. Die entfernte Server-IP bleibt Ziel des Pakets. Die Übersetzung der Client-Adresse erfolgt später am NAT-Router.",
        lernfelder: ["lf03"],
        themen: ["arp", "nat"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "netz064",
        frage: "Ein PC in VLAN 10 baut eine TCP-Verbindung ins IPv4-Netz von VLAN 20 auf. Ein Ping an dieselbe Server-IP bleibt ohne Antwort. Welche Aussagen passen dazu?",
        antworten: [
            {
                text: "Der Hin- und Rückweg funktioniert für diese TCP-Verbindung.",
                richtig: true
            },
            {
                text: "Für den TCP-Aufbau genügt hier eine Route in Hinrichtung.",
                richtig: false
            },
            {
                text: "Ein Filter kann ICMP Echo anders behandeln als den TCP-Verkehr.",
                richtig: true
            },
            {
                text: "Die Zeitüberschreitung belegt einen Paketverlust auf dem Rückweg.",
                richtig: false
            }
        ],
        hinweis: "Der erfolgreiche Verbindungsaufbau belegt einen funktionierenden Hin- und Rückweg für diesen TCP-Verkehr. ICMP kann getrennt gefiltert werden. Der fehlende Echo Reply allein belegt keinen Routingfehler.",
        lernfelder: ["lf03"],
        themen: ["vlan", "icmp"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "netz065",
        frage: "Ein Access Point überträgt „Team“ und „Gäste“ getaggt in VLAN 10 und 20. Gäste dürfen ins Internet, aber nicht ins Teamnetz. Welche Einstellungen passen?",
        antworten: [
            {
                text: "Das Gäste-VLAN am Switch-Port ungetaggt ausgeben.",
                richtig: false
            },
            {
                text: "Am Router beide Netze ohne Zugriffsfilter verbinden.",
                richtig: false
            },
            {
                text: "Am Switch-Port VLAN 10 und 20 getaggt zulassen.",
                richtig: true
            },
            {
                text: "Am Router Gästezugriffe auf das Teamnetz sperren.",
                richtig: true
            }
        ],
        hinweis: "Der Uplink muss die Tags beider VLANs erhalten. Getrennte VLANs begrenzen Broadcasts. Beim Routing zwischen den Netzen muss eine Zugriffsregel den Gästeverkehr ins Teamnetz unterbinden.",
        lernfelder: ["lf03"],
        themen: ["switching", "wlan-sicherheit"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    }
];
