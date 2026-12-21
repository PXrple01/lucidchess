const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./card-C9UhvMBp.js","./RoundedBoxGeometry-C_Xeiu8J.js","./three.module-D-pc-FX9.js","./props-B-s8_nYY.js","./models-Dv4yBqKL.js","./glb-DOrdugV-.js","./index-BO37QpZY.js","./index-Dn4AxLrH.css"])))=>i.map(i=>d[i]);
import{h as L,s as f,O as P,i as d,V as z,C as E,L as N,e as u,g as x,w as K,j as T,_,l as q,o as D,m as H,aZ as j,b8 as M,F as S,b9 as R,q as O}from"./index-BO37QpZY.js";import{r as w,T as C,n as k}from"./format-Ddnszbdk.js";import{o as B}from"./importDialog-BWB-5yaH.js";import{h as I,m as G}from"./hero-BSVoboJw.js";import{c as U,l as V}from"./legends-DrKSSzow.js";import{p as X}from"./personality-BTxKk84X.js";const A=l=>l>=2e3?"gold":l>=1400?"silver":"bronze";async function Y(l){const c=document.querySelector("[data-opp]");if(!c)return;const y=await q(l.username).catch(()=>[]),b=new Map;for(const e of y){const n=D(e);if(!n?.name||n.name==="?")continue;const o=n.name.toLowerCase(),t=b.get(o)||{name:n.name,n:0,w:0,d:0,l:0,rating:null,last:null};t.n++,e.result==="win"?t.w++:e.result==="loss"?t.l++:e.result==="draw"&&t.d++,t.last||(t.last=e,t.rating=n.rating),b.set(o,t)}const h=[...b.values()].filter(e=>e.n>=2).sort((e,n)=>n.n-e.n).slice(0,8);if(!c.isConnected||!h.length)return;c.hidden=!1,c.querySelector("[data-opp-count]").textContent=`${h.length} Karten`;const v=c.querySelector("[data-opp-stack]"),a=c.querySelector("[data-opp-live]");v.innerHTML=h.map((e,n)=>{const o=e.n?Math.round((e.w+e.d/2)/e.n*100):0;return`<article class="opp-card t-${A(e.rating||0)}" data-i="${n}" aria-label="${u(e.name)}">
        <span class="opp-foil" aria-hidden="true"></span>
        <header><strong class="opp-name">${u(e.name)}</strong><span class="opp-rating">${e.rating??"–"}</span></header>
        <div class="opp-big"><b>${k(e.n)}</b><span>Partien gegen dich</span></div>
        <div class="opp-bar" aria-hidden="true"><i style="flex:${e.w}" class="w"></i><i style="flex:${e.d}" class="d"></i><i style="flex:${e.l}" class="l"></i></div>
        <p class="opp-wdl"><span><b>${e.w}</b>Siege</span><span><b>${e.d}</b>Remis</span><span><b>${e.l}</b>Niederl.</span></p>
        <p class="opp-foot"><span>${o} % Punkte</span><a href="#/game/${encodeURIComponent(e.last.id)}">Letzte Partie</a></p>
      </article>`}).join("");const r=[...v.children];let s=r.map((e,n)=>n);const p=(e=null,n=1)=>{s.forEach((t,i)=>{const m=r[t];m.style.setProperty("--pos",i),m.style.zIndex=String(r.length-i),m.classList.toggle("is-top",i===0),m.toggleAttribute("inert",i!==0),m.setAttribute("aria-hidden",i===0?"false":"true")}),e&&H()&&e.animate([{transform:`translate(${n*60}%, -6%) rotate(${n*14}deg)`,opacity:.4},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)",composite:"add"});const o=h[s[0]];a.textContent=`${o.name}: ${o.n} Partien, ${o.w} Siege, ${o.d} Remis, ${o.l} Niederlagen`},$=()=>{const e=r[s[0]];s=[...s.slice(1),s[0]],p(e,1)},g=()=>{s=[s[s.length-1],...s.slice(0,-1)],p(r[s[0]],-1)};p(),v.addEventListener("click",e=>{e.target.closest("a")||e.target.closest(".opp-card.is-top")&&$()}),c.querySelector("[data-opp-next]").addEventListener("click",$),c.querySelector("[data-opp-prev]").addEventListener("click",g),v.addEventListener("pointermove",e=>{const n=e.target.closest(".opp-card.is-top");if(!n)return;const o=n.getBoundingClientRect();n.style.setProperty("--mx",`${(e.clientX-o.left)/o.width*100}%`),n.style.setProperty("--my",`${(e.clientY-o.top)/o.height*100}%`)})}const et={title:"Profil",render(l){let c=null,y;function b(){y?.();const a=P("[data-player]",l);y=V(!1,r=>{a.isConnected&&(a.innerHTML=X(r?.player,!0))})}l.classList.add("world","world-profile");const h=async()=>{const a=f.active;if(!a){l.innerHTML=`<header class="page-head"><div class="ph-text"><h1>Profil</h1></div>
          <div class="ph-actions"><a class="icon-btn" href="#/settings" aria-label="Einstellungen">${d("settings")}</a></div></header><div data-player></div>`,b(),l.appendChild(z({mood:"calm",title:"Noch kein Konto",text:"Verknüpfe dein Konto von Chess.com oder Lichess, um Profil und Ratings zu sehen.",action:{label:"Konto verknüpfen",href:"#/start",icon:"profile"}}));return}const r=await E.count("games","account",a.username),s=a.ratings||{},p=a.joined?`Dabei seit ${new Date(a.joined).toLocaleDateString(N,{month:"long",year:"numeric"})}`:"",$=[a.name,a.country].filter(Boolean).map(u).join(", ");l.innerHTML=`
        ${I({title:"Profil",sub:`Aktualisiert ${w(a.profileUpdatedAt)}`,body:`<div class="pw-id">
              ${x(a.avatar,a.displayName,56)}
              <div><p class="pw-name">${a.title?`<span class="title-tag">${u(a.title)}</span>`:""}${u(a.displayName)}</p>
              <p class="muted small">${$}${$&&p?"<br>":""}${p}</p></div>
            </div>
            <div class="world-actions">
              <button class="btn btn-ghost" data-act="refresh">${d("sync",18)}<span>Aktualisieren</span></button>
              <a class="btn btn-ghost" href="${u(a.url)}" target="_blank" rel="noopener">${d("external",18)}<span>Auf ${a.site==="lichess"?"Lichess":"Chess.com"}</span></a>
            </div>
            <p class="world-hint muted small">Tipp: Tippe die Karte an, sie dreht sich um</p>`})}
        <div data-player></div>
        <div class="profile-grid">
          <section class="ratings">
            ${["bullet","blitz","rapid","daily"].map(t=>{const i=s[t],m=i?i.win+i.loss+i.draw:0;return`<div class="card rating-card ${i?"":"is-empty"}">
                  <span class="rc-head">${d(C[t].icon,18)}${C[t].label}</span>
                  <strong class="rc-value" data-to="${i?.rating??""}">–</strong>
                  <span class="muted small">${i?`Bestwert ${i.best??"–"}, ${k(m)} Partien`:"Noch nicht gespielt"}</span>
                </div>`}).join("")}
          </section>

          <section class="card opp-section" data-opp hidden>
            <div class="card-head"><h2>Häufigste Gegner</h2><span class="muted small" data-opp-count></span></div>
            <div class="opp-wrap">
              <div class="opp-stack" data-opp-stack></div>
              <div class="opp-side">
                <p class="muted small">Tippe die oberste Karte an, um zur nächsten zu blättern.</p>
                <div class="btn-row">
                  <button class="btn btn-sm" data-opp-prev>${d("chevronLeft",16)}<span>Zurück</span></button>
                  <button class="btn btn-sm" data-opp-next><span>Nächste Karte</span>${d("chevronRight",16)}</button>
                </div>
                <p class="sr-only" aria-live="polite" data-opp-live></p>
              </div>
            </div>
          </section>

          <section class="card accounts-card">
            <div class="card-head"><h2>Konten</h2><a class="btn btn-ghost btn-sm" href="#/start?add=1">${d("plus",16)}<span>Hinzufügen</span></a></div>
            <ul class="account-list">
              ${f.accounts.map(t=>`<li class="${t.username===a.username?"current":""}">
                    ${x(t.avatar,t.displayName,40)}
                    <span class="al-text"><strong>${u(t.displayName)}</strong><small class="muted">${t.lastSync?`Synchronisiert ${w(t.lastSync)}`:t.site==="lichess"?"Lichess":"Chess.com"}</small></span>
                    ${t.username===a.username?`<span class="pill">${d("check",14)}Aktiv</span>`:`<button class="btn btn-sm" data-switch="${u(t.username)}">${d("swap",16)}<span>Wechseln</span></button>`}
                    <button class="icon-btn sm danger" data-remove="${u(t.username)}" aria-label="${u(t.displayName)} entfernen">${d("trash",18)}</button>
                  </li>`).join("")}
            </ul>
          </section>

          <section class="card data-card">
            <div class="card-head"><h2>Daten</h2></div>
            <div class="stat-line"><span class="muted">${d("database",18)} Gespeicherte Partien</span><strong data-games>${k(r)}</strong></div>
            <div class="stat-line"><span class="muted">${d("sync",18)} Letzte Synchronisierung</span><strong>${a.lastSync?w(a.lastSync):"–"}</strong></div>
            <div class="btn-row">
              <button class="btn" data-act="import">${d("file",18)}<span>PGN importieren</span></button>
              <a class="btn" href="#/settings">${d("palette",18)}<span>Darstellung</span></a>
              <a class="btn" href="#/training?tab=awards">${d("star",18)}<span>Auszeichnungen</span></a>
            </div>
          </section>
        </div>`,l.querySelectorAll("[data-to]").forEach(t=>t.dataset.to&&K(t,Number(t.dataset.to),{duration:1100})),T(l.querySelectorAll(".profile-grid > *, .rating-card"),{delay:50}),b(),Y(a),c?.destroy();let g=null;const e=Math.max(0,...["bullet","blitz","rapid","daily"].map(t=>s[t]?.rating||0)),n={tier:A(e),name:a.displayName,title:a.title||"",line:p||(a.site==="lichess"?"Lichess":"Chess.com"),stats:["bullet","blitz","rapid","daily"].map(t=>({label:C[t].label,value:s[t]?.rating?String(s[t].rating):"",sub:s[t]?.best?`Best ${s[t].best}`:""})),back:[{label:"gespeicherte Partien",value:k(r)},{label:"Konten",value:String(f.accounts.length)},{label:"zuletzt synchronisiert",value:a.lastSync?w(a.lastSync):"–"}]};c=G(l,{yaw:-.32,pitch:.06,models:["king"],load:()=>_(()=>import("./card-C9UhvMBp.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(t=>(i,m)=>g=t.buildHeroCard(i,{...n,reduced:m})),onPick:()=>{g?.flip(),c.wake()}}),c.ready.then(()=>document.fonts?.ready).then(()=>{g?.repaint(),c.wake()});const o=l.querySelector(".world-canvas");o.addEventListener("pointermove",t=>{if(t.pointerType==="touch"||!g)return;const i=o.getBoundingClientRect();g.pointer((t.clientX-i.left)/i.width*2-1,-((t.clientY-i.top)/i.height*2-1)),c.wake()}),o.addEventListener("pointerleave",()=>{g?.pointer(0,0),c.wake()})};L(l,"click","[data-switch]",(a,r)=>f.setActive(r.dataset.switch)),L(l,"click","[data-remove]",async(a,r)=>{const s=f.accounts.find($=>$.username===r.dataset.remove);await j({title:"Konto entfernen?",text:`${s?.displayName} und alle lokal gespeicherten Partien dieses Kontos werden gelöscht. Auf ${s?.site==="lichess"?"Lichess":"Chess.com"} bleibt alles erhalten.`,confirm:"Entfernen",danger:!0})&&(await M(r.dataset.remove),S("Konto entfernt",{type:"success"}),f.accounts.length?h():location.hash="#/start")}),L(l,"click","[data-act]",async(a,r)=>{if(r.dataset.act==="import"&&B(),r.dataset.act==="refresh"){r.classList.add("spinning");try{await R(f.active.username,{force:!0}),S("Profil aktualisiert",{type:"success"}),h()}catch(s){const p=O(s);S(`${p.title}: ${p.text}`,{type:"error"})}finally{r.classList.remove("spinning")}}}),h();const v=f.on("games-updated",({account:a})=>{a===U()&&P("[data-player]",l)&&b()});return()=>{v(),y?.(),c?.destroy()}}};export{et as default};
