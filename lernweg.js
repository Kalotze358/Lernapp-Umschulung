// Anzeige des Lernpfads. Die regulären Lernfelder und Quizze bleiben unabhängig bedienbar.
(function lernwegEinrichten(pfad) {
    const el = id => document.getElementById(id);
    const text = (id, wert) => { el(id).textContent = wert; };
    const knopf = (titel, aktion, klasse) => {
        const button = document.createElement("button");
        button.textContent = titel;
        if (klasse) button.classList.add(klasse);
        button.addEventListener("click", aktion);
        return button;
    };
    function zeile(ziel, tag, inhalt, klasse) {
        const element = document.createElement(tag);
        element.textContent = inhalt;
        if (klasse) element.classList.add(klasse);
        return ziel.appendChild(element);
    }
    function warnen(id, meldung) {
        text(id, meldung);
        el(id).hidden = !meldung;
    }

    const fehler = pruefeLernpfad(pfad);
    if (fehler.length) {
        warnen("weg-warnung", "Lernpfad nicht verfügbar. " + fehler.join(" · "));
        el("start-lernweg").hidden = true;
        return;
    }

    // Erst nach erfolgreicher Prüfung zählen die zusätzlichen Fragen mit.
    startBestandAnzeigen(lernwegFragen.size);
    const alleModule = pfad.module;
    const staende = new Map(alleModule.map(m => [m.id, modulSpeicher(m)]));
    const kapitel = pfad.kapitel.map(k => ({
        abschlussName:"Kapitelabschluss", ...k, module:alleModule.filter(m => m.kapitel === k.nr)
    }));
    let auswahl = kapitel[0];
    function empfohlenesKapitel() {
        const tipp = lernwegEmpfehlung(alleModule, staende);
        auswahl = kapitel.find(k => k.nr === tipp?.kapitel) ?? auswahl;
        uebersicht();
    }
    const entwuerfe = new Map();
    const rueckweg = el("modul-rueckweg");
    let aktiv;

    const direkt = [["weg-faelle","weg-fallliste"],["weg-aufgaben","weg-uebenliste"]];
    function ausklappen(ziel) {
        for (const [taste,liste] of direkt) {
            el(taste).setAttribute("aria-expanded",String(liste === ziel));
            el(liste).hidden = liste !== ziel;
        }
    }
    for (const [taste,liste] of direkt) {
        el(taste).addEventListener("click",()=>ausklappen(el(liste).hidden ? liste : null));
        el(liste).addEventListener("keydown",event=>{
            if (event.key === "Escape") {
                ausklappen(null);
                el(taste).focus();
            }
        });
    }
    el("start-lernweg").addEventListener("click",()=>{
        ausklappen(null);
        empfohlenesKapitel();
    });
    for (const k of kapitel) {
        const button = knopf("", () => {
            ausklappen(null);
            auswahl = k;
            uebersicht();
        });
        button.dataset.kapitel = k.nr;
        zeile(button, "strong", k.nr + " · " + k.kurz);
        k.zaehler = zeile(button, "span", "");
        k.button = el("weg-kapitelwahl").appendChild(button);
    }
    text("weg-faelle","Alle Praxisfälle · " + pfad.faelle.length);
    for (const fall of pfad.faelle) {
        const ziel = el(fall.ziel);
        const titel = ziel.querySelector("summary").textContent;
        const ort = kapitel.find(k=>k.nr === fall.kapitel);
        const eintrag = knopf(titel,()=>{
            ausklappen(null);
            if (ort) auswahl = ort;
            uebersicht();
            aufklappen(ziel);
        });
        zeile(eintrag,"span",ort ? ort.nr+" · "+ort.kurz : "Kapitelübergreifend");
        el("weg-fallliste").appendChild(eintrag);
        for (const id of fall.module) {
            const m = alleModule.find(m => m.id === id);
            const link = knopf(m.titel, () => {
                const ursprung = auswahl;
                oeffnen(m,{titel:titel.split(" · ")[0],zurueck(){
                    auswahl = ursprung;
                    uebersicht();
                    menueOeffnen("lernweg-bereich");
                    ziel.open = true;
                    link.focus();
                    link.scrollIntoView({block:"center"});
                }});
            });
            el(fall.links).appendChild(link);
        }
    }

    el("inventar-rechte").addEventListener("click", () => {
        auswahl = kapitel.find(k => k.nr === 5);
        uebersicht();
        aufklappen(el("fall-rechte"));
    });

    function uebersicht() {
        const module = auswahl.module;
        const gesamt = alleModule.filter(m => staende.get(m.id).status === "Verstanden").length;
        const wiederholen = m => ["Wiederholen","Neue Version"].includes(staende.get(m.id).status);
        const offeneModule = alleModule.filter(wiederholen);
        const anzahlOffen = offeneModule.length;
        text("weg-aufgaben","Wiederholen · "+anzahlOffen);
        const uebungsliste = el("weg-uebenliste");
        uebungsliste.replaceChildren();
        if (!anzahlOffen) zeile(uebungsliste,"p","Keine Wiederholung offen. Quizfehler und „Noch üben“ merken ein Modul hier vor.");
        for (const m of offeneModule) {
            const stand = staende.get(m.id);
            const grund = stand.fehler.length ? (stand.fehler.length===1 ? "1 offene Frage" : stand.fehler.length+" offene Fragen") :
                stand.status==="Neue Version" ? "Neue Version" : "Noch üben";
            const button = knopf(m.titel,()=>oeffnen(m));
            button.dataset.wiederholen = m.id;
            zeile(button,"span","Kapitel "+m.kapitel+" · "+grund);
            uebungsliste.appendChild(button);
        }
        for (const k of kapitel) {
            if (k.abschluss) el(k.abschluss).hidden = k !== auswahl;
            if (k.zusatz) el(k.zusatz).hidden = k !== auswahl;
            const erledigt = k.module.filter(m => staende.get(m.id).status === "Verstanden").length;
            const ueben = k.module.filter(wiederholen).length;
            k.button.ariaPressed = String(k === auswahl);
            k.zaehler.textContent = erledigt + " von " + k.module.length + (ueben ? " · " + ueben + " wiederholen" : " verstanden");
        }
        text("weg-kapitel", auswahl.titel);
        const anzahl = status => module.filter(m => staende.get(m.id).status === status).length;
        const fertig = anzahl("Verstanden");
        const offen = anzahl("Wiederholen") + anzahl("Neue Version");
        const bilanz = fertig + " von " + module.length + " Modulen verstanden";
        const hinweis = offen ? offen + " zum Wiederholen" : "Keine Wiederholung offen";
        text("start-lernweg-stand", gesamt + " von " + alleModule.length + " Modulen verstanden" +
            (anzahlOffen ? " · " + anzahlOffen + " zum Wiederholen" : ""));
        text("weg-anzahl", bilanz);
        text("weg-wiederholen", hinweis);
        for (const id of ["start-lernweg", "lernweg-bereich"]) {
            const balken = el(id).querySelector("progress");
            balken.max = id === "start-lernweg" ? alleModule.length : module.length;
            balken.value = id === "start-lernweg" ? gesamt : fertig;
        }

        const tipp = lernwegEmpfehlung(module, staende);
        const box = el("weg-tipp");
        box.replaceChildren();
        if (tipp) {
            const status = staende.get(tipp.id).status;
            const aktion = {Offen: "Starten", Begonnen: "Weiterlernen"}[status] ?? "Wiederholen";
            box.appendChild(knopf(aktion + " · " + tipp.titel + " →", () => oeffnen(tipp)));
        } else {
            box.textContent = "Alle Module dieses Kapitels verstanden. ";
            if (auswahl.abschluss) box.appendChild(knopf(auswahl.abschlussName + " üben", abschlussOeffnen));
            const weiter = lernwegEmpfehlung(alleModule, staende);
            if (weiter) box.appendChild(knopf("Weiter zu " + weiter.titel + " →", () => oeffnen(weiter)));
        }

        const liste = el("weg-liste");
        liste.replaceChildren();
        const warnungen = new Map();
        for (const m of alleModule) {
            const meldung = staende.get(m.id).warnung;
            if (meldung) warnungen.set(meldung, [...(warnungen.get(meldung) ?? []), m.titel]);
        }
        module.forEach((m, i) => {
            const stand = staende.get(m.id);
            const eintrag = document.createElement("li");
            const button = knopf("", () => oeffnen(m));
            button.dataset.modul = m.id;
            button.dataset.status = stand.status;
            zeile(button, "span", stand.status === "Verstanden" ? "✓" : i + 1, "weg-nr");
            const beschreibung = zeile(button, "span", "", "weg-inhalt");
            zeile(beschreibung, "strong", m.titel);
            zeile(beschreibung, "span", m.niveau + " · " + m.minuten + " Min.");
            zeile(beschreibung, "span", m.ziel);
            zeile(button, "span", stand.status, "weg-status");
            eintrag.appendChild(button);
            liste.appendChild(eintrag);
        });
        warnen("weg-warnung", [...warnungen].map(([meldung, titel]) =>
            (titel.length > 3 ? titel.length + " Module" : titel.join(", ")) + " – " + meldung).join(" "));
    }

    function abschlussOeffnen() {
        aufklappen(el(auswahl.abschluss));
    }

    el("projekt-zum-fall").addEventListener("click",()=>aufklappen(el("fall-projekt")));
    el("netz-zum-fall").addEventListener("click",()=>aufklappen(el("fall-netz")));

    function aufklappen(abschluss) {
        abschluss.open = true;
        const titel = abschluss.querySelector("summary");
        titel.focus({preventScroll: true});
        titel.scrollIntoView({block: "start"});
    }

    // Beim Nachschlagen und beim Quiz bleiben die geöffnete Aufgabe und ihre Texte erhalten.
    function rueckkehr(ziel) {
        rueckweg.textContent = "← Zum Modul · " + aktiv.titel;
        rueckweg.hidden = false;
        rueckweg.onclick = () => {
            bereichAnzeigen("modul-bereich", "lernweg-bereich");
            lernstandAnzeigen();
            ziel.focus();
            ziel.scrollIntoView({block: "center"});
        };
    }

    function nachschlagen(titel, treffer, rechnung) {
        const link = knopf(titel, () => {
            suchTrefferOeffnen(treffer);
            rueckkehr(link);
            // Der Rückweg wird erst nach dem Bereichswechsel eingeblendet. Das Ziel
            // muss auch auf schmalen Displays unterhalb dieser Schaltfläche beginnen.
            if (treffer.typ === "thema") lernfelderListe.scrollIntoView({block: "start"});
            else document.activeElement.scrollIntoView({block: "start"});
            if (rechnung) {
                const rechner = lernfelderListe.querySelector(".subnetz-rechner");
                const [ip, praefix] = rechner.querySelectorAll("input");
                ip.value = rechnung.ip;
                praefix.value = "/" + rechnung.praefix;
                rechner.querySelector("button").click();
                rechner.scrollIntoView({block: "start"});
                praefix.focus({preventScroll: true});
            }
        });
        return link;
    }

    function quellenAnzeigen(m,herkunft) {
        const recht = el("modul-recht");
        recht.hidden = !m.recht?.length;
        const quellen = el("recht-links");
        quellen.replaceChildren();
        for (const [titel,adresse] of m.recht ?? []) {
            const link = zeile(zeile(quellen, "li", ""), "a", titel);
            link.href = adresse;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
        el("modul-vorwissen").hidden = !m.vorwissen.length && !m.themen.length;
        const vorwissen = el("modul-grundlagen");
        vorwissen.replaceChildren();
        for (const id of m.vorwissen) {
            const grundlage = pfad.grundlagen[id];
            if (grundlage) {
                zeile(vorwissen, "strong", grundlage.titel);
                zeile(vorwissen, "p", grundlage.hinweis);
                const t = lernwegThema(grundlage.thema);
                const link = nachschlagen("Nachlesen · " + t.lernfeld.nummer + " · " + t.titel, t);
                link.classList.add("weg-link");
                vorwissen.appendChild(link);
            } else {
                const anderes = alleModule.find(e => e.id === id);
                const link = knopf("Zum Modul · " + anderes.titel, () => {
                    oeffnen(anderes,{titel:m.titel,zurueck(){
                        oeffnen(m,herkunft);
                        el("modul-vorwissen").open = true;
                        const ausloeser = vorwissen.querySelector('[data-vorwissen="'+id+'"]');
                        ausloeser.focus();
                        ausloeser.scrollIntoView({block:"center"});
                    }});
                },"weg-link");
                link.dataset.vorwissen = id;
                vorwissen.appendChild(link);
            }
        }
        const themen = el("modul-themen");
        themen.replaceChildren();
        for (const paar of m.themen) {
            const t = lernwegThema(paar);
            themen.appendChild(nachschlagen(t.lernfeld.nummer + " · " + t.titel, t));
        }

        const links = el("modul-vertiefung");
        links.replaceChildren();
        if (m.ap1) {
            const ap1Link = knopf("AP1 · Hardware auswählen", () => {
                el("start-hardware-button").click();
                document.querySelector('[data-hardware-thema="' + m.ap1 + '"]').click();
                rueckkehr(ap1Link);
            });
            links.appendChild(ap1Link);
        }
        if (m.vertiefung) {
            links.appendChild(nachschlagen(m.vertiefung.titel, lernwegKapitel(m.vertiefung)));
        }
        for (const paar of m.referenzen ?? []) {
            const t = lernwegReferenz(paar);
            const zusatz = m.id === "REC_01" ? "AP2-Zusatz · " : "IT-Referenz · ";
            links.appendChild(nachschlagen(zusatz + t.eintrag.begriff, t));
        }
        text("modul-quelle", [m.id, m.version, ...m.bezug, "Aufgabe " + m.quelle.aufgabe +
            " (S. " + m.quelle.seite + ")"].join(" · "));
    }

    function rechenhilfe(m) {
        const werkzeug = el("praxis-werkzeug");
        const ausgabe = el("praxis-rechnung");
        werkzeug.replaceChildren();
        ausgabe.replaceChildren();
        const daten = m.praxis.rechnung;
        if (!daten) return;
        const kapitel = lernwegKapitel(m.vertiefung);
        werkzeug.appendChild(nachschlagen("Selbst im Subnetzrechner prüfen", kapitel));
        const netz = subnetzBerechnen(daten.ip, daten.praefix);
        zeile(ausgabe, "p", netz.netzadresse + "/" + daten.praefix + " · Maske " + netz.subnetzmaske +
            "\nHosts " + netz.ersterHost + " bis " + netz.letzterHost + "\nBroadcast " + netz.broadcastadresse);
        ausgabe.appendChild(nachschlagen("Lösung im Rechner öffnen", kapitel, daten));
    }

    function oeffnen(m,herkunft) {
        if (aktiv) {
            entwuerfe.set(aktiv.id, {offen: el("offen-text").value, praxis: el("praxis-text").value});
        }
        aktiv = m;
        const zurueck = el("modul-herkunft");
        zurueck.hidden = !herkunft;
        zurueck.textContent = herkunft ? "← Zurück zu "+herkunft.titel : "";
        zurueck.onclick = herkunft?.zurueck ?? null;
        auswahl = kapitel.find(k => k.nr === m.kapitel);
        const module = auswahl.module;
        staende.get(m.id).starten();
        const nummer = module.indexOf(m) + 1;
        const bereich = el("modul-bereich");
        bereich.querySelectorAll("details").forEach(d => { d.open = false; });
        text("modul-info", auswahl.kurz + " · Modul " + nummer + " von " + module.length + " · " + m.niveau + " · " + m.minuten + " Min.");
        bereich.querySelector("h1").textContent = m.titel;
        text("modul-ziel", m.ziel);
        quellenAnzeigen(m,herkunft);
        const lektion = el("modul-lektion");
        lektion.replaceChildren();
        m.lektion.forEach(absatz => zeile(lektion, "p", absatz));
        for (const teil of ["karte", "offen", "praxis"]) {
            text(teil + "-frage", m[teil].frage);
            text(teil + "-antwort", m[teil].antwort);
        }
        for (const teil of ["offen", "praxis"]) el(teil + "-text").value = entwuerfe.get(m.id)?.[teil] ?? "";
        text("praxis-titel", m.praxis.titel);
        text("praxis-kriterium", m.praxis.kriterium);
        document.querySelectorAll(".netz-uebung, .service-uebung, .betrieb-uebung").forEach(box => {
            box.hidden = box.id !== "uebung-" + m.praxis.uebung;
        });
        rechenhilfe(m);
        const naechstes = module[nummer];
        text("modul-naechstes", naechstes ? "Weiter zu " + naechstes.titel + " →" :
            (auswahl.abschluss ? "Zum " + auswahl.abschlussName + " →" : "Zum Lernstand →"));
        lernstandAnzeigen();
        bereichAnzeigen("modul-bereich", "lernweg-bereich");
        fokusAuf(bereich.querySelector("h1"), bereich);
    }

    function lernstandAnzeigen() {
        const stand = staende.get(aktiv.id);
        const n = stand.fehler.length;
        const gesamt = aktiv.fragen.length;
        const ergebnis = stand.punkte === null ? "Prüfe dein Wissen mit " + gesamt + " Fragen." :
            "Letzter Durchgang · " + stand.punkte + " von " + gesamt + " richtig.";
        text("modul-quizstand", ergebnis + (n ? " Schau dir die " +
            (n === 1 ? "offene Frage noch einmal an." : n + " offenen Fragen noch einmal an.") : ""));
        const hinweise = el("modul-hinweise");
        hinweise.replaceChildren();
        for (const id of stand.fehler) {
            const details = document.createElement("details");
            const frage = lernwegFragen.get(id);
            zeile(details, "summary", frage.frage);
            if (frage.beispiel) {
                const beispiel = document.createElement("figure");
                beispiel.className = "quiz-beispiel";
                beispielAnzeigen(beispiel, frage.beispiel);
                details.appendChild(beispiel);
            }
            zeile(details, "p", lernwegHinweise[id]);
            hinweise.appendChild(details);
        }
        text("modul-quiz", n || stand.punkte !== null ? "Quiz wiederholen" : "Modulquiz starten");
        text("modul-status", {
            "Verstanden": "Als verstanden markiert. Mit „Noch üben“ kannst du die Wiederholung wieder aktivieren.",
            "Begonnen": "Bestätige deinen Lernstand nach dem Vergleich mit den Lösungen.",
            "Wiederholen": n ? "Zum Wiederholen vorgemerkt. „Verstanden“ schließt das Modul ab und entfernt die offenen Hinweise. Dein Quizpunktestand bleibt erhalten."
                : "Zum Wiederholen vorgemerkt. Mit „Verstanden“ schließt du das Modul ab.",
            "Neue Version": "Die Inhalte wurden geändert. Dein bisheriger Lernstand bleibt erhalten. Prüfe das Lernziel erneut."
        }[stand.status]);
        warnen("modul-warnung", stand.warnung);
        uebersicht();
    }

    function quizStarten() {
        const m = aktiv;
        const stand = staende.get(m.id);
        aktiveFragen = m.fragen.map(id => lernwegFragen.get(id));
        kategorieTitel.textContent = "Lernpfad · " + m.titel;
        bereichAnzeigen("quiz-bereich", "lernweg-bereich");
        rueckkehr(el("modul-quiz"));
        quizBegleitung = {
            antwort(id, richtig) {
                // Ein Fehler zählt sofort, auch wenn der Durchgang vorzeitig endet.
                stand.antwort(id, richtig, aktuelleFrage + 1 === m.fragen.length ? punkte : null);
                warnen("quiz-modulhinweis", stand.warnung || (stand.status === "Wiederholen"
                    ? "Dieses Modul ist zum Wiederholen vorgemerkt." : ""));
                naechsteFrageButton.scrollIntoView({block: "nearest"});
                uebersicht();
            },
            abschluss(buttons) {
                const zurueck = knopf("Zur Einschätzung", () => {
                    rueckweg.click();
                    fokusAuf(el("modul-abschluss"));
                }, "ergebnis-button");
                buttons.appendChild(zurueck);
            }
        };
        quizWiederholen();
    }

    el("modul-naechstes").addEventListener("click", () => {
        const module = auswahl.module;
        const ziel = module[module.indexOf(aktiv) + 1];
        if (ziel) oeffnen(ziel);
        else {
            menueOeffnen("lernweg-bereich");
            if (auswahl.abschluss) abschlussOeffnen();
        }
    });
    el("modul-praxis-sprung").addEventListener("click", () => fokusAuf(el("praxis-titel")));
    el("modul-sprung").addEventListener("click", () => fokusAuf(el("modul-abschluss")));
    el("modul-quiz").addEventListener("click", quizStarten);
    for (const urteil of ["ueben", "verstanden"]) {
        el("modul-" + urteil).addEventListener("click", () => {
            staende.get(aktiv.id).bewerten(urteil);
            lernstandAnzeigen();
        });
    }
    lernSicherungEinrichten(lernSicherung(alleModule, staende), empfohlenesKapitel);
    empfohlenesKapitel();
})(lernpfad);
