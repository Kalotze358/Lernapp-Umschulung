// Ausschließlich vorgegebene Testdaten. Die App wertet keinen eingegebenen Programmcode aus.
function inventarPruefen(zeilen) {
    const erste = new Map(), doppelt = [], leer = [];
    zeilen.forEach((eintrag, index) => {
        const wert = eintrag.trim(), nr = index + 1;
        if (!wert) leer.push(nr);
        else if (erste.has(wert)) doppelt.push([nr, erste.get(wert)]);
        else erste.set(wert, nr);
    });
    return {erste, doppelt, leer};
}

function wartezeitenZaehlen(werte, vergleich) {
    if (werte.some(w => !Number.isInteger(w) || w < 0)) return null;
    const regeln = {
        gt: w => w > 30, ge: w => w >= 30, eq: w => w === 30, le: w => w <= 30
    };
    const zaehlt = regeln[vergleich];
    let treffer = 0;
    for (const minuten of werte) if (zaehlt(minuten)) treffer++;
    return treffer;
}

function druckerAbnahme(zeiten, kontrolle) {
    return kontrolle && zeiten.length === 4 && zeiten.every(t => Number.isFinite(t) && t >= 0 && t <= 30);
}

function verfuegbarkeitPruefen(feld, eingabe) {
    const gesamt = 30 * 24 * 60, ausfall = 25 + 35, budget = gesamt / 1000;
    const wert = eingabe.trim();
    if (!wert) return "Angabe fehlt.";
    if (feld === "ziel") {
        return wert === (ausfall <= budget ? "ja" : "nein") ? "" : "Vergleiche die Ausfallzeit mit dem Budget, bevor du rundest.";
    }
    const zahl = feld === "quote" ? wert.replace(/\s*%$/, "") : wert;
    if (!/^\d+([.,]\d+)?$/.test(zahl)) return "Gib eine Zahl mit Komma oder Punkt ein.";
    const n = Number(zahl.replace(",","."));
    if (feld === "minuten") {
        return n === budget ? "" : "Berechne 0,1 % aller Minuten in 30 Tagen.";
    }
    return n.toFixed(3) === ((gesamt - ausfall) / gesamt * 100).toFixed(3) ? "" :
        "Teile die verfügbaren Minuten durch die Gesamtzeit und multipliziere mit 100. Runde erst auf drei Nachkommastellen.";
}

