// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxxc40cm';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/panoramas-DTJ8OAyU.webp","106d473767a5"],["./assets/index-D5GJcF_U.css","c1ea800f1585"],["./assets/versus-Bv1AeXvy.css","5bf4bb278be0"],["./assets/personality-CafrsjWw.css","ba9221e08521"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/core-BorhK8LQ.css","df912df14365"],["./assets/mateTitle-C6QtRlY1.css","ae242a337915"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-DhN7myv4.js","6047f4daf758"],["./assets/quickSearch-s9uW19C3.js","b34e4bc4d5f4"],["./assets/home-C8Y6H8M8.js","30b7d8558719"],["./assets/menu-CvzccYpM.js","adc9dcf087b7"],["./assets/games-DcgGCdzQ.js","9f53bac0d4e7"],["./assets/game-BD3SDOZv.js","9fb082783b61"],["./assets/today-110gitK8.js","0a431a7b640d"],["./assets/dashboard-Dcctp9lt.js","6f3797a015b5"],["./assets/coach-MKGL-kSo.js","0648148a678e"],["./assets/training-Lb38RTlR.js","914355829201"],["./assets/bots-ChF2RiEd.js","8ca74a90920f"],["./assets/dashCharts-LpnfF9aZ.js","1435b4f8eed3"],["./assets/stats-DdKNU3bE.js","c8970990b2e4"],["./assets/versus-D1amS4e8.js","6351d32c9d01"],["./assets/victoryLink-GMfxt4gn.js","504f4875caa4"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/trophies-ndPAw8g2.js","da730e1b562f"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-C3ms9jLL.js","d5789315b78c"],["./assets/importDialog-BaVSp6FI.js","01d5ccfcc35d"],["./assets/personality-BYvv0zKr.js","6a5771df1593"],["./assets/settings-rV7lv7-e.js","45d3fbc51ffd"],["./assets/backup-Sz-ynP4m.js","1c311e8ccca9"],["./assets/claude-C2qG8j2q.js","cd03d98870bb"],["./assets/exportImage-Zxbp6sUu.js","7dd6e1e6a92f"],["./assets/cinema-BWUdXtG6.js","8d343adb27b5"],["./assets/notation-BpiDhflT.js","145f0c6a4601"],["./assets/finisher-bx50WW9F.js","cbfe02277f9b"],["./assets/hero-DBouWe55.js","c4126b4d5a50"],["./assets/format-CgIKwCBd.js","eb31266cd2a9"],["./assets/legends-4bV1M1vi.js","e1ef7f1d97d1"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-8mC1pJ1y.js","ba768c9a65ed"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-lXVkM5NF.js","f0d979c7e915"],["./assets/keychain3d-D7o0iq8u.js","674e73abd248"],["./assets/clock-sK8zIOAL.js","93c642b5a8b7"],["./assets/scale-D37lzEJN.js","6c04c9c64ce1"],["./assets/machine-D30-JZMH.js","3e4f8feb95d2"],["./assets/mvp-BGZBJoRW.js","83bd7e7aa28e"],["./assets/relief-A0tIJJFx.js","0585cdacfec3"],["./assets/trailer-C3QKMZPa.js","0419a1b02238"],["./assets/index-DFCbDpsq.js","aa344c42673e"],["./assets/finisher-C5KovLUm.js","046b4da108e5"],["./assets/core-DrRwzR5L.js","63909ccaaafd"],["./assets/mateTitle-MAusfNRg.js","3e0442d4d887"],["./assets/stage-BgQqhRBC.js","6933cb133860"],["./assets/three.module-D-pc-FX9.js","3301e6015f76"],["./assets/RoomEnvironment-DzQEa3Q2.js","f5a49fe82df8"],["./assets/models-COxyulb6.js","ab27a64137ec"],["./assets/RoundedBoxGeometry-C_Xeiu8J.js","cc0894c7d187"],["./assets/glb-Cc3v7key.js","1f54db2890e1"],["./assets/board3d-CqKgHiM9.js","a273f0b259e5"],["./assets/props-DwaaWbS-.js","c969164cb524"],["./assets/cine-DYhJXADE.js","da480119ed84"],["./assets/slice-DEUpHbDZ.js","70e70bb36d83"],["./assets/spotlight-DZhRBa-j.js","4c962e25358b"],["./assets/inksac-Dp9F2ekv.js","ae6e1c78f413"],["./assets/tacticFlash-BvAbJ3c_.js","4a83a1fa0ba2"],["./assets/promotion-C8CQqjas.js","1687398bfb73"],["./assets/stalemate-D6d4KKBR.js","b0f63590d6ac"],["./assets/repetition-DZ2XQBkz.js","4dcfdc31a7fa"],["./assets/trophy-C67_RJQW.js","26df08d825ef"],["./assets/medals-DYBl0IBF.js","aa962ad3c530"],["./assets/levelmap-C_JPKtLg.js","4ff472700507"],["./assets/forgeCase-C3dOobFV.js","18e9b5820531"],["./assets/mountain-C5k-ZZ3K.js","0b96738a43bb"],["./assets/inkStory-DDJfILnB.js","956fc7ad34ce"],["./assets/shot-HjjROB0f.js","049370862190"],["./assets/bookshelf-Pbq-E4F0.js","88b9a76f9939"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-DpTAE670.js","524e38847fcc"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/diorama-CpmLAv74.js","5dee5883d605"],["./assets/card-DLz0rwjj.js","af4c6be3a961"],["./assets/workshop-CREn5E2u.js","114146eba43c"],["./assets/node.browser-BFRLWTlP.js","a5781784363b"],["./assets/node.browser-CNx6B3TN.js","7c62e22593fe"],["./assets/scene-BZkeQBZO.js","8cec197fa2e2"],["./assets/mateBoard-BYrwTEWT.js","2facbfc8c815"],["./assets/horizon-DX-4vq1v.js","0af2327da263"],["./assets/stormSound-CxxOk_Pq.js","5ad4d83c2ab1"],["./assets/nightDuel-CZ50Z0yb.js","45bcfc049f62"],["./assets/tidal-CY98J5vu.js","1c3ee6bfacec"],["./assets/sea-43BtYax8.js","9d392a96bd77"],["./assets/ninja-CbefpRnk.js","d08e26380f4f"],["./assets/pillar-BMMDOdU-.js","779cacb96a00"],["./assets/legends.worker-Dfk2_gFF.js","bee164d2cabc"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
