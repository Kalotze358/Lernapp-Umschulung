// Der reguläre Quizpool behält seine eigenen Filter und Lernfeldzuordnungen.
const lernwegFragen = new Map(alleFragen.map(f => [f.id, f]));
for (const f of eigeneModulfragen) {
    lernwegFragen.set(f.id, {
        id:f.id, modul:f.modul, frage:f.frage, typ:"single-choice",
        beispiel:f.beispiel, hinweis:f.hinweis, codeAntworten:f.codeAntworten,
        antworten:[f.richtig, ...f.falsch].map((text, i) => ({text, richtig:i === 0}))
    });
    lernwegHinweise[f.id] = f.hinweis;
}

// Gemeinsame Verweise mit der Suche. Im Lernpfad gibt es keine Kopien der Fachtexte.
function lernwegThema([lf, thema]) {
    return suchIndex.find(t => t.typ === "thema" && t.lernfeld.id === lf && t.thema.id === thema);
}

function lernwegReferenz([kategorie, id]) {
    return suchIndex.find(t => t.typ === "referenz" && t.kategorie === kategorie && t.eintrag.id === id);
}

function lernwegKapitel({id, kapitel}) {
    return suchIndex.find(t => t.typ === "kapitel" && t.id === id && t.abschnitt.id === kapitel);
}

function pruefeLernpfad(pfad) {
    const fehler = [];
    const module = new Map();
    const fragen = new Set();
    if (lernwegFragen.size !== alleFragen.length + eigeneModulfragen.length) fehler.push("Doppelte Fragen-ID im Katalog");
    const kapitel = new Set(pfad.kapitel.map(k => k.nr));
    if (kapitel.size !== pfad.kapitel.length) fehler.push("Doppelte Kapitelnummer");
    for (const k of pfad.kapitel) {
        if (k.abschluss && !document.getElementById(k.abschluss)?.querySelector("summary")) fehler.push("Kapitelabschluss fehlt " + k.nr);
        if (k.zusatz && !document.getElementById(k.zusatz)) fehler.push("Kapitelzusatz fehlt " + k.nr);
    }
    let position = 0;
    for (const [id, info] of Object.entries(pfad.grundlagen)) {
        if (!lernwegThema(info.thema)) fehler.push(id + " – Grundlage fehlt");
    }
    for (const m of pfad.module) {
        const melden = grund => fehler.push(m.id + " – " + grund);
        if (module.has(m.id) || Object.hasOwn(pfad.grundlagen, m.id)) melden("doppelte ID");
        module.set(m.id, m);
        if (!kapitel.has(m.kapitel)) melden("Kapitel fehlt");
        if (m.ap1 && !ap1Pruefungsfragen.some(f => f.bereich === "hardware" && f.thema === m.ap1)) melden("AP1-Aufgaben fehlen");
        if (!/^[A-Z]+_\d+$/.test(m.id) || !/^v\d+$/.test(m.version)) melden("ID oder Version ungültig");
        if (m.position !== position+1) melden("Reihenfolge prüfen");
        position = m.position;
        if (!m.ziel || !m.karte?.frage || !m.karte.antwort || !m.offen?.frage || !m.offen.antwort
            || !m.praxis?.frage || !m.praxis.antwort || !m.praxis.kriterium || !m.quelle?.paket
            || !m.quelle.aufgabe || !m.quelle.seite || !m.fragen.length || !m.lektion?.length) melden("Inhalt fehlt");
        for (const paar of m.themen) if (!lernwegThema(paar)) melden("Thema fehlt " + paar.join("/"));
        for (const ref of m.referenzen ?? []) if (!lernwegReferenz(ref)) melden("Referenz fehlt " + ref.join("/"));
        if (m.vertiefung && !lernwegKapitel(m.vertiefung)) melden("Vertiefung fehlt");
        if (m.praxis?.uebung && !document.getElementById("uebung-" + m.praxis.uebung)) melden("Praxisübung fehlt");
        if (m.fragen.length !== 3) melden("Drei Modulfragen erforderlich");
        for (const id of m.fragen) {
            if (fragen.has(id)) melden("doppelte Frage " + id);
            fragen.add(id);
            const f = lernwegFragen.get(id);
            if (!lernwegHinweise[id]) melden("Lernhinweis fehlt " + id);
            if (f?.modul) {
                if (f.modul !== m.id || !f.frage || f.antworten.length !== 4
                    || f.antworten.some(a => !a.text) || new Set(f.antworten.map(a => a.text)).size !== 4) {
                    melden("Ungültige Modulfrage " + id);
                }
            } else if (!f || !m.themen.some(([lf, thema]) => f.lernfelder.includes(lf) && f.themen.includes(thema))) {
                melden("Frage fehlt oder passt nicht zum Thema " + id);
            }
        }
    }

    const offen = new Set();
    const fertig = new Set();
    function besuche(m) {
        if (fertig.has(m.id)) return;
        if (offen.has(m.id)) {
            fehler.push(m.id + " – Kreis im Vorwissen");
            return;
        }
        offen.add(m.id);
        for (const id of m.vorwissen) {
            if (Object.hasOwn(pfad.grundlagen, id)) continue;
            const voraussetzung = module.get(id);
            if (!voraussetzung) fehler.push(m.id + " – unbekanntes Vorwissen " + id);
            else {
                if (voraussetzung.position >= m.position) fehler.push(m.id + " – Vorwissen steht zu spät " + id);
                besuche(voraussetzung);
            }
        }
        offen.delete(m.id);
        fertig.add(m.id);
    }
    pfad.module.forEach(besuche);
    const fallZiele = new Set();
    for (const fall of pfad.faelle) {
        const ziel = document.getElementById(fall.ziel);
        if (!ziel?.querySelector("summary") || !ziel.querySelector("#"+fall.links)) fehler.push("Praxisfall fehlt " + fall.links);
        if (fallZiele.has(fall.ziel)) fehler.push("Doppelter Praxisfall " + fall.ziel);
        fallZiele.add(fall.ziel);
        if (fall.kapitel && !kapitel.has(fall.kapitel)) fehler.push("Unbekanntes Fallkapitel " + fall.kapitel);
        if (!fall.module.length || new Set(fall.module).size !== fall.module.length) fehler.push("Fallverweise prüfen " + fall.links);
        for (const id of fall.module) if (!module.has(id)) fehler.push("Praxisfall ohne Modul " + id);
    }
    for (const f of eigeneModulfragen) if (!fragen.has(f.id)) fehler.push("Verwaiste Frage " + f.id);
    return fehler;
}

