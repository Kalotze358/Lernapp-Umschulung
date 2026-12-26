// Praxisfall 07 · Feste Messpunkte im Schullabor. Die Werte werden nur lokal berechnet.
const netzTickets={
    a:{
        meldung:"„In Raum B geht das Lernportal nicht mehr. Nebenan läuft es.“ PC B hängt an Switch 2. PC A an Switch 1 nutzt dasselbe VLAN 20. Ein Gerät in VLAN 10 an Switch 2 hat weiterhin Verbindung.",
        fehler:"trunk",
        vorher:["client","port","trunk","ping","vergleich","kontrolle","portal"],
        nachher:["ping","portal","kontrolle"],
        hinweis:"Beginne mit IP und Link an PC B, dann prüfe Port 8 und den Trunk. So trennst du ein lokales Anschlussproblem von einem Fehler auf der gemeinsamen Leitung. Vergleiche beide PCs und das Kontrollgerät.",
        korrektur:"Switch 2 lässt auf Port 24 jetzt zusätzlich VLAN 20 getaggt durch. VLAN 10 bleibt unverändert.",
        ziel:"Erreicht PC B jetzt Gateway und Portal? Funktioniert VLAN 10 weiterhin?",
        beispiel:"Ich prüfe IP und Link, die Zuordnung von Port 8 und dann beide Trunk-Enden. So grenze ich den Fehler bis zur ersten Abweichung ein. PC A erreicht dasselbe Gateway und Portal. Das spricht gegen einen Ausfall des Servers. VLAN 10 kommt über die Leitung, VLAN 20 fehlt auf Port 24 von Switch 2. Ich ergänze dort VLAN 20. Danach antwortet das Gateway an PC B und das Portal lädt. Der Vergleich in VLAN 10 gelingt weiterhin."
    },
    b:{
        meldung:"„Das Lernportal lädt in beiden Räumen nicht. Andere interne Seiten gehen.“ Die PCs A und B liegen in VLAN 20 an verschiedenen Switches. Prüfe, wie weit die Verbindung zum Portal reicht.",
        fehler:"route",
        vorher:["client","ping","vergleich","dns","tcp","route","portal"],
        nachher:["route","tcp","portal"],
        hinweis:"Prüfe zuerst IP und Link, die lokale Gateway-Antwort und den zweiten PC. Vergleiche DNS und TCP per IP. Welche der passenden Routen ist für das Portal am genauesten? Prüfe auch das zweite Ziel im /16.",
        korrektur:"Das Gateway kennt wieder 10.20.30.0/24 über C. Die vorhandene Route 10.20.0.0/16 über B bleibt bestehen.",
        ziel:"Prüfe die Wege für beide Zieladressen. Teste danach TCP per IP und den Portalaufruf per Name.",
        beispiel:"Ich prüfe die PC-Konfiguration, den Weg zum Gateway und PC A. Beide PCs erreichen das Gateway, beide scheitern am Portal. DNS liefert die richtige IP und auch TCP direkt zur IP scheitert. Für 10.20.30.9 greift die /16-Route über B. Dem Gateway fehlt die genauere /24-Route über C. Nach der Ergänzung nutzt nur das Portalnetz C. Für 10.20.8.9 bleibt B zuständig. TCP 443 und der HTTPS-Aufruf gelingen wieder."
    }
};

const netzMesspunkte={
    client:"PC B · IP und Link",port:"Port 8",trunk:"Trunk",route:"Routen",portal:"Portal",
    ping:"Gateway",vergleich:"PC A",kontrolle:"VLAN 10",dns:"DNS",tcp:"TCP 443"
};

// Routingtabelle aus NET_03, A9. Das längste passende Präfix gewinnt.
// Alle Adressen und Präfixe in diesem Modell sind fest vorgegeben.
const netzRouten=[
    ["10.0.0.0",8,"A"],["10.20.0.0",16,"B"],["10.20.30.0",24,"C"],["0.0.0.0",0,"D"]
];
function netzZielroute(ip,routen) {
    const zahl=adresse=>adresse.split(".").reduce((n,teil)=>n*256+Number(teil),0);
    const ziel=zahl(ip);
    let beste=null;
    for (const route of routen) {
        const [netz,laenge]=route;
        const block=2**(32-laenge);
        if (Math.floor(ziel/block)===Math.floor(zahl(netz)/block) && (!beste || laenge>beste[1])) beste=route;
    }
    return beste;
}

