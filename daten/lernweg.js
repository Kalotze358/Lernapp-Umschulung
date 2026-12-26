// Die Positionen entsprechen der Modulmatrix. Der Lernstand bleibt an ID und Version gebunden.
const lernpfad = {
    kapitel: [
        {nr: 1, kurz: "Arbeitsplatz", titel: "Start und Arbeitsplatz"},
        {nr: 2, kurz: "Beschaffung", titel: "Beratung und Beschaffung"},
        {nr: 3, kurz: "Netzwerke", titel: "Netzwerke verstehen und Fehler eingrenzen", abschluss:"netz-abschluss",
            zusatz:"fall-netz"},
        {nr: 4, kurz: "Code und Service", titel: "Programmabläufe und Serviceprozesse", abschluss:"service-abschluss"},
        {nr: 5, kurz: "Systembetrieb", titel: "Systembetrieb und Datenschutz", abschluss:"betrieb-nachweis",
            abschlussName:"Betriebsnachweis", zusatz:"betrieb-faelle"},
        {nr: 6, kurz: "Datenbanken", titel: "Datenbanken und SQL", abschluss:"db-abschluss"},
        {nr: 7, kurz: "Wirtschaft", titel: "Wirtschaft und Finanzierung", abschluss:"wirtschaft-abschluss",
            zusatz:"fall-arbeitswelt"},
        {nr: 8, kurz: "FiSi-Projekt", titel: "Das FiSi-Projekt", abschluss:"projekt-abschluss",
            zusatz:"fall-projekt"},
        {nr: 9, kurz: "Office", titel: "Werkzeugkasten Office", abschluss:"office-abschluss"}
    ],
    faelle: [
        {ziel:"weg-fall", links:"fall-links", module:["PC_02", "WISO_03", "SEC_01", "NET_05"]},
        {ziel:"fall-inventar", links:"inventar-links", module:["PRG_01", "PRG_02", "NET_07", "DB_07"]},
        {ziel:"fall-dienst", links:"dienst-links", module:["NET_05", "NET_06", "PRO_04"]},
        {ziel:"fall-projekt", kapitel:8, links:"projekt-links", module:["PRO_01","PRO_02","PRO_05","PRO_06"]},
        {ziel:"fall-rechte", kapitel:5, links:"rechte-links", module:["NET_07","NET_05","SEC_01"]},
        {ziel:"fall-speicher", kapitel:5, links:"speicher-links", module:["REC_01","SEC_02","NET_07"]},
        {ziel:"fall-netz", kapitel:3, links:"diagnose-links", module:["NET_03","NET_01","NET_05","NET_06"]},
        {ziel:"fall-arbeitswelt", kapitel:7, links:"arbeitswelt-links", module:["WISO_01","WISO_05","WISO_06"]}
    ],
    grundlagen: {},
    module: [
        ...arbeitsplatzModule,
        {
            id: "NET_02", version: "v01", position: 18, kapitel: 3, titel: "OSI und TCP/IP",
            niveau: "Einstieg", minuten: 30, vorwissen: ["PC_01"],
            bezug: ["AP2 · Netzwerke", "AP1 · Arbeitsplatz"],
            ziel: "Ordne eine Störung der passenden Netzwerkschicht zu und begründe deinen Verdacht.",
            quelle: { material: "M2260", paket: "M2338", aufgabe: "A11", seite: 4 },
            themen: [["lf03", "osi-modell"], ["lf03", "tcp-ip-modell"], ["lf03", "fehlersuche"]],
            vertiefung: { id: "osi-modell", kapitel: "osi-lueckentest", titel: "OSI-Lückentest" },
            fragen: ["netz056", "netz023", "netz021"],
            lektion: [
                "Verfolge eine Anfrage vom PC zum Webserver. Der Link zeigt die physische Verbindung an (OSI 1). Im lokalen Netz leitet ein Switch Ethernet-Frames anhand von MAC-Adressen weiter (OSI 2). IP übernimmt die Adressierung über Netzgrenzen hinweg (OSI 3).",
                "Auf der Transportschicht arbeiten TCP und UDP mit Ports (OSI 4). Bei HTTPS über TCP baut der Browser gewöhnlich eine Verbindung zu Port 443 auf. Dann folgen die TLS-Aushandlung und der HTTP-Austausch. Das TCP/IP-Modell fasst die oberen OSI-Schichten 5 bis 7 zur Anwendungsschicht zusammen."
            ],
            karte: {
                frage: "Was unterscheidet eine IP-Adresse von einem Port?",
                antwort: "Die IP-Adresse adressiert eine Schnittstelle im Netz. Ein Port unterscheidet Endpunkte innerhalb von TCP oder UDP. So kann derselbe Server mehrere Dienste anbieten."
            },
            offen: {
                frage: "Die Link-LED am PC leuchtet. Ist damit bewiesen, dass du das Intranet öffnen kannst? Begründe deine Antwort.",
                antwort: "Die LED zeigt nur einen aktiven Link zur Gegenstelle. Ob der Name aufgelöst wird, IP-Pakete den Server erreichen und der Webdienst antwortet, ist noch offen."
            },
            praxis: {
                titel: "Der Webserver antwortet nur auf Ping",
                frage: "Der Webname zeigt auf die richtige IP. Ein Ping dorthin klappt, HTTPS über TCP scheitert. Beschreibe für zwei verschiedene Ebenen je eine Ursache und eine passende Gegenprobe.",
                antwort: "Transport (OSI 4) – Ein Filter könnte TCP-Port 443 blockieren. Prüfe den TCP-Verbindungsaufbau zu diesem Port. Gelingt er, spricht das gegen eine vollständige Sperre.\n\nAnwendung (TCP/IP) – Ein abgelaufenes Zertifikat kann den TLS-Aufbau verhindern. Prüfe die Zertifikatsmeldung und das Gültigkeitsdatum bei korrekter Systemzeit. Ein erfolgreicher Ping belegt nur, dass ICMP-Antworten zurückkommen.",
                kriterium: "Du kannst für beide Ebenen erklären, welches Testergebnis deinen Verdacht stützt oder entkräftet."
            }
        },
        {
            id: "NET_03", version: "v01", position: 19, kapitel: 3, titel: "Topologien und Netzwerkgeräte",
            niveau: "Anwendung", minuten: 45, vorwissen: ["NET_02"],
            bezug: ["AP2 · Netzwerke"],
            ziel: "Verfolge einen Frame am Switch und erkläre, wann ein Paket über das Gateway geht.",
            quelle: { material: "M2264", paket: "M2339", aufgabe: "A4", seite: 2 },
            themen: [["lf03", "netzwerktopologien"], ["lf03", "netzwerkkomponenten"], ["lf03", "switching"],
                ["lf03", "routing"], ["lf09", "vlan"]],
            fragen: ["netz046", "lf09q006", "netz039"],
            lektion: [
                "Im Schulungsraum hat jeder PC eine eigene Leitung zum zentralen Switch. Das ist eine physische Sterntopologie. Auf demselben Switch können mehrere logisch getrennte Netze liegen. Dafür weist du die Anschlüsse unterschiedlichen VLANs zu.",
                "Stell dir zunächst drei PCs im selben VLAN vor. Die MAC-Tabelle ist leer. A sendet von Port 1 an B. Der Switch lernt die Quelladresse von A an Port 1. Weil er das Ziel B noch nicht kennt, gibt er den Frame an die anderen aktiven Ports dieses VLANs weiter. Antwortet B an Port 2, lernt der Switch auch B und leitet die Antwort gezielt an Port 1.",
                "Ein Access-Port gehört im Beispiel zu einem VLAN. Ein Trunk transportiert mehrere VLANs über eine Leitung. Soll ein Paket in ein anderes IP-Netz, übernimmt ein Router oder ein Layer-3-Switch das Routing. Ob der Verkehr erlaubt ist, entscheiden die eingerichteten Regeln."
            ],
            karte: {
                frage: "Was lernt ein Switch beim Empfang eines Ethernet-Frames?",
                antwort: "Er merkt sich, über welchen Eingangsport die Quell-MAC-Adresse im jeweiligen VLAN erreichbar ist. Für die Weiterleitung schaut er anschließend die Ziel-MAC-Adresse nach."
            },
            offen: {
                frage: "Zwei PCs hängen am selben Layer-2-Switch, aber in verschiedenen VLANs und IP-Netzen. Reicht die gemeinsame Verkabelung für die Kommunikation?",
                antwort: "Nein. Der Absender nutzt für das fremde Netz im Beispiel sein Standardgateway. Eine Routingfunktion muss beide Netze verbinden und die Regeln müssen den gewünschten Verkehr zulassen."
            },
            praxis: {
                titel: "Zwei Lerngruppen an einem Switch",
                frage: "A und B gehören in VLAN 10, C und D in VLAN 20. Jedes VLAN hat ein eigenes IP-Netz. Ordne den fünf Switchports ihre Aufgaben zu. Vergleiche dann den Weg von A zu B mit dem Weg von A zu C. Alle Adressen sind bekannt und beide Verbindungen erlaubt.",
                uebung: "paketweg",
                antwort: "Port 1 und 2 sind Access-Ports für VLAN 10, Port 3 und 4 für VLAN 20. Port 5 führt als Trunk mit beiden VLANs zum Router. Der Router hat je VLAN eine Gateway-Adresse.\n\nA zu B – Der Switch leitet den Frame von Port 1 an Port 2 weiter.\n\nA zu C – A adressiert den ersten Frame an die MAC-Adresse seines Gateways. Er gelangt über Port 5 im VLAN 10 zum Router. Der Router sendet das Paket in einem neuen Frame über denselben Trunk im VLAN 20 zurück. Der Switch liefert ihn an Port 3 aus. Die Ziel-IP bleibt die von C.",
                kriterium: "Du kannst jedem Port eine Rolle geben und erklären, warum sich beim Routing die MAC-Adressen des Frames ändern."
            }
        },
        {
            id: "NET_01", version: "v01", position: 20, kapitel: 3, titel: "IPv4 und Subnetting",
            niveau: "Anwendung", minuten: 45, vorwissen: ["NET_02", "REC_01"],
            bezug: ["AP2 · Netzwerke", "AP1 · Arbeitsplatz"],
            ziel: "Wähle für eine vorgegebene Gerätezahl das kleinste passende IPv4-Teilnetz.",
            quelle: { material: "M2256", paket: "M2336", aufgabe: "A6", seite: 2 },
            themen: [["lf03", "ipv4"], ["lf03", "subnetting"], ["lf09", "ipv4"], ["lf09", "subnetting"]],
            vertiefung: { id: "subnetting", kapitel: "rechner", titel: "Subnetzrechner" },
            fragen: ["lf09q001", "lf09q002", "netz060"],
            lektion: [
                "Eine IPv4-Adresse hat 32 Bits. Das Präfix gibt die Zahl der Netzbits an. Bei /28 bleiben vier Hostbits. Daraus ergeben sich 2⁴ = 16 Adressen. In einem gewöhnlichen LAN sind die erste als Netzadresse und die letzte als Broadcast reserviert. Es bleiben 14 nutzbare Adressen.",
                "Die Blockgröße verrät dir den Anfang des nächsten Netzes. Bei /28 beginnt der erste Block im letzten Oktett bei 0, der zweite bei 16, der dritte bei 32. Das Gateway braucht ebenfalls eine nutzbare Adresse im eigenen Teilnetz."
            ],
            karte: {
                frage: "Wie viele Adressen hat ein /27-Netz insgesamt?",
                antwort: "32 − 27 = 5 Hostbits. 2⁵ ergibt 32 Adressen. Im üblichen LAN bleiben davon 30 für Hosts."
            },
            offen: {
                frage: "Du planst ein LAN für 40 PCs, fünf weitere Geräte und ein Gateway. Welches kleinste Teilnetz reicht aus? Begründe die Präfixlänge.",
                antwort: "Du brauchst 46 nutzbare Adressen. /27 bietet nur 30. Mit sechs Hostbits bekommst du 2⁶ − 2 = 62 nutzbare Adressen. Damit ist /26 das kleinste passende Netz."
            },
            praxis: {
                titel: "Adressplan für einen Schulungsraum",
                frage: "Plane für die 45 Geräte und das Gateway den ersten passenden Block aus 192.0.2.0/24. Notiere Netz, Maske, Hostbereich, Broadcast und Reserve. Prüfe deine Rechnung mit dem Subnetzrechner.",
                antwort: "Die Blockgröße beträgt 64. Der nächste Block beginnt bei 192.0.2.64. Du kannst 192.0.2.1 als Gateway vergeben. Von 62 nutzbaren Adressen bleiben nach der Vergabe von 46 noch 16 frei.",
                rechnung: { ip: "192.0.2.1", praefix: 26 },
                kriterium: "Du kannst die Grenzen des ersten Blocks und die 16 freien Adressen mit deiner Rechnung belegen."
            }
        },
        {
            id: "NET_04", version: "v01", position: 21, kapitel: 3, titel: "IPv6",
            niveau: "Anwendung", minuten: 45, vorwissen: ["NET_01"],
            bezug: ["AP2 · Netzwerke"],
            ziel: "Schreibe IPv6-Adressen eindeutig und zerlege ein zugewiesenes Präfix in /64-Netze.",
            quelle: { material: "M2268", paket: "M2340", aufgabe: "A7", seite: 3 },
            themen: [["lf03", "ipv6"], ["lf03", "ipv6-vertiefung"]],
            referenzen: [["abkuerzungen", "ipv6"]],
            fragen: ["netz048", "netz049", "netz050"],
            lektion: [
                "Eine IPv6-Adresse besteht aus acht Gruppen mit je 16 Bit. Jede Hexadezimalstelle steht für vier Bit. Nach 9 folgen a bis f. Die Adresse 2001:0db8:0000:0000:0000:0000:0000:003a lässt sich als 2001:db8::3a schreiben.",
                "Lass führende Nullen je Gruppe weg. In der empfohlenen Kurzform ersetzt du die längste Folge aus mindestens zwei Nullgruppen durch ::. Bei Gleichstand nimmst du die erste Folge. Das Doppelzeichen darf nur einmal vorkommen. Eine Adresse wie fe80::1 gilt nur auf dem lokalen Verbindungsabschnitt. IPv6 nutzt unter anderem Multicast statt eines klassischen Broadcasts.",
                "Bei /64 stehen die ersten vier Gruppen für das Netz. Für die Anzahl der /64-Teilnetze zählst du die zusätzlichen Netzbits. Von /62 auf /64 sind es zwei. Damit entstehen 2² = 4 Netze. Für diese Rechnung ziehst du keine Adressen ab."
            ],
            karte: {
                frage: "Wie lang ist eine IPv6-Adresse und wie viel davon umfasst ein /64-Präfix?",
                antwort: "Die Adresse hat 128 Bit. Das Präfix legt die ersten 64 Bit fest, also vier vollständige Gruppen."
            },
            offen: {
                frage: "Gehören 2001:db8:1200:1::10 und 2001:db8:1200:2::10 bei /64 zum selben Teilnetz? Begründe deine Antwort.",
                antwort: "Nein. Die vierte Gruppe ist Teil des Präfixes und unterscheidet sich. Die beiden Netze sind 2001:db8:1200:1::/64 und 2001:db8:1200:2::/64."
            },
            praxis: {
                titel: "IPv6-Netze für Schulungsräume",
                frage: "Teile 2001:db8:1:20::/60 in /64-Netze. Bestimme Anzahl, erstes und letztes Netz. Begründe im Textfeld, welche Stelle der Adresse variieren darf. Übe danach mit den beiden größeren Präfixblöcken aus dem Aufgabenblatt.",
                uebung: "ipv6",
                antwort: "Bei /60 sind die ersten drei Gruppen und die ersten drei Hexadezimalstellen der vierten Gruppe fest. Ausgeschrieben lautet diese Gruppe 0020. Nur die letzte Stelle läuft von 0 bis f. Das ergibt 2⁴ = 16 Netze.\n\nErstes Netz – 2001:db8:1:20::/64\nLetztes Netz – 2001:db8:1:2f::/64\nDas Netz mit der vierten Gruppe 30 gehört bereits zum nächsten /60-Block.",
                kriterium: "Du kannst die Anzahl über die zusätzlichen Netzbits berechnen und beide Grenzen in Hexadezimaldarstellung herleiten."
            }
        },
        {
            id: "NET_05", version: "v01", position: 22, kapitel: 3, titel: "DHCP und DNS",
            niveau: "Anwendung", minuten: 45, vorwissen: ["NET_01", "NET_03"],
            bezug: ["AP2 · Netzwerke", "AP1 · Arbeitsplatz"],
            ziel: "Unterscheide Fehler bei der Netzwerkkonfiguration von Fehlern bei der Namensauflösung.",
            quelle: { material: "M2272", paket: "M2341", aufgabe: "A11", seite: 4 },
            themen: [["lf03", "dhcp"], ["lf03", "dns"], ["lf09", "dhcp"], ["lf09", "dns"]],
            referenzen: [["abkuerzungen", "dhcp"], ["abkuerzungen", "dns"]],
            fragen: ["lf09q009", "netz015", "netz061"],
            lektion: [
                "DHCP kann einem Client für eine bestimmte Zeit eine IPv4-Adresse zuweisen. Diese Zuweisung heißt Lease. Zusätzlich kann der Client die Netzmaske, das Standardgateway und die Adressen der DNS-Server erhalten.",
                "Ein DNS-Server beantwortet Anfragen zu Namen. Ein A-Eintrag ordnet einem Namen eine IPv4-Adresse zu. Fragt ein Client den falschen DNS-Server, kann die Auflösung interner Namen auch mit gültiger IP-Adresse scheitern."
            ],
            karte: {
                frage: "Welche vier Angaben kann ein Client über DHCPv4 bekommen?",
                antwort: "Zum Beispiel seine IPv4-Adresse, die Subnetzmaske, das Standardgateway und die Adresse des DNS-Servers."
            },
            offen: {
                frage: "Ein interner Server antwortet per IP. Sein vollständiger Name lässt sich nicht auflösen. Was prüfst du zuerst und warum?",
                antwort: "Ich kontrolliere den eingestellten DNS-Server und frage dort den vollständigen Namen ab. Beim Zugriff per IP wurde die Namensauflösung gar nicht benötigt."
            },
            praxis: {
                titel: "Helpdesk-Ticket zum Intranet",
                frage: "Ein PC bezieht seine Einstellungen per DHCP. Der Server 192.0.2.20 ist erreichbar, aber intranet.example lässt sich am PC nicht auflösen. Der interne DNS-Server ist 192.0.2.53. Formuliere zwei Ursachen und dokumentiere je einen Test mit dem erwarteten Ergebnis.",
                antwort: "DHCP – Die DNS-Option könnte falsch gesetzt sein. Vergleiche die wirksame Client-Konfiguration mit den DHCP-Optionen. Ist dort etwa ein externer DNS-Server statt 192.0.2.53 eingetragen, frage zum Vergleich direkt den internen Server. Er sollte 192.0.2.20 liefern.\n\nDNS – Der A-Eintrag könnte fehlen. Frage intranet.example direkt bei 192.0.2.53 ab. Meldet dieser, dass der Name unbekannt ist, prüfe die interne Zone. Bei einer Zeitüberschreitung prüfst du zuerst die Erreichbarkeit des DNS-Dienstes.",
                kriterium: "Dein Ticket trennt die DHCP-Option von der DNS-Antwort und nennt für beide eine überprüfbare Beobachtung."
            }
        },
        {
            id: "NET_06", version: "v01", position: 23, kapitel: 3, titel: "WLAN und Sicherheit",
            niveau: "Transfer", minuten: 60, vorwissen: ["NET_03", "NET_05", "SEC_01"],
            bezug: ["AP2 · Netzwerke", "AP1 · Arbeitsplatz"],
            ziel: "Plane getrennte WLANs für Schule und Gäste und prüfe an konkreten Verbindungen, ob die Regeln greifen.",
            quelle: { material: "M2276", paket: "M2342", aufgabe: "A10", seite: 4 },
            themen: [["lf03", "wlan"], ["lf03", "wlan-sicherheit"], ["lf09", "wlan-sicherheit"],
                ["lf11b", "netzsegmentierung"]],
            fragen: ["netz019", "lf11bq008", "lf09q025"],
            lektion: [
                "Ein Access Point verbindet WLAN-Geräte mit dem Netz. Er kann mehrere WLAN-Namen ausstrahlen. Eine SSID bezeichnet das Funknetz. Für den Schutz der Funkverbindung wählst du ein geeignetes Verfahren, etwa WPA3 bei kompatiblen Geräten.",
                "In der Übung führt die SSID Schule in VLAN 10 und die SSID Gast in VLAN 20. Der Switch transportiert beide VLANs getrennt. Jedes Netz erhält passende IP-Einstellungen. Die Firewall am Übergang legt fest, welche Dienste aus dem Gästenetz erreichbar sind. Bei parallelem IPv4- und IPv6-Betrieb muss die Trennung für beide gelten.",
                "Prüfe erlaubte und gesperrte Wege getrennt. Ein fehlgeschlagener Verbindungsversuch allein belegt die Sperre nicht. Der Dienst könnte ausgefallen sein. Vergleiche das Ergebnis mit einem erlaubten Zugriff auf denselben Dienst und dem passenden Eintrag im Firewall-Protokoll."
            ],
            karte: {
                frage: "Wofür steht SSID und was sagt sie über die Zugriffsrechte aus?",
                antwort: "Service Set Identifier bezeichnet den Namen eines WLANs. Aus dem Namen allein kannst du weder die Zuordnung zum IP-Netz noch die erlaubten Verbindungen ablesen."
            },
            offen: {
                frage: "Der Access Point zeigt „Schule“ und „Gast“ an. Sind die internen Server damit automatisch vor Zugriffen aus dem Gastnetz geschützt?",
                antwort: "Nein. Ich prüfe die Zuordnung beider SSIDs zu den vorgesehenen VLANs, die Weiterleitung am Switch und die Regeln am Netzübergang. Zwei unterschiedliche Namen können sogar in dasselbe Netz führen."
            },
            praxis: {
                titel: "Gastzugang für den Tag der offenen Tür",
                frage: "Gäste dürfen öffentliche Webseiten und den vorgesehenen Gäste-DNS nutzen. Interne Dienste bleiben gesperrt. Schulgeräte dürfen die Lernplattform im Schulnetz erreichen. Lege für die Testfälle das Soll fest. Beschreibe anschließend die Netzaufteilung, den festgestellten Fehler und eine Gegenprobe.",
                uebung: "wlan",
                antwort: "Die SSIDs Schule und Gast erhalten getrennte VLANs und IP-Netze. Aus dem Gästenetz sind der vorgesehene DNS-Dienst und der vereinbarte Webzugang freigegeben. Interne Server und die Verwaltung des Access Points sind gesperrt.\n\nDie interne Lernplattform antwortet im Beispiel auch dem Gastgerät. Ich prüfe zuerst dessen Netzzuordnung und dann die tatsächlich angewandte Firewall-Regel. Nach der Korrektur muss dieser Zugriff blockiert sein. Vom Schulgerät muss dieselbe Plattform weiterhin antworten. Ich dokumentiere den Kontrolltest, die Sperre und die zugehörigen Protokolle.",
                kriterium: "Du kannst eine erforderliche Freigabe und eine unerlaubte Verbindung belegen und zwischen einem ausgefallenen Dienst und einer wirksamen Sperre unterscheiden."
            }
        },
        ...serviceModule,
        ...betriebsModule,
        ...datenschutzModule,
        ...datenbankModule,
        ...wirtschaftModule,
        ...projektModule,
        ...projektAbschlussModule,
        ...officeModule,
        ...wordModule,
        ...officeAbschlussModule
    ]
};

// Lernfeld und Lernpfad verwenden für gemeinsame Fragen dieselbe Erklärung.
const lernwegHinweise = Object.fromEntries(alleFragen.map(f => [f.id, f.hinweis]));
