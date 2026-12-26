// Die Eingabeschritte sind eine Übungshilfe. Die Zeitbilanz rechnet in Viertelstunden.
const projektPhasen = [
    ["analyse","Analyse"],["auswahl","Auswahl und Planung"],["umsetzung","Umsetzung"],
    ["tests","Tests"],["uebergabe","Übergabe"],["doku","Dokumentation"]
];

function projektZeitplan(eingaben) {
    const viertel = projektPhasen.map(([id])=>{
        const text = String(eingaben[id] ?? "").trim();
        if (!/^\d{1,2}([,.](00?|25|50?|75))?$/.test(text)) return null;
        const wert = Number(text.replace(",","."))*4;
        return wert>0 ? wert : null;
    });
    const falsch = viertel.indexOf(null);
    if (falsch!==-1) return {fehler:projektPhasen[falsch][0],titel:projektPhasen[falsch][1]};
    const summe = viertel.reduce((a,b)=>a+b,0)/4;
    return {summe,rest:40-summe,stunden:viertel.map(n=>n/4)};
}

function projektKosten(monate,rollen,wahl) {
    if (![12,20,24].includes(monate)) throw new RangeError("Unbekannter Vergleichszeitraum");
    const A = 600+20*monate, B = 300+35*monate;
    const guenstiger = A===B ? null : A<B ? "A" : "B";
    const geeignet = wahl==="A" || (wahl==="B" && rollen);
    return {A,B,guenstiger,differenz:Math.abs(A-B),geeignet};
}

