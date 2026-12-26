const startQuizButton =
    document.getElementById("start-quiz-button");

const startLernfelderButton =
    document.getElementById("start-lernfelder-button");
const mobileMenuButton =
    document.getElementById("mobile-menu-button");
const antwortPruefenButton =
    document.getElementById("antwort-pruefen");
const hauptnavigation =
    document.getElementById("hauptnavigation");
const darkmodeButton =
    document.getElementById("darkmode-button");
const frageAnzeige = document.getElementById("frage");
const quizBeispiel = document.getElementById("quiz-beispiel");
const antwortHinweis = document.getElementById("antwort-hinweis");
const antwortButtons = document.querySelectorAll("#antworten button");
const ergebnis = document.getElementById("ergebnis");
const punkteAnzeige = document.getElementById("punkte");
const naechsteFrageButton = document.getElementById("naechste-frage");
const kategorieButtons = document.querySelectorAll(".kategorie-button");

const kategorieTitel = document.getElementById("kategorie-titel");

const lernfelderListe = document.getElementById("lernfelder-liste");

const fortschrittAnzeige = document.getElementById("fortschritt");
const quizAuswertung =
    document.getElementById("quiz-auswertung");

let aktiveFragen = netzwerkFragen;
// Nur ein explizit aus einem Modul gestartetes Quiz meldet Antworten an den Lernpfad.
let quizBegleitung = null;
// Freie Runden bleiben im aktuellen Tab und ändern weder Modulstand noch Sicherung.
let freieRunde = null;
let letzteSchnellquizIds = new Set();
const alleFragen = [
    ...netzwerkFragen,
    ...programmierungFragen,
    ...lf01Fragen,
    ...lf02Fragen,
    ...lf04Fragen,
    ...lf06Fragen,
    ...lf07Fragen,
    ...lf08Fragen,
    ...lf09Fragen,
    ...lf10bFragen,
    ...lf11bFragen,
    ...lf12bFragen
];
function fragenMischen(fragen) {

    const gemischteFragen = [...fragen];

    for (let i = gemischteFragen.length - 1; i > 0; i--) {

        const zufallsIndex =
            Math.floor(Math.random() * (i + 1));

        [
            gemischteFragen[i],
            gemischteFragen[zufallsIndex]
        ] = [
            gemischteFragen[zufallsIndex],
            gemischteFragen[i]
        ];

    }

    return gemischteFragen;
}

function antwortenMischen(frage) {

    const antworten =
        frage.antworten.map((antwort) => {

            return {
                ...antwort
            };

        });

    for (let i = antworten.length - 1; i > 0; i--) {

        const zufallsIndex =
            Math.floor(Math.random() * (i + 1));

        [
            antworten[i],
            antworten[zufallsIndex]
        ] = [
            antworten[zufallsIndex],
            antworten[i]
        ];
    }

    return antworten;
}

let aktuelleFrage = 0;
let punkte = 0;
let aktuelleAntworten = [];

function lernfelderAnzeigen() {

    lernfelderListe.innerHTML = "";

    lernfelder.forEach((lernfeld) => {

        const karte = document.createElement("button");

        karte.classList.add("lernfeld-karte");

        karte.dataset.lernfeld = lernfeld.id;

        const nummer = document.createElement("span");
        nummer.classList.add("lernfeld-nummer");
        nummer.textContent = lernfeld.nummer;

        const kurzTitel = document.createElement("strong");
        kurzTitel.textContent = lernfeld.kurzTitel;

        const titel = document.createElement("span");
        titel.classList.add("lernfeld-titel");
        titel.textContent = lernfeld.titel;

        karte.appendChild(nummer);
        karte.appendChild(kurzTitel);
        karte.appendChild(titel);

        karte.addEventListener("click", () => {

            lernfeldDetailsAnzeigen(lernfeld);

        });

        lernfelderListe.appendChild(karte);

    });

}


function lernfeldDetailsAnzeigen(lernfeld) {
    lernfelderListe.innerHTML = "";

    const zurueckButton = document.createElement("button");
    zurueckButton.textContent = "← Zurück zu den Lernfeldern";
    zurueckButton.classList.add("zurueck-button");
    zurueckButton.addEventListener("click", () => menueOeffnen("lernfelder-bereich"));

    const nummer = document.createElement("p");
    nummer.classList.add("lernfeld-detail-nummer");
    nummer.textContent = lernfeld.nummer;

    const titel = document.createElement("h2");
    titel.textContent = lernfeld.titel;

    const beschreibung = document.createElement("p");
    beschreibung.textContent =
        lernfeld.beschreibung ||
        "Für dieses Lernfeld werden die Inhalte noch ergänzt.";

    const lernfeldFragen = findeFragenFuerLernfeld(lernfeld.id);
    const lernfeldQuizButton = document.createElement("button");
    lernfeldQuizButton.classList.add("lernfeld-quiz-button");

    if (lernfeldFragen.length > 0) {
        lernfeldQuizButton.textContent =
            `Gesamtes ${lernfeld.nummer}-Quiz starten (${lernfeldFragen.length} Fragen)`;

        lernfeldQuizButton.addEventListener("click", () => {
            lernfeldQuizStarten(lernfeld);
        });
    } else {
        lernfeldQuizButton.textContent =
            "Noch keine Quizfragen für dieses Lernfeld";
        lernfeldQuizButton.disabled = true;
    }

    const themenTitel = document.createElement("h3");
    themenTitel.textContent = "Themen";

    const themenListe = document.createElement("div");
    themenListe.classList.add("themen-liste");

    if (lernfeld.themen) {
        lernfeld.themen.forEach((thema) => {
            const themaElement = document.createElement("button");
            themaElement.classList.add("thema-karte");

            if (typeof thema === "string") {
                themaElement.textContent = thema;
                themaElement.addEventListener("click", () => {
                    themaDetailsAnzeigen(lernfeld, { titel: thema });
                });
            } else {
                themaElement.textContent = thema.titel;
                themaElement.addEventListener("click", () => {
                    themaDetailsAnzeigen(lernfeld, thema);
                });
            }

            themenListe.appendChild(themaElement);
        });
    } else {
        const hinweis = document.createElement("p");
        hinweis.textContent = "Themen werden noch ergänzt.";
        themenListe.appendChild(hinweis);
    }

    lernfelderListe.appendChild(zurueckButton);
    lernfelderListe.appendChild(nummer);
    lernfelderListe.appendChild(titel);
    lernfelderListe.appendChild(beschreibung);
    lernfelderListe.appendChild(lernfeldQuizButton);
    lernfelderListe.appendChild(themenTitel);
    lernfelderListe.appendChild(themenListe);
    fokusAuf(titel, lernfelderListe);
}

function findeFragenFuerLernfeld(lernfeldId) {

    return alleFragen.filter((frage) => {

        return (
            frage.lernfelder &&
            frage.lernfelder.includes(lernfeldId)
        );

    });

}

function lernfeldQuizStarten(lernfeld) {

    const passendeFragen = findeFragenFuerLernfeld(lernfeld.id);

    if (passendeFragen.length === 0) {
        alert("Für dieses Lernfeld sind noch keine Quizfragen vorhanden.");
        return;
    }

    freiesQuizStarten(fragenMischen(passendeFragen), lernfeld.nummer + " – Gesamtquiz", {lernfeld});
}

// =========================================
// Individueller Quiz – Navigation
// =========================================

const individuellerQuizButton =
    document.getElementById("individueller-quiz-button");

const individuellerQuizZurueck =
    document.getElementById("individueller-quiz-zurueck");
const individuellLernfelder =
    document.getElementById("individuell-lernfelder");
const individuellThemen =
    document.getElementById("individuell-themen");
const individuellerQuizStarten =
    document.getElementById("individueller-quiz-starten");

const individuellAnzahl =
    document.getElementById("individuell-anzahl");
const individuellThemenHinweis =
    document.querySelector(
        "#individuell-themen-gruppe .quiz-filter-hinweis"
    );
// Das Paar ist auch dann eindeutig, wenn eine Themen-ID in mehreren Feldern vorkommt.
const themenZustand = new Map();

