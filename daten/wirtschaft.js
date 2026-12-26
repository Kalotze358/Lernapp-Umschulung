// Kapitel 7 · Fallzahlen aus der Modulmatrix und eigene Varianten für den Vergleich.
const wirtschaftModule = [
    {
        id:"REC_03", version:"v01", position:44, kapitel:7, titel:"Zinsrechnung",
        niveau:"Anwendung", minuten:45, vorwissen:["REC_02"], bezug:["AP2 · WiSo"],
        ziel:"Leite einen Jahreszinssatz aus Kapital, Zinsen und Laufzeit ab und vergleiche zwei Finanzierungen für neue Hardware.",
        quelle:{paket:"M2351", aufgabe:"A5", seite:2},
        themen:[["lf12b","wirtschaftlichkeit-projekt"]],
        fragen:["REC_03-Q1","REC_03-Q2","REC_03-Q3"],
        lektion:[
            "Ein Systemhaus benötigt Geräte für einen Auftrag. Es leiht den Kaufpreis und zahlt das gesamte Kapital am Ende zurück. Im Beispiel bleiben Kapital und Jahreszinssatz konstant. Es gibt keine Gebühren, Zwischenzahlungen oder Zinseszinsen.",
            "K steht für das Kapital in Euro, p für den Jahreszinssatz in Prozent und m für die Anzahl der Monate. Der Zeitanteil in Jahren ist m ÷ 12. Die einfachen Zinsen berechnest du mit Z = K × p ÷ 100 × m ÷ 12.",
            "Wie hoch ist der Jahreszinssatz, wenn bei 9.000 € in acht Monaten 180 € Zinsen anfallen? Stelle die Formel um. p = Z × 100 ÷ (K × m ÷ 12). Acht Monate sind zwei Drittel eines Jahres. 180 × 100 ÷ (9.000 × 8 ÷ 12) ergibt 3 % pro Jahr.",
            "Prüfe durch Einsetzen. 9.000 € × 0,03 × 8 ÷ 12 ergeben wieder 180 €. Die Zinsen für acht Monate entsprechen 2 % des Kapitals. Ein Vergleich der Jahreszinssätze allein reicht bei unterschiedlichen Laufzeiten oder Gebühren für einen Kostenvergleich nicht aus."
        ],
        karte:{
            frage:"Wie erhältst du aus dem Zinsbetrag für m Monate den einfachen Jahreszinssatz?",
            antwort:"Teile die Zinsen durch das Kapital und durch den Jahresanteil m ÷ 12. Multipliziere das Ergebnis mit 100 für die Angabe in Prozent pro Jahr."
        },
        offen:{
            frage:"Ein Händler nennt 2 % für acht Monate. Ein anderer nennt 3 % pro Jahr. Wie vergleichst du beide ohne weitere Kosten?",
            antwort:"Ich rechne beide auf denselben Zeitraum um. 2 % × 12 ÷ 8 ergeben 3 % pro Jahr. Bei gleichem Kapital, einfacher Verzinsung und gleicher Laufzeit sind die Zinskosten gleich."
        },
        praxis:{
            titel:"Zwei Kredite für einen Hardwareauftrag", uebung:"zinsen",
            frage:"Vergleiche 6.000 € für neun Monate bei 4 % und 5 % Jahreszins. Rechne zuerst selbst. Prüfe danach, wie sich die Differenz bei zwölf Monaten verändert. Begründe das Ergebnis.",
            antwort:"Neun Monate entsprechen 0,75 Jahren. A kostet 6.000 € × 0,04 × 0,75 = 180 €. B kostet 6.000 € × 0,05 × 0,75 = 225 €. A spart 45 €.\n\nBei zwölf Monaten entstehen 240 € und 300 € Zinsen. Die Differenz wächst auf 60 €, weil der Zinsabstand von einem Prozentpunkt jetzt ein ganzes Jahr wirkt.",
            kriterium:"Du verwendest den passenden Jahresanteil, unterscheidest Zinsen und Rückzahlung und kannst den Kostenabstand erklären."
        }
    },
    {
        id:"WISO_05", version:"v01", position:45, kapitel:7, titel:"Wettbewerb und Wirtschaftspolitik",
        niveau:"Anwendung", minuten:45, vorwissen:["WISO_02","REC_02"], bezug:["AP2 · WiSo"],
        ziel:"Berechne Umsatzanteile in zwei Jahren und erkläre, warum ein wachsender Anbieter Marktanteile verlieren kann.",
        quelle:{paket:"M2356", aufgabe:"A6", seite:2},
        themen:[], vertiefung:{id:"wiso",kapitel:"wiso-marktwirtschaft",titel:"WiSo · Soziale Marktwirtschaft"},
        recht:[
            ["GWB § 18 · Marktstellung","https://www.gesetze-im-internet.de/gwb/__18.html"],
            ["GWB § 36 · Zusammenschlüsse","https://www.gesetze-im-internet.de/gwb/__36.html"]
        ],
        fragen:["WISO_05-Q1","WISO_05-Q2","WISO_05-Q3"],
        lektion:[
            "Ein Marktanteil braucht eine klare Bezugsgröße. Betrachte beispielsweise den Umsatz mit IT-Wartung in einer Region in einem Kalenderjahr. Verwende für alle Anbieter dieselben Leistungen, dieselbe Region, denselben Zeitraum und dieselbe Einheit.",
            "Umsatzanteil in Prozent = Umsatz des Anbieters ÷ Gesamtumsatz des Marktes × 100. Erfassen deine Daten nur einen Teil des Marktes, beschreibt das Ergebnis zunächst nur diese Auswahl.",
            "Rechne in jedem Jahr mit der jeweiligen Marktsumme. Steigt ein Anteil von 12 % auf 15 %, sind das 3 Prozentpunkte mehr. Relativ zum Ausgangswert ist das ein Anstieg um 3 ÷ 12 × 100 = 25 %.",
            "Wettbewerbspolitik soll wirksamen Wettbewerb erhalten. Bei einem Zusammenschluss interessiert unter anderem, welche Alternativen Kunden behalten und wie leicht neue Anbieter in den Markt kommen. Marktanteile allein beantworten diese Fragen nicht."
        ],
        karte:{
            frage:"Wann darfst du Unternehmensumsatz und Marktumsatz ins Verhältnis setzen?",
            antwort:"Beide müssen denselben sachlich und räumlich abgegrenzten Markt und dieselbe Periode betreffen. Rechne die Beträge in dieselbe Einheit um."
        },
        offen:{
            frage:"Vier Anbieter halten 40 %, 30 %, 20 % und 10 %. Die beiden kleinsten schließen sich zusammen. Wie ändern sich die Anbieterzahl und der Anteil der zwei größten Anbieter? Was bleibt offen?",
            antwort:"Aus vier Anbietern werden drei mit 40 %, 30 % und 30 %. Die zwei größten erreichen vorher und nachher zusammen 70 %. Trotzdem fällt ein eigenständiger Anbieter weg. Für die Beurteilung fehlen etwa Informationen zu Wechselmöglichkeiten und Markteintritt."
        },
        praxis:{
            titel:"Drei IT-Dienstleister im Jahresvergleich", uebung:"markt",
            frage:"Berechne die drei Umsatzanteile. Wechsle ins Folgejahr und prüfe sie erneut. Erkläre, wie sich die Position von Anbieter A trotz steigenden Umsatzes verändert.",
            antwort:"Im ersten Jahr ergeben 6 + 9 + 15 zusammen 30 Mio. €. A hält 20 %, B 30 % und C 50 %.\n\nIm Folgejahr ergeben 7 + 13 + 20 zusammen 40 Mio. €. A hält 17,5 %, B 32,5 % und C 50 %. A wächst langsamer als der Markt und verliert 2,5 Prozentpunkte. Beide Verteilungen ergeben jeweils 100 %.",
            kriterium:"Du nimmst in jedem Jahr die richtige Marktsumme und beschreibst die Veränderung des Anteils in Prozentpunkten."
        }
    },
    {
        id:"WISO_06", version:"v01", position:46, kapitel:7, titel:"Gründung und Rechtsformen",
        niveau:"Anwendung", minuten:45, vorwissen:["WISO_01","REC_03"], bezug:["AP2 · WiSo"],
        ziel:"Prüfe die Zahlungsfähigkeit eines IT-Betriebs an drei Terminen. Begründe getrennt, welche Fragen zu Kapital und Haftung offen sind.",
        quelle:{paket:"M2356", aufgabe:"A10", seite:4},
        themen:[["lf01","rechtsformen"]], vertiefung:{id:"wiso",kapitel:"wiso-existenzgruendung",titel:"WiSo · Existenzgründung"},
        recht:[
            ["GmbHG § 5 · Stammkapital","https://www.gesetze-im-internet.de/gmbhg/__5.html"],
            ["GmbHG § 7 · Anmeldung","https://www.gesetze-im-internet.de/gmbhg/__7.html"],
            ["GmbHG § 5a · UG (haftungsbeschränkt)","https://www.gesetze-im-internet.de/gmbhg/__5a.html"],
            ["GmbHG § 11 · Vor der Eintragung","https://www.gesetze-im-internet.de/gmbhg/__11.html"],
            ["GmbHG § 13 · Haftung der Gesellschaft","https://www.gesetze-im-internet.de/gmbhg/__13.html"],
            ["BGB § 721 · Persönliche Haftung bei der GbR","https://www.gesetze-im-internet.de/bgb/__721.html"]
        ],
        fragen:["WISO_06-Q1","lf004","WISO_06-Q2"],
        lektion:[
            "Zwei Personen gründen einen IT-Service. Nach der Einzahlung sind 8.000 € verfügbar. Die Ausstattung kostet 7.500 €. Es bleiben 500 €. Die Einzahlung steckt bereits im Startbestand. Das im Gesellschaftsvertrag festgelegte Stammkapital kann vom aktuellen Kontostand abweichen.",
            "Ordne die Zahlungen nach dem tatsächlichen Geldfluss. Neuer Bestand = alter Bestand + Einzahlungen − Auszahlungen. Ein negativer Planwert zeigt, wie viel zur pünktlichen Zahlung fehlt. Eine Rechnung an Kunden erhöht die verfügbaren Mittel erst bei Zahlungseingang.",
            "Für eine GmbH mit 25.000 € Mindeststammkapital und reiner Bargründung müssen vor der Anmeldung mindestens 12.500 € insgesamt und mindestens ein Viertel jedes Geschäftsanteils eingezahlt sein. Bei der UG (haftungsbeschränkt) kann das Stammkapital niedriger sein. Es muss vor der Anmeldung vollständig in Geld eingezahlt sein.",
            "Bei eingetragener GmbH oder UG haftet für die Gesellschaftsschulden grundsätzlich das Gesellschaftsvermögen. Wer vor der Eintragung für die Gesellschaft handelt, kann persönlich haften. Bei der rechtsfähigen GbR haften die Gesellschafter persönlich als Gesamtschuldner. Prüfe die Haftung getrennt von der Frage, ob das Geld bis zum nächsten Zahlungseingang reicht."
        ],
        karte:{
            frage:"Wie findest du im Zahlungsplan den zusätzlichen Mindestbedarf ohne Kreditlinie?",
            antwort:"Suche den niedrigsten geplanten Bestand. Liegt er unter null, brauchst du mindestens den Fehlbetrag bis zu diesem Termin. Ein Bestand von genau null lässt keinen Spielraum für unerwartete Ausgaben."
        },
        offen:{
            frage:"Die Gründer sagen, ihr Stammkapital decke die nächste Miete. Welche Angaben brauchst du für eine belastbare Aussage?",
            antwort:"Ich brauche den verfügbaren Kontostand, die Höhe und Fälligkeit der Miete und alle vorherigen Zahlungen. Das nominelle Stammkapital sagt mir nicht, wie viel Geld am Fälligkeitstag verfügbar ist."
        },
        praxis:{
            titel:"Reicht das Geld bis zum Zahlungseingang?", uebung:"liquiditaet",
            frage:"Prüfe den Plan zuerst ohne Zusatzreserve. Finde die kleinste Reserve, die jede Zahlung deckt. Vergleiche einen früheren Kundeneingang. Formuliere zwei offene Prüffragen zur Rechtsform.",
            antwort:"Nach der Ausstattung bleiben 500 €. An Tag 8 fehlen für die Miete 700 €. Der Eingang an Tag 15 führt rechnerisch zu 1.300 € am Ende. Mit 700 € zusätzlicher Reserve fällt der niedrigste Bestand genau auf 0 €. Zahlt der Kunde bereits an Tag 5, reichen die ursprünglichen 8.000 € für alle drei Termine.\n\nOffene Prüffragen sind zum Beispiel „Wie viel müssen wir vor der Anmeldung tatsächlich einzahlen?“ und „Wer haftet, wenn wir den Mietvertrag vor der Eintragung schließen?“",
            kriterium:"Du nennst den kritischen Termin, die Mindestreserve und zwei eigenständige Fragen zu Kapital und Haftung."
        }
    }
];