(function projektantragEinrichten() {
    const el = id=>document.getElementById(id);
    const form = el("uebung-antrag"), modus = el("antrag-modus");
    const melden = (ziel,text,fehler=false)=>{
        ziel.textContent=text;
        ziel.dataset.fehler=String(fehler);
    };
    const zahl = n=>n.toLocaleString("de-DE");
    const abschnitte = ["auftrag","varianten","zeiten","protokoll"];
    const knoepfe = form.querySelectorAll("#antrag-navigation button");
    const zeilen = [
        ["ist","Ausgangslage","Welche Schwierigkeit hat die Schule?"],
        ["ziel","Prüfbares Projektziel","Was muss nach der Einführung möglich sein?"],
        ["eigenanteil","Meine Aufgaben und Entscheidungen","Was planst, entscheidest und prüfst du selbst?"],
        ["grenze","Fremdleistungen und Abgrenzung","Wer liefert was? Was gehört nicht mehr zum Piloten?"],
        ["grund","Begründung mit Kosten und Muss-Kriterium","Welche Alternative kommt infrage? Welche Kosten fehlen?"],
        ["ablauf","Durchführung und Übergabe","Was setzt du in welcher Reihenfolge um? Wer übernimmt den Betrieb?"],
        ["soll","Test und Soll-Ergebnis","Welche Aktion muss für welche Rolle erlaubt oder gesperrt sein?"],
        ["befund","Erster Befund und Abweichung","Halte das erste Ist-Ergebnis als eigenen Beleg fest."],
        ["nachtest","Korrektur, Nachtest und Abnahme","Was wurde geändert und mit welchem Ergebnis erneut geprüft?"]
    ];
    const gemeinsam = {monate:"24",rollen:"ja",abschnitt:0};
    const staende = {
        eigen:{...gemeinsam,wahl:"",analyse:"5",auswahl:"7",umsetzung:"12",tests:"6",uebergabe:"2",doku:"8"},
        beispiel:{
            ...gemeinsam,wahl:"A",analyse:"4",auswahl:"5",umsetzung:"15",tests:"5",uebergabe:"2",doku:"9",
            ist:"Mehrere Gerätelisten enthalten widersprüchliche Raumangaben.",
            ziel:"Zehn Geräte sind eindeutig auffindbar. Nur der Helpdesk darf Räume ändern.",
            eigenanteil:"Ich vergleiche die Varianten, plane die Gruppenrechte, richte den Piloten ein und teste beide Rollen.",
            grenze:"Der Betrieb stellt die Umgebung bereit. Der Fachbereich bestätigt die Rollen. Rollout und laufender Support sind ausgeschlossen.",
            grund:"Beide Varianten trennen die Rollen. A kostet in 24 Monaten 1.080 € und spart 60 € gegenüber B. Der höhere Einstiegspreis ist finanzierbar. Der interne Wartungsaufwand ist noch zu prüfen.",
            ablauf:"Nach der Rollenfreigabe richte ich A ein, übernehme die zehn Datensätze und prüfe Suche und Raumwechsel. Ich übergebe die Anleitung und die Testbelege an den Betrieb.",
            soll:"Test T1 · Der Helpdesk darf den Raum ändern. Ein Lesekonto muss abgewiesen werden.",
            befund:"T1 · Beide Konten konnten schreiben. Das Lesekonto war zusätzlich Mitglied der Bearbeitungsgruppe.",
            nachtest:"Nach Freigabe wurde die zusätzliche Mitgliedschaft entfernt. T2 · Das Lesekonto kann lesen, die Änderung wird abgewiesen. Der Helpdesk kann weiter ändern. Der Fachbereich bestätigt das Ergebnis im Abnahmeprotokoll."
        }
    };
    const stand = ()=>staende[modus.value];
    const auswahl = s=>[s.monate,s.rollen,s.wahl].join("/");
    staende.beispiel.bezug=auswahl(staende.beispiel);
    const hinweis = s=>s.grund?.trim() && s.bezug!==auswahl(s) ?
        " Die Auswahl hat sich geändert. Prüfe, ob deine Begründung und die Durchführung noch passen." : "";
    const felder = new Map();
    function element(ziel,tag,text="") {
        const node = document.createElement(tag);
        node.textContent=text;
        return ziel.appendChild(node);
    }
    function registrieren(id,abschnitt,feld,ereignis) {
        felder.set(id,{feld,abschnitt});
        feld.addEventListener(ereignis,()=>{
            stand()[id]=feld.value;
            if (id==="grund") stand().bezug=auswahl(stand());
            aktualisieren();
        });
    }
    for (const [id,titel,hilfe] of zeilen) {
        const teil = id==="grund" ? 1 : ["soll","befund","nachtest"].includes(id) ? 3 : 0;
        const box = el(["auftrag-felder","auswahl-felder",null,"nachweis-felder"][teil]);
        const label = element(box,"label",titel);
        const feld = element(box,"textarea");
        label.htmlFor = feld.id = "antrag-"+id;
        feld.placeholder = hilfe;
        feld.rows=2;
        registrieren(id,teil,feld,"input");
    }
    for (const id of ["monate","rollen","wahl"]) registrieren(id,1,el("antrag-"+id),"change");
    for (const [id,titel] of projektPhasen) {
        const label = element(el("zeit-felder"),"label",titel+" in h");
        const feld = element(label,"input");
        label.htmlFor = feld.id = "zeit-"+id;
        feld.inputMode="decimal";
        registrieren(id,2,feld,"input");
    }

    function wechsel(index) {
        stand().abschnitt=index;
        knoepfe.forEach((knopf,i)=>{
            knopf.setAttribute("aria-pressed",String(index===i));
            el("antrag-"+abschnitte[i]).hidden = index!==i;
        });
        el("antrag-weiter").hidden = index===abschnitte.length-1;
        if (index<abschnitte.length-1) el("antrag-weiter").textContent=["Weiter zur Auswahl","Weiter zum Zeitplan","Weiter zum Nachweis"][index]+" →";
    }
    knoepfe.forEach((knopf,i)=>knopf.addEventListener("click",()=>wechsel(i)));
    el("antrag-weiter").addEventListener("click",()=>{
        wechsel(stand().abschnitt+1);
        knoepfe[stand().abschnitt].focus();
    });

    function zeittext(zeit) {
        if (zeit.fehler) return zeit.titel+" · Gib eine positive Stundenzahl in Viertelstunden ein.";
        const rest = zeit.rest===0 ? "Keine Zeitreserve." : zeit.rest<0 ?
            zahl(-zeit.rest)+" h zu viel. Passe den Projektumfang an." : zahl(zeit.rest)+" h bleiben verfügbar.";
        return zahl(zeit.summe)+" von 40 h einschließlich Dokumentation. "+rest;
    }
    function zeitAnzeigen(zeit) {
        const balken=el("zeit-balken"), legende=el("zeit-legende");
        balken.replaceChildren();
        legende.replaceChildren();
        balken.hidden=Boolean(zeit.fehler);
        melden(el("antrag-bilanz"),zeittext(zeit),Boolean(zeit.fehler) || zeit.rest<0);
        if (zeit.fehler) return;
        const doku=zeit.stunden.at(-1);
        for (const [titel,stunden] of [["Projekt ohne Doku",zeit.summe-doku],["Dokumentation",doku]]) {
            const teil=element(balken,"span");
            teil.style.width = 100*stunden/Math.max(zeit.summe,40)+"%";
            element(legende,"span",titel+" · "+zahl(stunden)+" h");
        }
    }
    function kostenAnzeigen(kosten) {
        const s=stand(), box=el("antrag-kosten");
        box.replaceChildren();
        for (const [id,name,preis] of [["A","Lokaler Betrieb","600"],["B","Gehosteter Dienst","300"]]) {
            const kasten=element(box,"div");
            const passend=id==="A" || s.rollen==="ja";
            element(kasten,"span",id+" · "+name);
            element(kasten,"strong",zahl(kosten[id])+" €");
            element(kasten,"span",preis+" € + "+s.monate+" × "+(id==="A" ? 20 : 35)+" €");
            element(kasten,"span",passend ? "Rollentest bestanden" : "Rollentest nicht bestanden").dataset.fehler=String(!passend);
        }
        el("antrag-vergleich").textContent = (kosten.guenstiger ?
            kosten.guenstiger+" kostet "+kosten.differenz+" € weniger." : "Beide Varianten kosten gleich viel.")+
            (s.rollen==="nein" ? " B scheidet wegen des fehlenden Rollennachweises aus." : " Beide erfüllen das Muss-Kriterium.");
        const text = !s.wahl ? "" : !kosten.geeignet ? "B erfüllt die geforderte Rollentrennung nicht. Prüfe deine Wahl." :
            s.rollen==="nein" ? "A erfüllt die Rollenanforderung. Erkläre, weshalb der Preis allein die Entscheidung nicht bestimmt." :
            kosten.guenstiger && kosten.guenstiger!==s.wahl ? "Begründe, welcher Vorteil die Mehrkosten rechtfertigt." :
            "Die Wahl passt zum Rollentest. Begründe die Entscheidung anhand des betrachteten Zeitraums.";
        melden(el("antrag-entscheidung"),text+hinweis(s),Boolean(s.wahl && !kosten.geeignet));
    }
    function vergleich() {
        const s=stand();
        return projektKosten(Number(s.monate),s.rollen==="ja",s.wahl);
    }
    function bericht(box) {
        const s=stand(), kosten=vergleich();
        box.replaceChildren();
        element(box,"h4",modus.value==="eigen" ? "Mein Entwurf" : "Bearbeitetes Beispiel");
        function punkt(titel,text) {
            const zeile=element(box,"div");
            element(zeile,"b",titel);
            element(zeile,"span",text?.trim() || "Noch offen");
        }
        for (const [id,titel] of zeilen) {
            if (id==="grund") {
                punkt("Vergleich über "+s.monate+" Monate","A · "+zahl(kosten.A)+" €, B · "+zahl(kosten.B)+" €. "+
                    (s.rollen==="ja" ? "Beide bestehen den Rollentest." : "B besteht den Rollentest nicht."));
                punkt("Auswahl",(s.wahl ? s.wahl+(kosten.geeignet ? "" : " · Muss-Kriterium verfehlt") : "Noch offen")+hinweis(s));
            }
            if (id==="soll") {
                punkt("Geplante Zeit",projektPhasen.map(([key,name])=>name+" · "+(s[key] || "–")+" h").join("\n")+
                    "\n"+zeittext(projektZeitplan(s)));
                element(box,"h4","Testprotokoll zum Übungsfall");
            }
            punkt(titel,s[id]);
        }
    }
    const berichte = ["antrag-bericht","vortrag-bericht","fall-entwurf"].map(el);
    for (const box of berichte) box.parentElement.addEventListener("toggle",()=>{
        if (box.parentElement.open) bericht(box);
    });
    function aktualisieren() {
        for (const {feld} of felder.values()) feld.ariaInvalid=null;
        el("antrag-status").textContent="";
        zeitAnzeigen(projektZeitplan(stand()));
        kostenAnzeigen(vergleich());
        for (const box of berichte) if (box.parentElement.open) bericht(box);
    }
    function laden() {
        for (const [id,{feld}] of felder) feld.value=stand()[id] ?? "";
        wechsel(stand().abschnitt);
        aktualisieren();
    }
    modus.addEventListener("change",laden);
    form.addEventListener("submit",event=>{
        event.preventDefault();
        const s=stand(), zeit=projektZeitplan(s);
        const fehler = new Map();
        if (!s.wahl || !vergleich().geeignet) fehler.set("wahl",s.wahl ?
            "Die gehostete Lösung besteht den erforderlichen Rollentest nicht." : "Wähle eine Variante.");
        for (const [id,titel] of zeilen) {
            if (!s[id]?.trim()) fehler.set(id,"Ergänze „"+titel+"“.");
        }
        if (zeit.fehler) fehler.set(zeit.fehler,zeittext(zeit));
        else if (zeit.rest<0) fehler.set("budget",zeittext(zeit));
        const ziel=el("antrag-status");
        if (!fehler.size) {
            melden(ziel,"Alle Angaben vorhanden. "+zeittext(zeit)+hinweis(s)+" Vergleiche die Aussagekraft deiner Nachweise mit der Musterlösung.");
            return;
        }
        const zielFeld=id=>id==="budget" ? {abschnitt:2,feld:el("antrag-bilanz")} : felder.get(id);
        const liste=[...fehler.keys()].sort((a,b)=>zielFeld(a).abschnitt-zielFeld(b).abschnitt);
        for (const id of liste) if (felder.has(id)) felder.get(id).feld.ariaInvalid="true";
        const erstes=zielFeld(liste[0]);
        wechsel(erstes.abschnitt);
        const meldung=erstes.abschnitt===2 ? "Prüfe die Zeitplanung." : fehler.get(liste[0]);
        melden(ziel,meldung+(liste.length>1 ? " Weitere Angaben sind noch offen." : ""),true);
        erstes.feld.focus();
    });
    laden();
})();