function individuelleThemenAnzeigen() {

    individuellThemen.innerHTML = "";

    const ausgewaehlteLernfelder =
        Array.from(
            document.querySelectorAll(
                'input[name="individuell-lernfeld"]:checked'
            )
        ).map((checkbox) => {
            return checkbox.value;
        });


    if (ausgewaehlteLernfelder.length === 0) {

        individuellThemenHinweis.style.display =
            "block";

        individuellThemenHinweis.textContent =
            "Wähle zuerst mindestens ein Lernfeld aus.";

        return;
    }


    individuellThemenHinweis.style.display =
        "none";


    lernfelder
        .filter((lernfeld) => {
            return ausgewaehlteLernfelder.includes(
                lernfeld.id
            );
        })
        .forEach((lernfeld) => {

            const details =
                document.createElement("details");

            details.classList.add(
                "individuell-themen-lernfeld"
            );


            // Bei nur einem oder zwei Lernfeldern
            // direkt aufgeklappt anzeigen
            details.open =
                ausgewaehlteLernfelder.length <= 2;


            const summary =
                document.createElement("summary");

            summary.textContent =
                lernfeld.nummer +
                " – " +
                lernfeld.kurzTitel;

            details.appendChild(summary);


            const optionen =
                document.createElement("div");

            optionen.classList.add(
                "individuell-themen-optionen"
            );


            const themenMitId =
                (lernfeld.themen || []).filter((thema) => {

                    return (
                        typeof thema === "object" &&
                        thema.id
                    );
                });


            themenMitId.forEach((thema) => {

                const label =
                    document.createElement("label");

                label.classList.add(
                    "quiz-filter-checkbox"
                );


                const checkbox =
                    document.createElement("input");

                checkbox.type = "checkbox";
                checkbox.name =
                    "individuell-thema";

                const paar = JSON.stringify([lernfeld.id, thema.id]);
                checkbox.value = thema.id;
                checkbox.dataset.lernfeld = lernfeld.id;
                checkbox.checked = themenZustand.get(paar) ?? true;

                checkbox.addEventListener("change", () => {
                    themenZustand.set(paar, checkbox.checked);
                    individuelleTrefferAktualisieren();
                });


                const text =
                    document.createElement("span");

                text.textContent =
                    thema.titel;


                label.appendChild(checkbox);
                label.appendChild(text);

                optionen.appendChild(label);
            });


            details.appendChild(optionen);

            individuellThemen.appendChild(details);
        });
}

function individuelleFragenFiltern() {

    const auswahl = new Map();
    for (const thema of individuellThemen.querySelectorAll('input[name="individuell-thema"]:checked')) {
        for (const frage of findeFragenFuerThema(thema.dataset.lernfeld, thema.value)) {
            auswahl.set(frage.id, frage);
        }
    }

    const schwierigkeitsAuswahl =
        Array.from(
            document.querySelectorAll(
                'input[name="quiz-schwierigkeit"]:checked'
            )
        ).map((checkbox) => checkbox.value);


    const typAuswahl =
        Array.from(
            document.querySelectorAll(
                'input[name="quiz-typ"]:checked'
            )
        ).map((checkbox) => checkbox.value);


    return [...auswahl.values()].filter(frage =>
        schwierigkeitsAuswahl.includes(frage.schwierigkeit) && typAuswahl.includes(frage.typ)
    );
}

function individuelleTrefferAktualisieren() {

    const passendeFragen =
        individuelleFragenFiltern();

    const trefferAnzeige =
        document.getElementById(
            "individuell-treffer"
        );

    trefferAnzeige.textContent =
        passendeFragen.length +
        " passende Fragen gefunden";
}
document
    .querySelectorAll(
        'input[name="quiz-schwierigkeit"], input[name="quiz-typ"]'
    )
    .forEach((checkbox) => {

        checkbox.addEventListener("change", () => {
            individuelleTrefferAktualisieren();
        });

    });
function individuelleLernfelderAnzeigen() {

    individuellLernfelder.innerHTML = "";

    lernfelder.forEach((lernfeld) => {

        const label =
            document.createElement("label");

        label.classList.add(
            "quiz-filter-checkbox"
        );


        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.name = "individuell-lernfeld";
        checkbox.value = lernfeld.id;

        // Standardmäßig alle Lernfelder aktiv
        checkbox.checked = true;
        checkbox.addEventListener("change", () => {
            individuelleThemenAnzeigen();
            individuelleTrefferAktualisieren();
        });

        const text =
            document.createElement("span");

        text.textContent =
            lernfeld.nummer +
            " – " +
            lernfeld.kurzTitel;


        label.appendChild(checkbox);
        label.appendChild(text);

        individuellLernfelder.appendChild(label);
    });
}

individuellerQuizButton.addEventListener("click", () => {

    bereichAnzeigen("individueller-quiz-bereich", "quiz-auswahl-bereich");
    themenZustand.clear();
    individuelleLernfelderAnzeigen();
    individuelleThemenAnzeigen();
    individuelleTrefferAktualisieren();
});


individuellerQuizZurueck.addEventListener("click", () => {

    bereichAnzeigen("quiz-auswahl-bereich");
});
// =========================================
// Individueller Quiz – starten
// =========================================

individuellerQuizStarten.addEventListener("click", () => {

    const passendeFragen =
        individuelleFragenFiltern();

    const gewuenschteAnzahl =
        Number(individuellAnzahl.value);


    if (passendeFragen.length === 0) {

        alert(
            "Für diese Auswahl wurden keine passenden Fragen gefunden."
        );

        return;
    }


    const auswahl = fragenMischen(passendeFragen).slice(0, gewuenschteAnzahl);
    const titel = "🎯 Individuelles Quiz – " + auswahl.length + (auswahl.length === 1 ? " Frage" : " Fragen");
    freiesQuizStarten(auswahl, titel, {modus: "individuell"});
});


function findeFragenFuerThema(lernfeldId, themaId) {

    return alleFragen.filter((frage) => {

        const passtZumLernfeld =
            frage.lernfelder &&
            frage.lernfelder.includes(lernfeldId);

        const passtZumThema =
            frage.themen &&
            frage.themen.includes(themaId);

        return passtZumLernfeld && passtZumThema;

    });

}

function themenQuizStarten(lernfeld, thema) {

    const passendeFragen =
        findeFragenFuerThema(lernfeld.id, thema.id);

    if (passendeFragen.length === 0) {

        alert("Für dieses Thema sind noch keine Quizfragen vorhanden.");
        return;

    }

    freiesQuizStarten(fragenMischen(passendeFragen), lernfeld.nummer + " – " + thema.titel, {lernfeld});

}
// =========================================
// Subnetting-Hilfsfunktionen
// =========================================

function ipZuZahl(ip) {

    const teile =
        ip.split(".").map(Number);

    return (
        (
            (
                (
                    teile[0] * 256 +
                    teile[1]
                ) * 256 +
                teile[2]
            ) * 256 +
            teile[3]
        ) >>> 0
    );
}


function zahlZuIp(zahl) {

    return [
        (zahl >>> 24) & 255,
        (zahl >>> 16) & 255,
        (zahl >>> 8) & 255,
        zahl & 255
    ].join(".");
}


function subnetzBerechnen(ip, praefix) {

    const ipZahl =
        ipZuZahl(ip);

    const hostBits =
        32 - praefix;

    const maskeZahl =
        (0xffffffff << hostBits) >>> 0;

    const netzZahl =
        (ipZahl & maskeZahl) >>> 0;

    const wildcard =
        (~maskeZahl) >>> 0;

    const broadcastZahl =
        (netzZahl | wildcard) >>> 0;


    return {

        subnetzmaske:
            zahlZuIp(maskeZahl),

        netzadresse:
            zahlZuIp(netzZahl),

        broadcastadresse:
            zahlZuIp(broadcastZahl),

        ersterHost:
            zahlZuIp(
                (netzZahl + 1) >>> 0
            ),

        letzterHost:
            zahlZuIp(
                (broadcastZahl - 1) >>> 0
            ),

        nutzbareHosts:
            (2 ** hostBits) - 2
    };
}


function zufaelligeSubnettingAufgabe() {

    // Zufälliges Präfix zwischen /24 und /30
    const praefix =
        Math.floor(Math.random() * 7) + 24;


    const blockgroesse =
        2 ** (32 - praefix);


    // Gültigen Subnetzstart bestimmen
    const netzStart =
        Math.floor(
            Math.random() *
            (256 / blockgroesse)
        ) * blockgroesse;


    let oktett1;
    let oktett2;
    let oktett3;


    // Einen privaten IPv4-Bereich auswählen
    const bereich =
        Math.floor(Math.random() * 3);


    if (bereich === 0) {

        // 192.168.0.0/16

        oktett1 = 192;
        oktett2 = 168;

        oktett3 =
            Math.floor(Math.random() * 256);

    } else if (bereich === 1) {

        // 10.0.0.0/8

        oktett1 = 10;

        oktett2 =
            Math.floor(Math.random() * 256);

        oktett3 =
            Math.floor(Math.random() * 256);

    } else {

        // 172.16.0.0/12

        oktett1 = 172;

        oktett2 =
            16 +
            Math.floor(Math.random() * 16);

        oktett3 =
            Math.floor(Math.random() * 256);
    }


    // Eine gültige Hostadresse innerhalb
    // des zufälligen Subnetzes erzeugen
    const hostOffset =
        1 +
        Math.floor(
            Math.random() *
            (blockgroesse - 2)
        );


    const oktett4 =
        netzStart + hostOffset;


    const ip =
        oktett1 + "." +
        oktett2 + "." +
        oktett3 + "." +
        oktett4;


    const loesung =
        subnetzBerechnen(
            ip,
            praefix
        );


    return {

        ip: ip,
        praefix: praefix,

        ...loesung
    };
}


