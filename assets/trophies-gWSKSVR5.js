const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diorama-BF0Esi0b.js","./stage-DdIBQ29x.js","./three.module--T60Npcw.js","./RoomEnvironment-CcK6ysSW.js","./models-1YnXqN8v.js","./RoundedBoxGeometry-7G4N48J4.js","./glb-BUaS7isY.js","./index-HNNhzNbD.js","./index-D5GJcF_U.css","./board3d-CnkA0qgu.js"])))=>i.map(i=>d[i]);
import{i as m,O as o,h as k,s as C,F as N,_ as S,m as A,a8 as H,e as G,b as I}from"./index-HNNhzNbD.js";import{c as O,l as E,T as j,r as V,s as w,e as z}from"./legends-CEPTa5Sg.js";import{s as U}from"./staticBoard-C1uE3XUv.js";import{s as W}from"./format-DHAFL-q8.js";import{s as Z}from"./notation-eVBDy0EB.js";import{w as J,m as X}from"./finisher-Eq9BQogV.js";import{f as Y,s as ee,p as te}from"./personality-DKnvz7Mz.js";const ae={temple:["r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 1 7","Nf3#","e1"],express:["6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1","Qd8#","g8"],mate:["r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4","Qxf7#","e8"],swift:["rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 2","Qh4#","e1"],pawn:["k7/p1K5/1P6/8/8/8/8/8 w - - 0 1","b7#","a8"],promotion:["k7/2P5/1K6/8/8/8/8/8 w - - 0 1","c8=Q#","a8"]};function se(s){const[i,g,l]=ae[s],a=new H(i).move(g);return{move:a,king:l,attackers:[a.to]}}function ne(s,i,g,l,a){const d=s.legendary&&w()?.style===s.id,p=m("play",16);return`<div class="lg-kicker">${s.legendary?"Legendärer Finisher":"Trophäe"} <span>·</span> ${i?"Freigeschaltet":"Gesperrt"}</div>
    <h2>${s.name}</h2>
    <p>${s.goal}</p>
    ${i?`<div class="lg-log">
      <a href="#/game/${encodeURIComponent(i.id)}">
        <b>${Z(i.move.san)}</b>
        <span><strong>gegen <span data-no-i18n>${G(i.opponent)}</span></strong>
        <small>${i.endTime?W(i.endTime):""} · Partie ansehen ${m("arrowRight",13)}</small></span>
      </a>
      ${l>1?`<div class="lg-step">
        <button data-step="-1" aria-label="Vorherige Partie">${m("chevronLeft",18)}</button>
        ${g+1} / ${l}
        <button data-step="1" aria-label="Nächste Partie">${m("chevronRight",18)}</button>
      </div>`:""}
    </div>
    <div class="lg-actions">
      ${a?`<button class="lg-btn" data-replay>${p} ${s.legendary?"Finisher ansehen":"Matt abspielen"}</button>`:""}
      ${s.legendary?`<button class="lg-btn lg-ghost" data-equip aria-pressed="${!!d}">${d?m("check",17)+" Aktiv · Ablegen":"Als Finisher wählen"}</button>`:""}
    </div>
    ${!a||!I.get("mateFinisher")?`<a class="lg-note" href="#/settings?jump=${a?"set-analysis":"set-look"}">${a?"Automatische Matt-Finisher sind ausgeschaltet.":"Für 3D und Film brauchst du WebGL und einen ausgeschalteten Sparmodus."}</a>`:""}`:`<a class="lg-btn" href="#/training?tab=bots">Gegen einen Bot spielen ${m("arrowRight",16)}</a>`}`}const ge={title:"Trophäenraum",render(s,{query:i}){let g,l,a,d,p,T=0,$=!1;const L=J();s.innerHTML=`<header class="page-head"><div class="ph-text"><h1>Trophäenraum</h1>
      <p class="ph-sub muted" data-progress>Partien werden geprüft …</p></div>
      <a href="#/profile" aria-label="Profil" class="btn">${m("profile",16)} <span>Profil</span></a></header>
      <div class="lg-room" hidden>
        <section class="lg-case">
          <div class="lg-scene">${Y()}<div data-display></div><small data-caption></small></div>
          <div class="lg-details" aria-live="polite"></div>
        </section>
        <div class="lg-shelf" role="group" aria-label="Trophäen"></div>
      </div><div data-personality></div>`;const y=o("[data-display]",s),F=o("[data-caption]",s),h=o(".lg-details",s),x=o(".lg-shelf",s),R=o(".lg-room",s);async function B(t){l?.destroy(),l=null;const{move:n,attackers:r,king:u}=t,f=[...r.map(e=>({sq:e,color:"#ffc34c"})),{sq:u,color:"#fc6353"}];y.innerHTML=U(n.after,{orientation:n.color,marks:f});const c=d?"Mattstellung":"Beispielstellung";if(F.textContent=c,!L)return;const b=o("svg",y);try{const{prepareDiorama:e,mountDiorama:v}=await S(async()=>{const{prepareDiorama:K,mountDiorama:M}=await import("./diorama-BF0Esi0b.js");return{prepareDiorama:K,mountDiorama:M}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url);if(await e(),$||!b.isConnected)return;const P=document.createElement("canvas");if(P.setAttribute("aria-label",c),y.append(P),l=v(P,t,!A(),a.id==="express"),!l)return P.remove();b.remove(),A()&&(F.textContent=`${c} · Ziehen zum Drehen`)}catch{o("canvas",y)?.remove()}}function Q(){h.innerHTML=ne(a,d,T,a.games.length,L);for(const t of x.children)t.setAttribute("aria-pressed",String(t.dataset.trophy===a.id)),t.classList.toggle("is-equipped",t.dataset.trophy===w()?.style)}function q(t,n=0){a=t,T=n,d=t.games[n],R.dataset.theme=t.id,Q(),B(d||se(t.id))}function _(){g?.(),g=E(!0,t=>{if($)return;const n=o("[data-progress]",s);if(!t){n.textContent="Das lokale Archiv konnte nicht gelesen werden.";return}p=j.map(e=>({...e,games:t.wins.filter(v=>v.awards.includes(e.id))}));const r=p.filter(e=>e.games.length),u=V(t.wins),f=r.find(e=>e.id===u);n.textContent=`${C.active?.displayName||"Gast"} · ${r.length} von ${p.length} Trophäen · ${r.filter(e=>e.legendary).length} von ${p.filter(e=>e.legendary).length} Finishern`,x.innerHTML=p.map(e=>`<button type="button" class="lg-tile ${e.games.length?"earned":""}" data-trophy="${e.id}">
          ${ee(e.id)}<strong>${e.title}</strong>
          <small>${e.games.length?`${e.games.length} ${e.games.length===1?"Sieg":"Siege"}`:"Gesperrt"}</small>
        </button>`).join(""),R.hidden=!1;const c=d?.id||i.game,b=p.find(e=>e.id===a?.id)||r.find(e=>e.games.some(v=>v.id===c))||f||r[0]||p[0];q(b,Math.max(0,b.games.findIndex(e=>e.id===c))),o("[data-personality]",s).innerHTML=te(t.player)})}k(x,"click","[data-trophy]",(t,n)=>q(p.find(r=>r.id===n.dataset.trophy))),k(h,"click","[data-step]",(t,n)=>{const r=a.games.length;q(a,(T+Number(n.dataset.step)+r)%r),o(`[data-step="${n.dataset.step}"]`,h).focus({preventScroll:!0})}),k(h,"click","[data-equip]",()=>{const t=w()?.style===a.id;z(t?null:a.id,d.id),Q(),o("[data-equip]",h).focus({preventScroll:!0}),N(t?"Standardstil wieder aktiv":`${a.name} ausgewählt`,{type:"success"})}),k(h,"click","[data-replay]",async(t,n)=>{n.disabled=!0;const{move:r,id:u}=d,f=a.legendary?{style:a.id,proofId:u}:{},c=await X({fen:r.after,move:r,myColor:r.color,force:!0,...f});n.disabled=!1,!$&&!c&&N("Finisher konnte nicht abgespielt werden.",{type:"error"})});const D=C.on("games-updated",({account:t})=>{t===O()&&_()});return _(),()=>{$=!0,D(),g?.(),l?.destroy()}}};export{ge as default};
