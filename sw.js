// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxvy0c82';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/panoramas-DTJ8OAyU.webp","106d473767a5"],["./assets/index-D5GJcF_U.css","c1ea800f1585"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/personality-CafrsjWw.css","ba9221e08521"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/core-BorhK8LQ.css","df912df14365"],["./assets/mateTitle-C6QtRlY1.css","ae242a337915"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-DRgrA3bq.js","afd6c4413786"],["./assets/quickSearch-B-v2z8JI.js","b48d3b41cd9c"],["./assets/home-Y9g8UgYH.js","648eb400f5e3"],["./assets/menu-B3njZSx8.js","45c8b1447506"],["./assets/games-wUdwBjWy.js","84ce363b8d17"],["./assets/game-BcoVUX5V.js","b5912766f075"],["./assets/today-gRVz8uTi.js","f2944df9b74d"],["./assets/dashboard-DSw5Sa1W.js","4206781e7f0e"],["./assets/coach-CO2cXiXk.js","ba7afe6c9a60"],["./assets/training-C4-NJ4Wy.js","1e6b409b3e4e"],["./assets/bots-D74djcN3.js","f0aa73b4bced"],["./assets/dashCharts-YmzaUzyl.js","151fd85cb313"],["./assets/stats-Dk92J89S.js","985150649882"],["./assets/versus-CZUKoSUI.js","e99781211ac7"],["./assets/victoryLink-CfKD9SSi.js","b61b177a061a"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/trophies-StGsAW4y.js","541fbdb8800b"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-Cc4-oY2Z.js","9d0895c9f0d5"],["./assets/importDialog-DcEWjDg-.js","6e5cad5ed072"],["./assets/personality-D9Yg3xaU.js","6180f294ad2a"],["./assets/settings-BEnt4ec9.js","aaf96e64616c"],["./assets/backup-BG94z4Zb.js","85f837c48b10"],["./assets/claude-DTjgqBYf.js","46c8d8d040c3"],["./assets/exportImage-DuI9tkOw.js","f644771460b3"],["./assets/cinema-DHkgEyQY.js","593983a161b9"],["./assets/notation-BybZcAiU.js","6bc37619bd64"],["./assets/finisher-CPzWH7kW.js","1f9da3145be9"],["./assets/hero-DvaGJ742.js","f5164ed8f71e"],["./assets/format-BbCWcYZK.js","cdfe1c9750f0"],["./assets/legends-B2GpDniT.js","3d3f22e75e77"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-8mC1pJ1y.js","ba768c9a65ed"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-CIyVrOCC.js","88cb8f7f16b0"],["./assets/keychain3d-C2ZUPoHc.js","a50e09ece351"],["./assets/clock-CBWcqGMe.js","59df0422907c"],["./assets/scale-BPraKqov.js","0ca4cafd31aa"],["./assets/machine-BLQu6MXd.js","e4120f4279eb"],["./assets/mvp-BvfZWUpI.js","162b33e06696"],["./assets/relief-BOTapDH9.js","045bfd2cd678"],["./assets/trailer-SevXs-qT.js","f7d221b8e110"],["./assets/index-DphvF7sF.js","226cda8a1f24"],["./assets/finisher-C9A8Haen.js","22aea1345d9b"],["./assets/core-CzkrX5qr.js","c8117dbea96d"],["./assets/mateTitle-ChnTWUX0.js","f583e09ccd49"],["./assets/stage-BGTrmEXR.js","27b718b1f68e"],["./assets/three.module-RwHpjRpu.js","2f04dbb76ea8"],["./assets/RoomEnvironment-J91jru86.js","72001c730c45"],["./assets/models-CcJiYeKh.js","3486af41bf31"],["./assets/RoundedBoxGeometry-BY4xOQ96.js","add671ec58bc"],["./assets/glb-D8oqR1r7.js","f7b560947092"],["./assets/board3d-DKwU9frM.js","dd7acbf4e8cb"],["./assets/props-C5RBeU2i.js","d15a20823aab"],["./assets/cine-Dml4rWXE.js","b0de09a48dfb"],["./assets/slice-Cda78Dof.js","0db15185f777"],["./assets/spotlight-CmmFHSAc.js","c39be1bdddca"],["./assets/inksac-BBg5YB23.js","bc06921c652b"],["./assets/tacticFlash-DD97e26D.js","fd8cfb4dcb21"],["./assets/promotion--VMBzIyq.js","05fb2a6a8d4c"],["./assets/stalemate-C67N_oA1.js","b1aee8c2a7d5"],["./assets/repetition-CSycHc8w.js","e03b8d30324d"],["./assets/trophy-DlvNncv1.js","c192ff8b200e"],["./assets/medals-BiQ3tuU5.js","b726a9e65b73"],["./assets/levelmap-Dr6wekIA.js","a2fe03e06232"],["./assets/forgeCase-CLawyeMO.js","53b96d3752f5"],["./assets/mountain-CvIEx7C7.js","c915c6d78e79"],["./assets/inkStory-Dm5xVMfn.js","9976d83804d5"],["./assets/shot-BwrRSYyr.js","96ffc21c364f"],["./assets/bookshelf-cdYDWg0V.js","cdf0dddaf183"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-Bw-B_NoE.js","cfcf99c90c6e"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/diorama-B3zBTjI1.js","da6833b90092"],["./assets/card-BbighcEJ.js","738cd13ed520"],["./assets/workshop-Ce1EXYN_.js","f9aadcfea3a9"],["./assets/node.browser-Bl9fyxz3.js","4529ce610afd"],["./assets/node.browser-CiM0e18I.js","f0f6ff187e61"],["./assets/scene-DJyZ-KX2.js","6e1003a855ac"],["./assets/stormSound-CmyKGWl6.js","fa0a605cc572"],["./assets/horizon-BwQzNBCO.js","922691be1987"],["./assets/nightDuel-CTJHL6z4.js","b843af52ee0e"],["./assets/tidal-BkGGO27Y.js","467957370559"],["./assets/sea-yT4ZQrSQ.js","30e26634f59d"],["./assets/ninja-W_9RbMKu.js","dc86d422dbe0"],["./assets/legends.worker-Dfk2_gFF.js","bee164d2cabc"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
