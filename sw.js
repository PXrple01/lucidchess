// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxu46zuq';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/index-Dq_FGNLd.css","6c1b56bc4285"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-B-0IfEQu.css","a852a4b3be2e"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-Dg6i7PNP.css","c599884653ba"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-CO0IKfME.js","a499d4cef9f4"],["./assets/quickSearch-BZ2bOtRm.js","a2830876081d"],["./assets/home-CtODwIEY.js","6626156e657f"],["./assets/menu-D78DcRTr.js","c43ee5ce8154"],["./assets/games-nBo9HM9i.js","3f4e1dc56f91"],["./assets/game-CaLXtEJ8.js","1dc01084f1f9"],["./assets/today-Dn7rAQrm.js","1bd36d7db54b"],["./assets/dashboard-DDCRdJhc.js","159f322ffa34"],["./assets/coach-CQZeWobp.js","07cb08b435c4"],["./assets/training-DdrPZBUo.js","a8f880008584"],["./assets/bots-JKLV2ZgG.js","bb6f40a2a89a"],["./assets/dashCharts-DNeNecEZ.js","c04bbce54ec7"],["./assets/stats-YUu8c6eT.js","2d41392d7119"],["./assets/versus-BnOv-eg9.js","75fe6264e059"],["./assets/trainerBoard-CmfiLSyg.js","a3c78f06d22c"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-6KjHIKGH.js","e44b280a8515"],["./assets/importDialog-ofeeGVB6.js","77e28990ed96"],["./assets/settings-CitZk7pg.js","d51900a7ec3a"],["./assets/backup-B_AjsTVx.js","cff314cfb5fa"],["./assets/claude-DHk14BKI.js","a1b703012480"],["./assets/exportImage-CtF7pLyA.js","a54cbd977682"],["./assets/notation-0oiOkJoD.js","828d0dc77a7d"],["./assets/cinema-zqm0blfg.js","4032d4ea328f"],["./assets/format-DFub-Tz2.js","06d4f80335aa"],["./assets/hero-D-vzctj3.js","e9c6fc4d0863"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-DvNLKEDE.js","b9ce0c1fc0f8"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-ryuesCDG.js","496a5cfa23ed"],["./assets/keychain3d-DGy3yh7H.js","de7f35a01a7c"],["./assets/clock-DUc0fr6X.js","2d2a42a1c62e"],["./assets/scale-qnyy2sxa.js","d33d4e49ea90"],["./assets/machine-BCli0N5b.js","8623db4f32f3"],["./assets/mvp-WRZpv3jr.js","97715dbd7fd8"],["./assets/relief-DOivmkfx.js","4041fe453dd6"],["./assets/trailer-NVnT-tTD.js","250c28ac1c82"],["./assets/index-CkE4wUqO.js","96bfec3e795c"],["./assets/finisher-J438Mbg9.js","f97cf5742931"],["./assets/core-DObM74eo.js","721970e7692d"],["./assets/spotlight-DVhosokS.js","8790eab48bf2"],["./assets/stage-L2oKEwPO.js","03c30c44a338"],["./assets/three.module-ByKY7mI5.js","5d26a198afcc"],["./assets/RoomEnvironment-0bV8Hjt7.js","17a3ae8f20b2"],["./assets/models-hUxCbRjz.js","4e794eeb46f7"],["./assets/RoundedBoxGeometry-C0Bv52v9.js","2626ada5ebc7"],["./assets/glb-DTX-ynyl.js","7127808e65a3"],["./assets/board3d-ChB-g7Wg.js","cdd2f4eb4d3f"],["./assets/props-Cwt020XS.js","98786555fd0e"],["./assets/cine-DhJne7KN.js","a166461f693e"],["./assets/slice-5gEcqLTW.js","f50835afcc7e"],["./assets/inksac-BePcX8qG.js","3558916f9c99"],["./assets/tacticFlash-Dh6RAGEW.js","fee94f257073"],["./assets/promotion-BEdgYB7K.js","1d3301645754"],["./assets/stalemate-Bbdoy2rt.js","0f154c7aa2e0"],["./assets/repetition-BwG8wPG0.js","a5e01d5f365f"],["./assets/trophy-omx5QEPu.js","a6274d0952a7"],["./assets/medals-CCJRNQcX.js","c437dc9ea966"],["./assets/levelmap-3Wc9ZFC3.js","6280b82a8162"],["./assets/forgeCase-Ct2q76hl.js","8b7a2bb61176"],["./assets/mountain-D5bPPapa.js","8084dd255a15"],["./assets/inkStory-BYlViQQJ.js","048e0aaac35b"],["./assets/shot-B3-0atEE.js","769e7487837e"],["./assets/bookshelf-CzPAajTm.js","0ef77232ddae"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-TonZVS2a.js","ced43760f5dc"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/card-BPKsjeRs.js","d47011e611e3"],["./assets/workshop-Dxl2o-TD.js","57a0ab4f8a2c"],["./assets/node.browser-D-0SXOZs.js","0a3e888920ce"],["./assets/node.browser-L2R5QXJo.js","77adcf0ac840"],["./assets/tempest-B4WdmmrD.js","edaa1a31e0fb"],["./assets/tidalEffects-DGg10coQ.js","042386086071"],["./assets/tidal-DnIHAMf_.js","5270514990c3"],["./assets/sea-H0XCRkM9.js","4244dad05861"],["./assets/ninja-qP8fEt-i.js","c3e7601a397d"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
