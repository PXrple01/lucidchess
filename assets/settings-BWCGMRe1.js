const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./workshop-BrYmYMJB.js","./RoundedBoxGeometry-CkxBwPtX.js","./three.module-DAfjJb5G.js","./props-NX69VaTe.js","./models-Chl6Sp-v.js","./glb-lq8a0JFU.js","./index-ni5Havbq.js","./index-Dq_FGNLd.css"])))=>i.map(i=>d[i]);
import{b as r,i as l,bb as Y,f as y,bc as X,bd as ee,e as g,be as te,bf as ae,aV as se,bg as ne,bh as z,bi as K,bj as N,at as ie,T as le,U as oe,bk as re,aW as q,bl as ce,O as u,u as A,h as c,a8 as D,af as F,F as o,s as de,$ as x,bm as ue,bn as pe,_ as I,bo as be,bp as ge,L as me,r as he,au as fe,bq as ke,br as ye,bs as we,bt as $e,bu as Se,ah as B,bv as ve,bw as O,bx as Ae,by as Pe,bz as ze,bA as Be,bB as Ee,bC as Te,bD as De,bE as Me,bF as Ce,bG as G,I as Le,bH as Ke,bI as Ne,bJ as Fe,aZ as xe,C as Ie,v as Oe}from"./index-ni5Havbq.js";import{h as Ge,m as He}from"./hero-BXt5qhEP.js";import{s as E}from"./notation-vTCrINQi.js";import{B as je,F as Q,m as Re,p as Ze,b as H}from"./cinema-LGCoRDx0.js";import{h as j,C as R,s as Z,t as _e}from"./claude-Bf4tpldV.js";import{lastBackup as Ve,importBackup as qe,saveBackup as Qe}from"./backup-CAfxF6OV.js";import{s as Ue}from"./exportImage-B_n46Yug.js";import{r as We}from"./format-B_exnC0m.js";const $=(a,d)=>new D(a).move({from:d.slice(0,2),to:d.slice(2,4),promotion:d[4]}),T="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",_=[{id:"mate-back",group:"Matt-Finisher",label:"Grundreihenmatt",mate:["6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1","d1d8"]},{id:"mate-smother",group:"Matt-Finisher",label:"Ersticktes Matt",mate:["6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1","g5f7"]},{id:"mate-promo",group:"Matt-Finisher",label:"Matt durch Umwandlung",mate:["k7/2P5/1K6/8/8/8/8/8 w - - 0 1","c7c8q"]},{id:"mate-queen",group:"Matt-Finisher",label:"Damenmatt",mate:["k7/8/1K6/8/8/8/8/7Q w - - 0 1","h1h8"]},...Q.filter(a=>!["samurai","random"].includes(a.id)).map(a=>({id:`mate-${a.id}`,group:"Anime-Finisher",label:a.label,style:a.id,mate:["r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4","h5f7"]})),{id:"brilliant",group:"Szenen",label:"Brillanter Zug",kind:"brilliant",opts:()=>({fen:T,move:$(T,"c4f7"),myColor:"w"})},{id:"sacrifice",group:"Szenen",label:"Opfer angenommen",kind:"sacrifice",opts:()=>{const a=$(T,"c4f7").after;return{fen:a,move:$(a,"e8f7"),myColor:"w"}}},{id:"promotion",group:"Szenen",label:"Umwandlung",kind:"promotion",opts:()=>{const a="8/4P1k1/8/8/8/8/8/4K3 w - - 0 1";return{fen:a,move:$(a,"e7e8q"),myColor:"w"}}},{id:"stalemate",group:"Szenen",label:"Patt",kind:"stalemate",opts:()=>{const a="7k/8/6K1/8/8/8/8/5Q2 w - - 0 1";return{fen:a,move:$(a,"f1f7"),myColor:"w"}}},{id:"repetition",group:"Szenen",label:"Remis durch Wiederholung",kind:"repetition",opts:()=>{const a=new D,d=[a.fen()],i=[];for(const b of["g1f3","g8f6","f3g1","f6g8","g1f3","g8f6","f3g1","f6g8"])i.push(a.move({from:b.slice(0,2),to:b.slice(2,4)})),d.push(a.fen());return{fens:d.slice(4),moves:i.slice(4),myColor:"w"}}},{id:"fork",group:"Szenen",label:"Taktik-Blitz: Gabel",tactic:["r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1","b5c7"]},{id:"skewer",group:"Szenen",label:"Taktik-Blitz: Spieß",tactic:["4q3/3k4/8/8/8/8/8/5BK1 w - - 0 1","f1b5"]}];function Je(){const a=q();return a.periodicSync&&a.standalone?"Dieses Gerät kann dich als installierte App per Systembenachrichtigung erinnern (der Browser bestimmt den genauen Zeitpunkt). Zusätzlich gibt es einen Hinweis beim Öffnen der App.":a.ios?"iPhone/iPad: Ohne eigenen Push-Server sind geplante Benachrichtigungen nicht möglich. Du bekommst einen Hinweis beim Öffnen der App – für eine echte Erinnerung nutze „Als Kalender-Erinnerung“.":"Beim Öffnen der App erscheint ein Hinweis, wenn dein Tagesziel offen ist. Systembenachrichtigungen im Hintergrund gehen nur in Chrome/Edge als installierte App. Zuverlässig überall: „Als Kalender-Erinnerung“."}const Ye=Object.entries(fe).map(([a,d])=>({id:a,label:d.label})),Xe=[{id:"system",label:"System"},{id:"full",label:"Voll"},{id:"reduce",label:"Reduziert"}],et=[{id:"figurine",label:"Figuren"},{id:"letters",label:"Buchstaben"}],V=()=>`1. e4 e5 2. ${E("Nf3")} ${E("Nc6")} 3. ${E("Bb5")}`;function tt(a,d){const i=ue(a.set.boardStyle),b=pe(a.set.accent);let S="";for(let m=0;m<9;m++)S+=`<rect x="${m%3*20}" y="${Math.floor(m/3)*20}" width="20" height="20" fill="${(m%3+Math.floor(m/3))%2?i.dark:i.light}"/>`;return`<button class="look-tile" data-look-pick="${a.id}" data-look-style="${a.style}" aria-pressed="${d}">
    <span class="look-prev bgfx" data-bg="${a.set.background}" aria-hidden="true">
      <svg viewBox="0 0 60 60" class="look-board">${S}<use href="#pc-wN" x="20" y="20" width="20" height="20"/></svg>
      <span class="look-acc" style="--c:${b.color};--c2:${b.color2||b.color}"></span>
    </span>
    <span class="look-name">${g(a.label)}</span>
    <span class="look-desc">${g(a.desc)}</span>
  </button>`}function at(a){let d="";for(let i=0;i<16;i++){const b=(i%4+Math.floor(i/4))%2===0;d+=`<rect x="${i%4*25}" y="${Math.floor(i/4)*25}" width="25" height="25" fill="${b?a.light:a.dark}"/>`}return`<svg viewBox="0 0 100 100" class="tile-board" data-style="${a.id}" aria-hidden="true">${d}<use href="#pc-wN" x="25" y="25" width="25" height="25"/><use href="#pc-bQ" x="50" y="50" width="25" height="25"/></svg>`}const ut={title:"Einstellungen",render(a,d){const i=r.all();a.classList.add("world","world-settings"),a.innerHTML=`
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
            <div class="look-grid">${Y.map(e=>tt(e,e.id===i.look)).join("")}</div>
            <div class="set-row"><span>Hell oder dunkel</span>${y("mode",ke,i.mode)}</div>
            <p class="muted small">„Automatisch“ richtet sich nach dem Hintergrund, „System“ nach der Einstellung deines Geräts.</p>
            <div class="set-row"><span>Sprache <span class="muted" data-no-i18n>· Language</span></span><span data-no-i18n>${y("lang",[{id:"auto",label:ye==="en"?"Auto":"Automatisch"},{id:"de",label:"Deutsch"},{id:"en",label:"English"}],i.lang||"auto")}</span></div>
            <div class="set-row"><span>Zugnotation</span>${y("notation",et,i.notation)}</div>
            <p class="muted small">Beispiel: <span class="notation-demo" data-notation-demo>${V()}</span></p>
            <label class="set-row toggle-row"><span>Sparmodus<span class="muted small set-sub">Ohne 3D, Szenen und Konfetti. Für ältere Handys und einen längeren Akku.</span></span><input type="checkbox" class="switch" data-toggle="saver" ${i.saver?"checked":""}/></label>

            <details class="set-more">
              <summary>${l("chevronDown",18)}<span>Eigenes Design anpassen</span></summary>
              <div class="set-more-body">
                <div class="set-row column"><span>Akzentfarbe</span>
                  <div class="swatches">${X.map(e=>`<button class="swatch" data-accent="${e.id}" style="--c:${e.color}" aria-label="${e.label}" aria-pressed="${e.id===i.accent}" title="${e.label}"></button>`).join("")}</div>
                </div>
                <h3 class="sub-h">Brett</h3>
                <div class="tile-grid">${ee.map(e=>`<button class="tile" data-board="${e.id}" aria-pressed="${e.id===i.boardStyle}">${at(e)}<span>${g(e.label)}</span></button>`).join("")}</div>
                <label class="set-row toggle-row"><span>Koordinaten anzeigen</span><input type="checkbox" class="switch" data-toggle="coords" ${i.coords?"checked":""}/></label>
                <label class="set-row toggle-row"><span>Lebendige Figuren<span class="muted small set-sub">Bedrohte Figuren zittern, ein König im Schach bekommt einen Riss</span></span><input type="checkbox" class="switch" data-toggle="livingPieces" ${i.livingPieces!==!1?"checked":""}/></label>
                <h3 class="sub-h">Figuren</h3>
                <div class="tile-grid pieces">${te.filter(e=>e.id!=="forge"||ae().length||i.pieceSet==="forge").map(e=>`<button class="tile piece-tile" data-pieces="${e.id}" aria-pressed="${e.id===i.pieceSet}"><span class="piece-strip">${se(e.id)}</span><span>${g(e.label)}</span></button>`).join("")}</div>
                <h3 class="sub-h">Hintergrund</h3>
                <div class="tile-grid">${ne.map(e=>`<button class="tile" data-bg-tile="${e.id}" aria-pressed="${e.id===i.background}"><span class="bg-thumb bgfx" data-bg="${e.id}"></span><span>${g(e.label)}</span></button>`).join("")}</div>
              </div>
            </details>
          </section>

          <section class="card set-section" aria-labelledby="set-cine">
            <h2 id="set-cine">${l("sparkle",18)} Szenen-Kino</h2>
            <p class="muted small">Alle Finisher und Szenen als Vorschau. Antippen spielt sie ab, auch wenn sie unten ausgeschaltet sind.</p>
            <div class="set-row column finisher-styles"><span>Finisher-Stil</span>${y("finisherStyle",Q,i.finisherStyle||"samurai")}</div>
            <p class="muted small">Die düstere Fassung von „Der gespaltene Himmel“ dauert 14,5 Sekunden. Die helle Fassung und „Die versunkene Sonne“ dauern 13 Sekunden. Bei „Zufall“ wird nach jedem Matt neu gelost.</p>
            ${["Matt-Finisher","Anime-Finisher","Szenen"].map(e=>`<h3 class="cine-h">${e}</h3><div class="cine-grid">${_.filter(t=>t.group===e).map(t=>`<button type="button" class="btn cine-btn" data-cine="${t.id}">${l("play",16)}<span>${t.label}</span></button>`).join("")}</div>`).join("")}
          </section>

          <section class="card set-section" aria-labelledby="set-analysis">
            <h2 id="set-analysis">${l("lines",18)} Analyse</h2>
            <div class="set-row"><span>Engine-Tiefe</span>${y("engineDepth",Ye,i.engineDepth)}</div>
            <label class="set-row toggle-row"><span>Große Engine (PC, ~79 MB, mehrkernig)</span><input type="checkbox" class="switch" data-big-engine ${i.bigEngine?"checked":""} ${z().ok?"":"disabled"}/></label>
            <p class="muted small">${z().ok?`Aktiv: ${g(K())}. Die große Engine ist genauer bei tiefer Taktik und Endspielen und nutzt mehrere Prozessorkerne; beim ersten Start werden ~79 MB geladen.`:g(z().reason)}</p>
            <label class="set-row toggle-row"><span>Neue Partien automatisch analysieren</span><input type="checkbox" class="switch" data-toggle="autoAnalyze" ${i.autoAnalyze?"checked":""}/></label>
            <label class="set-row toggle-row"><span>Besten Zug als Pfeil zeigen</span><input type="checkbox" class="switch" data-toggle="showArrows" ${i.showArrows?"checked":""}/></label>
            <label class="set-row toggle-row"><span>Top-3-Linien anzeigen</span><input type="checkbox" class="switch" data-toggle="showLines" ${i.showLines?"checked":""}/></label>
            <p class="muted small">Schnell ≈ Tiefe 10, Normal ≈ 14, Tief ≈ 18. Tiefer ist genauer, dauert aber länger.</p>
            <h3 class="sub-h">Kino-Szenen</h3>
            ${[["mateFinisher","Matt-Finisher (Schnitt-Szene, wenn du mattsetzt)"],["cineBrilliant","Brillanter Zug (Bühnen-Spot)"],["cineSacrifice","Opfer angenommen (Tusche)"],["cineTactic","Taktik-Blitz (Gabel, Fesselung, Spieß)"],["cinePromotion","Umwandlung (Lichtsäule)"],["cineDraw","Patt und Remis durch Wiederholung"]].map(([e,t])=>`<label class="set-row toggle-row"><span>${t}</span><input type="checkbox" class="switch" data-toggle="${e}" ${i[e]!==!1?"checked":""}/></label>`).join("")}
            <p class="muted small">Kurze Szenen bei besonderen Momenten. Antippen oder Escape überspringt sie, bei „Bewegung reduzieren“ gibt es nur ein Standbild.</p>
          </section>

          <section class="card set-section">
            <h2>${l("sync",18)} Synchronisierung</h2>
            <div data-cloud></div>
          </section>

          <section class="card set-section" aria-labelledby="set-notify">
            <h2 id="set-notify">${l("bell",18)} Benachrichtigungen</h2>
            <label class="set-row toggle-row"><span>Nach jeder Chess.com-Partie zur Analyse einladen</span><input type="checkbox" class="switch" data-game-push ${i.gamePush?"checked":""}/></label>
            <p class="muted small" data-push-info>${g(N())}</p>
            <label class="set-row toggle-row"><span>Tägliche Puzzle-Erinnerung</span><input type="checkbox" class="switch" data-reminder ${i.reminder?.enabled?"checked":""}/></label>
            <label class="set-row"><span>Uhrzeit</span><input type="time" class="time-input" value="${g(i.reminder?.time||"18:00")}" data-reminder-time aria-label="Uhrzeit der Erinnerung"/></label>
            <div class="btn-row">
              <button class="btn btn-sm" data-act="notify-test">${l("info",16)}<span>Test-Benachrichtigung</span></button>
              <button class="btn btn-sm" data-act="ics">${l("daily",16)}<span>Als Kalender-Erinnerung</span></button>
            </div>
            <p class="muted small reminder-info">${Je()}</p>
          </section>

          <section class="card set-section" aria-labelledby="set-sound">
            <h2 id="set-sound">${l("play",18)} Ton & Haptik</h2>
            <label class="set-row toggle-row"><span>Sounds</span><input type="checkbox" class="switch" data-toggle="sound" ${i.sound?"checked":""}/></label>
            <label class="set-row column"><span>Lautstärke: <strong data-vol>${Math.round((i.soundVolume??.7)*100)} %</strong></span>
              <input type="range" min="0" max="100" step="5" value="${Math.round((i.soundVolume??.7)*100)}" class="elo-range" data-volume aria-label="Lautstärke" /></label>
            <div class="set-row"><span>Klangstil</span>${y("soundSet",we,i.soundSet)}</div>
            <p class="muted small">„Brett“ klingt wie dein Brett: Holz klackt, Glas klirrt, Marmor poltert.</p>
            <label class="set-row toggle-row"><span>Klicks der Oberfläche</span><input type="checkbox" class="switch" data-toggle="uiSounds" ${i.uiSounds!==!1?"checked":""}/></label>
            <label class="set-row toggle-row"><span>Vibration (Handy)</span><input type="checkbox" class="switch" data-toggle="haptics" ${i.haptics?"checked":""}/></label>
            <div class="btn-row"><button class="btn btn-sm" data-act="sound-test">${l("play",16)}<span>Zug-Klänge</span></button>
              <button class="btn btn-sm" data-sound="brilliant">Brillant</button><button class="btn btn-sm" data-sound="great">Großartig</button><button class="btn btn-sm" data-sound="blunder">Patzer</button></div>
            <p class="muted small">Besondere Züge (Brillant, Großartig, Fehler, Patzer) haben eigene Töne. iPhones unterstützen keine Web-Vibration.</p>
          </section>

          <section class="card set-section" id="set-data">
            <h2>${l("database",18)} Daten & Backup</h2>
            <p class="muted small">Ohne Anmeldung liegen alle Daten nur auf diesem Gerät. Sichere sie ab und zu als Datei.</p>
            <p class="small" data-backup-last></p>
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
          <details class="set-advanced">
            <summary>${l("settings",18)}<span>Erweitert</span><span class="muted small">KI-Coach, Bewegung, Zugbewertungen, App</span></summary>
          <section class="card set-section" id="coach">
            <h2>${l("crown",18)} Training & KI-Coach</h2>
            <div class="set-row"><span>Puzzles pro Tag</span>${y("puzzleGoal",[3,5,10,15].map(e=>({id:String(e),label:String(e)})),String(i.puzzleGoal))}</div>
            <p class="muted small">Der Coach erklärt jeden Fehler regelbasiert aus den Engine-Daten – ohne Internet und kostenlos. Optional kannst du ausführlichere Erklärungen über die Claude API abrufen.</p>
            <label class="set-row column"><span>Claude-API-Key (optional)</span>
              <span class="key-row"><input type="password" class="key-input" autocomplete="off" spellcheck="false" placeholder="${j()?"Gespeichert – zum Ändern neu eingeben":"sk-ant-…"}" aria-label="Claude-API-Key"/>
              <button class="btn btn-sm" type="button" data-act="key-save">${l("check",16)}<span>Speichern</span></button>
              ${j()?`<button class="btn btn-sm btn-ghost" type="button" data-act="key-test">${l("sync",16)}<span>Testen</span></button><button class="icon-btn sm danger" type="button" data-act="key-del" aria-label="API-Key löschen">${l("trash",16)}</button>`:""}</span></label>
            <div class="set-row column"><span>Modell</span>${y("coachModel",R.map(e=>({id:e.id,label:e.label.replace("Claude ","")})),i.coachModel)}</div>
            <p class="muted small cost-note">${R.map(e=>`${e.label}: ${String(e.input).replace(".",",")} $ / ${String(e.output).replace(".",",")} $ pro 1 Mio. Tokens (Ein-/Ausgabe)`).join("<br>")}<br>
              Eine Erklärung braucht grob 600 Eingabe- und 300–1.500 Ausgabe-Tokens (inkl. Denkschritten) – also meist unter 1–3 Cent mit Opus, deutlich weniger mit Haiku. Abgerechnet wird über dein eigenes Anthropic-Konto.<br>
              Der Key bleibt nur auf diesem Gerät (localStorage) und wird direkt an api.anthropic.com gesendet. Nutze ihn nur auf deinen eigenen Geräten.</p>
          </section>

          <section class="card set-section">
            <h2>${l("motion",18)} Bewegung</h2>
            <div class="set-row"><span>Animationen</span>${y("motion",Xe,i.motion)}</div>
            <p class="muted small">„System“ folgt der Einstellung „Bewegung reduzieren“ deines Geräts.</p>
          </section>

          <section class="card set-section">
            <h2>${l("star",18)} Zugbewertungen</h2>
            <p class="muted small">Tippe auf ein Symbol, um es auf dem Vorschau-Brett zu sehen.</p>
            <div class="cls-legend">${ie.map(e=>`<button class="cls-chip" data-cls="${e}">${oe(e,26)}<span>${le[e].label}</span></button>`).join("")}</div>
          </section>

          <section class="card set-section">
            <h2>${l("import",18)} App & Bedienung</h2>
            <div class="btn-row">
              <button class="btn" data-act="install" ${$e?"":"hidden"}>${l("import",18)}<span>App installieren</span></button>
              <button class="btn" data-act="shortcuts">${l("keyboard",18)}<span>Tastaturkürzel</span></button>
              <button class="btn" data-act="report">${l("alert",18)}<span>Fehler melden</span></button>
              <a class="btn" href="#/profile">${l("profile",18)}<span>Konten verwalten</span></a>
            </div>
            <p class="muted small">${re()?"Läuft als installierte App.":q().ios?"iPhone/iPad: In Safari auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen – dann startet LucidChess wie eine App, auch offline.":"Installiere LucidChess als App (Chrome/Edge: Symbol in der Adressleiste), dann läuft sie in einem eigenen Fenster und offline."}</p>
          </section>

          </details>
        </div>
      </div>`,ce();let b=null;const S=()=>he()==="dark",m=He(a,{yaw:-.36,pitch:.2,models:["rook","bench","gear"],load:()=>I(()=>import("./workshop-BrYmYMJB.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(e=>(t,s)=>b=e.buildWorkshop(t,{dark:S(),reduced:s})),onPick:e=>{e==="rook"&&r.set("mode",S()?"light":"dark"),e==="gear"&&(b?.spinGears(Math.random()<.5?-1:1),m.wake())}}),U=r.on(e=>{if(e!=="mode")return;b?.setDark(S()),m.wake();const t=u('[data-seg="mode"]',a);t&&A(t,r.get("mode"))});c(a,"click","[data-cine]",async(e,t)=>{const s=_.find(n=>n.id===t.dataset.cine);if(s){t.disabled=!0;try{if(s.mate){const n=$(...s.mate);await Re({fen:n.after,move:n,myColor:"w",force:!0,style:s.style||"samurai"})||o(r.get("saver")?"Im Sparmodus gibt es keine Szenen.":"Diese Szene braucht WebGL.",{type:"error"})}else if(s.tactic){const n=$(...s.tactic),k=Ze({fenBefore:s.tactic[0],move:n,myColor:"w",explore:!0});p.setFen(s.tactic[0],{animate:!1}),p.setLastMove(null,null),await new Promise(v=>setTimeout(v,300)),p.setFen(n.after),p.setLastMove(n.from,n.to),u(".board-host",a)?.scrollIntoView({block:"nearest",behavior:"smooth"}),k?.kind==="tactic"&&H("tactic",{...k.opts,board:p},{force:!0})}else await H(s.kind,s.opts(),{force:!0})||o(r.get("saver")?"Im Sparmodus gibt es keine Szenen.":"Diese Szene braucht WebGL.",{type:"error"})}finally{t.disabled=!1}}}),c(a,"click","[data-jump]",(e,t)=>{e.preventDefault();const s=a.querySelector(t.getAttribute("href"))?.closest("section");s?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}),s?.querySelector("h2")?.setAttribute("tabindex","-1"),s?.querySelector("h2")?.focus({preventScroll:!0})});const h=new D,p=new je(u(".board-host",a),{alive:!0,interactive:!0,movable:()=>h.turn(),legalTargets:e=>h.moves({square:e,verbose:!0}).map(t=>t.to),onMove:(e,t)=>{try{const s=h.move({from:e,to:t,promotion:"q"});return F(s,{gameOver:h.isGameOver()}),p.setFen(h.fen()),p.setLastMove(s.from,s.to),p.setBadge(null),h.isGameOver()&&setTimeout(()=>o(h.isCheckmate()?"Schachmatt!":"Remis",{type:"success"}),350),!0}catch{return!1}}}),M=()=>{h.reset(),["e4","e5","Nf3","Nc6","Bc4","Nf6"].forEach(e=>h.move(e)),p.setFen(h.fen(),{animate:!!p.fen}),p.setLastMove("g8","f6"),p.setBadge(null)};M();const f=(e,t,s)=>x(e,a).forEach(n=>{const k=n.dataset[t]===s;k&&n.getAttribute("aria-pressed")!=="true"&&Oe(n,380),n.setAttribute("aria-pressed",String(k))}),W=()=>{const e=r.all();f("[data-look-pick]","lookPick",e.look),f("[data-accent]","accent",e.accent),f("[data-board]","board",e.boardStyle),f("[data-pieces]","pieces",e.pieceSet),f("[data-bg-tile]","bgTile",e.background);const t=u('[data-seg="mode"]',a);t&&A(t,e.mode)};c(a,"click","[data-look-pick]",(e,t)=>{Se(t.dataset.lookPick),W()}),c(a,"click","[data-accent]",(e,t)=>{r.set("accent",t.dataset.accent),f("[data-accent]","accent",t.dataset.accent)}),c(a,"click","[data-board]",(e,t)=>{r.set("boardStyle",t.dataset.board),f("[data-board]","board",t.dataset.board),r.get("soundSet")==="board"&&B("move")}),c(a,"click","[data-pieces]",(e,t)=>{r.set("pieceSet",t.dataset.pieces),f("[data-pieces]","pieces",t.dataset.pieces)}),c(a,"click","[data-bg-tile]",(e,t)=>{r.set("background",t.dataset.bgTile),f("[data-bg-tile]","bgTile",t.dataset.bgTile)}),c(a,"change","[data-big-engine]",(e,t)=>{r.set("bigEngine",t.checked),ve(),o(t.checked?"Große Engine aktiv – wird beim nächsten Zug geladen.":"Kleine Engine aktiv.",{type:"success"});const s=t.closest("label").nextElementSibling;s&&(s.textContent=`Aktiv: ${K()}.`)}),c(a,"change","[data-reminder]",async(e,t)=>{if(t.checked){const s=await O(u("[data-reminder-time]",a).value||"18:00");o(s.background?"Erinnerung aktiv – auch als Systembenachrichtigung.":"Erinnerung aktiv – du bekommst einen Hinweis beim Öffnen der App.",{type:"success"})}else await Ae(),o("Erinnerung ausgeschaltet.",{type:"info"})}),c(a,"change","[data-game-push]",async(e,t)=>{t.disabled=!0;const s=t.checked?await Pe():await ze();t.disabled=!1,t.checked=!!r.get("gamePush"),u("[data-push-info]",a).textContent=N(),o(s.message,{type:s.ok?"success":"info",ms:6e3})}),c(a,"change","[data-reminder-time]",async(e,t)=>{r.set("reminder",{...r.get("reminder")||{},time:t.value||"18:00"}),r.get("reminder").enabled&&await O(t.value)}),c(a,"change","[data-restore]",async(e,t)=>{const s=t.files?.[0];if(s)try{const{counts:n}=await qe(s);o(`Backup eingespielt: ${n.games} Partien, ${n.analyses} Analysen.`,{type:"success"}),setTimeout(()=>location.reload(),1200)}catch(n){o(n.message,{type:"error"})}});let C="";const P=()=>{const e=u("[data-cloud]",a);if(!e)return;const t=be();t.user?e.innerHTML=`<p class="small">Angemeldet als <strong>${g(t.user.email||"")}</strong>. Partien, Analysen, Puzzles, Repertoire, Ziele und Einstellungen gleichen sich zwischen deinen Geräten ab.</p>
          <p class="muted small" data-cloud-status>${t.running?"Synchronisiere …":t.error?`Fehler: ${g(t.error)}`:t.lastSync?`Zuletzt synchronisiert ${We(t.lastSync)}${t.pending?`, ${t.pending} Änderungen offen`:""}`:"Noch nicht synchronisiert."}</p>
          <div class="btn-row"><button class="btn btn-sm btn-primary" data-act="cloud-sync" ${t.running?"disabled":""}>${l("sync",16)}<span>Jetzt synchronisieren</span></button>
          <button class="btn btn-sm btn-ghost" data-act="cloud-logout">${l("logout",16)}<span>Abmelden</span></button></div>`:e.innerHTML=`<p class="muted small">Melde dich an, um deine Daten zwischen Handy und PC abzugleichen. Ohne Anmeldung bleibt alles nur auf diesem Gerät.</p>
          <form class="cloud-form" data-cloud-form>
            <input type="email" autocomplete="email" data-cloud-email placeholder="deine@email.de" aria-label="E-Mail-Adresse" value="${g(C)}"/>
            <input type="password" autocomplete="current-password" data-cloud-pass placeholder="Passwort (mind. 6 Zeichen)" aria-label="Passwort"/>
            <div class="btn-row"><button class="btn btn-sm btn-primary" type="submit" data-act="cloud-signin">${l("arrowRight",16)}<span>Anmelden</span></button>
            <button class="btn btn-sm" type="button" data-act="cloud-signup">${l("plus",16)}<span>Konto erstellen</span></button>
            <button class="btn btn-sm btn-ghost" type="button" data-act="cloud-reset">Passwort vergessen?</button></div>
          </form>`,ge()&&t.user&&e.insertAdjacentHTML("afterbegin",`<div class="cloud-form"><p class="small"><strong>Neues Passwort festlegen</strong></p>
          <input type="password" autocomplete="new-password" data-cloud-newpass placeholder="Neues Passwort" aria-label="Neues Passwort"/>
          <div class="btn-row"><button class="btn btn-sm btn-primary" data-act="cloud-newpass">${l("check",16)}<span>Speichern</span></button></div></div>`)};P();const J=de.on("sync-cloud",P);c(a,"submit","[data-cloud-form]",e=>{e.preventDefault(),u('[data-act="cloud-signin"]',a)?.click()}),c(a,"click",'[data-act^="cloud-"]',async(e,t)=>{const s=t.dataset.act;try{const n=()=>u("[data-cloud-email]",a)?.value.trim()||"",k=()=>u("[data-cloud-pass]",a)?.value||"",v=()=>/^\S+@\S+\.\S+$/.test(n())||(o("Bitte eine gültige E-Mail-Adresse eingeben.",{type:"info"}),!1);if(s==="cloud-signin"||s==="cloud-signup"){if(!v())return;if(k().length<6)return o("Das Passwort braucht mindestens 6 Zeichen.",{type:"info"});if(C=n(),t.disabled=!0,s==="cloud-signin")await Be(n(),k()),o("Angemeldet – deine Daten werden abgeglichen.",{type:"success"});else{const w=await Ee(n(),k());o(w.confirmed?"Konto erstellt und angemeldet.":"Konto erstellt! Bestätige den Link in der E-Mail (egal in welchem Browser) und melde dich dann hier an.",{type:"success",ms:8e3})}}if(s==="cloud-reset"){if(!v())return;await Te(n()),o("E-Mail zum Zurücksetzen verschickt. Öffne den Link und lege dort ein neues Passwort fest.",{type:"success",ms:7e3})}if(s==="cloud-newpass"){const w=u("[data-cloud-newpass]",a).value;if(w.length<6)return o("Mindestens 6 Zeichen.",{type:"info"});await De(w),o("Neues Passwort gespeichert.",{type:"success"})}if(s==="cloud-sync"){const w=await Me();w&&o(`Synchronisiert: ${w.pulled} empfangen, ${w.pushed} gesendet.`,{type:"success"})}s==="cloud-logout"&&(await Ce(),o("Abgemeldet. Deine Daten bleiben auf diesem Gerät.",{type:"info"}))}catch(n){t.disabled=!1,o(n.message||"Synchronisierung fehlgeschlagen.",{type:"error"})}P()});const L=()=>{const e=u("[data-backup-last]",a),t=Ve();e&&(e.textContent=t?`Letzte Sicherung: ${new Date(t).toLocaleDateString(me,{day:"numeric",month:"long",year:"numeric"})}`:"Noch keine Sicherung auf diesem Gerät.")};return L(),navigator.storage?.estimate?.().then(e=>{const t=u("[data-storage]",a);t&&e?.usage&&(t.textContent=`Belegt: ${(e.usage/1e6).toFixed(1).replace(".",",")} MB auf diesem Gerät.`)}),c(a,"change","[data-toggle]",(e,t)=>{r.set(t.dataset.toggle,t.checked),t.dataset.toggle==="sound"&&t.checked&&F({san:"e4"}),t.dataset.toggle==="saver"&&o(t.checked?"Sparmodus an. 3D und Szenen sind ab der nächsten Seite aus.":"Sparmodus aus. 3D und Szenen sind ab der nächsten Seite wieder da.",{type:"success"})}),c(a,"input","[data-volume]",(e,t)=>{r.set("soundVolume",Number(t.value)/100),u("[data-vol]",a).textContent=`${t.value} %`}),c(a,"change","[data-volume]",()=>B("move",{force:!0})),c(a,"click","[data-sound]",(e,t)=>B(t.dataset.sound,{force:!0})),c(a,"click",".seg-btn",(e,t)=>{const s=t.closest(".segmented");r.set(s.dataset.seg,s.dataset.seg==="puzzleGoal"?Number(t.dataset.value):t.dataset.value),A(s,t.dataset.value),s.dataset.seg==="soundSet"&&G(),s.dataset.seg==="notation"&&(u("[data-notation-demo]",a).innerHTML=V()),s.dataset.seg==="lang"&&setTimeout(()=>location.reload(),250)}),x(".segmented",a).forEach(e=>A(e,r.get(e.dataset.seg))),c(a,"click","[data-cls]",(e,t)=>{const s=t.dataset.cls;p.setBadge(p.lastMove?.[1]||"f6",s)}),c(a,"click","[data-act]",async(e,t)=>{const s=t.dataset.act;if(s==="reset-board"&&M(),s==="sound-test"&&G(),s==="key-save"){const n=u(".key-input",a).value.trim();if(!n)return o("Bitte einen API-Key eingeben.",{type:"info"});Z(n),o("API-Key gespeichert (nur auf diesem Gerät).",{type:"success"}),d.keys(null),location.reload()}if(s==="key-del"&&(Z(""),o("API-Key gelöscht.",{type:"success"}),location.reload()),s==="key-test"){t.classList.add("spinning");const n=await _e();t.classList.remove("spinning"),o(n.ok?"Verbindung zur Claude API klappt.":n.message,{type:n.ok?"success":"error"})}if(s==="reset-theme"&&(r.reset(),d.keys(null),location.reload()),s==="shortcuts"&&Le(),s==="install"&&await Ke()&&(t.hidden=!0),s==="notify-test"&&(await Ne()||o("Benachrichtigungen sind hier nicht erlaubt oder nicht verfügbar.",{type:"info"})),s==="ics"){const n=u("[data-reminder-time]",a).value||"18:00";await Ue(new Blob([Fe(n)],{type:"text/calendar"}),"lucidchess-puzzles.ics","Puzzle-Erinnerung")}if(s==="backup"){const n=await Qe();if(!n)return;o(`Sicherung erstellt (${(n.size/1e6).toFixed(1).replace(".",",")} MB).`,{type:"success"}),L()}if(s==="report"&&I(()=>import("./index-ni5Havbq.js").then(n=>n.bQ),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.openReport()),s==="wipe"){if(!await xe({title:"Alle Daten löschen?",text:"Konten, Partien, Analysen und Einstellungen werden von diesem Gerät entfernt. Das lässt sich nicht rückgängig machen.",confirm:"Alles löschen",danger:!0}))return;await Ie.destroy(),localStorage.clear(),location.hash="#/start",location.reload()}}),d.keys({f:{desc:"Vorschau-Brett drehen",run:()=>p.flip()}}),()=>{m.destroy(),U(),J(),p.destroy()}}};export{ut as default};
