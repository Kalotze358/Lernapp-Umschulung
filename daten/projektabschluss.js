// Unterrichtspaket M2348 · Fiktiver Pilot, keine echten Betriebsdaten.
const projektRecht = [["§ 20 FIAusbV · Projekt der Systemintegration","https://www.gesetze-im-internet.de/fiausbv/__20.html"]];
const projektAbschlussModule = [
    {
        id:"PRO_05", version:"v01", position:49, kapitel:8, titel:"Projektantrag und Dokumentation",
        niveau:"Transfer", minuten:60, vorwissen:["PRO_01","PRO_02","PRO_04"], bezug:["AP2 · Projekt"],
        ziel:"Plane die Geräteverwaltung mit zwei Alternativen, einem eigenen Beitrag und einem Zeitbudget einschließlich Dokumentation.",
        quelle:{paket:"M2348",aufgabe:"A4",seite:2}, recht:projektRecht,
        themen:[["lf12b","anforderungsanalyse"],["lf12b","loesungskonzept"],["lf12b","wirtschaftlichkeit-projekt"],["lf12b","projektdokumentation"]],
        fragen:["PRO_05-Q1","lf12bq017","PRO_05-Q2"],
        lektion:[
            "Vor der Durchführung legst du dem Prüfungsausschuss eine Projektbeschreibung zur Genehmigung vor. Beschreibe Ausgangslage, Ziel und Zeitplanung. Zeige, welche Entscheidungen du selbst triffst. Prüfe für deine Abgabe die aktuellen Formulare und Fristen deiner zuständigen IHK.",
            "Beispiel für einen Eigenanteil im Pilotprojekt · Du erhebst die Anforderungen, vergleichst Lösungen, richtest Rollen ein und prüfst die Zugriffe. Der Betrieb stellt die Testumgebung bereit. Der Fachbereich bestätigt die Rollen. Die spätere Betreuung und ein flächendeckender Rollout liegen außerhalb des Piloten.",
            "Für die betriebliche FiSi-Projektarbeit stehen einschließlich Dokumentation höchstens 40 Stunden zur Verfügung. Die 80-Stunden-Vorlage aus dem Unterricht kannst du für die Gliederung nutzen. Plane den Aufwand neu. Die Kalenderdauer kann durch Wartezeiten länger sein.",
            "Prüfe zuerst die Muss-Kriterien. Für die verbleibenden Varianten vergleichst du einmalige und laufende Kosten über denselben Zeitraum. Halte Annahmen und fehlende Kosten wie Schulung oder interne Wartung ausdrücklich fest.",
            "Im Projekttagebuch sammelst du zeitnah Entscheidungen, Ist-Zeiten und Belege. Im Bericht erklärst du Abweichungen vom Antrag. Dokumentiere bei einem fehlgeschlagenen Test den ersten Befund, die Korrektur und den Nachtest getrennt. Zur Übergabe gehören die Betriebsanleitung, die Abnahme und offene Punkte mit Zuständigkeiten."
        ],
        karte:{
            frage:"Welche Zeit zählt im FiSi-Projekt zum Rahmen von 40 Stunden?",
            antwort:"Die betriebliche Projektarbeit einschließlich der Erstellung der Projektdokumentation. Die Dokumentation braucht einen eigenen Anteil innerhalb dieses Rahmens."
        },
        offen:{
            frage:"Die Umsetzung braucht eine Stunde mehr als geplant. Die Tests dauern eine Stunde weniger. Ist das Projekt damit vollständig nachgewiesen?",
            antwort:"Die Gesamtzeit bleibt gleich. Ich prüfe zusätzlich, ob alle vereinbarten Tests durchgeführt wurden und Soll, Ist und Nachweis vorliegen. Ich erkläre beide Abweichungen und dokumentiere offene Prüfungen."
        },
        praxis:{
            titel:"Vom Antrag zum Testnachweis",uebung:"antrag",
            frage:"Entwirf den Antrag für zehn Testgeräte. Vergleiche beide Lösungen über 24 Monate. Prüfe dann, was sich bei zwölf Monaten ändert, wenn B die Rollenanforderung verfehlt. Plane sechs Zeitanteile und halte einen fehlgeschlagenen Test mit Nachtest fest.",
            antwort:"Im fiktiven Beispiel sollen zehn Geräte zentral auffindbar sein. Nur der Helpdesk darf den Raum ändern. Ich vergleiche die Varianten und prüfe die Rollen. Der Betrieb stellt die Testumgebung bereit. Der Rollout bleibt ausgegrenzt.\n\nÜber 24 Monate kostet A 600 € + 24 × 20 € = 1.080 €. B kostet 300 € + 24 × 35 € = 1.140 €. A spart 60 €. Über zwölf Monate wäre B mit 720 € gegenüber 840 € günstiger. Ohne die geforderte Rollentrennung scheidet B dennoch aus.\n\nDie Zeitaufteilung aus A4 ergibt 5 + 7 + 12 + 6 + 2 + 8 = 40 Stunden. Es bleibt keine Reserve. Im ersten Test konnte ein Lesekonto den Raum ändern. Nach Korrektur der Gruppenzuordnung wurde das Schreiben abgewiesen. Der Helpdesk konnte weiterhin ändern. Beide Prüfstände bleiben im Protokoll.",
            kriterium:"Ausgangslage, Ziel, Eigenanteil, Abgrenzung und Auswahl sind nachvollziehbar. Deine Zeitplanung enthält die Dokumentation. Ein Test belegt die Abnahmeentscheidung."
        }
    },
    {
        id:"PRO_06", version:"v01", position:50, kapitel:8, titel:"Präsentation und Fachgespräch",
        niveau:"Transfer", minuten:60, vorwissen:["PRO_05"], bezug:["AP2 · Projekt"],
        ziel:"Begründe eine technische Entscheidung in 90 Sekunden und beantworte eine Rückfrage mit einem Messwert und seiner Aussagegrenze.",
        quelle:{paket:"M2348",aufgabe:"A11",seite:4}, recht:projektRecht,
        themen:[["lf12b","projektdokumentation"],["lf12b","kundenuebergabe"],["lf12b","projektabschluss"]],
        fragen:["PRO_06-Q1","PRO_06-Q2","PRO_06-Q3"],
        lektion:[
            "Beginne mit dem Problem des Auftraggebers. Nenne ein messbares Ziel, die geprüften Alternativen und deine Entscheidung. Zeige danach, was du selbst umgesetzt und wie du den Erfolg geprüft hast. Schließe mit einer Grenze oder einem offenen Punkt.",
            "In der regulären FiSi-Prüfung sind für Präsentation und Fachgespräch zusammen höchstens 30 Minuten vorgesehen. Die Präsentation soll höchstens 15 Minuten dauern. Die 90 Sekunden hier sind eine kurze Übung für eine einzelne Begründung.",
            "Bei der Frage „Warum Gruppenrechte?“ antworte zuerst direkt. Ein Rollenwechsel lässt sich zentral über die Gruppenmitgliedschaft abbilden. Belege die Entscheidung mit einem erlaubten und einem abgewiesenen Zugriff. Nenne die geprüften Rollen und kläre, wer Mitgliedschaften regelmäßig überprüft.",
            "Ein Messwert braucht einen Bezug. Eine Wiederherstellung in zwölf Minuten erfüllt in einem Einzeltest ein Ziel von höchstens zwanzig Minuten, sofern der Inhalt geprüft wurde. Nenne Datenmenge, Umgebung und Messverfahren. Für höhere Last brauchst du weitere Messungen.",
            "Probe laut und kürze bei Zeitdruck entbehrliche Details. Halte eine geprüfte Ersatzdarstellung für die Live-Demo bereit. Entferne vertrauliche Folien, Notizen und eingebettete Daten aus der Weitergabekopie. Öffne und kontrolliere das endgültige Dokument."
        ],
        karte:{
            frage:"Wie baust du eine belastbare Antwort im Fachgespräch auf?",
            antwort:"Antworte direkt. Verbinde die Anforderung mit den Alternativen und der Entscheidung. Nenne einen passenden Nachweis und erkläre, für welche Fälle er gilt."
        },
        offen:{
            frage:"„Wie viele gleichzeitige Nutzer schafft die Geräteverwaltung maximal?“ Du hast nur die Funktion mit zwei Testkonten geprüft. Wie antwortest du?",
            antwort:"Ich habe die Berechtigungen mit zwei Testkonten geprüft. Zur maximalen Nutzerzahl liegt keine Messung vor. Dafür würde ich eine realistische Datenmenge und typische Aktionen festlegen, die parallele Last schrittweise erhöhen und Antwortzeiten und Fehler gegen vereinbarte Grenzwerte prüfen."
        },
        praxis:{
            titel:"Die Entscheidung in 90 Sekunden erklären",uebung:"vortrag",
            frage:"Begründe deine Entscheidung aus dem Antrag für den Auftraggeber. Nutze eine Zahl, ein Gegenargument und einen Testbeleg. Beantworte anschließend die Rückfrage zum kleineren Budget und benenne eine Grenze deiner Aussage.",
            antwort:"Beispiel für den fiktiven Piloten · Die Schule braucht verlässliche Raumangaben für zehn Geräte. Über zwei Jahre kostet A 1.080 €, also 60 € weniger als B. A bindet anfangs 300 € mehr. Im Piloten wurde die falsche Gruppenmitgliedschaft des Lesekontos korrigiert. Der Nachtest belegt, dass der Helpdesk ändern darf und das Lesekonto abgewiesen wird.\n\nBei geringerem Startbudget würde ich B prüfen. Nach zwölf Monaten spart B 120 €. Voraussetzung bleibt ein bestandener Rollentest. Andernfalls würde ich eine weitere geeignete Alternative suchen. Die Tests sagen nichts über die Leistung bei einem vollständigen Rollout aus.",
            kriterium:"Deine Aussage enthält einen prüfbaren Wert, ein Gegenargument und die Folge einer Alternative. Du benennst den Geltungsbereich deines Nachweises und bleibst innerhalb der Übungszeit."
        }
    }
];

