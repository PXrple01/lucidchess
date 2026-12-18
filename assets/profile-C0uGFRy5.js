const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./card-19MA_8Fj.js","./RoundedBoxGeometry-2FGwPgIO.js","./three.module-BUuWQoYC.js","./props-CtB5fcrx.js","./models-BH_e_dCI.js","./glb-CBkpUgO9.js","./index-B79EXb0-.js","./index-z4k1LI6n.css"])))=>i.map(i=>d[i]);
import{h as S,s as h,i as c,U as A,C as E,e as u,g as x,w as z,j as N,_ as K,l as _,o as q,m as D,aY as T,b7 as j,F as L,b8 as H,q as R}from"./index-B79EXb0-.js";import{r as w,T as P,n as k}from"./format-BwYppMK_.js";import{o as M}from"./importDialog-B3NMqysb.js";import{h as B,m as I}from"./hero-BfDMtQty.js";const C=o=>o>=2e3?"gold":o>=1400?"silver":"bronze";async function G(o){const i=document.querySelector("[data-opp]");if(!i)return;const g=await _(o.username).catch(()=>[]),a=new Map;for(const t of g){const e=q(t);if(!e?.name||e.name==="?")continue;const s=e.name.toLowerCase(),p=a.get(s)||{name:e.name,n:0,w:0,d:0,l:0,rating:null,last:null};p.n++,t.result==="win"?p.w++:t.result==="loss"?p.l++:t.result==="draw"&&p.d++,p.last||(p.last=t,p.rating=e.rating),a.set(s,p)}const r=[...a.values()].filter(t=>t.n>=2).sort((t,e)=>e.n-t.n).slice(0,8);if(!i.isConnected||!r.length)return;i.hidden=!1,i.querySelector("[data-opp-count]").textContent=`${r.length} Karten`;const l=i.querySelector("[data-opp-stack]"),m=i.querySelector("[data-opp-live]");l.innerHTML=r.map((t,e)=>{const s=t.n?Math.round((t.w+t.d/2)/t.n*100):0;return`<article class="opp-card t-${C(t.rating||0)}" data-i="${e}" aria-label="${u(t.name)}">
        <span class="opp-foil" aria-hidden="true"></span>
        <header><strong class="opp-name">${u(t.name)}</strong><span class="opp-rating">${t.rating??"–"}</span></header>
        <div class="opp-big"><b>${k(t.n)}</b><span>Partien gegen dich</span></div>
        <div class="opp-bar" aria-hidden="true"><i style="flex:${t.w}" class="w"></i><i style="flex:${t.d}" class="d"></i><i style="flex:${t.l}" class="l"></i></div>
        <p class="opp-wdl"><span><b>${t.w}</b>Siege</span><span><b>${t.d}</b>Remis</span><span><b>${t.l}</b>Niederl.</span></p>
        <p class="opp-foot"><span>${s} % Punkte</span><a href="#/game/${encodeURIComponent(t.last.id)}">Letzte Partie</a></p>
      </article>`}).join("");const d=[...l.children];let n=d.map((t,e)=>e);const b=(t=null,e=1)=>{n.forEach((p,$)=>{const v=d[p];v.style.setProperty("--pos",$),v.style.zIndex=String(d.length-$),v.classList.toggle("is-top",$===0),v.toggleAttribute("inert",$!==0),v.setAttribute("aria-hidden",$===0?"false":"true")}),t&&D()&&t.animate([{transform:`translate(${e*60}%, -6%) rotate(${e*14}deg)`,opacity:.4},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)",composite:"add"});const s=r[n[0]];m.textContent=`${s.name}: ${s.n} Partien, ${s.w} Siege, ${s.d} Remis, ${s.l} Niederlagen`},y=()=>{const t=d[n[0]];n=[...n.slice(1),n[0]],b(t,1)},f=()=>{n=[n[n.length-1],...n.slice(0,-1)],b(d[n[0]],-1)};b(),l.addEventListener("click",t=>{t.target.closest("a")||t.target.closest(".opp-card.is-top")&&y()}),i.querySelector("[data-opp-next]").addEventListener("click",y),i.querySelector("[data-opp-prev]").addEventListener("click",f),l.addEventListener("pointermove",t=>{const e=t.target.closest(".opp-card.is-top");if(!e)return;const s=e.getBoundingClientRect();e.style.setProperty("--mx",`${(t.clientX-s.left)/s.width*100}%`),e.style.setProperty("--my",`${(t.clientY-s.top)/s.height*100}%`)})}const X={title:"Profil",render(o){let i=null;o.classList.add("world","world-profile");const g=async()=>{const a=h.active;if(!a){o.innerHTML=`<header class="page-head"><div class="ph-text"><h1>Profil</h1></div>
          <div class="ph-actions"><a class="icon-btn" href="#/settings" aria-label="Einstellungen">${c("settings")}</a></div></header>`,o.appendChild(A({mood:"calm",title:"Noch kein Konto",text:"Verknüpfe dein Konto von Chess.com oder Lichess, um Profil und Ratings zu sehen.",action:{label:"Konto verknüpfen",href:"#/start",icon:"profile"}}));return}const r=await E.count("games","account",a.username),l=a.ratings||{},m=a.joined?`Dabei seit ${new Date(a.joined).toLocaleDateString("de-DE",{month:"long",year:"numeric"})}`:"",d=[a.name,a.country].filter(Boolean).map(u).join(", ");o.innerHTML=`
        ${B({title:"Profil",sub:`Aktualisiert ${w(a.profileUpdatedAt)}`,body:`<div class="pw-id">
              ${x(a.avatar,a.displayName,56)}
              <div><p class="pw-name">${a.title?`<span class="title-tag">${u(a.title)}</span>`:""}${u(a.displayName)}</p>
              <p class="muted small">${d}${d&&m?"<br>":""}${m}</p></div>
            </div>
            <div class="world-actions">
              <button class="btn btn-ghost" data-act="refresh">${c("sync",18)}<span>Aktualisieren</span></button>
              <a class="btn btn-ghost" href="${u(a.url)}" target="_blank" rel="noopener">${c("external",18)}<span>Auf ${a.site==="lichess"?"Lichess":"Chess.com"}</span></a>
            </div>
            <p class="world-hint muted small">Tipp: Tippe die Karte an, sie dreht sich um</p>`})}
        <div class="profile-grid">
          <section class="ratings">
            ${["bullet","blitz","rapid","daily"].map(t=>{const e=l[t],s=e?e.win+e.loss+e.draw:0;return`<div class="card rating-card ${e?"":"is-empty"}">
                  <span class="rc-head">${c(P[t].icon,18)}${P[t].label}</span>
                  <strong class="rc-value" data-to="${e?.rating??""}">–</strong>
                  <span class="muted small">${e?`Bestwert ${e.best??"–"}, ${k(s)} Partien`:"Noch nicht gespielt"}</span>
                </div>`}).join("")}
          </section>

          <section class="card opp-section" data-opp hidden>
            <div class="card-head"><h2>Häufigste Gegner</h2><span class="muted small" data-opp-count></span></div>
            <div class="opp-wrap">
              <div class="opp-stack" data-opp-stack></div>
              <div class="opp-side">
                <p class="muted small">Tippe die oberste Karte an, um zur nächsten zu blättern.</p>
                <div class="btn-row">
                  <button class="btn btn-sm" data-opp-prev>${c("chevronLeft",16)}<span>Zurück</span></button>
                  <button class="btn btn-sm" data-opp-next><span>Nächste Karte</span>${c("chevronRight",16)}</button>
                </div>
                <p class="sr-only" aria-live="polite" data-opp-live></p>
              </div>
            </div>
          </section>

          <section class="card accounts-card">
            <div class="card-head"><h2>Konten</h2><a class="btn btn-ghost btn-sm" href="#/start?add=1">${c("plus",16)}<span>Hinzufügen</span></a></div>
            <ul class="account-list">
              ${h.accounts.map(t=>`<li class="${t.username===a.username?"current":""}">
                    ${x(t.avatar,t.displayName,40)}
                    <span class="al-text"><strong>${u(t.displayName)}</strong><small class="muted">${t.lastSync?`Synchronisiert ${w(t.lastSync)}`:t.site==="lichess"?"Lichess":"Chess.com"}</small></span>
                    ${t.username===a.username?`<span class="pill">${c("check",14)}Aktiv</span>`:`<button class="btn btn-sm" data-switch="${u(t.username)}">${c("swap",16)}<span>Wechseln</span></button>`}
                    <button class="icon-btn sm danger" data-remove="${u(t.username)}" aria-label="${u(t.displayName)} entfernen">${c("trash",18)}</button>
                  </li>`).join("")}
            </ul>
          </section>

          <section class="card data-card">
            <div class="card-head"><h2>Daten</h2></div>
            <div class="stat-line"><span class="muted">${c("database",18)} Gespeicherte Partien</span><strong data-games>${k(r)}</strong></div>
            <div class="stat-line"><span class="muted">${c("sync",18)} Letzte Synchronisierung</span><strong>${a.lastSync?w(a.lastSync):"–"}</strong></div>
            <div class="btn-row">
              <button class="btn" data-act="import">${c("file",18)}<span>PGN importieren</span></button>
              <a class="btn" href="#/settings">${c("palette",18)}<span>Darstellung</span></a>
              <a class="btn" href="#/training?tab=awards">${c("star",18)}<span>Auszeichnungen</span></a>
            </div>
          </section>
        </div>`,o.querySelectorAll("[data-to]").forEach(t=>t.dataset.to&&z(t,Number(t.dataset.to),{duration:1100})),N(o.querySelectorAll(".profile-grid > *, .rating-card"),{delay:50}),G(a),i?.destroy();let n=null;const b=Math.max(0,...["bullet","blitz","rapid","daily"].map(t=>l[t]?.rating||0)),y={tier:C(b),name:a.displayName,title:a.title||"",line:m||(a.site==="lichess"?"Lichess":"Chess.com"),stats:["bullet","blitz","rapid","daily"].map(t=>({label:P[t].label,value:l[t]?.rating?String(l[t].rating):"",sub:l[t]?.best?`Best ${l[t].best}`:""})),back:[{label:"gespeicherte Partien",value:k(r)},{label:"Konten",value:String(h.accounts.length)},{label:"zuletzt synchronisiert",value:a.lastSync?w(a.lastSync):"–"}]};i=I(o,{yaw:-.32,pitch:.06,models:["king"],load:()=>K(()=>import("./card-19MA_8Fj.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(t=>(e,s)=>n=t.buildHeroCard(e,{...y,reduced:s})),onPick:()=>{n?.flip(),i.wake()}}),i.ready.then(()=>document.fonts?.ready).then(()=>{n?.repaint(),i.wake()});const f=o.querySelector(".world-canvas");f.addEventListener("pointermove",t=>{if(t.pointerType==="touch"||!n)return;const e=f.getBoundingClientRect();n.pointer((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height*2-1)),i.wake()}),f.addEventListener("pointerleave",()=>{n?.pointer(0,0),i.wake()})};return S(o,"click","[data-switch]",(a,r)=>h.setActive(r.dataset.switch)),S(o,"click","[data-remove]",async(a,r)=>{const l=h.accounts.find(d=>d.username===r.dataset.remove);await T({title:"Konto entfernen?",text:`${l?.displayName} und alle lokal gespeicherten Partien dieses Kontos werden gelöscht. Auf ${l?.site==="lichess"?"Lichess":"Chess.com"} bleibt alles erhalten.`,confirm:"Entfernen",danger:!0})&&(await j(r.dataset.remove),L("Konto entfernt",{type:"success"}),h.accounts.length?g():location.hash="#/start")}),S(o,"click","[data-act]",async(a,r)=>{if(r.dataset.act==="import"&&M(),r.dataset.act==="refresh"){r.classList.add("spinning");try{await H(h.active.username,{force:!0}),L("Profil aktualisiert",{type:"success"}),g()}catch(l){const m=R(l);L(`${m.title}: ${m.text}`,{type:"error"})}finally{r.classList.remove("spinning")}}}),g(),()=>i?.destroy()}};export{X as default};