function netzMesswerte(ticket,korrigiert) {
    const lokal=korrigiert || ticket.fehler!=="trunk";
    const routen=netzRouten.filter(r=>korrigiert || ticket.fehler!=="route" || r[2]!=="C");
    const server=netzZielroute("10.20.30.9",routen), intern=netzZielroute("10.20.8.9",routen);
    const weg=server[2]==="C";
    const eintrag=(ok,text)=>({ok,text});
    return {
        client:eintrag(true,"PC B hat 192.0.2.22/26. Gateway und DNS sind auf 192.0.2.1 gesetzt. Link aktiv mit 1 Gbit/s."),
        port:eintrag(true,"Switch 2 lernt die MAC-Adresse von PC B auf Port 8. Der Access-Port ist aktiv und gehört zu VLAN 20."),
        trunk:eintrag(lokal,"Port 24 ist auf beiden Seiten aktiv. VLAN 10 und 20 sind auf beiden Switches angelegt. Getaggt erlaubt auf Switch 1 sind 10 und 20, auf Switch 2 "+(lokal?"ebenfalls 10 und 20.":"nur 10.")),
        ping:eintrag(lokal,lokal?"PC B erhält 4 von 4 Antworten von 192.0.2.1.":"PC B erhält keine der vier Antworten von 192.0.2.1. Auch die lokale ARP-Anfrage nach dem Gateway bleibt unbeantwortet."),
        vergleich:eintrag(weg,"PC A (192.0.2.21/26) an Switch 1 erreicht dasselbe Gateway. "+(weg?"Das Portal lädt hier vollständig.":"Auch hier antwortet das Portal nicht.")),
        kontrolle:eintrag(true,"Das Kontrollgerät an Switch 2 in VLAN 10 erhält 4 von 4 Antworten von 192.0.2.65 über dieselbe Leitung zwischen den Switches."),
        dns:eintrag(lokal,lokal?"192.0.2.1 liefert für portal.example die Adresse 10.20.30.9.":"Zeitüberschreitung bei der Anfrage an 192.0.2.1. Die Erreichbarkeit des DNS-Servers ist noch zu klären."),
        tcp:eintrag(lokal && weg,lokal && weg?"PC B kann eine TCP-Verbindung zu 10.20.30.9 auf Port 443 aufbauen.":"PC B erhält auf Port 443 von 10.20.30.9 keine Antwort. Dieser Test verwendet direkt die IP-Adresse."),
        route:eintrag(weg && intern[2]==="B","Routingtabelle am Gateway\n"+routen.map(([netz,prefix,router])=>netz+"/"+prefix+" → "+router).join("\n")+
            "\n\nGewählter Weg\n10.20.30.9 → "+server[2]+" (/"+server[1]+")\n10.20.8.9 → "+intern[2]+" (/"+intern[1]+")"),
        portal:eintrag(lokal && weg,!lokal?"Der HTTPS-Aufruf bricht schon bei der Namensauflösung ab. Es kommt keine Verbindung zum Server zustande.":
            weg?"PC B öffnet portal.example über HTTPS. Die Anmeldeseite lädt vollständig (HTTP 200).":"PC B löst portal.example zu 10.20.30.9 auf. Beim Aufbau der Verbindung läuft die Zeit ab.")
    };
}

function netzVersuch() {
    return {vorher:[],nachher:[],gewechselt:false,aktiv:"",ursache:"",aenderung:"",notiz:"",feedback:""};
}
function netzStand(ticket,versuch) {
    const phase=versuch.gewechselt?"nachher":"vorher";
    const offen=ticket[phase].filter(id=>!versuch[phase].includes(id));
    const fertig=versuch.gewechselt && !offen.length;
    return {phase,offen,fertig};
}

function netzPrueffolge(ticket,messungen) {
    if (messungen.length<3) return "Wähle drei unterschiedliche Prüfungen für eine Rückmeldung zur Reihenfolge.";
    const start=messungen.slice(0,3);
    if (start.every((id,i)=>id===ticket.vorher[i])) return "Deine Reihenfolge passt zum Prüfplan. "+ticket.hinweis;
    if (start.includes("route") && !start.slice(0,start.indexOf("route")).includes("ping")) {
        return "Du hast die Routingtabelle früh geprüft. Prüfe zuerst, ob der PC sein lokales Gateway erreicht. Fehlt schon dieser Kontakt, erklärt eine Route ins Zielnetz den lokalen Ausfall nicht.";
    }
    if (start.includes("portal") || start.includes("tcp") || start.includes("dns")) {
        return "Du hast den Dienst oder eine seiner Voraussetzungen früh getestet. Das hilft, die Meldung nachzustellen. Eine Zeitüberschreitung kann auch am lokalen Netz liegen. "+ticket.hinweis;
    }
    return "Vergleiche deine Auswahl mit einem möglichen Prüfweg. "+ticket.hinweis;
}

