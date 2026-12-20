// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxvwcjsr';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/krone-CpjV7PAh.png","5913cfbc3e0b"],["./assets/panoramas-DTJ8OAyU.webp","106d473767a5"],["./assets/index-D5GJcF_U.css","c1ea800f1585"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/personality-CafrsjWw.css","ba9221e08521"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-B_vfoMUi.css","129debcbd33e"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-HNNhzNbD.js","d669524de36f"],["./assets/quickSearch-DikvhDVQ.js","e41592fd1047"],["./assets/home-BpIDr3Fr.js","621ef391b005"],["./assets/menu-BUndpHen.js","305e91740eea"],["./assets/games-D3Owf2oP.js","0b8980094d2e"],["./assets/game-B1pBREaq.js","bf034cf41198"],["./assets/today-B47Vjwp2.js","340d66641933"],["./assets/dashboard-CO94b2d_.js","06cb95fb949c"],["./assets/coach-DMSeX4Pt.js","62ecd5068f4f"],["./assets/training-C2nNm_TX.js","42f80a37ba55"],["./assets/bots-DRasZFHZ.js","ca7e93ca2304"],["./assets/dashCharts-C4SIJIsU.js","d1915c4be340"],["./assets/stats-D1O0j5lB.js","eaf1c9442934"],["./assets/versus-DGO1YPI6.js","e8268ce4f9ad"],["./assets/victoryLink-BqlS_8ZJ.js","1e05f02ae863"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/trophies-gWSKSVR5.js","c9457b4c865d"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-CBJIhWhO.js","e75a1005aedb"],["./assets/importDialog-DgbfbFaw.js","5a4cdd36e510"],["./assets/personality-DKnvz7Mz.js","5170519e1d0a"],["./assets/settings-rgw7b-Gj.js","ebaa4b5e7b20"],["./assets/backup-2kEXw24J.js","4d0634eddb99"],["./assets/claude-D5trnlVe.js","eedf7b821a2c"],["./assets/exportImage-CWOMYlc6.js","74124763f0f8"],["./assets/cinema-BbWy5SUT.js","25e9cce5a0a3"],["./assets/notation-eVBDy0EB.js","3a59de266c4f"],["./assets/finisher-Eq9BQogV.js","b608aab0e6f8"],["./assets/hero-CfSyeX2y.js","0f704a9cd5e9"],["./assets/format-DHAFL-q8.js","8239ae0bbdf2"],["./assets/legends-CEPTa5Sg.js","e5abcfd35386"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-8mC1pJ1y.js","ba768c9a65ed"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-B030Vqle.js","494b3e6f5efb"],["./assets/keychain3d-DAtrnKZo.js","ec9161cc915a"],["./assets/clock-B0-mQOzq.js","6f5488e7e625"],["./assets/scale-xQY3xGUf.js","311434b5cf75"],["./assets/machine-BvhxSN9L.js","678cc1a2534f"],["./assets/mvp-Dly_ImIj.js","272e37759df8"],["./assets/relief-DEmq6H0C.js","61c9c05ad1c9"],["./assets/trailer-CAva3Jm4.js","c42f2ed52cf2"],["./assets/index-Cnr0L-yY.js","94cd9ec33c1a"],["./assets/finisher-Tpr_NmMx.js","0baddc4cd6f1"],["./assets/core-Cec2cvb3.js","fe3204761450"],["./assets/stage-DdIBQ29x.js","8186df16027e"],["./assets/three.module--T60Npcw.js","5f1cec88b434"],["./assets/RoomEnvironment-CcK6ysSW.js","bc6fbe0046a3"],["./assets/models-1YnXqN8v.js","623b609b23a4"],["./assets/RoundedBoxGeometry-7G4N48J4.js","7b8b286b3648"],["./assets/glb-BUaS7isY.js","b88ae6beb8b7"],["./assets/board3d-CnkA0qgu.js","95c62d3e200b"],["./assets/props-kpib51ul.js","cd22dbb25244"],["./assets/cine-DuLobpAT.js","8116d912a59e"],["./assets/slice-mcd-qhQ4.js","9e128bf34e05"],["./assets/spotlight-MxvqLVUR.js","03495b083b11"],["./assets/inksac-BMvQWA7c.js","0871208c0c15"],["./assets/tacticFlash-BAJVv_kt.js","115b4215de6f"],["./assets/promotion-DisVkLvW.js","06c632e8eed9"],["./assets/stalemate-DSub7SOC.js","4c049c1cb3b0"],["./assets/repetition-BD_DnJxY.js","cf801f2382ce"],["./assets/trophy-BKq0Fbbv.js","36b2d073850b"],["./assets/medals-DB4cHi-Q.js","11de1c693c75"],["./assets/levelmap-BWFpnK6l.js","324f3b8f0339"],["./assets/forgeCase-BVxjFb-Y.js","6fb34427efe1"],["./assets/mountain-DYgNUE1D.js","b721c1202baf"],["./assets/inkStory-1DSSqOZT.js","cce8662ae885"],["./assets/shot-B-rYlOnH.js","2c6ddd1b166f"],["./assets/bookshelf-b5vQdC1u.js","45cf2c1898fa"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-CZufWmJW.js","2cb4f56bedcc"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/diorama-BF0Esi0b.js","d746453cce4a"],["./assets/card-B_3EgxW6.js","cf71f1e4b9d8"],["./assets/workshop-Dl05WU67.js","eac2abf23223"],["./assets/node.browser-vG1LrIYD.js","cc59f0d66ca7"],["./assets/node.browser-CHeMoDPm.js","d31e6f261ae5"],["./assets/scene-CwLgLLRJ.js","b69c8241e509"],["./assets/stormSound-BPqJp-E7.js","a68087267fea"],["./assets/horizon-Dn8HNulR.js","6a1db40ac42a"],["./assets/nightDuel-CRz3e0Yt.js","f1da25670d6d"],["./assets/tidal-BZ_yezaw.js","aebd2ca3b101"],["./assets/sea-DElr8qVE.js","b86aa00c427c"],["./assets/ninja-DOUm4qMD.js","2aa28babfbb9"],["./assets/legends.worker-Dfk2_gFF.js","bee164d2cabc"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
const CACHE = `sb-${BUILD}`;
const IMAGES = 'sb-images';

