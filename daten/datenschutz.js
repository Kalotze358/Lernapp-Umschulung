// Kapitel 5 · Die Fälle und Kennungen sind erfunden. Alle Übungen funktionieren offline.
const dsgvoText = "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu";
const datenschutzModule = [
    {
        id:"SEC_07", version:"v01", position:31, kapitel:5, titel:"Organisation und Auftragsverarbeitung",
        niveau:"Anwendung", minuten:45, vorwissen:["SEC_04","NET_07"], bezug:["AP2 · Projekt","AP1 · Arbeitsplatz"],
        ziel:"Beschreibe, wozu der Helpdesk Daten braucht, wer entscheidet und welche Rolle der Hoster übernimmt.",
        quelle:{paket:"M0105", aufgabe:"A9", seite:3},
        recht:[["DSGVO · Art. 4–6, 28 und 30",dsgvoText]],
        themen:[["lf04","datenschutz"]], fragen:["lf04q058","SEC_07-Q1","SEC_07-Q2"],
        lektion:[
            "„Ticketsystem“ verrät dir, welches Werkzeug der Betrieb nutzt. „Störungen beheben und den meldenden Personen Rückmeldung geben“ erklärt den Zweck. Erst damit kannst du prüfen, ob der Support eine Kontaktadresse, eine Gerätekennung oder gar ein Geburtsdatum braucht.",
            "Wer über Zwecke und wesentliche Mittel entscheidet, ist für die Verarbeitung verantwortlich. Speichert ein Hoster die Tickets ausschließlich im Auftrag nach dokumentierter Weisung, ist er dafür Auftragsverarbeiter. Prüfe seine Garantien und regle unter anderem Weisungen, Vertraulichkeit, Schutzmaßnahmen und das Vertragsende verbindlich nach Art. 28 DSGVO. Die Schriftform umfasst auch die elektronische Form.",
            "Im Verzeichnis von Verarbeitungstätigkeiten (VVT) des Verantwortlichen beschreibst du unter anderem Zwecke, betroffene Personengruppen, Datenkategorien und Empfängerkategorien. Ergänze nach Möglichkeit Löschfristen und technische und organisatorische Maßnahmen (TOM). Kläre zusätzlich die Rechtsgrundlage. Der kurze Übungssteckbrief ist nur ein Ausschnitt aus einem VVT."
        ],
        karte:{
            frage:"Wofür steht VVT und was ist darin die Tätigkeit?",
            antwort:"Verzeichnis von Verarbeitungstätigkeiten. In unserem Beispiel ist die Tätigkeit die Bearbeitung von Störungsmeldungen. Die Ticketsoftware ist das Werkzeug dafür."
        },
        offen:{
            frage:"Ein Anbieter will aus den Tickets eigene Kundenprofile erstellen. Deckt die Weisung zur Speicherung das ab?",
            antwort:"Nein. Das ist ein neuer Zweck. Ich stoppe die geplante Zusatznutzung und kläre Rollen und Rechtsgrundlage gesondert. Bestimmt der Anbieter selbst Zwecke und Mittel dieser Verarbeitung, ist er dafür selbst verantwortlich."
        },
        praxis:{
            titel:"Ein Steckbrief für den Helpdesk", uebung:"vvt",
            frage:"Ordne die Angaben zu. Schreibe dann einen kurzen VVT-Entwurf. Begründe zwei Datenarten, benenne mögliche Empfänger und markiere, wer die Löschfrist noch klären muss.",
            antwort:"Der Betrieb organisiert die Störungsbearbeitung für seine Beschäftigten. Die dienstliche Adresse dient der Rückmeldung, die Gerätekennung der Fehlersuche. Das Geburtsdatum entfällt. Nur der zuständige Support erhält Zugriff. Der Hoster verarbeitet die Tickets weisungsgebunden. Weitere Empfänger sind bisher nicht vorgesehen.\n\nDer Fachbereich prüft mit Datenschutz und IT die Rechtsgrundlage, den Fristbeginn bei Ticketabschluss und mögliche Aufbewahrungspflichten. Die IT setzt die festgelegte Frist um und überprüft die Löschung. Schutzmaßnahmen sind Rollenrechte und regelmäßige Zugriffsprüfungen.",
            kriterium:"Du begründest jede Datenart, trennst die Rollen und nennst die noch offene Entscheidung zur Frist."
        }
    },
    {
        id:"SEC_08", version:"v01", position:32, kapitel:5, titel:"Betroffenenrechte und Löschung",
        niveau:"Anwendung", minuten:45, vorwissen:["SEC_04","SEC_02"], bezug:["AP2 · IT-Systeme"],
        ziel:"Prüfe nach einem Restore, ob Löschungen und Widersprüche weiterhin wirksam sind.",
        quelle:{paket:"M0105", aufgabe:"A12", seite:4},
        recht:[["DSGVO · Art. 5, 12, 15–17 und 21",dsgvoText]],
        themen:[["lf04","datenschutz"],["lf11b","backup-wiederherstellung"]], fragen:["lf04q027","SEC_08-Q1","SEC_08-Q2"],
        lektion:[
            "Eine Person kann unter anderem Auskunft über ihre Daten oder die Berichtigung falscher Angaben verlangen. Halte den Eingang fest, kläre bei begründeten Zweifeln die Identität und leite den Antrag geschützt weiter. Über Maßnahmen ist unverzüglich, spätestens innerhalb eines Monats nach Eingang zu informieren. Bei Bedarf wegen Komplexität oder Anzahl der Anträge ist eine Verlängerung um bis zu zwei Monate möglich. Begründe sie innerhalb des ersten Monats.",
            "Bei einem Löschantrag prüfst du die Voraussetzungen und Ausnahmen nach Art. 17 DSGVO, etwa gesetzliche Aufbewahrungspflichten. Widerspricht jemand der Direktwerbung, dürfen die Daten dafür nicht mehr verarbeitet werden. Eine Rechnung kann für einen anderen rechtmäßigen Zweck weiter erforderlich sein.",
            "Eine Sicherung von Montag kennt die Löschung vom Dienstag noch nicht. Halte Sicherungen zugriffsgeschützt und befristet vor. Bewahre für den Abgleich nur die nötigen, rechtmäßig geführten Lösch- und Sperrvermerke getrennt und so kurz wie erforderlich auf. Stelle isoliert wieder her, gleiche ab und teste vor der Freigabe mit deaktiviertem Versand."
        ],
        karte:{
            frage:"Warum reicht ein technisch erfolgreicher Restore für die Freigabe der Werbeliste nicht aus?",
            antwort:"Ein alter Datenstand kann gelöschte Adressen oder zurückgezogene Freigaben enthalten. Der Test muss auch den aktuellen Sollzustand der Daten belegen."
        },
        offen:{
            frage:"Ein Kunde widerspricht der Direktwerbung. Was bedeutet das für seine offene Bestellung?",
            antwort:"Die Werbenutzung endet. Die für die Lieferung erforderlichen Daten können auf der passenden Rechtsgrundlage weiterverarbeitet werden. Ich trenne die Zwecke und prüfe, ob auch der nächste Werbeexport den Widerspruch berücksichtigt."
        },
        praxis:{
            titel:"Die alte Werbeliste ist zurück", uebung:"loeschung",
            frage:"Vergleiche Sicherung und Änderungsprotokoll. Formuliere für eine Kennung einen Test mit Soll, Ist, Korrektur, Zuständigkeit und erneutem Nachweis.",
            antwort:"Soll für K-17 ist ein gelöschter Testkontakt. Nach dem Restore vom Montag existiert er am Mittwoch erneut. Die IT lässt den Versand gesperrt, wendet die geprüfte Löschung nochmals an und gleicht die Liste mit dem getrennten Protokoll ab.\n\nDer Fachbereich prüft die Vorschau. K-17 und K-24 fehlen im Werbeexport, K-31 ist enthalten. Die offene Bestellung von K-24 bleibt erhalten. Zeitpunkt, Ergebnis und Freigabe werden dokumentiert.",
            kriterium:"Du unterscheidest Löschung und Werbewiderspruch und prüfst mit einer Positivkontrolle, dass der Filter korrekt arbeitet."
        }
    },
    {
        id:"SEC_09", version:"v01", position:33, kapitel:5, titel:"Risikoanalyse und Folgenabschätzung",
        niveau:"Transfer", minuten:60, vorwissen:["SEC_07","SEC_01"], bezug:["AP2 · IT-Systeme","AP2 · Projekt"],
        ziel:"Bewerte bei einer Standorterfassung die Folgen für Beschäftigte und begründe das verbleibende Risiko.",
        quelle:{paket:"M0105", aufgabe:"A12", seite:4},
        recht:[["DSGVO · Art. 5, 35 und 36",dsgvoText]],
        themen:[["lf04","risiko"],["lf04","datenschutz"],["lf12b","risikomanagement"]], fragen:["lf04q009","SEC_09-Q1","SEC_09-Q2"],
        lektion:[
            "Die Disposition möchte freie Technikteams in der Nähe eines Einsatzortes finden. Eine Störung kann den Betrieb verzögern. Für Beschäftigte besteht ein anderes Risiko. Minutengenaue Ortsverläufe können Pausen offenlegen und zu ungerechtfertigten Vorwürfen führen. Beurteile für jedes Szenario, wie wahrscheinlich es ist und wie schwer die Folge wiegt.",
            "Führt eine geplante Verarbeitung voraussichtlich zu einem hohen Risiko für die Rechte und Freiheiten natürlicher Personen, muss der Verantwortliche vorab eine Datenschutz-Folgenabschätzung (DSFA) durchführen. Ziehe einen benannten Datenschutzbeauftragten beratend hinzu. Beschreibe Zweck und Ablauf, prüfe Notwendigkeit und Verhältnismäßigkeit und dokumentiere Risiken und Gegenmaßnahmen.",
            "Reicht eine freiwillig ausgelöste Statusmeldung mit Einsatzgebiet? Dann kann der Betrieb auf Bewegungsprofile verzichten. Bewerte das Restrisiko nach den Maßnahmen neu. Bleibt es hoch, ist vor der Verarbeitung die Aufsichtsbehörde zu konsultieren. Eine Punktzahl allein entscheidet diese Fragen nicht."
        ],
        karte:{
            frage:"Was ist das Restrisiko?",
            antwort:"Das Risiko, das nach Umsetzung der Schutzmaßnahmen verbleibt. Auch eine einzelne Ortsmeldung kann bei unberechtigter Einsicht den aktuellen Aufenthaltsbereich verraten."
        },
        offen:{
            frage:"Senkt die Verschlüsselung beim Versand der Positionen schon das Risiko einer missbräuchlichen Auswertung durch berechtigte Vorgesetzte?",
            antwort:"Sie schützt auf dem Transportweg. Wer die entschlüsselten Verläufe regulär einsehen kann, kann sie weiterhin zweckwidrig auswerten. Datensparsamkeit, beschränkte Zugriffe und eine kurze Speicherdauer setzen bei diesem Risiko an."
        },
        praxis:{
            titel:"Wer kann die Pausen rekonstruieren?", uebung:"risiko",
            frage:"Vergleiche beide Entwürfe. Bewerte für einen Entwurf die Wahrscheinlichkeit und Schwere einer konkreten Folge für Menschen. Begründe eine Maßnahme, ihr Restrisiko und den nächsten Prüfschritt.",
            antwort:"Beim dauerhaften Verlauf halte ich eine zweckwidrige Leistungskontrolle für plausibel. Viele Personen können die Daten lange einsehen. Eine ungerechtfertigte Abmahnung wäre für Beschäftigte schwerwiegend. Für die Zuteilung reicht hier eine aktuelle Gebietsmeldung.\n\nMit eingeschränktem Zugriff und ohne Verlauf wird die Rekonstruktion einer Pause unwahrscheinlicher. Das aktuelle Gebiet bleibt kurz sichtbar und könnte weitergegeben werden. Ich teste die Rollen und die Löschung, prüfe die DSFA-Pflicht und dokumentiere die Begründung. Ein hohes Restrisiko erfordert vorab die Konsultation der Aufsicht.",
            kriterium:"Du trennst betriebliche Folgen von persönlichen Schäden und erklärst, welches Risiko die Maßnahme senkt und welches bleibt."
        }
    },
    {
        id:"SEC_10", version:"v01", position:34, kapitel:5, titel:"Webtracking und Bildrechte",
        niveau:"Anwendung", minuten:45, vorwissen:["SEC_04","SEC_05"], bezug:["Grundlage"],
        ziel:"Verfolge die Datenwege eines Webseitenaufrufs und trenne Tracking, Bildlizenz und Rechte abgebildeter Personen.",
        quelle:{paket:"M0105", aufgabe:"A9", seite:3},
        recht:[["TDDDG · § 25 zum Endgerät","https://www.gesetze-im-internet.de/ttdsg/__25.html"],
            ["DSGVO · Art. 5–7 und 13",dsgvoText],
            ["UrhG · § 19a zur öffentlichen Zugänglichmachung","https://www.gesetze-im-internet.de/urhg/__19a.html"],
            ["UrhG · § 31 zu Nutzungsrechten","https://www.gesetze-im-internet.de/urhg/__31.html"],
            ["KunstUrhG · § 22 zu Bildnissen","https://www.gesetze-im-internet.de/kunsturhg/__22.html"],
            ["KunstUrhG · § 23 zu Ausnahmen und Grenzen","https://www.gesetze-im-internet.de/kunsturhg/__23.html"]],
        themen:[["lf04","datenschutz"]], fragen:["SEC_10-Q1","SEC_10-Q2","SEC_10-Q3"],
        lektion:[
            "Liefert das Portal die Schriftdatei selbst aus, geht der Abruf an den Portalserver. Liegt die Schrift bei einem externen Anbieter, kontaktiert der Browser zusätzlich dessen Server. Dieser sieht etwa die IP-Adresse der Verbindung. Ein solcher Abruf allein belegt noch kein Tracking oder Cookie.",
            "Für das Speichern von Informationen auf dem Endgerät oder den Zugriff darauf verlangt § 25 TDDDG grundsätzlich eine Einwilligung. Ausnahmen betreffen die reine Nachrichtenübertragung und technisch unbedingt erforderliche Vorgänge für einen ausdrücklich gewünschten digitalen Dienst. Prüfe getrennt, auf welcher Grundlage personenbezogene Daten nach der DSGVO verarbeitet werden und wie darüber informiert wird.",
            "Teste optionale Dienste vor jeder Auswahl, nach Ablehnung, bei teilweiser Zustimmung und nach Widerruf. Der Widerruf muss so einfach sein wie die Einwilligung. Vergleiche die tatsächlichen Anfragen und Speicherzugriffe mit der Wahl. Wiederhole den Test nach Änderungen.",
            "Bei einem Teamfoto prüfst du, ob die Lizenz die Veröffentlichung im Web erlaubt. Kläre getrennt, ob du die erkennbaren Personen in diesem Kontext zeigen darfst. Prüfe Datenschutz, Persönlichkeitsrechte und, soweit anwendbar, die Regeln für Bildnisse und deren Ausnahmen. Eine Fotolizenz allein genügt dafür nicht."
        ],
        karte:{
            frage:"Woran erkennst du eine direkt eingebundene Ressource eines Drittanbieters?",
            antwort:"Im Netzwerkprotokoll siehst du einen eigenen Abruf an den Dienst des zusätzlichen Anbieters. Prüfe den tatsächlichen Betreiber und die übertragenen Informationen."
        },
        offen:{
            frage:"Ein Fotograf erlaubt die Veröffentlichung seines Fotos im Intranet. Darf das Bild damit auf die öffentliche Startseite?",
            antwort:"Das eingeräumte Nutzungsrecht deckt bislang nur das Intranet ab. Vor einer öffentlichen Veröffentlichung kläre ich die Lizenz für diesen Kanal und getrennt davon die Rechte und Rechtsgrundlage für die abgebildeten Personen."
        },
        praxis:{
            titel:"Das Portal im Netzwerktest", uebung:"tracking",
            frage:"Prüfe vier Bannerzustände. Skizziere danach die Wege einer lokalen und einer externen Schriftdatei. Benenne sichtbare Daten, offene Prüffragen und einen Test für das Teamfoto.",
            antwort:"Lokal fragt der Browser nur beim Portalserver an. Extern fragt er zusätzlich beim Schriftanbieter an, der die Verbindungs-IP erhält. Ich prüfe Zweck, Empfänger, Rechtsgrundlage, Informationen sowie mögliche Zugriffe auf das Endgerät.\n\nFür jeden Bannerzustand protokolliere ich neue Anfragen und Speicherzugriffe. Nach Widerruf darf hier keine weitere optionale Messung starten. Vor Freigabe des Teamfotos prüfe ich die Weblizenz, den vorgesehenen Personenkreis und die Zulässigkeit der Veröffentlichung für die erkennbaren Personen.",
            kriterium:"Du beschreibst zwei Datenwege, erkennst einen unerwünschten Abruf und klärst Bildlizenz und Personenrechte getrennt."
        }
    },
    {
        id:"SEC_11", version:"v01", position:35, kapitel:5, titel:"Datenpannen und NIS2",
        niveau:"Transfer", minuten:60, vorwissen:["SEC_07","SEC_09"], bezug:["AP2 · IT-Systeme"],
        ziel:"Schreibe einen internen Erstbericht und unterscheide die Meldewege nach DSGVO und deutschem BSI-Gesetz.",
        quelle:{paket:"M0105", aufgabe:"A10", seite:4},
        recht:[["DSGVO · Art. 4 Nr. 12, 33 und 34",dsgvoText],
            ["LfD Niedersachsen · Fragen zur Meldung von Datenpannen","https://www.lfd.niedersachsen.de/faq/faq-meldung-von-datenschutzverstossen-167312.html"],
            ["BSIG · § 28 zu betroffenen Einrichtungen","https://www.gesetze-im-internet.de/bsig_2025/__28.html"],
            ["BSIG · § 32 zu Meldungen und Fristen","https://www.gesetze-im-internet.de/bsig_2025/__32.html"]],
        themen:[["lf11b","security-incident"],["lf11b","logging"],["lf06","eskalation"]],
        referenzen:[["fachbegriffe","incident"]], fragen:["lf11bq019","SEC_11-Q1","SEC_11-Q2"],
        lektion:[
            "Ein falsch versandter Anhang kann personenbezogene Daten offenlegen. Auch Verlust, Veränderung, Vernichtung oder unbefugter Zugriff können eine Datenpanne sein. Begrenze den Schaden, sichere Belege geschützt und melde den Vorfall sofort intern. Ein Auftragsverarbeiter informiert den Verantwortlichen unverzüglich nach Bekanntwerden einer Verletzung.",
            "Der Verantwortliche dokumentiert jede Verletzung. Er meldet sie der zuständigen Datenschutzaufsicht unverzüglich und möglichst binnen 72 Stunden nach Bekanntwerden, außer wenn ein Risiko für die Rechte und Freiheiten natürlicher Personen voraussichtlich ausbleibt. Fehlende Angaben lassen sich schrittweise nachreichen. Eine verspätete Meldung ist zu begründen. Bei voraussichtlich hohem Risiko sind grundsätzlich auch die betroffenen Personen unverzüglich zu benachrichtigen. Prüfe die Ausnahmen in Art. 34.",
            "Für die deutsche Umsetzung der europäischen NIS2-Richtlinie im BSI-Gesetz (BSIG) prüfst du andere Voraussetzungen. Kläre unter anderem, ob eine besonders wichtige oder wichtige Einrichtung betroffen ist, ob ein erheblicher Sicherheitsvorfall vorliegt und ob Ausnahmen greifen. Eine falsch adressierte E-Mail allein beantwortet das nicht.",
            "Greift § 32 BSIG, erhält die gemeinsame Meldestelle von BSI und BBK unverzüglich eine frühe Erstmeldung (spätestens nach 24 Stunden) und eine ausführlichere Meldung (spätestens nach 72 Stunden). Beide Fristen laufen ab Kenntnis des erheblichen Sicherheitsvorfalls. Das BSI kann eine Zwischenmeldung anfordern.",
            "Beispiel ohne Zeitumstellung. Erfährt die meldepflichtige Einrichtung am Montag um 09:00 Uhr vom erheblichen Vorfall, liegen die beiden Höchstfristen am Dienstag und Donnerstag jeweils um 09:00 Uhr. Für die Abschlussmeldung zählt der tatsächliche Versand der zweiten Meldung. Spätestens einen Monat danach ist sie fällig. Dauert der Vorfall dann noch an, folgt zunächst eine Fortschrittsmeldung und nach abschließender Bearbeitung die Abschlussmeldung."
        ],
        karte:{
            frage:"Beweist ein nicht erreichbares Portal einen Datendiebstahl?",
            antwort:"Nein. Belegt ist zunächst der Ausfall. Kläre die Ursache und die Folgen, auch für die Verfügbarkeit personenbezogener Daten. Dokumentiere Anzeichen eines Datenabflusses getrennt von Vermutungen."
        },
        offen:{
            frage:"Warum darf der Helpdesk mit der internen Meldung nicht bis zum Ende der Ursachenanalyse warten?",
            antwort:"Die zuständigen Stellen müssen den Schaden begrenzen, Risiken bewerten und Fristen ab dem jeweils maßgeblichen Bekanntwerden prüfen können. Ich melde den gesicherten Stand sofort und kennzeichne offene Punkte mit Zuständigkeit und Folgetermin."
        },
        praxis:{
            titel:"Ein Anhang am falschen Ziel", uebung:"vorfall",
            frage:"Ordne die Beobachtungen ein. Entwirf dann einen internen Erstbericht zum Fehlversand mit Zeit, Dienst, Umfang, Maßnahmen, Belegen, zuständigen Stellen und nächstem Termin. Verwende nur die fiktiven Angaben.",
            antwort:"09:10 Uhr, Maildienst. Laut Versandprotokoll ging eine Liste mit Namen und Durchwahlen von 18 Beschäftigten an ein externes Postfach statt an die Personalstelle. Um 09:16 Uhr wurde der Fehler entdeckt. Öffnen und Weitergabe sind ungeklärt. Um 09:20 Uhr bat der Support um Löschung und Bestätigung. Das Protokoll liegt zugriffsbeschränkt vor.\n\nIch informiere sofort Einsatzleitung und Datenschutz über den internen Meldeweg, ohne die Liste erneut anzuhängen. Der Verantwortliche prüft das Risiko und die Pflichten nach DSGVO. Die Informationssicherheit klärt die Anwendbarkeit des BSIG und die Erheblichkeit getrennt. Um 10:00 Uhr meldet der Support den Stand der Rückfrage und die Personalstelle bestätigt den Datenumfang.",
            kriterium:"Du hältst Zeiten und Tatsachen fest, markierst ungeklärte Folgen und weist beiden Prüfwegen sowie der Rückfrage klare Zuständigkeiten zu."
        }
    }
];

