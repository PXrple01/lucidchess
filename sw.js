// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxunppke';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/index-D5GJcF_U.css","c1ea800f1585"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-B_vfoMUi.css","129debcbd33e"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-z_j7ySer.js","c539443dbdc4"],["./assets/quickSearch-GMqDOUk0.js","070b817be2b2"],["./assets/home-CCPknvxY.js","7fd93aeee3cd"],["./assets/menu-BDYoFb2m.js","4b05323e492f"],["./assets/games-BFZltax2.js","326a99728b37"],["./assets/game-BDjN3n8N.js","036c50b27b4f"],["./assets/today-D7O--n61.js","4b6fd120999d"],["./assets/dashboard-B7wScjpS.js","df82495a8fce"],["./assets/coach-DOBvZK2l.js","f56929bafe49"],["./assets/training-D5qQRIq7.js","00f5982534ff"],["./assets/bots-BSHZLjXM.js","9e724d65fdc9"],["./assets/dashCharts-Cb2RBEP7.js","c05b6b5cd5c4"],["./assets/stats-38kPk6iK.js","8bdfead43e97"],["./assets/versus-BSCUaBqy.js","b4b8a5ee9df8"],["./assets/trainerBoard-CpQiK-S8.js","54f512403d20"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-DmeOuIve.js","008c49645d75"],["./assets/importDialog-ByKz_Wrj.js","9b0ad67c9e8c"],["./assets/settings-RXU2cFou.js","6eb43335c58e"],["./assets/backup-9ODXEL2D.js","e595c1b98387"],["./assets/claude-aaxF3Xpw.js","83fc8d3fa5d3"],["./assets/exportImage-BTCDN_Y9.js","84e51c6f538e"],["./assets/notation-Zf3MHbf8.js","4458ea1adaca"],["./assets/cinema-XUv2V9lG.js","5db31a60902d"],["./assets/format-DjDVmMRL.js","b19294916898"],["./assets/hero-CxFXYEQ6.js","fdff5ecaaf43"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-DvNLKEDE.js","b9ce0c1fc0f8"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-K1FCsL8O.js","a2f6947aae09"],["./assets/keychain3d-BmuBAlLY.js","8d01a8001db0"],["./assets/clock-DmPN8E_x.js","ba8e4ca780a7"],["./assets/scale-DHig2kh1.js","e536db509de0"],["./assets/machine-BCli0N5b.js","8623db4f32f3"],["./assets/mvp-BFqVQNl-.js","09b58891172c"],["./assets/relief-CoMom7hE.js","00c40a40ef58"],["./assets/trailer-D-gshMU3.js","da01f3c3a7af"],["./assets/index-D4QF3-gt.js","6a72fed76142"],["./assets/finisher-BGluDE5q.js","30ee58dd654b"],["./assets/core-DV0PGjVL.js","a90880a8bb9d"],["./assets/spotlight-sMxMGloG.js","35b97cb39496"],["./assets/stage-CUzVK3qJ.js","bfa54dd6e62b"],["./assets/three.module-ByKY7mI5.js","5d26a198afcc"],["./assets/RoomEnvironment-0bV8Hjt7.js","17a3ae8f20b2"],["./assets/models-DNLfxgKd.js","af1a9829c98e"],["./assets/RoundedBoxGeometry-C0Bv52v9.js","2626ada5ebc7"],["./assets/glb-BwV6Gsun.js","9e95e3a400b2"],["./assets/board3d-CZuaRwqu.js","c99b9fa44f72"],["./assets/props-DsmLSJj_.js","e4162fc0b27c"],["./assets/cine-BX3yxP4t.js","0bb4c93406c2"],["./assets/slice-M_L4-SCL.js","ce13c1e2eeb2"],["./assets/inksac-DSY13Fun.js","b7a85a8a6864"],["./assets/tacticFlash-DNwE9c7b.js","af12cb6b115c"],["./assets/promotion-DznMo6Ln.js","621e48796739"],["./assets/stalemate-BWeq5PIG.js","968e43852dc7"],["./assets/repetition-BzCznrPz.js","28b401a74782"],["./assets/trophy-C6WN9dwe.js","2aa1ae8bc209"],["./assets/medals-BBR6TUhA.js","ad8c9f5f9fac"],["./assets/levelmap-DnDMlS5k.js","db1c6f696791"],["./assets/forgeCase-n9_fYdSx.js","fd224bc7b439"],["./assets/mountain-Cs6SmIqr.js","f58221293e5a"],["./assets/inkStory-YIlFILBm.js","fe56d542ce6f"],["./assets/shot-DC6BW651.js","fc87889f3191"],["./assets/bookshelf-C1fJ3zh9.js","d495f2ff634e"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-DmUH1r8q.js","878685e01ff6"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/card-Ctvtp354.js","ce5297a18995"],["./assets/workshop-DSV2-t0X.js","72de862045f3"],["./assets/node.browser-CQch8pRd.js","03873dbb29c2"],["./assets/node.browser-BQyU305s.js","b5113b2ef5ce"],["./assets/tempest-Cek1xcuC.js","29ff89be66b8"],["./assets/tidalEffects-DiO3_Zcg.js","8d9df21c7239"],["./assets/tidal-DHLuiDus.js","adde271e7810"],["./assets/sea-bxeUYLfj.js","5ff33dc6a25d"],["./assets/ninja-CXw-X8Zg.js","21caae6b7583"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
