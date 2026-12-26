// Erweiterter Beispieldatensatz. Die vier Zeilen aus DB_02 bleiben unverändert.
const sqlRaeume = [7,8,9,10];
const sqlBestand = [
    ...sqlInventar.map((g,i) => ({...g,ram_gb:[8,16,24,8][i]})),
    {geraet_id:"PC-05", aktiv:1, raum_id:7, ram_gb:16},
    {geraet_id:"PC-06", aktiv:1, raum_id:8, ram_gb:16},
    {geraet_id:"PC-07", aktiv:1, raum_id:8, ram_gb:32},
    {geraet_id:"PC-08", aktiv:1, raum_id:8, ram_gb:null},
    {geraet_id:"PC-09", aktiv:0, raum_id:9, ram_gb:null}
];

// SQL-Anzeige und Simulation verwenden dieselben fest vorgegebenen Filter.
const sqlGrenzen = {
    zwei:    ["COUNT(*) >= 2",      g => g.geraete >= 2],
    drei:    ["COUNT(*) >= 3",      g => g.geraete >= 3],
    mehr:    ["COUNT(*) > 3",       g => g.geraete > 3],
    bekannt: ["COUNT(ram_gb) >= 3", g => g.bekannt >= 3],
    summe:   ["SUM(ram_gb) >= 32",  g => g.summe_gb === null ? null : g.summe_gb >= 32],
    mittel:  ["AVG(ram_gb) >= 16",  g => g.mittel_gb === null ? null : g.mittel_gb >= 16]
};

function sqlGruppieren(status,grenze) {
    if (!["alle","aktiv","inaktiv"].includes(status) || !Object.hasOwn(sqlGrenzen,grenze)) {
        throw new RangeError("Unbekannter Gruppenfilter");
    }
    const [having,pruefen] = sqlGrenzen[grenze];
    const aktiv = status === "alle" ? null : Number(status === "aktiv");
    const where = (aktiv === null ? "" : "aktiv = "+aktiv+" AND ")+"raum_id IS NOT NULL";
    const abfrage = "SELECT raum_id, COUNT(*) AS geraete,\n       SUM(ram_gb) AS summe_gb,\n"+
        "       AVG(ram_gb) AS mittel_gb\nFROM dbo.geraet\nWHERE "+where+
        "\nGROUP BY raum_id\nHAVING "+having+"\nORDER BY raum_id;";
    const zeilen = sqlBestand.filter(g=>g.raum_id !== null && (aktiv === null || g.aktiv === aktiv));
    const nachRaum = new Map();
    for (const g of zeilen) {
        if (!nachRaum.has(g.raum_id)) nachRaum.set(g.raum_id,[]);
        nachRaum.get(g.raum_id).push(g);
    }
    const gruppen = [];
    for (const [raum_id,liste] of nachRaum) {
        const werte = liste.map(g=>g.ram_gb).filter(w=>w !== null);
        const summe_gb = werte.length ? werte.reduce((a,b)=>a+b,0) : null;
        const mittel_gb = werte.length ? summe_gb / werte.length : null;
        const gruppe = {raum_id,geraete:liste.length,bekannt:werte.length,summe_gb,mittel_gb,liste};
        gruppen.push({...gruppe,ergebnis:pruefen(gruppe)});
    }
    gruppen.sort((a,b)=>a.raum_id-b.raum_id);
    return {abfrage,zeilen,gruppen};
}

