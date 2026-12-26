// Je Paket ein direkter Vorgänger oder der freigegebene Auftrag.
function pruefeProjektstruktur(pakete,support) {
    const fehler = (index,feld,text)=>({index,feld,text});
    let summe = 0;
    for (const [i,paket] of pakete.entries()) {
        for (const [feld,titel] of [["ergebnis","Ergebnis"],["rolle","Verantwortung"],["nachweis","Abnahmenachweis"]]) {
            if (!paket[feld].trim()) return fehler(i,feld,"Bitte ergänze das Feld „"+titel+"“.");
        }
        const zeit = paket.aufwand.trim();
        if (!/^\d{1,3}([,.][05])?$/.test(zeit) || Number(zeit.replace(",","."))===0) {
            return fehler(i,"aufwand","Gib 0,5 bis 999,5 Personenstunden in halben oder ganzen Stunden ein.");
        }
        summe += Number(zeit.replace(",","."));
        if (!["auftrag","1","2","3"].includes(paket.vor)) return fehler(i,"vor","Wähle die benötigte Freigabe oder das vorherige Paket.");
    }
    if (!pakete.some(p=>p.vor!=="auftrag")) return fehler(1,"vor","Mindestens ein Paket soll ein Ergebnis aus einem anderen Paket benötigen.");
    for (let i=0;i<pakete.length;i++) {
        const weg = [];
        let k = i;
        while (k>=0) {
            if (weg.includes(k)) {
                const kreis = [...weg.slice(weg.indexOf(k)),k].map(n=>"1."+(n+1)).join(" → ");
                return fehler(k,"vor","Kreis in den Abhängigkeiten · "+kreis+". Diese Pakete warten aufeinander. Löse eine Abhängigkeit.");
            }
            weg.push(k);
            const vor = pakete[k].vor;
            k = vor==="auftrag" ? -1 : Number(vor)-1;
        }
    }
    if (support!=="betrieb") return fehler(null,"support",support ?
        "Die Pilotabnahme beendet den Auftrag. Ordne die wiederkehrende Ticketbearbeitung neu zu." :
        "Ordne noch die tägliche Ticketbearbeitung zu.");
    return {summe};
}