function vertiefungAnzeigen(lernfeld, thema, vertiefung, ausUebersicht = false) {

    lernfelderListe.innerHTML = "";

    const eigenstaendigeVertiefung =
        !lernfeld || !thema;


    // Zurück-Button
    const zurueckButton =
        document.createElement("button");

    zurueckButton.classList.add(
        "zurueck-button"
    );


    if (ausUebersicht || eigenstaendigeVertiefung) {

        zurueckButton.textContent =
            "← Zurück zu Vertiefungen";

        zurueckButton.addEventListener(
            "click",
            () => {

                bereichAnzeigen("vertiefungen-bereich");
            }
        );

    } else {

        zurueckButton.textContent =
            "← Zurück zu " + thema.titel;

        zurueckButton.addEventListener(
            "click",
            () => {

                themaDetailsAnzeigen(
                    lernfeld,
                    thema
                );
            }
        );
    }


    lernfelderListe.appendChild(
        zurueckButton
    );


    // Lernfeld nur anzeigen, wenn die Vertiefung
    // tatsächlich zu einem Lernfeld gehört
    if (!eigenstaendigeVertiefung) {

        const lernfeldNummer =
            document.createElement("p");

        lernfeldNummer.classList.add(
            "lernfeld-detail-nummer"
        );

        lernfeldNummer.textContent =
            lernfeld.nummer +
            " 📘 " +
            lernfeld.kurzTitel;

        lernfelderListe.appendChild(
            lernfeldNummer
        );
    }


    // Titel
    const titel = document.createElement("h2");

    titel.textContent =
        vertiefung.titel;

    lernfelderListe.appendChild(titel);
    fokusAuf(titel, lernfelderListe);


    // Untertitel
    const untertitel = document.createElement("p");

    untertitel.textContent =
        vertiefung.untertitel;

    lernfelderListe.appendChild(untertitel);


    // Kapitelüberschrift
    const kapitelTitel = document.createElement("h3");

    kapitelTitel.textContent =
        "Lerninhalte";

    lernfelderListe.appendChild(kapitelTitel);


    // Kapitel erzeugen
    vertiefung.abschnitte.forEach(abschnitt => {

       const kapitel =
            document.createElement("details");

            kapitel.classList.add(
                "vertiefungs-kapitel"
            );

            kapitel.id =
                "vertiefung-" + abschnitt.id;


            const kapitelUeberschrift =
                document.createElement("summary");

            kapitelUeberschrift.textContent =
                abschnitt.titel;


            kapitel.appendChild(
                kapitelUeberschrift
);

        // Erklärungstexte
if (abschnitt.texte) {

    abschnitt.texte.forEach(text => {

        const absatz = document.createElement("p");

        absatz.textContent = text;

        kapitel.appendChild(absatz);

    });
}


// Aufzählung
if (abschnitt.liste) {

    const liste = document.createElement("ul");

    abschnitt.liste.forEach(eintrag => {

        const listenPunkt =
            document.createElement("li");

        listenPunkt.textContent =
            eintrag;

        liste.appendChild(listenPunkt);

    });

    kapitel.appendChild(liste);
}


// Beispiel
if (abschnitt.beispiel) {

    const beispielBox =
        document.createElement("div");

    beispielBox.classList.add(
        "vertiefungs-beispiel"
    );


    const beispielTitel =
        document.createElement("strong");

    beispielTitel.textContent =
        abschnitt.beispiel.titel;


    const beispielText =
        document.createElement("p");

    beispielText.textContent =
        abschnitt.beispiel.text;


    beispielBox.appendChild(
        beispielTitel
    );

    beispielBox.appendChild(
        beispielText
    );

    kapitel.appendChild(
        beispielBox
    );
}


// Tabelle
if (abschnitt.tabelle) {

    const tabelle =
        document.createElement("table");

    tabelle.classList.add(
        "vertiefungs-tabelle"
    );


    tabelle.innerHTML = `
        <thead>
            <tr>
                <th>Klasse</th>
                <th>1. Oktett</th>
                <th>Standard</th>
                <th>Subnetzmaske</th>
            </tr>
        </thead>
    `;


    const tbody =
        document.createElement("tbody");


    abschnitt.tabelle.forEach(eintrag => {

        const zeile =
            document.createElement("tr");

        zeile.innerHTML = `
            <td>${eintrag.klasse}</td>
            <td>${eintrag.bereich}</td>
            <td>${eintrag.cidr}</td>
            <td>${eintrag.maske}</td>
        `;

        tbody.appendChild(zeile);

    });


    tabelle.appendChild(tbody);

    kapitel.appendChild(tabelle);
}


// Hinweis
if (abschnitt.hinweis) {

    const hinweis =
        document.createElement("div");

    hinweis.classList.add(
        "vertiefungs-hinweis"
    );

    hinweis.textContent =
        abschnitt.hinweis;

    kapitel.appendChild(hinweis);
}

// Interaktive Übungen
if (abschnitt.uebungen) {

    abschnitt.uebungen.forEach(uebung => {

        const uebungsBox =
            document.createElement(
                abschnitt.einklappbareUebungen
                    ? "details"
                    : "div"
            );

        uebungsBox.classList.add(
            "vertiefungs-uebung"
        );


        const titel =
            document.createElement(
                abschnitt.einklappbareUebungen
                    ? "summary"
                    : "h4"
            );

        titel.textContent =
            uebung.titel;

        uebungsBox.appendChild(titel);


        const aufgabe =
            document.createElement("p");

        aufgabe.textContent =
            uebung.aufgabe;

        uebungsBox.appendChild(aufgabe);


        const eingaben = [];


        uebung.felder.forEach(feld => {

            const zeile =
                document.createElement("div");

            zeile.classList.add(
                "uebungs-zeile"
            );


            const label =
                document.createElement("label");

            label.textContent =
                feld.label;


            const input =
                document.createElement("input");

            input.type = "text";

            input.placeholder =
                "Antwort eingeben";


            zeile.appendChild(label);
            zeile.appendChild(input);

            uebungsBox.appendChild(zeile);


            eingaben.push({
                input: input,
                antwort: feld.antwort
            });

        });


        const buttonBereich =
            document.createElement("div");

        buttonBereich.classList.add(
            "uebungs-buttons"
        );


        // Antwort prüfen
        const pruefenButton =
            document.createElement("button");

        pruefenButton.textContent =
            "Antworten prüfen";

        pruefenButton.classList.add(
            "themen-quiz-button"
        );


        pruefenButton.addEventListener(
            "click",
            () => {

                eingaben.forEach(eintrag => {

                    const eingabe =
                        eintrag.input.value
                            .trim()
                            .toLowerCase();

                    const richtig =
                        eintrag.antwort
                            .trim()
                            .toLowerCase();


                    eintrag.input.classList.remove(
                        "uebung-richtig",
                        "uebung-falsch"
                    );


                    if (eingabe === richtig) {

                        eintrag.input.classList.add(
                            "uebung-richtig"
                        );

                    } else {

                        eintrag.input.classList.add(
                            "uebung-falsch"
                        );

                    }

                });

            }
        );


        // Lösung anzeigen
        const loesungButton =
            document.createElement("button");

        loesungButton.textContent =
            "Lösung anzeigen";

        loesungButton.classList.add(
            "themen-quiz-button"
        );


        loesungButton.addEventListener(
            "click",
            () => {

                eingaben.forEach(eintrag => {

                    eintrag.input.value =
                        eintrag.antwort;

                    eintrag.input.classList.remove(
                        "uebung-falsch"
                    );

                    eintrag.input.classList.add(
                        "uebung-richtig"
                    );

                });

            }
        );


        buttonBereich.appendChild(
            pruefenButton
        );

        buttonBereich.appendChild(
            loesungButton
        );


        uebungsBox.appendChild(
            buttonBereich
        );


        kapitel.appendChild(
            uebungsBox
        );

    });

}
// Zufällige Subnetting-Aufgabe
if (abschnitt.zufallsGenerator) {

    const zufallsBox =
        document.createElement("div");

    zufallsBox.classList.add(
        "vertiefungs-uebung"
    );


    const aufgabenText =
        document.createElement("h4");

    zufallsBox.appendChild(
        aufgabenText
    );


    const feldDefinitionen = [
        {
            label: "Subnetzmaske",
            key: "subnetzmaske"
        },
        {
            label: "Netzadresse",
            key: "netzadresse"
        },
        {
            label: "Broadcastadresse",
            key: "broadcastadresse"
        },
        {
            label: "Erster Host",
            key: "ersterHost"
        },
        {
            label: "Letzter Host",
            key: "letzterHost"
        },
        {
            label: "Nutzbare Hosts",
            key: "nutzbareHosts"
        }
    ];


    const eingaben = {};

    let aktuelleAufgabe = null;


    feldDefinitionen.forEach(feld => {

        const zeile =
            document.createElement("div");

        zeile.classList.add(
            "uebungs-zeile"
        );


        const label =
            document.createElement("label");

        label.textContent =
            feld.label;


        const input =
            document.createElement("input");

        input.type = "text";

        input.placeholder =
            "Antwort eingeben";


        eingaben[feld.key] = input;


        zeile.appendChild(label);
        zeile.appendChild(input);

        zufallsBox.appendChild(zeile);

    });


    const buttonBereich =
        document.createElement("div");

    buttonBereich.classList.add(
        "uebungs-buttons"
    );


    // Neue Aufgabe
    const neueAufgabeButton =
        document.createElement("button");

    neueAufgabeButton.textContent =
        "🎲 Neue Aufgabe";

    neueAufgabeButton.classList.add(
        "themen-quiz-button"
    );


    // Antworten prüfen
    const pruefenButton =
        document.createElement("button");

    pruefenButton.textContent =
        "Antworten prüfen";

    pruefenButton.classList.add(
        "themen-quiz-button"
    );


    // Lösung anzeigen
    const loesungButton =
        document.createElement("button");

    loesungButton.textContent =
        "Lösung anzeigen";

    loesungButton.classList.add(
        "themen-quiz-button"
    );


    function neueAufgabeErzeugen() {

        aktuelleAufgabe =
            zufaelligeSubnettingAufgabe();


        aufgabenText.textContent =
            "Berechne: " +
            aktuelleAufgabe.ip +
            "/" +
            aktuelleAufgabe.praefix;


        Object.values(eingaben).forEach(input => {

            input.value = "";

            input.classList.remove(
                "uebung-richtig",
                "uebung-falsch"
            );

        });

    }


    neueAufgabeButton.addEventListener(
        "click",
        neueAufgabeErzeugen
    );


    pruefenButton.addEventListener(
        "click",
        () => {

            feldDefinitionen.forEach(feld => {

                const input =
                    eingaben[feld.key];

                const eingabe =
                    input.value
                        .trim()
                        .toLowerCase();

                const richtig =
                    String(
                        aktuelleAufgabe[feld.key]
                    )
                        .trim()
                        .toLowerCase();


                input.classList.remove(
                    "uebung-richtig",
                    "uebung-falsch"
                );


                if (eingabe === richtig) {

                    input.classList.add(
                        "uebung-richtig"
                    );

                } else {

                    input.classList.add(
                        "uebung-falsch"
                    );

                }

            });

        }
    );


    loesungButton.addEventListener(
        "click",
        () => {

            feldDefinitionen.forEach(feld => {

                const input =
                    eingaben[feld.key];

                input.value =
                    aktuelleAufgabe[feld.key];

                input.classList.remove(
                    "uebung-falsch"
                );

                input.classList.add(
                    "uebung-richtig"
                );

            });

        }
    );


    buttonBereich.appendChild(
        neueAufgabeButton
    );

    buttonBereich.appendChild(
        pruefenButton
    );

    buttonBereich.appendChild(
        loesungButton
    );


    zufallsBox.appendChild(
        buttonBereich
    );

    kapitel.appendChild(
        zufallsBox
    );


    // Direkt beim Öffnen eine Aufgabe erzeugen
    neueAufgabeErzeugen();
}
// Subnetting-Rechner
if (abschnitt.subnetzRechner) {

    const rechnerBox =
        document.createElement("div");

    rechnerBox.classList.add(
        "vertiefungs-uebung",
        "subnetz-rechner"
    );


    // IP-Adresse
    const ipZeile =
        document.createElement("div");

    ipZeile.classList.add(
        "uebungs-zeile"
    );


    const ipLabel =
        document.createElement("label");

    ipLabel.textContent =
        "IPv4-Adresse";


    const ipInput =
        document.createElement("input");

    ipInput.type = "text";

    ipInput.placeholder =
        "z. B. 192.168.10.130";


    ipZeile.appendChild(ipLabel);
    ipZeile.appendChild(ipInput);

    rechnerBox.appendChild(ipZeile);


    // CIDR
    const cidrZeile =
        document.createElement("div");

    cidrZeile.classList.add(
        "uebungs-zeile"
    );


    const cidrLabel =
        document.createElement("label");

    cidrLabel.textContent =
        "CIDR-Präfix";


    const cidrInput =
        document.createElement("input");

    cidrInput.type = "text";

    cidrInput.placeholder =
        "z. B. /26";


    cidrZeile.appendChild(cidrLabel);
    cidrZeile.appendChild(cidrInput);

    rechnerBox.appendChild(cidrZeile);


    // Berechnen-Button
    const berechnenButton =
        document.createElement("button");

    berechnenButton.textContent =
        "🧮 Subnetz berechnen";

    berechnenButton.classList.add(
        "themen-quiz-button"
    );

    rechnerBox.appendChild(
        berechnenButton
    );


    // Fehlermeldung
    const fehlerText =
        document.createElement("p");

    fehlerText.classList.add(
        "rechner-fehler"
    );

    rechnerBox.appendChild(
        fehlerText
    );


    // Ergebnisbereich
    const ergebnisBox =
        document.createElement("div");

    ergebnisBox.classList.add(
        "rechner-ergebnis"
    );

    ergebnisBox.style.display = "none";


    const ergebnisTitel =
        document.createElement("h4");

    ergebnisTitel.textContent =
        "Ergebnis";

    ergebnisBox.appendChild(
        ergebnisTitel
    );


    const ergebnisFelder = [
        ["Subnetzmaske", "subnetzmaske"],
        ["Netzadresse", "netzadresse"],
        ["Broadcastadresse", "broadcastadresse"],
        ["Erster Host", "ersterHost"],
        ["Letzter Host", "letzterHost"],
        ["Nutzbare Hosts", "nutzbareHosts"]
    ];


    const ausgaben = {};


    ergebnisFelder.forEach(([labelText, key]) => {

        const zeile =
            document.createElement("div");

        zeile.classList.add(
            "rechner-zeile"
        );


        const label =
            document.createElement("strong");

        label.textContent =
            labelText;


        const wert =
            document.createElement("span");


        ausgaben[key] = wert;


        zeile.appendChild(label);
        zeile.appendChild(wert);

        ergebnisBox.appendChild(zeile);

    });


    // Rechenweg
    const rechenwegBox =
        document.createElement("div");

    rechenwegBox.classList.add(
        "rechenweg-box"
    );


    const rechenwegTitel =
        document.createElement("h4");

    rechenwegTitel.textContent =
        "Rechenweg";


    const rechenwegText =
        document.createElement("div");


    rechenwegBox.appendChild(
        rechenwegTitel
    );

    rechenwegBox.appendChild(
        rechenwegText
    );


    ergebnisBox.appendChild(
        rechenwegBox
    );

    rechnerBox.appendChild(
        ergebnisBox
    );


    // IPv4-Adresse prüfen
    function ipv4IstGueltig(ip) {

        const teile =
            ip.trim().split(".");


        if (teile.length !== 4) {
            return false;
        }


        return teile.every(teil => {

            if (!/^\d{1,3}$/.test(teil)) {
                return false;
            }

            const zahl = Number(teil);

            return (
                zahl >= 0 &&
                zahl <= 255
            );

        });
    }


    // Berechnung durchführen
    function rechnerAusfuehren() {

        const ip =
            ipInput.value.trim();

        const praefixText =
            cidrInput.value
                .trim()
                .replace("/", "");

        const praefix =
            Number(praefixText);


        fehlerText.textContent = "";


        if (!ipv4IstGueltig(ip)) {

            ergebnisBox.style.display =
                "none";

            fehlerText.textContent =
                "Bitte eine gültige IPv4-Adresse eingeben.";

            return;
        }


        if (
            !Number.isInteger(praefix) ||
            praefix < 8 ||
            praefix > 30
        ) {

            ergebnisBox.style.display =
                "none";

            fehlerText.textContent =
                "Bitte eine CIDR-Präfixlänge zwischen /8 und /30 eingeben.";

            return;
        }


        const ergebnis =
            subnetzBerechnen(
                ip,
                praefix
            );


        ausgaben.subnetzmaske.textContent =
            ergebnis.subnetzmaske;

        ausgaben.netzadresse.textContent =
            ergebnis.netzadresse;

        ausgaben.broadcastadresse.textContent =
            ergebnis.broadcastadresse;

        ausgaben.ersterHost.textContent =
            ergebnis.ersterHost;

        ausgaben.letzterHost.textContent =
            ergebnis.letzterHost;

        ausgaben.nutzbareHosts.textContent =
            ergebnis.nutzbareHosts;


        // Binäre Subnetzmaske
        const binaereMaske =
            ergebnis.subnetzmaske
                .split(".")
                .map(oktett =>
                    Number(oktett)
                        .toString(2)
                        .padStart(8, "0")
                )
                .join(".");


        const hostBits =
            32 - praefix;

        const gesamtAdressen =
            2 ** hostBits;


        rechenwegText.innerHTML = `
            <p>
                <strong>1.</strong>
                /${praefix} bedeutet:
                ${praefix} Netzbits und
                ${hostBits} Hostbits.
            </p>

            <p>
                <strong>2.</strong>
                Binäre Subnetzmaske:
                <br>
                ${binaereMaske}
            </p>

            <p>
                <strong>3.</strong>
                Subnetzmaske:
                ${ergebnis.subnetzmaske}
            </p>

            <p>
                <strong>4.</strong>
                2^${hostBits} =
                ${gesamtAdressen}
                Adressen.
                ${gesamtAdressen} - 2 =
                ${ergebnis.nutzbareHosts}
                nutzbare Hosts.
            </p>

            <p>
                <strong>5.</strong>
                Netzadresse:
                ${ergebnis.netzadresse}
                <br>
                Broadcastadresse:
                ${ergebnis.broadcastadresse}
            </p>
        `;


        ergebnisBox.style.display =
            "block";
    }


    berechnenButton.addEventListener(
        "click",
        rechnerAusfuehren
    );


    // Enter funktioniert ebenfalls
    ipInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {
                rechnerAusfuehren();
            }

        }
    );


    cidrInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {
                rechnerAusfuehren();
            }

        }
    );


    kapitel.appendChild(
        rechnerBox
    );
}
// Merksatz
if (abschnitt.merksatz) {

    const merksatz =
        document.createElement("div");

    merksatz.classList.add(
        "vertiefungs-merksatz"
    );

    merksatz.textContent =
        "Merksatz: " +
        abschnitt.merksatz;

    kapitel.appendChild(merksatz);
}

        lernfelderListe.appendChild(kapitel);
    });
}

