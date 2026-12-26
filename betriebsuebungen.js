// Alle Zeiten der drei Beispiele sind Minuten seit Mitternacht desselben Tages.
function wiederanlauf(stand, ausfall, ende) {
    const alter = ausfall - stand;
    const dauer = ende - ausfall;
    const rpo = alter <= 240;
    const rto = dauer <= 60;
    return {alter, dauer, ziel:rpo ? (rto ? "beide" : "rpo") : (rto ? "rto" : "keines")};
}

(function betriebEinrichten() {
    const el = id => document.getElementById(id);
    function zeile(parent, tag, text = "") {
        const node = document.createElement(tag);
        node.textContent = text;
        return parent.appendChild(node);
    }

    // Dieselbe Auswertung für Zahlen und Auswahlfelder. Entwürfe bleiben im offenen Tab.
    function uebung(name, felder, auftrag) {
        const box = el(name + "-felder");
        const form = box.parentElement;
        const auswahl = el(name + "-fall");
        const info = form.querySelector('[role="status"]');
        const entwuerfe = new Map();
        let aktuell, plan;
        const zeilen = felder.map(([id, frage, optionen]) => {
            const reihe = zeile(box,"div");
            reihe.classList.add("betrieb-zeile");
            const label = zeile(reihe,"label",frage);
            const feld = zeile(reihe,optionen ? "select" : "input");
            feld.id = name + "-" + id;
            label.htmlFor = feld.id;
            if (optionen) {
                zeile(feld,"option","Wählen").value = "";
                for (const [wert,titel] of Object.entries(optionen)) zeile(feld,"option",titel).value = wert;
            } else {
                feld.inputMode = "numeric";
                feld.maxLength = 6;
            }
            const tipp = zeile(reihe,"small");
            tipp.id = feld.id + "-tipp";
            feld.setAttribute("aria-describedby",tipp.id);
            feld.addEventListener(optionen ? "change" : "input", hinweiseLeeren);
            return {feld,tipp};
        });

        function hinweiseLeeren() {
            info.textContent = "";
            for (const {feld,tipp} of zeilen) {
                feld.ariaInvalid = null;
                tipp.textContent = "";
            }
        }
        function anzeigen() {
            if (aktuell) entwuerfe.set(aktuell,zeilen.map(z => z.feld.value));
            aktuell = auswahl?.value;
            plan = auftrag(aktuell);
            zeilen.forEach(({feld},i) => { feld.value = entwuerfe.get(aktuell)?.[i] ?? ""; });
            hinweiseLeeren();
        }
        auswahl?.addEventListener("change",anzeigen);
        form.querySelector(".betrieb-reset").addEventListener("click",() => {
            entwuerfe.delete(aktuell);
            for (const {feld} of zeilen) feld.value = "";
            hinweiseLeeren();
            zeilen[0].feld.focus();
        });
        form.addEventListener("submit",event => {
            event.preventDefault();
            let richtig = 0;
            zeilen.forEach(({feld,tipp},i) => {
                const wert = feld.value.trim();
                const soll = plan.soll[i];
                const passt = typeof soll === "number" ? /^\d+$/.test(wert) && Number(wert) === soll : wert === soll;
                if (passt) richtig++;
                feld.ariaInvalid = String(!passt);
                tipp.textContent = passt ? (plan.ist ? "✓ Soll stimmt." : "✓ Richtig.") : wert ? plan.tipps[i] : "Bitte ausfüllen.";
                if (plan.ist) {
                    const abweichung = plan.ist[i] !== soll;
                    const messwert = plan.ist[i] === "ja" ? "Zugriff erlaubt" : "Zugriff abgelehnt";
                    const hinweis = zeile(tipp,"span","Ist · " + messwert + (abweichung ? " · Abweichung" : ""));
                    hinweis.dataset.fehler = String(abweichung);
                }
            });
            const ok = richtig === zeilen.length;
            info.dataset.fehler = String(!ok);
            info.textContent = richtig + " von " + zeilen.length + " richtig. " +
                (ok ? plan.erfolg : "Prüfe die Hinweise bei deinen Antworten.");
        });
        anzeigen();
    }

    const rollen = {ad:"AD DS",datei:"Dateidienst",dns:"DNS",kerberos:"Kerberos",ldap:"LDAP"};
    uebung("rollen",[
        ["verzeichnis","Konten und Gruppen der Domäne zentral verwalten",rollen],
        ["suche","Die Adresse des Dateiservers über seinen Namen finden",rollen],
        ["identitaet","Die Identität mit einem Dienstticket nachweisen",rollen],
        ["abfrage","Verzeichnisdaten über ein Zugriffsprotokoll abfragen",rollen],
        ["ordner","Die Inventarliste in einer Freigabe bereitstellen",rollen]
    ],() => ({
        soll:["ad","dns","kerberos","ldap","datei"],
        tipps:[
            "Gesucht ist der Verzeichnisdienst der Windows-Domäne.",
            "Welcher Dienst übersetzt einen Hostnamen in eine IP-Adresse?",
            "Gefragt ist das Authentifizierungsprotokoll, das mit Tickets arbeitet.",
            "Gesucht ist das Protokoll zum Lesen der Verzeichnisobjekte.",
            "Welcher Dienst stellt die Dateien selbst zur Verfügung?"
        ],
        erfolg:"Der Server ist gefunden und die Identität bestätigt. Ob du schreiben darfst, hängt jetzt von den Rechten ab."
    }));

    const zugriff = {ja:"Erlauben",nein:"Sperren"};
    uebung("rechte",[
        ["support-lesen","test-support · Lesen",zugriff],
        ["support-schreiben","test-support · Schreiben",zugriff],
        ["inventar-lesen","test-inventar · Lesen",zugriff],
        ["inventar-schreiben","test-inventar · Schreiben",zugriff]
    ],() => ({
        soll:["ja","nein","ja","ja"],
        ist:["ja","nein","ja","nein"],
        tipps:["Der Support braucht die Liste zur Auskunft.","Änderungen sind dem Inventarteam vorbehalten.",
            "Das Inventarteam muss die Liste öffnen können.","Das Inventarteam soll Änderungen speichern können."],
        erfolg:"Deine Vorgaben stimmen. Die Schreibprobe von test-inventar scheitert trotzdem. Welche zwei Berechtigungsebenen prüfst du?"
    }));

    uebung("speicher",[
        ["kapazitaet","Nutzbare Kapazität in TB"],
        ["ausfall","Wie viele Laufwerke dürfen gleichzeitig ausfallen?"],
        ["ordner","Woher bekommst du den gelöschten Ordner?",
            {raid:"RAID neu aufbauen",backup:"Stand vor der Löschung",neustart:"Server neu starten"}]
    ],() => ({
        soll:[6,1,"backup"],
        tipps:["Ziehe die Kapazität eines Laufwerks für die Parität ab.",
            "RAID 5 bietet einfache Parität. Wie viele Ausfälle fängt sie auf?",
            "Die Löschung betrifft den aktuellen Stand. Du brauchst einen früheren Datenstand."],
        erfolg:"6 TB sind nutzbar. Wähle für den Restore zunächst ein getrenntes Ziel und prüfe dort Inhalt und Rechte."
    }));

    const versuche = {a:[540,840,885], b:[795,840,905], c:[600,840,900]};
    const uhr = minuten => [Math.floor(minuten / 60),minuten % 60].map(n => String(n).padStart(2,"0")).join(":");
    const ziele = {beide:"Beide Ziele",rpo:"Nur das RPO",rto:"Nur das RTO",keines:"Keines der Ziele"};
    uebung("restore",[
        ["alter","Alter des Datenstands in Minuten"],
        ["dauer","Wiederanlaufzeit in Minuten"],
        ["ziel","Welche Ziele sind eingehalten?",ziele]
    ],id => {
        const zeiten = versuche[id];
        ["stand","ausfall","ende"].forEach((name,i) => { el("restore-"+name).textContent = uhr(zeiten[i]); });
        const {alter,dauer,ziel} = wiederanlauf(...zeiten);
        return {
            soll:[alter,dauer,ziel],
            tipps:["Rechne vom Ausfall zurück zum Datenstand. Eine Stunde hat 60 Minuten.",
                "Miss die Zeit vom Ausfall bis zum bestandenen Funktionstest.",
                "Vergleiche das Alter mit 240 Minuten und die Dauer mit 60 Minuten. Gleichheit ist zulässig."],
            erfolg:"Datenstand " + alter + " min · Wiederanlauf " + dauer + " min. " +
                (ziel === "beide" ? "Beide Werte liegen genau auf der zulässigen Grenze." :
                    ziel === "rpo" ? "Die Daten sind aktuell genug. Der Wiederanlauf dauert zu lange." :
                    "Der Wiederanlauf ist schnell genug. Der Datenstand ist zu alt.")
        };
    });

    // Vorgegebene Lehrbeispiele. Hier findet keine Zertifikatsprüfung an echten Servern statt.
    const faelle = {
        portal:  {host:"portal", san:"*", ende:2027, vertraut:true, passt:true},
        dateien: {host:"dateien", san:"portal", ende:2027, vertraut:true, passt:false},
        kurse:   {host:"kurse", san:"kurse", ende:2026, vertraut:true, passt:true},
        hilfe:   {host:"hilfe", san:"hilfe", ende:2027, vertraut:false, passt:true}
    };
    const pruefung = {ja:"Ja",nein:"Nein"};
    uebung("tls",[
        ["abgleich","Ist der Zielname abgedeckt?",pruefung],
        ["datum","Liegt der Prüftag im Gültigkeitszeitraum?",pruefung],
        ["pfad","Führt der Pfad zu einem Vertrauensanker?",pruefung],
        ["entscheidung","Was tust du im Beispiel?",{weiter:"Aufruf fortsetzen",stopp:"Stoppen und klären"}]
    ],id => {
        const f = faelle[id];
        el("tls-name").textContent = f.host + ".schule.example";
        el("tls-san").textContent = f.san + ".schule.example";
        el("tls-zeitraum").textContent = "01.07.2026 bis 30.06." + f.ende;
        el("tls-kette").textContent = f.vertraut ? "Pfad zu einer vertrauenswürdigen Stammzertifizierungsstelle" : "Keine vertrauenswürdige Stammzertifizierungsstelle gefunden";
        const merkmale = [f.passt, f.ende === 2027, f.vertraut];
        const ok = merkmale.every(Boolean);
        const grund = ["Der Name im Zertifikat passt nicht zum aufgerufenen Ziel.",
            "Das Zertifikat ist am Prüftag abgelaufen.","Das Testgerät kann keine vertrauenswürdige Kette bilden."];
        return {
            soll:[...merkmale.map(passt => passt ? "ja" : "nein"),ok ? "weiter" : "stopp"],
            tipps:["Vergleiche den vollständigen Namen mit dem SAN. Der Stern vertritt hier genau eine Ebene.",
                "Prüfe, ob der 15. März 2027 zwischen Beginn und Ende liegt.",
                "Achte darauf, ob das Testgerät der ausstellenden Zertifizierungsstelle über eine gültige Kette vertraut.",
                "Nur wenn alle drei Merkmale passen, darf der Aufruf in diesem Beispiel fortgesetzt werden."],
            erfolg:ok ? "Der Platzhalter deckt portal.schule.example ab. Über die Seriosität der Inhalte sagt das nichts aus." :
                grund[merkmale.indexOf(false)] + " Bis zur Klärung keine Anmeldedaten eingeben."
        };
    });
    datenschutzUebungen(uebung);
    datenbankUebungen(uebung);
    arbeitsweltUebung(uebung);
})();
