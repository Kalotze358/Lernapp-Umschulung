// Prüfungsauswahl und AP1-Training
(function () {
const ap1FortschrittInhalt = document.getElementById("ap1-fortschritt-inhalt");

function ap1FortschrittAktualisieren() {
    let ergebnisse;
    try {
        ergebnisse = ap1Speicher.lesen();
    } catch (fehler) {
        ap1FortschrittInhalt.textContent =
            "AP1-Stand nicht verfügbar. " + fehler.message + " Gespeicherte Daten bleiben erhalten.";
        return;
    }

    if (ergebnisse.length === 0) {

        ap1FortschrittInhalt.innerHTML =
            "<p>Noch keine Aufgaben bearbeitet.</p>";

        return;
    }


    // =========================================
    // Gesamtpunktzahl
    // =========================================

    const gesamtErreicht =
        ergebnisse.reduce(
            (summe, ergebnis) =>
                summe + ergebnis.punkteErreicht,
            0
        );

    const gesamtMoeglich =
        ergebnisse.reduce(
            (summe, ergebnis) =>
                summe + ergebnis.punkteMoeglich,
            0
        );


    const gesamtProzent =
        gesamtMoeglich > 0
            ? Math.round(
                (gesamtErreicht /
                    gesamtMoeglich) * 100
            )
            : 0;


    // =========================================
    // AP1-Bereiche
    // =========================================

    const bereiche = [

        {
            id: "hardware",
            name: "🖥️ Hardware & Arbeitsplatz"
        },

        {
            id: "netzwerk",
            name: "🌐 Netzwerkgrundlagen"
        },

        {
            id: "sicherheit",
            name: "🔐 IT-Sicherheit & Datenschutz"
        },

        {
            id: "projekt",
            name: "📋 Projektmanagement"
        },

        {
            id: "wirtschaft",
            name: "💰 Wirtschaftlichkeit & Beschaffung"
        },

        {
            id: "daten",
            name: "💾 Daten & Programmierung"
        }

    ];


    let bereicheHtml = "";


    bereiche.forEach(bereich => {

        const bereichErgebnisse =
            ergebnisse.filter(
                ergebnis =>
                    ergebnis.bereich === bereich.id
            );


        if (bereichErgebnisse.length === 0) {

            bereicheHtml += `

                <div class="fortschritt-zeile">

                    <span>${bereich.name}</span>

                    <strong>–</strong>

                </div>
            `;

            return;
        }


        const erreicht =
            bereichErgebnisse.reduce(
                (summe, ergebnis) =>
                    summe +
                    ergebnis.punkteErreicht,
                0
            );

        const moeglich =
            bereichErgebnisse.reduce(
                (summe, ergebnis) =>
                    summe +
                    ergebnis.punkteMoeglich,
                0
            );


        const prozent =
            Math.round(
                (erreicht / moeglich) * 100
            );


        bereicheHtml += `

            <div class="fortschritt-zeile">

                <span>${bereich.name}</span>

                <strong>${prozent} %</strong>

            </div>
        `;

    });


    ap1FortschrittInhalt.innerHTML = `

        <div class="fortschritt-gesamt">

            <div>
                <span>Gesamt</span>
                <strong>${gesamtProzent} %</strong>
            </div>

            <div>
                <span>Bearbeitete Aufgaben</span>
                <strong>${ergebnisse.length}</strong>
            </div>

            <div>
                <span>Punkte</span>
                <strong>
                    ${gesamtErreicht} / ${gesamtMoeglich}
                </strong>
            </div>

        </div>

        <details class="fortschritt-bereiche">
            <summary>Ergebnisse nach Themenbereich</summary>
            ${bereicheHtml}
        </details>
    `;
}

// Sicherungsdateien werden nur im Speicher des aktuellen Dokuments geprüft.
function sicherungEinrichten() {
    const element = id => document.getElementById("ap1-" + id);
    const datei = element("datei");
    const melden = text => { element("meldung").textContent = text; };
    const ersetzen = element("ersetzen");
    const importieren = element("import");
    let pruefung = null;
    let inhalt = "";
    let lauf = 0;

    function aktualisieren() {
        try { element("vorher").hidden = !ap1Speicher.hatRuecksicherung(); }
        catch { element("vorher").hidden = true; }
    }

    function leeren(dateiBehalten = false) {
        lauf++;
        pruefung = null;
        inhalt = "";
        if (!dateiBehalten) datei.value = "";
        ersetzen.checked = false;
        element("vergleich").replaceChildren();
        element("vorschau").hidden = true;
        importieren.disabled = true;
    }

    function herunterladen(vorher) {
        try {
            const json = ap1Speicher.exportieren(vorher);
            const url = URL.createObjectURL(new Blob([json], {type:"application/json"}));
            const link = document.createElement("a");
            link.href = url;
            link.download = (vorher ? "AP1-vor-Import-" : "AP1-Stand-") +
                new Date().toISOString().replace(/[:.]/g, "-") + ".json";
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            melden("Download angefordert. Wähle die gespeicherte Datei zur Kontrolle aus.");
        } catch (e) { melden(e.message); }
    }

    function punkte(e) {
        return e ? e.punkteErreicht + "/" + e.punkteMoeglich + " am " +
            new Date(e.datum).toLocaleString("de-DE") : "noch offen";
    }

    function anzeigen() {
        const plan = ap1Speicher.vorschau(inhalt, ersetzen.checked);
        const liste = element("vergleich");
        liste.replaceChildren();
        for (const z of plan.zeilen) {
            const li = document.createElement("li");
            const titel = document.createElement("strong");
            titel.textContent = z.titel;
            const vergleich = document.createElement("div");
            vergleich.textContent = "Hier: " + punkte(z.bisher) + " · Datei: " + punkte(z.eingang);
            const aktion = document.createElement("span");
            aktion.textContent = z.anwenden ? (z.konflikt ? "Ersetzen" : "Ergänzen") :
                (z.konflikt ? "Lokalen Stand behalten" : "Identisch");
            li.appendChild(titel);
            li.appendChild(vergleich);
            li.appendChild(aktion);
            liste.appendChild(li);
        }
        element("konflikt").hidden = !plan.zeilen.some(z => z.konflikt);
        element("vorschau").hidden = false;
        importieren.disabled = !plan.anzahl;
        importieren.textContent = plan.anzahl ? "Änderungen übernehmen (" + plan.anzahl + ")" : "Keine Änderungen";
        melden((plan.alt ? "Altformat" : "AP1-Sicherung v1") + " geprüft. " +
            plan.anzahl + " Änderungen, danach " + plan.gesamt + " bearbeitete Aufgaben.");
        pruefung = plan;
    }

    element("export").addEventListener("click", () => herunterladen(false));
    element("vorher").addEventListener("click", () => herunterladen(true));
    element("abbrechen").addEventListener("click", () => {
        leeren();
        melden("Abgebrochen. Der Stand ist unverändert.");
    });
    datei.addEventListener("change", async () => {
        const file = datei.files[0];
        leeren(true);
        const nummer = lauf;
        melden("");
        if (!file) return;
        try {
            if (file.size > ap1Speicher.MAX_BYTES) throw Error("Maximal 512 KiB zulässig.");
            const text = await file.text();
            if (nummer !== lauf) return;
            inhalt = text;
            anzeigen();
        } catch (e) {
            if (nummer !== lauf) return;
            leeren();
            melden("Datei nicht übernommen. " + e.message);
        }
    });
    ersetzen.addEventListener("change", () => {
        try { anzeigen(); }
        catch (e) { leeren(); melden(e.message); }
    });
    importieren.addEventListener("click", () => {
        try {
            if (pruefung?.uebernehmen()) melden("AP1-Stand übernommen und lokal gespeichert.");
        } catch (e) { melden("Import abgebrochen. " + e.message); }
        leeren();
        aktualisieren();
        ap1FortschrittAktualisieren();
    });
    window.addEventListener("storage", event => {
        if (event.key === null || event.key === "fisi.ap1.v1" || event.key === "ap1-pruefungsergebnisse") {
            if (pruefung || datei.value) {
                leeren();
                melden("Stand geändert. Bitte wähle die Datei erneut aus.");
            }
            aktualisieren();
        }
    });
    element("sicherung").addEventListener("toggle", aktualisieren);
    aktualisieren();
}
sicherungEinrichten();

// AP1, AP2 und WiSo teilen sich eine Prüfungsauswahl. Der Aufgabenstand
// und alle Antworten existieren ausschließlich im Speicher dieses Dokuments.
const uebersicht = document.querySelector("#pruefung-bereich > .pruefung-auswahl");
const details = document.querySelectorAll("#pruefung-bereich > .pruefung-detail");
const inhalt = document.getElementById("ap1-aufgabe-inhalt");
const weiter = document.getElementById("ap1-weiter");
const entwuerfe = new Map();
let aufgaben = [];
let index = 0;

function seiteAnzeigen(name) {
    uebersicht.style.display = name ? "none" : "grid";
    for (const detail of details) {
        detail.style.display = detail.id === name + "-bereich" ? "block" : "none";
    }
    const titel = name
        ? document.querySelector("#" + name + "-bereich h2")
        : document.querySelector("#pruefung-bereich h1");
    fokusAuf(titel, document.querySelector("#pruefung-bereich h1"));
}

function aufgabeAnzeigen(position) {
    const frage = aufgaben[position];
    if (!frage) return;
    index = position;
    weiter.textContent = "Weiterüben · " + frage.titel + " →";
    weiter.hidden = false;

    const systeme = frage.systeme.map(system => `
        <div class="pruefungs-system">
            <h3>${system.name}</h3>
            <ul>${system.daten.map(datum => `<li>${datum}</li>`).join("")}</ul>
        </div>`).join("");

    inhalt.innerHTML = `
        <p class="pruefungs-aufgabenstand">Aufgabe ${position + 1} von ${aufgaben.length} · ${frage.punkte} Punkte</p>
        <h2 tabindex="-1">${frage.titel}</h2>
        <div class="pruefungs-situation">
            <h3>Ausgangssituation</h3>
            <p>${frage.situation.trim()}</p>
        </div>
        <div class="pruefungs-systeme">${systeme}</div>
        <div class="pruefungs-aufgabe">
            <h3>Aufgabe</h3>
            <p>${frage.aufgabe.trim()}</p>
            <label for="ap1-freie-antwort"><strong>Deine Antwort</strong></label>
            <textarea id="ap1-freie-antwort" rows="5" autocomplete="off"
                aria-describedby="ap1-entwurf" placeholder="Begründe deine Entscheidung …"></textarea>
            <p id="ap1-entwurf">Der Entwurf bleibt beim Aufgabenwechsel erhalten. Beim Neuladen oder Schließen des Tabs geht er verloren.</p>
            <button id="ap1-musterloesung-button" class="pruefung-aktion-button"
                aria-controls="ap1-musterloesung ap1-selbstbewertung" aria-expanded="false">
                Musterlösung anzeigen
            </button>
            <div id="ap1-musterloesung" hidden>
                <h3>Musterlösung</h3>
                <p></p>
            </div>
            <div id="ap1-selbstbewertung" class="ap1-selbstbewertung" hidden>
                <h3>Selbstbewertung</h3>
                <p>Vergleiche deine Antwort mit der Musterlösung. Wie viele Punkte gibst du dir?</p>
                <div id="ap1-punkte-buttons">
                    ${Array.from({length: frage.punkte + 1}, (_, n) =>
                        `<button class="punkte-button" data-punkte="${n}" aria-pressed="false">${n}</button>`).join("")}
                </div>
                <p id="ap1-punkte-ergebnis" role="status"></p>
            </div>
        </div>
        <div class="pruefungs-navigation">
            <button id="ap1-vorherige-aufgabe" class="pruefung-aktion-button">← Vorherige Aufgabe</button>
            <button id="ap1-naechste-aufgabe" class="pruefung-aktion-button">Nächste Aufgabe →</button>
        </div>`;

    const antwort = document.getElementById("ap1-freie-antwort");
    // Freitext niemals als HTML einsetzen oder in die JSON-Sicherung aufnehmen.
    antwort.value = entwuerfe.get(frage.id) ?? "";
    antwort.addEventListener("input", () => {
        if (antwort.value) entwuerfe.set(frage.id, antwort.value);
        else entwuerfe.delete(frage.id);
    });

    const vorher = document.getElementById("ap1-vorherige-aufgabe");
    const nachher = document.getElementById("ap1-naechste-aufgabe");
    vorher.disabled = position === 0;
    nachher.disabled = position === aufgaben.length - 1;
    vorher.addEventListener("click", () => aufgabeAnzeigen(position - 1));
    nachher.addEventListener("click", () => aufgabeAnzeigen(position + 1));

    const muster = document.getElementById("ap1-musterloesung");
    const anzeigen = document.getElementById("ap1-musterloesung-button");
    const bewertung = document.getElementById("ap1-selbstbewertung");
    anzeigen.addEventListener("click", () => {
        const oeffnen = muster.hidden;
        muster.querySelector("p").textContent = oeffnen ? frage.musterloesung.trim() : "";
        muster.hidden = bewertung.hidden = !oeffnen;
        anzeigen.ariaExpanded = String(oeffnen);
        anzeigen.textContent = oeffnen ? "Musterlösung ausblenden" : "Musterlösung anzeigen";
    });

    const meldung = document.getElementById("ap1-punkte-ergebnis");
    const punktButtons = inhalt.querySelectorAll(".punkte-button");
    for (const button of punktButtons) {
        button.addEventListener("click", () => {
            const punkte = Number(button.dataset.punkte);
            try {
                ap1Speicher.speichern(frage, punkte);
            } catch {
                meldung.textContent = "Nicht gespeichert. Prüfe Browserzugriff, Daten und freien Speicher.";
                ap1FortschrittAktualisieren();
                return;
            }
            for (const b of punktButtons) {
                b.classList.remove("ausgewaehlt");
                b.ariaPressed = String(b === button);
            }
            button.classList.add("ausgewaehlt");
            const prozent = Math.round(punkte / frage.punkte * 100);
            meldung.textContent = `${punkte} von ${frage.punkte} Punkten – ${prozent} %`;
            ap1FortschrittAktualisieren();
        });
    }
    seiteAnzeigen("ap1-aufgabe");
}

for (const name of ["ap1", "ap2", "wiso"]) {
    document.querySelector('[data-pruefung="' + name + '"]')
        .addEventListener("click", () => seiteAnzeigen(name));
    document.getElementById(name + "-zurueck").addEventListener("click", () => seiteAnzeigen(""));
}

for (const [selektor, ziel] of [
    ['[data-ap1="themen"]', "ap1-themen"],
    ["#ap1-themen-zurueck", "ap1"],
    ['[data-ap1-thema="hardware"]', "ap1-hardware"],
    ["#ap1-direkt", "ap1-hardware"],
    ["#ap1-hardware-zurueck", "ap1-themen"],
    ["#ap1-aufgabe-zurueck", "ap1-hardware"]
]) {
    document.querySelector(selektor).addEventListener("click", () => seiteAnzeigen(ziel));
}

for (const button of document.querySelectorAll("[data-hardware-thema]")) {
    const fragen = ap1Pruefungsfragen.filter(f =>
        f.bereich === "hardware" && f.thema === button.dataset.hardwareThema
    );
    const hinweis = document.createElement("small");
    hinweis.textContent = fragen.length ? fragen.length + (fragen.length === 1 ? " Aufgabe" : " Aufgaben") : "Geplant";
    button.appendChild(hinweis);
    button.disabled = !fragen.length;
    button.addEventListener("click", () => {
        aufgaben = fragen;
        aufgabeAnzeigen(0);
    });
}

weiter.addEventListener("click", () => aufgabeAnzeigen(index));
document.getElementById("start-hardware-button").addEventListener("click", () => {
    menueOeffnen("pruefung-bereich");
    seiteAnzeigen("ap1-hardware");
});

document.querySelector('.nav-button[data-bereich="pruefung-bereich"]').addEventListener("click", () => {
    seiteAnzeigen("");
    ap1FortschrittAktualisieren();
});
window.addEventListener("storage", ap1FortschrittAktualisieren);
ap1FortschrittAktualisieren();
})();