function netzDiagnosePruefen(ticket,versuch) {
    const {offen}=netzStand(ticket,versuch);
    if (offen.length) return "Für den Vergleich fehlen noch Messungen. Prüfe "+offen.map(id=>netzMesspunkte[id]).join(", ")+".";
    const {ursache,aenderung}=versuch;
    if (!ursache || !aenderung) return "Wähle die vermutete Ursache und eine passende Maßnahme.";
    if (ursache!==ticket.fehler) {
        const gruende={
            port:"An Port 8 stimmt das Access-VLAN. Wie verhält sich der Verkehr auf dem weiteren Weg?",
            route:"Schon das lokale Gateway antwortet PC B nicht. Dafür muss noch keine Route ins Portalnetz gewählt werden.",
            trunk:"PC B erreicht sein Gateway über beide Switches und PC A hat dasselbe Problem mit dem Portal. Prüfe den Weg hinter dem Gateway.",
            dns:ticket.fehler==="trunk"?"Eine fehlende Antwort belegt keinen falschen DNS-Eintrag. Prüfe die lokale Erreichbarkeit von 192.0.2.1.":"DNS liefert die erwartete IP-Adresse. Auch der direkte TCP-Test scheitert.",
            dienst:ticket.fehler==="trunk"?"PC A kann das Portal öffnen. Wo unterscheiden sich die Wege der beiden PCs?":"Ein TCP-Timeout allein beweist keinen Serverausfall. Vergleiche den gewählten Weg mit dem Sollweg des Portalnetzes."
        };
        return gruende[ursache];
    }
    if (aenderung==="breit") return "Eine Änderung am gesamten /16 würde auch 10.20.8.9 umleiten. Grenze die Korrektur auf den betroffenen Bereich ein.";
    if (aenderung!==ursache) return "Die Ursache passt. Welche Maßnahme behebt genau diese Abweichung und erhält funktionierende Verbindungen?";
    return "";
}

