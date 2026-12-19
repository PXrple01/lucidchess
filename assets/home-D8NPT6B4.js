const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-9TeatVxl.js","./three.module-DAfjJb5G.js","./RoomEnvironment-Cwdk_cOz.js","./models-Chl6Sp-v.js","./RoundedBoxGeometry-CkxBwPtX.js","./glb-lq8a0JFU.js","./index-ni5Havbq.js","./index-Dq_FGNLd.css","./casket-QA8LVBOS.js"])))=>i.map(i=>d[i]);
import{s as y,i as l,d as C,f as x,e as p,g as q,u as P,h as _,j as z,m as K,_ as $,k as w,n as R,p as T,q as A,t as D,v as E,w as M,a as I}from"./index-ni5Havbq.js";import{o as j}from"./importDialog-Drtykx8D.js";import{s as H}from"./staticBoard-C1uE3XUv.js";import{s as L}from"./notation-vTCrINQi.js";const O=/^[A-Za-z0-9_-]{2,30}$/,Y={title:"Willkommen",render(e,{query:a}){const m=y.accounts;e.innerHTML=`
      <div class="home">
        <div class="home-deco" aria-hidden="true">
          ${["wN","bQ","wR","bB","wK","bP"].map((s,n)=>`<svg class="deco-pc d${n}" viewBox="0 0 100 100"><use href="#pc-${s}"/></svg>`).join("")}
        </div>
        <div class="home-card">
          ${m.length?`<a class="home-back icon-btn" href="#/games" aria-label="Zurück zu den Partien">${l("chevronLeft")}</a>`:""}
          <div class="home-casket" hidden><canvas class="home-casket-canvas" aria-hidden="true"></canvas></div>
          <div class="home-brand"><span class="home-logo">${C(40)}</span><span class="home-name">LucidChess</span></div>
          <h1 class="home-title">${a.add?"Weiteres Konto hinzufügen":'Deine <span class="nw">Schachpartien.</span> Klar analysiert.'}</h1>
          <p class="home-sub">${a.add?"Gib einen weiteren Benutzernamen ein. Du kannst später jederzeit zwischen den Konten wechseln.":"Gib deinen Benutzernamen von Chess.com oder Lichess ein. LucidChess lädt deine Partien, prüft jeden Zug mit Stockfish und zeigt dir, wo die Partie gekippt ist."}</p>

          <form class="link-form" novalidate>
            ${x("site",[{id:"chesscom",label:"Chess.com"},{id:"lichess",label:"Lichess"}],"chesscom")}
            <label class="magic-input">
              <span class="mi-icon">${l("profile",22)}</span>
              <input name="user" type="text" inputmode="text" autocomplete="username" autocapitalize="off" spellcheck="false"
                placeholder=" " maxlength="30" aria-label="Benutzername" aria-describedby="home-hint" />
              <span class="mi-label" data-site-label>Chess.com-Benutzername</span>
              <button class="mi-submit" type="submit" aria-label="Konto verknüpfen">${l("arrowRight",22)}</button>
            </label>
            <p class="form-hint" id="home-hint">Kein Passwort nötig. LucidChess liest nur öffentliche Daten.</p>
          </form>

          <div class="link-result" aria-live="polite"></div>

          ${m.length?`<div class="saved-accounts"><span class="muted small">Gespeicherte Konten</span><div class="chip-row">
                ${m.map(s=>`<button class="account-chip" data-user="${p(s.username)}">${q(s.avatar,s.displayName,26)}<span>${p(s.displayName)}</span></button>`).join("")}</div></div>`:""}
          <div class="home-alt">
            <button class="btn btn-ghost home-import" type="button">${l("file",18)}<span>PGN einfügen</span></button>
            ${a.add?"":`<a class="btn btn-ghost home-free" href="#/training">${l("play",18)}<span>Ohne Konto loslegen</span></a>`}
          </div>
        </div>
        ${Q()}
      </div>`;const o=e.querySelector(".link-form"),r=o.querySelector("input"),t=o.querySelector(".magic-input"),u=e.querySelector(".link-result");let d="chesscom";const v=o.querySelector(".segmented");P(v,d),_(v,"click",".seg-btn",(s,n)=>{d=n.dataset.value,P(v,d),o.querySelector("[data-site-label]").textContent=d==="lichess"?"Lichess-Benutzername":"Chess.com-Benutzername",u.innerHTML="",r.focus()}),z(e.querySelectorAll(".home-card > *"),{delay:60,y:14});let h=null,c=null,S=!0;const f=!K(),g=e.querySelector(".home-casket");let b=!1;try{b=localStorage.getItem("lc.casket")==="1",localStorage.setItem("lc.casket","1")}catch{}const N=a.add?"LucidChess":y.active?.displayName||"LucidChess";Promise.all([$(()=>import("./stage-9TeatVxl.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),$(()=>import("./casket-QA8LVBOS.js"),__vite__mapDeps([8,4,1,5,6,7,3]),import.meta.url),$(()=>import("./glb-lq8a0JFU.js").then(s=>s.c),__vite__mapDeps([5,1,6,7]),import.meta.url).then(s=>s.preload(["casket","king","rook","knight","trophy","clock"]))]).then(([{createStage:s},{buildCasket:n}])=>{if(S){if(g.hidden=!1,c=s({canvas:g.querySelector("canvas"),reduced:f,yaw:-.16,pitch:.46,margin:.94,build:i=>h=n(i,{reduced:f,name:N,opened:b}),onPick:i=>{if(i==="keys")return c?.hop(1);h?.toggle(),c?.wake()}}),!c)return g.hidden=!0;e.querySelector(".home").classList.add("has-casket"),!b&&!f&&setTimeout(()=>{h?.open(),c?.wake()},700)}}).catch(()=>g.hidden=!0);let k=!1;return o.addEventListener("submit",async s=>{if(s.preventDefault(),k)return;const n=r.value.trim();if(!O.test(n)){w(t),B(u,{icon:"info",title:"Ungültiger Name",text:"2–30 Zeichen: Buchstaben, Zahlen, _ oder -."});return}k=!0,t.classList.add("is-loading"),r.disabled=!0,u.innerHTML=Z();try{const i=await R(n,d);V(u,i),h?.engrave(i.displayName),c?.wake(),T(i.username,{months:3}).catch(()=>{})}catch(i){w(t),B(u,A(i,n,d)),r.disabled=!1,r.focus()}finally{k=!1,t.classList.remove("is-loading")}}),_(e,"click",".account-chip",(s,n)=>{y.setActive(n.dataset.user),I.go("/games")}),e.querySelector(".home-import").addEventListener("click",()=>j()),matchMedia("(pointer: coarse)").matches||setTimeout(()=>r.focus({preventScroll:!0}),350),()=>{S=!1,c?.destroy()}}};function Z(){return'<div class="profile-preview is-skeleton"><span class="sk sk-avatar"></span><div class="pp-main"><span class="sk sk-line" style="width:55%"></span><span class="sk sk-line sm" style="width:35%"></span></div></div>'}function B(e,a){e.innerHTML=`<div class="link-msg">${l(a.icon,22)}<div><strong>${p(a.title)}</strong><p>${p(a.text)}</p></div></div>`,E(e.firstElementChild,420)}const G="r1b1kbnr/pppp1Npp/8/6q1/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5";function Q(){return`<figure class="home-demo">
      <div class="home-demo-board">${H(G,{marks:[{sq:"e5",color:"var(--sq-last)"},{sq:"f7",color:"var(--sq-last)"}],arrows:[{from:"g5",to:"g2",color:"#d64541"}]}).replace('aria-label="Brettstellung"','aria-label="Beispielstellung nach 5. Springer schlägt f7, ein Patzer"').replace("</svg>",`<g transform="translate(578 122) scale(1.3)"><circle r="16" fill="var(--cls-blunder)" stroke="#fff" stroke-opacity=".9" stroke-width="2"/><g color="var(--cls-blunder-ink, #fff)">${D("blunder")}</g></g></svg>`)}</div>
      <figcaption>
        <p><strong>5. ${L("Nxf7")}?? ist ein Patzer.</strong> Nach 5…${L("Qxg2")} droht Matt. Besser war 5. ${L("Bxf7+")}.</p>
        <p class="home-demo-eval"><span>Stockfish</span><span class="ev">−0,6</span><span aria-hidden="true">→</span><span class="sr-only">danach</span><span class="ev bad">−4,5</span></p>
      </figcaption>
    </figure>`}const U={bullet:"Bullet",blitz:"Blitz",rapid:"Rapid",daily:"Daily"};function V(e,a){const m=a.ratings||{},o=["bullet","blitz","rapid","daily"].map(t=>`<div class="pp-rating"><span class="muted pp-tc">${l(t,16)}<span>${U[t]}</span></span><strong data-to="${m[t]?.rating??""}">–</strong></div>`).join("");e.innerHTML=`<div class="profile-preview">
      ${q(a.avatar,a.displayName,56)}
      <div class="pp-main"><strong>${p(a.displayName)}</strong><span class="muted small">${p(a.name||(a.site==="lichess"?"Lichess":"Chess.com"))}</span></div>
      <div class="pp-ratings">${o}</div>
    </div>
    <a class="btn btn-primary btn-lg go-games" href="#/games"><span>Zu meinen Partien</span>${l("arrowRight",20)}</a>`;const r=e.querySelector(".profile-preview");E(r.querySelector(".avatar"),600),e.querySelectorAll("[data-to]").forEach(t=>t.dataset.to&&M(t,Number(t.dataset.to))),z(e.children,{delay:90})}export{Y as default};
