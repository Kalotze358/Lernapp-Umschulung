// Die Uhr misst aktive Übungszeit über Zeitstempel. Sie benötigt keine Medienberechtigung.
function vortragsUhr(jetzt) {
    let stand="bereit", bisher=0, beginn=0;
    function lesen() {
        const dauer=bisher+(stand==="laeuft" ? jetzt()-beginn : 0);
        const rest=90000-dauer;
        const sekunden=Math.ceil((stand==="beendet" ? dauer : Math.abs(rest))/1000);
        const zeit=[Math.floor(sekunden/60),sekunden%60].map(n=>String(n).padStart(2,"0")).join(":");
        return {stand,dauer,zeit:(stand!=="beendet" && rest<0 ? "+" : "")+zeit,ueberzogen:rest<0};
    }
    function aktion(name) {
        if (name==="reset") {
            stand="bereit";
            bisher=0;
        } else if (name==="start" && (stand==="bereit" || stand==="pause")) {
            beginn=jetzt();
            stand="laeuft";
        } else if (name==="pause" && stand==="laeuft") {
            bisher=lesen().dauer;
            stand="pause";
        } else if (name==="ende" && (stand==="laeuft" || stand==="pause")) {
            bisher=lesen().dauer;
            stand="beendet";
        }
        return lesen();
    }
    return {lesen,aktion};
}

(function fachgespraechEinrichten(){
    const el = id=>document.getElementById(id);
    const uhr=vortragsUhr(()=>performance.now());
    const start=el("vortrag-start"), ende=el("vortrag-ende"), info=el("vortrag-status");
    const bereich=el("modul-bereich"), aufgabe=el("uebung-vortrag");
    const thema=el("vortrag-thema"), antwort=el("vortrag-antwort");
    const checks=el("vortrag-check").querySelectorAll("input");
    const fragen = {
        budget:[
            "Was würden Sie bei weniger Startkapital anders machen?",
            "Ich würde den gehosteten Dienst prüfen. Er kostet anfangs 300 € weniger und spart über zwölf Monate 120 €. Über zwei Jahre ist er 60 € teurer. Ohne bestandenen Rollentest scheidet er aus. Dann brauche ich eine andere geeignete Variante."
        ],
        rollen:[
            "Warum haben Sie sich für Gruppenrechte entschieden?",
            "Bei einem Rollenwechsel kann ich die Mitgliedschaft zentral ändern. Im Nachtest durfte der Helpdesk den Raum ändern, das Lesekonto wurde abgewiesen. Das belegt nur die geprüften Rollen. Der Betrieb muss die Mitgliedschaften weiterhin regelmäßig kontrollieren."
        ],
        restore:[
            "Der Restore dauerte 12 Minuten bei einem Ziel von 20 Minuten. Was belegt dieser Einzeltest?",
            "Mit geprüftem Inhalt lag dieser Test acht Minuten unter dem Ziel. Für einen Vergleich brauche ich Datenmenge, Umgebung, Sicherungsstand und Messverfahren. Unter anderer Last kann das Ergebnis abweichen."
        ],
        last:[
            "Wie viele Nutzer können gleichzeitig mit der Lösung arbeiten?",
            "Dafür fehlt eine Lastmessung. Die Funktionstests mit zwei Konten zeigen die Rollenrechte. Ich würde mit repräsentativen Daten und typischen Zugriffen die Parallelität erhöhen und Antwortzeiten und Fehler gegen vereinbarte Grenzwerte prüfen."
        ]
    };
    const entwuerfe=new Map();
    let aktuell, intervall;

    function bilanz() {
        const anzahl=Array.from(checks).filter(feld=>feld.checked).length;
        const {stand,dauer,ueberzogen}=uhr.lesen();
        const zeit=stand==="beendet" && dauer===0 ? "Keine Zeit gemessen." :
            stand==="beendet" ? (ueberzogen ? "Zeit überschritten." : "Übungszeit eingehalten.") :
            stand==="bereit" ? "Keine Zeitmessung." : "Zeitmessung noch offen.";
        el("vortrag-bilanz").textContent=anzahl+" von 4 Kriterien selbst bestätigt. "+zeit;
    }
    function frageLaden() {
        if (aktuell) entwuerfe.set(aktuell,{text:antwort.value,wahl:Array.from(checks,c=>c.checked)});
        aktuell=thema.value;
        const entwurf=entwuerfe.get(aktuell);
        el("vortrag-frage").textContent=fragen[aktuell][0];
        el("vortrag-beispiel").textContent=fragen[aktuell][1];
        el("vortrag-vergleich").open=false;
        antwort.value=entwurf?.text ?? "";
        checks.forEach((feld,i)=>{feld.checked=entwurf?.wahl[i] ?? false;});
        bilanz();
    }
    function anzeigen(s) {
        el("vortrag-zeit").textContent=s.zeit;
        el("vortrag-zeit").dataset.fehler=String(s.ueberzogen);
        el("vortrag-balken").value=Math.min(90000,s.dauer);
        el("vortrag-phase").textContent={
            bereit:"90 Sekunden üben",laeuft:s.ueberzogen ? "Über der Zielzeit" : "Verbleibende Zeit",
            pause:"Pausiert",beendet:"Übungsdauer"
        }[s.stand];
    }
    function schalten(aktion,automatisch=false) {
        const s=uhr.aktion(aktion);
        clearInterval(intervall);
        if (s.stand==="laeuft") intervall=setInterval(()=>anzeigen(uhr.lesen()),200);
        anzeigen(s);
        const fertig=s.stand==="beendet";
        start.textContent=s.stand==="laeuft" ? "Pause" : s.stand==="pause" ? "Fortsetzen" : "Starten";
        start.disabled=fertig;
        ende.disabled=fertig || s.stand==="bereit";
        info.dataset.fehler=String(fertig && s.ueberzogen);
        info.textContent=fertig && !s.dauer ? "Keine Zeit gemessen. Setze die Uhr zurück und starte erneut." :
            fertig ? "Übungsdauer · "+Math.ceil(s.dauer/1000)+" Sekunden. "+
            (s.ueberzogen ? "Zielzeit überschritten. Kürze ein Detail und behalte den Testbeleg." : "Innerhalb der Übungszeit.") :
            automatisch ? "Beim Wechsel automatisch pausiert." : "";
        bilanz();
        if (fertig) el("vortrag-reset").focus({preventScroll:true});
    }
    start.addEventListener("click",()=>schalten(uhr.lesen().stand==="laeuft" ? "pause" : "start"));
    ende.addEventListener("click",()=>schalten("ende"));
    el("vortrag-reset").addEventListener("click",()=>{schalten("reset");start.focus();});
    function beimWechsel() {
        if (uhr.lesen().stand==="laeuft" && (document.hidden || aufgabe.hidden || !bereich.classList.contains("aktiv"))) {
            schalten("pause",true);
        }
    }
    document.addEventListener("visibilitychange",beimWechsel);
    if (window.MutationObserver) {
        const wechsel=new MutationObserver(beimWechsel);
        wechsel.observe(bereich,{attributes:true,attributeFilter:["class"]});
        wechsel.observe(aufgabe,{attributes:true,attributeFilter:["hidden"]});
    }
    thema.addEventListener("change",frageLaden);
    checks.forEach(feld=>feld.addEventListener("change",bilanz));
    frageLaden();
})();
