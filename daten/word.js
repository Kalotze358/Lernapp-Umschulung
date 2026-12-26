// Unterrichtspaket M2335 · Aufgaben und Lösungen vom 01.10.2026
const wordModule = [
    {
        id:"OFF_04", version:"v01", position:54, kapitel:9, titel:"Word-Grundlagen",
        niveau:"Einstieg", minuten:30, vorwissen:[], bezug:["Office · Textverarbeitung"],
        ziel:"Gliedere eine kurze Geräteübergabe mit Formatvorlagen und prüfe, ob alle Abschnitte in der Navigation auftauchen.",
        quelle:{paket:"M2335",aufgabe:"A3",seite:1},
        themen:[["lf02","dokumentation-uebergabe"],["lf12b","kundenuebergabe"]],
        fragen:["OFF_04-Q1","OFF_04-Q2","OFF_04-Q3"],
        lektion:[
            "Eine Kollegin sucht in der Übergabe die Kontaktstelle für Störungen. Gib den gleichrangigen Abschnitten Zweck, Bedienung und Hilfe die Formatvorlage „Überschrift 1“. Für einen Unterpunkt wie „Drucken“ unter Bedienung wäre „Überschrift 2“ passend.",
            "Markiere in Word eine Überschrift im Dokumenttext und wähle unter Start die passende Formatvorlage. Blende unter Ansicht den Navigationsbereich ein. Ein Klick auf eine Überschrift führt zum zugehörigen Abschnitt. So erkennst du auch fehlende Überschriften oder eine falsche Ebene.",
            "Fett und Schriftgröße gestalten einzelne Zeichen. Einzug, Ausrichtung und Abstand gelten für Absätze. Wenn du eine Formatvorlage änderst, übernehmen die zugeordneten Absätze die Änderung gemeinsam. Bei Ausreißern prüfst du zusätzlich die direkte Formatierung.",
            "Am Zeilenende bricht Word den Text selbst um. Mit Enter beginnst du einen neuen Absatz. Umschalt+Enter erzeugt eine neue Zeile im selben Absatz. Für gleichmäßige Lücken stellst du den Absatzabstand ein. Mit dem Zeichen ¶ kannst du überzählige Leerabsätze aufspüren.",
            "Prüfe vor der Übergabe Inhalt, Gliederung und Versionsstand. Entferne vertrauliche Angaben und unerwünschte Kommentare. Öffne die fertige Datei erneut und kontrolliere das Ergebnis."
        ],
        karte:{
            frage:"Warum helfen Überschriftenformatvorlagen in einer längeren Anleitung?",
            antwort:"Sie legen die Gliederung für die Navigation und das automatische Inhaltsverzeichnis fest. Änderungen an einer Vorlage wirken auf alle zugeordneten Überschriften."
        },
        offen:{
            frage:"Zehn Kapitelüberschriften sollen anders aussehen. Welche fünf Gründe sprechen für eine gemeinsame Formatvorlage?",
            antwort:"Die Kapitel haben dieselbe Funktion. Ich ändere die Vorlage zentral, halte das Aussehen einheitlich und übersehe seltener eine Stelle. Die Gliederung bleibt für die Navigation und das Inhaltsverzeichnis nutzbar."
        },
        praxis:{
            titel:"Eine Übergabe fürs Schulnotebook", uebung:"uebergabetext",
            frage:"Schreibe für IT-0012 je einen kurzen Absatz zu Zweck, Bedienung und Hilfe. Gib allen drei Titeln die Vorlage „Überschrift 1“ und ersetze die Leerabsätze durch einen festen Abstand. Wechsle den Stil und prüfe die drei Sprungziele.",
            antwort:"Zweck · Das Notebook IT-0012 steht für den Unterricht in Raum 101 bereit.\n\nBedienung · Melde dich mit deinem Schulkonto an. Wähle für Ausdrucke den Drucker IT-22 und melde dich nach der Arbeit ab.\n\nHilfe · Melde eine Störung mit Geräte-ID, Raum und Fehlermeldung beim Helpdesk.\n\nMit „Überschrift 1“ stehen alle drei Abschnitte auf derselben Ebene. 6 oder 12 Punkt Abstand halten die Absätze gleichmäßig auseinander.",
            kriterium:"Die drei Abschnitte sind in der Navigation direkt erreichbar. Die gemeinsame Vorlage ändert alle drei Überschriften. Die Anleitung erklärt, was zu tun ist und wer bei Problemen hilft."
        }
    },
    {
        id:"OFF_05", version:"v01", position:55, kapitel:9, titel:"Tabellen und Grafiken",
        niveau:"Anwendung", minuten:45, vorwissen:["OFF_04"], bezug:["Office · Dokumentation"],
        ziel:"Gestalte eine Inventarliste über zwei Seiten und ergänze eine proportionale Netzskizze mit Beschriftung und Textalternative.",
        quelle:{paket:"M2335",aufgabe:"A1",seite:1},
        themen:[["lf03","netzwerkdokumentation"],["lf02","dokumentation-uebergabe"]],
        fragen:["OFF_05-Q1","OFF_05-Q2","OFF_05-Q3"],
        lektion:[
            "Eine Inventarliste braucht pro Gerät eine Zeile. Gib der Geräte-ID, dem Typ, dem Standort, der Zuständigkeit und dem Status eigene Spalten. Mit einer eindeutigen Kennung kannst du dasselbe Gerät auch in einer Skizze wiederfinden.",
            "Markiere in Word die oberste Tabellenzeile und aktiviere unter Tabellenlayout die Wiederholung der Überschriftenzeilen. Bei einem automatischen Seitenwechsel erscheint der Tabellenkopf auch auf der Folgeseite. Ein manueller Seitenumbruch innerhalb der Tabelle verhindert diese Wiederholung.",
            "Falls die Tabelle zu breit ist, prüfe zuerst die benötigten Spalten, kürze lange Spaltentitel und passe Breiten und Zellränder an. Kontrolliere in der Druckansicht, ob alle Werte lesbar bleiben und zusammengehörige Angaben auf derselben Seite stehen.",
            "Ein Bild in der Einstellung „Mit Text in Zeile“ folgt dem Textfluss. Behalte beim Skalieren die Proportionen bei. Für eine Vorlage mit 1.600 × 900 Pixeln gilt bei 16 cm Breite eine Höhe von 16 × 900 ÷ 1.600 = 9 cm. Prüfe auch die Lesbarkeit der Beschriftung.",
            "Eine Bildunterschrift benennt die Abbildung für alle Leser. Der Alternativtext vermittelt die entscheidende Information auch ohne Bild. Nenne in einer Netzskizze die relevanten Geräte und ihre Verbindung. Überprüfe vor der Weitergabe Bildrechte, sensible Angaben und die endgültige Ausgabe."
        ],
        karte:{
            frage:"Wozu dienen wiederholte Tabellenüberschriften?",
            antwort:"Auf der Folgeseite sind die Spalten und gegebenenfalls ihre Einheiten weiterhin zu erkennen. Die erste Zeile liefert die Überschriften für alle Seiten."
        },
        offen:{
            frage:"Die Skizze wird von 16 cm auf 12 cm Breite verkleinert. Welche Höhe passt zu 1.600 × 900 Pixeln und was prüfst du zusätzlich?",
            antwort:"12 × 900 ÷ 1.600 = 6,75 cm. Ich prüfe die Lesbarkeit von Gerätenamen und Verbindungen, die Proportionen sowie den sichtbaren Ausschnitt in der endgültigen Datei."
        },
        praxis:{
            titel:"Zwei Seiten Inventar und eine Netzskizze", uebung:"inventarblatt",
            frage:"Ergänze die fünf Inventarspalten. Sorge dafür, dass auf Seite 2 dieselben Spaltenköpfe erscheinen. Stelle die Skizze im Verhältnis 16 zu 9 dar. Ergänze eine Bildunterschrift und beschreibe den Druckweg für jemanden, der die Skizze nicht sehen kann.",
            antwort:"Die fünf Spalten sind Geräte-ID, Typ, Standort, Zuständigkeit und Status. Bei automatischem Seitenwechsel und aktivierter Wiederholung erscheinen die Überschriften auf beiden Seiten.\n\nFür die Skizze passen zum Beispiel 16 × 9 cm. Bildunterschrift · Druckweg des Schulnotebooks. Alternativtext · Das Notebook IT-0012 sendet den Druckauftrag über den Switch IT-17 an den Drucker IT-22.\n\nPrüfe beide Seiten und vergleiche die drei Kennungen mit der Liste.",
            kriterium:"Beide Seiten haben lesbare Spaltenüberschriften. Geräte-IDs und Standorte stimmen. Die Skizze behält ihre Proportionen. Die Verbindung ist auch ohne das Bild verständlich."
        }
    }
];