// Dieselben Regeln gelten für lokale Daten und importierte Modulversionen.
function modulVersionen(m, daten) {
    const ausgabe = {};
    if (!daten || typeof daten !== "object" || Array.isArray(daten) || !Object.keys(daten).length) {
        throw Error("Fehlender Lernstand für " + m.id);
    }
    for (const [v, wert] of Object.entries(daten)) {
        if (!/^v\d{2}$/.test(v) || v === "v00" || !wert || Object.keys(wert).length !== 3
            || !["offen","ueben","verstanden"].includes(wert.urteil)
            || !Array.isArray(wert.fehler) || new Set(wert.fehler).size !== wert.fehler.length
            || wert.fehler.some(id => typeof id !== "string" || !/^[a-zA-Z0-9_-]{1,48}$/.test(id)
                || (v === m.version && !m.fragen.includes(id)))
            || (wert.fehler.length && wert.urteil === "verstanden")
            || (wert.punkte !== null && (!Number.isInteger(wert.punkte) || wert.punkte < 0
                || wert.punkte > (v === m.version ? m.fragen.length : 100)))) {
            throw Error("Ungültige Modulversion oder Bewertung für " + m.id);
        }
        ausgabe[v] = {urteil:wert.urteil, fehler:[...wert.fehler], punkte:wert.punkte};
    }
    return ausgabe;
}

const modulSchluessel = m => "fisi.lernweg.v1." + m.id;

// Ein eigener Schlüssel pro Modul begrenzt die Auswirkung defekter oder veralteter Daten.
// Frühere Inhaltsversionen bleiben beim Schreiben vollständig erhalten.
function modulSpeicher(m) {
    const key = modulSchluessel(m);
    let original;
    let versionen = {};
    let warnung = "";
    try {
        original = localStorage.getItem(key);
        if (original !== null) versionen = modulVersionen(m, JSON.parse(original));
    } catch {
        warnung = "Der Lernstand konnte nicht gelesen werden. Änderungen bleiben nur in diesem Tab.";
    }
    const stand = versionen[m.version] ?? {urteil: "offen", fehler: [], punkte: null};
    const aktualisiert = !versionen[m.version] && Object.keys(versionen).length > 0;
    let begonnen = Boolean(versionen[m.version]);

    function sichern() {
        begonnen = true;
        if (warnung) return;
        try {
            if (localStorage.getItem(key) !== original) {
                warnung = "Der Lernstand wurde in einem anderen Tab geändert. Hier bleibt dein neuer Stand nur im Tab.";
                return;
            }
            const neu = JSON.stringify({...versionen, [m.version]: stand});
            localStorage.setItem(key, neu);
            original = neu;
        } catch {
            warnung = "Speichern fehlgeschlagen. Dein neuer Lernstand bleibt nur in diesem Tab.";
        }
    }

    return {
        gespeicherterStand() {
            if (warnung || localStorage.getItem(key) !== original) {
                throw Error(m.id + " ist nicht zuverlässig gespeichert. Prüfe den lokalen Stand.");
            }
            return original;
        },
        get warnung() { return warnung; },
        get fehler() { return [...stand.fehler]; },
        get punkte() { return stand.punkte; },
        get status() {
            if (stand.fehler.length || stand.urteil === "ueben") return "Wiederholen";
            if (stand.urteil === "verstanden") return "Verstanden";
            if (aktualisiert && !begonnen) return "Neue Version";
            return begonnen ? "Begonnen" : "Offen";
        },
        starten() {
            // Den Versionshinweis bis zur ersten eigenen Bewertung oder Quizantwort behalten.
            if (!begonnen && !aktualisiert) sichern();
        },
        bewerten(urteil) {
            if (!["ueben", "verstanden"].includes(urteil)) return;
            // Auch nach einer eigenständigen Nacharbeit darf der Lernende abschließen.
            if (urteil === "verstanden") stand.fehler = [];
            stand.urteil = urteil;
            sichern();
        },
        antwort(id, richtig, ergebnis) {
            if (!m.fragen.includes(id)) return;
            stand.fehler = stand.fehler.filter(f => f !== id);
            if (!richtig) {
                stand.fehler.push(id);
                if (stand.urteil === "verstanden") stand.urteil = "offen";
            }
            if (ergebnis !== null) stand.punkte = ergebnis;
            sichern();
        }
    };
}

function lernwegEmpfehlung(module, staende) {
    for (const status of ["Wiederholen", "Neue Version", "Begonnen", "Offen"]) {
        const modul = module.find(m => staende.get(m.id).status === status);
        if (modul) return modul;
    }
    return null;
}