const projektAbschlussFragen = [
    {
        id:"PRO_05-Q1",modul:"PRO_05",
        frage: "Wie hoch ist der neue Gesamtaufwand und wie steht er zum Zeitrahmen?",
        beispiel: {
            titel: "FiSi-Projektantrag · Nachtest einplanen",
            felder: [
                ["Arbeitsplan", "Analyse 5 h, Auswahl und Planung 7 h, Umsetzung 12 h, Tests 6 h, Übergabe 2 h, Dokumentation 8 h."],
                ["Änderung", "Ein zusätzlicher Nachtest dauert 90 Minuten. Ein vorhandenes Skript spart bei der Umsetzung 45 Minuten. Alle anderen Ansätze bleiben gleich."],
                ["Rahmen", "Für die betriebliche Projektarbeit einschließlich Dokumentation stehen höchstens 40 Stunden zur Verfügung."]
            ]
        },
        richtig: "40 h 45 min insgesamt, 45 min über dem Rahmen.",
        falsch: [
            "39 h 15 min insgesamt, 45 min unter dem Rahmen.",
            "41 h 30 min insgesamt, 90 min über dem Rahmen.",
            "40 h 00 min insgesamt, der Rahmen ist ausgeschöpft."
        ],
        hinweis: "Der Ausgangsplan belegt mit 5 + 7 + 12 + 6 + 2 + 8 bereits 40 Stunden. Die Tests steigen auf 7 h 30 min, die Umsetzung sinkt auf 11 h 15 min. Es bleiben 45 Minuten Mehrbedarf. Passe den Umfang vor der Einreichung an. Die Dokumentation zählt mit."
    },
    {
        id:"PRO_05-Q2",modul:"PRO_05",
        frage: "Welche Nachweise gehören als bestandener Nachtest zum Bericht?",
        beispiel: {
            titel: "Testprotokoll · Fehler bei der Raumänderung",
            felder: [
                ["Soll und Erstbefund", "Nur der Helpdesk darf den Raum ändern. In Version 1 konnte auch das Lesekonto speichern. Befund und Korrektur der Gruppenzuordnung sind dokumentiert."],
                ["Auftrag", "Für Version 2 sind der behobene Fehler und die weiterhin erlaubte Änderung nachzuweisen. Beide Versuche müssen den gespeicherten Stand nach dem Neuladen zeigen."],
                ["Nachweise A und B", "A · Version 1, Helpdesk speichert Raum 12, nach Neuladen steht dort 12. B · Version 2, Lesekonto wird abgewiesen, nach Neuladen bleibt der alte Raum erhalten."],
                ["Nachweise C und D", "C · Version 2, Helpdesk erhält eine Erfolgsmeldung. D · Version 2, Helpdesk speichert Raum 14, nach Neuladen steht dort 14."]
            ]
        },
        richtig: "Die Nachweise B und D.",
        falsch: [
            "Die Nachweise A und B.",
            "Die Nachweise B und C.",
            "Die Nachweise C und D."
        ],
        hinweis: "B belegt, dass die Korrektur den unerlaubten Schreibzugriff verhindert. D prüft die erlaubte Änderung nach dem Neuladen. A stammt noch aus der alten Version. Bei C fehlt die Kontrolle des gespeicherten Raums. Der Erstbefund bleibt im Bericht."
    },
    {
        id:"PRO_06-Q1",modul:"PRO_06",
        frage: "Welche Aussage begründet die Auswahl gegenüber der Schulleitung mit den vereinbarten Kriterien?",
        beispiel: {
            titel: "Fachgespräch · Kosten und Wiederanlauf",
            felder: [
                ["Auftrag", "Wähle die günstigste Lösung, die im Vergleichstest spätestens nach 20 Minuten einschließlich Inhaltsprüfung einsatzbereit ist. Beide Angebote liegen im Budget."],
                ["Variante A", "Einrichtung 600 €, monatlich 20 €. Das Einspielen dauert 16 Minuten, die anschließende Inhaltsprüfung weitere 5 Minuten."],
                ["Variante B", "Einrichtung 300 €, monatlich 35 €. Das Einspielen dauert 17 Minuten, die anschließende Inhaltsprüfung weitere 2 Minuten."],
                ["Vergleich", "Beide Tests verwenden denselben Datenbestand und die gleiche Umgebung. Vergleiche die angegebenen Kosten für 24 Monate."]
            ]
        },
        richtig: "B kostet 60 € mehr und erfüllt als einzige Lösung das Zeitziel.",
        falsch: [
            "A spart 60 € und erfüllt ebenso wie B das vereinbarte Zeitziel.",
            "B spart 60 € und erfüllt als einzige Lösung das vereinbarte Zeitziel.",
            "A kostet 60 € mehr und erfüllt als einzige Lösung das Zeitziel."
        ],
        hinweis: "A kostet 600 € + 24 × 20 € = 1.080 €. B kostet 300 € + 24 × 35 € = 1.140 €. Mit der Inhaltsprüfung benötigt A 21 Minuten und B 19 Minuten. Das Muss-Kriterium rechtfertigt hier den Mehrpreis von 60 € für B."
    },
    {
        id:"PRO_06-Q2",modul:"PRO_06",
        frage: "Welche Aussage zur Zielerreichung darf auf die Ergebnisfolie?",
        beispiel: {
            titel: "Präsentation · Grenzen einer Messung",
            felder: [
                ["Messregel", "Ziel sind höchstens 20 Minuten vom Start bis zur bestätigten Inhaltsprüfung. Für jede Datenmenge gab es einen Versuch."],
                ["Lauf 1", "40 GB · Start um 09:00 Uhr. Kopie fertig um 09:12 Uhr. Inhalt vollständig geprüft um 09:17 Uhr."],
                ["Lauf 2", "80 GB · Start um 10:00 Uhr. Kopie fertig um 10:18 Uhr. Der Versuch endet vor Beginn der Inhaltsprüfung."]
            ]
        },
        richtig: "Bei 40 GB blieben 3 Minuten Reserve. Für 80 GB ist das Ergebnis offen.",
        falsch: [
            "Bei 40 GB blieben 8 Minuten Reserve. Für 80 GB ist das Ergebnis offen.",
            "Bei 40 GB blieben 3 Minuten Reserve. Bei 80 GB blieben 2 Minuten.",
            "Bei 40 GB blieben 3 Minuten Reserve. Bei 80 GB fehlten 3 Minuten."
        ],
        hinweis: "Der vollständige Lauf mit 40 GB dauerte 17 Minuten. Bei 80 GB ist nur die Kopierzeit bekannt. Die fünf Minuten Prüfzeit des ersten Laufs lassen sich nicht als Messwert des zweiten Laufs übernehmen."
    },
    {
        id:"PRO_06-Q3",modul:"PRO_06",
        frage: "Welche Antwort auf die Frage nach der maximalen Nutzerzahl ist durch die Tests gedeckt?",
        beispiel: {
            titel: "Fachgespräch · Lastgrenze des Inventars",
            felder: [
                ["Abnahmeregel", "Pro Laststufe müssen mindestens 95 von 100 Suchanfragen innerhalb von zwei Sekunden beantwortet werden. Es darf kein Fehler auftreten."],
                ["Messreihe", "Bei 20 gleichzeitigen Nutzern waren 98 Antworten rechtzeitig, bei 40 Nutzern 95 und bei 60 Nutzern 93. Alle Anfragen waren fehlerfrei."],
                ["Prüfgrenze", "Andere Nutzerzahlen wurden nicht getestet. Gesucht ist die höchste Last, die beide Bedingungen erfüllt."]
            ]
        },
        richtig: "40 Nutzer sind belegt. Die genaue Grenze zwischen den Stufen ist offen.",
        falsch: [
            "20 Nutzer sind belegt. Bei 40 Nutzern fehlt eine rechtzeitige Antwort.",
            "40 Nutzer sind das Maximum. Bei 41 Nutzern wird der Grenzwert verfehlt.",
            "60 Nutzer sind belegt. Alle drei Stufen verliefen ohne Anfragefehler."
        ],
        hinweis: "Genau 95 rechtzeitige Antworten genügen. 40 ist die höchste bestandene Teststufe. Bei 60 wird das Zeitziel verfehlt. Für eine genauere Grenze würde ich unter vergleichbaren Bedingungen weitere Stufen zwischen 40 und 60 messen."
    }
];
