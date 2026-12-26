// Der Entwurf bleibt im Dialog. Ausschließlich der Nutzer teilt den fertigen Text.
(() => {
    const element = id => document.getElementById("feedback-" + id);
    const dialog = element("dialog");
    const art = element("art");
    const nachricht = element("text");
    const kontext = element("kontext");
    const kopieren = element("kopieren");
    const status = element("status");
    const manuell = element("manuell");
    let stand = 0;

    function aktualisieren() {
        stand++;
        status.textContent = "";
        manuell.hidden = true;
        manuell.value = "";
        kopieren.disabled = !nachricht.value.trim();
    }

    function oeffnen() {
        const bereich = document.querySelector("section.bereich.aktiv");
        const version = document.querySelector(".marke small").textContent;
        let ort = bereich.id === "start-bereich" ? "Startseite" : bereich.querySelector("h1").textContent.trim();
        if (bereich.id === "quiz-bereich") {
            const frage = aktiveFragen[aktuelleFrage];
            ort += frage ? " · Frage " + frage.id : " · Auswertung";
        }
        kontext.textContent = version + " · " + ort;
        art.selectedIndex = 0;
        nachricht.value = "";
        aktualisieren();
        dialog.showModal();
    }

    for (const knopf of document.querySelectorAll(".feedback-start")) knopf.addEventListener("click", oeffnen);
    element("zu").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
        nachricht.value = "";
        kontext.textContent = "";
        aktualisieren();
    });
    nachricht.addEventListener("input", aktualisieren);
    art.addEventListener("change", aktualisieren);

    kopieren.addEventListener("click", async () => {
        const entwurf = stand;
        const text = ["FiSi-Lernapp · " + kontext.textContent, art.value, nachricht.value.trim()].join("\n");
        try {
            await navigator.clipboard.writeText(text);
            if (stand !== entwurf) return;
            manuell.hidden = true;
            status.textContent = "Kopiert. Jetzt kannst du den Text im Klassenchat einfügen.";
        } catch {
            // Lokale Dateien und manche Browser erlauben keinen Zugriff auf die Zwischenablage.
            if (stand !== entwurf) return;
            status.textContent = "Kopiere den markierten Text von Hand und füge ihn im Klassenchat ein.";
            manuell.value = text;
            manuell.hidden = false;
            manuell.focus();
            manuell.select();
        }
    });
})();
