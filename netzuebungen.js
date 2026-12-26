// Geprüft werden ausschließlich strukturierte Übungsfelder. Freitexte, Quiz und Lernstand bleiben unabhängig.
function ipv6Gruppen(adresse) {
    // Reine Hex-Schreibweise. Ein einziges :: darf eine oder mehrere Nullgruppen vertreten.
    const teile = adresse.split("::");
    if (teile.length > 2) return null;
    const zerlegen = teil => teil ? teil.split(":") : [];
    const links = zerlegen(teile[0]);
    const rechts = zerlegen(teile[1]);
    const fehlend = 8 - links.length - rechts.length;
    if (teile.length === 1 ? fehlend !== 0 : fehlend < 1) return null;
    const gruppen = [...links, ...Array(fehlend).fill("0"), ...rechts];
    if (!gruppen.every(g => /^[0-9a-f]{1,4}$/i.test(g))) return null;
    return gruppen.map(g => parseInt(g, 16));
}

// Bei den vorgegebenen /48- bis /60-Blöcken ändert sich nur die vierte Gruppe.
function ipv6Aufteilung(block) {
    const teile = block.split("/");
    const [adresse, laenge] = teile;
    const gruppen = ipv6Gruppen(adresse);
    const bits = 64 - Number(laenge);
    const anzahl = 2 ** bits;
    if (!gruppen || !["48","56","60"].includes(laenge) || gruppen[3] % anzahl !== 0 ||
        gruppen.slice(4).some(Boolean) || teile.length !== 2) {
        throw Error("Ungültiges Ausgangspräfix für die IPv6-Übung.");
    }
    const letztes = [...gruppen];
    letztes[3] += anzahl - 1;
    return {bits, anzahl, erstes:gruppen, letztes};
}

function ipv6Pruefen(plan, feld, eingabe) {
    const wert = eingabe.trim();
    if (!wert) return "Angabe fehlt.";
    if (feld === "anzahl") {
        const zahl = /^[1-9]\d{0,2}\.\d{3}$/.test(wert) ? wert.replace(".", "") : wert;
        if (!/^\d+$/.test(zahl)) return "Gib eine ganze Zahl ein.";
        return Number(zahl) === plan.anzahl ? "" :
            "Zähle die " + plan.bits + " zusätzlichen Netzbits und berechne 2 hoch " + plan.bits + ".";
    }
    if (!wert.endsWith("/64")) return "Schließe die Netzadresse mit /64 ab.";
    const gruppen = ipv6Gruppen(wert.slice(0,-3));
    if (!gruppen) return "Prüfe die Hexadezimalgruppen und die Position von ::.";
    if (gruppen.slice(4).some(Boolean)) return "Die letzten 64 Bit der Netzadresse müssen null sein.";
    if (gruppen.slice(0,3).some((g,i) => g !== plan.erstes[i])) return "Die ersten drei Gruppen bleiben unverändert.";
    if (gruppen[3] === plan[feld][3]) return "";
    return feld === "erstes" ? "Setze alle zusätzlichen Netzbits auf null." :
        "Setze alle zusätzlichen Netzbits auf eins. Die vierte Gruppe ist hexadezimal.";
}

