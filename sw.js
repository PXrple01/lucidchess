// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxvyxzff';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/panoramas-DTJ8OAyU.webp","106d473767a5"],["./assets/index-D5GJcF_U.css","c1ea800f1585"],["./assets/versus-Bv1AeXvy.css","5bf4bb278be0"],["./assets/personality-CafrsjWw.css","ba9221e08521"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/core-BorhK8LQ.css","df912df14365"],["./assets/mateTitle-C6QtRlY1.css","ae242a337915"],["./assets/cine-CUTq1rnE.css","47e10059b316"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-CzV8SYME.js","dc1e583a8831"],["./assets/quickSearch-BjCtX_9p.js","548b2ec3a622"],["./assets/home-b3pXpH9S.js","4c4395be377d"],["./assets/menu-QLjcAMpm.js","37db5abbe8ff"],["./assets/games-CIXqq9YZ.js","72d72801fe50"],["./assets/game-Dm4Dpc7r.js","48401b526da9"],["./assets/today-DYWawTge.js","e1aa753d648d"],["./assets/dashboard-ruXci7D0.js","23fa581c93a5"],["./assets/coach-DDoARKRF.js","c0c2cdb3ea29"],["./assets/training-CuG0rh5G.js","1fe15a726492"],["./assets/bots-CzAhmp6L.js","d1361629410a"],["./assets/dashCharts-BcTt0CGS.js","817d30644c38"],["./assets/stats-Cc8_0agn.js","b692fb5b93fa"],["./assets/versus-DgcKgMXi.js","d66104fcb8b8"],["./assets/victoryLink-C3jNs47W.js","3445b4d9dc54"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/trophies-BIZKOyvN.js","6fe3f8fb93b6"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-tJQ2VggK.js","34fd74ae57de"],["./assets/importDialog-CfF70Ayd.js","57c88f7ed52f"],["./assets/personality-B_FqyfOu.js","f3bd74019bf5"],["./assets/settings-SgMwWrdK.js","6f35f04edff9"],["./assets/backup-aBIZvsgj.js","c58968375285"],["./assets/claude-DZ1RdlfF.js","e6c36aa14738"],["./assets/exportImage-B2tK83Wn.js","0b62e801d843"],["./assets/cinema-ChVLE30P.js","8aec7f4340ad"],["./assets/notation-VOTeqpkx.js","fdd8c99fe9b3"],["./assets/finisher-C_n1oL-_.js","2f350fa97e38"],["./assets/hero-D6FFAXgd.js","63f818d786cf"],["./assets/format-DCmKk38M.js","fd584afc8274"],["./assets/legends-BJAxu1dT.js","ebb35b2a9f9d"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-8mC1pJ1y.js","ba768c9a65ed"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-7-v4ddwc.js","abe54880652e"],["./assets/keychain3d-DZtHUc0M.js","3073429da6f8"],["./assets/clock-C9ViyvHn.js","d0623a894734"],["./assets/scale-B8zDBYUY.js","3eca62c89301"],["./assets/machine-BLQu6MXd.js","e4120f4279eb"],["./assets/mvp-KdqKRzs-.js","7e62cb21448b"],["./assets/relief-C2yAelsU.js","3e676167373e"],["./assets/trailer-Brnmve0y.js","73ff76a73e69"],["./assets/index-DTUg3Lf2.js","818eb5a04f7c"],["./assets/finisher-1GbH1lwl.js","16e2454ca71f"],["./assets/core-Z4IIVa8W.js","4b2236f02dfc"],["./assets/mateTitle-Cj-mVouZ.js","853a07cc32db"],["./assets/stage-zH-CFp5C.js","40c27d8c12ea"],["./assets/three.module-RwHpjRpu.js","2f04dbb76ea8"],["./assets/RoomEnvironment-J91jru86.js","72001c730c45"],["./assets/models-CpJi6T3E.js","12ba2f04b383"],["./assets/RoundedBoxGeometry-BY4xOQ96.js","add671ec58bc"],["./assets/glb-BG57bHu9.js","d62af6837f87"],["./assets/board3d-DIZvNIY_.js","8dae199ef127"],["./assets/props-BVLupwDl.js","4c62b2c2478e"],["./assets/cine-CFNRe_ky.js","5b3256eae5fd"],["./assets/slice-BFqjiZBG.js","13bfcf79512c"],["./assets/spotlight-twvG7h55.js","d4c42559c78d"],["./assets/inksac-B9GpQuWK.js","0ec51634e333"],["./assets/tacticFlash-6f8job4x.js","775af5810038"],["./assets/promotion-DGjP9Ria.js","f78600fb1ae8"],["./assets/stalemate-VpenpEHt.js","00b2b239d094"],["./assets/repetition-Cdx7ZfZo.js","b5f1e197a354"],["./assets/trophy-C3wdLg03.js","920beec1caf8"],["./assets/medals-q90Nv1NE.js","5cb5668fb143"],["./assets/levelmap-u_0--DJC.js","02e8e8f69354"],["./assets/forgeCase-3F2u0AFw.js","614363c190ac"],["./assets/mountain-DHdkl0F_.js","e10bb1f0111d"],["./assets/inkStory-Vq_o4wJq.js","2f239648150c"],["./assets/shot-BcsbBuAq.js","80fa2ddac207"],["./assets/bookshelf-DAdiicWq.js","091364082de9"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-BCYBcv8m.js","624731f666f1"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/diorama-DkJ_dg3T.js","40b863d0f354"],["./assets/card-D0GBfsjl.js","1b807035186a"],["./assets/workshop-CSxl-Zgb.js","d468855560dd"],["./assets/node.browser-D1oKHSeu.js","9c5a71d04a76"],["./assets/node.browser-C2Xztv89.js","a63837935fa1"],["./assets/scene-D1DON0cZ.js","67257a1ebcbd"],["./assets/stormSound-BBBsDGsS.js","0f0ee0d8325f"],["./assets/horizon-CILId8nN.js","9e357cd2c4d7"],["./assets/nightDuel-B6X3qF3r.js","71d6809cab9d"],["./assets/tidal-jAtEcGG5.js","c1570fa2cbb8"],["./assets/sea-CkzRtDKq.js","e5f25ff94619"],["./assets/ninja-ByiGsRai.js","ea3257375fa0"],["./assets/legends.worker-Dfk2_gFF.js","bee164d2cabc"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