function themaDetailsAnzeigen(lernfeld, thema) {
    lernfelderListe.innerHTML = "";

    const zurueckButton = document.createElement("button");
    zurueckButton.textContent = "← Zurück zu " + lernfeld.nummer;
    zurueckButton.classList.add("zurueck-button");
    zurueckButton.addEventListener("click", () => {
        lernfeldDetailsAnzeigen(lernfeld);
    });

    const lernfeldNummer = document.createElement("p");
    lernfeldNummer.classList.add("lernfeld-detail-nummer");
    lernfeldNummer.textContent =
        lernfeld.nummer + " – " + lernfeld.kurzTitel;

    const titel = document.createElement("h2");
    titel.textContent = thema.titel;

    const erklaerungTitel = document.createElement("h3");
    erklaerungTitel.textContent = "Erklärung";

    const erklaerung = document.createElement("p");
    erklaerung.textContent =
        thema.erklaerung ||
        "Für dieses Thema wird der Lerninhalt noch ergänzt.";

    lernfelderListe.appendChild(zurueckButton);
    lernfelderListe.appendChild(lernfeldNummer);
    lernfelderListe.appendChild(titel);
    lernfelderListe.appendChild(erklaerungTitel);
    lernfelderListe.appendChild(erklaerung);
    fokusAuf(titel, lernfelderListe);

    if (thema.merksatz) {
        const merksatzBox = document.createElement("div");
        merksatzBox.classList.add("merksatz-box");

        const merksatzTitel = document.createElement("strong");
        merksatzTitel.textContent = "Merksatz";

        const merksatzText = document.createElement("p");
        merksatzText.textContent = thema.merksatz;

        merksatzBox.appendChild(merksatzTitel);
        merksatzBox.appendChild(merksatzText);
        lernfelderListe.appendChild(merksatzBox);
    }

    if (thema.vertiefung && vertiefungen[thema.vertiefung]) {
        const vertiefungsButton = document.createElement("button");
        vertiefungsButton.classList.add(
            "themen-quiz-button",
            "vertiefungs-button"
        );
        vertiefungsButton.textContent = "📖 Thema ausführlich lernen";

        vertiefungsButton.addEventListener("click", () => {
            vertiefungAnzeigen(
                lernfeld,
                thema,
                vertiefungen[thema.vertiefung]
            );
        });

        lernfelderListe.appendChild(vertiefungsButton);
    }

    if (thema.id) {
        const passendeFragen =
            findeFragenFuerThema(lernfeld.id, thema.id);
        const quizButton = document.createElement("button");
        quizButton.classList.add("themen-quiz-button");

        if (passendeFragen.length > 0) {
            quizButton.textContent =
                `Quiz zu diesem Thema starten (${passendeFragen.length} Fragen)`;

            quizButton.addEventListener("click", () => {
                themenQuizStarten(lernfeld, thema);
            });
        } else {
            quizButton.textContent =
                "Noch keine Quizfragen zu diesem Thema";
            quizButton.disabled = true;
        }

        lernfelderListe.appendChild(quizButton);
    }
}

