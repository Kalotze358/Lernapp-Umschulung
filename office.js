// Das Tabellenmodell rechnet nur mit den festen Aufgaben dieses Kapitels.
// Freitext wird als Antwort verglichen und nie als Formel ausgeführt.
function officeKopie(formel,rechts,unten) {
    // Die Vorlagen enthalten nur einstellige Spalten und keine Textliterale.
    return formel.replace(/(\$?)([A-Z])(\$?)(\d+)/g,(_,fixS,spalte,fixZ,zeile)=>{
        const ziel=fixS ? spalte : String.fromCharCode(spalte.charCodeAt(0)+rechts);
        return fixS+ziel+fixZ+(Number(zeile)+(fixZ ? 0 : unten));
    });
}

function officeCent(text) {
    const cent=wirtschaftWert(text,true);
    return cent!==null && cent<=99999999 ? cent : null;
}

function officePreise(preise,rabatt,bezug) {
    // F2 und F3 sind leer. In der Subtraktion zählt eine leere Zelle als 0.
    const satz=wirtschaftWert(rabatt,true);
    const fehler=satz===null || satz>10000;
    const zeilen=preise.map((wert,i)=>{
        const cent=officeCent(wert);
        const quelle=officeKopie(bezug,0,i);
        const formel=officeKopie("=RUNDEN(B2*(1-"+bezug+");2)",0,i);
        const aktiv=quelle.replaceAll("$","")==="F1";
        const preis=cent===null || fehler ? null :
            Math.round(cent*(10000-(aktiv ? satz : 0))/10000);
        return {quelle,formel,aktiv,preis,eingabeFehlt:cent===null};
    });
    const summe=zeilen.some(z=>z.preis===null) ? null : zeilen.reduce((s,z)=>s+z.preis,0);
    return {zeilen,summe,fehler};
}

const officeVergleiche = {
    gt:[">",x=>x>50000], ge:[">=",x=>x>=50000], lt:["<",x=>x<50000],
    le:["<=",x=>x<=50000], eq:["=",x=>x===50000]
};
function officeWenn(cent,zeile,regel) {
    const [zeichen,pruefen]=officeVergleiche[regel.operator];
    const zelle="B"+zeile;
    const test='WENN('+zelle+zeichen+'$F$1;"'+regel.wahr+'";"'+regel.falsch+'")';
    const formel=regel.leer ? '=WENN('+zelle+'="";"Eingabe fehlt";'+test+')' : "="+test;
    const ist=cent===null && regel.leer ? "Eingabe fehlt" : pruefen(cent ?? 0) ? regel.wahr : regel.falsch;
    const soll=cent===null ? "Eingabe fehlt" : cent>=50000 ? "Freigabe" : "Direkt";
    return {formel,ist,soll,passt:ist===soll};
}

const officeInventar = [
    ["IT-0012","Notebook","Raum 101"],["IT-17","Switch","Serverraum"],
    ["IT-12","Dock","Raum 102"],["IT-17","Monitor","Raum 103"]
];

function officeSuche(suche,ids) {
    // Die Vorsilbe erhält die führenden Nullen. Platzhalter sind keine gültigen IDs.
    const gueltig=wert=>/^IT-[0-9]{1,4}$/i.test(wert);
    if (!gueltig(suche)) return {fehler:"e2"};
    const falsch=ids.findIndex(id=>!gueltig(id));
    if (falsch>=0) return {fehler:"a"+(2+falsch)};
    const treffer=[];
    ids.forEach((id,i)=>{ if (id.toUpperCase()===suche.toUpperCase()) treffer.push(i+2); });
    const ort=treffer.length===1 ? officeInventar[treffer[0]-2][2] : null;
    return {treffer,ort};
}

