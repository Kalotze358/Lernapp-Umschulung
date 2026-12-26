// Zwei Netze mit parallelen Zweigen. Die Reihenfolge der Knoten folgt den Abhängigkeiten.
// Spalte und Spur bestimmen ausschließlich die Anordnung der Zeichnung.
const projektNetze = {
    einstieg:{
        einheit:"h", start:"C",
        knoten:[
            ["A","Freigabe vorbereiten",2,[],0,1],
            ["B","Testsystem einrichten",4,["A"],1,0],
            ["C","Daten vorbereiten",3,["A"],1,2],
            ["D","Gemeinsam testen",1,["B","C"],2,1]
        ],
        faelle:[
            ["Grundplan",{}],["C um 1 h länger",{C:4}],["C um 2 h länger",{C:5}]
        ]
    },
    unterricht:{
        einheit:"ZE", start:"B",
        knoten:[
            ["A","Projektstart vorbereiten",2,[],0,1],
            ["B","Testsystem einrichten",4,["A"],1,0],
            ["C","Daten vorbereiten",3,["A"],1,2],
            ["D","Rollen einrichten",2,["B"],2,0],
            ["E","Daten bereinigen",5,["C"],2,2],
            ["F","Gemeinsam testen",3,["D","E"],3,1],
            ["G","System übergeben",1,["F"],4,1]
        ],
        faelle:[
            ["Grundplan",{}],["A6 · B dauert 5 ZE",{B:5}],["A6 · D dauert 5 ZE",{D:5}],
            ["A7 · B und D je +2 ZE",{B:6,D:4}],["A8 · E dauert 3 ZE",{E:3}],["A8 · E dauert 2 ZE",{E:2}]
        ]
    }
};

function projektNetzRechnen(name,aenderungen={}) {
    if (!Object.hasOwn(projektNetze,name)) throw new RangeError("Netzplan fehlt");
    const plan = projektNetze[name];
    const werte = {};
    for (const [id,titel,grund,vor,spalte,spur] of plan.knoten) {
        const dauer = aenderungen[id] ?? grund;
        if (!Number.isInteger(dauer) || dauer<1 || dauer>24) throw new RangeError("Ungültige Vorgangsdauer");
        const faz = vor.length ? Math.max(...vor.map(v=>werte[v].fez)) : 0;
        werte[id] = {id,titel,grund,dauer,vor,nach:[],spalte,spur,faz,fez:faz+dauer};
        for (const v of vor) werte[v].nach.push(id);
    }
    const knoten = Object.values(werte);
    const ende = Math.max(...knoten.map(k=>k.fez));
    for (const k of [...knoten].reverse()) {
        k.sez = k.nach.length ? Math.min(...k.nach.map(n=>werte[n].saz)) : ende;
        k.saz = k.sez - k.dauer;
        k.gp = k.saz - k.faz;
        k.fp = (k.nach.length ? Math.min(...k.nach.map(n=>werte[n].faz)) : ende) - k.fez;
    }
    // Ein Weg ist nur kritisch, wenn seine gesamte Länge das Projektende bestimmt.
    function ab(k,weg,summe) {
        const ids = [...weg,k.id], dauer = summe + k.dauer;
        if (!k.nach.length) return [{ids,dauer,kritisch:dauer===ende}];
        return k.nach.flatMap(n=>ab(werte[n],ids,dauer));
    }
    const wege = knoten.filter(k=>!k.vor.length).flatMap(k=>ab(k,[],0));
    return {werte,knoten,wege,ende};
}

