// DB_06 · Ein vorhandenes Paar (PC-01, 1). Jeder Einfügeversuch beginnt neu.
function sqlInstallation(pk,fk) {
    const schluessel = {kein:"",geraet:"geraet_id",software:"software_id",paar:"geraet_id, software_id"};
    if (!Object.hasOwn(schluessel,pk) || !["kein","geraet","software","beide"].includes(fk)) {
        throw new RangeError("Unbekannte Schlüsselwahl");
    }
    const geraetFK = fk === "geraet" || fk === "beide";
    const softwareFK = fk === "software" || fk === "beide";
    const spalten = ["geraet_id VARCHAR(12) NOT NULL","software_id INT NOT NULL"];
    if (pk !== "kein") spalten.push("PRIMARY KEY ("+schluessel[pk]+")");
    if (geraetFK) spalten.push("FOREIGN KEY (geraet_id) REFERENCES geraet(geraet_id)");
    if (softwareFK) spalten.push("FOREIGN KEY (software_id) REFERENCES software(software_id)");
    const abfrage = "CREATE TABLE installation (\n    "+spalten.join(",\n    ")+"\n);";
    const versuche = [
        ["PC-01",2,true,"Ein Gerät darf mehrere Programme haben."],
        ["PC-05",1,true,"Ein Programm darf auf mehreren Geräten laufen."],
        ["PC-01",1,false,"Das Paar ist bereits eingetragen."],
        ["PC-99",2,false,"PC-99 fehlt im Inventar."],
        ["PC-05",99,false,"Programm 99 existiert nicht."]
    ].map(([geraet,software,soll,grund])=>{
        const gleicherPC = geraet === "PC-01", gleichesProgramm = software === 1;
        let regel = "";
        if (pk === "paar" && gleicherPC && gleichesProgramm) regel = "Primärschlüssel aus beiden IDs";
        if (pk === "geraet" && gleicherPC) regel = "Primärschlüssel nur auf der Geräte-ID";
        if (pk === "software" && gleichesProgramm) regel = "Primärschlüssel nur auf der Software-ID";
        if (geraetFK && !sqlBestand.some(g=>g.geraet_id===geraet)) regel = "Fremdschlüssel auf Gerät";
        if (softwareFK && ![1,2].includes(software)) regel = "Fremdschlüssel auf Software";
        return {geraet,software,soll,grund,regel,erlaubt:!regel};
    });
    return {abfrage,versuche};
}

// DB_05 · Jeder Versuch hat seinen eigenen Stand. Die anderen Übungen lesen weiterhin sqlBestand.
function sqlTransaktion(fall) {
    if (!["umzug","fehler","loeschen"].includes(fall)) throw new RangeError("Unbekannter Testfall");
    const loeschen = fall === "loeschen";
    const kontrolle = loeschen
        ? "SELECT COUNT(*) AS zuordnungen FROM installation\nWHERE geraet_id = 'PC-01' AND software_id = 1;"
        : "SELECT raum_id FROM geraet WHERE geraet_id = 'PC-09';\nSELECT COUNT(*) AS buchungen FROM umzug;";
    const schritte = [
        ["BEGIN","BEGIN TRANSACTION;"],
        loeschen
            ? ["DELETE","DELETE FROM installation\nWHERE geraet_id = 'PC-01' AND software_id = 1;"]
            : ["UPDATE","UPDATE geraet SET raum_id = 10\nWHERE geraet_id = 'PC-09' AND raum_id = 9;"]
    ];
    if (!loeschen) {
        const id = fall === "fehler" ? "PC-99" : "PC-09";
        schritte.push(["INSERT","INSERT INTO umzug (geraet_id, von, nach)\nVALUES ('"+id+"', 9, 10);"]);
    }
    schritte.push(["COMMIT","COMMIT;"]);

    const bestaetigt = {raum:9,buchungen:0,zuordnungen:1};
    const historie = [kontrolle];
    let sitzung = {...bestaetigt}, index = 0, ende = "";
    function stand() {
        const [befehl,sql] = ende ? ["",kontrolle] : schritte[index];
        return {befehl,sql,ende,offen:!ende && index>0,loeschen,sitzung:{...sitzung},
            bestaetigt:{...bestaetigt},historie:[...historie]};
    }
    function zurueck(grund) {
        historie.push("ROLLBACK;");
        sitzung = {...bestaetigt};
        ende = grund;
    }
    function ausfuehren(aktion) {
        if (ende) throw new Error("Die Transaktion ist abgeschlossen.");
        const [befehl,sql] = schritte[index];
        if (aktion === "ROLLBACK" && index > 0) {
            zurueck("rollback");
        } else {
            if (aktion !== befehl) throw new Error("Schritt nicht verfügbar.");
            historie.push(sql);
            if (aktion === "UPDATE") sitzung.raum = 10;
            if (aktion === "DELETE") sitzung.zuordnungen = 0;
            if (aktion === "INSERT") {
                // In diesem Fall verletzt PC-99 den FK. Die simulierte Fehlerbehandlung greift ein.
                if (fall === "fehler") zurueck("fehler");
                else sitzung.buchungen++;
            }
            if (aktion === "COMMIT") {
                Object.assign(bestaetigt,sitzung);
                ende = "commit";
            }
            index++;
        }
        if (aktion !== "BEGIN") historie.push(kontrolle);
        return stand();
    }
    return {stand,ausfuehren};
}