(function serviceEinrichten() {
    const el = id => document.getElementById(id);
    function element(parent, tag, inhalt) {
        const kind = document.createElement(tag);
        kind.textContent = inhalt;
        return parent.appendChild(kind);
    }
    function optionen(wahl, werte) {
        for (const [wert, titel] of [["","Wählen"], ...werte]) {
            element(wahl,"option",titel).value = wert;
        }
    }
    function rueckmeldung(id, text, ok) {
        const feld = el(id);
        feld.textContent = text;
        feld.dataset.fehler = String(!ok);
    }
    // Ein Wechsel verwirft veraltete Hinweise, aber keine Auswahl in den anderen Feldern.
    function aufgabe(id, feedback, felder, pruefen, leeren = () => {}, reset = () => {}) {
        const form = el("uebung-" + id);
        const start = felder.map(f => f.value);
        function ausblenden() {
            el(feedback).textContent = "";
            for (const f of felder) f.ariaInvalid = null;
            leeren();
        }
        felder.forEach(f => f.addEventListener("change", ausblenden));
        form.addEventListener("submit", event => {
            event.preventDefault();
            const [text, ok] = pruefen();
            rueckmeldung(feedback, text, ok);
        });
        form.querySelector(".service-reset").addEventListener("click", () => {
            felder.forEach((f,i) => { f.value = start[i]; });
            ausblenden();
            reset();
            felder[0].focus();
        });
    }
    function auswahlPruefen(felder, soll, tipps, erfolg) {
        const hinweise = [];
        felder.forEach((f,i) => {
            const passt = f.value === soll[i];
            f.ariaInvalid = String(!passt);
            if (!passt) hinweise.push(tipps[i]);
        });
        return hinweise.length ? [hinweise.join(" "),false] : [erfolg,true];
    }

    // Praxisfall 02
    const inventar = {
        klasse: ["PC-01","PC-02","PC-01",""],
        mehrfach: ["PC-03"," PC-03 ","","PC-04","PC-03","PC-04"],
        leer: []
    };
    const beispiel = el("inventar-fall");
    const bericht = el("inventar-bericht");
    const notizen = new Map();
    let aktuell;
    function inventarAnzeigen() {
        if (aktuell) notizen.set(aktuell,el("inventar-text").value);
        aktuell = beispiel.value;
        el("inventar-text").value = notizen.get(aktuell) ?? "";
        const quelle = el("inventar-quelle");
        quelle.replaceChildren();
        bericht.replaceChildren();
        const zeilen = inventar[aktuell];
        zeilen.forEach((wert,i) => element(quelle,"code",(i+1) + " · " + (wert ? "„" + wert + "“" : "leer")));
        if (!zeilen.length) element(quelle,"code","[] · keine Zeilen");
    }
    beispiel.addEventListener("change", inventarAnzeigen);
    inventarAnzeigen();
    el("inventar-start").addEventListener("click", () => {
        const {erste,doppelt,leer} = inventarPruefen(inventar[aktuell]);
        bericht.replaceChildren();
        element(bericht,"strong","Geräte " + erste.size + " · Doppeleinträge " + doppelt.length + " · Leere Zeilen " + leer.length);
        const liste = element(bericht,"ul","");
        for (const [wert,nr] of erste) element(liste,"li",wert + " erstmals in Zeile " + nr);
        for (const [nr,original] of doppelt) element(liste,"li","Zeile " + nr + " wiederholt Zeile " + original);
        for (const nr of leer) element(liste,"li","Zeile " + nr + " ist leer");
        if (!inventar[aktuell].length) element(liste,"li","Die Liste enthält keine Einträge.");
    });

    // Praxisfall 03 – Nur die drei Rechenfelder werden ausgewertet.
    const messung = el("dienst-messung");
    const messfelder = {minuten:"Zeitbudget",quote:"Verfügbarkeit",ziel:"Ziel"};
    function messwert(name, pruefen) {
        const eingabe = el("dienst-" + name);
        const tipp = pruefen ? verfuegbarkeitPruefen(name,eingabe.value) : "";
        eingabe.ariaInvalid = tipp ? "true" : null;
        const ergebnis = pruefen ? messfelder[name] + " – " + (tipp || "Richtig.") : "";
        rueckmeldung(eingabe.id + "-hilfe",ergebnis,!tipp);
    }
    for (const name of Object.keys(messfelder)) {
        el("dienst-" + name).addEventListener("input",() => messwert(name,false));
    }
    messung.addEventListener("submit",event => {
        event.preventDefault();
        for (const name of Object.keys(messfelder)) messwert(name,true);
    });
    messung.querySelector(".service-reset").addEventListener("click",() => {
        for (const name of Object.keys(messfelder)) {
            el("dienst-" + name).value = "";
            messwert(name,false);
        }
        el("dienst-minuten").focus();
    });

    // PRG_01 – Die erwarteten Werte sind unabhängig von der gewählten Vergleichsregel.
    const zeichen = el("grenz-zeichen");
    const ausgabe = wert => wert === null ? "Ablehnen" : String(wert);
    const tests = [
        [[29],0], [[30],1], [[31],1], [[18,31,30,22],2], [[],0], [[31,"x"],null]
    ].map(([werte,soll]) => {
        const tr = element(el("grenz-faelle"),"tr","");
        element(tr,"th",JSON.stringify(werte).replaceAll(",",", ")).scope = "row";
        element(tr,"td",ausgabe(soll));
        return {werte,soll,ist:element(tr,"td","–")};
    });
    aufgabe("grenzwerte","grenz-feedback",[zeichen],() => {
        let richtig = 0;
        for (const {werte,soll,ist} of tests) {
            const ergebnis = wartezeitenZaehlen(werte,zeichen.value);
            const ok = ergebnis === soll;
            if (ok) richtig++;
            ist.textContent = (ok ? "✓ " : "✗ ") + ausgabe(ergebnis);
            ist.dataset.fehler = String(!ok);
        }
        const ok = richtig === tests.length;
        const tipps = {
            gt:"Teste genau 30. Die Grenze selbst soll mitzählen.",
            ge:"Die Grenze und alle höheren Werte zählen. Bei ungültigen Werten wird die gesamte Liste abgelehnt.",
            eq:"Auch Wartezeiten über 30 Minuten sollen zählen.",
            le:"Vergleiche 29 und 31. Für welche Richtung soll die Bedingung gelten?"
        };
        return [richtig + " von " + tests.length + " Tests bestanden. " + tipps[zeichen.value],ok];
    }, () => {
        tests.forEach(({ist}) => { ist.textContent = "–"; ist.dataset.fehler = "false"; });
    });

    // PRG_02 – Die Änderung an einer Instanz lässt die anderen Objekte unberührt.
    const enden = [el("uml-geraet"),el("uml-ticket")];
    enden.forEach(f => optionen(f,["1","0..1","0..*","1..*"].map(n => [n,n])));
    const schliessen = el("uml-schliessen");
    schliessen.addEventListener("click", () => {
        el("uml-status").textContent = "geschlossen";
        el("uml-aktion").textContent = "Bei Ticket 17 ist offen jetzt falsch. Ticket 18 bleibt offen. Beide gehören weiterhin zu PC-01.";
        schliessen.disabled = true;
    });
    aufgabe("klassen","uml-feedback",enden,() => auswahlPruefen(enden,["1","0..*"],[
        "Am Geräteende zählst du die Geräte für ein einzelnes Ticket. Genau ein Gerät ist Pflicht.",
        "Am Ticketende müssen sowohl PC-02 ohne Ticket als auch PC-01 mit mehreren Tickets möglich sein."
    ],"Beide Enden stimmen. Jedes Ticket verweist auf ein Gerät. Ein Gerät kann null bis beliebig viele Tickets haben."),undefined,() => {
        schliessen.disabled = false;
        el("uml-status").textContent = "offen";
        el("uml-aktion").textContent = "";
    });

    // PRO_03 – Die Auswahl bestimmt die Pfeilart im gezeigten Prozessausschnitt.
    const fluesse = ["a","b","c"].map(k => el("fluss-" + k));
    const weg = el("prozess-weg");
    function ablauf() {
        el("prozess-zweig").textContent = weg.value === "fehlt"
            ? "Nummer fehlt → Rückfrage senden → Antwort erhalten → Nummer erneut prüfen. Die Kundin liefert die richtige Nummer."
            : "Nummer vorhanden → direkt zur Übergabe.";
        fluesse.forEach(f => { f.parentElement.dataset.fluss = f.value; });
    }
    fluesse.forEach(f => optionen(f,[["sequenz","Sequenzfluss"],["nachricht","Nachrichtenfluss"]]));
    weg.addEventListener("change", ablauf);
    aufgabe("prozess","prozess-feedback",fluesse,() => auswahlPruefen(fluesse,["nachricht","sequenz","sequenz"],[
        "A verbindet zwei getrennte Teilnehmer.",
        "B beschreibt die Reihenfolge innerhalb der ersten Lane.",
        "Bei C wechselt die Lane, der Support-Pool bleibt gleich."
    ],"Alle drei Verbindungen stimmen. Nur A führt über eine Poolgrenze. Bei fehlender Nummer kommen zwei Nachrichten zwischen Kundin und Support hinzu."),ablauf,() => {
        weg.value = "fehlt";
        ablauf();
    });
    ablauf();

    // PRO_04 – Jede Reihe ist ein eigenständiger Pilotversuch.
    const reihen = [
        [[18,24,30,21],true,"30 Sekunden sind noch zulässig. Der Kontroll-PC blieb unverändert."],
        [[22,31,19,25],true,"PC 2 überschreitet mit 31 Sekunden das Limit. Ein guter Durchschnitt reicht nicht."],
        [[23,20,19,24],false,"Die Zeiten passen. Der Kontroll-PC in Raum 3 hat aber den falschen Drucker erhalten."]
    ].map(([zeiten,kontrolle,tipp],i) => {
        const box = element(el("wechsel-reihen"),"div","");
        const label = element(box,"label","Versuch " + (i+1));
        label.htmlFor = "wechsel-" + i;
        element(box,"p",zeiten.join(" · ") + " Sekunden");
        element(box,"small","Raum 3 · " + (kontrolle ? "unverändert" : "falscher Drucker"));
        const feld = element(box,"select","");
        feld.id = label.htmlFor;
        optionen(feld,[["ja","Abnahme empfehlen"],["nein","Rückfall auslösen"]]);
        return {feld,tipp,ok:druckerAbnahme(zeiten,kontrolle),info:element(box,"p","")};
    });
    aufgabe("wechsel","wechsel-feedback",reihen.map(r => r.feld),() => {
        let richtig = 0;
        for (const {feld,tipp,ok,info} of reihen) {
            const passt = feld.value === (ok ? "ja" : "nein");
            if (passt) richtig++;
            feld.ariaInvalid = String(!passt);
            info.dataset.fehler = String(!passt);
            info.textContent = feld.value ? (passt ? "Richtig. " : "Prüfe erneut. ") + tipp : "Wähle eine Entscheidung.";
        }
        return [richtig + " von " + reihen.length + " Entscheidungen richtig.",richtig === reihen.length];
    },() => reihen.forEach(r => { r.info.textContent = ""; }));
})();