(function netzplanEinrichten(){
    const el = id=>document.getElementById(id);
    const plan = el("np-plan"), fall = el("np-fall"), netz = el("np-netz"), test = el("np-test");
    const info = test.querySelector('[role="status"]');
    const bezeichnungen = {
        faz:"Frühester Anfang",fez:"Frühestes Ende",saz:"Spätester Anfang",
        sez:"Spätestes Ende",gp:"Gesamtpuffer",fp:"Freier Puffer",ende:"Projektende"
    };
    const kanten = document.createElement("div");
    const knoepfe = new Map(), entwuerfe = new Map();
    const felder = {};
    let aktiv, grundplan, aktuell, aenderungen, vorlage, selbst = false;
    function element(ziel,tag,text="") {
        const node = document.createElement(tag);
        node.textContent = text;
        return ziel.appendChild(node);
    }

    // Die Zeichnung verwendet dieselben Vorgänger wie die Rechnung. Auf schmalen
    // Bildschirmen wird die Zeitachse von links nach rechts auf oben nach unten gedreht.
    function svg(ziel,tag,attribute) {
        const node = document.createElementNS("http://www.w3.org/2000/svg",tag);
        for (const [key,wert] of Object.entries(attribute)) node.setAttribute(key,wert);
        return ziel.appendChild(node);
    }
    function zeichnen(spalten,hoch) {
        const breite = spalten*100;
        const bild = svg(kanten,"svg",{
            "aria-hidden":"true","class":hoch ? "np-hoch" : "np-breit",
            viewBox:hoch ? "0 0 200 "+breite : "0 0 "+breite+" 200",preserveAspectRatio:"none"
        });
        const gruppe = hoch ? svg(bild,"g",{transform:"matrix(0 1 1 0 0 0)"}) : bild;
        for (const k of aktuell.knoten) {
            for (const id of k.vor) {
                const v = aktuell.werte[id];
                // Eigene Anschlüsse verhindern, dass sich kritische und freie Pfeile überdecken.
                const x = 100*v.spalte+85, y = 50+50*v.spur+(v.nach.length>1 ? 11*(k.spur-1) : 0);
                const z = 100*k.spalte+15, w = 50+50*k.spur+(k.vor.length>1 ? 11*(v.spur-1) : 0);
                const kritisch = !selbst && v.gp===0 && k.gp===0 && v.fez===k.faz;
                const pfeil = svg(gruppe,"g",{"data-kritisch":String(kritisch)});
                svg(pfeil,"path",{d:"M"+x+" "+y+" H"+(x+5)+" L"+(z-10)+" "+w+" H"+(z-5),
                    stroke:"currentColor","stroke-width":kritisch ? 3 : 2,"vector-effect":"non-scaling-stroke",fill:"none"});
                svg(pfeil,"path",{d:"M"+z+" "+w+" l-7 -5 v10 Z",fill:"currentColor"});
            }
        }
    }
    function knotenErstellen() {
        netz.replaceChildren(kanten);
        knoepfe.clear();
        const spalten = aktuell.knoten.at(-1).spalte+1;
        netz.setAttribute("style","--np-spalten:"+spalten);
        for (const k of aktuell.knoten) {
            const knopf = element(netz,"button");
            knopf.type = "button";
            knopf.id = "np-knoten-"+k.id;
            knopf.setAttribute("style","--np-x:"+((k.spalte+.5)*100/spalten)+"%;--np-y:"+(25+k.spur*25)+"%");
            element(knopf,"strong",k.id);
            const dauer = element(knopf,"span"), puffer = element(knopf,"span");
            knoepfe.set(k.id,{knopf,dauer,puffer});
            knopf.addEventListener("click",()=>{
                aktiv=k.id;
                anzeigen();
            });
        }
    }
    function netzAnzeigen() {
        kanten.replaceChildren();
        const spalten = aktuell.knoten.at(-1).spalte+1;
        zeichnen(spalten,false);
        zeichnen(spalten,true);
        for (const k of aktuell.knoten) {
            const {knopf,dauer,puffer} = knoepfe.get(k.id);
            knopf.setAttribute("aria-pressed",String(k.id===aktiv));
            knopf.dataset.kritisch = String(!selbst && k.gp===0);
            dauer.textContent = k.dauer+" "+vorlage.einheit;
            puffer.textContent = selbst ? "" : k.gp===0 ? "Kritisch" : "GP "+k.gp;
            knopf.setAttribute("aria-label",k.id+" · "+k.titel+" · "+dauer.textContent+" "+puffer.textContent+
                (k.vor.length ? " · nach "+k.vor.join(" und ") : " · Start"));
        }
    }

    function rechenweg(k) {
        const einheit = vorlage.einheit;
        const diff = aktuell.ende-grundplan.ende;
        const vergleich = diff===0 ? "Ende wie im Grundplan" : Math.abs(diff)+" "+einheit+(diff>0 ? " später" : " früher");
        const kritisch = aktuell.wege.filter(w=>w.kritisch);
        const fazit = el("np-fazit");
        fazit.replaceChildren();
        element(fazit,"strong","Projektdauer · "+aktuell.ende+" "+einheit);
        element(fazit,"span",vergleich+(kritisch.length>1 ? " · zwei kritische Wege" : ""));
        const wege = el("np-wege");
        wege.replaceChildren();
        for (const weg of aktuell.wege) {
            const zeile = element(wege,"div");
            zeile.dataset.kritisch = String(weg.kritisch);
            element(zeile,"strong",weg.ids.join(" → ")+(weg.kritisch ? " · kritisch" : ""));
            element(zeile,"span",weg.ids.map(id=>aktuell.werte[id].dauer).join(" + ")+" = "+weg.dauer+" "+einheit);
        }
        function grenze(ids,wert,regel) {
            if (!ids.length) return "Ende "+aktuell.ende;
            const werte = ids.map(id=>aktuell.werte[id][wert]);
            return ids.length===1 ? wert.toUpperCase()+" "+ids[0]+" ("+werte[0]+")" : regel+"("+werte.join(", ")+")";
        }
        const formeln = {
            faz:k.vor.length ? grenze(k.vor,"fez","max") : "Start bei 0",
            fez:k.faz+" + "+k.dauer,
            saz:k.sez+" − "+k.dauer,
            sez:grenze(k.nach,"saz","min"),
            gp:k.saz+" − "+k.faz,
            fp:grenze(k.nach,"faz","min")+" − "+k.fez
        };
        el("np-rechenweg").textContent = "Rechenweg für "+k.id+" in "+einheit;
        const zeiten = el("np-zeiten");
        zeiten.replaceChildren();
        for (const id of ["faz","fez","sez","saz","gp","fp"]) {
            const feld = element(zeiten,"div");
            element(feld,"span",bezeichnungen[id]);
            element(feld,"strong",id.toUpperCase()+" = "+k[id]);
            element(feld,"span",formeln[id]);
        }
        const tipp = k.id==="C" && plan.value==="einstieg" && k.dauer===5 &&
            aktuell.werte.A.dauer===2 && aktuell.werte.B.dauer===4 && aktuell.werte.D.dauer===1 ?
            "C dauert 2 h länger. Die erste Stunde verbraucht den ursprünglichen Puffer. Die zweite Stunde verschiebt das Projektende von 7 auf 8 h." :
            k.gp===0 ? "Dieser Vorgang ist kritisch. Eine Verlängerung verzögert das Projekt, wenn alle anderen Dauern gleich bleiben." :
            k.gp>k.fp ? "Jede Verzögerung von "+k.id+" verschiebt den frühesten Start von "+k.nach[0]+". Der Zweig hat insgesamt "+k.gp+" "+einheit+" Spielraum bis zum Projektende. Beide Vorgänge teilen sich diese Reserve." :
            "Der Vorgang kann sich um "+k.fp+" "+einheit+" verschieben, ohne einen Nachfolger oder das Projektende zu verschieben.";
        el("np-puffer").textContent = tipp;
    }

    function rueckmeldungLeeren() {
        info.textContent = "";
        for (const feld of Object.values(felder)) feld.ariaInvalid = null;
    }
    for (const [id,titel] of Object.entries(bezeichnungen)) {
        const label = element(el("np-felder"),"label",id==="ende" ? titel : id.toUpperCase()+" · "+titel);
        const feld = element(label,"input");
        feld.id = "np-"+id;
        label.htmlFor = feld.id;
        feld.inputMode = "numeric";
        feld.addEventListener("input",()=>{
            if (!entwuerfe.has(aktiv)) entwuerfe.set(aktiv,{});
            entwuerfe.get(aktiv)[id] = feld.value;
            rueckmeldungLeeren();
        });
        felder[id] = feld;
    }
    test.addEventListener("submit",event=>{
        event.preventDefault();
        if (!selbst) return;
        const k = aktuell.werte[aktiv];
        let richtig = 0, ersterFehler;
        for (const [id,feld] of Object.entries(felder)) {
            const soll = id==="ende" ? aktuell.ende : k[id];
            const wert = feld.value.trim();
            const stimmt = /^\d{1,3}$/.test(wert) && Number(wert)===soll;
            feld.ariaInvalid = String(!stimmt);
            if (stimmt) richtig++;
            else if (!ersterFehler) ersterFehler = feld;
        }
        info.dataset.fehler = String(Boolean(ersterFehler));
        info.textContent = richtig+" von 7 Werten richtig. "+(ersterFehler ?
            "Prüfe die markierten Felder oder zeige den Rechenweg an." :
            (k.gp===0 ? aktiv+" ist kritisch." : aktiv+" hat "+k.gp+" "+vorlage.einheit+" Gesamtpuffer."));
        if (ersterFehler) ersterFehler.focus();
    });
    function anzeigen() {
        netzAnzeigen();
        const k = aktuell.werte[aktiv];
        el("np-aktiv").textContent = aktiv+" · "+k.titel;
        el("np-vorgaenger").textContent = (k.vor.length ? "Nach "+k.vor.join(" und ") : "Startvorgang")+
            " · ursprünglich "+k.grund+" "+vorlage.einheit;
        el("np-minus").disabled = k.dauer===1;
        el("np-plus").disabled = k.dauer===24;
        el("np-dauer").textContent = k.dauer+" "+vorlage.einheit;
        el("np-erkunden").setAttribute("aria-pressed",String(!selbst));
        el("np-rechnen").setAttribute("aria-pressed",String(selbst));
        el("np-hilfe").textContent = (vorlage.einheit==="ZE" ? "ZE steht für Zeiteinheiten. " : "")+
            "Wähle einen Vorgang und ändere seine Dauer mit − oder + (1 bis 24 "+vorlage.einheit+"). "+
            (selbst ? "Berechne die Werte unten selbst." : "Die markierten Wege bestimmen das Projektende.");
        el("np-auswertung").hidden = selbst;
        test.hidden = !selbst;
        if (selbst) {
            el("np-auftrag").textContent = "Deine Rechnung für "+aktiv+" in "+vorlage.einheit;
            for (const [id,feld] of Object.entries(felder)) feld.value = entwuerfe.get(aktiv)?.[id] ?? "";
            rueckmeldungLeeren();
        } else rechenweg(k);
    }
    function rechnen() {
        aktuell = projektNetzRechnen(plan.value,aenderungen);
        entwuerfe.clear();
        anzeigen();
    }
    function laden() {
        vorlage = projektNetze[plan.value];
        grundplan = projektNetzRechnen(plan.value);
        aktuell = grundplan;
        aktiv = vorlage.start;
        fall.replaceChildren();
        vorlage.faelle.forEach(([titel],i)=>{element(fall,"option",titel).value=String(i);});
        const manuell = element(fall,"option","Eigene Dauern");
        manuell.disabled = true;
        manuell.value = "eigen";
        fall.value = "0";
        aenderungen = {};
        knotenErstellen();
        entwuerfe.clear();
        anzeigen();
    }
    function veraendern(delta) {
        const dauer = aktuell.werte[aktiv].dauer+delta;
        if (dauer<1 || dauer>24) return;
        aenderungen[aktiv] = dauer;
        fall.value = "eigen";
        rechnen();
    }
    plan.addEventListener("change",laden);
    fall.addEventListener("change",()=>{
        const werte = vorlage.faelle[Number(fall.value)][1];
        aenderungen = {...werte};
        aktiv = Object.keys(werte)[0] ?? vorlage.start;
        rechnen();
    });
    el("np-reset").addEventListener("click",laden);
    el("np-plus").addEventListener("click",()=>veraendern(1));
    el("np-minus").addEventListener("click",()=>veraendern(-1));
    el("np-rechnen").addEventListener("click",()=>{selbst=true;anzeigen();});
    el("np-erkunden").addEventListener("click",()=>{selbst=false;anzeigen();});
    el("np-loesung").addEventListener("click",()=>{
        selbst=false;
        anzeigen();
        el("np-rechenweg").tabIndex = -1;
        el("np-rechenweg").focus();
    });
    laden();
})();