function sqlBelegung(bestand,variante) {
    if (!["komplett","zugeordnet"].includes(bestand) ||
        !["notin","bereinigt","leer","aktiv","global","belegt"].includes(variante)) {
        throw new RangeError("Unbekannte Unterabfrage");
    }
    const daten = sqlBestand.filter(g=>bestand === "komplett" || g.raum_id !== null);
    const mobil = daten.filter(g=>g.raum_id === null);
    const mitListe = variante === "notin" || variante === "bereinigt";
    let bedingung;
    if (mitListe) {
        const filter = variante === "bereinigt" ? "\n    WHERE g.raum_id IS NOT NULL" : "";
        bedingung = "r.raum_id NOT IN (\n    SELECT g.raum_id FROM dbo.geraet AS g"+filter+"\n)";
    } else {
        const bezug = variante === "global" ? "" : "\n    WHERE g.raum_id = r.raum_id";
        const aktiv = variante === "aktiv" ? "\n      AND g.aktiv = 1" : "";
        bedingung = (variante === "belegt" ? "" : "NOT ")+"EXISTS (\n    SELECT 1 FROM dbo.geraet AS g"+bezug+aktiv+"\n)";
    }
    const abfrage = "SELECT r.raum_id\nFROM dbo.raum AS r\nWHERE "+bedingung+"\nORDER BY r.raum_id;";
    const raeume = sqlRaeume.map(id=>{
        const vorOrt = daten.filter(g=>g.raum_id === id);
        const aktiv = vorOrt.filter(g=>g.aktiv === 1);
        const treffer = variante === "global" ? daten : variante === "aktiv" ? aktiv : vorOrt;
        let ergebnis = treffer.length === 0;
        if (variante === "belegt") ergebnis = !ergebnis;
        // Für einen vorhandenen Wert ist NOT IN falsch, auch wenn zusätzlich NULL vorkommt.
        if (variante === "notin" && ergebnis && mobil.length) ergebnis = null;
        return {id,vorOrt,aktiv,ergebnis};
    });
    return {abfrage,mobil,raeume};
}

