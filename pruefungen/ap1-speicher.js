// Nur die sechs bekannten Aufgaben und die Felder der ursprünglichen App zulassen.
const ap1Speicher = (() => {
    const ALT = "ap1-pruefungsergebnisse";
    const katalog = new Map(ap1Pruefungsfragen.map(f => [f.id, f]));

    function felder(objekt, namen) {
        return objekt && typeof objekt === "object" && !Array.isArray(objekt) &&
            Object.keys(objekt).length === namen.length &&
            namen.every(name => Object.prototype.hasOwnProperty.call(objekt, name));
    }

    function bewertung(frage, punkte, datum = new Date().toISOString()) {
        return {
            frageId: frage.id, bereich: frage.bereich, thema: frage.thema,
            punkteErreicht: punkte, punkteMoeglich: frage.punkte,
            prozent: Math.round(100 * punkte / frage.punkte), datum
        };
    }

    function pruefen(e) {
        const f = katalog.get(e?.frageId);
        if (!f || !Number.isInteger(e.punkteErreicht) || e.punkteErreicht < 0 ||
            e.punkteErreicht > f.punkte || typeof e.datum !== "string" ||
            !Number.isFinite(Date.parse(e.datum)) || new Date(e.datum).toISOString() !== e.datum) {
            throw Error("Ungültige Aufgabe, Punktzahl oder Zeitangabe.");
        }
        const sauber = bewertung(f, e.punkteErreicht, e.datum);
        const keys = Object.keys(sauber);
        if (!felder(e, keys) || keys.some(k => sauber[k] !== e[k])) {
            throw Error("Die Bewertung passt nicht zum AP1-Katalog.");
        }
        return sauber;
    }

    function parse(roh) {
        try { return JSON.parse(roh); }
        catch { throw Error("Beschädigtes JSON."); }
    }

    const KEY = "fisi.ap1.v1";
    const FORMAT = "fisi-ap1";
    const MAX_BYTES = 512 * 1024;
    const nachId = liste => new Map(liste.map(e => [e.frageId, e]));
    const gleich = (a,b) => JSON.stringify(a) === JSON.stringify(b);

    // Die Reihenfolge ist maßgeblich. Eine verstellte Uhr darf keinen Stand zurückdrehen.
    function stand(letzte, verlauf) {
        return {format: FORMAT, version: 1, letzte: [...letzte.values()], verlauf: verlauf.slice(-200)};
    }

    function altformat(liste) {
        if (!Array.isArray(liste)) throw Error("Ungültige Struktur des Altformats.");
        const geprueft = liste.map(pruefen);
        return stand(nachId(geprueft), geprueft);
    }

    function validieren(daten) {
        if (!felder(daten, ["format","version","letzte","verlauf"]) ||
            daten.format !== FORMAT || daten.version !== 1 ||
            !Array.isArray(daten.letzte) || !Array.isArray(daten.verlauf) ||
            daten.letzte.length > katalog.size || daten.verlauf.length > 200) {
            throw Error("Unbekanntes Format oder ungültige Struktur der Sicherung.");
        }
        const letzte = nachId(daten.letzte.map(pruefen));
        const verlauf = daten.verlauf.map(pruefen);
        if (letzte.size !== daten.letzte.length) throw Error("Doppelte Aufgabe im letzten Stand.");
        for (const [id,e] of nachId(verlauf)) {
            if (!gleich(letzte.get(id), e)) throw Error("Verlauf und letzte Bewertung widersprechen sich.");
        }
        return stand(letzte, verlauf);
    }

    function lesenMitQuelle() {
        let roh, alt;
        try {
            roh = localStorage.getItem(KEY);
            if (roh === null) alt = localStorage.getItem(ALT);
        } catch { throw Error("Der Browser lässt keinen Lesezugriff zu."); }
        if (roh === null) {
            return {aktuell: altformat(alt === null ? [] : parse(alt)), vorher: null, roh, alt};
        }
        const paket = parse(roh);
        if (!felder(paket, ["aktuell","vorher"])) throw Error("Ungültige Struktur des lokalen AP1-Stands.");
        return {aktuell: validieren(paket.aktuell),
            vorher: paket.vorher === null ? null : validieren(paket.vorher), roh};
    }

    function schreiben(quelle, aktuell, vorher) {
        const paket = JSON.stringify({aktuell: validieren(aktuell), vorher});
        // Stand und Rücksicherung in einem setItem. Nie den alten Schlüssel entfernen.
        try {
            if (localStorage.getItem(KEY) !== quelle.roh ||
                (quelle.roh === null && localStorage.getItem(ALT) !== quelle.alt)) {
                throw Error("geändert");
            }
            localStorage.setItem(KEY, paket);
        } catch (e) {
            if (e.message === "geändert") throw Error("Stand geändert. Bitte neu prüfen.");
            throw Error("Speichern fehlgeschlagen. Prüfe Speicherplatz und Browserzugriff.");
        }
    }

    function speichern(frage, punkte) {
        const quelle = lesenMitQuelle();
        const e = pruefen(bewertung(frage, punkte));
        const letzte = nachId(quelle.aktuell.letzte);
        letzte.set(e.frageId, e);
        schreiben(quelle, stand(letzte, [...quelle.aktuell.verlauf, e]), quelle.vorher);
    }

    function exportieren(vorher = false) {
        const quelle = lesenMitQuelle();
        const daten = vorher ? quelle.vorher : quelle.aktuell;
        if (!daten?.letzte.length) throw Error("Keine Bewertungen zum Sichern vorhanden.");
        return JSON.stringify(daten, null, 2);
    }

    function vorschau(text, ersetzen = false) {
        if (typeof text !== "string" || new Blob([text]).size > MAX_BYTES) {
            throw Error("Die Datei darf höchstens 512 KiB groß sein.");
        }
        const daten = parse(text);
        const alt = Array.isArray(daten);
        const neu = alt ? altformat(daten) : validieren(daten);
        if (!neu.letzte.length) throw Error("Die Sicherung enthält keine Bewertungen.");
        const quelle = lesenMitQuelle();
        const lokal = quelle.aktuell;
        const letzte = nachId(lokal.letzte);
        const aenderungen = new Set();
        const zeilen = neu.letzte.map(e => {
            const bisher = letzte.get(e.frageId);
            const konflikt = !!bisher && !gleich(bisher, e);
            const anwenden = !bisher || (konflikt && ersetzen);
            if (anwenden) {
                letzte.set(e.frageId, e);
                aenderungen.add(e.frageId);
            }
            return {titel: katalog.get(e.frageId).titel, bisher, eingang:e, konflikt, anwenden};
        });
        // Nur geänderte Aufgaben übernehmen. Importe wiederholen keine identischen Versuche.
        const verlauf = lokal.verlauf.slice();
        for (const e of neu.verlauf) {
            if (aenderungen.has(e.frageId) && !verlauf.some(v => gleich(v, e))) verlauf.push(e);
        }
        // Auch ältere Stände ohne Historie oder mit bereits bekanntem letzten Versuch zulassen.
        const ende = nachId(verlauf);
        for (const id of aenderungen) {
            const e = letzte.get(id);
            if (ende.has(id) && !gleich(ende.get(id), e)) verlauf.push(e);
        }
        const ziel = lokal.letzte.length ? stand(letzte, verlauf) : neu;
        return {
            alt, zeilen, anzahl: aenderungen.size, gesamt: ziel.letzte.length,
            uebernehmen() {
                if (aenderungen.size === 0) return false;
                schreiben(quelle, ziel, lokal.letzte.length ? lokal : quelle.vorher);
                return true;
            }
        };
    }

    return {
        lesen: () => lesenMitQuelle().aktuell.letzte,
        hatRuecksicherung: () => !!lesenMitQuelle().vorher,
        speichern, exportieren, vorschau, MAX_BYTES
    };
})();
