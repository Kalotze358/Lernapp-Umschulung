const lernfelder = [
    {
    id: "lf01",
    nummer: "LF 1",
    titel: "Das Unternehmen und die eigene Rolle im Betrieb beschreiben",
    kurzTitel: "Unternehmen & eigene Rolle",

    beschreibung:
        "In diesem Lernfeld geht es um den Aufbau und die Ziele von Unternehmen, die eigene Rolle im Betrieb sowie grundlegende wirtschaftliche, rechtliche und organisatorische Zusammenhänge.",

    themen: [
        {
            id: "unternehmensziele",
            titel: "Unternehmensziele",
            erklaerung:
                "Ein messbares Ziel benennt die Kennzahl, den Zielwert und den Zeitraum. Das Systemhaus will etwa in diesem Quartal mindestens 90 % der bestellten Arbeitsplätze pünktlich übergeben. Wirtschaftliche, soziale und ökologische Ziele können sich gegenseitig unterstützen oder in Konflikt geraten.",
            merksatz:
                "Welche Größe misst du, welcher Wert gilt als Erfolg und wann prüfst du ihn?"
        },
        {
            id: "aufbauorganisation",
            titel: "Aufbauorganisation",
            erklaerung:
                "Die Aufbauorganisation verteilt Aufgaben, Verantwortung und Entscheidungsbefugnisse auf Stellen und Abteilungen. Im Systemhaus kann die Technik den Aufwand einschätzen, während der Vertrieb verbindliche Preise zusagt.",
            merksatz:
                "Wer trägt die Verantwortung und wer darf entscheiden?"
        },
        {
            id: "ablauforganisation",
            titel: "Ablauforganisation",
            erklaerung:
                "Die Ablauforganisation regelt Reihenfolge, Dauer und Übergaben. Wenn zwei Teams gleichzeitig prüfen und der Versand auf beide warten muss, zählt für die Durchlaufzeit die längere Prüfung. Nacheinander ausgeführte Schritte addierst du.",
            merksatz:
                "Welche Schritte müssen abgeschlossen sein, bevor der nächste beginnen kann?"
        },
        {
            id: "rechtsformen",
            titel: "Rechtsformen von Unternehmen",
            erklaerung:
                "Bei einer GmbH mit 25.000 € Stammkapital und reiner Bargründung müssen in Deutschland vor der Anmeldung mindestens 12.500 € insgesamt und mindestens ein Viertel jedes Anteils eingezahlt sein. Bei der UG (haftungsbeschränkt) ist das festgelegte Kapital vorher vollständig in Geld einzuzahlen. Eine persönliche Bürgschaft kann eine zusätzliche Verpflichtung begründen.",
            merksatz:
                "Prüfe Stammkapital, tatsächliche Einzahlung, verfügbares Geld und persönliche Verpflichtungen getrennt."
        },
        {
            id: "interessengruppen",
            titel: "Interessengruppen eines Unternehmens",
            erklaerung:
                "Anspruchsgruppen (Stakeholder) beeinflussen den Auftrag oder sind von ihm betroffen. Zur internen Seite gehören etwa die Beschäftigten und die Geschäftsführung. Externe Gruppen wie die Schule und der Lieferant haben eigene Erwartungen an Termine und Verbindlichkeit.",
            merksatz:
                "Wessen Interesse steckt hinter einer Forderung und woran erkennt die Gruppe den Erfolg?"
        },
        {
            id: "wertschoepfung",
            titel: "Wertschöpfung und Geschäftsprozesse",
            erklaerung:
                "Das Systemhaus macht aus Komponenten und zugekauften Leistungen einsatzbereite Arbeitsplätze. Im vereinfachten Rechenmodell ergibt sich die Bruttowertschöpfung aus dem Produktionswert abzüglich der verbrauchten Vorleistungen. Die Arbeit der eigenen Beschäftigten trägt zur Wertschöpfung bei.",
            merksatz:
                "Welche Leistungen stammen von außen und welchen Wert schafft das Team selbst?"
        },
        {
            id: "eigene-rolle",
            titel: "Eigene Rolle im Betrieb",
            erklaerung:
                "Kläre zu Beginn des Praktikums deinen Aufgabenbereich, die Grenzen deiner Befugnisse und den Eskalationsweg. Wenn eine Entscheidung außerhalb deines Auftrags liegt, gib Befund, Auswirkung und Frist an die zuständige Person weiter. Halte die Übergabe im Ticket fest.",
            merksatz:
                "Was darfst du selbst erledigen, wer entscheidet und bis wann wird die Entscheidung gebraucht?"
        },
        {
            id: "kommunikation",
            titel: "Kommunikation im Unternehmen",
            erklaerung:
                "Trenne bestätigte Tatsachen von Vermutungen. Sage der Schule, was ausfällt, wie lange es voraussichtlich dauert und was sie vorbereiten kann. Bei einer Schichtübergabe braucht das Team zusätzlich den letzten Befund, eine verantwortliche Person und den nächsten Rückmeldetermin.",
            merksatz:
                "Eine Rückmeldung um zehn Uhr ist noch keine Zusage, dass der Fehler dann behoben ist."
        },
        {
            id: "nachhaltigkeit",
            titel: "Nachhaltigkeit",
            erklaerung:
                "Betrachte ökologische, soziale und wirtschaftliche Folgen zusammen. Beim Austausch von Schul-PCs zählen etwa Ressourcenverbrauch, Arbeitsbelastung und laufende Kosten. Prüfe vor dem Vergleich der Weiternutzung, welche Geräte noch ausreichend lange gepflegt werden.",
            merksatz:
                "Vergleiche Maßnahmen für denselben Bedarf und denselben Nutzungszeitraum."
        },
        {
            id: "qualitaet",
            titel: "Qualität und kontinuierliche Verbesserung",
            erklaerung:
                "Beim kontinuierlichen Verbesserungsprozess (KVP) plant das Team eine Änderung, erprobt sie, prüft das Ergebnis und passt das Vorgehen an. Diese vier Schritte bilden den PDCA-Zyklus. Sinkt die Fehlerquote von 8 % auf 3 %, sind das fünf Prozentpunkte oder 62,5 % weniger Fehler relativ zur ursprünglichen Quote.",
            merksatz:
                "Vergleiche das Ergebnis mit dem Zielwert und beachte, ob die Vorgabe für jeden Einzelfall gilt."
        },
        {
            id: "organigramm",
            titel: "Organigramm",
            erklaerung:
                "Ein Organigramm bildet Stellen und ihre Beziehungen ab. Folge der Berichtslinie zur direkt übergeordneten Stelle. Zwei Teams unter derselben Leitung sind einander im dargestellten Aufbau gleichgestellt. Die Koordination eines Projekts kann daneben anders geregelt sein.",
            merksatz:
                "Unterscheide die direkte Führungskraft von der fachlichen Ansprechperson im Projekt."
        },
        {
            id: "zielkonflikte",
            titel: "Zielkonflikte im Unternehmen",
            erklaerung:
                "Ein Zielkonflikt entsteht, wenn das Erreichen eines Ziels ein anderes erschwert. Bei einer gemeinsamen Lieferung spart das Team Fahrten, muss aber womöglich auf das letzte Gerät warten. Vergleiche die Auswirkungen jeder Variante anhand der vereinbarten Grenzen.",
            merksatz:
                "Welche Vorgabe wird bei einer Entscheidung eingehalten und welche gerät in Gefahr?"
        },
        {
            id: "geschaeftsprozesse",
            titel: "Geschäftsprozesse",
            erklaerung:
                "Ein Geschäftsprozess verbindet mehrere Tätigkeiten zu einem Ergebnis für eine Kundin oder einen Kunden. Lege den Auslöser, die benötigten Eingaben, die Übergaben und das gewünschte Ergebnis fest. Im Druckersupport kann ein bestätigter Testdruck den Prozess abschließen.",
            merksatz:
                "Was muss am Ende für die Schule funktionieren?"
        },
        {
            id: "rechte-pflichten",
            titel: "Rechte und Pflichten im Betrieb",
            erklaerung:
                "Bei einem Arbeitsvertrag in Deutschland schulden Beschäftigte die vereinbarte Arbeitsleistung und der Arbeitgeber die vereinbarte Vergütung (§ 611a BGB). Der Arbeitgeber muss für eine passende Sicherheitsunterweisung sorgen (§ 12 ArbSchG). Für ein Praktikum prüfst du die konkrete Vereinbarung und die Zuständigkeiten vor Ort.",
            merksatz:
                "Welche Pflicht folgt aus dem Arbeitsverhältnis und welche Aufgabe wurde dir im Betrieb übertragen?"
        }
    ]

    },
    {
    id: "lf02",
    nummer: "LF 2",
    titel: "Arbeitsplätze nach Kundenwunsch ausstatten",
    kurzTitel: "Arbeitsplätze & Clients",

    beschreibung:
        "In diesem Lernfeld geht es darum, die Anforderungen von Kunden an einen IT-Arbeitsplatz zu ermitteln und geeignete Hardware- und Softwarekomponenten auszuwählen, zu installieren und bereitzustellen. Dabei spielen auch Ergonomie, Wirtschaftlichkeit, Energieeffizienz und Lizenzierung eine Rolle.",

    themen: [
        {
            id: "kundenanforderungen",
            titel: "Kundenanforderungen ermitteln",
            erklaerung:
                "Beschreibe zuerst einen typischen Arbeitsablauf. Welche Programme laufen gleichzeitig, welche Geräte müssen angeschlossen werden und wie hoch ist das Budget? Halte verbindliche Muss-Kriterien getrennt von Wünschen fest. Bei einer Nutzwertanalyse bewertest du erst die Angebote, die alle Pflichtpunkte erfüllen.",
            merksatz:
                "Formuliere jede Anforderung so, dass du sie bei der Abnahme überprüfen kannst."
        },
        {
            id: "hardwarekomponenten",
            titel: "Hardwarekomponenten",
            erklaerung:
                "Zu einem Arbeitsplatz gehören verschiedene Hardwarekomponenten wie Prozessor, Arbeitsspeicher, Mainboard, Massenspeicher, Grafikeinheit und Netzteil. Die Komponenten müssen zum geplanten Einsatzzweck passen.",
            merksatz:
                "Die Hardware richtet sich nach der Aufgabe des Arbeitsplatzes."
        },
        {
            id: "prozessor",
            titel: "Prozessor und Rechenleistung",
            erklaerung:
                "Die CPU führt Befehle aus und berechnet Ergebnisse. Kernzahl, Takt, Architektur und benötigte Funktionen spielen zusammen. Ein Vergleich mit derselben Anwendung und denselben Daten zeigt, ob die Verarbeitung in der vorgegebenen Zeit gelingt.",
            merksatz:
                "Vergleiche Prozessoren mit der geplanten Arbeitslast."
        },
        {
            id: "arbeitsspeicher",
            titel: "Arbeitsspeicher",
            erklaerung:
                "Der RAM hält die Daten laufender Programme bereit. Wird der Platz knapp, kann häufiges Auslagern auf das Systemlaufwerk den Wechsel zwischen Programmen bremsen. Prüfe Auslastung und Auslagerungen gemeinsam. Vergleiche nach einer Änderung denselben Ablauf erneut.",
            merksatz:
                "Eine hohe RAM-Auslastung ist ein Hinweis. Eine Gegenprobe hilft, den Engpass zu bestätigen."
        },
        {
            id: "massenspeicher",
            titel: "Massenspeicher",
            erklaerung:
                "SSD und HDD behalten gespeicherte Daten ohne Strom. Eine HDD arbeitet mit rotierenden Scheiben und beweglichen Leseköpfen. Bei einer SSD entfallen diese Bewegungen. Für viele kleine Dateien ist die Zugriffszeit wichtig, für große Kopien auch die tatsächliche Datenrate.",
            merksatz:
                "Plane mit der nutzbaren Kapazität und dem erwarteten Datenzuwachs."
        },
        {
            id: "schnittstellen",
            titel: "Schnittstellen und Anschlüsse",
            erklaerung:
                "Schnittstellen wie USB, HDMI, DisplayPort und Ethernet verbinden Geräte. Eine RJ45-Buchse wird häufig für Ethernet über Kupfer genutzt. Bei USB-C hängt die Bildausgabe von den unterstützten Funktionen ab. Für ein Dock mit DisplayPort Alt Mode müssen Anschluss, Kabel und Dock zusammenpassen.",
            merksatz:
                "Prüfe bei zwei Monitoren die Auflösung und Bildwiederholrate im gleichzeitigen Betrieb."
        },
        {
            id: "peripherie",
            titel: "Peripheriegeräte",
            erklaerung:
                "Peripheriegeräte erweitern einen Arbeitsplatz. Dazu gehören beispielsweise Monitor, Tastatur, Maus, Drucker, Scanner, Headset und Webcam.",
            merksatz:
                "Peripherie ergänzt den Computer um Ein- und Ausgabegeräte."
        },
        {
            id: "betriebssysteme",
            titel: "Betriebssysteme",
            erklaerung:
                "Das Betriebssystem verwaltet die Hardware eines Computers und stellt Funktionen für Anwendungen und Benutzer bereit. Bei der Auswahl müssen Anforderungen, Kompatibilität und Einsatzgebiet berücksichtigt werden.",
            merksatz:
                "Das Betriebssystem verbindet Hardware, Anwendungen und Benutzer."
        },
        {
            id: "softwareauswahl",
            titel: "Software auswählen",
            erklaerung:
                "Die benötigte Software richtet sich nach den Aufgaben des Benutzers. Dabei müssen unter anderem Funktionsumfang, Systemanforderungen, Kompatibilität, Sicherheit und Kosten berücksichtigt werden.",
            merksatz:
                "Software muss zur Aufgabe und zur vorhandenen Umgebung passen."
        },
        {
            id: "softwarelizenzen",
            titel: "Software und Lizenzen",
            erklaerung:
                "Prüfe die Nutzungsrechte im konkreten Vertrag. Bei einer Gerätelizenz zählt im Übungsmodell jeder installierte PC. Eine Personenlizenz zählt jede berechtigte Person. Bei gleichzeitiger Nutzung ist die höchste parallele Belegung entscheidend. Halte die Zuordnung von Version, Installation und Lizenznachweis fest.",
            merksatz:
                "Die technische Installation und das eingeräumte Nutzungsrecht sind getrennte Prüfpunkte."
        },
        {
            id: "ergonomie",
            titel: "Ergonomie am Arbeitsplatz",
            erklaerung:
                "Stimme Sitz, Bildschirm und Eingabegeräte auf die Person und ihre Hauptaufgabe ab. Ein gut erreichbarer Mausbereich, unterstützte Füße und eine entspannte Kopfhaltung erleichtern die Arbeit. Prüfe zusammen mit der Person die Lesbarkeit, die Skalierung und mögliche Spiegelungen bei Tageslicht.",
            merksatz:
                "Lass die Person ihren typischen Arbeitsablauf am eingerichteten Platz ausprobieren."
        },
        {
            id: "energieeffizienz",
            titel: "Energieeffizienz",
            erklaerung:
                "Die mittlere Leistungsaufnahme in Watt geteilt durch 1.000 ergibt Kilowatt. Multipliziere sie mit den Betriebsstunden, um die Energie in Kilowattstunden zu berechnen. Für verschiedene Betriebszustände berechnest du die Teilverbräuche einzeln und addierst sie. Die Nennleistung des Netzteils ist kein Messwert.",
            merksatz:
                "Stromkosten = Energie in kWh × Preis je kWh."
        },
        {
            id: "wirtschaftlichkeit",
            titel: "Wirtschaftlichkeit und Beschaffung",
            erklaerung:
                "Vergleiche die Gesamtkosten über dieselbe Nutzungsdauer. Addiere Kaufpreis, Einrichtung, Energie, Wartung und Support, soweit sie zusätzlich anfallen. Bei einer Nutzwertanalyse multiplizierst du die Punkte je Kriterium mit dem zugehörigen Gewicht und addierst die Ergebnisse.",
            merksatz:
                "Prüfe bei jeder Kostenposition, ob sie einmalig, monatlich oder jährlich anfällt und ob sie schon enthalten ist."
        },
        {
            id: "installation-konfiguration",
            titel: "Installation und Konfiguration",
            erklaerung:
                "Nach der Auswahl werden Betriebssystem, Treiber und Anwendungen installiert und entsprechend den Anforderungen konfiguriert. Anschließend sollte die Funktionsfähigkeit des Arbeitsplatzes geprüft werden.",
            merksatz:
                "Installieren, konfigurieren, testen."
        },
        {
            id: "dokumentation-uebergabe",
            titel: "Dokumentation und Übergabe",
            erklaerung:
                "Dokumentiere Gerätekennung, Softwareversionen, Lizenzzuordnung und abweichende Einstellungen. Prüfe die vereinbarte Aufgabe mit dem vorgesehenen Benutzerkonto bis zum Ergebnis, etwa vom Scan bis zum Öffnen im Teamordner. Halte das Ergebnis fest und zeige der Person, wie sie ihre Einstellungen wiederherstellt.",
            merksatz:
                "Ein Abnahmeprotokoll nennt die Anforderung, den Test und das beobachtete Ergebnis."
        }
    ]
},
    {
        id: "lf03",
        nummer: "LF 3",
        titel: "Clients in Netzwerke einbinden",
        kurzTitel: "Clients & Netzwerke",

    beschreibung:
        "In diesem Lernfeld geht es um die Grundlagen von Netzwerken und darum, Clients in eine bestehende Netzwerkinfrastruktur einzubinden.",

    themen: [
    {
        id: "netzwerkgrundlagen",
        titel: "Netzwerkgrundlagen",

        erklaerung:
            "Ein Netzwerk verbindet mehrere Geräte miteinander, damit sie Daten austauschen und gemeinsame Ressourcen wie Dateien, Drucker oder Internetzugänge nutzen können.",

        merksatz:
            "Ein Netzwerk verbindet Geräte und ermöglicht Kommunikation."
    },

    {
        id: "netzwerktopologien",
        titel: "Netzwerktopologien",

        erklaerung:
            "Eine Netzwerktopologie beschreibt, wie Geräte und Verbindungen innerhalb eines Netzwerks angeordnet sind. Typische Beispiele sind Stern-, Bus-, Ring- und vermaschte Topologien.",

        merksatz:
            "Die Topologie beschreibt den Aufbau eines Netzwerks."
    },

    {
        id: "osi-modell",
        titel: "OSI-Modell",
        vertiefung: "osi-modell",

        erklaerung:
            "Das OSI-Modell beschreibt die Netzwerkkommunikation in sieben aufeinander aufbauenden Schichten. Jede Schicht übernimmt bestimmte Aufgaben.",

        merksatz:
            "Alle Deutschen Studenten Trinken Verschiedene Sorten Bier."
    },

    {
        id: "tcp-ip-modell",
        titel: "TCP/IP-Modell",

        erklaerung:
            "Das TCP/IP-Modell beschreibt die Kommunikation in IP-Netzwerken. Es fasst mehrere Aufgaben des OSI-Modells in weniger Schichten zusammen und bildet die Grundlage moderner Netzwerke.",

        merksatz:
            "TCP/IP ist das praktische Modell hinter der Kommunikation im Internet."
    },

    {
        id: "ethernet",
        titel: "Ethernet",

        erklaerung:
            "Ethernet ist eine weit verbreitete Technik zur Datenübertragung in lokalen Netzwerken. Geräte werden typischerweise über Netzwerkkabel und Switches miteinander verbunden.",

        merksatz:
            "Ethernet ist der Standard für viele kabelgebundene LANs."
    },

    {
        id: "mac-adressen",
        titel: "MAC-Adressen",

        erklaerung:
            "Eine MAC-Adresse dient zur Identifikation einer Netzwerkschnittstelle innerhalb eines lokalen Netzwerks. Sie arbeitet auf der Sicherungsschicht des OSI-Modells.",

        merksatz:
            "MAC-Adresse = Identifikation einer Netzwerkschnittstelle im lokalen Netz."
    },

    {
        id: "ipv4",
        titel: "IPv4",

        erklaerung:
            "IPv4-Adressen bestehen aus 32 Bit und werden normalerweise als vier Dezimalzahlen dargestellt, zum Beispiel 192.168.1.10.",

        merksatz:
            "IPv4 = 32 Bit = 4 Oktette."
    },

    {
        id: "ipv6",
        titel: "IPv6",

        erklaerung:
            "IPv6 verwendet 128 Bit lange Adressen und bietet dadurch einen wesentlich größeren Adressraum als IPv4. IPv6-Adressen werden hexadezimal dargestellt.",

        merksatz:
            "IPv6 = 128 Bit und deutlich mehr Adressen als IPv4."
    },

    {
        id: "subnetting",
        titel: "Subnetting",

        erklaerung:
            "Beim Subnetting wird ein IP-Netz in kleinere Teilnetze unterteilt. Dadurch können Adressbereiche effizient genutzt und Netzwerke logisch getrennt werden.",

        merksatz:
            "Subnetting teilt ein großes Netzwerk in kleinere Netze.",

        vertiefung: "subnetting"
    },

    {
        id: "dhcp",
        titel: "DHCP",

        erklaerung:
            "DHCP kann Clients automatisch mit Netzwerkinformationen wie IP-Adresse, Subnetzmaske, Gateway und DNS-Server versorgen.",

        merksatz:
            "DHCP verteilt die Netzwerkkonfiguration automatisch."
    },

    {
        id: "dns",
        titel: "DNS",

        erklaerung:
            "DNS übersetzt für Menschen lesbare Namen wie server.example in IP-Adressen. Dadurch müssen Benutzer sich nicht die zugehörigen IP-Adressen merken.",

        merksatz:
            "DNS macht aus Namen die passende IP-Adresse."
    },

    {
        id: "standardgateway",
        titel: "Standardgateway",

        erklaerung:
            "Das Standardgateway ist normalerweise ein Router. Ein Client sendet Daten dorthin, wenn das Ziel außerhalb des eigenen lokalen Netzes liegt.",

        merksatz:
            "Raus aus dem eigenen Netz? Dann geht es zum Gateway."
    },

    {
        id: "netzwerkkomponenten",
        titel: "Netzwerkkomponenten",

        erklaerung:
            "Zu typischen Netzwerkkomponenten gehören Switches, Router, Access Points, Firewalls und Netzwerkkarten. Jede Komponente übernimmt unterschiedliche Aufgaben.",

        merksatz:
            "Switch verbindet im LAN, Router verbindet unterschiedliche Netze."
    },

    {
        id: "uebertragungsmedien",
        titel: "Kupfer und Glasfaser",

        erklaerung:
            "Netzwerkdaten können über verschiedene Medien übertragen werden. Kupferleitungen übertragen elektrische Signale, während Glasfaser Lichtsignale verwendet.",

        merksatz:
            "Kupfer arbeitet elektrisch, Glasfaser mit Licht."
    },

    {
        id: "wlan",
        titel: "WLAN",

        erklaerung:
            "WLAN ermöglicht die drahtlose Verbindung von Geräten mit einem Netzwerk. Access Points stellen dabei die Verbindung zwischen Funknetz und kabelgebundenem Netzwerk her.",

        merksatz:
            "WLAN ist Netzwerkkommunikation per Funk."
    },

    {
        id: "netzwerkbefehle",
        titel: "Netzwerkbefehle",

        erklaerung:
            "Netzwerkbefehle helfen bei der Konfiguration und Fehlersuche. Typische Beispiele sind ping, ipconfig, tracert und nslookup.",

        merksatz:
            "Erst prüfen, dann ändern: Netzwerkbefehle helfen bei der Fehlersuche."
    },

    {
        id: "fehlersuche",
        titel: "Fehlersuche",

        erklaerung:
            "Bei Netzwerkproblemen sollte systematisch vorgegangen werden. Zuerst werden einfache Ursachen wie Kabel und Verbindung geprüft, danach IP-Konfiguration, Gateway, DNS und schließlich der gewünschte Dienst.",

        merksatz:
            "Erst physisch, dann logisch: Kabel → IP → Gateway → DNS → Dienst."
    },

    {
        id: "netzwerkdokumentation",
        titel: "Netzwerkdokumentation",

        erklaerung:
            "Eine Netzwerkdokumentation hält den Aufbau und die Konfiguration eines Netzwerks nachvollziehbar fest. Dazu können Netzwerkpläne, IP-Adresslisten, Geräteinformationen und Konfigurationen gehören.",

        merksatz:
            "Was nicht dokumentiert ist, lässt sich später nur schwer nachvollziehen."
    },
    {
    id: "arp",
    titel: "ARP",
    erklaerung:
        "ARP steht für Address Resolution Protocol. Es wird in IPv4-Netzwerken verwendet, um zu einer bekannten IPv4-Adresse die zugehörige MAC-Adresse im lokalen Netzwerk zu ermitteln.",
    merksatz:
        "IP bekannt, MAC gesucht – ARP hilft."
},
{
    id: "private-ip-adressen",
    titel: "Private und öffentliche IPv4-Adressen",
    erklaerung:
        "Private IPv4-Adressen werden innerhalb lokaler Netzwerke verwendet und sind im Internet nicht direkt routbar. Typische private Bereiche sind 10.0.0.0/8, 172.16.0.0/12 und 192.168.0.0/16. Öffentliche IP-Adressen können dagegen grundsätzlich im Internet geroutet werden.",
    merksatz:
        "Private IP innen – öffentliche IP nach außen."
},
{
    id: "apipa",
    titel: "APIPA",
    erklaerung:
        "APIPA steht für Automatic Private IP Addressing. Wenn ein Windows-Client keine Adresse von einem DHCP-Server erhält, kann er sich automatisch eine IPv4-Adresse aus dem Bereich 169.254.0.0/16 vergeben.",
    merksatz:
        "169.254.x.x? Häufig hat DHCP nicht funktioniert."
},
{
    id: "ports-protokolle",
    titel: "Ports und Protokolle",
    erklaerung:
        "Ports ermöglichen es, Netzwerkverbindungen bestimmten Diensten und Anwendungen zuzuordnen. Häufig verwendete Ports sind zum Beispiel 80 für HTTP, 443 für HTTPS, 53 für DNS und 22 für SSH. TCP und UDP verwenden Portnummern von 0 bis 65535.",
    merksatz:
        "IP findet den Rechner – der Port findet den Dienst."
},
{
    id: "nat",
    titel: "NAT",
    erklaerung:
        "NAT steht für Network Address Translation. Dabei werden IP-Adressen beim Übergang zwischen Netzwerken übersetzt. In Heim- und Firmennetzen wird NAT häufig verwendet, damit mehrere Geräte mit privaten IPv4-Adressen über eine öffentliche IPv4-Adresse auf das Internet zugreifen können.",
    merksatz:
        "Viele private Adressen können sich nach außen eine öffentliche Adresse teilen."
},
{
    id: "routing",
    titel: "Routing-Grundlagen",
    erklaerung:
        "Routing beschreibt die Weiterleitung von Datenpaketen zwischen unterschiedlichen IP-Netzwerken. Router verwenden Routingtabellen, um zu entscheiden, über welchen Weg ein Paket sein Ziel erreichen soll.",
    merksatz:
        "Routing entscheidet, welchen Weg ein Paket in ein anderes Netzwerk nimmt."
},
{
    id: "vlan",
    titel: "VLAN-Grundlagen",
    erklaerung:
        "Ein VLAN ist ein logisch getrenntes Netzwerk innerhalb einer gemeinsamen physischen Netzwerkinfrastruktur. Dadurch können Geräte voneinander getrennt werden, obwohl sie beispielsweise am selben Switch angeschlossen sind. Für die Kommunikation zwischen unterschiedlichen VLANs wird Routing benötigt.",
    merksatz:
        "Ein Switch kann physisch gemeinsam sein – VLANs trennen das Netzwerk logisch."
},
{
    id: "tcp-udp",
    titel: "TCP und UDP",
    erklaerung:
        "TCP und UDP sind Transportprotokolle. TCP arbeitet verbindungsorientiert und zuverlässig, weil unter anderem Reihenfolge und Zustellung kontrolliert werden. UDP arbeitet verbindungslos und mit weniger Verwaltungsaufwand, bietet dafür aber keine Garantie für Zustellung oder Reihenfolge.",
    merksatz:
        "TCP ist zuverlässig – UDP ist schlanker und schneller."
},
{
    id: "icmp",
    titel: "ICMP",
    erklaerung:
        "ICMP steht für Internet Control Message Protocol. Es wird für Kontroll- und Fehlermeldungen in IP-Netzwerken verwendet. Das bekannte Werkzeug ping nutzt ICMP, um die Erreichbarkeit eines Ziels zu testen.",
    merksatz:
        "Ping prüft mit ICMP, ob ein Ziel erreichbar ist."
},
{
    id: "unicast-broadcast-multicast",
    titel: "Unicast, Broadcast und Multicast",
    erklaerung:
        "Unicast bezeichnet die Kommunikation von einem Sender zu genau einem Empfänger. Broadcast richtet sich an alle Geräte innerhalb einer Broadcast-Domäne. Multicast ermöglicht die Kommunikation mit einer bestimmten Gruppe von Empfängern.",
    merksatz:
        "Unicast = einer, Broadcast = alle, Multicast = ausgewählte Gruppe."
},
{
    id: "switching",
    titel: "Switching und MAC-Adresstabelle",
    erklaerung:
        "Ein Switch lernt anhand eingehender Ethernet-Frames, welche MAC-Adressen über welche Ports erreichbar sind. Diese Informationen speichert er in seiner MAC-Adresstabelle und kann Frames dadurch gezielt an den passenden Port weiterleiten.",
    merksatz:
        "Der Switch lernt MAC-Adresse und zugehörigen Port."
},
{
    id: "ipv6-vertiefung",
    titel: "IPv6-Grundlagen vertieft",
    erklaerung:
        "IPv6-Adressen bestehen aus 128 Bit und werden hexadezimal dargestellt. Link-Local-Adressen beginnen typischerweise mit fe80::/10 und werden für die Kommunikation innerhalb eines lokalen Netzwerksegments verwendet. IPv6 verwendet keinen klassischen Broadcast wie IPv4.",
    merksatz:
        "IPv6: 128 Bit, hexadezimal und ohne klassischen Broadcast."
},
{
    id: "wlan-sicherheit",
    titel: "WLAN-Sicherheit",
    erklaerung:
        "WLAN-Verbindungen sollten mit aktuellen Sicherheitsverfahren geschützt werden. WPA2 und WPA3 ermöglichen die Verschlüsselung und Authentifizierung im WLAN. WPA3 bietet gegenüber WPA2 zusätzliche Sicherheitsverbesserungen.",
    merksatz:
        "WLAN absichern: möglichst aktuelle Verschlüsselung wie WPA2 oder WPA3 verwenden."
}
]


},
{
    id: "lf04",
    nummer: "LF 4",
    titel: "Schutzbedarfsanalyse im eigenen Arbeitsbereich durchführen",
    kurzTitel: "IT-Sicherheit & Schutzbedarf",

    beschreibung:
        "In diesem Lernfeld geht es darum, schützenswerte Informationen und IT-Systeme zu erkennen, mögliche Gefährdungen und Schwachstellen zu beurteilen und geeignete Sicherheitsmaßnahmen abzuleiten. Grundlage sind unter anderem die Schutzziele Vertraulichkeit, Integrität und Verfügbarkeit.",

    themen: [
        {
            id: "schutzziele",
            titel: "Schutzziele der Informationssicherheit",
            erklaerung:
                "Zu den wichtigsten Schutzzielen gehören Vertraulichkeit, Integrität und Verfügbarkeit. Vertraulichkeit schützt Informationen vor unberechtigtem Zugriff, Integrität vor unbemerkter Veränderung und Verfügbarkeit stellt sicher, dass Informationen und Systeme bei Bedarf erreichbar sind.",
            merksatz:
                "CIA: Confidentiality, Integrity, Availability – Vertraulichkeit, Integrität, Verfügbarkeit."
        },
        {
            id: "schutzbedarf",
            titel: "Schutzbedarf feststellen",
            erklaerung:
                "Bei einer Schutzbedarfsfeststellung wird bewertet, welche Auswirkungen ein Verlust von Vertraulichkeit, Integrität oder Verfügbarkeit haben könnte. Der Schutzbedarf kann beispielsweise normal, hoch oder sehr hoch sein.",
            merksatz:
                "Je größer der mögliche Schaden, desto höher der Schutzbedarf."
        },
        {
            id: "schutzobjekte",
            titel: "Schutzobjekte und Werte",
            erklaerung:
                "Schutzobjekte sind beispielsweise Informationen, Anwendungen, IT-Systeme, Räume oder Kommunikationsverbindungen, die für ein Unternehmen einen Wert besitzen und deshalb geschützt werden müssen.",
            merksatz:
                "Was für den Betrieb wichtig ist, muss zuerst erkannt werden, bevor es geschützt werden kann."
        },
        {
            id: "bedrohungen",
            titel: "Bedrohungen und Gefährdungen",
            erklaerung:
                "Bedrohungen können durch Menschen, technische Fehler oder äußere Einflüsse entstehen. Beispiele sind Schadsoftware, Fehlbedienung, Hardwareausfälle, Feuer, Wasser oder Stromausfälle.",
            merksatz:
                "Gefahren können technisch, menschlich oder physisch entstehen."
        },
        {
            id: "schwachstellen",
            titel: "Schwachstellen",
            erklaerung:
                "Eine Schwachstelle ist eine Sicherheitslücke oder Schwäche, die von einer Bedrohung ausgenutzt werden kann. Beispiele sind ungepatchte Software, unsichere Passwörter oder falsch konfigurierte Systeme.",
            merksatz:
                "Eine Bedrohung wird besonders gefährlich, wenn sie auf eine Schwachstelle trifft."
        },
        {
            id: "risiko",
            titel: "Risiken bewerten",
            erklaerung:
                "Ein Risiko beschreibt die Möglichkeit, dass eine Bedrohung eine Schwachstelle ausnutzt und dadurch ein Schaden entsteht. Bei der Bewertung werden unter anderem Eintrittswahrscheinlichkeit und mögliche Schadenshöhe berücksichtigt.",
            merksatz:
                "Risiko hängt von Wahrscheinlichkeit und möglichem Schaden ab."
        },
        {
            id: "sicherheitsmassnahmen",
            titel: "Sicherheitsmaßnahmen",
            erklaerung:
                "Sicherheitsmaßnahmen sollen Risiken reduzieren. Dazu gehören technische, organisatorische und personelle Maßnahmen, beispielsweise Firewalls, Berechtigungskonzepte, Schulungen oder Sicherheitsrichtlinien.",
            merksatz:
                "Sicherheit entsteht durch Technik, Organisation und Menschen."
        },
        {
            id: "zutritt-zugang-zugriff",
            titel: "Zutritt, Zugang und Zugriff",
            erklaerung:
                "Zutrittskontrolle schützt Räume und Gebäude. Zugangskontrolle verhindert die unberechtigte Nutzung von IT-Systemen. Zugriffskontrolle legt fest, auf welche Daten und Funktionen ein berechtigter Benutzer zugreifen darf.",
            merksatz:
                "Zutritt = Raum, Zugang = System, Zugriff = Daten."
        },
        {
            id: "passwoerter-mfa",
            titel: "Passwörter und Mehrfaktor-Authentifizierung",
            erklaerung:
                "Sichere Authentifizierung schützt Benutzerkonten vor unberechtigtem Zugriff. Mehrfaktor-Authentifizierung kombiniert mindestens zwei unterschiedliche Faktoren, beispielsweise Wissen, Besitz oder biometrische Merkmale.",
            merksatz:
                "MFA kombiniert mehrere unterschiedliche Faktoren zur Anmeldung."
        },
        {
            id: "berechtigungen",
            titel: "Berechtigungen und Minimalprinzip",
            erklaerung:
                "Benutzer sollten nur die Rechte erhalten, die sie für ihre Aufgaben tatsächlich benötigen. Dieses Prinzip wird als Least Privilege oder Minimalprinzip bezeichnet.",
            merksatz:
                "So viele Rechte wie nötig – so wenige wie möglich."
        },
        {
            id: "malware",
            titel: "Schadsoftware",
            erklaerung:
                "Schadsoftware umfasst Programme mit schädlicher Absicht. Dazu gehören beispielsweise Viren, Würmer, Trojaner und Ransomware. Schutzmaßnahmen sind unter anderem Updates, Schutzsoftware und vorsichtiges Benutzerverhalten.",
            merksatz:
                "Malware ist der Oberbegriff für schädliche Software."
        },
        {
            id: "social-engineering",
            titel: "Social Engineering und Phishing",
            erklaerung:
                "Beim Social Engineering versuchen Angreifer, Menschen zu manipulieren, um Informationen oder Zugang zu erhalten. Phishing ist eine häufige Form, bei der beispielsweise gefälschte E-Mails oder Webseiten eingesetzt werden.",
            merksatz:
                "Nicht nur Systeme können angegriffen werden – auch Menschen."
        },
        {
            id: "updates-patches",
            titel: "Updates und Patchmanagement",
            erklaerung:
                "Updates und Sicherheitspatches beheben unter anderem bekannte Schwachstellen. Systeme sollten deshalb regelmäßig aktualisiert und der Patchstand kontrolliert werden.",
            merksatz:
                "Bekannte Sicherheitslücke plus fehlender Patch ergibt unnötiges Risiko."
        },
        {
            id: "datensicherung",
            titel: "Datensicherung",
            erklaerung:
                "Datensicherungen ermöglichen die Wiederherstellung von Daten nach Verlust, Beschädigung oder einem Sicherheitsvorfall. Backups sollten regelmäßig durchgeführt und ihre Wiederherstellbarkeit geprüft werden.",
            merksatz:
                "Ein Backup ist erst zuverlässig, wenn die Wiederherstellung funktioniert."
        },
        {
            id: "datenschutz",
            titel: "Datenschutz und Informationssicherheit",
            erklaerung:
                "Datenschutz befasst sich insbesondere mit dem Schutz personenbezogener Daten. Informationssicherheit betrachtet dagegen den Schutz von Informationen allgemein. Beide Bereiche überschneiden sich, verfolgen aber nicht exakt dasselbe Ziel.",
            merksatz:
                "Datenschutz schützt personenbezogene Daten – Informationssicherheit schützt Informationen."
        }
    ]
},
    {
    id: "lf05",
    nummer: "LF 5",
    titel: "Software zur Verwaltung von Daten anpassen",
    kurzTitel: "Daten & Programmierung",

    beschreibung:
        "In diesem Lernfeld geht es um grundlegende Programmierkonzepte und die Verarbeitung und Verwaltung von Daten. Dazu gehören Algorithmen, Variablen, Bedingungen, Schleifen, Funktionen sowie Grundlagen relationaler Datenbanken und SQL.",

    themen: [
        {
            id: "algorithmen",
            titel: "Algorithmen und Pseudocode",
            erklaerung:
                "Ein Algorithmus beschreibt eine eindeutige Folge von Schritten zur Lösung eines Problems. Pseudocode ermöglicht es, solche Abläufe unabhängig von einer konkreten Programmiersprache verständlich darzustellen.",
            merksatz:
                "Erst den Lösungsweg planen – dann programmieren."
        },
        {
            id: "variablen",
            titel: "Variablen",
            erklaerung:
                "Variablen speichern Werte, die während der Programmausführung verwendet oder verändert werden können.",
            merksatz:
                "Eine Variable gibt einem gespeicherten Wert einen Namen."
        },
        {
            id: "datentypen",
            titel: "Datentypen",
            erklaerung:
                "Datentypen legen fest, welche Art von Wert verarbeitet wird. Beispiele sind Ganzzahlen, Gleitkommazahlen, Zeichenketten und Wahrheitswerte.",
            merksatz:
                "Der Datentyp bestimmt, welche Art von Information gespeichert wird."
        },
        {
            id: "operatoren",
            titel: "Operatoren",
            erklaerung:
                "Operatoren ermöglichen Berechnungen und Vergleiche. Dazu gehören beispielsweise +, -, *, / sowie Vergleichsoperatoren wie ==, < oder >.",
            merksatz:
                "Operatoren rechnen, vergleichen oder verknüpfen Werte."
        },
        {
            id: "bedingungen",
            titel: "Bedingungen",
            erklaerung:
                "Mit Bedingungen kann ein Programm abhängig von einer Prüfung unterschiedliche Wege ausführen. Typische Anweisungen sind if und else.",
            merksatz:
                "Wenn Bedingung erfüllt → Weg A, sonst → Weg B."
        },
        {
            id: "schleifen",
            titel: "Schleifen",
            erklaerung:
                "Schleifen wiederholen Programmcode. Häufig verwendete Schleifen sind for und while.",
            merksatz:
                "Schleifen vermeiden unnötig wiederholten Code."
        },
        {
            id: "funktionen",
            titel: "Funktionen",
            erklaerung:
                "Funktionen fassen wiederverwendbare Programmteile zusammen. Sie können Werte entgegennehmen, verarbeiten und Ergebnisse zurückgeben.",
            merksatz:
                "Eine Funktion kapselt eine Aufgabe, die mehrfach verwendet werden kann."
        },
        {
            id: "listen-arrays",
            titel: "Listen und Arrays",
            erklaerung:
                "Listen und Arrays ermöglichen es, mehrere zusammengehörige Werte in einer Datenstruktur zu speichern und über Positionen beziehungsweise Indizes darauf zuzugreifen.",
            merksatz:
                "Viele zusammengehörige Werte können gemeinsam gespeichert werden."
        },
        {
            id: "debugging",
            titel: "Fehlersuche und Debugging",
            erklaerung:
                "Beim Debugging werden Fehler im Programm gesucht und analysiert. Dabei helfen unter anderem Fehlermeldungen, Testausgaben und das schrittweise Ausführen von Programmcode.",
            merksatz:
                "Fehler systematisch eingrenzen statt wahllos Code verändern."
        },
        {
            id: "datenbanken",
            titel: "Relationale Datenbanken",
            erklaerung:
                "Relationale Datenbanken speichern Daten strukturiert in Tabellen. Beziehungen zwischen Tabellen ermöglichen es, zusammengehörige Informationen miteinander zu verknüpfen.",
            merksatz:
                "Relationale Datenbanken organisieren Daten in miteinander verknüpften Tabellen."
        },
        {
            id: "primaerschluessel",
            titel: "Primär- und Fremdschlüssel",
            erklaerung:
                "Ein Primärschlüssel identifiziert einen Datensatz eindeutig. Ein Fremdschlüssel verweist auf einen Datensatz in einer anderen Tabelle und ermöglicht Beziehungen zwischen Tabellen.",
            merksatz:
                "Primärschlüssel identifiziert – Fremdschlüssel verbindet."
        },
        {
            id: "sql-select",
            titel: "SQL-Daten abfragen",
            erklaerung:
                "Mit SELECT können Daten aus einer Datenbank abgefragt werden. WHERE schränkt Ergebnisse ein und ORDER BY kann sie sortieren.",
            merksatz:
                "SELECT liest – WHERE filtert – ORDER BY sortiert."
        },
        {
            id: "sql-aendern",
            titel: "SQL-Daten verändern",
            erklaerung:
                "INSERT fügt Datensätze hinzu, UPDATE verändert bestehende Datensätze und DELETE entfernt Datensätze.",
            merksatz:
                "INSERT rein, UPDATE ändern, DELETE raus."
        },
        {
            id: "normalisierung",
            titel: "Normalisierung",
            erklaerung:
                "Normalisierung dient dazu, Daten sinnvoll auf Tabellen zu verteilen und unnötige Redundanzen sowie mögliche Änderungsprobleme zu reduzieren.",
            merksatz:
                "Daten sinnvoll trennen statt dieselben Informationen mehrfach speichern."
        },
        {
            id: "datenformate",
            titel: "Datenformate",
            erklaerung:
                "Daten können in unterschiedlichen Formaten gespeichert und ausgetauscht werden. Häufige Beispiele sind CSV und JSON.",
            merksatz:
                "Das Datenformat bestimmt, wie Informationen strukturiert gespeichert oder übertragen werden."
        }
    ]
},
    {
    id: "lf06",
    nummer: "LF 6",
    titel: "Serviceanfragen bearbeiten",
    kurzTitel: "IT-Support & Service",

    beschreibung:
        "In diesem Lernfeld geht es um die strukturierte Bearbeitung von Serviceanfragen und Störungen. Dazu gehören die Aufnahme und Bewertung von Tickets, systematische Fehlersuche, Kommunikation mit Anwendern, Dokumentation sowie die Eskalation und abschließende Lösung von Supportfällen.",

    themen: [
        {
            id: "serviceanfragen",
            titel: "Serviceanfragen und Störungen",
            erklaerung:
                "Im IT-Support werden unterschiedliche Anliegen bearbeitet. Eine Serviceanfrage betrifft beispielsweise die Bereitstellung einer Leistung oder Information, während eine Störung die Beeinträchtigung oder den Ausfall eines IT-Services beschreibt.",
            merksatz:
                "Serviceanfrage = etwas wird benötigt – Störung = etwas funktioniert nicht wie vorgesehen."
        },
        {
            id: "ticketsystem",
            titel: "Ticketsystem",
            erklaerung:
                "Ein Ticketsystem dient zur strukturierten Erfassung und Bearbeitung von Supportfällen. Ein Ticket kann unter anderem Benutzer, Beschreibung, Kategorie, Priorität, Bearbeitungsstatus und Lösung enthalten.",
            merksatz:
                "Ein Ticket macht einen Supportfall nachvollziehbar."
        },
        {
            id: "ticketaufnahme",
            titel: "Informationen bei der Ticketaufnahme",
            erklaerung:
                "Für eine erfolgreiche Bearbeitung müssen relevante Informationen erfasst werden. Dazu gehören beispielsweise betroffener Benutzer, Gerät, Fehlermeldung, Zeitpunkt, Auswirkungen und bereits durchgeführte Maßnahmen.",
            merksatz:
                "Gute Fehlerbeschreibung spart später Zeit."
        },
        {
            id: "priorisierung",
            titel: "Priorisierung",
            erklaerung:
                "Supportfälle werden nach ihrer Dringlichkeit und ihren Auswirkungen bewertet. Ein Ausfall, der viele Benutzer oder einen wichtigen Geschäftsprozess betrifft, erhält normalerweise eine höhere Priorität als ein kleineres Einzelproblem.",
            merksatz:
                "Priorität ergibt sich vor allem aus Auswirkung und Dringlichkeit."
        },
        {
            id: "sla",
            titel: "Service Level Agreement",
            erklaerung:
                "Ein Service Level Agreement, kurz SLA, beschreibt vereinbarte Leistungen und Qualitätsmerkmale eines IT-Services. Dazu können beispielsweise Reaktionszeiten, Lösungszeiten und Verfügbarkeiten gehören.",
            merksatz:
                "Ein SLA legt fest, welche Servicequalität vereinbart wurde."
        },
        {
            id: "first-level-support",
            titel: "First-Level-Support",
            erklaerung:
                "Der First-Level-Support ist häufig die erste Anlaufstelle für Anwender. Dort werden Störungen aufgenommen, grundlegende Analysen durchgeführt und bekannte Probleme möglichst direkt gelöst.",
            merksatz:
                "First Level: aufnehmen, prüfen, bekannte Probleme möglichst direkt lösen."
        },
        {
            id: "second-level-support",
            titel: "Second- und Third-Level-Support",
            erklaerung:
                "Komplexere Probleme können an spezialisierte Supportebenen weitergegeben werden. Der Second-Level-Support verfügt meist über tiefergehendes Fachwissen, während der Third-Level-Support häufig besonders komplexe oder herstellerspezifische Probleme bearbeitet.",
            merksatz:
                "Je spezieller das Problem, desto höher kann die Supportebene werden."
        },
        {
            id: "eskalation",
            titel: "Eskalation",
            erklaerung:
                "Ein Supportfall wird eskaliert, wenn er beispielsweise nicht innerhalb der eigenen Zuständigkeit gelöst werden kann, besondere Fachkenntnisse benötigt oder vereinbarte Servicezeiten gefährdet sind.",
            merksatz:
                "Eskalieren heißt gezielt weitergeben – nicht einfach abschieben."
        },
        {
            id: "fehlersuche-support",
            titel: "Systematische Fehlersuche",
            erklaerung:
                "Bei der Fehlersuche wird ein Problem schrittweise eingegrenzt. Zunächst werden Symptome und Rahmenbedingungen erfasst, anschließend mögliche Ursachen geprüft und Maßnahmen kontrolliert durchgeführt.",
            merksatz:
                "Problem verstehen → Ursache eingrenzen → Lösung testen."
        },
        {
            id: "remote-support",
            titel: "Remote-Support",
            erklaerung:
                "Beim Remote-Support kann ein Techniker ein entferntes System analysieren oder bedienen. Dabei müssen Berechtigungen, Datenschutz und Sicherheitsvorgaben berücksichtigt werden.",
            merksatz:
                "Fernzugriff nur autorisiert und nachvollziehbar durchführen."
        },
        {
            id: "anwenderkommunikation",
            titel: "Kommunikation mit Anwendern",
            erklaerung:
                "Im Support sollten technische Sachverhalte verständlich und situationsgerecht erklärt werden. Freundliche Rückfragen und klare Informationen helfen dabei, Probleme schneller einzugrenzen und Missverständnisse zu vermeiden.",
            merksatz:
                "Technisch korrekt und für den Anwender verständlich kommunizieren."
        },
        {
            id: "wissensdatenbank",
            titel: "Wissensdatenbank",
            erklaerung:
                "Eine Wissensdatenbank sammelt bekannte Probleme, Lösungen und Anleitungen. Dadurch können wiederkehrende Störungen schneller bearbeitet und Wissen innerhalb des Supportteams geteilt werden.",
            merksatz:
                "Einmal gelöst und gut dokumentiert kann vielen später helfen."
        },
        {
            id: "support-dokumentation",
            titel: "Dokumentation von Supportfällen",
            erklaerung:
                "Während der Bearbeitung sollten Diagnose, Maßnahmen und Ergebnis nachvollziehbar dokumentiert werden. Dadurch können spätere Bearbeiter den Verlauf verstehen und ähnliche Probleme schneller lösen.",
            merksatz:
                "Nicht nur die Lösung zählt – auch der Weg dorthin sollte nachvollziehbar sein."
        },
        {
            id: "abschluss-ticket",
            titel: "Ticketabschluss",
            erklaerung:
                "Vor dem Abschluss eines Supportfalls sollte geprüft werden, ob das Problem tatsächlich behoben wurde. Die Lösung wird dokumentiert und das Ticket anschließend mit einem passenden Status abgeschlossen.",
            merksatz:
                "Erst prüfen, dann dokumentieren, dann schließen."
        },
        {
            id: "incident-problem",
            titel: "Incident und Problem",
            erklaerung:
                "Ein Incident ist eine konkrete Störung eines IT-Services. Ein Problem bezeichnet dagegen eine zugrunde liegende oder noch unbekannte Ursache, die einen oder mehrere Incidents verursachen kann.",
            merksatz:
                "Incident = Störung – Problem = mögliche Ursache dahinter."
        }
    ]
},
    {
    id: "lf07",
    nummer: "LF 7",
    titel: "Cyber-physische Systeme ergänzen",
    kurzTitel: "Cyber-physische Systeme",

    beschreibung:
        "In diesem Lernfeld geht es um Systeme, bei denen Software, Hardware und physische Prozesse miteinander verbunden sind. Dazu gehören unter anderem Sensoren, Aktoren, Mikrocontroller, IoT-Geräte, Schnittstellen, Datenübertragung sowie einfache Steuerungs- und Regelungsabläufe.",

    themen: [
        {
            id: "cps-grundlagen",
            titel: "Cyber-physische Systeme",
            erklaerung:
                "Cyber-physische Systeme verbinden digitale Verarbeitung mit Vorgängen in der realen Welt. Sensoren erfassen Zustände, Software verarbeitet die Daten und Aktoren können anschließend auf die Umgebung einwirken.",
            merksatz:
                "CPS verbindet digitale Verarbeitung mit der physischen Welt."
        },
        {
            id: "sensoren",
            titel: "Sensoren",
            erklaerung:
                "Sensoren erfassen physikalische Größen oder Zustände und wandeln sie in elektrische beziehungsweise digitale Signale um. Beispiele sind Temperatur-, Licht-, Bewegungs- oder Feuchtigkeitssensoren.",
            merksatz:
                "Sensoren messen und liefern Informationen."
        },
        {
            id: "aktoren",
            titel: "Aktoren",
            erklaerung:
                "Aktoren setzen elektrische Steuersignale in eine physische Wirkung um. Beispiele sind Motoren, Relais, Lampen, Ventile oder Lautsprecher.",
            merksatz:
                "Sensoren erfassen – Aktoren handeln."
        },
        {
            id: "mikrocontroller",
            titel: "Mikrocontroller",
            erklaerung:
                "Mikrocontroller sind kleine Computersysteme auf einem Chip. Sie enthalten unter anderem Prozessor, Speicher sowie Ein- und Ausgänge und werden häufig zur Steuerung eingebetteter Systeme verwendet.",
            merksatz:
                "Der Mikrocontroller verarbeitet Eingaben und steuert Ausgaben."
        },
        {
            id: "embedded-systeme",
            titel: "Embedded Systems",
            erklaerung:
                "Ein Embedded System ist ein Computersystem, das in ein größeres technisches Gerät eingebettet ist und dort eine bestimmte Aufgabe übernimmt.",
            merksatz:
                "Embedded Systems sind Computer für eine festgelegte Aufgabe im Gerät."
        },
        {
            id: "iot",
            titel: "Internet of Things",
            erklaerung:
                "Im Internet of Things (IoT) tauschen vernetzte Geräte Messwerte und Befehle aus. Eine lokale Zentrale wie Home Assistant kann Geräte auch bei einer Internetstörung erreichen, wenn alle benötigten Verbindungen und Dienste im Hausnetz verfügbar sind.",
            merksatz:
                "Verfolge den Weg vom Gerät bis zur Zentrale. Wo liegt der ausgefallene Dienst?"
        },
        {
            id: "digitale-analoge-signale",
            titel: "Digitale und analoge Signale",
            erklaerung:
                "Digitale Signale besitzen diskrete Zustände, beispielsweise 0 und 1. Analoge Signale können innerhalb eines Wertebereichs kontinuierlich unterschiedliche Werte annehmen.",
            merksatz:
                "Digital = feste Zustände, analog = kontinuierlicher Wertebereich."
        },
        {
            id: "adc-dac",
            titel: "A/D- und D/A-Wandlung",
            erklaerung:
                "Ein Analog-Digital-Wandler (ADC) ordnet einer Eingangsspannung einen digitalen Code zu. Spannungen innerhalb derselben Stufe erhalten denselben Code. Das nennt man Quantisierung. Ein Digital-Analog-Wandler (DAC) erzeugt umgekehrt aus einem Zahlenwert ein analoges Signal.",
            merksatz:
                "Bei n Bit gibt es 2ⁿ Codes. Zählst du ab null, ist der höchste Code um eins kleiner als ihre Anzahl."
        },
        {
            id: "schnittstellen-cps",
            titel: "Schnittstellen",
            erklaerung:
                "I²C (I2C) nutzt die Datenleitung SDA und die Taktleitung SCL. Für die getrennte Ansprache am selben Bus benötigen Geräte unterschiedliche Adressen. Bei SPI findest du häufig SCK für den Takt und CS für die Auswahl. Eine UART sendet über TX und empfängt über RX.",
            merksatz:
                "Die Beschriftung der Pins verrät oft die Schnittstelle. Prüfe auch die im Datenblatt vorgesehene Funktion."
        },
        {
            id: "gpio",
            titel: "GPIO",
            erklaerung:
                "GPIO steht für General Purpose Input/Output. Ein digitaler Eingang liest zum Beispiel einen Fensterkontakt. Ein Ausgang gibt ein Signal an einen Treiber. Bei einem aktiven LOW-Signal bedeutet der niedrige Pegel EIN. Manche Pins lassen sich alternativ für eine Schnittstelle wie UART konfigurieren.",
            merksatz:
                "Prüfe zuerst die Pin-Funktion, dann die Richtung und zuletzt die Bedeutung von HIGH und LOW."
        },
        {
            id: "steuerung-regelung",
            titel: "Steuerung und Regelung",
            erklaerung:
                "Eine Steuerung kann etwa nach einer festen Zeit abschalten. Bei einer Regelung beeinflusst der gemessene Istwert über den Vergleich mit dem Sollwert die nächste Stellgröße. Unterschiedliche Ein- und Ausschaltschwellen erzeugen eine Hysterese. Dazwischen bleibt der letzte Schaltzustand erhalten.",
            merksatz:
                "Eine Messung schließt den Regelkreis erst, wenn sie die nächste Entscheidung über dieselbe Größe beeinflusst."
        },
        {
            id: "automatisierung",
            titel: "Automatisierung",
            erklaerung:
                "Eine Automatisierung verbindet Auslöser, Bedingungen und Aktionen. Bei einer Flurleuchte kann Bewegung die Prüfung auslösen. Die Lampe geht nur an, wenn es zusätzlich dunkel genug ist. Bei mehreren Regeln entscheidet die festgelegte Reihenfolge, welche Vorrang hat.",
            merksatz:
                "Prüfe auch den Grenzwert selbst. Unter 30 bedeutet etwas anderes als höchstens 30."
        },
        {
            id: "kommunikation-iot",
            titel: "Kommunikation im IoT",
            erklaerung:
                "Vergleiche bei Funkmodulen die Reichweite am Einsatzort, die nutzbare Datenrate und den Energiebedarf. Für den Tagesverbrauch beim Senden multiplizierst du die Energie je Paket mit der Paketanzahl. Bündeln spart Sendevorgänge, kann aber die Übermittlung der ersten Werte verzögern.",
            merksatz:
                "Messintervall und Sendeintervall können unterschiedlich sein."
        },
        {
            id: "mqtt",
            titel: "MQTT-Grundlagen",
            erklaerung:
                "Bei MQTT veröffentlicht ein Publisher eine Nachricht unter einem Topic. Ein Broker leitet sie an passende Abonnenten (Subscriber) weiter. Im Filter haus/+/licht ersetzt das Plus genau eine Ebene, etwa flur. Die Nutzdaten können mehrere Felder enthalten. Eine Bridge wie Zigbee2MQTT kann die Werte eines Funkfühlers veröffentlichen.",
            merksatz:
                "Unterscheide Messgerät, Publisher und Broker. Ein gesendeter Schaltbefehl allein belegt noch keine physische Wirkung."
        },
        {
            id: "cps-sicherheit",
            titel: "Sicherheit cyber-physischer Systeme",
            erklaerung:
                "Individuelle Zugangsdaten, begrenzte Rechte, geprüfte Updates und getrennte Netze schützen vernetzte Geräte. TLS mit geprüfter Identität der Gegenstelle schützt die Übertragung. Prüfe auch die physische Wirkung, etwa die Türstellung anhand eines unabhängigen Kontakts.",
            merksatz:
                "Anmeldung, Übertragung und tatsächliche Wirkung brauchen jeweils einen passenden Nachweis."
        }
    ]
},
    {
    id: "lf08",
    nummer: "LF 8",
    titel: "Daten systemübergreifend bereitstellen",
    kurzTitel: "Daten & Schnittstellen",

    beschreibung:
        "In diesem Lernfeld geht es darum, Daten zwischen unterschiedlichen Systemen bereitzustellen und auszutauschen. Dazu gehören Datenformate, Schnittstellen, APIs, Datenbanken, Import und Export sowie die strukturierte und sichere Übertragung von Informationen.",

    themen: [
        {
            id: "datenaustausch",
            titel: "Systemübergreifender Datenaustausch",
            erklaerung:
                "Bei der Feldzuordnung vereinbaren beide Systeme, welche Angabe wohin gehört und was sie bedeutet. Eine Inventarnummer wie 007 behält als Text ihre Nullen. Bei einem Raumwechsel muss der neue Standort im Zielfeld landen.",
            merksatz:
                "Prüfe die Bedeutung jedes Feldes am Original und am eingelesenen Wert."
        },
        {
            id: "schnittstellen",
            titel: "Schnittstellen",
            erklaerung:
                "Eine Schnittstelle regelt den Austausch. Vereinbare Felder, Datentypen, Übertragungsweg und Fehlerfälle. Wenn beide Seiten Daten ändern, braucht ihr einen stabilen Schlüssel für dasselbe Gerät und eine Regel für widersprüchliche Meldungen.",
            merksatz:
                "Was passiert, wenn dieselbe Lieferung ein zweites Mal eintrifft?"
        },
        {
            id: "api",
            titel: "APIs",
            erklaerung:
                "Eine API (Application Programming Interface) bietet anderen Programmen definierte Aufrufe an. Der Helpdesk übergibt eine Geräte-ID und erhält den aktuellen Raum. Wie der Katalogdienst intern Tabellen verknüpft, kann sich dabei ändern.",
            merksatz:
                "Die API legt fest, was du aufrufen kannst und welche Antwort du erwarten darfst."
        },
        {
            id: "rest-api",
            titel: "REST-APIs",
            erklaerung:
                "Bei einer REST-API bezeichnet etwa /geraete/42 eine Ressource. Der Client wertet Statuscode und erwarteten Antwortinhalt aus. Bei einer aufgeteilten Liste folgt er der vereinbarten Seitennavigation, bis die letzte Seite verarbeitet ist.",
            merksatz:
                "Ein erfolgreicher Aufruf kann nur die erste Seite liefern. Bei 204 No Content bleibt der Antwortkörper leer."
        },
        {
            id: "http-methoden",
            titel: "HTTP-Methoden",
            erklaerung:
                "GET ruft eine Darstellung ab. HEAD liefert dazu keinen Inhalt. POST an die Sammlung legt im Schulbeispiel ein Gerät an. PUT übermittelt den vollständigen Zielzustand, PATCH eine Änderung. DELETE entfernt die Zuordnung unter der Adresse.",
            merksatz:
                "Prüfe Methode und Zieladresse gemeinsam. Die Geräte-ID im Pfad ist unabhängig von der Raumnummer."
        },
        {
            id: "json",
            titel: "JSON",
            erklaerung:
                "Ein JSON-Objekt enthält benannte Werte in geschweiften Klammern. Eine Liste (Array) steht in eckigen Klammern. Bei der Typprüfung unterscheiden sich die Zahl 14, der Text \"14\" und die Liste [14]. Auch true und \"true\" sind verschieden.",
            merksatz:
                "Prüfe erst die äußere Struktur, dann Pfad und Datentyp jedes benötigten Werts."
        },
        {
            id: "xml",
            titel: "XML",
            erklaerung:
                "XML bildet eine Hierarchie aus Elementen. In <raum nr=\"14\">West</raum> ist nr ein Attribut und West der Text des Elements. Beim Aufteilen in Tabellenzeilen muss die Zuordnung zum übergeordneten Gerät erhalten bleiben.",
            merksatz:
                "Lies vom übergeordneten Element zum gesuchten Wert. Achte auf Attribute und Elementtext."
        },
        {
            id: "csv",
            titel: "CSV",
            erklaerung:
                "CSV beschreibt Zeilen mit getrennten Feldern. Vereinbare Trennzeichen, Kopfzeile und Codierung. Bei einem Komma als Trenner bleibt \"PC, West\" durch doppelte Anführungszeichen ein einziges Feld. Ein Anführungszeichen im umschlossenen Text wird verdoppelt.",
            merksatz:
                "Lies CSV mit einem passenden CSV-Parser. Eine Trennung an jedem Komma zerlegt auch Gerätenamen."
        },
        {
            id: "datenformate-vergleich",
            titel: "Datenformate vergleichen",
            erklaerung:
                "Für eine flache Geräteliste eignet sich CSV. JSON und XML können mehrere Anschlüsse direkt unter dem Gerät gruppieren. Für eine flache Zieltabelle kannst du pro Anschluss eine Zeile mit der zugehörigen Geräte-ID ausgeben.",
            merksatz:
                "Bleibt nach dem Umwandeln erkennbar, welche Angaben zusammengehören?"
        },
        {
            id: "import-export",
            titel: "Datenimport und Datenexport",
            erklaerung:
                "Beim Export gibt ein System Daten aus, beim Import übernimmt das Ziel sie. Prüfe vorab eine Beispieldatei und vergleiche danach Anzahl, Kennungen und Feldwerte mit der Quelle. Kläre, ob gültige Zeilen einzeln übernommen werden dürfen.",
            merksatz:
                "Eine kopierte Datei belegt den Transport. Ein Abgleich im Ziel zeigt, was angekommen ist."
        },
        {
            id: "zeichencodierung",
            titel: "Zeichencodierung",
            erklaerung:
                "Eine Zeichencodierung übersetzt zwischen Zeichen und Bytes. UTF-8 belegt je Unicode-Codepunkt ein bis vier Bytes. Ein ü wie in Küche benötigt zwei. Bei falschen Umlauten vergleiche die Originaldatei mit der Importvorschau und prüfe die eingestellte Codierung.",
            merksatz:
                "Zähle für eine Bytegrenze die codierten Bytes. Bewahre für Korrekturen die Originaldatei auf."
        },
        {
            id: "datenbankzugriff",
            titel: "Datenbankzugriff",
            erklaerung:
                "Prüfe Instanz, Datenbank, Schema und Objekt. Eine Ansicht kann dem Helpdesk genau die benötigten Spalten bereitstellen. Für eine reine Anzeige genügt ein Leserecht auf dieser Ansicht, wenn der Zugang zur Datenbank bereits besteht.",
            merksatz:
                "Gleichnamige Objekte in Test und Inventar können verschiedene Daten liefern."
        },
        {
            id: "datenvalidierung",
            titel: "Datenvalidierung",
            erklaerung:
                "Prüfe Pflichtfelder, Datentypen, Wertebereiche und Eindeutigkeit. Eine Nummer aus drei Ziffern kann fachlich ein Text sein. Ein gültiger Raum kann trotzdem für ein bestimmtes Gerät oder Konto unzulässig sein.",
            merksatz:
                "Lässt sich die Datei lesen, erfüllen die Werte die Regeln und ist die Änderung erlaubt?"
        },
        {
            id: "fehlerbehandlung-daten",
            titel: "Fehlerbehandlung beim Datenaustausch",
            erklaerung:
                "Halte bei einem Zeilenfehler Nummer und Ursache fest. Die Importregeln entscheiden über Teilübernahme oder Abbruch. Fehlt nach COMMIT die Antwort, prüfe zuerst anhand einer eindeutigen Auftragsnummer im Importjournal, ob die Transaktion gespeichert wurde.",
            merksatz:
                "Eine ausgebliebene Bestätigung lässt den Ausgang offen. Prüfe den Bestand vor einem neuen Versuch."
        },
        {
            id: "sicherheit-datenaustausch",
            titel: "Sicherheit beim Datenaustausch",
            erklaerung:
                "Eine geprüfte HTTPS-Verbindung schützt den Übertragungsweg zum vorgesehenen Dienst. Ein eigenes Konto identifiziert die Anwendung. Der Dienst muss für jede Aktion die Berechtigung und die gelieferten Daten prüfen.",
            merksatz:
                "Wer sendet die Daten, wer darf sie ändern und sind die Werte gültig?"
        }
    ]
},
    {
    id: "lf09",
    nummer: "LF 9",
    titel: "Netzwerke und Dienste bereitstellen",
    kurzTitel: "Netzwerke & Dienste",

    beschreibung:
        "Du planst die Netze einer Schule, prüfst Adressbereiche und verfolgst den Weg eines Pakets. Anhand von DHCP-Bestätigungen, DNS-Antworten, Firewall-Regeln und Messwerten beurteilst du, ob die Dienste wie vorgesehen arbeiten.",

    themen: [
        {
            id: "netzwerkplanung",
            titel: "Netzwerkplanung",
            erklaerung:
                "Für den Adressbedarf eines neuen Schulraums zählst du gleichzeitig aktive Geräte, feste Adressen für Infrastruktur und die vereinbarte Reserve. Plane für jedes VLAN ein eigenes IP-Netz. Halte auch fest, welche Dienste erreichbar sein müssen, wie viel Kapazität der Uplink braucht und wie du die Anforderungen bei der Abnahme prüfst.",
            merksatz:
                "Zähle Gateway und Reserve mit, bevor du die Netzgröße wählst."
        },
        {
            id: "ipv4",
            titel: "IPv4-Adressierung",
            erklaerung:
                "Eine IPv4-Adresse hat 32 Bit. Das Präfix gibt die Zahl der Netzbits an. Bei /26 lautet die Subnetzmaske 255.255.255.192. Im letzten Oktett beginnen die Blöcke alle 64 Adressen. In einem gewöhnlichen LAN bezeichnen die erste und letzte Adresse des Blocks das Netz und den Broadcast.",
            merksatz:
                "Erst die Netzgrenzen bestimmen, dann die Hostadressen vergeben."
        },
        {
            id: "subnetting",
            titel: "Subnetting",
            erklaerung:
                "Beim Subnetting teilst du einen Adressbereich in kleinere Netze. Für ein gewöhnliches IPv4-LAN mit h Hostbits sind 2ʰ − 2 Adressen nutzbar. Ein /28 hat vier Hostbits, also 14 Hostadressen. Sind drei davon fest vergeben, bleiben höchstens elf für den DHCP-Pool.",
            merksatz:
                "Ein längeres Präfix lässt weniger Hostbits und damit weniger Platz für Geräte."
        },
        {
            id: "vlan",
            titel: "VLANs",
            erklaerung:
                "Ein VLAN trennt den Layer-2-Broadcastverkehr auf einem Switch. Unterricht und Verwaltung können dieselbe Hardware nutzen und trotzdem getrennte Netze bilden. Für Pakete zwischen ihren IP-Subnetzen braucht es Inter-VLAN-Routing über einen Router oder Layer-3-Switch. Regeln legen fest, welche Verbindungen zulässig sind.",
            merksatz:
                "Ein Trunk transportiert VLANs. Zwischen ihren IP-Netzen vermittelt ein Router."
        },
        {
            id: "trunking",
            titel: "VLAN-Trunks",
            erklaerung:
                "Ein Access-Port ordnet im Grundmodell ungetaggte Frames eines Endgeräts einem VLAN zu. Ein 802.1Q-Trunk kann mehrere VLANs über eine Leitung führen. Ein VLAN-Tag kennzeichnet die Zugehörigkeit eines Frames. Prüfe an beiden Enden die Liste der erlaubten VLANs und die Behandlung ungetaggter Frames.",
            merksatz:
                "Für jedes benötigte VLAN müssen beide Enden des Trunks zusammenpassen."
        },
        {
            id: "routing",
            titel: "Routing",
            erklaerung:
                "Die Routingtabelle liefert für eine Ziel-IP den nächsten Schritt. Vergleiche die Zieladresse nur mit aktiven Routen, deren Netz sie enthält. Unter diesen gewinnt das längste passende Präfix. Die IPv4-Standardroute 0.0.0.0/0 greift, wenn es keinen spezielleren Treffer gibt.",
            merksatz:
                "Erst die passenden Netze finden, dann das längste Präfix auswählen."
        },
        {
            id: "dhcp",
            titel: "DHCP",
            erklaerung:
                "Beim ersten Adressbezug über DHCPv4 folgen typischerweise Discover, Offer, Request und ACK. Die Lease gilt für eine bestimmte Zeit. Zum Vergleich mit dem Client gehören auch Netzmaske, Router und DNS-Server. Ein DHCP-Relay vermittelt Anfragen aus anderen Netzen. Über die Relay-Adresse im Feld giaddr kann der Server den passenden Adressbereich wählen.",
            merksatz:
                "Prüfe, aus welchem Netz die Anfrage kommt und welche Werte der Client wirklich nutzt."
        },
        {
            id: "dns",
            titel: "DNS",
            erklaerung:
                "Ein A-Eintrag ordnet einem Namen eine IPv4-Adresse zu, AAAA eine IPv6-Adresse. CNAME verweist auf einen anderen Namen, MX nennt einen Mailserver. Ein Resolver kann Antworten im DNS-Cache speichern. Die TTL in Sekunden begrenzt die reguläre Nutzung einer gespeicherten Antwort. Nach einem Umzug kann vorübergehend noch die alte Adresse erscheinen.",
            merksatz:
                "Vergleiche bei Abweichungen die Antwort des Resolvers mit der zuständigen Zone und prüfe die Restlaufzeit."
        },
        {
            id: "nat",
            titel: "NAT und PAT",
            erklaerung:
                "Quell-NAT ersetzt bei ausgehenden Paketen die Quelladresse. Bei PAT (auch NAPT) bezieht das Gateway zusätzlich die Transportports ein. Nutzen zwei PCs denselben TCP-Quellport zum selben Serverport, braucht das Gateway bei gemeinsamer Außenadresse unterschiedliche Außenports. Die Zuordnungstabelle zeigt, wohin eine Antwort zurückgeht.",
            merksatz:
                "Verfolge auf dem Hinweg die Quelle und auf dem Rückweg das Ziel."
        },
        {
            id: "firewall",
            titel: "Firewalls",
            erklaerung:
                "Eine Firewall prüft je nach Regel unter anderem Richtung, Quellnetz, Zieladresse, Protokoll und Port. Bei einer Anfrage an einen Dienst ist dessen Port der Zielport. Gilt die erste passende Regel, muss eine Ausnahme vor der allgemeineren Regel stehen. Eine zustandsbehaftete Firewall kann zugehörige Antworten erkennen.",
            merksatz:
                "Prüfe die Regeln in der vorgegebenen Reihenfolge und achte auf den Geltungsbereich."
        },
        {
            id: "vpn",
            titel: "VPN",
            erklaerung:
                "Ein Standort-VPN (Site-to-Site) verbindet zwei Netze über ihre Gateways. Beim Fernzugriffs-VPN (Remote Access) baut ein einzelnes Gerät den Tunnel zum Gateway auf. Dort kann eine Regel den Zugriff nach Gruppe, Zielserver und Dienst eingrenzen.",
            merksatz:
                "Wer baut den Tunnel auf und welche Dienste darf die angemeldete Person erreichen?"
        },
        {
            id: "wlan-sicherheit",
            titel: "WLAN und WLAN-Sicherheit",
            erklaerung:
                "Die SSID ist der Name des WLANs. Zum Funkkonzept gehören Abdeckung, Kanalplanung und ein passendes Schutzverfahren wie WPA3 für kompatible Geräte. Im Gästenetz prüfst du zusätzlich die VLAN-Zuordnung und die Regeln für IPv4 und IPv6. Ein Vergleich mit einem erlaubten Zugriff und ein passender Protokolleintrag helfen, eine gewollte Sperre zu belegen.",
            merksatz:
                "Funkverbindung, Netzzuordnung und Zugriffsrechte getrennt prüfen."
        },
        {
            id: "netzwerkdienste",
            titel: "Netzwerkdienste",
            erklaerung:
                "Netzwerkdienste erfüllen unterschiedliche Aufgaben. DHCP liefert die IP-Konfiguration, DNS beantwortet Namensanfragen und ein Webserver stellt Inhalte bereit. Wenn das Portal unter einem Namen ausfällt, vergleiche zuerst die aufgelöste Adresse mit dem Sollwert. Prüfe danach die Erreichbarkeit des vorgesehenen Dienstes.",
            merksatz:
                "Eine erfolgreiche Namensauflösung sagt noch nichts über die Antwort des Webservers aus."
        },
        {
            id: "netzwerkmonitoring",
            titel: "Netzwerküberwachung und Monitoring",
            erklaerung:
                "Für das Monitoring brauchst du Messzeitpunkt, Intervall und Einheit. Bei einem fortlaufenden Fehlerzähler ohne Rücksetzung zeigt die Differenz die neuen Fehler. Für den mittleren Durchsatz teilst du die übertragene Bitmenge durch die Zeit in Sekunden. Bei Vollduplex kannst du Sende- und Empfangsrichtung getrennt mit der jeweiligen Kapazität vergleichen.",
            merksatz:
                "Ein Zählerstand, eine Momentaufnahme und ein Mittelwert beantworten verschiedene Fragen."
        },
        {
            id: "netzwerkdokumentation",
            titel: "Netzwerkdokumentation",
            erklaerung:
                "Die Bestandsdokumentation verknüpft Gerät, Standort, Dose und Switchport mit VLAN, Adressbereich und Gateway. Nach einem Umbau vergleichst du den Plan mit dem tatsächlichen Anschluss. Ziehe die Überwachung auf den produktiven Port um und halte mit Datum fest, welche Verbindung und welcher Alarmweg geprüft wurden.",
            merksatz:
                "Bei einem Portwechsel gehören Portplan, Überwachung und Abnahmenachweis zusammen."
        }
    ]
},
   {
    id: "lf10b",
    nummer: "LF 10b",
    titel: "Serverdienste bereitstellen und Administrationsaufgaben automatisieren",
    kurzTitel: "Server & Automatisierung",

    beschreibung:
        "In diesem Lernfeld geht es um die Planung, Installation, Konfiguration und Administration von Serverdiensten. Außerdem werden wiederkehrende Administrationsaufgaben mithilfe von Skripten und geeigneten Werkzeugen automatisiert.",

    themen: [
        {
            id: "server-grundlagen",
            titel: "Server und Serverrollen",
            erklaerung:
                "Die Rolle hängt von der jeweiligen Verbindung ab. Der Katalogdienst beantwortet die Suche aus dem Browser als Server. Wenn er den Raum bei der Datenbank abfragt, ist er dort der Client. Mehrere Rollen können auf demselben Rechner laufen.",
            merksatz:
                "Wer fordert gerade etwas an und wer liefert es?"
        },
        {
            id: "serverbetriebssysteme",
            titel: "Serverbetriebssysteme",
            erklaerung:
                "Vergleiche bei der Plattformwahl die Freigabe der benötigten Anwendungen, die Dauer der Sicherheitsupdates und die Möglichkeiten zur Wiederherstellung. Prüfe vor einer Umstellung auch, wie lange ein Rückfall auf den alten Stand einschließlich Funktionstest dauert.",
            merksatz:
                "Welche Anforderungen muss die Plattform heute und bis zum Ende der geplanten Nutzung erfüllen?"
        },
        {
            id: "virtualisierung",
            titel: "Virtualisierung",
            erklaerung:
                "Eine virtuelle Maschine (VM) hat ein eigenes Gastbetriebssystem und virtuelle Hardware. Für die Kapazitätsplanung ziehst du zunächst die Reserven des Hosts ab. Teile bei fester Zuteilung jedes verfügbare Budget durch den Bedarf je VM und runde ab.",
            merksatz:
                "Ohne Überbuchung begrenzt die knappste Ressource die Zahl der gleichzeitig nutzbaren VMs."
        },
        {
            id: "hypervisor",
            titel: "Hypervisor",
            erklaerung:
                "Der Hypervisor vermittelt den Gästen den Zugriff auf Prozessorzeit, Arbeitsspeicher und weitere Hardware. Das Betriebssystem jeder VM verwaltet seine Prozesse und Dienste selbst. Ein Ausfall des gemeinsamen physischen Hosts kann mehrere Gäste gleichzeitig treffen.",
            merksatz:
                "Trenne die virtuelle Hardware von der Verwaltung innerhalb des Gasts."
        },
        {
            id: "verzeichnisdienste",
            titel: "Verzeichnisdienste",
            erklaerung:
                "Ein Verzeichnisdienst hält Informationen zu Konten, Gruppen und Computern bereit. Eine Anwendung kann diese Angaben für Zugriffsentscheidungen nutzen. Der Dateidienst stellt die eigentlichen Ordner bereit. DNS hilft dabei, den zuständigen Server zu finden.",
            merksatz:
                "Unterscheide Namensauflösung, Anmeldung und Zugriff auf eine Datei."
        },
        {
            id: "active-directory",
            titel: "Active Directory",
            erklaerung:
                "Active Directory Domain Services (AD DS) verwaltet unter anderem Benutzer, Computer und Gruppen in einer Domäne. Eine Organisationseinheit (OU) strukturiert die Objekte und kann den Geltungsbereich einer Gruppenrichtlinie bestimmen. Sicherheitsgruppen bündeln Zugriffsrechte.",
            merksatz:
                "In welcher OU liegt das Objekt und über welche Gruppen erhält es Rechte?"
        },
        {
            id: "benutzer-gruppen",
            titel: "Benutzer und Gruppen",
            erklaerung:
                "Ein persönliches Konto kann über Sicherheitsgruppen Rechte für verschiedene Aufgaben erhalten. Prüfe bei einem Teamwechsel, welche Mitgliedschaften hinzukommen und welche entfallen. Eine zusätzliche Lesegruppe entfernt kein bestehendes Änderungsrecht.",
            merksatz:
                "Prüfe nach dem Wechsel mit einer neuen Anmeldung sowohl erlaubte als auch gesperrte Aktionen."
        },
        {
            id: "berechtigungen-server",
            titel: "Berechtigungen und Freigaben",
            erklaerung:
                "Beim Zugriff über eine Windows-Freigabe müssen die effektiven Freigaberechte und die Rechte des NTFS-Dateisystems die gewünschte Aktion zulassen. Erlaubt nur eine Ebene das Ändern, bleibt das Speichern über die Freigabe gesperrt.",
            merksatz:
                "Prüfe Lesen und Ändern auf beiden Ebenen getrennt."
        },
        {
            id: "dateidienste",
            titel: "Datei- und Freigabedienste",
            erklaerung:
                "Der Dateiserver stellt Dateien im Schulnetz über SMB bereit. Eine Laufwerkszuordnung macht die Freigabe im Explorer sichtbar. Ob die Arbeit damit gelingt, zeigt ein Test mit dem vorgesehenen Konto direkt an der Datei.",
            merksatz:
                "Prüfe erst den Pfad, dann den Lesezugriff und bei Bedarf das Speichern."
        },
        {
            id: "gruppenrichtlinien",
            titel: "Gruppenrichtlinien",
            erklaerung:
                "Ein Gruppenrichtlinienobjekt (GPO) enthält Benutzer- und Computereinstellungen. Prüfe, wo das jeweilige Konto liegt und welche Verknüpfungen gelten. Bei normaler Vererbung kann die untergeordnete OU eine Einstellung der übergeordneten OU überschreiben.",
            merksatz:
                "Prüfe vor dem Vergleich der Werte den Geltungsbereich und mögliche Ausnahmen."
        },
        {
            id: "powershell",
            titel: "PowerShell",
            erklaerung:
                "Get-Process liefert laufende Prozesse. Get-Service liefert unter Windows auch gestoppte Dienste. In der Pipeline reicht PowerShell Objekte weiter. Where-Object filtert nach Eigenschaften, Select-Object wählt Eigenschaften aus. Mit -ExpandProperty erhältst du direkt den jeweiligen Wert.",
            merksatz:
                "Welche Objekte gehen in die Pipeline, welche passieren den Filter und was gibt der letzte Schritt aus?"
        },
        {
            id: "skripting",
            titel: "Skripting und Automatisierung",
            erklaerung:
                "Ein Probelauf kann doppelte Kennungen und unvollständige Eingaben sichtbar machen. Ein wiederholbares Skript vergleicht den Bestand mit dem Sollzustand und ändert nur Abweichungen. Protokolliere den Erfolg oder Fehler je Ziel und gleiche die eindeutigen Namen mit der Soll-Liste ab.",
            merksatz:
                "Hundert Ergebniszeilen können weniger als hundert verschiedene Ziele abdecken."
        },
        {
            id: "backup-server",
            titel: "Backup und Wiederherstellung",
            erklaerung:
                "Sichere die benötigten Daten und den dazu passenden Konfigurationsstand. Stelle den Dienst in einer getrennten Testumgebung wieder her. Prüfe mit einem bekannten Datensatz, ob die Anwendung das erwartete Ergebnis liefert. Miss die Dauer bis zur geprüften Nutzbarkeit.",
            merksatz:
                "Plane beim Rückfall die Zeit für Wiederherstellung und Funktionstest zusammen ein."
        },
        {
            id: "server-monitoring",
            titel: "Serverüberwachung",
            erklaerung:
                "Vergleiche die Antwortzeiten der Anwendung mit der Auslastung einzelner Ressourcen im selben Zeitraum. Bei knappem Plattenplatz kannst du aus der täglichen Abnahme abschätzen, wann die Warnschwelle erreicht wird. Prüfe die Ursache anhand weiterer Messwerte.",
            merksatz:
                "Eine auffällige Messung ist ein Hinweis. Vergleiche sie mit einer Phase normalen Betriebs."
        },
        {
            id: "server-dokumentation",
            titel: "Serverdokumentation",
            erklaerung:
                "Ein Betriebsprotokoll nennt Systeme, Rollen, Abhängigkeiten, Zuständigkeiten und Berechtigungen. Halte normale Messwerte, Alarmwege und den letzten geprüften Wiederanlauf fest. Dokumentiere auch befristete Ausnahmen von den Gruppenrechten.",
            merksatz:
                "Kann die Vertretung erkennen, was betroffen ist, wer entscheidet und welche Gegenprobe den Erfolg belegt?"
        }
    ]
},
    {
    id: "lf11b",
    nummer: "LF 11b",
    titel: "Betrieb und Sicherheit vernetzter Systeme gewährleisten",
    kurzTitel: "Betrieb & IT-Sicherheit",

    beschreibung:
        "In diesem Lernfeld geht es darum, vernetzte IT-Systeme sicher und zuverlässig zu betreiben. Dazu gehören Systemhärtung, Patchmanagement, Firewall- und Berechtigungskonzepte, Protokollierung, Monitoring, Schwachstellenmanagement, Verschlüsselung sowie der Umgang mit Sicherheitsvorfällen.",

    themen: [
        {
            id: "systemhaertung",
            titel: "Systemhärtung",
            erklaerung:
                "Vergleiche die laufenden Dienste, Konten und Einstellungen mit dem freigegebenen Sollprofil. Entferne oder deaktiviere ungenutzte Funktionen nach Prüfung ihrer Abhängigkeiten. Kontrolliere danach, ob der Katalog noch alle benötigten Aufgaben erfüllt.",
            merksatz:
                "Jeder aktive Dienst braucht einen Zweck. Prüfe nach der Änderung auch die benötigten Funktionen."
        },
        {
            id: "patchmanagement",
            titel: "Patchmanagement",
            erklaerung:
                "Beim Patchmanagement ermittelst du die betroffenen Geräte, planst die Reihenfolge und testest die Korrektur. Plane bei Bedarf einen Neustart und einen Weg zurück zum vorherigen Stand ein. Vergleiche anschließend die aktive Version und prüfe eine typische Aufgabe.",
            merksatz:
                "Download, Installation und wirksame Aktualisierung sind drei verschiedene Zustände."
        },
        {
            id: "schwachstellenmanagement",
            titel: "Schwachstellenmanagement",
            erklaerung:
                "Vergleiche den betroffenen Versionsbereich eines Herstellerhinweises mit dem Bestand. Beurteile die Dringlichkeit nach Risiko und Bedeutung des jeweiligen Systems. Dokumentiere vorübergehende Schutzmaßnahmen und prüfe die Wirkung der Korrektur.",
            merksatz:
                "Ein Wartungsnetz kann das Risiko begrenzen. Für den Abschluss brauchst du einen Beleg für die Behebung."
        },
        {
            id: "firewall-regeln",
            titel: "Firewall und Regelwerke",
            erklaerung:
                "Für eine Verbindungsfreigabe prüfst du gemeinsam Quelle, Ziel, Protokoll und Zielport. TCP und UDP können dieselbe Portnummer für verschiedene Dienste verwenden. Beim Schulauftrag bleiben alle nicht ausdrücklich freigegebenen Wege gesperrt.",
            merksatz:
                "Prüfe bei einer Regel auch, welche zusätzlichen Verbindungen sie erlauben würde."
        },
        {
            id: "netzsegmentierung",
            titel: "Netzsegmentierung",
            erklaerung:
                "VLANs können Schulgeräte und Gäste trennen. Regeln an den Übergängen bestimmen, welche Dienste erreichbar sind. Vergleiche einen erlaubten Aufruf mit dem gesperrten Aufruf desselben Ziels und dem passenden Firewall-Eintrag. Beachte IPv4 und IPv6.",
            merksatz:
                "Ein fehlgeschlagener Abruf kann auch an einer Störung liegen. Eine Gegenprobe hilft bei der Zuordnung."
        },
        {
            id: "berechtigungskonzepte",
            titel: "Berechtigungskonzepte",
            erklaerung:
                "Leite aus der Aufgabe eine Rolle mit möglichst wenigen Rechten ab. Lege fest, welche Aktion auf welchen Daten erlaubt ist. Für das Praktikum kann die Anzeige offener Tickets des eigenen Teams ausreichen. Prüfe auch, ob gesperrte Aktionen tatsächlich abgewiesen werden.",
            merksatz:
                "Wer darf was mit welchen Daten tun?"
        },
        {
            id: "authentifizierung",
            titel: "Authentifizierung",
            erklaerung:
                "Eine Kennung nennt die Identität, ein Nachweis bestätigt sie. Mehrfaktor-Authentifizierung kombiniert unterschiedliche Faktorarten wie Wissen und Besitz. Passwort und PIN gehören beide zu Wissen. Die Autorisierung regelt danach die erlaubten Aktionen.",
            merksatz:
                "Zähle die unterschiedlichen Faktorarten, nicht die Eingabefelder."
        },
        {
            id: "verschluesselung",
            titel: "Verschlüsselung",
            erklaerung:
                "Bei HTTPS schützt TLS die übertragenen Nutzdaten vor Mitlesen und unbemerkten Änderungen. Der Client prüft außerdem die Identität des Servers. Sobald der Helpdesk eine Datei lokal ablegt, braucht diese Kopie einen passenden eigenen Schutz.",
            merksatz:
                "Wo beginnt und endet die geschützte Verbindung?"
        },
        {
            id: "zertifikate-pki",
            titel: "Zertifikate und PKI",
            erklaerung:
                "Ein Serverzertifikat verbindet eine Identität mit einem öffentlichen Schlüssel. Prüfe den Zielnamen im Feld Subject Alternative Name (SAN), die Gültigkeitsdauer und die Vertrauenskette. Bei unterstützten Platzhaltern deckt *.schule.example genau eine zusätzliche Namensebene ab.",
            merksatz:
                "Ein bestätigter Servername sagt noch nichts über die Schreibrechte des angemeldeten Kontos aus."
        },
        {
            id: "logging",
            titel: "Logging und Ereignisprotokolle",
            erklaerung:
                "Ein Ereignisprotokoll hält Zeitpunkt, Quelle, Vorgang, betroffenes Objekt und Ergebnis fest. Vergleiche bei mehreren Systemen auch die Zeitbasis. Achte darauf, ob der Dienst eine Änderung nur angefordert oder bereits bestätigt hat.",
            merksatz:
                "Suche den Eintrag mit der passenden Geräte-ID und dem Ergebnis der Aktion."
        },
        {
            id: "monitoring-sicherheit",
            titel: "Monitoring",
            erklaerung:
                "Monitoring wertet Messwerte und Ereignisse nach Regeln aus. Bei einem Schwellwert zählen die genaue Vergleichsbedingung und die Zahl aufeinanderfolgender Messungen. Eine Prüfung der Gerätesuche zeigt zusätzlich, ob der Dienst aus Sicht des Helpdesks funktioniert.",
            merksatz:
                "Prüfe, wann die Zählung beginnt, wann sie zurückgesetzt wird und wer den Alarm erhält."
        },
        {
            id: "ids-ips",
            titel: "IDS und IPS",
            erklaerung:
                "Ein Intrusion Detection System (IDS) erkennt verdächtige Ereignisse und meldet sie. Ein Intrusion Prevention System (IPS) kann je nach Regel und Betriebsart auch eingreifen. Vergleiche Meldung, protokollierte Aktion und Ergebnis beim Dienst.",
            merksatz:
                "Ein Alarm belegt eine Erkennung. Für eine Blockierung brauchst du einen Nachweis der Aktion."
        },
        {
            id: "backup-wiederherstellung",
            titel: "Backup und Wiederherstellung",
            erklaerung:
                "Eine differenzielle Sicherung enthält die Änderungen seit der letzten Vollsicherung. Bei täglicher inkrementeller Sicherung brauchst du im einfachen Modell alle Zwischenschritte seit dem Vollstand. Prüfe bei einem Wiederherstellungstest Datenstand und Nutzbarkeit.",
            merksatz:
                "Das RPO begrenzt den tolerierten Datenverlust in Zeit. Das RTO begrenzt die angestrebte Dauer bis zum Wiederanlauf."
        },
        {
            id: "security-incident",
            titel: "Umgang mit Sicherheitsvorfällen",
            erklaerung:
                "Melde einen Verdacht früh über den internen Meldeweg. Begrenze Schäden nach dem Vorfallplan und sichere relevante Belege zugriffsgeschützt. Trenne Beobachtungen von Vermutungen. Überprüfe nach der Wiederherstellung die Funktion und werte den Verlauf aus.",
            merksatz:
                "Halte fest, was wann geschah, was bereits veranlasst wurde und was noch offen ist."
        },
        {
            id: "hochverfuegbarkeit",
            titel: "Verfügbarkeit und Ausfallsicherheit",
            erklaerung:
                "Prüfe, welche Komponenten gemeinsam ausfallen können. Zwei virtuelle Maschinen auf demselben Host teilen dessen Ausfallrisiko. Bei einer Übernahme müssen die Nutzer den Ersatzdienst auch erreichen können. Kontrolliere zusätzlich die Richtigkeit der Daten.",
            merksatz:
                "Eine zweite Instanz kann den Betrieb fortsetzen und dabei denselben Datenfehler enthalten."
        }
    ]
},
    {
    id: "lf12b",
    nummer: "LF 12b",
    titel: "Kundenauftrag durchführen",
    kurzTitel: "Systemintegration & Projekte",

    beschreibung:
        "In diesem Lernfeld geht es darum, einen Kundenauftrag von der Anforderungsanalyse über die Planung und technische Umsetzung bis zur Abnahme und Dokumentation durchzuführen. Dabei werden technische, wirtschaftliche und organisatorische Aspekte miteinander verbunden.",

    themen: [
        {
            id: "kundenauftrag",
            titel: "Kundenauftrag",
            erklaerung:
                "Im Auftrag hältst du mit der Schule fest, wer welches Ergebnis bis wann braucht. Grenze den einmaligen Aufbau des Gerätekatalogs von der laufenden Pflege und einer späteren Erweiterung ab.",
            merksatz:
                "Wo endet der Auftrag und wer übernimmt danach?"
        },
        {
            id: "anforderungsanalyse",
            titel: "Anforderungsanalyse",
            erklaerung:
                "Lass dir zeigen, wie der Helpdesk heute einen Raum sucht. Kläre Eingabe, erwartetes Ergebnis und zulässige Wartezeit. Unterscheide Pflichtfunktionen von Wünschen, bevor du Angebote vergleichst.",
            merksatz:
                "Eine gute Anforderung lässt sich an einem konkreten Fall prüfen."
        },
        {
            id: "ist-soll-analyse",
            titel: "Ist- und Soll-Zustand",
            erklaerung:
                "Halte bei der Bestandsaufnahme belegte Fakten und offene Fragen getrennt fest. Zwei Listen mit unterschiedlichen Räumen belegen einen Widerspruch. Das Ziel ist ein bestätigter Raum je Gerät. Plane den Aufwand für die Klärung mit ein.",
            merksatz:
                "Was ist belegt, was soll sich ändern und welche Arbeit liegt dazwischen?"
        },
        {
            id: "projektplanung",
            titel: "Projektplanung",
            erklaerung:
                "Ein Projektstrukturplan zerlegt den Auftrag in Arbeitspakete. Halte je Paket Ergebnis, Verantwortung, Aufwand und Prüfkriterium fest. Prüfe für den Terminplan zusätzlich, welche Vorarbeiten und Personen du brauchst.",
            merksatz:
                "Ein Arbeitspaket ist fertig, wenn sein Ergebnis die vereinbarten Kriterien erfüllt."
        },
        {
            id: "projektphasen",
            titel: "Projektphasen",
            erklaerung:
                "IT-Projekte können in verschiedene Phasen gegliedert werden, beispielsweise Analyse, Planung, Umsetzung, Test, Übergabe und Abschluss.",
            merksatz:
                "Ein Projekt wird Schritt für Schritt vom Auftrag zur fertigen Lösung geführt."
        },
        {
            id: "zeitplanung",
            titel: "Zeit- und Ressourcenplanung",
            erklaerung:
                "Eine Stunde Arbeit zu zweit kostet zwei Personenstunden. Können unabhängige Teams parallel starten, wartet der nächste gemeinsame Schritt auf das langsamere Team. Der Gesamtpuffer zeigt, wie weit sich ein Vorgang ohne späteres Projektende verschieben lässt.",
            merksatz:
                "Für den Aufwand addierst du die Arbeit. Für den Endtermin verfolgst du die Abhängigkeiten."
        },
        {
            id: "risikomanagement",
            titel: "Projektrisiken",
            erklaerung:
                "Schätze für jedes Risiko Eintrittswahrscheinlichkeit und Auswirkung. Multipliziere beide für den erwarteten Zusatzaufwand oder Schaden. Lege fest, wer vorbeugt und wie das Team bei Eintritt reagiert.",
            merksatz:
                "Eine mögliche Verspätung ist ein Risiko. Für eine eingetretene Verspätung brauchst du einen angepassten Plan."
        },
        {
            id: "loesungskonzept",
            titel: "Technisches Lösungskonzept",
            erklaerung:
                "Zeige für jede Anforderung, wie die Lösung sie erfüllt. Bei einem mobilen Gerät bleibt die Inventarnummer fest, der Raum ist veränderlich. Lege außerdem fest, wer die Daten ansehen und wer sie ändern darf.",
            merksatz:
                "Begründe technische Entscheidungen mit der Aufgabe, die sie lösen."
        },
        {
            id: "wirtschaftlichkeit-projekt",
            titel: "Wirtschaftlichkeit",
            erklaerung:
                "Prüfe zuerst Muss-Kriterien und Budget. Beim Kostenvergleich über dieselbe Nutzungsdauer zählen Einrichtung, laufender Betrieb und Wartung. Beachte Freijahre und bereits enthaltene Leistungen. Berücksichtige erwartete Ausfallkosten, wenn das vereinbart ist.",
            merksatz:
                "Einmalige und wiederkehrende Kosten getrennt rechnen, dann für denselben Zeitraum vergleichen."
        },
        {
            id: "projektdurchfuehrung",
            titel: "Technische Umsetzung",
            erklaerung:
                "Richte den Katalog ein, ordne die Rollen zu und teste den Import. Vereinbare vor der Umstellung einen Rückfallplan (Rollback) mit Abbruchbedingung, Zeit für die Rücksicherung und anschließender Kontrolle.",
            merksatz:
                "Halte im Zeitfenster genügend Zeit für die Rückkehr zum geprüften Stand frei."
        },
        {
            id: "tests",
            titel: "Tests und Funktionsprüfung",
            erklaerung:
                "Leite aus der Anforderung einen Testfall ab. Halte Ausgangslage, Rolle, Schritte und Soll-Ergebnis vorab fest. Vergleiche danach das Ist-Ergebnis damit. Prüfe nach einer Korrektur denselben Ablauf erneut.",
            merksatz:
                "Eine Erfolgsmeldung beim Speichern belegt noch nicht, dass die Änderung nach der nächsten Anmeldung sichtbar ist."
        },
        {
            id: "abnahme",
            titel: "Abnahme",
            erklaerung:
                "Die Schule entscheidet anhand der vereinbarten Kriterien über die Abnahme. Im Abnahmeprotokoll stehen Entscheidung, offene Punkte und die Vereinbarung, wer bis wann nachbessert und wie der Nachtest erfolgt.",
            merksatz:
                "Das Testprotokoll liefert die Befunde. Die Abnahme hält die Entscheidung des Auftraggebers fest."
        },
        {
            id: "projektdokumentation",
            titel: "Projektdokumentation",
            erklaerung:
                "Erkläre im Projektbericht den Bedarf, die verglichenen Lösungen, deine Entscheidung und deinen Eigenanteil. Verknüpfe Änderungen mit Testergebnissen und halte die Betriebsanleitung auf dem tatsächlich übergebenen Stand.",
            merksatz:
                "Was hast du selbst entschieden, warum und mit welchem nachprüfbaren Ergebnis?"
        },
        {
            id: "kundenuebergabe",
            titel: "Übergabe und Einweisung",
            erklaerung:
                "Übe mit jeder Gruppe ihre späteren Aufgaben. Das Sekretariat sucht ein Gerät, der Helpdesk ändert den Raum und die Schul-IT führt einen Import durch. Halte Ansprechpartner und Ablageort der aktuellen Anleitungen fest.",
            merksatz:
                "Die Übergabe gelingt, wenn die Beteiligten ihre Aufgaben selbstständig ausführen können."
        },
        {
            id: "projektabschluss",
            titel: "Projektabschluss und Reflexion",
            erklaerung:
                "Trenne im Plan-Ist-Vergleich Termin, Arbeitsaufwand und Ergebnis. Prüfe, welche Verzögerungen durch Wartezeiten entstanden. Unterscheide für die nächste Schätzung zwischen einmaliger Vorbereitung und Aufwand je Gerät.",
            merksatz:
                "Übernimm aus dem Rückblick eine konkrete Verbesserung für den nächsten Auftrag."
        }
    ]
},
    
];
