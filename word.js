// Die Formate und Umbrüche bilden gezielt die beiden Unterrichtsaufgaben ab.
const wordAbschnitte=["Zweck","Bedienung","Hilfe"];
function wordGliederung(teile,abstand) {
    const navigation=[], fehler=[];
    teile.forEach(({format,text},i)=>{
        if (format==="h1" || format==="h2") navigation.push({index:i,ebene:format==="h1" ? 1 : 2});
        if (format!=="h1") fehler.push({index:i,feld:"format",tipp:format==="fett" ?
            "Der Titel ist nur direkt formatiert. Weise ihm „Überschrift 1“ zu." :
            "Der Titel ist untergeordnet. Wähle für den gleichrangigen Abschnitt „Überschrift 1“."});
        if (!text.trim()) fehler.push({index:i,feld:"text",tipp:"Schreibe einen kurzen Absatz."});
        else if (/\n\s*\n/.test(text)) fehler.push({index:i,feld:"text",tipp:"Entferne die Leerzeile im Text und nutze den Absatzabstand."});
    });
    if (abstand==="leer") fehler.push({feld:"abstand",tipp:"Ersetze die Leerabsätze durch einen festen Abstand in Punkt."});
    return {navigation,fehler};
}

const wordSpalten=["Geräte-ID","Typ","Standort","Zuständigkeit","Status"];
// Fiktiver, bereinigter Bestand aus der Excel-Übung mit weiteren Schulgeräten.
const wordBestand=[
    ["IT-0012","Notebook","Raum 101","Helpdesk","Aktiv"],
    ["IT-12","Dock","Raum 102","Helpdesk","Aktiv"],
    ["IT-18","Monitor","Raum 103","Helpdesk","Aktiv"],
    ["IT-19","Tablet","Raum 101","Medienteam","Reserve"],
    ["IT-20","Beamer","Raum 102","Medienteam","Wartung"],
    ["IT-21","Notebook","Raum 102","Helpdesk","Aktiv"],
    ["IT-23","Access Point","Flur EG","Netzteam","Aktiv"],
    ["IT-24","Switch","Verteiler EG","Netzteam","Aktiv"],
    ["IT-25","Monitor","Raum 104","Helpdesk","Reserve"],
    ["IT-26","Notebook","Raum 104","Helpdesk","Aktiv"],
    ["IT-27","Drucker","Lehrerzimmer","Helpdesk","Wartung"],
    ["IT-28","Tablet","Raum 105","Medienteam","Aktiv"],
    ["IT-29","Beamer","Raum 105","Medienteam","Aktiv"],
    ["IT-30","PC","Sekretariat","Helpdesk","Aktiv"],
    ["IT-17","Switch","Serverraum","Netzteam","Aktiv"],
    ["IT-22","Drucker","Raum 101","Helpdesk","Aktiv"],
    ["IT-31","Access Point","Flur OG","Netzteam","Aktiv"],
    ["IT-32","Notebook","Bibliothek","Helpdesk","Reserve"],
    ["IT-33","Scanner","Bibliothek","Helpdesk","Aktiv"],
    ["IT-34","Server","Serverraum","Netzteam","Aktiv"]
];

function wordSeiten(wahl) {
    const spalten=wordSpalten.map((_,i)=>i).filter(i=>wahl.spalten[i]);
    const fehlt=wordSpalten.filter((_,i)=>!wahl.spalten[i]);
    const wiederholt=wahl.kopf && wahl.umbruch==="auto";
    const proportional=wahl.hoehe*16===wahl.breite*9;
    const fehler=[];
    if (fehlt.length) fehler.push("Ergänze "+fehlt.map(name=>"„"+name+"“").join(", ")+".");
    if (!wahl.kopf) fehler.push("Aktiviere die Wiederholung der Tabellenüberschrift.");
    if (wahl.umbruch!=="auto") fehler.push("Der manuelle Umbruch unterbricht die Wiederholung. Wähle den automatischen Seitenwechsel.");
    if (!proportional) fehler.push("Die Skizze ist verzerrt. Berechne die Höhe mit Breite × 9 ÷ 16.");
    if (!wahl.titel.trim()) fehler.push("Gib der Abbildung eine Bildunterschrift.");
    if (!wahl.alt.trim()) fehler.push("Beschreibe die Verbindung im Alternativtext.");
    else if (wahl.alt.trim().toLowerCase()===wahl.titel.trim().toLowerCase()) fehler.push("Ergänze im Alternativtext die Verbindung der Geräte, statt die Bildunterschrift zu wiederholen.");
    return {spalten,wiederholt,proportional,fehler};
}

