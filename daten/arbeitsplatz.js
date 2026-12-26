// Ausgewählte Unterrichtsaufgaben aus Kapitel 1 und 2. Die Quell-IDs beziehen sich auf die Lernpakete.
const arbeitsplatzModule = [
    {
        id: "PRO_07",
        version: "v01",
        position: 1,
        kapitel: 1,
        titel: "Zeitmanagement und Lernen",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: [],
        bezug: ["Grundlage"],
        ziel: "Einen Lernblock mit messbarem Ergebnis planen.",
        quelle: {"paket":"M2335", "aufgabe":"A5", "seite":2},
        themen: [],
        fragen: ["PRO_07-Q1", "PRO_07-Q2", "PRO_07-Q3"],
        lektion: [
            "Formuliere zuerst, was du am Ende zeigen kannst. Mit SMART prüfst du, ob dein Ziel spezifisch, messbar, attraktiv, realistisch und terminiert ist. „Heute lerne ich Hardware“ lässt offen, woran du den Erfolg erkennst.",
            "Teile das Ziel in kleine Aufgaben mit einem sichtbaren Ergebnis. Schließe deine Unterlagen nach dem Üben und rufe das Wissen später noch einmal ab. Notiere, was du nachschlagen musstest."
        ],
        karte: {
            frage: "Was macht ein Lernziel prüfbar?",
            antwort: "Eine konkrete Handlung, ein Maßstab und ein Termin."
        },
        offen: {
            frage: "Welches Ziel lässt sich prüfen – „Netze lernen“ oder „bis Freitag vier von fünf Subnetzen richtig berechnen“?",
            antwort: "Das zweite Ziel nennt eine Aufgabe, eine Mindestleistung und einen Termin."
        },
        praxis: {
            titel: "Inventar in zwei Etappen",
            frage: "Plane zwei kurze Einheiten für dein Geräteinventar und eine spätere Wiederholung.",
            antwort: "Heute, 15 Minuten – Ich erstelle eine Tabelle mit Gerätenummer, Typ, Raum und Zustand. Danach, 20 Minuten – Ich erfasse drei fiktive PCs und prüfe, ob jede Nummer eindeutig ist.\n\nMorgen – Ich zeichne die Tabelle aus dem Gedächtnis. Vier passende Spalten und drei unterschiedliche Nummern sind mein Prüfkriterium.",
            kriterium: "Jede Einheit nennt ein Ergebnis. Die Wiederholung prüft es ohne Unterlagen."
        }
    },
    {
        id: "REC_04",
        version: "v01",
        position: 2,
        kapitel: 1,
        titel: "Bruchrechnung",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: [],
        bezug: ["Grundlage"],
        ziel: "Bruchteile in Dezimalzahlen und Prozent umrechnen.",
        quelle: {"paket":"M2335", "aufgabe":"A9", "seite":3},
        themen: [],
        fragen: ["REC_04-Q1", "REC_04-Q2", "REC_04-Q3"],
        lektion: [
            "Der Nenner gibt die Zahl gleich großer Teile an. Der Zähler sagt, wie viele du davon betrachtest. Sechs von zwölf Ports ergeben 6/12. Teile beide Zahlen durch sechs, um auf 1/2 zu kürzen.",
            "Für die Prozentangabe multiplizierst du die Dezimalzahl mit 100. Genauigkeit zählt dabei. 1/3 ergibt 0,333… und gerundet 0,33. Multiplizierst du den gerundeten Wert mit drei, erhältst du nur 0,99."
        ],
        karte: {
            frage: "Wie wird ein Bruch zur Dezimalzahl?",
            antwort: "Zähler durch Nenner teilen."
        },
        offen: {
            frage: "Welcher Anteil sind 3 von 8 belegten Ports in Prozent?",
            antwort: "3 geteilt durch 8 ergibt 0,375, also 37,5 %."
        },
        praxis: {
            titel: "Portbelegung im Netzwerkschrank",
            frage: "Zeichne einen Switch mit 24 Ports und markiere drei Viertel als belegt.",
            antwort: "Teile die 24 Ports in vier Gruppen mit je sechs Anschlüssen auf. Markiere die ersten drei Gruppen. 3 × 6 = 18 Ports sind belegt. Sechs bleiben frei. Die Anteile betragen 75 % und 25 %.",
            kriterium: "18 Ports sind belegt, sechs frei. Beide Anteile ergeben zusammen 100 %."
        }
    },
    {
        id: "REC_02",
        version: "v01",
        position: 3,
        kapitel: 1,
        titel: "Dreisatz und Prozent",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: ["REC_04"],
        bezug: ["AP1 · Arbeitsplatz", "AP2 · WiSo"],
        ziel: "Grundwerte und aufeinanderfolgende Rabatte berechnen.",
        quelle: {"paket":"M2350", "aufgabe":"A10", "seite":4},
        themen: [["lf02", "wirtschaftlichkeit"]],
        fragen: ["REC_02-Q1", "REC_02-Q2", "REC_02-Q3"],
        lektion: [
            "Beim proportionalen Dreisatz rechnest du zuerst auf eine Einheit zurück. Drei gleiche Adapter kosten zusammen 45 €. Einer kostet 15 €, fünf kosten 75 €. Voraussetzung ist ein gleichbleibender Stückpreis.",
            "Bei einer Preissenkung um 15 % bleiben 85 % des Grundwerts. Multipliziere also mit 0,85. Bei mehreren Rabatten wird der reduzierte Preis zum neuen Grundwert."
        ],
        karte: {
            frage: "Was ist der Grundwert?",
            antwort: "Die Bezugsgröße, die 100 % entspricht."
        },
        offen: {
            frage: "Kostet ein Gerät nach zweimal 10 % Rabatt auf 500 € noch 400 €?",
            antwort: "Nein. Der zweite Rabatt gilt für 450 €. Es bleiben 405 €."
        },
        praxis: {
            titel: "Zwei Rabattangebote",
            frage: "Vergleiche bei 800 € Listenpreis einen Rabatt von 20 % mit zwei aufeinanderfolgenden Rabatten von 10 %.",
            antwort: "Einmal 20 % – 800 € × 0,80 = 640 €.\n\nZweimal 10 % – Erst sinkt der Preis auf 720 €. Der zweite Rabatt beträgt nur noch 72 €. Das ergibt 648 €. Der Gesamtrabatt beträgt 19 %. Das erste Angebot spart weitere 8 €.",
            kriterium: "Die Endpreise sind 640 € und 648 €. Du kannst den Unterschied von 8 € erklären."
        }
    },
    {
        id: "PC_01",
        version: "v01",
        position: 4,
        kapitel: 1,
        titel: "Rechneraufbau und Zahlensysteme",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: [],
        bezug: ["AP1 · Arbeitsplatz", "AP2 · IT-Systeme"],
        ziel: "Komponenten erklären und eine Konfiguration begründen.",
        quelle: {"paket":"M2344", "aufgabe":"A2", "seite":1},
        themen: [["lf02", "hardwarekomponenten"],["lf02", "prozessor"],["lf02", "arbeitsspeicher"],["lf02", "massenspeicher"]],
        ap1: "auswahl",
        fragen: ["lf02q003", "lf02q006", "PC_01-Q3"],
        lektion: [
            "Die CPU führt Befehle aus. Im RAM liegen aktuell benötigte Programme und Daten. Auf der SSD bleiben gespeicherte Dateien beim Ausschalten erhalten. Gegen einen Ausfall der SSD brauchst du eine unabhängige Sicherung.",
            "Jede Binärstelle hat zwei mögliche Zustände. Von rechts nach links haben die Stellen die Werte 1, 2, 4, 8 und so weiter. Die Binärzahl 1010 entspricht 8 + 2 = 10. Acht Stellen ergeben ein Byte."
        ],
        karte: {
            frage: "Welcher Speicher verliert seinen üblichen Arbeitsinhalt beim Ausschalten?",
            antwort: "Der flüchtige Arbeitsspeicher, etwa DRAM."
        },
        offen: {
            frage: "Wie viele verschiedene Werte lassen sich mit acht Bits darstellen?",
            antwort: "Zwei hoch acht ergibt 256 Werte, vorzeichenlos von 0 bis 255."
        },
        praxis: {
            titel: "Büro oder Virtualisierung?",
            frage: "Vergleiche eine Bürostation mit einem Rechner für mehrere virtuelle Maschinen. Nenne je zwei Bauteile und begründe deine Wahl. Jede der drei virtuellen Maschinen braucht 8 GB RAM.",
            antwort: "Beispiel für Büroarbeit – 16 GB RAM für mehrere Anwendungen und eine SSD mit 512 GB für Programme und lokale Arbeitsdateien.\n\nBeispiel für drei VMs mit je 8 GB – Die Gäste brauchen schon 24 GB RAM. Mit Reserve für das Hostsystem plane ich hier 48 GB und eine größere SSD für die virtuellen Laufwerke. Zusätzlich prüfe ich die Zahl der gleichzeitig benötigten CPU-Kerne.",
            kriterium: "Nenne pro Profil mindestens zwei Bauteile und begründe die jeweilige Dimensionierung."
        }
    },
    {
        id: "REC_01",
        version: "v01",
        position: 5,
        kapitel: 1,
        titel: "Datenraten und Speicher",
        niveau: "Anwendung",
        minuten: 45,
        vorwissen: ["PC_01", "REC_02"],
        bezug: ["AP1 · Arbeitsplatz", "AP2 · Netzwerke", "AP2 · IT-Systeme"],
        ziel: "Datenmenge, Datenrate und Übertragungszeit auseinanderhalten.",
        quelle: {"paket":"M2350", "aufgabe":"A3", "seite":1},
        themen: [["lf02", "massenspeicher"],["lf03", "uebertragungsmedien"]],
        referenzen: [["abkuerzungen", "raid"]],
        fragen: ["REC_01-Q1", "REC_01-Q2", "REC_01-Q3"],
        lektion: [
            "Unterscheide Datenmenge und Datenrate. MB steht für Megabyte, Mbit/s für Megabit pro Sekunde. Hier rechnen wir dezimal mit 1 GB = 1.000 MB. 1 GiB entspricht dagegen 1.024 MiB.",
            "Teile die Datenmenge in Bit durch die nutzbare Rate in Bit pro Sekunde. Bei 1,5 GB und 100 Mbit/s Nutzdurchsatz dauert die Übertragung 12.000 Mbit ÷ 100 Mbit/s = 120 Sekunden. Bei einer bloßen Nennrate kann die tatsächliche Übertragung länger dauern."
        ],
        karte: {
            frage: "Wie viele Bit enthält ein Byte?",
            antwort: "Acht Bit."
        },
        offen: {
            frage: "Wie lange dauern 750 MB bei konstanten 100 Mbit/s ohne Zusatzaufwand, dezimal gerechnet?",
            antwort: "750 mal 8 geteilt durch 100 ergibt 60 Sekunden."
        },
        praxis: {
            titel: "Übertragung mit begrenztem Durchsatz",
            frage: "Wie lange dauert die Übertragung von 750 MB bei einer Nennrate von 100 Mbit/s, wenn nur 80 % davon für die Nutzdaten verfügbar sind?",
            antwort: "Für 750 MB fallen 6.000 Mbit an. Der Nutzdurchsatz beträgt 100 Mbit/s × 0,8 = 80 Mbit/s. Also dauert es 6.000 Mbit ÷ 80 Mbit/s = 75 s. Das sind 15 Sekunden mehr als bei voller Nutzrate.",
            kriterium: "Du unterscheidest Nennrate und Nutzdurchsatz. Mit 80 Mbit/s ergeben sich 75 Sekunden."
        }
    },
    {
        id: "PC_02",
        version: "v01",
        position: 6,
        kapitel: 1,
        titel: "Energie und Barrierefreiheit",
        niveau: "Anwendung",
        minuten: 45,
        vorwissen: ["PC_01", "REC_02"],
        bezug: ["AP1 · Arbeitsplatz"],
        ziel: "Ergonomie, Bedienbarkeit und Energiebedarf in Abnahmekriterien übersetzen.",
        quelle: {"paket":"M2344", "aufgabe":"A12", "seite":4},
        themen: [["lf02", "ergonomie"],["lf02", "energieeffizienz"],["lf12b", "abnahme"]],
        fragen: ["lf02q014", "PC_02-Q2", "PC_02-Q3"],
        lektion: [
            "Eine Anforderung wird prüfbar, wenn du Tätigkeit, erwartetes Ergebnis und Testweg benennst. Prüfe bei Tastaturbedienung die Reihenfolge der Elemente, den sichtbaren Fokus und das Auslösen einer Aktion.",
            "Für die Energierechnung gehört zu jeder Leistungsangabe eine Nutzungsdauer. Ein Gerät mit 0,05 kW verbraucht in sechs Stunden 0,30 kWh. Bei wechselnder Leistungsaufnahme berechnest du jeden Betriebszustand einzeln."
        ],
        karte: {
            frage: "Wie wird aus Leistung eine Energiemenge?",
            antwort: "Leistung in kW mit der Betriebsdauer in Stunden multiplizieren."
        },
        offen: {
            frage: "Welche Energie benötigt ein 60-W-Gerät bei acht Stunden konstanter Leistung?",
            antwort: "0,06 kW mal 8 h ergibt 0,48 kWh."
        },
        praxis: {
            titel: "Arbeitsplatz ohne Maus abnehmen",
            frage: "Entwirf eine Abnahme für einen Arbeitsplatz, der ohne Maus bedienbar sein soll. Notiere fünf prüfbare Kriterien, darunter den sichtbaren Fokus und das Verhalten nach dem Energiesparen.",
            antwort: "Testfall – Mit der Tastatur ein Ticket öffnen, ausfüllen und absenden. Prüfe fünf Punkte. Alle Felder sind erreichbar. Der Fokus bleibt sichtbar. Die Reihenfolge ist sinnvoll. Das Ticket lässt sich per Tastatur absenden. Nach dem Aufwecken aus dem Energiesparmodus ist die Tastatur wieder bedienbar.\n\nHalte je Punkt Soll, beobachtetes Ist und Ergebnis fest. Ein fehlender Fokus wird als Mangel protokolliert.",
            kriterium: "Eine typische Tätigkeit lässt sich vollständig per Tastatur ausführen. Fokus und Ergebnis sind dokumentiert."
        }
    },
    {
        id: "PC_03",
        version: "v01",
        position: 7,
        kapitel: 1,
        titel: "Arbeitsschutz und physische Sicherheit",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: ["PC_02"],
        bezug: ["AP1 · Arbeitsplatz"],
        ziel: "Physische Zugänge und Gefährdungen am Arbeitsplatz unterscheiden.",
        quelle: {"paket":"M2335", "aufgabe":"A9", "seite":3},
        themen: [["lf04", "zutritt-zugang-zugriff"],["lf02", "ergonomie"]],
        fragen: ["lf04q011", "lf04q025", "PC_03-Q3"],
        lektion: [
            "Prüfe bei einer Arbeitsplatzbegehung zuerst die Umgebung. Ein loses Kabel im Laufweg ist eine Stolperstelle. Ein unverschlossener Technikraum betrifft den Zutritt. Die beiden Beobachtungen brauchen unterschiedliche Maßnahmen.",
            "Zutritt regelt, wer einen Raum betreten darf. Zugang regelt die Anmeldung an einem System. Zugriff regelt, welche Dateien oder Funktionen eine angemeldete Person nutzen darf."
        ],
        karte: {
            frage: "Was bedeutet Zutritt im Schutzkonzept?",
            antwort: "Der physische Zugang zu einem Raum oder Bereich."
        },
        offen: {
            frage: "Ein externer Dienstleister braucht nur den Besprechungsraum. Braucht er dauerhaft Zugang zum Serverraum?",
            antwort: "Nein. Aus der Aufgabe ergibt sich dafür kein Bedarf."
        },
        praxis: {
            titel: "Besucher- und Technikbereich trennen",
            frage: "Skizziere einen Bürogrundriss mit Besucherbereich und Technikraum. Markiere Zutritt und Zuständigkeit.",
            antwort: "Empfang und Besprechungsraum – Angemeldete Gäste werden am Empfang abgeholt. Der Empfang prüft die Anmeldung. Der Besucherweg bleibt frei von losen Kabeln.\n\nTechnikraum – Nur das zuständige Betriebsteam erhält Zutritt. Die Raumverantwortlichen vergleichen die Zutrittsliste mit den aktuellen Aufgaben der Teammitglieder.",
            kriterium: "Für beide Zonen sind Berechtigung und eine überprüfbare Maßnahme angegeben."
        }
    },
    {
        id: "SEC_01",
        version: "v01",
        position: 8,
        kapitel: 1,
        titel: "IT-Sicherheit",
        niveau: "Anwendung",
        minuten: 45,
        vorwissen: ["PC_01"],
        bezug: ["AP1 · Arbeitsplatz", "AP2 · IT-Systeme"],
        ziel: "Schutzziele an Vorfällen unterscheiden und Maßnahmen begründen.",
        quelle: {"paket":"M2352", "aufgabe":"A1", "seite":1},
        themen: [["lf04", "schutzziele"],["lf04", "schutzbedarf"],["lf04", "sicherheitsmassnahmen"]],
        fragen: ["lf04q001", "lf04q002", "SEC_01-Q3"],
        lektion: [
            "Vertraulichkeit schützt Informationen vor unbefugter Einsicht. Integrität betrifft ihre Richtigkeit und Unversehrtheit. Verfügbarkeit bedeutet, dass Berechtigte den Dienst bei Bedarf nutzen können.",
            "Ordne zuerst die beobachtete Auswirkung zu. Beschreibe dann eine Maßnahme und eine Kontrolle. Verändert ein Fehler einen Datensatz und legt anschließend den Dienst lahm, sind Integrität und Verfügbarkeit betroffen."
        ],
        karte: {
            frage: "Was beschreibt Integrität?",
            antwort: "Daten sollen korrekt und vor unbemerkten unzulässigen Änderungen geschützt bleiben."
        },
        offen: {
            frage: "Ein Auftrag ist lesbar, aber seine Stückzahl wurde unbemerkt verändert. Welches Schutzziel ist direkt betroffen?",
            antwort: "Die Integrität. Die Information wurde verfälscht."
        },
        praxis: {
            titel: "Drei Vorfälle im Servicebetrieb",
            frage: "Ordne je einem Fall von Ausfall, Einsicht durch Unbefugte und Datenänderung ein Schutzkonzept zu.",
            antwort: "Ausfall – Für die Verfügbarkeit richte ich eine Wiederherstellungsmöglichkeit ein und teste sie mit einem Übungsbestand.\n\nFremde Einsicht – Für Vertraulichkeit beschränke ich die Freigabe und prüfe mit einem unberechtigten Testkonto, ob der Zugriff verweigert wird.\n\nÄnderung – Für Integrität nutze ich eine Freigabe durch eine zweite Person. Ich teste, ob ein ungeprüfter Auftrag blockiert bleibt.",
            kriterium: "Du benennst Verfügbarkeit, Vertraulichkeit und Integrität und jeweils einen passenden Kontrollschritt."
        }
    },
    {
        id: "WISO_01",
        version: "v01",
        position: 9,
        kapitel: 2,
        titel: "Betriebliche Grundlagen",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: ["REC_02"],
        bezug: ["AP2 · WiSo"],
        ziel: "Umsatz, Gewinn und Zahlungsfähigkeit unterscheiden.",
        quelle: {"paket":"M2354", "aufgabe":"A6", "seite":2},
        themen: [["lf01", "unternehmensziele"],["lf01", "wertschoepfung"]],
        vertiefung: {"id":"wiso", "kapitel":"wiso-unternehmen", "titel":"WiSo · Unternehmen"},
        fragen: ["WISO_01-Q1", "WISO_01-Q2", "lf006"],
        lektion: [
            "Umsatz ergibt sich im einfachen Modell aus Menge mal Verkaufspreis. Ziehe die zugehörigen Kosten ab, um den Gewinn zu bestimmen. Die Wirtschaftlichkeit kannst du hier als Verhältnis von Erlösen zu Kosten ausdrücken.",
            "Die Liquidität beschreibt, ob fällige Zahlungen geleistet werden können. Ein rentabler Auftrag kann die Zahlungsmittel vorübergehend belasten, wenn der Betrieb das Material vorfinanziert und der Kunde erst später zahlt."
        ],
        karte: {
            frage: "Wie wird der Gewinn im vereinfachten Fall berechnet?",
            antwort: "Umsatzerlöse abzüglich aller zugehörigen Kosten."
        },
        offen: {
            frage: "Ein Serviceauftrag bringt 900 € Umsatz bei 730 € Kosten. Wie hoch ist der Gewinn?",
            antwort: "170 €. Ob die Rechnung bereits bezahlt wurde, geht daraus nicht hervor."
        },
        praxis: {
            titel: "Rollout mit späterem Zahlungseingang",
            frage: "Kalkuliere zehn Installationen zu je 120 € bei 15 Arbeitsstunden zu je 40 € und 350 € Materialkosten. Die Zahlung erfolgt im Folgemonat. Trenne Umsatz, Gewinn und Zahlungseingang.",
            antwort: "Beispiel – Zehn Installationen zu je 120 € ergeben 1.200 € Umsatz. 15 Stunden zu 40 € und Material für 350 € verursachen 950 € Kosten. Der Gewinn beträgt 250 €.\n\nDie Rechnung wird erst nächsten Monat beglichen. Bis dahin gab es aus diesem Auftrag noch keinen Zahlungseingang.",
            kriterium: "Die Rechnung trennt Erlöse, Kosten und Zahlungseingang."
        }
    },
    {
        id: "WISO_02",
        version: "v01",
        position: 10,
        kapitel: 2,
        titel: "Märkte und Preisbildung",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: ["WISO_01"],
        bezug: ["AP2 · WiSo"],
        ziel: "Marktformen erkennen und ihre Folgen für den Einkauf einschätzen.",
        quelle: {"paket":"M2354", "aufgabe":"A3", "seite":1},
        themen: [],
        vertiefung: {"id":"wiso", "kapitel":"wiso-marktwirtschaft", "titel":"WiSo · Marktwirtschaft"},
        fragen: ["WISO_02-Q1", "WISO_02-Q2", "WISO_02-Q3"],
        lektion: [
            "Betrachte den sachlich und räumlich relevanten Markt. Bei vielen Nachfragern spricht man auf der Angebotsseite bei einem Anbieter von einem Monopol, bei wenigen von einem Oligopol und bei vielen von einem Polypol.",
            "Ein Einkaufsteam kann drei Angebote auswählen, obwohl es zwanzig geeignete Anbieter gibt. Auch ein niedriger Einstiegspreis sagt wenig über spätere Wechselkosten aus. Prüfe Datenexport und Schnittstellen vor der Auswahl."
        ],
        karte: {
            frage: "Was ist ein Angebotsoligopol?",
            antwort: "Wenige Anbieter stehen vielen Nachfragern gegenüber."
        },
        offen: {
            frage: "Ein Betrieb ist der einzige Käufer vor Ort. Beweist das ein Angebotsmonopol?",
            antwort: "Nein. Für ein Angebotsmonopol muss es im betrachteten Markt nur einen Anbieter geben."
        },
        praxis: {
            titel: "Abhängigkeit vom Cloudanbieter",
            frage: "Beschreibe zwei mögliche Abhängigkeiten von einem einzigen Cloudanbieter.",
            antwort: "Ein proprietäres Exportformat erschwert die Datenübernahme. Eine anbieterspezifische Schnittstelle kann beim Wechsel Anpassungen an der eigenen Software erfordern. Ich vergleiche einen zweiten Anbieter mit dokumentierten Standards und teste den Export und den Wiederimport eines Musterbestands.",
            kriterium: "Du nennst zwei konkrete Wechselhürden und eine Alternative für den Einkauf."
        }
    },
    {
        id: "WISO_03",
        version: "v01",
        position: 11,
        kapitel: 2,
        titel: "Nutzwertanalyse",
        niveau: "Anwendung",
        minuten: 45,
        vorwissen: ["REC_02", "PC_02"],
        bezug: ["AP1 · Arbeitsplatz", "AP2 · Projekt"],
        ziel: "Muss-Kriterien prüfen und gewichtete Angebote vergleichen.",
        quelle: {"paket":"M2356", "aufgabe":"A6", "seite":2},
        themen: [["lf02", "kundenanforderungen"],["lf02", "wirtschaftlichkeit"],["lf12b", "wirtschaftlichkeit-projekt"]],
        fragen: ["lf02q001", "WISO_03-Q2", "WISO_03-Q3"],
        lektion: [
            "Prüfe zuerst die unverzichtbaren Anforderungen. Fehlt ein Muss-Kriterium, scheidet das Angebot aus. Bewerte danach die übrigen Angebote auf einer einheitlichen Skala. Auch beim Preis muss ein höherer Punktwert die bessere Bewertung ausdrücken.",
            "Lege die Gewichte vor der Auswertung fest. Rechne pro Zeile Punkte mal Gewichtsanteil und addiere die Teilwerte. Mit einer zweiten plausiblen Gewichtung kannst du prüfen, wie stabil die Entscheidung ist."
        ],
        karte: {
            frage: "Wie entsteht der Teilnutzen eines Kriteriums?",
            antwort: "Punktwert mal Gewicht als Anteil."
        },
        offen: {
            frage: "Ein Gerät erreicht 8 Punkte für Leistung mit 60 % und 6 für Service mit 40 %. Wie lautet der Gesamtwert?",
            antwort: "8 mal 0,6 plus 6 mal 0,4 ergibt 7,2 Punkte."
        },
        praxis: {
            titel: "Gewichtung und Zuschlag",
            frage: "Beide PCs unterstützen die geforderten zwei Bildschirme. Für Preis, Leistung und Service erhält A auf einer Skala bis 10 die Punkte 9, 6 und 6. B erhält 6, 8 und 9. Vergleiche beide mit Gewichten von 50 %, 30 %, 20 %. Was ändert sich bei 20 %, 30 %, 50 %?",
            antwort: "Beide PCs unterstützen die geforderten zwei Bildschirme. Die Punktwerte für Preis, Leistung und Service lauten bei A 9, 6, 6 und bei B 6, 8, 9. Höher ist besser.\n\nBei 50 %, 30 %, 20 % erhält A 7,5 und B 7,2 Punkte. Bei 20 %, 30 %, 50 % erhält A 6,6 und B 8,1 Punkte. Höheres Servicegewicht dreht die Rangfolge um.",
            kriterium: "Die Gewichte ergeben 100 %. Du prüfst, ob eine andere Gewichtung den Sieger ändert."
        }
    },
    {
        id: "WISO_04",
        version: "v01",
        position: 12,
        kapitel: 2,
        titel: "Vertragsgrundlagen",
        niveau: "Anwendung",
        minuten: 45,
        vorwissen: ["WISO_01"],
        bezug: ["AP2 · WiSo", "AP1 · Arbeitsplatz"],
        ziel: "Angebotspositionen vollständig erfassen und Vertragsfragen formulieren.",
        quelle: {"paket":"M2356", "aufgabe":"A8", "seite":3},
        themen: [["lf02", "wirtschaftlichkeit"]],
        vertiefung: {"id":"wiso", "kapitel":"wiso-vertraege", "titel":"WiSo · Verträge"},
        fragen: ["lf02q016", "lf02q017", "WISO_04-Q3"],
        lektion: [
            "Lege Zeitraum, Stückzahl und Leistungsumfang für beide Angebote fest. Trenne einmalige Kosten je Auftrag von Kosten je Gerät und laufenden Gebühren. Vergleiche Preise auf derselben Steuerbasis.",
            "Halte fest, was im Angebot enthalten ist. Reaktionszeit und Zeit bis zur Behebung sind verschiedene Zusagen. Offene Punkte wie Zusatzkosten, Laufzeit und Rückgabe solltest du vor der Entscheidung klären."
        ],
        karte: {
            frage: "Was gehört in einen Kostenvergleich über dieselbe Nutzungszeit?",
            antwort: "Einmalige und wiederkehrende Kosten sowie offengelegte Annahmen."
        },
        offen: {
            frage: "Ein Dienst kostet 90 € Einrichtung und 12 € monatlich. Was kosten 24 Monate ohne weitere Gebühren?",
            antwort: "90 € plus 288 € ergibt 378 €."
        },
        praxis: {
            titel: "Zwei Serviceangebote vergleichen",
            frage: "Vergleiche über 24 Monate 90 € Einrichtung und 12 € je Monat mit 16 € je Monat ohne Einrichtung. Formuliere zwei Rückfragen zum Leistungsumfang.",
            antwort: "Angebot A kostet in 24 Monaten 90 € + 24 × 12 € = 378 €. Angebot B kostet 24 × 16 € = 384 €. Der Preisvorteil von A beträgt nur 6 €.\n\nWelche Supportzeiten sind im Preis enthalten? Fallen bei einem Defekt zusätzliche Kosten für Anfahrt oder Austausch an? Schon eine Zusatzgebühr kann die Reihenfolge ändern.",
            kriterium: "Du erhältst 384 € für das zweite Angebot und begründest, warum der Preis allein nicht genügt."
        }
    },
    {
        id: "SEC_04",
        version: "v02",
        position: 13,
        kapitel: 2,
        titel: "Datenschutz-Grundlagen",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: ["SEC_01"],
        bezug: ["AP1 · Arbeitsplatz", "AP2 · IT-Systeme"],
        ziel: "Supportdaten nach Zweck und Erforderlichkeit auswählen.",
        quelle: {"paket":"M0105", "aufgabe":"A9", "seite":3},
        themen: [["lf04", "datenschutz"],["lf06", "ticketaufnahme"]],
        fragen: ["lf04q059", "SEC_04-Q2", "SEC_04-Q3"],
        lektion: [
            "Beschreibe zuerst, wofür das Formular gebraucht wird. Bei einer Druckerstörung muss der Support das Gerät finden und das Fehlerbild verstehen. Für jedes weitere Feld solltest du erklären können, welchen Beitrag es zur Bearbeitung leistet.",
            "Prüfe Pflichtfelder einzeln. Erhält die meldende Person Rückfragen bereits über das Portal, kann eine zusätzliche private Telefonnummer entbehrlich sein. Vermeide in Freitexten Angaben über unbeteiligte Personen."
        ],
        karte: {
            frage: "Was bedeutet Datenminimierung?",
            antwort: "Für den konkreten Zweck nur die benötigten personenbezogenen Daten verarbeiten."
        },
        offen: {
            frage: "Welche Angabe ist für eine Druckerstörung eher entbehrlich – Gerätenummer oder privates Geburtsdatum?",
            antwort: "Das Geburtsdatum trägt zur technischen Diagnose in diesem Fall nichts bei."
        },
        praxis: {
            titel: "Ein schlankes Supportformular",
            frage: "Entwirf ein Ticketformular mit fünf Feldern und markiere, welche davon Pflichtfelder sind.",
            antwort: "Beispiel für ein internes Portal ohne vorausgefüllte Gerätedaten – Pflicht sind die Inventarnummer zur Zuordnung, das Fehlerbild für die Diagnose und die Auswirkung zur Priorisierung. Optional sind der Zeitpunkt des ersten Auftretens und bereits versuchte Schritte.\n\nDie Rückmeldung erfolgt im Portal. Für diesen Zweck reichen die technischen Angaben aus.",
            kriterium: "Du begründest jedes Pflichtfeld anhand des Supportzwecks."
        }
    },
    {
        id: "SEC_05",
        version: "v01",
        position: 14,
        kapitel: 2,
        titel: "Urheberrecht",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: [],
        bezug: ["Grundlage"],
        ziel: "Quellen- und Lizenzangaben eines Bildes nachvollziehbar dokumentieren.",
        quelle: {"paket":"M2335", "aufgabe":"A5", "seite":2},
        themen: [],
        fragen: ["SEC_05-Q1", "SEC_05-Q2", "SEC_05-Q3"],
        lektion: [
            "Halte beim Fund eines Schaubilds fest, wer es erstellt hat, wo das Original liegt und welche Nutzung die konkrete Lizenz erlaubt. Ein Treffer in einer Bildersuche belegt für sich genommen keine Nutzungsrechte.",
            "Bei CC BY 4.0 gehören angemessene Urheber- und Rechteangaben, der Lizenzlink sowie ein Hinweis auf Änderungen zur Weitergabe. Beachte vorhandene Quellenangaben und prüfe weitere Rechte getrennt."
        ],
        karte: {
            frage: "Wofür steht BY in einer CC-Lizenz?",
            antwort: "Für die Namensnennung."
        },
        offen: {
            frage: "Reicht der Hinweis „aus dem Internet“ als Nachweis der Nutzungsbedingungen aus?",
            antwort: "Nein. Daraus ergeben sich weder der Ursprung noch eine konkrete Lizenz."
        },
        praxis: {
            titel: "Herkunft eines Schaubilds dokumentieren",
            frage: "Erstelle für ein eigenes Schaubild einen Herkunftsnachweis und vergleiche ihn mit einem CC-Beispiel.",
            antwort: "Eigenes Schaubild – „Netzplan Übungslabor“, selbst gezeichnet, Quelldatei netzplan.svg, keine fremden Bestandteile.\n\nFiktives Lizenzbeispiel – „Switch“, Beispielstudio, Quelle https://example.org/switch, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), Farben angepasst. Bei einem echten Werk prüfe ich die Originalseite und übernehme vorhandene Rechtehinweise.",
            kriterium: "Urheber, Quelle, Lizenzangabe und eventuelle Änderungen sind nachvollziehbar."
        }
    },
    {
        id: "SEC_06",
        version: "v01",
        position: 15,
        kapitel: 2,
        titel: "Softwarelizenzen",
        niveau: "Anwendung",
        minuten: 45,
        vorwissen: ["WISO_03", "SEC_05"],
        bezug: ["AP1 · Arbeitsplatz", "AP2 · IT-Systeme"],
        ziel: "Lizenzmodelle anhand von Personen und Geräten kalkulieren.",
        quelle: {"paket":"M2335", "aufgabe":"A2", "seite":1},
        themen: [["lf02", "softwareauswahl"],["lf02", "softwarelizenzen"]],
        fragen: ["lf02q013", "lf02q024", "SEC_06-Q3"],
        lektion: [
            "Betrachte die Bezugsgröße der Modellaufgabe. Eine Lizenz pro Person zählt unterschiedliche Nutzer, eine Lizenz pro Gerät die eingesetzten Geräte. Beim Modell für gleichzeitige Nutzung ist die höchste parallele Belegung entscheidend.",
            "Prüfe im konkreten Angebot, welche Nutzung tatsächlich erlaubt ist und ob zusätzliche Regeln für gemeinsam verwendete PCs oder virtuelle Desktops gelten. Alle Zahlen hier beschreiben vereinfachte, fiktive Modelle."
        ],
        karte: {
            frage: "Was ist die Bezugsgröße einer Gerätelizenz?",
            antwort: "Das lizenzierte Gerät nach den Bedingungen des jeweiligen Modells."
        },
        offen: {
            frage: "Zehn Personen teilen fünf PCs. Wie viele Lizenzen braucht ein reines Ein-Lizenz-pro-Gerät-Modell?",
            antwort: "Fünf, sofern jede Lizenz genau einen dieser PCs abdeckt und keine Zusatzbedingungen gelten."
        },
        praxis: {
            titel: "Geteilte PCs im Schichtbetrieb",
            frage: "Zehn Personen teilen fünf PCs. Vergleiche 55 € je Gerät mit 32 € je Person für denselben Zeitraum. Welche Bedingung muss für die günstigere Wahl erfüllt sein?",
            antwort: "Fünf PCs zu je 55 € kosten 275 €. Zehn Personen zu je 32 € kosten 320 €. Das Gerätemodell ist im Beispiel 45 € günstiger. Vor der Entscheidung prüfe ich, ob der Einsatz durch wechselnde Personen am selben Gerät abgedeckt ist.",
            kriterium: "Du rechnest 275 € gegenüber 320 € und nennst eine zu prüfende Vertragsannahme."
        }
    },
    {
        id: "PC_04",
        version: "v01",
        position: 16,
        kapitel: 2,
        titel: "KI im Arbeitsalltag",
        niveau: "Einstieg",
        minuten: 30,
        vorwissen: ["SEC_04"],
        bezug: ["AP1 · Arbeitsplatz"],
        ziel: "KI-Aussagen durch eine unabhängige Quelle und einen Test prüfen.",
        quelle: {"paket":"M2335", "aufgabe":"A5", "seite":2},
        themen: [["lf06", "wissensdatenbank"]],
        fragen: ["PC_04-Q1", "PC_04-Q2", "PC_04-Q3"],
        lektion: [
            "Zerlege eine KI-Antwort in überprüfbare Aussagen. Prüfe bei einer Quelle, ob sie existiert, wer sie veröffentlicht hat, welches Datum und welche Version gelten, ob die Fundstelle passt und ob sie die Aussage wirklich trägt.",
            "Bei Rechenaufgaben kannst du einen zweiten Lösungsweg wählen. Vergleiche Größenordnung, Einheiten und Rechenschritte. Notiere anschließend, welche Aussage du übernehmen kannst und was du korrigieren musst."
        ],
        karte: {
            frage: "Was ist eine Halluzination bei generativer KI?",
            antwort: "Eine plausibel formulierte, sachlich falsche oder erfundene Ausgabe."
        },
        offen: {
            frage: "Zwei Antworten desselben Systems nennen dieselbe Zahl. Ist sie damit belegt?",
            antwort: "Nein. Wiederholung ist keine unabhängige Bestätigung."
        },
        praxis: {
            titel: "Eine KI-Rechnung prüfen",
            frage: "Eine KI behauptet, acht Dateien zu je 250 MB würden zusammen 2 GiB belegen. Prüfe Einheiten, Ergebnis und Rechenweg selbst.",
            antwort: "Behauptung – Acht Dateien zu je 250 MB belegen 2 GiB. Eigene Rechnung – 8 × 250 MB = 2.000 MB = 2 GB bei dezimalen Einheiten. 2.000.000.000 Byte geteilt durch 1.073.741.824 Byte pro GiB ergeben rund 1,86 GiB. Die ursprüngliche Antwort verwechselt GB und GiB.",
            kriterium: "Du dokumentierst Eingabewerte, eigene Rechnung und eine begründete Korrektur oder Bestätigung."
        }
    },
    {
        id: "SEC_12",
        version: "v01",
        position: 17,
        kapitel: 2,
        titel: "KI und Datenschutz",
        niveau: "Anwendung",
        minuten: 45,
        vorwissen: ["SEC_04", "PC_04"],
        bezug: ["AP1 · Arbeitsplatz"],
        ziel: "Eine Supportfrage mit fiktiven Angaben datensparsam formulieren.",
        quelle: {"paket":"M0105", "aufgabe":"A2", "seite":1},
        themen: [["lf04", "datenschutz"],["lf06", "ticketaufnahme"]],
        fragen: ["SEC_12-Q1", "SEC_12-Q2", "SEC_12-Q3"],
        lektion: [
            "Trenne das technische Problem vom Originalticket. Für eine allgemeine Erklärung genügen häufig ein erfundener Gerätetyp, ein typisches Fehlerbild und die bereits geprüften Schritte. Verwende hier ausschließlich ausgedachte Angaben.",
            "Ersetzte Namen reichen oft nicht aus. Eine eindeutige Rolle, ein kleiner Standort und eine genaue Uhrzeit können zusammen wieder zu einer Person führen. Prüfe auch Anhänge, Dateipfade und Freitexte, bevor du ein Beispiel weitergibst."
        ],
        karte: {
            frage: "Warum kann ein Ticket auch ohne Namen identifizierbar bleiben?",
            antwort: "Eine Kombination aus Standort, Rolle und Ereignis kann auf eine einzelne Person hinweisen."
        },
        offen: {
            frage: "Sind Daten automatisch anonym, wenn der Name durch eine Personalnummer ersetzt wird?",
            antwort: "Nein. Eine rückführbare Kennung kann weiterhin eine Zuordnung ermöglichen."
        },
        praxis: {
            titel: "Eine sichere Übungsfrage formulieren",
            frage: "Ersetze in einem erfundenen Supportfall alle identifizierenden Angaben durch neutrale Beispiele.",
            antwort: "Ausgangslage im erfundenen Betrieb – Die einzige Filialleitung am Standort Nord meldet um 08:03 Uhr eine blockierte Druckwarteschlange.\n\nÜbungsfrage – „An einem fiktiven Windows-PC bleiben Aufträge in der Warteschlange eines Netzwerkdruckers. Andere PCs drucken. Welche lokalen Einstellungen sollte ich vergleichen?“ Die Rolle, der Ort und die Uhrzeit sind für die Diagnose entbehrlich.",
            kriterium: "Die technische Frage bleibt lösbar. Namen, echte Kennungen und Geheimnisse fehlen."
        }
    }
];