function freiesQuizStarten(fragen, titel, {modus = "fach", lernfeld = null} = {}) {
    bereichAnzeigen("quiz-bereich", "quiz-auswahl-bereich");
    freieRunde = {original: fragen, titel, modus, lernfeld, fehler: new Set()};
    quizRundeStarten(fragen);
}

function schnellquizAuswahl(pool, bisher) {
    // Bei kleinen Pools erst alle ungesehenen Fragen nehmen, dann ohne Duplikate auffüllen.
    const neu = pool.filter(f => !bisher.has(f.id));
    if (neu.length >= 10) return fragenMischen(neu).slice(0, 10);
    const bekannt = fragenMischen(pool.filter(f => bisher.has(f.id)));
    return fragenMischen([...neu, ...bekannt.slice(0, 10 - neu.length)]);
}

function schnellquizStarten() {
    const fragen = schnellquizAuswahl(alleFragen, letzteSchnellquizIds);
    letzteSchnellquizIds = new Set(fragen.map(f => f.id));
    freiesQuizStarten(fragen, "⚡ Schnellquiz – 10 zufällige Fragen", {modus: "schnell"});
}

function quizRundeStarten(fragen, nurFehler = false) {
    if (freieRunde) {
        freieRunde.nurFehler = nurFehler;
        freieRunde.fehler.clear();
        const quelle = {schnell: "Schnellquiz", individuell: "Individuelles Quiz"}[freieRunde.modus];
        kategorieTitel.textContent = nurFehler
            ? "Fehlerrunde · " + (quelle ?? freieRunde.titel)
            : freieRunde.titel;
    }
    aktiveFragen = fragen;
    aktuelleFrage = 0;
    punkte = 0;
    punkteAnzeige.textContent = punkte;
    frageAnzeigen();
}

function quizWiederholen() {
    quizRundeStarten(fragenMischen(freieRunde?.original ?? aktiveFragen));
}

function fehlerWiederholen() {
    if (!freieRunde?.fehler.size) return;
    const offen = freieRunde.original.filter(f => freieRunde.fehler.has(f.id));
    quizRundeStarten(fragenMischen(offen), true);
}

function zurueckZumLernfeld() {
    const lernfeld = freieRunde?.lernfeld;
    if (!lernfeld) return;
    bereichAnzeigen("lernfelder-bereich");
    lernfeldDetailsAnzeigen(lernfeld);
}

