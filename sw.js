// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxxd2jvn';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/panoramas-DTJ8OAyU.webp","106d473767a5"],["./assets/index-Dn4AxLrH.css","75e316edd877"],["./assets/versus-Bv1AeXvy.css","5bf4bb278be0"],["./assets/personality-CafrsjWw.css","ba9221e08521"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/core-BorhK8LQ.css","df912df14365"],["./assets/mateTitle-C6QtRlY1.css","ae242a337915"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-BO37QpZY.js","9be8938159d2"],["./assets/quickSearch-Bl_fQLhr.js","6d623070e5e1"],["./assets/home-DyrRev_M.js","5f12525b81da"],["./assets/menu-B6KcDP2a.js","905eb983ec6e"],["./assets/games-DGimZMI7.js","d119db3ad5e8"],["./assets/game-DpDDehdH.js","6c71f668437d"],["./assets/today-BKgr88XB.js","88ba488015a3"],["./assets/dashboard-CbIGDyDt.js","eb37593c6cbd"],["./assets/coach-laBlaMaa.js","52b19f436829"],["./assets/training-BYPszvMR.js","dadf1772839e"],["./assets/bots-CiiZeug-.js","801bb1a4d0b0"],["./assets/dashCharts-BnU_98r1.js","ffa8abcc5084"],["./assets/stats-f7zolKY-.js","ebfe44365299"],["./assets/versus-Dez-cLZe.js","96deff40529e"],["./assets/victoryLink-BgM3DUaJ.js","3ca1c7cc9636"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/trophies-DSfHPebL.js","880d1c302c74"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-CHrIhJZ3.js","cd72cd713044"],["./assets/importDialog-BWB-5yaH.js","df0db2c7724f"],["./assets/personality-BTxKk84X.js","c3efc105476f"],["./assets/settings-tQksF-VV.js","600e31ea3300"],["./assets/backup-BZXo7Szg.js","d6d577bb3423"],["./assets/claude-VxQzUAHz.js","1df8738acce5"],["./assets/exportImage-BOn1935f.js","8bd314daf5a4"],["./assets/cinema-BmYfetMM.js","1862d01e2b96"],["./assets/notation-vdSimnne.js","45628ca9adc4"],["./assets/finisher-D0IsR79I.js","4200400265d8"],["./assets/hero-BSVoboJw.js","bd79ad7264cd"],["./assets/format-Ddnszbdk.js","3165aa7db115"],["./assets/legends-DrKSSzow.js","e0349a9e39ec"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-8mC1pJ1y.js","ba768c9a65ed"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-CqKiNWxn.js","3b3cbe976683"],["./assets/keychain3d-mgoFcTCY.js","5d4abe251d0e"],["./assets/clock-DaGf4PRV.js","a61e649b3d38"],["./assets/scale-DKXsbXnh.js","47016a7612cf"],["./assets/machine-D30-JZMH.js","3e4f8feb95d2"],["./assets/mvp-Bh392vGv.js","34c26096c286"],["./assets/relief-DgSkCTCh.js","b106fb1e223d"],["./assets/trailer-CULQZsvo.js","fe145ddca58e"],["./assets/index-BRwf4LwH.js","c31b8fa100c7"],["./assets/finisher-DMVCZhkt.js","48bee611d540"],["./assets/core-GILBrAs0.js","636a783eabd1"],["./assets/mateTitle-CyhbGao8.js","4e8b2efd0c1c"],["./assets/stage-B6b0phS7.js","109c126ea128"],["./assets/three.module-D-pc-FX9.js","3301e6015f76"],["./assets/RoomEnvironment-DzQEa3Q2.js","f5a49fe82df8"],["./assets/models-Dv4yBqKL.js","c884c3ca7d79"],["./assets/RoundedBoxGeometry-C_Xeiu8J.js","cc0894c7d187"],["./assets/glb-DOrdugV-.js","2ea144e8acd6"],["./assets/board3d-Pi935bQQ.js","3055231ec11a"],["./assets/props-B-s8_nYY.js","597c0e2b3a3d"],["./assets/cine-WKQ2xH9b.js","5026c71be664"],["./assets/slice-DaX-b5fz.js","633b6a1bff7c"],["./assets/spotlight-Cjkj0ZDI.js","caba941ed510"],["./assets/inksac-B6uHuywK.js","85531e0d07ee"],["./assets/tacticFlash-D9k2RCwo.js","3e0fbca43d67"],["./assets/promotion-qzOx_DMD.js","f088cf7102b8"],["./assets/stalemate-BQqAEwnR.js","f14a4fca61ad"],["./assets/repetition-BnoBTgjq.js","e8a4f61bae6e"],["./assets/trophy-6qXgmEsv.js","d980477a8baf"],["./assets/medals-H9gIwX2E.js","ec2828f36207"],["./assets/levelmap-BANDuoX2.js","56b61b029fa5"],["./assets/forgeCase-D3EPky4I.js","ec65e4d986fe"],["./assets/mountain-DJ5ok-5i.js","8e964efda069"],["./assets/inkStory-CQdtx6xv.js","5c368525e00a"],["./assets/shot-jotPSlRH.js","9b8477cd37d1"],["./assets/bookshelf-Dl10SdKr.js","1dcb9711377e"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-BRcHnZJQ.js","c3543069113a"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/diorama-CXZZ_-Q1.js","48bfed066784"],["./assets/card-C9UhvMBp.js","0d6a29bc455f"],["./assets/workshop-CHYBWRgc.js","7d50598705a3"],["./assets/node.browser-Cdw69Q7h.js","f3ad17e3f3db"],["./assets/node.browser-B0nyogup.js","e4688e511a0a"],["./assets/scene-BTtbOxRp.js","7418f8f77d27"],["./assets/mateBoard-Bxt8gi7Q.js","c73f30d78a0c"],["./assets/horizon-B48wg-QL.js","a6d1a57ce99f"],["./assets/stormSound-LvE7GfPP.js","55e5574f99b7"],["./assets/nightDuel-W_CZ_sKK.js","9127f9e1dc80"],["./assets/tidal-PbX5uT6o.js","bb33cc911a1e"],["./assets/sea-xMtTneVY.js","e46adf4dfef6"],["./assets/ninja-DmSN-vx_.js","3fdd1deac378"],["./assets/pillar-DkasDd7X.js","150b862d74df"],["./assets/legends.worker-Dfk2_gFF.js","bee164d2cabc"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./previews/broadside.webp","beeec92681f6"],["./previews/ebb.webp","6e3a60153929"],["./previews/riftDark.webp","c2f0f6d828ed"],["./previews/samurai.webp","653279214030"],["./previews/seal.webp","5624ed2def31"],["./previews/shadow.webp","9ce1ef05c19d"],["./previews/sunsetDark.webp","c214ed9e8670"],["./previews/will.webp","62a54f99ecc3"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
  // Vorschau-Videos der Finisher: Browser lädt sie stückweise (Range), das kann der Cache nicht
  if (url.pathname.endsWith('.mp4')) return;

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
