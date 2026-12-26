// Fiktive Inventarnummern aus Fall 02, ergänzt um Status und Raumzuordnung.
const sqlInventar = [
    {geraet_id:"PC-01", aktiv:1, raum_id:7},
    {geraet_id:"PC-02", aktiv:1, raum_id:null},
    {geraet_id:"PC-03", aktiv:0, raum_id:7},
    {geraet_id:"PC-04", aktiv:0, raum_id:null}
];

// SQL kennt für Vergleiche zusätzlich den Wahrheitswert unbekannt (hier null).
// Die App wertet nur die vorgegebenen Bedingungen aus, keinen eingegebenen Code.
function sqlFilter(aktiv, logik, raum) {
    const vergleiche = new Map([
        ["IS NULL", id => id === null],
        ["IS NOT NULL", id => id !== null],
        ["= NULL", () => null],
        ["<> NULL", () => null],
        ["= 7", id => id === null ? null : id === 7],
        ["<> 7", id => id === null ? null : id !== 7]
    ]);
    if (![0,1].includes(aktiv) || !["AND","OR"].includes(logik) || !vergleiche.has(raum)) {
        throw new RangeError("Unbekannte Filterbedingung");
    }
    const abfrage = "SELECT geraet_id, aktiv, raum_id\nFROM dbo.geraet\nWHERE aktiv = " + aktiv +
        " " + logik + " raum_id " + raum + "\nORDER BY geraet_id;";
    const pruefen = vergleiche.get(raum);
    const zeilen = sqlInventar.map(geraet => {
        // aktiv ist immer 0 oder 1. Nur die Raumprüfung kann unbekannt sein.
        const links = geraet.aktiv === aktiv;
        const rechts = pruefen(geraet.raum_id);
        const ergebnis = logik === "AND" ? links && rechts : links || rechts;
        return {geraet, links, rechts, ergebnis};
    });
    return {abfrage, zeilen};
}