// DB_08 · Bei einer fehlenden Verbindung bleibt links eine Zeile mit NULL auf der Geräteseite.
function sqlRaumbilanz(bestand,join,count) {
    if (!["fest","mobil","alle"].includes(bestand) || !["INNER","LEFT"].includes(join) ||
        !["zeilen","geraete"].includes(count)) throw new RangeError("Unbekannte Raumabfrage");
    const daten = sqlBestand.filter(g=>g.raum_id !== null || bestand === "alle" ||
        (bestand === "mobil" && g.geraet_id === "PC-02"));
    const zaehlung = count === "geraete" ? "g.geraet_id" : "*";
    const abfrage = "SELECT r.raum_id, COUNT("+zaehlung+") AS anzahl\nFROM raum AS r\n"+
        join+" JOIN geraet AS g\n    ON g.raum_id = r.raum_id\nGROUP BY r.raum_id\nORDER BY r.raum_id;";
    const raeume = sqlRaeume.map(id=>{
        const soll = daten.filter(g=>g.raum_id === id).length;
        let anzahl = soll;
        if (!soll) {
            if (join === "INNER") anzahl = null; // Die ganze Ergebniszeile fehlt.
            else if (count === "zeilen") anzahl = 1;
        }
        return {id,soll,anzahl};
    });
    return {daten,abfrage,raeume};
}