const TAG = 'x-lc-v';
self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const old = await Promise.all((await caches.keys()).filter((k) => k.startsWith('sb-') && k !== CACHE && k !== IMAGES).map((k) => caches.open(k)));
      await Promise.all(
        FILES.map(async ([f, v]) => {
          const req = new Request(f);
          if (v) {
            for (const oc of old) {
              const hit = await oc.match(req);
              if (hit && hit.headers.get(TAG) === v) return cache.put(req, hit);
            }
          }
          const res = await fetch(new Request(f, { cache: 'reload' }));
          if (!res.ok) throw new Error(`${f}: ${res.status}`);
          if (!v) return cache.put(req, res);
          const headers = new Headers(res.headers);
          headers.set(TAG, v);
          return cache.put(req, new Response(res.body, { status: res.status, statusText: res.statusText, headers }));
        }),
      );
      // Erste Installation sofort aktivieren; Updates warten auf Bestätigung in der App
      if (!self.registration.active) await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sb-') && k !== CACHE && k !== IMAGES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (e) => {
  if (e.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Android „Teilen“: Screenshot ins Freie Brett
  if (req.method === 'POST' && new URL(req.url).pathname.endsWith('/share-target')) {
    e.respondWith(
      (async () => {
        try {
          const file = (await req.formData()).get('image');
          if (file && file.size) {
            const c = await caches.open('lc-share');
            await c.put(new URL('shared-image', self.registration.scope).href, new Response(file, { headers: { 'content-type': file.type || 'image/png' } }));
          }
        } catch {}
        return Response.redirect(new URL('./#/training?tab=sandbox&shot=shared', self.registration.scope).href, 303);
      })(),
    );
    return;
  }
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('chess.com') && url.hostname.startsWith('api.')) return;
  if (url.hostname === 'api.anthropic.com') return;
  // Große Engine (~79 MB, mehrere Worker) nicht über den Service Worker leiten –
  // der normale HTTP-Cache übernimmt das; offline fällt die App auf die kleine Engine zurück.
  if (url.pathname.includes('/engine/full/')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true, ignoreVary: true })),
    );
    return;
  }
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req).then((res) => putIn(CACHE, req, res))));
    return;
  }
  if (req.destination === 'image') {
    e.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req).then((res) => putIn(IMAGES, req, res)).catch(() => Response.error())));
  }
});

