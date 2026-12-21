const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./workshop-CHYBWRgc.js","./RoundedBoxGeometry-C_Xeiu8J.js","./three.module-D-pc-FX9.js","./props-B-s8_nYY.js","./models-Dv4yBqKL.js","./glb-DOrdugV-.js","./index-BO37QpZY.js","./index-Dn4AxLrH.css"])))=>i.map(i=>d[i]);
import{b as d,i as l,bb as X,f as v,bc as ee,bd as te,e as k,be as ae,bf as se,aV as ne,bg as ie,bh as L,bi as x,bj as O,at as le,T as oe,U as re,bk as ce,aW as W,bl as de,O as p,u as E,h as u,a8 as K,af as G,F as o,s as ue,$ as A,bm as pe,bn as me,_ as H,bo as ge,bp as be,L as he,r as fe,D as ke,au as ye,bq as we,br as $e,bs as ve,bt as Se,bu as Ae,ah as D,bv as Pe,bw as j,bx as ze,by as Ee,bz as Be,bA as Te,bB as Le,bC as De,bD as Me,bE as Ce,bF as Ke,bG as R,I as Fe,bH as Ne,bI as Ie,bJ as xe,aZ as Oe,C as Ge,v as He}from"./index-BO37QpZY.js";import{h as je,m as Re}from"./hero-BSVoboJw.js";import{s as M}from"./notation-vdSimnne.js";import{B as Ze,p as _e,a as Z}from"./cinema-BmYfetMM.js";import{h as _,C as q,s as V,t as qe}from"./claude-VxQzUAHz.js";import{lastBackup as Ve,importBackup as Ue,saveBackup as Qe}from"./backup-BZXo7Szg.js";import{s as We}from"./exportImage-BOn1935f.js";import{r as Je}from"./format-Ddnszbdk.js";import{a as Ye,s as Xe,e as et}from"./legends-DrKSSzow.js";import{F as J,m as tt}from"./finisher-D0IsR79I.js";const S=(a,c)=>new K(a).move({from:c.slice(0,2),to:c.slice(2,4),promotion:c[4]}),C="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",U=[{id:"mate-back",group:"Matt-Finisher",label:"Grundreihenmatt",mate:["6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1","d1d8"]},{id:"mate-smother",group:"Matt-Finisher",label:"Ersticktes Matt",mate:["6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1","g5f7"]},{id:"mate-promo",group:"Matt-Finisher",label:"Matt durch Umwandlung",mate:["k7/2P5/1K6/8/8/8/8/8 w - - 0 1","c7c8q"]},{id:"mate-queen",group:"Matt-Finisher",label:"Damenmatt",mate:["k7/8/1K6/8/8/8/8/7Q w - - 0 1","h1h8"]},...J.filter(a=>!["samurai","random"].includes(a.id)).map(a=>({id:`mate-${a.id}`,group:"Anime-Finisher",label:a.label,style:a.id,mate:["r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4","h5f7"]})),{id:"brilliant",group:"Szenen",label:"Brillanter Zug",kind:"brilliant",opts:()=>({fen:C,move:S(C,"c4f7"),myColor:"w"})},{id:"sacrifice",group:"Szenen",label:"Opfer angenommen",kind:"sacrifice",opts:()=>{const a=S(C,"c4f7").after;return{fen:a,move:S(a,"e8f7"),myColor:"w"}}},{id:"promotion",group:"Szenen",label:"Umwandlung",kind:"promotion",opts:()=>{const a="8/4P1k1/8/8/8/8/8/4K3 w - - 0 1";return{fen:a,move:S(a,"e7e8q"),myColor:"w"}}},{id:"stalemate",group:"Szenen",label:"Patt",kind:"stalemate",opts:()=>{const a="7k/8/6K1/8/8/8/8/5Q2 w - - 0 1";return{fen:a,move:S(a,"f1f7"),myColor:"w"}}},{id:"repetition",group:"Szenen",label:"Remis durch Wiederholung",kind:"repetition",opts:()=>{const a=new K,c=[a.fen()],n=[];for(const h of["g1f3","g8f6","f3g1","f6g8","g1f3","g8f6","f3g1","f6g8"])n.push(a.move({from:h.slice(0,2),to:h.slice(2,4)})),c.push(a.fen());return{fens:c.slice(4),moves:n.slice(4),myColor:"w"}}},{id:"fork",group:"Szenen",label:"Taktik-Blitz: Gabel",tactic:["r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1","b5c7"]},{id:"skewer",group:"Szenen",label:"Taktik-Blitz: Spieß",tactic:["4q3/3k4/8/8/8/8/8/5BK1 w - - 0 1","f1b5"]}];function at(){const a=W();return a.periodicSync&&a.standalone?"Dieses Gerät kann dich als installierte App per Systembenachrichtigung erinnern (der Browser bestimmt den genauen Zeitpunkt). Zusätzlich gibt es einen Hinweis beim Öffnen der App.":a.ios?"iPhone/iPad: Ohne eigenen Push-Server sind geplante Benachrichtigungen nicht möglich. Du bekommst einen Hinweis beim Öffnen der App – für eine echte Erinnerung nutze „Als Kalender-Erinnerung“.":"Beim Öffnen der App erscheint ein Hinweis, wenn dein Tagesziel offen ist. Systembenachrichtigungen im Hintergrund gehen nur in Chrome/Edge als installierte App. Zuverlässig überall: „Als Kalender-Erinnerung“."}const st=Object.entries(ye).map(([a,c])=>({id:a,label:c.label})),nt=[{id:"system",label:"System"},{id:"full",label:"Voll"},{id:"reduce",label:"Reduziert"}],it=[{id:"figurine",label:"Figuren"},{id:"letters",label:"Buchstaben"}],Q=()=>`1. e4 e5 2. ${M("Nf3")} ${M("Nc6")} 3. ${M("Bb5")}`;function lt(a,c){const n=pe(a.set.boardStyle),h=me(a.set.accent);let y="";for(let b=0;b<9;b++)y+=`<rect x="${b%3*20}" y="${Math.floor(b/3)*20}" width="20" height="20" fill="${(b%3+Math.floor(b/3))%2?n.dark:n.light}"/>`;return`<button class="look-tile" data-look-pick="${a.id}" data-look-style="${a.style}" aria-pressed="${c}">
    <span class="look-prev bgfx" data-bg="${a.set.background}" aria-hidden="true">
      <svg viewBox="0 0 60 60" class="look-board">${y}<use href="#pc-wN" x="20" y="20" width="20" height="20"/></svg>
      <span class="look-acc" style="--c:${h.color};--c2:${h.color2||h.color}"></span>
    </span>
    <span class="look-name">${k(a.label)}</span>
    <span class="look-desc">${k(a.desc)}</span>
  </button>`}function ot(a){let c="";for(let n=0;n<16;n++){const h=(n%4+Math.floor(n/4))%2===0;c+=`<rect x="${n%4*25}" y="${Math.floor(n/4)*25}" width="25" height="25" fill="${h?a.light:a.dark}"/>`}return`<svg viewBox="0 0 100 100" class="tile-board" data-style="${a.id}" aria-hidden="true">${c}<use href="#pc-wN" x="25" y="25" width="25" height="25"/><use href="#pc-bQ" x="50" y="50" width="25" height="25"/></svg>`}function rt(a,c){const n=a.id==="random"?`<span class="fin-thumb fin-random" aria-hidden="true">${l("sparkle",26)}</span>`:`<span class="fin-thumb" aria-hidden="true"><img src="./previews/${a.id}.webp" alt="" loading="lazy" decoding="async"/><video muted loop playsinline preload="none" data-src="./previews/${a.id}.mp4"></video></span>`;return`<button type="button" class="tile fin-tile" data-fin="${a.id}" aria-pressed="${c}">${n}<span>${k(a.label)}</span></button>`}function ct(a){const c=()=>document.documentElement.dataset.motion==="reduce"||matchMedia("(prefers-reduced-motion: reduce)").matches||ke();let n=!1;const h=new Set;function y(){for(const m of A("[data-fin]",a)){const r=p("video",m);if(!r)continue;!c()&&(h.has(m)||n&&m.getAttribute("aria-pressed")==="true")?(r.src||(r.src=r.dataset.src),m.classList.add("is-playing"),r.play().catch(()=>m.classList.remove("is-playing"))):r.paused||(r.pause(),m.classList.remove("is-playing"))}}const b=p(".fin-tiles",a),P=new IntersectionObserver(m=>{n=m[0].isIntersecting,y()});b&&P.observe(b);const f=m=>{const r=m.target.closest?.("[data-fin]");!r||h.has(r)||m.type!=="focusin"&&m.pointerType!=="mouse"||(h.add(r),y())},g=m=>{const r=m.target.closest?.("[data-fin]");!r||r.contains(m.relatedTarget)||h.delete(r)&&y()};return b?.addEventListener("pointerover",f),b?.addEventListener("pointerout",g),b?.addEventListener("focusin",f),b?.addEventListener("focusout",g),{sync:y,destroy(){P.disconnect(),A("video",b||a).forEach(m=>m.pause())}}}const wt={title:"Einstellungen",render(a,c){const n=d.all();a.classList.add("world","world-settings"),a.innerHTML=`
      ${je({title:"Einstellungen",sub:"Alles wird sofort übernommen",body:`<nav class="sw-jump caps" aria-label="Abschnitte der Einstellungen">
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
            <div class="look-grid">${X.map(e=>lt(e,e.id===n.look)).join("")}</div>
            <div class="set-row"><span>Hell oder dunkel</span>${v("mode",we,n.mode)}</div>
            <p class="muted small">„Automatisch“ richtet sich nach dem Hintergrund, „System“ nach der Einstellung deines Geräts.</p>
            <div class="set-row"><span>Sprache <span class="muted" data-no-i18n>· Language</span></span><span data-no-i18n>${v("lang",[{id:"auto",label:$e==="en"?"Auto":"Automatisch"},{id:"de",label:"Deutsch"},{id:"en",label:"English"}],n.lang||"auto")}</span></div>
            <div class="set-row"><span>Zugnotation</span>${v("notation",it,n.notation)}</div>
            <p class="muted small">Beispiel: <span class="notation-demo" data-notation-demo>${Q()}</span></p>
            <label class="set-row toggle-row"><span>Sparmodus<span class="muted small set-sub">Ohne 3D, Szenen und Konfetti. Für ältere Handys und einen längeren Akku.</span></span><input type="checkbox" class="switch" data-toggle="saver" ${n.saver?"checked":""}/></label>

            <details class="set-more">
              <summary>${l("chevronDown",18)}<span>Eigenes Design anpassen</span></summary>
              <div class="set-more-body">
                <div class="set-row column"><span>Akzentfarbe</span>
                  <div class="swatches">${ee.map(e=>`<button class="swatch" data-accent="${e.id}" style="--c:${e.color}" aria-label="${e.label}" aria-pressed="${e.id===n.accent}" title="${e.label}"></button>`).join("")}</div>
                </div>
                <h3 class="sub-h">Brett</h3>
                <div class="tile-grid">${te.map(e=>`<button class="tile" data-board="${e.id}" aria-pressed="${e.id===n.boardStyle}">${ot(e)}<span>${k(e.label)}</span></button>`).join("")}</div>
                <label class="set-row toggle-row"><span>Koordinaten anzeigen</span><input type="checkbox" class="switch" data-toggle="coords" ${n.coords?"checked":""}/></label>
                <label class="set-row toggle-row"><span>Lebendige Figuren<span class="muted small set-sub">Bedrohte Figuren zittern, ein König im Schach bekommt einen Riss</span></span><input type="checkbox" class="switch" data-toggle="livingPieces" ${n.livingPieces!==!1?"checked":""}/></label>
                <h3 class="sub-h">Figuren</h3>
                <div class="tile-grid pieces">${ae.filter(e=>e.id!=="forge"||se().length||n.pieceSet==="forge").map(e=>`<button class="tile piece-tile" data-pieces="${e.id}" aria-pressed="${e.id===n.pieceSet}"><span class="piece-strip">${ne(e.id)}</span><span>${k(e.label)}</span></button>`).join("")}</div>
                <h3 class="sub-h">Hintergrund</h3>
                <div class="tile-grid">${ie.map(e=>`<button class="tile" data-bg-tile="${e.id}" aria-pressed="${e.id===n.background}"><span class="bg-thumb bgfx" data-bg="${e.id}"></span><span>${k(e.label)}</span></button>`).join("")}</div>
              </div>
            </details>
          </section>

          <section class="card set-section" aria-labelledby="set-cine">
            <h2 id="set-cine">${l("sparkle",18)} Szenen-Kino</h2>
            <p class="muted small">Freie Finisher und Szenen als Vorschau. Antippen spielt sie ab, auch wenn sie unten ausgeschaltet sind.</p>
            <h3 class="sub-h">Finisher-Stil</h3>
            <div class="tile-grid fin-tiles" role="group" aria-label="Finisher-Stil">${J.map(e=>rt(e,(n.finisherStyle||"samurai")===e.id)).join("")}</div>
            <div class="set-row"><span data-legend-status>Legendäre Finisher</span><a class="btn" href="#/trophies">${l("crown",16)} Trophäenraum</a></div>
            <p class="muted small">„Himmel düster“ und „Sonne düster“ zeigen die Mattstellung auf dem Meer. Bei „Zufall“ wird nach jedem Matt neu gelost.</p>
            ${["Matt-Finisher","Anime-Finisher","Szenen"].map(e=>`<h3 class="cine-h">${e}</h3><div class="cine-grid">${U.filter(t=>t.group===e).map(t=>`<button type="button" class="btn cine-btn" data-cine="${t.id}">${l("play",16)}<span>${t.label}</span></button>`).join("")}</div>`).join("")}
          </section>

          <section class="card set-section" aria-labelledby="set-analysis">
            <h2 id="set-analysis">${l("lines",18)} Analyse</h2>
            <div class="set-row"><span>Engine-Tiefe</span>${v("engineDepth",st,n.engineDepth)}</div>
            <label class="set-row toggle-row"><span>Große Engine (PC, ~79 MB, mehrkernig)</span><input type="checkbox" class="switch" data-big-engine ${n.bigEngine?"checked":""} ${L().ok?"":"disabled"}/></label>
            <p class="muted small">${L().ok?`Aktiv: ${k(x())}. Die große Engine ist genauer bei tiefer Taktik und Endspielen und nutzt mehrere Prozessorkerne; beim ersten Start werden ~79 MB geladen.`:k(L().reason)}</p>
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
            <p class="muted small" data-push-info>${k(O())}</p>
            <label class="set-row toggle-row"><span>Tägliche Puzzle-Erinnerung</span><input type="checkbox" class="switch" data-reminder ${n.reminder?.enabled?"checked":""}/></label>
            <label class="set-row"><span>Uhrzeit</span><input type="time" class="time-input" value="${k(n.reminder?.time||"18:00")}" data-reminder-time aria-label="Uhrzeit der Erinnerung"/></label>
            <div class="btn-row">
              <button class="btn btn-sm" data-act="notify-test">${l("info",16)}<span>Test-Benachrichtigung</span></button>
              <button class="btn btn-sm" data-act="ics">${l("daily",16)}<span>Als Kalender-Erinnerung</span></button>
            </div>
            <p class="muted small reminder-info">${at()}</p>
          </section>

          <section class="card set-section" aria-labelledby="set-sound">
            <h2 id="set-sound">${l("play",18)} Ton & Haptik</h2>
            <label class="set-row toggle-row"><span>Sounds</span><input type="checkbox" class="switch" data-toggle="sound" ${n.sound?"checked":""}/></label>
            <label class="set-row column"><span>Lautstärke: <strong data-vol>${Math.round((n.soundVolume??.7)*100)} %</strong></span>
              <input type="range" min="0" max="100" step="5" value="${Math.round((n.soundVolume??.7)*100)}" class="elo-range" data-volume aria-label="Lautstärke" /></label>
            <div class="set-row"><span>Klangstil</span>${v("soundSet",ve,n.soundSet)}</div>
            <p class="muted small">„Brett“ klingt wie dein Brett: Holz klackt, Glas klirrt, Marmor poltert.</p>
            <label class="set-row toggle-row"><span>Klicks der Oberfläche</span><input type="checkbox" class="switch" data-toggle="uiSounds" ${n.uiSounds!==!1?"checked":""}/></label>
            <label class="set-row toggle-row"><span>Vibration (Handy)</span><input type="checkbox" class="switch" data-toggle="haptics" ${n.haptics?"checked":""}/></label>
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
            <div class="set-row"><span>Puzzles pro Tag</span>${v("puzzleGoal",[3,5,10,15].map(e=>({id:String(e),label:String(e)})),String(n.puzzleGoal))}</div>
            <p class="muted small">Der Coach erklärt jeden Fehler regelbasiert aus den Engine-Daten – ohne Internet und kostenlos. Optional kannst du ausführlichere Erklärungen über die Claude API abrufen.</p>
            <label class="set-row column"><span>Claude-API-Key (optional)</span>
              <span class="key-row"><input type="password" class="key-input" autocomplete="off" spellcheck="false" placeholder="${_()?"Gespeichert – zum Ändern neu eingeben":"sk-ant-…"}" aria-label="Claude-API-Key"/>
              <button class="btn btn-sm" type="button" data-act="key-save">${l("check",16)}<span>Speichern</span></button>
              ${_()?`<button class="btn btn-sm btn-ghost" type="button" data-act="key-test">${l("sync",16)}<span>Testen</span></button><button class="icon-btn sm danger" type="button" data-act="key-del" aria-label="API-Key löschen">${l("trash",16)}</button>`:""}</span></label>
            <div class="set-row column"><span>Modell</span>${v("coachModel",q.map(e=>({id:e.id,label:e.label.replace("Claude ","")})),n.coachModel)}</div>
            <p class="muted small cost-note">${q.map(e=>`${e.label}: ${String(e.input).replace(".",",")} $ / ${String(e.output).replace(".",",")} $ pro 1 Mio. Tokens (Ein-/Ausgabe)`).join("<br>")}<br>
              Eine Erklärung braucht grob 600 Eingabe- und 300–1.500 Ausgabe-Tokens (inkl. Denkschritten) – also meist unter 1–3 Cent mit Opus, deutlich weniger mit Haiku. Abgerechnet wird über dein eigenes Anthropic-Konto.<br>
              Der Key bleibt nur auf diesem Gerät (localStorage) und wird direkt an api.anthropic.com gesendet. Nutze ihn nur auf deinen eigenen Geräten.</p>
          </section>

          <section class="card set-section">
            <h2>${l("motion",18)} Bewegung</h2>
            <div class="set-row"><span>Animationen</span>${v("motion",nt,n.motion)}</div>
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
              <button class="btn" data-act="install" ${Se?"":"hidden"}>${l("import",18)}<span>App installieren</span></button>
              <button class="btn" data-act="shortcuts">${l("keyboard",18)}<span>Tastaturkürzel</span></button>
              <button class="btn" data-act="report">${l("alert",18)}<span>Fehler melden</span></button>
              <a class="btn" href="#/profile">${l("profile",18)}<span>Konten verwalten</span></a>
            </div>
            <p class="muted small">${ce()?"Läuft als installierte App.":W().ios?"iPhone/iPad: In Safari auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen – dann startet LucidChess wie eine App, auch offline.":"Installiere LucidChess als App (Chrome/Edge: Symbol in der Adressleiste), dann läuft sie in einem eigenen Fenster und offline."}</p>
          </section>

          </details>
        </div>
      </div>`,de();let h=null;const y=()=>fe()==="dark",b=Re(a,{yaw:-.36,pitch:.2,models:["rook","bench","gear"],load:()=>H(()=>import("./workshop-CHYBWRgc.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(e=>(t,s)=>h=e.buildWorkshop(t,{dark:y(),reduced:s})),onPick:e=>{e==="rook"&&d.set("mode",y()?"light":"dark"),e==="gear"&&(h?.spinGears(Math.random()<.5?-1:1),b.wake())}}),P=d.on(e=>{if(e!=="mode")return;h?.setDark(y()),b.wake();const t=p('[data-seg="mode"]',a);t&&E(t,d.get("mode"))});u(a,"click","[data-cine]",async(e,t)=>{const s=U.find(i=>i.id===t.dataset.cine);if(s){t.disabled=!0;try{if(s.mate){const i=S(...s.mate);await tt({fen:i.after,move:i,myColor:"w",force:!0,style:s.style||"samurai"})||o(d.get("saver")?"Im Sparmodus gibt es keine Szenen.":"Diese Szene braucht WebGL.",{type:"error"})}else if(s.tactic){const i=S(...s.tactic),w=_e({fenBefore:s.tactic[0],move:i,myColor:"w",explore:!0});g.setFen(s.tactic[0],{animate:!1}),g.setLastMove(null,null),await new Promise(z=>setTimeout(z,300)),g.setFen(i.after),g.setLastMove(i.from,i.to),p(".board-host",a)?.scrollIntoView({block:"nearest",behavior:"smooth"}),w?.kind==="tactic"&&Z("tactic",{...w.opts,board:g},{force:!0})}else await Z(s.kind,s.opts(),{force:!0})||o(d.get("saver")?"Im Sparmodus gibt es keine Szenen.":"Diese Szene braucht WebGL.",{type:"error"})}finally{t.disabled=!1}}}),u(a,"click","[data-jump]",(e,t)=>{e.preventDefault();const s=a.querySelector(t.getAttribute("href"))?.closest("section");s?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}),s?.querySelector("h2")?.setAttribute("tabindex","-1"),s?.querySelector("h2")?.focus({preventScroll:!0})}),["set-look","set-analysis"].includes(c.query.jump)&&requestAnimationFrame(()=>p(`#${c.query.jump}`,a)?.scrollIntoView({block:"start"}));const f=new K,g=new Ze(p(".board-host",a),{alive:!0,interactive:!0,movable:()=>f.turn(),legalTargets:e=>f.moves({square:e,verbose:!0}).map(t=>t.to),onMove:(e,t)=>{try{const s=f.move({from:e,to:t,promotion:"q"});return G(s,{gameOver:f.isGameOver()}),g.setFen(f.fen()),g.setLastMove(s.from,s.to),g.setBadge(null),f.isGameOver()&&setTimeout(()=>o(f.isCheckmate()?"Schachmatt!":"Remis",{type:"success"}),350),!0}catch{return!1}}}),m=()=>{f.reset(),["e4","e5","Nf3","Nc6","Bc4","Nf6"].forEach(e=>f.move(e)),g.setFen(f.fen(),{animate:!!g.fen}),g.setLastMove("g8","f6"),g.setBadge(null)};m();const r=(e,t,s)=>A(e,a).forEach(i=>{const w=i.dataset[t]===s;w&&i.getAttribute("aria-pressed")!=="true"&&He(i,380),i.setAttribute("aria-pressed",String(w))}),F=()=>{const e=d.all();r("[data-look-pick]","lookPick",e.look),r("[data-accent]","accent",e.accent),r("[data-board]","board",e.boardStyle),r("[data-pieces]","pieces",e.pieceSet),r("[data-bg-tile]","bgTile",e.background);const t=p('[data-seg="mode"]',a);t&&E(t,e.mode)};u(a,"click","[data-look-pick]",(e,t)=>{Ae(t.dataset.lookPick),F()}),u(a,"click","[data-accent]",(e,t)=>{d.set("accent",t.dataset.accent),r("[data-accent]","accent",t.dataset.accent)}),u(a,"click","[data-board]",(e,t)=>{d.set("boardStyle",t.dataset.board),r("[data-board]","board",t.dataset.board),d.get("soundSet")==="board"&&D("move")}),u(a,"click","[data-pieces]",(e,t)=>{d.set("pieceSet",t.dataset.pieces),r("[data-pieces]","pieces",t.dataset.pieces)}),u(a,"click","[data-bg-tile]",(e,t)=>{d.set("background",t.dataset.bgTile),r("[data-bg-tile]","bgTile",t.dataset.bgTile)}),u(a,"change","[data-big-engine]",(e,t)=>{d.set("bigEngine",t.checked),Pe(),o(t.checked?"Große Engine aktiv – wird beim nächsten Zug geladen.":"Kleine Engine aktiv.",{type:"success"});const s=t.closest("label").nextElementSibling;s&&(s.textContent=`Aktiv: ${x()}.`)}),u(a,"change","[data-reminder]",async(e,t)=>{if(t.checked){const s=await j(p("[data-reminder-time]",a).value||"18:00");o(s.background?"Erinnerung aktiv – auch als Systembenachrichtigung.":"Erinnerung aktiv – du bekommst einen Hinweis beim Öffnen der App.",{type:"success"})}else await ze(),o("Erinnerung ausgeschaltet.",{type:"info"})}),u(a,"change","[data-game-push]",async(e,t)=>{t.disabled=!0;const s=t.checked?await Ee():await Be();t.disabled=!1,t.checked=!!d.get("gamePush"),p("[data-push-info]",a).textContent=O(),o(s.message,{type:s.ok?"success":"info",ms:6e3})}),u(a,"change","[data-reminder-time]",async(e,t)=>{d.set("reminder",{...d.get("reminder")||{},time:t.value||"18:00"}),d.get("reminder").enabled&&await j(t.value)}),u(a,"change","[data-restore]",async(e,t)=>{const s=t.files?.[0];if(s)try{const{counts:i}=await Ue(s);o(`Backup eingespielt: ${i.games} Partien, ${i.analyses} Analysen.`,{type:"success"}),setTimeout(()=>location.reload(),1200)}catch(i){o(i.message,{type:"error"})}});let N="";const B=()=>{const e=p("[data-cloud]",a);if(!e)return;const t=ge();t.user?e.innerHTML=`<p class="small">Angemeldet als <strong>${k(t.user.email||"")}</strong>. Partien, Analysen, Puzzles, Repertoire, Ziele und Einstellungen gleichen sich zwischen deinen Geräten ab.</p>
          <p class="muted small" data-cloud-status>${t.running?"Synchronisiere …":t.error?`Fehler: ${k(t.error)}`:t.lastSync?`Zuletzt synchronisiert ${Je(t.lastSync)}${t.pending?`, ${t.pending} Änderungen offen`:""}`:"Noch nicht synchronisiert."}</p>
          <div class="btn-row"><button class="btn btn-sm btn-primary" data-act="cloud-sync" ${t.running?"disabled":""}>${l("sync",16)}<span>Jetzt synchronisieren</span></button>
          <button class="btn btn-sm btn-ghost" data-act="cloud-logout">${l("logout",16)}<span>Abmelden</span></button></div>`:e.innerHTML=`<p class="muted small">Melde dich an, um deine Daten zwischen Handy und PC abzugleichen. Ohne Anmeldung bleibt alles nur auf diesem Gerät.</p>
          <form class="cloud-form" data-cloud-form>
            <input type="email" autocomplete="email" data-cloud-email placeholder="deine@email.de" aria-label="E-Mail-Adresse" value="${k(N)}"/>
            <input type="password" autocomplete="current-password" data-cloud-pass placeholder="Passwort (mind. 6 Zeichen)" aria-label="Passwort"/>
            <div class="btn-row"><button class="btn btn-sm btn-primary" type="submit" data-act="cloud-signin">${l("arrowRight",16)}<span>Anmelden</span></button>
            <button class="btn btn-sm" type="button" data-act="cloud-signup">${l("plus",16)}<span>Konto erstellen</span></button>
            <button class="btn btn-sm btn-ghost" type="button" data-act="cloud-reset">Passwort vergessen?</button></div>
          </form>`,be()&&t.user&&e.insertAdjacentHTML("afterbegin",`<div class="cloud-form"><p class="small"><strong>Neues Passwort festlegen</strong></p>
          <input type="password" autocomplete="new-password" data-cloud-newpass placeholder="Neues Passwort" aria-label="Neues Passwort"/>
          <div class="btn-row"><button class="btn btn-sm btn-primary" data-act="cloud-newpass">${l("check",16)}<span>Speichern</span></button></div></div>`)};B();const Y=ue.on("sync-cloud",B);u(a,"submit","[data-cloud-form]",e=>{e.preventDefault(),p('[data-act="cloud-signin"]',a)?.click()}),u(a,"click",'[data-act^="cloud-"]',async(e,t)=>{const s=t.dataset.act;try{const i=()=>p("[data-cloud-email]",a)?.value.trim()||"",w=()=>p("[data-cloud-pass]",a)?.value||"",z=()=>/^\S+@\S+\.\S+$/.test(i())||(o("Bitte eine gültige E-Mail-Adresse eingeben.",{type:"info"}),!1);if(s==="cloud-signin"||s==="cloud-signup"){if(!z())return;if(w().length<6)return o("Das Passwort braucht mindestens 6 Zeichen.",{type:"info"});if(N=i(),t.disabled=!0,s==="cloud-signin")await Te(i(),w()),o("Angemeldet – deine Daten werden abgeglichen.",{type:"success"});else{const $=await Le(i(),w());o($.confirmed?"Konto erstellt und angemeldet.":"Konto erstellt! Bestätige den Link in der E-Mail (egal in welchem Browser) und melde dich dann hier an.",{type:"success",ms:8e3})}}if(s==="cloud-reset"){if(!z())return;await De(i()),o("E-Mail zum Zurücksetzen verschickt. Öffne den Link und lege dort ein neues Passwort fest.",{type:"success",ms:7e3})}if(s==="cloud-newpass"){const $=p("[data-cloud-newpass]",a).value;if($.length<6)return o("Mindestens 6 Zeichen.",{type:"info"});await Me($),o("Neues Passwort gespeichert.",{type:"success"})}if(s==="cloud-sync"){const $=await Ce();$&&o(`Synchronisiert: ${$.pulled} empfangen, ${$.pushed} gesendet.`,{type:"success"})}s==="cloud-logout"&&(await Ke(),o("Abgemeldet. Deine Daten bleiben auf diesem Gerät.",{type:"info"}))}catch(i){t.disabled=!1,o(i.message||"Synchronisierung fehlgeschlagen.",{type:"error"})}B()});const I=()=>{const e=p("[data-backup-last]",a),t=Ve();e&&(e.textContent=t?`Letzte Sicherung: ${new Date(t).toLocaleDateString(he,{day:"numeric",month:"long",year:"numeric"})}`:"Noch keine Sicherung auf diesem Gerät.")};I(),navigator.storage?.estimate?.().then(e=>{const t=p("[data-storage]",a);t&&e?.usage&&(t.textContent=`Belegt: ${(e.usage/1e6).toFixed(1).replace(".",",")} MB auf diesem Gerät.`)}),u(a,"change","[data-toggle]",(e,t)=>{d.set(t.dataset.toggle,t.checked),t.dataset.toggle==="sound"&&t.checked&&G({san:"e4"}),t.dataset.toggle==="saver"&&o(t.checked?"Sparmodus an. 3D und Szenen sind ab der nächsten Seite aus.":"Sparmodus aus. 3D und Szenen sind ab der nächsten Seite wieder da.",{type:"success"})}),u(a,"input","[data-volume]",(e,t)=>{d.set("soundVolume",Number(t.value)/100),p("[data-vol]",a).textContent=`${t.value} %`}),u(a,"change","[data-volume]",()=>D("move",{force:!0})),u(a,"click","[data-sound]",(e,t)=>D(t.dataset.sound,{force:!0}));const T=ct(a);return u(a,"click","[data-fin]",(e,t)=>{et(null),p("[data-legend-status]",a).textContent="Legendäre Finisher",d.set("finisherStyle",t.dataset.fin),A("[data-fin]",a).forEach(s=>s.setAttribute("aria-pressed",String(s===t))),T.sync()}),u(a,"click",".seg-btn",(e,t)=>{const s=t.closest(".segmented");d.set(s.dataset.seg,s.dataset.seg==="puzzleGoal"?Number(t.dataset.value):t.dataset.value),E(s,t.dataset.value),s.dataset.seg==="soundSet"&&R(),s.dataset.seg==="notation"&&(p("[data-notation-demo]",a).innerHTML=Q()),s.dataset.seg==="lang"&&setTimeout(()=>location.reload(),250)}),A(".segmented",a).forEach(e=>E(e,d.get(e.dataset.seg))),Ye().then(e=>{!e||Xe()?.style!==e.id||!a.isConnected||(p("[data-legend-status]",a).textContent=`Aktiv · ${e.name}`,A("[data-fin]",a).forEach(t=>t.setAttribute("aria-pressed","false")),T.sync())}),u(a,"click","[data-cls]",(e,t)=>{const s=t.dataset.cls;g.setBadge(g.lastMove?.[1]||"f6",s)}),u(a,"click","[data-act]",async(e,t)=>{const s=t.dataset.act;if(s==="reset-board"&&m(),s==="sound-test"&&R(),s==="key-save"){const i=p(".key-input",a).value.trim();if(!i)return o("Bitte einen API-Key eingeben.",{type:"info"});V(i),o("API-Key gespeichert (nur auf diesem Gerät).",{type:"success"}),c.keys(null),location.reload()}if(s==="key-del"&&(V(""),o("API-Key gelöscht.",{type:"success"}),location.reload()),s==="key-test"){t.classList.add("spinning");const i=await qe();t.classList.remove("spinning"),o(i.ok?"Verbindung zur Claude API klappt.":i.message,{type:i.ok?"success":"error"})}if(s==="reset-theme"&&(d.reset(),c.keys(null),location.reload()),s==="shortcuts"&&Fe(),s==="install"&&await Ne()&&(t.hidden=!0),s==="notify-test"&&(await Ie()||o("Benachrichtigungen sind hier nicht erlaubt oder nicht verfügbar.",{type:"info"})),s==="ics"){const i=p("[data-reminder-time]",a).value||"18:00";await We(new Blob([xe(i)],{type:"text/calendar"}),"lucidchess-puzzles.ics","Puzzle-Erinnerung")}if(s==="backup"){const i=await Qe();if(!i)return;o(`Sicherung erstellt (${(i.size/1e6).toFixed(1).replace(".",",")} MB).`,{type:"success"}),I()}if(s==="report"&&H(()=>import("./index-BO37QpZY.js").then(i=>i.bR),__vite__mapDeps([6,7]),import.meta.url).then(i=>i.openReport()),s==="wipe"){if(!await Oe({title:"Alle Daten löschen?",text:"Konten, Partien, Analysen und Einstellungen werden von diesem Gerät entfernt. Das lässt sich nicht rückgängig machen.",confirm:"Alles löschen",danger:!0}))return;await Ge.destroy(),localStorage.clear(),location.hash="#/start",location.reload()}}),c.keys({f:{desc:"Vorschau-Brett drehen",run:()=>g.flip()}}),()=>{b.destroy(),T.destroy(),P(),Y(),g.destroy()}}};export{wt as default};