function datenbankUebungen(uebung) {
    const el = id => document.getElementById(id);
    const rollen = {db:"Datenbank",client:"Client",dbms:"DBMS"};
    uebung("verbindung",[
        ["eingabe","Wo schreibst du die Anweisung und siehst das Ergebnis?",rollen],
        ["dienst","Welche Software führt die Anweisung aus?",rollen],
        ["daten","Wo befindet sich die Tabelle mit den gespeicherten Zeilen?",rollen],
        ["wechsel","Was musst du im gezeigten Fenster korrigieren?",
            {server:"Server",schema:"Schema",db:"Datenbank",ok:"Nichts"}]
    ],fall => {
        const db = fall === "archiv" ? "Archiv" : "Inventar";
        const schema = fall === "schema" ? "test" : "dbo";
        el("db-aktiv").textContent = db;
        el("db-anweisung").textContent = "SELECT geraet_id FROM "+schema+".geraet;";
        const [korrektur,hinweis] = {
            archiv:["db","Das Fenster zeigt Archiv. Wechsle zur Datenbank Inventar."],
            schema:["schema","Die Datenbank stimmt. In der Anweisung muss dbo.geraet statt test.geraet stehen."],
            inventar:["ok","LAB-01, Inventar und dbo.geraet stimmen mit dem Auftrag überein."]
        }[fall];
        return {
            soll:["client","dbms","db",korrektur],
            tipps:["SSMS ist die Oberfläche für Ein- und Ausgabe.",
                "Der Datenbankdienst führt die Abfrage aus.",
                "Die Tabelle gehört zum verwalteten Datenbestand.",hinweis],
            erfolg:hinweis+" Die Antwort des DBMS geht zurück an SSMS."
        };
    });

    const urteil = {ja:"Erlaubt",pk:"ID doppelt",fk:"Raum fehlt in DB",pflicht:"NULL verboten"};
    uebung("raumplan",[
        ["raum7","PC-03 mit Raum 7",urteil],
        ["mobil","PC-02 ohne Raum (NULL)",urteil],
        ["raum99","PC-04 mit Raum 99",urteil],
        ["doppelt","PC-01 mit Raum 8 als neue Zeile",urteil]
    ],fall => {
        const mobil = fall === "mobil";
        el("db-kardinalitaet").textContent = mobil ? "0…1" : "1";
        el("db-regel").textContent = mobil
            ? "Ein Gerät darf ohne Raum bleiben. Die Spalte geraet.raum_id erlaubt NULL."
            : "Jedes Gerät braucht genau einen Raum. Für geraet.raum_id gilt NOT NULL.";
        return {
            soll:["ja",mobil ? "ja" : "pflicht","fk","pk"],
            tipps:["Mehrere Geräte dürfen dieselbe vorhandene Raum-ID verwenden.",
                mobil ? "Der optionale Fremdschlüssel lässt eine fehlende Zuordnung zu." : "NOT NULL macht die Angabe zur Pflicht.",
                "Die 99 ist ein konkreter Wert. Dafür muss ein Raum existieren.",
                "PC-01 ist schon vergeben. Ein anderer Raum ändert die Geräte-ID nicht."],
            erfolg:"Nur bei PC-02 macht die Pflichtzuordnung einen Unterschied. Raum 8 darf in beiden Modellen leer bleiben."
        };
    });

    const form = el("uebung-sqlfilter");
    const info = form.querySelector('[role="status"]');
    const status = el("sql-aktiv"), logik = el("sql-logik"), raum = el("sql-raum");
    const auswertung = el("sql-auswertung");
    const entscheidungen = el("sql-entscheidungen");
    const lesen = () => sqlFilter(Number(status.value),logik.value,raum.value);
    const wahrheit = wert => wert === null ? "unbekannt" : wert ? "wahr" : "falsch";
    function element(parent,tag,text) {
        const node = document.createElement(tag);
        node.textContent = text;
        return parent.appendChild(node);
    }
    function geraeteZeile(ziel,geraet) {
        const tr = element(ziel,"tr","");
        element(tr,"th",geraet.geraet_id).scope = "row";
        element(tr,"td",geraet.aktiv);
        const zelle = element(tr,"td",geraet.raum_id ?? "NULL");
        if (geraet.raum_id === null) zelle.classList.add("db-null");
    }
    for (const geraet of sqlInventar) geraeteZeile(el("sql-daten"),geraet);
    const ausgabe = el("sql-treffer");
    function vorschau() {
        el("sql-abfrage").textContent = lesen().abfrage;
        info.textContent = "";
        auswertung.hidden = true;
        ausgabe.replaceChildren();
        entscheidungen.replaceChildren();
    }
    for (const feld of [status,logik,raum]) feld.addEventListener("change",vorschau);
    form.querySelector(".betrieb-reset").addEventListener("click",() => {
        status.value = "1";
        logik.value = "AND";
        raum.value = "= NULL";
        vorschau();
        status.focus();
    });
    form.addEventListener("submit",event => {
        event.preventDefault();
        const {zeilen} = lesen();
        ausgabe.replaceChildren();
        entscheidungen.replaceChildren();
        const treffer = [];
        for (const {geraet,links,rechts,ergebnis} of zeilen) {
            const dabei = ergebnis === true;
            if (dabei) {
                treffer.push(geraet.geraet_id);
                geraeteZeile(ausgabe,geraet);
            }
            const reihe = element(entscheidungen,"div","");
            reihe.dataset.treffer = String(dabei);
            element(reihe,"strong",geraet.geraet_id);
            element(reihe,"span",wahrheit(links)+" "+logik.value+" "+wahrheit(rechts)+" = "+wahrheit(ergebnis));
            element(reihe,"b",dabei ? "Treffer" : "Entfällt");
        }
        el("sql-ergebnis").hidden = !treffer.length;
        auswertung.hidden = false;
        const passt = status.value === "1" && logik.value === "AND" && raum.value === "IS NULL";
        let tipp = "Genau dieses Gerät ist aktiv und hat keinen Raum.";
        if (raum.value === "= NULL" || raum.value === "<> NULL") {
            tipp = "Der Raumvergleich ergibt immer unbekannt. Prüfe fehlende Werte mit IS NULL.";
        } else if (status.value !== "1") {
            tipp = "Der Helpdesk sucht aktive Geräte. Prüfe den Wert für aktiv.";
        } else if (logik.value !== "AND") {
            tipp = "Bei OR genügt eine wahre Bedingung. Gesucht sind Geräte, die beide Bedingungen erfüllen.";
        } else if (raum.value === "IS NOT NULL") {
            tipp = "IS NOT NULL wählt Geräte mit Raum aus. Gesucht ist die umgekehrte Bedingung.";
        } else if (raum.value === "= 7" || raum.value === "<> 7") {
            tipp = "Bei fehlender Raum-ID ergibt der Vergleich mit 7 unbekannt. Prüfe direkt auf NULL.";
        }
        info.dataset.fehler = String(!passt);
        const ergebnis = treffer.length ? treffer.length+" von 4 · "+treffer.join(", ") : "0 von 4 · Keine Treffer";
        info.textContent = ergebnis+". "+tipp;
    });
    vorschau();
}
