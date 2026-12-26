// Technischer Teil von Kapitel 5. Alle Konten, Adressen und Messwerte sind fiktiv.
const betriebsModule = [
    {
        id:"NET_07", version:"v01", position:28, kapitel:5, titel:"Netzwerkbetriebssysteme",
        niveau:"Anwendung", minuten:45, vorwissen:["NET_05","SEC_01"],
        bezug:["AP2 · IT-Systeme","AP2 · Netzwerke"],
        ziel:"Ordne Serverrollen zu und erkläre, wie aus einer Anmeldung der Zugriff auf eine Freigabe wird.",
        quelle:{paket:"M2343", aufgabe:"A3", seite:1},
        themen:[["lf10b","server-grundlagen"],["lf10b","verzeichnisdienste"],["lf10b","active-directory"],
            ["lf10b","benutzer-gruppen"],["lf10b","berechtigungen-server"]],
        referenzen:[["abkuerzungen","ad"]], fragen:["lf10bq007","NET_07-Q1","lf10bq026"],
        lektion:[
            "Im Schulnetz nutzen 20 PCs dasselbe Geräteinventar. Statt jedes Konto an jedem PC zu pflegen, verwaltet die IT Konten, Computer und Gruppen zentral im Verzeichnisdienst Active Directory Domain Services (AD DS). Ein Dateiserver stellt den gemeinsamen Ordner bereit. Eine Rolle bezeichnet eine Aufgabe. Mehrere Rollen können auf demselben Server laufen.",
            "DNS hilft dem Client, den Dateiserver und über Diensteinträge auch einen Domänencontroller zu finden. Über LDAP können Anwendungen Verzeichnisobjekte abfragen. Kerberos verwendet Tickets, um die Identität gegenüber Diensten nachzuweisen. Das sind unterschiedliche Aufgaben.",
            "Nach der Anmeldung prüft der Dateiserver, was die angemeldete Person tun darf. Rechte vergibst du passend zur Aufgabe über Sicherheitsgruppen. Beim Netzwerkzugriff müssen sowohl die Freigabe als auch das Dateisystem die gewünschte Aktion zulassen. Plane dafür einen erlaubten und einen bewusst nicht erlaubten Zugriff."
        ],
        karte:{
            frage:"Was unterscheidet Authentifizierung und Autorisierung?",
            antwort:"Die Authentifizierung klärt, wer sich anmeldet. Die Autorisierung entscheidet, was dieses Konto mit einer Ressource tun darf. Eine erfolgreiche Anmeldung allein gewährt kein Schreibrecht."
        },
        offen:{
            frage:"Der Support soll das Inventar auf 20 PCs lesen können. Wie änderst du die Zuständigkeit beim Teamwechsel einer Person?",
            antwort:"Ich weise die Leserechte einer zentralen Sicherheitsgruppe zu. Beim Wechsel prüfe ich die bisherigen Mitgliedschaften, entferne entfallene Rechte und ordne das Konto der passenden Gruppe zu. Nach erneuter Anmeldung prüfe ich den Zugriff mit dem betroffenen Konto."
        },
        praxis:{
            titel:"Vom Schul-PC zur Inventarliste", uebung:"serverrollen",
            frage:"Ordne den fünf Aufgaben den passenden Dienst oder das passende Protokoll zu. Skizziere danach, wie Support und Inventarverwaltung auf dieselbe Datei zugreifen. Beschreibe für DNS, Verzeichnisdienst und Dateiserver jeweils eine mögliche Ausfallwirkung.",
            antwort:"DNS liefert die Adresse von dateien.schule.example und hilft bei der Dienstsuche. Bei einem DNS-Fehler kann der Client den Server womöglich nicht per Namen finden. AD DS hält die Konten und Gruppen. Fehlt ein erreichbarer Domänencontroller, kann eine neue Domänenanmeldung scheitern. LDAP ermöglicht die Verzeichnisabfrage, Kerberos dient der Authentifizierung.\n\nDer Dateiserver stellt die Freigabe bereit. Fällt sein Dateidienst aus, kann die Anmeldung trotzdem gelingen. Die Gruppe Support darf lesen. Die Gruppe Inventar darf zusätzlich schreiben. Ich prüfe beide Konten getrennt.",
            kriterium:"Du kannst eine Störung der Namensauflösung, der Anmeldung oder des Dateizugriffs unterscheiden und die beiden Gruppen begründen."
        }
    },
    {
        id:"SEC_02", version:"v01", position:29, kapitel:5, titel:"Backup und Restore",
        niveau:"Transfer", minuten:60, vorwissen:["NET_07","REC_01"], bezug:["AP2 · IT-Systeme"],
        ziel:"Berechne den möglichen Datenverlust und die Wiederanlaufzeit. Belege mit einem Test, dass die Daten wieder nutzbar sind.",
        quelle:{paket:"M2352", aufgabe:"A10", seite:4},
        themen:[["lf04","datensicherung"],["lf10b","backup-server"],["lf11b","backup-wiederherstellung"]],
        referenzen:[["fachbegriffe","backup"],["fachbegriffe","restore"]],
        fragen:["lf10bq018","SEC_02-Q1","lf10bq034"],
        lektion:[
            "Ein Backup ist eine Sicherungskopie. Ein Restore stellt Daten daraus wieder her. Berücksichtige neben Dateien auch nötige Konfigurationen, Berechtigungen und die für eine Wiederherstellung benötigten Schlüssel. Eine getrennte, geschützte Kopie hilft, wenn das Original verloren geht.",
            "Das Recovery Point Objective (RPO) begrenzt den tolerierten Datenverlust als Zeitspanne. Rechne vom Ausfall zurück zum letzten tatsächlich wiederherstellbaren Datenstand. Das Recovery Time Objective (RTO) begrenzt die Zeit bis zur vereinbarten Betriebsbereitschaft. Rechne vom Ausfall vorwärts, bis die vereinbarte Funktion wieder verfügbar ist.",
            "Lege vorher fest, welche Datei welchen Inhalt haben soll. Prüfe den Sicherungsstand und alle benötigten Teile der Sicherung. Stelle die Daten in einer getrennten Testumgebung wieder her. Vergleiche Inhalt und Rechte, öffne die Datei in der Anwendung und dokumentiere die Zeiten. Eine Erfolgsmeldung des Sicherungsjobs allein belegt das Ergebnis noch nicht."
        ],
        karte:{
            frage:"Welche Frage beantwortet das RPO und welche das RTO?",
            antwort:"RPO – Wie weit darf der nutzbare Datenstand beim Ausfall zurückliegen? RTO – Wie lange darf es bis zur Wiederaufnahme des vereinbarten Betriebs dauern?"
        },
        offen:{
            frage:"Letzter nutzbarer Datenstand um 09:00 Uhr, Ausfall um 14:00 Uhr. Ist ein RPO von vier Stunden eingehalten, wenn der Dienst bereits nach 20 Minuten wieder läuft?",
            antwort:"Nein. Der Datenstand ist fünf Stunden alt und überschreitet das RPO um eine Stunde. Die kurze Wiederanlaufzeit ändert daran nichts."
        },
        praxis:{
            titel:"Wiederanlauf der Schulverwaltung", uebung:"restore",
            frage:"Prüfe die drei Protokolle an der Zeitachse. Entwirf dann einen isolierten Test für die Datei inventar.csv. Sie soll die Zeile PC-17,Raum 2 enthalten. Nenne Testziel, Prüfschritte, erwartete Rechte und die gemessenen Zeiten eines Versuchs.",
            antwort:"1. Den benötigten Datenstand und die vollständige Sicherungskette auswählen.\n2. Einen isolierten Testordner, das Testkonto und gegebenenfalls benötigte Schlüssel vorbereiten.\n3. Die Datei dort wiederherstellen und das Original unverändert lassen.\n4. Die Zeile PC-17,Raum 2 vergleichen. Support darf lesen, Inventar darf auch schreiben.\n5. Den Import in die Testanwendung prüfen und protokollieren, wann der Dienst wieder nutzbar war.\n\nIm ersten Versuch liegen zwischen 09:00 und 14:00 Uhr 300 Minuten. Bis 14:45 Uhr vergehen 45 Minuten. Das RPO ist überschritten, das RTO eingehalten.",
            kriterium:"Dein Protokoll trennt Datenstand und Betriebsbereitschaft. Eine unabhängige Person erkennt daran auch, ob Inhalt, Rechte und Anwendung geprüft wurden."
        }
    },
    {
        id:"SEC_03", version:"v01", position:30, kapitel:5, titel:"Kryptografie und TLS",
        niveau:"Anwendung", minuten:45, vorwissen:["NET_05","SEC_01"], bezug:["AP2 · IT-Systeme","AP2 · Netzwerke"],
        ziel:"Prüfe an fiktiven HTTPS-Aufrufen, ob das Zertifikat zum Schulportal passt, und erkläre den Schutz der Übertragung.",
        quelle:{paket:"M2353", aufgabe:"A9", seite:3},
        themen:[["lf11b","verschluesselung"],["lf11b","zertifikate-pki"]],
        referenzen:[["abkuerzungen","https"]], fragen:["lf11bq013","lf11bq014","SEC_03-Q1"],
        lektion:[
            "Bei HTTPS schützt Transport Layer Security (TLS) die Verbindung zwischen Browser und Webserver. Wir betrachten einen vollständigen TLS-1.3-Verbindungsaufbau mit Serverzertifikat. Beide Seiten stimmen die Verbindungsparameter ab und leiten aus gemeinsamem Schlüsselmaterial die benötigten Schlüssel ab.",
            "Das Zertifikat verbindet die angegebene Identität mit einem öffentlichen Schlüssel. Der Browser vergleicht den aufgerufenen Namen mit den DNS-Einträgen im Feld Subject Alternative Name (SAN). Er prüft außerdem den Gültigkeitszeitraum und den Zertifizierungspfad bis zu einem Vertrauensanker. Ein Platzhalter wie *.schule.example deckt hier genau eine zusätzliche Namensebene ab.",
            "Der Server weist im Handshake nach, dass er den passenden privaten Schlüssel besitzt. Beide Seiten prüfen den bisherigen Verbindungsaufbau. Mit den abgeleiteten Verkehrsschlüsseln schützen sie die Nutzdaten symmetrisch vor Mitlesen und unbemerkten Änderungen. Auch eine technisch korrekte HTTPS-Verbindung sagt nichts darüber aus, ob der Inhalt der Website seriös ist."
        ],
        karte:{
            frage:"Welche Aufgabe hat ein Serverzertifikat bei HTTPS?",
            antwort:"Es ordnet einer Identität einen öffentlichen Schlüssel zu. Der Client muss die Identität für den gewünschten Dienst prüfen. Der Server erbringt im Handshake den zugehörigen Schlüsselnachweis."
        },
        offen:{
            frage:"Du öffnest dateien.schule.example. Im gültigen Zertifikat steht nur portal.schule.example. Die Kette ist vertrauenswürdig. Darfst du die Namensprüfung als erfolgreich bewerten?",
            antwort:"Nein. Der angeforderte Name ist nicht abgedeckt. Ich breche den Aufruf ab und lasse Adresse und Zertifikatszuordnung prüfen. Bis zur Klärung gebe ich keine Anmeldedaten ein."
        },
        praxis:{
            titel:"Zertifikate für das Schulportal beurteilen", uebung:"zertifikat",
            frage:"Prüfe die vier Beispiele. Trenne Zielname, Zeitraum und Vertrauenskette. Beschreibe anschließend den vollständigen Verbindungsaufbau in eigenen Worten. Was kannst du aus einer erfolgreichen Prüfung über den Inhalt der Seite ableiten?",
            antwort:"Der Browser fordert das Ziel an und handelt mit dem Server die TLS-Parameter aus. Beide Seiten leiten Schlüssel für die Verbindung ab. Der Browser prüft den Servernachweis einschließlich Zielname, Zertifizierungspfad und Zeitraum. Nach der Prüfung des Handshakes werden die Anwendungsdaten verschlüsselt und gegen unbemerkte Änderungen geschützt.\n\nBei einem Fehler stoppe ich und lasse die Ursache klären. Selbst ein korrekt nachgewiesener Server kann irreführende Inhalte anbieten.",
            kriterium:"Du kannst einen falschen Zielnamen, einen Zeitfehler und eine fehlende Vertrauenskette auseinanderhalten und den Unterschied zwischen Identität und Inhalt erklären."
        }
    }
];