const wordUebergabeLesen=(function wordEinrichten() {
    const el=id=>document.getElementById(id);
    function element(ziel,tag,text="",klasse="") {
        const node=document.createElement(tag);
        node.textContent=text;
        if (klasse) node.classList.add(klasse);
        return ziel.appendChild(node);
    }
    function melden(ziel,text,fehler=false) {
        ziel.dataset.fehler=String(fehler);
        ziel.textContent=text;
    }
    function markieren(tasten,aktiv) {
        tasten.forEach((taste,i)=>taste.setAttribute("aria-pressed",String(i===aktiv)));
    }

    // OFF_04 · Eigener Entwurf und Beispiel bleiben bis zum Neuladen getrennt.
    const staende={
        eigen:{
            index:0,stil:"linie",abstand:"leer",
            teile:["h1","fett","h2"].map(format=>({format,text:""}))
        },
        beispiel:{
            index:0,stil:"linie",abstand:"12",
            teile:[
                "Das Notebook IT-0012 steht für den Unterricht in Raum 101 bereit.",
                "Melde dich mit deinem Schulkonto an. Wähle für Ausdrucke den Drucker IT-22 und melde dich nach der Arbeit ab.",
                "Melde eine Störung mit Geräte-ID, Raum und Fehlermeldung beim Helpdesk."
            ].map(text=>({format:"h1",text}))
        }
    };
    const modus=el("wd-modus"), stil=el("wd-stil"), abstand=el("wd-abstand");
    const format=el("wd-format"), text=el("wd-text"), status=el("wd-status");
    const reiter=el("wd-abschnitte").querySelectorAll("button");
    const stand=()=>staende[modus.value];
    const hinweise=["Wofür und wo wird das Gerät verwendet?","Wie meldest du dich an und druckst etwas aus?","An wen wendest du dich bei einer Störung?"];
    const papier=el("wd-inhalt");
    function vorschau() {
        const s=stand(), navigation=el("wd-navigation");
        papier.dataset.stil=s.stil;
        papier.dataset.abstand=s.abstand;
        papier.replaceChildren();
        navigation.replaceChildren();
        const gliederung=wordGliederung(s.teile,s.abstand);
        const anzahl=gliederung.navigation.length;
        el("wd-anzahl").textContent="Navigation · "+anzahl+" von 3 Titeln";
        for (const {index,ebene} of gliederung.navigation) {
            const knopf=element(navigation,"button",wordAbschnitte[index]+" · Ebene "+ebene);
            knopf.type="button";
            knopf.addEventListener("click",()=>{bearbeiten(index);text.focus();});
        }
        const fehlend=wordAbschnitte.filter((_,i)=>s.teile[i].format==="fett");
        el("wd-fehlt").textContent=fehlend.length ? "Ohne Gliederungsebene · "+fehlend.join(", ") :
            anzahl===3 && s.teile.some(t=>t.format==="h2") ? "Vergleiche die Ebenen der drei Titel." : "";
        s.teile.forEach((teil,i)=>{
            const block=element(papier,"div","","wd-absatz");
            block.dataset.aktiv=String(s.index===i);
            const tag={h1:"h4",h2:"h5",fett:"div"}[teil.format];
            element(block,tag,wordAbschnitte[i],"wd-"+teil.format);
            if (teil.text.trim()) element(block,"p",teil.text);
            else element(block,"p","Absatz noch offen","word-leer");
            if (s.abstand==="leer" && i<2) element(block,"span","¶\n¶","wd-marken").setAttribute("aria-label","Zwei Leerabsätze");
        });
    }
    function bearbeiten(index) {
        const s=stand();
        s.index=index;
        stil.value=s.stil;
        abstand.value=s.abstand;
        format.value=s.teile[index].format;
        text.value=s.teile[index].text;
        text.placeholder=hinweise[index];
        format.ariaInvalid=text.ariaInvalid=abstand.ariaInvalid=null;
        el("wd-format-titel").textContent="Format für „"+wordAbschnitte[index]+"“";
        el("wd-text-titel").textContent=wordAbschnitte[index]+" · dein Absatz";
        markieren(reiter,index);
        melden(status,"");
        vorschau();
    }
    function aktualisieren() {
        const s=stand();
        s.teile[s.index]={format:format.value,text:text.value};
        s.stil=stil.value;
        s.abstand=abstand.value;
        format.ariaInvalid=text.ariaInvalid=abstand.ariaInvalid=null;
        melden(status,"");
        vorschau();
    }
    modus.addEventListener("change",()=>bearbeiten(stand().index));
    reiter.forEach((knopf,i)=>knopf.addEventListener("click",()=>bearbeiten(i)));
    for (const feld of [stil,abstand,format]) feld.addEventListener("change",aktualisieren);
    text.addEventListener("input",aktualisieren);
    el("wd-pruefen").addEventListener("click",()=>{
        const s=stand(), {fehler}=wordGliederung(s.teile,s.abstand);
        if (!fehler.length) {
            melden(status,"Alle drei Abschnitte haben Text, dieselbe Überschriftsebene und einen festen Absatzabstand. Prüfe noch, ob die Anleitung verständlich ist.");
            return;
        }
        const erstes=fehler[0];
        if (erstes.index!==undefined) bearbeiten(erstes.index);
        const feld={format,text,abstand}[erstes.feld];
        feld.ariaInvalid="true";
        melden(status,(erstes.index===undefined ? "" : wordAbschnitte[erstes.index]+" · ")+erstes.tipp,true);
        feld.focus();
    });
    bearbeiten(0);

    // OFF_05 · Fester Beispielumbruch, damit die Aufgabe unabhängig von der Fensterbreite bleibt.
    const spalten=wordSpalten.map((name,i)=>{
        const label=element(el("wt-spalten").querySelector("div"),"label","","word-haken");
        const feld=element(label,"input");
        feld.type="checkbox";
        feld.id="wt-spalte-"+i;
        feld.autocomplete="off";
        feld.checked=[0,2,4].includes(i);
        element(label,"span",name);
        return feld;
    });
    const kopf=el("wt-kopf"), umbruch=el("wt-umbruch"), breite=el("wt-breite"), hoehe=el("wt-hoehe");
    const fix=el("wt-proportion"), titel=el("wt-bildtitel"), alt=el("wt-alt"), ausgabe=el("wt-status");
    const seiten=el("wt-seiten").querySelectorAll("button");
    const blende=el("wt-blende"), ansicht=el("wt-textansicht"), abbildung=el("wt-abbildung");
    let seite=2;
    const wahl=()=>({
        spalten:spalten.map(f=>f.checked),kopf:kopf.checked,umbruch:umbruch.value,
        breite:Number(breite.value),hoehe:Number(hoehe.value),titel:titel.value,alt:alt.value
    });
    function tabelle(nr,zeilen,plan) {
        const box=el("wt-liste-"+nr);
        box.replaceChildren();
        if (!plan.spalten.length) {
            element(box,"p","Wähle mindestens eine Spalte.","word-leer");
            return;
        }
        const mitKopf=nr===1 || plan.wiederholt;
        const tabelle=element(box,"table");
        tabelle.setAttribute("aria-label","Inventar · Seite "+nr);
        if (mitKopf) {
            const zeile=element(element(tabelle,"thead"),"tr");
            for (const i of plan.spalten) element(zeile,"th",wordSpalten[i]).scope="col";
        }
        const body=element(tabelle,"tbody");
        for (const eintrag of zeilen) {
            const zeile=element(body,"tr");
            for (const i of plan.spalten) {
                const zelle=element(zeile,"td",eintrag[i]);
                if (mitKopf) zelle.dataset.spalte=wordSpalten[i];
                else zelle.setAttribute("aria-label",wordSpalten[i]+" · "+eintrag[i]);
            }
        }
    }
    function anzeigen(nr) {
        seite=nr;
        markieren(seiten,nr-1);
        el("wt-bildoptionen").hidden=nr!==2;
        for (const n of [1,2]) el("wt-seite-"+n).dataset.sichtbar=String(n===nr);
        const plan=wordSeiten(wahl());
        const info=!plan.spalten.length ? "Keine Spalten ausgewählt." :
            nr===1 ? "Die Tabelle beginnt mit ihren Spaltenüberschriften." :
            plan.wiederholt ? "Der Tabellenkopf wird wiederholt." :
            "Der Tabellenkopf fehlt."+(kopf.checked ? " Der manuelle Umbruch verhindert die Wiederholung." : "");
        el("wt-vorschau-info").textContent="Seite "+nr+" von 2 · "+info;
    }
    function listenErstellen() {
        const plan=wordSeiten(wahl());
        tabelle(1,wordBestand.slice(0,14),plan);
        tabelle(2,wordBestand.slice(14),plan);
        anzeigen(seite);
        melden(ausgabe,"");
    }
    function skizzeAnpassen() {
        hoehe.disabled=fix.checked;
        if (fix.checked) hoehe.value=String(Number(breite.value)*9/16);
        const w=wahl(), plan=wordSeiten(w);
        abbildung.style.width=w.breite+"cm";
        textansicht(false);
        el("wt-skizze").style.aspectRatio=w.breite+" / "+w.hoehe;
        melden(el("wt-masse"),w.breite+" × "+w.hoehe.toLocaleString("de-DE")+" cm · "+
            (plan.proportional ? "Proportionen stimmen." : "Die Skizze ist verzerrt."),!plan.proportional);
        anzeigen(2);
        melden(ausgabe,"");
    }
    function bildtexte() {
        el("wt-legende").textContent=titel.value.trim() ? "Abbildung 1 · "+titel.value.trim() : "";
        el("wt-skizze").setAttribute("aria-label",alt.value.trim() || "Druckweg vom Notebook IT-0012 über Switch IT-17 zum Drucker IT-22");
        el("wt-lesetext").textContent=alt.value.trim() || "Dein Alternativtext fehlt noch.";
        anzeigen(2);
        melden(ausgabe,"");
    }
    function textansicht(aktiv) {
        blende.setAttribute("aria-pressed",String(aktiv));
        blende.textContent=aktiv ? "Skizze wieder zeigen" : "Nur Alternativtext zeigen";
        ansicht.hidden=!aktiv;
        abbildung.dataset.text=String(aktiv);
    }
    function bildFokussieren() {
        abbildung.focus({preventScroll:true});
        abbildung.scrollIntoView({block:"center"});
    }
    el("wt-zur-skizze").addEventListener("click",()=>{
        anzeigen(2);
        textansicht(false);
        bildFokussieren();
    });
    blende.addEventListener("click",()=>{
        textansicht(ansicht.hidden);
        bildFokussieren();
    });
    el("wt-zum-text").addEventListener("click",()=>{
        (titel.value.trim() ? alt : titel).focus();
    });
    seiten.forEach((knopf,i)=>knopf.addEventListener("click",()=>anzeigen(i+1)));
    for (const feld of [...spalten,kopf,umbruch]) feld.addEventListener("change",listenErstellen);
    for (const feld of [breite,hoehe,fix]) feld.addEventListener("change",skizzeAnpassen);
    for (const feld of [titel,alt]) feld.addEventListener("input",bildtexte);
    el("wt-pruefen").addEventListener("click",()=>{
        const {fehler}=wordSeiten(wahl());
        anzeigen(2);
        melden(ausgabe,fehler.length ? "Prüfe die folgenden Punkte" :
            "Alle Spalten und der Tabellenkopf sind vorhanden. Die Proportionen stimmen, beide Texte sind ausgefüllt. Kontrolliere die Aussage des Alternativtexts und die Lesbarkeit im Druckdialog.",Boolean(fehler.length));
        if (fehler.length) {
            const liste=element(ausgabe,"ul");
            for (const hinweis of fehler) element(liste,"li",hinweis);
        }
    });
    listenErstellen();
    skizzeAnpassen();
    bildtexte();

    for (const id of ["wd-druck","wt-druck"]) el(id).addEventListener("click",()=>window.print());
    // Der Kapitelabschluss liest eine Kopie. Die beiden Fassungen bleiben hier bearbeitbar.
    return ()=>({modus:modus.value,texte:stand().teile.map(teil=>teil.text)});
})();
