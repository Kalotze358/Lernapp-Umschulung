// Gemeinsame Datei, getrennte lokale Speicher. AP1 bleibt für seine eigenen Daten zuständig.
function lernSicherung(module, staende) {
    const vorher = "fisi.lernstand.vorImport.v1";
    const limit = 1024 * 1024;
    const katalog = new Map(module.map(m => [m.id, m]));
    const gleich = (a,b) => JSON.stringify(a) === JSON.stringify(b);
    const geaendert = "Stand geändert. Bitte die Datei erneut prüfen.";

    function standLesen() {
        const werte = new Map();
        const daten = {format:"fisi-lernstand", version:1, module:{}, ap1:null};
        for (const m of module) {
            const roh = staende.get(m.id).gespeicherterStand();
            werte.set(modulSchluessel(m), roh);
            if (roh !== null) daten.module[m.id] = modulVersionen(m, JSON.parse(roh));
        }
        if (ap1Speicher.lesen().length) daten.ap1 = JSON.parse(ap1Speicher.exportieren());
        return {werte, daten};
    }

    function lesen(text) {
        if (typeof text !== "string" || new Blob([text]).size > limit) throw Error("Maximal 1 MiB zulässig.");
        let d;
        try { d = JSON.parse(text); } catch { throw Error("Die JSON-Datei ist beschädigt."); }
        if (d?.format === "fisi-ap1" || Array.isArray(d)) throw Error("Reine AP1-Dateien bitte in der Prüfungsvorbereitung einlesen.");
        if (d?.format !== "fisi-lernstand" || d.version !== 1 || Object.keys(d).length !== 4
            || !d.module || typeof d.module !== "object" || Array.isArray(d.module)
            || (d.ap1 !== null && d.ap1?.format !== "fisi-ap1")) throw Error("Unbekanntes Sicherungsformat.");
        if (!d.ap1 && !Object.keys(d.module).length) throw Error("Keine Lernstände enthalten.");
        for (const [id,versionen] of Object.entries(d.module)) {
            if (!katalog.has(id)) throw Error("Unbekanntes Modul in der Datei.");
            const m = katalog.get(id);
            d.module[id] = modulVersionen(m, versionen);
            if (Object.keys(versionen).some(v => v > m.version)) {
                throw Error("Die Datei enthält eine neuere Fassung von " + m.titel + ". Bitte mit der neueren App öffnen.");
            }
        }
        return d;
    }

    function exportieren(alt = false) {
        const d = alt ? lesen(localStorage.getItem(vorher)) : standLesen().daten;
        if (alt && d.ap1) ap1Speicher.vorschau(JSON.stringify(d.ap1));
        if (!d.ap1 && !Object.keys(d.module).length) throw Error("Noch kein Fortschritt zum Sichern vorhanden.");
        const text = JSON.stringify(d, null, 2);
        lesen(text);
        return text;
    }

    function vorschau(text, ersetzen = false) {
        const eingang = lesen(text);
        const quelle = standLesen();
        const lokal = quelle.daten;
        const alt = localStorage.getItem(vorher);
        const ap1 = eingang.ap1 && ap1Speicher.vorschau(JSON.stringify(eingang.ap1), ersetzen);
        const zeilen = [];
        const schreiben = new Map();
        for (const [id,versionen] of Object.entries(eingang.module)) {
            const m = katalog.get(id);
            const ziel = {...lokal.module[id]};
            for (const [v,wert] of Object.entries(versionen)) {
                const bisher = ziel[v];
                const konflikt = !!bisher && !gleich(bisher,wert);
                const anwenden = !bisher || (konflikt && ersetzen);
                zeilen.push({titel:m.titel + " · " + v, bisher, eingang:wert, konflikt, anwenden});
                if (anwenden) {
                    ziel[v] = wert;
                    schreiben.set(modulSchluessel(m), JSON.stringify(ziel));
                }
            }
        }
        if (ap1) for (const zeile of ap1.zeilen) zeilen.push({...zeile, titel:"AP1 · " + zeile.titel});
        const anzahl = zeilen.filter(z => z.anwenden).length;

        function uebernehmen() {
            if (!anzahl) return false;
            const aktuell = standLesen();
            if (!gleich(lokal, aktuell.daten) || localStorage.getItem(vorher) !== alt) throw Error(geaendert);
            const protokoll = [];
            function setzen(key, wert, erwartet) {
                if (localStorage.getItem(key) !== erwartet) throw Error(geaendert);
                localStorage.setItem(key, wert);
                protokoll.push({key, wert, erwartet});
            }
            try {
                if (lokal.ap1 || Object.keys(lokal.module).length) setzen(vorher, JSON.stringify(lokal), alt);
                for (const [key, wert] of schreiben) setzen(key, wert, quelle.werte.get(key));
                // AP1 schreibt zuletzt mit eigener Konfliktprüfung in genau einem setItem.
                if (ap1?.anzahl) ap1.uebernehmen();
            } catch (e) {
                // localStorage bietet keine Transaktion über mehrere Schlüssel.
                let unvollstaendig = false;
                for (const {key, wert, erwartet} of protokoll.reverse()) {
                    if (unvollstaendig && key === vorher) break;
                    try {
                        if (localStorage.getItem(key) !== wert) { unvollstaendig = true; continue; }
                        if (erwartet === null) localStorage.removeItem(key);
                        else localStorage.setItem(key, erwartet);
                    } catch { unvollstaendig = true; }
                }
                if (unvollstaendig) throw Error("Rücknahme unvollständig. Prüfe den Stand vor dem Import.");
                throw Error(e.message === geaendert ? geaendert : "Speichern fehlgeschlagen. Keine Änderungen übernommen.");
            }
            for (const m of module) staende.set(m.id, modulSpeicher(m));
            return true;
        }
        return {zeilen, anzahl, uebernehmen};
    }
    return {exportieren, vorschau, limit, hatVorher: () => localStorage.getItem(vorher) !== null};
}