const datenschutzFragen = [
    {
        id: "SEC_07-Q1", modul: "SEC_07",
        frage: "Welcher Eintrag im VVT erfasst beide Zwecke des personenbezogenen Tickets ohne zusätzliche Auswertung?",
        beispiel: {
            titel: "Helpdesk · Verzeichnis von Verarbeitungstätigkeiten",
            felder: [
                ["Ticket", "Mit Geräte-ID und Fehlerbild sucht die Technik die Ursache für den Druckausfall. Über die gespeicherte Kontaktadresse kommt nach dem Testdruck eine Abschlussmeldung."],
                ["Monatsbericht", "Für die Ersatzplanung zählt ein separater Gerätezähler die Ausfälle je Modell. Der Bericht greift ausschließlich auf diese Zähler zu."]
            ]
        },
        richtig: "Druckstörungen beheben und die meldende Person benachrichtigen.",
        falsch: [
            "Druckstörungen beheben und Ersatzbedarf je Modell ermitteln.",
            "Die meldende Person informieren und Ausfälle je Modell auswerten.",
            "Druckstörungen beheben und die Zufriedenheit im Anschluss erfragen."
        ],
        hinweis: "Im Verzeichnis nach Art. 30 DSGVO beschreibst du, wofür die Organisation die Daten verarbeitet. Fehlerbild und Geräte-ID dienen der Störungsbehebung, die Kontaktadresse der Rückmeldung. Die Ersatzplanung nutzt eigene Zähler. Eine Abschlussmeldung ist keine Befragung."
    },
    {
        id: "SEC_07-Q2", modul: "SEC_07",
        frage: "Wie sind die Rollen bei der Speicherung dieser Tickets verteilt?",
        beispiel: {
            titel: "Supportportal · Auftrag an ein Rechenzentrum",
            felder: [
                ["Schulträger", "Er bestimmt den Zweck, die Datenfelder, die Zugriffsgruppen und die Löschfristen."],
                ["Rechenzentrum", "Es speichert die Tickets ausschließlich nach dokumentierter Weisung. Es wählt die geeigneten Server selbst aus und nutzt keine Ticketdaten für eigene Zwecke."]
            ]
        },
        richtig: "Schulträger verantwortlich, Rechenzentrum als Auftragsverarbeiter.",
        falsch: [
            "Rechenzentrum verantwortlich, Schulträger als Auftragsverarbeiter.",
            "Beide gemeinsam verantwortlich für die Speicherung der Tickets.",
            "Beide jeweils eigenständig verantwortlich für die Ticketspeicherung."
        ],
        hinweis: "Der Schulträger legt Zweck und wesentliche Mittel fest. Die Wahl der Server ist hier eine technische Ausführungsfrage. Das Rechenzentrum verarbeitet die Daten im Auftrag. Für diese Verarbeitung ist eine verbindliche Regelung nach Art. 28 DSGVO erforderlich."
    },
    {
        id: "SEC_08-Q1", modul: "SEC_08",
        frage: "Welche Konten dürfen nach dem Abgleich wieder für die Anmeldung freigegeben werden?",
        beispiel: {
            titel: "Wiederherstellung · Stand in der Sicherung vom Montag",
            felder: [
                ["Montag", "Die Konten A, B und C sind aktiv."],
                ["Dienstag", "Konto A wird wirksam gelöscht. Konto B wird vorübergehend gesperrt."],
                ["Mittwoch", "Die Sperre für B wird nach Prüfung aufgehoben. C wird gesperrt."],
                ["Donnerstag", "Nach einem Ausfall wird die Sicherung vom Montag eingespielt. Das geprüfte Änderungsprotokoll ist vollständig und separat verfügbar."]
            ]
        },
        richtig: "Nur Konto B freigeben.",
        falsch: [
            "Nur Konto C freigeben.",
            "Konto A und B freigeben.",
            "Konto B und C freigeben."
        ],
        hinweis: "Spiele die Änderungen in ihrer zeitlichen Reihenfolge nach. Die Löschung von A muss wieder wirksam sein. B ist nach der aufgehobenen Sperre aktiv, C bleibt gesperrt. Prüfe vor dem Produktivstart sowohl die Konten als auch die tatsächliche Anmeldung."
    },
    {
        id: "SEC_08-Q2", modul: "SEC_08",
        frage: "Welche Nachricht darf nach dem Widerspruch noch versandt werden?",
        beispiel: {
            titel: "Versandliste · Offener Reparaturauftrag",
            felder: [
                ["Erklärung", "Die Kundin widerspricht jeder Nutzung ihrer Daten für Direktwerbung. Der Reparaturauftrag läuft weiter."],
                ["Abwicklung", "Die vereinbarte Abholbenachrichtigung ist für die Vertragsabwicklung erforderlich und hat eine eigene Rechtsgrundlage. Weitere Angebote sind dafür nicht erforderlich."]
            ]
        },
        richtig: "Die Abholnachricht mit Termin, Vorgangsnummer und Abholort.",
        falsch: [
            "Die Abholnachricht mit einem Rabatt für die nächste Reparatur.",
            "Die Abholnachricht mit einem Angebot für eine Garantieverlängerung.",
            "Ein eigenes Zubehörangebot passend zum reparierten Gerät."
        ],
        hinweis: "Der Widerspruch beendet die Verwendung für Direktwerbung nach Art. 21 Abs. 2 und 3 DSGVO. Eine erforderliche Abholnachricht mit eigener Rechtsgrundlage bleibt möglich. Auch ein Rabatt im selben Schreiben wäre ein Werbezusatz."
    },
    {
        id: "SEC_09-Q1", modul: "SEC_09",
        frage: "Welche mögliche Folge für einen Monteur ergibt sich aus der beschriebenen Auswertung?",
        beispiel: {
            titel: "Datenschutz-Folgenabschätzung · Ortung im Außendienst",
            felder: [
                ["Bericht", "Die Teamleitung erhält pro Einsatz nur den Namen des Monteurs und die gesamte Standzeit des Fahrzeugs beim Kunden. Sie hat keinen Zugriff auf die übrigen Ortungsdaten."],
                ["Einsatz", "Das Fahrzeug steht 95 Minuten vor der Schule. Der Monteur arbeitet davon 80 Minuten im Serverraum und macht 15 Minuten Pause."],
                ["Prüfrahmen", "Betrachte nur Fehlschlüsse der Teamleitung aus diesem Bericht ohne weitere Datenquellen."]
            ]
        },
        richtig: "Ein Monteur erhält wegen einer vermeintlich zu langen Arbeitspause vor Ort eine Abmahnung.",
        falsch: [
            "Ein Monteur erhält wegen einer vermeintlich überhöhten Fahrgeschwindigkeit eine Abmahnung.",
            "Ein Monteur erhält wegen eines vermeintlichen Umwegs auf der Anfahrt eine Abmahnung.",
            "Ein Monteur erhält wegen einer vermeintlich verspäteten Ankunft beim Kunden eine Abmahnung."
        ],
        hinweis: "Die Teamleitung könnte die 95 Minuten fälschlich komplett als Pause werten. Tatsächlich hat der Monteur 80 Minuten davon gearbeitet. Eine ungerechtfertigte Abmahnung wäre ein persönlicher Schaden. Geschwindigkeit, Fahrweg und Ankunftszeit enthält der Bericht nicht."
    },
    {
        id: "SEC_09-Q2", modul: "SEC_09",
        frage: "Für welche Variante ist nach der Prüfung eine vorherige Konsultation nach Art. 36 DSGVO erforderlich?",
        beispiel: {
            titel: "Außendienst · Zwei Varianten der Standortanzeige",
            felder: [
                ["Pilot A", "Nur die aktuelle Position ist sichtbar. Laut abgeschlossener Datenschutz-Folgenabschätzung bleibt kein hohes Risiko."],
                ["Pilot B", "Fahrverläufe bleiben abrufbar. Die Prüfung aller umsetzbaren Abhilfen und Alternativen ist abgeschlossen. Trotz der Maßnahmen bleibt ein hohes Risiko für Beschäftigte."],
                ["Planung", "Beide Varianten sind für echte Daten geplant. Der interne Datenschutzbeauftragte hat bereits beraten. Zusätzliche nationale Konsultationspflichten sind nicht Gegenstand des Falls."]
            ]
        },
        richtig: "Nur bei Pilot B ist die Aufsichtsbehörde zu konsultieren.",
        falsch: [
            "Bei beiden Varianten ist die Aufsichtsbehörde zu konsultieren.",
            "Nur bei Pilot A ist die Aufsichtsbehörde zu konsultieren.",
            "Für beide Varianten genügt die interne Datenschutzberatung."
        ],
        hinweis: "Bei Pilot B bleibt trotz der vorgesehenen Schutzmaßnahmen ein hohes Risiko. Art. 36 DSGVO verlangt dann die vorherige Konsultation der zuständigen Aufsichtsbehörde. Die interne Beratung ersetzt sie nicht. Andere Beteiligungspflichten sind gesondert zu prüfen."
    },
    {
        id: "SEC_10-Q1", modul: "SEC_10",
        frage: "Welche Feststellung ist durch den Vergleich der beiden Aufrufe belegt?",
        beispiel: {
            titel: "Portaltest · Gleiche Schrift, andere Quelle",
            felder: [
                ["Version A", "Der Browser lädt die Schrift direkt von fonts.anbieter.example. Der Server gehört einem externen Anbieter."],
                ["Version B", "Der Browser lädt dieselbe Datei von portal.schule.example. In beiden Tests ist der Browsercache leer."],
                ["Prüfgrenze", "Erfasst wurden nur die Ziele der Schriftanfrage. Cookie-Speicher und weitere Ressourcen wurden nicht geprüft."]
            ]
        },
        richtig: "In Version B entfällt bei diesem Schriftabruf der direkte Kontakt zum Anbieter.",
        falsch: [
            "In Version A wird beim Schriftabruf ein wiedererkennbares Werbeprofil angelegt.",
            "In Version B entfallen auch bei den übrigen Ressourcen alle externen Anfragen.",
            "In Version A wird für den Schriftabruf ein Statistik-Cookie im Browser gespeichert."
        ],
        hinweis: "Die Zieladresse belegt, welchen Server der Browser für die Schrift kontaktiert. Die lokale Datei beseitigt diesen einen externen Abruf. Für Cookies, Profile oder andere Ressourcen fehlen hier die Messdaten."
    },
    {
        id: "SEC_10-Q2", modul: "SEC_10",
        frage: "In welchen Testläufen wird die vorgegebene Auswahl verletzt?",
        beispiel: {
            titel: "Einwilligungstest · Drei Seitenaufrufe",
            felder: [
                ["Regel", "Statistik und Werbung erfordern jeweils eine eigene Einwilligung. Geprüft werden ausschließlich neue Cookie-Schreibvorgänge nach der jeweiligen Entscheidung."],
                ["A", "Beide Zwecke abgelehnt. Kein optionales Cookie wird geschrieben."],
                ["B", "Nur Statistik erlaubt. Statistik und Werbung schreiben je ein Cookie."],
                ["C", "Die Statistik-Einwilligung ist widerrufen, Werbung bleibt abgelehnt. Statistik schreibt erneut ein Cookie."]
            ]
        },
        richtig: "In den Läufen B und C.",
        falsch: [
            "Nur im Testlauf B.",
            "Nur im Testlauf C.",
            "In den Läufen A und B."
        ],
        hinweis: "A setzt die Ablehnung um. In B fehlt die Einwilligung für Werbung. In C fehlt nach dem Widerruf auch die Erlaubnis für den neuen Statistikzugriff. Die Einwilligungspflicht beider Cookies ist hier vorgegeben. § 25 TDDDG kennt auch Ausnahmen."
    },
    {
        id: "SEC_10-Q3", modul: "SEC_10",
        frage: "Welches Foto ist nach den vorliegenden Nachweisen für die öffentliche Website freigegeben?",
        beispiel: {
            titel: "Teamseite · Prüfung der Bildrechte",
            felder: [
                ["Vorgabe", "Erforderlich sind das Nutzungsrecht am Foto und wirksame Einwilligungen aller erkennbaren Personen für den öffentlichen Auftritt. Andere Rechtsgrundlagen oder Ausnahmen greifen im Fall nicht."],
                ["Nutzungsrechte", "Für die Website sind die Fotos A, B und D lizenziert. Die Lizenz für Foto C gilt nur intern."],
                ["Einwilligungen", "Bei B und C haben alle Abgebildeten für die Website eingewilligt. Bei A gilt die Zustimmung nur intern. Bei D fehlt eine Zustimmung."]
            ]
        },
        richtig: "Foto B ist freigegeben.",
        falsch: [
            "Foto A ist freigegeben.",
            "Foto C ist freigegeben.",
            "Foto D ist freigegeben."
        ],
        hinweis: "Nur bei B decken beide Nachweise die öffentliche Website ab. Bei C fehlen die Nutzungsrechte für diesen Kanal. Bei A und D reichen die Einwilligungen im vorgegebenen Fall nicht aus. Prüfe Werk und abgebildete Personen getrennt."
    },
    {
        id: "SEC_11-Q1", modul: "SEC_11",
        frage: "Welche Pflichten folgen für den Verantwortlichen aus der vorgegebenen Risikobewertung?",
        beispiel: {
            titel: "Fehlversand · Datenschutzverletzung",
            felder: [
                ["Befund", "Eine Datei mit personenbezogenen Daten ging an ein fremdes Postfach. Der Verantwortliche hat die Verletzung festgestellt."],
                ["Bewertung", "Für betroffene Personen besteht voraussichtlich ein Risiko, das ausdrücklich unterhalb der Schwelle zum hohen Risiko liegt."],
                ["Auftrag", "Prüfe nur Dokumentation, Meldung an die Aufsichtsbehörde und Benachrichtigung der Betroffenen nach Art. 33 und 34 DSGVO."]
            ]
        },
        richtig: "Dokumentieren und die Aufsichtsbehörde informieren.",
        falsch: [
            "Dokumentieren und die betroffenen Personen benachrichtigen.",
            "Dokumentieren, Aufsicht und Betroffene informieren.",
            "Dokumentieren und von beiden Mitteilungen absehen."
        ],
        hinweis: "Die Verletzung ist zu dokumentieren. Wegen des Risikos ist die Aufsicht unverzüglich und möglichst binnen 72 Stunden nach Bekanntwerden zu informieren. Art. 34 DSGVO setzt für die Benachrichtigung der Betroffenen ein voraussichtlich hohes Risiko voraus. Diese Schwelle ist hier nicht erreicht."
    },
    {
        id: "SEC_11-Q2", modul: "SEC_11",
        frage: "Wann enden die beiden Höchstfristen für die frühe Erstmeldung und die anschließende Meldung?",
        beispiel: {
            titel: "Vorfallschronik · § 32 Abs. 1 Nr. 1 und 2 BSIG",
            felder: [
                ["Annahme", "Im Fall gelten die regulären Fristen von 24 und 72 Stunden. Beide Meldungen müssen unverzüglich erfolgen. Es gibt keine Zeitumstellung."],
                ["Montag 08:15 Uhr", "Erste technische Auffälligkeit, noch keine Kenntnis eines erheblichen Sicherheitsvorfalls."],
                ["Montag 10:30 Uhr", "Die Einrichtung erlangt Kenntnis vom erheblichen Sicherheitsvorfall."],
                ["Montag 12:00 Uhr", "Die frühe Erstmeldung geht ein. Gesucht sind die gesetzlichen Höchstfristen, unabhängig vom tatsächlichen Versand."]
            ]
        },
        richtig: "Dienstag 10:30 Uhr und Donnerstag 10:30 Uhr.",
        falsch: [
            "Dienstag 08:15 Uhr und Donnerstag 08:15 Uhr.",
            "Dienstag 10:30 Uhr und Donnerstag 12:00 Uhr.",
            "Dienstag 10:30 Uhr und Freitag 10:30 Uhr."
        ],
        hinweis: "Beide Fristen laufen ab Kenntnis am Montag um 10:30 Uhr. Nach 24 Stunden ist Dienstag, nach 72 Stunden Donnerstag, jeweils um 10:30 Uhr. Der Versand der ersten Meldung startet keine neue Frist. Die Höchstfristen sind keine Wartezeiten."
    }
];
