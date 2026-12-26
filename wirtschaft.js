// Beträge und Prozentwerte mit bis zu zwei Nachkommastellen als ganze Hundertstel einlesen.
function wirtschaftWert(text,dezimal) {
    const eingabe = text.trim();
    const zahl = /^[1-9]\d{0,2}(?:\.\d{3})+(?:,\d{1,2})?$/.test(eingabe) ? eingabe.replaceAll(".","") : eingabe;
    if (!/^\d{1,9}([,.]\d{1,2})?$/.test(zahl)) return null;
    const [ganz,rest=""] = zahl.split(/[,.]/);
    if (!dezimal) return rest ? null : Number(ganz);
    return Number(ganz)*100 + Number(rest.padEnd(2,"0"));
}

// Kapital in vollen Euro, Jahreszinsen in Basispunkten. Jedes Angebot separat auf Cent runden.
function kreditKosten(kapital,monate,a,b) {
    const zins = punkte=>Math.round(kapital * monate * punkte / 1200);
    const kosten = [zins(a),zins(b)];
    const differenz = Math.abs(kosten[0]-kosten[1]);
    return {kosten,differenz,guenstiger:differenz===0 ? null : kosten[0]<kosten[1] ? "A" : "B"};
}

function marktJahr(jahr) {
    const basis = [6,9,15];
    const umsatz = jahr==="folge" ? [7,13,20] : basis;
    const summe = werte=>werte.reduce((a,b)=>a+b,0);
    const gesamt = summe(umsatz);
    const anteile = umsatz.map(n=>n*100/gesamt);
    const aenderung = anteile.map((anteil,i)=>anteil-basis[i]*100/summe(basis));
    return {umsatz,gesamt,anteile,aenderung};
}

function zahlungsplan(tag,reserve) {
    const termine = [
        {tag:2,titel:"Ausstattung",betrag:-7500},
        {tag:8,titel:"Miete",betrag:-1200},
        {tag,titel:"Kundenzahlung",betrag:2000}
    ].sort((a,b)=>a.tag-b.tag);
    let bestand = 8000 + reserve;
    for (const eintrag of termine) {
        bestand += eintrag.betrag;
        eintrag.stand = bestand;
    }
    const tief = termine.reduce((a,b)=>b.stand<a.stand ? b : a);
    return {termine,tief,luecke:Math.max(0,-tief.stand),mindestreserve:Math.max(0,reserve-tief.stand)};
}

function arbeitsweltUebung(uebung) {
    const stellen = {tarif:"Tarifparteien",kasse:"Krankenkasse",rat:"Betriebsrat"};
    uebung("arbeitswelt",[
        ["schicht","Wer bestimmt im Betrieb beim täglichen Arbeitsbeginn mit, wenn Gesetz und Tarifvertrag dazu keine Regelung treffen?",stellen],
        ["beitrag","Wer zieht im Regelfall die Beiträge zur Kranken-, Pflege-, Renten- und Arbeitslosenversicherung ein?",stellen],
        ["vertrag","Wer verhandelt den Tarifvertrag über eine neue Entgeltgruppe?",stellen],
        ["netto","3.000 € brutto und 900 € Abzüge. Wie viel bleibt netto in vollen Euro? Gib die Zahl ohne Trennzeichen ein."]
    ],()=>({
        soll:["rat","kasse","tarif",2100],
        tipps:[
            "Gesucht ist die gewählte Interessenvertretung im Betrieb.",
            "Für die reguläre Beschäftigung ist die gesetzliche Krankenkasse die Einzugsstelle.",
            "Gewerkschaft und Arbeitgeber oder Arbeitgeberverband verhandeln als Tarifparteien.",
            "Ziehe die fiktiven Abzüge vom Bruttobetrag ab. Gib ganze Euro ohne Trennzeichen ein."
        ],
        erfolg:"Der Betriebsrat wirkt im Betrieb mit. Die Tarifparteien verhandeln die Entgelte. Die Krankenkasse zieht die Beiträge ein."
    }));
}