(function sqlAuswertungEinrichten() {
    const el = id => document.getElementById(id);
    const namen = liste => liste.map(g=>g.geraet_id).join(", ");
    const wahrheit = wert => wert === null ? "unbekannt" : wert ? "wahr" : "falsch";
    function element(parent,tag,text="") {
        const node = document.createElement(tag);
        node.textContent = text;
        return parent.appendChild(node);
    }
    function tabellenzeile(ziel,werte) {
        const tr = element(ziel,"tr");
        werte.forEach((wert,i)=>{
            const feld = element(tr,i ? "td" : "th",wert ?? "NULL");
            if (!i) feld.scope = "row";
            if (wert === null) feld.classList.add("db-null");
        });
    }
    function schritt(ziel,id,ergebnis,titel,grund) {
        const kasten = element(ziel,"div");
        kasten.dataset.treffer = String(ergebnis === true);
        element(kasten,"strong","Raum "+id);
        element(kasten,"b",titel);
        element(kasten,"span",grund);
    }

    const gruppenForm = el("uebung-gruppen");
    const status = el("gruppen-status"), grenze = el("gruppen-grenze");
    const gruppenInfo = gruppenForm.querySelector('[role="status"]');
    for (const g of sqlBestand) {
        tabellenzeile(el("gruppen-quelle"),[g.geraet_id,g.aktiv ? "Ja" : "Nein",g.raum_id,g.ram_gb]);
    }
    function gruppenVorschau() {
        el("gruppen-sql").textContent = sqlGruppieren(status.value,grenze.value).abfrage;
        gruppenInfo.textContent = "";
        el("gruppen-ablauf").hidden = true;
        el("gruppen-rechnung").replaceChildren();
        el("gruppen-treffer").replaceChildren();
    }
    status.addEventListener("change",gruppenVorschau);
    grenze.addEventListener("change",gruppenVorschau);
    gruppenForm.querySelector(".betrieb-reset").addEventListener("click",()=>{
        status.value = "alle";
        grenze.value = "drei";
        gruppenVorschau();
        status.focus();
    });
    gruppenForm.addEventListener("submit",event=>{
        event.preventDefault();
        const {zeilen,gruppen} = sqlGruppieren(status.value,grenze.value);
        const tabelle = el("gruppen-treffer"), rechnung = el("gruppen-rechnung");
        rechnung.replaceChildren();
        tabelle.replaceChildren();
        el("gruppen-zeilen").textContent = zeilen.length+" von "+sqlBestand.length+" Geräten bleiben übrig. "+namen(zeilen)+".";
        const treffer = gruppen.filter(g=>g.ergebnis === true);
        for (const g of gruppen) {
            const werte = g.liste.filter(x=>x.ram_gb !== null).map(x=>x.ram_gb);
            const fehlend = g.liste.filter(x=>x.ram_gb === null);
            const rechenweg = g.bekannt
                ? (fehlend.length ? "RAM fehlt bei "+namen(fehlend)+". " : "")+
                    (werte.length > 1 ? werte.join(" + ")+" = " : "Summe ")+g.summe_gb+
                    " GB. Mittelwert "+g.summe_gb+" / "+g.bekannt+" = "+g.mittel_gb+" GB."
                : "Keine bekannten RAM-Werte. Summe und Mittelwert sind NULL.";
            schritt(rechnung,g.raum_id,g.ergebnis,g.geraete+(g.geraete===1 ? " Gerät" : " Geräte"),
                namen(g.liste)+". "+rechenweg+" HAVING ergibt "+wahrheit(g.ergebnis)+".");
        }
        for (const g of treffer) tabellenzeile(tabelle,[g.raum_id,g.geraete,g.summe_gb,g.mittel_gb]);
        el("gruppen-ergebnis").hidden = !treffer.length;
        el("gruppen-leer").hidden = !!treffer.length;
        el("gruppen-ablauf").hidden = false;
        const passt = status.value === "aktiv" && grenze.value === "drei";
        const grund = {
            zwei:"Die Grenze lässt auch Räume mit nur zwei Geräten durch.",
            drei:"Raum 8 erreicht die Grenze genau. Raum 7 hat nur zwei aktive Geräte.",
            mehr:"Mit > 3 fehlt der Raum mit genau drei Geräten.",
            bekannt:"COUNT(ram_gb) übergeht PC-08. Zähle für den Auftrag alle Gerätezeilen.",
            summe:"Die Summe prüft die Speichermenge. Gesucht ist die Geräteanzahl.",
            mittel:"Der Mittelwert prüft die RAM-Ausstattung. Gesucht ist die Geräteanzahl."
        };
        gruppenInfo.dataset.fehler = String(!passt);
        gruppenInfo.textContent = "Gruppen im Ergebnis · "+treffer.length+" von "+gruppen.length+". "+
            (status.value === "aktiv" ? grund[grenze.value] : "Prüfe zuerst den Status. Nur aktive Geräte sollen in die Gruppen eingehen.");
    });
    gruppenVorschau();

    const form = el("uebung-unterabfrage");
    const info = form.querySelector('[role="status"]');
    const bestand = el("belegung-bestand"), variante = el("belegung-variante");
    const tipp = new Set();
    function rueckmeldungLeeren() {
        info.textContent = "";
        el("belegung-ablauf").hidden = true;
        el("belegung-pruefung").replaceChildren();
    }
    function auswahlAnzeigen() {
        for (const [id,button] of knoepfe) button.setAttribute("aria-pressed",tipp.has(id));
    }
    const knoepfe = new Map();
    for (const id of [...sqlRaeume,null]) {
        const button = element(el("belegung-tipp"),"button",id === null ? "Kein Raum" : "Raum "+id);
        button.type = "button";
        knoepfe.set(id,button);
        button.addEventListener("click",()=>{
            if (tipp.has(id)) tipp.delete(id);
            else {
                if (id === null) tipp.clear();
                else tipp.delete(null);
                tipp.add(id);
            }
            auswahlAnzeigen();
            rueckmeldungLeeren();
        });
    }
    function vorschau() {
        const {abfrage,mobil,raeume} = sqlBelegung(bestand.value,variante.value);
        el("belegung-sql").textContent = abfrage;
        const plan = el("belegung-plan");
        plan.replaceChildren();
        for (const r of raeume) {
            const feld = element(plan,"div");
            element(feld,"strong","Raum "+r.id);
            element(feld,"span",r.vorOrt.length ? r.vorOrt.length+(r.vorOrt.length === 1 ? " Gerät · " : " Geräte · ")+r.aktiv.length+" aktiv" : "Leer");
        }
        el("belegung-mobil").textContent = mobil.length ? "Ohne Raum (NULL) · "+namen(mobil) :
            "PC-02 und PC-04 sind in diesem Testbestand nicht enthalten.";
        tipp.clear();
        auswahlAnzeigen();
        rueckmeldungLeeren();
    }
    bestand.addEventListener("change",vorschau);
    variante.addEventListener("change",vorschau);
    form.querySelector(".betrieb-reset").addEventListener("click",()=>{
        bestand.value = "komplett";
        variante.value = "notin";
        vorschau();
        bestand.focus();
    });
    function begruendung(r) {
        if (variante.value === "global") return "Ohne Bezug zu r wird für jeden Raum dieselbe gefüllte Gerätetabelle geprüft.";
        if (variante.value === "aktiv") return r.aktiv.length ? "Aktiv im Raum · "+namen(r.aktiv) :
            r.vorOrt.length ? "Das vorhandene Gerät ist inaktiv und erfüllt den inneren Filter nicht." : "Kein Gerät vorhanden.";
        if (r.ergebnis === null) return "Die ID fehlt in der Liste, aber der Vergleich mit NULL bleibt unbekannt. WHERE lässt die Zeile weg.";
        if (["notin","bereinigt"].includes(variante.value)) return r.vorOrt.length ?
            "Die Raum-ID steht in der Liste." : "Die Raum-ID fehlt in der Liste und die Liste enthält kein NULL.";
        return r.vorOrt.length ? "Passende Geräte · "+namen(r.vorOrt) : "Die innere Suche findet für diesen Raum keine Zeile.";
    }
    form.addEventListener("submit",event=>{
        event.preventDefault();
        if (!tipp.size) {
            info.dataset.fehler = "true";
            info.textContent = "Wähle die erwarteten Räume oder „Kein Raum“ aus.";
            knoepfe.get(sqlRaeume[0]).focus();
            return;
        }
        const {raeume,mobil} = sqlBelegung(bestand.value,variante.value);
        const treffer = raeume.filter(r=>r.ergebnis === true).map(r=>r.id);
        const stimmt = treffer.length ? tipp.size === treffer.length && treffer.every(id=>tipp.has(id)) : tipp.has(null);
        info.dataset.fehler = String(!stimmt);
        info.textContent = (stimmt ? "Vorhersage richtig. " : "Prüfe deine Vorhersage. ")+
            (treffer.length ? "Ausgabe · "+treffer.join(", ") : "Die Abfrage liefert keine Zeile.");
        const pruefung = el("belegung-pruefung");
        pruefung.replaceChildren();
        for (const r of raeume) {
            schritt(pruefung,r.id,r.ergebnis,wahrheit(r.ergebnis)+(r.ergebnis ? " · Treffer" : " · entfällt"),begruendung(r));
        }
        const fazit = {
            notin:mobil.length ? "Der leere Raum 10 fehlt wegen NULL in der inneren Liste. Teste dieselbe Abfrage nur mit zugeordneten Geräten." :
                "Hier stimmt das Ergebnis. Nimm jetzt alle Geräte hinzu und beobachte, was mit Raum 10 passiert.",
            bereinigt:"Raum 10 bleibt erhalten. Die innere Liste enthält kein NULL und die äußere Raum-ID ist ein Primärschlüssel.",
            leer:"Der Auftrag ist erfüllt. Raum 10 bleibt mit und ohne mobile Geräte in der Ausgabe. Auch der inaktive PC-09 belegt Raum 9.",
            aktiv:"Diese Abfrage findet Räume ohne aktive Geräte. Raum 9 ist deshalb dabei, obwohl dort PC-09 steht.",
            global:"Der Bezug g.raum_id = r.raum_id fehlt. Die Unterabfrage findet überall Geräte, selbst wenn der aktuelle Raum leer ist.",
            belegt:"EXISTS zeigt die belegten Räume. Für die Suche nach leeren Räumen brauchst du hier NOT EXISTS."
        };
        el("belegung-fazit").textContent = fazit[variante.value];
        el("belegung-ablauf").hidden = false;
    });
    vorschau();
})();
