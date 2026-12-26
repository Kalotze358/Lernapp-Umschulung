// Der Abschluss nutzt dieselben Rechenregeln und Geräte wie die sieben Module.
const abschlussGeraete=["IT-0012","IT-18","IT-12"].map(id=>wordBestand.find(zeile=>zeile[0]===id));
function officeBlatt(daten) {
    const plan=officePreise(daten.preise,daten.rabatt,daten.bezug);
    const regel={operator:"ge",wahr:"Freigabe",falsch:"Direkt",leer:true};
    const zeilen=plan.zeilen.map((z,i)=>({
        ...z,liste:officeCent(daten.preise[i]),vorgang:officeWenn(z.preis,i+2,regel).ist
    }));
    const fehler=[];
    if (plan.fehler) fehler.push("Gib einen Rabatt von 0 bis 100 % an.");
    if (zeilen.some(z=>z.eingabeFehlt)) fehler.push("Prüfe die drei Listenpreise. Verwende Beträge von 0 bis 999.999,99 €.");
    if (zeilen.some(z=>!z.aktiv)) fehler.push("Fixiere in Excel-Grundlagen die Rabattzeile mit F$1 oder $F$1.");
    else if (plan.summe!==null && plan.summe!==wirtschaftWert(daten.soll,true)) {
        fehler.push("Prüfe die Kontrollsumme. Addiere die drei auf Cent gerundeten Endpreise.");
    }
    const leer=wordAbschnitte.filter((_,i)=>!daten.texte[i].trim());
    if (leer.length) fehler.push("Ergänze die Texte für "+leer.join(", ")+".");
    return {zeilen,summe:plan.summe,rabattFehler:plan.fehler,fehler};
}

