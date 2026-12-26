// Kapitel 6 · Vom bereinigten Inventar aus Praxisfall 02 zur ersten Abfrage.
const datenbankModule = [
    {
        id:"DB_07", version:"v01", position:36, kapitel:6, titel:"Datenbankumgebung",
        niveau:"Einstieg", minuten:30, vorwissen:[], bezug:["AP2 · IT-Systeme"],
        ziel:"Verfolge eine Abfrage vom Client zur Tabelle und finde heraus, warum das Inventar im falschen Fenster fehlt.",
        quelle:{paket:"M2332", aufgabe:"A1", seite:1},
        themen:[["lf05","datenbanken"],["lf08","datenbankzugriff"]],
        fragen:["prog015","DB_07-Q1","lf08q016"],
        lektion:[
            "Im Python-Fall hast du doppelte Inventarnummern erkannt. Stell dir vor, der Helpdesk speichert die bereinigten Geräte dauerhaft in einer Datenbank (DB). In der Tabelle geraet steht jede Zeile für ein Gerät. Eine Spalte beschreibt ein Merkmal, etwa den Aktivstatus.",
            "Das Datenbankmanagementsystem (DBMS) verwaltet die Daten und führt Anweisungen aus. In diesem Beispiel ist es SQL Server. Eine laufende Instanz kann mehrere Datenbanken verwalten. Das DBMS und die verwalteten Datenbanken bilden zusammen das Datenbanksystem (DBS).",
            "Im SQL Server Management Studio (SSMS) schreibst du deine Anweisung in der Sprache SQL. SSMS ist der Client. Er schickt die Abfrage an den Server und zeigt das Ergebnis an. Für eine reine Bestandsabfrage genügt ein passendes Leserecht.",
            "Prüfe vor dem Ausführen die verbundene Instanz und die aktive Datenbank im Abfragefenster. In der Datenbank Inventar fasst das Schema dbo Tabellen unter einem gemeinsamen Namen zusammen. Bei dbo.geraet ist dbo das Schema und geraet die Tabelle. Derselbe Tabellenname kann auch in einer anderen Datenbank vorkommen."
        ],
        karte:{
            frage:"Welche Aufgabe übernimmt der SQL-Client?",
            antwort:"Der Client übermittelt die Anweisung an das DBMS und zeigt die Antwort an. Im Beispiel ist SSMS der Client und SQL Server das DBMS."
        },
        offen:{
            frage:"Gestern war dbo.geraet noch sichtbar. Nach dem Neustart von SSMS findest du die dauerhaft gespeicherte Tabelle nicht. Was prüfst du zuerst?",
            antwort:"Ich vergleiche die verbundene Instanz und die aktive Datenbank mit der funktionierenden Verbindung. Danach prüfe ich Schema, Tabellennamen und die Berechtigungen meines Kontos. Das Schließen des Clients löscht eine dauerhaft angelegte und bestätigte Tabelle nicht."
        },
        praxis:{
            titel:"Wo ist meine Geräteliste?", uebung:"verbindung",
            frage:"Prüfe die drei Abfragefenster. Ordne die Aufgaben zu und entscheide, was du jeweils vor dem Start ändern musst. Beschreibe anschließend den Hin- und Rückweg der Abfrage. Wo kontrollierst du den Datenbanknamen?",
            antwort:"Ich kontrolliere in SSMS vor dem Ausführen die Verbindung zum Server LAB-01 und die aktive Datenbank Inventar. In Fenster A wechsle ich von Archiv zu Inventar. In B korrigiere ich das Schema von test auf dbo. In C stimmen die drei Angaben.\n\nDer Client sendet die SQL-Anweisung. Das DBMS prüft unter anderem die Zugriffsrechte, liest die angeforderten Daten aus Inventar im Schema dbo und liefert das Ergebnis an den Client zurück. SSMS zeigt die Zeilen an.",
            kriterium:"Du kannst Client, Serverdienst und Datenbestand auseinanderhalten und den Fehler einer konkreten Stelle zuordnen."
        }
    },
    {
        id:"DB_01", version:"v01", position:37, kapitel:6, titel:"ER-Modell und Schlüssel",
        niveau:"Anwendung", minuten:45, vorwissen:["DB_07"], bezug:["AP2 · IT-Systeme"],
        ziel:"Modelliere Räume und Geräte so, dass sich mehrere PCs einen Raum teilen dürfen und mobile Geräte ohne festen Raum möglich sind.",
        quelle:{paket:"M2326", aufgabe:"A4", seite:2},
        themen:[["lf05","datenbanken"],["lf05","primaerschluessel"],["lf05","normalisierung"]],
        referenzen:[["datenbanken","primary-key"],["datenbanken","foreign-key"]],
        fragen:["prog016","DB_01-Q1","prog019"],
        lektion:[
            "Ein Entity-Relationship-Modell (ER-Modell) beschreibt Objekttypen, ihre Merkmale und Beziehungen. Hier gibt es Räume und Geräte. Die Kardinalität sagt, wie viele zugehörige Objekte erlaubt sind. Ein Raum kann leer sein oder mehrere Geräte enthalten (0 bis n). Ein Gerät hat höchstens einen festen Raum (0 oder 1).",
            "In der Tabelle raum kennzeichnet der Primärschlüssel raum_id jeden Raum eindeutig. In geraet übernimmt geraet_id diese Aufgabe. Ein Primärschlüssel darf weder doppelt noch NULL sein. Den Raumnamen speicherst du beim Raum. So musst du ihn bei einer Umbenennung nur einmal ändern.",
            "Für die 1:n-Beziehung liegt der Fremdschlüssel auf der Seite mit den vielen Geräten. In geraet.raum_id darf daher mehrmals die 7 stehen, wenn Raum 7 existiert. Eine 99 ohne passenden Raum verletzt die Fremdschlüsselregel.",
            "Der Fremdschlüssel allein macht den Raum hier nicht zur Pflicht. Für ein mobiles Gerät lassen wir NULL in geraet.raum_id zu. Mit NOT NULL braucht dagegen jedes Gerät einen Raum. Auch dann darf ein Raum noch leer sein."
        ],
        karte:{
            frage:"Was prüft ein Fremdschlüssel bei einem eingetragenen Wert?",
            antwort:"Der Wert muss zu einem Schlüssel der referenzierten Tabelle passen. So verweist geraet.raum_id auf raum.raum_id. Mehrere verschiedene Geräte dürfen denselben Raum referenzieren."
        },
        offen:{
            frage:"Was würde eine zusätzliche UNIQUE-Regel für geraet.raum_id bei PC-01 und PC-03 bewirken, wenn beide in Raum 7 stehen?",
            antwort:"Der zweite Eintrag mit der 7 würde abgewiesen. Das widerspricht der gewünschten 1:n-Beziehung. Eindeutig sein muss hier die Geräte-ID. Die Raum-ID darf sich bei verschiedenen Geräten wiederholen."
        },
        praxis:{
            titel:"Zwei PCs, ein Raum", uebung:"raumplan",
            frage:"Prüfe die Buchungen mit optionalem Raum und mit Pflichtzuordnung. Skizziere für das mobile Inventar die beiden Tabellen mit Primär- und Fremdschlüsseln. Wie viele Geräte darf ein Raum haben und wie viele Räume ein Gerät?",
            antwort:"raum hat raum_id als Primärschlüssel und name als Attribut. geraet hat geraet_id als Primärschlüssel, aktiv als Attribut und raum_id als optionalen Fremdschlüssel auf raum.raum_id.\n\nPC-01 und PC-03 dürfen beide auf Raum 7 verweisen. PC-02 darf nur im optionalen Modell ohne Raum bleiben. Raum 99 existiert nicht. Eine zweite Zeile mit der ID PC-01 verletzt den Primärschlüssel. Ein Raum enthält null bis viele Geräte, ein Gerät hat null oder einen Raum.",
            kriterium:"Du erklärst die Position des Fremdschlüssels und unterscheidest einen fehlenden Wert, einen ungültigen Verweis und einen doppelten Primärschlüssel."
        }
    },
    {
        id:"DB_02", version:"v01", position:38, kapitel:6, titel:"SELECT und Filter",
        niveau:"Anwendung", minuten:45, vorwissen:["DB_01"], bezug:["AP2 · IT-Systeme"],
        ziel:"Finde alle aktiven Geräte ohne Raum und erkläre anhand von vier Zeilen, wie WHERE mit NULL umgeht.",
        quelle:{paket:"M2327", aufgabe:"A5", seite:3},
        themen:[["lf05","sql-select"]],
        referenzen:[["datenbanken","select"],["datenbanken","where"],["datenbanken","null"]],
        fragen:["prog017","prog031","DB_02-Q1"],
        lektion:[
            "Der Helpdesk sucht einsatzbereite Geräte ohne festen Raum. SELECT bestimmt die Ausgabespalten, FROM die Quelle und WHERE die Bedingungen für die Zeilen. ORDER BY geraet_id sortiert die Treffer aufsteigend nach der Kennung.",
            "In unserem Inventar steht aktiv = 1 für aktiv und aktiv = 0 für inaktiv. Mit AND müssen beide Bedingungen wahr sein. Mit OR genügt eine wahre Bedingung. Ein aktiver PC mit Raum würde bei einer Verknüpfung mit OR also ebenfalls erscheinen.",
            "NULL bedeutet hier, dass keine Raum-ID eingetragen ist. Das ist weder die Zahl 0 noch der Text „NULL“. Teste mit raum_id IS NULL auf eine fehlende Zuordnung und mit IS NOT NULL auf eine vorhandene.",
            "Ein gewöhnlicher Vergleich mit NULL ergibt in der üblichen SQL-Logik unbekannt. Das gilt auch für zwei fehlende Werte. WHERE übernimmt nur Zeilen, für die die gesamte Bedingung wahr ist. Bei AND reicht ein falscher Teil für falsch, bei OR reicht ein wahrer Teil für wahr."
        ],
        karte:{
            frage:"Welcher Ausdruck findet Geräte ohne Raum?",
            antwort:"raum_id IS NULL. Der Ausdruck prüft ausdrücklich auf einen fehlenden Wert."
        },
        offen:{
            frage:"Du möchtest alle Geräte außerhalb von Raum 7 und zusätzlich alle Geräte ohne Raum sehen. Warum reicht raum_id <> 7 nicht?",
            antwort:"Bei fehlender Raum-ID ergibt der Vergleich unbekannt. Diese Zeilen fehlen im Ergebnis. Ich verwende WHERE raum_id <> 7 OR raum_id IS NULL."
        },
        praxis:{
            titel:"Aktive Geräte ohne Raum", uebung:"sqlfilter",
            frage:"Teste zuerst die voreingestellte Abfrage. Ändere sie so, dass nur aktive Geräte ohne Raum erscheinen. Vergleiche AND mit OR. Notiere deine Abfrage und begründe für jede der vier Kombinationen, ob sie ins Ergebnis gehört.",
            antwort:"SELECT geraet_id, aktiv, raum_id\nFROM dbo.geraet\nWHERE aktiv = 1 AND raum_id IS NULL\nORDER BY geraet_id;\n\nNur PC-02 ist aktiv und ohne Raum. PC-01 hat Raum 7. PC-03 ist inaktiv und hat Raum 7. PC-04 ist inaktiv und ohne Raum. Bei OR kämen PC-01 und PC-04 hinzu, weil jeweils eine der Bedingungen wahr ist.",
            kriterium:"Du erhältst genau PC-02 und kannst erklären, warum = NULL keinen Treffer liefert und OR zu viele Zeilen zulässt."
        }
    },
    {
        id:"DB_03", version:"v01", position:39, kapitel:6, titel:"Aggregate, GROUP BY und HAVING",
        niveau:"Anwendung", minuten:45, vorwissen:["DB_02"], bezug:["AP2 · IT-Systeme"],
        ziel:"Zähle aktive Geräte pro Raum und erkläre, welche Zeilen vor und welche Gruppen nach der Berechnung entfallen.",
        quelle:{paket:"M2328", aufgabe:"A5", seite:3},
        themen:[["lf05","sql-select"]],
        referenzen:[["datenbanken","group-by"],["datenbanken","having"],["datenbanken","count"],
            ["datenbanken","sum"],["datenbanken","avg"]],
        fragen:["prog035","prog033","DB_03-Q1"],
        lektion:[
            "Der Helpdesk sucht Räume mit mindestens drei aktiven Geräten. In der erweiterten Inventarliste gibt es auch inaktive Geräte und PCs ohne festen Platz. Mit WHERE aktiv = 1 AND raum_id IS NOT NULL wählst du zuerst die Zeilen aus, die zählen sollen.",
            "GROUP BY raum_id fasst alle verbliebenen Zeilen mit derselben Raum-ID zusammen. COUNT(*) zählt die Geräte jeder Gruppe. Ein Raum ohne passende Geräte bildet in dieser Abfrage keine Gruppe, weil wir bei der Gerätetabelle starten.",
            "Für den Arbeitsspeicher stehen in einer Gruppe 16 GB, 32 GB und ein unbekannter Wert. COUNT(*) ergibt 3, COUNT(ram_gb) ergibt 2. SUM(ram_gb) liefert 48 GB und AVG(ram_gb) teilt die 48 durch die zwei bekannten Werte. Das ergibt 24 GB. Sind alle Messwerte unbekannt, bleiben Summe und Mittelwert NULL.",
            "HAVING COUNT(*) >= 3 prüft die ganze Gruppe. Zwei aktive Geräte reichen selbst dann nicht, wenn im selben Raum noch mehrere inaktive stehen. Mit >= zählt die Grenze mit. Mit > würdest du auch einen Raum mit genau drei aktiven Geräten ausschließen."
        ],
        karte:{
            frage:"Wie unterscheiden sich WHERE und HAVING?",
            antwort:"WHERE bestimmt, welche einzelnen Zeilen in die Gruppierung eingehen. HAVING entscheidet anschließend, welche Gruppen im Ergebnis bleiben."
        },
        offen:{
            frage:"Ein Raum hat zwei aktive und drei inaktive Geräte. Wieso liefert HAVING COUNT(*) >= 3 mit und ohne WHERE aktiv = 1 unterschiedliche Ergebnisse?",
            antwort:"Ohne den Statusfilter werden fünf Geräte gezählt. Der Raum erreicht die Grenze. Mit dem Filter gehen nur die zwei aktiven Geräte in die Gruppe ein. Damit scheidet der Raum aus."
        },
        praxis:{
            titel:"Welche Räume haben mindestens drei aktive Geräte?", uebung:"gruppen",
            frage:"Vergleiche alle mit nur aktiven Geräten. Wähle die passende Gruppenbedingung. Rechne für Raum 8 Anzahl, Summe und Mittelwert von Hand nach. Was passiert mit COUNT(ram_gb) anstelle von COUNT(*)?",
            antwort:"SELECT raum_id, COUNT(*) AS geraete,\n       SUM(ram_gb) AS summe_gb,\n       AVG(ram_gb) AS mittel_gb\nFROM dbo.geraet\nWHERE aktiv = 1 AND raum_id IS NOT NULL\nGROUP BY raum_id\nHAVING COUNT(*) >= 3\nORDER BY raum_id;\n\nIn Raum 7 zählen PC-01 und PC-05. PC-03 ist inaktiv. Raum 8 erreicht mit PC-06, PC-07 und PC-08 genau drei aktive Geräte. 16 + 32 ergibt 48 GB. Für PC-08 fehlt der RAM-Wert, deshalb ist der Durchschnitt 48 / 2 = 24 GB. Mit COUNT(ram_gb) >= 3 würde auch Raum 8 fehlen.",
            kriterium:"Du kannst den Ausschluss von Raum 7, die Aufnahme von Raum 8 und den Unterschied zwischen gezählten Geräten und bekannten Werten begründen."
        }
    },
    {
        id:"DB_04", version:"v01", position:40, kapitel:6, titel:"Unterabfragen",
        niveau:"Transfer", minuten:60, vorwissen:["DB_03"], bezug:["AP2 · IT-Systeme"],
        ziel:"Finde leere Räume mit NOT EXISTS und prüfe, welchen Einfluss Geräte ohne Raum auf NOT IN haben.",
        quelle:{paket:"M2329", aufgabe:"A5", seite:3},
        themen:[["lf05","sql-select"]], referenzen:[["datenbanken","null"],["datenbanken","where"]],
        fragen:["DB_04-Q1","DB_04-Q2","DB_04-Q3"],
        lektion:[
            "Ein leerer Raum fehlt in der Gerätetabelle vollständig. Starte daher mit der Tabelle raum. Die äußere Abfrage gibt ihr den kurzen Namen r. Die innere Abfrage durchsucht geraet unter dem Namen g.",
            "Die Bedingung g.raum_id = r.raum_id verknüpft die innere Suche mit dem gerade betrachteten Raum. Das heißt Korrelation. EXISTS prüft, ob mindestens eine passende Zeile existiert. NOT EXISTS ist wahr, wenn es keine gibt. Die 1 in SELECT 1 ist ein Platzhalter. Sie zählt keine Geräte.",
            "Bei NOT IN vergleichst du die äußere Raum-ID mit einer Liste. Stell dir vor, die Liste enthält 7 und NULL. Für Raum 10 ist 10 <> 7 wahr, aber 10 <> NULL bleibt unbekannt. Zusammen ergibt das unbekannt. WHERE lässt diesen Raum weg. Für die vorhandene 7 ist NOT IN bereits falsch.",
            "Mit NOT EXISTS prüfst du direkt auf einen passenden Verweis. Eine unbekannte Raum-ID liefert dabei keinen Treffer. Alternativ kannst du bei NOT IN die inneren NULL-Werte mit IS NOT NULL entfernen. Das funktioniert hier, weil die äußere Raum-ID als Primärschlüssel immer einen Wert hat."
        ],
        karte:{
            frage:"Warum braucht die Suche nach leeren Räumen einen Bezug zur äußeren Abfrage?",
            antwort:"Mit g.raum_id = r.raum_id gilt die Suche für den aktuellen Raum. Ohne diese Bedingung prüft die gezeigte Unterabfrage nur, ob es überhaupt ein Gerät gibt."
        },
        offen:{
            frage:"Raum 9 enthält nur einen ausgeschalteten, im Inventar als inaktiv markierten PC. Ist der Raum leer? Was bewirkt AND g.aktiv = 1 in der inneren Suche?",
            antwort:"Das Gerät ist dem Raum weiterhin zugeordnet. Der Raum ist belegt. Mit dem Zusatz prüft NOT EXISTS nur noch, ob aktive Geräte fehlen. Dann erscheinen auch Räume, in denen ausschließlich inaktive Geräte stehen."
        },
        praxis:{
            titel:"Welche Räume sind wirklich leer?", uebung:"unterabfrage",
            frage:"Sage die Treffer vor dem Ausführen voraus. Vergleiche NOT IN und NOT EXISTS zuerst mit allen Geräten und danach nur mit zugeordneten Geräten. Schreibe eine korrelierte Abfrage für vollständig leere Räume auf und erkläre, warum Raum 9 ausscheidet.",
            antwort:"SELECT r.raum_id\nFROM dbo.raum AS r\nWHERE NOT EXISTS (\n    SELECT 1 FROM dbo.geraet AS g\n    WHERE g.raum_id = r.raum_id\n)\nORDER BY r.raum_id;\n\nNur Raum 10 ist leer. PC-09 belegt Raum 9 trotz seines Status. PC-02 und PC-04 ohne Raum passen zu keiner Raum-ID. Die korrelierte Abfrage liefert daher mit und ohne diese beiden Geräte Raum 10. Das ungefilterte NOT IN liefert bei vorhandenen NULL-Werten keine Zeile.",
            kriterium:"Du erkennst die Korrelation, erklärst den Unterschied zwischen falsch und unbekannt und findest den leeren Raum auch bei fehlenden Zuordnungen."
        }
    },
    {
        id:"DB_06", version:"v01", position:41, kapitel:6, titel:"Tabellenstruktur und DDL",
        niveau:"Anwendung", minuten:45, vorwissen:["DB_01","DB_02"], bezug:["AP2 · IT-Systeme"],
        ziel:"Entwirf eine Tabelle für installierte Software. Verhindere doppelte Zuordnungen und Verweise auf unbekannte Geräte oder Programme.",
        quelle:{paket:"M2331", aufgabe:"A5", seite:3},
        themen:[["lf05","primaerschluessel"],["lf05","sql-aendern"]],
        referenzen:[["datenbanken","create-table"],["datenbanken","not-null"],["datenbanken","unique"]],
        fragen:["prog042","DB_06-Q1","DB_06-Q2"],
        lektion:[
            "Ein PC kann mehrere Programme haben. Ein Programm kann auf vielen PCs installiert sein. Diese n:m-Beziehung löst du mit einer Zwischentabelle auf. In installation steht je Zeile ein Paar aus Geräte-ID und Software-ID.",
            "Die Data Definition Language (DDL) beschreibt Datenstrukturen. Mit CREATE TABLE legst du Spalten, Datentypen und Regeln fest. Hier sind Gerätekennungen wie PC-01 vom Typ VARCHAR(12) und Software-IDs wie 1 vom Typ INT. Übernimm die Typen der referenzierten Schlüssel und verlange für beide Angaben NOT NULL.",
            "PRIMARY KEY (geraet_id, software_id) macht jedes Paar eindeutig. PC-01 darf die Programme 1 und 2 haben. Programm 1 darf auch auf PC-05 laufen. Eine zusätzliche UNIQUE-Regel für geraet_id allein würde schon das zweite Programm auf PC-01 verhindern.",
            "Zwei Fremdschlüssel prüfen getrennt, ob Gerät und Software existieren. Ein noch nie verwendetes Paar kann trotzdem ungültig sein, etwa wenn PC-99 im Inventar fehlt. Prüfe deshalb Eindeutigkeit und gültige Verweise mit getrennten Testfällen."
        ],
        karte:{
            frage:"Was sichert ein zusammengesetzter Primärschlüssel?",
            antwort:"Die Kombination aller Schlüsselspalten ist eindeutig. Jede Schlüsselspalte muss einen Wert haben. Einzelne Werte dürfen in unterschiedlichen Kombinationen erneut vorkommen."
        },
        offen:{
            frage:"Ein Kollege möchte nur eine fortlaufende Installationsnummer als Primärschlüssel verwenden. Welche Regel fehlt dann für die Paare?",
            antwort:"Zwei Zeilen könnten verschiedene Nummern, aber dasselbe Gerät und dieselbe Software enthalten. Ich ergänze UNIQUE (geraet_id, software_id). Die Pflichtangaben und die beiden Fremdschlüssel bleiben erforderlich."
        },
        praxis:{
            titel:"Eine Software pro Gerät nur einmal", uebung:"installation",
            frage:"Wähle die Schlüssel für die Zwischentabelle. Prüfe die fünf Einfügeversuche und verbessere den Entwurf. Notiere für ein neues Paar, ein doppeltes Paar und eine unbekannte Geräte-ID jeweils das erwartete Ergebnis und die zuständige Regel.",
            antwort:"CREATE TABLE installation (\n    geraet_id VARCHAR(12) NOT NULL,\n    software_id INT NOT NULL,\n    PRIMARY KEY (geraet_id, software_id),\n    FOREIGN KEY (geraet_id) REFERENCES geraet(geraet_id),\n    FOREIGN KEY (software_id) REFERENCES software(software_id)\n);\n\nPC-01 mit Programm 2 und PC-05 mit Programm 1 sind neue gültige Paare. PC-01 mit Programm 1 ist bereits vorhanden. Der gemeinsame Primärschlüssel verhindert die Wiederholung. Die Fremdschlüssel weisen PC-99 und Programm 99 ab.",
            kriterium:"Du erlaubst beide neuen Paare und kannst bei jeder Ablehnung die verletzte Regel nennen."
        }
    },
    {
        id:"DB_05", version:"v01", position:42, kapitel:6, titel:"Datenpflege und Transaktionen",
        niveau:"Transfer", minuten:60, vorwissen:["DB_06","DB_02"], bezug:["AP2 · IT-Systeme"],
        ziel:"Buche einen Geräteumzug mit Protokolleintrag und prüfe, ob beide Änderungen gemeinsam bestätigt oder zurückgenommen werden.",
        quelle:{paket:"M2330", aufgabe:"A9", seite:4},
        themen:[["lf05","sql-aendern"]],
        referenzen:[["datenbanken","update"],["datenbanken","insert-into"],["datenbanken","delete"]],
        fragen:["prog018","DB_05-Q1","DB_05-Q2"],
        lektion:[
            "PC-09 zieht von Raum 9 in Raum 10. UPDATE ändert die Zuordnung in geraet. INSERT INTO ergänzt eine Zeile im Umzugsprotokoll. DELETE entfernt ausgewählte Zeilen, etwa eine veraltete Softwarezuordnung. Prüfe vor UPDATE oder DELETE mit SELECT und derselben WHERE-Bedingung, welche Zeilen du triffst.",
            "Die Tabelle umzug enthält die Geräte-ID als Fremdschlüssel sowie den alten und den neuen Raum. Erst die Raumänderung und der Protokolleintrag zusammen bilden einen vollständigen Umzug. Diese Alles-oder-nichts-Eigenschaft heißt Atomarität. Die Transaktion beginnt hier mit BEGIN TRANSACTION. Die Sitzung sieht ihre Änderungen schon vor der Bestätigung.",
            "Kontrolliere, dass genau das erwartete Gerät geändert wurde und der Protokolleintrag dazu passt. COMMIT bestätigt die offene Transaktion. ROLLBACK verwirft die noch offenen Änderungen. Nach COMMIT braucht eine Korrektur einen neuen Vorgang.",
            "Ein einzelner SQL-Fehler nimmt nicht in jedem Fall automatisch alle vorherigen Schritte zurück. In der Fehlervariante versucht der zweite Schritt, PC-99 zu protokollieren. Die Fremdschlüsselprüfung scheitert. Die Fehlerbehandlung der Übung führt ausdrücklich ROLLBACK aus und prüft den Ausgangsstand."
        ],
        karte:{
            frage:"Warum kann die eigene Sitzung Raum 10 anzeigen, obwohl der Umzug noch nicht bestätigt ist?",
            antwort:"Die Sitzung sieht ihre eigenen offenen Änderungen. Erst COMMIT bestätigt sie. Ein ROLLBACK vor der Bestätigung stellt den Ausgangsstand wieder her."
        },
        offen:{
            frage:"Das UPDATE soll genau PC-09 in Raum 9 treffen. Es hat aber keine Zeile geändert. Soll trotzdem ein Umzug protokolliert werden?",
            antwort:"Nein. Ich breche den Vorgang ab, nehme eine noch offene Transaktion zurück und prüfe Geräte-ID und Ausgangsraum. Ohne passende Änderung wäre der Protokolleintrag irreführend."
        },
        praxis:{
            titel:"PC-09 zieht um", uebung:"umzug",
            frage:"Spiele den Umzug mit COMMIT und danach mit fehlerhaftem Protokoll durch. Vergleiche den Raum und die Zahl der Protokollzeilen vor und nach dem Abschluss. Teste anschließend DELETE und nimm den Löschversuch mit ROLLBACK zurück.",
            antwort:"Vor dem Umzug steht PC-09 in Raum 9. Das Übungsprotokoll ist leer. Nach dem UPDATE sieht die Sitzung Raum 10. Nach dem INSERT sieht sie zusätzlich eine Protokollzeile. COMMIT bestätigt beide Änderungen gemeinsam.\n\nBeim fehlerhaften INSERT fehlt PC-99 in geraet. Die Übung nimmt auch das vorherige UPDATE zurück. PC-09 steht wieder in Raum 9 und das Protokoll bleibt leer. Die Löschprobe entfernt nur das Paar PC-01 und Software 1. ROLLBACK stellt diese Zuordnung wieder her.",
            kriterium:"Du kannst den offenen und den bestätigten Stand unterscheiden und mit Kontrollabfragen belegen, dass kein halber Umzug zurückbleibt."
        }
    },
    {
        id:"DB_08", version:"v01", position:43, kapitel:6, titel:"Abschlusstraining Datenbanken",
        niveau:"Transfer", minuten:60, vorwissen:["DB_03","DB_04","DB_05"], bezug:["AP2 · IT-Systeme"],
        ziel:"Erstelle eine vollständige Raumliste mit Gerätezahlen und prüfe sie mit einer Handrechnung, einem leeren Raum und mobilen Geräten.",
        quelle:{paket:"M2333", aufgabe:"A5", seite:3},
        themen:[["lf05","primaerschluessel"],["lf05","sql-select"],["lf05","sql-aendern"]],
        referenzen:[["datenbanken","left-join"],["datenbanken","count"]],
        fragen:["prog038","prog040","DB_08-Q1"],
        lektion:[
            "Die Verwaltung braucht für jeden Raum die Zahl aller zugeordneten Geräte. Auch ein leerer Raum soll mit 0 erscheinen. Zeichne zuerst raum mit dem Primärschlüssel raum_id und geraet mit dem Primärschlüssel geraet_id. Der optionale Fremdschlüssel geraet.raum_id verbindet beide Tabellen.",
            "Mit FROM raum AS r LEFT JOIN geraet AS g bleibt jeder Raum erhalten. ON g.raum_id = r.raum_id ordnet die passenden Geräte zu. Bei einem leeren Raum sind die Spalten der Geräteseite NULL. Ein INNER JOIN lässt diesen Raum ganz weg.",
            "GROUP BY r.raum_id bildet je Raum eine Gruppe. COUNT(g.geraet_id) zählt die tatsächlich vorhandenen Geräte, weil ihre Primärschlüssel nie NULL sind. COUNT(*) zählt auch die erhaltene Zeile eines leeren Raums und liefert dort fälschlich 1.",
            "Kontrolliere zuerst die Anzahl der Räume und dann die Summe der Gerätezahlen. Geräte ohne Raum passen zu keiner Raum-ID. Inaktive Geräte mit Raum zählen im Auftrag mit. Ein späterer Filter WHERE g.aktiv = 1 würde auch die erhaltenen Zeilen leerer Räume entfernen."
        ],
        karte:{
            frage:"Wie erhält ein leerer Raum in der Ausgabe die Anzahl 0?",
            antwort:"Starte links mit raum, verbinde die Geräte per LEFT JOIN und zähle je Raum mit COUNT(g.geraet_id). Für die fehlende Gerätezeile ist diese Spalte NULL."
        },
        offen:{
            frage:"Die Summe deiner Raumzahlen ist 7. Im Inventar stehen 9 Geräte. Wie prüfst du, ob das Ergebnis stimmt?",
            antwort:"Ich prüfe, ob alle Räume genau einmal erscheinen. Dann zähle ich die Geräte ohne Raum getrennt. Bei zwei mobilen Geräten und sieben zugeordneten Geräten stimmt die Gesamtzahl. Zusätzlich vergleiche ich jede Raumzahl mit der Zuordnungsliste."
        },
        praxis:{
            titel:"Vollständige Raumliste für die Übergabe", uebung:"raumbilanz",
            frage:"Rechne zuerst die Geräte je Raum von Hand aus. Prüfe die Verknüpfung und die Zählspalte. Ergänze danach ein Gerät ohne Raum. Skizziere die Tabellen und erkläre, welche Zeilen trotz fehlender Zuordnung erhalten bleiben.",
            antwort:"SELECT r.raum_id, COUNT(g.geraet_id) AS anzahl\nFROM raum AS r\nLEFT JOIN geraet AS g ON g.raum_id = r.raum_id\nGROUP BY r.raum_id\nORDER BY r.raum_id;\n\nDie Räume 7 und 8 haben jeweils drei Geräte. Raum 9 hat ein inaktives Gerät, Raum 10 ist leer. Das ergibt 3 + 3 + 1 + 0 = 7. PC-02 und PC-04 haben keine Raum-ID. Sie verändern keine Raumzahl. Die vier Raumzeilen bleiben vollständig.",
            kriterium:"Du erhältst vier Räume mit der richtigen Anzahl, kannst 0 von einer fehlenden Ergebniszeile unterscheiden und erklärst die Differenz zur Inventargröße."
        }
    }
];