(function projektstrukturEinrichten(){
    const el = id=>document.getElementById(id);
    const form = el("uebung-psp"), modus = el("psp-modus"), support = el("psp-support");
    const info = form.querySelector('[role="status"]'), ausgabe = el("psp-ausgabe");
    const beispiel = [
        {ergebnis:"Freigegebene Feldliste",rolle:"Fachbereich",aufwand:"2",vor:"auftrag",
            nachweis:"Inventarnummer, Raum und Gerätestatus sind vom Helpdesk bestätigt."},
        {ergebnis:"Zehn Testgeräte erfasst",rolle:"Administration",aufwand:"6",vor:"1",
            nachweis:"Jede der zehn Inventarnummern liefert genau einen Treffer."},
        {ergebnis:"Abgenommener Pilot",rolle:"Projektleitung",aufwand:"2",vor:"2",
            nachweis:"Die Suche und ein Raumwechsel sind im Abnahmeprotokoll bestätigt."}
    ];
    function start(muster) {
        return {aktiv:0,support:muster ? "betrieb" : "",pakete:beispiel.map(p=>muster ? {...p} :
            {ergebnis:"",rolle:"",aufwand:"",vor:"",nachweis:""})};
    }
    const staende = {eigen:start(false),beispiel:start(true)};
    const stand = ()=>staende[modus.value];
    function element(ziel,tag,text="") {
        const node = document.createElement(tag);
        node.textContent = text;
        return ziel.appendChild(node);
    }
    function leeren() {
        info.textContent = "";
        el("psp-hinweis").textContent = "";
        ausgabe.hidden = true;
        ausgabe.replaceChildren();
        support.ariaInvalid = null;
        for (const p of ansichten) for (const feld of Object.values(p.felder)) feld.ariaInvalid = null;
    }
    function baum() {
        ansichten.forEach(({knopf,titel,status,editor},i)=>{
            const aktiv = stand().aktiv===i;
            knopf.setAttribute("aria-pressed",String(aktiv));
            editor.hidden = !aktiv;
            const paket = stand().pakete[i];
            titel.textContent = paket.ergebnis.trim() || "Paket "+(i+1);
            status.textContent = Object.values(paket).filter(w=>w.trim()).length+" von 5 Angaben";
        });
    }
    const ansichten = beispiel.map((muster,i)=>{
        const knopf = element(el("psp-baum"),"button");
        knopf.type = "button";
        knopf.id = "psp-paket-"+(i+1);
        element(knopf,"span","1."+(i+1));
        const titel = element(knopf,"strong");
        const status = element(knopf,"span");
        const editor = element(el("psp-editor"),"fieldset");
        editor.id = "psp-editor-"+(i+1);
        knopf.setAttribute("aria-controls",editor.id);
        element(editor,"legend","Arbeitspaket 1."+(i+1));
        const felder = {};
        function feld(id,text,typ="input") {
            const label = element(editor,"label",text);
            const eingabe = element(label,typ);
            eingabe.id = "psp-"+(i+1)+"-"+id;
            label.htmlFor = eingabe.id;
            if (typ!=="select") eingabe.placeholder = "z. B. "+muster[id];
            if (typ==="textarea") eingabe.rows = 3;
            if (id==="aufwand") eingabe.inputMode = "decimal";
            eingabe.addEventListener(typ==="select" ? "change" : "input",()=>{
                stand().pakete[i][id] = eingabe.value;
                leeren();
                baum();
            });
            felder[id] = eingabe;
            return eingabe;
        }
        feld("ergebnis","Ergebnis").maxLength = 70;
        feld("rolle","Verantwortung").maxLength = 60;
        feld("aufwand","Aufwand in Personenstunden");
        const vor = feld("vor","Voraussetzung","select");
        element(vor,"option","Bitte wählen").value = "";
        element(vor,"option","Freigegebener Auftrag").value = "auftrag";
        for (let n=1;n<=beispiel.length;n++) {
            if (n!==i+1) element(vor,"option","Paket 1."+n).value = String(n);
        }
        feld("nachweis","Abnahmenachweis","textarea");
        knopf.addEventListener("click",()=>{stand().aktiv=i;baum();});
        return {knopf,titel,status,editor,felder};
    });
    function laden() {
        ansichten.forEach(({felder},i)=>{
            for (const [name,feld] of Object.entries(felder)) feld.value = stand().pakete[i][name];
        });
        support.value = stand().support;
        leeren();
        baum();
    }
    modus.addEventListener("change",laden);
    support.addEventListener("change",()=>{stand().support=support.value;leeren();});
    form.querySelector(".betrieb-reset").addEventListener("click",()=>{
        staende[modus.value] = start(modus.value==="beispiel");
        laden();
        ansichten[0].felder.ergebnis.focus();
    });
    form.addEventListener("submit",event=>{
        event.preventDefault();
        leeren();
        const {pakete} = stand();
        const check = pruefeProjektstruktur(pakete,support.value);
        info.dataset.fehler = String(Boolean(check.feld));
        if (check.feld) {
            const i = check.index;
            const feld = i===null ? support : ansichten[i].felder[check.feld];
            if (i!==null) {stand().aktiv=i;baum();}
            feld.ariaInvalid = "true";
            info.textContent = (i===null ? "" : "Paket 1."+(i+1)+" · ")+check.text;
            if (i!==null) {
                feld.parentElement.appendChild(el("psp-hinweis"));
                el("psp-hinweis").textContent = check.text;
            }
            feld.focus();
            return;
        }
        info.textContent = "Struktur vollständig · "+check.summe.toLocaleString("de-DE")+" Personenstunden insgesamt. Prüfe nun die Nachweise anhand der Musterlösung.";
        pakete.forEach((p,i)=>{
            const zeile = element(ausgabe,"div");
            element(zeile,"strong","1."+(i+1)+" · "+p.ergebnis);
            element(zeile,"span",p.rolle+" · "+p.aufwand+" Personenstunden");
            element(zeile,"span","Voraussetzung · "+(p.vor==="auftrag" ? "Freigegebener Auftrag" : "Paket 1."+p.vor));
            element(zeile,"span","Nachweis · "+p.nachweis);
        });
        ausgabe.hidden = false;
    });
    laden();
})();