function quizErgebnisAnzeigen() {

    const gesamtFragen = aktiveFragen.length;

    const prozent =
        (punkte / gesamtFragen) * 100;

    let bewertung = "";

    if (prozent >= 90) {

        bewertung = "Sehr gut";

    } else if (prozent >= 80) {

        bewertung = "Gut";

    } else if (prozent >= 67) {

        bewertung = "Befriedigend";

    } else if (prozent >= 50) {

        bewertung = "Ausreichend";

    } else {

        bewertung = "Noch etwas üben";

    }


    const fehlerzahl = freieRunde?.fehler.size ?? 0;
    const nacharbeit = freieRunde?.nurFehler;
    if (freieRunde && !nacharbeit) freieRunde.erstePunkte = punkte;
    const titel = nacharbeit
        ? (fehlerzahl ? "Ergebnis der Fehlerrunde" : "Alle Fehler korrigiert")
        : "Dein Ergebnis";
    quizAuswertung.innerHTML = `
        <h3>${titel}</h3>
        <div class="quiz-bilanz">
            <p><strong>${punkte} von ${gesamtFragen}</strong> richtig</p>
            <p class="prozent-ergebnis">${prozent.toFixed(1).replace(".", ",")} %</p>
            <p class="bewertung">${bewertung}</p>
        </div>
    `;
    if (nacharbeit) {
        const vergleich = document.createElement("p");
        vergleich.className = "quiz-erste-runde";
        vergleich.textContent = "Erste Runde · " + freieRunde.erstePunkte +
            " von " + freieRunde.original.length + " richtig";
        quizAuswertung.appendChild(vergleich);
    }

    const buttonBereich = document.createElement("div");
    buttonBereich.classList.add("ergebnis-buttons");
    function aktion(text, start) {
        const button = document.createElement("button");
        button.classList.add("ergebnis-button");
        button.textContent = text;
        button.addEventListener("click", start);
        buttonBereich.appendChild(button);
        return button;
    }

    if (fehlerzahl) {
        const button = aktion("Nur Fehler üben (" + fehlerzahl + ")", fehlerWiederholen);
        button.id = "quiz-fehler-ueben";
    }
    aktion(fehlerzahl || nacharbeit ? "Quiz vollständig wiederholen" : "Quiz wiederholen", quizWiederholen);
    if (freieRunde?.modus === "schnell") {
        aktion("⚡ 10 neue Fragen", schnellquizStarten);
    } else if (freieRunde?.modus === "individuell") {
        aktion("🎯 Neues Quiz", () => {
            bereichAnzeigen("individueller-quiz-bereich", "quiz-auswahl-bereich");
            individuelleTrefferAktualisieren();
        });
    } else if (freieRunde?.lernfeld) {
        aktion("← Zurück zum Lernfeld", zurueckZumLernfeld);
    }

    quizBegleitung?.abschluss(buttonBereich);
    quizAuswertung.appendChild(buttonBereich);
    fokusAuf(quizAuswertung.querySelector("h3"));
}

// Quiz und Wiederholung nutzen dieselben Angaben, Tabellen und Codeausschnitte.
function beispielTabelle(daten, beschriftung) {
    const tabelle = document.createElement("table");
    tabelle.setAttribute("aria-label", beschriftung);
    const kopf = tabelle.appendChild(document.createElement("thead"));
    const titel = kopf.appendChild(document.createElement("tr"));
    for (const name of daten.spalten) {
        const zelle = titel.appendChild(document.createElement("th"));
        zelle.setAttribute("scope", "col");
        zelle.textContent = name;
    }
    const inhalt = tabelle.appendChild(document.createElement("tbody"));
    for (const werte of daten.zeilen) {
        const zeile = inhalt.appendChild(document.createElement("tr"));
        for (const wert of werte) {
            const zelle = zeile.appendChild(document.createElement("td"));
            zelle.textContent = wert ?? "NULL";
            if (wert === null) zelle.className = "sql-null";
        }
    }
    return tabelle;
}

function beispielAnzeigen(ziel, beispiel) {
    ziel.replaceChildren();
    ziel.hidden = !beispiel;
    if (!beispiel) return;
    const titel = document.createElement("figcaption");
    titel.textContent = beispiel.titel ?? beispiel.sprache;
    ziel.appendChild(titel);
    if (beispiel.felder) {
        const liste = document.createElement("dl");
        for (const [bezeichnung, wert] of beispiel.felder) {
            const feld = document.createElement("dt");
            feld.textContent = bezeichnung;
            const angabe = document.createElement("dd");
            angabe.textContent = wert;
            liste.appendChild(feld);
            liste.appendChild(angabe);
        }
        ziel.appendChild(liste);
    }
    if (beispiel.tabelle) ziel.appendChild(beispielTabelle(beispiel.tabelle, titel.textContent));
    if (beispiel.text) {
        const block = document.createElement("pre");
        block.textContent = beispiel.text;
        ziel.appendChild(block);
    }
}

function frageAnzeigen() {

    const frage = aktiveFragen[aktuelleFrage];

    aktuelleAntworten = antwortenMischen(frage);

    fortschrittAnzeige.textContent =
        "Frage " +
        (aktuelleFrage + 1) +
        " von " +
        aktiveFragen.length;

    frageAnzeige.textContent = frage.frage;
    beispielAnzeigen(quizBeispiel, frage.beispiel);
    if (frage.beispiel) frageAnzeige.setAttribute("aria-describedby", "quiz-beispiel");
    else frageAnzeige.removeAttribute("aria-describedby");

    // Hinweis zum Fragentyp anzeigen
    antwortHinweis.hidden = false;

    if (frage.typ === "multiple-choice") {
        antwortHinweis.textContent = "☑ Mehrere Antworten können richtig sein.";
        antwortPruefenButton.style.display = "block";
        antwortPruefenButton.disabled = true;
    } else {
        antwortHinweis.textContent = "○ Eine Antwort auswählen.";
        antwortPruefenButton.style.display = "none";
    }

    antwortButtons.forEach((button, index) => {

        const antwort = aktuelleAntworten[index];

        button.classList.remove("ausgewaehlt");
        delete button.dataset.wertung;
        if (frage.codeAntworten) button.classList.add("code-antwort");
        else button.classList.remove("code-antwort");
        if (frage.typ === "multiple-choice") button.setAttribute("aria-pressed", "false");
        else button.removeAttribute("aria-pressed");

        if (antwort) {
            button.style.display = "block";
            button.textContent = antwort.text;
            button.disabled = false;
        } else {
            button.style.display = "none";
            button.textContent = "";
            button.disabled = true;
        }
    });

    ergebnis.textContent = "";

    quizAuswertung.innerHTML = "";

    naechsteFrageButton.style.display = "block";
    naechsteFrageButton.disabled = true;
    // Fokus auf der Frage lassen, Fortschritt und Modultitel unter dem Rückweg sichtbar halten.
    if (quizBegleitung || freieRunde) fokusAuf(frageAnzeige, document.querySelector("#quiz-bereich h1"));
}

function antwortAbschliessen(frage) {
    const wertungen = aktuelleAntworten.map((antwort, i) => {
        const wahl = antwortButtons[i].classList.contains("ausgewaehlt");
        if (wahl) return antwort.richtig ? "richtig" : "falsch";
        return antwort.richtig ? "fehlt" : null;
    });
    const richtig = !wertungen.includes("falsch") && !wertungen.includes("fehlt");
    if (richtig) {
        punkte++;
        punkteAnzeige.textContent = punkte;
    } else if (freieRunde) {
        freieRunde.fehler.add(frage.id);
    }

    // Erst nach der Wertung markieren. Den Status auch ohne Farberkennung lesbar halten.
    const bezeichnungen = {
        richtig: "✓ Richtig gewählt",
        falsch: "✗ Falsch gewählt",
        fehlt: frage.typ === "multiple-choice" ? "Richtig, aber nicht gewählt" : "Richtige Antwort"
    };
    antwortButtons.forEach((button, i) => {
        button.disabled = true;
        button.classList.remove("ausgewaehlt");
        if (!wertungen[i]) return;
        button.dataset.wertung = wertungen[i];
        const marke = document.createElement("span");
        marke.className = "antwort-wertung";
        marke.textContent = bezeichnungen[wertungen[i]];
        button.appendChild(marke);
    });

    ergebnis.textContent = richtig ? "✓ Richtig!" : "✗ Falsch!";
    if (!richtig) {
        if (frage.typ === "multiple-choice") {
            ergebnis.textContent = wertungen.includes("falsch")
                ? "✗ Prüfe deine Auswahl." : "✗ Deine Auswahl ist unvollständig.";
        }
        // Der Live-Bereich liest die Lösungen vor. Sichtbar stehen sie bereits an den Optionen.
        const loesung = document.createElement("span");
        loesung.className = "quiz-vorlesen";
        loesung.textContent = " Richtig ist folgende Auswahl. " +
            aktuelleAntworten.filter(a => a.richtig).map(a => a.text).join(" · ");
        ergebnis.appendChild(loesung);
    }
    const hinweis = frage.hinweis;
    if (hinweis) {
        const begruendung = document.createElement("span");
        begruendung.className = "weg-erklaerung";
        begruendung.textContent = hinweis;
        ergebnis.appendChild(begruendung);
    }
    antwortPruefenButton.disabled = true;
    antwortPruefenButton.style.display = "none";
    antwortHinweis.hidden = true;
    naechsteFrageButton.disabled = false;
    quizBegleitung?.antwort(frage.id, richtig);
}

antwortButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        if (!aktuelleAntworten[index]) return;
        const frage = aktiveFragen[aktuelleFrage];
        button.classList.toggle("ausgewaehlt");
        if (frage.typ === "multiple-choice") {
            button.setAttribute("aria-pressed", String(button.classList.contains("ausgewaehlt")));
            antwortPruefenButton.disabled = !Array.from(antwortButtons).some(
                b => b.classList.contains("ausgewaehlt")
            );
        } else {
            antwortAbschliessen(frage);
        }
    });
});

antwortPruefenButton.addEventListener("click", () => {
    const frage = aktiveFragen[aktuelleFrage];
    if (frage.typ === "multiple-choice") antwortAbschliessen(frage);
});

