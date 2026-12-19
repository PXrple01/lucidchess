// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxux953e';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/krone-CpjV7PAh.png","5913cfbc3e0b"],["./assets/index-D5GJcF_U.css","c1ea800f1585"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-Caw7J_S6.css","f99fe5ac32b3"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-D9VQAF14.js","42fc200e3378"],["./assets/quickSearch-D3uG4u5S.js","503f6457bb27"],["./assets/home-BfCFFHfc.js","a1611a43abfe"],["./assets/menu-DrGmjnsH.js","8027e464c605"],["./assets/games-BNf6udqI.js","4695317bf89a"],["./assets/game-Bes4hROw.js","72a6c5072dd0"],["./assets/today-BfTicIu6.js","1659fa74bc92"],["./assets/dashboard-Dzd48ifR.js","bb173d059b1f"],["./assets/coach-D2g3rLOm.js","23b9a5ae7d24"],["./assets/training-BGucwksU.js","a82801093097"],["./assets/bots-CnrZz9EU.js","53fb26d6f362"],["./assets/dashCharts-O0CYtJof.js","b6106b2adf4b"],["./assets/stats-CPcMsIru.js","87086c6c652c"],["./assets/versus-CYsYP5bo.js","3230ed21fd67"],["./assets/trainerBoard-DiY0UxAu.js","1fe3e2dd0476"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-DX0WwKq3.js","43172f4f5b5c"],["./assets/importDialog-D0MQMaYD.js","c8e9f6e35c9d"],["./assets/settings-CfOEGQlg.js","a81270d47ae0"],["./assets/backup-C6Vwnd2i.js","57f2030ff7ff"],["./assets/claude-BZgxU7Dl.js","3d9b7a4b6403"],["./assets/exportImage-BD3KvAwi.js","6f9b5be2eadf"],["./assets/notation-lY34KSTe.js","9dbb546a2a63"],["./assets/cinema-C-B2_kSK.js","90a153174cd3"],["./assets/format-Dn2Xpi3G.js","7c576a29bdce"],["./assets/hero-DPSiBMQ1.js","75208c7b481e"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-DvNLKEDE.js","b9ce0c1fc0f8"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-DxHqFoPe.js","77e7c1c42165"],["./assets/keychain3d-BA1SI8Ka.js","67c33445e8e7"],["./assets/clock-d08yJu8t.js","10de136c192f"],["./assets/scale-Cx21aafE.js","d1eeb5fa64fe"],["./assets/machine-DZ0M4p3u.js","7beb20ee46dc"],["./assets/mvp-CHanWscB.js","32c72347ff22"],["./assets/relief-D_B9VBCR.js","a65e0686240c"],["./assets/trailer-Cr2rtfMl.js","1fd9c916b53c"],["./assets/index-EoOVogjl.js","3d8dbdfe30ec"],["./assets/finisher-DJRl1GNY.js","49eae5bc0c9c"],["./assets/core-DkdqZkJT.js","7cb3bc6aeee8"],["./assets/mateStamp-MfB2a0qI.js","de0a29c6f859"],["./assets/spotlight-br57Eg63.js","c2b9228b9f96"],["./assets/stage-C7FDxBGQ.js","24f5b2a9be6d"],["./assets/three.module-B8YuKwmy.js","a362dd63ae1f"],["./assets/RoomEnvironment-BjubtNCr.js","9c5c7a976897"],["./assets/models-CDC3xOli.js","2169834ad0b8"],["./assets/RoundedBoxGeometry-Cam7wfAf.js","97f5853cccbc"],["./assets/glb-BvVhOdL3.js","178851e9d714"],["./assets/board3d-CDvt4UKW.js","a853bf88a02e"],["./assets/props-BgU_BVXL.js","0853ef9a0035"],["./assets/cine-Qwp2UoOv.js","f9a1229936db"],["./assets/slice-CpQ2rD5Y.js","b01dd4b2e69c"],["./assets/inksac-CPIr-VMk.js","15aa8530054b"],["./assets/tacticFlash-Dx_53yHp.js","41a4724a3822"],["./assets/promotion-CQQEoxuc.js","14e404a2a07e"],["./assets/stalemate-sTBJHz-L.js","eab51e8c768c"],["./assets/repetition-CXTMwQ4c.js","8bee62a39e2a"],["./assets/trophy-BRBHHXO1.js","28f1df8e807c"],["./assets/medals-CDvvN31n.js","66499bbbef54"],["./assets/levelmap-aD9qDodz.js","948f2c6b93a8"],["./assets/forgeCase-CPNOx-vA.js","1b0bb461d692"],["./assets/mountain-tXGP8bHt.js","9227911063cf"],["./assets/inkStory-Bad6uMLs.js","454ffa486600"],["./assets/shot-x2HXj-dP.js","62c7eae0d7e5"],["./assets/bookshelf-CSnF3gvy.js","f938db23c8c1"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-baR4vAa-.js","a693d0c12706"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/card-MIS2jJ1-.js","da15852cf737"],["./assets/workshop-CHqsk5uU.js","41ebea8d6c24"],["./assets/node.browser-CWLDkzeB.js","ee696705bd47"],["./assets/node.browser-yBrmbLNB.js","190e77c857b5"],["./assets/nightDuel-FiS0w9Bi.js","29eed52db1ba"],["./assets/horizon-DE2lbwKH.js","f0597062650a"],["./assets/tidal-BX_ozyFX.js","8fe28e0e761d"],["./assets/sea-0fhTjRjQ.js","8eb7ae25c82d"],["./assets/ninja-C6B3A2vw.js","8e3ec99573a9"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
