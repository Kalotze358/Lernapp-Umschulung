// Unterrichtspaket M2335 · Aufgaben und Lösungen vom 01.10.2026
const officeAbschlussModule = [
    {
        id:"OFF_06", version:"v01", position:56, kapitel:9, titel:"Lange Dokumente",
        niveau:"Anwendung", minuten:45, vorwissen:["OFF_04","OFF_05"], bezug:["AP2 · Projekt"],
        ziel:"Gliedere eine Projektdokumentation. Halte die Inventartabelle allein im Querformat und prüfe nach einer Änderung das Verzeichnis und einen Querverweis.",
        quelle:{paket:"M2335",aufgabe:"A1",seite:1},
        themen:[["lf12b","projektdokumentation"]], fragen:["OFF_06-Q1","OFF_06-Q2","OFF_06-Q3"],
        lektion:[
            "Plane die Dokumentation vor dem Schreiben. Beim Geräteprojekt sind Auftrag, Umsetzung und Abnahme drei gleichrangige Kapitel. Der Aufbau und die Inventartabelle erläutern die Umsetzung. Sie erhalten die zweite Überschriftenebene. Die Anlage enthält den ausführlichen Testbeleg.",
            "Ein Seitenumbruch beginnt eine neue Seite. Ein Abschnittsumbruch ermöglicht eigene Seiteneinstellungen, etwa für Ausrichtung, Kopfzeilen oder Nummerierung. Eine ausgeblendete Seitenzahl allein ändert den Zählbeginn nicht.",
            "Für eine breite Tabelle mitten im Dokument fügst du davor und danach je einen Abschnittsumbruch mit Beginn auf der nächsten Seite ein. Wähle Querformat nur für den Tabellenabschnitt. Kontrolliere die beiden Nachbarseiten und den weiteren Seitenverlauf.",
            "Ein automatisch erzeugtes Inhaltsverzeichnis nutzt die Überschriften. Nach einer reinen Verschiebung kann es genügen, die Seitenzahlen zu aktualisieren. Nach einer Umbenennung oder einer geänderten Ebene aktualisierst du das ganze Verzeichnis. Korrigiere den Titel im Dokumenttext.",
            "Ein Querverweis als Feld bezieht sich auf ein vorhandenes Ziel. Nach einer Änderung aktualisierst du auch dieses Feld und prüfst das verknüpfte Ziel. Eine eingetippte Seitenzahl behält ihren alten Wert. Vergleiche vor der Weitergabe Verzeichnis, Querverweise und Seitenumbrüche mit der fertigen Ausgabe."
        ],
        karte:{
            frage:"Wodurch unterscheidet sich ein Abschnittsumbruch von einem Seitenumbruch?",
            antwort:"Ein Abschnitt kann eigene Seiteneinstellungen bekommen. Ein reiner Seitenumbruch setzt den Text auf der nächsten Seite im selben Abschnitt fort."
        },
        offen:{
            frage:"Nach der Aktualisierung stimmen die Seitenzahlen, aber ein umbenanntes Kapitel trägt im Verzeichnis noch seinen alten Namen. Was prüfst du?",
            antwort:"Ich prüfe die Überschrift und ihre Ebene im Dokumenttext. Dann aktualisiere ich das gesamte Verzeichnis und vergleiche Titel, Reihenfolge und Seiten. Den Querverweis prüfe ich gesondert."
        },
        praxis:{
            titel:"Eine Seite mehr im Projektbericht", uebung:"projektbericht",
            frage:"Ordne Aufbau und Geräteübersicht als Unterkapitel der Umsetzung ein. Benenne das dritte Hauptkapitel um. Grenze die Tabelle vor und nach der Seite ab und stelle sie quer. Füge vor ihr eine Testseite ein. Aktualisiere das Verzeichnis und den Verweis aus dem Auftrag auf die Tabelle.",
            antwort:"Auftrag, Umsetzung und zum Beispiel Abnahme erhalten Ebene 1. Aufbau und Geräteübersicht erhalten Ebene 2. Die Tabelle steht zwischen zwei Abschnittsumbrüchen und ist als einzige Seite quer.\n\nMit Testseite steht die Tabelle auf Seite 5, das dritte Kapitel auf Seite 6 und Anlage A auf Seite 7. Aktualisiere das ganze Verzeichnis. Setze einen Querverweis als Feld auf die Geräteübersicht und aktualisiere ihn. Prüfe, ob er auf Seite 5 führt.",
            kriterium:"Alle drei Kapitel, die zwei Unterkapitel und die Anlage stimmen mit dem Verzeichnis überein. Nur die Tabelle ist quer und das Verweisfeld führt nach der Änderung zur richtigen Seite."
        }
    },
    {
        id:"OFF_07", version:"v01", position:57, kapitel:9, titel:"Formulare und Serienbriefe",
        niveau:"Anwendung", minuten:45, vorwissen:["OFF_04"], bezug:["Office · Seriendruck"],
        ziel:"Wähle passende Formularfelder und prüfe drei einzelne Übergabebestätigungen auf richtige Zuordnung, fehlende Werte und führende Nullen.",
        quelle:{paket:"M2335",aufgabe:"A1",seite:1},
        themen:[["lf02","dokumentation-uebergabe"],["lf12b","kundenuebergabe"]],
        fragen:["OFF_07-Q1","OFF_07-Q2","OFF_07-Q3"],
        lektion:[
            "Ein Formular führt durch die Eingabe. Verwende ein Textfeld für eine Gerätekennung, ein Datumsfeld für den Übergabetag und ein Kontrollkästchen für eine Bestätigung. Für ein ausführliches Fehlerbild eignet sich mehrzeiliger Text.",
            "Ein Dropdown begrenzt die Auswahl auf vorgegebene Werte. Ein Kombinationsfeld kann zusätzlich freie Eingaben zulassen. Überlege, welche Angaben der Vorgang braucht. Für eine Geräteübergabe gehören keine Kennwörter in die Vorlage.",
            "Beim Seriendruck enthält das Hauptdokument den gemeinsamen Text mit Platzhaltern. Die Datenquelle enthält je Vorgang eine Zeile. Jede Spalte liefert ein Feld, etwa Name oder Gerätenummer. Aus einer ausgewählten Zeile entsteht eine persönliche Bestätigung.",
            "Lege Kennungen mit führenden Nullen von Anfang an als Text an. Aus 0042 wird als Zahl 42. Eine spätere Umstellung auf Text stellt die verlorenen Stellen nicht von selbst wieder her. Prüfe die Originalquelle und die Vorschau.",
            "Definiere für leere optionale Felder eine sinnvolle Ausgabe. Fehlt ein erforderlicher Standort, kläre ihn vor der Freigabe. Prüfe in jeder Vorschau Name, Zuordnung und Umbruch. Gib jedem Empfänger nur die zugehörige Einzelausgabe."
        ],
        karte:{
            frage:"Wann passt eine Auswahlliste zum Formular?",
            antwort:"Wenn genau die angebotenen Werte zulässig sind, etwa die Gerätestatus Aktiv, Reserve und Wartung."
        },
        offen:{
            frage:"Bei zehn Datensätzen entstehen acht einseitige und zwei zweiseitige Bestätigungen. Wie viele Seiten erwartest du und was prüfst du zusätzlich?",
            antwort:"8 × 1 + 2 × 2 ergibt 12 Seiten für zehn Vorgänge. Ich prüfe die Grenzen zwischen den Dokumenten und vergleiche die Daten jedes Vorgangs mit der richtigen Person."
        },
        praxis:{
            titel:"Drei Geräte einzeln übergeben", uebung:"serienbrief",
            frage:"Ordne fünf Formularfeldern die passenden Steuerelemente zu. Prüfe dann alle drei Bestätigungen. Erhalte die führenden Nullen der Ausgabenummer. Behandle eine fehlende Anrede neutral und ergänze den bestätigten Standort des Monitors.",
            antwort:"Kennung als Text, Status als feste Liste, Fehlerbild als mehrzeiliger Text, Empfang als Kontrollkästchen und Übergabetag als Datum.\n\nDie Nummern lauten 0042, 0103 und 1028. Bei leerer Anrede genügt „Guten Tag,“. Der Monitor IT-18 gehört laut Inventar in Raum 103. Prüfe jede Vorschau einzeln und vergleiche sie mit der jeweiligen Quellzeile.",
            kriterium:"Alle fünf Feldtypen passen. Die drei Bestätigungen zeigen jeweils genau einen Vorgang. Die Nummern bleiben vollständig und es erscheinen keine leeren Platzhalter."
        }
    }
];