naechsteFrageButton.addEventListener("click", () => {

    aktuelleFrage++;

    if (aktuelleFrage < aktiveFragen.length) {

        frageAnzeigen();

    } else {

    frageAnzeige.textContent = "Quiz beendet!";
    beispielAnzeigen(quizBeispiel, null);
    frageAnzeige.removeAttribute("aria-describedby");
    antwortHinweis.hidden = true;
    antwortHinweis.textContent = "";
    antwortPruefenButton.style.display = "none";
    antwortPruefenButton.disabled = true;

    fortschrittAnzeige.textContent = "";

    ergebnis.textContent = "";

    antwortButtons.forEach((button) => {

        button.disabled = true;
        button.textContent = "";
        button.style.display = "none";

    });

    naechsteFrageButton.disabled = true;
    naechsteFrageButton.style.display = "none";

    quizErgebnisAnzeigen();

}

});

kategorieButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (button.dataset.kategorie === "netzwerk") {
            freiesQuizStarten(netzwerkFragen, "Netzwerktechnik");
        } else if (button.dataset.kategorie === "programmierung") {
            freiesQuizStarten(programmierungFragen, "Programmierung");
        }
    });
});

const navButtons = document.querySelectorAll(".nav-button");
const bereiche = document.querySelectorAll(".bereich");

function mobilesMenueSchliessen() {
    hauptnavigation.classList.remove("mobil-offen");
    mobileMenuButton.ariaExpanded = "false";
    mobileMenuButton.textContent = "☰ Menü";
}

mobileMenuButton.addEventListener("click", () => {
    const offen = hauptnavigation.classList.toggle("mobil-offen");
    mobileMenuButton.ariaExpanded = String(offen);
    mobileMenuButton.textContent = offen ? "✕ Menü" : "☰ Menü";
});

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (hauptnavigation.classList.contains("mobil-offen")) {
        mobilesMenueSchliessen();
        mobileMenuButton.focus();
    } else if (sucheErgebnisse.style.display === "block") {
        sucheErgebnisse.style.display = "none";
        sucheInput.focus();
    }
});

function fokusAuf(ziel, anfang = ziel) {
    ziel.tabIndex = -1;
    ziel.focus({preventScroll: true});
    anfang.scrollIntoView({block: "start"});
}

// Eine Unterseite kann zu einem anderen Menüeintrag gehören, etwa eine Vertiefung.
function bereichAnzeigen(id, menueId = id) {
    quizBegleitung = null;
    freieRunde = null;
    document.getElementById("modul-rueckweg").hidden = true;
    document.getElementById("quiz-modulhinweis").hidden = true;
    const ziel = document.getElementById(id);
    bereiche.forEach(b => b.classList.remove("aktiv"));
    ziel.classList.add("aktiv");
    navButtons.forEach(button => {
        const aktiv = button.dataset.bereich === menueId;
        if (aktiv) button.classList.add("aktiv");
        else button.classList.remove("aktiv");
        button.ariaCurrent = aktiv ? "page" : null;
    });
    mobilesMenueSchliessen();
    fokusAuf(ziel.querySelector("h1"));
}

function menueOeffnen(id) {
    document.querySelector('.nav-button[data-bereich="' + id + '"]').click();
}

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        const id = button.dataset.bereich;
        if (id === "lernfelder-bereich") lernfelderAnzeigen();
        if (id === "referenz-bereich") referenzZurueck.click();
        bereichAnzeigen(id);
    });
});

startQuizButton.addEventListener("click", () => menueOeffnen("quiz-auswahl-bereich"));
startLernfelderButton.addEventListener("click", () => menueOeffnen("lernfelder-bereich"));
function startBestandAnzeigen(gesamt = alleFragen.length) {
    const bestand = document.getElementById("start-bestand");
    bestand.textContent = lernfelder.length + " Lernfelder · " +
        lernfelder.flatMap(l => l.themen).length + " Themen · " + gesamt + " Fragen";
    if (gesamt > alleFragen.length) {
        const zusatz = document.createElement("span");
        zusatz.textContent = alleFragen.length + " im Quiz · " +
            (gesamt - alleFragen.length) + " zusätzlich im Lernpfad";
        bestand.appendChild(document.createElement("br"));
        bestand.appendChild(zusatz);
    }
}
startBestandAnzeigen();

document.querySelectorAll("[data-ziel], [data-ziel-vertiefung], [data-ziel-quiz], [data-ziel-referenz]")
    .forEach(button => button.addEventListener("click", () => {
        const {ziel, zielVertiefung, zielQuiz, zielReferenz} = button.dataset;
        if (ziel) menueOeffnen(ziel);
        if (zielVertiefung) document.querySelector('[data-vertiefung="' + zielVertiefung + '"]').click();
        if (zielQuiz) document.getElementById(zielQuiz).click();
        if (zielReferenz) {
            menueOeffnen("referenz-bereich");
            document.querySelector('[data-referenz="' + zielReferenz + '"]').click();
        }
    }));

// =========================================
// Schnellquiz
// =========================================

document.getElementById("schnellquiz-button").addEventListener("click", schnellquizStarten);


const vertiefungsKarten =
    document.querySelectorAll(".vertiefung-karte");

vertiefungsKarten.forEach((karte) => {

    karte.addEventListener("click", () => {

        const vertiefungId =
            karte.dataset.vertiefung;

        const vertiefung =
            vertiefungen[vertiefungId];


        if (!vertiefung) {

            console.warn(
                "Vertiefung konnte nicht gefunden werden:",
                vertiefungId
            );

            return;
        }


        let gefundenesLernfeld = null;
        let gefundenesThema = null;


        // Prüfen, ob die Vertiefung zu einem Thema gehört
        for (const lernfeld of lernfelder) {

            const thema =
                lernfeld.themen.find(
                    (thema) =>
                        thema.vertiefung === vertiefungId
                );

            if (thema) {

                gefundenesLernfeld =
                    lernfeld;

                gefundenesThema =
                    thema;

                break;
            }
        }


        bereichAnzeigen("lernfelder-bereich", "vertiefungen-bereich");
        vertiefungAnzeigen(gefundenesLernfeld, gefundenesThema, vertiefung, true);
    });
});
// =========================================
// IT-Referenz
// =========================================

const referenzKarten =
    document.querySelectorAll(".referenz-karte");

const referenzAuswahl =
    document.querySelector(".referenz-auswahl");

const referenzDetail =
    document.getElementById("referenz-detail");

const referenzTitel =
    document.getElementById("referenz-titel");

const referenzSuche =
    document.getElementById("referenz-suche");

const referenzTreffer =
    document.getElementById("referenz-treffer");

const referenzListe =
    document.getElementById("referenz-liste");

const referenzZurueck =
    document.getElementById("referenz-zurueck");

let aktuelleReferenzKategorie = null;


function referenzEintraegeAnzeigen(eintraege) {

    referenzListe.innerHTML = "";

    referenzTreffer.textContent =
        eintraege.length +
        (eintraege.length === 1
            ? " Eintrag"
            : " Einträge");

    eintraege.forEach((eintrag) => {

        const karte =
            document.createElement("div");

        karte.classList.add("referenz-eintrag");

        const begriff =
            document.createElement("h3");

        begriff.textContent = eintrag.begriff;

        karte.appendChild(begriff);


        if (eintrag.bedeutung) {

            const bedeutung =
                document.createElement("p");

            bedeutung.classList.add(
                "referenz-bedeutung"
            );

            bedeutung.textContent =
                eintrag.bedeutung;

            karte.appendChild(bedeutung);
        }


        const erklaerung =
            document.createElement("p");

        erklaerung.textContent =
            eintrag.erklaerung;

        karte.appendChild(erklaerung);

        referenzListe.appendChild(karte);
    });
}


referenzKarten.forEach((karte) => {

    karte.addEventListener("click", () => {

        const kategorie =
            karte.dataset.referenz;

        const daten =
            referenzDaten[kategorie];

        if (!daten) {
            console.warn(
                "Referenz-Kategorie nicht gefunden:",
                kategorie
            );
            return;
        }

        aktuelleReferenzKategorie =
            kategorie;

        referenzAuswahl.style.display =
            "none";

        referenzDetail.style.display =
            "block";

        referenzTitel.textContent =
            daten.titel;

        referenzSuche.value = "";
        fokusAuf(referenzTitel);

        referenzEintraegeAnzeigen(
            daten.eintraege
        );
    });
});


