import{aa as b,ab as y,b2 as h,s as g,a0 as P,aR as x,u as w,w as E,ag as $,i as f}from"./index-BkG-snn8.js";function k({onDone:m}={}){const n=b(`<form class="import-form">
    <label class="drop-zone" tabindex="0">
      <input type="file" accept=".pgn,.txt,application/x-chess-pgn,text/plain" multiple hidden />
      ${f("file",30)}
      <strong>PGN-Datei wählen</strong>
      <span class="muted small">oder hierher ziehen</span>
    </label>
    <div class="or"><span>oder einfügen</span></div>
    <textarea name="pgn" rows="7" spellcheck="false" placeholder='[Event "Partie"]&#10;1. e4 e5 2. Sf3 …'></textarea>
    <p class="import-status muted small" aria-live="polite"></p>
    <div class="row-end">
      <button type="button" class="btn btn-ghost" data-close>Abbrechen</button>
      <button type="submit" class="btn btn-primary">${f("import",18)}<span>Importieren</span></button>
    </div>
  </form>`),v=y({title:"PGN importieren",content:n}),r=n.querySelector("textarea"),i=n.querySelector("input[type=file]"),a=n.querySelector(".drop-zone"),l=n.querySelector(".import-status"),d=async e=>{const s=await Promise.all([...e].map(t=>t.text()));r.value=s.join(`

`);const o=h(r.value).length;l.textContent=`${o} ${o===1?"Partie":"Partien"} gefunden.`};i.addEventListener("change",()=>i.files.length&&d(i.files)),a.addEventListener("keydown",e=>(e.key==="Enter"||e.key===" ")&&i.click()),["dragenter","dragover"].forEach(e=>a.addEventListener(e,s=>{s.preventDefault(),a.classList.add("is-over")})),["dragleave","drop"].forEach(e=>a.addEventListener(e,()=>a.classList.remove("is-over"))),a.addEventListener("drop",e=>{e.preventDefault(),e.dataTransfer?.files?.length&&d(e.dataTransfer.files)}),n.addEventListener("submit",async e=>{e.preventDefault();const s=h(r.value);if(!s.length){l.textContent="Bitte füge eine PGN ein oder wähle eine Datei.",r.focus();return}const o=g.active?.username||"local",t=[];let c=0;for(const p of s)try{const u=new P;if(u.loadPgn(p),u.history().length===0&&!/\[FEN /.test(p))throw new Error("leer");t.push(x(p,o))}catch{c++}if(!t.length){l.textContent="Keine gültige Partie erkannt. Prüfe das PGN-Format.";return}await w.putMany("games",t),g.emit("games-updated",{account:o}),v.close(),E(`${t.length} ${t.length===1?"Partie":"Partien"} importiert${c?`, ${c} übersprungen`:""}`,{type:"success"}),$(null,{count:50}),m?.(t),t.length===1?location.hash=`#/game/${encodeURIComponent(t[0].id)}`:location.hash.startsWith("#/games")||(location.hash="#/games")})}export{k as o};
