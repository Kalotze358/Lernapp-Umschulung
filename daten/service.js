// Kapitel 4 folgt den Positionen 24–27 der Modulmatrix. Die Beispiele verwenden fiktive Daten.
const serviceModule = [
    {
        id:"PRG_01", version:"v01", position:24, kapitel:4, titel:"Algorithmen und Programmierung",
        niveau:"Anwendung", minuten:45, vorwissen:["PC_01"], bezug:["Grundlage","AP2 · IT-Systeme"],
        ziel:"Formuliere eine Entscheidungsregel und finde einen Grenzfehler mit passenden Testfällen.",
        quelle:{paket:"M2345", aufgabe:"A11", seite:4},
        themen:[["lf05","algorithmen"],["lf05","bedingungen"],["lf05","schleifen"],["lf05","debugging"]],
        referenzen:[["programmierung","if"],["programmierung","for"]],
        fragen:["prog005","prog010","PRG_01-Q1"],
        lektion:[
            "Der Helpdesk möchte wissen, wie viele Tickets seit mindestens 30 Minuten warten. Ein Algorithmus beschreibt die einzelnen Schritte von der Eingabe bis zum Ergebnis. In Pseudocode kannst du diese Schritte zunächst in eigenen Worten festhalten.",
            "Beginne mit einem Zähler auf null. Gehe mit einer Schleife jede Wartezeit durch. Die Bedingung entscheidet, ob du den Zähler um eins erhöhst. Erst nach der Schleife gibst du die Anzahl zurück. Ein vorzeitiges Ende nach dem ersten Treffer würde weitere Treffer übersehen.",
            "Schreibe vor dem Test auf, was du erwartest. Prüfe einen Wert knapp unter der Grenze, die Grenze selbst und einen Wert darüber. Teste zusätzlich eine leere Liste und eine ungültige Eingabe. Bei einer Abweichung verfolge Wert und Zähler Schritt für Schritt."
        ],
        karte:{
            frage:"Worin unterscheiden sich Bedingung und Schleife?",
            antwort:"Eine Bedingung entscheidet, welcher Zweig ausgeführt wird. Eine Schleife wiederholt Schritte, zum Beispiel für jede Zeile im Geräteinventar."
        },
        offen:{
            frage:"Ab zehn offenen Tickets soll eine Warnung erscheinen. Welche drei Werte prüfst du direkt an dieser Grenze und was erwartest du?",
            antwort:"Bei 9 bleibt die Warnung aus. Bei 10 und 11 erscheint sie. Der Test mit genau 10 deckt den Unterschied zwischen > und >= auf."
        },
        praxis:{
            titel:"Eine falsche Ticketzahl aufklären", uebung:"grenzwerte",
            frage:"Zähle alle Wartezeiten ab 30 Minuten. Eine leere Liste ergibt null. Ein ungültiger Eintrag macht die ganze Liste ungültig. Prüfe zuerst die voreingestellte Bedingung. Korrigiere sie und beschreibe, welcher Test den Fehler sichtbar macht.",
            antwort:"Mit > 30 fehlt der Wert 30 selbst. Bei [18, 31, 30, 22] zählt das Programm nur 31. Mit >= 30 zählen 31 und 30, das Ergebnis ist 2. Der Einzeltest [30] zeigt den Fehler besonders deutlich.\n\nVor dem Zählen prüfe ich alle Einträge. Enthält die Liste einen ungültigen Wert, lehne ich sie vollständig ab. Andernfalls starte ich bei null und erhöhe den Zähler pro Treffer um eins.",
            kriterium:"Du kannst alle sechs Ergebnisse vorhersagen und erklären, warum eine leere Liste ein anderes Ergebnis hat als eine ungültige."
        }
    },
    {
        id:"PRG_02", version:"v01", position:25, kapitel:4, titel:"UML und Objektorientierung",
        niveau:"Anwendung", minuten:45, vorwissen:["PRG_01"], bezug:["AP1 · Arbeitsplatz","Grundlage"],
        ziel:"Lies ein UML-Klassendiagramm und prüfe eine Beziehung an konkreten Geräten und Tickets.",
        quelle:{paket:"M2345", aufgabe:"A10", seite:4},
        themen:[["lf06","ticketsystem"]], fragen:["PRG_02-Q1","PRG_02-Q2","PRG_02-Q3"],
        lektion:[
            "Eine Klasse legt fest, welche Daten und welches Verhalten ihre Objekte haben. Ticket ist eine Klasse. Die Störungsmeldung mit der Nummer 17 ist ein konkretes Objekt dieser Klasse. Auch Ticket 18 besitzt einen eigenen Zustand.",
            "Die Unified Modeling Language (UML) stellt eine Klasse als Kasten dar. Oben steht der Name. Darunter folgen Attribute mit Datentyp und dann Operationen. Ein Minus bedeutet privat, ein Plus öffentlich. Bei schliessen() bedeutet void, dass die Operation keinen Wert zurückgibt. Sie kann dennoch den Zustand ändern.",
            "Eine Linie verbindet zwei Klassen. Die Zahl an einem Ende der Linie sagt, wie viele Objekte an diesem Ende zu genau einem Objekt der Gegenseite gehören dürfen. Lies die Beziehung in beiden Richtungen. 1 bedeutet genau eins, 0..1 höchstens eins, 0..* beliebig viele einschließlich null und 1..* mindestens eins."
        ],
        karte:{
            frage:"Was unterscheidet ein Attribut von einer Operation?",
            antwort:"Ein Attribut hält einen Wert wie offen = wahr. Eine Operation beschreibt ein Verhalten wie schliessen(), das den Zustand dieses Tickets auf offen = falsch setzt."
        },
        offen:{
            frage:"Ticket 17 und Ticket 18 gehören zu PC-01. Beide sind offen. Was ändert sich, wenn du schliessen() nur bei Ticket 17 aufrufst?",
            antwort:"Bei Ticket 17 wird offen zu falsch. Ticket 18 bleibt offen. Beide Objekte sind weiterhin PC-01 zugeordnet."
        },
        praxis:{
            titel:"Ein Gerät, mehrere Störungsmeldungen", uebung:"klassen",
            frage:"Jedes Ticket gehört in diesem Modell zu genau einem Gerät. Ein Gerät darf auch ohne Ticket im Inventar stehen und beliebig viele Tickets haben. Beschrifte die beiden Enden der Beziehung. Prüfe anschließend die Wirkung von schliessen() und beschreibe die Klasse Ticket in eigenen Worten.",
            antwort:"Am Geräteende steht 1. Von einem Ticket aus erreiche ich genau ein Gerät. Am Ticketende steht 0..*. PC-01 hat zwei Tickets, PC-02 hat keines.\n\nTicket enthält die privaten Attribute nummer, titel und offen. Die öffentliche Operation schliessen() setzt offen beim gewählten Objekt auf falsch. Beim Schließen bleibt die Beziehung zum Gerät bestehen.",
            kriterium:"Du kannst beide Enden der Verbindung vorlesen, ein Gerät ohne Ticket abbilden und erklären, warum nur ein Ticket seinen Zustand ändert."
        }
    },
    {
        id:"PRO_03", version:"v01", position:26, kapitel:4, titel:"Prozessmanagement",
        niveau:"Anwendung", minuten:45, vorwissen:["WISO_01"], bezug:["AP2 · Projekt","AP1 · Arbeitsplatz"],
        ziel:"Stelle eine Übergabe im Support dar und unterscheide die beiden Flussarten in BPMN.",
        quelle:{paket:"M2347", aufgabe:"A5", seite:2},
        themen:[["lf01","ablauforganisation"],["lf01","geschaeftsprozesse"],["lf06","ticketsystem"],["lf06","eskalation"]],
        fragen:["PRO_03-Q1","PRO_03-Q2","lf06q034"],
        lektion:[
            "Ein Prozess verbindet Tätigkeiten zu einem Ergebnis. Im Helpdesk beginnt der Vorgang mit einer Meldung. Das Ziel ist eine nachvollziehbar bearbeitete Störung. Halte an jeder Übergabe fest, wer übernimmt und welche Informationen vorliegen müssen.",
            "In der Prozessnotation BPMN steht ein Pool für einen Teilnehmer, etwa den Supportdienst. Lanes gliedern diesen Pool nach Zuständigkeiten wie First und Second Level. Ein durchgezogener Sequenzfluss beschreibt die Reihenfolge im Pool. Er darf die Grenze zwischen den Lanes überqueren.",
            "Die externe Kundin ist eine eigene Teilnehmerin. Zwischen zwei Pools stellt ein gestrichelter Nachrichtenfluss den Austausch dar. Ein exklusives Gateway (XOR) wählt im Support genau einen Weg. Fehlt die Gerätenummer, fragt der Helpdesk nach. Ist sie vorhanden, kann die Prüfung direkt beginnen."
        ],
        karte:{
            frage:"Wann wählst du einen Nachrichtenfluss?",
            antwort:"Wenn zwei getrennte Teilnehmer Nachrichten austauschen. Innerhalb desselben Pools verbindet ein Sequenzfluss die aufeinanderfolgenden Arbeitsschritte, auch über Lane-Grenzen hinweg."
        },
        offen:{
            frage:"Die Anfrage geht vom First Level zum Second Level desselben Support-Pools. Welche Verbindung brauchst du und welche Informationen gibst du weiter?",
            antwort:"Ein Sequenzfluss führt in die zweite Lane. In der Übergabe stehen unter anderem Gerätenummer, Fehlerbild, Auswirkungen, bisherige Tests und die konkrete offene Frage."
        },
        praxis:{
            titel:"Eine Druckerstörung übergeben", uebung:"prozess",
            frage:"Eine externe Kundin meldet eine Störung. Der Helpdesk benötigt die Gerätenummer und im Beispiel immer eine Prüfung durch den Second Level. Wähle die passenden Verbindungen. Verfolge beide Wege und skizziere den Ablauf mit Rückfrage. Markiere die Übergabe.",
            antwort:"Die Meldung gelangt als Nachricht von der Kundin zum Support. Im Support prüft der First Level die Nummer. Das XOR-Gateway führt bei vorhandener Nummer direkt zur Übergabe. Andernfalls folgen Rückfrage, Antwort der Kundin und erneute Prüfung. Die Rückfrage und die Antwort sind je ein Nachrichtenfluss zwischen den Pools.\n\nDie interne Übergabe ist ein Sequenzfluss vom First zum Second Level. Dieser prüft die Störung und sendet den Befund an die Kundin. Bleibt die Antwort auf eine Rückfrage aus, braucht der reale Prozess zusätzlich eine vereinbarte Frist.",
            kriterium:"Du unterscheidest Pool und Lane, kannst die Übergabe benennen und erreichst mit einer gültigen Antwort auf beiden Wegen einen klaren Abschluss."
        }
    },
    {
        id:"PRO_04", version:"v01", position:27, kapitel:4, titel:"Qualität und Change",
        niveau:"Transfer", minuten:60, vorwissen:["PRO_03","SEC_01"], bezug:["AP2 · Projekt","AP1 · Arbeitsplatz"],
        ziel:"Lege messbare Abnahmekriterien, eine Abbruchbedingung und einen überprüfbaren Rückfallplan fest.",
        quelle:{paket:"M2347", aufgabe:"A11", seite:4},
        themen:[["lf01","qualitaet"],["lf12b","tests"],["lf12b","abnahme"]],
        referenzen:[["fachbegriffe","rollback"]], fragen:["lf12bq015","PRO_04-Q1","lf01q030"],
        lektion:[
            "Ein Change ist eine geplante Änderung. Bei einer neuen Druckerzuordnung prüfst du zuerst, welche Räume, Konten und Anwendungen betroffen sind. Sichere die bisherige Zuordnung, erprobe die Rückkehr und vereinbare mit der verantwortlichen Person ein Zeitfenster und einen kleinen Pilotbereich.",
            "Ein Abnahmekriterium muss überprüfbar sein. Lege vor dem Start fest, wer was unter welchen Bedingungen testet. Notiere Soll, Ist und Entscheidung. Prüfe neben dem gewünschten Ergebnis auch, ob ein unbeteiligter Raum unverändert bleibt.",
            "Eine Abbruchregel bestimmt, wann die Einführung gestoppt wird. Beim Rollback stellst du den vorherigen Zustand wieder her und prüfst die Funktion erneut. Informiere die Betroffenen und dokumentiere die Ursache, die Korrektur und das Ergebnis des Nachtests."
        ],
        karte:{
            frage:"Was gehört zu einem brauchbaren Rückfallplan?",
            antwort:"Ein konkreter Auslöser, eine verantwortliche Person, ein vorher erprobter Weg zum alten Stand und ein Funktionstest nach der Wiederherstellung."
        },
        offen:{
            frage:"Warum reicht „Nach der Umstellung soll der Drucker besser funktionieren“ als Abnahmekriterium nicht aus?",
            antwort:"Es fehlen Messgröße, Zielwert und Testbedingungen. Zum Beispiel muss nach einer Neuanmeldung auf jedem der vier Pilot-PCs binnen 30 Sekunden die Testseite am Drucker des eigenen Raums ankommen."
        },
        praxis:{
            titel:"Den Druckerwechsel im Testraum abnehmen", uebung:"wechsel",
            frage:"Du betreust den Pilotbetrieb in Raum 2. Entscheide für jede Messreihe, ob du die Abnahme empfehlen kannst oder den Rückfall auslösen musst. Entwirf danach einen Plan mit Zuständigkeit, Zeitpunkt, Sicherung und Nachkontrolle.",
            antwort:"Vorab die Zuordnung für Raum 2 sichern und ihre Wiederherstellung testen. Die IT-Leitung stimmt das Zeitfenster ab und informiert beide Räume. Die Schul-IT stellt zunächst nur vier PCs um und prüft Ausdrucke, Dauer und den Kontroll-PC in Raum 3.\n\nBei einem Verstoß stoppt die IT-Leitung den Rollout. Die Schul-IT stellt die alte Zuordnung wieder her, meldet die Testkonten neu an und prüft die bisherigen Ziele in beiden Räumen. Ergebnisse und Information der Betroffenen kommen ins Ticket. Erst nach Korrektur und erfolgreichem Nachtest folgt eine neue Freigabe.",
            kriterium:"Dein Plan nennt das messbare Ziel, den Auslöser für den Rückfall und eine konkrete Probe, die die Wiederherstellung bestätigt."
        }
    }
];