const betriebsFragen = [
    {
        id: "NET_07-Q1", modul: "NET_07",
        frage: "Welches Anmeldeprotokoll wurde für beide Konten verwendet? Bei wem verhindert allein die Freigabe, dass die Inventardatei über das Netzwerk geändert wird?",
        beispiel: {
            titel: "Schulnetz · Zugriff auf die Inventardatei",
            felder: [
                ["Anmeldung", "Der Dateiserver hat für beide Konten ein Dienstticket der Windows-Domäne akzeptiert."],
                ["Gruppen", "Lea gehört zu Schule und Technik, Tom zu Schule und Büro. Die Tabelle enthält alle Rechte. Es gibt keine Verweigerungen."]
            ],
            tabelle: {
                spalten: ["Gruppe","Freigabe","NTFS"],
                zeilen: [
                    ["Schule","Lesen","Lesen"],
                    ["Technik","Lesen","Ändern"],
                    ["Büro","Ändern","Lesen"]
                ]
            }
        },
        richtig: "Kerberos · nur bei Lea",
        falsch: [
            "Kerberos · nur bei Tom",
            "NTLM · nur bei Lea",
            "NTLM · nur bei Tom"
        ],
        hinweis: "Das Dienstticket weist auf Kerberos hin. Für eine Änderung über das Netzwerk müssen Freigabe und NTFS das Ändern erlauben. Lea erhält über Technik das NTFS-Recht zum Ändern, auf der Freigabe aber nur Leserechte. Bei Tom ist es umgekehrt. Beide können lesen."
    },
    {
        id: "SEC_02-Q1", modul: "SEC_02",
        frage: "Welche Bilanz ergibt der Vergleich mit den beiden Zielwerten?",
        beispiel: {
            titel: "Restore · Ausfall der Schulverwaltung",
            felder: [
                ["Ziele", "RPO höchstens 2 Stunden Datenverlust. RTO höchstens 60 Minuten bis zur fachlichen Nutzbarkeit."],
                ["Sicherung", "Die Kopie von 13:30 Uhr ist unbrauchbar. Der jüngste wiederherstellbare Datenstand ist 12:15 Uhr."],
                ["Ablauf", "Ausfall um 14:00 Uhr. Serverstart um 14:45 Uhr. Erst um 15:10 Uhr kann das Sekretariat erfolgreich buchen."]
            ]
        },
        richtig: "RPO mit 15 Minuten Reserve, RTO um 10 Minuten verfehlt.",
        falsch: [
            "RPO mit 90 Minuten Reserve, RTO um 10 Minuten verfehlt.",
            "RPO mit 15 Minuten Reserve, RTO mit 15 Minuten Reserve.",
            "RPO um 15 Minuten verfehlt, RTO mit 15 Minuten Reserve."
        ],
        hinweis: "Von 12:15 bis 14:00 Uhr fehlen 105 Minuten. Bis zur RPO-Grenze von 120 Minuten bleiben 15 Minuten. Der Betrieb ist nach 70 Minuten wieder möglich, also 10 Minuten zu spät. Weder der Zeitpunkt der fehlerhaften Kopie noch der bloße Serverstart zählt hier."
    },
    {
        id: "SEC_03-Q1", modul: "SEC_03",
        codeAntworten: true,
        frage: "Bei welchem Paar passen beide aufgerufenen Namen zum Zertifikat?",
        beispiel: {
            titel: "Schulportal · Namensprüfung bei HTTPS",
            felder: [
                ["DNS-Namen im Zertifikat", "*.schule.example und login.intern.schule.example"],
                ["Prüfumfang", "Der Client unterstützt Wildcards. Die beiden Einträge sind die einzigen DNS-Namen im Zertifikat. Gültigkeitszeit und Vertrauenskette wurden bereits geprüft."]
            ]
        },
        richtig: "portal.schule.example und login.intern.schule.example",
        falsch: [
            "schule.example und login.intern.schule.example",
            "portal.schule.example und wiki.intern.schule.example",
            "intern.schule.example und daten.intern.schule.example"
        ],
        hinweis: "Der Stern ersetzt genau einen Namensbestandteil links von schule.example. Damit passt portal.schule.example. Für login.intern.schule.example gibt es einen eigenen Eintrag. Der Stern allein deckt weder die Basisdomain noch zwei zusätzliche Ebenen ab."
    }
];
