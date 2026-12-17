const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./workshop-DnPC0Bdl.js","./RoundedBoxGeometry-CipQFZUo.js","./three.module-D-c8iEgt.js","./props-C0CQ81xL.js","./models-CBPTNMEy.js","./glb-Dva52DYr.js"])))=>i.map(i=>d[i]);
import{y as D,n as c,i as l,b9 as X,I as $,ba as ee,bb as te,e as m,bc as se,bd as ae,aU as ne,be as ie,bf as P,bg as L,bh as x,ar as le,Q as oe,R as re,bi as ce,aV as q,bj as de,K as b,L as A,o as d,a6 as M,ad as O,A as r,s as ue,$ as N,bk as pe,bl as be,_ as ge,bm as me,bn as he,q as fe,as as ke,bo as ye,bp as we,bq as $e,br as ve,af as B,bs as Se,bt as I,bu as Ae,bv as ze,bw as Pe,bx as Be,by as Ee,bz as Te,bA as De,bB as Me,bC as Ce,bD as G,E as Ke,bE as Le,bF as xe,bG as Oe,aY as Ne,p as Ie}from"./index-DBIRzyem.js";import{h as Ge,m as Fe}from"./hero-WD4d2V6C.js";import{s as E}from"./notation-F8D7nvzH.js";import{B as He,m as je,p as Re,b as F}from"./cinema-Cj9rL5nG.js";import{h as H,C as j,c as R,t as Ze,s as Z}from"./exportImage-cqyucc-L.js";import{r as _e}from"./format-BwYppMK_.js";const U=["accounts","games","analyses","archives","meta","puzzles"],Q="schachblick-backup";async function Ve(){const s={};for(const n of U)s[n]=await D.getAll(n);const o={format:Q,version:1,exportedAt:new Date().toISOString(),settings:c.all(),stores:s};return new Blob([JSON.stringify(o)],{type:"application/json"})}async function qe(s){let o;try{o=JSON.parse(await s.text())}catch{throw new Error("Die Datei ist kein gültiges JSON.")}if(o?.format!==Q||!o.stores)throw new Error("Das ist kein LucidChess-Backup.");const n={};for(const u of U){const g=Array.isArray(o.stores[u])?o.stores[u]:[];g.length&&await D.putMany(u,g),n[u]=g.length}if(o.settings&&typeof o.settings=="object")for(const[u,g]of Object.entries(o.settings))c.set(u,g);return{counts:n}}const v=(s,o)=>new M(s).move({from:o.slice(0,2),to:o.slice(2,4),promotion:o[4]}),T="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",_=[{id:"mate-back",group:"Matt-Finisher",label:"Grundreihenmatt",mate:["6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1","d1d8"]},{id:"mate-smother",group:"Matt-Finisher",label:"Ersticktes Matt",mate:["6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1","g5f7"]},{id:"mate-promo",group:"Matt-Finisher",label:"Matt durch Umwandlung",mate:["k7/2P5/1K6/8/8/8/8/8 w - - 0 1","c7c8q"]},{id:"mate-queen",group:"Matt-Finisher",label:"Damenmatt",mate:["k7/8/1K6/8/8/8/8/7Q w - - 0 1","h1h8"]},{id:"brilliant",group:"Szenen",label:"Brillanter Zug",kind:"brilliant",opts:()=>({fen:T,move:v(T,"c4f7"),myColor:"w"})},{id:"sacrifice",group:"Szenen",label:"Opfer angenommen",kind:"sacrifice",opts:()=>{const s=v(T,"c4f7").after;return{fen:s,move:v(s,"e8f7"),myColor:"w"}}},{id:"promotion",group:"Szenen",label:"Umwandlung",kind:"promotion",opts:()=>{const s="8/4P1k1/8/8/8/8/8/4K3 w - - 0 1";return{fen:s,move:v(s,"e7e8q"),myColor:"w"}}},{id:"stalemate",group:"Szenen",label:"Patt",kind:"stalemate",opts:()=>{const s="7k/8/6K1/8/8/8/8/5Q2 w - - 0 1";return{fen:s,move:v(s,"f1f7"),myColor:"w"}}},{id:"repetition",group:"Szenen",label:"Remis durch Wiederholung",kind:"repetition",opts:()=>{const s=new M,o=[s.fen()],n=[];for(const u of["g1f3","g8f6","f3g1","f6g8","g1f3","g8f6","f3g1","f6g8"])n.push(s.move({from:u.slice(0,2),to:u.slice(2,4)})),o.push(s.fen());return{fens:o.slice(4),moves:n.slice(4),myColor:"w"}}},{id:"fork",group:"Szenen",label:"Taktik-Blitz: Gabel",tactic:["r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1","b5c7"]},{id:"skewer",group:"Szenen",label:"Taktik-Blitz: Spieß",tactic:["4q3/3k4/8/8/8/8/8/5BK1 w - - 0 1","f1b5"]}];function Ue(){const s=q();return s.periodicSync&&s.standalone?"Dieses Gerät kann dich als installierte App per Systembenachrichtigung erinnern (der Browser bestimmt den genauen Zeitpunkt). Zusätzlich gibt es einen Hinweis beim Öffnen der App.":s.ios?"iPhone/iPad: Ohne eigenen Push-Server sind geplante Benachrichtigungen nicht möglich. Du bekommst einen Hinweis beim Öffnen der App – für eine echte Erinnerung nutze „Als Kalender-Erinnerung“.":"Beim Öffnen der App erscheint ein Hinweis, wenn dein Tagesziel offen ist. Systembenachrichtigungen im Hintergrund gehen nur in Chrome/Edge als installierte App. Zuverlässig überall: „Als Kalender-Erinnerung“."}const Qe=Object.entries(ke).map(([s,o])=>({id:s,label:o.label})),We=[{id:"system",label:"System"},{id:"full",label:"Voll"},{id:"reduce",label:"Reduziert"}],Je=[{id:"figurine",label:"Figuren"},{id:"letters",label:"Buchstaben"}],V=()=>`1. e4 e5 2. ${E("Nf3")} ${E("Nc6")} 3. ${E("Bb5")}`;function Ye(s,o){const n=pe(s.set.boardStyle),u=be(s.set.accent);let g="";for(let h=0;h<9;h++)g+=`<rect x="${h%3*20}" y="${Math.floor(h/3)*20}" width="20" height="20" fill="${(h%3+Math.floor(h/3))%2?n.dark:n.light}"/>`;return`<button class="look-tile" data-look-pick="${s.id}" data-look-style="${s.style}" aria-pressed="${o}">
    <span class="look-prev bgfx" data-bg="${s.set.background}" aria-hidden="true">
      <svg viewBox="0 0 60 60" class="look-board">${g}<use href="#pc-wN" x="20" y="20" width="20" height="20"/></svg>
      <span class="look-acc" style="--c:${u.color};--c2:${u.color2||u.color}"></span>
    </span>
    <span class="look-name">${m(s.label)}</span>
    <span class="look-desc">${m(s.desc)}</span>
  </button>`}function Xe(s){let o="";for(let n=0;n<16;n++){const u=(n%4+Math.floor(n/4))%2===0;o+=`<rect x="${n%4*25}" y="${Math.floor(n/4)*25}" width="25" height="25" fill="${u?s.light:s.dark}"/>`}return`<svg viewBox="0 0 100 100" class="tile-board" data-style="${s.id}" aria-hidden="true">${o}<use href="#pc-wN" x="25" y="25" width="25" height="25"/><use href="#pc-bQ" x="50" y="50" width="25" height="25"/></svg>`}const lt={title:"Einstellungen",render(s,o){const n=c.all();s.classList.add("world","world-settings"),s.innerHTML=`
      ${Ge({title:"Einstellungen",sub:"Alles wird sofort übernommen",body:`<nav class="sw-jump caps" aria-label="Abschnitte der Einstellungen">
            <a class="keycap" href="#set-look" data-jump>${l("palette",16)}<span>Look</span></a>
            <a class="keycap" href="#set-analysis" data-jump>${l("lines",16)}<span>Analyse</span></a>
            <a class="keycap" href="#set-notify" data-jump>${l("bell",16)}<span>Benachrichtigungen</span></a>
            <a class="keycap" href="#set-sound" data-jump>${l("play",16)}<span>Ton</span></a>
          </nav>
          <p class="world-hint muted small">Tipp: Tippe den Turm an, er schaltet zwischen Hell und Dunkel um</p>`})}
      <div class="settings-layout">
        <aside class="preview-col">
          <div class="card preview-card">
            <div class="board-host"></div>
            <div class="preview-actions">
              <span class="muted small">${l("play",14)} Zieh eine Figur zum Testen</span>
              <button class="btn btn-sm" data-act="reset-board">${l("sync",16)}<span>Neu</span></button>
            </div>
          </div>
        </aside>

        <div class="settings-col">
          <section class="card set-section" aria-labelledby="set-look">
            <h2 id="set-look">${l("palette",18)} Look</h2>
            <p class="muted small">Ein Look stellt Farben, Brett, Figuren und Hintergrund auf einmal ein. Danach kannst du alles einzeln anpassen.</p>
            <div class="look-grid">${X.map(e=>Ye(e,e.id===n.look)).join("")}</div>
            <div class="set-row"><span>Hell oder dunkel</span>${$("mode",ye,n.mode)}</div>
            <p class="muted small">„Automatisch“ richtet sich nach dem Hintergrund, „System“ nach der Einstellung deines Geräts.</p>
            <div class="set-row"><span>Zugnotation</span>${$("notation",Je,n.notation)}</div>
            <p class="muted small">Beispiel: <span class="notation-demo" data-notation-demo>${V()}</span></p>

            <details class="set-more">
              <summary>${l("chevronDown",18)}<span>Eigenes Design anpassen</span></summary>
              <div class="set-more-body">
                <div class="set-row column"><span>Akzentfarbe</span>
                  <div class="swatches">${ee.map(e=>`<button class="swatch" data-accent="${e.id}" style="--c:${e.color}" aria-label="${e.label}" aria-pressed="${e.id===n.accent}" title="${e.label}"></button>`).join("")}</div>
                </div>
                <h3 class="sub-h">Brett</h3>
                <div class="tile-grid">${te.map(e=>`<button class="tile" data-board="${e.id}" aria-pressed="${e.id===n.boardStyle}">${Xe(e)}<span>${m(e.label)}</span></button>`).join("")}</div>
                <label class="set-row toggle-row"><span>Koordinaten anzeigen</span><input type="checkbox" class="switch" data-toggle="coords" ${n.coords?"checked":""}/></label>
                <label class="set-row toggle-row"><span>Lebendige Figuren<span class="muted small set-sub">Bedrohte Figuren zittern, ein König im Schach bekommt einen Riss</span></span><input type="checkbox" class="switch" data-toggle="livingPieces" ${n.livingPieces!==!1?"checked":""}/></label>
                <h3 class="sub-h">Figuren</h3>
                <div class="tile-grid pieces">${se.filter(e=>e.id!=="forge"||ae().length||n.pieceSet==="forge").map(e=>`<button class="tile piece-tile" data-pieces="${e.id}" aria-pressed="${e.id===n.pieceSet}"><span class="piece-strip">${ne(e.id)}</span><span>${m(e.label)}</span></button>`).join("")}</div>
                <h3 class="sub-h">Hintergrund</h3>
                <div class="tile-grid">${ie.map(e=>`<button class="tile" data-bg-tile="${e.id}" aria-pressed="${e.id===n.background}"><span class="bg-thumb bgfx" data-bg="${e.id}"></span><span>${m(e.label)}</span></button>`).join("")}</div>
              </div>
            </details>
          </section>

          <section class="card set-section" aria-labelledby="set-cine">
            <h2 id="set-cine">${l("sparkle",18)} Szenen-Kino</h2>
            <p class="muted small">Alle Finisher und Szenen als Vorschau. Antippen spielt sie ab, auch wenn sie unten ausgeschaltet sind.</p>
            ${["Matt-Finisher","Szenen"].map(e=>`<h3 class="cine-h">${e}</h3><div class="cine-grid">${_.filter(t=>t.group===e).map(t=>`<button type="button" class="btn cine-btn" data-cine="${t.id}">${l("play",16)}<span>${t.label}</span></button>`).join("")}</div>`).join("")}
          </section>

          <section class="card set-section" aria-labelledby="set-analysis">
            <h2 id="set-analysis">${l("lines",18)} Analyse</h2>
            <div class="set-row"><span>Engine-Tiefe</span>${$("engineDepth",Qe,n.engineDepth)}</div>
            <label class="set-row toggle-row"><span>Große Engine (PC, ~79 MB, mehrkernig)</span><input type="checkbox" class="switch" data-big-engine ${n.bigEngine?"checked":""} ${P().ok?"":"disabled"}/></label>
            <p class="muted small">${P().ok?`Aktiv: ${m(L())}. Die große Engine ist genauer bei tiefer Taktik und Endspielen und nutzt mehrere Prozessorkerne; beim ersten Start werden ~79 MB geladen.`:m(P().reason)}</p>
            <label class="set-row toggle-row"><span>Neue Partien automatisch analysieren</span><input type="checkbox" class="switch" data-toggle="autoAnalyze" ${n.autoAnalyze?"checked":""}/></label>
            <label class="set-row toggle-row"><span>Besten Zug als Pfeil zeigen</span><input type="checkbox" class="switch" data-toggle="showArrows" ${n.showArrows?"checked":""}/></label>
            <label class="set-row toggle-row"><span>Top-3-Linien anzeigen</span><input type="checkbox" class="switch" data-toggle="showLines" ${n.showLines?"checked":""}/></label>
            <p class="muted small">Schnell ≈ Tiefe 10, Normal ≈ 14, Tief ≈ 18. Tiefer ist genauer, dauert aber länger.</p>
            <h3 class="sub-h">Kino-Szenen</h3>
            ${[["mateFinisher","Matt-Finisher (Schnitt-Szene, wenn du mattsetzt)"],["cineBrilliant","Brillanter Zug (Bühnen-Spot)"],["cineSacrifice","Opfer angenommen (Tusche)"],["cineTactic","Taktik-Blitz (Gabel, Fesselung, Spieß)"],["cinePromotion","Umwandlung (Lichtsäule)"],["cineDraw","Patt und Remis durch Wiederholung"]].map(([e,t])=>`<label class="set-row toggle-row"><span>${t}</span><input type="checkbox" class="switch" data-toggle="${e}" ${n[e]!==!1?"checked":""}/></label>`).join("")}
            <p class="muted small">Kurze Szenen bei besonderen Momenten. Antippen oder Escape überspringt sie, bei „Bewegung reduzieren“ gibt es nur ein Standbild.</p>
          </section>

          <section class="card set-section">
            <h2>${l("sync",18)} Synchronisierung</h2>
            <div data-cloud></div>
          </section>

          <section class="card set-section" aria-labelledby="set-notify">
            <h2 id="set-notify">${l("bell",18)} Benachrichtigungen</h2>
            <label class="set-row toggle-row"><span>Nach jeder Chess.com-Partie zur Analyse einladen</span><input type="checkbox" class="switch" data-game-push ${n.gamePush?"checked":""}/></label>
            <p class="muted small" data-push-info>${m(x())}</p>
            <label class="set-row toggle-row"><span>Tägliche Puzzle-Erinnerung</span><input type="checkbox" class="switch" data-reminder ${n.reminder?.enabled?"checked":""}/></label>
            <label class="set-row"><span>Uhrzeit</span><input type="time" class="time-input" value="${m(n.reminder?.time||"18:00")}" data-reminder-time aria-label="Uhrzeit der Erinnerung"/></label>
            <div class="btn-row">
              <button class="btn btn-sm" data-act="notify-test">${l("info",16)}<span>Test-Benachrichtigung</span></button>
              <button class="btn btn-sm" data-act="ics">${l("daily",16)}<span>Als Kalender-Erinnerung</span></button>
            </div>
            <p class="muted small reminder-info">${Ue()}</p>
          </section>

          <section class="card set-section" aria-labelledby="set-sound">
            <h2 id="set-sound">${l("play",18)} Ton & Haptik</h2>
            <label class="set-row toggle-row"><span>Sounds</span><input type="checkbox" class="switch" data-toggle="sound" ${n.sound?"checked":""}/></label>
            <label class="set-row column"><span>Lautstärke: <strong data-vol>${Math.round((n.soundVolume??.7)*100)} %</strong></span>
              <input type="range" min="0" max="100" step="5" value="${Math.round((n.soundVolume??.7)*100)}" class="elo-range" data-volume aria-label="Lautstärke" /></label>
            <div class="set-row"><span>Klangstil</span>${$("soundSet",we,n.soundSet)}</div>
            <p class="muted small">„Brett“ klingt wie dein Brett: Holz klackt, Glas klirrt, Marmor poltert.</p>
            <label class="set-row toggle-row"><span>Klicks der Oberfläche</span><input type="checkbox" class="switch" data-toggle="uiSounds" ${n.uiSounds!==!1?"checked":""}/></label>
            <label class="set-row toggle-row"><span>Vibration (Handy)</span><input type="checkbox" class="switch" data-toggle="haptics" ${n.haptics?"checked":""}/></label>
            <div class="btn-row"><button class="btn btn-sm" data-act="sound-test">${l("play",16)}<span>Zug-Klänge</span></button>
              <button class="btn btn-sm" data-sound="brilliant">Brillant</button><button class="btn btn-sm" data-sound="great">Großartig</button><button class="btn btn-sm" data-sound="blunder">Patzer</button></div>
            <p class="muted small">Besondere Züge (Brillant, Großartig, Fehler, Patzer) haben eigene Töne. iPhones unterstützen keine Web-Vibration.</p>
          </section>

          <details class="set-advanced">
            <summary>${l("settings",18)}<span>Erweitert</span><span class="muted small">KI-Coach, Bewegung, Zugbewertungen, App, Daten</span></summary>
          <section class="card set-section" id="coach">
            <h2>${l("crown",18)} Training & KI-Coach</h2>
            <div class="set-row"><span>Puzzles pro Tag</span>${$("puzzleGoal",[3,5,10,15].map(e=>({id:String(e),label:String(e)})),String(n.puzzleGoal))}</div>
            <p class="muted small">Der Coach erklärt jeden Fehler regelbasiert aus den Engine-Daten – ohne Internet und kostenlos. Optional kannst du ausführlichere Erklärungen über die Claude API abrufen.</p>
            <label class="set-row column"><span>Claude-API-Key (optional)</span>
              <span class="key-row"><input type="password" class="key-input" autocomplete="off" spellcheck="false" placeholder="${H()?"Gespeichert – zum Ändern neu eingeben":"sk-ant-…"}" aria-label="Claude-API-Key"/>
              <button class="btn btn-sm" type="button" data-act="key-save">${l("check",16)}<span>Speichern</span></button>
              ${H()?`<button class="btn btn-sm btn-ghost" type="button" data-act="key-test">${l("sync",16)}<span>Testen</span></button><button class="icon-btn sm danger" type="button" data-act="key-del" aria-label="API-Key löschen">${l("trash",16)}</button>`:""}</span></label>
            <div class="set-row column"><span>Modell</span>${$("coachModel",j.map(e=>({id:e.id,label:e.label.replace("Claude ","")})),n.coachModel)}</div>
            <p class="muted small cost-note">${j.map(e=>`${e.label}: ${String(e.input).replace(".",",")} $ / ${String(e.output).replace(".",",")} $ pro 1 Mio. Tokens (Ein-/Ausgabe)`).join("<br>")}<br>
              Eine Erklärung braucht grob 600 Eingabe- und 300–1.500 Ausgabe-Tokens (inkl. Denkschritten) – also meist unter 1–3 Cent mit Opus, deutlich weniger mit Haiku. Abgerechnet wird über dein eigenes Anthropic-Konto.<br>
              Der Key bleibt nur auf diesem Gerät (localStorage) und wird direkt an api.anthropic.com gesendet. Nutze ihn nur auf deinen eigenen Geräten.</p>
          </section>

          <section class="card set-section">
            <h2>${l("motion",18)} Bewegung</h2>
            <div class="set-row"><span>Animationen</span>${$("motion",We,n.motion)}</div>
            <p class="muted small">„System“ folgt der Einstellung „Bewegung reduzieren“ deines Geräts.</p>
          </section>

          <section class="card set-section">
            <h2>${l("star",18)} Zugbewertungen</h2>
            <p class="muted small">Tippe auf ein Symbol, um es auf dem Vorschau-Brett zu sehen.</p>
            <div class="cls-legend">${le.map(e=>`<button class="cls-chip" data-cls="${e}">${re(e,26)}<span>${oe[e].label}</span></button>`).join("")}</div>
          </section>

          <section class="card set-section">
            <h2>${l("import",18)} App & Bedienung</h2>
            <div class="btn-row">
              <button class="btn" data-act="install" ${$e?"":"hidden"}>${l("import",18)}<span>App installieren</span></button>
              <button class="btn" data-act="shortcuts">${l("keyboard",18)}<span>Tastaturkürzel</span></button>
              <a class="btn" href="#/profile">${l("profile",18)}<span>Konten verwalten</span></a>
            </div>
            <p class="muted small">${ce()?"Läuft als installierte App.":q().ios?"iPhone/iPad: In Safari auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen – dann startet LucidChess wie eine App, auch offline.":"Installiere LucidChess als App (Chrome/Edge: Symbol in der Adressleiste), dann läuft sie in einem eigenen Fenster und offline."}</p>
          </section>

          <section class="card set-section">
            <h2>${l("database",18)} Daten & Backup</h2>
            <p class="muted small">Ohne Anmeldung liegen alle Daten nur auf diesem Gerät (IndexedDB). Sichere sie gelegentlich als Datei.</p>
            <div class="btn-row">
              <button class="btn" data-act="backup">${l("import",18)}<span>Backup exportieren</span></button>
              <label class="btn" tabindex="0">${l("file",18)}<span>Backup einspielen</span><input type="file" accept="application/json,.json" data-restore hidden /></label>
            </div>
            <div class="btn-row">
              <button class="btn" data-act="reset-theme">${l("sync",18)}<span>Darstellung zurücksetzen</span></button>
              <button class="btn btn-danger" data-act="wipe">${l("trash",18)}<span>Alle Daten löschen</span></button>
            </div>
            <p class="muted small" data-storage></p>
          </section>
          </details>
        </div>
      </div>`,de();let u=null;const g=()=>fe()==="dark",h=Fe(s,{yaw:-.36,pitch:.2,models:["rook","bench","gear"],load:()=>ge(()=>import("./workshop-DnPC0Bdl.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url).then(e=>(t,a)=>u=e.buildWorkshop(t,{dark:g(),reduced:a})),onPick:e=>{e==="rook"&&c.set("mode",g()?"light":"dark"),e==="gear"&&(u?.spinGears(Math.random()<.5?-1:1),h.wake())}}),W=c.on(e=>{if(e!=="mode")return;u?.setDark(g()),h.wake();const t=b('[data-seg="mode"]',s);t&&A(t,c.get("mode"))});d(s,"click","[data-cine]",async(e,t)=>{const a=_.find(i=>i.id===t.dataset.cine);if(a){t.disabled=!0;try{if(a.mate){const i=v(...a.mate);await je({fen:i.after,move:i,myColor:"w",force:!0})||r("Diese Szene braucht WebGL.",{type:"error"})}else if(a.tactic){const i=v(...a.tactic),y=Re({fenBefore:a.tactic[0],move:i,myColor:"w",explore:!0});p.setFen(a.tactic[0],{animate:!1}),p.setLastMove(null,null),await new Promise(S=>setTimeout(S,300)),p.setFen(i.after),p.setLastMove(i.from,i.to),b(".board-host",s)?.scrollIntoView({block:"nearest",behavior:"smooth"}),y?.kind==="tactic"&&F("tactic",{...y.opts,board:p},{force:!0})}else await F(a.kind,a.opts(),{force:!0})||r("Diese Szene braucht WebGL.",{type:"error"})}finally{t.disabled=!1}}}),d(s,"click","[data-jump]",(e,t)=>{e.preventDefault();const a=s.querySelector(t.getAttribute("href"))?.closest("section");a?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}),a?.querySelector("h2")?.setAttribute("tabindex","-1"),a?.querySelector("h2")?.focus({preventScroll:!0})});const f=new M,p=new He(b(".board-host",s),{alive:!0,interactive:!0,movable:()=>f.turn(),legalTargets:e=>f.moves({square:e,verbose:!0}).map(t=>t.to),onMove:(e,t)=>{try{const a=f.move({from:e,to:t,promotion:"q"});return O(a,{gameOver:f.isGameOver()}),p.setFen(f.fen()),p.setLastMove(a.from,a.to),p.setBadge(null),f.isGameOver()&&setTimeout(()=>r(f.isCheckmate()?"Schachmatt!":"Remis",{type:"success"}),350),!0}catch{return!1}}}),C=()=>{f.reset(),["e4","e5","Nf3","Nc6","Bc4","Nf6"].forEach(e=>f.move(e)),p.setFen(f.fen(),{animate:!!p.fen}),p.setLastMove("g8","f6"),p.setBadge(null)};C();const k=(e,t,a)=>N(e,s).forEach(i=>{const y=i.dataset[t]===a;y&&i.getAttribute("aria-pressed")!=="true"&&Ie(i,380),i.setAttribute("aria-pressed",String(y))}),J=()=>{const e=c.all();k("[data-look-pick]","lookPick",e.look),k("[data-accent]","accent",e.accent),k("[data-board]","board",e.boardStyle),k("[data-pieces]","pieces",e.pieceSet),k("[data-bg-tile]","bgTile",e.background);const t=b('[data-seg="mode"]',s);t&&A(t,e.mode)};d(s,"click","[data-look-pick]",(e,t)=>{ve(t.dataset.lookPick),J()}),d(s,"click","[data-accent]",(e,t)=>{c.set("accent",t.dataset.accent),k("[data-accent]","accent",t.dataset.accent)}),d(s,"click","[data-board]",(e,t)=>{c.set("boardStyle",t.dataset.board),k("[data-board]","board",t.dataset.board),c.get("soundSet")==="board"&&B("move")}),d(s,"click","[data-pieces]",(e,t)=>{c.set("pieceSet",t.dataset.pieces),k("[data-pieces]","pieces",t.dataset.pieces)}),d(s,"click","[data-bg-tile]",(e,t)=>{c.set("background",t.dataset.bgTile),k("[data-bg-tile]","bgTile",t.dataset.bgTile)}),d(s,"change","[data-big-engine]",(e,t)=>{c.set("bigEngine",t.checked),Se(),r(t.checked?"Große Engine aktiv – wird beim nächsten Zug geladen.":"Kleine Engine aktiv.",{type:"success"});const a=t.closest("label").nextElementSibling;a&&(a.textContent=`Aktiv: ${L()}.`)}),d(s,"change","[data-reminder]",async(e,t)=>{if(t.checked){const a=await I(b("[data-reminder-time]",s).value||"18:00");r(a.background?"Erinnerung aktiv – auch als Systembenachrichtigung.":"Erinnerung aktiv – du bekommst einen Hinweis beim Öffnen der App.",{type:"success"})}else await Ae(),r("Erinnerung ausgeschaltet.",{type:"info"})}),d(s,"change","[data-game-push]",async(e,t)=>{t.disabled=!0;const a=t.checked?await ze():await Pe();t.disabled=!1,t.checked=!!c.get("gamePush"),b("[data-push-info]",s).textContent=x(),r(a.message,{type:a.ok?"success":"info",ms:6e3})}),d(s,"change","[data-reminder-time]",async(e,t)=>{c.set("reminder",{...c.get("reminder")||{},time:t.value||"18:00"}),c.get("reminder").enabled&&await I(t.value)}),d(s,"change","[data-restore]",async(e,t)=>{const a=t.files?.[0];if(a)try{const{counts:i}=await qe(a);r(`Backup eingespielt: ${i.games} Partien, ${i.analyses} Analysen.`,{type:"success"}),setTimeout(()=>location.reload(),1200)}catch(i){r(i.message,{type:"error"})}});let K="";const z=()=>{const e=b("[data-cloud]",s);if(!e)return;const t=me();t.user?e.innerHTML=`<p class="small">Angemeldet als <strong>${m(t.user.email||"")}</strong>. Partien, Analysen, Puzzles, Repertoire, Ziele und Einstellungen gleichen sich zwischen deinen Geräten ab.</p>
          <p class="muted small" data-cloud-status>${t.running?"Synchronisiere …":t.error?`Fehler: ${m(t.error)}`:t.lastSync?`Zuletzt synchronisiert ${_e(t.lastSync)}${t.pending?`, ${t.pending} Änderungen offen`:""}`:"Noch nicht synchronisiert."}</p>
          <div class="btn-row"><button class="btn btn-sm btn-primary" data-act="cloud-sync" ${t.running?"disabled":""}>${l("sync",16)}<span>Jetzt synchronisieren</span></button>
          <button class="btn btn-sm btn-ghost" data-act="cloud-logout">${l("logout",16)}<span>Abmelden</span></button></div>`:e.innerHTML=`<p class="muted small">Melde dich an, um deine Daten zwischen Handy und PC abzugleichen. Ohne Anmeldung bleibt alles nur auf diesem Gerät.</p>
          <form class="cloud-form" data-cloud-form>
            <input type="email" autocomplete="email" data-cloud-email placeholder="deine@email.de" aria-label="E-Mail-Adresse" value="${m(K)}"/>
            <input type="password" autocomplete="current-password" data-cloud-pass placeholder="Passwort (mind. 6 Zeichen)" aria-label="Passwort"/>
            <div class="btn-row"><button class="btn btn-sm btn-primary" type="submit" data-act="cloud-signin">${l("arrowRight",16)}<span>Anmelden</span></button>
            <button class="btn btn-sm" type="button" data-act="cloud-signup">${l("plus",16)}<span>Konto erstellen</span></button>
            <button class="btn btn-sm btn-ghost" type="button" data-act="cloud-reset">Passwort vergessen?</button></div>
          </form>`,he()&&t.user&&e.insertAdjacentHTML("afterbegin",`<div class="cloud-form"><p class="small"><strong>Neues Passwort festlegen</strong></p>
          <input type="password" autocomplete="new-password" data-cloud-newpass placeholder="Neues Passwort" aria-label="Neues Passwort"/>
          <div class="btn-row"><button class="btn btn-sm btn-primary" data-act="cloud-newpass">${l("check",16)}<span>Speichern</span></button></div></div>`)};z();const Y=ue.on("sync-cloud",z);return d(s,"submit","[data-cloud-form]",e=>{e.preventDefault(),b('[data-act="cloud-signin"]',s)?.click()}),d(s,"click",'[data-act^="cloud-"]',async(e,t)=>{const a=t.dataset.act;try{const i=()=>b("[data-cloud-email]",s)?.value.trim()||"",y=()=>b("[data-cloud-pass]",s)?.value||"",S=()=>/^\S+@\S+\.\S+$/.test(i())||(r("Bitte eine gültige E-Mail-Adresse eingeben.",{type:"info"}),!1);if(a==="cloud-signin"||a==="cloud-signup"){if(!S())return;if(y().length<6)return r("Das Passwort braucht mindestens 6 Zeichen.",{type:"info"});if(K=i(),t.disabled=!0,a==="cloud-signin")await Be(i(),y()),r("Angemeldet – deine Daten werden abgeglichen.",{type:"success"});else{const w=await Ee(i(),y());r(w.confirmed?"Konto erstellt und angemeldet.":"Konto erstellt! Bestätige den Link in der E-Mail (egal in welchem Browser) und melde dich dann hier an.",{type:"success",ms:8e3})}}if(a==="cloud-reset"){if(!S())return;await Te(i()),r("E-Mail zum Zurücksetzen verschickt. Öffne den Link und lege dort ein neues Passwort fest.",{type:"success",ms:7e3})}if(a==="cloud-newpass"){const w=b("[data-cloud-newpass]",s).value;if(w.length<6)return r("Mindestens 6 Zeichen.",{type:"info"});await De(w),r("Neues Passwort gespeichert.",{type:"success"})}if(a==="cloud-sync"){const w=await Me();w&&r(`Synchronisiert: ${w.pulled} empfangen, ${w.pushed} gesendet.`,{type:"success"})}a==="cloud-logout"&&(await Ce(),r("Abgemeldet. Deine Daten bleiben auf diesem Gerät.",{type:"info"}))}catch(i){t.disabled=!1,r(i.message||"Synchronisierung fehlgeschlagen.",{type:"error"})}z()}),navigator.storage?.estimate?.().then(e=>{const t=b("[data-storage]",s);t&&e?.usage&&(t.textContent=`Belegt: ${(e.usage/1e6).toFixed(1).replace(".",",")} MB auf diesem Gerät.`)}),d(s,"change","[data-toggle]",(e,t)=>{c.set(t.dataset.toggle,t.checked),t.dataset.toggle==="sound"&&t.checked&&O({san:"e4"})}),d(s,"input","[data-volume]",(e,t)=>{c.set("soundVolume",Number(t.value)/100),b("[data-vol]",s).textContent=`${t.value} %`}),d(s,"change","[data-volume]",()=>B("move",{force:!0})),d(s,"click","[data-sound]",(e,t)=>B(t.dataset.sound,{force:!0})),d(s,"click",".seg-btn",(e,t)=>{const a=t.closest(".segmented");c.set(a.dataset.seg,a.dataset.seg==="puzzleGoal"?Number(t.dataset.value):t.dataset.value),A(a,t.dataset.value),a.dataset.seg==="soundSet"&&G(),a.dataset.seg==="notation"&&(b("[data-notation-demo]",s).innerHTML=V())}),N(".segmented",s).forEach(e=>A(e,c.get(e.dataset.seg))),d(s,"click","[data-cls]",(e,t)=>{const a=t.dataset.cls;p.setBadge(p.lastMove?.[1]||"f6",a)}),d(s,"click","[data-act]",async(e,t)=>{const a=t.dataset.act;if(a==="reset-board"&&C(),a==="sound-test"&&G(),a==="key-save"){const i=b(".key-input",s).value.trim();if(!i)return r("Bitte einen API-Key eingeben.",{type:"info"});R(i),r("API-Key gespeichert (nur auf diesem Gerät).",{type:"success"}),o.keys(null),location.reload()}if(a==="key-del"&&(R(""),r("API-Key gelöscht.",{type:"success"}),location.reload()),a==="key-test"){t.classList.add("spinning");const i=await Ze();t.classList.remove("spinning"),r(i.ok?"Verbindung zur Claude API klappt.":i.message,{type:i.ok?"success":"error"})}if(a==="reset-theme"&&(c.reset(),o.keys(null),location.reload()),a==="shortcuts"&&Ke(),a==="install"&&await Le()&&(t.hidden=!0),a==="notify-test"&&(await xe()||r("Benachrichtigungen sind hier nicht erlaubt oder nicht verfügbar.",{type:"info"})),a==="ics"){const i=b("[data-reminder-time]",s).value||"18:00";await Z(new Blob([Oe(i)],{type:"text/calendar"}),"lucidchess-puzzles.ics","Puzzle-Erinnerung")}if(a==="backup"){const i=await Ve();await Z(i,`lucidchess-backup-${new Date().toISOString().slice(0,10)}.json`,"LucidChess-Backup"),r(`Backup erstellt (${(i.size/1e6).toFixed(1).replace(".",",")} MB).`,{type:"success"})}if(a==="wipe"){if(!await Ne({title:"Alle Daten löschen?",text:"Konten, Partien, Analysen und Einstellungen werden von diesem Gerät entfernt. Das lässt sich nicht rückgängig machen.",confirm:"Alles löschen",danger:!0}))return;await D.destroy(),localStorage.clear(),location.hash="#/start",location.reload()}}),o.keys({f:{desc:"Vorschau-Brett drehen",run:()=>p.flip()}}),()=>{h.destroy(),W(),Y(),p.destroy()}}};export{lt as default};