(function officeAbschlussEinrichten(){
    const el=name=>document.getElementById("oa-"+name);
    const euro=new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"});
    const betrag=cent=>cent===null ? "—" : euro.format(cent/100);
    const preisQuelle=el("preisquelle"), textQuelle=el("textquelle");
    const eigenePreise=["800","200","100"], texte={
        eigen:["","",""],
        beispiel:[
            "Notebook, Monitor und Dock stehen für den Unterricht in den angegebenen Räumen bereit.",
            "Vergleiche die Geräte-ID mit dem Aufkleber. Schließe Monitor und Dock an und prüfe das Bild nach der Anmeldung.",
            "Bei einer Störung braucht der Helpdesk die Geräte-ID, den Standort und eine kurze Fehlerbeschreibung."
        ]
    };
    let rabatt="10", geprueft="";
    function element(ziel,tag,text="") {
        const node=document.createElement(tag);
        node.textContent=text;
        return ziel.appendChild(node);
    }
    function eingabe(ziel,tag,id,titel) {
        const label=element(el(ziel),"label",titel);
        const feld=element(label,tag);
        feld.id="oa-"+id;
        feld.autocomplete="off";
        return feld;
    }
    const preise=abschlussGeraete.map((geraet,i)=>{
        const feld=eingabe("preise","input","preis-"+i,geraet[1]+" in €");
        feld.inputMode="decimal";
        feld.addEventListener("input",()=>{
            if (!feld.readOnly) eigenePreise[i]=feld.value;
            anzeigen();
        });
        return feld;
    });
    const textfelder=wordAbschnitte.map((name,i)=>{
        const feld=eingabe("texte","textarea","text-"+i,name);
        feld.maxLength=280;
        feld.rows=2;
        feld.addEventListener("input",()=>{
            if (!feld.readOnly) texte[textQuelle.value][i]=feld.value;
            anzeigen();
        });
        return feld;
    });

    const kopf=["Gerät","Standort","Liste","Endpreis","Bestellung"];
    const tabelle=element(el("tabelle"),"table");
    tabelle.setAttribute("aria-label","Geprüfte Gerätepreise und Freigabegrenze");
    const tr=element(element(tabelle,"thead"),"tr");
    for (const titel of kopf) element(tr,"th",titel).scope="col";
    const body=element(tabelle,"tbody");
    const zeilen=abschlussGeraete.map(([id,typ,raum])=>{
        const zeile=element(body,"tr");
        const zellen=kopf.map(name=>{
            const td=element(zeile,"td");
            td.dataset.spalte=name;
            return td;
        });
        element(zellen[0],"b",typ);
        element(zellen[0],"span",id);
        zellen[1].textContent=raum;
        return zellen;
    });
    const absaetze=wordAbschnitte.map(name=>{
        element(el("abschnitte"),"h4",name);
        return element(el("abschnitte"),"p");
    });

    function anzeigen(test=false) {
        const excel=preisQuelle.value==="excel";
        const daten={
            preise:preise.map(f=>f.value),rabatt:el("rabatt").value,
            bezug:excel ? document.getElementById("rabatt-bezug").value : "$F$1",
            texte:textfelder.map(f=>f.value),soll:el("soll").value
        };
        const blatt=officeBlatt(daten);
        const version=JSON.stringify(daten);
        if (test && !blatt.fehler.length) geprueft=version;
        const bereit=geprueft===version;
        const status=el("status");
        status.dataset.fehler=String(test && !bereit);
        status.textContent=bereit ? "Kontrollsumme und Freigaben stimmen. Alle drei Abschnitte haben Text. Prüfe den Inhalt und die Druckansicht." :
            test ? blatt.fehler.join("\n") : "";
        el("print").disabled=!bereit;
        el("druck").dataset.bereit=String(bereit);
        el("rabatt").ariaInvalid=String(blatt.rabattFehler);
        blatt.zeilen.forEach((z,i)=>{
            preise[i].ariaInvalid=String(z.eingabeFehlt);
            zeilen[i][2].textContent=betrag(z.liste);
            zeilen[i][3].textContent=betrag(z.preis);
            zeilen[i][4].textContent=z.vorgang;
            absaetze[i].textContent=daten.texte[i].trim() || "Noch offen";
        });
        const bezugOK=blatt.zeilen.every(z=>z.aktiv);
        el("bilanz").textContent=!bezugOK ? "Rabattbezug prüfen" :
            blatt.summe===null ? "Eingaben prüfen" : "Gesamt nach "+daten.rabatt.trim()+" % Rabatt";
        el("gesamt").textContent=bereit ? betrag(blatt.summe) : "Noch zu prüfen";
        el("soll").ariaInvalid=String(test && blatt.summe!==null && wirtschaftWert(daten.soll,true)!==blatt.summe);
    }
    function laden() {
        const excel=preisQuelle.value==="excel", word=textQuelle.value==="word";
        const stand=wordUebergabeLesen();
        preise.forEach((feld,i)=>{
            feld.readOnly=excel;
            feld.value=excel ? document.getElementById("rabatt-b"+(i+2)).value : eigenePreise[i];
        });
        el("rabatt").readOnly=excel;
        el("rabatt").value=excel ? document.getElementById("rabatt-satz").value : rabatt;
        el("preistipp").textContent=excel ?
            "Du siehst die Werte und den Bezug "+document.getElementById("rabatt-bezug").value+" aus Excel-Grundlagen. Änderungen sind im Modul möglich." :
            "Der gemeinsame Rabatt gilt für alle drei Geräte. Ändere einen Listenpreis oder den Rabattsatz.";
        textfelder.forEach((feld,i)=>{
            feld.readOnly=word;
            feld.value=word ? stand.texte[i] : texte[textQuelle.value][i];
        });
        el("texttipp").textContent=word ? "Aktive Fassung aus Word-Grundlagen · "+
            (stand.modus==="eigen" ? "Meine Übergabe" : "Beispiel bearbeiten")+". Prüfe, ob sie für alle drei Geräte passt." :
            "Nutze fiktive Angaben. Beschreibe alle drei Geräte in kurzen Absätzen.";
        anzeigen();
    }
    el("rabatt").addEventListener("input",()=>{
        if (!el("rabatt").readOnly) rabatt=el("rabatt").value;
        anzeigen();
    });
    el("soll").addEventListener("input",()=>anzeigen());
    el("test").addEventListener("click",()=>anzeigen(true));
    el("print").addEventListener("click",()=>{if (!el("print").disabled) window.print();});
    for (const f of [preisQuelle,textQuelle]) f.addEventListener("change",laden);
    const abschluss=document.getElementById("office-abschluss");
    abschluss.addEventListener("toggle",()=>{if (abschluss.open) laden();});
    // Bei Rückkehr zu einem noch geöffneten Abschluss müssen auch die
    // geänderten Modulwerte berücksichtigt werden.
    for(const [id,feld,quelle] of [["rabatt",preisQuelle,"excel"],["uebergabetext",textQuelle,"word"]]) {
        const modul=document.getElementById("uebung-"+id);
        for (const typ of ["input","change","click"]) modul.addEventListener(typ,()=>{
            if (feld.value===quelle && abschluss.open) laden();
        });
    }
    laden();
})();
