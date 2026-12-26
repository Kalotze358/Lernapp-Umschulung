// Gemeinsame Formulare aus betriebsuebungen.js. Alle protokollierten Abrufe sind fiktiv.
function datenschutzUebungen(uebung) {
    const feld = id => document.getElementById(id);
    const kategorien = {
        zweck:"Zweck", gruppe:"Personengruppe", daten:"Datenarten", verantwortlich:"Verantwortlicher",
        auftrag:"Auftragsverarbeiter", schutz:"Schutzmaßnahme", offen:"Offene Frage"
    };
    uebung("vvt",[
        ["bearbeitung","Druckerstörung beheben und Rückmeldung geben",kategorien],
        ["betrieb","Betrieb, der über die Verarbeitung entscheidet",kategorien],
        ["personen","Meldende Beschäftigte",kategorien],
        ["angaben","Dienstliche Adresse und Gerätekennung",kategorien],
        ["hoster","Weisungsgebundener Hoster",kategorien],
        ["rechte","Zugriff auf das Supportteam begrenzen",kategorien],
        ["frist","Wie lange bleiben geschlossene Tickets erhalten?",kategorien]
    ],() => ({
        soll:["zweck","verantwortlich","gruppe","daten","auftrag","schutz","offen"],
        tipps:[
            "Welche Angabe erklärt, wozu das Ticket existiert?",
            "Wer entscheidet über Zweck und wesentliche Mittel?",
            "Wessen Daten werden verarbeitet?",
            "Hier geht es um die Angaben im Ticket.",
            "Der Hoster verarbeitet die Tickets im Auftrag des Betriebs.",
            "Die Beschränkung soll vor unbefugter Einsicht schützen.",
            "Der Fachbereich muss die Frist noch klären."
        ],
        erfolg:"Der Entwurf trennt Zweck, Rollen und Schutz. Ergänze im Text die Empfänger und kläre die Frist, ohne eine Dauer zu erfinden."
    }));

    const abgleich = {entfernen:"Kontakt löschen",sperren:"Werbung sperren",behalten:"Unverändert lassen"};
    uebung("loeschung",[
        ["k17","K-17 · Der Testkontakt wurde vollständig und rechtmäßig gelöscht.",abgleich],
        ["k24","K-24 · Werbewiderspruch, die Adresse wird für eine offene Bestellung benötigt.",abgleich],
        ["k31","K-31 · Die Werbeeinwilligung gilt weiter. Alle übrigen Voraussetzungen sind erfüllt.",abgleich],
        ["freigabe","Wie prüfst du das Ergebnis vor der Freigabe?",{versand:"Testmail an alle",export:"Exportvorschau",anzahl:"Nur Anzahl prüfen"}]
    ],() => ({
        soll:["entfernen","sperren","behalten","export"],
        tipps:[
            "Stelle den gültigen Löschstand von Dienstag wieder her.",
            "Beende die Werbenutzung und erhalte die nötigen Bestelldaten.",
            "Nutze diesen unveränderten Kontakt als Positivkontrolle.",
            "Prüfe die konkreten Kennungen ohne echten Versand. Die Anzahl kann trotz falscher Auswahl stimmen."
        ],
        erfolg:"Im Werbeexport darf nur K-31 erscheinen. K-24 bleibt für die offene Bestellung verfügbar."
    }));

    const folgen = {person:"Personenrisiko",betrieb:"Betriebsrisiko"};
    uebung("risiko",[
        ["kosten","Zusätzliche Fahrtkosten bei Ausfall der Disposition",folgen],
        ["kontrolle","Ungerechtfertigte Abmahnung wegen einer vermuteten Pause",folgen],
        ["verlauf","Lässt sich die Route der letzten Woche aus den gespeicherten Meldungen rekonstruieren?",
            {ja:"Weitgehend",nein:"Nein"}],
        ["massnahme","Welche Verbesserung passt zum aktuellen Entwurf?",
            {gebiet:"Verlauf vermeiden",pruefen:"Löschung testen",kopie:"Mehr Kopien"}],
        ["rest","Was folgt, falls die DSFA trotz Maßnahmen ein hohes Restrisiko ergibt?",
            {start:"Sofort starten",aufsicht:"Aufsicht fragen",bericht:"Nur ablegen"}]
    ],id => {
        const verlauf = id === "verlauf";
        feld("risiko-szenario").textContent = verlauf
            ? "Alle Teamleitungen sehen die genauen Standorte im Minutentakt für 90 Tage. Zur Einsatzplanung genügt das aktuelle Gebiet."
            : "Nur die Disposition sieht das zuletzt gemeldete Gebiet. Nach jeder Zuteilung wird die Angabe gelöscht. Es gibt keinen Verlauf.";
        return {
            soll:["betrieb","person",verlauf ? "ja" : "nein",verlauf ? "gebiet" : "pruefen","aufsicht"],
            tipps:[
                "Wessen Kosten steigen bei den zusätzlichen Fahrten?",
                "Eine Abmahnung trifft die beschäftigte Person unmittelbar.",
                verlauf ? "Es gibt minutengenaue Messungen für 90 Tage." : "Eine einzelne Gebietsmeldung enthält keine früheren Routen.",
                verlauf ? "Für die Disposition genügt das aktuelle Gebiet." : "Der Verlauf entfällt bereits. Prüfe, ob die letzte Meldung wirklich verschwindet.",
                "Art. 36 DSGVO verlangt in diesem Fall eine vorherige Konsultation."
            ],
            erfolg:verlauf ? "Vergleiche nun Entwurf B. Welche der Risiken bleiben bestehen?" :
                "Auch das aktuelle Gebiet kann weitergegeben werden. Begründe im Text, wie wahrscheinlich das ist und wie schwer die Folge wäre."
        };
    });

    const erlaubnis = {ja:"Ja",nein:"Nein"};
    // Beobachteter Abruf und erlaubter Abruf sind bewusst getrennt.
    const protokolle = {
        vor:      {statistik:true,  werbung:false, befund:"stat", grund:"Schon vor der Auswahl beginnt die Statistik. Sie muss zunächst blockiert bleiben."},
        nein:     {statistik:false, werbung:false, befund:"ok", grund:"Nach der Ablehnung bleibt es bei der lokalen Seite und ihrer Schrift."},
        stat:     {statistik:true,  werbung:true,  befund:"werbung", grund:"Die Zustimmung zur Statistik erlaubt keinen zusätzlichen Werbeabruf."},
        widerruf: {statistik:true,  werbung:false, befund:"stat", grund:"Der Widerruf hat die Statistik nicht gestoppt. Prüfe die Sperre auch nach erneutem Laden."}
    };
    uebung("tracking",[
        ["schrift","Erzeugt die Schrift einen Abruf bei einem Drittanbieter?",erlaubnis],
        ["stat","Darf hier eine neue Statistikmessung starten?",erlaubnis],
        ["befund","Welcher optionale Abruf widerspricht der Auswahl?",
            {stat:"Statistik",werbung:"Werbung",ok:"Keiner"}]
    ],id => {
        const protokoll = protokolle[id];
        for (const dienst of ["statistik","werbung"]) {
            feld("tracking-"+dienst).textContent = protokoll[dienst] ? "Abruf + Cookie" : "Kein Abruf";
        }
        return {
            soll:["nein",id === "stat" ? "ja" : "nein",protokoll.befund],
            tipps:["Die Schrift kommt vom Portalserver.",
                "Nur bei aktiver Zustimmung zur Statistik darf die Messung beginnen.",protokoll.grund],
            erfolg:protokoll.grund
        };
    });

    const einordnung = {belegt:"Belegt",offen:"Ungeklärt",geplant:"Geplant"};
    uebung("vorfall",[
        ["ziel","Die Liste ging an das falsche Postfach.",einordnung],
        ["weitergabe","Der Anhang wurde weitergeleitet.",einordnung],
        ["geloescht","Der Empfänger hat die Liste gelöscht.",einordnung],
        ["update","Rückmeldung des Supports um 10:00 Uhr",einordnung],
        ["intern","Wann informierst du Einsatzleitung und Datenschutz?",
            {sofort:"Sofort",termin:"Um 10:00 Uhr",antwort:"Nach Antwort"}],
        ["pflicht","Wie gehst du mit den Meldepflichten nach DSGVO und BSIG um?",
            {beide:"Getrennt prüfen",automatik:"Beides melden",keine:"Keine Prüfung"}]
    ],() => ({
        soll:["belegt","offen","offen","geplant","sofort","beide"],
        tipps:[
            "Das Protokoll bestätigt die Zustellung.",
            "Eine Zustellung sagt noch nichts über eine Weitergabe aus.",
            "Eine Löschbitte ist keine Bestätigung.",
            "Es gibt einen Termin, aber noch keinen Bericht.",
            "Fehlende Details können nachgereicht werden. Warte nicht auf die Antwort.",
            "Prüfe die Risiken für Menschen und getrennt davon den Anwendungsbereich und die Erheblichkeit nach BSIG."
        ],
        erfolg:"Die Erstmeldung kann intern weitergegeben werden. Benenne im Text, wer die offenen Punkte bis 10:00 Uhr klärt."
    }));
}