function putIn(name, req, res) {
  if (res.ok || res.type === 'opaque') {
    const copy = res.clone();
    caches.open(name).then((c) => c.put(req, copy));
  }
  return res;
}

// ---------- Erinnerungen ----------
self.addEventListener('periodicsync', (e) => {
  if (e.tag === 'puzzle-reminder') e.waitUntil(remind());
  if (e.tag === 'revanche-letters') e.waitUntil(letters());
});

// ---------- Push: Partie beendet (Supabase-Funktion „game-push“) ----------
self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch {
    d = { body: e.data ? e.data.text() : '' };
  }
  e.waitUntil(
    self.registration.showNotification(d.title || 'LucidChess', {
      body: d.body || '',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: d.tag || 'lucidchess',
      data: { url: d.url || '#/games' },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  // Partie-Nachrichten bringen ihr Ziel mit, die Puzzle-Erinnerung führt zum Training
  const path = e.notification.data?.url || '#/training';
  const target = new URL('./' + path, self.registration.scope).href;
  e.waitUntil(
    (async () => {
      const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const win = list.find((c) => 'focus' in c);
      if (!win) return self.clients.openWindow(target);
      // Offene App nach vorn holen und zur Partie springen (klappt auch dort, wo navigate() fehlt)
      await win.focus();
      win.postMessage({ type: 'open-route', hash: path });
    })(),
  );
});

function idb() {
  return new Promise((ok, fail) => {
    const r = indexedDB.open('schachblick');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  });
}
const get = (db, store, key) =>
  new Promise((ok) => {
    const q = db.transaction(store).objectStore(store).get(key);
    q.onsuccess = () => ok(q.result);
    q.onerror = () => ok(null);
  });
const all = (db, store, index, key) =>
  new Promise((ok) => {
    const q = db.transaction(store).objectStore(store).index(index).getAll(key);
    q.onsuccess = () => ok(q.result || []);
    q.onerror = () => ok([]);
  });

// Revanche-Briefe der Bots: fällige, noch nicht gemeldete Briefe als Benachrichtigung
async function letters() {
  const db = await idb();
  const r = (await get(db, 'meta', 'revanche'))?.value;
  if (!r?.enabled) return;
  const sent = new Set(r.notified || []);
  const due = (r.letters || []).filter((l) => l.due <= Date.now() && !sent.has(l.id)).slice(0, 2);
  for (const l of due) {
    await self.registration.showNotification(l.title, { body: l.body, icon: './icons/icon-192.png', badge: './icons/icon-192.png', tag: l.id, data: { url: '#/training?tab=bots' } });
    sent.add(l.id);
  }
  if (!due.length) return;
  await new Promise((ok) => {
    const tx = db.transaction('meta', 'readwrite');
    tx.objectStore('meta').put({ key: 'revanche', value: { ...r, notified: [...sent].slice(-200) } });
    tx.oncomplete = tx.onerror = () => ok();
  });
}

async function remind() {
  const db = await idb();
  const r = (await get(db, 'meta', 'reminder'))?.value;
  if (!r?.enabled || !r.account) return;
  const [hh, mm] = (r.time || '18:00').split(':').map(Number);
  const now = new Date();
  if (now.getHours() * 60 + now.getMinutes() < hh * 60 + mm) return;
  const day = now.toLocaleDateString('sv-SE');
  const stats = (await get(db, 'meta', `puzzleStats:${r.account}`))?.value;
  if ((stats?.days?.[day] || 0) >= (r.goal || 5)) return;
  const due = (await all(db, 'puzzles', 'account', r.account)).filter((p) => p.due <= Date.now()).length;
  if (!due) return;
  await self.registration.showNotification('Zeit für deine Puzzles', {
    body: `${due} Puzzles aus deinen eigenen Fehlern warten auf dich.`,
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: 'puzzle-reminder',
  });
}