(function sqlPraxisEinrichten() {
    const el = id => document.getElementById(id);
    function zeile(ziel,tag,text="") {
        const node = document.createElement(tag);
        node.textContent = text;
        return ziel.appendChild(node);
    }
    function melden(ziel,text,fehler=false) {
        ziel.dataset.fehler = String(fehler);
        ziel.textContent = text;
    }

    // Installation
    const ddl = el("uebung-installation");
    const pk = el("ddl-pk"), fk = el("ddl-fk");
    const ddlInfo = ddl.querySelector('[role="status"]');
    const ergebnis = el("ddl-ergebnis");
    function entwurf() {
        el("ddl-sql").textContent = sqlInstallation(pk.value,fk.value).abfrage;
        ergebnis.replaceChildren();
        ddlInfo.textContent = "";
    }
    pk.addEventListener("change",entwurf);
    fk.addEventListener("change",entwurf);
    ddl.querySelector(".betrieb-reset").addEventListener("click",()=>{
        pk.value = "geraet";
        fk.value = "geraet";
        entwurf();
        pk.focus();
    });
    ddl.addEventListener("submit",event=>{
        event.preventDefault();
        const {versuche} = sqlInstallation(pk.value,fk.value);
        ergebnis.replaceChildren();
        let anzahl = 0;
        for (const test of versuche) {
            const ok = test.erlaubt === test.soll;
            if (ok) anzahl++;
            const kasten = zeile(ergebnis,"div");
            kasten.dataset.treffer = String(ok);
            zeile(kasten,"strong",test.geraet+" · Programm "+test.software);
            zeile(kasten,"b",test.erlaubt ? "Angenommen" : "Abgewiesen");
            zeile(kasten,"span",(ok ? "Richtig. " : "Entwurf prüfen. ")+test.grund+
                (test.regel ? " Wirksame Regel · "+test.regel+"." : ""));
        }
        melden(ddlInfo,anzahl+" von 5 Tests bestanden. "+(anzahl===5
            ? "Echte neue Paare sind erlaubt, Wiederholungen und ungültige Verweise gesperrt."
            : "Vergleiche das tatsächliche Ergebnis jedes Versuchs mit der Begründung."),anzahl!==5);
    });
    entwurf();

    // Transaktion
    const umzug = el("uebung-umzug");
    const fall = el("umzug-fall"), weiter = el("umzug-weiter"), rollback = el("umzug-zurueck");
    const neu = umzug.querySelector(".betrieb-reset"), info = umzug.querySelector('[role="status"]');
    let vorgang;
    function anzeigen(s) {
        const vergleich = el("umzug-stand");
        vergleich.replaceChildren();
        for (const [titel,daten] of [["In der Sitzung",s.sitzung],["Bestätigt",s.bestaetigt]]) {
            const feld = zeile(vergleich,"div");
            zeile(feld,"span",titel);
            if (s.loeschen) {
                zeile(feld,"strong",daten.zuordnungen ? "1 Zuordnung" : "0 Zuordnungen");
                zeile(feld,"span","PC-01 · Programm 1");
            } else {
                zeile(feld,"strong","Raum "+daten.raum);
                zeile(feld,"span","Protokoll · "+daten.buchungen+(daten.buchungen===1 ? " Eintrag" : " Einträge"));
            }
        }
        el("umzug-titel").textContent = s.ende ? "Kontrollabfrage zum Abschluss" : "Nächste Anweisung";
        el("umzug-sql").textContent = s.sql;
        el("umzug-historie").textContent = s.historie.join("\n\n");
        weiter.disabled = Boolean(s.ende);
        weiter.textContent = s.ende ? "Abgeschlossen" : s.befehl+" ausführen";
        rollback.disabled = !s.offen;
        neu.disabled = s.offen;
        fall.disabled = s.offen;
    }
    function starten() {
        vorgang = sqlTransaktion(fall.value);
        el("umzug-auftrag").textContent = {
            umzug:"Verschiebe PC-09 von Raum 9 nach Raum 10. Bestätige erst, wenn die Sitzung auch eine Protokollzeile zeigt.",
            fehler:"Verschiebe PC-09. Beim INSERT wird versehentlich PC-99 angegeben. Beobachte, wie die Fehlerbehandlung den Umzug zurücknimmt.",
            loeschen:"Entferne probeweise die Zuordnung von PC-01 zu Programm 1. Prüfe den Unterschied der beiden Stände und wähle vor dem Bestätigen ROLLBACK."
        }[fall.value];
        el("umzug-verlauf").open = false;
        info.textContent = "";
        anzeigen(vorgang.stand());
    }
    function schritt(aktion) {
        const s = vorgang.ausfuehren(aktion);
        anzeigen(s);
        const hinweis = {
            BEGIN:"Die Transaktion ist offen. Beide Stände stimmen noch überein.",
            UPDATE:"Eine Zeile geändert. In der Sitzung steht PC-09 in Raum 10. Der Protokolleintrag fehlt noch.",
            INSERT:"Eine Buchung für PC-09 eingefügt. COMMIT bestätigt Raum und Buchung zusammen. ROLLBACK verwirft beide.",
            DELETE:"Das Paar ist vorläufig gelöscht. Gerät und Programm existieren weiter. Nutze ROLLBACK für den Probelauf.",
            COMMIT:s.loeschen ? "Die Löschung wurde bestätigt. Das Übungsziel war die Rücknahme. Starte die Löschprobe erneut." :
                "COMMIT hat Raum 10 und eine Protokollzeile gemeinsam bestätigt. Ein späteres ROLLBACK kann das nicht aufheben.",
            ROLLBACK:s.loeschen ? "ROLLBACK ausgeführt. Die Zuordnung ist wieder vorhanden." :
                "ROLLBACK ausgeführt. PC-09 bleibt in Raum 9. Es gibt keinen neuen Protokolleintrag."
        };
        if (s.ende === "fehler") {
            melden(info,"INSERT fehlgeschlagen. PC-99 existiert nicht. Die Fehlerbehandlung hat ROLLBACK ausgeführt. PC-09 bleibt in Raum 9, das Protokoll ist leer.",true);
        } else {
            melden(info,hinweis[aktion],s.loeschen && aktion==="COMMIT");
        }
        if (s.ende) neu.focus({preventScroll:true});
    }
    fall.addEventListener("change",starten);
    neu.addEventListener("click",()=>{ starten(); weiter.focus(); });
    weiter.addEventListener("click",()=>schritt(vorgang.stand().befehl));
    rollback.addEventListener("click",()=>schritt("ROLLBACK"));
    starten();

    // Abschlussvergleich
    el("db-abschluss-sql").textContent = sqlRaumbilanz("alle","LEFT","geraete").abfrage;
    const bilanz = el("uebung-raumbilanz");
    const bestand = el("bilanz-bestand"), join = el("bilanz-join"), count = el("bilanz-count");
    const bilanzInfo = bilanz.querySelector('[role="status"]');
    const tabelle = el("bilanz-tabelle");
    const lesen = () => sqlRaumbilanz(bestand.value,join.value,count.value);
    const felder = sqlRaeume.map(id=>{
        const label = zeile(el("bilanz-werte"),"label","Raum "+id);
        const feld = zeile(label,"input");
        feld.id = "bilanz-raum-"+id;
        label.htmlFor = feld.id;
        feld.inputMode = "numeric";
        feld.maxLength = 2;
        feld.addEventListener("input",leeren);
        return feld;
    });
    function leeren() {
        for (const feld of felder) feld.ariaInvalid = null;
        bilanzInfo.textContent = "";
        el("bilanz-ausgabe").hidden = true;
        tabelle.replaceChildren();
    }
    function vorschau() {
        leeren();
        const {abfrage,daten} = lesen();
        el("bilanz-sql").textContent = abfrage;
        const liste = el("bilanz-geraete");
        liste.replaceChildren();
        for (const g of daten) {
            const tile = zeile(liste,"div");
            zeile(tile,"strong",g.geraet_id);
            zeile(tile,"span",g.raum_id===null ? "Ohne Raum" : "Raum "+g.raum_id);
        }
    }
    for (const feld of [bestand,join,count]) feld.addEventListener("change",vorschau);
    bilanz.querySelector(".betrieb-reset").addEventListener("click",()=>{
        bestand.value = "fest";
        join.value = "INNER";
        count.value = "zeilen";
        for (const feld of felder) feld.value = "";
        vorschau();
        bestand.focus();
    });
    bilanz.addEventListener("submit",event=>{
        event.preventDefault();
        leeren();
        const ungueltig = felder.filter(f=>!/^\d{1,2}$/.test(f.value.trim()));
        if (ungueltig.length) {
            for (const feld of ungueltig) feld.ariaInvalid = "true";
            melden(bilanzInfo,"Trage für jeden Raum eine ganze Zahl ein. Für einen leeren Raum gib 0 ein.",true);
            ungueltig[0].focus();
            return;
        }
        const {daten,raeume} = lesen();
        let richtig = 0;
        raeume.forEach(({id,soll,anzahl},i)=>{
            const wert = Number(felder[i].value);
            const ok = wert === soll;
            if (ok) richtig++;
            felder[i].ariaInvalid = String(!ok);
            const tr = zeile(tabelle,"tr");
            zeile(tr,"th",id).scope = "row";
            zeile(tr,"td",wert).dataset.fehler = String(!ok);
            zeile(tr,"td",anzahl ?? "fehlt").dataset.fehler = String(anzahl!==soll);
            zeile(tr,"td",soll);
        });
        const passt = raeume.every(r=>r.soll===r.anzahl);
        const summe = raeume.reduce((n,r)=>n+r.soll,0);
        const ergebnis = raeume.reduce((n,r)=>n+(r.anzahl ?? 0),0);
        const zeilen = raeume.filter(r=>r.anzahl!==null).length;
        melden(bilanzInfo,"Handrechnung · "+richtig+" von 4 richtig. "+(passt ?
            "Die SQL-Abfrage liefert die vollständige Raumliste." : "Die SQL-Abfrage weicht vom Auftrag ab."),!passt || richtig!==4);
        el("bilanz-summe").textContent = "SQL liefert "+zeilen+" Raumzeilen mit der Summe "+ergebnis+
            ". Im Inventar sind "+summe+" Geräte zugeordnet und "+(daten.length-summe)+" ohne Raum.";
        el("bilanz-grund").textContent = join.value === "INNER"
            ? "Raum 10 fehlt komplett. Selbst eine passende Gesamtsumme belegt noch keine vollständige Raumliste. Probiere LEFT JOIN."
            : count.value === "zeilen"
                ? "COUNT(*) zählt für Raum 10 die erhaltene Zeile mit. Zähle stattdessen die Geräte-ID."
                : "Raum 10 bleibt mit 0 erhalten. Der inaktive PC-09 zählt in Raum 9. Ein Gerät ohne Raum verändert keine Raumzahl.";
        el("bilanz-ausgabe").hidden = false;
    });
    vorschau();
})();