const wirtschaftFragen = [
    {
        id: "REC_03-Q1", modul: "REC_03",
        frage: "Welcher einfache Jahreszinssatz gilt für den finanzierten Teil der Bestellung?",
        beispiel: {
            titel: "Notebookkauf · Anzahlung und Restbetrag",
            felder: [
                ["Vereinbarung", "Die Schule zahlt einen Teil sofort und den gesamten Restbetrag mit den Zinsen am Ende. Es gibt keine Gebühren."]
            ],
            tabelle: {
                spalten: ["Position","Wert"],
                zeilen: [
                    ["Kaufpreis","9.600 €"],
                    ["Anzahlung","1.600 €"],
                    ["Laufzeit","8 Monate"],
                    ["Zinsen insgesamt","240 €"]
                ]
            }
        },
        richtig: "4,50 % pro Jahr",
        falsch: [
            "2,50 % pro Jahr",
            "3,00 % pro Jahr",
            "3,75 % pro Jahr"
        ],
        hinweis: "Finanziert werden 9.600 € − 1.600 € = 8.000 €. Die 240 € entsprechen 3 % dieses Kapitals für acht Monate. Auf ein Jahr hochgerechnet sind das 3 % × 12 ÷ 8 = 4,50 %. Mit dem vollen Kaufpreis als Grundlage würdest du 3,75 % erhalten."
    },
    {
        id: "REC_03-Q2", modul: "REC_03",
        frage: "Bei welchem Angebot fallen bis zur Rückzahlung weniger Zinsen an und wie groß ist der Unterschied?",
        beispiel: {
            titel: "Serverkauf · Zwei Finanzierungsangebote",
            felder: [
                ["Vergleich", "Beide Angebote finanzieren jeweils 12.000 €. Es gelten einfache Zinsen ohne Gebühren. Die gesamte Rückzahlung erfolgt am jeweiligen Laufzeitende."]
            ],
            tabelle: {
                spalten: ["Plan","Pro Jahr","Laufzeit"],
                zeilen: [
                    ["A","4 %","9 Monate"],
                    ["B","5 %","6 Monate"]
                ]
            }
        },
        richtig: "Plan B spart 60 €.",
        falsch: [
            "Plan A spart 60 €.",
            "Plan A spart 120 €.",
            "Plan B spart 120 €."
        ],
        hinweis: "Plan A kostet 12.000 € × 0,04 × 9 ÷ 12 = 360 € an Zinsen. Bei Plan B sind es 12.000 € × 0,05 × 6 ÷ 12 = 300 €. Die kürzere Laufzeit spart trotz des höheren Jahreszinssatzes 60 €. 120 € Unterschied ergäben sich, wenn beide Angebote jeweils ein ganzes Jahr liefen."
    },
    {
        id: "REC_03-Q3", modul: "REC_03",
        frage: "Wie viele weitere volle Monate kann der Betrieb die Finanzierung höchstens laufen lassen, ohne sein Zinsbudget zu überschreiten?",
        beispiel: {
            titel: "Netzwerkausbau · Laufzeit verlängern",
            felder: [
                ["Finanzierung", "12.000 € zu 3,6 % pro Jahr mit einfachen Zinsen. Bis zur Rückzahlung am Ende bleibt das Kapital gleich."],
                ["Grenze", "Für die gesamte Laufzeit stehen 280 € für Zinsen bereit. Die Finanzierung läuft bereits seit 3 vollen Monaten."]
            ]
        },
        richtig: "4 weitere Monate",
        falsch: [
            "5 weitere Monate",
            "7 weitere Monate",
            "8 weitere Monate"
        ],
        hinweis: "Pro Monat fallen 12.000 € × 0,036 ÷ 12 = 36 € an. Die ersten drei Monate kosten 108 €. Von 280 € bleiben 172 €. Das reicht für vier weitere volle Monate. Ein fünfter würde die Gesamtzinsen auf 288 € erhöhen und das Budget überschreiten."
    },
    {
        id:"WISO_05-Q1", modul:"WISO_05",
        frage: "Wie verändert sich der Marktanteil von A in Prozentpunkten und relativ zum eigenen Ausgangsanteil? Runde bei Bedarf auf eine Nachkommastelle.",
        beispiel: {
            titel: "Regionale IT-Wartung · Umsatz in zwei Jahren",
            felder: [
                ["Basisjahr", "Die drei Anbieter A, B und C erzielen 6, 9 und 15 Mio. € Umsatz."],
                ["Folgejahr", "In derselben Reihenfolge erzielen sie 7, 13 und 20 Mio. €. Beide Jahre erfassen den vollständigen Markt für dieselbe Leistung in derselben Region."]
            ]
        },
        richtig: "Er sinkt um 2,5 Prozentpunkte und damit relativ um 12,5 %.",
        falsch: [
            "Er sinkt um 2,5 Prozentpunkte und damit relativ um 2,5 %.",
            "Er steigt um 2,5 Prozentpunkte und damit relativ um 12,5 %.",
            "Er sinkt um 2,5 Prozentpunkte und damit relativ um 14,3 %."
        ],
        hinweis: "A wächst von 6 auf 7 Mio. €. Der Markt wächst schneller, von 30 auf 40 Mio. €. Der Anteil fällt von 6 ÷ 30 = 20 % auf 7 ÷ 40 = 17,5 %. Der Rückgang beträgt 2,5 Prozentpunkte. Bezogen auf die ursprünglichen 20 % sind das 2,5 ÷ 20 = 12,5 %."
    },
    {
        id:"WISO_05-Q2", modul:"WISO_05",
        frage: "Wie groß ist der Umsatzanteil des Systemhauses an der IT-Wartung in der Region Nord im ersten Quartal?",
        beispiel: {
            titel: "Marktbericht · Welche Umsätze gehören zusammen?",
            felder: [
                ["Systemhaus", "In Nord entfallen im ersten Quartal 120.000 € auf IT-Wartung und 66.000 € auf den Hardwareverkauf."],
                ["Region Nord", "Alle Anbieter zusammen erzielen im ersten Quartal 1,20 Mio. € mit Wartung und Hardware. Davon entfallen 0,24 Mio. € auf Hardware."],
                ["Weitere Daten", "Im ersten Halbjahr beträgt der Wartungsumsatz in Nord 1,92 Mio. €. Die jeweiligen Marktsummen enthalten den Umsatz des Systemhauses."]
            ]
        },
        richtig: "12,50 %",
        falsch: [
            "10,00 %",
            "15,50 %",
            "6,25 %"
        ],
        hinweis: "Für die Wartung bleiben 1.200.000 € − 240.000 € = 960.000 €. Das Systemhaus erreicht 120.000 € ÷ 960.000 € = 12,50 %. Die 15,50 % beziehen sich auf beide Leistungen zusammen. Bei 6,25 % wurde der Quartalsumsatz durch den Halbjahresumsatz des Marktes geteilt."
    },
    {
        id:"WISO_05-Q3", modul:"WISO_05",
        frage: "Wie hoch ist der gemeinsame Anteil der zwei größten Anbieter nach der Fusion und welche Frage bleibt offen?",
        beispiel: {
            titel: "Marktbeobachtung · Wartung von Schulnetzen",
            felder: [
                ["Ausgangslage", "A, B, C und D sind die einzigen Anbieter. Ihre Umsatzanteile betragen in dieser Reihenfolge 35 %, 25 %, 22 % und 18 %."],
                ["Änderung", "C und D bilden danach ein einziges Unternehmen CD. Beim Vergleich bleiben alle Umsätze und die Marktabgrenzung unverändert."]
            ]
        },
        richtig: "75 % zusammen. Wie teuer ist ein Anbieterwechsel?",
        falsch: [
            "60 % zusammen. Wie teuer ist ein Anbieterwechsel?",
            "75 % zusammen. Wie viele Anbieter gibt es noch?",
            "60 % zusammen. Wie viele Anbieter gibt es noch?"
        ],
        hinweis: "CD überholt mit 22 % + 18 % = 40 % den bisherigen Spitzenreiter A mit 35 %. Damit steigt der gemeinsame Anteil der zwei größten Anbieter von 60 % auf 75 %. Es bleiben drei Anbieter. Die Umsätze sagen nichts über die Kosten eines Wechsels aus, etwa für die Datenübernahme."
    },
    {
        id:"WISO_06-Q1", modul:"WISO_06",
        frage: "Wie viel zusätzliches Geld fehlt im jeweiligen Plan, damit der Betrieb jede Rechnung pünktlich bezahlen kann?",
        beispiel: {
            titel: "Gründung · Zwei Zahlungstermine im Vergleich",
            felder: [
                ["Start", "Der IT-Service hat 8.000 € auf dem Konto. Zusätzlich sind 300 € Reserve sofort verfügbar. Eine Kreditlinie gibt es nicht."],
                ["Ausgaben", "An Tag 2 sind 7.500 € für Ausstattung fällig, an Tag 8 weitere 1.200 € Miete."],
                ["Einnahmen", "Der einzige Kunde zahlt 2.000 €. In Plan A kommt das Geld an Tag 15, in Plan B bereits an Tag 5. Weitere Zahlungen gibt es nicht."]
            ]
        },
        richtig: "Plan A braucht 400 € zusätzlich, Plan B braucht 0 €.",
        falsch: [
            "Plan A braucht 700 € zusätzlich, Plan B braucht 0 €.",
            "Plan A braucht 400 € zusätzlich, Plan B braucht 400 €.",
            "Plan A braucht 700 € zusätzlich, Plan B braucht 700 €."
        ],
        hinweis: "Nach dem Kauf bleiben 8.000 € + 300 € − 7.500 € = 800 €. In Plan A fehlen an Tag 8 noch 400 € für die Miete. In Plan B sind die 2.000 € bereits eingegangen. Nach der Miete bleiben 1.600 €. Entscheidend ist der niedrigste Stand vor dem nächsten Zahlungseingang."
    },
    {
        id:"WISO_06-Q2", modul:"WISO_06",
        frage: "An welchem Tag ist die Kapitalvoraussetzung für die Anmeldung dieser UG erstmals erfüllt?",
        beispiel: {
            titel: "UG (haftungsbeschränkt) · Gründungsprotokoll",
            felder: [
                ["Vereinbarung", "Das vereinbarte Stammkapital beträgt 8.000 €. Beide Gründer schulden je die Hälfte. Geprüft wird nur die Einzahlung für die Anmeldung zum Handelsregister."],
                ["Montag", "Beide zahlen jeweils 2.000 € in Geld ein. Zusätzlich stellt einer der Gründer einen privaten Server im Wert von 4.000 € leihweise bereit."],
                ["Dienstag", "Weitere 2.000 € des ersten Gründers gehen ein. Der zweite Gründer gibt die Überweisung seines Restbetrags in Auftrag."],
                ["Mittwoch und Donnerstag", "Die letzte Zahlung wird am Mittwoch gutgeschrieben. Am Donnerstag stellt die Bank die schriftliche Bestätigung aus. Die Geschäftsführung kann ab der jeweiligen Gutschrift frei über das Geld verfügen."]
            ]
        },
        richtig: "Am Mittwoch mit der letzten Gutschrift.",
        falsch: [
            "Am Montag mit den Zahlungen und dem Server.",
            "Am Dienstag mit dem letzten Zahlungsauftrag.",
            "Am Donnerstag mit dem Bankbeleg."
        ],
        hinweis: "§ 5a Abs. 2 GmbHG verlangt bei der UG vor der Anmeldung die volle Einzahlung. Sacheinlagen sind ausgeschlossen. Am Montag sind 4.000 € eingezahlt, am Dienstag 6.000 €. Am Mittwoch sind die gesamten 8.000 € verfügbar. Der spätere Beleg bestätigt den bereits erfolgten Eingang."
    }
];