const officeAbschlussFragen = [
    {
        id: "OFF_06-Q1", modul: "OFF_06",
        frage: "Welche Umbrüche brauchst du unmittelbar vor und nach der Tabelle?",
        beispiel: {
            titel: "Projektbericht · Eine Seite im Querformat",
            felder: [
                ["Seiten", "Die Umsetzung steht im Hochformat, die Geräteübersicht im Querformat und die Abnahme wieder im Hochformat."],
                ["Ausgangslage", "Der Bericht hat bisher nur einen Abschnitt. Jedes der drei Elemente soll auf einer neuen Seite beginnen."],
                ["Plan", "Du stellst ausschließlich den Abschnitt mit der Tabelle auf Querformat. Alle angebotenen Abschnittsumbrüche sind vom Typ „Nächste Seite“."]
            ]
        },
        richtig: "Davor Abschnittsumbruch, danach Abschnittsumbruch.",
        falsch: [
            "Davor Seitenumbruch, danach Abschnittsumbruch.",
            "Davor Abschnittsumbruch, danach Seitenumbruch.",
            "Davor Seitenumbruch, danach Seitenumbruch."
        ],
        hinweis: "Wähle vor und nach der Tabelle einen Abschnittsumbruch vom Typ „Nächste Seite“. So erhält sie eigene Seiteneinstellungen. Ein einfacher Seitenumbruch auf einer Seite der Tabelle ließe den angrenzenden Text im selben Abschnitt."
    },
    {
        id: "OFF_06-Q2", modul: "OFF_06",
        frage: "Welcher Eintrag steht unmittelbar nach dieser Aktualisierung im Inhaltsverzeichnis?",
        beispiel: {
            titel: "Projektbericht · Verschobenes Kapitel",
            felder: [
                ["Alter Stand", "Das automatische Inhaltsverzeichnis zeigt „3 Abschluss“ auf Seite 5."],
                ["Bearbeitung", "Das Kapitel heißt jetzt „3 Abnahme“ und beginnt nach dem Einfügen des Testprotokolls auf Seite 6."],
                ["Aktion", "In Word wird ausschließlich „Nur Seitenzahlen aktualisieren“ gewählt."]
            ]
        },
        richtig: "3 Abschluss · Seite 6",
        falsch: [
            "3 Abnahme · Seite 6",
            "3 Abschluss · Seite 5",
            "3 Abnahme · Seite 5"
        ],
        hinweis: "Die Seitenzahl wird auf 6 gesetzt, der alte Titel bleibt stehen. Erst beim Aktualisieren des gesamten Verzeichnisses übernimmt Word auch den geänderten Überschriftentext."
    },
    {
        id: "OFF_06-Q3", modul: "OFF_06",
        frage: "Welche Art von Querverweis liefert auch nach weiteren Verschiebungen die gewünschte Zahl?",
        beispiel: {
            titel: "Projektbericht · Verweis im Fließtext",
            felder: [
                ["Text", "Der Satz lautet „Siehe Geräteübersicht auf Seite 4.“ Die 4 wurde bisher von Hand eingetragen."],
                ["Ziel", "Die Tabelle trägt die Beschriftung „Tabelle 2 – Geräteübersicht“ und steht jetzt auf Seite 5. Das Kapitel „Umsetzung“ beginnt auf Seite 3."],
                ["Vorgabe", "Der Verweis soll nach dem Aktualisieren der Felder die aktuelle Seite der Tabelle anzeigen."]
            ]
        },
        richtig: "Seitenzahl der Beschriftung „Tabelle 2“ einfügen.",
        falsch: [
            "Nummer der Beschriftung „Tabelle 2“ einfügen.",
            "Seitenzahl der Überschrift „Umsetzung“ einfügen.",
            "Kapitelnummer der Überschrift „Umsetzung“ einfügen."
        ],
        hinweis: "Das Ziel ist die Tabellenbeschriftung und die gewünschte Angabe deren Seitenzahl. Nach dem Aktualisieren steht dort 5. Die Tabellennummer 2 und die Startseite 3 des Kapitels sind andere Angaben."
    },
    {
        id: "OFF_07-Q1", modul: "OFF_07",
        frage: "Welche drei Steuerelemente passen in dieser Reihenfolge?",
        beispiel: {
            titel: "Geräteausgabe · Word-Formular",
            felder: [
                ["Status", "Genau ein Wert aus „Aktiv“, „Reserve“ oder „Reparatur“. Eigene Einträge sind ausgeschlossen."],
                ["Fehlerbild", "Freie Beschreibung über mehrere Zeilen."],
                ["Empfang", "Ein Häkchen bestätigt die Übernahme."]
            ]
        },
        richtig: "Dropdown · mehrzeiliger Text · Kontrollkästchen",
        falsch: [
            "Kombinationsfeld · mehrzeiliger Text · Kontrollkästchen",
            "Dropdown · einzeiliger Text · Kontrollkästchen",
            "Kontrollkästchen · mehrzeiliger Text · Dropdown"
        ],
        hinweis: "Das Dropdown begrenzt den Status auf vorgegebene Werte. Ein Kombinationsfeld erlaubt auch Eingaben. Für die Beschreibung brauchst du mehrere Zeilen. Der Empfang lässt sich mit einem einzelnen Kontrollkästchen bestätigen."
    },
    {
        id: "OFF_07-Q2", modul: "OFF_07",
        frage: "Welche Korrektur erhält alle Kennungen beim nächsten Import?",
        beispiel: {
            titel: "Serienbrief · Kennungen aus einer CSV-Datei",
            felder: [
                ["Quelle", "Die gültigen Kennungen lauten 0042, 042 und 1028. Die ersten beiden gehören zu verschiedenen Vorgängen."],
                ["Befund", "Nach einem Import als ganze Zahlen erscheinen 42, 42 und 1028. Die Originaldatei ist noch vorhanden."],
                ["Anforderung", "Die vollständigen Zeichenfolgen aus der Quelle müssen erhalten bleiben."]
            ]
        },
        richtig: "Die CSV erneut laden und die Kennung beim Import als Text festlegen.",
        falsch: [
            "Die importierten Zahlen in Text umwandeln und die Spalte neu verbinden.",
            "Die importierten Zahlen mit vier Stellen formatieren und erneut verbinden.",
            "Im Seriendruck alle Nummern mit einem vierstelligen Zahlenformat ausgeben."
        ],
        hinweis: "Die beiden Zahlen 42 enthalten keine Information mehr über die ursprüngliche Länge. Vier Stellen würden auch aus 042 den anderen Vorgang 0042 machen. Importiere die Originalspalte als Text und vergleiche die Vorschau mit der Quelle."
    },
    {
        id: "OFF_07-Q3", modul: "OFF_07",
        frage: "Welche Einzelausgabe darf nach dem Abgleich für Robin Muster freigegeben werden?",
        beispiel: {
            titel: "Seriendruck · Drei Ausgabevorgänge",
            felder: [
                ["0042", "Mia Beispiel · IT-0012"],
                ["0103", "Robin Muster · IT-12"],
                ["1028", "León Übung-Schulze · IT-18"],
                ["Bestand", "IT-0012 steht in Raum 101, IT-12 in Raum 102 und IT-18 in Raum 103."],
                ["Prüfung", "Jeder Entwurf enthält nur eine Bestätigung. Vorgang, Name, Gerätekennung und Standort müssen zusammenpassen."]
            ]
        },
        richtig: "0103 · Robin Muster · IT-12 · Raum 102",
        falsch: [
            "0103 · Robin Muster · IT-0012 · Raum 101",
            "0042 · Robin Muster · IT-12 · Raum 102",
            "0103 · Robin Muster · IT-12 · Raum 103"
        ],
        hinweis: "Zu Robin Muster gehört der Vorgang 0103 mit IT-12. Erst der Abgleich mit dem Bestand liefert Raum 102. IT-0012 ist ein anderes Gerät. Prüfe jede Einzelausgabe vor der Weitergabe getrennt."
    }
];
