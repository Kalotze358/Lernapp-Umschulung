// Je Vorgang bleibt die Nummer in der Quelle ein Text. Aus der Vorschau
// wird immer genau eine Bestätigung gedruckt.
const serienDaten=[
    {nr:"0042",name:"Mia Beispiel",anrede:"Frau Beispiel",id:"IT-0012"},
    {nr:"0103",name:"Robin Muster",anrede:"",id:"IT-12"},
    {nr:"1028",name:"León Übung-Schulze",anrede:"Herr Übung-Schulze",id:"IT-18",raumFehlt:true}
];
const serienFelder=[
    ["Gerätekennung","Textfeld","Kennungen können Buchstaben oder führende Nullen enthalten."],
    ["Status aus festen Werten","Dropdown","Nur die vereinbarten Werte sind zulässig."],
    ["Ausführliches Fehlerbild","Mehrzeiliger Text","Eine Beschreibung braucht Platz für mehrere Zeilen."],
    ["Empfang bestätigt","Kontrollkästchen","Die Bestätigung hat zwei Zustände."],
    ["Tag der Übergabe","Datumsfeld","Der Übergabetag ist ein Kalenderdatum."]
];

function serienVorschau(datensatz,regeln) {
    const geraet=wordBestand.find(zeile=>zeile[0]===datensatz.id);
    const nummer=regeln.text ? datensatz.nr : String(Number(datensatz.nr));
    const anrede=datensatz.anrede || (regeln.neutral ? "" : "«Anrede»");
    const gruss=anrede ? "Guten Tag "+anrede+"," : "Guten Tag,";
    const raum=datensatz.raumFehlt ? regeln.raum : geraet[2];
    const fehler=[];
    if (nummer!==datensatz.nr) fehler.push("Die führende Null fehlt. Lies die Ausgabenummer als Text ein.");
    if (!datensatz.anrede && !regeln.neutral) fehler.push("Die Anrede fehlt. Wähle eine neutrale Begrüßung ohne Platzhalter.");
    if (raum!==geraet[2]) fehler.push("Übernimm den bestätigten Standort aus dem Inventar.");
    return {nummer,gruss,raum,typ:geraet[1],id:geraet[0],name:datensatz.name,fehler};
}

(function serienbriefEinrichten(){
    const el=name=>document.getElementById("sb-"+name);
    function element(ziel,tag,text="") {
        const node=document.createElement(tag);
        node.textContent=text;
        return ziel.appendChild(node);
    }
    function eintrag(ziel,titel,wert) {
        element(ziel,"dt",titel);
        element(ziel,"dd",wert);
    }
    function melden(ziel,text,fehler=false) {
        ziel.textContent=text;
        ziel.dataset.fehler=String(fehler);
    }

    const typListe=["Textfeld","Datumsfeld","Dropdown","Kontrollkästchen","Mehrzeiliger Text"];
    const felder=serienFelder.map(([titel],i)=>{
        const zeile=element(el("felder"),"div");
        zeile.classList.add("betrieb-zeile");
        const label=element(zeile,"label",titel);
        const feld=element(zeile,"select");
        feld.autocomplete="off";
        label.htmlFor=feld.id="sb-feld-"+i;
        element(feld,"option","Bitte wählen").value="";
        for (const typ of typListe) element(feld,"option",typ).value=typ;
        const tipp=element(zeile,"small");
        tipp.id=feld.id+"-tipp";
        feld.setAttribute("aria-describedby",tipp.id);
        feld.addEventListener("change",()=>{
            feld.ariaInvalid=null;
            tipp.textContent="";
            melden(el("feldstatus"),"");
            anzeigen();
        });
        return {feld,tipp};
    });
    function feldwahlPruefen() {
        let richtig=0,erstes=null;
        felder.forEach(({feld,tipp},i)=>{
            const passt=feld.value===serienFelder[i][1];
            if (passt) richtig++;
            else erstes??=feld;
            feld.ariaInvalid=String(!passt);
            tipp.textContent=passt ? "Passt." : serienFelder[i][2];
        });
        melden(el("feldstatus"),richtig+" von 5 Feldtypen passen.",richtig!==5);
        if (erstes) erstes.focus();
    }
    el("feldtest").addEventListener("click",feldwahlPruefen);

    const schalter=el("auswahl").querySelectorAll("button");
    const geprueft=new Set();
    let aktuell=0;
    const regeln=()=>({text:el("typ").value==="text",neutral:el("leer").value==="neutral",raum:el("raum").value});
    function anzeigen(pruefen=false) {
        const optionen=regeln();
        const daten=serienDaten[aktuell];
        const ergebnis=serienVorschau(daten,optionen);
        for (const i of geprueft) {
            if (serienVorschau(serienDaten[i],optionen).fehler.length) geprueft.delete(i);
        }
        if (pruefen && !ergebnis.fehler.length) geprueft.add(aktuell);
        const fertig=geprueft.has(aktuell);
        schalter.forEach((b,i)=>{
            b.setAttribute("aria-pressed",String(i===aktuell));
            b.textContent=(geprueft.has(i) ? "✓ " : "")+"Vorgang "+(i+1);
        });
        el("korrektur").hidden=!daten.raumFehlt;
        const quelle=el("quelle");
        quelle.replaceChildren();
        eintrag(quelle,"Ausgabenummer",daten.nr);
        eintrag(quelle,"Name",daten.name);
        eintrag(quelle,"Anrede",daten.anrede || "Leer · optional");
        eintrag(quelle,"Gerät",daten.id);
        eintrag(quelle,"Standort",ergebnis.raum || "Fehlt · erforderlich");
        el("nummer").textContent="Ausgabe "+ergebnis.nummer;
        el("name").textContent="Für "+ergebnis.name;
        el("gruss").textContent=ergebnis.gruss;
        const inhalt=el("daten");
        inhalt.replaceChildren();
        eintrag(inhalt,"Gerät",ergebnis.typ);
        eintrag(inhalt,"Geräte-ID",ergebnis.id);
        eintrag(inhalt,"Standort",ergebnis.raum || "Angabe fehlt");
        el("druck").dataset.bereit=String(fertig);
        el("print").disabled=!fertig;
        melden(el("status"),fertig ? "Vorgang "+(aktuell+1)+" stimmt mit dem Inventar überein. Die Einzelausgabe ist bereit." :
            pruefen ? ergebnis.fehler.join(" ") : "",pruefen && !fertig);
        el("stand").textContent=geprueft.size+" von 3 Vorgängen geprüft. "+
            (geprueft.size===3 ? "Alle drei Ausgaben sind einzeln abrufbar." : "Prüfe jede Bestätigung vor dem Druck.");
        const feldwahl=felder.every(({feld},i)=>feld.value===serienFelder[i][1]);
        if (geprueft.size===3 && !feldwahl) el("stand").textContent+=" Übe auch die Feldwahl in Schritt 1.";
    }
    schalter.forEach((b,i)=>b.addEventListener("click",()=>{aktuell=i;anzeigen();}));
    for(const id of ["typ","leer","raum"]) el(id).addEventListener("change",()=>anzeigen());
    el("test").addEventListener("click",()=>anzeigen(true));
    el("print").addEventListener("click",()=>{if (geprueft.has(aktuell)) window.print();});
    anzeigen();
})();