(function wirtschaftEinrichten(){
    const el = id=>document.getElementById(id);
    const geld = new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"});
    const euro = wert=>geld.format(wert);
    const zahl = wert=>wert.toLocaleString("de-DE");
    function zeile(ziel,tag,text="") {
        const node = document.createElement(tag);
        node.textContent = text;
        return ziel.appendChild(node);
    }
    function meldung(ziel,text,fehler=false) {
        ziel.dataset.fehler = String(fehler);
        ziel.textContent = text;
    }

    // Änderungen verwerfen nur die Anzeige der alten Rechnung. Die Rechtsform wird separat geprüft.
    function rechner(name,felder,berechnen,zuruecksetzen) {
        const form = el("uebung-"+name);
        const info = form.querySelector('[role="status"]');
        const ausgabe = form.querySelector(".wi-ausgabe");
        const eingaben = felder.map(([id])=>el(id));
        function leeren() {
            info.textContent = "";
            ausgabe.hidden = true;
            for (const feld of eingaben) feld.ariaInvalid = null;
        }
        for (const feld of eingaben) {
            feld.addEventListener("input",leeren);
            feld.addEventListener("change",leeren);
        }
        form.querySelector(".betrieb-reset").addEventListener("click",()=>{
            zuruecksetzen();
            leeren();
            eingaben[0].focus();
        });
        form.addEventListener("submit",event=>{
            event.preventDefault();
            leeren();
            const werte = [];
            for (const [id,min,max,dezimal,hinweis] of felder) {
                const feld = el(id);
                const wert = wirtschaftWert(feld.value,dezimal);
                if (wert===null || wert<min || wert>max) {
                    feld.ariaInvalid = "true";
                    meldung(info,hinweis,true);
                    feld.focus();
                    return;
                }
                werte.push(wert);
            }
            berechnen(info,...werte);
            ausgabe.hidden = false;
        });
        return leeren;
    }

    const zinsGrenze = "Gib einen Jahreszins von 0 bis 30 % mit höchstens zwei Nachkommastellen ein.";
    rechner("zinsen",[
        ["zins-kapital",1,1000000,false,"Gib einen Kreditbetrag von 1 bis 1.000.000 in vollen Euro ein."],
        ["zins-monate",1,36,false,"Wähle eine Laufzeit von 1 bis 36 ganzen Monaten."],
        ["zins-a",0,3000,true,zinsGrenze],
        ["zins-b",0,3000,true,zinsGrenze],
        ["zins-tipp",0,90000000,true,"Gib deine Kostendifferenz als positiven Betrag oder 0 in Euro ein, zum Beispiel 12,50."]
    ],(info,kapital,monate,a,b,tipp)=>{
        const {kosten,differenz,guenstiger} = kreditKosten(kapital,monate,a,b);
        const passt = differenz===tipp;
        el("zins-tipp").ariaInvalid = String(!passt);
        const vergleich = guenstiger ? "Angebot "+guenstiger+" spart "+euro(differenz/100)+"." :
            "Beide Angebote kosten gleich viel. Die Differenz beträgt "+euro(0)+".";
        meldung(info,(passt ? "Richtig. " : "Prüfe deine Differenz. ")+vergleich,!passt);
        const angebote = el("zins-angebote");
        angebote.replaceChildren();
        kosten.forEach((cent,i)=>{
            const box = zeile(angebote,"div");
            const titel = i===0 ? "A" : "B";
            box.dataset.vorteil = String(guenstiger===titel);
            zeile(box,"span","Angebot "+titel+" · Zinsen");
            zeile(box,"strong",euro(cent/100));
            zeile(box,"span",zahl(kapital)+" € × "+zahl([a,b][i]/100)+" % × "+monate+"/12");
            zeile(box,"span","Rückzahlung "+euro(kapital+cent/100));
        });
        el("zins-weg").textContent = "Differenz · "+euro(Math.max(...kosten)/100)+" − "+euro(Math.min(...kosten)/100)+
            " = "+euro(differenz/100)+". Die Rückzahlung enthält jeweils auch das Kapital.";
    },()=>{
        el("zins-kapital").value = "6000";
        el("zins-monate").value = "9";
        el("zins-a").value = "4";
        el("zins-b").value = "5";
        el("zins-tipp").value = "";
    });

    const anbieter = ["a","b","c"];
    const jahr = el("markt-jahr");
    const antworten = new Map();
    let zeitraum;
    function marktAnzeigen() {
        if (zeitraum) antworten.set(zeitraum,anbieter.map(id=>el("markt-"+id).value));
        zeitraum = jahr.value;
        const {umsatz} = marktJahr(zeitraum);
        anbieter.forEach((id,i)=>{
            el("markt-titel-"+id).textContent = id.toUpperCase()+" · "+umsatz[i]+" Mio. €";
            el("markt-"+id).setAttribute("aria-label","Anteil von "+id.toUpperCase()+" bei "+umsatz[i]+" Mio. € in Prozent");
            el("markt-"+id).value = antworten.get(zeitraum)?.[i] ?? "";
        });
    }
    marktAnzeigen();
    const marktLeeren = rechner("markt",anbieter.map(id=>["markt-"+id,0,10000,true,
        "Trage für "+id.toUpperCase()+" einen Anteil von 0 bis 100 % ein, zum Beispiel 12,5."]),
    (info,...werte)=>{
        const {umsatz,gesamt,anteile,aenderung} = marktJahr(zeitraum);
        const summe = werte.reduce((a,b)=>a+b,0)/100;
        const liste = el("markt-verteilung");
        liste.replaceChildren();
        let richtig = 0;
        anbieter.forEach((id,i)=>{
            const ok = werte[i]===anteile[i]*100;
            if (ok) richtig++;
            el("markt-"+id).ariaInvalid = String(!ok);
            const reihe = zeile(liste,"div");
            zeile(reihe,"strong",id.toUpperCase()+" · "+umsatz[i]+" ÷ "+gesamt+" × 100 = "+zahl(anteile[i])+" %");
            const balken = zeile(reihe,"div");
            balken.classList.add("wi-balken");
            zeile(balken,"span").style.width = anteile[i]+"%";
            const diff = aenderung[i];
            const vergleich = diff===0 ? "unverändert" : (diff>0 ? "+" : "")+zahl(diff)+" Prozentpunkte";
            zeile(reihe,"span",(ok ? "Richtig" : "Dein Wert · "+zahl(werte[i]/100)+" %")+
                (zeitraum==="folge" ? " · "+vergleich+" zum Vorjahr" : "")).dataset.fehler = String(!ok);
        });
        meldung(info,richtig+" von 3 Anteilen richtig. Deine Summe beträgt "+zahl(summe)+" %."+
            (summe!==100 ? " Zusammen müssen es 100 % sein." : richtig<3 ? " Prüfe die Verteilung." : ""),richtig!==3);
        el("markt-summe").textContent = "Gesamtmarkt · "+umsatz.join(" + ")+" = "+gesamt+" Mio. €";
        el("markt-fazit").textContent = zeitraum==="basis" ? "Wechsle ins Folgejahr. Was passiert mit A, wenn der Markt schneller wächst?" :
            "A gewinnt 1 Mio. € Umsatz hinzu. Der Markt wächst von 30 auf 40 Mio. €. Dadurch sinkt der Anteil von A von 20 % auf 17,5 %.";
    },()=>{
        antworten.clear();
        zeitraum = null;
        jahr.value = "basis";
        marktAnzeigen();
    });
    jahr.addEventListener("change",()=>{
        marktAnzeigen();
        marktLeeren();
    });

    const rechtsform = el("plan-form");
    const hinweise = {
        gmbh:"Für die reine Bargründung fehlen mindestens 4.500 € bis zur Einzahlung von 12.500 € vor der Anmeldung.",
        ug:"Die UG kommt unter diesen Annahmen in Betracht. Die vereinbarten 8.000 € müssen vor der Anmeldung vollständig eingezahlt sein. Prüfe die Zahlungsfähigkeit zusätzlich.",
        gbr:"Bei der GbR haften die Gesellschafter persönlich als Gesamtschuldner. Das passt nicht zum genannten Ziel."
    };
    rechtsform.addEventListener("change",()=>{
        const wert = rechtsform.value;
        meldung(el("plan-antwort"),hinweise[wert] ?? "",Boolean(wert && wert!=="ug"));
    });
    rechner("liquiditaet",[
        ["plan-tag",5,15,false,"Wähle einen Zahlungstermin."],
        ["plan-reserve",0,1000000,false,"Gib die Zusatzreserve von 0 bis 1.000.000 in vollen Euro ein."]
    ],(info,tag,reserve)=>{
        const {termine,tief,luecke,mindestreserve} = zahlungsplan(tag,reserve);
        const liste = el("plan-verlauf");
        liste.replaceChildren();
        for (const eintrag of termine) {
            const box = zeile(liste,"li");
            box.dataset.fehler = String(eintrag.stand<0);
            zeile(box,"span","Tag "+eintrag.tag+" · "+eintrag.titel);
            zeile(box,"span",(eintrag.betrag>0 ? "+" : "")+euro(eintrag.betrag));
            zeile(box,"strong",euro(eintrag.stand));
            zeile(box,"span",eintrag===tief ? "Tiefststand" : "Planbestand");
        }
        meldung(info,luecke ? "An Tag "+tief.tag+" fehlen "+euro(luecke)+". Der spätere Eingang kommt für die Miete zu spät." :
            "Alle Zahlungen sind gedeckt. "+(tief.stand===0 ? "An Tag "+tief.tag+" bleibt kein Puffer." :
            "Mindestens "+euro(tief.stand)+" bleiben verfügbar."),luecke>0);
        el("plan-fazit").textContent = "Start mit Reserve · "+euro(8000+reserve)+". Für diesen Zahlungsablauf brauchst du zusätzlich zu 8.000 € mindestens "+
            euro(mindestreserve)+"."+ (luecke ? " Der Verlauf zeigt den rechnerischen Bedarf. Ohne Deckung ist die Zahlung so nicht möglich." : "");
    },()=>{
        el("plan-tag").value = "15";
        el("plan-reserve").value = "0";
        rechtsform.value = "";
        el("plan-antwort").textContent = "";
    });
})();
