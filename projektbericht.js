// Die Zuordnung läuft über feste Ziele. Seitenzahlen und angezeigte Feldwerte
// dürfen während der Übung voneinander abweichen.
function berichtModell(wahl) {
    const seiten=[];
    function seite(id,titel,kurz,detail) {
        const abschnitt=id==="tabelle" ? "mitte" : ["abnahme","anlage"].includes(id) ? "nach" : "vor";
        const quer=wahl.quer && (abschnitt==="mitte" || wahl[abschnitt]==="seite");
        seiten.push({id,titel,kurz,detail,quer,nr:seiten.length+1});
    }
    seite("inhalt","Inhalt","Inhalt","Das Verzeichnis steht vor dem ersten Kapitel.");
    seite("auftrag",wahl.auftrag,"Kapitel 1","Hier verweist der Text auf die Geräteübersicht.");
    seite("umsetzung",wahl.umsetzung,"Kapitel 2","Der Aufbau beschreibt die Einrichtung der Geräte.");
    if (wahl.extra) seite("test","Testprotokoll","Test","Das zusätzliche Protokoll verschiebt alle folgenden Seiten.");
    seite("tabelle","Geräteübersicht","Tabelle","Die breite Inventartabelle braucht eine eigene Querformatseite.");
    seite("abnahme",wahl.abnahme,"Kapitel 3","Der Fachbereich prüft das Ergebnis und bestätigt die Übergabe.");
    seite("anlage","Anlage A · Testbelege","Anlage","Die Anlage enthält die Testnachweise zum Projekt.");

    const index=[];
    let haupt=0,unter=0;
    function eintrag(id,ebene) {
        if (!ebene) return;
        const ziel=seiten.find(s=>s.id===(id==="aufbau" ? "umsetzung" : id));
        if (ebene===1 && id!=="anlage") {haupt++;unter=0;}
        const nummer=id==="anlage" ? "" : ebene===1 ? haupt+" " : haupt+"."+(++unter)+" ";
        const titel=id==="aufbau" ? "Aufbau" : ziel.titel;
        index.push({id,ebene,text:nummer+(titel || "Titel fehlt"),nr:ziel.nr});
    }
    eintrag("auftrag",1);
    eintrag("umsetzung",1);
    eintrag("aufbau",wahl.aufbau);
    eintrag("tabelle",wahl.tabelle);
    eintrag("abnahme",1);
    eintrag("anlage",1);
    return {seiten,index,tabellenseite:seiten.find(s=>s.id==="tabelle").nr};
}

function berichtSeitenzahlen(alt,modell) {
    return alt.map(eintrag=>{
        const id=eintrag.id==="aufbau" ? "umsetzung" : eintrag.id;
        return {...eintrag,nr:modell.seiten.find(s=>s.id===id).nr};
    });
}

function berichtIndexAktuell(index,modell) {
    return index.length===modell.index.length && index.every((e,i)=>{
        const ziel=modell.index[i];
        return e.id===ziel.id && e.ebene===ziel.ebene && e.text===ziel.text && e.nr===ziel.nr;
    });
}

function berichtPruefen(wahl,modell,index,seite) {
    const fehler=[];
    const titel=[wahl.auftrag,wahl.umsetzung,wahl.abnahme].map(t=>t.trim().toLowerCase());
    if (titel.includes("") || new Set(titel).size!==3) fehler.push("Vergib drei unterschiedliche Kapitelnamen.");
    if (titel[2]==="abschluss") fehler.push("Benenne das dritte Kapitel um, etwa in „Abnahme“.");
    if (wahl.aufbau!==2 || wahl.tabelle!==2) fehler.push("Gliedere Aufbau und Geräteübersicht unter der Umsetzung auf Ebene 2 ein.");
    if (!wahl.quer || modell.seiten.some(s=>s.quer!==(s.id==="tabelle"))) fehler.push("Setze vor und nach der Tabelle einen Abschnittsumbruch und wähle für den Tabellenabschnitt Querformat.");
    if (!wahl.extra) fehler.push("Füge die Testseite vor der Tabelle ein.");
    if (!berichtIndexAktuell(index,modell)) fehler.push("Gleiche Titel, Ebenen und Seiten mit dem gesamten Verzeichnis ab.");
    if (!wahl.feld) fehler.push("Ersetze die feste Zahl durch ein Querverweisfeld.");
    else if (seite!==modell.tabellenseite) fehler.push("Aktualisiere den Querverweis auf die Geräteübersicht.");
    return fehler;
}

