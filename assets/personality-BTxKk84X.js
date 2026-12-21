import{i as o}from"./index-BO37QpZY.js";const n={temple:"M12 32Q17 29 17 20A7 7 0 0 1 31 20Q31 29 36 32Z M22 13V9H26V13 M22 36Q24 40 26 36 M17 26H31 M10 23Q10 16 15 12 M38 23Q38 16 33 12",express:"M15 29V16Q24 11 33 16V29L36 33H12Z M20 13L19 9H29L28 13 M15 20H33 M18 33L12 40 M30 33L36 40 M17 37H31 M24 23A3 3 0 1 0 24 29A3 3 0 1 0 24 23 M10 20L5 18 M38 20L43 18 M10 25H6 M38 25H42",mate:"M10 16L18 22L24 12L30 22L38 16L34 31H14Z M15 36H33 M24 23V26",swift:"M29 7L11 27H22L19 41L37 19H26Z",pawn:"M15 36H33L28 29V23Q34 17 29 12Q24 7 19 12Q14 17 20 23V29Z M17 24H31 M11 28H8 M37 28H40",promotion:"M11 33L8 22L17 26L24 19L31 26L40 22L37 33Z M12 37H36 M18 15L24 9L30 15",Berserker:"M12 36L31 17L37 11L35 19L15 39 M11 29L19 37 M36 36L12 12L14 20L33 39 M29 37L37 29",Verteidiger:"M24 8L37 13V23Q37 33 24 40Q11 33 11 23V13Z M24 14V34 M16 20H32",Stratege:"M14 37H34L30 32V22L34 18V11H29V15H26V11H22V15H19V11H14V18L18 22V32Z M18 22H30 M18 31H30 M24 26V28",Marathonspieler:"M14 10H34 M14 38H34 M17 10Q16 19 24 24Q16 29 17 38 M31 10Q32 19 24 24Q32 29 31 38 M19 16H29 M20 34L24 30L28 34",Allrounder:"M24 7L28 20L41 24L28 28L24 41L20 28L7 24L20 20Z M13 13L16 16 M35 13L32 16 M13 35L16 32 M35 35L32 32"};function i(e){return`<svg class="lg-seal" viewBox="-8 -8 64 64" aria-hidden="true" fill="none" stroke="currentColor">
    <circle cx="24" cy="24" r="28" stroke-width=".7" opacity=".55"/>
    <circle cx="24" cy="24" r="25" stroke-dasharray="36 3.27" transform="rotate(4.5 24 24)"/>
    <path d="M24 -8l2 4-2 4-2-4z M24 48l2 4-2 4-2-4z M-8 24l4-2 4 2-4 2z M48 24l4-2 4 2-4 2z" stroke="none" fill="currentColor"/>
    <path d="${n[e]||n.Allrounder}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`}function l(){return`<svg class="lg-sky" viewBox="-270 -200 540 400" aria-hidden="true">
    <g transform="translate(0 41)" stroke="currentColor" fill="none">
      <g opacity=".35">${Array.from({length:96},(t,r)=>`<path transform="rotate(${r*3.75})" d="M0 -193v${r%4?5:14}"/>`).join("")}<circle r="197"/><circle r="177" stroke-width=".5"/>
      <circle r="164" stroke-dasharray="1 6"/><path d="M-240 0H240 M0 -224V220" stroke-width=".6"/></g>
      <path d="M-155 -119L-160 -132L-147 -128L-144 -115Z M155 -119L160 -132L147 -128L144 -115Z"/>
      <path d="M0 -228Q2 -201 22 -197Q2 -193 0 -166Q-2 -193 -22 -197Q-2 -201 0 -228" fill="currentColor"/>
      <path d="M-254 -35L-205 -102L-186 -86L-195 -60L-254 -35 M185 -106L208 -54L235 -59L254 -128" opacity=".3"/>
      <path d="M-254 -35h1M-205 -102h1M-186 -86h1M-195 -60h1M185 -106h1M208 -54h1M235 -59h1M254 -128h1" stroke-width="4" stroke-linecap="round"/>
    </g></svg>`}function c(e,t=!1){const r=e?e.n===1?"Erste Partie":`Letzte ${e.n} Partien`:"",s=e?[[`${e.checks}/${e.moves}`,"Schachgebote / Züge"],[`${e.castles}/${e.n}`,"Rochade bis Zug 10"],[`${e.resisted}/${e.n}`,"Punkte nach 3+ Schachgeboten"],[`${e.long}/${e.n}`,"40 Züge oder mehr"]]:[];return`<section class="lg-profile">
    ${i(e?.type)}
    <div class="lg-identity">
      <div class="lg-kicker">Spielerpersönlichkeit</div>
      <h2>${e?.type||"Noch offen"}</h2>
      <p>${e?.why||"Spiele gegen einen Bot oder im 1 gegen 1. Auch Partien aus deinem verknüpften Konto zählen."}</p>
      ${e?`<small>${r}${e.n<5?" · Erste Tendenz":""}</small>`:""}
    </div>
    ${e?`<dl>${s.map(([M,a])=>`<div><dt>${a}</dt><dd>${M}</dd></div>`).join("")}</dl>`:""}
    ${t?`<a class="lg-btn" href="#/trophies">${o("crown",17)} Trophäenraum ${o("arrowRight",16)}</a>`:""}
  </section>`}export{l as f,c as p,i as s};