(function netzdiagnoseEinrichten(){
    const el=id=>document.getElementById("nd-"+id);
    const knoepfe=document.getElementById("nd-labor").querySelectorAll("[data-messung]");
    const versuche={a:netzVersuch(),b:netzVersuch()};
    let auswahl="a";
    function text(ziel,tag,inhalt) {
        const node=document.createElement(tag);
        node.textContent=inhalt;
        return ziel.appendChild(node);
    }
    function messen(id) {
        const v=versuche[auswahl];
        const reihe=v.gewechselt?v.nachher:v.vorher;
        if (!reihe.includes(id)) reihe.push(id);
        v.aktiv=id;
        v.feedback="";
        anzeigen();
        el("befund").scrollIntoView({block:"nearest"});
    }
    function protokoll(v,vor,nach) {
        const liste=el("eintraege");
        liste.replaceChildren();
        el("logtitel").textContent="Testprotokoll · "+v.vorher.length+" vorher"+(v.gewechselt?" · "+v.nachher.length+" nachher":"");
        el("prioritaet").textContent=netzPrueffolge(netzTickets[auswahl],v.vorher);
        el("eingriff").textContent=v.gewechselt?"Änderung · "+netzTickets[auswahl].korrektur:"";
        for (const id of new Set([...v.vorher,...v.nachher])) {
            const punkt=text(liste,"li","");
            text(punkt,"strong",netzMesspunkte[id]);
            if (v.vorher.includes(id)) text(punkt,"p","Vorher · "+vor[id].text);
            if (v.nachher.includes(id)) text(punkt,"p","Nachher · "+nach[id].text);
        }
        if (!v.vorher.length) text(liste,"li","Deine Messungen erscheinen hier in der Reihenfolge der ersten Prüfung.");
    }
    function anzeigen() {
        const ticket=netzTickets[auswahl], v=versuche[auswahl];
        const {phase,offen,fertig}=netzStand(ticket,v);
        const vor=netzMesswerte(ticket,false), nach=netzMesswerte(ticket,true);
        const aktuell=v.gewechselt?nach:vor;
        for (const key of Object.keys(versuche)) {
            const stand=netzStand(netzTickets[key],versuche[key]);
            el(key).setAttribute("aria-pressed",String(key===auswahl));
            el(key).querySelector("span").textContent=stand.fertig?"Gelöst":versuche[key].gewechselt?"Gegenprobe":"Diagnose";
        }
        el("meldung").textContent=ticket.meldung;
        el("schritt").textContent=v.gewechselt?"3 · Gegenprobe":"1 · Fehler eingrenzen";
        el("anleitung").textContent=v.gewechselt?ticket.ziel:
            "Wähle die Stationen und Tests in deiner Reihenfolge. Die ersten drei unterschiedlichen Prüfungen bilden deinen Diagnoseweg.";
        for (const b of knoepfe) {
            const id=b.dataset.messung;
            const gemessen=v[phase].includes(id);
            const status=gemessen?(aktuell[id].ok?"OK":"Auffällig"):"Offen";
            b.dataset.status=status;
            b.dataset.noetig=String(v.gewechselt && offen.includes(id));
            b.setAttribute("aria-pressed",String(id===v.aktiv));
            const badge=b.querySelector("small");
            if (badge) badge.textContent=status;
            else b.setAttribute("aria-label",b.textContent+" · "+status);
        }
        const befund=aktuell[v.aktiv];
        el("befund").dataset.status=befund?(befund.ok?"OK":"Auffällig"):"Offen";
        el("befund").dataset.messpunkt=v.aktiv;
        el("titel").textContent=befund?(v.gewechselt?"Nachher · ":"")+netzMesspunkte[v.aktiv]+" · "+(befund.ok?"OK":"Auffällig"):"Messung wählen";
        el("ist").textContent=befund?befund.text:v.gewechselt?"Die markierten Tests liefern die Gegenprobe.":"Du kannst an jedem Punkt des Weges beginnen. Die Meldung oben beschreibt den Ausgangszustand.";
        el("alt").textContent=v.gewechselt && v.nachher.includes(v.aktiv) && v.vorher.includes(v.aktiv) ?
            "Vorher · "+vor[v.aktiv].text:"";
        el("hinweis").textContent=ticket.hinweis;
        el("offen").textContent=offen.length?"Noch offen · "+offen.map(id=>netzMesspunkte[id]).join(", "):"Alle nötigen Messungen liegen vor.";
        el("folge").textContent=v.vorher.length?"Deine ersten Prüfungen · "+v.vorher.slice(0,3).map(id=>netzMesspunkte[id]).join(" → "):"Prüfe zuerst den Weg zum Portal.";
        el("diagnose").hidden=v.gewechselt;
        el("feedback").textContent=v.feedback;
        el("korrektur").textContent=v.gewechselt?ticket.korrektur:"";
        el("erfolg").textContent=fertig?"Ticket gelöst. "+(auswahl==="a"?
            "Gateway und Portal antworten wieder. VLAN 10 funktioniert weiterhin.":
            "Das Portalnetz läuft über C, 10.20.8.9 weiter über B. TCP und HTTPS funktionieren.") :
            v.gewechselt?"Noch einmal prüfen · "+offen.map(id=>netzMesspunkte[id]).join(", "):"";
        el("erfolg").dataset.fertig=String(fertig);
        el("beispiel").textContent=ticket.beispiel;
        protokoll(v,vor,nach);
    }
    function laden(key) {
        auswahl=key;
        const v=versuche[key];
        el("ursache").value=v.ursache;
        el("aenderung").value=v.aenderung;
        el("notiz").value=v.notiz;
        for(const id of ["hilfe","loesung","log"]) el(id).open=false;
        anzeigen();
    }
    for (const key of Object.keys(versuche)) el(key).addEventListener("click",()=>laden(key));
    for (const b of knoepfe) b.addEventListener("click",()=>messen(b.dataset.messung));
    for (const id of ["ursache","aenderung"]) el(id).addEventListener("change",()=>{
        versuche[auswahl][id]=el(id).value;
        versuche[auswahl].feedback="";
        el("feedback").textContent="";
    });
    el("notiz").addEventListener("input",()=>{versuche[auswahl].notiz=el("notiz").value;});
    el("anwenden").addEventListener("click",()=>{
        const v=versuche[auswahl];
        if (v.gewechselt) return;
        v.feedback=netzDiagnosePruefen(netzTickets[auswahl],v);
        if (!v.feedback) {
            v.gewechselt=true;
            v.aktiv="";
        }
        anzeigen();
        if (v.gewechselt) {
            el("schritt").focus();
            el("schritt").scrollIntoView({block:"start"});
        } else el("feedback").scrollIntoView({block:"nearest"});
    });
    el("reset").addEventListener("click",()=>{
        const notiz=versuche[auswahl].notiz;
        versuche[auswahl]=netzVersuch();
        versuche[auswahl].notiz=notiz;
        laden(auswahl);
        el(auswahl).focus();
        el("tickets").scrollIntoView({block:"start"});
    });
    laden("a");
})();