const wordFragen = [
    {
        id: "OFF_04-Q1", modul: "OFF_04",
        frage: "Welche Änderung bringt alle drei Titel auf dieselbe Gliederungsebene?",
        beispiel: {
            titel: "Geräteübergabe · Navigation in Word",
            felder: [
                ["Soll", "Zweck, Bedienung und Hilfe sind gleichrangige Hauptabschnitte im Textkörper. Die Vorlage für Hauptabschnitte ist „Überschrift 1“."],
                ["Ist", "Zweck nutzt „Überschrift 1“. Bedienung ist ein fett formatierter Standardabsatz. Hilfe nutzt „Überschrift 2“."]
            ]
        },
        richtig: "Bedienung und Hilfe jeweils „Überschrift 1“ zuweisen.",
        falsch: [
            "Bedienung und Hilfe jeweils „Überschrift 2“ zuweisen.",
            "Nur Bedienung die Vorlage „Überschrift 1“ zuweisen.",
            "Nur Hilfe die Vorlage „Überschrift 1“ zuweisen."
        ],
        hinweis: "Bedienung fehlt bisher in der Navigation. Hilfe erscheint als Unterpunkt. Mit „Überschrift 1“ für beide Absätze stehen alle drei Titel auf derselben Ebene. Direktes Fettformat ändert die Gliederung nicht."
    },
    {
        id: "OFF_04-Q2", modul: "OFF_04",
        frage: "Welche Tastenfolge erzeugt die gewünschte Struktur an den beiden Stellen?",
        beispiel: {
            titel: "Anschriftenblock · Word für Windows",
            felder: [
                ["Stelle 1", "Nach „Schul-IT“ soll „Raum 101“ in der nächsten Zeile desselben Absatzes stehen."],
                ["Stelle 2", "Nach „Raum 101“ beginnt ein eigener Absatz mit der Anrede."],
                ["Vorgabe", "Kein Seitenwechsel. Nenne die Eingaben in dieser Reihenfolge."]
            ]
        },
        richtig: "Umschalt+Enter, dann Enter",
        falsch: [
            "Enter, dann Umschalt+Enter",
            "Strg+Enter, dann Enter",
            "Umschalt+Enter, dann Strg+Enter"
        ],
        hinweis: "Umschalt+Enter fügt einen Zeilenumbruch innerhalb des Anschriftenabsatzes ein. Enter beendet diesen Absatz und beginnt die Anrede. Strg+Enter würde einen Seitenumbruch einfügen."
    },
    {
        id: "OFF_04-Q3", modul: "OFF_04",
        frage: "Welche Änderung an der Vorlage löst das Problem für alle Schritte?",
        beispiel: {
            titel: "Serviceanleitung · Abstand zwischen Arbeitsschritten",
            felder: [
                ["Ist", "Jeder Arbeitsschritt ist ein eigener Absatz mit einfachem Zeilenabstand und 0 pt Abstand davor und danach. Es gibt keine Leerabsätze."],
                ["Soll", "Auch bei langen Schritten sollen die Zeilen innerhalb des Schritts so dicht wie bisher stehen. Hinter jedem Schritt sind 6 pt zusätzlicher Platz gewünscht, auch hinter dem letzten."],
                ["Vorgabe", "Der erste Schritt beginnt bündig. Word berücksichtigt Abstände zwischen Absätzen derselben Vorlage."]
            ]
        },
        richtig: "Zeilenabstand einfach, Abstand danach 6 pt.",
        falsch: [
            "Zeilenabstand einfach, Abstand davor 6 pt.",
            "Zeilenabstand genau 6 pt, Abstand danach 0 pt.",
            "Zeilenabstand 1,5-fach, Abstand danach 6 pt."
        ],
        hinweis: "Die Zeilen innerhalb eines Schritts behalten einfachen Abstand. Die 6 pt gehören in den Abstand nach dem Absatz. Ein Abstand davor würde die Lücke an eine andere Stelle setzen. Eine feste Zeilenhöhe würde auch die Zeilen innerhalb des Schritts verändern."
    },
    {
        id: "OFF_05-Q1", modul: "OFF_05",
        frage: "Welche Änderung lässt die Spaltentitel auch nach dem Einfügen weiterer Geräte mitwandern?",
        beispiel: {
            titel: "Inventarliste · Drucklayout in Word",
            felder: [
                ["Befund", "Die erste Zeile ist als wiederholte Tabellenüberschrift eingerichtet. Vor Gerät 11 wurde innerhalb der Tabelle ein manueller Seitenumbruch eingefügt. Auf Seite 2 fehlen die Spaltentitel."],
                ["Vorgabe", "Die Liste soll eine durchgehende Tabelle mit automatisch wiederholten Spaltentiteln bleiben."]
            ]
        },
        richtig: "Den manuellen Umbruch entfernen und Word die Seiten aufteilen lassen.",
        falsch: [
            "Den Umbruch behalten und die erste Datenzeile zusätzlich wiederholen.",
            "Den Umbruch durch eine zweite Tabelle mit kopierter Titelzeile ersetzen.",
            "Den Umbruch behalten und das Teilen einzelner Datenzeilen zulassen."
        ],
        hinweis: "Word wiederholt die Tabellenüberschrift bei automatischen Seitenwechseln. Ein manueller Seitenumbruch in der Tabelle unterbricht das. Die Option zum Teilen einer Datenzeile betrifft nur den Umbruch innerhalb dieser Zeile."
    },
    {
        id: "OFF_05-Q2", modul: "OFF_05",
        frage: "Welche Größe füllt den verfügbaren Platz proportional so weit wie möglich aus?",
        beispiel: {
            titel: "Inventarblatt · Netzskizze einpassen",
            felder: [
                ["Original", "16 cm breit und 9 cm hoch"],
                ["Platz", "Höchstens 12 cm Breite und 6,3 cm Höhe"],
                ["Vorgabe", "Die gesamte Skizze soll ohne Zuschnitt und ohne Verzerrung sichtbar bleiben. Die Breite steht jeweils zuerst."]
            ]
        },
        richtig: "11,2 cm × 6,3 cm",
        falsch: [
            "12,0 cm × 6,75 cm",
            "12,0 cm × 6,3 cm",
            "10,4 cm × 5,85 cm"
        ],
        hinweis: "Bei 12 cm Breite wäre die Skizze 6,75 cm hoch und damit zu groß. Die Höhe begrenzt den Maßstab auf 6,3 ÷ 9 = 70 %. Aus 16 cm werden 11,2 cm. Auch 10,4 × 5,85 cm wäre proportional, ließe aber Platz ungenutzt."
    },
    {
        id: "OFF_05-Q3", modul: "OFF_05",
        frage: "Welcher Alternativtext beschreibt den tatsächlichen Druckweg vollständig?",
        beispiel: {
            titel: "Übergabeblatt · Verbindungen in der Skizze",
            felder: [
                ["Geräte", "IT-0012 ist das Notebook, IT-17 der Switch und IT-22 der Drucker. IT-18 ist ein Monitor."],
                ["Pfeile", "Der Druckauftrag läuft vom Notebook zum Switch und von dort zum Drucker. Der Monitor ist nur über ein Bildkabel angeschlossen."],
                ["Ziel", "Start, Zwischenstation und Ziel des Auftrags sollen mit den richtigen Kennungen erkennbar sein."]
            ]
        },
        richtig: "Notebook IT-0012 sendet über Switch IT-17 an Drucker IT-22.",
        falsch: [
            "Notebook IT-0012 sendet über Switch IT-18 an Drucker IT-22.",
            "Drucker IT-22 sendet über Switch IT-17 an Notebook IT-0012.",
            "Notebook IT-12 sendet über Switch IT-17 an Drucker IT-22."
        ],
        hinweis: "Der Druckauftrag beginnt bei IT-0012 und erreicht IT-22 über IT-17. IT-18 ist der Monitor. Auch die Richtung und die Nullen in der Gerätekennung gehören zur Aussage der Skizze."
    }
];
