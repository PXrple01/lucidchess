// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxtmgf8o';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/index-z4k1LI6n.css","e1d0d203680a"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-B-0IfEQu.css","a852a4b3be2e"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-BJbh2s_U.css","1a744cd407d3"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-Djcn25xl.js","fe4f0b4f8d1d"],["./assets/quickSearch-CogPiksS.js","f5181e7767e7"],["./assets/home-KHbFUnqO.js","31d414b24a76"],["./assets/menu-CE2xV0vy.js","caf4889b8635"],["./assets/games-BuNCV0hg.js","d7f7ff00d19c"],["./assets/game-DJpu37Lp.js","4eb56019b16c"],["./assets/today-BpSUsX32.js","74b8018bfd32"],["./assets/dashboard-CWYRhpO-.js","098f9a031cb1"],["./assets/coach-CPhvrnl1.js","8f0d5d13e22f"],["./assets/training-CaGq3_wg.js","90224cac285b"],["./assets/bots-Cd-jAQTC.js","6610aeb8d9a5"],["./assets/dashCharts-Dknaamej.js","551016380e3d"],["./assets/stats-CkMZPsuF.js","d11e6ec97a51"],["./assets/versus-CJ9dSNVH.js","627d86c5cac4"],["./assets/trainerBoard-DG37FQv1.js","621c0c528afa"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-CGCfvkoG.js","af7d611991c3"],["./assets/importDialog-Z7n-dPFl.js","91eeebdde1f1"],["./assets/settings-CvzxI-Oq.js","b62d10712f9f"],["./assets/backup-CHl00lzd.js","f2d0b255a518"],["./assets/claude-BEvgfeBL.js","9b5147392511"],["./assets/exportImage-rcKRg0Ck.js","c2847aca4ed1"],["./assets/notation-DJseS-8_.js","c602631fd644"],["./assets/cinema-Bm8etGbT.js","7e836cde57c5"],["./assets/format-Mwt-ILNm.js","80a7a727ed93"],["./assets/hero-1G4ibiIJ.js","fa9a9a582e85"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-DvNLKEDE.js","b9ce0c1fc0f8"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-Cc9eN8QT.js","0f3b12e9fb7c"],["./assets/keychain3d-CaAi0I_i.js","82ed6741cbbd"],["./assets/clock-CyZL-0so.js","e60f2c83654b"],["./assets/scale-BKJutILD.js","1a280a1a3613"],["./assets/machine-ETcg1_-0.js","ceb760b4ec05"],["./assets/mvp-BmNWXimX.js","07a592152bb4"],["./assets/relief-AtOQ-ZPX.js","98347a3d9786"],["./assets/trailer-Ji9NAzp1.js","2d441692b40c"],["./assets/index-BAXFgYsH.js","d0e7f86a7076"],["./assets/finisher-DPmqXRsW.js","b4666644fc49"],["./assets/core-DZHl0-8N.js","57b72917ded8"],["./assets/spotlight-Dz2Gx7z_.js","ab8a90cd4f6c"],["./assets/stage-DWcooiEc.js","eff09ca7947b"],["./assets/three.module-a-sAh0FH.js","7ce1ef8df375"],["./assets/RoomEnvironment-BxwHaBlT.js","27bc1765b772"],["./assets/models-BQcfDJg0.js","b3880dc42fbc"],["./assets/RoundedBoxGeometry-tcTARODg.js","4aef97e1cb6c"],["./assets/glb-DXz11Jb9.js","bcc2fb563025"],["./assets/board3d-DmBw2T0k.js","6414846a8e37"],["./assets/props-ATWGUUFk.js","9cdeff7c48c0"],["./assets/cine-wAd2biFB.js","5ba687fca668"],["./assets/slice-DF8U40oB.js","4f85a7da9aeb"],["./assets/inksac-BgpJoScE.js","dfb18bc590d7"],["./assets/tacticFlash-BqH4P1gG.js","1f891670ebea"],["./assets/promotion-D3RAEaBv.js","48289dd00a91"],["./assets/stalemate-DTo3qi4-.js","0faf58e965d3"],["./assets/repetition-vgyr9w8l.js","c4f39834929f"],["./assets/trophy-CVsbWvcm.js","de4cac8a0699"],["./assets/medals-DDDB2Bpp.js","0e8987d592b5"],["./assets/levelmap-hh3JvjWF.js","84f4907a237e"],["./assets/forgeCase-W680KKjr.js","39f9286a56d5"],["./assets/mountain-BQ6mSbkn.js","505bf71bbadb"],["./assets/inkStory-CyY4Kwxb.js","01d8b304bb94"],["./assets/shot-D5uf9EMd.js","9cbf3feeeb18"],["./assets/bookshelf-Bg2DCu-K.js","f22e80c4406a"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-BXVDGRPB.js","d87bf1ba3366"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/card-nttVI9-Q.js","69470210b188"],["./assets/workshop-DPqLYJV9.js","5b5d294bc6e1"],["./assets/node.browser-BiiXTapf.js","065715d0a136"],["./assets/node.browser-DV1Zgg8r.js","4fe224af6f3c"],["./assets/sea-Dz8irQ0R.js","6e4428dc9c92"],["./assets/ninja-CV5HOTNI.js","fd55ed75bdef"],["./assets/comic-Bk5EH1vL.js","46be55a424e7"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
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