const datenbankFragen = [
    {
        id:"DB_06-Q1", modul:"DB_06",
        frage: "Die Tabelle enthält bereits (PC-01, 1). Welche Versuche scheitern am Primärschlüssel? Die Zeilen werden einzeln von A bis D eingefügt. Erfolgreiche Einträge bleiben erhalten.",
        beispiel: {
            titel: "Tabelle installation · Vier weitere Versuche",
            tabelle: {
                spalten: ["Versuch","geraet_id","software_id"],
                zeilen: [
                    ["A","PC-01",2],
                    ["B","PC-02",1],
                    ["C","PC-01",1],
                    ["D","PC-01",2]
                ]
            },
            text: "PRIMARY KEY\n  (geraet_id, software_id)"
        },
        richtig: "Die Versuche C und D.",
        falsch: [
            "Die Versuche A und C.",
            "Die Versuche B und D.",
            "Die Versuche A und B."
        ],
        hinweis: "Der Schlüssel gilt für das Paar. A und B verwenden einzelne Werte erneut, ihre Kombinationen sind aber neu. C wiederholt den Startbestand. D wiederholt das durch A eingefügte Paar."
    },
    {
        id:"DB_06-Q2", modul:"DB_06",
        frage: "Es gibt nur die Geräte PC-01 und PC-02 sowie die Programme 1 und 2. Welche Versuche lässt die gezeigte Tabelle zu? Jeder Versuch startet mit leerer Tabelle.",
        beispiel: {
            titel: "Installation · Tatsächlich definierte Regeln",
            tabelle: {
                spalten: ["Versuch","geraet_id","software_id"],
                zeilen: [
                    ["A","PC-01",99],
                    ["B","PC-99",1],
                    ["C","PC-02",2],
                    ["D","PC-99",99]
                ]
            },
            text: "CREATE TABLE installation (\n  geraet_id VARCHAR(12)\n    NOT NULL,\n  software_id INT NOT NULL,\n  PRIMARY KEY\n    (geraet_id, software_id),\n  FOREIGN KEY (geraet_id)\n    REFERENCES geraet(geraet_id)\n);"
        },
        richtig: "Die Versuche A und C.",
        falsch: [
            "Die Versuche B und C.",
            "Nur der Versuch C.",
            "Die Versuche A, B und C."
        ],
        hinweis: "Der einzige Fremdschlüssel prüft die Geräte-ID. PC-99 scheitert in B und D. Bei A ist die 99 als Software-ID zwar fachlich falsch, aber zulässig. NOT NULL verlangt hier nur einen Wert. Ein zweiter Fremdschlüssel auf software würde den Fehler abfangen."
    },
    {
        id:"DB_05-Q1", modul:"DB_05",
        frage: "In einer Sitzung laufen zwei getrennte Transaktionen ohne Fehler. In welchen Räumen stehen PC-01 und PC-02 nach dem letzten Befehl?",
        beispiel: {
            titel: "Tabelle geraet · Ausgangsstand vor zwei Umzügen",
            tabelle: {
                spalten: ["geraet_id","raum_id"],
                zeilen: [
                    ["PC-01",7],
                    ["PC-02",8]
                ]
            },
            text: "BEGIN TRANSACTION;\nUPDATE geraet SET raum_id = 9\nWHERE geraet_id = 'PC-01';\nCOMMIT;\n\nBEGIN TRANSACTION;\nUPDATE geraet SET raum_id = 10\nWHERE raum_id IN (8, 9);\nROLLBACK;"
        },
        richtig: "PC-01 in Raum 9, PC-02 in Raum 8.",
        falsch: [
            "PC-01 in Raum 7, PC-02 in Raum 8.",
            "PC-01 in Raum 9, PC-02 in Raum 10.",
            "PC-01 in Raum 10, PC-02 in Raum 10."
        ],
        hinweis: "COMMIT bestätigt den Umzug von PC-01 nach Raum 9. Die zweite Transaktion verschiebt vorübergehend beide Geräte nach Raum 10. ROLLBACK stellt den Stand zu Beginn dieser zweiten Transaktion wieder her. PC-01 bleibt in Raum 9 und PC-02 in Raum 8."
    },
    {
        id:"DB_05-Q2", modul:"DB_05",
        frage: "Der Sammelumzug muss vollständig gelingen oder ganz entfallen. Nach dem Fehler ist die Transaktion noch offen. Welche Anweisung und welcher Endstand erfüllen die Vorgabe?",
        beispiel: {
            titel: "Umzug · Räume von PC-01 und PC-02",
            tabelle: {
                spalten: ["Schritt","Räume","Logzeilen"],
                zeilen: [
                    ["Vor BEGIN","7 und 8",5],
                    ["Beide umgezogen","9 und 9",5],
                    ["PC-01 protokolliert","9 und 9",6],
                    ["Fehler bei PC-02","9 und 9",6]
                ]
            }
        },
        richtig: "ROLLBACK ergibt 7 und 8 mit 5 Protokollzeilen.",
        falsch: [
            "ROLLBACK ergibt 7 und 8 mit 6 Protokollzeilen.",
            "COMMIT ergibt 9 und 9 mit 6 Protokollzeilen.",
            "ROLLBACK ergibt 9 und 9 mit 5 Protokollzeilen."
        ],
        hinweis: "Beide Raumänderungen und der erste neue Protokolleintrag gehören zur selben Transaktion. ROLLBACK nimmt alle drei Änderungen zurück. Die fünf schon vorher bestätigten Zeilen bleiben erhalten. Danach lässt sich die Ursache des zweiten Fehlers klären und der gesamte Umzug erneut versuchen."
    },
    {
        id:"DB_08-Q1", modul:"DB_08",
        frage: "Die Tabelle raum enthält die Räume 7, 8 und 9. Welche Werte liefert die Spalte anzahl in dieser Reihenfolge? Jede Geräte-ID ist eindeutig und gesetzt.",
        beispiel: {
            titel: "Tabelle geraet · Bestandsliste für die Übergabe",
            tabelle: {
                spalten: ["geraet_id","raum_id","aktiv"],
                zeilen: [
                    ["PC-01",7,1],
                    ["PC-02",7,1],
                    ["PC-03",7,0],
                    ["PC-04",8,0],
                    ["PC-05",null,1]
                ]
            },
            text: "SELECT r.raum_id,\n  COUNT(g.geraet_id) AS anzahl\nFROM raum AS r\nLEFT JOIN geraet AS g\n    ON g.raum_id = r.raum_id\n   AND g.aktiv = 1\nGROUP BY r.raum_id\nORDER BY r.raum_id;"
        },
        richtig: "Räume 7, 8 und 9 mit 2, 0 und 0 Geräten.",
        falsch: [
            "Räume 7, 8 und 9 mit 2, 1 und 1 Geräten.",
            "Räume 7, 8 und 9 mit 3, 1 und 0 Geräten.",
            "Nur Raum 7 erscheint mit 2 Geräten."
        ],
        hinweis: "Die Bedingung im ON lässt nur aktive Geräte mit passender Raum-ID zu. Raum 7 hat zwei. Raum 8 hat nur ein inaktives Gerät, Raum 9 gar keines. LEFT JOIN erhält beide Räume. COUNT(g.geraet_id) zählt die NULL-Werte dort nicht. COUNT(*) würde jeweils 1 ergeben."
    },
    {
        id:"DB_03-Q1", modul:"DB_03",
        frage: "Wie viele Räume erscheinen im Ergebnis und wie groß ist der Wert messwerte für Raum 8?",
        beispiel: {
            titel: "Tabelle geraet · Eine Zeile je Gerät",
            tabelle: {
                spalten: ["raum_id","aktiv","ram_gb"],
                zeilen: [
                    [7,1,8],
                    [7,0,24],
                    [7,1,16],
                    [8,1,16],
                    [8,1,32],
                    [8,1,null]
                ]
            },
            text: "SELECT raum_id,\n  COUNT(ram_gb) AS messwerte\nFROM geraet\nWHERE aktiv = 1\nGROUP BY raum_id\nHAVING COUNT(*) >= 3;"
        },
        richtig: "Ein Raum erscheint, Raum 8 hat 2 Messwerte.",
        falsch: [
            "Ein Raum erscheint, Raum 8 hat 3 Messwerte.",
            "Zwei Räume erscheinen, Raum 8 hat 2 Messwerte.",
            "Zwei Räume erscheinen, Raum 8 hat 3 Messwerte."
        ],
        hinweis: "WHERE entfernt das inaktive Gerät aus Raum 7. Mit zwei aktiven Geräten fällt dieser Raum bei HAVING heraus. Für Raum 8 zählt COUNT(*) alle drei Geräte. COUNT(ram_gb) zählt nur die zwei bekannten RAM-Werte 16 und 32."
    },
    {
        id:"DB_04-Q1", modul:"DB_04",
        frage: "Die Tabelle raum enthält die IDs 7, 8, 9 und 10. Welche Räume gibt die Abfrage aus?",
        beispiel: {
            titel: "Tabelle geraet · Prüfung mit EXISTS",
            tabelle: {
                spalten: ["geraet_id","raum_id","aktiv"],
                zeilen: [
                    ["PC-01",7,1],
                    ["PC-02",7,1],
                    ["PC-03",8,0],
                    ["PC-04",9,1],
                    ["PC-05",null,1]
                ]
            },
            text: "SELECT r.raum_id\nFROM raum AS r\nWHERE EXISTS (\n    SELECT NULL FROM geraet AS g\n    WHERE g.raum_id = r.raum_id\n      AND g.aktiv = 1\n)\nORDER BY r.raum_id;"
        },
        richtig: "Die Räume 7 und 9.",
        falsch: [
            "Die Räume 7, 8 und 9.",
            "Nur den Raum 9.",
            "Keinen der Räume."
        ],
        hinweis: "EXISTS prüft, ob mindestens eine passende Zeile vorliegt. Auch SELECT NULL liefert für jeden Treffer eine Zeile. Raum 7 erscheint trotz zweier aktiver Geräte nur einmal. Raum 9 hat ein aktives Gerät, Raum 8 nur ein inaktives und Raum 10 keines."
    },
    {
        id:"DB_04-Q2", modul:"DB_04",
        frage: "Die Raumtabelle enthält die IDs 7, 8 und 9. Welche Wahrheitswerte hat die NOT-IN-Bedingung für Raum 8 und Raum 9, bevor WHERE die Zeilen filtert?",
        beispiel: {
            titel: "Tabelle geraet · Raumbelegung",
            tabelle: {
                spalten: ["geraet_id","raum_id"],
                zeilen: [
                    ["PC-01",7],
                    ["PC-02",8],
                    ["PC-03",null]
                ]
            },
            text: "SELECT raum_id\nFROM raum\nWHERE raum_id NOT IN (\n    SELECT raum_id FROM geraet\n);"
        },
        richtig: "Raum 8 ergibt falsch, Raum 9 ergibt unbekannt.",
        falsch: [
            "Raum 8 ergibt falsch, Raum 9 ergibt wahr.",
            "Raum 8 ergibt unbekannt, Raum 9 ergibt wahr.",
            "Raum 8 ergibt unbekannt, Raum 9 ergibt unbekannt."
        ],
        hinweis: "Die 8 steht in der Liste, daher ist NOT IN für sie falsch. Die 9 unterscheidet sich von 7 und 8, doch der Vergleich mit NULL bleibt unbekannt. Beide Räume fehlen im Ergebnis. Mit IS NOT NULL in der Unterabfrage würde Raum 9 erscheinen."
    },
    {
        id:"DB_04-Q3", modul:"DB_04",
        codeAntworten: true,
        frage: "Welche Bedingung ersetzt den Kommentar, damit nur Räume mit aktuell aktiven Geräten erscheinen? Es gibt die Räume 7, 8 und 9. Geplante Umzüge gelten erst morgen.",
        beispiel: {
            titel: "Tabelle geraet · Aktueller und geplanter Raum",
            tabelle: {
                spalten: ["ist_raum","ziel_raum","aktiv"],
                zeilen: [
                    [7,8,1],
                    [8,9,0],
                    [9,9,1]
                ]
            },
            text: "SELECT r.raum_id\nFROM raum AS r\nWHERE EXISTS (\n    SELECT 1 FROM geraet AS g\n    WHERE /* Bedingung */\n)\nORDER BY r.raum_id;"
        },
        richtig: "g.ist_raum = r.raum_id AND g.aktiv = 1",
        falsch: [
            "g.ziel_raum = r.raum_id AND g.aktiv = 1",
            "g.ist_raum = r.raum_id OR g.aktiv = 1",
            "g.ist_raum = r.raum_id AND g.aktiv = 0"
        ],
        hinweis: "Der Vergleich mit r.raum_id bindet die Unterabfrage an den gerade geprüften Raum. Heute sind Geräte in 7 und 9 aktiv. Mit ziel_raum würdest du 8 und 9 finden. Bei OR genügt ein einziges aktives Gerät für alle Räume."
    },
    {
        id:"DB_07-Q1", modul:"DB_07",
        frage: "Im aktiven SSMS-Fenster ist auf der Instanz LAB die Datenbank Archiv ausgewählt. Welche beiden Anzahlen liefern die Abfragen in dieser Reihenfolge?",
        beispiel: {
            titel: "Gerätebestand · Tabelle dbo.geraet je Datenbank",
            tabelle: {
                spalten: ["Instanz","Datenbank","Geräte"],
                zeilen: [
                    ["LAB","Archiv",18],
                    ["LAB","Inventar",24],
                    ["TEST","Archiv",15],
                    ["TEST","Inventar",21]
                ]
            },
            text: "SELECT COUNT(*)\nFROM dbo.geraet;\n\nSELECT COUNT(*)\nFROM Inventar.dbo.geraet;"
        },
        richtig: "Zuerst 18, dann 24.",
        falsch: [
            "Zuerst 24, dann 18.",
            "Zuerst 15, dann 21.",
            "Zuerst 18, dann 21."
        ],
        hinweis: "Beide Abfragen laufen auf LAB. Bei dbo.geraet fehlt der Datenbankname, also zählt die erste Abfrage in Archiv die 18 Geräte. Die zweite nennt Inventar ausdrücklich und zählt dort 24 Geräte. Die Instanz wechselt dabei nicht."
    },
    {
        id:"DB_01-Q1", modul:"DB_01",
        codeAntworten: true,
        frage: "In raum gibt es nur die IDs 7 und 8. Welche Definition für die Spalte raum_id in geraet lässt PC-01 bis PC-03 zu und weist PC-04 wegen des fehlenden Raums ab?",
        beispiel: {
            titel: "Inventarimport · Vier einzelne Einfügeversuche",
            tabelle: {
                spalten: ["geraet_id","raum_id"],
                zeilen: [
                    ["PC-01",7],
                    ["PC-02",null],
                    ["PC-03",7],
                    ["PC-04",99]
                ]
            }
        },
        richtig: "INT NULL REFERENCES raum(raum_id)",
        falsch: [
            "INT NOT NULL REFERENCES raum(raum_id)",
            "INT NULL UNIQUE REFERENCES raum(raum_id)",
            "INT NULL CHECK (raum_id > 0)"
        ],
        hinweis: "PC-02 braucht eine optionale Zuordnung. PC-01 und PC-03 dürfen beide auf Raum 7 verweisen. Der Fremdschlüssel prüft jeden gesetzten Wert gegen die Raumtabelle. Eine reine Prüfung auf positive Zahlen würde auch 99 zulassen."
    },
    {
        id:"DB_02-Q1", modul:"DB_02",
        frage: "Wie viele Treffer liefert die Abfrage zuerst und nach dem Ersetzen von = NULL durch IS NULL? Der Filter für aktive Geräte bleibt bestehen.",
        beispiel: {
            titel: "Tabelle geraet · Aktive Geräte ohne festen Raum",
            tabelle: {
                spalten: ["geraet_id","aktiv","raum_id"],
                zeilen: [
                    ["PC-01",1,7],
                    ["PC-02",1,null],
                    ["PC-03",0,7],
                    ["PC-04",0,null]
                ]
            },
            text: "SELECT geraet_id\nFROM geraet\nWHERE aktiv = 1\n  AND raum_id = NULL;"
        },
        richtig: "Zuerst 0 Treffer, danach 1 Treffer.",
        falsch: [
            "Zuerst 1 Treffer, danach 1 Treffer.",
            "Zuerst 0 Treffer, danach 2 Treffer.",
            "Zuerst 1 Treffer, danach 2 Treffer."
        ],
        hinweis: "Der Vergleich mit = NULL ergibt unbekannt. WHERE übernimmt nur Zeilen mit wahrer Bedingung. IS NULL erkennt die fehlenden Zuordnungen von PC-02 und PC-04. Nur PC-02 ist aktiv."
    }
];
