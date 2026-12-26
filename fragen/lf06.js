const lf06Fragen = [
    {
        id: "lf06q001",
        frage: "Welche Meldung beschreibt eine Störung eines bisher nutzbaren IT-Services?",
        antworten: [
            {
                text: "„Bitte richtet mir am zweiten Arbeitsplatz den Raumdrucker ein.“",
                richtig: false
            },
            {
                text: "„Bitte schaltet für mich den Farbdruck am Raumdrucker frei.“",
                richtig: false
            },
            {
                text: "„Meine Druckaufträge bleiben seit heute in der Warteschlange.“",
                richtig: true
            },
            {
                text: "„Ich brauche eine Anleitung für den Broschürendruck im Büro.“",
                richtig: false
            }
        ],
        hinweis: "Hier ist eine bisher verfügbare Funktion beeinträchtigt. Die anderen drei Meldungen betreffen eine Einrichtung, eine zusätzliche Berechtigung oder eine Anleitung.",
        lernfelder: ["lf06"],
        themen: ["serviceanfragen"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q002",
        frage: "Welche Angaben fehlen noch für eine vollständige Erstaufnahme nach dieser Checkliste?",
        beispiel: {
            titel: "HD-102 · Anmeldung im PC-Raum",
            felder: [
                ["Ticket eingegangen", "09:14 Uhr · PC-14 in Raum 2"],
                ["Meldung", "„Anmeldung am Lernportal fehlgeschlagen“"],
                ["Checkliste", "Arbeitsplatz, Wortlaut, Fehlerbeginn, Auswirkung"]
            ]
        },
        antworten: [
            {
                text: "Der Zeitpunkt, an dem der Fehler erstmals auftrat",
                richtig: true
            },
            {
                text: "Die Kennung des betroffenen Arbeitsplatzes",
                richtig: false
            },
            {
                text: "Der genaue Wortlaut der Fehlermeldung",
                richtig: false
            },
            {
                text: "Die Folgen für den laufenden Unterricht",
                richtig: true
            }
        ],
        hinweis: "PC-14 und die Meldung sind bereits erfasst. Der Eingang des Tickets sagt noch nichts über den Fehlerbeginn aus. Für die Auswirkung musst du wissen, welche Arbeit gerade ausfällt.",
        lernfelder: ["lf06"],
        themen: ["ticketaufnahme", "ticketsystem"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf06q003",
        frage: "Wo findet die Spätschicht die Zuständigkeit, bisherige Tests und den nächsten Schritt zu einem offenen Supportfall?",
        antworten: [
            {
                text: "Im Inventareintrag des betroffenen Geräts",
                richtig: false
            },
            {
                text: "Im Verlauf des zugehörigen Supporttickets",
                richtig: true
            },
            {
                text: "Im Lösungsartikel zu diesem Fehlerbild",
                richtig: false
            },
            {
                text: "Im Schichtplan des zuständigen Teams",
                richtig: false
            }
        ],
        hinweis: "Das Ticket hält die Bearbeitung dieses konkreten Falls fest. Der Schichtplan zeigt verfügbare Personen, das Inventar beschreibt das Gerät und der Lösungsartikel erklärt das allgemeine Vorgehen.",
        lernfelder: ["lf06"],
        themen: ["ticketsystem"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q004",
        frage: "Welche Priorität ergibt sich für die ausgefallene Dateiablage aus der angegebenen Regel?",
        beispiel: {
            titel: "HD-104 · Dateiablage",
            felder: [
                ["Lage", "80 Personen blockiert. Versand in 20 Minuten, kein Ersatzweg."],
                ["Auswirkung", "Hoch ab 50 Betroffenen, sonst gering."],
                ["Dringlichkeit", "Hoch bei einer Frist in höchstens 30 Minuten ohne Ersatzweg, sonst normal."],
                ["Einstufung", "P1 bei zwei hohen Werten, P2 bei einem, sonst P3."]
            ]
        },
        antworten: [
            {
                text: "P1 wegen hoher Auswirkung und hoher Dringlichkeit",
                richtig: true
            },
            {
                text: "P2 wegen hoher Auswirkung und normaler Dringlichkeit",
                richtig: false
            },
            {
                text: "P2 wegen geringer Auswirkung und hoher Dringlichkeit",
                richtig: false
            },
            {
                text: "P3 wegen geringer Auswirkung und normaler Dringlichkeit",
                richtig: false
            }
        ],
        hinweis: "80 Betroffene überschreiten die Grenze von 50. Bis zum Versand bleiben 20 Minuten und es gibt keinen Ersatzweg. Beide Merkmale sind hoch, daher gilt P1.",
        lernfelder: ["lf06"],
        themen: ["priorisierung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf06q005",
        frage: "Welche Zuordnungen zwischen den Angaben im Ticket und den Kriterien für die Priorität stimmen?",
        beispiel: {
            titel: "HD-105 · Prüfungsanmeldung",
            felder: [
                ["Betroffen", "Drei Prüfungsräume können die Prüfung nicht starten."],
                ["Termin", "Beginn in 15 Minuten, kein Ausweichraum verfügbar."]
            ]
        },
        antworten: [
            {
                text: "Die 15 Minuten bis zum Start sind die vereinbarte Reaktionsfrist.",
                richtig: false
            },
            {
                text: "Die blockierte Prüfung beschreibt die Auswirkung.",
                richtig: true
            },
            {
                text: "Die Zahl der betroffenen Räume beschreibt die Auswirkung.",
                richtig: true
            },
            {
                text: "Der bevorstehende Prüfungsbeginn bestimmt die Dringlichkeit.",
                richtig: true
            }
        ],
        hinweis: "Die Auswirkung beschreibt, welcher Prozess und wie viele Räume betroffen sind. Die 15 Minuten bis zur Prüfung zeigen die Dringlichkeit. Eine Reaktionsfrist für den Support wurde hier nicht genannt.",
        lernfelder: ["lf06"],
        themen: ["priorisierung"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q006",
        frage: "Welche vereinbarten Ziele wurden laut Zeitprotokoll eingehalten? Alle Uhrzeiten liegen in der Servicezeit.",
        beispiel: {
            titel: "HD-106 · Lernplattform",
            felder: [
                ["Eingang", "09:00 Uhr"],
                ["Vereinbarung", "Persönliche Antwort binnen 15 Minuten, Dienst binnen 60 Minuten wiederherstellen, Abschluss binnen 75 Minuten. Alle Fristen ab Eingang."],
                ["Status", "Zweites Update bis 09:30 Uhr zugesagt."],
                ["Verlauf", "09:12 persönliche Antwort · 09:29 Update · 10:06 Dienst verfügbar · 10:18 abgeschlossen"]
            ]
        },
        antworten: [
            {
                text: "Die Frist für die erste persönliche Rückmeldung",
                richtig: true
            },
            {
                text: "Die Frist zur Wiederherstellung des Dienstes",
                richtig: false
            },
            {
                text: "Der Termin für die zweite Statusmeldung",
                richtig: true
            },
            {
                text: "Die Frist für den vollständigen Abschluss",
                richtig: false
            }
        ],
        hinweis: "Die persönliche Rückmeldung folgt nach 12 Minuten, das nächste Update eine Minute vor dem vereinbarten Termin. Die Wiederherstellung um 10:06 kommt sechs Minuten zu spät, der Abschluss um 10:18 drei Minuten zu spät.",
        lernfelder: ["lf06"],
        themen: ["sla"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q007",
        frage: "Eine Lehrkraft kann nach einem Raumwechsel nicht drucken. Der First Level hat eine freigegebene Anleitung für die Druckerzuordnung. Was gehört zu seiner Erstbearbeitung?",
        antworten: [
            {
                text: "Die Treiberverteilung für die gesamte Schule anpassen.",
                richtig: false
            },
            {
                text: "Eine neue Druckerfreigabe für den Raum beantragen.",
                richtig: false
            },
            {
                text: "Die zentrale Warteschlange vom Serverteam prüfen lassen.",
                richtig: false
            },
            {
                text: "Die Zuordnung prüfen und einen Testdruck starten.",
                richtig: true
            }
        ],
        hinweis: "Der Raumwechsel spricht dafür, zuerst die Zuordnung am Arbeitsplatz zu prüfen. Der First Level kann den bekannten Ablauf selbst anwenden und die Wirkung direkt testen.",
        lernfelder: ["lf06"],
        themen: ["first-level-support"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q008",
        frage: "Welche Weitergabe ist nach diesen Befunden fachlich begründet?",
        beispiel: {
            titel: "HD-108 · WLAN in Raum B",
            felder: [
                ["Befund", "Sechs Notebooks finden in Raum B das Schul-WLAN nicht."],
                ["Gegenprobe", "Dieselben Geräte verbinden sich in Raum A und öffnen das Lernportal."],
                ["Zuständigkeit", "Der First Level hat die Clientprüfungen abgeschlossen. Die Funkinfrastruktur betreut der Second Level."]
            ]
        },
        antworten: [
            {
                text: "Den Notebook-Support die Funkadapter einzeln prüfen lassen.",
                richtig: false
            },
            {
                text: "Dem WLAN-Team die Prüfung des betroffenen Access Points übergeben.",
                richtig: true
            },
            {
                text: "Den Internetanbieter um eine Prüfung des Standortanschlusses bitten.",
                richtig: false
            },
            {
                text: "Dem Anwendungsbetrieb die Prüfung des Lernportals übertragen.",
                richtig: false
            }
        ],
        hinweis: "Ein ganzer Raum ist betroffen, nebenan funktionieren dieselben Geräte. Das grenzt die Störung auf die örtliche WLAN-Versorgung ein. Das WLAN-Team kann den Access Point prüfen. Ob er defekt ist, bleibt offen.",
        lernfelder: ["lf06"],
        themen: ["second-level-support", "eskalation"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf06q009",
        frage: "Bei welchen Befunden greift die geltende Eskalationsregel? Beurteile jede Möglichkeit für sich.",
        beispiel: {
            titel: "HD-109 · Übergaberegel",
            felder: [
                ["Fachliche Grenze", "Weitergeben, sobald die benötigte Maßnahme ausschließlich beim Fachteam liegt."],
                ["Zeitgrenze", "Bei 20 Minuten ohne erste Diagnose eskalieren."]
            ]
        },
        antworten: [
            {
                text: "Die nötige Freigabe am Server liegt beim Fachteam.",
                richtig: true
            },
            {
                text: "Ein zweiter Anruf geht zum bereits erfassten Ticket ein.",
                richtig: false
            },
            {
                text: "Der Fall ist seit zwölf Minuten in Bearbeitung.",
                richtig: false
            },
            {
                text: "Die erste Diagnose steht nach 20 Minuten noch aus.",
                richtig: true
            }
        ],
        hinweis: "Für die Serverfreigabe fehlt die Zuständigkeit. Auch die vereinbarte Grenze ohne Diagnose löst die Weitergabe aus. Ein weiterer Anruf oder zwölf Minuten Bearbeitungszeit reichen dafür jeweils nicht aus.",
        lernfelder: ["lf06"],
        themen: ["eskalation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q010",
        frage: "Im Ticket steht „Seit heute ist alles langsam“. Welcher erste Schritt liefert einen messbaren Ausgangswert für die spätere Gegenprobe?",
        antworten: [
            {
                text: "Die Versionsnummer des Betriebssystems mit dem Inventar abgleichen.",
                richtig: false
            },
            {
                text: "Die Zahl der eingegangenen Meldungen mit gestern vergleichen.",
                richtig: false
            },
            {
                text: "Einen betroffenen Vorgang benennen lassen und seine Dauer messen.",
                richtig: true
            },
            {
                text: "Den letzten erfolgreichen Start des Rechners im Protokoll ermitteln.",
                richtig: false
            }
        ],
        hinweis: "Eine konkrete Tätigkeit und ihre Dauer machen das Symptom überprüfbar. Nach einer Änderung kannst du denselben Vorgang unter vergleichbaren Bedingungen erneut messen.",
        lernfelder: ["lf06"],
        themen: ["fehlersuche-support"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q011",
        frage: "Ein Nutzer meldet „Das Internet geht nicht“. Welche Rückfragen klären direkt den Umfang, den Beginn oder die betroffenen Dienste?",
        antworten: [
            {
                text: "„Funktioniert eine andere Webseite am selben PC?“",
                richtig: true
            },
            {
                text: "„Wann hat der Zugriff zuletzt funktioniert?“",
                richtig: true
            },
            {
                text: "„Welche Browserversion ist auf dem PC installiert?“",
                richtig: false
            },
            {
                text: "„Passiert dasselbe an einem zweiten PC im Raum?“",
                richtig: true
            }
        ],
        hinweis: "Andere Ziele und ein Vergleichsgerät grenzen Dienst und Reichweite ein. Der letzte erfolgreiche Zugriff hilft bei der zeitlichen Eingrenzung. Die Browserversion kann später wichtig sein, beantwortet diese drei Fragen aber nicht.",
        lernfelder: ["lf06"],
        themen: ["fehlersuche-support", "anwenderkommunikation", "ticketaufnahme"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q012",
        frage: "Welche Schritte sind durch die momentane Sitzungsfreigabe abgedeckt?",
        beispiel: {
            titel: "HD-112 · Fernhilfe am Drucker",
            felder: [
                ["Freigabe", "Bild des betroffenen Anwendungsfensters und telefonische Anleitung."],
                ["Steuerung", "Für Maus und Tastatur ist eine weitere Freigabe erforderlich."]
            ]
        },
        antworten: [
            {
                text: "Den Druckertreiber über die Fernsteuerung aktualisieren.",
                richtig: false
            },
            {
                text: "Die sichtbare Meldung im freigegebenen Fenster lesen.",
                richtig: true
            },
            {
                text: "Die Nutzerin beim Öffnen der Druckansicht anleiten.",
                richtig: true
            },
            {
                text: "Die Druckereinstellungen per Fernsteuerung öffnen.",
                richtig: false
            }
        ],
        hinweis: "In dieser Sitzung darf der Support zusehen und anleiten. Die Nutzerin bedient den PC. Für eigene Eingaben wäre die gesonderte Freigabe der Steuerung nötig.",
        lernfelder: ["lf06"],
        themen: ["remote-support"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q013",
        frage: "Welche Rückmeldung nennt den gesicherten Stand und die nächste Zusage, ohne eine Ursache vorwegzunehmen?",
        beispiel: {
            titel: "HD-113 · Anmeldung am Schulportal",
            felder: [
                ["Bestätigt", "Die Anmeldung schlägt fehl. Die Ursache wird untersucht."],
                ["Zugesagt", "Nächste Statusmeldung um 11 Uhr."]
            ]
        },
        antworten: [
            {
                text: "„Wir prüfen den Serverausfall und melden uns um 11 Uhr erneut.“",
                richtig: false
            },
            {
                text: "„Die Anmeldung ist gestört. Um 11 Uhr geht es wieder.“",
                richtig: false
            },
            {
                text: "„Die Anmeldung ist gestört. Wir melden uns nach Abschluss der Reparatur.“",
                richtig: false
            },
            {
                text: "„Wir prüfen die Anmeldung. Um 11 Uhr gibt es einen neuen Stand.“",
                richtig: true
            }
        ],
        hinweis: "Bestätigt ist die gestörte Anmeldung. Die Ursache ist noch offen. Um 11 Uhr ist eine Nachricht zugesagt, kein Reparaturtermin.",
        lernfelder: ["lf06"],
        themen: ["anwenderkommunikation"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q014",
        frage: "Eine Kollegin sucht eine geprüfte Schrittfolge, die sie bei derselben Meldung an anderen Standorten wiederverwenden kann. Welcher Eintrag ist dafür am besten geeignet?",
        antworten: [
            {
                text: "Ein Wissensartikel mit Voraussetzungen, Lösung und Gegenprobe",
                richtig: true
            },
            {
                text: "Ein Ticket mit Fehlercode, betroffener Version und Lösungsstatus",
                richtig: false
            },
            {
                text: "Ein Testprotokoll mit Fehlerbild, Testumgebung und Messwerten",
                richtig: false
            },
            {
                text: "Ein Änderungsantrag mit Lösungsentwurf und geplanter Freigabe",
                richtig: false
            }
        ],
        hinweis: "Der Wissensartikel erklärt, wann die Lösung passt, wie sie umgesetzt wird und woran man den Erfolg erkennt. Ein Lösungsstatus, einzelne Messwerte oder ein geplanter Eingriff liefern noch keine geprüfte Anleitung.",
        lernfelder: ["lf06"],
        themen: ["wissensdatenbank"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q015",
        frage: "Welche Angaben kannst du nach dem Test als durchgeführte Maßnahme oder beobachtetes Ergebnis ins Ticket übernehmen?",
        beispiel: {
            titel: "HD-115 · Aufträge bleiben stehen",
            felder: [
                ["09:05 Uhr", "Warteschlange angehalten vorgefunden und wieder freigegeben."],
                ["09:08 Uhr", "Testseite vom betroffenen PC liegt im Ausgabefach."]
            ]
        },
        antworten: [
            {
                text: "Der Druckertreiber hat die Warteschlange blockiert.",
                richtig: false
            },
            {
                text: "Die Druckwarteschlange wurde wieder freigegeben.",
                richtig: true
            },
            {
                text: "Der Druckdienst wurde auf dem Server neu gestartet.",
                richtig: false
            },
            {
                text: "Am betroffenen PC wurde eine Testseite ausgegeben.",
                richtig: true
            }
        ],
        hinweis: "Freigabe und Testdruck sind belegt. Ein Treiberfehler wäre eine Vermutung. Aus dem Entsperren einer Warteschlange folgt kein Neustart des Druckdienstes.",
        lernfelder: ["lf06"],
        themen: ["support-dokumentation"],
        schwierigkeit: "leicht",
        typ: "multiple-choice"
    },
    {
        id: "lf06q016",
        frage: "Welcher Nachweis fehlt für den Abschluss nach dem vereinbarten Ablauf?",
        beispiel: {
            titel: "HD-116 · Druck aus dem Stundenplanprogramm",
            felder: [
                ["Bearbeitung", "Zuordnung korrigiert und dokumentiert. Gerätetestseite erfolgreich."],
                ["Rückmeldung", "10:40 Uhr · Lehrkraft um erneuten Druck aus dem Programm gebeten."],
                ["Abschlussregel", "Die meldende Person bestätigt den ursprünglichen Arbeitsablauf."]
            ]
        },
        antworten: [
            {
                text: "Der erfolgreiche Testdruck am Gerät durch den Support",
                richtig: false
            },
            {
                text: "Die Dokumentation der vorgenommenen Änderung",
                richtig: false
            },
            {
                text: "Der bestätigte Druck aus dem Stundenplanprogramm",
                richtig: true
            },
            {
                text: "Der Zeitpunkt der Rückmeldung an die betroffene Person",
                richtig: false
            }
        ],
        hinweis: "Eine Gerätetestseite prüft den Drucker selbst. Zum ursprünglichen Fehler gehört auch der Weg aus dem Stundenplanprogramm. Dafür fehlt noch die Bestätigung der meldenden Person.",
        lernfelder: ["lf06"],
        themen: ["abschluss-ticket"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q017",
        frage: "Die Gegenprobe ist erfolgreich. Im Helpdesk wird die Lösung vor der Rückmeldung eingetragen und die Abnahme abgewartet. Welcher Ablauf passt?",
        antworten: [
            {
                text: "Lösung eintragen → informieren → schließen → bestätigen lassen",
                richtig: false
            },
            {
                text: "Lösung eintragen → informieren → bestätigen lassen → schließen",
                richtig: true
            },
            {
                text: "Informieren → bestätigen lassen → Lösung eintragen → schließen",
                richtig: false
            },
            {
                text: "Informieren → Lösung eintragen → schließen → bestätigen lassen",
                richtig: false
            }
        ],
        hinweis: "Die Nutzerin erhält die dokumentierte Lösung und kann sie bestätigen. Erst danach wird das Ticket geschlossen. So bleiben sowohl das Ergebnis als auch die Abnahme nachvollziehbar.",
        lernfelder: ["lf06"],
        themen: ["abschluss-ticket", "support-dokumentation"],
        schwierigkeit: "leicht",
        typ: "single-choice"
    },
    {
        id: "lf06q018",
        frage: "Wie ordnest du die beiden Arbeiten im Ticketsystem ein?",
        beispiel: {
            titel: "HD-118 · Dateidienst",
            felder: [
                ["Vorgang A", "Der Support stellt den Zugriff über ein Ersatzsystem wieder her."],
                ["Vorgang B", "Das Fachteam untersucht die gemeinsame Ursache mehrerer Ausfälle."]
            ]
        },
        antworten: [
            {
                text: "A als Problem, B als Incident",
                richtig: false
            },
            {
                text: "A als Serviceanfrage, B als Problem",
                richtig: false
            },
            {
                text: "A als Incident, B als Änderungsantrag",
                richtig: false
            },
            {
                text: "A als Incident, B als Problem",
                richtig: true
            }
        ],
        hinweis: "Beim Incident steht die schnelle Wiederherstellung des Dienstes im Vordergrund. Im Problemmanagement untersucht das Team eine tatsächliche oder mögliche Ursache, auch wenn der Dienst schon wieder verfügbar ist.",
        lernfelder: ["lf06"],
        themen: ["incident-problem"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf06q019",
        frage: "Welcher nächste Schritt nutzt den Wissensartikel, ohne die Ursache des neuen Ausfalls vorwegzunehmen?",
        beispiel: {
            titel: "HD-119 · Absturz beim Export",
            felder: [
                ["Verlauf", "Drei Abstürze in zwei Tagen, jeweils mit Meldung E17."],
                ["Wissensartikel", "E17 beim Export mit Version 4.1. Lösung nur für 4.1 geprüft."],
                ["Neuer Fall", "Wieder E17 beim Export, diesmal mit Version 4.2."]
            ]
        },
        antworten: [
            {
                text: "Die Lösung für Version 4.1 beim neuen Fall eintragen und die Ursache übernehmen.",
                richtig: false
            },
            {
                text: "Alle Abstürze mit derselben Meldung als einen laufenden Ausfall zählen.",
                richtig: false
            },
            {
                text: "Die Versionen abgleichen und die Absturzprotokolle der Fälle vergleichen.",
                richtig: true
            },
            {
                text: "Den neuen Fall aus der Analyse nehmen, weil die Versionsnummer abweicht.",
                richtig: false
            }
        ],
        hinweis: "Der Artikel gilt bisher für 4.1. Die Meldung allein beweist weder dieselbe Ursache noch zwei verschiedene Ursachen. Vergleiche die Bedingungen und Protokolle, bevor du den Lösungsweg überträgst.",
        lernfelder: ["lf06"],
        themen: ["incident-problem", "wissensdatenbank", "fehlersuche-support"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf06q020",
        frage: "Welche Aussagen kannst du der Anwenderin nach dem Vergleich als gesicherte Ergebnisse mitteilen?",
        beispiel: {
            titel: "HD-120 · Bericht öffnet sich nicht",
            felder: [
                ["Test 1", "Browser A meldet beim Öffnen einen Fehler."],
                ["Test 2", "Auf demselben PC öffnet Browser B mit demselben Konto denselben Bericht."],
                ["Stand", "Keine weiteren Tests oder Änderungen."]
            ]
        },
        antworten: [
            {
                text: "„Der Aufruf klappt im zweiten Browser am selben Arbeitsplatz.“",
                richtig: true
            },
            {
                text: "„Der Fehler liegt an einer Erweiterung Ihres ersten Browsers.“",
                richtig: false
            },
            {
                text: "„Mit Ihrem Konto lässt sich der Bericht grundsätzlich öffnen.“",
                richtig: true
            },
            {
                text: "„Die Daten auf dem Server wurden zwischen den Tests repariert.“",
                richtig: false
            }
        ],
        hinweis: "Der Vergleich belegt den erfolgreichen Zugriff mit demselben Konto im zweiten Browser. Eine Erweiterung kommt als Ursache infrage, wurde aber noch nicht einzeln geprüft. Eine Serverreparatur ist ebenfalls nicht belegt.",
        lernfelder: ["lf06"],
        themen: ["support-dokumentation", "fehlersuche-support", "anwenderkommunikation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q021",
        frage: "Wie ordnest du den Auftrag ein und wann muss er nach der angegebenen Vereinbarung erfüllt sein?",
        beispiel: {
            titel: "HD-121 · Softwarebestellung",
            felder: [
                ["Eingang", "Montag, 15:00 Uhr. Ein freigegebenes Programm wird erstmals bestellt."],
                ["Servicezeit", "Montag bis Freitag, 08:00 bis 17:00 Uhr. Keine Feiertage."],
                ["Vereinbarung", "Katalogsoftware binnen vier Servicestunden ab Eingang bereitstellen."]
            ]
        },
        antworten: [
            {
                text: "Es handelt sich um eine Störung der vorhandenen Installation.",
                richtig: false
            },
            {
                text: "Es handelt sich um eine bestellte Standardleistung.",
                richtig: true
            },
            {
                text: "Die Bereitstellung ist spätestens am Dienstag um 10 Uhr fällig.",
                richtig: true
            },
            {
                text: "Die Bereitstellung ist spätestens am Montag um 19 Uhr fällig.",
                richtig: false
            }
        ],
        hinweis: "Es geht um eine Erstinstallation aus dem Katalog. Montag von 15 bis 17 Uhr zählen zwei Servicestunden. Die übrigen zwei Stunden laufen am Dienstag von 8 bis 10 Uhr.",
        lernfelder: ["lf06"],
        themen: ["serviceanfragen", "sla"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q022",
        frage: "Was muss der First Level um 14:56 Uhr tun, damit beide Vorgaben eingehalten werden?",
        beispiel: {
            titel: "HD-122 · Anmeldung gestört",
            felder: [
                ["Eingang", "14:36 Uhr, automatische Eingangsbestätigung gesendet."],
                ["SLA", "Persönliche Antwort des First Levels binnen 30 Minuten ab Eingang."],
                ["Interne Regel", "Zehn Minuten vor Fristende die Teamleitung informieren, falls noch keine persönliche Antwort erfolgt ist."],
                ["Stand", "Noch keine persönliche Antwort. Die Servicezeit läuft durch."]
            ]
        },
        antworten: [
            {
                text: "Die Eingangsbestätigung als Reaktion werten und den Fall weiter prüfen.",
                richtig: false
            },
            {
                text: "Den Fall jetzt weiterleiten und die erste Antwort dem nächsten Team überlassen.",
                richtig: false
            },
            {
                text: "Bis 15:06 Uhr selbst prüfen und dann die Teamleitung benachrichtigen.",
                richtig: false
            },
            {
                text: "Die Teamleitung jetzt informieren und bis 15:06 Uhr persönlich antworten.",
                richtig: true
            }
        ],
        hinweis: "Ab 14:36 Uhr laufen 30 Minuten bis 15:06 Uhr. Zehn Minuten vor Ablauf ist die Teamleitung zu informieren. Eine automatische Nachricht oder ein interner Teamwechsel erfüllt die zugesagte persönliche Antwort nicht.",
        lernfelder: ["lf06"],
        themen: ["sla", "first-level-support"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf06q023",
        frage: "Welches Team sollte die weiterführende Diagnose übernehmen? Nutze die beiden Gegenproben und die Zuständigkeiten im Ticket.",
        beispiel: {
            titel: "HD-123 · Drucken im Lehrerzimmer",
            felder: [
                ["Befund", "Konto A kann von PC-1 und PC-2 nicht auf D-4 drucken."],
                ["Gegenprobe", "Konto B druckt von PC-1 auf D-4. Beide PCs erreichen die Warteschlange."],
                ["Aufgabenteilung", "First Level hat die lokale Einrichtung geprüft. Kontenverwaltung betreut Druckrechte, Druckerservice die Hardware."]
            ]
        },
        antworten: [
            {
                text: "Den Fall mit beiden Testergebnissen an die Kontenverwaltung geben.",
                richtig: true
            },
            {
                text: "Den Fall mit beiden Testergebnissen an das Arbeitsplatzteam geben.",
                richtig: false
            },
            {
                text: "Den Fall mit beiden Testergebnissen an den Netzwerkbetrieb geben.",
                richtig: false
            },
            {
                text: "Den Fall mit beiden Testergebnissen an den Druckerservice geben.",
                richtig: false
            }
        ],
        hinweis: "Die Störung folgt dem betroffenen Konto auf einen zweiten PC. Ein Vergleichskonto kann am ersten Rechner drucken. Der nächste gezielte Schritt ist die Prüfung der kontobezogenen Druckberechtigung. Die Ursache steht damit noch nicht fest.",
        lernfelder: ["lf06"],
        themen: ["first-level-support", "second-level-support"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf06q024",
        frage: "Der Second Level übernimmt diesen Fall. Welche Schritte entsprechen der vereinbarten Freigabe für die Fernhilfe?",
        beispiel: {
            titel: "HD-124 · Übergabe der Fernhilfe",
            felder: [
                ["Bisher", "First Level durfte das Fenster ansehen. Die Freigabe endet beim Teamwechsel."],
                ["Auftrag", "Second Level soll das Druckprofil per Fernsteuerung korrigieren."],
                ["Teamregel", "Zugriff je Sitzung und Rolle freigeben. Änderungen mit Nachtest festhalten."]
            ]
        },
        antworten: [
            {
                text: "Die Freigabe des First Levels für den Steuerungswechsel übernehmen.",
                richtig: false
            },
            {
                text: "Eine eigene Freigabe für die Fernsteuerung einholen.",
                richtig: true
            },
            {
                text: "Die Änderung auf das hinterlegte Druckprofil begrenzen.",
                richtig: true
            },
            {
                text: "Die Änderung und den anschließenden Test im Ticket vermerken.",
                richtig: true
            }
        ],
        hinweis: "Die bisherige Freigabe umfasst nur die Ansicht und endet beim Teamwechsel. Der Second Level braucht vor der Bedienung eine neue Freigabe. Auftrag und Dokumentation bleiben auf das Druckprofil und den Test bezogen.",
        lernfelder: ["lf06"],
        themen: ["second-level-support", "remote-support"],
        schwierigkeit: "schwer",
        typ: "multiple-choice"
    },
    {
        id: "lf06q025",
        frage: "Welche Maßnahmen passen zum vereinbarten Umfang der Fernhilfe?",
        beispiel: {
            titel: "HD-125 · Einweisung per Fernhilfe",
            felder: [
                ["Anliegen", "Eine neue Kollegin möchte den Export einer Abrechnung üben."],
                ["Vereinbart", "Vorführung und eigener Probelauf in der Schulungsumgebung mit fiktiven Daten."]
            ]
        },
        antworten: [
            {
                text: "Die Ansicht mit einem leeren Testdokument vorführen.",
                richtig: true
            },
            {
                text: "Das Testdokument im Produktivsystem exportieren.",
                richtig: false
            },
            {
                text: "Eine Kopie der letzten Abrechnung als Übungsdatei verwenden.",
                richtig: false
            },
            {
                text: "Die Nutzerin den Ablauf mit Beispieldaten wiederholen lassen.",
                richtig: true
            }
        ],
        hinweis: "Für die Übung müssen Umgebung und Daten passen. Auch mit Testdaten ist der Export im Produktivsystem nicht vereinbart. Eine Kopie der letzten echten Abrechnung enthält weiterhin reale Daten.",
        lernfelder: ["lf06"],
        themen: ["remote-support", "serviceanfragen"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q026",
        frage: "Welche Ergänzungen liefern der nächsten Schicht neue, überprüfte Informationen über den wiederkehrenden Fehler?",
        beispiel: {
            titel: "HD-126 · Abbruch im Inventarprogramm",
            felder: [
                ["Im Ticket", "PC-09, Abbruch E41 um 08:30 Uhr. Nach Neustart um 08:35 Uhr wieder nutzbar."],
                ["Nachtrag", "Bis 09:00 Uhr störungsfrei, dann erneut E41. Ein Kollege vermutet den Server."]
            ]
        },
        antworten: [
            {
                text: "Den zweiten Ausfall mit Uhrzeit und Fehlercode ergänzen.",
                richtig: true
            },
            {
                text: "Den Neustart als dauerhaft bestätigte Lösung eintragen.",
                richtig: false
            },
            {
                text: "Den vermuteten Serverfehler als festgestellte Ursache melden.",
                richtig: false
            },
            {
                text: "Die Dauer bis zum erneuten Abbruch nach dem Neustart angeben.",
                richtig: true
            }
        ],
        hinweis: "Der zweite Vorfall und die 25 Minuten bis dahin lassen sich nachprüfen. Die Wiederkehr spricht gegen eine dauerhafte Lösung. Für einen Serverfehler fehlt ein eigener Befund.",
        lernfelder: ["lf06"],
        themen: ["ticketsystem", "ticketaufnahme"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q027",
        frage: "Welche Entscheidung entspricht dem Eskalationsplan um 09:20 Uhr?",
        beispiel: {
            titel: "HD-127 · Warenwirtschaft",
            felder: [
                ["09:00 Uhr", "P1 wegen Stillstand des gesamten Versands. Wiederherstellung binnen 30 Minuten ab Eingang."],
                ["09:10 Uhr", "Second Level hat übernommen. Der Versand steht weiter still."],
                ["09:20 Uhr", "Noch 20 Minuten bis zur erwarteten Wiederherstellung."],
                ["Regel", "Bei absehbarer Fristüberschreitung sofort zusätzlich die Bereitschaft einschalten."]
            ]
        },
        antworten: [
            {
                text: "Bis 09:30 Uhr abwarten und dann die Bereitschaft informieren.",
                richtig: false
            },
            {
                text: "P1 beibehalten und die Bereitschaft jetzt zusätzlich einschalten.",
                richtig: true
            },
            {
                text: "Auf P2 umstellen und die Zeit ab Übergabe an das Fachteam zählen.",
                richtig: false
            },
            {
                text: "P1 beibehalten und bis zum Ende der Reparatur um 09:40 Uhr warten.",
                richtig: false
            }
        ],
        hinweis: "Die Frist endet um 09:30 Uhr. Um 09:20 Uhr bleiben zehn Minuten, die Reparatur dauert voraussichtlich noch zwanzig. Damit greift die zusätzliche Eskalation schon jetzt. Die Übergabe um 09:10 Uhr setzt die Frist nicht zurück.",
        lernfelder: ["lf06"],
        themen: ["priorisierung", "eskalation"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf06q028",
        frage: "Welche Inhalte gehören nach dieser Vorgabe in den wiederverwendbaren Wissensartikel?",
        beispiel: {
            titel: "HD-128 · Lösung für den Exportfehler",
            felder: [
                ["Stand", "Der Test mit der Nutzerin war erfolgreich. Der Fallverlauf ist im Ticket dokumentiert."],
                ["Redaktion", "Andere Teams sollen die Lösung ohne Zugriff auf dieses Ticket auswählen, anwenden und überprüfen können."]
            ]
        },
        antworten: [
            {
                text: "Die betroffene Programmversion und das Fehlerbild",
                richtig: true
            },
            {
                text: "Die Prüfschritte ausschließlich als Link zum internen Ticket",
                richtig: false
            },
            {
                text: "Die geprüften Schritte zur Behebung des Fehlers",
                richtig: true
            },
            {
                text: "Die Gegenprobe mit dem erwarteten Ergebnis",
                richtig: true
            }
        ],
        hinweis: "Der Artikel muss ohne Zugriff auf das ursprüngliche Ticket verständlich sein. Version und Symptom grenzen den Anwendungsfall ein. Schritte und Gegenprobe zeigen, wie die Lösung angewendet und geprüft wird.",
        lernfelder: ["lf06"],
        themen: ["wissensdatenbank", "abschluss-ticket"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q029",
        frage: "Wie viele Incidents und welche ergänzende Untersuchung ergeben sich nach der Zählregel?",
        beispiel: {
            titel: "HD-129 · Ausfälle im Schulportal",
            felder: [
                ["Montag", "Drei Meldungen zum Ausfall von 08:00 bis 08:20 Uhr. Betrieb danach bestätigt."],
                ["Mittwoch", "Zwei Meldungen zum erneuten Ausfall von 10:00 bis 10:15 Uhr."],
                ["Zählregel", "Ein Incident je zusammenhängendem Ausfall. Gleichartige Wiederholungen in einem Problemvorgang untersuchen."]
            ]
        },
        antworten: [
            {
                text: "Fünf Incidents und eine gemeinsame Ursachenanalyse",
                richtig: false
            },
            {
                text: "Ein Incident und zwei getrennte Ursachenanalysen",
                richtig: false
            },
            {
                text: "Zwei Incidents und eine gemeinsame Ursachenanalyse",
                richtig: true
            },
            {
                text: "Drei Incidents und eine gemeinsame Ursachenanalyse",
                richtig: false
            }
        ],
        hinweis: "Montag bilden drei Meldungen ein Ausfallereignis. Nach der bestätigten Wiederherstellung beginnt am Mittwoch ein zweites Ereignis mit zwei Meldungen. Beide lassen sich für eine gemeinsame Ursachenanalyse verknüpfen.",
        lernfelder: ["lf06"],
        themen: ["incident-problem"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf06q030",
        frage: "Welche Zuordnung passt zu den beiden Anliegen in dieser Nachricht?",
        beispiel: {
            titel: "HD-130 · Zwei Drucker",
            felder: [
                ["Nachricht", "„Mein bisheriger Drucker D-3 druckt seit heute nicht mehr. Bitte gebt mir zusätzlich den erstmals benötigten Zugriff auf D-5.“"]
            ]
        },
        antworten: [
            {
                text: "Der Ausfall ist eine Störung, die neue Freigabe eine Serviceanfrage.",
                richtig: true
            },
            {
                text: "Der Ausfall ist eine Serviceanfrage, die neue Freigabe eine Störung.",
                richtig: false
            },
            {
                text: "Beide Anliegen sind Störungen desselben Druckdienstes.",
                richtig: false
            },
            {
                text: "Beide Anliegen sind Serviceanfragen zur Druckerzuordnung.",
                richtig: false
            }
        ],
        hinweis: "Der bisher genutzte Drucker funktioniert nicht mehr wie vorgesehen. Die Freigabe für einen weiteren Drucker ist dagegen eine zusätzliche Leistung. Beide Anliegen können daher unterschiedliche Bearbeitungswege haben.",
        lernfelder: ["lf06"],
        themen: ["serviceanfragen", "incident-problem"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf06q031",
        frage: "Welche Ergänzungen helfen bei der Eingrenzung und fehlen im bisherigen Ticket?",
        beispiel: {
            titel: "HD-131 · Drucker geht nicht",
            felder: [
                ["Bereits erfasst", "Name, Durchwahl und Kennung des meldenden PCs."],
                ["Freitext", "„Drucken klappt nicht.“"]
            ]
        },
        antworten: [
            {
                text: "Gerätenummer und Standort des Druckers",
                richtig: true
            },
            {
                text: "Name und Durchwahl der meldenden Person",
                richtig: false
            },
            {
                text: "Genaue Meldung und Zeitpunkt des ersten Fehlers",
                richtig: true
            },
            {
                text: "Ergebnis eines Testdrucks von einem zweiten Arbeitsplatz",
                richtig: true
            }
        ],
        hinweis: "Das Gerät, das genaue Fehlerbild und der Vergleich an einem zweiten PC fehlen noch. Der Vergleich hilft, ein Arbeitsplatzproblem von einer gemeinsamen Störung zu unterscheiden. Die Kontaktdaten liegen bereits vor.",
        lernfelder: ["lf06"],
        themen: ["ticketaufnahme", "ticketsystem"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q032",
        frage: "Welche Einstufung folgt aus der vorgegebenen Regel für die beiden gleichzeitig eingegangenen Tickets?",
        beispiel: {
            titel: "Eingang um 09:00 Uhr · Versandlager",
            felder: [
                ["Ticket A", "Der Bürodrucker für 24 Personen fällt aus. Nebendrucker nutzbar, Abgabe um 11 Uhr."],
                ["Ticket B", "Der einzige Etikettendrucker am Versandplatz fällt aus. Abholung um 09:15 Uhr, kein Ersatz."],
                ["Prioritätsregel", "P1 bei blockiertem Versand und weniger als 30 Minuten bis zur Abholung, sonst P2."]
            ]
        },
        antworten: [
            {
                text: "A und B sind P1, weil für beide heute eine Frist gilt.",
                richtig: false
            },
            {
                text: "A ist P1, B ist P2, weil A mehr Personen betrifft.",
                richtig: false
            },
            {
                text: "A und B sind P2, weil jeweils ein einzelnes Gerät betroffen ist.",
                richtig: false
            },
            {
                text: "A ist P2, B ist P1, weil nur B den Versand jetzt blockiert.",
                richtig: true
            }
        ],
        hinweis: "Bei A gibt es einen funktionierenden Ersatz. Bei B blockiert ein einzelner Arbeitsplatz den gesamten fristgebundenen Versand. Nach dieser Regel entscheidet die Auswirkung auf den Geschäftsprozess.",
        lernfelder: ["lf06"],
        themen: ["priorisierung", "ticketsystem"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf06q033",
        frage: "Wann endet die Frist für die erste persönliche Reaktion nach dem vereinbarten Servicekalender?",
        beispiel: {
            titel: "HD-133 · Kritische Störung",
            felder: [
                ["Eingang", "Freitag, 16:50 Uhr"],
                ["SLA", "Erste persönliche Reaktion innerhalb von 30 Serviceminuten ab Eingang."],
                ["Servicezeit", "Montag bis Freitag, 08:00 bis 17:00 Uhr. Montag ist ein regulärer Arbeitstag."]
            ]
        },
        antworten: [
            {
                text: "Freitag um 17:20 Uhr",
                richtig: false
            },
            {
                text: "Montag um 08:20 Uhr",
                richtig: true
            },
            {
                text: "Montag um 08:30 Uhr",
                richtig: false
            },
            {
                text: "Montag um 08:10 Uhr",
                richtig: false
            }
        ],
        hinweis: "Am Freitag zählen von 16:50 bis 17:00 Uhr zehn Minuten. Die übrigen 20 Minuten laufen am Montag ab 08:00 Uhr. Die Reaktionsfrist ist von der Frist für die vollständige Lösung zu unterscheiden.",
        lernfelder: ["lf06"],
        themen: ["sla", "priorisierung"],
        schwierigkeit: "mittel",
        typ: "single-choice"
    },
    {
        id: "lf06q034",
        frage: "Welche Übergabe nutzt die bisherigen Tests für den nächsten gezielten Prüfschritt? Das Ticket geht vollständig mit.",
        beispiel: {
            titel: "HD-134 · Drucker D-7",
            felder: [
                ["Auswirkung", "Das Sekretariat kann keine Zeugnisse drucken."],
                ["First Level", "Zwei Konten an PC-12 und PC-15 getestet. Lokale Testseite am Drucker erfolgreich."],
                ["Befund", "Beide Aufträge stehen in der gemeinsamen Warteschlange. Die Clientprüfungen sind abgeschlossen."]
            ]
        },
        antworten: [
            {
                text: "Clientteam beauftragen, die Treiberversionen beider PCs zu vergleichen.",
                richtig: false
            },
            {
                text: "Vor-Ort-Service beauftragen, das Druckwerk mit der Gerätetestseite zu prüfen.",
                richtig: false
            },
            {
                text: "Serverteam beauftragen, die zentrale Warteschlange von D-7 zu prüfen.",
                richtig: true
            },
            {
                text: "Kontenteam beauftragen, die Druckrechte des ersten Kontos zu prüfen.",
                richtig: false
            }
        ],
        hinweis: "Mehrere PCs und Konten sind betroffen. Die lokale Testseite gelingt und die Aufträge bleiben zentral stehen. Das Serverteam kann die gemeinsame Warteschlange prüfen. Übernimm Gerätekennung, Auswirkungen, bisherige Tests und die offene Frage in die Übergabe.",
        lernfelder: ["lf06"],
        themen: ["first-level-support", "second-level-support", "eskalation", "support-dokumentation"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf06q035",
        frage: "Du vermutest einen Fehler im Browserprofil. Welcher Vergleich grenzt diese Vermutung am besten ein?",
        beispiel: {
            titel: "HD-135 · Interne Webseite",
            felder: [
                ["Störung", "Die Inventarseite bleibt im Browser der Nutzerin weiß."],
                ["Umfang", "Die Seite läuft bei den anderen im Büro. Andere Seiten öffnen sich am betroffenen PC."],
                ["Vergleich", "Gleicher Browser und dieselbe Version stehen auf allen PCs bereit."]
            ]
        },
        antworten: [
            {
                text: "Im gleichen Browser am PC ein frisches Profil mit demselben Konto testen.",
                richtig: true
            },
            {
                text: "Im gleichen Browser an einem anderen PC mit demselben Konto testen.",
                richtig: false
            },
            {
                text: "Am gleichen PC ein anderes Konto im bisherigen Browserprofil verwenden.",
                richtig: false
            },
            {
                text: "Mit dem ursprünglichen Profil und Konto den Internetzugang wechseln.",
                richtig: false
            }
        ],
        hinweis: "Ein frisches Profil bei gleichem Browser, Konto und Gerät verändert gezielt die Profilumgebung. Bei Erfolg lässt sich dort weiter eingrenzen, etwa bei Erweiterungen oder gespeicherten Websitedaten. Ein einzelner Test benennt noch keine genaue Ursache.",
        lernfelder: ["lf06"],
        themen: ["fehlersuche-support", "ticketaufnahme"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    },
    {
        id: "lf06q036",
        frage: "Welche Angaben gehören nach der Sitzungsregel in die Abschlussnotiz?",
        beispiel: {
            titel: "HD-136 · Fernhilfe abgeschlossen",
            felder: [
                ["Verlauf", "Papierformat korrigiert, Testdruck erfolgreich, Nutzerin bestätigt das Ergebnis. Verbindung um 11:42 Uhr beendet."],
                ["Teamregel", "Die nächste Schicht muss Änderung, Erfolg und Sitzungsende nachvollziehen können. Es genügen die dazu nötigen Angaben."]
            ]
        },
        antworten: [
            {
                text: "Die geänderte Druckervoreinstellung und das Ergebnis des Testdrucks",
                richtig: true
            },
            {
                text: "Die beim Verbindungsaufbau verwendete Bildschirmauflösung",
                richtig: false
            },
            {
                text: "Die Rückmeldung der Nutzerin und das Ende der Fernverbindung",
                richtig: true
            },
            {
                text: "Die Liste der weiteren im Profil eingerichteten Drucker",
                richtig: false
            }
        ],
        hinweis: "Die nächste Schicht kann die Änderung, den erfolgreichen Druck und das Sitzungsende anhand der beiden Einträge nachvollziehen. Bildschirmauflösung und weitere Drucker tragen dazu nichts bei.",
        lernfelder: ["lf06"],
        themen: ["remote-support", "support-dokumentation", "anwenderkommunikation"],
        schwierigkeit: "mittel",
        typ: "multiple-choice"
    },
    {
        id: "lf06q037",
        frage: "Welche Schlussfolgerung gehört nach diesem Vergleich in den Problemvorgang?",
        beispiel: {
            titel: "Problemvorgang · Wiederkehrende Abbrüche",
            felder: [
                ["Zeitraum", "Eine Woche, vergleichbare Nutzung der Geräte."],
                ["Version A", "6 von 40 Geräten betroffen."],
                ["Version B", "4 von 10 Geräten betroffen."],
                ["Wissensstand", "Nach einem Neustart läuft die Anwendung wieder. Die Ursache ist offen."]
            ]
        },
        antworten: [
            {
                text: "Version A stärker gewichten, weil dort mehr einzelne Geräte ausgefallen sind.",
                richtig: false
            },
            {
                text: "Die höhere Quote bei B vermerken und die Protokolle beider Gruppen vergleichen.",
                richtig: true
            },
            {
                text: "Die Quote beider Versionen mit allen 50 Geräten als jeweiliger Bezugsgröße ermitteln.",
                richtig: false
            },
            {
                text: "Version B als Ursache eintragen und den Neustart als dauerhafte Lösung dokumentieren.",
                richtig: false
            }
        ],
        hinweis: "Vier von zehn Geräten mit B sind betroffen, bei A sechs von vierzig. Das entspricht 40 Prozent gegenüber 15 Prozent. Die Häufung rechtfertigt einen gezielten Vergleich, beweist aber keine Ursache. Der Neustart bleibt vorerst eine Zwischenlösung.",
        lernfelder: ["lf06"],
        themen: ["incident-problem", "fehlersuche-support", "wissensdatenbank", "support-dokumentation"],
        schwierigkeit: "schwer",
        typ: "single-choice"
    }
];
