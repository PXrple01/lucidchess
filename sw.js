// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxu9tehj';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/index-X_4dpdYp.css","9c064c92d3aa"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-B_vfoMUi.css","129debcbd33e"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-B6ytZjyL.js","40d4d28cc7b8"],["./assets/quickSearch-DE0qF6Pl.js","3c449e34ea12"],["./assets/home-DvcL1yj8.js","0aeaa1331a8b"],["./assets/menu-8fVd0fVs.js","e3b2ac4b9feb"],["./assets/games-BQMxT_JQ.js","92580ab23af0"],["./assets/game-DwYqr7C2.js","cff8a4ec2206"],["./assets/today-DvsKPDNP.js","f6c6fd5b0ddc"],["./assets/dashboard-BbXm8vLF.js","6797c2e43a48"],["./assets/coach-TOSpPv7q.js","1729916ccceb"],["./assets/training-DaZnazP3.js","62d8ff3e358d"],["./assets/bots-5wP4Wf5P.js","c5d21791bccb"],["./assets/dashCharts-Ud8QaBcZ.js","38216ad171f8"],["./assets/stats-TeKIYTPm.js","f4a5e722ff0a"],["./assets/versus-CdNM00U-.js","c0dc87bd110e"],["./assets/trainerBoard-CNfKsoYf.js","e61eacb6111b"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-P_vzT23Q.js","1d4ecc7bfd99"],["./assets/importDialog-BbaXb7dg.js","158ea2757753"],["./assets/settings-3ek0tD8a.js","a4d5dd1b7a91"],["./assets/backup-Dvqqn9Vx.js","48586d090314"],["./assets/claude-BhJrPcpj.js","010b7ceff71a"],["./assets/exportImage-BXvuDVe5.js","db5cd9ad3666"],["./assets/notation-DgcAKBNd.js","5e47a1e2a5f7"],["./assets/cinema-DRPTrlvX.js","02cce003c8e6"],["./assets/format-DI4HKkUy.js","e09172cbe1c6"],["./assets/hero-CqV-XbYB.js","9a24dc0631f4"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-DvNLKEDE.js","b9ce0c1fc0f8"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-B7Wyn0Ss.js","9a6031fa09e7"],["./assets/keychain3d-BvEA5PWB.js","d7eda0545a59"],["./assets/clock-BgNK-hUr.js","4d9b9bc1a537"],["./assets/scale-DDJWPYUz.js","48c8bd65033f"],["./assets/machine-BCli0N5b.js","8623db4f32f3"],["./assets/mvp-2GePfW4j.js","110fae5e86c3"],["./assets/relief-DRrwhn9l.js","9fc20043923d"],["./assets/trailer-9AyGRCiz.js","ac909ce32388"],["./assets/index-ByxGYC4b.js","6d3d4167ac94"],["./assets/finisher-DqpfjWZM.js","d4bc1fb66196"],["./assets/core-Dk0qz8Y9.js","440b9bdb2219"],["./assets/spotlight-DwD_IBb8.js","7f6de5abf764"],["./assets/stage-BNpR8aCa.js","2636ef7dae7a"],["./assets/three.module-ByKY7mI5.js","5d26a198afcc"],["./assets/RoomEnvironment-0bV8Hjt7.js","17a3ae8f20b2"],["./assets/models-C57GSupE.js","9434add14365"],["./assets/RoundedBoxGeometry-C0Bv52v9.js","2626ada5ebc7"],["./assets/glb-DKy1k8VJ.js","4b1f5d398221"],["./assets/board3d-BIp7qSqY.js","2ec9c0debcd6"],["./assets/props-mhAognXm.js","b3c873935a7c"],["./assets/cine-DDQBsgKD.js","54f841cb62dc"],["./assets/slice-BmC8nL7e.js","0a1fba67d1b1"],["./assets/inksac-bRXClabF.js","b10ced46645b"],["./assets/tacticFlash-DXmh6_oy.js","036c04476470"],["./assets/promotion-BqNlQ3jQ.js","fd12ee2918de"],["./assets/stalemate-BvHpEgNT.js","3682a508bb4b"],["./assets/repetition-BMzC5VzI.js","5dfa58c73ca5"],["./assets/trophy-DvJaLSa6.js","165b84498c77"],["./assets/medals-YIKAeI4i.js","8897e3b868c9"],["./assets/levelmap-CtjuIT6s.js","dbca599977b9"],["./assets/forgeCase-CbD4U6d-.js","6534a402d4f4"],["./assets/mountain-BDgCWG4P.js","8280dc3159b3"],["./assets/inkStory-DF4awiZT.js","3523646d95ad"],["./assets/shot-BN3cL2yz.js","31954541df46"],["./assets/bookshelf-GVLTWoWm.js","4911dec6e40d"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-BK31cPOQ.js","ddfdc64cf880"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/card-B9dXuFB9.js","03c93b6c0448"],["./assets/workshop-BlagClUt.js","4c4b0cf74a4c"],["./assets/node.browser-QE1xQUCL.js","2d85fe44c8f4"],["./assets/node.browser-DhC7PqSu.js","5391181e8a7a"],["./assets/tempest-BMhxA7BI.js","d4726643bbb9"],["./assets/tidalEffects-Ch8i0lC9.js","3a4bccc6f0f9"],["./assets/tidal-BiUZbGsJ.js","70cdf66806f1"],["./assets/sea-BuYT5AyZ.js","078f255f7dc8"],["./assets/ninja-BjQmD9-i.js","6d2ca34a095f"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