(function officeEinrichten(){
    const el=id=>document.getElementById(id);
    const euro=new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"});
    const betrag=cent=>cent===null ? "—" : euro.format(cent/100);
    const zahlHinweis="Gib einen Preis von 0 bis 999.999,99 € mit höchstens zwei Nachkommastellen ein.";
    function element(ziel,tag,text="") {
        const node=document.createElement(tag);
        node.textContent=text;
        return ziel.appendChild(node);
    }
    function melden(id,text,fehler=false) {
        const ziel=el(id);
        ziel.dataset.fehler=String(fehler);
        ziel.textContent=text;
    }
    function formelZeigen(aufgabe,zeile,formel) {
        el(aufgabe+"-zelle").textContent="C"+zeile;
        el(aufgabe+"-formel").textContent=formel;
    }
    function ergebnis(knopf,zeile,text,aktiv) {
        knopf.textContent=text;
        knopf.setAttribute("aria-label","C"+zeile+" · "+text+" · Formel anzeigen");
        knopf.setAttribute("aria-pressed",String(aktiv));
    }
    function zeileErstellen(tabelle,nr) {
        const zeile=element(el(tabelle),"tr");
        element(zeile,"th",nr).scope="row";
        return zeile;
    }

    // OFF_01 · Formelleiste und Zeilensummen
    const satz=el("rabatt-satz"), bezug=el("rabatt-bezug");
    const preise=[2,3,4].map(n=>el("rabatt-b"+n));
    let preisZeile=2;
    function kalkulieren() {
        const plan=officePreise(preise.map(f=>f.value),satz.value,bezug.value);
        satz.ariaInvalid=String(plan.fehler);
        plan.zeilen.forEach((z,i)=>{
            const nr=i+2, knopf=el("rabatt-c"+nr);
            preise[i].ariaInvalid=String(z.eingabeFehlt);
            ergebnis(knopf,nr,betrag(z.preis),nr===preisZeile);
            knopf.dataset.fehler=String(!z.aktiv);
        });
        const z=plan.zeilen[preisZeile-2];
        formelZeigen("rabatt",preisZeile,z.formel);
        el("rabatt-summe").textContent=betrag(plan.summe);
        const fehler=plan.fehler ? "Gib in F1 einen Rabatt von 0 bis 100 % mit höchstens zwei Nachkommastellen ein." :
            plan.summe===null ? zahlHinweis : "";
        const info=!plan.zeilen[2].aktiv ? "C3 und C4 greifen auf die leeren Zellen F2 und F3 zu. Fixiere die Zeile 1, damit alle drei Preise den Rabatt nutzen." :
            bezug.value==="F$1" ? "Alle drei Preise verwenden F1. Die feste Zeile reicht beim Kopieren nach unten. Nach rechts würde die Spalte mitwandern." :
            "Alle drei Preise verwenden F1. Spalte und Zeile bleiben beim Kopieren fest.";
        melden("rabatt-status",fehler || info,Boolean(fehler) || !plan.zeilen[2].aktiv);
    }
    preise.forEach((feld,i)=>{
        feld.addEventListener("input",()=>{preisZeile=i+2;kalkulieren();});
        el("rabatt-c"+(i+2)).addEventListener("click",()=>{preisZeile=i+2;kalkulieren();});
    });
    satz.addEventListener("input",kalkulieren);
    bezug.addEventListener("change",kalkulieren);
    el("rabatt-reset").addEventListener("click",()=>{
        for (const feld of [...preise,satz]) feld.value=feld.defaultValue;
        bezug.value="F1";
        preisZeile=2;
        kalkulieren();
        satz.focus();
    });
    kalkulieren();

    // Die Kopierprobe bewahrt einen eigenen Versuch je Zielzelle.
    const ziel=el("bezug-ziel"),antwort=el("bezug-antwort"),versuche=new Map();
    function kopiePruefen(zeigen) {
        const rechts=ziel.value[0]==="C" ? 1 : 0, unten=ziel.value[1]==="3" ? 1 : 0;
        const loesung=officeKopie("=$A2*B$1",rechts,unten);
        const eingabe=antwort.value.toUpperCase().replace(/\s/g,"");
        const passt=eingabe===loesung;
        antwort.ariaInvalid=String(!zeigen && !passt);
        if (!zeigen && !passt) {
            melden("bezug-status",!eingabe.startsWith("=") ? "Beginne deine Formel mit =." :
                "Prüfe die Kopie von B2 nach "+ziel.value+". Die Spalte A und die Zeile 1 bleiben fest. Behalte die Reihenfolge der Faktoren bei.",true);
            antwort.focus();
            return;
        }
        melden("bezug-status",(zeigen ? "Kopie" : "Richtig")+" in "+ziel.value+" · "+loesung+
            ". Die Zeilennummer in $A2 "+(unten ? "steigt auf 3" : "bleibt bei 2")+
            ". Die Spalte in B$1 "+(rechts ? "wechselt zu C." : "bleibt B."));
    }
    function hinweisLeeren() {
        antwort.ariaInvalid=null;
        melden("bezug-status","");
    }
    ziel.addEventListener("change",()=>{antwort.value=versuche.get(ziel.value) ?? "";hinweisLeeren();});
    antwort.addEventListener("input",()=>{versuche.set(ziel.value,antwort.value);hinweisLeeren();});
    el("bezug-zeigen").addEventListener("click",()=>kopiePruefen(true));
    el("bezug-probe").addEventListener("submit",event=>{event.preventDefault();kopiePruefen(false);});

    // OFF_02 · Aus den ausgewählten Bausteinen entstehen Formel und Testprotokoll.
    const operator=el("wenn-vergleich"), wahr=el("wenn-wahr"), falsch=el("wenn-falsch"), leer=el("wenn-leer");
    const festeWerte=[49999,50000,50001,null];
    const probe=document.createElement("input");
    probe.id="wenn-probe";
    probe.value="0";
    probe.inputMode="decimal";
    probe.autocomplete="off";
    probe.setAttribute("aria-label","B6 · Eigener Betrag in Euro");
    let regelZeile=3, getestet=false;
    const zeilen=[...festeWerte,0].map((cent,i)=>{
        const nr=i+2, tr=zeileErstellen("wenn-zeilen",nr);
        const feld=element(tr,"td");
        if (nr===6) feld.appendChild(probe);
        else feld.textContent=cent===null ? "Leer" : betrag(cent);
        const knopf=element(element(tr,"td"),"button");
        knopf.type="button";
        knopf.id="wenn-c"+nr;
        knopf.addEventListener("click",()=>{regelZeile=nr;regelAnzeigen();});
        return {knopf,pruefung:element(tr,"td")};
    });
    function regelAnzeigen() {
        const regel={operator:operator.value,wahr:wahr.value,falsch:falsch.value,leer:leer.value==="hinweis"};
        const eigen=officeCent(probe.value);
        const ungueltig=probe.value!=="" && eigen===null;
        probe.ariaInvalid=String(ungueltig);
        const werte=[...festeWerte,eigen].map((cent,i)=>officeWenn(cent,i+2,regel));
        formelZeigen("wenn",regelZeile,werte[regelZeile-2].formel);
        werte.forEach((wert,i)=>{
            const {knopf,pruefung}=zeilen[i];
            const blockiert=i===4 && ungueltig;
            ergebnis(knopf,i+2,blockiert ? "—" : wert.ist,i+2===regelZeile);
            pruefung.textContent=blockiert ? "Eingabe prüfen" : !getestet ? "—" :
                wert.passt ? "✓ Passt" : "Soll · "+wert.soll;
            pruefung.dataset.fehler=String(blockiert || (getestet && !wert.passt));
        });
        if (ungueltig) return melden("wenn-status",zahlHinweis,true);
        if (!getestet) return melden("wenn-status","");
        const anzahl=werte.slice(0,4).filter(w=>w.passt).length;
        const grund=wahr.value===falsch.value ? "Beide Zweige liefern dasselbe Ergebnis. Prüfe die Ausgabetexte." :
            !werte[1].passt ? "Genau 500 € erfordern eine Freigabe. Prüfe das Gleichheitszeichen und den zugehörigen Zweig." :
            !werte[0].passt || !werte[2].passt ? "Prüfe die Richtung des Vergleichs und die beiden Ausgabetexte." :
            !werte[3].passt ? "Fange eine leere Zelle vor dem Zahlenvergleich ab." :
            "Die Regel erfasst auch genau 500 € und unterscheidet leere Zellen von null Euro.";
        melden("wenn-status",anzahl+" von 4 festen Tests bestanden. "+grund,anzahl!==4);
    }
    for (const feld of [operator,wahr,falsch,leer]) feld.addEventListener("change",regelAnzeigen);
    probe.addEventListener("input",()=>{regelZeile=6;regelAnzeigen();});
    el("wenn-test").addEventListener("click",()=>{getestet=true;regelAnzeigen();});
    el("wenn-reset").addEventListener("click",()=>{
        for (const feld of [operator,wahr,falsch,leer]) feld.selectedIndex=0;
        probe.value="0";
        regelZeile=3;
        getestet=false;
        regelAnzeigen();
        operator.focus();
    });
    regelAnzeigen();

    // OFF_03 · Der Standort wird erst nach einer Prüfung auf Eindeutigkeit freigegeben.
    const suche=el("inventar-e2"), tipp=el("inventar-tipp"), geloest=new Set();
    const geraete=officeInventar.map(([id,name,ort],i)=>{
        const tr=zeileErstellen("inventar-zeilen",i+2);
        const feld=element(element(tr,"td"),"input");
        feld.id="inventar-a"+(i+2);
        feld.value=id;
        feld.spellcheck=false;
        feld.setAttribute("aria-label","A"+(i+2)+" · Inventar-ID "+name);
        element(tr,"td",name);
        element(tr,"td",ort);
        return {tr,feld};
    });
    function fortschritt() {
        const offen=["kein Treffer","ein Treffer","mehrere Treffer"].filter((_,i)=>!geloest.has(i));
        el("inventar-fortschritt").textContent="Richtig vorhergesagt · "+geloest.size+" von 3 im offenen Tab. "+
            (offen.length ? "Noch offen · "+offen.join(", ") : "Alle drei Trefferarten erkannt.");
    }
    function neu(neueSuche=true) {
        for (const {tr,feld} of geraete) {
            tr.dataset.treffer="false";
            feld.ariaInvalid=null;
        }
        if (neueSuche) tipp.value="";
        suche.ariaInvalid=tipp.ariaInvalid=null;
        el("inventar-anzahl").textContent="F2 · Treffer";
        el("inventar-ausgabe").textContent="G2 · —";
        melden("inventar-status","");
        fortschritt();
    }
    for (const feld of [suche,...geraete.map(g=>g.feld)]) feld.addEventListener("input",()=>neu());
    tipp.addEventListener("change",()=>neu(false));
    el("inventar-proben").querySelectorAll("button").forEach(knopf=>knopf.addEventListener("click",()=>{
        suche.value=knopf.textContent;
        neu();
        tipp.focus();
    }));
    el("inventar-reset").addEventListener("click",()=>{
        geraete.forEach(({feld},i)=>{feld.value=officeInventar[i][0];});
        suche.value=suche.defaultValue;
        geloest.clear();
        neu();
        suche.focus();
    });
    el("uebung-inventarsuche").addEventListener("submit",event=>{
        event.preventDefault();
        neu(false);
        const {treffer,ort,fehler}=officeSuche(suche.value,geraete.map(g=>g.feld.value));
        if (fehler || tipp.value==="") {
            const feld=fehler ? el("inventar-"+fehler) : tipp;
            feld.ariaInvalid="true";
            if (suche.value==="") el("inventar-ausgabe").textContent="G2 · ID eingeben";
            melden("inventar-status",fehler ? "Prüfe "+fehler.toUpperCase()+". Verwende IT- mit einer bis vier Ziffern ohne Leerzeichen." :
                "Wähle zuerst deine Vorhersage.",true);
            feld.focus();
            return;
        }
        const art=Math.min(2,treffer.length);
        const passt=Number(tipp.value)===art;
        if (passt) geloest.add(art);
        for (const nr of treffer) geraete[nr-2].tr.dataset.treffer="true";
        const ausgabe=ort ?? (art===0 ? "Nicht gefunden" : "Mehrfach prüfen");
        el("inventar-anzahl").textContent="F2 · "+treffer.length+" Treffer";
        el("inventar-ausgabe").textContent="G2 · "+ausgabe;
        const info=art===0 ? "Keine Zeile passt. Prüfe Kennung und Suchbereich." :
            art===1 ? "Zeile "+treffer[0]+" ist eindeutig. Der Standort ist "+ort+"." :
            "Die Zeilen "+treffer.join(", ")+" tragen dieselbe ID. Kläre die Zuordnung vor der Ausgabe.";
        melden("inventar-status",(passt ? "Richtig. " : "Prüfe deine Vorhersage. ")+info,!passt);
        fortschritt();
    });
    neu();

    // Auf kleinen Displays bleibt jede Spaltenüberschrift bei ihrem Wert sichtbar.
    for (const tabelle of document.querySelectorAll(".office-blatt")) {
        const titel=tabelle.querySelectorAll("thead th");
        for (const tr of tabelle.querySelectorAll("tbody tr")) {
            tr.querySelectorAll("td").forEach((td,i)=>{td.dataset.kopf=titel[i+1].textContent;});
        }
    }
})();
