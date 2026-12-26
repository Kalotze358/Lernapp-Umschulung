const programmierungFragen = [
    {
        id: "prog001",
        frage: "In welcher Variablen steht nach der letzten Zeile noch der ursprüngliche Raumname?",
        beispiel: {
            sprache: "Python",
            text: "raum_a = \"Labor\"\nraum_b = raum_a\nraum_a = \"Büro\""
        },
        antworten: [
            {
                text: "in raum_b",
                richtig: true
            },
            {
                text: "in raum_a",
                richtig: false
            },
            {
                text: "in beiden",
                richtig: false
            },
            {
                text: "in keiner",
                richtig: false
            }
        ],
        hinweis: "Zuerst zeigen beide Namen auf den Text „Labor“. Die letzte Zeile weist nur raum_a den neuen Text zu. raum_b behält den bisherigen Wert.",
        lernfelder: ["lf05"],
        themen: ["variablen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog002",
        frage: "Der Helpdesk soll ab einschließlich zehn Tickets warnen. Welche Python-Bedingung passt für jede ganzzahlige Ticketzahl?",
        codeAntworten: true,
        antworten: [
            {
                text: "if anzahl > 10:",
                richtig: false
            },
            {
                text: "if anzahl == 10:",
                richtig: false
            },
            {
                text: "if anzahl >= 10:",
                richtig: true
            },
            {
                text: "if anzahl <= 10:",
                richtig: false
            }
        ],
        hinweis: "Bei 10 und auch bei 11 soll die Warnung erscheinen, bei 9 noch nicht. Der Vergleich >= schließt die Grenze ein und erfasst alle größeren Werte.",
        lernfelder: ["lf05"],
        themen: ["bedingungen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog003",
        frage: "Welche Meldung gibt Python für den freien Speicher aus?",
        beispiel: {
            sprache: "Python",
            text: "frei_gb = 10\nif frei_gb == 0:\n    print(\"leer\")\nelif frei_gb < 10:\n    print(\"knapp\")\nelif frei_gb > 20:\n    print(\"viel Platz\")\nelse:\n    print(\"ausreichend\")"
        },
        antworten: [
            {
                text: "„knapp“",
                richtig: false
            },
            {
                text: "„ausreichend“",
                richtig: true
            },
            {
                text: "„viel Platz“",
                richtig: false
            },
            {
                text: "„leer“",
                richtig: false
            }
        ],
        hinweis: "Bei 10 GB trifft keiner der drei Vergleiche zu. Deshalb läuft der else-Zweig. Mit <= 10 anstelle von < 10 würde dagegen „knapp“ erscheinen.",
        lernfelder: ["lf05"],
        themen: ["bedingungen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog004",
        frage: "Für vier Geräte soll die mittlere Reparaturdauer berechnet werden. Welche Schrittfolge ergibt den arithmetischen Mittelwert?",
        antworten: [
            {
                text: "Dauern addieren und durch die längste Dauer teilen",
                richtig: false
            },
            {
                text: "Dauern sortieren und den Mittelwert der mittleren zwei bilden",
                richtig: false
            },
            {
                text: "Kürzeste und längste Dauer addieren und halbieren",
                richtig: false
            },
            {
                text: "Dauern addieren und durch die Gerätezahl teilen",
                richtig: true
            }
        ],
        hinweis: "Für den Mittelwert brauchst du die Summe aller vier Zeiten und ihre Anzahl. Die beiden mittleren Werte einer sortierten Viererliste ergeben gemittelt den Median.",
        lernfelder: ["lf05"],
        themen: ["algorithmen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog005",
        frage: "Der Helpdesk plant in Pseudocode, wie viele Tickets mindestens 30 Minuten warten. Welche Aussagen über den Ablauf stimmen?",
        beispiel: {
            sprache: "Pseudocode",
            text: "anzahl ← 0\nFÜR JEDE zeit IN zeiten\n    WENN zeit ≥ 30\n        anzahl ← anzahl + 1\nAUSGABE anzahl"
        },
        antworten: [
            {
                text: "Der Zähler startet bei jeder neuen Liste mit null.",
                richtig: true
            },
            {
                text: "Der Zähler steigt bei genau 30 Minuten noch nicht.",
                richtig: false
            },
            {
                text: "Die Ausgabe erfolgt einmal nach der Schleife.",
                richtig: true
            },
            {
                text: "Die Ausgabe zeigt die Summe der Wartezeiten.",
                richtig: false
            }
        ],
        hinweis: "Pseudocode beschreibt hier einen Ablauf unabhängig von der Programmiersprache. Der Zähler erhöht sich pro passendem Ticket um eins, auch bei genau 30 Minuten. Die Ausgabe steht außerhalb der Schleife.",
        lernfelder: ["lf05"],
        themen: ["algorithmen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "prog006",
        frage: "Welchen Python-Datentyp hat die Variable frei nach diesen beiden Zeilen?",
        beispiel: {
            sprache: "Python",
            text: "plaetze = 3\nfrei = plaetze > 0"
        },
        antworten: [
            {
                text: "int",
                richtig: false
            },
            {
                text: "str",
                richtig: false
            },
            {
                text: "float",
                richtig: false
            },
            {
                text: "bool",
                richtig: true
            }
        ],
        hinweis: "Der Vergleich liefert True. Das ist ein Wahrheitswert vom Typ bool. Die beiden verglichenen Zahlen selbst sind ganze Zahlen vom Typ int.",
        lernfelder: ["lf05"],
        themen: ["datentypen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog007",
        frage: "Welche Zuordnungen von Python-Wert und Datentyp sind korrekt?",
        codeAntworten: true,
        antworten: [
            {
                text: "42 → int",
                richtig: true
            },
            {
                text: "\"42\" → int",
                richtig: false
            },
            {
                text: "False → bool",
                richtig: true
            },
            {
                text: "4.2 → float",
                richtig: true
            }
        ],
        hinweis: "42 ist eine ganze Zahl. Die Anführungszeichen machen \"42\" zu Text vom Typ str. False ist ein Wahrheitswert und 4.2 eine Gleitkommazahl.",
        lernfelder: ["lf05"],
        themen: ["datentypen"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "prog008",
        frage: "Welche Bedingung ist genau dann wahr, wenn die Anzahl offener Tickets von der Zahl 3 abweicht?",
        codeAntworten: true,
        antworten: [
            {
                text: "offen == 3",
                richtig: false
            },
            {
                text: "offen != 3",
                richtig: true
            },
            {
                text: "offen >= 3",
                richtig: false
            },
            {
                text: "offen < 3",
                richtig: false
            }
        ],
        hinweis: "Der Operator != prüft auf Ungleichheit. Sowohl 2 als auch 4 weichen von 3 ab. Ein reiner Größenvergleich erfasst nur eine Seite der Grenze.",
        lernfelder: ["lf05"],
        themen: ["operatoren", "bedingungen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog009",
        frage: "Welche Zahlen gibt das Python-Programm aus? Wähle alle ausgegebenen Werte.",
        beispiel: {
            sprache: "Python",
            text: "for n in range(1, 5):\n    if n % 2 == 0:\n        print(n)"
        },
        antworten: [
            {
                text: "1",
                richtig: false
            },
            {
                text: "2",
                richtig: true
            },
            {
                text: "3",
                richtig: false
            },
            {
                text: "4",
                richtig: true
            }
        ],
        hinweis: "Die Schleife durchläuft 1 bis 4. Die Obergrenze 5 gehört nicht mehr dazu. Der Rest bei Division durch 2 ist bei 2 und 4 gleich null. Nur diese beiden Werte passieren die Bedingung.",
        lernfelder: ["lf05"],
        themen: ["bedingungen", "schleifen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "prog010",
        frage: "Wie oft führt Python die eingerückte Ausgabe im folgenden Beispiel aus?",
        beispiel: {
            sprache: "Python",
            text: "zeiten = [31, 0, 31, 18]\nfor zeit in zeiten:\n    print(zeit)"
        },
        antworten: [
            {
                text: "2-mal",
                richtig: false
            },
            {
                text: "3-mal",
                richtig: false
            },
            {
                text: "4-mal",
                richtig: true
            },
            {
                text: "5-mal",
                richtig: false
            }
        ],
        hinweis: "Die Schleife besucht jeden Listeneintrag. 31 kommt zweimal vor und zählt bei beiden Durchläufen. Auch der Wert 0 wird ausgegeben.",
        lernfelder: ["lf05"],
        themen: ["schleifen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog011",
        frage: "Welche Python-Zeilen beginnen eine Schleife, wenn die verwendeten Variablen definiert sind?",
        codeAntworten: true,
        antworten: [
            {
                text: "for wert in werte:",
                richtig: true
            },
            {
                text: "if wert in werte:",
                richtig: false
            },
            {
                text: "if offen > 0:",
                richtig: false
            },
            {
                text: "while offen > 0:",
                richtig: true
            }
        ],
        hinweis: "for durchläuft die Werte der Reihe nach. while prüft vor jedem Durchlauf eine Bedingung. Ein if trifft beim Erreichen der Zeile eine einzelne Entscheidung.",
        lernfelder: ["lf05"],
        themen: ["schleifen"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "prog012",
        frage: "Welche Zahl gibt die letzte Zeile aus, wenn die Funktion zweimal aufgerufen wird?",
        beispiel: {
            sprache: "Python",
            text: "def erhoehen(x):\n    return x + 2\n\nwert = erhoehen(3)\nprint(erhoehen(wert))"
        },
        antworten: [
            {
                text: "7",
                richtig: true
            },
            {
                text: "5",
                richtig: false
            },
            {
                text: "6",
                richtig: false
            },
            {
                text: "8",
                richtig: false
            }
        ],
        hinweis: "Der erste Aufruf erhält 3 und liefert 5 zurück. Dieser Rückgabewert wird zum Argument des zweiten Aufrufs. Die Funktion addiert noch einmal 2.",
        lernfelder: ["lf05"],
        themen: ["funktionen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog013",
        frage: "Welchen Gerätenamen gibt Python aus?",
        beispiel: {
            sprache: "Python",
            text: "liste = [\"PC-A\", \"PC-B\",\n         \"PC-C\", \"PC-D\"]\nprint(liste[1])"
        },
        antworten: [
            {
                text: "PC-A",
                richtig: false
            },
            {
                text: "PC-C",
                richtig: false
            },
            {
                text: "PC-B",
                richtig: true
            },
            {
                text: "PC-D",
                richtig: false
            }
        ],
        hinweis: "Der erste Eintrag hat den Index 0. Index 1 bezeichnet den zweiten Eintrag, also PC-B. PC-C läge an Index 2.",
        lernfelder: ["lf05"],
        themen: ["listen-arrays"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog014",
        frage: "Das Programm gibt 8 statt der erwarteten 15 aus. Welche Prüfungen zeigen direkt, wo die Zwischensumme verloren geht?",
        beispiel: {
            sprache: "Python",
            text: "summe = 0\nfor wert in [3, 4, 8]:\n    summe = wert\nprint(summe)"
        },
        antworten: [
            {
                text: "Die Summe vor und nach der Zuweisung pro Durchlauf vergleichen.",
                richtig: true
            },
            {
                text: "Den Datentyp der Summe nach dem letzten Durchlauf prüfen.",
                richtig: false
            },
            {
                text: "Im Debugger wert und summe bei jedem Schleifenschritt verfolgen.",
                richtig: true
            },
            {
                text: "Die Listenlänge direkt vor der Ausgabe kontrollieren.",
                richtig: false
            }
        ],
        hinweis: "Die Zuweisung ersetzt die alte Summe erst durch 3, dann durch 4 und schließlich durch 8. Mit summe += wert würde jeder Wert zur bisherigen Summe hinzukommen. Die Listenlänge zeigt diesen Verlauf nicht.",
        lernfelder: ["lf05"],
        themen: ["debugging"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "prog015",
        frage: "In der Tabelle geraete steht je Zeile ein Gerät. Wie wird die neue Eigenschaft „Kaufdatum“ für alle Geräte im relationalen Modell abgebildet?",
        antworten: [
            {
                text: "Als weitere Zeile mit einer neuen Geräte-ID",
                richtig: false
            },
            {
                text: "Als weitere Spalte der Tabelle geraete",
                richtig: true
            },
            {
                text: "Als neuer Primärschlüssel der Tabelle",
                richtig: false
            },
            {
                text: "Als zweiter Datensatz für jedes Gerät",
                richtig: false
            }
        ],
        hinweis: "Eine Zeile beschreibt ein Gerät. Eine Spalte beschreibt eine Eigenschaft, etwa sein Kaufdatum. Mehrere Geräte können am selben Tag gekauft worden sein.",
        lernfelder: ["lf05"],
        themen: ["datenbanken"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog016",
        frage: "Jedes Gerät gehört zu genau einem Raum. Ein Raum kann mehrere Geräte enthalten. Welche Regel bildet das ab, wenn jeder Verweis ein Pflichtfeld ist?",
        beispiel: {
            sprache: "Tabellen",
            text: "raeume(id, name)\ngeraete(id, name, raum_id)\nPrimärschlüssel jeweils id"
        },
        antworten: [
            {
                text: "Fremdschlüssel von geraete.id auf raeume.id",
                richtig: false
            },
            {
                text: "Fremdschlüssel von raeume.id auf geraete.id",
                richtig: false
            },
            {
                text: "Fremdschlüssel von geraete.raum_id auf raeume.id",
                richtig: true
            },
            {
                text: "Fremdschlüssel von raeume.id auf geraete.raum_id",
                richtig: false
            }
        ],
        hinweis: "Die eigene ID identifiziert jedes Gerät eindeutig. Seine raum_id verweist als Fremdschlüssel auf den Raum. Viele Geräte dürfen dieselbe raum_id haben. NOT NULL macht die Angabe verpflichtend.",
        lernfelder: ["lf05"],
        themen: ["primaerschluessel", "datenbanken"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog017",
        frage: "Du möchtest aus geraete genau die Spalten name und raum_id aller Geräte aus Raum 2 anzeigen. Welche Abfrage passt?",
        codeAntworten: true,
        antworten: [
            {
                text: "SELECT name, id FROM geraete WHERE raum_id = 2",
                richtig: false
            },
            {
                text: "SELECT name, raum_id FROM geraete WHERE id = 2",
                richtig: false
            },
            {
                text: "SELECT name, raum_id FROM geraete WHERE raum_id <> 2",
                richtig: false
            },
            {
                text: "SELECT name, raum_id FROM geraete WHERE raum_id = 2",
                richtig: true
            }
        ],
        hinweis: "SELECT bestimmt die Ausgabespalten. WHERE prüft hier die Raum-ID. Ein Filter auf id = 2 würde das Gerät mit der Nummer 2 auswählen.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog018",
        frage: "Welche Zuordnungen passen zur Datenpflege in einer vorhandenen Tabelle?",
        antworten: [
            {
                text: "INSERT fügt eine neue Gerätezeile ein.",
                richtig: true
            },
            {
                text: "UPDATE ändert den Raum einer vorhandenen Zeile.",
                richtig: true
            },
            {
                text: "DELETE entfernt eine Spalte aus der Tabelle.",
                richtig: false
            },
            {
                text: "SELECT zeigt die Geräte eines Raums an.",
                richtig: true
            }
        ],
        hinweis: "INSERT ergänzt Zeilen, UPDATE ändert vorhandene Werte und SELECT liest Daten. DELETE entfernt Zeilen. Eine Spalte zu entfernen wäre eine Änderung der Tabellenstruktur.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern", "sql-select"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "prog019",
        frage: "Der Raumname wird bei jedem Gerät erneut gespeichert. Welche Änderung verhindert, dass eine Umbenennung bei einzelnen Geräten vergessen wird?",
        antworten: [
            {
                text: "Den Raumnamen in den Geräteschlüssel aufnehmen.",
                richtig: false
            },
            {
                text: "Raumnamen separat speichern und die Raum-ID referenzieren.",
                richtig: true
            },
            {
                text: "Den Raumnamen in der Gerätetabelle indizieren.",
                richtig: false
            },
            {
                text: "Die Raumnamen bei der Abfrage mit DISTINCT ausgeben.",
                richtig: false
            }
        ],
        hinweis: "Der Raumname gehört zum Raum. Steht er dort einmal, genügt eine Änderung. Ein Index, ein erweiterter Schlüssel oder DISTINCT in der Anzeige lassen die mehrfach gespeicherten Angaben bestehen.",
        lernfelder: ["lf05"],
        themen: ["normalisierung", "datenbanken"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog020",
        frage: "Welche Aussagen über JSON und CSV treffen zu?",
        antworten: [
            {
                text: "In CSV ist eine Kopfzeile mit Spaltennamen vorgeschrieben.",
                richtig: false
            },
            {
                text: "Ein JSON-Array erlaubt mehrere Objekte als Einträge.",
                richtig: true
            },
            {
                text: "CSV erlaubt ein Komma in einem Feld in Anführungszeichen.",
                richtig: true
            },
            {
                text: "Der JSON-Wert \"42\" hat den Datentyp Zahl.",
                richtig: false
            }
        ],
        hinweis: "JSON-Arrays können Objekte enthalten. Eine Zahl in doppelten Anführungszeichen ist in JSON eine Zeichenkette. Bei kommagetrenntem CSV sind Spaltennamen optional und ein korrekt eingefasstes Komma gehört zum Feld.",
        lernfelder: ["lf05"],
        themen: ["datenformate"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "prog021",
        frage: "Welchen Wert gibt der Python-Code nach den beiden Änderungen am Punktestand aus?",
        beispiel: {
            sprache: "Python",
            text: "punkte = 10\nbonus = 5\npunkte = punkte + bonus\npunkte = punkte + 2 * bonus\nprint(punkte)"
        },
        antworten: [
            {
                text: "15",
                richtig: false
            },
            {
                text: "25",
                richtig: true
            },
            {
                text: "30",
                richtig: false
            },
            {
                text: "20",
                richtig: false
            }
        ],
        hinweis: "Die erste Änderung addiert 5 und ergibt 15. Die zweite addiert 10. Das Verdoppeln steht nur im Ausdruck für den Zuschlag, der alte Punktestand selbst wird nicht verdoppelt.",
        lernfelder: ["lf05"],
        themen: ["variablen", "operatoren"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog022",
        frage: "Was geschieht bei diesem Python-Aufruf? Wähle die zutreffenden Aussagen.",
        beispiel: {
            sprache: "Python",
            text: "def addiere(a, b):\n    return a + b\n\ngesamt = addiere(4, 7)"
        },
        antworten: [
            {
                text: "Der Parameter a erhält den Wert 4.",
                richtig: true
            },
            {
                text: "Die Funktion gibt 11 auf der Konsole aus.",
                richtig: false
            },
            {
                text: "Der Ausdruck a + b ergibt 11.",
                richtig: true
            },
            {
                text: "Die Variable gesamt erhält den Wert 11.",
                richtig: true
            }
        ],
        hinweis: "Beim Aufruf sind a und b die lokalen Namen für 4 und 7. return übergibt die Summe an den Aufrufer. Erst ein zusätzliches print würde sie auf der Konsole anzeigen.",
        lernfelder: ["lf05"],
        themen: ["operatoren", "funktionen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "prog023",
        frage: "Welche Startzeile für maximum liefert bei jeder nicht leeren Liste ganzer Zahlen das richtige Ergebnis, auch bei negativen Temperaturen?",
        beispiel: {
            sprache: "Python",
            text: "def hoechste(werte):\n    maximum = ...\n    for t in werte:\n        if t > maximum:\n            maximum = t\n    return maximum"
        },
        codeAntworten: true,
        antworten: [
            {
                text: "maximum = 0",
                richtig: false
            },
            {
                text: "maximum = len(werte)",
                richtig: false
            },
            {
                text: "maximum = -1",
                richtig: false
            },
            {
                text: "maximum = werte[0]",
                richtig: true
            }
        ],
        hinweis: "Bei den Werten −8, −3 und −6 würde selbst der Startwert −1 zu groß sein. Der erste Listenwert ist ein gültiger Kandidat. Jeder größere Messwert ersetzt ihn, sodass hier −3 übrig bleibt.",
        lernfelder: ["lf05"],
        themen: ["funktionen", "listen-arrays"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "prog024",
        frage: "Beim Zugriff auf die Liste entsteht ein IndexError. Welche Änderungen beheben ihn jeweils für sich und geben jeden Eintrag genau einmal in der bisherigen Reihenfolge aus?",
        beispiel: {
            sprache: "Python",
            text: "geraete = [\"A\", \"B\", \"C\"]\ni = 0\nwhile i <= len(geraete):\n    print(geraete[i])\n    i += 1"
        },
        antworten: [
            {
                text: "Die Bedingung durch i < len(geraete) ersetzen.",
                richtig: true
            },
            {
                text: "Mit i = 1 statt i = 0 beginnen.",
                richtig: false
            },
            {
                text: "Die Bedingung durch i < len(geraete) - 1 ersetzen.",
                richtig: false
            },
            {
                text: "Die Bedingung durch i <= len(geraete) - 1 ersetzen.",
                richtig: true
            }
        ],
        hinweis: "Die drei Einträge haben die Indizes 0, 1 und 2. Der Test i <= 3 lässt auch den ungültigen Zugriff mit 3 zu. Sowohl i < 3 als auch i <= 2 durchlaufen genau die gültigen Indizes.",
        lernfelder: ["lf05"],
        themen: ["listen-arrays", "debugging"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "prog025",
        frage: "Ein Import erwartet drei kommagetrennte CSV-Felder pro Zeile. Nur die letzte Zeile scheitert bei einer einfachen Trennung an jedem Komma. Welche Aussagen stimmen?",
        beispiel: {
            sprache: "CSV",
            text: "id,name,raum\n7,Lea,B12\n8,\"Meyer, Pia\",B14"
        },
        antworten: [
            {
                text: "Das einfache Aufteilen erzeugt dort vier Teile.",
                richtig: true
            },
            {
                text: "Die Anführungszeichen markieren zwei getrennte Felder.",
                richtig: false
            },
            {
                text: "Ein CSV-Leser mit passendem Anführungszeichen liest drei Felder.",
                richtig: true
            },
            {
                text: "Eine Trennung nur an den ersten zwei Kommas genügt.",
                richtig: false
            }
        ],
        hinweis: "Das Komma zwischen Meyer und Pia steht im eingeschlossenen Feld. Ein CSV-Leser behandelt „Meyer, Pia“ als einen Namen. Auch das Trennen an den ersten zwei Kommas würde den Namen mitten im Feld zerlegen.",
        lernfelder: ["lf05"],
        themen: ["debugging", "datenformate"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "prog026",
        frage: "Der Import soll den Raum von Gerät 12 ändern und Gerät 13 neu anlegen. Die ID ist Primärschlüssel. Welche Schritte passen?",
        beispiel: {
            sprache: "CSV",
            text: "id,geraet,raum\n12,Switch,B14\n13,Drucker,B12"
        },
        antworten: [
            {
                text: "Vor dem Schreiben beide Zeilen auf gültige IDs und Felder prüfen.",
                richtig: true
            },
            {
                text: "Für ID 12 den Raum per UPDATE mit passender WHERE-Klausel ändern.",
                richtig: true
            },
            {
                text: "Für ID 13 den neuen Eintrag mit UPDATE WHERE id = 13 erzeugen.",
                richtig: false
            },
            {
                text: "Für ID 13 die vollständige Zeile mit INSERT hinzufügen.",
                richtig: true
            }
        ],
        hinweis: "Ein UPDATE ändert vorhandene Zeilen. Fehlt ID 13, trifft der Filter keine Zeile. INSERT legt sie neu an. Der Primärschlüssel schützt dabei vor einer zweiten Zeile mit ID 12.",
        lernfelder: ["lf05"],
        themen: ["datenformate", "sql-aendern"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "prog027",
        frage: "Der aktuelle Kundenort steht in jeder Bestellung. Eine Kundin mit drei Bestellungen zieht um. Nur die neueste Bestellung wird angepasst. Welches Problem liegt vor?",
        antworten: [
            {
                text: "Eine Einfügeanomalie beim Anlegen der Kundin",
                richtig: false
            },
            {
                text: "Eine Löschanomalie beim Entfernen des Orts",
                richtig: false
            },
            {
                text: "Eine Änderungsanomalie durch abweichende Ortsangaben",
                richtig: true
            },
            {
                text: "Eine Schlüsselverletzung durch mehrere Bestellungen",
                richtig: false
            }
        ],
        hinweis: "Für denselben aktuellen Kundenort gibt es jetzt verschiedene Angaben. Eine zentrale Kundentabelle verhindert diese Mehrfachpflege. Historische Lieferadressen wären dagegen eigene Angaben je Bestellung.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern", "normalisierung"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "prog028",
        frage: "Mehrere Geräte können im selben Raum stehen. Die Raum-ID bestimmt den aktuellen Raumnamen. Welche Schritte vermeiden doppelt gepflegte Raumnamen und erhalten die Zuordnung?",
        antworten: [
            {
                text: "In geraete den Raumnamen zusätzlich zur Raum-ID speichern.",
                richtig: false
            },
            {
                text: "Die Raum-ID als Primärschlüssel in raeume verwenden.",
                richtig: true
            },
            {
                text: "In geraete per Fremdschlüssel auf die Raum-ID verweisen.",
                richtig: true
            },
            {
                text: "Für geraete.raum_id eine UNIQUE-Regel vorsehen.",
                richtig: false
            }
        ],
        hinweis: "Ein Raumname wird einmal beim Raum gespeichert. Der Fremdschlüssel im Gerät verweist auf diesen Raum. Eine eindeutige Raum-ID in der Gerätetabelle würde mehrere Geräte im selben Raum verhindern.",
        lernfelder: ["lf05"],
        themen: ["normalisierung", "primaerschluessel"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "prog029",
        frage: "Zwei Geräte heißen „Notebook“ und stehen im selben Raum. Was sollte die App für eine spätere Änderung des gewählten Geräts auch nach dem Sortieren speichern?",
        antworten: [
            {
                text: "Den Listenindex der angeklickten Zeile",
                richtig: false
            },
            {
                text: "Die Kombination aus Name und Raum",
                richtig: false
            },
            {
                text: "Den Primärschlüssel des gewählten Geräts",
                richtig: true
            },
            {
                text: "Die aktuelle Anzahl der Treffer im Raum",
                richtig: false
            }
        ],
        hinweis: "Der Primärschlüssel bezeichnet genau die gewählte Gerätezeile. Ein Listenindex kann nach dem Sortieren auf ein anderes Gerät zeigen. Name und Raum sind hier ebenfalls mehrdeutig.",
        lernfelder: ["lf05"],
        themen: ["primaerschluessel", "variablen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog030",
        frage: "Eine Eingabe besteht aus den Ziffern eines nicht negativen Alters. Welche Python-Ausdrücke prüfen für alle solchen Eingaben korrekt, ob das Alter mindestens 18 ist?",
        codeAntworten: true,
        antworten: [
            {
                text: "int(text) >= 18",
                richtig: true
            },
            {
                text: "text >= \"18\"",
                richtig: false
            },
            {
                text: "int(text) > 18",
                richtig: false
            },
            {
                text: "int(text) > 17",
                richtig: true
            }
        ],
        hinweis: "int wandelt die Ziffern in eine ganze Zahl um. Dann bedeuten >= 18 und > 17 dasselbe. Beim Textvergleich steht etwa \"9\" hinter \"18\", obwohl die Zahl 9 kleiner ist.",
        lernfelder: ["lf05"],
        themen: ["algorithmen", "datentypen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "prog031",
        frage: "Welche Abfrage liefert die Namen der Kunden aus Berlin aufsteigend nach Namen sortiert?",
        codeAntworten: true,
        antworten: [
            {
                text: "SELECT name FROM kunden WHERE ort = 'Berlin' ORDER BY name DESC",
                richtig: false
            },
            {
                text: "SELECT name FROM kunden WHERE ort = 'Berlin' ORDER BY name ASC",
                richtig: true
            },
            {
                text: "SELECT name FROM kunden WHERE name = 'Berlin' ORDER BY ort ASC",
                richtig: false
            },
            {
                text: "SELECT ort FROM kunden WHERE ort = 'Berlin' ORDER BY name ASC",
                richtig: false
            }
        ],
        hinweis: "SELECT name wählt die Ausgabespalte. WHERE prüft den Ort und ORDER BY name ASC sortiert die Namen aufsteigend. DESC würde die Reihenfolge umkehren.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "prog032",
        frage: "In der Tabelle hat nicht jeder Kunde eine Telefonnummer. Welcher Ausdruck zählt alle Zeilen einschließlich der Zeilen ohne Telefonnummer?",
        codeAntworten: true,
        antworten: [
            {
                text: "COUNT(telefon)",
                richtig: false
            },
            {
                text: "COUNT(DISTINCT telefon)",
                richtig: false
            },
            {
                text: "SUM(kundennr)",
                richtig: false
            },
            {
                text: "COUNT(*)",
                richtig: true
            }
        ],
        hinweis: "COUNT(*) zählt jede Zeile. COUNT(telefon) überspringt NULL, COUNT(DISTINCT telefon) zählt unterschiedliche bekannte Nummern. SUM würde die Kundennummern addieren.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog033",
        frage: "Welche SQL-Funktion liefert direkt den arithmetischen Mittelwert aller bekannten Preise?",
        codeAntworten: true,
        antworten: [
            {
                text: "AVG(preis)",
                richtig: true
            },
            {
                text: "SUM(preis)",
                richtig: false
            },
            {
                text: "COUNT(preis)",
                richtig: false
            },
            {
                text: "MAX(preis)",
                richtig: false
            }
        ],
        hinweis: "AVG bildet den Mittelwert der bekannten Werte. NULL geht weder in die Summe noch in die Anzahl ein. Eine tatsächlich gespeicherte Null als Zahl wird dagegen mitgezählt.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog034",
        frage: "Was haben COUNT(*), SUM(preis) und AVG(preis) in einer Abfrage mit GROUP BY gemeinsam?",
        antworten: [
            {
                text: "Sie bilden pro Eingabezeile einen neuen Spaltenwert.",
                richtig: false
            },
            {
                text: "Sie legen die Reihenfolge der Ergebniszeilen fest.",
                richtig: false
            },
            {
                text: "Sie fassen die Eingabezeilen je Gruppe zu einem Wert zusammen.",
                richtig: true
            },
            {
                text: "Sie wählen die Zeilen vor der Gruppierung nach einem Test aus.",
                richtig: false
            }
        ],
        hinweis: "Die drei Ausdrücke sind Aggregatfunktionen. Jede berechnet einen Wert pro Gruppe. Ohne GROUP BY bilden alle berücksichtigten Zeilen gemeinsam eine Gruppe.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog035",
        frage: "Die Tabelle enthält fünf Geräte in drei verschiedenen Räumen. Jede raum_id ist gesetzt. Wie viele Ergebniszeilen liefert diese Abfrage?",
        beispiel: {
            sprache: "SQL",
            text: "SELECT raum_id, COUNT(*)\nFROM geraete\nGROUP BY raum_id"
        },
        antworten: [
            {
                text: "1",
                richtig: false
            },
            {
                text: "3",
                richtig: true
            },
            {
                text: "5",
                richtig: false
            },
            {
                text: "8",
                richtig: false
            }
        ],
        hinweis: "GROUP BY fasst alle Geräte mit derselben Raum-ID zusammen. Für jede der drei Gruppen liefert COUNT(*) eine Anzahl. Die fünf Geräte verteilen sich auf diese drei Zeilen.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog036",
        frage: "Eine Abfrage soll pro Raum eine Summe liefern. Welche Klausel legt fest, welche Zeilen gemeinsam ausgewertet werden?",
        codeAntworten: true,
        antworten: [
            {
                text: "ORDER BY raum_id",
                richtig: false
            },
            {
                text: "WHERE raum_id > 0",
                richtig: false
            },
            {
                text: "HAVING SUM(preis) > 0",
                richtig: false
            },
            {
                text: "GROUP BY raum_id",
                richtig: true
            }
        ],
        hinweis: "GROUP BY bestimmt die Gruppen. WHERE beschränkt die Eingabezeilen und HAVING die fertigen Gruppen. ORDER BY sortiert die Ausgabe.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog037",
        frage: "Gesucht ist die Kundenzahl je Stadt. stadt ist immer belegt, telefon darf NULL sein und mehrere Kunden können dieselbe Nummer haben. Welche Abfrage passt?",
        codeAntworten: true,
        antworten: [
            {
                text: "SELECT stadt, COUNT(telefon) FROM kunden GROUP BY stadt",
                richtig: false
            },
            {
                text: "SELECT stadt, COUNT(*) FROM kunden GROUP BY stadt, telefon",
                richtig: false
            },
            {
                text: "SELECT stadt, COUNT(*) FROM kunden GROUP BY stadt",
                richtig: true
            },
            {
                text: "SELECT stadt, COUNT(DISTINCT telefon) FROM kunden GROUP BY stadt",
                richtig: false
            }
        ],
        hinweis: "Jede Zeile steht für einen Kunden. Eine Gruppe je Stadt und COUNT(*) zählen auch Kunden ohne Telefon. Das zusätzliche Gruppieren nach telefon würde eine Stadt auf mehrere Gruppen verteilen.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog038",
        frage: "Eine Liste soll auch leere Räume zeigen. Geräte ohne Raumzuordnung sollen fehlen. Welcher FROM-Teil passt vor diese Bedingung?",
        beispiel: {
            sprache: "SQL · gemeinsame Bedingung",
            text: "ON r.id = g.raum_id"
        },
        codeAntworten: true,
        antworten: [
            {
                text: "FROM raeume r LEFT JOIN geraete g",
                richtig: true
            },
            {
                text: "FROM raeume r INNER JOIN geraete g",
                richtig: false
            },
            {
                text: "FROM geraete g LEFT JOIN raeume r",
                richtig: false
            },
            {
                text: "FROM raeume r FULL JOIN geraete g",
                richtig: false
            }
        ],
        hinweis: "Mit den Räumen links behält LEFT JOIN auch leere Räume. Ein INNER JOIN verliert diese Räume. FULL JOIN würde zusätzlich Geräte ohne Raum zeigen.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog039",
        frage: "Welches Schlüsselwort leitet die Verknüpfungsbedingung in der Lücke ein, sodass auch Räume ohne Geräte erhalten bleiben?",
        beispiel: {
            sprache: "SQL",
            text: "SELECT r.name, g.name\nFROM raeume r\nLEFT JOIN geraete g\n___ r.id = g.raum_id"
        },
        codeAntworten: true,
        antworten: [
            {
                text: "WHERE",
                richtig: false
            },
            {
                text: "USING",
                richtig: false
            },
            {
                text: "ON",
                richtig: true
            },
            {
                text: "HAVING",
                richtig: false
            }
        ],
        hinweis: "ON leitet die Verknüpfungsbedingung hinter JOIN ein. USING erwartet in SQL-Dialekten, die es unterstützen, gleichnamige Spalten in Klammern. WHERE filtert das Ergebnis der Verknüpfung.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog040",
        frage: "Raum 1 hat ein defektes Gerät, Raum 2 hat keines. Weitere Räume oder Geräte gibt es nicht. Welche Raum-IDs erscheinen im Ergebnis?",
        beispiel: {
            sprache: "SQL",
            text: "SELECT r.id\nFROM raeume r\nLEFT JOIN geraete g\n  ON r.id = g.raum_id\n AND g.status = 'aktiv'"
        },
        antworten: [
            {
                text: "nur 1",
                richtig: false
            },
            {
                text: "nur 2",
                richtig: false
            },
            {
                text: "keine",
                richtig: false
            },
            {
                text: "1 und 2",
                richtig: true
            }
        ],
        hinweis: "Die Bedingung in ON entscheidet, welche Geräte zum Raum passen. Der LEFT JOIN behält beide Räume auch ohne passendes aktives Gerät. Ein nachträgliches WHERE g.status = 'aktiv' würde diese Zeilen herausfiltern.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog041",
        frage: "Eine Bestellung soll dem Kunden zugeordnet werden, dessen Nummer sie enthält. Welche ON-Bedingung verbindet die richtigen Zeilen?",
        beispiel: {
            sprache: "Tabellen mit Alias",
            text: "kunden k\n    kundennr, plz\nbestellungen b\n    bestellnr, kundennr"
        },
        codeAntworten: true,
        antworten: [
            {
                text: "ON k.kundennr = b.bestellnr",
                richtig: false
            },
            {
                text: "ON k.kundennr = b.kundennr",
                richtig: true
            },
            {
                text: "ON k.plz = b.kundennr",
                richtig: false
            },
            {
                text: "ON k.kundennr = k.kundennr",
                richtig: false
            }
        ],
        hinweis: "Die kundennr in bestellungen verweist auf die kundennr in kunden. Die bestellnr identifiziert den Auftrag. Ein Vergleich von k.kundennr mit sich selbst stellt keinen Bezug zur Bestellung her.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog042",
        frage: "Die Anweisung wird in einer leeren Datenbank erfolgreich ausgeführt. Was liegt danach vor?",
        beispiel: {
            sprache: "SQL",
            text: "CREATE TABLE geraete (\n    id INT PRIMARY KEY,\n    name VARCHAR(40)\n)"
        },
        antworten: [
            {
                text: "Eine leere Tabelle mit zwei Spalten",
                richtig: true
            },
            {
                text: "Eine Tabelle mit zwei leeren Zeilen",
                richtig: false
            },
            {
                text: "Eine leere Tabelle mit einer Spalte",
                richtig: false
            },
            {
                text: "Eine Tabelle mit einer Zeile für die ID",
                richtig: false
            }
        ],
        hinweis: "CREATE TABLE legt die Struktur fest. id und name sind die beiden Spalten. PRIMARY KEY ist eine Regel für id. Einen Datensatz gibt es erst nach dem Einfügen.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog043",
        frage: "Die Tabelle geraete besteht bereits. Sie soll eine zusätzliche Spalte erhalten und ihre Zeilen behalten. Welche Anweisung passt?",
        codeAntworten: true,
        antworten: [
            {
                text: "CREATE TABLE geraete (ort VARCHAR(30))",
                richtig: false
            },
            {
                text: "UPDATE geraete SET ort = 'Labor'",
                richtig: false
            },
            {
                text: "ALTER TABLE geraete ADD ort VARCHAR(30)",
                richtig: true
            },
            {
                text: "INSERT INTO geraete (ort) VALUES ('Labor')",
                richtig: false
            }
        ],
        hinweis: "ALTER TABLE erweitert hier die vorhandene Struktur. CREATE TABLE würde eine neue Tabelle anlegen. INSERT und UPDATE setzen eine bereits vorhandene Spalte voraus.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog044",
        frage: "Welche Anweisung fügt Mia aus Leer als neue Kundin ein, ohne vorhandene Zeilen zu ändern?",
        codeAntworten: true,
        antworten: [
            {
                text: "UPDATE kunden SET ort = 'Leer' WHERE name = 'Mia'",
                richtig: false
            },
            {
                text: "INSERT INTO kunden (ort, name) VALUES ('Mia', 'Leer')",
                richtig: false
            },
            {
                text: "UPDATE kunden SET name = 'Mia' WHERE ort = 'Leer'",
                richtig: false
            },
            {
                text: "INSERT INTO kunden (name, ort) VALUES ('Mia', 'Leer')",
                richtig: true
            }
        ],
        hinweis: "INSERT INTO ergänzt eine Zeile. Bei der Reihenfolge (name, ort) gehört der erste Wert zum Namen. Die andere INSERT-Variante würde Mia als Ort speichern. UPDATE ändert vorhandene Zeilen.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog045",
        frage: "Die neue Zeile soll die ID 7 und den Raum B12 erhalten. Welcher VALUES-Teil passt zur angegebenen Reihenfolge?",
        beispiel: {
            sprache: "SQL",
            text: "INSERT INTO geraete\n    (raum, id)"
        },
        codeAntworten: true,
        antworten: [
            {
                text: "VALUES (7, 'B12')",
                richtig: false
            },
            {
                text: "VALUES ('B12', 7)",
                richtig: true
            },
            {
                text: "VALUES ('B12', 12)",
                richtig: false
            },
            {
                text: "VALUES (12, 'B7')",
                richtig: false
            }
        ],
        hinweis: "Die Werte werden der Reihe nach den genannten Spalten zugeordnet. Hier steht raum an erster Stelle, danach kommt id. Die Reihenfolge in der Tabellendefinition ist dafür unerheblich.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog046",
        frage: "Die Tabelle kunden enthält bereits eine Zeile. Wie viele zusätzliche Zeilen legt die Anweisung bei erfolgreicher Ausführung an?",
        beispiel: {
            sprache: "SQL",
            text: "INSERT INTO kunden\n    (name, ort)\nVALUES\n    ('Lea', 'Leer'),\n    ('Mia', 'Emden')"
        },
        antworten: [
            {
                text: "2",
                richtig: true
            },
            {
                text: "1",
                richtig: false
            },
            {
                text: "3",
                richtig: false
            },
            {
                text: "4",
                richtig: false
            }
        ],
        hinweis: "Die Spaltenliste enthält zwei Spalten. Hinter VALUES stehen zwei Wertepaare, also zwei neue Zeilen. Zusammen mit der bisherigen Zeile enthält die Tabelle danach drei Zeilen.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "prog047",
        frage: "In kunden sind bereits zwei Zeilen mit dem Namen Max gespeichert. Doppelte Namen sind erlaubt. Welche Zahl liefert die Abfrage nach dem erfolgreichen INSERT?",
        beispiel: {
            sprache: "SQL",
            text: "INSERT INTO kunden (name)\nVALUES ('Max');\n\nSELECT COUNT(*) FROM kunden\nWHERE name = 'Max'"
        },
        antworten: [
            {
                text: "1",
                richtig: false
            },
            {
                text: "2",
                richtig: false
            },
            {
                text: "3",
                richtig: true
            },
            {
                text: "4",
                richtig: false
            }
        ],
        hinweis: "Die Anweisung fügt einen weiteren Max ein. Der Filter erfasst anschließend die zwei bisherigen und die neue Zeile. COUNT(*) zählt auch übereinstimmende Namen einzeln.",
        lernfelder: ["lf05"],
        themen: ["sql-aendern"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog048",
        frage: "Die Spalte ort enthält in vier Kundenzeilen die Werte Emden, NULL, Leer und Emden. Welches Ergebnis liefert die Abfrage?",
        beispiel: {
            sprache: "SQL",
            text: "SELECT COUNT(*) FROM kunden"
        },
        antworten: [
            {
                text: "2",
                richtig: false
            },
            {
                text: "3",
                richtig: false
            },
            {
                text: "1",
                richtig: false
            },
            {
                text: "4",
                richtig: true
            }
        ],
        hinweis: "COUNT(*) zählt alle vier Zeilen, auch die mit NULL. COUNT(ort) ergäbe 3 und COUNT(DISTINCT ort) ergäbe 2, weil Emden doppelt vorkommt.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog049",
        frage: "In der Preisspalte stehen 0, 12, 24 und NULL. Welchen Mittelwert liefert die Abfrage?",
        beispiel: {
            sprache: "SQL",
            text: "SELECT AVG(preis)\nFROM produkte"
        },
        antworten: [
            {
                text: "9",
                richtig: false
            },
            {
                text: "12",
                richtig: true
            },
            {
                text: "18",
                richtig: false
            },
            {
                text: "36",
                richtig: false
            }
        ],
        hinweis: "AVG berücksichtigt die bekannte Zahl 0 und lässt NULL aus. Die Summe ist 36 und der Divisor 3. Wer NULL als zusätzliche Null mitzählt, erhält 9.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog050",
        frage: "In kunden stehen drei Zeilen für Emden und zwei für Leer. Weitere Städte gibt es nicht. Welche Gruppen liefert diese Abfrage unabhängig von der Reihenfolge?",
        beispiel: {
            sprache: "SQL",
            text: "SELECT stadt, COUNT(*)\nFROM kunden\nGROUP BY stadt"
        },
        antworten: [
            {
                text: "Zwei Zeilen mit den Anzahlen 2 für Emden und 3 für Leer",
                richtig: false
            },
            {
                text: "Zwei Zeilen mit den Anzahlen 5 für Emden und 5 für Leer",
                richtig: false
            },
            {
                text: "Zwei Zeilen mit den Anzahlen 3 für Emden und 2 für Leer",
                richtig: true
            },
            {
                text: "Zwei Zeilen mit den Anzahlen 1 für Emden und 1 für Leer",
                richtig: false
            }
        ],
        hinweis: "GROUP BY erzeugt eine Ergebniszeile je Stadt. COUNT(*) zählt innerhalb jeder Gruppe. Ohne ORDER BY ist die Ausgabereihenfolge der beiden Zeilen offen.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "prog051",
        frage: "Ein Kunde hat drei Bestellungen, ein zweiter Kunde hat keine. Weitere Kunden gibt es nicht. Wie viele Ergebniszeilen erzeugt der INNER JOIN?",
        beispiel: {
            sprache: "SQL",
            text: "SELECT k.id, b.id\nFROM kunden k\nINNER JOIN bestellungen b\n  ON k.id = b.kunde_id"
        },
        antworten: [
            {
                text: "3",
                richtig: true
            },
            {
                text: "1",
                richtig: false
            },
            {
                text: "2",
                richtig: false
            },
            {
                text: "4",
                richtig: false
            }
        ],
        hinweis: "Für jede passende Bestellung entsteht eine Zeile. Der erste Kunde liefert drei Treffer. Beim INNER JOIN erzeugt der zweite Kunde ohne Bestellung keine zusätzliche Zeile.",
        lernfelder: ["lf05"],
        themen: ["sql-select"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    }
];