(function projektberichtEinrichten() {
    const el=name=>document.getElementById("lb-"+name);
    const eingabe=()=>({
        auftrag:el("auftrag").value.trim(),umsetzung:el("umsetzung").value.trim(),abnahme:el("abnahme").value.trim(),
        aufbau:Number(el("aufbau").value),tabelle:Number(el("tabelle").value),
        vor:el("vor").value,nach:el("nach").value,quer:el("quer").checked,extra:el("einfuegen").checked,
        feld:el("verweis").value==="feld"
    });
    let index=berichtModell(eingabe()).index, verweis=4, auswahl="tabelle";
    function melden(text,fehler=false) {
        el("status").textContent=text;
        el("status").dataset.fehler=String(fehler);
    }
    function knopf(ziel,text,id) {
        const b=document.createElement("button");
        b.type="button";
        b.textContent=text;
        b.addEventListener("click",()=>{
            auswahl=id==="aufbau" ? "umsetzung" : id;
            seiteZeigen();
            if (ziel===el("inhalt")) el("seitendetail").focus();
        });
        return ziel.appendChild(b);
    }
    function seiteZeigen() {
        const modell=berichtModell(eingabe());
        const aktiv=modell.seiten.find(s=>s.id===auswahl) ?? modell.seiten.find(s=>s.id==="tabelle");
        auswahl=aktiv.id;
        el("seiten").querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-pressed",String(i+1===aktiv.nr)));
        el("seitendetail").textContent="Seite "+aktiv.nr+" · "+(aktiv.titel || "Titel fehlt")+" · "+
            (aktiv.quer ? "Querformat" : "Hochformat")+". "+aktiv.detail;
    }
    function anzeigen(aktion="") {
        const w=eingabe(), modell=berichtModell(w);
        melden("");
        if (aktion==="gesamt") index=modell.index;
        if (aktion==="zahlen") index=berichtSeitenzahlen(index,modell);
        if (aktion==="verweis") verweis=w.feld ? modell.tabellenseite : 4;
        if (aktion==="feld") {
            if (w.feld) verweis=modell.tabellenseite;
            melden(w.feld ? "Querverweis aktualisiert · Seite "+verweis+"." : "Die feste Zahl lässt sich nicht aktualisieren. Wähle zuerst ein Feld.",!w.feld);
        }
        const band=el("seiten");
        band.replaceChildren();
        for (const s of modell.seiten) {
            const b=knopf(band,"",s.id);
            b.dataset.quer=String(s.quer);
            const blatt=document.createElement("span");
            blatt.textContent=s.nr;
            b.appendChild(blatt);
            const name=document.createElement("b");
            name.textContent=s.kurz;
            b.appendChild(name);
            const format=document.createElement("small");
            format.textContent=s.quer ? "Quer" : "Hoch";
            b.appendChild(format);
        }
        seiteZeigen();
        const inhalt=el("inhalt");
        inhalt.replaceChildren();
        for (const e of index) {
            const b=knopf(inhalt,e.text,e.id);
            b.dataset.ebene=String(e.ebene);
            const nummer=document.createElement("span");
            nummer.textContent="S. "+e.nr;
            b.appendChild(nummer);
        }
        const aktuell=berichtIndexAktuell(index,modell);
        el("index-info").textContent=aktuell ? "Verzeichnis auf dem aktuellen Stand." :
            aktion==="zahlen" ? "Die Seitenzahlen stimmen jetzt. Geänderte Titel oder Ebenen fehlen noch." :
            "Das Verzeichnis weicht von der aktuellen Gliederung ab.";
        el("index-info").dataset.fehler=String(!aktuell);
        el("verweistext").textContent="Die Geräteübersicht steht auf Seite "+verweis+".";
        el("verweistext").dataset.fehler=String(verweis!==modell.tabellenseite);
        if (aktion==="test") {
            const fehler=berichtPruefen(w,modell,index,verweis);
            melden(fehler.length ? fehler.join("\n") :
                "Gliederung, Verzeichnis und Verweis stimmen. Nur die Tabelle auf Seite "+verweis+" steht quer. Die Anlage beginnt auf Seite "+modell.seiten.length+".",Boolean(fehler.length));
        }
    }
    el("seitendetail").tabIndex=-1;
    for (const id of ["auftrag","umsetzung","abnahme"]) el(id).addEventListener("input",()=>anzeigen());
    for (const id of ["aufbau","tabelle","vor","nach","quer","einfuegen","verweis"]) el(id).addEventListener("change",()=>anzeigen(id));
    for (const id of ["zahlen","gesamt","feld","test"]) el(id).addEventListener("click",()=>anzeigen(id));
    anzeigen();
})();