(function netzuebungenEinrichten() {
    const el = id => document.getElementById(id);
    const ziele = document.querySelectorAll("[data-paket-ziel]");
    function paketweg(ziel) {
        el("uebung-paketweg").dataset.empfaenger = ziel;
        ziele.forEach(b => { b.ariaPressed = String(b.dataset.paketZiel === ziel); });
        el("paket-erklaerung").textContent = ziel === "B"
            ? "A → Switch → B. Der Switch kennt B an Port 2. Der Frame bleibt in VLAN 10."
            : "A → Switch → Router → Switch → C. Port 5 führt den Verkehr zum Gateway in VLAN 10 und zurück in VLAN 20. Der neue Frame geht an Port 3.";
    }
    ziele.forEach(b => b.addEventListener("click", () => paketweg(b.dataset.paketZiel)));
    paketweg("B");

    const block = el("ipv6-block");
    const felder = {anzahl:"Anzahl", erstes:"Erstes Netz", letztes:"Letztes Netz"};
    const eingaben = new Map();
    const feld = name => el("ipv6-" + name);
    let aktuellerBlock;
    function rueckmeldung(name, meldung = null) {
        const tipp = el("ipv6-" + name + "-tipp");
        tipp.textContent = meldung === null ? "" : felder[name] + " – " + (meldung || "Richtig.");
        tipp.dataset.fehler = String(!!meldung);
        feld(name).ariaInvalid = meldung ? "true" : null;
    }
    function blockAnzeigen() {
        if (aktuellerBlock) {
            eingaben.set(aktuellerBlock, Object.fromEntries(Object.keys(felder).map(name => [name, feld(name).value])));
        }
        aktuellerBlock = block.value;
        const plan = ipv6Aufteilung(aktuellerBlock);
        for (const name of Object.keys(felder)) {
            feld(name).value = eingaben.get(aktuellerBlock)?.[name] ?? "";
            rueckmeldung(name);
        }
        const kurz = gruppen => gruppen.slice(0, gruppen[3] ? 4 : 3).map(g => g.toString(16)).join(":") + "::/64";
        const vierte = gruppen => gruppen[3].toString(16).padStart(4, "0");
        const stellen = plan.bits / 4;
        el("ipv6-loesung").open = false;
        el("ipv6-loesung").querySelector("p").textContent =
            "64 − " + (64 - plan.bits) + " = " + plan.bits + " zusätzliche Netzbits. 2 hoch " + plan.bits +
            " ergibt " + plan.anzahl.toLocaleString("de-DE") + " Teilnetze.\n" +
            "Eine Hexadezimalstelle umfasst vier Bit. In der vierten Gruppe " +
            (stellen === 1 ? "variiert die letzte Stelle" : "variieren die letzten " + stellen + " Stellen") +
            " von " + "0".repeat(stellen) + " bis " + "f".repeat(stellen) + ". " +
            "Die Gruppe läuft also von " + vierte(plan.erstes) + " bis " + vierte(plan.letztes) + ".\n" +
            "Erstes Netz – " + kurz(plan.erstes) +
            "\nLetztes Netz – " + kurz(plan.letztes);
    }
    block.addEventListener("change", blockAnzeigen);
    for (const name of Object.keys(felder)) {
        feld(name).addEventListener("input", () => rueckmeldung(name));
    }
    el("uebung-ipv6").addEventListener("submit", event => {
        event.preventDefault();
        const plan = ipv6Aufteilung(block.value);
        for (const name of Object.keys(felder)) rueckmeldung(name, ipv6Pruefen(plan, name, feld(name).value));
    });
    el("ipv6-leeren").addEventListener("click", () => {
        eingaben.delete(aktuellerBlock);
        aktuellerBlock = null;
        blockAnzeigen();
        feld("anzahl").focus();
    });
    blockAnzeigen();

    // Die Messwerte stammen ausschließlich aus diesem Szenario. Die dritte Verbindung ist absichtlich offen.
    const tests = [
        ["Gast → Gäste-DNS", true, true],
        ["Gast → öffentliche Webseite", true, true],
        ["Gast → interne Lernplattform", false, true],
        ["Gast → Verwaltung des Access Points", false, false],
        ["Schule → interne Lernplattform", true, true]
    ];
    const zeilen = tests.map(([name, erlaubt, erreicht], index) => {
        const tr = document.createElement("tr");
        const titel = tr.appendChild(document.createElement("th"));
        titel.scope = "row";
        titel.textContent = name;
        const wahl = tr.appendChild(document.createElement("td")).appendChild(document.createElement("select"));
        wahl.id = "wlan-regel-" + index;
        wahl.ariaLabel = "Soll für " + name;
        for (const [wert, text] of [["","Wählen"],["ja","Erlauben"],["nein","Sperren"]]) {
            const option = document.createElement("option");
            option.value = wert;
            option.textContent = text;
            wahl.appendChild(option);
        }
        const ist = tr.appendChild(document.createElement("td"));
        const hinweis = titel.appendChild(document.createElement("span"));
        el("wlan-wege").appendChild(tr);
        wahl.addEventListener("change", () => auswertungLeeren(false));
        return {wahl, ist, hinweis, erlaubt, erreicht};
    });
    function auswertungLeeren(loeschen) {
        for (const z of zeilen) {
            if (loeschen) z.wahl.value = "";
            z.ist.textContent = "–";
            z.ist.dataset.fehler = "false";
            z.hinweis.textContent = "";
            z.wahl.ariaInvalid = null;
        }
        el("wlan-feedback").textContent = "";
    }
    auswertungLeeren(true);
    el("uebung-wlan").addEventListener("submit", event => {
        event.preventDefault();
        let richtig = 0;
        for (const z of zeilen) {
            const passt = z.wahl.value === (z.erlaubt ? "ja" : "nein");
            if (passt) richtig++;
            z.wahl.ariaInvalid = String(!passt);
            z.hinweis.textContent = passt ? "" : z.wahl.value ? "Soll überprüfen" : "Bitte wählen";
            z.ist.textContent = z.erreicht ? "Erreichbar" : "Blockiert";
            z.ist.dataset.fehler = String(z.erlaubt !== z.erreicht);
            if (z.erlaubt !== z.erreicht) z.ist.textContent += " · Abweichung";
        }
        el("wlan-feedback").textContent = richtig + " von " + zeilen.length + " Regeln richtig. " +
            (richtig === zeilen.length ? "Die Gäste erreichen die interne Lernplattform trotzdem. Welche Gegenprobe zeigt, ob die Trennung nach der Korrektur funktioniert?" :
                "Vergleiche deine Vorgaben mit dem Auftrag. Die Messwerte zeigen den tatsächlichen Zustand im Beispiel.");
    });
    el("wlan-leeren").addEventListener("click", () => {
        auswertungLeeren(true);
        zeilen[0].wahl.focus();
    });
})();