referenzSuche.addEventListener(
    "input",
    () => {

        if (!aktuelleReferenzKategorie) {
            return;
        }

        const suchtext =
            referenzSuche.value
                .toLowerCase()
                .trim();

        const daten =
            referenzDaten[
                aktuelleReferenzKategorie
            ];

        const gefilterteEintraege =
            daten.eintraege.filter(
                (eintrag) => {

                    const text = [
                        eintrag.begriff,
                        eintrag.bedeutung || "",
                        eintrag.erklaerung
                    ]
                        .join(" ")
                        .toLowerCase();

                    return text.includes(
                        suchtext
                    );
                }
            );

        referenzEintraegeAnzeigen(
            gefilterteEintraege
        );
    }
);


referenzZurueck.addEventListener(
    "click",
    () => {

        aktuelleReferenzKategorie = null;

        referenzDetail.style.display =
            "none";

        referenzAuswahl.style.display =
            "grid";

        referenzSuche.value = "";
    }
);

function darkModeAktualisieren() {

    const darkModeAktiv =
        document.body.classList.contains("dark-mode");

    darkmodeButton.textContent = darkModeAktiv ? "☀ Heller Modus" : "☾ Dunkler Modus";
}


darkmodeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const darkModeAktiv =
        document.body.classList.contains("dark-mode");

    try { localStorage.setItem("darkMode", darkModeAktiv); }
    catch { /* Darstellung bleibt für diese Sitzung aktiv. */ }

    darkModeAktualisieren();
});


try {
    if (localStorage.getItem("darkMode") === "true") document.body.classList.add("dark-mode");
} catch { /* Auch ohne Speicher müssen Suche und AP1 starten. */ }

darkModeAktualisieren();

lernfelderAnzeigen();
frageAnzeigen();
// =========================================
// Globale Lerninhalt-Suche
// =========================================

const sucheInput =
    document.getElementById("suche-input");

const sucheErgebnisse =
    document.getElementById("suche-ergebnisse");


const suchIndex = [];


// Hilfsfunktion für Vertiefungsinhalte
function abschnittSuchtextErzeugen(abschnitt) {

    const texte = [
        abschnitt.id,
        abschnitt.titel,
        abschnitt.merksatz,
        abschnitt.hinweis
    ];


    for (const uebung of abschnitt.uebungen || []) texte.push(uebung.titel, uebung.aufgabe);
    for (const zeile of abschnitt.tabelle || []) texte.push(...Object.values(zeile));

    if (abschnitt.texte) {
        texte.push(...abschnitt.texte);
    }


    if (abschnitt.liste) {
        texte.push(...abschnitt.liste);
    }


    if (abschnitt.beispiel) {

        texte.push(
            abschnitt.beispiel.titel,
            abschnitt.beispiel.text
        );
    }


    return texte
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
}


// Suchindex aufbauen
lernfelder.forEach(lernfeld => {

    // Lernfeld selbst
    suchIndex.push({

        typ: "lernfeld",

        titel:
            lernfeld.nummer +
            " – " +
            lernfeld.kurzTitel,

        info:
            "Lernfeld",

        suchtext: [
            lernfeld.id,
            lernfeld.nummer,
            lernfeld.titel,
            lernfeld.kurzTitel,
            lernfeld.beschreibung
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase(),

        lernfeld: lernfeld
    });


    // Themen des Lernfelds
    lernfeld.themen.forEach(thema => {

        suchIndex.push({

            typ: "thema",

            titel:
                thema.titel,

            info:
                lernfeld.nummer +
                " – " +
                lernfeld.kurzTitel,

            suchtext: [
                thema.id,
                thema.titel,
                thema.erklaerung,
                thema.merksatz
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase(),

            lernfeld: lernfeld,
            thema: thema
        });


    });
});

// Jede fachliche Quelle nur einmal eintragen, auch ohne Lernfeldzuordnung.
for (const [id, vertiefung] of Object.entries(vertiefungen)) {
    for (const abschnitt of vertiefung.abschnitte) {
        suchIndex.push({
            typ: "kapitel", id, abschnitt,
            titel: abschnitt.titel,
            info: "Vertiefung · " + (id === "wiso" ? "WiSo" : vertiefung.titel),
            suchtext: [id, vertiefung.titel, abschnittSuchtextErzeugen(abschnitt)]
                .join(" ").toLowerCase()
        });
    }
}
for (const [kategorie, daten] of Object.entries(referenzDaten)) {
    for (const eintrag of daten.eintraege) {
        suchIndex.push({
            typ: "referenz", kategorie, eintrag,
            titel: eintrag.begriff,
            info: "IT-Referenz · " + daten.titel,
            suchtext: [daten.titel, kategorie, eintrag.id, eintrag.begriff,
                eintrag.bedeutung, eintrag.erklaerung].join(" ").toLowerCase()
        });
    }
}

// Bewertung eines Treffers
function suchTrefferBewerten(
    treffer,
    suchbegriff
) {

    const titel =
        treffer.titel.toLowerCase();


    if (titel === suchbegriff) {
        return 100;
    }


    if (titel.startsWith(suchbegriff)) {
        return 80;
    }


    if (titel.includes(suchbegriff)) {
        return 60;
    }


    if (
        treffer.suchtext.includes(
            suchbegriff
        )
    ) {
        return 20;
    }


    return 0;
}


// Lernfelder-Bereich öffnen
function lernfelderBereichOeffnen() {
    menueOeffnen("lernfelder-bereich");
}


// Treffer öffnen
function suchTrefferOeffnen(treffer) {

    let ziel;
    if (treffer.typ === "referenz") {
        document.querySelector('.nav-button[data-bereich="referenz-bereich"]').click();
        document.querySelector('.referenz-karte[data-referenz="' + treffer.kategorie + '"]').click();
        referenzSuche.value = treffer.eintrag.begriff;
        referenzEintraegeAnzeigen([treffer.eintrag]);
        ziel = referenzListe.querySelector(".referenz-eintrag");
        ziel.tabIndex = -1;
        ziel.focus();
    } else if (treffer.typ === "kapitel") {
        document.querySelector('.vertiefung-karte[data-vertiefung="' + treffer.id + '"]').click();
        ziel = document.getElementById("vertiefung-" + treffer.abschnitt.id);
        ziel.open = true;
        ziel.querySelector("summary").focus();
    } else {
        lernfelderBereichOeffnen();
        if (treffer.typ === "lernfeld") lernfeldDetailsAnzeigen(treffer.lernfeld);
        else themaDetailsAnzeigen(treffer.lernfeld, treffer.thema);
        ziel = lernfelderListe;
    }
    ziel.scrollIntoView({block: "start"});

    // Suche danach schließen
    sucheInput.value = "";

    sucheErgebnisse.innerHTML = "";

    sucheErgebnisse.style.display =
        "none";
}


// Treffer anzeigen
function sucheAusfuehren() {

    const suchbegriff =
        sucheInput.value
            .trim()
            .toLowerCase();


    sucheErgebnisse.innerHTML = "";


    // Erst ab zwei Zeichen suchen
    if (suchbegriff.length < 2) {

        sucheErgebnisse.style.display =
            "none";

        return;
    }


    const treffer =
        suchIndex
            .map(eintrag => ({
                eintrag: eintrag,

                punkte:
                    suchTrefferBewerten(
                        eintrag,
                        suchbegriff
                    )
            }))
            .filter(
                treffer =>
                    treffer.punkte > 0
            )
            .sort(
                (a, b) =>
                    b.punkte - a.punkte
            );


    // Keine Treffer
    if (treffer.length === 0) {

        const keineTreffer =
            document.createElement("div");

        keineTreffer.classList.add(
            "suche-keine-treffer"
        );

        keineTreffer.textContent =
            "Keine passenden Lerninhalte gefunden.";

        sucheErgebnisse.appendChild(
            keineTreffer
        );

        sucheErgebnisse.style.display =
            "block";

        return;
    }


    // Treffer erzeugen
    treffer.forEach(
        ({ eintrag }) => {

            const trefferElement =
                document.createElement("button");

            trefferElement.classList.add(
                "suche-treffer"
            );


            const titel =
                document.createElement("span");

            titel.classList.add(
                "suche-treffer-titel"
            );

            titel.textContent =
                eintrag.titel;


            const info =
                document.createElement("span");

            info.classList.add(
                "suche-treffer-info"
            );

            info.textContent =
                eintrag.info;


            trefferElement.appendChild(
                titel
            );

            trefferElement.appendChild(
                info
            );


            trefferElement.addEventListener(
                "click",
                () => {

                    suchTrefferOeffnen(
                        eintrag
                    );

                }
            );


            sucheErgebnisse.appendChild(
                trefferElement
            );

        }
    );


    sucheErgebnisse.style.display =
        "block";
}


// Während der Eingabe suchen
sucheInput.addEventListener(
    "input",
    sucheAusfuehren
);


// Suche beim Klick außerhalb schließen
document.addEventListener(
    "click",
    event => {

        if (
            !event.target.closest(
                ".suche-container"
            )
        ) {

            sucheErgebnisse.style.display =
                "none";
        }

    }
);
