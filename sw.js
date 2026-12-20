// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxvv04ob';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/krone-CpjV7PAh.png","5913cfbc3e0b"],["./assets/index-D5GJcF_U.css","c1ea800f1585"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-B_vfoMUi.css","129debcbd33e"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-AeQl2VJq.js","fef8e8d615d1"],["./assets/quickSearch-zDZ7qoT-.js","ddd76a895d46"],["./assets/home-DqE4VWZN.js","06f0240fc912"],["./assets/menu-BLnFnvQ8.js","604409a1ea82"],["./assets/games-CXibvAb9.js","47d4a035f1e5"],["./assets/game-MaLSTbBO.js","51885fc19f72"],["./assets/today-C1DOSA4e.js","ef2063f960ad"],["./assets/dashboard-B6EbWiKH.js","d9029e497d85"],["./assets/coach-BikSOE8n.js","cabe410ac6f3"],["./assets/training-B3O-zGtA.js","7f550b3c44ff"],["./assets/bots-zR6t_7QI.js","f9b5085e56c9"],["./assets/dashCharts-GgL-_J3S.js","af639f381fe3"],["./assets/stats-vTuDTYGL.js","02f44575a29a"],["./assets/versus-BVp7Vm0w.js","f584772d7379"],["./assets/trainerBoard-_RyY_uix.js","9c8c5b25dc9b"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-BCSdWCOy.js","493354b2a21d"],["./assets/importDialog-CSW79fqd.js","e1507d7ebd23"],["./assets/settings-ENKk6EWv.js","b1e641a085a8"],["./assets/backup-DTSBIKFZ.js","2234c36529f0"],["./assets/claude-BBLLF1YX.js","5cb7fbd45b86"],["./assets/exportImage-BsDNCbCd.js","d4de48e2b2d8"],["./assets/notation-J0t0gS5q.js","ee33ae23e100"],["./assets/cinema-DPgkfFjC.js","f850dd5db6ef"],["./assets/format-urqAEMij.js","9513ca9207f7"],["./assets/hero-Cic0Gd4o.js","4c5b16791bcf"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-DvNLKEDE.js","b9ce0c1fc0f8"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-hCNfux2c.js","4ac8a7729dd0"],["./assets/keychain3d-DB4I7jTU.js","a2cad9f01797"],["./assets/clock-IGD0JMPJ.js","0d788b498f11"],["./assets/scale-CjjH1qV_.js","b574e4d6f990"],["./assets/machine-BJ4N66SI.js","94c35442fbbd"],["./assets/mvp-BZ0m9MmE.js","91b569524f8d"],["./assets/relief-C9RQ7dHA.js","d03923fb8be1"],["./assets/trailer-CZc1AZxj.js","e8b3c5b27320"],["./assets/index-DTXZVM9L.js","4662b0e3b8ba"],["./assets/finisher-5ZPI13Ze.js","d4fe3a28d364"],["./assets/core-W_BxsX9_.js","9dd427209509"],["./assets/spotlight-C0zOdKvB.js","f7aa429d8ef6"],["./assets/stage-BhOZUKV2.js","fc44f62d8116"],["./assets/three.module-CHoihNH5.js","a8cdc3a1942c"],["./assets/RoomEnvironment-BLzqpcrF.js","c980e6f95ac6"],["./assets/models-DeJCUg3E.js","4fdb8e0d3639"],["./assets/RoundedBoxGeometry-DToSpdX8.js","71f45772c386"],["./assets/glb-DPhUCLhZ.js","adb46a6049a6"],["./assets/board3d-BYwuE0N9.js","be520a1a7d6e"],["./assets/props-jXqh2v3I.js","96b35e1f1945"],["./assets/cine-4W5Yc7iB.js","6129a72f5c19"],["./assets/slice-DgIVChey.js","eae776aec38d"],["./assets/inksac-Y-TCd4U1.js","5e650eb4ecdc"],["./assets/tacticFlash-XgONuXgg.js","7b458c211f6c"],["./assets/promotion-U4CVzAjB.js","c0dd4b681533"],["./assets/stalemate-DyEy7IyX.js","cb1672bea25d"],["./assets/repetition-CLI0QRJH.js","d18e2e3d2c48"],["./assets/trophy-BbvP9Yhi.js","a6bc959aed8c"],["./assets/medals-CseDMv_D.js","7c18b2981776"],["./assets/levelmap-DHVr3FWU.js","117aaedfdef2"],["./assets/forgeCase-D4AyzPdf.js","ece9776a897c"],["./assets/mountain-BCk1zEEE.js","a8e7e7d33383"],["./assets/inkStory-DZuJyRv-.js","c02052dcebd1"],["./assets/shot-BDJtdDFT.js","e46ffd6f2fa0"],["./assets/bookshelf-DYXAmY3l.js","a1cd73c06d3b"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-DBPb0_hM.js","8c459d06096e"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/card-DWSEElN5.js","5f9524ad0c8f"],["./assets/workshop-j9z9RHBv.js","a53f8f32e69d"],["./assets/node.browser-Bsb4Ybe4.js","3a039d215b4c"],["./assets/node.browser-a4MIMHnd.js","1a3f42844b68"],["./assets/nightDuel-CN2DKMQy.js","0fc71db09e2a"],["./assets/horizon-Bw7QEK1S.js","2ae3af9e9d22"],["./assets/tidal-BGXGBRZ9.js","be3aa037dbcb"],["./assets/sea-BOS68KRq.js","8b13d3fa7018"],["./assets/ninja-DMSBW3TA.js","2cc800fbea3b"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
