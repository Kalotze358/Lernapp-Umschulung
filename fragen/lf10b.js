const lf10bFragen = [
    {
        id: "lf10bq001",
        frage: "Welche Rolle übernimmt der Katalogdienst gegenüber der Datenbank?",
        beispiel: {
            titel: "Schulnetz · Eine Suche, zwei Verbindungen",
            felder: [
                ["Schritt 1", "Der Browser fragt den Katalogdienst nach Gerät G07."],
                ["Schritt 2", "Der Katalogdienst fordert den aktuellen Raum bei der Datenbank an."]
            ]
        },
        antworten: [
            {
                text: "Er ist der Server, weil er die Suchergebnisse liefert.",
                richtig: false
            },
            {
                text: "Er ist der Client, weil er dort die Gerätedaten abruft.",
                richtig: true
            },
            {
                text: "Er ist der Server, weil er die Datenbankabfrage startet.",
                richtig: false
            },
            {
                text: "Er ist der Client, weil er die Browseranfrage annimmt.",
                richtig: false
            }
        ],
        hinweis: "Betrachte jeweils eine Verbindung. Gegenüber dem Browser stellt der Katalogdienst die Suche bereit. Gegenüber der Datenbank fordert er selbst eine Leistung an und übernimmt die Clientrolle.",
        lernfelder: ["lf10b"],
        themen: ["server-grundlagen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf10bq002",
        frage: "Welche Zuordnungen passen zu den beobachteten Diensten?",
        beispiel: {
            titel: "Protokoll · Start eines Schul-PCs",
            felder: [
                ["08:00 Uhr", "Der PC bezieht automatisch eine IPv4-Adresse samt Gateway."],
                ["08:01 Uhr", "Der PC ermittelt die Adresse von dateien.schule.example."],
                ["08:02 Uhr", "Der Helpdesk öffnet die Inventarliste über eine Windows-Dateifreigabe."]
            ]
        },
        antworten: [
            {
                text: "DNS liefert zum Servernamen die passende IP-Adresse.",
                richtig: true
            },
            {
                text: "DHCP stellt die Geräteliste als Netzwerkdatei bereit.",
                richtig: false
            },
            {
                text: "DHCP vergibt eine IP-Konfiguration für den Schul-PC.",
                richtig: true
            },
            {
                text: "SMB ermöglicht das Öffnen der freigegebenen Datei.",
                richtig: true
            }
        ],
        hinweis: "DHCP versorgt den Rechner mit seiner IP-Konfiguration. DNS löst den Servernamen auf. Den eigentlichen Zugriff auf die freigegebene Datei ermöglicht hier SMB.",
        lernfelder: ["lf10b"],
        themen: ["server-grundlagen"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq003",
        frage: "Welche Systeme kommen nach beiden Vorgaben in die engere Wahl?",
        beispiel: {
            titel: "Betriebssystemwahl · Fiktive Angebote",
            felder: [
                ["Anwendung", "Der Anbieter muss die jeweilige Plattform bereits freigegeben haben."],
                ["Betrieb", "Die Schule verlangt ab heute mindestens drei Jahre zugesicherte Sicherheitsupdates."]
            ]
        },
        antworten: [
            {
                text: "Windows Server A · freigegeben, noch 24 Monate Pflege",
                richtig: false
            },
            {
                text: "Linux-Server B · freigegeben, noch 36 Monate Pflege",
                richtig: true
            },
            {
                text: "Linux-Server C · Freigabe offen, noch 48 Monate Pflege",
                richtig: false
            },
            {
                text: "Windows Server D · freigegeben, noch 42 Monate Pflege",
                richtig: true
            }
        ],
        hinweis: "B erreicht die geforderten 36 Monate genau, D liegt darüber. Bei A endet die Pflege zu früh. Für C fehlt trotz langer Pflege die Freigabe der Katalogsoftware.",
        lernfelder: ["lf10b"],
        themen: ["serverbetriebssysteme"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq004",
        frage: "Welche Aussagen treffen auf die geplante Trennung zu?",
        beispiel: {
            titel: "Virtualisierung · Katalog und Testbetrieb",
            felder: [
                ["Aufbau", "Zwei getrennte virtuelle Maschinen (VMs) auf einem physischen Host. Beide benötigten Gastbetriebssysteme werden unterstützt."],
                ["Speicher", "Beide Gäste haben fest zugewiesenen Arbeitsspeicher. Es gibt keinen Ersatzhost."]
            ]
        },
        antworten: [
            {
                text: "Die beiden Dienste können unterschiedliche Gastbetriebssysteme nutzen.",
                richtig: true
            },
            {
                text: "Ein Defekt des gemeinsamen Hosts betrifft höchstens eine der beiden VMs.",
                richtig: false
            },
            {
                text: "Das Testsystem lässt sich unabhängig vom produktiven Gast neu starten.",
                richtig: true
            },
            {
                text: "Der freie Arbeitsspeicher einer VM steht der anderen automatisch zur Verfügung.",
                richtig: false
            }
        ],
        hinweis: "Die Gäste haben eigene Betriebssysteme und lassen sich getrennt neu starten. Beide hängen weiterhin vom selben Host ab. Bei fester Zuteilung erhält ein Gast nicht automatisch den ungenutzten RAM des anderen.",
        lernfelder: ["lf10b"],
        themen: ["virtualisierung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq005",
        frage: "Welche Komponente vermittelt den virtuellen Prozessoren der beiden Gäste Rechenzeit auf der physischen CPU?",
        beispiel: {
            titel: "Schulserver · Lastspitze",
            felder: [
                ["Beobachtung", "Die Katalog-VM verarbeitet einen Import, während die zweite VM einen Bericht erzeugt. Beide laufen auf derselben Hardware."]
            ]
        },
        antworten: [
            {
                text: "Die Prozessverwaltung des ersten Gasts",
                richtig: false
            },
            {
                text: "Der Verzeichnisdienst der Domäne",
                richtig: false
            },
            {
                text: "Der Hypervisor des gemeinsamen Hosts",
                richtig: true
            },
            {
                text: "Die Auftragsplanung des Katalogdienstes",
                richtig: false
            }
        ],
        hinweis: "Der Hypervisor vermittelt den Gästen die physischen Ressourcen. Die Prozessverwaltung im Gast entscheidet innerhalb der VM, welche ihrer Anwendungen die bereitgestellte Rechenzeit erhält.",
        lernfelder: ["lf10b"],
        themen: ["hypervisor", "virtualisierung"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf10bq006",
        frage: "Welche VM-Profile passen jeweils einzeln noch auf den Host?",
        beispiel: {
            titel: "Hostplanung · Noch frei nach allen Reserven",
            felder: [
                ["Kapazität", "4 vCPU, 8 GiB RAM und 100 GiB Plattenplatz"],
                ["Vorgabe", "Eine zusätzliche VM, feste Zuteilung ohne Überbuchung. Die Schule begrenzt auch die Zahl der zugeteilten virtuellen CPUs."]
            ]
        },
        antworten: [
            {
                text: "Profil A · 2 vCPU, 8 GiB RAM, 100 GiB Speicher",
                richtig: true
            },
            {
                text: "Profil B · 4 vCPU, 10 GiB RAM, 80 GiB Speicher",
                richtig: false
            },
            {
                text: "Profil C · 4 vCPU, 8 GiB RAM, 90 GiB Speicher",
                richtig: true
            },
            {
                text: "Profil D · 2 vCPU, 6 GiB RAM, 110 GiB Speicher",
                richtig: false
            }
        ],
        hinweis: "Prüfe alle drei Grenzen je Profil. A nutzt den gesamten freien Plattenplatz, C das CPU- und RAM-Budget. B braucht 2 GiB RAM zu viel, D überschreitet den Plattenplatz um 10 GiB.",
        lernfelder: ["lf10b"],
        themen: ["hypervisor", "virtualisierung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq007",
        frage: "Welche Aufgabe übernimmt Active Directory Domain Services (AD DS) in diesem Ablauf?",
        beispiel: {
            titel: "Domäne · 20 Schul-PCs",
            felder: [
                ["Ziel", "Das Supportteam soll an jedem Schul-PC mit demselben persönlichen Domänenkonto auf die Inventarliste zugreifen können."],
                ["Aufbau", "Die Schule betreibt AD DS, DNS, DHCP und einen separaten Dateiserver."]
            ]
        },
        antworten: [
            {
                text: "Die Adresse des Dateiservers zum Namen ermitteln",
                richtig: false
            },
            {
                text: "Die Inventarliste über die Freigabe bereitstellen",
                richtig: false
            },
            {
                text: "Die IP-Konfiguration an die Schul-PCs verteilen",
                richtig: false
            },
            {
                text: "Die Konten und Gruppen der Domäne zentral verwalten",
                richtig: true
            }
        ],
        hinweis: "AD DS verwaltet die Identitäten und Gruppenzugehörigkeiten. DNS hilft bei der Namensauflösung, DHCP bei der IP-Konfiguration. Die eigentliche Inventarliste stellt der Dateidienst bereit.",
        lernfelder: ["lf10b"],
        themen: ["verzeichnisdienste", "active-directory"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf10bq008",
        frage: "Welche Einträge legt die Schul-IT dafür als Objekte im Active Directory an?",
        beispiel: {
            titel: "Neue Arbeitsstation · Helpdesk",
            felder: [
                ["Auftrag", "Ein neues Teammitglied erhält einen Domänen-PC und soll über eine eigene Lesegruppe die Inventarübersicht auf dem Dateiserver öffnen können."]
            ]
        },
        antworten: [
            {
                text: "Ein Benutzerkonto für das neue Teammitglied",
                richtig: true
            },
            {
                text: "Ein Computerkonto für den neuen Domänen-PC",
                richtig: true
            },
            {
                text: "Eine Arbeitsmappe für die Inventarübersicht",
                richtig: false
            },
            {
                text: "Eine Sicherheitsgruppe für den Lesezugriff",
                richtig: true
            }
        ],
        hinweis: "Benutzer, Computer und Sicherheitsgruppen sind hier Verzeichnisobjekte. Die Arbeitsmappe liegt im Dateisystem. Die Gruppe kann dafür ein Leserecht erhalten.",
        lernfelder: ["lf10b"],
        themen: ["active-directory", "verzeichnisdienste"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq009",
        frage: "Welche Änderung setzt den Teamwechsel mit den vorhandenen Rechten um?",
        beispiel: {
            titel: "Teamwechsel · Inventar",
            felder: [
                ["Bisher", "Das Konto ist nur in der Gruppe Pflege. Diese erlaubt Lesen und Ändern."],
                ["Ab morgen", "Das Konto soll nur noch lesen. Die Gruppe Auskunft hat genau dieses Recht. Die Verteilerliste ist nur für E-Mails bestimmt. Es gibt keine weiteren Rechte."]
            ]
        },
        antworten: [
            {
                text: "Die Lesegruppe ergänzen und die Schreibgruppe behalten.",
                richtig: false
            },
            {
                text: "Die Schreibgruppe verlassen und der Lesegruppe beitreten.",
                richtig: true
            },
            {
                text: "Die Schreibgruppe beibehalten und direkt Leserechte erhalten.",
                richtig: false
            },
            {
                text: "Die Schreibgruppe verlassen und der Verteilerliste beitreten.",
                richtig: false
            }
        ],
        hinweis: "Eine zusätzliche Erlaubnis zum Lesen nimmt das bestehende Schreibrecht nicht zurück. Entferne die entfallene Mitgliedschaft, ergänze die passende Lesegruppe und prüfe den Zugriff nach erneuter Anmeldung.",
        lernfelder: ["lf10b"],
        themen: ["benutzer-gruppen", "berechtigungen-server"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq010",
        frage: "Welche Aktionen kann die Gruppe beim Zugriff über die Netzwerkfreigabe ausführen?",
        beispiel: {
            titel: "Zugriffsprüfung · Gruppe Support",
            felder: [
                ["Freigabe", "Lesen einschließlich Auflisten"],
                ["NTFS", "Ändern einschließlich Lesen"],
                ["Annahme", "Dies sind die effektiven Rechte auf beiden Ebenen. Der Zugriff erfolgt über SMB."]
            ]
        },
        antworten: [
            {
                text: "Dateien lesen und vorhandene Inhalte überschreiben",
                richtig: false
            },
            {
                text: "Neue Dateien anlegen und vorhandene Dateien lesen",
                richtig: false
            },
            {
                text: "Die Dateien auflisten und ihren Inhalt einsehen",
                richtig: true
            },
            {
                text: "Dateien lesen und vorhandene Dateien umbenennen",
                richtig: false
            }
        ],
        hinweis: "Beim Zugriff über das Netzwerk müssen Freigabe und NTFS die jeweilige Aktion erlauben. Die Freigabe begrenzt den Zugriff hier auf Lesen. Das weitergehende NTFS-Recht allein reicht zum Schreiben nicht aus.",
        lernfelder: ["lf10b"],
        themen: ["benutzer-gruppen", "berechtigungen-server", "dateidienste"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq011",
        frage: "Welcher Eintrag belegt, dass der Dateiserver die angeforderte Datei tatsächlich geliefert hat?",
        beispiel: {
            titel: "Helpdesk · Prüfung nach der Umstellung",
            felder: [
                ["Ziel", "Die Inventarliste soll direkt von der Freigabe gelesen werden. Eine lokale Kopie gibt es auf diesem PC nicht."]
            ]
        },
        antworten: [
            {
                text: "08:11 · DNS hat den Namen des Dateiservers aufgelöst.",
                richtig: false
            },
            {
                text: "08:12 · Die Anmeldung an der Domäne war erfolgreich.",
                richtig: false
            },
            {
                text: "08:13 · Das Netzlaufwerk wurde im Explorer angezeigt.",
                richtig: false
            },
            {
                text: "08:14 · Die Inventarliste wurde über SMB eingelesen.",
                richtig: true
            }
        ],
        hinweis: "Namensauflösung, Anmeldung und Laufwerksanzeige sind vorbereitende Schritte. Erst der erfolgreiche Lesevorgang über SMB belegt, dass die Datei vom Server abgerufen werden konnte.",
        lernfelder: ["lf10b"],
        themen: ["dateidienste"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf10bq012",
        frage: "Wo sollte die Schul-IT die Gruppenrichtlinie verknüpfen, damit die Vorgabe genau die gewünschten Rechner erreicht?",
        beispiel: {
            titel: "Gruppenrichtlinie · Energiesparplan",
            felder: [
                ["Vorgabe", "Der Plan gilt als Computereinstellung für alle Schulungs-PCs, unabhängig davon, wer sich anmeldet. Die Büro-PCs bleiben unverändert."],
                ["Struktur", "Die Computerkonten liegen getrennt in den OUs Schulungs-PCs und Büro-PCs. Es gibt keine zusätzlichen Filter."]
            ]
        },
        antworten: [
            {
                text: "Computerkonfiguration an der OU Schulungs-PCs",
                richtig: true
            },
            {
                text: "Benutzerkonfiguration an der OU Lehrkräfte",
                richtig: false
            },
            {
                text: "Computerkonfiguration an der gesamten Domäne",
                richtig: false
            },
            {
                text: "Benutzerkonfiguration an der OU Schulungs-PCs",
                richtig: false
            }
        ],
        hinweis: "Die Einstellung soll dem Gerät folgen. Die Computerkonten der Schulungs-PCs liegen in der passenden Organisationseinheit (OU). Eine Verknüpfung an der Domäne würde auch die Bürorechner erfassen.",
        lernfelder: ["lf10b"],
        themen: ["gruppenrichtlinien", "active-directory"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf10bq013",
        frage: "Welche Konten erhalten die Benutzereinstellung aus dieser Richtlinie?",
        beispiel: {
            titel: "Richtlinienbereich · Benutzerkonfiguration",
            felder: [
                ["Verknüpfung", "Eine Benutzerrichtlinie ist an der Organisationseinheit (OU) Unterricht verknüpft. Kurs A liegt darunter, Büro daneben."],
                ["Annahme", "Normale Vererbung ohne zusätzliche Filter, konkurrierende Einstellungen oder Loopbackverarbeitung."]
            ]
        },
        antworten: [
            {
                text: "Lea · Benutzerkonto direkt in der OU Unterricht",
                richtig: true
            },
            {
                text: "Nils · Benutzerkonto in der gleichrangigen OU Büro",
                richtig: false
            },
            {
                text: "Mira · Benutzerkonto in der Unter-OU Unterricht/Kurs A",
                richtig: true
            },
            {
                text: "Tom · Benutzerkonto in Büro, Schul-PC in Unterricht",
                richtig: false
            }
        ],
        hinweis: "Die Benutzereinstellung gilt für Konten in Unterricht und wird an Kurs A vererbt. Der Standort von Toms Computer ändert daran im beschriebenen Normalfall nichts.",
        lernfelder: ["lf10b"],
        themen: ["gruppenrichtlinien"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq014",
        frage: "Welche PowerShell-Abfrage liefert genau den laufenden Prozess aus dem Ticket?",
        beispiel: {
            titel: "Windows · Momentaufnahme",
            felder: [
                ["Ticket", "Die gesuchte Instanz des Importprogramms hat die Prozess-ID 418."],
                ["Aktiv", "Zwei Prozesse mit dem Namen Import laufen unter den IDs 418 und 481."]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "Get-Process -Name '418'",
                richtig: false
            },
            {
                text: "Get-Process -Id 481",
                richtig: false
            },
            {
                text: "Get-Process -Id 418",
                richtig: true
            },
            {
                text: "Get-Service -Name '418'",
                richtig: false
            }
        ],
        hinweis: "Die Prozess-ID ist die PID. Get-Process mit dem Parameter -Id wählt genau diese Instanz aus. -Name wertet dagegen einen Namen aus. Ein Dienst und ein Prozess sind unterschiedliche Objekte.",
        lernfelder: ["lf10b"],
        themen: ["powershell"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq015",
        frage: "Welche Pipeline liefert ausschließlich die Namen der aktuell laufenden Dienste?",
        beispiel: {
            titel: "PowerShell unter Windows · Dienste",
            felder: [
                ["Ziel", "Technische Namen aus der Eigenschaft Name, je ein Textwert pro laufendem Dienst."],
                ["Testbestand", "Die Dienste haben die Zustände Running, Stopped und Paused. Ihre Anzeigenamen unterscheiden sich von den technischen Namen."]
            ]
        },
        codeAntworten: true,
        antworten: [
            {
                text: "Get-Service |\nWhere-Object Status -eq 'Stopped' |\nSelect-Object -ExpandProperty Name",
                richtig: false
            },
            {
                text: "Get-Service |\nWhere-Object Status -eq 'Running' |\nSelect-Object -ExpandProperty Name",
                richtig: true
            },
            {
                text: "Get-Service |\nWhere-Object Status -eq 'Running' |\nSelect-Object -ExpandProperty DisplayName",
                richtig: false
            },
            {
                text: "Get-Service |\nWhere-Object Status -ne 'Stopped' |\nSelect-Object -ExpandProperty Name",
                richtig: false
            }
        ],
        hinweis: "Get-Service liefert Dienstobjekte. Der Vergleich mit Running schließt auch pausierte Dienste aus. -ExpandProperty Name gibt den technischen Namen zurück. DisplayName wäre der Anzeigename.",
        lernfelder: ["lf10b"],
        themen: ["powershell"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq016",
        frage: "Welche Aussagen treffen auf das Ergebnis dieser PowerShell-Pipeline zu?",
        beispiel: {
            titel: "PowerShell · $werte enthält die drei gezeigten Objekte in dieser Reihenfolge",
            text: "Server  FreiGiB\nSRV-A        20\nSRV-B        19\nSRV-C         8\n\n$werte |\n  Where-Object FreiGiB -lt 20 |\n  Select-Object Server,FreiGiB"
        },
        antworten: [
            {
                text: "SRV-B erscheint mit dem Wert 19 in der Ausgabe.",
                richtig: true
            },
            {
                text: "SRV-A erscheint mit dem Wert 20 in der Ausgabe.",
                richtig: false
            },
            {
                text: "Die Pipeline sortiert nach freiem Platz aufsteigend.",
                richtig: false
            },
            {
                text: "SRV-C erscheint mit dem Wert 8 in der Ausgabe.",
                richtig: true
            }
        ],
        hinweis: "Der Operator -lt bedeutet kleiner als. Damit fällt der Grenzwert 20 heraus. Select-Object wählt zwei Eigenschaften aus und belässt B vor C. Die Ausgabe kann als Grundlage für eine regelmäßige Prüfung dienen.",
        lernfelder: ["lf10b"],
        themen: ["skripting", "powershell"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq017",
        frage: "Welcher nächste Schritt verhindert, dass die Automatisierung den Konflikt unbemerkt übernimmt?",
        beispiel: {
            titel: "PowerShell-Import · 100 Schulzugänge",
            felder: [
                ["Vorgabe", "Kontokennungen müssen eindeutig sein und mit der freigegebenen Liste übereinstimmen. Die Schul-IT muss Änderungen vorab genehmigen."],
                ["Probelauf", "Zwei verschiedene Personen haben die Kennung kurs17 erhalten."]
            ]
        },
        antworten: [
            {
                text: "Den zweiten Antrag aus der Eingabedatei entfernen.",
                richtig: false
            },
            {
                text: "Beide Zeilen direkt nacheinander als Änderungen verarbeiten.",
                richtig: false
            },
            {
                text: "Das zweite Konto mit der nächsten freien Nummer anlegen.",
                richtig: false
            },
            {
                text: "Beide Anträge vor dem Anlegen zur Klärung markieren.",
                richtig: true
            }
        ],
        hinweis: "Zwei unterschiedliche Personen beanspruchen dieselbe Kennung. Der Probelauf muss den Konflikt sichtbar machen. Erst nach fachlicher Klärung kann die verbindliche Zuordnung ins Skript übernommen werden.",
        lernfelder: ["lf10b"],
        themen: ["skripting", "powershell", "benutzer-gruppen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq018",
        frage: "Welche Schritte sind für einen belastbaren Wiederherstellungsnachweis nötig?",
        beispiel: {
            titel: "Sicherung · Gerätekatalog",
            felder: [
                ["Abhängigkeit", "Die Suche benötigt Datenbestand und Konfiguration desselben Stands."],
                ["Prüfziel", "Die Schule will die Wiederherstellung einschließlich einer korrekten Raumsuche nachweisen, ohne den laufenden Katalog zu verändern."]
            ]
        },
        antworten: [
            {
                text: "Die Katalogdaten zusammen mit der passenden Konfiguration sichern.",
                richtig: true
            },
            {
                text: "Die letzte erfolgreiche Kopiermeldung als Funktionsprüfung ablegen.",
                richtig: false
            },
            {
                text: "Den gesicherten Stand in einer getrennten Testumgebung wiederherstellen.",
                richtig: true
            },
            {
                text: "Den Raum eines bekannten Geräts mit dem erwarteten Wert vergleichen.",
                richtig: true
            }
        ],
        hinweis: "Die Dateien allein reichen hier nicht, denn die Suche benötigt die passende Konfiguration. Eine Wiederherstellung in getrennter Umgebung mit einer fachlichen Gegenprobe zeigt, ob die Schule den gesicherten Bestand tatsächlich nutzen kann.",
        lernfelder: ["lf10b"],
        themen: ["backup-server"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq019",
        frage: "Welche Messungen lösen nach diesen Regeln einen Alarm aus?",
        beispiel: {
            titel: "Überwachung · Katalogserver",
            felder: [
                ["Speicherplatz", "Alarm bei weniger als 15 GiB freiem Platz"],
                ["Gerätesuche", "Alarm bei einer Antwortzeit von mehr als 2 Sekunden"]
            ]
        },
        antworten: [
            {
                text: "A · 15 GiB frei, Suche in 2 Sekunden",
                richtig: false
            },
            {
                text: "B · 14 GiB frei, Suche in 2 Sekunden",
                richtig: true
            },
            {
                text: "C · 16 GiB frei, Suche in 3 Sekunden",
                richtig: true
            },
            {
                text: "D · 16 GiB frei, Suche in 1 Sekunde",
                richtig: false
            }
        ],
        hinweis: "Ein einziger verletzter Grenzwert genügt. Bei B unterschreitet der freie Platz 15 GiB, bei C dauert die Suche länger als 2 Sekunden. A hält beide Grenzwerte genau ein.",
        lernfelder: ["lf10b"],
        themen: ["server-monitoring"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq020",
        frage: "Welche Einträge fehlen, damit die Vertretung die drei offenen Fragen beantworten kann?",
        beispiel: {
            titel: "Übergabe · Bestandsdokumentation",
            felder: [
                ["Vorhanden", "Inventarnummer, Modell und Standort jedes Servers"],
                ["Rückfragen", "Wo läuft die Suche? Welche anderen Dienste braucht sie? Wer übernimmt im Störungsfall?"]
            ]
        },
        antworten: [
            {
                text: "Die Zuordnung der Serverrollen zu den einzelnen Systemen",
                richtig: true
            },
            {
                text: "Die Abhängigkeiten zwischen Katalog, Datenbank und Dateidienst",
                richtig: true
            },
            {
                text: "Die bereits vergebenen Inventarnummern der Servergehäuse",
                richtig: false
            },
            {
                text: "Die zuständige Stelle samt Vertretung für jeden Dienst",
                richtig: true
            }
        ],
        hinweis: "Die Inventarnummer identifiziert die Hardware. Für eine Störung braucht die Vertretung zusätzlich die Rollen der Systeme, die Beziehungen zwischen den Diensten und die zuständigen Personen.",
        lernfelder: ["lf10b"],
        themen: ["server-dokumentation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq021",
        frage: "Welche Angebote erfüllen alle Bedingungen für den neuen Dateiserver?",
        beispiel: {
            titel: "Plattformauswahl · Fiktive Angebote",
            felder: [
                ["Betriebssystem", "Ab Inbetriebnahme mindestens vier Jahre Sicherheitsupdates und Freigabe für den vorgesehenen SMB-Dateidienst"],
                ["Datensicherung", "Die eingesetzte Sicherungssoftware muss die Wiederherstellung auf der jeweiligen Plattform bereits erfolgreich durchlaufen haben."]
            ]
        },
        antworten: [
            {
                text: "A · 48 Monate, SMB freigegeben, Restore geprüft",
                richtig: true
            },
            {
                text: "B · 60 Monate, SMB freigegeben, Restore offen",
                richtig: false
            },
            {
                text: "C · 36 Monate, SMB freigegeben, Restore geprüft",
                richtig: false
            },
            {
                text: "D · 60 Monate, SMB freigegeben, Restore geprüft",
                richtig: true
            }
        ],
        hinweis: "A und D erfüllen alle Bedingungen. B hat einen langen Pflegezeitraum, aber der Wiederherstellungstest steht noch aus. C unterschreitet die geforderten vier Jahre um zwölf Monate.",
        lernfelder: ["lf10b"],
        themen: ["serverbetriebssysteme", "backup-server"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq022",
        frage: "Welche Entscheidung entspricht dem vereinbarten Rückfallplan für das Update?",
        beispiel: {
            titel: "Wartungsfenster · Katalogdienst nach Update gestoppt",
            felder: [
                ["Vereinbarung", "Bis 16:00 Uhr muss die Suche wieder geprüft nutzbar sein. Sobald nur noch die Zeit für den Rückfall bleibt, ist dieser einzuleiten."],
                ["Zeitbedarf", "Geprüfte Rücksicherung 20 Minuten, anschließender Funktionstest 5 Minuten"],
                ["Aktuell", "15:35 Uhr. Ursache noch unklar."]
            ]
        },
        antworten: [
            {
                text: "Die Fehlersuche bis 16:00 Uhr fortsetzen und dann zurücksetzen.",
                richtig: false
            },
            {
                text: "Jetzt den geprüften Stand wiederherstellen und die Suche testen.",
                richtig: true
            },
            {
                text: "Das Update erneut starten und nach 20 Minuten die Suche prüfen.",
                richtig: false
            },
            {
                text: "Die Konfiguration nach der nächsten regulären Sicherung ersetzen.",
                richtig: false
            }
        ],
        hinweis: "Ab 15:35 Uhr bleiben genau 25 Minuten. Die Wiederherstellung dauert 20 Minuten, die Funktionsprüfung weitere 5. Ein neuer Versuch würde die vereinbarte Reserve aufbrauchen.",
        lernfelder: ["lf10b"],
        themen: ["backup-server", "serverbetriebssysteme"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf10bq023",
        frage: "Welche Aussagen sind durch die Messwerte und die Annahme eines gleichbleibenden Trends gedeckt?",
        beispiel: {
            titel: "Kapazitätsbericht · Warnung bei weniger als 30 GiB frei",
            text: "Freier Platz um 08:00 Uhr\nMontag       100 GiB\nDienstag      82 GiB\nMittwoch      64 GiB\nDonnerstag    46 GiB"
        },
        antworten: [
            {
                text: "Der freie Platz nahm jeden Tag um 18 GiB ab.",
                richtig: true
            },
            {
                text: "Die Warnschwelle wird erstmals am Samstag unterschritten.",
                richtig: false
            },
            {
                text: "Für Freitag um 08:00 Uhr sind 28 GiB freier Platz zu erwarten.",
                richtig: true
            },
            {
                text: "Das Wachstum lässt sich bereits den Protokolldateien zuordnen.",
                richtig: false
            }
        ],
        hinweis: "Von einem Morgen zum nächsten fehlen jeweils 18 GiB. Für Freitag ergeben sich 46 − 18 = 28 GiB. Die Warnschwelle von 30 GiB wäre dann unterschritten. Welche Dateien wachsen, muss getrennt geprüft werden.",
        lernfelder: ["lf10b"],
        themen: ["server-monitoring", "server-dokumentation"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq024",
        frage: "Welche Nachweise gehören für diesen Auftrag in die Betriebsdokumentation?",
        beispiel: {
            titel: "Inbetriebnahme · Schulserver",
            felder: [
                ["Auftrag", "Die Vertretung soll bei einer Störung die übliche Suchdauer vergleichen, den Meldeweg nachvollziehen und die letzte Wiederanlaufprüfung finden."]
            ]
        },
        antworten: [
            {
                text: "Antwortzeiten der Suche unter typischer Unterrichtslast",
                richtig: true
            },
            {
                text: "Ergebnis einer Probealarmierung mit bestätigtem Empfang",
                richtig: true
            },
            {
                text: "Die maximal mögliche Taktrate des eingebauten Prozessors",
                richtig: false
            },
            {
                text: "Datum, Zuständigkeit und Ergebnis des letzten Wiederanlauftests",
                richtig: true
            }
        ],
        hinweis: "Vergleichswerte unter normaler Last helfen später beim Erkennen von Abweichungen. Eine bestätigte Testmeldung belegt den Meldeweg. Das Wiederanlaufprotokoll zeigt, wann und durch wen der Betrieb geprüft wurde. Die maximale Taktrate ersetzt keinen dieser Nachweise.",
        lernfelder: ["lf10b"],
        themen: ["server-monitoring", "server-dokumentation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq025",
        frage: "Welcher Aufbau erfüllt die verlangte Trennung mit der vorhandenen Hardware?",
        beispiel: {
            titel: "Architektur · Ein physischer Host",
            felder: [
                ["Anforderung", "Katalog und Testsystem benötigen unterschiedliche Betriebssystemkerne. Das Testbetriebssystem muss sich neu starten lassen, während der Katalog weiterläuft."],
                ["Rahmen", "Der Host unterstützt beide Systeme als Gäste und hat genügend Ressourcen."]
            ]
        },
        antworten: [
            {
                text: "Zwei Dienste mit getrennten Konten im selben Gastbetriebssystem",
                richtig: false
            },
            {
                text: "Zwei getrennte Container mit gemeinsamem Betriebssystemkern",
                richtig: false
            },
            {
                text: "Zwei virtuelle Maschinen mit jeweils eigenem Gastbetriebssystem",
                richtig: true
            },
            {
                text: "Zwei getrennte Datenlaufwerke im selben Serverbetriebssystem",
                richtig: false
            }
        ],
        hinweis: "Zwei VMs können auf demselben Hypervisor mit eigenen Betriebssystemen starten. Ein Neustart eines Gasts lässt den anderen weiterlaufen. Der physische Host bleibt eine gemeinsame Abhängigkeit.",
        lernfelder: ["lf10b"],
        themen: ["server-grundlagen", "hypervisor"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf10bq026",
        frage: "Welche Konten haben über das Netzwerk bereits genau die für ihre Aufgabe benötigten Rechte?",
        beispiel: {
            titel: "Domäne · Inventarfreigabe",
            felder: [
                ["Aufgaben", "Auskunft darf ausschließlich lesen. Pflege muss lesen und ändern können."],
                ["Gruppenrechte", "Die Freigabe erlaubt beiden Gruppen Ändern. NTFS erlaubt der Gruppe Lesen nur Lesezugriff, der Gruppe Ändern auch Schreibzugriff."],
                ["Annahme", "Nur die genannte Mitgliedschaft wirkt. Keine weiteren Rechte oder Verweigerungen."]
            ]
        },
        antworten: [
            {
                text: "Lea · Auskunft, Mitglied in Lesen",
                richtig: true
            },
            {
                text: "Jon · Pflege, Mitglied in Lesen",
                richtig: false
            },
            {
                text: "Mia · Pflege, Mitglied in Ändern",
                richtig: true
            },
            {
                text: "Ben · Auskunft, Mitglied in Ändern",
                richtig: false
            }
        ],
        hinweis: "Lea kann lesen und Mia kann bearbeiten. Jon fehlt das Änderungsrecht, Ben besitzt es unnötig. Die Freigabe erlaubt beiden Gruppen Änderungen, das Dateisystem grenzt die effektiven Rechte hier nach Gruppe ein.",
        lernfelder: ["lf10b"],
        themen: ["verzeichnisdienste", "berechtigungen-server"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq027",
        frage: "Welche Änderungen erfüllen beide Ziele für das Team?",
        beispiel: {
            titel: "Netzlaufwerk · Inventarpflege",
            felder: [
                ["Sichtbarkeit", "Bei der Anmeldung soll die Freigabe automatisch als Laufwerk I erscheinen."],
                ["Zugriff", "Die zuständige Sicherheitsgruppe darf Inventardateien lesen und ändern."]
            ]
        },
        antworten: [
            {
                text: "Den Laufwerksbuchstaben direkt in den NTFS-Rechten hinterlegen.",
                richtig: false
            },
            {
                text: "Das Laufwerk über eine Gruppenrichtlinie für das Team zuordnen.",
                richtig: true
            },
            {
                text: "Der Sicherheitsgruppe die passenden Freigabe- und NTFS-Rechte geben.",
                richtig: true
            },
            {
                text: "Der Zielgruppe über die Laufwerkszuordnung Schreibrechte erteilen.",
                richtig: false
            }
        ],
        hinweis: "Die Laufwerkszuordnung sorgt für den sichtbaren Pfad. Der Dateiserver entscheidet anhand der Freigabe- und Dateisystemrechte, ob ein Konto dort schreiben darf. Prüfe beides mit einem Teamkonto.",
        lernfelder: ["lf10b"],
        themen: ["dateidienste", "gruppenrichtlinien"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq028",
        frage: "Welche Eigenschaften braucht das Skript für einen sicheren zweiten Lauf?",
        beispiel: {
            titel: "Automatisierung · Unterbrochene Einrichtung",
            felder: [
                ["Stand", "Von 100 Kursordnern existieren 72. Einige enthalten bereits Dateien. Bei fünf Ordnern weichen die Gruppenrechte ab."],
                ["Ziel", "Genau ein Ordner pro Kurs, vorhandene Dateien erhalten und für jeden Kurs das freigegebene Rechteprofil herstellen."]
            ]
        },
        antworten: [
            {
                text: "Vorhandene Ordner mit dem gewünschten Zustand vergleichen.",
                richtig: true
            },
            {
                text: "Abweichende Gruppenrechte gezielt an das Sollprofil anpassen.",
                richtig: true
            },
            {
                text: "Für jeden vorhandenen Ordner eine nummerierte Kopie anlegen.",
                richtig: false
            },
            {
                text: "Bereits passende Ordner samt Inhalt unverändert lassen.",
                richtig: true
            }
        ],
        hinweis: "Ein wiederholbarer Lauf führt zum gleichen Sollzustand. Prüfe deshalb zuerst, was bereits stimmt. Fehlende Ordner und abweichende Rechte brauchen eine gezielte Korrektur. Eine zusätzliche Kopie pro Lauf würde den Bestand verändern.",
        lernfelder: ["lf10b"],
        themen: ["skripting"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq029",
        frage: "Wie viele dieser VMs kann der Host nach den Planungsregeln gleichzeitig betreiben?",
        beispiel: {
            titel: "Virtualisierung · Ausbau der Schulserver",
            felder: [
                ["Arbeitsspeicher", "64 GiB insgesamt, davon 8 GiB für Host und Hypervisor reserviert"],
                ["Plattenplatz", "500 GiB frei nach Abzug aller Reserven"],
                ["Pro VM", "12 GiB fest zugewiesener RAM und 100 GiB Plattenplatz. Keine Überbuchung, alle anderen Ressourcen reichen aus."]
            ]
        },
        antworten: [
            {
                text: "3 VMs",
                richtig: false
            },
            {
                text: "5 VMs",
                richtig: false
            },
            {
                text: "6 VMs",
                richtig: false
            },
            {
                text: "4 VMs",
                richtig: true
            }
        ],
        hinweis: "Nach der Reserve bleiben 64 − 8 = 56 GiB RAM. Vier VMs belegen 48 GiB, fünf würden 60 GiB benötigen. Die 500 GiB Plattenplatz reichen für fünf VMs. Der Arbeitsspeicher begrenzt den Ausbau auf vier.",
        lernfelder: ["lf10b"],
        themen: ["virtualisierung", "hypervisor", "server-grundlagen"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq030",
        frage: "Welche Aufgaben liegen bei der Virtualisierungsplattform und ihrem Hypervisor?",
        beispiel: {
            titel: "Betrieb · Host und Gäste",
            felder: [
                ["Aufteilung", "Das Hostteam verwaltet die virtuelle Hardware. Das Gastteam verwaltet die installierten Betriebssysteme und Anwendungen. Eine zentrale Gastverwaltung ist nicht eingerichtet."]
            ]
        },
        antworten: [
            {
                text: "Den Gästen virtuelle Prozessoren bereitstellen.",
                richtig: true
            },
            {
                text: "Die Gruppenrechte im Inventarordner zuweisen.",
                richtig: false
            },
            {
                text: "Die Startreihenfolge der Dienste im Gast festlegen.",
                richtig: false
            },
            {
                text: "Den Gästen virtuelle Netzwerkadapter bereitstellen.",
                richtig: true
            }
        ],
        hinweis: "Die Plattform stellt virtuelle Hardware bereit und vermittelt deren Nutzung. Gruppenrechte und die Startreihenfolge einzelner Dienste gehören zur Verwaltung innerhalb des Gasts.",
        lernfelder: ["lf10b"],
        themen: ["hypervisor", "virtualisierung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq031",
        frage: "Welche einzelne Änderung ermöglicht das Speichern, ohne die Rechte der Auskunft zu erweitern?",
        beispiel: {
            titel: "Fehlerbericht · 60 Mitarbeitende greifen über SMB zu",
            felder: [
                ["Pflege", "Freigabe Lesen, NTFS Ändern. Das Team soll lesen und speichern können."],
                ["Auskunft", "Freigabe Lesen, NTFS Lesen. Das Team soll weiterhin nur lesen können."],
                ["Annahme", "Effektive Rechte je Gruppe, keine weiteren Mitgliedschaften oder Verweigerungen"]
            ]
        },
        antworten: [
            {
                text: "Der Gruppe Auskunft auf der Freigabe Ändern geben.",
                richtig: false
            },
            {
                text: "Die Gruppe Pflege in die Gruppe Auskunft aufnehmen.",
                richtig: false
            },
            {
                text: "Der Gruppe Pflege auf der Freigabe Ändern geben.",
                richtig: true
            },
            {
                text: "Der Gruppe Pflege auf dem Dateisystem Vollzugriff geben.",
                richtig: false
            }
        ],
        hinweis: "Bei der Pflege lässt NTFS die Änderung bereits zu. Die Freigabe begrenzt den Netzwerkzugriff aber noch auf Lesen. Erweitere dort gezielt das Recht der Gruppe Pflege. Zusätzliche NTFS-Rechte würden die Begrenzung der Freigabe nicht aufheben.",
        lernfelder: ["lf10b"],
        themen: ["active-directory", "benutzer-gruppen", "berechtigungen-server", "dateidienste"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq032",
        frage: "Welcher Wert gilt nach der Richtlinienverarbeitung für PC-07?",
        beispiel: {
            titel: "Gruppenrichtlinien · Eine Computereinstellung zur Inaktivitätsgrenze",
            felder: [
                ["Lokal und Domäne", "Lokal 5 Minuten, Domäne 20 Minuten"],
                ["Organisationseinheiten", "OU Schulcomputer 15 Minuten, darunter OU Schulungsraum 10 Minuten. Das Computerkonto von PC-07 liegt in Schulungsraum."],
                ["Annahme", "Alle Richtlinien gelten. Keine erzwungenen Verknüpfungen, Filter oder blockierte Vererbung."]
            ]
        },
        antworten: [
            {
                text: "5 Minuten aus der lokalen Richtlinie",
                richtig: false
            },
            {
                text: "10 Minuten aus der OU Schulungsraum",
                richtig: true
            },
            {
                text: "15 Minuten aus der OU Schulcomputer",
                richtig: false
            },
            {
                text: "20 Minuten aus der Domänenrichtlinie",
                richtig: false
            }
        ],
        hinweis: "Bei normaler Vererbung werden die Einstellungen von der lokalen Richtlinie über die Domäne bis zur untersten zutreffenden OU verarbeitet. Für dieselbe Einstellung hat hier der zuletzt angewandte Wert aus Schulungsraum Vorrang.",
        lernfelder: ["lf10b"],
        themen: ["gruppenrichtlinien", "active-directory", "verzeichnisdienste"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq033",
        frage: "Welche Schritte helfen, die fehlenden Statusmeldungen zuverlässig zu ermitteln?",
        beispiel: {
            titel: "PowerShell-Bericht · Dienststatus",
            felder: [
                ["Soll", "100 unterschiedliche Server, je eine Rückmeldung"],
                ["Ist", "96 Erfolgszeilen. Ein Server erscheint zweimal, die anderen je einmal. Alle gemeldeten Server stehen auf der Soll-Liste."]
            ]
        },
        antworten: [
            {
                text: "Die zurückgemeldeten Servernamen eindeutig mit der Soll-Liste abgleichen.",
                richtig: true
            },
            {
                text: "Die Differenz von 100 und 96 als Zahl der fehlenden Server eintragen.",
                richtig: false
            },
            {
                text: "Die Erfolgszeilen nach Dienststatus statt nach Servernamen gruppieren.",
                richtig: false
            },
            {
                text: "Fehler je Server mit Zeitpunkt und Ursache getrennt protokollieren.",
                richtig: true
            }
        ],
        hinweis: "96 Zeilen mit einer doppelten Meldung ergeben 95 verschiedene Server. Fünf fehlen. Der Vergleich eindeutiger Namen mit der Soll-Liste zeigt, welche es sind. Fehler je Server helfen, die Ursache zu klären.",
        lernfelder: ["lf10b"],
        themen: ["powershell", "skripting"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf10bq034",
        frage: "Welcher Nachweis zeigt, dass die gesicherten Daten für den Helpdesk tatsächlich wieder nutzbar sind?",
        beispiel: {
            titel: "Wiederherstellungstest · Inventar",
            felder: [
                ["Prüfziel", "Nach dem Einspielen des gestrigen Stands muss die Gerätesuche für G07 den damals bestätigten Raum 14 anzeigen."]
            ]
        },
        antworten: [
            {
                text: "Das Backup-Protokoll bestätigt alle vorgesehenen Sicherungsläufe.",
                richtig: false
            },
            {
                text: "Der Größenvergleich zeigt die erwartete Menge an Sicherungsdaten.",
                richtig: false
            },
            {
                text: "Die Integritätsprüfung bestätigt die Lesbarkeit der Archivdatei.",
                richtig: false
            },
            {
                text: "Die Suche in der Testumgebung liefert nach dem Restore den Raum 14.",
                richtig: true
            }
        ],
        hinweis: "Die ersten drei Nachweise betreffen die Sicherung oder das Archiv. Erst eine erfolgreiche Wiederherstellung mit einer fachlichen Probe belegt, dass der Helpdesk den erwarteten Datenstand in der Anwendung nutzen kann.",
        lernfelder: ["lf10b"],
        themen: ["backup-server"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf10bq035",
        frage: "Welche Messung hilft am besten, die Ursache der längeren Suchzeiten einzugrenzen?",
        beispiel: {
            titel: "Monitoring · Gerätesuche",
            felder: [
                ["Befund", "Die Suche dauert zeitweise 8 statt 2 Sekunden. Der RAM ist seit Stunden zu 96 % belegt."],
                ["Vergleich", "CPU, Netzwerk und Datenträger zeigen im bisherigen Überblick keine auffällige Last. Eine Ursache wurde noch nicht bestätigt."]
            ]
        },
        antworten: [
            {
                text: "Die höchste RAM-Belegung des Tages mit der installierten RAM-Menge vergleichen.",
                richtig: false
            },
            {
                text: "Die aktuelle CPU-Auslastung mit dem Mittelwert des Vormonats vergleichen.",
                richtig: false
            },
            {
                text: "Den Speicherbedarf je Prozess und die Auslagerung während langsamer Suchen prüfen.",
                richtig: true
            },
            {
                text: "Die Zahl der Anmeldungen am Morgen mit der am Unterrichtsende vergleichen.",
                richtig: false
            }
        ],
        hinweis: "Eine hohe RAM-Belegung allein beweist noch keinen Engpass. Vergleiche zu denselben Zeitpunkten die Antwortzeit, den Speicherbedarf einzelner Prozesse und die Auslagerung. Eine unauffällige Vergleichsphase hilft bei der Einordnung.",
        lernfelder: ["lf10b"],
        themen: ["server-monitoring", "server-grundlagen"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf10bq036",
        frage: "Welche Informationen schließen die Lücken im Übergabeprotokoll?",
        beispiel: {
            titel: "Personalwechsel · Schul-IT",
            felder: [
                ["Vorhanden", "Serverrollen, Inventarnummern, Standorte und Ansprechpartner für den Hardwaretausch"],
                ["Offen", "Die Vertretung soll die regulären Zugriffsrechte, deren Genehmigung und bestehende Ausnahmen nachvollziehen können."]
            ]
        },
        antworten: [
            {
                text: "Welche Sicherheitsgruppen auf welche Freigaben zugreifen dürfen",
                richtig: true
            },
            {
                text: "Welche Stelle Änderungen der Gruppenmitgliedschaften genehmigt",
                richtig: true
            },
            {
                text: "Welche Inventarnummern und Standorte den Servern zugeordnet sind",
                richtig: false
            },
            {
                text: "Welche Konten noch direkte Sonderrechte besitzen und aus welchem Grund",
                richtig: true
            }
        ],
        hinweis: "Standorte und Inventarnummern stehen bereits fest. Die Vertretung braucht die Zuordnung von Gruppen zu Ressourcen, einen Freigabeweg für Änderungen und die dokumentierten Ausnahmen, damit sie beim Teamwechsel keine Rechte übersieht.",
        lernfelder: ["lf10b"],
        themen: ["server-dokumentation", "server-grundlagen", "berechtigungen-server"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    }
];