function lernSicherungEinrichten(sicherung, aktualisieren) {
    const el = name => document.getElementById("stand-" + name);
    const datei = el("datei");
    const melden = text => { el("meldung").textContent = text; };
    let lauf = 0, inhalt, plan;
    function leeren(behalten = false) {
        lauf++;
        plan = inhalt = null;
        if (!behalten) datei.value = "";
        el("ersetzen").checked = false;
        el("vorschau").hidden = el("import").disabled = true;
        el("liste").replaceChildren();
        try { el("vorher").hidden = !sicherung.hatVorher(); }
        catch { el("vorher").hidden = true; }
    }

    function download(alt) {
        try {
            const json = sicherung.exportieren(alt);
            const link = document.createElement("a");
            const url = URL.createObjectURL(new Blob([json], {type:"application/json"}));
            link.href = url;
            link.download = (alt ? "FiSi-vor-Import-" : "FiSi-Lernstand-") +
                new Date().toISOString().replace(/[:.]/g, "-") + ".json";
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            melden("Download angefordert. Wähle die Datei zur Kontrolle unten aus.");
        } catch (e) { melden(e.message); }
    }

    function beschreiben(wert) {
        if (!wert) return "kein Eintrag";
        if (wert.frageId) return wert.punkteErreicht + "/" + wert.punkteMoeglich + " am " + new Date(wert.datum).toLocaleString("de-DE");
        const status = {verstanden:"Verstanden", ueben:"Noch üben", offen:"Begonnen"}[wert.urteil];
        return status + (wert.punkte === null ? "" : " · " + wert.punkte + " richtig") +
            (wert.fehler.length ? " · offene Fragen " + wert.fehler.join(", ") : "");
    }

    function anzeigen() {
        plan = sicherung.vorschau(inhalt, el("ersetzen").checked);
        el("liste").replaceChildren();
        for (const z of plan.zeilen) {
            const li = document.createElement("li");
            const titel = document.createElement("strong");
            titel.textContent = z.titel;
            const details = document.createElement("div");
            details.textContent = "Hier " + beschreiben(z.bisher) + " · Datei " + beschreiben(z.eingang);
            const aktion = document.createElement("span");
            aktion.textContent = z.anwenden ? (z.konflikt ? "Ersetzen" : "Ergänzen") :
                (z.konflikt ? "Lokalen Stand behalten" : "Identisch");
            for (const teil of [titel,details,aktion]) li.appendChild(teil);
            el("liste").appendChild(li);
        }
        el("konflikt").hidden = !plan.zeilen.some(z => z.konflikt);
        el("vorschau").hidden = false;
        el("import").disabled = !plan.anzahl;
        melden(plan.anzahl ? "Datei geprüft. Du kannst " + plan.anzahl +
            (plan.anzahl === 1 ? " Änderung übernehmen." : " Änderungen übernehmen.") :
            "Datei geprüft. Mit dieser Auswahl ändert sich nichts.");
    }
    el("export").addEventListener("click", () => download(false));
    el("vorher").addEventListener("click", () => download(true));
    el("abbruch").addEventListener("click", () => { leeren(); melden("Abgebrochen. Der Stand ist unverändert."); });
    datei.addEventListener("change", async () => {
        const file = datei.files[0];
        leeren(true);
        const nummer = lauf;
        melden("");
        if (!file) return;
        try {
            if (file.size > sicherung.limit) throw Error("Maximal 1 MiB zulässig.");
            const text = await file.text();
            if (lauf !== nummer) return;
            inhalt = text;
            anzeigen();
        } catch (e) {
            if (lauf === nummer) { leeren(); melden("Datei nicht übernommen. " + e.message); }
        }
    });
    el("ersetzen").addEventListener("change", () => {
        try { anzeigen(); } catch (e) { leeren(); melden(e.message); }
    });
    el("import").addEventListener("click", () => {
        try {
            if (plan?.uebernehmen()) {
                aktualisieren();
                melden("Lernstand übernommen. Die Übersicht ist aktualisiert.");
            }
        } catch (e) { melden("Import abgebrochen. " + e.message); }
        leeren();
    });
    window.addEventListener("storage", e => {
        if ((plan || datei.value) && e.key !== "darkMode") {
            leeren();
            melden("Speicher geändert. Bitte wähle die Datei erneut aus.");
        }
    });
    leeren();
}
