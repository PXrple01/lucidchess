const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-DGvCc03P.js","./three.module-BUuWQoYC.js","./RoomEnvironment-xtMHo0ZO.js","./models-DZ20AT58.js","./RoundedBoxGeometry-2FGwPgIO.js","./glb-D0ZgqO7P.js","./index-TzjLgh2a.js","./index-CoGMJntz.css","./casket-IqK2yEdh.js"])))=>i.map(i=>d[i]);
import{s as b,i as l,d as q,e as c,f as w,g as S,m as z,_ as k,h as P,j as E,k as N,n as C,p as x,q as R,t as L,u as A,a as D}from"./index-TzjLgh2a.js";import{o as K}from"./importDialog-GpF9tm1Q.js";import{s as T}from"./staticBoard-C1uE3XUv.js";import{s as y}from"./notation-DfabyTpG.js";const I=/^[A-Za-z0-9_-]{3,25}$/,W={title:"Willkommen",render(e,{query:s}){const d=b.accounts;e.innerHTML=`
      <div class="home">
        <div class="home-deco" aria-hidden="true">
          ${["wN","bQ","wR","bB","wK","bP"].map((a,n)=>`<svg class="deco-pc d${n}" viewBox="0 0 100 100"><use href="#pc-${a}"/></svg>`).join("")}
        </div>
        <div class="home-card">
          ${d.length?`<a class="home-back icon-btn" href="#/games" aria-label="Zurück zu den Partien">${l("chevronLeft")}</a>`:""}
          <div class="home-casket" hidden><canvas class="home-casket-canvas" aria-hidden="true"></canvas></div>
          <div class="home-brand"><span class="home-logo">${q(40)}</span><span class="home-name">LucidChess</span></div>
          <h1 class="home-title">${s.add?"Weiteres Konto hinzufügen":'Deine <span class="nw">Chess.com-Partien.</span> Klar analysiert.'}</h1>
          <p class="home-sub">${s.add?"Gib einen weiteren Chess.com-Benutzernamen ein. Du kannst später jederzeit zwischen den Konten wechseln.":"Gib deinen Chess.com-Benutzernamen ein. LucidChess lädt deine Partien, prüft jeden Zug mit Stockfish und zeigt dir, wo die Partie gekippt ist."}</p>

          <form class="link-form" novalidate>
            <label class="magic-input">
              <span class="mi-icon">${l("profile",22)}</span>
              <input name="user" type="text" inputmode="text" autocomplete="username" autocapitalize="off" spellcheck="false"
                placeholder=" " maxlength="25" aria-label="Chess.com-Benutzername" aria-describedby="home-hint" />
              <span class="mi-label">Chess.com-Benutzername</span>
              <button class="mi-submit" type="submit" aria-label="Konto verknüpfen">${l("arrowRight",22)}</button>
            </label>
            <p class="form-hint" id="home-hint">Kein Passwort nötig. LucidChess liest nur öffentliche Daten.</p>
          </form>

          <div class="link-result" aria-live="polite"></div>

          ${d.length?`<div class="saved-accounts"><span class="muted small">Gespeicherte Konten</span><div class="chip-row">
                ${d.map(a=>`<button class="account-chip" data-user="${c(a.username)}">${w(a.avatar,a.displayName,26)}<span>${c(a.displayName)}</span></button>`).join("")}</div></div>`:""}
          <button class="btn btn-ghost home-import" type="button">${l("file",18)}<span>PGN einfügen oder importieren</span></button>
        </div>
        ${Z()}
      </div>`;const p=e.querySelector(".link-form"),r=p.querySelector("input"),t=p.querySelector(".magic-input"),m=e.querySelector(".link-result");S(e.querySelectorAll(".home-card > *"),{delay:60,y:14});let u=null,o=null,$=!0;const g=!z(),h=e.querySelector(".home-casket");let v=!1;try{v=localStorage.getItem("lc.casket")==="1",localStorage.setItem("lc.casket","1")}catch{}const B=s.add?"LucidChess":b.active?.displayName||"LucidChess";Promise.all([k(()=>import("./stage-DGvCc03P.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),k(()=>import("./casket-IqK2yEdh.js"),__vite__mapDeps([8,4,1,5,6,7,3]),import.meta.url),k(()=>import("./glb-D0ZgqO7P.js").then(a=>a.c),__vite__mapDeps([5,1,6,7]),import.meta.url).then(a=>a.preload(["casket","king","rook","knight","trophy","clock"]))]).then(([{createStage:a},{buildCasket:n}])=>{if($){if(h.hidden=!1,o=a({canvas:h.querySelector("canvas"),reduced:g,yaw:-.16,pitch:.46,margin:.94,build:i=>u=n(i,{reduced:g,name:B,opened:v}),onPick:i=>{if(i==="keys")return o?.hop(1);u?.toggle(),o?.wake()}}),!o)return h.hidden=!0;e.querySelector(".home").classList.add("has-casket"),!v&&!g&&setTimeout(()=>{u?.open(),o?.wake()},700)}}).catch(()=>h.hidden=!0);let f=!1;return p.addEventListener("submit",async a=>{if(a.preventDefault(),f)return;const n=r.value.trim();if(!I.test(n)){P(t),_(m,{icon:"info",title:"Ungültiger Name",text:"3–25 Zeichen: Buchstaben, Zahlen, _ oder -."});return}f=!0,t.classList.add("is-loading"),r.disabled=!0,m.innerHTML=M();try{const i=await E(n);O(m,i),u?.engrave(i.displayName),o?.wake(),N(i.username,{months:3}).catch(()=>{})}catch(i){P(t),_(m,C(i,n)),r.disabled=!1,r.focus()}finally{f=!1,t.classList.remove("is-loading")}}),x(e,"click",".account-chip",(a,n)=>{b.setActive(n.dataset.user),D.go("/games")}),e.querySelector(".home-import").addEventListener("click",()=>K()),matchMedia("(pointer: coarse)").matches||setTimeout(()=>r.focus({preventScroll:!0}),350),()=>{$=!1,o?.destroy()}}};function M(){return'<div class="profile-preview is-skeleton"><span class="sk sk-avatar"></span><div class="pp-main"><span class="sk sk-line" style="width:55%"></span><span class="sk sk-line sm" style="width:35%"></span></div></div>'}function _(e,s){e.innerHTML=`<div class="link-msg">${l(s.icon,22)}<div><strong>${c(s.title)}</strong><p>${c(s.text)}</p></div></div>`,L(e.firstElementChild,420)}const j="r1b1kbnr/pppp1Npp/8/6q1/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5";function Z(){return`<figure class="home-demo">
      <div class="home-demo-board">${T(j,{marks:[{sq:"e5",color:"var(--sq-last)"},{sq:"f7",color:"var(--sq-last)"}],arrows:[{from:"g5",to:"g2",color:"#d64541"}]}).replace('aria-label="Brettstellung"','aria-label="Beispielstellung nach 5. Springer schlägt f7, ein Patzer"').replace("</svg>",`<g transform="translate(578 122) scale(1.3)"><circle r="16" fill="var(--cls-blunder)" stroke="#fff" stroke-opacity=".9" stroke-width="2"/><g color="var(--cls-blunder-ink, #fff)">${R("blunder")}</g></g></svg>`)}</div>
      <figcaption>
        <p><strong>5. ${y("Nxf7")}?? ist ein Patzer.</strong> Nach 5…${y("Qxg2")} droht Matt. Besser war 5. ${y("Bxf7+")}.</p>
        <p class="home-demo-eval"><span>Stockfish</span><span class="ev">−0,6</span><span aria-hidden="true">→</span><span class="sr-only">danach</span><span class="ev bad">−4,5</span></p>
      </figcaption>
    </figure>`}const H={bullet:"Bullet",blitz:"Blitz",rapid:"Rapid",daily:"Daily"};function O(e,s){const d=s.ratings||{},p=["bullet","blitz","rapid","daily"].map(t=>`<div class="pp-rating"><span class="muted pp-tc">${l(t,16)}<span>${H[t]}</span></span><strong data-to="${d[t]?.rating??""}">–</strong></div>`).join("");e.innerHTML=`<div class="profile-preview">
      ${w(s.avatar,s.displayName,56)}
      <div class="pp-main"><strong>${c(s.displayName)}</strong><span class="muted small">${c(s.name||"Chess.com")}</span></div>
      <div class="pp-ratings">${p}</div>
    </div>
    <a class="btn btn-primary btn-lg go-games" href="#/games"><span>Zu meinen Partien</span>${l("arrowRight",20)}</a>`;const r=e.querySelector(".profile-preview");L(r.querySelector(".avatar"),600),e.querySelectorAll("[data-to]").forEach(t=>t.dataset.to&&A(t,Number(t.dataset.to))),S(e.children,{delay:90})}export{W as default};