const serviceFragen = [
    {
        id: "PRG_01-Q1", modul: "PRG_01",
        frage: "Du willst die beiden Fehler getrennt nachweisen. Welcher Test lässt nur Version A scheitern und welcher nur Version B?",
        beispiel: {
            titel: "Helpdesk · Wartezeiten in Minuten",
            felder: [
                ["Vorgabe", "Zähle alle Tickets mit mindestens 30 Minuten Wartezeit. Jeder Test startet bei null."],
                ["Version A", "Zählt alle Wartezeiten über 30 Minuten."],
                ["Version B", "Zählt ab 30 Minuten, beendet die Suche aber beim ersten Treffer."]
            ],
            tabelle: {
                spalten: ["Test","Wartezeiten"],
                zeilen: [
                    [1,"18, 30, 22"],
                    [2,"18, 31, 30"],
                    [3,"31, 18, 45"],
                    [4,"29, 31, 22"]
                ]
            }
        },
        richtig: "Nur A bei Test 1, nur B bei Test 3.",
        falsch: [
            "Nur A bei Test 1, nur B bei Test 2.",
            "Nur A bei Test 4, nur B bei Test 3.",
            "Nur A bei Test 4, nur B bei Test 2."
        ],
        hinweis: "Test 1 enthält genau einen Treffer bei 30 Minuten. A übersieht ihn, B zählt ihn. Test 3 hat zwei Treffer oberhalb der Grenze. A zählt beide, B bricht nach dem ersten ab. Bei Test 2 zählen beide nur ein Ticket statt zwei. Bei Test 4 liefern beide das richtige Ergebnis."
    },
    {
        id: "PRG_02-Q1", modul: "PRG_02",
        frage: "Welchen Titel und welchen Wert für das Attribut offen zeigt die Liste nach beiden Änderungen?",
        beispiel: {
            titel: "Ticketsystem · Zwei Objekte der Klasse Ticket",
            felder: [
                ["Start", "Ticket 41 und Ticket 42 heißen beide „Drucker Nord“ und sind offen. Ansichten mit derselben Nummer zeigen immer dasselbe Objekt."],
                ["Änderungen", "Im Detailfenster änderst du den Titel auf „Drucker West“. In der Suche schließt du das dort angezeigte Ticket."]
            ],
            tabelle: {
                spalten: ["Ansicht","Ticketnummer"],
                zeilen: [
                    ["Liste",42],
                    ["Detailfenster",42],
                    ["Suche",41]
                ]
            }
        },
        richtig: "„Drucker West“, offen = wahr.",
        falsch: [
            "„Drucker Nord“, offen = wahr.",
            "„Drucker West“, offen = falsch.",
            "„Drucker Nord“, offen = falsch."
        ],
        hinweis: "Die Klasse Ticket beschreibt die gemeinsamen Merkmale. Die Nummern 41 und 42 kennzeichnen zwei verschiedene Objekte, auch wenn ihre Startwerte gleich sind. Liste und Detailfenster zeigen beide Ticket 42. Es heißt jetzt „Drucker West“ und bleibt offen. Nur Ticket 41 wird geschlossen."
    },
    {
        id: "PRG_02-Q2", modul: "PRG_02",
        frage: "Welche Multiplizitäten an den beiden Enden der UML-Verbindung erlauben genau die vorgesehenen Zuordnungen?",
        beispiel: {
            titel: "Inventar · Verbindung zwischen Gerät und Ticket",
            felder: [
                ["Ticketannahme", "Der Support darf ein Ticket schon vor der Geräteauswahl speichern. Später darf er ihm höchstens ein Gerät zuordnen."],
                ["Inventar", "Auch Geräte ohne Störungsmeldung stehen im Inventar. Pro Gerät sind beliebig viele Tickets zulässig."]
            ]
        },
        richtig: "Am Gerät 0..1, am Ticket 0..*",
        falsch: [
            "Am Gerät 0..*, am Ticket 0..1",
            "Am Gerät 1..1, am Ticket 0..*",
            "Am Gerät 0..1, am Ticket 1..*"
        ],
        hinweis: "Lies von einem Ticket aus zum Gerät. Vor der Auswahl sind es null Geräte, danach höchstens eins. Deshalb steht 0..1 am Gerät. Von einem Gerät aus sind null bis beliebig viele Tickets erlaubt. Am Ticket steht also 0..*. Mit 1..1 am Gerät könnte der Support kein Ticket vorab erfassen."
    },
    {
        id: "PRG_02-Q3", modul: "PRG_02",
        frage: "Welche zwei Anweisungen sind außerhalb der Klasse Ticket für ein Ticketobjekt t zulässig? Prüfe jede Zeile einzeln. Die Variable status ist vom Typ Boolean.",
        beispiel: {
            titel: "Klasse Ticket · UML und Aufrufe in Pseudocode",
            felder: [
                ["Attribut", "− offen: Boolean"],
                ["Operation 1", "+ schliessen(): void"],
                ["Operation 2", "+ istOffen(): Boolean"]
            ],
            tabelle: {
                spalten: ["ID","Anweisung"],
                zeilen: [
                    ["A","t.schliessen()"],
                    ["B","status = t.schliessen()"],
                    ["C","t.offen = falsch"],
                    ["D","status = t.istOffen()"]
                ]
            }
        },
        richtig: "Die Anweisungen A und D.",
        falsch: [
            "Die Anweisungen A und B.",
            "Die Anweisungen B und C.",
            "Die Anweisungen C und D."
        ],
        hinweis: "Das Plus macht beide Operationen öffentlich. A schließt das Ticket ohne Argument. Bei B fehlt der Rückgabewert für die Zuweisung, wie void anzeigt. Das Minus kennzeichnet offen als privat und verhindert C. D liest den Zustand über istOffen() als Boolean."
    },
    {
        id:"PRO_03-Q1", modul:"PRO_03",
        frage: "Welche beiden Übergänge werden in diesem BPMN-Modell als Sequenzfluss gezeichnet?",
        beispiel: {
            titel: "Druckerstörung · Zuständigkeiten im Support",
            felder: [
                ["Teilnehmer", "Der Pool „IT-Service“ hat die Lanes Annahme und Technik. Die Schule ist ein eigener Pool."],
                ["Übergänge 1 und 2", "1 · Die Schule sendet die Störungsmeldung an die Annahme. 2 · Nach der Erfassung durch die Annahme prüft die Technik das Gerät."],
                ["Übergänge 3 und 4", "3 · Nach der Prüfung erstellt die Annahme den Abschlussbericht. 4 · Die Annahme übermittelt den Bericht an die Schule."]
            ]
        },
        richtig: "Die Übergänge 2 und 3.",
        falsch: [
            "Die Übergänge 1 und 2.",
            "Die Übergänge 1 und 4.",
            "Die Übergänge 3 und 4."
        ],
        hinweis: "Bei 2 und 3 wechselt die Zuständigkeit innerhalb des IT-Service. Beide Schritte setzen den Ablauf im selben Pool fort. Meldung und Abschlussbericht überqueren bei 1 und 4 die Grenze zwischen den Teilnehmern. Dafür brauchst du Nachrichtenflüsse."
    },
    {
        id:"PRO_03-Q2", modul:"PRO_03",
        frage: "Wie viele Nachrichtenflüsse enthält jeder Entwurf zwischen Support und Lieferant?",
        beispiel: {
            titel: "BPMN · Zwei Entwürfe für die Ersatzteilanfrage",
            felder: [
                ["Modell", "Support und Lieferant haben je einen eigenen Pool. Jede Übermittlung wird einzeln modelliert. Die interne Freigabe läuft zwischen zwei Lanes des Supports."],
                ["Entwurf A", "Der Support holt die interne Freigabe ein und sendet eine Anfrage. Der Lieferant bestätigt den Eingang und schickt später in einer zweiten Nachricht den Liefertermin."],
                ["Entwurf B", "Die interne Freigabe und die Anfrage bleiben gleich. Der Lieferant nennt den Termin bereits in der Eingangsbestätigung. Damit endet der Austausch."]
            ]
        },
        richtig: "Entwurf A hat 3, Entwurf B hat 2.",
        falsch: [
            "Entwurf A hat 4, Entwurf B hat 3.",
            "Entwurf A hat 2, Entwurf B hat 1.",
            "Entwurf A hat 3, Entwurf B hat 3."
        ],
        hinweis: "In A überqueren Anfrage, Bestätigung und Termin die Poolgrenze jeweils einzeln. In B enthält die Antwort bereits den Termin. Die Freigabe im Support wechselt nur die Lane und zählt in keinem Entwurf als Nachricht zwischen den Pools."
    },
    {
        id:"PRO_04-Q1", modul:"PRO_04",
        frage: "Wann muss die Einführung gestoppt werden und welcher Nachweis schließt den Rückfall ab?",
        beispiel: {
            titel: "Neue Ticketmaske · Freigabe im Pilotbetrieb",
            felder: [
                ["Abbruchregel", "Sobald zwei gültige Testtickets in Folge nicht gespeichert werden, wird die alte Maske wiederhergestellt. Ein erfolgreicher Versuch unterbricht die Fehlerfolge."],
                ["Testlauf", "Nr. 1 schlägt fehl. Nr. 2 wird gespeichert. Nr. 3 und Nr. 4 schlagen fehl. Alle Eingaben sind gültig."],
                ["Rückfallziel", "Mit der alten Maske muss das Team wieder neue Tickets dauerhaft erfassen können."]
            ]
        },
        richtig: "Nach Nr. 4 stoppen, ein neues Ticket speichern und erneut öffnen.",
        falsch: [
            "Nach Nr. 3 stoppen, ein neues Ticket speichern und erneut öffnen.",
            "Nach Nr. 4 stoppen, das gespeicherte Ticket Nr. 2 erneut öffnen.",
            "Nach Nr. 3 stoppen, die Eingabefelder der alten Maske aufrufen."
        ],
        hinweis: "Nr. 2 unterbricht die Fehlerfolge. Erst Nr. 3 und Nr. 4 scheitern direkt hintereinander. Nach dem Rückfall belegt ein neu gespeichertes und wieder geöffnetes Ticket die Schreibfunktion. Ein älteres Ticket belegt nur den Lesezugriff."
    }
];
